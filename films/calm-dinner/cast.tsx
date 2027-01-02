// The cast, props and sets of "Why Did the Dinner Stay on the Table?". People and places are painted (pictures.json);
// the table, the cloth, every plate, glass, candlestick, jug, clock, trolley, bus and arrow are drawn here, once, and reused.
import React from 'react';
import {Glow, Pic, back, blink, cl, eo, fontFamily, mix, mixc, pr, rnd, sn, type P} from '@kit';

export const INK = '#5b3a22'; // the warm brown outline of the paintings
export const NAVY = '#16324f';
export const ROSE = '#e0607e';
export const SAFFRON = '#f39a1e';
export const ROYAL = '#2f5fb8';
export const PURPLE = '#8a1f5c';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** gradients for everything drawn here; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="cSilver" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#8d96a3" />
      <stop offset=".3" stopColor="#f6f8fb" />
      <stop offset=".55" stopColor="#c3cad4" />
      <stop offset="1" stopColor="#7a8391" />
    </linearGradient>
    <linearGradient id="cGold" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#b7791c" />
      <stop offset=".35" stopColor="#ffe9a0" />
      <stop offset=".6" stopColor="#e7b64a" />
      <stop offset="1" stopColor="#9a5f12" />
    </linearGradient>
    <linearGradient id="cGoldV" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".45" stopColor="#e7b64a" />
      <stop offset="1" stopColor="#a8661a" />
    </linearGradient>
    <radialGradient id="cPlate" cx=".4" cy=".35" r=".75">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#fbf4e6" />
      <stop offset="1" stopColor="#e4d6bd" />
    </radialGradient>
    <linearGradient id="cCloth" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f6f1ea" />
      <stop offset="1" stopColor="#ddd3c6" />
    </linearGradient>
    <linearGradient id="cClothTop" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f1ece4" />
      <stop offset="1" stopColor="#ffffff" />
    </linearGradient>
    <linearGradient id="cMarble" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fffaf2" />
      <stop offset=".5" stopColor="#f3e8da" />
      <stop offset="1" stopColor="#fbf3e8" />
    </linearGradient>
    <linearGradient id="cMarbleEdge" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#eadccb" />
      <stop offset="1" stopColor="#bfa98f" />
    </linearGradient>
    <linearGradient id="cWood" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#6e3b1c" />
      <stop offset=".35" stopColor="#b86f3a" />
      <stop offset=".7" stopColor="#94552b" />
      <stop offset="1" stopColor="#5e3016" />
    </linearGradient>
    <linearGradient id="cWoodV" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c9834a" />
      <stop offset="1" stopColor="#7a4220" />
    </linearGradient>
    <linearGradient id="cJuice" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#b02a74" />
      <stop offset="1" stopColor="#6e1248" />
    </linearGradient>
    <radialGradient id="cGlass" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".9" />
      <stop offset=".5" stopColor="#dff3fb" stopOpacity=".55" />
      <stop offset="1" stopColor="#9fc9da" stopOpacity=".7" />
    </radialGradient>
    <radialGradient id="cFlame" cx=".5" cy=".7" r=".6">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".4" stopColor="#ffe680" />
      <stop offset="1" stopColor="#ff8a1e" />
    </radialGradient>
    <linearGradient id="cBlue" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5b8fe0" />
      <stop offset="1" stopColor="#1f3f86" />
    </linearGradient>
    <linearGradient id="cCream" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset="1" stopColor="#efe2c8" />
    </linearGradient>
    <linearGradient id="cWin" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#d9f1ff" />
      <stop offset=".5" stopColor="#9fd0ee" />
      <stop offset="1" stopColor="#6aa8d6" />
    </linearGradient>
    <linearGradient id="cMaroon" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c8475a" />
      <stop offset="1" stopColor="#6d1726" />
    </linearGradient>
  </defs>
);

/* ================= people ================= */
type Eyes = {front?: [number, number, number, number]; side?: [number, number, number]; brow?: string; mouth?: [number, number, number]; lash?: boolean};
type Pose = {k: number; foot: P; eyes?: Eyes};
/** k: how big this picture is drawn compared with bhandari_proud; foot: the point between the feet; eyes in the picture's own pixels */
export const POSES = {
  bhandari_proud: {k: 1, foot: [245, 1396], eyes: {front: [246, 188, 40, 14.5], mouth: [246, 263, 30]}},
  bhandari_horror: {k: 1, foot: [318, 1386], eyes: {front: [318, 177, 38, 14.5]}},
  bhandari_catch: {k: 0.92, foot: [470, 1088], eyes: {side: [655, 196, 14]}},
  bhandari_push: {k: 0.93, foot: [330, 1250], eyes: {side: [670, 190, 14]}},
  tara_explain: {k: 0.9, foot: [430, 1272], eyes: {front: [404, 196, 40, 15], brow: '#2b1a14', mouth: [405, 252, 30], lash: true}},
  tara_pull: {k: 0.86, foot: [400, 1186], eyes: {front: [566, 166, 34, 14], brow: '#2b1a14', mouth: [560, 226, 26], lash: true}},
  peacock_strut: {k: 0.62, foot: [1030, 1030]},
} satisfies Record<string, Pose>;
export type Who = keyof typeof POSES;
const SIZE: Record<Who, [number, number]> = {
  bhandari_proud: [489, 1409],
  bhandari_horror: [635, 1400],
  bhandari_catch: [988, 1105],
  bhandari_push: [1051, 1277],
  tara_explain: [690, 1302],
  tara_pull: [1045, 1204],
  peacock_strut: [1400, 1084],
};
export type Look = 'calm' | 'happy' | 'shock' | 'sour' | 'grit' | 'smug' | 'stare';
/** where a pixel of a pose lands on screen. h = how tall Mr Bhandari stands on screen */
export const at = (id: Who, x: number, y: number, h: number, px: number, py: number, flip = false, a = 0): P => {
  const p = POSES[id] as Pose,
    k = (h / 1409) * p.k,
    dx = (px - p.foot[0]) * k * (flip ? -1 : 1),
    dy = (py - p.foot[1]) * k,
    g = (a * Math.PI) / 180;
  return [x + dx * Math.cos(g) - dy * Math.sin(g), y + dx * Math.sin(g) + dy * Math.cos(g)];
};
const Eye1: React.FC<{t: number; x: number; y: number; r: number; look: Look; lx: number; ly: number; seed: number; lash?: boolean; still?: boolean; d?: number}> = ({t, x, y, r, look, lx, ly, seed, lash, still, d = 1}) => {
  const b = still || look === 'stare' ? 0 : blink(t, seed),
    rx = r * (look === 'shock' ? 1.25 : 1),
    ry = r * (look === 'shock' ? 1.45 : 1.2),
    lid = look === 'sour' ? 0.5 : look === 'smug' ? 0.42 : look === 'grit' ? 0.3 : 0,
    L = Math.max(lid, b);
  if (look === 'happy' || b > 0.9)
    return <path d={`M${x - rx} ${y + (look === 'happy' ? r * 0.2 : 0)}Q${x} ${y + (look === 'happy' ? -r * 1.1 : r * 0.5)} ${x + rx} ${y + (look === 'happy' ? r * 0.2 : 0)}`} stroke="#2a1510" strokeWidth={r * 0.32} fill="none" strokeLinecap="round" />;
  const id = `ey${Math.round(x * 10)}_${Math.round(y * 10)}`;
  const pr2 = r * (look === 'shock' ? 0.42 : 0.62);
  return (
    <g>
      <clipPath id={id}>
        <ellipse cx={x} cy={y} rx={rx} ry={ry} />
      </clipPath>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fffaf2" />
      <g clipPath={`url(#${id})`}>
        <circle cx={x + lx * rx * 0.45} cy={y + ly * ry * 0.4 + r * 0.08} r={pr2} fill="#3b2216" />
        <circle cx={x + lx * rx * 0.45} cy={y + ly * ry * 0.4 + r * 0.08} r={pr2 * 0.55} fill="#120806" />
        <circle cx={x + lx * rx * 0.45 + pr2 * 0.35} cy={y + ly * ry * 0.4 - pr2 * 0.35} r={pr2 * 0.3} fill="#fff" />
        {L > 0 && <rect x={x - rx * 1.2} y={y - ry * 1.1} width={rx * 2.4} height={ry * 2.2 * L} fill="#b87850" />}
        {L > 0 && <path d={`M${x - rx * 1.1} ${y - ry * 1.1 + ry * 2.2 * L}H${x + rx * 1.1}`} stroke="#4a2a1a" strokeWidth={r * 0.2} />}
      </g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke="#3a2016" strokeWidth={r * 0.14} />
      {lash && <path d={`M${x + d * rx * 0.75} ${y - ry * 0.75}l${d * r * 0.45} ${-r * 0.35}`} stroke="#2a1510" strokeWidth={r * 0.22} strokeLinecap="round" />}
    </g>
  );
};
/** one of the painted people, with eyes (and for Tara brows and a mouth) drawn on top so they can act.
 *  x,y = the point between the feet; h = Mr Bhandari's standing height on screen; a = lean in degrees about the feet */
