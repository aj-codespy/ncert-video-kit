// The cast, props and sets of "How Do You Trap Light Inside a Hair of Glass?".
// People and places are painted (pictures.json); the light, the torch and everything optical are drawn here so they can act.
import React from 'react';
import {Face, Glow, Layer, Pic, Shimmer, Spark, Txt, back, blink, cl, eo, fontFamily, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INK = '#1d2742'; // the navy outline used on everything drawn, as in the paintings
export const N_WATER = 1.33,
  N_GLASS = 1.52,
  N_DIAMOND = 2.42;
const DEG = Math.PI / 180;
export const crit = (n: number) => Math.asin(1 / n) / DEG; // 48.75 for water
/** angle of the ray in air (from straight up) for a ray in water at `a` degrees, or null when it cannot leave */
export const outAngle = (a: number, n = N_WATER) => {
  const s = Math.sin(a * DEG) * n;
  return s >= 1 ? null : Math.asin(s) / DEG;
};

const skin = '#d4905f',
  brow = '#1e1a22';
const PEOPLE = {
  meher_swim: {face: [990, 170, 27], skin, brow, mouth: false, size: 1.2, tilt: -4},
  meher_float: {face: [372, 168, 33], skin, brow, size: 1.45, tilt: -30},
  meher_aim: {face: [376, 152, 33], skin, brow, size: 1.4, tilt: -6},
  meher_edge: {face: [455, 192, 47], skin, brow, size: 1.7},
  nani_sip: {face: [633, 184, 43], skin: '#dc9e70', brow: '#8d8d96', lips: '#b8455a', size: 1.45, tilt: -3},
  nani_ring: {face: [362, 184, 56], skin: '#e3a578', brow: '#8d8d96', lips: '#b8455a', size: 1.5},
  nani_call: {face: [484, 176, 49], skin: '#e0a274', brow: '#8d8d96', lips: '#b8455a', size: 1.55, tilt: 4},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'nani_ring');
/** where a pixel of a pose lands when the pose is also turned by `a` degrees about its feet */
export const atR = (id: Who, x: number, y: number, gh: number, px: number, py: number, a = 0, flip = false): P => {
  const [X, Y] = at(id, x, y, gh, px, py, flip),
    c = Math.cos(a * DEG),
    s = Math.sin(a * DEG);
  return [x + (X - x) * c - (Y - y) * s, y + (X - x) * s + (Y - y) * c];
};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const inOut = (t: number, a: number, b: number, d = 0.3) => pr(t, a, a + d, eo) * (1 - pr(t, b - d, b));
export const lin = (x: number) => x;

/** shared gradients: one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pRose" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe0cf" />
      <stop offset=".4" stopColor="#e9a083" />
      <stop offset="1" stopColor="#9c5641" />
    </linearGradient>
    <linearGradient id="pSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#b9c6d2" />
      <stop offset="1" stopColor="#6c7d8f" />
    </linearGradient>
    <linearGradient id="pNavy" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5a7fb8" />
      <stop offset=".4" stopColor="#2c4a80" />
      <stop offset="1" stopColor="#16264a" />
    </linearGradient>
    <linearGradient id="pSilver" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".35" stopColor="#dfe9f2" />
      <stop offset=".7" stopColor="#a8bccd" />
      <stop offset="1" stopColor="#eef5fb" />
    </linearGradient>
    <linearGradient id="pChrome" x1="0" x2=".35" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".18" stopColor="#b9c9d8" />
      <stop offset=".34" stopColor="#f4f9fd" />
      <stop offset=".52" stopColor="#8ea4b9" />
      <stop offset=".7" stopColor="#eef5fb" />
      <stop offset=".86" stopColor="#a7bbcd" />
      <stop offset="1" stopColor="#ffffff" />
    </linearGradient>
    <radialGradient id="pMango" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#fff3a0" />
      <stop offset=".4" stopColor="#ffc22e" />
      <stop offset=".8" stopColor="#f47b20" />
      <stop offset="1" stopColor="#d8462a" />
    </radialGradient>
    <linearGradient id="pLeaf" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#9be36a" />
      <stop offset="1" stopColor="#2f8a3c" />
    </linearGradient>
    <linearGradient id="pSoda" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#efffc6" stopOpacity=".9" />
      <stop offset="1" stopColor="#a8e05a" stopOpacity=".95" />
    </linearGradient>
    <linearGradient id="pGem" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".3" stopColor="#d9f6ff" />
      <stop offset=".6" stopColor="#a6dcf2" />
      <stop offset="1" stopColor="#f4fdff" />
    </linearGradient>
    <linearGradient id="pGlass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f2fbf6" stopOpacity=".85" />
      <stop offset=".5" stopColor="#bfe6dc" stopOpacity=".7" />
      <stop offset="1" stopColor="#8ccbc0" stopOpacity=".8" />
    </linearGradient>
    <linearGradient id="pWater" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#bdf0ff" stopOpacity=".8" />
      <stop offset="1" stopColor="#3fa9d6" stopOpacity=".85" />
    </linearGradient>
    <linearGradient id="pCore" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e6fbff" />
      <stop offset=".5" stopColor="#ffffff" />
      <stop offset="1" stopColor="#c4ecf7" />
    </linearGradient>
    <linearGradient id="pClad" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7fd6ea" stopOpacity=".9" />
      <stop offset=".5" stopColor="#c8f1fa" stopOpacity=".55" />
      <stop offset="1" stopColor="#5ec2dc" stopOpacity=".9" />
    </linearGradient>
    <linearGradient id="pGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff1b0" />
      <stop offset=".5" stopColor="#f2b93b" />
      <stop offset="1" stopColor="#a8650e" />
    </linearGradient>
    <radialGradient id="pLumi" cx=".38" cy=".32" r=".75">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".55" stopColor="#fff4b8" />
      <stop offset="1" stopColor="#ffc93a" />
    </radialGradient>
  </defs>
);

/* ---- Lumi: a little piece of the torch's light, who would very much rather stay where it is ---- */
export const Lumi: React.FC<{
  t: number;
  x: number;
  y: number;
  r?: number;
  mood?: Mood;
  a?: number; // the way it travels, in degrees (0 = right): the tail points the other way
  tail?: number;
  arms?: 'cross' | 'up' | 'wave' | 'none';
  o?: number;
  sq?: number; // squash when it hits something
  lx?: number;
  ly?: number;
  sweat?: boolean;
  seed?: number;
}> = ({t, x, y, r = 34, mood = 'happy2', a = 0, tail = 1, arms = 'none', o = 1, sq = 0, lx = 0, ly = 0, sweat, seed = 0}) => {
  if (o <= 0) return null;
  const g = a * DEG,
    tx = -Math.cos(g),
    ty = -Math.sin(g),
    bob = sn(t, 1.3, seed) * r * 0.05;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y + bob})`}>
      <Glow x={0} y={0} r={r * 3.4} c="#fff2a6" o={0.8 + 0.15 * sn(t, 0.5, seed)} />
      {tail > 0 && (
        <path
          d={`M${-ty * r * 0.8} ${tx * r * 0.8}Q${tx * r * 2.2} ${ty * r * 2.2} ${tx * r * 3.6 * tail} ${ty * r * 3.6 * tail}Q${tx * r * 2.2} ${ty * r * 2.2} ${ty * r * 0.8} ${-tx * r * 0.8}Z`}
          fill="#fff6c8"
          opacity={0.75}
        />
      )}
      <g transform={`rotate(${a}) scale(${1 - sq * 0.3} ${1 + sq * 0.25}) rotate(${-a})`}>
        {arms !== 'none' &&
          [-1, 1].map((d) => {
            const up = arms === 'up' || (arms === 'wave' && d > 0),
              wv = arms === 'wave' && d > 0 ? sn(t, 0.5) * 18 : 0;
            const path =
              arms === 'cross'
                ? `M${d * r * 0.85} ${r * 0.05}Q${d * r * 0.4} ${r * 0.62} ${-d * r * 0.42} ${r * 0.42}`
                : up
                  ? `M${d * r * 0.8} ${-r * 0.1}Q${d * r * 1.3} ${-r * 0.6} ${d * r * 1.25 + wv} ${-r * 1.25}`
                  : `M${d * r * 0.85} ${r * 0.1}Q${d * r * 1.3} ${r * 0.4} ${d * r * 1.25} ${r * 0.85}`;
            return (
              <g key={d}>
                <path d={path} stroke={INK} strokeWidth={r * 0.26} fill="none" strokeLinecap="round" />
                <path d={path} stroke="#fff2b0" strokeWidth={r * 0.14} fill="none" strokeLinecap="round" />
              </g>
            );
          })}
        <circle r={r} fill="url(#pLumi)" stroke="#c98a12" strokeWidth={r * 0.07} />
        <ellipse cx={-r * 0.38} cy={-r * 0.45} rx={r * 0.26} ry={r * 0.14} fill="#fff" opacity=".9" transform={`rotate(-30 ${-r * 0.38} ${-r * 0.45})`} />
        <g transform={`translate(0 ${r * 0.08})`}>
          <Face t={t} r={r * 1.05} mood={mood} lx={lx} ly={ly} skin="#fff1a8" ink={INK} seed={seed + 2} gap={0.33} />
        </g>
        {sweat &&
          [0, 1].map((i) => {
            const q = (t * 0.9 + i * 0.5 + seed) % 1;
            return <path key={i} d={`M${r * (0.75 + i * 0.12)} ${-r * 0.6 + q * r}q${r * 0.12} ${r * 0.2} 0 ${r * 0.28}q${-r * 0.12} ${-r * 0.08} 0 ${-r * 0.28}`} fill="#8fdcf5" stroke={INK} strokeWidth={2} opacity={1 - q} />;
          })}
      </g>
    </g>
  );
};

/* ---- light: a glowing ray along a path, drawn up to `len` pixels ---- */
export const plen = (pts: P[]) => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
/** the point `d` pixels along a path, and the heading there in degrees */
export const along = (pts: P[], d: number): [number, number, number] => {
  let left = Math.max(0, d);
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1],
      [bx, by] = pts[i],
      l = Math.hypot(bx - ax, by - ay);
    if (left <= l || i === pts.length - 1) {
      const q = l ? cl(left / l) : 0;
      return [mix(ax, bx, q), mix(ay, by, q), (Math.atan2(by - ay, bx - ax) * 180) / Math.PI];
    }
    left -= l;
  }
  return [pts[0][0], pts[0][1], 0];
};
export const cut = (pts: P[], d0: number, d1: number): P[] => {
  if (d1 <= d0) return [];
  const out: P[] = [];
  let s = 0;
  const a = along(pts, d0);
  out.push([a[0], a[1]]);
  for (let i = 1; i < pts.length; i++) {
    s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (s > d0 && s < d1) out.push(pts[i]);
  }
  const b = along(pts, d1);
  out.push([b[0], b[1]]);
  return out;
};
const dstr = (p: P[]) => p.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('');
export const Ray: React.FC<{t: number; pts: P[]; len?: number; from?: number; w?: number; c?: string; o?: number; dots?: boolean; dash?: boolean}> = ({
  t,
  pts,
  len = 1e9,
  from = 0,
  w = 9,
  c = '#fff1a0',
  o = 1,
  dots = true,
  dash,
}) => {
  if (o <= 0 || len <= from) return null;
  const L = plen(pts),
    q = cut(pts, from, Math.min(len, L));
  if (q.length < 2) return null;
  const d = dstr(q),
    shown = Math.min(len, L) - from;
  return (
    <g opacity={cl(o)} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={c} strokeWidth={w * 5} opacity={0.18} />
      <path d={d} stroke={c} strokeWidth={w * 2.4} opacity={0.38} />
      <path d={d} stroke="#ffffff" strokeWidth={w} strokeDasharray={dash ? `${w * 3} ${w * 2.5}` : undefined} />
      {dots &&
        [...Array(Math.max(1, Math.floor(shown / 90)))].map((_, i) => {
          const k = from + ((i * 90 + t * 260) % Math.max(1, shown)),
            [x, y] = along(pts, k);
          return <circle key={i} cx={x} cy={y} r={w * 0.55} fill="#fffbe6" />;
        })}
    </g>
  );
};
/** the dashed line straight up (the normal) through a point of a surface */
export const Normal: React.FC<{x: number; y: number; up?: number; down?: number; p: number; a?: number}> = ({x, y, up = 260, down = 260, p, a = 0}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={cl(p * 3)}>
      <path d={`M0 ${down * p}V${-up * p}`} stroke={INK} strokeWidth={9} strokeDasharray="22 16" strokeLinecap="round" opacity={0.5} />
      <path d={`M0 ${down * p}V${-up * p}`} stroke="#ffffff" strokeWidth={5} strokeDasharray="22 16" strokeLinecap="round" />
    </g>
  );
/** an arc showing an angle between two headings (degrees, 0 = right, 90 = down) */
export const AngleArc: React.FC<{x: number; y: number; r: number; a0: number; a1: number; c?: string; p?: number; w?: number}> = ({x, y, r, a0, a1, c = '#ffb23a', p = 1, w = 8}) => {
  if (p <= 0) return null;
  const e = mix(a0, a1, p),
    big = Math.abs(e - a0) > 180 ? 1 : 0,
    sw = e > a0 ? 1 : 0;
  const P0 = [x + Math.cos(a0 * DEG) * r, y + Math.sin(a0 * DEG) * r],
    P1 = [x + Math.cos(e * DEG) * r, y + Math.sin(e * DEG) * r];
  const d = `M${P0[0]} ${P0[1]}A${r} ${r} 0 ${big} ${sw} ${P1[0]} ${P1[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={`M${x} ${y}L${P0[0]} ${P0[1]}A${r} ${r} 0 ${big} ${sw} ${P1[0]} ${P1[1]}Z`} fill={c} opacity={0.22} stroke="none" />
      <path d={d} stroke={INK} strokeWidth={w + 5} />
      <path d={d} stroke={c} strokeWidth={w} />
    </g>
  );
};
/** a word on a navy card with a white edge: for the few words this film puts on screen */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; r?: number; children: string}> = ({
  t,
  a,
  b = 1e9,
  x,
  y,
  s = 54,
  c = '#fffaf0',
  fg = INK,
  r = 0,
  children,
}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[il.,:'° ]/.test(ch) ? 0.36 : /[A-Z0-9]/.test(ch) ? 0.74 : 0.6), 0) * s + s * 1.1;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-s * 0.8 + 8} width={w} height={s * 1.6} rx={s * 0.42} fill={INK} opacity={0.25} />
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.42} fill={c} stroke={INK} strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};

