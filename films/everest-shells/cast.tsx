// The cast, props and sets of this film. The climber and the places are painted (pictures.json); the stone, the sea creatures,
// the rock layers, the moving continents, the carpet and the rest are drawn here so that they can act.
import React from 'react';
import {Face, Glow, Gritted, Layer, Motes, PIECES, ASIA, Pic, Spark, Txt, back, blink, cl, fontFamily, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INKY = '#3b2412'; // the warm dark edge used on everything drawn here, like the edges in the paintings
export const NAVY = '#14314a';
const her = {skin: '#cb8458', brow: '#1d1a2c', lips: '#8a3a32', size: 0.95};
const PEOPLE = {
  climb: {face: [536, 256, 29], ...her, tilt: 4},
  pick: {face: [584, 292, 30], ...her, tilt: 12},
  stone: {face: [394, 262, 29], ...her, tilt: 6},
  amazed: {face: [698, 236, 38], ...her},
  push: {face: [738, 266, 22], ...her, tilt: 6},
  triumph: {face: [420, 372, 37], ...her},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'stone');
/** where her open palm (stone pose) and her reaching hand (pick pose) are, in the pictures' own pixels */
export const PALM: Record<string, P> = {stone: [722, 528], pick: [790, 946], triumph: [72, 50]};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
const lin = (x: number) => x;

/** shared gradients: put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="pStone" cx=".34" cy=".3" r=".9">
      <stop offset="0" stopColor="#f2efe8" />
      <stop offset=".45" stopColor="#b9b6b0" />
      <stop offset="1" stopColor="#6c6a6b" />
    </radialGradient>
    <linearGradient id="pInside" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f6ead2" />
      <stop offset="1" stopColor="#cdb894" />
    </linearGradient>
    <radialGradient id="pGold" cx=".5" cy=".5" r=".6">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".5" stopColor="#ffd96a" />
      <stop offset="1" stopColor="#ffb02e" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="pLily" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffb7c0" />
      <stop offset="1" stopColor="#d4566e" />
    </linearGradient>
    <linearGradient id="pStalk" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#f6c9a0" />
      <stop offset=".5" stopColor="#d28a5c" />
      <stop offset="1" stopColor="#8f4f30" />
    </linearGradient>
    <radialGradient id="pTrilo" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffd9a0" />
      <stop offset=".5" stopColor="#d98a3c" />
      <stop offset="1" stopColor="#8a4a1c" />
    </radialGradient>
    <linearGradient id="pLand" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#9fdc6a" />
      <stop offset=".55" stopColor="#4fa85a" />
      <stop offset="1" stopColor="#2f7a4c" />
    </linearGradient>
    <linearGradient id="pIndia" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe08a" />
      <stop offset=".5" stopColor="#f4a640" />
      <stop offset="1" stopColor="#d9702c" />
    </linearGradient>
    <linearGradient id="pAsia" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d8c79a" />
      <stop offset="1" stopColor="#8fc070" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c98b52" />
      <stop offset=".5" stopColor="#9c5d2e" />
      <stop offset="1" stopColor="#6b3a1a" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".5" stopColor="#e0a838" />
      <stop offset="1" stopColor="#8d5a12" />
    </linearGradient>
    <linearGradient id="pDrop" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#e8fbff" />
      <stop offset=".5" stopColor="#7fd8f0" />
      <stop offset="1" stopColor="#2a8fc0" />
    </linearGradient>
    <linearGradient id="pSnow" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#d6e8f5" />
    </linearGradient>
    <linearGradient id="pRuler" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fff8e6" />
      <stop offset="1" stopColor="#f1dcae" />
    </linearGradient>
  </defs>
);

/* ---------------- the stone ---------------- */
/** the small grey stone. open = 0 shut, 1 split in two like a book, the cut faces turned to us; glow brings the sea lily inside to life */
export const Stone: React.FC<{t: number; x: number; y: number; r?: number; open?: number; glow?: number; a?: number; print?: number}> = ({t, x, y, r = 40, open = 0, glow = 0, a = 0, print = 1}) => {
  const pebble = `M${-r * 1.1} ${r * 0.1}C${-r * 1.16} ${-r * 0.5} ${-r * 0.5} ${-r * 0.82} ${r * 0.1} ${-r * 0.78}C${r * 0.8} ${-r * 0.74} ${r * 1.18} ${-r * 0.3} ${r * 1.1} ${r * 0.16}C${r * 1.02} ${r * 0.62} ${r * 0.4} ${r * 0.76} ${-r * 0.2} ${r * 0.72}C${-r * 0.7} ${r * 0.7} ${-r * 1.06} ${r * 0.5} ${-r * 1.1} ${r * 0.1}Z`;
  const turn = open < 0.5 ? 1 - open * 2 : (open - 0.5) * 2, // the halves turn over: back of the pebble, then the cut face
    sep = pr(open, 0, 1) * r * 1.25,
    crack = cl(open * 8) * (open < 0.25 ? 1 : 0);
  const face = (d: number) => (
    <g transform={`translate(${d * sep} ${-Math.sin(open * Math.PI) * r * 0.3}) rotate(${d * 8 * open}) scale(${Math.max(0.02, turn) * 0.92} 0.92)`}>
      <ellipse rx={r * 1.12} ry={r * 0.8} fill="url(#pStone)" stroke={INKY} strokeWidth={r * 0.06} />
      <ellipse rx={r * 0.98} ry={r * 0.68} fill="url(#pInside)" stroke="#9a8a70" strokeWidth={r * 0.025} />
      {d < 0 ? (
        <SeaLily t={t} x={-r * 0.1} y={r * 0.6} h={r * 0.95} s={r / 78} open={0.3 + 0.7 * glow} c={glow > 0.2 ? 'gold' : 'print'} seed={3} sway={glow} />
      ) : (
        <g transform="scale(-1 1)">
          <SeaLily t={t} x={-r * 0.1} y={r * 0.6} h={r * 0.95} s={r / 78} open={0.3} c="print" seed={3} sway={0} />
        </g>
      )}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <ellipse cy={r * 0.72} rx={r * (1.05 + open * 1.2)} ry={r * 0.16} fill="#1b2433" opacity={0.22} />
      {glow > 0 && <Glow x={-sep} y={-r * 0.1} r={r * (3.2 + 0.3 * sn(t, 1.3))} c="#ffe27a" o={glow} />}
      {open < 0.5 ? (
        <g>
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${d * sep} 0) scale(${turn} 1)`}>
              <clipPath id={'sh' + d + Math.round(r)}>
                <rect x={d < 0 ? -r * 2 : 0} y={-r * 2} width={r * 2} height={r * 4} />
              </clipPath>
              <g clipPath={`url(#sh${d}${Math.round(r)})`}>
                <path d={pebble} fill="url(#pStone)" stroke={INKY} strokeWidth={r * 0.06} strokeLinejoin="round" />
              </g>
            </g>
          ))}
          <path d={pebble} fill="none" stroke={INKY} strokeWidth={r * 0.06} opacity={open > 0.01 ? 0 : 1} />
          {print > 0 && open < 0.02 && (
            // the fossil just shows on the outside: a pale print of a jointed stalk
            <g stroke="#f4efe4" strokeWidth={r * 0.05} fill="none" strokeLinecap="round" opacity={0.85 * print}>
              <path d={`M${-r * 0.5} ${r * 0.4}Q${-r * 0.1} ${r * 0.05} ${r * 0.5} ${-r * 0.32}`} strokeWidth={r * 0.035} />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <path key={i} d={`M${-r * (0.44 - i * 0.17)} ${r * (0.3 - i * 0.12)}l${r * 0.07} ${r * 0.1}`} />
              ))}
            </g>
          )}
          {crack > 0 && <path d={`M0 ${-r * 0.8}l${-r * 0.1} ${r * 0.3}l${r * 0.14} ${r * 0.3}l${-r * 0.12} ${r * 0.3}l${r * 0.08} ${r * 0.6}`} stroke="#fff3a0" strokeWidth={r * 0.08} fill="none" strokeLinejoin="round" />}
        </g>
      ) : (
        <g>
          {face(-1)}
          {face(1)}
        </g>
      )}
    </g>
  );
};

