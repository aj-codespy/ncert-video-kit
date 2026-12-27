// The cast, props and sets of "How Do You Add Two Squares of Barfi?". People and places are painted; barfi, trays, ropes and every square are drawn here, exactly.
import React from 'react';
import {Eye, Glow, Pic, Place, Spark, Txt, back, blink, cl, fontFamily, hOf, mix, pr, rnd, sc, sn, type View} from '@kit';

export const INK = '#4a2316'; // the warm dark outline of the painted pictures
export const NAVY = '#1d2350';
export const ROSE = '#f28aa8',
  PISTA = '#a9cf6a',
  SAFFRON = '#ff9f1c',
  GOLDL = '#ffd23a',
  PURPLE = '#6b3fa0';
export type P = [number, number];
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/* ---------- people ---------- */
export type Mood = 'calm' | 'happy' | 'laugh' | 'shock' | 'sour' | 'sly' | 'worry' | 'talk' | 'shout';
type Pose = {k: number; f: P; gap: number; er: number; tilt?: number; brow?: boolean; mouth?: boolean; skin: string; bc: string};
const PIHU = {skin: '#d99160', bc: '#2a1a14'},
  AUNTY = {skin: '#d99062', bc: '#4b4048'},
  UNCLE = {skin: '#d98e65', bc: '#1f1612', brow: false, mouth: false};
export const POSES = {
  pihu_think: {k: 0.8, f: [187, 206], gap: 44, er: 17, ...PIHU},
  pihu_draw: {k: 0.92, f: [664, 246], gap: 34, er: 15, tilt: 22, ...PIHU},
  pihu_cut: {k: 0.8, f: [543, 200], gap: 44, er: 17, ...PIHU},
  pihu_point: {k: 0.8, f: [307, 196], gap: 42, er: 17, tilt: -5, ...PIHU},
  uncle_boast: {k: 1, f: [374, 199], gap: 46, er: 16, ...UNCLE},
  uncle_shock: {k: 1, f: [305, 203], gap: 50, er: 19, ...UNCLE},
  aunty_cross: {k: 1.04, f: [236, 162], gap: 42, er: 16, ...AUNTY},
  aunty_delight: {k: 1.04, f: [148, 198], gap: 40, er: 16, tilt: -8, ...AUNTY},
} satisfies Record<string, Pose>;
export type Who = keyof typeof POSES;
const W_ = (id: Who) => 1 / sc(id, 1);

