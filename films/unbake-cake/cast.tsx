// The cast, props and sets of this film. The girl and the places are painted (pictures.json); the cake and everything in the kitchen that acts is drawn here.
import React from 'react';
import {Arc, Eye, Glow, Motes, Pic, Place, Txt, back, blink, cl, ei, fontFamily, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INKY = '#4a2410', // outline of everything baked
  NAVY = '#22304f', // outline of everything cool, and lettering
  PINK = '#e23370',
  BLUE = '#2b7fcf',
  GOLDY = '#e08a10';

/* ---- the girl ---- */
const skin = {skin: '#de9a61', brow: '#1d1d24', lips: '#8c3030'};
const PEOPLE = {
  proud: {face: [346, 222, 52], size: 1.75, ...skin},
  gasp: {face: [340, 218, 50], size: 1.7, ...skin},
  think: {face: [252, 196, 44], size: 1.35, ...skin},
  carry: {face: [365, 200, 44], size: 1.6, ...skin},
  crumble: {face: [414, 226, 39], size: 1.5, tilt: 7, ...skin},
  pour: {face: [458, 216, 41], size: 1.55, tilt: -4, ...skin},
  cheer: {face: [354, 292, 46], size: 1.55, tilt: -5, ...skin},
} satisfies Record<string, Person>;
type Pose = keyof typeof PEOPLE;
const people = makePeople(PEOPLE as Record<Pose, Person>, 'proud');
/** where a pixel of a pose lands; gh = her full height on the screen */
export const at = people.at;
type GirlP = {t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; shut?: number};
export const Girl: React.FC<GirlP> = (p) => {
  if (p.id !== 'carry') return <people.Kid {...p} />;
  // the only pose seen from the side: one eye, and the mouth on the edge of the face
  const {t, x, y, gh, mood = 'calm', lx = 0.5, ly = 0, a = 0, flip} = p,
    k = gh / 1562,
    big = mood === 'shock',
    joy = mood === 'happy' || mood === 'laugh';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(-400 -1541)`}>
      <Pic id="carry" x={0} y={0} w={800} />
      <Eye x={358} y={206} r={big ? 27 : 23} ry={big ? 37 : 31} lx={lx} ly={ly} p={big ? 0.42 : 0.62} skin={skin.skin} closed={joy ? 1 : blink(t, 0.3)} happy={joy} brow={[0.6, mood === 'worry' ? -14 : 4, 4]} bc={skin.brow} line="#1c1c33" />
      <ellipse cx={334} cy={258} rx={18} ry={11} fill="#f0584a" opacity=".35" />
      {big ? <ellipse cx={384} cy={270} rx={9} ry={14} fill="#6b2230" /> : <Arc x={384} y={mood === 'worry' ? 276 : 266} w={36} b={mood === 'worry' ? -11 : 14} s={8} c={skin.lips} />}
    </g>
  );
};
/** cuts off whatever is below the far edge of a table, so she stands behind it */
export const Behind: React.FC<{id: string; y: number; children: any}> = ({id, y, children}) => (
  <g>
    <clipPath id={id}>
      <rect x={-900} y={-900} width={3800} height={y + 900} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** a jump from moment a: how high (y) and how squashed (q) */
export const hop = (t: number, a: number, h = 70, d = 0.46) => {
  const p = (t - a) / d;
  if (p < -0.3 || p > 1.7) return {y: 0, q: 0};
  if (p < 0) return {y: 0, q: 0.16 * Math.sin(((p + 0.3) / 0.3) * Math.PI)};
  if (p < 1) return {y: -4 * h * p * (1 - p), q: -0.12 * Math.sin(p * Math.PI)};
  return {y: 0, q: 0.2 * Math.sin(((p - 1) / 0.7) * Math.PI * 2) * (1 - (p - 1) / 0.7)};
};
export const hops = (t: number, as: number[], h = 70, d = 0.46) => as.map((a) => hop(t, a, h, d)).reduce((s, q) => ({y: s.y + q.y, q: s.q + q.q}), {y: 0, q: 0});

/** a soft puff of flour or air */
export const Puff: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string; seed?: number}> = ({t, a, x, y, r = 160, n = 13, c = '#ffffff', seed = 0}) => {
  const p = (t - a) / 0.75;
  if (p <= 0 || p >= 1) return null;
  const e = 1 - (1 - p) ** 3;
  return (
    <g opacity={cl((1 - p) * 1.7) * 0.9}>
      {[...Array(n)].map((_, i) => {
        const g = (Math.PI * 2 * i) / n + rnd(i + seed) * 0.6,
          q = 0.75 + 0.45 * rnd(i * 3 + seed);
        const cx = x + Math.cos(g) * r * e * q,
          cy = y + Math.sin(g) * r * 0.45 * e * q - 26 * e,
          R = r * 0.17 * (0.6 + rnd(i * 5 + seed)) * (1 - p * 0.55);
        return (
          <g key={i} fill={c}>
            <circle cx={cx} cy={cy} r={R * 1.3} opacity=".35" />
            <circle cx={cx} cy={cy} r={R} opacity=".6" />
          </g>
        );
      })}
    </g>
  );
};

/* ---- colours that give everything volume; put one <Paint/> in every scene ---- */
const Stops: React.FC<{s: [number, string, number?][]}> = ({s}) => (
  <>
    {s.map(([o, c, a], i) => (
      <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />
    ))}
  </>
);
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="uSide" x1="0" x2="1">
      <Stops s={[[0, '#ffd36a'], [0.22, '#ffe594'], [0.55, '#ffcb55'], [0.85, '#f0a53a'], [1, '#d98427']]} />
    </linearGradient>
    <linearGradient id="uRaw" x1="0" x2="1">
      <Stops s={[[0, '#fff0c2'], [0.25, '#fffbe6'], [0.6, '#ffeebb'], [1, '#efcf8d']]} />
    </linearGradient>
    <radialGradient id="uTop" cx=".38" cy=".3" r=".85">
      <Stops s={[[0, '#ffc676'], [0.35, '#e8963f'], [0.8, '#bf6a22'], [1, '#a35418']]} />
    </radialGradient>
    <linearGradient id="uCrust" x1="0" x2="0" y1="0" y2="1">
      <Stops s={[[0, '#b9631f', 0.95], [0.45, '#d58a35', 0.65], [1, '#e9a845', 0]]} />
    </linearGradient>
    <linearGradient id="uCut" x1="0" x2="0" y1="0" y2="1">
      <Stops s={[[0, '#ffd36a'], [0.3, '#ffe39a'], [1, '#ffd06a']]} />
    </linearGradient>
    <linearGradient id="uGlaze" x1="0" x2="0" y1="0" y2="1">
      <Stops s={[[0, '#fff6cf', 0.66], [0.45, '#ffe07c', 0.6], [1, '#ffcf4e', 0.78]]} />
    </linearGradient>
    <linearGradient id="uChina" x1="0" x2="1">
      <Stops s={[[0, '#e9f3fb'], [0.25, '#ffffff'], [0.7, '#eaf1fa'], [1, '#bccfe6']]} />
    </linearGradient>
    <linearGradient id="uBlue" x1="0" x2="1">
      <Stops s={[[0, '#a6d8f6'], [0.25, '#d3eefd'], [0.6, '#93c9ee'], [1, '#5b97cb']]} />
    </linearGradient>
    <radialGradient id="uPink" cx=".36" cy=".25" r=".9">
      <Stops s={[[0, '#ff9cbd'], [0.4, '#f0447f'], [1, '#b51c55']]} />
    </radialGradient>
    <radialGradient id="uLit" cx=".4" cy=".3" r=".9">
      <Stops s={[[0, '#fffbd8'], [0.4, '#ffd84a'], [1, '#f39a16']]} />
    </radialGradient>
    <radialGradient id="uSugar" cx=".36" cy=".2" r="1">
      <Stops s={[[0, '#ffffff'], [0.55, '#fdf6fb'], [1, '#dccfe6']]} />
    </radialGradient>
    <linearGradient id="uButter" x1="0" x2="1" y1="0" y2="1">
      <Stops s={[[0, '#fff6b4'], [0.5, '#ffe36e'], [1, '#f2b838']]} />
    </linearGradient>
    <linearGradient id="uMelt" x1="0" x2="1" y1="0" y2="1">
      <Stops s={[[0, '#fff0a0'], [0.4, '#ffd242'], [1, '#eda01c']]} />
    </linearGradient>
    <radialGradient id="uLemon" cx=".35" cy=".28" r=".9">
      <Stops s={[[0, '#fffdc4'], [0.45, '#ffe83e'], [1, '#eab308']]} />
    </radialGradient>
    <radialGradient id="uSoda" cx=".35" cy=".25" r=".95">
      <Stops s={[[0, '#ffffff'], [0.6, '#eef4ff'], [1, '#b9cbea']]} />
    </radialGradient>
    <radialGradient id="uBub" cx=".4" cy=".36" r=".68">
      <Stops s={[[0, '#ffffff', 0.55], [0.55, '#dff5ff', 0.5], [0.84, '#a8dcf8', 0.72], [1, '#d9b6f2', 0.92]]} />
    </radialGradient>
    <linearGradient id="uIce" x1="0" x2="1" y1="0" y2="1">
      <Stops s={[[0, '#ffffff', 0.95], [0.5, '#c5ebfb', 0.88], [1, '#7fc3e8', 0.92]]} />
    </linearGradient>
    <radialGradient id="uBisc" cx=".36" cy=".28" r=".9">
      <Stops s={[[0, '#ffe2ab'], [0.55, '#efb765'], [1, '#c98434']]} />
    </radialGradient>
    <linearGradient id="uSteel" x1="0" x2="0" y1="0" y2="1">
      <Stops s={[[0, '#ffffff'], [0.4, '#cddbe6'], [0.6, '#9fb4c6'], [1, '#dfe9f1']]} />
    </linearGradient>
    <linearGradient id="uMint" x1="0" x2="1">
      <Stops s={[[0, '#c9f0e2'], [0.25, '#e9fbf4'], [0.65, '#b4e4d3'], [1, '#8fcbb8']]} />
    </linearGradient>
    <linearGradient id="uCopper" x1="0" x2="1">
      <Stops s={[[0, '#ffc49a'], [0.25, '#ffe0c4'], [0.6, '#ec9763'], [1, '#bb5f33']]} />
    </linearGradient>
    <linearGradient id="uWax" x1="0" x2="1">
      <Stops s={[[0, '#fff3f6'], [0.3, '#ffffff'], [1, '#ffcfdd']]} />
    </linearGradient>
    <radialGradient id="uFlame" cx=".5" cy=".72" r=".75">
      <Stops s={[[0, '#ffffff'], [0.35, '#fff3a0'], [0.7, '#ffc02e'], [1, '#ff8a2a']]} />
    </radialGradient>
    <linearGradient id="uJug" x1="0" x2="1">
      <Stops s={[[0, '#ffffff', 0.75], [0.2, '#e4f6ff', 0.35], [0.75, '#d5effc', 0.3], [1, '#a9d6ee', 0.7]]} />
    </linearGradient>
    <linearGradient id="uWater" x1="0" x2="0" y1="0" y2="1">
      <Stops s={[[0, '#d3f3ff', 0.85], [1, '#8fd3f2', 0.85]]} />
    </linearGradient>
    <linearGradient id="uWood" x1="0" x2="1">
      <Stops s={[[0, '#f4c98c'], [0.35, '#ffe0ae'], [1, '#c98a48']]} />
    </linearGradient>
    <radialGradient id="uWarm" cx=".5" cy=".7" r=".8">
      <Stops s={[[0, '#fff6d2'], [0.6, '#ffd890'], [1, '#ffb877']]} />
    </radialGradient>
  </defs>
);

/* ---- one family of faces for everything that is not a person ---- */
export type Feel = 'joy' | 'calm' | 'hope' | 'oh' | 'worry' | 'strain' | 'bliss' | 'sly' | 'cold' | 'proud';
export const Mug: React.FC<{t: number; r: number; feel?: Feel; lx?: number; ly?: number; seed?: number; ink?: string; blush?: string}> = ({t, r, feel = 'calm', lx = 0, ly = 0, seed = 0, ink = INKY, blush = '#ff6f7d'}) => {
  const shut = feel === 'joy' || feel === 'bliss' || feel === 'strain' || feel === 'proud',
    bl = shut ? 0 : blink(t, seed),
    big = feel === 'oh' ? 1.22 : feel === 'hope' ? 1.12 : 1,
    w = r * 0.075;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * r * 0.37} ${-r * 0.08})`}>
          <ellipse cx={d * r * 0.2} cy={r * 0.34} rx={r * 0.15} ry={r * 0.095} fill={blush} opacity=".5" stroke="none" />
          {feel === 'strain' ? (
            <path d={`M${-d * r * 0.13} ${-r * 0.13}L${d * r * 0.1} 0L${-d * r * 0.13} ${r * 0.13}`} transform={`scale(-1 1)`} stroke={ink} strokeWidth={w} fill="none" />
          ) : shut ? (
            <path d={`M${-r * 0.15} ${feel === 'bliss' ? -r * 0.02 : r * 0.05}q${r * 0.15} ${feel === 'bliss' ? r * 0.16 : -r * 0.22} ${r * 0.3} 0`} stroke={ink} strokeWidth={w} fill="none" />
          ) : bl > 0.7 ? (
            <path d={`M${-r * 0.14} 0h${r * 0.28}`} stroke={ink} strokeWidth={w} />
          ) : (
            <g transform={`scale(${big} ${big * (1 - bl * 0.8)})`}>
              <ellipse rx={r * 0.175} ry={r * 0.225} fill="#fff" stroke={ink} strokeWidth={r * 0.035} />
              <ellipse cx={lx * r * 0.075} cy={ly * r * 0.09} rx={r * (feel === 'oh' ? 0.075 : 0.105)} ry={r * (feel === 'oh' ? 0.09 : 0.135)} fill={ink} />
              <circle cx={lx * r * 0.075 + r * 0.04} cy={ly * r * 0.09 - r * 0.05} r={r * 0.037} fill="#fff" />
              {feel === 'hope' && <circle cx={lx * r * 0.075 - r * 0.045} cy={ly * r * 0.09 + r * 0.06} r={r * 0.024} fill="#fff" />}
            </g>
          )}
          {(feel === 'worry' || feel === 'hope' || feel === 'cold') && <path d={`M${-d * r * 0.17} ${-r * (feel === 'hope' ? 0.38 : 0.36)}L${d * r * 0.13} ${-r * 0.29}`} stroke={ink} strokeWidth={w * 0.85} />}
          {feel === 'sly' && <path d={`M${-d * r * 0.2} ${-r * 0.17}L${d * r * 0.18} ${-r * 0.3}`} stroke={ink} strokeWidth={w * 1.1} />}
        </g>
      ))}
      {feel === 'joy' || feel === 'proud' ? (
        <g>
          <path d={`M${-r * 0.21} ${r * 0.17}Q0 ${r * 0.24} ${r * 0.21} ${r * 0.17}Q${r * 0.17} ${r * 0.44} 0 ${r * 0.44}Q${-r * 0.17} ${r * 0.44} ${-r * 0.21} ${r * 0.17}Z`} fill="#8f2440" stroke={ink} strokeWidth={r * 0.035} />
          <path d={`M${-r * 0.11} ${r * 0.38}Q0 ${r * 0.27} ${r * 0.11} ${r * 0.38}Q0 ${r * 0.47} ${-r * 0.11} ${r * 0.38}Z`} fill="#ff7f8e" />
        </g>
      ) : feel === 'oh' ? (
        <ellipse cy={r * 0.29} rx={r * 0.075} ry={r * 0.105} fill="#8f2440" stroke={ink} strokeWidth={r * 0.035} />
      ) : feel === 'cold' || feel === 'strain' ? (
        <g>
          <rect x={-r * 0.2} y={r * 0.2} width={r * 0.4} height={r * 0.16} rx={r * 0.06} fill="#fff" stroke={ink} strokeWidth={r * 0.04} />
          <path d={`M${-r * 0.1} ${r * 0.2}v${r * 0.16}M0 ${r * 0.2}v${r * 0.16}M${r * 0.1} ${r * 0.2}v${r * 0.16}M${-r * 0.2} ${r * 0.28}h${r * 0.4}`} stroke={ink} strokeWidth={r * 0.024} />
        </g>
      ) : feel === 'worry' ? (
        <path d={`M${-r * 0.14} ${r * 0.32}q${r * 0.07} ${-r * 0.09} ${r * 0.14} 0t${r * 0.14} 0`} stroke={ink} strokeWidth={w} fill="none" />
      ) : (
        <path d={`M${-r * 0.15} ${r * 0.21}Q${feel === 'sly' ? r * 0.08 : 0} ${r * 0.4} ${r * 0.15} ${r * (feel === 'sly' ? 0.17 : 0.21)}`} stroke={ink} strokeWidth={w} fill="none" />
      )}
    </g>
  );
};
/** a very small face, for crowds */
export const Mini: React.FC<{r: number; joy?: boolean; ink?: string; lx?: number; shut?: boolean}> = ({r, joy, ink = INKY, lx = 0, shut}) => (
  <g strokeLinecap="round" fill="none" stroke={ink} strokeWidth={r * 0.13}>
    {[-1, 1].map((d) => (joy || shut ? <path key={d} d={`M${d * r * 0.32 - r * 0.13} ${-r * 0.02}q${r * 0.13} ${shut ? r * 0.12 : -r * 0.2} ${r * 0.26} 0`} /> : <ellipse key={d} cx={d * r * 0.32 + lx * r * 0.06} cy={-r * 0.06} rx={r * 0.1} ry={r * 0.15} fill={ink} stroke="none" />))}
    <path d={`M${-r * 0.17} ${r * 0.2}Q0 ${r * 0.42} ${r * 0.17} ${r * 0.2}`} />
  </g>
);

