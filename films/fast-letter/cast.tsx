// The cast and props of "How Did a Letter Outrun an Army?". Bolad and the horse are painted (pictures.json); the letter, the map, the paiza and every small prop are drawn here so they can act.
import React from 'react';
import {Face, Glow, Spark, Txt, back, blink, cl, eio, eo, fontFamily, makePeople, mix, pr, rnd, sn, type Mood, type Person} from '@kit';

export const INK = '#3a1a10'; // the warm dark outline of the paintings
export const CREAM = '#fff3d6';
export const CRIMSON = '#c8323a';
export const SAFFRON = '#f39a1e';
export const ROYAL = '#2f5fb3';
export const GOLDC = '#f3c13a';
const skin = {skin: '#e7a36f', brow: '#22161a', lips: '#8a3a32'};
const PEOPLE = {
  bolad_proud: {face: [457, 194, 23], ...skin, size: 0.85},
  bolad_gallop: {face: [958, 184, 20], ...skin, size: 0.72},
  bolad_reach: {face: [963, 178, 20], ...skin, size: 0.72},
  bolad_tired: {face: [750, 228, 29], ...skin, size: 0.95},
  bolad_home: {face: [452, 204, 33], ...skin, size: 1.05},
  horse_tired: {face: [0, 0, 1], ...skin, size: 0.0001, mouth: false},
  horse_fresh: {face: [0, 0, 1], ...skin, size: 0.0001, mouth: false},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'bolad_proud');
/* where the hands are, in the pictures' own pixels */
export const HAND = {
  gallop: [835, 318] as [number, number], // right hand flat on the chest
  reach: [1296, 214] as [number, number], // open palm, stretched forward
  proud: [78, 112] as [number, number], // raised palm
  tired: [372, 222] as [number, number], // waving hand
  home: [452, 498] as [number, number], // cupped hands
};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** gradients shared by the props; one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="fScroll" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#d8b878" />
      <stop offset=".3" stopColor="#fff6dc" />
      <stop offset=".55" stopColor="#fbe9bf" />
      <stop offset="1" stopColor="#c9a263" />
    </linearGradient>
    <radialGradient id="fWax" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#ff7a6a" />
      <stop offset=".45" stopColor="#d02a32" />
      <stop offset="1" stopColor="#7a1018" />
    </radialGradient>
    <linearGradient id="fRib" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ef5a52" />
      <stop offset="1" stopColor="#9c1c26" />
    </linearGradient>
    <linearGradient id="fGold" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3b0" />
      <stop offset=".35" stopColor="#f7c742" />
      <stop offset=".7" stopColor="#d48d14" />
      <stop offset="1" stopColor="#8a5208" />
    </linearGradient>
    <linearGradient id="fParch" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff4d6" />
      <stop offset="1" stopColor="#f2d9a4" />
    </linearGradient>
    <radialGradient id="fParchV" cx=".5" cy=".5" r=".75">
      <stop offset=".6" stopColor="#c58a3a" stopOpacity="0" />
      <stop offset="1" stopColor="#c58a3a" stopOpacity=".45" />
    </radialGradient>
    <linearGradient id="fLeather" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c98a4e" />
      <stop offset="1" stopColor="#7a4420" />
    </linearGradient>
    <linearGradient id="fSilk" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff7f8a" />
      <stop offset=".5" stopColor="#d6304a" />
      <stop offset="1" stopColor="#8e1630" />
    </linearGradient>
    <linearGradient id="fBlue" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#6c9cf0" />
      <stop offset="1" stopColor="#1f3f8a" />
    </linearGradient>
    <linearGradient id="fPorc" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#c9d8ea" />
      <stop offset=".35" stopColor="#ffffff" />
      <stop offset="1" stopColor="#a9bdd6" />
    </linearGradient>
    <linearGradient id="fCush" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ef5a52" />
      <stop offset="1" stopColor="#a11f2b" />
    </linearGradient>
    <linearGradient id="fSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe7a8" stopOpacity="0" />
      <stop offset="1" stopColor="#ffb35a" stopOpacity=".55" />
    </linearGradient>
  </defs>
);

/* ---------------- the letter: a rolled scroll standing on its end ----------------
   x, y = the middle of its bottom end; s = size (1 is 230 px tall); a = lean in degrees.
   mood and look as for a face; crack = how far the seal has split; dust = how travelled it looks */
