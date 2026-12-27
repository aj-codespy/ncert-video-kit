// The cast and props of this film. People and places are painted (pictures.json); faces, food, ships, camels and maps are drawn here so they can act.
import React from 'react';
import {Face, Pic, Place, Txt, Layer, back, blink, cl, eio, fontFamily, kf, mix, mixc, pr, rnd, sn, type Mood, type P, type View} from '@kit';
import {LAND} from './world';

export const OUT = '#4a2410'; // the warm dark outline of food and wooden things
export const NAVY = '#17364a';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** colours that shade the drawn things; one <Paint/> in every scene */
const G: React.FC<{id: string; s: [number, string][]; r?: boolean; h?: boolean}> = ({id, s, r, h}) =>
  r ? (
    <radialGradient id={id} cx=".36" cy=".28" r=".85">
      {s.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </radialGradient>
  ) : (
    <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>
      {s.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </linearGradient>
  );
export const Paint: React.FC = () => (
  <defs>
    <G id="qGold" r s={[[0, '#ffe08a'], [0.45, '#f6b33f'], [1, '#cf7a1e']]} />
    <G id="qPale" r s={[[0, '#fff8e6'], [0.5, '#efdcb4'], [1, '#cdb184']]} />
    <G id="qPotato" r s={[[0, '#f2cf94'], [0.5, '#d9a763'], [1, '#a87238']]} />
    <G id="qChilli" r s={[[0, '#b4e86a'], [0.45, '#5cb63a'], [1, '#2c7d2a']]} />
    <G id="qTomato" r s={[[0, '#ff9d7d'], [0.45, '#ee4b36'], [1, '#b42318']]} />
    <G id="qMaize" r s={[[0, '#fff09a'], [0.5, '#fdcb35'], [1, '#dd9414']]} />
    <G id="qNut" r s={[[0, '#f8dfae'], [0.5, '#dfb272'], [1, '#b17a3c']]} />
    <G id="qPepper" r s={[[0, '#8d766c'], [0.5, '#594640'], [1, '#382a28']]} />
    <G id="qCup" r s={[[0, '#ffffff'], [0.6, '#f3f1ee'], [1, '#c9d4dc']]} />
    <radialGradient id="qSmoke">
      <stop offset="0" stopColor="#dfe6ea" stopOpacity={0.95} />
      <stop offset="0.6" stopColor="#c4ced6" stopOpacity={0.6} />
      <stop offset="1" stopColor="#c4ced6" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="qPuff">
      <stop offset="0" stopColor="#fff" stopOpacity="1" />
      <stop offset=".55" stopColor="#fff" stopOpacity=".75" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
    <G id="qLeaf" s={[[0, '#8ed45a'], [1, '#3b8f38']]} />
    <G id="qCap" s={[[0, '#5fb9c6'], [1, '#2f8b9e']]} />
    <G id="qBrass" s={[[0, '#fff0b0'], [0.5, '#e6ab3a'], [1, '#a66c17']]} />
    <G id="qWood" s={[[0, '#d99a5b'], [0.5, '#b06f36'], [1, '#7d4720']]} />
    <G id="qHull" s={[[0, '#c98a4e'], [0.6, '#99602f'], [1, '#6b3d1b']]} />
    <G id="qReed" s={[[0, '#eac77a'], [0.6, '#c9973f'], [1, '#94682a']]} />
    <G id="qSail" h s={[[0, '#fffdf4'], [0.6, '#f6ead0'], [1, '#dcc7a0']]} />
    <G id="qSteel" s={[[0, '#fbfdff'], [0.45, '#cddae1'], [0.6, '#a5b7c1'], [1, '#dde7ec']]} />
    <G id="qMarble" s={[[0, '#fffdf8'], [1, '#efe4d2']]} />
    <G id="qSlab" s={[[0, '#fff9ee'], [1, '#e6d6bd']]} />
    <G id="qPaper" s={[[0, '#fffef8'], [1, '#f7eeda']]} />
    <G id="qSea" s={[[0, '#c6ecef'], [1, '#a6dfe6']]} />
    <G id="qLand" s={[[0, '#fff6dc'], [1, '#f3dfb0']]} />
    <G id="qCamel" s={[[0, '#e9bf84'], [0.6, '#cf9a58'], [1, '#a87238']]} />
    <G id="qRoll" s={[[0, '#d9c190'], [0.35, '#fffaf0'], [1, '#c4a566']]} h />
    <G id="qSky" s={[[0, '#6dbcec'], [1, '#e3f6fd']]} />
    <G id="qClay" h s={[[0, '#e79a6a'], [0.5, '#cc6f40'], [1, '#94431f']]} />
  </defs>
);

/* ---------- people ---------- */
export type Feel = 'calm' | 'warm' | 'stern' | 'doubt' | 'shock' | 'sad' | 'soft' | 'joy' | 'chew';
type Look = {c: P; g: number; turn: -1 | 0 | 1; tilt?: number; side?: boolean; ear?: P; skin: string; hair: string; lip: string; man?: boolean; mouth?: [number, number, number, number]};
const OFF = {skin: '#c98a59', hair: '#2a2523', lip: '#a5463f'};
const LOOK = {
  ask: {c: [394, 134], g: 24, turn: -1, ear: [476, 132], ...OFF},
  point: {c: [444, 136], g: 24, turn: -1, ear: [525, 132], ...OFF},
  read: {c: [343, 146], g: 24, turn: -1, tilt: -7, ear: [428, 134], ...OFF},
  lunch: {c: [230, 134], g: 24, turn: -1, ear: [311, 134], ...OFF},
  thump: {c: [80, 150], g: 24, turn: -1, tilt: -13, ear: [160, 128], ...OFF},
  quiet: {c: [189, 146], g: 28, turn: 0, ear: [262, 142], ...OFF},
  stamp: {c: [296, 224], g: 28, turn: 0, ear: [364, 224], ...OFF},
  girl: {c: [350, 130], g: 23, turn: 1, skin: '#d69864', hair: '#231f1f', lip: '#c05a50'},
  stands: {c: [248, 144], g: 29, turn: 0, skin: '#c27d54', hair: '#231f1f', lip: '#9c4a3e'},
  trader: {c: [397, 160], g: 24, turn: 1, side: true, man: true, skin: '#d99c6c', hair: '#33231c', lip: '#9a5848', mouth: [399, 222, 415, 218]},
  monk: {c: [351, 122], g: 24, turn: 1, side: true, man: true, skin: '#dea473', hair: '#6b4c3a', lip: '#a8604a', mouth: [347, 177, 372, 174]},
  farmer: {c: [482, 146], g: 24, turn: 1, side: true, tilt: 14, skin: '#c27c58', hair: '#231f1f', lip: '#96463c', mouth: [462, 212, 482, 207]},
} satisfies Record<string, Look>;
export type Who = keyof typeof LOOK;
const FEEL: Record<Feel, {b: number; ba: number; lid: number; m: number; open?: number; happy?: boolean}> = {
  calm: {b: 0, ba: 0, lid: 0.18, m: 4},
  warm: {b: 3, ba: 2, lid: 0.16, m: 9},
  stern: {b: -3, ba: -7, lid: 0.3, m: -2},
  doubt: {b: 1, ba: -4, lid: 0.36, m: 0},
  shock: {b: 9, ba: 3, lid: 0, m: 0, open: 1},
  sad: {b: 1, ba: 9, lid: 0.34, m: -5},
  soft: {b: 2, ba: 7, lid: 0.26, m: 2},
  joy: {b: 6, ba: 3, lid: 0, m: 12, happy: true},
  chew: {b: 5, ba: 2, lid: 0.1, m: 0, open: 0.6},
};
/* one eye with a lash line, an iris and a lid; d = -1 the left one, 1 the right one */
const HumanEye: React.FC<{id: string; x: number; y?: number; w: number; d: number; lx: number; ly: number; lid: number; shut: number; happy?: boolean; skin: string; man?: boolean}> = ({id, x, y = 0, w, d, lx, ly, lid, shut, happy, skin, man}) => {
  const shape = 'M-15 2Q-9 -11 2 -11.500Q12 -10 15 -1Q8 9.500 -1 9.500Q-10 9 -15 2Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${w * d} 1)`}>
      {happy || shut > 0.85 ? (
        <path d={happy ? 'M-15 4Q0 -13 15 2' : 'M-15 0Q0 11 15 0'} stroke="#241a1c" strokeWidth={4.4} fill="none" strokeLinecap="round" />
      ) : (
        <>
          <clipPath id={id}>
            <path d={shape} />
          </clipPath>
          <path d={shape} fill="#fffaf0" />
          <g clipPath={`url(#${id})`}>
            <circle cx={lx * d * 6} cy={-0.5 + ly * 5} r={8.4} fill="#5a3420" />
            <circle cx={lx * d * 6} cy={-0.5 + ly * 5} r={4.6} fill="#1b1012" />
            <circle cx={lx * d * 6 + 2.8 * d} cy={-3.6 + ly * 5} r={2.3} fill="#fff" />
            <rect x={-20} y={-34} width={40} height={22 + 21 * Math.max(lid, shut)} fill={skin} />
            <path d={`M-20 ${-11.500 + 21 * Math.max(lid, shut)}H20`} stroke="#241a1c" strokeWidth={3} opacity={Math.max(lid, shut) > 0.05 ? 1 : 0} />
          </g>
          <path d={`M-16 3Q-9 -11.500 2 -12Q12 -10.500 ${man ? 15 : 19} ${man ? -1 : -6}`} stroke="#241a1c" strokeWidth={man ? 3.4 : 4.2} fill="none" strokeLinecap="round" opacity={lid > 0.3 ? 0.35 : 1} />
        </>
      )}
    </g>
  );
};
const HumanFace: React.FC<{t: number; id: string; k: Look; feel: Feel; lx: number; ly: number; shut: number; seed: number; glasses?: number; fog?: number; talk?: number}> = ({t, id, k, feel, lx, ly, shut, seed, glasses, fog = 0, talk = 0}) => {
  const f = FEEL[feel],
    s = k.g / 26,
    close = Math.max(shut, f.happy ? 0 : blink(t, seed)),
    dark = mixc(k.skin, '#7a3a1c', 0.45);
  const open = Math.max(f.open || 0, talk * (0.35 + 0.35 * Math.abs(sn(t, 0.34)) + 0.3 * Math.abs(sn(t, 0.21))));
  if (k.side) {
    const [x0, y0, x1, y1] = k.mouth!;
    return (
      <g>
        <g transform={`translate(${k.c[0]} ${k.c[1]}) rotate(${k.tilt || 0})`}>
          {close > 0.85 || f.happy ? (
            <path d="M-13 2Q0 10 12 -1" stroke="#241a1c" strokeWidth={4} fill="none" strokeLinecap="round" />
          ) : (
            <>
              <clipPath id={'s' + id}>
                <path d="M-14 3Q-6 -11 11 -10Q15 0 10 8Q-4 10 -14 3Z" />
              </clipPath>
              <path d="M-14 3Q-6 -11 11 -10Q15 0 10 8Q-4 10 -14 3Z" fill="#fffaf0" />
              <g clipPath={`url(#s${id})`}>
                <ellipse cx={5 + lx * 3} cy={ly * 5} rx={6} ry={8} fill="#5a3420" />
                <ellipse cx={6 + lx * 3} cy={ly * 5} rx={3.3} ry={4.6} fill="#1b1012" />
                <circle cx={7.500 + lx * 3} cy={-3 + ly * 5} r={2} fill="#fff" />
                <rect x={-20} y={-32} width={40} height={21 + 19 * Math.max(f.lid, close)} fill={k.skin} />
              </g>
              <path d="M-15 4Q-6 -11.500 12 -11" transform={`translate(0 ${17 * Math.max(f.lid, close) * 0.7})`} stroke="#241a1c" strokeWidth={3.8} fill="none" strokeLinecap="round" />
            </>
          )}
          <path d={`M-19 ${-20 - f.b}Q-4 ${-31 - f.b} 14 ${-24 - f.b + f.ba * 0.5}Q-4 ${-24 - f.b} -19 ${-20 - f.b}Z`} fill={k.hair} stroke={k.hair} strokeWidth={3.4} strokeLinejoin="round" />
        </g>
        <path d={`M${x0} ${y0 - f.m * 0.4}Q${(x0 + x1) / 2} ${Math.max(y0, y1) + f.m * 0.5} ${x1} ${y1}`} stroke={k.lip} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    );
  }
  const T = k.turn,
    eyes: [number, number, number][] = [
      [-1, -26 * (T < 0 ? 0.92 : 1), T < 0 ? 0.8 : 1],
      [1, 26 * (T > 0 ? 0.92 : 1), T > 0 ? 0.8 : 1],
    ];
  const mx = T * 7,
    my = 53,
    mw = T ? 15 : 17;
  return (
    <g transform={`translate(${k.c[0]} ${k.c[1]}) rotate(${k.tilt || 0}) scale(${s})`}>
      {eyes.map(([d, x, w]) => (
        <ellipse key={'c' + d} cx={x * 1.15} cy={32} rx={13 * w} ry={8} fill="#e2604a" opacity={0.2} />
      ))}
      {eyes.map(([d, x, w]) => (
        <g key={d}>
          <HumanEye id={`h${id}${d}`} x={x} w={w} d={d} lx={lx} ly={ly} lid={f.lid} shut={close} happy={f.happy} skin={k.skin} man={k.man} />
          <g transform={`translate(${x} ${-25 - f.b - (feel === 'doubt' && d === (T || 1) * -1 ? 8 : 0)}) scale(${w * d} 1) rotate(${-f.ba})`}>
            <path d="M-17 4Q-4 -8 19 1Q-2 -1.500 -17 4Z" fill={k.hair} stroke={k.hair} strokeWidth={3} strokeLinejoin="round" />
          </g>
        </g>
      ))}
      <path d={T ? `M${T * 6} 2Q${T * 16} 20 ${T * 19} 27Q${T * 12} 35 ${T * 3} 31` : 'M-9 27Q-6 34 0 33Q6 34 9 27'} stroke={dark} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {open > 0.08 ? (
        <g transform={`translate(${mx} ${my})`}>
          <ellipse rx={mw * (feel === 'shock' ? 0.55 : 0.8)} ry={3 + 9 * open} fill="#5e1c22" stroke={k.lip} strokeWidth={4.500} />
        </g>
      ) : (
        <g transform={`translate(${mx} ${my})`}>
          <path d={`M${-mw} ${-f.m * 0.35}Q${-mw * 0.45} ${-6 + f.m * 0.35} 0 ${-3 + f.m * 0.35}Q${mw * 0.45} ${-6 + f.m * 0.35} ${mw} ${-f.m * 0.35}Q0 ${9 + f.m} ${-mw} ${-f.m * 0.35}Z`} fill={k.lip} />
          <path d={`M${-mw - 2} ${-f.m * 0.4}Q0 ${f.m * 1.1} ${mw + 2} ${-f.m * 0.4}`} stroke="#6e2626" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        </g>
      )}
      {glasses !== undefined && (
        <g transform={`translate(${T * glasses * 5} ${glasses * 21})`}>
          {k.ear && <path d={`M${eyes[1][1] + 19 * eyes[1][2]} -3L${(k.ear[0] - k.c[0]) / s} ${(k.ear[1] - k.c[1]) / s - 6 - glasses * 21}`} stroke="#c98f1e" strokeWidth={4} transform={k.tilt ? `rotate(${-k.tilt * 0.6})` : undefined} />}
          {eyes.map(([d, x, w]) => (
            <g key={d}>
              <rect x={x - 21 * w} y={-17} width={42 * w} height={36} rx={15 * w} fill="#eefaff" fillOpacity={0.12 + 0.82 * fog} stroke="#8a5c10" strokeWidth={6.500} />
              <rect x={x - 21 * w} y={-17} width={42 * w} height={36} rx={15 * w} fill="none" stroke="#f3c24a" strokeWidth={3.8} />
              <path d={`M${x - 11 * w} 9L${x + 2 * w} -10`} stroke="#fff" strokeWidth={3} opacity={0.55} strokeLinecap="round" />
            </g>
          ))}
          <path d={`M${eyes[0][1] + 21 * eyes[0][2]} -2Q0 -8 ${eyes[1][1] - 21 * eyes[1][2]} -2`} stroke="#d49a24" strokeWidth={4.500} fill="none" />
        </g>
      )}
    </g>
  );
};
/** x, y = the point between the feet. gh = height on screen of the standing officer; everyone shares that scale. */
export const Person: React.FC<{t: number; id: Who; x: number; y: number; gh: number; feel?: Feel; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; shut?: number; seed?: number; gl?: number; fog?: number; talk?: number; sway?: number}> = ({t, id, x, y, gh, feel = 'calm', lx = 0, ly = 0, a = 0, flip, o = 1, shut = 0, seed = 0.4, gl, fog, talk, sway = 1}) => {
  if (o <= 0) return null;
  const [w, H] = SIZE[id],
    k = gh / 1260;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.7, seed) * 0.35 * sway}) scale(${flip ? -k : k} ${k * (1 + sn(t, 3.1, seed) * 0.004)}) translate(${-w / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={w} />
      {/* two gaps between arm and jacket that the cut left green */}
      {id === 'quiet' && <path d="M85 459V479M293.500 455V478" stroke="#0f1c30" strokeWidth={8} strokeLinecap="round" />}
      <HumanFace t={t} id={id} k={LOOK[id] as Look} feel={feel} lx={lx} ly={ly} shut={shut} seed={seed} glasses={gl} fog={fog} talk={talk} />
    </g>
  );
};
const SIZE: Record<Who, P> = {ask: [652, 1271], point: [766, 1271], read: [571, 1267], quiet: [379, 1260], stamp: [676, 1340], thump: [640, 1212], lunch: [432, 1294], girl: [564, 1240], trader: [664, 1325], monk: [584, 1292], farmer: [746, 900], stands: [495, 1302]};
/** where a pixel of a person's picture is, for putting things into a hand */
export const hand = (id: Who, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const k = gh / 1260;
  return [x + (flip ? -1 : 1) * (px - SIZE[id][0] / 2) * k, y - (SIZE[id][1] - py) * k];
};

