// The cast and props of "Why Did One Dead Bulb Darken the Whole Wedding?".
// People and places are painted (pictures.json). Every light, wire, supply box, charge, gate, meter and the flash are drawn here so they can act.
import React from 'react';
import {Eye, Glow, Pic, Txt, back, blink, cl, eio, eo, fontFamily, hOf, mix, mixc, pr, rnd, sc, sn, type P} from '@kit';

export const INK = '#3a1606'; // the warm dark outline of the paintings
export const NAVY = '#13234a';
export const GOLDL = '#ffd45a';
export const PINK = '#e2386f';
export const ROYAL = '#2c4fb8';
export const MARI = '#ff9d1c';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ---------- shared gradients: put one <Paint/> in every scene ---------- */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="gOn" cx=".42" cy=".38" r=".75">
      <stop offset="0" stopColor="#fffbe6" />
      <stop offset=".45" stopColor="#ffe27a" />
      <stop offset="1" stopColor="#ffa526" />
    </radialGradient>
    <radialGradient id="gDim" cx=".42" cy=".38" r=".75">
      <stop offset="0" stopColor="#ffd27a" />
      <stop offset=".5" stopColor="#e88a2c" />
      <stop offset="1" stopColor="#a4501c" />
    </radialGradient>
    <radialGradient id="gOff" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#e6e9f0" />
      <stop offset=".45" stopColor="#9aa1b6" />
      <stop offset="1" stopColor="#4c5370" />
    </radialGradient>
    <radialGradient id="gHalo">
      <stop offset="0" stopColor="#fffbe0" stopOpacity="1" />
      <stop offset=".22" stopColor="#ffd24a" stopOpacity=".75" />
      <stop offset=".55" stopColor="#ffaa22" stopOpacity=".25" />
      <stop offset="1" stopColor="#ff9a1a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="gHaloDim">
      <stop offset="0" stopColor="#ffb85a" stopOpacity=".95" />
      <stop offset=".35" stopColor="#ff8a2a" stopOpacity=".4" />
      <stop offset="1" stopColor="#ff8a2a" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="gBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".45" stopColor="#e6aa3a" />
      <stop offset="1" stopColor="#94590f" />
    </linearGradient>
    <linearGradient id="gBrassH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#94590f" />
      <stop offset=".35" stopColor="#ffe7a0" />
      <stop offset=".6" stopColor="#e0a030" />
      <stop offset="1" stopColor="#8a520c" />
    </linearGradient>
    <linearGradient id="gIvory" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf5" />
      <stop offset="1" stopColor="#efe0c4" />
    </linearGradient>
    <linearGradient id="gRoyal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5a82e6" />
      <stop offset=".5" stopColor="#2c4fb8" />
      <stop offset="1" stopColor="#172c74" />
    </linearGradient>
    <linearGradient id="gPink" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff7aa6" />
      <stop offset=".5" stopColor="#e2386f" />
      <stop offset="1" stopColor="#9c1747" />
    </linearGradient>
    <radialGradient id="gMari" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#fff2a0" />
      <stop offset=".45" stopColor="#ffb52a" />
      <stop offset="1" stopColor="#e2640c" />
    </radialGradient>
    <radialGradient id="gSand" cx=".4" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffe2c8" />
      <stop offset="1" stopColor="#e0a07a" />
    </radialGradient>
    <linearGradient id="gCopper" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd9a0" />
      <stop offset=".4" stopColor="#e08a3c" />
      <stop offset="1" stopColor="#8a3c10" />
    </linearGradient>
  </defs>
);

/* ---------- people: painted poses, faces drawn here ---------- */
export type Who = 'rohan_proud' | 'rohan_reach' | 'rohan_slump' | 'rohan_crouch' | 'ishaan_think' | 'ishaan_join' | 'horse_walk';
export type Mood = 'calm' | 'happy' | 'grin' | 'shock' | 'worry' | 'sheepish' | 'smug' | 'focus';
type Pose = {eyes: [number, number, number][]; r: number; skin: string; brow: string; mouth?: [number, number, number]; prof?: boolean};
const RB = '#24160f',
  IB = '#2a1a12';