/** a painted face part, drawn in the picture's own pixels around the point between the eyes */
const FaceParts: React.FC<{t: number; p: Pose; mood: Mood; lx: number; ly: number; seed: number; shut: number}> = ({t, p, mood, lx, ly, seed, shut}) => {
  const {gap: g, er, skin, bc} = p,
    sh = mood === 'shock' || mood === 'shout',
    ha = mood === 'laugh',
    r = er * (sh ? 1.18 : 1);
  const browA = mood === 'sour' || mood === 'shout' ? 16 : mood === 'worry' ? -16 : mood === 'sly' ? 8 : sh ? -4 : 3,
    browY = sh ? -r * 2.1 : -r * 1.75;
  const my = g * 1.32;
  return (
    <g>
      {p.mouth !== false && [-1, 1].map((d) => <ellipse key={d} cx={d * (g + er * 0.9)} cy={er * 1.7} rx={er * 0.85} ry={er * 0.5} fill="#ff6b6b" opacity={0.28} />)}
      {[-1, 1].map((d) => (
        <Eye
          key={d}
          x={d * g}
          y={0}
          r={r}
          ry={r * 1.22}
          lx={lx}
          ly={ly}
          lid={mood === 'sly' || mood === 'sour' ? 0.38 : 0}
          la={mood === 'sour' ? d * -10 : 0}
          p={sh ? 0.4 : 0.58}
          skin={skin}
          closed={ha || mood === 'happy' ? 1 : Math.max(shut, blink(t, seed))}
          happy={ha || mood === 'happy'}
          bc={bc}
          line="#2a1520"
          pc="#2a1520"
        />
      ))}
      {p.brow !== false &&
        [-1, 1].map((d) => (
          <path
            key={d}
            d={`M${d * g - er * 0.95} ${browY + er * 0.15}Q${d * g} ${browY - er * 0.45} ${d * g + er * 0.95} ${browY + er * 0.15}`}
            stroke={bc}
            strokeWidth={er * 0.36}
            fill="none"
            strokeLinecap="round"
            transform={`rotate(${d * browA} ${d * g} ${browY})`}
          />
        ))}
      {p.mouth !== false &&
        (mood === 'shock' ? (
          <ellipse cy={my + 6} rx={er * 0.55} ry={er * (0.8 + 0.06 * sn(t, 0.5))} fill="#7a2430" />
        ) : mood === 'shout' || mood === 'talk' ? (
          <g>
            <ellipse cy={my + 4} rx={er * (mood === 'shout' ? 1.05 : 0.7)} ry={er * (mood === 'shout' ? 0.75 : 0.25 + 0.3 * Math.abs(sn(t, 0.36)))} fill="#7a2430" />
            <ellipse cy={my + 4 + er * 0.3} rx={er * 0.5} ry={er * 0.18} fill="#e8707a" opacity={mood === 'shout' ? 0.9 : 0.5} />
          </g>
        ) : mood === 'laugh' || mood === 'happy' ? (
          <path d={`M${-er * 1.2} ${my - 2}Q0 ${my + er * 1.5} ${er * 1.2} ${my - 2}Z`} fill="#7a2430" stroke="#5a1a22" strokeWidth={er * 0.15} strokeLinejoin="round" />
        ) : mood === 'sour' ? (
          <path d={`M${-er * 0.9} ${my + 6}Q0 ${my - er * 0.5} ${er * 0.9} ${my + 6}`} stroke="#6b2530" strokeWidth={er * 0.26} fill="none" strokeLinecap="round" />
        ) : mood === 'worry' ? (
          <path d={`M${-er} ${my + 4}q${er / 3} ${-er / 2.5} ${(er * 2) / 3} 0t${(er * 2) / 3} 0t${(er * 2) / 3} 0`} stroke="#6b2530" strokeWidth={er * 0.24} fill="none" strokeLinecap="round" />
        ) : (
          <path d={`M${-er * 0.95} ${my}Q${mood === 'sly' ? er * 0.3 : 0} ${my + er * (mood === 'sly' ? 0.9 : 0.75)} ${er * 0.95} ${my - (mood === 'sly' ? er * 0.4 : 0)}`} stroke="#6b2530" strokeWidth={er * 0.26} fill="none" strokeLinecap="round" />
        ))}
    </g>
  );
};