/* ---- the torch: rose gold, brand new. It points along +x before turning by `a` degrees ---- */
export const Torch: React.FC<{t: number; x: number; y: number; a: number; s?: number; on?: number; tag?: number}> = ({t, x, y, a, s = 1, on = 1, tag = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${Math.cos(a * DEG) < 0 ? -s : s})`} strokeLinejoin="round">
    <rect x={-128} y={-15} width={96} height={30} rx={10} fill="url(#pRose)" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M${-118 + i * 14} -14V14`} stroke="#7a3f2e" strokeWidth={3} opacity={0.45} />
    ))}
    <rect x={-136} y={-12} width={12} height={24} rx={5} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
    <rect x={-80} y={-21} width={16} height={11} rx={4} fill="#f0584a" stroke={INK} strokeWidth={3} />
    <path d="M-36 -15L-6 -26H6V26H-6L-36 15Z" fill="url(#pRose)" stroke={INK} strokeWidth={4} />
    <rect x={2} y={-27} width={10} height={54} rx={4} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
    <ellipse cx={12} cy={0} rx={6} ry={22} fill={on > 0.05 ? '#fffbe0' : '#cfe3ee'} stroke={INK} strokeWidth={3} />
    <path d="M-110 -9H-50" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    {on > 0.05 && <Glow x={16} y={0} r={70} c="#fff3b0" o={on} />}
    {tag > 0 && (
      <g transform={`translate(-84 14) rotate(${70 + sn(t, 0.9) * 22}) scale(${0.72 / s})`} opacity={cl(tag)}>
        <path d="M0 0L0 22" stroke={INK} strokeWidth={3} />
        <g transform={`translate(0 22) rotate(-90) scale(1 ${Math.cos(a * DEG) < 0 ? -1 : 1})`}>
          <rect x={-10} y={-24} width={126} height={48} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={4} />
          <circle cx={3} cy={0} r={4.5} fill="none" stroke={INK} strokeWidth={2.5} />
          <text x={58} y={12} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={33} fill="#e0463c" transform={Math.cos(a * DEG) < 0 ? 'rotate(180 58 0)' : undefined}>
            NEW
          </text>
        </g>
      </g>
    )}
  </g>
);
/** the tip of the torch's lens, where its light starts */
export const tip = (x: number, y: number, a: number, s = 1): P => [x + Math.cos(a * DEG) * 18 * s, y + Math.sin(a * DEG) * 18 * s];
/** the torch's light: a soft cone along a heading, cut off after `len` */
export const Cone: React.FC<{x: number; y: number; a: number; len: number; w?: number; o?: number; id: string}> = ({x, y, a, len, w = 0.09, o = 1, id}) => {
  if (o <= 0 || len <= 0) return null;
  const g = a * DEG;
  return (
    <g opacity={cl(o)} style={{mixBlendMode: 'screen'}}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x} y1={y} x2={x + Math.cos(g) * len} y2={y + Math.sin(g) * len}>
          <stop offset="0" stopColor="#fff6c8" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff6c8" stopOpacity=".05" />
        </linearGradient>
      </defs>
      <path
        d={`M${x - Math.sin(g) * 14} ${y + Math.cos(g) * 14}L${x + Math.cos(g - w) * len} ${y + Math.sin(g - w) * len}L${x + Math.cos(g + w) * len} ${y + Math.sin(g + w) * len}L${x + Math.sin(g) * 14} ${y - Math.cos(g) * 14}Z`}
        fill={`url(#${id})`}
      />
    </g>
  );
};