export const Actor: React.FC<{t: number; id: Who; x: number; y: number; h: number; look?: Look; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; seed?: number; talk?: number; still?: boolean; sx?: number; sy?: number; shadow?: number}> = ({
  t, id, x, y, h, look = 'calm', lx = 0, ly = 0, a = 0, flip, o = 1, seed = 0.3, talk = 0, still, sx = 1, sy = 1, shadow = 0.28,
}) => {
  if (o <= 0) return null;
  const p = POSES[id] as Pose,
    [W, H] = SIZE[id],
    k = (h / 1409) * p.k,
    br = still ? 0 : sn(t, 3.1, seed) * 0.006,
    e = p.eyes;
  const brow = (ex: number, ey: number, r: number, d: number) => {
    const tilt = look === 'sour' || look === 'grit' ? -16 * d : look === 'shock' ? 4 * d : look === 'smug' ? (d > 0 ? -10 : 8) : 3 * d,
      up = look === 'shock' ? r * 2.6 : r * 1.9;
    return <rect x={ex - r * 1.05} y={ey - up - r * 0.22} width={r * 2.1} height={r * 0.44} rx={r * 0.22} fill={e?.brow} transform={`rotate(${tilt} ${ex} ${ey - up})`} />;
  };
  return (
    <g opacity={cl(o)}>
      {shadow > 0 && <ellipse cx={x} cy={y + 2} rx={W * k * (id === 'peacock_strut' ? 0.32 : 0.36) * sx} ry={W * k * 0.05 + 6} fill="#6a3d22" opacity={shadow} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * sx} ${k * sy * (1 + br)}) translate(${-p.foot[0]} ${-p.foot[1]})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {e?.front && (
          <g>
            {[-1, 1].map((d) => (
              <g key={d}>
                <Eye1 t={t} x={e.front![0] + d * e.front![2]} y={e.front![1]} r={e.front![3]} look={look} lx={flip ? -lx : lx} ly={ly} seed={seed} lash={e.lash} still={still} d={d} />
                {e.brow && brow(e.front![0] + d * e.front![2], e.front![1], e.front![3], d)}
              </g>
            ))}
          </g>
        )}
        {e?.side && <Eye1 t={t} x={e.side[0]} y={e.side[1]} r={e.side[2]} look={look} lx={0.6} ly={ly} seed={seed} still={still} />}
        {e?.mouth &&
          (() => {
            const [mx, my, mw] = e.mouth!,
              op = look === 'shock' ? 1 : talk > 0 ? Math.abs(Math.sin(t * 13 + seed)) * talk : 0;
            if (look === 'grit')
              return (
                <g>
                  <rect x={mx - mw * 0.6} y={my - mw * 0.2} width={mw * 1.2} height={mw * 0.42} rx={mw * 0.18} fill="#fff" stroke="#6b2a2a" strokeWidth={3} />
                  <path d={`M${mx - mw * 0.6} ${my}H${mx + mw * 0.6}`} stroke="#c9a9a0" strokeWidth={2} />
                </g>
              );
            if (op > 0.15) return <ellipse cx={mx} cy={my + mw * 0.05} rx={mw * (look === 'shock' ? 0.28 : 0.4)} ry={mw * (0.12 + 0.3 * op)} fill="#7a2630" stroke="#5a1a20" strokeWidth={2.5} />;
            const smile = look === 'happy' || look === 'smug' ? 0.45 : look === 'sour' ? -0.2 : 0.25;
            return <path d={`M${mx - mw / 2} ${my}Q${mx + (look === 'smug' ? mw * 0.2 : 0)} ${my + mw * smile} ${mx + mw / 2} ${my - (look === 'smug' ? mw * 0.15 : 0)}`} stroke="#7a2630" strokeWidth={mw * 0.16} fill="none" strokeLinecap="round" />;
          })()}
      </g>
    </g>
  );
};