/** one person in one pose. x,y = between the feet; s = screen pixels per picture pixel (about 0.6 for a person 800 high) */
export const Person: React.FC<{t: number; id: Who; x: number; y: number; s: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; seed?: number; shut?: number; sq?: number}> = ({
  t, id, x, y, s, mood = 'calm', lx = 0, ly = 0, a = 0, flip, o = 1, seed = 0.3, shut = 0, sq = 0,
}) => {
  if (o <= 0) return null;
  const p: Pose = POSES[id],
    W = W_(id),
    H = hOf(id, W),
    k = s * p.k,
    br = sn(t, 3.1, seed) * 0.006,
    sway = sn(t, 4.3, seed * 2) * 0.7;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a + sway}) scale(${(flip ? -k : k) * (1 - sq * 0.5)} ${k * (1 + br + sq)}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <g transform={`translate(${p.f[0]} ${p.f[1]}) rotate(${p.tilt || 0})`}>
        <FaceParts t={t} p={p} mood={mood} lx={flip ? -lx : lx} ly={ly} seed={seed} shut={shut} />
      </g>
    </g>
  );
};
/** where a pixel of a pose lands on screen */
export const at = (id: Who, x: number, y: number, s: number, px: number, py: number, flip = false): P => {
  const W = W_(id),
    H = hOf(id, W),
    k = s * POSES[id].k;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** a soft shadow on the floor under someone */
export const Foot: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#6a3a5a" opacity={o} />;

/** a painted place seen in a mirror: a second shop across the street */
export const MirrorPlace: React.FC<{id: string; v: View; d?: number; children?: any}> = ({id, v, d, children}) => (
  <g transform="translate(1920 0) scale(-1 1)">
    <Place id={id} v={{...v, cx: 1920 - v.cx, r: -(v.r || 0)}} d={d}>
      {children}
    </Place>
  </g>
);

/* ---------- colours ---------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="bRose" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ffe0ea" />
      <stop offset=".45" stopColor="#ffb3c8" />
      <stop offset="1" stopColor="#e9799a" />
    </linearGradient>
    <linearGradient id="bPista" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#f2fad2" />
      <stop offset=".45" stopColor="#cfe79a" />
      <stop offset="1" stopColor="#93be55" />
    </linearGradient>
    <linearGradient id="bGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#fff4b8" />
      <stop offset=".4" stopColor="#ffd23a" />
      <stop offset=".7" stopColor="#e3a21a" />
      <stop offset="1" stopColor="#ffe27a" />
    </linearGradient>
    <linearGradient id="bSilver" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#dfe5ec" />
      <stop offset="1" stopColor="#aeb8c6" />
    </linearGradient>
    <linearGradient id="bWood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#e7b37a" />
      <stop offset="1" stopColor="#a8683a" />
    </linearGradient>
    <linearGradient id="bBrick" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#f0956a" />
      <stop offset="1" stopColor="#bf5a36" />
    </linearGradient>
    <linearGradient id="bPaper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#fffdf5" />
      <stop offset="1" stopColor="#f6ecd6" />
    </linearGradient>
    <radialGradient id="bLeaf" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#e7ecf2" />
      <stop offset="1" stopColor="#b8c2cf" />
    </radialGradient>
  </defs>
);

/* ---------- barfi ---------- */
export type Kind = 'rose' | 'pista';
/** one piece of barfi seen from above, centred on x,y, w wide */
export const Barfi: React.FC<{x: number; y: number; w: number; kind: Kind; a?: number; seed?: number; o?: number; s?: number; face?: 'calm' | 'shock' | 'worry' | 'happy' | null; t?: number; glow?: number}> = ({
  x, y, w, kind, a = 0, seed = 0, o = 1, s = 1, face = null, t = 0, glow = 0,
}) => {
  if (o <= 0 || s <= 0) return null;
  const h = w / 2,
    r = w * 0.12,
    th = w * 0.13,
    lf = [0, 1, 2, 3, 4, 5].map((i) => {
      const g = (i / 6) * Math.PI * 2 + rnd(seed + i) * 0.6,
        q = h * (0.42 + 0.28 * rnd(seed * 3 + i));
      return `${Math.cos(g) * q - h * 0.05},${Math.sin(g) * q - h * 0.08}`;
    });
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
      <rect x={-h + w * 0.07} y={-h + w * 0.12} width={w} height={w} rx={r} fill="#5a2a3a" opacity={0.22} />
      <rect x={-h} y={-h + th} width={w} height={w - th * 0.4} rx={r} fill={kind === 'rose' ? '#d2607f' : '#7ea544'} stroke={INK} strokeWidth={w * 0.03} />
      <rect x={-h} y={-h} width={w} height={w - th * 0.5} rx={r} fill={kind === 'rose' ? 'url(#bRose)' : 'url(#bPista)'} stroke={INK} strokeWidth={w * 0.03} />
      {glow > 0 && <rect x={-h} y={-h} width={w} height={w - th * 0.5} rx={r} fill="#fff6b0" opacity={glow * 0.7} />}
      <polygon points={lf.join(' ')} fill="url(#bLeaf)" opacity={0.85} />
      <path d={`M${-h + r} ${-h + w * 0.06}H${h - r * 1.4}`} stroke="#fff" strokeWidth={w * 0.05} strokeLinecap="round" opacity={0.7} />
      {[0, 1, 2].map((i) => (
        <ellipse
          key={i}
          cx={(rnd(seed * 7 + i) - 0.5) * w * 0.6}
          cy={(rnd(seed * 11 + i) - 0.5) * w * 0.5}
          rx={w * 0.06}
          ry={w * 0.025}
          fill={i === 2 && kind === 'rose' ? '#c94a73' : '#5f9e34'}
          transform={`rotate(${rnd(seed + i * 5) * 180} ${(rnd(seed * 7 + i) - 0.5) * w * 0.6} ${(rnd(seed * 11 + i) - 0.5) * w * 0.5})`}
        />
      ))}
      {face && (
        <g transform={`translate(0 ${w * 0.06})`}>
          {[-1, 1].map((d) => (
            <Eye key={d} x={d * w * 0.18} y={0} r={w * (face === 'shock' ? 0.12 : 0.1)} ry={w * (face === 'shock' ? 0.15 : 0.12)} skin={kind === 'rose' ? '#ffc4d4' : '#dcefae'} p={0.55} closed={face === 'happy' ? 1 : blink(t, seed)} happy={face === 'happy'} line={INK} pc="#2a1520" w="#fffaf0" />
          ))}
          {face === 'shock' ? (
            <ellipse cy={w * 0.22} rx={w * 0.06} ry={w * 0.08} fill="#6b2530" />
          ) : face === 'worry' ? (
            <path d={`M${-w * 0.1} ${w * 0.25}q${w * 0.05} ${-w * 0.06} ${w * 0.1} 0t${w * 0.1} 0`} stroke="#6b2530" strokeWidth={w * 0.035} fill="none" strokeLinecap="round" />
          ) : (
            <path d={`M${-w * 0.1} ${w * 0.2}Q0 ${w * 0.3} ${w * 0.1} ${w * 0.2}`} stroke="#6b2530" strokeWidth={w * 0.035} fill="none" strokeLinecap="round" />
          )}
        </g>
      )}
    </g>
  );
};
/** an empty place for a piece that does not exist */
export const Ghost: React.FC<{x: number; y: number; w: number; o?: number; t: number; seed?: number}> = ({x, y, w, o = 1, t, seed = 0}) => {
  if (o <= 0) return null;
  const q = 0.55 + 0.45 * Math.abs(sn(t, 0.9, rnd(seed)));
  return (
    <g transform={`translate(${x} ${y})`} opacity={o * q}>
      <rect x={-w / 2} y={-w / 2} width={w} height={w} rx={w * 0.12} fill="#ffffff" opacity={0.5} stroke="#9a5ad0" strokeWidth={w * 0.05} strokeDasharray={`${w * 0.14} ${w * 0.1}`} />
      <text y={w * 0.2} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.55} fill="#9a5ad0">
        ?
      </text>
    </g>
  );
};

