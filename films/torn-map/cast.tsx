// The cast, props and sets of "Who Tore the Map of the World?". People and places are painted (pictures.json); the map, its pieces and every prop are drawn here.
import React from 'react';
import {Eye, Glow, PIECES, Pic, Spark, Txt, back, blink, cl, eio, eo, fontFamily, hOf, makePeople, mix, pr, rnd, sn, type Person} from '@kit';

export const INK = '#3a1a0c'; // warm dark outline, as in the paintings
export const NAVY = '#14304a';
export const CORAL = '#ff6f59';
export const COBALT = '#2f5fb3';
export const GOLD = '#ffd23a';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const fade = (t: number, a: number, b: number, d = 0.3) => cl((t - a) / d) * cl((b - t) / d);

/* ---------------- people ---------------- */
const tan = {skin: '#d59463', brow: '#2a1812', lips: '#8a3434'};
const PEOPLE = {
  tanvi_think: {face: [182, 156, 27], ...tan, size: 1.05, tilt: 4},
  tanvi_cheer: {face: [309, 205, 28], ...tan, size: 1.06},
  tanvi_kneel: {face: [728, 262, 24], ...tan, size: 0.8, tilt: 20},
  wegener_point: {face: [457, 124, 23], skin: '#f5c09b', brow: '#4a2c1a', size: 0.78, mouth: false, tilt: 3},
  wegener_plead: {face: [390, 138, 29], skin: '#f5c099', brow: '#4a2c1a', size: 0.97, mouth: false},
} satisfies Record<string, Person>;
export const {Kid, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'tanvi_think');
export type KidId = keyof typeof PEOPLE;
/** a soft shadow on the floor under someone's feet */
export const Foot: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.16} fill="#5a2a14" opacity={o} />
);

