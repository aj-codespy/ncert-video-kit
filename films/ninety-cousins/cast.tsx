// The cast of this film. Tia, Leela, Bunty, the manager and the chef are painted (pictures.json); their faces, and everyone else, are drawn here so they can act.
import React from 'react';
import {Pic, back, blink, cl, fly, fontFamily, mix, pr, rnd, sn, type P, type View} from '@kit';
import art from '@film/data/art.json';

export const K = '#3a1a10', // the dark outline of the paintings
  COBALT = '#2459b8',
  PURPLE = '#7b45a0',
  MUSTARD = '#dba22c',
  CORAL = '#ef5d55',
  PINK = '#f26ea6',
  CREAM = '#fff8e8',
  GOLD = '#ffc93a',
  NAVY = '#17305f',
  SKIN = '#d99762';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 1 between a and b, with soft ends */
export const during = (t: number, a: number, b: number, d = 0.25) => pr(t, a, a + d) * (1 - pr(t, b - d, b));
/** a quick hop: 0 .. 1 .. 0 */
export const hop = (t: number, a: number, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));
/** falls from above, squashes, settles: 0 = up, 1 = down */
export const drop = (t: number, a: number, d = 0.45) => {
  const p = cl((t - a) / d);
  return p < 0.7 ? (p / 0.7) ** 2 : 1 - Math.sin(((p - 0.7) / 0.3) * Math.PI) * 0.06;
};
export const lerp = (a: P, b: P, p: number): P => [mix(a[0], b[0], p), mix(a[1], b[1], p)];

/* ---- camera: stays inside the painting, so that drawn things stay nailed to it ---- */
export const fix = (v: View): View => {
  const z = Math.max(1.03, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y), r: 0};
};
export const cam = (t: number, stops: [number, number, number, number][], drift = 0.8) => fix(fly(t, stops, drift));

