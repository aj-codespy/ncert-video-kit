// The cast and props of "How Does a Daisy Know a Poem?". People and places are painted (pictures.json);
// the beads, trays, petals, daisies and palm leaves are drawn here, all in one enamel material, so that poem and flower belong together.
import React from 'react';
import {Face, Glow, Spark, back, cl, eo, fontFamily, makePeople, mix, pr, rnd, sn, type Mood, type Person} from '@kit';

export const INK = '#5a2410'; // the warm dark edge on everything drawn in code
export const MARI = '#ffb21e',
  RASP = '#e8336e',
  LEAF = '#3f9e3a',
  SKY = '#5fb8f0',
  IVORY = '#fff6e2',
  YOLK = '#ffc61a';

/* ---------- people ---------- */
const girl = {skin: '#d48c5f', brow: '#1d1a22'};
const PEOPLE = {
  clap: {face: [214, 186, 31], ...girl, size: 1.0, tilt: -2},
  tap: {face: [393, 212, 42], ...girl, size: 1.3},
  tangle: {face: [346, 172, 34], ...girl, size: 1.1, tilt: -6},
  kneel: {face: [520, 236, 30], ...girl, size: 1.0, tilt: 14},
  dance: {face: [352, 282, 28], ...girl, size: 0.95, tilt: -6},
  poet: {face: [538, 232, 30], skin: '#d09160', brow: '#2a1c16', size: 1.05, tilt: 6, mouth: false},
  idea: {face: [308, 128, 30], skin: '#d19064', brow: '#2a1c16', size: 1.0, mouth: false},
  italian: {face: [385, 140, 28], skin: '#f0bb88', brow: '#5a3a22', size: 1.0, lips: '#a2443a'},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'clap');
/** a soft shadow on the floor under someone */
export const Foot: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.3}) => (
  <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.09} fill="#3a1a08" opacity={o} />
);

/* ---------- maths of the film: every rhythm of n beats, made by the rule itself ---------- */
const memo: Record<number, number[][]> = {};
/** all rhythms of n beats (1 = short, 2 = long), those that begin with a short first */
export const comps = (n: number): number[][] => {
  if (n <= 0) return [[]];
  if (memo[n]) return memo[n];
  const a = comps(n - 1).map((r) => [1, ...r]),
    b = n >= 2 ? comps(n - 2).map((r) => [2, ...r]) : [];
  return (memo[n] = [...a, ...b]);
};
export const FIB = [1, 2, 3, 5, 8, 13, 21, 34];
export const popIn = (t: number, a: number, d = 0.4) => (t < a ? 0 : pr(t, a, a + d, back));