/** a square tray seen from above: n pieces along a side, each u wide. x,y = the top-left of the pieces. show(i, j) = 0..1 for each piece */
export const Tray: React.FC<{x: number; y: number; n: number; u: number; kind?: Kind | null; show?: (i: number, j: number) => number; rim?: 'gold' | 'silver'; o?: number; a?: number; seed?: number; glow?: number; m?: number}> = ({
  x, y, n, u, kind = null, show, rim = 'silver', o = 1, a = 0, seed = 0, glow = 0, m,
}) => {
  if (o <= 0) return null;
  const S = n * u,
    M = m ?? u * 0.28;
  return (
    <g opacity={o} transform={`rotate(${a} ${x + S / 2} ${y + S / 2})`}>
      <rect x={x - M + u * 0.12} y={y - M + u * 0.2} width={S + 2 * M} height={S + 2 * M} rx={M * 0.9} fill="#5a2a4a" opacity={0.25} />
      <rect x={x - M} y={y - M} width={S + 2 * M} height={S + 2 * M} rx={M * 0.9} fill={rim === 'gold' ? 'url(#bGold)' : 'url(#bSilver)'} stroke={INK} strokeWidth={Math.max(3, u * 0.04)} />
      <rect x={x - M * 0.35} y={y - M * 0.35} width={S + M * 0.7} height={S + M * 0.7} rx={M * 0.4} fill="#fffaf0" stroke={rim === 'gold' ? '#b9811a' : '#97a3b3'} strokeWidth={Math.max(2, u * 0.025)} />
      {glow > 0 && <rect x={x - M} y={y - M} width={S + 2 * M} height={S + 2 * M} rx={M * 0.9} fill="none" stroke="#fff6a0" strokeWidth={u * 0.15 * glow} opacity={glow} />}
      {kind &&
        [...Array(n * n)].map((_, k) => {
          const i = k % n,
            j = Math.floor(k / n),
            q = show ? show(i, j) : 1;
          return q > 0 ? <Barfi key={k} x={x + (i + 0.5) * u} y={y + (j + 0.5) * u} w={u * 0.9} kind={kind} seed={seed + k * 1.3} s={q} /> : null;
        })}
    </g>
  );
};

