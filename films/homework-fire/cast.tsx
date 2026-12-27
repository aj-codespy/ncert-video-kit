// The cast, props and sets of this film. People and places are painted (pictures.json); the page, the molecules, the hill and every prop are drawn here so they can act.
import React, {useId} from 'react';
import {Glow, Pic, Place, Spark, Txt, back, blink, cl, fontFamily, hOf, mix, mixc, pr, rnd, sc, sn, type P, type View} from '@kit';

export const INK = '#1b2740', // the dark outline, as in the painted people
  BROWN = '#6f5a4c', // the softer outline of the painted places
  CORAL = '#f0695a',
  SUN = '#ffd23a',
  SKY = '#3f97d6';
const SKIN = '#dfa074';
export const useUid = () => 'u' + useId().replace(/[^a-zA-Z0-9]/g, '');
export const lin = (x: number) => x,
  smooth = (x: number) => x * x * (3 - 2 * x);
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 0 before a, 1 after b, and back to 0 between c and d */
export const during = (t: number, a: number, b: number, d = 0.25) => pr(t, a, a + d) * (1 - pr(t, b - d, b));

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => {
  const R = (id: string, a: string, b: string, c: string) => (
    <radialGradient id={id} cx=".36" cy=".28" r=".85">
      <stop offset="0" stopColor={a} />
      <stop offset=".45" stopColor={b} />
      <stop offset="1" stopColor={c} />
    </radialGradient>
  );
  const V = (id: string, a: string, b: string, c: string) => (
    <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor={a} />
      <stop offset=".45" stopColor={b} />
      <stop offset="1" stopColor={c} />
    </linearGradient>
  );
  return (
    <defs>
      {R('hO', '#ffb9a4', '#f4705f', '#cf4640')}
      {R('hC', '#8fa0bd', '#4d5f82', '#2c3a59')}
      {R('hH', '#ffffff', '#f3f6fb', '#c3d0e2')}
      {R('hBead', '#fffdf4', '#fbeecb', '#e4c993')}
      {V('hRed', '#ff9484', '#ea5a4c', '#b93a35')}
      {V('hBlue', '#8cc8ee', '#4d9fd8', '#2f74ad')}
      {V('hWood', '#f4cf98', '#dca765', '#b87f42')}
      {V('hSteel', '#f7fafc', '#c6d2dc', '#93a5b5')}
      {V('hGold', '#fff0b0', '#f6c445', '#cf9220')}
      {V('hFibre', '#fffaf0', '#f3e6cf', '#cdb99c')}
      {V('hLand', '#c9d4f6', '#a9b9ea', '#8b9bd6')}
      {V('hGrass', '#d3ea8a', '#a9d36a', '#7fb552')}
      {V('hMilk', '#ffffff', '#fbf8f0', '#e9e4d8')}
      {V('hPaper', '#ffffff', '#fdfcf8', '#eef1f6')}
    </defs>
  );
};

