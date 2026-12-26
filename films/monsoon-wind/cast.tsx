// The cast, props and sets of "Who Tells the Rain When to Come?".
// The grandmother and the places are painted (pictures.json). The wind, the pressure, the map and every prop are drawn here so they can act.
import React from 'react';
import {ASIA_WIDE} from './wide';
import {RIVERS, Face, Glow, INDIA, LANKA, Layer, Motes, Place, Shimmer, Spark, back, blink, cl, eo, fontFamily, makePeople, mapXY, mix, mixc, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INK = '#3b1d14'; // the warm dark edge of the paintings
export const SEA_INK = '#0f3a52';
export const GOLDEN = '#ffd23a';

/* ---------------- the grandmother: seven painted poses, one sheet, one sari ---------------- */
const gran = {skin: '#d08c5f', brow: '#8d8a92', lips: '#8a3036'};
const PEOPLE = {
  tea: {face: [312, 180, 30], ...gran, size: 0.82},
  look: {face: [430, 176, 27], ...gran, size: 0.76},
  count: {face: [276, 186, 35], ...gran, size: 0.98},
  hop: {face: [410, 176, 29], ...gran, size: 0.8},
  breeze: {face: [738, 168, 29], ...gran, size: 0.8},
  umbrella: {face: [580, 470, 37], ...gran, size: 0.94},
  palm: {face: [330, 166, 29], ...gran, size: 0.8},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'tea');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** the grandmother standing on the ground at x,y, with a soft shadow; she breathes and sways a little all the time */
export const Gran: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; up?: number; wink?: number; sh?: number}> = ({
  t,
  id,
  x,
  y,
  gh,
  mood = 'calm',
  lx = 0.4,
  ly = 0,
  a = 0,
  flip,
  o = 1,
  up = 0,
  wink = 0,
  sh = 1,
}) => {
  if (o <= 0) return null;
  const f = PEOPLE[id],
    w = gh * (id === 'breeze' ? 0.42 : id === 'umbrella' ? 0.2 : 0.22);
  const [ex, ey] = at(id, x, y - up, gh, f.face[0] + f.face[2], f.face[1], flip),
    k = gh / 1635,
    r = 15.5 * f.size * k;
  return (
    <g opacity={o}>
      <ellipse cx={x + (id === 'breeze' ? -gh * 0.06 : 0)} cy={y} rx={w * (1 - cl(up / 300) * 0.4)} ry={w * 0.13} fill="#3b1d14" opacity={0.28 * sh * (1 - cl(up / 300) * 0.5)} />
      <Kid t={t} id={id} x={x} y={y - up} gh={gh} mood={mood} lx={lx} ly={ly} a={a + sn(t, 3.4) * 0.6} flip={flip} seed={0.3} />
      {wink > 0 && (
        <g opacity={cl(wink * 3)}>
          <ellipse cx={ex} cy={ey} rx={r * 1.45} ry={r * 1.55} fill={gran.skin} />
          <path d={`M${ex - r * 1.1} ${ey + r * 0.1}Q${ex} ${ey + r * 0.9} ${ex + r * 1.1} ${ey + r * 0.1}`} stroke="#1c1c33" strokeWidth={r * 0.32} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/* ---------------- shared colours ---------------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pGlass" x1="0" x2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".85" />
      <stop offset=".4" stopColor="#e6f6ff" stopOpacity=".55" />
      <stop offset="1" stopColor="#bfe3f2" stopOpacity=".8" />
    </linearGradient>
    <linearGradient id="pMercury" x1="0" x2="1">
      <stop offset="0" stopColor="#ff8a6a" />
      <stop offset=".45" stopColor="#ef3b3b" />
      <stop offset="1" stopColor="#a51d2a" />
    </linearGradient>
    <radialGradient id="pBulb" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffb4a0" />
      <stop offset=".5" stopColor="#ef3b3b" />
      <stop offset="1" stopColor="#9a1a26" />
    </radialGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c98b52" />
      <stop offset=".5" stopColor="#a8683a" />
      <stop offset="1" stopColor="#7a4524" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0a8" />
      <stop offset=".5" stopColor="#e2a634" />
      <stop offset="1" stopColor="#94600f" />
    </linearGradient>
    <linearGradient id="pCream" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset="1" stopColor="#f3e4c6" />
    </linearGradient>
    <linearGradient id="pRoof" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f08a5d" />
      <stop offset="1" stopColor="#b44a2c" />
    </linearGradient>
    <linearGradient id="pWater" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7fe0f0" stopOpacity=".72" />
      <stop offset="1" stopColor="#1c86c0" stopOpacity=".82" />
    </linearGradient>
    <radialGradient id="pDrop" cx=".38" cy=".6" r=".7">
      <stop offset="0" stopColor="#f2fdff" />
      <stop offset=".5" stopColor="#8fdcf7" />
      <stop offset="1" stopColor="#2b8fd0" />
    </radialGradient>
    <radialGradient id="pSun" cx=".4" cy=".38" r=".7">
      <stop offset="0" stopColor="#fffbe6" />
      <stop offset=".55" stopColor="#ffe066" />
      <stop offset="1" stopColor="#ffb21e" />
    </radialGradient>
    <radialGradient id="pFish" cx=".4" cy=".35" r=".8">
      <stop offset="0" stopColor="#ffd38a" />
      <stop offset=".6" stopColor="#ff8a3a" />
      <stop offset="1" stopColor="#d4501e" />
    </radialGradient>
    <linearGradient id="pPanel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf6" stopOpacity=".96" />
      <stop offset="1" stopColor="#fff3d6" stopOpacity=".96" />
    </linearGradient>
  </defs>
);

/* ---------------- the wind: one ribbon with a will of its own ---------------- */
/** Catmull-Rom through control points; s runs 0..1 over the whole curve */
export const spline = (c: P[], s: number): P => {
  const n = c.length - 1,
    f = cl(s) * n,
    i = Math.min(n - 1, Math.floor(f)),
    u = f - i;
  const p0 = c[Math.max(0, i - 1)],
    p1 = c[i],
    p2 = c[i + 1],
    p3 = c[Math.min(n, i + 2)];
  const q = (a: number, b: number, cc: number, d: number) =>
    0.5 * (2 * b + (-a + cc) * u + (2 * a - 5 * b + 4 * cc - d) * u * u + (-a + 3 * b - 3 * cc + d) * u * u * u);
  return [q(p0[0], p1[0], p2[0], p3[0]), q(p0[1], p1[1], p2[1], p3[1])];
};
/** points along a curve from s0 to s1 (the head is at s1), with a living wave across it */
export const along = (c: P[], s0: number, s1: number, t: number, wob = 18, n = 56, seed = 0): P[] => {
  const pts: P[] = [];
  for (let i = 0; i <= n; i++) {
    const s = mix(s0, s1, i / n),
      a = spline(c, s - 0.002),
      b = spline(c, s + 0.002),
      dx = b[0] - a[0],
      dy = b[1] - a[1],
      l = Math.hypot(dx, dy) || 1,
      w = Math.sin(s * 19 - t * 4.2 + seed) * wob * Math.sin((i / n) * Math.PI);
    const p = spline(c, s);
    pts.push([p[0] - (dy / l) * w, p[1] + (dx / l) * w]);
  }
  return pts;
};
/** load: 0 a dry golden breeze, 1 heavy with sea water (blue). dry: turns it pale and crisp. The head is the last point. */
export const Ribbon: React.FC<{t: number; pts: P[]; w?: number; load?: number; dry?: number; o?: number; twist?: number; seed?: number; glints?: boolean; edge?: number; bulge?: number}> = ({
  t,
  pts,
  w = 34,
  load = 0,
  dry = 0,
  o = 1,
  twist = 1.6,
  seed = 0,
  glints = true,
  edge = 1,
  bulge = -9,
}) => {
  if (o <= 0 || pts.length < 3) return null;
  const n = pts.length - 1;
  const two = (a: string, m: string, b: string) => (load < 0.5 ? mixc(a, m, load * 2) : mixc(m, b, load * 2 - 1));
  const front = mixc(two('#ffe792', '#fffaf0', '#7fd3ff'), '#fbf7ee', dry),
    back2 = mixc(two('#f2a92c', '#f6dcb0', '#2a7fc4'), '#c9d6e0', dry),
    ink = mixc(two('#8a4a10', '#4a6a8a', '#14476e'), '#6d7f8e', dry);
  const L: P[] = [],
    R: P[] = [],
    face: number[] = [];
  for (let i = 0; i <= n; i++) {
    const a = pts[Math.max(0, i - 1)],
      b = pts[Math.min(n, i + 1)],
      dx = b[0] - a[0],
      dy = b[1] - a[1],
      l = Math.hypot(dx, dy) || 1,
      u = i / n,
      taper = Math.min(1, u * 3.2) ** 0.8 * Math.min(1, (1 - u) * 9 + 0.12) ** 0.5,
      c = Math.cos(u * twist * Math.PI * 2 - t * 2.6 + seed),
      hw = (w / 2) * taper * (0.3 + 0.7 * Math.abs(c)) * (1 + 0.8 * Math.exp(-(((u - bulge) / 0.05) ** 2)));
    face.push(c);
    L.push([pts[i][0] - (dy / l) * hw, pts[i][1] + (dx / l) * hw]);
    R.push([pts[i][0] + (dy / l) * hw, pts[i][1] - (dx / l) * hw]);
  }
  const poly = [...L, ...R.slice().reverse()].map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const quads: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    if (face[i] < 0 && face[i + 1] < 0) continue;
    quads.push(
      <polygon
        key={i}
        points={`${L[i][0]},${L[i][1]} ${L[i + 1][0]},${L[i + 1][1]} ${R[i + 1][0]},${R[i + 1][1]} ${R[i][0]},${R[i][1]}`}
        fill={front}
        stroke={front}
        strokeWidth={0.8}
      />,
    );
  }
  const mid = pts.map((p, i) => (i ? 'L' : 'M') + (p[0] + (L[i][0] - p[0]) * 0.4).toFixed(1) + ' ' + (p[1] + (L[i][1] - p[1]) * 0.4).toFixed(1)).join('');
  const hd = pts[n];
  return (
    <g opacity={o}>
      <polygon points={poly} fill={back2} stroke={ink} strokeWidth={4.5 * edge} strokeLinejoin="round" />
      {quads}
      <path d={mid} stroke="#ffffff" strokeWidth={Math.max(2, w * 0.09)} fill="none" opacity={0.55} strokeLinecap="round" />
      {glints &&
        [0, 1, 2, 3, 4, 5].map((i) => {
          const q = (t * 0.9 + i / 6 + seed) % 1,
            k = Math.floor(n * (1 - q * 0.7)),
            p = pts[Math.max(0, Math.min(n, k))];
          return <Spark key={i} x={p[0] + sn(t, 1.3, i) * w * 0.6} y={p[1] + sn(t, 1.7, i * 0.3) * w * 0.6} r={w * 0.32 * Math.sin(q * Math.PI)} c={dry > 0.5 ? '#ffffff' : load > 0.5 ? '#e8fbff' : '#fff6c8'} />;
        })}
      {glints && <Glow x={hd[0]} y={hd[1]} r={w * 2.2} c={load > 0.5 ? '#bfeaff' : '#fff0b0'} o={0.55} />}
    </g>
  );
};

/* ---------------- high and low pressure, as two characters ---------------- */
/** a big shaded letter with a face. H is heavy and blue, L is hungry and hot. squash flattens it, as if pushing down. */
export const Press: React.FC<{t: number; x: number; y: number; s?: number; kind: 'H' | 'L'; mood?: Mood; squash?: number; o?: number; lx?: number; ly?: number; cold?: number; shadow?: number}> = ({
  t,
  x,
  y,
  s = 1,
  kind,
  mood = 'calm',
  squash = 0,
  o = 1,
  lx = 0,
  ly = 0,
  cold = 0,
  shadow = 0,
}) => {
  if (o <= 0 || s <= 0) return null;
  const H = kind === 'H',
    id = 'press' + kind + (cold > 0.5 ? 'c' : ''),
    top = H ? mixc('#8fd0ff', '#ffb08a', cold) : mixc('#ffb38a', '#8fd0ff', cold),
    mid = H ? mixc('#2f7fd0', '#ef6a4a', cold) : mixc('#ef5a3a', '#3a86d0', cold),
    bot = H ? mixc('#173f8a', '#a8301e', cold) : mixc('#a8301e', '#173f8a', cold),
    bob = H ? 0 : sn(t, 1.6) * 10;
  return (
    <g opacity={o} transform={`translate(${x} ${y + bob}) scale(${s * (1 + squash * 0.18)} ${s * (1 - squash * 0.2)})`}>
      <defs>
        <linearGradient id={id} x1="0" x2="0.3" y1="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset=".5" stopColor={mid} />
          <stop offset="1" stopColor={bot} />
        </linearGradient>
      </defs>
      {shadow > 0 && <ellipse cy={118} rx={92} ry={14} fill="#0b2440" opacity={0.22 * shadow} />}
      <text
        textAnchor="middle"
        y={92}
        fontFamily={fontFamily}
        fontWeight={800}
        fontSize={260}
        fill={`url(#${id})`}
        stroke={INK}
        strokeWidth={14}
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        {kind}
      </text>
      <path d={H ? 'M-66 -82h28' : 'M-48 -82h26'} stroke="#ffffff" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
      <g transform={H ? 'translate(0 2)' : 'translate(-34 -10)'}>
        <rect x={H ? -46 : -24} y={-28} width={H ? 92 : 52} height={62} rx={20} fill={mid} opacity={0.95} />
        <Face t={t} r={H ? 70 : 52} mood={mood} lx={lx} ly={ly} skin={mid} ink="#ffffff" seed={H ? 2 : 4} gap={0.36} />
      </g>
    </g>
  );
};

/** air, as a crowd of small round particles. dense: 0 few and spread out, 1 packed and heavy. drift moves them all sideways */
export const Air: React.FC<{t: number; x0: number; x1: number; y0: number; y1: number; dense: number; n?: number; c?: string; drift?: number; seed?: number; o?: number}> = ({
  t,
  x0,
  x1,
  y0,
  y1,
  dense,
  n = 60,
  c = '#bfe6ff',
  drift = 0,
  seed = 0,
  o = 1,
}) => {
  if (o <= 0) return null;
  const m = Math.round(n * (0.3 + 0.7 * dense)),
    W = x1 - x0;
  return (
    <g opacity={o}>
      {[...Array(m)].map((_, i) => {
        const fy = rnd(i * 5.3 + seed) ** (0.6 + dense * 0.8),
          x = x0 + ((((rnd(i * 2.1 + seed) * W + drift * (0.6 + rnd(i) * 0.8) + sn(t, 1.3 + rnd(i * 3), i * 0.2) * 12) % W) + W) % W),
          y = mix(y0, y1, 1 - fy) + sn(t, 1.1 + rnd(i * 7), i * 0.3) * 10,
          r = 9 + rnd(i * 9 + seed) * 5;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill={c} stroke={SEA_INK} strokeWidth={2.4} opacity={0.9} />
            <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.3} fill="#ffffff" opacity={0.85} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------------- a thermometer with feelings ---------------- */
export const Thermo: React.FC<{t: number; x: number; y: number; h?: number; level: number; mood?: Mood; tag?: string; tc?: string; shake?: number; o?: number; shut?: number; scarf?: boolean}> = ({
  t,
  x,
  y,
  h = 360,
  level,
  mood = 'calm',
  tag,
  tc = '#e0562f',
  shake = 0,
  o = 1,
  shut = 0,
  scarf = false,
}) => {
  if (o <= 0) return null;
  const w = h * 0.16,
    r = w * 0.95,
    top = y - h,
    fill = mix(y - r * 0.6, top + w * 0.6, cl(level)),
    jx = shake * Math.sin(t * 50) * 3;
  return (
    <g opacity={o} transform={`translate(${jx} 0)`}>
      <ellipse cx={x + 6} cy={y + r + 6} rx={r * 1.3} ry={r * 0.3} fill="#3b1d14" opacity={0.25} />
      <rect x={x - w / 2 - 8} y={top - 8} width={w + 16} height={h + 8} rx={w / 2 + 8} fill="#ffffff" stroke={INK} strokeWidth={5} />
      <rect x={x - w * 0.22} y={fill} width={w * 0.44} height={y - fill} rx={w * 0.2} fill="url(#pMercury)" />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${x + w / 2 - 2} ${top + w * 0.8 + (i * (h - w * 2)) / 8}h${i % 2 ? -10 : -18}`} stroke={INK} strokeWidth={3} opacity={0.55} />
      ))}
      <rect x={x - w / 2 + 6} y={top + 4} width={w * 0.2} height={h * 0.75} rx={w * 0.1} fill="#ffffff" opacity={0.9} />
      <circle cx={x} cy={y + r * 0.2} r={r} fill="url(#pBulb)" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${x} ${y + r * 0.25})`}>
        <Face t={t} r={r * 1.5} mood={mood} skin="#ef3b3b" ink="#ffffff" seed={x * 0.01} gap={0.33} shut={shut} />
      </g>
      {scarf && (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d={`M${x - r * 0.9} ${y - r * 0.75}Q${x} ${y - r * 0.35} ${x + r * 0.9} ${y - r * 0.75}L${x + r * 0.95} ${y - r * 1.15}Q${x} ${y - r * 0.8} ${x - r * 0.95} ${y - r * 1.15}Z`} fill="#e0402f" />
          <path d={`M${x + r * 0.5} ${y - r * 0.7}l${r * 0.35 + sn(t, 0.3) * 6} ${r * 1.1}l${r * 0.4} ${-r * 0.15}l${-r * 0.3} ${-r * 1.05}Z`} fill="#c22f22" />
          <path d={`M${x - r * 0.6} ${y - r * 0.85}l${r * 0.2} ${r * 0.25}M${x - r * 0.1} ${y - r * 0.72}l${r * 0.2} ${r * 0.25}M${x + r * 0.4} ${y - r * 0.82}l${r * 0.2} ${r * 0.25}`} stroke="#ffd23a" strokeWidth={5} />
        </g>
      )}
      {(mood === 'worry' || mood === 'shock') &&
        [0, 1].map((i) => {
          const q = (t * 1.4 + i * 0.5) % 1;
          return <Drop key={i} x={x + (i ? 1 : -1) * r * 1.2} y={y - r * 0.5 + q * r * 1.4} r={r * 0.28} o={Math.sin(q * Math.PI)} />;
        })}
      {tag && (
        <g transform={`translate(${x} ${top - 62})`}>
          <rect x={-tag.length * 15 - 26} y={-30} width={tag.length * 30 + 52} height={60} rx={30} fill={tc} stroke={INK} strokeWidth={4} />
          <text textAnchor="middle" y={13} fontFamily={fontFamily} fontWeight={800} fontSize={38} fill="#fff">
            {tag}
          </text>
        </g>
      )}
    </g>
  );
};

/* ---------------- water, clouds, sun ---------------- */
export const Drop: React.FC<{x: number; y: number; r: number; o?: number; a?: number}> = ({x, y, r, o = 1, a = 0}) =>
  o <= 0 || r <= 0 ? null : (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${r})`}>
      <path d="M0 -1.6C.45 -.85 1 -.25 1 .3A1 1 0 1 1 -1 .3C-1 -.25 -.45 -.85 0 -1.6Z" fill="url(#pDrop)" stroke={SEA_INK} strokeWidth={0.12} />
      <ellipse cx={-0.38} cy={0.05} rx={0.16} ry={0.3} fill="#ffffff" opacity={0.85} />
    </g>
  );
/** a puffy cloud: round white tops lit from the upper left, a lilac belly. dark = rain cloud */
export const Puff: React.FC<{x: number; y: number; s?: number; dark?: number; o?: number; seed?: number; t?: number}> = ({x, y, s = 1, dark = 0, o = 1, seed = 0, t = 0}) => {
  if (o <= 0 || s <= 0) return null;
  const B = [
    [-150, 10, 70],
    [-80, -30, 95],
    [10, -60, 120],
    [110, -24, 90],
    [175, 14, 62],
    [40, 20, 80],
    [-40, 24, 70],
  ].map(([cx, cy, r], i) => [cx + sn(t, 5 + i, seed + i * 0.2) * 4, cy + sn(t, 6 + i, seed) * 3, r * (0.9 + rnd(i + seed * 7) * 0.2)]);
  const top = mixc('#ffffff', '#c9d3e6', dark),
    belly = mixc('#d8c8f0', '#6f7fa8', dark),
    ink = mixc('#6a5a8a', '#2e3a5c', dark);
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      {B.map(([cx, cy, r], i) => (
        <circle key={'o' + i} cx={cx} cy={cy} r={r} fill={ink} stroke={ink} strokeWidth={10} />
      ))}
      {B.map(([cx, cy, r], i) => (
        <circle key={'b' + i} cx={cx} cy={cy} r={r} fill={belly} />
      ))}
      {B.map(([cx, cy, r], i) => (
        <circle key={'t' + i} cx={cx - r * 0.12} cy={cy - r * 0.16} r={r * 0.86} fill={top} />
      ))}
      {B.slice(0, 4).map(([cx, cy, r], i) => (
        <ellipse key={'h' + i} cx={cx - r * 0.35} cy={cy - r * 0.45} rx={r * 0.3} ry={r * 0.18} fill="#ffffff" opacity={0.9 - dark * 0.5} transform={`rotate(-25 ${cx - r * 0.35} ${cy - r * 0.45})`} />
      ))}
    </g>
  );
};
export const Sun: React.FC<{t: number; x: number; y: number; r?: number; o?: number; hot?: number}> = ({t, x, y, r = 90, o = 1, hot = 0}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <Glow x={x} y={y} r={r * (4 + hot * 1.5)} c="#fff1a8" o={0.9} />
      <g transform={`translate(${x} ${y}) rotate(${t * 8})`}>
        {[...Array(12)].map((_, i) => (
          <path key={i} d={`M${-r * 0.16} ${-r * 1.18}L0 ${-r * (1.6 + 0.12 * sn(t, 0.9, i / 12) + hot * 0.25)}L${r * 0.16} ${-r * 1.18}Z`} fill="#ffd23a" stroke="#e29a10" strokeWidth={3} transform={`rotate(${i * 30})`} strokeLinejoin="round" />
        ))}
      </g>
      <circle cx={x} cy={y} r={r} fill="url(#pSun)" stroke="#e29a10" strokeWidth={5} />
      <ellipse cx={x - r * 0.38} cy={y - r * 0.4} rx={r * 0.24} ry={r * 0.14} fill="#ffffff" opacity={0.8} transform={`rotate(-30 ${x - r * 0.38} ${y - r * 0.4})`} />
    </g>
  );
/** rings spreading on water or a wet floor; a = when it was hit */
export const Ring: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; life?: number}> = ({t, a, x, y, r = 60, c = '#ffffff', life = 1.1}) => {
  const q = (t - a) / life;
  if (q < 0 || q > 1) return null;
  return (
    <g fill="none" stroke={c} opacity={(1 - q) * 0.9}>
      <ellipse cx={x} cy={y} rx={r * eo(q)} ry={r * 0.3 * eo(q)} strokeWidth={4} />
      <ellipse cx={x} cy={y} rx={r * 0.55 * eo(cl(q * 1.3))} ry={r * 0.16 * eo(cl(q * 1.3))} strokeWidth={3} />
    </g>
  );
};
/** steady rain, lit warm from one side, with a ring wherever a drop lands */
export const Downpour: React.FC<{t: number; o?: number; n?: number; x0?: number; x1?: number; y0?: number; floor?: number; slant?: number; c?: string; rings?: number; v?: number; sw?: number}> = ({
  t,
  o = 1,
  n = 120,
  x0 = -100,
  x1 = 2020,
  y0 = -100,
  floor = 1080,
  slant = -0.18,
  c = '#e8f6ff',
  rings = 26,
  v = 1500,
  sw = 1,
}) => {
  if (o <= 0) return null;
  const H = floor - y0;
  return (
    <g opacity={o}>
      <g stroke={c} strokeLinecap="round">
        {[...Array(n)].map((_, i) => {
          const sp = v * (0.8 + 0.4 * rnd(i * 2.1)),
            y = y0 + ((rnd(i * 3.7) * H + t * sp) % H),
            x = mix(x0, x1, rnd(i * 7.3)) + (y - y0) * slant,
            l = (30 + 40 * rnd(i * 5)) * (0.6 + sw * 0.4);
          return <path key={i} d={`M${x} ${y}l${-l * slant} ${-l}`} strokeWidth={(2 + 2.5 * rnd(i * 9)) * sw} opacity={0.35 + 0.5 * rnd(i * 11)} />;
        })}
      </g>
      {[...Array(rings)].map((_, i) => {
        const per = 0.9 + rnd(i * 4) * 0.6,
          k = Math.floor((t + rnd(i) * per) / per),
          a = k * per - rnd(i) * per;
        return <Ring key={i} t={t} a={a} x={mix(x0 + 60, x1 - 60, rnd(i * 13 + k * 0.37))} y={floor - 10 - rnd(i * 17 + k * 0.71) * 140} r={36 + 30 * rnd(i * 3)} c={c} life={0.8} />;
      })}
    </g>
  );
};

/* ---------------- the golden shower tree ---------------- */
/** one hanging bunch of yellow blossom; open = 0..1 */
export const Raceme: React.FC<{t: number; x: number; y: number; len?: number; open: number; seed?: number; wind?: number}> = ({t, x, y, len = 170, open, seed = 0, wind = 0}) => {
  const sway = sn(t, 2.6, seed) * 5 + wind * 14;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway})`}>
      <path d={`M0 0Q4 ${len * 0.5} 0 ${len}`} stroke="#6c8a2a" strokeWidth={3} fill="none" />
      {[...Array(11)].map((_, i) => {
        const q = i / 10,
          o = cl(open * 14 - q * 12),
          r = (10 - q * 4.5) * o;
        if (r <= 0.3) return null;
        const yy = q * len,
          xx = (i % 2 ? 1 : -1) * (10 - q * 5) + sn(i * 1.7, 3) * 4;
        return (
          <g key={i} transform={`translate(${xx} ${yy})`}>
            {[0, 1, 2, 3, 4].map((k) => (
              <ellipse key={k} cx={0} cy={-r * 0.6} rx={r * 0.5} ry={r * 0.7} fill={k % 2 ? '#ffe14a' : '#ffd21a'} stroke="#c98a00" strokeWidth={1.4} transform={`rotate(${k * 72 + i * 20})`} />
            ))}
            <circle r={r * 0.28} fill="#fff6b0" />
          </g>
        );
      })}
    </g>
  );
};
/** petals drifting in the wind; a = from when */
export const Petals: React.FC<{t: number; a?: number; n?: number; x: number; y: number; w?: number; vx?: number; vy?: number; seed?: number; o?: number}> = ({
  t,
  a = -100,
  n = 30,
  x,
  y,
  w = 600,
  vx = 80,
  vy = 120,
  seed = 0,
  o = 1,
}) => {
  if (t < a || o <= 0) return null;
  return (
    <g opacity={o}>
      {[...Array(n)].map((_, i) => {
        const life = 3 + rnd(i + seed) * 2,
          d = (((t - a + rnd(i * 3 + seed) * life) % life) + life) % life,
          X = x + rnd(i * 7 + seed) * w + vx * d + sn(t, 1.4 + rnd(i), i * 0.3) * 30,
          Y = y + vy * d + d * d * 8,
          q = Math.abs(Math.cos(t * 3 + i));
        return <ellipse key={i} cx={X} cy={Y} rx={9} ry={5 + 4 * q} fill={i % 3 ? '#ffd21a' : '#ffe86a'} stroke="#c98a00" strokeWidth={1.2} transform={`rotate(${t * 140 + i * 47} ${X} ${Y})`} opacity={cl((life - d) * 1.5) * cl(d * 3)} />;
      })}
    </g>
  );
};

/* ---------------- props of the villa ---------------- */
/** a brass weather vane: a = the way the arrow points, in degrees (0 = right) */
export const Vane: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => {
  const c = Math.cos((a * Math.PI) / 180);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
      <rect x={-5} y={-150} width={10} height={150} fill="url(#pBrass)" />
      <path d="M-46 -78h92M0 -124v92" stroke="#94600f" strokeWidth={4} />
      <text x={-58} y={-70} fontFamily={fontFamily} fontWeight={800} fontSize={22} fill="#94600f" stroke="none" textAnchor="middle">
        W
      </text>
      <text x={58} y={-70} fontFamily={fontFamily} fontWeight={800} fontSize={22} fill="#94600f" stroke="none" textAnchor="middle">
        E
      </text>
      <g transform={`translate(0 -150) scale(${c} 1)`}>
        <path d="M-80 0L-96 -22H-60L-48 0L-60 22H-96Z" fill="url(#pBrass)" />
        <rect x={-60} y={-5} width={120} height={10} fill="url(#pBrass)" />
        <path d="M58 -22L100 0L58 22Z" fill="url(#pBrass)" />
      </g>
      <circle cy={-150} r={9} fill="url(#pBrass)" />
    </g>
  );
};
/** a wind chime of brass tubes; k = how hard the wind blows */
export const Chime: React.FC<{t: number; x: number; y: number; k: number}> = ({t, x, y, k}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={3}>
    <path d="M0 0V40" />
    <g transform={`rotate(${sn(t, 1.9) * 4 * k})`}>
      <ellipse cy={44} rx={52} ry={10} fill="url(#pWood)" />
      {[-36, -18, 0, 18, 36].map((d, i) => {
        const l = 120 + (i % 3) * 34 - Math.abs(d) * 0.8,
          a = (sn(t, 0.5 + i * 0.07, i * 0.23) * 16 + sn(t, 0.31, i) * 8) * k;
        return (
          <g key={i} transform={`translate(${d} 50) rotate(${a})`}>
            <path d="M0 0V18" strokeWidth={2} />
            <rect x={-6} y={18} width={12} height={l} rx={6} fill="url(#pBrass)" />
            <rect x={-3} y={24} width={3} height={l - 14} rx={1.5} fill="#ffffff" stroke="none" opacity={0.7} />
          </g>
        );
      })}
      <path d={`M0 54V${200 + sn(t, 0.7) * 6 * k}`} strokeWidth={2} />
      <circle cy={210} r={11} fill="url(#pBrass)" transform={`rotate(${sn(t, 0.7) * 22 * k})`} />
    </g>
  </g>
);
/** a wooden board with fifty dots, one for each day the old saying gives the rain; n = how many are filled */
export const Board: React.FC<{t: number; x: number; y: number; n: number; s?: number; o?: number}> = ({t, x, y, n, s = 1, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 4.1) * 1.2})`} strokeLinejoin="round">
      <path d="M-120 -170L0 -232L120 -170" stroke={INK} strokeWidth={4} fill="none" />
      <circle cy={-232} r={8} fill="url(#pBrass)" stroke={INK} strokeWidth={3} />
      <rect x={-170} y={-170} width={340} height={330} rx={22} fill="url(#pWood)" stroke={INK} strokeWidth={6} />
      <rect x={-150} y={-150} width={300} height={290} rx={14} fill="#fff7e6" stroke="#8a5a2a" strokeWidth={3} />
      {[...Array(50)].map((_, i) => {
        const cx = -112 + (i % 5) * 56,
          cy = -122 + Math.floor(i / 5) * 25.5,
          on = cl(n - i),
          p = pr(on, 0, 1, back);
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={9} fill="none" stroke="#c9a06a" strokeWidth={2.4} />
            {p > 0 && <circle cx={cx} cy={cy} r={10.5 * p} fill="#ffcf1a" stroke="#b57a00" strokeWidth={2} />}
          </g>
        );
      })}
    </g>
  );
/** an open book whose pages the wind turns; f = how many pages turned (fractions turn one page) */
export const Book: React.FC<{x: number; y: number; f: number; s?: number}> = ({x, y, f, s = 1}) => {
  const q = f % 1,
    c = Math.cos(q * Math.PI);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <path d="M-120 10L0 22L120 10L118 -4L0 8L-118 -4Z" fill="#c0392b" />
      <path d="M0 6Q-60 -16 -116 -2L-112 -70Q-56 -84 0 -62Z" fill="url(#pCream)" />
      <path d="M0 6Q60 -16 116 -2L112 -70Q56 -84 0 -62Z" fill="url(#pCream)" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${-96} ${-54 + i * 14}Q-50 ${-66 + i * 14} -14 ${-52 + i * 14}M14 ${-52 + i * 14}Q50 ${-66 + i * 14} 96 ${-54 + i * 14}`} stroke="#c7b08a" strokeWidth={3} fill="none" />
      ))}
      {q > 0.02 && q < 0.98 && <path d={`M0 6Q${60 * c} ${-16 - 30 * Math.sin(q * Math.PI)} ${116 * c} ${-2 - 50 * Math.sin(q * Math.PI)}L${112 * c} ${-70 - 50 * Math.sin(q * Math.PI)}Q${56 * c} ${-84 - 30 * Math.sin(q * Math.PI)} 0 -62Z`} fill="#fffdf4" />}
    </g>
  );
};
/** a cup and saucer, for when she puts down her tea */
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; steam?: number}> = ({t, x, y, s = 1, steam = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <ellipse cy={0} rx={56} ry={12} fill="#ffffff" />
    <path d="M-34 -50H34Q32 -6 0 -4Q-32 -6 -34 -50Z" fill="#ffffff" />
    <path d="M32 -40Q56 -40 50 -24Q46 -14 28 -16" fill="none" strokeWidth={6} />
    <ellipse cy={-50} rx={34} ry={8} fill="#b8763a" />
    <path d="M-22 -30Q0 -24 22 -30" stroke="#e0a030" strokeWidth={5} fill="none" />
    {[0, 1, 2].map((i) => {
      const q = (t * 0.6 + i / 3) % 1;
      return <path key={i} d={`M${-14 + i * 14} ${-60 - q * 70}q${sn(t, 1.2, i) * 12} -18 0 -34`} stroke="#ffffff" strokeWidth={5} fill="none" opacity={Math.sin(q * Math.PI) * 0.7 * steam} />;
    })}
  </g>
);

/* ---------------- plants ---------------- */
export const Leaf: React.FC<{x: number; y: number; s: number; a?: number; c?: string}> = ({x, y, s, a = 0, c = '#4caf50'}) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M0 0Q14 -16 40 -14Q30 8 0 0Z" fill={c} stroke="#1f4a1a" strokeWidth={2} strokeLinejoin="round" />
      <path d="M2 -1Q20 -8 36 -12" stroke="#ffffff" strokeWidth={1.6} opacity={0.5} fill="none" />
    </g>
  );
