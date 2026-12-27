// The cast, props and sets of this film. People and places are painted (pictures.json); light, glass, the eye and the taxi are drawn here so they can act.
import React from 'react';
import {Glow, Pic, Place, Shimmer, Spark, Txt, back, blink, cl, fontFamily, makePeople, mix, mixc, pr, rnd, sc, sn, type Mood, type P, type Person, type View} from '@kit';

export const NAVY = '#17304c'; // outline of everything drawn in code
const BROWN = '#5a2e18'; // outline of the painted people
const tara = {skin: '#e2a273', brow: '#1a1a26'},
  nani = {skin: '#d69b6f', brow: '#8d8f98'};
const PEOPLE = {
  taraaim: {face: [318, 152, 31], ...tara, size: 1.12},
  tarahuff: {face: [378, 160, 37], ...tara, size: 1.18},
  naniwait: {face: [478, 126, 30], ...nani, size: 1.08},
  nanisip: {face: [256, 128, 30], ...nani, size: 1.08},
  nanipose: {face: [295, 138, 36], ...nani, size: 1.14},
  nanifix: {face: [208, 132, 30], ...nani, size: 1.08},
  nanyoung: {face: [297, 172, 34], skin: '#f6c59f', brow: '#2a2126', size: 1.12},
} satisfies Record<string, Person>;
type Pose = keyof typeof PEOPLE;
const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'nanipose');
/** where the feet are, across each picture */
const FEET: Record<Pose, number> = {taraaim: 240, tarahuff: 378, naniwait: 492, nanisip: 255, nanipose: 245, nanifix: 198, nanyoung: 300};
const EARS: Partial<Record<Pose, P[]>> = {naniwait: [[558, 178]], nanisip: [[325, 184]], nanipose: [[227, 186], [365, 186]], nanifix: [[124, 178]]};
const isTara = (id: Pose) => id.startsWith('tara');
const size = (id: Pose, gh: number) => (isTara(id) ? gh * 0.86 : gh); // Tara is a head shorter than Nani
const RULER = () => 1306;
const shift = (id: Pose, gh: number, flip?: boolean) => ((flip ? -1 : 1) * (0.5 / sc(id, 1) - FEET[id]) * size(id, gh)) / RULER();
/** a pixel of the picture, on the stage */
export const spot = (id: Pose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => at(id, x + shift(id, gh, flip), y, size(id, gh), px, py, flip);
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const hop = (t: number, a: number, h = 40, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI) * h);