/* ---- THE CAKE. x,y = the middle of its base. At s = 1 it is 400 wide and 250 tall ---- */
const CR = 200,
  CH = 250;
const pores = [...Array(54)].map((_, i) => {
  const a = (rnd(i * 3.7 + 2) - 0.5) * 2.75;
  return {x: Math.sin(a) * CR * 0.965, c: Math.cos(a), y: -14 - rnd(i * 5.3 + 1) * (CH - 62), r: 2.5 + rnd(i * 9.1) * 6};
});
const wall = (k: number) => `M${-CR} ${-CH}L${-CR * 0.965} 0A${CR * 0.965} ${CR * k} 0 0 0 ${CR * 0.965} 0L${CR} ${-CH}A${CR} ${CR * k} 0 0 1 ${-CR} ${-CH}Z`;
export type CakeP = {
  t: number;
  x: number;
  y: number;
  s?: number;
  feel?: Feel;
  lx?: number;
  ly?: number;
  /** squash (+) or stretch (-) */
  q?: number;
  lean?: number;
  /** 0 raw batter, 1 golden and brown */
  bake?: number;
  glaze?: number;
  cold?: number;
  steam?: number;
  base?: 'stand' | 'plate' | 'none';
  /** where the hands are, from the shoulders */
  l?: P;
  r?: P;
  arms?: boolean;
  /** how far we look down on it */
  k?: number;
  gone?: number[];
  poked?: number;
  children?: any;
};
const Arms: React.FC<{l: P; r: P; x: number; y: number; w?: number; c?: string; ink?: string}> = ({l, r, x, y, w = 17, c = '#ffcb55', ink = INKY}) => (
  <g fill="none" strokeLinecap="round">
    {([[-1, l], [1, r]] as [number, P][]).map(([d, h]) => {
      const p = `M${d * x} ${y}Q${d * (x + h[0] * 0.75)} ${y + h[1] * 0.1 + 14} ${d * (x + h[0])} ${y + h[1]}`;
      return (
        <g key={d}>
          <path d={p} stroke={ink} strokeWidth={w + 8} />
          <path d={p} stroke={c} strokeWidth={w} />
          <circle cx={d * (x + h[0])} cy={y + h[1]} r={w * 1.02} fill="#fff" stroke={ink} strokeWidth={4.5} />
          <path d={`M${d * (x + h[0] - w * 0.7)} ${y + h[1] - w * 0.6}q${d * -w * 0.5} ${-w * 0.7} ${d * w * 0.4} ${-w * 0.9}`} stroke={ink} strokeWidth={4} />
        </g>
      );
    })}
  </g>
);
export const Stand: React.FC<{w?: number; h?: number}> = ({w = 260, h = 70}) => (
  <g stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <path d={`M${-w * 0.16} 0Q${-w * 0.1} ${h * 0.55} ${-w * 0.42} ${h * 0.9}A${w * 0.42} ${w * 0.075} 0 0 0 ${w * 0.42} ${h * 0.9}Q${w * 0.1} ${h * 0.55} ${w * 0.16} 0Z`} fill="url(#uBlue)" />
    <ellipse rx={w} ry={w * 0.19} fill="url(#uBlue)" cy={9} />
    <ellipse rx={w} ry={w * 0.19} fill="url(#uChina)" />
    <ellipse rx={w * 0.88} ry={w * 0.155} fill="none" stroke="#a9cdea" strokeWidth={4} />
    {[...Array(15)].map((_, i) => {
      const a = Math.PI * (0.03 + (0.94 * i) / 14);
      return <circle key={i} cx={Math.cos(a) * w * 0.985} cy={Math.sin(a) * w * 0.19 + 10} r={9} fill="#ff9dbd" strokeWidth={3} />;
    })}
  </g>
);
export const Plate: React.FC<{w?: number; c?: string}> = ({w = 260, c = '#ff9dbd'}) => (
  <g stroke={NAVY} strokeWidth={5}>
    <ellipse cy={9} rx={w * 0.97} ry={w * 0.17} fill="#c4d6ea" />
    <ellipse rx={w} ry={w * 0.17} fill="url(#uChina)" />
    <ellipse rx={w * 0.94} ry={w * 0.15} fill="none" stroke={c} strokeWidth={6} />
  </g>
);
const Steam: React.FC<{t: number; o: number; y: number; w?: number}> = ({t, o, y, w = 110}) => (
  <g opacity={o} fill="none" strokeLinecap="round">
    {[0, 1, 2, 3].map((i) => {
      const p = (t * 0.32 + i * 0.27) % 1,
        x = (i - 1.5) * w * 0.66 + sn(t, 3, i * 0.3) * 8,
        Y = y - 26 - p * 150;
      return (
        <g key={i} opacity={Math.sin(p * Math.PI)}>
          <path d={`M${x} ${Y}q${22 * (i % 2 ? 1 : -1)} -28 0 -56t0 -56`} stroke="#fff" strokeWidth={22} opacity=".5" />
          <path d={`M${x} ${Y}q${22 * (i % 2 ? 1 : -1)} -28 0 -56t0 -56`} stroke="#fff" strokeWidth={11} />
        </g>
      );
    })}
  </g>
);
const dripX = [-186, -150, -104, -58, -6, 44, 92, 138, 180],
  dripH = [54, 108, 74, 34, 46, 30, 88, 60, 100];