/* ---------- rope, pegs, bricks ---------- */
export const Rope: React.FC<{d: string; w?: number; o?: number; dash?: number; len?: number}> = ({d, w = 12, o = 1, len}) =>
  o <= 0 ? null : (
    <g opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#5a3418" strokeWidth={w + 6} opacity={0.25} transform="translate(4 7)" strokeDasharray={len} />
      <path d={d} stroke={INK} strokeWidth={w + 4} strokeDasharray={len} />
      <path d={d} stroke="#e3b46e" strokeWidth={w} strokeDasharray={len} />
      {!len && <path d={d} stroke="#a8743a" strokeWidth={w * 0.7} strokeDasharray={`${w * 0.35} ${w * 0.65}`} />}
      <path d={d} stroke="#fff3c8" strokeWidth={w * 0.25} opacity={0.6} transform={`translate(${-w * 0.2} ${-w * 0.2})`} strokeDasharray={len} />
    </g>
  );
/** a wooden peg seen from above (its round top) */
export const PegTop: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 18, s = 1}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={r * 0.5} cy={r * 0.7} rx={r * 1.1} ry={r * 0.9} fill="#5a3418" opacity={0.3} />
      <circle r={r} fill="#c08a52" stroke={INK} strokeWidth={r * 0.18} />
      <circle r={r * 0.6} fill="none" stroke="#8a5a30" strokeWidth={r * 0.1} />
      <circle r={r * 0.25} fill="#8a5a30" />
      <path d={`M${-r * 0.6} ${-r * 0.5}A${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.1} ${-r * 0.8}`} stroke="#ffe3b0" strokeWidth={r * 0.15} fill="none" strokeLinecap="round" />
    </g>
  );
/** a wooden peg standing in the ground, seen from the side: x,y = where it enters the earth */
export const PegSide: React.FC<{x: number; y: number; h?: number; s?: number; a?: number}> = ({x, y, h = 120, s = 1, a = 0}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <ellipse cx={8} cy={4} rx={30} ry={7} fill="#6a3a18" opacity={0.3} stroke="none" />
      <path d={`M-9 0L-11 ${-h}H11L9 0Z`} fill="url(#bWood)" />
      <rect x={-14} y={-h - 12} width={28} height={16} rx={5} fill="#c08a52" />
      <path d={`M-5 -6V${-h + 6}`} stroke="#ffe3b0" strokeWidth={3} opacity={0.6} />
    </g>
  );
export const Brick: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; a?: number}> = ({x, y, w = 90, h = 36, o = 1, a = 0}) =>
  o <= 0 ? null : (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill="url(#bBrick)" />
      <path d={`M${-w / 2 + 6} ${-h / 2 + 5}H${w / 2 - 8}`} stroke="#ffc6a4" strokeWidth={3} strokeLinecap="round" />
    </g>
  );