/* ---- earrings: they change with the light ---- */
export type Ear = 'pearl' | 'gold' | 'orange' | 'red';
export const Earring: React.FC<{t: number; kind: Ear; x: number; y: number; s?: number; swing?: number}> = ({t, kind, x, y, s = 1, swing = 1}) => {
  const c = {pearl: ['#ffffff', '#cfd6e6'], gold: ['#ffe27a', '#d8920f'], orange: ['#ffb45a', '#e8630c'], red: ['#ff6a5c', '#b4122e']}[kind];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 1.3) * 9 * swing})`} stroke={BROWN} strokeWidth={2} strokeLinejoin="round">
      {kind === 'gold' && (
        <g>
          <path d="M-3 6V16H3V6Z" fill={c[1]} />
          <path d="M-15 40Q-17 16 0 14Q17 16 15 40Z" fill={c[0]} />
          <path d="M-15 40H15V45H-15Z" fill={c[1]} />
          {[-10, 0, 10].map((d) => (
            <circle key={d} cx={d} cy={49} r={4} fill="#fff6d8" strokeWidth={1.4} />
          ))}
        </g>
      )}
      {kind === 'orange' && (
        <g>
          <circle cy={15} r={6} fill="#ffe27a" />
          <path d="M0 20Q15 38 0 54Q-15 38 0 20Z" fill={c[0]} />
          <path d="M0 26Q7 38 0 48Z" fill={c[1]} stroke="none" />
        </g>
      )}
      {kind === 'red' && (
        <g>
          <path d="M-18 24Q0 8 18 24Q0 32 -18 24Z" fill="#ffe27a" />
          {[-13, 0, 13].map((d) => (
            <path key={d} d={`M${d} 25Q${d + 8} ${d ? 38 : 46} ${d} ${d ? 48 : 60}Q${d - 8} ${d ? 38 : 46} ${d} 25Z`} fill={c[0]} />
          ))}
          <path d="M1 34Q5 46 1 54Z" fill={c[1]} stroke="none" />
        </g>
      )}
      <circle r={kind === 'pearl' ? 9.5 : 8} fill={c[0]} />
      <circle cx={-3} cy={-3} r={2.6} fill="#fff" stroke="none" />
    </g>
  );
};
/* ---- the teacup, in picture pixels of nanisip or on its own ---- */
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; a?: number; steam?: number; shrug?: number}> = ({t, x, y, s = 1, a = 0, steam = 1, shrug = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {steam > 0 &&
      [-1, 0, 1].map((d) => (
        <path
          key={d}
          d={`M${d * 15} -46q${10 + sn(t, 1.9, d * 0.2) * 5 + shrug * d * 24} -16 0 -32t${shrug * d * 34} -${32 - shrug * 26}`}
          stroke="#fff"
          strokeWidth={6}
          strokeLinecap="round"
          fill="none"
          opacity={steam * (0.55 + 0.25 * sn(t, 2.3, d * 0.3))}
        />
      ))}
    <g transform={`rotate(${a})`} stroke={NAVY} strokeWidth={3.4} strokeLinejoin="round">
      <path d="M-38 -26Q-66 -30 -64 -8Q-60 10 -30 6" fill="none" strokeWidth={11} />
      <path d="M-38 -26Q-66 -30 -64 -8Q-60 10 -30 6" fill="none" stroke="#fff" strokeWidth={5} />
      <path d="M-42 -36Q-40 22 -14 28H14Q40 22 42 -36Z" fill="url(#pChina)" />
      <path d="M-40 -14Q0 -2 40 -14L38 -4Q0 8 -38 -4Z" fill="#ef6a5f" stroke="none" />
      <ellipse cy={-36} rx={42} ry={9} fill="#fff" />
      <ellipse cy={-35} rx={35} ry={6} fill="#b8682c" strokeWidth={2} />
      <path d="M-28 -24Q-26 4 -16 14" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity=".9" />
    </g>
  </g>
);

const kindSize = {pearl: 1, gold: 1.15, orange: 1.2, red: 1};
/** Tara and Nani. x, y = the point between the feet. ear = which earrings; sip lifts the cup; long = evening shadow */
export const Act: React.FC<{
  t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; shut?: number; flip?: boolean; o?: number; seed?: number;
  ear?: Ear; sip?: number; long?: number; shade?: boolean; shrug?: number; cup?: boolean;
}> = ({t, id, x, y, gh, a = 0, flip, o = 1, ear = 'pearl', sip = 0, long = 0, shade = true, shrug = 0, cup = true, ...rest}) => {
  if (o <= 0) return null;
  const g = size(id, gh),
    k = g / RULER(),
    X = x + shift(id, gh, flip),
    W = 1 / sc(id, 1),
    H = {taraaim: 1235, tarahuff: 1257, naniwait: 1306, nanisip: 1304, nanipose: 1306, nanifix: 1301, nanyoung: 1340}[id];
  return (
    <g opacity={cl(o)}>
      {shade && <ellipse cx={x} cy={y - gh * 0.008} rx={gh * 0.21} ry={gh * 0.024} fill="#2a2a5a" opacity={0.28} />}
      {long > 0 && <path d={`M${x - gh * 0.13} ${y - 4}Q${x - gh * 0.24} ${y + gh * 0.34 * long} ${x - gh * 0.1} ${y + gh * 0.5 * long}H${x + gh * 0.1}Q${x + gh * 0.24} ${y + gh * 0.34 * long} ${x + gh * 0.13} ${y - 4}Z`} fill="#6a2a6a" opacity={0.2} />}
      <Kid t={t} id={id} x={X} y={y} gh={g} a={a} flip={flip} {...rest} />
      <g transform={`translate(${X} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8, rest.seed ?? 0.5) * 0.003)}) translate(${-W / 2} ${-H})`}>
        {ear !== 'pearl' && (EARS[id] || []).map(([ex, ey], i) => <Earring key={i} t={t + i * 0.1} kind={ear} x={ex} y={ey} s={kindSize[ear]} />)}
        {id === 'nanisip' && cup && <Cup t={t} x={mix(166, 180, sip)} y={mix(206, 188, sip)} s={1.02} a={sip * 24} shrug={shrug} />}
      </g>
    </g>
  );
};
/** Tara at full speed: a side view, so she gets one eye of her own */
export const Runner: React.FC<{t: number; x: number; y: number; gh: number; flip?: boolean}> = ({t, x, y, gh, flip}) => {
  const k = (gh * 0.86) / RULER(),
    st = Math.abs(sn(t, 0.56));
  return (
    <g>
      <ellipse cx={x} cy={y} rx={gh * (0.26 - st * 0.08)} ry={gh * 0.024} fill="#2a2a5a" opacity={0.3 - st * 0.12} />
      <g transform={`translate(${x} ${y - st * gh * 0.09}) rotate(${sn(t, 0.56, 0.2) * 3}) scale(${flip ? -k : k} ${k}) translate(-484 -1164)`}>
        <Pic id="tararun" x={0} y={0} w={968} />
        <ellipse cx={704} cy={132} rx={14} ry={19} fill="#fff" />
        <ellipse cx={709} cy={133} rx={8} ry={12} fill="#17124a" />
        <circle cx={712} cy={128} r={3} fill="#fff" />
        <path d="M684 100Q704 86 724 98" stroke="#1a1a26" strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d="M704 182Q722 196 737 180Q734 206 716 204Q706 200 704 182Z" fill="#7c2433" />
      </g>
    </g>
  );
};

/** colours that shade the round things; one <Paint/> in every scene */
export const HUES = [
  ['violet', '#a24ff2', '#e2bcff', '#6420b8'],
  ['indigo', '#5257e0', '#b4baff', '#27288f'],
  ['blue', '#2b9dff', '#b0e2ff', '#0f5fc6'],
  ['green', '#37c765', '#bdf8bf', '#128a45'],
  ['yellow', '#ffd62e', '#fff8bf', '#e39c00'],
  ['orange', '#ff9332', '#ffdaa6', '#d95c00'],
  ['red', '#f23f3d', '#ffb0a2', '#ab1030'],
] as const;
const Stop: React.FC<{s: [number, string, number?][]}> = ({s}) => (
  <>
    {s.map(([o, c, a], i) => (
      <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />
    ))}
  </>
);
const V = {x1: 0, x2: 0, y1: 0, y2: 1};
export const Paint: React.FC = () => (
  <defs>
    {HUES.map(([k, c, hi, lo]) => (
      <radialGradient key={k} id={'h' + k} cx=".36" cy=".24" r=".9">
        <Stop s={[[0, hi], [0.42, c], [1, lo]]} />
      </radialGradient>
    ))}
    <linearGradient id="pChina" x1="0" x2="1" y1="0" y2="0"><Stop s={[[0, '#ffffff'], [0.6, '#f3f1f6'], [1, '#c3c8dc']]} /></linearGradient>
    <linearGradient id="pTaxi" {...V}><Stop s={[[0, '#ffffff'], [0.5, '#f7f6ff'], [1, '#c5cdea']]} /></linearGradient>
    <linearGradient id="pGold" {...V}><Stop s={[[0, '#fff0b0'], [0.5, '#f0b93a'], [1, '#a8680e']]} /></linearGradient>
    <linearGradient id="pChrome" {...V}><Stop s={[[0, '#ffffff'], [0.45, '#c6d2dd'], [0.58, '#8fa0b2'], [1, '#e4ebf2']]} /></linearGradient>
    <linearGradient id="pTan" {...V}><Stop s={[[0, '#d98f55'], [0.5, '#b5672f'], [1, '#7c3f18']]} /></linearGradient>
    <linearGradient id="pWood" {...V}><Stop s={[[0, '#c98a52'], [0.5, '#a0622f'], [1, '#6e3d18']]} /></linearGradient>
    <linearGradient id="pGlassPane" x1="0" x2="1" y1="0" y2="1"><Stop s={[[0, '#eafcff', 0.9], [0.45, '#bfe9ff', 0.55], [1, '#8fd0f5', 0.75]]} /></linearGradient>
    <linearGradient id="pCabin" {...V}><Stop s={[[0, '#ffe9cf'], [1, '#f29a7c']]} /></linearGradient>
    <radialGradient id="pPearl" cx=".34" cy=".28" r=".85"><Stop s={[[0, '#ffffff'], [0.45, '#f6eef6'], [0.8, '#cfc4de'], [1, '#9e96bd']]} /></radialGradient>
    <radialGradient id="pLens" cx=".35" cy=".3" r=".9"><Stop s={[[0, '#ffffff', 0.95], [0.4, '#c8f0ff', 0.85], [1, '#5fb4e6', 0.85]]} /></radialGradient>
    <radialGradient id="pGlassDark" cx=".34" cy=".3" r=".85"><Stop s={[[0, '#d9e6ff'], [0.3, '#7a7fd0'], [0.7, '#3b2f7d'], [1, '#1d1b45']]} /></radialGradient>
    <radialGradient id="pMuscle" cx=".4" cy=".25" r=".9"><Stop s={[[0, '#ffb5a4'], [0.5, '#ec6a62'], [1, '#a92f42']]} /></radialGradient>
    <radialGradient id="pBrain" cx=".38" cy=".26" r=".9"><Stop s={[[0, '#ffe0e4'], [0.5, '#ff9fb2'], [1, '#d65a80']]} /></radialGradient>
    <radialGradient id="pBall" cx=".45" cy=".4" r=".62"><Stop s={[[0, '#fffaf2'], [0.75, '#ffeadb'], [1, '#ffd0bd']]} /></radialGradient>
    {[['Noon', '#fffef2', '#fff0a0', '#ffd84a'], ['Gold', '#fffbd8', '#ffdf5c', '#ffb01f'], ['Orange', '#fff0b8', '#ffb03a', '#ff7a1c'], ['Red', '#ffe39a', '#ff6a3a', '#f02c36']].map(([k, a, b, c]) => (
      <radialGradient key={k} id={'s' + k} cx=".46" cy=".42" r=".66"><Stop s={[[0, a], [0.55, b], [1, c]]} /></radialGradient>
    ))}
    <filter id="fGrey" x="0" y="0" width="1" height="1">
      <feColorMatrix type="matrix" values=".36 .62 .16 0 .02  .36 .62 .16 0 .015  .36 .62 .16 0 0  0 0 0 1 0" />
    </filter>
    <filter id="fGold" x="-.1" y="-.1" width="1.2" height="1.2"><feColorMatrix type="matrix" values="1.05 .03 0 0 .02  0 .97 0 0 .005  0 0 .8 0 0  0 0 0 1 0" /></filter>
    <filter id="fOrange" x="-.1" y="-.1" width="1.2" height="1.2"><feColorMatrix type="matrix" values="1.06 .04 0 0 .03  0 .89 .02 0 0  .03 0 .78 0 .01  0 0 0 1 0" /></filter>
    <filter id="fRed" x="-.1" y="-.1" width="1.2" height="1.2"><feColorMatrix type="matrix" values="1.08 .05 0 0 .04  .02 .8 .02 0 0  .05 0 .78 0 .02  0 0 0 1 0" /></filter>
    <filter id="fVivid" x="0" y="0" width="1" height="1"><feColorMatrix type="matrix" values="1.35 -.3 -.05 0 0  -.16 1.22 -.05 0 0  -.16 -.3 1.46 0 .02  0 0 0 1 0" /></filter>
    {/* the painted sky of the terrace, found by its colour: everything in the way of it stays */}
    <filter id="fSky" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .08  0 0 0 0 .115  0 0 0 0 .29  -16 0 16 0 .5" /></filter>
    <filter id="fSoft" x="-.3" y="-.2" width="1.6" height="1.4"><feGaussianBlur stdDeviation="17" /></filter>
    <filter id="fSoft2" x="-.3" y="-.2" width="1.6" height="1.4"><feGaussianBlur stdDeviation="7" /></filter>
  </defs>
);

/* ---- the seven colours ---- */
export type Feel = 'joy' | 'calm' | 'wow' | 'worry' | 'dizzy' | 'cool' | 'nap';
const HSIZE = [0.8, 0.86, 0.92, 0.97, 1.02, 1.08, 1.16]; // longer waves are taller people
const HFace: React.FC<{t: number; feel: Feel; look: number; ly: number; seed: number}> = ({t, feel, look, ly, seed}) => {
  const shut = feel === 'joy' || feel === 'nap' ? 1 : blink(t, seed * 0.7),
    e = feel === 'wow' ? 1.25 : 1;
  return (
    <g stroke={NAVY} strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((d) =>
        feel === 'dizzy' ? (
          <path key={d} d={`M${d * 12} -50m-1 0a2 2 0 1 1 3 2a5 5 0 1 1 -6 -6a8 8 0 1 1 9 10`} fill="none" strokeWidth={2.4} transform={`rotate(${(t * 300 * d) % 360} ${d * 12} -50)`} />
        ) : shut > 0.6 ? (
          <path key={d} d={`M${d * 12 - 7} -50q7 ${feel === 'joy' ? -9 : 6} 14 0`} fill="none" strokeWidth={3.2} />
        ) : (
          <g key={d}>
            <ellipse cx={d * 12} cy={-50} rx={8.6 * e} ry={10.6 * e} fill="#fff" strokeWidth={1.8} />
            <ellipse cx={d * 12 + look * 3.2} cy={-49 + ly * 4} rx={4.6} ry={5.8} fill={NAVY} stroke="none" />
            <circle cx={d * 12 + look * 3.2 + 1.8} cy={-51.5 + ly * 4} r={1.7} fill="#fff" stroke="none" />
            {feel === 'cool' && <path d={`M${d * 12 - 9} -52A9 11 0 0 1 ${d * 12 + 9} -52Z`} fill="#c42a38" strokeWidth={1.8} />}
          </g>
        ),
      )}
      {feel === 'worry' && [-1, 1].map((d) => <path key={d} d={`M${d * 17} -63L${d * 7} -67`} strokeWidth={3} />)}
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 20} cy={-38} rx={5} ry={3.4} fill="#fff" opacity=".4" stroke="none" />
      ))}
      {feel === 'wow' ? (
        <ellipse cy={-31} rx={5} ry={6.6} fill="#7a1d33" strokeWidth={1.6} />
      ) : feel === 'joy' ? (
        <path d="M-10 -37Q0 -34 10 -37Q8 -22 0 -22Q-8 -22 -10 -37Z" fill="#7a1d33" strokeWidth={1.8} />
      ) : (
        <path d={feel === 'worry' || feel === 'dizzy' ? 'M-9 -30q4.5 -6 9 0t9 0' : feel === 'nap' ? 'M-4 -33h8' : 'M-9 -36Q0 -26 9 -36'} fill="none" strokeWidth={2.8} />
      )}
    </g>
  );
};
const Hair: React.FC<{t: number; i: number; hat: number}> = ({t, i, hat}) => (
  <g stroke={NAVY} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round">
    {i === 0 && <path d={`M0 -80Q-4 -98 8 -102Q20 -102 17 -92Q12 -86 8 -93`} fill="none" stroke="#6420b8" strokeWidth={5} transform={`rotate(${sn(t, 1.1) * 8} 0 -80)`} />}
    {i === 1 && (
      <g>
        <path d="M-31 -54A31 33 0 0 1 31 -54" fill="none" strokeWidth={8} />
        <path d="M-31 -54A31 33 0 0 1 31 -54" fill="none" stroke="#ffd84a" strokeWidth={4} />
        <rect x={-39} y={-62} width={13} height={24} rx={6} fill="#ffd84a" />
        <rect x={26} y={-62} width={13} height={24} rx={6} fill="#ffd84a" />
      </g>
    )}
    {i === 2 && <path d={`M-24 -72Q-26 -96 -6 -92Q-4 -112 16 -102Q34 -98 26 -${80 + sn(t, 0.9) * 4}Q18 -92 12 -78Q0 -88 -8 -76Q-16 -82 -24 -72Z`} fill="#eaf8ff" />}
    {i === 3 && (
      <g transform={`rotate(${sn(t, 1.7) * 6} 0 -80)`}>
        <path d="M0 -80V-92" strokeWidth={4} />
        <path d="M0 -90Q-24 -88 -25 -106Q-5 -110 0 -90Z" fill="#8df09a" />
        <path d="M0 -90Q22 -92 27 -108Q8 -114 0 -90Z" fill="#37c765" />
      </g>
    )}
    {i === 4 && [-2, -1, 0, 1, 2].map((d) => <path key={d} d={`M-6 -78L0 ${-98 - (d % 2 ? 0 : 7)}L6 -78Z`} fill="#fff3a0" transform={`rotate(${d * 21} 0 -46)`} />)}
    {i === 5 && (
      <g>
        <path d="M0 -80Q2 -90 -3 -95" strokeWidth={5} fill="none" />
        <path d="M0 -86Q18 -104 33 -94Q22 -78 0 -86Z" fill="#54c25c" />
      </g>
    )}
    {i === 6 && (
      <g transform={`translate(${hat * 20} ${-hat * 34}) rotate(${hat * 20 - 4} 0 -78)`}>
        <path d="M-23 -76Q-25 -108 0 -108Q25 -108 23 -76Z" fill="#7d1430" />
        <path d="M-23.500 -84Q0 -77 23.500 -84V-76Q0 -70 -23.500 -76Z" fill="#ffd84a" />
        <path d="M-35 -76Q0 -62 35 -76Q38 -84 30 -82Q0 -70 -30 -82Q-38 -84 -35 -76Z" fill="#7d1430" />
        <path d="M-15 -98Q-10 -104 -2 -104" stroke="#e27a8a" strokeWidth={3.4} fill="none" />
      </g>
    )}
  </g>
);
/** one colour on its feet (or, with bust, only head and shoulders for the taxi). i = 0 violet ... 6 red */
export const Hue: React.FC<{t: number; i: number; x: number; y: number; s?: number; feel?: Feel; look?: number; ly?: number; go?: number; pace?: number; arms?: number; hat?: number; a?: number; o?: number; bust?: boolean; pockets?: boolean; flip?: boolean; sq?: number}> = ({
  t, i, x, y, s = 1, feel = 'calm', look = 0, ly = 0, go = 0, pace = 2.2, arms = 0, hat = 0, a = 0, o = 1, bust, pockets, flip, sq = 1,
}) => {
  if (o <= 0 || s <= 0) return null;
  const S = s * HSIZE[i],
    ph = (t * pace + rnd(i * 3.3)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 5 * go + Math.abs(sn(t, 1.9, rnd(i))) * 1.5 * (1 - go);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -S : S) * sq} ${S / Math.sqrt(sq)})`} opacity={o}>
      {!bust && !a && <ellipse cy={1} rx={27} ry={5} fill="#1d2b55" opacity={0.25} />}
      {!bust &&
        [-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            fx = d * 10 + Math.sin(q) * 12 * go,
            fy = -Math.max(0, Math.cos(q)) * 9 * go;
          return (
            <g key={d} stroke={NAVY} strokeLinejoin="round">
              <path d={`M${d * 10} ${-20 - bob}Q${(d * 10 + fx) / 2 + 3 * go} ${-10 + fy / 2} ${fx} ${fy - 4}`} strokeWidth={6} fill="none" strokeLinecap="round" />
              <path d={`M${fx - 6} ${fy}Q${fx - 7} ${fy - 9} ${fx + 2} ${fy - 9}Q${fx + 13} ${fy - 8} ${fx + 13} ${fy}Z`} fill={i === 2 ? '#ff6a5c' : i === 6 ? '#7d1430' : '#fff'} strokeWidth={2} />
            </g>
          );
        })}
      <g transform={`translate(0 ${-16 - bob})`}>
        <path d="M-29 -12Q-34 -80 0 -82Q34 -80 29 -12Q26 2 0 2Q-26 2 -29 -12Z" fill={`url(#h${HUES[i][0]})`} stroke={NAVY} strokeWidth={3.2} />
        <path d="M-20 -58Q-18 -72 -6 -75" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity=".75" />
        <HFace t={t} feel={feel} look={look} ly={ly} seed={i + 1} />
        <Hair t={t} i={i} hat={hat} />
        {!bust &&
          [-1, 1].map((d) => {
            const up = Math.max(arms, feel === 'joy' ? 0.9 : 0, d > 0 ? hat * 1.25 : 0),
              hx = pockets && !(d > 0 && hat > 0) ? d * 25 : d * mix(38, 42, up) + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 8 * go,
              hy = pockets && !(d > 0 && hat > 0) ? -10 : mix(-12, -76, up) + (up ? sn(t, 0.5, d * 0.2) * 4 : 0);
            return (
              <g key={d} stroke={NAVY}>
                <path d={`M${d * 27} -30Q${d * 42} ${(-30 + hy) / 2} ${hx} ${hy}`} strokeWidth={5} fill="none" strokeLinecap="round" />
                <circle cx={hx} cy={hy} r={6.4} fill="#fff" strokeWidth={2.2} />
              </g>
            );
          })}
      </g>
    </g>
  );
};

