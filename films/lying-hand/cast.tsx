// The cast, props and sets of this film. People and places are painted (pictures.json); the witnesses, the bowls and all the water are drawn here so that they can act.
import React from 'react';
import {Eye, Laugh, Pic, Spark, Txt, back, blink, cl, ei, eo, fontFamily, hOf, Place, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INKH = '#2b1a18'; // the dark outline of the people, used for everything that acts
export const NAVY = '#17364a';
export const TANG = '#ff7a1a',
  ICE = '#35b4ee',
  PLUM = '#c43d7a';
const boy = {skin: '#de9965', brow: '#1f1c1f', size: 1.32};
const PEOPLE = {
  droop: {face: [221, 188, 38], ...boy},
  bowls: {face: [445, 190, 38], ...boy},
  puzzled: {face: [361, 188, 38], ...boy},
  jump: {face: [437, 248, 34], ...boy, tilt: -9},
  wait: {face: [201, 188, 38], ...boy},
  walk: {face: [420, 176, 20], ...boy, mouth: false},
  motherfeel: {face: [326, 150, 24], skin: '#de9965', brow: '#1f1c1f', size: 1, tilt: 2, lips: '#a8323c'},
  mothersorry: {face: [211, 176, 31], skin: '#de9965', brow: '#1f1c1f', size: 1.12, lips: '#a8323c'},
} satisfies Record<string, Person>;
export const {Kid, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'droop');
/** mother is always this much taller than the sheet draws her, beside the boy */
export const MUM = 1.13;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
const lin = (x: number) => x;
export {lin};
/** a hop: 0 on the ground, 1 at the top, between two moments */
export const hop = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : 4 * ((t - a) / (b - a)) * (1 - (t - a) / (b - a)));