/* ---------- other props ---------- */
/** a tear-off calendar hanging from a nail: day = the number showing; tear = 0..1 how far the top page has flown */
export const Calendar: React.FC<{x: number; y: number; s?: number; day: number; tear?: number; t: number}> = ({x, y, s = 1, day, tear = 0, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.7) * 1.5})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 -40L-50 0M0 -40L50 0" fill="none" strokeWidth={3} />
    <circle cy={-42} r={7} fill="url(#bGold)" />
    <rect x={-80} y={0} width={160} height={190} rx={12} fill="#c6283f" />
    <rect x={-70} y={34} width={140} height={146} rx={6} fill="#fffaf0" />
    <text y={26} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={24} fill="#fff" stroke="none">
      DAY
    </text>
    <text y={146} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={98} fill={NAVY} stroke="none">
      {day}
    </text>
    {tear > 0 && tear < 1 && (
      <g transform={`translate(${tear * 260} ${-tear * 120 + tear * tear * 300}) rotate(${tear * 160})`} opacity={1 - tear * 0.6}>
        <rect x={-70} y={34} width={140} height={146} rx={6} fill="#fffaf0" />
        <text y={146} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={98} fill={NAVY} stroke="none">
          {day - 1}
        </text>
      </g>
    )}
  </g>
);
/** a pencil, its tip at x,y, leaning a degrees */
export const Pencil: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = -35, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <ellipse cx={30} cy={14} rx={140} ry={10} fill="#5a2a3a" opacity={0.18} stroke="none" transform="rotate(8)" />
    <path d="M0 0L34 -11V11Z" fill="#f6d6a8" />
    <path d="M0 0L11 -3.6V3.6Z" fill="#2a2030" />
    <rect x={34} y={-11} width={190} height={22} fill="#ffc21a" />
    <rect x={34} y={-11} width={190} height={7} fill="#ffe27a" stroke="none" />
    <rect x={224} y={-12} width={24} height={24} fill="url(#bSilver)" />
    <rect x={248} y={-11} width={26} height={22} rx={8} fill="#ff8fa3" />
  </g>
);
/** a silver knife lying flat, the edge facing down, the tip at x,y */
export const Knife: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <path d="M0 0Q60 -26 190 -24V10H20Z" fill="url(#bSilver)" />
    <path d="M30 -8Q100 -18 180 -16" stroke="#fff" strokeWidth={4} fill="none" opacity={0.8} />
    <rect x={186} y={-22} width={110} height={30} rx={12} fill={PURPLE} />
    <circle cx={214} cy={-7} r={4} fill="url(#bGold)" />
    <circle cx={268} cy={-7} r={4} fill="url(#bGold)" />
  </g>
);
/** a silver spoon, bowl at x,y, pointing a degrees */
export const Spoon: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <ellipse cx={-10} cy={14} rx={150} ry={16} fill="#5a2a3a" opacity={0.18} stroke="none" />
    <rect x={30} y={-8} width={210} height={16} rx={8} fill="url(#bSilver)" />
    <ellipse rx={42} ry={30} fill="url(#bSilver)" />
    <ellipse cx={-4} cy={3} rx={30} ry={19} fill="#c4ccd8" stroke="none" />
    <path d="M-28 -12Q-12 -24 10 -20" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);