/* ---- the taxi of light. It is white because all seven are inside ---- */
export const SEAT = [2, 1, 3, 0, 4, 5, 6]; // from the back seat to the front: blue sits by the door, violet is stuck in the middle
export const seatX = (i: number) => -186 + SEAT.indexOf(i) * 61;
/** x, y = the road under the middle; in = how much of each colour is aboard (1 seated, 0 gone); lounge = red lies across every seat */
export const Taxi: React.FC<{t: number; id: string; x: number; y: number; s?: number; inside?: (i: number) => number; feel?: (i: number) => Feel; roll?: number; door?: number; go?: number; lounge?: number; glow?: string; a?: number; look?: number; flip?: boolean}> = ({
  t, id, x, y, s = 1, inside = () => 1, feel = () => 'calm', roll = 0, door = 0, go = 0, lounge = 0, glow = '#ffffff', a = 0, look = 0.6, flip,
}) => {
  const bounce = sn(t, 0.36) * 4 * go + sn(t, 0.9) * 1.4,
    WIN = 'M-224 -188Q-198 -286 -124 -290H114Q172 -286 212 -188Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
      <Glow x={0} y={-160} r={620} c={glow} o={0.75} />
      <ellipse cy={2} rx={400} ry={20} fill="#22305e" opacity=".26" />
      <g transform={`translate(0 ${bounce}) rotate(${sn(t, 0.72) * 0.6 * go})`} stroke={NAVY} strokeWidth={7}>
        {/* roof sign */}
        <path d="M-64 -312L-56 -352Q-54 -360 -44 -360H36Q46 -360 48 -352L56 -312Z" fill="url(#pGold)" />
        <text x={-4} y={-322} textAnchor="middle" fontWeight={800} fontSize={30} fontFamily={fontFamily} fill={NAVY} stroke="none">TAXI</text>
        {/* body */}
        <path d="M-376 -84Q-398 -152 -344 -178L-252 -190Q-216 -304 -130 -310H120Q194 -304 240 -196L332 -182Q398 -168 398 -96Q398 -60 362 -58H-352Q-374 -60 -376 -84Z" fill="url(#pTaxi)" />
        <path d="M-346 -160Q-372 -146 -366 -108" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />
        {/* cabin */}
        <clipPath id={'tw' + id}><path d={WIN} /></clipPath>
        <path d={WIN} fill="url(#pCabin)" />
        <g clipPath={`url(#tw${id})`}>
          {[-150, -28, 94].map((q) => (
            <rect key={q} x={q - 58} y={-232} width={112} height={90} rx={22} fill="#e5705f" stroke="#a83a3e" strokeWidth={4} />
          ))}
          {lounge > 0 ? (
            <g transform={`translate(${mix(150, 0, lounge)} 0)`}>
              <path d={`M${mix(110, -206, lounge)} -178Q${mix(110, -214, lounge)} -224 ${mix(120, -160, lounge)} -224L120 -232L150 -178Z`} fill="url(#hred)" strokeWidth={5} />
              <path d={`M${mix(90, -196, lounge)} -204l-4 -34q20 -10 30 6l2 26z`} fill="#7d1430" strokeWidth={4} />
              <Hue t={t} i={6} x={138} y={-146} s={1.02} feel="cool" bust look={-0.4} a={8} />
            </g>
          ) : (
            SEAT.map((i) => {
              const k = inside(i);
              return k <= 0.02 ? null : (
                <Hue key={i} t={t} i={i} x={seatX(i) - (i === 0 ? sn(t, 1.4) * 3 : 0)} y={-154 + (1 - k) * 90 - Math.abs(sn(t, 0.36, i * 0.14)) * 4 * go} s={0.93} feel={feel(i)} bust look={look} sq={i === 0 ? 0.8 : 1} />
              );
            })
          )}
          <path d="M-196 -190L-150 -290H-112L-158 -190ZM70 -190L116 -290H134L88 -190Z" fill="#fff" opacity=".28" stroke="none" />
        </g>
        <path d={WIN} fill="none" strokeWidth={6} />
        <path d="M-12 -290V-188" strokeWidth={13} />
        <path d="M-12 -290V-188" stroke="#fff" strokeWidth={5} />
        {/* chrome, checks and doors */}
        <path d="M-372 -128H396" stroke="url(#pGold)" strokeWidth={9} />
        <g stroke="none">
          {[...Array(44)].map((_, i) => (
            <rect key={i} x={-318 + i * 14} y={i % 2 ? -164 : -150} width={14} height={14} fill={NAVY} />
          ))}
        </g>
        <path d={`M-196 -188V-92Q-196 -72 -176 -72H-12V-188M-12 -72H164Q190 -74 196 -110V-188`} fill="none" strokeWidth={4} />
        <rect x={-54} y={-122} width={34} height={11} rx={5} fill="url(#pChrome)" strokeWidth={3} />
        <rect x={136} y={-122} width={34} height={11} rx={5} fill="url(#pChrome)" strokeWidth={3} />
        {door > 0.02 && (
          <g>
            <path d="M-196 -188V-92Q-196 -72 -176 -72H-12V-188Z" fill="url(#pCabin)" strokeWidth={5} />
            <rect x={-182} y={-150} width={150} height={74} rx={16} fill="#e5705f" stroke="#a83a3e" strokeWidth={4} />
            <g transform={`translate(-12 0) skewY(${door * 16}) scale(${mix(1, -0.34, door)} 1)`}>
              <path d="M-184 -188V-92Q-184 -72 -164 -72H0V-188Z" fill="url(#pTaxi)" strokeWidth={5} />
              <path d="M-184 -190L-160 -262Q-150 -286 -118 -288H0V-190Z" fill="url(#pGlassPane)" strokeWidth={5} />
              <path d="M-184 -128H0" stroke="url(#pGold)" strokeWidth={9} />
            </g>
          </g>
        )}
        {/* lamps, bumpers, the little Sun on the bonnet */}
        <path d="M352 -164Q394 -158 394 -128Q376 -122 352 -130Z" fill="#fff3b0" strokeWidth={5} />
        <path d="M-370 -152Q-352 -152 -352 -120L-376 -118Z" fill="#f2584a" strokeWidth={5} />
        <rect x={-404} y={-84} width={70} height={22} rx={11} fill="url(#pChrome)" strokeWidth={5} />
        <rect x={340} y={-84} width={74} height={22} rx={11} fill="url(#pChrome)" strokeWidth={5} />
        <g transform="translate(318 -204)" strokeWidth={3}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((g) => <path key={g} d="M-4 -12L0 -23L4 -12Z" fill="#ffd84a" transform={`rotate(${g})`} />)}
          <circle r={12} fill="#ffe27a" />
        </g>
      </g>
      {[-236, 244].map((w) => (
        <g key={w} transform={`translate(${w} -58)`} stroke={NAVY}>
          <path d="M-78 6A78 78 0 0 1 78 6" fill="none" strokeWidth={7} />
          <circle r={58} fill="#3a4468" strokeWidth={7} />
          <circle r={41} fill="#fff" strokeWidth={4} />
          <g transform={`rotate(${(roll / 58 / Math.PI) * 180})`}>
            <circle r={29} fill="url(#pChrome)" strokeWidth={4} />
            {[0, 60, 120].map((g) => <path key={g} d="M0 -25V25" strokeWidth={4} transform={`rotate(${g})`} />)}
          </g>
          <circle r={9} fill="url(#pGold)" strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

/* ---- the Sun ---- */
export type SunHue = 'Noon' | 'Gold' | 'Orange' | 'Red';
const SUNGLOW = {Noon: '#fff3a0', Gold: '#ffd84a', Orange: '#ff9a3a', Red: '#ff5a3c'};
/** hz = height of the horizon: the Sun is cut off there */
export const Sun: React.FC<{t: number; id: string; x: number; y: number; r: number; hue?: SunHue; hz?: number; flat?: number; o?: number; glow?: number; mood?: Feel | null; look?: number; ly?: number; ghost?: boolean}> = ({t, id, x, y, r, hue = 'Noon', hz, flat = 1, o = 1, glow = 1, mood = null, look = 0, ly = 0, ghost}) => (
  <g opacity={o}>
    <Glow x={x} y={hz ? Math.min(y, hz) : y} r={r * (6 + 0.2 * sn(t, 3.1))} c={SUNGLOW[hue]} o={0.75 * glow} />
    {hz !== undefined && (
      <clipPath id={'sun' + id}><rect x={x - r * 3} y={y - r * 4} width={r * 6} height={Math.max(0, hz - y + r * 4)} /></clipPath>
    )}
    <g clipPath={hz !== undefined ? `url(#sun${id})` : undefined}>
      <g transform={`translate(${x} ${y}) scale(1 ${flat})`}>
        <circle r={r} fill={`url(#s${hue})`} stroke={ghost ? '#fff' : hz !== undefined ? '#fff3c0' : mixc(SUNGLOW[hue], '#a03010', 0.25)} strokeOpacity={ghost ? 1 : 0.6} strokeWidth={ghost ? 5 : r * 0.05} strokeDasharray={ghost ? '14 12' : undefined} fillOpacity={ghost ? 0.62 : 1} />
        {(mood || hz === undefined) && <ellipse cx={-r * 0.38} cy={-r * 0.5} rx={r * 0.26} ry={r * 0.13} fill="#fff" opacity=".6" transform={`rotate(-28 ${-r * 0.38} ${-r * 0.5})`} />}
        {mood && <g transform={`translate(0 ${r * 0.98}) scale(${r / 45})`}><HFace t={t} feel={mood} look={look} ly={ly} seed={2} /></g>}
      </g>
    </g>
  </g>
);

/* ---- the terrace through the day. dusk: 0 noon, 1 gold, 2 orange, 3 red ---- */
export const SX = 985, // the light path on the painted sea
  HZ = 543; // its horizon
export const Terrace: React.FC<{t: number; v: View; dusk?: number; soft?: number; sun?: number | null; sr?: number; id?: string; d?: number; children?: any; sky?: any}> = ({t, v, dusk = 0, soft = 0, sun = null, sr = 58, id = 'x', d = 1, children, sky}) => {
  const e = cl(dusk),
    red = cl(dusk - 2),
    gold = e * (1 - cl(dusk - 1));
  return (
    <Place id="terrace" v={v} d={d}>
      {soft > 0 && <Pic id="terrace_blur" x={-96} y={-54} w={2112} op={soft} />}
      {e > 0 && <Pic id="evening" x={-96} y={-54} w={2112} op={e} />}
      {gold > 0 && <rect x={-96} y={-54} width={2112} height={1188} fill="#ffd95a" opacity={gold * 0.62} style={{mixBlendMode: 'soft-light'}} />}
      {gold > 0 && <rect x={-96} y={-54} width={2112} height={HZ + 54} fill="#ffd23a" opacity={gold * 0.34} />}
      {red > 0 && <rect x={-96} y={-54} width={2112} height={1188} fill="#ff3d3a" opacity={red * 0.42} style={{mixBlendMode: 'soft-light'}} />}
      {red > 0 && <rect x={-96} y={-54} width={2112} height={HZ + 54} fill="#ff4a38" opacity={red * 0.32} />}
      {sky}
      {sun !== null && <Sun t={t} id={'t' + id} x={SX} y={sun} r={sr} hz={HZ} flat={dusk > 1.5 ? 0.93 : 1} hue={dusk < 0.5 ? 'Noon' : dusk < 1.6 ? 'Gold' : dusk < 2.6 ? 'Orange' : 'Red'} />}
      {sun !== null && <Shimmer t={t} y0={HZ + 4} y1={682} x0={SX - 110} x1={SX + 110} n={34} c={dusk > 2.5 ? '#ffb08a' : '#fff0b0'} o={0.85} />}
      <Shimmer t={t} y0={HZ + 14} y1={682} x0={330} x1={1700} n={26} c={dusk > 0.5 ? '#ffd9b8' : '#d8fbff'} o={0.5} seed={4} />
      {children}
    </Place>
  );
};
export const lightOf = (dusk: number) => (dusk < 0.5 ? undefined : dusk < 1.6 ? 'url(#fGold)' : dusk < 2.6 ? 'url(#fOrange)' : 'url(#fRed)');
export const earOf = (dusk: number): Ear => (dusk < 0.5 ? 'pearl' : dusk < 1.6 ? 'gold' : dusk < 2.6 ? 'orange' : 'red');

/* ---- photographs and their frames. Inside, one unit is one screen pixel of a 1920 x 1080 picture ---- */
export const Framed: React.FC<{id: string; x: number; y: number; w: number; a?: number; kind?: 'gold' | 'wood' | 'print'; children: any; drop?: number}> = ({id, x, y, w, a = 0, kind = 'gold', children, drop = 1}) => {
  const k = w / 1920,
    b = kind === 'print' ? 66 : 120;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k}) translate(-960 -540)`}>
      <rect x={-b + 26 * drop} y={-b + 44 * drop} width={1920 + 2 * b} height={1080 + 2 * b} rx={20} fill="#4a3a5a" opacity={0.26} />
      <rect x={-b} y={-b} width={1920 + 2 * b} height={1080 + 2 * b} rx={kind === 'print' ? 10 : 22} fill={kind === 'gold' ? 'url(#pGold)' : kind === 'wood' ? 'url(#pWood)' : '#fffdf8'} stroke={kind === 'print' ? '#b9b4c8' : '#5a3410'} strokeWidth={kind === 'print' ? 5 : 9} />
      {kind !== 'print' && (
        <g>
          <rect x={-b + 22} y={-b + 22} width={1920 + 2 * b - 44} height={1080 + 2 * b - 44} rx={14} fill="none" stroke="#fff6cf" strokeWidth={7} opacity=".7" />
          <rect x={-54} y={-54} width={2028} height={1188} fill="#fffaf0" stroke="#5a3410" strokeWidth={6} />
        </g>
      )}
      <clipPath id={'fr' + id}><rect width={1920} height={1080} /></clipPath>
      <g clipPath={`url(#fr${id})`}>{children}</g>
      <rect width={1920} height={1080} fill="none" stroke="#3a3048" strokeWidth={5} opacity=".5" />
      {kind !== 'print' && <path d="M60 0H620L180 1080H60Z" fill="#fff" opacity=".07" />}
    </g>
  );
};
const still: View = {cx: 960, cy: 540, z: 1.0};
export const PY = HZ - 58 / 3; // in the photograph a third of the Sun is already under the horizon
/** the photograph this film is about. dusk lets the sky run through the day; sun = false after it has left */
export const NewPhoto: React.FC<{t: number; id: string; dusk?: number; sun?: number | null; shut?: number; mood?: Mood; lx?: number}> = ({t, id, dusk = 3, sun = PY, shut = 1, mood = 'calm', lx = 0}) => (
  <g>
    <Terrace t={t} v={still} dusk={dusk} sun={sun} id={'n' + id} />
    <g filter={lightOf(dusk)}>
      <Act t={t} id="nanipose" x={690} y={1040} gh={760} mood={mood} shut={shut} ear={earOf(dusk)} lx={lx} long={dusk > 0.5 ? 0.4 : 0} />
      <Act t={t} id="tarahuff" x={1290} y={1046} gh={760} mood="happy2" long={dusk > 0.5 ? 0.4 : 0} seed={0.2} />
    </g>
  </g>
);
export const OldPhoto: React.FC<{t: number; id: string; sun?: number | null; grey?: boolean}> = ({t, id, sun = 505, grey = true}) => (
  <g>
    <g filter={grey ? 'url(#fGrey)' : undefined}>
      <Terrace t={t} v={still} dusk={2} sun={sun} id={'o' + id} />
      <Act t={t} id="nanyoung" x={760} y={1052} gh={800} mood="happy2" shut={1} long={0.4} />
    </g>
  </g>
);

/* ---- the old film camera ---- */
/** from the side, lens to the right. turn = the focus ring, out = how far the lens has moved */
export const CamSide: React.FC<{x: number; y: number; s?: number; a?: number; turn?: number; out?: number; flip?: boolean}> = ({x, y, s = 1, a = 0, turn = 0, out = 0, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <rect x={30} y={-40} width={30 + out * 26} height={80} fill="#8fa0b2" />
    <g transform={`translate(${out * 26} 0)`}>
      <rect x={38} y={-48} width={58} height={96} rx={6} fill="url(#pChrome)" />
      <rect x={84} y={-56} width={46} height={112} rx={8} fill="#4a5578" />
      {[...Array(9)].map((_, i) => {
        const q = ((i / 9 + turn) % 1) * 2 - 1;
        return <path key={i} d={`M88 ${Math.sin((q * Math.PI) / 2) * 52}H126`} stroke="#aab6d6" strokeWidth={3.4} />;
      })}
      <path d="M130 -50L160 -60V60L130 50Z" fill="url(#pChrome)" />
      <ellipse cx={160} cy={0} rx={15} ry={60} fill="url(#pGlassDark)" />
      <ellipse cx={157} cy={-24} rx={4} ry={18} fill="#fff" opacity=".85" stroke="none" />
    </g>
    <rect x={-74} y={-66} width={116} height={138} rx={14} fill="url(#pTan)" />
    <path d="M-60 -44V50" stroke="#f2b98a" strokeWidth={5} opacity=".6" />
    <path d="M-74 -62H42V-84Q42 -94 32 -94H-64Q-74 -94 -74 -84Z" fill="url(#pChrome)" />
    <rect x={-48} y={-116} width={64} height={24} rx={7} fill="url(#pChrome)" />
    <rect x={-84} y={-88} width={14} height={24} rx={4} fill="#4a5578" />
    <rect x={20} y={-106} width={18} height={14} rx={5} fill="#f2584a" />
    <circle cx={-16} cy={8} r={17} fill="url(#pGold)" strokeWidth={4} />
  </g>
);
/** from the front, hanging on a strap or looking at us */
export const CamFront: React.FC<{x: number; y: number; s?: number; a?: number; children?: any}> = ({x, y, s = 1, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <rect x={-200} y={-92} width={400} height={186} rx={26} fill="url(#pTan)" />
    <path d="M-200 -72V-118Q-200 -134 -184 -134H184Q200 -134 200 -118V-72Z" fill="url(#pChrome)" />
    <path d="M-52 -134L-38 -172H38L52 -134Z" fill="url(#pChrome)" />
    <rect x={-154} y={-154} width={62} height={22} rx={8} fill="#f2584a" />
    <circle cx={122} cy={-146} r={30} fill="url(#pGold)" />
    <rect x={92} y={-118} width={70} height={36} rx={8} fill="url(#pGlassDark)" />
    <circle cy={6} r={112} fill="url(#pChrome)" />
    <circle cy={6} r={94} fill="#4a5578" />
    <circle cy={6} r={76} fill="url(#pGlassDark)" />
    {children}
    <path d="M-50 -18A56 56 0 0 1 -14 -46" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" />
  </g>
);
/** from behind, as its owner sees it: finder, winder and the counter */
export const CamBack: React.FC<{x: number; y: number; s?: number; a?: number; left?: number | string; legs?: number; ring?: number; t?: number}> = ({x, y, s = 1, a = 0, left = 1, legs = 0, ring, t = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    {legs > 0 && (
      <g>
        {[-1, 0.12, 1].map((d, i) => (
          <g key={i}>
            <path d={`M${d * 20} 100L${d * 190} ${100 + legs}`} strokeWidth={26} strokeLinecap="round" />
            <path d={`M${d * 20} 100L${d * 190} ${100 + legs}`} stroke="#c98a52" strokeWidth={15} strokeLinecap="round" />
            <path d={`M${d * 105} ${100 + legs / 2}l${d * 14} ${legs * 0.08}`} stroke="#f0b93a" strokeWidth={20} />
          </g>
        ))}
        <rect x={-52} y={88} width={104} height={30} rx={10} fill="url(#pGold)" />
      </g>
    )}
    <g transform={`rotate(${a})`}>
      <path d="M-196 -40Q-300 60 -236 190" fill="none" stroke="#8a4c22" strokeWidth={13} strokeLinecap="round" />
      <rect x={-200} y={-92} width={400} height={186} rx={26} fill="url(#pTan)" />
      <rect x={-180} y={-74} width={360} height={150} rx={18} fill="none" stroke="#f2b98a" strokeWidth={3} strokeDasharray="9 8" />
      <path d="M-200 -72V-118Q-200 -134 -184 -134H184Q200 -134 200 -118V-72Z" fill="url(#pChrome)" />
      <path d="M-52 -134L-38 -172H38L52 -134Z" fill="url(#pChrome)" />
      <rect x={-30} y={-126} width={60} height={42} rx={10} fill="url(#pGlassDark)" />
      <path d="M-20 -118l16 0" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <rect x={92} y={-154} width={62} height={22} rx={8} fill="#f2584a" />
      <circle cx={-122} cy={-146} r={48} fill="url(#pGold)" />
      <circle cx={-122} cy={-146} r={34} fill="#fff" strokeWidth={4} />
      {ring !== undefined && <path d={`M-122 -180A34 34 0 ${ring > 0.5 ? 1 : 0} 1 ${-122 + Math.sin(ring * 6.283) * 34} ${-146 - Math.cos(ring * 6.283) * 34}L-122 -146Z`} fill="#ffb0a2" stroke="none" />}
      <text x={-122} y={-131} textAnchor="middle" fontWeight={800} fontSize={44} fontFamily={fontFamily} fill={NAVY} stroke="none">{left}</text>
      <rect x={-86} y={-46} width={172} height={104} rx={10} fill="#8a4c22" strokeWidth={4} />
      <path d="M-70 -30H70" stroke="#f0b93a" strokeWidth={5} />
    </g>
  </g>
);

/* ---- the prism. Real bending: Snell's law at both faces, with the spread of colours enlarged ---- */
export type Tri = {ax: number; ay: number; w: number; h: number}; // apex, half width of the base, height
export type Ray = [P, P, P, number]; // in, first face, second face, angle of leaving
const bend = (dx: number, dy: number, nx: number, ny: number, r: number): P => {
  const c = -(dx * nx + dy * ny),
    k = 1 - r * r * (1 - c * c);
  return [r * dx + (r * c - Math.sqrt(k)) * nx, r * dy + (r * c - Math.sqrt(k)) * ny];
};
/** follows light from `from` to a point u (0 apex, 1 base) on the left face and out of the right one; n = refractive index */
export const trace = (p: Tri, from: P, u: number, n: number): Ray => {
  const A: P = [p.ax - p.w * u, p.ay + p.h * u],
    m = Math.hypot(p.w, p.h),
    d = Math.hypot(A[0] - from[0], A[1] - from[1]),
    [ix, iy] = bend((A[0] - from[0]) / d, (A[1] - from[1]) / d, -p.h / m, -p.w / m, 1 / n),
    // the right face is the line apex + q (w, h)
    q = (ix * (A[1] - p.ay) - iy * (A[0] - p.ax)) / (ix * p.h - iy * p.w),
    B: P = [p.ax + q * p.w, p.ay + q * p.h],
    [ox, oy] = bend(ix, iy, -p.h / m, p.w / m, n);
  return [from, A, B, Math.atan2(oy, ox)];
};
export const INDEX = [1.67, 1.626, 1.582, 1.538, 1.494, 1.45, 1.406]; // violet ... red: real glass is about 1.53 to 1.51
export const Prism: React.FC<{t: number; p: Tri; face?: Mood | null; children?: any}> = ({t, p, children}) => {
  const {ax, ay, w, h} = p,
    k = w * 0.2;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={ax + k * 0.6} cy={ay + h + 6} rx={w * 1.2} ry={w * 0.07} fill="#5a6aa8" opacity=".3" />
      <path d={`M${ax} ${ay}L${ax + k} ${ay - k * 0.5}L${ax + w + k} ${ay + h - k * 0.5}L${ax + w} ${ay + h}Z`} fill="#a9d8f7" fillOpacity=".75" stroke={NAVY} strokeWidth={5} />
      <path d={`M${ax} ${ay}L${ax + w} ${ay + h}H${ax - w}Z`} fill="url(#pGlassPane)" stroke={NAVY} strokeWidth={6} />
      {children}
      <path d={`M${ax - w * 0.09} ${ay + h * 0.24}L${ax - w * 0.62} ${ay + h * 0.84}`} stroke="#fff" strokeWidth={w * 0.045} strokeLinecap="round" opacity=".9" />
      <path d={`M${ax - w * 0.03} ${ay + h * 0.32}L${ax - w * 0.18} ${ay + h * 0.5}`} stroke="#fff" strokeWidth={w * 0.03} strokeLinecap="round" opacity=".8" />
      <Spark x={ax + 4} y={ay + 4} r={w * (0.14 + 0.05 * sn(t, 1.7))} c="#ffffff" />
    </g>
  );
};

/* ---- the eye, cut open from the side. Light comes from the left; the middle of the ball is 0,0 and it is 600 wide ---- */
export const LX = -168; // where the lens sits: it never moves along
/** tight: 0 = muscles relaxed, lens thin (far) ... 1 = muscles tight, lens thick (near) */
export const lensW = (tight: number) => mix(27, 62, tight);
export const LensGuy: React.FC<{t: number; x: number; y: number; tight: number; s?: number; feel?: Feel; old?: number}> = ({t, x, y, tight, s = 1, feel = 'calm', old = 0}) => {
  const h = mix(112, 98, tight),
    w = lensW(tight);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
      <path d={`M0 ${-h}Q${w * 2} 0 0 ${h}Q${-w * 2} 0 0 ${-h}Z`} fill="url(#pLens)" />
      <path d={`M${-w * 0.45} ${-h * 0.45}Q${-w * 0.78} 0 ${-w * 0.5} ${h * 0.3}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity=".9" />
      <g transform={`translate(0 ${34}) scale(${mix(0.62, 1.05, tight)} ${mix(0.86, 0.95, tight)})`}>
        <HFace t={t} feel={feel} look={-0.6} ly={0} seed={3} />
      </g>
      {old > 0 ? (
        <g opacity={old}>
          <path d="M0 14Q-12 4 -30 14Q-16 26 0 19Q16 26 30 14Q12 4 0 14Z" fill="#fff" strokeWidth={3} />
          <path d={`M${-24} -36q10 -8 18 0M${8} -36q10 -8 18 0`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      ) : (
        <path d={`M${-w * 0.84} ${-h * 0.47}Q0 ${-h * 0.36} ${w * 0.84} ${-h * 0.47}L${w * 0.7} ${-h * 0.6}Q0 ${-h * 0.49} ${-w * 0.7} ${-h * 0.6}Z`} fill="#ff6a5c" strokeWidth={3.4} />
      )}
    </g>
  );
};
export const EyeCut: React.FC<{t: number; x: number; y: number; s?: number; tight?: number; feel?: Feel; rays?: any; front?: any; faces?: boolean}> = ({t, x, y, s = 1, tight = 0, feel = 'calm', rays, front, faces = true}) => {
  const my = mix(188, 158, tight),
    h = mix(112, 98, tight);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={330} rx={250} ry={22} fill="#7a3a5a" opacity=".22" />
      {/* the nerve to the brain */}
      <path d="M282 96Q360 118 402 190Q420 226 470 240" stroke={NAVY} strokeWidth={66} fill="none" />
      <path d="M282 96Q360 118 402 190Q420 226 476 242" stroke="#ffc26e" strokeWidth={54} fill="none" />
      <path d="M296 90Q366 112 410 178Q430 212 476 226" stroke="#ffe3ac" strokeWidth={10} fill="none" />
      {/* ball and cornea */}
      <path d="M-262 -146Q-392 0 -262 146" fill="#d8f4ff" fillOpacity=".92" stroke={NAVY} strokeWidth={8} />
      <path d="M-262 -146A300 300 0 1 1 -262 146" fill="url(#pBall)" stroke={NAVY} strokeWidth={9} />
      <path d="M-262 -146A300 300 0 1 1 -262 146" fill="none" stroke="#fff" strokeWidth={13} transform="scale(.962)" />
      <path d="M150 -238A281 281 0 0 1 150 238" fill="none" stroke="#e85a78" strokeWidth={20} strokeLinecap="round" />
      <path d="M150 -238A281 281 0 0 1 150 238" fill="none" stroke="#ff9db0" strokeWidth={8} strokeLinecap="round" />
      {rays}
      {/* iris, threads, muscles, lens */}
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(1 ${d})`}>
          {[-20, -4, 12].map((q, i) =>
            tight > 0.4 ? (
              <path key={i} d={`M${LX + q} ${-my + 26}q${9 * tight} ${(my - 26 - h) * 0.25} 0 ${(my - 26 - h) * 0.5}t${q * -0.7} ${(my - 26 - h) * 0.5}`} stroke="#8a5a3a" strokeWidth={3.4} fill="none" />
            ) : (
              <path key={i} d={`M${LX + q} ${-my + 20}L${LX + q * 0.3} ${-h}`} stroke="#8a5a3a" strokeWidth={3.4} />
            ),
          )}
          <path d={`M${LX - mix(74, 62, tight)} -216Q${LX - 60} ${-my + mix(18, 28, tight)} ${LX} ${-my + mix(24, 34, tight)}Q${LX + 62} ${-my + mix(16, 26, tight)} ${LX + mix(96, 78, tight)} -240Q${LX} -262 ${LX - mix(74, 62, tight)} -216Z`} fill="url(#pMuscle)" stroke={NAVY} strokeWidth={6} />
          {[-34, 0, 34].map((q) => (
            <path key={q} d={`M${LX + q} -228Q${LX + q * 0.9 + 7 * tight} ${-my - 14} ${LX + q * 0.8} ${-my + 12}`} stroke="#fff" strokeWidth={4} opacity=".55" fill="none" />
          ))}
          <path d="M-262 -140Q-240 -110 -238 -62Q-226 -58 -224 -66Q-218 -120 -238 -160Z" fill="#8a5a3a" stroke={NAVY} strokeWidth={5} />
        </g>
      ))}
      <LensGuy t={t} x={LX} y={0} tight={tight} feel={faces ? feel : 'calm'} />
      {front}
    </g>
  );
};

