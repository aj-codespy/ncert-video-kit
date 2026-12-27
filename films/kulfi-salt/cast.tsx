// The cast, props and sets of "Why Throw Salt on the Ice?". People and places are painted (pictures.json); molecules, moulds, kulfi and machines are drawn here so they can act.
import React from 'react';
import {Eye, Glow, Pic, Spark, Txt, back, blink, cl, eio, eo, hOf, mix, mixc, pr, rnd, sn, fontFamily, type P} from '@kit';

export const INK = '#22314d'; // navy outline, as on the painted things
export const WARM = '#4a2814'; // warm outline for food and wood
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
export const wrap = (q: number, m: number) => ((q % m) + m) % m;

/** colours that shade the drawn things: put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="pO" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".35" stopColor="#bfeaff" />
      <stop offset="1" stopColor="#4fa9de" />
    </radialGradient>
    <radialGradient id="pH" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#d9e6f2" />
    </radialGradient>
    <radialGradient id="pNa" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#fff0f4" />
      <stop offset=".4" stopColor="#ff9fbd" />
      <stop offset="1" stopColor="#e2507f" />
    </radialGradient>
    <radialGradient id="pCl" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#f2fff8" />
      <stop offset=".4" stopColor="#9ff0c8" />
      <stop offset="1" stopColor="#2fb889" />
    </radialGradient>
    <radialGradient id="pSug" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".4" stopColor="#ffd75a" />
      <stop offset="1" stopColor="#e39a12" />
    </radialGradient>
    <radialGradient id="pGly" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#f6eeff" />
      <stop offset=".4" stopColor="#c6a2ff" />
      <stop offset="1" stopColor="#7d4fe0" />
    </radialGradient>
    <radialGradient id="pCoin" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#fff1b0" />
      <stop offset=".45" stopColor="#ffa526" />
      <stop offset="1" stopColor="#e0560c" />
    </radialGradient>
    <linearGradient id="pSteel" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#8fa0ad" />
      <stop offset=".22" stopColor="#f4f8fb" />
      <stop offset=".5" stopColor="#c2ced6" />
      <stop offset=".8" stopColor="#7e909c" />
      <stop offset="1" stopColor="#b5c3cc" />
    </linearGradient>
    <linearGradient id="pSteelV" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#c9d5dc" />
      <stop offset="1" stopColor="#8a9ba7" />
    </linearGradient>
    <linearGradient id="pCopper" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#9a4a1c" />
      <stop offset=".3" stopColor="#ffc08a" />
      <stop offset=".6" stopColor="#d27a3c" />
      <stop offset="1" stopColor="#8a3e16" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#9a5a2a" />
      <stop offset=".4" stopColor="#e0a66a" />
      <stop offset="1" stopColor="#a8642e" />
    </linearGradient>
    <linearGradient id="pIce" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
      <stop offset=".5" stopColor="#cdefff" stopOpacity=".85" />
      <stop offset="1" stopColor="#7cc6ea" stopOpacity=".9" />
    </linearGradient>
    <linearGradient id="pGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".55" />
      <stop offset=".3" stopColor="#ffffff" stopOpacity=".95" />
      <stop offset=".6" stopColor="#e6f6ff" stopOpacity=".7" />
      <stop offset="1" stopColor="#b8dcef" stopOpacity=".8" />
    </linearGradient>
    <linearGradient id="pRed" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#c8203a" />
      <stop offset=".4" stopColor="#ff6a7a" />
      <stop offset="1" stopColor="#b01830" />
    </linearGradient>
    <linearGradient id="pBlue" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#1f6fd0" />
      <stop offset=".4" stopColor="#7cc0ff" />
      <stop offset="1" stopColor="#1a5cb0" />
    </linearGradient>
    <linearGradient id="pSack" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f6e6c0" />
      <stop offset=".6" stopColor="#dcc08a" />
      <stop offset="1" stopColor="#b8945a" />
    </linearGradient>
    <linearGradient id="pPista" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#7fae4a" />
      <stop offset=".35" stopColor="#d6f0a0" />
      <stop offset="1" stopColor="#8cbc56" />
    </linearGradient>
    <linearGradient id="pSaff" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#e88a1a" />
      <stop offset=".35" stopColor="#ffe08a" />
      <stop offset="1" stopColor="#f0a030" />
    </linearGradient>
    <linearGradient id="pRose" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#e66a92" />
      <stop offset=".35" stopColor="#ffd0de" />
      <stop offset="1" stopColor="#f08aac" />
    </linearGradient>
    <linearGradient id="pSoup" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff6dc" />
      <stop offset="1" stopColor="#f2d9a0" />
    </linearGradient>
    <linearGradient id="pOrange" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffb257" />
      <stop offset=".5" stopColor="#f2741f" />
      <stop offset="1" stopColor="#b84a0c" />
    </linearGradient>
    <linearGradient id="pCar" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff8a9e" />
      <stop offset=".45" stopColor="#e23e62" />
      <stop offset="1" stopColor="#9c1e3e" />
    </linearGradient>
    <linearGradient id="pPage" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#f1e6cf" />
      <stop offset=".12" stopColor="#fffdf6" />
      <stop offset="1" stopColor="#fbf3e0" />
    </linearGradient>
    <radialGradient id="pFrost" cx=".5" cy=".5" r=".5">
      <stop offset=".55" stopColor="#dff4ff" stopOpacity="0" />
      <stop offset="1" stopColor="#dff4ff" stopOpacity=".95" />
    </radialGradient>
  </defs>
);

/* ---------- a face for anything that is not a person: r is the size of the head ---------- */
export type Feel = 'calm' | 'happy' | 'joy' | 'shock' | 'sad' | 'sly' | 'sleep' | 'dead' | 'strain' | 'cool' | 'sour' | 'proud';
export const Mug: React.FC<{t: number; r: number; feel?: Feel; look?: number; up?: number; seed?: number; ink?: string; y?: number; gap?: number}> = ({
  t, r, feel = 'calm', look = 0, up = 0, seed = 0, ink = INK, y = 0, gap = 0.36,
}) => {
  const s = r / 24,
    b = feel === 'sleep' ? 1 : blink(t, seed * 1.7),
    shut = feel === 'joy' || feel === 'proud' || feel === 'sleep' || b > 0.6,
    big = feel === 'shock' ? 1.3 : 1;
  return (
    <g transform={`translate(0 ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
      {feel !== 'dead' && <ellipse cx={-gap * 24 - 6} cy={7} rx={4.5} ry={2.8} fill="#ff6a8a" opacity=".45" />}
      {feel !== 'dead' && <ellipse cx={gap * 24 + 6} cy={7} rx={4.5} ry={2.8} fill="#ff6a8a" opacity=".45" />}
      {[-1, 1].map((d) => {
        const ex = d * gap * 24;
        if (feel === 'dead')
          return <path key={d} d={`M${ex - 4} -6l8 8M${ex + 4} -6l-8 8`} stroke={ink} strokeWidth={2.6} />;
        if (feel === 'cool')
          return <path key={d} d={`M${ex - 7} -5H${ex + 7}L${ex + 5} 2Q${ex} 5 ${ex - 5} 2Z`} fill="#1b2433" stroke={ink} strokeWidth={1.6} />;
        if (shut)
          return <path key={d} d={feel === 'joy' || feel === 'proud' ? `M${ex - 4.5} -1q4.5 -6 9 0` : `M${ex - 4.5} -2q4.5 4 9 0`} stroke={ink} strokeWidth={2.4} fill="none" />;
        return (
          <g key={d}>
            <ellipse cx={ex} cy={-2} rx={4.6 * big} ry={(feel === 'sly' ? 3.6 : 5.6) * big} fill="#fff" stroke={ink} strokeWidth={1.3} />
            <circle cx={ex + look * 1.8} cy={-1.5 + up * 1.6} r={2.6} fill={ink} />
            <circle cx={ex + look * 1.8 + 0.9} cy={-2.6 + up * 1.6} r={0.8} fill="#fff" />
            {(feel === 'sad' || feel === 'strain') && <path d={`M${ex - 5} ${-10 + d * -2}L${ex + 5} ${-10 + d * 2}`} stroke={ink} strokeWidth={2} />}
            {feel === 'sly' && <path d={`M${ex - 5} -8H${ex + 5}`} stroke={ink} strokeWidth={2} />}
          </g>
        );
      })}
      {feel === 'shock' ? (
        <ellipse cy={10} rx={3.2} ry={4.4} fill="#7a2030" stroke={ink} strokeWidth={1.2} />
      ) : feel === 'joy' || feel === 'happy' || feel === 'proud' ? (
        <path d="M-6 6Q0 15 6 6Z" fill="#a8304a" stroke={ink} strokeWidth={1.3} />
      ) : feel === 'sad' || feel === 'dead' || feel === 'sour' ? (
        <path d={feel === 'sour' ? 'M-5 10q2.5 -3 5 0t5 0' : 'M-5 11Q0 6 5 11'} stroke={ink} strokeWidth={2.2} fill="none" />
      ) : feel === 'strain' ? (
        <path d="M-6 8h12v3h-12z" fill="#fff" stroke={ink} strokeWidth={1.6} />
      ) : (
        <path d={feel === 'sly' || feel === 'cool' ? 'M-6 8Q2 12 7 6' : 'M-4.5 8Q0 11.5 4.5 8'} stroke={ink} strokeWidth={2.2} fill="none" />
      )}
    </g>
  );
};

/* ---------- people: painted poses with drawn faces ---------- */
export type PoseId = 'anaya_order' | 'anaya_despair' | 'anaya_taste' | 'anaya_wow' | 'rahmat_stand' | 'rahmat_throw' | 'rahmat_turn' | 'rahmat_offer';
const W: Record<PoseId, number> = {anaya_order: 863, anaya_despair: 650, anaya_taste: 618, anaya_wow: 514, rahmat_stand: 484, rahmat_throw: 807, rahmat_turn: 670, rahmat_offer: 595};
const H: Record<PoseId, number> = {anaya_order: 1307, anaya_despair: 1307, anaya_taste: 1305, anaya_wow: 1278, rahmat_stand: 1319, rahmat_throw: 1293, rahmat_turn: 1289, rahmat_offer: 1318};
/** the feet of each pose, in its own pixels (x of the middle between the feet) */
const FOOT: Record<PoseId, number> = {anaya_order: 270, anaya_despair: 325, anaya_taste: 330, anaya_wow: 260, rahmat_stand: 242, rahmat_throw: 270, rahmat_turn: 235, rahmat_offer: 330};
/** Anaya: where her eyes go. front = two eyes [mid x, y, half gap]; side = one eye, facing right (1) or left (-1) */
const AFACE: Partial<Record<PoseId, {x: number; y: number; g: number; side?: number; mx?: number; my?: number}>> = {
  anaya_order: {x: 324, y: 176, g: 25, my: 222},
  anaya_despair: {x: 330, y: 232, g: 27, my: 276},
  anaya_taste: {x: 338, y: 176, g: 0, side: 1, mx: 352, my: 232},
  anaya_wow: {x: 116, y: 172, g: 0, side: -1, mx: 104, my: 228},
};
/** Rahmat: his painted brows (eyes are closed under them) */
const RBROW: Partial<Record<PoseId, P[]>> = {
  rahmat_stand: [[196, 138], [285, 138]],
  rahmat_throw: [[388, 112]],
  rahmat_turn: [[324, 146], [382, 154]],
  rahmat_offer: [[282, 134], [362, 134]],
};
export type AMood = 'calm' | 'happy' | 'joy' | 'shock' | 'worry' | 'sour' | 'sly' | 'bliss' | 'fierce';
const ASKIN = '#d58d5f',
  RSKIN = '#c4805a';
/** k = screen pixels per picture pixel for a person whose painted height is gh */
const kOf = (id: PoseId, gh: number) => (gh / 1307) * (id.startsWith('rahmat') ? 0.93 : 1);
/** where a pixel of a pose lands on screen (feet at x, y) */
export const at = (id: PoseId, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const k = kOf(id, gh);
  return [x + (flip ? -1 : 1) * (px - FOOT[id]) * k, y - (H[id] - py) * k];
};
export const Person: React.FC<{
  t: number;
  id: PoseId;
  x: number;
  y: number;
  gh: number;
  mood?: AMood;
  look?: number;
  lookY?: number;
  a?: number;
  flip?: boolean;
  o?: number;
  seed?: number;
  shut?: number;
  wink?: number;
  sweat?: number;
  squash?: number;
  shadow?: number;
}> = ({t, id, x, y, gh, mood = 'calm', look = 0, lookY = 0, a = 0, flip, o = 1, seed = 0.5, shut = 0, wink = 0, sweat = 0, squash = 0, shadow = 0.28}) => {
  if (o <= 0) return null;
  const k = kOf(id, gh),
    br = 1 + sn(t, 2.9, seed) * 0.006,
    sw = sn(t, 4.1, seed) * 0.7;
  const A = AFACE[id],
    R = RBROW[id];
  return (
    <g opacity={cl(o)}>
      {shadow > 0 && <ellipse cx={x} cy={y} rx={W[id] * k * 0.42} ry={W[id] * k * 0.06} fill="#3a4a70" opacity={shadow} />}
      <g transform={`translate(${x} ${y}) rotate(${a + sw}) scale(${(flip ? -k : k) * (1 + squash * 0.06)} ${k * br * (1 - squash * 0.06)}) translate(${-FOOT[id]} ${-H[id]})`}>
        <Pic id={id} x={0} y={0} w={W[id]} />
        {A && <AnayaFace t={t} f={A} mood={mood} look={look} lookY={lookY} shut={shut} seed={seed} />}
        {R && <RahmatFace t={t} brows={R} wink={wink} look={look} sweat={sweat} />}
      </g>
    </g>
  );
};
const AnayaFace: React.FC<{t: number; f: {x: number; y: number; g: number; side?: number; mx?: number; my?: number}; mood: AMood; look: number; lookY: number; shut: number; seed: number}> = ({
  t, f, mood, look, lookY, shut, seed,
}) => {
  const ink = '#2a1a22',
    sh = mood === 'shock',
    hap = mood === 'happy' || mood === 'joy' || mood === 'bliss',
    closed = mood === 'joy' || mood === 'bliss' ? 1 : Math.max(shut, blink(t, seed * 3)),
    browA = mood === 'worry' ? 16 : mood === 'fierce' ? -16 : mood === 'sly' ? -8 : mood === 'sour' ? 10 : 4,
    browUp = sh ? 0.95 : mood === 'worry' ? 0.6 : 0.5,
    r = 11.5;
  const my = f.my ?? f.y + 46,
    mx = f.mx ?? f.x;
  const mouth = () => {
    const w = f.side ? 26 : 32;
    if (sh) return <ellipse cx={mx} cy={my + 2} rx={f.side ? 7 : 9} ry={12 + sn(t, 0.5) * 1.5} fill="#7a2232" stroke={ink} strokeWidth={2} />;
    if (mood === 'joy') return <path d={`M${mx - w / 2} ${my - 4}Q${mx} ${my - 2} ${mx + w / 2} ${my - 4}Q${mx + w * 0.4} ${my + 16} ${mx} ${my + 16}Q${mx - w * 0.4} ${my + 16} ${mx - w / 2} ${my - 4}Z`} fill="#8c2438" stroke={ink} strokeWidth={2.2} />;
    if (mood === 'worry') return <path d={`M${mx - 13} ${my + 4}q4.5 -6 9 0t9 0t9 0`} transform="translate(-4 0)" stroke={ink} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
    if (mood === 'sour') return <path d={`M${mx - 11} ${my + 5}Q${mx} ${my - 4} ${mx + 11} ${my + 5}`} stroke={ink} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
    if (mood === 'fierce') return <path d={`M${mx - 13} ${my}H${mx + 13}`} stroke={ink} strokeWidth={3.6} strokeLinecap="round" />;
    return <path d={`M${mx - w / 2 + 3} ${my - 2}Q${mx} ${my + (hap ? 14 : 8)} ${mx + w / 2 - 3} ${my - 2}`} stroke="#9a2a3a" strokeWidth={3.6} fill="none" strokeLinecap="round" />;
  };
  const eye = (x: number, d: number) => (
    <Eye
      key={x}
      x={x}
      y={f.y}
      r={sh ? r * 1.15 : r}
      ry={(sh ? r * 1.15 : r) * 1.22}
      lx={look}
      ly={lookY}
      p={sh ? 0.42 : 0.6}
      skin={ASKIN}
      closed={closed}
      happy={hap}
      lid={mood === 'sly' || mood === 'sour' ? 0.35 : 0}
      brow={[browUp, browA * d, 0]}
      bc="#1d1420"
      line={ink}
      pc="#2a1a22"
    />
  );
  return (
    <g strokeLinecap="round">
      {(f.side ? [f.side] : [-1, 1]).map((d) => (
        <ellipse key={d} cx={f.side ? f.x + f.side * 4 : f.x + d * (f.g + 10)} cy={f.y + 28} rx={11} ry={6} fill="#ff6a6a" opacity=".3" />
      ))}
      {f.side ? eye(f.x, f.side) : [-1, 1].map((d) => eye(f.x + d * f.g, d))}
      {mouth()}
    </g>
  );
};
const RahmatFace: React.FC<{t: number; brows: P[]; wink: number; look: number; sweat: number}> = ({t, brows, wink, look, sweat}) => {
  const [bx, by] = brows[brows.length - 1];
  const o = cl(wink);
  return (
    <g>
      {o > 0 && (
        <g transform={`translate(${bx} ${by + 13}) scale(1 ${o})`}>
          <ellipse rx={13} ry={9} fill="#fffaf0" stroke="#5a3a2a" strokeWidth={2.4} />
          <circle cx={look * 5} cy={1} r={6} fill="#2a1a14" />
          <circle cx={look * 5 + 2} cy={-1.5} r={2} fill="#fff" />
        </g>
      )}
      {o > 0.5 && <Spark x={bx + 26} y={by - 6} r={9 + 3 * sn(t, 0.6)} c="#fff6c8" />}
      {sweat > 0 &&
        [0, 1].map((i) => {
          const p = (t * 0.7 + i * 0.5) % 1;
          return <path key={i} opacity={sweat * (p > 0.8 ? (1 - p) * 5 : 1)} transform={`translate(${brows[0][0] - 50 + i * 120} ${by - 10 + p * 40}) scale(${7 * Math.min(1, p * 4)})`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#bfe6ff" stroke="#5a8ab0" strokeWidth={0.12} />;
        })}
    </g>
  );
};

/* ---------- food ---------- */
export type Flavour = 'pista' | 'saffron' | 'rose';
const FL: Record<Flavour, {g: string; top: string; dark: string; bits: string}> = {
  pista: {g: 'url(#pPista)', top: '#d9f2a8', dark: '#5e8a2e', bits: '#4f9a3a'},
  saffron: {g: 'url(#pSaff)', top: '#ffe9a8', dark: '#c46a10', bits: '#e8401a'},
  rose: {g: 'url(#pRose)', top: '#ffe0ea', dark: '#c04a72', bits: '#e0306a'},
};
/** a kulfi on a stick, tip up; x, y = the bottom of the kulfi (where the stick goes in); h = its height */
export const Kulfi: React.FC<{t: number; x: number; y: number; h: number; fl?: Flavour; a?: number; bite?: number; feel?: Feel; frost?: number; seed?: number}> = ({t, x, y, h, fl = 'pista', a = 0, bite = 0, feel, frost = 0.6, seed = 0}) => {
  const c = FL[fl],
    w = h * 0.52,
    body = `M${-w / 2} 0Q${-w / 2} ${-h * 0.15} ${-w * 0.36} ${-h * 0.62}Q${-w * 0.2} ${-h} 0 ${-h}Q${w * 0.2} ${-h} ${w * 0.36} ${-h * 0.62}Q${w / 2} ${-h * 0.15} ${w / 2} 0Q0 ${h * 0.08} ${-w / 2} 0Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
      <rect x={-w * 0.09} y={-h * 0.05} width={w * 0.18} height={h * 0.62} rx={w * 0.06} fill="url(#pWood)" stroke={WARM} strokeWidth={h * 0.012} />
      <clipPath id={`kb${Math.round(x)}_${Math.round(y)}_${fl}`}>
        <path d={body} />
      </clipPath>
      <mask id={`km${Math.round(x)}_${Math.round(y)}_${fl}`} maskUnits="userSpaceOnUse" x={-w * 2} y={-h * 2} width={w * 4} height={h * 4}>
        <rect x={-w * 2} y={-h * 2} width={w * 4} height={h * 4} fill="#fff" />
        {bite > 0 && <circle cx={w * 0.42} cy={-h * 0.82} r={h * 0.2 * bite} fill="#000" />}
      </mask>
      <g mask={`url(#km${Math.round(x)}_${Math.round(y)}_${fl})`}>
      <g clipPath={`url(#kb${Math.round(x)}_${Math.round(y)}_${fl})`}>
        <path d={body} fill={c.g} />
        {[0.2, 0.42, 0.66].map((q) => (
          <path key={q} d={`M${-w} ${-h * q}Q0 ${-h * q + h * 0.05} ${w} ${-h * q}`} stroke={c.dark} strokeWidth={h * 0.012} opacity=".25" fill="none" />
        ))}
        {[...Array(16)].map((_, i) => {
          const bx = (rnd(i * 3 + seed) - 0.5) * w * 0.8,
            by = -h * (0.06 + 0.8 * rnd(i * 7 + seed));
          return <path key={i} d={`M${bx} ${by}l${h * 0.04} ${-h * 0.012}l${h * 0.01} ${h * 0.03}l${-h * 0.045} ${h * 0.008}Z`} fill={i % 3 ? c.bits : '#8cc84a'} stroke={c.dark} strokeWidth={h * 0.004} transform={`rotate(${rnd(i) * 90} ${bx} ${by})`} />;
        })}
        <path d={`M${-w * 0.26} ${-h * 0.15}Q${-w * 0.3} ${-h * 0.6} ${-w * 0.1} ${-h * 0.88}`} stroke="#fff" strokeWidth={h * 0.05} fill="none" strokeLinecap="round" opacity=".55" />
        <rect x={-w} y={-h * 1.1} width={2 * w} height={h * 1.2} fill="url(#pFrost)" opacity={frost} />
      </g>
      <path d={body} fill="none" stroke={c.dark} strokeWidth={h * 0.016} />
      </g>
      {bite > 0 && <circle cx={w * 0.42} cy={-h * 0.82} r={h * 0.2 * bite} fill="none" stroke={c.dark} strokeWidth={h * 0.014} opacity=".5" clipPath={`url(#kb${Math.round(x)}_${Math.round(y)}_${fl})`} />}
      {[...Array(4)].map((_, i) => (
        <Spark key={i} x={(rnd(i * 5 + seed) - 0.5) * w} y={-h * (0.2 + 0.7 * rnd(i * 9 + seed))} r={h * 0.05 * Math.max(0, sn(t, 1.6 + rnd(i), rnd(i * 2 + seed)))} c="#fff" />
      ))}
      {feel && (
        <g transform={`translate(0 ${-h * 0.42})`}>
          <Mug t={t} r={h * 0.15} feel={feel} seed={seed} ink={c.dark} />
        </g>
      )}
    </g>
  );
};

/** a traditional cone mould, tip down. x, y = the middle of its mouth; w = width of the mouth. fill: 0 empty .. 1 full; hard: 0 soup .. 1 frozen */
export const Mould: React.FC<{t: number; x: number; y: number; w: number; a?: number; lid?: number; fill?: number; hard?: number; fl?: Flavour; feel?: Feel; slosh?: number; frost?: number; seed?: number; look?: number}> = ({
  t, x, y, w, a = 0, lid = 0, fill = 0.92, hard = 0, fl = 'pista', feel, slosh = 0, frost = 0, seed = 0, look = 0,
}) => {
  const h = w * 1.7,
    c = FL[fl];
  const cone = `M${-w / 2} 0L${-w * 0.09} ${h * 0.96}Q0 ${h * 1.02} ${w * 0.09} ${h * 0.96}L${w / 2} 0Z`;
  const wave = slosh * Math.sin(t * 7 + seed) * w * 0.06;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
      <path d={cone} fill="url(#pSteel)" stroke={INK} strokeWidth={w * 0.03} />
      {[0.3, 0.6].map((q) => (
        <path key={q} d={`M${-w / 2 + w * 0.41 * q} ${h * q * 0.96}H${w / 2 - w * 0.41 * q}`} stroke={INK} strokeWidth={w * 0.012} opacity=".35" />
      ))}
      <path d={`M${-w * 0.28} ${h * 0.08}L${-w * 0.06} ${h * 0.82}`} stroke="#fff" strokeWidth={w * 0.06} strokeLinecap="round" opacity=".7" />
      {frost > 0 && <path d={cone} fill="#eaf8ff" opacity={frost * 0.75} />}
      {frost > 0 &&
        [...Array(7)].map((_, i) => (
          <Spark key={i} x={(rnd(i + seed) - 0.5) * w * 0.7 * (1 - rnd(i * 3 + seed) * 0.6)} y={h * rnd(i * 3 + seed) * 0.8} r={w * 0.06 * frost * (0.5 + 0.5 * Math.abs(sn(t, 1.3, rnd(i))))} c="#fff" />
        ))}
      {/* the mouth: what is inside */}
      <ellipse cy={0} rx={w / 2} ry={w * 0.16} fill="#7d8f9c" stroke={INK} strokeWidth={w * 0.03} />
      {fill > 0 && (
        <g>
          <ellipse cy={w * 0.02} rx={w * 0.46} ry={w * 0.13 + wave * 0.3} fill={mixc('#fff3d6', c.top, hard)} />
          {hard < 0.5 && <path d={`M${-w * 0.4} ${w * 0.02}Q${-w * 0.2} ${-wave - w * 0.03} 0 ${w * 0.02}T${w * 0.4} ${w * 0.02}`} stroke="#fff" strokeWidth={w * 0.025} fill="none" opacity=".8" />}
          {hard > 0.5 && [...Array(5)].map((_, i) => <rect key={i} x={(rnd(i + seed) - 0.5) * w * 0.6} y={(rnd(i * 2 + seed) - 0.5) * w * 0.12} width={w * 0.06} height={w * 0.04} rx={w * 0.01} fill={c.bits} />)}
        </g>
      )}
      {lid > 0 && lid < 1 && null}
      {lid < 1 && (
        <g transform={`translate(${lid * w * 0.7} ${-lid * w * 0.9}) rotate(${lid * 40})`} opacity={cl((1 - lid) * 3)}>
          <path d={`M${-w * 0.54} 0Q${-w * 0.5} ${-w * 0.36} 0 ${-w * 0.38}Q${w * 0.5} ${-w * 0.36} ${w * 0.54} 0Z`} fill="url(#pSteel)" stroke={INK} strokeWidth={w * 0.03} />
          <rect x={-w * 0.56} y={-w * 0.05} width={w * 1.12} height={w * 0.1} rx={w * 0.04} fill="url(#pSteelV)" stroke={INK} strokeWidth={w * 0.025} />
          <circle cy={-w * 0.42} r={w * 0.06} fill="url(#pSteelV)" stroke={INK} strokeWidth={w * 0.02} />
          <path d={`M${-w * 0.3} ${-w * 0.2}Q${-w * 0.2} ${-w * 0.32} 0 ${-w * 0.33}`} stroke="#fff" strokeWidth={w * 0.04} fill="none" strokeLinecap="round" opacity=".8" />
        </g>
      )}
      {feel && (
        <g transform={`translate(0 ${h * 0.4})`}>
          <Mug t={t} r={w * 0.22} feel={feel} seed={seed} look={look} />
        </g>
      )}
    </g>
  );
};