/* ---------- food with arms and legs ---------- */
export type Kind = 'potato' | 'chilli' | 'tomato' | 'maize' | 'nut' | 'pepper' | 'tea';
/* an arm: 0 = hanging, 90 = straight out, 180 = straight up. Gives the elbow and the hand */
const reach = (x: number, y: number, d: number, ang: number, len: number, bend = 0.35): [P, P] => {
  const r = (ang * Math.PI) / 180,
    e: P = [x + d * Math.sin(r - bend * 0.5) * len * 0.52, y + Math.cos(r - bend * 0.5) * len * 0.52];
  return [e, [e[0] + d * Math.sin(r + bend) * len * 0.5, e[1] + Math.cos(r + bend) * len * 0.5]];
};
const Limb: React.FC<{p: [P, P, P]; c: string; w?: number}> = ({p, c, w = 11}) => {
  const d = `M${p[0][0]} ${p[0][1]}Q${p[1][0]} ${p[1][1]} ${p[2][0]} ${p[2][1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={OUT} strokeWidth={w + 7} />
      <path d={d} stroke={c} strokeWidth={w} />
      <circle cx={p[2][0]} cy={p[2][1]} r={w * 0.95} fill={c} stroke={OUT} strokeWidth={3.6} />
    </g>
  );
};
const Leg: React.FC<{x: number; h: number; c: string; ph?: number; dir: number}> = ({x, h, c, ph, dir}) => {
  const sw = ph === undefined ? 0 : Math.sin(ph * Math.PI * 2),
    up = ph === undefined ? 0 : Math.max(0, Math.cos(ph * Math.PI * 2)),
    fx = x + sw * h * 0.55,
    fy = -up * h * 0.32;
  const d = `M${x} ${-h - 10}Q${x + sw * h * 0.3 + up * 8} ${-h * 0.5} ${fx} ${fy - 6}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={OUT} strokeWidth={17} />
      <path d={d} stroke={c} strokeWidth={10} />
      <path d={`M${fx - 9 * dir} ${fy - 1}Q${fx - 8 * dir} ${fy - 14} ${fx + 5 * dir} ${fy - 13}Q${fx + 22 * dir} ${fy - 11} ${fx + 22 * dir} ${fy - 1}Z`} fill={OUT} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};
