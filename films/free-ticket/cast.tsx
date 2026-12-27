// The cast and props of this film. People and places are painted (pictures.json). Doors, ghosts, tag, key, ticket and receipt are drawn here, so that they can act.
import React from 'react';
import {Face, Glow, Pic, Txt as KitTxt, back, blink, cl, ei, eio, eo, fontFamily, hOf, mix, mixc, pr, rnd, sc, sn, type Mood} from '@kit';

export const INK = '#2b2236';
export const LILAC = '#b79be8',
  LEMON = '#ffd84a',
  CORAL = '#ff8d7c',
  SKYB = '#8ecff4',
  CREAM = '#fff8ea';
export type T = {t: number};
/** the kit's text, without the outline of the group around it */
export const Txt: React.FC<React.ComponentProps<typeof KitTxt>> = (q) => (
  <g stroke="none">
    <KitTxt {...q} />
  </g>
);
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** there between two moments, with soft ends */
export const during = (t: number, a: number, b: number, d = 0.25) => cl(Math.min((t - a) / d, (b - t) / d));

export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['concert', '#e3d5ff', '#b79be8', '#8465c4'],
        ['dinner', '#fff3ab', '#ffd84a', '#e9a920'],
        ['bakery', '#ffd0c5', '#ff9685', '#dc6257'],
        ['nap', '#d8f1ff', '#8ecff4', '#5a9fd2'],
        ['beach', '#c9f6ee', '#5fd3c4', '#2d9c98'],
        ['pony', '#ffe3c2', '#f0a868', '#c17836'],
        ['pudding', '#ffd9ea', '#f58cb8', '#c95a90'],
        ['white', '#ffffff', '#e9eef8', '#b8c3da'],
        ['steel', '#ffffff', '#c6cedb', '#8792a8'],
        ['brass', '#fff0b8', '#eab94a', '#a8761c'],
        ['bread', '#ffd996', '#dd9a48', '#a8652a'],
        ['brown', '#b98056', '#8a5433', '#573018'],
        ['paper', '#ffffff', '#fdfaf2', '#ece4d4'],
        ['kraft', '#ffe9c4', '#f3cd92', '#d4a058'],
        ['grey', '#dfe3ec', '#b9c0cf', '#949db0'],
      ] as const
    ).map(([id, a, b, c]) => (
      <linearGradient key={id} id={'g-' + id} x1="0" y1="0" x2=".9" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset=".45" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </linearGradient>
    ))}
    <linearGradient id="g-ghost" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".96" />
      <stop offset=".7" stopColor="#f3f4ff" stopOpacity=".78" />
      <stop offset="1" stopColor="#e4e8ff" stopOpacity=".12" />
    </linearGradient>
    <radialGradient id="g-light" cx=".5" cy=".45" r=".75">
      <stop offset="0" stopColor="#fffdf0" />
      <stop offset=".6" stopColor="#fff2b8" />
      <stop offset="1" stopColor="#ffdc7a" />
    </radialGradient>
    <radialGradient id="g-flame" cx=".5" cy=".7" r=".6">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".5" stopColor="#ffd24a" />
      <stop offset="1" stopColor="#ff8a3a" />
    </radialGradient>
  </defs>
);
const line = {stroke: INK, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;

/* ------------------------------------------------ people: painted bodies, drawn faces ------------------------------------------------ */
export type Feel = 'calm' | 'happy' | 'laugh' | 'shock' | 'worry' | 'think' | 'sly' | 'tired' | 'blow';
type Spec = {eyes: [number, number, number][]; nose?: [number, number, number]; mouth: [number, number, number]; dir: number; skin: string; prof?: boolean; lip?: string};
// eyes: x, y, width (the far one is narrower); nose and mouth: x, y, size. Read off the pictures, in their own pixels
const HEAD: Record<string, Spec> = {
  girlticket: {eyes: [[346, 226, 1], [391, 222, 0.8]], nose: [383, 249, 1], mouth: [373, 271, 1], dir: 1, skin: '#dfa176'},
  girlthink: {eyes: [[186, 127, 1], [232, 125, 0.8]], nose: [222, 149, 1], mouth: [215, 169, 0.8], dir: 1, skin: '#dfa176'},
  girlcheer: {eyes: [[326, 240, 1], [372, 239, 0.85]], nose: [358, 262, 1], mouth: [351, 286, 1.1], dir: 1, skin: '#dfa176'},
  girlrun: {eyes: [[671, 135, 0.8]], mouth: [679, 184, 0.9], dir: 1, skin: '#dfa176', prof: true},
  girlread: {eyes: [[228, 143, 1], [274, 143, 0.8]], nose: [264, 166, 1], mouth: [255, 188, 0.95], dir: 1, skin: '#dfa176'},
  girlsit: {eyes: [[486, 133, 1], [439, 132, 0.8]], nose: [449, 156, 1], mouth: [458, 180, 1], dir: -1, skin: '#dfa176'},
  friendblow: {eyes: [[427, 120, 0.8]], mouth: [450, 162, 0.7], dir: 1, skin: '#e1a97c', prof: true},
  friendwave: {eyes: [[343, 229, 1], [393, 229, 1]], nose: [369, 250, 0.9], mouth: [368, 275, 1.15], dir: 0, skin: '#e1a97c'},
  auntbusy: {eyes: [[357, 128, 0.8]], mouth: [350, 181, 0.9], dir: -1, skin: '#dd9d71', prof: true, lip: '#a8433d'},
  auntweigh: {eyes: [[397, 141, 0.95], [446, 141, 0.95]], nose: [422, 163, 0.9], mouth: [421, 188, 1.05], dir: 0, skin: '#dd9d71', lip: '#a8433d'},
};
const Features: React.FC<{t: number; s: Spec; mood: Feel; lx: number; ly: number; seed: number}> = ({t, s, mood, lx, ly, seed}) => {
  const shutAll = mood === 'laugh' || mood === 'blow',
    lid = mood === 'sly' ? 0.4 : mood === 'tired' ? 0.5 : 0,
    big = mood === 'shock' ? 1.18 : 1,
    bl = blink(t, seed),
    lift = {calm: 0, happy: -2.5, laugh: -3, shock: -7, worry: -3, think: -3, sly: 1, tired: 1, blow: -1}[mood],
    [mx, my, mw] = s.mouth,
    lip = s.lip || '#8f3a35',
    d = s.dir;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {s.eyes.map(([x, y, w], i) => {
        const out = s.prof ? -d : s.eyes.length === 2 ? Math.sign(x - s.eyes[1 - i][0]) : 1, // which side is the outer corner
          rx = 10.2 * w * big,
          ry = 11.4 * big * (1 - bl * 0.92),
          px = cl(lx + (s.prof ? d * 0.55 : 0), -1, 1) * rx * 0.36,
          py = cl(ly, -1, 1) * 4,
          id = `ey${Math.round(x)}${Math.round(y)}${Math.round(rx)}`,
          tiltB = mood === 'worry' ? -out * 13 : mood === 'sly' ? out * 9 : mood === 'think' && i ? -8 * out : out * 4;
        return (
          <g key={i}>
            <ellipse cx={x - out * 2} cy={y + 26} rx={11 * w} ry={6} fill="#f2694f" opacity=".26" />
            <path d={`M${-12.5 * w} 2Q0 -6.5 ${12.5 * w} 1.5`} transform={`translate(${x} ${y - 21 + lift}) rotate(${tiltB})`} stroke="#231c26" strokeWidth={4.6} fill="none" />
            {shutAll ? (
              <path d={mood === 'laugh' ? `M${x - rx} ${y + 3}Q${x} ${y - 11} ${x + rx} ${y + 3}` : `M${x - rx} ${y - 1}Q${x} ${y + 8} ${x + rx} ${y - 1}`} stroke="#231c26" strokeWidth={4} fill="none" />
            ) : (
              <>
                <clipPath id={id}>
                  <ellipse cx={x} cy={y} rx={rx} ry={ry} />
                </clipPath>
                <g clipPath={`url(#${id})`}>
                  <rect x={x - 16} y={y - 18} width={32} height={36} fill="#fffaf2" />
                  <ellipse cx={x + px} cy={y + py} rx={7.6 * (0.6 + 0.4 * w)} ry={8.6} fill="#6b3d22" />
                  <ellipse cx={x + px} cy={y + py} rx={4.4 * (0.6 + 0.4 * w)} ry={5.2} fill="#1a1116" />
                  <circle cx={x + px + 2.6} cy={y + py - 3.4} r={2.4} fill="#fff" />
                  {lid > 0 && <rect x={x - 18} y={y - 22} width={36} height={11 + 22 * lid} fill={s.skin} />}
                </g>
                <path d={`M${x - rx * 1.04} ${y - ry * (lid ? 0.1 : 0.25)}Q${x} ${y - ry * (lid ? 0.35 : 1.62)} ${x + rx * 1.04} ${y - ry * (lid ? 0.1 : 0.25)}`} stroke="#231c26" strokeWidth={3.8} fill="none" />
                <path d={`M${x + out * rx} ${y - ry * 0.3}l${out * 4.5} -4`} stroke="#231c26" strokeWidth={3} />
              </>
            )}
          </g>
        );
      })}
      {s.nose && <path d={d ? `M${s.nose[0] - d * 2} ${s.nose[1] - 11}Q${s.nose[0] + d * 9} ${s.nose[1] + 1} ${s.nose[0] - d * 1} ${s.nose[1] + 3}` : `M${s.nose[0] - 5} ${s.nose[1] + 1}Q${s.nose[0]} ${s.nose[1] + 5} ${s.nose[0] + 5} ${s.nose[1] + 1}`} stroke="#b06f49" strokeWidth={3.2} fill="none" />}
      <g transform={`translate(${mx} ${my}) scale(${mw * (s.prof ? 0.8 : 1)} ${mw})`}>
        {mood === 'laugh' || mood === 'happy' ? (
          <g>
            <path d={mood === 'laugh' ? 'M-17 -5Q0 1 17 -5Q15 17 0 17Q-15 17 -17 -5Z' : 'M-15 -4Q0 1 15 -4Q12 10 0 10Q-12 10 -15 -4Z'} fill="#7a2430" stroke={lip} strokeWidth={3} />
            <path d={mood === 'laugh' ? 'M-14 -3Q0 2 14 -3L12 3Q0 7 -12 3Z' : 'M-12 -2.5Q0 2 12 -2.5L10 2Q0 5 -10 2Z'} fill="#fff" />
          </g>
        ) : mood === 'shock' ? (
          <ellipse cy={3} rx={6.5} ry={9} fill="#7a2430" stroke={lip} strokeWidth={2.6} />
        ) : mood === 'worry' ? (
          <path d="M-12 4Q-6 -3 0 1.5T12 1" stroke={lip} strokeWidth={4} fill="none" />
        ) : mood === 'tired' ? (
          <path d="M-11 4Q0 -3 11 4" stroke={lip} strokeWidth={4} fill="none" />
        ) : mood === 'think' ? (
          <path d="M-9 1Q1 -2 9 -2" stroke={lip} strokeWidth={4} fill="none" />
        ) : mood === 'blow' ? null : (
          <path d={mood === 'sly' ? `M-11 1Q3 9 13 -5` : 'M-13 -2Q0 9 13 -2'} stroke={lip} strokeWidth={4} fill="none" />
        )}
      </g>
    </g>
  );
};
export const Flower: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 30}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 30})`} stroke="#22202a" strokeWidth={4}>
    {[8, 80, 150, 222, 296].map((a) => (
      <ellipse key={a} cx={0} cy={-19} rx={9.5} ry={14} fill="#fff" transform={`rotate(${a})`} />
    ))}
    {[8, 80, 150, 222, 296].map((a) => (
      <ellipse key={a} cx={0} cy={-17} rx={8} ry={12} fill="#fff" stroke="none" transform={`rotate(${a})`} />
    ))}
    <circle r={8} fill="#ffd23a" stroke="none" />
    <circle r={3.4} fill="#e09a1c" stroke="none" />
  </g>
);
export type PoseId = 'girlticket' | 'girlthink' | 'girlcheer' | 'girlrun' | 'girlread' | 'girlsit' | 'friendblow' | 'friendwave' | 'auntbusy' | 'auntweigh' | 'grandask' | 'granddance';
const FOOT: Partial<Record<PoseId, number>> = {girlticket: 370, girlthink: 210, girlcheer: 330, girlrun: 520, girlsit: 440, friendwave: 330, granddance: 360, grandask: 370, auntbusy: 370}; // x of the standing foot
/**
 * A person. x, y = the ground under the standing foot; k = screen pixels for one picture pixel (all poses share one scale).
 * `under` and `over` are drawn in the picture's own pixels, behind and in front of the body: that is how things sit exactly in a hand.
 */
export const Who: React.FC<{t: number; id: PoseId; x: number; y: number; k: number; mood?: Feel; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; sway?: number; sx?: number; sy?: number; under?: any; over?: any; shadow?: boolean; seed?: number}> = ({
  t, id, x, y, k, mood = 'calm', lx = 0, ly = 0, a = 0, flip, o = 1, sway = 1, sx = 1, sy = 1, under, over, shadow, seed = 0.4,
}) => {
  if (o <= 0) return null;
  const W = 1 / sc(id, 1),
    H = hOf(id, 1) * W,
    fx = FOOT[id] ?? W / 2,
    f = flip ? -1 : 1,
    s = HEAD[id];
  return (
    <g opacity={cl(o)}>
      {shadow && <ellipse cx={x} cy={y - 4 * k} rx={210 * k} ry={24 * k} fill="#4a3a78" opacity=".22" />}
      <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 3.7, seed) * 0.7 * sway}) scale(${f * k * sx} ${k * sy * (1 + sn(t, 2.6, seed) * 0.005 * sway)}) translate(${-fx} ${-H})`}>
        {under}
        {id === 'girlsit' ? (
          <>
            <clipPath id="nospoon">
              <path clipRule="evenodd" d={`M-20 -20H${W + 20}V${H + 20}H-20ZM196 176H229V192H196ZM289 194H384V242H302L291 215Z`} />
            </clipPath>
            <g clipPath="url(#nospoon)">
              <Pic id={id} x={0} y={0} w={W} />
            </g>
          </>
        ) : (
          <Pic id={id} x={0} y={0} w={W} />
        )}
        {s && <Features t={t} s={s} mood={mood} lx={lx * f} ly={ly} seed={seed} />}
        {id === 'friendwave' && <Flower x={303} y={200} r={33} />}
        {id === 'grandask' && (
          <g fill="#2a1a18">
            {[[309, 143, 1], [257, 155, 0.75]].map(([ex, ey, w], i) => {
              const b = blink(t, 1.2);
              return b > 0.5 ? (
                <path key={i} d={`M${ex - 8 * w} ${ey}q${8 * w} 5 ${16 * w} 0`} stroke="#2a1a18" strokeWidth={3.4} fill="none" strokeLinecap="round" />
              ) : (
                <g key={i}>
                  <ellipse cx={ex} cy={ey} rx={10 * w} ry={9} fill="#fffaf2" />
                  <ellipse cx={ex + lx * 4} cy={ey + ly * 3} rx={5.4 * w} ry={6.2} />
                  <circle cx={ex + lx * 4 + 1.6} cy={ey + ly * 3 - 2} r={1.8} fill="#fff" />
                </g>
              );
            })}
          </g>
        )}
        {over}
      </g>
    </g>
  );
};
/** where a point of a picture lands, for something that leaves or reaches a hand */
export const at = (id: PoseId, x: number, y: number, k: number, px: number, py: number, f = 1): [number, number] => [x + f * (px - (FOOT[id] ?? 0.5 / sc(id, 1))) * k, y + (py - hOf(id, 1) / sc(id, 1)) * k];
/** the spoon for girlsit, in her hand: `fill` = soup on it */
export const SpoonU: React.FC = () => <path d="M196 180L262 198" {...line} strokeWidth={13} />;
export const SpoonO: React.FC<{fill?: number}> = ({fill = 1}) => (
  <g {...line}>
    <path d="M198 181L230 189" strokeWidth={13} />
    <path d="M198 181L230 189" stroke="#e8edf5" strokeWidth={6.5} />
    <path d="M266 197L318 211" strokeWidth={13} />
    <path d="M266 197L318 211" stroke="#e8edf5" strokeWidth={6.5} />
    <path d="M308 206Q344 194 386 212Q372 238 342 236Q318 232 308 206Z" fill="url(#g-steel)" strokeWidth={5} />
    {fill > 0.05 && <path d={`M314 208Q346 ${206 - 12 * fill} 380 213Q346 222 314 208Z`} fill="#ff9d4d" strokeWidth={3} />}
  </g>
);