/* ================= the table and what is on it ================= */
/** a dinner plate seen from slightly above; s = diameter. face: 0 none, or a mood */
export type PlateFace = 'sleep' | 'calm' | 'offended' | 'stubborn' | 'wow' | null;
export const Plate: React.FC<{t?: number; x: number; y: number; s?: number; tilt?: number; face?: PlateFace; a?: number; o?: number; plastic?: string; seed?: number}> = ({t = 0, x, y, s = 80, tilt = 0.32, face = null, a = 0, o = 1, plastic, seed = 0}) => {
  const rx = s / 2,
    ry = rx * tilt,
    lw = cl(s * 0.025, 1.4, 4.5);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <ellipse cy={ry * 0.55} rx={rx * 1.02} ry={ry * 0.9} fill="#5a3a20" opacity=".22" />
      <ellipse cy={ry * 0.18} rx={rx} ry={ry} fill={plastic || '#d9c8aa'} stroke={INK} strokeWidth={lw} />
      <ellipse rx={rx} ry={ry} fill={plastic ? mixc(plastic, '#ffffff', 0.35) : 'url(#cPlate)'} stroke={INK} strokeWidth={lw} />
      {!plastic && <ellipse rx={rx * 0.86} ry={ry * 0.86} fill="none" stroke="#d9a63a" strokeWidth={Math.max(1.2, s * 0.03)} />}
      <ellipse cy={ry * 0.06} rx={rx * 0.58} ry={ry * 0.58} fill="none" stroke={plastic ? mixc(plastic, '#000000', 0.15) : '#eadfcb'} strokeWidth={lw} />
      <ellipse cx={-rx * 0.42} cy={-ry * 0.42} rx={rx * 0.22} ry={ry * 0.18} fill="#fff" opacity=".8" />
      {face && (
        <g transform={`scale(1 ${cl(tilt / 0.34, 0.55, 1)})`}>
          <PlateFaceArt t={t} rx={rx} ry={ry} face={face} seed={seed} />
        </g>
      )}
    </g>
  );
};
const PlateFaceArt: React.FC<{t: number; rx: number; ry: number; face: PlateFace; seed: number}> = ({t, rx, ry, face, seed}) => {
  const g = rx * 0.24,
    er = rx * 0.085,
    y0 = -ry * 0.05;
  const closed = face === 'sleep' || (face === 'calm' && blink(t, seed) > 0.5);
  return (
    <g strokeLinecap="round">
      {[-1, 1].map((d) =>
        closed ? (
          <path key={d} d={`M${d * g - er} ${y0}q${er} ${er * 0.8} ${er * 2} 0`} stroke={NAVY} strokeWidth={er * 0.45} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d * g} cy={y0} rx={er * (face === 'wow' ? 1.25 : 1)} ry={er * (face === 'wow' ? 1.5 : 1.15)} fill="#fff" stroke={NAVY} strokeWidth={er * 0.3} />
            <circle cx={d * g + er * 0.15} cy={y0 + er * 0.15} r={er * 0.55} fill={NAVY} />
            {(face === 'offended' || face === 'stubborn') && (
              <path d={`M${d * g - er * 1.4} ${y0 - er * (d > 0 && face === 'offended' ? 2.6 : 1.4)}L${d * g + er * 1.3} ${y0 - er * (d > 0 && face === 'offended' ? 2.0 : face === 'stubborn' ? 0.6 : 1.6) * (d > 0 ? 1 : 1)}`} stroke={NAVY} strokeWidth={er * 0.5} transform={face === 'stubborn' ? `rotate(${d * 14} ${d * g} ${y0 - er})` : undefined} />
            )}
          </g>
        ),
      )}
      {face === 'sleep' ? (
        <ellipse cx={0} cy={y0 + er * 2.2} rx={er * 0.55} ry={er * (0.4 + 0.25 * Math.abs(sn(t, 1.6)))} fill={NAVY} />
      ) : face === 'wow' ? (
        <ellipse cx={0} cy={y0 + er * 2.3} rx={er * 0.6} ry={er * 0.8} fill={NAVY} />
      ) : (
        <path d={face === 'offended' ? `M${-er} ${y0 + er * 2.4}Q0 ${y0 + er * 1.6} ${er} ${y0 + er * 2.4}` : face === 'stubborn' ? `M${-er * 1.1} ${y0 + er * 2.2}H${er * 1.1}` : `M${-er} ${y0 + er * 1.8}Q0 ${y0 + er * 2.8} ${er} ${y0 + er * 1.8}`} stroke={NAVY} strokeWidth={er * 0.42} fill="none" />
      )}
    </g>
  );
};
/** a crystal goblet standing on y; s = height */
export const Glass: React.FC<{x: number; y: number; s?: number; a?: number; o?: number}> = ({x, y, s = 60, a = 0, o = 1}) => {
  const w = s * 0.42,
    lw = Math.max(1.2, s * 0.03);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} strokeLinejoin="round">
      <ellipse rx={w * 0.55} ry={w * 0.13} fill="#5a3a20" opacity=".18" />
      <path d={`M${-w * 0.42} 0Q0 ${-w * 0.2} ${w * 0.42} 0Z`} fill="#e8f6fc" stroke="#7aa3b5" strokeWidth={lw} />
      <rect x={-s * 0.03} y={-s * 0.48} width={s * 0.06} height={s * 0.46} fill="#e8f6fc" stroke="#7aa3b5" strokeWidth={lw} />
      <path d={`M${-w / 2} ${-s}Q${-w * 0.55} ${-s * 0.5} 0 ${-s * 0.46}Q${w * 0.55} ${-s * 0.5} ${w / 2} ${-s}Z`} fill="url(#cGlass)" stroke="#6f97aa" strokeWidth={lw} />
      <path d={`M${-w * 0.47} ${-s * 0.72}Q${-w * 0.4} ${-s * 0.52} 0 ${-s * 0.5}Q${w * 0.4} ${-s * 0.52} ${w * 0.47} ${-s * 0.72}Z`} fill="#f7c9d6" opacity=".7" />
      <ellipse cy={-s} rx={w / 2} ry={w * 0.12} fill="#fff" fillOpacity=".55" stroke="#6f97aa" strokeWidth={lw} />
      <path d={`M${-w * 0.3} ${-s * 0.93}Q${-w * 0.36} ${-s * 0.66} ${-w * 0.15} ${-s * 0.56}`} stroke="#fff" strokeWidth={lw * 1.6} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** a silver candlestick on y; s = height of the stick; lit 0..1 */