/* ---- smaller things ---- */
export const Pearl: React.FC<{t: number; x: number; y: number; r: number; hit?: number; o?: number}> = ({t, x, y, r, hit = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + hit * 0.25})`} opacity={o}>
    {hit > 0 && <circle r={r * (1.1 + (1 - hit) * 1.4)} fill="none" stroke="#fff" strokeWidth={6 * hit} />}
    <circle r={r} fill="url(#pPearl)" stroke="#6f6896" strokeWidth={Math.max(2, r * 0.07)} />
    <ellipse cx={-r * 0.34} cy={-r * 0.4} rx={r * 0.26} ry={r * 0.16} fill="#fff" transform={`rotate(-32 ${-r * 0.34} ${-r * 0.4})`} />
    <path d={`M${r * 0.1} ${r * 0.72}A${r * 0.74} ${r * 0.74} 0 0 0 ${r * 0.72} ${r * 0.1}`} stroke="#fbe4f4" strokeWidth={r * 0.12} fill="none" strokeLinecap="round" opacity={0.7 + 0.2 * sn(t, 2.4, x)} />
  </g>
);
export const Gull: React.FC<{t: number; x: number; y: number; s?: number; fly?: number; look?: number; flip?: boolean; shy?: number}> = ({t, x, y, s = 1, fly = 0, look = 0, flip, shy = 0}) => {
  const w = sn(t, 0.62) * 34;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
      {!fly && <path d="M-8 -22V0M10 -22V0M-14 0h12M4 0h12" stroke="#e8862a" strokeWidth={5} fill="none" />}
      <path d="M-72 -46Q-30 -78 18 -70Q52 -60 44 -38Q30 -14 -8 -18Q-44 -22 -72 -46Z" fill="#fff" />
      {fly ? (
        <path d={`M-20 -58Q-30 ${-100 - w} -76 ${-112 - w}Q-46 ${-70 - w * 0.3} 16 -52Z`} fill="#c9d4e6" />
      ) : (
        <path d="M-66 -46Q-24 -70 10 -52Q-10 -26 -66 -46Z" fill="#b9c6dc" />
      )}
      <g transform={`translate(38 -74) rotate(${shy * -26}) scale(${mix(1, -1, cl(shy * 2 - 0.4))} 1)`}>
        <circle r={26} fill="#fff" />
        <path d="M20 -6L52 4Q46 12 20 10Z" fill="#ffb02e" />
        <circle cx={8 + look * 3} cy={-6} r={8} fill="#fff" strokeWidth={3} />
        <circle cx={10 + look * 4} cy={-6} r={4} fill={NAVY} stroke="none" />
      </g>
    </g>
  );
};
/** a round wall clock; h = hours since midnight */
export const Clock: React.FC<{x: number; y: number; r: number; h: number; s?: number; arc?: number}> = ({x, y, r, h, s = 1, arc = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${(s * r) / 100})`} stroke={NAVY}>
    <circle cx={6} cy={10} r={112} fill="#3a4a8a" opacity=".22" stroke="none" />
    <circle r={112} fill="url(#pGold)" strokeWidth={6} />
    <circle r={92} fill="#fffdf6" strokeWidth={4} />
    {arc > 0 && <path d={`M0 0V-84A84 84 0 ${arc > 0.5 ? 1 : 0} 1 ${Math.sin(arc * 6.283) * 84} ${-Math.cos(arc * 6.283) * 84}Z`} fill="#ffb59a" stroke="none" />}
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={i % 3 ? -2.5 : -4} y={-84} width={i % 3 ? 5 : 8} height={i % 3 ? 11 : 19} rx={2.5} fill={NAVY} stroke="none" transform={`rotate(${i * 30})`} />
    ))}
    <path d="M0 10V-46" strokeWidth={13} strokeLinecap="round" transform={`rotate(${h * 30})`} />
    <path d="M0 14V-70" stroke="#ef5b4c" strokeWidth={8} strokeLinecap="round" transform={`rotate(${h * 360})`} />
    <circle r={8} fill={NAVY} />
  </g>
);
export const Paper: React.FC<{x: number; y: number; s?: number; a?: number; title?: string}> = ({x, y, s = 1, a = 0, title = 'THE DAILY SKY'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
    <path d="M-130 -92L0 -80L130 -92V92L0 104L-130 92Z" fill="#fffdf4" />
    <path d="M0 -80V104" strokeWidth={3} opacity=".4" />
    <path d="M0 -80L30 -83V101L0 104Z" fill="#cfd3e6" stroke="none" opacity=".6" />
    <g transform="skewY(5)" stroke="none">
      <Txt x={-65} y={-52} s={14.500} c={NAVY}>{title}</Txt>
      <rect x={-116} y={-40} width={100} height={52} fill="#9fd8f7" />
      <circle cx={-46} cy={-20} r={10} fill="#ffd23a" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-116} y={22 + i * 13} width={i % 2 ? 84 : 100} height={5} rx={2} fill="#a9b0c8" />)}
    </g>
    <g transform="skewY(-5)" stroke="none">
      {[...Array(11)].map((_, i) => <rect key={i} x={i % 6 === 5 ? 16 : 14} y={-66 + i * 14} width={i % 3 === 2 ? 74 : 102} height={5} rx={2} fill="#a9b0c8" />)}
    </g>
  </g>
);
export const Sandwich: React.FC<{k?: number; crumb?: boolean}> = ({k = 0, crumb}) => (
  <g stroke={BROWN} strokeWidth={4} strokeLinejoin="round">
    <ellipse cy={36} rx={78} ry={15} fill="#fff" stroke="#9aa4c4" />
    <ellipse cy={33} rx={56} ry={9} fill="#e6ebf7" stroke="none" />
    {crumb ? (
      <g>
        <path d="M-60 -70L-14 26H20L70 -70Z" fill="#fff6c8" opacity=".75" stroke="none" />
        <path d="M-9 30Q-10 16 2 17Q13 20 10 30Z" fill="#e0a45a" strokeWidth={3} />
      </g>
    ) : (
      <g transform={`rotate(${(rnd(k * 3) - 0.5) * 22}) scale(${rnd(k) > 0.5 ? 1 : -1} 1)`}>
        <path d="M-56 -4L14 -46L56 -14V18L-50 30Z" fill="#c9853f" />
        <path d="M-56 -4L14 -46L56 -14Z" fill="#fff0cf" />
        <path d="M-40 -8L13 -39L43 -16Z" fill="#ffe2ab" stroke="none" />
        <path d="M-56 -4L56 -14V-3L-55 8Z" fill="#fff6df" strokeWidth={3} />
        <path d="M-55 8L56 -3V3Q46 12 38 5Q28 14 18 7Q8 16 -4 9Q-14 19 -26 12Q-38 22 -54 15Z" fill="#6cc95f" strokeWidth={3} />
        <path d="M-54 14L56 4V8L-53 20Z" fill="#f0544a" strokeWidth={2.4} />
        <path d="M-53 19L56 8V18L-51 31Z" fill="#fff6df" strokeWidth={3} />
      </g>
    )}
  </g>
);
/** a bubble helmet for a day without air */
export const Helmet: React.FC<{x: number; y: number; r: number; k: number}> = ({x, y, r, k}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y - (1 - k) * 60}) scale(${k})`} stroke={NAVY} strokeLinejoin="round">
      <circle r={r} fill="#cfeeff" fillOpacity=".25" strokeWidth={r * 0.045} />
      <path d={`M${-r * 0.7} ${r * 0.7}Q0 ${r * 1.12} ${r * 0.7} ${r * 0.7}L${r * 0.78} ${r * 0.96}Q0 ${r * 1.4} ${-r * 0.78} ${r * 0.96}Z`} fill="url(#pGold)" strokeWidth={r * 0.04} />
      <path d={`M${-r * 0.78} ${-r * 0.1}A${r * 0.78} ${r * 0.78} 0 0 1 ${-r * 0.2} ${-r * 0.75}`} stroke="#fff" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
      <path d={`M${r * 0.6} ${-r * 0.8}L${r * 0.78} ${-r * 1.24}`} strokeWidth={r * 0.05} />
      <circle cx={r * 0.79} cy={-r * 1.28} r={r * 0.09} fill="#ff6a5c" strokeWidth={r * 0.035} />
    </g>
  );
/** the brain, who sorts everything out and never mentions it */
export const Brain: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; look?: number; hands?: number}> = ({t, x, y, s = 1, feel = 'calm', look = 0, hands = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={4} rx={96} ry={13} fill="#7a3a5a" opacity=".25" stroke="none" />
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 34} -46V-8`} strokeWidth={11} />
        <path d={`M${d * 34 - 14} 0Q${d * 34 - 16} -18 ${d * 34 + 4} -18Q${d * 34 + 24} -16 ${d * 34 + 24} 0Z`} fill="#fff" />
        <path d={`M${d * 104} -112Q${d * 150} ${mix(-90, -150, hands)} ${d * mix(140, 156, hands)} ${mix(-54, -206, hands) + sn(t, 0.8, d * 0.2) * 5}`} fill="none" strokeWidth={10} />
        <circle cx={d * mix(140, 156, hands)} cy={mix(-54, -206, hands) + sn(t, 0.8, d * 0.2) * 5} r={15} fill="#fff" />
      </g>
    ))}
    <path d="M-104 -84Q-146 -120 -112 -164Q-116 -214 -62 -214Q-34 -250 6 -232Q52 -250 74 -212Q126 -206 116 -156Q146 -112 104 -80Q84 -36 34 -46Q0 -28 -34 -46Q-84 -36 -104 -84Z" fill="url(#pBrain)" />
    <path d="M0 -230Q-12 -206 4 -190M-78 -196Q-56 -196 -54 -174M-108 -150Q-84 -156 -74 -140M72 -200Q50 -196 54 -174M106 -148Q84 -152 74 -138" stroke="#c74a72" fill="none" />
    <g transform="translate(0 -26) scale(1.85)"><HFace t={t} feel={feel} look={look} ly={0} seed={4} /></g>
    <path d="M-24 -40L0 -28L24 -40V-16L0 -28L-24 -16Z" fill="#2b9dff" strokeWidth={5} />
  </g>
);
/** light arriving in a straight line, in one colour, with a pale core */
export const Beam: React.FC<{pts: P[]; c?: string; w?: number; k?: number; o?: number; t?: number}> = ({pts, c = '#ffffff', w = 14, k = 1, o = 1, t}) => {
  if (k <= 0) return null;
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])),
    all = seg.reduce((a, b) => a + b, 0),
    d = 'M' + pts.map((p) => p.join(' ')).join('L');
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={o}>
      <path d={d} stroke={c} strokeWidth={w} strokeDasharray={`${all * k} ${all * 2}`} />
      <path d={d} stroke="#fff" strokeWidth={w * 0.3} opacity={0.75} strokeDasharray={`${all * k} ${all * 2}`} />
      {t !== undefined && k >= 1 && <path d={d} stroke="#fff" strokeWidth={w * 0.55} strokeDasharray="26 240" strokeDashoffset={-t * 520} opacity=".9" />}
    </g>
  );
};
export const Note: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; children: string}> = ({x, y, s = 27, c = NAVY, o = 1, children}) => {
  const w = children.length * s * 0.575 + s * 1.5;
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - s * 0.95} width={w} height={s * 1.8} rx={s * 0.9} fill="#fff" opacity=".88" />
      <Txt x={x} y={y + s * 0.33} s={s} c={c}>{children}</Txt>
    </g>
  );
};