/* Dadaji comes with his face painted: brows, mouth and spectacles. Only the eyes behind the lenses are drawn, so that they can blink and look. */
const DADA = {
  chair: {w: 1120, h: 1307, eyes: [[677, 147], [736, 144]] as [number, number][], r: 8.5},
  stand: {w: 501, h: 1343, eyes: [[201, 146], [278, 143]] as [number, number][], r: 8},
};
const RULER = 1309; // tanvi_think's height in pixels
export const Dada: React.FC<{t: number; id: 'chair' | 'stand'; x: number; y: number; gh: number; lx?: number; ly?: number; flip?: boolean; a?: number; shut?: number; seed?: number; o?: number}> = ({
  t,
  id,
  x,
  y,
  gh,
  lx = 0,
  ly = 0,
  flip,
  a = 0,
  shut = 0,
  seed = 2.3,
  o = 1,
}) => {
  const d = DADA[id],
    k = (gh * 1.1) / RULER;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * (1 + sn(t, 3.1, seed) * 0.003)}) translate(${-d.w / 2} ${-d.h})`}>
      <Pic id={'dadaji_' + id} x={0} y={0} w={d.w} />
      {d.eyes.map(([ex, ey], i) => (
        <Eye key={i} x={ex} y={ey} r={d.r} ry={d.r * 1.15} lx={lx} ly={ly} p={0.62} skin="#e2ab84" closed={Math.max(shut, blink(t, seed))} line="#3a2012" pc="#2a1a14" w="#fff6e6" />
      ))}
    </g>
  );
};
/** where a pixel of Dadaji's picture lands on the screen */
export const dadaAt = (id: 'chair' | 'stand', x: number, y: number, gh: number, px: number, py: number): [number, number] => {
  const d = DADA[id],
    k = (gh * 1.1) / RULER;
  return [x + (px - d.w / 2) * k, y - (d.h - py) * k];
};

/* ---------------- shading ---------------- */
export const LAND: Record<Name, [string, string]> = {
  africa: ['#ffc77a', '#f0904a'],
  southAmerica: ['#b9eb8a', '#5fb55a'],
  northAmerica: ['#ffe58a', '#e9b23a'],
  eurasia: ['#ffc2b4', '#ee8a80'],
  india: ['#ffd36b', '#f39a2a'],
  australia: ['#e4c4ff', '#a77de0'],
  antarctica: ['#ffffff', '#bcd9f2'],
  madagascar: ['#ffd9a0', '#ee9a58'],
};
export const Paint: React.FC = () => (
  <defs>
    {Object.entries(LAND).map(([n, [a, b]]) => (
      <linearGradient key={n} id={'lg-' + n} x1="0" y1="0" x2=".8" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset="1" stopColor={b} />
      </linearGradient>
    ))}
    <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
      <circle cx="2" cy="2" r="1.3" fill="#7a3a10" />
    </pattern>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7fd3f0" />
      <stop offset="1" stopColor="#2f8fd0" />
    </linearGradient>
    <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#fffdf4" />
      <stop offset="1" stopColor="#efe3c8" />
    </linearGradient>
    <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#fff1a8" />
      <stop offset=".45" stopColor="#e9b53a" />
      <stop offset="1" stopColor="#a8701a" />
    </linearGradient>
    <linearGradient id="teak" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#c98a4e" />
      <stop offset="1" stopColor="#8a4f26" />
    </linearGradient>
    <linearGradient id="magma" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffb04a" />
      <stop offset=".5" stopColor="#ff7a3a" />
      <stop offset="1" stopColor="#e2483a" />
    </linearGradient>
    <linearGradient id="crust" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#c99a6a" />
      <stop offset="1" stopColor="#9a6a44" />
    </linearGradient>
    <radialGradient id="ball" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".7" />
      <stop offset=".5" stopColor="#ffffff" stopOpacity="0" />
      <stop offset="1" stopColor="#0a2040" stopOpacity=".35" />
    </radialGradient>
    <linearGradient id="ice" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
      <stop offset="1" stopColor="#a8dcff" stopOpacity=".8" />
    </linearGradient>
    <linearGradient id="cake" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#ffe3ec" />
      <stop offset=".6" stopColor="#ffc2d3" />
      <stop offset="1" stopColor="#e88aa6" />
    </linearGradient>
  </defs>
);

/* ---------------- the map and its pieces ---------------- */
const NORTH = {northAmerica: 'M-322 -151.9L-287.5 -175.5L-161 -175.5L-74.8 -175.5L11.5 -193.2L97.8 -187.3L155.2 -175.5L184 -134.2L103.5 -110.6L115 -98.8L172.5 -87L195.5 -69.3L189.8 -104.7L241.5 -116.5L276 -104.7L322 -69.3L299 -39.8L264.5 -22.1L241.5 -10.3L212.8 13.3L207 31L178.2 54.6L184 84.1L172.5 78.2L161 60.5L126.5 66.4L86.2 78.2L86.2 107.7L103.5 131.3L138 113.6L143.8 143.1L166.8 178.5L189.8 184.4L178.2 193.2L149.5 166.7L115 149L40.2 119.5L11.5 95.9L0 66.4L-17.2 60.5L-28.8 42.8L-51.8 31L-69 1.5L-69 -33.9L-86.2 -57.5L-120.8 -92.9L-161 -116.5L-218.5 -122.4L-264.5 -104.7L-304.8 -122.4ZM327.8 -116.5L385.3 -116.5L414.1 -146L517.5 -175.5L529.1 -222.7L471.5 -252.2L327.8 -246.3L241.5 -222.7L299.1 -205L327.8 -175.5L345.1 -146Z', eurasia: 'M-546.2 17.7L-540.5 -23.6L-500.2 -26.6L-511.8 -53.1L-477.2 -70.8L-460 -82.6L-442.8 -106.2L-431.2 -88.5L-419.8 -100.3L-385.2 -118L-362.2 -153.4L-345 -188.8L-316.2 -182.9L-258.8 -165.2L-235.8 -171.1L-143.8 -182.9L-86.2 -200.6L-28.8 -200.6L86.2 -224.2L143.8 -206.5L258.8 -194.7L316.2 -194.7L431.2 -182.9L546.2 -171.1L534.8 -135.7L448.5 -112.1L408.2 -70.8L431.2 -123.9L327.8 -118L287.5 -88.5L322 -53.1L270.2 -23.6L253 23.6L241.5 5.9L212.8 -5.9L207 47.2L189.8 88.5L143.8 106.2L132.2 135.7L138 159.3L115 177L86.2 153.4L86.2 188.8L109.2 224.2L74.8 182.9L69 129.8L40.2 100.3L40.2 70.8L-28.8 53.1L-63.2 23.6L-86.2 53.1L-103.5 82.6L-132.2 82.6L-161 82.6L-166.8 70.8L-189.8 70.8L-212.8 53.1L-201.2 76.7L-195.5 88.5L-166.8 88.5L-149.5 100.3L-189.8 135.7L-235.8 159.3L-241.5 141.6L-264.5 106.2L-287.5 64.9L-299 47.2L-287.5 17.7L-327.8 11.8L-339.2 -5.9L-356.5 -5.9L-350.8 11.8L-368 11.8L-379.5 -17.7L-408.2 -35.4L-419.8 -29.5L-385.2 -5.9L-396.8 5.9L-419.8 5.9L-437 -29.5L-471.5 -23.6L-488.8 0L-517.5 17.7Z'};
export type Name = 'africa' | 'southAmerica' | 'northAmerica' | 'eurasia' | 'india' | 'australia' | 'antarctica' | 'madagascar';
export const NAMES: Name[] = ['northAmerica', 'eurasia', 'southAmerica', 'africa', 'india', 'madagascar', 'australia', 'antarctica'];
const FALKLAND = 'M44 188L60 185L70 191L62 199L46 198Z';
/** every outline is true to today's coasts (Natural Earth); the two northern ones are simplified */
export const SHAPE: Record<Name, string> = {
  africa: PIECES.africa,
  southAmerica: PIECES.southAmerica + FALKLAND,
  india: PIECES.india,
  australia: PIECES.australia,
  antarctica: PIECES.antarctica,
  madagascar: PIECES.madagascar,
  northAmerica: NORTH.northAmerica,
  eurasia: NORTH.eurasia,
};
/** [turn, x, y] of each piece, in map units around the middle of Africa */
export type Pose = [number, number, number];
export const TODAY: Record<Name, Pose> = {
  africa: [0, 0, 0],
  southAmerica: [0, -442, 118],
  madagascar: [0, 166, 123],
  india: [0, 356, -117],
  antarctica: [0, 80, 500],
  australia: [0, 669, 145],
  northAmerica: [0, -747, -227],
  eurasia: [0, 385, -220],
};
/** Pangaea, simplified: the southern half (Gondwana) after the usual fit, the northern half roughly */
export const PANG: Record<Name, Pose> = {
  africa: [0, 0, 0],
  southAmerica: [-24, -184, 106],
  madagascar: [-15, 160, 40],
  india: [-35, 225, 85],
  antarctica: [30, 150, 265],
  australia: [-60, 345, 195],
  northAmerica: [12, -430, -255],
  eurasia: [-5, 360, -262],
};
/** the deep fit, at the edge of the continental shelf: South America sits a little farther off than at its beach */
export const DEEP_SA: Pose = [-24, -196, 112];
export const mixPose = (a: Pose, b: Pose, p: number): Pose => [mix(a[0], b[0], p), mix(a[1], b[1], p), mix(a[2], b[2], p)];
/** a point given in Africa's frame, seen in the frame of a piece placed at `pose` (to draw something that crosses the join on both pieces) */
export const inFrame = (pose: Pose) => `rotate(${-pose[0]}) translate(${-pose[1]} ${-pose[2]})`;

/** one torn piece of the map. x, y, r, s place it; lift raises it off the rug (bigger, softer shadow) */
export const Piece: React.FC<{
  n: Name;
  x: number;
  y: number;
  r?: number;
  s?: number;
  lift?: number;
  uid?: string;
  rim?: number;
  o?: number;
  glow?: number;
  shadow?: number;
  children?: any;
}> = ({n, x, y, r = 0, s = 1, lift = 0, uid = '', rim = 0, o = 1, glow = 0, shadow = 1, children}) => {
  const d = SHAPE[n],
    id = 'cp' + n + uid,
    sx = (8 + lift * 34) * Math.max(s, 0.4),
    sy = (12 + lift * 46) * Math.max(s, 0.4);
  if (o <= 0) return null;
  return (
    <g opacity={o}>
      {shadow > 0 && (
        <g transform={`translate(${x + sx} ${y + sy}) rotate(${r}) scale(${s * (1 + lift * 0.04)})`} opacity={(0.28 - lift * 0.1) * shadow}>
          <path d={d} fill="#3a1206" stroke="#3a1206" strokeWidth={10 / s} strokeLinejoin="round" />
        </g>
      )}
      <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + lift * 0.04)})`}>
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
        {glow > 0 && <path d={d} fill="none" stroke="#fff3a0" strokeWidth={34 / s} strokeLinejoin="round" opacity={glow * 0.8} />}
        {rim > 0 && (
          <g>
            <path d={d} fill="#d9f6ff" stroke="#d9f6ff" strokeWidth={rim * 2} strokeLinejoin="round" />
            <path d={d} fill="none" stroke="#3aa0c8" strokeWidth={rim * 2 + 3 / s} strokeLinejoin="round" strokeDasharray={`${9 / s} ${7 / s}`} opacity={0.8} />
            <path d={d} fill="none" stroke="#d9f6ff" strokeWidth={rim * 2 - 2 / s} strokeLinejoin="round" />
          </g>
        )}
        <path d={d} fill="#fffaf0" stroke="#fffaf0" strokeWidth={9 / s} strokeLinejoin="round" />
        <path d={d} fill={`url(#lg-${n})`} />
        <g clipPath={`url(#${id})`}>
          <rect x={-900} y={-900} width={1800} height={1800} fill="url(#dots)" opacity={0.12} />
          <path d={d} fill="none" stroke="#ffffff" strokeWidth={16 / s} opacity={0.35} transform="translate(-4 -5)" />
          {children}
        </g>
        <path d={d} fill="none" stroke={INK} strokeWidth={2.4 / s} strokeLinejoin="round" opacity={0.85} />
      </g>
    </g>
  );
};
/** all the pieces, each at its own pose; `skip` leaves some out, `kids` draws extra things inside a piece */
export const MapSet: React.FC<{poses: Partial<Record<Name, Pose>>; x: number; y: number; s: number; lift?: Partial<Record<Name, number>>; uid?: string; kids?: Partial<Record<Name, any>>; glow?: Partial<Record<Name, number>>; shadow?: number}> = ({
  poses,
  x,
  y,
  s,
  lift = {},
  uid = '',
  kids = {},
  glow = {},
  shadow = 1,
}) => (
  <g>
    {NAMES.filter((n) => poses[n]).map((n) => {
      const [r, px, py] = poses[n] as Pose;
      return (
        <Piece key={n} n={n} x={x + px * s} y={y + py * s} r={r} s={s} lift={lift[n] || 0} uid={uid} glow={glow[n] || 0} shadow={shadow}>
          {kids[n]}
        </Piece>
      );
    })}
  </g>
);

