// The cast and props of this film. People and places are painted (pictures.json). Cups, flags, stairs, bus, hats and goat are drawn here, so that they can act.
import React from 'react';
import {Eye, Face as KitFace, Pic, Place, Txt as KitTxt, back, blink, cl, eio, eo, hOf, kf, mix, mixc, pr, rnd, sc, sn, type Mood, type View} from '@kit';

export const INK = '#2a1b22',
  RED = '#dd2f45',
  BLUE = '#2563c9',
  HONEY = '#f6b42c',
  PLUM = '#6a2a62',
  IVORY = '#fff8ea';
export type T = {t: number};
export type XY = [number, number];
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** there between two moments, with soft ends */
export const during = (t: number, a: number, b: number, d = 0.25) => cl(Math.min((t - a) / d, (b - t) / d));
/** the kit's face; its shock has heavy brows that read as anger, so here shock is wide eyes and a small round mouth */
const Face: React.FC<React.ComponentProps<typeof KitFace>> = (q) =>
  q.mood === 'shock' ? (
    <g>
      {[-1, 1].map((d) => (
        <Eye key={d} x={d * q.r * (q.gap ?? 0.34)} y={-q.r * 0.07} r={q.r * 0.15} ry={q.r * 0.2} lx={q.lx ?? 0} ly={q.ly ?? 0} p={0.42} skin={q.skin} closed={Math.max(q.shut ?? 0, blink(q.t, q.seed ?? 0))} line={q.ink} />
      ))}
      <ellipse cy={q.r * 0.38} rx={q.r * 0.1} ry={q.r * 0.13} fill={q.ink} stroke="none" />
    </g>
  ) : (
    <KitFace {...q} />
  );
/** the kit's text, without the outline of the group around it */
export const Txt: React.FC<React.ComponentProps<typeof KitTxt>> = (q) => (
  <g stroke="none">
    <KitTxt {...q} />
  </g>
);
/** an amount the Indian way: 1,00,36,000 */
export const inr = (n: number) => {
  const s = String(Math.round(n));
  if (s.length <= 3) return s;
  return s.slice(0, -3).replace(/\B(?=(\d\d)+(?!\d))/g, ',') + ',' + s.slice(-3);
};
export const NINE = [20000, 30000, 30000, 40000, 40000, 40000, 50000, 50000, 60000];
export const RICH = 100000000;

export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['red', '#ff7a80', '#e0364a', '#a81a34'],
        ['blue', '#6fa4f2', '#2a66cc', '#153f92'],
        ['honey', '#ffe08a', '#f6b42c', '#cf8412'],
        ['plum', '#a65a9a', '#6f2d66', '#421540'],
        ['china', '#ffffff', '#f7f5f2', '#d5d2dc'],
        ['stone', '#fbf3e2', '#eadcc2', '#c9b593'],
        ['stone2', '#e8d9bd', '#d8c5a2', '#b69e78'],
        ['paper', '#ffffff', '#fffaf0', '#efe3cf'],
        ['brass', '#fff0b8', '#e3b04c', '#a5741e'],
        ['steel', '#ffffff', '#cbd2de', '#8d97ab'],
        ['tea', '#f7b04a', '#d9822b', '#a9541a'],
        ['samosa', '#ffdc8f', '#eaa544', '#b86d1e'],
        ['goat', '#ffffff', '#f7efe2', '#d8c8b4'],
        ['coral', '#ffb3a0', '#f4735e', '#c44a40'],
        ['sky', '#d8f0ff', '#92cdf2', '#5b9fd2'],
        ['lilac', '#e6d9ff', '#b9a0ea', '#8a6cc6'],
        ['white', '#ffffff', '#f1f3f8', '#c9cfdd'],
        ['cream', '#fff8ea', '#f3e2c4', '#cfb58d'],
        ['pink', '#ffd9e6', '#f59bbd', '#cf6590'],
        ['lemon', '#fff6a8', '#ffdf43', '#dba916'],
        ['ginger', '#f7dcae', '#d9ab6c', '#a87439'],
        ['navy', '#4a6390', '#27406b', '#142444'],
        ['glass', '#ffffff', '#dff2fb', '#b5dbee'],
      ] as const
    ).map(([id, a, b, c]) => (
      <linearGradient key={id} id={'g-' + id} x1="0" y1="0" x2=".8" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset=".5" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </linearGradient>
    ))}
    <linearGradient id="g-counter" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f6f1ea" />
      <stop offset="1" stopColor="#e2d9cd" />
    </linearGradient>
    <radialGradient id="g-gold" cx=".4" cy=".3" r=".9">
      <stop offset="0" stopColor="#fff7c4" />
      <stop offset=".5" stopColor="#ffd34a" />
      <stop offset="1" stopColor="#d9901a" />
    </radialGradient>
    <radialGradient id="g-pearl" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#f6ecf4" />
      <stop offset=".75" stopColor="#d9e4ef" />
      <stop offset="1" stopColor="#b9a5c4" />
    </radialGradient>
  </defs>
);
const line = {stroke: INK, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
/** a soft shadow on the ground */
export const Sh: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.2}) => (
  <ellipse cx={x} cy={y} rx={Math.max(w, 1)} ry={Math.max(w * 0.12, 1)} fill="#3a2a4a" opacity={o} />
);

/* ------------------------------------------------ people: painted bodies, drawn faces ------------------------------------------------ */
export type Feel = 'calm' | 'happy' | 'laugh' | 'shock' | 'worry' | 'think' | 'sly' | 'taste';
type Spec = {
  eyes: XY3[];
  nose?: XY3;
  mouth: XY3;
  dir: number;
  skin: string;
  foot: number;
  prof?: boolean;
  lip?: string;
  rims?: [number, number, number, boolean][]; // x, y, r, broken in the painting: drawn again
  brows?: boolean; // painted already
};
type XY3 = [number, number, number];
const SK = '#cc8d5f';
// all in the picture's own pixels, read off the heads with a ruler. foot = the middle between the feet
const HEAD: Record<string, Spec> = {
  zoyaguide: {eyes: [[246, 186, 1], [287, 185, 0.8]], nose: [280, 208, 1], mouth: [270, 231, 0.95], dir: 1, skin: SK, foot: 215},
  zoyathink: {eyes: [[137, 147, 1], [187, 147, 1]], nose: [163, 170, 0.9], mouth: [163, 193, 0.72], dir: 0, skin: SK, foot: 112},
  zoyawalk: {eyes: [[403, 150, 0.8]], mouth: [408, 194, 0.8], dir: 1, skin: SK, prof: true, foot: 320},
  richhail: {eyes: [[318, 181, 0.72], [368, 181, 0.86]], nose: [337, 207, 1], mouth: [342, 234, 0.95], dir: -1, skin: SK, foot: 372, brows: true, rims: [[316, 180, 22, true]]},
  richsorry: {eyes: [[391, 156, 0.9], [456, 156, 0.9]], nose: [423, 182, 0.9], mouth: [423, 207, 0.95], dir: 0, skin: SK, foot: 424, brows: true},
  richsit: {eyes: [[324, 153, 0.72], [380, 153, 0.86]], nose: [346, 180, 1], mouth: [351, 206, 0.95], dir: -1, skin: SK, foot: 214, brows: true, rims: [[322, 152, 24, true]]},
  pintosign: {eyes: [[166, 180, 1], [211, 179, 0.8]], nose: [203, 203, 1], mouth: [192, 227, 0.95], dir: 1, skin: SK, foot: 222, lip: '#a8433d'},
  pintoshock: {eyes: [[158, 148, 1], [204, 147, 0.8]], nose: [196, 171, 1], mouth: [185, 197, 0.95], dir: 1, skin: SK, foot: 312, lip: '#a8433d'},
  pintotaste: {eyes: [[349, 149, 1], [396, 148, 0.8]], nose: [388, 171, 1], mouth: [384, 198, 0.72], dir: 1, skin: SK, foot: 273, lip: '#a8433d'},
  pintotray: {eyes: [[390, 146, 1], [344, 145, 0.8]], nose: [352, 169, 1], mouth: [363, 195, 0.95], dir: -1, skin: SK, foot: 362, lip: '#a8433d'},
  ladypurse: {eyes: [[222, 145, 1], [268, 143, 0.8]], nose: [259, 166, 1], mouth: [249, 189, 0.85], dir: 1, skin: '#de9e69', foot: 212, lip: '#a8433d'},
  mancheer: {eyes: [[344, 213, 1], [299, 213, 0.82]], nose: [306, 237, 1], mouth: [311, 277, 0.95], dir: -1, skin: '#cf8e5d', foot: 330},
};
export type Who = keyof typeof HEAD;
const Features: React.FC<{t: number; s: Spec; mood: Feel; lx: number; ly: number; seed: number}> = ({t, s, mood, lx, ly, seed}) => {
  const shut = mood === 'laugh' || mood === 'taste',
    lid = mood === 'sly' ? 0.4 : 0,
    big = (mood === 'shock' ? 1.2 : 1) * (s.rims || s.brows ? 0.95 : 1),
    bl = blink(t, seed),
    lift = {calm: 0, happy: -2.5, laugh: -3, shock: -7, worry: -3, think: -3, sly: 1, taste: -1}[mood],
    [mx, my, mw] = s.mouth,
    lip = s.lip || '#8f3a35',
    d = s.dir;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {s.rims?.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#eec3ab" stroke="#c22c42" strokeWidth={5.4} />
      ))}
      {s.eyes.map(([x, y, w], i) => {
        const out = s.prof ? -d : Math.sign(x - s.eyes[1 - i][0]),
          rx = 10.4 * w * big,
          ry = 11.6 * big * (1 - bl * 0.92),
          px = cl(lx + (s.prof ? d * 0.55 : 0), -1, 1) * rx * 0.36,
          py = cl(ly, -1, 1) * 4,
          id = `ey${Math.round(x)}${Math.round(y)}${Math.round(rx * 2)}`,
          tilt = mood === 'worry' ? -out * 13 : mood === 'sly' ? out * 9 : mood === 'think' && i ? -8 * out : out * 4;
        return (
          <g key={i}>
            {!s.brows && <ellipse cx={x - out * 2} cy={y + 26} rx={11 * w} ry={6} fill="#f2694f" opacity=".26" />}
            {!s.brows && <path d={`M${-12.5 * w} 2Q0 -6.5 ${12.5 * w} 1.5`} transform={`translate(${x} ${y - 21 + lift}) rotate(${tilt})`} stroke={s.lip && s.skin === SK ? '#7c7681' : '#231c26'} strokeWidth={4.8} fill="none" />}
            {shut ? (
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
                  {lid > 0 && <rect x={x - 18} y={y - 22} width={36} height={11 + 22 * lid} fill={s.brows ? '#e3ab8d' : s.skin} />}
                </g>
                <path d={`M${x - rx * 1.04} ${y - ry * (lid ? 0.1 : 0.25)}Q${x} ${y - ry * (lid ? 0.35 : 1.62)} ${x + rx * 1.04} ${y - ry * (lid ? 0.1 : 0.25)}`} stroke="#231c26" strokeWidth={3.8} fill="none" />
                {!s.brows && <path d={`M${x + out * rx} ${y - ry * 0.3}l${out * 4.5} -4`} stroke="#231c26" strokeWidth={3} />}
              </>
            )}
          </g>
        );
      })}
      {s.nose && (
        <path
          d={d ? `M${s.nose[0] - d * 2} ${s.nose[1] - 11}Q${s.nose[0] + d * 9} ${s.nose[1] + 1} ${s.nose[0] - d} ${s.nose[1] + 3}` : `M${s.nose[0] - 5} ${s.nose[1] + 1}Q${s.nose[0]} ${s.nose[1] + 5} ${s.nose[0] + 5} ${s.nose[1] + 1}`}
          stroke="#9a5a38"
          strokeWidth={3.4}
          fill="none"
        />
      )}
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
        ) : mood === 'taste' ? (
          <path d="M-9 3q4 -7 9 -1q4 -6 9 1" stroke={lip} strokeWidth={4.4} fill="none" />
        ) : mood === 'think' ? (
          <path d="M-9 1Q1 -2 9 -2" stroke={lip} strokeWidth={4} fill="none" />
        ) : (
          <path d={mood === 'sly' ? `M-11 1Q3 9 13 -5` : 'M-13 -2Q0 9 13 -2'} stroke={lip} strokeWidth={4} fill="none" />
        )}
      </g>
    </g>
  );
};
type PP = {t: number; id: Who; x: number; y: number; gh: number; mood?: Feel; lx?: number; ly?: number; flip?: boolean; a?: number; o?: number; seed?: number; sx?: number; sy?: number; children?: any};
/** x, y = the middle between the feet; gh = how tall a grown-up stands on the screen. children are drawn in the picture's own pixels, over the hands */
export const Person: React.FC<PP> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, flip, a = 0, o = 1, seed = 0.4, sx = 1, sy = 1, children}) => {
  if (o <= 0) return null;
  const s = HEAD[id],
    W = 1 / sc(id, 1),
    H = hOf(id, W),
    k = gh / 1250;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * sx} ${k * sy * (1 + sn(t, 2.8, seed) * 0.0035)}) translate(${-s.foot} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <Features t={t} s={s} mood={mood} lx={flip ? -lx : lx} ly={ly} seed={seed} />
      {children}
    </g>
  );
};
/** where a pixel of a person's picture lands on the screen (without lean) */
export const hand = (id: Who, x: number, y: number, gh: number, px: number, py: number, flip = false): XY => {
  const k = gh / 1250,
    W = 1 / sc(id, 1);
  return [x + (flip ? -1 : 1) * (px - HEAD[id].foot) * k, y - (hOf(id, W) - py) * k];
};
/** her tour flag, drawn in the picture's pixels of zoyaguide: the fist is at 557, 62 */
export const TourFlag: React.FC<T> = ({t}) => (
  <g {...line} strokeWidth={6}>
    <path d="M557 150L557 -210" strokeWidth={16} />
    <path d="M557 150L557 -210" stroke="#e3b04c" strokeWidth={8} />
    <path d={`M561 -206Q640 ${-226 + sn(t, 1.1) * 14} 720 ${-168 + sn(t, 1.1, 0.2) * 16}Q640 ${-140 + sn(t, 1.1, 0.1) * 10} 561 -104Z`} fill="url(#g-honey)" />
    <path d="M530 40Q528 62 536 84L580 84Q588 60 578 40Q556 28 530 40Z" fill="#c8865a" strokeWidth={5} />
    <path d="M532 56h44M534 70h44" strokeWidth={3} />
  </g>
);

