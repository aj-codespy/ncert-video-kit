// The cast, props and sets of "Why Can't You Cheat a Swing?". People and places are painted; everything that swings is drawn here.
import React from 'react';
import {Glow, Spark, Txt, back, cl, eio, eo, fontFamily, makePeople, mix, pr, rnd, sn, type Mood, type Person} from '@kit';

export const INK = '#4a1f12'; // the warm dark outline of the paintings
const girl = {skin: '#d38b58', brow: '#1d1a20', lips: '#8a2f2c'};
const PEOPLE = {
  out: {face: [292, 182, 33], ...girl},
  back: {face: [392, 198, 33], ...girl},
  wonder: {face: [256, 204, 35], ...girl},
  cheer: {face: [378, 232, 33], ...girl, tilt: 8},
  calm: {face: [322, 184, 32], ...girl, skin: '#cd8459'},
  pushing: {face: [432, 196, 32], ...girl, skin: '#cc8758'},
  pulse: {face: [206, 134, 25], skin: '#f6b68e', brow: '#7a3a1c', lips: '#a0463c', size: 0.82, tilt: -6},
  eureka: {face: [404, 190, 29], skin: '#f6bc97', brow: '#7a3a1c', lips: '#a0463c', size: 0.88},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'wonder');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ---------- real pendulum motion ---------- */
/** the swings' period: chosen so that the swings cross the middle on the two spoken "Together"s */
export const TS = 3.56,
  T0 = 12.25; // a moment when every swing is at its forward (right-hand) end
/** angle in degrees: A * cos(2 pi (t - t0) / T); small angles, slow at the ends, fast in the middle */
export const swingA = (t: number, A: number, T = TS, t0 = T0) => A * Math.cos(((t - t0) / T) * Math.PI * 2);
/** angular velocity sign: > 0 while moving forward (to the right) */
export const swingV = (t: number, T = TS, t0 = T0) => -Math.sin(((t - t0) / T) * Math.PI * 2);
/** how close to the middle (1 = right at the bottom) */
export const atMid = (t: number, T = TS, t0 = T0) => Math.abs(Math.sin(((t - t0) / T) * Math.PI * 2));
/** the moments the swing crosses the middle, between a and b */
export const crossings = (a: number, b: number, T = TS, t0 = T0) => {
  const out: number[] = [];
  const k0 = Math.ceil((a - t0 - T / 4) / (T / 2));
  for (let k = k0; t0 + T / 4 + (k * T) / 2 <= b; k++) out.push(t0 + T / 4 + (k * T) / 2);
  return out;
};

/** shading for everything drawn in code; one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e9b071" />
      <stop offset=".5" stopColor="#b9733a" />
      <stop offset="1" stopColor="#7a4019" />
    </linearGradient>
    <linearGradient id="pWoodH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#7a4019" />
      <stop offset=".35" stopColor="#c9874a" />
      <stop offset=".6" stopColor="#e9b071" />
      <stop offset="1" stopColor="#8a4a1f" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2b0" />
      <stop offset=".45" stopColor="#e8b23a" />
      <stop offset="1" stopColor="#9a5e10" />
    </linearGradient>
    <linearGradient id="pBrassH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#9a5e10" />
      <stop offset=".4" stopColor="#ffe9a0" />
      <stop offset=".7" stopColor="#e0a030" />
      <stop offset="1" stopColor="#8d5712" />
    </linearGradient>
    <radialGradient id="pGold" cx=".34" cy=".3" r=".8">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".3" stopColor="#ffd75a" />
      <stop offset=".75" stopColor="#d9930f" />
      <stop offset="1" stopColor="#8a5208" />
    </radialGradient>
    <radialGradient id="pPearl" cx=".34" cy=".3" r=".85">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#fbeef0" />
      <stop offset=".8" stopColor="#e3c3d3" />
      <stop offset="1" stopColor="#a98aa6" />
    </radialGradient>
    <radialGradient id="pIron" cx=".34" cy=".3" r=".85">
      <stop offset="0" stopColor="#b9c6d2" />
      <stop offset=".35" stopColor="#5d6b7a" />
      <stop offset="1" stopColor="#1c2430" />
    </radialGradient>
    <radialGradient id="pRuby" cx=".34" cy=".3" r=".85">
      <stop offset="0" stopColor="#ffd0d6" />
      <stop offset=".4" stopColor="#ef3d55" />
      <stop offset="1" stopColor="#8a0d24" />
    </radialGradient>
    <radialGradient id="pSkinE" cx=".4" cy=".3" r=".9">
      <stop offset="0" stopColor="#d9dde6" />
      <stop offset=".55" stopColor="#a9b1c2" />
      <stop offset="1" stopColor="#6b7388" />
    </radialGradient>
    <linearGradient id="pIvory" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf4" />
      <stop offset="1" stopColor="#f3e6c8" />
    </linearGradient>
    <radialGradient id="pDial" cx=".5" cy=".45" r=".6">
      <stop offset="0" stopColor="#fffdf2" />
      <stop offset=".8" stopColor="#fbf0d4" />
      <stop offset="1" stopColor="#e8d3a2" />
    </radialGradient>
    <linearGradient id="pRope" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#c99a5a" />
      <stop offset=".5" stopColor="#f3d9a0" />
      <stop offset="1" stopColor="#a8783e" />
    </linearGradient>
    <linearGradient id="pCandle" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#e9d6b0" />
      <stop offset=".4" stopColor="#fffaf0" />
      <stop offset="1" stopColor="#d6bd90" />
    </linearGradient>
    <radialGradient id="pCopper" cx=".36" cy=".28" r=".85">
      <stop offset="0" stopColor="#ffd7a6" />
      <stop offset=".45" stopColor="#d07a3a" />
      <stop offset="1" stopColor="#6d2c0c" />
    </radialGradient>
    <linearGradient id="pSilk" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff6f8a" />
      <stop offset="1" stopColor="#c21f45" />
    </linearGradient>
    <linearGradient id="pGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".55" />
      <stop offset=".3" stopColor="#dff4ff" stopOpacity=".18" />
      <stop offset=".75" stopColor="#dff4ff" stopOpacity=".1" />
      <stop offset="1" stopColor="#ffffff" stopOpacity=".45" />
    </linearGradient>
  </defs>
);

/** a rope between two points: dark edge, light body, a twist pattern */
export const Rope: React.FC<{x1: number; y1: number; x2: number; y2: number; w?: number; c?: string}> = ({x1, y1, x2, y2, w = 7, c = '#e9c88a'}) => (
  <g strokeLinecap="round">
    <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={INK} strokeWidth={w + 4} />
    <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={c} strokeWidth={w} />
    <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#9a6a30" strokeWidth={w * 0.5} strokeDasharray={`${w * 0.6} ${w * 0.9}`} opacity={0.55} />
  </g>
);