export type Act = {t: number; x: number; y: number; s?: number; a?: number; mood?: Mood; lx?: number; ly?: number; shut?: number; seed?: number; o?: number; walk?: number; flip?: boolean; armL?: number; armR?: number; inL?: any; inR?: any; shadow?: boolean; still?: boolean; legs?: boolean};
/** a small suitcase, held by its handle at 0,0 */
export const Case: React.FC<{c?: string; s?: number}> = ({c = '#e58a4a', s = 1}) => (
  <g transform={`scale(${s})`} stroke={OUT} strokeWidth={4} strokeLinejoin="round">
    <path d="M-12 10V2Q0 -8 12 2V10" fill="none" strokeWidth={6} />
    <rect x={-34} y={10} width={68} height={46} rx={7} fill={c} />
    <path d="M-18 10V56M18 10V56" stroke="#7a4016" strokeWidth={5} />
    <circle cx={0} cy={34} r={8} fill="#fff6da" strokeWidth={3} />
  </g>
);
const BODY: Record<Kind, {h: number; legs: number; face: [number, number, number]; arm: [number, number]; ink: string; limb: string; skin: string; top: P}> = {
  potato: {h: 40, legs: 26, face: [0, -88, 66], arm: [66, -78], ink: '#4a2410', limb: '#c08a4c', skin: '#e3b878', top: [0, -170]},
  chilli: {h: 40, legs: 14, face: [2, -150, 50], arm: [42, -112], ink: '#17451c', limb: '#4a9c36', skin: '#8fd65a', top: [0, -205]},
  tomato: {h: 38, legs: 24, face: [0, -72, 66], arm: [72, -64], ink: '#5a1210', limb: '#c93a2a', skin: '#f67a62', top: [0, -145]},
  maize: {h: 40, legs: 18, face: [0, -150, 50], arm: [44, -100], ink: '#5a3608', limb: '#6cab3e', skin: '#ffe06a', top: [0, -236]},
  nut: {h: 36, legs: 18, face: [0, -128, 48], arm: [44, -74], ink: '#5a3312', limb: '#c6935a', skin: '#efcd95', top: [0, -186]},
  pepper: {h: 26, legs: 15, face: [0, -46, 46], arm: [44, -42], ink: '#1c1210', limb: '#5a4640', skin: '#8d766c', top: [0, -96]},
  tea: {h: 34, legs: 26, face: [0, -66, 62], arm: [78, -66], ink: '#3a3f55', limb: '#d9e2e8', skin: '#ffffff', top: [0, -130]},
};
const Body: React.FC<{kind: Kind; t: number; seed: number}> = ({kind, t, seed}) => {
  const st = {stroke: OUT, strokeWidth: 5, strokeLinejoin: 'round' as const};
  if (kind === 'potato')
    return (
      <g>
        <path d="M-58 -8Q-88 -44 -74 -98Q-62 -160 -4 -168Q56 -172 74 -112Q90 -52 58 -12Q6 14 -58 -8Z" fill="url(#qPotato)" {...st} />
        {[[-52, -44], [46, -36], [34, -146], [-30, -148], [60, -84], [-6, -18]].map(([x, y], i) => (
          <path key={i} d={`M${x - 7} ${y}q7 -6 14 0`} stroke="#8a5a2a" strokeWidth={4} fill="none" strokeLinecap="round" />
        ))}
        <path d="M-60 -92Q-52 -140 -18 -152" stroke="#fff2cf" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />
      </g>
    );
  if (kind === 'chilli')
    return (
      <g>
        <path d="M-44 -168Q-54 -96 -28 -44Q-8 -4 52 0Q66 0 62 -8Q36 -22 40 -70Q46 -120 46 -166Q30 -196 0 -196Q-30 -196 -44 -168Z" fill="url(#qChilli)" {...st} />
        <path d="M-34 -152Q-40 -96 -20 -56" stroke="#eaffb8" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} />
        <path d="M-46 -166Q-40 -200 -8 -202Q-12 -224 -26 -236L-10 -242Q8 -226 10 -202Q42 -200 48 -164Q34 -178 22 -168Q8 -184 -6 -168Q-22 -182 -46 -166Z" fill="url(#qLeaf)" {...st} />
      </g>
    );
  if (kind === 'tomato')
    return (
      <g>
        <path d="M0 4Q-82 6 -84 -66Q-84 -134 -28 -138Q0 -126 28 -138Q84 -134 84 -66Q82 6 0 4Z" fill="url(#qTomato)" {...st} />
        <path d="M-62 -66Q-60 -108 -34 -116" stroke="#ffe0d2" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
        <path d="M0 -132Q-26 -112 -52 -122Q-30 -140 -8 -140Q-22 -158 -34 -160Q-10 -166 0 -146Q8 -166 34 -162Q18 -152 10 -140Q34 -140 52 -120Q24 -112 0 -132Z" fill="url(#qLeaf)" {...st} strokeWidth={4} />
      </g>
    );
  if (kind === 'maize')
    return (
      <g>
        <path d="M-44 -30Q-56 -128 -36 -196Q-18 -238 0 -238Q18 -238 36 -196Q56 -128 44 -30Q0 -6 -44 -30Z" fill="url(#qMaize)" {...st} />
        <g stroke="#d08c12" strokeWidth={2.6} fill="none" opacity={0.6}>
          {[-24, -8, 8, 24].map((x) => (
            <path key={x} d={`M${x} -32Q${x * 1.35} -128 ${x * 0.55} -224`} />
          ))}
          {[...Array(11)].map((_, i) => (
            <path key={i} d={`M${-46 + Math.max(0, i - 6) * 5} ${-46 - i * 16}Q0 ${-36 - i * 16} ${46 - Math.max(0, i - 6) * 5} ${-46 - i * 16}`} />
          ))}
        </g>
        <path d="M-10 4Q-74 -8 -66 -104Q-46 -52 -10 -34Z" fill="url(#qLeaf)" {...st} />
        <path d="M10 4Q74 -8 66 -104Q46 -52 10 -34Z" fill="url(#qLeaf)" {...st} />
        <path d="M-34 4Q0 -50 34 4Q0 14 -34 4Z" fill="url(#qLeaf)" {...st} />
        <path d="M-4 -236Q-16 -256 -8 -266M2 -238Q4 -258 14 -264" stroke="#c7842a" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    );
  if (kind === 'nut')
    return (
      <g>
        <path d="M0 4Q-58 4 -58 -46Q-58 -70 -44 -84Q-56 -102 -54 -132Q-48 -186 0 -186Q48 -186 54 -132Q56 -102 44 -84Q58 -70 58 -46Q58 4 0 4Z" fill="url(#qNut)" {...st} />
        <g stroke="#a06a30" strokeWidth={3} fill="none" opacity={0.55} strokeLinecap="round">
          <path d="M-30 -168Q-44 -130 -28 -92Q-44 -50 -28 -8M0 -178V-172M30 -168Q44 -130 28 -92Q44 -50 28 -8M0 -92V-2M-46 -52Q0 -40 46 -52M-44 -26Q0 -14 44 -26" />
        </g>
        <path d="M-40 -124Q-38 -160 -14 -170" stroke="#fff6de" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
      </g>
    );
  if (kind === 'pepper')
    return (
      <g>
        <circle cy={-46} r={50} fill="url(#qPepper)" {...st} strokeWidth={4.500} />
        <path d="M-40 -66Q-20 -92 4 -76M12 -92Q34 -82 40 -58M-46 -34Q-30 -16 -34 -8M22 -2Q34 -18 46 -28" stroke="#2a1c1a" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
      </g>
    );
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const q = (t * 0.45 + i / 3 + seed) % 1;
        return <path key={i} d={`M${-26 + i * 26 + sn(t, 2, i * 0.3) * 6} ${-128 - q * 70}q14 -16 0 -32t0 -32`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8 * Math.sin(q * Math.PI)} />;
      })}
      <path d="M74 -100Q124 -104 118 -64Q112 -30 66 -34" stroke={OUT} strokeWidth={22} fill="none" />
      <path d="M74 -100Q124 -104 118 -64Q112 -30 66 -34" stroke="#f1f3f4" strokeWidth={12} fill="none" />
      <path d="M-84 -120Q-86 -4 -34 2H34Q86 -4 84 -120Z" fill="url(#qCup)" {...st} />
      <ellipse cy={-120} rx={84} ry={15} fill="#b8682c" {...st} />
      <ellipse cy={-117} rx={72} ry={9} fill="#d98a45" />
      <path d="M-82 -98Q0 -80 82 -98" stroke="#e6ab3a" strokeWidth={6} fill="none" />
      <path d="M-40 -4Q0 6 40 -4" stroke="#e6ab3a" strokeWidth={5} fill="none" />
    </g>
  );
};
export const Cap: React.FC = () => (
  <g stroke={OUT} strokeWidth={4.500} strokeLinejoin="round">
    <path d="M-56 4Q-50 -52 -4 -58Q58 -64 88 -14Q56 -34 52 4Z" fill="url(#qCap)" />
    <path d="M-28 -46Q-24 -20 -26 4M4 -58Q10 -30 10 2M36 -58Q42 -36 40 0" fill="none" stroke="#f7e3b0" strokeWidth={10} />
    <path d="M-56 4Q-50 -52 -4 -58Q58 -64 88 -14Q56 -34 52 4Z" fill="none" />
    <path d="M-62 -4Q0 -26 58 -4Q64 12 56 16Q0 -4 -58 16Q-68 8 -62 -4Z" fill="#2c7f92" />
    <circle cx={92} cy={-8} r={13} fill="#ffd23a" />
  </g>
);
export const Food: React.FC<Act & {kind: Kind; hat?: boolean}> = ({kind, t, x, y, s = 1, a = 0, mood = 'calm', lx = 0, ly = 0, shut = 0, seed = 0.3, o = 1, walk, flip, armL = 18, armR = 18, inL, inR, shadow = true, still, hat, legs = true}) => {
  if (o <= 0) return null;
  const b = BODY[kind],
    m = still ? 0 : 1,
    bob = walk === undefined ? sn(t, 2.6, seed) * 1.6 * m : -Math.abs(Math.sin(walk * Math.PI * 2)) * 7,
    lh = legs ? b.h : 0;
  const mk = (d: number, ang: number): [P, P, P] => {
    const S: P = [d * b.arm[0], b.arm[1]],
      [e, h] = reach(S[0], S[1], d, ang + (walk === undefined ? sn(t, 2.9, seed + d * 0.2) * 3 * m : Math.sin(walk * Math.PI * 2) * 22 * d), kind === 'pepper' ? 44 : 66);
    return [S, e, h];
  };
  const l = mk(-1, armL),
    r = mk(1, armR);
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) scale(${s})`}>
      {shadow && <ellipse cy={2} rx={b.arm[0] * 1.25} ry={11} fill="#3a2410" opacity={0.2} />}
      <g transform={`rotate(${a + (walk === undefined ? sn(t, 3.7, seed) * 1 * m : Math.sin(walk * Math.PI * 2) * 3)}) scale(${flip ? -1 : 1} 1)`}>
        {legs && <Leg x={-b.legs} h={b.h} c={b.limb} ph={walk} dir={1} />}
        {legs && <Leg x={b.legs} h={b.h} c={b.limb} ph={walk === undefined ? undefined : walk + 0.5} dir={1} />}
        <g transform={`translate(0 ${-lh + bob})`}>
          {inL && <g transform={`translate(${l[2][0]} ${l[2][1]})`}>{inL}</g>}
          <Limb p={l} c={b.limb} />
          <Body kind={kind} t={t} seed={seed} />
          <g transform={`translate(${b.face[0]} ${b.face[1]})`}>
            <Face t={t} r={b.face[2]} mood={mood} lx={flip ? -lx : lx} ly={ly} skin={b.skin} ink={kind === 'pepper' ? '#1c1210' : b.ink} seed={seed} shut={shut} gap={0.36} />
          </g>
          {hat && (
            <g transform={`translate(${b.top[0]} ${b.top[1] + 14}) scale(.95)`}>
              <Cap />
            </g>
          )}
          <Limb p={r} c={b.limb} />
          {inR && <g transform={`translate(${r[2][0]} ${r[2][1]})`}>{inR}</g>}
        </g>
      </g>
    </g>
  );
};

/* ---------- the samosa ---------- */
const SAM = 'M-124 2Q-164 4 -150 -28Q-86 -170 -20 -262Q0 -284 20 -262Q86 -170 150 -28Q164 4 124 2Q0 20 -124 2Z';
const CUT = {
  top: 'M-120 -300V-172L-62 -172L-34 -196L-8 -174L20 -198L48 -172H130V-300Z',
  left: 'M-200 -172L-78 -172L-94 -128L-74 -104L-96 -66L-72 -38L-86 40H-200Z',
  right: 'M200 -172H80L96 -130L74 -98L94 -62L70 -36L88 40H200Z',
  mid: 'M-62 -172L-34 -196L-8 -174L20 -198L48 -172H80L96 -130L74 -98L94 -62L70 -36L88 40H-86L-72 -38L-96 -66L-74 -104L-94 -128L-78 -172Z',
};
type Bit = [number, number, number]; // dx, dy, turn
const SamArt: React.FC<{pale: number; shine: number; id: string}> = ({pale, shine, id}) => (
  <g>
    <path d={SAM} fill="url(#qGold)" />
    {pale > 0 && (
      <>
        <clipPath id={'pl' + id}>
          <rect x={-220} y={-300} width={440} height={330 * pale} />
        </clipPath>
        <path d={SAM} fill="url(#qPale)" clipPath={`url(#pl${id})`} />
      </>
    )}
    <g fill={pale > 0.5 ? '#c4a676' : '#c56f1c'} opacity={0.55}>
      {[[-104, -26, 9], [98, -40, 10], [-60, -128, 7], [58, -140, 8], [-14, -222, 7], [112, -14, 6], [-40, -24, 6], [30, -210, 5], [44, -26, 7], [-84, -62, 5]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} />
      ))}
    </g>
    <path d="M-122 -10Q-104 -28 -88 -9Q-70 -28 -54 -6Q-36 -26 -18 -5Q0 -26 18 -5Q36 -26 54 -6Q70 -28 88 -9Q104 -28 122 -10" stroke={pale > 0.5 ? '#a98a58' : '#9c5414'} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M16 -252Q70 -176 128 -52" stroke={pale > 0.5 ? '#b59a68' : '#a85c18'} strokeWidth={4.500} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d="M-104 -74Q-66 -154 -22 -222" stroke="#fffbe0" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.35 + 0.5 * shine} />
    <path d="M-120 -44L-116 -54" stroke="#fffbe0" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.3 + 0.5 * shine} />
    <path d={SAM} fill="none" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
  </g>
);
/** crack: 0 none, 1 the first, 2 and one on the left, 3 and the long one. top/left/right: a piece that has come away [dx, dy, turn]; null = lies somewhere else */
export const Samosa: React.FC<Act & {pale?: number; shine?: number; crack?: number; top?: Bit | null; left?: Bit | null; right?: Bit | null; clip?: boolean; face?: boolean; arms?: boolean; id?: string; front?: any}> = ({t, x, y, s = 1, a = 0, mood = 'calm', lx = 0, ly = 0, shut = 0, seed = 0.1, o = 1, walk, flip, armL = 16, armR = 16, inL, inR, shadow = true, still, legs = true, pale = 0, shine = 0.6, crack = 0, top, left, right, clip, face = true, arms = true, id = 'a', front}) => {
  if (o <= 0) return null;
  const whole = top === undefined && left === undefined && right === undefined,
    m = still ? 0 : 1,
    lh = legs ? 48 : 0,
    bob = walk === undefined ? sn(t, 2.8, seed) * 2 * m : -Math.abs(Math.sin(walk * Math.PI * 2)) * 9;
  const c = pale > 0.5 ? '#e4cfa4' : '#dc932f',
    skin = pale > 0.55 ? '#f3e5c4' : '#fac25a';
  const mk = (d: number, ang: number): [P, P, P] => {
    const S: P = [d * 100, -86],
      [e, h] = reach(S[0], S[1], d, ang + (walk === undefined ? sn(t, 3.1, seed + d * 0.2) * 3 * m : Math.sin(walk * Math.PI * 2) * 20 * d), 96);
    return [S, e, h];
  };
  const l = mk(-1, armL),
    r = mk(1, armR);
  const piece = (k: keyof typeof CUT, b: Bit | null | undefined, cx: number, cy: number) =>
    b === null || (b === undefined && k !== 'mid') ? null : (
      <g key={k} transform={b ? `translate(${b[0] + cx} ${b[1] + cy}) rotate(${b[2]}) translate(${-cx} ${-cy})` : undefined}>
        <clipPath id={k + id}>
          <path d={CUT[k]} />
          {k === 'mid' && top === undefined && <path d={CUT.top + 'M-62 -200H48V-160H-62Z'} />}
          {k === 'mid' && left === undefined && <path d={CUT.left} />}
          {k === 'mid' && left === undefined && <path d="M-130 -172H-60V40H-130Z" />}
          {k === 'mid' && right === undefined && <path d={CUT.right} />}
          {k === 'mid' && right === undefined && <path d="M60 -172H130V40H60Z" />}
        </clipPath>
        <g clipPath={`url(#${k + id})`}>
          <SamArt pale={pale} shine={shine} id={id} />
          {b && (
            <g clipPath={`url(#sm${id})`}>
              <path d={CUT[k]} fill="none" stroke={OUT} strokeWidth={9} strokeLinejoin="round" />
            </g>
          )}
        </g>
      </g>
    );
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) scale(${s})`}>
      {shadow && <ellipse cy={2} rx={128} ry={14} fill="#3a2410" opacity={0.2} />}
      <g transform={`rotate(${a + (walk === undefined ? sn(t, 3.9, seed) * 0.8 * m : Math.sin(walk * Math.PI * 2) * 3)}) scale(${flip ? -1 : 1} 1)`}>
        {legs && <Leg x={-44} h={48} c={c} ph={walk} dir={1} />}
        {legs && <Leg x={44} h={48} c={c} ph={walk === undefined ? undefined : walk + 0.5} dir={1} />}
        <g transform={`translate(0 ${-lh + bob}) scale(${1 + sn(t, 2.8, seed + 0.2) * 0.006 * m} 1)`}>
          {arms && inL && <g transform={`translate(${l[2][0]} ${l[2][1]})`}>{inL}</g>}
          <clipPath id={'sm' + id}>
            <path d={SAM} />
          </clipPath>
          {whole ? (
            <SamArt pale={pale} shine={shine} id={id} />
          ) : (
            <>
              {top !== undefined && (
                <g>
                  <path d="M-70 -168L-34 -198L-8 -176L20 -200L64 -168L44 -146H-52Z" fill="#8a4a18" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
                  <path d="M-46 -164Q-20 -182 0 -168Q22 -184 46 -164L30 -150H-34Z" fill="#f2cf5e" />
                  <circle cx={-14} cy={-166} r={7} fill="#7cc24a" />
                  <circle cx={20} cy={-166} r={7} fill="#7cc24a" />
                </g>
              )}
              {piece('mid', undefined, 0, -90)}
              {piece('left', left, -110, -50)}
              {piece('right', right, 110, -50)}
              {piece('top', top, 0, -220)}
            </>
          )}
          <g fill="none" stroke={OUT} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
            {[
              ['M97 -122L66 -100L84 -74L58 -44L70 -16', cl(crack)],
              ['M-112 -98L-84 -82L-96 -54L-74 -30', cl(crack - 1)],
              ['M4 -262L-12 -224L16 -196L-8 -160L10 -140', cl(crack - 2)],
            ].map(([d, p], i) => (p ? <path key={i} d={d as string} pathLength={1} strokeDasharray={`${p} 2`} /> : null))}
          </g>
          {face && (
            <g transform="translate(0 -92)">
              <ellipse cx={-58} cy={22} rx={14} ry={9} fill="#e8552e" opacity={pale > 0.5 ? 0.12 : 0.32} />
              <ellipse cx={58} cy={22} rx={14} ry={9} fill="#e8552e" opacity={pale > 0.5 ? 0.12 : 0.32} />
              <Face t={t} r={102} mood={mood} lx={flip ? -lx : lx} ly={ly} skin={skin} ink={OUT} seed={seed} shut={shut} gap={0.31} />
            </g>
          )}
          {clip && (
            <g transform="translate(78 -104) rotate(24)" fill="none" strokeLinecap="round">
              <path d="M-12 30V-26Q-12 -40 2 -40Q16 -40 16 -26V34Q16 54 -4 54Q-24 54 -24 34V-20" stroke="#4d6470" strokeWidth={11} />
              <path d="M-12 30V-26Q-12 -40 2 -40Q16 -40 16 -26V34Q16 54 -4 54Q-24 54 -24 34V-20" stroke="#d6e6ee" strokeWidth={6} />
            </g>
          )}
          {arms && <Limb p={l} c={c} w={13} />}
          {arms && <Limb p={r} c={c} w={13} />}
          {arms && inR && <g transform={`translate(${r[2][0]} ${r[2][1]})`}>{inR}</g>}
          {front}
        </g>
      </g>
    </g>
  );
};
/** one piece alone, lying on something */
export const Piece: React.FC<{k: 'top' | 'left' | 'right'; x: number; y: number; a?: number; s?: number; pale?: number; id: string}> = ({k, x, y, a = 0, s = 1, pale = 1, id}) => {
  const c = {top: [0, -220], left: [-112, -50], right: [112, -50]}[k];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s}) translate(${-c[0]} ${-c[1]})`}>
      <clipPath id={'pc' + id}>
        <path d={CUT[k]} />
      </clipPath>
      <clipPath id={'ps' + id}>
        <path d={SAM} />
      </clipPath>
      <g clipPath={`url(#pc${id})`}>
        <SamArt pale={pale} shine={0.3} id={'pc' + id} />
        <g clipPath={`url(#ps${id})`}>
          <path d={CUT[k]} fill="none" stroke={OUT} strokeWidth={10} strokeLinejoin="round" />
        </g>
      </g>
    </g>
  );
};
export const Crumbs: React.FC<{x: number; y: number; n?: number; w?: number; seed?: number; pale?: boolean}> = ({x, y, n = 10, w = 200, seed = 0, pale = true}) => (
  <g stroke={OUT} strokeWidth={2.6}>
    {[...Array(n)].map((_, i) => (
      <path key={i} transform={`translate(${x + (rnd(i + seed) - 0.5) * w} ${y + (rnd(i * 3 + seed) - 0.5) * 22}) rotate(${rnd(i * 5) * 360}) scale(${0.5 + rnd(i * 7 + seed) * 0.8})`} d="M-9 -6L4 -9L11 3L0 9L-10 5Z" fill={pale ? '#ecd7ab' : '#eba63a'} />
    ))}
  </g>
);