/** the boy from the side: one eye, looking where he walks */
export const WalkBoy: React.FC<{t: number; x: number; y: number; gh: number; shut?: number; bag?: boolean}> = ({t, x, y, gh, shut = 0, bag = true}) => {
  const k = gh / 1242,
    st = sn(t, 0.95),
    H = hOf('walk', 567);
  return (
    <g transform={`translate(${x} ${y - Math.abs(st) * 7}) rotate(${st * 1.8}) scale(${k}) translate(-283 ${-H})`}>
      {bag && (
        <g transform={`rotate(${-st * 2.4} 170 300)`} stroke={INKH} strokeWidth={9} strokeLinejoin="round">
          <rect x={18} y={300} width={190} height={300} rx={64} fill="url(#hTang)" />
          <rect x={2} y={430} width={120} height={140} rx={38} fill="#ffb066" />
          <path d="M22 478H104" strokeWidth={7} strokeLinecap="round" />
          <path d="M92 300q14 -44 52 -28" fill="none" strokeWidth={13} strokeLinecap="round" />
        </g>
      )}
      <Pic id="walk" x={0} y={0} w={567} />
      {bag && <path d="M228 306Q318 330 296 478" stroke={INKH} strokeWidth={34} fill="none" strokeLinecap="round" />}
      {bag && <path d="M228 306Q318 330 296 478" stroke={TANG} strokeWidth={20} fill="none" strokeLinecap="round" />}
      <g transform="translate(424 186)">
        <Eye x={0} y={0} r={17} ry={24} lx={0.5} ly={0.35} p={0.62} skin="#de9965" lid={0.34} closed={Math.max(shut, blink(t, 0.3))} brow={[0.5, 16, 0]} bc="#1f1c1f" line="#1c1c33" />
        <path d="M14 66Q30 54 44 62" stroke="#7c2f33" strokeWidth={6.5} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="hSkin" gradientUnits="userSpaceOnUse" x1={-90} y1={-260} x2={80} y2={10}>
      <stop offset="0" stopColor="#ffd2a4" />
      <stop offset=".5" stopColor="#f0ac76" />
      <stop offset="1" stopColor="#d98a55" />
    </linearGradient>
    <linearGradient id="hCream" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf4" />
      <stop offset="1" stopColor="#e9d8b8" />
    </linearGradient>
    <linearGradient id="hTang" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffb25a" />
      <stop offset=".5" stopColor="#ff7a1a" />
      <stop offset="1" stopColor="#dd5406" />
    </linearGradient>
    <linearGradient id="hIce" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#a5e6ff" />
      <stop offset=".5" stopColor="#35b4ee" />
      <stop offset="1" stopColor="#157fc0" />
    </linearGradient>
    <linearGradient id="hPlum" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f58ab8" />
      <stop offset="1" stopColor="#b32a68" />
    </linearGradient>
    <linearGradient id="hWhite" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#eef6fb" />
      <stop offset="1" stopColor="#bcd3e2" />
    </linearGradient>
    <linearGradient id="hSteel" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#dfe9ef" />
      <stop offset=".3" stopColor="#ffffff" />
      <stop offset=".7" stopColor="#a9bbc7" />
      <stop offset="1" stopColor="#d3dfe6" />
    </linearGradient>
    <linearGradient id="hWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e8b57c" />
      <stop offset="1" stopColor="#b4763f" />
    </linearGradient>
    <radialGradient id="hRed" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ff9a8a" />
      <stop offset=".5" stopColor="#f0392f" />
      <stop offset="1" stopColor="#b8141a" />
    </radialGradient>
    <radialGradient id="hDuck" cx=".36" cy=".28" r=".85">
      <stop offset="0" stopColor="#fff6b0" />
      <stop offset=".5" stopColor="#ffd83a" />
      <stop offset="1" stopColor="#f0a312" />
    </radialGradient>
    <radialGradient id="hGrape" cx=".35" cy=".28" r=".85">
      <stop offset="0" stopColor="#dcb8ff" />
      <stop offset=".5" stopColor="#9a5ad6" />
      <stop offset="1" stopColor="#5f2a9c" />
    </radialGradient>
    <linearGradient id="hCube" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#a5dcf6" />
    </linearGradient>
  </defs>
);

/* ------------------------------------------------ the hands ------------------------------------------------ */
/** finger order: index, middle, ring, little, thumb. a = lean in degrees towards the thumb side, b = bend, c = curled in (0 to 1) */
export type Pose = {a: number[]; b: number[]; c: number[]};
export const OPEN: Pose = {a: [15, 2, -11, -27, 50], b: [4, 0, -4, -8, -18], c: [0, 0, 0, 0, 0]},
  SWEAR: Pose = {a: [6, 1, -5, -11, 34], b: [0, 0, 0, 0, -10], c: [0, 0, 0, 0, 0]},
  POINT: Pose = {a: [66, 6, -4, -12, 26], b: [6, 0, 0, 0, -26], c: [0, 1, 1, 1, 0]},
  THUMB: Pose = {a: [6, 1, -5, -12, 64], b: [0, 0, 0, 0, -62], c: [1, 1, 1, 1, 0]},
  LIMP: Pose = {a: [26, 8, -16, -34, 74], b: [84, 74, -78, -86, 56], c: [0, 0, 0, 0, 0]},
  GRIP: Pose = {a: [46, 14, 0, -10, 58], b: [36, 0, 0, 0, -34], c: [0, 0.9, 1, 1, 0]},
  SPLAY: Pose = {a: [24, 4, -18, -42, 72], b: [6, 0, -6, -10, -22], c: [0, 0, 0, 0, 0]};
export const blend = (p: Pose, q: Pose, k: number): Pose => ({a: p.a.map((v, i) => mix(v, q.a[i], k)), b: p.b.map((v, i) => mix(v, q.b[i], k)), c: p.c.map((v, i) => mix(v, q.c[i], k))});
/** a pose that changes at given moments: [[time, pose], ...] */
export const poses = (t: number, k: [number, Pose][], d = 0.3): Pose => {
  let p = k[0][1];
  for (const [a, q] of k.slice(1)) if (t > a) p = blend(p, q, pr(t, a, a + d, back));
  return p;
};
const FING = [
  {x: 40, y: -134, l: 100, w0: 17.5, w1: 13.5},
  {x: 13, y: -142, l: 114, w0: 18, w1: 14},
  {x: -15, y: -139, l: 105, w0: 17.5, w1: 13.5},
  {x: -42, y: -126, l: 80, w0: 15.5, w1: 11.5},
  {x: 40, y: -58, l: 104, w0: 24, w1: 15},
];
const soft = (p: P[], close: boolean) => {
  const m = (a: P, b: P) => `${((a[0] + b[0]) / 2).toFixed(2)} ${((a[1] + b[1]) / 2).toFixed(2)}`;
  let d = `M${p[0][0].toFixed(2)} ${p[0][1].toFixed(2)}L${m(p[0], p[1])}`;
  for (let i = 1; i < p.length - 1; i++) d += `Q${p[i][0].toFixed(2)} ${p[i][1].toFixed(2)} ${m(p[i], p[i + 1])}`;
  return d + `L${p[p.length - 1][0].toFixed(2)} ${p[p.length - 1][1].toFixed(2)}` + (close ? 'Z' : '');
};
/** the outline of one finger, its middle line, and its tip */
const finger = (bx: number, by: number, lean: number, len: number, w0: number, w1: number, bend: number) => {
  const N = 16,
    mid: P[] = [],
    nor: P[] = [];
  let x = bx,
    y = by;
  for (let i = 0; i <= N; i++) {
    const g = ((lean + bend * (i / N)) * Math.PI) / 180;
    mid.push([x, y]);
    nor.push([Math.cos(g), Math.sin(g)]);
    x += (Math.sin(g) * len) / N;
    y -= (Math.cos(g) * len) / N;
  }
  const w = (i: number) => mix(w0, w1, i / N) * (1 + 0.05 * Math.cos((i / N) * Math.PI * 5)),
    l = mid.map(([a, b], i) => [a - nor[i][0] * w(i), b - nor[i][1] * w(i)] as P),
    r = mid.map(([a, b], i) => [a + nor[i][0] * w(i), b + nor[i][1] * w(i)] as P),
    g = ((lean + bend) * Math.PI) / 180,
    tip = [...Array(9)].map((_, i) => {
      const q = Math.PI + ((i + 0.5) / 9) * Math.PI;
      return [mid[N][0] + (Math.cos(q) * Math.cos(g) - Math.sin(q) * Math.sin(g) * 1.05) * w(N), mid[N][1] + (Math.cos(q) * Math.sin(g) + Math.sin(q) * Math.cos(g) * 1.05) * w(N)] as P;
    });
  return {d: soft([...l, ...tip, ...r.reverse()], false), mid, nor, w, end: mid[N], g};
};
const PALM = 'M-35 8C-37 -24 -66 -56 -63 -104C-62 -128 -58 -140 -40 -149C-20 -158 22 -160 44 -153C60 -147 63 -126 60 -104C59 -88 66 -62 55 -42C46 -28 37 -14 37 8Z';
export type Who = 'warm' | 'cold' | 'mum';
export type Feel = 'calm' | 'proud' | 'sly' | 'shout' | 'brr' | 'bliss' | 'sad' | 'shock' | 'flat' | 'laugh';
const LOOKS: Record<Who, {m: number; tie: string; cuff: string; trim: string; shoe: string; seed: number}> = {
  warm: {m: 1, tie: 'url(#hTang)', cuff: 'url(#hTang)', trim: '#fff1dc', shoe: '#b84a08', seed: 0.2},
  cold: {m: -1, tie: 'url(#hIce)', cuff: 'url(#hIce)', trim: '#e9f8ff', shoe: '#11639a', seed: 1.4},
  mum: {m: 1, tie: 'url(#hPlum)', cuff: 'url(#hCream)', trim: '#f0c24a', shoe: '#8f2456', seed: 2.3},
};
const HFace: React.FC<{t: number; f: Feel; lx: number; ly: number; seed: number; talk: number}> = ({t, f, lx, ly, seed, talk}) => {
  const big = f === 'shock' || f === 'shout',
    shut = f === 'bliss' || f === 'laugh' ? 1 : blink(t, seed),
    lid = f === 'sly' ? 0.4 : f === 'flat' || f === 'sad' ? 0.32 : f === 'proud' ? 0.22 : 0,
    brow = {calm: 6, proud: 10, sly: -16, shout: -20, brr: 18, bliss: 8, sad: 20, shock: 4, flat: 0, laugh: 8}[f],
    up = {calm: 0.4, proud: 0.7, sly: 0.2, shout: 0.25, brr: 0.45, bliss: 0.8, sad: 0.5, shock: 0.8, flat: 0.25, laugh: 0.8}[f],
    j = f === 'brr' ? Math.sin(t * 46) * 1.4 : 0,
    open = f === 'shout' ? 0.55 + 0.45 * Math.abs(Math.sin(t * 11 + seed)) : talk;
  return (
    <g>
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 38} cy={14} rx={11} ry={7} fill="#f2603c" opacity={f === 'bliss' || f === 'laugh' ? 0.5 : 0.28} />
      ))}
      {[-1, 1].map((d) => (
        <Eye key={d} x={d * 20} y={0} r={big ? 16.5 : 14.5} ry={big ? 20 : 17.5} lx={lx} ly={ly} lid={lid} la={f === 'sly' ? d * -10 : f === 'sad' ? d * 14 : 0} p={big ? 0.42 : 0.58} skin="#eba671" closed={shut} happy={shut === 1} w="#ffffff" pc="#2a1420" brow={[up, d * brow, 0]} bc="#4a261c" line={INKH} />
      ))}
      <g transform={`translate(${j} 0)`} strokeLinecap="round">
        {f === 'shout' ? (
          <Laugh x={0} y={25} w={40} h={14 + 16 * open} />
        ) : f === 'laugh' ? (
          <Laugh x={0} y={25} w={40} h={24} />
        ) : f === 'brr' ? (
          <g>
            <rect x={-19} y={26} width={38} height={14} rx={6} fill="#fff" stroke={INKH} strokeWidth={3.4} />
            <path d="M-11 27V39M-4 27V39M4 27V39M11 27V39" stroke={INKH} strokeWidth={2} />
          </g>
        ) : f === 'shock' ? (
          <ellipse cx={0} cy={34} rx={8} ry={10} fill="#6b1235" stroke={INKH} strokeWidth={2.4} />
        ) : (
          <path d={{calm: 'M-13 28Q0 39 13 28', proud: 'M-15 27Q2 42 16 25', sly: 'M-14 33Q4 38 17 25', bliss: 'M-14 27Q0 43 14 27', sad: 'M-13 37Q0 26 13 37', flat: 'M-12 32H12'}[f]} stroke="#7c2f1e" strokeWidth={5} fill="none" />
        )}
      </g>
    </g>
  );
};
export const Hand: React.FC<{
  t: number;
  who: Who;
  x: number;
  y: number;
  s?: number;
  pose?: Pose;
  f?: Feel;
  lx?: number;
  ly?: number;
  a?: number;
  go?: number; // how briskly it walks
  legs?: number; // 1 standing on its legs, 0 tucked away
  frost?: number;
  rosy?: number;
  shades?: number;
  scarf?: boolean;
  grape?: boolean;
  shadow?: boolean;
  squash?: number;
  talk?: number;
  front?: any; // something held, drawn over the hand
}> = ({t, who, x, y, s = 1, pose = OPEN, f = 'calm', lx = 0, ly = 0, a = 0, go = 0, legs = 1, frost = 0, rosy = 0, shades = 0, scarf, grape, shadow = true, squash = 0, talk = 0, front}) => {
  const L = LOOKS[who],
    m = L.m,
    ph = (t * 2.3 + L.seed) * Math.PI * 2,
    shake = f === 'brr' ? Math.sin(t * 52) * 2.6 : 0,
    bob = Math.abs(Math.sin(ph)) * 7 * go + sn(t, 2.1, L.seed) * 1.5,
    wob = (i: number) => sn(t, 1.9 + i * 0.27, i * 0.21 + L.seed) * 2.6 + (f === 'brr' ? Math.sin(t * 44 + i * 2) * 2.2 : 0) + Math.sin(ph + i) * 3 * go;
  const F = FING.map((q, i) => {
    const c = cl(pose.c[i]);
    return {...finger(q.x * m, q.y, (pose.a[i] + wob(i)) * m, q.l * (1 - 0.68 * c), q.w0, mix(q.w1, q.w0 * 0.92, c), pose.b[i] * m), c, q, i};
  });
  const base = -86 * legs - 34;
  const pieces = (extra: any) => (
    <g {...extra}>
      {F.map((q) => (
        <path key={q.i} d={q.d + 'Z'} />
      ))}
      <path d={PALM} transform={`scale(${m} 1)`} />
    </g>
  );
  return (
    <g transform={`translate(${x + shake * s} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {shadow && legs > 0.5 && <ellipse cy={2} rx={62} ry={9} fill="#20304a" opacity=".22" />}
      <g transform={`rotate(${a}) scale(${1 + squash * 0.5} ${1 - squash})`}>
        {legs > 0.05 &&
          [-1, 1].map((d) => {
            const q = ph + (d > 0 ? Math.PI : 0),
              fx = d * 20 + Math.sin(q) * 24 * go,
              fy = -Math.max(0, Math.cos(q)) * 18 * go;
            return (
              <g key={d} opacity={cl(legs * 2)}>
                <path d={`M${d * 16} ${base + 26 - bob}Q${d * 20 + 8 * go} ${(base + fy) / 2 + 10} ${fx} ${fy - 12}`} stroke={INKH} strokeWidth={13} fill="none" />
                <path d={`M${d * 16} ${base + 26 - bob}Q${d * 20 + 8 * go} ${(base + fy) / 2 + 10} ${fx} ${fy - 12}`} stroke="#fff" strokeWidth={5} fill="none" opacity=".25" />
                <path d={`M${fx - 14 + (d < 0 ? -10 : 0)} ${fy}Q${fx - 16 + (d < 0 ? -8 : 0)} ${fy - 20} ${fx} ${fy - 20}Q${fx + 16 + (d > 0 ? 8 : 0)} ${fy - 20} ${fx + 14 + (d > 0 ? 10 : 0)} ${fy}Z`} fill={L.shoe} stroke={INKH} strokeWidth={5} />
                <path d={`M${fx - 8 + d * 4} ${fy - 13}h9`} stroke="#fff" strokeWidth={4} opacity=".6" />
              </g>
            );
          })}
        <g transform={`translate(0 ${base - bob})`}>
          {/* the hand */}
          {pieces({fill: INKH, stroke: INKH, strokeWidth: 12})}
          {F.map((q) => (
            <g key={q.i}>
              <path d={q.d} fill="url(#hSkin)" stroke="#c97b4a" strokeWidth={2.4} />
              {q.c < 0.4 && (
                <g fill="none" stroke="#c0703f" strokeWidth={2.6} opacity=".75">
                  {(q.i === 4 ? [9] : [6, 11]).map((k) => {
                    const [cx, cy] = q.mid[k],
                      n = q.nor[k],
                      w = q.w(k) * 0.62;
                    return <path key={k} d={`M${cx - n[0] * w} ${cy - n[1] * w}Q${cx - n[1] * 4} ${cy + n[0] * 4} ${cx + n[0] * w} ${cy + n[1] * w}`} />;
                  })}
                </g>
              )}
              {rosy > 0 && <circle cx={q.end[0]} cy={q.end[1]} r={14} fill="#ff5a3a" opacity={0.42 * rosy} />}
              <ellipse cx={q.end[0]} cy={q.end[1]} rx={9} ry={11} fill="#ff9d78" opacity=".4" transform={`rotate(${(q.g * 180) / Math.PI} ${q.end[0]} ${q.end[1]})`} />
              {/* the gloss: a long shine and a dot, always on the lit side */}
              <path d={soft(q.mid.slice(4, 13).map(([X, Y], k) => [X - q.nor[k + 4][0] * q.w(k + 4) * 0.52, Y - q.nor[k + 4][1] * q.w(k + 4) * 0.52] as P), false)} stroke="#fff" strokeWidth={5.5} fill="none" opacity=".72" />
              <circle cx={q.end[0] - q.nor[16][0] * 5} cy={q.end[1] - q.nor[16][1] * 5 - 2} r={3.6} fill="#fff" opacity=".9" />
              {frost > 0 && (
                <g opacity={cl(frost)}>
                  <path d={soft([...q.mid.slice(9)], false)} stroke="#c4edff" strokeWidth={24} fill="none" opacity=".8" />
                  <Spark x={q.end[0]} y={q.end[1] - 4} r={13 + 5 * sn(t, 1.1, q.i * 0.2)} c="#ffffff" />
                </g>
              )}
            </g>
          ))}
          <g transform={`scale(${m} 1)`}>
            <path d={PALM} fill="url(#hSkin)" />
            <path d="M58 -96C36 -86 22 -52 30 -4C40 -14 48 -32 56 -46C62 -60 58 -80 58 -96Z" fill="#c97b4a" opacity=".28" />
            <path d="M54 -92C30 -84 18 -50 26 -8" fill="none" stroke="#c0703f" strokeWidth={3} opacity=".6" />
          </g>
          <path d="M-50 -122Q-52 -104 -46 -84" stroke="#fff" strokeWidth={8} fill="none" opacity=".75" />
          <circle cx={-43} cy={-70} r={4.4} fill="#fff" opacity=".8" />
          {/* curled fingers fold over the palm */}
          {F.filter((q) => q.c > 0.5).map((q) => {
            const k = (q.c - 0.5) * 2,
              X = q.q.x * m,
              Y = q.q.y - 30,
              w = q.q.w0 * 0.95,
              h = 22 + 34 * k;
            return (
              <g key={q.i}>
                <rect x={X - w} y={Y} width={2 * w} height={h} rx={w} fill="url(#hSkin)" stroke={INKH} strokeWidth={5} />
                <path d={`M${X - w * 0.45} ${Y + 12}v${h * 0.3}`} stroke="#fff" strokeWidth={5} opacity=".75" />
              </g>
            );
          })}
          <g transform={`translate(${-3 * m} ${-84 + 9 * ((cl(pose.c[1]) + cl(pose.c[2])) / 2)})`}>
            <HFace t={t} f={f} lx={lx} ly={ly} seed={L.seed} talk={talk} />
            {shades > 0 && (
              <g transform={`translate(0 ${-150 * (1 - shades)})`} opacity={cl(shades * 3)}>
                <Shades w={92} />
              </g>
            )}
          </g>
          {/* cuff and bow tie */}
          <path d="M-44 2Q0 14 44 2L48 42Q0 56 -48 42Z" fill={L.cuff} stroke={INKH} strokeWidth={6} />
          <path d="M-47 32Q0 46 47 32L48 42Q0 56 -48 42Z" fill={L.trim} />
          <path d="M-34 14Q-34 26 -36 32" stroke="#fff" strokeWidth={6} fill="none" opacity=".6" />
          <g transform={`translate(0 4) rotate(${sn(t, 1.7, L.seed) * 3})`} stroke={INKH} strokeWidth={5}>
            <path d="M-5 0L-37 -19Q-44 0 -37 19Z" fill={L.tie} />
            <path d="M5 0L37 -19Q44 0 37 19Z" fill={L.tie} />
            <path d="M-32 -10L-14 -2M32 -10L14 -2" stroke="#fff" strokeWidth={4} opacity=".55" />
            <rect x={-10} y={-11} width={20} height={22} rx={7} fill={L.tie} />
          </g>
          {scarf && (
            <g stroke={INKH} strokeWidth={5} fill="#ff6b5e">
              <path d={`M20 4Q44 30 ${40 + sn(t, 0.5) * 6} 74L${66 + sn(t, 0.5) * 6} 70Q66 24 40 0Z`} />
              <path d="M-46 -18Q0 6 46 -18Q56 -2 46 14Q0 36 -46 14Q-56 -2 -46 -18Z" />
              <path d="M-22 -8L-18 20M4 -4V26M28 -8L24 20" stroke="#fff" strokeWidth={6} opacity=".8" />
            </g>
          )}
          {grape && (
            <g transform={`translate(${-50 * m} -52)`}>
              <circle r={17} fill="url(#hGrape)" stroke={INKH} strokeWidth={4.5} />
              <ellipse cx={-5} cy={-7} rx={5} ry={3.4} fill="#fff" opacity=".85" />
            </g>
          )}
          {front}
        </g>
      </g>
    </g>
  );
};
export const Shades: React.FC<{w: number}> = ({w}) => (
  <g transform={`scale(${w / 100})`} stroke={INKH} strokeWidth={5} strokeLinejoin="round">
    <path d="M-52 -8H52" strokeWidth={8} />
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 6} -12H${d * 50}Q${d * 54} 20 ${d * 28} 20Q${d * 8} 20 ${d * 6} -12Z`} fill="#1f5f8c" />
        <path d={`M${d * 28 - 12} -6l-5 14M${d * 28 - 2} -6l-8 20`} stroke="#bdeaff" strokeWidth={4} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/* ------------------------------------------------ the thermometers ------------------------------------------------ */
const T0 = -112,
  PER = 2.75; // where 0 degrees sits on the tube, and how far one degree is
export const redY = (T: number) => T0 - T * PER;
const limb = (d: string, w = 13, c = '#fff') => (
  <g fill="none" strokeLinecap="round">
    <path d={d} stroke={INKH} strokeWidth={w} />
    <path d={d} stroke={c} strokeWidth={w * 0.36} opacity=".35" />
  </g>
);
const Glove: React.FC<{x: number; y: number; a?: number; d?: number}> = ({x, y, a = 0, d = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${d} 1)`} fill="#fff" stroke={INKH} strokeWidth={4.5} strokeLinejoin="round">
    <rect x={-17} y={-2} width={12} height={24} rx={6} transform="rotate(34)" />
    {[-1, 0, 1].map((i) => (
      <rect key={i} x={i * 9 - 6} y={-30 + Math.abs(i) * 3} width={12} height={26} rx={6} />
    ))}
    <rect x={-16} y={-14} width={32} height={30} rx={13} />
    <path d="M-12 14H12" strokeWidth={7} stroke={ICE} />
  </g>
);
/** the calm witness: a laboratory thermometer. x, y = between its feet (or its bulb, with legs = 0). T = the reading in degrees Celsius */
export const Thermo: React.FC<{t: number; x: number; y: number; s?: number; T: number; f?: 'calm' | 'side' | 'smile' | 'shut'; lx?: number; ly?: number; legs?: number; go?: number; a?: number; arms?: [number, number, number, number]; wet?: boolean; talk?: number; glow?: number}> = ({
  t, x, y, s = 1, T, f = 'calm', lx = 0, ly = 0, legs = 1, go = 0, a = 0, arms, wet, glow = 0,
}) => {
  const ph = t * 1.75 * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 6 * go + sn(t, 2.7) * 1.2,
    lift = 46 * legs,
    A = arms || [-88 + Math.sin(ph) * 12 * go, -190, 88 + Math.sin(ph) * 12 * go, -190],
    ry = redY(T);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} strokeLinejoin="round" strokeLinecap="round">
      {legs > 0.5 && <ellipse cy={2} rx={58} ry={8} fill="#20304a" opacity=".22" />}
      {legs > 0.05 &&
        [-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            fx = d * 34 + Math.sin(q) * 26 * go,
            fy = -Math.max(0, Math.cos(q)) * 20 * go;
          return (
            <g key={d} opacity={cl(legs * 2)}>
              {limb(`M${d * 22} ${-lift - 62 - bob}Q${d * 46} ${-lift - 30} ${fx} ${fy - 12}`)}
              <path d={`M${fx - 14 + (d < 0 ? -12 : 0)} ${fy}Q${fx - 16 + (d < 0 ? -8 : 0)} ${fy - 21} ${fx} ${fy - 21}Q${fx + 16 + (d > 0 ? 8 : 0)} ${fy - 21} ${fx + 14 + (d > 0 ? 12 : 0)} ${fy}Z`} fill="#24506a" stroke={INKH} strokeWidth={5} />
            </g>
          );
        })}
      <g transform={`translate(0 ${-lift - bob})`}>
        {glow > 0 && <ellipse cy={-270} rx={190} ry={330} fill="#fff" opacity={0.28 * glow} />}
        {/* the glass */}
        <path d="M-42 -62V-440Q-42 -450 -48 -458A64 64 0 1 1 48 -458Q42 -450 42 -440V-62Q42 -4 0 -4Q-42 -4 -42 -62Z" fill="#f4fcff" stroke={INKH} strokeWidth={7} />
        <path d="M-36 -70V-438H36V-70Z" fill="#ffffff" />
        {[...Array(13)].map((_, i) => {
          const T1 = i * 10 - 10,
            big = T1 % 50 === 0;
          return T1 > 110 ? null : (
            <g key={i}>
              <path d={`M11 ${redY(T1)}H${big ? 34 : 24}`} stroke={NAVY} strokeWidth={big ? 4 : 2.6} />
              {big && (
                <text x={-9.5} y={redY(T1) + 6} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={T1 === 100 ? 14.5 : 19} fill={NAVY}>
                  {T1}
                </text>
              )}
            </g>
          );
        })}
        <path d="M0 -50V-418" stroke="#d6e6ee" strokeWidth={13} />
        <path d={`M0 -40V${ry}`} stroke="#e5261f" strokeWidth={13} strokeLinecap="butt" />
        <path d={`M-2.6 -60V${ry + 4}`} stroke="#ffb0a4" strokeWidth={3} strokeLinecap="butt" />
        <circle cy={-34} r={24} fill="url(#hRed)" />
        <ellipse cx={-8} cy={-42} rx={6} ry={8} fill="#fff" opacity=".8" />
        <path d="M-32 -124V-228" stroke="#fff" strokeWidth={5} opacity=".9" />
        <path d="M36 -90V-430" stroke="#a9cfe2" strokeWidth={6} opacity=".6" />
        <path d="M-45 -526A54 54 0 0 1 -6 -551" stroke="#fff" strokeWidth={9} fill="none" />
        <path d="M48 -510A54 54 0 0 1 36 -466" stroke="#a9cfe2" strokeWidth={8} fill="none" opacity=".7" />
        {/* the face of somebody who has never been wrong */}
        <g transform="translate(0 -502)">
          {[-1, 1].map((d) => (
            <Eye key={d} x={d * 20} y={0} r={14} ry={16} lx={f === 'side' ? 1 : lx} ly={ly} lid={f === 'smile' ? 0.2 : 0.42} p={0.56} skin="#dff3fb" closed={f === 'shut' ? 1 : blink(t, 1.9)} w="#ffffff" pc={NAVY} brow={[0.55, d * (f === 'smile' ? 6 : 0), 0]} bc={NAVY} line={NAVY} />
          ))}
          <path d={f === 'smile' ? 'M-12 25Q0 35 12 25' : 'M-10 28H10'} stroke={NAVY} strokeWidth={5} fill="none" />
        </g>
        {limb(`M-42 -250Q${A[0] * 0.95 - 12} ${mix(-250, A[1], 0.35)} ${A[0]} ${A[1]}`)}
        {limb(`M42 -250Q${A[2] * 0.95 + 12} ${mix(-250, A[3], 0.35)} ${A[2]} ${A[3]}`)}
        <Glove x={A[0]} y={A[1]} a={A[1] > -240 ? 186 : -16} d={-1} />
        <Glove x={A[2]} y={A[3]} a={A[3] > -240 ? 174 : 16} />
        {wet &&
          [0, 1, 2, 3].map((i) => {
            const q = (t * 0.9 + i * 0.27) % 1;
            return <path key={i} transform={`translate(${[-44, 40, -30, 34][i]} ${mix([-440, -400, -240, -120][i], -20, q * q)})`} d="M0 -13C5 -4 8 0 8 5A8 8 0 0 1 -8 5C-8 0 -5 -4 0 -13Z" fill="#8bdcff" stroke="#2b86b5" strokeWidth={2} opacity={1 - q ** 4} />;
          })}
      </g>
    </g>
  );
};
/** the clinical cousin's body: its tip is at 0,0 and it hangs down from there */
export const DigiBody: React.FC<{t: number; read?: string; f?: 'happy' | 'joy' | 'alarm' | 'calm'; lit?: number; lx?: number}> = ({t, read, f = 'happy', lit = 0, lx = 0}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-9 8Q-9 -2 0 -2Q9 -2 9 8L13 62H-13Z" fill="url(#hSteel)" stroke={INKH} strokeWidth={5.5} />
    <path d="M-16 58H16Q22 96 46 112Q56 120 56 138V292Q56 322 26 322H-26Q-56 322 -56 292V138Q-56 120 -46 112Q-22 96 -16 58Z" fill="url(#hWhite)" stroke={INKH} strokeWidth={6.5} />
    <path d="M-56 262H56V292Q56 322 26 322H-26Q-56 322 -56 292Z" fill="url(#hIce)" stroke={INKH} strokeWidth={5} />
    <circle cx={0} cy={291} r={13} fill="url(#hTang)" stroke={INKH} strokeWidth={4.5} />
    <path d="M-42 140V250" stroke="#fff" strokeWidth={7} />
    <g transform="translate(0 140)">
      {[-1, 1].map((d) => (
        <Eye key={d} x={d * 19} y={0} r={12.5} ry={15} lx={lx} ly={0.1} p={0.62} skin="#f4fafd" closed={f === 'joy' ? 1 : blink(t, 0.8)} happy={f === 'joy'} w="#ffffff" pc={NAVY} brow={[0.6, d * (f === 'alarm' ? 18 : 6), 0]} bc={NAVY} line={NAVY} />
      ))}
      <path d={f === 'alarm' ? 'M-9 30Q0 22 9 30' : f === 'calm' ? 'M-8 27H8' : 'M-11 23Q0 34 11 23'} stroke={NAVY} strokeWidth={5} fill="none" />
    </g>
    <rect x={-47} y={186} width={94} height={58} rx={12} fill={f === 'alarm' ? '#ffd0c4' : lit > 0 ? '#c8ffd9' : '#d8efe2'} stroke={INKH} strokeWidth={5} />
    {read ? (
      <text x={0} y={186 + 41} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={read.length > 5 ? 23 : read.length > 4 ? 26 : 36} fill={f === 'alarm' ? '#c4231b' : '#123c4e'}>
        {read}
      </text>
    ) : (
      [0, 1, 2].map((i) => <circle key={i} cx={-22 + i * 22} cy={215} r={6} fill="#123c4e" opacity={(t * 2.4 + 3 - i) % 3 < 1 ? 0.9 : 0.25} />)
    )}
  </g>
);
export const Digi: React.FC<{t: number; x: number; y: number; s?: number; read?: string; f?: 'happy' | 'joy' | 'alarm' | 'calm'; go?: number; bag?: boolean; arms?: [number, number, number, number]; a?: number; lx?: number; lit?: number; hold?: any}> = ({t, x, y, s = 1, read, f, go = 0, bag, arms, a = 0, lx, lit, hold}) => {
  const ph = t * 2.1 * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 7 * go + sn(t, 1.8) * 1.5,
    A = arms || [-88 + Math.sin(ph) * 10 * go, -78, 88 + Math.sin(ph) * 10 * go, -78];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={62} ry={8} fill="#20304a" opacity=".22" />
      {[-1, 1].map((d) => {
        const q = ph + (d > 0 ? Math.PI : 0),
          fx = d * 24 + Math.sin(q) * 20 * go,
          fy = -Math.max(0, Math.cos(q)) * 16 * go;
        return (
          <g key={d}>
            {limb(`M${d * 22} ${-52 - bob}Q${d * 28} -28 ${fx} ${fy - 12}`)}
            <path d={`M${fx - 14 + (d < 0 ? -9 : 0)} ${fy}Q${fx - 16 + (d < 0 ? -6 : 0)} ${fy - 20} ${fx} ${fy - 20}Q${fx + 16 + (d > 0 ? 6 : 0)} ${fy - 20} ${fx + 14 + (d > 0 ? 9 : 0)} ${fy}Z`} fill={TANG} stroke={INKH} strokeWidth={5} />
          </g>
        );
      })}
      <g transform={`translate(0 ${-368 - bob})`}>
        <DigiBody t={t} read={read} f={f} lx={lx} lit={lit} />
        {limb(`M-54 236Q${A[0] - 8} ${mix(236, 368 + A[1], 0.4)} ${A[0]} ${368 + A[1]}`)}
        {limb(`M54 236Q${A[2] + 8} ${mix(236, 368 + A[3], 0.4)} ${A[2]} ${368 + A[3]}`)}
        {bag && (
          <g transform={`translate(${A[2]} ${368 + A[3] + 12}) rotate(${Math.sin(ph) * 6 * go})`} stroke={INKH} strokeWidth={5.5}>
            <path d="M-18 6Q-18 -16 0 -16Q18 -16 18 6" fill="none" strokeWidth={8} />
            <path d="M-46 18Q-46 4 -32 4H32Q46 4 46 18L50 66Q50 76 40 76H-40Q-50 76 -50 66Z" fill="url(#hTang)" />
            <circle cy={42} r={21} fill="#fff" strokeWidth={4} />
            <path d="M0 30V54M-12 42H12" stroke="#e5261f" strokeWidth={9} />
          </g>
        )}
        <Glove x={A[0]} y={368 + A[1]} a={A[1] > -160 ? 186 : -14} d={-1} />
        <Glove x={A[2]} y={368 + A[3]} a={A[3] > -160 ? 174 : 14} />
        {hold && <g transform={`translate(${A[0]} ${368 + A[1]})`}>{hold}</g>}
      </g>
    </g>
  );
};

/* ------------------------------------------------ the judge, who is a rubber duck ------------------------------------------------ */
export const Duck: React.FC<{t: number; x: number; y: number; s?: number; wig?: boolean; ring?: boolean; lx?: number; ly?: number; flip?: boolean; a?: number; shock?: boolean}> = ({t, x, y, s = 1, wig, ring = true, lx = 0.3, ly = 0, flip, a = 0, shock}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={INKH} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
    {ring && (
      <g>
        <ellipse cx={-6} cy={-30} rx={128} ry={44} fill="url(#hDuck)" />
        <ellipse cx={-6} cy={-42} rx={74} ry={18} fill="#e9a41a" />
        <path d="M-118 -44Q-164 -66 -150 -98Q-122 -84 -96 -62" fill="url(#hDuck)" />
        <path d="M-100 -22Q-60 2 0 4" stroke="#fff" strokeWidth={8} fill="none" opacity=".6" />
      </g>
    )}
    <path d={ring ? 'M34 -34Q30 -78 44 -104H104Q112 -70 106 -34Q70 -20 34 -34Z' : 'M20 30Q24 -60 44 -104H104Q126 -60 130 30Z'} fill="url(#hDuck)" />
    <g transform={`translate(74 -136) rotate(${sn(t, 3.7) * 2})`}>
      <circle r={56} fill="url(#hDuck)" />
      <ellipse cx={-22} cy={-32} rx={14} ry={8} fill="#fff" opacity=".8" stroke="none" transform="rotate(-34 -22 -32)" />
      <path d="M34 0Q74 -14 88 4Q92 14 78 16Q92 20 80 30Q54 40 32 24Z" fill="url(#hTang)" />
      <path d="M40 14H78" strokeWidth={4} />
      <Eye x={20} y={-10} r={12} ry={14} lx={lx} ly={ly} lid={shock ? 0 : 0.4} p={shock ? 0.4 : 0.6} skin="#ffd83a" closed={blink(t, 2.7)} w="#ffffff" pc={INKH} line={INKH} />
      {wig && (
        <g fill="#ffffff" stroke="#8fa3b5" strokeWidth={4}>
          <path d="M-54 8Q-76 -56 -8 -70Q44 -76 52 -30Q20 -46 -6 -36Q-22 -20 -22 16Z" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <ellipse cx={-44 + i * 2} cy={12 + i * 23} rx={25} ry={13} />
              <path d={`M${-54 + i * 2} ${12 + i * 23}q10 -8 18 0`} fill="none" />
            </g>
          ))}
          <path d="M-30 -52Q-10 -64 16 -56M-38 -34Q-20 -52 4 -48" fill="none" />
        </g>
      )}
    </g>
  </g>
);

/* ------------------------------------------------ bowls and water ------------------------------------------------ */
export type Pot = 'warm' | 'cold' | 'mid';
const POT: Record<Pot, {rim: string; body: string; water: string; deep: string}> = {
  warm: {rim: '#ff9a4a', body: 'url(#hTang)', water: '#ffd9a6', deep: '#ffb877'},
  cold: {rim: '#6fcdf6', body: 'url(#hIce)', water: '#d9f5ff', deep: '#9fdcf7'},
  mid: {rim: '#ffffff', body: 'url(#hWhite)', water: '#c5f0f2', deep: '#93d8e2'},
};
/** the back of a bowl and its water; draw what sits in the water next, then <BowlFront>. x, y = the middle of its foot, w = width of the rim, fill = 0 to 1 */
export const bowlTop = (y: number, w: number) => y - w * 0.46;
export const BowlBack: React.FC<{t: number; x: number; y: number; w: number; kind: Pot; fill?: number}> = ({t, x, y, w, kind, fill = 1}) => {
  const c = POT[kind],
    r = w / 2,
    top = bowlTop(y, w),
    wy = top + mix(w * 0.22, w * 0.045, fill),
    k = mix(0.62, 0.92, fill);
  return (
    <g>
      <ellipse cx={x} cy={y + 2} rx={r * 0.92} ry={r * 0.12} fill="#20304a" opacity=".16" />
      <ellipse cx={x} cy={top} rx={r} ry={r * 0.25} fill={c.rim} stroke={INKH} strokeWidth={w * 0.016} />
      <clipPath id={`bw${kind}${Math.round(w)}_${Math.round(x)}`}>
        <ellipse cx={x} cy={top} rx={r * 0.93} ry={r * 0.21} />
      </clipPath>
      <g clipPath={`url(#bw${kind}${Math.round(w)}_${Math.round(x)})`}>
        <rect x={x - r} y={top - r} width={w} height={w} fill={kind === 'mid' ? '#e4eef4' : c.rim} />
        {fill > 0.02 && (
          <g>
            <ellipse cx={x} cy={wy} rx={r * k} ry={r * 0.21 * k} fill={c.water} />
            <ellipse cx={x + r * 0.1} cy={wy + r * 0.04} rx={r * k * 0.7} ry={r * 0.12 * k} fill={c.deep} opacity=".7" />
            {[0, 1, 2].map((i) => {
              const q = (t * 0.45 + i / 3) % 1;
              return <ellipse key={i} cx={x} cy={wy} rx={r * k * q} ry={r * 0.21 * k * q} fill="none" stroke="#fff" strokeWidth={w * 0.01} opacity={(1 - q) * 0.9} />;
            })}
          </g>
        )}
      </g>
    </g>
  );
};
export const BowlFront: React.FC<{x: number; y: number; w: number; kind: Pot; glass?: boolean}> = ({x, y, w, kind, glass}) => {
  const c = POT[kind],
    r = w / 2,
    top = bowlTop(y, w),
    d = `M${x - r} ${top}A${r} ${r * 0.25} 0 0 0 ${x + r} ${top}Q${x + r * 0.96} ${y - r * 0.2} ${x + r * 0.42} ${y - r * 0.08}L${x + r * 0.36} ${y}Q${x} ${y + r * 0.08} ${x - r * 0.36} ${y}L${x - r * 0.42} ${y - r * 0.08}Q${x - r * 0.96} ${y - r * 0.2} ${x - r} ${top}Z`;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={d} fill={glass ? '#b9ecf2' : c.body} fillOpacity={glass ? 0.6 : 1} stroke={INKH} strokeWidth={w * 0.018} />
      <path d={`M${x - r * 0.84} ${top + r * 0.3}Q${x - r * 0.7} ${y - r * 0.36} ${x - r * 0.42} ${y - r * 0.22}`} stroke="#fff" strokeWidth={w * 0.034} fill="none" opacity=".8" />
      <path d={`M${x + r * 0.86} ${top + r * 0.26}Q${x + r * 0.74} ${y - r * 0.34} ${x + r * 0.46} ${y - r * 0.2}`} stroke={glass ? '#4fb0c6' : INKH} strokeWidth={w * 0.03} fill="none" opacity=".18" />
      <path d={`M${x - r * 0.99} ${top + r * 0.012}A${r} ${r * 0.25} 0 0 0 ${x + r * 0.99} ${top + r * 0.012}`} stroke={c.rim} strokeWidth={w * 0.03} fill="none" />
      <path d={`M${x - r * 0.99} ${top + r * 0.045}A${r} ${r * 0.25} 0 0 0 ${x + r * 0.99} ${top + r * 0.045}`} stroke={INKH} strokeWidth={w * 0.008} fill="none" opacity=".5" />
    </g>
  );
};
export const Steam: React.FC<{t: number; x: number; y: number; w: number; o?: number; n?: number; h?: number}> = ({t, x, y, w, o = 0.8, n = 4, h = 150}) => (
  <g fill="none" strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.32 + i / n) % 1,
        X = x + (i / Math.max(1, n - 1) - 0.5) * w,
        Y = y - q * h * 0.7,
        d = `M${X} ${Y}q${16 + 8 * sn(t, 2, i * 0.3)} ${-h * 0.14} 0 ${-h * 0.28}t0 ${-h * 0.28}`;
      return (
        <g key={i} opacity={o * Math.sin(q * Math.PI)}>
          <path d={d} stroke="#ffb27a" strokeWidth={17} opacity=".5" />
          <path d={d} stroke="#fff" strokeWidth={11} />
        </g>
      );
    })}
  </g>
);
export const Cube: React.FC<{x: number; y: number; r: number; a?: number; o?: number}> = ({x, y, r, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 40})`} opacity={o} stroke="#3c8fbd" strokeWidth={4.5} strokeLinejoin="round">
    <path d="M-34 -18L0 -36L34 -18V20L0 38L-34 20Z" fill="url(#hCube)" />
    <path d="M-34 -18L0 0L34 -18M0 0V38" fill="none" strokeWidth={3.4} />
    <path d="M-24 -4L-24 14M-16 0V10" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
  </g>
);
/** drops thrown up when something falls into water at moment a */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string; seed?: number}> = ({t, a, x, y, r = 200, n = 26, c = '#bdf0fb', seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > 1.25) return null;
  const crown = cl(1 - d / 0.42);
  return (
    <g strokeLinejoin="round">
      {crown > 0 && (
        <path
          d={`M${x - r * 0.62} ${y}` + [...Array(7)].map((_, i) => `Q${x - r * 0.62 + r * 0.177 * (i + 0.2)} ${y - r * (0.5 + 0.6 * rnd(i + seed)) * Math.sin(Math.min(1, d / 0.2) * 1.57) * crown} ${x - r * 0.62 + r * 0.177 * (i + 1)} ${y - r * 0.14 * crown}`).join('') + `L${x + r * 0.62} ${y}Z`}
          fill={c}
          stroke="#4aa9c9"
          strokeWidth={4}
          opacity=".92"
        />
      )}
      {[...Array(n)].map((_, i) => {
        const vx = (rnd(i * 3 + seed) - 0.5) * r * 4,
          vy = -r * (2.6 + 3.4 * rnd(i * 7 + seed)),
          Y = y + vy * d + r * 5.6 * d * d;
        return Y > y + 30 ? null : <path key={i} transform={`translate(${x + vx * d} ${Y}) rotate(${(Math.atan2(vx, -(vy + r * 11 * d)) * 180) / Math.PI}) scale(${Math.min(r, 150) * (0.03 + 0.05 * rnd(i * 5 + seed))})`} d="M0-1.5C.5-.5 .9 0 .9.4A.9.9 0 0 1-.9.4C-.9 0-.5-.5 0-1.5Z" fill={c} stroke="#4aa9c9" strokeWidth={0.22} />;
      })}
    </g>
  );
};
export const Bubbles: React.FC<{t: number; x: number; y: number; w: number; h: number; n?: number; r?: number; v?: number; c?: string; seed?: number}> = ({t, x, y, w, h, n = 14, r = 12, v = 0.3, c = '#ffffff', seed = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * v * (0.6 + 0.8 * rnd(i * 3 + seed)) + rnd(i + seed)) % 1,
        R = r * (0.4 + rnd(i * 5 + seed));
      return (
        <g key={i} transform={`translate(${x + rnd(i * 7 + seed) * w + sn(t, 1.6, rnd(i)) * 8} ${y - q * h})`} opacity={Math.sin(q * Math.PI) ** 0.5 * 0.95}>
          <circle r={R} fill={c} fillOpacity=".28" stroke={c} strokeWidth={2.6} />
          <circle cx={-R * 0.35} cy={-R * 0.35} r={R * 0.24} fill="#fff" />
        </g>
      );
    })}
  </g>
);

/* ------------------------------------------------ words and props ------------------------------------------------ */
/** what somebody says. x, y = their mouth; the balloon sits dx, dy away */
export const Say: React.FC<{t: number; a: number; b?: number; x: number; y: number; dx?: number; dy?: number; s?: number; c?: string; edge?: string; shake?: number; children: string}> = ({t, a, b = 1e9, x, y, dx = 0, dy = -160, s = 54, c = '#fff', edge = NAVY, shake = 0, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.3) * (1 - pr(t, b - 0.18, b, ei)),
    w = children.length * s * 0.64 + s * 1.5,
    h = s * 1.95,
    X = dx + (shake ? Math.sin(t * 50) * shake : 0),
    g = Math.atan2(dy, dx),
    nx = -Math.sin(g) * s * 0.34,
    ny = Math.cos(g) * s * 0.34;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.max(p, 0)}) rotate(${sn(t, 2.9) * 0.9})`} strokeLinejoin="round">
      <path d={`M${dx * 0.18} ${dy * 0.18}L${X + nx} ${dy + ny}L${X - nx} ${dy - ny}Z`} fill={c} stroke={edge} strokeWidth={s * 0.22} />
      <rect x={X - w / 2} y={dy - h / 2} width={w} height={h} rx={h * 0.42} fill={c} stroke={edge} strokeWidth={s * 0.12} />
      <path d={`M${dx * 0.18} ${dy * 0.18}L${X + nx} ${dy + ny}L${X - nx} ${dy - ny}Z`} fill={c} />
      <text x={X} y={dy + s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={edge}>
        {children}
      </text>
    </g>
  );
};
/** a neat name plate */
export const Plate: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 40, c = '#fff', fg = NAVY, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.32) * (1 - pr(t, b - 0.18, b, ei)),
    w = children.length * s * 0.6 + s * 1.4;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.max(p, 0)})`}>
      <rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.7} rx={s * 0.5} fill={c} stroke={NAVY} strokeWidth={s * 0.12} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};
/** a reading: the number a thermometer gives */
export const Reading: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 150, c = '#e5261f', children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.36) * (1 - pr(t, b - 0.18, b, ei)),
    w = children.length * s * 0.56 + s * 0.8;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.max(p, 0)}) rotate(${sn(t, 3.4) * 0.7})`}>
      <rect x={-w / 2 + 8} y={-s * 0.72 + 12} width={w} height={s * 1.44} rx={s * 0.3} fill="#20304a" opacity=".18" />
      <rect x={-w / 2} y={-s * 0.72} width={w} height={s * 1.44} rx={s * 0.3} fill="#fffdf6" stroke={NAVY} strokeWidth={s * 0.06} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
