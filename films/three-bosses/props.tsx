// Clock, garlands, path, orders and every object of this film. All numbers come from the functions at the top.
import React from 'react';
import {L, LE, Place, Txt as KTxt, back, cl, eio, fontFamily, kf, mix, pr, rnd, sn, wd, type P, type View} from '@kit';
import {BLUE, COL, CREAM, GOLD, K, NAVY, PINK, VIOLET, lin, popIn, type Who} from './cast';

/* ---- THE DAY. Minutes after four o'clock at every moment of the film, and what is done by then ---- */
export const CROSS = () => [
  [wd(2, 'gate') - 0.1, 0], [wd(2, 'food', 1) + 0.2, 1], [wd(2, 'salad') + 0.3, 1], [wd(2, 'flower') + 0.4, 2],
  [wd(3, 'gate', 1) - 0.3, 2], [wd(3, 'gate', 1), 3], [wd(3, 'kitchen'), 4], [wd(3, 'flowers'), 5], [wd(3, 'gate', 2), 6], [wd(3, 'gate', 2) + 0.7, 6], [wd(3, 'nine') + 0.35, 9],
] as [number, number][];
/** how many times she has crossed the lawn */
export const crossings = (t: number) => kf(t, CROSS(), lin);
export const minuteAt = (t: number) =>
  kf(
    t,
    [
      ...CROSS().map(([a, n]) => [a, (n * 10) / 9] as [number, number]),
      [L(4), 10], [wd(4, 'my'), 15], [wd(6, 'relaxes'), 20], [L(7), 21], [LE(10), 58],
      [wd(11, 'Five'), 60], [L(12), 60], [LE(13), 65], [wd(14, 'garlands', 1) - 0.4, 65], [LE(14), 73],
      [L(16) - 0.4, 84], [wd(16, 'sit') - 0.1, 85], [LE(16), 90], [L(17) - 0.4, 108.4], [wd(17, 'goes'), 109.34], [wd(17, 'up'), 110], [LE(17), 114], [wd(18, 'gate'), 116], [LE(18), 120], [LE(19), 128],
    ],
    lin,
  );
/** sixty garlands, forty seconds each: thirty by 5:25, a rest until 5:30, the other thirty by 5:50 */
export const garlandsAt = (m: number) => (m < 65 ? 0 : m <= 85 ? (m - 65) * 1.5 : m <= 90 ? 30 : Math.min(60, 30 + (m - 90) * 1.5));
export const garlands = (t: number) => garlandsAt(minuteAt(t));

/* ---- HER PATH: three rounds of gate, kitchen, flower table = nine crossings, drawn on the painting `aerial` ---- */
export const GATE: P = [170, 560],
  KIT: P = [1440, 330],
  FLO: P = [1470, 850];