export const Candle: React.FC<{t: number; x: number; y: number; s?: number; lit?: number; seed?: number; a?: number; smoke?: number}> = ({t, x, y, s = 120, lit = 1, seed = 0, a = 0, smoke = 0}) => {
  const lw = Math.max(1.4, s * 0.02),
    f = 1 + sn(t, 0.23, seed) * 0.08 + sn(t, 0.37, seed * 2) * 0.05;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
      <ellipse rx={s * 0.22} ry={s * 0.05} fill="#5a3a20" opacity=".2" />
      <path d={`M${-s * 0.18} 0Q${-s * 0.16} ${-s * 0.1} ${-s * 0.05} ${-s * 0.13}L${-s * 0.04} ${-s * 0.5}Q${-s * 0.1} ${-s * 0.55} ${-s * 0.04} ${-s * 0.6}L${-s * 0.035} ${-s * 0.86}H${s * 0.035}L${s * 0.04} ${-s * 0.6}Q${s * 0.1} ${-s * 0.55} ${s * 0.04} ${-s * 0.5}L${s * 0.05} ${-s * 0.13}Q${s * 0.16} ${-s * 0.1} ${s * 0.18} 0Z`} fill="url(#cSilver)" stroke="#55606e" strokeWidth={lw} />
      <ellipse cy={-s * 0.88} rx={s * 0.12} ry={s * 0.03} fill="url(#cSilver)" stroke="#55606e" strokeWidth={lw} />
      <rect x={-s * 0.045} y={-s * 1.22} width={s * 0.09} height={s * 0.34} rx={s * 0.02} fill="#fffaf0" stroke="#c7b79c" strokeWidth={lw * 0.8} />
      <path d={`M0 ${-s * 1.22}v${-s * 0.04}`} stroke="#3a2a20" strokeWidth={lw} />
      {lit > 0.02 && (
        <g opacity={cl(lit)}>
          <Glow x={0} y={-s * 1.32} r={s * 0.55 * f} c="#ffd36a" o={0.75} />
          <path d={`M0 ${-s * 1.25}q${-s * 0.06} ${-s * 0.06} 0 ${-s * 0.2 * f * lit}q${s * 0.06} ${s * 0.14} 0 ${s * 0.2 * f * lit}Z`} fill="url(#cFlame)" />
        </g>
      )}
      {smoke > 0 && smoke < 1 && (
        <path d={`M0 ${-s * 1.27}c${s * 0.1} ${-s * 0.15} ${-s * 0.12} ${-s * 0.25} 0 ${-s * 0.45 * smoke}c${s * 0.1} ${-s * 0.1} ${-s * 0.05} ${-s * 0.2} ${s * 0.05} ${-s * 0.35 * smoke}`} stroke="#d7d2cc" strokeWidth={lw * 2.5} fill="none" strokeLinecap="round" opacity={(1 - smoke) * 0.9} />
      )}
    </g>
  );
};
/** a silver jug of beetroot juice; tip in degrees (positive tips its spout to the right) */
export const Jug: React.FC<{x: number; y: number; s?: number; tip?: number}> = ({x, y, s = 90, tip = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${tip} ${s * 0.3} 0)`} strokeLinejoin="round" stroke="#55606e" strokeWidth={Math.max(1.4, s * 0.025)}>
    <ellipse rx={s * 0.3} ry={s * 0.06} fill="#5a3a20" opacity=".2" stroke="none" />
    <path d={`M${s * 0.22} ${-s * 0.75}Q${s * 0.5} ${-s * 0.72} ${s * 0.42} ${-s * 0.45}Q${s * 0.36} ${-s * 0.25} ${s * 0.2} ${-s * 0.2}`} fill="none" strokeWidth={s * 0.07} />
    <path d={`M${s * 0.22} ${-s * 0.75}Q${s * 0.5} ${-s * 0.72} ${s * 0.42} ${-s * 0.45}Q${s * 0.36} ${-s * 0.25} ${s * 0.2} ${-s * 0.2}`} fill="none" stroke="#e8ecf1" strokeWidth={s * 0.035} />
    <path d={`M${-s * 0.24} 0Q${-s * 0.3} ${-s * 0.4} ${-s * 0.16} ${-s * 0.62}L${-s * 0.2} ${-s * 0.86}L${-s * 0.36} ${-s * 0.92}L${s * 0.2} ${-s * 0.88}L${s * 0.16} ${-s * 0.62}Q${s * 0.3} ${-s * 0.4} ${s * 0.24} 0Z`} fill="url(#cSilver)" />
    <path d={`M${-s * 0.12} ${-s * 0.5}Q${-s * 0.16} ${-s * 0.25} ${-s * 0.1} ${-s * 0.08}`} stroke="#fff" strokeWidth={s * 0.04} fill="none" strokeLinecap="round" opacity=".8" />
  </g>
);
/** a brass carriage clock; m = minutes past seven */
export const Clock: React.FC<{x: number; y: number; s?: number; m: number; shake?: number}> = ({x, y, s = 110, m, shake = 0}) => {
  const ha = ((7 + m / 60) / 12) * 360,
    ma = (m / 60) * 360;
  return (
    <g transform={`translate(${x} ${y}) rotate(${shake})`} strokeLinejoin="round" stroke={INK} strokeWidth={s * 0.025}>
      <ellipse cy={s * 0.02} rx={s * 0.55} ry={s * 0.08} fill="#5a3a20" opacity=".22" stroke="none" />
      <path d={`M${-s * 0.45} 0V${-s * 0.9}Q${-s * 0.45} ${-s * 1.1} ${-s * 0.25} ${-s * 1.1}H${s * 0.25}Q${s * 0.45} ${-s * 1.1} ${s * 0.45} ${-s * 0.9}V0Z`} fill="url(#cGold)" />
      <path d={`M${-s * 0.15} ${-s * 1.1}Q0 ${-s * 1.32} ${s * 0.15} ${-s * 1.1}`} fill="none" strokeWidth={s * 0.05} />
      <circle cy={-s * 0.55} r={s * 0.34} fill="#fffaf0" />
      {[...Array(12)].map((_, i) => (
        <path key={i} d={`M0 ${-s * 0.28}v${s * (i % 3 ? 0.04 : 0.07)}`} transform={`translate(0 ${-s * 0.55}) rotate(${i * 30})`} strokeWidth={s * 0.018} />
      ))}
      <path d={`M0 0V${-s * 0.17}`} transform={`translate(0 ${-s * 0.55}) rotate(${ha})`} strokeWidth={s * 0.045} strokeLinecap="round" stroke={NAVY} />
      <path d={`M0 0V${-s * 0.26}`} transform={`translate(0 ${-s * 0.55}) rotate(${ma})`} strokeWidth={s * 0.03} strokeLinecap="round" stroke={NAVY} />
      <circle cy={-s * 0.55} r={s * 0.03} fill={NAVY} />
    </g>
  );
};

/** the banquet table seen from the front, slightly above. x0..x1 its ends, y = the front edge of the top.
 *  stain 0..1 = how far the purple river has run from sx; bare = the cloth is gone (marble shows); cloth may be slid by dx */
export type TableState = {stain?: number; sx?: number; bare?: boolean; dx?: number; hem?: boolean};
const TD = 120, // depth of the top on screen
  TH = 250; // height from the front edge of the top to the floor
export const TABLE = {TD, TH};
export const Table: React.FC<{t: number; x0: number; x1: number; y: number; st?: TableState; children?: any; front?: any}> = ({t, x0, x1, y, st = {}, children, front}) => {
  const {stain = 0, sx = (x0 + x1) / 2, bare, dx = 0} = st;
  const top = y - TD,
    legs = [x0 + 40, x0 + (x1 - x0) * 0.33, x0 + (x1 - x0) * 0.66, x1 - 40];
  const rl = (x1 - x0) * 0.6 * stain;
  const river = (yy: number, k: number) => {
    const a = Math.max(x0 + 10, sx - rl),
      b = Math.min(x1 - 10, sx + rl);
    if (b - a < 2) return null;
    let d = `M${a} ${yy}`;
    for (let X = a; X <= b; X += 40) d += `L${X} ${yy - (8 + 5 * Math.sin(X * 0.05)) * k}`;
    for (let X = b; X >= a; X -= 40) d += `L${X} ${yy + (8 + 5 * Math.sin(X * 0.037 + 1)) * k}`;
    return <path d={d + 'Z'} fill="url(#cJuice)" opacity=".92" />;
  };
  return (
    <g strokeLinejoin="round">
      {/* shadow on the floor */}
      <ellipse cx={(x0 + x1) / 2} cy={y + TH} rx={(x1 - x0) * 0.55} ry={26} fill="#6a3d22" opacity=".22" />
      {/* legs */}
      {legs.map((lx, i) => (
        <g key={i} stroke={INK} strokeWidth={3}>
          <path d={`M${lx - 16} ${y + 20}H${lx + 16}L${lx + 10} ${y + TH - 30}Q${lx + 24} ${y + TH - 12} ${lx + 18} ${y + TH}H${lx - 18}Q${lx - 24} ${y + TH - 12} ${lx - 10} ${y + TH - 30}Z`} fill="url(#cGold)" />
          <ellipse cx={lx} cy={y + TH * 0.55} rx={14} ry={7} fill="url(#cGold)" />
        </g>
      ))}
      {/* marble top */}
      <path d={`M${x0 + 30} ${top}H${x1 - 30}L${x1} ${y}H${x0}Z`} fill="url(#cMarble)" stroke={INK} strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${x0 + 80 + i * (x1 - x0) * 0.2} ${top + 20}q60 30 120 20t140 40`} stroke="#d8c4ad" strokeWidth={2} fill="none" opacity=".7" />
      ))}
      <rect x={x0} y={y} width={x1 - x0} height={22} fill="url(#cMarbleEdge)" stroke={INK} strokeWidth={3} />
      {/* the cloth */}
      {!bare && (
        <g transform={`translate(${dx} 0)`}>
          <path d={`M${x0 + 24} ${top - 3}H${x1 - 24}L${x1 + 8} ${y}H${x0 - 8}Z`} fill="url(#cClothTop)" stroke="#bfae98" strokeWidth={2.5} />
          {river(y - TD * 0.5, 1)}
          <path
            d={`M${x0 - 8} ${y}H${x1 + 8}V${y + 120}${[...Array(Math.ceil((x1 - x0) / 60))].map((_, i) => `Q${x1 + 8 - i * 60 - 30} ${y + 132} ${x1 + 8 - (i + 1) * 60} ${y + 120}`).join('')}L${x0 - 8} ${y + 120}Z`}
            fill="url(#cCloth)"
            stroke="#bfae98"
            strokeWidth={2.5}
          />
          {[...Array(Math.ceil((x1 - x0) / 120))].map((_, i) => (
            <path key={i} d={`M${x0 + 50 + i * 120} ${y + 8}q-6 50 4 110`} stroke="#e2d8ca" strokeWidth={4} fill="none" />
          ))}
          {stain > 0.05 &&
            (() => {
              // juice soaked into the drape: a wide wet patch with three runs of different lengths, each ending in a bead
              const k = cl(stain * 1.4),
                runs: [number, number, number][] = [
                  [-30, 62, 9],
                  [-4, 100, 12],
                  [26, 44, 8],
                ];
              return (
                <g>
                  <path d={`M${sx - 58} ${y}Q${sx - 50} ${y + 26 * k} ${sx - 30} ${y + 30 * k}Q${sx} ${y + 40 * k} ${sx + 32} ${y + 28 * k}Q${sx + 52} ${y + 20 * k} ${sx + 56} ${y}Z`} fill="url(#cJuice)" opacity={0.55} />
                  {runs.map(([ox, len, w], i) => {
                    const L = len * k;
                    return (
                      <g key={i}>
                        <path d={`M${sx + ox - w} ${y}L${sx + ox - w * 0.55} ${y + L}Q${sx + ox} ${y + L + w * 0.5} ${sx + ox + w * 0.55} ${y + L}L${sx + ox + w} ${y}Z`} fill="url(#cJuice)" opacity={0.85} />
                        <circle cx={sx + ox} cy={y + L + 2} r={w * 0.75} fill="#8a1f5c" opacity={k > 0.3 ? 0.9 : 0} />
                        <circle cx={sx + ox - w * 0.2} cy={y + L} r={w * 0.22} fill="#fff" opacity={k > 0.3 ? 0.6 : 0} />
                      </g>
                    );
                  })}
                </g>
              );
            })()}
          <rect x={x0 - 8} y={y + 112} width={x1 - x0 + 16} height={6} fill="#f3c34a" opacity=".85" />
        </g>
      )}
      {children}
      {front}
    </g>
  );
};
/** the places laid along a side-on table: back row and front row. f(i) can move or hide one */
export const Places: React.FC<{t: number; x0: number; x1: number; y: number; step?: number; s?: number; face?: (i: number, row: number) => PlateFace; off?: (i: number, row: number) => number; candles?: number; lit?: (i: number) => number; skip?: (x: number) => boolean; mid?: any}> = ({
  t, x0, x1, y, step = 170, s = 84, face, off, candles = 0, lit, skip, mid,
}) => {
  const n = Math.floor((x1 - x0 - 60) / step),
    pad = (x1 - x0 - (n - 1) * step) / 2,
    top = y - TD;
  const row = (r: number) => {
    const yy = r === 0 ? top + 26 : y - 24,
      sc = r === 0 ? 0.86 : 1,
      sh = r === 0 ? step / 2 : 0;
    return [...Array(n)].map((_, i) => {
      const X = x0 + pad + i * step + sh + (off ? off(i, r) : 0);
      if (r === 0 && X > x1 - 60) return null;
      if (skip && skip(X)) return null;
      return (
        <g key={`${r}_${i}`}>
          <Glass x={X + s * 0.55 * sc} y={yy - 4} s={s * 0.66 * sc} />
          <Plate t={t} x={X} y={yy} s={s * sc} face={face ? face(i, r) : null} seed={i * 0.37 + r} />
        </g>
      );
    });
  };
  const cn = candles ? Math.floor((x1 - x0) / candles) : 0;
  return (
    <g>
      {row(0)}
      {candles > 0 &&
        [...Array(cn)].map((_, i) => {
          const X = x0 + candles / 2 + i * candles;
          return skip && skip(X) ? null : <Candle key={i} t={t} x={X} y={y - TD * 0.5} s={92} seed={i} lit={lit ? lit(i) : 1} />;
        })}
      {mid}
      {row(1)}
    </g>
  );
};