/** lazy tongs, for when an arm is not long enough */
export const Tongs: React.FC<{x0: number; x1: number; y: number; h?: number}> = ({x0, x1, y, h = 60}) => {
  const n = 9,
    w = (x1 - x0) / n,
    H = Math.sqrt(Math.max(100, h * h * 4 - w * w)) / 2.4;
  return (
    <g strokeLinecap="round">
      {[...Array(n)].map((_, i) =>
        [-1, 1].map((d) => (
          <g key={i + '_' + d}>
            <path d={`M${x0 + i * w} ${y - d * H}L${x0 + (i + 1) * w} ${y + d * H}`} stroke={NAVY} strokeWidth={17} />
            <path d={`M${x0 + i * w} ${y - d * H}L${x0 + (i + 1) * w} ${y + d * H}`} stroke={d > 0 ? '#f0b93a' : '#ffd97a'} strokeWidth={9} />
          </g>
        )),
      )}
      {[...Array(n)].map((_, i) => <circle key={i} cx={x0 + (i + 0.5) * w} cy={y} r={6} fill="#fff" stroke={NAVY} strokeWidth={3} />)}
    </g>
  );
};
export const Boat: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.6) * 3}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 -20V-150" strokeWidth={7} />
    <path d="M8 -146Q70 -96 74 -34H8Z" fill="#fff" />
    <path d="M-8 -128Q-52 -84 -56 -34H-8Z" fill="#ff8a78" />
    <path d="M-84 -22H88Q76 18 44 20H-46Q-76 18 -84 -22Z" fill="#fff" />
    <path d="M-80 -8H84" stroke="#2b9dff" strokeWidth={8} />
  </g>
);