/* ---- bubbles: Meher is holding her breath, and it shows ---- */
export const Bubbles: React.FC<{t: number; x: number; y: number; n?: number; top?: number; s?: number; seed?: number; o?: number}> = ({t, x, y, n = 7, top = 0, s = 1, seed = 0, o = 1}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const per = 2.2 + rnd(i + seed) * 1.2,
        q = (t / per + rnd(i * 3 + seed)) % 1,
        yy = mix(y, top, q);
      if (yy < top + 4) return null;
      const r = (5 + rnd(i * 7 + seed) * 9) * s * (0.6 + q * 0.6);
      return (
        <g key={i} transform={`translate(${x + sn(t, 0.9 + rnd(i) * 0.5, rnd(i * 2)) * 12 * s + (rnd(i * 5) - 0.5) * 30 * s} ${yy})`}>
          <circle r={r} fill="#e8fbff" fillOpacity={0.25} stroke="#ffffff" strokeWidth={2.5} />
          <circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.25} fill="#fff" />
        </g>
      );
    })}
  </g>
);

/** a splash of water: drops thrown up that fall back */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; seed?: number; s?: number}> = ({t, a, x, y, n = 18, v = 620, seed = 0, s = 1}) => {
  const d = t - a;
  if (d < 0 || d > 1.3) return null;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={(120 + d * 260) * s} ry={(20 + d * 40) * s} fill="none" stroke="#ffffff" strokeWidth={8 * (1 - d / 1.3)} opacity={1 - d / 1.3} />
      {[...Array(n)].map((_, i) => {
        const an = -Math.PI / 2 + (rnd(i + seed) - 0.5) * 2.2,
          sp = v * (0.5 + 0.6 * rnd(i * 3 + seed)) * s,
          X = x + Math.cos(an) * sp * d,
          Y = y + Math.sin(an) * sp * d + 1400 * s * d * d * 0.5;
        if (Y > y + 10) return null;
        const r = (7 + rnd(i * 5 + seed) * 9) * s;
        return (
          <g key={i} transform={`translate(${X} ${Y})`}>
            <circle r={r} fill="#bfeeff" stroke="#ffffff" strokeWidth={3} />
            <circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.3} fill="#fff" />
          </g>
        );
      })}
    </g>
  );
};