/* ------------------------------------------------ the tea room and its counter ------------------------------------------------ */
/** the painted counter once more, in front of whoever stands behind it. Use inside <Place> */
export const CounterFront: React.FC<{id: 'tearoom' | 'kitchen'}> = ({id}) => (
  <g>
    <clipPath id={'cf' + id}>
      <path d={id === 'tearoom' ? 'M112 820L232 780H1690L1802 822V1140H112Z' : 'M-100 914H2020V1140H-100Z'} />
    </clipPath>
    <g clipPath={`url(#cf${id})`}>
      <Pic id={id} x={-96} y={-54} w={2112} />
    </g>
  </g>
);
export const Room: React.FC<{v: View; behind?: any; children?: any; kitchen?: boolean}> = ({v, behind, children, kitchen}) => (
  <Place id={kitchen ? 'kitchen' : 'tearoom'} v={v} d={1}>
    {behind}
    <CounterFront id={kitchen ? 'kitchen' : 'tearoom'} />
    {children}
  </Place>
);
/** a close view of the marble counter, for close-ups in front of the blurred room. Its top edge is at y */
export const Marble: React.FC<{y: number}> = ({y}) => (
  <g>
    <rect x={-1400} y={y} width={6400} height={150} fill="url(#g-counter)" stroke={INK} strokeWidth={5} />
    {[...Array(17)].map((_, i) => (
      <path key={i} d={`M${-900 + i * 330} ${y + 26 + rnd(i) * 60}q90 ${20 * (rnd(i * 3) - 0.5)} 170 ${30 * (rnd(i * 5) - 0.5)}`} stroke="#c9c0ba" strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" />
    ))}
    <rect x={-1400} y={y + 150} width={6400} height={900} fill="#efe6d8" stroke={INK} strokeWidth={5} />
    <rect x={-1400} y={y + 150} width={6400} height={34} fill="#cbbba2" opacity={0.6} />
    <rect x={-1400} y={y + 196} width={6400} height={14} fill="url(#g-brass)" stroke={INK} strokeWidth={3} />
  </g>
);
/** the price sign: it hangs from the ceiling and turns. turn: 0 shows `front`, 0.5 is edge-on, 1 shows `rear`, and so on */
export const PriceSign: React.FC<{t: number; x: number; y: number; s?: number; front?: string; rear?: string; turn?: number; top?: number; tick?: number; swing?: number}> = ({t, x, y, s = 1, front, rear, turn = 0, top = -420, tick = 0, swing = 0}) => {
  const c = Math.cos(turn * Math.PI),
    txt = c >= 0 ? front : rear,
    k = Math.max(Math.abs(c), 0.03),
    fs = txt && txt.length > 5 ? 98 : 150;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 3.7) * 0.8 + swing}) scale(${s})`} {...line} strokeWidth={6}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 170 * k} -130L${d * 170 * k} ${top}`} strokeWidth={14} />
          <path d={`M${d * 170 * k} -130L${d * 170 * k} ${top}`} stroke="#e3b04c" strokeWidth={6} strokeDasharray="14 10" />
        </g>
      ))}
      <g transform={`scale(${k} 1)`}>
        <rect x={-246} y={-136} width={492} height={272} rx={30} fill="url(#g-brass)" />
        <rect x={-228} y={-118} width={456} height={236} rx={18} fill={c >= 0 ? '#fffdf6' : '#fffdf6'} strokeWidth={4} />
        <rect x={-214} y={-104} width={428} height={56} rx={12} fill="url(#g-blue)" strokeWidth={3} />
        <Txt x={0} y={-60} s={44} c="#fff">
          ONE TEA
        </Txt>
        {txt && (
          <Txt x={0} y={txt.length > 5 ? 68 : 82} s={fs} c={RED}>
            {txt}
          </Txt>
        )}
        {tick > 0 && (
          <g transform={`translate(214 -118) scale(${tick}) rotate(${sn(t, 2) * 4})`}>
            <circle r={62} fill="url(#g-gold)" />
            <path d="M-28 2L-8 24L30 -22" strokeWidth={14} fill="none" stroke="#7a4a08" />
          </g>
        )}
      </g>
    </g>
  );
};

/* ------------------------------------------------ the ten cups ------------------------------------------------ */
/** a white tea cup with two short legs. It carries one folded slip like a sail. x, y = its feet; about 100 wide at s = 1 */
export const Cup: React.FC<{
  t: number;
  x: number;
  y: number;
  s?: number;
  slip?: string;
  open?: number;
  mast?: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  go?: number;
  sit?: number;
  a?: number;
  seed?: number;
  level?: number;
  shut?: number;
  scarf?: boolean;
  arms?: number;
  o?: number;
  fs?: number;
  roll?: number;
}> = ({t, x, y, s = 1, roll = 1, slip, open = 1, mast = 100, mood = 'calm', lx = 0, ly = 0, go = 0, sit = 0, a = 0, seed = 0, level = 0, shut = 0, scarf, arms = 0, o = 1, fs = 36}) => {
  const st = go ? Math.sin(t * 11 + seed * 2.1) : 0,
    up = go ? Math.abs(Math.cos(t * 11 + seed * 2.1)) * 9 * go : 0,
    full = slip ? slip.length * fs * 0.6 + 34 : 0,
    w = Math.max(full * roll, 40),
    leg = 26 * (1 - sit),
    wv = sn(t, 1.7, seed * 0.17) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a + st * 3 * go})`} opacity={o} {...line} strokeWidth={5}>
      {leg > 2 &&
        [-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${d * 15} ${-leg - 4}L${d * 17 + st * d * 8} ${-5 - Math.max(0, st * d) * 9 * go}`} strokeWidth={8} />
            <ellipse cx={d * 21 + st * d * 8} cy={-5 - Math.max(0, st * d) * 9 * go} rx={13} ry={6.5} fill="url(#g-blue)" strokeWidth={4} />
          </g>
        ))}
      <g transform={`translate(0 ${-leg - up})`}>
        {slip && open > 0.02 && (
          <g>
            <path d={`M0 -70L0 ${-70 - mast - 62}`} strokeWidth={9} />
            <path d={`M0 -70L0 ${-70 - mast - 62}`} stroke="#e9c98f" strokeWidth={4} />
            <g transform={`translate(0 ${-70 - mast - 30}) scale(${open} 1) rotate(${wv * 0.5})`}>
              <path d={`M${-w / 2} ${-30 + wv}Q${-w / 4} ${-38 - wv} 0 -30T${w / 2} ${-30 - wv}L${w / 2} ${32 - wv}Q${w / 4} ${40 + wv} 0 32T${-w / 2} ${32 + wv}Z`} fill="url(#g-paper)" strokeWidth={4.4} />
              {roll >= 1 ? (
                <Txt x={0} y={fs * 0.36} s={fs} c="#1c3f86">
                  {slip}
                </Txt>
              ) : (
                <g>
                  <clipPath id="roll">
                    <rect x={-w / 2} y={-60} width={w - 14} height={120} />
                  </clipPath>
                  <g clipPath="url(#roll)">
                    <Txt x={(full - w) / 2} y={fs * 0.36} s={fs} c="#1c3f86">
                      {slip}
                    </Txt>
                  </g>
                  <rect x={w / 2 - 22} y={-38} width={26} height={78} rx={12} fill="url(#g-cream)" strokeWidth={4} />
                </g>
              )}
            </g>
          </g>
        )}
        <path d="M44 -62Q86 -66 80 -38Q74 -14 38 -22" strokeWidth={17} fill="none" />
        <path d="M44 -62Q86 -66 80 -38Q74 -14 38 -22" stroke="#f4f1f2" strokeWidth={8} fill="none" />
        <path d="M-54 -78Q-52 -8 -24 0H24Q52 -8 54 -78Z" fill="url(#g-china)" />
        <ellipse cy={-78} rx={54} ry={12} fill="#e9e4ea" />
        {level > 0 && <ellipse cy={-77} rx={47} ry={9} fill="url(#g-tea)" strokeWidth={2} />}
        <path d="M-46 -60Q0 -48 46 -60" stroke={RED} strokeWidth={4} fill="none" opacity={0.85} />
        <g transform="translate(0 -36)">
          <Face t={t} r={52} mood={mood} lx={lx} ly={ly} skin="#f7f5f2" ink={INK} seed={seed} gap={0.36} shut={shut} />
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * 32} cy={12} rx={7} ry={4.4} fill="#ff8d7c" opacity=".55" stroke="none" />
          ))}
        </g>
        {scarf && (
          <g>
            <path d="M-46 -14Q0 8 46 -14L44 4Q0 24 -44 4Z" fill="url(#g-plum)" strokeWidth={4} />
            <path d={`M-40 0Q${-70 - sn(t, 0.7) * 8} ${-8 + sn(t, 0.5) * 6} -104 ${-20 + sn(t, 0.6) * 12}L-100 ${-2 + sn(t, 0.6) * 12}Q-70 14 -34 14Z`} fill="url(#g-plum)" strokeWidth={4} />
          </g>
        )}
        {arms > 0 &&
          [-1, 1].map((d) => (
            <g key={d}>
              <path d={`M${d * 47} -36Q${d * 72} ${-36 - 20 * arms} ${d * 74} ${-34 - 56 * arms}`} strokeWidth={8} fill="none" />
              <circle cx={d * 74} cy={-36 - 60 * arms} r={9} fill="#fff" strokeWidth={4} />
            </g>
          ))}
      </g>
    </g>
  );
};

