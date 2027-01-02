// Stills and films, on this computer or on your own AWS account (Remotion Lambda).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {ROOT, read, py, stop, wallet, pool, freeMB} from './lib.mjs';
import {withFilm} from './webpack.mjs';

const ENTRY = path.join(ROOT, 'src/index.tsx');
const QUALITY = {codec: 'h264', crf: 21, imageFormat: 'jpeg', jpegQuality: 90, pixelFormat: 'yuv420p'};
// films are 4K (3840x2160) unless film.json says "size": "1080p". Scenes are always written for a 1920x1080 screen
const big = (film) => film.conf.size !== '1080p';
/** AWS renders a film in parts, one Lambda function each, and Remotion refuses more than 200 of them.
 *  4K parts are 60 frames; a film longer than about three minutes gets longer parts instead of more of them. */
export const framesPerPart = (frames, fourK) => Math.max(fourK ? 60 : 120, Math.ceil(frames / 180));
// the bundler's cache grows by hundreds of megabytes a film: do without it when the disk is nearly full
const enableCaching = () => freeMB() > 6000;
const room = (film) => freeMB(film.dir) < 700 && stop('Less than 700 MB of disk space is left. Make room first (npm run film -- tidy).');

/** Two cloud jobs at once from one computer, no more: three uploads at the same time failed. The others wait here. */
const SLOTS = path.join(ROOT, 'node_modules/.cache/ncert-cloud');
export async function slot(max = 2, wait = 5000, dir = SLOTS) {
  fs.mkdirSync(dir, {recursive: true});
  const alive = (pid) => {
    try {
      process.kill(pid, 0);
      return true;
    } catch (e) {
      return e.code === 'EPERM';
    }
  };
  for (let said = false; ; ) {
    for (let i = 0; i < max; i++) {
      const f = path.join(dir, String(i));
      try {
        if (!alive(+fs.readFileSync(f, 'utf8'))) fs.rmSync(f); // left behind by a job that was stopped
      } catch {}
      try {
        fs.writeFileSync(f, String(process.pid), {flag: 'wx'});
        return () => fs.rmSync(f, {force: true});
      } catch {}
    }
    if (!said) console.log(`${max} cloud jobs are running already. Waiting for one to finish ...`);
    said = true;
    await new Promise((r) => setTimeout(r, wait));
  }
}
const pub = (film) => {
  fs.mkdirSync(film.at('public/audio'), {recursive: true});
  return film.at('public');
};

export const PATIENCE = {timeoutInMilliseconds: 120000}; // a slow or busy computer needs more than the usual 30 seconds to load the film

export async function local(film) {
  const {bundle} = await import('@remotion/bundler');
  const r = await import('@remotion/renderer');
  // CHROME=/path/to/chrome uses a browser you already have instead of downloading one
  const browserExecutable = process.env.CHROME || null,
    chromeMode = browserExecutable && !/shell/.test(browserExecutable) ? 'chrome-for-testing' : 'headless-shell';
  await r.ensureBrowser({browserExecutable, chromeMode});
  const serveUrl = await bundle({entryPoint: ENTRY, publicDir: pub(film), webpackOverride: withFilm(film.name), enableCaching: enableCaching()});
  const composition = await r.selectComposition({serveUrl, id: 'Film', browserExecutable, chromeMode, ...PATIENCE});
  return {r, serveUrl, composition, chrome: {browserExecutable, chromeMode}, clean: () => fs.rmSync(serveUrl, {recursive: true, force: true})};
}

