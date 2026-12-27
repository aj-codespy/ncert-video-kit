// The cast of this film. The worker, the three managers and the horse are painted (pictures.json); their faces, and everyone else, are drawn here so they can act.
import React from 'react';
import {Pic, back, blink, cl, fly, mix, pr, rnd, sn, type P, type View} from '@kit';
import art from '@film/data/art.json';

export const K = '#3a2414', // the dark outline of the paintings
  NAVY = '#1d2f52',
  CREAM = '#fff8e8',
  GOLD = '#ffc233',
  PINK = '#f0357c', // flowers
  BLUE = '#2367c4', // food
  VIOLET = '#8d5fc0'; // guests
export type Who = 'flowers' | 'food' | 'guests';
export const COL: Record<Who, [string, string, string]> = {
  flowers: [PINK, '#ff8db7', '#b81857'],
  food: [BLUE, '#7db1f2', '#174685'],
  guests: [VIOLET, '#c7a6ea', '#60398c'],
};
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 1 between a and b, with soft ends */
export const during = (t: number, a: number, b: number, d = 0.25) => pr(t, a, a + d) * (1 - pr(t, b - d, b));

/* ---- camera: stays inside the painting, so that drawn things stay nailed to it ---- */
export const fix = (v: View): View => {
  const z = Math.max(1.03, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y), r: 0};
};
export const cam = (t: number, stops: [number, number, number, number][], drift = 0.7) => fix(fly(t, stops, drift));

/* ---- faces ---- */
export type Feel = 'calm' | 'happy' | 'grin' | 'laugh' | 'shock' | 'sly' | 'bliss' | 'worry' | 'keen' | 'cross' | 'open';
type PoseId = 'run' | 'torn' | 'ask' | 'hang' | 'lead' | 'savour' | 'flowers' | 'timer' | 'food' | 'guests';
/** eyes: x, y, half width, half height; mouth: x, y, width; side = the face is seen exactly from the side (1 looks right) */
type Head = {eyes: [number, number, number, number][]; mouth: [number, number, number]; tilt?: number; side?: 1; brow: string; skin: string; cheek?: P[]; lady?: boolean; lookDown?: boolean};
const her = {brow: '#1d1714', skin: '#d5945f', lady: true},
  boss = {brow: '#1d1714', skin: '#d6976a', lady: true};