/* ---------------- sea creatures ---------------- */
/** a sea lily (crinoid): an animal on a jointed stalk, with a cup of feathery arms. open = 0 curled, 1 spread. c: 'pink' living, 'gold' glowing, 'print' fossil */
export const SeaLily: React.FC<{t: number; x: number; y: number; h: number; s?: number; open?: number; c?: 'pink' | 'gold' | 'print' | 'stone'; seed?: number; sway?: number; droop?: number}> = ({t, x, y, h, s = 1, open = 1, c = 'pink', seed = 0, sway = 1, droop = 0}) => {
  const bend = (sn(t, 3.4 + rnd(seed) * 1.5, rnd(seed * 3)) * 0.12 * sway + droop * 0.9) * h,
    top: P = [x + bend, y - h * (1 - droop * 0.35)],
    col = c === 'gold' ? ['#fff3b0', '#ffc93a', '#b27410'] : c === 'print' ? ['#efe3c8', '#b39a74', '#8a7558'] : c === 'stone' ? ['#efe2c6', '#c7b08a', '#7d6a4e'] : ['#ffc2c8', '#e66f84', '#8e2c45'],
    st = c === 'gold' ? '#8a5a08' : c === 'print' || c === 'stone' ? '#7a6548' : INKY,
    stalk = `M${x} ${y}Q${x + bend * 0.2} ${y - h * 0.5} ${top[0]} ${top[1]}`,
    n = 9;
  const pt = (q: number): P => {
    const u = 1 - q;
    return [u * u * x + 2 * u * q * (x + bend * 0.2) + q * q * top[0], u * u * y + 2 * u * q * (y - h * 0.5) + q * q * top[1]];
  };
  const arm = (i: number) => {
    const spread = mix(0.25, 1, open),
      g = (-90 + (i - (n - 1) / 2) * 17 * spread + sn(t, 2.3, rnd(seed + i)) * 4 * sway + droop * 60) * (Math.PI / 180),
      L = 62 * s * mix(0.7, 1, open),
      curl = mix(2.6, 0.5, open);
    const pts: P[] = [];
    let ax = top[0],
      ay = top[1] - 6 * s,
      an = g;
    for (let k = 0; k < 6; k++) {
      ax += Math.cos(an) * (L / 6);
      ay += Math.sin(an) * (L / 6);
      an += (curl / 6) * (i < (n - 1) / 2 ? -1 : 1) * (0.6 + k * 0.12);
      pts.push([ax, ay]);
    }
    const d = `M${top[0]} ${top[1] - 6 * s}` + pts.map((p) => `L${p[0]} ${p[1]}`).join('');
    return (
      <g key={i}>
        <path d={d} stroke={st} strokeWidth={9 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} stroke={col[1]} strokeWidth={6 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {pts.slice(0, 5).map((p, k) => {
          const q = pts[k + 1],
            ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
          return [-1, 1].map((sd) => (
            <path key={k + '' + sd} d={`M${p[0]} ${p[1]}l${Math.cos(ang + sd * 1.1) * 13 * s} ${Math.sin(ang + sd * 1.1) * 13 * s}`} stroke={col[0]} strokeWidth={2.6 * s} strokeLinecap="round" />
          ));
        })}
      </g>
    );
  };
  return (
    <g>
      {c === 'gold' && <Glow x={top[0]} y={top[1] - 30 * s} r={120 * s} c="#ffe27a" o={0.7} />}
      <path d={stalk} stroke={st} strokeWidth={11 * s} fill="none" strokeLinecap="round" />
      <path d={stalk} stroke={c === 'pink' ? 'url(#pStalk)' : col[1]} strokeWidth={7.5 * s} fill="none" strokeLinecap="round" />
      {[...Array(9)].map((_, i) => {
        const [jx, jy] = pt(0.1 + i * 0.095);
        return <ellipse key={i} cx={jx} cy={jy} rx={5.6 * s} ry={1.8 * s} fill={col[2]} opacity={0.7} />;
      })}
      {[...Array(n)].map((_, i) => arm(i))}
      <path d={`M${top[0] - 12 * s} ${top[1] - 8 * s}Q${top[0]} ${top[1] + 14 * s} ${top[0] + 12 * s} ${top[1] - 8 * s}Z`} fill={col[1]} stroke={st} strokeWidth={2.4 * s} />
      <ellipse cx={top[0] - 4 * s} cy={top[1] - 4 * s} rx={3.5 * s} ry={2 * s} fill="#fff" opacity={0.6} />
    </g>
  );
};

/** a trilobite seen from above: three long lobes, many legs, big eyes. walk = how fast its legs go; asleep closes its eyes */
export const Trilobite: React.FC<{t: number; x: number; y: number; s?: number; a?: number; walk?: number; mood?: 'happy' | 'shock' | 'calm' | 'asleep'; c?: 'live' | 'print'; gear?: boolean}> = ({t, x, y, s = 1, a = 0, walk = 0, mood = 'happy', c = 'live', gear}) => {
  const segs = 9,
    fill = c === 'print' ? '#d9c8a4' : 'url(#pTrilo)',
    st = c === 'print' ? '#8a7558' : INKY,
    sh = blink(t, rnd(x));
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      {c === 'live' && <ellipse cx={6} cy={10} rx={58} ry={82} fill="#0b2a3a" opacity={0.18} />}
      {/* legs */}
      {c === 'live' &&
        [...Array(segs)].map((_, i) =>
          [-1, 1].map((d) => {
            const w = Math.sin(t * 14 * walk + i * 0.9 + (d > 0 ? Math.PI : 0)) * 8 * cl(walk * 3);
            return <path key={i + '' + d} d={`M${d * 34} ${-20 + i * 9}q${d * 16} ${w * 0.4} ${d * 24} ${8 + w}`} stroke={st} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
          }),
        )}
      {/* head shield */}
      <path d="M-46 -24Q-50 -70 0 -74Q50 -70 46 -24L40 -16H-40Z" fill={fill} stroke={st} strokeWidth={3.5} />
      <path d="M-44 -22L-58 6M44 -22L58 6" stroke={st} strokeWidth={5} strokeLinecap="round" />
      {/* body: three lobes and ridges */}
      <path d="M-42 -18Q-46 40 -14 70Q0 78 14 70Q46 40 42 -18Z" fill={fill} stroke={st} strokeWidth={3.5} />
      <path d="M-14 -20Q-16 40 -6 68M14 -20Q16 40 6 68" stroke={st} strokeWidth={2.6} fill="none" opacity={0.75} />
      {[...Array(segs)].map((_, i) => {
        const yy = -12 + i * 8.6,
          w = 41 - i * i * 0.32;
        return <path key={i} d={`M${-w} ${yy}Q0 ${yy + 5} ${w} ${yy}`} stroke={st} strokeWidth={2} fill="none" opacity={0.6} />;
      })}
      <ellipse cx={-18} cy={-56} rx={14} ry={6} fill="#fff" opacity={c === 'print' ? 0.2 : 0.45} transform="rotate(-20 -18 -56)" />
      {/* the face: the real eyes sat on the cheeks, so the drawn ones do too */}
      {c === 'live' ? (
        <g>
          {[-1, 1].map((d) =>
            mood === 'asleep' || sh > 0.6 ? (
              <path key={d} d={`M${d * 22 - 9} -44q9 6 18 0`} stroke={st} strokeWidth={3.4} fill="none" strokeLinecap="round" />
            ) : (
              <g key={d}>
                <ellipse cx={d * 22} cy={-46} rx={mood === 'shock' ? 12 : 10} ry={mood === 'shock' ? 14 : 12} fill="#fff" stroke={st} strokeWidth={2.6} />
                <circle cx={d * 22 + 2} cy={-48} r={5} fill={NAVY} />
                <circle cx={d * 22 + 4} cy={-50} r={1.6} fill="#fff" />
              </g>
            ),
          )}
          {mood === 'shock' ? <ellipse cy={-28} rx={4} ry={5} fill={st} /> : <path d={mood === 'calm' ? 'M-6 -28H6' : 'M-8 -30Q0 -22 8 -30'} stroke={st} strokeWidth={3} fill="none" strokeLinecap="round" />}
        </g>
      ) : (
        [-1, 1].map((d) => <path key={d} d={`M${d * 22 - 8} -46q8 -7 16 0`} stroke={st} strokeWidth={3} fill="none" />)
      )}
      {gear && (
        // the joke: a trilobite dressed for a climb it never made
        <g>
          <path d="M-42 -70Q-44 -112 0 -114Q44 -112 42 -70Z" fill="#f2c230" stroke={st} strokeWidth={3.5} />
          <path d="M-46 -70H46" stroke={st} strokeWidth={6} strokeLinecap="round" />
          <rect x={-12} y={-106} width={24} height={16} rx={5} fill="#fff8d0" stroke={st} strokeWidth={2.5} />
          <ellipse cx={-14} cy={-100} rx={10} ry={5} fill="#fff" opacity={0.6} />
          <path d="M44 -10L96 -86M88 -92Q104 -96 106 -78" stroke={st} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M44 -10L96 -86M88 -92Q104 -96 106 -78" stroke="#c9d3da" strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d="M-40 20Q-90 30 -110 90" stroke="#f2c230" strokeWidth={5} fill="none" strokeDasharray="10 5" />
        </g>
      )}
    </g>
  );
};