/* ---------- the thermometer: T in degrees C, from +10 at the top to -25 at the bulb ---------- */
export const TTOP = 10,
  TBOT = -25;
/** where the line stands for a temperature: y above the bulb, for a tube of length L */
export const tY = (T: number, L: number) => -L * 0.12 - ((T - TBOT) / (TTOP - TBOT)) * L * 0.84;
export const Thermo: React.FC<{t: number; x: number; y: number; L: number; T: number; a?: number; feel?: Feel; marks?: number[]; floor?: number; cold?: number; w?: number}> = ({t, x, y, L, T, a = 0, feel, marks = [0, -10, -20], floor, cold, w: W0}) => {
  const w = W0 ?? L * 0.1,
    top = tY(T, L),
    c = cold ?? cl(-T / 12);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
      <rect x={-w * 3} y={-L - w * 0.6} width={w * 4.8} height={L + w * 0.6} rx={w * 1.4} fill="#ffffff" stroke={INK} strokeWidth={w * 0.14} />
      <rect x={-w * 2.7} y={-L - w * 0.3} width={w * 0.4} height={L * 0.86} rx={w * 0.2} fill="#e4f1f9" />
      {[...Array(36)].map((_, i) => {
        const T0 = TTOP - i,
          big = T0 % 5 === 0;
        return <path key={i} d={`M${w * 0.65} ${tY(T0, L)}h${big ? w * 0.75 : w * 0.4}`} stroke={INK} strokeWidth={w * (big ? 0.1 : 0.06)} />;
      })}
      {marks.map((m) => (
        <text key={m} x={-w * 0.75} y={tY(m, L) + w * 0.28} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.8} fill={m === 0 ? '#e0405a' : INK}>
          {m === 0 ? '0' : m > 0 ? '+' + m : '−' + -m}
        </text>
      ))}
      {floor !== undefined && <rect x={-w * 0.7} y={tY(floor, L) - w * 0.08} width={w * 1.4} height={w * 0.16} fill="#e0405a" />}
      <rect x={-w * 0.4} y={-L + w * 0.2} width={w * 0.8} height={L - w * 1.2} rx={w * 0.4} fill="#eef6fb" stroke={INK} strokeWidth={w * 0.06} />
      <rect x={-w * 0.36} y={top} width={w * 0.72} height={-top - w * 0.9} fill={mixc('#ff4a5e', '#3d8cff', c)} />
      <circle cy={-w * 0.95} r={w * 1.05} fill={mixc('#ff4a5e', '#3d8cff', c)} stroke={INK} strokeWidth={w * 0.1} />
      <ellipse cx={-w * 0.35} cy={-w * 1.3} rx={w * 0.28} ry={w * 0.18} fill="#fff" opacity=".7" />
      <rect x={-w * 0.25} y={-L + w * 0.4} width={w * 0.15} height={L * 0.7} rx={w * 0.08} fill="#fff" opacity=".8" />
      {feel && (
        <g transform={`translate(0 ${-w * 0.95})`}>
          <Mug t={t} r={w * 0.85} feel={feel} ink={INK} />
        </g>
      )}
    </g>
  );
};