/** a garland of little flowers wound round a rope */
const Garland: React.FC<{x1: number; y1: number; x2: number; y2: number; n?: number; seed?: number}> = ({x1, y1, x2, y2, n = 9, seed = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (i + 0.5) / n,
        c = ['#ff7aa2', '#fff4f7', '#ffcf3a', '#ff4f6d'][(i + seed) % 4];
      return (
        <g key={i} transform={`translate(${mix(x1, x2, q)} ${mix(y1, y2, q)}) rotate(${i * 47 + seed * 20})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={0} cy={-5.5} rx={3.8} ry={5.5} fill={c} stroke={INK} strokeWidth={0.9} transform={`rotate(${a})`} />
          ))}
          <circle r={2.6} fill="#ffb100" />
        </g>
      );
    })}
  </g>
);

/* where the hands, the seat and the eyes of each sitting pose are, in the picture's own pixels */
const SIT: Record<'out' | 'back' | 'calm', {seat: [number, number]; hands: [[number, number], [number, number]]}> = {
  out: {seat: [330, 800], hands: [[96, 290], [486, 232]]},
  back: {seat: [300, 790], hands: [[88, 238], [548, 276]]},
  calm: {seat: [300, 770], hands: [[78, 290], [516, 268]]},
};
/** gh = standing height of the girl, in the same units as the rope */
export const GH = 300;

/**
 * A swing hanging from (px, py): two flower ropes, a carved seat and a girl on it.
 * a = angle in degrees (positive = swung forward, to the right). L = rope length. who = 'girl' or 'friend'.
 */
export const Swing: React.FC<{
  t: number;
  px: number;
  py: number;
  L: number;
  a: number;
  who?: 'girl' | 'friend' | 'none';
  pose?: 'out' | 'back' | 'calm';
  mood?: Mood;
  lx?: number;
  ly?: number;
  k?: number;
  seed?: number;
}> = ({t, px, py, L, a, who = 'girl', pose, mood = 'calm', lx = 0.6, ly = 0, k = 1, seed = 0}) => {
  const p = pose || (who === 'friend' ? 'calm' : 'out'),
    s = SIT[p],
    gh = GH * k;
  // place the picture so its seat point lands at (0, L) in the swing's own frame
  const H = { out: 951, back: 1123, calm: 1144 }[p],
    W = { out: 992, back: 593, calm: 850 }[p],
    kk = gh / 1270,
    ox = -(s.seat[0] - W / 2) * kk,
    oy = L + (H - s.seat[1]) * kk,
    hand = (i: 0 | 1): [number, number] => [ox + (s.hands[i][0] - W / 2) * kk, oy - (H - s.hands[i][1]) * kk];
  const [h0, h1] = [hand(0), hand(1)],
    sw = gh * 0.24; // half the width of the seat
  const ropeTo = (hx: number, hy: number, ex: number, ey: number, i: number) => {
    // rope from the branch to the fist, and on down to the end of the seat
    const top: [number, number] = [i ? 7 * k : -7 * k, 0];
    return (
      <g key={i}>
        <Rope x1={top[0]} y1={top[1]} x2={hx} y2={hy} w={6 * k} />
        <Rope x1={hx} y1={hy} x2={ex} y2={ey} w={6 * k} />
        <Garland x1={top[0]} y1={top[1] + L * 0.05} x2={hx} y2={hy - 10} n={Math.round(9 * cl(L / 500, 0.4, 3))} seed={i + seed} />
      </g>
    );
  };
  return (
    <g transform={`translate(${px} ${py}) rotate(${-a})`}>
      {/* the far rope, behind her */}
      {who !== 'none' ? ropeTo(h0[0], h0[1], -sw, L, 0) : ropeTo(-sw * 0.3, L * 0.55, -sw, L, 0)}
      {/* the seat: carved, painted, seen a little from above */}
      <g transform={`translate(0 ${L})`} strokeLinejoin="round">
        <path d={`M${-sw - 10 * k} ${-4 * k}Q0 ${4 * k} ${sw + 10 * k} ${-4 * k}L${sw + 4 * k} ${16 * k}Q0 ${22 * k} ${-sw - 4 * k} ${16 * k}Z`} fill="url(#pWood)" stroke={INK} strokeWidth={3 * k} />
        <path d={`M${-sw} ${2 * k}Q0 ${8 * k} ${sw} ${2 * k}`} stroke="#ffe2b0" strokeWidth={2.4 * k} fill="none" opacity={0.7} />
        {[-0.6, 0, 0.6].map((q) => (
          <circle key={q} cx={q * sw} cy={10 * k} r={3 * k} fill="#ffd23a" stroke={INK} strokeWidth={1.2 * k} />
        ))}
      </g>
      {who !== 'none' && (
        <g transform={`translate(${ox} ${oy})`}>
          <Kid t={t} id={p} x={0} y={0} gh={gh} mood={mood} lx={lx} ly={ly} a={0} seed={seed + 0.3} />
        </g>
      )}
      {/* the near rope, in front of her */}
      {who !== 'none' ? ropeTo(h1[0], h1[1], sw, L, 1) : ropeTo(sw * 0.3, L * 0.55, sw, L, 1)}
    </g>
  );
};
/** where the seat of a swing is, on screen */
export const seatAt = (px: number, py: number, L: number, a: number): [number, number] => {
  const g = (a * Math.PI) / 180;
  return [px + Math.sin(g) * L, py + Math.cos(g) * L];
};

/* ---------- the sparrow: small, round, quick ---------- */
export const Sparrow: React.FC<{t: number; x: number; y: number; s?: number; flap?: number; flip?: boolean; mood?: 'proud' | 'tug' | 'wow'; peck?: number}> = ({
  t,
  x,
  y,
  s = 1,
  flap = 0,
  flip,
  mood = 'proud',
  peck = 0,
}) => {
  const w = flap ? Math.sin(t * 40) : 0.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={2.4} strokeLinejoin="round">
      <path d="M-30 6L-52 -2L-50 12Z" fill="#7a4a2a" />
      <ellipse cx={0} cy={4} rx={30} ry={22} fill="#b8794a" />
      <ellipse cx={6} cy={12} rx={20} ry={12} fill="#f3e2c6" stroke="none" />
      <g transform={`translate(-4 -4) rotate(${-20 - w * 50})`}>
        <path d="M0 0Q-26 -6 -36 10Q-18 14 0 6Z" fill="#8a5432" />
        <path d="M-10 2l-14 4M-6 4l-14 6" stroke="#f3d1a8" strokeWidth={1.6} />
      </g>
      <g transform={`translate(24 -12) rotate(${peck * 30})`}>
        <circle r={15} fill="#9a5f36" />
        <path d="M-6 -12Q4 -18 12 -8" stroke="#6a3a1c" strokeWidth={5} fill="none" />
        <path d="M12 -2L26 2L12 6Z" fill="#ffb02e" />
        {mood === 'wow' ? <circle cx={5} cy={-3} r={4.5} fill="#fff" /> : null}
        <circle cx={5} cy={-3} r={mood === 'wow' ? 2.6 : 3.2} fill="#1b1014" stroke="none" />
        <circle cx={6} cy={-4.5} r={1} fill="#fff" stroke="none" />
        <ellipse cx={0} cy={6} rx={4} ry={2.6} fill="#ff8a7a" stroke="none" opacity={0.6} />
      </g>
      <path d="M-4 24v10M6 24v10" strokeWidth={2.6} />
    </g>
  );
};

/* ---------- a measuring ribbon that unrolls down a rope ---------- */
export const Ribbon: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; n?: number}> = ({x1, y1, x2, y2, p, n = 10}) => {
  if (p <= 0) return null;
  const X = mix(x1, x2, p),
    Y = mix(y1, y2, p),
    dx = x2 - x1,
    dy = y2 - y1,
    l = Math.hypot(dx, dy),
    nx = (-dy / l) * 16,
    ny = (dx / l) * 16;
  return (
    <g>
      <path d={`M${x1 + nx} ${y1 + ny}L${X + nx} ${Y + ny}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d={`M${x1 + nx} ${y1 + ny}L${X + nx} ${Y + ny}`} stroke="#ffd23a" strokeWidth={16} strokeLinecap="round" />
      {[...Array(n + 1)].map((_, i) => {
        const q = i / n;
        if (q > p) return null;
        return <path key={i} d={`M${mix(x1, x2, q) + nx * 0.5} ${mix(y1, y2, q) + ny * 0.5}l${nx} ${ny}`} stroke={INK} strokeWidth={i % 5 ? 2 : 4} />;
      })}
      <circle cx={X + nx} cy={Y + ny} r={13} fill="#e8392f" stroke={INK} strokeWidth={3} />
    </g>
  );
};

/* ---------- petals drifting down, always ---------- */
export const Petals: React.FC<{t: number; n?: number; seed?: number; s?: number; o?: number}> = ({t, n = 26, seed = 0, s = 1, o = 0.95}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const k = 0.5 + rnd(i * 2.1 + seed),
        fall = 40 + 50 * k,
        y = ((rnd(i * 3.7 + seed) * 1300 + t * fall) % 1300) - 110,
        x = ((rnd(i + seed) * 2200 + t * 30 * k + sn(t, 3 + k, rnd(i)) * 60) % 2200) - 140,
        r = sn(t, 1.4 + k, rnd(i * 5)) * 70;
      return <ellipse key={i} cx={x} cy={y} rx={9 * k * s} ry={5.5 * k * s} fill={i % 3 ? '#ffb3c8' : '#ffe4ec'} stroke="#d96a8a" strokeWidth={1.2} transform={`rotate(${r} ${x} ${y})`} />;
    })}
  </g>
);
/** a quick puff of petals at one moment */
export const PetalPuff: React.FC<{t: number; a: number; x: number; y: number; n?: number; r?: number; seed?: number}> = ({t, a, x, y, n = 14, r = 140, seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > 1.4) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = rnd(i + seed) * Math.PI * 2,
          sp = r * (0.5 + rnd(i * 3 + seed)),
          e = eo(cl(d / 1.1)),
          X = x + Math.cos(g) * sp * e,
          Y = y + Math.sin(g) * sp * e * 0.7 + d * d * 60;
        return <ellipse key={i} cx={X} cy={Y} rx={9} ry={5.5} fill={i % 2 ? '#ffb3c8' : '#fff0f4'} stroke="#d96a8a" strokeWidth={1.2} opacity={cl((1.4 - d) * 2)} transform={`rotate(${d * 300 + i * 40} ${X} ${Y})`} />;
      })}
    </g>
  );
};