const Glazing: React.FC<{g: number; k: number}> = ({g, k}) => {
  if (g <= 0) return null;
  const top = -CH,
    edge = (x: number) => top + Math.sqrt(Math.max(0, 1 - (x / CR) ** 2)) * CR * k;
  let d = `M${-CR} ${top}`;
  dripX.forEach((x, i) => {
    const h = dripH[i] * cl(g * 1.7 - 0.7) + 8,
      w = 17;
    d += `L${x - w} ${edge(x - w)}V${edge(x) + h - w}A${w} ${w} 0 0 0 ${Math.min(x + w, CR)} ${edge(x) + h - w}V${edge(Math.min(x + w, CR))}`;
  });
  d += `L${CR} ${top}A${CR} ${CR * k + 24} 0 0 0 ${-CR} ${top}Z`;
  return (
    <g opacity={cl(g * 3)}>
      <path d={d} fill="url(#uGlaze)" stroke="#e08f24" strokeWidth={3.5} strokeLinejoin="round" />
      <path d={`M-150 ${-CH - 6}Q-96 ${-CH - 44} -10 ${-CH - 50}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity=".95" />
      <ellipse cx={60} cy={-CH - 40} rx={34} ry={7} fill="#fff" opacity=".9" />
      {dripX.map((x, i) => (i % 2 ? <path key={i} d={`M${x - 7} ${edge(x) + 8}v${Math.max(2, dripH[i] * cl(g * 1.7 - 0.7) - 26)}`} stroke="#fffbe0" strokeWidth={7} strokeLinecap="round" opacity=".9" /> : null))}
    </g>
  );
};
/** the slices, numbered from the one in front (0, with the face) round the cake */
const Wedges: React.FC<{gone: number[]; k: number; glaze: number}> = ({gone, k, glaze}) => {
  const R = CR,
    P2 = (a: number, h: number): P => [R * Math.cos(a), R * k * Math.sin(a) - h],
    here = (i: number) => !gone.includes((i + 8) % 8);
  return (
    <g stroke={INKY} strokeWidth={4.5} strokeLinejoin="round">
      {[...Array(8)]
        .map((_, i) => ({i, m: ((90 + 45 * i) * Math.PI) / 180}))
        .filter(({i}) => here(i))
        .sort((p, q) => Math.sin(p.m) - Math.sin(q.m))
        .map(({i, m}) => {
          const h = Math.PI / 8,
            a0 = m - h,
            a1 = m + h,
            face = (a: number, key: string) => {
              const [x1, y1] = P2(a, 0),
                [x2, y2] = P2(a, CH);
              return (
                <g key={key}>
                  <path d={`M0 0L${x1} ${y1}L${x2} ${y2}L0 ${-CH}Z`} fill="url(#uCut)" />
                  <path d={`M0 ${-CH}L${x2} ${y2}L${mix(x2, x1, 0.09)} ${mix(y2, y1, 0.09)}L0 ${-CH * 0.91}Z`} fill="#c67429" stroke="none" />
                  {[...Array(30)].map((_, j) => {
                    const u = 0.1 + rnd(j * 3 + i) * 0.8,
                      v = 0.06 + rnd(j * 7 + i) * 0.78;
                    return <ellipse key={j} cx={x1 * u} cy={y1 * u - CH * v} rx={Math.max(1.2, Math.abs(x1 / R) * (2.5 + 4 * rnd(j)))} ry={2.5 + 3.5 * rnd(j * 2)} fill={j % 4 ? '#e0a03c' : '#fff0c0'} stroke="none" />;
                  })}
                </g>
              );
            };
          const wa = (() => {
            const A = [a0, a1].map((a) => Math.atan2(Math.sin(a), Math.cos(a)));
            // the part of the outside that faces us
            const s = A[0];
            let e = A[1];
            if (e < s) e += Math.PI * 2;
            const from = Math.max(s, 0),
              to = Math.min(e, Math.PI);
            return to - from > 0.02 ? [from, to] : null;
          })();
          const [tx0, ty0] = P2(a0, CH),
            [tx1, ty1] = P2(a1, CH);
          return (
            <g key={i}>
              {!here(i - 1) && -Math.cos(a0) > 0.01 && face(a0, 'a')}
              {!here(i + 1) && Math.cos(a1) > 0.01 && face(a1, 'b')}
              {wa &&
                (() => {
                  const [x0, y0] = P2(wa[0], 0),
                    [x1, y1] = P2(wa[1], 0);
                  return (
                    <g>
                      <path d={`M${x0} ${y0}A${R} ${R * k} 0 0 1 ${x1} ${y1}V${y1 - CH}A${R} ${R * k} 0 0 0 ${x0} ${y0 - CH}Z`} fill={mixc('#ffdc80', '#f0a63c', cl((Math.cos((wa[0] + wa[1]) / 2) + 0.6) / 1.6))} />
                      <path d={`M${x0} ${y0 - CH}A${R} ${R * k} 0 0 1 ${x1} ${y1 - CH}v34A${R} ${R * k} 0 0 0 ${x0} ${y0 - CH + 34}Z`} fill={glaze > 0 ? '#ffc246' : '#c8762b'} opacity=".8" stroke="none" />
                      {[0.22, 0.5, 0.78].map((u, j) => {
                        const [px, py] = P2(mix(wa[0], wa[1], u), 40 + 130 * rnd(i * 3 + j * 5));
                        return <ellipse key={j} cx={px} cy={py} rx={4} ry={6} fill="#dd9530" stroke="none" opacity=".7" />;
                      })}
                    </g>
                  );
                })()}
              <path d={`M0 ${-CH}L${tx0} ${ty0}A${R} ${R * k} 0 0 1 ${tx1} ${ty1}Z`} fill="url(#uTop)" />
              {glaze > 0 && <path d={`M0 ${-CH}L${tx0} ${ty0}A${R} ${R * k} 0 0 1 ${tx1} ${ty1}Z`} fill="url(#uGlaze)" />}
              <path d={`M${tx0 * 0.3} ${mix(-CH, ty0, 0.3)}L${mix(tx0, tx1, 0.3) * 0.8} ${mix(-CH, mix(ty0, ty1, 0.3), 0.8)}`} stroke="#ffe6a0" strokeWidth={9} strokeLinecap="round" opacity=".55" />
            </g>
          );
        })}
    </g>
  );
};
export const Cake: React.FC<CakeP> = ({t, x, y, s = 1, feel = 'calm', lx = 0, ly = 0, q = 0, lean = 0, bake = 1, glaze = 0, cold = 0, steam = 0, base = 'stand', l = [52, 48], r = [52, 48], arms = true, k = 0.24, gone, poked = 0, children}) => {
  const br = sn(t, 2.6) * 0.008,
    lift = base === 'stand' ? 76 : base === 'plate' ? 10 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {base !== 'none' && <ellipse cy={base === 'stand' ? 4 : 14} rx={base === 'stand' ? 160 : 270} ry={base === 'stand' ? 26 : 34} fill="#56406e" opacity=".22" />}
      <g transform={`translate(0 ${-lift})`}>
        {base === 'stand' && <Stand />}
        {base === 'plate' && <Plate />}
        <ellipse cy={8} rx={CR * 1.06} ry={CR * k * 1.05} fill="#7a5a86" opacity={(base === 'none' ? 0 : 0.28) * (gone && gone.length > 5 ? 0 : 1)} />
        <g transform={`skewX(${lean}) scale(${1 + q * 0.6 + br} ${1 - q - br})`}>
          {arms && !gone && <Arms l={l} r={r} x={CR - 8} y={-CH * 0.42} />}
          {gone && gone.length ? (
            <Wedges gone={gone} k={k} glaze={glaze} />
          ) : (
            <g strokeLinejoin="round">
              <path d={wall(k)} fill="url(#uRaw)" stroke={INKY} strokeWidth={6} />
              <path d={wall(k)} fill="url(#uSide)" opacity={cl(bake * 1.6)} stroke={INKY} strokeWidth={6} />
              {pores.map((p, i) => (
                <g key={i} opacity={cl(bake * 2 - 0.4)}>
                  <ellipse cx={p.x} cy={p.y + p.c * CR * k * 0.9 * (1 + p.y / CH / 9)} rx={p.r * (0.25 + 0.75 * p.c)} ry={p.r * 0.85} fill={i % 3 ? '#e09a34' : '#c97d22'} opacity=".62" />
                  <path d={`M${p.x - p.r * 0.5 * p.c} ${p.y + p.c * CR * k * 0.9 + p.r * 0.9}q${p.r * 0.6 * p.c} ${p.r * 0.5} ${p.r * p.c * 1.1} 0`} stroke="#fff3bd" strokeWidth={2} fill="none" opacity=".8" />
                </g>
              ))}
              <path d={`M${-CR} ${-CH}L${-CR * 0.985} ${-CH + 70}A${CR} ${CR * k} 0 0 0 ${CR * 0.985} ${-CH + 70}L${CR} ${-CH}A${CR} ${CR * k} 0 0 1 ${-CR} ${-CH}Z`} fill="url(#uCrust)" opacity={bake} />
              <path d={`M${-CR * 0.86} ${-CH + 40}Q${-CR * 0.9} ${-CH * 0.5} ${-CR * 0.82} -30`} stroke="#fffbe2" strokeWidth={15} fill="none" strokeLinecap="round" opacity=".62" />
              <path d={`M${-CR} ${-CH}A${CR} ${CR * k + 24} 0 0 1 ${CR} ${-CH}A${CR} ${CR * k} 0 0 1 ${-CR} ${-CH}Z`} fill="#fff1c4" stroke={INKY} strokeWidth={6} />
              <path d={`M${-CR} ${-CH}A${CR} ${CR * k + 24} 0 0 1 ${CR} ${-CH}A${CR} ${CR * k} 0 0 1 ${-CR} ${-CH}Z`} fill="url(#uTop)" stroke={INKY} strokeWidth={6} opacity={bake} />
              <g opacity={bake} fill="none" strokeLinecap="round">
                <path d={`M-40 ${-CH - 18}q30 12 24 28q30 -4 52 10`} stroke="#ffd58a" strokeWidth={9} opacity=".85" />
                <path d={`M-40 ${-CH - 18}q30 12 24 28q30 -4 52 10`} stroke="#8f4712" strokeWidth={3} opacity=".6" />
                <path d={`M-150 ${-CH - 14}Q-100 ${-CH - 50} -28 ${-CH - 56}`} stroke="#fff3cf" strokeWidth={12} opacity=".85" />
              </g>
              {poked > 0 &&
                [...Array(9)].map((_, i) => <ellipse key={i} cx={-130 + (i % 5) * 65 + (i > 4 ? 32 : 0)} cy={-CH - (i > 4 ? 26 : 2)} rx={7 * poked} ry={3.6 * poked} fill="#7c3d10" />)}
              <Glazing g={glaze} k={k} />
            </g>
          )}
          {!(gone && gone.includes(0)) && (
            <g transform={`translate(${lx * 5} ${-CH * 0.45 + ly * 3 + CR * k * 0.8})`}>
              <Mug t={t} r={gone && gone.length ? 104 : 124} feel={feel} lx={lx} ly={ly} seed={1} />
            </g>
          )}
          {cold > 0 && (
            <g opacity={cold}>
              {[...Array(7)].map((_, i) => (
                <path key={i} transform={`translate(${-160 + i * 52} ${-CH - 20 + (i % 3) * 14}) scale(${8 + 12 * Math.abs(sn(t, 1.6, i * 0.3))})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fff" />
              ))}
              <path d={`M${-CR + 4} -56A${CR} ${CR * k + 6} 0 0 0 ${CR - 4} -56V-22A${CR} ${CR * k + 6} 0 0 1 ${-CR + 4} -22Z`} fill="url(#uPink)" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
              {[-150, -100, -50, 0, 50, 100, 150].map((X) => (
                <path key={X} d={`M${X} ${-52 + Math.sqrt(1 - (X / CR) ** 2) * CR * k}v30`} stroke="#fff" strokeWidth={9} opacity=".85" />
              ))}
              <path d={`M96 -14q10 40 ${-4 + sn(t, 1.3) * 6} 78l52 2q0 -46 -8 -86z`} fill="url(#uPink)" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
            </g>
          )}
          {children}
        </g>
        {steam > 0 && <Steam t={t} o={steam} y={-CH - 30} />}
      </g>
    </g>
  );
};
/** the point on top of the cake, in the middle (for the candle) */
export const cakeTop = (y: number, s: number, base: 'stand' | 'plate' = 'stand') => y - (CH + (base === 'stand' ? 76 : 10) + 8) * s;
/** one slice, seen from the side, on its own */
export const Slice: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-96 0L70 14L70 -96L-96 -112Z" fill="url(#uCut)" />
    <path d="M70 14L104 -10V-122L70 -96Z" fill="#d98a35" />
    <path d="M-96 -112L70 -96L104 -122Z" fill="url(#uTop)" />
    <path d="M-96 -112L70 -96L104 -122Z" fill="url(#uGlaze)" />
    <path d="M-93 -108L68 -93V-80L-93 -96Z" fill="#c67429" stroke="none" />
    {[...Array(26)].map((_, i) => (
      <ellipse key={i} cx={-86 + rnd(i * 3) * 146} cy={-10 - rnd(i * 7) * 66} rx={2 + rnd(i) * 3.4} ry={2 + rnd(i * 2) * 2.6} fill={i % 3 ? '#e0a03c' : '#fff0c0'} stroke="none" />
    ))}
  </g>
);