const corner = (n: number): P => {
  const c = [GATE, KIT, FLO][n % 3],
    r = 1 - Math.floor(n / 3) * 0.2 - (n % 3) * 0.05; // every round she turns a little earlier
  return [mix(985, c[0], r), mix(575, c[1], r)];
};
const poly = (u: number): P => {
  const v = cl(u, 0, 8.9999),
    n = Math.floor(v),
    a = corner(n),
    b = corner(n + 1);
  return [mix(a[0], b[0], v - n), mix(a[1], b[1], v - n)];
};
/** where she is after u crossings (0 to 9) */
export const walkAt = (u: number): P => {
  let x = 0,
    y = 0;
  for (let i = -3; i <= 3; i++) {
    const p = poly(u + i * 0.075);
    x += p[0] / 7;
    y += p[1] / 7;
  }
  return [x + Math.sin(u * 5.1) * 12, y + Math.cos(u * 4.3) * 14];
};
/** the sweet itself: three turns from the outside in, starting at the gate side, in units of its own radius */
export const sweetAt = (q: number): P => {
  const g = Math.PI + q * Math.PI * 2 * 3,
    r = (1 - q * 0.8) * (1 + 0.035 * Math.sin(g * 2.6));
  return [Math.cos(g) * r, Math.sin(g) * r];
};
export const line = (pts: P[]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
/** her path up to crossing u; m = 0 as walked, 1 = exactly a jalebi */
export const pathPts = (u: number, m = 0, N = 150): P[] => {
  const n = Math.max(2, Math.ceil((N * u) / 9));
  return [...Array(n + 1)].map((_, i) => {
    const q = (i / n) * (u / 9),
      w = walkAt(q * 9),
      s = sweetAt(q);
    return [mix(w[0], 960 + s[0] * 440, m), mix(w[1], 545 + s[1] * 440, m)] as P;
  });
};
/** a tube of golden syrup along any line: the look of the painted jalebis */
export const Tube: React.FC<{d: string; w: number; o?: number; dull?: number}> = ({d, w, o = 1, dull = 0}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
    <path d={d} stroke="#9c4f10" strokeWidth={w * 1.24} />
    <path d={d} stroke={dull ? '#93a83c' : '#ea8a12'} strokeWidth={w} />
    <path d={d} stroke={dull ? '#b4c653' : '#ffb02c'} strokeWidth={w * 0.62} transform={`translate(${-w * 0.09} ${-w * 0.1})`} />
    <path d={d} stroke={dull ? '#dfe9a0' : '#fff0b4'} strokeWidth={w * 0.14} strokeDasharray={`${w * 1.6} ${w * 2.1} ${w * 0.4} ${w * 1.3}`} transform={`translate(${-w * 0.2} ${-w * 0.22})`} />
  </g>
);
const SWEET = line([...Array(110)].map((_, i) => sweetAt(i / 109)).map(([x, y]) => [x * 100, y * 100] as P)) + 'M-96 -8Q-60 40 -20 74M44 -78Q30 -30 58 14';
export const Jalebi: React.FC<{x: number; y: number; r: number; a?: number; steam?: number; t?: number; dull?: number; sx?: number}> = ({x, y, r, a = 0, steam = 0, t = 0, dull = 0, sx = 1}) => (
  <g>
    {steam > 0 && <Steam t={t} x={x} y={y - r * 0.9} s={r / 60} o={steam} />}
    <g transform={`translate(${x} ${y}) scale(${(r / 112) * sx} ${r / 112}) rotate(${a})`}>
      <Tube d={SWEET} w={24} dull={dull} />
      {dull > 0 &&
        [[-70, -52], [40, 70], [84, -10], [-20, 20], [10, -90]].map(([p, q], i) => (
          <g key={i} transform={`translate(${p} ${q}) rotate(${i * 67})`}>
            <path d="M0 0Q-8 -24 -18 -30M0 0Q0 -28 4 -38M0 0Q8 -20 20 -26" stroke="#4f7d22" strokeWidth={6} fill="none" strokeLinecap="round" />
            {i % 2 === 0 && <use href="#fWhite" transform="scale(.7)" />}
          </g>
        ))}
    </g>
  </g>
);
export const Steam: React.FC<{t: number; x: number; y: number; s?: number; o?: number}> = ({t, x, y, s = 1, o = 1}) => (
  <g fill="none" stroke="#fff" strokeLinecap="round">
    {[-1, 0, 1].map((i) => {
      const q = (t * 0.45 + i * 0.31 + 1) % 1;
      return <path key={i} d={`M${x + i * 26 * s} ${y - q * 56 * s}q${-15 * s} ${-18 * s} 0 ${-36 * s}q${15 * s} ${-18 * s} 0 ${-36 * s}`} strokeWidth={9 * s} opacity={o * 0.85 * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

/* ---- colours, flowers and small shared things: one <Defs/> in every scene ---- */
const petals = (n: number, r: number, w: number) => [...Array(n)].map((_, i) => <ellipse key={i} cx={0} cy={-r} rx={w} ry={w * 0.92} transform={`rotate(${(360 / n) * i})`} />);
const Puff: React.FC<{id: string; a: string; b: string; c: string; k: string}> = ({id, a, b, c, k}) => (
  <g id={id}>
    <g fill={a} stroke={k} strokeWidth={3.4}>
      {petals(9, 14, 7.4)}
    </g>
    <circle r={14} fill={a} />
    <g fill={b}>{petals(7, 8.4, 5)}</g>
    <g fill={c}>{petals(5, 3.6, 3.2)}</g>
  </g>
);
export const Defs: React.FC = () => (
  <defs>
    <Puff id="fMari" a="#f98a16" b="#ffa62e" c="#ffc75a" k="#a64c08" />
    <Puff id="fSun" a="#ffc21f" b="#ffd957" c="#fff0a0" k="#b0730a" />
    <Puff id="fRose" a="#f0357c" b="#ff6da3" c="#ffb0cd" k="#96124a" />
    <Puff id="fWhite" a="#ffffff" b="#fdf3dc" c="#ffd957" k="#a08a68" />
    <g id="pScissors" stroke={K} strokeWidth={3} strokeLinejoin="round">
      <path d="M-3 -2L30 -52L36 -46L6 6Z" fill="#dfe7ee" />
      <path d="M3 -2L-30 -52L-36 -46L-6 6Z" fill="#f8fbfd" />
      <path d="M-5 4Q-34 10 -30 34Q-22 50 -8 38Q2 24 3 6ZM-20 20Q-10 16 -8 24Q-12 34 -18 32Q-24 28 -20 20Z" fill="#ff5d8f" fillRule="evenodd" />
      <path d="M5 4Q34 10 30 34Q22 50 8 38Q-2 24 -3 6ZM20 20Q10 16 8 24Q12 34 18 32Q24 28 20 20Z" fill="#f0357c" fillRule="evenodd" />
      <circle r={5} fill={GOLD} />
    </g>
    <linearGradient id="gGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3b4" />
      <stop offset=".5" stopColor="#ffc93c" />
      <stop offset="1" stopColor="#d98a14" />
    </linearGradient>
    <linearGradient id="gSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#cfd9e2" />
      <stop offset="1" stopColor="#93a3b4" />
    </linearGradient>
    <linearGradient id="gWood" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#f0c78c" />
      <stop offset="1" stopColor="#c98f50" />
    </linearGradient>
    <linearGradient id="gRoyal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff5c9a" />
      <stop offset="1" stopColor="#c81c62" />
    </linearGradient>
    <radialGradient id="gDial" cx=".4" cy=".34" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#f1ead8" />
    </radialGradient>
    <linearGradient id="gGlass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".85" />
      <stop offset=".5" stopColor="#d8f0fa" stopOpacity=".5" />
      <stop offset="1" stopColor="#a8d4e8" stopOpacity=".7" />
    </linearGradient>
    <radialGradient id="gOil" cx=".45" cy=".4" r=".8">
      <stop offset="0" stopColor="#ffd76a" />
      <stop offset="1" stopColor="#d98a1c" />
    </radialGradient>
    <linearGradient id="gSamosa" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffdc8c" />
      <stop offset="1" stopColor="#d18a34" />
    </linearGradient>
    <clipPath id="counter">
      <rect x={-200} y={-300} width={2400} height={1266} />
    </clipPath>
  </defs>
);
export const Txt: typeof KTxt = (p) => (
  <g stroke="none">
    <KTxt {...p} />
  </g>
);

/* ---- clocks ---- */
/** min = minutes after four o'clock */
export const Clock: React.FC<{x: number; y: number; r: number; min: number; wedge?: [number, number]; stand?: boolean; ghost?: number}> = ({x, y, r, min, wedge, stand, ghost}) => {
  const m = 240 + min,
    arc = (a: number, b: number) => {
      const p = (g: number) => `${Math.sin((g * Math.PI) / 30) * 80} ${-Math.cos((g * Math.PI) / 30) * 80}`;
      return `M0 0L${p(a)}A80 80 0 ${b - a > 30 ? 1 : 0} 1 ${p(b)}Z`;
    };
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 100})`} strokeLinejoin="round">
      {stand && <path d="M-26 88L-40 128H40L26 88Z" fill="#fff" stroke={K} strokeWidth={7} />}
      <circle r={106} fill={K} />
      <circle r={100} fill="url(#gGold)" />
      <circle r={86} fill="url(#gDial)" stroke={K} strokeWidth={4} />
      {wedge && wedge[1] > wedge[0] + 0.05 && <path d={arc(wedge[0], Math.min(wedge[1], wedge[0] + 59.9))} fill="#ff8db7" opacity={0.75} />}
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={i % 3 ? -2.6 : -4.5} y={-78} width={i % 3 ? 5.2 : 9} height={i % 3 ? 11 : 19} rx={2} fill={NAVY} transform={`rotate(${i * 30})`} />
      ))}
      {ghost !== undefined && <rect x={-6} y={-46} width={12} height={54} rx={6} fill={PINK} opacity={0.55} transform={`rotate(${ghost})`} />}
      <rect x={-6.5} y={-47} width={13} height={56} rx={6.5} fill={NAVY} transform={`rotate(${m / 2})`} />
      <rect x={-4.5} y={-70} width={9} height={80} rx={4.5} fill={PINK} transform={`rotate(${m * 6})`} />
      <circle r={9} fill={GOLD} stroke={K} strokeWidth={4} />
      <path d="M-58 -46A74 74 0 0 1 -10 -73" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity=".9" />
    </g>
  );
};
/** sec = what the hand shows; text = the reading in the window */
export const Watch: React.FC<{x: number; y: number; r: number; sec: number; text?: string; a?: number; press?: number; face?: boolean}> = ({x, y, r, sec, text, a = 0, press = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`} strokeLinejoin="round">
    <rect x={-14} y={-140 + press * 10} width={28} height={34} rx={6} fill="url(#gGold)" stroke={K} strokeWidth={7} />
    <g transform="rotate(38)">
      <rect x={-10} y={-126} width={20} height={26} rx={5} fill="url(#gSteel)" stroke={K} strokeWidth={6} />
    </g>
    <circle r={106} fill={K} />
    <circle r={99} fill="url(#gSteel)" />
    <circle r={84} fill="url(#gDial)" stroke={K} strokeWidth={5} />
    <path d={`M0 0L0 -66A66 66 0 ${(sec % 60) > 30 ? 1 : 0} 1 ${Math.sin(((sec % 60) * Math.PI) / 30) * 66} ${-Math.cos(((sec % 60) * Math.PI) / 30) * 66}Z`} fill="#ffc8dc" />
    {[...Array(60)].map((_, i) => (
      <rect key={i} x={i % 5 ? -1 : -2.6} y={-79} width={i % 5 ? 2 : 5.2} height={i % 5 ? 7 : 14} fill={NAVY} transform={`rotate(${i * 6})`} />
    ))}
    {text && (
      <g>
        <rect x={-39} y={18} width={78} height={36} rx={9} fill="#fff" stroke={K} strokeWidth={4} />
        <Txt x={0} y={46} s={28} c={NAVY}>
          {text}
        </Txt>
      </g>
    )}
    <rect x={-3.6} y={-72} width={7.2} height={90} rx={3.6} fill={PINK} transform={`rotate(${sec * 6})`} />
    <circle r={9} fill={GOLD} stroke={K} strokeWidth={4} />
    <path d="M-60 -44A74 74 0 0 1 -12 -73" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity=".9" />
  </g>
);

/* ---- garlands on the beam of the painted canopy: sixty hooks, sixty strings of flowers ---- */
export const BEAM = 462,
  hookX = (i: number) => 28 + i * 31.6; // i = 0..59
const FL = ['#fMari', '#fSun', '#fRose', '#fMari', '#fWhite'];
export const Strand: React.FC<{x: number; y: number; k?: number; i?: number; sway?: number; s?: number; n?: number}> = ({x, y, k = 1, i = 0, sway = 0, s = 1, n = 8}) =>
  k <= 0.02 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
      <path d={`M0 -8V${n * 17 * k}`} stroke="#8a6a3a" strokeWidth={3} />
      {[...Array(n)].map((_, j) => ((j + 0.4) / n > k ? null : <use key={j} href={j === n - 1 ? '#fRose' : FL[(i % 2 ? j + 2 : j) % 5]} transform={`translate(${Math.sin(j * 1.9 + i) * 1.6} ${j * 17 + 8}) scale(${j === n - 1 ? 0.62 : 0.5}) rotate(${j * 40 + i * 20})`} />))}
    </g>
  );
export const Hooks: React.FC<{lit?: number; from?: number}> = ({lit = 0}) => (
  <g>
    {[...Array(60)].map((_, i) => {
      const on = i < lit;
      return (
        <g key={i} transform={`translate(${hookX(i)} ${BEAM})`}>
          <path d="M0 -8V2Q0 9 6 7" stroke={K} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M0 -8V2Q0 9 6 7" stroke={on ? PINK : '#e8c26a'} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);
/** the first thirty go up from the right end to the middle, the other thirty from the left end to the middle: number sixty hangs under the clock */
export const hookOf = (n: number) => (n < 30 ? 59 - n : n - 30);
const turnOf = (hook: number) => (hook >= 30 ? 59 - hook : hook + 30);
/** n garlands are up; the one being hung unrolls */
export const Garlands: React.FC<{t: number; n: number; shake?: number}> = ({t, n, shake = 0}) => (
  <g>
    {[...Array(60)].map((_, i) => {
      const k = cl(n - turnOf(i));
      return <Strand key={i} x={hookX(i)} y={BEAM} i={i} k={k} sway={sn(t, 3.1, i * 0.045) * (1.6 + shake * 5)} />;
    })}
  </g>
);
/** the wedding lawn: canopy, hooks, garlands and the clock on top of it. Things pinned to it use the pixels of the painting */
export const Lawn: React.FC<{t: number; v: View; n?: number; min?: number; lit?: number; shake?: number; ghost?: number; clock?: boolean; blur?: boolean; children?: any}> = ({t, v, n = 0, min, lit, shake, ghost, clock = true, blur, children}) => (
  <Place id={blur ? 'lawn_blur' : 'lawn'} v={v} d={1}>
    {!blur && clock && <Clock x={960} y={296} r={82} min={min ?? minuteAt(t)} stand ghost={ghost} />}
    {!blur && <Hooks lit={lit} />}
    {!blur && n > 0 && <Garlands t={t} n={n} shake={shake} />}
    {children}
  </Place>
);

/* ---- orders: a ribbon you can pull, and a slip of card with the words on it ---- */
export const Ribbon: React.FC<{t: number; a: P; b: P; who: Who | 'gold'; taut?: number; w?: number; o?: number; seed?: number; len?: number}> = ({t, a, b, who, taut = 1, w = 16, o = 1, seed = 0, len = 1}) => {
  if (o <= 0 || len <= 0) return null;
  const c = who === 'gold' ? [GOLD, '#fff0b0', '#d08a18'] : COL[who],
    dx = b[0] - a[0],
    dy = b[1] - a[1],
    D = Math.hypot(dx, dy) || 1,
    N = 26,
    pts = [...Array(N + 1)].map((_, i) => {
      const q = (i / N) * len,
        e = Math.sin(q * Math.PI),
        wave = e * (mix(26, 3, taut) * Math.sin(q * 9 - t * 5 + seed) + mix(0.22 * D, 0, taut) * 0.7);
      return [a[0] + dx * q + (-dy / D) * wave * 0.4, a[1] + dy * q + e * mix(D * 0.16, 0, taut) + wave * 0.6] as P;
    }),
    d = line(pts);
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
      <path d={d} stroke={c[2]} strokeWidth={w + 7} />
      <path d={d} stroke={c[0]} strokeWidth={w} />
      <path d={d} stroke={c[1]} strokeWidth={w * 0.26} transform={`translate(0 ${-w * 0.2})`} />
    </g>
  );
};
const wide = (s: string, z: number) => [...s].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.95 : /[iIl.,:!' ]/.test(ch) ? 0.36 : /[A-Z0-9]/.test(ch) ? 0.75 : 0.62), 0) * z;
/** an order: a card in the colour of the manager who gave it */
export const Slip: React.FC<{x: number; y: number; s?: number; who: Who | 'gold'; k?: number; a?: number; children: string}> = ({x, y, s = 44, who, k = 1, a = 0, children}) => {
  if (k <= 0) return null;
  const c = who === 'gold' ? [GOLD, '#fff0b0', '#d08a18'] : COL[who],
    w = wide(children, s) + s * 1.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} strokeLinejoin="round">
      <rect x={-w / 2 + 5} y={-s * 0.95 + 8} width={w} height={s * 1.9} rx={s * 0.3} fill="#5a4a30" opacity=".22" />
      <rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.9} rx={s * 0.3} fill={CREAM} stroke={c[2]} strokeWidth={s * 0.14} />
      <path d={`M${-w / 2 + s * 0.2} ${-s * 0.62}H${w / 2 - s * 0.2}`} stroke={c[0]} strokeWidth={s * 0.2} strokeLinecap="round" />
      <Txt x={0} y={s * 0.52} s={s} c={c[2]}>
        {children}
      </Txt>
    </g>
  );
};
/** the name of a principle, after we have seen it work: a big hanging board with the thinker's name under it */
export const Title: React.FC<{t: number; a: number; b?: number; x?: number; y: number; s?: number; by?: 'FAYOL' | 'TAYLOR'; children: string}> = ({t, a, b = 1e9, x = 960, y, s = 104, by, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.45) * (1 - pr(t, b - 0.22, b)),
    w = wide(children, s) + s * 1.1,
    c = by === 'TAYLOR' ? ['#17858f', '#0d5b66'] : [PINK, '#a5134d'];
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 4.1) * 0.6 + (1 - p) * -6}) scale(${p})`} strokeLinejoin="round">
      {by && (
        <g transform={`translate(0 ${s * 1.22})`}>
          <path d={`M${-s * 1.9} ${-s * 0.42}H${s * 1.9}L${s * 1.6} ${s * 0.04}L${s * 1.9} ${s * 0.46}H${-s * 1.9}L${-s * 1.6} ${s * 0.04}Z`} fill={GOLD} stroke={K} strokeWidth={6} />
          <Txt x={0} y={s * 0.23} s={s * 0.5} c="#4a2c05">
            {by}
          </Txt>
        </g>
      )}
      <rect x={-w / 2 + 8} y={-s * 0.86 + 12} width={w} height={s * 1.72} rx={s * 0.36} fill="#4a3a20" opacity=".22" />
      <rect x={-w / 2} y={-s * 0.86} width={w} height={s * 1.72} rx={s * 0.36} fill="#fff" stroke={K} strokeWidth={7} />
      <rect x={-w / 2 + 11} y={-s * 0.86 + 11} width={w - 22} height={s * 1.72 - 22} rx={s * 0.28} fill={c[0]} />
      <rect x={-w / 2 + 24} y={-s * 0.86 + 22} width={w - 48} height={s * 0.3} rx={s * 0.15} fill="#fff" opacity=".22" />
      <Txt x={0} y={s * 0.36} s={s} c="#fff">
        {children}
      </Txt>
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${(d * w) / 2} ${-s * 0.72})`}>
          <use href="#fMari" transform="scale(1.6)" />
          <use href="#fSun" transform={`translate(${-d * 30} -12) scale(1.1)`} />
          <use href="#fWhite" transform={`translate(${d * 6} 32) scale(1)`} />
        </g>
      ))}
    </g>
  );
};
/** a short note in navy on cream */
export const Note: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; bg?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 52, c = NAVY, bg = CREAM, r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b)),
    w = wide(children, s) + s * 1.2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + sn(t, 3.7) * 0.7}) scale(${p})`}>
      <rect x={-w / 2 + 5} y={-s * 0.85 + 8} width={w} height={s * 1.7} rx={s * 0.5} fill="#4a3a20" opacity=".2" />
      <rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.7} rx={s * 0.5} fill={bg} stroke={K} strokeWidth={6} />
      <Txt x={0} y={s * 0.36} s={s} c={c}>
        {children}
      </Txt>
    </g>
  );
};

/* ---- seen from above: she and the horse, small ---- */
export const TopHer: React.FC<{t: number; x: number; y: number; a: number; s?: number; go?: number}> = ({t, x, y, a, s = 1, go = 1}) => {
  const q = Math.sin(t * 16) * go;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={K} strokeWidth={4} strokeLinejoin="round">
      <ellipse cx={-6} cy={12} rx={34} ry={30} fill="#3d4a2c" opacity=".22" stroke="none" />
      <ellipse cx={q * 18} cy={-13} rx={15} ry={8} fill="#fff" />
      <ellipse cx={-q * 18} cy={13} rx={15} ry={8} fill="#fff" />
      <ellipse rx={17} ry={36} fill="#ffb91e" />
      <ellipse cx={-q * 16} cy={-36} rx={13} ry={8} fill="#d5945f" />
      <ellipse cx={q * 16} cy={36} rx={13} ry={8} fill="#d5945f" />
      <path d={`M-10 0Q-30 ${q * 6} -46 ${q * 10}`} stroke={K} strokeWidth={15} fill="none" strokeLinecap="round" />
      <circle r={19} fill="#332824" />
      <path d="M-10 -8Q2 -14 12 -6" stroke="#6b5a50" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};
export const TopHorse: React.FC<{t: number; x: number; y: number; a: number; s?: number; go?: number}> = ({t, x, y, a, s = 1, go = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={K} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={-8} cy={16} rx={92} ry={36} fill="#3d4a2c" opacity=".2" stroke="none" />
    <path d={`M-76 0Q-104 ${sn(t, 1.4) * 8} -124 ${sn(t, 1.4) * 14}Q-104 ${-8 + sn(t, 1.4) * 8} -76 -8Z`} fill="#efe0be" />
    <path d="M-78 0Q-78 -30 -40 -30Q0 -24 34 -26Q60 -22 74 -12L106 -10Q124 0 106 10L74 12Q60 22 34 26Q0 24 -40 30Q-78 30 -78 0Z" fill="#fbf3df" />
    <path d={`M22 -5Q60 -10 84 -4Q60 8 22 6Z`} fill="#e4d2ab" />
    <path d={`M84 -12l${8 + go * 2} -14l8 14ZM84 12l${8 + go * 2} 14l8 -14Z`} fill="#fbf3df" />
  </g>
);
/** the little map in the corner: the lawn from above with the path so far */
export const MiniMap: React.FC<{t: number; a: number; b: number; x: number; y: number; r?: number}> = ({t, a, b, x, y, r = 165}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b)),
    u = crossings(t),
    at = walkAt(u),
    nx = walkAt(Math.min(9, u + 0.05)),
    g = (Math.atan2(nx[1] - at[1], nx[0] - at[0]) * 180) / Math.PI,
    k = r / 560;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <clipPath id="mini">
        <rect x={-r * 1.62} y={-r} width={r * 3.24} height={r * 2} rx={30} />
      </clipPath>
      <rect x={-r * 1.62 - 9} y={-r - 9} width={r * 3.24 + 18} height={r * 2 + 18} rx={38} fill="#fff" stroke={K} strokeWidth={5} />
      <g clipPath="url(#mini)">
        <g transform={`scale(${k}) translate(-960 -540)`}>
          <Place id="aerial" v={{cx: 960, cy: 540, z: 1.03}} d={1}>
            {u > 0.02 && <Tube d={line(pathPts(u))} w={40} />}
            <TopHer t={t} x={at[0]} y={at[1]} a={g} s={2.3} go={1} />
          </Place>
        </g>
      </g>
    </g>
  );
};

/* ---- things ---- */
export const Vase: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-10 -96Q-40 -130 -30 -160M0 -96Q0 -150 6 -176M8 -96Q36 -130 40 -150" stroke="#4d8a34" strokeWidth={6} fill="none" />
    <use href="#fRose" transform="translate(-32 -164) scale(1.3)" />
    <use href="#fSun" transform="translate(6 -184) scale(1.5)" />
    <use href="#fMari" transform="translate(42 -156) scale(1.3)" />
    <use href="#fWhite" transform="translate(-6 -140) scale(1.1)" />
    <path d="M-18 -104H18L14 -84Q46 -62 38 -28Q32 0 0 0Q-32 0 -38 -28Q-46 -62 -14 -84Z" fill="#8fc7ee" stroke={K} strokeWidth={6} />
    <path d="M-38 -46Q0 -30 38 -46L38 -34Q0 -18 -38 -34Z" fill="#fff" opacity=".8" />
    <path d="M-24 -66Q-32 -48 -28 -30" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
export const Ladder: React.FC<{x: number; y: number; h: number; w?: number; a?: number}> = ({x, y, h, w = 86, a = 0}) => {
  const n = Math.max(3, Math.round(h / 58));
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinecap="round">
      {[...Array(n)].map((_, i) => {
        const Y = -((i + 0.6) / n) * h,
          q = mix(1, 0.72, -Y / h);
        return (
          <g key={i}>
            <path d={`M${(-w / 2) * q} ${Y}H${(w / 2) * q}`} stroke={K} strokeWidth={17} />
            <path d={`M${(-w / 2) * q} ${Y}H${(w / 2) * q}`} stroke="#ffd58e" strokeWidth={9} />
          </g>
        );
      })}
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${(d * w) / 2} 0L${d * w * 0.36} ${-h}`} stroke={K} strokeWidth={20} />
          <path d={`M${(d * w) / 2} 0L${d * w * 0.36} ${-h}`} stroke="#e8b064" strokeWidth={12} />
          <path d={`M${(d * w) / 2 - 2} -4L${d * w * 0.36 - 2} ${-h}`} stroke="#ffe2ab" strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};