async function cloud(film) {
  let L;
  try {
    L = await import('@remotion/lambda');
  } catch {
    stop('Cloud rendering needs one more package:  npm install --no-save @remotion/lambda@4.0.536   (see docs/CLOUD.md)');
  }
  const region = process.env.AWS_REGION || stop('Set AWS_REGION in .env (see docs/CLOUD.md).');
  room(film);
  const free = await slot();
  const fns = (await L.getFunctions({region, compatibleOnly: true}))
    .filter((f) => f.memorySizeInMb >= 3000)
    .sort((a, b) => b.timeoutInSeconds - a.timeoutInSeconds);
  let functionName = fns[0]?.functionName;
  if (!functionName)
    ({functionName} = await L.deployFunction({
      region,
      memorySizeInMb: 4096,
      diskSizeInMb: 4096,
      timeoutInSeconds: 600,
      createCloudWatchLogGroup: true,
    }));
  const {bucketName} = await L.getOrCreateBucket({region});
  const siteName = 'ncert-' + film.name;
  const {serveUrl} = await again(() => L.deploySite({
    entryPoint: ENTRY,
    bucketName,
    region,
    siteName,
    options: {publicDir: pub(film), webpackOverride: withFilm(film.name), enableCaching: enableCaching()},
  }));
  // the uploaded site can be read by anyone who has its address, so it is always removed afterwards
  const clean = async () => {
    free();
    await L.deleteSite({bucketName, siteName, region});
  };
  return {L, region, functionName, bucketName, serveUrl, clean};
}

/** on a weak connection single calls fail: try again before giving up on work that is already paid for */
async function again(job, tries = 6) {
  for (let i = 1; ; i++) {
    try {
      return await job();
    } catch (e) {
      if (i === tries || !/socket|ECONN|ETIMEDOUT|EPIPE|ENOTFOUND|EAI_AGAIN|network|timeout|fetch failed|aborted/i.test(`${e?.name} ${e?.code} ${e?.message}`)) throw e;
      await new Promise((r) => setTimeout(r, 1500 * i));
    }
  }
}

/** a finished film can be 100 MB: after a dropped connection it goes on where it stopped */
async function fetchFilm(c, renderId, out) {
  const tmp = `${out}.${renderId}.part`, // named after the render: a later try goes on from here
    size = () => (fs.existsSync(tmp) ? fs.statSync(tmp).size : 0);
  for (let i = 0, whole = Infinity; size() < whole; i++) {
    if (i === 40) stop(`The film is rendered but did not arrive. Get it later:  npm run film -- fetch ${path.basename(out, '.mp4')} ${renderId}`);
    const quiet = new AbortController();
    let timer;
    const alive = () => {
      clearTimeout(timer);
      timer = setTimeout(() => quiet.abort(new Error('nothing came for 40 seconds')), 40000);
    };
    try {
      alive();
      const url = await c.L.presignUrl({region: c.region, bucketName: c.bucketName, objectKey: `renders/${renderId}/out.mp4`, expiresInSeconds: 3600});
      const have = size(),
        res = await fetch(url, {headers: {Range: `bytes=${have}-`}, signal: quiet.signal});
      if (res.status === 416) break; // every byte is already here
      if (!res.ok) throw new Error('status ' + res.status);
      whole = have + Number(res.headers.get('content-length'));
      for await (const part of res.body) {
        alive();
        fs.appendFileSync(tmp, part);
      }
    } catch (e) {
      console.log(`! download stopped (${e.message}), going on from ${Math.round(size() / 1e6)} MB`);
      await new Promise((r) => setTimeout(r, 4000));
    } finally {
      clearTimeout(timer);
    }
  }
  fs.renameSync(tmp, out);
}
/** download a film that was rendered earlier */
export async function fetchLater(film, renderId) {
  const L = await import('@remotion/lambda');
  const region = process.env.AWS_REGION || stop('Set AWS_REGION in .env (see docs/CLOUD.md).');
  const {bucketName} = await L.getOrCreateBucket({region});
  fs.mkdirSync(film.at('out'), {recursive: true});
  await fetchFilm({L, region, bucketName}, renderId, film.at('out', film.name + '.mp4'));
  console.log('✓ films/' + film.name + '/out/' + film.name + '.mp4');
}
async function cloudPart(c, film, out, frames, extra = {}) {
  const {renderId} = await c.L.renderMediaOnLambda({
    region: c.region,
    functionName: c.functionName,
    serveUrl: c.serveUrl,
    composition: 'Film',
    ...QUALITY,
    scale: big(film) ? 2 : 1,
    framesPerLambda: framesPerPart(frames, big(film)),
    concurrencyPerLambda: 1,
    maxRetries: 2,
    privacy: 'private',
    timeoutInMilliseconds: 280000,
    ...extra,
  });
  for (;;) {
    const p = await again(() => c.L.getRenderProgress({renderId, bucketName: c.bucketName, functionName: c.functionName, region: c.region}));
    if (p.fatalErrorEncountered) throw new Error(JSON.stringify(p.errors[0]).slice(0, 600));
    if (p.done) {
      await fetchFilm(c, renderId, out);
      return p.costs.accruedSoFar;
    }
    await new Promise((r) => setTimeout(r, 4000));
  }
}