/* ---------------------------------------------------------------- faces and people */
export type Mood = 'calm' | 'smile' | 'joy' | 'flat' | 'worry' | 'shock' | 'smirk' | 'sleepy' | 'grump' | 'focus';
const MOODS: Record<Mood, {up: number; ang: number; lid: number; wide?: number}> = {
  calm: {up: 0, ang: 2, lid: 0.1},
  smile: {up: 3, ang: 4, lid: 0.08},
  joy: {up: 6, ang: 6, lid: 0.1},
  flat: {up: 0, ang: -2, lid: 0.3},
  worry: {up: 4, ang: 15, lid: 0.05},
  shock: {up: 11, ang: 5, lid: 0, wide: 1.16},
  smirk: {up: 1, ang: -7, lid: 0.26},
  sleepy: {up: 2, ang: 8, lid: 0.55},
  grump: {up: -4, ang: -14, lid: 0.28},
  focus: {up: -2, ang: -9, lid: 0.16},
};
const Mouth: React.FC<{mood: Mood; c: string}> = ({mood, c}) => {
  const line = (d: string) => <path d={d} stroke={c} strokeWidth={4.2} fill="none" strokeLinecap="round" />;
  if (mood === 'joy')
    return (
      <g>
        <path d="M-17 -3Q0 2 17 -3Q14 17 0 17Q-14 17 -17 -3Z" fill="#7d2c31" stroke={c} strokeWidth={3} strokeLinejoin="round" />
        <path d="M-14 -1Q0 3 14 -1L12.500 5Q0 8 -12.500 5Z" fill="#fff" />
      </g>
    );
  if (mood === 'shock') return <ellipse cy={3} rx={7.5} ry={9.5} fill="#7d2c31" stroke={c} strokeWidth={2.4} />;
  return line({calm: 'M-11 0Q0 5 11 0', smile: 'M-15 -2Q0 12 15 -2', flat: 'M-10 1H10', worry: 'M-11 5Q0 -5 11 5', smirk: 'M-10 3Q4 8 14 -4', sleepy: 'M-7 1Q0 4 7 1', grump: 'M-11 4Q0 -3 11 3', focus: 'M-8 1Q1 3 9 -1'}[mood as 'calm']);
};
const EyeBall: React.FC<{rx: number; ry: number; lid: number; lx: number; ly: number; mom?: boolean; out: number}> = ({rx, ry, lid, lx, ly, mom, out}) => {
  const id = useUid();
  if (lid > 0.86) return <path d={`M${-rx} 1Q0 ${ry * 0.55} ${rx} 1`} stroke={INK} strokeWidth={3.8} fill="none" strokeLinecap="round" />;
  const y = -ry + 2 * ry * lid,
    w = rx * Math.sqrt(Math.max(0.1, 1 - (y / ry) ** 2));
  return (
    <g>
      <clipPath id={id}>
        <ellipse rx={rx} ry={ry} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-rx} y={-ry} width={2 * rx} height={2 * ry} fill="#fffdf7" />
        <circle cx={lx * rx * 0.42} cy={ly * ry * 0.4} r={rx * 0.68} fill="#54301d" />
        <circle cx={lx * rx * 0.42} cy={ly * ry * 0.4} r={rx * 0.38} fill="#170d0a" />
        <circle cx={lx * rx * 0.42 + rx * 0.24} cy={ly * ry * 0.4 - rx * 0.28} r={rx * 0.2} fill="#fff" />
        <rect x={-rx} y={-ry * 2} width={2 * rx} height={ry * 1 + 2 * ry * lid} fill={SKIN} />
      </g>
      <path d={lid < 0.14 ? `M${-rx} ${-ry * 0.2}Q0 ${-ry * 1.62} ${rx} ${-ry * 0.2}` : `M${-w - 1} ${y + 2}Q0 ${y - ry * 0.36} ${w + 1} ${y + 2}`} stroke={INK} strokeWidth={3.8} fill="none" strokeLinecap="round" />
      {mom && <path d={`M${out * rx * 0.9} ${Math.max(y, -ry * 0.3)}l${out * 7} -5`} stroke={INK} strokeWidth={3.4} strokeLinecap="round" />}
    </g>
  );
};
/** the same face for every pose of a person, turned the way the head is turned */
const HFace: React.FC<{t: number; g: number; turn: number; my: number; mood: Mood; lx: number; ly: number; shut: number; mom?: boolean; seed: number; wink?: boolean; goggles?: number}> = ({t, g, turn, my, mood, lx, ly, shut, mom, seed, wink, goggles = 0}) => {
  const m = MOODS[mood],
    k = Math.abs(turn),
    lid = Math.max(m.lid, shut, blink(t, seed)),
    lips = mom ? '#b2433f' : '#8d4638';
  return (
    <g>
      {[-1, 1].map((d) => {
        const far = d * turn > 0,
          q = far ? 1 - 0.34 * k : 1,
          x = d * g * (far ? 1 - 0.16 * k : 1);
        return (
          <g key={d}>
            <ellipse cx={x + d * 3} cy={29} rx={9 * q} ry={5.5} fill="#e8604f" opacity={0.24} />
            <g transform={`translate(${x} 0)`}>
              <EyeBall rx={11.5 * q * (m.wide || 1)} ry={13.5 * (m.wide || 1)} lid={wink && d === 1 ? 1 : lid} lx={lx} ly={ly} mom={mom} out={d} />
              <path d={`M${-13 * q} 2Q0 -7 ${13 * q} 1`} stroke="#1a1f30" strokeWidth={mom ? 4.2 : 6} fill="none" strokeLinecap="round" transform={`translate(0 ${-22 - m.up - (wink && d === 1 ? -6 : 0)}) rotate(${d * m.ang})`} />
            </g>
          </g>
        );
      })}
      <path d={turn < 0 ? 'M1 -9Q-7 5 4 7' : 'M-1 -9Q7 5 -4 7'} transform={`translate(${turn * g * 0.6} 21)`} stroke="#b06c48" strokeWidth={3.2} fill="none" strokeLinecap="round" />
      <g transform={`translate(${turn * g * 0.36} ${my}) scale(${1 - 0.18 * k} 1)`}>
        <Mouth mood={mood} c={lips} />
      </g>
      {goggles > 0 && (
        <g transform={`translate(0 ${mix(-120, 0, goggles)})`}>
          <path d={`M${-g - 33} -4H${g + 33}`} stroke="#2f74ad" strokeWidth={9} />
          <path d={`M${-g - 24} -20Q0 -30 ${g + 24} -20Q${g + 30} 20 ${g - 4} 24Q8 24 0 10Q-8 24 ${-g + 4} 24Q${-g - 30} 20 ${-g - 24} -20Z`} fill="#bfe6ff" fillOpacity=".42" stroke="#2f74ad" strokeWidth={6} strokeLinejoin="round" />
          <path d={`M${-g - 12} -12l10 -4M${g - 6} -14l12 1`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity=".9" />
        </g>
      )}
    </g>
  );
};
const PFace: React.FC<{t: number; mood: Mood; lx: number; ly: number; shut: number; seed: number; mx: number; my: number}> = ({t, mood, lx, ly, shut, seed, mx, my}) => {
  const m = MOODS[mood],
    lid = Math.max(m.lid, shut, blink(t, seed)),
    mouth = {joy: 'M0 -4Q-12 1 -22 -8Q-20 11 -2 8Z', shock: 'M0 -5Q-15 -4 -14 5Q-12 12 -1 8Z'}[mood as 'joy'];
  return (
    <g>
      <ellipse cx={-14} cy={30} rx={9} ry={5.5} fill="#e8604f" opacity={0.24} />
      <EyeBall rx={8.6 * (m.wide || 1)} ry={13 * (m.wide || 1)} lid={lid} lx={lx} ly={ly} out={-1} />
      <path d="M-12 2Q0 -7 13 0" stroke="#1a1f30" strokeWidth={6} fill="none" strokeLinecap="round" transform={`translate(0 ${-22 - m.up}) rotate(${m.ang * 0.8})`} />
      <g transform={`translate(${mx} ${my})`}>
        {mouth ? <path d={mouth} fill="#7d2c31" stroke="#8d4638" strokeWidth={3} strokeLinejoin="round" /> : <path d={mood === 'worry' || mood === 'grump' ? 'M0 4Q-9 -3 -19 5' : mood === 'smile' || mood === 'smirk' ? 'M0 -1Q-9 8 -21 -4' : 'M0 1Q-8 4 -17 1'} stroke="#8d4638" strokeWidth={4.2} fill="none" strokeLinecap="round" />}
      </g>
    </g>
  );
};
type Look = {f: [number, number]; g?: number; turn?: number; tilt?: number; my?: number; mom?: boolean; m?: [number, number]};
const PEOPLE = {
  wait: {f: [267, 168], g: 29, turn: 0, my: 47},
  write: {f: [277, 188], g: 29, turn: 0, my: 45},
  slump: {f: [272, 168], g: 28, turn: 0, my: 52},
  admire: {f: [312, 158], g: 23, turn: 0.75, my: 47},
  read: {f: [249, 150], g: 24, turn: 0.5, tilt: 8, my: 46},
  run: {f: [640, 148], m: [22, 62], tilt: 6},
  stroll: {f: [398, 140], m: [17, 62]},
  enter: {f: [391, 134], g: 24, turn: -0.5, my: 46, mom: true},
  set: {f: [301, 143], g: 24, turn: -0.5, tilt: -11, my: 48, mom: true},
  leave: {f: [319, 132], g: 24, turn: 0.45, my: 46, mom: true},
} satisfies Record<string, Look>;
export type Pose = keyof typeof PEOPLE;
export const size = (id: Pose): P => {
  const W = 1 / sc(id, 1);
  return [W, hOf(id, 1) * W];
};
/** a person. x, y = where the point (ax, ay) of the picture lands (default: between the feet); k = scale; clip = the picture is hidden below this row (behind a desk) */
export const Actor: React.FC<{
  t: number; id: Pose; x: number; y: number; k: number; ax?: number; ay?: number; clip?: number; flip?: boolean; a?: number; sq?: number; o?: number;
  mood?: Mood; lx?: number; ly?: number; shut?: number; seed?: number; wink?: boolean; goggles?: number; back?: any; children?: any;
}> = ({t, id, x, y, k, ax, ay, clip, flip, a = 0, sq = 0, o = 1, mood = 'calm', lx = 0, ly = 0, shut = 0, seed = 0.5, wink, goggles, back: behind, children}) => {
  const uid = useUid();
  if (o <= 0) return null;
  const [W, H] = size(id),
    p: Look = PEOPLE[id],
    X = ax ?? W / 2,
    Y = ay ?? H;
  const body = (
    <g>
      {behind}
      <Pic id={id} x={0} y={0} w={W} />
      <g transform={`translate(${p.f[0]} ${p.f[1]}) rotate(${p.tilt || 0})`}>
        {p.m ? <PFace t={t} mood={mood} lx={lx} ly={ly} shut={shut} seed={seed} mx={p.m[0]} my={p.m[1]} /> : <HFace t={t} g={p.g!} turn={p.turn!} my={p.my!} mood={mood} lx={lx} ly={ly} shut={shut} mom={p.mom} seed={seed} wink={wink} goggles={goggles} />}
      </g>
      {children}
    </g>
  );
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.5)} ${k * (1 - sq) * (1 + sn(t, 3.1, seed) * 0.004)}) translate(${-X} ${-Y})`}>
      {clip ? (
        <>
          <clipPath id={uid}>
            <rect x={-900} y={-900} width={3000} height={900 + clip} />
          </clipPath>
          <g clipPath={`url(#${uid})`}>{body}</g>
        </>
      ) : (
        body
      )}
    </g>
  );
};