/** the cloth flying off like a sail. p 0..1 from the moment it leaves; dir = which way (1 right); gx,gy = the corner in the fists */
export const Sail: React.FC<{t: number; p: number; x: number; y: number; w?: number; dir?: number; stain?: boolean; rise?: number; far?: number}> = ({t, p, x, y, w = 900, dir = 1, stain = true, rise = 0, far = 2400}) => {
  if (p <= 0 || p >= 1) return null;
  const q = eo(p),
    lift = Math.sin(p * Math.PI) * 260 * (1 - rise) + rise * q * 640,
    X = x + dir * q * far,
    W = w * (1 - 0.55 * q),
    Y = y - rise * q * 300,
    fl = sn(t, 0.18) * 30;
  const ax = X - dir * W,
    ay = Y - lift * 0.4 + fl;
  return (
    <g strokeLinejoin="round">
      <path
        d={`M${ax} ${ay}C${ax + dir * W * 0.3} ${ay - 140 - lift * 0.5} ${X - dir * W * 0.3} ${Y - lift - 120 + fl} ${X} ${Y - lift * 0.8}L${X + dir * 10} ${Y - lift * 0.8 + 170}C${X - dir * W * 0.35} ${Y - lift + 60 - fl} ${ax + dir * W * 0.25} ${ay + 120} ${ax - dir * 20} ${ay + 150}Z`}
        fill="url(#cCloth)"
        stroke="#bfae98"
        strokeWidth={3}
      />
      {stain && (
        <path d={`M${ax + dir * 40} ${ay + 70}C${ax + dir * W * 0.35} ${ay - 40 - lift * 0.4} ${X - dir * W * 0.3} ${Y - lift - 20 + fl} ${X - dir * 10} ${Y - lift * 0.8 + 80}`} stroke="url(#cJuice)" strokeWidth={34} fill="none" strokeLinecap="round" />
      )}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${ax - dir * (60 + i * 50)} ${ay + 40 + i * 40}h${-dir * (120 + i * 40)}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8 * (1 - p)} />
      ))}
    </g>
  );
};

/** a small round side table with one cloth on it, side-on. y = floor; dx = how far the cloth has been pulled (it hangs off the right) */
export const SideTable: React.FC<{x: number; y: number; w?: number; dx?: number; gone?: boolean; children?: any; dir?: number}> = ({x, y, w = 420, dx = 0, gone, children, dir = 1}) => {
  const h = w * 0.82,
    top = y - h;
  return (
    <g strokeLinejoin="round" stroke={INK} strokeWidth={3}>
      <ellipse cx={x} cy={y} rx={w * 0.45} ry={16} fill="#6a3d22" opacity=".22" stroke="none" />
      <path d={`M${x - 14} ${top + 30}H${x + 14}L${x + 10} ${y - 40}L${x + w * 0.28} ${y - 6}L${x + w * 0.26} ${y}L${x} ${y - 24}L${x - w * 0.26} ${y}L${x - w * 0.28} ${y - 6}L${x - 10} ${y - 40}Z`} fill="url(#cWood)" />
      <path d={`M${x - w / 2} ${top}V${top + 16}A${w / 2} ${w * 0.09} 0 0 0 ${x + w / 2} ${top + 16}V${top}Z`} fill="url(#cWood)" />
      <ellipse cx={x} cy={top} rx={w / 2} ry={w * 0.09} fill="url(#cWoodV)" />
      <ellipse cx={x} cy={top} rx={w * 0.44} ry={w * 0.072} fill="none" stroke="#d99a5e" strokeWidth={2.5} opacity=".7" />
      {[-0.3, -0.05, 0.22].map((k) => (
        <path key={k} d={`M${x - w * 0.36} ${top + k * w * 0.1}q${w * 0.2} ${-w * 0.02} ${w * 0.38} 0t${w * 0.32} ${w * 0.01}`} stroke="#8a4c24" strokeWidth={2} fill="none" opacity=".5" />
      ))}
      <path d={`M${x - w * 0.3} ${top - w * 0.06}Q${x} ${top - w * 0.085} ${x + w * 0.3} ${top - w * 0.06}`} stroke="#ffd9a8" strokeWidth={4} fill="none" opacity=".6" strokeLinecap="round" />
      {!gone && (
        <g transform={`translate(${dx * dir} 0)`}>
          <ellipse cx={x} cy={top - 2} rx={w / 2 + 6} ry={w * 0.09 + 3} fill="url(#cClothTop)" stroke="#bfae98" strokeWidth={2.5} />
          <path d={`M${x - w / 2 - 6} ${top - 2}Q${x} ${top + w * 0.13} ${x + w / 2 + 6} ${top - 2}L${x + w / 2 + 12} ${top + 58}Q${x + w / 4} ${top + 80} ${x} ${top + 72}Q${x - w / 4} ${top + 80} ${x - w / 2 - 12} ${top + 58}Z`} fill="url(#cCloth)" stroke="#bfae98" strokeWidth={2.5} />
          {[-0.3, 0, 0.3].map((k) => (
            <path key={k} d={`M${x + k * w} ${top + w * 0.1}q-4 30 4 ${58 - Math.abs(k) * 20}`} stroke="#e2d8ca" strokeWidth={4} fill="none" />
          ))}
        </g>
      )}
      {children}
    </g>
  );
};