/* ------------------------------------------------ the three flags ------------------------------------------------ */
export type FlagName = 'MEAN' | 'MEDIAN' | 'MODE';
const FLAGC: Record<FlagName, string> = {MEAN: 'red', MEDIAN: 'blue', MODE: 'honey'};
export const COL: Record<FlagName, string> = {MEAN: RED, MEDIAN: BLUE, MODE: '#e39a10'};
/** three enamel plates, alike but for the colour. x, y = its feet, or the foot of its pole */
export const Flag: React.FC<{
  t: number;
  n: FlagName;
  x: number;
  y: number;
  s?: number;
  pole?: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  a?: number;
  go?: number;
  arms?: number;
  hat?: boolean;
  shut?: number;
  blank?: boolean;
  o?: number;
}> = ({t, n, x, y, s = 1, pole = 0, mood = 'calm', lx = 0, ly = 0, a = 0, go = 0, arms = 0, hat, shut = 0, blank, o = 1}) => {
  const st = go ? Math.sin(t * 12) : 0,
    H = pole || 42,
    hue = FLAGC[n],
    big = mood === 'shock' ? 1.18 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a + st * 3})`} opacity={o} {...line} strokeWidth={6}>
      {pole > 0 ? (
        <g>
          <path d={`M0 0L0 ${-H - 10}`} strokeWidth={17} />
          <path d={`M0 0L0 ${-H - 10}`} stroke="#e3b04c" strokeWidth={8} />
        </g>
      ) : (
        [-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${d * 34} ${-H - 4}L${d * 36 + st * d * 14} ${-7 - Math.max(0, st * d) * 14}`} strokeWidth={11} />
            <ellipse cx={d * 42 + st * d * 14} cy={-7 - Math.max(0, st * d) * 14} rx={19} ry={9} fill={`url(#g-${hue})`} strokeWidth={5} />
          </g>
        ))
      )}
      <g transform={`translate(0 ${-H})`}>
        {arms !== 0 &&
          [-1, 1].map((d) => (
            <g key={d}>
              <path d={`M${d * 108} -58Q${d * 142} ${-58 - 10 * arms} ${d * 140} ${-58 - 70 * arms}`} strokeWidth={11} fill="none" />
              <circle cx={d * 140} cy={-60 - 76 * arms} r={13} fill="#fff" strokeWidth={5} />
            </g>
          ))}
        {/* eyes sit on the upper edge */}
        {[-1, 1].map((d) => (
          <circle key={d} cx={d * 30} cy={-122} r={29 * big} fill={`url(#g-${hue})`} />
        ))}
        <rect x={-116} y={-116} width={232} height={114} rx={26} fill={`url(#g-${hue})`} />
        <rect x={-103} y={-103} width={206} height={88} rx={17} fill="none" stroke="#fff" strokeWidth={4} opacity={0.75} />
        {[-1, 1].map((d) => {
          const c = mood === 'happy' || mood === 'laugh' ? 1 : Math.max(shut, blink(t, 0.3));
          return c > 0.9 ? (
            <path key={d} d={shut ? `M${d * 30 - 17} -126q17 14 34 0` : `M${d * 30 - 17} -118q17 -20 34 0`} strokeWidth={6} fill="none" />
          ) : (
            <g key={d}>
              <ellipse cx={d * 30} cy={-122} rx={21 * big} ry={22 * big * (1 - c)} fill="#fff" strokeWidth={4} />
              <circle cx={d * 30 + lx * 9} cy={-122 + ly * 9} r={mood === 'shock' ? 7 : 10.5} fill={INK} stroke="none" />
              <circle cx={d * 30 + lx * 9 + 4} cy={-126 + ly * 9} r={3.4} fill="#fff" stroke="none" />
            </g>
          );
        })}
        {!blank && (
          <text x={0} y={-40} textAnchor="middle" fontFamily="inherit" stroke="none">
            {''}
          </text>
        )}
        {!blank && (
          <Txt x={0} y={-39} s={n === 'MEDIAN' ? 45 : 54}>
            {n}
          </Txt>
        )}
        {mood === 'shock' ? (
          <ellipse cx={0} cy={-12} rx={8} ry={8} fill="#5a1020" strokeWidth={3} />
        ) : (
          <path d={mood === 'worry' ? 'M-13 -9q13 -10 26 0' : 'M-14 -15q14 11 28 0'} strokeWidth={5} fill="none" />
        )}
        {hat && (
          <g transform={`translate(0 -148) rotate(${-7 + sn(t, 0.9) * 3})`} strokeWidth={5}>
            <path d="M-34 0V-52Q0 -64 34 -52V0Z" fill="url(#g-navy)" />
            <path d="M-34 -16H34" stroke="#ffd34a" strokeWidth={9} />
            <ellipse rx={62} ry={11} fill="url(#g-navy)" />
          </g>
        )}
      </g>
    </g>
  );
};
/** a thin red thread; pull 0 hangs, 1 is tight */
export const Thread: React.FC<{a: XY; b: XY; pull?: number; o?: number; w?: number; c?: string; glow?: number}> = ({a, b, pull = 0, o = 1, w = 5, c = RED, glow = 0}) => {
  const d = `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + (1 - pull) * (40 + Math.abs(a[0] - b[0]) * 0.12)} ${b[0]} ${b[1]}`;
  return (
    <g fill="none" strokeLinecap="round" opacity={o}>
      {glow > 0 && <path d={d} stroke="#ffd34a" strokeWidth={w * 4} opacity={glow * 0.7} />}
      <path d={d} stroke="#fff" strokeWidth={w * 2} opacity={0.75} />
      <path d={d} stroke={c} strokeWidth={w} />
    </g>
  );
};

/* ------------------------------------------------ stairs ------------------------------------------------ */
/** one step is ten thousand rupees: all steps are equal */
export const ST = {x: 150, y: 1046, w: 232, h: 92};
/** the middle of the tread of step n; k of m = which of several places next to each other */
export const tread = (n: number, k = 0, m = 1): XY => [ST.x + (n - 1) * ST.w + ((k + 0.5) / m) * ST.w, ST.y - n * ST.h];
/** which step each of the nine slips stands on, and which place there */
export const SPOTS: [number, number, number][] = [[2, 0, 1], [3, 0, 2], [3, 1, 2], [4, 0, 3], [4, 1, 3], [4, 2, 3], [5, 0, 2], [5, 1, 2], [6, 0, 1]];
export const Stairs: React.FC<{n?: number; rise?: (i: number) => number; hot?: number}> = ({n = 8, rise = () => 1, hot}) => (
  <g {...line} strokeWidth={5}>
    {[...Array(n)].map((_, j) => {
      const i = n - j, // from the back to the front
        p = cl(rise(i), 0, 1.2);
      if (p <= 0) return null;
      const x = ST.x + (i - 1) * ST.w,
        h = i * ST.h * p + 60;
      return (
        <g key={i}>
          <rect x={x} y={ST.y + 60 - h} width={ST.w} height={h} fill={i % 2 ? 'url(#g-stone)' : 'url(#g-stone2)'} />
          <rect x={x - 7} y={ST.y + 60 - h} width={ST.w + 14} height={22} rx={7} fill={hot === i ? '#ffe28a' : '#fff6e4'} />
          <path d={`M${x + 40} ${ST.y + 60 - h + 118}h52M${x + 130} ${ST.y + 60 - h + 156}h60`} stroke="#b9a27c" strokeWidth={4} opacity={h > 190 ? 0.8 : 0} />
          {h > 60 && (
            <Txt x={x + ST.w / 2} y={ST.y + 60 - h + 78} s={54} c="#8a6a3c">
              {String(i)}
            </Txt>
          )}
        </g>
      );
    })}
  </g>
);
/** the stairs up the whole mountain, on the painting: p = 0 at the foot, 1 at the top (step 10,000). Drawn to scale */
export const climb = (p: number): XY => [mix(512, 1490, p), mix(1000, 170, p)];
export const LongStairs: React.FC<{o?: number; show?: number}> = ({o = 1, show = 1}) => {
  const n = Math.round(90 * show),
    pts = [...Array(n + 1)].map((_, i) => {
      const [x, y] = climb(i / 90),
        [x2] = climb(Math.min(1, (i + 1) / 90));
      return `${i ? 'L' : 'M'}${x} ${y}L${i < n ? x2 : x} ${y}`;
    });
  return (
    <g opacity={o} fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={pts.join('')} stroke={INK} strokeWidth={22} />
      <path d={pts.join('')} stroke="#fff1d2" strokeWidth={13} />
      <path d={pts.join('')} stroke="#dcc395" strokeWidth={3} transform="translate(0 4)" />
    </g>
  );
};
export const Milestone: React.FC<{x: number; y: number; s?: number; children: string}> = ({x, y, s = 1, children}) => {
  const w = 60 + children.length * 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...line} strokeWidth={6}>
      <Sh x={0} y={0} w={w * 0.62} />
      <path d={`M${-w / 2} 0V-96Q${-w / 2} -140 0 -140T${w / 2} -96V0Z`} fill="url(#g-stone)" />
      <path d={`M${-w / 2 + 12} -98Q${-w / 2 + 12} -128 0 -128T${w / 2 - 12} -98`} fill={RED} strokeWidth={3} />
      <Txt x={0} y={-36} s={52} c={INK}>
        {children}
      </Txt>
    </g>
  );
};

