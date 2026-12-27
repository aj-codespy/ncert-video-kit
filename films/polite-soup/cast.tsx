// The cast, the props and the sets of this film. People and places are painted (pictures.json); their faces, the water jug and everything that acts are drawn here.
import React from 'react';
import art from '@film/data/art.json';
import {Glow, L, Pic, Place, Txt, back, blink, cl, eio, eo, fontFamily, kf, mix, pr, rnd, sn, type P, type View} from '@kit';

export const INK = '#4a2c1a',
  SEA = '#33566a',
  GOLDY = '#ffd047',
  CORAL = '#ee6a50',
  BLUE = '#4d9fd6',
  NAVY = '#1f3558';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** is t inside the moment a..b */
export const on = (t: number, a: number, b = 1e9) => t >= a && t < b;
const lin = (x: number) => x;

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="gGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe88a" />
      <stop offset=".55" stopColor="#ffd047" />
      <stop offset="1" stopColor="#f0a92a" />
    </linearGradient>
    <radialGradient id="gSoup" cx=".4" cy=".35" r=".8">
      <stop offset="0" stopColor="#ff9a6c" />
      <stop offset="1" stopColor="#e2553a" />
    </radialGradient>
    <linearGradient id="gChina" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f2f5fa" />
      <stop offset="1" stopColor="#c3cfe0" />
    </linearGradient>
    <linearGradient id="gSilver" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fbfdff" />
      <stop offset=".5" stopColor="#bccbd6" />
      <stop offset="1" stopColor="#8fa3b1" />
    </linearGradient>
    <linearGradient id="gWater" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#a9e2f7" />
      <stop offset="1" stopColor="#57b4e0" />
    </linearGradient>
    <radialGradient id="gWood" cx=".34" cy=".26" r=".95">
      <stop offset="0" stopColor="#ffe3b4" />
      <stop offset=".55" stopColor="#e9b878" />
      <stop offset="1" stopColor="#b97c42" />
    </radialGradient>
    <radialGradient id="gMango" cx=".38" cy=".25" r=".9">
      <stop offset="0" stopColor="#ffe88a" />
      <stop offset=".6" stopColor="#ffb52e" />
      <stop offset="1" stopColor="#ef8a1a" />
    </radialGradient>
    <radialGradient id="gTom" cx=".36" cy=".28" r=".9">
      <stop offset="0" stopColor="#ff9d80" />
      <stop offset=".5" stopColor="#ee5a42" />
      <stop offset="1" stopColor="#b8332a" />
    </radialGradient>
    <linearGradient id="gSalt" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#b9d6ea" />
    </linearGradient>
  </defs>
);

/* ------------------------------------------------ faces ------------------------------------------------ */
export type Mood = 'polite' | 'salty' | 'strain' | 'calm' | 'happy' | 'joy' | 'worry' | 'shock' | 'think' | 'stern' | 'sly';
type FaceAt = {x: number; y: number; g: number; turn: number; tilt?: number; s?: number; mouth?: false; my?: number};
type Pose = {ax: number; cut: number; f: FaceAt; brow: string; skin: string; line: string};
const youngGirl = {brow: '#2a2523', skin: '#d99461', line: '#a7623a'},
  man = {brow: '#33302f', skin: '#d08a58', line: '#99552f'};
/** ax = the middle of the body, cut = where the table edge crosses it, f = between the eyes: all in the picture's own pixels */
export const POSE = {
  taste: {ax: 245, cut: 525, f: {x: 240, y: 126, g: 27, turn: -1}, ...youngGirl},
  doubt: {ax: 200, cut: 520, f: {x: 199, y: 130, g: 31, turn: 0, my: 45}, ...youngGirl},
  think: {ax: 165, cut: 520, f: {x: 161, y: 126, g: 26, turn: 1, my: 48}, ...youngGirl},
  speak: {ax: 415, cut: 525, f: {x: 401, y: 126, g: 27, turn: -1}, ...youngGirl},
  uncle: {ax: 320, cut: 560, f: {x: 292, y: 136, g: 30, turn: -1, s: 1.12}, ...man},
  plan: {ax: 478, cut: 560, f: {x: 466, y: 138, g: 30, turn: -1, s: 1.12}, ...man},
  aunt: {ax: 365, cut: 545, f: {x: 381, y: 126, g: 27, turn: 1}, ...youngGirl},
  father: {ax: 240, cut: 610, f: {x: 272, y: 132, g: 28, turn: 1, s: 1.06}, ...man},
  grandmother: {ax: 290, cut: 565, f: {x: 306, y: 134, g: 26, turn: 1}, brow: '#8d8987', skin: '#c07c50', line: '#8b4c2c'},
  rohan: {ax: 175, cut: 470, f: {x: 168, y: 188, g: 33, turn: 0, my: 44}, ...youngGirl},
  sorry: {ax: 215, cut: 760, f: {x: 336, y: 243, g: 29, turn: 1, s: 1.05}, ...man},
  relief: {ax: 390, cut: 690, f: {x: 361, y: 222, g: 27, turn: -1, tilt: 7, mouth: false}, ...man},
} satisfies Record<string, Pose>;
export type PoseId = keyof typeof POSE;
const DIM = art as unknown as Record<string, [number, number, string]>;

const D = '#3a2015';
const Mouth: React.FC<{m: Mood; open: number; t: number}> = ({m, open, t}) => {
  if (open > 0.12)
    return (
      <g>
        <path d={`M-15 -3Q0 ${-3 + open * 3} 15 -3Q13 ${8 + open * 17} 0 ${9 + open * 18}Q-13 ${8 + open * 17} -15 -3Z`} fill="#8a3b2a" stroke={D} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M-12 -1Q0 2 12 -1L10 4Q0 7 -10 4Z" fill="#fff" />
      </g>
    );
  if (m === 'joy' || m === 'happy')
    return (
      <g>
        <path d={`M-19 -6Q0 2 19 -6Q16 ${m === 'joy' ? 20 : 14} 0 ${m === 'joy' ? 21 : 14}Q-16 ${m === 'joy' ? 20 : 14} -19 -6Z`} fill="#8a3b2a" stroke={D} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M-16 -4Q0 3 16 -4L14 3Q0 9 -14 3Z" fill="#fff" />
      </g>
    );
  if (m === 'polite' || m === 'strain')
    return (
      <g fill="none" stroke={D} strokeWidth={4} strokeLinecap="round">
        <path d={`M-20 -3Q0 ${11 + sn(t, 0.9) * (m === 'strain' ? 2 : 0)} 20 -3`} />
        <path d="M-24 -7Q-22 -2 -19 -1M24 -7Q22 -2 19 -1" strokeWidth={3.2} />
      </g>
    );
  if (m === 'salty') return <path d={`M-17 3q5 ${-9 + sn(t, 0.3) * 2} 9 0t8 0t8 0t8 0`} stroke={D} strokeWidth={4.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  if (m === 'shock') return <ellipse cy={6} rx={8} ry={11} fill="#8a3b2a" stroke={D} strokeWidth={3.4} />;
  if (m === 'worry') return <path d="M-14 7Q0 -5 14 7" stroke={D} strokeWidth={4} fill="none" strokeLinecap="round" />;
  if (m === 'think') return <path d="M-9 4Q2 0 13 1" stroke={D} strokeWidth={4} fill="none" strokeLinecap="round" />;
  if (m === 'stern') return <path d="M-14 3H14" stroke={D} strokeWidth={4} fill="none" strokeLinecap="round" />;
  if (m === 'sly') return <path d="M-14 2Q4 10 17 -5" stroke={D} strokeWidth={4} fill="none" strokeLinecap="round" />;
  return <path d="M-14 0Q0 10 14 0" stroke={D} strokeWidth={4} fill="none" strokeLinecap="round" />;
};
const Features: React.FC<{t: number; p: Pose; mood: Mood; lx: number; ly: number; open: number; seed: number; shut?: boolean}> = ({t, p, mood: m, lx, ly, open, seed, shut}) => {
  const f = p.f,
    T = f.turn,
    wide = m === 'shock' || m === 'salty',
    b = shut ? 1 : blink(t, seed * 3.1),
    // brow: height, slope (positive = worried, inner ends up)
    [bh, bs] = {polite: [5, 3], salty: [9, 14], strain: [7, 13], calm: [2, 2], happy: [6, 2], joy: [6, 3], worry: [4, 14], shock: [12, 4], think: [3, -4], stern: [-2, -12], sly: [1, -8]}[m];
  return (
    <g transform={`translate(${f.x} ${f.y}) rotate(${f.tilt || 0}) scale(${f.s || 1})`} strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((d) => {
        const near = d === -T,
          q = T === 0 ? 1 : near ? 1.04 : 0.86,
          x = d * f.g * (T === 0 ? 1 : near ? 1.02 : 0.94),
          ry = (wide ? 15.5 : m === 'think' && d === T ? 11 : 12.5) * q,
          rx = 11 * q,
          px = cl(lx, -1, 1) * 4.6,
          py = cl(ly, -1, 1) * 5;
        const up = m === 'think' && d === -T ? 7 : 0;
        return (
          <g key={d} transform={`translate(${x} 0)`}>
            {m === 'joy' || b > 0.55 ? (
              <path d={m === 'joy' ? `M${-rx} 4Q0 -11 ${rx} 4` : `M${-rx} 1Q0 8 ${rx} 1`} stroke={D} strokeWidth={4.4} fill="none" />
            ) : (
              <g>
                <ellipse rx={rx} ry={ry * (1 - b * 0.6)} fill="#fffaf2" />
                <ellipse cx={px} cy={py} rx={wide ? 5.6 : 7.4 * q} ry={wide ? 6.4 : 8.6 * q} fill="#33190f" />
                <circle cx={px + 2.4} cy={py - 3} r={2.2} fill="#fff" />
                <path d={`M${-rx} ${-ry * 0.25}Q${-rx * 0.8} ${-ry} 0 ${-ry}Q${rx * 0.8} ${-ry} ${rx} ${-ry * 0.25}`} stroke={D} strokeWidth={4.6} fill="none" />
                <path d={`M${-rx * 0.6} ${ry * 0.86}Q0 ${ry * 1.1} ${rx * 0.6} ${ry * 0.86}`} stroke={p.line} strokeWidth={2.4} fill="none" />
              </g>
            )}
            <path d={`M${-14 * q} ${-25 - bh - up + (d < 0 ? 1 : -1) * bs * 0.32}Q0 ${-32 - bh - up} ${14 * q} ${-25 - bh - up + (d < 0 ? -1 : 1) * bs * 0.32}`} stroke={p.brow} strokeWidth={6} fill="none" />
          </g>
        );
      })}
      <path d={T === 0 ? 'M-5 24Q0 30 6 25' : `M${T * 7} 10Q${T * 15} 24 ${T * 12} 28Q${T * 8} 31 ${T * 3} 28`} stroke={p.line} strokeWidth={3.8} fill="none" />
      {(m === 'polite' || m === 'strain' || m === 'happy' || m === 'joy') && [-1, 1].map((d) => <ellipse key={d} cx={d * f.g * 1.25 + T * 3} cy={30} rx={10} ry={6} fill="#ef6a50" opacity={0.32} />)}
      {m === 'salty' && [-1, 1].map((d) => <circle key={d} cx={d * f.g * 1.1 + T * 5} cy={43} r={11} fill={p.skin} stroke={p.line} strokeWidth={3} />)}
      {f.mouth !== false && (
        <g transform={`translate(${T * 6} ${f.my ?? 52})`}>
          <Mouth m={m} open={open} t={t} />
        </g>
      )}
    </g>
  );
};