/* ---- props ---- */
export const Mango: React.FC<{t: number; x: number; y: number; s?: number; a?: number; face?: Mood | null; plate?: boolean}> = ({t, x, y, s = 1, a = 0, face = null, plate}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {plate && (
      <g>
        <ellipse cy={44} rx={118} ry={26} fill="#5a6b80" opacity={0.25} />
        <ellipse cy={36} rx={112} ry={26} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
        <ellipse cy={32} rx={80} ry={16} fill="#eef4f8" opacity={0.8} />
      </g>
    )}
    <g transform={`rotate(${a})`}>
      <path d="M-62 4C-66 -36 -26 -52 12 -46C50 -40 70 -10 62 16C54 40 20 46 -8 40C-36 34 -60 30 -62 4Z" fill="url(#pMango)" stroke={INK} strokeWidth={4.5} />
      <ellipse cx={-22} cy={-26} rx={20} ry={9} fill="#fff" opacity={0.6} transform="rotate(-18 -22 -26)" />
      <path d="M30 -44Q34 -58 30 -66" stroke="#5b3a1e" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M31 -60Q62 -82 92 -62Q60 -44 31 -60Z" fill="url(#pLeaf)" stroke={INK} strokeWidth={4} />
      <path d="M36 -60Q62 -66 86 -62" stroke="#d8f5a8" strokeWidth={2.5} fill="none" />
      {face && (
        <g transform="translate(0 0)">
          <Face t={t} r={60} mood={face} skin="#ffc22e" ink={INK} seed={7} gap={0.3} />
        </g>
      )}
    </g>
  </g>
);
/** a tall glass of lime soda with a straw; `straw` turns the straw (degrees) */
export const Soda: React.FC<{t: number; x: number; y: number; s?: number; straw?: number; level?: number}> = ({t, x, y, s = 1, straw = -12, level = 0.8}) => {
  const top = -150,
    lv = mix(0, top + 10, level);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <g transform={`translate(8 ${top + 10}) rotate(${straw})`}>
        <rect x={-6} y={-70} width={12} height={150} rx={6} fill="#ff6f8f" stroke={INK} strokeWidth={3.5} />
        <path d="M-6 -50h12M-6 -20h12M-6 10h12" stroke="#fff" strokeWidth={6} />
      </g>
      <path d={`M-40 ${top}L-32 0H32L40 ${top}Z`} fill="#e9f8ff" fillOpacity={0.35} stroke={INK} strokeWidth={4} />
      <path d={`M${-40 + 8 * (1 - lv / top)} ${lv}L-32 0H32L${40 - 8 * (1 - lv / top)} ${lv}Z`} fill="url(#pSoda)" />
      {[0, 1].map((i) => (
        <rect key={i} x={-24 + i * 22} y={lv + 6 + i * 10} width={22} height={22} rx={5} fill="#ffffff" opacity={0.55} transform={`rotate(${12 - i * 20} ${-13 + i * 22} ${lv + 17})`} />
      ))}
      {[...Array(6)].map((_, i) => {
        const q = (t * 0.7 + rnd(i)) % 1;
        return <circle key={i} cx={-22 + rnd(i * 3) * 44} cy={mix(-8, lv + 6, q)} r={2.5 + rnd(i) * 2} fill="#fff" opacity={0.85} />;
      })}
      <g transform={`translate(-34 ${top + 12})`}>
        <circle r={26} fill="#9fd84a" stroke={INK} strokeWidth={4} />
        <circle r={19} fill="#e9ffb0" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M0 0L${Math.cos(i * 1.047) * 18} ${Math.sin(i * 1.047) * 18}`} stroke="#9fd84a" strokeWidth={3} />
        ))}
      </g>
      <path d={`M-30 ${top + 14}L-24 -10`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};
/** a phone held for a video call; children are drawn on its screen (screen is 200 x 380, centred) */
export const Phone: React.FC<{x: number; y: number; s?: number; a?: number; id: string; children?: any}> = ({x, y, s = 1, a = 0, id, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <rect x={-112} y={-202} width={224} height={404} rx={34} fill="url(#pRose)" stroke={INK} strokeWidth={6} />
    <clipPath id={id}>
      <rect x={-100} y={-190} width={200} height={380} rx={24} />
    </clipPath>
    <rect x={-100} y={-190} width={200} height={380} rx={24} fill="#bfe8f7" />
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x={-30} y={-182} width={60} height={14} rx={7} fill={INK} />
    <path d="M-80 -150L-40 -190" stroke="#fff" strokeWidth={10} opacity={0.35} strokeLinecap="round" />
  </g>
);
/** a cut diamond seen from the side, front-on, small: for the ring */
export const RingGem: React.FC<{t: number; x: number; y: number; s?: number; shine?: number}> = ({t, x, y, s = 1, shine = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <Glow x={0} y={-4} r={70} c="#ffffff" o={0.5 * shine + 0.2 * sn(t, 0.7)} />
    <path d="M-22 -8L-12 -20H12L22 -8L0 22Z" fill="url(#pGem)" stroke={INK} strokeWidth={3} />
    <path d="M-22 -8H22M-12 -20L-6 -8L0 22L6 -8L12 -20M-6 -8L0 -20L6 -8" stroke="#7fb8d2" strokeWidth={1.8} fill="none" />
    {[0, 1, 2].map((i) => {
      const q = (t * 0.8 + i / 3) % 1;
      return <Spark key={i} x={-14 + i * 14 + sn(t, 2, i) * 4} y={-12 + (i % 2) * 14} r={(10 + 18 * shine) * Math.sin(q * Math.PI)} c="#ffffff" />;
    })}
  </g>
);

/* ---- a painted picture held up like a photograph (for memories and postcards) ---- */
export const Photo: React.FC<{id: string; pic: string; x: number; y: number; w: number; h: number; a?: number; p?: number; fx?: number; fy?: number; zoom?: number; sepia?: boolean; children?: any}> = ({
  id,
  pic,
  x,
  y,
  w,
  h,
  a = 0,
  p = 1,
  fx = 960,
  fy = 540,
  zoom = 1,
  sepia,
  children,
}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${p})`}>
      <rect x={-w / 2 - 14 + 8} y={-h / 2 - 14 + 12} width={w + 28} height={h + 28} rx={12} fill={INK} opacity={0.25} />
      <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={12} fill="#fffdf6" stroke={INK} strokeWidth={4} />
      <clipPath id={id}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`scale(${(zoom * w) / 1920}) translate(${-fx} ${-fy})`}>
          <Pic id={pic} x={-96} y={-54} w={2112} />
          {children}
        </g>
        {sepia && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#c8913a" opacity={0.35} style={{mixBlendMode: 'multiply'}} />}
      </g>
    </g>
  );