/* ---------- the shared enamel ---------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="eS" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3a8" />
      <stop offset=".45" stopColor="#ffc22a" />
      <stop offset="1" stopColor="#e3780a" />
    </linearGradient>
    <linearGradient id="eL" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffc0d8" />
      <stop offset=".45" stopColor="#ee3f7a" />
      <stop offset="1" stopColor="#a3134a" />
    </linearGradient>
    <linearGradient id="eT" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf6" />
      <stop offset=".6" stopColor="#fbecd0" />
      <stop offset="1" stopColor="#e9cc98" />
    </linearGradient>
    <linearGradient id="eG" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e7d0a4" />
      <stop offset="1" stopColor="#f6e6c6" />
    </linearGradient>
    <linearGradient id="eP" x1="0" x2="0" y1="1" y2="0">
      <stop offset="0" stopColor="#f7d9a8" />
      <stop offset=".3" stopColor="#ffffff" />
      <stop offset=".85" stopColor="#fff8fb" />
      <stop offset="1" stopColor="#ffd3e2" />
    </linearGradient>
    <linearGradient id="eP0" x1="0" x2="0" y1="1" y2="0">
      <stop offset="0" stopColor="#cfe0b8" />
      <stop offset="1" stopColor="#eef3e4" />
    </linearGradient>
    <radialGradient id="eY" cx=".38" cy=".32" r=".8">
      <stop offset="0" stopColor="#fff6a0" />
      <stop offset=".5" stopColor="#ffc61a" />
      <stop offset="1" stopColor="#e07800" />
    </radialGradient>
    <linearGradient id="eLeaf" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#a8ee7a" />
      <stop offset="1" stopColor="#2f8a36" />
    </linearGradient>
    <linearGradient id="ePalm" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fbe7b4" />
      <stop offset=".55" stopColor="#ecc77e" />
      <stop offset="1" stopColor="#c8923e" />
    </linearGradient>
    <linearGradient id="eGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2b0" />
      <stop offset=".5" stopColor="#f0b72e" />
      <stop offset="1" stopColor="#b87410" />
    </linearGradient>
    <linearGradient id="eWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c98a52" />
      <stop offset="1" stopColor="#7a4220" />
    </linearGradient>
  </defs>
);

/** one bead: a short (k = 1) is one beat wide, a long (k = 2) exactly two. x = its left edge, y = its middle, u = one beat */
export const Bead: React.FC<{x: number; y: number; u: number; k: number; o?: number; glow?: number; shadow?: boolean}> = ({x, y, u, k, o = 1, glow = 0, shadow = true}) => {
  if (o <= 0) return null;
  const g = u * 0.08,
    w = k * u - 2 * g,
    h = u * 0.72,
    r = h / 2;
  return (
    <g opacity={cl(o)} transform={`translate(${x + g} ${y})`}>
      {shadow && <ellipse cx={w / 2} cy={h * 0.56} rx={w * 0.48} ry={h * 0.12} fill="#3a1a08" opacity={0.18} />}
      {glow > 0 && <Glow x={w / 2} y={0} r={w * 0.5 + u * 0.7} c={k === 1 ? '#ffd84a' : '#ff6aa6'} o={glow} />}
      <rect x={0} y={-h / 2} width={w} height={h} rx={r} fill={k === 1 ? 'url(#eS)' : 'url(#eL)'} stroke={INK} strokeWidth={u * 0.055} />
      <rect x={r * 0.55} y={-h * 0.37} width={Math.max(1, w - r * 1.1)} height={h * 0.2} rx={h * 0.1} fill="#fff" opacity={0.6} />
      <circle cx={r * 0.62} cy={-h * 0.12} r={h * 0.075} fill="#fff" opacity={0.95} />
      {glow > 0.3 && <Spark x={w - r * 0.5} y={-h * 0.3} r={u * 0.18 * glow} c="#fff" />}
    </g>
  );
};

/** a tray of n beats holding one rhythm. x = left end of the first slot, y = middle.
 *  shown = how many beads are in (the fractional part is the next bead dropping in); play = where the light is, in beats */
export const Tray: React.FC<{x: number; y: number; u: number; r: number[]; n?: number; shown?: number; play?: number; o?: number; a?: number; s?: number; hi?: number; hl?: [number, number]; hlo?: number; drop0?: number}> = ({
  x,
  y,
  u,
  r,
  n,
  shown = 99,
  play = -9,
  o = 1,
  a = 0,
  s = 1,
  hi = 0,
  hl,
  hlo = 1,
  drop0,
}) => {
  if (o <= 0 || s <= 0) return null;
  const N = n ?? r.reduce((p, q) => p + q, 0),
    pad = u * 0.16,
    H = u * 1.02;
  let c = 0;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <rect x={-pad} y={-H / 2 + u * 0.1} width={N * u + 2 * pad} height={H} rx={H * 0.34} fill="#3a1a08" opacity={0.16} />
      {hi > 0 && <rect x={-pad - u * 0.14} y={-H / 2 - u * 0.14} width={N * u + 2 * pad + u * 0.28} height={H + u * 0.28} rx={H * 0.45} fill="#fff6a0" opacity={0.7 * hi} />}
      <rect x={-pad} y={-H / 2} width={N * u + 2 * pad} height={H} rx={H * 0.34} fill="url(#eT)" stroke={INK} strokeWidth={u * 0.05} />
      <rect x={-pad * 0.4} y={-H * 0.36} width={N * u + pad * 0.8} height={H * 0.72} rx={H * 0.3} fill="url(#eG)" />
      {hl && hlo > 0 && (
        <g opacity={hlo}>
          <rect x={hl[0] * u + u * 0.04} y={-H * 0.36} width={(hl[1] - hl[0]) * u - u * 0.08} height={H * 0.72} rx={H * 0.3} fill="#fff38a" />
          <rect x={hl[0] * u - u * 0.06} y={-H * 0.6} width={(hl[1] - hl[0]) * u + u * 0.12} height={H * 1.2} rx={H * 0.5} fill="none" stroke="#ff9a1e" strokeWidth={u * 0.07} strokeDasharray={`${u * 0.16} ${u * 0.12}`} />
        </g>
      )}
      {[...Array(Math.max(0, N - 1))].map((_, i) => (
        <circle key={i} cx={(i + 1) * u} cy={-H * 0.43} r={u * 0.035} fill="#c58a3a" />
      ))}
      {r.map((k, i) => {
        const x0 = c;
        c += k;
        const f = i === 0 && drop0 !== undefined ? cl(drop0) : cl(shown - i);
        if (f <= 0) return null;
        const drop = f < 1 ? (1 - eo(f)) * -u * 1.6 : 0,
          on = play >= x0 && play < x0 + k ? 1 - (play - x0) / (k * 1.6) : 0;
        return <Bead key={i} x={x0 * u} y={drop - (on > 0 ? u * 0.08 : 0)} u={u} k={k} o={f < 1 ? f * 1.5 : 1} glow={on} shadow={false} />;
      })}
      {play > -1 && play < N + 0.3 && <rect x={play * u - u * 0.03} y={-H * 0.62} width={u * 0.06} height={H * 1.24} rx={u * 0.03} fill="#fffbe0" opacity={0.85} />}
    </g>
  );
};

