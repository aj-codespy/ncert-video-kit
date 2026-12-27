// The cast, props and sets of this film. People and places are painted (pictures.json); doors, planks, chairs, tiles and faces are drawn here so that they can turn.
import React from 'react';
import {Face, Glow, Layer, Pic, Txt, back, blink, cl, ei, eio, eo, hOf, kf, mix, pr, rnd, sc, sn, type Mood as KitMood, type P, type View} from '@kit';
import {fly, knock} from '@kit';

export const INKY = '#2a1016',
  WINE = '#a3183a',
  SUN = '#f9b81f',
  BLUE = '#1f78c8',
  CREAM = '#fff7e4';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['oBrass', [['0', '#a8741c'], ['.28', '#ffe9a0'], ['.55', '#e3ab3c'], ['1', '#8d5a14']], 'h'],
        ['oBrassV', [['0', '#ffeaa8'], ['.5', '#e3ab3c'], ['1', '#9a6418']], 'v'],
        ['oOak', [['0', '#e2a55c'], ['.5', '#cd8a42'], ['1', '#b06f30']], 'h'],
        ['oOakV', [['0', '#e9b06a'], ['1', '#b77433']], 'v'],
        ['oOakIn', [['0', '#d39149'], ['1', '#edb872']], 'h'],
        ['oMarb', [['0', '#fffaf0'], ['1', '#eadcc4']], 'v'],
        ['oSteel', [['0', '#f6fafc'], ['.45', '#b9c8d2'], ['.6', '#8799a5'], ['1', '#d5e0e6']], 'v'],
        ['oWine', [['0', '#cf2f55'], ['1', '#8b1230']], 'v'],
        ['oWood', [['0', '#a9683a'], ['1', '#7d4522']], 'v'],
        ['oWineT', [['0', '#d23a5e'], ['1', '#96163a']], 'v'],
        ['oSunT', [['0', '#ffd45c'], ['1', '#f3a512']], 'v'],
        ['oNavy', [['0', '#4d86ad'], ['1', '#274f72']], 'v'],
        ['oScoop', [['0', '#ffc6d6'], ['.55', '#f58cab'], ['1', '#dd5f86']], 'v'],
        ['oFloor', [['0', '#f3c98a'], ['1', '#e6b36c']], 'v'],
      ] as [string, [string, string][], string][]
    ).map(([id, st, d]) => (
      <linearGradient key={id} id={id} x1="0" y1="0" x2={d === 'h' ? 1 : 0} y2={d === 'h' ? 0 : 1}>
        {st.map(([o, c]) => (
          <stop key={o} offset={o} stopColor={c} />
        ))}
      </linearGradient>
    ))}
  </defs>
);

/* ------------------------------------------------------------------ people */
export type Mood = 'calm' | 'smug' | 'strain' | 'angry' | 'shock' | 'worry' | 'happy' | 'laugh' | 'think' | 'sleepy' | 'kind';
type Look = {wide?: number; lid?: number; b?: number; by?: number; m: string; mu: number; shut?: boolean};
const LOOK: Record<Mood, Look> = {
  calm: {m: 'smile', mu: 0.1},
  kind: {m: 'smile', mu: 0.3, by: -4, b: -7},
  smug: {lid: 0.34, b: 8, m: 'smirk', mu: 0.5},
  strain: {lid: 0.3, b: 20, m: 'teeth', mu: -0.15},
  angry: {lid: 0.16, b: 26, by: 3, m: 'flat', mu: 1},
  shock: {wide: 1.26, b: -8, by: -10, m: 'o', mu: 0.8},
  worry: {b: -20, by: -4, m: 'wavy', mu: -0.8},
  happy: {shut: true, by: -5, b: -6, m: 'grin', mu: 0.8},
  laugh: {shut: true, by: -7, b: -6, m: 'open', mu: 0.9},
  think: {lid: 0.2, b: 10, m: 'flat', mu: 0.2},
  sleepy: {lid: 0.62, m: 'flat', mu: -0.4},
};
export type Pose = 'liftup' | 'proud' | 'shove' | 'finger' | 'astride' | 'booksin' | 'booksout' | 'booksback' | 'cone' | 'poke' | 'perch' | 'point';
type Spec = {
  v: 'f' | 'q' | 's' | 'b'; // front, three-quarter, side, back
  d: 1 | -1; // the way the head is turned
  e: [number, number, number][]; // eyes: x, y, width factor (near eye first)
  n: P; // under the nose
  m: P; // mouth
  foot: P; // the point that stands (or sits)
};
export const SPEC: Record<Pose, Spec> = {
  liftup: {v: 'f', d: 1, e: [[398, 292, 1], [448, 292, 1]], n: [423, 334], m: [423, 366], foot: [425, 1418]},
  proud: {v: 'q', d: 1, e: [[362, 116, 1], [410, 116, 0.8]], n: [402, 156], m: [392, 187], foot: [370, 1262]},
  shove: {v: 's', d: 1, e: [[662, 124, 0.85]], n: [679, 172], m: [668, 195], foot: [380, 1138]},
  finger: {v: 's', d: 1, e: [[343, 111, 0.85]], n: [364, 158], m: [356, 182], foot: [300, 1262]},
  astride: {v: 's', d: 1, e: [[302, 112, 0.85]], n: [322, 159], m: [312, 183], foot: [190, 772]},
  booksin: {v: 'f', d: 1, e: [[229, 118, 1], [279, 118, 1]], n: [254, 160], m: [254, 192], foot: [254, 748]},
  booksout: {v: 'f', d: 1, e: [[587, 118, 1], [637, 118, 1]], n: [612, 160], m: [612, 192], foot: [612, 750]},
  booksback: {v: 'b', d: 1, e: [], n: [0, 0], m: [0, 0], foot: [610, 776]},
  cone: {v: 'f', d: 1, e: [[208, 142, 1], [278, 142, 1]], n: [243, 172], m: [243, 193], foot: [250, 1086]},
  poke: {v: 's', d: -1, e: [[374, 131, 0.8]], n: [350, 160], m: [358, 184], foot: [430, 1094]},
  perch: {v: 's', d: -1, e: [[307, 133, 0.8]], n: [284, 164], m: [290, 187], foot: [372, 640]},
  point: {v: 'q', d: -1, e: [[366, 134, 1], [312, 134, 0.78]], n: [320, 164], m: [330, 187], foot: [430, 1088]},
};
const GIRL = new Set<Pose>(['cone', 'poke', 'perch', 'point']);
/** real sizes: he is 1.90 m tall, she is 1.40 m. m = how many pixels one metre is */
const PER_M = (id: Pose) => (GIRL.has(id) ? 1100 / 1.4 : 1262 / 1.9);

