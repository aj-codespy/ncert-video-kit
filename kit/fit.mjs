// Finds what the eye misses on a small contact sheet: words and heads that do not fit. It looks at the film twice a second.
import {local, PATIENCE} from './render.mjs';
import {read} from './lib.mjs';

const STEP = 0.5;
const area = (b) => Math.max(0, b[2] - b[0]) * Math.max(0, b[3] - b[1]);
const both = (a, b) => area([Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])]);
const SCREEN = [0, 0, 1920, 1080];

/** one moment -> faults: [kind, what] */
export function faults({words, people}) {
  const out = [],
    say = (kind, what) => out.push([kind, what]);
  words = words.filter((w) => area(w.b) && both(w.b, SCREEN));
  words.forEach((w, i) => {
    const q = `"${w.text.slice(0, 40)}"`,
      [l, t, r, b] = w.b;
    if (!w.clip && both(w.b, SCREEN) < 0.96 * area(w.b)) say('cut off by the edge of the screen', q);
    if (w.hid) say('partly covered', q);
    if (!w.clip && w.s < 30) say('small', q);
    if (w.card && !w.clip) {
      const over = Math.max(w.card[0] - l, r - w.card[2]);
      if (over > 3) say('wider than the card it is on', q);
      else if (over > -0.02 * (w.card[2] - w.card[0]) && r - l > 60) say('touches the edge of its card', q);
    }
    words.slice(i + 1).forEach((v) => {
      if (!w.clip && !v.clip && v.text !== w.text && both(w.b, v.b) > 0.12 * Math.min(area(w.b), area(v.b))) say('on top of each other', `${q} and "${v.text.slice(0, 40)}"`);
    });
    people.forEach((p) => {
      if (!w.clip && w.text !== 'REMEMBER' && both(w.b, p.b) > 0.15 * area(p.b)) say('on a head', `${q} on ${p.id}`);
    });
  });
  people.forEach((p) => {
    const s = both(p.b, SCREEN) / area(p.b);
    if (s > 0.08 && s < 0.86) say('head cut off by the edge of the screen', p.id);
  });
  return out;
}

/** the same fault at neighbouring moments becomes one line; what lasts under a second is a move, not a fault */
export function gather(moments, step = STEP, least = 1) {
  const open = new Map(),
    done = [];
  for (const {t, list} of moments) {
    const now = new Map(list.map(([k, w]) => [k + '|' + w, [k, w]]));
    for (const [key, f] of open)
      if (!now.has(key)) {
        done.push(f);
        open.delete(key);
      }
    for (const [key, [kind, what]] of now) open.has(key) ? (open.get(key).b = t) : open.set(key, {kind, what, a: t, b: t});
  }
  return [...done, ...open.values()].filter((f) => f.b - f.a + step >= least).sort((x, y) => x.a - y.a);
}

export async function fit(film) {
  const T = read(film.at('data/timing.json')),
    l = await local(film),
    moments = [];
  try {
    await l.r.renderFrames({
      ...PATIENCE,
      ...l.chrome,
      serveUrl: l.serveUrl,
      composition: {...l.composition, props: {fit: true}},
      inputProps: {fit: true},
      imageFormat: 'none',
      outputDir: null,
      everyNthFrame: Math.round(60 * STEP),
      muted: true,
      concurrency: 3,
      onStart: () => {},
      onFrameUpdate: () => {},
      onBrowserLog: ({text}) => text.startsWith('FIT ') && moments.push(JSON.parse(text.slice(4))),
    });
  } finally {
    l.clean();
  }
  moments.sort((a, b) => a.t - b.t);
  const all = gather(moments.filter((m, i) => !i || m.t !== moments[i - 1].t).map((m) => ({t: m.t, list: faults(m)})));
  const line = (t) => T.lines.findLastIndex((x) => t >= x.a - 0.32);
  const at = (f) => `${f.a.toFixed(1)}-${(f.b + STEP).toFixed(1)} s, line ${Math.max(0, line(f.a))}`;
  const small = new Map(); // one line for all the small words of a scene
  for (const f of all)
    if (f.kind === 'small') small.set(line(f.a), [...new Set([...(small.get(line(f.a)) || []), f.what])]);
    else console.log(`? ${at(f)}: ${f.what} ${f.kind}`);
  for (const [i, w] of small) console.log(`? line ${Math.max(0, i)}, too small to read (under 30 px): ${w.join(' ')}`);
  console.log(all.length ? `\nLook at each place large (${moments.length} moments were measured):  npm run film -- look ${film.name} --full --at <seconds>` : `✓ ${moments.length} moments: every word and head fits.`);
}