/* an arm that hangs down and rests, for the moments when a painted arm would be in the way: `back` lies behind the body, `front` over it */
const REST: Partial<Record<PoseId, {keep: string; back: React.ReactNode; front?: React.ReactNode}>> = {
  grandmother: {
    keep: 'M0 0H425V362H500V1300H0Z',
    back: <path d="M432 380L482 372Q516 440 502 476Q470 540 420 585L385 560Q438 500 447 470Q442 430 432 380Z" fill="#c07c50" stroke="#5e2f16" strokeWidth={5} />,
    front: (
      <>
        <path d="M421 268Q454 272 470 308Q484 346 489 394L430 406Q425 396 421 366Z" fill="#f6e8c4" />
        <path d="M442 402Q456 350 440 290Q480 320 487 393Z" fill="#dcc597" opacity={0.6} />
        <path d="M424 271Q454 272 470 308Q484 346 489 394L430 406Q425 396 424 366" fill="none" stroke="#7c5228" strokeWidth={5} />
        <path d="M428 392L486 380" stroke="#e8c98a" strokeWidth={5} />
      </>
    ),
  },
  father: {
    keep: 'M0 0H379V462H400V1340H0Z',
    back: (
      <>
        <path d="M350 270Q396 282 410 334Q448 430 447 490Q430 580 396 670H330V280Z" fill="#a3a6a9" stroke="#2c3c40" strokeWidth={5} />
        <path d="M382 470Q398 560 372 660H396Q428 580 444 494Q420 520 382 470Z" fill="#7c848c" opacity={0.7} />
        <path d="M444 470Q424 478 408 470" stroke="#2c3c40" strokeWidth={4} fill="none" />
      </>
    ),
  },
  rohan: {
    keep: 'M0 0H280V196L262 222H236V262L262 344H300V970H0Z',
    back: <path d="M270 366L306 360Q326 408 316 430Q296 462 262 482L240 462Q280 430 283 414Z" fill="#d08a58" stroke="#5e2f16" strokeWidth={5} />,
    front: (
      <>
        <path d="M233 262Q264 262 284 298Q302 332 311 372L270 385Q264 350 250 330L234 340Z" fill="#ffffff" />
        <path d="M282 378Q290 340 272 296Q300 330 309 370Z" fill="#cfdaea" />
        <path d="M236 262Q264 262 284 298Q302 332 311 372L270 385Q266 356 256 336" fill="none" stroke="#34444e" strokeWidth={5} />
      </>
    ),
  },
};
export type Talk = [number, number][];
export type WhoProps = {
  t: number;
  id: PoseId;
  x: number;
  y: number;
  k?: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  talk?: Talk;
  flip?: boolean;
  a?: number;
  rest?: boolean;
  stand?: boolean;
  o?: number;
  shut?: boolean;
  /** things held in the hands, in the picture's own pixels */
  children?: React.ReactNode;
};
/** where a pixel of a person's picture lands */
export const hand = (id: PoseId, x: number, y: number, k: number, px: number, py: number, flip = false, stand = false): P => {
  const p = POSE[id],
    base = stand ? DIM[id][1] - 14 : p.cut;
  return [x + (flip ? -1 : 1) * (px - p.ax) * k, y + (py - base) * k];
};
/** a painted person with a drawn face. y = the table edge, or the floor with `stand` */
export const Who: React.FC<WhoProps> = ({t, id, x, y, k = 0.62, mood = 'calm', lx = 0, ly = 0, talk, flip, a = 0, rest, stand, o = 1, shut, children}) => {
  if (o <= 0) return null;
  const p: Pose = POSE[id],
    [W, H] = DIM[id],
    base = stand ? H - 14 : p.cut,
    seed = p.ax / 100 + (flip ? 0.4 : 0),
    speaking = talk?.some(([s, e]) => t >= s && t <= e),
    open = speaking ? 0.3 + 0.7 * Math.abs(Math.sin(t * 13 + seed)) : 0,
    r = rest ? REST[id] : undefined,
    breathe = 1 + sn(t, 3.1, seed) * 0.0035;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * breathe}) translate(${-p.ax} ${-base})`}>
      {r ? (
        <>
          <g strokeLinejoin="round" strokeLinecap="round">{r.back}</g>
          <clipPath id={'rest_' + id}>
            <path d={r.keep} />
          </clipPath>
          <g clipPath={`url(#rest_${id})`}>
            <Pic id={id} x={0} y={0} w={W} />
          </g>
          <g strokeLinejoin="round" strokeLinecap="round">{r.front}</g>
        </>
      ) : (
        <Pic id={id} x={0} y={0} w={W} />
      )}
      <Features t={t} p={p} mood={mood} lx={flip ? -lx : lx} ly={ly} open={open} seed={seed} shut={shut} />
      {children}
    </g>
  );
};

