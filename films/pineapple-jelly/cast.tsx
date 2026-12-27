// The cast and the props of the film: people with drawn faces, the jelly, the kitchen things, and the molecules.
import React from 'react';
import {Arc, Eye, Glow, Laugh, Pic, Place, back, blink, cl, eio, eo, fontFamily, mix, mixc, pr, rnd, sn, type View} from '@kit';

export const INK = '#4a2f3f',
  SKIN = '#cd8453',
  GOLD2 = '#f6b42a',
  CORAL = '#f07c67',
  PINK = '#dc4d78',
  VIOLET = '#7a4fd0',
  TEAL = '#19cdb8';
export type P2 = [number, number];
type K = {children?: any};
export const lin = (x: number) => x;

/** lettering printed on a thing: no outline */
export const Print: React.FC<{x: number; y: number; s: number; c?: string; anchor?: 'middle' | 'start'; children: any}> = ({x, y, s, c = INK, anchor = 'middle', children}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke="none">
    {children}
  </text>
);

/* ---------- colours used in many places ---------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pjJel" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ffe795" />
      <stop offset=".45" stopColor="#ffc93f" />
      <stop offset="1" stopColor="#f09a17" />
    </linearGradient>
    <linearGradient id="pjSil" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#a9b9c9" />
      <stop offset=".22" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#c6d3df" />
      <stop offset=".72" stopColor="#f6fafd" />
      <stop offset="1" stopColor="#8fa1b4" />
    </linearGradient>
    <linearGradient id="pjGla" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".75" />
      <stop offset=".3" stopColor="#dff1fb" stopOpacity=".22" />
      <stop offset="1" stopColor="#ffffff" stopOpacity=".5" />
    </linearGradient>
    <linearGradient id="pjFru" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ffd95e" />
      <stop offset="1" stopColor="#e88f1a" />
    </linearGradient>
    <linearGradient id="pjCor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ff9d88" />
      <stop offset="1" stopColor="#e2604e" />
    </linearGradient>
    <linearGradient id="pjDrop" x1="0" y1="0" x2=".6" y2="1">
      <stop offset="0" stopColor="#e6f7ff" />
      <stop offset="1" stopColor="#6fbde8" />
    </linearGradient>
    <linearGradient id="pjPap" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#ece6f2" />
    </linearGradient>
  </defs>
);

/* ---------- people ---------- */
export type Mood = 'calm' | 'smile' | 'joy' | 'shock' | 'worry' | 'sly' | 'stern' | 'ask';
type Who = 'lift' | 'shock' | 'plan' | 'stride' | 'list' | 'offer' | 'spoon' | 'delight';
/** size of each picture; where eyes, nose and mouth sit, in the picture's own pixels; how far the head leans */
const MAN: Record<Who, {w: number; h: number; e: P2[]; r: number; n: P2; m: P2; rot: number; k?: number; brow: string; who: 't' | 'k' | 'n'}> = {
  lift: {w: 562, h: 1344, e: [[250, 240], [312, 240]], r: 12.5, n: [281, 268], m: [281, 297], rot: 0, brow: '#1d1b2c', who: 't'},
  shock: {w: 533, h: 1237, e: [[236, 131], [298, 131]], r: 12.5, n: [267, 159], m: [267, 188], rot: 0, brow: '#1d1b2c', who: 't'},
  plan: {w: 586, h: 1316, e: [[253, 206], [313, 208]], r: 12.5, n: [270, 234], m: [276, 262], rot: 2, brow: '#1d1b2c', who: 't'},
  stride: {w: 729, h: 1225, e: [[383, 139]], r: 12, n: [0, 0], m: [396, 189], rot: 0, brow: '#1d1b2c', who: 't'},
  list: {w: 539, h: 1328, e: [[220, 171], [281, 159]], r: 11.5, n: [243, 188], m: [252, 210], rot: -9, brow: '#1d1b2c', who: 'k'},
  offer: {w: 649, h: 1309, e: [[430, 138], [499, 148]], r: 11.5, n: [456, 172], m: [464, 198], rot: 6, brow: '#1d1b2c', who: 'k'},
  spoon: {w: 599, h: 1231, e: [[262, 131], [324, 131]], r: 11.5, n: [286, 158], m: [288, 186], rot: 0, k: 0.92, brow: '#a5a5ac', who: 'n'},
  delight: {w: 875, h: 1285, e: [[404, 190], [466, 190]], r: 11.5, n: [435, 217], m: [435, 243], rot: 0, k: 0.92, brow: '#a5a5ac', who: 'n'},
};
const Mug: React.FC<{t: number; id: Who; mood: Mood; lx: number; ly: number; seed: number}> = ({t, id, mood, lx, ly, seed}) => {
  const f = MAN[id],
    side = f.e.length === 1,
    turned = ['plan', 'list', 'offer', 'spoon'].includes(id),
    sh = mood === 'shock',
    joy = mood === 'joy',
    sly = mood === 'sly',
    wo = mood === 'worry',
    st = mood === 'stern',
    ask = mood === 'ask',
    lip = f.who === 'k' ? '#8a3f35' : '#a3323f';
  return (
    <g>
      {/* cheeks and nose */}
      {!side && [-1, 1].map((d) => <ellipse key={d} cx={f.m[0] + (d < 0 && turned ? -20 : d * (turned ? 42 : 37))} cy={f.m[1] - (d < 0 && turned ? 17 : 20)} rx={d < 0 && turned ? 8 : 13} ry={7.5} fill="#ef6a55" opacity={joy || mood === 'smile' ? 0.42 : 0.24} />)}
      {side && <ellipse cx={366} cy={172} rx={13} ry={8} fill="#ef6a55" opacity={0.3} />}
      {!side && <path d={`M${f.n[0] - 7} ${f.n[1] - 3}q-3 8 7 8t7 -4`} stroke="#9c5433" strokeWidth={3.4} fill="none" strokeLinecap="round" transform={`rotate(${f.rot} ${f.n[0]} ${f.n[1]})`} />}
      {f.who === 'n' && (
        <g stroke="#a5613d" strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.75}>
          <path d={`M${f.m[0] - 31} ${f.m[1] - 16}q-5 9 -2 18M${f.m[0] + 31} ${f.m[1] - 16}q5 9 2 18`} />
          <path d={`${turned ? '' : `M${f.e[0][0] - 17} ${f.e[0][1] + 7}l-6 4`}M${f.e[1][0] + 17} ${f.e[1][1] + 7}l6 4`} />
        </g>
      )}
      {f.e.map(([x, y], i) => {
        const d = side ? 1 : i ? 1 : -1,
          r = f.r * (sh ? 1.16 : 1) * (side ? 0.86 : 1),
          ry = r * (sh ? 1.45 : 1.28),
          shut = joy ? 1 : blink(t, seed);
        return (
          <g key={i} transform={`rotate(${f.rot} ${x} ${y})`}>
            <Eye x={x} y={y} r={r} ry={ry} lx={lx} ly={ly} p={sh ? 0.44 : 0.64} skin={SKIN} lid={sly || st ? 0.34 : 0} la={sly ? d * -8 : 0} low={sly || mood === 'smile' ? 0.12 : 0} closed={shut} happy={joy} line="#2b1a28" pc="#2b1a28" w="#fffdf7" brow={null} />
            {shut < 0.9 && <path d={`M${x - r} ${y - ry * (sly || st ? 0.3 : 0.52)}Q${x} ${y - ry * (sly || st ? 0.55 : 1.42)} ${x + r} ${y - ry * (sly || st ? 0.3 : 0.52)}`} stroke="#2b1a28" strokeWidth={3.8} fill="none" strokeLinecap="round" />}
            {f.who === 't' && shut < 0.9 && <path d={`M${x + d * r * 0.95} ${y - ry * 0.5}l${d * 6} -5`} stroke="#2b1a28" strokeWidth={3.4} strokeLinecap="round" />}
            <rect x={-14} y={-3} width={28} height={6.4} rx={3.2} fill={f.brow} transform={`translate(${x} ${y - ry - (sh ? 15 : ask && d > 0 ? 15 : st ? 6 : 9.5)}) rotate(${wo ? d * 19 : sly ? d * -13 : st ? d * -15 : ask ? d * -7 : d * 5})`} />
          </g>
        );
      })}
      <g transform={`rotate(${f.rot} ${f.m[0]} ${f.m[1]})`}>
        {side ? (
          sh ? (
            <ellipse cx={398} cy={191} rx={7} ry={10} fill="#6b2230" />
          ) : (
            <path d={joy || mood === 'smile' ? 'M405 184Q396 198 378 188' : wo ? 'M406 193Q392 185 382 195' : 'M405 189Q394 193 382 189'} stroke={lip} strokeWidth={5} fill="none" strokeLinecap="round" />
          )
        ) : sh ? (
          <ellipse cx={f.m[0]} cy={f.m[1] + 2} rx={9.5} ry={13} fill="#6b2230" />
        ) : joy ? (
          <Laugh x={f.m[0]} y={f.m[1] - 8} w={44} h={23} />
        ) : wo ? (
          <path d={`M${f.m[0] - 17} ${f.m[1] + 3}q6 -9 12 0t11 0t11 0`} stroke={lip} strokeWidth={5} fill="none" strokeLinecap="round" />
        ) : st ? (
          <path d={`M${f.m[0] - 14} ${f.m[1] + 2}Q${f.m[0]} ${f.m[1] - 4} ${f.m[0] + 14} ${f.m[1] + 2}`} stroke={lip} strokeWidth={5.4} fill="none" strokeLinecap="round" />
        ) : ask ? (
          <ellipse cx={f.m[0]} cy={f.m[1]} rx={9 + 3 * Math.abs(sn(t, 0.42))} ry={5 + 4 * Math.abs(sn(t, 0.31))} fill="#7c2f33" />
        ) : sly ? (
          <path d={`M${f.m[0] - 15} ${f.m[1] + 1}Q${f.m[0] + 4} ${f.m[1] + 9} ${f.m[0] + 19} ${f.m[1] - 7}`} stroke={lip} strokeWidth={5.2} fill="none" strokeLinecap="round" />
        ) : (
          <Arc x={f.m[0]} y={f.m[1] - 3} w={mood === 'smile' ? 40 : 30} b={mood === 'smile' ? 19 : 10} s={5.2} c={lip} />
        )}
      </g>
    </g>
  );
};
/** x, y = between the feet; s = size (1 = the picture's own pixels). `hold` is drawn behind the picture, children in front, both in the picture's pixels */
export const Actor: React.FC<{t: number; id: Who; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; a?: number; sq?: number; hold?: any; seed?: number; o?: number} & K> = ({t, id, x, y, s = 0.72, mood = 'calm', lx = 0, ly = 0, flip, a = 0, sq = 0, hold, seed = 0.5, o = 1, children}) => {
  const f = MAN[id],
    k = s * (f.k || 1);
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.1, seed) * 0.5}) scale(${(flip ? -1 : 1) * k * (1 + sq * 0.5)} ${k * (1 - sq + sn(t, 2.7, seed) * 0.004)}) translate(${-f.w / 2} ${-f.h})`}>
      {hold}
      <Pic id={id} x={0} y={0} w={f.w} />
      <Mug t={t} id={id} mood={mood} lx={(flip ? -lx : lx) / 9} ly={ly / 11} seed={seed} />
      {children}
    </g>
  );
};
/** where a pixel of a person's picture is on the painting */
export const hand = (id: Who, x: number, y: number, s: number, px: number, py: number, flip = false): P2 => {
  const f = MAN[id],
    k = s * (f.k || 1);
  return [x + (flip ? -1 : 1) * (px - f.w / 2) * k, y - (f.h - py) * k];
};
/** walking: a small hop on every step */
export const step = (t: number, per = 0.42) => Math.abs(Math.sin((t / per) * Math.PI)) * 12;

/* the guests: from behind, or only hands */
const GU = [
  {hair: '#2a2130', top: '#7fb6dc', kind: 0},
  {hair: '#3a2a2c', top: '#e98aa2', kind: 1},
  {hair: '#1f1c2a', top: '#f4f1ee', kind: 2},
  {hair: '#8d8b92', top: '#b58ad2', kind: 1},
  {hair: '#2a2130', top: '#f2b36b', kind: 0},
  {hair: '#33252b', top: '#79c3bd', kind: 2},
];
export const Guest: React.FC<{t: number; x: number; y: number; s?: number; n?: number; clap?: number; a?: number}> = ({t, x, y, s = 1, n = 0, clap = 0, a = 0}) => {
  const g = GU[n % 6],
    c = clap * (0.5 + 0.5 * Math.sin(t * 17 + n * 2));
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.6, n * 0.23) * 4}) scale(${s}) rotate(${a + sn(t, 3.7, n * 0.3) * 1.6})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      {clap > 0 &&
        [-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * (24 + 34 * c)} ${-250 + (1 - clap) * 220}) rotate(${d * (6 + 18 * c)})`}>
            <path d={`M${-d * 4} 30L${d * 34} 150`} stroke={INK} strokeWidth={44} />
            <path d={`M${-d * 4} 30L${d * 34} 150`} stroke={SKIN} strokeWidth={34} />
            <path d="M-19 34Q-26 -8 -17 -40Q-10 -54 -4 -40Q3 -58 10 -40Q20 -42 19 -14Q28 10 17 34Z" fill={SKIN} />
          </g>
        ))}
      <path d="M-150 240Q-152 60 -60 34L60 34Q152 60 150 240Z" fill={g.top} />
      <path d="M-150 240Q-152 60 -60 34L-30 34Q-104 90 -100 240Z" fill="#fff" opacity={0.25} stroke="none" />
      <path d="M-28 50V0H28V50Q0 66 -28 50Z" fill={SKIN} />
      {g.kind === 0 && <path d="M-66 -52Q-72 -132 0 -134Q72 -132 66 -52Q62 8 0 14Q-62 8 -66 -52Z" fill={g.hair} />}
      {g.kind === 1 && (
        <g>
          <path d="M-66 -52Q-72 -132 0 -134Q72 -132 66 -52Q62 8 0 14Q-62 8 -66 -52Z" fill={g.hair} />
          <circle cx={0} cy={-26} r={36} fill={g.hair} />
          <circle cx={26} cy={-44} r={11} fill="#ffd9e2" strokeWidth={3} />
        </g>
      )}
      {g.kind === 2 && <path d="M-68 -52Q-74 -134 0 -134Q74 -134 68 -52L78 92Q0 124 -78 92Z" fill={g.hair} />}
      <path d="M-44 -88Q-26 -118 8 -118" stroke="#fff" strokeWidth={8} opacity={0.22} fill="none" />
    </g>
  );
};
/* Uncle: a jacket, a turban, a very long speech; only seen from behind */
export const Uncle: React.FC<{t: number; x: number; y: number; s?: number; roll?: number}> = ({t, x, y, s = 1, roll = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.2) * 1.8})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <g transform={`rotate(${sn(t, 1.3) * 9} 130 70)`}>
      <path d="M118 90Q196 60 190 -52" stroke={INK} strokeWidth={62} fill="none" />
      <path d="M118 90Q196 60 190 -52" stroke="#4f6fb5" strokeWidth={52} fill="none" />
      <path d="M170 -60Q164 -106 176 -110Q182 -140 190 -112Q200 -138 206 -108Q220 -100 212 -60Z" fill={SKIN} />
    </g>
    <path d="M-170 330Q-176 60 -66 34L66 34Q176 60 170 330Z" fill="#4f6fb5" />
    <path d="M-170 330Q-176 60 -66 34L-36 34Q-118 100 -112 330Z" fill="#fff" opacity={0.18} stroke="none" />
    <path d="M0 40V330" strokeWidth={4} opacity={0.4} />
    <path d="M-30 50V0H30V50Q0 66 -30 50Z" fill={SKIN} />
    <path d="M-58 -10Q-64 -70 0 -76Q64 -70 58 -10Q40 20 0 22Q-40 20 -58 -10Z" fill={SKIN} />
    <path d="M-82 -38Q-96 -126 0 -138Q96 -126 82 -38Q40 -66 0 -64Q-40 -66 -82 -38Z" fill="#e98a3a" />
    <path d="M-80 -58Q-10 -120 74 -92M-62 -92Q0 -130 66 -118M-30 -66Q30 -96 82 -62" stroke="#b9601f" strokeWidth={5} fill="none" />
    <g transform="translate(-150 96)">
      <path d={`M-56 -60H34V${40 + roll * 520}Q${-12} ${64 + roll * 520} -56 ${40 + roll * 520}Z`} fill="url(#pjPap)" />
      {[...Array(Math.floor(4 + roll * 21))].map((_, i) => (
        <path key={i} d={`M-42 ${-38 + i * 23}h${50 + 22 * rnd(i)}`} stroke="#9aa6bb" strokeWidth={5} />
      ))}
      <path d="M-70 20Q-86 50 -56 60Q-30 62 -34 34Z" fill={SKIN} />
    </g>
  </g>
);