/* ---------- the counter and the things on it ---------- */
/** the marble counter of counter seven, seen from in front; `top` = height of its back edge */
export const Desk: React.FC<{top?: number; seven?: number}> = ({top = 800, seven}) => (
  <g>
    <rect x={-900} y={top + 74} width={3800} height={900} fill="url(#qMarble)" />
    {[...Array(9)].map((_, i) => (
      <g key={i} fill="none" stroke="#d9c6a4" strokeWidth={5}>
        <rect x={-860 + i * 420} y={top + 168} width={370} height={360} rx={6} fill="#fffaf0" />
        <rect x={-840 + i * 420} y={top + 188} width={330} height={320} rx={4} strokeWidth={3} />
      </g>
    ))}
    <rect x={-900} y={top + 116} width={3800} height={22} fill="url(#qBrass)" stroke="#8a5a14" strokeWidth={3} />
    <rect x={-900} y={top} width={3800} height={78} fill="url(#qSlab)" />
    <g stroke="#d3bfa0" strokeWidth={3} fill="none" opacity={0.8}>
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${-820 + i * 410 + rnd(i) * 120} ${top + 6}q60 ${18 + rnd(i * 3) * 20} 150 ${20 + rnd(i * 5) * 12}t120 34`} />
      ))}
    </g>
    <path d={`M-900 ${top}H2900`} stroke="#a58a62" strokeWidth={5} />
    <rect x={-900} y={top + 74} width={3800} height={44} rx={8} fill="#fffaf0" stroke="#a58a62" strokeWidth={5} />
    {seven !== undefined && (
      <g transform={`translate(${seven} ${top + 14})`} stroke="#7a4c10" strokeWidth={5} strokeLinejoin="round">
        <path d="M-46 8H46L36 -14H-36Z" fill="url(#qBrass)" />
        <rect x={-8} y={-96} width={16} height={86} fill="url(#qBrass)" />
        <circle cy={-160} r={72} fill="url(#qBrass)" />
        <circle cy={-160} r={57} fill="#fff8e2" strokeWidth={4} />
        <text y={-128} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={90} fill={NAVY} stroke="none">
          7
        </text>
      </g>
    )}
  </g>
);
/** the counter hall: painting, the officer behind the counter, the counter, then what stands on it */
export const Hall: React.FC<{v: View; blur?: boolean; top?: number; seven?: number; behind?: any; d?: number; children?: any}> = ({v, blur, top = 800, seven, behind, d = 0.42, children}) => (
  <g>
    <Place id={blur ? 'hall_blur' : 'hall'} v={v} d={d} />
    <Layer v={v}>
      {behind}
      <Desk top={top} seven={seven} />
      {children}
    </Layer>
  </g>
);
export const Stool: React.FC<{x: number; y: number; h?: number; w?: number}> = ({x, y, h = 70, w = 120}) => (
  <g transform={`translate(${x} ${y})`} stroke={OUT} strokeWidth={4.500} strokeLinejoin="round">
    <path d={`M${-w * 0.34} ${-h}L${-w * 0.46} 0H${-w * 0.34}L${-w * 0.2} ${-h}ZM${w * 0.34} ${-h}L${w * 0.46} 0H${w * 0.34}L${w * 0.2} ${-h}Z`} fill="url(#qWood)" />
    <path d={`M${-w * 0.36} ${-h * 0.36}H${w * 0.36}`} stroke={OUT} strokeWidth={13} />
    <path d={`M${-w * 0.36} ${-h * 0.36}H${w * 0.36}`} stroke="#c58446" strokeWidth={6} />
    <rect x={-w / 2} y={-h - 14} width={w} height={20} rx={9} fill="url(#qWood)" />
  </g>
);
export const InkPad: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
    <path d={`M-50 -22L-40 ${-22 - 48 * open}H40L50 -22Z`} fill="#6d8fd6" />
    <path d="M-54 0L-46 -24H46L54 0V14H-54Z" fill="#dfe8f4" />
    <path d="M-42 -4L-36 -18H36L42 -4Z" fill="#c9352b" />
  </g>
);
/** the officer's stamp; 0,0 is the middle of its rubber */
export const Stamper: React.FC<{s?: number; a?: number}> = ({s = 1, a = 0}) => (
  <g transform={`rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <path d="M-12 -44Q-22 -84 -26 -104Q-30 -138 0 -140Q30 -138 26 -104Q22 -84 12 -44Z" fill="url(#qWood)" />
    <path d="M-10 -116Q-10 -128 2 -129" stroke="#ffe0b0" strokeWidth={6} fill="none" strokeLinecap="round" />
    <rect x={-56} y={-48} width={112} height={30} rx={8} fill="url(#qBrass)" />
    <rect x={-52} y={-18} width={104} height={18} rx={3} fill="#c9352b" />
  </g>
);
/** the print of a stamp */
export const Print: React.FC<{lines: string[]; c?: string; s?: number; o?: number}> = ({lines, c = '#c9352b', s = 1, o = 1}) => {
  const w = Math.max(...lines.map((q) => q.length)) * 41 + 70,
    h = lines.length * 74 + 44;
  return (
    <g transform={`scale(${s})`} opacity={o} fill="none" stroke={c} strokeLinejoin="round">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} strokeWidth={9} />
      <rect x={-w / 2 + 15} y={-h / 2 + 15} width={w - 30} height={h - 30} rx={10} strokeWidth={3.500} />
      {lines.map((q, i) => (
        <text key={i} y={-h / 2 + 84 + i * 74} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={62} fill={c} stroke="none" letterSpacing={2}>
          {q}
        </text>
      ))}
    </g>
  );
};
/** the form: 420 x 560, 0,0 = its middle */
export const Form: React.FC<{s?: number; a?: number; photo?: boolean; children?: any}> = ({s = 1, a = 0, photo = true, children}) => (
  <g transform={`rotate(${a}) scale(${s})`}>
    <rect x={-204} y={-272} width={420} height={560} rx={8} fill="#3a2410" opacity={0.14} />
    <rect x={-210} y={-280} width={420} height={560} rx={8} fill="url(#qPaper)" stroke="#8a6d42" strokeWidth={4} />
    <rect x={-210} y={-280} width={420} height={62} rx={8} fill="#2f7f93" />
    <Txt x={0} y={-238} s={32} c="#fff">
      FOOD PASSPORT
    </Txt>
    {photo && (
      <g transform="translate(-134 -138)">
        <rect x={-54} y={-60} width={108} height={120} fill="#cfeef2" stroke="#8a6d42" strokeWidth={3} />
        <g transform="translate(0 46) scale(.34)">
          <path d={SAM} fill="url(#qGold)" stroke={OUT} strokeWidth={9} />
          <circle cx={-26} cy={-92} r={9} fill={OUT} />
          <circle cx={26} cy={-92} r={9} fill={OUT} />
          <path d="M-18 -64Q0 -48 18 -64" stroke={OUT} strokeWidth={8} fill="none" />
        </g>
      </g>
    )}
    <g stroke="#cbb78f" strokeWidth={7} strokeLinecap="round">
      <path d="M-52 -178H176M-52 -140H140M-52 -102H164" />
    </g>
    {children}
  </g>
);
/** gold glasses, large; 0,0 = the bridge */
export const Specs: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} fill="none" strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => (
      <g key={d}>
        <rect x={d * 118 - 90} y={-68} width={180} height={150} rx={62} fill="#eaf8ff" fillOpacity={0.4} stroke="#8a5c10" strokeWidth={20} />
        <rect x={d * 118 - 90} y={-68} width={180} height={150} rx={62} stroke="#f3c24a" strokeWidth={11} />
        <path d={`M${d * 118 - 48} 34L${d * 118 + 6} -40M${d * 118 - 14} 42L${d * 118 + 22} -6`} stroke="#fff" strokeWidth={12} opacity={0.85} />
        <path d={`M${d * 206} -20Q${d * 240} -30 ${d * 250} -70`} stroke="#8a5c10" strokeWidth={18} />
        <path d={`M${d * 206} -20Q${d * 240} -30 ${d * 250} -70`} stroke="#f3c24a" strokeWidth={10} />
      </g>
    ))}
    <path d="M-30 -10Q0 -44 30 -10" stroke="#8a5c10" strokeWidth={19} />
    <path d="M-30 -10Q0 -44 30 -10" stroke="#f3c24a" strokeWidth={11} />
  </g>
);
/** the old file; open 0..1 */
export const Folder: React.FC<{s?: number; a?: number}> = ({s = 1, a = 0}) => (
  <g transform={`rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <path d="M-150 -14Q-76 -46 0 -14Q76 -46 150 -14V26Q76 -6 0 26Q-76 -6 -150 26Z" fill="#b5803f" />
    <path d="M-140 -26Q-72 -56 0 -24Q72 -56 140 -26V8Q72 -22 0 10Q-72 -22 -140 8Z" fill="#fff8e4" strokeWidth={4} />
    <path d="M-116 -26Q-70 -42 -24 -26M-116 -12Q-70 -28 -24 -12M24 -26Q70 -42 116 -26M24 -12Q70 -28 116 -12" stroke="#c7ad7c" strokeWidth={4} fill="none" />
  </g>
);

/* ---------- smoke that can stop ---------- */
/** puffs leave the roof until `stop`; after that no new ones rise */
export const Smoke: React.FC<{t: number; x: number; y: number; s?: number; stop?: number; seed?: number; o?: number}> = ({t, x, y, s = 1, stop = 1e9, seed = 0, o = 0.85}) => {
  const every = 0.36,
    k0 = Math.floor((t + seed) / every);
  return (
    <g>
      {[...Array(15)].map((_, i) => {
        const born = (k0 - i) * every - seed,
          q = (t - born) / (15 * every);
        if (born > stop || q < 0 || q > 1) return null;
        return <circle key={k0 - i} cx={x + (Math.sin(born * 3 + q * 4) * 10 + q * 46) * s} cy={y - q * 170 * s} r={(15 + 40 * q) * s} fill="url(#qSmoke)" stroke="none" opacity={o * Math.min(1, q * 8) * (1 - q)} />;
      })}
    </g>
  );
};

/* ---------- ships and camels (all face right; flip to go left) ---------- */
const sail = (x: number, y: number, w: number, h: number, b: number) => `M${x - w / 2} ${y}H${x + w / 2}Q${x + w / 2 + b} ${y + h * 0.55} ${x + w / 2 - 4} ${y + h}Q${x} ${y + h + 10} ${x - w / 2 + 4} ${y + h}Q${x - w / 2 + b * 0.7} ${y + h * 0.5} ${x - w / 2} ${y}Z`;
/** a sailing ship of about 1500; full = how full the sails are. No signs or flags on it */
export const Caravel: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; full?: number; seed?: number; o?: number; children?: any}> = ({t, x, y, s = 1, flip, full = 1, seed = 0, o = 1, children}) => (
  <g opacity={o} transform={`translate(${x} ${y + sn(t, 3.4, seed) * 7 * s}) rotate(${sn(t, 4.1, seed) * 2.2}) scale(${flip ? -s : s} ${s})`}>
    <g stroke={OUT} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-96 -40V-250M6 -40V-320M102 -50V-230" strokeWidth={13} />
      <path d="M-96 -40V-250M6 -40V-320M102 -50V-230" stroke="#b9814a" strokeWidth={6} />
      <path d="M150 -78L212 -128" strokeWidth={11} />
      <path d="M-96 -250L-160 -84M6 -320L-90 -70M6 -320L126 -74M102 -230L204 -122" strokeWidth={2.500} fill="none" opacity={0.7} />
      <path d={sail(-96, -236, 92, 130, 34 * full)} fill="url(#qSail)" />
      <path d={sail(6, -304, 84, 74, 28 * full)} fill="url(#qSail)" />
      <path d={sail(6, -222, 128, 138, 44 * full)} fill="url(#qSail)" />
      <path d={sail(102, -216, 84, 112, 32 * full)} fill="url(#qSail)" />
      {[-96, 6, 102].map((mx, i) => (
        <path key={i} d={`M${mx} ${[-250, -320, -230][i]}q${26 + sn(t, 0.7, i * 0.3) * 6} -8 44 ${4 + sn(t, 0.6, i * 0.4) * 5}q-20 8 -44 14Z`} fill="#ef6a55" strokeWidth={3.500} />
      ))}
      <path d="M-196 -116H-110L-104 -62H96L108 -92H176L150 18Q120 48 0 48Q-128 48 -158 16Z" fill="url(#qHull)" />
      <path d="M-184 -66H-108M-176 -34H164M-166 -4H158" stroke="#5e3316" strokeWidth={4} opacity={0.7} />
      <path d="M-196 -116H-110M108 -92H176" strokeWidth={10} />
    </g>
    {children}
    <path d={`M${-190 + sn(t, 2.2, seed) * 6} 44q24 -20 48 0t48 0t48 0t48 0t48 0t48 0t48 0t44 0`} stroke="#ffffff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.92} />
    <path d={`M${-150 - sn(t, 2.2, seed) * 8} 60q22 -14 44 0t44 0t44 0t44 0t44 0t44 0`} stroke="#d8f4fa" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);
/** a boat of planks and reeds with one square sail, of the Indus age */
export const ReedBoat: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; o?: number}> = ({t, x, y, s = 1, flip, o = 1}) => (
  <g opacity={o} transform={`translate(${x} ${y + sn(t, 3.7) * 6 * s}) rotate(${sn(t, 4.6) * 2}) scale(${flip ? -s : s} ${s})`}>
    <g stroke={OUT} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-10 -20V-300" strokeWidth={15} />
      <path d="M-10 -20V-300" stroke="#c99255" strokeWidth={7} />
      <path d={sail(-6, -282, 190, 176, 46)} fill="url(#qSail)" />
      <path d="M-98 -230Q-6 -218 116 -230M-92 -176Q-4 -164 130 -176" stroke="#d9bd86" strokeWidth={5} fill="none" />
      <path d="M-108 -284H98" strokeWidth={13} />
      <path d="M-108 -284H98" stroke="#c99255" strokeWidth={6} />
      <path d="M-98 -284L-168 -40M98 -284L170 -40" strokeWidth={2.600} fill="none" />
      <path d="M-128 -36V-86Q-82 -112 -46 -86V-36Z" fill="url(#qReed)" />
      {[40, 78, 118].map((q, i) => (
        <g key={q} transform={`translate(${q} -34) scale(${1 - i * 0.08})`}>
          <path d="M-10 -58H10L8 -46Q24 -34 18 -10Q12 2 0 2Q-12 2 -18 -10Q-24 -34 -8 -46Z" fill="url(#qClay)" strokeWidth={4} />
          <path d="M-18 -26H18" stroke="#6d2f14" strokeWidth={3.600} />
        </g>
      ))}
      <path d="M-226 -96Q-200 -40 -130 -34H140Q206 -40 232 -104Q240 -36 186 8Q150 34 0 36Q-150 34 -182 8Q-236 -36 -226 -96Z" fill="url(#qReed)" />
      <path d="M-206 -48Q-160 -8 0 -6Q160 -8 212 -52M-190 -18Q-120 16 0 16Q120 16 196 -20" stroke="#8a5e22" strokeWidth={4} fill="none" />
      {[-160, -100, -40, 20, 80, 140].map((q) => (
        <path key={q} d={`M${q} -30Q${q + 8} 4 ${q - 2} 30`} stroke="#7a4f1c" strokeWidth={6} fill="none" />
      ))}
    </g>
    <path d={`M${-190 + sn(t, 2.2) * 6} 34q24 -20 48 0t48 0t48 0t48 0t48 0t48 0t48 0t44 0`} stroke="#ffffff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.92} />
    <path d={`M${-150 - sn(t, 2.2) * 8} 50q22 -14 44 0t44 0t44 0t44 0t44 0t44 0`} stroke="#d8f4fa" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);
/** a two-humped camel; look > 0 turns its bored eye to us */
export const Camel: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; ph: number; load?: any; look?: number; seed?: number}> = ({t, x, y, s = 1, flip, ph, load, look = 0, seed = 0}) => {
  const leg = (lx: number, p: number, far?: boolean) => {
    const w = Math.sin((ph + p) * Math.PI * 2),
      u = Math.max(0, Math.cos((ph + p) * Math.PI * 2)),
      fx = lx + w * 34,
      fy = -u * 16;
    return (
      <g key={lx + p} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M${lx} -130Q${lx + 6} -80 ${lx + w * 18 + u * 10} -66L${fx} ${fy - 8}`} stroke={OUT} strokeWidth={31} />
        <path d={`M${lx} -130Q${lx + 6} -80 ${lx + w * 18 + u * 10} -66L${fx} ${fy - 8}`} stroke={far ? '#a87a44' : '#cf9a58'} strokeWidth={21} />
        <path d={`M${fx - 15} ${fy}H${fx + 24}Q${fx + 22} ${fy - 17} ${fx} ${fy - 17}Q${fx - 13} ${fy - 15} ${fx - 15} ${fy}Z`} fill={far ? '#85592c' : '#a87238'} stroke={OUT} strokeWidth={4.500} />
      </g>
    );
  };
  const bob = Math.abs(Math.sin(ph * Math.PI * 2)) * 6,
    nod = Math.sin(ph * Math.PI * 4) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cy={3} rx={170} ry={15} fill="#7a4a1c" opacity={0.25} />
      {leg(-86, 0.5, true)}
      {leg(74, 0, true)}
      <g transform={`translate(0 ${-bob})`}>
        <path d={`M-140 -190Q-168 -160 ${-160 + nod * 2} -110`} stroke={OUT} strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d={`M-140 -190Q-168 -160 ${-160 + nod * 2} -110`} stroke="#cf9a58" strokeWidth={6} fill="none" strokeLinecap="round" />
        <g transform={`rotate(${nod * 0.5} 120 -170)`} stroke={OUT} strokeWidth={6} strokeLinejoin="round">
          <path d="M96 -218Q150 -170 176 -206Q196 -240 190 -296Q198 -330 236 -330Q262 -328 284 -302Q300 -290 296 -274Q288 -262 262 -266Q244 -266 236 -254Q238 -186 200 -142Q160 -108 104 -128Z" fill="url(#qCamel)" />
          <path d="M196 -322Q200 -350 216 -346Q222 -334 214 -322Z" fill="#cf9a58" strokeWidth={5} />
          <path d="M198 -318Q214 -346 238 -330Q226 -318 226 -308Z" fill="#8a5a2a" strokeWidth={4} />
          <ellipse cx={240} cy={-304} rx={11} ry={10} fill="#fffaf0" strokeWidth={4} />
          <circle cx={243 - look * 3} cy={-300} r={5} fill="#231512" stroke="none" />
          <path d="M226 -306Q240 -319 254 -306L253 -302H227Z" fill="#dcae6e" strokeWidth={3.500} />
          <path d="M262 -272Q276 -278 290 -276" fill="none" strokeWidth={4} strokeLinecap="round" />
          <path d="M284 -293l5 3" strokeWidth={5} strokeLinecap="round" />
          <path d="M176 -206Q166 -160 190 -140Q176 -120 160 -122" fill="none" stroke="#8a5a2a" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
        </g>
        <path d="M-150 -168Q-150 -222 -104 -226Q-88 -292 -54 -288Q-24 -284 -12 -228Q4 -230 14 -232Q32 -292 62 -286Q94 -278 102 -222Q136 -204 128 -160Q112 -114 0 -112Q-138 -112 -150 -168Z" fill="url(#qCamel)" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-120 -190Q-96 -210 -80 -258M34 -262Q44 -274 56 -272" stroke="#fbe0b0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M-66 -232Q-10 -246 48 -232L56 -138Q0 -124 -74 -138Z" fill="#d8504a" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-68 -212Q-8 -226 50 -212M-72 -158Q0 -144 55 -158" stroke="#ffd98a" strokeWidth={8} fill="none" />
        {load}
      </g>
      {leg(-104, 0)}
      {leg(92, 0.5)}
    </g>
  );
};
export const Bale: React.FC = () => (
  <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <rect x={-60} y={-52} width={120} height={56} rx={24} fill="#7fc3dd" />
    <circle cx={44} cy={-24} r={26} fill="#a7dcec" />
    <path d="M44 -24m-13 0a13 13 0 1 0 13 -13" fill="none" stroke="#3d86a3" strokeWidth={4} />
    <path d="M-30 -52V4M4 -52V4" stroke="#fff3c8" strokeWidth={8} />
    <path d="M-48 -40H-34" stroke="#e8fbff" strokeWidth={6} strokeLinecap="round" />
  </g>
);
export const Jar: React.FC = () => (
  <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <path d="M-20 -92H20L16 -76Q48 -56 40 -24Q34 2 0 2Q-34 2 -40 -24Q-48 -56 -16 -76Z" fill="url(#qCup)" />
    <path d="M-36 -40Q-18 -52 0 -40T36 -40M-32 -22Q-16 -32 0 -22T34 -22" stroke="#3a74b8" strokeWidth={6} fill="none" />
  </g>
);
export const Sack: React.FC = () => (
  <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <path d="M-52 2Q-62 -58 -28 -68Q0 -54 28 -68Q62 -58 52 2Z" fill="#e9cf9c" />
    <path d="M-32 -68Q-20 -96 0 -94Q22 -96 32 -68Q0 -54 -32 -68Z" fill="#8a3b1e" />
    {[[-14, -78], [2, -84], [14, -76], [0, -72]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={7} fill={i % 2 ? '#4e3a34' : '#d8832c'} strokeWidth={2.600} />
    ))}
  </g>
);
export const Chest: React.FC<{c?: string}> = ({c = '#ffd23a'}) => (
  <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <path d="M-34 -44Q0 -74 34 -44" fill={c} />
    {[-20, -4, 12].map((x, i) => (
      <circle key={i} cx={x + 2} cy={-50 - (i % 2) * 7} r={9} fill={c} strokeWidth={3} />
    ))}
    <rect x={-44} y={-44} width={88} height={46} rx={6} fill="url(#qWood)" />
    <path d="M-44 -26H44" strokeWidth={4} />
    <rect x={-9} y={-34} width={18} height={18} rx={3} fill="url(#qBrass)" strokeWidth={3} />
  </g>
);