/* ---------- a glowing gold line on the middle that flashes as something crosses it ---------- */
export const MidLine: React.FC<{x: number; y1: number; y2: number; f: number; o?: number}> = ({x, y1, y2, f, o = 1}) => (
  <g opacity={o}>
    <path d={`M${x} ${y1}V${y2}`} stroke="#fff6d0" strokeWidth={6 + f * 10} strokeDasharray="14 16" strokeLinecap="round" opacity={0.55 + 0.45 * f} />
    {f > 0.02 && <Glow x={x} y={(y1 + y2) / 2} r={80 + f * 160} c="#ffe27a" o={f} />}
  </g>
);
/** 1 right at a crossing, fading over d seconds */
export const flashAt = (t: number, hits: number[], d = 0.5) => hits.reduce((m, h) => Math.max(m, t >= h - 0.06 && t < h + d ? 1 - (t - h) / d : 0), 0);

/* ---------- a stopwatch: a ring that fills once per period ---------- */
export const Watch: React.FC<{t: number; x: number; y: number; r?: number; T: number; t0: number; show?: string; o?: number; tilt?: number}> = ({t, x, y, r = 110, T, t0, show, o = 1, tilt = 0}) => {
  if (o <= 0) return null;
  const q = (((t - t0) / T) % 1 + 1) % 1,
    g = q * Math.PI * 2 - Math.PI / 2,
    arc = `M0 ${-r * 0.78}A${r * 0.78} ${r * 0.78} 0 ${q > 0.5 ? 1 : 0} 1 ${Math.cos(g) * r * 0.78} ${Math.sin(g) * r * 0.78}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt + sn(t, 3.3) * 2}) scale(${o})`} strokeLinejoin="round">
      <ellipse cx={8} cy={r * 1.12} rx={r * 0.8} ry={r * 0.12} fill="#3a1a08" opacity={0.18} />
      <rect x={-r * 0.16} y={-r * 1.28} width={r * 0.32} height={r * 0.26} rx={r * 0.06} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
      <rect x={-r * 0.28} y={-r * 1.4} width={r * 0.56} height={r * 0.14} rx={r * 0.07} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
      <circle r={r} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
      <circle r={r * 0.88} fill="url(#pDial)" stroke="#9a5e10" strokeWidth={3} />
      {[...Array(12)].map((_, i) => (
        <path key={i} d={`M0 ${-r * 0.84}v${r * (i % 3 ? 0.07 : 0.13)}`} stroke={INK} strokeWidth={i % 3 ? 2.5 : 5} transform={`rotate(${i * 30})`} />
      ))}
      <path d={arc} stroke="#e8392f" strokeWidth={r * 0.12} fill="none" strokeLinecap="round" opacity={0.85} />
      <path d={`M0 0L${Math.cos(g) * r * 0.7} ${Math.sin(g) * r * 0.7}`} stroke={INK} strokeWidth={r * 0.05} strokeLinecap="round" />
      <circle r={r * 0.08} fill="#e8392f" stroke={INK} strokeWidth={3} />
      <ellipse cx={-r * 0.42} cy={-r * 0.5} rx={r * 0.26} ry={r * 0.12} fill="#fff" opacity={0.6} transform={`rotate(-35 ${-r * 0.42} ${-r * 0.5})`} />
      {show && (
        <g transform={`translate(0 ${r * 0.42})`}>
          <rect x={-r * 0.5} y={-r * 0.2} width={r} height={r * 0.34} rx={r * 0.1} fill="#0f3442" />
          <text textAnchor="middle" y={r * 0.08} fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.26} fill="#fff6d0">
            {show}
          </text>
        </g>
      )}
    </g>
  );
};