export const G: React.FC<{x?: number; y?: number; s?: number; sx?: number; sy?: number; a?: number; o?: number; children?: any}> = ({x = 0, y = 0, s = 1, sx = 1, sy = 1, a = 0, o = 1, children}) =>
  s === 0 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * sx} ${s * sy})`} opacity={o}>
      {children}
    </g>
  );

/* ---- faces of the painted people ---- */
export type Feel = 'calm' | 'happy' | 'grin' | 'laugh' | 'shock' | 'sly' | 'bliss' | 'worry' | 'keen' | 'cross' | 'open' | 'sad';
export type Pose = 'hope' | 'gasp' | 'idea' | 'pot' | 'cheer' | 'judge' | 'reign' | 'bell' | 'sneak' | 'boss' | 'watch' | 'serve';
/** eyes: x, y, half width, half height; mouth: x, y, width; side = seen exactly from the side, looking right */
type Head = {eyes: [number, number, number, number][]; mouth: [number, number, number]; tilt?: number; side?: 1; brow: string; skin: string; cheek: P[]; lady?: boolean};
const tia = {brow: '#1d1714', skin: '#dc9962'},
  leela = {brow: '#1d1714', skin: '#d79867', lady: true},
  bunty = {brow: '#1d1714', skin: '#d7945f'},
  chef = {brow: '#1d1714', skin: '#d39466'};
/** at = the point between the feet, feet = half the width of the shadow, k = size (Tia is a child: chest-high beside the adults) */
const POSE: Record<Pose, {at: P; feet: number; k: number; head: Head}> = {
  hope: {at: [181, 1036], feet: 110, k: 0.84, head: {...tia, eyes: [[150, 186, 15, 20], [212, 186, 15, 20]], mouth: [181, 231, 30], cheek: [[126, 214], [236, 214]]}},
  gasp: {at: [219, 1108], feet: 210, k: 0.84, head: {...tia, eyes: [[190, 184, 15, 20], [250, 184, 15, 20]], mouth: [220, 232, 28], cheek: [[180, 218], [260, 218]]}},
  idea: {at: [250, 1140], feet: 170, k: 0.84, head: {...tia, eyes: [[224, 190, 15, 20], [281, 190, 12, 19]], mouth: [257, 237, 30], tilt: 2, cheek: [[202, 220], [298, 220]]}},
  pot: {at: [250, 1100], feet: 230, k: 0.84, head: {...tia, side: 1, eyes: [[306, 164, 10, 19]], mouth: [337, 214, 28], cheek: [[288, 202]]}},
  cheer: {at: [350, 1080], feet: 180, k: 0.84, head: {...tia, eyes: [[330, 196, 15, 20], [394, 196, 15, 20]], mouth: [361, 242, 34], tilt: 2, cheek: [[308, 226], [416, 226]]}},
  judge: {at: [290, 1316], feet: 160, k: 1, head: {brow: '#8b8780', skin: '#da9b6a', lady: true, eyes: [[264, 166, 13, 16], [324, 166, 13, 16]], mouth: [294, 214, 30], cheek: [[244, 194], [344, 194]]}},
  reign: {at: [371, 1136], feet: 190, k: 1, head: {...leela, eyes: [[341, 160, 13, 17], [402, 160, 13, 17]], mouth: [371, 207, 30], cheek: [[320, 189], [422, 189]]}},
  bell: {at: [280, 1282], feet: 200, k: 1, head: {...leela, eyes: [[228, 188, 9, 16], [276, 188, 13, 17]], mouth: [247, 238, 28], cheek: [[296, 216]]}},
  sneak: {at: [330, 1250], feet: 310, k: 1, head: {...bunty, eyes: [[350, 150, 13, 16], [397, 150, 9, 15]], mouth: [377, 201, 30], cheek: [[332, 180]]}},
  boss: {at: [220, 1160], feet: 110, k: 1, head: {...bunty, eyes: [[174, 164, 13, 16], [232, 164, 13, 16]], mouth: [203, 214, 32], cheek: [[152, 194], [254, 194]]}},
  watch: {at: [300, 1326], feet: 200, k: 1, head: {...chef, eyes: [[262, 224, 13, 16], [320, 224, 13, 16]], mouth: [291, 276, 32], cheek: [[242, 252], [340, 252]]}},
  serve: {at: [330, 1310], feet: 300, k: 1, head: {...chef, side: 1, eyes: [[336, 206, 10, 16]], mouth: [366, 266, 26], cheek: [[318, 246]]}},
};
const BROW: Record<Feel, [number, number]> = {calm: [0, 2], happy: [4, 5], grin: [6, 6], laugh: [6, 5], shock: [13, 5], sly: [-2, -9], bliss: [3, 7], worry: [3, 17], keen: [-4, -5], cross: [-7, -17], open: [6, 4], sad: [1, 19]};
const INKR = '#6b1f2c';
const FaceOn: React.FC<{t: number; h: Head; feel: Feel; lx: number; ly: number; seed: number; wide?: number; shut?: number}> = ({t, h, feel, lx, ly, seed, wide = 1, shut = 0}) => {
  const [bx, by] = BROW[feel],
    closed = feel === 'laugh' || feel === 'bliss',
    bl = closed ? 1 : Math.max(shut, blink(t, seed)),
    lid = feel === 'sly' ? 0.4 : feel === 'cross' ? 0.24 : feel === 'keen' ? 0.14 : feel === 'sad' ? 0.2 : 0,
    big = feel === 'shock' ? 1.16 : 1,
    [mx, my, mw] = h.mouth,
    near = Math.max(...h.eyes.map((e) => e[2]));
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {h.cheek.map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={14} ry={8.5} fill="#ee5a48" opacity=".26" />
      ))}
      <g transform={`rotate(${h.tilt || 0} ${h.eyes[0][0]} ${h.eyes[0][1]})`}>
        {h.eyes.map(([x, y, rx, ry], i) => {
          const d = h.side ? 1 : i ? 1 : -1,
            w = rx * big,
            H = ry * big,
            id = `ey${x}_${y}_${Math.round(H * 10)}`,
            tilt = h.side ? -by : by * d,
            px = lx * w * 0.42,
            py = ly * H * 0.4;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              {bl > 0.85 ? (
                <path d={closed ? `M${-w} 3Q0 ${-H * 0.75} ${w} 3` : `M${-w} 0Q0 ${H * 0.5} ${w} 0`} stroke="#1d1714" strokeWidth={5} fill="none" />
              ) : (
                <>
                  <clipPath id={id}>
                    <ellipse rx={w} ry={H} />
                  </clipPath>
                  <g clipPath={`url(#${id})`}>
                    <rect x={-w} y={-H} width={2 * w} height={2 * H} fill="#fffaf0" />
                    <ellipse cx={px} cy={py} rx={Math.min(w * 0.72, near * (feel === 'shock' ? 0.45 : 0.66))} ry={H * (feel === 'shock' ? 0.46 : 0.66)} fill="#2a1710" />
                    <circle cx={px + 3.4} cy={py - 5} r={3.8} fill="#fff" />
                    <rect x={-w * 2} y={-H * 3} width={w * 4} height={H * 2 + 2 * H * Math.max(lid, bl)} fill={h.skin} transform={`rotate(${feel === 'cross' || feel === 'sly' || feel === 'sad' ? tilt * 0.6 : 0})`} />
                    {feel === 'happy' || feel === 'grin' ? <ellipse cy={H * 1.62} rx={w * 1.6} ry={H * 0.86} fill={h.skin} /> : null}
                  </g>
                  <path d={`M${-w - 1} ${-H * 0.2 + lid * H * 1.2}Q0 ${-H * (1.42 - lid * 1.3)} ${w + 1} ${-H * 0.2 + lid * H * 1.2}`} stroke="#1d1714" strokeWidth={4.6} fill="none" />
                  {h.lady && <path d={`M${d * w} ${-H * 0.25}l${d * 8} -7`} stroke="#1d1714" strokeWidth={4} />}
                </>
              )}
              <path d={`M${-w - 4} ${-H - 7}Q0 ${-H - 17} ${w + 4} ${-H - 7}`} transform={`translate(0 ${-bx}) rotate(${tilt} 0 ${-H - 9})`} stroke={h.brow} strokeWidth={h.lady ? 6.5 : 8} fill="none" />
            </g>
          );
        })}
      </g>
      <g transform={`translate(${mx} ${my}) rotate(${h.tilt || 0}) scale(${mw / 32})`}>
        {h.side ? (
          feel === 'grin' || feel === 'laugh' || feel === 'open' ? (
            <g>
              <path d="M2 -7Q-14 0 -32 -10Q-30 17 -10 18Q1 16 2 -7Z" fill="#7a1530" stroke={INKR} strokeWidth={4} />
              <path d="M0 -5Q-14 2 -29 -8L-28 0Q-12 8 0 3Z" fill="#fff" />
            </g>
          ) : feel === 'shock' ? (
            <ellipse cx={-10} cy={4} rx={9} ry={13} fill="#7a1530" />
          ) : (
            <path d={feel === 'worry' || feel === 'sad' ? 'M1 7Q-10 -7 -26 6' : feel === 'keen' ? 'M1 1L-22 -1' : feel === 'cross' ? 'M1 6Q-10 -4 -24 3' : 'M1 -2Q-9 13 -28 -3'} stroke={INKR} strokeWidth={5.5} fill="none" />
          )
        ) : feel === 'open' ? (
          <g transform={`scale(1 ${0.25 + 0.75 * wide})`}>
            <path d="M-17 -9Q0 -17 17 -9Q20 20 0 23Q-20 20 -17 -9Z" fill="#7a1530" stroke={INKR} strokeWidth={4} />
            <path d="M-13 -8Q0 -13 13 -8L12 -2Q0 -6 -12 -2Z" fill="#fff" />
            <ellipse cy={16} rx={9} ry={5} fill="#ff7f86" />
          </g>
        ) : feel === 'grin' || feel === 'laugh' ? (
          <g>
            <path d="M-24 -8Q0 2 24 -8Q21 20 0 21Q-21 20 -24 -8Z" fill="#7a1530" stroke={INKR} strokeWidth={4} />
            <path d="M-21 -6Q0 4 21 -6L18 3Q0 10 -18 3Z" fill="#fff" />
          </g>
        ) : feel === 'shock' ? (
          <ellipse cy={3} rx={9} ry={12} fill="#7a1530" stroke={INKR} strokeWidth={3} />
        ) : (
          <path
            d={feel === 'worry' ? 'M-17 6Q-8 -6 0 1Q8 8 17 -1' : feel === 'keen' ? 'M-14 1H14' : feel === 'cross' ? 'M-17 7Q0 -8 17 7' : feel === 'sad' ? 'M-13 6Q0 -5 13 6' : feel === 'sly' ? 'M-15 4Q4 10 19 -6' : feel === 'calm' ? 'M-14 -1Q0 8 14 -1' : 'M-19 -4Q0 14 19 -4'}
            stroke={INKR}
            strokeWidth={5.5}
            fill="none"
          />
        )}
      </g>
    </g>
  );
};
const dimOf = (id: string) => (art as any)[id] as [number, number];
/** x, y = the point between the feet; gh = how tall the manager would stand here, everybody shares this scale; behind / children are drawn in picture pixels */
export const Actor: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; feel?: Feel; lx?: number; ly?: number; flip?: boolean; a?: number; sq?: number; wide?: number; shut?: number; shadow?: boolean; children?: any; behind?: any; o?: number; seed?: number}> = ({
  t, id, x, y, gh, feel = 'calm', lx = 0, ly = 0, flip, a = 0, sq = 0, wide, shut, shadow = true, children, behind, o = 1, seed,
}) => {
  if (o <= 0) return null;
  const p = POSE[id],
    s = (gh / 1335) * p.k,
    k = 1 + sn(t, 2.7, (id.length * 0.37) % 1) * 0.004;
  return (
    <g opacity={o}>
      {shadow && <ellipse cx={x} cy={y - 4 * s} rx={p.feet * s * 1.15} ry={p.feet * s * 0.15} fill="#5a4530" opacity=".22" />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -s : s) * (1 + sq * 0.08)} ${s * k * (1 - sq * 0.1)}) translate(${-p.at[0]} ${-p.at[1]})`}>
        {behind}
        {id === 'hope' && <path d="M70 380H90V520H60ZM274 380H292L300 520H278Z" fill="#c8433f" />}
        <Pic id={id} x={0} y={0} w={dimOf(id)[0]} />
        <FaceOn t={t} h={p.head} feel={feel} lx={lx * (flip ? -1 : 1)} ly={ly} seed={seed ?? id.charCodeAt(0) * 0.31} wide={wide} shut={shut} />
        {children}
      </g>
    </g>
  );
};
/** where a pixel of someone's picture is in the world: hands, mostly */
export const spot = (id: Pose, x: number, y: number, gh: number, px: P, flip = false): P => {
  const p = POSE[id],
    s = (gh / 1335) * p.k;
  return [x + (flip ? -1 : 1) * (px[0] - p.at[0]) * s, y + (px[1] - p.at[1]) * s];
};
export const HAND = {tip: [483, 14] as P, near: [500, 520] as P, far: [590, 425] as P, palm: [52, 270] as P, low: [470, 780] as P, staff: [55, 335] as P, pull: [45, 55] as P, down: [600, 720] as P, fistA: [470, 355] as P, fistB: [585, 340] as P, tray: [620, 236] as P, head: [371, 10] as P};

/* ---- hands and arms drawn in code ---- */
const SK = ['#d99762', '#c98650', '#e2a878', '#b87645', '#d08d58'];
/** an open hand; the wrist is at 0,0 and the fingers point up */
export const Hand: React.FC<{x?: number; y?: number; s?: number; a?: number; skin?: string; fist?: boolean; flip?: boolean}> = ({x = 0, y = 0, s = 1, a = 0, skin = SKIN, fist, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={K} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    {fist ? (
      <>
        <path d="M-20 6Q-32 -22 -22 -44Q0 -56 24 -44Q34 -20 20 6Z" fill={skin} />
        <path d="M-9 -47V-24M4 -49V-24M16 -46V-24M-22 -22Q0 -14 22 -24" fill="none" strokeWidth={3.4} />
      </>
    ) : (
      <>
        <path d="M-16 6L-22 -24Q-44 -40 -40 -50Q-32 -54 -20 -40L-22 -74Q-18 -82 -11 -74L-7 -50L-6 -86Q0 -94 6 -86L6 -50L12 -80Q19 -86 23 -78L18 -44L28 -62Q36 -66 37 -56L22 -14L16 6Z" fill={skin} />
        <path d="M-10 -22Q4 -30 14 -18" fill="none" strokeWidth={3} opacity=".6" />
      </>
    )}
  </g>
);
/** a whole arm standing up from below; 0,0 is the elbow end, `l` its length */
export const Arm: React.FC<{x: number; y: number; l?: number; s?: number; a?: number; c?: string; skin?: string; fist?: boolean; flip?: boolean}> = ({x, y, l = 200, s = 1, a = 0, c = '#6db5e0', skin = SKIN, fist, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d={`M-20 0L-15 ${-l}H15L20 0Z`} fill={skin} stroke={K} strokeWidth={4.5} />
    <Hand y={-l} skin={skin} fist={fist} flip={flip} />
    <path d={`M-32 0L-24 ${-l * 0.62}H24L32 0Z`} fill={c} stroke={K} strokeWidth={5} />
    <path d={`M-26 ${-l * 0.66}H26V${-l * 0.56}H-26Z`} fill="#fff" stroke={K} strokeWidth={4} />
    <path d={`M12 0L10 ${-l * 0.55}H22L30 0Z`} fill="#000" opacity=".1" />
  </g>
);

/* ---- the crowd, seen from behind ---- */
export const CLOTH = ['#3aa89a', '#8fcdb0', '#79bde6', '#f3dcae', '#a9b85a', '#c96a4a', '#6f8bb0', '#e9eef2'];
/** one cousin from behind; 0,0 is the bottom middle; up = arm raised 0..1 */
export const Back: React.FC<{t: number; x: number; y: number; s?: number; i: number; up?: number; a?: number; look?: number; sleep?: number; what?: any}> = ({t, x, y, s = 1, i, up = 0, a = 0, look = 0, sleep = 0, what}) => {
  const c = CLOTH[(i * 5 + 2) % 8],
    skin = SK[(i * 3) % 5],
    h = i % 8,
    hair = i % 11 === 5 ? '#9a9691' : i % 5 === 3 ? '#3d2418' : '#1f1a1a',
    side = i % 2 ? 1 : -1,
    bob = sn(t, 2.6 + rnd(i), rnd(i * 3)) * 3,
    st = {stroke: K, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${a}) scale(${s})`} {...st}>
      {up > 0 && (
        <g transform={`translate(${side * 88} ${mix(120, -70, up)}) rotate(${side * 7 + sn(t, 1.3, rnd(i)) * 3})`}>
          <Arm x={0} y={0} l={210} c={c} skin={skin} flip={side < 0} />
          {what && <g transform="translate(0 -318)">{what}</g>}
        </g>
      )}
      <path d="M-30 -120H30V-90H-30Z" fill={skin} />
      <path d="M-126 60Q-134 -70 -78 -92Q-34 -106 0 -104Q34 -106 78 -92Q134 -70 126 60Z" fill={c} />
      <path d="M-126 60Q-134 -70 -78 -92L-60 -94Q-104 -50 -98 60Z" fill="#fff" opacity=".2" stroke="none" />
      <path d="M-34 -103Q0 -84 34 -103" fill="none" strokeWidth={4} />
      <g transform={`translate(${look * 10} ${-162 + sleep * 40}) rotate(${look * 6 + sleep * side * 26})`}>
        <ellipse cx={-56} cy={8} rx={11} ry={16} fill={skin} />
        <ellipse cx={56} cy={8} rx={11} ry={16} fill={skin} />
        {h === 0 && <path d="M-60 26Q-74 -62 0 -68Q74 -62 60 26Q30 48 0 46Q-30 48 -60 26Z" fill={hair} />}
        {h === 1 && (
          <>
            <circle cy={-70} r={30} fill={hair} />
            <path d="M-56 22Q-70 -62 0 -66Q70 -62 56 22Q0 50 -56 22Z" fill={hair} />
          </>
        )}
        {h === 2 && <path d="M-62 70Q-80 -64 0 -70Q80 -64 62 70Q0 92 -62 70Z" fill={hair} />}
        {h === 3 && (
          <>
            <path d="M-56 18Q-70 -62 0 -66Q70 -62 56 18Q0 52 -56 18Z" fill={hair} />
            <path d="M-13 30Q-20 70 -8 124H8Q20 70 13 30Z" fill={hair} />
            <path d="M-14 58H14M-13 84H13" strokeWidth={4} stroke="#7a5a4a" />
            <circle cy={108} r={11} fill="#fff" />
          </>
        )}
        {h === 4 && <path d="M-54 6Q-78 -30 -52 -48Q-44 -78 -10 -72Q18 -90 40 -64Q74 -52 58 -16Q64 0 54 10Q40 40 0 40Q-40 40 -54 6Z" fill={hair} />}
        {h === 5 && (
          <>
            <path d="M-56 18Q-70 -62 0 -66Q70 -62 56 18Q0 50 -56 18Z" fill={hair} />
            <circle cx={-52} cy={34} r={19} fill={hair} />
            <circle cx={52} cy={34} r={19} fill={hair} />
          </>
        )}
        {h === 6 && <path d="M-58 14Q-66 -60 -20 -70Q30 -92 64 -50Q66 -10 56 14Q34 34 0 34Q-34 34 -58 14Z" fill={hair} />}
        {h === 7 && (
          <>
            <path d="M-58 48Q-76 -62 0 -68Q76 -62 58 48Q0 66 -58 48Z" fill={hair} />
            <path d="M-60 -18Q0 -46 60 -18" stroke="#f3dcae" strokeWidth={10} fill="none" />
          </>
        )}
        <path d="M-34 -34Q-16 -54 10 -54" stroke="#fff" strokeWidth={7} opacity=".22" fill="none" />
      </g>
    </g>
  );
};
/** two rows of backs along the lower edge; up(i) = is that arm raised, 0..1 */
export const Crowd: React.FC<{t: number; y?: number; s?: number; n?: number; x0?: number; x1?: number; up?: (i: number) => number; look?: (x: number, i: number) => number; sleep?: number; lean?: number; seed?: number; rows?: number; what?: (i: number) => any}> = ({
  t, y = 1130, s = 1, n = 9, x0 = 40, x1 = 1880, up = () => 0, look = () => 0, sleep = 0, lean = 0, seed = 0, rows = 2, what,
}) => (
  <g>
    {[...Array(rows)].flatMap((_, r) =>
      [...Array(n + (r ? 1 : 0))].map((_, k) => {
        const i = r * 20 + k + seed,
          x = mix(x0, x1, (k + (r ? 0 : 0.5)) / n),
          q = r || rows === 1 ? 1 : 0.86;
        return <Back key={i} t={t} i={i} x={x} y={y - (q < 1 ? 70 * s : 0)} s={s * q} up={up(i)} look={look(x, i)} sleep={sleep} a={lean * (4 + rnd(i) * 3)} what={what?.(i)} />;
      }),
    )}
  </g>
);