/* ---- the sugar bowl nobody remembered. x,y = its base; about 260 wide ---- */
export const SugarBowl: React.FC<{t: number; x: number; y: number; s?: number; full?: number; feel?: Feel; lx?: number; ly?: number; q?: number; a?: number; l?: P; r?: P; arms?: boolean}> = ({t, x, y, s = 1, full = 1, feel = 'hope', lx = 0, ly = 0, q = 0, a = 0, l = [34, 34], r = [34, 34], arms = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {a === 0 && <ellipse cy={3} rx={104} ry={15} fill="#56406e" opacity=".24" />}
    <g transform={`rotate(${a} 0 -80) scale(${1 + q * 0.6} ${1 - q})`} strokeLinejoin="round">
      {arms && <Arms l={l} r={r} x={112} y={-88} w={13} c="#a6d8f6" ink={NAVY} />}
      <ellipse cy={-152} rx={128} ry={25} fill="#f3f8ff" stroke={NAVY} strokeWidth={5.5} />
      <ellipse cy={-147} rx={112} ry={18} fill="#c9d9ee" />
      {full > 0 && (
        <g transform={`translate(0 -146) scale(${mix(0.8, 1, full)} ${full})`}>
          <path d="M-114 0Q-92 -44 -44 -62Q-14 -90 26 -70Q74 -58 114 0A114 19 0 0 1 -114 0Z" fill="url(#uSugar)" stroke="#8d86ad" strokeWidth={4} />
          {[...Array(30)].map((_, i) => {
            const u = rnd(i * 3 + 1) * 1.7 - 0.85,
              v = rnd(i * 7 + 2);
            return <rect key={i} x={u * 105 * (1 - v * 0.6)} y={8 - v * 62} width={7} height={7} rx={1.6} fill={i % 3 ? '#fff' : '#ffd9ea'} stroke="#c3b8dc" strokeWidth={1.4} transform={`rotate(${rnd(i) * 80} ${u * 105 * (1 - v * 0.6)} ${8 - v * 62})`} />;
          })}
          {[0, 1, 2, 3].map((i) => {
            const p = (t * 0.6 + i * 0.27) % 1;
            return <path key={i} transform={`translate(${-60 + i * 42} ${-24 - (i % 2) * 24}) scale(${16 * Math.sin(p * Math.PI)})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fff" stroke="#f0a8cc" strokeWidth={0.07} />;
          })}
        </g>
      )}
      <path d="M-128 -152A128 25 0 0 0 128 -152Q128 -36 58 -10A60 10 0 0 1 -58 -10Q-128 -36 -128 -152Z" fill="url(#uBlue)" stroke={NAVY} strokeWidth={5.5} />
      <path d="M-122 -118A124 24 0 0 0 122 -118L118 -98A120 24 0 0 1 -118 -98Z" fill="#fff" opacity=".85" />
      <path d="M-104 -84Q-96 -48 -66 -28" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity=".75" />
      <g transform="translate(0 -62)">
        <Mug t={t} r={80} feel={feel} lx={lx} ly={ly} seed={4} ink={NAVY} />
      </g>
    </g>
  </g>
);

/* ---- the big button. press 0..1; lit = it worked ---- */
export const Rewind: React.FC<{t: number; x: number; y: number; s?: number; press?: number; lit?: number; broken?: number; children?: any}> = ({t, x, y, s = 1, press = 0, lit = 0, broken = 0}) => {
  const up = 50 * (1 - press * 0.72);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={6} rx={176} ry={26} fill="#56406e" opacity=".24" />
      {lit > 0 && <Glow x={0} y={-100} r={330} c="#ffd84a" o={lit * 0.8} />}
      <g stroke={NAVY} strokeWidth={6}>
        <path d="M-160 -78V-20A160 30 0 0 0 160 -20V-78Z" fill="url(#uChina)" />
        <ellipse cy={-78} rx={160} ry={34} fill="#fff" />
        <ellipse cy={-80} rx={120} ry={24} fill="#c8d8ea" />
        <g transform={broken ? `translate(${broken * 26} ${-broken * 34}) rotate(${broken * 13 + sn(t, 0.5) * broken * 4})` : undefined}>
          {broken > 0 && <path d={`M-10 ${-60}q34 -10 0 -20t0 -20t0 -20`} stroke="#7a8ba3" strokeWidth={7} fill="none" transform={`translate(${-broken * 20} ${broken * 34})`} />}
          <path d={`M-108 -84V${-84 - up}A108 23 0 0 1 108 ${-84 - up}V-84A108 23 0 0 1 -108 -84Z`} fill={lit > 0.5 ? '#ef9a14' : '#b51c55'} />
          <path d={`M-108 ${-84 - up}A108 ${23 + 30} 0 0 1 108 ${-84 - up}A108 23 0 0 1 -108 ${-84 - up}Z`} fill={lit > 0.5 ? 'url(#uLit)' : 'url(#uPink)'} />
          <g transform={`translate(-6 ${-84 - up - 14}) scale(1 .62)`} fill="#fff" stroke={lit > 0.5 ? '#a85c06' : '#8f1743'} strokeWidth={5}>
            <path d="M0 -26V26L-46 0Z" />
            <path d="M48 -26V26L2 0Z" />
          </g>
        </g>
      </g>
      <text y={-14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={42} fill={PINK} textLength={196} lengthAdjust="spacingAndGlyphs">
        REWIND
      </text>
    </g>
  );
};
/** the look of time running backwards: lines sweeping the picture and the two arrows */
export const Back: React.FC<{t: number; a: number; b: number; no?: boolean}> = ({t, a, b, no}) => {
  if (t < a || t > b) return null;
  const o = pr(t, a, a + 0.12) * (1 - pr(t, b - 0.15, b)),
    stuck = no ? sn(t, 0.09) * 7 : 0;
  return (
    <g opacity={o}>
      {[...Array(9)].map((_, i) => {
        const y = 1080 - ((t * (420 + 60 * i) + i * 137) % 1200);
        return <rect key={i} x={0} y={y + stuck} width={1920} height={6 + (i % 3) * 9} fill={i % 2 ? '#ffffff' : '#ffd1e0'} opacity={0.32} />;
      })}
      <g transform={`translate(${190 + stuck} 128) scale(${1 + 0.05 * sn(t, 0.4)})`}>
        <rect x={-112} y={-62} width={224} height={124} rx={34} fill="#fff" stroke={PINK} strokeWidth={9} />
        <g fill={PINK} stroke={PINK} strokeWidth={8} strokeLinejoin="round" opacity={(t * 3) % 1 < 0.75 ? 1 : 0.35}>
          <path d="M-6 -30V30L-62 0Z" />
          <path d="M56 -30V30L0 0Z" />
        </g>
      </g>
    </g>
  );
};

/* ---- butter: the same face as a block, a pool, and the shape of its dish ---- */
export const Butter: React.FC<{t: number; x: number; y: number; s?: number; melt?: number; feel?: Feel; lx?: number; q?: number; a?: number; shape?: 'block' | 'dish'; legs?: number; arms?: boolean; l?: P; r?: P}> = ({t, x, y, s = 1, melt = 0, feel = 'calm', lx = 0, q = 0, a = 0, shape = 'block', legs = 0, arms, l = [30, 20], r = [30, 20]}) => {
  const m = cl(melt),
    PW = 190 * Math.sqrt(m),
    wob = sn(t, 0.7) * 5 * m * (1 - m) * 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + q * 0.6)} ${s * (1 - q)})`} strokeLinejoin="round" strokeLinecap="round">
      {legs > 0 &&
        [-1, 1].map((d) => {
          const p = Math.sin(t * 13 + (d > 0 ? Math.PI : 0)) * legs;
          return <path key={d} d={`M${d * 34} -10q${p * 8} 16 ${p * 20} ${26 - Math.max(0, p) * 12}h-14`} stroke={INKY} strokeWidth={8} fill="none" />;
        })}
      {shape === 'dish' ? (
        <g stroke={INKY} strokeWidth={5.5}>
          <ellipse cy={4} rx={150} ry={22} fill="#56406e" opacity=".2" stroke="none" />
          {arms && <Arms l={l} r={r} x={118} y={-58} w={12} c="#ffe36e" />}
          <path d="M-142 -6Q-118 12 -94 2Q-70 18 -47 6Q-24 20 0 8Q24 20 47 6Q70 18 94 2Q118 12 142 -6L112 -108Q92 -120 74 -110Q50 -124 30 -113Q0 -126 -30 -113Q-50 -124 -74 -110Q-92 -120 -112 -108Z" fill="url(#uButter)" />
          <path d="M-112 -108Q0 -146 112 -108Q92 -96 74 -104Q50 -92 30 -101Q0 -90 -30 -101Q-50 -92 -74 -104Q-92 -96 -112 -108Z" fill="#fff8c6" />
          {[-94, -47, 0, 47, 94].map((X) => (
            <path key={X} d={`M${X} 2L${X * 0.8} -98`} stroke="#dfa52c" strokeWidth={4} opacity=".55" />
          ))}
          <path d="M-112 -84L-124 -34" stroke="#fff" strokeWidth={11} opacity=".9" />
          <g transform="translate(0 -46)">
            <Mug t={t} r={82} feel={feel} lx={lx} seed={7} />
          </g>
        </g>
      ) : (
        <g stroke={INKY} strokeWidth={5.5}>
          {arms && melt < 0.2 && <Arms l={l} r={r} x={92} y={-58} w={12} c="#ffe36e" />}
          {melt > 0.02 && (
            <g>
              <ellipse cy={6} rx={PW} ry={PW * 0.2} fill="#eda01c" />
              <ellipse cy={-2} rx={PW} ry={PW * 0.2} fill="url(#uMelt)" />
              <path d={`M${-PW * 0.72} ${-PW * 0.075}Q${-PW * 0.5} ${-PW * 0.155} ${-PW * 0.16} ${-PW * 0.165}`} stroke="#fffbe0" strokeWidth={10} fill="none" />
              <ellipse cx={PW * 0.52} cy={PW * 0.06} rx={PW * 0.2} ry={PW * 0.035} fill="#fff6c4" stroke="none" opacity=".8" />
            </g>
          )}
          {melt < 0.97 && (
            <g transform={`translate(${wob} ${m * 6}) scale(${1 + m * 0.42} ${1 - m * 0.94})`}>
              <path d={`M-96 -124Q${-98 - 30 * m} -50 ${-96 - 34 * m} 0Q0 ${26 * m} ${96 + 34 * m} 0Q${98 + 30 * m} -50 96 -124Z`} fill="url(#uButter)" strokeLinejoin="round" />
              <path d={`M96 -124L${118} -162V${-34 + 24 * m}L${96 + 34 * m} 0Q${98 + 30 * m} -50 96 -124Z`} fill="#eeb036" />
              <path d="M-96 -124L-70 -162H118L96 -124Z" fill="#fff8c6" />
              <path d="M-78 -104V-58" stroke="#fff" strokeWidth={10} opacity=".85" />
            </g>
          )}
          <g transform={`translate(0 ${melt < 0.8 ? -60 * (1 - m) - 8 : -8}) scale(1 ${mix(1, 0.62, m)})`}>
            <Mug t={t} r={mix(74, 84, m)} feel={feel} lx={lx} seed={7} />
          </g>
        </g>
      )}
    </g>
  );
};
/** a fluted glass dish, open at the top. Children sit in it */
export const Dish: React.FC<{x: number; y: number; s?: number; a?: number; children?: any}> = ({x, y, s = 1, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={3} rx={120} ry={14} fill="#56406e" opacity=".2" />
    <ellipse cy={-104} rx={176} ry={34} fill="#eaf8ff" fillOpacity=".7" stroke="#5c8fb5" strokeWidth={5} />
    {children}
    <path d="M-176 -104A176 34 0 0 0 176 -104L122 -6A124 16 0 0 1 -122 -6Z" fill="url(#uJug)" stroke="#5c8fb5" strokeWidth={5} />
    {[-0.6, -0.3, 0, 0.3, 0.6].map((u) => (
      <path key={u} d={`M${u * 172} ${-104 + Math.sqrt(1 - u * u) * 32}L${u * 122} ${-4 + Math.sqrt(1 - u * u) * 12}`} stroke="#7fb4d6" strokeWidth={3.5} opacity=".7" />
    ))}
    <path d="M-150 -82L-112 -20" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity=".95" />
  </g>
);
/** a copper pan on a small hot plate; children lie in the pan */
export const Pan: React.FC<{t: number; x: number; y: number; s?: number; hot?: number; children?: any}> = ({t, x, y, s = 1, hot = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={NAVY} strokeWidth={6}>
    <ellipse cy={8} rx={250} ry={28} fill="#56406e" opacity=".24" stroke="none" />
    <path d="M-210 -44V-6A210 26 0 0 0 210 -6V-44Z" fill="url(#uChina)" />
    <ellipse cy={-46} rx={210} ry={32} fill="#fff" />
    <ellipse cy={-48} rx={176} ry={24} fill={mixc('#c9d6e4', '#ff7a4a', hot * (0.85 + 0.15 * sn(t, 1.1)))} />
    <circle cx={120} cy={-4} r={14} fill={PINK} strokeWidth={4} />
    <path d="M-222 -150Q-214 -62 -180 -56A190 22 0 0 0 180 -56Q214 -62 222 -150Z" fill="url(#uCopper)" />
    <ellipse cy={-150} rx={224} ry={46} fill="#ffe6cf" />
    <ellipse cy={-144} rx={204} ry={36} fill="#f6b88e" strokeWidth={3} stroke="#c07a4d" />
    {children}
    <path d="M-224 -150A224 46 0 0 0 224 -150L221 -134A220 46 0 0 1 -221 -134Z" fill="url(#uCopper)" strokeWidth={5} />
    <path d="M222 -148L300 -170" strokeWidth={34} strokeLinecap="round" />
    <path d="M222 -148L300 -170" stroke="#dfe9f1" strokeWidth={22} strokeLinecap="round" />
  </g>
);

/* ---- hands. The wrist is at x,y and the hand reaches to the right; a turns it ---- */
export type Grip = 'point' | 'fist' | 'flat' | 'pinch';
export const Hand: React.FC<{x: number; y: number; a?: number; s?: number; flip?: boolean; pose?: Grip; tone?: string; dark?: string; sleeve?: string; cuff?: string; len?: number; bare?: number; watch?: boolean; children?: any}> = ({x, y, a = 0, s = 1, flip, pose = 'fist', tone = '#de9a61', dark = '#bd7440', sleeve = '#7db8e8', cuff = '#ffffff', len = 900, bare = 60, watch, children}) => {
  const O = '#1f1a20',
    finger = (d: string, w = 25, key?: any) => (
      <g key={key} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} stroke={O} strokeWidth={w + 9} />
        <path d={d} stroke={tone} strokeWidth={w} />
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${flip ? -s : s})`}>
      <path d={`M${-len} -40L6 -31Q22 0 6 31L${-len} 48Z`} fill={tone} stroke={O} strokeWidth={5} />
      <path d={`M${-len} 22L6 12Q12 24 6 31L${-len} 48Z`} fill={dark} opacity=".55" />
      {watch && <rect x={-bare + 14} y={-41} width={26} height={82} rx={9} fill="#ffd45e" stroke={O} strokeWidth={5} />}
      <path d={`M${-len} -78L${-bare - 34} -58Q${-bare - 18} 0 ${-bare - 34} 60L${-len} 88Z`} fill={sleeve} stroke={O} strokeWidth={5.5} />
      <path d={`M${-len} 44L${-bare - 30} 30Q${-bare - 24} 46 ${-bare - 34} 60L${-len} 88Z`} fill="#2a2f66" opacity=".16" />
      <path d={`M${-bare - 46} -60Q${-bare - 28} 0 ${-bare - 46} 62L${-bare} 54Q${-bare + 16} 0 ${-bare} -52Z`} fill={cuff} stroke={O} strokeWidth={5.5} strokeLinejoin="round" />
      {pose === 'flat' && (
        <g>
          {children}
          {finger('M10 14Q70 34 128 22', 24, 1)}
          {finger('M8 26Q60 50 108 42', 22, 2)}
          <path d="M-2 -30Q40 -32 56 -8Q60 20 40 36Q14 42 -2 30Z" fill={tone} stroke={O} strokeWidth={5} strokeLinejoin="round" />
          <rect x={-8} y={-27} width={20} height={55} fill={tone} />
          {finger('M34 -10Q66 -26 98 -20', 24, 3)}
        </g>
      )}
      {pose === 'point' && (
        <g>
          {finger('M40 -14L150 -10', 26, 1)}
          <path d="M-2 -32Q50 -40 74 -20Q84 14 62 36Q26 46 -2 32Z" fill={tone} stroke={O} strokeWidth={5} strokeLinejoin="round" />
          <rect x={-8} y={-28} width={20} height={56} fill={tone} />
          {[0, 1, 2].map((i) => finger(`M${70 - i * 4} ${4 + i * 15}q-14 4 -28 0`, 19, i + 2))}
          {finger('M20 -22Q46 -40 74 -30', 22, 9)}
          <path d="M136 -21q14 2 14 11" stroke="#ffd9c0" strokeWidth={6} strokeLinecap="round" fill="none" />
        </g>
      )}
      {pose === 'fist' && (
        <g>
          {finger('M10 -22Q50 -50 84 -38', 26, 9)}
          {children}
          <path d="M-2 -30Q34 -42 50 -22V26Q34 44 -2 31Z" fill={tone} stroke={O} strokeWidth={5} strokeLinejoin="round" />
          <rect x={-8} y={-27} width={20} height={55} fill={tone} />
          {[-24, -4, 16, 34].map((q, i) => finger(`M36 ${q}Q72 ${q - 4} 78 ${q + 3}`, 19, i))}
        </g>
      )}
      {pose === 'pinch' && (
        <g>
          {finger('M30 6Q70 20 88 6', 20, 1)}
          {finger('M26 -10Q80 -34 112 -4', 23, 2)}
          <path d="M-2 -30Q40 -38 50 -10Q52 24 34 34Q14 40 -2 30Z" fill={tone} stroke={O} strokeWidth={5} strokeLinejoin="round" />
          <rect x={-8} y={-27} width={20} height={55} fill={tone} />
          {children}
          {finger('M16 18Q70 38 108 8', 23, 3)}
        </g>
      )}
    </g>
  );
};
export const GROWN = {tone: '#cf8b52', dark: '#a9642f', sleeve: '#8cc7f0', watch: true, bare: 74} as const;

/* ---- small actors ---- */
export const Bub: React.FC<{t: number; x: number; y: number; r: number; feel?: Feel; seed?: number; tag?: boolean; lx?: number; ly?: number; o?: number; q?: number; arms?: [P, P]}> = ({t, x, y, r, feel = 'joy', seed = 0, tag, lx = 0, ly = 0, o = 1, q = 0, arms}) => {
  if (r < 1 || o <= 0) return null;
  const w = 1 + sn(t, 1.3, rnd(seed)) * 0.035 + q * 0.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${(r / 100) * w} ${(r / 100) * (2 - w - q * 0.4)})`} opacity={o}>
      {arms && <Arms l={arms[0]} r={arms[1]} x={88} y={6} w={11} c="#c9ecfc" ink="#3a6f9c" />}
      <circle r={98} fill="url(#uBub)" stroke="#4d8fbd" strokeWidth={r > 30 ? 5 : 8} />
      <path d="M-70 -34A78 78 0 0 1 -26 -72" stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" />
      <circle cx={-76} cy={-6} r={7} fill="#fff" />
      <path d="M50 66A82 82 0 0 0 80 20" stroke="#ffc4e4" strokeWidth={10} strokeLinecap="round" fill="none" opacity=".9" />
      {r > 34 ? (
        <g transform={`translate(0 ${tag ? -18 : 0})`}>
          <Mug t={t} r={84} feel={feel} lx={lx} ly={ly} seed={seed} ink="#234a72" />
        </g>
      ) : (
        <Mini r={86} joy={feel === 'joy'} ink="#234a72" lx={lx} />
      )}
      {tag && (
        <text y={60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#1f5b94" stroke="#fff" strokeWidth={8} paintOrder="stroke" strokeLinejoin="round">
          CO
          <tspan fontSize={26} dy={9}>
            2
          </tspan>
        </text>
      )}
    </g>
  );
};
const badge = (word: string, c: string, w: number) => (
  <g>
    <rect x={-w / 2} y={-17} width={w} height={34} rx={8} fill="#fff" stroke={c} strokeWidth={4} />
    <text y={8} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={21} fill={c}>
      {word}
    </text>
  </g>
);
export const Badge: React.FC<{word: string; c: string; w: number}> = ({word, c, w}) => badge(word, c, w);
type Tiny = {t: number; x: number; y: number; r: number; feel?: Feel; seed?: number; named?: boolean; go?: number; l?: P; r2?: P; lx?: number; ly?: number; o?: number; q?: number; flip?: boolean};
const Feet: React.FC<{t: number; go: number; seed: number; y: number; ink: string}> = ({t, go, seed, y, ink}) => (
  <g stroke={ink} strokeWidth={9} strokeLinecap="round" fill="none">
    {[-1, 1].map((d) => {
      const p = Math.sin(t * 14 + seed * 5 + (d > 0 ? Math.PI : 0)) * go;
      return <path key={d} d={`M${d * 26} ${y}q${p * 6} 14 ${p * 22} ${28 - Math.max(0, p) * 14}h12`} />;
    })}
  </g>
);
/** baking soda: a white, floury grain */
export const Soda: React.FC<Tiny> = ({t, x, y, r, feel = 'joy', seed = 0, named, go = 0, l, r2, lx = 0, ly = 0, o = 1, q = 0}) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 14 + seed * 5)) * 8 * go * (r / 100)}) scale(${(r / 100) * (1 + q * 0.6)} ${(r / 100) * (1 - q)})`} opacity={o} strokeLinejoin="round">
    <Feet t={t} go={go} seed={seed} y={74} ink="#4b5f8d" />
    {l && r2 && <Arms l={l} r={r2} x={84} y={14} w={14} c="#eef4ff" ink="#4b5f8d" />}
    <path d="M-58 -74Q-20 -98 22 -86Q66 -84 80 -44Q102 -8 82 34Q76 78 26 82Q-14 98 -52 78Q-96 64 -90 16Q-104 -26 -78 -48Q-74 -70 -58 -74Z" fill="url(#uSoda)" stroke="#4b5f8d" strokeWidth={6} />
    {[...Array(9)].map((_, i) => (
      <circle key={i} cx={-60 + rnd(i * 3 + 1) * 125} cy={-66 + rnd(i * 7) * 132} r={3 + rnd(i) * 4} fill="#bccdea" />
    ))}
    <g transform={`translate(0 ${named ? -16 : 0})`}>
      <Mug t={t} r={82} feel={feel} lx={lx} ly={ly} seed={seed} ink="#2e3f69" />
    </g>
    {named && <g transform="translate(0 54) rotate(-3) scale(.94)">{badge('BAKING SODA', BLUE, 164)}</g>}
  </g>
);
/** lemon juice: a yellow drop with a leaf */
export const Lemon: React.FC<Tiny> = ({t, x, y, r, feel = 'joy', seed = 0, named, go = 0, l, r2, lx = 0, ly = 0, o = 1, q = 0}) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 14 + seed * 5)) * 8 * go * (r / 100)}) scale(${(r / 100) * (1 + q * 0.6)} ${(r / 100) * (1 - q)})`} opacity={o} strokeLinejoin="round">
    <Feet t={t} go={go} seed={seed} y={78} ink="#8a6410" />
    {l && r2 && <Arms l={l} r={r2} x={76} y={22} w={14} c="#ffe83e" ink="#8a6410" />}
    <path d="M0 -122Q24 -74 66 -34Q92 -4 86 32Q74 90 0 92Q-74 90 -86 32Q-92 -4 -66 -34Q-24 -74 0 -122Z" fill="url(#uLemon)" stroke="#8a6410" strokeWidth={6} />
    <path d="M-60 -4Q-72 24 -58 50" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity=".9" />
    <g transform={`translate(34 -92) rotate(${24 + sn(t, 1.4, seed) * 6})`}>
      <circle r={36} fill="#ffd21f" stroke="#8a6410" strokeWidth={5} />
      <circle r={28} fill="#fffbd6" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d="M0 -4L-9 -23A25 25 0 0 1 9 -23Z" fill="#ffe83e" transform={`rotate(${i * 60})`} />
      ))}
    </g>
    <g transform={`translate(0 ${named ? -8 : 10})`}>
      <Mug t={t} r={80} feel={feel} lx={lx} ly={ly} seed={seed + 1} ink="#5c4208" />
    </g>
    {named && <g transform="translate(0 60) rotate(3) scale(.94)">{badge('LEMON JUICE', '#b77d00', 164)}</g>}
  </g>
);
/** one bit of sugar: the same face as the bowl */
export const Grain: React.FC<{t: number; x: number; y: number; r: number; a?: number; o?: number; joy?: boolean; seed?: number}> = ({x, y, r, a = 0, o = 1, joy = true}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 50})`} opacity={o} strokeLinejoin="round" stroke="#a26a98" strokeWidth={4}>
      <path d="M-44 -30L-20 -50H50L44 -30Z" fill="#fff" />
      <path d="M44 -30L50 -50V24L44 46Z" fill="#f3b9d4" />
      <rect x={-44} y={-30} width={88} height={76} rx={7} fill="#ffeaf4" />
      <path d="M-34 -16V10" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
      <g transform="translate(2 8)">
        <Mini r={44} joy={joy} ink={NAVY} />
      </g>
    </g>
  );
/** one particle of water or ice: always the same size */
export const Water: React.FC<{x: number; y: number; r: number; joy?: boolean; lx?: number}> = ({x, y, r, joy, lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 50})`}>
    <circle r={48} fill="url(#uBlue)" stroke="#2f6da3" strokeWidth={5} />
    <path d="M-30 -14A34 34 0 0 1 -8 -33" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" />
    <Mini r={46} joy={joy} ink="#1d4672" lx={lx} />
  </g>
);
/** a little bit of wax: solid, melted or vapour, it looks the same */
export const Wax: React.FC<{x: number; y: number; r: number; a?: number; joy?: boolean; o?: number}> = ({x, y, r, a = 0, joy = true, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 50})`} opacity={o}>
    <rect x={-50} y={-34} width={100} height={68} rx={34} fill="url(#uWax)" stroke="#b05577" strokeWidth={5} />
    <path d="M-30 -14H-6" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
    <Mini r={42} joy={joy} ink="#7a2b4b" />
  </g>
);
export const Oxy: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 50})`} stroke="#2768a6" strokeWidth={5}>
    <circle cx={-26} r={30} fill="#9bd4fb" />
    <circle cx={26} r={30} fill="#c5e8ff" />
    <Mini r={38} ink="#1c4a7c" />
  </g>
);

