// The cast, props and sets of this film. The archaeologist and the places are painted (pictures.json); everything that acts is drawn here.
// Two rules: the past is only ever seen as soft white outlines (nobody saw their faces), and the ground and the clothes on the chair are the same eight layers.
import React from 'react';
import {Arc, Eye, Glow, Laugh, Pic, Txt, back, blink, cl, eio, fontFamily, hOf, mix, mixc, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';

export const INKY = '#4a2a1a'; // the warm dark outline of the painted pictures
export const SKIN = '#da945f';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
export const on = (t: number, a: number, b = 1e9) => t >= a && t < b;

/** where a point of a painting (rulers in work/check/place_*.jpg) lands on the screen when it is drawn with <Place d={1}> */
export const lim = (v: View) => {
  const z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y)};
};
export const pj = (v: View, x: number, y: number): P => {
  const f = lim(v);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['cClay', '#ffc79a', '#e08a58', '#a8512e'],
        ['cClayD', '#d98a5c', '#b9653a', '#7d3a1f'],
        ['cPot', '#f7b083', '#d2734a', '#96452a'],
        ['cGrain', '#8a6a5c', '#5a4038', '#33211d'],
        ['cGold', '#fff1a8', '#ffc92e', '#d98a0c'],
        ['cRed', '#ff9f86', '#f0604a', '#b0352a'],
        ['cCarrot', '#ffb860', '#f98a26', '#d5600f'],
        ['cTeal', '#8fe6e0', '#35b3b4', '#167a84'],
        ['cStone', '#f4ece4', '#cdbfb8', '#94858a'],
      ] as const
    ).map(([id, a, b, c]) => (
      <radialGradient key={id} id={id} cx=".36" cy=".26" r=".9">
        <stop offset="0" stopColor={a} />
        <stop offset=".48" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </radialGradient>
    ))}
    {(
      [
        ['lWood', '#f0c48a', '#cf955a', '#9a6233'],
        ['lSteel', '#f8fbfc', '#c3d0d8', '#8b9aa6'],
        ['lYellow', '#ffe27a', '#ffc125', '#dd9210'],
        ['lWhite', '#ffffff', '#f7f1e8', '#d9cfc9'],
        ['lPaper', '#fffdf3', '#fdf1d2', '#ecd6a4'],
      ] as const
    ).map(([id, a, b, c]) => (
      <linearGradient key={id} id={id} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset=".5" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </linearGradient>
    ))}
  </defs>
);

/* ------------------------------------------------ the archaeologist ------------------------------------------------ */
type Head = {f: [number, number]; g: number; side?: number; mouth?: boolean; tilt?: number; turn?: number};
const POSES = {
  walk: {f: [414, 166], g: 0, side: 1, tilt: 2},
  brush: {f: [608, 196], g: 0, side: 1, tilt: 30},
  found: {f: [354, 186], g: 25, turn: 0.35, tilt: 3},
  think: {f: [186, 172], g: 28, mouth: false},
  point: {f: [306, 172], g: 25, turn: 0.35, tilt: 1},
  compare: {f: [421, 178], g: 30},
  listen: {f: [405, 192], g: 26, turn: 0.35, tilt: -1},
  cheer: {f: [362, 246], g: 28, turn: -0.3, tilt: 5},
} satisfies Record<string, Head>;
export type Pose = keyof typeof POSES;
export const TALL = 1291; // the height of the picture that sets the scale
const BROW = '#231a1c',
  LIP = '#a8433a';

const Mug: React.FC<{t: number; h: Head; mood: Mood; lx: number; ly: number; shut: number; talk: number}> = ({t, h, mood, lx, ly, shut, talk}) => {
  const sh = mood === 'shock',
    ha = mood === 'happy' || mood === 'laugh',
    wo = mood === 'worry',
    sly = mood === 'sly',
    closed = ha ? 1 : Math.max(shut, blink(t, 0.4)),
    turn = h.turn || 0,
    open = talk ? Math.abs(sn(t, 0.31)) * talk : 0;
  const brow = (d: number): [number, number, number] => [sh ? 0.85 : wo ? 0.55 : 0.42, wo ? d * 16 : sly ? d * -12 : d * 6, 0];
  if (h.side)
    return (
      <g transform={`translate(${h.f[0]} ${h.f[1]}) rotate(${h.tilt || 0})`}>
        <ellipse cx={-10} cy={30} rx={11} ry={7} fill="#e8604c" opacity=".32" />
        <Eye x={0} y={0} r={sh ? 11.5 : 10} ry={sh ? 19 : 15.5} lx={0.45 + lx * 0.4} ly={ly} p={sh ? 0.42 : 0.66} skin={SKIN} closed={closed} happy={ha} lid={(h.tilt || 0) > 10 && !sh ? 0.42 : sh ? 0 : 0.08} brow={[brow(1)[0], wo ? -14 : -5, 1]} bc={BROW} line={BROW} />
        {closed < 0.9 && <path d="M-9 -9L-16 -13M-10 -4L-17 -6" stroke={BROW} strokeWidth={3} strokeLinecap="round" />}
        {sh ? <ellipse cx={13} cy={43} rx={5} ry={7} fill="#6b2230" /> : <path d={wo ? 'M20 46Q10 38 -2 46' : `M21 ${41 - open * 2}Q12 ${50 + open * 10} ${ha ? -8 : -3} ${ha ? 40 : 43}`} stroke={LIP} strokeWidth={4.4} fill={open > 0.3 ? '#6b2230' : 'none'} strokeLinecap="round" />}
      </g>
    );
  return (
    <g transform={`translate(${h.f[0]} ${h.f[1]}) rotate(${h.tilt || 0})`}>
      {h.mouth !== false && [-1, 1].map((d) => <ellipse key={d} cx={d * (h.g + 11) + turn * 5} cy={25} rx={10} ry={6.5} fill="#e8604c" opacity=".3" />)}
      {[-1, 1].map((d) => {
        const far = 1 - Math.max(0, d * turn) * 0.45;
        return (
          <g key={d}>
            <Eye x={d * h.g} y={0} r={(sh ? 15 : 13) * far} ry={sh ? 20 : 16.5} lx={lx} ly={ly} p={sh ? 0.42 : 0.64} skin={SKIN} closed={closed} happy={ha} brow={brow(d)} bc={BROW} line={BROW} lid={sly ? 0.3 : sh ? 0 : ly > 0.3 ? 0.24 : 0.1} />
            {closed < 0.9 && <path d={`M${d * h.g + d * 11 * far} -10l${d * 7} -6M${d * h.g + d * 13 * far} -4l${d * 7} -3`} stroke={BROW} strokeWidth={3} strokeLinecap="round" />}
          </g>
        );
      })}
      <path d={`M${turn * 14 - 3} 24q${turn < 0 ? -5 : 5} 5 ${turn < 0 ? -8 : 8} 0`} stroke="#b06a43" strokeWidth={3.6} fill="none" strokeLinecap="round" />
      {h.mouth === false ? null : sh ? (
        <ellipse cx={turn * 12} cy={47} rx={8} ry={10.5} fill="#6b2230" />
      ) : mood === 'laugh' ? (
        <Laugh x={turn * 12} y={36} w={40} h={22} />
      ) : wo ? (
        <path d={`M${turn * 12 - 15} 47q5 -7 10 0t10 0t10 0`} stroke={LIP} strokeWidth={4.4} fill="none" strokeLinecap="round" />
      ) : open > 0.25 ? (
        <ellipse cx={turn * 12} cy={43} rx={12} ry={3 + open * 8} fill="#6b2230" stroke={LIP} strokeWidth={3} />
      ) : (
        <Arc x={turn * 12} y={41} w={mood === 'happy2' || ha ? 38 : 28} b={ha || mood === 'happy2' ? 17 : 10} s={4.4} c={LIP} />
      )}
    </g>
  );
};

/** x, y = the ground under the middle of the picture; gh = how tall she stands; `since` = when this pose began (a little spring); children are drawn in the pixels of the pose picture, so they stay in her hands */
export const Dee: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; shut?: number; flip?: boolean; since?: number; talk?: number; go?: number; shade?: number; under?: any; children?: any}> = ({
  t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, shut = 0, flip, since = -9, talk = 0, go = 0, shade = 1, under, children,
}) => {
  const W = 1 / sc(id, 1),
    H = hOf(id, 1) * W,
    k = gh / TALL,
    q = cl((t - since) / 0.42),
    spring = Math.sin(q * Math.PI * 2) * (1 - q) * 0.05,
    st = Math.abs(sn(t, 0.92)) * go,
    lift = st * 26 * k;
  return (
    <g>
      {shade > 0 && <ellipse cx={x} cy={y - 4 * k} rx={W * k * 0.46} ry={26 * k} fill="#5a3a5a" opacity={0.2 * shade} />}
      <g transform={`translate(${x} ${y - lift}) rotate(${a + sn(t, 1.84) * 1.6 * go}) scale(${(flip ? -k : k) * (1 + spring - st * 0.07)} ${k * (1 - spring + sn(t, 2.9) * 0.004)}) translate(${-W / 2} ${-H})`}>
        {under}
        <Pic id={id} x={0} y={0} w={W} />
        <Mug t={t} h={POSES[id]} mood={mood} lx={lx} ly={ly} shut={shut} talk={talk} />
        {children}
      </g>
    </g>
  );
};
/** where a pixel of a pose picture lands */
export const hand = (id: Pose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const W = 1 / sc(id, 1),
    H = hOf(id, 1) * W,
    k = gh / TALL;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};

/* the very small brush: 0,0 is where the fingers hold it, the hair points down */
export const Brush: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
    <rect x={-8} y={-66} width={16} height={96} rx={8} fill="url(#cRed)" />
    <circle cy={-54} r={3.4} fill="#fff" stroke="none" />
    <rect x={-13} y={26} width={26} height={16} rx={4} fill="url(#lSteel)" />
    <path d="M-13 42Q-20 62 -10 78L-3 70L2 82L8 70L13 76Q19 60 13 42Z" fill="#f3d9a4" />
    <path d="M-5 46V66M4 46V68" strokeWidth={2.4} opacity=".5" />
  </g>
);