const EyeA: React.FC<{k: string; x: number; y: number; w: number; g: boolean; L: Look; lx: number; ly: number; shut: number; inner: number}> = ({k, x, y, w, g, L: q, lx, ly, shut, inner}) => {
  const rx = (g ? 13.5 : 10) * w * (q.wide || 1),
    ry = (g ? 17 : 12.5) * (q.wide || 1),
    lid = Math.max(q.lid || 0, shut),
    line = g ? 4 : 3.8;
  return (
    <g transform={`translate(${x} ${y})`}>
      {q.shut || lid > 0.9 ? (
        <path d={`M${-rx} ${q.shut ? 4 : 0}Q0 ${q.shut ? -ry * 0.8 : ry * 0.5} ${rx} ${q.shut ? 4 : 0}`} fill="none" stroke={INKY} strokeWidth={line + 0.6} strokeLinecap="round" />
      ) : (
        <g>
          <clipPath id={'ey' + k}>
            <path d={`M${-rx * 1.3} ${-ry + 2 * ry * lid}H${rx * 1.3}V${ry * 1.2}H${-rx * 1.3}Z`} />
          </clipPath>
          <clipPath id={'ez' + k}>
            <ellipse rx={rx} ry={ry} />
          </clipPath>
          <g clipPath={`url(#ey${k})`}>
            <ellipse rx={rx} ry={ry} fill="#fffdf6" />
            <g clipPath={`url(#ez${k})`}>
              <ellipse cx={lx * rx * 0.42} cy={ly * ry * 0.42} rx={rx * 0.62} ry={ry * 0.66} fill="#3a2015" />
              <ellipse cx={lx * rx * 0.42} cy={ly * ry * 0.42} rx={rx * 0.34} ry={ry * 0.38} fill="#140a08" />
              <circle cx={lx * rx * 0.42 + rx * 0.2} cy={ly * ry * 0.42 - ry * 0.26} r={rx * 0.2} fill="#fff" />
            </g>
            <ellipse rx={rx} ry={ry} fill="none" stroke={INKY} strokeWidth={2} />
          </g>
          {lid > 0.05 ? (
            <path d={`M${-rx * 1.1} ${-ry + 2 * ry * lid}H${rx * 1.1}`} stroke={INKY} strokeWidth={line} strokeLinecap="round" />
          ) : (
            <path d={`M${-rx * 1.04} ${-ry * 0.3}Q${-rx * 0.8} ${-ry * 1.04} 0 ${-ry * 1.04}Q${rx * 0.8} ${-ry * 1.04} ${rx * 1.04} ${-ry * 0.3}`} fill="none" stroke={INKY} strokeWidth={line} strokeLinecap="round" />
          )}
          {g && <path d={`M${-inner * rx * 1.0} ${-ry * 0.42}l${-inner * 7} -5`} stroke={INKY} strokeWidth={3.4} strokeLinecap="round" />}
        </g>
      )}
      {/* the brow: a positive angle pulls its inner end down */}
      <path
        transform={`translate(0 ${-ry - (g ? 11 : 9) + (q.by || 0)}) rotate(${(q.b || 0) * inner})`}
        d={g ? `M${-rx * 1.05} 2Q0 -6 ${rx * 1.05} 2` : `M${-rx * 1.35} 2Q0 -5 ${rx * 1.35} 2`}
        fill="none"
        stroke="#1a1213"
        strokeWidth={g ? 5 : 8}
        strokeLinecap="round"
      />
    </g>
  );
};
/** his moustache. up = 1 stands on end, -1 droops. side = only the half that can be seen */
export const Tache: React.FC<{x: number; y: number; up: number; w?: number; v: 'f' | 'q' | 's'; d?: number; curl?: number}> = ({x, y, up, w = 1, v, d = 1, curl = 0}) => {
  const half = (s: number, k: number) => {
    const ty = -4 - up * 20;
    return (
      <path
        key={s}
        transform={`translate(${x} ${y}) scale(${s * k * w} ${w})`}
        d={`M0 -3Q14 -9 27 0Q36 6 43 ${ty}Q${46 + curl * 4} ${ty - 9 - curl * 5} ${38 - curl * 9} ${ty - 10 - curl * 4}Q${49 + curl * 6} ${ty - 14 - curl * 10} ${51 + curl * 2} ${ty + 1}Q47 17 27 17Q10 17 0 7Z`}
        fill="#1b1314"
        stroke="#0d0809"
        strokeWidth={2}
        strokeLinejoin="round"
      />
    );
  };
  if (v === 's') return <g>{half(-d, 1)}</g>;
  return (
    <g>
      {half(-d, v === 'q' ? 1 : 1)}
      {half(d, v === 'q' ? 0.6 : 1)}
      <path d={`M${x - 20 * w} ${y + 1}Q${x - 10 * w} ${y - 3} ${x - 3 * w} ${y + 3}`} stroke="#5a4744" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </g>
  );
};
const Mouth: React.FC<{x: number; y: number; m: string; v: string; d: number; g: boolean; t: number}> = ({x, y, m, v, d, g, t}) => {
  const s = (g ? 1 : 0.95) * (v === 's' ? 0.62 : v === 'q' ? 0.82 : 1),
    X = v === 's' ? x - d * 9 : x,
    w = 17 * s,
    line = {stroke: '#5b1a22', strokeWidth: 4.4, fill: 'none', strokeLinecap: 'round' as const};
  if (m === 'o') return <ellipse cx={X} cy={y + 5} rx={7.5 * s + 1} ry={10 + sn(t, 0.5) * 1} fill="#5b1a22" stroke={INKY} strokeWidth={2.5} />;
  if (m === 'open' || m === 'grin')
    return (
      <g transform={`translate(${X} ${y - 3})`}>
        <path d={`M${-w * 1.25} 0Q0 5 ${w * 1.25} 0Q${w * 1.1} ${m === 'open' ? 24 : 16} 0 ${m === 'open' ? 24 : 16}Q${-w * 1.1} ${m === 'open' ? 24 : 16} ${-w * 1.25} 0Z`} fill="#7a1f2c" stroke={INKY} strokeWidth={3} strokeLinejoin="round" />
        <path d={`M${-w} 2.4Q0 6 ${w} 2.4L${w * 0.86} 8Q0 11 ${-w * 0.86} 8Z`} fill="#fff" />
      </g>
    );
  if (m === 'teeth')
    return (
      <g transform={`translate(${X} ${y + 2})`}>
        <rect x={-w} y={-5} width={2 * w} height={13} rx={5} fill="#fff" stroke={INKY} strokeWidth={3} />
        <path d={`M${-w} 1.5H${w}M${-w * 0.4} -5V8M${w * 0.4} -5V8`} stroke={INKY} strokeWidth={1.8} />
      </g>
    );
  if (m === 'wavy') return <path d={`M${X - w} ${y + 6}q${w * 0.35} -8 ${w * 0.7} 0t${w * 0.7} 0t${w * 0.6} -2`} {...line} />;
  if (m === 'flat') return <path d={`M${X - w * 0.7} ${y + 3}H${X + w * 0.7}`} {...line} />;
  if (m === 'smirk') return <path d={`M${X - w} ${y + 3}Q${X} ${y + 8} ${X + w} ${y - 4}`} {...line} />;
  return <path d={`M${X - w} ${y}Q${X} ${y + 13} ${X + w} ${y}`} {...line} />;
};
type ActorProps = {
  t: number;
  id: Pose;
  x: number;
  y: number;
  m: number; // pixels for one metre
  at?: P; // which pixel of the picture stands on x, y (the feet, or the seat, unless given)
  mood?: Mood;
  lx?: number;
  ly?: number;
  a?: number;
  sx?: number;
  sy?: number;
  mu?: number;
  curl?: number;
  sh?: number; // shadow on the ground
  o?: number;
  shut?: number;
  clip?: string;
};
export const Actor: React.FC<ActorProps> = ({t, id, x, y, m, at, mood = 'calm', lx, ly = 0, a = 0, sx = 1, sy = 1, mu, curl = 0, sh = 0, o = 1, shut = 0, clip}) => {
  const uid = React.useId().replace(/[^a-z0-9]/gi, '');
  if (o <= 0) return null;
  const S = SPEC[id],
    W = 1 / sc(id, 1),
    k = m / PER_M(id),
    [ax, ay] = at || S.foot,
    g = GIRL.has(id),
    q = g && (mood === 'calm' || mood === 'kind') ? {...LOOK[mood], lid: 0.13} : LOOK[mood],
    see = lx ?? (S.v === 'f' ? 0 : S.d * 0.7),
    bl = Math.max(shut, blink(t, g ? 0.8 : 0.2)),
    up = (mu ?? q.mu) + sn(t, 1.9) * 0.05,
    br = 1 + sn(t, 3, g ? 0.4 : 0) * 0.0035;
  const skin = '#a9603a';
  return (
    <g opacity={cl(o)}>
      {sh > 0 && <ellipse cx={x + (S.foot[0] - ax) * k} cy={y + (S.foot[1] - ay) * k} rx={(id === 'liftup' ? 330 : id === 'shove' ? 390 : g ? 170 : 250) * k} ry={26 * k} fill="#5a3a20" opacity={0.26 * sh} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k * sx} ${k * sy * br}) translate(${-ax} ${-ay})`}>
        <g clipPath={clip}>
          <Pic id={id} x={0} y={0} w={W} />
        </g>
        {S.v !== 'b' && (
          <g>
            {g && S.v === 'f' && [-1, 1].map((d) => <ellipse key={d} cx={S.m[0] + d * 50} cy={S.m[1] - 14} rx={13} ry={8} fill="#f0705a" opacity=".35" />)}
            {g && S.v !== 'f' && <ellipse cx={S.e[0][0] - S.d * 14} cy={S.m[1] - 16} rx={13} ry={8} fill="#f0705a" opacity=".35" />}
            {S.e.map(([ex, ey, w], i) => (
              <EyeA key={i} k={uid + i} x={ex} y={ey} w={w} g={g} L={q} lx={see} ly={ly} shut={bl} inner={S.v === 's' ? S.d : (i ? -1 : 1) * S.d} />
            ))}
            {S.v === 'f' && !g && <path d={`M${S.n[0] - 4} ${S.n[1] - 32}Q${S.n[0] + 13} ${S.n[1] - 10} ${S.n[0] + 9} ${S.n[1] - 6}Q${S.n[0]} ${S.n[1] - 1} ${S.n[0] - 8} ${S.n[1] - 6}`} fill="none" stroke={skin} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />}
            {S.v === 'q' && !g && <path d={`M${S.n[0] - 6} ${S.n[1] - 34}Q${S.n[0] + 21} ${S.n[1] - 10} ${S.n[0] + 15} ${S.n[1] - 7}Q${S.n[0] + 6} ${S.n[1] - 1} ${S.n[0] - 4} ${S.n[1] - 6}`} fill="none" stroke={skin} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />}
            {S.v === 'f' && g && <path d={`M${S.n[0] - 6} ${S.n[1]}q6 5 12 0`} fill="none" stroke={skin} strokeWidth={4} strokeLinecap="round" />}
            {S.v === 'q' && g && <path d={`M${S.n[0] - 2} ${S.n[1] - 16}q-13 13 -6 17q5 2 10 -1`} fill="none" stroke={skin} strokeWidth={4} strokeLinecap="round" />}
            <Mouth x={S.m[0]} y={S.m[1]} m={q.m} v={S.v} d={S.d} g={g} t={t} />
            {!g && <Tache x={S.n[0] - (S.v === 's' ? S.d * 2 : 0)} y={S.n[1] + 7} up={up} v={S.v as any} d={S.d} w={S.v === 's' ? 0.88 : 0.94} curl={curl} />}
          </g>
        )}
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands */
export const spot = (id: Pose, x: number, y: number, m: number, px: number, py: number, at?: P): P => {
  const k = m / PER_M(id),
    [ax, ay] = at || SPEC[id].foot;
  return [x + (px - ax) * k, y + (py - ay) * k];
};
export const PALM: P = [1006, 246]; // his near palm in "shove"
export const TIP: P = [14, 243]; // her fingertip in "poke"
export const HTIP: P = [894, 256]; // his fingertip in "finger"

/* ------------------------------------------------------------------ a door that truly turns about its pins */
/** hx, gy: where the hinge line meets the floor. S: pixels for one metre there. ex, hy: the point the lines run to. D: metres from the eye */
export type Geo = {hx: number; gy: number; S: number; ex: number; hy: number; D: number};
export const LOBBY: Geo = {hx: 1010, gy: 985, S: 283, ex: -263, hy: 575, D: 6};
/** X to the right, Y up, Z towards us, all in metres from the foot of the hinge line */
export const pj = (g: Geo, X: number, Y: number, Z: number): P => {
  const k = g.D / (g.D - Z);
  return [g.ex + (g.hx - g.ex + X * g.S) * k, g.hy + (g.gy - g.hy - Y * g.S) * k];
};
export const scaleAt = (g: Geo, Z: number) => (g.S * g.D) / (g.D - Z);
const poly = (p: P[]) => p.map((q) => q.map((n) => n.toFixed(1)).join(',')).join(' ');
/** a point on the leaf: u metres from the pins, y up, off = metres out of the face towards his side */
export const onLeaf = (g: Geo, phi: number, u: number, y: number, off = 0): P => {
  const f = (phi * Math.PI) / 180;
  return pj(g, -u * Math.sin(f) - off * Math.cos(f), y, u * Math.cos(f) - off * Math.sin(f));
};
/** phi: 0 = shut, the free edge points at us; 90 = a quarter turn to his side (the left) */
export const Leaf: React.FC<{g: Geo; phi: number; w?: number; h?: number; look?: 'oak' | 'glass' | 'ghost'; o?: number; sign?: 'front' | 'back'; children?: any; face?: {t: number; mood: KitMood; o: number}}> = ({g, phi, w = 0.84, h = 3, look = 'oak', o = 1, sign, face}) => {
  const f = (phi * Math.PI) / 180,
    dx = -Math.sin(f),
    dz = Math.cos(f),
    cx = (g.ex - g.hx) / g.S,
    side = cx * -Math.cos(f) + g.D * -Math.sin(f) > 0 ? 1 : -1, // 1: we see his face of the leaf
    T = 0.024,
    q = (u: number, y: number, off = side * T) => onLeaf(g, phi, u, y, off),
    box = (u0: number, u1: number, y0: number, y1: number) => poly([q(u0, y0), q(u1, y0), q(u1, y1), q(u0, y1)]),
    endOn = (cx - dx * w) * dx + (g.D - dz * w) * dz > 0,
    ink = look === 'ghost' ? '#8a5a2c' : INKY,
    lit = side > 0 ? 0 : 0.1;
  const cols = [[0.1, w / 2 - 0.035], [w / 2 + 0.035, w - 0.1]],
    rows = [[0.42, 1.0], [1.12, 1.95], [2.07, 2.86]].map((r) => r.map((y) => (y * h) / 3));
  const knuckle = (y: number) => {
    const [x, y0] = pj(g, 0, y + 0.12, 0.0),
      [, y1] = pj(g, 0, y - 0.12, 0.0),
      r = 0.03 * g.S;
    return (
      <g key={y}>
        <rect x={x - r} y={y0} width={2 * r} height={y1 - y0} rx={3} fill="url(#oBrass)" stroke={INKY} strokeWidth={2.6} />
        <path d={`M${x - r} ${mix(y0, y1, 0.34)}h${2 * r}M${x - r} ${mix(y0, y1, 0.67)}h${2 * r}`} stroke={INKY} strokeWidth={2} />
        <circle cx={x} cy={y0 - 3} r={r * 0.75} fill="url(#oBrassV)" stroke={INKY} strokeWidth={2.4} />
      </g>
    );
  };
  if (look === 'glass')
    return (
      <g opacity={o} strokeLinejoin="round">
        <polygon points={box(0, w, 0.01, h)} fill="#d8f2fb" opacity={0.42} />
        <polygon points={box(w * 0.2, w * 0.42, 0.2, h - 0.1)} fill="#fff" opacity={0.5} />
        <polygon points={box(w * 0.5, w * 0.57, 0.2, h - 0.1)} fill="#fff" opacity={0.4} />
        {[[0, 0.09, 0.01, h], [w - 0.09, w, 0.01, h], [0, w, h - 0.12, h], [0, w, 0.01, 0.26]].map((b, i) => (
          <polygon key={i} points={box(...(b as [number, number, number, number]))} fill="url(#oWood)" stroke={ink} strokeWidth={3.4} />
        ))}
        {endOn && <polygon points={poly([q(w, 0.01, T), q(w, 0.01, -T), q(w, h, -T), q(w, h, T)])} fill="#6b3a1b" stroke={ink} strokeWidth={3} />}
        {/* a long brass handle by the free edge */}
        <polygon points={poly([q(w - 0.17, 0.85, side * 0.07), q(w - 0.135, 0.85, side * 0.07), q(w - 0.135, 1.75, side * 0.07), q(w - 0.17, 1.75, side * 0.07)])} fill="url(#oBrass)" stroke={ink} strokeWidth={2.8} />
        {sign && <Plate at={(a, b) => q(w - 0.44 + a * 0.2, 1.3 + b * 0.1, side * 0.03)} />}
        {[0.35, h - 0.35].map(knuckle)}
      </g>
    );
  return (
    <g opacity={o} strokeLinejoin="round">
      <polygon points={box(0, w, 0.01, h)} fill={look === 'ghost' ? '#ffe9c8' : 'url(#oOak)'} stroke={ink} strokeWidth={4.5} />
      {rows.flatMap(([y0, y1]) =>
        cols.map(([u0, u1]) => (
          <g key={u0 + '_' + y0}>
            <polygon points={box(u0, u1, y0, y1)} fill={look === 'ghost' ? '#fff3dc' : '#a4662b'} stroke={ink} strokeWidth={2.6} />
            <polygon points={box(u0 + 0.035, u1 - 0.035, y0 + 0.05, y1 - 0.05)} fill={look === 'ghost' ? '#ffe9c8' : 'url(#oOakIn)'} stroke={ink} strokeWidth={1.4} />
          </g>
        )),
      )}
      {look === 'oak' &&
        [0.05, w / 2, w - 0.05].map((u, i) =>
          [0, 1, 2].map((j) => {
            const [x0, y0] = q(u + (j - 1) * 0.012, 0.5 + j * 0.8 + rnd(i) * 0.2),
              [x1, y1] = q(u + (j - 1) * 0.012, 0.9 + j * 0.8);
            return <path key={i + '' + j} d={`M${x0} ${y0}L${x1} ${y1}`} stroke="#8a5220" strokeWidth={1.6} opacity=".6" />;
          }),
        )}
      <polygon points={box(0.06, w - 0.06, 0.06, 0.1 * h)} fill="url(#oBrassV)" stroke={ink} strokeWidth={2.4} opacity={look === 'ghost' ? 0.5 : 1} />
      {lit > 0 && <polygon points={box(0, w, 0.01, h)} fill="#fff" opacity={lit} />}
      {endOn && <polygon points={poly([q(w, 0.01, T), q(w, 0.01, -T), q(w, h, -T), q(w, h, T)])} fill={look === 'ghost' ? '#fff3dc' : '#e9b872'} stroke={ink} strokeWidth={3.4} />}
      {face && face.o > 0 && (() => {
        const [x, y] = q(w / 2, 1.72);
        return (
          <g opacity={face.o} transform={`translate(${x} ${y}) scale(${Math.abs(q(w, 1.7)[0] - q(0, 1.7)[0]) / (w * g.S)} 1)`}>
            <Face t={face.t} r={96} mood={face.mood} skin="#dda05a" ink={INKY} seed={2} lx={-0.8} />
          </g>
        );
      })()}
      {look === 'oak' && h > 3.5 && (() => {
        const [x, y] = q(w - 0.24, 1.72);
        return <g stroke={INKY} strokeWidth={5}><circle cx={x + 5} cy={y + 7} r={30} fill="#7a4a1c" stroke="none" opacity=".4" /><circle cx={x} cy={y} r={30} fill="url(#oBrassV)" /><circle cx={x - 8} cy={y - 9} r={8} fill="#fff" stroke="none" opacity=".8" /></g>;
      })()}
      {look === 'oak' && [0.35, 1.36, 2.03, 2.7].map(knuckle)}
    </g>
  );
};
/** a push into the big door: an arrow that lies flat in the air, 0.95 m up, and points straight into the face of the leaf, r metres from the pin */
export const Into: React.FC<{phi: number; r: number; gap?: number; s?: number; children?: any}> = ({phi, r, gap = 0.05, s = 1}) => {
  const at = (y: number) =>
    poly(([[0, 0], [0.5, 1.2], [0.22, 1.2], [0.22, 3], [-0.22, 3], [-0.22, 1.2], [-0.5, 1.2]] as P[]).map(([u, off]) => onLeaf(SHIP, phi, r + u * s, y, gap + off * s)));
  return (
    <g strokeLinejoin="round">
      <polygon points={at(0.86)} fill="#6d0f27" stroke={INKY} strokeWidth={5} />
      <polygon points={at(0.95)} fill={WINE} stroke="#fff" strokeWidth={7} />
    </g>
  );
};
/** the small sign: PULL. at maps (0..1, 0..1) of the plate to the screen, so it leans and turns with its door */
export const Plate: React.FC<{at: (a: number, b: number) => P}> = ({at}) => {
  const A = at(0, 1),
    B = at(1, 1),
    C = at(0, 0);
  return (
    <g>
      <polygon points={poly([A, B, at(1, 0), C])} fill={CREAM} stroke={INKY} strokeWidth={2.6} />
      <g transform={`matrix(${(B[0] - A[0]) / 200} ${(B[1] - A[1]) / 200} ${(C[0] - A[0]) / 100} ${(C[1] - A[1]) / 100} ${A[0]} ${A[1]})`}>
        <Txt x={100} y={76} s={70} c="#8b1230">
          PULL
        </Txt>
      </g>
    </g>
  );
};
/** the marble wall that runs away from us and carries the door, the beam above and the brass line on the floor */
export const ScreenWall: React.FC<{g: Geo; h?: number; deep?: number; tall?: number}> = ({g, h = 3, deep = 1.15, tall = 3.62}) => {
  const p = (X: number, Y: number, Z: number) => pj(g, X, Y, Z),
    T = 0.11;
  return (
    <g strokeLinejoin="round">
      <polygon points={poly([p(-T, 0, -deep), p(-T, 0, -0.04), p(-T, tall, -0.04), p(-T, tall, -deep)])} fill="#efe0c6" stroke={INKY} strokeWidth={3.4} />
      <polygon points={poly([p(-T, 0.34, -deep + 0.16), p(-T, 0.34, -0.2), p(-T, tall - 0.4, -0.2), p(-T, tall - 0.4, -deep + 0.16)])} fill="#f8eedb" stroke="#b79a74" strokeWidth={2.4} />
      <path d={`M${p(-T, 2.6, -0.8)}L${p(-T, 1.9, -0.5)}L${p(-T, 1.7, -0.32)}M${p(-T, 1.2, -0.9)}L${p(-T, 0.8, -0.6)}`} stroke="#dcc6a0" strokeWidth={3} fill="none" />
      <polygon points={poly([p(-T, 0, -0.04), p(T, 0, -0.04), p(T, tall, -0.04), p(-T, tall, -0.04)])} fill="#fffaf0" stroke={INKY} strokeWidth={3.4} />
      <polygon points={poly([p(-T, 0, -deep), p(-T, 0, -0.04), p(-T, 0.22, -0.04), p(-T, 0.22, -deep)])} fill="#dcc7a4" stroke={INKY} strokeWidth={2.6} />
      <polygon points={poly([p(-T, 0, -0.04), p(T, 0, -0.04), p(T, 0.22, -0.04), p(-T, 0.22, -0.04)])} fill="#efe0c6" stroke={INKY} strokeWidth={2.6} />
      <path d={`M${p(0, 0, 0)}L${p(0, 0, 2.6)}`} stroke="url(#oBrassV)" strokeWidth={9} />
      <path d={`M${p(0, 0, 0)}L${p(0, 0, 2.6)}`} stroke="#fff3c0" strokeWidth={2.4} />
      <polygon points={poly([p(-T, h + 0.05, -0.04), p(-T, h + 0.05, 2.8), p(-T, tall, 2.8), p(-T, tall, -0.04)])} fill="#f3e6cf" stroke={INKY} strokeWidth={3.4} />
      <polygon points={poly([p(-T, h + 0.05, -0.04), p(T, h + 0.05, -0.04), p(T, h + 0.05, 2.8), p(-T, h + 0.05, 2.8)])} fill="#cdb48c" stroke={INKY} strokeWidth={2.6} />
    </g>
  );
};

/* ------------------------------------------------------------------ the same door from above */
/** H = the pin, S = pixels for one metre. phi as in Leaf: 0 points down the screen, 90 points left */
export const TopDoor: React.FC<{H: P; S: number; phi: number; w?: number; o?: number; ghost?: boolean; wall?: number}> = ({H, S, phi, w = 0.84, o = 1, ghost, wall = 1}) => {
  const T = 0.05 * S,
    L = w * S;
  return (
    <g opacity={o} strokeLinejoin="round">
      {wall > 0 && (
        <g opacity={wall}>
          <rect x={H[0] - 0.12 * S + 8} y={H[1] - 1400 + 10} width={0.24 * S} height={1400 - 0.05 * S} fill="#7a5a34" opacity=".22" />
          <rect x={H[0] - 0.12 * S} y={H[1] - 1400} width={0.24 * S} height={1400 - 0.05 * S} fill="url(#oMarb)" stroke={INKY} strokeWidth={4} />
          <path d={`M${H[0] - 0.05 * S} ${H[1] - 0.5 * S}l${0.08 * S} ${0.14 * S}l${-0.03 * S} ${0.1 * S}`} stroke="#d9c4a0" strokeWidth={3} fill="none" />
        </g>
      )}
      <g transform={`translate(${H[0]} ${H[1]}) rotate(${phi})`}>
        {!ghost && <rect x={-T / 2 + 9} y={8} width={T} height={L} fill="#7a5a34" opacity=".25" />}
        <rect x={-T / 2} y={0} width={T} height={L} rx={4} fill={ghost ? '#fff1d6' : 'url(#oOak)'} stroke={ghost ? '#b07a3c' : INKY} strokeWidth={4} strokeDasharray={ghost ? '12 9' : undefined} />
        {!ghost && [0.25, 0.5, 0.75].map((q) => <path key={q} d={`M${-T * 0.22} ${L * (q - 0.1)}V${L * (q + 0.08)}M${T * 0.2} ${L * (q - 0.04)}V${L * (q + 0.12)}`} stroke="#8a5220" strokeWidth={2} opacity=".7" />)}
      </g>
      <circle cx={H[0]} cy={H[1]} r={0.04 * S + 3} fill="url(#oBrassV)" stroke={INKY} strokeWidth={4} />
      <circle cx={H[0]} cy={H[1]} r={0.014 * S + 1} fill={INKY} />
    </g>
  );
};
/** him from above. He faces along a (0 = to the right); his palms touch x, y */
export const TopMan: React.FC<{x: number; y: number; a: number; S: number; t: number; o?: number; ghost?: boolean; lean?: number; dizzy?: number}> = ({x, y, a, S, t, o = 1, ghost, lean = 0, dizzy = 0}) => {
  const k = S / 100,
    j = sn(t, 0.13) * lean * 0.8;
  if (o <= 0) return null;
  return (
    <g opacity={o * (ghost ? 0.62 : 1)} transform={`translate(${x} ${y}) rotate(${a}) scale(${k}) translate(${-j} 0)`} stroke={INKY} strokeWidth={5 / k ** 0.5 / 2.4} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={-62} cy={5} rx={26} ry={34} fill="#5a3a20" opacity={ghost ? 0 : 0.25} stroke="none" />
      {/* back leg */}
      <path d="M-86 8Q-118 12 -132 14" stroke="#6d0f28" strokeWidth={13} />
      <ellipse cx={-136} cy={15} rx={9} ry={5.4} fill="#5a3320" />
      {/* arms */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M-56 ${d * 23}Q-32 ${d * 17} -14 ${d * 5}`} stroke={INKY} strokeWidth={17} fill="none" />
          <path d={`M-56 ${d * 23}Q-32 ${d * 17} -14 ${d * 5}`} stroke={d > 0 ? '#a01a3c' : '#b82448'} strokeWidth={13.4} fill="none" />
          <path d={`M-13 ${d * 4.8}L-9 ${d * 3.8}`} stroke="#fff7e4" strokeWidth={11} />
          <ellipse cx={-4.4} cy={d * 3.4} rx={5} ry={5.6} fill="#d98f5c" />
        </g>
      ))}
      <path d="M-54 -31Q-40 -22 -42 0Q-40 22 -54 31Q-74 38 -84 20Q-90 0 -84 -20Q-74 -38 -54 -31Z" fill="url(#oWine)" />
      <path d="M-50 -9L-40 0L-50 9Q-56 0 -50 -9Z" fill="#fff7e4" />
      <g transform={`translate(-54 0) rotate(${sn(t, 1.4) * 3 + dizzy * sn(t, 0.7) * 14})`}>
        <ellipse cx={11} cy={0} rx={3.4} ry={3} fill="#d98f5c" />
        <ellipse cy={-11.6} rx={3} ry={2.4} fill="#d98f5c" />
        <ellipse cy={11.6} rx={3} ry={2.4} fill="#d98f5c" />
        <ellipse rx={12.4} ry={11.6} fill="#241b1c" />
        <path d="M-7 -5Q0 -8 8 -4M-8 0H7M-7 5Q0 8 7 4" stroke="#6b5a58" strokeWidth={1.5} fill="none" />
        <path d="M10 -10Q13 -4 12 0Q13 4 10 10" stroke="#1b1314" strokeWidth={2.6} fill="none" />
      </g>
    </g>
  );
};
/** her from above. She faces along a; her fingertip touches x, y */
export const TopGirl: React.FC<{x: number; y: number; a: number; S: number; t: number; o?: number}> = ({x, y, a, S, t, o = 1}) => {
  const k = S / 100;
  if (o <= 0) return null;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} stroke={INKY} strokeWidth={5 / k ** 0.5 / 2.4} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={-52} cy={6} rx={21} ry={24} fill="#5a3a20" opacity={0.25} stroke="none" />
      <path d="M-44 -26Q-34 -10 -37 0Q-34 10 -44 26Q-66 30 -70 0Q-66 -30 -44 -26Z" fill="url(#oSunT)" />
      <path d="M-50 13Q-28 10 -11 1.5" stroke={INKY} strokeWidth={8.6} fill="none" />
      <path d="M-50 13Q-28 10 -11 1.5" stroke="#d98f5c" strokeWidth={6} fill="none" />
      <path d="M-13 1.6L-1.8 0" stroke={INKY} strokeWidth={4.6} />
      <path d="M-13 1.6L-1.8 0" stroke="#d98f5c" strokeWidth={2.8} />
      <ellipse cx={-12} cy={2} rx={4.2} ry={4} fill="#d98f5c" />
      <path d="M-50 -14Q-40 -18 -34 -15" stroke={INKY} strokeWidth={8.6} fill="none" />
      <path d="M-50 -14Q-40 -18 -34 -15" stroke="#d98f5c" strokeWidth={6} fill="none" />
      <circle cx={-30} cy={-15} r={6.6} fill="url(#oScoop)" />
      <ellipse cx={-32} cy={-17} rx={2} ry={1.4} fill="#fff" stroke="none" opacity=".9" />
      <path d="M-46 -8Q-39 0 -46 8" stroke="#fff" strokeWidth={4.4} fill="none" />
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(-57 ${d * 8}) rotate(${180 + d * -12 + sn(t, 2.1, d) * 5})`}>
          {[0, 7, 13].map((q) => (
            <ellipse key={q} cx={5 + q} rx={5.4 - q * 0.1} ry={4.2 - q * 0.08} fill="#241b1c" />
          ))}
          <path d="M23 0l5 -5v10zM23 0l-5 -5v10z" fill="#fff" />
        </g>
      ))}
      <ellipse cx={-37.6} rx={2.4} ry={2} fill="#d98f5c" />
      <ellipse cx={-48} rx={11.6} ry={11} fill="#241b1c" />
      <path d="M-59 0H-38" stroke="#d98f5c" strokeWidth={1.3} />
      <path d="M-54 -6Q-48 -8 -43 -5M-54 6Q-48 8 -43 5" stroke="#6b5a58" strokeWidth={1.3} fill="none" />
    </g>
  );
};

/* ------------------------------------------------------------------ pushes, distances, tiles */
/** a push: its tail at x, y, going l pixels along a. The length is the size of the force */
export const Push: React.FC<{x: number; y: number; l: number; a?: number; c?: string; w?: number; o?: number; cut?: boolean}> = ({x, y, l, a = 0, c = WINE, w = 26, o = 1, cut}) => {
  if (l < 1 || o <= 0) return null;
  const h = Math.min(w * 1.5, l * 0.72),
    s = Math.min(w / 2, l * 0.3),
    d = `M0 ${-s}H${l - h}V${-s * 2.1}L${l} 0L${l - h} ${s * 2.1}V${s}H0Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} strokeLinejoin="round">
      <path d={d} stroke="#fff" strokeWidth={13} fill="#fff" />
      <path d={d} fill={c} stroke={INKY} strokeWidth={4} />
      {cut && <path d={`M${l * 0.42} ${-s * 1.7}l12 ${s * 1.1}l-14 ${s * 1.1}l12 ${s * 1.2}`} stroke="#fff" strokeWidth={9} fill="none" />}
    </g>
  );
};
/** a distance: a blue bar with ends */
export const Dist: React.FC<{a: P; b: P; p?: number; c?: string; w?: number}> = ({a, b, p = 1, c = BLUE, w = 11}) => {
  if (p <= 0) return null;
  const x = mix(a[0], b[0], p),
    y = mix(a[1], b[1], p),
    L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
    nx = (-(b[1] - a[1]) / L) * w * 1.5,
    ny = ((b[0] - a[0]) / L) * w * 1.5,
    d = `M${a[0]} ${a[1]}L${x} ${y}M${a[0] + nx} ${a[1] + ny}L${a[0] - nx} ${a[1] - ny}M${x + nx} ${y + ny}L${x - nx} ${y - ny}`;
  return (
    <g strokeLinecap="round">
      <path d={d} stroke="#fff" strokeWidth={w + Math.min(9, w * 0.8)} />
      <path d={d} stroke={c} strokeWidth={w} />
    </g>
  );
};
/** a small card with a few letters or a number */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 46, c = CREAM, fg = INKY, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.32, back) * (1 - pr(t, b - 0.18, b, ei)),
    w = [...children].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.96 : /[iIl.,:!' ]/.test(ch) ? 0.36 : /[A-Z0-9]/.test(ch) ? 0.75 : 0.62), 0) * s + s * 1.1;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.max(p, 0)}) rotate(${sn(t, 3.7) * 0.8})`}>
      <rect x={-w / 2} y={-s * 0.84} width={w} height={s * 1.68} rx={s * 0.42} fill={c} stroke={INKY} strokeWidth={5} />
      <Txt x={0} y={s * 0.36} s={s} c={fg}>
        {children}
      </Txt>
    </g>
  );
};
/** one square of the marble floor, dyed in the colour of whoever owns it */
export const Tile: React.FC<{x: number; y: number; w: number; h: number; who: 'his' | 'hers' | 'blue'; o?: number; glow?: number}> = ({x, y, w, h, who, o = 1, glow = 0}) =>
  o <= 0.01 ? null : (
    <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${o})`}>
      {glow > 0 && <Glow x={0} y={0} r={w * 1.7} c="#fff3a0" o={glow} />}
      <rect x={-w / 2 + 1} y={-h / 2 + 1} width={Math.max(0, w - 2)} height={Math.max(0, h - 2)} rx={Math.min(w, h) * 0.12} fill={who === 'his' ? 'url(#oWineT)' : who === 'hers' ? 'url(#oSunT)' : 'url(#oNavy)'} stroke={INKY} strokeWidth={3} />
      <path d={`M${-w * 0.36} ${-h * 0.32}H${w * 0.2}`} stroke="#fff" strokeWidth={Math.min(w, h) * 0.09} strokeLinecap="round" opacity=".55" />
    </g>
  );
/** the square corner that says: this push is at a right angle */
export const Corner: React.FC<{x: number; y: number; s?: number; a?: number; p?: number; c?: string}> = ({x, y, s = 30, a = 0, p = 1, c = BLUE}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${p})`} fill="none">
      <path d={`M${s} 0V${s}H0`} stroke="#fff" strokeWidth={s * 0.38} />
      <path d={`M${s} 0V${s}H0`} stroke={c} strokeWidth={s * 0.19} />
    </g>
  );