/* ---------- the hidden cast: molecules and ions ---------- */
export type Kind = 'water' | 'na' | 'cl' | 'sugar' | 'glycol';
/** one particle. r = size of a water molecule; the others are sized from it */
export const Mol: React.FC<{t: number; kind?: Kind; x: number; y: number; r?: number; feel?: Feel; a?: number; look?: number; seed?: number; o?: number; coin?: number; cam?: number; hat?: boolean}> = ({
  t, kind = 'water', x, y, r = 30, feel = 'calm', a = 0, look = 0, seed = 0, o = 1, coin = 0, cam = 0, hat,
}) => {
  if (o <= 0 || r <= 0.5) return null;
  const sw = r * 0.06;
  const head = (R: number, fill: string, sign?: string) => (
    <g>
      <circle r={R} fill={fill} stroke={INK} strokeWidth={sw} />
      <ellipse cx={-R * 0.36} cy={-R * 0.42} rx={R * 0.26} ry={R * 0.14} fill="#fff" opacity=".85" transform={`rotate(-30 ${-R * 0.36} ${-R * 0.42})`} />
      {sign && (
        <Txt x={R * 0.62} y={-R * 0.42} s={R * 0.62} c={INK}>
          {sign}
        </Txt>
      )}
      <Mug t={t} r={R * 0.85} feel={feel} look={look} seed={seed} y={R * 0.1} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={cl(o)} strokeLinejoin="round">
      {kind === 'water' && (
        <g>
          {[-1, 1].map((d) => (
            <g key={d} transform={`rotate(${d * 52 + sn(t, 1.3, seed + d * 0.2) * 4})`}>
              <circle cy={-r * 1.02} r={r * 0.5} fill="url(#pH)" stroke={INK} strokeWidth={sw} />
              <ellipse cx={-r * 0.14} cy={-r * 1.14} rx={r * 0.16} ry={r * 0.09} fill="#fff" />
            </g>
          ))}
          <g transform={`rotate(${-a})`}>{head(r, 'url(#pO)')}</g>
        </g>
      )}
      {kind === 'na' && head(r * 0.72, 'url(#pNa)', '+')}
      {kind === 'cl' && head(r * 1.12, 'url(#pCl)', '−')}
      {kind === 'glycol' && (
        <g>
          <circle cx={-r * 0.8} r={r * 0.75} fill="url(#pGly)" stroke={INK} strokeWidth={sw} />
          <circle cx={r * 0.8} r={r * 0.75} fill="url(#pGly)" stroke={INK} strokeWidth={sw} />
          <rect x={-r * 0.8} y={-r * 0.5} width={r * 1.6} height={r} fill="url(#pGly)" />
          <Mug t={t} r={r * 0.75} feel={feel} look={look} seed={seed} />
        </g>
      )}
      {kind === 'sugar' && (
        <g>
          <path
            d={[...Array(6)].map((_, i) => `${i ? 'L' : 'M'}${Math.cos((i * Math.PI) / 3 + Math.PI / 6) * r * 1.6} ${Math.sin((i * Math.PI) / 3 + Math.PI / 6) * r * 1.6}`).join('') + 'Z'}
            fill="url(#pSug)"
            stroke={INK}
            strokeWidth={sw}
            transform={`rotate(${sn(t, 3, seed) * 4})`}
          />
          {[0, 2, 4].map((i) => (
            <circle key={i} cx={Math.cos((i * Math.PI) / 3 - Math.PI / 2) * r * 1.75} cy={Math.sin((i * Math.PI) / 3 - Math.PI / 2) * r * 1.75} r={r * 0.3} fill="url(#pH)" stroke={INK} strokeWidth={sw * 0.8} />
          ))}
          <ellipse cx={-r * 0.6} cy={-r * 0.7} rx={r * 0.35} ry={r * 0.16} fill="#fff" opacity=".8" transform={`rotate(-30 ${-r * 0.6} ${-r * 0.7})`} />
          <Mug t={t} r={r * 1.05} feel={feel} look={look} seed={seed} y={r * 0.15} />
        </g>
      )}
      {coin > 0 && (
        <g transform={`translate(${r * 1.0} ${r * 0.6}) scale(${coin})`}>
          <HeatCoin t={t} x={0} y={0} r={r * 0.6} />
        </g>
      )}
      {cam > 0 && (
        <g transform={`translate(${-r * 0.1} ${r * 0.95}) scale(${r / 30})`}>
          <rect x={-16} y={-10} width={32} height={20} rx={4} fill="#3a3f55" stroke={INK} strokeWidth={2} />
          <circle r={6.5} fill="#8fd6ff" stroke={INK} strokeWidth={2} />
          <rect x={6} y={-15} width={8} height={5} rx={1.5} fill="#3a3f55" />
          {cam > 1 && <Glow x={0} y={0} r={60} c="#ffffff" o={1} />}
        </g>
      )}
      {hat && (
        <g transform={`translate(0 ${-r * 1.0}) scale(${r / 30})`} stroke={INK} strokeWidth={2}>
          <ellipse rx={26} ry={6} fill="#ffd84a" />
          <path d="M-14 -2Q-13 -22 0 -22Q13 -22 14 -2Z" fill="#ffe680" />
          <path d="M-13 -7H13" stroke="#e0405a" strokeWidth={4} />
        </g>
      )}
    </g>
  );
};
/** a coin of heat */
export const HeatCoin: React.FC<{t: number; x: number; y: number; r: number; o?: number; a?: number}> = ({t, x, y, r, o = 1, a = 0}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={cl(o)}>
      <Glow x={0} y={0} r={r * 2.4} c="#ffb347" o={0.55 + 0.15 * sn(t, 0.7)} />
      <ellipse cy={r * 0.12} rx={r} ry={r} fill="#b84a0c" />
      <circle r={r} fill="url(#pCoin)" stroke="#8a3008" strokeWidth={r * 0.1} />
      <path d={`M0 ${-r * 0.55}C${r * 0.35} ${-r * 0.15} ${r * 0.42} ${r * 0.15} ${r * 0.22} ${r * 0.45}Q0 ${r * 0.6} ${-r * 0.22} ${r * 0.45}C${-r * 0.42} ${r * 0.15} ${-r * 0.12} ${-r * 0.05} 0 ${-r * 0.55}Z`} fill="#fff3b0" />
      <path d={`M${-r * 0.55} ${-r * 0.45}A${r * 0.75} ${r * 0.75} 0 0 1 ${r * 0.1} ${-r * 0.75}`} stroke="#fff" strokeWidth={r * 0.12} fill="none" strokeLinecap="round" opacity=".8" />
    </g>
  );