/* ------------------------------------------------ the clay cart ------------------------------------------------ */
export type Feel = 'calm' | 'shy' | 'happy' | 'shock' | 'try' | 'sleep' | 'sad' | 'proud';
/** a face for small things: about 100 wide, 0,0 between the eyes */
export const Little: React.FC<{t: number; feel: Feel; lx?: number; ly?: number; ink?: string; seed?: number; blush?: string; white?: string}> = ({t, feel, lx = 0, ly = 0, ink = '#43200f', seed = 0, blush = '#f2553f', white = '#fffaf0'}) => {
  const shut = feel === 'sleep' || feel === 'happy' || blink(t, seed) > 0.6,
    big = feel === 'shock' ? 1.28 : 1,
    X = feel === 'shy' ? 0.7 : lx,
    Y = feel === 'shy' ? 0.55 : ly;
  return (
    <g>
      {[-1, 1].map((d) => (
        <g key={d}>
          <ellipse cx={d * 43} cy={19} rx={feel === 'try' ? 13 : 11} ry={feel === 'try' ? 11 : 6.5} fill={blush} opacity={feel === 'shy' || feel === 'try' ? 0.6 : 0.38} />
          {shut ? (
            <path d={`M${d * 25 - 11} ${feel === 'happy' ? 4 : -1}q11 ${feel === 'happy' ? -15 : 9} 22 0`} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <g>
              <ellipse cx={d * 25} rx={12.5 * big} ry={15.5 * big} fill={white} stroke={ink} strokeWidth={3.4} />
              <ellipse cx={d * 25 + X * 4.5} cy={1 + Y * 5} rx={feel === 'shock' ? 5.5 : 7.8} ry={feel === 'shock' ? 6.5 : 9.4} fill={ink} />
              <circle cx={d * 25 + X * 4.5 + 3} cy={Y * 5 - 3.4} r={2.8} fill="#fff" />
            </g>
          )}
          {(feel === 'sad' || feel === 'try') && <path d={`M${d * 14} -26L${d * 34} -20`} stroke={ink} strokeWidth={4.4} strokeLinecap="round" />}
          {feel === 'proud' && <path d={`M${d * 15} -21L${d * 35} -25`} stroke={ink} strokeWidth={4.4} strokeLinecap="round" />}
        </g>
      ))}
      {feel === 'shock' ? (
        <ellipse cy={27} rx={6} ry={8} fill="#6b1f1c" />
      ) : feel === 'happy' ? (
        <path d="M-14 17Q0 43 14 17Z" fill="#7c2520" stroke={ink} strokeWidth={3} strokeLinejoin="round" />
      ) : feel === 'try' ? (
        <path d={`M-9 27q4.500 ${-6 + sn(t, 0.18) * 5} 9 0t9 0`} stroke={ink} strokeWidth={4.6} fill="none" strokeLinecap="round" />
      ) : feel === 'sleep' ? (
        <path d="M-5 24q5 4 10 0" stroke={ink} strokeWidth={4} fill="none" strokeLinecap="round" />
      ) : (
        <path d={feel === 'sad' ? 'M-10 30Q0 20 10 30' : feel === 'shy' ? 'M-6 24Q2 31 10 23' : 'M-12 21Q0 33 12 21'} stroke={ink} strokeWidth={4.6} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
const Wheel: React.FC<{x: number; y: number; r: number; a: number; far?: boolean; k?: number; seed: number}> = ({x, y, r, a, far, k = 1, seed}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <g transform={`rotate(${a})`} stroke={INKY} strokeWidth={4.600} strokeLinejoin="round">
        {/* pressed flat by hand, so not quite round */}
        <path d={`M${r} 0C${r * 1.02} ${r * 0.58} ${r * 0.56} ${r * 1.03} 0 ${r * 0.98}C${-r * 0.6} ${r * 0.98} ${-r * 1.03} ${r * 0.52} ${-r * 0.98} 0C${-r * 0.98} ${-r * 0.58} ${-r * 0.5} ${-r * 1.02} 0 ${-r}C${r * 0.55} ${-r * 0.99} ${r * 0.97} ${-r * 0.55} ${r} 0Z`} fill={far ? 'url(#cClayD)' : 'url(#cClay)'} />
        {!far && (
          <g>
            <circle r={r * 0.68} fill="none" strokeWidth={2.6} opacity=".28" />
            <path d={`M${r * 0.5} ${-r * 0.3}l${r * 0.2} ${-r * 0.12}M${-r * 0.35} ${r * 0.52}l${-r * 0.12} ${r * 0.2}M${-r * 0.5} ${-r * 0.4}l${-r * 0.14} ${-r * 0.16}`} strokeWidth={3.4} opacity=".45" strokeLinecap="round" />
            <circle cx={r * 0.5 * (rnd(seed) - 0.5)} cy={r * 0.6} r={r * 0.09} fill="#a8512e" stroke="none" opacity=".6" />
          </g>
        )}
        <circle r={r * 0.3} fill={far ? '#a55731' : '#f0a372'} strokeWidth={3.600} />
        <circle r={r * 0.11} fill="#7d3a1f" stroke="none" />
      </g>
    </g>
  );
/** about 310 wide and 200 high at s = 1; 0,0 is the ground under its middle. show = [body, near wheels, far wheels] from 0 to 1 */
export const Cart: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; a?: number; feel?: Feel; lx?: number; ly?: number; flip?: boolean; shade?: number; show?: [number, number, number, number, number]; hop?: number; dust?: number; hat?: any}> = ({
  t, x, y, s = 1, roll = 0, a = 0, feel = 'calm', lx = 0, ly = 0, flip, shade = 1, show = [1, 1, 1, 1, 1], hop = 0, dust = 0, hat,
}) => {
  const g = (roll / 47) * (180 / Math.PI) * (flip ? -1 : 1),
    puff = feel === 'try' ? 1 + Math.abs(sn(t, 0.36)) * 0.05 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {shade > 0 && <ellipse cx={4} cy={0} rx={150 - hop * 0.5} ry={15} fill="#5a3350" opacity={0.26 * shade} />}
      <g transform={`translate(0 ${-hop}) rotate(${a + sn(roll, 120) * 1.4})`}>
        <Wheel x={-30} y={-62} r={41} a={g + 40} far k={show[3]} seed={1} />
        <Wheel x={138} y={-60} r={39} a={g + 100} far k={show[4]} seed={2} />
        {show[0] > 0 && (
          <g transform={`translate(0 -112) scale(${show[0] * puff} ${show[0] / puff}) rotate(-1.8)`} stroke={INKY} strokeWidth={5.4} strokeLinejoin="round">
            {/* the shaft, with a hole for the string */}
            <path d="M132 -2Q168 -8 196 -20Q212 -20 208 -4Q180 14 134 20Z" fill="url(#cClayD)" />
            <circle cx={196} cy={-10} r={4} fill={INKY} stroke="none" />
            {/* the inside, seen over the crooked rim */}
            <path d="M-150 -66Q-66 -94 20 -86Q110 -94 158 -62Q88 -38 4 -42Q-84 -34 -150 -66Z" fill="#9c4a2a" />
            <path d="M-130 -65Q-50 -82 20 -76Q100 -82 136 -62" fill="none" strokeWidth={3} opacity=".35" />
            <path d="M-152 -68Q-84 -36 4 -44Q88 -38 160 -64Q164 -26 150 14Q146 40 114 42Q0 52 -108 44Q-140 42 -143 14Q-158 -24 -152 -68Z" fill="url(#cClay)" />
            {/* rim, pinched by fingers */}
            <path d="M-155 -70Q-132 -48 -106 -48Q-86 -33 -58 -42Q-28 -33 4 -43Q34 -31 64 -43Q98 -36 114 -51Q142 -50 163 -66Q160 -47 124 -35Q100 -23 66 -29Q34 -19 4 -29Q-30 -21 -60 -28Q-88 -20 -110 -33Q-148 -40 -155 -70Z" fill="#f8bb90" />
            {/* a line scratched with a stick, and two thumb marks */}
            <path d="M-136 16l12 9l12 -10l12 10l12 -9l12 9M76 26l12 -9l12 9l12 -10l12 8l12 -9" fill="none" strokeWidth={3.6} opacity=".5" strokeLinecap="round" />
            <ellipse cx={128} cy={-8} rx={12} ry={16} fill="#a8512e" stroke="none" opacity=".34" transform="rotate(12 128 -8)" />
            <ellipse cx={-128} cy={-10} rx={10} ry={14} fill="#a8512e" stroke="none" opacity=".3" transform="rotate(-14 -128 -10)" />
            <path d="M-120 -22Q-90 -12 -62 -15" stroke="#fff" strokeWidth={8} opacity=".34" fill="none" strokeLinecap="round" />
            <g transform="translate(2 -4) scale(1.12)">
              <Little t={t} feel={feel} lx={lx} ly={ly} seed={2.2} />
            </g>
            {dust > 0 && <path d="M-150 -66Q-66 -34 4 -43Q88 -36 160 -64Q154 -36 114 -28Q90 -6 44 -22Q0 4 -44 -20Q-94 0 -116 -26Q-148 -32 -150 -66Z" fill="#e8d3b4" stroke="none" opacity={dust} />}
          </g>
        )}
        <Wheel x={-92} y={-46} r={47} a={g} k={show[1]} seed={3} />
        <Wheel x={78} y={-45} r={45.5} a={g + 200} k={show[2]} seed={4} />
        {hat}
      </g>
    </g>
  );
};
/** the shaft of the cart, where the string is tied */
export const knob = (x: number, y: number, s: number, flip = false, hop = 0): P => [x + (flip ? -196 : 196) * s, y - (hop + 128) * s];
export const Twine: React.FC<{a: P; b: P; sag?: number; w?: number}> = ({a, b, sag = 30, w = 5}) => (
  <g fill="none" strokeLinecap="round">
    <path d={`M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag * 2} ${b[0]} ${b[1]}`} stroke={INKY} strokeWidth={w + 4} />
    <path d={`M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag * 2} ${b[0]} ${b[1]}`} stroke="#f0d6a0" strokeWidth={w} />
  </g>
);

/* the lost toy of today */
export const ToyCar: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; a?: number; feel?: Feel; lx?: number; ly?: number; flip?: boolean; dust?: number; shade?: number; hop?: number}> = ({t, x, y, s = 1, roll = 0, a = 0, feel = 'calm', lx = 0, ly = 0, flip, dust = 0, shade = 1, hop = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {shade > 0 && <ellipse cy={0} rx={150} ry={14} fill="#5a3350" opacity={0.28 * shade} />}
    <g transform={`translate(0 ${-hop}) rotate(${a})`} stroke="#24344a" strokeWidth={5.4} strokeLinejoin="round">
      <path d="M-92 -96Q-78 -168 -26 -172H34Q70 -170 92 -98Z" fill="url(#cTeal)" />
      <path d="M-70 -100Q-60 -148 -22 -152H-6V-100ZM8 -100V-152H30Q56 -150 72 -100Z" fill="#dff6ff" strokeWidth={4} />
      <path d="M-52 -110L-32 -146M24 -108L40 -144" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
      <path d="M-148 -62Q-150 -102 -108 -104H112Q152 -100 152 -58Q152 -30 132 -28H-130Q-148 -30 -148 -62Z" fill="url(#cTeal)" />
      <path d="M-128 -88Q-60 -96 40 -94" stroke="#fff" strokeWidth={8} opacity=".5" strokeLinecap="round" fill="none" />
      <rect x={134} y={-78} width={18} height={20} rx={8} fill="#fff0a0" strokeWidth={3.600} />
      <rect x={-152} y={-78} width={14} height={20} rx={6} fill="#ff8a72" strokeWidth={3.600} />
      {[-82, 84].map((q) => (
        <g key={q} transform={`translate(${q} -32) rotate(${(roll / 32) * 57.3 * (flip ? -1 : 1)})`}>
          <circle r={32} fill="#36465c" />
          <circle r={15} fill="#ffd23a" strokeWidth={3.600} />
          <path d="M0 -13V13M-13 0H13" strokeWidth={3} />
        </g>
      ))}
      <g transform="translate(2 -72) scale(.86)">
        <Little t={t} feel={feel} lx={lx} ly={ly} ink="#1c2c42" seed={4} blush="#ff6a5a" white="#fff" />
      </g>
      {dust > 0 && (
        <g fill="#efe6f4" stroke="#b9a9c8" strokeWidth={3} opacity={dust}>
          <path d="M-60 -168Q-44 -190 -18 -180Q6 -196 26 -178Q48 -182 50 -166Q0 -156 -60 -168Z" />
          <path d="M-146 -98Q-128 -116 -104 -104Q-96 -96 -110 -92Q-130 -84 -146 -98Z" />
        </g>
      )}
    </g>
  </g>
);

/* ------------------------------------------------ people of long ago: a soft white outline with a question mark for a face ------------------------------------------------ */
const EDGE = '#5b62a8';
/** a joint: a and b are the ends, l the length of each half, d the side it bends to */
const bend = (a: P, b: P, l: number, d: number): P => {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    D = Math.max(1, Math.hypot(dx, dy)),
    h = Math.sqrt(Math.max(0, l * l - (D / 2) * (D / 2)));
  return [(a[0] + b[0]) / 2 + (-dy / D) * h * d, (a[1] + b[1]) / 2 + (dx / D) * h * d];
};
export type Stance = {hip: P; chest: P; head: P; hands: [P, P]; feet: [P, P]; knee?: number; elbow?: [number, number]};
/** big: 1 = child (300 high), 2 = grown-up (520 high) */
export const Shade: React.FC<{t: number; x: number; y: number; s?: number; big?: boolean; st: Stance; flip?: boolean; o?: number; q?: string; shade?: number; hair?: 'tuft' | 'bun'; thin?: number}> = ({t, x, y, s = 1, big, st, flip, o = 1, q = '?', shade = 1, hair = 'tuft', thin = 1}) => {
  if (o <= 0) return null;
  const L1 = big ? 118 : 50,
    L2 = big ? 86 : 46,
    w = big ? 36 : 27,
    sh = big ? 44 : 27,
    R = big ? 56 : 52,
    knee = st.knee ?? -1,
    el = st.elbow ?? [1, 1];
  const arm = (i: 0 | 1) => {
      const a: P = [st.chest[0] + (i ? sh : -sh), st.chest[1] + 8],
        m = bend(a, st.hands[i], L2, el[i]);
      return `M${a}L${m}L${st.hands[i]}`;
    },
    leg = (i: 0 | 1) => {
      const a: P = [st.hip[0] + (i ? 15 : -15) * (big ? 1.4 : 1), st.hip[1]],
        m = bend(a, st.feet[i], L1, knee);
      return `M${a}L${m}L${st.feet[i]}l12 0`;
    };
  const [hx, hy] = st.hip,
    [cx, cy] = st.chest,
    hem = big ? 66 : 48;
  const body = `M${cx - sh - 8} ${cy + 6}Q${cx - sh - 4} ${cy - 16} ${cx - 10} ${cy - 18}H${cx + 10}Q${cx + sh + 4} ${cy - 16} ${cx + sh + 8} ${cy + 6}L${hx + hem} ${hy + (big ? 40 : 26)}Q${hx} ${hy + (big ? 54 : 36)} ${hx - hem} ${hy + (big ? 40 : 26)}Z`;
  const shapes = (c: string, e: number) => (
    <g stroke={c} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={leg(0)} strokeWidth={w + e} />
      <path d={leg(1)} strokeWidth={w + e} />
      <path d={arm(0)} strokeWidth={w - 4 + e} />
      <path d={body} strokeWidth={8 + e} fill={c} />
      <path d={`M${st.chest}L${st.head}`} strokeWidth={w - 6 + e} />
      <circle cx={st.head[0]} cy={st.head[1]} r={R + e / 2} fill={c} stroke="none" />
      {hair === 'tuft' ? (
        <path d={`M${st.head[0] - 8} ${st.head[1] - R + 6}q-2 -20 -20 -24M${st.head[0] + 8} ${st.head[1] - R + 6}q2 -22 20 -26`} strokeWidth={13 + e} />
      ) : (
        <circle cx={st.head[0] - R * 0.55} cy={st.head[1] - R * 0.86} r={R * 0.42 + e / 2} fill={c} stroke="none" />
      )}
      <path d={arm(1)} strokeWidth={w - 4 + e} />
    </g>
  );
  return (
    <g opacity={o}>
      {shade > 0 && <ellipse cx={x} cy={y + 2} rx={(big ? 90 : 62) * s} ry={11 * s} fill="#5a4a8a" opacity={0.22 * shade} />}
      <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
        {shapes('#ffffff', 26 * thin)}
        {shapes(EDGE, 12 * thin)}
        {shapes('#fbf8ff', 0)}
        <path d={body} fill={big ? '#ffe3c4' : '#ffeeb0'} stroke={big ? '#ffe3c4' : '#ffeeb0'} strokeWidth={6} strokeLinejoin="round" />
        <path d={arm(1)} stroke={EDGE} strokeWidth={w - 4 + 9 * thin} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity=".28" />
        <path d={arm(1)} stroke="#fbf8ff" strokeWidth={w - 4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${hx - hem + 12} ${hy + (big ? 26 : 14)}Q${hx} ${hy + (big ? 40 : 24)} ${hx + hem - 12} ${hy + (big ? 26 : 14)}`} stroke="#f08a5a" strokeWidth={big ? 7 : 6} fill="none" strokeDasharray="3 13" strokeLinecap="round" />
        <path d={`M${st.head[0] - R} ${st.head[1] + 4}A${R} ${R} 0 0 1 ${st.head[0] + R} ${st.head[1] + 4}Q${st.head[0] + R * 0.5} ${st.head[1] - R * 0.62} ${st.head[0]} ${st.head[1] - R * 0.5}Q${st.head[0] - R * 0.56} ${st.head[1] - R * 0.52} ${st.head[0] - R} ${st.head[1] + 4}Z`} fill="#d9d0f5" />
        {hair === 'bun' && <circle cx={st.head[0] - R * 0.55} cy={st.head[1] - R * 0.86} r={R * 0.42} fill="#d9d0f5" />}
        <g transform={`translate(${st.head[0]} ${st.head[1] + R * 0.2}) scale(${flip ? -1 : 1} 1) rotate(${sn(t, 2.7) * 5})`}>
          <text textAnchor="middle" y={R * 0.4} fontFamily={fontFamily} fontWeight={800} fontSize={R * 1.1} fill="#8d7fd0">
            {q}
          </text>
        </g>
      </g>
    </g>
  );
};
/** ready-made stances of the child (300 high). ph = the walk, in steps */
export const kid = {
  walk: (ph: number, pull = 0, k = 1): Stance => {
    const a = ph * Math.PI * 2,
      f = (d: number): P => [Math.sin(a + (d ? Math.PI : 0)) * 34 * k, -8 - Math.max(0, Math.cos(a + (d ? Math.PI : 0))) * 20 * k],
      b = Math.abs(Math.sin(a)) * 7 * k;
    return {hip: [0, -100 - b], chest: [6 * k, -176 - b], head: [12 * k, -238 - b], feet: [f(0), f(1)], knee: -1, elbow: [1, 1], hands: [pull ? [-64, -122 - b] : [-26 - Math.sin(a) * 28 * k, -84 - b], [38 + Math.sin(a) * 28 * k, -84 - b]]};
  },
  look: (t: number, side: number): Stance => ({hip: [0, -98], chest: [side * 12, -174], head: [side * 30, -234 + Math.abs(sn(t, 0.7)) * 4], feet: [[-20, -8], [20, -8]], knee: -0.4, elbow: side > 0 ? [1, 1] : [-1, -1], hands: side > 0 ? [[-46, -98], [84, -252]] : [[-84, -252], [46, -98]]}),
  shrug: (t: number): Stance => ({hip: [0, -98], chest: [0, -176], head: [sn(t, 1.4) * 5, -234], feet: [[-20, -8], [20, -8]], knee: -0.3, elbow: [-1, 1], hands: [[-74, -172 + sn(t, 0.9) * 4], [74, -172 - sn(t, 0.9) * 4]]}),
  joy: (t: number, up = 0): Stance => ({hip: [0, -100 - up], chest: [0, -178 - up], head: [0, -240 - up], feet: [[-24, -8 - up * 0.8], [24, -8 - up * 0.8]], knee: -0.5, elbow: [-1, 1], hands: [[-66, -268 - up + sn(t, 0.4) * 8], [66, -268 - up - sn(t, 0.4) * 8]]}),
  sit: (t: number): Stance => ({hip: [0, -34], chest: [4, -112], head: [10, -172 + sn(t, 2.2) * 2], feet: [[44, -8], [66, -8]], knee: 1, elbow: [1, 1], hands: [[52, -78], [66, -84]]}),
};
/** ready-made stances of the grown-up (520 high) */
export const adult = {
  stand: (t: number): Stance => ({hip: [0, -232], chest: [0, -382], head: [0, -462], feet: [[-28, -10], [28, -10]], knee: -0.2, elbow: [1, -1], hands: [[-66, -250 + sn(t, 2) * 3], [66, -250 - sn(t, 2) * 3]]}),
  walk: (ph: number): Stance => {
    const a = ph * Math.PI * 2,
      f = (d: number): P => [Math.sin(a + (d ? Math.PI : 0)) * 78, -10 - Math.max(0, Math.cos(a + (d ? Math.PI : 0))) * 34],
      b = Math.abs(Math.sin(a)) * 12;
    return {hip: [0, -230 - b], chest: [10, -378 - b], head: [20, -458 - b], feet: [f(0), f(1)], knee: -1, elbow: [1, 1], hands: [[-30 - Math.sin(a) * 62, -216 - b], [54 + Math.sin(a) * 62, -216 - b]]};
  },
};
/** the squat needs its knees out to both sides, so it is drawn on its own */
export const Squat: React.FC<{t: number; x: number; y: number; s?: number; k: number}> = ({t, x, y, s = 1, k}) => {
  const j = sn(t, 0.34) * 4 * k,
    hy = mix(-232, -66, k),
    cy = hy - mix(150, 124, k),
    hd = cy - 78,
    kx = mix(34, 118, k),
    ky = mix(-124, -232, k),
    fx = mix(28, 84, k);
  const limbs = (c: string, e: number) => (
    <g stroke={c} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${j - 48} ${cy + 4}Q${j - 46} ${cy - 18} ${j} ${cy - 18}Q${j + 46} ${cy - 18} ${j + 48} ${cy + 4}L62 ${hy + 22}Q0 ${hy + 40} -62 ${hy + 22}Z`} strokeWidth={8 + e} fill={c} />
      <path d={`M${j} ${cy}L${j * 1.5} ${hd}`} strokeWidth={30 + e} />
      <circle cx={j * 1.5} cy={hd} r={56 + e / 2} fill={c} stroke="none" />
      <circle cx={j * 1.5 - 30} cy={hd - 50} r={23 + e / 2} fill={c} stroke="none" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 20} ${hy + 6}L${d * kx} ${ky}L${d * fx} -10l${d * 12} 0`} strokeWidth={36 + e} />
        </g>
      ))}
    </g>
  );
  const arms = (c: string, w: number) =>
    [-1, 1].map((d) => <path key={d} d={`M${j + d * 44} ${cy + 10}L${d * mix(66, 92, k)} ${mix(cy + 70, cy + 54, k)}L${d * mix(64, 100, k)} ${mix(-250, ky + 40, k)}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />);
  return (
    <g>
      <ellipse cx={x} cy={y + 2} rx={112 * s} ry={12 * s} fill="#5a4a8a" opacity=".22" />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {limbs('#ffffff', 26)}
        {arms('#ffffff', 56)}
        {limbs(EDGE, 12)}
        {limbs('#fbf8ff', 0)}
        <path d={`M${j - 48} ${cy + 4}Q${j - 46} ${cy - 18} ${j} ${cy - 18}Q${j + 46} ${cy - 18} ${j + 48} ${cy + 4}L62 ${hy + 22}Q0 ${hy + 40} -62 ${hy + 22}Z`} fill="#ffe3c4" stroke="#ffe3c4" strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${j * 1.5 - 56} ${hd + 4}A56 56 0 0 1 ${j * 1.5 + 56} ${hd + 4}Q${j * 1.5} ${hd - 60} ${j * 1.5 - 56} ${hd + 4}Z`} fill="#d9d0f5" />
        {arms(EDGE, 41)}
        {arms('#fbf8ff', 30)}
        <g transform={`translate(${j * 1.5} ${hd}) rotate(${sn(t, 0.7) * 6})`}>
          <text textAnchor="middle" y={34} fontFamily={fontFamily} fontWeight={800} fontSize={62} fill="#8d7fd0">
            {k > 0.8 ? '!?' : '?'}
          </text>
        </g>
      </g>
    </g>
  );
};

/* ------------------------------------------------ the layers: clothes on a chair <-> the ground ------------------------------------------------ */
/** top edge of each layer in the painting "layers"; the last one is the top of the sand below */
export const EDGES = [112, 147, 188, 292, 415, 556, 696, 834, 962];
export const EARTH = ['#bccb68', '#a17e5e', '#f3e2c1', '#eecb8e', '#eaaf85', '#d28f6e', '#dca199', '#c7afbf'];
const CLOTH = ['#a9cf5a', '#a87e5c', '#fbeccd', '#f7c95e', '#f6a56d', '#dd7f5c', '#ee9aa6', '#bb9fd8'];
// the pile on the chair, in the pixels of the painting "bedroom": [half width, height, offset], newest first
const PILE: [number, number, number][] = [
  [128, 54, 10],
  [146, 44, -14],
  [158, 66, 12],
  [150, 58, -16],
  [172, 62, 8],
  [166, 66, -10],
  [184, 66, 12],
  [178, 72, -2],
];
export const CHAIR: P = [1452, 806];
/** the top of cloth i on the chair (gap = how far the pile is opened, like a layer cake) */
export const clothY = (i: number, gap = 0) => {
  let y = CHAIR[1];
  for (let k = 7; k >= i; k--) y -= PILE[k][1] * 0.86 + gap * (k < 7 ? 1 : 0.4);
  return y;
};
export const clothX = (i: number) => CHAIR[0] + PILE[i][2];
const smoothPath = (p: P[]) => {
  let d = `M${((p[0][0] + p[p.length - 1][0]) / 2).toFixed(1)} ${((p[0][1] + p[p.length - 1][1]) / 2).toFixed(1)}`;
  for (let i = 0; i < p.length; i++) {
    const n = p[(i + 1) % p.length];
    d += `Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${((p[i][0] + n[0]) / 2).toFixed(1)} ${((p[i][1] + n[1]) / 2).toFixed(1)}`;
  }
  return d + 'Z';
};
const N = 13;
const wave = (i: number, u: number) => Math.sin(u * 7 + i * 1.9) * 5 + Math.sin(u * 15 + i * 4.1) * 2.5;
/** m = 0: a pile of clothes, 1: the ground. vb / vl = the camera over the bedroom and over the layers. from = first layer drawn */
export const Strata: React.FC<{t: number; m: number; vb: View; vl: View; gap?: number; jig?: (i: number) => number; o?: number; behind?: any; fall?: (i: number) => number | null}> = ({t, m, vb, vl, gap = 0, jig, o = 1, behind, fall}) => {
  const zb = lim(vb).z;
  return (
    <g opacity={o} strokeLinejoin="round" strokeLinecap="round">
      {m < 1 && behind}
      {[7, 6, 5, 4, 3, 2, 1, 0].map((i) => {
        const dy = fall ? fall(i) : 0;
        if (dy === null) return null;
        const p = eio(cl(m * 1.45 - (7 - i) * 0.06)),
          [hw, h, dx] = PILE[i],
          b = jig ? jig(i) : 0,
          top = clothY(i, gap) - b,
          brea = sn(t, 3.4, i * 0.1) * 1.4;
        const cloth = (u: number, low: boolean): P => {
            const e = Math.abs(2 * u - 1),
              x = CHAIR[0] + dx + (u - 0.5) * 2 * hw * (1 + (low ? 0.03 : 0) + b * 0.0006),
              mid = top + h / 2 + e ** 3 * (12 + 9 * rnd(i * 3.7)) + brea,
              half = (h / 2) * (1 - e ** 5 * 0.62) + Math.sin(u * 11 + i * 2.3) * 3.4;
            return pj(vb, x, mid + (low ? half : -half));
          },
          earth = (u: number, low: boolean): P => {
            const x = -140 + u * 2200;
            return pj(vl, x, EDGES[i + (low ? 1 : 0)] + wave(i + (low ? 1 : 0), u) + (low ? 5 : 0));
          };
        const pts: P[] = [];
        for (let k = 0; k <= N; k++) pts.push([0, 0].map((_, q) => mix(cloth(k / N, false)[q], earth(k / N, false)[q], p)) as P);
        for (let k = N; k >= 0; k--) pts.push([0, 0].map((_, q) => mix(cloth(k / N, true)[q], earth(k / N, true)[q], p)) as P);
        const [cx, cy] = [mix(pj(vb, CHAIR[0] + dx, top + h / 2)[0], 960, p), mix(pj(vb, 0, top + h / 2)[1], pj(vl, 0, (EDGES[i] + EDGES[i + 1]) / 2)[1], p)],
          col = mixc(CLOTH[i], EARTH[i], p);
        return (
          <g key={i} transform={dy ? `translate(0 ${dy})` : undefined}>
            <defs>
              <linearGradient id={'st' + i} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={mixc(col, '#ffffff', 0.32 * (1 - p))} />
                <stop offset=".55" stopColor={col} />
                <stop offset="1" stopColor={mixc(col, '#6b3a6a', 0.3 * (1 - p))} />
              </linearGradient>
            </defs>
            <path d={smoothPath(pts)} fill={`url(#st${i})`} stroke={INKY} strokeWidth={mix(4 * zb, 4, p)} />
            {p < 0.7 && (
              <g opacity={1 - p * 1.6 > 0 ? 1 - p * 1.6 : 0} transform={`translate(${cx} ${cy}) scale(${zb * mix(1, 2.4, p)} ${zb})`} fill="none" stroke={INKY} strokeWidth={3}>
                <Trim i={i} hw={hw} h={h} />
              </g>
            )}
            {p > 0.5 &&
              [0, 1, 2, 3, 4].map((k) => {
                const [x, y] = pj(vl, 120 + rnd(i * 7 + k) * 1700, mix(EDGES[i], EDGES[i + 1], 0.35 + 0.4 * rnd(i * 3 + k * 5)));
                return i < 2 ? null : <ellipse key={k} cx={x} cy={y} rx={10 + 10 * rnd(k + i)} ry={7 + 5 * rnd(k * 3 + i)} fill="#fff4e4" stroke={INKY} strokeWidth={2.6} opacity={(p - 0.5) * 1.1} />;
              })}
          </g>
        );
      })}
    </g>
  );
};
/** what makes each layer a piece of clothing; 0,0 is its middle */
const Trim: React.FC<{i: number; hw: number; h: number}> = ({i, hw, h}) => {
  const fold = <path d={`M${-hw * 0.7} ${h * 0.1}q${hw * 0.3} 9 ${hw * 0.55} 1M${hw * 0.2} ${h * 0.24}q${hw * 0.24} 7 ${hw * 0.5} -2`} opacity=".38" />;
  if (i === 0)
    return (
      <g>
        {/* today's shirt: a collar, buttons and a loose sleeve */}
        <path d={`M-40 ${-h * 0.42}L-8 ${h * 0.12}L10 ${-h * 0.34}L30 ${h * 0.12}L56 ${-h * 0.42}Q8 ${-h * 0.66} -40 ${-h * 0.42}Z`} fill="#dff0a8" />
        <circle cx={11} cy={h * 0.02} r={3.6} fill="#fff" strokeWidth={2} />
        <circle cx={11} cy={h * 0.28} r={3.6} fill="#fff" strokeWidth={2} />
        <path d={`M${hw * 0.72} ${-h * 0.2}Q${hw * 1.24} ${h * 0.2} ${hw * 1.12} ${h * 1.7}L${hw * 0.84} ${h * 1.66}Q${hw * 0.92} ${h * 0.6} ${hw * 0.6} ${h * 0.24}Z`} fill="#a9cf5a" />
        <path d={`M${hw * 1.13} ${h * 1.46}L${hw * 0.84} ${h * 1.42}`} strokeWidth={5} stroke="#7fa838" />
        {fold}
      </g>
    );
  if (i === 1)
    return (
      <g>
        <path d={`M${-hw * 0.9} ${-h * 0.12}H${hw * 0.88}`} strokeDasharray="8 7" stroke="#f0cf98" />
        <circle cx={-hw * 0.5} cy={h * 0.1} r={5} fill="#ffd97a" strokeWidth={2.4} />
      </g>
    );
  if (i === 2)
    return (
      <g>
        {[...Array(9)].map((_, k) => (
          <path key={k} d={`M${-hw * 0.84 + k * hw * 0.21} ${-h * 0.2}q9 8 18 0M${-hw * 0.76 + k * hw * 0.2} ${h * 0.12}q9 8 18 0`} stroke="#dcb984" />
        ))}
      </g>
    );
  if (i === 3) return <g>{fold}<path d={`M${-hw * 0.2} ${-h * 0.26}l10 14l17 2l-12 12l3 17l-18 -8l-18 8l3 -17l-12 -12l17 -2Z`} fill="#fff3c4" strokeWidth={2.4} /></g>;
  if (i === 4)
    return (
      <g>
        <path d={`M${-hw * 0.94} ${h * 0.02}Q0 ${h * 0.18} ${hw * 0.94} ${h * 0.02}`} stroke="#fff" strokeWidth={9} opacity=".75" />
        <path d={`M${-hw * 0.92} ${h * 0.24}Q0 ${h * 0.4} ${hw * 0.92} ${h * 0.24}`} stroke="#fff" strokeWidth={4} opacity=".75" />
      </g>
    );
  if (i === 5) return <g>{fold}{[...Array(7)].map((_, k) => <path key={k} d={`M${-hw * 0.7 + k * hw * 0.23} ${-h * 0.1}l6 7l-6 7l-6 -7Z`} fill="#ffe0a4" strokeWidth={1.8} />)}</g>;
  if (i === 6)
    return (
      <g>
        <path d={`M${-hw * 0.3} ${-h * 0.36}Q${-hw * 0.05} ${h * 0.24} ${hw * 0.24} ${-h * 0.36}`} opacity=".5" />
        <path d={`M${-hw * 0.12} ${-h * 0.05}v${h * 0.6}M${hw * 0.06} ${-h * 0.05}v${h * 0.5}`} stroke="#fff" strokeWidth={5} />
      </g>
    );
  return <g>{fold}<circle cx={-hw * 0.4} cy={-h * 0.06} r={7} fill="#fff" strokeWidth={0} opacity=".7" /><circle cx={hw * 0.1} cy={h * 0.14} r={7} fill="#fff" strokeWidth={0} opacity=".7" /><circle cx={hw * 0.6} cy={-h * 0.1} r={7} fill="#fff" strokeWidth={0} opacity=".7" /></g>;
};