/** Tanvi's hand seen from above: fingertips at 0,0 pointing up, sleeve below. press flattens it; point keeps only the index finger out */
export const Hand: React.FC<{x: number; y: number; a?: number; s?: number; press?: number; point?: number; flip?: boolean}> = ({x, y, a = 0, s = 1, press = 0, point = 0, flip}) => {
  const f = [
    [-36, 34, -8],
    [-12, 44, -2],
    [12, 41, 3],
    [34, 32, 9],
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke="#5a2e1a" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(22 30)" opacity={0.25 - press * 0.1} stroke="none">
        <ellipse cy={110} rx={70} ry={90} fill="#3a1206" />
        <rect x={-74} y={150} width={148} height={420} rx={50} fill="#3a1206" />
      </g>
      <rect x={-72} y={150} width={144} height={430} rx={46} fill={COBALT} />
      <path d="M-60 170Q0 186 60 170" stroke="#fffaf0" strokeWidth={6} fill="none" strokeDasharray="3 9" />
      <rect x={-60} y={150} width={120} height={12} rx={6} fill="#4f7fd6" stroke="none" />
      {f.map(([fx, l, fa], i) => {
        const L = i === 1 ? mix(l, l + 14, point) : mix(l, 12, point);
        return <rect key={i} x={fx - 12} y={56 - L - 26} width={24} height={L + 40} rx={12} fill="#d59463" transform={`rotate(${fa} ${fx} 56)`} />;
      })}
      <path d="M-62 60Q-66 140 -30 160H34Q68 140 62 60Q60 30 0 28Q-60 30 -62 60Z" fill="#d59463" />
      <path d="M58 92Q96 70 108 40Q116 26 104 22Q92 22 84 40Q74 62 52 70" fill="#d59463" />
      <path d="M-40 70Q-20 120 30 120" stroke="#b8744a" strokeWidth={4} fill="none" opacity={0.6} />
      {[-36, -12, 12, 34].map((fx, i) => (i === 1 || point < 0.5 ? <ellipse key={i} cx={fx + (i - 1.5) * 2} cy={i === 1 ? 56 - mix(f[i][1], f[i][1] + 14, point) - 16 : 56 - f[i][1] - 16} rx={7} ry={6} fill="#f2c2a0" stroke="none" opacity={0.8} /> : null))}
    </g>
  );
};