/* ------------------------------------------------ things on the table ------------------------------------------------ */
/** the one honest guest: a glass water jug with two calm eyes. x, y = the middle of its foot */
export const Jug: React.FC<{t: number; x: number; y: number; k?: number; fill: number; a?: number; lx?: number; ly?: number; brow?: number; shut?: boolean; rings?: number; napkin?: number; flip?: boolean; drip?: number; lw?: number}> = ({
  t, x, y, k = 1, fill, a = 0, lx = 0, ly = 0, brow = 0, shut, rings = 0, napkin = 0, flip, drip = 0, lw = 1,
}) => {
  const body = 'M-46 -168C-44 -128 -66 -100 -64 -46Q-62 -2 -34 0H34Q62 -2 64 -46C66 -100 44 -128 46 -168Z',
    lev = -10 - cl(fill) * 118,
    s = flip ? -1 : 1,
    slosh = sn(t, 0.9) * 2 + a * 0.05;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k * s} ${k})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={0} rx={62} ry={9} fill="#5a7890" opacity={a ? 0 : 0.28} />
      <path d="M50 -146C106 -148 110 -52 64 -48" fill="none" stroke={SEA} strokeWidth={10 + 10 * lw} strokeLinecap="butt" />
      <path d="M50 -146C106 -148 110 -52 64 -48" fill="none" stroke="#d7eef6" strokeWidth={10} strokeLinecap="butt" />
      <path d={body} fill="#eefaff" opacity={0.62} />
      <clipPath id="jugc">
        <path d={body} />
      </clipPath>
      <g clipPath="url(#jugc)">
        {fill > 0.005 && (
          <g transform={`translate(0 ${lev}) rotate(${-a * s})`}>
            <path d={`M-150 ${slosh}Q-70 ${-5 + slosh} 0 0T150 ${-slosh}V320H-150Z`} fill="url(#gWater)" opacity={0.92} />
            <path d={`M-150 ${slosh}Q-70 ${-5 + slosh} 0 0T150 ${-slosh}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.85} />
          </g>
        )}
        {[0, 1, 2, 3].map((i) => {
          const p = popIn(rings, i + 0.001, 0.8);
          return p > 0 ? <ellipse key={i} cy={[-20, -42, -130, -147][i]} rx={[58, 62, 50, 47][i] * p} ry={7} fill="none" stroke="#3b9fd0" strokeWidth={4} strokeDasharray="13 7" opacity={0.95} /> : null;
        })}
      </g>
      <path d={body} fill="none" stroke={SEA} strokeWidth={6 * lw} />
      <path d="M-46 -168Q-70 -176 -74 -160Q-58 -158 -47 -150" fill="#eefaff" stroke={SEA} strokeWidth={6 * lw} />
      <ellipse cy={-168} rx={46} ry={8} fill="#f7fdff" stroke={SEA} strokeWidth={5 * lw} />
      <path d="M-48 -96Q-56 -70 -52 -34" stroke="#fff" strokeWidth={8} fill="none" opacity={0.95} />
      {[-17, 17].map((d) => (
        <g key={d} transform={`translate(${d} -92)`}>
          {shut || blink(t, 0.7) > 0.5 ? (
            <path d={shut ? 'M-10 2Q0 -9 10 2' : 'M-10 0Q0 6 10 0'} stroke="#1d3a4c" strokeWidth={5} fill="none" />
          ) : (
            <>
              <ellipse rx={11} ry={13} fill="#fff" stroke="#1d3a4c" strokeWidth={3.4} />
              <circle cx={cl(lx, -1, 1) * 4.5 * s} cy={cl(ly, -1, 1) * 5} r={5.6} fill="#1d3a4c" />
            </>
          )}
          <path d={`M-10 ${-21 - (d > 0 ? brow * 12 : 0)}Q0 ${-25 - (d > 0 ? brow * 17 : 0)} 10 ${-21 - (d > 0 ? brow * 9 : 0)}`} stroke="#1d3a4c" strokeWidth={4.6} fill="none" />
        </g>
      ))}
      <path d={shut ? 'M-9 -66Q0 -58 9 -66' : 'M-8 -65H8'} stroke="#1d3a4c" strokeWidth={4.2} fill="none" />
      {napkin > 0 && (
        <g transform={`translate(0 ${mix(-60, 0, napkin)})`} opacity={cl(napkin * 2)}>
          <path d="M-52 -58L0 -46L52 -58L38 -8L0 -18L-38 -8Z" fill="#fff" stroke={INK} strokeWidth={4} />
          <path d="M-40 -48L-26 -16M40 -48L26 -16" stroke={CORAL} strokeWidth={4} />
        </g>
      )}
      {drip > 0 && drip < 1 && <path transform={`translate(-72 ${-150 + drip * drip * 190}) scale(9)`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#6cc3ea" stroke={SEA} strokeWidth={0.3} />}
    </g>
  );
};
export const Glass: React.FC<{t: number; x: number; y: number; fill: number; k?: number; a?: number}> = ({t, x, y, fill, k = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} strokeLinejoin="round">
    <ellipse rx={20} ry={4} fill="#5a7890" opacity={a ? 0 : 0.25} />
    {fill > 0.02 && <path d={`M${-16 - fill * 4} ${-4 - fill * 46}Q0 ${-4 - fill * 46 + sn(t, 1.1) * 2} ${16 + fill * 4} ${-4 - fill * 46}L16 -4Q0 0 -16 -4Z`} fill="url(#gWater)" />}
    <path d="M-22 -58L-17 -4Q0 2 17 -4L22 -58" fill="#f0fbff" fillOpacity={0.35} stroke={SEA} strokeWidth={4} />
    <ellipse cy={-58} rx={22} ry={4.5} fill="#fff" fillOpacity={0.6} stroke={SEA} strokeWidth={3} />
  </g>
);
export const Steam: React.FC<{t: number; x: number; y: number; k?: number; o?: number; n?: number}> = ({t, x, y, k = 1, o = 0.7, n = 3}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} fill="none" stroke="#fff" strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const p = (t * 0.42 + i / n) % 1,
        w = 12 * Math.sin(p * 6 + i);
      return <path key={i} d={`M${(i - (n - 1) / 2) * 22 + w} ${-p * 90}q${10 + w * 0.4} -14 0 -28t0 -26`} strokeWidth={8} opacity={o * Math.sin(p * Math.PI)} />;
    })}
  </g>
);
/** a bowl of the soup. x, y = the middle of its foot */
export const Bowl: React.FC<{t: number; x: number; y: number; k?: number; soup?: number; steam?: boolean; c?: string; lw?: number}> = ({t, x, y, k = 1, soup = 1, steam = true, c = 'url(#gSoup)', lw = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round">
    <ellipse cy={2} rx={52} ry={8} fill="#6a6f96" opacity={0.25} />
    <path d="M-58 -40Q-54 0 -22 0H22Q54 0 58 -40Z" fill="url(#gChina)" stroke={INK} strokeWidth={4.4 * lw} />
    <path d="M-51 -22Q0 -12 51 -22" stroke={CORAL} strokeWidth={5} fill="none" />
    <ellipse cy={-40} rx={58} ry={14} fill="#fff" stroke={INK} strokeWidth={4.4 * lw} />
    {soup > 0 && <ellipse cy={-38} rx={49} ry={10} fill={c} />}
    {soup > 0 && <path d="M-22 -40Q-6 -45 8 -39T34 -40" stroke="#ffd9b8" strokeWidth={4} fill="none" strokeLinecap="round" />}
    {steam && <Steam t={t + x} x={0} y={-48} k={0.62} o={0.75} />}
  </g>
);
/** a spoon whose handle end is at 0,0 and whose bowl points along +x */
export const Spoon: React.FC<{x: number; y: number; a?: number; k?: number; soup?: boolean}> = ({x, y, a = 0, k = 1, soup}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} strokeLinejoin="round">
    <path d="M-34 -4Q-40 0 -34 4L66 3V-3Z" fill="url(#gSilver)" stroke="#4c5a66" strokeWidth={3.4} />
    <ellipse cx={86} rx={27} ry={15} fill="url(#gSilver)" stroke="#4c5a66" strokeWidth={3.6} />
    <ellipse cx={87} cy={-1} rx={19} ry={9} fill={soup ? '#ee6a50' : '#e9f1f6'} />
  </g>
);
export const Tureen: React.FC<{t: number; x: number; y: number; k?: number; lid?: number; rush?: number}> = ({t, x, y, k = 1, lid = 0, rush = 0}) => (
  <g transform={`translate(${x} ${y}) skewX(${rush * 8}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={120} ry={13} fill="#6a6f96" opacity={0.25} />
    <path d="M-124 -78Q-160 -92 -152 -60Q-146 -40 -112 -46M124 -78Q160 -92 152 -60Q146 -40 112 -46" fill="none" stroke={INK} strokeWidth={22} />
    <path d="M-124 -78Q-160 -92 -152 -60Q-146 -40 -112 -46M124 -78Q160 -92 152 -60Q146 -40 112 -46" fill="none" stroke="#fff" strokeWidth={12} />
    <path d="M-132 -96Q-128 -22 -62 -14L-70 0H70L62 -14Q128 -22 132 -96Z" fill="url(#gChina)" stroke={INK} strokeWidth={6} />
    <path d="M-122 -58Q0 -34 122 -58" stroke={CORAL} strokeWidth={11} fill="none" />
    <ellipse cy={-96} rx={132} ry={22} fill="#fff" stroke={INK} strokeWidth={6} />
    <ellipse cy={-95} rx={114} ry={15} fill="url(#gSoup)" />
    {lid < 1 && (
      <g transform={`translate(${lid * 60} ${-lid * 170}) rotate(${lid * 24})`} opacity={1 - cl(lid * 2 - 1)}>
        <path d="M-126 -98Q-110 -168 0 -172Q110 -168 126 -98Q0 -78 -126 -98Z" fill="url(#gChina)" stroke={INK} strokeWidth={6} />
        <path d="M-92 -126Q0 -106 92 -126" stroke={CORAL} strokeWidth={9} fill="none" />
        <circle cy={-184} r={16} fill={CORAL} stroke={INK} strokeWidth={5} />
      </g>
    )}
    {lid > 0.3 && <Steam t={t} x={0} y={-110} k={1.2} />}
  </g>
);
/** the mango pudding: it cannot stand still. dome: 1 = covered, 0 = lifted away */
export const Pudding: React.FC<{t: number; x: number; y: number; k?: number; dome?: number; wob?: number; eaten?: number}> = ({t, x, y, k = 1, dome = 1, wob = 0.4, eaten = 0}) => {
  const w = Math.sin(t * 11) * wob * 7;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={3} rx={92} ry={12} fill="#6a6f96" opacity={0.25} />
      <ellipse cy={-6} rx={90} ry={15} fill="#fff" stroke={INK} strokeWidth={5} />
      <ellipse cy={-9} rx={68} ry={9} fill="#ffdf9a" />
      <path d={`M-58 -12C-60 -40 ${-50 + w} -70 ${-42 + w * 2} -92Q${w * 2} -104 ${42 + w * 2} -92C${50 + w} -70 60 -40 58 -12Q0 6 -58 -12Z`} fill="url(#gMango)" stroke={INK} strokeWidth={5.4} />
      <path d={`M${-42 + w * 2} -92Q${-46 + w * 2} -74 ${-30 + w * 1.6} -76Q${-22 + w} -58 ${-8 + w} -72Q${4 + w} -50 ${18 + w} -72Q${30 + w} -62 ${36 + w * 2} -78Q${48 + w * 2} -78 ${42 + w * 2} -92Q${w * 2} -108 ${-42 + w * 2} -92Z`} fill="#fff6dd" stroke={INK} strokeWidth={4} />
      <path d={`M${-38 + w} -52Q${-44 + w * 0.5} -34 -42 -22`} stroke="#fff" strokeWidth={8} opacity={0.75} fill="none" />
      <path d={`M${w * 2 - 2} -106Q${w * 2 - 22} -128 ${w * 2 - 34} -112Q${w * 2 - 20} -100 ${w * 2 - 2} -106Q${w * 2 + 14} -130 ${w * 2 + 28} -116Q${w * 2 + 16} -102 ${w * 2 - 2} -106Z`} fill="#7cc26a" stroke={INK} strokeWidth={4} />
      {eaten > 0 && <path d={`M58 -12Q60 -52 ${46 + w} -84Q20 -84 24 -52Q28 -22 58 -12Z`} fill="#fff6dd" stroke={INK} strokeWidth={4.6} opacity={eaten} />}
      {dome > 0.01 && (
        <g transform={`translate(${(1 - dome) * 40} ${-(1 - dome) * 260}) rotate(${(1 - dome) * 20})`} opacity={cl(dome * 3)}>
          <path d="M-84 -6V-74Q-80 -156 0 -158Q80 -156 84 -74V-6Z" fill="#e8f8ff" fillOpacity={0.35} stroke={SEA} strokeWidth={5} />
          <path d="M-64 -40V-80Q-60 -122 -30 -134" stroke="#fff" strokeWidth={9} fill="none" opacity={0.9} />
          <circle cy={-168} r={11} fill={GOLDY} stroke={INK} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};
/** a round wall clock; min = minutes after eleven */
export const Clock: React.FC<{x: number; y: number; r?: number; min: number}> = ({x, y, r = 58, min}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 58})`} strokeLinecap="round">
    <circle r={60} fill="#7a5330" opacity={0.25} cy={6} />
    <circle r={58} fill="url(#gGold)" stroke={INK} strokeWidth={5} />
    <circle r={46} fill="#fffdf6" stroke={INK} strokeWidth={4} />
    {[...Array(12)].map((_, i) => (
      <path key={i} d={`M0 ${i % 3 ? -39 : -41}V${i % 3 ? -36 : -32}`} transform={`rotate(${i * 30})`} stroke={INK} strokeWidth={i % 3 ? 3 : 5} />
    ))}
    <path d="M0 5V-23" transform={`rotate(${330 + min * 0.5})`} stroke={INK} strokeWidth={7} />
    <path d="M0 7V-34" transform={`rotate(${min * 6})`} stroke={CORAL} strokeWidth={5} />
    <circle r={5} fill={INK} />
  </g>
);

/* ------------------------------------------------ what is said, what is thought ------------------------------------------------ */
/** praise: a gold ribbon that unrolls and stays in the air */
export const Praise: React.FC<{t: number; a: number; x: number; y: number; x0?: number; y0?: number; s?: number; r?: number; loose?: number; children: string}> = ({t, a, x, y, x0 = x, y0 = y + 200, s = 44, r = 0, loose = 0, children}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.55, back),
    q = pr(t, a, a + 0.5, eo),
    w = children.length * s * 0.7 + s * 0.8,
    h = s * 1.5,
    X = mix(x0, x, q),
    Y = mix(y0, y, q) + sn(t, 3.4, x / 700) * 5 + loose * 900 * loose,
    tail = s * 0.9;
  return (
    <g transform={`translate(${X} ${Y}) rotate(${r + sn(t, 4.1, x / 500) * 1.6 + loose * 50}) scale(${Math.max(p, 0)})`} strokeLinejoin="round" opacity={1 - cl(loose * 1.6 - 0.5)}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * (w / 2 - s * 0.3)} ${-h * 0.22}H${d * (w / 2 + tail)}L${d * (w / 2 + tail * 0.55 + sn(t, 1.7, d) * 4)} ${h * 0.32}L${d * (w / 2 + tail)} ${h * 0.84}H${d * (w / 2 - s * 0.3)}Z`} fill="#e59a1f" stroke={INK} strokeWidth={4.6} />
          <path d={`M${d * (w / 2 - s * 0.3)} ${h * 0.5}L${d * (w / 2)} ${h * 0.5}L${d * (w / 2 - s * 0.3)} ${h * 0.82}Z`} fill="#a8650f" stroke={INK} strokeWidth={3.6} />
        </g>
      ))}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="url(#gGold)" stroke={INK} strokeWidth={5} />
      <path d={`M${-w / 2 + 10} ${-h / 2 + 9}H${w / 2 - 10}`} stroke="#fff6c8" strokeWidth={5} strokeLinecap="round" />
      <text textAnchor="middle" y={s * 0.37} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={INK} textLength={w - s * 0.9} lengthAdjust="spacingAndGlyphs">
        {children}
      </text>
    </g>
  );
};
/** the private thought: a small cloud with one unhappy salt shaker in it */
export const Doubt: React.FC<{t: number; x: number; y: number; k?: number; p?: number; dots?: 1 | -1 | 0}> = ({t, x, y, k = 1, p = 1, dots = -1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y + sn(t, 2.9, x) * 4}) scale(${k * p})`} strokeLinejoin="round" strokeLinecap="round">
      {dots !== 0 && (
        <>
          <circle cx={dots * 36} cy={66} r={11} fill="#fff" stroke="#6f8aa0" strokeWidth={4} />
          <circle cx={dots * 50} cy={90} r={6.5} fill="#fff" stroke="#6f8aa0" strokeWidth={3.6} />
        </>
      )}
      <path d="M-62 34Q-92 26 -84 -4Q-82 -30 -52 -32Q-44 -62 -8 -60Q24 -66 36 -40Q70 -46 78 -14Q92 12 66 32Q40 48 14 40Q-20 54 -62 34Z" fill="#fff" stroke="#6f8aa0" strokeWidth={5} />
      <Shaker t={t} x={0} y={30} k={0.62} sad />
    </g>
  );
export const Shaker: React.FC<{t: number; x: number; y: number; k?: number; a?: number; pour?: boolean; sad?: boolean}> = ({t, x, y, k = 1, a = 0, pour, sad}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-28 0L-20 -70H20L28 0Q0 8 -28 0Z" fill="#eaf6fd" stroke={SEA} strokeWidth={5} />
    <path d="M-25 -4L-22 -36Q0 -42 22 -36L25 -4Q0 2 -25 -4Z" fill="#fff" />
    <path d="M-22 -70Q-22 -98 0 -98Q22 -98 22 -70Z" fill="url(#gSilver)" stroke={SEA} strokeWidth={5} />
    {[-9, 0, 9].map((d) => (
      <circle key={d} cx={d} cy={-84 + Math.abs(d) * 0.3} r={2.6} fill={SEA} />
    ))}
    {sad && (
      <g stroke={SEA} strokeWidth={4.4} fill="none">
        <path d="M-12 -42v5M12 -42v5M-9 -18Q0 -27 9 -18" />
      </g>
    )}
    {pour &&
      [...Array(16)].map((_, i) => {
        const p = (t * 1.7 + rnd(i)) % 1;
        return <rect key={i} x={(rnd(i * 3) - 0.5) * 34} y={-104 - p * 150} width={6} height={6} fill="#fff" stroke="#8fb2c8" strokeWidth={1.4} opacity={1 - p * 0.4} />;
      })}
  </g>
);
/** grains of salt falling from y0 to y1 */
export const Grains: React.FC<{t: number; x: number; y0: number; y1: number; w?: number; n?: number; r?: number}> = ({t, x, y0, y1, w = 40, n = 18, r = 7}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const p = (t * 1.3 + rnd(i * 1.7)) % 1;
      return <rect key={i} x={x + (rnd(i * 3) - 0.5) * w} y={mix(y0, y1, p * p)} width={r} height={r} transform={`rotate(${p * 200} ${x} ${mix(y0, y1, p * p)})`} fill="#fff" stroke="#8fb2c8" strokeWidth={1.4} />;
    })}
  </g>
);
export const Crystal: React.FC<{x: number; y: number; k?: number; a?: number}> = ({x, y, k = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} strokeLinejoin="round" stroke="#7fa6bf" strokeWidth={5}>
    <path d="M-110 -40L0 -96L110 -40V90L0 150L-110 90Z" fill="url(#gSalt)" />
    <path d="M-110 -40L0 16L110 -40L0 -96Z" fill="#ffffff" />
    <path d="M0 16V150L110 90V-40Z" fill="#a9cbe2" />
    <path d="M-88 -8V66M-62 8V50" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
  </g>
);
export const Bubble: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; tail?: P; c?: string; fg?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 44, tail = [-30, 70], c = '#fff', fg = INK, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.18, b)),
    w = children.length * s * 0.64 + s * 1.4,
    h = s * 1.9;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`} strokeLinejoin="round">
      <path d={`M${tail[0] * 0.4 - 16} ${h / 2 - 8}L${tail[0]} ${h / 2 + tail[1] * 0.6}L${tail[0] * 0.4 + 18} ${h / 2 - 8}Z`} fill={c} stroke={INK} strokeWidth={5} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.46} fill={c} stroke={INK} strokeWidth={5} />
      <path d={`M${tail[0] * 0.4 - 12} ${h / 2 - 9}H${tail[0] * 0.4 + 14}`} stroke={c} strokeWidth={9} />
      <Txt x={0} y={s * 0.36} s={s} c={fg}>
        {children}
      </Txt>
    </g>
  );
};
/** a small coloured label; the words fit however wide they are */
export const Chip: React.FC<{t: number; a: number; b?: number; x: number; y: number; c?: string; s?: number; children: string}> = ({t, a, b = 1e9, x, y, c = NAVY, s = 40, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.3) * (1 - pr(t, b - 0.2, b)),
    w = [...children].reduce((n, q) => n + (/[MWmw]/.test(q) ? 0.95 : /[iIl.,:!'1 ]/.test(q) ? 0.4 : /[A-Z0-9?]/.test(q) ? 0.76 : 0.62), 0) * s;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2 - s * 0.6} y={-s * 0.82} width={w + s * 1.2} height={s * 1.64} rx={s * 0.82} fill={c} stroke="#fff" strokeWidth={s * 0.1} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="#fff" textLength={w} lengthAdjust="spacingAndGlyphs">
        {children}
      </text>
    </g>
  );
};
/** an exam word on a white card with a coloured edge */
export const Term: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; note?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 84, c = CORAL, note, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.4) * (1 - pr(t, b - 0.2, b)),
    w = Math.max(children.length * s * 0.76 + s, (note?.length || 0) * s * 0.3 + s),
    h = s * (note ? 2.15 : 1.55);
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 4.4) * 0.5}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={22} fill={NAVY} opacity={0.18} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="#fffdf7" stroke={c} strokeWidth={9} />
      <text textAnchor="middle" y={note ? s * 0.08 : s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={NAVY} textLength={children.length * s * 0.74} lengthAdjust="spacingAndGlyphs">
        {children}
      </text>
      {note && (
        <Txt x={0} y={s * 0.72} s={s * 0.46} c={c}>
          {note}
        </Txt>
      )}
    </g>
  );
};