/* the thing you forgot you owned: the carrot costume from the school play. 0,0 = where it leaves the pile, it points left */
export const Carrot: React.FC<{t: number; x: number; y: number; s?: number; k: number; wave?: number; a?: number; feel?: Feel}> = ({t, x, y, s = 1, k, wave: w = 1, a = 0, feel = 'happy'}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.3) * 2}) scale(${s * k})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      {[-34, -8, 20].map((q, i) => (
        <path key={q} d="M0 0Q-26 -44 -4 -92Q24 -48 8 0Z" fill={i === 1 ? '#8fce5a' : '#6fb648'} transform={`translate(${-30 + q * 0.5} -196) rotate(${q + sn(t, 1.1, i * 0.2) * 5})`} />
      ))}
      <path d="M-108 -150Q-104 -212 -30 -212Q48 -210 50 -146Q48 -60 6 12Q-12 44 -32 44Q-52 40 -66 8Q-104 -70 -108 -150Z" fill="url(#cCarrot)" />
      <path d="M-104 -124Q-86 -116 -70 -120M48 -110Q30 -102 14 -108M-84 -40Q-66 -32 -52 -38M22 -32Q8 -24 -6 -30" fill="none" strokeWidth={4} opacity=".5" />
      <circle cx={-30} cy={-128} r={52} fill="#ffe3bd" />
      <g transform="translate(-30 -132) scale(1)">
        <Little t={t} feel={feel} seed={6} lx={-0.4} />
      </g>
      <g transform={`translate(-98 -84) rotate(${-46 + sn(t, 0.42) * 24 * w})`}>
        <path d="M0 0Q-30 -14 -62 -8" strokeWidth={30} fill="none" />
        <path d="M0 0Q-30 -14 -62 -8" stroke="#f98a26" strokeWidth={20} fill="none" />
        <path d="M-60 -32Q-76 -46 -84 -30Q-106 -42 -106 -20Q-122 -10 -104 2Q-104 20 -82 12Q-62 20 -58 2Q-50 -14 -60 -32Z" fill="#fff" strokeWidth={4.6} />
      </g>
    </g>
  );