/** a bent arrow about a point: which way something is being turned */
export const Turn: React.FC<{x: number; y: number; r: number; a0: number; a1: number; p?: number; c?: string; w?: number}> = ({x, y, r, a0, a1, p = 1, c = WINE, w = 18}) => {
  if (p <= 0.02) return null;
  const e = mix(a0, a1, p),
    s = Math.sign(a1 - a0),
    g = (k: number) => (k * Math.PI) / 180,
    X = Math.cos(g(e)) * r,
    Y = Math.sin(g(e)) * r,
    d = `M${Math.cos(g(a0)) * r} ${Math.sin(g(a0)) * r}A${r} ${r} 0 ${Math.abs(e - a0) > 180 ? 1 : 0} ${s > 0 ? 1 : 0} ${X} ${Y}`,
    head = `M${-w * 0.3} ${-w * 1.4}L${w * 2} 0L${-w * 0.3} ${w * 1.4}Z`;
  return (
    <g transform={`translate(${x} ${y})`} fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke="#fff" strokeWidth={w + 12} />
      <g transform={`translate(${X} ${Y}) rotate(${e + s * 90})`}>
        <path d={head} fill="#fff" stroke="#fff" strokeWidth={12} />
        <path d={head} fill={c} stroke={INKY} strokeWidth={4} />
      </g>
      <path d={d} stroke={INKY} strokeWidth={w + 4} />
      <path d={d} stroke={c} strokeWidth={w - 3} />
      <path d={head} transform={`translate(${X} ${Y}) rotate(${e + s * 90})`} fill={c} />
    </g>
  );
};

