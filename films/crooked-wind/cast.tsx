// The cast, props and sets of this film. People and places are painted (pictures.json); the wind, the turban, the animals, the map and the globe are drawn here so they can act.
import React from 'react';
import {Eye, Glow, Laugh, Pic, Place, Txt as KTxt, back, blink, cl, ei, eio, eo, hOf, kf, mix, mixc, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';
import {COAST, WORLD} from './geo';

export const INK = '#1d2b4a',
  ROSE = '#d81b60',
  GOLDY = '#f2b632',
  CARD = '#fffaf0';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** in at a, out at b */
export const show = (t: number, a: number, b: number, d = 0.35) => popIn(t, a, d) * (1 - pr(t, b - 0.22, b, ei));
const D = 180 / Math.PI;
/** lettering without the outline of the drawing it sits in */
export const Txt: typeof KTxt = (p) => (
  <g stroke="none">
    <KTxt {...p} />
  </g>
);

const rg = (id: string, a: string, b: string, c: string) => (
  <radialGradient key={id} id={id} cx=".36" cy=".26" r=".9">
    <stop offset="0" stopColor={a} />
    <stop offset=".5" stopColor={b} />
    <stop offset="1" stopColor={c} />
  </radialGradient>
);
const lg = (id: string, a: string, b: string, c: string, flat = false) => (
  <linearGradient key={id} id={id} x1="0" x2={flat ? '1' : '0'} y1="0" y2={flat ? '0' : '1'}>
    <stop offset="0" stopColor={a} />
    <stop offset=".5" stopColor={b} />
    <stop offset="1" stopColor={c} />
  </linearGradient>
);
/** colours that many scenes reuse; one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {rg('wBlue', '#ffffff', '#c3e8fc', '#79bdec')}
    {rg('wCoral', '#fff4ec', '#ffc3ab', '#f58a72')}
    {rg('gCap', '#5673b8', '#26407c', '#16264f')}
    {rg('gStraw', '#fff3c0', '#f4cf78', '#d49a3a')}
    {rg('gRose', '#ff86ae', '#e02f70', '#a91250')}
    {rg('gGlove', '#ffffff', '#f7fbff', '#cfdceb')}
    {rg('gPuff', '#ffffff', '#dff3ff', '#9ccdf0')}
    {rg('gPuffH', '#fff8e0', '#ffd98a', '#f0a43c')}
    {rg('gPuffL', '#fff0f6', '#ffbcd6', '#ee7aa8')}
    {rg('gGir', '#ffe7a8', '#f5c25c', '#dc9634')}
    {rg('gYak', '#a87c5c', '#73503a', '#4c3325')}
    {rg('gSea', '#d8fbff', '#74d0ea', '#2f93cc')}
    {rg('gGold', '#fff3b8', '#ffcf4a', '#d9911a')}
    {rg('gLeaf', '#d6f09a', '#8ccc5a', '#4d9440')}
    {rg('gHorse', '#ffffff', '#fdf3e2', '#e4cfae')}
    {rg('gFlesh', '#ffc0ac', '#f0826c', '#cc4a40')}
    {lg('lCream', '#fffdf4', '#fdf0d6', '#ecd3a4')}
    {lg('lGold', '#fff0b0', '#f0bd45', '#b9801f')}
    {lg('lWood', '#eabf86', '#cf9654', '#a36a30')}
    {lg('lSea', '#8fe0ee', '#6fd0e6', '#58bfe0')}
  </defs>
);

/* ---------------------------------------------------------------- people */
type Pose = 'kavsend' | 'kavshock' | 'kavpoint' | 'kavrun' | 'kavhips' | 'groomreach' | 'groomproud' | 'bride';
type Looks = {eyes: [number, number, number][]; mouth?: [number, number, number]; nose?: string; blush: [number, number][]; turn: number; hat?: [number, number, number, number]};
/* every number is in the picture's own pixels, read off the head grid. eyes = x, y, width; turn = the way the head is turned */
const LOOKS: Record<Pose, Looks> = {
  kavsend: {eyes: [[440, 112, 11]], mouth: [451, 155, 26], blush: [[418, 146]], turn: 1},
  kavshock: {eyes: [[305, 152, 15], [364, 152, 15]], mouth: [334, 208, 40], nose: 'M338 168q9 14 -5 17', blush: [[292, 188], [376, 188]], turn: 0},
  kavpoint: {eyes: [[264, 204, 14.5], [312, 204, 11.5]], mouth: [294, 249, 34], nose: 'M298 212q12 13 -2 17', blush: [[248, 236], [317, 234]], turn: 1},
  kavrun: {eyes: [[344, 132, 11]], mouth: [334, 173, 26], blush: [[366, 164]], turn: -1},
  kavhips: {eyes: [[203, 126, 14.5], [250, 126, 11.5]], mouth: [232, 171, 34], nose: 'M236 134q12 13 -2 17', blush: [[186, 158], [255, 156]], turn: 1},
  groomreach: {eyes: [[452, 106, 11], [496, 106, 14.5]], mouth: [463, 172, 26], nose: 'M463 114q-12 14 2 18', blush: [[504, 132]], turn: -1},
  groomproud: {eyes: [[276, 116, 15], [332, 116, 15]], mouth: [304, 176, 34], nose: 'M308 128q9 14 -5 17', blush: [[262, 146], [346, 146]], turn: 0},
  bride: {eyes: [[414, 146, 14], [458, 142, 11.5]], nose: 'M446 152q12 11 0 15', blush: [[404, 176]], turn: 1},
};
const HAT: Partial<Record<Pose, [number, number, number, number]>> = {groomproud: [303, 70, 0, 0.86], groomreach: [507, 72, 9, 0.9]};
const RULER = 1267; // the height, in pixels, of the picture that `gh` measures
const dim = (id: string): P => [1 / sc(id, 1), hOf(id, 1) / sc(id, 1)];
/** x, y = between the feet; gh = how tall a standing person is. All poses share one scale. */
export const Who: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; a?: number; sq?: number; hat?: number; shade?: number; seed?: number}> = ({t, id, x, y, gh, mood = 'calm', lx, ly = 0, flip, a = 0, sq = 1, hat, shade = 0.22, seed = id.length * 0.37}) => {
  const [W, H] = dim(id),
    k = gh / RULER,
    f = LOOKS[id],
    look = lx === undefined ? f.turn * 0.7 : flip ? -lx : lx;
  const sh = mood === 'shock',
    ha = mood === 'laugh' || mood === 'happy',
    wo = mood === 'worry',
    sly = mood === 'sly',
    sour = mood === 'sour',
    h = HAT[id];
  const m = f.mouth;
  return (
    <g>
      {shade > 0 && <ellipse cx={x} cy={y - 4} rx={W * k * 0.42} ry={gh * 0.028} fill="#3a4a78" opacity={shade} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) / Math.sqrt(sq)} ${k * sq * (1 + sn(t, 2.8, seed) * 0.004)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {f.blush.map(([bx, by], i) => (
          <ellipse key={i} cx={bx} cy={by} rx={13} ry={8} fill="#ef5a45" opacity={0.3} />
        ))}
        {f.eyes.map(([ex, ey, r], i) => {
          const s = f.eyes.length === 1 ? f.turn : i ? 1 : -1;
          return (
            <Eye
              key={i}
              x={ex}
              y={ey}
              r={r * (sh ? 1.14 : 1)}
              ry={r * (sh ? 1.62 : 1.34)}
              lx={look}
              ly={ly}
              p={sh ? 0.42 : 0.62}
              w="#ffffff"
              skin="#de9a62"
              closed={ha ? 1 : blink(t, seed)}
              happy={ha}
              lid={sly ? 0.32 : 0}
              brow={[sh ? 0.85 : 0.5, wo ? s * 17 : sour ? -s * 18 : sly ? s * 4 : s * 5, 0]}
              bc="#1b1820"
              line="#1c1c33"
            />
          );
        })}
        {f.nose && <path d={f.nose} stroke="#b0633a" strokeWidth={4} fill="none" strokeLinecap="round" />}
        {m &&
          (sh ? (
            <ellipse cx={m[0]} cy={m[1]} rx={m[2] * 0.2} ry={m[2] * 0.27} fill="#6b2230" />
          ) : mood === 'laugh' ? (
            <Laugh x={m[0]} y={m[1] - 6} w={m[2] * 1.15} h={m[2] * (h ? 0.42 : 0.62)} />
          ) : (
            <path
              d={wo ? `M${m[0] - m[2] / 2} ${m[1] + 2}q${m[2] / 4} -8 ${m[2] / 2} 0t${m[2] / 2} 0` : `M${m[0] - m[2] / 2} ${m[1] + (sour ? 4 : -2)}Q${m[0] + (sly ? f.turn * 6 : 0)} ${m[1] + (sour ? -7 : ha || mood === 'happy2' ? 14 : 8)} ${m[0] + m[2] / 2} ${m[1] + (sour ? 4 : sly ? -7 : -2)}`}
              stroke="#7c2f33"
              strokeWidth={5}
              fill="none"
              strokeLinecap="round"
            />
          ))}
        {hat && h ? <Turban t={t} x={h[0]} y={h[1]} a={h[2]} s={h[3]} n={hat} tail={78} /> : null}
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands: puts things exactly in a hand */
export const hand = (id: Pose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const [W, H] = dim(id),
    k = gh / RULER;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};

/* ---------------------------------------------------------------- the turban: one drawing, 200 wide, y = 0 is the brow */
/** a cloth ribbon from 0,0 at angle `dir`, that waves */
const cloth = (t: number, len: number, w0: number, w1: number, dir: number, amp: number, per: number, seed = 0, sag = 0) => {
  const n = 12,
    r = dir / D,
    L: string[] = [],
    R: string[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n,
      off = amp * u * Math.sin((t / per - u * 0.9 + seed) * Math.PI * 2),
      cx = Math.cos(r) * len * u - Math.sin(r) * off,
      cy = Math.sin(r) * len * u + Math.cos(r) * off + sag * u * u,
      w = mix(w0, w1, u) / 2;
    L.push(`${(cx - Math.sin(r) * w).toFixed(1)} ${(cy + Math.cos(r) * w).toFixed(1)}`);
    R.unshift(`${(cx + Math.sin(r) * w).toFixed(1)} ${(cy - Math.cos(r) * w).toFixed(1)}`);
  }
  return 'M' + L.join('L') + 'L' + R.join('L') + 'Z';
};
export const Turban: React.FC<{t: number; x: number; y: number; s?: number; a?: number; n: number; tail?: number; fly?: number; flip?: boolean}> = ({t, x, y, s = 1, a = 0, n, tail = 80, fly = 0, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke="#7d0f3c" strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    <g transform="translate(84 -34)">
      <path d={cloth(t, 215, 34, 58, tail, 10 + 26 * fly, fly ? 0.7 : 2.6, n * 0.3)} fill="#e02f70" />
      <path d={cloth(t, 215, 6, 10, tail, 10 + 26 * fly, fly ? 0.7 : 2.6, n * 0.3)} fill="#ffcf4a" stroke="none" />
    </g>
    <path d="M14 -128Q-6 -176 30 -186Q74 -188 72 -150Q66 -128 44 -122Z" fill="#f04f88" />
    <path d="M30 -130Q24 -158 38 -178M46 -128Q50 -156 58 -172" stroke="#ffcf4a" strokeWidth={4} fill="none" />
    <path d="M-99 2Q-122 -62 -74 -106Q-22 -146 46 -126Q112 -102 106 -34Q104 -8 98 6Q48 -22 0 -24Q-52 -22 -99 2Z" fill="url(#gRose)" />
    <path d="M-104 -18Q-40 -66 98 -76M-98 -52Q-30 -98 80 -106M-84 -92Q-30 -124 40 -127" stroke="#a91250" strokeWidth={4} fill="none" />
    <path d="M-80 -8Q-10 -54 104 -50M-105 -36Q-60 -78 92 -92" stroke="#ff9dbf" strokeWidth={4} fill="none" opacity=".8" />
    <path d="M-99 2Q-50 -22 0 -24Q48 -22 98 6" stroke="#ffcf4a" strokeWidth={9} fill="none" />
    <g transform="translate(-10 -66)">
      <path d="M0 -22Q-16 -58 4 -84Q22 -56 0 -22Z" fill={CARD} strokeWidth={3} />
      <circle r={17} fill="url(#gGold)" stroke="#8a5a12" strokeWidth={3.5} />
      <circle r={7} fill="#2fae8c" stroke="none" />
    </g>
    <g transform={`translate(-106 -26) rotate(${(flip ? -1 : 1) * (8 + sn(t, 2.1, n * 0.2) * 9 + fly * 24)})`}>
      <path d="M0 0L-6 28" stroke="#6b4a2a" strokeWidth={3} fill="none" />
      <path d="M-32 38L-6 22L20 38V88H-32Z" fill="#f3d9a4" stroke="#6b4a2a" strokeWidth={4} />
      <g transform={flip ? 'translate(-6 0) scale(-1 1) translate(6 0)' : undefined}>
        <Txt x={-6} y={80} s={40} c="#4a2f14">
          {n}
        </Txt>
      </g>
    </g>
  </g>
);

/* ---------------------------------------------------------------- the wind */
export type WMood = 'proud' | 'smile' | 'shock' | 'sour' | 'sore' | 'joy' | 'calm' | 'sly';
const Glove: React.FC<{x: number; y: number; a?: number; s?: number; pink?: boolean; flip?: boolean; fist?: boolean; flat?: boolean}> = ({x, y, a = 0, s = 1, pink, flip, fist, flat}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    {/* fingers point up, thumb to the right */}
    {fist ? (
      <path d="M-26 10Q-34 -26 -8 -30Q24 -34 28 -10Q32 14 14 22H-16Q-24 20 -26 10Z" fill={pink ? 'url(#gRose)' : 'url(#gGlove)'} />
    ) : flat ? (
      <path d="M-20 20L-17 -40Q-15 -64 0 -66Q16 -64 17 -40L19 -8Q34 -30 40 -18Q40 2 20 22Z" fill={pink ? 'url(#gRose)' : 'url(#gGlove)'} />
    ) : (
      <path d="M-22 18Q-40 -14 -42 -36Q-36 -48 -26 -34L-18 -14Q-24 -46 -18 -60Q-8 -68 -3 -54L0 -20Q4 -50 14 -58Q24 -56 20 -40L16 -12Q32 -30 42 -22Q46 -10 30 6Q22 18 16 22Z" fill={pink ? 'url(#gRose)' : 'url(#gGlove)'} />
    )}
    <rect x={-24} y={16} width={48} height={20} rx={10} fill={pink ? '#ff8db4' : '#ffffff'} />
  </g>
);
export type Arms = 'pointR' | 'pushing' | 'tip' | 'pointL' | 'rest' | 'salute' | 'hips' | 'open' | 'fists' | 'point' | 'hold' | 'shrug' | 'wave';
/** where the two gloves go: [x, y, angle] for his right hand (the left of the screen when he faces us) and his left */
const ARMS: Record<Arms, [[number, number, number], [number, number, number]]> = {
  tip: [[-150, -128, 40], [140, 74, 160]],
  rest: [[-140, 74, 200], [140, 74, 160]],
  salute: [[-104, -74, 58], [132, 92, 165]],
  hips: [[-122, 104, 120], [122, 104, -120]],
  open: [[-172, -20, -50], [172, -20, 50]],
  fists: [[-146, 40, 0], [146, 40, 0]],
  point: [[-140, 74, 200], [190, -40, 62]],
  pushing: [[80, 70, 70], [140, 10, 70]],
  pointR: [[-140, 74, 200], [190, -10, 62]],
  pointL: [[-190, -40, -62], [140, 74, 160]],
  hold: [[-78, 116, 20], [78, 116, -20]],
  shrug: [[-162, 22, -74], [162, 22, 74]],
  wave: [[-150, -86, -22], [140, 84, 160]],
};
/**
 * The wind. Facing us, his right glove (screen left) is pink; the southern wind's left glove is (screen right).
 * `head` = the way he flies on a map, in degrees (0 = right, 90 = down): then the gloves sit truly on his right and his left, seen from above.
 */
export const Wind: React.FC<{t: number; x: number; y: number; s?: number; mood?: WMood; arms?: Arms; mixArms?: [Arms, number]; head?: number; tail?: number; len?: number; lx?: number; ly?: number; a?: number; south?: boolean; feet?: number; tip?: number; seed?: number; back?: boolean; stretch?: number; hold?: any; trail?: boolean}> = ({
  t,
  x,
  y,
  s = 1,
  mood = 'proud',
  arms = 'rest',
  mixArms,
  head,
  tail = 62,
  len = 330,
  lx = 0,
  ly = 0,
  a = 0,
  south,
  feet = 0,
  tip = 0,
  seed = 0,
  back: rear,
  stretch = 1,
  hold,
  trail = true,
}) => {
  const fill = south ? 'url(#wCoral)' : 'url(#wBlue)',
    c1 = south ? '#f9a48c' : '#9ed3f5',
    c2 = south ? '#fff1ea' : '#ffffff',
    line = south ? '#a8412f' : '#2a5f9c',
    map = head !== undefined,
    dir = map ? head! + 180 : tail,
    h = (head || 0) / D;
  let G: [number, number, number][];
  if (map) {
    // his right hand is a quarter turn clockwise from the way he goes (on a screen whose y points down)
    const rx = -Math.sin(h),
      ry = Math.cos(h),
      f = 26,
      w = sn(t, 1.1, seed) * 6;
    G = [
      [rx * 150 + Math.cos(h) * f, ry * 150 + Math.sin(h) * f + w, Math.atan2(ry, rx) * D + 90 - 24],
      [-rx * 150 + Math.cos(h) * f, -ry * 150 + Math.sin(h) * f - w, Math.atan2(-ry, -rx) * D + 90 + 24],
    ];
  } else {
    const q = ARMS[arms],
      m = mixArms ? ARMS[mixArms[0]] : q,
      k = mixArms ? mixArms[1] : 0;
    G = [0, 1].map((i) => q[i].map((v, j) => mix(v, m[i][j], k)) as [number, number, number]) as [number, number, number][];
    G = G.map(([gx, gy, ga], i) => [gx, gy + sn(t, 2.3, seed + i * 0.4) * 5, ga]);
  }
  const pinkLeft = map ? !south : rear ? south : !south; // which of the two drawn gloves is pink
  const e = mood === 'shock' ? 1.18 : 1,
    bl = blink(t, seed),
    shut = mood === 'joy' ? 1 : mood === 'sore' ? 0.5 : mood === 'proud' ? 0.3 : mood === 'sly' ? 0.42 : 0;
  const fl = (i: number) => sn(t, 0.9 + i * 0.13, seed + i * 0.31);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * stretch} ${s / stretch})`} strokeLinejoin="round" strokeLinecap="round">
      {trail &&
        [-1, 1].map((d) => (
          <path key={d} d={cloth(t, len * 0.92, 16, 3, dir + d * 20, 34, 1.5, seed + d * 0.2)} fill={c2} stroke={c1} strokeWidth={4} opacity={0.85} />
        ))}
      {feet > 0 && (
        <g transform={`translate(0 ${70 + 130 * feet}) scale(1.35)`} opacity={cl(feet * 3)}>
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${d * 44} ${fl(d + 2) * 4})`}>
              <path d={`M0 -70V6`} stroke={line} strokeWidth={30} />
              <path d={`M0 -70V6`} stroke="#bfe4fa" strokeWidth={20} />
              <path transform={`scale(${d} 1)`} d="M-22 0Q-28 40 0 44H44Q78 40 62 18Q44 2 22 0Z" fill="url(#gFlesh)" stroke="#8c2b26" strokeWidth={5} />
              {[0, 1, 2].map((i) => (
                <circle key={i} cx={d * (68 - i * 1)} cy={18 + i * 10} r={7.5 - i} fill="#ffb09c" stroke="#8c2b26" strokeWidth={3} />
              ))}
              <g transform={`translate(${d * 22} 20) rotate(${d * 24})`}>
                <rect x={-20} y={-7} width={40} height={14} rx={7} fill="#ffe9c4" stroke="#b98a5a" strokeWidth={3} />
                <rect x={-7} y={-7} width={14} height={14} fill="#f4cf96" />
              </g>
            </g>
          ))}
        </g>
      )}
      {/* body: outline first, then the fill, so that head and tail are one piece */}
      <path d={cloth(t, len, 178, 14, dir, 44, 1.7, seed)} fill={line} stroke={line} strokeWidth={13} />
      <circle r={98} fill={line} stroke={line} strokeWidth={13} />
      <path d={cloth(t, len, 178, 14, dir, 44, 1.7, seed)} fill={c1} />
      <path d={cloth(t, len * 0.97, 92, 4, dir, 50, 1.7, seed)} fill={c2} opacity={0.75} />
      <circle r={98} fill={fill} />
      {/* arms */}
      {G.map(([gx, gy, ga], i) => {
        const d = Math.hypot(gx, gy) || 1,
          ax = (gx / d) * 74,
          ay = (gy / d) * 74 + (map ? 0 : 26),
          p = `M${ax} ${ay}Q${(ax + gx) / 2 + (map ? 0 : (i ? 1 : -1) * 16)} ${(ay + gy) / 2 + 20} ${gx} ${gy}`;
        return (
          <g key={i}>
            <path d={p} stroke={line} strokeWidth={32} fill="none" />
            <path d={p} stroke={i ? c1 : c1} strokeWidth={21} fill="none" />
          </g>
        );
      })}
      {/* face, or the back of the head */}
      {rear ? (
        <path d="M-60 20Q0 60 60 16M-40 50Q0 74 44 44" stroke={c1} strokeWidth={9} fill="none" />
      ) : (
        <g transform={`translate(${lx * 14} ${ly * 10})`}>
          <ellipse cx={-56} cy={26} rx={17} ry={11} fill="#ff7f9a" opacity=".55" />
          <ellipse cx={56} cy={26} rx={17} ry={11} fill="#ff7f9a" opacity=".55" />
          {[-1, 1].map((d) => (
            <g key={d}>
              <Eye x={d * 30} y={-8} r={19 * e} ry={25 * e} lx={lx} ly={ly} p={0.62} w="#ffffff" skin={south ? '#ffd0bd' : '#d3eefd'} lid={shut >= 1 ? 0 : shut} closed={shut >= 1 ? 1 : bl} happy={mood === 'joy'} line={INK} />
              <path
                d={mood === 'sour' ? `M${d * 12} -34L${d * 48} -48` : mood === 'sore' || mood === 'shock' ? `M${d * 14} -50Q${d * 32} -56 ${d * 48} -40` : `M${d * 12} -40Q${d * 30} -58 ${d * 50} -44`}
                stroke={south ? '#7a2c1e' : INK}
                strokeWidth={8}
                fill="none"
              />
            </g>
          ))}
          <path d={`M-9 14Q0 ${26} 9 14`} stroke={line} strokeWidth={6} fill="none" />
          {/* mouth */}
          {mood === 'shock' ? (
            <ellipse cy={60} rx={11} ry={14} fill="#6b2230" stroke={INK} strokeWidth={4} />
          ) : mood === 'joy' || mood === 'smile' ? (
            <path d="M-24 48Q0 60 24 48Q18 78 0 78Q-18 78 -24 48Z" fill="#a32a44" stroke={INK} strokeWidth={4} />
          ) : (
            <path d={mood === 'sour' || mood === 'sore' ? 'M-16 64Q0 52 16 64' : 'M-18 55Q4 70 24 50'} stroke={INK} strokeWidth={6} fill="none" />
          )}
          {/* a thin, curled moustache */}
          {!south && <path d={`M0 36Q-24 26 -44 40Q-64 52 -74 36Q-78 22 -64 22M0 36Q24 26 44 40Q64 52 74 36Q78 22 64 22`} stroke={INK} strokeWidth={8} fill="none" />}
          {south && (
            <g fill="#e0765c">
              {[-1, 1].map((d) => [0, 1, 2].map((i) => <circle key={d + '_' + i} cx={d * (42 + i * 9)} cy={10 + (i % 2) * 9} r={3.4} />))}
            </g>
          )}
        </g>
      )}
      {/* hat */}
      {(
        <g transform={`translate(${lx * 6 - tip * 96} ${-66 - tip * 96}) rotate(${rear ? 0 : -6 + fl(4) * 1.5 - tip * 34})`}>
          {south ? (
            <g stroke="#8a5a1c" strokeWidth={5}>
              <path d="M-150 10Q-90 -34 0 -34Q90 -34 150 10Q80 34 0 32Q-80 34 -150 10Z" fill="url(#gStraw)" />
              <path d="M-70 -12Q-64 -76 0 -78Q64 -76 70 -12Q0 8 -70 -12Z" fill="url(#gStraw)" />
              <path d="M-70 -12Q0 8 70 -12L68 -30Q0 -10 -68 -30Z" fill="#2fae9c" strokeWidth={4} />
              <circle cx={52} cy={-26} r={14} fill="#fff" strokeWidth={4} />
              <circle cx={52} cy={-26} r={5} fill="#ffcf4a" stroke="none" />
            </g>
          ) : (
            <g stroke="#0f1a3a" strokeWidth={5}>
              <path d="M-76 6Q-104 -66 -20 -78Q92 -84 78 4Q0 -20 -76 6Z" fill="url(#gCap)" />
              <path d="M-78 10Q0 -20 80 8L78 -14Q0 -40 -78 -12Z" fill="#ffcf4a" />
              {!rear && <path d="M-72 8Q0 -16 74 6Q60 34 0 28Q-58 32 -72 8Z" fill="#16264f" />}
              {!rear && (
                <g transform="translate(2 -46)">
                  <circle r={17} fill="url(#gGold)" stroke="#8a5a12" strokeWidth={4} />
                  <path d="M-9 -2H5M-5 5H9" stroke="#8a5a12" strokeWidth={4} />
                </g>
              )}
            </g>
          )}
        </g>
      )}
      {hold}
      {G.map(([gx, gy, ga], i) => (
        <Glove key={i} x={gx} y={gy} a={ga} s={1.12} pink={i === 0 ? pinkLeft : !pinkLeft} flip={i === 1} fist={arms === 'fists' || arms === 'hips' || arms === 'hold'} flat={arms === 'salute' && i === 0} />
      ))}
    </g>
  );
};
/** the air that he leaves behind him in a painted place: long soft strokes */
export const Gusts: React.FC<{t: number; n?: number; v?: number; y0?: number; y1?: number; o?: number; seed?: number; dir?: 1 | -1; c?: string}> = ({t, n = 12, v = 700, y0 = 150, y1 = 900, o = 0.7, seed = 0, dir = 1, c = '#ffffff'}) => (
  <g opacity={o} fill="none" stroke={c} strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const w = 200 + rnd(i + seed) * 260,
        q = (((rnd(i * 5 + seed) * 2700 + t * v * (0.7 + 0.6 * rnd(i * 3 + seed))) % 2700) + 2700) % 2700,
        X = dir > 0 ? q - 400 : 2300 - q,
        Y = y0 + rnd(i * 7 + seed) * (y1 - y0) + sn(t, 3, rnd(i)) * 14;
      return <path key={i} d={`M${X} ${Y}q${w * 0.25} -22 ${w * 0.5} 0t${w * 0.5} 0${i % 3 ? '' : `q40 -4 36 -30q-10 -20 -26 -4`}`} strokeWidth={4 + 5 * rnd(i * 2 + seed)} />;
    })}
  </g>
);

