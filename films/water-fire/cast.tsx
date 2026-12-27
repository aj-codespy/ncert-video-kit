// The cast and props of this film. People and places are painted (pictures.json); the gases, water, the coat, the flame and every molecule are drawn here so they can act.
import React from 'react';
import {Arc, Eye, Face, Glow, Laugh, Pic, Spark, Txt, back, blink, cl, eio, eo, hOf, mix, mixc, pr, rnd, sc, sn, type Mood, type P} from '@kit';

export const INK = '#1f2b40';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 1 between a and b, with soft ends */
export const during = (t: number, a: number, b: number, d = 0.3) => pr(t, a, a + d) * (1 - pr(t, b - d, b));

/* ---- colours that shade the round things; one <Paint/> in every scene ---- */
const rad = (id: string, c: [string, string, string], cx = 0.36, cy = 0.28) => (
  <radialGradient id={id} cx={cx} cy={cy} r=".85">
    <stop offset="0" stopColor={c[0]} />
    <stop offset=".48" stopColor={c[1]} />
    <stop offset="1" stopColor={c[2]} />
  </radialGradient>
);
const lin = (id: string, c: string[], x2 = 0, y2 = 1) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
    {c.map((q, i) => (
      <stop key={i} offset={i / (c.length - 1)} stopColor={q} />
    ))}
  </linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    {rad('aH', ['#ffffff', '#f1edff', '#b3a6e0'])}
    {rad('aO', ['#ffb3a0', '#f3705a', '#b93a2d'])}
    {rad('aN', ['#d6ecff', '#7db7ea', '#3f7ab8'])}
    {rad('bH', ['#ffffff', '#f4f0ff', '#c9bdf0'])}
    {rad('bO', ['#ffc9b8', '#fa8d76', '#e35f4c'])}
    {rad('wDrop', ['#e2fbff', '#74d3ec', '#2b93c6'])}
    {rad('fOut', ['#ffb02e', '#ff9423', '#ee5a1c'], 0.5, 0.8)}
    {rad('mist', ['#ffffff', '#f3fbff', '#d5ebf5'])}
    {lin('cCoat', ['#ffe46a', '#ffcf2f', '#e8a714'], 1, 0.6)}
    {lin('cCoat2', ['#ffd83f', '#f4bb20', '#d99510'], 1, 0.4)}
    {lin('brass', ['#fff0b0', '#e8b23a', '#9a6a14'], 1, 0.5)}
    {lin('navy', ['#3d5f92', '#27426c', '#1b2f50'])}
    {lin('wax', ['#fffdf2', '#f7e9c8'], 1, 0)}
    {lin('wood', ['#d59a5c', '#a9683a', '#7a4524'])}
    {lin('ashy', ['#e9e4dc', '#c8c0b5', '#a59c92'])}
    {lin('steel', ['#f6fafc', '#b9c8d2', '#7f93a2'], 1, 0.4)}
    {lin('bowl', ['#ffffff', '#eef3f7', '#bccbd8'], 1, 0.6)}
    {lin('stone', ['#e4e2dd', '#b8b4ad'])}
  </defs>
);

/* ---- people: the face goes on by hand, turned the way each head is turned ---- */
type Look = {e: [number, number, number][]; m?: [number, number, number]; tilt?: number; g?: number};
const HEAD = {
  sip: {e: [[230, 130, 13.5], [281, 130, 15]], m: [249, 187, 34], g: -0.35},
  stare: {e: [[347, 146, 15], [401, 139, 13.5]], m: [381, 203, 32], tilt: -7, g: 0.35},
  place: {e: [[366, 144, 15], [413, 141, 12]], m: [399, 214, 26], tilt: -4, g: 0.4},
  present: {e: [[324, 132, 15], [380, 132, 15]], m: [352, 190, 38], g: 0},
  write: {e: [[262, 153, 14.5], [312, 153, 13]], m: [283, 207, 30], tilt: 8, g: 0.35},
  startle: {e: [[388, 233, 15.5], [442, 227, 13.5]], tilt: -5, g: 0.2},
  run: {e: [[719, 138, 13.5]], m: [735, 202, 22], g: 0.3},
  cheer: {e: [[268, 204, 15], [330, 204, 15]], g: 0},
} satisfies Record<string, Look>;
export type Who = keyof typeof HEAD;
const TALL = 1324,
  SKIN = '#cf9264',
  BROW = '#241f28';