/** the breakfast table, brought closer to the painted places, with a cloth we can put things on */
export const Table: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <Place id="tabletop" v={v} d={1}>
    <g filter="url(#fVivid)"><Pic id="tabletop" x={-96} y={-54} w={2112} /></g>
    <defs><linearGradient id="tSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4fb2f2" stopOpacity=".75" /><stop offset="1" stopColor="#bfe6ff" stopOpacity=".1" /></linearGradient></defs>
    <rect x={-96} y={-54} width={2112} height={393} fill="url(#tSky)" />
    <rect x={-96} y={340} width={2112} height={350} fill="#1fa8cf" opacity={0.3} style={{mixBlendMode: 'multiply'}} />
    <Shimmer t={t} y0={350} y1={462} n={34} c="#e8fbff" o={0.32} />
    {children}
  </Place>
);

/** a small round table laid for lunch; x, y = the foot */
export const Lunch: React.FC<{t: number; x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={2} rx={120} ry={16} fill="#2a2a5a" opacity=".26" stroke="none" />
    <path d="M-12 -230H12L18 -20H-18Z" fill="#fff" />
    <path d="M-70 0Q0 -44 70 0Z" fill="#fff" />
    <ellipse cy={-236} rx={196} ry={34} fill="#dfe4f4" />
    <ellipse cy={-244} rx={196} ry={34} fill="#fff" />
    <path d="M-150 -240Q-90 -214 0 -212Q90 -214 150 -240L128 -160Q60 -196 0 -150Q-60 -196 -128 -160Z" fill="#ffb5a8" />
    <g transform="translate(-74 -284) scale(.8)"><Sandwich k={3} /></g>
    <g transform="translate(78 -290)">
      <path d="M-30 38Q-34 -20 -20 -28H20Q34 -20 30 38Q0 48 -30 38Z" fill="#dff6ff" fillOpacity=".85" />
      {[[-10, 18, 40], [10, 8, -20], [2, 28, 70]].map(([a, b, c], i) => <ellipse key={i} cx={a} cy={b} rx={14} ry={7} fill="#7ec850" strokeWidth={3} transform={`rotate(${c} ${a} ${b})`} />)}
      <rect x={-24} y={-42} width={48} height={16} rx={6} fill="url(#pGold)" />
    </g>
  </g>
);