/* ------------------------------------------------ the seven woolly hats ------------------------------------------------ */
const WOOL = [
  {hat: 'coral', coat: 'sky', scarf: 'honey', kind: 'pom'},
  {hat: 'blue', coat: 'cream', scarf: 'coral', kind: 'cuff'},
  {hat: 'honey', coat: 'navy', scarf: 'white', kind: 'pom'},
  {hat: 'white', coat: 'coral', scarf: 'blue', kind: 'bigpom'},
  {hat: 'lilac', coat: 'honey', scarf: 'lilac', kind: 'cuff'},
  {hat: 'red', coat: 'white', scarf: 'red', kind: 'stripe'},
  {hat: 'cream', coat: 'lilac', scarf: 'sky', kind: 'flap'},
] as const;
/** a passenger so well wrapped up that only the eyes are left. i = which of the seven. x, y = the feet (or the seat, with sit). About 460 tall at s = 1 */
export const Bundle: React.FC<{
  t: number;
  i: number;
  x: number;
  y: number;
  s?: number;
  lx?: number;
  ly?: number;
  mood?: 'calm' | 'happy' | 'shock' | 'sad' | 'sleep';
  up?: number;
  upR?: number;
  sit?: boolean;
  rear?: boolean;
  a?: number;
  go?: number;
  crown?: number;
  flip?: boolean;
  bust?: boolean;
}> = ({t, i, x, y, s = 1, lx = 0, ly = 0, mood = 'calm', up = 0, upR = up, sit, rear, a = 0, go = 0, crown = 0, flip, bust}) => {
  const w = WOOL[i % 7],
    st = go ? Math.sin(t * 9 + i * 1.7) : 0,
    br = sn(t, 2.6, i * 0.19),
    pom = sn(t, 0.8, i * 0.3) * (go ? 7 : 1.6),
    hop = go ? Math.abs(st) * 12 * go : 0,
    ey = mood === 'happy' ? 1 : mood === 'sleep' ? 1 : blink(t, i * 0.37);
  return (
    <g transform={`translate(${x} ${y - hop}) scale(${flip ? -s : s} ${s}) rotate(${a + st * 2.5})`} {...line} strokeWidth={5}>
      {!bust &&
        (sit
          ? [0, 1].map((k) => (
              <g key={k}>
                <path d={`M20 ${-20 + k * 8}L${104 + k * 18} ${-8 + k * 8}L${112 + k * 18} 60`} strokeWidth={48} fill="none" />
                <path d={`M20 ${-20 + k * 8}L${104 + k * 18} ${-8 + k * 8}L${112 + k * 18} 60`} stroke="#4a6390" strokeWidth={38} fill="none" />
                <path d={`M${88 + k * 18} 56h50q26 4 26 34h-76z`} fill="#a8683c" />
              </g>
            ))
          : [-1, 1].map((d) => (
              <g key={d}>
                <path d={`M${d * 38} -90L${d * 40 + st * d * 16} -24`} strokeWidth={48} />
                <path d={`M${d * 38} -90L${d * 40 + st * d * 16} -24`} stroke="#4a6390" strokeWidth={38} />
                <path d={`M${d * 40 - 28 + st * d * 16} -40h54q22 8 20 40h-74z`} fill="#a8683c" />
              </g>
            )))}
      {/* coat */}
      <path d={`M-92 ${sit ? 8 : -70}Q-116 -210 -62 -276Q0 -306 62 -276Q116 -210 92 ${sit ? 8 : -70}Q0 ${sit ? 30 : -48} -92 ${sit ? 8 : -70}Z`} fill={`url(#g-${w.coat})`} />
      <path d={`M-98 -140Q0 -118 98 -140M-88 -208Q0 -188 88 -208`} fill="none" strokeWidth={3.4} opacity={0.55} />
      {!rear && <path d="M0 -268V-62" strokeWidth={3.4} opacity={0.55} />}
      {/* arms and mittens */}
      {[-1, 1].map((d) => {
        const u = d < 0 ? up : upR,
          hx = d * mix(98, 124, u),
          hy = mix(-120, -400, u) + br * 3,
          p = `M${d * 74} -236Q${d * mix(128, 150, u)} ${mix(-190, -270, u)} ${hx} ${hy}`;
        return (
          <g key={d}>
            <path d={p} strokeWidth={52} fill="none" />
            <path d={p} stroke={{sky: '#92cdf2', cream: '#f3e2c4', navy: '#35507f', coral: '#f4735e', honey: '#f6b42c', white: '#eef1f7', lilac: '#b9a0ea'}[w.coat]} strokeWidth={42} fill="none" />
            <g transform={`translate(${hx} ${hy}) rotate(${u > 0.5 ? 180 : 0})`}>
              <path d={`M-24 -6Q-28 40 0 44Q28 40 24 -6Z`} fill={`url(#g-${w.hat})`} />
              <path d={`M${-d * 20} 6q${-d * 22} 2 ${-d * 16} 20q${d * 8} 6 ${d * 18} -4`} fill={`url(#g-${w.hat})`} />
              <rect x={-27} y={-16} width={54} height={16} rx={7} fill={`url(#g-${w.scarf})`} />
            </g>
          </g>
        );
      })}
      {/* head */}
      <g transform={`translate(0 ${br * 1.5}) rotate(${sn(t, 3.8, i * 0.2) * 1.6} 0 -290)`}>
        <circle cy={-346} r={68} fill={rear ? '#3a2a2a' : '#cf9263'} />
        {!rear && (
          <g>
            {[-1, 1].map((d) =>
              ey > 0.9 ? (
                <path key={d} d={mood === 'sleep' ? `M${d * 25 - 12 + lx * 6} -342q12 9 24 0` : `M${d * 25 - 12 + lx * 6} -338q12 -17 24 0`} strokeWidth={5} fill="none" />
              ) : (
                <g key={d}>
                  <ellipse cx={d * 25 + lx * 6} cy={-342} rx={mood === 'shock' ? 15 : 12} ry={(mood === 'shock' ? 18 : 14) * (1 - ey)} fill="#fff" strokeWidth={3.4} />
                  <circle cx={d * 25 + lx * 11} cy={-342 + ly * 5} r={mood === 'shock' ? 5 : 7.4} fill={INK} stroke="none" />
                  <circle cx={d * 25 + lx * 11 + 2.4} cy={-345 + ly * 5} r={2.4} fill="#fff" stroke="none" />
                </g>
              ),
            )}
            {(mood === 'sad' || mood === 'shock') && [-1, 1].map((d) => <path key={d} d={`M${d * 14} ${-368}l${d * 24} ${mood === 'sad' ? 8 : -2}`} strokeWidth={5} />)}
          </g>
        )}
        {/* scarf up to the nose */}
        <path d="M-76 -326Q0 -296 76 -326Q84 -276 60 -262Q0 -246 -60 -262Q-84 -276 -76 -326Z" fill={`url(#g-${w.scarf})`} />
        <path d="M-70 -300Q0 -272 70 -300" fill="none" strokeWidth={3} opacity={0.5} />
        <path d={`M34 -268l${10 + br * 3} 74h36l-12 -84z`} fill={`url(#g-${w.scarf})`} />
        <g transform="translate(0 -20)">
        {/* hat */}
        {w.kind === 'flap' && [-1, 1].map((d) => <path key={d} d={`M${d * 74} -376Q${d * 92} -330 ${d * 74} -296Q${d * 52} -306 ${d * 54} -366Z`} fill={`url(#g-${w.hat})`} />)}
        <path d="M-74 -372Q-78 -452 0 -456Q78 -452 74 -372Z" fill={`url(#g-${w.hat})`} />
        {w.kind === 'stripe' && <path d="M-72 -410Q0 -396 72 -410M-58 -436Q0 -424 58 -436" stroke="#fff" strokeWidth={11} fill="none" />}
        <path d="M-80 -382Q0 -358 80 -382L78 -354Q0 -330 -78 -354Z" fill={`url(#g-${w.kind === 'stripe' ? 'white' : w.hat})`} />
        {[...Array(9)].map((_, k) => (
          <path key={k} d={`M${-62 + k * 15.5} ${-368 + Math.sin(((k + 0.5) / 9) * Math.PI) * 12}v20`} strokeWidth={2.6} opacity={0.45} />
        ))}
        {(w.kind === 'pom' || w.kind === 'bigpom') && (
          <g transform={`translate(${pom} -462)`}>
            <circle r={w.kind === 'bigpom' ? 34 : 23} fill={`url(#g-${w.kind === 'bigpom' ? 'white' : w.scarf})`} />
            {[0, 1, 2, 3, 4].map((k) => (
              <path key={k} d={`M${Math.cos(k * 1.26) * 6} ${Math.sin(k * 1.26) * 6}L${Math.cos(k * 1.26) * 17} ${Math.sin(k * 1.26) * 17}`} strokeWidth={2.6} opacity={0.4} />
            ))}
          </g>
        )}
        </g>
        {crown > 0 && (
          <g transform={`translate(0 -486) scale(${crown})`}>
            <path d="M-40 0L-46 -44L-20 -22L0 -56L20 -22L46 -44L40 0Z" fill="url(#g-gold)" />
          </g>
        )}
      </g>
    </g>
  );
};