/* ================= the trolley ================= */
/** a brass serving trolley, side-on; x = its centre, y = floor; d = how far it has rolled (turns the wheels); load 0..1 */
export const Trolley: React.FC<{t: number; x: number; y: number; s?: number; d?: number; load?: number; a?: number}> = ({t, x, y, s = 1, d = 0, load = 0, a = 0}) => {
  const W = 300,
    r = 26,
    rot = ((d / (r * s)) * 180) / Math.PI,
    stacks = Math.round(load * 25);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={3}>
      <ellipse cy={2} rx={W * 0.6} ry={12} fill="#6a3d22" opacity=".25" stroke="none" />
      {[-W / 2 + 30, W / 2 - 30].map((wx) => (
        <g key={wx} transform={`translate(${wx} ${-r})`}>
          <circle r={r} fill="#2d2430" />
          <circle r={r * 0.62} fill="url(#cGold)" />
          <g transform={`rotate(${rot})`}>
            {[0, 60, 120].map((g) => (
              <path key={g} d={`M${-r * 0.6} 0H${r * 0.6}`} transform={`rotate(${g})`} strokeWidth={3} />
            ))}
          </g>
          <circle r={5} fill={INK} />
        </g>
      ))}
      {[-1, 1].map((d) => (
        <g key={d}>
          <rect x={d * (W / 2 - 6) - 8} y={-338} width={16} height={338 - r * 2} rx={6} fill="url(#cGold)" stroke={INK} strokeWidth={3} />
          <circle cx={d * (W / 2 - 6)} cy={-342} r={13} fill="url(#cGold)" stroke={INK} strokeWidth={3} />
          <rect x={d > 0 ? W / 2 - 6 : -W / 2 - 46} y={-352} width={52} height={20} rx={10} fill={ROSE} stroke={INK} strokeWidth={3} />
        </g>
      ))}
      <rect x={-W / 2 - 6} y={-r * 2 - 22} width={W + 12} height={18} rx={6} fill="url(#cWoodV)" />
      <rect x={-W / 2 - 6} y={-176} width={W + 12} height={18} rx={6} fill="url(#cWoodV)" />
      <rect x={-W / 2 + 4} y={-344} width={W - 8} height={10} rx={5} fill="url(#cGold)" stroke={INK} strokeWidth={2.5} />
      {/* the load: stacks of plates on both shelves */}
      {stacks > 0 &&
        [0, 1].map((sh) =>
          [0, 1, 2, 3].map((c) => {
            const n = Math.min(Math.max(0, stacks - (sh * 4 + c) * 3), 12);
            if (n <= 0) return null;
            const bx = -W / 2 + 46 + c * 70,
              by = sh ? -r * 2 - 22 : -176;
            return (
              <g key={`${sh}${c}`} strokeWidth={2}>
                {[...Array(n)].map((_, k) => (
                  <ellipse key={k} cx={bx + sn(t, 3, k * 0.1) * 0.5} cy={by - 4 - k * 7} rx={30} ry={7} fill={k % 2 ? '#fbf4e6' : '#f0e4cd'} stroke="#b59a6c" />
                ))}
                <ellipse cx={bx} cy={by - 4 - (n - 1) * 7} rx={22} ry={4} fill="none" stroke="#d9a63a" />
              </g>
            );
          }),
        )}
    </g>
  );
};