/** a grain of salt with a face: a small white cube */
export const Grain: React.FC<{t: number; x: number; y: number; s: number; a?: number; feel?: Feel; salute?: number; sweat?: number; bow?: number; seed?: number}> = ({t, x, y, s, a = 0, feel, salute = 0, sweat = 0, bow = 0, seed = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + bow * 30}) scale(${s / 40})`} strokeLinejoin="round">
    <path d="M-20 -14L-6 -24L22 -20L22 14L6 24L-20 18Z" fill="#dde9f4" stroke={INK} strokeWidth={2.4} />
    <path d="M-20 -14L-6 -24L22 -20L8 -10Z" fill="#ffffff" stroke={INK} strokeWidth={1.6} />
    <path d="M8 -10L22 -20V14L6 24Z" fill="#b8cadb" stroke={INK} strokeWidth={1.6} />
    <path d="M-15 -10L4 -6" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    {feel && (
      <g transform="translate(-6 6)">
        <Mug t={t} r={13} feel={feel} seed={seed} />
      </g>
    )}
    {salute > 0 && (
      <g>
        <path d={`M-20 6Q-34 ${-2 - salute * 8} ${-30 + salute * 14} ${-12 - salute * 14}`} stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />
        <circle cx={-30 + salute * 14} cy={-12 - salute * 14} r={4.5} fill="#ffffff" stroke={INK} strokeWidth={2} />
      </g>
    )}
    {sweat > 0 && [0, 1].map((i) => {
      const p = (t * 0.9 + i * 0.5 + seed) % 1;
      return <path key={i} opacity={sweat * (1 - p)} transform={`translate(${24 + i * 6} ${-22 + p * 26}) scale(5)`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#bfe6ff" />;
    })}
  </g>
);
/** an ice cube with a face */
export const Cube: React.FC<{t: number; x: number; y: number; s: number; feel?: Feel; melt?: number; a?: number; seed?: number; look?: number; glasses?: number}> = ({t, x, y, s, feel = 'calm', melt = 0, a = 0, seed = 0, look = 0, glasses = 0}) => {
  const k = 1 - melt * 0.35;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 100})`} strokeLinejoin="round">
      <ellipse cy={4} rx={70 + melt * 50} ry={12 + melt * 6} fill="#9fd4f0" opacity={0.35 + melt * 0.4} />
      <g transform={`scale(${1 + melt * 0.12} ${k})`}>
        <path d="M-50 -100L10 -124L60 -100V-8L0 6L-50 -10Z" fill="url(#pIce)" stroke="#3a78a8" strokeWidth={4} />
        <path d="M-50 -100L10 -124L60 -100L0 -78Z" fill="#ffffff" opacity=".85" stroke="#3a78a8" strokeWidth={3} />
        <path d="M0 -78V6" stroke="#3a78a8" strokeWidth={3} opacity=".6" />
        <path d="M-38 -84L-34 -30" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity=".8" />
        <g transform="translate(-14 -42)">
          <Mug t={t} r={30} feel={glasses > 0.5 ? 'cool' : feel} seed={seed} look={look} ink="#22446a" />
        </g>
      </g>
      {melt > 0 && [0, 1, 2].map((i) => {
        const p = (t * 0.8 + i * 0.33 + seed) % 1;
        return <path key={i} transform={`translate(${-40 + i * 45} ${-20 * k + p * 30}) scale(${6 + melt * 4})`} opacity={1 - p} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#cdefff" stroke="#3a78a8" strokeWidth={0.15} />;
      })}
    </g>
  );
};