/* ---- the pool, cut in half at the waterline: above is the villa, below is the deep end ---- */
export const SY = 600; // where the water's surface is
/** keep a camera inside the painted world (x -96 to 2016, y -54 to 1134) */
export const inside = (v: View): View => {
  const hx = 960 / v.z,
    hy = 540 / v.z;
  return {...v, cx: cl(v.cx, -90 + hx, 2010 - hx), cy: cl(v.cy, -400 + hy, 1128 - hy)};
};
export const Split: React.FC<{t: number; v: View; mirror?: number; win?: [number, number]; ripple?: number; children?: any; top?: any}> = ({t, v: v0, mirror = 0, win, ripple = 1, children, top}) => {
  const v = inside(v0);
  const wave = (x: number) => SY + Math.sin(x / 90 + t * 2.1) * 4 * ripple + Math.sin(x / 37 - t * 3.3) * 2 * ripple;
  const xs = [...Array(45)].map((_, i) => -200 + i * 55);
  const surf = xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${wave(x).toFixed(1)}`).join('');
  return (
    <Layer v={v}>
      <clipPath id="spTop">
        <path d={`${surf}V-800H-200Z`} />
      </clipPath>
      <clipPath id="spBot">
        <path d={`${surf}V2000H-200Z`} />
      </clipPath>
      <g clipPath="url(#spTop)">
        <Pic id="pool" x={-96} y={-54 - 330} w={2112} />
        <Pic id="pool" x={-96} y={-54 - 330 - 1188} w={2112} />
        {top}
      </g>
      <g clipPath="url(#spBot)">
        <Pic id="deep" x={-96} y={-54 + 150} w={2112} />
        <rect x={-300} y={SY} width={2600} height={1400} fill="#7fd6f0" opacity={0.18} />
        <Shimmer t={t} y0={SY + 10} y1={SY + 160} x0={-100} x1={2020} n={50} c="#e9fbff" o={0.45} />
      </g>
      {mirror > 0 && <Mirror t={t} x0={-300} x1={2300} win={win} o={mirror} />}
      <path d={surf} stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.9} />
      <path d={surf} stroke="#2a7fa8" strokeWidth={2.5} fill="none" opacity={0.6} transform="translate(0 6)" />
      {children}
    </Layer>
  );
};
/** the underside of the surface turned to silver, except through the round window [a, b] */
export const Mirror: React.FC<{t: number; x0: number; x1: number; win?: [number, number]; o: number; h?: number}> = ({t, x0, x1, win, o, h = 44}) => {
  const parts: [number, number][] = win ? [[x0, win[0]], [win[1], x1]] : [[x0, x1]];
  return (
    <g opacity={cl(o)}>
      {parts.map(([a, b], i) =>
        b > a ? (
          <g key={i}>
            <rect x={a} y={SY} width={b - a} height={h} fill="url(#pSilver)" stroke="#6f8aa3" strokeWidth={3} />
            <rect x={a} y={SY + h} width={b - a} height={70} fill="#ffffff" opacity={0.22} />
            <rect x={a} y={SY + h - 4} width={b - a} height={4} fill="#7c95ab" opacity={0.6} />
            {[...Array(Math.ceil((b - a) / 160))].map((_, k) => {
              const xx = a + ((k * 160 + t * 120) % Math.max(1, b - a));
              return <path key={k} d={`M${xx} ${SY + 6}l40 0l-26 ${h - 12}l-40 0Z`} fill="#fff" opacity={0.55} />;
            })}
          </g>
        ) : null,
      )}
    </g>
  );
};

/* ---- 2D ray tracing inside a shape: light reflects wherever it meets a face beyond the critical angle ---- */
export type Hit = {p: P; inc: number; tir: boolean};
export const trace = (poly: P[], n: number, p0: P, d0: P, max = 14): {pts: P[]; hits: Hit[]; out: P | null} => {
  let p: P = p0,
    d: P = [d0[0] / Math.hypot(...d0), d0[1] / Math.hypot(...d0)];
  const pts: P[] = [p0],
    hits: Hit[] = [];
  for (let k = 0; k < max; k++) {
    let best = 1e9,
      bi = -1;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i],
        b = poly[(i + 1) % poly.length],
        ex = b[0] - a[0],
        ey = b[1] - a[1],
        den = d[0] * ey - d[1] * ex;
      if (Math.abs(den) < 1e-9) continue;
      const s = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / den,
        u = ((a[0] - p[0]) * d[1] - (a[1] - p[1]) * d[0]) / den;
      if (s > 1e-6 && u >= 0 && u <= 1 && s < best) {
        best = s;
        bi = i;
      }
    }
    if (bi < 0) break;
    const a = poly[bi],
      b = poly[(bi + 1) % poly.length];
    let nx = b[1] - a[1],
      ny = -(b[0] - a[0]);
    const nl = Math.hypot(nx, ny);
    nx /= nl;
    ny /= nl;
    const hp: P = [p[0] + d[0] * best, p[1] + d[1] * best];
    let c = d[0] * nx + d[1] * ny;
    if (c < 0) {
      nx = -nx;
      ny = -ny;
      c = -c;
    }
    const inc = Math.acos(cl(c, -1, 1)) / DEG,
      sOut = Math.sin(inc * DEG) * n;
    pts.push(hp);
    if (sOut >= 1) {
      hits.push({p: hp, inc, tir: true});
      d = [d[0] - 2 * c * nx, d[1] - 2 * c * ny];
      p = hp;
    } else {
      hits.push({p: hp, inc, tir: false});
      const tx = d[0] - c * nx,
        ty = d[1] - c * ny,
        tl = Math.hypot(tx, ty) || 1,
        co = Math.cos(Math.asin(sOut));
      return {pts, hits, out: [(tx / tl) * sOut + nx * co, (ty / tl) * sOut + ny * co]};
    }
  }
  return {pts, hits, out: null};
};
/** a brilliant cut seen from the side: table 56% of the width, crown 34.5°, pavilion 40.75° */
export const brilliant = (D: number, x = 0, y = 0): P[] => {
  const hc = (0.5 - 0.28) * D * Math.tan(34.5 * DEG),
    hp = 0.5 * D * Math.tan(40.75 * DEG);
  return [
    [x - 0.28 * D, y - hc],
    [x + 0.28 * D, y - hc],
    [x + 0.5 * D, y],
    [x, y + hp],
    [x - 0.5 * D, y],
  ];
};
export const Gem: React.FC<{t: number; poly: P[]; glass?: boolean; mood?: Mood; o?: number}> = ({t, poly, glass, mood, o = 1}) => {
  const [tl, tr, gr, pt, gl] = poly,
    cx = (tl[0] + tr[0]) / 2,
    D = gr[0] - gl[0];
  const d = poly.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join('') + 'Z';
  return (
    <g opacity={o} strokeLinejoin="round">
      <path d={d} fill={glass ? 'url(#pGlass)' : 'url(#pGem)'} stroke={INK} strokeWidth={7} />
      <path
        d={`M${gl[0]} ${gl[1]}H${gr[0]}M${tl[0]} ${tl[1]}L${cx - D * 0.12} ${gl[1]}L${tr[0]} ${tr[1]}M${cx - D * 0.12} ${gl[1]}L${pt[0]} ${pt[1]}M${cx + D * 0.12} ${gl[1]}L${pt[0]} ${pt[1]}M${tl[0]} ${tl[1]}L${cx + D * 0.12} ${gl[1]}M${tr[0]} ${tr[1]}L${cx + D * 0.3} ${gl[1]}M${tl[0]} ${tl[1]}L${cx - D * 0.3} ${gl[1]}`}
        stroke={glass ? '#7fb3a6' : '#86c3dc'}
        strokeWidth={3}
        fill="none"
        opacity={0.8}
      />
      <path d={`M${tl[0] + 20} ${tl[1] + 10}L${cx - D * 0.2} ${gl[1] - 6}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
      {mood && (
        <g transform={`translate(${cx} ${gl[1] + D * 0.1})`}>
          <Face t={t} r={D * 0.2} mood={mood} skin={glass ? '#cfeee6' : '#e6f8ff'} ink={INK} seed={4} gap={0.34} />
        </g>
      )}
    </g>
  );
};