/** words on a white card with a navy edge */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; bg?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 64, c = NAVY, bg = '#fffaf0', r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.92 : /[ .,:!'1i]/.test(ch) ? 0.36 : /[A-Z0-9=+×²?]/.test(ch) ? 0.7 : 0.58), 0) * s + s * 0.9;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 8} y={-s * 0.78 + 10} width={w} height={s * 1.56} rx={s * 0.36} fill="#5a2a4a" opacity={0.22} />
      <rect x={-w / 2} y={-s * 0.78} width={w} height={s * 1.56} rx={s * 0.36} fill={bg} stroke={c} strokeWidth={s * 0.09} />
      <text y={s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
/** a big rubber stamp that slams down and stays */
export const Stamp: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 90, c = '#d4264f', r = -8, children}) => {
  if (t < a || t > b) return null;
  const q = pr(t, a, a + 0.18, (z) => z),
    k = mix(2.4, 1, q) * (1 - pr(t, b - 0.2, b)),
    w = children.length * s * 0.68 + s * 0.8;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} opacity={cl(q * 2)}>
      <rect x={-w / 2} y={-s * 0.75} width={w} height={s * 1.5} rx={s * 0.2} fill="#fffaf0" fillOpacity={0.85} stroke={c} strokeWidth={s * 0.1} />
      <rect x={-w / 2 + s * 0.12} y={-s * 0.63} width={w - s * 0.24} height={s * 1.26} rx={s * 0.14} fill="none" stroke={c} strokeWidth={s * 0.04} />
      <text y={s * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
/** a number badge on a gold coin, for counting pieces */
export const Count: React.FC<{t: number; a: number; b?: number; x: number; y: number; n: number | string; s?: number; c?: string}> = ({t, a, b = 1e9, x, y, n, s = 34, c = GOLDL}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.25, back) * (1 - pr(t, b - 0.15, b));
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <circle r={s} fill={c} stroke={INK} strokeWidth={s * 0.12} />
      <circle r={s * 0.78} fill="none" stroke="#fff3b0" strokeWidth={s * 0.08} />
      <text y={s * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s * (String(n).length > 1 ? 0.88 : 1.05)} fill={NAVY}>
        {n}
      </text>
    </g>
  );
};
/** marigold petals drifting in the air */
export const Petals: React.FC<{t: number; n?: number; o?: number; seed?: number; vy?: number}> = ({t, n = 18, o = 0.9, seed = 0, vy = 60}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const X = ((rnd(i + seed) * 2100 + t * 20 * (rnd(i * 3) - 0.3) + sn(t, 3 + rnd(i) * 3, rnd(i * 2)) * 50) % 2100) - 90,
        Y = ((rnd(i * 5 + seed) * 1200 + t * vy * (0.6 + rnd(i * 7) * 0.8)) % 1200) - 60;
      return <ellipse key={i} rx={12} ry={7} fill={i % 3 ? '#ff9f1c' : i % 2 ? '#ff7aa2' : '#ffd23a'} stroke="#b85a2a" strokeWidth={1.5} transform={`translate(${X} ${Y}) rotate(${t * 120 * (rnd(i * 4) - 0.5) + i * 40})`} />;
    })}
  </g>
);
/** warm sunbeams from the upper left */
export const Sun: React.FC<{t: number; o?: number; x?: number}> = ({t, o = 1, x = 0}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={o}>
    {[0, 1, 2].map((i) => (
      <polygon key={i} points={`${x + 120 + i * 420 + sn(t, 8, i * 0.3) * 40},-20 ${x + 300 + i * 420 + sn(t, 8, i * 0.3) * 40},-20 ${x + 900 + i * 460},1100 ${x + 560 + i * 460},1100`} fill="#fff2c4" opacity={0.12 + 0.04 * sn(t, 3.3, i * 0.4)} />
    ))}
  </g>
);
/** sparkle where something clicks into place */
export const Twinkle: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number}> = ({t, a, x, y, r = 60, n = 6}) => {
  const d = t - a;
  if (d < 0 || d > 0.9) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = (i / n) * Math.PI * 2 + 0.3,
          q = pr(t, a, a + 0.7, (z) => 1 - (1 - z) ** 3);
        return <Spark key={i} x={x + Math.cos(g) * r * (0.4 + q)} y={y + Math.sin(g) * r * (0.4 + q)} r={r * 0.35 * Math.sin(Math.PI * cl(d / 0.9))} c="#fff6c0" />;
      })}
      <Glow x={x} y={y} r={r * 1.4} c="#fff6c0" o={1 - d / 0.9} />
    </g>
  );
};
/** a right-angle mark at corner c, along unit directions u and v, size s */
export const RightMark: React.FC<{c: P; u: P; v: P; s: number; o?: number; col?: string; w?: number}> = ({c, u, v, s, o = 1, col = '#d4264f', w = 6}) =>
  o <= 0 ? null : (
    <path
      d={`M${c[0] + u[0] * s} ${c[1] + u[1] * s}L${c[0] + (u[0] + v[0]) * s} ${c[1] + (u[1] + v[1]) * s}L${c[0] + v[0] * s} ${c[1] + v[1] * s}`}
      fill={col}
      fillOpacity={0.18}
      stroke={col}
      strokeWidth={w}
      strokeLinejoin="round"
      opacity={o}
    />
  );