/** a cream panel with a few big words: the film's title cards and tags */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; r?: number; children: string}> = ({
  t,
  a,
  b = 1e9,
  x,
  y,
  s = 56,
  c = '#fffaf0',
  fg = '#7a1e2c',
  r = 0,
  children,
}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.25, b, eio)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[ .,:!']/.test(ch) ? 0.34 : /[A-Z0-9]/.test(ch) ? 0.72 : 0.58), 0) * s + s * 1.3,
    h = s * 1.7;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.7) * 4}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={h * 0.32} fill="#3a1a08" opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.32} fill={c} stroke="#c9963a" strokeWidth={5} />
      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={h * 0.26} fill="none" stroke="#e8c070" strokeWidth={2} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};

/* a red heart that beats */
export const Heart: React.FC<{x: number; y: number; r: number; beat?: number; o?: number; c?: string}> = ({x, y, r, beat = 0, o = 1, c = 'url(#pRuby)'}) => (
  <g transform={`translate(${x} ${y}) scale(${(r / 30) * (1 + beat * 0.25)})`} opacity={o}>
    <path d="M0 26C-30 6 -34 -10 -26 -20C-18 -30 -4 -28 0 -16C4 -28 18 -30 26 -20C34 -10 30 6 0 26Z" fill={c} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <ellipse cx={-13} cy={-14} rx={6} ry={4} fill="#fff" opacity={0.7} transform="rotate(-30 -13 -14)" />
  </g>
);
/** 0..1 just after each heartbeat */
export const beatAt = (t: number, per: number, t0 = 0) => {
  const q = (((t - t0) / per) % 1 + 1) % 1;
  return q < 0.25 ? Math.sin((q / 0.25) * Math.PI) : 0;
};

/* ---------- the cathedral lamp: a brass oil lamp on a long chain ---------- */
export const Lamp: React.FC<{t: number; px: number; py: number; L: number; a: number; s?: number; ghost?: boolean; dial?: number}> = ({t, px, py, L, a, s = 1, ghost, dial = 0}) => {
  const links = Math.floor((L - 150 * s) / (26 * s));
  return (
    <g transform={`translate(${px} ${py}) rotate(${-a})`} opacity={ghost ? 0.75 : 1}>
      {[...Array(links)].map((_, i) => (
        <ellipse key={i} cx={0} cy={i * 26 * s + 13 * s} rx={(i % 2 ? 4 : 8) * s} ry={15 * s} fill="none" stroke={ghost ? '#4aa8e0' : INK} strokeWidth={(i % 2 ? 7 : 6) * s} />
      ))}
      {!ghost && [...Array(links)].map((_, i) => (
        <ellipse key={i} cx={0} cy={i * 26 * s + 13 * s} rx={(i % 2 ? 4 : 8) * s} ry={15 * s} fill="none" stroke="#f0c050" strokeWidth={3 * s} />
      ))}
      {!ghost && (
        <g transform={`translate(0 ${L - 150 * s}) scale(${s})`}>
          <Glow x={0} y={110} r={260 + 14 * sn(t, 0.5)} c="#ffd76a" o={0.85} />
        </g>
      )}
      <g transform={`translate(0 ${L - 150 * s}) scale(${s})`} strokeLinejoin="round" stroke={ghost ? '#4aa8e0' : INK} strokeWidth={4}>
        {/* three small chains to the bowl */}
        {[-1, 0, 1].map((d) => (
          <path key={d} d={`M0 0L${d * 64} 96`} strokeWidth={4} stroke={ghost ? '#4aa8e0' : '#8a5a1a'} />
        ))}
        <circle r={14} fill={ghost ? '#cfeaff' : 'url(#pBrass)'} />
        {/* the flame */}
        <g transform={`translate(0 ${70 + sn(t, 0.23) * 2}) scale(${1 + sn(t, 0.17) * 0.06} ${1 + sn(t, 0.31) * 0.1})`}>
          <path d="M0 -38Q18 -10 12 8Q6 22 0 22Q-6 22 -12 8Q-18 -10 0 -38Z" fill={ghost ? '#e6f6ff' : '#ffb02e'} stroke="none" />
          <path d="M0 -20Q9 -4 6 8Q3 15 0 15Q-3 15 -6 8Q-9 -4 0 -20Z" fill="#fff6c0" stroke="none" />
        </g>
        {/* the bowl, with a rim and a ruby */}
        <path d="M-92 96H92Q88 150 40 168Q0 180 -40 168Q-88 150 -92 96Z" fill={ghost ? '#cfeaff' : 'url(#pBrass)'} />
        <rect x={-100} y={88} width={200} height={18} rx={9} fill={ghost ? '#e6f6ff' : 'url(#pBrassH)'} />
        {[-60, -20, 20, 60].map((x) => (
          <path key={x} d={`M${x} 112Q${x * 0.8} 140 ${x * 0.5} 160`} fill="none" strokeWidth={2.5} opacity={0.6} />
        ))}
        <circle cx={0} cy={134} r={13} fill={ghost ? '#ffffff' : 'url(#pRuby)'} />
        <path d="M-18 172Q0 210 18 172Z" fill={ghost ? '#cfeaff' : 'url(#pBrass)'} />
        <circle cx={0} cy={214} r={9} fill={ghost ? '#cfeaff' : 'url(#pBrass)'} />
        {!ghost && <ellipse cx={-56} cy={118} rx={10} ry={22} fill="#fff" opacity={0.6} transform="rotate(30 -56 118)" stroke="none" />}
        {dial > 0 && (
          <g transform={`translate(0 134) scale(${dial})`}>
            <circle r={52} fill="url(#pDial)" />
            {[...Array(12)].map((_, i) => (
              <path key={i} d="M0 -44v8" strokeWidth={3} transform={`rotate(${i * 30})`} />
            ))}
            <path d={`M0 0L0 -30`} strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 90})`} />
            <path d={`M0 0L20 0`} strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 8})`} />
          </g>
        )}
      </g>
    </g>
  );
};
/** where a lamp's bowl is, on screen */
export const lampAt = (px: number, py: number, L: number, a: number, s = 1): [number, number] => {
  const g = (a * Math.PI) / 180,
    r = L - 150 * s + 130 * s;
  return [px + Math.sin(g) * r, py + Math.cos(g) * r];
};

/** a red heartbeat trace running across, with a spike on each beat */
export const Trace: React.FC<{t: number; x0: number; x1: number; y: number; per: number; t0: number; v?: number; h?: number; o?: number}> = ({t, x0, x1, y, per, t0, v = 360, h = 70, o = 1}) => {
  // the pen is at x1; the trace scrolls left at v px/s
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 4) {
    const tt = t - (x1 - x) / v,
      q = (((tt - t0) / per) % 1 + 1) % 1,
      yy = q < 0.06 ? -h * Math.sin((q / 0.06) * Math.PI) : q < 0.1 ? h * 0.4 * Math.sin(((q - 0.06) / 0.04) * Math.PI) : 0;
    pts.push(`${x},${y + yy}`);
  }
  return (
    <g opacity={o} fill="none" strokeLinejoin="round" strokeLinecap="round">
      <polyline points={pts.join(' ')} stroke="#fffaf0" strokeWidth={16} />
      <polyline points={pts.join(' ')} stroke="#e8392f" strokeWidth={7} />
      <circle cx={x1} cy={pts.length ? +pts[pts.length - 1].split(',')[1] : y} r={11} fill="#fff6d0" stroke="#e8392f" strokeWidth={4} />
    </g>
  );
};