/* ---- the five rich cousins: sunglasses, menu cards, ten hands, never a face ---- */
const FIVE_HAIR = ['M-60 22Q-74 -58 0 -62Q74 -58 60 22Q54 -14 8 -22Q-40 -14 -60 22Z', 'M-60 16Q-84 -34 -44 -48Q-24 -76 8 -64Q44 -70 54 -38Q80 -22 60 16Q50 -8 22 -4Q0 -22 -20 -6Q-48 -8 -60 16Z', 'M-64 96Q-84 -56 0 -62Q84 -56 64 96Q48 60 52 22Q46 -26 0 -34Q-46 -26 -52 22Q-48 60 -64 96Z', 'M-60 16Q-70 -46 -14 -54Q46 -76 64 -24L60 16Q50 -20 18 -18Q-30 -16 -60 16Z', 'M-60 20Q-74 -52 -26 -58Q-22 -96 12 -92Q34 -84 26 -58Q74 -50 60 20Q52 -22 0 -26Q-50 -20 -60 20Z'];
export const Rich: React.FC<{t: number; i: number; x: number; y: number; s?: number; card?: number; look?: number; a?: number; hands?: boolean}> = ({t, i, x, y, s = 1, card = 1, look = 0, a = 0, hands = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={K} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-122 330Q-126 120 -60 102H60Q126 120 122 330Z" fill={PINK} />
    <path d="M-122 330Q-126 120 -60 102H-40Q-88 150 -84 330Z" fill="#fff" opacity=".25" stroke="none" />
    <path d="M-22 60H22V112Q0 126 -22 112Z" fill={SK[i]} />
    <path d="M-56 -36Q-60 70 0 84Q60 70 56 -36Q50 -70 0 -72Q-50 -70 -56 -36Z" fill={SK[i]} />
    <path d={FIVE_HAIR[i]} transform={i === 2 ? 'translate(0 -30)' : 'translate(0 -34)'} fill={i === 3 ? '#5b3422' : '#1f1a1a'} />
    <g transform={`translate(${look * 7} 8)`}>
      <path d="M-56 -14H56" strokeWidth={7} />
      <path d={i % 2 ? 'M-52 -16H-6V6Q-8 24 -28 24Q-52 22 -52 -16ZM52 -16H6V6Q8 24 28 24Q52 22 52 -16Z' : 'M-54 -18L-6 -12Q-4 22 -28 22Q-50 22 -54 -18ZM54 -18L6 -12Q4 22 28 22Q50 22 54 -18Z'} fill="#231a38" />
      <path d={`M-42 ${-6 + sn(t, 3, i / 5) * 3}l16 -6M18 ${-6 + sn(t, 3, i / 5) * 3}l16 -6`} stroke="#fff" strokeWidth={5} opacity=".8" />
    </g>
    <g transform={`translate(0 ${(1 - card) * 290})`}>
      <rect x={-78} y={42} width={156} height={250} rx={10} fill="url(#nGold)" />
      <rect x={-68} y={52} width={136} height={230} rx={6} fill="#fff4f8" strokeWidth={3} />
      <rect x={-54} y={66} width={108} height={202} rx={4} fill="none" stroke={PINK} strokeWidth={4} />
      <path d="M-20 140Q-30 112 0 106Q30 112 20 140Q0 158 -20 140Z" fill="#5b3a2c" strokeWidth={4} />
      <path d="M-34 186H34M-24 208H24M-30 230H30" stroke="#d9a4bb" strokeWidth={7} />
      {hands && (
        <>
          <g transform="translate(-80 186) rotate(80)"><Hand s={0.62} skin={SK[i]} fist /></g>
          <g transform="translate(80 186) rotate(-80)"><Hand s={0.62} skin={SK[i]} fist flip /></g>
        </>
      )}
    </g>
  </g>
);
export const Five: React.FC<{t: number; x: number; y: number; s?: number; gap?: number; rise?: number; card?: number; look?: number; hands?: boolean}> = ({t, x, y, s = 1, gap = 206, rise = 1, card = 1, look = 0, hands}) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => (
      <Rich key={i} t={t} i={i} x={x + (i - 2) * gap * s} y={y + (1 - rise) * 420 * s + sn(t, 2.8) * 3} s={s} card={card} look={look} hands={hands} />
    ))}
  </g>
);

