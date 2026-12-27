// The cast, props and sets of this film. People and places are painted (pictures.json); the air, the animals, the party and the oval hall are drawn here so they can act.
import React from 'react';
import {Eye, Glow, KFace, Laugh, Pic, Txt, back, blink, cl, ei, eio, fontFamily, mix, pr, rnd, sn, type Mood, type P, type View} from '@kit';

export const OUT = '#4a2a12'; // the warm outline of the painted pictures
export const AIR = '#235a86';
export const PURPLE = '#5a2a9c',
  MARI = '#f5a524',
  ROSE = '#d8456b',
  SEA = '#0f8f96';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** in at a, out at b */
export const show = (t: number, a: number, b: number, d = 0.35) => popIn(t, a, d) * (1 - pr(t, b - 0.22, b, ei));

/** colours and small stamps that many scenes reuse; put one <Paint/> in every scene */
const grad = (id: string, a: string, b: string, c: string) => (
  <radialGradient key={id} id={id} cx=".36" cy=".28" r=".85">
    <stop offset="0" stopColor={a} />
    <stop offset=".5" stopColor={b} />
    <stop offset="1" stopColor={c} />
  </radialGradient>
);
const lgrad = (id: string, a: string, b: string, c: string) => (
  <linearGradient key={id} id={id} x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stopColor={a} />
    <stop offset=".5" stopColor={b} />
    <stop offset="1" stopColor={c} />
  </linearGradient>
);
const petals = (r: number, n: number) =>
  [...Array(n)]
    .map((_, i) => {
      const a = (i / n) * Math.PI * 2,
        b = ((i + 1) / n) * Math.PI * 2,
        m = (a + b) / 2;
      return `${i ? '' : `M${Math.cos(a) * r} ${Math.sin(a) * r}`}Q${Math.cos(m) * r * 1.42} ${Math.sin(m) * r * 1.42} ${Math.cos(b) * r} ${Math.sin(b) * r}`;
    })
    .join('') + 'Z';
const BACKS: [string, string, string, number][] = [
  ['#6a35a8', '#1f1c22', '#c18150', 0],
  ['#f2b23a', '#2a2026', '#d39a68', 1],
  ['#2f9aa0', '#1f1c22', '#b87646', 2],
  ['#d8456b', '#5a3a2a', '#d39a68', 1],
  ['#4a90d9', '#8d8f96', '#c18150', 0],
  ['#fff1d6', '#1f1c22', '#a96a3c', 3],
  ['#8bbf5a', '#2a2026', '#d39a68', 2],
  ['#ef7f4a', '#cfd2d8', '#c18150', 1],
];
export const Paint: React.FC = () => (
  <defs>
    {grad('aBit', '#ffffff', '#b9e8fb', '#58b0e2')}
    {grad('aPale', '#fffdf0', '#ffefad', '#f3cf62')}
    {grad('aGold', '#fffbe0', '#ffd84a', '#f39a12')}
    {grad('aHero', '#fff3c4', '#ffb52e', '#e9780c')}
    {grad('aSolid', '#ffe3d6', '#f0987a', '#c8553c')}
    {grad('aDrop', '#d9fff6', '#5fd3c4', '#17898c')}
    {grad('gPurple', '#c79bf2', '#7d45c4', '#4a2088')}
    {grad('gMari', '#fff0b0', '#ffc033', '#e8860f')}
    {grad('gSky', '#e2f6ff', '#7cc7f0', '#3888c4')}
    {grad('gRose', '#ffc7d2', '#ee6b88', '#b83356')}
    {grad('gFur', '#ffdca8', '#e8a656', '#bd7430')}
    {grad('gGoat', '#ffffff', '#fbf3e4', '#dccbb0')}
    {grad('gSilver', '#ffffff', '#cfd9e6', '#8596ad')}
    {lgrad('lGold', '#fff0b4', '#e9b53c', '#b0741a')}
    {lgrad('lWood', '#e9b87c', '#c4874a', '#96602c')}
    {lgrad('lVelvet', '#f9929f', '#e25f78', '#b23c5a')}
    {lgrad('lCream', '#fffdf4', '#fbecd0', '#ecd2a4')}
    {lgrad('lPurple', '#9a63dc', '#6a35b0', '#4a2088')}
    {lgrad('lBlue', '#8fd0ff', '#3f8fe0', '#2560ac')}
    <g id="mg">
      <path d={petals(10.5, 11)} fill="#f08a10" stroke="#a9540a" strokeWidth={1.2} />
      <path d={petals(7, 9)} fill="#ffb52e" stroke="none" />
      <path d={petals(3.6, 7)} fill="#ffd968" stroke="none" />
    </g>
    <path id="leaf" d="M0 0Q8 -10 22 -4Q12 6 0 0Z" fill="#5f9a3c" stroke="#3a6a22" strokeWidth={1} />
    {[0, 1, 2, 3].map((k) => (
      <g key={k} id={'b' + k}>
        <BitBody k={k} />
      </g>
    ))}
    {[0, 1, 2, 3].map((k) => (
      <g key={k} id={'bG' + k}>
        <BitBody k={k} fill="url(#aGold)" line="#a45a06" mouth="oh" />
      </g>
    ))}
    {[0, 1, 2, 3].map((k) => (
      <g key={k} id={'bP' + k}>
        <BitBody k={k} fill="url(#aPale)" line="#a45a06" mouth="oh" />
      </g>
    ))}
    <g id="bH">
      <BitBody k={0} fill="url(#aHero)" line="#8f4406" mouth="joy" />
    </g>
    <g id="bS">
      <BitBody k={0} mouth="sleep" />
    </g>
    {BACKS.map(([c, h, s, k], i) => (
      <g key={i} id={'gb' + i} stroke={OUT} strokeWidth={2.4} strokeLinejoin="round">
        <path d="M-15 -78H15V-50H-15Z" fill={s} />
        <path d="M-46 0Q-50 -52 -18 -60Q0 -50 18 -60Q50 -52 46 0Z" fill={c} />
        <ellipse cy={-92} rx={25} ry={29} fill={h} />
        {k === 1 && <circle cy={-104} r={15} fill={h} />}
        {k === 1 && <path d="M-13 -92q13 8 26 0" stroke="#fff" strokeWidth={5} strokeDasharray="1 6" strokeLinecap="round" fill="none" />}
        {k === 2 && <path d="M-9 -70Q-16 -30 -4 -6Q8 -4 10 -20Q12 -50 9 -70Z" fill={h} />}
        {k === 3 && <path d="M-27 -94Q-24 -126 2 -126Q28 -124 27 -94Q12 -84 0 -92Q-12 -84 -27 -94Z" fill="#ee6b88" />}
        <path d="M-38 6V-30Q0 -44 38 -30V6Z" fill="url(#lCream)" />
        <path d="M-26 0V-24M-9 2V-28M9 2V-28M26 0V-24" stroke="#caa25a" fill="none" />
      </g>
    ))}
  </defs>
);