const spent = (film, what, cost) => {
  const w = wallet(film);
  w.pay(0, what, cost);
  console.log(`cloud cost $${cost.toFixed(3)}, this film so far $${w.total().toFixed(2)}`);
};

/** two moments of every scene, or the seconds you ask for, joined into contact sheets */
export async function look(film, {times, inCloud, full} = {}) {
  const T = read(film.at('data/timing.json')),
    dir = film.at('work/stills');
  times ||= T.lines.flatMap((l, i) => {
    const b = T.lines[i + 1]?.a ?? T.length - 0.5;
    return [l.a + (b - l.a) * 0.4, l.a + (b - l.a) * 0.88];
  });
  times = times.map((t) => Math.min(T.length - 0.02, Math.max(0, +t)).toFixed(2));
  fs.rmSync(dir, {recursive: true, force: true});
  fs.mkdirSync(dir, {recursive: true});
  const opt = (t) => ({frame: Math.round(t * 60), imageFormat: 'jpeg', jpegQuality: 85, scale: full ? 1 : 0.5});
  if (inCloud) {
    const c = await cloud(film);
    let sum = 0;
    try {
      await pool(times, 14, async (t) => {
        const s = await again(() => c.L.renderStillOnLambda({
          region: c.region,
          functionName: c.functionName,
          serveUrl: c.serveUrl,
          composition: 'Film',
          inputProps: {},
          privacy: 'private',
          maxRetries: 1,
          ...opt(t),
        }));
        sum += s.estimatedPrice.accruedSoFar;
        await again(() => c.L.downloadMedia({bucketName: c.bucketName, region: c.region, renderId: s.renderId, outPath: path.join(dir, t + '.jpg')}));
      });
    } finally {
      await c.clean();
    }
    spent(film, 'cloud stills', sum);
  } else {
    const l = await local(film);
    const browser = await l.r.openBrowser('chrome', l.chrome);
    try {
      await pool(times, 2, (t) =>
        l.r.renderStill({
          ...PATIENCE,
          serveUrl: l.serveUrl,
          composition: l.composition,
          output: path.join(dir, t + '.jpg'),
          puppeteerInstance: browser,
          ...opt(t),
        }),
      );
    } finally {
      await browser.close({silent: true});
      l.clean();
    }
  }
  py(film, 'sheet.py');
}