/* ---- a glass thread: cladding outside, core inside, along a centre line ---- */
export const offset = (c: P[], k: number): P[] =>
  c.map((p, i) => {
    const a = c[Math.max(0, i - 1)],
      b = c[Math.min(c.length - 1, i + 1)],
      dx = b[0] - a[0],
      dy = b[1] - a[1],
      l = Math.hypot(dx, dy) || 1;
    return [p[0] - (dy / l) * k, p[1] + (dx / l) * k];
  });
export const tube = (c: P[], w: number): P[] => [...offset(c, -w / 2), ...offset(c, w / 2).reverse()];
/** the centre line of a thread: straight, then a gentle arc turning by `turn` degrees, then straight again */
export const bendLine = (x0: number, y0: number, l1: number, R: number, turn: number, l2: number, step = 14): P[] => {
  const out: P[] = [];
  for (let s = 0; s <= l1; s += step) out.push([x0 + s, y0]);
  const cx = x0 + l1,
    cy = y0 + R,
    T = turn * DEG,
    n = Math.max(2, Math.ceil((R * T) / step));
  for (let i = 1; i <= n; i++) {
    const g = (i / n) * T;
    out.push([cx + Math.sin(g) * R, cy - Math.cos(g) * R]);
  }
  const [ex, ey] = out[out.length - 1];
  for (let s = step; s <= l2; s += step) out.push([ex + Math.cos(T) * s, ey + Math.sin(T) * s]);
  return out;
};
export const Thread: React.FC<{t: number; c: P[]; w: number; clad?: number; o?: number; glow?: number}> = ({t, c, w, clad = 1.9, o = 1, glow = 0}) => {
  const d = (k: number) => dstr(tube(c, k)) + 'Z';
  return (
    <g opacity={o} strokeLinejoin="round">
      {glow > 0 && <path d={d(w * clad * 1.6)} fill="#bff3ff" opacity={0.25 * glow} />}
      <path d={d(w * clad)} fill="url(#pClad)" stroke={INK} strokeWidth={5} />
      <path d={d(w)} fill="url(#pCore)" stroke="#4fb6d3" strokeWidth={3} />
      <path d={dstr(offset(c, -w * clad * 0.36))} stroke="#fff" strokeWidth={w * 0.12} fill="none" opacity={0.7} strokeLinecap="round" />
      <path d={dstr(offset(c, -w * 0.28))} stroke="#fff" strokeWidth={w * 0.06} fill="none" opacity={0.8 + 0.2 * sn(t, 1.3)} strokeLinecap="round" />
    </g>
  );
};

