// The cast, props and sets of "How Did a Pinch of Salt Shake an Empire?". People and places are painted (pictures.json);
// the silver box, the gold, the marble hand and everything else that has to act is drawn here.
import React from 'react';
import {Coin, Glow, KFace, Pic, Spark, Txt, back, blink, cl, eio, eo, fontFamily, hOf, mix, mixc, pr, rnd, sc, sn, type Mood, type P} from '@kit';

export const INK = '#3b2414'; // the warm dark outline of everything drawn, as in the paintings
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ---------- shading used by every prop: put one <Paint/> in every scene ---------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pSilver" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".35" stopColor="#dfe6ee" />
      <stop offset=".6" stopColor="#a8b4c2" />
      <stop offset=".8" stopColor="#e9eef4" />
      <stop offset="1" stopColor="#8f9cab" />
    </linearGradient>
    <linearGradient id="pSilverTop" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#c3ccd8" />
    </linearGradient>
    <linearGradient id="pGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3b0" />
      <stop offset=".4" stopColor="#ffcc3a" />
      <stop offset="1" stopColor="#c27a0a" />
    </linearGradient>
    <linearGradient id="pGoldSide" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#e7a21c" />
      <stop offset="1" stopColor="#a8620a" />
    </linearGradient>
    <linearGradient id="pMarble" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#eef0f4" />
      <stop offset="1" stopColor="#c9cfda" />
    </linearGradient>
    <linearGradient id="pClay" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#f0a070" />
      <stop offset=".45" stopColor="#c8643a" />
      <stop offset="1" stopColor="#8a3a1c" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d59a5a" />
      <stop offset="1" stopColor="#8a5428" />
    </linearGradient>
    <linearGradient id="pBamboo" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#f3d98a" />
      <stop offset=".5" stopColor="#d9b25a" />
      <stop offset="1" stopColor="#9c7430" />
    </linearGradient>
    <linearGradient id="pPaper" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf4" />
      <stop offset="1" stopColor="#f1e3c2" />
    </linearGradient>
    <linearGradient id="pVelvet" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#7d1630" />
      <stop offset=".3" stopColor="#c23a52" />
      <stop offset=".55" stopColor="#8e1d36" />
      <stop offset=".8" stopColor="#c8445c" />
      <stop offset="1" stopColor="#7d1630" />
    </linearGradient>
    <linearGradient id="pIron" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c9d3de" />
      <stop offset=".5" stopColor="#7d8b9b" />
      <stop offset="1" stopColor="#4c5868" />
    </linearGradient>
    <linearGradient id="pStone" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f2e2c4" />
      <stop offset=".55" stopColor="#cfb38a" />
      <stop offset="1" stopColor="#97795a" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe9a0" />
      <stop offset=".5" stopColor="#e0a030" />
      <stop offset="1" stopColor="#9a6414" />
    </linearGradient>
    <linearGradient id="pSteelWall" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#c7d0da" />
      <stop offset=".5" stopColor="#eef2f6" />
      <stop offset="1" stopColor="#b6c0cc" />
    </linearGradient>
    <radialGradient id="pFlame" cx=".5" cy=".8" r=".8">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".4" stopColor="#ffd24a" />
      <stop offset="1" stopColor="#ff7a1a" />
    </radialGradient>
    <radialGradient id="pGrain" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#eef8ff" />
      <stop offset="1" stopColor="#b9d6ea" />
    </radialGradient>
    <linearGradient id="pSea" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#8fe0dc" />
      <stop offset="1" stopColor="#3aa9b4" />
    </linearGradient>
  </defs>
);

/* ---------- the people: painted poses, faces drawn here ---------- */
type Pose = {face?: [number, number, number]; prof?: [number, number, number, number, number]; sz?: number; skin: string; brow: string};
const girl = {skin: '#d99a6c', brow: '#2a1a16'};
// face = [x, y, gap] between the eyes, in the picture's own pixels; prof = [eye x, eye y, eye r, mouth x, mouth y] for a side view
const POSES: Record<string, Pose> = {
  naina_box: {face: [204, 212, 37], sz: 0.82, ...girl},
  naina_table: {prof: [374, 192, 12, 394, 258], ...girl},
  kamala_tree: {face: [580, 200, 36], sz: 0.8, ...girl},
  kamala_run: {prof: [676, 166, 12, 696, 250], ...girl},
  kamala_stir: {prof: [652, 218, 12, 664, 284], ...girl},
  walker_back: {skin: '', brow: ''},
  marcher_a: {skin: '', brow: ''},
  marcher_b: {skin: '', brow: ''},
};
export type Who = keyof typeof POSES;
export const dimOf = (id: string): P => {
  const W = 1 / sc(id, 1);
  return [W, hOf(id, W)];
};
/** where a pixel (px, py) of a pose lands, for a pose stood with its bottom middle on x, y at scale s */
export const atPx = (id: string, x: number, y: number, s: number, px: number, py: number, flip = false): P => {
  const [W, H] = dimOf(id);
  return [x + (flip ? -1 : 1) * (px - W / 2) * s, y - (H - py) * s];
};