/* ---------- the brass stand in the hotel lobby: two columns and a beam ---------- */
export const Stand: React.FC<{x0: number; x1: number; y: number; top: number; bend?: number}> = ({x0, x1, y, top, bend = 0}) => (
  <g strokeLinejoin="round" stroke={INK} strokeWidth={4}>
    {[x0, x1].map((x, i) => (
      <g key={i}>
        <ellipse cx={x + 10} cy={y + 6} rx={90} ry={14} fill="#3a1a08" opacity={0.25} stroke="none" />
        <path d={`M${x - 70} ${y}L${x - 50} ${y - 40}H${x + 50}L${x + 70} ${y}Z`} fill="url(#pBrass)" />
        <rect x={x - 16} y={top} width={32} height={y - 40 - top} fill="url(#pBrassH)" />
        {[0.25, 0.5, 0.75].map((q) => (
          <rect key={q} x={x - 22} y={mix(top, y - 40, q) - 6} width={44} height={12} rx={6} fill="url(#pBrass)" />
        ))}
        <circle cx={x} cy={top - 12} r={24} fill="url(#pGold)" />
      </g>
    ))}
    <path d={`M${x0 - 30} ${top - 18}Q${(x0 + x1) / 2} ${top - 18 + bend} ${x1 + 30} ${top - 18}V${top + 12}Q${(x0 + x1) / 2} ${top + 12 + bend} ${x0 - 30} ${top + 12}Z`} fill="url(#pBrass)" />
    <path d={`M${x0} ${top - 6}Q${(x0 + x1) / 2} ${top - 6 + bend} ${x1} ${top - 6}`} stroke="#fff6c8" strokeWidth={4} fill="none" opacity={0.8} />
  </g>
);
/** where the beam is at x, if it bends */
export const beamY = (x: number, x0: number, x1: number, top: number, bend = 0) => {
  const q = cl((x - x0 + 30) / (x1 - x0 + 60));
  return top + 12 + bend * 4 * q * (1 - q) * 0.5 * 2 - 12;
};

/** a pendulum: a hook, a string and a bob. kind = what hangs on it */
export const Bob: React.FC<{t: number; px: number; py: number; L: number; a: number; kind?: 'gold' | 'pearl' | 'iron'; r?: number; glow?: number; o?: number}> = ({
  t,
  px,
  py,
  L,
  a,
  kind = 'gold',
  r = 46,
  glow = 0,
  o = 1,
}) => (
  <g transform={`translate(${px} ${py}) rotate(${-a})`} opacity={o}>
    {glow > 0 && <path d={`M0 0V${L}`} stroke="#fff3a0" strokeWidth={26} strokeLinecap="round" opacity={0.6 * glow * (0.8 + 0.2 * sn(t, 0.5))} />}
    <path d={`M0 0V${L - r}`} stroke={INK} strokeWidth={7} />
    <path d={`M0 0V${L - r}`} stroke="#fff2d0" strokeWidth={3} />
    <circle r={10} fill="url(#pBrass)" stroke={INK} strokeWidth={3} />
    <g transform={`translate(0 ${L})`} stroke={INK} strokeWidth={4}>
      <rect x={-8} y={-r - 12} width={16} height={16} rx={4} fill="url(#pBrass)" />
      <circle r={r} fill={kind === 'iron' ? 'url(#pIron)' : kind === 'pearl' ? 'url(#pPearl)' : 'url(#pGold)'} />
      <ellipse cx={-r * 0.36} cy={-r * 0.38} rx={r * 0.24} ry={r * 0.14} fill="#fff" opacity={kind === 'iron' ? 0.5 : 0.85} stroke="none" transform={`rotate(-35 ${-r * 0.36} ${-r * 0.38})`} />
      {kind === 'iron' && <circle r={r * 0.62} fill="none" stroke="#2a3440" strokeWidth={3} strokeDasharray="3 9" />}
    </g>
  </g>
);
export const bobAt = (px: number, py: number, L: number, a: number): [number, number] => {
  const g = (a * Math.PI) / 180;
  return [px + Math.sin(g) * L, py + Math.cos(g) * L];
};