/* ---------------------------------------------------------------- oxygen: twins who go everywhere together */
export type Feel = 'keen' | 'calm' | 'dizzy' | 'cross' | 'proud' | 'joy' | 'shock' | 'tired' | 'sleep' | 'sad';
export const LittleFace: React.FC<{t: number; feel: Feel; lx: number; ly?: number; seed: number; s?: number; ink?: string}> = ({t, feel, lx, ly = 0, seed, s = 1, ink = INK}) => {
  const shut = feel === 'sleep' ? 1 : blink(t, rnd(seed) * 2.9),
    e = feel === 'shock' ? 1.3 : 1;
  return (
    <g transform={`scale(${s})`}>
      {[-6.6, 6.6].map((d) =>
        feel === 'dizzy' ? (
          <path key={d} d={`M${d + 3.500} -3A3.500 3.500 0 1 1 ${d - 1} -6.400A2 2 0 1 1 ${d + 0.500} -3`} stroke={ink} strokeWidth={1.8} fill="none" strokeLinecap="round" />
        ) : shut > 0.6 || feel === 'joy' || feel === 'proud' ? (
          <path key={d} d={`M${d - 4} ${feel === 'joy' || feel === 'proud' ? -1 : -3}q4 ${feel === 'joy' || feel === 'proud' ? -6 : 4} 8 0`} stroke={ink} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-3} rx={5 * e} ry={6 * e} fill="#fff" stroke={ink} strokeWidth={1} />
            <circle cx={d + lx * 2} cy={-2.6 + ly * 2.4} r={3} fill={ink} />
            <circle cx={d + lx * 2 + 1} cy={-3.8 + ly * 2.4} r={1} fill="#fff" />
            {(feel === 'cross' || feel === 'sad' || feel === 'tired') && (
              <path d={`M${d - 5} ${feel === 'cross' ? (d < 0 ? -12 : -8) : d < 0 ? -8.500 : -11.500}L${d + 5} ${feel === 'cross' ? (d < 0 ? -8 : -12) : d < 0 ? -11.500 : -8.500}`} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
            )}
          </g>
        ),
      )}
      {feel === 'shock' || feel === 'dizzy' ? (
        <ellipse cy={8.5} rx={2.8} ry={3.6} fill={ink} />
      ) : feel === 'joy' ? (
        <path d="M-6.500 5Q0 15 6.500 5Z" fill="#7d2c31" stroke={ink} strokeWidth={1.4} strokeLinejoin="round" />
      ) : (
        <path d={{keen: 'M-6 6Q0 12 6 6', proud: 'M-6 6Q0 12 6 6', calm: 'M-4.500 7.500Q0 9.500 4.500 7.500', cross: 'M-5.500 9.500Q0 5 5.500 9.500', tired: 'M-5.500 9.500Q0 6 5.500 9.500', sad: 'M-5.500 10Q0 4.500 5.500 10', sleep: 'M-3 8Q0 10 3 8'}[feel]} stroke={ink} strokeWidth={2.3} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
/** one pair. x, y = the ground between its feet; its body is 96 wide at s = 1. rot turns the whole pair about its middle */
export const Oxy: React.FC<{
  t: number; x: number; y: number; s?: number; feel?: Feel; rot?: number; go?: number; pace?: number; seed?: number; arm?: number; arm2?: number; lx?: number; ly?: number; up?: number; legs?: boolean;
  hat?: boolean; beard?: number; scarf?: boolean; flip?: boolean; o?: number; shadow?: boolean; stretch?: number; sq?: number; children?: any;
}> = ({t, x, y, s = 1, feel = 'keen', rot = 0, go = 0, pace = 2.2, seed = 0, arm = 0, arm2, lx = 0.4, ly = 0, up = 0, legs = true, hat, beard = 0, scarf, flip, o = 1, shadow = true, stretch = 0, sq = 0, children}) => {
  if (s <= 0.02 || o <= 0) return null;
  const ph = (t * pace + rnd(seed * 3.3)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 5 * go + Math.abs(sn(t, 1.9, rnd(seed))) * 1.8 * (1 - go) + up,
    X = 27 + stretch,
    air = legs ? 0 : 1;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {shadow && legs && <ellipse cy={1} rx={Math.max(8, 46 - up * 0.12)} ry={5} fill="#3a3560" opacity={0.2} />}
      <g transform={`translate(0 ${-46 - bob}) rotate(${rot}) scale(${1 + sq * 0.5} ${1 - sq})`}>
        {[-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            fx = d * X + Math.sin(q) * 10 * go + (air ? d * 3 + sn(t, 0.9, seed + d) * 3 : 0),
            fy = 46 + (rot || air ? -4 : bob) - Math.max(0, Math.cos(q)) * 8 * go - 4,
            A = d < 0 ? arm : arm2 ?? arm,
            hx = d * (X + 36 - 4 * A) + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 6 * go,
            hy = mix(24, -40, A) + sn(t, 0.7, rnd(seed) + d) * 3 * A;
          return (
            <g key={d} strokeLinecap="round" strokeLinejoin="round">
              <path d={`M${d * X} 18L${fx} ${fy}`} stroke={INK} strokeWidth={5} />
              <path d={`M${fx - 7} ${fy + 4}Q${fx - 7} ${fy - 4} ${fx + 1} ${fy - 4}Q${fx + 11} ${fy - 2} ${fx + 11} ${fy + 4}Z`} fill={['#3f97d6', '#ffffff', '#ffd23a', '#8b9bd6'][Math.floor(rnd(seed * 9.7) * 4)]} stroke={INK} strokeWidth={2.2} />
              <path d={`M${d * (X + 18)} 4Q${d * (X + 34)} ${(hy + 8) / 2} ${hx} ${hy}`} stroke={INK} strokeWidth={5} fill="none" />
              <circle cx={hx} cy={hy} r={6} fill="#fff" stroke={INK} strokeWidth={2.2} />
            </g>
          );
        })}
        {[-7, 7].map((b) => (
          <g key={b}>
            <path d={`M${-X} ${b}H${X}`} stroke={INK} strokeWidth={9.5} />
            <path d={`M${-X} ${b}H${X}`} stroke="#ffd9cc" strokeWidth={5} />
          </g>
        ))}
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * X} 0)`}>
            <circle r={21.5} fill="url(#hO)" stroke={INK} strokeWidth={3} />
            <ellipse cx={-8} cy={-13} rx={6.5} ry={3.2} fill="#fff" opacity=".7" transform="rotate(-26 -8 -13)" />
            <LittleFace t={t} feel={feel} lx={lx} ly={ly} seed={seed + (d > 0 ? 0.13 : 0)} />
            {beard > 0 && <path d={`M-14 5Q-15 ${14 + beard * 12} 0 ${16 + beard * 26}Q15 ${14 + beard * 12} 14 5Q7 13 0 12Q-7 13 -14 5Z`} fill="#fff" stroke="#8d98a5" strokeWidth={1.8} />}
            {hat && (
              <g transform={`translate(0 -19) rotate(${d * 10})`} stroke={INK} strokeWidth={2.4} strokeLinejoin="round">
                <path d="M-12 0L0 -28L12 0Z" fill={d < 0 ? '#3f97d6' : '#ffd23a'} />
                <path d="M-8 -9L5 -15M-10 -3L8 -10" stroke="#fff" strokeWidth={3} />
                <circle cy={-29} r={5} fill="#fff" />
              </g>
            )}
            {scarf && <path d="M-17 13Q0 24 17 13" stroke="#3f97d6" strokeWidth={8} fill="none" strokeLinecap="round" />}
          </g>
        ))}
        {children}
      </g>
    </g>
  );
};
/** a pair far away or in a hurry: same shape, few parts */
export const Mini: React.FC<{x: number; y: number; s: number; rot?: number; o?: number}> = ({x, y, s, rot = 0, o = 1}) => (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-27 -7H27M-27 7H27" stroke={INK} strokeWidth={9} />
    <path d="M-27 -7H27M-27 7H27" stroke="#ffd9cc" strokeWidth={4.4} />
    {[-27, 27].map((d) => (
      <g key={d} transform={`translate(${d} 0)`}>
        <circle r={21.5} fill="url(#hO)" stroke={INK} strokeWidth={3.4} />
        <circle cx={-6} cy={-3} r={3.6} fill={INK} />
        <circle cx={7} cy={-3} r={3.6} fill={INK} />
        <path d="M-5 7Q0 11 6 7" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/* ---------------------------------------------------------------- the paper folk: links of one long chain */
const HEX = 'M-29 -34H29L50 0L29 34H-29L-50 0Z';
export const Bead: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; lx?: number; ly?: number; seed?: number; tone?: number; cuff?: number; up?: number; reach?: number; glow?: number}> = ({t, x, y, s = 1, feel = 'calm', lx = 0, ly = 0, seed = 0, tone = 0, cuff = 0, up = 0, reach = 0, glow = 0}) => {
  const sway = sn(t, 3.2, rnd(seed)) * 1.6;
  return (
    <g transform={`translate(${x} ${y - up}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {glow > 0 && <Glow x={0} y={0} r={130} c="#ffe08a" o={glow} />}
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 17} 32Q${d * 20} 48 ${d * 19 + sn(t, 1.7, rnd(seed) + d * 0.2) * 3} 56`} stroke={BROWN} strokeWidth={6} fill="none" />
          <ellipse cx={d * 21 + sn(t, 1.7, rnd(seed) + d * 0.2) * 3} cy={59} rx={10} ry={6} fill="#fff" stroke={BROWN} strokeWidth={2.6} />
        </g>
      ))}
      <g transform={`rotate(${sway})`}>
        {cuff > 0 && <CuffHand t={t} reach={reach} s={cuff} />}
        <path d={HEX} fill={tone > 0 ? mixc('#fbeecb', '#f4cf5a', tone) : 'url(#hBead)'} stroke={BROWN} strokeWidth={5} />
        <path d="M-25 -27H20" stroke="#fff" strokeWidth={5} opacity=".8" />
        <LittleFace t={t} feel={feel} lx={lx} ly={ly} seed={seed + 5} s={1.75} ink="#4a3a30" />
      </g>
    </g>
  );
};
/** the right place to meet: a hand in a gold cuff, held up from the bead */
const CuffHand: React.FC<{t: number; reach?: number; s?: number}> = ({t, reach = 0, s = 1}) => (
  <g transform={`translate(0 -30) scale(${s}) rotate(${sn(t, 2.1) * 3 * (1 - reach)})`} strokeLinejoin="round">
    <path d={`M0 6V${-38 - reach * 12}`} stroke={BROWN} strokeWidth={20} />
    <path d={`M0 6V${-38 - reach * 12}`} stroke="#fbeecb" strokeWidth={12} />
    <g transform={`translate(0 ${-40 - reach * 12})`}>
      <rect x={-17} y={-6} width={34} height={17} rx={5} fill="url(#hGold)" stroke="#8a5f14" strokeWidth={3} />
      <g fill="#fffaf0" stroke={BROWN} strokeWidth={3}>
        {[-12, -4, 4, 12].map((q, i) => (
          <rect key={q} x={q - 4.5} y={-42 - (i % 3 ? 4 : 0)} width={9} height={24} rx={4.5} />
        ))}
        <rect x={12} y={-26} width={9} height={20} rx={4.5} transform="rotate(38 16 -16)" />
        <rect x={-17} y={-28} width={34} height={24} rx={9} />
      </g>
    </g>
  </g>
);
/** where the open hand of a cuffed bead is, above its middle, at s = 1 */
export const HAND = 112;
export const Chain: React.FC<{t: number; x: number; y: number; n: number; gap?: number; s?: number; cuffAt?: number; reach?: number; feel?: (i: number) => Feel; look?: (i: number) => number; ly?: number; up?: (i: number) => number; tone?: (i: number) => number; glow?: (i: number) => number}> = ({t, x, y, n, gap = 118, s = 1, cuffAt = -1, reach = 0, feel, look, ly = 0, up, tone, glow}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[...Array(n - 1)].map((_, i) => {
      const a = up ? up(i) : 0,
        b = up ? up(i + 1) : 0;
      return (
        <g key={i}>
          <path d={`M${i * gap} ${4 - a}L${(i + 1) * gap} ${4 - b}`} stroke={BROWN} strokeWidth={19} />
          <path d={`M${i * gap} ${4 - a}L${(i + 1) * gap} ${4 - b}`} stroke="#fff3d8" strokeWidth={11} />
        </g>
      );
    })}
    {[...Array(n)].map((_, i) => (
      <Bead key={i} t={t} x={i * gap} y={0} seed={i * 1.31} cuff={i === cuffAt ? 1 : 0} reach={reach} feel={feel ? feel(i) : 'calm'} lx={look ? look(i) : 0} ly={ly} up={up ? up(i) : 0} tone={tone ? tone(i) : 0} glow={glow ? glow(i) : 0} />
    ))}
  </g>
);

/* ---------------------------------------------------------------- the hill. It never changes: one start, one finish, one top */
export const XS = 520, XT = 930, XF = 1380, YS = 640, YT = 215, YF = 950, YC = 440;
const over = (x: number, top: number) => (x <= XS ? YS : x >= XF ? YF : x < XT ? mix(YS, top, smooth((x - XS) / (XT - XS))) : mix(top, YF, smooth((x - XT) / (XF - XT))));
/** the height of the ground at x. h = 0 is the smooth slope he believes in, 1 is the truth */
export const hill = (x: number, h = 1) => (h >= 1 ? over(x, YT) : mix(x <= XS ? YS : x >= XF ? YF : mix(YS, YF, smooth((x - XS) / (XF - XS))), over(x, YT), h));
/** the other path: the same start, the same finish, a lower top */
export const low = (x: number) => over(x, YC);
export const slope = (x: number, f: (x: number) => number = hill) => (Math.atan2(f(x + 6) - f(x - 6), 12) * 180) / Math.PI;
/** on the way up: the x at which the ground is y high */
export const xAt = (y: number) => {
  let a = XS, b = XT;
  for (let i = 0; i < 22; i++) {
    const m = (a + b) / 2;
    if (hill(m) > y) a = m;
    else b = m;
  }
  return a;
};
const trace = (f: (x: number) => number, a: number, b: number, step = 15) => {
  let d = `M${a} ${f(a).toFixed(1)}`;
  for (let x = a + step; x <= b; x += step) d += `L${x} ${f(x).toFixed(1)}`;
  return d;
};
export const Land: React.FC<{t: number; h?: number; path?: number; warm?: number; glass?: boolean}> = ({t, h = 1, path = 0, warm = 0}) => {
  const f = (x: number) => hill(x, h),
    top = trace(f, -600, 2560);
  return (
    <g strokeLinejoin="round">
      <path d={`${top}V1700H-600Z`} fill="url(#hLand)" stroke={INK} strokeWidth={6} />
      {/* soft layers inside, so the hill has a body */}
      {[90, 190, 300].map((q, i) => (
        <path key={q} d={trace((x) => mix(f(x), 1100, 0.12 + i * 0.16) + q * 0.7, -600, 2560, 30)} fill="none" stroke="#fff" strokeWidth={10 - i * 2} opacity={0.24} strokeLinecap="round" />
      ))}
      <path d={top} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" transform="translate(0 11)" />
      <path d={top} fill="none" stroke={warm > 0 ? mixc('#a5d268', '#c9d85a', warm) : '#a5d268'} strokeWidth={25} strokeLinecap="round" transform="translate(0 11)" />
      <path d={top} fill="none" stroke="#dff0a0" strokeWidth={7} strokeLinecap="round" transform="translate(0 4)" opacity=".9" />
      {[...Array(46)].map((_, i) => {
        const x = -340 + i * 58 + rnd(i) * 30,
          y = f(x) + 2,
          c = ['#ffffff', '#ffd23a', '#ff9a8a'][i % 3];
        return i % 2 ? (
          <path key={i} d={`M${x - 7} ${y}q-2 -9 -5 -13M${x} ${y}q0 -12 ${sn(t, 2.4, rnd(i)) * 3} -18M${x + 7} ${y}q2 -8 6 -12`} stroke="#5f9a45" strokeWidth={4} fill="none" strokeLinecap="round" />
        ) : (
          <g key={i} transform={`translate(${x} ${y + 12})`}>
            <circle r={5} fill={c} stroke={INK} strokeWidth={1.6} />
          </g>
        );
      })}
      {path > 0 && <LowPath t={t} p={path} />}
    </g>
  );
};
const LowPath: React.FC<{t: number; p: number}> = ({t, p}) => {
  const uid = useUid(),
    d = trace(low, XS - 40, XF + 60, 10);
  return (
    <g>
      <clipPath id={uid}>
        <rect x={XS - 80} y={-200} width={(XF - XS + 200) * p} height={1600} />
      </clipPath>
      <g clipPath={`url(#${uid})`} fill="none" strokeLinecap="round">
        <path d={d} stroke="#6f7fc0" strokeWidth={64} transform="translate(0 32)" opacity=".5" />
        <path d={d} stroke={INK} strokeWidth={42} transform="translate(0 16)" />
        <path d={d} stroke="#ffe9b0" strokeWidth={32} transform="translate(0 16)" />
        <path d={d} stroke="#fffaf0" strokeWidth={9} transform="translate(0 6)" />
        <path d={d} stroke="#f0695a" strokeWidth={6} strokeDasharray="3 24" strokeDashoffset={-t * 40} transform="translate(0 20)" />
      </g>
    </g>
  );
};
/** a runner that does not make it: up to the height its energy allows, and back. q = 0..1 through one try */
export const attempt = (q: number, x0: number, ymax: number) => {
  const xm = xAt(ymax),
    u = cl(q),
    p = u < 0.42 ? 1 - (1 - u / 0.42) ** 1.7 : u < 0.5 ? 1 : 1 - ((u - 0.5) / 0.5) ** 1.9,
    x = mix(x0, xm, p);
  return {x, y: hill(x), up: u < 0.45, roll: u > 0.5 ? (1 - p) * (xm - x0) * -1.25 : 0, top: u > 0.4 && u < 0.52, back: u >= 0.5 && u < 1};
};

/* ---------------------------------------------------------------- the page of homework */
const aG = (x: number) => `C${x + 8} -40 ${x + 36} -46 ${x + 38} -34C${x + 24} -46 ${x + 4} -30 ${x + 6} -12C${x + 8} 4 ${x + 30} 0 ${x + 38} -32C${x + 36} -10 ${x + 38} 2 ${x + 48} 0C${x + 54} -2 ${x + 58} -8 ${x + 62} -12`;
const NAME = `M-8 -34C-24 -2 18 6 40 -40C50 -62 58 -84 68 -96C66 -60 70 -20 86 -2C92 2 98 -4 104 -12${aG(104)}C172 -20 176 -30 178 -42C184 -32 194 -34 204 -37C196 -20 196 2 208 0C216 -2 220 -8 226 -12${aG(226)}C294 -24 296 -34 302 -37C308 -24 308 -6 316 0C328 -8 332 -26 330 -42C336 -33 346 -33 356 -38C408 -58 400 12 322 22C250 36 130 18 44 30C10 35 0 46 18 50`;
const CURL = 'M18 50C50 60 70 34 48 30C30 28 30 52 62 56C90 60 110 48 128 44';
/** his name in his best handwriting, 440 wide. p = how much is written; curl = the one more curl */
export const Name: React.FC<{x: number; y: number; s: number; p?: number; curl?: number; c?: string}> = ({x, y, s, p = 1, curl = 0, c = '#2a4fa0'}) => (
  <g transform={`translate(${x + 14 * s} ${y}) scale(${s * 1.08}) rotate(-3)`} fill="none" stroke={c} strokeWidth={6.2} strokeLinecap="round" strokeLinejoin="round">
    {p > 0 && <path d={NAME} pathLength={1} strokeDasharray="1.01 1.01" strokeDashoffset={1.01 * (1 - p)} />}
    {p > 0.32 && <path d="M30 -38C50 -48 72 -46 92 -38" />}
    {curl > 0 && <path d={CURL} pathLength={1} strokeDasharray="1.01 1.01" strokeDashoffset={1.01 * (1 - curl)} />}
  </g>
);
/** a line of handwriting that nobody can read, w wide, starting at 0,0 */
export const scribble = (seed: number, w: number, h = 7) => {
  let d = '',
    x = 0,
    i = 0;
  while (x < w - 12) {
    const n = 2 + Math.floor(rnd(seed * 7 + i) * 4);
    d += `M${x} 0`;
    for (let k = 0; k < n && x < w - 6; k++) {
      const q = h * (0.7 + 0.8 * rnd(seed * 3 + i * 5 + k));
      d += `q3 ${-q} 5 ${-q * 0.3}t5 ${q * 0.3}`;
      x += 10;
    }
    x += 9;
    i++;
  }
  return d;
};
/** text = how many of its 7 lines are written (0..7); eye 0 = asleep */
export const Page: React.FC<{
  t: number; x: number; y: number; h?: number; a?: number; eye?: number; lx?: number; ly?: number; feel?: Feel; name?: number; curl?: number; title?: number; under?: number; text?: number; stand?: boolean; sq?: number; snore?: boolean; tone?: number; seed?: number; arms?: any;
}> = ({t, x, y, h = 300, a = 0, eye = 0, lx = 0, ly = 0, feel, name = 1, curl = 0, title = 1, under = 0, text = 0, stand, sq = 0, snore, tone = 0, seed = 1, arms}) => {
  const k = h / 300,
    br = sn(t, 2.6, seed) * (eye > 0.5 ? 0.004 : 0.013),
    f: Feel = eye <= 0.12 ? 'sleep' : feel || 'calm';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k * (1 + sq * 0.5 - br)} ${k * (1 - sq + br)})`} stroke="none" strokeLinejoin="round" strokeLinecap="round">
      {stand && (
        <g stroke={INK} strokeWidth={3.4}>
          <path d="M-70 -250L-98 -8M70 -250L98 -8" stroke={INK} strokeWidth={15} />
          <path d="M-70 -250L-98 -8M70 -250L98 -8" stroke="#dca765" strokeWidth={8.5} />
        </g>
      )}
      {arms}
      <path d="M-108 0V-296H78L108 -266V0Z" fill={tone > 0 ? mixc('#ffffff', '#f6e2a2', tone) : 'url(#hPaper)'} stroke={INK} strokeWidth={4.4} />
      <path d="M78 -296V-266H108Z" fill="#d6e0ee" stroke={INK} strokeWidth={3.4} />
      {[-206, -184, -162, -140, -118, -52, -30, -10].map((q) => (
        <path key={q} d={`M-96 ${q}H96`} stroke="#c9dcf2" strokeWidth={2} />
      ))}
      <path d="M-80 -290V-6" stroke="#f7b8ae" strokeWidth={2} />
      {title > 0 && (
        <text x={-70} y={-263} fontFamily={fontFamily} fontWeight={700} fontSize={15} fill="#2a4fa0" transform="skewX(-10) translate(-46 0)" opacity={title}>
          Chemical Kinetics
        </text>
      )}
      {under > 0 && <path d={`M-70 -254h${mix(0, 138, under)}`} stroke="#f0695a" strokeWidth={3} />}
      <Name x={-68} y={-222} s={0.32} p={name} curl={curl} />
      {text > 0 &&
        [-206, -184, -162, -140, -118, -52, -30].map((q, i) => (i < text ? <path key={q} d={scribble(i + seed, mix(0, 164 - (i % 3) * 14, cl(text - i)))} transform={`translate(-70 ${q - 3})`} stroke="#35508f" strokeWidth={2.4} fill="none" /> : null))}
      <g transform="translate(0 -84)">
        <ellipse cx={-34} cy={9} rx={9} ry={5} fill="#f0695a" opacity=".3" />
        <ellipse cx={34} cy={9} rx={9} ry={5} fill="#f0695a" opacity=".3" />
        <LittleFace t={t} feel={f} lx={lx} ly={ly} seed={seed + 3} s={2.3} />
      </g>
      {stand && <rect x={-116} y={-13} width={232} height={18} rx={6} fill="url(#hWood)" stroke={INK} strokeWidth={3.6} />}
      {snore &&
        eye <= 0.12 &&
        [0, 1, 2].map((i) => {
          const q = (t * 0.36 + i / 3) % 1;
          return (
            <Txt key={i} x={96 + q * 62 + sn(t, 1.9, i * 0.3) * 6} y={-120 - q * 130} s={22 + q * 26} c="#5b7fc0" o={Math.sin(q * Math.PI)}>
              z
            </Txt>
          );
        })}
    </g>
  );
};

/* ---------------------------------------------------------------- props */
const box = {stroke: INK, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
/** the tip is at x, y; a = 0 stands upright on its tip */
export const Pencil: React.FC<{x: number; y: number; a?: number; l?: number; w?: number; c?: string}> = ({x, y, a = 0, l = 200, w = 16, c = '#ffd23a'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} {...box} strokeWidth={w * 0.2}>
    <path d={`M0 0L${-w / 2} ${-w * 1.7}H${w / 2}Z`} fill="#f7dcb0" />
    <path d={`M0 0L${-w * 0.17} ${-w * 0.6}H${w * 0.17}Z`} fill={INK} />
    <rect x={-w / 2} y={-l + w * 1.4} width={w} height={l - w * 3.1} fill={c} />
    <rect x={-w * 0.1} y={-l + w * 1.4} width={w * 0.26} height={l - w * 3.1} fill="#fff" opacity=".45" stroke="none" />
    <rect x={-w / 2} y={-l + w * 0.8} width={w} height={w * 0.7} fill="url(#hSteel)" />
    <rect x={-w / 2} y={-l} width={w} height={w * 0.9} rx={w * 0.3} fill="#f58a8a" />
  </g>
);
export const Glass: React.FC<{x: number; y: number; h?: number; level?: number; children?: any}> = ({x, y, h = 130, level = 0.78, children}) => {
  const w = h * 0.62,
    b = w * 0.4,
    T = w * 0.5,
    ly = -h * level,
    lw = mix(b, T, level) - h * 0.035;
  return (
    <g transform={`translate(${x} ${y})`} {...box} strokeWidth={Math.min(9, h * 0.03)}>
      <ellipse cy={2} rx={b * 1.3} ry={h * 0.045} fill="#3a3560" opacity=".18" stroke="none" />
      <path d={`M${-T} ${-h}L${-b} 0H${b}L${T} ${-h}Z`} fill="#dff2fb" fillOpacity=".55" stroke="none" />
      {level > 0 && <path d={`M${-lw} ${ly}L${-b + h * 0.03} ${-h * 0.04}H${b - h * 0.03}L${lw} ${ly}Q0 ${ly + h * 0.05} ${-lw} ${ly}Z`} fill="url(#hMilk)" stroke="none" />}
      {level > 0 && <ellipse cy={ly} rx={lw} ry={h * 0.035} fill="#fff" stroke="#d9d4c6" strokeWidth={h * 0.012} />}
      {level <= 0.03 && <path d={`M${-b * 0.8} ${-h * 0.05}Q0 ${-h * 0.11} ${b * 0.8} ${-h * 0.05}`} stroke="#fff" strokeWidth={h * 0.04} fill="none" />}
      {children}
      <path d={`M${-T} ${-h}L${-b} 0H${b}L${T} ${-h}`} fill="none" />
      <ellipse cy={-h} rx={T} ry={h * 0.045} fill="none" />
      <path d={`M${T * 0.62} ${-h * 0.88}L${b * 0.68} ${-h * 0.16}`} stroke="#fff" strokeWidth={h * 0.04} opacity=".8" />
    </g>
  );
};
export const Phone: React.FC<{x: number; y: number; a?: number; h?: number; on?: number; flat?: number}> = ({x, y, a = 0, h = 110, on = 1, flat = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(1 ${1 - flat * 0.72})`} {...box} strokeWidth={h * 0.036}>
    <rect x={-h * 0.26} y={-h / 2} width={h * 0.52} height={h} rx={h * 0.08} fill={INK} />
    <rect x={-h * 0.21} y={-h * 0.43} width={h * 0.42} height={h * 0.86} rx={h * 0.04} fill={mixc('#52627e', '#aee3ff', on)} stroke="none" />
    {on > 0.3 && (
      <g stroke="none" opacity={on}>
        <circle cx={-h * 0.07} cy={-h * 0.16} r={h * 0.075} fill="#f0695a" />
        <circle cx={h * 0.09} cy={h * 0.02} r={h * 0.06} fill="#ffd23a" />
        <rect x={-h * 0.14} y={h * 0.16} width={h * 0.28} height={h * 0.07} rx={h * 0.03} fill="#fff" />
      </g>
    )}
  </g>
);
/** an open book lying on the desk. open 0..1 */
export const Book: React.FC<{x: number; y: number; w?: number; open?: number; glow?: number}> = ({x, y, w = 300, open = 1, glow = 0}) => {
  const q = w / 300;
  return (
    <g transform={`translate(${x} ${y}) scale(${q})`} {...box}>
      {open < 0.08 ? (
        <g>
          <path d="M-20 -14L128 -14L142 14H-8Z" fill="#3f97d6" />
          <path d="M-8 14H142V26H-8Z" fill="#fffaf0" />
          <path d="M-8 26H142" />
        </g>
      ) : (
        <g>
          {glow > 0 && (
            <g stroke="none">
              <Glow x={0} y={-10} r={230} c="#fff0a8" o={glow} />
            </g>
          )}
          <path d="M-156 22L-128 -28Q-60 -44 0 -26Q60 -44 128 -28L156 22Q70 4 0 26Q-70 4 -156 22Z" fill="#3f97d6" />
          <path d="M-146 12L-121 -34Q-58 -48 0 -30V18Q-66 -4 -146 12Z" fill="#fffdf6" />
          <path d={`M0 -30Q${58 * open} ${-48 - 90 * Math.sin(open * Math.PI)} ${121 * open} ${-34 - 60 * Math.sin(open * Math.PI)}L${146 * open} 12Q${66 * open} -4 0 18Z`} fill="#fffdf6" />
          {open > 0.9 && (
            <g stroke="#9db4d6" strokeWidth={3} fill="none">
              <path d="M-112 -24Q-62 -34 -16 -21M-118 -12Q-66 -23 -14 -9M-124 0Q-70 -12 -12 4M16 -21Q40 -30 62 -30M14 -9Q38 -18 62 -19" />
              <path d="M72 -4Q88 -44 98 -30T128 -4" stroke="#f0695a" strokeWidth={4} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};
export const Clock: React.FC<{t: number; x: number; y: number; r?: number; h: number; ring?: number; smile?: boolean}> = ({t, x, y, r = 56, h, ring = 0}) => (
  <g transform={`translate(${x + Math.sin(t * 70) * 3 * ring} ${y - r * 1.12}) rotate(${Math.sin(t * 58) * 4 * ring}) scale(${r / 56})`} {...box}>
    <path d="M-30 44L-42 62M30 44L42 62" strokeWidth={11} />
    {[-1, 1].map((d) => (
      <path key={d} d="M-22 0A22 22 0 0 1 22 0Z" transform={`translate(${d * 32} -46) rotate(${d * 34})`} fill="url(#hGold)" />
    ))}
    <circle r={56} fill="url(#hRed)" />
    <circle r={43} fill="#fffdf6" strokeWidth={3} />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={i % 3 ? -1.5 : -2.5} y={-39} width={i % 3 ? 3 : 5} height={i % 3 ? 5 : 9} rx={1.5} fill={INK} stroke="none" transform={`rotate(${i * 30})`} />
    ))}
    <path d="M0 4V-22" strokeWidth={6.5} transform={`rotate(${h * 30})`} />
    <path d="M0 6V-33" strokeWidth={4} stroke="#3f97d6" transform={`rotate(${h * 360})`} />
    <circle r={4.5} fill={INK} stroke="none" />
  </g>
);
/** the most patient person in the film. eye 0 = shut */
export const Alarm: React.FC<{t: number; x: number; y: number; s?: number; eye?: number; one?: boolean; lx?: number; ly?: number; shake?: number; smile?: number}> = ({t, x, y, s = 1, eye = 0, one, lx = 0, ly = 0.6, shake = 0, smile = 0}) => (
  <g transform={`translate(${x + Math.sin(t * 9) * 11 * shake * s} ${y}) scale(${s})`} {...box}>
    <path d="M-34 -30H34V-8H-34Z" fill="url(#hSteel)" />
    <path d="M-62 -10H62Q60 40 0 42Q-60 40 -62 -10Z" fill="url(#hPaper)" />
    <path d="M-48 6H-34M34 6H48M-44 16H-32M32 16H44" strokeWidth={3} stroke="#9fb0c4" />
    <circle cx={0} cy={-2} r={4} fill={sn(t, 2.2) > -0.2 ? '#4fd07a' : '#a9d8b8'} strokeWidth={2} />
    <g transform="translate(0 14)">
      {[-1, 1].map((d) => {
        const e = one && d < 0 ? 0 : eye;
        return e < 0.15 ? (
          <path key={d} d={`M${d * 13 - 7} 0q7 5 14 0`} strokeWidth={3} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d * 13} rx={8} ry={9 * e} fill="#fff" strokeWidth={2.4} />
            <circle cx={d * 13 + lx * 3} cy={ly * 3 * e} r={4 * Math.min(1, e + 0.2)} fill={INK} stroke="none" />
          </g>
        );
      })}
      <path d={`M-6 ${15}Q0 ${15 + smile * 8} 6 15`} strokeWidth={3} fill="none" />
    </g>
  </g>
);
export const Extinguisher: React.FC<{x: number; y: number; h?: number; a?: number; phones?: number}> = ({x, y, h = 230, a = 0, phones = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${h / 230})`} {...box}>
    <ellipse cy={2} rx={48} ry={7} fill="#3a3560" opacity=".2" stroke="none" />
    <path d="M14 -186Q64 -196 58 -120Q56 -80 48 -66" fill="none" strokeWidth={13} />
    <path d="M42 -76L62 -72L58 -40H40Z" fill="#3d4a66" />
    <path d="M-38 0V-138Q-38 -168 0 -168Q38 -168 38 -138V0Q0 8 -38 0Z" fill="url(#hRed)" />
    <path d="M-26 -132V-22" stroke="#ffc4b8" strokeWidth={8} opacity=".8" />
    <rect x={-38} y={-104} width={76} height={44} fill="#fffaf0" />
    <path d="M-22 -90H22M-22 -76H8" stroke="#9fb0c4" strokeWidth={4} />
    <rect x={-13} y={-190} width={26} height={24} fill="url(#hSteel)" />
    <path d="M-6 -192L-44 -212M-6 -190L-46 -190" strokeWidth={9} />
    <circle cx={2} cy={-178} r={8} fill="#fffaf0" strokeWidth={3} />
    {phones > 0 && (
      <g transform={`translate(0 ${mix(-60, 0, phones)})`} opacity={cl(phones * 2)}>
        <path d="M-46 -140A48 52 0 0 1 46 -140" fill="none" stroke="#3f97d6" strokeWidth={9} />
        <rect x={-58} y={-150} width={22} height={40} rx={9} fill="#3f97d6" />
        <rect x={36} y={-150} width={22} height={40} rx={9} fill="#3f97d6" />
      </g>
    )}
  </g>
);
/** a snail, for the question "how fast?" */
export const Snail: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; c?: string; feel?: Feel; pace?: number}> = ({t, x, y, s = 1, flip, c = 'url(#hBlue)', feel = 'keen', pace = 0.8}) => {
  const st = 1 + sn(t, pace) * 0.07;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} {...box}>
      <ellipse cy={2} rx={100} ry={7} fill="#3a3560" opacity=".18" stroke="none" />
      <g transform={`scale(${st} ${2 - st})`}>
        <path d="M-104 0Q-92 -18 -50 -20H30Q46 -24 48 -58Q54 -88 82 -86Q110 -80 106 -48Q100 -10 66 0Z" fill="#ffe6a6" />
        {[66, 92].map((q, i) => (
          <g key={q} transform={`translate(${q} -82) rotate(${(i ? 14 : -8) + sn(t, 1.7, i * 0.3) * 6})`}>
            <path d="M0 0V-26" strokeWidth={6} />
            <circle cy={-30} r={7} fill="#ffe6a6" />
          </g>
        ))}
        <g transform="translate(80 -56)">
          <LittleFace t={t} feel={feel} lx={0.7} seed={s * 3} s={1.4} />
        </g>
      </g>
      <g transform={`translate(-20 -60) rotate(${sn(t, pace, 0.2) * 4})`}>
        <circle r={54} fill={c} />
        <path d="M32 6A32 32 0 1 1 4 -28A24 24 0 1 1 -17 2A14 14 0 0 1 8 8" stroke="#fff" strokeWidth={8} fill="none" opacity=".85" />
      </g>
    </g>
  );
};
export const Gift: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...box} strokeWidth={3}>
    <rect x={-24} y={-40} width={48} height={40} rx={4} fill="url(#hBlue)" />
    <rect x={-28} y={-48} width={56} height={14} rx={4} fill="#6db7e6" />
    <path d="M0 -48V0" stroke={SUN} strokeWidth={8} />
    <path d="M0 -48Q-24 -72 -20 -52Q-14 -46 0 -48Q24 -72 20 -52Q14 -46 0 -48Z" fill={SUN} />
  </g>
);
/** his school bag, standing on x, y */
export const Bag: React.FC<{x: number; y: number; s?: number; flap?: number; a?: number; children?: any}> = ({x, y, s = 1, flap = 0, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...box}>
    <path d="M-70 -150Q-60 -236 0 -236Q60 -236 70 -150" fill="none" strokeWidth={15} />
    <path d="M-70 -150Q-60 -236 0 -236Q60 -236 70 -150" fill="none" stroke="#f3dcae" strokeWidth={8} />
    {flap > 0.5 && <path d="M-112 -140Q0 -156 112 -140L104 -206Q0 -232 -104 -206Z" fill="#c9483c" />}
    <path d="M-104 -160Q0 -178 104 -160V-120H-104Z" fill="#a5452f" />
    {children}
    <path d="M-112 -150L-104 -8Q0 8 104 -8L112 -150Q0 -132 -112 -150Z" fill="url(#hRed)" />
    <path d="M-92 -120L-88 -28" stroke="#ffc4b8" strokeWidth={7} opacity=".8" />
    <path d="M-66 -92Q0 -80 66 -92L60 -20Q0 -10 -60 -20Z" fill="#f27a6a" />
    <path d="M-50 -72Q0 -62 50 -72" stroke="#fff0b0" strokeWidth={6} fill="none" />
    <circle cx={44} cy={-62} r={6} fill="#f6c445" strokeWidth={3} />
  </g>
);
export const Thermometer: React.FC<{x: number; y: number; h?: number; v: number}> = ({x, y, h = 420, v}) => {
  const q = h / 420,
    top = (n: number) => -110 - n * 13; // one mark = one degree
  return (
    <g transform={`translate(${x} ${y}) scale(${q})`} {...box}>
      <rect x={-66} y={-420} width={132} height={430} rx={40} fill="#fffaf0" />
      <rect x={-17} y={-392} width={34} height={330} rx={17} fill="#e4f1fa" strokeWidth={3.4} />
      <circle cy={-46} r={34} fill="#ea5a4c" />
      <rect x={-9} y={top(v)} width={18} height={-60 - top(v)} rx={8} fill="#ea5a4c" stroke="none" />
      <ellipse cx={-11} cy={-56} rx={7} ry={10} fill="#fff" opacity=".7" stroke="none" />
      {[...Array(21)].map((_, i) => (
        <path key={i} d={`M22 ${top(i)}h${i % 5 ? 12 : 24}`} strokeWidth={i % 5 ? 2.4 : 4} />
      ))}
    </g>
  );
};
/** deck chair for those who arrive early */
export const Deck: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#3f97d6'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...box}>
    <path d="M-50 0L36 -74M44 0L-34 -58" strokeWidth={9} />
    <path d="M-50 0L36 -74M44 0L-34 -58" stroke="#dca765" strokeWidth={4.5} />
    <path d="M-52 -66Q-8 -14 44 -26" stroke={INK} strokeWidth={17} fill="none" />
    <path d="M-52 -66Q-8 -14 44 -26" stroke={c} strokeWidth={10} fill="none" />
  </g>
);
export const Flag: React.FC<{t: number; x: number; y: number; h?: number; c?: string; ch?: string}> = ({t, x, y, h = 150, c = CORAL}) => (
  <g transform={`translate(${x} ${y})`} {...box}>
    <path d={`M0 0V${-h}`} strokeWidth={9} />
    <path d={`M4 ${-h}Q34 ${-h - 12 + sn(t, 1.3) * 7} 58 ${-h + 4}T104 ${-h + 6 + sn(t, 1.3, 0.3) * 6}V${-h + 58}Q82 ${-h + 66 + sn(t, 1.3, 0.2) * 6} 54 ${-h + 56}T4 ${-h + 56}Z`} fill={c} />
  </g>
);
/** one of the bacteria that turn milk sour, in an apron */
export const Bug: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; seed?: number; busy?: number; scarf?: boolean; flip?: boolean; plate?: boolean; file?: boolean}> = ({t, x, y, s = 1, feel = 'keen', seed = 0, busy = 1, scarf, flip, plate, file}) => {
  const w = sn(t, mix(5, 0.42, busy), rnd(seed)),
    v = sn(t, mix(6, 0.36, busy), rnd(seed * 3));
  return (
    <g transform={`translate(${x} ${y - Math.abs(w) * 7 * busy}) scale(${flip ? -s : s} ${s}) rotate(${w * 6 * busy})`} {...box} strokeWidth={3.2}>
      <path d={`M-16 34L${-18 + v * 8 * busy} 50M16 34L${18 - v * 8 * busy} 50`} strokeWidth={5} />
      <path d={`M-24 4Q-44 ${6 + v * 10} ${-46} ${-14 + v * 16}`} strokeWidth={5} fill="none" />
      <path d={`M24 4Q46 ${4 - v * 8} 50 ${-12 - v * 14 * busy}`} strokeWidth={5} fill="none" />
      <rect x={-27} y={-40} width={54} height={78} rx={27} fill={['#8fd6c2', '#a9c8f5', '#ffc78f', '#d9b8f0'][Math.floor(rnd(seed * 5.7) * 4)]} />
      <path d="M-20 6H20V26Q18 36 0 37Q-18 36 -20 26Z" fill="#fff" strokeWidth={2.6} />
      <ellipse cx={-13} cy={-29} rx={6} ry={4} fill="#fff" opacity=".7" stroke="none" transform="rotate(-30 -13 -29)" />
      <g transform="translate(0 -14)">
        <LittleFace t={t} feel={feel} lx={0.5} seed={seed} s={1.12} />
      </g>
      {scarf && <path d="M-25 2Q0 14 25 2M14 8L22 28" stroke="#ea5a4c" strokeWidth={9} fill="none" />}
      {!scarf && <path d="M-15 -39Q-22 -58 -6 -56Q0 -68 9 -56Q24 -56 15 -39Z" fill="#fff" strokeWidth={2.8} />}
      {plate && (
        <g transform={`translate(${52} ${-20 - v * 14 * busy})`}>
          <ellipse rx={20} ry={6} fill="#fff" />
          <circle cx={0} cy={-8} r={7} fill="#ffd23a" strokeWidth={2.4} />
        </g>
      )}
      {file && <path d={`M${40 + w * 7} -22L${66 + w * 7} -12`} stroke="#c6d2dc" strokeWidth={6} />}
    </g>
  );
};
/** a diamond that is worried about its age. grey 0..1 */
export const Diamond: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; ly?: number; feel?: Feel}> = ({t, x, y, s = 1, lx = 0, ly = 0, feel = 'sad'}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.7) * 2})`} {...box} strokeWidth={4.5}>
    <path d="M-74 -128H74L112 -78L0 0L-112 -78Z" fill="#c9efff" />
    <path d="M-74 -128L-46 -78L0 -128L46 -78L74 -128Z" fill="#f2fcff" />
    <path d="M-112 -78H-46L0 0Z" fill="#a5defa" />
    <path d="M112 -78H46L0 0Z" fill="#8fcdf0" />
    <path d="M-46 -78H46L0 0Z" fill="#d9f5ff" />
    <g transform="translate(0 -70)">
      <LittleFace t={t} feel={feel} lx={lx} ly={ly} seed={2} s={2.4} />
    </g>
    <g stroke="none">
      <Spark x={-84} y={-122} r={24 * Math.abs(sn(t, 1.9))} c="#fff" />
      <Spark x={92} y={-92} r={20 * Math.abs(sn(t, 2.3, 0.3))} c="#fff" />
    </g>
  </g>
);
/** one atom on its own */
export const Atom: React.FC<{k: 'C' | 'H' | 'O'; x: number; y: number; s?: number}> = ({k, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={{C: 25, H: 15, O: 22}[k]} fill={`url(#h${k})`} stroke={INK} strokeWidth={3} />
    <ellipse cx={-6} cy={-9} rx={5} ry={2.8} fill="#fff" opacity=".75" transform="rotate(-26 -6 -9)" />
  </g>
);
/** a card with a drawing on it; turn 0 = back, 1 = front */
export const Card: React.FC<{x: number; y: number; w: number; h: number; turn: number; a?: number; s?: number; c?: string; children?: any}> = ({x, y, w, h, turn, a = 0, s = 1, c = '#3f97d6', children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * Math.max(0.02, Math.abs(Math.cos(turn * Math.PI)))} ${s})`} {...box} strokeWidth={6}>
    <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={34} fill="#3a3560" opacity=".16" stroke="none" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill={turn > 0.5 ? '#ffffff' : c} />
    {turn > 0.5 ? (
      children
    ) : (
      <g stroke="#ffffff" opacity=".55" strokeWidth={8} fill="none">
        <rect x={-w / 2 + 28} y={-h / 2 + 28} width={w - 56} height={h - 56} rx={20} />
        <path d="M-34 -30Q-30 -76 6 -74Q46 -70 40 -30Q34 -2 4 10V34M4 66V68" strokeWidth={18} />
      </g>
    )}
  </g>
);

/* ---------------------------------------------------------------- the study, with everything that stands on the desk */
/** where his page stands on the desk */
export const PX = 600, PY = 1034;
export const Study: React.FC<{
  t: number; v: View; day?: boolean; blur?: boolean; hour?: number; ring?: number; clock?: boolean; ext?: number; extX?: number; phones?: number; alarm?: any; page?: any; behind?: any; children?: any;
}> = ({t, v, day, blur, hour = 11, ring = 0, clock = true, ext = 0, extX = 1318, phones = 0, alarm, page, behind, children}) => (
  <g>
    <Place id={day ? 'morning' : blur ? 'study_blur' : 'study'} v={v} d={1}>
      {!day && <rect x={-100} y={-60} width={2120} height={1200} fill="#fff3d6" opacity={0.2} />}
      {!day && <rect x={412} y={256} width={1092} height={584} fill="#a9d0ff" opacity={0.2} />}
      {!day && !blur && [[960, 60, 420], [745, 10, 200], [1180, 10, 200]].map(([x, y, r], i) => <Glow key={i} x={x} y={y} r={r + sn(t, 3, i * 0.3) * 8} c="#fff6dc" o={0.75} />)}
      {!day && !blur && [[546, 575], [762, 700], [1062, 690], [1168, 640], [1420, 610], [1008, 815], [640, 780]].map(([x, y], i) => <Glow key={'w' + i} x={x} y={y} r={26 + sn(t, 1.3 + i * 0.2, i * 0.23) * 9} c="#ffe08a" o={0.7} />)}
      {behind}
      {!blur && clock && <Clock t={t} x={1190} y={1026} h={hour} ring={ring} />}
      {!blur && ext > 0 && <Extinguisher x={extX} y={mix(1330, 1034, ext)} phones={phones} />}
      {!blur && (alarm || <Alarm t={t} x={1390} y={64} />)}
      {page}
      {children}
    </Place>
  </g>
);
/** places in the room where a pair of oxygen can stand, on the painting */
export const SPOTS: P[] = [[690, 212], [1100, 212], [430, 212], [1330, 212], [860, 212], [1500, 212], [210, 306], [1880, 966], [1660 + 60, 526], [190, 744], [1290, 878], [1150, 878], [240, 966], [1010, 212], [1790, 306], [560, 212]];