/* ---- the air: small gossips. Each one belongs to a place and only ever swings about it ---- */
type Mouth = 'smile' | 'oh' | 'joy' | 'sleep' | 'shock' | 'psst' | 'smug';
const BitBody: React.FC<{k?: number; fill?: string; line?: string; mouth?: Mouth; look?: number; shut?: number}> = ({k = 0, fill = 'url(#aBit)', line = AIR, mouth = 'smile', look = 0.4, shut = 0}) => (
  <g>
    <path d="M-3 -21C-12 -40 12 -46 12 -33C12 -25 1 -27 4 -34" fill="none" stroke={line} strokeWidth={5.4} strokeLinecap="round" />
    <path d="M-3 -21C-12 -40 12 -46 12 -33C12 -25 1 -27 4 -34" fill="none" stroke="#e8f8ff" strokeWidth={2.2} strokeLinecap="round" />
    <circle r={23} fill={fill} stroke={line} strokeWidth={2.3} />
    <ellipse cx={-9} cy={-13} rx={7} ry={3.6} fill="#fff" opacity=".9" transform="rotate(-26 -9 -13)" />
    <ellipse cx={-14} cy={7} rx={4.4} ry={2.8} fill="#ff8fa3" opacity=".75" />
    <ellipse cx={14} cy={7} rx={4.4} ry={2.8} fill="#ff8fa3" opacity=".75" />
    {[-7.5, 7.5].map((d) =>
      mouth === 'sleep' || shut > 0.6 ? (
        <path key={d} d={`M${d - 4} -2q4 4 8 0`} stroke={line} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      ) : mouth === 'joy' ? (
        <path key={d} d={`M${d - 4.4} 0q4.4 -7 8.8 0`} stroke={line} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      ) : (
        <g key={d}>
          <ellipse cx={d} cy={-2} rx={mouth === 'shock' ? 6.8 : 5.4} ry={mouth === 'shock' ? 8 : 6.6} fill="#fff" stroke={line} strokeWidth={1.2} />
          <circle cx={d + look * 2.4} cy={-1.4} r={mouth === 'shock' ? 2.4 : 3.2} fill="#17324a" />
          <circle cx={d + look * 2.4 + 1} cy={-2.6} r={1} fill="#fff" />
        </g>
      ),
    )}
    {mouth === 'smile' && <path d="M-5 9Q0 14 5 9" stroke={line} strokeWidth={2.3} fill="none" strokeLinecap="round" />}
    {mouth === 'smug' && <path d="M-6 10Q3 15 8 7" stroke={line} strokeWidth={2.3} fill="none" strokeLinecap="round" />}
    {(mouth === 'oh' || mouth === 'psst') && <ellipse cx={mouth === 'psst' ? 5 : 0} cy={11} rx={3} ry={3.8} fill="#17324a" />}
    {mouth === 'shock' && <ellipse cy={13} rx={4} ry={5.4} fill="#17324a" />}
    {mouth === 'joy' && <path d="M-7 6Q0 17 7 6Z" fill="#8f2440" stroke={line} strokeWidth={1.3} strokeLinejoin="round" />}
    {k === 1 && (
      <g fill="none" stroke="#7d45c4" strokeWidth={2.1}>
        <circle cx={-7.5} cy={-2} r={8.2} />
        <circle cx={7.5} cy={-2} r={8.2} />
      </g>
    )}
    {k === 2 && (
      <g stroke={line} strokeWidth={1.4}>
        <path d="M-1 -20L-13 -29V-13ZM-1 -20L11 -29V-13Z" fill="#ee6b88" strokeLinejoin="round" />
        <circle cx={-22} cy={9} r={3.2} fill="#ffd84a" />
        <circle cx={22} cy={9} r={3.2} fill="#ffd84a" />
      </g>
    )}
    {k === 3 && <path d="M0 6Q-5 2 -12 7Q-6 11 0 8Q6 11 12 7Q5 2 0 6Z" fill="#23405c" />}
  </g>
);
/** the drawing for a bit of air in a crowd: blue at rest, pale and then gold as the squeeze goes by */
export const bit = (k: number, g: number) => (g > 0.32 ? '#bG' : g > 0.12 ? '#bP' : '#b') + (k % 4);
/** one member of the air. hand: 'cup' tells a secret to the right, 'up' cheers, 'both' holds hands with its neighbours */
export const Bit: React.FC<{t: number; x: number; y: number; r?: number; mouth?: Mouth; k?: number; gold?: number; hero?: boolean; hand?: 'cup' | 'up' | 'both' | 'ear'; look?: number; a?: number; seed?: number; o?: number; sx?: number}> = ({
  t, x, y, r = 24, mouth = 'smile', k = 0, gold = 0, hero, hand, look = 0.4, a = 0, seed = 0, o = 1, sx = 1,
}) => {
  if (r <= 0.5 || o <= 0) return null;
  const line = hero ? '#8f4406' : AIR,
    H = (hx: number, hy: number, bx: number) => (
      <g>
        <path d={`M${bx} 8Q${(bx + hx) / 2} ${Math.max(8, hy) + 6} ${hx} ${hy}`} stroke={line} strokeWidth={4.4} fill="none" strokeLinecap="round" />
        <circle cx={hx} cy={hy} r={5.4} fill="#fff" stroke={line} strokeWidth={1.8} />
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r / 24) * sx} ${r / 24 / sx})`} opacity={o}>
      {gold > 0.03 && <circle r={34} fill="#fff0a8" opacity={gold * 0.7} />}
      <BitBody k={k} mouth={mouth} look={look} fill={hero ? 'url(#aHero)' : gold > 0.5 ? 'url(#aGold)' : undefined} line={line} shut={blink(t, rnd(seed) * 3)} />
      {hand === 'cup' && H(17, 6, 14)}
      {hand === 'cup' && H(-28, 14, -18)}
      {hand === 'ear' && H(-25, -2, -18)}
      {hand === 'up' && H(-28, -22 + sn(t, 0.6, seed) * 5, -18)}
      {hand === 'up' && H(28, -22 + sn(t, 0.6, seed + 0.4) * 5, 18)}
      {hand === 'both' && H(-31, 6, -18)}
      {hand === 'both' && H(31, 6, 18)}
    </g>
  );
};
/** the ring that marks where a bit of air lives */
export const Home: React.FC<{x: number; y: number; r?: number; o?: number; c?: string}> = ({x, y, r = 24, o = 1, c = PURPLE}) => (
  <circle cx={x} cy={y} r={r * 1.28} fill="#fff" fillOpacity={0.3 * o} stroke={c} strokeWidth={r * 0.13} strokeDasharray={`${r * 0.3} ${r * 0.24}`} opacity={o} />
);
/** one push handed down a row: how far bit i has swung from home. It leaves when it is bumped, bumps the next, and goes back */
export const relay = (t: number, i: number, t0: number, dt: number, A: number, home = 2.2) => {
  const u = t - t0 - i * dt;
  return u <= 0 ? 0 : u < dt ? A * Math.pow(u / dt, 1.5) : A * (1 - pr(u, dt, dt * (1 + home), eio));
};
/** a steady sound wave in a row: the swing of the bit whose home is x, when one squeeze is centred on c */
export const swing = (x: number, c: number, wave: number, A: number) => -A * Math.sin(((x - c) / wave) * Math.PI * 2);
/** how crowded it is there: 1 in the middle of a squeeze, 0 in the middle of a spread */
export const crowd = (x: number, c: number, wave: number) => 0.5 + 0.5 * Math.cos(((x - c) / wave) * Math.PI * 2);
/** rows of air with a wave going through, to the right. x0..x1, homes `gap` apart, never further from home than a neighbour */
export const AirRows: React.FC<{t: number; c: number; wave?: number; A?: number; ys: number[]; x0?: number; x1?: number; gap?: number; r?: number; gold?: number; amp?: (x: number) => number; hero?: [number, number]; homes?: boolean; keep?: (x: number, row: number) => number}> = ({
  t, c, wave = 760, A = 68, ys, x0 = -140, x1 = 2060, gap = 70, r = 25, gold = 0.9, amp, hero, homes, keep,
}) => (
  <g>
    {ys.map((y, w) =>
      [...Array(Math.floor((x1 - x0) / gap) + 1)].map((_, i) => {
        if (hero && hero[0] === w && hero[1] === i) return null;
        const
          hx = x0 + i * gap + (w % 2 ? gap / 2 : 0),
          hy = y + (rnd(i * 3.7 + w * 11) - 0.5) * 26,
          q = amp ? amp(hx) : 1,
          x = hx + swing(hx, c, wave, A * q),
          g = Math.pow(crowd(x, c, wave), 3) * q * gold,
          s = (r / 24) * (keep ? keep(hx, w) : 1);
        if (s <= 0.02) return null;
        return (
          <g key={w + '_' + i}>
            {homes && <Home x={hx} y={hy} r={r} o={0.5} />}
            <g transform={`translate(${x} ${hy + sn(t, 2.6, rnd(i * 5 + w)) * 1.6}) scale(${s})`}>
              <use href={bit(i * 7 + w * 3, g)} />
            </g>
          </g>
        );
      }),
    )}
    {hero &&
      (() => {
        const hx = x0 + hero[1] * gap + (hero[0] % 2 ? gap / 2 : 0),
          q = amp ? amp(hx) : 1;
        return (
          <g>
            <Home x={hx} y={ys[hero[0]]} r={r * 1.75} c="#c2410c" />
            <g transform={`translate(${hx + swing(hx, c, wave, A * q)} ${ys[hero[0]]}) scale(${(r / 24) * 1.7})`}>
              <use href="#bH" />
            </g>
          </g>
        );
      })()}
  </g>
);

/* ---- people: painted, with faces drawn here ---- */
export type Id = 'tarawhisper' | 'tarashock' | 'taraup' | 'taraears' | 'brother' | 'uncle' | 'nanisit' | 'nanising';
export type Feel = Mood | 'sing' | 'puff' | 'hush';
const SKIN = '#d79a66',
  DARK = '#211d22';
// w, h, where it stands (x), eyes [x, y, half the distance], tilt, size of the eyes, scale so that everybody fits together
const PEOPLE: Record<Id, {w: number; h: number; foot: number; f: [number, number, number]; tilt?: number; e?: number; k: number; brow: string; side?: boolean}> = {
  tarawhisper: {w: 710, h: 1246, foot: 330, f: [562, 156, 0], k: 1, brow: DARK, side: true},
  tarashock: {w: 803, h: 1244, foot: 380, f: [401, 166, 37], e: 1.12, k: 1, brow: DARK},
  taraup: {w: 701, h: 1333, foot: 350, f: [381, 204, 31], tilt: 14, e: 1.04, k: 1, brow: DARK},
  taraears: {w: 646, h: 1270, foot: 323, f: [323, 164, 37], e: 1.12, k: 1, brow: DARK},
  brother: {w: 608, h: 1168, foot: 370, f: [176, 188, 34], tilt: 3, e: 1.1, k: 0.92, brow: DARK},
  uncle: {w: 676, h: 1343, foot: 350, f: [352, 234, 35], tilt: 2, e: 1.05, k: 1.12, brow: DARK},
  nanisit: {w: 862, h: 1230, foot: 500, f: [424, 158, 34], e: 1.05, k: 0.88, brow: '#a9a9ae'},
  nanising: {w: 988, h: 1245, foot: 620, f: [574, 160, 34], e: 1.05, k: 0.88, brow: '#a9a9ae'},
};
const TALL = 1270;
type ActorProps = {t: number; id: Id; x: number; y: number; gh: number; mood?: Feel; lx?: number; ly?: number; a?: number; flip?: boolean; talk?: boolean; sq?: number; o?: number; shut?: number; seed?: number; under?: any; children?: any};
/** x, y = where the person stands; gh = how tall Tara would be on screen. children are drawn in the picture's own pixels */
export const Actor: React.FC<ActorProps> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, talk, sq = 0, o = 1, shut = 0, seed = 0.4, under, children}) => {
  const d = PEOPLE[id],
    k = (gh / TALL) * d.k,
    e = d.e || 1,
    [fx, fy, g] = d.f,
    breathe = 1 + sn(t, 2.7, seed) * 0.004 - sq,
    own = mood === 'sing' || mood === 'puff' || mood === 'hush' || talk,
    say = talk ? 0.35 + 0.65 * Math.abs(sn(t, 0.31, seed)) : 0,
    km = (mood === 'sing' ? 'laugh' : mood === 'puff' ? 'shock' : mood === 'hush' ? 'calm' : mood) as Mood;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * breathe}) translate(${-d.foot} ${-d.h + 14})`}>
      {under}
      <Pic id={id} x={0} y={0} w={d.w} />
      {d.side ? (
        <g>
          <ellipse cx={546} cy={203} rx={14} ry={9} fill="#f0584a" opacity=".32" />
          <Eye x={fx} y={fy} r={mood === 'shock' ? 18 : 15} ry={mood === 'shock' ? 23 : 19} lx={cl(0.35 + lx, -1, 1)} ly={ly} p={0.6} skin={SKIN} closed={mood === 'happy' || mood === 'laugh' ? 1 : Math.max(shut, blink(t, seed))} happy={mood === 'happy' || mood === 'laugh'} brow={[0.5, mood === 'worry' ? 16 : mood === 'sly' ? -14 : -4, 2]} bc={d.brow} line="#1c1c33" />
          {mood === 'happy' || mood === 'laugh' ? (
            <path d="M566 208Q584 224 598 206" stroke="#7c2f33" strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <ellipse cx={588} cy={213} rx={9} ry={mix(5, 10, Math.abs(sn(t, 0.42, seed)))} fill="#6b2230" />
          )}
        </g>
      ) : (
        <g transform={`translate(${fx} ${fy}) rotate(${d.tilt || 0}) scale(${e})`}>
          {id.startsWith('nani') && (
            <g stroke="#a8683c" strokeWidth={2.6} fill="none" strokeLinecap="round" opacity=".6">
              <path d={`M${-g - 26} 6q-7 3 -9 9M${g + 26} 6q7 3 9 9M-9 60q9 5 18 0`} />
            </g>
          )}
          <KFace t={t} cx={0} cy={0} g={g / e} mood={km} lx={lx} ly={ly} skin={SKIN} bc={d.brow} mouth={!own} shut={shut} seed={seed} />
          {own && [-1, 1].map((s) => <ellipse key={s} cx={s * (g / e + 18)} cy={27} rx={mood === 'puff' ? 21 : 11} ry={mood === 'puff' ? 17 : 7} fill={mood === 'puff' ? '#ef5b4c' : '#f0584a'} opacity={mood === 'puff' ? 0.5 : 0.35} />)}
          {mood === 'sing' ? (
            <g transform="translate(0 46)">
              <ellipse rx={17 + 4 * sn(t, 0.9)} ry={20 + 7 * sn(t, 0.45)} fill="#6b1235" stroke="#7c2f33" strokeWidth={4} />
              <ellipse cy={10} rx={10} ry={7} fill="#ff6a6a" />
              <path d="M-12 -11Q0 -5 12 -11L10 -5H-10Z" fill="#fff" />
            </g>
          ) : mood === 'puff' ? (
            <path d="M-7 44q7 -5 14 0" stroke="#7c2f33" strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : talk ? (
            <Laugh x={0} y={33} w={36} h={8 + 18 * say} />
          ) : own ? (
            <ellipse cy={42} rx={6} ry={6} fill="#6b2230" />
          ) : null}
          {id === 'uncle' && <path d="M0 26Q-14 14 -38 30Q-20 40 0 33Q20 40 38 30Q14 14 0 26Z" fill="#211d22" stroke="#211d22" strokeWidth={3} strokeLinejoin="round" />}
        </g>
      )}
      {children}
    </g>
  );
};
/** where a pixel of a person's picture lands on the screen */
export const spot = (id: Id, x: number, y: number, gh: number, p: number, q: number, flip = false): P => {
  const d = PEOPLE[id],
    k = (gh / TALL) * d.k;
  return [x + (flip ? -1 : 1) * (p - d.foot) * k, y + (q - d.h + 14) * k];
};
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.2}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#5a3a5e" opacity={o} />;