/* ---------------------------------------------------------------- air as a crowd */
export const Puff: React.FC<{t: number; x: number; y: number; r?: number; kind?: 'h' | 'l' | 'n'; mood?: 'squash' | 'bored' | 'go'; seed?: number; sq?: number; lx?: number}> = ({t, x, y, r = 40, kind = 'n', mood = 'go', seed = 0, sq = 1, lx = 0.5}) => (
  <g transform={`translate(${x} ${y + sn(t, 1.6, seed) * 2.5}) scale(${(r / 40) * (2 - sq)} ${(r / 40) * sq})`} stroke={INK} strokeWidth={3.4} strokeLinecap="round">
    <path d="M-38 4Q-46 -22 -22 -28Q-10 -46 12 -36Q38 -36 38 -8Q48 14 26 26Q6 42 -14 32Q-40 30 -38 4Z" fill={kind === 'h' ? 'url(#gPuffH)' : kind === 'l' ? 'url(#gPuffL)' : 'url(#gPuff)'} />
    {[-11, 11].map((d) =>
      mood === 'squash' ? (
        <path key={d} d={`M${d - 6} ${-10}l${d < 0 ? 10 : 0} 5l${d < 0 ? -10 : 0} 5M${d + 6} -10l${d < 0 ? 0 : -10} 5l${d < 0 ? 0 : 10} 5`} fill="none" strokeWidth={0} />
      ) : (
        <g key={d}>
          <ellipse cx={d} cy={-4} rx={7} ry={8.5} fill="#fff" strokeWidth={2} />
          <circle cx={d + lx * 3} cy={-3} r={4} fill={INK} stroke="none" />
          {mood === 'bored' && <path d={`M${d - 8} -8h16`} strokeWidth={5} />}
        </g>
      ),
    )}
    {mood === 'squash' && <path d="M-17 -10l10 6l-10 6M17 -10l-10 6l10 6" fill="none" />}
    <path d={mood === 'bored' ? 'M-8 14h16' : mood === 'squash' ? 'M-8 16q4 -6 8 0t8 0' : 'M-9 11Q0 20 9 11'} fill="none" />
  </g>
);