/* ---- biscuit, paper, chalk, ice ---- */
const bite = 26;
export const Biscuit: React.FC<{t: number; x: number; y: number; r?: number; a?: number; feel?: Feel; crack?: number}> = ({x, y, r = 120, a = 0, feel = 'joy', crack = 0, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 120})`} strokeLinejoin="round">
    <path d={[...Array(bite)].map((_, i) => `${i ? 'Q' + Math.cos(((i - 0.5) / bite) * 2 * Math.PI) * 132 + ' ' + Math.sin(((i - 0.5) / bite) * 2 * Math.PI) * 132 + ' ' : 'M'}${Math.cos((i / bite) * 2 * Math.PI) * 118} ${Math.sin((i / bite) * 2 * Math.PI) * 118}`).join('') + `Q${Math.cos((-0.5 / bite) * 2 * Math.PI) * 132} ${Math.sin((-0.5 / bite) * 2 * Math.PI) * 132} 118 0Z`} fill="url(#uBisc)" stroke={INKY} strokeWidth={6} />
    <circle r={98} fill="none" stroke="#c98434" strokeWidth={5} strokeDasharray="2 15" strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <circle key={i} cx={Math.cos((i + 0.5) * 0.785) * 78} cy={Math.sin((i + 0.5) * 0.785) * 78} r={5} fill="#a86524" />
    ))}
    <path d="M-88 -48A100 100 0 0 1 -40 -90" stroke="#fff3cf" strokeWidth={11} strokeLinecap="round" fill="none" opacity=".9" />
    <Mug t={t} r={86} feel={feel} seed={9} />
    {crack > 0 && <path d="M-20 -122L6 -74L-24 -30L20 8L-10 56L14 120M6 -74L70 -92M20 8L112 30M-24 -30L-112 -8" stroke={INKY} strokeWidth={6 * crack} fill="none" />}
  </g>
);
export const crumbShapes = ['M-46 -20L-10 -44L40 -30L48 14L10 42L-38 30Z', 'M-40 -32L16 -42L46 -4L26 40L-30 36L-48 4Z', 'M-36 -38L30 -36L44 10L6 44L-44 22Z', 'M-46 -8L-20 -42L34 -36L46 20L-4 40Z'];
export const Crumb: React.FC<{x: number; y: number; r: number; a?: number; seed?: number; face?: number; joy?: boolean; lx?: number}> = ({x, y, r, a = 0, seed = 0, face = 1, joy = true, lx}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 48})`} strokeLinejoin="round">
    <path d={crumbShapes[Math.floor(seed) % 4]} fill="url(#uBisc)" stroke={INKY} strokeWidth={5} />
    <path d="M-28 -16L-12 -28" stroke="#fff3cf" strokeWidth={7} strokeLinecap="round" />
    <circle cx={22} cy={-20} r={3.6} fill="#a86524" />
    {face > 0.05 && (
      <g transform={`rotate(${-a}) scale(${face} 1) translate(0 4)`}>
        <Mini r={40} joy={joy} lx={lx} />
      </g>
    )}
  </g>
);
/** f = 0 a flat sheet, 1 a swan */
export const Paper: React.FC<{t: number; x: number; y: number; s?: number; f: number; used?: boolean}> = ({t, x, y, s = 1, f, used}) => {
  const p = (a: P, b: P): string => `${mix(a[0], b[0], f)} ${mix(a[1], b[1], f)}`,
    crease = used ? 1 - f : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f * Math.PI) * -14})`} stroke="#5a6b95" strokeWidth={5} strokeLinejoin="round">
      <ellipse cy={3} rx={mix(96, 110, f)} ry={13} fill="#56406e" opacity=".2" stroke="none" />
      <path d={`M${p([-84, 0], [-60, 0])}L${p([-84, -100], [-150, -92])}L${p([-84, -210], [-30, -60])}L${p([0, -210], [10, -40])}L${p([0, 0], [40, 0])}Z`} fill="#dbe8fb" />
      <path d={`M${p([-20, 0], [-60, 0])}L${p([-20, -210], [-20, -170])}L${p([40, -210], [80, -56])}L${p([84, 0], [70, 0])}Z`} fill="#ffffff" />
      <path d={`M${p([20, 0], [44, 0])}L${p([20, -210], [84, -168])}L${p([84, -210], [112, -186])}L${p([84, -100], [104, -120])}L${p([84, 0], [96, -10])}Z`} fill="#f2f7ff" />
      <path d={`M${p([84, -210], [100, -182])}L${p([84, -200], [150, -160])}L${p([84, -190], [106, -156])}Z`} fill="#ff9dbd" opacity={f} />
      {crease > 0 && <path d="M-80 -60L76 -140M-40 -206L10 -4M80 -40L-60 -190" stroke="#b9c8e4" strokeWidth={4} opacity={crease} fill="none" />}
      <g transform={`translate(${mix(0, 6, f)} ${mix(-104, -52, f)}) scale(${mix(1, 0.72, f)})`} stroke="none">
        <Mug t={t} r={70} feel={f > 0.6 ? 'proud' : used ? 'joy' : 'calm'} seed={11} ink={NAVY} />
      </g>
    </g>
  );
};
/** b = 0 one stick, 1 in pieces */
export const Chalk: React.FC<{t: number; x: number; y: number; s?: number; b: number}> = ({t, x, y, s = 1, b}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#8c4f6e" strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={4} rx={mix(56, 150, b)} ry={14} fill="#56406e" opacity=".2" stroke="none" />
    {[0, 1, 2].map((i) => {
      const y0 = [-8, -84, -160][i],
        ex = [-14, 86, -104][i] * b,
        ey = y0 + (i ? (-(y0 + 34) - [0, 0, 6][i]) * b : 0),
        rot = [0, 76, -68][i] * b + 0;
      return (
        <g key={i} transform={`translate(${ex} ${ey - Math.sin(b * Math.PI) * 60 * i}) rotate(${rot})`}>
          <path d={`M-34 0V-76Q-20 ${-76 - 7 * b} -6 -76T34 -76V0Q14 ${8 * b} 0 ${2}T-34 0Z`} fill="url(#uWax)" />
          <ellipse cy={-76} rx={34} ry={9} fill="#ffe3ec" strokeWidth={4} opacity={i === 2 || b > 0.1 ? 1 : 0} />
          {(b > 0.5 || i === 1) && (
            <g transform={`rotate(${-rot}) translate(0 0)`} opacity={b > 0.5 ? 1 : 1}>
              <g transform={`rotate(${rot}) translate(0 -38) rotate(${-rot * 0.8})`} stroke="none">
                <Mug t={t} r={b > 0.5 ? 40 : 54} feel={b > 0.5 ? 'joy' : 'calm'} seed={i + 13} ink="#6b2747" />
              </g>
            </g>
          )}
        </g>
      );
    })}
  </g>
);
/** m = 0 a cube, 1 a puddle */
export const Ice: React.FC<{t: number; x: number; y: number; s?: number; m: number; feel?: Feel}> = ({t, x, y, s = 1, m, feel}) => {
  const W = mix(84, 170, m),
    H = mix(150, 20, m);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#3f7fae" strokeWidth={5} strokeLinejoin="round">
      <ellipse cy={4} rx={W * 1.12} ry={16 + m * 14} fill="#56406e" opacity=".18" stroke="none" />
      <path d={`M${-W} ${-H}Q${-W - m * 26} ${-H * 0.3} ${-W * mix(1, 0.7, m)} ${m * 18}Q0 ${m * 38} ${W * mix(1, 0.7, m)} ${m * 18}Q${W + m * 26} ${-H * 0.3} ${W} ${-H}Q0 ${-H - m * 26} ${-W} ${-H}Z`} fill="url(#uIce)" />
      <path d={`M${-W} ${-H}L${-W * 0.66} ${-H - 40 * (1 - m)}H${W * 1.26}L${W} ${-H}Z`} fill="#f4fcff" opacity={1 - m} />
      <path d={`M${W} ${-H}L${W * 1.26} ${-H - 40 * (1 - m)}V${-34 * (1 - m)}L${W} 0Z`} fill="#8fcbea" opacity={cl(1 - m * 1.8)} />
      <path d={`M${-W * 0.72} ${-H * 0.82}V${-H * 0.45}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
      <g transform={`translate(0 ${mix(-H * 0.48, -4, m)}) scale(1 ${mix(1, 0.62, m)})`} stroke="none">
        <Mug t={t} r={72} feel={feel ?? (m > 0.6 ? 'bliss' : 'calm')} seed={15} ink="#1d4672" />
      </g>
    </g>
  );
};