const POSES: Record<Exclude<Who, 'horse_walk'>, Pose> = {
  rohan_proud: {eyes: [[207, 166, 1], [267, 166, 1]], r: 15, skin: '#d18d62', brow: RB, mouth: [237, 238, 54]},
  rohan_slump: {eyes: [[331, 168, 1], [395, 168, 1]], r: 15, skin: '#cf8e5f', brow: RB},
  rohan_reach: {eyes: [[286, 190, 1]], r: 12, skin: '#e2a575', brow: RB, prof: true},
  rohan_crouch: {eyes: [[224, 188, 1]], r: 12, skin: '#d29466', brow: RB, prof: true},
  ishaan_think: {eyes: [[192, 192, 1], [263, 163, 0.85]], r: 13, skin: '#e4b48c', brow: IB, mouth: [214, 263, 30]},
  ishaan_join: {eyes: [[447, 220, 1], [488, 224, 0.7]], r: 12, skin: '#dca67b', brow: IB, mouth: [458, 290, 27]},
};
const RULER = 1517; // rohan_proud, in its own pixels
const dimOf = (id: string): [number, number] => {
  const W = 1 / sc(id, 1);
  return [W, hOf(id, 1) * W];
};
const kOf = (id: Who, h: number) => (h / RULER) * (id === 'horse_walk' ? 1.45 : 1);
/** where a pixel of a pose lands on screen (feet at x,y; h = how tall Rohan would stand) */
export const at = (id: Who, x: number, y: number, h: number, px: number, py: number, flip = false, a = 0): P => {
  const [W, H] = dimOf(id),
    k = kOf(id, h),
    dx = (flip ? -1 : 1) * (px - W / 2) * k,
    dy = -(H - py) * k,
    g = (a * Math.PI) / 180;
  return [x + dx * Math.cos(g) - dy * Math.sin(g), y + dx * Math.sin(g) + dy * Math.cos(g)];
};
const Smile: React.FC<{x: number; y: number; w: number; open: number}> = ({x, y, w, open}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${-w / 2} 0Q0 ${w * 0.16} ${w / 2} 0Q${w * 0.32} ${w * 0.5 * open} 0 ${w * 0.52 * open}Q${-w * 0.32} ${w * 0.5 * open} ${-w / 2} 0Z`} fill="#5a1420" stroke="#2a0c08" strokeWidth={w * 0.05} strokeLinejoin="round" />
    <path d={`M${-w * 0.4} ${w * 0.04}Q0 ${w * 0.17} ${w * 0.4} ${w * 0.04}L${w * 0.34} ${w * 0.16 * open}Q0 ${w * 0.24 * open} ${-w * 0.34} ${w * 0.16 * open}Z`} fill="#fffaf0" />
  </g>
);
export const Actor: React.FC<{
  t: number;
  id: Who;
  x: number;
  y: number;
  h: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  flip?: boolean;
  a?: number;
  o?: number;
  seed?: number;
  sq?: string; // the colour of Rohan's pocket square
  shut?: number;
  chew?: number; // the horse's marigold, 0 = none
  sy?: number; // squash and stretch
}> = ({t, id, x, y, h, mood = 'calm', lx = 0, ly = 0, flip, a = 0, o = 1, seed = 0.3, sq, shut = 0, chew = 0, sy = 1}) => {
  if (o <= 0) return null;
  const [W, H] = dimOf(id),
    k = kOf(id, h),
    br = 1 + sn(t, 3.1, seed) * 0.004;
  const P = id === 'horse_walk' ? null : POSES[id];
  const sh = mood === 'shock',
    hap = mood === 'happy',
    wo = mood === 'worry' || mood === 'sheepish',
    sl = mood === 'smug',
    fo = mood === 'focus';
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * br * sy}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      {P &&
        P.eyes.map(([ex, ey, s], i) => {
          const r = P.r * s * (sh ? 1.2 : 1),
            d = P.eyes.length > 1 ? (i === 0 ? -1 : 1) : 1;
          return (
            <Eye
              key={i}
              x={ex}
              y={ey}
              r={r}
              ry={r * (P.prof ? 1.15 : 1.25)}
              lx={lx}
              ly={ly}
              p={sh ? 0.42 : 0.62}
              lid={sl ? 0.45 : fo ? 0.3 : mood === 'sheepish' ? 0.25 : 0}
              skin={P.skin}
              closed={hap ? 1 : Math.max(shut, blink(t, seed * 7))}
              happy={hap}
              brow={[sh ? 0.75 : wo ? 0.55 : 0.42, wo ? d * 16 : sl ? d * -10 : fo ? d * -8 : d * 3, 0]}
              bc={P.brow}
              line="#2a140c"
              w="#fffaf0"
              pc="#21120c"
            />
          );
        })}
      {P && P.mouth && (() => {
        const [mx, my, mw] = P.mouth;
        if (mood === 'grin' || mood === 'happy') return <Smile x={mx} y={my} w={mw} open={mood === 'grin' ? 1 : 0.7} />;
        if (sh) return <ellipse cx={mx} cy={my + mw * 0.12} rx={mw * 0.16} ry={mw * 0.22} fill="#5a1420" stroke="#2a0c08" strokeWidth={2} />;
        // a lip-coloured edge under the line, so the mouth reads on a beard too
        const line = (d: string) => (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={d} stroke="#f2b49c" strokeWidth={mw * 0.2} />
            <path d={d} stroke="#5a1c18" strokeWidth={mw * 0.085} />
          </g>
        );
        if (wo) return line(`M${mx - mw * 0.4} ${my + 3}q${mw * 0.13} ${-mw * 0.16} ${mw * 0.27} 0t${mw * 0.27} 0t${mw * 0.27} 0`);
        if (sl) return line(`M${mx - mw * 0.35} ${my}Q${mx + mw * 0.1} ${my + mw * 0.2} ${mx + mw * 0.42} ${my - mw * 0.12}`);
        return line(`M${mx - mw * 0.3} ${my}Q${mx} ${my + mw * 0.16} ${mx + mw * 0.3} ${my}`);
      })()}
      {sq && (id === 'rohan_proud' || id === 'rohan_slump') && (() => {
        const [px, py] = id === 'rohan_proud' ? [328, 446] : [459, 425];
        return (
          <g transform={`translate(${px} ${py})`} stroke="#2a140c" strokeWidth={2.5} strokeLinejoin="round">
            <path d="M-28 6L-18 -18L-6 0L6 -22L20 -2L28 6Z" fill={sq} />
            <path d="M-18 -18L-12 2M6 -22L4 2" stroke="#fff" strokeOpacity=".5" fill="none" />
          </g>
        );
      })()}
      {id === 'horse_walk' && (
        <g>
          {/* a slow, deadpan blink */}
          {Math.max(shut, blink(t * 0.7, seed * 5)) > 0.05 && (
            <g>
              <ellipse cx={154} cy={356} rx={27} ry={18 * Math.max(shut, blink(t * 0.7, seed * 5))} fill="#f3efe9" />
              <path d={`M128 ${356 + 2}Q154 ${364} 180 ${354}`} stroke="#5a4a44" strokeWidth={3.5} fill="none" opacity={Math.max(shut, blink(t * 0.7, seed * 5))} strokeLinecap="round" />
            </g>
          )}
          {chew > 0 && (
            <g transform={`translate(${62 + sn(t, 0.6) * 2} ${612 + Math.abs(sn(t, 0.55)) * 5}) rotate(${-20 + sn(t, 0.55) * 8}) scale(${chew * 1.7})`}>
              <path d="M4 -4L40 -26" stroke="#3f8a2a" strokeWidth={6} strokeLinecap="round" />
              <ellipse cx={30} cy={-34} rx={14} ry={7} fill="#4fa53a" stroke="#255a18" strokeWidth={2} transform="rotate(-30 30 -34)" />
              {[...Array(12)].map((_, i) => (
                <ellipse key={i} cx={46 + Math.cos(i * 0.52) * 14} cy={-30 + Math.sin(i * 0.52) * 14} rx={11} ry={7} fill={i % 2 ? '#ff9d1c' : '#ffb83a'} stroke="#b4500a" strokeWidth={2} transform={`rotate(${i * 30} ${46 + Math.cos(i * 0.52) * 14} ${-30 + Math.sin(i * 0.52) * 14})`} />
              ))}
              <circle cx={46} cy={-30} r={9} fill="#e86a0c" stroke="#b4500a" strokeWidth={2} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};
/** a soft shadow on the floor under a person or a thing */
export const Shadow: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => (
  <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.07} fill="#5a2a3a" opacity={o} />
);

/* ---------- paths: a list of points that things can travel along ---------- */
export type Path = {pts: P[]; cum: number[]; len: number; closed: boolean};
export const mkPath = (pts: P[], closed = false): Path => {
  const p = closed ? [...pts, pts[0]] : pts,
    cum = [0];
  for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  return {pts: p, cum, len: cum[cum.length - 1], closed};
};
/** the point u pixels along a path, and its direction in degrees */
export const along = (pa: Path, u0: number): [number, number, number] => {
  const L = pa.len;
  let u = pa.closed ? ((u0 % L) + L) % L : cl(u0, 0, L);
  let lo = 0,
    hi = pa.cum.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (pa.cum[m] <= u) lo = m;
    else hi = m;
  }
  const a = pa.pts[lo],
    b = pa.pts[hi],
    q = (u - pa.cum[lo]) / Math.max(1e-6, pa.cum[hi] - pa.cum[lo]);
  return [mix(a[0], b[0], q), mix(a[1], b[1], q), (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI];
};
export const dOf = (pa: Path) => 'M' + pa.pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
/** a wire hung between anchors, sagging by `sag` in the middle of every span */
export const swag = (anchors: P[], sag: number, steps = 18): Path => {
  const pts: P[] = [];
  for (let i = 0; i < anchors.length - 1; i++) {
    const [ax, ay] = anchors[i],
      [bx, by] = anchors[i + 1],
      s = sag * (Math.hypot(bx - ax, by - ay) / 300);
    for (let j = i ? 1 : 0; j <= steps; j++) {
      const q = j / steps;
      pts.push([mix(ax, bx, q), mix(ay, by, q) + 4 * s * q * (1 - q)]);
    }
  }
  return mkPath(pts);
};
/** a rounded rectangle as a closed path, clockwise from the top-left */
export const roundRect = (x: number, y: number, w: number, h: number, r: number): Path => {
  const pts: P[] = [],
    arc = (cx: number, cy: number, a0: number) => {
      for (let i = 0; i <= 8; i++) {
        const g = a0 + (i / 8) * (Math.PI / 2);
        pts.push([cx + Math.cos(g) * r, cy + Math.sin(g) * r]);
      }
    };
  arc(x + w - r, y + r, -Math.PI / 2);
  arc(x + w - r, y + h - r, 0);
  arc(x + r, y + h - r, Math.PI / 2);
  arc(x + r, y + r, Math.PI);
  return mkPath(pts, true);
};

/* ---------- one fairy bulb, hanging from the wire at x,y ---------- */
export const Bulb: React.FC<{x: number; y: number; r?: number; on?: number; dim?: boolean; dead?: number; a?: number; halo?: boolean; snap?: number}> = ({
  x,
  y,
  r = 12,
  on = 0,
  dim,
  dead = 0,
  a = 0,
  halo = true,
  snap = 0,
}) => {
  const lit = on * (1 - dead);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      {halo && lit > 0.02 && <circle cy={r * 1.9} r={r * (dim ? 3.4 : 5.2)} fill={dim ? 'url(#gHaloDim)' : 'url(#gHalo)'} opacity={cl(lit * (dim ? 2 : 1.2))} />}
      <rect x={-r * 0.42} y={-r * 0.2} width={r * 0.84} height={r * 0.95} rx={r * 0.15} fill="url(#gBrassH)" stroke={INK} strokeWidth={r * 0.11} />
      <path d={`M${-r * 0.42} ${r * 0.7}Q${-r * 0.95} ${r * 1.3} ${-r * 0.8} ${r * 2.1}Q${-r * 0.6} ${r * 2.9} 0 ${r * 3}Q${r * 0.6} ${r * 2.9} ${r * 0.8} ${r * 2.1}Q${r * 0.95} ${r * 1.3} ${r * 0.42} ${r * 0.7}Z`} fill="url(#gOff)" stroke={INK} strokeWidth={r * 0.11} />
      {lit > 0.01 && (
        <path d={`M${-r * 0.42} ${r * 0.7}Q${-r * 0.95} ${r * 1.3} ${-r * 0.8} ${r * 2.1}Q${-r * 0.6} ${r * 2.9} 0 ${r * 3}Q${r * 0.6} ${r * 2.9} ${r * 0.8} ${r * 2.1}Q${r * 0.95} ${r * 1.3} ${r * 0.42} ${r * 0.7}Z`} fill={dim ? 'url(#gDim)' : 'url(#gOn)'} opacity={cl(lit * 2.2)} />
      )}
      {/* the filament: a little coil; a dead one has a gap */}
      {dead > 0 ? (
        <g stroke={mixc('#6a5040', '#fff4b0', lit)} strokeWidth={r * 0.12} fill="none" strokeLinecap="round">
          <path d={`M${-r * 0.2} ${r * 0.8}L${-r * 0.3} ${r * 1.6}l${r * 0.14} ${r * 0.18 + snap * r * 0.3}`} />
          <path d={`M${r * 0.2} ${r * 0.8}L${r * 0.3} ${r * 1.6}l${-r * 0.1} ${r * 0.24 + snap * r * 0.4}`} />
        </g>
      ) : (
        <path d={`M${-r * 0.2} ${r * 0.8}L${-r * 0.3} ${r * 1.6}q${r * 0.1} ${-r * 0.2} ${r * 0.2} 0t${r * 0.2} 0t${r * 0.2} 0L${r * 0.2} ${r * 0.8}`} stroke={mixc('#6a5040', '#fffbe0', lit)} strokeWidth={r * 0.12} fill="none" strokeLinecap="round" />
      )}
      <ellipse cx={-r * 0.38} cy={r * 1.55} rx={r * 0.14} ry={r * 0.42} fill="#fff" opacity=".8" transform={`rotate(14 ${-r * 0.38} ${r * 1.55})`} />
    </g>
  );
};

/** a string of bulbs in a single line (series): one wire, bulbs hanging from it */
export const Strand: React.FC<{
  t: number;
  pa: Path;
  n: number;
  r?: number;
  on: number | ((i: number) => number);
  dim?: boolean;
  dead?: number[];
  reveal?: number; // 0..1: how much of the string has been hung yet
  seed?: number;
  wire?: string;
  halo?: boolean;
  flick?: number;
}> = ({t, pa, n, r = 12, on, dim, dead = [], reveal = 1, seed = 0, wire = '#2d5a2a', halo = true, flick = 0}) => {
  const show = pa.len * reveal;
  const cut = mkPath(pa.pts.filter((_, i) => pa.cum[i] <= show + 1));
  return (
    <g>
      {cut.pts.length > 1 && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={dOf(cut)} stroke="#1a2a14" strokeWidth={r * 0.42} />
          <path d={dOf(cut)} stroke={wire} strokeWidth={r * 0.22} />
        </g>
      )}
      {[...Array(n)].map((_, i) => {
        const u = ((i + 0.5) / n) * pa.len;
        if (u > show) return null;
        const [x, y] = along(pa, u),
          v = typeof on === 'number' ? on : on(i),
          f = flick ? 1 - flick * cl(Math.sin(t * 23 + i * 1.7) * 0.6 + rnd(Math.floor(t * 9) + i) * 0.7 - 0.2) : 1;
        return <Bulb key={i} x={x} y={y + r * 0.1} r={r} on={v * f * (0.93 + 0.07 * sn(t, 1.3 + rnd(i + seed), rnd(i * 3 + seed)))} dim={dim} dead={dead.includes(i) ? 1 : 0} a={sn(t, 2.6, rnd(i + seed)) * 4} halo={halo} />;
      })}
    </g>
  );
};
/** a ladder string (parallel): two long wires, and every bulb on its own little bridge between them */
export const Ladder: React.FC<{
  t: number;
  pa: Path;
  gap?: number;
  n: number;
  r?: number;
  on: number | ((i: number) => number);
  dead?: number[];
  reveal?: number;
  rungs?: number; // 0..1: how many bridges are made yet
  seed?: number;
  flow?: number; // dots of current running along the wires, by distance moved
}> = ({t, pa, gap = 44, n, r = 11, on, dead = [], reveal = 1, rungs = 1, seed = 0, flow}) => {
  const show = pa.len * reveal,
    top = mkPath(pa.pts.filter((_, i) => pa.cum[i] <= show + 1)),
    bot = mkPath(top.pts.map(([x, y]) => [x, y + gap] as P));
  return (
    <g>
      {top.pts.length > 1 &&
        [top, bot].map((q, k) => (
          <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={dOf(q)} stroke="#4a1030" strokeWidth={r * 0.46} />
            <path d={dOf(q)} stroke="#c2275e" strokeWidth={r * 0.24} />
          </g>
        ))}
      {[...Array(n)].map((_, i) => {
        const u = ((i + 0.5) / n) * pa.len;
        if (u > show || i / n >= rungs) return null;
        const [x, y] = along(pa, u),
          v = typeof on === 'number' ? on : on(i),
          d = dead.includes(i);
        return (
          <g key={i}>
            <path d={`M${x} ${y}V${y + gap}`} stroke="#4a1030" strokeWidth={r * 0.36} strokeLinecap="round" />
            <path d={`M${x} ${y}V${y + gap}`} stroke="#c2275e" strokeWidth={r * 0.18} strokeLinecap="round" />
            <circle cx={x} cy={y} r={r * 0.22} fill={GOLDL} stroke={INK} strokeWidth={1.5} />
            <circle cx={x} cy={y + gap} r={r * 0.22} fill={GOLDL} stroke={INK} strokeWidth={1.5} />
            <g transform={`translate(${x + r * 0.55} ${y + gap * 0.5 - r * 1.2})`}>
              <Bulb x={0} y={0} r={r} on={v * (0.94 + 0.06 * sn(t, 1.5 + rnd(i + seed), rnd(i * 5)))} dead={d ? 1 : 0} a={sn(t, 2.4, rnd(i + seed)) * 3} />
            </g>
          </g>
        );
      })}
      {flow !== undefined &&
        top.pts.length > 1 &&
        [...Array(Math.ceil(top.len / 60))].map((_, i) => {
          const u = (((i * 60 + flow) % top.len) + top.len) % top.len,
            [x, y] = along(top, u),
            [x2, y2] = along(bot, top.len - u);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={r * 0.34} fill="#ffe27a" stroke={INK} strokeWidth={1.4} />
              <circle cx={x2} cy={y2} r={r * 0.34} fill="#ffe27a" stroke={INK} strokeWidth={1.4} />
            </g>
          );
        })}
    </g>
  );
};

/* ---------- the supply: a brass box with a big switch. It always says ON or OFF ---------- */
export const Supply: React.FC<{t: number; x: number; y: number; s?: number; on: number; plug?: number}> = ({t, x, y, s = 1, on, plug = 1}) => {
  const lit = on > 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={4} rx={140} ry={16} fill="#5a2a3a" opacity=".3" />
      {/* the cable to the wall */}
      <path d={`M-96 -20Q-170 -10 ${-210 - (1 - plug) * 40} ${-6 + (1 - plug) * 10}`} stroke="#1c1c26" strokeWidth={11} fill="none" strokeLinecap="round" />
      <g transform={`translate(${-218 - (1 - plug) * 40} ${-8 + (1 - plug) * 10}) rotate(${(1 - plug) * 20})`}>
        <rect x={-26} y={-16} width={30} height={32} rx={6} fill="#f6f1e6" stroke={INK} strokeWidth={3} />
        {[-7, 7].map((d) => (
          <rect key={d} x={-40} y={d - 3} width={16} height={6} rx={2} fill="url(#gBrass)" stroke={INK} strokeWidth={1.5} />
        ))}
      </g>
      <rect x={-110} y={-200} width={220} height={200} rx={18} fill="url(#gBrass)" stroke={INK} strokeWidth={5} />
      <path d="M-110 -190Q-110 -250 0 -262Q110 -250 110 -190Z" fill="url(#gBrass)" stroke={INK} strokeWidth={5} />
      <circle cy={-268} r={12} fill="url(#gBrass)" stroke={INK} strokeWidth={4} />
      <path d="M-86 -186Q-80 -232 0 -240Q80 -232 86 -186" stroke="#fff3c0" strokeWidth={5} fill="none" opacity=".7" />
      <rect x={-84} y={-176} width={168} height={92} rx={12} fill="url(#gIvory)" stroke={INK} strokeWidth={4} />
      <text x={0} y={-112} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={54} fill={lit ? '#1f9a4a' : '#d22e3a'}>
        {lit ? 'ON' : 'OFF'}
      </text>
      <circle cx={-60} cy={-40} r={16} fill={lit ? '#5dff8a' : '#5a2a2a'} stroke={INK} strokeWidth={3} />
      {lit && <circle cx={-60} cy={-40} r={34} fill="#7dffaa" opacity={0.35 + 0.1 * sn(t, 0.8)} />}
      <circle cx={-60} cy={-40} r={6} fill="#fff" opacity=".6" />
      {/* the lever: up is ON */}
      <rect x={-6} y={-62} width={88} height={40} rx={14} fill="#3a2a22" stroke={INK} strokeWidth={3} />
      <g transform={`translate(38 -42) rotate(${mix(55, -55, on)})`}>
        <rect x={-7} y={-58} width={14} height={58} rx={6} fill="url(#gBrassH)" stroke={INK} strokeWidth={3} />
        <circle cy={-62} r={15} fill={lit ? '#2fbf5f' : '#e8404a'} stroke={INK} strokeWidth={3.5} />
        <circle cx={-5} cy={-67} r={5} fill="#fff" opacity=".6" />
      </g>
      {/* where the strings plug in */}
      <rect x={96} y={-80} width={30} height={44} rx={6} fill="url(#gBrassH)" stroke={INK} strokeWidth={3} />
    </g>
  );
};
/** a small switch on one branch of a parallel string */
export const Branch: React.FC<{x: number; y: number; s?: number; on: number}> = ({x, y, s = 1, on}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-60} y={-30} width={120} height={60} rx={14} fill="url(#gIvory)" stroke={INK} strokeWidth={4} />
    <rect x={-48} y={-18} width={30} height={36} rx={8} fill="#3a2a22" />
    <rect x={-45} y={on > 0.5 ? -15 : 0} width={24} height={16} rx={5} fill={on > 0.5 ? '#2fbf5f' : '#e8404a'} stroke={INK} strokeWidth={2} />
    <text x={18} y={10} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={27} fill={on > 0.5 ? '#1f9a4a' : '#d22e3a'}>
      {on > 0.5 ? 'ON' : 'OFF'}
    </text>
  </g>
);
/** the plug where two strings meet; open = how far apart */
export const Join: React.FC<{x: number; y: number; s?: number; open: number; a?: number}> = ({x, y, s = 1, open, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <g transform={`translate(${-open * 60} 0)`}>
      <path d="M-200 0H-40" stroke="#1a2a14" strokeWidth={14} strokeLinecap="round" />
      <path d="M-200 0H-40" stroke="#2d5a2a" strokeWidth={7} strokeLinecap="round" />
      <rect x={-46} y={-20} width={44} height={40} rx={8} fill="#f6f1e6" stroke={INK} strokeWidth={4} />
      {[-8, 8].map((d) => (
        <rect key={d} x={-4} y={d - 4} width={24} height={8} rx={3} fill="url(#gBrass)" stroke={INK} strokeWidth={2} />
      ))}
    </g>
    <g transform={`translate(${open * 60} 0)`}>
      <path d="M40 0H200" stroke="#1a2a14" strokeWidth={14} strokeLinecap="round" />
      <path d="M40 0H200" stroke="#2d5a2a" strokeWidth={7} strokeLinecap="round" />
      <rect x={2} y={-24} width={48} height={48} rx={8} fill="#f6f1e6" stroke={INK} strokeWidth={4} />
      {[-8, 8].map((d) => (
        <rect key={d} x={6} y={d - 3} width={10} height={6} rx={2} fill="#3a2a22" />
      ))}
    </g>
  </g>
);

/* ---------- a charge: one dancer of the wedding procession ---------- */
const HATS = [PINK, ROYAL, '#2a9a7a', '#ffcf3a', '#8a3ad2', '#e8504a'];
export const Dancer: React.FC<{t: number; x: number; y: number; r?: number; seed?: number; mode?: 'dance' | 'freeze' | 'walk' | 'squeeze'; look?: number; o?: number; pace?: number}> = ({
  t,
  x,
  y,
  r = 22,
  seed = 0,
  mode = 'dance',
  look = 0.6,
  o = 1,
  pace = 1,
}) => {
  if (o <= 0 || r <= 0.5) return null;
  const fr = mode === 'freeze',
    ph = t * 5.2 * pace + rnd(seed) * 6.28,
    hop = fr ? 0 : mode === 'dance' ? Math.abs(Math.sin(ph)) * 7 : Math.abs(Math.sin(ph)) * 3,
    arm = fr ? 1 : mode === 'dance' ? 0.6 + 0.4 * Math.sin(ph * 1.0 + 1) : mode === 'squeeze' ? -0.4 : 0.15 * Math.sin(ph),
    hat = HATS[Math.floor(rnd(seed * 3.1 + 1) * HATS.length)],
    shut = fr ? 0 : blink(t, rnd(seed) * 3);
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 22})`} opacity={o}>
      <ellipse cy={2} rx={17} ry={4} fill="#5a2a1a" opacity=".3" />
      <g transform={`translate(0 ${-hop}) rotate(${fr ? 0 : sn(t, 0.9 / pace, rnd(seed)) * 8})`}>
        {[-1, 1].map((d) => (
          <path key={'l' + d} d={`M${d * 6} -8L${d * 7 + (fr ? 0 : Math.sin(ph + (d > 0 ? 3.1 : 0)) * 4)} ${-1 + hop * 0}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        ))}
        {[-1, 1].map((d) => {
          const hx = d * (22 + (fr ? 6 : 0)),
            hy = -24 - arm * 22;
          return (
            <g key={'a' + d}>
              <path d={`M${d * 14} -24Q${d * 22} -24 ${hx} ${hy}`} stroke={INK} strokeWidth={3.6} fill="none" strokeLinecap="round" />
              <circle cx={hx} cy={hy} r={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
            </g>
          );
        })}
        <circle cy={-24} r={17} fill="url(#gMari)" stroke={INK} strokeWidth={2.4} />
        <ellipse cx={-6} cy={-33} rx={5} ry={2.6} fill="#fff" opacity=".75" transform="rotate(-24 -6 -33)" />
        {/* a little safa (turban) with a feather */}
        <path d="M-15 -32Q-14 -48 0 -48Q14 -48 15 -32Q0 -37 -15 -32Z" fill={hat} stroke={INK} strokeWidth={2} />
        <path d="M-12 -36Q0 -42 12 -36" stroke="#fff" strokeOpacity=".5" strokeWidth={2} fill="none" />
        <path d={`M6 -46Q${10 + sn(t, 0.7, rnd(seed)) * 2} -58 ${4 + sn(t, 0.7, rnd(seed)) * 3} -62`} stroke={GOLDL} strokeWidth={3} fill="none" strokeLinecap="round" />
        {[-5.5, 5.5].map((d) =>
          shut > 0.6 ? (
            <path key={d} d={`M${d - 3} -24q3 2 6 0`} stroke={INK} strokeWidth={2} fill="none" />
          ) : (
            <g key={d}>
              <ellipse cx={d} cy={-24} rx={fr ? 4.4 : 3.6} ry={fr ? 5.2 : 4.4} fill="#fff" stroke={INK} strokeWidth={1} />
              <circle cx={d + look * 1.6} cy={-23.5} r={2.2} fill={INK} />
            </g>
          ),
        )}
        {fr ? <ellipse cy={-14} rx={2.6} ry={3.4} fill={INK} /> : <path d="M-5 -16Q0 -11 5 -16" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />}
      </g>
    </g>
  );
};

/* ---------- a brass meter with a needle ---------- */
export const Dial: React.FC<{t: number; x: number; y: number; s?: number; v: number; label?: string; shake?: number}> = ({t, x, y, s = 1, v, label = 'I', shake = 0}) => {
  const g = mix(-60, 60, cl(v)) + shake * sn(t, 0.13) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-92} y={-92} width={184} height={150} rx={24} fill="url(#gBrass)" stroke={INK} strokeWidth={5} />
      <path d="M-74 22A80 80 0 0 1 74 22Z" fill="url(#gIvory)" stroke={INK} strokeWidth={3} />
      <path d="M-70 18A76 76 0 0 1 70 18" fill="none" />
      {[...Array(7)].map((_, i) => {
        const a = ((-60 + i * 20) * Math.PI) / 180;
        return <path key={i} d={`M${Math.sin(a) * 52} ${22 - Math.cos(a) * 52}L${Math.sin(a) * 64} ${22 - Math.cos(a) * 64}`} stroke={INK} strokeWidth={i % 3 ? 2.5 : 4} />;
      })}
      <g transform={`translate(0 22) rotate(${g})`}>
        <path d="M-4 0L0 -66L4 0Z" fill="#d22e3a" stroke="#7a1018" strokeWidth={1.5} />
      </g>
      <circle cy={22} r={8} fill="url(#gBrass)" stroke={INK} strokeWidth={3} />
      <Txt x={0} y={-36} s={34} c={NAVY}>
        {label}
      </Txt>
    </g>
  );
};

/* ---------- a gate the procession must squeeze through: one bulb ---------- */
export const Gate: React.FC<{t: number; x: number; y: number; s?: number; w?: number; on: number; dead?: number; dim?: boolean; label?: string}> = ({t, x, y, s = 1, w = 60, on, dead = 0, dim, label}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={4} rx={w + 90} ry={14} fill="#5a2a3a" opacity=".25" />
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * (w / 2 + 26)} 0)`}>
        <rect x={-26} y={-250} width={52} height={250} rx={6} fill="url(#gSand)" stroke={INK} strokeWidth={4} />
        <rect x={-34} y={-20} width={68} height={22} rx={4} fill="url(#gBrass)" stroke={INK} strokeWidth={3} />
        <rect x={-34} y={-262} width={68} height={20} rx={4} fill="url(#gBrass)" stroke={INK} strokeWidth={3} />
        <path d="M-12 -220V-40" stroke="#fff" strokeOpacity=".4" strokeWidth={6} strokeLinecap="round" />
        <circle cy={-140} r={9} fill={MARI} stroke={INK} strokeWidth={2} />
      </g>
    ))}
    <path d={`M${-w / 2 - 52} -262Q${-w / 2 - 52} -340 0 -360Q${w / 2 + 52} -340 ${w / 2 + 52} -262Z`} fill="url(#gPink)" stroke={INK} strokeWidth={4} />
    <path d={`M${-w / 2 - 30} -272Q${-w / 2 - 30} -326 0 -340Q${w / 2 + 30} -326 ${w / 2 + 30} -272`} stroke={GOLDL} strokeWidth={5} fill="none" />
    <Bulb x={0} y={-302} r={20} on={on} dead={dead} dim={dim} />
    {label && (
      <Txt x={0} y={-380} s={40} c={NAVY}>
        {label}
      </Txt>
    )}
  </g>
);

