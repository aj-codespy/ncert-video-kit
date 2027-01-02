// The cast and props of "How Did a Shop Take Over a Country?". People and places are painted (pictures.json); every prop is drawn here once and used everywhere.
import React from 'react';
import {Eye, INDIA, LANKA, Pic, back, blink, cl, ei, eo, fontFamily, hOf, mapXY, mix, pr, rnd, sc, sn, type P} from '@kit';

export const INK = '#3a1a08'; // the warm dark outline of the paintings
export const NAVY = '#14213d';
export const RED = '#c8372d'; // the guest's scarlet
export const SAFF = '#f39c1f'; // the host's saffron
export const ROSE = '#e0608a';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const fade = (t: number, a: number, b: number, d = 0.3) => pr(t, a, a + d) * (1 - pr(t, b - d, b));

/** shaded materials: one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d99a5b" />
      <stop offset="1" stopColor="#9a5a2a" />
    </linearGradient>
    <linearGradient id="pWoodD" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#a8683a" />
      <stop offset="1" stopColor="#6e3c1c" />
    </linearGradient>
    <linearGradient id="pGold" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3a8" />
      <stop offset=".45" stopColor="#f6c431" />
      <stop offset="1" stopColor="#c27f0c" />
    </linearGradient>
    <radialGradient id="pSilver" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#d5dde6" />
      <stop offset="1" stopColor="#8f9cab" />
    </radialGradient>
    <linearGradient id="pParch" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff8e4" />
      <stop offset="1" stopColor="#f1ddb0" />
    </linearGradient>
    <linearGradient id="pLeather" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#b8452e" />
      <stop offset="1" stopColor="#6e1f1a" />
    </linearGradient>
    <linearGradient id="pScarlet" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ef5a43" />
      <stop offset="1" stopColor="#a8261f" />
    </linearGradient>
    <linearGradient id="pSaff" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffc35a" />
      <stop offset="1" stopColor="#e07d12" />
    </linearGradient>
    <linearGradient id="pWall" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#e4dccb" />
    </linearGradient>
    <linearGradient id="pIron" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#8a8f96" />
      <stop offset=".4" stopColor="#4a5058" />
      <stop offset="1" stopColor="#262a30" />
    </linearGradient>
    <linearGradient id="pBronze" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe08a" />
      <stop offset=".45" stopColor="#c8922c" />
      <stop offset="1" stopColor="#7a5214" />
    </linearGradient>
    <linearGradient id="pClay" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e3925a" />
      <stop offset="1" stopColor="#9c4b22" />
    </linearGradient>
    <radialGradient id="pFlame" cx=".5" cy=".75" r=".7">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".4" stopColor="#ffd24a" />
      <stop offset="1" stopColor="#ff7a1a" />
    </radialGradient>
    <linearGradient id="pSea" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7fd0f0" />
      <stop offset="1" stopColor="#2f86c0" />
    </linearGradient>
    <linearGradient id="pIndigo" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#6d6fe0" />
      <stop offset="1" stopColor="#30308f" />
    </linearGradient>
    <linearGradient id="pRoof" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f08a5a" />
      <stop offset="1" stopColor="#a83a24" />
    </linearGradient>
    <radialGradient id="pSoft">
      <stop offset="0" stopColor="#fff" stopOpacity=".9" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/* ---------------------------------------------------------------- people ---------------------------------------------------------------- */
export type Who = 'guest_bow' | 'guest_ask' | 'guest_book' | 'guest_walk' | 'host_welcome' | 'host_stop' | 'host_sit';
export type Mood = 'calm' | 'happy' | 'sly' | 'shock' | 'worry' | 'sour' | 'shut';
type Pose = {foot: number; eyes: [number, number, number] | [number, number]; er: number; tilt?: number; skin: string; brow: string; hands: Record<string, P>};
const GS = '#f6b9a0',
  HS = '#c98957';