/* ---- the candle and its flame. x,y = its foot; h = its height ---- */
export const Flame: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel | null}> = ({t, x, y, s = 1, feel = 'joy'}) => {
  const w = sn(t, 0.55) * 5 + sn(t, 0.23) * 2.5;
  return (
    <g>
      <Glow x={x} y={y - 60 * s} r={(190 + 14 * sn(t, 0.7)) * s} c="#ffd76a" o={0.75} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d={`M0 6C-42 0 -44 -50 -20 ${-84}Q-4 -110 ${w} -152Q14 -112 26 -84C46 -48 40 0 0 6Z`} fill="url(#uFlame)" stroke="#e8761a" strokeWidth={5} strokeLinejoin="round" />
        <path d={`M0 0C-22 -4 -22 -34 0 -62C22 -34 22 -4 0 0Z`} fill="#fff" opacity=".7" />
        <path d="M-17 -6Q0 10 17 -6" stroke="#78b8ff" strokeWidth={7} fill="none" strokeLinecap="round" opacity=".8" />
        {feel && (
          <g transform="translate(0 -46)">
            <Mug t={t} r={42} feel={feel} seed={21} ink="#9c3f0a" />
          </g>
        )}
      </g>
    </g>
  );
};
export const Candle: React.FC<{t: number; x: number; y: number; h: number; s?: number; lit?: number; drip?: number; set?: number; feel?: Feel; lx?: number; ly?: number; flameFeel?: Feel | null}> = ({t, x, y, h, s = 1, lit = 1, drip = 0, set = 0, feel = 'calm', lx = 0, ly = 0, flameFeel = null}) => {
  const W = 58;
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
        <clipPath id="cndl">
          <path d={`M${-W} ${-h}V-6A${W} 14 0 0 0 ${W} -6V${-h}A${W} 15 0 0 1 ${-W} ${-h}Z`} />
        </clipPath>
        <path d={`M${-W} ${-h}V-6A${W} 14 0 0 0 ${W} -6V${-h}Z`} fill="url(#uWax)" />
        <g clipPath="url(#cndl)">
          {[...Array(12)].map((_, i) => (
            <path key={i} d={`M${-W - 10} ${-i * 92 + 60}L${W + 10} ${-i * 92}V${-i * 92 - 34}L${-W - 10} ${-i * 92 + 26}Z`} fill={i % 2 ? '#8ecbf2' : '#ff8db3'} opacity=".85" />
          ))}
          <rect x={W - 26} y={-h - 20} width={30} height={h + 40} fill="#8d3f77" opacity=".16" />
          <rect x={-W + 10} y={-h - 20} width={13} height={h + 40} fill="#fff" opacity=".7" />
        </g>
        <path d={`M${-W} ${-h}V-6A${W} 14 0 0 0 ${W} -6V${-h}`} fill="none" stroke={NAVY} strokeWidth={5.5} />
        <ellipse cy={-h} rx={W} ry={15} fill={lit ? '#fff2c9' : '#fff'} stroke={NAVY} strokeWidth={5.5} />
        <ellipse cy={-h + 1} rx={W * 0.66} ry={8} fill="#ffe9a8" opacity={lit} />
        <path d={`M0 ${-h}q6 -14 0 -34`} stroke="#4b3140" strokeWidth={8} strokeLinecap="round" fill="none" />
        {drip > 0 && (
          <g>
            <path d={`M${-W + 2} ${-h - 2}Q${-W - 16} ${-h + 4} ${-W - 13} ${-h + 26}V${-h + 26 + drip * 118}A15 17 0 0 0 ${-W + 17} ${-h + 26 + drip * 118}V${-h + 8}Z`} fill={mixc('#ffe9a8', '#ffffff', set)} stroke={NAVY} strokeWidth={5} />
            <path d={`M${-W - 2} ${-h + 24}v${Math.max(0, drip * 104)}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
            <ellipse cx={-W + 2} cy={-h + 30 + drip * 118} rx={19 + set * 4} ry={20 + set * 3} fill={mixc('#ffdf8a', '#ffffff', set)} stroke={NAVY} strokeWidth={5} />
          </g>
        )}
        <g transform={`translate(4 ${-Math.min(h * 0.5, h - 66)})`}>
          <Mug t={t} r={56} feel={feel} lx={lx} ly={ly} seed={23} ink={NAVY} />
        </g>
      </g>
      {lit > 0 && <Flame t={t} x={x + 1 * s} y={y - (h + 28) * s} s={s * lit} feel={flameFeel} />}
    </g>
  );
};

/* ---- a jug of warm water. sugar = how many grains can still be seen ---- */
export const Jug: React.FC<{t: number; x: number; y: number; s?: number; a?: number; level?: number; stir?: number; sweet?: number; children?: any}> = ({t, x, y, s = 1, a = 0, level = 1, stir = 0, sweet = 0, children}) => {
  const top = -40 - 220 * level,
    tilt = -a;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={4} rx={140} ry={18} fill="#56406e" opacity={Math.abs(a) > 4 ? 0 : 0.2} />
      <path d="M138 -262C250 -270 250 -70 128 -84" fill="none" stroke="#5c8fb5" strokeWidth={36} strokeLinecap="round" />
      <path d="M138 -262C250 -270 250 -70 128 -84" fill="none" stroke="#e4f5fd" strokeWidth={25} strokeLinecap="round" />
      <ellipse cy={-320} rx={150} ry={26} fill="#f2fbff" stroke="#5c8fb5" strokeWidth={5} />
      <clipPath id="jug">
        <path d="M-146 -318L-128 -22A128 20 0 0 0 128 -22L146 -318Z" />
      </clipPath>
      <g clipPath="url(#jug)">
        <g transform={`translate(0 ${top}) rotate(${tilt})`}>
          <rect x={-420} y={0} width={840} height={720} fill={mixc('#a9e0f7', '#d8f1fb', sweet)} opacity=".8" />
          <ellipse rx={Math.abs(a) > 4 ? 400 : 142} ry={Math.abs(a) > 4 ? 8 : 22} fill={mixc('#e2f7ff', '#f6fdff', sweet)} stroke="#6fb2d6" strokeWidth={4} />
          {stir > 0 && [0.85, 0.6, 0.35].map((k, i) => <ellipse key={i} rx={135 * k} ry={19 * k} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray={`${120 * k} ${70 * k}`} strokeDashoffset={-t * 420} opacity={stir} />)}
        </g>
        {children}
      </g>
      <path d="M-150 -320L-184 -334Q-166 -300 -145 -292L-128 -22A128 20 0 0 0 128 -22L148 -320A150 26 0 0 1 -150 -320Z" fill="url(#uJug)" stroke="#5c8fb5" strokeWidth={5.5} />
      <path d="M-116 -270L-104 -60" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity=".9" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${104 - i * 2} ${-90 - i * 62}h-34`} stroke="#5c8fb5" strokeWidth={5} strokeLinecap="round" />
      ))}
    </g>
  );
};