export const Kid: React.FC<{t: number; id: Who; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; shut?: number; o?: number; shadow?: boolean}> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, shut = 0, o = 1, shadow}) => {
  const k = gh / TALL,
    W = 1 / sc(id, 1),
    H = hOf(id, W),
    f: Look = HEAD[id],
    chief = id === 'sip' || id === 'stare' || id === 'place' || id === 'present',
    seed = chief ? 0.5 : 1.3;
  const sh = mood === 'shock',
    joy = mood === 'laugh' || mood === 'happy',
    wo = mood === 'worry',
    sly = mood === 'sly',
    look = cl((flip ? -lx : lx) + (f.g || 0), -1, 1);
  return (
    <g opacity={cl(o)}>
      {shadow && <ellipse cx={x} cy={y - 4} rx={gh * 0.16} ry={gh * 0.02} fill="#23364d" opacity=".22" />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <g>
          {f.e.map(([ex, ey, r], i) => (
            <g key={i} transform={`translate(${ex} ${ey}) rotate(${f.tilt || 0})`}>
              <Eye
                x={0}
                y={0}
                r={r * (sh ? 1.15 : 1)}
                ry={r * (sh ? 1.45 : 1.2)}
                lx={look}
                ly={ly}
                p={sh ? 0.4 : 0.6}
                w="#fffaf0"
                lid={sly ? 0.36 : chief && !sh && !joy ? 0.16 : 0}
                skin={SKIN}
                closed={joy ? 1 : Math.max(shut, blink(t, seed))}
                happy={joy}
                brow={[sh ? 0.75 : 0.5, (i === 0 ? -1 : 1) * (wo ? 15 : sly ? -11 : 4) * (f.e.length === 1 ? -1 : 1), 0]}
                bc={BROW}
                line="#1c1c33"
              />
              {chief && !joy && <path d={`M${-r} ${-r * 0.5}Q0 ${-r * 1.55} ${r * 1.12} ${-r * 0.42}`} stroke="#1c1c26" strokeWidth={3.6} fill="none" strokeLinecap="round" />}
            </g>
          ))}
          {f.m && (
            <g transform={`translate(${f.m[0]} ${f.m[1]}) rotate(${f.tilt || 0})`}>
              {sh ? (
                <ellipse rx={f.m[2] * 0.22} ry={f.m[2] * 0.32} fill="#6b2230" />
              ) : mood === 'laugh' ? (
                <Laugh x={0} y={-8} w={f.m[2] * 1.15} h={f.m[2] * 0.6} />
              ) : (
                <Arc x={sly ? 3 : 0} y={0} w={f.m[2] * (sly ? 0.8 : 1)} b={wo ? -9 : joy || mood === 'happy2' ? 14 : chief ? 4 : 8} s={5} c={chief ? '#a8323c' : '#7c3a30'} />
              )}
            </g>
          )}
        </g>
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands: to put something in a hand */
export const at = (id: Who, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const k = gh / TALL,
    W = 1 / sc(id, 1),
    H = hOf(id, W);
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** hides whatever is below the edge of a table or a wall */
export const Behind: React.FC<{y: number; id: string; children: any}> = ({y, id, children}) => (
  <g>
    <clipPath id={id}>
      <rect x={-400} y={-900} width={2800} height={y + 900} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

/* ---- hands and arms of everything that is drawn ---- */
export type Hand = {x: number; y: number; k?: 'fist' | 'thumb' | 'open'; a?: number};
const Arm: React.FC<{x: number; y: number; h: Hand; c: string; w?: number; bend?: number; c2?: string}> = ({x, y, h, c, w = 17, bend = 26, c2 = c}) => {
  const d = `M${x} ${y}Q${(x + h.x) / 2 + (h.x > x ? 6 : -6)} ${(y + h.y) / 2 + bend} ${h.x} ${h.y}`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={w + 8} fill="none" />
      <path d={d} stroke={c} strokeWidth={w} fill="none" />
      <g transform={`translate(${h.x} ${h.y}) rotate(${h.a || 0}) scale(${h.x < x ? -1 : 1} 1)`} fill={c2} stroke={INK} strokeWidth={4}>
        {h.k === 'thumb' && <rect x={-9} y={-40} width={15} height={34} rx={7.5} />}
        {h.k === 'open' && [-34, -6, 22].map((g) => <rect key={g} x={-6.5} y={-37} width={13} height={30} rx={6.5} transform={`rotate(${g})`} />)}
        <rect x={-18} y={-17} width={36} height={33} rx={15} />
        {h.k === 'thumb' && <path d="M4 -6h12M4 3h12" strokeWidth={2.6} fill="none" />}
      </g>
    </g>
  );
};
/** a cloud: arcs from point to point round an egg */
const puff = (w: number, h: number, n: number, t: number, seed: number, wob = 1) => {
  const p = [...Array(n)].map((_, i) => {
    const g = (i / n) * Math.PI * 2 - Math.PI / 2,
      q = 1 + 0.045 * wob * sn(t, 1.9 + rnd(i + seed), rnd(i * 3 + seed));
    return [Math.cos(g) * (w / 2) * q, Math.sin(g) * (h / 2) * q];
  });
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 1; i <= n; i++) {
    const [x, y] = p[i % n],
      [a, b] = p[i - 1],
      r = Math.hypot(x - a, y - b) * 0.6;
    d += `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d + 'Z';
};

/* ---- atoms and molecules. White = hydrogen, coral = oxygen, blue = nitrogen ---- */
export type El = 'H' | 'O' | 'N';
const EDGE = {H: '#5a5089', O: '#7c2219', N: '#244f7d'};
export const Atom: React.FC<{t: number; el: El; x: number; y: number; r: number; mood?: Mood | null; lx?: number; ly?: number; seed?: number}> = ({t, el, x, y, r, mood = null, lx = 0, ly = 0, seed = 0}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
    <circle r={r} fill={`url(#a${el})`} stroke={EDGE[el]} strokeWidth={Math.max(1.6, r * 0.06)} />
    <ellipse cx={-r * 0.4} cy={-r * 0.52} rx={r * 0.24} ry={r * 0.13} fill="#fff" opacity={0.8} transform={`rotate(-34 ${-r * 0.4} ${-r * 0.52})`} />
    {mood && <Face t={t} r={r * 1.35} mood={mood} lx={lx} ly={ly} skin={el === 'H' ? '#ece7fb' : el === 'O' ? '#f0745f' : '#86bcec'} ink={el === 'O' ? '#4d120c' : '#2a2550'} seed={seed} gap={0.27} />}
  </g>
);
export const Grip: React.FC<{x: number; y: number; r: number; a: number; c: string}> = ({x, y, r, a, c}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} fill={c} stroke={INK} strokeWidth={Math.max(1.5, r * 0.05)}>
    <rect x={-r * 0.2} y={-r * 0.2} width={r * 0.4} height={r * 0.4} rx={r * 0.18} />
    <path d={`M${-r * 0.05} ${-r * 0.2}v${r * 0.4}`} fill="none" />
  </g>
);
/** two atoms of one gas, hand in hand. This is the only way a gas is ever drawn */
export const Pair: React.FC<{t: number; el: El; x: number; y: number; r: number; a?: number; mood?: Mood | null; lx?: number; ly?: number; seed?: number}> = ({t, el, x, y, r, a = 0, mood = null, lx = 0, ly = 0, seed = 0}) => {
  const g = (a * Math.PI) / 180,
    d = r * 0.9;
  return (
    <g>
      {[-1, 1].map((k) => (
        <Atom key={k} t={t} el={el} x={x + k * Math.cos(g) * d} y={y + k * Math.sin(g) * d} r={r} mood={mood} lx={lx} ly={ly} seed={seed + k} />
      ))}
      {r > 14 && <Grip x={x + Math.sin(g) * -r * 0.55} y={y + Math.cos(g) * r * 0.55} r={r} a={a} c={el === 'H' ? '#fff' : el === 'O' ? '#ff9a86' : '#a9d2f5'} />}
    </g>
  );
};
export const HOH = 104.5;
/** where the two small ones sit on the big one: always 104.5 degrees apart, never in a line. a = where the pair of ears points, 0 = up */
export const ears = (x: number, y: number, R: number, a = 0): [P, P] =>
  [-1, 1].map((k) => {
    const g = ((a - 90 + (k * HOH) / 2) * Math.PI) / 180;
    return [x + Math.cos(g) * R * 1.28, y + Math.sin(g) * R * 1.28] as P;
  }) as [P, P];
export const WaterMol: React.FC<{t: number; x: number; y: number; R: number; a?: number; mood?: Mood | null; lx?: number; ly?: number; seed?: number; grip?: boolean; small?: Mood | null}> = ({t, x, y, R, a = 0, mood = null, lx = 0, ly = 0, seed = 0, grip, small = null}) => {
  const e = ears(x, y, R, a);
  return (
    <g>
      {e.map(([hx, hy], i) => (
        <Atom key={i} t={t} el="H" x={hx} y={hy} r={R * 0.58} mood={small} seed={seed + i} lx={lx} ly={ly} />
      ))}
      <Atom t={t} el="O" x={x} y={y} r={R} mood={mood} lx={lx} ly={ly} seed={seed} />
      {grip &&
        e.map(([hx, hy], i) => {
          const g = (Math.atan2(hy - y, hx - x) * 180) / Math.PI;
          return (
            <g key={i} transform={`translate(${mix(x, hx, 0.72)} ${mix(y, hy, 0.72)}) rotate(${g}) scale(.62)`} fill="#ff9a86" stroke={INK} strokeWidth={R * 0.035} strokeLinejoin="round">
              {[-1, 0, 1].map((q) => (
                <rect key={q} x={-R * 0.12} y={q * R * 0.17 - R * 0.085} width={R * 0.42} height={R * 0.17} rx={R * 0.085} />
              ))}
              <rect x={-R * 0.3} y={-R * 0.27} width={R * 0.34} height={R * 0.54} rx={R * 0.16} />
            </g>
          );
        })}
    </g>
  );
};

/* ---- the counting. Every scene that shows atoms takes its numbers from here ---- */
/** k batches: for every pair of oxygen two pairs of hydrogen, and two molecules of water come out */
export const batch = (k: number) => ({h2: 2 * k, o2: k, water: 2 * k});
/** One batch and one hydrogen pair too many. brk: the pairs let go. join: each oxygen takes two. 4 + 2 white and 2 coral go in; two waters and one whole white pair come out. Units: S pixels. */
export const react = (brk: number, join: number, cx: number, cy: number, S: number, t = 0) => {
  const h0: P[] = [[-2.62, -0.35], [-2.14, -0.35], [2.14, -0.35], [2.62, -0.35]],
    h1: P[] = [[-2.75, -1.0], [-0.55, -1.42], [0.6, -1.5], [2.75, -1.05]],
    o0: P[] = [[-0.45, 0.25], [0.45, 0.25]],
    o1: P[] = [[-1.35, 0.45], [1.35, 0.45]],
    R = 0.5;
  const w = [ears(o1[0][0], o1[0][1], R), ears(o1[1][0], o1[1][1], R)],
    // each big one ends with one white ball from each old pair
    h2: P[] = [w[0][0], w[1][0], w[0][1], w[1][1]];
  const go = (a: P, b: P, c: P, i: number): P => {
    const x = mix(mix(a[0], b[0], brk), c[0], join),
      y = mix(mix(a[1], b[1], brk), c[1], join) + Math.sin(join * Math.PI) * -0.3 * [0.5, 1.9, -0.9, 0.5, 0, 0][i];
    const q = 1 - join; // once they hold hands they no longer sway one by one
    return [cx + (x + sn(t, 3.7, i * 0.21 * brk) * 0.04 * q) * S, cy + (y + sn(t, 3.1, i * 0.33 * brk) * 0.05 * q) * S];
  };
  return {
    h: h0.map((p, i) => go(p, h1[i], h2[i], i)),
    o: o0.map((p, i) => go(p, o1[i], o1[i], i + 4)),
    R: R * S,
    r: R * 0.58 * S,
    /** the pair that is too many never comes apart */
    extra: 1,
  };
};
/** spots that are spread evenly over a box, so that nothing lands on top of something else; i of n */
export const spot = (i: number, n: number, x: number, y: number, w: number, h: number, t: number, v = 1): P => {
  const q = 0.2 * Math.sqrt((w * h) / n);
  return [x + w * ((0.5 + i * 0.7548777) % 1) + sn(t * v, 5 + rnd(i * 3) * 4, rnd(i * 7)) * q, y + h * ((0.5 + i * 0.5698403) % 1) + sn(t * v, 4.4 + rnd(i * 5) * 4, rnd(i * 11)) * q];
};
/** pairs of one gas drifting about in a box; from/all: when two gases share the box, each spot is used once; show 0..1: how many are there already */
export const Drift: React.FC<{t: number; el: El; n: number; x: number; y: number; w: number; h: number; r: number; v?: number; seed?: number; mood?: Mood | null; from?: number; all?: number; show?: number}> = ({t, el, n, x, y, w, h, r, v = 1, seed = 0, mood = null, from = 0, all = n, show = 1}) => (
  <g>
    {[...Array(n)].map((_, k) => {
      const i = k + from,
        [px, py] = spot(i + seed, all, x, y, w, h, t, v),
        big = cl(show * n - k);
      if (big < 0.05) return null;
      return <Pair key={k} t={t} el={el} r={r * big * (0.92 + 0.16 * rnd(i * 11 + seed))} x={px} y={py} a={t * v * 22 * (rnd(i * 2 + seed) > 0.5 ? 1 : -1) * (0.5 + rnd(i * 9)) + i * 50} mood={mood} seed={i} />;
    })}
  </g>
);

/* ---- hydrogen: thin, light, never still. x, y = the middle of the body ---- */
export const Hydro: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; a?: number; L?: Hand; R?: Hand; string?: number; soot?: number; shut?: number; o?: number; sq?: number}> = ({t, x, y, s = 1, mood = 'happy2', lx = 0, ly = 0, a = 0, L, R, string = 1, soot = 0, shut = 0, o = 1, sq = 0}) => {
  const j = sn(t, 0.55) * 3,
    st = 1 + sn(t, 0.8) * 0.025 - sq,
    d = puff(168, 286, 11, t * 1.6, 3, 1.3);
  return (
    <g opacity={o} transform={`translate(${x + j} ${y + sn(t, 1.3) * 7}) rotate(${a + sn(t, 1.7) * 3}) scale(${s * (2 - st)} ${s * st})`} strokeLinejoin="round">
      {string > 0 && (
        <path d={`M6 -2Q${30 + sn(t, 1.1) * 20} 90 ${8 + sn(t, 1.4) * 22} ${170 + 40 * string}T${sn(t, 1.2) * 30} ${190 + 130 * string}`} stroke="#d99510" strokeWidth={5} fill="none" strokeLinecap="round" />
      )}
      <path d={d} fill="#fff" opacity=".45" transform="scale(1.1)" />
      <path d={d} fill="url(#bH)" stroke={INK} strokeWidth={5} opacity=".94" />
      {[...Array(7)].map((_, i) => (
        <Pair key={i} t={t} el="H" r={7.5} x={sn(t, 2.3 + rnd(i) * 2, rnd(i * 3)) * 48} y={(i < 2 ? -104 : 92) + sn(t, 1.9 + rnd(i * 5), rnd(i * 7)) * (i < 2 ? 14 : 34)} a={t * 160 + i * 50} />
      ))}
      <ellipse cx={-46} cy={-86} rx={13} ry={30} fill="#fff" opacity=".9" transform="rotate(16 -46 -86)" />
      <g transform="translate(4 -40)">
        <Face t={t} r={104} mood={mood} lx={lx} ly={ly} skin="#f2edff" ink={INK} seed={2} shut={shut} />
        {mood !== 'shock' && [-1, 1].map((k) => <ellipse key={k} cx={k * 50} cy={18} rx={12} ry={7} fill="#ff9ab0" opacity=".55" />)}
      </g>
      {/* the bow tie it never takes off */}
      <g transform={`translate(4 22) rotate(${sn(t, 0.9) * 5})`} fill="#ffcf2f" stroke={INK} strokeWidth={4}>
        <path d="M0 0L-34 -19V19ZM0 0L34 -19V19Z" />
        <circle r={9} />
      </g>
      {soot > 0 && (
        <g opacity={soot} fill="#55506b">
          {[[-40, -70, 13], [38, -92, 10], [52, -20, 12], [-52, 0, 9], [10, 70, 12]].map(([q, w, r], i) => (
            <ellipse key={i} cx={q} cy={w} rx={r} ry={r * 0.7} opacity=".5" />
          ))}
          <path d="M-20 -146q-14 -22 0 -36t0 -34M14 -146q14 -20 2 -34t4 -30" stroke="#6b6785" strokeWidth={6} fill="none" strokeLinecap="round" opacity=".7" />
        </g>
      )}
      <Arm x={-66} y={20} h={L || {x: -112, y: 62 + sn(t, 0.7) * 10, k: 'open', a: -150}} c="#efeaff" />
      <Arm x={66} y={20} h={R || {x: 112, y: 58 + sn(t, 0.7, 0.4) * 10, k: 'open', a: 150}} c="#efeaff" />
    </g>
  );
};

/* ---- oxygen: broad, calm, and behind you all the way. x, y = the middle of the body ---- */
export const Oxy: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; a?: number; L?: Hand; R?: Hand; o?: number; shut?: number}> = ({t, x, y, s = 1, mood = 'happy2', lx = 0, ly = 0, a = 0, L, R, o = 1, shut = 0}) => {
  const d = puff(310, 262, 12, t * 0.7, 8, 0.8),
    br = 1 + sn(t, 3.4) * 0.018;
  return (
    <g opacity={o} transform={`translate(${x} ${y + sn(t, 3.4) * 5}) rotate(${a + sn(t, 4.1) * 1.2}) scale(${s * (2 - br)} ${s * br})`} strokeLinejoin="round">
      <path d={d} fill="#ffc7b8" opacity=".5" transform="scale(1.07)" />
      <path d={d} fill="url(#bO)" stroke={INK} strokeWidth={5} opacity=".95" />
      {[...Array(6)].map((_, i) => (
        <Pair key={i} t={t} el="O" r={11} x={sn(t, 6 + rnd(i) * 3, rnd(i * 3)) * 106} y={(i % 2 ? 78 : -86) + sn(t, 5 + rnd(i * 5), rnd(i * 7)) * 16} a={t * 26 + i * 40} />
      ))}
      <ellipse cx={-92} cy={-72} rx={18} ry={34} fill="#fff" opacity=".55" transform="rotate(38 -92 -72)" />
      <g transform="translate(0 -4)">
        <Face t={t} r={136} mood={mood} lx={lx} ly={ly} skin="#fb947e" ink="#54170f" seed={6} shut={shut} />
        {[-1, 1].map((k) => (
          <ellipse key={k} cx={k * 74} cy={22} rx={16} ry={9} fill="#d8402f" opacity=".45" />
        ))}
      </g>
      <Arm x={-128} y={26} h={L || {x: -170, y: 74, k: 'fist'}} c="#f4806a" w={24} />
      <Arm x={128} y={26} h={R || {x: 170, y: 74, k: 'fist'}} c="#f4806a" w={24} />
    </g>
  );
};

/* ---- fire. x, y = the bottom of the flame, h = how tall ---- */
export const Flame: React.FC<{t: number; x: number; y: number; h: number; w?: number; mood?: Mood; lx?: number; ly?: number; a?: number; L?: Hand; R?: Hand; o?: number; shut?: number; glow?: number}> = ({t, x, y, h, w = h * 0.62, mood = 'happy2', lx = 0, ly = 0, a = 0, L, R, o = 1, shut = 0, glow = 1}) => {
  if (h < 2 || o <= 0) return null;
  const q = Math.sin(t * 9) * 0.05 + Math.sin(t * 14.3) * 0.035,
    q2 = Math.sin(t * 11 + 1) * 0.06;
  const shape = (k: number, m = 1) => {
    const W = w * k,
      H = h * k * (1 + q2 * 0.6) * m;
    return `M0 0C${-W * 0.62} 0 ${-W * 0.66} ${-H * 0.34} ${-W * 0.4} ${-H * 0.55}C${-W * (0.3 - q)} ${-H * 0.64} ${-W * 0.34} ${-H * 0.72} ${-W * (0.3 - q * 2)} ${-H * 0.8}C${-W * 0.08} ${-H * 0.72} ${W * (0.02 + q)} ${-H * 0.82} ${W * (0.06 + q * 2)} ${-H}C${W * 0.24} ${-H * 0.8} ${W * 0.2} ${-H * 0.68} ${W * 0.36} ${-H * (0.66 + q)}C${W * 0.36} ${-H * 0.56} ${W * 0.62} ${-H * 0.4} ${W * 0.52} ${-H * 0.2}C${W * 0.44} ${-H * 0.04} ${W * 0.2} 0 0 0Z`;
  };
  return (
    <g opacity={o} stroke="none">
      <Glow x={x} y={y - h * 0.45} r={h * 1.25} c="#ffd98a" o={(0.62 + 0.08 * sn(t, 0.5)) * glow} />
      <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.1) * 1.5})`} strokeLinejoin="round">
        <path d={shape(1)} fill="url(#fOut)" stroke="#b8400f" strokeWidth={Math.max(2, h * 0.018)} />
        <path d={shape(0.76, 1.02)} fill="#ffc93a" />
        <path d={shape(0.52, 0.98)} fill="#fff0a6" />
        <g transform={`translate(0 ${-h * 0.27})`}>
          <Face t={t} r={h * 0.34} mood={mood} lx={lx} ly={ly} skin="#ffe48a" ink="#7a2606" seed={9} shut={shut} />
        </g>
        {L && <Arm x={-w * 0.42} y={-h * 0.22} h={L} c="#ffa52e" w={h * 0.045 + 3} />}
        {R && <Arm x={w * 0.42} y={-h * 0.22} h={R} c="#ffa52e" w={h * 0.045 + 3} />}
      </g>
    </g>
  );
};
export const Smoke: React.FC<{t: number; a: number; x: number; y: number; s?: number; life?: number}> = ({t, a, x, y, s = 1, life = 3}) => {
  const p = (t - a) / life;
  if (p < 0 || p > 1) return null;
  const k = pr(t, a, a + 0.8, eo);
  return (
    <path d={`M${x} ${y}q${-26 * s + sn(t, 2) * 8} ${-50 * s * k} 0 ${-100 * s * k}t${sn(t, 2.4) * 14} ${-110 * s * k}`} stroke="#8d93a6" strokeWidth={11 * s} strokeLinecap="round" fill="none" opacity={0.55 * (1 - p)} />
  );
};

/* ---- the Chief's candle in its glass. x, y = where the brass foot stands. lid: 0 = away, 1 = on ---- */
export const CANDLE = {wick: 104, glassW: 150, glassH: 292};
export const Candle: React.FC<{t: number; x: number; y: number; s?: number; flame?: number; mood?: Mood; lx?: number; ly?: number; lid?: number; rattle?: number; children?: any; shut?: number}> = ({t, x, y, s = 1, flame = 118, mood = 'happy2', lx = 0, ly = 0, lid, rattle = 0, children, shut}) => {
  const {wick, glassW: w, glassH: h} = CANDLE,
    j = rattle * Math.sin(t * 70) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={4} rx={150} ry={18} fill="#3a2a12" opacity=".2" />
      <ellipse cy={-8} rx={112} ry={20} fill="url(#brass)" stroke={INK} strokeWidth={4} />
      <ellipse cy={-15} rx={96} ry={15} fill="#f0c65a" stroke={INK} strokeWidth={3} />
      <rect x={-21} y={-90} width={42} height={76} rx={7} fill="url(#wax)" stroke={INK} strokeWidth={4} />
      <path d={`M0 -88v-16`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <Flame t={t} x={0} y={-wick + 8} h={flame} mood={mood} lx={lx} ly={ly} shut={shut} />
      {children}
      <g transform={`translate(${j} 0) rotate(${j * 0.5})`}>
        <path d={`M${-w / 2} ${-20 - h}V-20Q0 6 ${w / 2} -20V${-20 - h}`} fill="#dff5ff" fillOpacity=".2" stroke="#6d9bb5" strokeWidth={5} />
        <ellipse cy={-20 - h} rx={w / 2} ry={13} fill="#fff" fillOpacity=".25" stroke="#6d9bb5" strokeWidth={5} />
        <path d={`M${-w / 2 + 17} ${-h + 8}V-62`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity=".75" />
        <path d={`M${w / 2 - 15} ${-h + 30}v70`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity=".6" />
      </g>
      {lid !== undefined && <Lid x={0} y={-20 - h} />}
    </g>
  );
};
export const Lid: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="url(#brass)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-88 4Q-80 -34 0 -38Q80 -34 88 4Q0 24 -88 4Z" />
    <circle cy={-50} r={14} />
    <path d="M-60 -10Q-30 -24 0 -26" stroke="#fffbe0" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
/** a lantern on a stand, its flame behind glass */
export const Lantern: React.FC<{t: number; x: number; y: number; s?: number; flame?: number; mood?: Mood; lx?: number}> = ({t, x, y, s = 1, flame = 90, mood = 'happy2', lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={4}>
    <ellipse cy={2} rx={60} ry={9} fill="#23364d" opacity=".25" stroke="none" />
    <path d="M-44 0H44L30 -14H-30Z" fill="url(#navy)" />
    <rect x={-7} y={-210} width={14} height={200} fill="url(#navy)" />
    <path d="M-76 -210H76L62 -234H-62Z" fill="url(#brass)" />
    <Flame t={t} x={0} y={-234} h={flame} mood={mood} lx={lx} />
    <path d="M-60 -234V-420Q-60 -500 0 -500T60 -420V-234Z" fill="#dff5ff" fillOpacity=".22" stroke="#6d9bb5" />
    <path d="M-42 -400v130" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity=".7" />
  </g>
);

/* ---- one long coat. x, y = the hem on the ground ---- */
export const Coat: React.FC<{t: number; x: number; y: number; s?: number; top?: number; low?: number; hat?: number; mood?: Mood; lx?: number; ly?: number; peek?: Mood; leak?: number; empty?: boolean; a?: number; L?: Hand; R?: Hand; third?: number; tag?: boolean; walk?: number; o?: number}> = ({t, x, y, s = 1, top = 0, low = 0, hat = 0, mood = 'happy2', lx = 0, ly = 0, peek = 'happy2', leak = 0, empty, a = 0, L, R, third = 0, tag, walk = 0, o = 1}) => {
  const W = -286, // the waist, where the bow comes in two parts
    b = sn(t, 1.9) * 5,
    st = walk ? Math.sin(t * 9) : 0;
  return (
    <g opacity={o} transform={`translate(${x} ${y - Math.abs(st) * 14 * walk}) rotate(${a + st * 4 * walk}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
      <g transform={`rotate(${low})`}>
        {!empty && [-1, 1].map((k) => <ellipse key={k} cx={k * 62} cy={-14 - (k * st > 0 ? 12 : 0) * walk} rx={46} ry={22} fill="url(#bO)" />)}
        <path d={`M-104 ${W}C${-176 - b} -236 ${-206 - b} -150 -172 -34Q0 6 172 -34C${206 + b} -150 ${176 + b} -236 104 ${W}Z`} fill="url(#cCoat2)" />
        <path d={`M-126 -210Q-150 -120 -128 -44M128 -200Q150 -120 132 -44`} stroke="#b97a0c" strokeWidth={4} fill="none" opacity=".6" />
        {/* somebody is looking out between the buttons */}
        <path d="M-4 -238Q-10 -120 2 -20" stroke="#a86a08" strokeWidth={5} fill="none" />
        {!empty && (
          <g>
            <path d="M-58 -172Q0 -218 58 -172Q0 -128 -58 -172Z" fill="#c7402f" strokeWidth={4} />
            <clipPath id="peep">
              <path d="M-58 -172Q0 -218 58 -172Q0 -128 -58 -172Z" />
            </clipPath>
            <g clipPath="url(#peep)">
              <g transform="translate(0 -166)" stroke="none">
                <Face t={t} r={84} mood={peek} lx={lx} ly={ly} skin="#f0745f" ink="#54170f" seed={6} gap={0.28} />
              </g>
            </g>
          </g>
        )}
        {[-108, -58].map((q) => (
          <Button key={q} x={18} y={q} />
        ))}
        {third > 0 && !empty && (
          <g stroke="none" transform={`translate(0 -112) scale(${third})`}>
            <Arm x={0} y={0} h={{x: 96, y: -42, k: 'thumb'}} c="#f4806a" w={24} />
          </g>
        )}
      </g>
      <g transform={`rotate(${low * 0.3}) translate(0 ${W + 10}) rotate(${top}) translate(0 ${-W - 10})`}>
        {!empty && (
          <g stroke="none">
            {leak > 0 && [0, 1, 2].map((i) => <path key={i} d={puff(70 - i * 12, 60 - i * 10, 7, t, i)} transform={`translate(${40 + sn(t, 1.4, i * 0.3) * 18} ${-560 - i * 52 * leak}) scale(${leak})`} fill="url(#bH)" stroke={INK} strokeWidth={4} />)}
            <path d={puff(146, 156, 9, t * 1.5, 3, 1.1)} transform="translate(0 -500)" fill="url(#bH)" stroke={INK} strokeWidth={5} />
            <g transform="translate(4 -496)">
              <Face t={t} r={98} mood={mood} lx={lx} ly={ly} skin="#f2edff" ink={INK} seed={2} />
            </g>
          </g>
        )}
        <path d={`M-52 -452Q-108 -440 -112 -392L-108 ${W + 16}Q0 ${W + 36} 108 ${W + 16}L112 -392Q108 -440 52 -452Q0 -404 -52 -452Z`} fill="url(#cCoat)" />
        <path d="M-56 -456L-92 -410L-34 -382L0 -424L34 -382L92 -410L56 -456Q0 -412 -56 -456Z" fill="#ffe98a" />
        <path d={`M0 -424V${W + 28}`} stroke="#a86a08" fill="none" />
        {[-370, -330, -290].map((q) => (
          <Button key={q} x={18} y={q} />
        ))}
        {tag && (
          <g transform="translate(-58 -346) rotate(-9)">
            <rect x={-51} y={-19} width={102} height={38} rx={7} fill="#fff" strokeWidth={3.5} />
            <g stroke="none">
              <Txt x={0} y={8} s={23} c="#2b7fb8">
                WATER
              </Txt>
            </g>
          </g>
        )}
        {!empty && (
          <g stroke="none">
            <Arm x={-102} y={-396} h={L || {x: -150, y: -290 + sn(t, 1.3) * 6, k: 'open', a: 190}} c="#ffcf2f" c2="#f4f0ff" w={36} bend={10} />
            <Arm x={102} y={-396} h={R || {x: 150, y: -290 + sn(t, 1.3, 0.4) * 6, k: 'open', a: 170}} c="#ffcf2f" c2="#f4f0ff" w={36} bend={10} />
          </g>
        )}
        {!empty && <Hat x={0} y={-556 - hat * 90} a={hat * 16 + sn(t, 2.1) * 2} />}
      </g>
    </g>
  );
};
const Button: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} fill="#fff6dc" strokeWidth={3}>
    <circle r={12} />
    <path d="M-4 -4L4 4M4 -4L-4 4" strokeWidth={2.4} stroke="#8a6a30" />
  </g>
);
export const Hat: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-62 0Q-66 -74 -24 -78Q0 -66 24 -78Q66 -74 62 0Z" fill="url(#cCoat)" />
    <path d="M-63 -22Q0 -6 63 -22V2Q0 18 -63 2Z" fill="#27426c" />
    <path d="M-112 6Q-96 -14 -62 -4Q0 12 62 -4Q96 -14 112 6Q60 34 0 34Q-60 34 -112 6Z" fill="url(#cCoat2)" />
  </g>
);