/** a round medallion with a number on it */
export const Medal: React.FC<{t: number; a: number; x: number; y: number; n: number | string; s?: number; c?: string; b?: number}> = ({t, a, x, y, n, s = 1, c = RASP, b = 1e9}) => {
  if (t < a || t > b) return null;
  const k = popIn(t, a, 0.45) * (1 - pr(t, b - 0.25, b)) * s,
    big = String(n).length > 2 ? 0.7 : 1;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.3) * 4}) scale(${k}) rotate(${sn(t, 3.1) * 3})`}>
      <circle cy={10} r={78} fill="#3a1a08" opacity={0.2} />
      <circle r={78} fill={c} stroke={INK} strokeWidth={6} />
      <circle r={62} fill="url(#eT)" stroke={INK} strokeWidth={4} />
      <path d="M-44 -30A54 54 0 0 1 10 -56" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.8} />
      <text y={30 * big} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={84 * big} fill={INK}>
        {n}
      </text>
    </g>
  );
};

/** a cream card with a few words, for labels that sit on bright paintings */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; r?: number; children: string}> = ({
  t,
  a,
  b = 1e9,
  x,
  y,
  s = 54,
  c = IVORY,
  fg = INK,
  r = 0,
  children,
}) => {
  if (t < a || t > b) return null;
  const k = popIn(t, a, 0.4) * (1 - pr(t, b - 0.22, b)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.9 : /[A-Z0-9+=]/.test(ch) ? 0.68 : /[il.,:'\s]/.test(ch) ? 0.32 : 0.56), 0) * s + s * 1.1,
    h = s * 1.6;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 4}) rotate(${r + sn(t, 4.1) * 0.8}) scale(${k})`}>
      <rect x={-w / 2} y={-h / 2 + 8} width={w} height={h} rx={h * 0.32} fill="#3a1a08" opacity={0.22} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.32} fill={c} stroke={INK} strokeWidth={5} />
      <text y={s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};