/* ---------- the elephant, dressed for a wedding, sitting on a swing ---------- */
/** drawn with its seat at (0,0); hands up on the ropes at about (-60,-210) and (70,-215). ear = how far the ears trail */
export const Elephant: React.FC<{t: number; s?: number; ear?: number; mood?: 'happy' | 'wow' | 'wink'; wave?: number}> = ({t, s = 1, ear = 0, mood = 'happy', wave = 0}) => {
  const tr = sn(t, 1.6) * 8 + wave * 20;
  return (
    <g transform={`scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      {/* hind legs stretched forward, with anklets */}
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${30 + i * 26} ${-20}) rotate(${-14 + i * 6 + sn(t, 1.3, i * 0.3) * 4})`}>
          <rect x={0} y={-34} width={120} height={64} rx={30} fill="url(#pSkinE)" />
          <ellipse cx={120} cy={-2} rx={14} ry={32} fill="#e9ecf2" />
          <rect x={70} y={-38} width={14} height={72} rx={6} fill="url(#pBrass)" strokeWidth={3} />
        </g>
      ))}
      {/* the body, under a silk blanket */}
      <ellipse cx={-10} cy={-110} rx={110} ry={120} fill="url(#pSkinE)" />
      <path d="M-104 -150Q-10 -190 92 -150L96 -40Q-10 -10 -110 -46Z" fill="url(#pSilk)" />
      <path d="M-110 -46Q-10 -10 96 -40" fill="none" stroke="#ffd23a" strokeWidth={10} />
      {[-80, -40, 0, 40, 80].map((x) => (
        <circle key={x} cx={x} cy={-30 + Math.abs(x) * 0.1} r={7} fill="url(#pGold)" strokeWidth={2.5} />
      ))}
      <path d="M-60 -130l14 -14 14 14 -14 14Z M10 -150l14 -14 14 14 -14 14Z M-10 -86l14 -14 14 14 -14 14Z" fill="#ffd23a" strokeWidth={2.5} />
      {/* the far arm up to the rope */}
      <path d="M-40 -150Q-70 -180 -64 -212" fill="none" stroke={INK} strokeWidth={44} />
      <path d="M-40 -150Q-70 -180 -64 -212" fill="none" stroke="#a9b1c2" strokeWidth={34} />
      {/* the head */}
      <g transform="translate(40 -250)">
        <g transform={`translate(-38 -10) rotate(${-ear * 22 + sn(t, 2.1) * 4})`}>
          <path d="M0 -60Q-110 -90 -120 10Q-118 90 -10 70Q-30 10 0 -60Z" fill="url(#pSkinE)" />
          <path d="M-14 -40Q-90 -60 -98 10Q-96 60 -24 52" fill="#f2b6c8" stroke="none" opacity={0.8} />
        </g>
        <ellipse cx={0} cy={0} rx={86} ry={80} fill="url(#pSkinE)" />
        {/* the trunk curls up, happily */}
        <path d={`M58 20Q110 30 112 -20Q114 ${-60 - tr} ${150 + tr * 0.5} ${-78 - tr}`} fill="none" stroke={INK} strokeWidth={46} />
        <path d={`M58 20Q110 30 112 -20Q114 ${-60 - tr} ${150 + tr * 0.5} ${-78 - tr}`} fill="none" stroke="#a9b1c2" strokeWidth={36} />
        <path d={`M82 10Q100 4 104 -14M96 -34Q106 -40 112 -46`} fill="none" stroke="#7a8296" strokeWidth={3} />
        {/* the jewelled headpiece and a marigold garland */}
        <path d="M-26 -80Q20 -96 64 -70L50 -10Q20 0 -6 -14Z" fill="url(#pSilk)" />
        <path d="M-6 -14Q20 0 50 -10" fill="none" stroke="#ffd23a" strokeWidth={8} />
        <circle cx={22} cy={-44} r={14} fill="url(#pRuby)" strokeWidth={3} />
        {[-1, 1].map((d) => (
          <circle key={d} cx={22 + d * 26} cy={-50 - Math.abs(d) * 6} r={7} fill="url(#pGold)" strokeWidth={2} />
        ))}
        <path d="M-10 -86l10 -26 10 26Z" fill="url(#pGold)" strokeWidth={3} />
        {mood === 'wink' ? (
          <path d="M18 2q12 -8 24 0" fill="none" strokeWidth={5} />
        ) : (
          <g>
            <ellipse cx={30} cy={0} rx={mood === 'wow' ? 13 : 11} ry={mood === 'wow' ? 16 : 13} fill="#fff" strokeWidth={3} />
            <circle cx={34} cy={1} r={7} fill="#1b1014" stroke="none" />
            <circle cx={36} cy={-2} r={2.4} fill="#fff" stroke="none" />
          </g>
        )}
        <path d="M14 -20q14 -8 30 -2" fill="none" strokeWidth={4} />
        <ellipse cx={8} cy={28} rx={14} ry={9} fill="#ff8aa0" stroke="none" opacity={0.6} />
        <path d={mood === 'wow' ? 'M40 44q8 10 16 0' : 'M30 40Q46 58 62 38'} fill="#7c2f33" strokeWidth={4} />
        <path d="M64 34q14 2 20 -6" fill="none" stroke="#fffaf0" strokeWidth={8} />
      </g>
      {/* the garland round the neck */}
      {[...Array(9)].map((_, i) => {
        const q = i / 8,
          x = mix(-30, 100, q),
          y = -180 + Math.sin(q * Math.PI) * 30;
        return <circle key={i} cx={x} cy={y} r={11} fill={i % 2 ? '#ff9d1a' : '#ffd23a'} strokeWidth={2.5} />;
      })}
      {/* the near arm up to the rope */}
      <path d={`M30 -150Q70 -180 ${70 + wave * 30} ${-216 - wave * 30}`} fill="none" stroke={INK} strokeWidth={46} />
      <path d={`M30 -150Q70 -180 ${70 + wave * 30} ${-216 - wave * 30}`} fill="none" stroke="#b9c0ce" strokeWidth={36} />
    </g>
  );
};

/* ---------- a brass crank wheel ---------- */
export const Crank: React.FC<{x: number; y: number; r?: number; a: number}> = ({x, y, r = 110, a}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <g transform={`rotate(${a})`}>
      <circle r={r} fill="none" stroke={INK} strokeWidth={26} />
      <circle r={r} fill="none" stroke="url(#pBrassH)" strokeWidth={18} />
      {[0, 60, 120, 180, 240, 300].map((g) => (
        <rect key={g} x={-6} y={-r} width={12} height={r} fill="url(#pBrass)" transform={`rotate(${g})`} />
      ))}
      {[0, 90, 180, 270].map((g) => (
        <rect key={g} x={-9} y={-r - 44} width={18} height={40} rx={9} fill="#c21f45" transform={`rotate(${g})`} />
      ))}
    </g>
    <circle r={26} fill="url(#pGold)" />
  </g>
);