export const Yarn: React.FC<{x: number; y: number; r?: number; a?: number}> = ({x, y, r = 40, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 40})`} strokeLinecap="round">
    <circle r={40} fill="#f7d9a0" stroke={K} strokeWidth={6} />
    <path d="M-34 -14Q0 -40 34 -10M-38 4Q0 -24 38 8M-32 20Q4 -6 32 24M-18 -34Q-34 4 -8 38M8 -38Q-8 0 18 34M26 -28Q12 4 34 14" stroke="#c4914a" strokeWidth={4.5} fill="none" />
    <path d="M-24 -20Q-14 -30 0 -31" stroke="#fff" strokeWidth={5} fill="none" />
  </g>
);
export const Shears: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => <use href="#pScissors" transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} />;
export const Samosa: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 -62Q8 -62 14 -52L52 -8Q58 4 44 6Q0 14 -44 6Q-58 4 -52 -8L-14 -52Q-8 -62 0 -62Z" fill="url(#gSamosa)" stroke={K} strokeWidth={6} />
    <path d="M-44 -4l10 -9l10 9l10 -9l10 9l10 -9l10 9l10 -9l10 9" stroke="#a5661e" strokeWidth={4} fill="none" />
    <path d="M-10 -46Q-22 -32 -30 -22" stroke="#fff3c8" strokeWidth={6} fill="none" opacity=".85" />
    <circle cx={12} cy={-26} r={3} fill="#b87a30" />
    <circle cx={24} cy={-16} r={2.6} fill="#b87a30" />
  </g>
);
export const Car: React.FC<{t: number; x: number; y: number; s?: number; c?: string; d?: string; flip?: boolean; go?: number; bump?: number; children?: any}> = ({t, x, y, s = 1, c = '#58b4e8', d = '#2f7fb4', flip, go = 0, bump = 0, children}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cy={2} rx={270} ry={20} fill="#4a3d2a" opacity=".25" />
    <g transform={`translate(0 ${sn(t, 0.32) * 2 * go}) rotate(${bump * -5})`}>
      <path d="M-140 -140L-104 -238Q-98 -252 -82 -252H70Q86 -252 96 -240L160 -140Z" fill="#dff3fb" stroke={K} strokeWidth={8} />
      <clipPath id="carWin">
        <path d="M-136 -142L-102 -300H100L156 -142Z" />
      </clipPath>
      <g clipPath="url(#carWin)">{children}</g>
      <path d="M-12 -252V-140" stroke={K} strokeWidth={18} />
      <path d="M-12 -250V-140" stroke={c} strokeWidth={9} />
      <path d="M-96 -238L-126 -150" stroke="#fff" strokeWidth={8} opacity=".8" strokeLinecap="round" />
      <path d="M-244 -46V-104Q-244 -138 -206 -142L160 -144Q236 -136 250 -92L256 -46Q256 -34 240 -34H-228Q-244 -34 -244 -46Z" fill={c} stroke={K} strokeWidth={8} />
      <path d="M-244 -76H254L256 -46Q256 -34 240 -34H-228Q-244 -34 -244 -46Z" fill={d} opacity=".55" />
      <path d="M-216 -124Q0 -134 170 -126" stroke="#fff" strokeWidth={8} fill="none" opacity=".6" strokeLinecap="round" />
      <path d="M-12 -140V-46M-6 -108H22" stroke={K} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={234} cy={-98} rx={15} ry={19} fill="#fff6c0" stroke={K} strokeWidth={6} />
      <rect x={-248} y={-112} width={20} height={32} rx={6} fill="#ff6a5a" stroke={K} strokeWidth={5} />
    </g>
    {[-146, 156].map((X) => (
      <g key={X} transform={`translate(${X} -36)`}>
        <circle r={42} fill="#39404e" stroke={K} strokeWidth={7} />
        <g transform={`rotate(${t * 260 * go})`}>
          <circle r={23} fill="url(#gSteel)" stroke={K} strokeWidth={5} />
          <path d="M0 -20V20M-20 0H20" stroke={K} strokeWidth={5} />
        </g>
      </g>
    ))}
  </g>
);
export const Van: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={2} rx={330} ry={24} fill="#4a3d2a" opacity=".25" />
    {/* what sticks out of the back */}
    <g transform={`translate(-250 -286) rotate(${-98 + sn(t, 1.9) * 1.6})`}>
      <Ladder x={0} y={40} h={330} w={84} />
    </g>
    <path d="M-296 -58V-312Q-296 -342 -264 -342H112Q148 -342 168 -314L236 -196Q300 -188 304 -146V-58Z" fill="#ffb93a" stroke={K} strokeWidth={9} />
    <path d="M-296 -118H304V-58H-296Z" fill="#f0357c" stroke={K} strokeWidth={7} />
    <path d="M44 -310H108Q124 -310 134 -294L190 -198H44Z" fill="#dff3fb" stroke={K} strokeWidth={7} />
    <path d="M62 -296L52 -212" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
    <path d="M-264 -326H100" stroke="#fff" strokeWidth={9} opacity=".65" strokeLinecap="round" />
    <path d="M-296 -330V-130" stroke={K} strokeWidth={12} />
    <g transform="translate(-118 -218)">
      <circle r={62} fill="#fff" stroke={K} strokeWidth={6} />
      <ellipse cx={-22} cy={24} rx={17} ry={13} fill={NAVY} transform="rotate(-18 -22 24)" />
      <ellipse cx={24} cy={14} rx={17} ry={13} fill={NAVY} transform="rotate(-18 24 14)" />
      <path d="M-7 20V-30L39 -40V10" stroke={NAVY} strokeWidth={9} fill="none" />
    </g>
    {/* a horn on the roof */}
    <g transform={`translate(-150 -346) rotate(${sn(t, 0.9) * 2})`} stroke={K} strokeWidth={7}>
      <path d="M-90 -10Q-100 -60 -50 -60H20Q60 -60 60 -100Q60 -116 40 -136L130 -160Q124 -110 104 -86Q92 -20 30 -20H-40Q-56 -20 -52 -8Z" fill="url(#gGold)" />
      <path d="M-20 -60V-84M0 -60V-84M20 -60V-84" strokeWidth={9} />
      <ellipse cx={86} cy={-150} rx={50} ry={13} fill="#d98a14" transform="rotate(-14 86 -150)" />
    </g>
    <ellipse cx={292} cy={-140} rx={12} ry={20} fill="#fff6c0" stroke={K} strokeWidth={6} />
    {[-176, 196].map((X) => (
      <g key={X} transform={`translate(${X} -50)`}>
        <circle r={54} fill="#39404e" stroke={K} strokeWidth={8} />
        <circle r={29} fill="url(#gSteel)" stroke={K} strokeWidth={5} />
        <circle r={8} fill={K} />
      </g>
    ))}
  </g>
);
export const Drum: React.FC<{t: number; x: number; y: number; s?: number; hit?: number}> = ({t, x, y, s = 1, hit = 1}) => {
  const b = Math.abs(sn(t, 0.52)) * hit;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 1.04) * 3 * hit})`} strokeLinejoin="round">
      <path d="M-104 -52Q0 -84 104 -52L104 52Q0 84 -104 52Z" fill="#e8532f" stroke={K} strokeWidth={7} />
      <path d="M-96 -50L-60 62L-24 -66L12 66L48 -62L84 54" stroke="#ffe39a" strokeWidth={6} fill="none" />
      <ellipse cx={-106} rx={20 + b * 3} ry={57} fill="#fff6e2" stroke={K} strokeWidth={7} />
      <ellipse cx={106} rx={20 + b * 3} ry={57} fill="#f3dcb0" stroke={K} strokeWidth={7} />
      <path d={`M${-180 + b * 26} ${-66 + b * 30}L${-122 + b * 6} ${-6}`} stroke={K} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${-180 + b * 26} ${-66 + b * 30}L${-122 + b * 6} ${-6}`} stroke="#d9a05a" strokeWidth={7} strokeLinecap="round" />
      <path d={`M${180 - b * 26} ${-66 + b * 30}L${122 - b * 6} ${-6}`} stroke={K} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${180 - b * 26} ${-66 + b * 30}L${122 - b * 6} ${-6}`} stroke="#d9a05a" strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};