/* ---- Nani, her chair, her tea, her handbag and the dog ---- */
const Chair: React.FC = () => (
  <g stroke={OUT} strokeWidth={6} strokeLinejoin="round">
    <path d="M300 930Q280 1080 318 1216H352Q338 1080 362 930ZM716 930Q742 1080 724 1216H692Q700 1080 664 930Z" fill="url(#lGold)" />
    <path d="M420 860C392 560 430 200 486 40C520 -52 742 -60 794 36C842 220 842 600 800 860Z" fill="url(#lGold)" />
    <path d="M452 850C428 560 462 220 512 66C540 0 728 -6 766 62C806 230 806 600 768 850Z" fill="url(#lVelvet)" strokeWidth={4} />
    <path d="M486 40Q560 -30 640 -34Q730 -30 794 36Q720 0 640 0Q560 0 486 40Z" fill="url(#lGold)" />
    <use href="#mg" transform="translate(640 -40) scale(3)" />
    {[[560, 150], [650, 150], [736, 150], [606, 270], [696, 270], [560, 390], [650, 390], [740, 390], [700, 510], [752, 620]].map(([x, y]) => (
      <circle key={x + '_' + y} cx={x} cy={y} r={10} fill="#ffd98a" strokeWidth={3} />
    ))}
    <rect x={226} y={780} width={596} height={112} rx={46} fill="url(#lVelvet)" />
    <path d="M262 806Q520 780 780 806" stroke="#ffc7d0" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M244 884H804V930Q764 966 700 934Q620 966 524 940Q430 966 350 934Q284 966 244 930Z" fill="url(#lGold)" />
  </g>
);
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    {[0, 1].map((i) => {
      const q = (t * 0.45 + i * 0.5) % 1;
      return <path key={i} d={`M${-12 + i * 26} ${-52 - q * 60}q14 -14 0 -28t0 -28`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75 * Math.sin(q * Math.PI)} />;
    })}
    <path d="M42 -26q34 -8 32 16t-46 22" fill="none" strokeWidth={17} />
    <path d="M42 -26q34 -8 32 16t-46 22" fill="none" stroke="#fff" strokeWidth={8} />
    <path d="M-50 -42H50Q50 34 0 38Q-50 34 -50 -42Z" fill="#fffaf0" />
    <path d="M-48 -24Q0 -14 48 -24L46 -6Q0 4 -46 -6Z" fill="#7d45c4" strokeWidth={3} />
    <ellipse cy={-42} rx={50} ry={11} fill="#c9793a" />
    <ellipse cx={-10} cy={-44} rx={20} ry={4} fill="#e9a868" stroke="none" />
  </g>
);
export const Saucer: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <ellipse cx={x} cy={y} rx={74 * s} ry={14 * s} fill="#fffaf0" stroke={OUT} strokeWidth={5 * s} />
);
export const Mic: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: 'calm' | 'sly' | 'sleep'; seed?: number}> = ({t, x, y, s = 1, a = 0, mood = 'calm', seed = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <path d="M-19 -6L-13 132H13L19 -6Z" fill="url(#lPurple)" />
    <rect x={-15} y={52} width={30} height={22} rx={6} fill="url(#lGold)" strokeWidth={3} />
    <circle cy={-36} r={42} fill="url(#gSilver)" />
    <path d="M-36 -58Q0 -44 36 -58M-41 -38Q0 -24 41 -38M-36 -16Q0 -4 36 -16M-18 -74Q-10 -36 -18 2M18 -74Q10 -36 18 2" fill="none" stroke="#7c8ba0" strokeWidth={2.4} />
    <rect x={-32} y={-6} width={64} height={18} rx={8} fill="url(#lGold)" />
    {[-14, 14].map((d) =>
      mood === 'sleep' ? (
        <path key={d} d={`M${d - 9} -36q9 8 18 0`} fill="none" strokeWidth={5} strokeLinecap="round" />
      ) : (
        <g key={d}>
          <ellipse cx={d} cy={-38} rx={11} ry={13} fill="#fff" strokeWidth={3} />
          <circle cx={d + sn(t, 2.4, seed) * 5} cy={-37} r={5.6} fill={DARK} stroke="none" />
          {mood === 'sly' && <path d={`M${d - 13} -46H${d + 13}`} strokeWidth={6} strokeLinecap="round" />}
        </g>
      ),
    )}
  </g>
);
/** open: 0 shut, 1 wide open; m1, m2: how far the two microphones have come up */
export const Bag: React.FC<{t: number; x: number; y: number; s?: number; open?: number; m1?: number; m2?: number; sleep?: boolean}> = ({t, x, y, s = 1, open = 0, m1 = 0, m2 = 0, sleep}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={2} rx={150} ry={16} fill="#5a3a5e" opacity=".22" stroke="none" />
    <path d={`M-70 -168Q-70 ${-300 - open * 10} 0 ${-300 - open * 10}Q70 ${-300 - open * 10} 70 -168`} fill="none" strokeWidth={24} />
    <path d={`M-70 -168Q-70 ${-300 - open * 10} 0 ${-300 - open * 10}Q70 ${-300 - open * 10} 70 -168`} fill="none" stroke="#f7c25a" strokeWidth={12} />
    <path d="M-104 -172Q0 -204 104 -172L96 -140H-96Z" fill="#8f5410" />
    {m2 > 0 && <Mic t={t} x={44} y={mix(-60, -218, m2)} s={0.92} a={12} mood="sly" seed={0.5} />}
    {m1 > 0 && <Mic t={t} x={-28} y={mix(-60, -236, m1)} s={1.1} a={-6} mood={sleep ? 'sleep' : 'calm'} />}
    <path d="M-104 -166Q0 -144 104 -166L136 -14Q0 14 -136 -14Z" fill="url(#gMari)" />
    <path d="M-116 -110Q0 -84 116 -110" stroke="#fff3c4" strokeWidth={5} strokeDasharray="10 9" fill="none" />
    <g transform={`translate(0 -156) rotate(${-open * 64}) scale(1 ${1 - open * 0.35})`}>
      <path d="M-112 -14Q0 -50 112 -14Q108 48 0 66Q-108 48 -112 -14Z" fill="url(#gMari)" opacity={1 - cl((open - 0.55) * 4)} />
    </g>
    <g transform={`translate(0 ${-94 - open * 50})`}>
      <circle cx={-10} r={15} fill="url(#lGold)" strokeWidth={4} />
      <circle cx={12} r={15} fill="url(#lGold)" strokeWidth={4} />
    </g>
  </g>
);
export const Dog: React.FC<{t: number; x: number; y: number; s?: number; look?: number; nod?: number; fat?: number; mood?: 'calm' | 'wow' | 'nap' | 'howl' | 'full'; wag?: number; flip?: boolean}> = ({t, x, y, s = 1, look = 0, nod = 0, fat = 0, mood = 'calm', wag = 1, flip}) => {
  const F = 1 + fat * 0.75,
    howl = mood === 'howl' ? 1 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={100 * F} ry={13} fill="#5a3a5e" opacity=".22" stroke="none" />
      <g transform={`translate(${60 * F} -34) rotate(${sn(t, 0.42) * 17 * wag})`}>
        <path d="M0 0Q58 -4 62 -62" fill="none" strokeWidth={26} />
        <path d="M0 0Q58 -4 62 -62" fill="none" stroke="#e8a656" strokeWidth={16} />
        <path d="M61 -48L62 -62" fill="none" stroke="#fff6e4" strokeWidth={16} />
      </g>
      <path d={`M${-58 * F} -4Q${-98 * F} -70 -46 -152Q0 -178 46 -152Q${98 * F} -70 ${58 * F} -4Q0 10 ${-58 * F} -4Z`} fill="url(#gFur)" />
      <path d={`M-30 -146Q${-44 * F} -60 ${-24 * F} -16Q0 -6 ${24 * F} -16Q${44 * F} -60 30 -146Z`} fill="#fff6e4" stroke="none" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <ellipse cx={d * 66 * F} cy={-10} rx={30} ry={14} fill="#fff6e4" />
          <path d={`M${d * 14 - 13} -78V-8Q${d * 14} 2 ${d * 14 + 13} -8V-78`} fill="#fff6e4" strokeWidth={4} />
        </g>
      ))}
      <path d="M-46 -156Q0 -134 46 -156L42 -138Q0 -118 -42 -138Z" fill="url(#lPurple)" strokeWidth={4} />
      <circle cy={-124} r={10} fill="url(#lGold)" strokeWidth={3} />
      <g transform={`translate(${look * 8} ${-196 + nod * 16 - howl * 6}) rotate(${look * 7 - howl * 26 + sn(t, 3.1) * 1.4})`}>
        <path d="M-48 -34Q-54 -66 0 -68Q54 -66 48 -34Q62 26 30 42Q0 54 -30 42Q-62 26 -48 -34Z" fill="url(#gFur)" />
        <path d={`M${look * 8 - 9} -66Q${look * 8} -30 ${look * 8 - 12} 0H${look * 8 + 12}Q${look * 8} -30 ${look * 8 + 9} -66Z`} fill="#fff6e4" stroke="none" />
        {[-1, 1].map((d) => (
          <path key={d} d={`M${d * 40} -52Q${d * (84 + 6 * nod)} -50 ${d * (72 + sn(t, 1.9, d * 0.2) * 3)} 26Q${d * 58} 40 ${d * 46} 14Z`} fill="#a8602a" />
        ))}
        <ellipse cx={look * 14} cy={22} rx={32} ry={23} fill="#fff6e4" strokeWidth={4} />
        <ellipse cx={look * 18} cy={8} rx={11} ry={8} fill={DARK} strokeWidth={2} />
        {howl ? (
          <ellipse cx={look * 16} cy={32} rx={9} ry={12} fill="#8f2440" strokeWidth={4} />
        ) : (
          <path d={`M${look * 16 - 13} 26q7 9 13 0q6 9 13 0`} fill="none" strokeWidth={4} />
        )}
        {mood === 'full' && <path d={`M${look * 16 - 7} 32q8 26 16 0Z`} fill="#ff7d8f" strokeWidth={3} />}
        {[-21, 21].map((d) =>
          mood === 'nap' || mood === 'full' || howl ? (
            <path key={d} d={`M${d + look * 10 - 8} -14q8 ${howl ? -9 : 8} 16 0`} fill="none" strokeWidth={4.6} />
          ) : (
            <g key={d}>
              <ellipse cx={d + look * 10} cy={-14} rx={mood === 'wow' ? 12 : 9.5} ry={mood === 'wow' ? 15 : 11.5} fill="#fff" strokeWidth={3} />
              <circle cx={d + look * 14} cy={-12} r={6.4} fill={DARK} stroke="none" />
              <circle cx={d + look * 14 + 2} cy={-15} r={2} fill="#fff" stroke="none" />
            </g>
          ),
        )}
        {mood === 'wow' && [-21, 21].map((d) => <path key={d} d={`M${d + look * 10 - 9} -38q9 -7 18 0`} fill="none" strokeWidth={5} />)}
      </g>
    </g>
  );
};
export type NaniProps = {t: number; x: number; y: number; gh: number; pose?: 'sit' | 'sing'; mood?: Feel; talk?: boolean; lx?: number; ly?: number; cup?: number; bag?: any; dog?: any; a?: number; table?: boolean; sip?: number; brow?: number; shut?: number; sq?: number};
/** Nani and everything that is always around her. x, y = the foot of her chair. cup: 0 in her hand, 1 on the little table */
export const Nani: React.FC<NaniProps> = ({t, x, y, gh, pose = 'sit', mood = 'calm', talk, lx = -0.4, ly = 0, cup = 0, bag, dog, a = 0, table = true, sip = 0, shut = 0, sq = 0}) => {
  const k = (gh / TALL) * 0.88,
    at = (p: number, q: number): P => [x + (p - 500) * k, y + (q - 1216) * k],
    c0 = at(52, 300 - sip * 60),
    c1 = at(-176, 690),
    [cx, cy] = [mix(c0[0], c1[0], cup), mix(c0[1], c1[1], cup) - Math.sin(cup * Math.PI) * 60 * k];
  return (
    <g>
      <Shade x={x} y={y} w={330 * k} />
      <g transform={`translate(${x} ${y}) scale(${k}) translate(-500 -1216)`}>
        <Chair />
        {table && (
          <g stroke={OUT} strokeWidth={6} strokeLinejoin="round">
            <path d="M-196 760L-206 1130Q-250 1190 -286 1216H-250Q-206 1190 -186 1160Q-160 1190 -122 1216H-86Q-122 1190 -164 1130L-172 760Z" fill="url(#lGold)" />
            <ellipse cx={-184} cy={746} rx={150} ry={26} fill="url(#lCream)" />
            <path d="M-334 746Q-334 776 -184 780Q-34 776 -34 746" fill="none" />
            <path d="M-318 756Q-184 800 -50 756L-66 840Q-92 812 -120 846Q-150 812 -184 850Q-216 812 -246 846Q-276 812 -302 840Z" fill="url(#lPurple)" />
          </g>
        )}
      </g>
      {table && cup > 0.5 && <Saucer x={at(-176, 736)[0]} y={at(0, 736)[1]} s={k * 1.1} />}
      {bag && <Bag t={t} x={at(-470, 0)[0]} y={at(0, 1226)[1]} s={k * 1.15} {...bag} />}
      <Actor t={t} id={pose === 'sing' ? 'nanising' : 'nanisit'} x={x} y={y} gh={gh} mood={mood} talk={talk} lx={lx} ly={ly} a={a} shut={shut} sq={sq} seed={0.7} />
      {(cup > 0 || pose === 'sit') && <Cup t={t} x={cx} y={cy} s={k * 1.1} a={-sip * 14} />}
      {dog && <Dog t={t} x={at(980, 0)[0]} y={at(0, 1226)[1]} s={k * 1.75} {...dog} />}
    </g>
  );
};