/* ------------------------------------------------ the bus and the long cars ------------------------------------------------ */
const Wheel: React.FC<{x: number; y: number; r: number; turn: number; cap?: boolean; flat?: number}> = ({x, y, r, turn, cap = true, flat = 0}) => (
  <g transform={`translate(${x} ${y + r * flat * 0.3}) scale(1 ${1 - flat * 0.3})`} {...line} strokeWidth={6}>
    <circle r={r} fill="#4a4658" />
    <circle r={r * 0.66} fill="url(#g-steel)" strokeWidth={4} />
    <g transform={`rotate(${(turn / r) * 57.3})`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={Math.cos(i * 1.257) * r * 0.42} cy={Math.sin(i * 1.257) * r * 0.42} r={r * 0.09} fill={INK} stroke="none" />
      ))}
    </g>
    {cap && <circle r={r * 0.24} fill="url(#g-brass)" strokeWidth={4} />}
  </g>
);
/** the friendly red bus, driving to the right. x, y = the ground under its middle; 1080 long at s = 1 */
export const Bus: React.FC<{
  t: number;
  x: number;
  y: number;
  s?: number;
  roll?: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  door?: number;
  riders?: number[];
  sink?: number;
  tilt?: number;
  clock?: any;
  look?: number;
  rich?: boolean;
  win?: any[];
}> = ({t, x, y, s = 1, roll = 0, mood = 'happy2', lx = 0.3, ly = 0, door = 0, riders = [0, 1, 2, 3, 4], sink = 0, tilt = 0, clock, look = 0.5, rich, win}) => {
  const bob = roll ? Math.abs(Math.sin(roll / 90)) * 5 : sn(t, 1.4) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...line} strokeWidth={6}>
      <Sh x={0} y={2} w={600} o={0.24} />
      <g transform={`translate(0 ${sink * 16 - bob}) rotate(${tilt} -300 0)`}>
        {clock}
        <path d="M-540 -60V-340Q-540 -400 -470 -400H430Q520 -400 540 -300L552 -170Q556 -60 530 -60Z" fill="url(#g-red)" />
        <path d="M-540 -176H550L553 -132H-540Z" fill={IVORY} strokeWidth={4} />
        <path d="M-500 -384Q-20 -396 440 -384" stroke="#ffb0b0" strokeWidth={8} fill="none" opacity={0.8} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${-436 + i * 142} -282)`}>
            <rect x={-60} y={-70} width={120} height={134} rx={20} fill="#cfeefb" />
            <clipPath id={`bw${i}`}>
              <rect x={-58} y={-68} width={116} height={130} rx={18} />
            </clipPath>
            <g clipPath={`url(#bw${i})`}>
              {win && win[i] ? win[i] : riders[i] !== undefined && riders[i] >= 0 && <Bundle t={t} i={riders[i]} x={0} y={222} s={0.62} lx={look} bust mood={rich ? 'happy' : 'calm'} />}
              <path d="M-60 40L20 -70H50L-60 84Z" fill="#fff" opacity={0.35} stroke="none" />
            </g>
          </g>
        ))}
        {/* door */}
        <g transform="translate(300 -60)">
          <rect x={-58} y={-298} width={116} height={298} rx={16} fill={door > 0.1 ? '#5a4668' : '#cfeefb'} />
          {door > 0.1 && <path d="M-50 -14H50M-50 -46H40" stroke="#ffd98a" strokeWidth={12} />}
          <g>
            <rect x={-58} y={-298} width={Math.max(8, 58 * (1 - door * 0.8))} height={298} rx={10} fill="url(#g-sky)" />
            <rect x={58 - Math.max(8, 58 * (1 - door * 0.8))} y={-298} width={Math.max(8, 58 * (1 - door * 0.8))} height={298} rx={10} fill="url(#g-sky)" />
          </g>
        </g>
        {/* face: windscreen, two headlight eyes, a mouth */}
        <path d="M400 -352Q476 -352 494 -290L510 -206H400Z" fill="#cfeefb" />
        <path d="M420 -214L470 -340" stroke="#fff" strokeWidth={14} opacity={0.6} />
        <g transform="translate(478 -122)">
          {[[-44, 1], [36, 0.78]].map(([d, k]) => {
            const c = mood === 'happy' || mood === 'laugh' ? 1 : blink(t, 0.9);
            return (
              <g key={d}>
                <ellipse cx={d} cy={-30} rx={36 * k} ry={38} fill="url(#g-steel)" />
                {c > 0.9 ? (
                  <path d={`M${d - 22 * k} -24q${22 * k} -24 ${44 * k} 0`} fill="none" strokeWidth={7} />
                ) : (
                  <g>
                    <ellipse cx={d} cy={-30} rx={27 * k} ry={29 * (1 - c)} fill="#fffbe6" strokeWidth={4} />
                    <circle cx={d + lx * 11 * k} cy={-30 + ly * 11} r={(mood === 'shock' ? 8 : 13) * (0.5 + 0.5 * k)} fill={INK} stroke="none" />
                    <circle cx={d + lx * 11 * k + 5} cy={-35 + ly * 11} r={4.4} fill="#fff" stroke="none" />
                  </g>
                )}
              </g>
            );
          })}
          {mood === 'shock' ? <ellipse cx={4} cy={34} rx={13} ry={16} fill="#5a1020" /> : <path d={mood === 'worry' ? 'M-30 40q30 -20 60 0' : 'M-34 24q36 30 72 -4'} strokeWidth={8} fill="none" />}
        </g>
        <rect x={-552} y={-74} width={1112} height={30} rx={14} fill="url(#g-steel)" />
      </g>
      <Wheel x={-330} y={-62} r={62} turn={roll} />
      <Wheel x={150} y={-62} r={62} turn={roll} />
    </g>
  );
};
/** a very long plum-coloured car. x, y = the ground under its front bumper; it drives to the right */
export const LongCar: React.FC<{t: number; x: number; y: number; s?: number; len?: number; roll?: number; sag?: number; asleep?: number; flip?: boolean; hands?: boolean; capOff?: boolean; mood?: 'calm' | 'ill'}> = ({t, x, y, s = 1, len = 2600, roll = 0, sag = 0, asleep = 0, flip, hands, capOff, mood = 'calm'}) => {
  const n = Math.max(2, Math.floor((len - 700) / 250)),
    c = Math.max(asleep, blink(t, 0.2));
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} {...line} strokeWidth={6}>
      <Sh x={-len / 2} y={2} w={len * 0.52} o={0.24} />
      <g transform={`translate(0 ${sag * 24 + (roll ? sn(t, 0.5) * 2 : 0)})`}>
        <path d={`M${-len} -80Q${-len - 10} -170 ${-len + 70} -178L${-len + 190} -290Q${-len + 200} -300 ${-len + 230} -300H-560Q-520 -300 -490 -270L-400 -186L-120 -176Q-10 -166 -6 -70Z`} fill="url(#g-plum)" />
        <path d={`M${-len + 60} -166H-130`} stroke="#d99acd" strokeWidth={7} opacity={0.75} />
        {[...Array(n)].map((_, i) => (
          <g key={i}>
            <path d={`M${-len + 240 + i * 250} -196V-278H${-len + 456 + i * 250}V-196Z`} fill="#dff4ff" strokeWidth={5} />
            <path d={`M${-len + 262 + i * 250} -200L${-len + 330 + i * 250} -276h40L${-len + 306 + i * 250} -200Z`} fill="#fff" opacity={0.7} stroke="none" />
            {hands && i % 1 === 0 && i < 6 && (
              <g transform={`translate(${-len + 348 + i * 250} -240) rotate(${sn(t, 0.7, i * 0.21) * 22})`}>
                <path d="M0 0V-84" strokeWidth={34} />
                <path d="M0 0V-84" stroke="#fff" strokeWidth={24} />
                <circle cy={-104} r={25} fill="#fff" />
                <rect x={-46} y={-176} width={92} height={62} rx={10} fill="url(#g-ginger)" />
                <path d="M-46 -146h92M20 -146v16" strokeWidth={4} />
                <rect x={-34} y={-190} width={64} height={20} fill="#bfe6c4" strokeWidth={4} />
              </g>
            )}
          </g>
        ))}
        <path d="M-540 -196V-276Q-520 -272 -500 -252L-436 -196Z" fill="#dff4ff" strokeWidth={5} />
        {/* the face at the front */}
        <g transform="translate(-96 -124)">
          <ellipse rx={38} ry={34} fill="url(#g-brass)" />
          {c > 0.9 ? (
            <path d="M-22 0q22 16 44 0" strokeWidth={7} fill="none" />
          ) : (
            <g>
              <ellipse rx={27} ry={25 * (1 - c)} fill="#fffbe6" strokeWidth={4} />
              <circle cx={6} r={11} fill={INK} stroke="none" />
              <path d={mood === 'ill' ? 'M-30 -14L28 -26' : 'M-28 -28L26 -28'} strokeWidth={9} stroke={PLUM} />
            </g>
          )}
        </g>
        <path d={mood === 'ill' || asleep ? 'M-52 -74q22 -16 40 0' : 'M-52 -78q22 14 40 0'} strokeWidth={7} fill="none" />
        <rect x={-len - 12} y={-86} width={len + 26} height={26} rx={12} fill="url(#g-steel)" />
        <g transform="translate(-24 -186)">
          <circle r={17} cy={-20} fill="url(#g-pearl)" strokeWidth={4} />
          <path d="M0 0V-6" strokeWidth={8} />
        </g>
      </g>
      <Wheel x={-len + 270} y={-54} r={54} turn={roll} flat={sag} />
      <Wheel x={-270} y={-54} r={54} turn={roll} flat={sag} cap={!capOff} />
    </g>
  );
};
export const Hubcap: React.FC<{x: number; y: number; turn: number; tip?: number}> = ({x, y, turn, tip = 0}) => (
  <g transform={`translate(${x} ${y}) scale(1 ${1 - 0.8 * tip}) rotate(${turn})`} {...line} strokeWidth={5}>
    <circle r={34} cy={0} fill="url(#g-brass)" />
    <circle r={12} fill="#fff3c4" />
    <path d="M0 -26V-16M0 26V16M-26 0H-16M26 0H16" strokeWidth={5} />
  </g>
);