export const Sock: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
    <path d="M-20 -60H18V-10Q20 0 44 8Q58 18 46 30Q20 38 -8 24Q-22 16 -20 -4Z" fill="#fff" />
    <path d="M-20 -60H18V-42H-20ZM-20 -30H18V-18H-20Z" fill="#ff8f7a" />
    <path d="M44 8Q58 18 46 30Q34 34 24 32Q24 14 44 8Z" fill="#ff8f7a" />
  </g>
);

/* ------------------------------------------------ the digging machine, which was so looking forward to this ------------------------------------------------ */
export const Digger: React.FC<{t: number; x: number; y: number; s?: number; sad: number; flip?: boolean; lx?: number}> = ({t, x, y, s = 1, sad, flip, lx = 0}) => {
  const rev = (1 - sad) * sn(t, 0.16) * 2.4,
    A = mix(-38, -6, sad) + (1 - sad) * sn(t, 1.2) * 4,
    B = mix(74, 96, sad) + (1 - sad) * sn(t, 1.2, 0.2) * 7,
    C = mix(20, 62, sad);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={30} cy={2} rx={330} ry={26} fill="#5a3350" opacity=".24" stroke="none" />
      <rect x={-190} y={-96} width={390} height={96} rx={48} fill="#5b5264" />
      <rect x={-172} y={-80} width={354} height={64} rx={32} fill="#8a7f94" strokeWidth={5} />
      {[-130, -42, 46, 134].map((q) => (
        <circle key={q} cx={q} cy={-48} r={24} fill="url(#cStone)" strokeWidth={5} />
      ))}
      <g transform={`translate(${rev} ${sad * 10})`}>
        {/* the arm */}
        <g transform={`translate(120 -220) rotate(${A})`}>
          <path d="M-10 -26L250 -30Q274 -30 274 -8Q274 12 252 14L-6 34Z" fill="url(#lYellow)" />
          <path d="M20 26L180 14" stroke="#8b9aa6" strokeWidth={16} />
          <g transform={`translate(252 -8) rotate(${B})`}>
            <path d="M-14 -20H204Q220 -4 204 14H-14Z" fill="url(#lYellow)" />
            <g transform={`translate(204 -2) rotate(${C})`}>
              <path d="M-22 -16Q70 -44 104 14Q104 76 40 92L30 74L14 92L4 74L-14 88Q-36 40 -22 -16Z" fill="#a79bb0" />
              <path d="M4 6Q50 -8 78 24" fill="none" strokeWidth={5} opacity=".4" />
            </g>
            <circle cx={204} cy={-2} r={13} fill="#ffe27a" />
          </g>
          <circle cx={252} cy={-8} r={17} fill="#ffe27a" />
        </g>
        <path d="M-210 -110V-190Q-208 -230 -160 -232H150Q190 -230 192 -190V-110Z" fill="url(#lYellow)" />
        <path d="M-188 -138H-100M-188 -158H-100M-188 -178H-100" strokeWidth={6} opacity=".45" />
        {/* the cab is the face */}
        <path d="M-84 -226V-400Q-82 -424 -54 -426H76Q100 -424 110 -400L142 -226Z" fill="url(#lYellow)" />
        <path d="M-58 -250V-384Q-56 -398 -42 -398H66Q80 -398 86 -384L112 -250Z" fill="#dcf4ff" strokeWidth={6} />
        <path d="M-40 -270L10 -384M-14 -270L24 -356" stroke="#fff" strokeWidth={9} opacity=".8" />
        <rect x={-96} y={-446} width={220} height={26} rx={12} fill="#f0a81c" />
        <rect x={-10} y={-478} width={44} height={34} rx={14} fill={sad > 0.5 ? '#ffb9a0' : sn(t, 0.7) > 0 ? '#ff7a4a' : '#ffc08a'} />
        <g transform={`translate(26 -326) scale(1.28)`}>
          <Little t={t} feel={sad > 0.5 ? 'sad' : 'happy'} seed={8} lx={lx} ly={sad * 0.4} />
          {sad > 0.5 && <path d={`M34 ${22 + ((t * 26) % 26)}q-7 10 0 13q7 -3 0 -13`} fill="#8fd4f5" stroke="#4a86b0" strokeWidth={2.6} />}
        </g>
      </g>
      {sad < 0.5 && [0, 1, 2].map((i) => {
        const q = (t * 0.9 + i / 3) % 1;
        return <circle key={i} cx={-150 - q * 50} cy={-250 - q * 130} r={12 + q * 26} fill="#fff" stroke="none" opacity={0.75 * (1 - q)} />;
      })}
      <path d="M-150 -232V-262" strokeWidth={18} />
    </g>
  );
};