/* ---- the sea floor's cable and its booster box ---- */
export const Cable: React.FC<{pts: P[]; w?: number; o?: number}> = ({pts, w = 30, o = 1}) => {
  const d = dstr(pts);
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
      <path d={d} stroke="#0e2a3a" strokeWidth={w + 4} opacity={0.25} transform="translate(0 14)" />
      <path d={d} stroke={INK} strokeWidth={w + 8} />
      <path d={d} stroke="#3b5f86" strokeWidth={w} />
      <path d={d} stroke="#8fb8de" strokeWidth={w * 0.25} transform={`translate(0 ${-w * 0.22})`} opacity={0.8} />
    </g>
  );
};
export const Repeater: React.FC<{t: number; x: number; y: number; s?: number; a?: number; zap?: number}> = ({t, x, y, s = 1, a = 0, zap = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={40} rx={140} ry={18} fill="#0e2a3a" opacity={0.25} />
    <path d="M-150 0Q-130 -40 -90 -40H90Q130 -40 150 0Q130 40 90 40H-90Q-130 40 -150 0Z" fill="url(#pSteel)" stroke={INK} strokeWidth={6} />
    {[-60, -20, 20, 60].map((q) => (
      <path key={q} d={`M${q} -40V40`} stroke="#6c7d8f" strokeWidth={5} />
    ))}
    <rect x={-40} y={-24} width={80} height={30} rx={8} fill="#f6b73c" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={20} r={9} fill={zap > 0.1 ? '#7dffb0' : '#2e5c48'} stroke={INK} strokeWidth={3} />
    {zap > 0 && <Glow x={0} y={20} r={60} c="#7dffb0" o={zap} />}
    <path d="M-120 -16H120" stroke="#fff" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
  </g>
);

/* ---- small helpers ---- */
export const Tick: React.FC<{t: number; a: number; x: number; y: number; s?: number}> = ({t, a, x, y, s = 50}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.35, back);
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <circle r={s} fill="#2fbf71" stroke="#fff" strokeWidth={6} />
      <path d={`M${-s * 0.45} 0L${-s * 0.1} ${s * 0.35}L${s * 0.5} ${-s * 0.35}`} stroke="#fff" strokeWidth={s * 0.22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
export const Small: React.FC<{x: number; y: number; children: string; o?: number; anchor?: any}> = ({x, y, children, o = 1, anchor = 'end'}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#ffffff" stroke={INK} strokeWidth={7} paintOrder="stroke" strokeLinejoin="round" opacity={o}>
    {children}
  </text>
);
export {blink, mixc, Txt};