/* ---- water: one new thing. x, y = where it stands ---- */
const DROP = 'M6 -344C22 -282 112 -226 112 -138A112 112 0 0 1 -112 -138C-112 -226 -10 -268 6 -344Z';
export const Aqua: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; a?: number; L?: Hand; R?: Hand; walk?: number; sit?: number; suit?: number; o?: number; shut?: number; flip?: boolean; shadow?: boolean; cap?: boolean}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, ly = 0, a = 0, L, R, walk = 0, sit = 0, suit = 0, o = 1, shut = 0, flip, shadow = true}) => {
  const st = walk * Math.sin(t * 8),
    b = 1 + sn(t, 2.6) * 0.012,
    arm = suit > 0.5 ? '#35568a' : '#6fcfe9';
  return (
    <g opacity={o}>
      {shadow && <ellipse cx={x} cy={y} rx={112 * s} ry={15 * s} fill="#1d5f86" opacity=".22" />}
      <g transform={`translate(${x} ${y - Math.abs(st) * 9 * s}) rotate(${a + st * 3}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
        {[-1, 1].map((k) => {
          const f = k * 46 + st * k * 26,
            u = (k * st > 0 ? 20 : 0) * walk;
          return (
            <g key={k}>
              <path d={`M${k * 42} -52L${f} ${-14 - u}`} stroke={INK} strokeWidth={26} />
              <path d={`M${k * 42} -52L${f} ${-14 - u}`} stroke={suit > 0.5 ? '#27426c' : '#4fb6da'} strokeWidth={17} />
              <ellipse cx={f + 8} cy={-10 - u} rx={30} ry={14} fill={suit > 0.5 ? '#f3705a' : '#3fa5d0'} stroke={INK} strokeWidth={4.5} />
            </g>
          );
        })}
        <g transform={`translate(0 ${sit * 30}) scale(${2 - b} ${b})`}>
          <path d={DROP} fill="url(#wDrop)" stroke={INK} strokeWidth={5} />
          <path d="M-86 -150A88 88 0 0 0 -34 -60" stroke="#fff" strokeWidth={13} fill="none" opacity=".5" />
          <ellipse cx={-50} cy={-206} rx={15} ry={32} fill="#fff" opacity=".85" transform="rotate(34 -50 -206)" />
          <circle cx={-76} cy={-158} r={8} fill="#fff" opacity=".8" />
          {suit > 0 && (
            <g>
              <clipPath id="dropc">
                <path d={DROP} />
              </clipPath>
              <g clipPath="url(#dropc)" transform={`translate(0 ${(1 - suit) * 120 - 24})`}>
                <path d="M-130 -92Q0 -58 130 -92V60H-130Z" fill="url(#navy)" stroke={INK} strokeWidth={5} />
                <path d="M-130 -52Q0 -22 130 -52" stroke="#fff3cf" strokeWidth={13} fill="none" strokeLinecap="butt" />
                <path d="M0 -74V-20" stroke={INK} strokeWidth={4} />
              </g>
              {suit > 0.9 && <path transform="translate(0 -24)" d="M-52 -84L-8 -70L-34 -48ZM52 -84L8 -70L34 -48Z" fill="#f3705a" stroke={INK} strokeWidth={4} />}
              <path d={DROP} fill="none" stroke={INK} strokeWidth={5} />
            </g>
          )}
          <g transform={`translate(0 ${-146 - 32 * suit})`}>
            <Face t={t} r={112} mood={mood} lx={lx} ly={ly} skin="#8bdcf0" ink="#123a57" seed={4} shut={shut} />
            {[-1, 1].map((k) => (
              <ellipse key={k} cx={k * 62} cy={16} rx={13} ry={7} fill="#ff9aa8" opacity=".5" />
            ))}
          </g>
        </g>
        <Arm x={-98} y={-116 + sit * 30} h={L || {x: -130, y: -58 + sit * 30 + st * 14, k: 'fist'}} c={arm} c2="#8fdef2" w={18} />
        <Arm x={98} y={-116 + sit * 30} h={R || {x: 130, y: -58 + sit * 30 - st * 14, k: 'fist'}} c={arm} c2="#8fdef2" w={18} />
      </g>
    </g>
  );
};

/* ---- small things ---- */
/** the one free uniform */
export const Uniform: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.7) * 3}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 -26q0 -20 14 -20t10 -18t-20 -4" fill="none" stroke="#9a6a14" strokeWidth={6} strokeLinecap="round" />
    <path d="M-62 0L0 -28L62 0" fill="none" stroke="#9a6a14" strokeWidth={8} strokeLinecap="round" />
    <path d="M-46 -6L-94 26L-116 132L-76 142L-66 84V176H66V84L76 142L116 132L94 26L46 -6Q0 20 -46 -6Z" fill="url(#navy)" />
    <path d="M-66 122H66M-111 108L-72 118M111 108L72 118" stroke="#fff3cf" strokeWidth={14} />
    <path d="M-46 -6L0 40L46 -6L22 -14Q0 6 -22 -14Z" fill="#f3705a" />
    <path d="M0 40V176" fill="none" strokeWidth={4} />
    {[66, 94, 150].map((q) => (
      <circle key={q} cx={13} cy={q} r={6} fill="#ffd23a" strokeWidth={2.5} />
    ))}
  </g>
);
/** hh:mm on a round clock; the five is marked */
export const Clock: React.FC<{t: number; x: number; y: number; r: number; m: number; hit?: number}> = ({x, y, r, m, hit = 0}) => {
  const min = m * 6,
    hr = (4 + m / 60) * 30;
  return (
    <g transform={`translate(${x} ${y}) rotate(${hit * 5}) scale(${1 + Math.abs(hit) * 0.08})`} stroke={INK} strokeWidth={r * 0.05} strokeLinecap="round">
      <circle r={r * 1.12} fill="url(#brass)" />
      <circle r={r * 0.96} fill="#fffdf5" />
      <path d={`M0 0L${Math.sin((135 * Math.PI) / 180) * r * 0.94} ${-Math.cos((135 * Math.PI) / 180) * r * 0.94}A${r * 0.94} ${r * 0.94} 0 0 1 ${Math.sin((165 * Math.PI) / 180) * r * 0.94} ${-Math.cos((165 * Math.PI) / 180) * r * 0.94}Z`} fill="#ffb3a0" stroke="none" />
      {[...Array(12)].map((_, i) => (
        <path key={i} d={`M0 ${-r * 0.84}V${-r * (i % 3 ? 0.76 : 0.68)}`} transform={`rotate(${i * 30})`} />
      ))}
      <path d={`M0 0V${-r * 0.48}`} strokeWidth={r * 0.1} transform={`rotate(${hr})`} />
      <path d={`M0 ${r * 0.1}V${-r * 0.74}`} strokeWidth={r * 0.06} stroke="#d8402f" transform={`rotate(${min})`} />
      <circle r={r * 0.07} fill={INK} />
    </g>
  );
};
export const Glass: React.FC<{t: number; x: number; y: number; s?: number; children?: any}> = ({t, x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={2} rx={62} ry={9} fill="#23364d" opacity=".2" />
    <path d={`M-47 -122Q-20 ${-128 + sn(t, 1.6) * 4} 0 -122T47 -122L40 -4Q0 6 -40 -4Z`} fill="url(#wDrop)" opacity=".85" />
    <ellipse cy={-122} rx={47} ry={8} fill="#c9f3fd" />
    {children}
    <path d="M-54 -164L-44 -2Q0 10 44 -2L54 -164" fill="#fff" fillOpacity=".16" stroke="#4d86a6" strokeWidth={5} />
    <ellipse cy={-164} rx={54} ry={9} fill="none" stroke="#4d86a6" strokeWidth={4} />
    <path d="M-36 -142L-30 -30" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity=".8" />
  </g>
);
export const OnionRing: React.FC<{x: number; y: number; s?: number; a?: number; f?: number}> = ({x, y, s = 1, a = 0, f = 0.5}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * f})`} fill="none">
    <circle r={37} stroke={INK} strokeWidth={27} />
    <circle r={37} stroke="#f6e3f2" strokeWidth={19} />
    <circle r={44} stroke="#b04a9a" strokeWidth={6} />
    <circle r={33} stroke="#dba6d2" strokeWidth={3} />
  </g>
);
/** a white bowl; what lies in it is drawn between its back and its front */
export const Bowl: React.FC<{x: number; y: number; s?: number; children?: any}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
    <ellipse cy={4} rx={150} ry={18} fill="#23364d" opacity=".2" stroke="none" />
    <ellipse cy={-150} rx={230} ry={50} fill="#dfe8ef" />
    {children}
    <path d="M-230 -150Q-216 -20 -80 0H80Q216 -20 230 -150Q200 -100 0 -100T-230 -150Z" fill="url(#bowl)" />
    <path d="M-190 -92Q-160 -30 -84 -18" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M-222 -122Q-120 -74 0 -74T222 -122" stroke="#5b9bd0" strokeWidth={9} fill="none" />
  </g>
);
const BHEL = ['#f3dca2', '#f7e6b8', '#ecc97e', '#e4573f', '#6fae4c', '#f0b63a'];
/** puffed rice, tomato, coriander, sev. fill 0..1, turn = how far it has been stirred */
export const Bhel: React.FC<{fill: number; turn?: number; n?: number}> = ({fill, turn = 0, n = 150}) => (
  <g strokeWidth={2.4}>
    <ellipse cy={-146} rx={214 * Math.min(1, fill * 1.4)} ry={44 * Math.min(1, fill * 1.4)} fill="#e9cf96" stroke="none" />
    {[...Array(Math.round(n * fill))].map((_, i) => {
      const q = Math.sqrt(rnd(i * 3.3)),
        g = rnd(i * 1.7) * 6.28 + turn * (1.3 - q * 0.6),
        k = Math.floor(rnd(i * 5.1) * 6),
        hh = (1 - q * q) * 62;
      return <rect key={i} x={-11} y={-7} width={k > 3 ? 26 : 22} height={k > 3 ? 8 : 14} rx={k > 3 ? 4 : 7} fill={BHEL[k]} stroke="#8a5a20" transform={`translate(${Math.cos(g) * 196 * q} ${-148 + Math.sin(g) * 38 * q - hh}) rotate(${rnd(i * 9) * 180 + turn * 40})`} />;
    })}
  </g>
);
/** logs in a ring of stones. pale 0..1 turns the wood from glowing to cold and grey */
export const Logs: React.FC<{t: number; x: number; y: number; s?: number; pale?: number}> = ({t, x, y, s = 1, pale = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
    <ellipse cy={8} rx={250} ry={34} fill="#2d3a4a" opacity=".2" stroke="none" />
    {[-150, -60, 40, 130].map((q, i) => (
      <ellipse key={i} cx={q} cy={-22} rx={40} ry={24} fill="url(#stone)" />
    ))}
    {[[-14, -46, 9], [16, -54, -11], [0, -80, 2]].map(([q, w, a], i) => (
      <g key={i} transform={`translate(${q} ${w}) rotate(${a})`}>
        <rect x={-160} y={-24} width={320} height={48} rx={22} fill="url(#wood)" />
        <rect x={-160} y={-24} width={320} height={48} rx={22} fill="url(#ashy)" opacity={pale} stroke="none" />
        <path d="M-110 -8H40M-60 8H110" stroke={pale > 0.6 ? '#8f867c' : '#6b3a1a'} strokeWidth={3} fill="none" />
        <path d="M-90 2q20 -10 44 0t40 -2M40 -4q20 8 48 0" stroke="#ff7a2a" strokeWidth={7} fill="none" strokeLinecap="round" opacity={(1 - pale) * (0.75 + 0.25 * sn(t, 0.9, i * 0.3))} />
        <ellipse cx={150} rx={14} ry={24} fill={mixc('#f0c58a', '#ddd6cc', pale)} strokeWidth={4} />
        <ellipse cx={150} rx={6} ry={12} fill="none" strokeWidth={2.5} stroke="#9a6a3a" />
      </g>
    ))}
    {[-196, -108, -10, 86, 184].map((q, i) => (
      <ellipse key={i} cx={q} cy={0} rx={48} ry={27} fill="url(#stone)" />
    ))}
  </g>
);
/** the form everybody has to fill in; ink = what is written so far, 0..1 */
export const Form: React.FC<{t: number; x: number; y: number; s?: number; a?: number; words: string[]; ink: number; who: 'gas' | 'O' | 'H' | 'water'; hearts?: number; c?: string}> = ({t, x, y, s = 1, a = 0, words, ink, who, hearts = 0, c = '#27426c'}) => {
  const all = words.join('').length;
  let seen = 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <rect x={-262} y={-332} width={540} height={690} rx={10} fill="#23364d" opacity=".18" />
      <rect x={-270} y={-345} width={540} height={690} rx={10} fill="#fffdf6" stroke={INK} strokeWidth={5} />
      <rect x={-270} y={-345} width={540} height={26} rx={10} fill="#f3705a" />
      <rect x={-236} y={-290} width={150} height={150} rx={12} fill="#cfeaf6" stroke={INK} strokeWidth={4} />
      <clipPath id={'ph' + who}>
        <rect x={-234} y={-288} width={146} height={146} rx={10} />
      </clipPath>
      <g clipPath={`url(#ph${who})`}>
        {who === 'H' && <Hydro t={t} x={-161} y={-188} s={0.5} string={0} />}
        {who === 'O' && <Oxy t={t} x={-161} y={-196} s={0.4} />}
        {who === 'gas' && (
          <g>
            <Oxy t={t} x={-134} y={-186} s={0.32} />
            <Hydro t={t} x={-196} y={-196} s={0.36} string={0} />
          </g>
        )}
        {who === 'water' && <Aqua t={t} x={-161} y={-132} s={0.42} shadow={false} />}
      </g>
      {[-262, -216, -170].map((q, i) => (
        <rect key={q} x={-60} y={q} width={[280, 220, 250][i]} height={14} rx={7} fill="#d5dfe6" />
      ))}
      <Txt x={-236} y={-76} s={40} c="#0f3d63" anchor="start">
        Why this job?
      </Txt>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={-236} y={26 + i * 92} width={472} height={4} fill="#b9c8d2" />
      ))}
      {words.map((w, i) => {
        const k = Math.round(cl(ink * all - seen, 0, w.length));
        seen += w.length;
        return (
          <g key={i} transform={`translate(-228 ${14 + i * 92}) rotate(-1.5)`}>
            <Txt x={0} y={0} s={56} c={c} anchor="start">
              {w.slice(0, k)}
            </Txt>
          </g>
        );
      })}
      {hearts > 0 && (
        <g transform={`translate(0 236) scale(${hearts})`}>
          <Heart x={-70} y={0} s={1.15} />
          <Heart x={70} y={0} s={1.15} />
          <Flame t={t} x={-70} y={26} h={62} glow={0} />
          <Flame t={t + 3} x={70} y={26} h={62} glow={0} />
        </g>
      )}
    </g>
  );
};
export const Heart: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#f3705a'}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 48C-70 4 -56 -46 -24 -46Q-6 -46 0 -26Q6 -46 24 -46C56 -46 70 4 0 48Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
);
export const Pencil: React.FC<{x: number; y: number; a?: number; s?: number; c?: string}> = ({x, y, a = 0, s = 1, c = '#ffcf2f'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 0L-13 -34H13Z" fill="#f6dcae" />
    <rect x={-13} y={-190} width={26} height={156} fill={c} />
    <rect x={-13} y={-206} width={26} height={22} rx={6} fill="#f3705a" />
    <path d="M0 0L-4 -11H4Z" fill={INK} />
  </g>
);
/** a cloud of tiny drops; steam itself cannot be seen */
export const Cloudlet: React.FC<{t: number; x: number; y: number; w: number; h: number; seed?: number; o?: number}> = ({t, x, y, w, h, seed = 1, o = 0.9}) => (
  <path d={puff(w, h, 10, t, seed, 1.2)} transform={`translate(${x} ${y})`} fill="url(#mist)" stroke="#9fc4d8" strokeWidth={4} opacity={o} />
);
/** the card that says two to one, in balls */
export const Card: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.2) * 3}) scale(${s})`}>
    <rect x={-108} y={-52} width={216} height={104} rx={18} fill="#fffdf6" stroke={INK} strokeWidth={5} />
    <Atom t={t} el="H" x={-70} y={0} r={20} />
    <Atom t={t} el="H" x={-26} y={0} r={20} />
    <Txt x={12} y={14} s={42} c={INK}>
      :
    </Txt>
    <Atom t={t} el="O" x={60} y={0} r={33} />
  </g>
);
export const Photo: React.FC<{t: number; x: number; y: number; s?: number; a?: number; back?: boolean}> = ({t, x, y, s = 1, a = 0, back: turned}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-120} y={-92} width={240} height={194} rx={8} fill="#fffdf6" stroke={INK} strokeWidth={5} />
    {turned ? (
      <rect x={-108} y={-80} width={216} height={170} fill="#e9dfcb" />
    ) : (
      <g>
        <clipPath id="photo">
          <rect x={-106} y={-78} width={212} height={146} />
        </clipPath>
        <g clipPath="url(#photo)">
          <rect x={-106} y={-78} width={212} height={146} fill="#bfe8fa" />
          <rect x={-106} y={26} width={212} height={50} fill="#a6d77c" />
          <Hydro t={t} x={-68} y={0} s={0.34} string={0} mood="laugh" />
          <Oxy t={t} x={64} y={18} s={0.3} mood="laugh" />
          <Flame t={t} x={-4} y={62} h={92} mood="laugh" glow={0.4} />
        </g>
      </g>
    )}
  </g>
);
/** a bang: a white burst that opens and is gone */
export const Burst: React.FC<{t: number; a: number; x: number; y: number; r: number; d?: number; c?: string}> = ({t, a, x, y, r, d = 0.7, c = '#ffe07a'}) => {
  const p = (t - a) / d;
  if (p < 0 || p > 1) return null;
  const k = pr(t, a, a + d, eo),
    pts = [...Array(28)].map((_, i) => {
      const g = (i / 28) * Math.PI * 2,
        q = r * k * (i % 2 ? 0.62 : 0.9 + 0.3 * rnd(i));
      return `${x + Math.cos(g) * q},${y + Math.sin(g) * q}`;
    });
  return (
    <g opacity={1 - p * p}>
      <Glow x={x} y={y} r={r * 1.7 * k + 1} c="#fff6d0" />
      <polygon points={pts.join(' ')} fill={c} stroke="#ee7a2a" strokeWidth={r * 0.03} strokeLinejoin="round" />
      <polygon points={pts.join(' ')} fill="#fff" transform={`translate(${x * 0.4} ${y * 0.4}) scale(.6)`} />
    </g>
  );
};
export const Twinkle: React.FC<{t: number; x: number; y: number; r: number}> = ({t, x, y, r}) => <Spark x={x} y={y} r={r * (0.8 + 0.2 * sn(t, 0.3))} c="#fffbe0" />;

/* ---- cutting from one picture to the next inside a line: the new one opens like an eye ---- */
export type ShotT = {a: number; C: () => React.ReactNode; at?: P; c?: string; hard?: boolean};
export const Shots: React.FC<{t: number; id: string; shots: ShotT[]}> = ({t, id, shots}) => {
  let i = 0;
  shots.forEach((s, k) => {
    if (t >= s.a) i = k;
  });
  const s = shots[i],
    p = i ? pr(t, s.a, s.a + 0.42, eio) : 1,
    [x, y] = s.at || [960, 540];
  if (p >= 1 || s.hard) return <g>{s.C()}</g>;
  return (
    <g>
      {shots[i - 1].C()}
      <circle cx={x} cy={y} r={p * 2150 + 26} fill={s.c || '#fffaf0'} />
      <clipPath id={id + i}>
        <circle cx={x} cy={y} r={p * 2150} />
      </clipPath>
      <g clipPath={`url(#${id + i})`}>{s.C()}</g>
    </g>
  );
};

/** a hand of a figure that stands at bx, by with size s, put on the point x, y of the picture */
export const to = (bx: number, by: number, s: number, x: number, y: number, k: Hand['k'] = 'fist', a = 0): Hand => ({x: (x - bx) / s, y: (y - by) / s, k, a});