/* ---------- things ---------- */
/** a sack of salt, standing; x, y = middle of its bottom; s = height */
export const Sack: React.FC<{t: number; x: number; y: number; s: number; a?: number; open?: number}> = ({t, x, y, s, a = 0, open = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 200})`} strokeLinejoin="round">
    <ellipse cy={4} rx={86} ry={12} fill="#3a2a40" opacity=".25" />
    <path d="M-80 0Q-96 -90 -66 -160Q-40 -186 0 -182Q40 -186 66 -160Q96 -90 80 0Q0 12 -80 0Z" fill="url(#pSack)" stroke={WARM} strokeWidth={5} />
    <path d="M-60 -150Q0 -132 60 -150" stroke={WARM} strokeWidth={4} fill="none" opacity=".5" />
    {[...Array(6)].map((_, i) => (
      <path key={i} d={`M${-70 + i * 28} -130V-14`} stroke="#b0905a" strokeWidth={2} opacity=".4" />
    ))}
    <rect x={-52} y={-108} width={104} height={58} rx={10} fill="#fffaf0" stroke={WARM} strokeWidth={4} />
    <text x={0} y={-66} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#2f7fc0">
      SALT
    </text>
    <ellipse cy={-168} rx={58 + open * 10} ry={16} fill="#fff" stroke={WARM} strokeWidth={4} />
    {[...Array(9)].map((_, i) => (
      <rect key={i} x={-44 + rnd(i) * 88} y={-180 + rnd(i * 3) * 14 - open * 8} width={9} height={9} fill="#fff" stroke="#9ab" strokeWidth={1} transform={`rotate(${rnd(i * 5) * 90} ${-40 + rnd(i) * 80} -172)`} />
    ))}
  </g>
);
/** salt flying: a stream of glittering grains from a to b along an arc, p = how far the cloud has gone (0..1.4) */
export const SaltArc: React.FC<{t: number; a: P; b: P; p: number; n?: number; up?: number; r?: number; seed?: number}> = ({t, a, b, p, n = 70, up = 300, r = 7, seed = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = p - rnd(i + seed) * 0.45;
      if (q <= 0 || q >= 1) return null;
      const spread = (rnd(i * 3 + seed) - 0.5) * 220 * q,
        X = mix(a[0], b[0], q) + spread,
        Y = mix(a[1], b[1], q) - Math.sin(q * Math.PI) * up + (rnd(i * 7 + seed) - 0.5) * 90 * q;
      const big = rnd(i * 11 + seed) > 0.9;
      return big ? (
        <Spark key={i} x={X} y={Y} r={r * 2.2 * (0.6 + 0.4 * Math.abs(sn(t, 0.4, rnd(i))))} c="#ffffff" />
      ) : (
        <rect key={i} x={X - r / 2} y={Y - r / 2} width={r} height={r} fill="#ffffff" stroke="#8fb6d6" strokeWidth={1.2} transform={`rotate(${t * 200 * (rnd(i * 5) - 0.5) + i * 30} ${X} ${Y})`} />
      );
    })}
  </g>
);
/** the big kitchen freezer, with a face on its door. life: 1 humming .. 0 dead; open: door angle 0..1 */
export const Freezer: React.FC<{t: number; x: number; y: number; s: number; life: number; cough?: number; open?: number; feel?: Feel}> = ({t, x, y, s, life, cough = 0, open = 0, feel}) => {
  const shake = cough * Math.sin(t * 55) * 6;
  return (
    <g transform={`translate(${x + shake} ${y}) scale(${s / 600})`} strokeLinejoin="round">
      <ellipse cy={6} rx={240} ry={22} fill="#3a4a70" opacity=".25" />
      <rect x={-200} y={-600} width={400} height={600} rx={30} fill="url(#pSteel)" stroke={INK} strokeWidth={7} />
      <rect x={-200} y={-600} width={400} height={70} rx={30} fill="#e8eff4" stroke={INK} strokeWidth={6} />
      <rect x={-150} y={-580} width={90} height={30} rx={8} fill={life > 0.5 ? '#7df0b0' : '#4a5566'} stroke={INK} strokeWidth={4} />
      <Txt x={-105} y={-557} s={22} c={INK}>
        {life > 0.5 ? '−18' : '--'}
      </Txt>
      {/* the door, swinging open to the right */}
      <g transform={`translate(196 0) scale(${1 - open * 0.85} 1) translate(-196 0)`}>
        <rect x={-188} y={-520} width={384} height={510} rx={22} fill="url(#pSteel)" stroke={INK} strokeWidth={6} />
        <rect x={140} y={-460} width={22} height={200} rx={11} fill="url(#pSteelV)" stroke={INK} strokeWidth={5} />
        <path d="M-150 -490L-100 -70" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity=".5" />
        {open < 0.5 && (
          <g transform="translate(-10 -300)">
            <Mug t={t} r={110} feel={feel ?? (life > 0.6 ? 'calm' : life > 0.2 ? 'strain' : 'dead')} seed={2} />
          </g>
        )}
      </g>
      {open > 0.05 && (
        <g opacity={cl(open * 2)}>
          <rect x={-180} y={-510} width={330} height={490} rx={16} fill="#dfeaf2" stroke={INK} strokeWidth={5} />
          {[-380, -220].map((sy) => (
            <rect key={sy} x={-180} y={sy} width={330} height={10} fill="#9fb2c0" />
          ))}
        </g>
      )}
      {life > 0.05 && [0, 1, 2].map((i) => {
        const p = (t * 1.2 + i / 3) % 1;
        return <path key={i} d={`M${220 + p * 40} ${-420 + i * 50}q12 -10 0 -20`} stroke="#8fb6d6" strokeWidth={5} fill="none" opacity={life * (1 - p)} strokeLinecap="round" />;
      })}
      {cough > 0 && [0, 1, 2, 3].map((i) => {
        const p = (t * 1.1 + i / 4) % 1;
        return <circle key={i} cx={150 + p * 90} cy={-620 - p * 160} r={30 + p * 50} fill="#c8ccd8" opacity={cough * (1 - p) * 0.8} />;
      })}
    </g>
  );
};
/** a wall clock; h = hours shown (e.g. 4 = four o'clock, 4.5 = half past) */
export const Clock: React.FC<{x: number; y: number; r: number; h: number; spin?: number}> = ({x, y, r, h, spin = 0}) => (
  <g transform={`translate(${x} ${y})`} strokeLinecap="round">
    <circle r={r * 1.12} fill="url(#pCopper)" stroke={WARM} strokeWidth={r * 0.05} />
    <circle r={r} fill="#fffaf0" stroke={WARM} strokeWidth={r * 0.03} />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-r * 0.03} y={-r * 0.92} width={r * 0.06} height={r * (i % 3 ? 0.1 : 0.18)} fill={INK} transform={`rotate(${i * 30})`} />
    ))}
    <path d={`M0 0L0 ${-r * 0.5}`} stroke={INK} strokeWidth={r * 0.09} transform={`rotate(${(h % 12) * 30})`} />
    <path d={`M0 0L0 ${-r * 0.78}`} stroke={INK} strokeWidth={r * 0.06} transform={`rotate(${(h % 1) * 360})`} />
    {spin > 0 && <circle r={r * 0.8} fill="none" stroke="#ffb347" strokeWidth={r * 0.06} strokeDasharray={`${r * 0.5} ${r * 0.3}`} opacity={spin} transform={`rotate(${h * 360})`} />}
    <circle r={r * 0.07} fill="#e0405a" />
    <ellipse cx={-r * 0.45} cy={-r * 0.5} rx={r * 0.25} ry={r * 0.1} fill="#fff" opacity=".7" transform={`rotate(-40 ${-r * 0.45} ${-r * 0.5})`} />
  </g>
);
/** a silver spoon standing on its handle, with a face in its bowl */
export const Spoon: React.FC<{t: number; x: number; y: number; s: number; feel?: Feel; a?: number; seed?: number; look?: number}> = ({t, x, y, s, feel = 'happy', a = 0, seed = 0, look = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 100})`} strokeLinejoin="round">
    <ellipse cy={2} rx={18} ry={4} fill="#3a4a70" opacity=".25" />
    <path d="M-4 0L-6 -60Q0 -64 6 -60L4 0Z" fill="url(#pSteel)" stroke={INK} strokeWidth={2} />
    <ellipse cy={-80} rx={17} ry={23} fill="url(#pSteel)" stroke={INK} strokeWidth={2.4} />
    <ellipse cx={-6} cy={-90} rx={4} ry={8} fill="#fff" opacity=".8" />
    <g transform="translate(0 -78)">
      <Mug t={t} r={12} feel={feel} seed={seed} look={look} />
    </g>
  </g>
);
/** a string of party bulbs between two points; on = how many are still lit, from the left (0..1) */
export const Bulbs: React.FC<{t: number; a: P; b: P; n?: number; sag?: number; on: number}> = ({t, a, b, n = 14, sag = 70, on}) => {
  const pt = (q: number): P => [mix(a[0], b[0], q), mix(a[1], b[1], q) + Math.sin(q * Math.PI) * sag];
  return (
    <g>
      <path d={`M${a}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag * 2} ${b}`} stroke="#4a3a30" strokeWidth={3} fill="none" />
      {[...Array(n)].map((_, i) => {
        const q = (i + 0.5) / n,
          [x, y] = pt(q),
          lit = q > 1 - on;
        return (
          <g key={i}>
            {lit && <Glow x={x} y={y + 20} r={70} c="#ffe08a" o={0.9 + 0.1 * sn(t, 0.5, i * 0.3)} />}
            <rect x={x - 7} y={y - 2} width={14} height={12} fill="#5a4a40" />
            <ellipse cx={x} cy={y + 22} rx={13} ry={17} fill={lit ? ['#fff3b0', '#ffd0de', '#d6f0a0'][i % 3] : '#c8ccd4'} stroke="#5a4a40" strokeWidth={2} />
          </g>
        );
      })}
    </g>
  );
};
/** a cake stand of silver, empty or full */
export const Stand: React.FC<{t: number; x: number; y: number; s: number; full?: number}> = ({t, x, y, s, full = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 100})`} strokeLinejoin="round">
    <path d="M-30 0H30L14 -10V-60H-14V-10Z" fill="url(#pSteel)" stroke={INK} strokeWidth={2.4} />
    <ellipse cy={-62} rx={70} ry={12} fill="url(#pSteelV)" stroke={INK} strokeWidth={2.4} />
    <ellipse cy={-64} rx={56} ry={7} fill="#e9f0f5" />
    {full > 0 && [-30, 0, 30].map((dx, i) => <Kulfi key={i} t={t} x={dx} y={-62} h={60 * full} fl={(['pista', 'saffron', 'rose'] as Flavour[])[i]} a={(i - 1) * 12} />)}
  </g>
);
/** an electric plug on the floor with its cord, blushing */
export const Plug: React.FC<{t: number; x: number; y: number; s: number; blush?: number; a?: number}> = ({t, x, y, s, blush = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 100})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-40 0Q-160 20 -220 -10T-380 10" stroke={INK} strokeWidth={12} fill="none" />
    <path d="M-40 0Q-160 20 -220 -10T-380 10" stroke="#f2f2f2" strokeWidth={7} fill="none" />
    <rect x={-44} y={-34} width={74} height={52} rx={14} fill="#fafafa" stroke={INK} strokeWidth={4} />
    {[-14, 6].map((py) => (
      <rect key={py} x={28} y={py - 8} width={30} height={8} rx={3} fill="url(#pSteelV)" stroke={INK} strokeWidth={2.4} transform={`rotate(${sn(t, 2) * 3} 30 ${py})`} />
    ))}
    <g transform="translate(-8 -8)">
      <Mug t={t} r={20} feel={blush > 0.5 ? 'sad' : 'calm'} look={-0.5} seed={3} />
    </g>
    {blush > 0 && [-1, 1].map((d) => <ellipse key={d} cx={-8 + d * 14} cy={0} rx={7} ry={4} fill="#ff4a6a" opacity={blush * 0.7} />)}
  </g>
);
/** a small electric motor, puzzled */
export const Motor: React.FC<{t: number; x: number; y: number; s: number}> = ({t, x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 100})`} strokeLinejoin="round">
    <rect x={-50} y={-60} width={90} height={60} rx={14} fill="url(#pBlue)" stroke={INK} strokeWidth={4} />
    {[-30, -10, 10].map((dx) => <rect key={dx} x={dx - 3} y={-58} width={6} height={56} fill="#123a6a" opacity=".5" />)}
    <rect x={40} y={-36} width={30} height={12} rx={4} fill="url(#pSteelV)" stroke={INK} strokeWidth={3} />
    <rect x={-56} y={-4} width={100} height={10} rx={4} fill="#5a6a7a" stroke={INK} strokeWidth={3} />
    <g transform="translate(-6 -30)">
      <Mug t={t} r={20} feel="sour" seed={4} ink="#ffffff" />
    </g>
  </g>
);