/** the detective's glass: what is inside it is drawn by children, around 0,0 */
export const Lens: React.FC<{x: number; y: number; r: number; s?: number; a?: number; id: string; children?: any}> = ({x, y, r, s = 1, a = 45, id, children}) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={r * 0.08} cy={r * 0.12} rx={r * 1.1} ry={r * 1.1} fill="#20304a" opacity=".16" />
      <g transform={`rotate(${a})`} stroke={INKH} strokeWidth={r * 0.03}>
        <rect x={r * 1.0} y={-r * 0.09} width={r * 0.3} height={r * 0.18} fill="url(#hSteel)" />
        <rect x={r * 1.26} y={-r * 0.14} width={r * 1.05} height={r * 0.28} rx={r * 0.13} fill="url(#hTang)" />
        <path d={`M${r * 1.4} ${-r * 0.05}H${r * 2.1}`} stroke="#fff" strokeWidth={r * 0.05} opacity=".6" />
      </g>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle r={r} fill="#fff4e2" />
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle r={r * 1.02} fill="none" stroke={INKH} strokeWidth={r * 0.15} />
      <circle r={r * 1.02} fill="none" stroke="#f3c34a" strokeWidth={r * 0.095} />
      <path d={`M${-r * 0.78} ${-r * 0.3}A${r * 0.84} ${r * 0.84} 0 0 1 ${-r * 0.3} ${-r * 0.78}`} stroke="#fff" strokeWidth={r * 0.07} fill="none" opacity=".9" />
    </g>
  );