/* ---- the goat, who is never as bad as they say ---- */
export const Goat: React.FC<{t: number; x: number; y: number; s?: number; bow?: number; open?: number; flip?: boolean; arm?: number}> = ({t, x, y, s = 1, bow = 0, open = 0, flip, arm = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={150} ry={17} fill="#5a3a5e" opacity=".22" stroke="none" />
    {[-46, 40].map((d) => (
      <g key={d}>
        <path d={`M${d - 26} -150L${d - 18} -34H${d + 18}L${d + 28} -150Z`} fill="#fbf3e4" />
        <path d={`M${d - 22} -40H${d + 22}L${d + 28} 0H${d - 30}Z`} fill="#6b4a34" />
      </g>
    ))}
    <path d={`M96 -190q44 -30 ${40 + sn(t, 0.7) * 10} -64q-46 6 -60 40Z`} fill="#fbf3e4" />
    <path d="M-104 -130Q-132 -230 -84 -330Q0 -390 84 -330Q132 -230 104 -130Q88 -104 66 -118Q44 -96 22 -114Q0 -94 -24 -114Q-46 -96 -68 -118Q-90 -104 -104 -130Z" fill="url(#gGoat)" />
    <g transform={`translate(0 -250) rotate(${bow * -46})`}>
      <path d={`M-70 -76Q${-150 - arm * 34} ${-60 - arm * 60} ${-172 - arm * 40} ${-70 - arm * 112}`} fill="none" strokeWidth={46} />
      <path d={`M-70 -76Q${-150 - arm * 34} ${-60 - arm * 60} ${-172 - arm * 40} ${-70 - arm * 112}`} fill="none" stroke="#fbf3e4" strokeWidth={34} />
      <circle cx={-174 - arm * 40} cy={-74 - arm * 114} r={26} fill="#6b4a34" />
      <path d="M-86 -92Q0 -150 86 -92Q112 -20 96 40Q0 80 -96 40Q-112 -20 -86 -92Z" fill="url(#gGoat)" />
      <path d="M-92 -84Q-20 -30 98 26L92 66Q-40 30 -104 -40Z" fill="url(#lPurple)" />
      <path d="M-96 -52Q-20 6 94 52" fill="none" stroke="#f7c75a" strokeWidth={11} />
      <path d="M80 -70Q120 -10 34 6" fill="none" strokeWidth={42} />
      <path d="M80 -70Q120 -10 34 6" fill="none" stroke="#fbf3e4" strokeWidth={30} />
      <circle cx={28} cy={6} r={22} fill="#6b4a34" />
      {[...Array(9)].map((_, i) => {
        const g = Math.PI * (0.1 + (0.8 * i) / 8);
        return <circle key={i} cx={Math.cos(g) * 66} cy={-104 + Math.sin(g) * 44} r={12} fill="#fffdf4" strokeWidth={3} />;
      })}
      <g transform={`translate(-6 -196) rotate(${sn(t, 2.4) * 2 + open * -7})`}>
        <path d="M-20 -72Q-52 -160 -4 -196Q-14 -140 8 -76Z" fill="url(#lWood)" />
        <path d="M22 -74Q18 -160 74 -186Q46 -140 50 -72Z" fill="url(#lWood)" />
        <path d="M-32 -108l26 -8M-34 -132l26 -10M26 -112l24 -4M30 -138l26 -8" fill="none" strokeWidth={4} opacity=".55" />
        <path d={`M-54 -46Q-130 -66 -148 ${-20 + sn(t, 1.3) * 5}Q-108 6 -52 -14Z`} fill="#fbf3e4" />
        <path d={`M62 -46Q138 -66 156 ${-20 + sn(t, 1.3, 0.3) * 5}Q116 6 60 -14Z`} fill="#fbf3e4" />
        <path d="M-126 -32Q-100 -28 -70 -24M134 -32Q108 -28 78 -24" stroke="#f2a8a8" strokeWidth={9} fill="none" />
        {open > 0.03 && <path d={`M-32 62Q4 ${70 + open * 14} 40 62L34 ${84 + open * 46}Q4 ${104 + open * 52} -26 ${84 + open * 46}Z`} fill="#fbf3e4" />}
        {open > 0.03 && <path d={`M-24 60H32L26 ${74 + open * 40}Q4 ${92 + open * 40} -18 ${74 + open * 40}Z`} fill="#8f2440" strokeWidth={4} />}
        <path d={`M-14 ${92 + open * 54}Q-8 ${150 + open * 54} 6 ${168 + open * 54}Q22 ${140 + open * 54} 24 ${92 + open * 54}Z`} fill="#fff" />
        <path d="M-58 -52Q-54 -96 4 -98Q62 -96 66 -52Q60 10 48 52Q40 84 4 86Q-32 84 -40 52Q-52 10 -58 -52Z" fill="url(#gGoat)" />
        <path d="M-16 -98Q4 -58 30 -98Q20 -112 4 -110Q-10 -112 -16 -98Z" fill="#fff" strokeWidth={4} />
        <path d="M-18 50Q4 40 26 50Q24 66 4 70Q-16 66 -18 50Z" fill="#f2a8a8" strokeWidth={4} />
        <path d="M-8 56v3M16 56v3" strokeWidth={6} />
        {open <= 0.03 && <path d="M-14 76Q4 86 22 76" fill="none" strokeWidth={4.5} />}
        {[-28, 36].map((d, i) => (
          <g key={d}>
            <ellipse cx={d} cy={-26} rx={18} ry={17} fill="#ffe9a0" strokeWidth={4} />
            <rect x={d - 10} y={-29} width={20} height={9} rx={4} fill={DARK} stroke="none" />
            <path d={`M${d - 21} -34Q${d} ${-50 + open * 22} ${d + 21} -34L${d + 20} -${40 - open * 16}Q${d} -58 ${d - 20} -40Z`} fill="#e9d9bd" strokeWidth={4} />
            <path d={`M${d + (i ? 19 : -19)} -36l${i ? 11 : -11} -9M${d + (i ? 12 : -12)} -42l${i ? 6 : -6} -12`} strokeWidth={4} />
          </g>
        ))}
      </g>
    </g>
  </g>
);

/* ---- party things ---- */
export const Garland: React.FC<{t: number; x0: number; y0: number; x1: number; y1: number; sag?: number; s?: number; seed?: number; tail?: number}> = ({t, x0, y0, x1, y1, sag = 90, s = 1.6, seed = 0, tail = 0}) => {
  const d = Math.hypot(x1 - x0, y1 - y0) + sag * 0.8,
    n = Math.max(3, Math.round(d / (17 * s))),
    w = sn(t, 4.1, seed) * 7;
  const at = (q: number): P => [mix(x0, x1, q) + w * Math.sin(q * Math.PI), mix(y0, y1, q) + sag * 4 * q * (1 - q)];
  return (
    <g>
      {[...Array(n + 1)].map((_, i) => {
        const [x, y] = at(i / n);
        return i % 3 === 1 ? <use key={'l' + i} href="#leaf" transform={`translate(${x} ${y}) rotate(${40 + (i % 2) * 90}) scale(${s})`} /> : null;
      })}
      {[...Array(n + 1)].map((_, i) => {
        const [x, y] = at(i / n);
        return <use key={i} href="#mg" transform={`translate(${x} ${y}) rotate(${i * 37}) scale(${s * (0.92 + 0.2 * rnd(i + seed))})`} />;
      })}
      {tail > 0 &&
        [0, 1].map((e) =>
          [...Array(Math.round(tail / (15 * s)))].map((_, i) => {
            const [x, y] = at(e);
            return <use key={e + '_' + i} href="#mg" transform={`translate(${x + sn(t, 3.3, seed + e * 0.4) * i * 0.7} ${y + i * 15 * s}) rotate(${i * 50}) scale(${s * (1.05 - i * 0.03)})`} />;
          }),
        )}
    </g>
  );
};
const BC = ['gPurple', 'gMari', 'gRose', 'gSky'];
export const Balloon: React.FC<{t: number; x: number; y: number; s?: number; c?: number; seed?: number; len?: number; children?: any}> = ({t, x, y, s = 1, c = 0, seed = 0, len = 260, children}) => {
  const w = sn(t, 3.6, seed) * 12,
    v = sn(t, 2.9, seed + 0.3) * 6;
  return (
    <g>
      <path d={`M${x} ${y + len * s}Q${x - w} ${y + len * s * 0.55} ${x + w} ${y + v + 62 * s}`} stroke="#b98a4a" strokeWidth={3 * s} fill="none" />
      <g transform={`translate(${x + w} ${y + v}) rotate(${w * 0.5}) scale(${s})`} stroke={OUT} strokeWidth={4} strokeLinejoin="round">
        <path d="M-9 72L0 56L9 72Z" fill={`url(#${BC[c % 4]})`} />
        <path d="M0 60Q-52 26 -50 -14A50 54 0 0 1 50 -14Q52 26 0 60Z" fill={`url(#${BC[c % 4]})`} />
        <path d="M-32 -22Q-28 -46 -10 -52" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity=".8" />
        {children}
      </g>
    </g>
  );
};
export const Gift: React.FC<{x: number; y: number; w: number; h: number; c?: number}> = ({x, y, w, h, c = 0}) => (
  <g transform={`translate(${x} ${y})`} stroke={OUT} strokeWidth={4} strokeLinejoin="round">
    <rect x={-w / 2} y={-h} width={w} height={h} rx={5} fill={['url(#lPurple)', '#8fd0f2', 'url(#lVelvet)', '#fff1cf'][c % 4]} />
    <path d={`M${w * 0.3} ${-h}V0H${w / 2}V${-h}Z`} fill="#3a1a5e" opacity=".12" stroke="none" />
    <rect x={-w * 0.09} y={-h} width={w * 0.18} height={h} fill="url(#gMari)" strokeWidth={3} />
    <rect x={-w * 0.54} y={-h} width={w * 1.08} height={h * 0.2} rx={4} fill={['#8a50d0', '#b4e2fa', '#f58a9c', '#ffffff'][c % 4]} />
    <path d={`M0 ${-h}Q${-w * 0.34} ${-h - w * 0.4} ${-w * 0.36} ${-h - w * 0.1}Q${-w * 0.2} ${-h + 4} 0 ${-h}Q${w * 0.34} ${-h - w * 0.4} ${w * 0.36} ${-h - w * 0.1}Q${w * 0.2} ${-h + 4} 0 ${-h}Z`} fill="url(#gMari)" />
  </g>
);
export const Frame: React.FC<{x: number; y: number; w: number; h: number; id: string; bg?: string; children?: any}> = ({x, y, w, h, id, bg = '#d9ecf7', children}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={10} fill="#8a5a3a" opacity=".25" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="url(#lGold)" stroke={OUT} strokeWidth={5} />
    <clipPath id={id}>
      <rect x={-w / 2 + 20} y={-h / 2 + 20} width={w - 40} height={h - 40} rx={4} />
    </clipPath>
    <rect x={-w / 2 + 20} y={-h / 2 + 20} width={w - 40} height={h - 40} rx={4} fill={bg} stroke={OUT} strokeWidth={3} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <path d={`M${-w / 2 + 34} ${-h / 2 + 90}L${-w / 2 + 90} ${-h / 2 + 34}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity=".55" />
  </g>
);
/** a sweets table with the birthday cake */
export const CakeTable: React.FC<{t: number; x: number; y: number; s?: number; years?: number}> = ({t, x, y, s = 1, years = 70}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={4} rx={250} ry={24} fill="#5a3a5e" opacity=".2" stroke="none" />
    <path d="M-230 -220Q0 -196 230 -220L250 -6Q200 14 160 -6Q110 16 60 -4Q0 18 -60 -4Q-110 16 -160 -6Q-200 14 -250 -6Z" fill="url(#lPurple)" />
    <path d="M-150 -204L-164 -2M-60 -200L-64 0M60 -200L64 0M150 -204L164 -2" stroke="#3a1a70" strokeWidth={4} opacity=".45" fill="none" />
    <ellipse cy={-222} rx={236} ry={34} fill="url(#lCream)" />
    {[[104, -236, 96], [74, -314, 78], [46, -384, 66]].map(([w, b, h], i) => (
      <g key={i}>
        <path d={`M${-w} ${b - h + 10}V${b}Q0 ${b + 22} ${w} ${b}V${b - h + 10}Z`} fill="url(#lCream)" />
        <path d={`M${-w} ${b - h + 12}q${w * 0.17} 34 ${w * 0.33} 6q${w * 0.17} 34 ${w * 0.34} 4q${w * 0.17} 34 ${w * 0.33} 0q${w * 0.17} 34 ${w * 0.33} -4q${w * 0.17} 30 ${w * 0.33} 0q${w * 0.17} 26 ${w * 0.34} -6Q0 ${b - h - 16} ${-w} ${b - h + 12}Z`} fill="#b98af0" strokeWidth={4} />
        <use href="#mg" transform={`translate(${-w * 0.6} ${b - 6}) scale(1.4)`} />
        <use href="#mg" transform={`translate(${w * 0.1} ${b + 4}) scale(1.4)`} />
        <use href="#mg" transform={`translate(${w * 0.75} ${b - 8}) scale(1.4)`} />
      </g>
    ))}
    {[-26, 0, 26].map((d, i) => (
      <g key={d}>
        <rect x={d - 4} y={-486} width={8} height={36} fill={['#ee6b88', '#7cc7f0', '#ffc033'][i]} strokeWidth={3} />
        <path d={`M${d} -514q${10 + sn(t, 0.5, i * 0.3) * 4} 16 0 26q-10 -10 0 -26`} fill="#ffd84a" stroke="#e8860f" strokeWidth={3} />
      </g>
    ))}
    <g transform="translate(-172 -232)">
      <ellipse rx={56} ry={12} fill="#fff" />
      {[[-30, -14], [0, -14], [30, -14], [-15, -38], [15, -38], [0, -62]].map(([a, b], i) => (
        <circle key={i} cx={a} cy={b} r={16} fill="url(#gMari)" strokeWidth={3.4} />
      ))}
    </g>
    <g transform="translate(172 -232)">
      <ellipse rx={58} ry={12} fill="#fff" />
      {[[-24, -8, -8], [20, -8, 6], [-2, -34, 0]].map(([a, b, r], i) => (
        <Samosa key={i} x={a} y={b} s={0.62} a={r} />
      ))}
    </g>
    <g stroke="none">
      <Txt x={0} y={-262} s={46} c={PURPLE}>
        {years}
      </Txt>
    </g>
  </g>
);
export const Samosa: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 -58Q14 -56 48 4Q54 18 38 20Q0 28 -38 20Q-54 18 -48 4Q-14 -56 0 -58Z" fill="url(#gFur)" />
    <path d="M0 -52Q-6 -20 -34 12" fill="none" stroke="#a8602a" strokeWidth={4} />
    <path d="M-40 10q8 8 14 2q8 9 14 2q8 8 14 1q8 7 14 0q8 6 14 -3" fill="none" stroke="#a8602a" strokeWidth={4} />
  </g>
);
export const Say: React.FC<{t: number; a: number; b: number; x: number; y: number; to: P; s?: number; c?: string; children: string}> = ({t, a, b, x, y, to, s = 54, c = PURPLE, children}) => {
  const p = show(t, a, b);
  if (p <= 0) return null;
  const w = children.length * s * 0.58 + s * 1.5,
    h = s * 2,
    g = Math.atan2(to[1] - y, to[0] - x),
    nx = Math.cos(g + Math.PI / 2) * s * 0.42,
    ny = Math.sin(g + Math.PI / 2) * s * 0.42,
    d = Math.hypot(to[0] - x, to[1] - y),
    tail = `M${nx} ${ny}L${Math.cos(g) * d} ${Math.sin(g) * d}L${-nx} ${-ny}Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${sn(t, 3.7) * 0.7})`} strokeLinejoin="round">
      <path d={tail} fill={OUT} stroke={OUT} strokeWidth={14} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.46} fill="#fffdf6" stroke={OUT} strokeWidth={7} />
      <path d={tail} fill="#fffdf6" />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
/** a small torn scrap of gold paper: a piece of the whisper */
export const Scrap: React.FC<{x: number; y: number; a?: number; s?: number; o?: number; children?: string}> = ({x, y, a = 0, s = 1, o = 1, children}) => {
  const w = children && children.length > 1 ? children.length * 34 + 44 : 58;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
      <path d={`M${-w / 2} -30l${w * 0.2} 5l${w * 0.24} -6l${w * 0.26} 5l${w * 0.3} -4l-4 20l5 18l-4 22l${-w * 0.26} -5l${-w * 0.24} 6l${-w * 0.26} -6l${-w * 0.23} 5l4 -22l-5 -18Z`} fill="#fff0b0" stroke="#b0660c" strokeWidth={4.5} strokeLinejoin="round" />
      {children && (
        <text textAnchor="middle" y={17} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#7a3a06">
          {children}
        </text>
      )}
    </g>
  );
};
export const Note: React.FC<{x: number; y: number; s?: number; a?: number; c?: string; k?: number; o?: number}> = ({x, y, s = 1, a = 0, c = '#7d45c4', k = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
    {[0, 1].map((q) => (
      <g key={q} stroke={q ? c : '#fff'} fill={q ? c : '#fff'} strokeWidth={q ? 0 : 12} strokeLinejoin="round">
        {k % 2 ? (
          <path d="M-24 18a15 11 -18 1 0 8 14V-34L26 -44V8a15 11 -18 1 0 8 14V-68L-24 -52Z" />
        ) : (
          <path d="M-6 20a16 12 -18 1 0 9 14V-36Q28 -30 26 2Q42 -34 3 -66H-6Z" />
        )}
      </g>
    ))}
  </g>
);
export const Ladder: React.FC<{x: number; y: number; h: number; w?: number}> = ({x, y, h, w = 120}) => (
  <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <path d={`M${x - w * 0.18} ${y - h}L${x + w * 0.72} ${y}h16L${x - w * 0.04} ${y - h}Z`} fill="#a8703a" />
    <path d={`M${x - w * 0.22} ${y - h}L${x - w * 0.6} ${y}h18L${x - w * 0.06} ${y - h}ZM${x + w * 0.2} ${y - h}L${x + w * 0.42} ${y}h18L${x + w * 0.34} ${y - h}Z`} fill="url(#lWood)" />
    {[0.14, 0.32, 0.5, 0.68, 0.86].map((q) => (
      <rect key={q} x={x - w * (0.2 + q * 0.38)} y={y - h * (1 - q)} width={w * (0.48 + q * 0.58)} height={13} rx={4} fill="url(#lWood)" strokeWidth={4} />
    ))}
    <rect x={x - w * 0.34} y={y - h - 8} width={w * 0.78} height={18} rx={5} fill="url(#lWood)" />
  </g>
);
export const Mouse: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean}> = ({t, x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M34 -14Q80 -10 ${92 + sn(t, 0.8) * 8} -46`} fill="none" strokeWidth={9} />
    <path d={`M34 -14Q80 -10 ${92 + sn(t, 0.8) * 8} -46`} fill="none" stroke="#f2a8a8" strokeWidth={4} />
    <path d="M-34 0Q-44 -52 0 -62Q46 -54 42 0Z" fill="#cbbfe0" />
    <path d="M-14 0Q-20 -32 2 -36Q22 -30 18 0Z" fill="#f4eefb" stroke="none" />
    <g transform={`translate(-6 -72) rotate(${sn(t, 1.6) * 4})`}>
      <circle cx={-30} cy={-26} r={24} fill="#cbbfe0" />
      <circle cx={-30} cy={-26} r={13} fill="#f2a8a8" stroke="none" />
      <circle cx={30} cy={-26} r={24} fill="#cbbfe0" />
      <circle cx={30} cy={-26} r={13} fill="#f2a8a8" stroke="none" />
      <path d="M-34 -8Q-30 -36 0 -36Q30 -36 34 -8Q22 26 0 28Q-22 26 -34 -8Z" fill="#cbbfe0" />
      {[-13, 13].map((d) => (
        <g key={d}>
          <ellipse cx={d} cy={-8} rx={7} ry={9} fill="#fff" strokeWidth={2.4} />
          <circle cx={d - 1} cy={-7} r={4.2} fill={DARK} stroke="none" />
          <ellipse cx={d * 1.7} cy={8} rx={6} ry={4} fill="#ff8fa3" stroke="none" />
        </g>
      ))}
      <circle cy={9} r={5} fill="#ee6b88" strokeWidth={2.4} />
      <path d="M-7 17q7 6 14 0M-20 10l-24 -4M-20 14l-22 5M20 10l24 -4M20 14l22 5" fill="none" strokeWidth={2.4} />
    </g>
    <path d="M-22 -34Q-12 -26 -8 -40M24 -34Q14 -26 10 -40" fill="none" strokeWidth={7} />
  </g>
);
export const Pigeon: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; talk?: number; wow?: boolean}> = ({t, x, y, s = 1, flip, talk = 0, wow}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-10 -18V0M14 -18V0M-20 0H2M4 0H26" stroke="#ee6b5a" strokeWidth={6} />
    <path d="M-88 -40Q-40 -92 16 -92Q58 -86 52 -48Q36 -10 -14 -14Q-44 -16 -88 -40Z" fill="#a9b7d6" />
    <path d="M-88 -40Q-40 -78 4 -66Q0 -30 -40 -30Z" fill="#8496bd" />
    <path d="M-60 -48L-18 -42M-46 -58L-10 -50" stroke="#5a6a92" strokeWidth={5} />
    <path d="M18 -60Q18 -120 46 -124Q74 -120 66 -86Q58 -56 44 -46Z" fill="#7fc0b0" />
    <circle cx={48} cy={-116} r={24} fill="#a9b7d6" />
    <path d={`M70 -120L${96} ${-116 - talk * 7}L70 -112ZM70 -112L${92} ${-108 + talk * 8}L70 -106Z`} fill="#f7c25a" strokeWidth={3} />
    <circle cx={56} cy={-122} r={wow ? 9.5 : 7.5} fill="#fff" strokeWidth={3} />
    <circle cx={58} cy={-122} r={3.6} fill={DARK} stroke="none" />
    {wow && <path d="M46 -140q8 -7 16 0" fill="none" />}
  </g>
);
/** the blue lamp. broken: 0 whole, 1 in pieces */
export const BlueLamp: React.FC<{t: number; x: number; y: number; s?: number; broken?: number; a?: number; tape?: boolean}> = ({x, y, s = 1, broken = 0, a = 0, tape}) => {
  const B = broken;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
      {B < 0.01 ? (
        <g>
          <path d="M-52 0Q-60 -16 -46 -22H-14Q-10 -60 -26 -88Q-64 -92 -62 -138Q-56 -190 -20 -206H20Q56 -190 62 -138Q64 -92 26 -88Q10 -60 14 -22H46Q60 -16 52 0Z" fill="url(#lBlue)" />
          <path d="M-44 -150Q-42 -176 -26 -188" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity=".7" />
          <path d="M-58 -120Q0 -96 58 -120" stroke="#fff0b4" strokeWidth={6} fill="none" />
          <path d="M0 -176l10 -16 10 16 -10 16z" fill="#fff0b4" strokeWidth={3} transform="translate(-10 14)" />
        </g>
      ) : (
      <g>
      <g transform={`translate(${B * -60} ${B * 6}) rotate(${B * -24})`}>
        <path d="M-52 0Q-60 -16 -46 -22H4L-6 -52L10 -74L-4 -92Q-64 -84 -62 -138Q-56 -190 -20 -206H0L-8 -160L8 -130L-4 -92L10 -74L-6 -52L4 -22V0Z" fill="url(#lBlue)" />
        <path d="M-44 -150Q-42 -176 -26 -188" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity=".7" />
      </g>
      <g transform={`translate(${B * 74} ${B * 4}) rotate(${B * 34})`}>
        <path d="M52 0Q60 -16 46 -22H4L-6 -52L10 -74L-4 -92Q64 -84 62 -138Q56 -190 20 -206H0L-8 -160L8 -130L-4 -92L10 -74L-6 -52L4 -22V0Z" fill="url(#lBlue)" />
        <path d="M20 -140l8 -14 8 14 -8 14z" fill="#fff0b4" strokeWidth={3} />
      </g>
      </g>
      )}
      <g transform={`translate(${B * 150} ${B * 184}) rotate(${B * 74})`}>
        <rect x={-9} y={-236} width={18} height={34} fill="url(#lGold)" />
        <path d="M-52 -326H52L92 -224Q0 -204 -92 -224Z" fill="url(#lCream)" />
        <path d="M-86 -238Q0 -216 86 -238" stroke="#7d45c4" strokeWidth={9} fill="none" />
      </g>
      {tape && [-150, -110, -60].map((q, i) => <rect key={q} x={-26} y={q} width={52} height={16} rx={3} fill="#fff8d8" strokeWidth={3} transform={`rotate(${i % 2 ? 24 : -20} 0 ${q})`} />)}
    </g>
  );
};
/** the hand-held vacuum cleaner; its mouth is at 0,0 and points left */
export const Vacuum: React.FC<{t: number; x: number; y: number; s?: number; a?: number; on?: number; mood?: 'keen' | 'gulp'}> = ({t, x, y, s = 1, a = 0, on = 1, mood = 'keen'}) => (
  <g transform={`translate(${x + on * Math.sin(t * 71) * 2} ${y + on * Math.cos(t * 83) * 2}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M396 60Q440 120 400 160Q360 190 400 214" fill="none" strokeWidth={12} />
    <path d="M384 210h34v26h-34zM392 236v16M410 236v16" fill="url(#lGold)" />
    <path d="M0 -78Q26 0 0 78L96 40V-40Z" fill="#8fa0b8" />
    <ellipse rx={18} ry={78} fill="#4a5a78" />
    <path d="M90 -44H150V44H90Z" fill="url(#lGold)" />
    <path d="M146 -72Q300 -132 400 -78Q444 -40 440 20Q430 90 340 96Q220 108 146 72Z" fill="url(#lPurple)" />
    <path d="M176 -62Q290 -106 376 -72" stroke="#d3b0f7" strokeWidth={12} fill="none" />
    <path d="M250 -106Q300 -196 380 -170Q424 -150 398 -84" fill="none" strokeWidth={34} />
    <path d="M250 -106Q300 -196 380 -170Q424 -150 398 -84" fill="none" stroke="#ffc033" strokeWidth={21} />
    <circle cx={350} cy={14} r={42} fill="url(#gMari)" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path key={i} d="M350 14V-14" strokeWidth={5} transform={`rotate(${i * 60 + on * t * 700} 350 14)`} />
    ))}
    {[196, 250].map((d) => (
      <g key={d}>
        <ellipse cx={d} cy={-14} rx={20} ry={24} fill="#fff" strokeWidth={4} />
        <circle cx={d - (mood === 'gulp' ? 0 : 7)} cy={-12} r={mood === 'gulp' ? 6 : 10} fill={DARK} stroke="none" />
      </g>
    ))}
    <path d={mood === 'gulp' ? 'M206 40q16 -12 34 0' : 'M196 34Q224 58 256 34'} fill="none" strokeWidth={6} />
  </g>
);

/* ---- guests ---- */
const GSKIN = ['#d79a66', '#c18150', '#e0ab78', '#a96a3c', '#cf905c'],
  GCOL: [string, string][] = [['#6a35b0', '#f2c14a'], ['#2f9aa0', '#fff1cf'], ['#e25f78', '#ffe2b0'], ['#3f8fe0', '#ffffff'], ['#f29a2a', '#7d45c4'], ['#7fae48', '#fff1cf'], ['#b03a78', '#f2c14a'], ['#fff1d6', '#e8860f']];
export const Guest: React.FC<{t: number; x: number; y: number; s?: number; k: number; clap?: number; mood?: 'joy' | 'calm' | 'wow'; look?: number}> = ({t, x, y, s = 1, k, clap = 0, mood = 'joy', look = 0}) => {
  const [c, d] = GCOL[k % 8],
    skin = GSKIN[(k * 3) % 5],
    hair = k % 4 === 3 ? '#b9bcc4' : k % 5 === 2 ? '#5a3a2a' : DARK,
    h = k % 6,
    b = clap * Math.abs(sn(t, 0.36, rnd(k))),
    bob = clap * Math.abs(sn(t, 0.72, rnd(k))) * 10;
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${s})`} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
      {h === 1 && <path d="M-52 -196Q-64 -110 -44 -78H44Q64 -110 52 -196Z" fill={hair} />}
      {h === 4 && <circle cx={0} cy={-252} r={26} fill={hair} />}
      <path d="M-20 -140H20V-96H-20Z" fill={skin} />
      <path d="M-92 40Q-100 -86 -34 -106Q0 -82 34 -106Q100 -86 92 40Z" fill={c} />
      {h === 1 || h === 4 ? <path d="M-60 -98Q-10 -40 60 40H92Q90 -10 84 -40Q20 -60 -20 -104Z" fill={d} opacity=".9" /> : <path d="M-14 -98L0 -40L14 -98M0 -40V40" fill="none" stroke={d} strokeWidth={7} />}
      <circle cx={-44} cy={-184} r={10} fill={skin} />
      <circle cx={44} cy={-184} r={10} fill={skin} />
      <path d="M-44 -196Q-44 -240 0 -242Q44 -240 44 -196Q42 -136 0 -130Q-42 -136 -44 -196Z" fill={skin} />
      {h === 5 ? (
        <path d="M-50 -200Q-56 -262 0 -266Q56 -262 50 -200Q30 -222 0 -232Q-30 -222 -50 -200Z" fill={d} />
      ) : h === 1 || h === 4 ? (
        <path d="M-48 -186Q-54 -252 0 -254Q54 -252 48 -186Q38 -218 0 -238Q-38 -218 -48 -186Z" fill={hair} />
      ) : (
        <path d="M-47 -196Q-54 -248 -6 -256Q54 -254 47 -196Q40 -222 18 -226Q-20 -218 -36 -224Q-44 -214 -47 -196Z" fill={hair} />
      )}
      {[-17, 17].map((e) =>
        mood === 'joy' ? (
          <path key={e} d={`M${e - 8} -186q8 -11 16 0`} fill="none" strokeWidth={4.6} />
        ) : (
          <g key={e} stroke="none">
            <ellipse cx={e} cy={-188} rx={8} ry={mood === 'wow' ? 11 : 9.5} fill="#fff" />
            <circle cx={e + look * 3} cy={-187} r={4.8} fill={DARK} />
          </g>
        ),
      )}
      {(h === 0 || h === 3) && <path d="M0 -162Q-10 -168 -20 -159Q-8 -153 0 -157Q8 -153 20 -159Q10 -168 0 -162Z" fill={hair} strokeWidth={2} />}
      {mood === 'joy' ? <path d="M-14 -158Q0 -136 14 -158Z" fill="#8f2440" strokeWidth={3} /> : <path d="M-9 -152Q0 -146 9 -152" fill="none" strokeWidth={4} />}
      {clap > 0 && (
        <g>
          {[-1, 1].map((e) => (
            <g key={e} transform={`translate(${e * (10 + b * 26)} ${-40 - b * 8}) rotate(${e * (10 + b * 24)})`}>
              <path d={`M${e * 10} 24L${e * 60} 60`} stroke={OUT} strokeWidth={38} />
              <path d={`M${e * 10} 24L${e * 60} 60`} stroke={c} strokeWidth={29} />
              <path d={`M${e * -9} 22Q${e * -13} -26 ${e * 2} -28Q${e * 18} -24 ${e * 16} 20Z`} fill={skin} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};
/** two hundred guests seen from behind: 8 rows of 25 */
export const Audience: React.FC<{t: number; y0?: number; y1?: number; gone?: number; sway?: number}> = ({t, y0 = 850, y1 = 1130, sway = 1}) => (
  <g>
    {[...Array(8)].map((_, r) => {
      const q = r / 7,
        s = mix(0.42, 1.12, q * q * 0.6 + q * 0.4),
        w = 92 * s;
      return [...Array(25)].map((_, i) => {
        const k = (i * 5 + r * 3) % 8;
        return <use key={r + '_' + i} href={'#gb' + k} transform={`translate(${960 + (i - 12) * w + (r % 2) * w * 0.5 - w * 0.25} ${mix(y0, y1, q * q * 0.5 + q * 0.5)}) rotate(${sn(t, 3.2, rnd(i + r * 30)) * 2.4 * sway}) scale(${s})`} />;
      });
    })}
  </g>
);

/* ---- a painted place that everything stands in: positions are the ones on work/check/place_<id>.jpg ---- */
export const clampV = (v: View): View => {
  const z = Math.max(1.03, v.z);
  return {...v, z, cx: cl(v.cx, -84 + 960 / z, 2004 - 960 / z), cy: cl(v.cy, -42 + 540 / z, 1122 - 540 / z)};
};
const tf = (v: View, d = 1) => `translate(960 540) rotate(${(v.r || 0) * d}) scale(${1 + (v.z - 1) * d}) translate(${-(960 + (v.cx - 960) * d)} ${-(540 + (v.cy - 540) * d)})`;
export const Stage: React.FC<{id: string; v: View; children?: any; front?: any; veil?: number}> = ({id, v: v0, children, front, veil = 0}) => {
  const v = clampV(v0);
  return (
    <g>
      <g transform={tf(v)}>
        <Pic id={id} x={-96} y={-54} w={2112} />
        {veil > 0 && <rect x={-96} y={-54} width={2112} height={1188} fill="#fffaf0" opacity={veil} />}
        {children}
      </g>
      {front && <g transform={tf(v, 1.35)}>{front}</g>}
    </g>
  );
};

/* ---- the oval hall, cut open. Everything about it is computed ---- */
export const G = {a: 14.5, b: 10.5, c: 10, S: 62, X: 960, Y: 800, F: 1008}; // metres; pixels per metre; the middle; ear height; floor
export const PATH = 2 * G.a; // spot, ceiling, spot: always 29 m
export const px = (x: number, y: number): P => [G.X + x * G.S, G.Y - y * G.S];
export type Ray = {x0: number; dir: P; hit: P; out: P; n: P; r1: number; back: number | null};
/** a straight line from (x0, 0) at angle g, reflected by the true ellipse with equal angles */
export const ray = (x0: number, g: number): Ray => {
  const {a, b} = G,
    dx = Math.cos(g),
    dy = Math.sin(g),
    A = (dx * dx) / (a * a) + (dy * dy) / (b * b),
    B = (2 * x0 * dx) / (a * a),
    C = (x0 * x0) / (a * a) - 1,
    s = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A),
    x = x0 + s * dx,
    y = s * dy;
  let nx = -x / (a * a),
    ny = -y / (b * b);
  const l = Math.hypot(nx, ny);
  nx /= l;
  ny /= l;
  const d = dx * nx + dy * ny,
    ox = dx - 2 * d * nx,
    oy = dy - 2 * d * ny;
  return {x0, dir: [dx, dy], hit: [x, y], out: [ox, oy], n: [nx, ny], r1: s, back: oy < 0 ? x - (ox * y) / oy : null};
};
/** where the sound is after d metres */
export const along = (r: Ray, d: number): P => (d <= r.r1 ? [r.x0 + r.dir[0] * d, r.dir[1] * d] : [r.hit[0] + r.out[0] * (d - r.r1), r.hit[1] + r.out[1] * (d - r.r1)]);
/** the same under a flat ceiling at the same height, between the same walls */
export const flatWay = (x0: number, g: number, d: number): P[] => {
  let x = x0,
    y = 0,
    dx = Math.cos(g),
    dy = Math.sin(g),
    left = d;
  const pts: P[] = [[x, y]];
  for (let i = 0; i < 6 && left > 0.001; i++) {
    const sx = dx > 0 ? (G.a - x) / dx : dx < 0 ? (-G.a - x) / dx : 1e9,
      sy = dy > 0 ? (G.b - y) / dy : dy < 0 ? (-2.4 - y) / dy : 1e9,
      s = Math.min(sx, sy, left);
    x += dx * s;
    y += dy * s;
    left -= s;
    pts.push([x, y]);
    if (s === sy && dy < 0) break; // the floor
    if (s === sx) dx = -dx;
    else if (s === sy) dy = -dy;
  }
  return pts;
};
export const ANG = (n: number, a = 22, b = 158) => [...Array(n)].map((_, i) => ((a + ((b - a) * i) / (n - 1)) * Math.PI) / 180);
const outline = (grow: number, p: number, base: number) => {
  const n = 2 + Math.pow(1 - p, 3) * 70,
    pts = [...Array(121)].map((_, i) => {
      const g = Math.PI * (1 - i / 120),
        c = Math.cos(g),
        s = Math.sin(g);
      return px((G.a + grow) * Math.sign(c) * Math.pow(Math.abs(c), 2 / n), (G.b + grow) * Math.pow(Math.abs(s), 2 / n));
    });
  return `M${px(-G.a - grow, 0)[0]} ${base}L${pts.map((q) => q.join(' ')).join('L')}L${px(G.a + grow, 0)[0]} ${base}Z`;
};
/** the hall seen from the side with its front wall taken off. p: 0 flat ceiling, 1 the true ellipse */
export const Oval: React.FC<{t: number; v: View; p?: number; id: string; spots?: [number, number]; note?: boolean; children?: any; behind?: any}> = ({t, v, p = 1, id, spots = [0, 0], note = true, children, behind}) => {
  const inner = outline(0, p, G.F);
  return (
    <g>
      <g transform={tf(clampV({cx: 960 + (v.cx - 960) * 0.4, cy: 480 + (v.cy - 540) * 0.4, z: 1.05 + (v.z - 1) * 0.4}))}>
        <Pic id="garden" x={-96} y={-54} w={2112} />
      </g>
      <g transform={tf(v)}>
        <clipPath id={id}>
          <path d={inner} />
        </clipPath>
        <g stroke={OUT} strokeWidth={6} strokeLinejoin="round">
          {p > 0.98 && (
            <g>
              <path d="M944 108Q930 66 960 28Q990 66 976 108Z" fill="url(#lGold)" />
              <circle cx={960} cy={104} r={17} fill="url(#lGold)" />
            </g>
          )}
          <path d={outline(0.72, p, G.F + 6)} fill="url(#lPurple)" />
          <path d={outline(0.42, p, G.F + 6)} fill="url(#lGold)" strokeWidth={4} />
          <path d={outline(0.2, p, G.F + 6)} fill="url(#lCream)" strokeWidth={4} />
        </g>
        <g clipPath={`url(#${id})`}>
          <Pic id="hall_blur" x={-96} y={-4} w={2112} />
          <Pic id="hall" x={-96} y={-4} w={2112} op={0.5} />
          <defs>
            <linearGradient id={id + 'g'} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#fff8e6" />
              <stop offset=".34" stopColor="#fdeccb" stopOpacity=".96" />
              <stop offset=".6" stopColor="#fff6e0" stopOpacity=".5" />
              <stop offset="1" stopColor="#fff6e0" stopOpacity=".22" />
            </linearGradient>
          </defs>
          <rect x={-100} y={100} width={2120} height={900} fill={`url(#${id}g)`} />
          {behind}
        </g>
        <path d={inner} fill="none" stroke="#b0741a" strokeWidth={14} />
        <path d={inner} fill="none" stroke="#ffe08a" strokeWidth={6} />
        <g stroke={OUT} strokeWidth={5}>
          <rect x={-400} y={G.F} width={2720} height={34} fill="#fff3da" />
          <rect x={-400} y={G.F + 34} width={2720} height={400} fill="#d9b8f0" />
          {[...Array(28)].map((_, i) => (
            <path key={i} d={`M${-380 + i * 100} ${G.F + 34}v400`} stroke="#c49be6" strokeWidth={4} />
          ))}
        </g>
        {([-G.c, G.c] as const).map((x, i) => {
          const [X] = px(x, 0),
            o = spots[i];
          return o > 0 ? (
            <g key={i}>
              <ellipse cx={X} cy={G.F + 12} rx={92 * o} ry={17 * o} fill="#ffd84a" stroke="#b0660c" strokeWidth={5} />
              <ellipse cx={X} cy={G.F + 12} rx={(92 + 40 * ((t * 0.8) % 1)) * o} ry={(17 + 8 * ((t * 0.8) % 1)) * o} fill="none" stroke="#f39a12" strokeWidth={5} opacity={1 - ((t * 0.8) % 1)} />
            </g>
          ) : null;
        })}
        {children}
        {note && (
          <Txt x={960} y={G.F + 27} s={25} c="#5a2a7c">
            people not to scale
          </Txt>
        )}
      </g>
    </g>
  );
};
/** Tara's mouth and Nani's ear, exactly at the two spots */
export const OG = 256; // how tall Tara is in the oval hall
const KT = OG / TALL,
  KN = (OG / TALL) * 0.88;
export const OvalTara: React.FC<{t: number; id?: Id; mood?: Feel; dx?: number; talk?: boolean; a?: number; lx?: number}> = ({t, id = 'tarawhisper', mood = 'calm', dx = 0, talk, a, lx}) => {
  const [X] = px(-G.c + dx, 0),
    off = id === 'tarawhisper' ? (590 - 330) * KT : 0;
  return <Actor t={t} id={id} x={X - off} y={G.Y + (1246 - 14 - 212) * KT} gh={OG} mood={mood} talk={talk} a={a} lx={lx} />;
};
export const OvalNani: React.FC<{t: number} & Partial<NaniProps>> = ({t, ...p}) => {
  const [X] = px(G.c, 0),
    y = G.Y + (1216 - 190) * KN;
  return (
    <g>
      <rect x={X - 120} y={y} width={230} height={G.F - y} fill="url(#lCream)" stroke={OUT} strokeWidth={4} />
      <Nani t={t} x={X - 30 * KN} y={y} gh={OG} table={false} {...p} />
    </g>
  );
};
export const OvalUncle: React.FC<{t: number; mood?: Feel}> = ({t, mood = 'calm'}) => (
  <g>
    <Ladder x={960} y={G.F} h={92} w={86} />
    <Actor t={t} id="uncle" x={960} y={G.F - 96} gh={164} mood={mood} />
    <Garland t={t} x0={919} y0={G.F - 279} x1={999} y1={G.F - 279} sag={-18} s={0.55} />
  </g>
);
/** the party things that stand on the floor of the oval hall */
export const OvalParty: React.FC<{t: number; uncle?: boolean}> = ({t, uncle = true}) => (
  <g>
    <CakeTable t={t} x={1240} y={G.F} s={0.36} />
    {[0, 1, 2].map((i) => (
      <Balloon key={i} t={t} x={632 + i * 46} y={G.F - 215 - (i % 2) * 34} s={0.42} c={i} seed={i * 0.3} len={500 + (i % 2) * 80} />
    ))}
    <Gift x={650} y={G.F} w={74} h={60} c={0} />
    <Gift x={722} y={G.F} w={58} h={46} c={2} />
    <Gift x={654} y={G.F - 62} w={46} h={32} c={1} />
    {uncle && <OvalUncle t={t} />}
  </g>
);
/** paths drawn as far as the sound has got: d metres. */
export const Ways: React.FC<{x0?: number; n?: number; d: number; from?: number; o?: number; dots?: boolean; a?: number; b?: number}> = ({x0 = -G.c, n = 13, d, from = 0, o = 1, dots = true, a, b}) => {
  if (d <= 0 || o <= 0) return null;
  const R = ANG(n, a, b).map((g) => ray(x0, g)),
    end = Math.abs(Math.abs(x0) - G.c) < 0.01 ? PATH : 40,
    D = Math.min(d, end);
  return (
    <g opacity={o} strokeLinecap="round" strokeLinejoin="round" fill="none">
      {R.map((r, i) => {
        const pts: P[] = [along(r, Math.min(Math.max(from, 0.9), D))];
        if (Math.max(from, 0.9) < r.r1 && D > r.r1) pts.push(r.hit);
        pts.push(along(r, D));
        const s = 'M' + pts.map((q) => px(q[0], q[1]).join(' ')).join('L');
        return (
          <g key={i}>
            <path d={s} stroke="#fff" strokeWidth={11} opacity={0.85} />
            <path d={s} stroke="#f39a12" strokeWidth={5} />
          </g>
        );
      })}
      {dots &&
        D < end &&
        R.map((r, i) => {
          const [x, y] = px(...along(r, D));
          return <circle key={i} cx={x} cy={y} r={11} fill="url(#aGold)" stroke="#a45a06" strokeWidth={3.4} />;
        })}
    </g>
  );
};
/** the whisper as hundreds of scraps: a ring that grows, bounces and closes on the other spot */
export const Swarm: React.FC<{t: number; d: number; x0?: number; n?: number; r?: number; note?: boolean; o?: number}> = ({t, d, x0 = -G.c, n = 150, r = 8, note, o = 1}) => {
  if (d <= 0.2 || d >= PATH + 0.01 || o <= 0) return null;
  return (
    <g opacity={o}>
      {ANG(n, 14, 166).map((g, i) => {
        const [x, y] = px(...along(ray(x0, g), Math.max(0, d - rnd(i * 3) * 1.6)));
        return note ? (
          <Note key={i} x={x} y={y} s={0.42} k={i} a={sn(t, 0.9, rnd(i)) * 18} c={['#7d45c4', '#e25f78', '#0f8f96', '#e8860f'][i % 4]} />
        ) : (
          <rect key={i} x={x - r} y={y - r * 0.75} width={r * 2} height={r * 1.5} rx={2} fill={i % 3 ? '#ffd84a' : '#fff3b8'} stroke="#a45a06" strokeWidth={2.4} transform={`rotate(${t * 200 * (rnd(i) - 0.5) + i * 40} ${x} ${y})`} />
        );
      })}
    </g>
  );
};

/* ---- a graph that says it is a graph ---- */
export const Graph: React.FC<{t: number; x: number; y: number; w?: number; h?: number; amp: number; waves: number; p: number; run?: number; c?: string}> = ({t, x, y, w = 620, h = 330, amp, waves, p, run = 0.5, c = ROSE}) => {
  if (p <= 0) return null;
  const L0 = -w / 2 + 78,
    R0 = w / 2 - 28,
    mid = 16,
    H = h * 0.29,
    pts = [...Array(91)].map((_, i) => {
      const q = i / 90;
      return `${mix(L0, R0, q)} ${mid - Math.sin((q * waves - t * run * waves * 0.5) * Math.PI * 2) * H * amp}`;
    });
  return (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${sn(t, 5) * 0.5})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={24} fill="#fffdf6" stroke={OUT} strokeWidth={7} />
      <rect x={-w / 2 + 22} y={-h / 2 - 28} width={156} height={54} rx={27} fill={PURPLE} stroke="#fff" strokeWidth={5} />
      <Txt x={-w / 2 + 100} y={-h / 2 + 12} s={32}>
        GRAPH
      </Txt>
      <path d={`M${L0} ${-h / 2 + 36}V${h / 2 - 40}H${R0}`} stroke="#2b3a55" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${L0} ${mid}H${R0}`} stroke="#8a97b0" strokeWidth={3} strokeDasharray="9 9" />
      <path d={'M' + pts.join('L')} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(${-w / 2 + 48} 0) rotate(-90)`}>
        <Txt x={0} y={0} s={24} c="#2b3a55">
          how squeezed
        </Txt>
      </g>
      <Txt x={(L0 + R0) / 2} y={h / 2 - 12} s={24} c="#2b3a55">
        distance
      </Txt>
    </g>
  );
};
/** the ends of a swing, marked */
export const Span: React.FC<{x: number; y: number; w: number; c?: string; p?: number}> = ({x, y, w, c = ROSE, p = 1}) => {
  const q = w * p;
  return p <= 0 ? null : (
    <g stroke={c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${x - q} ${y}H${x + q}M${x - q + 17} ${y - 17}L${x - q} ${y}L${x - q + 17} ${y + 17}M${x + q - 17} ${y - 17}L${x + q} ${y}L${x + q - 17} ${y + 17}`} stroke="#fff" strokeWidth={20} />
      <path d={`M${x - q} ${y}H${x + q}M${x - q + 17} ${y - 17}L${x - q} ${y}L${x - q + 17} ${y + 17}M${x + q - 17} ${y - 17}L${x + q} ${y}L${x + q - 17} ${y + 17}`} />
    </g>
  );
};

/* ---- shots inside one scene ---- */
export type Shot = [number, () => any, ('cut' | 'slide' | 'iris' | 'left')?, number?, number?];
/** shows the shot that has started last; a new one slides, opens like an eye, or cuts in */
export const Shots: React.FC<{t: number; id: string; list: Shot[]}> = ({t, id, list}) => {
  let i = 0;
  list.forEach((s, k) => {
    if (t >= s[0]) i = k;
  });
  const [a, draw, kind = 'slide', X = 960, Y = 540] = list[i],
    p = i === 0 || kind === 'cut' ? 1 : cl((t - a) / 0.46);
  if (p >= 1) return <g>{draw()}</g>;
  const e = eio(p),
    f = kind === 'left' ? -1 : 1,
    E = kind === 'left' ? mix(-260, 2400, e) : mix(2180, -480, e),
    edge = (o: number) => `${E + o * f},-20 ${E + o * f - 240},1100`;
  return (
    <g>
      {list[i - 1][1]()}
      <clipPath id={id + i}>{kind === 'iris' ? <circle cx={X} cy={Y} r={e * 2200} /> : <polygon points={`${edge(0)} ${f > 0 ? '3000,1100 3000,-20' : '-900,1100 -900,-20'}`} />}</clipPath>
      <g clipPath={`url(#${id + i})`}>{draw()}</g>
      {kind === 'iris' ? (
        <circle cx={X} cy={Y} r={e * 2200} fill="none" stroke="#ffd84a" strokeWidth={26} />
      ) : (
        <g>
          <polygon points={`${edge(-46)} ${E - 240 - 12 * f},1100 ${E - 12 * f},-20`} fill="#7d45c4" />
          <polygon points={`${edge(-16)} ${E - 240 + 8 * f},1100 ${E + 8 * f},-20`} fill="#ffc033" />
        </g>
      )}
    </g>
  );
};
export {Glow};