/* ---- signs ---- */
/** a rubber stamp above y (up = how high it is held) and the mark it leaves */
export const Mark: React.FC<{t: number; a: number; x: number; y: number; w: string; c: string; s?: number; r?: number; b?: number}> = ({t, a, x, y, w, c, s = 70, r = -5, b = 1e9}) => {
  if (t < a || t > b) return null;
  const W = w.length * s * 0.7 + s * 1.3,
    p = 1 + 0.22 * (1 - pr(t, a, a + 0.22, back)),
    out = 1 - pr(t, b - 0.2, b, ei);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${p * out})`}>
      <rect x={-W / 2} y={-s} width={W} height={s * 2} rx={s * 0.34} fill="#fff" stroke={c} strokeWidth={s * 0.16} />
      <rect x={-W / 2 + s * 0.2} y={-s * 0.8} width={W - s * 0.4} height={s * 1.6} rx={s * 0.2} fill="none" stroke={c} strokeWidth={s * 0.05} />
      <text y={s * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} textLength={W - s * 1.1} lengthAdjust="spacingAndGlyphs">
        {w}
      </text>
    </g>
  );
};
export const Stamp: React.FC<{x: number; y: number; up: number; c: string; w?: number; r?: number}> = ({x, y, up, c, w = 520, r = 0}) => (
  <g transform={`translate(${x} ${y - up}) rotate(${r})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <path d="M-34 -96Q-60 -190 -30 -236A56 56 0 1 1 30 -236Q60 -190 34 -96Z" fill="url(#uWood)" />
    <path d="M-22 -250A34 34 0 0 1 2 -280" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" />
    <path d={`M${-w / 2 + 30} -96H${w / 2 - 30}L${w / 2} -26H${-w / 2}Z`} fill="url(#uWood)" />
    <rect x={-w / 2} y={-28} width={w} height={26} rx={8} fill={c} />
  </g>
);
/** big coloured words with a white edge */
export const Lens: React.FC<{id: string; x: number; y: number; r: number; children: any; a?: number}> = ({id, x, y, r, children, a = 40}) =>
  r < 2 ? null : (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`rotate(${a})`} strokeLinecap="round">
        <path d={`M${r + 6} 0H${r * 1.85}`} stroke={NAVY} strokeWidth={r * 0.27} />
        <path d={`M${r + 6} 0H${r * 1.85}`} stroke={PINK} strokeWidth={r * 0.18} />
      </g>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle r={r + 5} fill="#fff" />
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle r={r} fill="none" stroke={NAVY} strokeWidth={r * 0.13} />
      <circle r={r} fill="none" stroke="#ffd45e" strokeWidth={r * 0.075} />
      <path d={`M${-r * 0.74} ${-r * 0.32}A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.3} ${-r * 0.75}`} stroke="#fff" strokeWidth={r * 0.07} strokeLinecap="round" fill="none" opacity=".9" />
    </g>
  );
export const Clock: React.FC<{t: number; x: number; y: number; s?: number; m: number; feel?: Feel; lx?: number}> = ({t, x, y, s = 1, m, feel = 'hope', lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 0.42) * 2.4} 0 0)`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <path d="M-70 -20L-96 0M70 -20L96 0" strokeWidth={16} strokeLinecap="round" />
    {[-1, 1].map((d) => (
      <path key={d} d="M-38 0A38 38 0 0 1 38 0Z" fill="url(#uPink)" transform={`translate(${d * 66} -214) rotate(${d * 32})`} />
    ))}
    <circle cy={-118} r={112} fill="url(#uPink)" />
    <circle cy={-118} r={90} fill="#fffdf4" strokeWidth={4} />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-3.5} y={-202} width={7} height={i % 3 ? 11 : 18} rx={3} fill="#6b7fae" stroke="none" transform={`rotate(${i * 30} 0 -118)`} />
    ))}
    <g transform="translate(0 -84)" stroke="none">
      <Mug t={t} r={56} feel={feel} lx={lx} seed={31} ink={NAVY} />
    </g>
    <path d="M0 -118V-168" strokeWidth={10} strokeLinecap="round" stroke={PINK} transform={`rotate(${m / 2} 0 -118)`} />
    <path d="M0 -118V-190" strokeWidth={7} strokeLinecap="round" transform={`rotate(${m * 6} 0 -118)`} />
    <circle cy={-118} r={9} fill={NAVY} stroke="none" />
  </g>
);

/* ---- places ---- */
const Lemons: React.FC<{at: [number, number, number, number][]}> = ({at}) => (
  <g>
    {at.map(([x, y, r, a], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 40})`} stroke="#5f4a1a" strokeWidth={4} strokeLinejoin="round">
        <path d="M-54 0Q-46 -8 -36 -20Q0 -52 36 -20Q46 -8 56 0Q46 8 36 22Q0 50 -36 22Q-46 8 -54 0Z" fill="url(#uLemon)" />
        <path d="M-28 -14Q-16 -28 2 -30" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity=".9" />
      </g>
    ))}
  </g>
);
/** a pale-blue fridge. open 0..1; the door swings to the left */
export const Fridge: React.FC<{x: number; y: number; w: number; h: number; open?: number; children?: any}> = ({x, y, w, h, open = 0, children}) => {
  const c = Math.cos(open * Math.PI * 0.62),
    dw = w * c;
  return (
    <g transform={`translate(${x} ${y})`} stroke="#3e4a66" strokeWidth={5} strokeLinejoin="round">
      <rect width={w} height={h} rx={34} fill="url(#uMint)" />
      {open > 0.01 && (
        <g>
          <clipPath id="frdg">
            <rect x={20} y={22} width={w - 40} height={h - 30} rx={18} />
          </clipPath>
          <g clipPath="url(#frdg)">
            <Pic id="coldshelf" x={-w * 0.62} y={10} w={(h * 2432) / 1368} />
            {children}
          </g>
          <rect x={20} y={22} width={w - 40} height={h - 30} rx={18} fill="#fff" fillOpacity={0.25} />
        </g>
      )}
      <g>
        <path d={`M0 30Q0 0 ${Math.abs(dw) > 60 ? Math.sign(dw) * 30 : dw / 2} ${-open * 12}H${dw * 0.9}Q${dw} ${-open * 16} ${dw} ${34 - open * 16}V${h - 8 + open * 26}Q${dw} ${h + open * 26} ${dw * 0.94} ${h + open * 26}H0Z`} fill="url(#uMint)" />
        {c > 0.25 && (
          <g>
            <path d={`M${dw * 0.1} 50V${h - 40}`} stroke="#fff" strokeWidth={14 * c} strokeLinecap="round" opacity=".7" />
            <rect x={dw * 0.8} y={h * 0.32} width={18 * c + 4} height={170} rx={10} fill="url(#uSteel)" />
            <rect x={dw * 0.22} y={70} width={dw * 0.4} height={34} rx={12} fill="#fff" />
            <path d={`M${dw * 0.3} ${88}h${dw * 0.24}`} stroke={PINK} strokeWidth={7} strokeLinecap="round" />
            <g transform={`translate(${dw * 0.34} 260) scale(${c} 1) rotate(-5)`}>
              <rect x={-48} y={-58} width={96} height={110} rx={4} fill="#fffdf2" />
              <circle cy={-58} r={11} fill="#ff6f9c" />
              <path d="M-22 26V-6A22 8 0 0 1 22 -6V26A22 8 0 0 1 -22 26ZM0 -14V-34" fill="#ffd36a" strokeWidth={4} />
            </g>
          </g>
        )}
        {c <= 0 && <path d={`M${dw * 0.12} 60H${dw * 0.86}V${h * 0.3}H${dw * 0.12}ZM${dw * 0.12} ${h * 0.45}H${dw * 0.86}V${h * 0.7}H${dw * 0.12}Z`} fill="#fff" opacity=".7" />}
      </g>
    </g>
  );
};
export const FR = {x: 40, y: 150, w: 330, h: 800};
/** the kitchen, with its fridge. Behind = what stands behind the front counter */
export const Kitchen: React.FC<{t: number; v: View; open?: number; id: string; behind?: any; oven?: any; children?: any; fridge?: any}> = ({t, v, open = 0, id, behind, oven, children, fridge}) => (
  <g>
    <Place id="bakekitchen" v={v} d={1}>
      {/* sun through the window */}
      <g style={{mixBlendMode: 'screen'}} opacity={0.5 + 0.1 * sn(t, 5)}>
        <path d={`M680 150L900 150L${1180 + sn(t, 9) * 14} 915H${700 + sn(t, 9) * 14}Z`} fill="#fff4c4" opacity=".35" />
        <path d={`M980 150L1240 150L${1660 + sn(t, 9) * 14} 915H${1160 + sn(t, 9) * 14}Z`} fill="#fff4c4" opacity=".3" />
      </g>
      <Steam3 t={t} x={1376} y={640} />
      {oven}
      <Behind id={'bk' + id} y={914}>
        <Fridge {...FR} open={open}>
          {fridge}
        </Fridge>
        {behind}
      </Behind>
      {children}
    </Place>
    <Motes t={t} n={30} c="#fff6cf" o={0.85} r={3.6} />
  </g>
);
const Steam3: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g fill="#fff">
    {[0, 1, 2, 3].map((i) => {
      const p = (t * 0.4 + i * 0.25) % 1;
      return <circle key={i} cx={x - p * 26 + sn(t, 2, i * 0.3) * 6} cy={y - p * 90} r={5 + p * 15} opacity={0.7 * (1 - p)} />;
    })}
  </g>
);
export const Nook: React.FC<{t: number; v: View; id: string; behind?: any; children?: any}> = ({t, v, id, behind, children}) => (
  <g>
    <Place id="nook" v={v} d={1}>
      <g transform={`rotate(${sn(t, 4.4) * 1.1} 1185 -60)`} opacity={0.35 + 0.1 * sn(t, 3)}>
        <Glow x={1185} y={150} r={260} c="#fff0b0" />
      </g>
      {[0, 1, 2].map((i) => {
        const bx = 900 + sn(t, 8 + i, i * 0.4) * 260 + i * 160,
          by = 520 + sn(t, 5 + i, i * 0.3) * 80,
          f = Math.abs(Math.sin(t * 9 + i * 2));
        return (
          <g key={i} transform={`translate(${bx} ${by}) rotate(${sn(t, 3, i) * 20})`} fill={['#ff9dbd', '#fff', '#ffd45e'][i]} stroke="#7a5a86" strokeWidth={2}>
            <ellipse cx={-8 * f - 2} rx={10 * f + 2} ry={13} />
            <ellipse cx={8 * f + 2} rx={10 * f + 2} ry={13} />
          </g>
        );
      })}
      {behind && (
        <g>
          <clipPath id={'nk' + id}>
            <path d="M-900 -900H2900V880H1556L915 834L560 960H-900Z" />
          </clipPath>
          <g clipPath={`url(#nk${id})`}>{behind}</g>
        </g>
      )}
      {children}
    </Place>
    <Motes t={t} n={24} c="#fffbe0" o={0.8} r={3.4} />
  </g>
);
/** inside the fridge. The eggs in the painting are behind lemons: this is an eggless cake */
export const Cold: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="coldshelf" v={v} d={1}>
      <path d="M1712 116L1925 34L2030 0V176L1716 224Z" fill="#fff6c9" />
      <Lemons at={[[1752, 128, 44, 10], [1822, 96, 46, -14], [1896, 64, 46, 12], [1786, 172, 42, -8], [1864, 148, 46, 16], [1940, 120, 46, -10]]} />
      <path d="M1706 112L1930 26L2030 -10V176L1930 200L1712 236Z" fill="#e6f6ff" fillOpacity=".34" stroke="#5c7f9c" strokeWidth={5} strokeLinejoin="round" />
      {children}
      {[0, 1, 2, 3, 4].map((i) => {
        const p = (t * 0.16 + i * 0.2) % 1;
        return <ellipse key={i} cx={500 + i * 230 + p * 160} cy={250 + (i % 3) * 270 + p * 60} rx={150} ry={26} fill="#fff" opacity={0.42 * Math.sin(p * Math.PI)} />;
      })}
    </Place>
    <Motes t={t} n={46} c="#ffffff" o={0.95} r={4} vx={-22} vy={26} />
  </g>
);
const balloon = (t: number, x: number, y: number, c: string, i: number, s = 1) => (
  <g key={i} transform={`translate(${x + sn(t, 4 + i * 0.3, i * 0.3) * 14} ${y + sn(t, 3.1, i * 0.21) * 12}) rotate(${sn(t, 3.7, i * 0.2) * 5}) scale(${s})`} stroke={NAVY} strokeWidth={4}>
    <path d="M0 84Q14 190 -6 330" fill="none" strokeWidth={3} />
    <path d="M0 -84C58 -84 74 -30 58 16C46 52 18 78 0 82C-18 78 -46 52 -58 16C-74 -30 -58 -84 0 -84Z" fill={c} />
    <path d="M-10 92L0 78L10 92Z" fill={c} />
    <path d="M-34 -22Q-34 -52 -12 -62" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity=".85" />
  </g>
);
export const Party: React.FC<{t: number; v: View; id: string; behind?: any; children?: any}> = ({t, v, id, behind, children}) => (
  <g>
    <Place id="party" v={v} d={1}>
      <g opacity=".95">
        {balloon(t, 470, 250, '#ff8db3', 1, 0.62)}
        {balloon(t, 1430, 230, '#ffd45e', 2, 0.6)}
      </g>
      {[...Array(9)].map((_, i) => (
        <Glow key={i} x={[367, 477, 574, 643, 1285, 1400, 1507, 1612, 100][i]} y={[135, 130, 95, 48, 45, 113, 143, 140, 18][i]} r={34 + 9 * sn(t, 1.6, i * 0.23)} c="#fff0a8" o={0.8} />
      ))}
      {behind && (
        <Behind id={'pt' + id} y={846}>
          {behind}
        </Behind>
      )}
      {children}
    </Place>
    <Motes t={t} n={26} c="#ffffff" o={0.7} r={4} vx={26} vy={18} />
  </g>
);
/** the three worlds inside things */
export const World: React.FC<{id: 'batterworld' | 'spongeworld' | 'syrupworld' | 'flameworld'; t: number; v: View; d?: number; children?: any}> = ({id, t, v, d = 1, children}) => (
  <g>
    <Place id={id} v={v} d={d}>
      {children}
    </Place>
    <Motes t={t} n={34} c={{batterworld: '#ffe08a', spongeworld: '#fff6d0', syrupworld: '#ffffff', flameworld: '#ffffff'}[id]} o={0.85} r={4.4} vy={id === 'flameworld' ? -90 : -24} />
  </g>
);
/** the oven, close: a window we can see the tin through. heat 0..1 */
export const Oven: React.FC<{t: number; heat: number; children: any}> = ({t, heat, children}) => (
  <g strokeLinejoin="round">
    <rect x={230} y={-160} width={1460} height={1500} rx={50} fill="#f28aa9" stroke={NAVY} strokeWidth={8} />
    <rect x={262} y={-160} width={34} height={1500} fill="#fff" opacity=".35" />
    <rect x={230} y={-160} width={1460} height={262} fill="#fbb0c5" stroke={NAVY} strokeWidth={8} />
    {[430, 620, 1310, 1500].map((x, i) => (
      <g key={x} transform={`translate(${x} 0) rotate(${i === 1 ? heat * 140 : i * 30})`} stroke={NAVY} strokeWidth={6}>
        <circle r={54} fill="url(#uChina)" />
        <rect x={-7} y={-46} width={14} height={34} rx={6} fill={PINK} strokeWidth={3} />
      </g>
    ))}
    <rect x={770} y={-46} width={390} height={98} rx={18} fill="#fff7e4" stroke={NAVY} strokeWidth={6} />
    <Txt x={965} y={22} s={58} c={PINK}>
      {`${Math.round(mix(20, 180, heat))} °C`}
    </Txt>
    <rect x={420} y={138} width={1080} height={34} rx={17} fill="url(#uSteel)" stroke={NAVY} strokeWidth={6} />
    <rect x={300} y={222} width={1320} height={900} rx={56} fill={NAVY} />
    <clipPath id="ovn">
      <rect x={318} y={240} width={1284} height={870} rx={44} />
    </clipPath>
    <g clipPath="url(#ovn)">
      <rect x={300} y={222} width={1320} height={900} fill="url(#uWarm)" />
      <g stroke="#fff" fill="none" strokeWidth={16} strokeLinecap="round" opacity={0.75 * heat}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const p = (t * 0.5 + i * 0.17) % 1;
          return <path key={i} d={`M${390 + i * 228} ${1060 - p * 760}q34 -34 0 -68t0 -68`} opacity={Math.sin(p * Math.PI)} />;
        })}
      </g>
      <path d="M300 330H1620M300 1012H1620" stroke="#a9b7c9" strokeWidth={12} />
      {[...Array(15)].map((_, i) => (
        <path key={i} d={`M${340 + i * 90} 1012v14`} stroke="#a9b7c9" strokeWidth={10} />
      ))}
      <rect x={330} y={1058} width={1260} height={16} rx={8} fill={mixc('#ffd0a0', '#ff6a3a', heat * (0.85 + 0.15 * sn(t, 0.8)))} />
      {children}
      <path d="M350 1110L760 240H900L490 1110ZM980 1110L1390 240H1440L1030 1110Z" fill="#fff" opacity=".16" />
    </g>
  </g>
);
/** a tin cut open so that we see the batter in it. rise, set and brown run 0..1; x,y = the middle of its base */
export const Tin: React.FC<{t: number; x: number; y: number; rise: number; set: number; brown: number; feel?: Feel}> = ({t, x, y, rise, set, brown, feel = 'hope'}) => {
  const W = 330,
    H = mix(150, 330, rise),
    dome = mix(6, 84, rise),
    wob = (1 - set) * sn(t, 0.8) * 5,
    top = (u: number) => -H - dome * (1 - u * u) + wob * Math.sin(u * 5 + t * 6) * 0.6;
  const edge = [...Array(21)].map((_, i) => `${((i - 10) / 10) * W} ${top((i - 10) / 10)}`);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cy={6} rx={W * 1.05} ry={20} fill="#8d5a4a" opacity=".25" />
      <path d={`M${-W} 0L${edge.join('L')}L${W} 0Z`} fill={mixc('#fff2c6', '#ffd768', set)} stroke={INKY} strokeWidth={6} />
      {[...Array(48)].map((_, i) => {
        const u = (rnd(i * 3 + 1) - 0.5) * 1.86,
          v = 0.1 + 0.8 * rnd(i * 7 + 3),
          r = (6 + 17 * rnd(i * 5)) * mix(0.2, 1, cl(rise * 1.25 - rnd(i) * 0.25)),
          X = u * W * 0.96,
          Y = top(u) * v;
        return set > 0.6 ? (
          <g key={i}>
            <circle cx={X} cy={Y} r={r} fill="#e9a93f" />
            <path d={`M${X - r * 0.7} ${Y + r * 0.5}A${r} ${r} 0 0 0 ${X + r * 0.8} ${Y + r * 0.4}`} stroke="#fff0b4" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <Bub key={i} t={t} x={X} y={Y} r={r * 1.05} seed={i} feel="joy" />
        );
      })}
      <path d={`M${edge.join('L')}L${W} ${top(1) + 26}${[...edge].reverse().map((p) => {
        const [a, b] = p.split(' ').map(Number);
        return `L${a} ${b + 30 + 8 * Math.sin(a * 0.05)}`;
      }).join('')}Z`} fill="url(#uTop)" opacity={brown} />
      <path d={`M${edge.join('L')}`} fill="none" stroke={INKY} strokeWidth={6} />
      <g transform={`translate(0 ${-H * 0.52})`}>
        <Mug t={t} r={120} feel={feel} seed={1} ly={-0.3} />
      </g>
      <path d={`M${-W - 26} -186L${-W - 8} 6H${W + 8}L${W + 26} -186H${W + 2}L${W - 8} -20H${-W + 8}L${-W - 2} -186Z`} fill="url(#uSteel)" stroke={NAVY} strokeWidth={6} />
    </g>
  );
};
/** big soft shapes that slide past in front of everything */
export const Near: React.FC<{v: View; side?: 1 | -1; c?: string}> = ({v, side = 1, c = '#ffffff'}) => (
  <g transform={`translate(${-(v.cx - 960) * 1.5 * v.z} ${-(v.cy - 540) * 1.3 * v.z})`} fill={c} opacity=".4">
    <circle cx={side > 0 ? 1960 : -40} cy={1080} r={190} />
    <circle cx={side > 0 ? 1760 : 160} cy={1160} r={150} />
  </g>
);