/* ------------------------------------------------ the goat ------------------------------------------------ */
/** the average passenger. x, y = its feet; it faces left; about 420 tall at s = 1 */
export const GoatHead: React.FC<{t: number; x?: number; y?: number; s?: number; lx?: number; ly?: number; chew?: number; flower?: boolean; lid?: number}> = ({t, x = 0, y = 0, s = 1, lx = 0, ly = 0, chew = 1, flower, lid = 0.3}) => {
  const j = sn(t, 0.62) * 9 * chew;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 3.3) * 2})`} {...line} strokeWidth={6}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 30} -76Q${d * 40} -150 ${d * 92} -168Q${d * 74} -120 ${d * 62} -66Z`} fill="url(#g-ginger)" />
          <path d={`M${d * 48} -118l${d * 18} 8M${d * 44} -94l${d * 20} 6`} strokeWidth={4} opacity={0.6} />
          <path d={`M${d * 66} -50Q${d * 130} ${-74 + sn(t, 2.1, d * 0.2) * 8} ${d * 152} ${-34 + sn(t, 2.1, d * 0.2) * 10}Q${d * 110} -8 ${d * 66} -22Z`} fill="url(#g-goat)" />
          <path d={`M${d * 84} -44Q${d * 118} -54 ${d * 134} -34`} stroke="#f3a9a0" strokeWidth={10} fill="none" />
        </g>
      ))}
      <path d={`M-38 60Q-20 ${132 + j} 0 ${142 + j}Q20 ${132 + j} 38 60Z`} fill="url(#g-cream)" />
      <path d="M-74 -66Q-60 -102 0 -100Q60 -102 74 -66Q76 -10 52 34Q46 84 0 86Q-46 84 -52 34Q-76 -10 -74 -66Z" fill="url(#g-goat)" />
      <path d="M-26 -98Q-18 -58 0 -50Q22 -60 26 -98Q0 -128 -26 -98Z" fill="#e8d6bd" strokeWidth={4} />
      <path d={`M-40 36Q0 22 40 36Q46 ${76 + j} 0 ${82 + j}Q-46 ${76 + j} -40 36Z`} fill="#fbe3d6" />
      <path d="M-15 40l9 7M15 40l-9 7" strokeWidth={6} />
      <path d={`M-22 ${62 + j * 0.6}Q0 ${72 + j} 24 ${58 + j * 0.6}`} strokeWidth={5} fill="none" />
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 42} -24)`}>
          <ellipse rx={20} ry={18} fill="#ffe9a0" strokeWidth={5} />
          <rect x={-10 + lx * 6} y={-5 + ly * 5} width={20} height={9} rx={4} fill={INK} stroke="none" />
          <path d={`M-21 ${-18 + lid * 20}H21V-24H-21Z`} fill="#f3e9da" stroke="none" />
          <path d={`M-21 ${-18 + lid * 20}H21`} strokeWidth={5} />
        </g>
      ))}
      {flower && (
        <g transform={`translate(-28 ${66 + j * 0.8}) rotate(${-24 + j})`}>
          <path d="M0 0Q-40 -4 -78 -26" stroke="#4a8a3a" strokeWidth={8} fill="none" />
          <g transform="translate(-84 -30)">
            {[0, 1, 2, 3].map((k) => (
              <circle key={k} cx={Math.cos(k * 1.05 - 2.4) * 18} cy={Math.sin(k * 1.05 - 2.4) * 18} r={13} fill="#fff" strokeWidth={4} />
            ))}
            <circle r={11} fill="#ffc93a" strokeWidth={4} />
          </g>
        </g>
      )}
    </g>
  );
};
export const Badge: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} {...line} strokeWidth={5}>
    <rect x={-112} y={-38} width={224} height={76} rx={14} fill="#fff" />
    <rect x={-112} y={-38} width={224} height={22} rx={10} fill={RED} strokeWidth={4} />
    <Txt x={0} y={25} s={36} c={INK}>
      AVERAGE
    </Txt>
  </g>
);
export const Goat: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; lx?: number; ly?: number; flower?: boolean; go?: number; sit?: boolean; chew?: number; badge?: boolean}> = ({t, x, y, s = 1, flip, lx = 0, ly = 0, flower, go = 0, sit, chew = 1, badge = true}) => {
  const st = go ? Math.sin(t * 9) : 0;
  return (
    <g transform={`translate(${x} ${y - Math.abs(st) * 8}) scale(${flip ? -s : s} ${s})`} {...line} strokeWidth={6}>
      {sit ? (
        <g>
          <path d="M-60 -6Q-84 -190 10 -214Q110 -190 92 -6Q10 20 -60 -6Z" fill="url(#g-goat)" />
          {[0, 1].map((k) => (
            <path key={k} d={`M${-40 + k * 40} -30Q${-90 + k * 30} -40 ${-120 + k * 34} -6l4 46h30l4 -34Q${-50 + k * 40} -4 ${-10 + k * 40} -8Z`} fill="url(#g-goat)" />
          ))}
          {[0, 1].map((k) => (
            <path key={k} d={`M${-116 + k * 34} 34h30v20h-32z`} fill="#6b5148" />
          ))}
        </g>
      ) : (
        <g>
          {[[150, 0.6], [-20, -0.6], [186, -1], [16, 1]].map(([lxx, ph], k) => (
            <g key={k}>
              <path d={`M${lxx} -150L${lxx + st * ph * 24} -18`} strokeWidth={38} />
              <path d={`M${lxx} -150L${lxx + st * ph * 24} -18`} stroke={k < 2 ? '#e2d3bf' : '#faf3e8'} strokeWidth={27} />
              <path d={`M${lxx - 17 + st * ph * 24} -24h34v24h-38z`} fill="#6b5148" />
            </g>
          ))}
          <path d="M-46 -240Q60 -268 180 -244Q226 -228 214 -160Q206 -112 150 -112Q60 -96 0 -112Q-58 -130 -62 -190Z" fill="url(#g-goat)" />
          <path d={`M204 -232Q${246 + sn(t, 0.5) * 10} -270 ${240 + sn(t, 0.5) * 14} -292Q214 -276 190 -244Z`} fill="url(#g-goat)" />
          <path d="M20 -116q10 18 22 2q12 18 24 0q12 16 24 0" strokeWidth={4} fill="none" opacity={0.6} />
        </g>
      )}
      <path d={sit ? 'M-34 -190Q-50 -250 -26 -300H54Q66 -240 60 -186Z' : 'M-66 -168Q-108 -230 -90 -300H-10Q0 -250 34 -226Z'} fill="url(#g-goat)" />
      <GoatHead t={t} x={sit ? 6 : -62} y={sit ? -330 : -326} s={0.92} lx={flip ? -lx : lx} ly={ly} flower={flower} chew={chew} />
      {badge && (
        <g transform={flip ? 'scale(-1 1)' : undefined}>
          <Badge x={(sit ? 14 : -34) * (flip ? -1 : 1)} y={sit ? -112 : -186} s={0.62} a={-5 + sn(t, 2.3) * 2} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------ small things ------------------------------------------------ */
/** a round clock; left = minutes still to go, shown as a red slice that ends at the full hour */
export const Clock: React.FC<{t: number; x: number; y: number; s?: number; left: number; a?: number; hour?: number}> = ({t, x, y, s = 1, left, a = 0, hour}) => {
  const g = (-left / 60) * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a + sn(t, 0.25) * (left < 6 ? 1.6 : 0.5)})`} {...line} strokeWidth={8}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 62} 88l${d * 26} 34`} strokeWidth={18} />
          <path d={`M${d * 40} -96A44 44 0 0 1 ${d * 110} -56Z`} fill="url(#g-brass)" />
        </g>
      ))}
      <circle r={112} fill="url(#g-brass)" />
      <circle r={92} fill="#fff" strokeWidth={5} />
      {left > 0.05 && hour === undefined && <path d={`M0 0L${Math.sin(g) * 86} ${-Math.cos(g) * 86}A86 86 0 0 1 0 -86Z`} fill={RED} opacity={0.92} stroke="none" />}
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-4} y={-84} width={8} height={i % 3 ? 12 : 20} rx={3} fill="#24406b" stroke="none" transform={`rotate(${i * 30})`} />
      ))}
      <path d={`M0 0L${Math.sin(g) * 74} ${-Math.cos(g) * 74}`} strokeWidth={10} />
      {hour !== undefined && <path d={`M0 0L${Math.sin(hour) * 46} ${-Math.cos(hour) * 46}`} strokeWidth={13} stroke={RED} />}
      <circle r={10} fill={INK} />
    </g>
  );
};
export const Steam: React.FC<{t: number; x: number; y: number; s?: number; o?: number; n?: number}> = ({t, x, y, s = 1, o = 0.8, n = 3}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const p = (t * 0.45 + i / n) % 1,
        X = (i - (n - 1) / 2) * 34;
      return <path key={i} d={`M${X} ${-p * 90}q${18 + sn(t, 1.6, i * 0.3) * 8} -22 0 -46t0 -46`} stroke="#fff" strokeWidth={15 * (1 - p * 0.5)} opacity={o * Math.sin(p * Math.PI)} />;
    })}
  </g>
);
/** a round glass teapot that shows what is in it. x, y = its foot; 260 wide at s = 1 */
export const GlassPot: React.FC<{t: number; x: number; y: number; s?: number; level: number; a?: number; lid?: number; mood?: Mood; label?: string}> = ({t, x, y, s = 1, level, a = 0, lid = 0, mood = 'calm', label}) => {
  const top = mix(-14, -176, level);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} {...line} strokeWidth={6}>
      <path d="M108 -140Q196 -152 182 -78Q168 -26 100 -48" strokeWidth={24} fill="none" />
      <path d="M108 -140Q196 -152 182 -78Q168 -26 100 -48" stroke="#8fc0e8" strokeWidth={12} fill="none" />
      <path d="M-112 -92Q-160 -96 -178 -168L-150 -176Q-134 -128 -104 -128Z" fill="url(#g-glass)" />
      <path d="M-84 -190Q-132 -160 -130 -96Q-126 -10 -60 0H60Q126 -10 130 -96Q132 -160 84 -190Z" fill="#eefaff" />
      <clipPath id={`gp${Math.round(x)}`}>
        <path d="M-80 -186Q-126 -158 -124 -96Q-120 -14 -58 -4H58Q120 -14 124 -96Q126 -158 80 -186Z" />
      </clipPath>
      <g clipPath={`url(#gp${Math.round(x)})`} stroke="none">
        <rect x={-150} y={-220} width={300} height={230} fill="#ffffff" opacity={0.3} />
        {level > 0.01 && <path d={`M-150 ${top + sn(t, 1.1) * 3}Q-70 ${top - 8 + sn(t, 0.9) * 5} 0 ${top}T150 ${top + sn(t, 1.2, 0.4) * 3}V20H-150Z`} fill="url(#g-tea)" />}
        <path d="M-96 -140Q-104 -70 -76 -34" stroke="#fff" strokeWidth={14} opacity={0.7} fill="none" strokeLinecap="round" />
      </g>
      <g transform={`translate(0 ${-lid * (18 + 12 * Math.abs(sn(t, 0.3)))}) rotate(${lid * sn(t, 0.27) * 8} 0 -190)`}>
        <path d="M-92 -188Q0 -228 92 -188Q0 -172 -92 -188Z" fill="url(#g-blue)" />
        <circle cy={-222} r={17} fill="url(#g-brass)" />
      </g>
      <g transform="translate(0 -96)">
        <Face t={t} r={82} mood={mood} skin="#e89a48" ink={INK} />
      </g>
      {label && (
        <g transform="translate(0 -30)">
          <Txt x={0} y={0} s={36}>
            {label}
          </Txt>
        </g>
      )}
    </g>
  );
};
export const Gold: React.FC<{x: number; y: number; r: number; face?: string}> = ({x, y, r, face = '₹'}) => (
  <g transform={`translate(${x} ${y})`} {...line} strokeWidth={Math.max(3, r * 0.09)}>
    <circle r={r} fill="url(#g-gold)" />
    <circle r={r * 0.76} fill="none" stroke="#c98a1a" strokeWidth={r * 0.07} />
    <Txt x={0} y={r * 0.38} s={r * 1.05} c="#8a5408">
      {face}
    </Txt>
  </g>
);
/** a plain note with a small face, not a copy of any real one */
export const Note: React.FC<{t: number; x: number; y: number; s?: number; a?: number; n?: string; mood?: Mood; shut?: number; c?: string; lx?: number}> = ({t, x, y, s = 1, a = 0, n = '10', mood = 'calm', shut = 0, c = 'sky', lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} {...line} strokeWidth={5}>
    <path d={`M-150 ${-72 + sn(t, 2.2) * 3}Q-70 -86 0 -74T150 -74V70Q70 84 0 72T-150 72Z`} fill={`url(#g-${c})`} />
    <rect x={-132} y={-54} width={264} height={108} rx={10} fill="none" stroke="#fff" strokeWidth={4} opacity={0.8} />
    <Txt x={-88} y={20} s={50} c={INK}>
      {n}
    </Txt>
    <circle cx={48} r={52} fill="#fff" opacity={0.55} stroke="none" />
    <g transform="translate(48 2)">
      <Face t={t} r={62} mood={mood} skin="#eef6fb" ink={INK} shut={shut} lx={lx} />
    </g>
  </g>
);
export const Button: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} {...line} strokeWidth={Math.max(2.5, r * 0.07)}>
    <circle r={r} fill="url(#g-pearl)" />
    <circle r={r * 0.7} fill="none" stroke="#b9a5c4" strokeWidth={r * 0.06} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([p, q], i) => (
      <circle key={i} cx={p * r * 0.24} cy={q * r * 0.24} r={r * 0.11} fill={PLUM} stroke="none" />
    ))}
    <path d={`M${-r * 0.62} ${-r * 0.4}A${r * 0.76} ${r * 0.76} 0 0 1 ${-r * 0.1} ${-r * 0.74}`} stroke="#fff" strokeWidth={r * 0.12} fill="none" />
  </g>
);
export const Samosa: React.FC<{x: number; y: number; s?: number; a?: number; face?: boolean; t?: number; o?: number}> = ({x, y, s = 1, a = 0, face, t = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} {...line} strokeWidth={5} opacity={o}>
    <path d="M0 -58Q8 -58 14 -48L56 24Q60 38 44 40Q0 50 -44 40Q-60 38 -56 24L-14 -48Q-8 -58 0 -58Z" fill="url(#g-samosa)" />
    <path d="M-52 30Q-46 22 -38 32T-20 36T0 38T20 36T38 32T52 30" stroke="#a5601a" strokeWidth={4} fill="none" />
    <path d="M-6 -40Q-24 -10 -34 14" stroke="#ffeebb" strokeWidth={7} fill="none" opacity={0.9} />
    {face && (
      <g transform="translate(2 4)">
        <Face t={t} r={42} mood="happy2" skin="#eaa544" ink={INK} />
      </g>
    )}
  </g>
);
export const Plate: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 80}) => (
  <g {...line} strokeWidth={4.5}>
    <ellipse cx={x} cy={y + 5} rx={w} ry={w * 0.2} fill="#d5d2dc" />
    <ellipse cx={x} cy={y} rx={w} ry={w * 0.2} fill="url(#g-china)" />
    <ellipse cx={x} cy={y} rx={w * 0.66} ry={w * 0.12} fill="none" stroke={BLUE} strokeWidth={3} />
  </g>
);
/** a packet of tea with a face: ginger, lemon or rose */
export const Packet: React.FC<{t: number; x: number; y: number; kind: 'ginger' | 'lemon' | 'rose'; s?: number; a?: number; mood?: Mood; lx?: number; go?: number}> = ({t, x, y, kind, s = 1, a = 0, mood = 'happy2', lx = 0, go = 0}) => {
  const st = go ? Math.sin(t * 11) : 0;
  return (
    <g transform={`translate(${x} ${y - Math.abs(st) * 8}) scale(${s}) rotate(${a + st * 4})`} {...line} strokeWidth={6}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 34} -30L${d * 36 + st * d * 10} -6`} strokeWidth={10} />
          <ellipse cx={d * 42 + st * d * 10} cy={-6} rx={18} ry={8} fill="url(#g-navy)" strokeWidth={4} />
        </g>
      ))}
      <path d="M-88 -28L-80 -230H80L88 -28Q0 -14 -88 -28Z" fill={`url(#g-${kind === 'rose' ? 'pink' : kind})`} />
      <path d="M-84 -230L-76 -268H76L84 -230Z" fill="#fff" />
      <path d="M-60 -250H60" stroke={kind === 'rose' ? '#d9557f' : kind === 'lemon' ? '#e0a800' : '#a87439'} strokeWidth={6} strokeDasharray="10 12" />
      <g transform="translate(0 -92)">
        <Face t={t} r={84} mood={mood} lx={lx} skin={{ginger: '#d9ab6c', lemon: '#ffdf43', rose: '#f59bbd'}[kind]} ink={INK} />
      </g>
      <g transform="translate(0 -182)">
        <Bit kind={kind} x={0} y={0} s={0.8} />
      </g>
    </g>
  );
};
/** a slice of ginger, a slice of lemon, a rose petal: one for each hand */
export const Bit: React.FC<{kind: 'ginger' | 'lemon' | 'rose'; x: number; y: number; s?: number; a?: number}> = ({kind, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} {...line} strokeWidth={5}>
    {kind === 'ginger' ? (
      <g>
        <path d="M-40 6Q-46 -18 -24 -20Q-20 -44 2 -36Q12 -52 28 -36Q50 -30 40 -8Q50 14 26 18Q16 36 -6 24Q-34 32 -40 6Z" fill="url(#g-ginger)" />
        <path d="M-20 -4q10 8 22 2M6 -20q10 4 18 -2" strokeWidth={3.4} fill="none" opacity={0.6} />
      </g>
    ) : kind === 'lemon' ? (
      <g>
        <circle r={36} fill="url(#g-lemon)" />
        <circle r={27} fill="#fffbd8" strokeWidth={3} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d="M0 -5L8 -22Q0 -28 -8 -22Z" fill="#ffe45e" stroke="none" transform={`rotate(${i * 60})`} />
        ))}
      </g>
    ) : (
      <g>
        <path d="M0 34Q-40 14 -34 -14Q-24 -38 0 -22Q24 -38 34 -14Q40 14 0 34Z" fill="url(#g-pink)" />
        <path d="M0 24Q-6 0 0 -14" strokeWidth={3} fill="none" opacity={0.5} />
      </g>
    )}
  </g>
);
export const Fly: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => {
  const f = Math.abs(Math.sin(t * 40));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...line} strokeWidth={4}>
      <ellipse cx={-14} cy={-20} rx={18} ry={8 + 10 * f} fill="#fff" opacity={0.85} transform="rotate(-30 -14 -20)" />
      <ellipse cx={14} cy={-20} rx={18} ry={8 + 10 * f} fill="#fff" opacity={0.85} transform="rotate(30 14 -20)" />
      <ellipse rx={22} ry={18} fill="#5d6b8f" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <circle cx={d * 9} cy={-6} r={9} fill="#fff" strokeWidth={3} />
          <circle cx={d * 9 + 2} cy={-5} r={3.4} fill={INK} stroke="none" />
        </g>
      ))}
      <path d="M-6 8q6 5 12 0" strokeWidth={3.4} fill="none" />
    </g>
  );
};
export const Moth: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => {
  const f = 0.35 + 0.65 * Math.abs(Math.sin(t * 9));
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 1.3) * 10})`} {...line} strokeWidth={4}>
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(${d * f} 1)`}>
          <path d="M4 -6Q50 -56 66 -20Q64 10 8 10Z" fill="url(#g-cream)" />
          <path d="M6 10Q46 14 42 38Q22 48 4 20Z" fill="url(#g-ginger)" />
          <circle cx={42} cy={-20} r={7} fill="#c98a5a" strokeWidth={2.5} />
        </g>
      ))}
      <ellipse rx={10} ry={24} fill="#d9b98a" />
      <path d="M-4 -22Q-14 -40 -22 -42M4 -22Q14 -40 22 -42" strokeWidth={3.4} fill="none" />
      <path d="M0 -4L-16 -13V5ZM0 -4L16 -13V5Z" fill={RED} strokeWidth={3} />
      <circle cx={-4} cy={-15} r={2.6} fill={INK} stroke="none" />
      <circle cx={4} cy={-15} r={2.6} fill={INK} stroke="none" />
    </g>
  );
};
export const Snail: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line} strokeWidth={5}>
    <path d={`M-70 0Q-60 -26 -20 -20Q30 -30 44 -56Q56 -76 74 -62Q86 -30 60 0Z`} fill="#f4d3a0" />
    <circle cx={-10} cy={-40} r={36} fill="url(#g-pink)" />
    <path d="M-10 -40m0 -20a20 20 0 1 1 -20 20a12 12 0 1 1 14 12" fill="none" strokeWidth={5} />
    {[-6, 14].map((d) => (
      <g key={d}>
        <path d={`M${66 + d * 0.4} -64L${66 + d + sn(t, 1.5) * 3} -94`} strokeWidth={6} />
        <circle cx={66 + d + sn(t, 1.5) * 3} cy={-98} r={9} fill="#fff" strokeWidth={3.5} />
        <circle cx={68 + d + sn(t, 1.5) * 3} cy={-98} r={3.4} fill={INK} stroke="none" />
      </g>
    ))}
    <path d="M60 -44q8 6 14 -2" strokeWidth={4} fill="none" />
  </g>
);
/** a white card with a few words, on the wall or in a hand */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 46, c = '#fff', fg = INK, r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b)),
    w = [...children].reduce((n, q) => n + (/[MWmw]/.test(q) ? 0.95 : /[iIl.,:!' ]/.test(q) ? 0.36 : /[A-Z0-9₹?]/.test(q) ? 0.72 : 0.62), 0) * s + s * 1.3;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.max(p, 0)}) rotate(${r + sn(t, 3.1) * 0.7})`} {...line} strokeWidth={5}>
      <rect x={-w / 2} y={-s * 0.9} width={w} height={s * 1.8} rx={s * 0.34} fill={c} />
      <Txt x={0} y={s * 0.36} s={s} c={fg}>
        {children}
      </Txt>
    </g>
  );
};
export {cl, eio, eo, kf, mixc};

/* ------------------------------------------------ inside the bus ------------------------------------------------ */
export const SEAT = [215, 578, 948, 1310, 1672]; // where somebody sits: the five near seats, all facing right
const ARM = 'M44 812Q120 802 206 808Q217 820 206 836Q150 831 102 838Q86 850 80 880L42 886Q28 846 44 812Z';
export type Sitter = {seat: number; far?: boolean; i?: number; rich?: boolean; goat?: boolean; lx?: number; ly?: number; mood?: any; up?: number; crown?: number; el?: any; kids?: any};
export const Coach: React.FC<{t: number; v: View; who: Sitter[]; children?: any; scroll?: number}> = ({t, v, who, children}) => {
  const one = (q: Sitter, k: number) => {
    const x = SEAT[q.seat] + (q.far ? 108 : 0),
      y = q.far ? 812 : 846,
      j = Math.sin(t * 7.3 + k * 1.9) * 1.6;
    return (
      <g key={k}>
        {q.rich ? (
          <Person t={t} id="richsit" x={x + 140} y={1078 + j} gh={760} flip mood={q.mood || 'happy'} lx={q.lx} ly={q.ly}>
            {q.kids}
          </Person>
        ) : q.goat ? (
          <Goat t={t} x={x} y={y + 6 + j} s={1.05} flip sit lx={q.lx} ly={q.ly} badge />
        ) : (
          <Bundle t={t} i={q.i || 0} x={x} y={y + j} s={q.far ? 0.8 : 0.92} sit lx={q.lx} ly={q.ly} mood={q.mood} up={q.up} upR={q.up} crown={q.crown} />
        )}
        {q.el}
      </g>
    );
  };
  return (
    <Place id="coach" v={v} d={1}>
      {who.filter((q) => q.far).map(one)}
      {/* the near seats once more, in front of whoever sits in the far row */}
      {who.some((q) => q.far) && (
        <g>
          <clipPath id="near">
            {SEAT.map((x, i) => (
              <path key={i} d={[
                'M0 545H120Q150 560 155 640L190 860H262V1000H0Z',
                'M352 545H455Q480 560 488 640L520 860L615 850L640 900L610 990H440Z',
                'M716 545H790Q812 560 822 640L860 850L1006 860V980H790Z',
                'M1080 545H1120Q1150 560 1146 640L1180 850L1366 870V980H1140L1060 760Z',
                'M1400 545H1480Q1512 560 1508 640L1545 850L1722 870V980H1500L1400 760Z',
              ][i]} />
            ))}
          </clipPath>
          <g clipPath="url(#near)">
            <Pic id="coach" x={-96} y={-54} w={2112} />
          </g>
        </g>
      )}
      {/* from the front of the bus to the back: each one, then the near armrest of that seat */}
      {[4, 3, 2, 1, 0].map((n) => (
        <g key={n}>
          {who.filter((q) => !q.far && q.seat === n).map(one)}
          <clipPath id={'arm' + n}>
            <path d={ARM} transform={`translate(${[0, 363, 731, 1097, 1463][n]} 0)`} />
          </clipPath>
          <g clipPath={`url(#arm${n})`}>
            <Pic id="coach" x={-96} y={-54} w={2112} />
          </g>
        </g>
      ))}
      {children}
    </Place>
  );
};
export const HATS: Sitter[] = [{seat: 0, i: 0}, {seat: 1, i: 1}, {seat: 3, i: 2}, {seat: 4, i: 3}, {seat: 0, far: true, i: 4}, {seat: 1, far: true, i: 5}, {seat: 3, far: true, i: 6}];
export const RICHSEAT = 2;

/** a big mitten, palm up. open: 0 fist, 1 flat */
export const Mitten: React.FC<{t: number; x: number; y: number; s?: number; open?: number; c?: string; cuff?: string; children?: any}> = ({t, x, y, s = 1, open = 1, c = 'coral', cuff = 'honey', children}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.4) * 5}) scale(${s}) rotate(${sn(t, 3.1) * 1.5})`} {...line} strokeWidth={8}>
    <path d="M-120 250Q-140 420 -190 700H190Q140 420 130 250Z" fill="url(#g-sky)" />
    <g transform={`rotate(${mix(-20, 0, open)} -170 60)`}>
      <path d="M-190 130Q-330 60 -300 -50Q-270 -110 -220 -60Q-190 -10 -130 30Z" fill={`url(#g-${c})`} />
    </g>
    <path d={`M-150 260Q-250 120 -240 ${mix(-60, -10, open)}Q-230 -110 -60 -120Q130 -140 230 ${mix(-60, -50, open)}Q270 100 150 260Z`} fill={`url(#g-${c})`} />
    <path d="M-170 150Q0 210 180 140" fill="none" strokeWidth={5} opacity={0.4} />
    <ellipse cx={0} cy={20} rx={170} ry={78} fill="#000" opacity={0.08} stroke="none" />
    {children}
    {open < 0.98 && (
      <g transform={`translate(0 -125) scale(1 ${Math.max(1 - open, 0.02)}) translate(0 125)`}>
        <path d="M-236 -40Q-232 -128 -40 -134Q222 -134 240 -40Q250 90 196 124Q0 172 -196 124Q-246 70 -236 -40Z" fill={`url(#g-${c})`} />
        <path d="M-150 60Q0 104 160 56" fill="none" strokeWidth={5} opacity={0.4} />
      </g>
    )}
    <rect x={-172} y={236} width={344} height={74} rx={30} fill={`url(#g-${cuff})`} />
    {[...Array(9)].map((_, i) => (
      <path key={i} d={`M${-140 + i * 35} 250v46`} strokeWidth={4} opacity={0.4} />
    ))}
  </g>
);
export const Kettle: React.FC<{t: number; x: number; y: number; s?: number; sing?: number}> = ({t, x, y, s = 1, sing = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sing * sn(t, 0.16) * 1.4})`} {...line} strokeWidth={6}>
    <path d="M-76 -146Q-70 -236 0 -236T76 -146" strokeWidth={24} fill="none" />
    <path d="M-76 -146Q-70 -236 0 -236T76 -146" strokeWidth={12} fill="none" stroke="#e3b04c" />
    <path d="M96 -80Q160 -86 172 -156L142 -164Q132 -120 88 -118Z" fill="url(#g-honey)" />
    <path d="M-110 -10Q-140 -150 0 -156Q140 -150 110 -10Q0 6 -110 -10Z" fill="url(#g-honey)" />
    <path d="M-54 -148Q0 -176 54 -148Z" fill="url(#g-brass)" />
    <circle cy={-172} r={12} fill={INK} />
    <g transform="translate(0 -72)">
      <Face t={t} r={82} mood={sing > 0.5 ? 'happy' : 'happy2'} skin="#f6b42c" ink={INK} />
    </g>
    {sing > 0 && <Steam t={t} x={176} y={-176} s={1.1} o={0.95 * sing} />}
  </g>
);
export const Eraser: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: Mood}> = ({t, x, y, s = 1, a = 0, mood = 'happy2'}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} {...line} strokeWidth={6}>
    <path d="M-96 -52H80Q104 -52 104 -28V36Q104 56 80 56H-96Q-114 56 -114 36V-30Q-114 -52 -96 -52Z" fill="url(#g-pink)" />
    <path d="M10 -52H80Q104 -52 104 -28V36Q104 56 80 56H10Z" fill="url(#g-blue)" />
    <g transform="translate(-48 0)">
      <Face t={t} r={70} mood={mood} skin="#f59bbd" ink={INK} />
    </g>
  </g>
);
export const Pencil: React.FC<{x: number; y: number; s?: number; a?: number; c?: string}> = ({x, y, s = 1, a = 0, c = 'honey'}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} {...line} strokeWidth={5}>
    <path d="M-16 -44V-230H16V-44L0 0Z" fill="#f6dcb4" />
    <path d="M-16 -46V-210H16V-46Q8 -56 0 -46Q-8 -56 -16 -46Z" fill={`url(#g-${c})`} />
    <rect x={-16} y={-238} width={32} height={28} rx={8} fill="url(#g-pink)" />
    <path d="M-5 -14L0 0L5 -14Z" fill={INK} strokeWidth={2} />
  </g>
);
/** the word INVENTED FIGURES, or NOT TO SCALE: small, but there */
export const Small: React.FC<{t: number; a: number; b?: number; x?: number; y?: number; children: string}> = ({t, a, b = 1e9, x = 1660, y = 1000, children}) => {
  const o = during(t, a, b);
  return o <= 0 ? null : (
    <g opacity={o}>
      <rect x={x - children.length * 8.4 - 18} y={y - 24} width={children.length * 16.8 + 36} height={44} rx={12} fill="#fff" opacity={0.88} />
      <Txt x={x} y={y + 9} s={26} c="#3a4a63">
        {children}
      </Txt>
    </g>
  );
};