export async function render(film, {inCloud, from, to, only} = {}) {
  const T = read(film.at('data/timing.json'));
  if (T.missing) stop(`The narrator does not say: ${T.missing.map(([i, w]) => `"${w}" (line ${i})`).join(', ')}. Record it again with voice --redo, then time and mix.`);
  // a cloud render costs money, so it never starts on a film whose sound is missing or was switched off by a new `time`
  if (!T.audio && inCloud) stop(`This film has no sound yet. Run  npm run film -- mix ${film.name}  first, then render again.`);
  if (!T.audio) console.log('! This film has no sound yet: it will be silent. Run the mix step to add it.');
  if (T.audio && !fs.existsSync(film.at('public/audio/mix.m4a')))
    stop('This copy has no sound file for the film: public/audio/mix.m4a was not committed. Get it from whoever made the film, or run the mix step if you have the work/ folder.');
  const out = film.at('out', film.name + (from !== undefined ? `-${from}-${to}` : '') + '.mp4');
  const range = from !== undefined ? {frameRange: [Math.round(from * 60), Math.round(to * 60) - 1]} : {};
  fs.mkdirSync(path.dirname(out), {recursive: true});
  if (inCloud) {
    const c = await cloud(film);
    let cost = 0;
    try {
      cost = await cloudPart(c, film, out, range.frameRange ? range.frameRange[1] - range.frameRange[0] + 1 : Math.round(T.length * 60), range);
    } finally {
      await c.clean();
    }
    spent(film, 'cloud render', cost);
  } else if (from === undefined) await inPieces(film, T, out, only);
  else {
    room(film);
    const l = await local(film);
    let shown = 0;
    try {
      await l.r.renderMedia({
        ...PATIENCE,
        serveUrl: l.serveUrl,
        composition: l.composition,
        outputLocation: out,
        ...l.chrome,
        ...QUALITY,
        scale: big(film) ? 2 : 1,
        ...range,
        onProgress: ({progress}) => {
          if (progress >= shown + 0.1) {
            shown = progress;
            console.log(Math.round(progress * 100) + '%');
          }
        },
      });
    } finally {
      l.clean();
    }
  }
  console.log('✓ ' + path.relative(ROOT, out));
}

const PIECE = 10; // seconds
/** The whole film on this computer, ten seconds at a time: a stopped render goes on where it was.
 *  only: ["24-32"] renders just the pieces with these seconds again and keeps the rest (after a small repair). */
async function inPieces(film, T, out, only) {
  room(film);
  const dir = film.at('work/pieces'),
    mark = path.join(dir, 'made-from.txt');
  const hash = createHash('sha1');
  for (const f of ['scenes.tsx', 'film.json', 'data/art.json']) if (fs.existsSync(film.at(f))) hash.update(fs.readFileSync(film.at(f)));
  hash.update(JSON.stringify({...T, audio: 0})); // a new sound mix leaves the pictures as they are
  const now = hash.digest('hex');
  if (!only && !(fs.existsSync(mark) && fs.readFileSync(mark, 'utf8') === now)) fs.rmSync(dir, {recursive: true, force: true});
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(mark, now);
  const end = Math.round(T.length * 60),
    pieces = Array.from({length: Math.ceil(T.length / PIECE)}, (_, i) => ({file: path.join(dir, String(i).padStart(3, '0') + '.mp4'), a: i * PIECE, b: Math.min(T.length, (i + 1) * PIECE)}));
  for (const r of only ?? []) {
    const [a, b] = r.split('-').map(Number);
    if (!(b > a)) stop('Give the changed seconds like this: --only 24-32,40-44');
    pieces.filter((p) => p.a < b && p.b > a).forEach((p) => fs.rmSync(p.file, {force: true}));
  }
  const todo = pieces.filter((p) => !fs.existsSync(p.file));
  if (todo.length) {
    const l = await local(film);
    try {
      for (const p of todo) {
        const t = Date.now(),
          part = p.file.replace('.mp4', '.part.mp4');
        await l.r.renderMedia({
          ...PATIENCE,
          serveUrl: l.serveUrl,
          composition: l.composition,
          outputLocation: part,
          ...l.chrome,
          ...QUALITY,
          muted: true,
          scale: big(film) ? 2 : 1,
          concurrency: os.totalmem() > 12e9 ? os.availableParallelism() : null,
          frameRange: [p.a * 60, Math.min(end, Math.round(p.b * 60)) - 1],
        });
        fs.renameSync(part, p.file);
        console.log(`✓ ${p.a}-${p.b} s of ${T.length} (${Math.round((Date.now() - t) / 1000)} s of work)`);
      }
    } finally {
      l.clean();
    }
  }
  fs.writeFileSync(path.join(dir, 'list.txt'), pieces.map((p) => `file '${path.basename(p.file)}'\n`).join(''));
  const sound = T.audio ? ['-i', film.at('public/audio/mix.m4a'), '-map', '0:v', '-map', '1:a', '-t', String(T.length)] : [];
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-i', path.join(dir, 'list.txt'), ...sound, '-c', 'copy', '-movflags', '+faststart', out], {encoding: 'utf8'});
  if (r.status) stop('The pieces could not be joined: ' + r.stderr);
}