/** music notes rising from a point: the hypotenuse sings */
export const Notes: React.FC<{t: number; a: number; x: number; y: number; n?: number}> = ({t, a, x, y, n = 5}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t - a - i * 0.35) / 1.8;
      if (q < 0 || q > 1) return null;
      const X = x + (i - n / 2) * 60 + sn(t, 0.9, i * 0.3) * 20,
        Y = y - q * 220;
      return (
        <g key={i} transform={`translate(${X} ${Y}) rotate(${sn(t, 1.1, i * 0.2) * 14})`} opacity={Math.sin(q * Math.PI)}>
          <path d="M0 0V-42L22 -50V-8" stroke={NAVY} strokeWidth={5} fill="none" />
          <ellipse cx={-7} cy={2} rx={10} ry={8} fill={i % 2 ? PURPLE : '#d4264f'} stroke={NAVY} strokeWidth={3} />
          <ellipse cx={15} cy={-6} rx={10} ry={8} fill={i % 2 ? '#d4264f' : PURPLE} stroke={NAVY} strokeWidth={3} />
        </g>
      );
    })}
  </g>
);
/** a speech burst with a few words, its tail pointing at tx,ty */
export const Shout: React.FC<{t: number; a: number; b?: number; x: number; y: number; tx: number; ty: number; s?: number; c?: string; children: string}> = ({t, a, b = 1e9, x, y, tx, ty, s = 56, c = '#fffaf0', children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.3, back) * (1 - pr(t, b - 0.2, b)),
    w = children.length * s * 0.66 + s * 1.2,
    h = s * 1.9,
    pts = [...Array(16)].map((_, i) => {
      const g = (i / 16) * Math.PI * 2,
        k = i % 2 ? 1 : 1.13;
      return `${Math.cos(g) * (w / 2) * k},${Math.sin(g) * (h / 2) * k}`;
    });
  return (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${sn(t, 0.5) * 2})`}>
      <path d={`M${-w * 0.08} ${h * 0.2}L${(tx - x) / Math.max(p, 0.01)} ${(ty - y) / Math.max(p, 0.01)}L${w * 0.12} ${h * 0.25}Z`} fill={c} stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
      <polygon points={pts.join(' ')} fill={c} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
      <text y={s * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={NAVY}>
        {children}
      </text>
    </g>
  );
};
export {Txt};

/** a tray seen at an angle, lying on a counter: x,y = middle of its top; S = its width on screen; k = how flat (0.4 = seen from low) */
export const TrayP: React.FC<{x: number; y: number; S: number; k?: number; n: number; kind?: Kind | null; show?: (i: number, j: number) => number; rim?: 'gold' | 'silver'; o?: number; seed?: number; glow?: number}> = ({
  x, y, S, k = 0.42, n, kind, show, rim = 'silver', o = 1, seed = 0, glow = 0,
}) => {
  if (o <= 0) return null;
  const u = S / n,
    M = u * 0.28;
  return (
    <g opacity={o}>
      <ellipse cx={x + S * 0.04} cy={y + (S / 2 + M) * k + S * 0.06} rx={S * 0.62} ry={S * 0.07} fill="#5a2a4a" opacity={0.25} />
      <rect x={x - S / 2 - M} y={y + (S / 2 + M) * k - M * k * 2} width={S + 2 * M} height={S * 0.07 + M * k * 2} rx={M * 0.6} fill={rim === 'gold' ? '#c98d1a' : '#97a3b3'} stroke={INK} strokeWidth={3} />
      <g transform={`translate(${x} ${y}) scale(1 ${k}) translate(${-S / 2} ${-S / 2})`}>
        <Tray x={0} y={0} n={n} u={u} kind={kind} show={show} rim={rim} seed={seed} glow={glow} />
      </g>
    </g>
  );
};
/** a straight arc through the air from a to b, h high at its top; p = 0..1 */
export const arc = (a: P, b: P, h: number, p: number): P => [mix(a[0], b[0], p), mix(a[1], b[1], p) - Math.sin(Math.PI * p) * h];