/** a snail in no hurry, carrying an earring */
export const Snail: React.FC<{t: number; x: number; y: number; s?: number; kind: Ear}> = ({t, x, y, s = 1, kind}) => {
  const st = 1 + sn(t, 1.2) * 0.05;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <g transform={`scale(${st} ${2 - st})`}>
        <path d="M-108 0Q-92 -20 -50 -22H34Q48 -24 52 -58Q56 -86 82 -84Q108 -80 104 -50Q100 -12 66 0Z" fill="#bfeecb" />
        {[66, 94].map((q, i) => (
          <g key={q} transform={`translate(${q} -80) rotate(${(i ? 14 : -8) + sn(t, 1.7, i * 0.3) * 5})`}>
            <path d="M0 0V-34" strokeWidth={7} />
            <circle cy={-42} r={13} fill="#fff" />
            <circle cx={3} cy={-41} r={6} fill={NAVY} stroke="none" />
          </g>
        ))}
        <path d="M80 -48Q92 -38 101 -50" fill="none" />
      </g>
      <g transform="translate(-22 -62)">
        <circle r={56} fill="#ffb27a" />
        <path d="M32 6A32 32 0 1 1 4 -28A23 23 0 1 1 -17 2A14 14 0 0 1 8 8" stroke="#a8552a" strokeWidth={8} fill="none" />
      </g>
      <Earring t={t} kind={kind} x={-22} y={-126} s={1.7} />
    </g>
  );
};
/** a stand with the pairs she has already tried */
export const Rack: React.FC<{t: number; x: number; y: number; s?: number; n: number}> = ({t, x, y, s = 1, n}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
      <ellipse cy={0} rx={70} ry={12} fill="url(#pGold)" />
      <rect x={-7} y={-230} width={14} height={230} fill="url(#pGold)" />
      <rect x={-120} y={-236} width={240} height={14} rx={7} fill="url(#pGold)" />
      <rect x={-100} y={-140} width={200} height={14} rx={7} fill="url(#pGold)" />
      <circle cy={-246} r={13} fill="#ff6a5c" />
    </g>
    {[...Array(Math.min(n, 9))].map((_, i) => <Earring key={i} t={t + i * 0.2} kind={(['red', 'gold', 'orange'] as const)[i % 3]} x={i < 5 ? -100 + i * 50 : -84 + (i - 5) * 56} y={i < 5 ? -216 : -120} s={1.25} />)}
  </g>
);
/** a town where it is still the afternoon */
export const Town: React.FC<{t: number; blue: number}> = ({t, blue}) => (
  <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={600} height={600} fill={mixc('#fff6e4', '#49b0f6', blue)} />
    <circle cx={120} cy={-150} r={34} fill="#fff3b0" stroke="#ffd84a" strokeWidth={6} />
    <path d="M-300 120Q-100 60 40 100T300 90V300H-300Z" fill="#8edb8a" stroke={NAVY} strokeWidth={5} />
    {[[-150, 130, 74, '#ffb5a8'], [-56, 108, 96, '#fff0cf'], [54, 126, 80, '#bfe3ff'], [146, 116, 88, '#ffd98a']].map(([x, y, h, c], i) => (
      <g key={i} transform={`translate(${x} ${y})`} stroke={NAVY} strokeWidth={5}>
        <rect x={-38} y={-(h as number)} width={76} height={h as number} fill={c as string} />
        <path d={`M-50 ${-(h as number)}L0 ${-(h as number) - 46}L50 ${-(h as number)}Z`} fill={i % 2 ? '#ef6a5f' : '#5257e0'} />
        <rect x={-22} y={-(h as number) + 16} width={18} height={20} fill="#fff" strokeWidth={3} />
        <rect x={6} y={-(h as number) + 16} width={18} height={20} fill="#fff" strokeWidth={3} />
        <rect x={-9} y={-30} width={18} height={30} fill="#8a4c22" strokeWidth={3} />
      </g>
    ))}
    <g transform={`translate(${sn(t, 3) * 40 - 20} 172)`} stroke={NAVY} strokeWidth={4}>
      <path d="M0 0L-14 -26H14Z" fill="#ff8a78" /><circle cy={-40} r={13} fill="#e2a273" /><path d="M10 -26L40 -120" strokeWidth={2} /><path d={`M40 -120l-20 -26l20 -30l20 30z`} fill="#ffd62e" />
    </g>
  </g>
);