/* ------------------------------------------------ the dining room ------------------------------------------------ */
export const TY = 929;
/** where everybody sits, always */
export const SEAT = {chef: 178, uncle: 432, aunt: 700, father: 955, gran: 1212, rohan: 1448, rhea: 1690} as const;
export const K = 0.62,
  KR = 0.54;
const TABLE = `M126 ${TY - 1}H1794L2030 1015V1160H-110V1015Z`;
/** the painted room: people stand behind its painted table, things stand on it */
export const Dining: React.FC<{t: number; v: View; soft?: number; clock?: number; behind?: React.ReactNode; children?: React.ReactNode; top?: React.ReactNode; balloon?: React.ReactNode}> = ({t, v, soft, clock, behind, children, top, balloon}) => {
  const s = soft ?? cl((v.z - 1.25) / 0.35);
  return (
    <Place id="dining" v={v} d={1}>
      {s > 0 && <Pic id="dining_blur" x={-96} y={-54} w={2112} op={s} />}
      <g opacity={0.5 * (1 - s) + 0.15}>
        {[...Array(26)].map((_, i) => {
          const life = Math.abs(sn(t, 2.2 + rnd(i) * 2, rnd(i * 9)));
          return <rect key={i} x={810 + rnd(i * 5) * 290} y={680 + rnd(i * 2.3) * 110} width={12 + 40 * life} height={3} rx={2} fill="#fff" opacity={life} />;
        })}
      </g>
      {balloon}
      {clock !== undefined && <Clock x={607} y={455} min={clock} />}
      {behind}
      <clipPath id="tablec">
        <path d={TABLE} />
      </clipPath>
      <g clipPath="url(#tablec)">
        <Pic id="dining" x={-96} y={-54} w={2112} />
      </g>
      <path d={`M126 ${TY - 1}H1794`} stroke="#8d8378" strokeWidth={3} />
      {children}
      {top}
    </Place>
  );
};
type Part = Partial<WhoProps> | false;
/** the family at its places, chef included; false = not there */
export const Folk: React.FC<{t: number; chef?: Part; uncle?: Part; aunt?: Part; father?: Part; gran?: Part; rohan?: Part; rhea?: Part; all?: Partial<WhoProps>}> = ({t, chef = {}, uncle = {}, aunt = {}, father = {}, gran = {}, rohan = {}, rhea = {}, all}) => (
  <g>
    {chef && <Who t={t} id="sorry" x={SEAT.chef - 46} y={TY} k={K} mood="worry" {...chef} />}
    {rhea && <Who t={t} id="doubt" x={SEAT.rhea + (rhea.id === 'speak' ? 46 : 0)} y={TY} k={K} {...all} {...rhea} />}
    {rohan && <Who t={t} id="rohan" x={SEAT.rohan - (rhea && rhea.id === 'speak' ? 40 : 0)} y={TY} k={KR} rest {...all} {...rohan} />}
    {gran && <Who t={t} id="grandmother" x={SEAT.gran} y={TY} k={K} rest {...all} {...gran} />}
    {father && <Who t={t} id="father" x={SEAT.father} y={TY} k={K} rest {...all} {...father} />}
    {uncle && <Who t={t} id="uncle" x={SEAT.uncle} y={TY} k={K} {...all} {...uncle}>{uncle.children === undefined ? <Spoon x={172} y={198} a={-60} k={0.9} /> : uncle.children}</Who>}
    {aunt && <Who t={t} id="aunt" x={SEAT.aunt} y={TY} k={K} {...all} {...aunt} />}
  </g>
);
/** the ribbons already tied above the table: the first n of them, in the order they were said */
export const HUNG = [
  {x: 400, y: 330, w: 'LOVELY', r: -3},
  {x: 785, y: 302, w: 'LOVELY', r: 3},
  {x: 1095, y: 212, w: 'VERY LOVELY', r: -1},
  {x: 1312, y: 318, w: 'LOVELY', r: 0},
  {x: 1500, y: 440, w: 'YUMMY', r: -9},
  {x: 1700, y: 300, w: 'LOVELY', r: 4},
];
export const Hung: React.FC<{t: number; n: number; from?: number; z?: number}> = ({t, n, from = 0, z = 1}) => (
  <g opacity={cl((1.46 - z) / 0.08)}>
    {HUNG.slice(from, n).map((h, i) => (
      <Praise key={i} t={t} a={-9} x={h.x} y={h.y} r={h.r}>
        {h.w}
      </Praise>
    ))}
  </g>
);
/** a string of little flags between two points */
export const Flags: React.FC<{t: number; a: number; x0: number; x1: number; y: number; sag?: number; n?: number}> = ({t, a, x0, x1, y, sag = 70, n = 13}) => {
  const p = pr(t, a, a + 0.7, eo),
    at = (q: number): P => [mix(x0, x1, q), y + sag * 4 * q * (1 - q)];
  return t < a ? null : (
    <g strokeLinejoin="round">
      <path d={'M' + [...Array(21)].map((_, i) => at((i / 20) * p)).join('L')} stroke={INK} strokeWidth={4} fill="none" />
      {[...Array(n)].map((_, i) => {
        const q = (i + 0.5) / n,
          [X, Y] = at(q),
          k = popIn(t, a + q * 0.6, 0.3);
        return <path key={i} transform={`translate(${X} ${Y}) rotate(${sn(t, 1.9, i * 0.13) * 8}) scale(${k})`} d="M-20 0H20L0 44Z" fill={[CORAL, GOLDY, '#8fd0f2', '#fff'][i % 4]} stroke={INK} strokeWidth={3.6} />;
      })}
    </g>
  );
};
/** six bowls and six glasses at their places */
export const Settings: React.FC<{t: number; g?: number[]; soup?: boolean; steam?: boolean; bowls?: boolean; skip?: number[]}> = ({t, g = [1, 1, 1, 1, 1, 1], soup = true, steam = true, bowls = true, skip = []}) => (
  <g>
    {[SEAT.uncle, SEAT.aunt, SEAT.father, SEAT.gran, SEAT.rohan, SEAT.rhea].map((x, i) =>
      skip.includes(i) ? null : (
        <g key={i}>
          {bowls && <Bowl t={t} x={x - 6} y={986} k={0.86} soup={soup ? 1 : 0} steam={soup && steam} />}
          <Glass t={t} x={x + 74} y={976} fill={g[i]} k={0.86} />
        </g>
      ),
    )}
  </g>
);
/** a chair back, drawn behind somebody who sits */
export const Chair: React.FC<{x: number; y: number; k?: number}> = ({x, y, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M-92 0V-250Q0 -300 92 -250V0H66V-216Q0 -252 -66 -216V0Z" fill="#d9a25e" />
    <path d="M-66 -190Q0 -222 66 -190V-150Q0 -180 -66 -150ZM-66 -110Q0 -138 66 -110V-74Q0 -100 -66 -74Z" fill="#e8b878" />
  </g>
);

/* ------------------------------------------------ the doll's house: six private rooms ------------------------------------------------ */
/** every person has one room, for the whole film: x, floor, and the wall colour */
export const ROOM = {
  uncle: {x: 292, y: 520, k: 0.36},
  aunt: {x: 960, y: 520, k: 0.36},
  father: {x: 1630, y: 520, k: 0.36},
  gran: {x: 292, y: 1010, k: 0.36},
  rohan: {x: 960, y: 1010, k: 0.33},
  rhea: {x: 1630, y: 1010, k: 0.38},
} as const;
export type RoomId = keyof typeof ROOM;

/* ------------------------------------------------ Asch's wooden students ------------------------------------------------ */
/** a wooden figure at a table. point: 0..1 raises an arm towards px, py (relative to its own head) */
export const Peg: React.FC<{t: number; x: number; y: number; k?: number; scarf?: string; mood?: Mood; lx?: number; ly?: number; point?: number; dir?: P; hold?: React.ReactNode; fold?: boolean; wink?: boolean; hop?: number; a?: number; seed?: number}> = ({
  t, x, y, k = 1, scarf = '#8fb6d6', mood = 'calm', lx = 0, ly = 0, point = 0, dir = [60, -190], hold, fold, wink, hop = 0, a = 0, seed = 0.3,
}) => {
  const b = blink(t, seed) > 0.5,
    m = dir[0] < 0 ? -1 : 1,
    hx = mix(74 * m, dir[0], point),
    hy = mix(-70, dir[1], point);
  return (
    <g transform={`translate(${x} ${y - hop}) rotate(${a}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-62 0Q-60 -138 -30 -156H30Q60 -138 62 0Z" fill="url(#gWood)" stroke={INK} strokeWidth={5.4} />
      <path d="M-46 -40Q0 -30 46 -40M-50 -14Q0 -4 50 -14" stroke="#c08848" strokeWidth={3.4} fill="none" opacity={0.7} />
      <circle cy={-206} r={62} fill="url(#gWood)" stroke={INK} strokeWidth={5.4} />
      <path d="M-36 -240Q-10 -258 18 -252M-30 -170Q0 -160 26 -168" stroke="#c98f50" strokeWidth={3.4} fill="none" opacity={0.6} />
      <path d="M-44 -154Q0 -132 44 -154L46 -132Q0 -110 -46 -132Z" fill={scarf} stroke={INK} strokeWidth={5} />
      <path d="M22 -130L34 -86L12 -92L6 -124Z" fill={scarf} stroke={INK} strokeWidth={5} />
      {[-22, 22].map((d) =>
        (b || (wink && d > 0)) && mood !== 'shock' ? (
          <path key={d} d={`M${d - 9} -208Q${d} -201 ${d + 9} -208`} stroke={D} strokeWidth={5} fill="none" />
        ) : (
          <g key={d} transform={`translate(${d} -210)`}>
            <ellipse rx={mood === 'shock' ? 13 : 11} ry={mood === 'shock' ? 16 : 13} fill="#fff" stroke={D} strokeWidth={3} />
            <circle cx={cl(lx, -1, 1) * 5} cy={cl(ly, -1, 1) * 6} r={6} fill={D} />
          </g>
        ),
      )}
      <g transform="translate(0 -180)">
        <Mouth m={mood} open={0} t={t} />
      </g>
      {[-22, 22].map((d) => (
        <path key={d} d={`M${d - 11} ${-234 - (mood === 'worry' || mood === 'shock' ? (d < 0 ? 0 : 6) : 0)}L${d + 11} ${-234 - (mood === 'worry' || mood === 'shock' ? (d < 0 ? 6 : 0) : 0)}`} stroke="#8a5a2c" strokeWidth={5} />
      ))}
      {fold ? (
        <path d="M-60 -96Q-20 -64 44 -84M60 -96Q20 -58 -40 -74" stroke={INK} strokeWidth={26} fill="none" />
      ) : null}
      {fold ? <path d="M-60 -96Q-20 -64 44 -84M60 -96Q20 -58 -40 -74" stroke="#e9b878" strokeWidth={16} fill="none" /> : null}
      {(point > 0 || hold) && !fold && (
        <g>
          <path d={`M${46 * m} -116Q${mix(80 * m, (46 * m + hx) / 2, point)} ${mix(-100, (hy - 116) / 2 + 8, point)} ${hx} ${hy}`} stroke={INK} strokeWidth={27} fill="none" />
          <path d={`M${46 * m} -116Q${mix(80 * m, (46 * m + hx) / 2, point)} ${mix(-100, (hy - 116) / 2 + 8, point)} ${hx} ${hy}`} stroke="#e9b878" strokeWidth={17} fill="none" />
          <circle cx={hx} cy={hy} r={14} fill="#f2c88d" stroke={INK} strokeWidth={4.6} />
          {hold && <g transform={`translate(${hx} ${hy})`}>{hold}</g>}
        </g>
      )}
    </g>
  );
};
/** Asch's two cards, drawn on the white board: the standard is 8 long, the others 6.25, 8 and 6.75, on one baseline */
export const LEN = [6.25, 8, 6.75];
export const UNIT = 31;
export const lineX = [990, 1070, 1150];
export const Cards: React.FC<{t: number; a: number; good?: number; bad?: number}> = ({t, a, good = 0, bad = 0}) => {
  const y = 612,
    w = 12,
    g = (i: number) => pr(t, a + i * 0.28, a + i * 0.28 + 0.4, eo);
  return (
    <g strokeLinecap="butt">
      <path d="M905 330V642" stroke="#c9bba6" strokeWidth={4} strokeDasharray="12 10" opacity={g(0)} />
      {good > 0 && <rect x={lineX[1] - 30} y={y - 8 * UNIT - 16} width={60} height={8 * UNIT + 32} rx={14} fill="#8fd0f2" opacity={0.6 * good} />}
      {bad > 0 && <rect x={lineX[0] - 30} y={y - LEN[0] * UNIT - 16} width={60} height={LEN[0] * UNIT + 32} rx={14} fill="#ff9a86" opacity={0.65 * bad} />}
      <path d={`M790 ${y}V${y - 8 * UNIT * g(0)}`} stroke={NAVY} strokeWidth={w} />
      {LEN.map((l, i) => (
        <g key={i}>
          <path d={`M${lineX[i]} ${y}V${y - l * UNIT * g(i + 1)}`} stroke={NAVY} strokeWidth={w} />
          <Txt x={lineX[i]} y={y + 40} s={32} c={NAVY} o={g(i + 1)}>
            {i + 1}
          </Txt>
        </g>
      ))}
    </g>
  );
};
/** one hundred answers as small lamps: the first `bad` of them are wrong */
export const Lamps: React.FC<{t: number; a: number; x: number; y: number; d?: number; bad?: number; glow?: number}> = ({t, a, x, y, d = 30, bad = 0, glow = 0}) => (
  <g>
    <rect x={x - d} y={y - d} width={d * 21} height={d * 6.5} rx={d * 0.6} fill="#fffdf6" stroke={INK} strokeWidth={6} opacity={pr(t, a - 0.1, a + 0.2)} />
    {[...Array(100)].map((_, i) => {
      const c = i % 20,
        r = Math.floor(i / 20),
        p = popIn(t, a + (c + r) * 0.018, 0.3),
        w = i < bad,
        X = x + c * d,
        Y = y + r * d * 1.12;
      return p <= 0 ? null : (
        <g key={i} transform={`translate(${X} ${Y}) scale(${p})`}>
          {glow > 0 && !w && <circle r={d * 0.62} fill="#7cc8ff" opacity={0.5 * glow * (0.6 + 0.4 * sn(t, 1.6, i * 0.07))} />}
          <circle r={d * 0.4} fill={w ? '#f0644c' : '#3f9be0'} stroke={w ? '#8e2c1e' : '#1f5c8f'} strokeWidth={3} />
          <ellipse cx={-d * 0.12} cy={-d * 0.15} rx={d * 0.13} ry={d * 0.08} fill="#fff" opacity={0.85} />
        </g>
      );
    })}
  </g>
);

/* ------------------------------------------------ animals and big things ------------------------------------------------ */
/** a leopard walking to the right; go = how far it has walked */
export const Leopard: React.FC<{t: number; x: number; y: number; k?: number; go?: number; lookBack?: number; flip?: boolean; shake?: number}> = ({t, x, y, k = 1, go = 0, lookBack = 0, flip, shake = 0}) => {
  const s = (ph: number) => Math.sin(go * 0.045 + ph) * (go ? 24 : 0),
    leg = (px: number, ph: number, c: string) => (
      <g transform={`translate(${px} -78) rotate(${s(ph)})`}>
        <path d="M-15 -10L-12 62Q-12 78 2 78H20Q24 66 12 62L16 -10Z" fill={c} stroke={INK} strokeWidth={5} />
      </g>
    );
  const spots = [[-92, -138], [-66, -118], [-40, -142], [-14, -120], [14, -142], [42, -122], [68, -140], [-76, -96], [-28, -96], [24, -98], [58, -100]];
  return (
    <g transform={`translate(${x} ${y - Math.abs(Math.sin(go * 0.045)) * 5}) scale(${flip ? -k : k} ${k})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse rx={150} ry={12} cy={2} fill={INK} opacity={0.2} />
      <path d={`M-116 -120Q-190 -110 -196 -170Q-200 -210 ${-168 + sn(t, 1.6) * 12} -214`} stroke={INK} strokeWidth={27} fill="none" />
      <path d={`M-116 -120Q-190 -110 -196 -170Q-200 -210 ${-168 + sn(t, 1.6) * 12} -214`} stroke="#f3b651" strokeWidth={17} fill="none" />
      {leg(-84, 0, '#dc9a3c')}
      {leg(70, 3.1, '#dc9a3c')}
      <path d="M-126 -96Q-134 -160 -70 -168Q20 -180 92 -160Q118 -140 106 -96Q90 -68 0 -72Q-104 -66 -126 -96Z" fill="#f6bf5d" stroke={INK} strokeWidth={5.6} />
      <path d="M-100 -82Q0 -64 92 -84Q60 -70 0 -72Q-80 -68 -100 -82Z" fill="#fff1d2" />
      {spots.map(([a, b], i) => (
        <path key={i} d={`M${a - 9} ${b}q3 -10 11 -8q9 3 6 11q-5 8 -13 4`} stroke="#7a4a1c" strokeWidth={5.6} fill="none" />
      ))}
      {leg(-108, 3.1, '#f6bf5d')}
      {leg(94, 0, '#f6bf5d')}
      <g transform={`translate(120 -176) rotate(${shake}) scale(${mix(1, -1, lookBack)} 1)`}>
        <path d="M-46 -34Q-50 -66 -28 -62L-16 -46H20L34 -60Q54 -62 46 -32Q60 8 24 28Q0 38 -26 26Q-58 8 -46 -34Z" fill="#f6bf5d" stroke={INK} strokeWidth={5.6} />
        <ellipse cx={8} cy={14} rx={24} ry={15} fill="#fff1d2" />
        <path d="M0 5H16L8 13Z" fill="#7a3b2a" stroke={INK} strokeWidth={3} />
        <path d="M8 13Q4 22 -6 19M8 13Q12 22 22 19" stroke={INK} strokeWidth={4} fill="none" />
        {[-14, 26].map((d) => (
          <g key={d}>
            <ellipse cx={d} cy={-14} rx={9} ry={10} fill="#fffbe8" stroke={INK} strokeWidth={3} />
            <circle cx={d + 3} cy={-13} r={4.6} fill={INK} />
            <path d={`M${d - 9} -28L${d + 9} -28`} stroke={INK} strokeWidth={4.4} />
          </g>
        ))}
        <path d="M-30 -38q4 -6 9 -2M36 -36q-5 -6 -9 -1M2 -40q3 -6 8 0" stroke="#7a4a1c" strokeWidth={5} fill="none" />
      </g>
    </g>
  );
};
/** a polite crocodile, standing up, with a towel */
export const Croc: React.FC<{t: number; x: number; y: number; k?: number; rub?: number; folded?: number}> = ({t, x, y, k = 1, rub = 0, folded = 0}) => {
  const r = Math.sin(t * 9) * 26 * rub;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round" stroke="#27512e" strokeWidth={6}>
      <path d={`M-40 -20Q-150 6 -210 ${-30 + sn(t, 1.4) * 14}Q-140 -50 -56 -96Z`} fill="#6fb868" />
      <path d="M-46 0Q-66 -8 -44 -34L-10 -30V0ZM46 0Q66 -8 44 -34L10 -30V0Z" fill="#5da657" />
      <path d="M-62 -40Q-82 -160 -44 -232H44Q82 -160 62 -40Q0 -4 -62 -40Z" fill="#79c270" />
      <path d="M-34 -36Q-50 -140 -26 -214H26Q50 -140 34 -36Q0 -16 -34 -36Z" fill="#e2f2bf" stroke="none" />
      <path d="M-28 -70H28M-34 -104H34M-36 -138H36M-32 -172H32" stroke="#b9d695" strokeWidth={5} />
      <g transform={`rotate(${sn(t, 2.2) * 3} 0 -240)`}>
        <path d="M-52 -226Q-62 -300 -18 -312Q20 -318 40 -290L150 -276Q176 -262 160 -244Q100 -224 30 -220Q-30 -206 -52 -226Z" fill="#79c270" />
        <path d="M40 -248Q100 -246 160 -258" stroke="#27512e" strokeWidth={5} fill="none" />
        <path d="M66 -248l6 12l8 -12M96 -249l6 12l8 -13M124 -253l6 11l8 -13" fill="#fff" strokeWidth={3} />
        <circle cx={148} cy={-270} r={4} fill="#27512e" stroke="none" />
        <circle cx={-4} cy={-308} r={24} fill="#79c270" />
        <circle cx={-2} cy={-308} r={15} fill="#fff" strokeWidth={4} />
        <circle cx={4} cy={-306} r={7} fill="#1c3320" stroke="none" />
        <path d="M-22 -334Q-4 -344 16 -334" fill="none" strokeWidth={6} />
      </g>
      {folded < 0.5 ? (
        <g>
          <path d={`M-104 ${-190 + r}Q0 ${-120 - r * 0.3} 104 ${-196 - r}L118 ${-154 - r}Q0 ${-78 - r * 0.3} -112 ${-148 + r}Z`} fill="#fff" stroke={INK} strokeWidth={5} />
          <path d={`M-94 ${-166 + r}Q0 ${-96 - r * 0.3} 102 ${-170 - r}`} stroke={CORAL} strokeWidth={8} fill="none" />
        </g>
      ) : (
        <g transform="translate(66 -120)">
          <path d="M-46 -14H46V26H-46Z" fill="#fff" stroke={INK} strokeWidth={5} />
          <path d="M-46 0H46M-46 14H46" stroke={CORAL} strokeWidth={6} />
        </g>
      )}
      <path d={folded < 0.5 ? `M-60 -196Q-100 -190 -102 ${-172 + r}` : 'M-60 -196Q-60 -120 26 -106'} fill="none" strokeWidth={30} />
      <path d={folded < 0.5 ? `M-60 -196Q-100 -190 -102 ${-172 + r}` : 'M-60 -196Q-60 -120 26 -106'} fill="none" stroke="#79c270" strokeWidth={19} />
      <path d={folded < 0.5 ? `M60 -196Q104 -200 108 ${-178 - r}` : 'M60 -196Q124 -150 104 -100'} fill="none" strokeWidth={30} />
      <path d={folded < 0.5 ? `M60 -196Q104 -200 108 ${-178 - r}` : 'M60 -196Q124 -150 104 -100'} fill="none" stroke="#79c270" strokeWidth={19} />
    </g>
  );
};
/** the balloon nobody needed: a tomato as big as a hotel. air = 1 full, 0 empty */
export const Balloon: React.FC<{t: number; x: number; y: number; k?: number; air?: number; still?: boolean}> = ({t, x, y, k = 1, air = 1, still}) => {
  const w = mix(0.45, 1, air),
    h = mix(0.5, 1, air),
    s = still ? 0 : 1;
  return (
    <g transform={`translate(${x + sn(t, 5) * 10 * s} ${y + sn(t, 3.7) * 9 * s}) rotate(${sn(t, 6) * 2.5 * s + (1 - air) * 14}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-46 190L-34 268M46 190L34 268M0 200V268" stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 200) scale(${w} ${h}) translate(0 -200)`}>
        <path d="M-40 200Q-196 120 -196 -10Q-190 -160 0 -166Q190 -160 196 -10Q196 120 40 200Q0 214 -40 200Z" fill="url(#gTom)" stroke="#7e2419" strokeWidth={8} />
        <path d="M-70 -150Q-150 0 -36 196M70 -150Q150 0 36 196M0 -164V204" stroke="#b8332a" strokeWidth={6} fill="none" opacity={0.7} />
        <path d="M-140 -70Q-150 -20 -136 30" stroke="#ffd0bd" strokeWidth={20} fill="none" opacity={0.85} />
        <path d="M0 -158Q-34 -206 -92 -184Q-60 -150 -84 -112Q-30 -116 0 -142Q34 -112 86 -116Q60 -150 94 -186Q36 -208 0 -158Z" fill="#6cb85c" stroke="#2f6a34" strokeWidth={7} />
      </g>
      <path d="M-44 266H44L36 322H-36Z" fill="#d9a25e" stroke={INK} strokeWidth={6} />
      <path d="M-40 284H40M-38 302H38" stroke="#a8733c" strokeWidth={5} />
    </g>
  );
};
/** a white sleeve from shoulder to hand, with an elbow, a cuff and a fist */
export const Sleeve: React.FC<{x: number; y: number; hx: number; hy: number; ex: number; ey: number; w?: number}> = ({x, y, hx, hy, ex, ey, w = 46}) => {
  const n = Math.hypot(hx - ex, hy - ey) || 1,
    ux = (hx - ex) / n,
    uy = (hy - ey) / n,
    d = `M${x} ${y}Q${mix(x, ex, 0.9)} ${mix(y, ey, 0.9)} ${ex} ${ey}L${hx - ux * w * 0.5} ${hy - uy * w * 0.5}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#4c5a78" strokeWidth={w + 12} />
      <path d={d} stroke="#fff" strokeWidth={w} />
      <circle cx={hx} cy={hy} r={w * 0.44} fill="#d08a58" stroke={INK} strokeWidth={5} />
    </g>
  );
};
/** three kitchen helpers behind the counter: tall hats, a forehead and two eyes */
export const Helper: React.FC<{t: number; x: number; y: number; k?: number; up?: number; hat?: number; lx?: number; band?: string; sly?: boolean; seed?: number}> = ({t, x, y, k = 1, up = 1, hat = 1, lx = 0, band = CORAL, sly, seed = 0}) => (
  <g transform={`translate(${x} ${y + (1 - up) * 230 * k}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-100 40V0Q-96 -52 -40 -62H40Q96 -52 100 0V40Z" fill="#fff" stroke="#4c5a78" strokeWidth={6} />
    <path d="M-22 -64L0 -36L22 -64Z" fill={band} stroke="#4c5a78" strokeWidth={5} />
    <path d="M-52 -100Q-58 -178 0 -180Q58 -178 52 -100Q44 -56 0 -54Q-44 -56 -52 -100Z" fill="#d08a58" stroke={INK} strokeWidth={5.4} />
    <path d="M-54 -122Q-60 -182 0 -186Q60 -182 54 -122Q50 -150 30 -154H-30Q-50 -150 -54 -122Z" fill="#2b2624" />
    {[-19, 19].map((d) => (
      <g key={d} transform={`translate(${d} -112)`}>
        {blink(t, seed) > 0.5 ? (
          <path d="M-9 0Q0 7 9 0" stroke={D} strokeWidth={5} fill="none" />
        ) : (
          <>
            <ellipse rx={10.5} ry={12.5} fill="#fffaf2" />
            <circle cx={lx * 4.6} r={7} fill={D} />
            <path d="M-10.5 -4Q-7 -13 0 -13Q7 -13 10.5 -4" stroke={D} strokeWidth={4.6} fill="none" />
          </>
        )}
        <path d={`M-12 ${-22 + (sly && d < 0 ? -2 : 0)}Q0 -29 12 ${-22 + (sly && d > 0 ? -2 : 0)}`} stroke="#2b2624" strokeWidth={5.6} fill="none" />
      </g>
    ))}
    <path d="M-10 -76Q0 -69 10 -76" stroke={D} strokeWidth={4.4} fill="none" />
    <g transform={`translate(0 ${-(1 - hat) * 210}) rotate(${(1 - hat) * 30} 0 -160)`} opacity={cl(hat * 4)}>
      <path d="M-58 -146Q-60 -168 -54 -172Q-92 -240 -50 -262Q-24 -294 6 -272Q46 -292 62 -256Q88 -232 54 -172Q60 -168 58 -146Q0 -132 -58 -146Z" fill="#fff" stroke="#4c5a78" strokeWidth={6} />
      <path d="M-54 -172Q0 -158 54 -172M-22 -176V-226M12 -174V-232" stroke="#c4cede" strokeWidth={5} fill="none" />
      <path d="M-57 -152Q0 -138 57 -152" stroke={band} strokeWidth={8} fill="none" />
    </g>
  </g>
);
/** a notebook lying open. page 0..n turns; line = text being written on it */
export const Notebook: React.FC<{t: number; x: number; y: number; k?: number; turn?: number; text?: string; write?: number; spider?: boolean}> = ({t, x, y, k = 1, turn = 0, text, write = 0, spider}) => {
  const f = turn % 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-300 -150Q-150 -186 0 -150Q150 -186 300 -150V168Q150 136 0 170Q-150 136 -300 168Z" fill="#b24a36" stroke={INK} strokeWidth={7} />
      <path d="M-282 -156Q-140 -190 0 -156V150Q-140 118 -282 150Z" fill="#fffdf4" stroke={INK} strokeWidth={5} />
      <path d="M282 -156Q140 -190 0 -156V150Q140 118 282 150Z" fill="#fffdf4" stroke={INK} strokeWidth={5} />
      {[-90, -40, 10, 60].map((q) => (
        <path key={q} d={`M-252 ${q - 6}Q-140 ${q - 32} -30 ${q - 6}M252 ${q - 6}Q140 ${q - 32} 30 ${q - 6}`} stroke="#cfe0ee" strokeWidth={4} fill="none" />
      ))}
      {f > 0 && <path d={`M0 -156Q${Math.cos(f * Math.PI) * 140} ${-190 - Math.sin(f * Math.PI) * 60} ${Math.cos(f * Math.PI) * 282} ${-156 - Math.sin(f * Math.PI) * 70}V${150 - Math.sin(f * Math.PI) * 70}Q${Math.cos(f * Math.PI) * 140} ${118 - Math.sin(f * Math.PI) * 60} 0 150Z`} fill="#fff" stroke={INK} strokeWidth={5} />}
      {text && (
        <g>
          <clipPath id="nbw">
            <rect x={24} y={-140} width={256 * cl(write)} height={280} />
          </clipPath>
          <g clipPath="url(#nbw)" transform="skewY(-3)">
            {text.split('|').map((s, i) => (
              <Txt key={i} x={36} y={-48 + i * 62} s={39} c={NAVY} anchor="start">
                {s}
              </Txt>
            ))}
          </g>
        </g>
      )}
      {spider && (
        <g transform={`translate(${-150 + sn(t, 3) * 30} ${-10 + sn(t, 2.1) * 34})`} stroke={INK} strokeWidth={4.4} fill="none">
          <path d={`M0 -20V${-150 - sn(t, 2.1) * 34}`} strokeWidth={2.4} opacity={0.6} />
          {[-1, 1].map((d) => (
            <path key={d} d={`M${d * 10} -4Q${d * 28} -20 ${d * 34} 0M${d * 12} 2Q${d * 30} -4 ${d * 34} 16M${d * 10} 8Q${d * 24} 10 ${d * 26} 28`} />
          ))}
          <circle r={17} fill="#6b5b8a" />
          <circle cx={-6} cy={-2} r={4.6} fill="#fff" strokeWidth={2} />
          <circle cx={6} cy={-2} r={4.6} fill="#fff" strokeWidth={2} />
        </g>
      )}
    </g>
  );
};
/** a painted wooden sign or tag on a string, used for prices of nothing at all */
export const Dome: React.FC<{x: number; y: number; r: number; o: number}> = ({x, y, r, o}) => <Glow x={x} y={y} r={r} c="#fff3c4" o={o} />;
/** a soft white burst, for a cut between two places */
export const Flash: React.FC<{t: number; a: number; d?: number; c?: string}> = ({t, a, d = 0.45, c = '#ffffff'}) => {
  const p = (t - a) / d;
  return p < -0.3 || p > 1 ? null : <rect width={1920} height={1080} fill={c} opacity={p < 0 ? 1 + p / 0.3 : 1 - eio(cl(p))} />;
};
/** cut from one shot to the next inside a scene: shows only the shot whose time it is */
export const Shot: React.FC<{t: number; a?: number; b?: number; children: () => React.ReactNode}> = ({t, a = -1e9, b = 1e9, children}) => (t >= a && t < b ? <>{children()}</> : null);
export const walk = (t: number, a: number, b: number, x0: number, x1: number) => mix(x0, x1, pr(t, a, b, lin));
export const hop = (t: number, a: number, b: number, h = 30, per = 0.34) => (t < a || t > b ? 0 : Math.abs(Math.sin(((t - a) / per) * Math.PI)) * h);
export {kf, L};