/* ---------- the jelly and its mould ---------- */
const PRO: P2[] = [[1, 0], [1.02, 0.05], [0.99, 0.3], [0.94, 0.37], [0.76, 0.4], [0.74, 0.62], [0.7, 0.67], [0.5, 0.7], [0.47, 0.8], [0.4, 0.88], [0.24, 0.955], [0.07, 0.985], [0, 1.06]];
/** the outline of the palace: half width a, height h, leaning by lean at the top, flattened by p (0 stands, 1 is a puddle) */
const shape = (a: number, h: number, lean = 0, p = 0) => {
  const f = ([x, y]: P2, d: number): P2 => [d * a * x * (1 + p * 1.5 * (1 - y * 0.6)) + lean * y ** 1.5, -h * y * (1 - p * 0.93)];
  const R = PRO.map((q) => f(q, 1)),
    Q = [...PRO].reverse().map((q) => f(q, -1));
  return 'M' + [...R, ...Q].map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
};
export const Cube: React.FC<{x: number; y: number; s?: number; a?: number; pale?: boolean}> = ({x, y, s = 1, a = 0, pale}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#a8680f" strokeWidth={4} strokeLinejoin="round">
    <path d="M-30 -14L22 -26L34 18L-20 30Z" fill={pale ? '#ffe9a0' : '#ffd84d'} />
    <path d="M-30 -14L-14 -32L36 -42L22 -26Z" fill="#fff0ae" />
    <path d="M22 -26L36 -42L46 2L34 18Z" fill="#eda425" />
    <path d="M-18 -8L-10 22M-4 -12L4 20M10 -15L18 15" stroke="#dc9a20" strokeWidth={3} />
  </g>
);
/** a finished jelly: x, y = the middle of its foot; a = half width */
export const Jelly: React.FC<{t: number; x: number; y: number; a?: number; h?: number; wob?: number; cubes?: number; medal?: boolean; tilt?: number}> = ({x, y, a = 120, h = 230, wob = 0, cubes = 5, medal, tilt = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <ellipse cx={8} cy={4} rx={a * 1.25} ry={a * 0.17} fill="#6a4a2a" opacity={0.2} />
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * a * 0.72 + wob * 0.24} ${-h * 0.37}v${-h * 0.09}q${d * a * 0.13} ${-h * 0.12} ${d * a * 0.26} 0v${h * 0.09}Z`} fill="url(#pjJel)" stroke="#b46c10" strokeWidth={4} strokeLinejoin="round" />
    ))}
    <path d={shape(a, h, wob)} fill="url(#pjJel)" stroke="#b46c10" strokeWidth={5} strokeLinejoin="round" opacity={0.97} />
    <g opacity={0.62}>
      {[...Array(cubes)].map((_, i) => {
        const q = [0.16, 0.5, 0.2, 0.76, 0.52, 0.18, 0.3][i],
          w = [-0.6, -0.34, 0.1, 0.02, 0.36, 0.66, -0.15][i];
        return <Cube key={i} x={w * a + wob * q ** 1.5} y={-h * q} s={a / 190} a={i * 47} />;
      })}
    </g>
    <g stroke="#e08d12" strokeWidth={4} opacity={0.55} fill="none" strokeLinecap="round">
      {[-0.62, -0.25, 0.25, 0.62].map((q) => (
        <path key={q} d={`M${q * a} ${-h * 0.05}V${-h * 0.31}`} />
      ))}
      {[-0.4, 0, 0.4].map((q) => (
        <path key={q} d={`M${q * a + wob * 0.27} ${-h * 0.43}L${q * a + wob * 0.48} ${-h * 0.61}`} />
      ))}
    </g>
    <g stroke="#fffbe0" fill="none" strokeLinecap="round" opacity={0.95}>
      <path d={`M${-a * 0.84} ${-h * 0.07}V${-h * 0.28}`} strokeWidth={a * 0.075} />
      <path d={`M${-a * 0.6 + wob * 0.28} ${-h * 0.45}L${-a * 0.58 + wob * 0.45} ${-h * 0.6}`} strokeWidth={a * 0.065} />
      <path d={`M${-a * 0.32 + wob * 0.65} ${-h * 0.76}Q${-a * 0.3 + wob * 0.8} ${-h * 0.87} ${-a * 0.12 + wob * 0.9} ${-h * 0.93}`} strokeWidth={a * 0.055} />
    </g>
    {medal && (
      <g transform={`translate(${wob * 0.35} ${-h * 0.52})`}>
        <path d="M-12 -26L0 0L12 -26" stroke={PINK} strokeWidth={9} fill="none" />
        <circle r={17} cy={12} fill="#fff" stroke={PINK} strokeWidth={5} />
        <Print x={0} y={20} s={24} c={PINK}>
          1
        </Print>
      </g>
    )}
  </g>
);
/** the same shape that never set: p = 0 holds the shape of the mould for a blink, 1 = a puddle */
export const Slump: React.FC<{t: number; x: number; y: number; a?: number; h?: number; p: number; flat?: number; r?: number}> = ({t, x, y, a = 120, h = 230, p, flat = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r * p}) scale(1 ${flat})`}>
    <path d={shape(a, h, sn(t, 0.3) * 14 * (1 - p), p)} fill="url(#pjJel)" stroke="#b46c10" strokeWidth={5} strokeLinejoin="round" />
    {p > 0.5 && <ellipse cx={0} cy={2} rx={a * (1 + p * 1.7)} ry={a * 0.33 * p} fill="url(#pjJel)" stroke="#b46c10" strokeWidth={5} />}
    <path d={`M${-a * 0.7 * (1 + p * 1.2)} ${-6 - h * 0.12 * (1 - p)}q${a * 0.3} ${-10 - 20 * (1 - p)} ${a * 0.8} -4`} stroke="#fffbe0" strokeWidth={9} fill="none" strokeLinecap="round" />
    {p > 0 && p < 1 && [...Array(9)].map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * a * 5 * p} cy={-h * (0.3 + 0.9 * rnd(i * 3)) * Math.sin(p * Math.PI) - 8} r={5 + 9 * rnd(i * 7)} fill="#ffcf4d" stroke="#b46c10" strokeWidth={3} />)}
  </g>
);
/** the silver mould; x, y = the middle of its rim */
export const Mould: React.FC<{x: number; y: number; a?: number; h?: number; r?: number}> = ({x, y, a = 126, h = 240, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} stroke="#5a6b80" strokeWidth={5} strokeLinejoin="round">
    <circle cx={0} cy={-h * 1.12} r={a * 0.1} fill="url(#pjSil)" />
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * a * 0.72} ${-h * 0.37}v${-h * 0.09}q${d * a * 0.13} ${-h * 0.12} ${d * a * 0.26} 0v${h * 0.09}Z`} fill="url(#pjSil)" />
    ))}
    <path d={shape(a, h)} fill="url(#pjSil)" />
    <g stroke="#8b9cb0" strokeWidth={4} fill="none">
      <path d={`M${-a * 0.62} ${-h * 0.05}V${-h * 0.32}M${-a * 0.25} ${-h * 0.05}V${-h * 0.34}M${a * 0.25} ${-h * 0.05}V${-h * 0.34}M${a * 0.62} ${-h * 0.05}V${-h * 0.32}M${-a * 0.4} ${-h * 0.43}V${-h * 0.61}M0 ${-h * 0.43}V${-h * 0.62}M${a * 0.4} ${-h * 0.43}V${-h * 0.61}`} />
    </g>
    <rect x={-a * 1.13} y={-9} width={a * 2.26} height={17} rx={8} fill="url(#pjSil)" />
    <path d={`M${-a * 0.8} ${-h * 0.09}V${-h * 0.28}`} stroke="#fff" strokeWidth={a * 0.08} strokeLinecap="round" />
  </g>
);
export const Dish: React.FC<{x: number; y: number; a?: number}> = ({x, y, a = 170}) => (
  <g stroke="#7c8ea3" strokeWidth={4}>
    <ellipse cx={x + 6} cy={y + 15} rx={a * 1.02} ry={a * 0.15} fill="#6a5a6a" opacity={0.18} stroke="none" />
    <ellipse cx={x} cy={y + 5} rx={a} ry={a * 0.15} fill="#fdfeff" />
    <ellipse cx={x} cy={y} rx={a * 0.8} ry={a * 0.1} fill="#e8f1f8" stroke="none" />
  </g>
);
/** a glass of jelly mix. A set jelly shakes; a liquid (soup) slops */
export const Glass: React.FC<{t: number; x: number; y: number; s?: number; soup?: boolean; wob?: number; cubes?: number; tag?: string; fill?: number}> = ({t, x, y, s = 1, soup, wob = 0, cubes = 0, tag, fill = 1}) => {
  const top = -190 * fill,
    q = soup ? sn(t, 1.7) * 7 + wob * 34 : wob * 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={6} cy={3} rx={92} ry={15} fill="#476" opacity={0.18} />
      {fill > 0.02 && (
        <path d={soup ? `M-62 -8L${-62 - 14 * fill} ${top + q}Q0 ${top - q * 0.2 + 10 * Math.abs(wob)} ${62 + 14 * fill} ${top - q}L62 -8Q0 8 -62 -8Z` : `M-62 -8L${-62 - 14 * fill} ${top + q}Q0 ${top - 16 - Math.abs(q)} ${62 + 14 * fill} ${top - q}L62 -8Q0 8 -62 -8Z`} fill="url(#pjJel)" stroke="#c4801a" strokeWidth={4} />
      )}
      <g opacity={0.85}>
        {[...Array(cubes)].map((_, i) => (
          <Cube key={i} x={-34 + i * 33 + (soup ? sn(t, 2.2, i * 0.3) * 6 : 0)} y={-50 - (i % 2) * 62 + (soup ? sn(t, 1.9, i * 0.4) * 9 : 0)} s={0.62} a={i * 50} />
        ))}
      </g>
      <path d="M-86 -262L-64 -6Q0 14 64 -6L86 -262" fill="url(#pjGla)" stroke="#6d8aa0" strokeWidth={6} />
      <ellipse cx={0} cy={-262} rx={86} ry={13} fill="#ffffff" fillOpacity={0.35} stroke="#6d8aa0" strokeWidth={5} />
      <path d="M-66 -232L-52 -44" stroke="#fff" strokeWidth={11} opacity={0.85} />
      {tag && (
        <g transform={`translate(66 -226) rotate(${10 + sn(t, 2.3) * 3})`}>
          <path d="M0 0L22 18" stroke={INK} strokeWidth={4} />
          <path d="M20 4L44 -14H142V54H44L20 34Z" fill="#fff" stroke={INK} strokeWidth={5} />
          <circle cx={42} cy={20} r={6} fill={INK} />
          <Print x={92} y={33} s={38} c="#d23b50">
            {tag}
          </Print>
        </g>
      )}
    </g>
  );
};

/* ---------- the guest nobody should have invited, and other fruit ---------- */
export const PartyHat: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-34 0Q0 14 34 0L0 -88Z" fill="#6fb8e6" />
    <path d="M-27 -18Q0 -6 27 -18L20 -36Q0 -26 -20 -36ZM-13 -54Q0 -47 13 -54L7 -70Q0 -66 -7 -70Z" fill={PINK} stroke="none" />
    <circle cx={0} cy={-90} r={13} fill="#fff" />
  </g>
);
export const Pineapple: React.FC<{t: number; x: number; y: number; s?: number; hat?: boolean; a?: number; seed?: number}> = ({t, x, y, s = 1, hat = true, a = 0, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a + sn(t, 3.1, seed) * 0.8})`} strokeLinejoin="round">
    <ellipse cx={8} cy={0} rx={82} ry={14} fill="#6a4a2a" opacity={0.2} />
    <g stroke="#2f5b34" strokeWidth={4}>
      {[-64, 64, -44, 44, -23, 23, 0].map((g, i) => (
        <path key={i} d={`M-15 0Q-22 ${-62 - i * 5} ${sn(t, 3.4, i * 0.1) * 3} ${-98 - i * 9}Q22 ${-62 - i * 5} 15 0Z`} fill={['#4f9a52', '#4f9a52', '#66b45c', '#66b45c', '#83c96a', '#83c96a', '#9ad877'][i]} transform={`translate(0 -205) rotate(${g})`} />
      ))}
    </g>
    <path d="M-76 -96Q-78 -212 0 -214Q78 -212 76 -96Q74 2 0 4Q-74 2 -76 -96Z" fill="url(#pjFru)" stroke="#9a5a10" strokeWidth={5} />
    <g stroke="#b9700f" strokeWidth={4} fill="none" opacity={0.85}>
      <path d="M-60 -186Q0 -140 73 -112M60 -186Q0 -140 -73 -112M-75 -148Q0 -96 70 -60M75 -148Q0 -96 -70 -60M-76 -104Q-8 -54 52 -20M76 -104Q8 -54 -52 -20M-70 -58Q-30 -28 12 1M70 -58Q30 -28 -12 1M-30 -204Q20 -178 70 -156M30 -204Q-20 -178 -70 -156" />
    </g>
    <path d="M-56 -78Q-60 -168 -22 -192" stroke="#fff3b8" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.9} />
    {hat && <PartyHat x={6} y={-296} s={0.95} a={9} />}
  </g>
);
export const Fruit: React.FC<{x: number; y: number; s?: number; kind: 'orange' | 'berry'; a?: number}> = ({x, y, s = 1, kind, a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={4} cy={2} rx={50} ry={9} fill="#6a4a2a" opacity={0.2} stroke="none" />
    {kind === 'orange' ? (
      <g>
        <circle cy={-48} r={50} fill="#ff9a2e" />
        <path d="M-30 -66Q-22 -86 -2 -88" stroke="#ffe0ad" strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M0 -96Q20 -122 46 -110Q32 -90 0 -96Z" fill="#6dbb5b" />
      </g>
    ) : (
      <g>
        <path d="M0 0Q-54 -34 -44 -76Q-24 -98 0 -84Q24 -98 44 -76Q54 -34 0 0Z" fill="#ee4058" />
        <path d="M-34 -84Q-18 -80 -12 -66Q0 -80 12 -66Q18 -80 34 -84Q14 -108 0 -100Q-14 -108 -34 -84Z" fill="#6dbb5b" />
        {[[-22, -52], [0, -46], [22, -52], [-11, -28], [11, -28]].map(([p, q], i) => (
          <ellipse key={i} cx={p} cy={q} rx={3} ry={5} fill="#ffe08a" stroke="none" />
        ))}
      </g>
    )}
  </g>
);

/* ---------- things in the kitchen ---------- */
/** the coral handbag: open 0..1; its clasp is a mouth of sorts */
export const Bag: React.FC<{t: number; x: number; y: number; s?: number; open?: number; full?: number; a?: number}> = ({t, x, y, s = 1, open = 0, full = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={6} cy={2} rx={112} ry={14} fill="#6a4a5a" opacity={0.2} stroke="none" />
    <path d={`M-56 -128Q-60 ${-232 + sn(t, 2.9) * 3} 0 -234Q60 -232 56 -128`} fill="none" stroke={INK} strokeWidth={20} />
    <path d={`M-56 -128Q-60 ${-232 + sn(t, 2.9) * 3} 0 -234Q60 -232 56 -128`} fill="none" stroke="#f7b23c" strokeWidth={11} />
    {open > 0.02 && <ellipse cx={0} cy={-128} rx={88} ry={30 * open} fill="#8a3148" />}
    <path d={`M-88 -128Q0 ${-128 + 26 * open} 88 -128L104 -18Q104 0 86 0H-86Q-104 0 -104 -18Z`} fill="url(#pjCor)" />
    <path d={`M-88 -128Q0 ${-128 + 26 * open} 88 -128L93 ${-94}Q0 ${-68 + 26 * open} -93 -94Z`} fill="#ffb9a8" />
    <path d="M-78 -76L-88 -22" stroke="#ffd3c6" strokeWidth={9} />
    <g transform={`translate(0 ${-84 + 14 * open})`}>
      <circle r={17} fill="#f7c64a" />
      <path d={`M-9 ${open > 0.4 ? 2 : 0}q9 ${open > 0.4 ? 12 : -3} 18 0`} strokeWidth={4} fill="none" />
      <circle cx={-6} cy={-6} r={2.4} fill={INK} stroke="none" />
      <circle cx={6} cy={-6} r={2.4} fill={INK} stroke="none" />
    </g>
    {full > 0 && <path d={`M-70 -130q18 30 34 4q14 40 32 2q20 26 34 -4q12 24 36 -2`} stroke="#f0a321" strokeWidth={14} fill="none" opacity={full} />}
  </g>
);
export const Tin: React.FC<{x: number; y: number; s?: number; open?: number; dusty?: number; a?: number}> = ({x, y, s = 1, open = 0, dusty = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={5} cy={2} rx={74} ry={13} fill="#6a4a5a" opacity={0.2} stroke="none" />
    <path d="M-66 -150V-8Q0 16 66 -8V-150Z" fill="url(#pjSil)" />
    <path d="M-66 -128V-26Q0 -4 66 -26V-128Q0 -106 -66 -128Z" fill="#7cc0e8" />
    <g transform="translate(0 -68) scale(.32)">
      <g stroke="#2f5b34" strokeWidth={6} fill="#66b45c">
        {[-40, 40, 0].map((g) => (
          <path key={g} d="M-16 0Q-20 -50 0 -84Q20 -50 16 0Z" transform={`translate(0 -78) rotate(${g})`} />
        ))}
      </g>
      <ellipse cy={-4} rx={72} ry={84} fill="url(#pjFru)" stroke="#9a5a10" strokeWidth={8} />
      <path d="M-58 -44L46 58M-20 -82L70 12M58 -44L-46 58M20 -82L-70 12" stroke="#b9700f" strokeWidth={7} />
    </g>
    <ellipse cx={0} cy={-150} rx={66} ry={15} fill={open ? '#ffd45a' : '#e9f0f6'} />
    {open > 0 && <ellipse cx={0} cy={-150} rx={66} ry={15} fill="#e9f0f6" transform={`translate(${open * 58} ${-open * 34}) rotate(${open * 68} 0 -150)`} />}
    <path d="M-50 -138V-20" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.75} />
    {dusty > 0 && <path d="M-60 -150Q-40 -170 -10 -164Q24 -176 60 -152Q20 -138 -60 -150Z" fill="#d9d2cb" stroke="none" opacity={dusty} />}
  </g>
);
export const Packet: React.FC<{t: number; x: number; y: number; s?: number; name: string; c: string; a?: number; back?: boolean}> = ({x, y, s = 1, name, c, a = 0, back: rear}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={5} cy={2} rx={86} ry={12} fill="#6a4a5a" opacity={0.2} stroke="none" />
    <path d="M-78 0L-82 -214L-70 -226L-58 -214L-46 -226L-34 -214L-22 -226L-10 -214L2 -226L14 -214L26 -226L38 -214L50 -226L62 -214L74 -226L82 -214L78 0Z" fill="url(#pjPap)" />
    <path d="M-80 -168H80L79 -58H-79Z" fill={c} />
    {rear ? (
      [0, 1, 2, 3].map((i) => <path key={i} d={`M-60 ${-148 + i * 24}h${118 - 34 * (i % 2)}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />)
    ) : (
      <Print x={6} y={-100} s={name.length > 5 ? 29 : 39} c="#fff">
        {name}
      </Print>
    )}
    <path d="M-66 -200V-14" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
  </g>
);
export const Book: React.FC<{t: number; x: number; y: number; s?: number; a?: number} & K> = ({x, y, s = 1, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-456} y={-306} width={912} height={620} rx={26} fill="#b9446a" stroke={INK} strokeWidth={8} />
    <rect x={-432} y={-300} width={864} height={594} rx={16} fill="#fffaf0" stroke={INK} strokeWidth={5} />
    {[...Array(9)].map((_, i) => (
      <path key={i} d={`M-400 ${-196 + i * 56}H400`} stroke="#d5e3f0" strokeWidth={4} />
    ))}
    {[...Array(11)].map((_, i) => (
      <path key={i} d={`M${-390 + i * 78} -286v-36`} stroke="#7a8ba0" strokeWidth={12} strokeLinecap="round" />
    ))}
    {children}
  </g>
);
/** the little notebook in Kabir's hand (use inside Actor list) */
export const Pad: React.FC<{t: number; wet?: number}> = ({t, wet = 0}) => (
  <g strokeLinejoin="round" stroke={INK} strokeWidth={5}>
    <g transform="translate(236 442) rotate(-10)">
      <rect x={-62} y={-58} width={124} height={92} rx={8} fill="#b9446a" />
      <rect x={-54} y={-66} width={108} height={90} rx={5} fill="#fffaf0" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M-40 ${-44 + i * 22}h${70 - i * 14 + sn(t, 0.7, i) * 6}`} stroke={wet ? '#7fb6dc' : '#6d7f96'} strokeWidth={5} strokeLinecap="round" />
      ))}
    </g>
  </g>
);
export const Pencil: React.FC<{t: number; busy?: number}> = ({t, busy = 1}) => (
  <g transform={`translate(38 372) rotate(${-38 + sn(t, 0.36) * 5 * busy})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <rect x={-8} y={-86} width={16} height={150} rx={3} fill="#f7c23c" />
    <path d="M-8 64L0 88L8 64Z" fill="#f2d9b8" />
  </g>
);
export const SpoonProp: React.FC<{a?: number}> = ({a = 0}) => (
  <g transform={`translate(74 226) rotate(${a})`} stroke="#5a6b80" strokeWidth={5}>
    <rect x={-6} y={-92} width={12} height={176} rx={6} fill="url(#pjSil)" />
    <ellipse cx={0} cy={-120} rx={27} ry={40} fill="url(#pjSil)" />
    <path d="M-12 -138Q-14 -112 -4 -98" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);
/** h = hours, m = minutes; both may run on */
export const Clock: React.FC<{x: number; y: number; r?: number; h: number; m?: number; c?: string}> = ({x, y, r = 80, h, m = 0, c = '#fff'}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`} strokeLinecap="round">
    <circle r={112} fill={PINK} stroke={INK} strokeWidth={7} />
    <circle r={94} fill={c} stroke={INK} strokeWidth={5} />
    {[...Array(12)].map((_, i) => (
      <path key={i} d={`M0 -${i % 3 ? 82 : 76}V-86`} stroke={INK} strokeWidth={i % 3 ? 5 : 9} transform={`rotate(${i * 30})`} />
    ))}
    <path d="M0 8V-46" stroke={INK} strokeWidth={13} transform={`rotate(${(h + m / 60) * 30})`} />
    <path d="M0 12V-72" stroke={PINK} strokeWidth={8} transform={`rotate(${m * 6})`} />
    <circle r={9} fill={INK} />
  </g>
);
export const Cake: React.FC<{t: number; x: number; y: number; s?: number; lit?: number}> = ({t, x, y, s = 1, lit = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={190} ry={24} fill="#fdfeff" stroke="#7c8ea3" />
    {[[158, 104, 0], [116, 84, -96]].map(([w, h, y0], j) => (
      <g key={j} transform={`translate(0 ${y0})`}>
        <path d={`M${-w} -8V${-h}H${w}V-8Q0 22 ${-w} -8Z`} fill={j ? '#ffd3dd' : '#fff2f5'} />
        <path d={`M${-w} ${-h}Q${-w + 14} ${-h + 38} ${-w + 30} ${-h + 12}${[...Array(Math.round((2 * w - 30) / 32))].map(() => 'q16 30 32 0').join('')}L${w} ${-h}Q0 ${-h - 26} ${-w} ${-h}Z`} fill={j ? '#f58ba8' : '#ffc4d2'} strokeWidth={4} />
      </g>
    ))}
    {[...Array(46)].map((_, i) => {
      const lo = i < 26,
        x0 = lo ? -146 + (i % 13) * 24.3 : -100 + ((i - 26) % 10) * 22.2,
        up = lo ? (Math.abs(x0) < 118 ? 1e3 : -104) : -184 - Math.floor((i - 26) / 10) * 12;
      if (up > 0) return null;
      const f = lit * (1 + 0.16 * sn(t, 0.31, rnd(i)));
      return (
        <g key={i} transform={`translate(${x0} ${up})`} strokeWidth={2.5}>
          <rect x={-4} y={-46} width={8} height={48} rx={2} fill={['#7fc3ea', '#ffd45a', '#c49be8'][i % 3]} />
          {f > 0.05 && <path d={`M0 ${-50 - 28 * f}Q${11 * f} ${-58} 0 -48Q${-11 * f} -58 0 ${-50 - 28 * f}Z`} fill="#ffb52e" stroke="none" />}
          {f > 0.05 && <path d={`M0 ${-50 - 15 * f}Q${5 * f} ${-54} 0 -48Q${-5 * f} -54 0 ${-50 - 15 * f}Z`} fill="#fff6c8" stroke="none" />}
        </g>
      );
    })}
  </g>
);
export const Umbrella: React.FC<{x: number; y: number; s?: number; open?: number; a?: number}> = ({x, y, s = 1, open = 1, a = 0}) => {
  const w = 40 + 210 * open,
    h = 170 - 60 * open;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 -300V0Q0 26 -22 22" fill="none" stroke={INK} strokeWidth={14} />
      <path d="M0 -300V0Q0 26 -22 22" fill="none" stroke="#f7c23c" strokeWidth={6} />
      <path d={`M${-w} ${-300 + h}Q${-w * 0.9} -318 0 -324Q${w * 0.9} -318 ${w} ${-300 + h}Q${w * 0.83} ${-316 + h} ${w * 0.66} ${-300 + h}Q${w * 0.33} ${-320 + h} 0 ${-300 + h}Q${-w * 0.33} ${-320 + h} ${-w * 0.66} ${-300 + h}Q${-w * 0.83} ${-316 + h} ${-w} ${-300 + h}Z`} fill="#6fb8e6" />
      <path d={`M0 -324Q${-w * 0.6} -300 ${-w * 0.66} ${-300 + h}Q${-w * 0.33} ${-320 + h} 0 ${-300 + h}ZM0 -324Q${w * 0.62} -300 ${w * 0.66} ${-300 + h}Q${w * 0.83} ${-316 + h} ${w} ${-300 + h}Q${w * 0.9} -318 0 -324Z`} fill="#fff" fillOpacity={0.72} stroke="none" />
    </g>
  );
};
export const Thermo: React.FC<{x: number; y: number; s?: number; p: number; txt?: string}> = ({x, y, s = 1, p, txt}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
    <path d="M-24 -300A24 24 0 0 1 24 -300V-44A44 44 0 1 1 -24 -44Z" fill="#fff" />
    <circle cy={-10} r={29} fill={p < 0.5 ? mixc('#5aa9e0', '#f5ab35', p * 2) : mixc('#f5ab35', '#ef4a45', p * 2 - 1)} stroke="none" />
    <rect x={-10} y={-40 - 250 * p} width={20} height={36 + 250 * p} rx={10} fill={p < 0.5 ? mixc('#5aa9e0', '#f5ab35', p * 2) : mixc('#f5ab35', '#ef4a45', p * 2 - 1)} stroke="none" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M24 ${-70 - i * 54}h15`} strokeWidth={5} />
    ))}
    {txt && (
      <g transform={`translate(56 ${-40 - 250 * p})`}>
        <path d="M0 0L26 -30H166V30H26Z" fill="#fff" strokeWidth={5} strokeLinejoin="round" />
        <Print x={97} y={16} s={44}>
          {txt}
        </Print>
      </g>
    )}
  </g>
);
export const Wet: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={2} rx={64} ry={9} fill="#6a4a5a" opacity={0.2} stroke="none" />
    <path d="M-54 0L-30 -138H30L54 0Z" fill="#ffd23a" />
    <path d="M0 -112C14 -86 22 -74 22 -58A22 22 0 0 1 -22 -58C-22 -74 -14 -86 0 -112Z" fill="#6fbde8" strokeWidth={4} />
  </g>
);
export const Thought: React.FC<{t: number; x: number; y: number; w?: number; h?: number; p: number; id: string; from?: P2; plain?: boolean} & K> = ({t, x, y, w = 420, h = 270, p, id, from = [-300, 330], plain, children}) => {
  if (p <= 0.01) return null;
  const n = 11,
    d =
      'M' +
      [...Array(n)]
        .map((_, i) => {
          const a = (i / n) * Math.PI * 2,
            b = ((i + 1) / n) * Math.PI * 2,
            m = (a + b) / 2,
            k = 1.22 + 0.02 * sn(t, 3, i * 0.13);
          return `${i ? '' : `${Math.cos(a) * w} ${Math.sin(a) * h}`}Q${Math.cos(m) * w * k} ${Math.sin(m) * h * k} ${Math.cos(b) * w} ${Math.sin(b) * h}`;
        })
        .join('') +
      'Z';
  return (
    <g transform={`translate(${x} ${y})`}>
      {!plain && [0.3, 0.52, 0.74].map((q, i) => <circle key={i} cx={mix(from[0], from[0] * 0.35, q * 0.9) * 1} cy={mix(from[1], from[1] * 0.55, q)} r={(10 + i * 9) * cl(p * 3 - i * 0.5)} fill="#fff" stroke={INK} strokeWidth={5} />)}
      <g transform={`scale(${p})`}>
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
        <path d={d} fill="#fff" stroke={INK} strokeWidth={16} />
        <g clipPath={`url(#${id})`}>{children}</g>
        <path d={d} fill="none" stroke="#fff" strokeWidth={14} />
      </g>
    </g>
  );
};

/* ---------- the molecules ---------- */
/** The enzyme: ONE strip of 79 beads. Two loops are the handles, the two ends are the blades.
 *  Six beads that lie far apart on the strip (teal) meet when it is folded: that is the active site.
 *  Every link keeps its length, so the open ribbon and the scissors are always the same strip. */
const D = 16,
  LOOP = 25,
  BLADE = 14,
  HALF = LOOP + BLADE,
  DEL = (28 * Math.PI) / 180;
const rad = (d: number) => (d * Math.PI) / 180;
const folded = (() => {
  // headings of the links of one half, seen from the middle of the strip, for a blade that points straight up (-90 degrees)
  const turn = Math.PI + 2 * DEL,
    out: number[] = [];
  for (let i = 0; i < HALF; i++) out.push(i < 6 ? 0 : i < 19 ? ((i - 5.5) / 13) * turn : turn);
  return out.map((x) => x - turn - Math.PI / 2);
})();
/** wide = degrees between the blades; u = how far it is unfolded, 0 to 1; flat = straight instead of loosely waving; five folds open one after the other */
export const strip = (t: number, wide: number, u = 0, flat = 0, seed = 0): [P2[], P2[]] =>
  [1, -1].map((side) => {
    let x = 0,
      y = 0;
    const pts: P2[] = [[0, 0]];
    for (let i = 0; i < HALF; i++) {
      const fold = Math.min(4, Math.floor(((HALF - 1 - i) / HALF) * 2.5) * 2 + (side > 0 ? 0 : 1)), // the ends open first
        p = eio(cl(u * 2.1 - fold * 0.275)),
        shut = -Math.PI / 2 + side * ((folded[i] + Math.PI / 2) * -1) + side * rad(wide / 2),
        loose = (side > 0 ? 0 : -Math.PI) + (1 - flat) * (0.62 * Math.sin(i * 0.33 * side + t * 1.5 + seed) + 0.2 * Math.sin(i * 0.12 + t * 0.8 + seed)),
        g = mix(shut, loose, p);
      x += Math.cos(g) * D;
      y += Math.sin(g) * D;
      pts.push([x, y]);
    }
    return pts;
  }) as [P2[], P2[]];
const wide = (i: number) => (i <= LOOP ? 21 : mix(27, 9, ((i - LOOP) / BLADE) ** 1.6));
export const poly = (p: P2[]) => 'M' + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
export const Enzyme: React.FC<{t: number; x: number; y: number; s?: number; r?: number; open?: number; u?: number; flat?: number; glow?: number; seed?: number; o?: number}> = ({t, x, y, s = 1, r = 0, open = 46, u = 0, flat = 0, glow = 0.6, seed = 0, o = 1}) => {
  const H = strip(t, open, u, flat, seed),
    site = cl(1 - u * 3.2),
    seg = (p: P2[], add: number, c: string, dx = 0, dy = 0) => p.slice(1).map((q, i) => <path key={i} d={`M${p[i][0] + dx} ${p[i][1] + dy}L${q[0] + dx} ${q[1] + dy}`} stroke={c} strokeWidth={Math.max(2, wide(i + 1) + add)} />);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={o}>
      {site > 0 && glow > 0 && <Glow x={0} y={-52} r={92} c="#5ff5e0" o={site * glow} />}
      {H.map((p, k) => (
        <g key={k}>
          {seg(p, 11, '#3a2270')}
          {seg(p, 0, VIOLET)}
          <path d={poly(p.map(([a, b]) => [a - 3.5, b - 4]))} stroke="#b89cf2" strokeWidth={5} opacity={0.9} />
          {p.slice(1).map(([a, b], i) => {
            const teal = i >= LOOP + 1 && i <= LOOP + 3;
            return <circle key={i} cx={a} cy={b} r={teal ? 8.5 : Math.min(5.4, wide(i + 1) * 0.3)} fill={teal ? TEAL : '#e6dcff'} stroke={teal ? '#0b6f68' : 'none'} strokeWidth={2.5} />;
          })}
        </g>
      ))}
      <circle r={9} fill="#e6dcff" stroke="#3a2270" strokeWidth={5} />
    </g>
  );
};
/** the same scissors, small and quick to draw, for a crowd */
export const Mini: React.FC<{t: number; x: number; y: number; s?: number; r?: number; open?: number; o?: number}> = ({t, x, y, s = 0.3, r = 0, open = 40, o = 1}) => {
  const [a, b] = strip(t, open).map((p) => poly(p.filter((_, i) => i % 2 === 0 || i > LOOP)));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={o}>
      {[a, b].map((d, i) => (
        <g key={i}>
          <path d={d} stroke="#3a2270" strokeWidth={36} />
          <path d={d} stroke={VIOLET} strokeWidth={23} />
          <path d={d} stroke="#cdb8fb" strokeWidth={6} strokeDasharray="1 15" />
        </g>
      ))}
      <circle cy={-46} r={12} fill={TEAL} stroke="#0b6f68" strokeWidth={4} />
    </g>
  );
};
/** a gelatin thread: smooth, coral, beaded, a protein like the enzyme's own strip. d = an SVG path */
export const Thread: React.FC<{d: string; w?: number; o?: number}> = ({d, w = 20, o = 1}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
    <path d={d} stroke="#8f3a35" strokeWidth={w + 9} />
    <path d={d} stroke={CORAL} strokeWidth={w} />
    <path d={d} stroke="#ffc9ba" strokeWidth={w * 0.46} strokeDasharray={`0.1 ${w * 0.92}`} />
  </g>
);
/** a wavy line between two points, moving slowly */
export const wpts = (t: number, x0: number, y0: number, x1: number, y1: number, amp = 18, k = 3, seed = 0, n = 26) => {
  const L = Math.hypot(x1 - x0, y1 - y0) || 1,
    nx = -(y1 - y0) / L,
    ny = (x1 - x0) / L,
    p: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const q = i / n,
      a = amp * Math.sin(q * k * Math.PI * 2 + seed * 5 + t * 0.9) * (0.4 + 0.6 * Math.sin(q * Math.PI));
    p.push([mix(x0, x1, q) + nx * a, mix(y0, y1, q) + ny * a]);
  }
  return p;
};
export const wave = (...a: Parameters<typeof wpts>) => poly(wpts(...a));
/** an agar thread: a chain of six-sided sugar rings. It is never cut */
export const Agar: React.FC<{t: number; x0: number; y0: number; x1: number; y1: number; r?: number; amp?: number; seed?: number; o?: number}> = ({t, x0, y0, x1, y1, r = 34, amp = 16, seed = 0, o = 1}) => {
  const len = Math.hypot(x1 - x0, y1 - y0),
    n = Math.max(2, Math.round(len / (r * 2.25))),
    g = Math.atan2(y1 - y0, x1 - x0),
    hex = [...Array(6)].map((_, i) => `${(Math.cos((i * Math.PI) / 3) * r).toFixed(1)},${(Math.sin((i * Math.PI) / 3) * r).toFixed(1)}`).join(' '),
    at = (i: number): P2 => {
      const q = i / (n - 1),
        a = amp * Math.sin(q * 5 + seed * 4 + t * 0.9);
      return [mix(x0, x1, q) - Math.sin(g) * a, mix(y0, y1, q) + Math.cos(g) * a];
    };
  return (
    <g opacity={o} strokeLinejoin="round">
      <path d={poly([...Array(n)].map((_, i) => at(i)))} stroke="#8d2a52" strokeWidth={r * 0.42} fill="none" />
      <path d={poly([...Array(n)].map((_, i) => at(i)))} stroke="#ff9dbd" strokeWidth={r * 0.2} fill="none" />
      {[...Array(n)].map((_, i) => {
        const [x, y] = at(i);
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${(g * 180) / Math.PI + sn(t, 3.4, i * 0.17) * 5})`}>
            <polygon points={hex} fill={i % 2 ? '#ff8fb4' : '#ffb1cb'} stroke="#8d2a52" strokeWidth={r * 0.16} />
            <polygon points={hex} fill="#fff" opacity={0.45} transform="scale(.5)" />
          </g>
        );
      })}
    </g>
  );
};
/** a water drop with a face */
export const Drop1: React.FC<{t: number; x: number; y: number; r?: number; mood?: 'calm' | 'happy' | 'shock' | 'lost' | 'stern'; lx?: number; ly?: number; seed?: number; bag?: boolean; walk?: number; point?: number; a?: number}> = ({t, x, y, r = 46, mood = 'calm', lx = 0, ly = 0, seed = 0, bag, walk = 0, point = 0, a = 0}) => {
  const hop = walk ? Math.abs(Math.sin((t * 1.9 + seed) * Math.PI)) * 14 * walk : sn(t, 2.6, seed) * 4,
    leg = walk ? Math.sin((t * 1.9 + seed) * Math.PI * 2) : 0;
  return (
    <g transform={`translate(${x} ${y - hop}) rotate(${a + sn(t, 2.9, seed) * 4}) scale(${r / 46})`} stroke="#28648c" strokeLinejoin="round" strokeLinecap="round">
      {walk > 0 && <path d={`M-12 40l${-4 + leg * 9} 24M12 40l${4 - leg * 9} 24`} strokeWidth={7} />}
      {point !== 0 && <path d={`M${point * 36} 6L${point * 78} -8M${point * 78} -8l${-point * 12} -9M${point * 78} -8l${-point * 10} 10`} strokeWidth={7} fill="none" />}
      <path d="M0 -70C20 -32 46 -18 46 8A46 42 0 0 1 -46 8C-46 -18 -20 -32 0 -70Z" fill="url(#pjDrop)" strokeWidth={5} />
      <path d="M-27 -8Q-30 14 -16 28" stroke="#fff" strokeWidth={7} fill="none" opacity={0.9} />
      <Eye x={-13} y={0} r={9} ry={mood === 'shock' ? 14 : 11.5} lx={lx / 9} ly={ly / 11} p={mood === 'shock' ? 0.42 : 0.6} skin="#a5d9f2" lid={mood === 'stern' ? 0.36 : 0} closed={mood === 'happy' ? 1 : blink(t, seed)} happy={mood === 'happy'} line="#1d3f5c" pc="#1d3f5c" w="#fff" />
      <Eye x={15} y={0} r={9} ry={mood === 'shock' ? 14 : 11.5} lx={lx / 9} ly={ly / 11} p={mood === 'shock' ? 0.42 : 0.6} skin="#a5d9f2" lid={mood === 'stern' ? 0.36 : 0} closed={mood === 'happy' ? 1 : blink(t, seed)} happy={mood === 'happy'} line="#1d3f5c" pc="#1d3f5c" w="#fff" />
      {mood === 'shock' ? <ellipse cx={1} cy={24} rx={5} ry={7} fill="#1d3f5c" stroke="none" /> : <path d={mood === 'lost' ? 'M-8 26q5 -7 10 0t9 -1' : mood === 'stern' ? 'M-8 25H10' : 'M-8 21q9 10 18 0'} stroke="#1d3f5c" strokeWidth={4} fill="none" />}
      {bag && (
        <g transform={`translate(52 ${26 + leg * 3})`} stroke="#5a2f22" strokeWidth={4}>
          <path d="M-9 -4V-14H9V-4" fill="none" />
          <rect x={-20} y={-4} width={40} height={30} rx={5} fill="#c9824a" />
          <path d="M-10 -4V26M10 -4V26" />
        </g>
      )}
    </g>
  );
};
/** small print: not to scale */
export const Note: React.FC<{t: number; a: number; b?: number; x?: number; y?: number; children: string}> = ({t, a, b = 1e9, x = 1560, y = 1010, children}) => {
  const p = pr(t, a, a + 0.4, eo) * (1 - pr(t, b - 0.3, b));
  if (p <= 0) return null;
  const w = children.length * 17.5 + 44;
  return (
    <g opacity={p}>
      <rect x={x - w / 2} y={y - 25} width={w} height={48} rx={24} fill="#fff" opacity={0.86} />
      <Print x={x} y={y + 9} s={27}>
        {children}
      </Print>
    </g>
  );
};

/** the outline of the scissors, to compare them with themselves */
export const Ghost: React.FC<{t: number; x: number; y: number; s?: number; r?: number; open?: number; o?: number; c?: string}> = ({t, x, y, s = 1, r = 0, open = 40, o = 1, c = '#fff'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill="none" stroke={c} strokeWidth={7} strokeDasharray="20 13" strokeLinecap="round" opacity={o}>
    {strip(t, open).map((p, i) => {
      const off = (d: number) => p.map(([x0, y0], j) => { const a = p[Math.max(0, j - 1)], b = p[Math.min(p.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [x0 - ((b[1] - a[1]) / l) * d, y0 + ((b[0] - a[0]) / l) * d] as P2; });
      return <path key={i} d={poly(off(21)) + poly(off(-21))} />;
    })}
  </g>
);
export const Flake: React.FC<{x: number; y: number; r: number; a?: number; o?: number}> = ({x, y, r, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 30})`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={o}>
    {[0, 60, 120].map((g) => (
      <path key={g} d="M0 -30V30M-9 -24L0 -15L9 -24M-9 24L0 15L9 24" fill="none" transform={`rotate(${g})`} />
    ))}
  </g>
);

/* ---------- places with a front edge: people stand behind the table ---------- */
export type Edge = 'kitchen' | 'party' | 'terrace';
const EDGE: Record<Edge, string> = {
  kitchen: 'M-300 -900H2300V962H-300Z',
  party: 'M-300 -900H2300V893H-300Z',
  terrace: 'M-300 -900H2300V810L1750 808L1440 793L0 948L-300 980Z',
};
/** behind = people and things behind the table; children = things on it and in front of it. All in the painting's own positions */
export const Room: React.FC<{t: number; id: Edge; v: View; k: string; behind?: any} & K> = ({id, v, k, behind, children}) => (
  <Place id={id} v={v} d={1}>
    <clipPath id={'rm' + k}>
      <path d={EDGE[id]} />
    </clipPath>
    <g clipPath={`url(#rm${k})`}>{behind}</g>
    {children}
  </Place>
);
/** several shots in one scene: each new one opens from a point. at = when it starts */
export const Shots: React.FC<{t: number; k: string; list: {at: number; x?: number; y?: number; c?: string; cut?: boolean; el: () => any}[]}> = ({t, k, list}) => {
  let i = 0;
  list.forEach((s, j) => {
    if (t >= s.at) i = j;
  });
  const s = list[i],
    p = i && !s.cut ? pr(t, s.at, s.at + 0.46, eio) : 1,
    x = s.x ?? 960,
    y = s.y ?? 540;
  return (
    <g>
      {p < 1 && list[i - 1].el()}
      {p < 1 ? (
        <g>
          <circle cx={x} cy={y} r={p * 2000 + 46 * Math.sin(p * Math.PI)} fill={s.c || '#fff'} />
          <clipPath id={'sh' + k}>
            <circle cx={x} cy={y} r={p * 1980} />
          </clipPath>
          <g clipPath={`url(#sh${k})`}>{s.el()}</g>
        </g>
      ) : (
        s.el()
      )}
    </g>
  );
};
export const popIn = (t: number, a: number, d = 0.4) => (t < a ? 0 : Math.max(0, pr(t, a, a + d, back)));
/** something that swings to rest after a push at moment a */
export const settle = (t: number, a: number, size: number, per = 0.42, fade = 1.6) => (t < a ? 0 : size * Math.sin(((t - a) / per) * Math.PI * 2) * Math.exp(-(t - a) * fade));