/* ---------- the map ---------- */
/** longitude, latitude to map units (10 units = 1 degree) */
export const M = (lon: number, lat: number): P => [(lon + 125) * 10, (72 - lat) * 10];
export type Way = [number, number][];
const XIAN: P = [108.9, 34.3],
  DUN: P = [94.7, 40.1],
  KASH: P = [76, 39.5],
  SAMK: P = [67, 39.7],
  MERV: P = [62.2, 37.7],
  BALKH: P = [66.9, 36.8],
  TAX: P = [72.8, 33.7];
export const WAYS = {
  silk: [XIAN, DUN, [89.2, 42.9], [83, 41.7], KASH, SAMK, MERV, [51.4, 35.6], [44.6, 33.1], [38.3, 34.6], [36.2, 36.2]],
  silk2: [DUN, [79.9, 37.1], KASH],
  silkSea: [[113.6, 22.1], [112, 16], [107, 7], [104.7, 1.7], [104.4, 1.25], [103.6, 1.15], [101, 2.7], [97.5, 5.9], [95, 6.4], [90, 5.7], [80.5, 5.6], [77, 7.5], [75.6, 11.2], [65, 13], [52, 13.2], [45, 12], [43.3, 12.6], [41, 16], [37, 22], [35.8, 24.5]],
  budLand: [[85, 24.7], [77.7, 27.5], TAX, BALKH, KASH, DUN, XIAN],
  budSea: [[88.2, 21.4], [85, 17], [81.6, 12], [82.3, 8]],
  columbus: [[-6.95, 37.1], [-10, 34], [-14.8, 28.9], [-15.2, 27.6], [-17.3, 27.9], [-30, 28], [-50, 27], [-65, 25.5], [-74.3, 24]],
  chilli: [[-97.4, 18.5], [-95.8, 19.2], [-90, 23.5], [-84, 24], [-80.2, 25], [-79.5, 29], [-60, 36], [-30, 38], [-10, 36.7], [-6.6, 36.6]],
  potato: [[-70.5, -15], [-77.3, -12.1], [-82, -6.5], [-80.8, 1], [-79.5, 8.8], [-79.6, 9.7], [-82, 14.5], [-85.5, 21], [-84, 24], [-80.2, 25], [-79.5, 29], [-60, 36], [-30, 38], [-10, 36.7], [-6.6, 36.6]],
  india: [[-9.6, 38.5], [-13, 33], [-20, 27], [-26, 14], [-28, 0], [-32, -15], [-20, -32], [5, -38], [18, -36.5], [30, -34], [37, -26], [41.2, -15], [44, -10], [53, 2], [65, 11], [73.7, 15.4]],
  china: [[73.7, 15.4], [73.6, 13], [75.6, 11.2], [77, 7.5], [80.5, 5.6], [90, 5.7], [95, 6.4], [97.5, 5.9], [101, 2.7], [103.6, 1.15], [104.4, 1.25], [104.7, 1.7], [107, 7], [112, 16], [113.6, 22.1]],
  samosa: [[58.8, 36.2], MERV, SAMK, BALKH, [69.2, 34.5], TAX, [77.2, 28.6]],
  indus: [[67.2, 23.8], [62, 24.9], [58.8, 24.8], [57.2, 25.6], [56.55, 26.55], [54, 25.8], [51, 26.8], [49.8, 28.6], [48.7, 29.8]],
} satisfies Record<string, Way>;
/* rounds the corners a little; not so much that a sea route touches land */
const soft = (w: Way): P[] => {
  const p = w.map(([a, b]) => M(a, b)),
    o: P[] = [p[0]];
  for (let i = 1; i < p.length - 1; i++) {
    const near = (q: P): P => {
      const d = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]),
        k = Math.min(0.3, 26 / (d || 1));
      return [mix(p[i][0], q[0], k), mix(p[i][1], q[1], k)];
    };
    const a = near(p[i - 1]),
      b = near(p[i + 1]);
    o.push(a, [(a[0] + b[0] + 2 * p[i][0]) / 4, (a[1] + b[1] + 2 * p[i][1]) / 4], b);
  }
  return [...o, p[p.length - 1]];
};
/** the first part (0..1) of a way, and where its head is */
export const along = (w: Way, p: number): {d: string; x: number; y: number; a: number} => {
  const q = soft(w),
    seg = q.slice(1).map((b, i) => Math.hypot(b[0] - q[i][0], b[1] - q[i][1]));
  let left = seg.reduce((m, n) => m + n, 0) * cl(p),
    d = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`,
    x = q[0][0],
    y = q[0][1],
    a = 0;
  for (let i = 0; i < seg.length && left > 0; i++) {
    const k = Math.min(1, left / seg[i]);
    a = Math.atan2(q[i + 1][1] - q[i][1], q[i + 1][0] - q[i][0]);
    x = mix(q[i][0], q[i + 1][0], k);
    y = mix(q[i][1], q[i + 1][1], k);
    d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
    left -= seg[i];
  }
  return {d, x, y, a: (a * 180) / Math.PI};
};
export const Route: React.FC<{w: Way; p: number; c: string; sea?: boolean; wide?: number; head?: any; o?: number}> = ({w, p, c, sea, wide = 7, head, o = 1}) => {
  if (p <= 0 || o <= 0) return null;
  const q = along(w, p);
  return (
    <g opacity={o}>
      <path d={q.d} fill="none" stroke="#fffdf4" strokeWidth={wide * 1.9} strokeLinejoin="round" strokeLinecap="round" opacity={0.85} />
      <path d={q.d} fill="none" stroke={c} strokeWidth={wide} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={sea ? undefined : `${wide * 2.2} ${wide * 1.9}`} />
      {head && p > 0.07 && p < 1 && <g transform={`translate(${q.x} ${q.y}) scale(${Math.cos((q.a * Math.PI) / 180) < 0 ? -1 : 1} 1)`}>{head}</g>}
    </g>
  );
};
/** a tiny ship for the head of a sea route (faces right) */
export const Boat: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} stroke={OUT} strokeWidth={3} strokeLinejoin="round">
    <path d="M0 -8V-46" strokeWidth={4} />
    <path d="M-16 -42H14Q26 -26 12 -12H-14Q-6 -26 -16 -42Z" fill="#fffaf0" />
    <path d="M-28 -8H30L20 10H-18Z" fill="url(#qHull)" />
  </g>
);
const PEAKS: [number, number, number][] = [
  ...([[-78, -6], [-77, -9.500], [-75, -12.500], [-71.500, -15], [-69, -18.500], [-68.500, -23], [-69.800, -28], [-70, -33], [-71.500, -39], [-76.500, 2], [-74, 6]] as P[]).map(([a, b], i) => [a, b, 1.05 - (i % 3) * 0.12] as [number, number, number]),
  ...([[74, 35.500], [77.500, 32.500], [81, 30], [85, 28.400], [89, 28.200], [93, 29], [79, 35], [84, 34.500], [90, 34], [71, 37.800], [86, 42.500], [79, 42.300]] as P[]).map(([a, b], i) => [a, b, 1.15 - (i % 3) * 0.14] as [number, number, number]),
  ...([[-107, 40], [-110, 45], [-115, 50], [-106, 34], [-104, 25], [-100, 19.500], [8, 46], [12, 46.500], [45, 41.500], [52, 33], [38, 8]] as P[]).map(([a, b]) => [a, b, 0.7] as [number, number, number]),
];
export type Eye = {x: number; y: number; z: number};
/** camera stops on the map: [time, lon, lat, zoom] */
export const over = (t: number, stops: [number, number, number, number][]): Eye => ({
  x: kf(t, stops.map((s) => [s[0], M(s[1], 0)[0]])) + sn(t, 8.1) * 3,
  y: kf(t, stops.map((s) => [s[0], M(0, s[2])[1]])) + sn(t, 6.7, 0.3) * 2,
  z: Math.exp(kf(t, stops.map((s) => [s[0], Math.log(s[3])]))),
});
export const Globe: React.FC<{children?: any; under?: any; plain?: boolean}> = ({children, under, plain}) => (
  <g>
    <rect x={-600} y={-400} width={4000} height={2200} fill="url(#qSea)" />
    <g stroke="#ffffff" strokeWidth={2} opacity={0.5}>
      {[...Array(10)].map((_, i) => (
        <path key={i} d={`M${50 + i * 300} -400V1800`} />
      ))}
      {[...Array(6)].map((_, i) => (
        <path key={i} d={`M-600 ${120 + i * 200}H3400`} />
      ))}
    </g>
    <g fill="none" stroke="#7cc3cf" strokeWidth={3} strokeLinecap="round" opacity={0.7}>
      {[...Array(plain ? 0 : 46)].map((_, i) => (
        <path key={i} d={`M${rnd(i) * 2800} ${rnd(i * 3.7) * 1340}q8 -7 16 0t16 0`} />
      ))}
    </g>
    <path d={LAND} fill="none" stroke="#7fcbd6" strokeWidth={16} strokeLinejoin="round" opacity={0.55} />
    <path d={LAND} transform="translate(3 6)" fill="#3a6f7a" opacity={0.3} />
    <path d={LAND} fill="url(#qLand)" stroke="#a9824a" strokeWidth={3} strokeLinejoin="round" />
    {under}
    {PEAKS.map(([a, b, s], i) => {
      const [x, y] = M(a, b);
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
          <path d="M-20 9L-2 -20L18 9Z" fill="#e0bd84" stroke="#9c7440" strokeWidth={2.600} />
          <path d="M-2 -20L18 9H2L-3 -6Z" fill="#c09758" />
          <path d="M-8 -9L-2 -20L5 -9L0 -6L-3 -10Z" fill="#fff" />
        </g>
      );
    })}
    {children}
  </g>
);
/** the map filling the screen */
export const MapShot: React.FC<{e: Eye; r?: number; under?: any; children?: any; plain?: boolean}> = ({e, r = 0, under, children, plain}) => (
  <g transform={`translate(960 540) rotate(${r}) scale(${e.z}) translate(${-e.x} ${-e.y})`}>
    <Globe under={under} plain={plain}>
      {children}
    </Globe>
  </g>
);
/** where a place on the map is on the screen */
export const onMap = (e: Eye, lon: number, lat: number): P => {
  const [x, y] = M(lon, lat);
  return [960 + (x - e.x) * e.z, 540 + (y - e.y) * e.z];
};
/** a name on the map, dark with a white edge */
export const Name: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string; o?: number; anchor?: 'start' | 'middle' | 'end'; children: string}> = ({t, a, x, y, s = 44, c = NAVY, o = 1, anchor = 'middle', children}) => {
  const p = pr(t, a, a + 0.35, eio);
  return p <= 0 ? null : (
    <text x={x} y={y + (1 - p) * 12} textAnchor={anchor} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke="#fffdf4" strokeWidth={s * 0.24} strokeLinejoin="round" paintOrder="stroke" opacity={p * o}>
      {children}
    </text>
  );
};
export const Pin: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string}> = ({t, a, x, y, s = 1, c = '#ef4b3a'}) => {
  const p = pr(t, a, a + 0.3, back);
  return t < a ? null : (
    <g transform={`translate(${x} ${y - (1 - p) * 60}) scale(${s * Math.max(0.01, p)})`} stroke={OUT} strokeWidth={4} strokeLinejoin="round">
      <ellipse rx={12} ry={4} fill="#3a2410" opacity={0.3} stroke="none" />
      <path d="M0 0Q-26 -34 -26 -54A26 26 0 0 1 26 -54Q26 -34 0 0Z" fill={c} />
      <circle cy={-54} r={10} fill="#fff" strokeWidth={3} />
    </g>
  );
};
/** a small card with a piece of the map on it: centre lon, lat and zoom; 0,0 = its middle, 440 x 340 */
export const Card: React.FC<{lon: number; lat: number; z: number; id: string; title: string; open?: number; s?: number; children?: any}> = ({lon, lat, z, id, title, open = 1, s = 1, children}) => {
  const [x, y] = M(lon, lat);
  return open <= 0 ? null : (
    <g transform={`scale(${s} ${s * open})`}>
      <rect x={-214} y={-164} width={440} height={400} rx={14} fill="#3a2410" opacity={0.16} />
      <rect x={-220} y={-170} width={440} height={400} rx={14} fill="url(#qPaper)" stroke="#8a6d42" strokeWidth={5} />
      <clipPath id={id}>
        <rect x={-200} y={-150} width={400} height={300} rx={8} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`scale(${z}) translate(${-x} ${-y})`}>
          <Globe plain>{children}</Globe>
        </g>
      </g>
      <text y={204} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={title.length > 10 ? 42 : 50} fill={NAVY}>
        {title}
      </text>
    </g>
  );
};