/* ------------------------------------------------------------------ props */
export const Watch: React.FC<{t: number; x: number; y: number; s: number; sec: number; o?: number}> = ({t, x, y, s, sec, o = 1}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * o}) rotate(${sn(t, 1.7) * 3})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
      <rect x={-13} y={-132} width={26} height={30} rx={5} fill="url(#oBrass)" />
      <rect x={-24} y={-150} width={48} height={24} rx={8} fill="url(#oWine)" />
      <g transform="rotate(38)">
        <rect x={-9} y={-122} width={18} height={22} rx={4} fill="url(#oBrass)" />
      </g>
      <circle r={104} fill="url(#oBrass)" />
      <circle r={86} fill="#fffdf6" />
      <path d={`M0 0L0 -78A78 78 0 ${(sec % 10) / 10 > 0.5 ? 1 : 0} 1 ${Math.sin((sec / 10) * 2 * Math.PI) * 78} ${-Math.cos((sec / 10) * 2 * Math.PI) * 78}Z`} fill={SUN} stroke="none" opacity=".75" />
      {[...Array(10)].map((_, i) => (
        <rect key={i} x={-3} y={-82} width={6} height={i % 5 ? 12 : 20} fill={INKY} stroke="none" transform={`rotate(${i * 36})`} />
      ))}
      <rect x={-4.5} y={-72} width={9} height={84} rx={4} fill={WINE} strokeWidth={3} transform={`rotate(${sec * 36})`} />
      <circle r={9} fill={INKY} stroke="none" />
      <path d="M-62 -34Q-46 -64 -14 -70" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity=".8" />
    </g>
  );