/* ------------------------------------------------ the doors ------------------------------------------------ */
export type Kind = 'concert' | 'dinner' | 'bakery' | 'nap' | 'beach' | 'pony' | 'pudding';
export const TINT: Record<Kind, string> = {concert: LILAC, dinner: LEMON, bakery: CORAL, nap: SKYB, beach: '#5fd3c4', pony: '#f0a868', pudding: '#f58cb8'};
export type Arms = 'down' | 'up' | 'after' | 'hold' | 'clap' | 'hat' | 'feel' | 'wave' | 'think' | 'lean';
const HANDS: Record<Arms, [number, number, number, number]> = {
  // left hand x, y; right hand x, y
  down: [-150, -120, 150, -120],
  up: [-150, -330, 150, -330],
  after: [-232, -188, 118, -140],
  hold: [-50, -128, 70, -128],
  clap: [-18, -150, 18, -150],
  hat: [-150, -120, 60, -430],
  feel: [-150, -120, 92, -178],
  wave: [-150, -120, 168, -330],
  think: [-150, -120, 40, -196],
  lean: [-200, -230, 200, -230],
};
const ARCH = 'M-100 -46V-290Q-100 -376 0 -376Q100 -376 100 -290V-46Z';
const Decor: React.FC<{kind: Kind; t: number}> = ({kind, t}) => (
  <g {...line}>
    {kind === 'concert' &&
      [...Array(9)].map((_, i) => {
        const g = Math.PI * (1 + i / 8),
          on = 0.5 + 0.5 * Math.sin(t * 6 + i * 2.1);
        return <circle key={i} cx={Math.cos(g) * 101} cy={-282 + Math.sin(g) * 95} r={9.5} fill={mixc('#ffe9a0', '#ffffff', on)} strokeWidth={3.5} />;
      })}
    {kind === 'concert' && <path d="M0 -118l9 19l21 3l-15 15l4 21l-19 -10l-19 10l4 -21l-15 -15l21 -3z" fill="#fff6cf" strokeWidth={4} />}
    {kind === 'dinner' && (
      <g>
        <path d="M-112 -312Q0 -236 112 -312" fill="none" stroke="#5aa06a" strokeWidth={9} transform="translate(0 -22)" />
        {[-0.92, -0.6, -0.3, 0, 0.3, 0.6, 0.92].map((q, i) => (
          <g key={i} transform={`translate(${q * 112} ${-334 + (1 - q * q) * 39}) rotate(${sn(t, 2.2, i * 0.2) * 10})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <circle key={a} cx={0} cy={-8} r={7} fill={i % 2 ? '#fff' : '#ff8d9c'} strokeWidth={2.4} transform={`rotate(${a})`} />
            ))}
            <circle r={5} fill="#ffd23a" strokeWidth={2} />
          </g>
        ))}
        <g transform="translate(0 -104)" strokeWidth={4}>
          <circle r={26} fill="#fffdf4" />
          <circle r={15} fill="none" stroke="#e9c04a" strokeWidth={4} />
          <path d="M-42 -20V20M-48 -20V-6Q-42 2 -36 -6V-20M42 -20V20" fill="none" strokeWidth={5} />
        </g>
      </g>
    )}
    {kind === 'bakery' && (
      <g>
        <path d="M-118 -330Q0 -392 118 -330L108 -296Q90 -278 72 -296Q54 -278 36 -296Q18 -278 0 -296Q-18 -278 -36 -296Q-54 -278 -72 -296Q-90 -278 -108 -296Z" fill="#fff" strokeWidth={5} />
        {[-1, 0, 1].map((i) => (
          <path key={i} d={`M${i * 72 - 14} ${-352 + Math.abs(i) * 14}L${i * 74 - 18} -290Q${i * 74} -278 ${i * 74 + 18} -290L${i * 72 + 14} ${-352 + Math.abs(i) * 14}Z`} fill="#ff8d7c" strokeWidth={3} />
        ))}
        <path d="M-40 -96Q-46 -126 0 -128Q46 -126 40 -96Q0 -84 -40 -96Z" fill="url(#g-bread)" strokeWidth={5} />
        <path d="M-18 -118l6 14M2 -120l5 14M20 -116l4 12" stroke="#fff0cc" strokeWidth={5} />
      </g>
    )}
    {kind === 'nap' && (
      <g>
        <path d="M-84 -334Q-60 -430 70 -414Q132 -404 150 -340Q104 -372 84 -330Z" fill="#6f8ff0" strokeWidth={5} />
        <path d="M-30 -404L-14 -338M34 -418L46 -336" stroke="#fff" strokeWidth={13} opacity=".7" />
        <rect x={-96} y={-350} width={190} height={34} rx={17} fill="#fff" strokeWidth={5} />
        <circle cx={152} cy={-334} r={19} fill="#fff" strokeWidth={5} />
        <path d="M14 -130A30 30 0 1 0 22 -84A24 24 0 0 1 14 -130Z" fill="#fff6cf" strokeWidth={4} />
      </g>
    )}
    {kind === 'beach' && (
      <g strokeWidth={4}>
        <path d="M0 -76V-132" strokeWidth={6} />
        <path d="M-46 -122Q0 -172 46 -122Z" fill="#ff8d7c" />
        <path d="M-14 -122Q0 -160 14 -122Z" fill="#fff" />
        <path d="M-60 -74q15 -13 30 0t30 0t30 0t30 0" fill="none" stroke="#fff" strokeWidth={8} />
      </g>
    )}
    {kind === 'pony' && (
      <g strokeWidth={5}>
        <path d="M-40 -346L-34 -396L-8 -362M40 -346L34 -396L8 -362" fill="#f0a868" />
        <path d="M-6 -378Q30 -400 22 -340Q8 -322 -4 -338Q-24 -350 -6 -378Z" fill="#7a4526" />
        <path d="M-24 -112Q-30 -76 0 -74Q30 -76 24 -112" fill="none" stroke="#8b95a8" strokeWidth={13} />
      </g>
    )}
    {kind === 'pudding' && (
      <g strokeWidth={4.5}>
        <path d="M-34 -78L-24 -126H24L34 -78Z" fill="#ffe7a8" />
        <path d="M-26 -126Q0 -150 26 -126L22 -104Q12 -92 6 -106Q-4 -90 -10 -108Q-20 -98 -24 -110Z" fill="#8a4a24" />
        <circle cy={-146} r={9} fill="#ff5a5a" />
      </g>
    )}
  </g>
);
/** a choice. x, y = the ground; ghost: 0 solid, 1 not taken; open: 0 shut, 1 wide open (children = what is behind it) */
export const Door: React.FC<{
  t: number; x: number; y: number; s?: number; kind: Kind; ghost?: number; open?: number; mood?: Mood; lx?: number; ly?: number; arms?: Arms; to?: Arms; p?: number; go?: number; a?: number; sx?: number; sy?: number; shut?: number; badge?: number; badgeText?: string; hat?: number; children?: any; o?: number; seed?: number; tag?: any; keyhole?: number;
}> = ({t, x, y, s = 1, kind, ghost = 0, open = 0, mood = 'calm', lx = 0, ly = 0, arms = 'down', to, p = 0, go = 0, a = 0, sx = 1, sy = 1, shut = 0, badge = 0, badgeText = '₹900', hat = 0, children, o = 1, seed, tag, keyhole = 0}) => {
  if (s <= 0.01 || o <= 0) return null;
  const sd = seed ?? {concert: 0.1, dinner: 0.45, bakery: 0.7, nap: 0.9, beach: 0.2, pony: 0.6, pudding: 0.35}[kind],
    g = cl(ghost),
    ph = t * 9 + sd * 9,
    step = (d: number) => Math.sin(ph + (d > 0 ? Math.PI : 0)) * go,
    bob = g * (-34 + sn(t, 3.1, sd) * 9) - Math.abs(Math.cos(ph)) * 9 * go * (1 - g),
    H0 = HANDS[arms],
    H1 = HANDS[to ?? arms],
    h = H0.map((q, i) => mix(q, H1[i], p) + sn(t, 1.9, sd + i * 0.3) * 4),
    clap = (arms === 'clap' ? 1 - p : 0) + (to === 'clap' ? p : 0),
    cx = Math.abs(Math.sin(t * 11 + sd)) * 26 * clap,
    asleep = kind === 'nap' && shut >= 1;
  const w = Math.cos(cl(open) * 1.25); // the leaf turns on its left edge
  const leaf = (fill: string, face: boolean) => (
    <g>
      <path d={ARCH} fill={fill} {...line} strokeWidth={7} />
      <path d="M-78 -66V-150Q-78 -160 -68 -160H68Q78 -160 78 -150V-66Z" fill="#fff" opacity=".2" />
      <path d="M-82 -282Q-80 -350 -14 -360" stroke="#fff" strokeWidth={9} opacity=".65" fill="none" strokeLinecap="round" />
      <Decor kind={kind} t={t} />
      {face && (
        <g transform="translate(0 -222)">
          <ellipse cx={-52} cy={22} rx={13} ry={8} fill="#ff6a5a" opacity=".35" />
          <ellipse cx={52} cy={22} rx={13} ry={8} fill="#ff6a5a" opacity=".35" />
          <Face t={t} r={96} mood={mood} lx={lx} ly={ly} skin={g > 0.5 ? '#f4f3ff' : mixc(TINT[kind], '#ffffff', 0.25)} ink={INK} seed={sd * 3} gap={0.36} shut={shut} />
        </g>
      )}
      {/* the handle and the keyhole */}
      <g {...line}>
        {keyhole > 0 && <circle cx={74} cy={-136} r={24 + 12 * keyhole} fill="#fff6b0" stroke="none" opacity={0.75 * keyhole} />}
        <rect x={62} y={-196} width={24} height={82} rx={12} fill="url(#g-steel)" strokeWidth={4.5} />
        <circle cx={74} cy={-136} r={6} fill={INK} stroke="none" />
        <path d="M74 -136L70 -122H78Z" fill={INK} stroke="none" />
        <circle cx={74} cy={-176} r={13} fill={kind === 'bakery' ? 'url(#g-bread)' : 'url(#g-brass)'} strokeWidth={4.5} />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.9, sd) * (0.8 + g)}) scale(${s})`} opacity={o}>
      <ellipse cy={2} rx={118 - 20 * g} ry={15 - 4 * g} fill="#4a3a78" opacity={0.24 - 0.1 * g} />
      <g transform={`translate(0 ${bob}) scale(${sx} ${sy})`}>
        {/* legs */}
        <g opacity={1 - g} {...line}>
          {[-1, 1].map((d) => {
            const f = step(d);
            return (
              <g key={d}>
                <path d={`M${d * 44} -50L${d * 44 + f * 24} ${-10 - Math.max(0, Math.cos(ph + (d > 0 ? Math.PI : 0))) * 14 * go}`} strokeWidth={11} />
                <path d={`M${d * 44 + f * 24 - 16} ${-Math.max(0, Math.cos(ph + (d > 0 ? Math.PI : 0))) * 14 * go}q0 -19 17 -19q24 2 24 19z`} fill={kind === 'concert' ? '#dfe5ee' : '#fff'} strokeWidth={5} />
              </g>
            );
          })}
        </g>
        {/* the ghost's hem */}
        {g > 0 && (
          <path
            opacity={g * 0.85}
            d={`M-100 -60L-100 ${-26 + sn(t, 1.6, sd) * 7}Q-75 ${8 + sn(t, 1.3, sd) * 9} -50 ${-22}Q-25 ${8 + sn(t, 1.5, sd + 0.3) * 9} 0 ${-22}Q25 ${8 + sn(t, 1.4, sd + 0.6) * 9} 50 ${-22}Q75 ${8 + sn(t, 1.6, sd + 0.2) * 9} 100 ${-26 + sn(t, 1.7, sd) * 7}V-60Z`}
            fill="#eef0ff"
            stroke={mixc(TINT[kind], INK, 0.35)}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        )}
        {open > 0.02 && (
          <g>
            <Glow x={0} y={-210} r={330 * open} c="#fff3b0" o={0.75 * open} />
            <path d={ARCH} fill="url(#g-light)" {...line} strokeWidth={7} />
            <clipPath id={`in${kind}${Math.round(sd * 100)}`}>
              <path d={ARCH} />
            </clipPath>
            <g clipPath={`url(#in${kind}${Math.round(sd * 100)})`}>{children}</g>
            <path d={ARCH} fill="none" {...line} strokeWidth={9} />
          </g>
        )}
        <g transform={`translate(-100 0) scale(${w} 1) skewY(${-open * 9}) translate(100 0)`}>
          {g < 1 && <g opacity={1 - g * 0.9}>{leaf(`url(#g-${kind})`, true)}</g>}
          {g > 0 && (
            <g opacity={g}>
              <g opacity={0.9}>
                <path d={ARCH} fill="url(#g-ghost)" stroke={mixc(TINT[kind], INK, 0.3)} strokeWidth={7} strokeLinejoin="round" />
                <path d={ARCH} fill={TINT[kind]} opacity=".2" />
              </g>
              <g opacity=".62">
                <Decor kind={kind} t={t} />
              </g>
              <g transform="translate(0 -222)">
                <Face t={t} r={96} mood={mood} lx={lx} ly={ly} skin="#f1effd" ink={INK} seed={sd * 3} gap={0.36} shut={shut} />
              </g>
              <g {...line} opacity=".85">
                <rect x={62} y={-196} width={24} height={82} rx={12} fill="#f4f6ff" strokeWidth={4.5} />
                <circle cx={74} cy={-176} r={13} fill="#fff" strokeWidth={4.5} />
                <circle cx={74} cy={-136} r={6} fill={INK} stroke="none" />
              </g>
            </g>
          )}
        </g>
        {badge > 0 && (
          <g transform={`translate(20 -404) rotate(${-5 + sn(t, 2.1) * 3}) scale(${badge})`} {...line}>
            <path d="M0 46V26" strokeWidth={8} />
            <rect x={-92} y={-44} width={184} height={74} rx={14} fill="#fff" strokeWidth={6} />
            <Txt x={0} y={13} s={54} c="#c9473c">
              {badgeText}
            </Txt>
          </g>
        )}
        {/* arms and gloves */}
        {!asleep && (
          <g {...line} opacity={1 - g * 0.12}>
            {[0, 1].map((i) => {
              const d = i ? 1 : -1,
                hx = h[i * 2] + d * cx + step(-d) * 16,
                hy = h[i * 2 + 1];
              return (
                <g key={i}>
                  <path d={`M${d * 102} -196Q${(d * 150 + hx) / 2 + d * 22} ${(-196 + hy) / 2 + 26} ${hx} ${hy}`} strokeWidth={10} fill="none" stroke={g > 0.5 ? '#5d5680' : INK} />
                  <circle cx={hx} cy={hy} r={17} fill="#fff" strokeWidth={5} />
                  <path d={`M${hx - 6} ${hy - 4}v8M${hx + 4} ${hy - 5}v8`} strokeWidth={3} />
                </g>
              );
            })}
          </g>
        )}
        {hat > 0 && (
          <g transform={`translate(${mix(h[2], 0, 1 - cl(hat - 1))} ${mix(-376, h[3] - 6, cl(hat - 1))}) rotate(${cl(hat - 1) * 24})`} opacity={cl(hat * 2)} {...line}>
            <path d="M-46 2V-44Q0 -58 46 -44V2Z" fill="#fff" strokeWidth={5} />
            <path d="M-46 -8Q0 4 46 -8V4H-46Z" fill={TINT[kind]} strokeWidth={4} />
            <ellipse cy={5} rx={78} ry={13} fill="#fff" strokeWidth={5} />
          </g>
        )}
        {asleep &&
          [0, 1, 2].map((i) => {
            const q = (t * 0.35 + i / 3) % 1;
            return (
              <Txt key={i} x={112 + q * 70} y={-330 - q * 120} s={34 + q * 36} c="#5a6fd0" o={Math.sin(q * Math.PI)}>
                z
              </Txt>
            );
          })}
        {tag && <g transform="translate(74 -170)">{tag}</g>}
      </g>
    </g>
  );
};

/* ------------------------------------------------ tag, key, ticket, receipt ------------------------------------------------ */
/** the one price tag of the film. (0, 0) is where its string is tied */
export const PriceTag: React.FC<{t: number; s?: number; a?: number; text?: string[]; o?: number}> = ({t, s = 1, a = 0, text = ['ONE', 'BIRTHDAY'], o = 1}) =>
  s <= 0.01 ? null : (
    <g transform={`rotate(${a + sn(t, 1.7) * 5}) scale(${s})`} opacity={o} {...line}>
      <path d="M-9 0Q-16 26 0 50Q16 26 9 0" fill="none" stroke="#c9473c" strokeWidth={5} />
      <path d="M-34 46L-124 86V194Q-124 206 -112 206H112Q124 206 124 194V86L34 46Z" fill="url(#g-kraft)" strokeWidth={7} />
      <path d="M-110 94L-30 58H30L110 94" fill="none" stroke="#fff" strokeWidth={5} opacity=".7" />
      <circle cy={66} r={10} fill="#fff" strokeWidth={5} />
      {text.map((q, i) => (
        <Txt key={i} x={0} y={(text.length === 1 ? 168 : 130) + i * 50} s={q === '?' ? 104 : q.length > 9 ? 26 : q.length > 8 ? 30 : q.length > 6 ? 39 : 46} c="#a8322c">
          {q}
        </Txt>
      ))}
    </g>
  );
/** her one evening */
export const Key: React.FC<{t: number; x: number; y: number; s?: number; a?: number; ghost?: number; o?: number}> = ({t, x, y, s = 1, a = 0, ghost = 0, o = 1}) =>
  s <= 0.01 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o * (1 - ghost * 0.35)} {...line}>
      {/* the bow is at the origin, the teeth point down */}
      <rect x={-13} y={60} width={26} height={150} rx={9} fill={ghost ? '#f1f2ff' : 'url(#g-steel)'} strokeWidth={6} />
      <path d="M10 152H50V172H34V182H52V204H10Z" fill={ghost ? '#f1f2ff' : 'url(#g-steel)'} strokeWidth={6} />
      <circle r={78} fill={ghost ? '#f1f2ff' : 'url(#g-steel)'} strokeWidth={7} />
      <circle r={56} fill={ghost ? '#ffffff' : '#fffaf0'} strokeWidth={5} />
      <path d="M-52 -40A66 66 0 0 1 10 -66" stroke="#fff" strokeWidth={9} fill="none" />
      {/* the hours stay the right way up, however the key turns */}
      <g transform={`rotate(${-a})`}>
        <Txt x={0} y={17} s={48} c={ghost ? '#7a78a8' : '#5b3fa0'}>
          6–9
        </Txt>
      </g>
      <path d={`M${88 + sn(t, 1.3) * 4} -70l5 -16l5 16l16 5l-16 5l-5 16l-5 -16l-16 -5z`} fill="#fff" strokeWidth={3} opacity={ghost ? 0 : 0.6 + 0.4 * sn(t, 1.1)} />
    </g>
  );
/** a third of the key, from the scene where she tries everything */
export const KeyBit: React.FC<{x: number; y: number; s?: number; a?: number; n: number}> = ({x, y, s = 1, a = 0, n}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <clipPath id={'kb' + n}>
      <path d={['M-120 -100H120V34L70 18L40 44L0 22L-40 46L-120 20Z', 'M-120 20L-40 46L0 22L40 44L70 18L120 34V130L20 118L-6 138L-30 122L-120 136Z', 'M-120 136L-30 122L-6 138L20 118L120 130V240H-120Z'][n]} />
    </clipPath>
    <g clipPath={`url(#kb${n})`} transform={`translate(0 ${[0, -80, -170][n]})`}>
      <Key t={0} x={0} y={0} />
    </g>
  </g>
);
/** the ticket. turn: 0 front, 1 back */
export const Ticket: React.FC<{t: number; x: number; y: number; s?: number; a?: number; turn?: number; o?: number; free?: number; sag?: number; string?: number}> = ({t, x, y, s = 1, a = 0, turn = 0, o = 1, free = 1, string = 1}) => {
  const f = Math.cos(turn * Math.PI),
    backSide = f < 0;
  const shape = 'M-190 -92H190V-26A26 26 0 0 0 190 26V92H-190V26A26 26 0 0 0 -190 -26Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * Math.max(0.04, Math.abs(f))} ${s})`} opacity={o} {...line}>
      <path d={shape} fill={backSide ? 'url(#g-paper)' : 'url(#g-concert)'} strokeWidth={8} />
      <path d="M118 -82V82" stroke="#fff" strokeWidth={6} strokeDasharray="4 15" />
      {backSide ? (
        <g>
          <path d="M-166 -68H94V68H-166Z" fill="none" stroke="#cdbfe8" strokeWidth={5} strokeDasharray="14 12" />
          <Txt x={-36} y={38} s={118} c="#b79be8" o={0.9}>
            ?
          </Txt>
          <circle cx={154} cy={0} r={13} fill="#fff" strokeWidth={6} />
          {string > 0 && <path d={`M154 0Q${190 + sn(t, 1.4) * 14} 70 ${168 + sn(t, 1.4) * 22} 142`} fill="none" stroke="#c9473c" strokeWidth={7} />}
        </g>
      ) : (
        <g>
          <path d="M-168 -70H96" stroke="#fff" strokeWidth={6} opacity=".7" />
          <g transform={`translate(-42 0) scale(${free})`}>
            <text textAnchor="middle" y={35} fontFamily={fontFamily} fontWeight={800} fontSize={96} fill="#fff" stroke={INK} strokeWidth={15} paintOrder="stroke">
              FREE
            </text>
          </g>
          <path d="M154 -44l10 22l24 3l-18 16l5 24l-21 -12l-21 12l5 -24l-18 -16l24 -3z" fill="#ffe07a" strokeWidth={5} transform="translate(0 6)" />
        </g>
      )}
    </g>
  );
};
export type Row = [string, string?, number?]; // left, right, moment it prints
/** a small honest receipt, hanging down from (x, y). `len` = how much of it is out of the slot, in rows */
export const Receipt: React.FC<{t: number; x: number; y: number; s?: number; a?: number; rows: Row[]; face?: Mood | null; w?: number; slot?: number; lx?: number; ly?: number; stamp?: any; blink?: number}> = ({t, x, y, s = 1, a = 0, rows, face = null, w = 640, slot = 0, lx = 0, ly = 0, stamp}) => {
  const RH = 86,
    top = face ? 118 : 34,
    out = rows.reduce((n, r) => n + (r[2] === undefined ? 1 : pr(t, r[2] - 0.32, r[2] + 0.05, eo)), 0),
    H = top + out * RH + 26,
    teeth = Math.round(w / 26),
    zig = [...Array(teeth)].map((_, i) => `l${-w / teeth / 2} 13l${-w / teeth / 2} -13`).join('');
  if (s <= 0.01) return null;
  const id = `rc${Math.round(x)}${Math.round(w)}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 3.3) * 0.7}) scale(${s})`} {...line}>
      <clipPath id={id}>
        <rect x={-w} y={0} width={2 * w} height={H + 60} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={`M${-w / 2 + 10} 12H${w / 2 + 10}V${H + 8}${zig}Z`} fill="#4a3a78" opacity=".16" stroke="none" />
        <path d={`M${-w / 2} 0H${w / 2}V${H}${zig}Z`} fill="url(#g-paper)" strokeWidth={6} />
        <g>
          {face && (
            <g transform="translate(0 66)">
              <Face t={t} r={112} mood={face} lx={lx} ly={ly} skin="#fdfaf2" ink={INK} seed={0.3} gap={0.42} />
            </g>
          )}
          {rows.map(([l, r], i) => {
            const yy = top + i * RH + 56,
              only = r === undefined;
            if (out < i + 0.6) return null;
            return (
              <g key={i}>
                {i > 0 && <path d={`M${-w / 2 + 34} ${yy - 58}H${w / 2 - 34}`} stroke="#c9bfdc" strokeWidth={4} strokeDasharray="3 13" />}
                <Txt x={only ? 0 : -w / 2 + 36} y={yy} s={only ? 52 : 46} c={only ? '#5b3fa0' : INK} anchor={only ? 'middle' : 'start'}>
                  {l}
                </Txt>
                {r !== undefined && (
                  <Txt x={w / 2 - 36} y={yy} s={46} c={l === 'COST' ? '#c9372c' : INK} anchor="end">
                    {r}
                  </Txt>
                )}
              </g>
            );
          })}
        </g>
      </g>
      {slot > 0 && (
        <g opacity={slot}>
          <rect x={-w / 2 - 34} y={-15} width={w + 68} height={30} rx={15} fill="url(#g-steel)" strokeWidth={6} />
          <rect x={-w / 2 - 8} y={-4} width={w + 16} height={8} rx={4} fill={INK} stroke="none" />
        </g>
      )}
      {stamp}
    </g>
  );
};
export const Stamp: React.FC<{t: number; a: number; x: number; y: number; s?: number; r?: number; c?: string; children: string}> = ({t, a, x, y, s = 60, r = -9, c = '#c9372c', children}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.16, ei),
    w = children.length * s * 0.68 + s * 0.9;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${mix(2.4, 1, p)})`} opacity={cl(p * 1.6)}>
      <rect x={-w / 2} y={-s * 0.78} width={w} height={s * 1.56} rx={s * 0.24} fill="#fff" fillOpacity=".82" stroke={c} strokeWidth={s * 0.12} />
      <Txt x={0} y={s * 0.35} s={s} c={c}>
        {children}
      </Txt>
    </g>
  );
};
/** a big word on a white card with a coloured edge: easy to read on every picture */
export const Word: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 76, c = '#5b3fa0', r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.2, b, ei)),
    w = [...children].reduce((n, q) => n + (/[MW]/.test(q) ? 0.92 : /[I.,:!' ]/.test(q) ? 0.34 : 0.7), 0) * s + s * 1.1;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 4}) rotate(${r + sn(t, 4.3) * 0.4}) scale(${Math.max(0, p)})`} {...line}>
      <rect x={-w / 2 + 8} y={-s * 0.82 + 12} width={w} height={s * 1.64} rx={s * 0.4} fill="#4a3a78" opacity=".22" stroke="none" />
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.64} rx={s * 0.4} fill="#fff" stroke={c} strokeWidth={s * 0.11} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke="none" textLength={w - s * 1.1} lengthAdjust="spacingAndGlyphs">
        {children}
      </text>
    </g>
  );
};