/** at = the point between the feet, in the picture's own pixels */
const POSE: Record<PoseId, {at: P; feet: number; head: Head}> = {
  run: {at: [420, 1132], feet: 250, head: {...her, side: 1, eyes: [[553, 112, 10, 17]], mouth: [577, 172, 30], cheek: [[535, 150]]}},
  torn: {at: [468, 1084], feet: 260, head: {...her, eyes: [[442, 128, 12, 16], [502, 128, 14, 17]], mouth: [476, 196, 34], tilt: 2, cheek: [[436, 164], [520, 164]]}},
  ask: {at: [360, 1200], feet: 190, head: {...her, eyes: [[312, 108, 8, 15], [355, 108, 13, 17]], mouth: [333, 172, 32], cheek: [[374, 146]]}},
  hang: {at: [170, 1312], feet: 160, head: {...her, side: 1, eyes: [[238, 196, 10, 16]], mouth: [261, 247, 26], tilt: -24, cheek: [[222, 236]]}},
  lead: {at: [440, 1192], feet: 270, head: {...her, side: 1, eyes: [[484, 98, 10, 17]], mouth: [509, 158, 30], cheek: [[466, 136]]}},
  savour: {at: [330, 1018], feet: 200, head: {...her, eyes: [[178, 114, 13, 17], [223, 114, 8, 15]], mouth: [199, 176, 32], cheek: [[158, 152]]}},
  flowers: {at: [520, 1240], feet: 190, head: {...boss, eyes: [[470, 104, 8, 15], [514, 104, 13, 17]], mouth: [492, 172, 32], cheek: [[534, 142]]}},
  timer: {at: [260, 1236], feet: 190, head: {...boss, eyes: [[192, 128, 8, 14], [240, 124, 13, 16]], mouth: [221, 192, 30], tilt: -4, cheek: [[262, 160]], lookDown: true}},
  food: {at: [350, 1290], feet: 230, head: {brow: '#8e8d88', skin: '#cb8f66', eyes: [[322, 122, 13, 16], [377, 122, 13, 16]], mouth: [350, 191, 34], cheek: [[302, 152], [396, 152]]}},
  guests: {at: [240, 1298], feet: 230, head: {brow: '#1d1714', skin: '#d29268', eyes: [[347, 118, 13, 16], [393, 118, 8, 15]], mouth: [371, 192, 34], cheek: [[326, 156]]}},
};
const BROW: Record<Feel, [number, number]> = {calm: [0, 2], happy: [4, 5], grin: [6, 6], laugh: [6, 5], shock: [13, 5], sly: [-2, -9], bliss: [3, 7], worry: [3, 17], keen: [-5, -5], cross: [-7, -17], open: [2, -12]};
const INKR = '#6b1f2c';
/** wide = how far a shouting mouth is open, 0 to 1 */
export const FaceOn: React.FC<{t: number; h: Head; feel: Feel; lx: number; ly: number; seed: number; wide?: number}> = ({t, h, feel, lx, ly, seed, wide = 1}) => {
  const [bx, by] = BROW[feel],
    closed = feel === 'laugh' || feel === 'bliss',
    bl = closed ? 1 : blink(t, seed),
    lid = feel === 'sly' ? 0.42 : feel === 'cross' ? 0.24 : feel === 'keen' ? 0.16 : 0,
    big = feel === 'shock' ? 1.18 : 1,
    [mx, my, mw] = h.mouth,
    near = Math.max(...h.eyes.map((e) => e[2]));
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {(h.cheek || []).map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={15} ry={9} fill="#ee5a48" opacity={feel === 'cross' || feel === 'open' ? 0.42 : 0.24} />
      ))}
      <g transform={`rotate(${h.tilt || 0} ${h.eyes[0][0]} ${h.eyes[0][1]})`}>
        {h.eyes.map(([x, y, rx, ry], i) => {
          const d = h.side ? 1 : h.eyes.length > 1 ? (i ? 1 : -1) : 1,
            w = rx * big,
            H = ry * big,
            id = `ey${Math.round(x)}_${Math.round(y)}_${Math.round(H * 10)}`,
            tilt = h.side ? -by : by * -d;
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
                    <ellipse cx={lx * w * 0.42} cy={(ly + (h.lookDown ? 0.35 : 0)) * H * 0.4} rx={Math.min(w * 0.72, near * (feel === 'shock' ? 0.45 : 0.66))} ry={H * (feel === 'shock' ? 0.46 : 0.66)} fill="#2a1710" />
                    <circle cx={lx * w * 0.42 + 3} cy={(ly + (h.lookDown ? 0.35 : 0)) * H * 0.4 - 5} r={3.4} fill="#fff" />
                    <rect x={-w * 2} y={-H * 3} width={w * 4} height={H * 2 + 2 * H * Math.max(lid, bl)} fill={h.skin} transform={`rotate(${feel === 'cross' || feel === 'sly' ? tilt * 0.6 : 0})`} />
                    {feel === 'happy' || feel === 'grin' ? <ellipse cy={H * 1.62} rx={w * 1.6} ry={H * 0.86} fill={h.skin} /> : null}
                  </g>
                  <path d={`M${-w - 1} ${-H * 0.2 + lid * H * 1.2}Q0 ${-H * (1.42 - lid * 1.3)} ${w + 1} ${-H * 0.2 + lid * H * 1.2}`} stroke="#1d1714" strokeWidth={4.6} fill="none" />
                  {h.lady && (d > 0 || h.eyes.length === 1) && !h.side && <path d={`M${w} ${-H * 0.25}l8 -7`} stroke="#1d1714" strokeWidth={4} />}
                  {h.side && <path d={`M${-w} ${-H * 0.2}l-9 -5`} stroke="#1d1714" strokeWidth={4} />}
                </>
              )}
              <path d={`M${-w - 5} ${-H - 7}Q0 ${-H - 17} ${w + 5} ${-H - 7}`} transform={`translate(0 ${-bx}) rotate(${tilt} 0 ${-H - 9})`} stroke={h.brow} strokeWidth={h.lady ? 6.5 : 9.5} fill="none" />
            </g>
          );
        })}
      </g>
      <g transform={`translate(${mx} ${my}) rotate(${h.side ? (h.tilt || 0) * 0.8 : h.tilt || 0}) scale(${mw / 32})`}>
        {h.side ? (
          feel === 'grin' || feel === 'laugh' || feel === 'open' ? (
            <g>
              <path d="M5 -7Q-14 0 -32 -10Q-30 17 -10 18Q3 16 5 -7Z" fill="#7a1530" stroke={INKR} strokeWidth={4} />
              <path d="M3 -5Q-14 2 -29 -8L-28 0Q-12 8 2 3Z" fill="#fff" />
            </g>
          ) : feel === 'shock' ? (
            <ellipse cx={-10} cy={4} rx={9} ry={13} fill="#7a1530" />
          ) : (
            <path d={feel === 'worry' ? 'M3 7Q-10 -7 -26 6' : feel === 'keen' ? 'M3 1L-22 -1' : feel === 'cross' ? 'M3 6Q-10 -4 -24 3' : 'M3 -2Q-9 13 -28 -3'} stroke={INKR} strokeWidth={5.5} fill="none" />
          )
        ) : feel === 'open' ? (
          <g transform={`scale(1 ${0.25 + 0.75 * wide})`}>
            <path d="M-19 -9Q0 -19 19 -9Q23 22 0 26Q-23 22 -19 -9Z" fill="#7a1530" stroke={INKR} strokeWidth={4} />
            <path d="M-15 -8Q0 -15 15 -8L14 -1Q0 -6 -14 -1Z" fill="#fff" />
            <ellipse cy={18} rx={11} ry={6} fill="#ff7f86" />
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
            d={feel === 'worry' ? 'M-17 6Q-8 -6 0 1Q8 8 17 -1' : feel === 'keen' ? 'M-14 1H14' : feel === 'cross' ? 'M-17 7Q0 -8 17 7' : feel === 'sly' ? 'M-15 4Q4 10 19 -6' : feel === 'calm' ? 'M-14 -1Q0 8 14 -1' : 'M-19 -4Q0 14 19 -4'}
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
/** gh = how tall a standing person of 1200 pixels is on screen: everybody on the sheet, and the horse, share this scale */
export const Actor: React.FC<{t: number; id: PoseId; x: number; y: number; gh: number; feel?: Feel; lx?: number; ly?: number; flip?: boolean; a?: number; sq?: number; wide?: number; shadow?: boolean; children?: any; behind?: any; o?: number; seed?: number}> = ({
  t, id, x, y, gh, feel = 'calm', lx = 0, ly = 0, flip, a = 0, sq = 0, wide, shadow = true, children, behind, o = 1, seed,
}) => {
  if (o <= 0) return null;
  const p = POSE[id],
    s = gh / 1200,
    k = 1 + sn(t, 2.7, (id.length * 0.37) % 1) * 0.004;
  return (
    <g opacity={o}>
      {shadow && <ellipse cx={x} cy={y} rx={p.feet * s * 1.1} ry={p.feet * s * 0.15} fill="#3d4a2c" opacity=".24" />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -s : s) * (1 + sq * 0.08)} ${s * k * (1 - sq * 0.1)}) translate(${-p.at[0]} ${-p.at[1]})`}>
        {behind}
        <Pic id={id} x={0} y={0} w={dimOf(id)[0]} />
        <FaceOn t={t} h={p.head} feel={feel} lx={lx * (flip ? -1 : 1)} ly={ly} seed={seed ?? id.charCodeAt(0) * 0.31} wide={wide} />
        {children}
      </g>
    </g>
  );
};
/** where a pixel of someone's picture is on the screen: hands, mostly */
export const spot = (id: PoseId, x: number, y: number, gh: number, px: P, flip = false): P => {
  const s = gh / 1200,
    p = POSE[id].at;
  return [x + (flip ? -1 : 1) * (px[0] - p[0]) * s, y + (px[1] - p[1]) * s];
};
export const HAND = {runFront: [735, 268] as P, runBack: [165, 500] as P, tornL: [70, 345] as P, tornR: [990, 350] as P, palm: [72, 238] as P, hang: [462, 55] as P, rein: [38, 498] as P, sweet: [366, 160] as P, plate: [360, 376] as P, point: [12, 206] as P, fist: [45, 285] as P, stop: [62, 80] as P, open: [800, 300] as P, fl2: [610, 540] as P};

/* ---- the horse: one painting, cut into parts with clip paths so that it can walk, breathe, listen and look ---- */
const LEGS = [
  // region, hip, knee; far legs first
  {id: 'fh', far: true, reg: 'M300 640H492V1200H300Z', hip: [425, 660] as P, knee: [350, 890] as P, ph: 0.5},
  {id: 'ff', far: true, reg: 'M903 700H1030V1215H925L900 1130Z', hip: [965, 720] as P, knee: [940, 945] as P, ph: 0},
  {id: 'nh', far: false, reg: 'M140 700H352L250 880V1230H140Z', hip: [265, 690] as P, knee: [195, 890] as P, ph: 0},
  {id: 'nf', far: false, reg: 'M795 700H922L905 800V1250H790V760Z', hip: [858, 700] as P, knee: [845, 955] as P, ph: 0.5},
];
const BODY = 'M150 420L245 372V-10H1156L1163 118H1212L1214 66H1240L1286 98H1410V1260H1040V690L922 752L920 790H902L795 768L483 706L352 752L340 640L352 752L300 790H200L150 560Z';
export const HORSE_AT: P = [590, 1228];
export const horseSpot = (x: number, y: number, gh: number, px: P, flip = false): P => [x + ((flip ? -1 : 1) * (px[0] - HORSE_AT[0]) * gh) / 1200, y + ((px[1] - HORSE_AT[1]) * gh) / 1200];
/** walk = steps taken so far (0 stands still); ear = -1 back, 0 up, 1 forward; look: where the eye points; shut = eyelid */
export const Horse: React.FC<{t: number; x: number; y: number; gh: number; flip?: boolean; walk?: number; go?: number; ear?: number; ear2?: number; lx?: number; ly?: number; shut?: number; chew?: number; dress?: 'none' | 'curlers' | 'flowers' | 'royal'; leaf?: number; syrup?: number; scissors?: boolean; halter?: boolean; children?: any; shadow?: boolean}> = ({
  t, x, y, gh, flip, walk = 0, go = 0, ear = 0, ear2, lx = 0, ly = 0, shut = 0, chew = 0, dress = 'none', leaf = 0, syrup = 0, scissors, halter = true, children, shadow = true,
}) => {
  const s = gh / 1200,
    W = dimOf('horse')[0],
    tw = Math.max(0, sn(t, 5.3, 0.2) - 0.93) * 160,
    e1 = ear * 24 + tw,
    e2 = (ear2 ?? ear) * 24 - tw * 0.6,
    bob = go * Math.sin(walk * Math.PI * 4) * 5,
    lid = Math.max(shut, blink(t, 0.77)),
    jaw = chew ? Math.sin(t * 7) * 3.5 * chew : 0,
    pic = <Pic id="horse" x={0} y={0} w={W} />;
  const leg = (L: (typeof LEGS)[number]) => {
    const q = (walk + L.ph) * Math.PI * 2,
      swing = Math.sin(q) * 11 * go,
      bend = Math.max(0, Math.cos(q)) * 26 * go * (L.id[1] === 'h' ? 0.8 : 1);
    return (
      <g key={L.id} transform={`rotate(${-swing} ${L.hip[0]} ${L.hip[1]})`}>
        <clipPath id={'hz' + L.id}>
          <path d={L.reg} />
        </clipPath>
        <clipPath id={'hu' + L.id}>
          <rect x={0} y={600} width={1100} height={L.knee[1] - 600 + 4} />
        </clipPath>
        <clipPath id={'hl' + L.id}>
          <rect x={0} y={L.knee[1]} width={1100} height={400} />
        </clipPath>
        <g transform={`rotate(${bend} ${L.knee[0]} ${L.knee[1]})`} clipPath={`url(#hl${L.id})`}>
          <g clipPath={`url(#hz${L.id})`}>{pic}</g>
        </g>
        <g clipPath={`url(#hu${L.id})`}>
          <g clipPath={`url(#hz${L.id})`}>{pic}</g>
        </g>
      </g>
    );
  };
  return (
    <g>
      {shadow && <ellipse cx={x + (flip ? -10 : 10) * s} cy={y - 6 * s} rx={560 * s} ry={46 * s} fill="#3d4a2c" opacity=".24" />}
      <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(${-HORSE_AT[0]} ${-HORSE_AT[1]})`}>
        <g transform={`translate(0 ${bob * 0.6})`}>
          {/* tail */}
          <g transform={`rotate(${sn(t, 3.7) * 4 + go * sn(t, 1.2) * 4} 225 400)`}>
            <clipPath id="hzTail">
              <path d="M-10 370H245L196 440L165 560L172 900L60 990H-10Z" />
            </clipPath>
            <g clipPath="url(#hzTail)">{pic}</g>
          </g>
          {/* far ear */}
          <g transform={`rotate(${e2} 1262 92)`}>
            <clipPath id="hzEar2">
              <path d="M1236 10H1300V88L1284 104L1240 74Z" />
            </clipPath>
            <g clipPath="url(#hzEar2)">{pic}</g>
          </g>
        </g>
        {LEGS.filter((l) => l.far).map(leg)}
        <g transform={`translate(0 ${bob * 0.6})`}>
          <clipPath id="hzBody">
            <path d={BODY} />
          </clipPath>
          <g clipPath="url(#hzBody)">{pic}</g>
        </g>
        {LEGS.filter((l) => !l.far).map(leg)}
        <g transform={`translate(0 ${bob * 0.6})`}>
          {/* near ear */}
          <path d="M1160 122Q1164 96 1180 78L1212 74L1214 126Z" fill="#f4ead2" />
          <g transform={`rotate(${e1} 1186 104)`}>
            <clipPath id="hzEar1">
              <path d="M1150 5H1216L1214 70L1206 112H1172L1158 100Z" />
            </clipPath>
            <g clipPath="url(#hzEar1)">{pic}</g>
          </g>
          {/* eye */}
          <ellipse cx={1222} cy={203} rx={31} ry={23} fill="#f3e8d0" />
          <g transform="translate(1222 201) rotate(8)">
            {lid > 0.85 ? (
              <path d="M-25 2Q0 18 25 2M-14 11l-4 7M0 14v8M14 11l4 7" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" />
            ) : (
              <>
                <clipPath id="hzEye">
                  <path d="M-27 3Q-8 -22 14 -17Q26 -8 27 6Q10 22 -8 18Q-20 14 -27 3Z" />
                </clipPath>
                <g clipPath="url(#hzEye)">
                  <rect x={-30} y={-24} width={60} height={50} fill="#fffaf0" />
                  <ellipse cx={lx * 11} cy={ly * 7} rx={16} ry={17} fill="#2a1710" />
                  <circle cx={lx * 11 + 5} cy={ly * 7 - 6} r={4.6} fill="#fff" />
                  <rect x={-32} y={-46} width={64} height={24 + 44 * lid} fill="#e9dabb" />
                </g>
                <path d={`M-29 ${3 + lid * 6}Q-8 ${-24 + lid * 44} 15 ${-19 + lid * 34}Q25 -10 29 ${6}`} stroke={K} strokeWidth={6.5} fill="none" strokeLinecap="round" />
              </>
            )}
          </g>
          {/* mouth: a small lower lip that chews */}
          {chew > 0 && (
            <g transform={`translate(${jaw} ${Math.abs(jaw) * 1.6})`}>
              <path d="M1290 380Q1312 424 1346 424Q1372 422 1378 404Q1352 416 1328 408Q1308 400 1290 380Z" fill="#cdb79a" stroke={K} strokeWidth={5} strokeLinejoin="round" />
            </g>
          )}
          {leaf > 0 && (
            <g transform={`translate(1372 402) rotate(${20 + jaw * 3}) scale(${leaf})`}>
              <path d="M-14 -4Q10 -40 60 -34Q92 -16 104 14Q84 10 74 30Q58 20 46 38Q30 22 12 30Q8 8 -14 -4Z" fill="#8fd14a" stroke="#3f6d1c" strokeWidth={5} strokeLinejoin="round" />
              <path d="M-6 -2Q40 -14 90 8" stroke="#e8f8c0" strokeWidth={5} fill="none" />
            </g>
          )}
          {syrup > 0 && (
            <g opacity={syrup}>
              <path d="M1318 336Q1344 322 1370 338Q1386 352 1378 372Q1372 392 1362 384Q1356 372 1346 380Q1340 396 1330 382Q1312 360 1318 336Z" fill="#f79a1c" stroke="#a5560e" strokeWidth={4} />
              <path d="M1332 340q12 -7 24 0" stroke="#ffe39a" strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>
          )}
          {halter && (
            <g fill="none" strokeLinecap="round">
              {['M1160 142Q1150 250 1190 322', 'M1190 322Q1250 330 1292 270Q1300 252 1320 236', 'M1284 384Q1262 340 1282 288', 'M1160 142Q1200 150 1262 134'].map((d, i) => (
                <g key={i}>
                  <path d={d} stroke={K} strokeWidth={21} />
                  <path d={d} stroke={GOLD} strokeWidth={13} />
                  <path d={d} stroke="#fff0b0" strokeWidth={3} strokeDasharray="2 14" />
                </g>
              ))}
              <circle cx={1286} cy={290} r={13} fill="#fff4c8" stroke={K} strokeWidth={6} />
              <use href="#fRose" transform="translate(1164 146) scale(1.5)" />
            </g>
          )}
          {dress === 'curlers' &&
            [[1092, 118, -20], [1034, 168, -32], [972, 214, -36], [908, 258, -30], [846, 312, -28]].map(([cx, cy, a], i) => (
              <g key={i} transform={`translate(${cx} ${cy}) rotate(${a + sn(t, 1.7, i * 0.2) * 3})`}>
                <rect x={-46} y={-27} width={92} height={54} rx={24} fill={['#ff7eb0', '#7db1f2', '#c7a6ea'][i % 3]} stroke={K} strokeWidth={7} />
                <path d="M-26 -22V22M-9 -25V25M9 -25V25M26 -22V22" stroke="#fff" strokeWidth={5} opacity=".75" />
              </g>
            ))}
          {(dress === 'flowers' || dress === 'royal') &&
            [...Array(9)].map((_, i) => {
              const q = i / 8,
                X = mix(1130, 780, q),
                Y = 100 + 250 * Math.pow(q, 1.15);
              return <use key={i} href={i % 3 === 1 ? '#fRose' : i % 3 ? '#fSun' : '#fMari'} transform={`translate(${X} ${Y}) rotate(${i * 40}) scale(${1.7 - (i % 2) * 0.3})`} />;
            })}
          {scissors && (
            <g transform="translate(972 296) rotate(-34) scale(2.1)">
              <use href="#pScissors" />
            </g>
          )}
          {dress === 'royal' && (
            <g>
              <path d="M430 338Q560 384 735 356L752 640Q590 700 412 630Z" fill="url(#gRoyal)" stroke={K} strokeWidth={8} strokeLinejoin="round" />
              <path d="M420 596Q590 664 748 606" stroke={GOLD} strokeWidth={20} fill="none" />
              <path d="M436 372Q570 412 738 384" stroke={GOLD} strokeWidth={9} fill="none" />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <g key={i} transform={`translate(${428 + i * 53} ${648 + Math.sin((i / 6) * Math.PI) * 32})`}>
                  <path d="M0 -14V10" stroke={K} strokeWidth={5} />
                  <path d="M-10 10H10L14 42H-14Z" fill={GOLD} stroke={K} strokeWidth={5} strokeLinejoin="round" />
                </g>
              ))}
              {[...Array(12)].map((_, i) => {
                const q = i / 11;
                return <use key={i} href={i % 2 ? '#fSun' : '#fMari'} transform={`translate(${mix(1118, 1062, q) + Math.sin(q * Math.PI) * 10 - q * 60 * (1 - q)} ${mix(330, 640, q)}) scale(1.5) rotate(${i * 30})`} />;
              })}
            </g>
          )}
          {children}
        </g>
      </g>
    </g>
  );
};

/* ---- everyone else: the cook, the driver, the groom and forty uncles. 420 units tall, the feet on 0, 0 ---- */
/** where the hand of a Fellow is: d = -1 left, 1 right; a = the angle of that arm */
export const fellowHand = (x: number, y: number, s: number, d: 1 | -1, a: number): P => {
  const g = ((90 - a) * Math.PI) / 180,
    g2 = ((90 - a * 1.18 - 6) * Math.PI) / 180;
  return [x + s * d * (58 + Math.cos(g) * 56 + Math.cos(g2) * 66), y + s * (-262 + Math.sin(g) * 56 + Math.sin(g2) * 66)];
};
export type HatKind = 'chef' | 'cap' | 'turban' | 'none';
export const Fellow: React.FC<{t: number; x: number; y: number; s?: number; hat?: HatKind; coat?: string; hatC?: string; skin?: string; arms?: [number, number]; feel?: Feel; lx?: number; ly?: number; tash?: number; grey?: boolean; lean?: number; groom?: boolean; legs?: boolean; hop?: number; seed?: number; flip?: boolean; apron?: boolean; crush?: number; lady?: boolean}> = ({
  lady, t, x, y, s = 1, hat = 'turban', coat = '#f2a52c', hatC = '#e8447f', skin = '#c98a5c', arms = [20, 20], feel = 'happy', lx = 0, ly = 0, tash = lady ? 0 : 1, grey, lean = 0, groom, legs = true, hop = 0, seed = 0, flip, apron, crush = 0,
}) => {
  const hair = grey ? '#d9d7d2' : '#2a1c16';
  const arm = (d: 1 | -1, a: number) => {
    const g = ((90 - a) * Math.PI) / 180, // 0 hangs down, 90 straight out, 170 up
      e: P = [d * (58 + Math.cos(g) * 56), -262 + Math.sin(g) * 56],
      g2 = ((90 - a * 1.18 - 6) * Math.PI) / 180,
      h: P = [e[0] + d * Math.cos(g2) * 54, e[1] + Math.sin(g2) * 54],
      p = `M${d * 54} -262L${e[0]} ${e[1]}L${h[0]} ${h[1]}`;
    return (
      <g key={d} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <circle cx={h[0] + (h[0] - e[0]) * 0.22} cy={h[1] + (h[1] - e[1]) * 0.22} r={15} fill={skin} stroke={K} strokeWidth={5} />
        <path d={p} stroke={K} strokeWidth={42} />
        <path d={p} stroke={coat} strokeWidth={32} />
        <path d={p} stroke="#fff" strokeWidth={5} opacity=".25" transform="translate(-5 -7)" />
      </g>
    );
  };
  return (
    <g>
      {legs && <ellipse cx={x} cy={y} rx={74 * s * (1 - hop * 0.004)} ry={11 * s} fill="#4a3d2a" opacity=".24" />}
      <g transform={`translate(${x} ${y - hop * s}) rotate(${lean}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
        {legs && (
          <g stroke={K} strokeWidth={5.5}>
            <path d="M-34 -130L-30 -10H-6L-2 -120ZM34 -130L30 -10H6L2 -120Z" fill="#fff6e2" />
            <path d="M-34 -14H-4V0H-44Q-46 -12 -34 -14ZM34 -14H4V0H44Q46 -12 34 -14Z" fill={groom ? GOLD : '#8d5a34'} />
          </g>
        )}
        {arm(-1, arms[0])}
        {arm(1, arms[1])}
        <path d={`M-62 -272Q0 -306 62 -272L${groom ? 74 : 62} ${groom ? -88 : -112}Q0 ${groom ? -74 : -98} ${groom ? -74 : -62} ${groom ? -88 : -112}Z`} fill={coat} stroke={K} strokeWidth={6} />
        <path d={`M34 -286Q60 -280 62 -272L${groom ? 74 : 62} ${groom ? -88 : -112}Q52 -100 36 -98Q44 -190 34 -286Z`} fill="#000" opacity=".13" />
        <path d="M0 -286V-110" stroke={K} strokeWidth={4} opacity=".55" />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={0} cy={-262 + i * 36} r={5} fill={GOLD} stroke={K} strokeWidth={2.5} />
        ))}
        {apron && <path d="M-36 -246H36L48 -104H-48Z" fill="#fff" stroke={K} strokeWidth={5} />}
        {groom && (
          <g>
            <path d="M-64 -268L-40 -282L56 -110L34 -90Z" fill={PINK} stroke={K} strokeWidth={5} />
            <path d="M-54 -262L42 -96" stroke={GOLD} strokeWidth={6} />
          </g>
        )}
        <rect x={-17} y={-308} width={34} height={34} rx={8} fill={skin} stroke={K} strokeWidth={5} />
        <g transform={`translate(0 -346) rotate(${sn(t, 2.3, seed) * 2})`}>
          {lady && <circle cx={34} cy={-66} r={27} fill={hair} stroke={K} strokeWidth={5} />}
          <ellipse cx={-46} cy={4} rx={9} ry={13} fill={skin} stroke={K} strokeWidth={5} />
          <ellipse cx={46} cy={4} rx={9} ry={13} fill={skin} stroke={K} strokeWidth={5} />
          <path d="M-46 -20Q-46 -58 0 -58Q46 -58 46 -20Q48 46 0 52Q-48 46 -46 -20Z" fill={skin} stroke={K} strokeWidth={5.5} />
          {hat !== 'turban' && <path d="M-47 -8Q-52 -56 0 -62Q52 -56 47 -8Q40 -36 0 -38Q-40 -36 -47 -8Z" fill={hair} stroke={K} strokeWidth={4} />}
          {!groom && (
            <g transform="scale(.94)">
              <FaceOn t={t} h={{eyes: [[-17, -4, 9, 12], [17, -4, 9, 12]], mouth: [0, 31, 22], brow: hair, skin, lady}} feel={feel} lx={lx} ly={ly} seed={rnd(seed + 3) * 3} />
              <path d="M-3 6Q-8 16 2 17" stroke={K} strokeWidth={3.4} fill="none" strokeLinecap="round" opacity=".7" />
              {lady && [-46, 46].map((q) => <circle key={q} cx={q} cy={24} r={7} fill={GOLD} stroke={K} strokeWidth={3} />)}
              {tash > 0 && <path d={`M0 20Q-8 13 -20 19Q-30 24 ${-30 - tash * 4} ${16 - tash * 6}Q-24 32 0 26Q24 32 ${30 + tash * 4} ${16 - tash * 6}Q30 24 20 19Q8 13 0 20Z`} fill={hair} stroke={K} strokeWidth={2.5} />}
            </g>
          )}
          {hat === 'turban' && (
            <g stroke={K} strokeWidth={5.5}>
              <path d="M-52 -20Q-62 -84 -6 -92Q58 -94 54 -20Q30 -46 0 -44Q-30 -46 -52 -20Z" fill={hatC} />
              <path d="M-50 -34Q-10 -78 50 -66M-52 -22Q0 -66 54 -40M-34 -76Q6 -92 44 -74" fill="none" strokeWidth={3.5} opacity=".5" />
              <path d="M-14 -84Q-4 -128 22 -122Q38 -104 14 -84Z" fill={groom ? GOLD : hatC} />
              <circle cx={2} cy={-62} r={8} fill={GOLD} strokeWidth={4} />
            </g>
          )}
          {hat === 'chef' && (
            <g stroke={K} strokeWidth={5.5} transform={`translate(0 -40) scale(${1 + crush * 0.35} ${1 - crush * 0.55}) skewX(${crush * 18})`}>
              <path d="M-40 -14Q-74 -40 -56 -72Q-44 -92 -22 -86Q-6 -112 20 -98Q38 -108 54 -86Q72 -60 42 -14Z" fill="#fff" />
              <path d="M-14 -20Q-16 -46 -24 -62M14 -20Q18 -48 26 -64" fill="none" strokeWidth={3.5} opacity=".4" />
              <path d="M-44 -18Q0 -4 44 -18V10Q0 24 -44 10Z" fill="#f4f1ea" />
            </g>
          )}
          {hat === 'cap' && (
            <g stroke={K} strokeWidth={5.5} transform="translate(0 -36)">
              <path d="M-54 -10Q-64 -46 0 -50Q64 -46 54 -10Q0 4 -54 -10Z" fill="#3d6fb8" />
              <path d="M-46 -10Q0 4 46 -10L42 6Q0 18 -42 6Z" fill="#24477c" />
              <path d="M-40 6Q0 20 40 6Q30 24 0 26Q-30 24 -40 6Z" fill="#1c2c4a" />
              <circle cy={-20} r={8} fill={GOLD} strokeWidth={4} />
            </g>
          )}
          {groom &&
            [-36, -24, -12, 0, 12, 24, 36].map((q, i) => (
              <g key={i} transform={`rotate(${sn(t, 1.9, i * 0.13) * 3} ${q} -44)`}>
                {[0, 1, 2, 3, 4, 5, 6].map((j) => (
                  <use key={j} href={(i + j) % 3 ? '#fMari' : '#fWhite'} transform={`translate(${q} ${-38 + j * 15}) scale(.44)`} />
                ))}
              </g>
            ))}
        </g>
      </g>
    </g>
  );
};