/* ---------------------------------------------------------------- animals */
export const GiraffeHead: React.FC<{t: number; hat?: number; mood?: 'calm' | 'joy'; look?: number; chew?: number; brow?: any}> = ({t, hat, mood = 'calm', look = 0.5, chew = 1, brow}) => {
  const c = chew * sn(t, 0.9),
    bl = blink(t, 0.7);
  return (
    <g stroke="#7a4a17" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      {/* ears */}
      <path d={`M-92 -58Q-196 -112 -214 -56Q-196 -10 -96 -14Z`} fill="url(#gGir)" transform={`rotate(${sn(t, 3.1) * 5} -92 -40)`} />
      <path d={`M-110 -46Q-172 -76 -188 -52Q-172 -28 -108 -26Z`} fill="#ffd7c2" stroke="none" />
      <path d={`M84 -62Q176 -112 192 -60Q178 -18 88 -18Z`} fill="url(#gGir)" transform={`rotate(${-sn(t, 2.7) * 5} 84 -40)`} />
      <path d={`M100 -48Q154 -76 168 -54Q154 -34 100 -30Z`} fill="#ffd7c2" stroke="none" />
      {!hat && [-34, 34].map((d) => <path key={d} d={`M${d} -100V-150`} stroke="#c9862e" strokeWidth={22} />)}
      {!hat && [-34, 34].map((d) => <circle key={d} cx={d} cy={-158} r={17} fill="#5a3514" />)}
      <path d="M-104 -60Q-92 -128 0 -128Q92 -128 104 -60Q104 10 78 60Q70 128 56 150Q0 190 -56 150Q-70 128 -78 60Q-104 10 -104 -60Z" fill="url(#gGir)" />
      <path d="M-70 -104q22 -16 34 4q-6 26 -32 22zM52 -112q30 0 30 26q-20 16 -34 -2zM-90 -36q22 -10 24 12q-10 20 -22 10zM74 -30q20 -10 20 12q-6 18 -20 8z" fill="#c9782c" stroke="none" />
      {/* muzzle */}
      <g transform={`translate(${c * 7} ${Math.abs(c) * 5})`}>
        <path d="M-64 126Q-60 178 0 180Q60 178 64 126Q30 150 0 150Q-30 150 -64 126Z" fill="#f7dcb0" />
      </g>
      <path d="M-78 84Q-84 146 0 152Q84 146 78 84Q50 58 0 58Q-50 58 -78 84Z" fill="#fff0d2" />
      <ellipse cx={-28} cy={94} rx={8} ry={13} fill="#7a4a17" stroke="none" transform="rotate(16 -28 94)" />
      <ellipse cx={28} cy={94} rx={8} ry={13} fill="#7a4a17" stroke="none" transform="rotate(-16 28 94)" />
      <path d={`M-34 126Q${c * 8} ${140 + Math.abs(c) * 6} 34 126`} fill="none" />
      {chew > 0 && (
        <g transform={`translate(${40 + c * 7} ${134 + Math.abs(c) * 4}) rotate(${c * 10})`}>
          <path d="M0 0Q50 6 88 -24" stroke="#5a8f34" strokeWidth={7} fill="none" />
          <path d="M44 2q10 -28 30 -20q-4 20 -30 20zM66 -8q30 0 34 18q-20 8 -34 -18z" fill="#8ccc5a" stroke="#4d7f2c" strokeWidth={3} />
        </g>
      )}
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 62} -26)`}>
          {mood === 'joy' || bl > 0.9 ? (
            <path d="M-24 6Q0 -20 24 6" strokeWidth={8} fill="none" />
          ) : (
            <>
              <ellipse rx={25} ry={24} fill="#fff" strokeWidth={5} />
              <circle cx={look * 9} cy={4} r={15} fill="#3a2110" stroke="none" />
              <circle cx={look * 9 + 5} cy={-2} r={5} fill="#fff" stroke="none" />
              <path d="M-28 -2Q-26 -28 0 -28Q26 -28 28 -2Q0 -12 -28 -2Z" fill="#e8ad4a" strokeWidth={5} />
            </>
          )}
          <path d={`M${d * 24} -8l${d * 16} -8M${d * 22} -18l${d * 13} -14M${d * 12} -26l${d * 7} -16`} strokeWidth={5} fill="none" />
        </g>
      ))}
      {hat && <Turban t={t} x={0} y={-74} s={1.06} n={hat} tail={74} />}
      {brow}
    </g>
  );
};
const spots = (n: number, h: number, seed: number) =>
  [...Array(n)].map((_, i) => {
    const y = ((i + 0.5) / n) * h,
      x = (i % 3) * 42 - 42 + (rnd(i + seed) - 0.5) * 12,
      r = 20 + rnd(i * 3 + seed) * 9;
    return <path key={i} d={`M${x - r} ${y - r * 0.4}L${x - r * 0.2} ${y - r}L${x + r * 0.9} ${y - r * 0.6}L${x + r} ${y + r * 0.5}L${x} ${y + r}L${x - r * 0.9} ${y + r * 0.7}Z`} fill="#c9782c" stroke="#c9782c" strokeWidth={8} strokeLinejoin="round" />;
  });
/** the whole giraffe: x, y = feet; `neck` = length of the neck */
export const Giraffe: React.FC<{t: number; x: number; y: number; s?: number; neck?: number; hat?: number; mood?: 'calm' | 'joy'; look?: number; chew?: number; flip?: boolean; bow?: number; top?: any; id?: string}> = ({t, x, y, s = 1, neck = 700, hat, mood, look, chew, flip, bow = 0, top, id = 'gir'}) => {
  const sway = sn(t, 4.7) * 1.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke="#7a4a17" strokeWidth={6} strokeLinejoin="round">
      <defs>
        <clipPath id={id + 'n'}>
          <path d={`M-62 ${-neck}Q0 ${-neck - 20} 62 ${-neck}L104 40Q0 120 -104 40Z`} />
        </clipPath>
        <clipPath id={id + 'b'}>
          <path d="M-120 -420Q-130 -470 0 -470Q220 -470 330 -400Q370 -300 320 -220Q200 -170 40 -190Q-110 -220 -120 -420Z" />
        </clipPath>
      </defs>
      {[[250, 0.94], [-50, 0.94]].map(([lx, k], i) => (
        <path key={i} d={`M${lx - 30} -260L${lx - 20} -12H${lx + 24}L${lx + 34} -260Z`} fill="#d9973a" transform={`scale(1 ${k})`} />
      ))}
      <path d={`M322 -380Q${370 + sn(t, 1.7) * 20} -330 ${352 + sn(t, 1.7) * 26} -230`} fill="none" strokeWidth={10} />
      <ellipse cx={352 + sn(t, 1.7) * 26} cy={-214} rx={12} ry={26} fill="#5a3514" />
      <path d="M-120 -420Q-130 -470 0 -470Q220 -470 330 -400Q370 -300 320 -220Q200 -170 40 -190Q-110 -220 -120 -420Z" fill="url(#gGir)" />
      <g clipPath={`url(#${id}b)`}>
        {[0, 1, 2, 3].map((k) => (
          <g key={k} transform={`translate(${-70 + k * 112} -480)`}>
            {spots(5, 300, k * 9)}
          </g>
        ))}
      </g>
      {[-86, 200].map((lx, i) => (
        <g key={i}>
          <path d={`M${lx - 34} -270L${lx - 20} -12H${lx + 28}L${lx + 40} -270Z`} fill="url(#gGir)" />
          <path d={`M${lx - 22} -34H${lx + 28}V0H${lx - 24}Z`} fill="#6b4320" />
        </g>
      ))}
      <g transform={`translate(-50 -400) rotate(${sway + bow})`}>
        <path d={`M66 ${-neck}Q96 ${-neck / 2} 108 20`} fill="none" stroke="#a35e22" strokeWidth={26} strokeDasharray="14 12" />
        <path d={`M-62 ${-neck}Q0 ${-neck - 20} 62 ${-neck}L104 40Q0 120 -104 40Z`} fill="url(#gGir)" />
        <g clipPath={`url(#${id}n)`} transform="translate(0 0)">
          <g transform={`translate(0 ${-neck + 60})`}>{spots(Math.round(neck / 38), neck + 20, 4)}</g>
        </g>
        <g transform={`translate(0 ${-neck - 60}) rotate(${-bow * 0.8})`}>
          <GiraffeHead t={t} hat={hat} mood={mood} look={look} chew={chew} brow={top} />
        </g>
      </g>
    </g>
  );
};
/** the yak, from the front; x, y = feet. `lift` = how far a breeze has lifted its fringe */
export const Yak: React.FC<{t: number; x: number; y: number; s?: number; hat?: number; lift?: number; up?: number; look?: number}> = ({t, x, y, s = 1, hat, lift = 0, up = 0, look = 0}) => {
  const br = sn(t, 3.4) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#33211a" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={300} ry={26} fill="#2c4a2a" opacity=".25" stroke="none" />
      {[-150, -60, 70, 160].map((d) => (
        <path key={d} d={`M${d - 26} -90V-6H${d + 26}V-90`} fill="#3f2a1f" />
      ))}
      <path d={`M-270 -60Q-310 -330 -120 -${400 + br}Q0 -${450 + br} 130 -${400 + br}Q320 -330 270 -60L236 -92L210 -40L172 -86L134 -34L92 -84L48 -32L4 -84L-44 -32L-88 -84L-130 -34L-168 -86L-206 -40L-234 -92Z`} fill="url(#gYak)" />
      <path d="M-200 -260Q-190 -180 -216 -130M-120 -300Q-120 -200 -136 -120M190 -260Q190 -180 214 -130M120 -300Q124 -200 140 -120M0 -180V-110" stroke="#4c3325" fill="none" />
      <g transform={`translate(0 ${-300 - up * 26 + br * 0.6}) rotate(${sn(t, 5.1) * 2})`}>
        {/* horns */}
        {[-1, 1].map((d) => (
          <path key={d} d={`M${d * 84} -58Q${d * 196} -62 ${d * 200} -150Q${d * 196} -186 ${d * 176} -190Q${d * 178} -110 ${d * 78} -108Z`} fill="#efe2c8" />
        ))}
        {[-1, 1].map((d) => (
          <path key={d} d={`M${d * 96} -30Q${d * 172} -40 ${d * 184} 6Q${d * 140} 26 ${d * 98} 4Z`} fill="#73503a" transform={`rotate(${d * sn(t, 2.9) * 6} ${d * 96} -20)`} />
        ))}
        <path d="M-112 -40Q-112 -118 0 -122Q112 -118 112 -40Q110 60 74 118Q0 160 -74 118Q-110 60 -112 -40Z" fill="url(#gYak)" />
        <path d="M-78 78Q-84 146 0 150Q84 146 78 78Q40 44 0 44Q-40 44 -78 78Z" fill="#f6e6d2" />
        <ellipse cx={-28} cy={78} rx={11} ry={8} fill="#33211a" stroke="none" />
        <ellipse cx={28} cy={78} rx={11} ry={8} fill="#33211a" stroke="none" />
        <path d={`M-30 112Q0 ${lift > 0.4 ? 136 : 122} 30 112`} fill="none" />
        {/* eyes, seen when the fringe lifts */}
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * 48} -4)`}>
            <ellipse rx={20} ry={22} fill="#fff" strokeWidth={5} />
            <circle cx={look * 6} cy={2 - up * 7} r={12} fill="#33211a" stroke="none" />
            <circle cx={look * 6 + 4} cy={-3 - up * 7} r={4} fill="#fff" stroke="none" />
          </g>
        ))}
        {/* fringe */}
        <g transform={`translate(0 -112) scale(1 ${1 - lift * 0.62})`}>
          {[-88, -58, -30, 0, 30, 58, 88].map((d, i) => (
            <path key={d} d={`M${d * 0.72 - 24} 0Q${d - 22} 70 ${d + sn(t, 1.9, i * 0.1) * 6 + lift * 40} ${132 + (i % 2) * 18}Q${d + 24} 66 ${d * 0.72 + 24} 0Z`} fill={i % 2 ? '#8a624a' : '#73503a'} strokeWidth={5} />
          ))}
        </g>
        <path d="M-84 -96Q0 -146 84 -96Q50 -82 0 -84Q-50 -82 -84 -96Z" fill="#73503a" />
        {hat && <Turban t={t} x={0} y={-84} s={1.02} n={hat} tail={74} />}
      </g>
    </g>
  );
};
export const Bird: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean}> = ({t, x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${sn(t, 0.8) * 6})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-34 18Q-40 -26 0 -30Q34 -28 34 8Q30 34 -4 34Q-30 34 -34 18Z" fill="#3cc0c9" />
    <path d="M-14 34Q14 40 30 16Q12 8 -8 16Z" fill="#ffb04a" />
    <path d="M30 -8L54 0L30 8Z" fill="#ffcf4a" />
    <circle cx={14} cy={-8} r={9} fill="#fff" />
    <circle cx={17} cy={-8} r={4.6} fill={INK} stroke="none" />
    <path d="M-4 -30q-6 -14 4 -20M4 -30q2 -12 12 -14" fill="none" />
  </g>
);

/* ---------------------------------------------------------------- the map: 20 px is one degree, north is up, coasts only */
export const K = 20;
export const mp = (lat: number, lon: number): P => [lon * K, -lat * K];
export type MView = {lat: number; lon: number; z: number; r?: number};
/** the map's camera: [time, lat, lon, zoom] */
export const over = (t: number, stops: [number, number, number, number][], drift = 1): MView => ({
  lat: kf(t, stops.map((s) => [s[0], s[1]] as P)) + sn(t, 6.1, 0.2) * 0.22 * drift,
  lon: kf(t, stops.map((s) => [s[0], s[2]] as P)) + sn(t, 7.7) * 0.35 * drift,
  z: Math.exp(kf(t, stops.map((s) => [s[0], Math.log(s[3])] as P))) * (1 + sn(t, 8.9) * 0.006 * drift),
});
const COASTS = COAST.map((r) => 'M' + r.reduce((s, v, i) => s + (i % 2 ? ` ${(-v * K).toFixed(1)}` : `${i ? 'L' : ''}${(v * K).toFixed(1)}`), '') + 'Z').join('');
const Camel: React.FC<{x: number; y: number; s: number; t: number}> = ({x, y, s, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#8a5a24" strokeWidth={4} strokeLinejoin="round" fill="#e9b565">
    <path d={`M-30 30L-26 0M-14 32L-14 0M18 32L16 0M32 30L28 0`} fill="none" strokeWidth={8} />
    <path d={`M-38 6Q-40 -22 -18 -20Q-10 -48 4 -20Q18 -46 28 -18Q44 -14 50 -44Q50 -56 66 -54Q76 -50 66 -42Q60 -4 34 8Q0 14 -38 6Z`} transform={`rotate(${sn(t, 2.4, x) * 1.5})`} />
  </g>
);
const Tree: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#4f6b2a" strokeWidth={4} strokeLinejoin="round">
    <path d="M0 30Q4 6 -14 -10M2 14Q8 2 20 -8" stroke="#8a5a24" strokeWidth={7} fill="none" />
    <path d="M-44 -8Q-30 -36 0 -34Q36 -36 46 -10Q0 0 -44 -8Z" fill="#a9cf5a" />
  </g>
);
const Peak: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#6b7a9a" strokeWidth={4} strokeLinejoin="round">
    <path d="M-40 26L-6 -34L12 -8L20 -20L46 26Z" fill="#b9c6de" />
    <path d="M-18 -12L-6 -34L4 -20L-4 -10L-10 -16Z" fill="#fff" strokeWidth={2.5} />
  </g>
);
const Whale: React.FC<{t: number; x: number; y: number; s: number}> = ({t, x, y, s}) => (
  <g transform={`translate(${x + sn(t, 9) * 18} ${y + sn(t, 3.2) * 4}) scale(${s})`} stroke="#2b6f94" strokeWidth={4} strokeLinejoin="round">
    <path d="M-52 10Q-46 -34 6 -32Q40 -30 52 -2Q64 -10 66 -28Q82 -26 80 -8Q98 -12 98 2Q80 18 56 14Q30 30 -20 26Q-50 26 -52 10Z" fill="#8fc9e6" />
    <circle cx={-26} cy={-4} r={4} fill="#17324a" stroke="none" />
    <path d={`M-8 -34q-4 -22 -20 -24M-8 -34q4 -22 20 -24`} fill="none" strokeWidth={5} opacity={0.4 + 0.6 * Math.abs(sn(t, 2.6))} />
  </g>
);
/** the painted chart. Children are placed with mp(lat, lon) and move with it */
export const Chart: React.FC<{t: number; v: MView; children?: any; eq?: boolean; note?: string | null; slide?: number}> = ({t, v, children, eq = true, note = 'characters not to scale', slide = 0}) => {
  const [cx, cy] = mp(v.lat, v.lon);
  return (
    <g>
      <rect width={1920} height={1080} fill="url(#lSea)" />
      <g transform={`translate(960 540) rotate(${v.r || 0}) scale(${v.z}) translate(${-cx} ${-cy})`}>
        <g transform={`translate(${slide * K} 0)`}>
          {[...Array(90)].map((_, i) => {
            const x = -2000 + rnd(i * 1.7) * 5200,
              y = -1100 + rnd(i * 3.9) * 2000,
              o = Math.abs(sn(t, 3 + rnd(i) * 2, rnd(i * 5)));
            return <path key={i} d={`M${x + sn(t, 5, rnd(i)) * 10} ${y}q9 -9 18 0t18 0`} stroke="#ffffff" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.25 + 0.55 * o} />;
          })}
          <path d={COASTS} fill="none" stroke="#b9f0f2" strokeWidth={30} strokeLinejoin="round" opacity={0.75} />
          <path d={COASTS} fill="none" stroke="#d8f8f6" strokeWidth={14} strokeLinejoin="round" />
          <path d={COASTS} fill="#fbe6ae" stroke="#b27c35" strokeWidth={4} strokeLinejoin="round" />
          {[[24, 46, 0.6], [19.5, 51, 0.5], [24, 12, 0.7], [27, 24, 0.6], [21, 2, 0.6]].map(([a, o, s], i) => <Camel key={i} t={t} x={o * K} y={-a * K} s={s} />)}
          {[[7, 34, 0.7], [4, 22, 0.7], [10, 8, 0.6], [-6, 30, 0.7], [16, 78, 0.55], [21, 81, 0.5], [-14, 134, 0.7], [-22, 128, 0.55], [16, 101, 0.5], [-4, 14, 0.6], [-10, -52, 0.8]].map(([a, o, s], i) => <Tree key={i} x={o * K} y={-a * K} s={s} />)}
          {[[31, 79, 0.75], [30.5, 83, 0.9], [30, 87.5, 1], [30, 92, 0.8], [34, 85, 0.7], [33.5, 90, 0.7]].map(([a, o, s], i) => <Peak key={i} x={o * K} y={-a * K} s={s} />)}
          <Whale t={t} x={64 * K} y={9 * K} s={0.9} />
          <Whale t={t + 3} x={88 * K} y={27 * K} s={0.7} />
          <Whale t={t + 5} x={-38 * K} y={-4 * K} s={0.9} />
        </g>
        {eq && (
          <g>
            <path d="M-2400 0H3600" stroke="#fff" strokeWidth={11} opacity={0.7} />
            <path d="M-2400 0H3600" stroke={ROSE} strokeWidth={5} strokeDasharray="22 14" />
          </g>
        )}
        {children}
      </g>
      {note && (
        <g transform="translate(1850 1016)">
          <rect x={-note.length * 16 - 28} y={-32} width={note.length * 16 + 36} height={50} rx={25} fill={CARD} opacity={0.85} />
          <Txt x={-10} y={3} s={27} c={INK} anchor="end">
            {note}
          </Txt>
        </g>
      )}
    </g>
  );
};
/** a dot and a name */
export const Spot: React.FC<{t: number; a?: number; lat: number; lon: number; name: string; dx?: number; dy?: number; s?: number; c?: string; z?: number}> = ({t, a = -9, lat, lon, name, dx = 0, dy = -34, s = 24, c = ROSE, z = 1}) => {
  const [x, y] = mp(lat, lon),
    p = popIn(t, a),
    w = name.length * s * 0.66 + s * 0.9;
  return p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p / z})`}>
      <circle r={11 + 7 * Math.abs(sn(t, 1.8))} fill={c} opacity={0.25} />
      <circle r={9} fill={c} stroke="#fff" strokeWidth={4} />
      <g transform={`translate(${dx} ${dy})`}>
        <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.4} fill={CARD} stroke={INK} strokeWidth={3.5} />
        <Txt x={0} y={s * 0.36} s={s} c={INK}>
          {name}
        </Txt>
      </g>
    </g>
  );
};
/* paths, one point a day, from the calculation described in brief.md */
type LL = [number, number];
export const ONE: LL[] = [[26.3, 73], [24.2, 69.5], [22.5, 65.5], [20.5, 61.4], [18.2, 57.1], [15.3, 52.6], [11.7, 48], [6.7, 43.4], [0.4, 40.4]];
export const THREE: LL[] = [[25, 102.7], [22.8, 99.2], [20.9, 95.1], [18.7, 90.8], [16, 86.4], [12.6, 81.8], [7.9, 77.2], [0.4, 73.3]];
export const FLOWERS: LL[] = [[-31.6, 121.5], [-30.1, 118.2], [-28.9, 114.5], [-27.6, 110.8], [-26.1, 107], [-24.6, 103.1], [-22.9, 99], [-20.9, 94.9], [-18.7, 90.6], [-16, 86.2], [-12.6, 81.6], [-7.9, 77], [-0.4, 73]];
export const TWO: LL[] = [[26.3, 73], [25.7, 72.5], [25.25, 71.2], [25.04, 69.2], [25, 66], [25, 56], [25, 46], [25, 36], [25, 26], [25, 16], [25, 6], [25, -4], [25, -14]];
const cr = (a: number, b: number, c: number, d: number, u: number) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
/** the place at step p (0 = start, 1 = end) of a path, on the map, and the way it goes in degrees (0 = right, 90 = down) */
export const along = (W: LL[], p: number): {lat: number; lon: number; x: number; y: number; dir: number} => {
  const at = (q: number): LL => {
    const f = cl(q) * (W.length - 1),
      i = Math.min(W.length - 2, Math.floor(f)),
      u = f - i,
      g = (k: number) => W[Math.min(W.length - 1, Math.max(0, k))],
      A = i === 0 ? ([2 * W[0][0] - W[1][0], 2 * W[0][1] - W[1][1]] as LL) : g(i - 1),
      Z = i === W.length - 2 ? ([2 * W[i + 1][0] - W[i][0], 2 * W[i + 1][1] - W[i][1]] as LL) : g(i + 2);
    return [cr(A[0], g(i)[0], g(i + 1)[0], Z[0], u), cr(A[1], g(i)[1], g(i + 1)[1], Z[1], u)];
  };
  const [a, o] = at(p),
    e = 0.004,
    [a1, o1] = at(p < 1 - e ? p + e : 1),
    [a0, o0] = at(p < 1 - e ? p : 1 - e),
    [x, y] = mp(a, o);
  return {lat: a, lon: o, x, y, dir: Math.atan2(-(a1 - a0), o1 - o0) * D};
};
export const Track: React.FC<{w: LL[]; p?: number; c?: string; width?: number; dash?: boolean; dlat?: number; dlon?: number; days?: boolean; o?: number}> = ({w, p = 1, c = ROSE, width = 9, dash, dlat = 0, dlon = 0, days, o = 1}) => {
  if (p <= 0) return null;
  const n = Math.max(2, Math.ceil(90 * p)),
    d = 'M' + [...Array(n + 1)].map((_, i) => {
      const q = along(w, (i / n) * p);
      return `${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
    }).join('L');
  return (
    <g transform={`translate(${dlon * K} ${-dlat * K})`} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
      <path d={d} stroke="#fff" strokeWidth={width * 2} opacity={0.85} strokeDasharray={dash ? '2 26' : undefined} />
      <path d={d} stroke={c} strokeWidth={width} strokeDasharray={dash ? '2 26' : undefined} />
      {days && w.slice(1, -1).map((_, i) => {
        const q = (i + 1) / (w.length - 1);
        const r = along(w, q);
        return q < p ? <circle key={i} cx={r.x} cy={r.y} r={width * 0.95} fill="#fff" stroke={c} strokeWidth={4} /> : null;
      })}
    </g>
  );
};
/** an arrow between two points of the map (or of any drawing) */
export const Shaft: React.FC<{x: number; y: number; dir: number; len: number; w?: number; c?: string; edge?: string}> = ({x, y, dir, len, w = 22, c = ROSE, edge = '#ffffff'}) =>
  len < 4 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${dir})`} strokeLinejoin="round">
      <path d={`M0 ${-w / 2}H${Math.max(1, len - w * 1.5)}V${-w * 1.25}L${len} 0L${Math.max(1, len - w * 1.5)} ${w * 1.25}V${w / 2}H0Z`} fill={c} stroke={edge} strokeWidth={w * 0.6} />
      <path d={`M0 ${-w / 2}H${Math.max(1, len - w * 1.5)}V${-w * 1.25}L${len} 0L${Math.max(1, len - w * 1.5)} ${w * 1.25}V${w / 2}H0Z`} fill={c} stroke={INK} strokeWidth={w * 0.16} />
    </g>
  );
/** isobars run from side to side, the numbers fall towards the equator, and they never cross */
export const ISO: [number, number][] = [[30, 1020], [23, 1018], [16, 1016], [9, 1014], [2, 1012]];
export const Isobars: React.FC<{t: number; a: number; lats?: number[]; west?: number; east?: number; at?: number; na?: number; z?: number}> = ({t, a, lats = ISO.map((x) => x[0]), west = -40, east = 130, at = 84, na = a, z = 1}) => (
  <g>
    {lats.map((l, i) => {
      const p = pr(t, a + i * 0.14, a + 0.8 + i * 0.14, eo),
        [x0, y] = mp(l, east),
        [x1] = mp(l, west),
        q = popIn(t, na + i * 0.1);
      return p <= 0 ? null : (
        <g key={i}>
          <path d={`M${x0} ${y}H${mix(x0, x1, p)}`} stroke="#fff" strokeWidth={12} opacity={0.8} />
          <path d={`M${x0} ${y}H${mix(x0, x1, p)}`} stroke="#e29a00" strokeWidth={5.5} />
          {q > 0 && (
            <g transform={`translate(${mp(0, at)[0]} ${y}) scale(${q / z})`}>
              <rect x={-58} y={-25} width={116} height={50} rx={25} fill="#ffd95e" stroke="#8a5a00" strokeWidth={4} />
              <Txt x={0} y={12} s={34} c="#4a2f00">
                {ISO[i][1]}
              </Txt>
            </g>
          )}
        </g>
      );
    })}
  </g>
);

/* ---------------------------------------------------------------- the globe */
/** a point of the Earth seen from far away; z > 0 is the side that faces us */
export const orb = (lat: number, lon: number, lat0: number, lon0: number): [number, number, number] => {
  const a = lat / D,
    b = (lon - lon0) / D,
    c = lat0 / D,
    x = Math.cos(a) * Math.sin(b),
    y = Math.cos(c) * Math.sin(a) - Math.sin(c) * Math.cos(a) * Math.cos(b),
    z = Math.sin(c) * Math.sin(a) + Math.cos(c) * Math.cos(a) * Math.cos(b);
  return [x, -y, z];
};
/** a line through points of the Earth, broken where it goes behind */
export const orbLine = (pts: LL[], r: number, lat0: number, lon0: number, k = 1) => {
  let d = '',
    on = false;
  for (const [la, lo] of pts) {
    const [x, y, z] = orb(la, lo, lat0, lon0);
    if (z > 0) d += `${on ? 'L' : 'M'}${(x * r * k).toFixed(1)} ${(y * r * k).toFixed(1)}`;
    on = z > 0;
  }
  return d;
};
export const parallel = (lat: number, lon0: number, n = 60): LL[] => [...Array(n + 1)].map((_, i) => [lat, lon0 - 180 + (i * 360) / n]);
/** a coast on the globe. What is behind the edge is unrolled outside the disc, so the clip cuts it exactly at the horizon.
 *  A land with the far side of the Earth inside it comes out inside out: a big ring around everything turns it back. */
export const coast = (ring: number[], r: number, lat0: number, lon0: number) => {
  const pts: [number, number][] = [];
  let any = false,
    a0 = 0,
    m0 = 0;
  for (let i = 0; i <= ring.length; i += 2) {
    const k = i % ring.length,
      [x, y, z] = orb(ring[k + 1], ring[k], lat0, lon0),
      a = Math.atan2(y, x),
      h = Math.hypot(x, y),
      m = z >= 0 ? h : 2 - h;
    any = any || z > 0;
    if (i) {
      const d = Math.atan2(Math.sin(a - a0), Math.cos(a - a0)),
        n = m > 1 || m0 > 1 ? Math.ceil(Math.abs(d) / 0.3) || 1 : 1;
      for (let q = 1; q <= n; q++) {
        const u = q / n,
          M = mix(m0, m, u);
        pts.push([M * Math.cos(a0 + d * u), M * Math.sin(a0 + d * u)]);
      }
    }
    a0 = a;
    m0 = m;
  }
  if (!any) return '';
  const flip = inland(ring, -lat0, (((lon0 % 360) + 360) % 360) - 180);
  return 'M' + pts.map(([x, y]) => `${(x * r).toFixed(1)} ${(y * r).toFixed(1)}`).join('L') + 'Z' + (flip ? `M${-3 * r} ${-3 * r}H${3 * r}V${3 * r}H${-3 * r}Z` : '');
};
/** is this place inside the ring? For a coast that crosses the date line, -170 counts as 190. */
const inland = (ring: number[], la: number, lo: number) => {
  const has = (f: (v: number) => boolean) => ring.some((v, i) => i % 2 === 0 && f(v)),
    over = has((v) => v > 170) && has((v) => v < -170),
    east = (v: number) => (over && v < -90 ? v + 360 : v),
    X = (i: number) => east(ring[i]),
    x = east(lo);
  let c = false;
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2)
    if (ring[i + 1] > la !== ring[j + 1] > la && x < ((X(j) - X(i)) * (la - ring[i + 1])) / (ring[j + 1] - ring[i + 1]) + X(i)) c = !c;
  return c;
};
export const Globe: React.FC<{t: number; x?: number; y?: number; r: number; lat0?: number; lon0: number; children?: any; id?: string; grid?: number[]; eq?: boolean}> = ({x = 0, y = 0, r, lat0 = 0, lon0, children, id = 'glb', grid = [], eq = true}) => {
  const land = WORLD.map((ring) => coast(ring, r, lat0, lon0)).join('');
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.09} fill="#ffffff" opacity={0.28} />
      <circle r={r * 1.045} fill="#ffffff" opacity={0.4} />
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle r={r} fill="url(#gSea)" />
      <g clipPath={`url(#${id})`}>
        <path d={land} fill="none" stroke="#c9f5f4" strokeWidth={r * 0.035} strokeLinejoin="round" opacity={0.7} />
        <path d={land} fill="#fbe6ae" fillRule="evenodd" stroke="#b27c35" strokeWidth={Math.max(2, r * 0.007)} strokeLinejoin="round" />
        {grid.map((g) => (
          <path key={g} d={orbLine(parallel(g, lon0), r, lat0, lon0)} stroke="#fff" strokeWidth={4} fill="none" opacity={0.75} strokeDasharray="10 12" />
        ))}
        {eq && <path d={orbLine(parallel(0, lon0), r, lat0, lon0)} stroke={ROSE} strokeWidth={6} fill="none" strokeDasharray="20 12" />}
        <ellipse cx={-r * 0.34} cy={-r * 0.44} rx={r * 0.46} ry={r * 0.3} fill="#fff" opacity={0.16} transform="rotate(-30)" />
        <path d={`M${r * 0.35} ${-r}A${r} ${r} 0 0 1 ${r * 0.35} ${r}A${r * 1.35} ${r * 1.35} 0 0 0 ${r * 0.35} ${-r}Z`} fill="#1b5fa0" opacity={0.12} />
      </g>
      <circle r={r} fill="none" stroke="#1f6fa8" strokeWidth={Math.max(4, r * 0.012)} />
      {children}
    </g>
  );
};
/** bright space: a clear blue with pale stars and drifting haze */
export const Space: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <radialGradient id="gSpace" cx=".5" cy=".5" r=".8">
        <stop offset="0" stopColor="#e8fbff" />
        <stop offset=".55" stopColor="#9bdcf7" />
        <stop offset="1" stopColor="#5fb4ea" />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#gSpace)" />
    {[...Array(6)].map((_, i) => (
      <ellipse key={i} cx={((rnd(i) * 2400 + t * (10 + 8 * i)) % 2500) - 280} cy={rnd(i * 5) * 1080} rx={300} ry={70} fill="#fff" opacity={0.22} />
    ))}
    {[...Array(44)].map((_, i) => {
      const s = 4 + rnd(i * 9) * 9;
      return <path key={i} transform={`translate(${rnd(i) * 1920} ${rnd(i * 3.3) * 1080}) scale(${s * (0.6 + 0.4 * Math.abs(sn(t, 2.4 + rnd(i) * 2, rnd(i * 4))))})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fff" />;
    })}
  </g>
);
/**
 * A free path on the globe with only the bend in it: a wind that starts at lat, lon heading `h` (0 = north, 90 = east) with a steady speed.
 * The turn per step grows with the sine of the latitude: to the right in the north, to the left in the south, nothing on the equator.
 */
export const curl = (lat: number, lon: number, h: number, steps = 60, turn = 9, v = 1): LL[] => {
  const out: LL[] = [[lat, lon]];
  let a = lat,
    o = lon,
    g = h;
  for (let i = 0; i < steps; i++) {
    g += turn * Math.sin(a / D);
    a += v * Math.cos(g / D);
    o += (v * Math.sin(g / D)) / Math.max(0.12, Math.cos(a / D));
    out.push([a, o]);
  }
  return out;
};

/* ---------------------------------------------------------------- props */
export const Card: React.FC<{x: number; y: number; w: number; h: number; a?: number; children?: any; c?: string; o?: number}> = ({x, y, w, h, a = 0, children, c = CARD, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
    <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={14} fill="#28406a" opacity={0.18} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={c} stroke={INK} strokeWidth={5} />
    {children}
  </g>
);
export const Calendar: React.FC<{x: number; y: number; a?: number; s?: number; week: number; o?: number}> = ({x, y, a = 0, s = 1, week, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <Card x={0} y={0} w={190} h={210}>
      <path d="M-95 -58V-91Q-95 -105 -81 -105H81Q95 -105 95 -91V-58Z" fill="#e0457c" stroke={INK} strokeWidth={5} />
      <Txt x={0} y={-68} s={30}>
        DEC
      </Txt>
      <Txt x={0} y={4} s={30} c={INK}>
        WEEK
      </Txt>
      <Txt x={0} y={80} s={78} c={ROSE}>
        {week}
      </Txt>
      {[-50, 50].map((d) => (
        <rect key={d} x={d - 6} y={-120} width={12} height={32} rx={6} fill="#cfd8e6" stroke={INK} strokeWidth={4} />
      ))}
    </Card>
  </g>
);
/** a wooden hat stand; with a turban on it, or empty */
export const Stand: React.FC<{t: number; x: number; y: number; s?: number; n?: number}> = ({t, x, y, s = 1, n}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#6b4320" strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={2} rx={76} ry={12} fill="#3a4a78" opacity={0.2} stroke="none" />
    <path d="M-60 0Q-56 -22 0 -24Q56 -22 60 0Z" fill="url(#lWood)" />
    <rect x={-10} y={-190} width={20} height={170} fill="url(#lWood)" />
    <ellipse cy={-206} rx={52} ry={40} fill="url(#lWood)" />
    {n && <Turban t={t} x={0} y={-196} s={0.86} n={n} tail={80} />}
  </g>
);
export const Phone: React.FC<{t: number; x: number; y: number; s?: number; a?: number; children: any; id: string}> = ({x, y, s = 1, a = 0, children, id}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <rect x={-208} y={-388} width={436} height={800} rx={54} fill="#28406a" opacity={0.25} />
    <rect x={-215} y={-400} width={430} height={800} rx={54} fill="#25304e" stroke="#101a33" strokeWidth={6} />
    <clipPath id={id}>
      <rect x={-194} y={-378} width={388} height={756} rx={36} />
    </clipPath>
    <g clipPath={`url(#${id})`}>
      <rect x={-194} y={-378} width={388} height={756} fill="#fff" />
      {children}
    </g>
    <rect x={-46} y={-370} width={92} height={18} rx={9} fill="#101a33" />
  </g>
);
export const Bouquet: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.9) * 3}) scale(${s})`} stroke="#3a6a2a" strokeWidth={4} strokeLinejoin="round">
    <path d="M-52 -10L-16 92H16L52 -10Z" fill="#fff4dc" stroke="#b98a5a" />
    <path d="M-20 62L20 62L16 92H-16Z" fill="#7ad0c0" stroke="#2f8a7c" />
    {[-70, -40, 40, 70, 0].map((d, i) => (
      <path key={d} d={`M${d * 0.4} -10Q${d * 1.3} -40 ${d * 1.2} -76Q${d * 0.7} -50 ${d * 0.4} -10Z`} fill={i % 2 ? '#8ccc5a' : '#6fb04a'} />
    ))}
    {[[-46, -36, '#ffcf4a'], [46, -36, '#ffcf4a'], [-22, -70, '#ffffff'], [24, -70, '#ff9a5a'], [0, -32, '#ff7fa6'], [-62, -64, '#ff9a5a'], [62, -62, '#ffffff'], [0, -98, '#ffcf4a']].map(([fx, fy, c], i) => (
      <g key={i} transform={`translate(${fx} ${fy}) rotate(${i * 21})`} stroke="#a8542a" strokeWidth={3}>
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cy={-14} rx={9} ry={14} fill={c as string} transform={`rotate(${r})`} />
        ))}
        <circle r={8} fill="#8a4a1c" />
      </g>
    ))}
  </g>
);
/** a big soft hand that pushes along `dir`; its fingertips are at x, y */
export const Push: React.FC<{x: number; y: number; dir: number; s?: number; c: string; edge: string}> = ({x, y, dir, s = 1, c, edge}) => (
  <g transform={`translate(${x} ${y}) rotate(${dir - 90}) scale(${s})`} stroke={edge} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-54 -230L-46 -128Q-92 -132 -94 -96Q-84 -84 -52 -84Q-60 -40 -50 -10Q-40 2 -30 -10L-26 -58L-22 -2Q-12 10 0 -2L2 -58L8 -4Q18 8 28 -4L30 -60L36 -20Q48 -8 54 -22Q62 -70 50 -128L56 -230Q0 -250 -54 -230Z" fill={c} />
    <path d="M-64 -196H66V-250H-64Z" fill="#fff" />
  </g>
);
export const Gauge: React.FC<{t: number; x: number; y: number; v: number; s?: number; title?: string}> = ({x, y, v, s = 1, title = 'SPEED'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
    <circle r={128} fill={CARD} />
    {[...Array(9)].map((_, i) => (
      <rect key={i} x={-4} y={-116} width={8} height={i % 2 ? 14 : 24} fill={INK} stroke="none" transform={`rotate(${-120 + i * 30})`} />
    ))}
    <path d="M69 -79A105 105 0 0 1 91 52" stroke="#e0457c" strokeWidth={13} fill="none" />
    <g transform={`rotate(${-120 + v * 240})`}>
      <path d="M-9 16L0 -92L9 16Z" fill={ROSE} strokeWidth={4} />
    </g>
    <circle r={14} fill={GOLDY} strokeWidth={5} />
    <Txt x={0} y={78} s={30} c={INK}>
      {title}
    </Txt>
  </g>
);
export const Compass: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
    <circle r={128} fill={CARD} />
    {['N', 'E', 'S', 'W'].map((n, i) => (
      <Txt key={n} x={Math.sin((i * Math.PI) / 2) * 98} y={-Math.cos((i * Math.PI) / 2) * 98 + 13} s={36} c={n === 'N' ? ROSE : INK}>
        {n}
      </Txt>
    ))}
    <g transform={`rotate(${a})`} strokeLinejoin="round">
      <path d="M0 -78L26 34L0 16L-26 34Z" fill="#3f9fe0" strokeWidth={5} />
    </g>
  </g>
);
export const Tick: React.FC<{t: number; a: number; x: number; y: number; s?: number}> = ({t, a, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s * popIn(t, a)})`}>
    <circle r={46} fill="#2fae5c" stroke="#fff" strokeWidth={8} />
    <path d="M-20 2L-6 18L22 -16" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
