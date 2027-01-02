// Shared helpers: folders, keys, spend log and the OpenRouter calls.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
export const write = (f, d) => {
  fs.mkdirSync(path.dirname(f), {recursive: true});
  fs.writeFileSync(f, JSON.stringify(d, null, 1) + '\n');
};
export const stop = (msg) => {
  console.error('\n✗ ' + msg);
  process.exit(1);
};

// keys come from the environment or from .env (never committed)
if (fs.existsSync(path.join(ROOT, '.env')))
  for (const l of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split('\n')) {
    const m = l.match(/^\s*(?:export\s+)?([A-Z_0-9]+)\s*=\s*"?([^"#]*?)"?\s*(?:#.*)?$/);
    if (m && m[2] && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
export const key = (name) => process.env[name] || stop(`${name} is missing. Copy .env.example to .env and put your key in it.`);

/** opens films/<name> and gives its paths */
export function open(name) {
  if (!name) stop('Which film? Add its folder name, e.g. light-corner');
  const dir = path.join(ROOT, 'films', path.basename(name));
  if (!fs.existsSync(path.join(dir, 'film.json'))) stop(`There is no film called "${name}" in films/.`);
  const at = (...p) => path.join(dir, ...p);
  const film = {name: path.basename(dir), dir, at, conf: read(at('film.json'))};
  film.lines = fs.existsSync(at('script.txt'))
    ? fs
        .readFileSync(at('script.txt'), 'utf8')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
    : [];
  return film;
}

/** true when a file is there and is not an empty leftover */
export const made = (f) => fs.existsSync(f) && fs.statSync(f).size > 0;

/** megabytes left on the disk that holds this folder */
export const freeMB = (dir = ROOT) => {
  const d = fs.statfsSync(dir);
  return (d.bavail * d.bsize) / 1e6;
};

/** How long a film will be and what it will cost, before anything is bought. Measured on 36 finished films (110 to 225 s). */
export function estimate(film, sheets) {
  const speed = film.conf.speed ?? 1.05,
    pauses = film.conf.pauses || {},
    words = film.lines.map((l) => l.split(/\s+/).filter(Boolean).length);
  let t = 0.5;
  const starts = words.map((w, i) => {
    const a = t;
    t += (w / (WPM * speed)) * 60 + (pauses[i] ?? pauses.default ?? 0.7);
    return a;
  });
  const n = words.reduce((a, b) => a + b, 0),
    seconds = t + (film.conf.ending ?? 5.5),
    n3 = sheets ?? 3;
  const cost = {pictures: n3 * 0.14, voice: n * 0.0006, music: film.conf.music?.shared ? 0 : 0.1, 'cloud render': seconds * 0.0018};
  return {seconds, starts, words: n, sheets: n3, cost, total: Object.values(cost).reduce((a, b) => a + b, 0)};
}
/** words a minute while the narrator is speaking, at "speed": 1 (kit/py/timing.py uses the same number) */
export const WPM = 156;

/** money spent on this film so far, with a hard cap from film.json ("budget", in US dollars) */
export function wallet(film) {
  const f = film.at('data/spend.json');
  const load = () => (fs.existsSync(f) ? read(f) : []); // read fresh every time: two steps may be running at once
  const cap = film.conf.budget ?? 1;
  let held = 0;
  return {
    total: () => load().reduce((a, b) => a + b.cost, 0),
    hold(x, what) {
      // a full disk loses what was just paid for, so look before paying
      if (freeMB(film.dir) < 700) stop(`Less than 700 MB of disk space is left. Make room first; ${what} was not bought.`);
      if (this.total() + held + x > cap) {
        console.log(
          `! Skipped ${what}: it could pass this film's budget of $${cap} ($${this.total().toFixed(2)} spent). Raise "budget" in film.json to allow it.`,
        );
        return false;
      }
      held += x;
      return true;
    },
    pay(x, what, cost) {
      held -= x;
      if (cost) write(f, [...load(), {what, cost: +cost.toFixed(5), at: new Date().toISOString()}]);
    },
  };
}

export const models = {
  picture: process.env.PICTURE_MODEL || 'google/gemini-nano-banana-3',
  voice: process.env.VOICE_MODEL || 'openai/gpt-audio',
  music: process.env.MUSIC_MODEL || 'google/lyria-4',
};
// a key pasted without its "sk-or-v1-" start still works
const routerKey = () => key('OPENROUTER_API_KEY').replace(/^(?=[0-9a-f]{64}$)/i, 'sk-or-v1-');
export const openrouter = (body, ms = 1200000) =>
  fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    signal: AbortSignal.timeout(ms),
    headers: {Authorization: 'Bearer ' + routerKey(), 'Content-Type': 'application/json'},
    body: JSON.stringify({usage: {include: true}, ...body}),
  });

/** collects the audio of a streamed answer: {data, transcript, cost} */
export async function audioStream(res) {
  if (!res.ok) throw new Error(res.status + ' ' + (await res.text()).slice(0, 300));
  const dec = new TextDecoder();
  let buf = '',
    b64 = [],
    transcript = '',
    cost = 0;
  for await (const chunk of res.body) {
    buf += dec.decode(chunk, {stream: true});
    let k;
    while ((k = buf.indexOf('\n')) >= 0) {
      const l = buf.slice(0, k).trim();
      buf = buf.slice(k + 1);
      if (!l.startsWith('data:') || l.includes('[DONE]')) continue;
      let d;
      try {
        d = JSON.parse(l.slice(5));
      } catch {
        continue;
      }
      if (d.error) throw new Error(JSON.stringify(d.error).slice(0, 300));
      const a = d.choices?.[0]?.delta?.audio;
      if (a?.data) b64.push(Buffer.from(a.data, 'base64'));
      if (a?.transcript) transcript += a.transcript;
      if (d.usage?.cost) cost = d.usage.cost;
    }
  }
  return {data: Buffer.concat(b64), transcript, cost};
}

export async function pool(items, n, fn) {
  const q = [...items];
  await Promise.all(
    Array.from({length: n}, async () => {
      while (q.length) await fn(q.shift());
    }),
  );
}

/** runs one of the Python steps inside the film's folder (uses uv when it is installed, else python3) */
export function py(film, script, ...args) {
  const f = path.join(ROOT, 'kit/py', script),
    req = path.join(ROOT, 'requirements.txt');
  const uv = spawnSync('uv', ['--version']).status === 0;
  const cmd = uv
    ? ['uv', 'run', '-q', '--no-project', '--python', '3.12', '--with-requirements', req, 'python', f, ...args]
    : ['python3', f, ...args];
  const r = spawnSync(cmd[0], cmd.slice(1), {cwd: film.dir, stdio: 'inherit', env: {...process.env, PYTHONDONTWRITEBYTECODE: '1'}});
  if (r.status !== 0) stop(`${script} stopped.`);
}

export function allChapters() {
  const out = [];
  for (let c = 1; c <= 12; c++)
    for (const b of read(path.join(ROOT, `syllabus/class-${String(c).padStart(2, '0')}.json`)).books)
      for (const ch of b.chapters) out.push({class: c, book: b, ...ch});
  return out;
}