/* ---- ninety plates seen from above: nine tables of ten ---- */
export const TIA = 52,
  LEELA = 7,
  BUNTY = 34,
  MAN = 56;
export const isRich = (i: number) => i >= 60 && i < 65;
const PALE = ['#bcd9ea', '#cfe3c6', '#e8d9b8', '#d5cbe6', '#c7dfe0', '#ecd3c4'];
export const rimOf = (i: number) => (i === TIA ? CORAL : i === LEELA ? '#8a50b2' : i === BUNTY ? MUSTARD : isRich(i) ? PINK : PALE[(i * 7) % 6]);
export type PF = 'ok' | 'happy' | 'sad' | 'sleep' | 'oh' | 'none';
/** a plate from above; every plate is the same size, whoever it belongs to */
export const Plate: React.FC<{t: number; i: number; x: number; y: number; r?: number; f?: PF; lx?: number; ly?: number; a?: number; food?: any; o?: number; dim?: number; lit?: number}> = ({t, i, x, y, r = 30, f = 'ok', lx = 0, ly = 0, a = 0, food, o = 1, dim = 0, lit = 0}) => {
  const bl = f === 'sleep' ? 1 : blink(t, rnd(i) * 3),
    rim = rimOf(i),
    strong = i === TIA || i === LEELA || i === BUNTY || isRich(i);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 50})`} opacity={o}>
      {lit > 0 && <circle r={74} fill="#ffdf7a" opacity={0.55 * lit} />}
      <ellipse cx={3} cy={7} rx={51} ry={50} fill="#6b5238" opacity=".25" />
      <circle r={50} fill={rim} stroke={K} strokeWidth={4} />
      <circle r={strong ? 40 : 43} fill="#fffdf8" />
      <circle r={31} fill={dim ? '#e6e4e0' : '#f4f1ea'} />
      <path d="M-28 -24A37 37 0 0 1 4 -37" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
      {food}
      {f !== 'none' && (
        <g strokeLinecap="round">
          {isRich(i) ? (
            <path d="M-26 -12H26M-23 -12Q-23 6 -12 6Q-2 6 -3 -12ZM23 -12Q23 6 12 6Q2 6 3 -12Z" fill="#231a38" stroke="#231a38" strokeWidth={4} />
          ) : (
            [-1, 1].map((d) =>
              bl > 0.8 ? (
                <path key={d} d={`M${d * 13 - 7} -5q7 6 14 0`} stroke="#2a1710" strokeWidth={4} fill="none" />
              ) : (
                <ellipse key={d} cx={d * 13 + lx * 5} cy={-6 + ly * 5} rx={5.4} ry={f === 'oh' ? 8.6 : 7.4} fill="#2a1710" />
              ),
            )
          )}
          {f === 'oh' ? <ellipse cx={lx * 4} cy={13 + ly * 4} rx={5} ry={6.5} fill="#7a1530" /> : f === 'sleep' ? <circle cx={0} cy={14} r={4} fill="#7a1530" /> : <path d={f === 'sad' ? 'M-9 17Q0 8 9 17' : f === 'happy' ? 'M-13 8Q0 24 13 8' : 'M-8 11Q0 16 8 11'} transform={`translate(${lx * 4} ${ly * 4})`} stroke="#2a1710" strokeWidth={4} fill="none" />}
        </g>
      )}
      {i === BUNTY && <path d="M-16 -40Q-4 -58 20 -46Q10 -36 -16 -40Z" fill="#1f1a1a" />}
      {i === TIA && <path d="M-34 -30Q0 -58 34 -30" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />}
    </g>
  );
};
export const TABLE = (k: number): P => [480 + (k % 3) * 480, 205 + Math.floor(k / 3) * 338];
export const SEAT = (i: number, R = 116): P => {
  const [x, y] = TABLE(Math.floor(i / 10)),
    g = ((i % 10) / 10) * Math.PI * 2 - Math.PI / 2;
  return [x + Math.cos(g) * R, y + Math.sin(g) * R];
};
/** a round table from above with its number */
export const Round: React.FC<{k: number; n?: boolean; s?: number; x?: number; y?: number; c?: string; children?: any}> = ({k, n = true, s = 1, x, y, c = '#fffdf6', children}) => {
  const [X, Y] = TABLE(k);
  return (
    <g transform={`translate(${x ?? X} ${y ?? Y}) scale(${s})`}>
      <circle cx={4} cy={12} r={152} fill="#6b5238" opacity=".2" />
      <circle r={151} fill={c} stroke={K} strokeWidth={4} />
      <circle r={142} fill="none" stroke="#e4d3b0" strokeWidth={3} strokeDasharray="2 9" />
      {n && (
        <text textAnchor="middle" y={22} fontSize={62} fontWeight={800} fontFamily={fontFamily} fill="#d8c59c">
          {k + 1}
        </text>
      )}
      {children}
    </g>
  );
};
export const Ninety: React.FC<{t: number; pos?: (i: number) => P; r?: number | ((i: number) => number); f?: (i: number) => PF; look?: (i: number, p: P) => P; a?: (i: number) => number; food?: (i: number) => any; lit?: (i: number) => number; dim?: (i: number) => number; skip?: (i: number) => boolean}> = ({t, pos = SEAT, r = 30, f = () => 'ok', look, a, food, lit, dim, skip}) => (
  <g>
    {[...Array(90)].map((_, i) => {
      if (skip?.(i)) return null;
      const p = pos(i),
        l = look ? look(i, p) : ([sn(t, 5, rnd(i)) * 0.7, 0] as P);
      return <Plate key={i} t={t} i={i} x={p[0]} y={p[1] - Math.abs(sn(t, 1.6 + rnd(i), rnd(i * 3))) * 3} r={typeof r === 'number' ? r : r(i)} f={f(i)} lx={l[0]} ly={l[1]} a={a?.(i) ?? 0} food={food?.(i)} lit={lit?.(i)} dim={dim?.(i)} />;
    })}
  </g>
);
/** unit vector from one point to another, for eyes */
export const toward = (p: P, q: P): P => {
  const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
  return [(q[0] - p[0]) / d, (q[1] - p[1]) / d];
};