/* ---------- machines of the road ---------- */
/** a salt truck, driving to the right; x, y = between its wheels on the road; spin = how far its spinner has turned */
export const Truck: React.FC<{t: number; x: number; y: number; s: number; spin: number}> = ({t, x, y, s, spin}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 100})`} strokeLinejoin="round">
    <ellipse cy={4} rx={150} ry={12} fill="#3a4a70" opacity=".3" />
    <path d="M-130 -30V-100H40V-30Z" fill="url(#pOrange)" stroke={INK} strokeWidth={4} />
    <path d="M-124 -96H34L20 -120H-110Z" fill="#fff" stroke={INK} strokeWidth={3} />
    {[...Array(8)].map((_, i) => <rect key={i} x={-116 + i * 18} y={-124 + rnd(i) * 6} width={10} height={10} fill="#fff" stroke="#9ab" strokeWidth={1} />)}
    <path d="M40 -30V-110H90Q110 -110 118 -80L130 -50V-30Z" fill="url(#pOrange)" stroke={INK} strokeWidth={4} />
    <path d="M52 -100H86Q100 -100 106 -80L112 -62H52Z" fill="#cfefff" stroke={INK} strokeWidth={3} />
    <rect x={-140} y={-38} width={276} height={14} rx={6} fill="#4a4f60" stroke={INK} strokeWidth={3} />
    <path d="M-130 -60H40" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" />
    <g transform={`translate(-146 -26) rotate(${spin * 360})`}>
      <ellipse rx={18} ry={6} fill="#c0c8d0" stroke={INK} strokeWidth={2.4} />
      <path d="M-16 0H16M0 -5V5" stroke={INK} strokeWidth={2.4} />
    </g>
    {[-90, 90].map((wx) => (
      <g key={wx} transform={`translate(${wx} -14) rotate(${spin * 500})`}>
        <circle r={22} fill="#2a2f3a" stroke={INK} strokeWidth={3} />
        <circle r={10} fill="url(#pSteelV)" />
        <path d="M-10 0H10" stroke={INK} strokeWidth={2} />
      </g>
    ))}
    <Glow x={124} y={-46} r={30} c="#fff3b0" o={0.9} />
    <rect x={20} y={-140} width={24} height={14} rx={4} fill="#ffcf3a" stroke={INK} strokeWidth={2.4} />
    <Glow x={32} y={-133} r={24 + 6 * sn(t, 0.25)} c="#ffb347" o={0.7} />
  </g>
);
/** a smart car seen from the side, facing right */
export const Car: React.FC<{t: number; x: number; y: number; s: number; spin: number}> = ({t, x, y, s, spin}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 100})`} strokeLinejoin="round">
    <ellipse cy={4} rx={170} ry={14} fill="#3a4a70" opacity=".3" />
    <path d="M-160 -24Q-166 -70 -120 -78L-70 -86Q-40 -134 20 -134Q70 -134 100 -88L150 -78Q172 -70 168 -24Z" fill="url(#pCar)" stroke={INK} strokeWidth={4} />
    <path d="M-56 -88Q-30 -124 16 -124Q56 -124 82 -88Z" fill="#cfefff" stroke={INK} strokeWidth={3} />
    <path d="M14 -124V-88" stroke={INK} strokeWidth={4} />
    <path d="M-140 -60H150" stroke="#ffb8c6" strokeWidth={5} opacity=".7" />
    <rect x={146} y={-60} width={20} height={26} rx={4} fill="#d0d8e0" stroke={INK} strokeWidth={2.4} />
    {[...Array(4)].map((_, i) => <path key={i} d={`M148 ${-56 + i * 6}H164`} stroke={INK} strokeWidth={1.4} />)}
    <Glow x={160} y={-70} r={30} c="#fff3b0" o={0.8} />
    {[-100, 104].map((wx) => (
      <g key={wx} transform={`translate(${wx} -16) rotate(${spin * 500})`}>
        <circle r={28} fill="#2a2f3a" stroke={INK} strokeWidth={3} />
        <circle r={15} fill="url(#pSteelV)" />
        {[0, 60, 120].map((g) => <path key={g} d="M-14 0H14" stroke={INK} strokeWidth={2} transform={`rotate(${g})`} />)}
      </g>
    ))}
  </g>
);
/** the car's radiator, with a scarf and a face; cosy 0..1 */
export const Radiator: React.FC<{t: number; x: number; y: number; s: number; cosy: number; feel?: Feel}> = ({t, x, y, s, cosy, feel}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 100})`} strokeLinejoin="round">
    <rect x={-70} y={-60} width={140} height={120} rx={12} fill="url(#pSteelV)" stroke={INK} strokeWidth={4} />
    {[...Array(9)].map((_, i) => <rect key={i} x={-60 + i * 14} y={-52} width={6} height={104} rx={3} fill="#8a9ba7" opacity=".7" />)}
    <g transform="translate(0 -6)">
      <Mug t={t} r={34} feel={feel ?? (cosy > 0.5 ? 'joy' : 'sad')} seed={6} />
    </g>
    <g opacity={cl(cosy * 3)} transform={`translate(0 ${(1 - cl(cosy * 2)) * -60})`}>
      <path d="M-78 40Q0 60 78 40L76 60Q0 80 -76 60Z" fill="#e0405a" stroke={INK} strokeWidth={3} />
      <path d={`M40 56L${50 + sn(t, 1.4) * 6} 110L70 108L60 54Z`} fill="#e0405a" stroke={INK} strokeWidth={3} />
      {[-50, -20, 10, 40].map((sx) => <path key={sx} d={`M${sx} 46V70`} stroke="#ffd0de" strokeWidth={5} />)}
    </g>
  </g>
);
/** a turnstile that counts whoever goes through, by heads */
export const Turnstile: React.FC<{t: number; x: number; y: number; s: number; n: number; turn: number; badge?: number}> = ({t, x, y, s, n, turn, badge = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 100})`} strokeLinejoin="round">
    <ellipse cy={4} rx={70} ry={10} fill="#3a4a70" opacity=".3" />
    <rect x={-22} y={-150} width={44} height={150} rx={10} fill="url(#pCopper)" stroke={WARM} strokeWidth={4} />
    {[0, 120, 240].map((g) => {
      const A = ((g + turn * 120) * Math.PI) / 180;
      return (
        <g key={g} opacity={Math.sin(A) > -0.2 ? 1 : 0.6}>
          <path d={`M0 -100L${Math.cos(A) * 84} ${-100 + Math.sin(A) * 16}`} stroke={INK} strokeWidth={16} strokeLinecap="round" />
          <path d={`M0 -100L${Math.cos(A) * 84} ${-100 + Math.sin(A) * 16}`} stroke="#dfe8ee" strokeWidth={9} strokeLinecap="round" />
        </g>
      );
    })}
    <rect x={-60} y={-230} width={120} height={70} rx={14} fill="#1f2f4d" stroke={WARM} strokeWidth={5} />
    <rect x={-50} y={-222} width={100} height={54} rx={8} fill="#0f1a30" />
    <Txt x={0} y={-178} s={46} c="#7df0b0">
      {String(n).padStart(3, '0')}
    </Txt>
    {badge > 0 && (
      <g transform={`translate(0 -60) scale(${badge})`}>
        <rect x={-80} y={-22} width={160} height={44} rx={22} fill="#ffd84a" stroke={WARM} strokeWidth={4} />
        <Txt x={0} y={9} s={18} c={WARM}>
          COLLIGATIVE
        </Txt>
      </g>
    )}
  </g>
);
/** an open textbook */
export const Book: React.FC<{x: number; y: number; s: number; open: number; children?: any}> = ({x, y, s, open, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 100})`} strokeLinejoin="round">
    <ellipse cy={64} rx={300} ry={24} fill="#3a4a70" opacity=".25" />
    <path d="M-290 -150Q-150 -175 0 -140Q150 -175 290 -150V60Q150 40 0 70Q-150 40 -290 60Z" fill="#2f7fc0" stroke={INK} strokeWidth={5} />
    <g transform={`scale(1 ${0.2 + 0.8 * open})`}>
      <path d="M-276 -140Q-140 -160 0 -126V60Q-140 30 -276 48Z" fill="url(#pPage)" stroke={INK} strokeWidth={3} />
      <path d="M276 -140Q140 -160 0 -126V60Q140 30 276 48Z" fill="url(#pPage)" stroke={INK} strokeWidth={3} />
      {[0, 1].map((i) => (
        <g key={i} opacity=".22">
          <path d={`M-246 ${4 + i * 22}Q-130 ${-10 + i * 22} -30 ${12 + i * 22}`} stroke={INK} strokeWidth={4} fill="none" />
          <path d={`M30 ${12 + i * 22}Q130 ${-10 + i * 22} 246 ${4 + i * 22}`} stroke={INK} strokeWidth={4} fill="none" />
        </g>
      ))}
      {children}
    </g>
  </g>
);
/** a lattice crystal of salt: alternating sodium and chloride; x, y = centre; n = balls per side; apart 0..1 dissolves it */
export const Crystal: React.FC<{t: number; x: number; y: number; r: number; n?: number; apart?: number; seed?: number}> = ({t, x, y, r, n = 3, apart = 0, seed = 0}) => (
  <g>
    {[...Array(n * n)].map((_, i) => {
      const cx = (i % n) - (n - 1) / 2,
        cy = Math.floor(i / n) - (n - 1) / 2,
        na = (i % n) % 2 === Math.floor(i / n) % 2,
        an = rnd(i * 3 + seed) * Math.PI * 2,
        d = apart * (300 + rnd(i + seed) * 400);
      return (
        <Mol
          key={i}
          t={t}
          kind={na ? 'na' : 'cl'}
          x={x + cx * r * 1.9 + Math.cos(an) * d}
          y={y + cy * r * 1.9 + Math.sin(an) * d * 0.6}
          r={r}
          feel={apart > 0.1 ? 'joy' : 'calm'}
          seed={i + seed}
        />
      );
    })}
  </g>
);
/** frost creeping in from the edges of the screen, 0..1 */
export const Frost: React.FC<{t: number; k: number}> = ({t, k}) =>
  k <= 0 ? null : (
    <g opacity={cl(k)}>
      <rect x={-200} y={-200} width={2320} height={1480} fill="url(#pFrost)" />
      {[...Array(26)].map((_, i) => {
        const side = i % 4,
          q = rnd(i * 3),
          X = side === 0 ? q * 1920 : side === 1 ? 1920 : side === 2 ? q * 1920 : 0,
          Y = side === 0 ? 0 : side === 1 ? q * 1080 : side === 2 ? 1080 : q * 1080,
          R = (60 + rnd(i * 7) * 90) * cl(k * 1.4 - rnd(i) * 0.4);
        return (
          <g key={i} transform={`translate(${X} ${Y}) rotate(${rnd(i * 5) * 60})`} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity=".9">
            {[0, 60, 120].map((g) => (
              <g key={g} transform={`rotate(${g})`}>
                <path d={`M${-R} 0H${R}M${R * 0.5} 0l${R * 0.2} ${-R * 0.2}M${R * 0.5} 0l${R * 0.2} ${R * 0.2}M${-R * 0.5} 0l${-R * 0.2} ${-R * 0.2}M${-R * 0.5} 0l${-R * 0.2} ${R * 0.2}`} />
              </g>
            ))}
          </g>
        );
      })}
      <g>{[...Array(10)].map((_, i) => <Spark key={i} x={rnd(i * 9) * 1920} y={rnd(i * 13) * 1080} r={14 * Math.abs(sn(t, 1.2, rnd(i)))} c="#fff" />)}</g>
    </g>
  );
/** petals that drift across the screen */
export const Petals: React.FC<{t: number; n?: number; o?: number; v?: number; seed?: number}> = ({t, n = 24, o = 1, v = 1, seed = 0}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const X = wrap(rnd(i + seed) * 2300 - t * 70 * v * (0.6 + rnd(i * 2)), 2300) - 190,
        Y = wrap(rnd(i * 5 + seed) * 1300 + t * 50 * v * (0.5 + rnd(i * 3)), 1300) - 110 + sn(t, 3, rnd(i)) * 30;
      return (
        <g key={i} transform={`translate(${X} ${Y}) rotate(${t * 60 * (rnd(i * 4) - 0.5) + i * 50}) scale(${0.8 + rnd(i * 6) * 0.8} ${0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i))})`}>
          <path d="M0 -16Q14 -12 12 4Q6 16 0 16Q-6 16 -12 4Q-14 -12 0 -16Z" fill={i % 3 === 0 ? '#ffd0de' : i % 3 === 1 ? '#ff9fbd' : '#ffe08a'} stroke="#c0607a" strokeWidth={1.2} />
        </g>
      );
    })}
  </g>
);
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 6} />
    </g>
  );
/** a soft sunny light shaft */
export const Shafts: React.FC<{t: number; x?: number; o?: number; c?: string}> = ({t, x = 0, o = 1, c = '#fff4c8'}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={o}>
    {[0, 1, 2].map((i) => (
      <polygon key={i} points={`${x + 300 + i * 520 + sn(t, 8, i * 0.3) * 50},-40 ${x + 460 + i * 520 + sn(t, 8, i * 0.3) * 50},-40 ${x + 820 + i * 480},1120 ${x + 420 + i * 480},1120`} fill={c} opacity={0.12 + 0.05 * sn(t, 3.3, i * 0.4)} />
    ))}
  </g>
);

/** a wooden tub seen from the side, heaped with ice; x, y = middle of its bottom; w = width. lids = how many mould lids peep out */
export const Tub: React.FC<{t: number; x: number; y: number; w: number; lids?: number; frost?: number; salt?: number; seed?: number}> = ({t, x, y, w, lids = 0, frost = 0, salt = 0, seed = 0}) => {
  const h = w * 0.62,
    tw = w * 0.5,
    bw = w * 0.42;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cy={4} rx={w * 0.55} ry={w * 0.06} fill="#3a4a70" opacity=".28" />
      {/* the heap of ice */}
      {[...Array(16)].map((_, i) => {
        const q = (i % 8) / 7 - 0.5,
          row = Math.floor(i / 8),
          cx = q * tw * 1.7 + (row ? tw * 0.1 : 0),
          cy = -h - (row ? w * 0.13 : w * 0.04) - (1 - Math.abs(q) * 2) * w * 0.07 * (row + 1),
          s = w * (0.1 + 0.03 * rnd(i + seed));
        return (
          <g key={i} transform={`translate(${cx} ${cy}) rotate(${(rnd(i * 3 + seed) - 0.5) * 50})`}>
            <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.18} fill="url(#pIce)" stroke="#4a88b8" strokeWidth={w * 0.004} />
            <path d={`M${-s * 0.3} ${-s * 0.25}L${-s * 0.25} ${s * 0.2}`} stroke="#fff" strokeWidth={s * 0.1} strokeLinecap="round" opacity=".8" />
          </g>
        );
      })}
      {[...Array(lids)].map((_, i) => {
        const cx = (i - (lids - 1) / 2) * tw * 0.42;
        return (
          <g key={i} transform={`translate(${cx} ${-h - w * 0.11})`}>
            <path d={`M${-w * 0.06} 0Q${-w * 0.055} ${-w * 0.05} 0 ${-w * 0.05}Q${w * 0.055} ${-w * 0.05} ${w * 0.06} 0Z`} fill="url(#pSteel)" stroke={INK} strokeWidth={w * 0.004} />
            <circle cy={-w * 0.056} r={w * 0.008} fill="url(#pSteelV)" stroke={INK} strokeWidth={w * 0.003} />
          </g>
        );
      })}
      {salt > 0 && [...Array(40)].map((_, i) => <rect key={i} x={(rnd(i * 7 + seed) - 0.5) * tw * 1.8} y={-h - w * 0.02 - rnd(i * 3 + seed) * w * 0.2} width={w * 0.008} height={w * 0.008} fill="#fff" stroke="#9ab" strokeWidth={0.6} opacity={salt} />)}
      {/* the staves */}
      <path d={`M${-tw} ${-h}L${-bw} 0H${bw}L${tw} ${-h}Z`} fill="url(#pWood)" stroke={WARM} strokeWidth={w * 0.008} />
      {[...Array(7)].map((_, i) => {
        const q = (i + 1) / 8 - 0.5;
        return <path key={i} d={`M${q * 2 * tw} ${-h}L${q * 2 * bw} 0`} stroke={WARM} strokeWidth={w * 0.004} opacity=".5" />;
      })}
      {[0.22, 0.78].map((q) => {
        const yy = -h * (1 - q),
          hw = mix(tw, bw, q);
        return <rect key={q} x={-hw - w * 0.01} y={yy - w * 0.022} width={hw * 2 + w * 0.02} height={w * 0.044} rx={w * 0.012} fill="url(#pCopper)" stroke={WARM} strokeWidth={w * 0.005} />;
      })}
      <ellipse cy={-h} rx={tw} ry={w * 0.05} fill="none" stroke={WARM} strokeWidth={w * 0.012} />
      <path d={`M${-tw * 0.8} ${-h + w * 0.05}L${-bw * 0.8} ${-w * 0.04}`} stroke="#ffe6c0" strokeWidth={w * 0.02} opacity=".5" strokeLinecap="round" />
      {frost > 0 && (
        <g opacity={frost}>
          <path d={`M${-tw} ${-h}L${-bw} 0H${bw}L${tw} ${-h}Z`} fill="#eaf8ff" opacity=".55" />
          {[...Array(18)].map((_, i) => (
            <Spark key={i} x={(rnd(i * 5 + seed) - 0.5) * tw * 1.8} y={-h * rnd(i * 9 + seed)} r={w * 0.018 * (0.5 + 0.5 * Math.abs(sn(t, 1.4, rnd(i))))} c="#fff" />
          ))}
        </g>
      )}
    </g>
  );
};
/** a magnifying glass; x, y = centre of the lens */
export const Lens: React.FC<{x: number; y: number; r: number; a?: number; children?: any; id: string}> = ({x, y, r, a = 35, children, id}) => (
  <g>
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <rect x={-r * 0.12} y={r * 1.05} width={r * 0.24} height={r * 1.1} rx={r * 0.1} fill="url(#pWood)" stroke={WARM} strokeWidth={r * 0.03} />
    </g>
    <clipPath id={id}>
      <circle cx={x} cy={y} r={r} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle cx={x} cy={y} r={r} fill="none" stroke="url(#pCopper)" strokeWidth={r * 0.12} />
    <circle cx={x} cy={y} r={r * 1.06} fill="none" stroke={WARM} strokeWidth={r * 0.02} />
    <path d={`M${x - r * 0.6} ${y - r * 0.45}A${r * 0.75} ${r * 0.75} 0 0 1 ${x - r * 0.1} ${y - r * 0.74}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" opacity=".8" />
  </g>
);
/** a matchstick with a face; lit 0..1, fizzle 0..1 */
export const Match: React.FC<{t: number; x: number; y: number; s: number; lit: number; fizzle: number; a?: number}> = ({t, x, y, s, lit, fizzle, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 100})`} strokeLinejoin="round">
    <rect x={-7} y={-100} width={14} height={100} rx={4} fill="url(#pWood)" stroke={WARM} strokeWidth={2.4} />
    <ellipse cy={-106} rx={12} ry={15} fill={fizzle > 0.5 ? '#5a3a30' : '#e0405a'} stroke={WARM} strokeWidth={2.4} />
    {lit > 0 && fizzle < 1 && (
      <g transform={`translate(0 -118) scale(${lit * (1 - fizzle)})`}>
        <Glow x={0} y={-10} r={40} c="#ffb347" o={0.8} />
        <path d={`M0 -40Q${12 + sn(t, 0.2) * 4} -14 8 0Q0 8 -8 0Q-12 -14 0 -40Z`} fill="#ffcf3a" stroke="#e0560c" strokeWidth={2} />
      </g>
    )}
    {fizzle > 0 && [0, 1, 2].map((i) => {
      const p = cl(fizzle * 1.5 - i * 0.2);
      return <circle key={i} cx={sn(t, 1, i * 0.3) * 8} cy={-130 - p * 70 - i * 18} r={8 + p * 14} fill="#c8ccd8" opacity={(1 - p) * 0.8} />;
    })}
    <g transform="translate(0 -60)">
      <Mug t={t} r={11} feel={fizzle > 0.5 ? 'sad' : 'happy'} seed={7} />
    </g>
  </g>
);
/** a big sugar cube with a face */
export const SugarCube: React.FC<{t: number; x: number; y: number; s: number; feel?: Feel; o?: number; a?: number}> = ({t, x, y, s, feel = 'happy', o = 1, a = 0}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 100})`} opacity={cl(o)} strokeLinejoin="round">
      <ellipse cy={6} rx={64} ry={10} fill="#3a4a70" opacity=".2" />
      <path d="M-50 -10L-50 -90L10 -110L60 -90V-14L0 6Z" fill="#fffaf0" stroke="#b08a4a" strokeWidth={3} />
      <path d="M-50 -90L10 -110L60 -90L0 -72Z" fill="#ffffff" stroke="#b08a4a" strokeWidth={2.4} />
      <path d="M0 -72V6" stroke="#b08a4a" strokeWidth={2.4} />
      {[...Array(14)].map((_, i) => <circle key={i} cx={-44 + rnd(i * 3) * 100} cy={-80 + rnd(i * 7) * 80} r={2} fill="#e8d8b0" />)}
      <g transform="translate(-22 -40)">
        <Mug t={t} r={26} feel={feel} seed={8} />
      </g>
    </g>
  );
