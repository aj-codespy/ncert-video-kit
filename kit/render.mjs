// Stills and films, on this computer or on your own AWS account (Remotion Lambda).
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT, read, py, stop, wallet, pool} from './lib.mjs';
import {withFilm} from './webpack.mjs';

const ENTRY = path.join(ROOT, 'src/index.tsx');
const QUALITY = {codec: 'h264', crf: 21, imageFormat: 'jpeg', jpegQuality: 90, pixelFormat: 'yuv420p'};
// films are 4K (3840x2160) unless film.json says "size": "1080p". Scenes are always written for a 1920x1080 screen
const big = (film) => film.conf.size !== '1080p';
const pub = (film) => {
  fs.mkdirSync(film.at('public/audio'), {recursive: true});
  return film.at('public');
};

async function local(film) {
  const {bundle} = await import('@remotion/bundler');
  const r = await import('@remotion/renderer');
  // CHROME=/path/to/chrome uses a browser you already have instead of downloading one
  const browserExecutable = process.env.CHROME || null,
    chromeMode = browserExecutable && !/shell/.test(browserExecutable) ? 'chrome-for-testing' : 'headless-shell';
  await r.ensureBrowser({browserExecutable, chromeMode});
  const serveUrl = await bundle({entryPoint: ENTRY, publicDir: pub(film), webpackOverride: withFilm(film.name)});
  const composition = await r.selectComposition({serveUrl, id: 'Film', browserExecutable, chromeMode});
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
  const {serveUrl} = await L.deploySite({
    entryPoint: ENTRY,
    bucketName,
    region,
    siteName,
    options: {publicDir: pub(film), webpackOverride: withFilm(film.name)},
  });
  // the uploaded site can be read by anyone who has its address, so it is always removed afterwards
  return {L, region, functionName, bucketName, serveUrl, clean: () => L.deleteSite({bucketName, siteName, region})};
}

/** a finished film can be 100 MB: after a dropped connection it goes on where it stopped */
async function fetchFilm(c, renderId, out) {
  const tmp = out + '.part',
    size = () => (fs.existsSync(tmp) ? fs.statSync(tmp).size : 0);
  fs.rmSync(tmp, {force: true});
  for (let i = 0, whole = Infinity; size() < whole; i++) {
    if (i === 12) stop(`The film is rendered but did not arrive. Get it later:  npm run film -- fetch ${path.basename(out, '.mp4')} ${renderId}`);
    try {
      const url = await c.L.presignUrl({region: c.region, bucketName: c.bucketName, objectKey: `renders/${renderId}/out.mp4`, expiresInSeconds: 3600});
      const have = size(),
        res = await fetch(url, {headers: {Range: `bytes=${have}-`}, signal: AbortSignal.timeout(300000)});
      if (!res.ok) throw new Error('status ' + res.status);
      whole = have + Number(res.headers.get('content-length'));
      for await (const part of res.body) fs.appendFileSync(tmp, part);
    } catch (e) {
      console.log(`! download stopped (${e.message}), going on from ${Math.round(size() / 1e6)} MB`);
      await new Promise((r) => setTimeout(r, 4000));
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
async function cloudPart(c, film, out, extra = {}) {
  const {renderId} = await c.L.renderMediaOnLambda({
    region: c.region,
    functionName: c.functionName,
    serveUrl: c.serveUrl,
    composition: 'Film',
    ...QUALITY,
    scale: big(film) ? 2 : 1,
    framesPerLambda: big(film) ? 60 : 120,
    concurrencyPerLambda: 1,
    maxRetries: 2,
    privacy: 'private',
    timeoutInMilliseconds: 280000,
    ...extra,
  });
  for (;;) {
    const p = await c.L.getRenderProgress({renderId, bucketName: c.bucketName, functionName: c.functionName, region: c.region});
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
        const s = await c.L.renderStillOnLambda({
          region: c.region,
          functionName: c.functionName,
          serveUrl: c.serveUrl,
          composition: 'Film',
          inputProps: {},
          privacy: 'private',
          maxRetries: 1,
          ...opt(t),
        });
        sum += s.estimatedPrice.accruedSoFar;
        await c.L.downloadMedia({bucketName: c.bucketName, region: c.region, renderId: s.renderId, outPath: path.join(dir, t + '.jpg')});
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

export async function render(film, {inCloud, from, to} = {}) {
  const T = read(film.at('data/timing.json'));
  if (!T.audio) console.log('! This film has no sound yet: it will be silent. Run the mix step to add it.');
  const out = film.at('out', film.name + (from !== undefined ? `-${from}-${to}` : '') + '.mp4');
  const range = from !== undefined ? {frameRange: [Math.round(from * 60), Math.round(to * 60) - 1]} : {};
  fs.mkdirSync(path.dirname(out), {recursive: true});
  if (inCloud) {
    const c = await cloud(film);
    let cost = 0;
    try {
      cost = await cloudPart(c, film, out, range);
    } finally {
      await c.clean();
    }
    spent(film, 'cloud render', cost);
  } else {
    const l = await local(film);
    let shown = 0;
    try {
      await l.r.renderMedia({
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
        sum += await cloudPart(c, film, film.at('work/parts', a + '.mp4'), {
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