/** the round bell with the number of the round */
export const Bell: React.FC<{t: number; a: number; b: number; n: number; x: number; y: number; s?: number}> = ({t, a, b, n, x, y, s = 1}) => {
  if (t < a - 0.35 || t > b) return null;
  const inn = pr(t, a - 0.35, a, back) * (1 - pr(t, b - 0.3, b, ei)),
    hit = Math.max(0, 1 - (t - a) / 1.4) * (t > a ? 1 : 0);
  return (
    <g transform={`translate(${x} ${y - (1 - inn) * 520}) scale(${s})`} strokeLinejoin="round">
      <path d="M0 -700V-120" stroke={INKY} strokeWidth={14} />
      <path d="M0 -700V-120" stroke="#e3ab3c" strokeWidth={7} />
      <g transform={`rotate(${Math.sin((t - a) * 22) * 9 * hit})`} stroke={INKY} strokeWidth={6}>
        <path d="M-118 72Q-92 40 -88 -20Q-82 -120 0 -124Q82 -120 88 -20Q92 40 118 72Z" fill="url(#oBrass)" />
        <circle cy={88} r={22} fill="url(#oBrassV)" />
        <rect x={-126} y={62} width={252} height={24} rx={12} fill="url(#oBrassV)" />
        <path d="M-58 24Q-56 -72 -14 -96" stroke="#fff8d8" strokeWidth={12} fill="none" strokeLinecap="round" />
      </g>
      <g transform={`translate(0 ${150})`}>
        <rect x={-168} y={-40} width={336} height={84} rx={24} fill="url(#oWine)" stroke={INKY} strokeWidth={6} />
        <Txt x={0} y={22} s={56} c="#fff">
          {`ROUND ${n}`}
        </Txt>
      </g>
      {hit > 0 && [1, 2].map((i) => <circle key={i} r={120 + (t - a) * 260 * i} fill="none" stroke="#fff" strokeWidth={9 * hit} opacity={hit} />)}
    </g>
  );
};
/** the motorbike, two metres long; x, y = the ground under its middle, S = pixels for one metre */
export const Bike: React.FC<{t: number; x: number; y: number; S: number; a?: number; look?: number; spin?: number; mood?: KitMood; beep?: number}> = ({t, x, y, S, a = 0, look = 0, spin = 0, mood = 'calm', beep = 0}) => {
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} -30)`}>
      <circle r={30} fill="#2f2a33" stroke={INKY} strokeWidth={3} />
      <circle r={21.5} fill="#f6f0e4" stroke={INKY} strokeWidth={2} />
      <g transform={`rotate(${spin})`}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d="M0 0V-21" stroke="#8d99a5" strokeWidth={2.6} transform={`rotate(${i * 60})`} />
        ))}
      </g>
      <circle r={7} fill="url(#oSteel)" stroke={INKY} strokeWidth={2} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${S / 100})`} strokeLinejoin="round" strokeLinecap="round" stroke={INKY} strokeWidth={3}>
      {wheel(-66)}
      {wheel(68)}
      <path d="M-66 -30L-26 -34L-10 -58" stroke={INKY} strokeWidth={9} fill="none" />
      <path d="M-66 -30L-26 -34L-10 -58" stroke="#c9d4dc" strokeWidth={4.6} fill="none" />
      <path d="M68 -30L48 -88" stroke={INKY} strokeWidth={9.6} />
      <path d="M68 -30L48 -88" stroke="#dfe8ee" strokeWidth={5} />
      <path d="M-30 -20H30L34 -46H-26Z" fill="url(#oSteel)" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M-2 ${-42 + i * 7}H28`} strokeWidth={2} />
      ))}
      <path d="M-20 -16H-78Q-88 -16 -88 -22H-16Z" fill="url(#oSteel)" />
      <path d="M-14 -60Q0 -82 30 -82Q52 -80 48 -66Q40 -50 10 -50Q-10 -50 -14 -60Z" fill="url(#oSunT)" />
      <path d="M0 -70Q12 -76 32 -75" stroke="#fff" strokeWidth={3.4} fill="none" />
      <path d="M-76 -62Q-60 -76 -40 -70Q-24 -64 -8 -66Q-12 -52 -28 -52H-66Q-76 -52 -76 -62Z" fill="url(#oWine)" />
      <path d="M-96 -44Q-92 -64 -66 -64Q-46 -62 -38 -44Q-52 -56 -66 -56Q-86 -56 -96 -44Z" fill="url(#oSunT)" />
      <path d="M40 -48Q52 -66 70 -64Q92 -62 98 -42Q86 -56 70 -56Q54 -56 40 -48Z" fill="url(#oSunT)" />
      <path d="M46 -88L34 -104L22 -106" stroke={INKY} strokeWidth={6} fill="none" />
      <path d="M36 -104L30 -118" strokeWidth={3} fill="none" />
      <ellipse cx={28} cy={-122} rx={8} ry={5} fill="#cfe9f5" />
      <g transform={`translate(64 -86) rotate(${look * 34})`}>
        {beep > 0 && <g stroke="none"><Glow x={12} y={0} r={60} c="#fff0a0" o={beep} /></g>}
        <path d="M-16 -13Q-20 0 -16 13L10 17Q16 0 10 -17Z" fill="url(#oSteel)" />
        <ellipse cx={11} rx={7} ry={17} fill={beep > 0.2 ? '#fff6b8' : '#e9f7fd'} />
        <circle cx={12.5} cy={-4 + look * 3} r={3.4} fill={INKY} stroke="none" />
        <circle cx={12.5} cy={6 + look * 2} r={mood === 'shock' ? 2.2 : 0} fill={INKY} stroke="none" />
        {mood !== 'calm' && <path d="M2 -20l12 -4" strokeWidth={3.4} />}
      </g>
    </g>
  );
};
/** a pigeon with opinions */
export const Pigeon: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; fly?: number; shock?: number; ly?: number}> = ({t, x, y, s = 1, flip, fly = 0, shock = 0, ly = 0}) => {
  const f = fly * Math.sin(t * 26);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-10 -8V4M8 -8V4M-16 6H-4M2 6H14" stroke="#d9694a" strokeWidth={5} opacity={1 - fly} />
      <path d="M-46 -30L-86 -22L-80 -36L-50 -46Z" fill="#7d8fa6" />
      <path d="M-54 -30Q-44 -6 0 -6Q40 -8 44 -50Q46 -76 34 -84Q14 -80 4 -58Q-30 -58 -54 -30Z" fill="#a9b9cc" />
      <path d="M8 -62Q24 -46 44 -56Q46 -76 34 -84Q14 -80 8 -62Z" fill="#7fb09a" />
      <g transform={`translate(${2 + sn(t, 0.9) * 2 * (1 - fly)} 0)`}>
        <circle cx={34} cy={-92} r={21} fill="#a9b9cc" />
        <path d="M52 -94L70 -88L52 -84Z" fill="#f2b04a" />
        <circle cx={40} cy={-96} r={8 + shock * 4} fill="#fff" strokeWidth={3} />
        <circle cx={42} cy={-96 + ly * 3} r={3.6} fill={INKY} stroke="none" />
      </g>
      <path d={`M2 -46Q-20 ${-54 - f * 46} -56 ${-34 - f * 62 - fly * 20}Q-34 ${-16 - f * 12} -6 -22Z`} fill="#8397b0" />
    </g>
  );
};
export const Spider: React.FC<{t: number; x: number; y: number; s?: number; hop?: number; shock?: number}> = ({t, x, y, s = 1, hop = 0, shock = 0}) => (
  <g transform={`translate(${x} ${y - hop * 46}) scale(${s})`} stroke={INKY} strokeWidth={4} strokeLinecap="round">
    {[-1, 1].map((d) =>
      [0, 1, 2, 3].map((i) => <path key={d + '' + i} d={`M${d * 16} ${-28 + i * 4}Q${d * (40 + i * 4)} ${-52 + i * 12} ${d * (46 + i * 5)} ${-4 + sn(t, 1.2, i * 0.2 + d) * 2}`} fill="none" />),
    )}
    <ellipse cy={-28} rx={27} ry={24} fill="#7a5a8c" />
    {[-1, 1].map((d) => (
      <g key={d}>
        <circle cx={d * 10} cy={-34} r={9 + shock * 3} fill="#fff" strokeWidth={3} />
        <circle cx={d * 10 + 2} cy={-33} r={3.6} fill={INKY} stroke="none" />
      </g>
    ))}
    <path d="M-6 -18Q0 -13 6 -18" fill="none" strokeWidth={3.4} />
    <g transform="translate(54 -14)">
      <path d="M-16 -14H16L11 12H-11Z" fill="#fff" />
      <path d="M16 -8Q28 -6 13 6" fill="none" />
      {[0, 1].map((i) => (
        <path key={i} d={`M${-5 + i * 9} -20q${5 * sn(t, 1.3, i * 0.4)} -9 0 -18`} stroke="#fff" fill="none" opacity=".8" />
      ))}
    </g>
  </g>
);
/** the ice cream, big, with its own thoughts */
export const Scoop: React.FC<{t: number; x: number; y: number; s: number; mood: 'sleep' | 'yawn' | 'calm'; yawn?: number}> = ({t, x, y, s, mood, yawn = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 3.2) * 2})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-66 20L0 250L66 20Z" fill="#e9ad5a" />
    <clipPath id="coneC">
      <path d="M-66 20L0 250L66 20Z" />
    </clipPath>
    <g clipPath="url(#coneC)" stroke="#b87428" strokeWidth={5}>
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${-120 + i * 34} 0L${20 + i * 34} 260M${120 - i * 34} 0L${-20 - i * 34} 260`} />
      ))}
    </g>
    <g transform={`scale(${1 + sn(t, 2.6) * 0.012} ${1 - sn(t, 2.6) * 0.016})`}>
      <path d="M-86 22Q-104 -10 -88 -46Q-66 -112 0 -112Q66 -112 88 -46Q104 -10 86 22Q76 40 62 26Q52 46 36 28Q20 48 4 30Q-12 50 -28 28Q-44 46 -58 26Q-74 40 -86 22Z" fill="url(#oScoop)" />
      <path d="M-58 -58Q-44 -88 -12 -94" stroke="#fff" strokeWidth={11} opacity=".8" fill="none" />
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * 30 - 13} -34q13 ${mood === 'calm' ? -9 : 10} 26 0`} strokeWidth={6} fill="none" />
      ))}
      {yawn > 0.05 ? <ellipse cy={-4} rx={9 + yawn * 9} ry={5 + yawn * 17} fill="#8d2c4c" /> : <path d="M-9 -8Q0 -2 9 -8" strokeWidth={5} fill="none" />}
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 54} cy={-14} rx={13} ry={8} fill="#ff6f95" opacity=".6" stroke="none" />
      ))}
    </g>
  </g>
);
/** a see-saw. x, y = its pivot, S = pixels for one metre, a = its tilt (positive: right side down). ground = y of the lawn */
export const Seesaw: React.FC<{t: number; x: number; y: number; S: number; a: number; ground: number; bubble?: boolean; children?: any}> = ({t, x, y, S, a, ground, bubble, children}) => (
  <g strokeLinejoin="round">
    <ellipse cx={x} cy={ground + 4} rx={S * 0.6} ry={S * 0.07} fill="#2f6a2a" opacity=".35" />
    {[-1.86, 1.86].map((q) => (
      <g key={q}>
        <rect x={x + q * S - S * 0.07} y={ground - S * 0.4} width={S * 0.14} height={S * 0.4} rx={8} fill="url(#oBrass)" stroke={INKY} strokeWidth={4} />
        <rect x={x + q * S - S * 0.1} y={ground - S * 0.43} width={S * 0.2} height={S * 0.09} rx={12} fill="url(#oWine)" stroke={INKY} strokeWidth={4} />
      </g>
    ))}
    <path d={`M${x - S * 0.4} ${ground}L${x - S * 0.07} ${y}H${x + S * 0.07}L${x + S * 0.4} ${ground}H${x + S * 0.27}L${x} ${y + S * 0.3}L${x - S * 0.27} ${ground}Z`} fill="url(#oWine)" stroke={INKY} strokeWidth={5} />
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <rect x={-2.16 * S} y={-S * 0.045} width={4.32 * S} height={S * 0.09} rx={8} fill="url(#oOakV)" stroke={INKY} strokeWidth={5} />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${(-1.9 + i * 0.44) * S} ${-S * 0.01}h${S * (0.2 + 0.1 * rnd(i))}`} stroke="#8a5220" strokeWidth={2.4} opacity=".6" />
      ))}
      {[-1, 1].map((d) => (
        <rect key={d} x={d * 2 * S - S * 0.18} y={-S * 0.085} width={S * 0.36} height={S * 0.05} rx={7} fill={d < 0 ? WINE : SUN} stroke={INKY} strokeWidth={4} opacity={1} />
      ))}
      {bubble && (
        <g transform={`translate(${S * 0.6} ${S * 0.03})`}>
          <rect x={-S * 0.2} y={-S * 0.2} width={S * 0.4} height={S * 0.14} rx={S * 0.05} fill="url(#oBrassV)" stroke={INKY} strokeWidth={4} />
          <rect x={-S * 0.14} y={-S * 0.172} width={S * 0.28} height={S * 0.084} rx={S * 0.04} fill="#bff0a8" stroke={INKY} strokeWidth={3} />
          <path d={`M${-S * 0.045} ${-S * 0.17}v${S * 0.08}M${S * 0.045} ${-S * 0.17}v${S * 0.08}`} stroke={INKY} strokeWidth={2.6} />
          <ellipse cx={cl(-a / 8, -1, 1) * S * 0.1} cy={-S * 0.132} rx={S * 0.032} ry={S * 0.027} fill="#fff" stroke={INKY} strokeWidth={2.6} />
        </g>
      )}
      {children}
    </g>
    <circle cx={x} cy={y} r={S * 0.06} fill="url(#oBrassV)" stroke={INKY} strokeWidth={5} />
    <circle cx={x} cy={y} r={S * 0.02} fill={INKY} />
  </g>
);
/** the swivel chair: x, y = the seat, floor = y of the floor, th = how far it has turned */
export const Chair: React.FC<{x: number; y: number; floor: number; S: number; th: number; part: 'back' | 'front'}> = ({x, y, floor, S, th, part}) => {
  const c = Math.cos((th * Math.PI) / 180),
    bx = Math.sin((th * Math.PI) / 180) * S * 0.2; // the backrest is always behind him
  if (part === 'back')
    return (
      <g stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx={x} cy={floor + 6} rx={S * 0.46} ry={S * 0.07} fill="#6a3f18" opacity=".3" stroke="none" />
        {[0, 72, 144, 216, 288].map((q) => {
          const g = ((q + 18) * Math.PI) / 180,
            X = x + Math.cos(g) * S * 0.38,
            Y = floor - S * 0.05 + Math.sin(g) * S * 0.07;
          return (
            <g key={q}>
              <path d={`M${x} ${floor - S * 0.16}L${X} ${Y - S * 0.03}`} strokeWidth={S * 0.06} />
              <path d={`M${x} ${floor - S * 0.16}L${X} ${Y - S * 0.03}`} stroke="#d9a63c" strokeWidth={S * 0.036} />
              <circle cx={X} cy={Y + S * 0.012} r={S * 0.034} fill="#3a3038" strokeWidth={3.4} />
            </g>
          );
        })}
        <rect x={x - S * 0.04} y={y + S * 0.05} width={S * 0.08} height={floor - y - S * 0.18} fill="url(#oBrass)" />
        {c > -0.5 && <rect x={x + bx - S * 0.22 * Math.max(0.3, c)} y={y - S * 0.5} width={S * 0.44 * Math.max(0.3, c)} height={S * 0.5} rx={S * 0.08} fill="url(#oSunT)" />}
        <ellipse cx={x} cy={y + S * 0.05} rx={S * 0.29} ry={S * 0.055} fill="#d98f0c" />
        <ellipse cx={x} cy={y + S * 0.015} rx={S * 0.29} ry={S * 0.055} fill="url(#oSunT)" />
      </g>
    );
  return c <= -0.5 ? (
    <g stroke={INKY} strokeWidth={5} strokeLinejoin="round">
      <rect x={x + bx - S * 0.22 * Math.max(0.3, -c)} y={y - S * 0.56} width={S * 0.44 * Math.max(0.3, -c)} height={S * 0.5} rx={S * 0.08} fill="url(#oSunT)" />
      <path d={`M${x + bx - S * 0.14 * Math.max(0.3, -c)} ${y - S * 0.46}h${S * 0.2 * Math.max(0.3, -c)}`} stroke="#fff" strokeWidth={7} opacity=".6" strokeLinecap="round" />
    </g>
  ) : null;
};
/** him on the chair from above: r = how far out the books are, in metres; th = how far he has turned */
export const TopChair: React.FC<{t: number; x: number; y: number; S: number; r: number; th: number; trail?: number}> = ({t, x, y, S, r, th, trail = 0}) => {
  const k = S / 100,
    R = r * 100;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(10 14)" opacity=".2">
        <circle r={0.3 * S} fill="#5a3510" />
      </g>
      {trail > 0 &&
        [0, 180].map((q) => {
          const g = (a: number) => ((a + th + q) * Math.PI) / 180,
            e = g(-trail);
          return <path key={q} d={`M${Math.cos(g(0)) * r * S} ${Math.sin(g(0)) * r * S}A${r * S} ${r * S} 0 ${trail > 180 ? 1 : 0} 0 ${Math.cos(e) * r * S} ${Math.sin(e) * r * S}`} fill="none" stroke="#fff" strokeWidth={0.13 * S} opacity=".5" />;
        })}
      <g transform={`rotate(${th}) scale(${k})`} stroke={INKY} strokeWidth={5 / k ** 0.5 / 2.4}>
        <circle r={29} fill="url(#oSunT)" />
        <rect x={-23} y={-36} width={46} height={11} rx={5} fill="#ffcf4a" />
        {/* knees and shoes: he looks down the picture when th = 0 */}
        {[-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${d * 9} 6L${d * 12} 34`} strokeWidth={17} />
            <path d={`M${d * 9} 6L${d * 12} 34`} stroke="#8b1230" strokeWidth={13} />
            <ellipse cx={d * 12} cy={43} rx={5.6} ry={9} fill="#5a3320" />
          </g>
        ))}
        {[-1, 1].map((d) => {
          const hx = d * R,
            hy = mix(16, 2, cl((R - 20) / 65)),
            ex = d * mix(38, 52, cl((R - 20) / 65)),
            ey = mix(14, 6, cl((R - 20) / 65));
          return (
            <g key={d}>
              <path d={`M${d * 24} -2Q${ex} ${ey} ${hx} ${hy}`} strokeWidth={17} fill="none" />
              <path d={`M${d * 24} -2Q${ex} ${ey} ${hx} ${hy}`} stroke="#b82448" strokeWidth={13} fill="none" />
              <ellipse cx={hx} cy={hy} rx={5.6} ry={5} fill="#d98f5c" />
            </g>
          );
        })}
        <path d="M-31 -8Q-22 -18 0 -17Q22 -18 31 -8Q34 8 20 12Q0 18 -20 12Q-34 8 -31 -8Z" fill="url(#oWine)" />
        <path d="M-8 8L0 17L8 8Q0 4 -8 8Z" fill="#fff7e4" />
        {[-1, 1].map((d) => {
          const hy = mix(16, 2, cl((R - 20) / 65));
          return (
            <g key={d} transform={`translate(${d * R} ${hy})`}>
              <rect x={-9} y={-12} width={18} height={24} rx={2} fill="url(#oNavy)" />
              <path d={`M${d * 6} -11V11`} stroke="#e8c265" strokeWidth={2} />
            </g>
          );
        })}
        <ellipse cy={11.6} rx={3} ry={3} fill="#d98f5c" />
        <ellipse rx={11.6} ry={12} fill="#241b1c" />
        <path d="M-5 -6Q-8 0 -4 7M0 -8V7M5 -6Q8 0 4 7" stroke="#6b5a58" strokeWidth={1.4} fill="none" />
        <path d="M-10 9.6Q-4 13 0 12Q4 13 10 9.6" stroke="#1b1314" strokeWidth={2.6} fill="none" />
        <circle r={2.4} fill="#ffe07a" />
      </g>
    </g>
  );
};
/** the library floor from above: parquet and a round rug */
export const Parquet: React.FC<{x?: number; y?: number; z?: number}> = ({x = 960, y = 540, z = 1}) => (
  <g>
    <rect width={1920} height={1080} fill="#eec283" />
    <defs>
      <pattern id="herr" width={120} height={120} patternUnits="userSpaceOnUse" patternTransform={`translate(${x} ${y}) scale(${z}) rotate(45)`}>
        <rect width={120} height={120} fill="#f0c78b" />
        {[0, 1, 2].map((i) => (
          <g key={i} stroke="#c48d4a" strokeWidth={2}>
            <rect x={0} y={i * 20} width={60} height={20} fill={['#f3cd94', '#ecc083', '#f6d49f'][i]} />
            <rect x={60 + i * 20} y={0} width={20} height={60} fill={['#e9bb7b', '#f2cb91', '#eec386'][i]} />
            <rect x={60} y={60 + i * 20} width={60} height={20} fill={['#f3cd94', '#f6d49f', '#ecc083'][i]} />
            <rect x={i * 20} y={60} width={20} height={60} fill={['#f2cb91', '#e9bb7b', '#eec386'][i]} />
          </g>
        ))}
      </pattern>
    </defs>
    <rect width={1920} height={1080} fill="url(#herr)" />
    <polygon points="0,0 700,0 220,1080 0,1080" fill="#fff6d8" opacity=".32" />
    <polygon points="980,0 1330,0 850,1080 500,1080" fill="#fff6d8" opacity=".3" />
    <g transform={`translate(${x} ${y}) scale(${z})`}>
      <circle r={470} cx={8} cy={12} fill="#7a4a1c" opacity=".22" />
      <circle r={470} fill="#fff1d6" stroke={INKY} strokeWidth={5} />
      <circle r={440} fill="#f6dfb4" stroke="#c9374f" strokeWidth={16} />
      <circle r={300} fill="#fff1d6" stroke="#e9ab2e" strokeWidth={9} />
      {[...Array(24)].map((_, i) => (
        <path key={i} d="M0 -404L16 -370L0 -336L-16 -370Z" fill={i % 2 ? '#c9374f' : '#2f6d9c'} transform={`rotate(${i * 15})`} />
      ))}
    </g>
  </g>
);
/** a spanner standing on its nut: x, y = the nut, l = its length, a = how far it has turned */
export const Spanner: React.FC<{x: number; y: number; l: number; a: number; r?: number}> = ({x, y, l, a, r = 34}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d={`M${-r * 0.42} ${-r}L${-r * 0.36} ${-l + 20}Q0 ${-l - 12} ${r * 0.36} ${-l + 20}L${r * 0.42} ${-r}Z`} fill="url(#oSteel)" />
    <path d={`M0 ${-r * 1.9}V${-l + 44}`} stroke="#8396a3" strokeWidth={7} strokeLinecap="round" />
    <path d={`M${-r * 0.6} ${-r * 1.6}Q${-r * 1.8} ${-r} ${-r * 1.66} ${r * 0.5}L${-r * 0.92} ${r * 0.62}V${-r * 0.5}L0 ${-r * 1.02}L${r * 0.92} ${-r * 0.5}V${r * 0.62}L${r * 1.66} ${r * 0.5}Q${r * 1.8} ${-r} ${r * 0.6} ${-r * 1.6}Z`} fill="url(#oSteel)" />
  </g>
);
export const Nut: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
    <polygon points={[...Array(6)].map((_, i) => `${Math.cos(((i * 60 + 30) * Math.PI) / 180) * r},${Math.sin(((i * 60 + 30) * Math.PI) / 180) * r}`).join(' ')} fill="url(#oBrassV)" />
    <circle r={r * 0.46} fill="#7b8d98" />
    <path d={`M0 0V${-r * 0.4}`} strokeWidth={5} />
  </g>
);
/** a luggage trolley that goes where it likes */
export const Trolley: React.FC<{t: number; x: number; y: number; S: number}> = ({t, x, y, S}) => (
  <g transform={`translate(${x} ${y}) scale(${S / 100})`} stroke={INKY} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={62} ry={6} fill="#5a3a20" opacity=".25" stroke="none" />
    <path d="M-52 -14V-150Q-52 -176 0 -176Q52 -176 52 -150V-14" fill="none" strokeWidth={8} />
    <path d="M-52 -14V-150Q-52 -176 0 -176Q52 -176 52 -150V-14" fill="none" stroke="#e8b64a" strokeWidth={4.4} />
    <g transform={`rotate(${sn(t, 0.5) * 1.5})`}>
      <rect x={-44} y={-60} width={62} height={44} rx={5} fill="url(#oWine)" />
      <path d="M-30 -60V-16M4 -60V-16" stroke="#f0d08a" strokeWidth={4} />
      <rect x={-34} y={-94} width={70} height={34} rx={5} fill="url(#oNavy)" />
      <rect x={-22} y={-116} width={44} height={22} rx={5} fill="url(#oSunT)" />
      <circle cx={32} cy={-30} r={14} fill="#fff1cf" />
    </g>
    <rect x={-60} y={-18} width={120} height={9} rx={3} fill="url(#oBrassV)" />
    {[-44, 44].map((q) => (
      <circle key={q} cx={q} cy={-4} r={7} fill="#3a3038" />
    ))}
  </g>
);
/** the sofa he falls on */
export const Sofa: React.FC<{x: number; y: number; S: number}> = ({x, y, S}) => (
  <g transform={`translate(${x} ${y}) scale(${S / 100})`} stroke={INKY} strokeWidth={2.4} strokeLinejoin="round">
    <ellipse cy={2} rx={128} ry={9} fill="#6a3f18" opacity=".3" stroke="none" />
    {[-104, 104].map((q) => (
      <path key={q} d={`M${q - 5} -16L${q - 3} 0H${q + 3}L${q + 5} -16Z`} fill="url(#oBrass)" />
    ))}
    <path d="M-118 -40Q-128 -92 -98 -96H70Q104 -92 112 -40Z" fill="#f3a512" />
    <path d="M-60 -92V-44M-8 -94V-44M44 -92V-44" stroke="#c77f08" strokeWidth={2.4} />
    <rect x={-122} y={-46} width={244} height={32} rx={12} fill="url(#oSunT)" />
    <path d="M-122 -20Q-140 -26 -138 -50Q-134 -70 -116 -68Q-100 -66 -102 -46V-16Z" fill="#ffc63a" />
    <path d="M122 -20Q140 -26 138 -50Q134 -70 116 -68Q100 -66 102 -46V-16Z" fill="#ffc63a" />
  </g>
);
/** stars that go round a dizzy head */
export const Dizzy: React.FC<{t: number; x: number; y: number; r: number}> = ({t, x, y, r}) => (
  <g>
    {[...Array(5)].map((_, i) => {
      const g = t * 4 + (i / 5) * Math.PI * 2,
        f = 1 + 0.35 * Math.sin(g);
      return <path key={i} transform={`translate(${x + Math.cos(g) * r} ${y + Math.sin(g) * r * 0.3}) scale(${f * r * 0.16}) rotate(${t * 90})`} d="M0-1L.3-.3 1 0 .3 .3 0 1-.3 .3-1 0-.3-.3Z" fill={SUN} stroke={INKY} strokeWidth={0.18} />;
    })}
  </g>
);
/** big soft leaves close to the eye */
export const Leaves: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean}> = ({t, x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${sn(t, 5.3) * 2})`} opacity=".96">
    {[-64, -38, -14, 10, 32].map((a, i) => (
      <g key={i} transform={`rotate(${a + sn(t, 4, i * 0.2) * 2})`}>
        <path d="M0 0Q-46 -190 0 -430Q46 -190 0 0Z" fill={i % 2 ? '#4f9a4a' : '#66b257'} />
        <path d="M0 0V-400" stroke="#8fd077" strokeWidth={5} fill="none" />
      </g>
    ))}
  </g>
);
/** a hand as big as a house, palm to the right */
export const BigHand: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-900 -86H-190V96H-900Z" fill="url(#oWine)" />
    <path d="M-196 -92H-140V100H-196Z" fill="#fff7e4" />
    <path d="M-142 -66Q-90 -78 -66 -132Q-40 -226 -22 -232Q-2 -232 0 -206V60Q-20 96 -70 92Q-110 90 -142 74Z" fill="#dd9763" />
    <path d="M-22 -232Q-2 -232 0 -206V-60" stroke="#c07a48" strokeWidth={5} fill="none" />
    <path d="M-60 -20Q-96 -62 -84 -106Q-70 -124 -58 -98Q-54 -66 -26 -44" fill="#e8a673" />
    <path d="M-26 -170Q-14 -168 -4 -172M-30 -112Q-16 -108 -4 -112" stroke="#b8703f" strokeWidth={5} fill="none" />
  </g>
);
/** a hanging brass lamp in front of the picture; w = how wildly it swings */
export const HangLamp: React.FC<{t: number; x: number; y: number; s?: number; w: number; seed?: number}> = ({t, x, y, s = 1, w, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 1.05, seed) * (1.4 + 17 * w)})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 -60V170" strokeWidth={11} />
    <path d="M0 -60V170" stroke="#e3ab3c" strokeWidth={5} />
    <g stroke="none"><Glow x={0} y={230} r={170} c="#fff1a8" o={0.55} /></g>
    <path d="M-34 180H34L52 270H-52Z" fill="#fff6cf" />
    <path d="M-40 182Q0 150 40 182Z" fill="url(#oBrass)" />
    <rect x={-56} y={266} width={112} height={14} rx={6} fill="url(#oBrass)" />
    <path d="M0 184V268M-18 184L-26 268M18 184L26 268" strokeWidth={3.4} />
    <circle cy={290} r={9} fill="url(#oBrassV)" />
  </g>
);