/* ------------------------------------------------ things ------------------------------------------------ */
/** h = the hour as a number, 17.5 is half past five; arc: how much of 6 to 9 is coloured in */
export const Clock: React.FC<{t: number; x: number; y: number; s?: number; h: number; arc?: number; mood?: Mood; ring?: number}> = ({t, x, y, s = 1, h, arc = 0, mood = 'calm', ring = 0}) => {
  const a0 = Math.PI,
    a1 = Math.PI + (Math.PI / 2) * arc,
    P = (g: number, r: number) => `${Math.sin(g) * r} ${-Math.cos(g) * r}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ring * Math.sin(t * 40) * 5}) scale(${s})`} {...line}>
      <circle cx={6} cy={10} r={122} fill="#4a3a78" opacity=".18" stroke="none" />
      <circle r={120} fill="url(#g-brass)" strokeWidth={7} />
      <circle r={100} fill="#fffdf6" strokeWidth={5} />
      {arc > 0.01 && <path d={`M0 0L${P(a0, 96)}A96 96 0 0 1 ${P(a1, 96)}Z`} fill={LILAC} opacity=".75" stroke="none" />}
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-4} y={-94} width={8} height={i % 3 ? 11 : 20} rx={3} fill={INK} stroke="none" transform={`rotate(${i * 30})`} />
      ))}
      <g opacity=".9">
        <Face t={t} r={100} mood={mood} skin="#fffdf6" ink={INK} seed={2} />
      </g>
      <rect x={-6.5} y={-54} width={13} height={62} rx={6} fill="#5b3fa0" strokeWidth={3} transform={`rotate(${(h % 12) * 30})`} />
      <rect x={-4.5} y={-84} width={9} height={94} rx={4} fill="#e0564a" strokeWidth={3} transform={`rotate(${(h % 1) * 360})`} />
      <circle r={9} fill="#ffd84a" strokeWidth={4} />
    </g>
  );
};
export const Phone: React.FC<{t: number; x: number; y: number; s?: number; a?: number; ring?: number; children?: any; id: string}> = ({t, x, y, s = 1, a = 0, ring = 0, children, id}) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 13)) * 34 * ring}) rotate(${a + Math.sin(t * 34) * 7 * ring}) scale(${s})`} {...line}>
    {ring > 0 &&
      [-1, 1].map((d) => (
        <g key={d} opacity={0.5 + 0.5 * Math.sin(t * 16)}>
          <path d={`M${d * 136} -270q${d * 26} 40 0 84M${d * 170} -296q${d * 44} 66 0 136`} stroke="#e0564a" strokeWidth={9} fill="none" />
        </g>
      ))}
    <rect x={-112} y={-430} width={224} height={430} rx={36} fill="#f4f0ff" strokeWidth={8} />
    <clipPath id={id}>
      <rect x={-96} y={-414} width={192} height={398} rx={24} />
    </clipPath>
    <g clipPath={`url(#${id})`}>
      <rect x={-100} y={-420} width={200} height={410} fill="#cfe9fb" />
      {children}
    </g>
    <rect x={-96} y={-414} width={192} height={398} rx={24} fill="none" strokeWidth={4} />
    <rect x={-30} y={-406} width={60} height={13} rx={6} fill={INK} stroke="none" />
    <path d="M-104 -250V-380Q-100 -418 -66 -420" stroke="#fff" strokeWidth={5} fill="none" />
  </g>
);
export const Flame: React.FC<{t: number; x: number; y: number; s?: number; i?: number; lean?: number}> = ({t, x, y, s = 1, i = 0, lean = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 0.5, i * 0.31) * 7 + lean}) scale(${s} ${s * (1 + sn(t, 0.36, i * 0.17) * 0.12)})`}>
    <path d="M0 -34Q13 -14 10 -5Q6 4 0 4Q-6 4 -10 -5Q-13 -14 0 -34Z" fill="url(#g-flame)" stroke="#e07a2a" strokeWidth={2.4} />
  </g>
);
/** candles standing on a line; lit(i) from 0 to 1 */
const Candles: React.FC<{t: number; n: number; x0: number; x1: number; y: (q: number) => number; h?: number; lit: (i: number) => number; lean?: number}> = ({t, n, x0, x1, y, h = 40, lit, lean = 0}) => (
  <g {...line}>
    {[...Array(n)].map((_, i) => {
      const q = n === 1 ? 0.5 : i / (n - 1),
        x = mix(x0, x1, q),
        yy = y(q),
        l = lit(i),
        sm = (t * 0.9 + i * 0.13) % 1;
      if (l < 0) return null;
      return (
        <g key={i}>
          <rect x={x - 4.5} y={yy - h} width={9} height={h} rx={3} fill={['#ff9fb0', '#b79be8', '#8ecff4', '#fff'][i % 4]} strokeWidth={2.6} />
          {l > 0.05 ? <Flame t={t} x={x} y={yy - h - 3} s={0.8 * l} i={i} lean={lean} /> : <path d={`M${x} ${yy - h - 6}q${8 + sm * 6} -14 0 -28q-8 -12 0 -24`} stroke="#c9c3dc" strokeWidth={3.4} fill="none" opacity={Math.sin(sm * Math.PI) * 0.8} />}
        </g>
      );
    })}
  </g>
);
export const Cake: React.FC<{t: number; x: number; y: number; s?: number; lit?: (i: number) => number; lean?: number; slice?: number}> = ({t, x, y, s = 1, lit = () => 1, lean = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
    <ellipse cy={6} rx={206} ry={24} fill="#4a3a78" opacity=".2" stroke="none" />
    <path d="M-196 -10Q0 30 196 -10Q190 10 0 18Q-190 10 -196 -10Z" fill="url(#g-steel)" strokeWidth={5} />
    <path d="M-160 -108V-16Q0 16 160 -16V-108Z" fill="#fff1c9" strokeWidth={6} />
    <path d="M-160 -62Q0 -34 160 -62V-46Q0 -18 -160 -46Z" fill="#ff9fb0" strokeWidth={3} />
    <path d="M-164 -112Q0 -150 164 -112V-84Q150 -62 134 -80Q116 -50 96 -74Q74 -44 52 -70Q28 -46 4 -68Q-22 -42 -46 -70Q-70 -48 -92 -74Q-114 -52 -132 -80Q-150 -62 -164 -84Z" fill="#fff" strokeWidth={6} />
    <ellipse cy={-114} rx={164} ry={25} fill="#fffaf0" strokeWidth={6} />
    {[-130, -88, 88, 130].map((q) => (
      <circle key={q} cx={q} cy={-114 + (Math.abs(q) > 100 ? 2 : 10)} r={9} fill="#ff5a6a" strokeWidth={3} />
    ))}
    <Candles t={t} n={18} x0={-118} x1={118} y={(q) => -112 + Math.sin(q * 34) * 9} h={52} lit={lit} lean={lean} />
  </g>
);
export const Loaf: React.FC<{t: number; x: number; y: number; s?: number; n: number; mood?: Mood}> = ({t, x, y, s = 1, n, mood = 'calm'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
    <ellipse cy={2} rx={200} ry={18} fill="#4a3a78" opacity=".22" stroke="none" />
    <path d="M-178 0Q-206 -30 -182 -82Q-150 -138 0 -140Q150 -138 182 -82Q206 -30 178 0Z" fill="url(#g-bread)" strokeWidth={7} />
    <path d="M-120 -112q16 22 6 48M-44 -128q18 22 6 52M36 -128q18 22 6 52M112 -114q16 20 6 46" stroke="#ffe7b8" strokeWidth={10} fill="none" opacity=".85" />
    <g transform="translate(0 -46)">
      <Face t={t} r={104} mood={mood} skin="#dd9a48" ink={INK} seed={1.4} gap={0.5} />
    </g>
    <Candles t={t} n={18} x0={-150} x1={150} y={(q) => -132 + (q * 2 - 1) ** 2 * 44} h={46} lit={(i) => (i < n ? 1 : -1)} />
  </g>
);
/** the soup bowl: level 0 to 1 */
export const Bowl: React.FC<{t: number; x: number; y: number; s?: number; level: number; steam?: number}> = ({t, x, y, s = 1, level, steam = 1}) => {
  const ry = mix(6, 24, level),
    yy = mix(-76, -88, level),
    rx = mix(30, 138, level);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
      <ellipse cy={4} rx={150} ry={18} fill="#4a3a78" opacity=".2" stroke="none" />
      <path d="M-150 -92Q-146 -10 -54 0H54Q146 -10 150 -92Z" fill="url(#g-white)" strokeWidth={7} />
      <ellipse cy={-92} rx={150} ry={30} fill="#eef1fa" strokeWidth={7} />
      <clipPath id={`bw${Math.round(x)}`}>
        <ellipse cy={-92} rx={144} ry={26} />
      </clipPath>
      {level > 0.02 && (
        <g clipPath={`url(#bw${Math.round(x)})`}>
          <ellipse cy={yy - 4} rx={rx} ry={ry} fill="#ff9d4d" strokeWidth={4} />
          <ellipse cx={-rx * 0.3} cy={yy - 8} rx={rx * 0.3} ry={5} fill="#ffc98a" stroke="none" />
          <path d={`M${rx * 0.2} ${yy - 4}q12 -9 24 0q-12 8 -24 0`} fill="#5aa06a" strokeWidth={2.4} />
        </g>
      )}
      <path d="M-128 -62Q-116 -22 -66 -12" stroke="#fff" strokeWidth={9} fill="none" />
      <path d="M-96 -34Q0 -14 96 -34" stroke={LILAC} strokeWidth={8} fill="none" />
      {steam > 0 &&
        [-50, 0, 50].map((q, i) => (
          <path key={q} d={`M${q} -128q${16 * sn(t, 2, i * 0.3)} -26 0 -52t0 -50`} stroke="#fff" strokeWidth={9} fill="none" opacity={steam * (0.45 + 0.25 * sn(t, 2.4, i * 0.3))} />
        ))}
    </g>
  );
};
/** side view, driving to the right; the window is open: `inside` is drawn behind the door panel */
export const Car: React.FC<{t: number; x: number; y: number; s?: number; c?: string; roof?: string; taxi?: boolean; go?: number; mood?: Mood; inside?: any; flip?: boolean; doorOpen?: number; lx?: number; a?: number}> = ({t, x, y, s = 1, c = LEMON, roof = '#fffdf4', taxi, go = 0, mood = 'calm', inside, flip, doorOpen = 0, lx = 0.5, a = 0}) => {
  const bump = Math.abs(Math.sin(t * 17)) * 5 * go;
  return (
    <g transform={`translate(${x} ${y - bump}) rotate(${a}) scale(${flip ? -s : s} ${s})`} {...line}>
      <ellipse cy={bump} rx={330} ry={18} fill="#3c3560" opacity=".25" stroke="none" />
      <path d="M-168 -168L-122 -286Q-116 -300 -98 -300H92Q110 -300 122 -286L190 -168Z" fill="#bfe3f6" strokeWidth={7} />
      <clipPath id={`car${Math.round(s * 1000)}${taxi ? 1 : 0}`}>
        <path d="M-168 -160L-122 -286Q-116 -300 -98 -300H92Q110 -300 122 -286L190 -160Z" />
      </clipPath>
      <g clipPath={`url(#car${Math.round(s * 1000)}${taxi ? 1 : 0})`}>{inside}</g>
      <path d="M-178 -166L-130 -292Q-122 -314 -98 -314H96Q118 -314 130 -294L200 -166H176L112 -280Q108 -288 96 -288H24V-166H4V-288H-96Q-106 -288 -110 -280L-150 -166Z" fill={roof} strokeWidth={7} />
      <path d="M-318 -46V-116Q-314 -160 -262 -168L190 -168Q286 -160 312 -128Q326 -108 322 -46Q320 -34 306 -34H-304Q-318 -34 -318 -46Z" fill={c} strokeWidth={8} />
      <path d="M-300 -124Q-290 -150 -250 -154H190Q262 -150 290 -126" stroke="#fff" strokeWidth={9} opacity=".65" fill="none" />
      {taxi && (
        <g>
          {[...Array(17)].map((_, i) => (
            <rect key={i} x={-306 + i * 36} y={-88 + (i % 2) * 14} width={18} height={14} fill={INK} stroke="none" />
          ))}
          <path d="M-30 -314L-22 -350H52L60 -314Z" fill="#fff" strokeWidth={6} />
          <Txt x={15} y={-321} s={27} c="#5b3fa0">
            TAXI
          </Txt>
        </g>
      )}
      <path d="M14 -166V-40M-150 -166V-40" strokeWidth={5} opacity=".6" />
      <rect x={-52} y={-136} width={44} height={13} rx={6} fill="#fff" strokeWidth={4} />
      {doorOpen > 0.01 && <path d={`M-150 -166L${-150 - 90 * doorOpen} -150V-20L-150 -40Z`} fill={mixc(c, '#ffffff', 0.25)} strokeWidth={7} />}
      {/* the face is on the bonnet */}
      <g transform="translate(256 -112)">
        <Face t={t} r={82} mood={mood} lx={lx} skin={c} ink={INK} seed={1.1} gap={0.42} />
      </g>
      <rect x={-326} y={-60} width={40} height={20} rx={8} fill="#fff" strokeWidth={5} />
      <rect x={292} y={-60} width={40} height={20} rx={8} fill="#fff" strokeWidth={5} />
      {[-192, 196].map((w) => (
        <g key={w} transform={`translate(${w} -40)`}>
          <circle r={56} fill="#4a4560" strokeWidth={7} />
          <g transform={`rotate(${go ? t * 700 : 0})`}>
            <circle r={30} fill="url(#g-steel)" strokeWidth={5} />
            {[0, 72, 144, 216, 288].map((g) => (
              <circle key={g} cx={0} cy={-17} r={5} fill={INK} stroke="none" transform={`rotate(${g})`} />
            ))}
          </g>
        </g>
      ))}
    </g>
  );
};
export const Bun: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
    <path d="M-34 0Q-44 -34 0 -38Q44 -34 34 0Q0 9 -34 0Z" fill="url(#g-bread)" strokeWidth={5} />
    <path d="M-12 -31q-4 9 0 18M8 -33q-3 9 2 18" stroke="#fff0cc" strokeWidth={4.5} fill="none" />
  </g>
);
/** a hill of buns standing on (x, y); n of them */
export const Buns: React.FC<{x: number; y: number; s?: number; rows?: number; p?: number}> = ({x, y, s = 1, rows = 5, p = 1}) => {
  const all: [number, number][] = [];
  for (let r = 0; r < rows; r++) for (let i = 0; i < rows - r; i++) all.push([(i - (rows - r - 1) / 2) * 62 + (rnd(r * 9 + i) - 0.5) * 6, -r * 31]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {all.map(([bx, by], i) => {
        const q = cl(p * all.length - i);
        return q <= 0 ? null : <Bun key={i} x={bx} y={by - (1 - eo(q)) * 160} s={0.4 + 0.6 * q} />;
      })}
    </g>
  );
};
/** the wedding cake: grown = how many of its eight floors are there; it stands on (x, y) and is about 620 tall */
export const Tower: React.FC<{t: number; x: number; y: number; s?: number; grown?: number; ghost?: number; lift?: number; mood?: Mood; tag?: any; squash?: number}> = ({t, x, y, s = 1, grown = 8, ghost = 0, lift = 0, mood = 'calm', tag, squash = 1}) => {
  const n = Math.floor(grown + 1e-6),
    FH = 74,
    W = (i: number) => 330 - i * 28;
  const edge = ghost > 0.5 ? '#6c5f9a' : INK;
  return (
    <g transform={`translate(${x} ${y - ghost * (26 + 8 * sn(t, 3))}) rotate(${sn(t, 2.7) * 0.6}) scale(${s} ${s * squash})`} stroke={edge} strokeLinejoin="round" strokeLinecap="round" opacity={1 - ghost * 0.22}>
      <ellipse cy={4} rx={210} ry={20} fill="#4a3a78" opacity={0.2 * (1 - ghost)} stroke="none" />
      <path d="M-200 0Q0 26 200 0Q190 -18 0 -18Q-190 -18 -200 0Z" fill={ghost > 0.5 ? '#f4f5ff' : 'url(#g-steel)'} strokeWidth={6} />
      {[...Array(8)].map((_, i) => {
        const q = cl(grown - i);
        if (q <= 0) return null;
        const w = W(i),
          b = -10 - i * FH,
          e = back(q),
          col = ghost > 0.5 ? ['#ffffff', '#f6f4ff'][i % 2] : ['#fffdf6', '#ffe6ea', '#fffdf6', '#efe6ff'][i % 4];
        return (
          <g key={i} transform={`translate(0 ${b}) scale(${0.5 + 0.5 * e} ${e})`}>
            <rect x={-w / 2} y={-FH} width={w} height={FH} rx={12} fill={col} strokeWidth={6} />
            <path d={`M${-w / 2 - 5} ${-FH + 2}Q0 ${-FH - 10} ${w / 2 + 5} ${-FH + 2}V${-FH + 15}` + [...Array(6)].map((_, j) => `q${-(w + 10) / 24} ${j % 2 ? 20 : 13} ${-(w + 10) / 12} 0q${-(w + 10) / 24} ${j % 2 ? -8 : -5} ${-(w + 10) / 12} 0`).join('') + 'Z'} fill={ghost > 0.5 ? '#fff' : i % 2 ? '#ff9fb0' : '#fff'} strokeWidth={4.5} />
            {i !== 1 && [...Array(Math.max(2, 5 - (i >> 1)))].map((_, j, z) => {
              const wx = -w / 2 + 44 + ((w - 118) * j) / Math.max(1, z.length - 1);
              return <path key={j} d={`M${wx - 10} -12V-32Q${wx} -44 ${wx + 10} -32V-12Z`} fill={ghost > 0.5 ? '#eceaff' : (Math.floor(t * 0.7 + i * 1.7 + j) % 4) ? '#ffe59a' : '#bfe3f6'} strokeWidth={3.4} />;
            })}
            {i === 4 && (
              <g strokeWidth={4}>
                <rect x={-w / 2 - 48} y={-14} width={56} height={12} rx={4} fill="#fff" />
                {[0, 1, 2, 3].map((j) => (
                  <path key={j} d={`M${-w / 2 - 44 + j * 14} -14V-34`} />
                ))}
                <path d={`M${-w / 2 - 48} -36H${-w / 2 + 4}`} strokeWidth={6} />
              </g>
            )}
          </g>
        );
      })}
      {n >= 8 && (
        <g transform={`translate(0 ${-10 - 8 * FH}) scale(${popIn(grown, 8, 0.12) || 1})`} strokeWidth={5}>
          <path d="M-34 -4Q-34 -52 0 -52Q34 -52 34 -4Z" fill="#fff" />
          <path d="M0 -52V-76" />
          <path d="M0 -92C-8 -110 -30 -100 -20 -82Q-14 -72 0 -64Q14 -72 20 -82C30 -100 8 -110 0 -92Z" fill="#ff7a8c" />
        </g>
      )}
      {/* the lift, on the outside */}
      {grown > 1 && (
        <g strokeWidth={4}>
          <rect x={26} y={-10 - Math.min(8, grown) * FH} width={34} height={Math.min(8, grown) * FH} rx={8} fill="#dff3ff" fillOpacity=".8" />
          <rect x={28} y={-10 - 44 - lift * (Math.min(8, grown) * FH - 52)} width={30} height={40} rx={6} fill={ghost > 0.5 ? '#fff' : LEMON} />
          <circle cx={43} cy={-10 - 30 - lift * (Math.min(8, grown) * FH - 52)} r={6} fill="#fff" strokeWidth={3} />
        </g>
      )}
      <g transform={`translate(-24 ${-10 - FH * Math.min(1.42, grown * 0.5)})`}>
        <Face t={t} r={120} mood={mood} skin={ghost > 0.5 ? '#fff' : '#fff2ee'} ink={INK} seed={2.2} gap={0.5} />
      </g>
      {tag && <g transform="translate(-150 -120)">{tag}</g>}
    </g>
  );
};
export const Hat: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; knead?: number; glove?: number}> = ({t, x, y, s = 1, seed = 0, knead = 1, glove = 1}) => {
  const q = t * 6 + seed * 1.05,
    b = Math.abs(Math.sin(q)) * 12 * knead;
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s})`} {...line}>
      <path d="M-52 0V-46Q-92 -52 -84 -92Q-74 -126 -38 -116Q-20 -148 8 -132Q42 -146 56 -116Q92 -114 86 -78Q82 -50 54 -46V0Z" fill="url(#g-white)" strokeWidth={6} />
      <path d="M-52 -22H54" strokeWidth={4} opacity=".5" />
      <path d="M-26 -52v-26M4 -52v-32M32 -52v-24" strokeWidth={4} opacity=".35" />
      {glove > 0 &&
        [-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * 66} ${26 - b * 0.4 + Math.max(0, Math.sin(q + (d > 0 ? Math.PI : 0))) * 22 * knead})`}>
            <path d="M-22 14Q-28 -20 0 -22Q28 -20 22 14Z" fill="#fff" strokeWidth={5} />
            <path d="M-7 -8v14M6 -8v14" strokeWidth={3.4} />
          </g>
        ))}
    </g>
  );
};
export const Mixer: React.FC<{t: number; x: number; y: number; s?: number; on?: number; mood?: Mood}> = ({t, x, y, s = 1, on = 0, mood = 'sly'}) => (
  <g transform={`translate(${x + Math.sin(t * 50) * 1.6 * on} ${y}) scale(${s})`} {...line}>
    <ellipse cy={4} rx={190} ry={20} fill="#4a3a78" opacity=".22" stroke="none" />
    <path d="M-180 0Q-184 -34 -140 -34H150Q178 -34 176 0Z" fill="url(#g-bakery)" strokeWidth={7} />
    <path d="M84 -30L70 -250H150L160 -30Z" fill="url(#g-bakery)" strokeWidth={7} />
    <g transform="translate(-54 -54)">
      <path d={`M0 -120V${-20}`} strokeWidth={12} stroke="#8792a8" />
      <path d={`M${-34 * Math.cos(t * 16 * on)} -72Q0 10 ${34 * Math.cos(t * 16 * on)} -72`} fill="none" stroke="#8792a8" strokeWidth={8} />
      <path d="M-104 -110Q-98 14 -40 20H40Q98 14 104 -110Z" fill="url(#g-steel)" strokeWidth={7} />
      <ellipse cy={-110} rx={104} ry={17} fill="#fff4d8" strokeWidth={6} />
      <path d="M-78 -76Q-72 -18 -40 -4" stroke="#fff" strokeWidth={9} fill="none" />
    </g>
    <path d="M-150 -238Q-164 -330 -70 -338H110Q172 -334 172 -286Q172 -238 110 -236H-110Q-146 -224 -150 -238Z" fill="url(#g-bakery)" strokeWidth={7} />
    <path d="M-124 -300Q-110 -322 -66 -322H92" stroke="#fff" strokeWidth={9} fill="none" opacity=".7" />
    <circle cx={140} cy={-286} r={18} fill="url(#g-steel)" strokeWidth={5} />
    <g transform="translate(-40 -282)">
      <Face t={t} r={78} mood={mood} skin="#ff9685" ink={INK} seed={0.8} gap={0.44} />
    </g>
    <g transform="translate(100 -338) rotate(4)">
      <path d="M-46 0L-46 -34L-22 -14L0 -44L22 -14L46 -34V0Z" fill="url(#g-brass)" strokeWidth={5} />
    </g>
  </g>
);
export type ShoeKind = 0 | 1 | 2 | 3 | 4;
const SHOE = [
  // trainer, heel, sandal, loafer, long boot
  <g key="0"><path d="M-70 -2V-54Q-40 -60 -24 -48L30 -28Q72 -22 74 -2Z" fill="#ff8d7c" strokeWidth={6} /><path d="M-72 0H78V12Q0 18 -72 12Z" fill="#fff" strokeWidth={5} /><path d="M-14 -44l12 -10M6 -34l12 -10" stroke="#fff" strokeWidth={6} /></g>,
  <g key="1"><path d="M-66 -70Q-52 -40 -10 -26Q36 -16 72 0Q50 14 20 10Q-20 0 -44 -30L-54 12H-66Q-72 -40 -66 -70Z" fill="#8ecff4" strokeWidth={6} /></g>,
  <g key="2"><path d="M-72 0H78V12H-72Z" fill="#dd9a48" strokeWidth={5} /><path d="M-50 0Q-46 -56 -22 -54Q0 -30 8 0M22 0Q34 -34 56 0" fill="none" stroke="#ffd84a" strokeWidth={15} /><path d="M-50 0Q-46 -56 -22 -54Q0 -30 8 0" fill="none" strokeWidth={3} opacity=".4" /></g>,
  <g key="3"><path d="M-72 0V-44Q-50 -58 -28 -44Q30 -40 70 -14Q80 -6 76 4Z" fill="url(#g-brown)" strokeWidth={6} /><path d="M-72 0H78V12H-72Z" fill="#3d2416" strokeWidth={4} /><path d="M-18 -44Q10 -22 28 -32" fill="none" stroke="#e9c39a" strokeWidth={6} /></g>,
  <g key="4"><path d="M-62 0V-138H4V-46Q56 -40 72 -14Q80 -4 76 4Z" fill="#f58cb8" strokeWidth={6} /><path d="M-64 0H78V12H-64Z" fill="#7a3558" strokeWidth={4} /></g>,
];
export const Shoe: React.FC<{k: number; x: number; y: number; s?: number; a?: number; flip?: boolean}> = ({k, x, y, s = 1, a = 0, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s}) translate(0 -12)`} {...line}>
    <ellipse cy={14} rx={82} ry={9} fill="#4a3a78" opacity=".2" stroke="none" />
    {SHOE[((k % 5) + 5) % 5]}
  </g>
);
/** the silver boots, drawn like the painted ones */
export const Boots: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...line}>
    {[-46, 14].map((q, i) => (
      <g key={q} transform={`translate(${q} ${i * 7})`}>
        <path d="M-44 0V-104H10V-52Q52 -44 66 -14Q72 -4 66 4H-44Z" fill="url(#g-steel)" strokeWidth={6} />
        <path d="M-16 -104V-58Q-8 -52 0 -58V-104Z" fill="#8a94aa" strokeWidth={4} />
        <path d="M-46 4H70" strokeWidth={9} />
        <path d="M-32 -90V-30M24 -36Q44 -30 52 -16" stroke="#fff" strokeWidth={7} fill="none" />
      </g>
    ))}
    <path d={`M62 -92l5 -18l5 18l18 5l-18 5l-5 18l-5 -18l-18 -5z`} fill="#fff" strokeWidth={3} opacity={0.6 + 0.4 * sn(t, 0.9)} />
  </g>
);

/* ------------------------------------------------ ways of showing places ------------------------------------------------ */
/** the front part of a painting again, over the people who stand behind it (a table, a counter, the edge of a stage) */
export const Over: React.FC<{id: string; d: string; name: string}> = ({id, d, name}) => (
  <g>
    <clipPath id={name}>
      <path d={d} />
    </clipPath>
    <g clipPath={`url(#${name})`}>
      <Pic id={id} x={-96} y={-54} w={2112} />
    </g>
  </g>
);
// the cloth, and the flowers and glasses that stand on it
export const TABLE = 'M-96 858H2016V1140H-96ZM330 860L340 815L318 790L308 745L330 700L365 678L400 690L437 735L430 790L395 815L402 860ZM225 860V800H273V860ZM1555 860L1565 815L1535 790L1528 740L1550 700L1560 650L1590 630L1620 690L1657 740L1645 790L1615 815L1625 860Z';
export const COUNTER = 'M-96 949H2016V1140H-96Z';
export const STAGE = 'M-96 1052Q960 1006 2016 1052V1140H-96Z';
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#fff'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2150} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={36 * (1 - p) + 10} />}
    </g>
  );