/** what is new gets one of these */
export const NewTag: React.FC<{t: number; a: number; x: number; y: number; s?: number}> = ({t, a, x, y, s = 1}) => {
  const p = popIn(t, a, 0.4);
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${10 + sn(t, 1.5, x) * 5}) scale(${s * p})`}>
      <path d={[...Array(28)].map((_, i) => `${i ? 'L' : 'M'}${Math.cos((i / 28) * Math.PI * 2) * (i % 2 ? 78 : 98)} ${Math.sin((i / 28) * Math.PI * 2) * (i % 2 ? 78 : 98)}`).join('') + 'Z'} fill="url(#uPink)" stroke="#fff" strokeWidth={9} strokeLinejoin="round" />
      <text y={17} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={50} fill="#fff">
        NEW!
      </text>
    </g>
  );
};
/** a slab of the brown crust */
export const Crust: React.FC<{t: number; x: number; y: number; s?: number; q?: number; feel?: Feel; l?: P; r?: P}> = ({t, x, y, s = 1, q = 0, feel = 'proud', l = [30, 30], r = [30, 30]}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + q * 0.6)} ${s * (1 - q)})`} strokeLinejoin="round">
    <Arms l={l} r={r} x={186} y={6} w={15} c="#d98a35" />
    <path d="M-198 34Q-214 -22 -172 -54Q-96 -98 0 -92Q104 -98 172 -56Q214 -24 198 34Q182 62 150 50Q128 88 92 62Q58 90 22 64Q-18 92 -56 62Q-92 88 -122 58Q-168 70 -198 34Z" fill="url(#uTop)" stroke={INKY} strokeWidth={7} />
    <path d="M-160 -34Q-96 -74 -8 -72" stroke="#ffe6b0" strokeWidth={14} strokeLinecap="round" fill="none" opacity=".9" />
    <path d="M58 -74q20 18 8 34q26 0 34 16M-150 8q22 -6 28 14" stroke="#7c3d10" strokeWidth={4} fill="none" strokeLinecap="round" opacity=".7" />
    <g transform="translate(0 4)">
      <Mug t={t} r={100} feel={feel} seed={41} />
    </g>
  </g>
);
/** the smell of baking: a warm ribbon in the air */
export const Smell: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; grow?: number}> = ({t, x, y, s = 1, feel = 'bliss', grow = 1}) => {
  const w = (u: number) => sn(t, 2.2, u) * 12,
    d = `M${-40 + w(0)} 250Q${-150 + w(0.1)} 190 ${-40 + w(0.2)} 130Q${70 + w(0.3)} 76 0 20Q-150 -30 -92 -120Q-30 -196 70 -150Q150 -104 104 -30Q80 6 40 -4`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * 150} ${210 + w(d)}q${-46 + w(0.4)} -50 0 -100t0 -100t0 -90`} stroke="#ff8fb8" strokeWidth={20} pathLength={1} strokeDasharray={`${0.3 * cl(grow * 2)} 1`} strokeDashoffset={-((t * 0.7 + d * 0.2) % 1)} opacity={0.8 * Math.sin(((t * 0.7 + d * 0.2 + 1) % 1) * Math.PI)} />
      ))}
      {[['#b0567e', 92], ['#ffb3cd', 76]].map(([c, W], i) => (
        <path key={i} d={d} stroke={c as string} strokeWidth={W as number} pathLength={1} strokeDasharray={`${grow} 2`} />
      ))}
      <path d={d} stroke="#ffe3ee" strokeWidth={20} pathLength={1} strokeDasharray={`${Math.max(0, grow - 0.03)} 2`} transform="translate(-14 -8)" opacity=".9" />
      {grow > 0.75 && (
        <g transform={`translate(2 -84) scale(${cl((grow - 0.75) * 4)})`}>
          <circle r={92} fill="#ffb3cd" stroke="#b0567e" strokeWidth={8} />
          <path d="M-62 -34A70 70 0 0 1 -20 -68" stroke="#fff" strokeWidth={13} />
          <Mug t={t} r={86} feel={feel} seed={43} ink="#7a2b4b" />
        </g>
      )}
    </g>
  );
};
/** the empty outline of somebody who is not here any more */
export const Gone: React.FC<{t: number; x: number; y: number; r: number; o: number}> = ({t, x, y, r, o}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 2, x) * 5}) scale(${r / 100})`} opacity={o}>
      <path d="M-58 -74Q-20 -98 22 -86Q66 -84 80 -44Q102 -8 82 34Q76 78 26 82Q-14 98 -52 78Q-96 64 -90 16Q-104 -26 -78 -48Q-74 -70 -58 -74Z" fill="#fff" fillOpacity=".4" stroke={BLUE} strokeWidth={9} strokeDasharray="22 16" strokeLinecap="round" />
      <text y={34} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={100} fill={BLUE}>
        ?
      </text>
    </g>
  );