export const Letter: React.FC<{
  t: number; x: number; y: number; s?: number; a?: number; mood?: Mood; lx?: number; ly?: number; crack?: number; dust?: number; squash?: number; o?: number; shut?: number; glint?: number; seed?: number; shadow?: boolean;
}> = ({t, x, y, s = 1, a = 0, mood = 'calm', lx = 0, ly = 0, crack = 0, dust = 0, squash = 0, o = 1, shut = 0, glint = 0, seed = 1, shadow = true}) => {
  if (o <= 0 || s <= 0) return null;
  const st = 1 + sn(t, 2.6, seed) * 0.012 - squash * 0.18,
    w = 64,
    H = 230;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) scale(${s})`}>
      {shadow && <ellipse cx={0} cy={4} rx={w * 1.25} ry={11} fill="#4a2410" opacity={0.28} />}
      <g transform={`rotate(${a}) scale(${1 + squash * 0.12} ${st})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
        {/* body of the roll */}
        <path d={`M${-w} ${-H + 14}V-12Q${-w} 6 0 6Q${w} 6 ${w} -12V${-H + 14}Z`} fill="url(#fScroll)" />
        {/* the last turn of paper, curling off one side */}
        <path d={`M${w} ${-H + 30}Q${w + 16} ${-H + 60} ${w + 8} ${-H + 110}Q${w + 2} ${-H + 150} ${w} -40`} fill="#f7e2b0" strokeWidth={3} />
        {dust > 0 && (
          <g opacity={dust} stroke="none">
            <ellipse cx={-30} cy={-40} rx={22} ry={12} fill="#b98a52" opacity={0.35} />
            <ellipse cx={26} cy={-150} rx={16} ry={9} fill="#b98a52" opacity={0.3} />
            <path d={`M${-w + 6} -90l26 8M${w - 30} -60l20 -10M-10 -195l16 12`} stroke="#a77a44" strokeWidth={3} opacity={0.7} />
          </g>
        )}
        {/* top end: the spiral of the roll */}
        <ellipse cx={0} cy={-H + 14} rx={w} ry={16} fill="#fff8e6" />
        <path d={`M0 ${-H + 14}m-6 0a6 4 0 1 1 12 0a14 8 0 1 1 -28 0a24 12 0 1 1 48 0a34 14 0 1 1 -68 0`} fill="none" stroke="#c9a263" strokeWidth={2.6} />
        {/* shine */}
        <path d={`M${-w + 16} ${-H + 44}V-30`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.55} fill="none" />
        {/* the ribbon and the seal */}
        <path d={`M${-w} -86Q0 -74 ${w} -86V-64Q0 -52 ${-w} -64Z`} fill="url(#fRib)" strokeWidth={3} />
        <path d="M-6 -60L-22 -16L-10 -20L-4 -8L4 -56M6 -60L22 -18L10 -22L4 -10" fill="url(#fRib)" strokeWidth={3} />
        <g transform="translate(0 -72)">
          {crack <= 0 ? (
            <Seal r={30} />
          ) : (
            <g>
              <g transform={`translate(${-crack * 10} ${crack * 4}) rotate(${-crack * 14})`}>
                <clipPath id="sealL">
                  <path d="M-60 -60H2L-6 -20L6 6L-4 60H-60Z" />
                </clipPath>
                <g clipPath="url(#sealL)">
                  <Seal r={30} />
                </g>
              </g>
              <g transform={`translate(${crack * 10} ${crack * 6}) rotate(${crack * 16})`}>
                <clipPath id="sealR">
                  <path d="M60 -60H2L-6 -20L6 6L-4 60H60Z" />
                </clipPath>
                <g clipPath="url(#sealR)">
                  <Seal r={30} />
                </g>
              </g>
            </g>
          )}
        </g>
        {/* face */}
        <g transform="translate(-2 -152)" stroke="none">
          <ellipse cx={-36} cy={22} rx={11} ry={6} fill="#ff8a7a" opacity={0.45} />
          <ellipse cx={34} cy={22} rx={11} ry={6} fill="#ff8a7a" opacity={0.45} />
          <Face t={t} r={98} mood={mood} lx={lx} ly={ly} skin="#fcefcb" ink={INK} seed={seed} gap={0.3} shut={shut} />
        </g>
      </g>
      {glint > 0 && <Spark x={-30} y={-150} r={34 * glint} c="#fffbe0" />}
    </g>
  );
};
/** the Khan's wax seal; a pattern only, no real script */
export const Seal: React.FC<{r: number}> = ({r}) => (
  <g>
    <path
      d={[...Array(16)].map((_, i) => {
        const g = (i / 16) * Math.PI * 2,
          q = r * (1 + 0.09 * Math.sin(i * 2.7));
        return `${i ? 'L' : 'M'}${Math.cos(g) * q} ${Math.sin(g) * q}`;
      }).join('') + 'Z'}
      fill="url(#fWax)"
      stroke="#5a0c12"
      strokeWidth={r * 0.08}
      strokeLinejoin="round"
    />
    <circle r={r * 0.68} fill="none" stroke="#7a1018" strokeWidth={r * 0.08} />
    <circle r={r * 0.68} fill="none" stroke="#ff9a8a" strokeWidth={r * 0.03} opacity={0.6} transform={`translate(${-r * 0.04} ${-r * 0.05})`} />
    <path d={`M${-r * 0.35} ${-r * 0.3}h${r * 0.7}v${r * 0.6}h${-r * 0.7}zM0 ${-r * 0.3}v${r * 0.6}M${-r * 0.35} 0h${r * 0.7}`} fill="none" stroke="#7a1018" strokeWidth={r * 0.07} />
    <ellipse cx={-r * 0.38} cy={-r * 0.45} rx={r * 0.22} ry={r * 0.1} fill="#fff" opacity={0.5} transform={`rotate(-30 ${-r * 0.38} ${-r * 0.45})`} />
  </g>
);
/** a letter peeking out of a crimson coat: draw it over the painted chest */
export const Peek: React.FC<{t: number; x: number; y: number; s: number; a?: number; mood?: Mood; lx?: number; ly?: number}> = ({t, x, y, s, a = 0, mood = 'calm', lx = 0.6, ly = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <Letter t={t} x={0} y={0} s={s} mood={mood} lx={lx} ly={ly} shadow={false} />
    {/* the coat folded over the lower half */}
    <path
      d={`M${-80 * s} ${-120 * s}Q0 ${-98 * s} ${84 * s} ${-128 * s}L${92 * s} ${10 * s}H${-88 * s}Z`}
      fill={CRIMSON}
      stroke={INK}
      strokeWidth={4 * s}
      strokeLinejoin="round"
    />
    <path d={`M${-80 * s} ${-120 * s}Q0 ${-98 * s} ${84 * s} ${-128 * s}`} stroke="#e8b33a" strokeWidth={14 * s} fill="none" />
    <path d={`M${-60 * s} ${-80 * s}Q0 ${-66 * s} ${70 * s} ${-90 * s}`} stroke="#e0504a" strokeWidth={6 * s} fill="none" opacity={0.6} />
  </g>
);

/* ---------------- the paiza: a gold pass with a tiger and a pattern (no real script) ---------------- */
export const Paiza: React.FC<{t: number; x: number; y: number; s?: number; a?: number; shine?: number}> = ({t, x, y, s = 1, a = 0, shine = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    {shine > 0 && <Glow x={0} y={0} r={260} c="#fff1a8" o={shine} />}
    <g stroke="#6a3c06" strokeWidth={4} strokeLinejoin="round">
      <path d="M-62 -60A62 62 0 0 1 62 -60V120Q62 136 46 136H-46Q-62 136 -62 120Z" fill="url(#fGold)" />
      <path d="M-50 -58A50 50 0 0 1 50 -58V116Q50 124 42 124H-42Q-50 124 -50 116Z" fill="none" stroke="#a86a10" strokeWidth={3} />
      <circle cx={0} cy={-104} r={13} fill="none" stroke="url(#fGold)" strokeWidth={8} />
      <circle cx={0} cy={-104} r={13} fill="none" strokeWidth={2} />
      {/* tiger head */}
      <g transform="translate(0 -46)">
        <path d="M-30 -4Q-34 -30 -18 -30Q-8 -40 0 -36Q8 -40 18 -30Q34 -30 30 -4Q30 22 0 26Q-30 22 -30 -4Z" fill="#e7a320" />
        <path d="M-26 -26l-6 -10l12 4M26 -26l6 -10l-12 4" fill="#e7a320" />
        <path d="M-14 -8l8 3M14 -8l-8 3M-6 10q6 6 12 0M0 4v6M-20 -20q6 4 4 10M20 -20q-6 4 -4 10" fill="none" strokeWidth={3} />
      </g>
      {/* an unreadable pattern in place of writing */}
      {[0, 1, 2, 3].map((r) => (
        <path key={r} d={`M-34 ${8 + r * 28}q8 -10 16 0t16 0t16 0t16 0`} fill="none" stroke="#8a5208" strokeWidth={4} strokeLinecap="round" />
      ))}
      <path d="M-46 -64A50 50 0 0 1 20 -104" fill="none" stroke="#fffbe0" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
    </g>
    <Spark x={34 + sn(t, 1.3) * 4} y={-80} r={14 + 10 * Math.abs(sn(t, 1.1))} c="#fffbe0" />
  </g>
);

/* ---------------- the parchment map ----------------
   Its own grid: x = (lon - 12) * 19, y = (58 - lat) * 30. Not to scale, and it says so. */
export const MP = (lon: number, lat: number): [number, number] => [(lon - 12) * 19, (58 - lat) * 30];
export const KARA = MP(102.8, 47.2),
  HUNG = MP(19.5, 47.5);
const RAW: [number, number][] = [KARA, MP(95, 46), MP(87, 45), MP(80, 44), MP(72, 44.8), MP(64, 46.5), MP(55, 48.6), MP(47, 49.4), MP(38, 49.6), MP(30.5, 50.2), MP(24, 49), HUNG];
/* a smooth road through the RAW points, sampled finely */
const ROUTE: [number, number][] = (() => {
  const o: [number, number][] = [];
  for (let i = 0; i < RAW.length - 1; i++) {
    const p0 = RAW[Math.max(0, i - 1)],
      p1 = RAW[i],
      p2 = RAW[i + 1],
      p3 = RAW[Math.min(RAW.length - 1, i + 2)];
    for (let k = 0; k < 16; k++) {
      const u = k / 16,
        f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u);
      o.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  o.push(HUNG);
  return o;
})();
const CUM = ROUTE.reduce<number[]>((acc, p, i) => (i ? [...acc, acc[i - 1] + Math.hypot(p[0] - ROUTE[i - 1][0], p[1] - ROUTE[i - 1][1])] : [0]), []);
const TOTAL = CUM[CUM.length - 1];
/** a point on the road: f = 0 at Karakorum, 1 in Hungary */
export const onRoute = (f: number): [number, number] => {
  const L = cl(f) * TOTAL;
  let i = 1;
  while (i < CUM.length - 1 && CUM[i] < L) i++;
  const q = (L - CUM[i - 1]) / (CUM[i] - CUM[i - 1] || 1);
  return [mix(ROUTE[i - 1][0], ROUTE[i][0], q), mix(ROUTE[i - 1][1], ROUTE[i][1], q)];
};
const routeD = (f0: number, f1: number) => {
  const n = 120,
    o: string[] = [];
  for (let i = 0; i <= n; i++) {
    const [x, y] = onRoute(mix(f0, f1, i / n));
    o.push(`${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return o.join('');
};
export const NSTATION = 170; // about 6,000 km / 35 km
const Mountain: React.FC<{x: number; y: number; s?: number; snow?: boolean}> = ({x, y, s = 1, snow = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#7a4a22" strokeWidth={3} strokeLinejoin="round">
    <path d="M-46 0L-14 -52L4 -26L20 -44L50 0Z" fill="#d9b27a" />
    <path d="M-14 -52L-4 0M20 -44L14 0" fill="none" strokeWidth={2} opacity={0.6} />
    {snow && <path d="M-24 -36L-14 -52L-4 -36L-10 -32L-14 -38L-18 -32Z" fill="#fffaf0" strokeWidth={2} />}
  </g>
);
const Dune: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#c9853a" strokeWidth={3} strokeLinecap="round">
    <path d="M-40 0Q-20 -20 0 -8Q16 -22 40 0" />
    <path d="M-30 12Q-10 0 10 10" opacity={0.6} />
  </g>
);
const Tuft: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-14 0Q-12 -12 -16 -20M-4 0Q-2 -16 -2 -26M6 0Q8 -12 14 -20" fill="none" stroke="#8a9a3a" strokeWidth={3} strokeLinecap="round" />
);
/** a small rider drawn as a mark on the map, in ink; dir 1 rides right */
export const Token: React.FC<{x: number; y: number; s?: number; dir?: number; c?: string; t?: number; seed?: number}> = ({x, y, s = 1, dir = 1, c = '#a8242c', t = 0, seed = 0}) => {
  const b = Math.abs(sn(t, 0.32, seed)) * 3;
  return (
    <g transform={`translate(${x} ${y - b}) scale(${dir * s} ${s})`} fill={c} stroke="#4a0c10" strokeWidth={1.6} strokeLinejoin="round">
      <path d="M-16 -10Q-18 -18 -8 -18H10L18 -26L24 -22L18 -12Q16 -4 8 -4H-10Z" />
      <path d={`M-12 -6L${-16 + sn(t, 0.32, seed) * 4} 6M-4 -6L${-2 - sn(t, 0.32, seed) * 4} 6M6 -6L${8 + sn(t, 0.32, seed) * 4} 6M12 -6L${16 - sn(t, 0.32, seed) * 4} 6`} fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" />
      <path d="M-20 -14Q-28 -10 -26 -2" fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" />
      <path d="M-4 -18L-2 -30Q2 -36 6 -30L6 -18Z" />
      <circle cx={2} cy={-36} r={5} />
    </g>
  );
};
/** a yam station on the map: a tiny white tent that lights up */
export const StationDot: React.FC<{x: number; y: number; on: number; s?: number; t: number; i: number}> = ({x, y, on, s = 0.5, t, i}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.6 + 0.4 * pr(on, 0, 0.5, back))})`}>
    {on > 0 && <circle cy={-6} r={30} fill="#ffd24a" opacity={on * (0.35 + 0.15 * sn(t, 1.4, i * 0.13))} />}
    <path d="M-10 0V-8Q-10 -16 0 -18Q10 -16 10 -8V0Z" fill={on > 0.5 ? '#fffdf2' : '#e6cf9c'} stroke="#7a4a22" strokeWidth={2} />
    <rect x={-3} y={-7} width={6} height={7} fill={on > 0.5 ? CRIMSON : '#b89262'} />
  </g>
);
/** the whole parchment. route = how much of the road is inked (from Karakorum); lit = how many stations glow; wiggle = the longer road */
export const ParchMap: React.FC<{
  t: number; route?: number; lit?: number; wiggle?: number; labels?: boolean; cities?: boolean; east?: boolean; dim?: number; children?: any;
}> = ({t, route = 0, lit = 0, wiggle = 0, labels = true, cities = false, east = false, children}) => {
  const X0 = -120,
    X1 = 2340,
    Y0 = -80,
    Y1 = 880;
  return (
    <g>
      <rect x={X0 + 18} y={Y0 + 26} width={X1 - X0} height={Y1 - Y0} rx={20} fill="#6a3a14" opacity={0.25} />
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} rx={18} fill="url(#fParch)" stroke="#8a5a2a" strokeWidth={6} />
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} rx={18} fill="url(#fParchV)" />
      <rect x={X0 + 26} y={Y0 + 26} width={X1 - X0 - 52} height={Y1 - Y0 - 52} rx={10} fill="none" stroke="#b5843e" strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" />
      {/* the land, in ink marks */}
      {[MP(90, 48), MP(86, 47.4), MP(80, 42.5), MP(75, 41.6), MP(70, 39), MP(44, 42.6), MP(24, 47.6), MP(21, 48.8), MP(100, 50.5), MP(118, 44)].map(([x, y], i) => (
        <Mountain key={i} x={x} y={y} s={0.9 + rnd(i) * 0.4} />
      ))}
      {[MP(72, 34.5), MP(69, 35.5), MP(82, 30), MP(88, 29), MP(94, 31), MP(50, 33), MP(53, 36.4), MP(100, 33), MP(36, 39)].map(([x, y], i) => (
        <Mountain key={'s' + i} x={x} y={y} s={1 + rnd(i * 9) * 0.5} />
      ))}
      {[MP(83, 39), MP(87, 38.6), MP(79, 38.2), MP(59, 39), MP(55, 31), MP(62, 30), MP(40, 31)].map(([x, y], i) => (
        <Dune key={'d' + i} x={x} y={y} s={1.3} />
      ))}
      {/* a compass rose */}
      <g transform={`translate(${MP(24, 34)[0]} ${MP(24, 34)[1]})`} stroke="#7a4a22" strokeWidth={3} strokeLinejoin="round">
        <circle r={70} fill="none" strokeDasharray="4 8" />
        <path d="M0 -92L14 -14L92 0L14 14L0 92L-14 14L-92 0L-14 -14Z" fill="#f2d9a4" />
        <path d="M0 -92L14 -14L0 0ZM92 0L14 14L0 0ZM0 92L-14 14L0 0ZM-92 0L-14 -14L0 0Z" fill="#c8323a" />
        <circle r={10} fill="#f3c13a" />
      </g>
      {[MP(104, 43), MP(98, 42), MP(110, 42.4), MP(63, 42), MP(60, 41), MP(56, 40)].map(([x, y], i) => (
        <Dune key={i} x={x} y={y} s={1.2} />
      ))}
      {[...Array(40)].map((_, i) => {
        const [x, y] = MP(22 + rnd(i * 3) * 90, 45.5 + rnd(i * 7) * 9);
        return <Tuft key={i} x={x} y={y} s={0.9} />;
      })}
      <path d={`M${MP(49, 57)[0]} ${MP(49, 57)[1]}Q${MP(52, 52)[0]} ${MP(52, 52)[1]} ${MP(46, 49)[0]} ${MP(46, 49)[1]}T${MP(47.5, 46)[0]} ${MP(47.5, 46)[1]}`} fill="none" stroke="#5f9ac2" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      <path d={`M${MP(20, 49.8)[0]} ${MP(20, 49.8)[1]}Q${MP(19, 48)[0]} ${MP(19, 48)[1]} ${MP(19.6, 45.4)[0]} ${MP(19.6, 45.4)[1]}T${MP(22, 44)[0]} ${MP(22, 44)[1]}`} fill="none" stroke="#5f9ac2" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      {/* the road */}
      <path d={routeD(0, 1)} fill="none" stroke="#c49a5c" strokeWidth={4} strokeDasharray="3 14" strokeLinecap="round" opacity={0.7} />
      {route > 0 && <path d={routeD(0, route)} fill="none" stroke="#a8242c" strokeWidth={9} strokeDasharray="22 14" strokeLinecap="round" />}
      {wiggle > 0 && (
        <path
          d={(() => {
            const o: string[] = [];
            for (let i = 0; i <= 240 * wiggle; i++) {
              const f = i / 240,
                [x, y] = onRoute(f),
                w = Math.sin(f * 90) * 22 + Math.sin(f * 37) * 16;
              o.push(`${i ? 'L' : 'M'}${x} ${y + w}`);
            }
            return o.join('');
          })()}
          fill="none"
          stroke="#7a4a22"
          strokeWidth={5}
          strokeLinecap="round"
        />
      )}
      {/* the stations of the yam */}
      {[...Array(NSTATION)].map((_, i) => {
        const f = (i + 0.5) / NSTATION,
          [x, y] = onRoute(f);
        return <StationDot key={i} t={t} i={i} x={x} y={y} on={cl((lit - f) * 12)} />;
      })}
      {cities &&
        [
          ['Bukhara', MP(64.4, 39.8)],
          ['Nishapur', MP(58.8, 36.2)],
        ].map(([n, [x, y]]: any) => (
          <g key={n}>
            <circle cx={x} cy={y} r={11} fill="#7a4a22" />
            <Txt x={x + 22} y={y + 14} s={40} c="#5a3414" anchor="start">
              {n}
            </Txt>
          </g>
        ))}
      {east && (
        <g>
          {[
            ['China', MP(112, 39)],
            ['Persia', MP(50, 35)],
            ['Korea', MP(126.5, 38.5)],
          ].map(([n, [x, y]]: any) => (
            <Txt key={n} x={x} y={y} s={40} c="#5a3414">
              {n}
            </Txt>
          ))}
        </g>
      )}
      {/* Karakorum and Hungary */}
      <g transform={`translate(${KARA[0]} ${KARA[1]})`}>
        <Glow x={0} y={-10} r={90} c="#ffd86a" o={0.6 + 0.2 * sn(t, 1.6)} />
        <path d="M-26 0V-18Q-26 -40 0 -44Q26 -40 26 -18V0Z" fill="#fffdf2" stroke="#7a4a22" strokeWidth={3} />
        <path d="M-26 -22Q0 -30 26 -22" fill="none" stroke={CRIMSON} strokeWidth={5} />
        <path d="M0 -44V-74L22 -66L0 -58" fill={GOLDC} stroke="#7a4a22" strokeWidth={3} strokeLinejoin="round" />
        <rect x={-8} y={-16} width={16} height={16} fill={CRIMSON} stroke="#7a4a22" strokeWidth={2} />
      </g>
      <g transform={`translate(${HUNG[0]} ${HUNG[1]})`}>
        <path d="M0 0V-70L30 -60L0 -48" fill={CRIMSON} stroke="#4a0c10" strokeWidth={3} strokeLinejoin="round" />
      </g>
      {labels && (
        <g>
          <Txt x={KARA[0]} y={KARA[1] + 74} s={60} c="#4a2410">
            Karakorum
          </Txt>
          <Txt x={HUNG[0] + 40} y={HUNG[1] + 74} s={60} c="#4a2410">
            Hungary
          </Txt>
          <Txt x={X1 - 60} y={Y1 - 56} s={36} c="#8a5a2a" anchor="end">
            not to scale
          </Txt>
        </g>
      )}
      {children}
    </g>
  );
};
export const MAPW = [-120, 2340, -80, 880];

/* ---------------- small props ---------------- */
/** a cushion for the quriltai, with a face that can turn: look -1..1 */
export const Cushion: React.FC<{t: number; x: number; y: number; s?: number; look?: number; up?: number; seed?: number; o?: number}> = ({t, x, y, s = 1, look = 0, up = 0, seed = 0, o = 1}) => {
  if (o <= 0 || s <= 0) return null;
  const sh = blink(t, seed * 3.1) > 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cy={8} rx={86} ry={16} fill="#4a1a10" opacity={0.3} />
      <g transform={`translate(0 ${-up})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
        <path d="M-80 -8Q-86 -44 -70 -50Q0 -62 70 -50Q86 -44 80 -8Q84 6 70 8Q0 18 -70 8Q-84 6 -80 -8Z" fill="url(#fCush)" />
        <path d="M-66 -30Q0 -40 66 -30" fill="none" stroke={GOLDC} strokeWidth={7} />
        {[-80, 80].map((d) => (
          <path key={d} d={`M${d} 0l${d > 0 ? 12 : -12} 14l${d > 0 ? -8 : 8} 4Z`} fill={GOLDC} strokeWidth={2.4} />
        ))}
        <g transform={`translate(${look * 18} -16)`} stroke="none">
          {[-16, 16].map((d) =>
            sh ? (
              <path key={d} d={`M${d - 7} 0q7 4 14 0`} stroke={INK} strokeWidth={3} fill="none" />
            ) : (
              <g key={d}>
                <ellipse cx={d} cy={0} rx={8} ry={10} fill="#fff8ea" stroke={INK} strokeWidth={2} />
                <circle cx={d + look * 3.5} cy={1} r={4.4} fill={INK} />
              </g>
            ),
          )}
        </g>
      </g>
    </g>
  );
};
/** a silk banner with a horseman, hung from a gold rod; drop 0..1 lowers it out of the frame */
export const Banner: React.FC<{t: number; x: number; y: number; w?: number; h?: number; c?: string; drop?: number; seed?: number}> = ({t, x, y, w = 170, h = 420, c = CRIMSON, drop = 0, seed = 0}) => {
  const sw = sn(t, 3.2, seed) * 6;
  return (
    <g transform={`translate(${x} ${y + drop * 900})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <path d={`M0 -40V0`} stroke="#7a4a22" strokeWidth={5} />
      <path d={`M${-w / 2 - 14} 0H${w / 2 + 14}`} stroke="url(#fGold)" strokeWidth={14} strokeLinecap="round" />
      <path d={`M${-w / 2} 6H${w / 2}V${h}L${sw / 2} ${h - 40}L${-w / 2} ${h}Z`} fill={c} transform={`skewX(${sw * 0.3})`} />
      <path d={`M${-w / 2 + 12} 20H${w / 2 - 12}V${h - 26}L0 ${h - 58}L${-w / 2 + 12} ${h - 26}Z`} fill="none" stroke={GOLDC} strokeWidth={5} transform={`skewX(${sw * 0.3})`} />
      <g transform={`translate(${sw * 0.6} ${h * 0.45}) scale(${w / 90})`}>
        <Token x={0} y={10} s={1.4} c={GOLDC} t={t} seed={seed} />
      </g>
    </g>
  );
};
/** a small bird; mood 'sour' is offended */
export const Bird: React.FC<{t: number; x: number; y: number; s?: number; sour?: boolean; flip?: boolean}> = ({t, x, y, s = 1, sour, flip}) => {
  const f = Math.sin(t * 22);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <path d={`M-10 -6Q-30 ${-30 * f} -50 ${-36 * f}Q-36 0 -10 4Z`} fill="#3b6fd0" />
      <path d="M-44 0Q-20 -22 14 -14Q34 -10 36 0Q30 14 0 14Q-30 14 -44 0Z" fill="url(#fBlue)" />
      <path d="M-44 0L-66 -10L-60 6Z" fill="#244f9c" />
      <path d="M-10 6Q10 14 30 4" fill="none" stroke="#fff3e0" strokeWidth={5} />
      <path d="M36 -4L50 0L36 4Z" fill={SAFFRON} />
      <circle cx={22} cy={-4} r={5} fill="#fff" />
      <circle cx={23} cy={-4} r={2.6} fill={INK} stroke="none" />
      {sour && <path d="M14 -14L28 -9" strokeWidth={3.5} />}
      <path d={`M${10 - f * 6} -6Q${-10} ${-34 * f} ${-26} ${-40 * f}Q${-12} -2 ${10} 0Z`} fill="#4f84e6" />
    </g>
  );
};
/** a blue-and-white bowl with steam rising */
export const Bowl: React.FC<{t: number; x: number; y: number; s?: number; steam?: number}> = ({t, x, y, s = 1, steam = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.5 + i / 3) % 1;
      return (
        <path
          key={i}
          d={`M${-20 + i * 20} -40q${12 * Math.sin(q * 6 + i)} -30 0 -60t0 -60`}
          transform={`translate(0 ${-q * 40})`}
          fill="none"
          stroke="#fff"
          strokeWidth={8}
          strokeLinecap="round"
          opacity={steam * 0.7 * Math.sin(q * Math.PI)}
        />
      );
    })}
    <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <path d="M-70 -40Q-66 30 0 34Q66 30 70 -40Z" fill="url(#fPorc)" />
      <ellipse cx={0} cy={-40} rx={70} ry={14} fill="#f6efe0" />
      <ellipse cx={0} cy={-38} rx={58} ry={9} fill="#e9d6a8" stroke="none" />
      <path d="M-56 -14Q0 2 56 -14" fill="none" stroke={ROYAL} strokeWidth={6} />
      {[-36, 0, 36].map((d) => (
        <circle key={d} cx={d} cy={8} r={6} fill="none" stroke={ROYAL} strokeWidth={4} />
      ))}
    </g>
  </g>
);
/** a felt bed: a rolled mattress with a pillow */
export const Bed: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-90 0Q-96 -30 -80 -34H80Q96 -30 90 0Q86 12 70 12H-70Q-86 12 -90 0Z" fill="#f4ead4" />
    <path d="M-80 -20H80" stroke={CRIMSON} strokeWidth={8} />
    <path d="M-76 -40Q-80 -70 -50 -70H-10Q10 -70 6 -40Z" fill="url(#fBlue)" />
  </g>
);
/** a leather saddlebag; open 0..1 lifts its flap */
export const Saddlebag: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-80 -60H80V40Q80 70 50 70H-50Q-80 70 -80 40Z" fill="url(#fLeather)" />
    <path d="M-64 -40H64" stroke="#e7b36a" strokeWidth={3} strokeDasharray="6 8" />
    <g transform={`translate(0 -60) rotate(${-open * 150} -80 0)`}>
      <path d="M-84 0H84V40Q0 70 -84 40Z" fill="#a8683a" />
      <circle cx={0} cy={42} r={10} fill="url(#fGold)" />
    </g>
  </g>
);
/** a felt calendar with a page that flips; n = the number on it */
export const Calendar: React.FC<{x: number; y: number; s?: number; n: string; top: string; flip?: number}> = ({x, y, s = 1, n, top, flip = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <rect x={-110} y={-110} width={220} height={240} rx={18} fill="#fffaf0" />
    <path d="M-110 -92Q-110 -110 -92 -110H92Q110 -110 110 -92V-50H-110Z" fill={CRIMSON} />
    <text y={-66} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill="#fff" stroke="none">
      {top}
    </text>
    <text y={80} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={110} fill="#4a2410" stroke="none">
      {n}
    </text>
    {flip > 0 && flip < 1 && (
      <path d={`M-110 -50H110V${-50 + 180 * (1 - flip)}H-110Z`} fill="#fff3d6" opacity={0.95} transform={`translate(0 ${-flip * 60})`} />
    )}
    {[-60, 60].map((d) => (
      <rect key={d} x={d - 8} y={-130} width={16} height={40} rx={8} fill="url(#fGold)" />
    ))}
  </g>
);
/** a thought cloud, with what is thought inside */
export const Thought: React.FC<{t: number; x: number; y: number; r?: number; p: number; tail?: [number, number]; children?: any}> = ({t, x, y, r = 170, p, tail, children}) => {
  if (p <= 0) return null;
  return (
    <g>
      {tail &&
        [0.3, 0.6].map((q, i) => (
          <circle key={i} cx={mix(tail[0], x, q)} cy={mix(tail[1], y + r * 0.7, q)} r={(12 + i * 10) * p} fill="#fffdf6" stroke={INK} strokeWidth={4} />
        ))}
      <g transform={`translate(${x} ${y + sn(t, 2.2) * 4}) scale(${p})`}>
        <path
          d={[...Array(10)].map((_, i) => {
            const g0 = (i / 10) * Math.PI * 2,
              g1 = ((i + 1) / 10) * Math.PI * 2;
            return `${i ? '' : `M${Math.cos(g0) * r} ${Math.sin(g0) * r * 0.72}`}Q${Math.cos((g0 + g1) / 2) * r * 1.3} ${Math.sin((g0 + g1) / 2) * r * 0.95} ${Math.cos(g1) * r} ${Math.sin(g1) * r * 0.72}`;
          }).join('') + 'Z'}
          fill="#fffdf6"
          stroke={INK}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        {children}
      </g>
    </g>
  );
};
/** a small boiling milk pot (for the thought cloud) */
export const MilkPot: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    {[...Array(5)].map((_, i) => (
      <path key={i} d={`M${-40 + i * 20} 40q-6 -20 0 -30q8 -14 0 -26`} fill="none" stroke="#ff8a1e" strokeWidth={7} strokeLinecap="round" transform={`translate(0 ${sn(t, 0.3, i * 0.2) * 4}) translate(0 60)`} />
    ))}
    <path d="M-50 -10H50L44 50Q40 62 30 62H-30Q-40 62 -44 50Z" fill="#c9d3dc" />
    <path d="M50 4H80" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <path d={`M-54 -10Q-40 ${-40 - Math.abs(sn(t, 0.5)) * 14} -10 -30Q10 ${-50 - Math.abs(sn(t, 0.6)) * 10} 30 -28Q50 -36 56 -10Z`} fill="#fffef8" />
    <path d={`M-44 -10q-4 ${24 + sn(t, 0.7) * 6} 4 34M40 -10q6 ${20 + sn(t, 0.8) * 6} -2 30`} fill="none" stroke="#fffef8" strokeWidth={9} strokeLinecap="round" />
  </g>
);
/** a sheep, side on */
export const Sheep: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; seed?: number; go?: number}> = ({t, x, y, s = 1, flip, seed = 0, go = 0}) => {
  const b = go * Math.abs(sn(t, 0.4, seed)) * 4,
    g = sn(t, 2.4, seed) * (1 - go);
  return (
    <g transform={`translate(${x} ${y - b}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <ellipse cy={b + 2} rx={24} ry={5} fill="#3a2a10" opacity={0.25} stroke="none" />
      <path d={`M-12 -8V0M10 -8V0`} strokeWidth={4} />
      <path d="M-24 -18Q-28 -34 -14 -34Q-8 -42 4 -36Q16 -40 22 -30Q30 -22 22 -12Q16 -6 0 -8Q-20 -6 -24 -18Z" fill="#fffaf0" />
      <g transform={`translate(22 -24) rotate(${g * 10 + 20})`}>
        <ellipse cx={8} cy={4} rx={9} ry={7} fill="#4a3428" />
        <circle cx={10} cy={2} r={1.6} fill="#fff" stroke="none" />
      </g>
    </g>
  );
};
/** a small steppe horse for the herds, side on */
export const Pony: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; seed?: number; go?: number}> = ({t, x, y, s = 1, flip, seed = 0, go = 0}) => {
  const ph = sn(t, 0.42, seed) * go;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <ellipse cy={2} rx={30} ry={5} fill="#3a2a10" opacity={0.25} stroke="none" />
      <path d={`M-18 -20L${-22 + ph * 6} 0M-10 -20L${-8 - ph * 6} 0M12 -20L${14 + ph * 6} 0M20 -20L${22 - ph * 6} 0`} stroke="#7a3e18" strokeWidth={5} strokeLinecap="round" />
      <path d="M-26 -22Q-28 -38 -12 -40H14Q22 -40 26 -48L34 -62L44 -56L38 -40Q34 -20 18 -18H-18Q-26 -16 -26 -22Z" fill="#c9733a" />
      <path d="M26 -48L32 -62Q28 -66 22 -58Z M-26 -30Q-36 -24 -34 -10" fill="#f3dfb0" />
      <circle cx={38} cy={-54} r={1.8} fill={INK} stroke="none" />
    </g>
  );
};
/** a herder's tent, small and far */
export const Ger: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#7a4a22" strokeWidth={3} strokeLinejoin="round">
    <ellipse cy={3} rx={46} ry={6} fill="#3a2a10" opacity={0.2} stroke="none" />
    <path d="M-40 0V-26Q-40 -52 0 -58Q40 -52 40 -26V0Z" fill="#fffdf2" />
    <path d="M-40 -30Q0 -40 40 -30" fill="none" stroke={CRIMSON} strokeWidth={5} />
    <rect x={-9} y={-22} width={18} height={22} fill={CRIMSON} />
  </g>
);
/** a hand reaching out of a tent flap, with a crimson cuff; open 0..1 closes the fingers */
export const Hand: React.FC<{x: number; y: number; s?: number; a?: number; grip?: number}> = ({x, y, s = 1, a = 0, grip = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-110 -34H-40V34H-110Z" fill="#8e1c26" />
    <path d="M-52 -40H-30V40H-52Z" fill={GOLDC} />
    <path d={`M-30 -26Q10 -40 40 -30Q58 -26 ${60 - grip * 30} -16Q${66 - grip * 30} -8 ${54 - grip * 30} -4Q40 -2 30 0Q50 4 ${70 - grip * 36} 6Q${80 - grip * 36} 14 ${66 - grip * 36} 20Q40 22 26 22Q10 30 -30 26Z`} fill="#e7a36f" />
    <path d="M10 -32Q30 -50 44 -44Q50 -38 36 -28" fill="#e7a36f" />
  </g>
);
/** a balance with question marks; tip -1..1 */
export const Scales: React.FC<{t: number; x: number; y: number; s?: number; tip: number}> = ({t, x, y, s = 1, tip}) => {
  const g = (tip * 14 * Math.PI) / 180,
    pan = (d: number): [number, number] => [d * 150 * Math.cos(g), d * 150 * Math.sin(g)];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <path d="M-70 180H70L40 150H-40Z" fill="url(#fGold)" />
      <rect x={-9} y={-40} width={18} height={196} fill="url(#fGold)" />
      <circle cx={0} cy={-44} r={16} fill="url(#fGold)" />
      <path d={`M${pan(-1)[0]} ${pan(-1)[1] - 40}L${pan(1)[0]} ${pan(1)[1] - 40}`} stroke="#8a5208" strokeWidth={12} strokeLinecap="round" />
      {[-1, 1].map((d) => {
        const [px, py] = pan(d);
        return (
          <g key={d} transform={`translate(${px} ${py - 40})`}>
            <path d="M0 0L-46 80M0 0L46 80" fill="none" strokeWidth={2.5} />
            <path d="M-60 80H60Q50 110 0 110Q-50 110 -60 80Z" fill="url(#fGold)" />
            <text y={64} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={70} fill={d < 0 ? ROYAL : CRIMSON} stroke="#fff" strokeWidth={8} paintOrder="stroke" transform={`rotate(${sn(t, 1.3, d) * 8})`}>
              ?
            </text>
          </g>
        );
      })}
    </g>
  );
};
/** a bolt of silk, rolled */
export const Silk: React.FC<{t: number; x: number; y: number; s?: number; a?: number; tail?: number}> = ({t, x, y, s = 1, a = 0, tail = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path
      d={`M-20 -30C${-80} ${-30 + sn(t, 0.9) * 30} ${-140} ${-10 - sn(t, 0.9, 0.3) * 30} ${-200 * tail} ${-20 + sn(t, 0.9, 0.5) * 20}L${-200 * tail} ${20 + sn(t, 0.9, 0.5) * 20}C${-140} ${30 - sn(t, 0.9, 0.3) * 30} ${-80} ${30 + sn(t, 0.9) * 30} -20 30Z`}
      fill="url(#fSilk)"
    />
    <rect x={-30} y={-40} width={80} height={80} rx={14} fill="url(#fSilk)" />
    <ellipse cx={50} cy={0} rx={14} ry={40} fill="#ff9aa6" />
    <ellipse cx={50} cy={0} rx={5} ry={14} fill="#8e1630" stroke="none" />
    <path d="M-20 -26H40" stroke="#ffd0d6" strokeWidth={6} opacity={0.7} />
  </g>
);
/** a round felt shield */
export const Shield: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}>
    <circle r={46} fill="url(#fLeather)" />
    <circle r={32} fill="none" stroke={GOLDC} strokeWidth={6} />
    <circle r={12} fill="url(#fGold)" />
  </g>
);
/** a gold seal stamp with a lion knob */
export const Stamp: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#6a3c06" strokeWidth={4} strokeLinejoin="round">
    <rect x={-60} y={-40} width={120} height={40} rx={6} fill="url(#fGold)" />
    <path d="M-30 -40Q-34 -90 0 -96Q34 -90 30 -40Z" fill="url(#fGold)" />
    <circle cx={0} cy={-112} r={26} fill="url(#fGold)" />
    <path d="M-16 -116q6 -6 12 0M4 -116q6 -6 12 0M-8 -102q8 6 16 0" fill="none" strokeWidth={3} />
    <path d="M-50 -30H50" stroke="#fff3b0" strokeWidth={5} opacity={0.7} />
  </g>
);
/** thin smoke rising from x, y */
export const Smoke: React.FC<{t: number; x: number; y: number; p: number; seed?: number; h?: number}> = ({t, x, y, p, seed = 0, h = 420}) =>
  p <= 0 ? null : (
    <g opacity={p}>
      {[...Array(22)].map((_, i) => {
        const q = (t * 0.06 + i / 22 + rnd(seed) * 0.3) % 1;
        return <ellipse key={i} cx={x + sn(t, 6, i * 0.2 + seed) * 18 + q * 110} cy={y - q * h} rx={22 + q * 80} ry={18 + q * 60} fill="#9a9ca2" opacity={0.16 * Math.sin(q * Math.PI)} />;
      })}
    </g>
  );
/** falling snow */
export const Snow: React.FC<{t: number; n?: number; o?: number; v?: number; seed?: number}> = ({t, n = 90, o = 0.9, v = 1, seed = 0}) => (
  <g fill="#fff" opacity={o}>
    {[...Array(n)].map((_, i) => {
      const k = 0.5 + rnd(i * 3 + seed),
        y = ((rnd(i + seed) * 1200 + t * 90 * k * v) % 1200) - 60,
        x = ((rnd(i * 7 + seed) * 2000 + sn(t, 3 + k, i * 0.1) * 30 - t * 30 * k * v) % 2000 + 2000) % 2000 - 40;
      return <circle key={i} cx={x} cy={y} r={2.5 + k * 4} />;
    })}
  </g>
);
/** the sun with a warm face-less glow */
export const Sun: React.FC<{t: number; x: number; y: number; r?: number; c?: string}> = ({t, x, y, r = 70, c = '#fff2a8'}) => (
  <g>
    <Glow x={x} y={y} r={r * 5} c="#ffe98a" o={0.8} />
    <circle cx={x} cy={y} r={r * (1 + 0.02 * sn(t, 1.2))} fill={c} />
  </g>
);
/** a felt ledger page with ten ticks per herd */
export const Ledger: React.FC<{t: number; x: number; y: number; s?: number; ticks: number}> = ({t, x, y, s = 1, ticks}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-3 + sn(t, 5) * 0.6})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <rect x={-200} y={-150} width={400} height={300} rx={14} fill="url(#fParch)" />
    <path d="M-200 -90H200" stroke={CRIMSON} strokeWidth={4} />
    {[0, 1, 2, 3].map((r) => (
      <path key={r} d={`M-170 ${-40 + r * 50}H170`} stroke="#d9b884" strokeWidth={2.5} />
    ))}
    {[...Array(Math.floor(ticks))].map((_, i) => {
      const r = Math.floor(i / 5),
        c = i % 5;
      return c === 4 ? (
        <path key={i} d={`M${-160 + (r % 2) * 170} ${-60 + Math.floor(r / 2) * 50}l92 30`} stroke={CRIMSON} strokeWidth={6} strokeLinecap="round" />
      ) : (
        <path key={i} d={`M${-150 + c * 22 + (r % 2) * 170} ${-70 + Math.floor(r / 2) * 50}v40`} stroke="#4a2410" strokeWidth={6} strokeLinecap="round" />
      );
    })}
  </g>
);
/** rings of sound that die fast */
export const Shout: React.FC<{t: number; a: number; x: number; y: number; reach?: number}> = ({t, a, x, y, reach = 260}) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const q = (t - a - i * 0.22) / 1.1;
      if (q < 0 || q > 1) return null;
      return <circle key={i} cx={x} cy={y} r={30 + eo(q) * reach} fill="none" stroke="#fff6d0" strokeWidth={12 * (1 - q)} opacity={(1 - q) * 0.9} />;
    })}
  </g>
);
/** the near road for riding shots: dirt, stones and grass that stream past. x = distance */
export const NearRoad: React.FC<{x: number; y: number; t: number; kind?: string}> = ({x, y, t, kind = 'steppe'}) => {
  const wrap = (q: number, m: number) => ((q % m) + m) % m;
  const C = kind === 'desert' ? ['#f3d9a0', '#dcb06a', '#f0d494', '#d2a860'] : kind === 'pass' ? ['#f4f8fc', '#cfdbe8', '#e9eef4', '#b9c8d8'] : ['#e6c58a', '#c99a5a', '#d9c25a', '#9aa03a'];
  const blade = kind === 'steppe' || kind === 'desert';
  return (
    <g>
      <defs>
        <linearGradient id="fRoad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={C[0]} />
          <stop offset="1" stopColor={C[1]} />
        </linearGradient>
        <linearGradient id="fGrassN" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={C[2]} />
          <stop offset="1" stopColor={C[3]} />
        </linearGradient>
      </defs>
      <path d={`M-60 ${y - 40}Q960 ${y - 70} 1980 ${y - 40}V1140H-60Z`} fill="url(#fGrassN)" />
      <path d={`M-60 ${y - 6}Q960 ${y - 26} 1980 ${y - 6}V${y + 120}Q960 ${y + 100} -60 ${y + 120}Z`} fill="url(#fRoad)" />
      {[...Array(26)].map((_, i) => {
        const X = wrap(rnd(i) * 2200 - x, 2200) - 140;
        return <ellipse key={i} cx={X} cy={y + 10 + rnd(i * 3) * 100} rx={6 + rnd(i * 5) * 14} ry={4 + rnd(i * 5) * 6} fill={kind === 'pass' ? '#8a96a8' : '#a8794a'} opacity={0.7} />;
      })}
      {blade && [...Array(kind === 'desert' ? 10 : 30)].map((_, i) => {
        const X = wrap(rnd(i * 11) * 2200 - x * 1.25, 2200) - 140,
          Y = rnd(i * 13) < 0.5 ? y - 30 - rnd(i) * 20 : y + 150 + rnd(i) * 60,
          h = 40 + rnd(i * 17) * 50;
        return (
          <path
            key={'g' + i}
            d={`M${X} ${Y}q${-4 + sn(t, 1.3, i * 0.1) * 6} ${-h * 0.6} ${-10 + sn(t, 1.3, i * 0.1) * 10} ${-h}M${X + 8} ${Y}q4 ${-h * 0.5} 12 ${-h * 0.8}M${X - 8} ${Y}q-6 ${-h * 0.4} -16 ${-h * 0.7}`}
            fill="none"
            stroke={i % 3 ? '#b9a23a' : '#e9d47a'}
            strokeWidth={5}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};
/** a dust cloud trailing behind a rider */
export const Dust: React.FC<{t: number; x: number; y: number; k?: number; seed?: number}> = ({t, x, y, k = 1, seed = 0}) => (
  <g>
    {[...Array(10)].map((_, i) => {
      const q = (t * 1.6 + i / 10 + rnd(seed)) % 1;
      return <circle key={i} cx={x - q * 360 * k} cy={y - q * 70 - rnd(i) * 20} r={(20 + q * 70) * k} fill="#efd8a8" opacity={0.6 * (1 - q) * k} />;
    })}
  </g>
);
/** puffs of breath from a tired mouth or nose */
export const Puff: React.FC<{t: number; x: number; y: number; dir?: number; on: number; s?: number}> = ({t, x, y, dir = 1, on, s = 1}) =>
  on <= 0 ? null : (
    <g>
      {[0, 1].map((i) => {
        const q = (t * 1.4 + i * 0.5) % 1;
        return <circle key={i} cx={x + dir * q * 80 * s} cy={y - q * 20 * s} r={(10 + q * 26) * s} fill="#fff" opacity={on * 0.75 * (1 - q)} />;
      })}
    </g>
  );
/** a hand-over counter that spins too fast to read */
export const Spinner: React.FC<{t: number; x: number; y: number; s?: number; v?: number}> = ({t, x, y, s = 1, v = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-90} width={460} height={180} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((d) => {
      const n = (t * v * [0.6, 3, 11, 37][3 - d]) % 10;
      return (
        <g key={d}>
          <clipPath id={'sp' + d}>
            <rect x={-200 + d * 100} y={-66} width={84} height={132} rx={12} />
          </clipPath>
          <rect x={-200 + d * 100} y={-66} width={84} height={132} rx={12} fill={ROYAL} />
          <g clipPath={`url(#sp${d})`}>
            {[0, 1].map((k) => (
              <text key={k} x={-158 + d * 100} y={34 - ((n % 1) * 132) + k * 132} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={96} fill="#fff">
                {(Math.floor(n) + k) % 10}
              </text>
            ))}
          </g>
        </g>
      );
    })}
  </g>
);
export {eio, eo};