/** a small thirsty sapling with a face; joy = how pleased it is */
export const Sapling: React.FC<{t: number; x: number; y: number; s?: number; joy?: number; lx?: number}> = ({t, x, y, s = 1, joy = 0, lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={4} rx={70} ry={12} fill="#5a3a14" opacity={0.3} />
    <path d={`M0 0Q${-6 + sn(t, 2.1) * 3} -40 0 -78`} stroke="#6b4a1a" strokeWidth={9} fill="none" strokeLinecap="round" />
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(0 -70) rotate(${d * (40 - joy * 20) + sn(t, 1.7, d) * 5}) scale(${d} 1)`}>
        <path d="M0 0Q22 -26 56 -18Q40 10 0 0Z" fill={mixc('#b5a24a', '#58c04a', joy)} stroke="#3a4a14" strokeWidth={3} />
      </g>
    ))}
    <circle cy={-104} r={30} fill={mixc('#c9b85a', '#7ad65a', joy)} stroke="#3a4a14" strokeWidth={3.5} />
    <g transform="translate(0 -102)">
      <Face t={t} r={44} mood={joy > 0.5 ? 'happy' : 'worry'} lx={lx} ly={-0.6} skin={mixc('#c9b85a', '#7ad65a', joy)} ink="#2a2a10" seed={6} gap={0.3} />
    </g>
  </g>
);

/* ---------------- the cut-open house in a glass of rain ---------------- */
/** a three-storey house, cut open; px = pixels per metre; water = metres of rain standing in the glass */
export const House: React.FC<{t: number; x: number; y: number; px: number; water: number; fishX?: number; show?: number}> = ({t, x, y, px, water, fishX = 0, show = 1}) => {
  const W = 8 * px,
    fl = 3.1 * px; // three floors of 3.1 m and a roof: about 10.5 m
  const wl = y - water * px;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={x} cy={y + 8} rx={W * 0.7} ry={16} fill="#2a3a14" opacity={0.3} />
      <g opacity={cl(show * 2)} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * show}) translate(${-x} ${-y})`}>
      {/* walls and floors, cut open */}
      <rect x={x - W / 2} y={y - 3 * fl} width={W} height={3 * fl} fill="url(#pCream)" stroke={INK} strokeWidth={5} />
      {[1, 2].map((i) => (
        <rect key={i} x={x - W / 2} y={y - i * fl - 7} width={W} height={14} fill="url(#pWood)" stroke={INK} strokeWidth={3} />
      ))}
      <path d={`M${x - W / 2 - 30} ${y - 3 * fl}L${x} ${y - 3 * fl - 1.6 * px}L${x + W / 2 + 30} ${y - 3 * fl}Z`} fill="url(#pRoof)" stroke={INK} strokeWidth={5} />
      {/* ground floor: a sofa and a lamp */}
      <g transform={`translate(${x - W * 0.2} ${y})`} stroke={INK} strokeWidth={3}>
        <rect x={-70} y={-58} width={140} height={40} rx={12} fill="#2fa7a0" />
        <rect x={-80} y={-88} width={160} height={40} rx={14} fill="#38c0b6" />
        <rect x={-70} y={-18} width={10} height={18} fill="#5a3a1a" />
        <rect x={60} y={-18} width={10} height={18} fill="#5a3a1a" />
      </g>
      <g transform={`translate(${x + W * 0.28} ${y})`} stroke={INK} strokeWidth={3}>
        <rect x={-4} y={-130} width={8} height={130} fill="#94600f" />
        <path d="M-30 -130L-18 -170H18L30 -130Z" fill="#ffd36a" />
      </g>
      {/* first floor: the bedroom */}
      <g transform={`translate(${x - W * 0.05} ${y - fl - 7})`} stroke={INK} strokeWidth={3}>
        <rect x={-130} y={-56} width={260} height={40} rx={8} fill="#ffffff" />
        <rect x={-130} y={-50} width={170} height={34} rx={8} fill="#ef6a8a" />
        <rect x={84} y={-80} width={40} height={30} rx={12} fill="#fff6e0" />
        <rect x={-140} y={-110} width={18} height={110} rx={6} fill="url(#pWood)" />
        <rect x={-130} y={-16} width={12} height={16} fill="#5a3a1a" />
        <rect x={118} y={-16} width={12} height={16} fill="#5a3a1a" />
      </g>
      {/* second floor: bookshelf and a window */}
      <g transform={`translate(${x} ${y - 2 * fl - 7})`} stroke={INK} strokeWidth={3}>
        <rect x={-W * 0.36} y={-170} width={110} height={170} fill="url(#pWood)" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            {[0, 1, 2, 3].map((k) => (
              <rect key={k} x={-W * 0.36 + 10 + k * 24} y={-160 + i * 54} width={18} height={44} fill={['#e0562f', '#2f9aa0', '#ffd23a', '#6b5bd6'][(k + i) % 4]} strokeWidth={2} />
            ))}
          </g>
        ))}
        <rect x={W * 0.08} y={-190} width={150} height={120} rx={8} fill="#bfe8ff" />
        <path d={`M${W * 0.08 + 75} -190v120M${W * 0.08} -130h150`} />
      </g>
      </g>
      {/* the rain, standing in a glass as tall as eleven metres */}
      <rect x={x - W / 2 - 60} y={wl} width={W + 120} height={y - wl} fill="url(#pWater)" />
      {water > 0.1 && (
        <path
          d={`M${x - W / 2 - 60} ${wl}${[...Array(12)].map((_, i) => `Q${x - W / 2 - 60 + (i + 0.5) * ((W + 120) / 12)} ${wl + sn(t, 1.3, i * 0.17) * 8} ${x - W / 2 - 60 + (i + 1) * ((W + 120) / 12)} ${wl}`).join('')}`}
          stroke="#e8fbff"
          strokeWidth={5}
          fill="none"
        />
      )}
      {water > 1 &&
        [...Array(14)].map((_, i) => {
          const q = (t * 0.25 + rnd(i)) % 1,
            by = y - q * (y - wl);
          return <circle key={i} cx={x - W / 2 - 30 + rnd(i * 3) * (W + 60) + sn(t, 1, i) * 8} cy={by} r={4 + rnd(i * 7) * 6} fill="none" stroke="#e8fbff" strokeWidth={2.5} opacity={0.7 * Math.sin(q * Math.PI)} />;
        })}
      {fishX !== 0 && <Fish t={t} x={fishX} y={y - fl - 120 + sn(t, 1.6) * 14} s={1.2} />}
      <rect x={x - W / 2 - 66} y={y - 11.8 * px} width={W + 132} height={11.8 * px} rx={20} fill="url(#pGlass)" opacity={0.28} stroke="#ffffff" strokeWidth={6} />
      <rect x={x - W / 2 - 50} y={y - 11.4 * px} width={20} height={11 * px} rx={10} fill="#ffffff" opacity={0.5} />
    </g>
  );
};
export const Fish: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean}> = ({t, x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <path d={`M-40 0L-70 ${-22 + sn(t, 0.5) * 8}L-66 0L-70 ${22 + sn(t, 0.5) * 8}Z`} fill="#ff7a2a" />
    <ellipse rx={46} ry={26} fill="url(#pFish)" />
    <path d="M-6 -24Q6 -44 22 -24" fill="#ff9a3a" />
    <path d="M-10 -20Q-2 0 -10 20" fill="none" stroke="#c4501e" />
    <circle cx={24} cy={-6} r={8} fill="#ffffff" />
    <circle cx={26} cy={-6} r={4.4} fill="#1c1c33" stroke="none" />
    <path d="M36 8q4 4 8 0" fill="none" />
    <ellipse cx={-14} cy={-10} rx={12} ry={5} fill="#ffffff" opacity={0.5} stroke="none" />
  </g>
);

/* ---------------- the map: real coastlines from the kit ---------------- */
/** map world: the kit's grid moved so that India sits in the middle of the screen */
export const MX = 540,
  MY = 180;
export const M = (lon: number, lat: number): P => {
  const [a, b] = mapXY(lon, lat);
  return [a + MX, b + MY];
};
/** the Western Ghats, running down the west coast a little way inland */
export const GHATS: [number, number][] = [
  [73.55, 21.0],
  [73.6, 19.2],
  [73.75, 17.4],
  [74.05, 15.6],
  [74.75, 13.6],
  [75.6, 11.9],
  [76.6, 10.3],
  [77.15, 8.6],
];
/** heat: -1 cold, 0 mild, 1 baking. green: how much of the land the rains have turned green (a south-to-north front at that latitude) */
export const MapWorld: React.FC<{t: number; v: View; heat?: number; front?: number; seaWarm?: number; ghats?: number; id?: string; children?: any}> = ({t, v, heat = 0, front = 0, seaWarm = 0, ghats = 0, id = 'm', children}) => {
  const h = cl(heat, 0, 1),
    c = cl(-heat, 0, 1);
  const land1 = mixc(mixc('#bfe07a', '#ffd27a', h), '#cfe6d8', c),
    land2 = mixc(mixc('#6fbf5a', '#f28a46', h), '#8fbfb4', c);
  const sea1 = mixc('#5fe0e8', '#7ee8d0', seaWarm),
    sea2 = mixc('#178fc0', '#1fa0a8', seaWarm);
  const fy = M(80, front)[1];
  return (
    <g>
      <defs>
        <linearGradient id={id + 'Sea'} x1="0" x2="0.4" y1="0" y2="1">
          <stop offset="0" stopColor={sea1} />
          <stop offset="1" stopColor={sea2} />
        </linearGradient>
        <linearGradient id={id + 'Land'} x1="0" x2="0.5" y1="0" y2="1">
          <stop offset="0" stopColor={land1} />
          <stop offset="1" stopColor={land2} />
        </linearGradient>
        <clipPath id={id + 'Clip'}>
          <path d={ASIA_WIDE} transform={`translate(${MX} ${MY})`} />
        </clipPath>
        <clipPath id={id + 'ClipIn'}>
          <path d={INDIA} transform={`translate(${MX} ${MY})`} />
        </clipPath>
        <clipPath id={id + 'Clip0'}>
          <path d={ASIA_WIDE} />
        </clipPath>
      </defs>
      <Layer v={v}>
        <rect x={-1400} y={-1200} width={4800} height={3600} fill={`url(#${id}Sea)`} />
        {[...Array(40)].map((_, i) => {
          const x = -400 + rnd(i * 3) * 2800,
            y = -200 + rnd(i * 5) * 1500 + sn(t, 6, i * 0.1) * 10;
          return <path key={i} d={`M${x} ${y}q14 -8 28 0t28 0`} stroke="#e8fdff" strokeWidth={3} fill="none" opacity={0.25 + 0.25 * Math.abs(sn(t, 3, rnd(i)))} />;
        })}
        <g transform={`translate(${MX} ${MY})`}>
          <path d={ASIA_WIDE} transform="translate(7 11)" fill="#0b4a6a" opacity={0.35} />
          <path d={ASIA_WIDE} fill="none" stroke="#e8fdff" strokeWidth={10} opacity={0.6} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <path d={LANKA} fill="none" stroke="#e8fdff" strokeWidth={10} opacity={0.6} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <path d={ASIA_WIDE} fill={`url(#${id}Land)`} stroke={INK} strokeWidth={3} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <g clipPath={`url(#${id}Clip0)`}>
            <path d={ASIA_WIDE} fill="none" stroke="#ffffff" strokeWidth={16} opacity={0.22} strokeLinejoin="round" transform="translate(-3 -4)" vectorEffect="non-scaling-stroke" />
          </g>
          {[RIVERS.ganga, RIVERS.brahmaputra, RIVERS.indus].map((r, i) => (
            <path key={i} d={r} fill="none" stroke="#3aa8d8" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
        {front > 0 && (
          <g clipPath={`url(#${id}ClipIn)`}>
            <path
              d={`M-1400 2400V${fy}${[...Array(30)].map((_, i) => `Q${-1400 + (i + 0.5) * 160} ${fy + (i % 2 ? 18 : -18) + sn(t, 2, i * 0.1) * 6} ${-1400 + (i + 1) * 160} ${fy}`).join('')}V2400Z`}
              fill="#46c24e"
              opacity={0.85}
            />
            <path
              d={`M-1400 ${fy}${[...Array(30)].map((_, i) => `Q${-1400 + (i + 0.5) * 160} ${fy + (i % 2 ? 18 : -18) + sn(t, 2, i * 0.1) * 6} ${-1400 + (i + 1) * 160} ${fy}`).join('')}`}
              stroke="#1f7a2a"
              strokeWidth={5}
              vectorEffect="non-scaling-stroke"
              fill="none"
            />
          </g>
        )}
        <g transform={`translate(${MX} ${MY})`}>
          <path d={INDIA} fill="#ffffff" opacity={0.14} />
          <path d={INDIA} fill="none" stroke="#7a2a1a" strokeWidth={2.6} strokeDasharray="10 6" strokeLinejoin="round" opacity={0.7} vectorEffect="non-scaling-stroke" />
          <path d={LANKA} fill={`url(#${id}Land)`} stroke={INK} strokeWidth={3} vectorEffect="non-scaling-stroke" />
        </g>
        {/* the Himalaya, drawn as a row of small peaks */}
        {[...Array(22)].map((_, i) => {
          const k = i % 2,
            j = Math.floor(i / 2),
            lon = 74.2 + j * 1.95 + k * 0.9,
            lat = 34.2 - j * 0.62 - (j > 6 ? (j - 6) * 0.25 : 0) + (k ? 0.9 : 0),
            [x, y] = M(lon, lat),
            s = (0.8 + rnd(i * 3) * 0.6 - k * 0.15) / Math.max(1, v.z) ** 0.75;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
              <path d="M-26 12L-4 -22L4 -16L26 12Z" fill={mixc('#b89a74', '#8a9aaa', c)} stroke={INK} strokeWidth={2} />
              <path d="M4 -16L-4 -22L-6 12H26Z" fill="#000000" opacity={0.12} />
              <path d="M-11 -6L-4 -22L4 -16L8 -9L2 -7L-3 -11L-7 -4Z" fill="#ffffff" />
            </g>
          );
        })}
        {ghats > 0 &&
          GHATS.map(([lon, lat], i) => {
            const [x, y] = M(lon, lat),
              p = pr(ghats, i * 0.08, i * 0.08 + 0.4, back) * 0.6;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${p})`} strokeLinejoin="round">
                <path d="M-15 8L0 -20L15 8Z" fill="#2f8a3a" stroke="#123a14" strokeWidth={2.5} />
                <path d="M-4 -9L0 -20L4 -9Z" fill="#9fe07a" />
              </g>
            );
          })}
        <Shimmer t={t} y0={-100} y1={1300} x0={-300} x1={2300} n={50} c="#e8fdff" o={0.35} />
        {children}
      </Layer>
    </g>
  );
};
/** a compass rose; win = where the wind comes FROM, in degrees from north (225 = southwest) */
export const Compass: React.FC<{t: number; x: number; y: number; r?: number; from: number; o?: number; c?: string}> = ({t, x, y, r = 110, from, o = 1, c = '#2a7fc4'}) => {
  if (o <= 0) return null;
  const g = ((from - 90) * Math.PI) / 180,
    fx = Math.cos(g) * r * 0.9,
    fy = Math.sin(g) * r * 0.9;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${cl(o * 1.4)})`} strokeLinejoin="round">
      <circle r={r + 16} fill="url(#pPanel)" stroke={INK} strokeWidth={5} />
      <circle r={r - 14} fill="none" stroke="#c9a06a" strokeWidth={3} />
      {['N', 'E', 'S', 'W'].map((k, i) => {
        const a = (i * Math.PI) / 2 - Math.PI / 2;
        return (
          <text key={k} x={Math.cos(a) * (r - 34)} y={Math.sin(a) * (r - 34) + 11} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={32} fill={INK}>
            {k}
          </text>
        );
      })}
      <path d={`M${fx} ${fy}L${-fx * 0.75} ${-fy * 0.75}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d={`M${fx} ${fy}L${-fx * 0.75} ${-fy * 0.75}`} stroke={c} strokeWidth={13} strokeLinecap="round" />
      <g transform={`translate(${-fx * 0.75} ${-fy * 0.75}) rotate(${from + 180 - 90})`}>
        <path d="M-6 -24L30 0L-6 24Z" fill={c} stroke={INK} strokeWidth={4} />
      </g>
      <circle cx={fx} cy={fy} r={12 + 3 * sn(t, 0.8)} fill="#ffffff" stroke={INK} strokeWidth={4} />
    </g>
  );
};
/** a cream card with a few large words, for the map scenes */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 54, c = INK, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b));
  const w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.92 : /[mw]/.test(ch) ? 0.86 : /[A-Z0-9]/.test(ch) ? 0.72 : /[ .,:;il]/.test(ch) ? 0.3 : /[→]/.test(ch) ? 0.9 : 0.6), 0) * s + s * 1.3;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) scale(${p}) rotate(${sn(t, 4.1) * 0.6})`}>
      <rect x={-w / 2 + 6} y={-s * 0.85 + 8} width={w} height={s * 1.7} rx={s * 0.4} fill="#3b1d14" opacity={0.25} />
      <rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.7} rx={s * 0.4} fill="url(#pPanel)" stroke={INK} strokeWidth={4} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
export {Motes, Place, blink};