/** a daisy. n petals, of which `lit` are lit (fractional = the next one lighting); open 0..1 unfolds it */
export const Daisy: React.FC<{
  t: number;
  x: number;
  y: number;
  r: number;
  n: number;
  lit?: number;
  open?: number;
  spin?: number;
  face?: Mood | null;
  lx?: number;
  ly?: number;
  stem?: number;
  sway?: number;
  seed?: number;
  glow?: number;
  tilt?: number;
  shut?: number;
}> = ({t, x, y, r, n, lit, open = 1, spin = 0, face = null, lx = 0, ly = 0, stem = 0, sway = 1, seed = 0, glow = 0, tilt = 0, shut = 0}) => {
  const L = lit ?? n,
    w = Math.min(r * 0.3, ((2 * Math.PI * r * 0.6) / n) * 0.78),
    rc = r * 0.3,
    sw = sn(t, 3.4, seed) * 3 * sway;
  const petal = `M0 ${-rc * 0.7}C${w} ${-r * 0.3} ${w * 1.05} ${-r * 0.86} 0 ${-r}C${-w * 1.05} ${-r * 0.86} ${-w} ${-r * 0.3} 0 ${-rc * 0.7}Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sw + tilt})`}>
      {stem > 0 && (
        <g>
          <path d={`M0 0C${r * 0.15} ${stem * 0.4} ${-r * 0.12} ${stem * 0.7} ${r * 0.05} ${stem}`} stroke={INK} strokeWidth={r * 0.1 + 6} fill="none" strokeLinecap="round" />
          <path d={`M0 0C${r * 0.15} ${stem * 0.4} ${-r * 0.12} ${stem * 0.7} ${r * 0.05} ${stem}`} stroke="url(#eLeaf)" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
          <path
            d={`M${r * 0.03} ${stem * 0.55}C${r * 0.4} ${stem * 0.4} ${r * 0.7} ${stem * 0.45} ${r * 0.85} ${stem * 0.32}C${r * 0.6} ${stem * 0.6} ${r * 0.3} ${stem * 0.62} ${r * 0.03} ${stem * 0.55}Z`}
            fill="url(#eLeaf)"
            stroke={INK}
            strokeWidth={4}
            transform={`rotate(${sn(t, 2.9, seed) * 4} ${r * 0.03} ${stem * 0.55})`}
          />
        </g>
      )}
      {glow > 0 && <Glow x={0} y={0} r={r * 1.7} c="#fff6c0" o={glow} />}
      <g transform={`rotate(${spin}) scale(${Math.max(0.001, open)})`}>
        {[...Array(n)].map((_, i) => {
          const on = cl(L - i),
            g = (i * 360) / n + sn(t, 2.2, i * 0.13 + seed) * 1.2;
          return (
            <g key={i} transform={`rotate(${g})`}>
              <path d={petal} fill={on > 0.5 ? 'url(#eP)' : 'url(#eP0)'} stroke={INK} strokeWidth={Math.max(2.5, r * 0.018)} opacity={0.32 + 0.68 * on} />
              <path d={`M0 ${-rc * 1.05}L0 ${-r * 0.78}`} stroke="#e8cfc0" strokeWidth={Math.max(1.5, r * 0.012)} strokeLinecap="round" opacity={on} />
              {on > 0 && on < 1 && <Glow x={0} y={-r * 0.7} r={w * 3} c="#fff6c0" o={1 - on} />}
            </g>
          );
        })}
      </g>
      <g transform={`scale(${Math.max(0.001, mix(0.4, 1, open))})`}>
        <circle cy={rc * 0.08} r={rc * 1.04} fill="#3a1a08" opacity={0.2} />
        <circle r={rc} fill="url(#eY)" stroke={INK} strokeWidth={Math.max(3, r * 0.022)} />
        {!face &&
          [...Array(70)].map((_, j) => {
            const q = Math.sqrt((j + 0.5) / 70) * rc * 0.86,
              g = j * 2.39996;
            return <circle key={j} cx={Math.cos(g) * q} cy={Math.sin(g) * q} r={rc * 0.045} fill="#d67800" opacity={0.75} />;
          })}
        <ellipse cx={-rc * 0.35} cy={-rc * 0.45} rx={rc * 0.28} ry={rc * 0.14} fill="#fff" opacity={0.55} transform={`rotate(-30 ${-rc * 0.35} ${-rc * 0.45})`} />
        {face && (
          <g transform={`translate(0 ${rc * 0.05})`}>
            <Face t={t} r={rc * 0.95} mood={face} lx={lx} ly={ly} skin="#ffc61a" ink="#5a2410" seed={seed} shut={shut} />
          </g>
        )}
      </g>
    </g>
  );
};

/** one petal or one tray, depending on m (0 = tray of 8 beats, 1 = petal). For the ending. */
export const Petal: React.FC<{r0: number; r1: number; w: number; m: number}> = ({r0, r1, w, m}) => {
  const L = r1 - r0;
  return (
    <path
      d={`M${-w * mix(0.5, 0.05, m)} ${-r0}C${-w * mix(0.5, 1.1, m)} ${-r0 - L * 0.35} ${-w * mix(0.5, 1.0, m)} ${-r0 - L * mix(0.98, 0.85, m)} 0 ${-r1}C${w * mix(0.5, 1.0, m)} ${-r0 - L * mix(0.98, 0.85, m)} ${w * mix(0.5, 1.1, m)} ${-r0 - L * 0.35} ${w * mix(0.5, 0.05, m)} ${-r0}Z`}
      fill="url(#eP)"
      stroke={INK}
      strokeWidth={3}
    />
  );
};