/** a face seen from the side, looking to the right */
const ProfFace: React.FC<{t: number; e: [number, number, number, number, number]; mood: Mood; lx: number; ly: number; skin: string; brow: string; seed: number; shut: number}> = ({t, e, mood, lx, ly, skin, brow, seed, shut}) => {
  const [ex, ey, r, mx, my] = e,
    sh = mood === 'shock',
    ha = mood === 'happy' || mood === 'laugh',
    wo = mood === 'worry',
    big = mood === 'happy2',
    closed = ha ? 1 : Math.max(shut, blink(t, seed)),
    R = r * (sh ? 1.25 : 1);
  return (
    <g>
      <ellipse cx={ex - r * 0.4} cy={ey + r * 2.3} rx={r * 1.3} ry={r * 0.8} fill="#f0584a" opacity={0.32} />
      {closed > 0.9 ? (
        <path d={`M${ex - R} ${ey + (ha ? r * 0.2 : 0)}Q${ex} ${ey + (ha ? -r * 0.9 : r * 0.6)} ${ex + R * 0.8} ${ey + (ha ? r * 0.2 : 0)}`} stroke="#1c1426" strokeWidth={r * 0.32} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <ellipse cx={ex} cy={ey} rx={R * 0.78} ry={R * 1.12} fill="#fff6e4" stroke="#1c1426" strokeWidth={r * 0.18} />
          <ellipse cx={ex + R * 0.22 + lx * R * 0.2} cy={ey + ly * R * 0.35} rx={R * 0.48} ry={R * 0.64} fill="#2a1a3a" />
          <circle cx={ex + R * 0.38 + lx * R * 0.2} cy={ey - R * 0.3 + ly * R * 0.35} r={R * 0.17} fill="#fff" />
          <path d={`M${ex - R * 0.7} ${ey - R * 0.9}Q${ex + R * 0.2} ${ey - R * 1.35} ${ex + R * 0.95} ${ey - R * 0.75}`} stroke="#1c1426" strokeWidth={r * 0.26} fill="none" strokeLinecap="round" />
          {closed > 0.05 && <rect x={ex - R} y={ey - R * 1.3} width={R * 2} height={R * 2.4 * closed} fill={skin} />}
        </g>
      )}
      <rect
        x={ex - r * 1.0}
        y={ey - r * (sh ? 2.6 : 2.15)}
        width={r * 1.9}
        height={r * 0.42}
        rx={r * 0.2}
        fill={brow}
        transform={`rotate(${wo ? 14 : mood === 'sly' ? -12 : -4} ${ex} ${ey - r * 2})`}
      />
      {sh ? (
        <ellipse cx={mx - r * 0.2} cy={my} rx={r * 0.5} ry={r * 0.7} fill="#6b2230" />
      ) : wo ? (
        <path d={`M${mx - r * 1.2} ${my + r * 0.2}q${r * 0.6} ${-r * 0.5} ${r * 1.2} 0`} stroke="#7c2f33" strokeWidth={r * 0.32} fill="none" strokeLinecap="round" />
      ) : mood === 'laugh' ? (
        <path d={`M${mx - r * 1.2} ${my - r * 0.2}Q${mx - r * 0.2} ${my + r * 1.6} ${mx + r * 0.5} ${my - r * 0.4}Z`} fill="#6b1235" stroke="#6b1235" strokeWidth={r * 0.2} strokeLinejoin="round" />
      ) : (
        <path d={`M${mx - r * 1.3} ${my - r * 0.1}Q${mx - r * 0.3} ${my + r * (ha || big ? 1.0 : 0.6)} ${mx + r * 0.45} ${my - r * (ha || big ? 0.55 : 0.3)}`} stroke="#7c2f33" strokeWidth={r * 0.32} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

/** a painted person: bottom middle at x, y; s = screen pixels for one pixel of the picture */
export const Person: React.FC<{
  t: number;
  id: Who;
  x: number;
  y: number;
  s: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  a?: number;
  flip?: boolean;
  o?: number;
  seed?: number;
  shut?: number;
  sq?: number;
}> = ({t, id, x, y, s, mood = 'calm', lx = 0, ly = 0, a = 0, flip, o = 1, seed = 0.4, shut = 0, sq = 0}) => {
  if (o <= 0 || s <= 0) return null;
  const [W, H] = dimOf(id),
    f = POSES[id],
    br = 1 + sn(t, 3.1, seed) * 0.006 - sq;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s * br}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      {f.face && (
        <g transform={`translate(${f.face[0]} ${f.face[1]}) scale(${f.sz || 1})`}>
          <KFace t={t} cx={0} cy={0} g={f.face[2] / (f.sz || 1)} mood={mood} lx={lx} ly={ly} skin={f.skin} bc={f.brow} shut={shut} seed={seed} />
        </g>
      )}
      {f.prof && <ProfFace t={t} e={f.prof} mood={mood} lx={lx} ly={ly} skin={f.skin} brow={f.brow} seed={seed} shut={shut} />}
    </g>
  );
};
/** someone seen from behind, walking away: the steps are a bob, a sway and a lean */
export const Strider: React.FC<{t: number; id: Who; x: number; y: number; s: number; pace?: number; go?: number; seed?: number; o?: number; flip?: boolean; shadow?: number}> = ({
  t,
  id,
  x,
  y,
  s,
  pace = 1.7,
  go = 1,
  seed = 0,
  o = 1,
  flip,
  shadow = 0.28,
}) => {
  if (o <= 0 || s <= 0) return null;
  const ph = (t * pace + rnd(seed * 3.1)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 16 * s * go,
    [W] = dimOf(id);
  return (
    <g opacity={cl(o)}>
      <ellipse cx={x} cy={y} rx={W * s * 0.42} ry={W * s * 0.08} fill="#6a4a3a" opacity={shadow} />
      <Person t={t} id={id} x={x + Math.sin(ph) * 5 * s * go} y={y - bob} s={s} a={Math.sin(ph) * 1.8 * go} flip={flip} sq={Math.abs(Math.cos(ph)) * 0.012 * go} seed={seed} />
    </g>
  );
};
/** the route-walkers from behind, smaller and paler with distance: the road goes from near (x0, y0) to its far point (x1, y1) */
export const RoadCrowd: React.FC<{
  t: number;
  n: number;
  near: P;
  far: P;
  s0: number;
  spread: number;
  show?: (i: number) => number;
  id?: (i: number) => Who;
  go?: number;
  move?: number;
  skip?: number;
}> = ({t, n, near, far, s0, spread, show, id, go = 1, move = 0, skip = -1}) => {
  const list = [...Array(n)].map((_, i) => {
    const d = ((i + 0.5) / n + move) % 1, // 0 near, 1 far
      k = Math.pow(1 - d, 1.6) * 0.92 + 0.08,
      side = (rnd(i * 3.7) - 0.5) * 2;
    return {i, d, k, x: mix(far[0], near[0], k) + side * spread * k, y: mix(far[1], near[1], k)};
  });
  list.sort((a, b) => a.y - b.y);
  return (
    <g>
      {list.map(({i, d, k, x, y}) => {
        if (i === skip) return null;
        const o = show ? show(i) : 1;
        if (o <= 0) return null;
        const who = id ? id(i) : 'marcher_a';
        return (
          <g key={i}>
            <Strider t={t} id={who} x={x} y={y} s={s0 * k} pace={1.6 + rnd(i) * 0.4} go={go} seed={i * 1.3} o={o * (1 - d * 0.4)} flip={rnd(i * 9) > 0.5} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------- the silver box: the heart of the film ---------- */
/** bottom middle at x, y; w wide. lid 0 shut .. 1 wide open; grains = how much salt shows; lock = the little padlock */
export const SilverBox: React.FC<{t: number; x: number; y: number; w: number; lid?: number; glow?: number; lock?: number; a?: number; old?: number}> = ({t, x, y, w, lid = 0, glow = 0, lock = 0, a = 0, old = 0}) => {
  const h = w * 0.5,
    top = w * 0.16,
    ang = lid * 118,
    c = Math.cos((ang * Math.PI) / 180),
    sw = w * 0.018;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
      <ellipse cy={w * 0.02} rx={w * 0.6} ry={w * 0.07} fill="#3a2418" opacity={0.25} />
      {glow > 0 && <Glow x={0} y={-h - top} r={w * 1.6} c="#fff6d8" o={glow} />}
      {/* body */}
      <path d={`M${-w / 2} ${-h}H${w / 2}V${-w * 0.04}Q${w / 2} 0 ${w * 0.46} 0H${-w * 0.46}Q${-w / 2} 0 ${-w / 2} ${-w * 0.04}Z`} fill="url(#pSilver)" stroke={INK} strokeWidth={sw} />
      <rect x={-w * 0.42} y={-h * 0.82} width={w * 0.84} height={h * 0.66} rx={w * 0.04} fill="none" stroke="#7d8a99" strokeWidth={sw * 0.8} />
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * w * 0.06} ${-h * 0.5}c${d * w * 0.08} ${-h * 0.25} ${d * w * 0.25} ${-h * 0.2} ${d * w * 0.3} ${-h * 0.02}c${-d * w * 0.06} ${h * 0.14} ${-d * w * 0.16} ${h * 0.1} ${-d * w * 0.16} ${-h * 0.04}`} fill="none" stroke="#8794a4" strokeWidth={sw * 0.8} strokeLinecap="round" />
      ))}
      <rect x={-w * 0.47} y={-h * 0.92} width={w * 0.1} height={h * 0.78} rx={w * 0.03} fill="#fff" opacity={0.55} />
      {/* the open top: velvet and salt */}
      {lid > 0.02 && (
        <g>
          <path d={`M${-w * 0.48} ${-h}L${-w * 0.42} ${-h - top}H${w * 0.42}L${w * 0.48} ${-h}Z`} fill="#8e1d36" stroke={INK} strokeWidth={sw} />
          <path d={`M${-w * 0.3} ${-h - top * 0.15}Q0 ${-h - top * 1.05} ${w * 0.3} ${-h - top * 0.15}Z`} fill="url(#pGrain)" stroke="#9cb8cc" strokeWidth={sw * 0.5} />
          {[...Array(9)].map((_, i) => (
            <rect key={i} x={-w * 0.25 + rnd(i * 3) * w * 0.48} y={-h - top * (0.2 + rnd(i * 7) * 0.55)} width={w * 0.035} height={w * 0.035} fill="#fff" stroke="#a9c6da" strokeWidth={sw * 0.3} transform={`rotate(${rnd(i) * 40} ${-w * 0.25 + rnd(i * 3) * w * 0.48} ${-h - top * 0.4})`} />
          ))}
          {[0, 1, 2].map((i) => (
            <Spark key={i} x={-w * 0.2 + i * w * 0.2} y={-h - top * (0.5 + 0.2 * i)} r={w * 0.06 * lid * Math.abs(sn(t, 1.3 + i * 0.4, i * 0.3))} c="#ffffff" />
          ))}
        </g>
      )}
      {/* the lid, turning about its back edge */}
      <g transform={`translate(0 ${-h - top}) scale(1 ${c})`}>
        <path d={`M${-w * 0.52} ${top + w * 0.06}L${-w * 0.44} 0H${w * 0.44}L${w * 0.52} ${top + w * 0.06}Z`} fill={c > 0 ? 'url(#pSilverTop)' : '#c23a52'} stroke={INK} strokeWidth={sw / Math.max(0.3, Math.abs(c))} />
        {c > 0 && <ellipse cx={0} cy={top * 0.55} rx={w * 0.18} ry={top * 0.25} fill="none" stroke="#8794a4" strokeWidth={sw * 0.7} />}
      </g>
      {lid < 0.3 && <rect x={-w * 0.53} y={-h - w * 0.01} width={w * 1.06} height={w * 0.07} rx={w * 0.03} fill="url(#pSilver)" stroke={INK} strokeWidth={sw} />}
      {/* the clasp */}
      <rect x={-w * 0.05} y={-h - w * 0.02} width={w * 0.1} height={w * 0.12} rx={w * 0.02} fill="url(#pBrass)" stroke={INK} strokeWidth={sw * 0.8} />
      {lock > 0 && (
        <g transform={`translate(0 ${w * 0.04 + (1 - lock) * -w * 0.2}) scale(${lock})`}>
          <path d={`M${-w * 0.05} ${-h + w * 0.04}V${-h - w * 0.0}A${w * 0.05} ${w * 0.05} 0 0 1 ${w * 0.05} ${-h}V${-h + w * 0.04}`} fill="none" stroke="#7d8a99" strokeWidth={w * 0.022} />
          <rect x={-w * 0.08} y={-h + w * 0.04} width={w * 0.16} height={w * 0.12} rx={w * 0.025} fill="url(#pGold)" stroke={INK} strokeWidth={sw * 0.8} />
          <circle cy={-h + w * 0.1} r={w * 0.015} fill={INK} />
        </g>
      )}
      {old > 0 && <rect x={-w / 2} y={-h} width={w} height={h} fill="#ffe7b0" opacity={old * 0.18} />}
    </g>
  );
};

/** a clear salt crystal: a little cube seen from above one corner */
export const Cube: React.FC<{x: number; y: number; r: number; a?: number; o?: number}> = ({x, y, r, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 50})`} opacity={o} strokeLinejoin="round" stroke="#7fa6c4" strokeWidth={3}>
    <path d="M0 -50L44 -26L0 -2L-44 -26Z" fill="#ffffff" fillOpacity={0.95} />
    <path d="M-44 -26L0 -2V50L-44 26Z" fill="#dff1ff" fillOpacity={0.85} />
    <path d="M44 -26L0 -2V50L44 26Z" fill="#b8d8f0" fillOpacity={0.85} />
    <path d="M-30 -24L0 -40" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/* ---------- gold ---------- */
export const GoldBar: React.FC<{x: number; y: number; w: number; face?: Mood | null; t?: number; lx?: number}> = ({x, y, w, face = null, t = 0, lx = 0}) => {
  const h = w * 0.32,
    sw = w * 0.022;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <path d={`M${-w / 2} 0L${-w * 0.38} ${-h}H${w * 0.38}L${w / 2} 0Z`} fill="url(#pGold)" stroke={INK} strokeWidth={sw} />
      <path d={`M${-w * 0.38} ${-h}L${-w * 0.3} ${-h * 1.35}H${w * 0.3}L${w * 0.38} ${-h}Z`} fill="#fff0a0" stroke={INK} strokeWidth={sw} />
      <rect x={-w * 0.2} y={-h * 0.72} width={w * 0.4} height={h * 0.44} rx={w * 0.03} fill="none" stroke="#c27a0a" strokeWidth={sw * 0.8} />
      <path d={`M${-w * 0.34} ${-h * 0.82}L${-w * 0.2} ${-h * 0.82}`} stroke="#fff" strokeWidth={sw * 1.4} strokeLinecap="round" opacity={0.8} />
      {face && (
        <g transform={`translate(0 ${-h * 0.5})`}>
          {[-1, 1].map((d) => (
            <g key={d}>
              {face === 'sour' ? (
                <path d={`M${d * w * 0.1 - w * 0.04} ${-h * 0.02}h${w * 0.08}`} stroke={INK} strokeWidth={sw * 1.5} strokeLinecap="round" />
              ) : (
                <>
                  <ellipse cx={d * w * 0.1} cy={0} rx={w * 0.035} ry={w * 0.045} fill="#fff" stroke={INK} strokeWidth={sw * 0.6} />
                  <circle cx={d * w * 0.1 + lx * w * 0.015} cy={0} r={w * 0.02} fill={INK} />
                </>
              )}
              <path d={`M${d * w * 0.1 - w * 0.05} ${-h * 0.3}L${d * w * 0.1 + w * 0.05} ${-h * (face === 'sour' ? 0.22 + d * 0.1 : 0.3)}`} stroke={INK} strokeWidth={sw * 1.2} strokeLinecap="round" />
            </g>
          ))}
          <path d={face === 'sour' ? `M${-w * 0.06} ${h * 0.3}q${w * 0.06} ${-h * 0.14} ${w * 0.12} 0` : `M${-w * 0.06} ${h * 0.22}q${w * 0.06} ${h * 0.14} ${w * 0.12} 0`} stroke={INK} strokeWidth={sw * 1.2} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/* ---------- the safe, close up: steel walls and shelves around a velvet nest ---------- */
export const SafeInside: React.FC<{t: number; glint: number; sulk: number; nest?: number}> = ({t, glint, sulk, nest = 1}) => (
  <g strokeLinejoin="round">
    <defs>
      <linearGradient id="sfBack" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fdf6ea" />
        <stop offset="1" stopColor="#d9dfe8" />
      </linearGradient>
      <linearGradient id="sfSideL" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#9aa6b6" />
        <stop offset="1" stopColor="#d4dbe5" />
      </linearGradient>
      <linearGradient id="sfSideR" x1="1" x2="0" y1="0" y2="0">
        <stop offset="0" stopColor="#8e9aab" />
        <stop offset="1" stopColor="#cdd5df" />
      </linearGradient>
      <linearGradient id="sfShelf" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#f4f7fb" />
        <stop offset=".3" stopColor="#b8c3d0" />
        <stop offset="1" stopColor="#7f8b9b" />
      </linearGradient>
    </defs>
    {/* walls of the safe, in depth */}
    <rect x={-200} y={-200} width={2320} height={1480} fill="#7f8b9b" />
    <rect x={180} y={20} width={1560} height={600} fill="url(#sfBack)" />
    <polygon points="-200,-200 180,20 180,620 -200,760" fill="url(#sfSideL)" />
    <polygon points="2120,-200 1740,20 1740,620 2120,760" fill="url(#sfSideR)" />
    <polygon points="-200,-200 2120,-200 1740,20 180,20" fill="#c3ccd8" />
    <path d="M180 20V620M1740 20V620M180 20H1740" stroke="#6c7889" strokeWidth={5} fill="none" />
    {[...Array(8)].map((_, i) => (
      <g key={i}>
        <circle cx={260 + i * 200} cy={70} r={11} fill="#eef2f6" stroke="#7d8a99" strokeWidth={3} />
        <circle cx={256 + i * 200} cy={66} r={3} fill="#fff" />
      </g>
    ))}
    {/* warm light from the open door */}
    <Glow x={960} y={160} r={900} c="#fff1cf" o={0.75} />
    {/* the shelf, lined with velvet */}
    <polygon points="-200,760 180,620 1740,620 2120,760" fill="#a8203e" stroke={INK} strokeWidth={5} />
    <polygon points="-120,744 200,632 1720,632 2040,744" fill="#c23a52" opacity={0.8} />
    <rect x={-200} y={760} width={2320} height={70} fill="url(#sfShelf)" stroke={INK} strokeWidth={5} />
    <rect x={-200} y={766} width={2320} height={10} fill="#fff" opacity={0.7} />
    <rect x={-200} y={830} width={2320} height={400} fill="#8794a4" />
    {[360, 960, 1560].map((x) => (
      <g key={x}>
        <rect x={x - 250} y={870} width={500} height={200} rx={10} fill="url(#sfShelf)" stroke={INK} strokeWidth={5} />
        <rect x={x - 70} y={950} width={140} height={30} rx={15} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
      </g>
    ))}
    {/* papers tied with a ribbon, at the back */}
    <g transform="translate(1290 650)">
      {[0, 1, 2].map((i) => (
        <rect key={i} x={-120 + i * 6} y={-40 - i * 16} width={240} height={30} rx={4} fill="url(#pPaper)" stroke={INK} strokeWidth={3} />
      ))}
      <rect x={-14} y={-92} width={28} height={88} fill="#d23a4a" stroke={INK} strokeWidth={3} />
    </g>
    {/* gold on the left */}
    {[
      [340, 700, 280],
      [640, 700, 280],
      [490, 610, 280],
    ].map(([x, y, w], i) => (
      <GoldBar key={i} x={x} y={y} w={w} t={t} face={i === 2 ? (sulk > 0.5 ? 'sour' : 'calm') : null} lx={sulk > 0.5 ? 1 : 0} />
    ))}
    {[...Array(7)].map((_, i) => (
      <Coin key={i} x={1530 + (i % 4) * 70 + (i > 3 ? 35 : 0)} y={700 - (i > 3 ? 36 : 0)} r={44} a={(rnd(i) - 0.5) * 20} />
    ))}
    <g transform="translate(1660 580)">
      {[...Array(15)].map((_, i) => {
        const g = (i / 14) * Math.PI;
        return <circle key={i} cx={Math.cos(g) * 140} cy={-Math.sin(g) * 56 + 56} r={15} fill="url(#pGold)" stroke={INK} strokeWidth={3} />;
      })}
      <path d="M-28 112L0 160L28 112Z" fill="#2f9aa0" stroke={INK} strokeWidth={4} />
    </g>
    {/* the velvet nest that fits the silver box */}
    <g opacity={nest}>
      <ellipse cx={1080} cy={700} rx={250} ry={34} fill="#6d0f28" stroke={INK} strokeWidth={5} />
      <ellipse cx={1080} cy={692} rx={210} ry={20} fill="#e0566e" opacity={0.5} />
    </g>
    {[...Array(8)].map((_, i) => (
      <Spark key={i} x={[280, 420, 560, 700, 520, 1560, 1700, 1820][i]} y={[580, 660, 580, 650, 500, 620, 580, 660][i]} r={30 * glint * Math.abs(sn(t, 1.1 + rnd(i), rnd(i * 3)))} c="#fffbd0" />
    ))}
  </g>
);

/* ---------- small things ---------- */
export const Steam: React.FC<{t: number; x: number; y: number; n?: number; h?: number; w?: number; o?: number; seed?: number}> = ({t, x, y, n = 4, h = 260, w = 40, o = 0.7, seed = 0}) => (
  <g fill="none" strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.45 + i / n + rnd(i + seed) * 0.2) % 1,
        X = x + (rnd(i * 3 + seed) - 0.5) * w * 1.6 + sn(t, 2.4, i * 0.3) * w * 0.4,
        Y = y - q * h;
      return (
        <path
          key={i}
          d={`M${X} ${Y}q${w * 0.5} ${-h * 0.12} 0 ${-h * 0.22}t0 ${-h * 0.22}`}
          stroke="#ffffff"
          strokeWidth={w * (0.35 + q * 0.5)}
          opacity={o * Math.sin(q * Math.PI) * 0.8}
        />
      );
    })}
  </g>
);
export const Fire: React.FC<{t: number; x: number; y: number; s?: number; o?: number}> = ({t, x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round">
    <Glow x={0} y={-40} r={220} c="#ffb04a" o={0.7 + 0.1 * sn(t, 0.3)} />
    {[-50, 0, 50].map((d, i) => (
      <path key={i} d="M-34 6L-20 -16M20 -16L34 6" stroke="#7a4420" strokeWidth={16} strokeLinecap="round" transform={`translate(${d * 0.5} 0) rotate(${(i - 1) * 25})`} />
    ))}
    {[0, 1, 2, 3].map((i) => {
      const f = 1 + 0.18 * sn(t, 0.27 + i * 0.05, i * 0.3),
        dx = (i - 1.5) * 18;
      return <path key={i} d={`M${dx - 24} 0Q${dx - 30} ${-50 * f} ${dx + sn(t, 0.5, i) * 6} ${-100 * f * (i % 2 ? 0.8 : 1)}Q${dx + 30} ${-50 * f} ${dx + 24} 0Z`} fill="url(#pFlame)" stroke="#e0621a" strokeWidth={3} />;
    })}
  </g>
);
/** a pan of sea water drying into salt, on three stones: dry 0..1 */
export const Pan: React.FC<{t: number; x: number; y: number; w: number; dry: number; seed?: number}> = ({t, x, y, w, dry, seed = 0}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    {[-0.38, 0, 0.38].map((d, i) => (
      <ellipse key={i} cx={d * w} cy={w * 0.2 + (i === 1 ? w * 0.04 : 0)} rx={w * 0.12} ry={w * 0.08} fill="#b8a898" stroke={INK} strokeWidth={w * 0.012} />
    ))}
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * w * 0.5} ${-w * 0.1}q${d * w * 0.12} ${-w * 0.02} ${d * w * 0.1} ${w * 0.08}`} fill="none" stroke={INK} strokeWidth={w * 0.045} strokeLinecap="round" />
    ))}
    <path d={`M${-w * 0.5} ${-w * 0.1}Q${-w * 0.46} ${w * 0.16} 0 ${w * 0.17}Q${w * 0.46} ${w * 0.16} ${w * 0.5} ${-w * 0.1}Z`} fill="url(#pIron)" stroke={INK} strokeWidth={w * 0.014} />
    <path d={`M${-w * 0.42} ${-w * 0.02}Q${-w * 0.36} ${w * 0.11} ${-w * 0.12} ${w * 0.14}`} fill="none" stroke="#e8eef4" strokeWidth={w * 0.02} strokeLinecap="round" opacity={0.7} />
    <ellipse cy={-w * 0.1} rx={w * 0.5} ry={w * 0.11} fill="#5a6676" stroke={INK} strokeWidth={w * 0.014} />
    <ellipse cy={-w * 0.095} rx={w * 0.45} ry={w * 0.085} fill={mixc('#6fd0d8', '#f4faff', dry)} />
    {dry < 0.8 &&
      [0, 1, 2].map((i) => {
        const q = (t * 0.8 + i / 3) % 1;
        return <ellipse key={i} cx={(rnd(i + seed) - 0.5) * w * 0.5} cy={-w * 0.095} rx={w * 0.05 * q} ry={w * 0.014 * q} fill="none" stroke="#ffffff" strokeWidth={2} opacity={(1 - q) * (1 - dry)} />;
      })}
    {[...Array(30)].map((_, i) => {
      const a = rnd(i * 3 + seed) * Math.PI * 2,
        rr = Math.sqrt(rnd(i * 7 + seed)),
        g = cl(dry * 1.6 - rnd(i * 11) * 0.6),
        cx = Math.cos(a) * rr * w * 0.38,
        cy = -w * 0.095 + Math.sin(a) * rr * w * 0.065;
      return g > 0 ? <rect key={i} x={cx - w * 0.022 * g} y={cy - w * 0.022 * g} width={w * 0.044 * g} height={w * 0.044 * g} fill="#fff" stroke="#9cc0d6" strokeWidth={1.5} transform={`rotate(${rnd(i) * 45} ${cx} ${cy})`} /> : null;
    })}
    {dry > 0.6 && <Spark x={w * 0.1} y={-w * 0.13} r={w * 0.06 * Math.abs(sn(t, 1.2))} c="#fff" />}
  </g>
);
export const Stick: React.FC<{x: number; y: number; l: number; a?: number}> = ({x, y, l, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-l * 0.012} y={-l} width={l * 0.024} height={l} rx={l * 0.012} fill="url(#pBamboo)" stroke={INK} strokeWidth={l * 0.004 + 1.5} />
    {[0.2, 0.45, 0.7, 0.92].map((q) => (
      <rect key={q} x={-l * 0.015} y={-l * q} width={l * 0.03} height={l * 0.008} rx={2} fill="#9c7430" />
    ))}
  </g>
);
/** a clay pot; flip the mouth up */
export const Pot: React.FC<{x: number; y: number; w: number; c?: string}> = ({x, y, w, c = 'url(#pClay)'}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cy={w * 0.02} rx={w * 0.5} ry={w * 0.08} fill="#3a2418" opacity={0.25} />
    <path d={`M${-w * 0.22} ${-w * 0.78}Q${-w * 0.55} ${-w * 0.6} ${-w * 0.48} ${-w * 0.3}Q${-w * 0.4} 0 0 0Q${w * 0.4} 0 ${w * 0.48} ${-w * 0.3}Q${w * 0.55} ${-w * 0.6} ${w * 0.22} ${-w * 0.78}Z`} fill={c} stroke={INK} strokeWidth={w * 0.025} />
    <ellipse cy={-w * 0.8} rx={w * 0.27} ry={w * 0.07} fill="#8a3a1c" stroke={INK} strokeWidth={w * 0.025} />
    <path d={`M${-w * 0.36} ${-w * 0.5}Q${-w * 0.38} ${-w * 0.28} ${-w * 0.26} ${-w * 0.16}`} stroke="#ffd0a8" strokeWidth={w * 0.04} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d={`M${-w * 0.44} ${-w * 0.42}Q0 ${-w * 0.34} ${w * 0.44} ${-w * 0.42}`} stroke="#fff3d6" strokeWidth={w * 0.02} fill="none" opacity={0.6} />
  </g>
);

/* ---------- the law: a stamp, a rope, a scroll, iron bars ---------- */
export const Stamp: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
    <ellipse cy={-250} rx={56} ry={50} fill="url(#pWood)" />
    <rect x={-22} y={-215} width={44} height={110} fill="url(#pWood)" />
    <rect x={-80} y={-110} width={160} height={50} rx={10} fill="url(#pBrass)" />
    <rect x={-100} y={-60} width={200} height={60} rx={8} fill="#2c3a5c" />
    <rect x={-90} y={-54} width={40} height={8} rx={4} fill="#fff" opacity={0.4} stroke="none" />
  </g>
);
export const Seal: React.FC<{x: number; y: number; r: number; o?: number; c?: string; label?: string; a?: number}> = ({x, y, r, o = 1, c = '#3a4a7a', label = 'TAX', a = -8}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} fill="none" stroke={c} strokeWidth={r * 0.08}>
    <circle r={r} />
    <circle r={r * 0.78} strokeDasharray={`${r * 0.12} ${r * 0.08}`} />
    <Txt x={0} y={r * 0.18} s={r * (label.length > 3 ? 0.36 : 0.5)} c={c}>
      {label}
    </Txt>
  </g>
);
export const Rope: React.FC<{pts: P[]; up: number[]; t: number}> = ({pts, up, t}) => (
  <g strokeLinejoin="round">
    {pts.map(([x, y], i) => {
      const u = up[i] ?? 1;
      if (u <= 0) return null;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(1 ${u})`}>
          <ellipse cy={2} rx={22} ry={6} fill="#3a2418" opacity={0.25} />
          <rect x={-9} y={-120} width={18} height={122} rx={5} fill="url(#pWood)" stroke={INK} strokeWidth={4} />
          <circle cy={-124} r={12} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
        </g>
      );
    })}
    {pts.slice(1).map(([x, y], i) => {
      const [px, py] = pts[i],
        u = Math.min(up[i] ?? 1, up[i + 1] ?? 1);
      if (u < 1) return null;
      const sag = 26 + sn(t, 2.3, i * 0.3) * 3;
      return (
        <g key={i} fill="none" strokeLinecap="round">
          <path d={`M${px} ${py - 112}Q${(px + x) / 2} ${(py + y) / 2 - 112 + sag * 2} ${x} ${y - 112}`} stroke={INK} strokeWidth={13} />
          <path d={`M${px} ${py - 112}Q${(px + x) / 2} ${(py + y) / 2 - 112 + sag * 2} ${x} ${y - 112}`} stroke="#d23a4a" strokeWidth={7} />
        </g>
      );
    })}
  </g>
);
/** a law on parchment, rolled at both ends; open 0..1 */
export const Scroll: React.FC<{x: number; y: number; w: number; open: number; title?: string; torn?: number; t: number}> = ({x, y, w, open, title = 'SALT LAW', torn = 0, t}) => {
  const h = w * 1.25 * open,
    sw = w * 0.012;
  const half = (d: number) => (
    <g transform={`translate(${d * torn * w * 0.25} ${torn * torn * w * 0.6}) rotate(${d * torn * 18})`} opacity={1 - torn * 0.6}>
      <clipPath id={`sc${d}${Math.round(x)}`}>
        <rect x={d < 0 ? -w : 0} y={-w} width={w} height={w * 3} />
      </clipPath>
      <g clipPath={`url(#sc${d}${Math.round(x)})`}>
        <rect x={-w / 2} y={0} width={w} height={h} fill="url(#pPaper)" stroke={INK} strokeWidth={sw} />
        {open > 0.4 && (
          <g opacity={cl((open - 0.4) * 2)}>
            <Txt x={0} y={w * 0.22} s={w * 0.1} c="#7d1630">
              {title}
            </Txt>
            {[...Array(6)].map((_, i) => (
              <rect key={i} x={-w * 0.36} y={w * (0.34 + i * 0.12)} width={w * (0.72 - (i % 3) * 0.1)} height={w * 0.025} rx={w * 0.012} fill="#b9a487" />
            ))}
            <circle cx={w * 0.22} cy={h - w * 0.18} r={w * 0.09} fill="#c8233a" stroke={INK} strokeWidth={sw} />
            <circle cx={w * 0.22} cy={h - w * 0.18} r={w * 0.05} fill="none" stroke="#ff8a8a" strokeWidth={sw} />
          </g>
        )}
        {torn > 0 && <path d={`M0 -10L${w * 0.03} ${h * 0.2}L${-w * 0.02} ${h * 0.4}L${w * 0.03} ${h * 0.6}L${-w * 0.02} ${h * 0.8}L0 ${h + 10}`} stroke={INK} strokeWidth={sw} fill="none" />}
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cy={h + w * 0.2} rx={w * 0.55} ry={w * 0.05} fill="#3a2418" opacity={0.15 * open} />
      {half(-1)}
      {half(1)}
      {torn < 0.05 &&
        [0, h].map((yy, i) => (
          <g key={i}>
            <rect x={-w * 0.56} y={yy - w * 0.06} width={w * 1.12} height={w * 0.12} rx={w * 0.06} fill="url(#pPaper)" stroke={INK} strokeWidth={sw} />
            <rect x={-w * 0.6} y={yy - w * 0.04} width={w * 0.06} height={w * 0.08} rx={w * 0.02} fill="url(#pWood)" stroke={INK} strokeWidth={sw} />
            <rect x={w * 0.54} y={yy - w * 0.04} width={w * 0.06} height={w * 0.08} rx={w * 0.02} fill="url(#pWood)" stroke={INK} strokeWidth={sw} />
          </g>
        ))}
      {sn(t, 9) > 2 && null}
    </g>
  );
};
/** iron bars that fall like a gate; down 0..1 */
export const Bars: React.FC<{x: number; y: number; w: number; h: number; down: number}> = ({x, y, w, h, down}) => {
  if (down <= 0) return null;
  const n = 7,
    Y = y - h * (1 - down);
  return (
    <g strokeLinejoin="round">
      {[...Array(n)].map((_, i) => {
        const X = x - w / 2 + (i + 0.5) * (w / n);
        return (
          <g key={i}>
            <rect x={X - 16} y={Y} width={32} height={h} rx={14} fill="url(#pIron)" stroke={INK} strokeWidth={5} />
            <rect x={X - 9} y={Y + 10} width={6} height={h - 20} rx={3} fill="#fff" opacity={0.45} />
            <path d={`M${X - 22} ${Y + h}L${X} ${Y + h + 40}L${X + 22} ${Y + h}Z`} fill="url(#pIron)" stroke={INK} strokeWidth={5} />
          </g>
        );
      })}
      {[0.12, 0.7].map((q) => (
        <rect key={q} x={x - w / 2 - 20} y={Y + h * q} width={w + 40} height={34} rx={10} fill="url(#pIron)" stroke={INK} strokeWidth={5} />
      ))}
    </g>
  );
};
/** a merchant's balance: tilt in degrees (positive = right pan down) */
export const Balance: React.FC<{x: number; y: number; s?: number; tilt: number; left?: any; right?: any}> = ({x, y, s = 1, tilt, left, right}) => {
  const L = 300,
    g = (tilt * Math.PI) / 180,
    lp: P = [-Math.cos(g) * L, -Math.sin(g) * L],
    rp: P = [Math.cos(g) * L, Math.sin(g) * L];
  const pan = (p: P, kids: any) => (
    <g transform={`translate(${p[0]} ${p[1]})`}>
      <path d="M0 0L-110 200M0 0L110 200" stroke={INK} strokeWidth={4} />
      <path d="M-130 200Q0 270 130 200Z" fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
      <g transform="translate(0 205)">{kids}</g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={560} rx={220} ry={26} fill="#3a2418" opacity={0.25} />
      <rect x={-14} y={0} width={28} height={540} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
      <path d="M-160 560L-110 520H110L160 560Z" fill="url(#pWood)" stroke={INK} strokeWidth={5} />
      <g transform={`rotate(${tilt})`}>
        <rect x={-L - 10} y={-12} width={2 * L + 20} height={24} rx={12} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
      </g>
      <circle r={26} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
      {pan(lp, left)}
      {pan(rp, right)}
    </g>
  );
};
/** a little heap of white salt */
export const Heap: React.FC<{x: number; y: number; w: number; t: number; seed?: number}> = ({x, y, w, t, seed = 0}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <path d={`M${-w / 2} 0Q${-w * 0.3} ${-w * 0.36} 0 ${-w * 0.42}Q${w * 0.3} ${-w * 0.36} ${w / 2} 0Z`} fill="url(#pGrain)" stroke="#8fb0c8" strokeWidth={w * 0.02} />
    {[...Array(6)].map((_, i) => (
      <rect key={i} x={(rnd(i + seed) - 0.5) * w * 0.6} y={-w * (0.05 + rnd(i * 3 + seed) * 0.28)} width={w * 0.06} height={w * 0.06} fill="#fff" stroke="#a9c6da" strokeWidth={1.5} transform={`rotate(${rnd(i) * 40})`} />
    ))}
    <Spark x={-w * 0.08} y={-w * 0.3} r={w * 0.08 * Math.abs(sn(t, 1.4, seed))} c="#fff" />
  </g>
);

/* ---------- three big ideas in stone, and the little salt shaker that walks between them ---------- */
export const Statue: React.FC<{t: number; kind: 'land' | 'vote' | 'mill'; x: number; y: number; s?: number; laugh?: number; seed?: number}> = ({t, kind, x, y, s = 1, laugh = 0, seed = 0}) => {
  const shake = laugh * Math.sin(t * 30 + seed) * 4;
  return (
    <g transform={`translate(${x + shake} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
      <ellipse cx={40} cy={6} rx={260} ry={30} fill="#3a2418" opacity={0.25} stroke="none" />
      <path d="M190 0L240 -36V-200L190 -170Z" fill="#9c8062" />
      <path d="M-190 0V-170H190V0Z" fill="url(#pStone)" />
      <path d="M-210 -170H210L260 -206H-160Z" fill="#f6e8cc" />
      <path d="M-210 -170H210V-200H-210Z" fill="#e2cba4" />
      <path d="M210 -170L260 -206V-236L210 -200Z" fill="#b0936e" />
      <rect x={-210} y={-12} width={420} height={18} fill="#cbbca8" />
      <path d="M-150 -40l20 -30M120 -150l-14 24M-60 -150l10 18" stroke="#a9998a" strokeWidth={3} fill="none" />
      <Txt x={0} y={-58} s={52} c="#6b5a4a">
        {kind === 'land' ? 'LAND' : kind === 'vote' ? 'ELECTIONS' : 'FACTORIES'}
      </Txt>
      <g transform={`translate(0 ${-200 - laugh * Math.abs(sn(t, 0.3, seed)) * 12})`}>
        {kind === 'land' && (
          <g>
            <path d="M-170 0Q-120 -150 0 -170Q120 -150 170 0Z" fill="url(#pStone)" />
            {[-100, -40, 20, 80].map((d) => (
              <path key={d} d={`M${d} -10Q${d + 20} -80 ${d + 40} -140`} fill="none" strokeWidth={4} opacity={0.6} />
            ))}
            <path d="M-60 -170L40 -300L70 -280L-20 -160Z" fill="#e2d6c4" />
          </g>
        )}
        {kind === 'vote' && (
          <g>
            <rect x={-130} y={-230} width={260} height={230} rx={10} fill="url(#pStone)" />
            <rect x={-60} y={-236} width={120} height={14} rx={6} fill="#8d7c6a" />
            <path d="M-40 -290H40V-232H-40Z" fill="#f4ede2" transform={`translate(0 ${sn(t, 1.3) * 8})`} />
          </g>
        )}
        {kind === 'mill' && (
          <g>
            <path d="M-170 0V-140L-100 -190V-140L-30 -190V-140L40 -190V0Z" fill="url(#pStone)" />
            <rect x={70} y={-330} width={70} height={330} fill="url(#pStone)" />
            {[0, 1, 2].map((i) => {
              const q = (t * 0.4 + i / 3) % 1;
              return <circle key={i} cx={105 + q * 60} cy={-350 - q * 160} r={26 + q * 30} fill="#efe6d8" opacity={1 - q} />;
            })}
          </g>
        )}
        {laugh > 0 && (
          <g transform={`translate(0 ${kind === 'mill' ? -80 : kind === 'vote' ? -120 : -80})`} strokeWidth={4}>
            {[-1, 1].map((d) => (
              <path key={d} d={`M${d * 38 - 16} 0q16 -18 32 0`} fill="none" strokeWidth={7} strokeLinecap="round" />
            ))}
            <path d="M-34 24Q0 70 34 24Z" fill="#6b1235" />
          </g>
        )}
      </g>
    </g>
  );
};
/** a small silver salt shaker with a face and two little legs */
export const Shaker: React.FC<{t: number; x: number; y: number; s?: number; walk?: number; mood?: 'calm' | 'proud' | 'worry' | 'wink'; tip?: number; legs?: boolean}> = ({t, x, y, s = 1, walk = 0, mood = 'calm', tip = 0, legs = true}) => {
  const ph = t * 9,
    bob = walk * Math.abs(Math.sin(ph)) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={4}>
      <ellipse cy={4} rx={60} ry={10} fill="#3a2418" opacity={0.25} stroke="none" />
      {legs &&
        [-1, 1].map((d) => {
          const k = walk * Math.sin(ph + (d > 0 ? Math.PI : 0)) * 14;
          return <path key={d} d={`M${d * 18} -22L${d * 18 + k} -4h${d * 12}`} fill="none" strokeWidth={7} strokeLinecap="round" />;
        })}
      <g transform={`translate(0 ${-bob}) rotate(${tip + walk * Math.sin(ph) * 4} 0 -20)`}>
        <path d="M-44 -20Q-50 -120 -34 -150H34Q50 -120 44 -20Z" fill="#eaf6ff" fillOpacity={0.92} />
        <path d="M-38 -26Q-42 -70 -38 -96H38Q42 -70 38 -26Z" fill="url(#pGrain)" stroke="none" />
        <path d="M-30 -140Q-40 -100 -36 -40" stroke="#fff" strokeWidth={8} fill="none" opacity={0.8} strokeLinecap="round" />
        <path d="M-36 -150Q-36 -196 0 -198Q36 -196 36 -150Z" fill="url(#pSilver)" />
        {[-14, 0, 14].map((d) => (
          <circle key={d} cx={d} cy={-178} r={3.4} fill={INK} stroke="none" />
        ))}
        <g transform="translate(0 -120)">
          {[-1, 1].map((d) =>
            mood === 'wink' && d > 0 ? (
              <path key={d} d={`M${d * 15 - 8} 0q8 -8 16 0`} fill="none" strokeWidth={4.5} strokeLinecap="round" />
            ) : (
              <g key={d}>
                <ellipse cx={d * 15} cy={0} rx={mood === 'worry' ? 9 : 8} ry={mood === 'worry' ? 12 : 10} fill="#fff" strokeWidth={2.5} />
                <circle cx={d * 15 + 2} cy={1 - (mood === 'proud' ? 3 : 0)} r={4.6} fill={INK} stroke="none" />
              </g>
            ),
          )}
          {mood === 'worry' ? (
            <path d="M-9 26q9 -8 18 0" fill="none" strokeWidth={4} strokeLinecap="round" />
          ) : (
            <path d={`M-12 20Q0 ${mood === 'proud' || mood === 'wink' ? 34 : 28} 12 20`} fill="none" strokeWidth={4} strokeLinecap="round" />
          )}
          {mood === 'proud' && [-1, 1].map((d) => <path key={d} d={`M${d * 15 - 9} -16l18 ${d * 0}`} strokeWidth={4} strokeLinecap="round" />)}
        </g>
      </g>
    </g>
  );
};

/* ---------- plates of every kind of home ---------- */
export const Plate: React.FC<{kind: number; x: number; y: number; w: number}> = ({kind, x, y, w}) => {
  const k = kind % 6,
    sw = w * 0.02;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" stroke={INK} strokeWidth={sw}>
      <ellipse cy={w * 0.06} rx={w * 0.52} ry={w * 0.12} fill="#3a2418" opacity={0.2} stroke="none" />
      {k === 0 && (
        <g>
          <ellipse rx={w * 0.5} ry={w * 0.18} fill="url(#pSilver)" />
          {[-0.28, 0, 0.28].map((d, i) => (
            <g key={d}>
              <ellipse cx={d * w} cy={-w * 0.04} rx={w * 0.1} ry={w * 0.045} fill="url(#pSilver)" />
              <ellipse cx={d * w} cy={-w * 0.05} rx={w * 0.08} ry={w * 0.03} fill={['#f0b030', '#e05a3a', '#7ab84a'][i]} stroke="none" />
            </g>
          ))}
        </g>
      )}
      {k === 1 && (
        <g>
          <path d={`M${-w * 0.36} ${-w * 0.08}Q${-w * 0.3} ${w * 0.16} 0 ${w * 0.16}Q${w * 0.3} ${w * 0.16} ${w * 0.36} ${-w * 0.08}Z`} fill="url(#pClay)" />
          <ellipse cy={-w * 0.08} rx={w * 0.36} ry={w * 0.08} fill="#fff6e0" />
        </g>
      )}
      {k === 2 && (
        <g>
          <path d={`M${-w * 0.55} 0Q0 ${-w * 0.36} ${w * 0.55} 0Q0 ${w * 0.22} ${-w * 0.55} 0Z`} fill="#4caf50" />
          <path d={`M${-w * 0.5} 0H${w * 0.5}`} stroke="#2e7d32" />
          <ellipse cx={-w * 0.12} cy={-w * 0.03} rx={w * 0.14} ry={w * 0.05} fill="#fff6e0" stroke="none" />
          <ellipse cx={w * 0.18} cy={-w * 0.02} rx={w * 0.1} ry={w * 0.04} fill="#f0b030" stroke="none" />
        </g>
      )}
      {k === 3 && (
        <g>
          <path d={`M${-w * 0.22} ${-w * 0.5}Q${-w * 0.45} ${-w * 0.3} ${-w * 0.3} 0H${w * 0.3}Q${w * 0.45} ${-w * 0.3} ${w * 0.22} ${-w * 0.5}Z`} fill="url(#pBrass)" />
          <ellipse cy={-w * 0.5} rx={w * 0.24} ry={w * 0.06} fill="#c88a1a" />
        </g>
      )}
      {k === 4 && (
        <g>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={-w * 0.26} y={-w * (0.2 + i * 0.18)} width={w * 0.52} height={w * 0.17} rx={w * 0.05} fill="url(#pSilver)" />
          ))}
          <path d={`M${-w * 0.2} ${-w * 0.58}Q0 ${-w * 0.82} ${w * 0.2} ${-w * 0.58}`} fill="none" strokeWidth={sw * 1.5} />
        </g>
      )}
      {k === 5 && (
        <g>
          <path d={`M${-w * 0.42} ${-w * 0.06}Q${-w * 0.36} ${w * 0.16} 0 ${w * 0.16}Q${w * 0.36} ${w * 0.16} ${w * 0.42} ${-w * 0.06}Z`} fill="url(#pWood)" />
          <ellipse cy={-w * 0.06} rx={w * 0.42} ry={w * 0.09} fill="#f6c04a" />
        </g>
      )}
    </g>
  );
};

/* ---------- the empire, shown by objects only ---------- */
/** a huge marble hand hanging from above, palm down; grip 0 open .. 1 closed; crack 0..1 runs a lit crack through it */
export const MarbleHand: React.FC<{t: number; x: number; y: number; s?: number; grip?: number; crack?: number; a?: number}> = ({t, x, y, s = 1, grip = 0, crack = 0, a = 0}) => {
  const F = [
    {x: -138, l: 230, w: 62},
    {x: -62, l: 280, w: 68},
    {x: 18, l: 270, w: 66},
    {x: 92, l: 220, w: 58},
  ];
  const crackPath = 'M-30 -620L-10 -520L-50 -430L0 -330L-40 -230L10 -140L-20 -60L20 10';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke="#5c6476" strokeWidth={5}>
      <defs>
        <linearGradient id="mhl" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#eceff5" />
          <stop offset="1" stopColor="#b9c0cf" />
        </linearGradient>
      </defs>
      <path d="M-150 -1400H150L160 -690H-160Z" fill="url(#mhl)" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${-120 + i * 90} -1350Q${-90 + i * 90} -1000 ${-130 + i * 100} -720`} fill="none" stroke="#d3d8e2" strokeWidth={4} />
      ))}
      <rect x={-175} y={-720} width={350} height={86} rx={22} fill="url(#pGold)" stroke={INK} />
      <rect x={-165} y={-708} width={330} height={14} rx={7} fill="#fff6c0" stroke="none" />
      {[-120, -40, 40, 120].map((d) => (
        <circle key={d} cx={d} cy={-677} r={10} fill="#c8233a" stroke={INK} strokeWidth={3} />
      ))}
      {/* back of the hand */}
      <path d="M-170 -634Q-200 -460 -180 -300Q-170 -250 -120 -246H140Q190 -260 196 -320Q210 -470 176 -634Z" fill="url(#mhl)" />
      <path d="M-120 -560Q-40 -500 30 -540T160 -520" fill="none" stroke="#d6dbe4" strokeWidth={5} />
      {/* fingers: two bones each, the lower one bends in when it grips */}
      {F.map((f, i) => {
        const L1 = f.l * 0.55,
          L2 = f.l * 0.5,
          bend = grip * 55 + sn(t, 2.6, i * 0.2) * 2;
        return (
          <g key={i} transform={`translate(${f.x + f.w / 2} -272) rotate(${(i - 1.5) * 2.5})`}>
            <rect x={-f.w / 2} y={-20} width={f.w} height={L1 + 20} rx={f.w / 2} fill="url(#mhl)" />
            <path d={`M${-f.w * 0.3} ${L1 * 0.1}V${L1 * 0.8}`} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
            <g transform={`translate(0 ${L1}) rotate(${-bend})`}>
              <rect x={-f.w / 2 + 2} y={-f.w / 2} width={f.w - 4} height={L2 + f.w / 2} rx={(f.w - 4) / 2} fill="url(#mhl)" />
              <path d={`M${-f.w * 0.28} ${L2 - 30}Q0 ${L2 - 6} ${f.w * 0.28} ${L2 - 30}`} fill="none" stroke="#c9cfda" strokeWidth={4} />
              <path d={`M${-f.w * 0.3} ${-6}h${f.w * 0.6}`} stroke="#c9cfda" strokeWidth={4} />
            </g>
            <path d={`M${-f.w * 0.3} ${L1 - 4}h${f.w * 0.6}`} stroke="#c9cfda" strokeWidth={4} />
          </g>
        );
      })}
      {/* thumb */}
      <g transform={`translate(170 -520) rotate(${-28 + grip * 30})`}>
        <rect x={-36} y={-10} width={72} height={250} rx={36} fill="url(#mhl)" />
        <path d="M-22 150Q0 170 22 150" fill="none" stroke="#c9cfda" strokeWidth={4} />
      </g>
      {crack > 0 && (
        <g>
          <path d={crackPath} fill="none" stroke="#ffd86a" strokeWidth={30} opacity={0.5 * crack} strokeDasharray="1400" strokeDashoffset={1400 * (1 - crack)} />
          <path d={crackPath} fill="none" stroke="#fffbe0" strokeWidth={10} strokeDasharray="1400" strokeDashoffset={1400 * (1 - crack)} />
          <path d={crackPath} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="1400" strokeDashoffset={1400 * (1 - crack)} opacity={0.6} />
          <path d="M-10 -520L-90 -470M-40 -230L-110 -200M0 -330L80 -300" fill="none" stroke="#fffbe0" strokeWidth={6} strokeDasharray="200" strokeDashoffset={200 * (1 - cl(crack * 2 - 1))} />
        </g>
      )}
    </g>
  );
};
export const Cuffs: React.FC<{x: number; y: number; s?: number; open?: number; a?: number}> = ({x, y, s = 1, open = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 150} 0)`}>
        <circle r={90} fill="none" stroke={INK} strokeWidth={40} />
        <circle r={90} fill="none" stroke="url(#pIron)" strokeWidth={30} strokeDasharray={`${565 * (1 - open * 0.25)} 999`} transform={`rotate(${d * 40})`} />
        <circle r={90} fill="none" stroke="#fff" strokeWidth={6} opacity={0.5} strokeDasharray="60 600" transform="rotate(200)" />
      </g>
    ))}
    {[-40, 0, 40].map((cx) => (
      <ellipse key={cx} cx={cx} rx={26} ry={16} fill="none" stroke="url(#pIron)" strokeWidth={10} />
    ))}
  </g>
);
/** a tall crimson curtain that hangs over the wall panel of the office */
export const Curtain: React.FC<{t: number; x0: number; x1: number; y0: number; y1: number}> = ({t, x0, x1, y0, y1}) => {
  const w = x1 - x0,
    n = 9;
  return (
    <g strokeLinejoin="round">
      <rect x={x0} y={y0} width={w} height={y1 - y0} fill="url(#pVelvet)" stroke={INK} strokeWidth={5} />
      {[...Array(n)].map((_, i) => {
        const X = x0 + ((i + 0.5) / n) * w + sn(t, 6, i * 0.2) * 2;
        return <path key={i} d={`M${X} ${y0 + 20}Q${X + 10} ${(y0 + y1) / 2} ${X - 6} ${y1 - 10}`} stroke={i % 2 ? '#f07a8e' : '#5c0c22'} strokeWidth={i % 2 ? 7 : 12} fill="none" opacity={0.5} />;
      })}
      <path d={`M${x0} ${y1}Q${x0 + w * 0.25} ${y1 + 18} ${x0 + w * 0.5} ${y1}T${x1} ${y1}`} fill="none" stroke="url(#pGold)" strokeWidth={14} />
      <rect x={x0 - 40} y={y0 - 26} width={w + 80} height={30} rx={15} fill="url(#pGold)" stroke={INK} strokeWidth={5} />
      {[x0 - 40, x1 + 40].map((X) => (
        <circle key={X} cx={X} cy={y0 - 11} r={24} fill="url(#pGold)" stroke={INK} strokeWidth={5} />
      ))}
      {[...Array(10)].map((_, i) => (
        <path key={i} d={`M${x0 + (i + 0.5) * (w / 10)} ${y0 + 4}q${w / 20} 40 ${w / 10} 0`} fill="#a8203e" stroke={INK} strokeWidth={4} />
      ))}
    </g>
  );
};
/** a polite letter: an envelope with a marigold tucked in it */
export const Letter: React.FC<{x: number; y: number; s?: number; a?: number; open?: number}> = ({x, y, s = 1, a = 0, open = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={4}>
    <ellipse cy={70} rx={150} ry={14} fill="#3a2418" opacity={0.2} stroke="none" />
    {open > 0 && (
      <g transform={`translate(0 ${-open * 110})`}>
        <rect x={-110} y={-90} width={220} height={150} fill="url(#pPaper)" />
        {[...Array(3)].map((_, i) => (
          <rect key={i} x={-86} y={-66 + i * 22} width={i === 2 ? 90 : 172} height={8} rx={4} fill="#8a7a62" stroke="none" />
        ))}
        <g transform="translate(40 30)" strokeWidth={3}>
          <path d="M-60 6Q-50 22 0 22Q50 22 60 6Z" fill="#7d8b9b" />
          <ellipse cy={6} rx={60} ry={9} fill="#f6fbff" />
          <path d="M-20 -6q8 -12 0 -24M8 -6q8 -12 0 -24" fill="none" stroke="#9aa8b8" />
          <path d="M-100 24q12 -8 24 0t24 0" fill="none" stroke="#3aa9b4" />
        </g>
      </g>
    )}
    <rect x={-130} y={-60} width={260} height={130} rx={8} fill="#fff8e8" />
    <path d={`M-130 -60L0 ${open > 0 ? -60 - 90 * open : 20}L130 -60`} fill="#f6ead0" />
    <path d="M-130 70L-20 0M130 70L20 0" fill="none" opacity={0.5} />
    <g transform="translate(70 -34)">
      {[...Array(10)].map((_, i) => (
        <ellipse key={i} rx={10} ry={18} fill="#ffb020" stroke="#c86a0a" strokeWidth={2} transform={`rotate(${i * 36}) translate(0 -14)`} />
      ))}
      <circle r={10} fill="#e07a10" strokeWidth={2} />
    </g>
  </g>
);
/** a steam train, going right; its nose at x, rails at y */
export const Train: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => {
  const wheel = (wx: number, r: number, i: number) => (
    <g key={wx} transform={`translate(${wx} ${-r}) rotate(${t * 1400 + i * 40})`}>
      <circle r={r} fill="#c8333a" stroke={INK} strokeWidth={6} />
      <circle r={r * 0.8} fill="none" stroke="#7a1a20" strokeWidth={4} />
      {[0, 45, 90, 135].map((g) => (
        <rect key={g} x={-r * 0.8} y={-3} width={r * 1.6} height={6} fill="#ffd9a0" transform={`rotate(${g})`} />
      ))}
      <circle r={r * 0.2} fill="url(#pBrass)" stroke={INK} strokeWidth={3} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
      {[...Array(6)].map((_, i) => {
        const q = (t * 1.8 + i / 6) % 1;
        return <circle key={i} cx={-330 - q * 700} cy={-470 - q * 120 + sn(t, 1, i * 0.2) * 10} r={50 + q * 110} fill="#ffffff" opacity={0.9 * (1 - q)} stroke="none" />;
      })}
      {[0, 1].map((c) => (
        <g key={c} transform={`translate(${-900 - c * 560} 0)`}>
          <rect x={-520} y={-330} width={520} height={250} rx={16} fill={c ? '#2f8a7a' : '#a8323a'} />
          <path d="M-540 -330Q-260 -400 20 -330Z" fill="#6a3a2a" />
          <rect x={-520} y={-130} width={520} height={20} fill="#ffd27a" stroke="none" opacity={0.8} />
          {[0, 1, 2, 3].map((w) => (
            <rect key={w} x={-490 + w * 124} y={-300} width={90} height={110} rx={10} fill="#ffeec0" />
          ))}
          {[-430, -90].map((wx, i) => wheel(wx, 44, i))}
        </g>
      ))}
      <rect x={-820} y={-300} width={250} height={220} rx={10} fill="#3a3a48" />
      <rect x={-570} y={-420} width={220} height={340} rx={10} fill="#1f4f7a" />
      <path d="M-590 -420H-330V-450H-590Z" fill="#14324e" />
      <rect x={-540} y={-390} width={110} height={100} rx={10} fill="#ffeec0" />
      <rect x={-360} y={-310} width={340} height={200} rx={90} fill="#2a6fa0" />
      {[-300, -200, -100].map((bx) => (
        <rect key={bx} x={bx} y={-314} width={16} height={208} fill="url(#pBrass)" strokeWidth={3} />
      ))}
      <path d="M-300 -310Q-270 -370 -230 -310Z" fill="url(#pBrass)" />
      <path d="M-120 -310L-130 -420H-60L-70 -310Z" fill="#3a3a48" />
      <rect x={-150} y={-440} width={110} height={30} rx={8} fill="#3a3a48" />
      <circle cx={-10} cy={-220} r={30} fill="#ffe36a" />
      <path d="M-30 -100L70 -10H-40Z" fill="#c8333a" />
      {[-500, -330, -170].map((wx, i) => wheel(wx, i === 0 ? 50 : 62, i))}
      <path d={`M-500 ${-55 + Math.sin(t * 25) * 14}L-170 ${-55 + Math.sin(t * 25) * 14}`} stroke="#c9d3de" strokeWidth={14} strokeLinecap="round" />
    </g>
  );
};
/** a newspaper; flap 0 = lying flat .. it beats like wings when it flies */
export const Paper: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flap?: number; head: string}> = ({t, x, y, s = 1, a = 0, flap = 0, head}) => {
  const wing = flap * Math.sin(t * 12) * 0.55;
  const page = (d: number) => (
    <g transform={`scale(${d * (1 - Math.abs(wing) * 0.6)} ${1 + wing * 0.1 * d})`}>
      <path d="M0 -90H150V90H0Z" fill="url(#pPaper)" stroke={INK} strokeWidth={4} />
      {[...Array(6)].map((_, i) => (
        <rect key={i} x={14} y={-40 + i * 20} width={i % 3 === 2 ? 70 : 120} height={8} rx={3} fill="#b9a487" />
      ))}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      {page(-1)}
      {page(1)}
      <rect x={-140} y={-82} width={280} height={34} fill="#fffdf6" stroke={INK} strokeWidth={3} />
      <text textAnchor="middle" y={-56} fontFamily={fontFamily} fontWeight={800} fontSize={26} fill="#7d1630" textLength={Math.min(260, head.length * 17)} lengthAdjust="spacingAndGlyphs">
        {head}
      </text>
    </g>
  );
};
/** a thick banyan branch from the left, tapering, with bark */
export const Branch: React.FC<{t: number; x0: number; y0: number; x1: number; y1: number; w?: number}> = ({t, x0, y0, x1, y1, w = 70}) => {
  const mx = (x0 + x1) / 2,
    my = (y0 + y1) / 2 - w * 0.4;
  return (
    <g strokeLinejoin="round">
      <defs>
        <linearGradient id="bark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#c89a6a" />
          <stop offset=".45" stopColor="#8a5a34" />
          <stop offset="1" stopColor="#5a3820" />
        </linearGradient>
      </defs>
      <path d={`M${x0} ${y0 - w * 0.75}Q${mx} ${my - w * 0.55} ${x1} ${y1 - w * 0.3}L${x1 + 4} ${y1 + w * 0.3}Q${mx} ${my + w * 0.75} ${x0} ${y0 + w * 0.75}Z`} fill="url(#bark)" stroke={INK} strokeWidth={5} />
      {[-0.4, -0.1, 0.25].map((k, i) => (
        <path key={i} d={`M${x0} ${y0 + k * w}Q${mx} ${my + k * w * 0.6} ${x1 - 20} ${y1 + k * w * 0.35}`} fill="none" stroke="#5a3820" strokeWidth={3} opacity={0.55} strokeDasharray={`${60 + i * 20} ${24 + i * 6}`} />
      ))}
      <path d={`M${x0} ${y0 - w * 0.55}Q${mx} ${my - w * 0.4} ${x1 - 10} ${y1 - w * 0.2}`} fill="none" stroke="#f0c890" strokeWidth={7} opacity={0.6} strokeLinecap="round" />
      <ellipse cx={mix(x0, x1, 0.45)} cy={mix(y0, y1, 0.45) - w * 0.1} rx={w * 0.18} ry={w * 0.1} fill="#5a3820" stroke={INK} strokeWidth={3} />
      {[0.2, 0.55].map((q, i) => (
        <path key={q} d={`M${mix(x0, x1, q)} ${mix(y0, y1, q) + w * 0.5}q${6 + sn(t, 3, i) * 4} 160 -8 ${240 + i * 80}`} stroke="#7a4e2a" strokeWidth={5} fill="none" opacity={0.9} />
      ))}
    </g>
  );
};
export const Leaves: React.FC<{t: number; pts: [number, number, number][]; c?: string}> = ({t, pts, c = '#5aa04a'}) => (
  <g strokeLinejoin="round">
    {pts.map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${rnd(i) * 360 + sn(t, 2.4 + rnd(i), i * 0.1) * 8}) scale(${r / 60})`}>
        <path d="M0 0Q30 -30 80 -6Q96 0 80 6Q30 30 0 0Z" fill={['#4f9a46', '#6db556', '#3f8a3e', '#86c860'][i % 4]} stroke="#24502a" strokeWidth={3.5} />
        <path d="M6 0Q40 -4 84 0" stroke="#2a5a2a" strokeWidth={2.5} fill="none" opacity={0.7} />
        <path d="M14 -8Q40 -18 66 -10" stroke="#c8f0a0" strokeWidth={3} fill="none" opacity={0.5} />
      </g>
    ))}
  </g>
);
/** a glass salt shaker for the dinner table, no face */
export const Cellar: React.FC<{t: number; x: number; y: number; s?: number; glint?: number}> = ({t, x, y, s = 1, glint = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={3.5}>
    <ellipse cy={3} rx={44} ry={8} fill="#3a2418" opacity={0.25} stroke="none" />
    <path d="M-34 0Q-40 -80 -26 -104H26Q40 -80 34 0Z" fill="#eaf6ff" fillOpacity={0.9} />
    <path d="M-30 -4Q-33 -40 -30 -62H30Q33 -40 30 -4Z" fill="url(#pGrain)" stroke="none" />
    <path d="M-22 -96Q-30 -60 -26 -10" stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />
    <path d="M-28 -104Q-28 -140 0 -142Q28 -140 28 -104Z" fill="url(#pSilver)" />
    {[-10, 0, 10].map((d) => (
      <circle key={d} cx={d} cy={-124} r={2.6} fill={INK} stroke="none" />
    ))}
    {glint > 0 && (
      <g stroke="none">
        <Spark x={14} y={-60} r={26 * glint * (0.7 + 0.3 * sn(t, 0.8))} c="#ffffff" />
      </g>
    )}
  </g>
);
/** a little white figure far away: for crowds too far for a painted pose */
export const Dot: React.FC<{x: number; y: number; s: number; c?: string; o?: number}> = ({x, y, s, c = '#ffffff', o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-6 0L-5 -18Q0 -22 5 -18L6 0Z" fill={c} stroke="#6a5040" strokeWidth={1.2} />
    <circle cy={-23} r={4.2} fill="#c88a5a" stroke="#6a5040" strokeWidth={1.2} />
  </g>
);
export const ease = {eo, eio};