/* ================= vehicles ================= */
/** the palace shuttle bus seen from outside, side-on, going right. lean = how far the passengers tip (degrees); d = distance rolled */
export const Bus: React.FC<{t: number; x: number; y: number; s?: number; d?: number; lean?: number; pitch?: number; people?: number}> = ({t, x, y, s = 1, d = 0, lean = 0, pitch = 0, people = 1}) => {
  const L = 980,
    H = 330,
    r = 52,
    rot = ((d / (r * s)) * 180) / Math.PI;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={4} rx={L * 0.55} ry={22} fill="#6a3d22" opacity=".28" />
      <g transform={`rotate(${pitch} ${L * 0.4} 0)`}>
        <path d={`M${-L / 2} ${-r - 10}V${-H + 40}Q${-L / 2} ${-H} ${-L / 2 + 40} ${-H}H${L / 2 - 70}Q${L / 2 - 10} ${-H} ${L / 2} ${-H + 90}V${-r - 10}Z`} fill="url(#cCream)" stroke={NAVY} strokeWidth={5} />
        <path d={`M${-L / 2} ${-r - 10}V${-130}H${L / 2}V${-r - 10}Z`} fill="url(#cBlue)" stroke={NAVY} strokeWidth={5} />
        <rect x={-L / 2} y={-140} width={L} height={14} fill="url(#cGold)" stroke={NAVY} strokeWidth={3} />
        {/* windows and the two passengers inside */}
        {[0, 1, 2, 3, 4].map((i) => {
          const wx = -L / 2 + 40 + i * 165;
          return (
            <g key={i}>
              <clipPath id={`bw${i}`}>
                <rect x={wx} y={-H + 40} width={140} height={150} rx={18} />
              </clipPath>
              <rect x={wx} y={-H + 40} width={140} height={150} rx={18} fill="url(#cWin)" stroke={NAVY} strokeWidth={4} />
              {people > 0 && (i === 2 || i === 3) && (
                <g clipPath={`url(#bw${i})`} opacity={people}>
                  <g transform={`translate(${wx + 70} ${-H + 210}) rotate(${lean})`} fill="#294a78">
                    {i === 2 ? (
                      <g>
                        <path d="M-40 0V-80Q-40 -110 0 -110Q40 -110 40 -80V0Z" />
                        <circle cy={-130} r={26} />
                        <ellipse cy={-158} rx={30} ry={18} fill={ROSE} />
                      </g>
                    ) : (
                      <g>
                        <path d="M-32 0V-66Q-32 -92 0 -92Q32 -92 32 -66V0Z" />
                        <circle cy={-112} r={24} />
                        <path d="M18 -124Q50 -120 46 -86" stroke="#294a78" strokeWidth={12} fill="none" strokeLinecap="round" />
                      </g>
                    )}
                  </g>
                </g>
              )}
              <path d={`M${wx + 20} ${-H + 60}l40 0l-60 90v-50z`} fill="#fff" opacity=".45" />
            </g>
          );
        })}
        <rect x={L / 2 - 120} y={-H + 40} width={90} height={260} rx={10} fill="url(#cWin)" stroke={NAVY} strokeWidth={4} />
        <path d={`M${L / 2 - 75} ${-H + 40}V${-r - 20}`} stroke={NAVY} strokeWidth={4} />
        <circle cx={L / 2 - 6} cy={-100} r={16} fill="#fff6c0" stroke={NAVY} strokeWidth={3} />
        <rect x={-L / 2 - 6} y={-r - 22} width={L + 12} height={16} rx={6} fill="url(#cSilver)" stroke={NAVY} strokeWidth={3} />
        <text x={-L / 2 + 70} y={-160} fontFamily={fontFamily} fontWeight={800} fontSize={0} fill="#fff" />
      </g>
      {[-L / 2 + 160, L / 2 - 190].map((wx) => (
        <g key={wx} transform={`translate(${wx} ${-r})`}>
          <path d={`M${-r - 18} ${-6}A${r + 18} ${r + 18} 0 0 1 ${r + 18} ${-6}`} fill="#1f3f86" stroke={NAVY} strokeWidth={4} />
          <circle r={r} fill="#28232c" stroke={NAVY} strokeWidth={4} />
          <circle r={r * 0.55} fill="url(#cSilver)" />
          <g transform={`rotate(${rot})`}>
            {[0, 72, 144, 216, 288].map((g) => (
              <circle key={g} cx={r * 0.32} cy={0} r={5} fill={NAVY} transform={`rotate(${g})`} />
            ))}
          </g>
        </g>
      ))}
    </g>
  );
};
/** a long vintage palace car, side-on, facing right; lights 0..1 */
export const Car: React.FC<{x: number; y: number; s?: number; d?: number; lights?: number; flip?: boolean}> = ({x, y, s = 1, d = 0, lights = 1, flip}) => {
  const r = 40,
    rot = ((d / (r * s)) * 180) / Math.PI;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" stroke={NAVY} strokeWidth={4}>
      <ellipse cy={4} rx={330} ry={16} fill="#6a3d22" opacity=".3" stroke="none" />
      <path d="M-300 -40Q-310 -110 -240 -116L-130 -120Q-90 -200 20 -204Q110 -204 150 -124L270 -112Q320 -104 316 -40Z" fill="url(#cMaroon)" />
      <path d="M-110 -122Q-80 -186 14 -188Q90 -188 124 -124Z" fill="url(#cWin)" />
      <path d="M8 -188V-122" />
      <path d="M-300 -70H316" stroke="url(#cGold)" strokeWidth={8} />
      <rect x={-318} y={-50} width={650} height={16} rx={8} fill="url(#cSilver)" />
      <g opacity={lights} stroke="none">
        <Glow x={320} y={-86} r={110} c="#fff3b0" o={0.9} />
      </g>
      <circle cx={312} cy={-86} r={14} fill="#fff6c0" />
      {[-200, 200].map((wx) => (
        <g key={wx} transform={`translate(${wx} ${-r})`}>
          <circle r={r} fill="#28232c" />
          <circle r={r * 0.55} fill="url(#cSilver)" />
          <path d={`M${-r * 0.5} 0H${r * 0.5}M0 ${-r * 0.5}V${r * 0.5}`} transform={`rotate(${rot})`} strokeWidth={3} />
        </g>
      ))}
      <path d="M-40 -130h24" stroke="#ffd23a" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

/* ================= signs ================= */
/** a force arrow: from x,y in direction ang (degrees, 0 = right, 90 = down); len grows with p */
export const Force: React.FC<{x: number; y: number; ang: number; len: number; p?: number; c: string; w?: number; o?: number; dash?: boolean}> = ({x, y, ang, len, p = 1, c, w = 34, o = 1, dash}) => {
  if (p <= 0.001 || o <= 0) return null;
  const L = len * p,
    hh = Math.min(w * 1.5, L * 0.6);
  return (
    <g transform={`translate(${x} ${y}) rotate(${ang})`} opacity={o} strokeLinejoin="round">
      {dash ? (
        <path d={`M0 ${-w / 2}H${L - hh}V${-w}L${L} 0L${L - hh} ${w}V${w / 2}H0Z`} fill={c} fillOpacity={0.15} stroke={c} strokeWidth={6} strokeDasharray="18 12" />
      ) : (
        <path d={`M0 ${-w / 2}H${L - hh}V${-w}L${L} 0L${L - hh} ${w}V${w / 2}H0Z`} fill={c} stroke={NAVY} strokeWidth={5} />
      )}
      {!dash && <path d={`M4 ${-w / 2 + 6}H${L - hh - 4}`} stroke="#fff" strokeWidth={5} opacity=".55" strokeLinecap="round" />}
    </g>
  );
};
/** a word in strong colour with a white edge, sitting on the picture */
export const Word: React.FC<{x: number; y: number; s?: number; c?: string; children: any; o?: number; a?: number; anchor?: 'start' | 'middle' | 'end'; edge?: string}> = ({x, y, s = 60, c = NAVY, children, o = 1, a = 0, anchor = 'middle', edge = '#ffffff'}) =>
  o <= 0 ? null : (
    <text x={x} y={y} transform={a ? `rotate(${a} ${x} ${y})` : undefined} textAnchor={anchor} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={edge} strokeWidth={s * 0.2} strokeLinejoin="round" paintOrder="stroke" opacity={o}>
      {children}
    </text>
  );
/** a stopwatch ring around a point: q 0..1 how far round it has gone */
export const Ring: React.FC<{x: number; y: number; r: number; q: number; o?: number}> = ({x, y, r, q, o = 1}) => {
  const g = q * Math.PI * 2 - Math.PI / 2;
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <circle r={r} fill="none" stroke="#fff" strokeWidth={26} opacity=".7" />
      <circle r={r} fill="none" stroke={NAVY} strokeWidth={16} opacity=".25" />
      {q > 0 && <path d={`M0 ${-r}A${r} ${r} 0 ${q > 0.5 ? 1 : 0} 1 ${Math.cos(g) * r} ${Math.sin(g) * r}`} fill="none" stroke={SAFFRON} strokeWidth={16} strokeLinecap="round" />}
      {[...Array(20)].map((_, i) => (
        <path key={i} d={`M0 ${-r - 18}v${i % 5 ? 8 : 16}`} transform={`rotate(${i * 18})`} stroke={NAVY} strokeWidth={4} />
      ))}
      <g transform={`translate(0 ${-r - 40})`} stroke={NAVY} strokeWidth={4}>
        <rect x={-16} y={-24} width={32} height={22} rx={6} fill="url(#cGold)" />
      </g>
    </g>
  );
};
/** a gold ruler with millimetre marks; mm = pixels per millimetre */
export const Ruler: React.FC<{x: number; y: number; n: number; mm: number; a?: number}> = ({x, y, n, mm, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    <rect x={-20} y={0} width={n * mm + 130} height={110} rx={10} fill="url(#cGoldV)" stroke={INK} strokeWidth={4} />
    {[...Array(n + 1)].map((_, i) => (
      <path key={i} d={`M${i * mm} 4v${i % 10 === 0 ? 54 : i % 5 === 0 ? 38 : 24}`} stroke={INK} strokeWidth={i % 5 === 0 ? 4 : 2.6} />
    ))}
    {[...Array(Math.floor(n / 10) + 1)].map((_, i) => (
      <text key={i} x={i * 10 * mm} y={96} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill={INK}>
        {i}
      </text>
    ))}
    <text x={n * mm + 26} y={96} textAnchor="start" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={INK}>
      cm
    </text>
  </g>
);
/** a speech bubble; the tail points at tx,ty */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; tx: number; ty: number; p: number; children?: any}> = ({x, y, w, h, tx, ty, p, children}) =>
  p <= 0 ? null : (
    <g transform={`translate(${tx} ${ty}) scale(${p}) translate(${-tx} ${-ty})`} strokeLinejoin="round">
      <path d={`M${x - w * 0.12} ${y + h / 2 - 10}L${tx} ${ty}L${x + w * 0.1} ${y + h / 2 - 14}Z`} fill="#fff" stroke={NAVY} strokeWidth={5} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h * 0.3} fill="#fff" stroke={NAVY} strokeWidth={5} />
      <path d={`M${x - w * 0.12 + 4} ${y + h / 2 - 3}L${x + w * 0.1 - 4} ${y + h / 2 - 3}`} stroke="#fff" strokeWidth={8} />
      {children}
    </g>
  );