/* ---------- the photographer's camera and flash, on stands ---------- */
export const Flash: React.FC<{t: number; x: number; y: number; s?: number; pops: number[]}> = ({t, x, y, s = 1, pops}) => {
  const f = pops.reduce((m, p) => Math.max(m, t >= p && t < p + 0.5 ? 1 - (t - p) / 0.5 : 0), 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={4} rx={190} ry={20} fill="#5a2a3a" opacity=".3" />
      {/* the umbrella flash */}
      <g transform="translate(-120 0)">
        <path d="M0 0L0 -560M-60 0L0 -140L60 0" stroke="#2a2a33" strokeWidth={9} fill="none" />
        <g transform="translate(0 -560) rotate(-28)">
          <path d="M-150 -10Q0 -150 150 -10Z" fill="#f4f6fa" stroke="#4a4f60" strokeWidth={5} />
          {[-100, -50, 0, 50, 100].map((q) => (
            <path key={q} d={`M0 -4L${q * 1.3} ${-10 - (150 - Math.abs(q)) * 0.75}`} stroke="#b9c0d0" strokeWidth={3} />
          ))}
          <path d="M0 -4V40" stroke="#2a2a33" strokeWidth={7} />
          <rect x={-26} y={36} width={52} height={34} rx={6} fill="#2a2a33" />
          <rect x={-18} y={64} width={36} height={14} rx={4} fill={f > 0 ? '#fff' : '#cfd6e6'} />
        </g>
      </g>
      {/* the camera on its tripod */}
      <g transform="translate(90 0)">
        <path d="M0 -330L-70 0M0 -330L70 0M0 -330L0 0" stroke="#2a2a33" strokeWidth={8} fill="none" />
        <rect x={-62} y={-410} width={124} height={84} rx={12} fill="#2c2f3a" stroke="#14151c" strokeWidth={4} />
        <rect x={-30} y={-428} width={44} height={22} rx={5} fill="#3c4050" stroke="#14151c" strokeWidth={3} />
        <circle cx={-6} cy={-368} r={30} fill="#1a1c24" stroke="#5c6070" strokeWidth={6} />
        <circle cx={-12} cy={-374} r={10} fill="#8fb0ff" opacity=".7" />
        <circle cx={44} cy={-398} r={6} fill="#e8404a" />
      </g>
      {f > 0 && (
        <g transform="translate(-120 -560)" style={{mixBlendMode: 'screen'}}>
          <circle r={260 * f + 80} fill="#ffffff" opacity={0.85 * f} />
          {[...Array(10)].map((_, i) => (
            <path key={i} d={`M0 0L${Math.cos(i * 0.63) * 600 * f} ${Math.sin(i * 0.63) * 600 * f}`} stroke="#fff" strokeWidth={14 * f} opacity={0.8 * f} />
          ))}
        </g>
      )}
    </g>
  );
};
/** the white of a camera flash over the whole picture */
export const flashAt = (t: number, pops: number[]) => pops.reduce((m, p) => Math.max(m, t >= p && t < p + 0.4 ? (1 - (t - p) / 0.4) ** 2 : 0), 0);