/** a cloud made of round lumps, for towers that grow */
export const Cloud: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; o?: number; n?: number}> = ({t, x, y, s = 1, seed = 0, o = 1, n = 9}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {[0, 1, 2].map((k) => (
      <g key={k} fill={['#b9cfec', '#e4eefb', '#ffffff'][k]}>
        {[...Array(n)].map((_, i) => {
          const u = (i + 0.5) / n - 0.5,
            r = 62 + 46 * rnd(i * 3 + seed) - Math.abs(u) * 40;
          return <circle key={i} cx={u * 440 - k * 8} cy={-(0.25 - u * u) * 330 * (0.6 + 0.8 * rnd(i + seed)) - k * 14 + sn(t, 5, rnd(i)) * 4} r={r * (1 - k * 0.1)} />;
        })}
        <rect x={-240 + k * 14} y={-54 - k * 12} width={480 - k * 40} height={84 - k * 14} rx={42} />
      </g>
    ))}
  </g>
);
/** a round window that opens on another shot */
export const Iris: React.FC<{id: string; t: number; a: number; x?: number; y?: number; c?: string; d?: number; children: any}> = ({id, t, a, x = 960, y = 540, c = '#ffffff', d = 0.5, children}) => {
  if (t < a) return null;
  const p = pr(t, a, a + d, eio),
    r = p * 2250;
  if (p >= 1) return <g>{children}</g>;
  return (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={r} />
      </clipPath>
      <circle cx={x} cy={y} r={r + 46} fill={c} />
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};
/** the wall map on an easel, 1180 x 700 inside; children sit on the paper. Its own small chart, so it always matches the big one */
export const WallMap: React.FC<{t: number; x: number; y: number; s?: number; v: MView; children?: any; id: string; a?: number}> = ({t, x, y, s = 1, v, children, id, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M-420 330L-520 720M420 330L520 720" stroke="#7a4a1c" strokeWidth={30} strokeLinecap="round" />
    <rect x={-606} y={-356} width={1236} height={760} rx={14} fill="#28406a" opacity={0.2} />
    <rect x={-618} y={-378} width={1236} height={756} rx={14} fill="url(#lWood)" stroke="#6b4320" strokeWidth={6} />
    <clipPath id={id}>
      <rect x={-590} y={-350} width={1180} height={700} />
    </clipPath>
    <g clipPath={`url(#${id})`}>
      <g transform="translate(-960 -540)">
        <Chart t={t} v={v} note={null}>
          {children}
        </Chart>
      </g>
    </g>
    <rect x={-590} y={-350} width={1180} height={700} fill="none" stroke="#6b4320" strokeWidth={5} />
  </g>
);

/* ---------------------------------------------------------------- the merry-go-round */
const Horse: React.FC<{c: string}> = ({c}) => (
  <g stroke={INK} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-52 20L-74 56L-60 66M-40 26L-30 62L-14 60M34 22L62 46L78 34M22 26L34 64L50 62" fill="none" stroke={INK} strokeWidth={19} />
    <path d="M-52 20L-74 56L-60 66M-40 26L-30 62L-14 60M34 22L62 46L78 34M22 26L34 64L50 62" fill="none" stroke="#fdf3e2" strokeWidth={11} />
    <path d="M-62 -4Q-96 -10 -94 36Q-80 30 -74 12Z" fill={c} />
    <path d="M-64 0Q-62 -28 -20 -26Q14 -22 30 -40Q38 -78 62 -88L68 -102L78 -88Q104 -72 108 -50Q100 -36 82 -46Q70 -40 66 -16Q60 32 10 30Q-60 36 -64 0Z" fill="url(#gHorse)" />
    <path d="M30 -38Q28 -84 62 -96Q50 -70 54 -52Q46 -30 30 -38Z" fill={c} />
    <circle cx={80} cy={-68} r={4.5} fill={INK} stroke="none" />
    <path d="M-34 -28Q-10 -14 18 -30L14 6Q-10 14 -32 6Z" fill={c} />
    <path d="M-34 -28Q-10 -14 18 -30" stroke="#ffcf4a" strokeWidth={6} fill="none" />
  </g>
);
const HC = ['#e0457c', '#2fae9c', '#f2a02c', '#5a7fd8', '#e0457c', '#2fae9c'];
/** seen from the side; x, y = middle of the deck. `a` = how far it has turned, in degrees; anticlockwise from above, so the near side goes to the right */
export const Carousel: React.FC<{t: number; x: number; y: number; s?: number; a: number; children?: any; front?: boolean}> = ({t, x, y, s = 1, a, children, front = true}) => {
  const H = [...Array(6)].map((_, i) => {
    const g = (a + i * 60) / D;
    return {i, x: Math.sin(g) * 430, z: Math.cos(g)};
  });
  const horse = (h: (typeof H)[0]) => {
    const yy = h.z * 74,
      k = 0.86 + 0.2 * h.z,
      up = sn(t, 2.2, h.i * 0.17) * 24;
    return (
      <g key={h.i} transform={`translate(${h.x} ${yy})`}>
        <rect x={-6} y={-560} width={12} height={560} fill="url(#lGold)" stroke="#8a5a12" strokeWidth={3} />
        <g transform={`translate(0 ${-150 + up}) scale(${(h.z > 0 ? 1 : -1) * k * 1.22} ${k * 1.22})`}>
          <Horse c={HC[h.i]} />
        </g>
      </g>
    );
  };
  const stripes = [...Array(16)].map((_, i) => {
    const g0 = (a + i * 22.5) / D,
      g1 = (a + (i + 1) * 22.5) / D;
    if (Math.cos((g0 + g1) / 2) < -0.05) return null;
    const x0 = Math.sin(g0) * 560,
      x1 = Math.sin(g1) * 560,
      y0 = Math.max(0, Math.cos(g0)) * 60,
      y1 = Math.max(0, Math.cos(g1)) * 60;
    return (
      <g key={i} stroke="#8a5a12" strokeWidth={3} strokeLinejoin="round">
        <path d={`M0 -790L${x0} ${-590 + y0}L${x1} ${-590 + y1}Z`} fill={i % 2 ? '#fffaf0' : '#ffcf4a'} />
        <path d={`M${x0} ${-590 + y0}Q${(x0 + x1) / 2} ${-520 + (y0 + y1) / 2} ${x1} ${-590 + y1}Z`} fill={i % 2 ? '#ffcf4a' : '#fffaf0'} />
      </g>
    );
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={120} rx={640} ry={96} fill="#2c4a2a" opacity={0.2} />
      <path d="M-580 0V46A580 100 0 0 0 580 46V0Z" fill="url(#lGold)" stroke="#8a5a12" strokeWidth={5} />
      <ellipse rx={580} ry={100} fill="url(#lCream)" stroke="#8a5a12" strokeWidth={5} />
      {[...Array(24)].map((_, i) => {
        const g = (a + i * 15) / D;
        return Math.cos(g) > 0 ? <circle key={i} cx={Math.sin(g) * 580} cy={Math.cos(g) * 100 + 24} r={9} fill="#fff" stroke="#8a5a12" strokeWidth={3} /> : null;
      })}
      <rect x={-60} y={-600} width={120} height={600} fill="url(#lCream)" stroke="#8a5a12" strokeWidth={5} />
      {[...Array(3)].map((_, i) => (
        <path key={i} d={`M-60 ${-120 - i * 170}Q0 ${-180 - i * 170} 60 ${-120 - i * 170}`} stroke="#f2b632" strokeWidth={9} fill="none" />
      ))}
      {H.filter((h) => h.z <= 0).map(horse)}
      {children}
      {front && H.filter((h) => h.z > 0).sort((p, q) => p.z - q.z).map(horse)}
      {stripes}
      <circle cy={-804} r={20} fill="url(#gGold)" stroke="#8a5a12" strokeWidth={4} />
      <path d={cloth(t, 90, 34, 6, -8, 10, 1.1)} transform="translate(0 -844)" fill="#e0457c" stroke={INK} strokeWidth={3} />
      <path d="M0 -800V-870" stroke="#8a5a12" strokeWidth={6} />
    </g>
  );
};
/** a person seen from above, arms forward; `a` turns the way they face (0 = down the screen) */
export const Above: React.FC<{x: number; y: number; a?: number; s?: number; who: 'kav' | 'groom' | 'aunt'; reach?: number}> = ({x, y, a = 0, s = 1, who, reach = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 46} 4L${d * 34} ${10 + 62 * reach}`} stroke={INK} strokeWidth={33} />
        <path d={`M${d * 46} 4L${d * 34} ${10 + 62 * reach}`} stroke={who === 'kav' ? '#2d7fc4' : who === 'groom' ? '#fbf3dc' : '#8a5fc0'} strokeWidth={23} />
        <circle cx={d * 33} cy={20 + 66 * reach} r={13} fill="#de9a62" />
      </g>
    ))}
    <ellipse rx={64} ry={32} fill={who === 'kav' ? '#2d7fc4' : who === 'groom' ? '#fbf3dc' : '#8a5fc0'} />
    {who === 'kav' && <path d="M-8 -18Q-34 -66 -4 -84Q14 -60 10 -18Z" fill="#20202a" />}
    <circle cy={6} r={33} fill="#20202a" />
    <path d="M-10 36Q0 48 10 36Z" fill="#de9a62" strokeWidth={4} />
    <path d="M-20 -8Q0 -20 18 -6" stroke="#555a70" strokeWidth={4} fill="none" />
    {who === 'kav' && <circle cy={-24} r={7} fill="#fff" strokeWidth={3} />}
  </g>
);
/** the deck from above, with the roof taken off; `a` = degrees it has turned (anticlockwise), R = radius */
export const Deck: React.FC<{a: number; R: number}> = ({a, R}) => (
  <g transform={`rotate(${-a})`} stroke="#8a5a12" strokeWidth={5} strokeLinejoin="round">
    <circle r={R + 26} fill="url(#lGold)" />
    <circle r={R} fill="#fdf0d6" />
    {[...Array(12)].map((_, i) => (
      <path key={i} d={`M0 0L${Math.sin((i * 30) / D) * R} ${Math.cos((i * 30) / D) * R}A${R} ${R} 0 0 0 ${Math.sin(((i + 1) * 30) / D) * R} ${Math.cos(((i + 1) * 30) / D) * R}Z`} fill={i % 2 ? '#fff8e6' : '#ffe2a0'} strokeWidth={3} />
    ))}
    {[...Array(24)].map((_, i) => (
      <circle key={i} cx={Math.sin((i * 15) / D) * (R + 13)} cy={Math.cos((i * 15) / D) * (R + 13)} r={8} fill="#fff" strokeWidth={3} />
    ))}
    {[...Array(6)].map((_, i) => (
      <g key={i} transform={`rotate(${30 + i * 60}) translate(0 ${R * 0.68}) rotate(0)`} stroke={INK} strokeWidth={4}>
        <path d="M-66 0Q-70 -22 -30 -22H34Q48 -14 84 -14Q100 0 84 14Q48 14 34 22H-30Q-70 22 -66 0Z" fill="url(#gHorse)" transform="scale(1 1)" />
        <rect x={-20} y={-24} width={36} height={48} rx={8} fill={HC[i]} />
        <path d="M36 0H78" stroke={HC[i]} strokeWidth={10} />
        <path d="M-66 0L-92 6" stroke={HC[i]} strokeWidth={10} />
        <circle r={7} fill="#ffcf4a" />
      </g>
    ))}
  </g>
);
/** the lawn from above, with the aunt's sunshade, chair and teacup. Turned as a whole when the camera rides on the deck */
export const Garden: React.FC<{t: number; a?: number; cup?: number}> = ({t, a = 0, cup = 0}) => (
  <g transform={`rotate(${a})`}>
    <circle r={2300} fill="#a8d86a" />
    {[...Array(9)].map((_, i) => (
      <rect key={i} x={-2300} y={-2200 + i * 520} width={4600} height={260} fill="#b9e47c" />
    ))}
    {[...Array(60)].map((_, i) => {
      const g = rnd(i) * 6.28,
        r = 640 + rnd(i * 3) * 1200;
      return <circle key={i} cx={Math.cos(g) * r} cy={Math.sin(g) * r} r={9} fill={['#fff', '#ffd95e', '#ff9dbf'][i % 3]} stroke="#5a9a3a" strokeWidth={3} />;
    })}
    {[...Array(13)].map((_, i) => {
      const g = i * 0.483 + 0.25,
        r = 980 + rnd(i) * 200;
      return (
        <g key={i} transform={`translate(${Math.cos(g) * r} ${Math.sin(g) * r})`} stroke="#3f7a34" strokeWidth={5}>
          {[0, 1, 2, 3, 4].map((k) => (
            <circle key={k} cx={Math.cos(k * 1.26) * 62} cy={Math.sin(k * 1.26) * 62} r={70} fill={i % 3 ? '#6fb44c' : '#f59ab8'} />
          ))}
          <circle r={62} fill={i % 3 ? '#8ccc5a' : '#ffc0d4'} stroke="none" />
        </g>
      );
    })}
    <g transform="translate(0 640)">{cup > -1 && <Teacup t={t} x={0} y={0} plop={cup} />}</g>
    <g transform="translate(270 690)">
      <Above x={-20} y={0} a={-70} s={0.9} who="aunt" reach={0.5} />
      <g transform={`rotate(${sn(t, 6) * 4})`} stroke="#a8412f" strokeWidth={5}>
        {[...Array(8)].map((_, i) => (
          <path key={i} d={`M64 20L${64 + Math.cos((i * 45) / D) * 150} ${20 + Math.sin((i * 45) / D) * 150}Q${64 + Math.cos((i * 45 + 22.5) / D) * 164} ${20 + Math.sin((i * 45 + 22.5) / D) * 164} ${64 + Math.cos((i * 45 + 45) / D) * 150} ${20 + Math.sin((i * 45 + 45) / D) * 150}Z`} fill={i % 2 ? '#fff' : '#ff7f6a'} />
        ))}
        <circle cx={64} cy={20} r={10} fill="#ffcf4a" />
      </g>
    </g>
  </g>
);
export const Teacup: React.FC<{t: number; x: number; y: number; plop?: number}> = ({x, y, plop = 0}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
    <circle r={66} fill="#eaf4ff" />
    <circle r={54} fill="none" stroke="#7ab4e8" strokeWidth={5} />
    <path d="M36 -10Q74 -22 72 6Q68 26 34 14" fill="none" strokeWidth={12} />
    <circle r={40} fill="#fff" />
    <circle r={31} fill="#d98a44" strokeWidth={3} />
    {plop > 0 && plop < 1 && <circle r={12 + plop * 40} fill="none" stroke="#fff" strokeWidth={6 * (1 - plop)} />}
    {plop > 0 &&
      plop < 1 &&
      [...Array(7)].map((_, i) => <circle key={i} cx={Math.cos(i * 0.9) * (20 + plop * 70)} cy={Math.sin(i * 0.9) * (20 + plop * 70)} r={8 * (1 - plop)} fill="#d98a44" strokeWidth={2} />)}
  </g>
);
export const Play: React.FC<{x: number; y: number; r?: number; a?: number}> = ({x, y, r = 24, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={5}>
    <circle r={r} fill="#ff5a5a" />
    <path d={`M${-r} 0Q0 ${-r * 0.7} ${r} 0M${-r} 0Q0 ${r * 0.7} ${r} 0`} stroke="#fff" strokeWidth={6} fill="none" />
    <circle r={r} fill="none" />
  </g>
);
/** sun that falls through a place */
export const Sun: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 520, o = 0.55}) => <Glow x={x} y={y} r={r} c="#fff2b0" o={o} />;
export {Place, type View, mixc};