/** a carved gilded armrest in the foreground (the Maharani's chair) */
export const ChairArm: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
    <path d="M-40 400V120Q-40 40 40 20Q160 -10 240 30Q300 60 300 110Q300 160 240 160Q200 160 200 120Q200 90 160 90Q100 90 100 150V400Z" fill="url(#cGold)" />
    <path d="M200 120Q210 60 250 70" stroke="#fff3c0" strokeWidth={8} fill="none" strokeLinecap="round" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={30} cy={170 + i * 70} r={18} fill="url(#cGoldV)" />
    ))}
    <path d="M-40 120Q20 70 120 60" stroke="#a8661a" strokeWidth={4} fill="none" />
    <path d="M100 160V400H40V200Q40 160 100 160Z" fill={ROSE} opacity=".85" />
  </g>
);
/** a little brass-and-glass cabinet door pair that swings shut; p 0 open .. 1 shut */
export const Doors: React.FC<{x: number; y: number; w: number; h: number; p: number}> = ({x, y, w, h, p}) => (
  <g strokeLinejoin="round" stroke={INK} strokeWidth={4}>
    {[-1, 1].map((d) => {
      const k = Math.cos((1 - p) * Math.PI * 0.48);
      const hx = x + d * w;
      return (
        <g key={d} transform={`translate(${hx} 0) scale(${k} 1) translate(${-hx} 0)`}>
          <path d={`M${hx} ${y}H${x}V${y + h}H${hx}Z`} fill="#fbf3e2" fillOpacity={0.85} />
          <path d={`M${hx - d * 14} ${y + 14}H${x + d * 10}V${y + h - 14}H${hx - d * 14}Z`} fill="url(#cWin)" opacity=".3" />
          <path d={`M${(hx + x) / 2} ${y + 14}V${y + h - 14}M${hx - d * 14} ${y + h / 2}H${x + d * 10}`} stroke="url(#cGold)" strokeWidth={5} />
          <path d={`M${hx - d * 30} ${y + 30}l${-d * 30} 60`} stroke="#fff" strokeWidth={6} opacity=".7" />
          <circle cx={x + d * 22} cy={y + h / 2} r={6} fill="url(#cGold)" />
        </g>
      );
    })}
  </g>
);
/** a small number of floating sparkles that wink, for glints on silver and marble */
export const Glints: React.FC<{t: number; pts: P[]; r?: number; c?: string}> = ({t, pts, r = 16, c = '#fffbe6'}) => (
  <g>
    {pts.map(([x, y], i) => {
      const q = Math.max(0, sn(t, 1.6 + rnd(i) * 1.4, rnd(i * 3)));
      if (q < 0.4) return null;
      const k = (q - 0.4) / 0.6;
      return <path key={i} d={`M${x} ${y - r * k}L${x + r * 0.22 * k} ${y - r * 0.22 * k}L${x + r * k} ${y}L${x + r * 0.22 * k} ${y + r * 0.22 * k}L${x} ${y + r * k}L${x - r * 0.22 * k} ${y + r * 0.22 * k}L${x - r * k} ${y}L${x - r * 0.22 * k} ${y - r * 0.22 * k}Z`} fill={c} />;
    })}
  </g>
);
/** a string of warm bulbs hanging between two points */
export const Bulbs: React.FC<{t: number; a: P; b: P; sag: number; n: number; seed?: number}> = ({t, a, b, sag, n, seed = 0}) => (
  <g>
    <path d={`M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag * 2} ${b[0]} ${b[1]}`} stroke="#5b3a22" strokeWidth={2} fill="none" opacity=".6" />
    {[...Array(n)].map((_, i) => {
      const q = (i + 0.5) / n,
        x = mix(a[0], b[0], q),
        y = mix(a[1], b[1], q) + sag * 4 * q * (1 - q);
      return <Glow key={i} x={x} y={y + 6} r={16 + 4 * sn(t, 1.3, rnd(i + seed))} c="#ffe08a" o={0.9} />;
    })}
  </g>
);
export {Glow};

/** the white peacock; glare 0..1 lowers a lid over its painted eye (a hard stare) */
export const Peacock: React.FC<{t: number; x: number; y: number; h: number; glare?: number; flip?: boolean; shadow?: number; a?: number}> = ({t, x, y, h, glare = 0, flip, shadow = 0.18, a = 0}) => {
  const [ex, ey] = at('peacock_strut', x, y, h, 1258, 139, flip, a),
    k = (h / 1409) * 0.62,
    r = 22 * k;
  return (
    <g>
      <Actor t={t} id="peacock_strut" x={x} y={y} h={h} flip={flip} shadow={shadow} a={a} />
      {glare > 0 && (
        <g transform={`translate(${ex} ${ey}) rotate(${(flip ? 1 : -1) * 12})`}>
          <path d={`M${-r * 1.5} ${-r * 1.4}H${r * 1.5}V${-r * 1.4 + r * 1.9 * glare}Q0 ${-r * 1.4 + r * 2.3 * glare} ${-r * 1.5} ${-r * 1.4 + r * 1.9 * glare}Z`} fill="#f7f1e6" />
          <path d={`M${-r * 1.3} ${-r * 1.4 + r * 1.9 * glare}Q0 ${-r * 1.4 + r * 2.3 * glare} ${r * 1.3} ${-r * 1.4 + r * 1.9 * glare}`} stroke="#6b5a48" strokeWidth={r * 0.25} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** a ripe mango; r = radius; spin in degrees */
export const Mango: React.FC<{x: number; y: number; r?: number; spin?: number}> = ({x, y, r = 34, spin = 0}) => (
  <g transform={`translate(${x} ${y - r * 0.8}) rotate(${spin})`} strokeLinejoin="round">
    <ellipse rx={r * 1.15} ry={r * 0.85} fill="#ffb020" stroke={INK} strokeWidth={3} />
    <ellipse cx={r * 0.35} cy={r * 0.2} rx={r * 0.7} ry={r * 0.55} fill="#f2701e" opacity=".5" />
    <ellipse cx={-r * 0.45} cy={-r * 0.35} rx={r * 0.3} ry={r * 0.16} fill="#fff6c0" opacity=".8" />
    <path d={`M${-r * 0.9} ${-r * 0.4}q${-r * 0.3} ${-r * 0.6} ${r * 0.3} ${-r * 0.7}q${-r * 0.1} ${r * 0.4} ${-r * 0.3} ${r * 0.7}Z`} fill="#3f9a3a" stroke={INK} strokeWidth={2.5} />
  </g>
);
/** a folded newspaper lying flat */
export const Paper: React.FC<{x: number; y: number; a?: number}> = ({x, y, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    <path d="M-70 0L-56 -22H74L60 0Z" fill="#f4efe4" stroke={INK} strokeWidth={3} />
    <path d="M-48 -16H10M-50 -10H40M-52 -5H30" stroke="#9a8f80" strokeWidth={3} />
    <rect x={18} y={-19} width={30} height={9} fill="#c9a6a6" />
  </g>
);
/** a sandstone bench */
export const Bench: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={4}>
    <ellipse cy={4} rx={190} ry={14} fill="#6a3d22" opacity=".25" stroke="none" />
    <rect x={-150} y={-70} width={50} height={70} fill="#e2b48a" />
    <rect x={100} y={-70} width={50} height={70} fill="#e2b48a" />
    <rect x={-180} y={-100} width={360} height={34} rx={8} fill="#f0c9a0" />
    <path d="M-170 -90H170" stroke="#fff1dc" strokeWidth={5} />
  </g>
);
/** a burst of festive fireworks: a = when it bursts */
export const Burst: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; seed?: number}> = ({t, a, x, y, r = 160, c = '#ffd86a', seed = 0}) => {
  if (t < a - 0.6 || t > a + 2) return null;
  if (t < a) {
    const q = pr(t, a - 0.6, a);
    return <circle cx={x} cy={y + (1 - q) * 300} r={4} fill="#fff3c0" opacity={0.9} />;
  }
  const q = eo(cl((t - a) / 1.6)),
    o = 1 - cl((t - a - 0.6) / 1.4);
  return (
    <g opacity={o}>
      {[...Array(22)].map((_, i) => {
        const g = (i / 22) * Math.PI * 2 + rnd(seed) * 2,
          R = r * q,
          fall = q * q * 30;
        return <circle key={i} cx={x + Math.cos(g) * R} cy={y + Math.sin(g) * R + fall} r={15 * (1 - q * 0.5)} fill={i % 2 ? c : '#ffffff'} />;
      })}
    </g>
  );
};