export const Clock: React.FC<{x: number; y: number; r: number; turn: number; t: number; ring?: number}> = ({x, y, r, turn, t, ring = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100}) rotate(${ring * Math.sin(t * 40) * 5})`} stroke={INKH} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 58} 84L${d * 74} 108`} strokeWidth={14} />
        <path d={`M${d * 24} -100Q${d * 34} -138 ${d * 74} -118Q${d * 104} -92 ${d * 80} -62Z`} fill="url(#hTang)" />
      </g>
    ))}
    <circle r={100} fill="#fffdf6" />
    <path d={`M0 0L0 -76A76 76 0 ${(((turn % 1) + 1) % 1) > 0.5 ? 1 : 0} 1 ${Math.sin(turn * Math.PI * 2) * 76} ${-Math.cos(turn * Math.PI * 2) * 76}Z`} fill="#ffd9a0" stroke="none" />
    {[...Array(12)].map((_, i) => (
      <path key={i} d={`M0 -88V${i % 3 ? -80 : -70}`} stroke={NAVY} strokeWidth={i % 3 ? 4 : 7} transform={`rotate(${i * 30})`} />
    ))}
    <path d="M0 0V-68" stroke="#e5261f" strokeWidth={8} transform={`rotate(${turn * 360})`} />
    <circle r={9} fill={NAVY} stroke="none" />
    <path d="M-66 -50A84 84 0 0 1 -30 -78" stroke="#fff" strokeWidth={8} fill="none" />
  </g>
);
export const Gavel: React.FC<{x: number; y: number; s?: number; a: number}> = ({x, y, s = 1, a}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKH} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={6} rx={92} ry={20} fill="#a9692f" />
    <ellipse cy={-8} rx={92} ry={20} fill="url(#hWood)" />
    <g transform={`translate(190 -30) rotate(${a})`}>
      <rect x={-190} y={-11} width={200} height={22} rx={11} fill="url(#hWood)" />
      <g transform="translate(-190 0)">
        <rect x={-40} y={-66} width={80} height={132} rx={14} fill="url(#hWood)" />
        <rect x={-46} y={-50} width={92} height={16} rx={6} fill="#f3c34a" />
        <rect x={-46} y={34} width={92} height={16} rx={6} fill="#f3c34a" />
        <path d="M-26 -24V24" stroke="#fff" strokeWidth={8} opacity=".5" strokeLinecap="round" />
      </g>
    </g>
  </g>
);
export const Paper: React.FC<{x: number; y: number; a: number; s?: number; f?: number}> = ({x, y, a, s = 1, f = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * f})`} stroke="#8fa3b5" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-36 -48H36V48H-36Z" fill="#fff" />
    <path d="M-22 -28H22M-22 -10H22M-22 8H14" stroke="#9db4c4" strokeWidth={5} />
  </g>
);
export const Pencil: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKH} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 0L-13 -34H13Z" fill="#ffe2b8" />
    <path d="M0 0L-5 -13H5Z" fill={INKH} />
    <rect x={-13} y={-184} width={26} height={150} fill="#ffcf2e" />
    <path d="M-4 -184V-34" stroke="#fff" strokeWidth={6} opacity=".7" />
    <rect x={-13} y={-200} width={26} height={16} fill="#cfdbe2" />
    <path d="M-13 -200Q-13 -222 0 -222Q13 -222 13 -200Z" fill="#ff8f9c" />
  </g>
);
/** a deck chair from the front, leaning back a little */
export const DeckChair: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[[-128, 0, -96, -262], [128, 0, 96, -262], [-104, 4, -122, -96], [104, 4, 122, -96]].map(([a, b, c, d], i) => (
      <g key={i}>
        <path d={`M${a} ${b}L${c} ${d}`} stroke={INKH} strokeWidth={21} />
        <path d={`M${a} ${b}L${c} ${d}`} stroke="#e8b57c" strokeWidth={11} />
      </g>
    ))}
    <clipPath id="deck">
      <path d="M-94 -258H94L112 -52Q0 -14 -112 -52Z" />
    </clipPath>
    <path d="M-94 -258H94L112 -52Q0 -14 -112 -52Z" fill="#fff" stroke={INKH} strokeWidth={7} />
    <g clipPath="url(#deck)">
      {[-2, 0, 2].map((i) => (
        <path key={i} d={`M${i * 40 - 18} -262H${i * 40 + 18}L${i * 47 + 21} 0H${i * 47 - 21}Z`} fill={TANG} />
      ))}
      <path d="M-94 -258H94V-240H-94Z" fill="#20304a" opacity=".14" />
    </g>
    <path d="M-108 -262H108" stroke={INKH} strokeWidth={21} />
    <path d="M-108 -262H108" stroke="#f3cd9a" strokeWidth={11} />
  </g>
);
export const Drink: React.FC<{x: number; y: number; s?: number; t: number; level?: number}> = ({x, y, s = 1, t, level = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.2) * 2})`} stroke={INKH} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M10 -96L38 -156L64 -150" stroke={INKH} strokeWidth={13} fill="none" />
    <path d="M10 -96L38 -156L64 -150" stroke="#ff7a9c" strokeWidth={6} fill="none" />
    <path d="M-34 -100H34L24 0H-24Z" fill="#eafaff" fillOpacity=".85" />
    <path d={`M${-24 - 8 * level} ${-82 * level}H${24 + 8 * level}L22 -4H-22Z`} fill="#ffc23a" stroke="none" />
    <circle cx={-34} cy={-100} r={21} fill="#ff9a2a" />
    <path d="M-34 -118V-82M-52 -100H-16" stroke="#fff3c4" strokeWidth={4} />
    <path d="M-20 -70L-16 -22" stroke="#fff" strokeWidth={6} opacity=".8" />
  </g>
);
export const Grapes: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 1.4) * 3})`} stroke={INKH} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 -58Q4 -84 20 -94" stroke="#6b8a3a" strokeWidth={11} fill="none" />
    <path d="M4 -70Q-36 -102 -58 -66Q-28 -50 4 -70Z" fill="#7cc35a" />
    {[[-42, -44], [-14, -48], [16, -48], [42, -42], [-54, -20], [-28, -20], [0, -22], [28, -20], [54, -18], [-34, 6], [-8, 6], [20, 6], [42, 4], [-16, 30], [10, 32], [-2, 54]].map(([a, b], i) => (
      <g key={i}>
        <circle cx={a} cy={b} r={19} fill="url(#hGrape)" />
        <ellipse cx={a - 6} cy={b - 7} rx={5} ry={3.6} fill="#fff" stroke="none" opacity=".8" />
      </g>
    ))}
  </g>
);
export const Cup: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKH} strokeWidth={6} strokeLinejoin="round">
    <Steam t={t} x={0} y={-110} w={60} n={3} h={130} />
    <path d="M52 -88Q104 -90 98 -50Q92 -18 44 -24" fill="none" strokeWidth={22} />
    <path d="M52 -88Q104 -90 98 -50Q92 -18 44 -24" fill="none" stroke="#fff" strokeWidth={11} />
    <path d="M-60 -104H60Q60 -20 34 0H-34Q-60 -20 -60 -104Z" fill="url(#hWhite)" />
    <ellipse cy={-104} rx={60} ry={14} fill="#c98a4a" />
    <path d="M-58 -70Q0 -56 58 -70L55 -50Q0 -36 -55 -50Z" fill={TANG} stroke="none" />
  </g>
);

/* the little lamps of the skin, where they stand in the painting: x, y, r */
const LAMPS: [number, number, number][] = [[132, 528, 64], [75, 303, 31], [160, 263, 37], [248, 337, 32], [303, 391, 18], [388, 351, 33], [434, 409, 19], [497, 444, 17], [550, 409, 30], [600, 482, 15], [660, 483, 20], [481, 571, 40], [225, 677, 46], [614, 679, 39], [22, 638, 45], [1232, 606, 24], [1341, 556, 31], [1414, 485, 40], [1504, 536, 23], [1577, 475, 35], [1682, 413, 32], [1801, 535, 64], [1709, 688, 46], [1907, 640, 43]];
export const LampLights: React.FC<{t: number; on: (i: number, x: number) => number}> = ({t, on}) => (
  <g>
    {LAMPS.map(([x, y, r], i) => {
      const k = cl(on(i, x));
      return k <= 0.02 ? null : (
        <g key={i} opacity={k}>
          <circle cx={x} cy={y} r={r * (2.5 + 0.2 * sn(t, 0.3, i * 0.17))} fill="#fff27a" opacity=".32" />
          <circle cx={x} cy={y} r={r * 1.5} fill="#ffe94a" opacity=".5" />
          <circle cx={x} cy={y} r={r * 0.96} fill="#fff9c0" stroke="#ff9a1a" strokeWidth={r * 0.12} />
          {[...Array(8)].map((_, q) => (
            <rect key={q} x={-r * 0.06} y={-r * (1.95 + 0.14 * sn(t, 0.34, q * 0.3))} width={r * 0.12} height={r * 0.5} rx={r * 0.06} fill="#ff9a1a" transform={`translate(${x} ${y}) rotate(${q * 45 + 22})`} />
          ))}
          <g transform={`translate(${x} ${y + r * 0.04})`} stroke={INKH} strokeWidth={r * 0.09} fill="none" strokeLinecap="round">
            <path d={`M${-r * 0.42} ${-r * 0.14}v${r * 0.22}M${r * 0.42} ${-r * 0.14}v${r * 0.22}`} />
            <ellipse cx={0} cy={r * 0.34} rx={r * 0.14} ry={r * 0.18} fill={INKH} stroke="none" />
          </g>
        </g>
      );
    })}
  </g>
);
/** ring window that opens on another place (or shuts, when p goes back to 0) */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string; soft?: number}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={36 * (1 - p) + 10} />
    </g>
  );
export const Flash: React.FC<{t: number; a: number; d?: number; c?: string}> = ({t, a, d = 0.35, c = '#fff'}) => (t < a || t > a + d ? null : <rect width={1920} height={1080} fill={c} opacity={(1 - (t - a) / d) * 0.95} />);
/** the school gates of his dream: they slam shut across the painted path. p = 0 open, 1 shut */
export const Gates: React.FC<{p: number; t: number}> = ({p}) => (
  <g>
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${960 + d * 780 * (1 - p)} 0)`} stroke="#4a5a6a" strokeWidth={7} strokeLinejoin="round">
        <g transform={`scale(${d} 1)`}>
          <rect x={6} y={420} width={700} height={520} fill="#ffffff" fillOpacity=".12" stroke="none" />
          {[...Array(13)].map((_, i) => (
            <rect key={i} x={34 + i * 52} y={350 - Math.sin((i / 12) * Math.PI) * -30} width={20} height={590} rx={9} fill="url(#hWhite)" />
          ))}
          <rect x={6} y={440} width={700} height={34} rx={8} fill="url(#hWhite)" />
          <rect x={6} y={880} width={700} height={40} rx={8} fill="url(#hWhite)" />
          <rect x={6} y={400} width={30} height={545} rx={8} fill="url(#hWhite)" />
        </g>
      </g>
    ))}
    {p > 0.98 && (
      <g transform="translate(960 660)" stroke={INKH} strokeWidth={7} strokeLinejoin="round">
        <path d="M-34 0V-30Q-34 -66 0 -66Q34 -66 34 -30V0" fill="none" stroke={INKH} strokeWidth={28} />
        <path d="M-34 0V-30Q-34 -66 0 -66Q34 -66 34 -30V0" fill="none" stroke="#e3edf3" strokeWidth={15} />
        <rect x={-58} y={-8} width={116} height={94} rx={18} fill="url(#hTang)" />
        <circle cy={32} r={13} fill={INKH} />
        <path d="M0 34V60" strokeWidth={12} strokeLinecap="round" />
      </g>
    )}
  </g>
);
export const Specs: React.FC<{w: number; glint?: number}> = ({w, glint = 0}) => (
  <g transform={`scale(${w / 100})`} stroke={INKH} strokeWidth={6} fill="none" strokeLinecap="round">
    {[-1, 1].map((d) => (
      <g key={d}>
        <circle cx={d * 27} r={22} fill="#dff5ff" fillOpacity=".35" />
        <path d={`M${d * 49} -4L${d * 62} -10`} />
      </g>
    ))}
    <path d="M-6 -4Q0 -10 6 -4" />
    {glint > 0 && (
      <g stroke="none">
        <Spark x={40} y={-14} r={34 * glint} c="#ffffff" />
      </g>
    )}
  </g>
);