/** two bars: how long the string is, and how long one swing takes */
export const Gauge: React.FC<{t: number; x: number; y: number; len: number; time: number; o?: number}> = ({t, x, y, len, time, o = 1}) => {
  if (o <= 0) return null;
  const row = (k: number, label: string, q: number, c: string) => (
    <g transform={`translate(0 ${k * 84})`}>
      <text x={-20} y={14} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#7a1e2c">
        {label}
      </text>
      <rect x={0} y={-22} width={440} height={44} rx={22} fill="#f3e6c8" stroke={INK} strokeWidth={4} />
      <rect x={4} y={-18} width={Math.max(36, 432 * cl(q))} height={36} rx={18} fill={c} />
      <rect x={14} y={-14} width={Math.max(16, 412 * cl(q))} height={8} rx={4} fill="#fff" opacity={0.5} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.4) * 4}) scale(${o})`}>
      <rect x={-260} y={-66} width={760} height={216} rx={36} fill="#3a1a08" opacity={0.22} transform="translate(8 10)" />
      <rect x={-260} y={-66} width={760} height={216} rx={36} fill="#fffaf0" stroke="#c9963a" strokeWidth={5} />
      {row(0, 'LENGTH', len, '#3c9be0')}
      {row(1, 'TIME', time, '#e8392f')}
    </g>
  );
};

export const Crown: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-60 30L-70 -30L-30 0L0 -46L30 0L70 -30L60 30Z" fill="url(#pGold)" />
    <rect x={-62} y={22} width={124} height={20} rx={8} fill="url(#pBrass)" />
    {[-36, 0, 36].map((x) => (
      <circle key={x} cx={x} cy={32} r={7} fill="url(#pRuby)" strokeWidth={2} />
    ))}
  </g>
);

/* ---------- old ways of telling the time ---------- */
const SAND = '#e9cf98',
  SAND2 = '#b98d55';
/** a carved sandstone plinth that props stand on */
export const Plinth: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => (
  <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <rect x={x0} y={y} width={x1 - x0} height={120} fill={SAND} />
    <rect x={x0 - 14} y={y - 18} width={x1 - x0 + 28} height={26} rx={6} fill="#f3dfb2" />
    {[...Array(Math.floor((x1 - x0) / 90))].map((_, i) => (
      <path key={i} d={`M${x0 + 45 + i * 90} ${y + 30}q-20 30 0 60q20 -30 0 -60Z`} fill={SAND2} opacity={0.6} strokeWidth={2} />
    ))}
    <rect x={x0} y={y + 8} width={x1 - x0} height={14} fill="#fff4d6" opacity={0.6} stroke="none" />
  </g>
);
/** a sundial; sh = the angle of the shadow in degrees (0 = straight back) */
export const Sundial: React.FC<{x: number; y: number; sh: number; s?: number}> = ({x, y, sh, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-50 0L-36 -110H36L50 0Z" fill={SAND} />
    <ellipse cx={0} cy={-120} rx={150} ry={52} fill="#9a6a3a" />
    <ellipse cx={0} cy={-128} rx={150} ry={52} fill="#f6e3b8" />
    {[...Array(13)].map((_, i) => {
      const g = ((-90 + i * 15) * Math.PI) / 180;
      return <path key={i} d={`M0 -128L${Math.sin(g) * 136} ${-128 - Math.cos(g) * 46}`} stroke="#b98d55" strokeWidth={i % 3 ? 1.6 : 3} />;
    })}
    {/* the shadow of the gnomon */}
    <path d={`M0 -128L${Math.sin((sh * Math.PI) / 180) * 150} ${-128 - Math.cos((sh * Math.PI) / 180) * 50}`} stroke="#3a2410" strokeWidth={18} opacity={0.75} strokeLinecap="round" />
    <path d="M-4 -128L-4 -220L60 -128Z" fill="url(#pBrass)" />
  </g>
);
/** a sand glass; flip = 0..1 turns it over, q = how much sand has run */
export const Sandglass: React.FC<{t: number; x: number; y: number; flip: number; q: number; s?: number}> = ({t, x, y, flip, q, s = 1}) => {
  const top = 1 - q,
    run = flip >= 1 && q < 0.98;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <ellipse cx={0} cy={4} rx={90} ry={14} fill="#3a1a08" opacity={0.25} stroke="none" />
      <g transform={`translate(0 -130) rotate(${flip * 180})`}>
        <path d="M-60 -110Q-60 -40 -8 0Q-60 40 -60 110H60Q60 40 8 0Q60 -40 60 -110Z" fill="#dff4ff" fillOpacity={0.45} />
        {/* sand above and below */}
        <clipPath id="sgTop">
          <path d="M-60 -110Q-60 -40 -8 0H8Q60 -40 60 -110Z" />
        </clipPath>
        <clipPath id="sgBot">
          <path d="M-8 0Q-60 40 -60 110H60Q60 40 8 0Z" />
        </clipPath>
        {flip < 1 ? (
          <rect x={-70} y={110 - 90} width={140} height={90} fill={SAND} stroke="none" clipPath="url(#sgBot)" />
        ) : (
          <g stroke="none">
            {/* after the turn the full end is on top: its sand rests against the neck */}
            <rect x={-70} y={0} width={140} height={top * 100 + 1} fill={SAND} clipPath="url(#sgBot)" />
            <path d={`M-70 -110V${-110 + q * 80}Q0 ${-110 + q * 110} 70 ${-110 + q * 80}V-110Z`} fill={SAND} clipPath="url(#sgTop)" />
            {run && <path d={`M0 0V${-110 + q * 90}`} stroke={SAND2} strokeWidth={5} strokeDasharray="6 4" strokeDashoffset={t * 120} />}
          </g>
        )}
        <path d="M-60 -110Q-60 -40 -8 0Q-60 40 -60 110H60Q60 40 8 0Q60 -40 60 -110Z" fill="url(#pGlass)" />
        <rect x={-80} y={-130} width={160} height={22} rx={8} fill="url(#pWood)" />
        <rect x={-80} y={108} width={160} height={22} rx={8} fill="url(#pWood)" />
        {[-70, 70].map((x) => (
          <rect key={x} x={x - 6} y={-110} width={12} height={220} rx={6} fill="url(#pWoodH)" />
        ))}
      </g>
    </g>
  );
};
/** a candle with hour marks; burnt = 0..1 */
export const Candle: React.FC<{t: number; x: number; y: number; burnt: number; s?: number}> = ({t, x, y, burnt, s = 1}) => {
  const h = 260 * (1 - burnt * 0.45);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <ellipse cx={0} cy={0} rx={80} ry={18} fill="url(#pBrass)" />
      <rect x={-34} y={-h} width={68} height={h} fill="url(#pCandle)" />
      {[0.2, 0.4, 0.6, 0.8].map((q) =>
        q * 260 < h - 10 ? (
          <g key={q}>
            <path d={`M-34 ${-q * 260}h68`} stroke="#c21f45" strokeWidth={5} />
          </g>
        ) : null,
      )}
      <path d={`M-34 ${-h}q10 18 0 30M30 ${-h}q-6 22 4 40`} fill="none" stroke="#f3e6c8" strokeWidth={8} />
      <path d={`M0 ${-h}v-16`} strokeWidth={3} />
      <g stroke="none">
        <Glow x={0} y={-h - 40} r={90 + 8 * sn(t, 0.4)} c="#ffd76a" o={0.8} />
      </g>
      <g transform={`translate(0 ${-h - 18}) scale(${1 + sn(t, 0.21) * 0.08} ${1 + sn(t, 0.33) * 0.12})`} stroke="none">
        <path d="M0 -50Q22 -16 14 6Q8 18 0 18Q-8 18 -14 6Q-22 -16 0 -50Z" fill="#ffb02e" />
        <path d="M0 -28Q10 -8 7 6Q4 12 0 12Q-4 12 -7 6Q-10 -8 0 -28Z" fill="#fff6c0" />
      </g>
    </g>
  );
};
/** the ghatika: a copper bowl with a tiny hole, floating; fill = how much water is in it, sink = how far it has gone down */
export const Bowl: React.FC<{t: number; x: number; y: number; fill: number; sink: number; s?: number}> = ({t, x, y, fill, sink, s = 1}) => {
  const tilt = sink * 18 + sn(t, 2.2) * 2 * (1 - sink),
    bob = sn(t, 1.8) * 3 * (1 - sink);
  return (
    <g transform={`translate(${x} ${y + bob + sink * 120}) scale(${s})`}>
      <clipPath id="bowlAbove">
        <rect x={-300} y={-400 - sink * 120} width={600} height={400} />
      </clipPath>
      <g clipPath="url(#bowlAbove)">
        <g transform={`rotate(${tilt})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M-120 -40Q-116 60 0 70Q116 60 120 -40Z" fill="url(#pCopper)" />
          <ellipse cx={0} cy={-40} rx={120} ry={26} fill="#5a240a" />
          <clipPath id="bowlIn">
            <ellipse cx={0} cy={-40} rx={116} ry={23} />
          </clipPath>
          <ellipse cx={0} cy={-40} rx={116 * (0.3 + 0.7 * fill)} ry={23 * (0.3 + 0.7 * fill)} fill="#6ec3e0" stroke="none" opacity={fill > 0.02 ? 0.9 : 0} />
          {fill < 0.98 && <path d={`M0 -40v${-14 - 6 * Math.abs(sn(t, 0.2))}`} stroke="#bfe9ff" strokeWidth={4} strokeLinecap="round" />}
          <ellipse cx={0} cy={-40} rx={120} ry={26} fill="none" stroke="url(#pBrassH)" strokeWidth={8} />
          <path d="M-90 0Q-60 40 -10 44" fill="none" stroke="#ffd7a6" strokeWidth={6} opacity={0.6} />
        </g>
      </g>
      {/* rings on the water */}
      {[0, 1, 2].map((i) => {
        const q = ((t * 0.6 + i / 3) % 1 + 1) % 1;
        return <ellipse key={i} cx={0} cy={-sink * 120} rx={130 + q * 140} ry={(130 + q * 140) * 0.18} fill="none" stroke="#e8f8ff" strokeWidth={3} opacity={(1 - q) * 0.7} />;
      })}
    </g>
  );
};