const POSES: Record<Who, Pose> = {
  guest_bow: {foot: 345, eyes: [606, 198, 32], er: 13, tilt: 14, skin: GS, brow: '#9a7458', hands: {chest: [470, 452], palm: [878, 728]}},
  guest_ask: {foot: 452, eyes: [461, 150, 32], er: 13.5, tilt: 4, skin: GS, brow: '#9a7458', hands: {pinch: [690, 196], palm: [80, 870]}},
  guest_book: {foot: 405, eyes: [405, 178, 38], er: 14, skin: GS, brow: '#9a7458', hands: {left: [95, 680], right: [720, 680]}},
  guest_walk: {foot: 470, eyes: [538, 150], er: 13.5, skin: GS, brow: '#9a7458', hands: {front: [845, 790], back: [62, 820]}},
  host_welcome: {foot: 520, eyes: [497, 180, 36], er: 13.5, skin: HS, brow: '#22160f', hands: {right: [55, 655], left: [945, 690]}},
  host_stop: {foot: 560, eyes: [526, 182], er: 13.5, skin: HS, brow: '#22160f', hands: {palm: [55, 300], fist: [705, 690]}},
  host_sit: {foot: 482, eyes: [490, 196, 40], er: 14, skin: HS, brow: '#22160f', hands: {right: [110, 770], left: [860, 770]}},
};
const dims = (id: string): [number, number] => {
  const W = 1 / sc(id, 1);
  return [W, hOf(id, 1) * W];
};
const RULER = 1540; // guest_ask stands 1540 px tall on the sheet; `h` is how tall that is on screen
/** where a pixel of a pose lands, for a man drawn with these props */
export const hand = (id: Who, x: number, y: number, h: number, which: string, flip = false): P => {
  const [, H] = dims(id),
    k = h / RULER,
    [px, py] = POSES[id].hands[which];
  return [x + (flip ? -1 : 1) * (px - POSES[id].foot) * k, y - (H - py) * k];
};
export const headAt = (id: Who, x: number, y: number, h: number, flip = false): P => {
  const [, H] = dims(id),
    k = h / RULER,
    e = POSES[id].eyes;
  return [x + (flip ? -1 : 1) * (e[0] - POSES[id].foot) * k, y - (H - e[1]) * k];
};
const BROW: Record<Mood, [number, number]> = {calm: [0.5, 4], happy: [0.62, 2], sly: [0.32, -14], shock: [0.85, 0], worry: [0.45, 18], sour: [0.3, -8], shut: [0.5, 4]};
/** one of the two men. x, y = between the feet; h = screen height of the standing guest */
export const Man: React.FC<{
  t: number;
  id: Who;
  x: number;
  y: number;
  h: number;
  flip?: boolean;
  mood?: Mood;
  lx?: number;
  ly?: number;
  a?: number;
  o?: number;
  seed?: number;
  sq?: number;
  shadow?: boolean;
  dark?: number;
}> = ({t, id, x, y, h, flip, mood = 'calm', lx = 0, ly = 0, a = 0, o = 1, seed = 0, sq = 0, shadow = true, dark = 0}) => {
  if (o <= 0) return null;
  const [W, H] = dims(id),
    k = h / RULER,
    P0 = POSES[id],
    br = 1 + sn(t, 3.1, seed) * 0.004,
    e = P0.eyes,
    shut = mood === 'shut' ? 1 : Math.max(blink(t, seed * 3.7 + 0.4), 0),
    happy = mood === 'happy',
    big = mood === 'shock',
    r = P0.er * (big ? 1.2 : 1),
    [bh, ba] = BROW[mood];
  const eye = (ex: number, d: number) => (
    <Eye
      key={d}
      x={ex}
      y={0}
      r={r}
      ry={r * 1.25}
      lx={lx}
      ly={ly}
      lid={mood === 'sly' ? 0.45 : mood === 'sour' ? 0.3 : 0}
      p={big ? 0.42 : 0.6}
      skin={P0.skin}
      closed={happy ? 1 : shut}
      happy={happy}
      brow={[bh, ba * d, 0]}
      bc={P0.brow}
      line="#2a160c"
      pc="#2a1a14"
    />
  );
  return (
    <g opacity={cl(o)}>
      {shadow && <ellipse cx={x} cy={y + 4} rx={W * k * 0.42} ry={22 * k * 2.2} fill="#5a3418" opacity={0.22} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.5)} ${k * br * (1 - sq)}) translate(${-P0.foot} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} style={dark ? {filter: `brightness(${1 - dark})`} : undefined} />
        {dark < 1 && (
          <g transform={`translate(${e[0]} ${e[1]}) rotate(${P0.tilt || 0})`}>
            {e.length === 3 ? [eye(-e[2], -1), eye(e[2], 1)] : eye(0, 1)}
          </g>
        )}
      </g>
    </g>
  );
};
/** the ruler's name, small, on a little ribbon: the host stands for many rulers */
export const Name: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; children: string; c?: string}> = ({t, a, b = 1e9, x, y, s = 40, children, c = '#fff8e8'}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b, ei)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[A-Z]/.test(ch) ? 0.75 : /[ il.'-]/.test(ch) ? 0.32 : /[mw]/.test(ch) ? 0.9 : 0.62), 0) * s + s * 1.2;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 2}) scale(${p})`}>
      <path d={`M${-w / 2 - 26} ${-s * 0.62}L${-w / 2} ${-s * 0.1}L${-w / 2 - 26} ${s * 0.62}H${w / 2 + 26}L${w / 2} ${-s * 0.1}L${w / 2 + 26} ${-s * 0.62}Z`} fill="#b8452e" stroke={INK} strokeWidth={4} strokeLinejoin="round" opacity={0.9} />
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.5} rx={s * 0.3} fill={c} stroke={INK} strokeWidth={4} />
      <text textAnchor="middle" y={s * 0.26} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={NAVY}>
        {children}
      </text>
    </g>
  );
};
/** a year, in a small brass frame */
export const Year: React.FC<{t: number; a: number; b?: number; x: number; y: number; n: string; s?: number}> = ({t, a, b = 1e9, x, y, n, s = 56}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.4) * (1 - pr(t, b - 0.2, b, ei)),
    w = n.length * s * 0.66 + s;
  return (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${sn(t, 4.1) * 1.2 - 2})`}>
      <rect x={-w / 2 - 8} y={-s * 0.78 - 8} width={w + 16} height={s * 1.56 + 16} rx={14} fill="url(#pGold)" stroke={INK} strokeWidth={5} />
      <rect x={-w / 2} y={-s * 0.78} width={w} height={s * 1.56} rx={9} fill="#fff8e4" />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="#8a2a1a">
        {n}
      </text>
    </g>
  );
};
/** big words on a cream card: few, short */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 70, c = '#c8372d', r = -2, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.4) * (1 - pr(t, b - 0.22, b, ei)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[A-Z0-9]/.test(ch) ? 0.74 : /[ il.,'-]/.test(ch) ? 0.32 : 0.6), 0) * s + s * 1.2;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 3}) rotate(${r + sn(t, 4.3) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 8} y={-s * 0.8 + 10} width={w} height={s * 1.6} rx={s * 0.3} fill="#5a2a10" opacity={0.25} />
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.3} fill="#fffaf0" stroke={INK} strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};

/* ---------------------------------------------------------------- props ---------------------------------------------------------------- */
/** THE little box of cloth: drawn once, it goes through the whole film. s = width */
export const Box: React.FC<{x: number; y: number; s?: number; a?: number; shadow?: boolean; lid?: number}> = ({x, y, s = 120, a = 0, shadow = true, lid = 0}) => {
  const k = s / 120;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {shadow && <ellipse cx={6} cy={2} rx={74} ry={12} fill="#5a3418" opacity={0.25} />}
      <g transform={`rotate(${a} 0 0)`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
        {/* cloth peeking out: indigo and rose */}
        <path d={`M-40 -78Q-30 ${-104 - lid * 30} -6 -96Q10 ${-112 - lid * 30} 30 -94L36 -78Z`} fill="url(#pIndigo)" />
        <path d="M-10 -80Q6 -100 22 -92Q34 -88 42 -78Z" fill={ROSE} />
        <rect x={-60} y={-80} width={120} height={80} rx={6} fill="url(#pWood)" />
        <path d="M-60 -54H60M-60 -28H60" stroke="#8a4f22" strokeWidth={3} />
        <rect x={-64} y={-86} width={128} height={14} rx={4} fill="url(#pWoodD)" />
        <path d="M-22 -86V0M22 -86V0" stroke="#e9cf8e" strokeWidth={6} />
        <path d="M-22 -86V0M22 -86V0" stroke={INK} strokeWidth={1.5} opacity={0.5} />
        <text x={0} y={-30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={22} fill="#5a2a10" stroke="none">
          EIC
        </text>
        <path d="M-50 -74L-40 -74" stroke="#fff3c0" strokeWidth={3} opacity={0.7} />
      </g>
    </g>
  );
};
/** a bale of cloth tied with rope, in any colour */
export const Bale: React.FC<{x: number; y: number; s?: number; c?: string; c2?: string; a?: number}> = ({x, y, s = 100, c = ROSE, c2 = '#ffd0dc', a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 100})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={4} cy={2} rx={58} ry={9} fill="#5a3418" opacity={0.22} stroke="none" />
    <rect x={-52} y={-70} width={104} height={70} rx={22} fill={c} />
    <path d="M-40 -60Q0 -70 40 -60" stroke={c2} strokeWidth={6} fill="none" opacity={0.8} />
    <path d="M-18 -70V0M18 -70V0" stroke="#e9cf8e" strokeWidth={5} />
  </g>
);
export const SilverCoin: React.FC<{x: number; y: number; r?: number; f?: number; a?: number}> = ({x, y, r = 16, f = 0.55, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <ellipse cy={r * 0.18} rx={r} ry={r * f} fill="#6f7c8a" />
    <ellipse rx={r} ry={r * f} fill="url(#pSilver)" stroke="#55606c" strokeWidth={1.5} />
    <ellipse rx={r * 0.62} ry={r * f * 0.62} fill="none" stroke="#9aa6b3" strokeWidth={1.5} />
  </g>
);
export const GoldCoin: React.FC<{x: number; y: number; r?: number; f?: number; a?: number}> = ({x, y, r = 16, f = 0.55, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <ellipse cy={r * 0.18} rx={r} ry={r * f} fill="#b0700c" />
    <ellipse rx={r} ry={r * f} fill="url(#pGold)" stroke="#8a5a0c" strokeWidth={1.5} />
    <ellipse rx={r * 0.62} ry={r * f * 0.62} fill="none" stroke="#c88a14" strokeWidth={1.5} />
  </g>
);
/** an open chest that fills with silver as `fill` goes 0 to 1 */
export const Chest: React.FC<{x: number; y: number; s?: number; fill?: number; open?: number; silver?: boolean}> = ({x, y, s = 200, fill = 0, open = 1, silver = true}) => {
  const C = silver ? SilverCoin : GoldCoin;
  return (
    <g transform={`translate(${x} ${y}) scale(${s / 200})`}>
      <ellipse cx={8} cy={4} rx={118} ry={16} fill="#5a3418" opacity={0.25} />
      {/* lid, opened back */}
      <g transform={`translate(0 -110) scale(1 ${mix(1, -0.6, open)})`}>
        <path d="M-104 0V-34Q0 -70 104 -34V0Z" fill="url(#pWoodD)" stroke={INK} strokeWidth={5} />
        <path d="M-104 -6H104" stroke="url(#pGold)" strokeWidth={8} />
      </g>
      <rect x={-100} y={-110} width={200} height={110} rx={8} fill="url(#pWood)" stroke={INK} strokeWidth={5} />
      {open > 0.3 && [...Array(Math.round(fill * 22))].map((_, i) => <C key={i} x={-80 + rnd(i * 3) * 160} y={-104 - (i % 5) * 4 - Math.floor(i / 8) * 7} r={15} a={(rnd(i) - 0.5) * 30} />)}
      <path d="M-100 -76H100M-100 -36H100" stroke="url(#pGold)" strokeWidth={9} />
      <path d="M-100 -76H100M-100 -36H100" stroke={INK} strokeWidth={1.5} opacity={0.4} />
      <rect x={-16} y={-92} width={32} height={34} rx={6} fill="url(#pGold)" stroke={INK} strokeWidth={4} />
    </g>
  );
};
/** a scroll of permission: open goes 0 to 1, seal = a red wax seal pressed on */
export const Scroll: React.FC<{x: number; y: number; w?: number; open?: number; seal?: number; a?: number; stamp?: string; lines?: number; strike?: number}> = ({x, y, w = 300, open = 1, seal = 0, a = 0, stamp, lines = 5, strike = 0}) => {
  const h = w * 0.72 * open;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeLinejoin="round">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#pParch)" strokeWidth={4} />
      {open > 0.6 &&
        [...Array(lines)].map((_, i) => (
          <path key={i} d={`M${-w * 0.36} ${-h * 0.32 + i * h * 0.13}h${w * (0.62 - rnd(i) * 0.18)}`} stroke="#b89060" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        ))}
      {[-1, 1].map((d) => (
        <g key={d}>
          <rect x={-w / 2 - 14} y={d * h / 2 - 15} width={w + 28} height={30} rx={15} fill="url(#pWood)" strokeWidth={4} />
          <circle cx={-w / 2 - 14} cy={d * h / 2} r={12} fill="url(#pGold)" strokeWidth={3} />
          <circle cx={w / 2 + 14} cy={d * h / 2} r={12} fill="url(#pGold)" strokeWidth={3} />
        </g>
      ))}
      {seal > 0 && open > 0.6 && (
        <g transform={`translate(${w * 0.36} ${-h * 0.12}) scale(${seal * Math.min(1, w / 260)})`}>
          <path d="M-36 0Q-40 -30 -10 -38Q20 -44 34 -18Q46 10 20 32Q-8 44 -28 24Q-34 16 -36 0Z" fill="#c0262e" strokeWidth={4} />
          <circle r={22} fill="none" stroke="#7d1018" strokeWidth={3} />
          <path d="M-10 -6L0 -14L10 -6L6 8H-6Z" fill="#7d1018" stroke="none" />
        </g>
      )}
      {stamp && open > 0.6 && (
        <text x={-w * 0.04} y={h * 0.32} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.125} fill="#b8452e" stroke="none" transform={`rotate(-8 0 ${h * 0.3})`}>
          {stamp}
        </text>
      )}
      {strike > 0 && <path d={`M${-w * 0.3} ${h * 0.25}l${w * 0.5 * strike} ${-h * 0.2 * strike}`} stroke="#d02a2a" strokeWidth={10} strokeLinecap="round" />}
    </g>
  );
};
/** the small pass (dastak) */
export const Pass: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <rect x={-40} y={-28} width={80} height={56} rx={4} fill="url(#pParch)" />
    <path d="M-28 -14h44M-28 -2h36M-28 10h28" stroke="#b89060" strokeWidth={4} strokeLinecap="round" />
    <circle cx={24} cy={12} r={10} fill="#c0262e" strokeWidth={2.5} />
  </g>
);
/** THE account book. open 0..1; flip = a page turning 0..1; title on the cover; pages = what is written left and right */
export const Ledger: React.FC<{t: number; x: number; y: number; s?: number; open?: number; flip?: number; title?: string; left?: string; right?: string; ink?: number; glow?: number; a?: number}> = ({
  t,
  x,
  y,
  s = 1,
  open = 0,
  flip = 0,
  title = '',
  left = '',
  right = '',
  ink = 1,
  glow = 0,
  a = 0,
}) => {
  const W = 260,
    H = 340,
    rows = (side: number, word: string, seed: number) => (
      <g>
        {[...Array(7)].map((_, i) => (
          <g key={i}>
            <path d={`M${side * 26} ${-H / 2 + 90 + i * 30}h${side * (W - 70) * (0.5 + rnd(i + seed) * 0.3)}`} stroke="#c5a878" strokeWidth={5} strokeLinecap="round" />
            <path d={`M${side * (W - 40)} ${-H / 2 + 90 + i * 30}h${-side * 34}`} stroke="#c5a878" strokeWidth={5} strokeLinecap="round" />
          </g>
        ))}
        {word && (
          <text x={side * (W / 2)} y={-H / 2 + 62} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={42} fill="#5a2a10" stroke="none" opacity={ink}>
            {word}
          </text>
        )}
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      {glow > 0 && <circle r={420} fill="url(#pSoft)" opacity={glow * (0.6 + 0.1 * sn(t, 1.3))} />}
      <ellipse cx={10} cy={H / 2 + 14} rx={W * (0.6 + open * 0.5)} ry={22} fill="#3a1a08" opacity={0.22} />
      {open < 0.5 ? (
        <g transform={`scale(${1 - open * 2} 1)`}>
          {/* closed: leather cover with gold corners */}
          <rect x={-W / 2 + 10} y={-H / 2 + 10} width={W} height={H} rx={14} fill="#f1e2bf" stroke={INK} strokeWidth={5} />
          <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={14} fill="url(#pLeather)" stroke={INK} strokeWidth={6} />
          <rect x={-W / 2 + 22} y={-H / 2 + 22} width={W - 44} height={H - 44} rx={8} fill="none" stroke="url(#pGold)" strokeWidth={5} />
          {[-1, 1].map((dx) => [-1, 1].map((dy) => <path key={dx * 3 + dy} d={`M${dx * (W / 2)} ${dy * (H / 2 - 40)}V${dy * (H / 2)}H${dx * (W / 2 - 40)}`} stroke="url(#pGold)" strokeWidth={14} fill="none" />))}
          <rect x={-W / 2 + 30} y={-56} width={W - 60} height={74} rx={8} fill="#fff4d8" stroke={INK} strokeWidth={4} />
          {title && (
            <text y={-6} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={Math.min(46, (W - 80) / (title.length * 0.7))} fill="#8a2a1a">
              {title}
            </text>
          )}
          <path d={`M${-W / 2 + 40} ${-H / 2 + 50}l40 0`} stroke="#ffd0b0" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
        </g>
      ) : (
        <g>
          {/* open: two pages on a leather back */}
          <rect x={-W - 14} y={-H / 2 - 12} width={2 * W + 28} height={H + 28} rx={16} fill="url(#pLeather)" stroke={INK} strokeWidth={6} />
          <path d={`M0 ${-H / 2}Q${-W / 2} ${-H / 2 - 18} ${-W} ${-H / 2}V${H / 2}Q${-W / 2} ${H / 2 - 14} 0 ${H / 2}Z`} fill="url(#pParch)" stroke={INK} strokeWidth={4} />
          <path d={`M0 ${-H / 2}Q${W / 2} ${-H / 2 - 18} ${W} ${-H / 2}V${H / 2}Q${W / 2} ${H / 2 - 14} 0 ${H / 2}Z`} fill="url(#pParch)" stroke={INK} strokeWidth={4} />
          <path d={`M0 ${-H / 2}V${H / 2}`} stroke="#b08a5a" strokeWidth={6} />
          {rows(-1, left, 3)}
          {rows(1, right, 9)}
          {flip > 0 && flip < 1 && (
            <path
              d={`M0 ${-H / 2}Q${W * Math.cos(flip * Math.PI) * 0.5} ${-H / 2 - 30 * Math.sin(flip * Math.PI)} ${W * Math.cos(flip * Math.PI)} ${-H / 2 - 10 * Math.sin(flip * Math.PI)}V${H / 2 - 10 * Math.sin(flip * Math.PI)}Q${W * Math.cos(flip * Math.PI) * 0.5} ${H / 2 - 24 * Math.sin(flip * Math.PI)} 0 ${H / 2}Z`}
              fill="#fff6dc"
              stroke={INK}
              strokeWidth={4}
            />
          )}
        </g>
      )}
    </g>
  );
};
/** a quill writing at x, y */
export const Quill: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = -30}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 0L-6 -30Q-40 -120 -10 -210Q30 -130 6 -30Z" fill="#fffaf0" />
    <path d="M0 0L-2 -170" stroke="#b8a890" strokeWidth={3} />
    <path d="M-6 -60l-14 -10M-8 -90l-16 -12M-6 -120l-14 -14" stroke="#d8cbb4" strokeWidth={3} />
  </g>
);
/** a bag of coins */
export const Bag: React.FC<{x: number; y: number; s?: number; a?: number; label?: string}> = ({x, y, s = 1, a = 0, label}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={6} cy={2} rx={80} ry={12} fill="#3a1a08" opacity={0.22} stroke="none" />
    <path d="M-30 -120Q-20 -100 -44 -86Q-84 -60 -80 -24Q-76 0 0 0Q76 0 80 -24Q84 -60 44 -86Q20 -100 30 -120Q0 -110 -30 -120Z" fill="#e9c98e" />
    <path d="M-36 -98Q0 -84 36 -98" stroke="#a5452e" strokeWidth={8} fill="none" />
    <path d="M-50 -60Q-60 -30 -40 -12" stroke="#fff4d0" strokeWidth={6} fill="none" opacity={0.7} />
    {label && (
      <text y={-50} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#7a3a10" stroke="none">
        {label.split(' ').map((w, i) => (
          <tspan key={i} x={0} dy={i ? 38 : 0}>
            {w}
          </tspan>
        ))}
      </text>
    )}
  </g>
);
/** a ring of big iron keys */
export const Keys: React.FC<{t: number; x: number; y: number; s?: number; swing?: number}> = ({t, x, y, s = 1, swing = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <circle r={30} fill="none" stroke="url(#pGold)" strokeWidth={9} />
    <circle r={30} fill="none" stroke={INK} strokeWidth={1.5} opacity={0.5} />
    {[-28, 0, 26].map((g, i) => (
      <g key={i} transform={`rotate(${g + sn(t, 1.3 + i * 0.2, i * 0.3) * 8 * swing}) translate(0 30)`}>
        <circle cx={0} cy={16} r={14} fill="none" stroke="url(#pGold)" strokeWidth={8} />
        <rect x={-5} y={28} width={10} height={70 + i * 8} rx={4} fill="url(#pGold)" strokeWidth={3} />
        <path d={`M5 ${80 + i * 8}h16v10h-8v8h-8`} fill="url(#pGold)" strokeWidth={3} />
      </g>
    ))}
  </g>
);
/** the British crown */
export const Crown: React.FC<{x: number; y: number; s?: number; a?: number; shade?: boolean}> = ({x, y, s = 1, a = 0, shade}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={shade ? 'none' : INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-90 0Q-100 -60 -70 -90Q-40 -70 -20 -100Q0 -130 20 -100Q40 -70 70 -90Q100 -60 90 0Z" fill={shade ? '#2a2850' : '#b3263a'} />
    <path d="M-92 0Q-96 -80 -60 -96L-40 -60L-16 -110L0 -130L16 -110L40 -60L60 -96Q96 -80 92 0" fill="none" stroke={shade ? 'none' : 'url(#pGold)'} strokeWidth={14} />
    <rect x={-100} y={-10} width={200} height={34} rx={8} fill={shade ? '#2a2850' : 'url(#pGold)'} />
    {!shade && [-60, -20, 20, 60].map((cx) => <circle key={cx} cx={cx} cy={7} r={8} fill={cx % 40 ? '#2a6fd0' : '#d0263a'} strokeWidth={3} />)}
    <path d="M0 -130V-170M-16 -152H16" stroke={shade ? '#2a2850' : 'url(#pGold)'} strokeWidth={12} strokeLinecap="round" />
    <circle cx={0} cy={-130} r={12} fill={shade ? '#2a2850' : 'url(#pGold)'} />
  </g>
);
/** a clay lamp; on 0..1 */
export const Diya: React.FC<{t: number; x: number; y: number; s?: number; on?: number; seed?: number}> = ({t, x, y, s = 1, on = 1, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <circle cx={0} cy={-50} r={110} fill="url(#pSoft)" opacity={on * (0.55 + 0.08 * sn(t, 0.9, seed))} />}
    <ellipse cx={4} cy={4} rx={70} ry={10} fill="#5a3418" opacity={0.25} />
    <path d="M-64 -24Q-60 6 0 6Q50 6 64 -24Q76 -30 92 -34Q70 -14 60 -24Z" fill="url(#pClay)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={0} cy={-24} rx={64} ry={12} fill="#7a3a16" stroke={INK} strokeWidth={4} />
    <path d="M70 -30l10 -8" stroke="#3a2010" strokeWidth={5} strokeLinecap="round" />
    {on > 0 ? (
      <path
        transform={`translate(80 -40) scale(${on * (1 + sn(t, 0.43, seed) * 0.08)} ${on * (1 + sn(t, 0.31, seed + 0.2) * 0.12)}) rotate(${sn(t, 0.7, seed) * 5})`}
        d="M0 0Q-18 -16 -6 -40Q0 -56 2 -70Q14 -46 16 -30Q20 -8 0 0Z"
        fill="url(#pFlame)"
      />
    ) : null}
  </g>
);
/** a little curl of smoke, for a lamp that has gone out (age = seconds since) */
export const Smoke: React.FC<{x: number; y: number; age: number}> = ({x, y, age}) =>
  age < 0 || age > 3 ? null : (
    <path
      d={`M${x} ${y}q-14 -30 4 -60q16 -30 -2 -60`}
      transform={`translate(0 ${-age * 30})`}
      stroke="#a8a8b0"
      strokeWidth={6}
      fill="none"
      strokeLinecap="round"
      opacity={0.6 * (1 - age / 3)}
      strokeDasharray="200"
      strokeDashoffset={200 - cl(age * 2) * 200}
    />
  );
/** a cannon on its carriage, facing right; out = how far it has slid out */
export const Cannon: React.FC<{x: number; y: number; s?: number; flip?: boolean; recoil?: number}> = ({x, y, s = 1, flip, recoil = 0}) => (
  <g transform={`translate(${x - recoil * 20 * (flip ? -1 : 1)} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={70} ry={10} fill="#3a1a08" opacity={0.25} stroke="none" />
    <path d="M-50 -46L76 -60V-36L-50 -20Z" fill="url(#pBronze)" />
    <rect x={70} y={-64} width={14} height={32} rx={5} fill="url(#pBronze)" />
    <path d="M-60 -40Q-70 -34 -60 -26" fill="url(#pBronze)" />
    <path d="M-54 -20L30 -24L20 0H-50Z" fill="url(#pWoodD)" />
    <circle cx={-26} cy={-6} r={16} fill="url(#pWood)" />
    <circle cx={14} cy={-6} r={16} fill="url(#pWood)" />
  </g>
);
/** a Company soldier (sepoy) or one of the host's own guards; tiny, toy-like */
export const Soldier: React.FC<{t: number; x: number; y: number; s?: number; kind?: 'sepoy' | 'guard' | 'officer'; step?: number; look?: number; seed?: number; grey?: number}> = ({
  t,
  x,
  y,
  s = 1,
  kind = 'sepoy',
  step = 0,
  look = 0,
  seed = 0,
  grey = 0,
}) => {
  const coat = grey ? '#9a9a9a' : kind === 'guard' ? 'url(#pSaff)' : 'url(#pScarlet)',
    hat = kind === 'guard' ? ROSE : kind === 'officer' ? '#1d1d2a' : '#20243a',
    skin = kind === 'officer' ? '#f2b49a' : '#b97a4a',
    sw = Math.sin(step * Math.PI * 2) * 16,
    bob = Math.abs(Math.sin(step * Math.PI * 2)) * 4;
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${s})`} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={bob + 2} rx={26} ry={6} fill="#3a1a08" opacity={0.25} stroke="none" />
      <path d={`M-7 -46L${-8 - sw * 0.5} 0M7 -46L${8 + sw * 0.5} 0`} stroke={INK} strokeWidth={13} />
      <path d={`M-7 -46L${-8 - sw * 0.5} 0M7 -46L${8 + sw * 0.5} 0`} stroke="#fbf6ea" strokeWidth={8} />
      <path d="M-18 -98Q-20 -60 -16 -44H16Q20 -60 18 -98Q0 -106 -18 -98Z" fill={coat} />
      <path d="M-15 -96L15 -50M15 -96L-15 -50" stroke="#fffaf0" strokeWidth={5} />
      {/* musket or spear */}
      {kind === 'guard' ? (
        <g>
          <path d="M24 -20V-150" stroke="#7a4a20" strokeWidth={5} />
          <path d="M24 -150l-7 -2l7 -22l7 22Z" fill="url(#pSilver)" strokeWidth={2.5} />
        </g>
      ) : kind === 'sepoy' ? (
        <path d="M22 -30L26 -140" stroke="#6a4020" strokeWidth={6} />
      ) : (
        <path d="M22 -50L46 -36" stroke="#c0c8d0" strokeWidth={4} />
      )}
      <circle cx={20} cy={-62} r={7} fill={skin} />
      <g transform={`translate(0 -114) rotate(${look * 14})`}>
        <circle r={15} fill={skin} />
        {/* eyes turn where the head looks */}
        <circle cx={-5 + look * 5} cy={0} r={2.6} fill="#1a1010" stroke="none" />
        <circle cx={5 + look * 5} cy={0} r={2.6} fill="#1a1010" stroke="none" />
        {kind === 'officer' ? (
          <path d="M-22 -8H22L14 -14Q0 -34 -14 -14Z" fill={hat} />
        ) : kind === 'guard' ? (
          <path d="M-17 -6Q-20 -26 0 -28Q20 -26 17 -6Q0 -12 -17 -6Z" fill={hat} />
        ) : (
          <path d="M-15 -6L-13 -30H13L15 -6Q0 -10 -15 -6Z" fill={hat} />
        )}
        {kind !== 'officer' && <circle cx={0} cy={kind === 'guard' ? -20 : -24} r={3.5} fill={kind === 'guard' ? '#fff3b0' : '#f2c84a'} strokeWidth={1.5} />}
      </g>
    </g>
  );
};
/** a waving flag on a pole: 'company' (red and white stripes, a cross in the corner) or 'nawab' (a saffron pennant) */
export const Flag: React.FC<{t: number; x: number; y: number; s?: number; kind?: 'company' | 'nawab' | 'rebel'; up?: number; pole?: number; seed?: number; grey?: number; bare?: boolean}> = ({
  t,
  x,
  y,
  s = 1,
  kind = 'company',
  up = 1,
  pole = 260,
  seed = 0,
  grey = 0,
  bare = false,
}) => {
  const w = (i: number) => sn(t, 1.1, seed + i * 0.12) * 10,
    fy = -pole + (1 - up) * (pole - 70);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      {!bare && <path d={`M0 0V${-pole - 10}`} stroke="#6e3c1c" strokeWidth={8} />}
      {!bare && <circle cx={0} cy={-pole - 14} r={8} fill="url(#pGold)" strokeWidth={3} />}
      <g transform={`translate(0 ${fy})`}>
        {kind === 'company' ? (
          <g>
            <path d={`M0 0C40 ${w(0)} 80 ${-w(1)} 120 ${w(2)}V${72 + w(2)}C80 ${72 - w(1)} 40 ${72 + w(0)} 0 72Z`} fill={grey ? '#ccc' : '#fff'} />
            {[0, 2, 4].map((i) => (
              <path key={i} d={`M0 ${i * 12 + 12}C40 ${i * 12 + 12 + w(0)} 80 ${i * 12 + 12 - w(1)} 120 ${i * 12 + 12 + w(2)}V${i * 12 + 24 + w(2)}C80 ${i * 12 + 24 - w(1)} 40 ${i * 12 + 24 + w(0)} 0 ${i * 12 + 24}Z`} fill={grey ? '#888' : '#d0262e'} stroke="none" />
            ))}
            <rect x={2} y={2} width={46} height={34} fill="#fff" strokeWidth={2} />
            <path d="M25 4V34M4 19H46" stroke={grey ? '#888' : '#d0262e'} strokeWidth={7} />
            <path d={`M0 0C40 ${w(0)} 80 ${-w(1)} 120 ${w(2)}V${72 + w(2)}C80 ${72 - w(1)} 40 ${72 + w(0)} 0 72Z`} fill="none" />
          </g>
        ) : (
          <path d={`M0 0C50 ${w(0)} 90 ${10 - w(1)} 150 ${30 + w(2)}C90 ${44 - w(1)} 50 ${66 + w(0)} 0 76Z`} fill={grey ? '#aaa' : kind === 'nawab' ? 'url(#pSaff)' : '#f07a1a'} />
        )}
      </g>
    </g>
  );
};
/** a small warehouse with a tiled roof, in the whitewash and terracotta of the painted fort */
export const Shed: React.FC<{x: number; y: number; s?: number; sq?: number}> = ({x, y, s = 1, sq = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.3)} ${s * (1 - sq)})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={30} cy={6} rx={200} ry={18} fill="#7a5a30" opacity={0.25} stroke="none" />
    {/* side wall in shade, front wall in sun */}
    <path d="M110 -150L190 -190V-30L110 0Z" fill="#d9ccb6" />
    <rect x={-130} y={-150} width={240} height={150} fill="url(#pWall)" />
    <path d="M-130 -150H110V-128H-130Z" fill="#000" opacity={0.08} stroke="none" />
    {[...Array(5)].map((_, i) => (
      <path key={i} d={`M${-110 + i * 50} ${-40 - (i % 2) * 50}h22`} stroke="#d8ccb4" strokeWidth={3} />
    ))}
    {/* tiled roof with a ridge */}
    <path d="M-150 -146L-40 -232H90L210 -186L118 -146Z" fill="url(#pRoof)" />
    <path d="M90 -232L210 -186L196 -180L84 -224Z" fill="#8a3020" stroke="none" opacity={0.5} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path key={i} d={`M${-128 + i * 46} -150L${-24 + i * 22} -230`} stroke="#9a3a22" strokeWidth={3} />
    ))}
    <path d="M-150 -146H118" stroke="#f7a87a" strokeWidth={5} />
    {/* arched doors and a window with green shutters */}
    <path d="M-40 0V-80Q-40 -110 -10 -110Q20 -110 20 -80V0Z" fill="url(#pWoodD)" />
    <path d="M-10 -110V0" stroke={INK} strokeWidth={3} />
    <rect x={-112} y={-112} width={40} height={44} rx={4} fill="#3d5a6a" />
    <rect x={-124} y={-112} width={12} height={44} fill="#5f9a6e" strokeWidth={3} />
    <rect x={-72} y={-112} width={12} height={44} fill="#5f9a6e" strokeWidth={3} />
    <rect x={52} y={-112} width={40} height={44} rx={4} fill="#3d5a6a" />
    <rect x={40} y={-112} width={12} height={44} fill="#5f9a6e" strokeWidth={3} />
    <rect x={92} y={-112} width={12} height={44} fill="#5f9a6e" strokeWidth={3} />
    {/* bales at the door */}
    <rect x={30} y={-34} width={46} height={34} rx={10} fill={ROSE} strokeWidth={3} />
    <rect x={-92} y={-30} width={42} height={30} rx={10} fill="#4a5bd0" strokeWidth={3} />
  </g>
);
/** a white fort wall that rises from the ground: up 0..1, merlons, a walkway and light from the left */
export const Rampart: React.FC<{x: number; y: number; w: number; h?: number; up?: number; slits?: boolean}> = ({x, y, w, h = 200, up = 1, slits = true}) => {
  const H = h * up,
    n = Math.max(2, Math.round(w / 70)),
    D = 26; // how deep the top of the wall looks
  if (up <= 0) return null;
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <ellipse cx={20} cy={6} rx={w * 0.55} ry={16} fill="#7a5a30" opacity={0.25} stroke="none" />
      {/* the right end in shade */}
      <path d={`M${w / 2} 0V${-H}L${w / 2 + 30} ${-H - D}V${-D}Z`} fill="#d6c8b0" />
      <path d={`M${-w / 2} ${-H}L${-w / 2 + 30} ${-H - D}H${w / 2 + 30}L${w / 2} ${-H}Z`} fill="#efe6d4" />
      <rect x={-w / 2} y={-H} width={w} height={H} fill="url(#pWall)" />
      {/* stone courses, staggered */}
      {[...Array(Math.floor(H / 34))].map((_, i) => (
        <g key={i}>
          <path d={`M${-w / 2} ${-i * 34 - 34}H${w / 2}`} stroke="#d4c8b0" strokeWidth={2.5} />
          {[...Array(Math.floor(w / 90))].map((__, j) => (
            <path key={j} d={`M${-w / 2 + 45 + j * 90 + (i % 2) * 45} ${-i * 34}v-34`} stroke="#d4c8b0" strokeWidth={2.5} />
          ))}
        </g>
      ))}
      {/* a soft shadow under the walkway, weathering at the foot */}
      <rect x={-w / 2} y={-H} width={w} height={16} fill="#8a6a40" opacity={0.15} stroke="none" />
      <rect x={-w / 2} y={-30} width={w} height={30} fill="#b89a6a" opacity={0.18} stroke="none" />
      {[...Array(n)].map((_, i) => (
        <g key={i}>
          <path d={`M${-w / 2 + (i * w) / n + 6} ${-H}V${-H - 38}L${-w / 2 + (i * w) / n + 18} ${-H - 46}H${-w / 2 + ((i + 1) * w) / n - 4}V${-H - 8}`} fill="#d8ccb6" />
          <rect x={-w / 2 + (i * w) / n + 6} y={-H - 38} width={w / n - 22} height={38} fill="url(#pWall)" />
        </g>
      ))}
      {slits && up > 0.6 && [...Array(Math.floor(w / 160))].map((_, i) => <rect key={i} x={-w / 2 + 70 + i * 160} y={-H * 0.6} width={12} height={36} rx={6} fill="#4a3a30" strokeWidth={2} />)}
      <path d={`M${-w / 2 + 10} ${-H + 8}V-8`} stroke="#fff" strokeWidth={6} opacity={0.7} />
    </g>
  );
};
/** a sailing ship, side on, facing right */
export const Ship: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; seed?: number}> = ({t, x, y, s = 1, flip, seed = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.4, seed) * 5}) rotate(${sn(t, 3.1, seed) * 1.5}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-170 -40H170L130 20H-140Z" fill="url(#pWoodD)" />
    <path d="M-168 -40H170" stroke="url(#pGold)" strokeWidth={8} />
    <path d="M-150 -40V-80H-90V-40Z" fill="url(#pWood)" />
    {[-40, 60].map((mx, i) => (
      <g key={i}>
        <path d={`M${mx} -40V-${i ? 250 : 290}`} stroke="#6e3c1c" strokeWidth={7} />
        <path d={`M${mx - 70} -${i ? 230 : 270}Q${mx + 10 + sn(t, 2, seed) * 6} -${i ? 190 : 225} ${mx - 70} -${i ? 140 : 160}H${mx + 70}Q${mx + 90 + sn(t, 2, seed) * 6} -${i ? 190 : 225} ${mx + 70} -${i ? 230 : 270}Z`} fill="#fffaf0" />
        <path d={`M${mx - 60} -${i ? 130 : 150}Q${mx + 10} -${i ? 100 : 115} ${mx - 60} -${i ? 60 : 70}H${mx + 60}Q${mx + 80} -${i ? 100 : 115} ${mx + 60} -${i ? 130 : 150}Z`} fill="#fffaf0" />
      </g>
    ))}
    <path d="M-40 -290l40 10l-40 10Z" fill="#d0262e" />
  </g>
);
/** a little spinning globe on a brass stand; lit = how much of it is lit up gold */
export const Globe: React.FC<{t: number; x: number; y: number; r?: number; lit?: number; spin?: number}> = ({t, x, y, r = 150, lit = 0, spin = 0}) => {
  const id = 'globe' + Math.round(x);
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <ellipse cx={0} cy={r + 70} rx={r * 0.7} ry={16} fill="#3a1a08" opacity={0.2} stroke="none" />
      <path d={`M-60 ${r + 70}H60L40 ${r + 40}H-40Z`} fill="url(#pBronze)" />
      <path d={`M0 ${r + 40}V${r + 10}`} stroke="#8a5a14" strokeWidth={14} />
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle r={r} fill="url(#pSea)" />
      <g clipPath={`url(#${id})`} stroke="none">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const X = ((((i * 0.37 + spin) % 2) + 2) % 2) * 2 * r - 1.3 * r;
          return (
            <path
              key={i}
              transform={`translate(${X} ${(rnd(i) - 0.5) * r * 1.1}) scale(${(0.42 + rnd(i * 7) * 0.2) * r / 66})`}
              d={i % 2 ? `M-40 -50Q10 -90 50 -50Q80 -10 40 30Q0 70 -20 40Q-60 0 -40 -50Z` : `M-30 -60Q20 -70 40 -30Q60 10 20 20Q10 60 -20 50Q-50 20 -50 -10Q-50 -40 -30 -60Z`}
              fill="#7cc46a"
              stroke={INK}
              strokeWidth={3}
            />
          );
        })}
        {lit > 0 && (
          <g>
            <rect x={-r} y={-r} width={r * lit} height={2 * r} fill="#ffd23a" opacity={0.6} />
            <path d={`M${-r + r * lit} ${-r}V${r}`} stroke="#fff6c0" strokeWidth={6} opacity={0.9} />
          </g>
        )}
        <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.3} ry={r * 0.18} fill="#fff" opacity={0.45} transform="rotate(-30)" />
      </g>
      <circle r={r} fill="none" />
      <path d={`M${-r - 18} 0A${r + 18} ${r + 18} 0 0 1 ${r + 18} 0`} fill="none" stroke="url(#pBronze)" strokeWidth={10} transform="rotate(-20)" />
    </g>
  );
};
/** the whole map of India on a parchment, with places marked; owned = how far each region has turned to the Company's red */
export const MAP_K = 1.25;
export const mapPt = (lon: number, lat: number): P => {
  const [x, y] = mapXY(lon, lat);
  return [(x - 400) * MAP_K, (y - 400) * MAP_K];
};
export const IndiaMap: React.FC<{t: number; x: number; y: number; s?: number; marks?: {lon: number; lat: number; name: string; owned: number; r?: number; lx?: number; ly?: number}[]; note?: boolean}> = ({t, x, y, s = 1, marks = [], note = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-470} y={-520} width={940} height={1040} rx={20} fill="url(#pParch)" stroke={INK} strokeWidth={6} />
    <g transform={`scale(${MAP_K}) translate(-400 -400)`}>
      <path d={INDIA} fill="#f3d79a" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d={LANKA} fill="#e6e2d8" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </g>
    {marks.map((m, i) => {
      const [mx, my] = mapPt(m.lon, m.lat),
        R = (m.r || 70) * (1 + 0.25 * Math.sin(cl(m.owned) * Math.PI));
      return (
        <g key={i}>
          <circle cx={mx} cy={my} r={R} fill={m.owned > 0.5 ? '#d0262e' : '#f39c1f'} opacity={0.55} stroke={INK} strokeWidth={3} transform={`translate(${mx} ${my}) scale(${Math.abs(Math.cos(cl(m.owned) * Math.PI))} 1) translate(${-mx} ${-my})`} />
          <circle cx={mx} cy={my} r={9} fill={NAVY} />
          <text x={mx + (m.lx || 0)} y={my + (m.ly ?? R + 44)} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY} stroke="#fff8e4" strokeWidth={9} paintOrder="stroke">
            {m.name}
          </text>
        </g>
      );
    })}
    {note && (
      <text x={440} y={-470} textAnchor="end" fontFamily={fontFamily} fontWeight={700} fontSize={36} fill="#8a6a4a">
        regions not to scale
      </text>
    )}
  </g>
);
/** a little wooden cradle on rockers, with a royal seal on it; crossed 0..1 */
export const Cradle: React.FC<{t: number; x: number; y: number; s?: number; crossed?: number}> = ({t, x, y, s = 1, crossed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={4} rx={120} ry={12} fill="#3a1a08" opacity={0.2} stroke="none" />
    <g transform={`rotate(${sn(t, 1.6) * 5} 0 -10)`}>
      <path d="M-120 -30Q0 30 120 -30" fill="none" stroke="#6e3c1c" strokeWidth={12} />
      <path d="M-120 -30Q0 30 120 -30" fill="none" stroke="#b97a40" strokeWidth={5} />
      <path d="M-70 -14V-40M70 -14V-40" stroke="#6e3c1c" strokeWidth={10} />
      <path d="M-100 -150Q-110 -40 0 -36Q110 -40 100 -150Z" fill="url(#pWood)" />
      {[-60, -30, 0, 30, 60].map((d) => (
        <path key={d} d={`M${d} -140V${-46 + Math.abs(d) * 0.1}`} stroke="#8a4f22" strokeWidth={4} />
      ))}
      <path d="M-104 -150H104" stroke="url(#pGold)" strokeWidth={12} />
      <path d="M-100 -150Q-90 -220 0 -226Q60 -226 80 -190" fill="#ffd6e2" />
      <path d="M-96 -152Q-80 -205 0 -212" fill="none" stroke="#fff0f4" strokeWidth={4} />
      {/* the baby, asleep, peeking out under the hood */}
      <g transform="translate(-6 -184)">
        <circle r={36} fill="#c98957" strokeWidth={4} />
        <circle cx={-14} cy={10} r={7} fill="#e88a7a" opacity={0.5} stroke="none" />
        <circle cx={18} cy={10} r={7} fill="#e88a7a" opacity={0.5} stroke="none" />
        <path d="M-18 0q6 5 12 0M6 0q6 5 12 0" fill="none" strokeWidth={3.5} />
        <path d="M-4 16q4 3 8 0" fill="none" strokeWidth={3} />
        <path d="M-36 -6Q-34 -44 0 -44Q34 -44 36 -6Q18 -22 0 -20Q-18 -22 -36 -6Z" fill="#ffd23a" strokeWidth={3.5} />
      </g>
      <path d="M-104 -118Q0 -150 104 -118L104 -150H-104Z" fill="#ffd6e2" />
      <g transform="translate(0 -96)">
        <circle r={28} fill="#c0262e" strokeWidth={4} />
        <circle r={17} fill="none" stroke="#7d1018" strokeWidth={3} />
        <path d="M-9 -4L0 -12L9 -4L6 8H-6Z" fill="#7d1018" stroke="none" />
      </g>
    </g>
    {crossed > 0 && <path d={`M-90 -200L${-90 + 180 * cl(crossed * 2)} ${-200 + 170 * cl(crossed * 2)}M90 -200L${90 - 180 * cl(crossed * 2 - 1)} ${-200 + 170 * cl(crossed * 2 - 1)}`} stroke="#d0262e" strokeWidth={18} fill="none" />}
  </g>
);
/** a small token of an army seen from above at a slant: a block of tiny tents and spears */
export const Troop: React.FC<{t: number; x: number; y: number; c: string; s?: number; still?: number; seed?: number}> = ({t, x, y, c, s = 1, still = 0, seed = 0}) => {
  const j = (1 - still) * sn(t, 0.6 + rnd(seed) * 0.4, rnd(seed * 3)) * 3;
  return (
    <g transform={`translate(${x} ${y + j}) scale(${s})`} stroke={INK} strokeWidth={2.5} strokeLinejoin="round">
      <ellipse cx={2} cy={2} rx={20} ry={6} fill="#3a1a08" opacity={0.2} stroke="none" />
      <path d="M-14 0L0 -26L14 0Z" fill={c} />
      <path d="M0 -26V-40" stroke="#6e3c1c" strokeWidth={3} />
      <path d="M0 -40l12 4l-12 4Z" fill={c} strokeWidth={1.5} />
    </g>
  );
};
/** a soft round glow of light, cheaper than a blur */
export const Soft: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => <circle cx={x} cy={y} r={r} fill="url(#pSoft)" opacity={o} />;
/** a puff of dust where something lands */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; w?: number; c?: string}> = ({t, a, x, y, w = 200, c = '#f3e2c0'}) => {
  const d = (t - a) / 0.9;
  if (d < 0 || d > 1) return null;
  return (
    <g opacity={1 - d}>
      {[...Array(9)].map((_, i) => {
        const s = i % 2 ? 1 : -1,
          q = eo(d);
        return <circle key={i} cx={x + s * (w * 0.2 + q * w * (0.3 + rnd(i) * 0.5))} cy={y - q * 40 * rnd(i * 3) - 10} r={(18 + rnd(i * 5) * 22) * (0.5 + q)} fill={c} />;
      })}
    </g>
  );
};
/** a hand drawn chalk outline of a little square on the floor, drawn as p goes 0..1 */
export const Chalk: React.FC<{x: number; y: number; w: number; p: number; o?: number}> = ({x, y, w, p, o = 1}) =>
  p <= 0 ? null : (
    <path
      d={`M${x - w / 2} ${y - w * 0.18}L${x + w / 2 + 4} ${y - w * 0.2}L${x + w / 2 + 30} ${y + w * 0.16}L${x - w / 2 - 26} ${y + w * 0.18}Z`}
      fill="none"
      stroke="#ffffff"
      strokeWidth={7}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={`${p * 4 * w} 9999`}
      opacity={0.92 * o}
    />
  );