/* ---------------- props ---------------- */
/** a framed, finished jigsaw on the trophy shelf; empty = only the frame */
export const Frame: React.FC<{x: number; y: number; w: number; h: number; seed?: number; empty?: number; shine?: number}> = ({x, y, w, h, seed = 0, empty = 0, shine = 0}) => {
  const C = ['#ffb347', '#6fc3e8', '#ff7f6e', '#9ed46a', '#c49bf0', '#ffd86a'];
  const cols = 4,
    rows = 3;
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeLinejoin="round">
      <rect x={-w / 2 + 8} y={-h + 10} width={w} height={h} rx={4} fill="#3a1206" opacity={0.25} stroke="none" />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={4} fill="url(#brass)" strokeWidth={3} />
      <rect x={-w / 2 + 9} y={-h + 9} width={w - 18} height={h - 18} fill={empty > 0.5 ? '#f6efe0' : '#fff'} strokeWidth={2} />
      {empty < 0.5 &&
        [...Array(cols * rows)].map((_, i) => {
          const cx = i % cols,
            cy = Math.floor(i / cols),
            cw = (w - 18) / cols,
            ch = (h - 18) / rows;
          return <rect key={i} x={-w / 2 + 9 + cx * cw} y={-h + 9 + cy * ch} width={cw} height={ch} fill={C[Math.floor(rnd(i + seed * 7) * 6)]} strokeWidth={1.2} opacity={0.95} />;
        })}
      {empty < 0.5 && <circle cx={-w * 0.12} cy={-h * 0.55} r={Math.min(w, h) * 0.2} fill="#fff6c0" stroke="none" opacity={0.75} />}
      {empty > 0.5 && <path d={`M${-w / 2 + 20} ${-h / 2}h${w - 40}`} stroke="#d8c8a8" strokeWidth={2} strokeDasharray="6 8" />}
      <path d={`M${-w / 2 + 12} ${-h + 14}l${w * 0.3} 0l${-w * 0.25} ${h * 0.5}z`} fill="#fff" stroke="none" opacity={0.25 + shine * 0.5} />
    </g>
  );
};
/** the birthday cake with candles; bite = a slice missing, lit = flames */
export const Cake: React.FC<{t: number; x: number; y: number; s?: number; lit?: number; bite?: number}> = ({t, x, y, s = 1, lit = 1, bite = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cy={6} rx={150} ry={22} fill="#3a1206" opacity={0.25} stroke="none" />
    <ellipse cy={0} rx={140} ry={26} fill="#f4f4f8" />
    <path d="M-110 -10V-110H110V-10Q0 14 -110 -10Z" fill="url(#cake)" />
    <ellipse cy={-110} rx={110} ry={22} fill="#fff4f8" />
    <path d="M-110 -104Q-96 -70 -80 -100Q-64 -66 -46 -98Q-30 -62 -12 -96Q6 -64 24 -98Q42 -68 58 -100Q74 -72 90 -102Q100 -80 110 -104" fill="#fff4f8" />
    <path d="M-70 -126V-160M-20 -130V-170M30 -130V-168M78 -124V-158" stroke="#5fb3e8" strokeWidth={10} strokeLinecap="round" />
    {lit > 0 &&
      [-70, -20, 30, 78].map((cx, i) => {
        const top = [-160, -170, -168, -158][i];
        return (
          <g key={i} opacity={lit}>
            <g stroke="none">
              <Glow x={cx} y={top - 14} r={34} c="#ffd86a" o={0.8} />
            </g>
            <path d={`M${cx} ${top - 4}q-10 -12 ${sn(t, 0.5, i * 0.3) * 3} -30q10 18 0 30z`} fill="#ffb02e" stroke="#e06a10" strokeWidth={2.5} />
          </g>
        );
      })}
    {bite > 0 && <path d="M20 -114L110 -110V-10L20 4Z" fill="#fff" stroke="none" opacity={bite} />}
    {[-80, -40, 0, 40, 80].map((cx, i) => (
      <circle key={i} cx={cx} cy={-60 + (i % 2) * 18} r={7} fill={['#ff6f59', '#ffd23a', '#5fb3e8', '#9ed46a', '#c49bf0'][i]} strokeWidth={2} />
    ))}
  </g>
);
/** a torn newspaper: lines of print are squiggles (no real words); the gold line runs across the tear */
export const Paper: React.FC<{t: number; x: number; y: number; s?: number; gap: number; a?: number; line?: number}> = ({t, x, y, s = 1, gap, a = 0, line = 0}) => {
  const tear = 'L28 -260L6 -200L30 -150L4 -90L26 -30L2 30L28 90L6 150L26 210L8 270';
  const half = (side: number) => {
    const L = side < 0 ? `M-330 -300H18${tear}L18 300H-330Z` : `M330 -300H18${tear}L18 300H330Z`;
    return (
      <g transform={`translate(${side * gap} ${side * gap * 0.06}) rotate(${side * gap * 0.02})`}>
        <path d={L} fill="url(#paper)" stroke="#8a7350" strokeWidth={3} transform="translate(10 14)" opacity={0.25} />
        <path d={L} fill="url(#paper)" stroke="#8a7350" strokeWidth={3} />
        <clipPath id={'np' + side}>
          <path d={L} />
        </clipPath>
        <g clipPath={`url(#np${side})`}>
          <rect x={-300} y={-272} width={600} height={58} rx={6} fill="#24303e" opacity={0.85} />
          {[...Array(9)].map((_, k) => (
            <path key={k} d={`M${-290 + k * 66} -243q12 -14 24 0t24 0`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.85} />
          ))}
          {[...Array(15)].map((_, r) =>
            [0, 1].map((c) => {
              const yy = -180 + r * 31,
                x0 = c ? 30 : -300,
                L2 = 270 - rnd(r * 2 + c) * 50;
              let d = `M${x0} ${yy}`;
              for (let q = 0; q < L2; q += 18) d += `q4.5 ${-7 - rnd(q + r) * 4} 9 0t9 0`;
              return <path key={r + '-' + c} d={d} stroke={r === 7 ? '#b0400a' : '#4a4a58'} strokeWidth={r === 7 ? 5 : 3.4} fill="none" opacity={r === 7 ? 1 : 0.7} />;
            }),
          )}
          <rect x={-300} y={36} width={600} height={30} fill={GOLD} opacity={0.5 * line} />
        </g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {half(-1)}
      {half(1)}
    </g>
  );
};
/** Mesosaurus: a small, slim reptile with a long toothy snout and a long flat tail. paddle = how fast it swims */
export const Meso: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; paddle?: number; mood?: 'calm' | 'shock' | 'happy'; look?: number; o?: number}> = ({t, x, y, s = 1, flip, paddle = 1, mood = 'calm', look = 0.4, o = 1}) => {
  const w = sn(t, 0.7) * paddle,
    tail = sn(t, 0.9, 0.2) * 10 * paddle;
  const leg = (lx: number, ly: number, ph: number, back = false) => (
    <g transform={`translate(${lx} ${ly}) rotate(${(back ? 20 : -10) + sn(t, 0.7, ph) * 34 * paddle})`}>
      <path d="M0 0Q-6 26 -20 38Q-34 46 -26 52Q-10 54 6 34Q12 18 10 0Z" fill="#3c9a86" />
    </g>
  );
  return (
    <g opacity={o} transform={`translate(${x} ${y + w * 3}) scale(${flip ? -s : s} ${s})`} stroke="#173c33" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={40} rx={200} ry={14} fill="#0a3a40" opacity={0.18} stroke="none" />
      {leg(-60, 6, 0.5, true)}
      {leg(70, 8, 0)}
      <path
        d={`M-80 -6Q-170 ${-10 + tail} -250 ${tail * 1.6}Q-170 ${14 + tail} -80 18Z`}
        fill="#4fae9b"
      />
      <path d={`M-250 ${tail * 1.6}Q-200 ${-14 + tail} -150 ${-8 + tail * 0.6}`} fill="none" stroke="#2f7f6e" strokeWidth={3} />
      <path d="M-90 -14Q-20 -40 80 -26Q120 -20 140 -8L250 -4Q262 0 250 6L140 12Q100 26 20 26Q-60 26 -94 16Z" fill="#5cc2ab" />
      <path d="M-70 14Q0 30 110 14" fill="none" stroke="#e9f6d8" strokeWidth={8} opacity={0.9} />
      <path d="M150 4L250 3" stroke="#173c33" strokeWidth={2.6} />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${158 + i * 10} 3l3 5l3 -5`} fill="#fff" strokeWidth={1.4} />
      ))}
      {[-40, 0, 40, 80].map((q, i) => (
        <ellipse key={i} cx={q} cy={-24 + Math.abs(q - 20) * 0.03} rx={12} ry={5} fill="#3f9e8a" stroke="none" opacity={0.8} />
      ))}
      {leg(-40, 14, 0)}
      {leg(90, 14, 0.5)}
      <g transform="translate(120 -16)">
        <ellipse rx={mood === 'shock' ? 15 : 12} ry={mood === 'shock' ? 16 : 12} fill="#fff" strokeWidth={3} />
        {mood === 'happy' ? (
          <path d="M-7 2q7 -8 14 0" fill="none" strokeWidth={3.4} />
        ) : (
          <circle cx={look * 5} cy={0} r={mood === 'shock' ? 5 : 6.5} fill="#173c33" stroke="none" />
        )}
        <path d={mood === 'shock' ? 'M-13 -20L12 -24' : 'M-12 -17L12 -18'} strokeWidth={4} />
      </g>
      <circle cx={138} cy={-12} r={5} fill="#ff8f7a" opacity={0.5} stroke="none" />
    </g>
  );
};
/** a fern-green sal tree (for the Gondwana forest of central India) */
export const Sal: React.FC<{x: number; y: number; s: number; t: number; seed?: number}> = ({x, y, s, t, seed = 0}) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 3, seed) * 2})`} stroke="#1f3a1a" strokeWidth={2.5} strokeLinejoin="round">
      <rect x={-4} y={-30} width={8} height={30} fill="#7a4a24" />
      <ellipse cy={-48} rx={26} ry={28} fill="#4f9a3a" />
      <ellipse cx={-12} cy={-58} rx={14} ry={12} fill="#7ccf5a" stroke="none" opacity={0.8} />
    </g>
  );
/** a cushion dropping into a sofa, for the inset */
export const Sofa: React.FC<{p: number}> = ({p}) => {
  const drop = mix(-260, 0, pr(p, 0, 0.55, (x) => x * x)),
    sq = p > 0.55 ? Math.sin(((p - 0.55) / 0.45) * Math.PI) * 0.18 * (1 - (p - 0.55) / 0.45) : 0;
  return (
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <rect x={-260} y={-140} width={520} height={300} fill="#ffeedd" stroke="none" />
      <rect x={-200} y={-80} width={400} height={120} rx={30} fill="#8a1f34" />
      <path d="M-210 40H210V110H-210Z" fill="#a52a42" />
      <rect x={-250} y={-30} width={70} height={150} rx={30} fill="#a52a42" />
      <rect x={180} y={-30} width={70} height={150} rx={30} fill="#a52a42" />
      <path d="M-150 40Q0 80 150 40" fill="#7a1a2c" stroke="none" />
      <g transform={`translate(0 ${drop + 8}) scale(${1 + sq} ${1 - sq})`}>
        <path d="M-120 -40Q-130 -60 -100 -62H100Q130 -60 120 -40L118 24Q120 40 100 40H-100Q-120 40 -118 24Z" fill={GOLD} />
        <path d="M-80 -30Q0 -10 80 -30" fill="none" stroke="#c99a10" strokeWidth={4} />
      </g>
      {[100, 120, 160, 200].map((y2, i) => (
        <rect key={i} x={-230 + i * 140} y={y2 * 0 + 110} width={16} height={36} fill="#6b3a1a" />
      ))}
    </g>
  );
};
/** a cloud shaped like an elephant */
export const Elephant: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill="#f2f7fd" stroke="#7fa6cc" strokeWidth={5}>
    <circle cx={0} cy={0} r={70} />
    <circle cx={-60} cy={10} r={55} />
    <circle cx={60} cy={-10} r={50} />
    <circle cx={100} cy={-30} r={46} />
    <path d="M128 -10Q160 30 150 80Q146 96 132 90Q138 50 112 20Z" />
    <ellipse cx={80} cy={-40} rx={34} ry={44} fill="#f4faff" />
    {[-80, -30, 20, 60].map((lx, i) => (
      <rect key={i} x={lx - 16} y={40} width={32} height={50} rx={16} />
    ))}
    <path d="M-110 0q-30 10 -24 40" fill="none" strokeWidth={8} stroke="#ffffff" />
    <circle cx={112} cy={-36} r={5} fill="#9ab8d0" stroke="none" />
  </g>
);
/** an old computer of the 1960s: tall cabinet, tape reels, an amber screen. children are drawn on the screen (screen is 300 x 220, centred at 0, -380) */
export const Computer: React.FC<{t: number; x: number; y: number; s?: number; on?: number; children?: any}> = ({t, x, y, s = 1, on = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={6} rx={300} ry={26} fill="#3a1206" opacity={0.25} stroke="none" />
    <rect x={-270} y={-640} width={220} height={640} rx={14} fill="#e9e0c8" />
    {[-1, 1].map((k) => (
      <g key={k} transform={`translate(-160 ${-500 + (k + 1) * 95}) rotate(${t * 120 * k})`}>
        <circle r={62} fill="#3a3a48" />
        <circle r={20} fill="#e9e0c8" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={Math.cos((i * 2 * Math.PI) / 3) * 40} cy={Math.sin((i * 2 * Math.PI) / 3) * 40} r={11} fill="#e9e0c8" strokeWidth={3} />
        ))}
      </g>
    ))}
    <rect x={-230} y={-170} width={140} height={110} rx={8} fill="#d6ccb0" />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={-210 + i * 34} cy={-100} r={9} fill={i % 2 ? '#ff6f59' : '#ffd23a'} opacity={0.4 + 0.6 * cl(sn(t, 0.6 + i * 0.13, i * 0.3))} strokeWidth={2} />
    ))}
    <rect x={-30} y={-560} width={300} height={560} rx={18} fill="#efe6cf" />
    <rect x={-10} y={-540} width={260} height={240} rx={40} fill="#3a2a10" />
    <g transform="translate(120 -420)">
      <rect x={-112} y={-100} width={224} height={200} rx={34} fill="#1e1406" stroke="none" />
      <g opacity={on}>
        <rect x={-112} y={-100} width={224} height={200} rx={34} fill="#ffb02e" opacity={0.12} stroke="none" />
        <clipPath id="crt">
          <rect x={-112} y={-100} width={224} height={200} rx={34} />
        </clipPath>
        <g clipPath="url(#crt)" stroke="none">
          {children}
          {[...Array(25)].map((_, i) => (
            <rect key={i} x={-112} y={-100 + i * 8} width={224} height={2} fill="#000" opacity={0.18} />
          ))}
        </g>
      </g>
      <rect x={-112} y={-100} width={224} height={200} rx={34} fill="url(#ball)" stroke="none" opacity={0.5} />
    </g>
    <rect x={10} y={-260} width={220} height={70} rx={8} fill="#d6ccb0" />
    {[...Array(10)].map((_, i) => (
      <rect key={i} x={22 + i * 20} y={-246} width={14} height={14} rx={3} fill="#fffaf0" strokeWidth={2} />
    ))}
    {[...Array(10)].map((_, i) => (
      <rect key={i} x={22 + i * 20} y={-222} width={14} height={14} rx={3} fill="#fffaf0" strokeWidth={2} />
    ))}
    <rect x={10} y={-160} width={220} height={130} rx={10} fill="#e0d6bc" />
    <path d="M30 -130H210M30 -100H210M30 -70H210" stroke="#b8ac90" strokeWidth={4} />
  </g>
);
/** a brass balance: tip = how far it leans to the right (-1 to 1) */
export const Balance: React.FC<{x: number; y: number; s?: number; tip: number; left?: any; right?: any}> = ({x, y, s = 1, tip, left, right}) => {
  const a = tip * 16,
    r = (a * Math.PI) / 180,
    L = 300;
  const lx = -Math.cos(r) * L,
    ly = -Math.sin(r) * L,
    rx = Math.cos(r) * L,
    ry = Math.sin(r) * L;
  const pan = (px: number, py: number, kids: any) => (
    <g transform={`translate(${px} ${py})`}>
      <path d="M0 0L-90 170M0 0L90 170" stroke="#8a5a14" strokeWidth={4} />
      <g transform="translate(0 170)">{kids}</g>
      <path d="M-120 170Q0 230 120 170Z" fill="url(#brass)" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <ellipse cy={520} rx={190} ry={24} fill="#3a1206" opacity={0.25} stroke="none" />
      <path d="M-120 520L-60 470H60L120 520Z" fill="url(#brass)" />
      <rect x={-16} y={0} width={32} height={480} fill="url(#brass)" />
      {pan(lx, ly, left)}
      {pan(rx, ry, right)}
      <path d={`M${lx} ${ly}L${rx} ${ry}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d={`M${lx} ${ly}L${rx} ${ry}`} stroke="#f2c14a" strokeWidth={13} strokeLinecap="round" />
      <circle r={26} fill="url(#brass)" />
      <path d="M0 -30L-14 -64H14Z" fill="url(#brass)" />
    </g>
  );
};
/** a feather */
export const Feather: React.FC<{x: number; y: number; a?: number; s?: number; c?: string}> = ({x, y, a = 0, s = 1, c = '#ffffff'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#6a7a90" strokeWidth={3} strokeLinejoin="round">
    <path d="M0 60Q-34 10 -6 -60Q30 -10 0 60Z" fill={c} />
    <path d="M0 70L-4 -50" fill="none" />
    <path d="M-2 0l-14 -10M-2 20l-16 -8M0 -20l14 -12M0 -2l16 -10" fill="none" strokeWidth={2} />
  </g>
);
/** a Sun or a Moon with a face */
export const Orb: React.FC<{t: number; x: number; y: number; r: number; sun?: boolean; strain?: number}> = ({t, x, y, r, sun, strain = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    {sun && <Glow x={0} y={0} r={r * 2.2} c="#ffd86a" o={0.8} />}
    {sun &&
      [...Array(12)].map((_, i) => (
        <path key={i} d={`M0 ${-r - 10}L${-r * 0.16} ${-r - 40 - 6 * sn(t, 1.2, i * 0.1)}L${r * 0.16} ${-r - 40}Z`} fill="#ffb02e" stroke={INK} strokeWidth={3} transform={`rotate(${i * 30 + t * 8})`} />
      ))}
    <circle r={r} fill={sun ? '#ffd23a' : '#eef2fa'} stroke={INK} strokeWidth={5} />
    {!sun && [[-0.3, -0.25, 0.18], [0.35, 0.2, 0.14], [-0.1, 0.45, 0.1]].map(([cx, cy, cr], i) => <circle key={i} cx={cx * r} cy={cy * r} r={cr * r} fill="#cfd8ea" />)}
    <circle r={r} fill="url(#ball)" />
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * r * 0.36 - r * 0.14} ${-r * 0.12 - strain * 6}q${r * 0.14} ${strain ? r * 0.1 : -r * 0.12} ${r * 0.28} 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    ))}
    <path d={strain ? `M${-r * 0.22} ${r * 0.34}h${r * 0.44}` : `M${-r * 0.2} ${r * 0.28}q${r * 0.2} ${r * 0.16} ${r * 0.4} 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
    {strain > 0 && <path d={`M${r * 0.8} ${-r * 0.6}q8 14 0 22q-8 -8 0 -22z`} fill="#7fd0ff" stroke={INK} strokeWidth={2} />}
  </g>
);
/** big scissors */
export const Scissors: React.FC<{x: number; y: number; s?: number; open?: number; a?: number}> = ({x, y, s = 1, open = 0.5, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {[-1, 1].map((k) => (
      <g key={k} transform={`rotate(${k * open * 16})`}>
        <path d={`M-10 ${k * -4}L230 ${k * -6}Q240 ${k * 2} 226 ${k * 8}L10 ${k * 26}Z`} fill="#e8eef6" />
        <path d={`M20 ${k * 4}L220 ${k * -2}`} stroke="#ffffff" strokeWidth={4} />
        <path d={`M16 ${k * 14}L-58 ${k * -14}L-54 ${k * -36}L10 ${k * -8}Z`} fill={CORAL} />
        <ellipse cx={-92} cy={k * -40} rx={46} ry={30} fill="none" stroke={INK} strokeWidth={26} />
        <ellipse cx={-92} cy={k * -40} rx={46} ry={30} fill="none" stroke={CORAL} strokeWidth={17} />
      </g>
    ))}
    <circle r={10} fill="url(#brass)" />
  </g>
);
/** convection: loops of hot rock turning inside a box (w x h centred on x, y); turn = how far they have gone round */
export const Loops: React.FC<{x: number; y: number; w: number; h: number; turn: number; n?: number; o?: number}> = ({x, y, w, h, turn, n = 2, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    {[...Array(n)].map((_, k) => {
      const cx = (-w / 2) + (w / n) * (k + 0.5),
        rx = w / n / 2 - 30,
        ry = h / 2 - 30,
        dir = k % 2 ? 1 : -1;
      return (
        <g key={k}>
          <ellipse cx={cx} cy={0} rx={rx} ry={ry} fill="none" stroke="#fff1c8" strokeWidth={34} opacity={0.35} />
          <ellipse cx={cx} cy={0} rx={rx * 0.55} ry={ry * 0.55} fill="#e2483a" opacity={0.25} />
          {[...Array(10)].map((_, i) => {
            const g = (i / 10) * Math.PI * 2 + turn * dir * Math.PI * 2;
            const px = cx + Math.cos(g) * rx,
              py = Math.sin(g) * ry,
              hot = cl(0.5 - Math.sin(g) * 0.5 * dir * (k % 2 ? -1 : 1));
            const ta = (Math.atan2(Math.cos(g) * ry * dir, -Math.sin(g) * rx * dir) * 180) / Math.PI;
            return (
              <g key={i} transform={`translate(${px} ${py}) rotate(${ta})`}>
                <path d="M-34 -24L26 0L-34 24L-20 0Z" fill={i % 2 ? '#ffe08a' : '#fff6d8'} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              </g>
            );
          })}
        </g>
      );
    })}
  </g>
);
/** a glass pot of soup on a gas flame: the pieces rise in the middle and sink at the sides */
export const Soup: React.FC<{t: number}> = ({t}) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-260} y={-260} width={520} height={520} fill="#fff1dc" stroke="none" />
    <rect x={-200} y={120} width={400} height={40} rx={10} fill="#4a4a58" />
    {[...Array(9)].map((_, i) => (
      <path key={i} d={`M${-120 + i * 30} 120q${-8 + sn(t, 0.3, i * 0.2) * 6} -26 0 ${-44 - 10 * Math.abs(sn(t, 0.4, i * 0.3))}q8 20 0 44z`} fill={i % 2 ? '#4fa8ff' : '#7fd0ff'} strokeWidth={2} />
    ))}
    <path d="M-170 -110V80Q-170 110 -140 110H140Q170 110 170 80V-110" fill="#ffcf9a" fillOpacity={0.85} />
    <path d="M-150 -60H150V80Q150 96 134 96H-134Q-150 96 -150 80Z" fill="#ff9a4a" opacity={0.75} stroke="none" />
    {[...Array(12)].map((_, i) => {
      const g = (i / 12) * Math.PI * 2 + t * 1.8 * (i % 2 ? 1 : 1);
      const side = i < 6 ? -1 : 1;
      const px = side * 75 + Math.cos(g) * 60 * side,
        py = 18 + Math.sin(g) * 58;
      return <circle key={i} cx={px} cy={py} r={i % 3 ? 10 : 13} fill={['#9ed46a', '#ffd23a', '#ff6f59'][i % 3]} strokeWidth={3} />;
    })}
    <path d="M-190 -110H190" strokeWidth={8} strokeLinecap="round" />
    {[-60, 0, 60].map((sx, i) => (
      <path key={i} d={`M${sx} -130q${sn(t, 1.4, i * 0.3) * 18} -40 0 -80q${-sn(t, 1.4, i * 0.3) * 18} -40 0 -80`} fill="none" stroke="#ffffff" strokeWidth={10} opacity={0.6} strokeLinecap="round" />
    ))}
  </g>
);
/** a globe on a brass stand, its land turning */
export const Globe: React.FC<{t: number; x: number; y: number; r: number; spin: number}> = ({t, x, y, r, spin}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d={`M${-r * 0.5} ${r * 1.5}H${r * 0.5}L${r * 0.3} ${r * 1.3}H${-r * 0.3}Z`} fill="url(#brass)" />
    <rect x={-8} y={r * 1.05} width={16} height={r * 0.28} fill="url(#brass)" />
    <path d={`M${-r * 1.12} 0A${r * 1.12} ${r * 1.12} 0 0 0 ${r * 1.12} 0`} fill="none" stroke="url(#brass)" strokeWidth={14} transform="rotate(-23)" />
    <clipPath id="globe">
      <circle r={r} />
    </clipPath>
    <circle r={r} fill="#5ab8e8" />
    <g clipPath="url(#globe)" stroke="none">
      {[-1, 0].map((k) => {
        const W = 2100,
          off = ((((spin * W) % W) + W) % W) + k * W,
          sc = r / 470;
        return (
          <g key={k} transform={`scale(${sc}) translate(${off - 300} 40)`}>
            {NAMES.map((n) => {
              const [, px, py] = TODAY[n];
              return <path key={n} d={SHAPE[n]} transform={`translate(${px} ${py})`} fill={`url(#lg-${n})`} stroke="#2a5a7a" strokeWidth={6} />;
            })}
          </g>
        );
      })}
    </g>
    <circle r={r} fill="url(#ball)" />
    <circle r={r} fill="none" />
  </g>
);
/** a little flame-orange cracked seam with glow, for the ridge */
export const Seam: React.FC<{t: number; x: number; y0: number; y1: number; w?: number}> = ({t, x, y0, y1, w = 30}) => {
  let d = `M${x} ${y0}`;
  for (let y = y0; y <= y1; y += 30) d += `L${x + (rnd(y) - 0.5) * w} ${y}`;
  return (
    <g>
      <path d={d} stroke="#ffb04a" strokeWidth={w * 0.7} fill="none" opacity={0.5 + 0.2 * sn(t, 0.8)} strokeLinejoin="round" />
      <path d={d} stroke="#fff1a8" strokeWidth={w * 0.25} fill="none" strokeLinejoin="round" />
    </g>
  );
};
/** heat shimmer and floating snow, rubble, bubbles */
export const Flakes: React.FC<{t: number; n?: number; v?: number; seed?: number; o?: number; r?: number; c?: string}> = ({t, n = 60, v = 40, seed = 0, o = 0.85, r = 5, c = '#ffffff'}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const k = 0.5 + rnd(i * 3 + seed),
        X = (((rnd(i + seed) * 2100 + t * v * 1.4 * k + sn(t, 3 + k, i) * 30) % 2100) + 2100) % 2100 - 90,
        Y = (((rnd(i * 7 + seed) * 1200 + t * v * k) % 1200) + 1200) % 1200 - 60;
      return <circle key={i} cx={X} cy={Y} r={r * k} fill={c} opacity={o * (0.5 + 0.5 * rnd(i * 5))} />;
    })}
  </g>
);
export const Bubbles: React.FC<{t: number; n?: number; x0?: number; x1?: number; seed?: number}> = ({t, n = 30, x0 = 0, x1 = 1920, seed = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const k = 0.5 + rnd(i + seed),
        Y = 1140 - ((((rnd(i * 3 + seed) * 1200 + t * 90 * k) % 1200) + 1200) % 1200),
        X = mix(x0, x1, rnd(i * 7 + seed)) + sn(t, 2 + k, i) * 14;
      return <circle key={i} cx={X} cy={Y} r={4 + 8 * rnd(i * 5)} fill="none" stroke="#e8fbff" strokeWidth={2.5} opacity={0.55} />;
    })}
  </g>
);
/** a strip of words that sits on a small card: few, big, short */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; bg?: string; r?: number; children: string}> = ({
  t,
  a,
  b = 1e9,
  x,
  y,
  s = 54,
  c = NAVY,
  bg = '#fffaf0',
  r = 0,
  children,
}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, eio)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[il.,:'1 ]/.test(ch) ? 0.34 : /[A-Z0-9]/.test(ch) ? 0.74 : 0.6), 0) * s + s * 1.5;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-s * 0.82 + 8} width={w} height={s * 1.64} rx={s * 0.4} fill="#3a1206" opacity={0.22} />
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.64} rx={s * 0.4} fill={bg} stroke={NAVY} strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
/** small grey letters for "not to scale" */
export const Note: React.FC<{x: number; y: number; children: string; o?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, children, o = 1, anchor = 'end'}) => (
  <g opacity={o}>
    <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={700} fontSize={30} fill="#ffffff" stroke="#14304a" strokeWidth={7} paintOrder="stroke" strokeLinejoin="round">
      {children}
    </text>
  </g>
);
export {Txt, Spark, eo, hOf};