/** a glass jar of sugar */
export const Jar: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 100})`} strokeLinejoin="round">
    <path d="M-36 -100H36V-88Q48 -80 48 -60V-10Q48 0 36 0H-36Q-48 0 -48 -10V-60Q-48 -80 -36 -88Z" fill="#fffaf0" stroke={INK} strokeWidth={3} />
    <path d="M-44 -50H44V-10Q44 -4 36 -4H-36Q-44 -4 -44 -10Z" fill="#ffffff" />
    {[...Array(16)].map((_, i) => <rect key={i} x={-40 + rnd(i * 3) * 76} y={-48 + rnd(i * 5) * 40} width={5} height={5} fill="#f2e6c8" />)}
    <rect x={-40} y={-112} width={80} height={16} rx={5} fill="url(#pCopper)" stroke={WARM} strokeWidth={2.4} />
    <path d="M-34 -82V-20" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity=".8" />
    <rect x={-30} y={-78} width={60} height={22} rx={4} fill="#ffd84a" stroke={WARM} strokeWidth={2} />
    <text x={0} y={-61} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={15} fill={WARM}>
      SUGAR
    </text>
  </g>
);
/** a soft cloud that rains, or a sun */
export const Weather: React.FC<{t: number; x: number; y: number; s: number; sun: number}> = ({t, x, y, s, sun}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 100})`}>
    {sun > 0 && (
      <g opacity={cl(sun)} transform={`scale(${0.6 + 0.4 * cl(sun)})`}>
        <Glow x={0} y={0} r={110} c="#ffe08a" o={0.9} />
        {[...Array(10)].map((_, i) => <rect key={i} x={-5} y={-74} width={10} height={22} rx={5} fill="#ffb347" transform={`rotate(${i * 36 + t * 30})`} />)}
        <circle r={42} fill="#ffd84a" stroke="#e08a1a" strokeWidth={4} />
        <Mug t={t} r={30} feel="joy" seed={9} ink="#8a4a10" />
      </g>
    )}
    {sun < 1 && (
      <g opacity={1 - cl(sun)}>
        {[...Array(8)].map((_, i) => {
          const p = (t * 1.6 + rnd(i)) % 1;
          return <path key={i} d={`M${-50 + i * 14} ${20 + p * 90}l-4 12`} stroke="#7cb6e8" strokeWidth={5} strokeLinecap="round" opacity={1 - p} />;
        })}
        <path d="M-70 20Q-90 -10 -60 -24Q-56 -60 -16 -56Q4 -84 40 -64Q76 -66 76 -30Q96 -10 76 20Z" fill="#c9d6e8" stroke={INK} strokeWidth={4} />
        <g transform="translate(0 -18)">
          <Mug t={t} r={26} feel="sad" seed={10} />
        </g>
      </g>
    )}
  </g>
);
/** the silhouette of a very important hat */
export const Hat: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 100})`}>
    <path d="M-60 0Q-62 -16 -40 -18Q-44 -70 -20 -86Q0 -94 20 -86Q44 -70 40 -18Q62 -16 60 0Q0 10 -60 0Z" fill="#3a3550" opacity=".85" />
    <path d="M-38 -30Q0 -24 38 -30" stroke="#e0b040" strokeWidth={6} fill="none" opacity=".9" />
  </g>
);
/** a jug that pours a purple liquid */
export const Jug: React.FC<{t: number; x: number; y: number; s: number; tip: number}> = ({t, x, y, s, tip}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 100})`} strokeLinejoin="round">
    {tip > 0.5 && (
      <path d={`M-58 -40Q-70 0 -66 ${60 + 40 * cl(tip * 2 - 1)}`} stroke="#9a6af0" strokeWidth={10 + sn(t, 0.2) * 2} fill="none" strokeLinecap="round" opacity=".9" />
    )}
    <g transform={`rotate(${-tip * 70})`}>
      <path d="M-40 -100H40L46 -10Q46 0 36 0H-36Q-46 0 -46 -10Z" fill="url(#pGlass)" stroke={INK} strokeWidth={3} />
      <path d="M-44 -46H44L46 -10Q46 -4 36 -4H-36Q-46 -4 -44 -10Z" fill="#b48aff" opacity=".85" />
      <path d="M-40 -100L-58 -110L-48 -92" fill="url(#pGlass)" stroke={INK} strokeWidth={3} />
      <path d="M40 -84Q76 -80 72 -50Q68 -28 44 -30" stroke={INK} strokeWidth={8} fill="none" />
      <rect x={-30} y={-80} width={60} height={20} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <text x={0} y={-65} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={13} fill="#6a3ac0">
        GLYCOL
      </text>
    </g>
  </g>
);

export {hOf, eo, eio};