/** Puts the finished film on a branch of its own, out/<film>, for whoever collects it. A big file goes in parts of 90 MB. */
export function deliver(film) {
  const mp4 = film.at('out', film.name + '.mp4');
  if (!fs.existsSync(mp4)) stop('There is no finished film yet. Run the render step first.');
  const dir = film.at('work/deliver'),
    git = (args, input) => {
      const r = spawnSync('git', args, {cwd: ROOT, encoding: 'utf8', input, maxBuffer: 1e8});
      return r.status ? stop(`git ${args[0]}: ${r.stderr.trim()}`) : r.stdout.trim();
    };
  fs.rmSync(dir, {recursive: true, force: true});
  fs.mkdirSync(dir, {recursive: true});
  const all = fs.readFileSync(mp4);
  for (let i = 0, n = 0; i < all.length; i += 9e7, n++) fs.writeFileSync(path.join(dir, `${film.name}.mp4.${n}`), all.subarray(i, i + 9e7));
  const tree = git(['mktree'], fs.readdirSync(dir).sort().map((f) => `100644 blob ${git(['hash-object', '-w', path.join(dir, f)])}\t${f}\n`).join(''));
  const commit = git(['-c', 'user.name=ncert-video-kit', '-c', 'user.email=ncert-video-kit@users.noreply.github.com', 'commit-tree', tree, '-m', `${film.name}: finished film, ${createHash('sha256').update(all).digest('hex').slice(0, 16)}`]);
  git(['-c', 'http.postBuffer=157286400', 'push', '-f', 'origin', `${commit}:refs/heads/out/${film.name}`]);
  fs.rmSync(dir, {recursive: true, force: true});
  console.log(`✓ on the branch out/${film.name}, ${(all.length / 1e6).toFixed(0)} MB`);
}

/** renders only the seconds you changed (even numbers, e.g. 24-32) in the cloud and puts them into the finished film */
export async function patch(film, ranges) {
  const base = film.at('out', film.name + '.mp4'),
    T = read(film.at('data/timing.json'));
  if (!fs.existsSync(base)) stop('Render the whole film with --cloud once before patching it.');
  const wide = +spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width', '-of', 'csv=p=0', base], {encoding: 'utf8'}).stdout.trim() || 1920; // new pieces must match the film
  const parts = ranges.map((r) => r.split('-').map(Number)).sort((a, b) => a[0] - b[0]);
  parts.forEach(([a, b], i) => {
    if (!(b > a) || a % 2 || (b % 2 && b < T.length) || (i && a < parts[i - 1][1]))
      stop('Give ranges in even seconds that do not overlap, e.g. 24-32 40-54.');
  });
  fs.mkdirSync(film.at('work/parts'), {recursive: true});
  const c = await cloud(film);
  let sum = 0;
  try {
    await Promise.all(
      parts.map(async ([a, b]) => {
        sum += await cloudPart(c, film, film.at('work/parts', a + '.mp4'), (b - a) * 60, {
          scale: wide / 1920,
          muted: true,
          frameRange: [a * 60, Math.min(Math.round(b * 60), Math.round(T.length * 60)) - 1],
        });
        console.log(`✓ ${a}-${b} s`);
      }),
    );
  } finally {
    await c.clean();
  }
  spent(film, 'cloud patch', sum);
  py(film, 'join.py', film.name, ...parts.map((p) => p.join('-')));
}