/** a tall glass with tea up to `level`, 0 to 1 */
export const Glass: React.FC<{t: number; x: number; y: number; w: number; h: number; level: number; n?: number}> = ({t, x, y, w, h, level, n = 0}) => (
  <g transform={`translate(${x} ${y})`} {...line} strokeWidth={5}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={14} fill="#f2fbff" opacity={0.92} />
    {level > 0.01 && <path d={`M${-w / 2 + 5} ${-h * level + sn(t, 1.1, n * 0.1) * 4}Q0 ${-h * level - 6} ${w / 2 - 5} ${-h * level + sn(t, 1.3, n * 0.17) * 4}V-6H${-w / 2 + 5}Z`} fill="url(#g-tea)" strokeWidth={3} />}
    <path d={`M${-w / 2 + 16} ${-h + 30}V-40`} stroke="#fff" strokeWidth={9} opacity={0.75} />
  </g>
);
/** a pile of n flat gold coins */
export const Stack: React.FC<{x: number; y: number; n: number; w?: number; o?: number}> = ({x, y, n, w = 60, o = 1}) => (
  <g opacity={o} {...line} strokeWidth={4}>
    {[...Array(Math.max(0, Math.floor(n)))].map((_, i) => (
      <g key={i} transform={`translate(${x + Math.sin(i * 2.4) * 2} ${y - i * 19})`}>
        <path d={`M${-w} -12V4A${w} 15 0 0 0 ${w} 4V-12Z`} fill="#e39f22" />
        <ellipse cy={-12} rx={w} ry={15} fill="#ffd95e" />
        <ellipse cy={-12} rx={w * 0.66} ry={9} fill="none" stroke="#c98a1a" strokeWidth={3} />
      </g>
    ))}
  </g>
);
export const Lens: React.FC<{x: number; y: number; r: number; id: string; children: any; tail?: XY; p?: number}> = ({x, y, r, id, children, tail, p = 1}) =>
  p <= 0 ? null : (
    <g>
      {tail && <path d={`M${tail[0]} ${tail[1]}L${mix(tail[0], x, p)} ${mix(tail[1], y, p)}`} stroke={INK} strokeWidth={9} />}
      {tail && <circle cx={tail[0]} cy={tail[1]} r={26} fill="none" stroke={RED} strokeWidth={8} />}
      <g transform={`translate(${x} ${y}) scale(${p})`}>
        <circle r={r + 16} fill="url(#g-brass)" stroke={INK} strokeWidth={6} />
        <clipPath id={id}>
          <circle r={r} />
        </clipPath>
        <g clipPath={`url(#${id})`}>{children}</g>
        <circle r={r} fill="none" stroke={INK} strokeWidth={6} />
      </g>
    </g>
  );