/* ------------------------------------------------ finds ------------------------------------------------ */
export const Shards: React.FC<{x: number; y: number; s?: number; join?: number}> = ({x, y, s = 1, join = 0}) => {
  const P0: [string, number, number, number, string][] = [
    ['M-62 -70Q-70 -20 -40 8L-6 -14L-18 -66Z', -52, 6, -22, 'url(#cPot)'],
    ['M-18 -66L-6 -14L22 6L46 -20L34 -72Q8 -64 -18 -66Z', 14, 20, 8, '#d9794f'],
    ['M34 -72L46 -20L22 6L30 26Q74 4 72 -72Z', 74, 0, 34, '#c3643d'],
    ['M-40 8L-6 -14L22 6L30 26Q-6 44 -40 8Z', -4, 44, -58, '#e59566'],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={4.6} strokeLinejoin="round">
      <ellipse cy={26} rx={120} ry={14} fill="#5a3350" opacity=".2" stroke="none" />
      {P0.map(([d, dx, dy, r, f], i) => (
        <g key={i} transform={`translate(${dx * (1 - join)} ${dy * (1 - join) * 0.8}) rotate(${r * (1 - join)})`}>
          <path d={d} fill={f} />
        </g>
      ))}
      {join > 0.9 && <path d="M-70 -72Q0 -92 78 -72Q0 -56 -70 -72Z" fill="#a8512e" />}
      <path d="M-46 -44l9 8l9 -8M52 -44l8 8l8 -9" strokeWidth={3} fill="none" opacity={0.5 * join} />
    </g>
  );
};
export const Hearth: React.FC<{t: number; x: number; y: number; s?: number; fire?: number}> = ({t, x, y, s = 1, fire = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={4.6} strokeLinejoin="round">
    <ellipse cy={6} rx={120} ry={32} fill="#8b7480" stroke="none" opacity=".7" />
    <ellipse cy={2} rx={84} ry={18} fill="#6a5560" stroke="none" />
    {[[-92, -6], [-54, -20], [0, -26], [54, -20], [92, -6]].map(([a, b], i) => (
      <ellipse key={i} cx={a} cy={b} rx={29} ry={20} fill="url(#cStone)" transform={`rotate(${(i - 2) * 9} ${a} ${b})`} />
    ))}
    <path d="M-50 4L44 -8M-40 -10L50 8" stroke={INKY} strokeWidth={18} strokeLinecap="round" />
    <path d="M-50 4L44 -8M-40 -10L50 8" stroke="#7a5a50" strokeWidth={10} strokeLinecap="round" />
    <Fire t={t} y={0} s={fire} />
    {[[-70, 14], [-24, 24], [28, 24], [74, 14]].map(([a, b], i) => (
      <ellipse key={i} cx={a} cy={b} rx={31} ry={21} fill="url(#cStone)" transform={`rotate(${(i - 1.5) * -7} ${a} ${b})`} />
    ))}
  </g>
);
export const Fire: React.FC<{t: number; x?: number; y?: number; s: number}> = ({t, x = 0, y = 0, s}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="none">
      <Glow x={0} y={-60} r={210} c="#ffd27a" o={0.7 + 0.1 * sn(t, 0.4)} />
      {(
        [
          [52, 150, '#ff8a3c', 0],
          [36, 108, '#ffc23a', 0.3],
          [20, 62, '#fff3b0', 0.6],
        ] as const
      ).map(([w, h, c, ph], i) => {
        const H = h * (1 + sn(t, 0.42, ph) * 0.1),
          j = sn(t, 0.6, ph) * 12;
        return <path key={i} d={`M0 6C${-w * 1.3} 0 ${-w * 1.1} ${-H * 0.5} ${-w * 0.3 + j * 0.4} ${-H * 0.62}Q${-w * 0.2 + j} ${-H * 0.8} ${j} ${-H}Q${w * 0.3 + j * 0.6} ${-H * 0.7} ${w * 0.55} ${-H * 0.52}C${w * 1.3} ${-H * 0.3} ${w * 1.2} 0 0 6Z`} fill={c} />;
      })}
    </g>
  );
const OAT = 'M0 -30C17 -22 19 14 0 32C-19 14 -17 -22 0 -30Z';
export const Grains: React.FC<{x: number; y: number; s?: number; n?: number; seed?: number}> = ({x, y, s = 1, n = 22, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#2a1a18" strokeWidth={3.4}>
    <ellipse cy={10} rx={110} ry={20} fill="#5a3350" opacity=".2" stroke="none" />
    {[...Array(n)].map((_, i) => {
      const row = Math.floor(i / 8),
        X = (rnd(i + seed) - 0.5) * (200 - row * 56),
        Y = 12 - row * 20 - rnd(i * 3 + seed) * 8;
      return (
        <g key={i} transform={`translate(${X} ${Y}) rotate(${50 + rnd(i * 5 + seed) * 90}) scale(.82)`}>
          <path d={OAT} fill="url(#cGrain)" />
          <path d="M0 -20V22" strokeWidth={2.4} opacity=".6" />
        </g>
      );
    })}
  </g>
);
/** one burnt grain, who would rather not talk about its age. r = half its height */
export const Grain: React.FC<{t: number; x: number; y: number; r: number; feel?: Feel; a?: number; hush?: number; lx?: number; ly?: number; shade?: number}> = ({t, x, y, r, feel = 'calm', a = 0, hush = 0, lx = 0, ly = 0, shade = 0}) => (
  <g>
    {shade > 0 && <ellipse cx={x} cy={y + r} rx={r * 0.7} ry={r * 0.12} fill="#5a3350" opacity={0.25 * shade} />}
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`} stroke="#2a1a18" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 -104C62 -78 74 42 0 104C-74 42 -62 -78 0 -104Z" fill="#fff" stroke="#fff" strokeWidth={20} opacity=".85" />
      <path d="M-6 -100Q-20 -132 -2 -142M6 -100Q24 -124 14 -140" fill="none" strokeWidth={7} />
      <path d="M0 -104C62 -78 74 42 0 104C-74 42 -62 -78 0 -104Z" fill="url(#cGrain)" />
      <path d="M0 40V88M-22 34Q-18 58 -10 72M22 34Q18 58 10 72" fill="none" strokeWidth={4.600} opacity=".5" />
      <path d="M-30 -52Q-24 -76 -8 -88" stroke="#fff" strokeWidth={8} opacity=".4" fill="none" />
      <g transform="translate(0 -14) scale(.94)">
        <Little t={t} feel={feel} lx={lx} ly={ly} ink="#1d1010" blush="#ff7a66" seed={5} />
      </g>
      {hush > 0 && (
        <g opacity={cl(hush * 3)}>
          {[-1, 1].map((d) => (
            <g key={d}>
              <path d={`M${d * 50} 30Q${d * 84} 30 ${d * mix(70, d > 0 ? 8 : 60, hush)} ${mix(60, d > 0 ? 22 : 50, hush)}`} fill="none" strokeWidth={15} />
              <circle cx={d * mix(70, d > 0 ? 10 : 58, hush)} cy={mix(60, d > 0 ? 20 : 50, hush)} r={13} fill="#fff" strokeWidth={4.600} />
            </g>
          ))}
          <path d="M8 14V-6" strokeWidth={15} />
          <path d="M8 14V-6" stroke="#fff" strokeWidth={8} />
        </g>
      )}
    </g>
  </g>
);
export const Mango: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={120} ry={13} fill="#5a3350" opacity=".24" stroke="none" />
    <path d="M-116 -70Q-118 -148 -30 -156Q60 -160 108 -104Q142 -56 96 -22Q40 6 -40 -2Q-112 -12 -116 -70Z" fill="url(#cGold)" />
    <path d="M-112 -78Q-108 -146 -30 -154Q30 -158 70 -134Q10 -132 -30 -100Q-70 -66 -112 -78Z" fill="#ff8a4a" stroke="none" opacity=".55" />
    <path d="M-30 -156Q-32 -176 -20 -188" strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M-22 -176Q26 -214 74 -186Q30 -160 -22 -176Z" fill="#7cc04e" />
    <path d="M-70 -118Q-40 -136 -4 -136" stroke="#fff" strokeWidth={9} opacity=".6" fill="none" strokeLinecap="round" />
  </g>
);

/* ------------------------------------------------ other sources ------------------------------------------------ */
/** a plain old coin: a leaf on it, no ruler and no writing */
export const OldCoin: React.FC<{t: number; x: number; y: number; r: number; a?: number; feel?: Feel; lx?: number; ly?: number; wheel?: number; shade?: number; arms?: number}> = ({t, x, y, r, a = 0, feel = 'proud', lx = 0, ly = 0, wheel = 0, shade = 1, arms = 0}) => (
  <g>
    {shade > 0 && <ellipse cx={x} cy={y + r} rx={r * 0.8} ry={r * 0.1} fill="#5a3350" opacity={0.25 * shade} />}
    <g transform={`translate(${x} ${y}) scale(${r / 100})`} stroke="#6b430c" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      {arms > 0 && (
        <g>
          <path d={`M-88 20Q-136 30 -122 -30M88 20Q140 24 134 -36`} fill="none" strokeWidth={14} />
          <circle cx={-122} cy={-34} r={15} fill="#fff" />
          <circle cx={134} cy={-40 + sn(t, 0.5) * 8} r={15} fill="#fff" />
        </g>
      )}
      <g transform={`rotate(${a})`}>
        <path d="M96 -28Q106 12 84 54Q46 102 -10 98Q-70 92 -94 38Q-108 -26 -68 -72Q-20 -112 40 -92Q82 -76 96 -28Z" fill="url(#cGold)" />
        <circle r={76} fill="none" strokeWidth={4} opacity=".5" strokeDasharray={wheel > 0.5 ? '0' : '2 14'} />
        {wheel > 0 ? (
          <path d="M0 -76V76M-76 0H76" strokeWidth={9} opacity={0.4 * wheel} />
        ) : (
          <path d="M0 74Q-30 46 0 34Q30 46 0 74ZM0 70V40" fill="#e0a030" strokeWidth={4} opacity=".65" />
        )}
        <path d="M-62 -44Q-44 -72 -14 -80" stroke="#fff" strokeWidth={10} opacity=".6" fill="none" />
      </g>
      <g transform={`rotate(${a}) translate(0 -14) scale(1.1)`}>
        <Little t={t} feel={feel} lx={lx} ly={ly} ink="#4a2c08" seed={7} />
      </g>
    </g>
  </g>
);
export const Letter: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.6) * 1.5}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={100} ry={11} fill="#5a3350" opacity=".22" stroke="none" />
    <path d="M-92 -196H70L96 -168V-6H-92Z" fill="url(#lPaper)" />
    <path d="M70 -196V-168H96" fill="#ecd6a4" />
    <path d="M-66 -166H30M-66 -140H62M-66 -114H66M-66 -88H40" strokeWidth={6} stroke="#b99a70" fill="none" strokeDasharray="22 9 34 10 14 9" />
    <circle cx={56} cy={-40} r={22} fill="url(#cRed)" />
    <path d="M46 -40q10 9 20 -3" stroke="#fff" strokeWidth={4} fill="none" />
  </g>
);
/** a painted panel: plain animals only */
export const Panel: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={150} ry={12} fill="#5a3350" opacity=".22" stroke="none" />
    <path d="M-140 -204L136 -212L144 -4L-136 0Z" fill="#fff" />
    <path d="M-122 -188L120 -195L126 -20L-120 -16Z" fill="#ffe7bd" strokeWidth={3.600} />
    <path d="M-120 -42Q0 -58 124 -44" strokeWidth={3} fill="none" opacity=".5" />
    <g transform={`translate(${-50 + sn(t, 3) * 3} -52)`} fill="#e0704a" strokeWidth={3.600}>
      <path d="M-34 0V-34Q-40 -56 -10 -56H24Q34 -72 32 -92L50 -90Q58 -72 46 -56Q44 -36 38 -30V0H28V-26H-20V0Z" />
      <path d="M36 -92L26 -116M44 -92L58 -114" fill="none" />
    </g>
    <g transform="translate(74 -78)" fill="#4a9ab8" strokeWidth={3.600}>
      <path d={`M-30 0Q-6 -26 26 -10L44 -22V14L26 4Q-6 18 -30 0Z`} />
      <circle cx={-14} cy={-5} r={2.4} fill={INKY} stroke="none" />
    </g>
    <path d={`M56 -152q10 -14 20 0q10 -14 20 0M8 -164q8 -10 15 0q8 -10 15 0`} fill="none" strokeWidth={4.600} />
  </g>
);
/** a white museum stand. y = its foot; h = its height */
export const Stand: React.FC<{x: number; y: number; w?: number; h?: number; label?: string; k?: number}> = ({x, y, w = 300, h = 150, label, k = 1}) => (
  <g transform={`translate(${x} ${y + (1 - k) * h * 0.4}) scale(1 ${k})`} stroke="#6a5a6a" strokeWidth={4.600} strokeLinejoin="round">
    <ellipse cy={4} rx={w * 0.6} ry={17} fill="#5a3350" opacity=".2" stroke="none" />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill="url(#lWhite)" />
    <rect x={-w / 2 - 14} y={-h - 22} width={w + 28} height={26} rx={8} fill="#fff" />
    <rect x={w * 0.2} y={-h + 8} width={w * 0.28} height={h - 14} fill="#cfc4d6" opacity=".35" stroke="none" />
    {label && (
      <g>
        <rect x={-w * 0.42} y={-h * 0.72} width={w * 0.84} height={54} rx={8} fill="#fffaf0" strokeWidth={3.600} />
        <g stroke="none">
          <Txt x={0} y={-h * 0.72 + 37} s={w * 0.083} c="#3a2a4a">
            {label}
          </Txt>
        </g>
      </g>
    )}
  </g>
);
export const Dome: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <path d={`M${-w / 2} 0V${-h * 0.6}A${w / 2} ${h * 0.4} 0 0 1 ${w / 2} ${-h * 0.6}V0Z`} fill="#dff5ff" fillOpacity=".3" stroke="#7fa6b8" strokeWidth={5} />
    <path d={`M${-w * 0.4} ${-h * 0.14}V${-h * 0.58}A${w * 0.4} ${h * 0.3} 0 0 1 ${-w * 0.2} ${-h * 0.84}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity=".85" />
    <circle cy={-h - 8} r={13} fill="#fff" stroke="#7fa6b8" strokeWidth={5} />
  </g>
);
/** grandmother, telling a story. 0,0 = the middle of her lap line */
export const Nani: React.FC<{t: number; x: number; y: number; s?: number; talk?: number}> = ({t, x, y, s = 1, talk = 1}) => {
  const o = Math.abs(sn(t, 0.34)) * talk;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#33222a" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-170 0Q-176 -150 -84 -178Q0 -206 84 -178Q176 -150 170 0Z" fill="#8f7ad0" />
      <path d="M-120 0Q-96 -120 -20 -186L44 -190Q-40 -90 -40 0Z" fill="#ffc93e" />
      <path d="M-104 0Q-82 -108 -14 -178" fill="none" stroke="#e0562f" strokeWidth={8} />
      <g transform={`translate(0 -214) rotate(${sn(t, 2.1) * 3})`}>
        <path d="M-24 40H26V8H-24Z" fill="#c07e4e" />
        <circle cx={-64} cy={-112} r={40} fill="#eceaf2" />
        <circle cy={-60} r={92} fill="#eceaf2" />
        <path d="M-70 -66Q-72 20 0 32Q72 20 72 -66Q40 -104 -4 -108Q-46 -100 -70 -66Z" fill={SKIN} />
        <path d="M-74 -56Q-60 -112 6 -116Q62 -110 76 -54Q40 -76 6 -106Q-30 -78 -74 -56Z" fill="#fbfaff" />
        {[-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${d * 30 - 11} -40q11 -13 22 0`} fill="none" strokeWidth={5} />
            <circle cx={d * 30} cy={-42} r={24} fill="#fff" fillOpacity=".25" stroke="#c0452f" strokeWidth={5} />
            <ellipse cx={d * 46} cy={-10} rx={13} ry={8} fill="#f0584a" stroke="none" opacity=".4" />
          </g>
        ))}
        <path d="M-7 -42H7" stroke="#c0452f" strokeWidth={5} />
        <path d="M-4 -22q6 7 10 0" fill="none" strokeWidth={4} />
        <path d={`M-16 -2Q2 ${12 + o * 20} 20 -2Z`} fill="#7c2520" strokeWidth={4.600} />
      </g>
    </g>
  );
};

/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string; r?: number}> = ({id, x, y, p, children, c = '#ffffff', r = 2150}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * r} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * r} fill="none" stroke={c} strokeWidth={14} />}
    </g>
  );
/** a small sound from a small thing: arcs that open and fade */
export const Squeak: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string; n?: number; every?: number}> = ({t, a, x, y, s = 1, c = '#ffffff', n = 3, every = 0.5}) => (
  <g fill="none" strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const q = (t - a - i * every) / 0.55;
      if (q < 0 || q > 1) return null;
      return [-34, 0, 34].map((g) => (
        <g key={i + '_' + g} transform={`translate(${x} ${y}) rotate(${g - 60}) translate(${(20 + q * 46) * s} 0)`} opacity={1 - q}>
          <path d={`M0 0H${22 * s}`} stroke={INKY} strokeWidth={13 * s} />
          <path d={`M0 0H${22 * s}`} stroke={c} strokeWidth={6.5 * s} />
        </g>
      ));
    })}
  </g>
);

/* ------------------------------------------------ props ------------------------------------------------ */
/** a big jar to lose a toy behind: about 190 wide, 230 high */
export const Jar: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <ellipse rx={96} ry={13} fill="#5a3350" opacity=".24" stroke="none" />
    <path d="M-40 0Q-104 -52 -96 -122Q-86 -178 -42 -194L-48 -222H48L42 -194Q86 -178 96 -122Q104 -52 40 0Z" fill="url(#cPot)" />
    <path d="M-56 -226Q0 -240 56 -226Q58 -210 48 -208Q0 -200 -48 -208Q-58 -210 -56 -226Z" fill="#e08a5c" />
    <path d="M-92 -134Q0 -112 92 -134M-96 -112Q0 -90 96 -112" fill="none" strokeWidth={4} opacity=".5" />
    <path d="M-70 -98l14 14l14 -14l14 14l14 -14l14 14l14 -14l14 14l14 -14l14 14l14 -14" fill="none" stroke="#fff0d8" strokeWidth={6} opacity=".8" />
    <path d="M-68 -146Q-60 -172 -36 -182" stroke="#fff" strokeWidth={9} opacity=".5" fill="none" strokeLinecap="round" />
  </g>
);
export const Butterfly: React.FC<{t: number; x: number; y: number; s?: number; c?: string}> = ({t, x, y, s = 1, c = '#8f7ad0'}) => {
  const f = 0.35 + 0.65 * Math.abs(Math.sin(t * 13));
  return (
    <g transform={`translate(${x} ${y}) rotate(${-12 + sn(t, 1.3) * 14}) scale(${s})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(${d * f} 1)`}>
          <path d="M2 -4Q20 -46 46 -34Q58 -8 4 6Z" fill={c} />
          <path d="M2 4Q36 8 34 30Q14 40 2 12Z" fill="#ffc93e" />
        </g>
      ))}
      <rect x={-3.5} y={-16} width={7} height={34} rx={3.5} fill={INKY} stroke="none" />
    </g>
  );
};
/** smoke from a chimney or from hot food */
export const Smoke: React.FC<{t: number; x: number; y: number; s?: number; n?: number; o?: number}> = ({t, x, y, s = 1, n = 5, o = 0.8}) => (
  <g fill="#ffffff">
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.32 + i / n) % 1;
      return <circle key={i} cx={x + (sn(t, 3, i * 0.3) * 14 + q * 34) * s} cy={y - q * 190 * s} r={(12 + q * 34) * s} opacity={o * Math.sin(q * Math.PI) * 0.8} />;
    })}
  </g>
);
/** a wooden crate with sand in it, to put a find on. 0,0 = the middle of its foot; its top is 120 higher */
export const Crate: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 300, h = 120}) => (
  <g transform={`translate(${x} ${y})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <ellipse rx={w * 0.58} ry={16} fill="#5a3350" opacity=".24" stroke="none" />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={5} fill="url(#lWood)" />
    <path d={`M${-w / 2 + 6} ${-h * 0.66}H${w / 2 - 6}M${-w / 2 + 6} ${-h * 0.33}H${w / 2 - 6}`} strokeWidth={4} opacity=".6" />
    <rect x={-w / 2} y={-h} width={26} height={h} fill="#e0ad72" />
    <rect x={w / 2 - 26} y={-h} width={26} height={h} fill="#c78d52" />
    <path d={`M${-w / 2 + 8} ${-h}Q${-w * 0.2} ${-h - 24} 0 ${-h - 16}Q${w * 0.3} ${-h - 26} ${w / 2 - 8} ${-h}Z`} fill="#f6dfae" />
  </g>
);
/** a speech bubble; its tail points at tx, ty */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; tx: number; ty: number; k?: number; c?: string; children?: any}> = ({x, y, w, h, tx, ty, k = 1, c = '#ffffff', children}) => {
  if (k <= 0) return null;
  const a = Math.atan2(ty - y, tx - x),
    bx = Math.cos(a + Math.PI / 2) * 24,
    by = Math.sin(a + Math.PI / 2) * 24,
    d = `M${-w / 2} 0C${-w / 2} ${-h * 0.62} ${w / 2} ${-h * 0.62} ${w / 2} 0C${w / 2} ${h * 0.62} ${-w / 2} ${h * 0.62} ${-w / 2} 0Z`,
    tail = `M${bx} ${by}L${tx - x} ${ty - y}L${-bx} ${-by}Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round">
      <path d={tail} fill={INKY} stroke={INKY} strokeWidth={12} />
      <path d={d} fill={c} stroke={INKY} strokeWidth={6} />
      <path d={tail} fill={c} />
      {children}
    </g>
  );
};
/** a magnifying glass; 0,0 is the middle of the lens, children are seen through it */
export const Lens: React.FC<{id: string; x: number; y: number; r: number; k?: number; a?: number; bg?: string; children?: any}> = ({id, x, y, r, k = 1, a = 48, bg = '#eefaff', children}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`} stroke={INKY} strokeLinejoin="round">
      <g transform={`rotate(${a})`}>
        <rect x={r} y={-17} width={r * 0.95} height={34} rx={15} fill="url(#cRed)" strokeWidth={6} />
        <rect x={r - 4} y={-13} width={26} height={26} fill="url(#lSteel)" strokeWidth={5} />
      </g>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle r={r} fill={bg} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle r={r + 8} fill="none" strokeWidth={26} />
      <circle r={r + 8} fill="none" stroke="#ffc93e" strokeWidth={15} />
      <path d={`M${-r * 0.74} ${-r * 0.3}A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.2} ${-r * 0.77}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity=".9" />
    </g>
  );
/** the big book: open = 0 shut, 1 open. 0,0 = the middle of its foot; it stands towards us */
export const Book: React.FC<{t: number; x: number; y: number; s?: number; open: number; title?: string}> = ({t, x, y, s = 1, open, title = 'HISTORY'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <ellipse rx={mix(210, 370, open)} ry={18} fill="#5a3350" opacity=".25" stroke="none" />
    {open > 0.02 && (
      <g>
        <path d={`M0 -14L${-350 * open} -34V-436L0 -410Z`} fill="#c94f3c" />
        <path d={`M0 -14L${350 * open} -34V-436L0 -410Z`} fill="#c94f3c" />
        <path d={`M0 -26Q${-160 * open} -66 ${-326 * open} -44V-420Q${-160 * open} -440 0 -396Z`} fill="url(#lPaper)" />
        <path d={`M0 -26Q${160 * open} -66 ${326 * open} -44V-420Q${160 * open} -440 0 -396Z`} fill="url(#lPaper)" />
        <g stroke="#c9a77a" strokeWidth={7} strokeLinecap="round" fill="none" opacity={cl(open * 3 - 2)}>
          <path d="M-280 -130L-190 -146M-280 -96L-150 -122M60 -386L250 -398M60 -350L210 -364M60 -314L262 -326M60 -278L180 -290" />
          <path d="M-280 -190V-372L-60 -352V-170Z" fill="#ffe3a8" />
          <path d="M-266 -210L-210 -300L-170 -250L-130 -310L-74 -200" fill="#a9cf8a" />
          <circle cx={-110} cy={-318} r={16} fill="#ff9a6a" />
        </g>
        {[0].map((i) => {
          const q = (t * 1.1 + i / 3) % 1,
            c = Math.cos(q * Math.PI);
          return <path key={i} d={`M0 -26Q${150 * c * open} ${-66 - 50 * Math.sin(q * Math.PI)} ${318 * c * open} ${-44 - 70 * Math.sin(q * Math.PI)}V${-420 - 70 * Math.sin(q * Math.PI)}Q${150 * c * open} ${-440 - 50 * Math.sin(q * Math.PI)} 0 -396Z`} fill="#fffaf0" strokeWidth={4} opacity={open > 0.8 ? 1 : 0} />;
        })}
      </g>
    )}
    {open < 0.98 && (
      <g transform={`translate(${-170 * open} 0) scale(${1 - open} 1)`}>
        <rect x={-176} y={-430} width={352} height={424} rx={14} fill="url(#cRed)" />
        <rect x={-176} y={-430} width={46} height={424} rx={12} fill="#b0352a" />
        <rect x={-106} y={-404} width={258} height={372} rx={10} fill="none" stroke="#ffd98a" strokeWidth={6} />
        <g stroke="none">
          <Txt x={24} y={-216} s={50} c="#ffe9b0">
            {title}
          </Txt>
        </g>
        <path d="M-20 -150H68M-6 -300l30 -26l30 26l-30 26Z" stroke="#ffd98a" strokeWidth={7} fill="none" />
      </g>
    )}
  </g>
);
/** a child's hand reaching in from the left; 0,0 = the finger tips. grab = 0 open, 1 closing */
export const Reach: React.FC<{x: number; y: number; s?: number; a?: number; grab?: number}> = ({x, y, s = 1, a = 0, grab = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-900 40L-250 8" stroke={INKY} strokeWidth={118} />
    <path d="M-900 40L-250 8" stroke="#c98352" strokeWidth={106} />
    <path d="M-900 44L-420 20" stroke={INKY} strokeWidth={170} strokeLinecap="butt" />
    <path d="M-900 44L-426 20" stroke="#ffc93e" strokeWidth={158} strokeLinecap="butt" />
    <path d="M-448 -58L-444 100" stroke="#e59a18" strokeWidth={16} />
    {[
      [-52, -8 + grab * 26],
      [-24, 0 + grab * 14],
      [6, -4 - grab * 2],
      [34, -26 - grab * 14],
    ].map(([yy, ang], i) => (
      <g key={i} transform={`translate(-150 ${yy}) rotate(${ang})`}>
        <path d={`M0 0H${[118, 142, 136, 108][i]}`} stroke={INKY} strokeWidth={44} />
        <path d={`M0 0H${[118, 142, 136, 108][i]}`} stroke="#d28f5c" strokeWidth={33} />
      </g>
    ))}
    <ellipse cx={-184} cy={-4} rx={82} ry={66} fill="#d28f5c" stroke={INKY} strokeWidth={6} />
    <ellipse cx={-196} cy={-4} rx={86} ry={58} fill="#d28f5c" />
    <path d={`M-200 40Q-150 ${88 - grab * 20} ${-92} ${74 - grab * 24}`} stroke={INKY} strokeWidth={46} fill="none" />
    <path d={`M-200 40Q-150 ${88 - grab * 20} ${-92} ${74 - grab * 24}`} stroke="#d28f5c" strokeWidth={35} fill="none" />
  </g>
);