/** a palm-leaf manuscript; p = how much is written. Squiggles are verse, the beads above are its beats */
export const PalmLeaf: React.FC<{t: number; x: number; y: number; w: number; h?: number; a?: number; p?: number; o?: number; lines?: number; glow?: number}> = ({
  t,
  x,
  y,
  w,
  h = w * 0.16,
  a = 0,
  p = 1,
  o = 1,
  lines = 3,
  glow = 0,
}) => (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-w / 2} y={-h / 2 + h * 0.18} width={w} height={h} rx={h * 0.45} fill="#3a1a08" opacity={0.25} />
    {glow > 0 && <Glow x={0} y={0} r={w * 0.7} c="#fff0a0" o={glow} />}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.45} fill="url(#ePalm)" stroke={INK} strokeWidth={Math.max(3, h * 0.04)} />
    <path d={`M${-w * 0.45} ${-h * 0.32}H${w * 0.45}`} stroke="#fff6d8" strokeWidth={h * 0.05} strokeLinecap="round" opacity={0.7} />
    {[-0.3, 0.3].map((k) => (
      <g key={k}>
        <circle cx={k * w} cy={0} r={h * 0.08} fill="#7a4a20" stroke={INK} strokeWidth={2} />
        <path d={`M${k * w} 0q${h * 0.2} ${h * 0.6} ${h * 0.05} ${h * 1.1}`} stroke="#b8402a" strokeWidth={h * 0.05} fill="none" strokeLinecap="round" />
      </g>
    ))}
    <clipPath id={'pl' + Math.round(w) + Math.round(x)}>
      <rect x={-w / 2} y={-h} width={w * p} height={h * 2} />
    </clipPath>
    <g clipPath={`url(#pl${Math.round(w)}${Math.round(x)})`}>
      {[...Array(lines)].map((_, L) => {
        const yy = -h * 0.26 + (L * h * 0.52) / Math.max(1, lines - 1),
          seg = Math.floor(w / (h * 0.16));
        let d = `M${-w * 0.42} ${yy}`;
        for (let i = 0; i < seg * 0.84; i++) {
          if ((i + L) % 9 === 8 || Math.abs(-w * 0.42 + i * h * 0.16 - -0.3 * w) < h * 0.12 || Math.abs(-w * 0.42 + i * h * 0.16 - 0.3 * w) < h * 0.12) {
            d += `m${h * 0.16} 0`;
            continue;
          }
          const k = rnd(i * 3 + L * 17);
          d += k < 0.33 ? `q${h * 0.04} ${-h * 0.1} ${h * 0.08} 0t${h * 0.08} 0` : k < 0.66 ? `c${h * 0.02} ${h * 0.08} ${h * 0.1} ${h * 0.08} ${h * 0.16} 0` : `l${h * 0.06} ${-h * 0.07}l${h * 0.04} ${h * 0.07}l${h * 0.06} 0`;
        }
        return <path key={L} d={d} stroke="#5a2a10" strokeWidth={Math.max(2, h * 0.035)} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
      })}
    </g>
  </g>
);

/** a hanging name plate of polished wood and gold */
export const Plate: React.FC<{t: number; x: number; y: number; w: number; s?: number; swing?: number; c?: string; fg?: string; children: string; cord?: number; shine?: number}> = ({
  t,
  x,
  y,
  w,
  s = 64,
  swing = 0,
  c = 'url(#eWood)',
  fg = '#fff4d0',
  children,
  cord = 90,
  shine = 0,
}) => {
  const h = s * 1.7;
  return (
    <g transform={`translate(${x} ${y}) rotate(${swing})`}>
      <path d={`M0 ${-cord}L${-w * 0.36} 0M0 ${-cord}L${w * 0.36} 0`} stroke={INK} strokeWidth={6} />
      <circle cy={-cord} r={10} fill="url(#eGold)" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2} y={8} width={w} height={h} rx={18} fill="#3a1a08" opacity={0.25} />
      <rect x={-w / 2} y={0} width={w} height={h} rx={18} fill="url(#eGold)" stroke={INK} strokeWidth={6} />
      <rect x={-w / 2 + 12} y={12} width={w - 24} height={h - 24} rx={12} fill={c} stroke={INK} strokeWidth={3} />
      <text y={h / 2 + s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
      {shine > 0 && <rect x={-w / 2 + mix(-80, w + 40, shine)} y={10} width={50} height={h - 20} fill="#fff" opacity={0.35 * Math.sin(shine * Math.PI)} transform={`skewX(-20)`} />}
    </g>
  );
};