export const Magnifier: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} {...line} strokeWidth={6}>
    <path d="M64 64L170 170" strokeWidth={40} />
    <path d="M70 70L168 168" stroke={PLUM} strokeWidth={26} />
    <circle r={92} fill="#dff4ff" opacity={0.12} />
    <circle r={92} fill="none" strokeWidth={26} />
    <circle r={92} fill="none" stroke="#e3b04c" strokeWidth={14} />
    <path d="M-60 -20A64 64 0 0 1 -14 -62" stroke="#fff" strokeWidth={11} fill="none" />
  </g>
);
/** stone steps on the high meadow. The numbers are the numbers of the steps */
export const HighSteps: React.FC<{x: number; y: number; from: number; n: number; w?: number; h?: number}> = ({x, y, from, n, w = 210, h = 74}) => (
  <g {...line} strokeWidth={5}>
    {[...Array(n)].map((_, j) => {
      const i = n - 1 - j;
      return (
        <g key={i}>
          <rect x={x + i * w} y={y - (i + 1) * h} width={w} height={(i + 1) * h + 30} fill={i % 2 ? 'url(#g-stone)' : 'url(#g-stone2)'} />
          <rect x={x + i * w - 6} y={y - (i + 1) * h} width={w + 12} height={18} rx={6} fill="#fff6e4" />
          <Txt x={x + i * w + w / 2} y={y - (i + 1) * h + 58} s={40} c="#8a6a3c">
            {inr(from + i)}
          </Txt>
        </g>
      );
    })}
  </g>
);
/** the big pot; lid 0 to 1 dances */
export const BigPot: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lid?: number; sq?: number; ly?: number}> = ({t, x, y, s = 1, mood = 'happy2', lid = 0, sq = 0, ly = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`} {...line} strokeWidth={7}>
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 190} -190q${d * 74} -6 ${d * 70} 40q${d * -4} 40 ${d * -70} 34`} strokeWidth={24} fill="none" />
    ))}
    <path d="M-206 -250H206L190 -26Q186 0 150 0H-150Q-186 0 -190 -26Z" fill="url(#g-coral)" />
    <ellipse cy={-250} rx={206} ry={34} fill="#fbe3d6" />
    <ellipse cy={-248} rx={184} ry={25} fill="url(#g-tea)" strokeWidth={4} />
    {lid < 1.5 && (
      <g transform={`translate(${lid > 1 ? (lid - 1) * 500 : 0} ${-252 - lid * 70 - (lid > 0 && lid <= 1 ? Math.abs(sn(t, 0.3)) * 14 : 0)}) rotate(${lid * 10})`}>
        <path d="M-214 0Q0 -96 214 0Q0 40 -214 0Z" fill="url(#g-coral)" />
        <circle cy={-62} r={22} fill="url(#g-brass)" />
      </g>
    )}
    <g transform="translate(0 -128)">
      <Face t={t} r={130} mood={mood} ly={ly} skin="#f4735e" ink={INK} />
    </g>
  </g>
);
/** an arm held up from below: a mitten, or a hand in a sleeve. x, y = the palm */
export const Arm: React.FC<{t: number; x: number; y: number; sleeve: string; hand?: string; cuff?: string; mitten?: boolean; seed?: number; straight?: boolean}> = ({t, x, y, sleeve, hand: h = 'coral', cuff = 'white', mitten, seed = 0, straight}) => (
  <g transform={`translate(${x} ${y}) rotate(${straight ? 0 : sn(t, 1.9, seed) * 4} 0 400)`} {...line} strokeWidth={6}>
    <path d="M-50 70Q-62 300 -74 720H74Q62 300 50 70Z" fill={`url(#g-${sleeve})`} />
    <rect x={-54} y={44} width={108} height={38} rx={12} fill={`url(#g-${cuff})`} />
    {mitten ? (
      <g>
        <path d="M44 14Q92 4 84 -34Q66 -52 42 -22Z" fill={`url(#g-${h})`} />
        <path d="M-46 46Q-58 -76 0 -84Q58 -76 46 46Z" fill={`url(#g-${h})`} />
      </g>
    ) : (
      <g fill={h}>
        <path d="M34 22Q80 6 74 -26Q58 -38 32 -10Z" />
        <path d="M-36 46Q-44 -6 -40 -34V-72Q-30 -90 -20 -72V-92Q-8 -108 2 -92V-86Q14 -100 22 -82V-66Q36 -76 40 -56Q44 0 34 46Z" />
        <path d="M-20 -72V-36M2 -88V-38M22 -78V-36" strokeWidth={4} />
      </g>
    )}
  </g>
);
/** a small paper case with crumbs: what is left of one samosa */
export const Case: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line} strokeWidth={4}>
    <path d="M-44 -26L-30 6H30L44 -26L33 -20L22 -28L11 -20L0 -28L-11 -20L-22 -28L-33 -20Z" fill="url(#g-pink)" />
    <circle cx={-8} cy={-26} r={4} fill="#eaa544" strokeWidth={2} />
    <circle cx={14} cy={-25} r={3} fill="#eaa544" strokeWidth={2} />
  </g>
);