/* ------------------------------------------------------------------ cameras and sets */
/** keeps the camera inside the painting */
export const safe = (v: View): View => {
  const z = Math.max(1.025, v.z),
    X = Math.max(0, 1046 - 960 / z),
    Y = Math.max(0, 583 - 540 / z);
  return {...v, z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y)};
};
export const cam = (t: number, stops: [number, number, number, number][], drift = 1) => safe(fly(t, stops, drift));
export const shake = (v: View, t: number, a: number, size?: number, d?: number) => safe(knock(v, t, a, size, d));
/** a painting with everything in it at the same depth, so that feet stay on its floor */
export const World: React.FC<{id: string; v: View; children?: any}> = ({id, v, children}) => (
  <Layer v={v}>
    <Pic id={id} x={-96} y={-54} w={2112} />
    {children}
  </Layer>
);
/** several shots in one scene: [when it starts, the picture, how it comes in, from where] */
export type Shot = [number, () => any, ('cut' | 'iris' | 'dis' | 'slide' | 'up')?, number?, number?, string?];
export const Shots: React.FC<{t: number; id: string; s: Shot[]}> = ({t, id, s}) => {
  let i = 0;
  s.forEach((q, k) => {
    if (t >= q[0]) i = k;
  });
  const [a, draw, kind = 'cut', x = 960, y = 540, c = '#ffd45c'] = s[i],
    d = {cut: 0, iris: 0.55, dis: 0.35, slide: 0.42, up: 0.5}[kind],
    p = d && i ? cl((t - a) / d) : 1,
    q = eio(p);
  return (
    <g>
      {p < 1 && <g key={i - 1} transform={kind === 'slide' ? `translate(${-1920 * q} 0)` : kind === 'up' ? `translate(0 ${1080 * q})` : undefined}>{s[i - 1][1]()}</g>}
      {kind === 'iris' && p < 1 && (
        <clipPath id={'ir' + id}>
          <circle cx={x} cy={y} r={q * 2100} />
        </clipPath>
      )}
      <g key={i} clipPath={kind === 'iris' && p < 1 ? `url(#ir${id})` : undefined} opacity={kind === 'dis' ? q : 1} transform={p < 1 && kind === 'slide' ? `translate(${1920 * (1 - q)} 0)` : p < 1 && kind === 'up' ? `translate(0 ${-1080 * (1 - q)})` : undefined}>
        {draw()}
      </g>
      {kind === 'iris' && p < 1 && <circle cx={x} cy={y} r={q * 2100} fill="none" stroke={c} strokeWidth={36 * (1 - p) + 8} />}
    </g>
  );
};
/** how far the door has turned, dt seconds after the push */
export const swing = (dt: number, max = 86) => (dt <= 0 ? 0 : Math.min(1.5 * dt * dt, max));
/** him, both palms flat on his face of the oak door. u: the near palm; the far one is 0.1 m closer to the pins, so 0.12 puts the middle of his push about 5 cm away. on: pixels to the right, so that the far palm lies on the wood too and never in the gap */
export const Him: React.FC<{t: number; phi?: number; u?: number; mood?: Mood; mu?: number; j?: number; lx?: number; ly?: number; on?: number}> = ({t, phi = 0, u = 0.12, mood = 'strain', mu, j = 1, lx, ly, on = 36}) => {
  const [x, y] = onLeaf(LOBBY, phi, u, 1.34, 0.03),
    f = Math.sin((phi * Math.PI) / 180);
  return <Actor t={t} id="shove" at={PALM} x={x + on - Math.abs(sn(t, 0.17)) * 2.2 * j} y={y - f * 26} m={scaleAt(LOBBY, u - 0.35 * f)} sx={1 - 0.24 * f} mood={mood} mu={mu} lx={lx} ly={ly} sh={1} />;
};
/** her, one fingertip on the other face */
export const Her: React.FC<{t: number; phi?: number; mood?: Mood; ly?: number; lx?: number; dx?: number}> = ({t, phi = 0, mood = 'calm', ly, lx, dx = 0}) => {
  const [x, y] = onLeaf(LOBBY, phi, 0.8, 1.083, -0.03);
  return <Actor t={t} id="poke" at={TIP} x={x + dx} y={y} m={scaleAt(LOBBY, 0.8 * Math.cos((phi * Math.PI) / 180))} mood={mood} ly={ly} lx={lx} sh={1} />;
};
/** the lobby with the oak door in it; whoever is behind the leaf is drawn first */
export const Lobby: React.FC<{t: number; v: View; phi?: number; him?: any; her?: any; children?: any; leaf?: any; face?: any; under?: any}> = ({t, v, phi = 0, him, her, children, leaf, face, under}) => (
  <World id="lobby" v={v}>
    {[[255, 200], [1655, 200]].map(([x, y]) => (
      <g key={x}>
        <Glow x={x} y={y} r={230 + sn(t, 2.3, x) * 12} c="#fff0b8" o={0.4} />
        {[0, 1, 2].map((i) => (
          <path key={i} transform={`translate(${x + (rnd(i + x) - 0.5) * 170} ${y + (rnd(i * 3 + x) - 0.5) * 120}) scale(${13 * Math.max(0, sn(t, 1.9, i * 0.33))})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fff" />
        ))}
      </g>
    ))}
    {under}
    <ScreenWall g={LOBBY} />
    {phi < 36.9 ? her : him}
    {leaf || <Leaf g={LOBBY} phi={phi} face={face} />}
    {phi < 36.9 ? him : her}
    {children}
  </World>
);
/** the lobby floor from above. The pin is the centre of the brass ring; 340 pixels are one metre, so 17 are five centimetres */
export const PIN: P = [960, 545],
  PM = 340,
  TL = 17;
export const Plan: React.FC<{t: number; v: View; phi?: number; him?: any; her?: any; children?: any; under?: any}> = ({t, v, phi = 0, him, her, children, under}) => (
  <World id="above" v={v}>
    {under}
    <TopDoor H={PIN} S={PM} phi={phi} />
    <g transform={`translate(${PIN[0]} ${PIN[1]}) rotate(${phi})`}>
      {her === undefined ? <TopGirl x={0.028 * PM} y={0.8 * PM} a={180} S={PM} t={t} /> : her}
      {him === undefined ? <TopMan x={-0.028 * PM} y={0.07 * PM} a={0} S={PM} t={t} lean={1} /> : him}
    </g>
    {children}
  </World>
);
/** inside the hinge: the pin is a column, the door is as big as a ship */
export const SHIP: Geo = {hx: 958, gy: 985, S: 200, ex: 958, hy: 470, D: 8};
export const Column: React.FC = () => (
  <g>
    <clipPath id="colC">
      <path d="M854 -60H1063V1000H1085V1090H830V1000H854Z" />
    </clipPath>
    <g clipPath="url(#colC)">
      <Pic id="brass" x={-96} y={-54} w={2112} />
    </g>
  </g>
);
export const Collar: React.FC<{y: number; s?: number}> = ({y, s = 1}) => (
  <g stroke={INKY} strokeWidth={4} strokeLinejoin="round">
    <path d={`M${958 - 126 * s} ${y}Q958 ${y + 30} ${958 + 126 * s} ${y}V${y + 62}Q958 ${y + 92} ${958 - 126 * s} ${y + 62}Z`} fill="url(#oBrass)" />
    <path d={`M${958 - 126 * s} ${y}Q958 ${y + 30} ${958 + 126 * s} ${y}Q958 ${y - 22} ${958 - 126 * s} ${y}Z`} fill="#ffe9a0" />
  </g>
);
export const Brass: React.FC<{t: number; v: View; phi?: number; leaf?: boolean; face?: any; behind?: any; mid?: any; children?: any}> = ({t, v, phi = 0, leaf, face, behind, mid, children}) => (
  <World id="brass" v={v}>
    {behind}
    {leaf && <Leaf g={SHIP} phi={phi} w={3.3} h={4.1} face={face} />}
    {mid}
    <Column />
    {leaf && [150, 480, 810].map((y) => <Collar key={y} y={y} />)}
    <path d={`M${890 + sn(t, 6) * 14} 0V980`} stroke="#fff" strokeWidth={12} opacity={0.35} />
    {children}
  </World>
);
/** the glass front door seen straight on. x, y: the middle of its foot. mirror: seen from the street */
export const GlassFront: React.FC<{x: number; y: number; S: number; open?: number; mirror?: boolean; ting?: number}> = ({x, y, S, open = 0, mirror, ting = 0}) => {
  const w = 1.15 * S,
    h = 2.55 * S,
    k = Math.max(0.08, Math.cos((open * Math.PI) / 180)),
    grow = 1 + 0.22 * Math.sin((open * Math.PI) / 180) * (mirror ? -0.8 : 1),
    pane = (x0: number, ww: number) => (
      <g>
        <rect x={x0} y={-h} width={ww} height={h} fill="#d8f2fb" opacity={0.3} />
        <path d={`M${x0 + ww * 0.2} ${-h * 0.2}L${x0 + ww * 0.62} ${-h * 0.95}H${x0 + ww * 0.8}L${x0 + ww * 0.38} ${-h * 0.2}Z`} fill="#fff" opacity={0.34} />
        <rect x={x0} y={-h} width={ww} height={h} fill="none" stroke={INKY} strokeWidth={24} />
        <rect x={x0} y={-h} width={ww} height={h} fill="none" stroke="#95582e" strokeWidth={16} />
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) scale(${mirror ? -1 : 1} 1)`}>
      {pane(-w * 1.42, w * 0.86)}
      {pane(w * 0.56, w * 0.86)}
      <g transform={`translate(${-w / 2} 0) scale(${k} ${grow})`}>
        {pane(0, w)}
        <rect x={0} y={-h * 0.13} width={w} height={h * 0.13} fill="url(#oWood)" stroke={INKY} strokeWidth={4} />
        <rect x={w * 0.86} y={-1.62 * S} width={w * 0.045} height={0.8 * S} rx={8} fill="url(#oBrass)" stroke={INKY} strokeWidth={4} />
        <g transform={`translate(${w * 0.6} ${-1.36 * S}) scale(${1 + 0.12 * ting})`}>
          <rect x={-0.17 * S} y={-0.085 * S} width={0.34 * S} height={0.17 * S} rx={6} fill={CREAM} stroke={INKY} strokeWidth={3.6} />
          <Txt x={0} y={0.039 * S} s={0.108 * S} c="#8b1230">
            PULL
          </Txt>
        </g>
        {[0.2, 0.85].map((q) => (
          <rect key={q} x={-9} y={-h * q - 26} width={18} height={52} rx={5} fill="url(#oBrass)" stroke={INKY} strokeWidth={3.4} />
        ))}
      </g>
    </g>
  );
};
/** the front hall seen from inside: the glass door stands in the opening of the painting, with a window above it */
export const FS = 240;
export const Front: React.FC<{t: number; v: View; open?: number; ting?: number; children?: any}> = ({t, v, open = 0, ting = 0, children}) => (
  <World id="porch" v={v}>
    {[0, 1, 2, 3, 4].map((i) => {
      const p = (t * 0.8 + i / 5) % 1;
      return <circle key={i} cx={960 + (i - 2) * 16 * (0.4 + p)} cy={478 - 34 * Math.sin(p * Math.PI) + p * 60} r={4} fill="#fff" opacity={0.9 * (1 - p)} />;
    })}
    {open > 5 && <path d="M822 972H1098L1330 1140H640Z" fill="#fff3b8" opacity={0.5 * Math.min(1, open / 60)} />}
    <rect x={568} y={112} width={784} height={242} fill="#d8f2fb" opacity={0.3} />
    <path d="M568 112H1352V354H568ZM829 112V354M1091 112V354" fill="none" stroke={INKY} strokeWidth={24} />
    <path d="M568 112H1352V354H568ZM829 112V354M1091 112V354" fill="none" stroke="#95582e" strokeWidth={16} />
    <GlassFront x={960} y={966} S={FS} open={open} ting={ting} />
    {children}
  </World>
);
/** the same door from the side, shut: they are on the left, inside, and the garden is on the right */
export const PORCH: Geo = {hx: 600, gy: 985, S: 283, ex: -640, hy: 575, D: 6};
/* ------------------------------------------------------------------ the garden */
/** the pivot is 0.9 m above the lawn, each side is 2 m long and 250 pixels are one metre. At 11.8 degrees one end is 0.5 m up and the other 1.3 m */
export const GY = 1002,
  GM = 250,
  PIV: P = [960, GY - 0.9 * GM],
  TIP_A = 11.8;
/** a seat d metres from the pivot (left is negative) on a plank turned by a degrees */
export const seat = (d: number, a: number, up = 0.05): P => {
  const g = (a * Math.PI) / 180;
  return [PIV[0] + (d * Math.cos(g) + up * Math.sin(g)) * GM, PIV[1] + (d * Math.sin(g) - up * Math.cos(g)) * GM];
};
export const Garden: React.FC<{t: number; v: View; a: number; him?: number | null; her?: number | null; hm?: Mood; gm?: Mood; hly?: number; hlx?: number; gly?: number; glx?: number; mu?: number; drop?: number; behind?: any; under?: any; children?: any; blur?: boolean; bubble?: boolean}> = ({t, v, a, him = null, her = null, hm = 'calm', gm = 'calm', hly, hlx, gly, glx, mu, drop = 0, behind, under, children, blur, bubble}) => {
  const h = him === null ? null : seat(-him, a),
    g = her === null ? null : seat(her, a);
  return (
    <World id={blur ? 'garden_blur' : 'garden'} v={v}>
      {under}
      <g transform={`translate(0 ${drop})`}>
        <Seesaw t={t} x={PIV[0]} y={PIV[1]} S={GM} a={a} ground={GY} bubble={bubble}>
          {behind}
        </Seesaw>
      </g>
      {h && <Actor t={t} id="astride" x={h[0]} y={h[1]} m={GM} a={a * 0.5} mood={hm} ly={hly} lx={hlx} mu={mu} />}
      {g && <Actor t={t} id="perch" x={g[0]} y={g[1]} m={GM} a={a * 0.5} mood={gm} ly={gly} lx={glx} />}
      {children}
    </World>
  );
};
/** an iron weight */
export const Iron: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-26 -104Q-34 -150 0 -150Q34 -150 26 -104H12Q18 -134 0 -134Q-18 -134 -12 -104Z" fill="url(#oSteel)" />
    <path d="M-56 -104H56L84 0H-84Z" fill="url(#oNavy)" />
    <path d="M-46 -94H20" stroke="#fff" strokeWidth={6} opacity=".5" strokeLinecap="round" />
    <Txt x={0} y={-24} s={60} c="#fff">
      kg
    </Txt>
  </g>
);
/** a brass tea urn that makes its own clouds */
export const Urn: React.FC<{t: number; x: number; y: number; s: number; high: number}> = ({t, x, y, s, high}) => (
  <g>
    {[...Array(12)].map((_, i) => {
      const p = (t * 0.13 + i / 12) % 1;
      return <circle key={i} cx={x + sn(t, 5, i * 0.21) * 34 * p + p * p * -90} cy={y - 230 * s - p * high} r={(14 + 58 * p) * (0.85 + 0.3 * rnd(i))} fill="#fff" opacity={0.92 * Math.sin(Math.PI * Math.min(1, p * 1.06)) ** 0.6} />;
    })}
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
      <path d="M-120 -82H120V-64H-120Z" fill="url(#oOakV)" />
      <path d="M-100 -64L-108 0M100 -64L108 0" strokeWidth={15} />
      <path d="M-100 -64L-108 0M100 -64L108 0" strokeWidth={8} stroke="#b77433" />
      <path d="M-46 -84Q-70 -150 -40 -206H40Q70 -150 46 -84Z" fill="url(#oBrass)" />
      <ellipse cy={-206} rx={40} ry={9} fill="#7a4a1c" />
      <path d="M52 -128H78V-116" fill="none" strokeWidth={9} />
      <path d="M-62 -178Q-92 -150 -60 -124" fill="none" strokeWidth={8} />
      <path d="M-26 -190Q-38 -150 -28 -108" stroke="#fff8d8" strokeWidth={9} fill="none" strokeLinecap="round" />
      {[-92, 88].map((q) => (
        <path key={q} d={`M${q - 14} -108H${q + 14}L${q + 9} -84H${q - 9}Z`} fill="#fff" strokeWidth={3.5} />
      ))}
    </g>
  </g>
);
/* ------------------------------------------------------------------ the chair */
/** the seat of the chair in the library, and how many pixels are one metre there */
export const SEAT: P = [860, 762],
  CM = 330;
/** one of the two blue books */
export const Book: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-70 -20L10 -44L74 -18L-8 12Z" fill="#4d86ad" />
    <path d="M-70 -20L-8 12V44L-70 10Z" fill="#274f72" />
    <path d="M-8 12L74 -18V12L-8 44Z" fill="#fff1d0" />
    <path d="M0 24L70 -2" stroke="#c9a566" strokeWidth={3} />
  </g>
);
/** him on the turning chair, from the side. th in degrees: 0 looks at us. out: arms out */
export const Spinner: React.FC<{t: number; th: number; out: boolean; mood?: Mood; mu?: number; trail?: number; ly?: number}> = ({t, th, out, mood = 'calm', mu, trail = 0, ly}) => {
  const c = Math.cos((th * Math.PI) / 180),
    k = 0.45 + 0.55 * Math.abs(c),
    side = Math.abs(c) < 0.5,
    right = Math.sin((th * Math.PI) / 180) < 0 ? 1 : -1,
    R = (out ? 0.84 : 0.3) * CM,
    y = SEAT[1] - 0.57 * CM,
    [x] = SEAT;
  const ring = (front: boolean) =>
    trail > 0 &&
    [0, 1, 2].map((i) => (
      <path key={i} d={`M${x - R - i * 9} ${y + i * 16}A${R + i * 9} ${(R + i * 9) * 0.2} 0 0 ${front ? 0 : 1} ${x + R + i * 9} ${y + i * 16}`} stroke={['#fff', '#8fc3ea', '#fff'][i]} strokeWidth={[9, 12, 6][i]} fill="none" opacity={trail * 0.75} strokeLinecap="round" />
    ));
  return (
    <g>
      {ring(false)}
      <Chair x={x} y={SEAT[1]} floor={1010} S={CM} th={th} part="back" />
      <clipPath id="tuck">
        <path d="M380 -20H840V290L825 300L778 480L775 560L840 700V1200H380V700L445 560L442 480L395 300L380 290Z" />
      </clipPath>
      {side ? (
        <g>
          <Actor t={t} id="astride" x={x} y={SEAT[1]} m={CM} sx={right} mood={mood} mu={mu} ly={ly} />
          <Book x={x + right * (out ? 6 : 62)} y={SEAT[1] - (out ? 0.56 : 0.44) * CM} s={out ? 1.25 : 0.95} a={out ? 0 : right * -70} />
        </g>
      ) : c >= 0 ? (
        <Actor t={t} id={out ? 'booksout' : 'booksin'} x={x} y={SEAT[1]} m={CM} sx={k} mood={mood} mu={mu} ly={ly} />
      ) : (
        <Actor t={t} id="booksback" x={x} y={SEAT[1] + 8} m={CM} sx={k} clip={out ? undefined : 'url(#tuck)'} />
      )}
      <Chair x={x} y={SEAT[1]} floor={1010} S={CM} th={th} part="front" />
      {ring(true)}
    </g>
  );
};
/** an angle that grows at a changing speed: [time, degrees a second] */
export const spun = (t: number, k: [number, number][]) => {
  if (t <= k[0][0]) return (t - k[0][0]) * k[0][1];
  let s = 0;
  for (let i = 1; i < k.length; i++) {
    const [a, u] = k[i - 1],
      [b, w] = k[i];
    if (t <= b) return s + (u + (u + ((w - u) * (t - a)) / (b - a))) * 0.5 * (t - a);
    s += (u + w) * 0.5 * (b - a);
  }
  const [a, u] = k[k.length - 1];
  return s + u * (t - a);
};
export {eo, ei, eio, kf, hOf};