/** one shot follows another at moment `at`, sliding in from a side (dir 1 = from the right) */
export const Whip: React.FC<{t: number; at: number; dir?: number; a: any; b: any; d?: number; up?: boolean}> = ({t, at, dir = 1, a, b, d = 0.42, up}) => {
  const p = pr(t, at - d / 2, at + d / 2, eio),
    q = (n: number) => (up ? `translate(0 ${n * 1080 * dir})` : `translate(${n * 1920 * dir} 0)`);
  return (
    <g>
      {p < 1 && <g transform={q(-p)}>{a}</g>}
      {p > 0 && <g transform={q(1 - p)}>{b}</g>}
    </g>
  );
};
/** coloured beams from above, for the concert */
export const Beams: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={o}>
    {[...Array(6)].map((_, i) => {
      const x = 160 + i * 320,
        g = sn(t, 2.6 + (i % 3) * 0.5, i * 0.21) * 24 + (960 - x) * 0.012;
      return (
        <g key={i} transform={`translate(${x} -60) rotate(${-g})`}>
          <defs>
            <linearGradient id={'bm' + i} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={['#d9b8ff', '#fff0a0', '#ffb8a8'][i % 3]} stopOpacity=".95" />
              <stop offset="1" stopColor={['#d9b8ff', '#fff0a0', '#ffb8a8'][i % 3]} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M-14 0H14L170 1150H-170Z" fill={`url(#bm${i})`} opacity={0.42 + 0.14 * sn(t, 0.9, i * 0.3)} />
        </g>
      );
    })}
  </g>
);
export const Notes: React.FC<{t: number; x: number; y: number; n?: number; a?: number; w?: number; h?: number; o?: number}> = ({t, x, y, n = 8, w = 900, h = 560, o = 1}) => (
  <g {...line} opacity={o}>
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.42 + rnd(i * 3)) % 1,
        X = x + (rnd(i * 7) - 0.5) * w + sn(t, 1.7, rnd(i)) * 30,
        c = [LILAC, LEMON, CORAL, SKYB][i % 4];
      return (
        <g key={i} transform={`translate(${X} ${y - q * h}) rotate(${sn(t, 1.3, rnd(i)) * 16}) scale(${0.8 + rnd(i * 5) * 0.7})`} opacity={Math.sin(q * Math.PI)}>
          <path d={i % 2 ? 'M14 0V-78Q40 -66 38 -36' : 'M-24 0V-76L38 -90V-14'} fill="none" strokeWidth={9} />
          <ellipse cx={i % 2 ? 0 : -38} rx={18} ry={13} fill={c} strokeWidth={6} transform="rotate(-18)" />
          {i % 2 === 0 && <ellipse cx={24} cy={-14} rx={18} ry={13} fill={c} strokeWidth={6} transform="rotate(-18 24 -14)" />}
        </g>
      );
    })}
  </g>
);
/** the audience in front of the front row: raised hands with small lights, seen from the stage */
export const Hands: React.FC<{t: number; y?: number; n?: number; skip?: [number, number]; o?: number}> = ({t, y = 1075, n = 13, skip, o = 1}) => (
  <g {...line} opacity={o}>
    {[...Array(n)].map((_, i) => {
      const x = 40 + (i * 1840) / (n - 1) + rnd(i) * 40;
      if (skip && x > skip[0] && x < skip[1]) return null;
      const up = Math.abs(sn(t, 0.98, 0)) * 42 + rnd(i * 3) * 46,
        c = ['#b9764f', '#8d5638', '#d99a6c', '#a86a45'][i % 4],
        sl = [LILAC, LEMON, CORAL, SKYB, '#fff'][i % 5];
      return (
        <g key={i} transform={`translate(${x} ${y - up}) rotate(${sn(t, 1.96, rnd(i) * 0.1) * 9})`}>
          <path d="M-26 210L-20 60H20L26 210Z" fill={sl} strokeWidth={6} />
          <path d="M-15 64V6Q-24 -10 -20 -30Q-16 -38 -10 -28L-6 -10V-46Q0 -56 6 -46V-12L10 -42Q18 -50 21 -38L19 4L15 64Z" fill={c} strokeWidth={5} />
        </g>
      );
    })}
  </g>
);