/* ---------- small things ---------- */
export const Stopwatch: React.FC<{t: number; x: number; y: number; s?: number; k: number}> = ({t, x, y, s = 1, k}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 1.2) * 4})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={-18} y={-128} width={36} height={22} rx={6} fill="url(#gBrass)" />
    <circle r={104} fill="url(#gBrass)" />
    <circle r={84} fill="#fffaf0" strokeWidth={4} />
    <path d={`M0 0L0 -76A76 76 0 ${k > 0.5 ? 1 : 0} 1 ${Math.sin(k * Math.PI * 2) * 76} ${-Math.cos(k * Math.PI * 2) * 76}Z`} fill="#ffcf5a" stroke="none" />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-3} y={-80} width={6} height={i % 3 ? 10 : 18} rx={2} fill={NAVY} stroke="none" transform={`rotate(${i * 30})`} />
    ))}
    <rect x={-5} y={-70} width={10} height={76} rx={5} fill="#d22e3a" strokeWidth={2.5} transform={`rotate(${k * 360})`} />
    <circle r={10} fill={NAVY} stroke="none" />
  </g>
);
/** thought dots rising from a head: p = how many have risen (0..3) */
export const Hmm: React.FC<{t: number; x: number; y: number; p: number; s?: number}> = ({t, x, y, p, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => {
      const q = cl(p - i);
      if (q <= 0) return null;
      return <circle key={i} cx={i * 26 + sn(t, 2.2, i * 0.3) * 3} cy={-i * 46 - eo(q) * 20} r={(10 + i * 6) * back(q)} fill="#fffaf0" stroke={NAVY} strokeWidth={4} />;
    })}
  </g>
);
/** petals drifting down through the air */
export const Petals: React.FC<{t: number; n?: number; o?: number; seed?: number; v?: number}> = ({t, n = 26, o = 1, seed = 0, v = 1}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const H = 1300,
        y = ((rnd(i * 3 + seed) * H + t * (50 + 40 * rnd(i)) * v) % H) - 110,
        x = rnd(i * 7 + seed) * 2000 - 40 + sn(t, 3 + rnd(i) * 2, rnd(i * 5)) * 60;
      return <ellipse key={i} rx={11} ry={6} fill={i % 3 === 0 ? '#ff9d1c' : i % 3 === 1 ? '#ff5d8f' : '#ffd23a'} stroke="#a0402a" strokeWidth={1.2} transform={`translate(${x} ${y}) rotate(${t * 120 * (rnd(i * 4) - 0.4) + i * 50})`} />;
    })}
  </g>
);
/** a big soft bokeh of warm lights, for the evening shots */
export const Bokeh: React.FC<{t: number; n?: number; o?: number; seed?: number; y0?: number; y1?: number}> = ({t, n = 14, o = 0.35, seed = 0, y0 = 0, y1 = 1080}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => (
      <circle key={i} cx={rnd(i + seed) * 1920 + sn(t, 9, i * 0.1) * 30} cy={mix(y0, y1, rnd(i * 5 + seed))} r={30 + rnd(i * 3 + seed) * 60} fill="url(#gHalo)" opacity={0.5 + 0.5 * Math.abs(sn(t, 4 + rnd(i) * 3, rnd(i * 2)))} />
    ))}
  </g>
);
/** a card with a word, for the few words on screen */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; bg?: string; r?: number; children: string}> = ({
  t,
  a,
  b = 1e9,
  x,
  y,
  s = 56,
  c = NAVY,
  bg = '#fffaf0',
  r = 0,
  children,
}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, eio)),
    w = [...children].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.92 : /[iIl.,:!' ]/.test(ch) ? 0.34 : /[A-Z0-9]/.test(ch) ? 0.72 : 0.6), 0) * s + s * 1.1;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-s * 0.82 + 8} width={w} height={s * 1.64} rx={s * 0.4} fill="#5a2a3a" opacity=".25" />
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.64} rx={s * 0.4} fill={bg} stroke={INK} strokeWidth={4} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
/** small grey-free note in a corner, e.g. "not to scale" */
export const Note: React.FC<{t: number; a: number; b?: number; x?: number; y?: number; children: string}> = ({t, a, b = 1e9, x = 1840, y = 1020, children}) => {
  if (t < a || t > b) return null;
  const o = pr(t, a, a + 0.4) * (1 - pr(t, b - 0.3, b));
  const w = children.length * 20.5 + 44;
  return (
    <g opacity={o}>
      <rect x={x - w} y={y - 42} width={w} height={58} rx={29} fill="#fffaf0" opacity=".88" />
      <text x={x - w / 2} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={36} fill={NAVY}>
        {children}
      </text>
    </g>
  );
};
export {Glow};