/** a year written on a scroll banner */
export const Year: React.FC<{t: number; a: number; b?: number; x: number; y: number; n: number | string; s?: number}> = ({t, a, b = 1e9, x, y, n, s = 1}) => {
  if (t < a || t > b) return null;
  const k = popIn(t, a, 0.45) * (1 - pr(t, b - 0.25, b)) * s;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.9) * 5}) scale(${k}) rotate(${sn(t, 3.7) * 1.5 - 3})`}>
      <path d="M-200 -20L-240 -60H-150V40H-240L-200 0Z" fill="#c8325f" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M200 -20L240 -60H150V40H240L200 0Z" fill="#c8325f" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-180} y={-70} width={360} height={110} rx={14} fill="url(#eGold)" stroke={INK} strokeWidth={6} />
      <text y={6} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={INK}>
        {String(n)}
      </text>
    </g>
  );
};

/** a twinkle that comes and goes */
export const Sparkle: React.FC<{t: number; x: number; y: number; r?: number; c?: string; seed?: number}> = ({t, x, y, r = 22, c = '#fff', seed = 0}) => {
  const q = Math.abs(sn(t, 1.3 + rnd(seed) * 0.8, rnd(seed * 3)));
  return <Spark x={x} y={y} r={r * q} c={c} o={0.9} />;
};

/** sun shafts through a window or leaves */
export const Shafts: React.FC<{t: number; x: number; y: number; a?: number; n?: number; c?: string; o?: number; len?: number}> = ({t, x, y, a = 25, n = 5, c = '#fff3c0', o = 0.22, len = 1500}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} style={{mixBlendMode: 'screen'}}>
    {[...Array(n)].map((_, i) => {
      const w = 60 + rnd(i * 3) * 120,
        dx = (i - n / 2) * 170 + sn(t, 6 + i, i * 0.2) * 20;
      return <polygon key={i} points={`${dx},0 ${dx + w},0 ${dx + w * 1.6},${len} ${dx - w * 0.4},${len}`} fill={c} opacity={o * (0.6 + 0.4 * Math.abs(sn(t, 4 + i * 0.7, rnd(i))))} />;
    })}
  </g>
);

/** a little sparrow that keeps the beat: bob 0..1 dips its head, sing opens the beak */
export const Bird: React.FC<{t: number; x: number; y: number; s?: number; bob?: number; sing?: number; flip?: boolean; look?: number}> = ({t, x, y, s = 1, bob = 0, sing = 0, flip, look = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={4} cy={4} rx={44} ry={8} fill="#3a1a08" opacity={0.2} stroke="none" />
    <path d="M-30 -30L-62 -16L-58 -8L-26 -18Z" fill="#8a5a34" />
    <path d="M-34 -24Q-30 -62 6 -60Q36 -56 34 -28Q30 -2 -2 -2Q-30 -2 -34 -24Z" fill="#b97a48" />
    <path d="M-16 -16Q2 -2 26 -18Q20 -4 -2 -4Q-14 -6 -16 -16Z" fill="#f5e2c4" strokeWidth={3} />
    <path d={`M-22 -40Q-4 ${-50 + sn(t, 0.5) * 3} 12 -30Q-8 -24 -22 -40Z`} fill="#7a4a26" strokeWidth={3} />
    <path d="M-6 -2L-8 4M6 -2L8 4" strokeWidth={3.5} />
    <g transform={`translate(22 ${-56 + bob * 10}) rotate(${bob * 16 + look * -10})`}>
      <circle r={20} fill="#b97a48" />
      <path d="M-14 -12Q0 -26 16 -10Q4 -14 -14 -12Z" fill="#7a4a26" strokeWidth={2.5} />
      <path d={`M16 -2L34 ${2 - sing * 4}L18 6Z`} fill="#f0a020" strokeWidth={3} />
      {sing > 0.1 && <path d={`M17 7L31 ${10 + sing * 8}L16 11Z`} fill="#e07a10" strokeWidth={3} />}
      <circle cx={8} cy={-4} r={4.5} fill="#1a1010" stroke="none" />
      <circle cx={9.5} cy={-5.5} r={1.6} fill="#fff" stroke="none" />
      <circle cx={-2} cy={6} r={4} fill="#ff8a8a" opacity={0.5} stroke="none" />
    </g>
  </g>
);