export const Bowl: React.FC<{x: number; y: number; s?: number; full?: number}> = ({x, y, s = 1, full = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={4} rx={190} ry={16} fill="#5a4a30" opacity=".22" />
    <ellipse cy={-150} rx={236} ry={48} fill="#c8e6f2" stroke={K} strokeWidth={8} />
    {full > 0 &&
      [...Array(14)].map((_, i) => (
        <path key={i} transform={`translate(${-170 + i * 26} ${-150 - rnd(i) * 40 * full}) rotate(${i * 50}) scale(${full})`} d="M0 -30Q30 -34 34 0Q30 32 0 28Q-32 26 -30 -4Q-26 -30 0 -30Z" fill={['#8fd14a', '#6cb83a', '#ff6a50', '#b4e06a'][i % 4]} stroke="#3f6d1c" strokeWidth={5} />
      ))}
    <path d="M-236 -150Q-220 -4 -70 0H70Q220 -4 236 -150Q160 -104 0 -102Q-160 -104 -236 -150Z" fill="url(#gGlass)" stroke={K} strokeWidth={8} />
    <path d="M-206 -118Q-186 -44 -120 -24" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" />
  </g>
);
/** the wide frying pan on the counter; sweets float in it */
export const Pan: React.FC<{t: number; x: number; y: number; s?: number; children?: any}> = ({t, x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-150 30H150L128 78H-128Z" fill="#69788c" stroke={K} strokeWidth={8} />
    {[-90, -45, 0, 45, 90].map((X, i) => (
      <path key={X} d={`M${X - 18} 36Q${X - 20} ${8 - 10 * Math.abs(sn(t, 0.5, i * 0.3))} ${X} ${-4 - 12 * Math.abs(sn(t, 0.4, i * 0.2))}Q${X + 20} 8 ${X + 18} 36Z`} fill="#54b8f2" stroke="#2a7fc0" strokeWidth={4} />
    ))}
    <path d="M-290 -70Q-240 24 0 26Q240 24 290 -70Z" fill="#4c586a" stroke={K} strokeWidth={9} />
    <path d="M-250 -40Q-190 8 -40 14" stroke="#9fb0c4" strokeWidth={10} fill="none" strokeLinecap="round" />
    <ellipse cy={-72} rx={292} ry={58} fill="#7d8b9e" stroke={K} strokeWidth={9} />
    <ellipse cy={-68} rx={262} ry={44} fill="url(#gOil)" stroke="#8a5a14" strokeWidth={5} />
    {[...Array(16)].map((_, i) => {
      const q = (t * 1.3 + rnd(i)) % 1;
      return <circle key={i} cx={-220 + rnd(i * 3 + 1) * 440} cy={-70 + (rnd(i * 5) - 0.5) * 50} r={3 + 9 * q} fill="none" stroke="#fff3b8" strokeWidth={3} opacity={1 - q} />;
    })}
    {children}
  </g>
);
export const Plate: React.FC<{x: number; y: number; s?: number; c?: string; children?: any}> = ({x, y, s = 1, c = '#fff', children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={10} rx={120} ry={26} fill="#5a4a30" opacity=".2" />
    <ellipse rx={122} ry={32} fill={c} stroke={K} strokeWidth={6} />
    <ellipse cy={-3} rx={86} ry={20} fill="#fff" stroke={K} strokeWidth={3} opacity=".9" />
    {children}
  </g>
);
export const Stool: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-66 -170L-88 0M66 -170L88 0M-20 -170L-26 -14M20 -170L26 -14" stroke={K} strokeWidth={22} strokeLinecap="round" />
    <path d="M-66 -170L-88 0M66 -170L88 0M-20 -170L-26 -14M20 -170L26 -14" stroke="#e8b064" strokeWidth={12} strokeLinecap="round" />
    <path d="M-78 -76H78" stroke={K} strokeWidth={16} />
    <path d="M-78 -76H78" stroke="#ffd58e" strokeWidth={8} />
    <rect x={-104} y={-206} width={208} height={46} rx={22} fill={PINK} stroke={K} strokeWidth={7} />
    <path d="M-84 -192H60" stroke="#ff9cc2" strokeWidth={9} strokeLinecap="round" />
  </g>
);
export const Arrow: React.FC<{a: P; b: P; c?: string; w?: number}> = ({a, b, c = PINK, w = 16}) => {
  const g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI,
    d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${g})`} strokeLinejoin="round">
      <path d={`M0 ${-w / 2}H${d - w * 1.6}V${-w * 1.3}L${d} 0L${d - w * 1.6} ${w * 1.3}V${w / 2}H0Z`} fill={c} stroke={K} strokeWidth={w * 0.3} />
    </g>
  );
};
const Shoe: React.FC<{x: number; y: number; flip?: boolean}> = ({x, y, flip}) => (
  <path transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} d="M-26 0V-30Q-14 -34 -8 -28Q4 -16 26 -14Q34 -10 32 0Z" fill="#fff" stroke={K} strokeWidth={5} strokeLinejoin="round" />
);
/* the twelve movements, as pictures. 0-7 are not needed, 8-11 are */
export const MOVES = ['climb down', 'walk', 'string', 'scissors', 'cut', 'walk back', 'climb up', 'move ladder', 'take', 'step', 'lift', 'tie'];
export const MoveIcon: React.FC<{k: number}> = ({k}) => (
  <g>
    {(k === 0 || k === 6 || k === 7) && <Ladder x={k === 7 ? 0 : -26} y={56} h={116} w={62} />}
    {k === 0 && <Arrow a={[44, -46]} b={[44, 44]} />}
    {k === 6 && <Arrow a={[44, 44]} b={[44, -46]} />}
    {k === 7 && <Arrow a={[-66, 22]} b={[74, 22]} />}
    {(k === 1 || k === 5 || k === 9) && (
      <g transform="translate(0 6)">
        <Shoe x={k === 5 ? 26 : -28} y={42} flip={k === 5} />
        <Shoe x={k === 5 ? -20 : 26} y={14} flip={k === 5} />
        <Arrow a={k === 5 ? [58, -40] : [-58, -40]} b={k === 5 ? [-58, -40] : [58, -40]} c={k === 9 ? '#3fae5a' : PINK} w={14} />
      </g>
    )}
    {k === 2 && <Yarn x={0} y={0} r={46} a={10} />}
    {k === 3 && <Shears x={0} y={10} s={1.15} />}
    {k === 4 && (
      <g>
        <path d="M-70 -18Q-30 -34 -4 -18M10 -14Q40 -30 70 -10" stroke="#c4914a" strokeWidth={9} fill="none" strokeLinecap="round" />
        <Shears x={2} y={26} s={0.95} />
      </g>
    )}
    {k === 8 && (
      <g>
        <path d="M-66 -34H66" stroke={K} strokeWidth={11} strokeLinecap="round" />
        {[-40, 0, 40].map((x, i) => (
          <Strand key={x} x={x} y={-30} i={i} n={5} s={i === 1 ? 1.12 : 0.9} />
        ))}
      </g>
    )}
    {k === 10 && (
      <g>
        <Strand x={-22} y={-46} n={6} s={1} />
        <Arrow a={[34, 46]} b={[34, -48]} c="#3fae5a" />
      </g>
    )}
    {k === 11 && (
      <g strokeLinejoin="round">
        <path d="M0 0L-22 50M0 0L22 50" stroke={K} strokeWidth={19} strokeLinecap="round" />
        <path d="M0 0L-22 50M0 0L22 50" stroke="#ffb93a" strokeWidth={10} strokeLinecap="round" />
        <path d="M0 0Q-64 -52 -70 -4Q-66 34 0 0Q64 -52 70 -4Q66 34 0 0Z" fill="#ffc94a" stroke={K} strokeWidth={6} />
        <circle r={13} fill="#ff9b1e" stroke={K} strokeWidth={5} />
      </g>
    )}
  </g>
);
export const MoveCard: React.FC<{k: number; x: number; y: number; s?: number; n: number; glow?: number; a?: number; o?: number}> = ({k, x, y, s = 1, n, glow = 0, a = 0, o = 1}) =>
  s <= 0 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} strokeLinejoin="round">
      {glow > 0 && <rect x={-134} y={-128} width={268} height={256} rx={40} fill="#7be08c" opacity={glow * 0.8} />}
      <rect x={-112} y={-100} width={236} height={222} rx={26} fill="#4a3a20" opacity=".2" />
      <rect x={-118} y={-111} width={236} height={222} rx={26} fill={glow > 0.4 ? '#f0ffe6' : CREAM} stroke={glow > 0.4 ? '#2c8a45' : K} strokeWidth={7} />
      <g transform="translate(0 -28)">
        <MoveIcon k={k} />
      </g>
      <Txt x={0} y={90} s={33} c={NAVY}>
        {MOVES[k]}
      </Txt>
      <circle cx={-100} cy={-94} r={27} fill={glow > 0.4 ? '#3fae5a' : GOLD} stroke={K} strokeWidth={5} />
      <Txt x={-100} y={-83} s={30} c={glow > 0.4 ? '#fff' : '#4a2c05'}>
        {n}
      </Txt>
    </g>
  );

/* ---- eight hats for eight foremen, and the hat that stands for the man with the mine ---- */
export const FOREMEN = ['route', 'instructions', 'time & cost', 'discipline', 'gang', 'speed', 'repairs', 'inspection'];
export const Hat: React.FC<{k: number; x: number; y: number; s?: number; a?: number}> = ({k, x, y, s = 1, a = 0}) => {
  const c = ['#4a5a78', '#e0a13a', '#3a8f8a', '#8d2f45', '#7a5636', '#e0522f', '#5a8f3c', '#5b4a8a'][k % 8];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={K} strokeWidth={6} strokeLinejoin="round">
      {k % 4 === 0 && (
        <>
          <path d="M-52 0Q-60 -74 0 -76Q60 -74 52 0Z" fill={c} />
          <path d="M-88 -6Q0 22 88 -6Q92 12 60 16Q0 28 -60 16Q-92 12 -88 -6Z" fill={c} />
          <path d="M-53 -22Q0 -8 53 -22L52 -4Q0 10 -52 -4Z" fill="#fff" opacity=".85" />
        </>
      )}
      {k % 4 === 1 && (
        <>
          <path d="M-50 0L-46 -62Q0 -74 46 -62L50 0Z" fill={c} />
          <ellipse cy={2} rx={96} ry={17} fill={c} />
          <path d="M-49 -20Q0 -8 49 -20L50 -2Q0 10 -50 -2Z" fill={PINK} />
          <path d="M-40 -48H40M-44 -34H44" strokeWidth={3} opacity=".5" />
        </>
      )}
      {k % 4 === 2 && (
        <>
          <path d="M-70 0Q-78 -58 0 -62Q78 -58 70 0Q0 16 -70 0Z" fill={c} />
          <path d="M-66 2Q0 16 66 2Q86 14 60 22Q0 32 -40 22Q-76 14 -66 2Z" fill="#24303f" />
          <circle cy={-60} r={8} fill={GOLD} />
          <path d="M-40 -48Q-54 -28 -52 -8" stroke="#fff" fill="none" opacity=".6" />
        </>
      )}
      {k % 4 === 3 && (
        <>
          <path d="M-66 4Q-70 -66 0 -70Q70 -66 66 4Z" fill={c} />
          <path d="M-14 -70Q0 -84 14 -70L12 2H-12Z" fill="#fff" opacity=".75" />
          <path d="M-86 2Q0 -14 86 2Q88 16 66 16Q0 4 -66 16Q-88 16 -86 2Z" fill={c} />
        </>
      )}
      <path d="M-34 -52Q-20 -62 -4 -63" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity=".6" />
    </g>
  );
};
/** a tall hat, a pair of eyeglasses and a pen: the manager of the mine, without a face */
export const Fayol: React.FC<{t: number; x: number; y: number; s?: number; a?: number; write?: number; faint?: number}> = ({t, x, y, s = 1, a = 0, write = 0, faint = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.6) * 6 * (1 - faint)}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <g stroke={K} strokeWidth={6}>
      <path d="M-58 0L-64 -118Q0 -136 64 -118L58 0Z" fill="#3c4a68" />
      <path d="M-59 -26Q0 -10 59 -26L58 0Q0 14 -58 0Z" fill={PINK} />
      <path d="M-104 -8Q0 26 104 -8Q110 10 70 18Q0 32 -70 18Q-110 10 -104 -8Z" fill="#3c4a68" />
      <path d="M-46 -108Q-52 -70 -46 -40" stroke="#8fa2c8" strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
    <g transform={`translate(0 ${76 + faint * 6}) rotate(${faint * 14})`} fill="url(#gGlass)" stroke={K} strokeWidth={7}>
      <circle cx={-34} r={27} />
      <circle cx={34} r={27} />
      <path d="M-8 -4Q0 -12 8 -4M-61 -4L-84 -14M61 -4L84 -14" fill="none" />
    </g>
    {write > 0 && (
      <g transform={`translate(${-170 + Math.sin(t * 9) * 20} ${168 + Math.cos(t * 13) * 5}) rotate(24)`} opacity={write}>
        <path d="M0 0L-10 -26Q-30 -110 26 -170Q44 -90 10 -26Z" fill="#fff" stroke={K} strokeWidth={5} />
        <path d="M0 0Q0 -80 22 -150" stroke={K} strokeWidth={4} fill="none" />
      </g>
    )}
  </g>
);
export const Book: React.FC<{x: number; y: number; s?: number; lines: number; no?: boolean}> = ({x, y, s = 1, lines}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-250 20L-216 -96Q-110 -128 0 -88Q110 -128 216 -96L250 20Q120 -14 0 30Q-120 -14 -250 20Z" fill="#b5532c" stroke={K} strokeWidth={8} />
    <path d="M-232 4L-204 -100Q-100 -128 0 -90Q100 -128 204 -100L232 4Q110 -26 0 14Q-110 -26 -232 4Z" fill="#fffdf4" stroke={K} strokeWidth={5} />
    <path d="M0 -90V14" stroke={K} strokeWidth={5} />
    {[...Array(14)].map((_, i) => {
      const r = i > 6,
        j = i % 7,
        k = cl(lines - i),
        Y = -92 + j * 13.5,
        x0 = (r ? 26 : -186) - (r ? 0 : j * 3.6),
        w = 150 + j * 4;
      return k > 0 ? <path key={i} d={`M${x0} ${Y + (r ? 6 : 0)}Q${x0 + (w * k) / 2} ${Y - 9} ${x0 + w * k} ${Y + (r ? -4 : 8)}`} stroke={i === 3 ? PINK : '#5a6a88'} strokeWidth={i === 3 ? 7 : 4.5} fill="none" /> : null;
    })}
  </g>
);
/** a small brass worker on the desk. lean = pushed about by strings */
export const Brass: React.FC<{x: number; y: number; s?: number; lean?: number; happy?: number}> = ({x, y, s = 1, lean = 0, happy = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={K} strokeWidth={6}>
    <ellipse cy={8} rx={96} ry={16} fill="#5a4a30" opacity=".22" stroke="none" />
    <path d="M-76 -12H76L88 8H-88Z" fill="#b5713a" />
    <g transform={`rotate(${lean} 0 -12)`}>
      <path d="M-26 -14L-20 -90H20L26 -14H6L0 -66L-6 -14Z" fill="url(#gGold)" />
      <path d="M-34 -84L-30 -176Q0 -192 30 -176L34 -84Q0 -70 -34 -84Z" fill="url(#gGold)" />
      <path d={`M-30 -168L${-78 + happy * 6} ${-140 - happy * 70}M30 -168L${78 - happy * 6} ${-140 - happy * 70}`} strokeWidth={24} strokeLinecap="round" />
      <path d={`M-30 -168L${-78 + happy * 6} ${-140 - happy * 70}M30 -168L${78 - happy * 6} ${-140 - happy * 70}`} stroke="#ffc93c" strokeWidth={13} strokeLinecap="round" />
      <circle cy={-216} r={33} fill="url(#gGold)" />
      <circle cx={-11} cy={-220} r={4.4} fill={K} stroke="none" />
      <circle cx={11} cy={-220} r={4.4} fill={K} stroke="none" />
      <path d={happy > 0.5 ? 'M-11 -207Q0 -196 11 -207' : 'M-10 -201Q0 -210 10 -201'} fill="none" strokeWidth={4.5} strokeLinecap="round" />
      <path d="M-20 -236Q-10 -246 2 -245" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  </g>
);
export const Basket: React.FC<{x: number; y: number; s?: number; n?: number}> = ({x, y, s = 1, n = 10}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={2} rx={130} ry={14} fill="#3d4a2c" opacity=".24" />
    {[...Array(n)].map((_, i) => (
      <use key={i} href={FL[i % 5]} transform={`translate(${-94 + ((i * 47) % 190)} ${-104 - rnd(i) * 34}) scale(${1.5}) rotate(${i * 50})`} />
    ))}
    <path d="M-122 -98H122L98 0H-98Z" fill="#dca25a" stroke={K} strokeWidth={7} />
    <path d="M-114 -70H114M-108 -40H108M-84 -98L-70 0M-42 -98L-36 0M0 -98V0M42 -98L36 0M84 -98L70 0" stroke="#a06a2c" strokeWidth={5} />
    <path d="M-128 -106H128V-88H-128Z" fill="#f0c078" stroke={K} strokeWidth={6} />
  </g>
);
/** curved arrow of dust and speed behind something */
export const Puffs: React.FC<{t: number; x: number; y: number; dir?: 1 | -1; s?: number; o?: number}> = ({t, x, y, dir = 1, s = 1, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2, 3].map((i) => {
      const q = (t * 1.7 + i * 0.25) % 1;
      return <circle key={i} cx={x - dir * (20 + q * 130) * s} cy={y - q * 34 * s} r={(12 + q * 22) * s} fill="#fff8e4" opacity={0.8 * (1 - q)} stroke="#c9bb94" strokeWidth={2} />;
    })}
  </g>
);
/** falling petals, always */
export const Petals: React.FC<{t: number; n?: number; o?: number; seed?: number}> = ({t, n = 16, o = 0.95, seed = 0}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const v = 46 + rnd(i + seed) * 50,
        y = ((rnd(i * 3 + seed) * 1200 + t * v) % 1200) - 60,
        x = rnd(i * 7 + seed) * 1980 + Math.sin(t * 0.8 + i) * 50;
      return <path key={i} transform={`translate(${x} ${y}) rotate(${t * 60 * (rnd(i) - 0.5) * 2 + i * 60}) scale(${0.7 + rnd(i * 5) * 0.6})`} d="M0 -14Q12 -8 10 6Q4 16 -4 12Q-14 2 0 -14Z" fill={['#ff8db7', '#ffb02c', '#ffd957', '#fff'][i % 4]} stroke={['#c43a72', '#b86a10', '#b8860f', '#b9a58a'][i % 4]} strokeWidth={1.6} />;
    })}
  </g>
);
export const Badge: React.FC<{x: number; y: number; k: number; s?: number; ok?: boolean}> = ({x, y, k, s = 40, ok = true}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${(k * s) / 40})`} strokeLinecap="round" strokeLinejoin="round">
      <circle r={42} fill={ok ? '#3fae5a' : '#e5484d'} stroke={K} strokeWidth={6} />
      <path d={ok ? 'M-19 1L-5 16L20 -14' : 'M-15 -15L15 15M15 -15L-15 15'} stroke="#fff" strokeWidth={11} fill="none" />
    </g>
  );
export const Num: React.FC<{x: number; y: number; s: number; c?: string; children: any}> = ({x, y, s, c = '#fff', children}) => (
  <text x={x} y={y + s * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={NAVY} strokeWidth={s * 0.2} paintOrder="stroke" strokeLinejoin="round">
    {children}
  </text>
);
export {BLUE, VIOLET, back, eio};