/** a spiral shell lying on the sand, as set dressing (never named) */
export const Shell: React.FC<{x: number; y: number; r?: number; a?: number; c?: 'live' | 'print'}> = ({x, y, r = 30, a = 0, c = 'live'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 30})`} strokeLinejoin="round">
    <circle r={30} fill={c === 'print' ? '#dccaa6' : '#f3cf8e'} stroke={c === 'print' ? '#8a7558' : INKY} strokeWidth={3} />
    <path d="M20 4A20 20 0 1 1 2 -18A14 14 0 1 1 -10 2A7 7 0 0 1 4 4" stroke={c === 'print' ? '#8a7558' : '#a8652a'} strokeWidth={3.4} fill="none" strokeLinecap="round" />
    {c === 'live' && <ellipse cx={-12} cy={-16} rx={8} ry={4} fill="#fff" opacity={0.6} transform="rotate(-30 -12 -16)" />}
  </g>
);

/* ---------------- rock layers ---------------- */
export const BANDS = ['#f3e3c0', '#d9874e', '#f2c45a', '#7e9cb8', '#efd6a8', '#c0643c', '#e8b860', '#6d88a6'];
/**
 * A block of rock layers from x0 to x1, top y0, each band `bh` thick, n bands.
 * lift(x) raises every band at x (folds and uplift), so one function bends the whole stack.
 * lay = how many bands have settled so far (fractional: the top one is still falling).
 */
export const Strata: React.FC<{x0: number; x1: number; y0: number; bh: number; n: number; lift?: (x: number) => number; lay?: number; fossils?: boolean; t?: number; edge?: boolean; seed?: number; wake?: number; mud?: number}> = ({
  x0, x1, y0, bh, n, lift = () => 0, lay = 1e9, fossils = true, t = 0, edge = true, seed = 0, wake = 0, mud = 0,
}) => {
  const N = 48,
    xs = [...Array(N + 1)].map((_, i) => mix(x0, x1, i / N)),
    yb = (i: number, x: number) => y0 + (n - i) * bh - lift(x); // boundary i (0 = bottom of the stack)
  const bands = [];
  for (let i = 0; i < n; i++) {
    const k = cl(lay - i);
    if (k <= 0) continue;
    const drop = (1 - k) * -260,
      top = xs.map((x) => `${x} ${yb(i + 1, x) + drop}`).join('L'),
      bot = xs
        .slice()
        .reverse()
        .map((x) => `${x} ${yb(i, x) + (1 - k) * 0}`)
        .join('L');
    bands.push(
      <g key={i} opacity={k < 1 ? 0.5 + k * 0.5 : 1}>
        <path d={`M${top}L${bot}Z`} fill={mixc(BANDS[(i + seed) % BANDS.length], '#b49c74', mud * 0.75)} stroke={INKY} strokeWidth={edge ? 3 : 0} strokeLinejoin="round" />
        <path d={'M' + xs.map((x) => `${x} ${yb(i + 1, x) + drop + bh * 0.2}`).join('L')} stroke="#fff" strokeWidth={bh * 0.12} fill="none" opacity={0.22} />
      </g>,
    );
  }
  // fossils sit inside the bands and ride with them
  const fos = fossils
    ? [...Array(Math.floor((x1 - x0) / 150))].map((_, j) => {
        const i = Math.floor(rnd(j * 3.1 + seed) * Math.min(n, Math.floor(lay))),
          x = x0 + 80 + j * 150 + rnd(j * 7 + seed) * 50,
          y = (yb(i, x) + yb(i + 1, x)) / 2,
          sl = Math.atan2(-(lift(x + 8) - lift(x - 8)), 16) * (180 / Math.PI),
          kind = Math.floor(rnd(j * 5.3 + seed) * 3);
        if (i >= Math.floor(lay)) return null;
        const sc = (bh / 120) * 0.9;
        return (
          <g key={'f' + j} transform={`translate(${x} ${y}) rotate(${sl})`}>
            {kind === 0 ? (
              <Trilobite t={t} x={0} y={0} s={sc * 0.62} a={90} c={wake > 0 ? 'live' : 'print'} mood={wake > 0.5 ? 'shock' : 'asleep'} />
            ) : kind === 1 ? (
              <SeaLily t={t} x={0} y={bh * 0.35} h={bh * 0.75} s={sc * 0.55} c="print" open={0.6} sway={0} droop={0.4} seed={j} />
            ) : (
              <Shell x={0} y={0} r={bh * 0.22} c="print" a={j * 40} />
            )}
          </g>
        );
      })
    : null;
  return (
    <g>
      {bands}
      {fos}
    </g>
  );
};

/* ---------------- maps ---------------- */
type Piece = keyof typeof PIECES;
/** one piece of land, drawn like the painted coasts: sand edge, green land, warm outline */
export const Land: React.FC<{id: Piece; x: number; y: number; s?: number; a?: number; fill?: string; t?: number; shine?: number}> = ({id, x, y, s = 1, a = 0, fill = 'url(#pLand)', shine = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d={PIECES[id]} fill="#1d5a74" opacity={0.25} transform="translate(4 6)" />
    <path d={PIECES[id]} fill="none" stroke="#fff6dc" strokeWidth={9 / s} opacity={0.75} />
    <path d={PIECES[id]} fill="none" stroke="#f3dfa6" strokeWidth={5 / s} />
    <path d={PIECES[id]} fill={fill} stroke={INKY} strokeWidth={1.6 / s} />
    {shine > 0 && <path d={PIECES[id]} fill="#fff6c0" opacity={shine} />}
  </g>
);
/** Gondwana, simplified: where each piece sits, around Africa at 0,0 (pieces units) */
export const GOND: Record<string, [number, number, number]> = {
  africa: [0, 0, 0],
  southAmerica: [-318, 48, -22],
  madagascar: [166, 22, -10],
  india: [258, -18, -22],
  antarctica: [232, 238, 0],
  australia: [436, 168, 34],
};
/** where India is at moment p of its journey (0 = in Gondwana, 1 = against Eurasia), and its turn */
export const INDIA_END: [number, number, number] = [700, -1010, 0];
export const indiaAt = (p: number): [number, number, number] => {
  const [x0, y0, a0] = GOND.india,
    q = p;
  // it travels north and turns anticlockwise on the way
  return [mix(x0, INDIA_END[0], q) + Math.sin(q * Math.PI) * 120, mix(y0, INDIA_END[1], q), mix(a0, INDIA_END[2], q)];
};
/** the warm shallow sea that lay along India's northern edge: a band in front of its north coast */
export const NorthSea: React.FC<{t: number; o?: number}> = ({t, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <clipPath id="northEdge">
        <path d="M-120 -140H140V-38Q60 -50 -10 -40Q-60 -40 -120 -30Z" />
      </clipPath>
      <g clipPath="url(#northEdge)" fill="none" strokeLinejoin="round">
        {[64, 44, 26].map((w, i) => (
          <path key={w} d={PIECES.india} stroke={['#9ff7ec', '#6eeadf', '#3fd9d0'][i]} strokeWidth={w} opacity={(0.35 + i * 0.2) * (0.85 + 0.15 * sn(t, 1.6, i * 0.2))} />
        ))}
      </g>
    </g>
  );
/** Eurasia: the real coast of Asia (kit map) without the Indian plate, placed so that India at INDIA_END fits into it */
const MK = 3.48; // map grid pixels per pieces unit
export const Eurasia: React.FC<{fill?: string}> = ({fill = 'url(#pLand)'}) => {
  const hole = [[66, 23], [66.6, 30], [69, 34], [73, 35.6], [76, 34.6], [79, 32.6], [81, 30.4], [84, 28.6], [88, 27.6], [92, 27.8], [95.5, 28.6], [97.2, 27.4], [94.6, 24], [93.6, 21], [92.6, 16], [85, 4], [70, 4], [60, 14]]
    .map(([lo, la]) => `${(lo - 60) * 18.4101} ${(40 - la) * 20}`)
    .join('L');
  return (
    <g transform={`translate(${INDIA_END[0]} ${INDIA_END[1]}) scale(${1 / MK}) translate(-420 -362)`} strokeLinejoin="round">
      <clipPath id="noIndia">
        <path d={`M-700 -500H1600V1200H-700ZM${hole}Z`} clipRule="evenodd" />
      </clipPath>
      <radialGradient id="euFade" cx=".5" cy=".5" r=".5">
        <stop offset=".45" stopColor="#fff" />
        <stop offset="1" stopColor="#000" />
      </radialGradient>
      <mask id="euMask" maskUnits="userSpaceOnUse" x={-700} y={-600} width={2400} height={1800}>
        <ellipse cx={430} cy={170} rx={900} ry={580} fill="url(#euFade)" />
      </mask>
      <g clipPath="url(#noIndia)" mask="url(#euMask)">
        <path d={ASIA} fill="none" stroke="#f3dfa6" strokeWidth={14} />
        <path d={ASIA} fill={fill} stroke={INKY} strokeWidth={5} />
      </g>
    </g>
  );
};
/** the Himalayas rising along the line where India meets Eurasia: little shaded peaks, h = 0..1 */
export const Ridge: React.FC<{h: number; t: number}> = ({h, t}) => {
  if (h <= 0) return null;
  const line: [number, number][] = [[66.6, 30], [69, 34], [73, 35.4], [76, 34.4], [79, 32.4], [81, 30.4], [84, 28.6], [88, 27.8], [92, 27.9], [95.5, 28.6]];
  const pts = line.map(([lo, la]) => [(lo - 60) * 18.4101, (40 - la) * 20] as P);
  const peaks = [];
  for (let i = 0; i < pts.length - 1; i++)
    for (let k = 0; k < 3; k++) {
      const q = k / 3,
        x = mix(pts[i][0], pts[i + 1][0], q),
        y = mix(pts[i][1], pts[i + 1][1], q) + 8,
        H = (26 + 18 * rnd(i * 3 + k)) * h * (1 + 0.05 * sn(t, 2, rnd(i + k)));
      peaks.push(
        <g key={i + '_' + k}>
          <path d={`M${x - 22} ${y}L${x} ${y - H}L${x + 22} ${y}Z`} fill="#b7a58a" stroke={INKY} strokeWidth={2.4} strokeLinejoin="round" />
          <path d={`M${x} ${y - H}L${x + 22} ${y}H${x + 4}Z`} fill="#7d6c58" />
          <path d={`M${x - 8} ${y - H * 0.64}L${x} ${y - H}L${x + 8} ${y - H * 0.64}L${x + 2} ${y - H * 0.7}Z`} fill="#fff" />
        </g>,
      );
    }
  return <g transform={`translate(${INDIA_END[0]} ${INDIA_END[1]}) scale(${1 / MK}) translate(-420 -362)`}>{peaks}</g>;
};

/* ---------------- the living room ---------------- */
/** a carpet lying on the floor from x0 (pushed end) to the wall at x1; len = its own length. Seen a little from above. */
export const Carpet: React.FC<{x0: number; wall: number; len: number; y: number; t: number; rise?: number}> = ({x0, wall, len, y, t, rise = 1}) => {
  const x1 = Math.min(wall, x0 + len),
    span = x1 - x0,
    extra = Math.max(0, len - span), // carpet that has nowhere to go but up
    bumps = 3,
    N = 90;
  // a fold shape whose length matches the extra carpet: amplitude from arc length of a raised-cosine wave
  const A = (span / (Math.PI * bumps)) * Math.sqrt((2 * extra) / Math.max(span, 1)) * 1.6 * rise;
  const h = (x: number) => {
    const q = (x - x0) / Math.max(span, 1);
    const env = Math.sin(q * Math.PI) ** 0.7 * (0.75 + 0.25 * Math.sin(q * 3 + 1));
    return A * env * (0.5 - 0.5 * Math.cos(q * Math.PI * 2 * bumps)) * (0.8 + 0.2 * (q > 0.33 && q < 0.66 ? 1.4 : 1));
  };
  const D = 46, // half the depth of the carpet, seen from above
    K = 62; // the far edge leans this much to the right, the near edge as much to the left: that lays it on the floor
  const xs = [...Array(N + 1)].map((_, i) => mix(x0, x1, i / N));
  const segs = [];
  for (let i = 0; i < N; i++) {
    const a = xs[i],
      b = xs[i + 1],
      ha = h(a),
      hb = h(b),
      slope = (hb - ha) / (b - a);
    const c = mixc(mixc('#c8463a', '#ff8a6a', cl(-slope * 0.9 + 0.35)), '#7a1f24', cl(slope * 0.7));
    segs.push(<path key={i} d={`M${a + K} ${y - D - ha}L${b + K} ${y - D - hb}L${b - K} ${y + D - hb}L${a - K} ${y + D - ha}Z`} fill={c} stroke={c} strokeWidth={1.5} />);
  }
  const edge = (dy: number) => 'M' + xs.map((x) => `${x - (dy / D) * K} ${y + dy - h(x)}`).join('L');
  // motifs: gold medallions along the middle, placed by distance along the carpet so they ride the folds
  const motifs = [...Array(9)].map((_, i) => {
    const x = mix(x0 + 50, x1 - 50, i / 8),
      sl = Math.atan2(-(h(x + 6) - h(x - 6)), 12);
    return (
      <g key={i} transform={`matrix(${Math.cos(sl)} ${Math.sin(sl)} ${-K / 70} ${D / 70} ${x} ${y - h(x)})`}>
        <path d="M0 -38L26 0L0 38L-26 0Z" fill="#f6c453" stroke="#7a3a10" strokeWidth={3} />
        <path d="M0 -20L13 0L0 20L-13 0Z" fill="#1f5f86" />
        <circle r={5} fill="#fff3c0" />
      </g>
    );
  });
  return (
    <g strokeLinejoin="round">
      <path d={`M${x0 - K - 14} ${y + D + 4}L${x1 - K} ${y + D + 4}L${x1 - K} ${y + D + 18}L${x0 - K + 10} ${y + D + 18}Z`} fill="#3a1d0c" opacity={0.28} />
      {/* the dark hollow under each wrinkle, down to the floor */}
      <path d={`${edge(D)}L${x1 - K} ${y + D}L${x0 - K} ${y + D}Z`} fill="#4a1a16" opacity={0.85} />
      <path d={`${edge(-D)}L${x1 + K} ${y - D}L${x0 + K} ${y - D}Z`} fill="#4a1a16" opacity={0.85} />
      {segs}
      <path d={edge(-D + 7)} stroke="#f6c453" strokeWidth={8} fill="none" />
      <path d={edge(D - 7)} stroke="#f6c453" strokeWidth={8} fill="none" />
      <path d={edge(-D + 17)} stroke="#1f5f86" strokeWidth={6} fill="none" strokeDasharray="14 10" />
      <path d={edge(D - 17)} stroke="#1f5f86" strokeWidth={6} fill="none" strokeDasharray="14 10" />
      {motifs}
      <path d={edge(-D)} stroke={INKY} strokeWidth={4} fill="none" />
      <path d={edge(D)} stroke={INKY} strokeWidth={4} fill="none" />
      <path d={`M${x0 + K} ${y - D - h(x0)}L${x0 - K} ${y + D - h(x0)}M${x1 + K} ${y - D - h(x1)}L${x1 - K} ${y + D - h(x1)}`} stroke={INKY} strokeWidth={4} />
      {/* fringe */}
      {[...Array(10)].map((_, i) => (
        <path key={i} d={`M${mix(x0 + K, x0 - K, (i + 0.5) / 10)} ${mix(y - D, y + D, (i + 0.5) / 10)}l-20 ${2 + sn(t, 1.4, i * 0.1) * 3}`} stroke="#f3e2b8" strokeWidth={4} strokeLinecap="round" />
      ))}
    </g>
  );
};
/** the height of the carpet at x, for things riding on it (same maths as Carpet) */
export const carpetH = (x: number, x0: number, wall: number, len: number, rise = 1) => {
  const x1 = Math.min(wall, x0 + len),
    span = x1 - x0,
    extra = Math.max(0, len - span),
    bumps = 3;
  const A = (span / (Math.PI * bumps)) * Math.sqrt((2 * extra) / Math.max(span, 1)) * 1.6 * rise;
  const q = (x - x0) / Math.max(span, 1);
  if (q < 0 || q > 1) return 0;
  const env = Math.sin(q * Math.PI) ** 0.7 * (0.75 + 0.25 * Math.sin(q * 3 + 1));
  return A * env * (0.5 - 0.5 * Math.cos(q * Math.PI * 2 * bumps)) * (0.8 + 0.2 * (q > 0.33 && q < 0.66 ? 1.4 : 1));
};
/** a wooden travel trunk with brass corners and a luggage label */
export const Trunk: React.FC<{x: number; y: number; w?: number; label?: string; a?: number; tall?: number}> = ({x, y, w = 300, label = 'INDIA', a = 0, tall = 0.62}) => {
  const h = w * tall;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round" stroke={INKY} strokeWidth={4}>
      <ellipse cy={4} rx={w * 0.56} ry={14} fill="#2a1408" opacity={0.3} stroke="none" />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={14} fill="url(#pWood)" />
      <path d={`M${-w / 2} ${-h * 0.72}H${w / 2}`} strokeWidth={6} />
      {[-0.3, 0.3].map((q) => (
        <rect key={q} x={w * q - 12} y={-h} width={24} height={h} fill="url(#pBrass)" />
      ))}
      {[-1, 1].map((d) => [-1, 0].map((e) => <path key={d + '' + e} d={`M${d * (w / 2)} ${e ? -h + 34 : -34}V${e ? -h : 0}H${d * (w / 2 - 34)}`} fill="url(#pBrass)" strokeWidth={3} />))}
      <rect x={-w * 0.06} y={-h * 0.78} width={w * 0.12} height={h * 0.16} rx={4} fill="url(#pBrass)" />
      <rect x={-w * 0.4} y={-h * 0.6} width={w * 0.8} height={h * 0.32} rx={10} fill="#fff4d8" transform={`rotate(-4 0 ${-h * 0.44})`} />
      <text x={0} y={-h * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.15} fill="#b03a2e" stroke="none" transform={`rotate(-4 0 ${-h * 0.44})`}>
        {label}
      </text>
      <rect x={-w * 0.46} y={-h * 0.96} width={w * 0.6} height={h * 0.08} rx={4} fill="#fff" opacity={0.25} stroke="none" />
    </g>
  );
};

/* ---------------- characters for numbers and water ---------------- */
/** a drop of melt water with a face */
export const WaterDrop: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood; a?: number; stretch?: number}> = ({t, x, y, r = 60, mood = 'happy2', a = 0, stretch = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${1 - stretch * 0.2} ${1 + stretch * 0.35})`}>
    <Glow x={0} y={0} r={r * 2.2} c="#c8f4ff" o={0.5} />
    <path d={`M0 ${-r * 1.5}C${r * 0.5} ${-r * 0.8} ${r} ${-r * 0.3} ${r} ${r * 0.2}A${r} ${r} 0 0 1 ${-r} ${r * 0.2}C${-r} ${-r * 0.3} ${-r * 0.5} ${-r * 0.8} 0 ${-r * 1.5}Z`} fill="url(#pDrop)" stroke="#1a5f86" strokeWidth={r * 0.06} strokeLinejoin="round" />
    <ellipse cx={-r * 0.45} cy={-r * 0.25} rx={r * 0.16} ry={r * 0.32} fill="#fff" opacity={0.8} transform={`rotate(20 ${-r * 0.45} ${-r * 0.25})`} />
    <g transform={`translate(${r * 0.08} ${r * 0.25})`}>
      <Face t={t} r={r * 1.25} mood={mood} skin="#8fdcf2" ink="#14466a" seed={7} gap={0.3} />
    </g>
  </g>
);
/** a giraffe for scale, in goggles and a scarf; h = height to the top of its horns */
export const Giraffe: React.FC<{t: number; x: number; y: number; h: number; mood?: Mood}> = ({t, x, y, h, mood = 'happy2'}) => {
  const k = h / 500;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={110} ry={12} fill="#1b2433" opacity={0.25} stroke="none" />
      {[-60, -30, 40, 70].map((lx, i) => (
        <path key={i} d={`M${lx} -200L${lx + sn(t, 2.4, i * 0.2) * 2} -4`} strokeWidth={18} stroke={INKY} />
      ))}
      {[-60, -30, 40, 70].map((lx, i) => (
        <path key={'l' + i} d={`M${lx} -200L${lx + sn(t, 2.4, i * 0.2) * 2} -4`} strokeWidth={11} stroke="#f2b648" />
      ))}
      <path d="M-90 -250Q-96 -190 -40 -186H70Q104 -190 100 -240Q96 -276 40 -278H-50Q-86 -276 -90 -250Z" fill="#f2b648" />
      <g transform={`rotate(${sn(t, 3.1) * 2} 60 -250)`}>
        <path d="M44 -262L70 -440L104 -436L96 -250Z" fill="#f2b648" />
        <g transform="translate(96 -452)">
          <path d="M-36 -10Q-40 -44 -6 -48Q40 -50 52 -20Q58 6 30 12H-20Q-36 8 -36 -10Z" fill="#f2b648" />
          <path d="M-18 -46L-22 -70M4 -48L4 -72" strokeWidth={6} />
          <circle cx={-22} cy={-72} r={7} fill="#7a4a20" />
          <circle cx={4} cy={-74} r={7} fill="#7a4a20" />
          <path d="M-36 -30Q-54 -40 -50 -22" fill="#f2b648" />
          <g transform="translate(14 -24)">
            <Face t={t} r={60} mood={mood} skin="#f2b648" ink={INKY} seed={2} gap={0.32} />
          </g>
          <path d="M-28 -44Q12 -60 52 -40" stroke="#2a6f86" strokeWidth={7} fill="none" />
        </g>
      </g>
      {/* patches */}
      {[[-50, -236], [0, -250], [50, -222], [76, -320], [84, -390], [-10, -210]].map(([px, py], i) => (
        <path key={i} d={`M${px - 14} ${py}l10 -12l16 2l6 14l-12 10l-16 -2Z`} fill="#b06a2a" stroke="none" />
      ))}
      <path d="M46 -282Q84 -300 106 -280L100 -262Q80 -278 50 -264Z" fill="#e8573f" />
      <path d="M100 -268L118 -220L104 -216Z" fill="#e8573f" />
    </g>
  );
};
/** a vertical ruler standing on y, `px` pixels per unit, showing n units, labelled every `every` */
export const Ruler: React.FC<{x: number; y: number; n: number; px: number; every?: number; unit?: string; fill?: number; w?: number}> = ({x, y, n, px, every = 1, unit = '', fill = 1, w = 70}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <rect x={-w / 2 + 6} y={-n * px * fill + 6} width={w} height={n * px * fill} rx={8} fill="#1b2433" opacity={0.2} />
    <rect x={-w / 2} y={-n * px * fill} width={w} height={n * px * fill} rx={8} fill="url(#pRuler)" stroke={INKY} strokeWidth={4} />
    {[...Array(Math.floor(n * fill) + 1)].map((_, i) => (
      <g key={i}>
        <path d={`M${-w / 2} ${-i * px}h${i % every ? w * 0.3 : w * 0.55}`} stroke={INKY} strokeWidth={i % every ? 2.5 : 4} />
        {i % every === 0 && i > 0 && (
          <text x={w / 2 + 14} y={-i * px + 12} fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#fff" stroke={NAVY} strokeWidth={8} paintOrder="stroke">
            {i + unit}
          </text>
        )}
      </g>
    ))}
  </g>
);
/** a pushing block of land with a gritted face, for "neither side stopped" */
export const Sumo: React.FC<{t: number; x: number; y: number; w: number; h: number; flip?: boolean; c: string; label: string; strain: number}> = ({t, x, y, w, h, flip, c, label, strain}) => {
  const j = Math.sin(t * 40) * 3 * strain;
  return (
    <g transform={`translate(${x + j} ${y})`} strokeLinejoin="round">
      <g transform={flip ? 'scale(-1 1)' : undefined}>
        <path d={`M${-w} ${0}V${-h * 0.8}Q${-w * 0.6} ${-h} ${-w * 0.2} ${-h * 0.92}L0 ${-h * 0.78}V0Z`} fill={c} stroke={INKY} strokeWidth={5} />
        <path d={`M${-w} ${-h * 0.25}H0M${-w} ${-h * 0.5}H0`} stroke={INKY} strokeWidth={3} opacity={0.35} />
        <path d={`M${-w * 0.9} ${-h * 0.82}Q${-w * 0.6} ${-h * 0.96} ${-w * 0.3} ${-h * 0.9}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.4} strokeLinecap="round" />
      </g>
      <g transform={`translate(${flip ? w * 0.42 : -w * 0.42} ${-h * 0.5}) scale(1.7)`}>
        {[-1, 1].map((d) => (
          <g key={d}>
            <ellipse cx={d * 36} cy={-12} rx={18} ry={16} fill="#fff" stroke={INKY} strokeWidth={3} />
            <circle cx={d * 36 + (flip ? -6 : 6)} cy={-12} r={8} fill={NAVY} />
            <path d={`M${d * 36 - 22} ${-38 + (d === (flip ? 1 : -1) ? -6 : 6)}L${d * 36 + 22} ${-38 + (d === (flip ? 1 : -1) ? 6 : -6)}`} stroke={INKY} strokeWidth={8} strokeLinecap="round" />
          </g>
        ))}
        <Gritted x={0} y={34} w={70} h={26} c="#fff" k={strain} />
        {strain > 0.3 &&
          [0, 1].map((i) => {
            const q = (t * 1.2 + i * 0.5) % 1;
            return <path key={i} d={`M${(flip ? -1 : 1) * (70 + q * 20)} ${-40 + q * 50}q8 12 0 18q-8 -6 0 -18`} fill="#8fdcf5" stroke="#1a5f86" strokeWidth={2} opacity={1 - q} />;
          })}
      </g>
      <text x={flip ? w * 0.5 : -w * 0.5} y={-h * 0.12} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={54} fill="#fff" stroke={INKY} strokeWidth={10} paintOrder="stroke">
        {label}
      </text>
    </g>
  );
};

/* ---------------- weather and light ---------------- */
/** snow blown off the ridge in long flags */
export const SnowFlags: React.FC<{t: number; x: number; y: number; s?: number; o?: number}> = ({t, x, y, s = 1, o = 1}) => (
  <g opacity={o}>
    {[...Array(26)].map((_, i) => {
      const q = (t * (0.35 + rnd(i) * 0.25) + rnd(i * 3)) % 1;
      return <circle key={i} cx={x + q * 520 * s} cy={y - q * 90 * s + sn(t, 1.3, rnd(i)) * 14 + rnd(i * 5) * 40 * s} r={(3 + rnd(i * 7) * 7) * s * (1 - q * 0.5)} fill="#fff" opacity={Math.sin(q * Math.PI) * 0.8} />;
    })}
  </g>
);
/** sunlight shafts falling from the upper left */
export const Shafts: React.FC<{t: number; o?: number; c?: string}> = ({t, o = 0.18, c = '#fff4c8'}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {[0, 1, 2, 3].map((i) => (
      <polygon key={i} points={`${120 + i * 380 + sn(t, 9, i * 0.3) * 40},-40 ${300 + i * 380 + sn(t, 9, i * 0.3) * 40},-40 ${760 + i * 420},1120 ${470 + i * 420},1120`} fill={c} opacity={o * (0.7 + 0.3 * sn(t, 4.1, i * 0.4))} />
    ))}
  </g>
);
/** bubbles rising in water */
export const Bubbles: React.FC<{t: number; n?: number; x0?: number; x1?: number; seed?: number; o?: number}> = ({t, n = 24, x0 = 0, x1 = 1920, seed = 0, o = 0.8}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * (0.12 + rnd(i + seed) * 0.12) + rnd(i * 3 + seed)) % 1,
        r = 4 + rnd(i * 5 + seed) * 10;
      return (
        <g key={i} opacity={o * Math.sin(q * Math.PI)}>
          <circle cx={mix(x0, x1, rnd(i * 7 + seed)) + sn(t, 2, rnd(i)) * 12} cy={1120 - q * 1200} r={r} fill="none" stroke="#e6fbff" strokeWidth={2.4} />
          <circle cx={mix(x0, x1, rnd(i * 7 + seed)) + sn(t, 2, rnd(i)) * 12 - r * 0.35} cy={1120 - q * 1200 - r * 0.35} r={r * 0.25} fill="#fff" />
        </g>
      );
    })}
  </g>
);
/** a rolling counter: shows value v with thousands separated */
export const Counter: React.FC<{t: number; x: number; y: number; v: number; s?: number; suffix?: string; c?: string; a?: number}> = ({t, x, y, v, s = 96, suffix = '', c = '#ffffff', a = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 3.1) * 3}) rotate(${a})`}>
    <text textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={NAVY} strokeWidth={s * 0.22} strokeLinejoin="round" paintOrder="stroke">
      {Math.round(v).toLocaleString('en-IN') + suffix}
    </text>
  </g>
);
/** a cream card with a few words: for the rare label that needs a panel */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; children: string; c?: string}> = ({t, a, b = 1e9, x, y, s = 44, children, c = '#b03a2e'}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b)),
    w = children.length * s * 0.58 + s * 1.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${sn(t, 3.7) * 1})`}>
      <rect x={-w / 2 + 6} y={-s * 0.9 + 8} width={w} height={s * 1.8} rx={s * 0.4} fill="#1b2433" opacity={0.25} />
      <rect x={-w / 2} y={-s * 0.9} width={w} height={s * 1.8} rx={s * 0.4} fill="#fff8e8" stroke={INKY} strokeWidth={4} />
      <text textAnchor="middle" y={s * 0.34} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
export {lin, Layer, Motes, Pic, Spark, Txt};
export type {View};