/* ------------------------------------------------ the courtroom ------------------------------------------------ */
const RAILS =
  [[137, 1012], [194, 1011], [252, 1008], [306, 1000], [351, 990], [381, 978]]
    .map(([x, b]) => {
      const w: [number, number][] = [[815, 14], [838, 13], [848, 10], [860, 9], [900, 12.5], [930, 13], [b - 28, 9], [b - 22, 11], [b - 14, 15], [b, 15]];
      return 'M' + [...w.map(([y, h]) => `${x - h} ${y}`), ...[...w].reverse().map(([y, h]) => `${x + h} ${y}`)].join('L') + 'Z';
    })
    .join('') + 'M106 802L250 797L330 790L372 780L409 780V797L370 812L300 821L200 827H112L105 814Z';
/** the courtroom. left and right stand inside the two painted witness stands, behind their rails */
export const Court: React.FC<{t: number; v: View; left?: any; right?: any; duck?: 'calm' | 'shock'; nod?: number; lx?: number; children?: any}> = ({t, v, left, right, duck = 'calm', nod = 0, lx = sn(t, 2.9), children}) => (
  <Place id="court" v={v} d={1}>
    <clipPath id="benchTop">
      <rect x={600} y={0} width={720} height={603} />
    </clipPath>
    <g clipPath="url(#benchTop)">
      <Duck t={t} x={872} y={616 + nod * 20} s={1.35} wig ring={false} lx={lx} shock={duck === 'shock'} />
    </g>
    {left}
    {right}
    <clipPath id="standL">
      <path d={RAILS} />
    </clipPath>
    <clipPath id="standR">
      <path d={RAILS} transform="translate(1920 0) scale(-1 1)" />
    </clipPath>
    {left && (
      <g clipPath="url(#standL)">
        <Pic id="court" x={-96} y={-54} w={2112} />
      </g>
    )}
    {right && (
      <g clipPath="url(#standR)">
        <Pic id="court" x={-96} y={-54} w={2112} />
      </g>
    )}
    {children}
  </Place>
);