/* ---------- the pendulum clock of 1656 ---------- */
/** a tall wooden clock; its pendulum swings by angle a, its hands show `time` (in minutes) */
export const Clock: React.FC<{t: number; x: number; y: number; s?: number; a: number; time: number; pend?: number; face?: number; door?: number; drop?: number}> = ({t, x, y, s = 1, a, time, pend = 1, face = 0, door = 1, drop = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={10} cy={6} rx={200} ry={22} fill="#3a1a08" opacity={0.3} stroke="none" />
    {/* case */}
    <path d="M-150 0V-560H150V0Z" fill="url(#pWoodH)" />
    <path d="M-170 0H170V-40H-170Z" fill="url(#pWood)" />
    <path d="M-170 -560H170V-600H-170Z" fill="url(#pWood)" />
    <path d="M-160 -600V-760Q0 -880 160 -760V-600Z" fill="url(#pWoodH)" />
    <path d="M-30 -850Q0 -900 30 -850L0 -820Z" fill="url(#pBrass)" />
    {/* window with the pendulum */}
    <rect x={-100} y={-520} width={200} height={440} rx={20} fill="#3a1d0c" />
    <g transform={`translate(0 ${-500 - (1 - drop) * 900}) rotate(${-a})`} opacity={pend}>
      <path d="M0 0V300" stroke="#e8b23a" strokeWidth={8} />
      <circle cy={330} r={46} fill="url(#pGold)" />
      <ellipse cx={-16} cy={314} rx={12} ry={7} fill="#fff" opacity={0.8} stroke="none" />
    </g>
    <rect x={-100} y={-520} width={200} height={440} rx={20} fill="url(#pGlass)" opacity={door} />
    {/* the dial */}
    <circle cx={0} cy={-690} r={118} fill="url(#pBrass)" />
    <circle cx={0} cy={-690} r={100} fill="url(#pDial)" />
    {[...Array(12)].map((_, i) => (
      <path key={i} d="M0 -780v16" strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${i * 30} 0 -690)`} />
    ))}
    <path d="M0 -690V-750" strokeWidth={8} strokeLinecap="round" transform={`rotate(${time * 6} 0 -690)`} />
    <path d="M0 -690V-728" strokeWidth={10} strokeLinecap="round" transform={`rotate(${time * 0.5} 0 -690)`} />
    <circle cx={0} cy={-690} r={10} fill="#c21f45" />
    {face > 0 && (
      <g transform={`translate(0 -660) scale(${face})`}>
        <ellipse cx={-34} cy={-16} rx={9} ry={12} fill="#1b1014" stroke="none" />
        <ellipse cx={34} cy={-16} rx={9} ry={12} fill="#1b1014" stroke="none" />
        <path d="M-30 14Q0 44 30 14" fill="#7c2f33" strokeWidth={4} />
        <ellipse cx={-56} cy={8} rx={12} ry={7} fill="#ff8aa0" opacity={0.6} stroke="none" />
        <ellipse cx={56} cy={8} rx={12} ry={7} fill="#ff8aa0" opacity={0.6} stroke="none" />
      </g>
    )}
  </g>
);
/** a brass gear wheel */
export const Gear: React.FC<{x: number; y: number; r: number; a: number; n?: number; c?: string}> = ({x, y, r, a, n = 18, c = 'url(#pBrass)'}) => {
  const pts: string[] = [];
  for (let i = 0; i < n * 4; i++) {
    const g = (i / (n * 4)) * Math.PI * 2,
      R = i % 4 < 2 ? r : r * 0.86;
    pts.push(`${Math.cos(g) * R},${Math.sin(g) * R}`);
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <polygon points={pts.join(' ')} fill={c} />
      <circle r={r * 0.68} fill="#b97a1c" opacity={0.5} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={-r * 0.06} y={-r * 0.7} width={r * 0.12} height={r * 0.7} fill={c} transform={`rotate(${i * 72})`} />
      ))}
      <circle r={r * 0.18} fill="url(#pGold)" />
    </g>
  );
};
/** an anchor escapement: the anchor rocks with the pendulum */
export const Anchor: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${-a})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d={`M${-r} ${r * 0.5}Q0 ${-r * 0.7} ${r} ${r * 0.5}L${r * 0.8} ${r * 0.7}Q0 ${-r * 0.4} ${-r * 0.8} ${r * 0.7}Z`} fill="url(#pBrass)" />
    <circle r={r * 0.16} fill="url(#pGold)" />
    <path d={`M0 0V${r * 2.4}`} stroke={INK} strokeWidth={10} />
    <path d={`M0 0V${r * 2.4}`} stroke="#e8b23a" strokeWidth={5} />
  </g>
);

/* ---------- the atom: a nucleus and its electrons, trembling ---------- */
export const Atom: React.FC<{t: number; x: number; y: number; r: number; shake?: number}> = ({t, x, y, r, shake = 1}) => {
  const jx = Math.sin(t * 61) * r * 0.03 * shake,
    jy = Math.cos(t * 53) * r * 0.03 * shake;
  return (
    <g transform={`translate(${x + jx} ${y + jy})`}>
      <Glow x={0} y={0} r={r * 2} c="#9fe8ff" o={0.8} />
      {[0, 60, 120].map((g, i) => (
        <g key={g} transform={`rotate(${g + t * 10})`}>
          <ellipse rx={r} ry={r * 0.34} fill="none" stroke="#ffffff" strokeWidth={r * 0.035} opacity={0.85} />
          <circle cx={Math.cos(t * (3 + i) + i) * r} cy={Math.sin(t * (3 + i) + i) * r * 0.34} r={r * 0.08} fill="#7fe3ff" stroke="#1b5a7a" strokeWidth={r * 0.015} />
        </g>
      ))}
      {[...Array(7)].map((_, i) => {
        const g = i * 2.4;
        return <circle key={i} cx={Math.cos(g) * r * 0.1 * (i ? 1 : 0)} cy={Math.sin(g) * r * 0.1 * (i ? 1 : 0)} r={r * 0.1} fill={i % 2 ? 'url(#pRuby)' : 'url(#pGold)'} stroke={INK} strokeWidth={r * 0.012} />;
      })}
    </g>
  );
};

export {Glow, Spark, Txt};