/* ------------------------------------------------ the kitchen counter ------------------------------------------------ */
export const KX = 1120,
  KS = 288,
  SIDEW = 250,
  MIDW = 310;
export const potAt = (k: Pot): [number, number, number] => (k === 'mid' ? [KX, 1030, MIDW] : [KX + (k === 'warm' ? -KS : KS), 1010, SIDEW]);
/** one bowl on the island, with whatever sits in it as children */
export const Bowl: React.FC<{t: number; kind: Pot; dx?: number; fill?: number; children?: any; glass?: boolean; steam?: number; cubes?: number; veil?: boolean}> = ({t, kind, dx = 0, fill = 1, children, glass, steam = 0, cubes = 0, veil}) => {
  const [x, y, w] = potAt(kind),
    X = x + dx,
    top = bowlTop(y, w);
  return (
    <g>
      <BowlBack t={t} x={X} y={y} w={w} kind={kind} fill={fill} />
      {cubes > 0 &&
        [-62, 4, 66].map((c, i) => {
          const q = cl(cubes * 3 - i);
          return q <= 0 ? null : <Cube key={i} x={X + c} y={mix(top - 420, top + 6 + (i % 2) * 12, q * q) + sn(t, 1.9, i * 0.3) * 4} r={33} a={(i - 1) * 14 + sn(t, 2.6, i * 0.4) * 6} />;
        })}
      {children}
      {veil && (
        <g>
          <path d={`M${X - w * 0.43} ${top + w * 0.05}A${w * 0.43} ${w * 0.09} 0 0 0 ${X + w * 0.43} ${top + w * 0.05}Q${X} ${top + w * 0.02} ${X - w * 0.43} ${top + w * 0.05}Z`} fill={POT[kind].water} opacity=".72" />
          <ellipse cx={X + (kind === 'warm' ? -34 : 34)} cy={top + w * 0.05} rx={54 + sn(t, 1.3) * 4} ry={9} fill="none" stroke="#fff" strokeWidth={3.4} />
        </g>
      )}
      <BowlFront x={X} y={y} w={w} kind={kind} glass={glass} />
      {steam > 0 && <Steam t={t} x={X} y={top - 4} w={120} o={steam * 0.9} h={170} />}
    </g>
  );
};
export type {Mood};
export {Txt, eo};
