// The cast, props and sets of this film. People and places are painted (pictures.json); the coin and everything it touches is drawn here so that it can act.
import React from 'react';
import {Glow, Laugh, Motes, Place, Spark, back, blink, cl, eio, eo, fontFamily, kf, makePeople, mix, pr, rnd, sn, Txt as KitTxt, type Mood, type P, type Person, type View} from '@kit';
import list from './tosses.json';

/* ---- the one list of 1,000 tosses: every number in the film is counted from it ---- */
export const TOSS = list.tosses.join('') as string;
export type Side = 'H' | 'T';
export const side = (i: number) => TOSS[i] as Side;
/** heads among the first n tosses */
export const HEADS = (() => {
  const a = [0];
  for (const c of TOSS) a.push(a[a.length - 1] + (c === 'H' ? 1 : 0));
  return a;
})();
/** the tosses that came straight after five heads in a row */
export const AFTER5 = [...TOSS].map((_, i) => i).filter((i) => i >= 5 && TOSS.slice(i - 5, i) === 'HHHHH');

/** the kit's text, without the outline of the thing it is written on */
export const Txt: typeof KitTxt = (p) => (
  <g stroke="none">
    <KitTxt {...p} />
  </g>
);
export const INK = '#2b1a2e';
export const BLUE = '#1f9fe8',
  PINK = '#e3246c',
  NAVY = '#17305c';
export const hue = (s: Side) => (s === 'H' ? BLUE : PINK);
const O = {stroke: INK, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;

/* ---- the family ---- */
const skin = {skin: '#d4935e', brow: '#1c161c', lips: '#8a3434'};
const gran = {skin: '#c48458', brow: '#8f8f96', lips: '#8a3a44'};
/** eyes: middle x, y, half the distance between them; lips: x, y, size (the kit's own mouth sits too high for these faces) */
const PEOPLE = {
  girlsure: {face: [281, 146, 29], ...skin, lipsAt: [286, 190, 0.92]},
  girlshock: {face: [434, 152, 33], ...skin, lipsAt: [434, 204, 1]},
  girlpeer: {face: [493, 156, 19], ...skin, size: 0.96, tilt: 8, lipsAt: [484, 221, 0.7]},
  girlbuild: {face: [498, 150, 19], ...skin, size: 0.96, tilt: 5, lipsAt: [490, 215, 0.7]},
  girljoy: {face: [306, 276, 31], ...skin, tilt: -3, lipsAt: [300, 322, 1]},
  brochew: {face: [250, 160, 29], ...skin, tilt: 2, lipsAt: [254, 211, 0.95]},
  brotheory: {face: [297, 155, 30], ...skin, tilt: -2, lipsAt: [292, 208, 0.95]},
  granguard: {face: [194, 152, 32], ...gran, lipsAt: [194, 203, 0.95]},
  gransneak: {face: [335, 150, 19], ...gran, size: 0.96, tilt: -5, lipsAt: [338, 216, 0.7]},
} satisfies Record<string, Person & {lipsAt: [number, number, number]}>;
export type Who = keyof typeof PEOPLE;
const base = makePeople(Object.fromEntries(Object.entries(PEOPLE).map(([k, p]) => [k, {...p, mouth: false}])) as unknown as Record<Who, Person>, 'girlsure');
export const at = base.at;
const RULER = 1252; // height of girlsure in her picture
const Mouth: React.FC<{mood: Mood; c: string}> = ({mood, c}) =>
  mood === 'shock' ? (
    <ellipse rx={9} ry={12} fill="#6b2230" />
  ) : mood === 'laugh' ? (
    <Laugh x={0} y={-10} w={48} h={26} />
  ) : (
    <path
      d={mood === 'worry' ? 'M-19 3q6.5 -9 13 0t13 0t13 0' : mood === 'sour' ? 'M-15 5Q0 -7 15 5' : mood === 'sly' ? 'M-17 3Q3 12 19 -6' : mood === 'happy2' || mood === 'happy' ? 'M-22 -5Q0 16 22 -5' : 'M-17 -2Q0 9 17 -2'}
      stroke={c}
      strokeWidth={5}
      fill="none"
      strokeLinecap="round"
    />
  );
export const Kid: typeof base.Kid = (p) => {
  const id = (p.id || 'girlsure') as Who,
    f = PEOPLE[id],
    k = p.gh / RULER,
    [ox, oy] = at(id, 0, 0, RULER, 0, 0),
    [mx, my, ms] = f.lipsAt,
    side = ms < 0.8;
  return (
    <g>
      <base.Kid {...p} />
      <g transform={`translate(${p.x} ${p.y}) rotate(${p.a || 0}) scale(${p.flip ? -k : k} ${k * (1 + sn(p.t, 2.8, p.seed ?? 0.5) * 0.003)}) translate(${ox} ${oy})`} opacity={p.o ?? 1}>
        {(side ? [id === 'gransneak' ? 1 : -1] : [-1, 1]).map((d) => (
          <ellipse key={d} cx={f.face[0] + d * (f.face[2] + 15)} cy={(f.face[1] + my) / 2 + 6} rx={11} ry={7} fill="#f0584a" opacity={0.32} />
        ))}
        <g transform={`translate(${mx} ${my}) rotate(${'tilt' in f ? f.tilt : 0}) scale(${ms})`}>
          <Mouth mood={p.mood || 'calm'} c={f.lips} />
        </g>
      </g>
    </g>
  );
};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** 0..1..0: a hump between a and b */
export const hump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
/** the shadow under anything that stands */
export const Sh: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.24}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#4a3358" opacity={o} />;

/** a painted place with the action pinned to it, so that feet never slide */
export const Stage: React.FC<{id: string; v: View; children?: any; op?: number}> = ({id, v, children, op}) => (
  <Place id={id} v={v} d={1} op={op}>
    {children}
  </Place>
);
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; c?: string; children: any}> = ({id, x, y, p, c = '#ffd45e', children}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />
    </g>
  );

/** colours for the shaded things; one in every scene */
export const Paint: React.FC = () => {
  const L = (id: string, s: [number, string][], h = false) => (
    <linearGradient id={id} x1="0" y1="0" x2={h ? '1' : '0'} y2={h ? '0' : '1'}>
      {s.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </linearGradient>
  );
  const R = (id: string, s: [number, string][]) => (
    <radialGradient id={id} cx=".36" cy=".28" r=".85">
      {s.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </radialGradient>
  );
  return (
    <defs>
      {R('gH', [[0, '#a5e2ff'], [0.45, '#35b3f3'], [1, '#1377c9']])}
      {R('gT', [[0, '#ffb0ce'], [0.45, '#f0407f'], [1, '#b8114f']])}
      {R('gGold', [[0, '#fff6c4'], [0.45, '#ffd052'], [1, '#d18c12']])}
      {L('gEdge', [[0, '#fff0ae'], [0.5, '#e6a725'], [1, '#a8690a']])}
      {L('gSteel', [[0, '#ffffff'], [0.35, '#dfe8f0'], [0.6, '#a9b8c8'], [1, '#e8eff5']])}
      {R('gDome', [[0, '#ffffff'], [0.35, '#e6eef5'], [0.72, '#a8bacb'], [1, '#d6e2ec']])}
      {L('gBrass', [[0, '#fff0b4'], [0.5, '#eeb440'], [1, '#a9700f']])}
      {L('gWood', [[0, '#ffdca6'], [0.5, '#eab36c'], [1, '#c0853f']])}
      {L('gSpoon', [[0, '#f6c88a'], [0.55, '#d8964c'], [1, '#a8662a']])}
      {R('gJam', [[0, '#e79a4c'], [0.4, '#a9501c'], [1, '#5f2409']])}
      {L('gCloth', [[0, '#ffffff'], [0.6, '#f3eefb'], [1, '#d9d0ec']])}
      {L('gWhale', [[0, '#7fd0ff'], [0.5, '#3f9ce6'], [1, '#2467b4']])}
      {L('gPastry', [[0, '#ffe09a'], [0.5, '#eeac49'], [1, '#c57a22']])}
      {L('gCard', [[0, '#ffffff'], [1, '#fdf3e2']])}
      {L('gDeck', [[0, '#fffaf0'], [1, '#e9dcc6']])}
      {L('gStone', [[0, '#fffdf6'], [1, '#e2d6c4']])}
      {L('gGlass', [[0, '#ffffff'], [1, '#bfe4f5']])}
    </defs>
  );
};

/* ================= THE COIN ================= */
export type Feel = 'calm' | 'joy' | 'wow' | 'sleep' | 'hm' | 'shy';
/** one side of the coin, facing us */
export const Disc: React.FC<{t: number; r: number; s: Side; feel?: Feel; lx?: number; ly?: number; plain?: boolean; seed?: number; mark?: boolean}> = ({t, r, s, feel = 'calm', lx = 0, ly = 0, plain, seed = 1, mark = true}) => {
  const k = r / 100,
    shut = feel === 'sleep' ? 1 : feel === 'joy' ? 1 : blink(t, seed),
    big = feel === 'wow' ? 1.3 : 1;
  return (
    <g transform={`scale(${k})`} {...O}>
      <circle r={98} fill="url(#gGold)" strokeWidth={5.5} />
      {[...Array(30)].map((_, i) => (
        <path key={i} d="M0 -96V-87" stroke="#b87d10" strokeWidth={3} transform={`rotate(${i * 12})`} />
      ))}
      <circle r={81} fill={s === 'H' ? 'url(#gH)' : 'url(#gT)'} stroke={s === 'H' ? '#0f5f9f' : '#8f0c3f'} strokeWidth={4} />
      <circle r={72} fill="none" stroke="#fff" strokeWidth={2.4} strokeDasharray="1 9" opacity={0.75} />
      <path d="M-70 -22A74 74 0 0 1 -14 -72" stroke="#fff" strokeWidth={9} fill="none" opacity={0.6} />
      {mark && (
        <text textAnchor="middle" y={plain ? 38 : -20} fontFamily={fontFamily} fontWeight={800} fontSize={plain ? 108 : 52} fill="#fff" stroke={s === 'H' ? '#0f5f9f' : '#8f0c3f'} strokeWidth={plain ? 9 : 6} paintOrder="stroke">
          {s}
        </text>
      )}
      {!plain && (
        <g transform="translate(0 14)">
          {[-24, 24].map((d) =>
            shut > 0.6 ? (
              <path key={d} d={feel === 'joy' ? `M${d - 11} 3Q${d} -13 ${d + 11} 3` : `M${d - 11} -1Q${d} 9 ${d + 11} -1`} strokeWidth={6} fill="none" />
            ) : (
              <g key={d}>
                <ellipse cx={d} cy={0} rx={13.5 * big} ry={16 * big} fill="#fff" strokeWidth={3} />
                <circle cx={d + lx * 5} cy={1 + ly * 6} r={8 * (feel === 'wow' ? 0.8 : 1)} fill={INK} stroke="none" />
                <circle cx={d + lx * 5 + 3} cy={-3 + ly * 6} r={2.8} fill="#fff" stroke="none" />
              </g>
            ),
          )}
          {feel === 'hm' && <path d="M12 -26Q24 -36 37 -27M-36 -20L-13 -21" strokeWidth={5.5} fill="none" />}
          <ellipse cx={-47} cy={20} rx={10} ry={6} fill="#fff" opacity={0.4} stroke="none" />
          <ellipse cx={47} cy={20} rx={10} ry={6} fill="#fff" opacity={0.4} stroke="none" />
          {feel === 'wow' ? (
            <ellipse cy={33} rx={8} ry={10} fill={INK} stroke="none" />
          ) : feel === 'joy' ? (
            <path d="M-20 21Q0 50 20 21Z" fill="#7c1f3a" strokeWidth={4} />
          ) : feel === 'hm' ? (
            <path d="M-11 31Q2 25 12 31" strokeWidth={5.5} fill="none" />
          ) : feel === 'sleep' ? (
            <ellipse cy={30} rx={6} ry={4.5} fill={INK} stroke="none" />
          ) : (
            <path d="M-16 23Q0 39 16 23" strokeWidth={5.5} fill="none" />
          )}
        </g>
      )}
    </g>
  );
};
/** a coin turning over in the air. ang 0 = heads towards us, 180 = tails */
export const Spin: React.FC<{t: number; x: number; y: number; r: number; ang: number; a?: number; plain?: boolean; feel?: Feel; o?: number}> = ({t, x, y, r, ang, a = 0, plain, feel = 'joy', o = 1}) => {
  const g = (ang * Math.PI) / 180,
    c = Math.cos(g),
    ry = Math.max(0.035, Math.abs(c)),
    th = r * 0.15 * Math.abs(Math.sin(g)) * (Math.sin(g) * c > 0 ? 1 : -1);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <ellipse cy={th} rx={r * 0.98} ry={r * 0.98 * ry} fill="url(#gEdge)" stroke={INK} strokeWidth={r * 0.055} />
      <rect x={-r * 0.98} y={Math.min(0, th)} width={r * 1.96} height={Math.abs(th)} fill="url(#gEdge)" />
      <path d={`M${-r * 0.98} 0V${th}M${r * 0.98} 0V${th}`} stroke={INK} strokeWidth={r * 0.055} />
      <g transform={`scale(1 ${ry})`}>
        <Disc t={t} r={r} s={c >= 0 ? 'H' : 'T'} plain={plain} feel={feel} />
      </g>
    </g>
  );
};
export type Arms = 'down' | 'hat' | 'shrug' | 'up' | 'hip' | 'wave' | 'hold' | 'point';
const Glove: React.FC<{x: number; y: number; d: number; a?: number}> = ({x, y, d, a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${d} 1) rotate(${a})`} fill="#fff" stroke={INK} strokeWidth={3.6} strokeLinejoin="round">
    <ellipse cx={-3} cy={-11} rx={6} ry={9} transform="rotate(-28)" />
    <rect x={-6} y={-12} width={26} height={11} rx={5.5} />
    <rect x={-6} y={-3} width={28} height={11} rx={5.5} />
    <circle r={13} />
    <path d="M4 -7Q9 0 5 7" fill="none" strokeWidth={2.6} />
  </g>
);
/** the star of the film. x, y = the ground between its shoes; r = how big. It has a hat, good manners and no memory */
export const CoinGuy: React.FC<{
  t: number; x: number; y: number; r?: number; s?: Side; feel?: Feel; arms?: Arms; lx?: number; ly?: number; go?: number; bow?: number; a?: number; hat?: boolean; flip?: boolean; up?: number; bag?: boolean; o?: number; sq?: number; seed?: number;
}> = ({t, x, y, r = 80, s = 'H', feel = 'calm', arms = 'down', lx = 0, ly = 0, go = 0, bow = 0, a = 0, hat = true, flip, up = 0, bag, o = 1, sq = 0, seed = 1}) => {
  if (r <= 1 || o <= 0) return null;
  const ph = t * 2.2 * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 9 * go + (1 - go) * (1 + sn(t, 2.4, seed * 0.3)) * 2,
    cy = -152 - bob - up,
    foot = (d: number) => {
      const q = ph + (d > 0 ? Math.PI : 0);
      return [d * 30 + Math.sin(q) * 34 * go, -Math.max(0, Math.cos(q)) * 24 * go - up * 0.92] as const;
    };
  const hand = (d: number): [number, number, number] => {
    const w = Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 18 * go;
    if (arms === 'hat' && d > 0) return [70 + sn(t, 1.5) * 4, cy - 134 + sn(t, 1.5) * 6, -60];
    if (arms === 'wave' && d > 0) return [146 + sn(t, 0.5) * 12, cy - 84, -70 + sn(t, 0.5) * 24];
    if (arms === 'shrug') return [d * 146, cy - 30 + sn(t, 2) * 4, -40];
    if (arms === 'up') return [d * (112 + sn(t, 0.6, d * 0.2) * 5), cy - 118, -70];
    if (arms === 'hip') return [d * 88, cy + 66, 140];
    if (arms === 'hold') return [d * 62, cy + 92, 170];
    if (arms === 'point' && d > 0) return [158, cy - 6, 0];
    return [d * 118 + w, cy + 74, 70];
  };
  const tip = arms === 'hat' ? 1 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${((flip ? -1 : 1) * r) / 100} ${r / 100})`} opacity={cl(o)}>
      {up < 200 && <ellipse cy={3} rx={74 - up * 0.2} ry={10} fill="#4a3358" opacity={0.25} />}
      {[-1, 1].map((d) => {
        const [fx, fy] = foot(d);
        return (
          <g key={d} {...O}>
            <path d={`M${d * 28} ${cy + 88}Q${d * 34 + fx * 0.2} ${(cy + 88 + fy) / 2} ${fx} ${fy - 14}`} strokeWidth={15} fill="none" />
            <path d={`M${d * 28} ${cy + 88}Q${d * 34 + fx * 0.2} ${(cy + 88 + fy) / 2} ${fx} ${fy - 14}`} stroke="#ffd052" strokeWidth={7} fill="none" />
            <path d={`M${fx - 18} ${fy}Q${fx - 20} ${fy - 24} ${fx + 2} ${fy - 24}Q${fx + 32} ${fy - 20} ${fx + 32} ${fy}Z`} fill="#fff" strokeWidth={4.5} />
            <path d={`M${fx - 18} ${fy - 2}H${fx + 32}`} stroke={hue(s)} strokeWidth={5} />
          </g>
        );
      })}
      <g transform={`rotate(${bow * 34} 0 ${cy + 88}) translate(0 ${cy}) scale(${1 + sq * 0.12} ${1 - sq * 0.12})`}>
        <g transform={`translate(0 ${-cy})`}>
          {[-1, 1].map((d) => {
            const [hx, hy, ha] = hand(d),
              mx = d * mix(104, 132, arms === 'hip' ? 1 : 0.5),
              my = arms === 'hip' ? cy + 26 : (cy + 8 + hy) / 2 + (hy < cy ? 26 : 0),
              path = `M${d * 90} ${cy + 14}Q${mx} ${my} ${hx} ${hy}`;
            return (
              <g key={d}>
                <path d={path} stroke={INK} strokeWidth={15} fill="none" strokeLinecap="round" />
                <path d={path} stroke="#ffd052" strokeWidth={7} fill="none" strokeLinecap="round" />
                <Glove x={hx} y={hy} d={d} a={ha} />
                {bag && d < 0 && (
                  <g transform={`translate(${hx} ${hy + 12}) rotate(${sn(t, 1.1) * 5 * go})`} {...O} strokeWidth={4}>
                    <path d="M-16 4Q-16 -10 0 -10Q16 -10 16 4" fill="none" strokeWidth={6} />
                    <rect x={-44} y={2} width={88} height={60} rx={10} fill="#f7a14a" />
                    <path d="M-26 2V62M26 2V62" stroke="#a85c14" strokeWidth={7} />
                    <circle cy={32} r={8} fill="url(#gBrass)" strokeWidth={3} />
                  </g>
                )}
              </g>
            );
          })}
        </g>
        <Disc t={t} r={100} s={s} feel={feel} lx={lx} ly={ly} seed={seed} />
        {hat && (
          <g transform={`translate(${tip * 62} ${-88 - tip * 40 + sn(t, 1.5) * 6 * tip}) rotate(${tip * 28 - 5})`} {...O} strokeWidth={5}>
            <ellipse cy={2} rx={64} ry={13} fill="#ffeebc" />
            <path d="M-39 0V-34Q0 -44 39 -34V0Q0 10 -39 0Z" fill="#fff4cf" />
            <path d="M-39 -2V-17Q0 -7 39 -17V-2Q0 9 -39 -2Z" fill={hue(s)} strokeWidth={3.4} />
          </g>
        )}
      </g>
      {feel === 'sleep' &&
        [0, 1, 2].map((i) => {
          const q = (t * 0.4 + i / 3) % 1;
          return (
            <Txt key={i} x={86 + q * 60} y={cy - 70 - q * 90} s={26 + q * 34} o={Math.sin(q * Math.PI)} c={NAVY}>
              z
            </Txt>
          );
        })}
    </g>
  );
};
/** one coin of a big crowd: only a disc, two eyes and feet */
export const Mini: React.FC<{x: number; y: number; r: number; s: Side; eyes?: boolean; letter?: boolean; o?: number; glow?: number}> = ({x, y, r, s, eyes = true, letter, o = 1, glow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 10})`} opacity={o}>
    <ellipse cy={10.6} rx={8} ry={1.7} fill="#4a3358" opacity={0.25} />
    {glow > 0 && <circle r={17} fill="#fff6b0" opacity={0.85 * glow} />}
    <circle r={10} fill="#ffd052" stroke={INK} strokeWidth={1.1} />
    <circle r={7.7} fill={s === 'H' ? '#2fa9ef' : '#ec3a7b'} />
    <path d="M-5.6 -2.4A6.2 6.2 0 0 1 -1 -6" stroke="#fff" strokeWidth={1.3} fill="none" opacity={0.7} strokeLinecap="round" />
    {letter ? (
      <text textAnchor="middle" y={3.9} fontFamily={fontFamily} fontWeight={800} fontSize={11} fill="#fff">
        {s}
      </text>
    ) : (
      eyes && (
        <g fill={INK}>
          <circle cx={-2.6} cy={0.4} r={1.35} />
          <circle cx={2.6} cy={0.4} r={1.35} />
          <path d="M-2 3.4Q0 5 2 3.4" stroke={INK} strokeWidth={0.9} fill="none" strokeLinecap="round" />
        </g>
      )
    )}
  </g>
);

/* ================= LUNCH ================= */
/** the long lunch table, seen from the front: put people before it, plates after it */
export const Table: React.FC<{x?: number; y?: number; w?: number}> = ({x = 960, y = 830, w = 1180}) => {
  const n = 9,
    h = w / 2;
  let d = `M${-h} 0`;
  d += `V210`;
  for (let i = 0; i < n; i++) d += `q${w / n / 2} 46 ${w / n} 0`;
  d += `V0`;
  return (
    <g transform={`translate(${x} ${y})`} {...O} strokeWidth={5}>
      <path d={d + 'Z'} fill="url(#gCloth)" />
      {[...Array(n - 1)].map((_, i) => (
        <path key={i} d={`M${-h + ((i + 1) * w) / n} 62q${(i % 2 ? 1 : -1) * 9} 70 0 150`} fill="none" stroke="#c4b6de" strokeWidth={6} />
      ))}
      <path d={`M${-h} 176V194Q0 214 ${h} 194V176Q0 196 ${-h} 176Z`} fill={PINK} opacity={0.85} strokeWidth={0} />
      <ellipse rx={h} ry={58} fill="#fffdfa" />
      <ellipse rx={h - 26} ry={46} fill="none" stroke="#e9dff5" strokeWidth={5} />
    </g>
  );
};
/** the gulab jamun itself */
export const Jam: React.FC<{t: number; x: number; y: number; r?: number; o?: number}> = ({t, x, y, r = 40, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 40})`} opacity={o} {...O} strokeWidth={4.5}>
    <path d="M-52 26Q-40 44 0 44Q42 44 54 26Q30 18 0 18Q-30 18 -52 26Z" fill="#f2a63a" stroke="#a65d10" strokeWidth={3} opacity={0.92} />
    <ellipse rx={41} ry={37} fill="url(#gJam)" />
    <path d="M-34 -16Q-20 -36 6 -34Q-6 -22 -14 -4Q-22 6 -34 -16Z" fill="#fff" opacity={0.55} stroke="none" />
    <path d="M22 -30Q36 -20 37 -2" stroke="#ffcf8e" strokeWidth={5} fill="none" opacity={0.7} />
    <path d="M-4 -40l12 -7M6 -34l13 -2M-10 -33l5 -9" stroke="#6fae3a" strokeWidth={6} />
    <g stroke="none">
      <Spark x={-22} y={-24} r={15 * (0.6 + 0.4 * sn(t, 1.4))} />
    </g>
  </g>
);
/** plate, sweet and steel dome. lid = how high the dome is lifted (px); thread = the quiet clue left by a lilac sari */
export const Dish: React.FC<{t: number; x: number; y: number; s?: number; lid?: number | null; ball?: number; thread?: boolean; drop?: boolean; tilt?: number}> = ({t, x, y, s = 1, lid = null, ball = 1, thread, drop, tilt = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={5}>
    <ellipse cy={18} rx={150} ry={20} fill="#4a3358" opacity={0.18} stroke="none" />
    <ellipse rx={142} ry={27} fill="#fff" />
    <ellipse rx={118} ry={20} fill="#f8f4fd" stroke={PINK} strokeWidth={4} />
    {drop && (
      <g>
        <path d="M-34 4Q-22 -4 -4 2Q10 -4 20 4Q8 12 -8 10Q-26 13 -34 4Z" fill="#f2a63a" stroke="#a65d10" strokeWidth={2.6} />
        <circle cx={46} cy={2} r={5} fill="#f2a63a" stroke="#a65d10" strokeWidth={2.4} />
      </g>
    )}
    {ball > 0 && <Jam t={t} x={0} y={-34} r={44 * ball} />}
    {lid !== null && (
      <g transform={`translate(${tilt * 3} ${-lid}) rotate(${tilt} 110 0)`}>
        <path d="M-116 2Q-120 -118 0 -122Q120 -118 116 2Q0 24 -116 2Z" fill="url(#gDome)" />
        <path d="M-90 -22Q-84 -88 -26 -102" stroke="#fff" strokeWidth={13} fill="none" />
        <path d="M94 -20Q90 -70 58 -92" stroke="#8fa3b6" strokeWidth={6} fill="none" opacity={0.6} />
        <path d="M-124 2Q0 28 124 2V-9Q0 15 -124 -9Z" fill="url(#gSteel)" strokeWidth={4} />
        <rect x={-9} y={-140} width={18} height={20} fill="url(#gSteel)" strokeWidth={4} />
        <circle cy={-150} r={17} fill="url(#gBrass)" />
        <ellipse cx={-6} cy={-156} rx={5} ry={3.6} fill="#fff" stroke="none" />
      </g>
    )}
    {thread && (
      <g>
        <path d="M58 9Q92 16 112 34T154 40" stroke={INK} strokeWidth={9} fill="none" />
        <path d="M58 9Q92 16 112 34T154 40" stroke="#cfa3e6" strokeWidth={5} fill="none" />
        <path d="M150 34l18 1M150 41l20 6M148 46l14 12" stroke="#f0c23c" strokeWidth={4} />
      </g>
    )}
  </g>
);
export const Fork: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={3}>
    <path d="M-7 120V8Q-29 0 -29 -22V-66Q-25.5 -74 -22 -66V-28H-12V-70Q-8.5 -78 -5 -70V-28H5V-70Q8.5 -78 12 -70V-28H22V-66Q25.5 -74 29 -66V-22Q29 0 7 8V120Q0 130 -7 120Z" fill="url(#gSteel)" />
    <path d="M-2 14V112" stroke="#fff" strokeWidth={3.4} />
  </g>
);
/** the paper cup a gulab jamun came in: empty */
export const Cup: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={4}>
    <path d="M-46 -34L-34 0Q0 10 34 0L46 -34Z" fill="#fff" />
    {[-28, -10, 10, 28].map((q) => (
      <path key={q} d={`M${q * 1.25} -31L${q} 3`} stroke="#e6a3bf" strokeWidth={5} />
    ))}
    <ellipse cy={-34} rx={46} ry={10} fill="#fff" />
    <ellipse cy={-33} rx={36} ry={6.5} fill="#e2902c" stroke="#a65d10" strokeWidth={2} />
  </g>
);
/** a page of the wall calendar */
export const Page: React.FC<{t: number; x: number; y: number; s?: number; a?: number; n: number; s1?: Side | null; k?: number; tint?: string; bite?: boolean}> = ({t, x, y, s = 1, a = 0, n, s1 = null, k = 1, tint = NAVY, bite}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * k} ${s * k})`} {...O} strokeWidth={5}>
      <rect x={-86} y={-104} width={184} height={224} rx={16} fill="#4a3358" opacity={0.18} stroke="none" />
      <path d={bite ? 'M-76 -112H76Q92 -112 92 -96V60Q74 62 72 78Q54 78 54 96Q38 96 38 112H-76Q-92 112 -92 96V-96Q-92 -112 -76 -112Z' : 'M-76 -112H76Q92 -112 92 -96V96Q92 112 76 112H-76Q-92 112 -92 96V-96Q-92 -112 -76 -112Z'} fill="url(#gCard)" />
      <path d="M-76 -112H76Q92 -112 92 -96V-58H-92V-96Q-92 -112 -76 -112Z" fill={tint} />
      {[-52, 0, 52].map((q) => (
        <g key={q}>
          <rect x={q - 6} y={-130} width={12} height={34} rx={6} fill="url(#gSteel)" strokeWidth={3.4} />
        </g>
      ))}
      <Txt x={0} y={-66} s={42}>{`DAY ${n}`}</Txt>
      {s1 && (
        <g transform="translate(0 28)">
          <Disc t={t} r={68} s={s1} plain />
        </g>
      )}
    </g>
  );
/** a white card with rounded corners for anything that has to be read */
export const Card: React.FC<{x: number; y: number; w: number; h: number; k?: number; a?: number; c?: string; children?: any}> = ({x, y, w, h, k = 1, a = 0, c = '#fff', children}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}>
      <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={26} fill="#4a3358" opacity={0.2} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={c === '#fff' ? 'url(#gCard)' : c} stroke={INK} strokeWidth={6} />
      {children}
    </g>
  );
/** a fraction that builds itself */
export const Frac: React.FC<{x: number; y: number; s: number; top: any; bot: any; c?: string; k?: number}> = ({x, y, s, top, bot, c = NAVY, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <Txt x={0} y={-s * 0.22} s={s} c={c}>
      {top}
    </Txt>
    <rect x={-s * 0.62} y={-s * 0.05} width={s * 1.24} height={s * 0.12} rx={s * 0.06} fill={c} />
    <Txt x={0} y={s * 0.96} s={s} c={c}>
      {bot}
    </Txt>
  </g>
);
/** a cloud with a thought in it; the trail of bubbles ends at tx, ty */
export const Think: React.FC<{t: number; x: number; y: number; s?: number; k?: number; tx?: number; ty?: number; children?: any}> = ({t, x, y, s = 1, k = 1, tx, ty, children}) =>
  k <= 0 ? null : (
    <g>
      {tx !== undefined &&
        [0.25, 0.52, 0.76].map((q, i) => <circle key={i} cx={mix(tx, x, q * 0.62)} cy={mix(ty!, y, q * 0.62) + sn(t, 1.8, i * 0.2) * 5} r={(9 + i * 8) * s * k} fill="#fffdf8" stroke={INK} strokeWidth={5} />)}
      <g transform={`translate(${x} ${y + sn(t, 3) * 5}) scale(${s * k})`}>
        <path d="M-190 40A76 76 0 0 1 -170 -96A92 92 0 0 1 -34 -152A104 104 0 0 1 126 -124A88 88 0 0 1 206 -6A80 80 0 0 1 152 118A104 104 0 0 1 14 148A104 104 0 0 1 -126 130A72 72 0 0 1 -190 40Z" fill="#fffdf8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-120 100C-76 128 44 128 92 84" stroke="#e4dcf2" strokeWidth={11} fill="none" strokeLinecap="round" />
        {children}
      </g>
    </g>
  );
export const Magnifier: React.FC<{x: number; y: number; r: number; a?: number; id: string; children?: any}> = ({x, y, r, a = 40, id, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${a})`} {...O} strokeWidth={5}>
      <rect x={r * 0.98} y={-r * 0.1} width={r * 0.3} height={r * 0.2} fill="url(#gBrass)" />
      <rect x={r * 1.2} y={-r * 0.15} width={r * 0.95} height={r * 0.3} rx={r * 0.13} fill="url(#gSpoon)" />
    </g>
    <clipPath id={id}>
      <circle r={r} />
    </clipPath>
    <circle r={r} fill="#eefaff" />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle r={r} fill="none" stroke={INK} strokeWidth={r * 0.17} />
    <circle r={r} fill="none" stroke="url(#gBrass)" strokeWidth={r * 0.11} />
    <path d={`M${-r * 0.7} ${-r * 0.3}A${r * 0.78} ${r * 0.78} 0 0 1 ${-r * 0.15} ${-r * 0.74}`} stroke="#fff" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>
);

/* ================= THE PIER FROM 0 TO 1 ================= */
/** where a chance p stands on the pier */
export const PX = (p: number) => 200 + p * 1480;
export const PY = 914;
/** the boardwalk: a number line you can walk on. ticks = how much of the scale has been drawn */
export const Deck: React.FC<{t: number; ticks?: number; nums?: number; half?: number}> = ({ticks = 1, nums = 1, half = 0}) => (
  <g {...O}>
    <path d="M-120 868H2040V930H-120Z" fill="url(#gDeck)" strokeWidth={4} />
    {[...Array(37)].map((_, i) => (
      <path key={i} d={`M${-90 + i * 60} 868L${-104 + i * 61} 930`} stroke="#d3c2a4" strokeWidth={3} />
    ))}
    <rect x={-120} y={930} width={2160} height={46} fill="#fffdf8" strokeWidth={4} />
    <rect x={-120} y={966} width={2160} height={10} fill="#c9bcd8" stroke="none" />
    <rect x={PX(0)} y={940} width={(PX(1) - PX(0)) * ticks} height={8} rx={4} fill={NAVY} stroke="none" />
    {[...Array(11)].map((_, i) => {
      const on = cl(ticks * 11 - i);
      return on <= 0 ? null : <rect key={i} x={PX(i / 10) - (i % 5 ? 3 : 5)} y={932} width={i % 5 ? 6 : 10} height={(i % 5 ? 22 : 34) * on} rx={3} fill={i === 5 && half ? PINK : NAVY} stroke="none" />;
    })}
    {nums > 0 &&
      [...Array(9)].map((_, i) =>
        i === 4 && half ? null : (
          <Txt key={i} x={PX((i + 1) / 10)} y={1012} s={32} c={NAVY} o={nums}>
            {'0.' + (i + 1)}
          </Txt>
        ),
      )}
    {half > 0 && (
      <g transform={`translate(${PX(0.5)} 1030) scale(${half})`}>
        <Frac x={0} y={0} s={36} top="1" bot="2" c={PINK} />
      </g>
    )}
  </g>
);
/** the end posts */
export const Post: React.FC<{t: number; x: number; k: number; n: string; c?: string; y?: number}> = ({x, k, n, c = NAVY, y = PY}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`} {...O} strokeWidth={6}>
      <rect x={-13} y={-150} width={26} height={150} rx={6} fill="url(#gWood)" />
      <circle cy={-206} r={76} fill="#fff" />
      <circle cy={-206} r={60} fill={c} strokeWidth={0} />
      <path d="M-46 -232A54 54 0 0 1 -14 -258" stroke="#fff" strokeWidth={8} fill="none" opacity={0.6} />
      <Txt x={0} y={-174} s={88}>
        {n}
      </Txt>
    </g>
  );
/** a flag to plant on the pier */
export const Flag: React.FC<{t: number; x: number; y: number; s?: number; c?: string; mark?: string; a?: number}> = ({t, x, y, s = 1, c = PINK, mark = 'T', a = 0}) => {
  const w = (q: number) => sn(t, 1.3, q) * 9;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={5}>
      <rect x={-6} y={-250} width={12} height={250} rx={6} fill="url(#gWood)" />
      <circle cy={-256} r={11} fill="url(#gBrass)" />
      <path d={`M6 -244Q58 ${-262 + w(0)} 104 ${-242 + w(0.3)}T${196} ${-240 + w(0.6)}L${190} ${-138 + w(0.6)}Q146 ${-124 + w(0.3)} 100 ${-140 + w(0.3)}T6 -136Z`} fill={c} />
      <path d={`M16 -230Q60 ${-246 + w(0)} 100 ${-228 + w(0.3)}`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.5} />
      <Txt x={98} y={-162 + w(0.3)} s={80}>
        {mark}
      </Txt>
    </g>
  );
};
/** a bathing hut on the pier: the home of one maybe */
export const Hut: React.FC<{t: number; x: number; k: number; c: string; i: number; y?: number; w?: number}> = ({t, x, k, c, i, y = PY - 6, w = 108}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k * (1 + 0.04 * sn(t, 1.6, i * 0.3))} ${k})`} {...O} strokeWidth={5}>
      <rect x={-w / 2} y={-130} width={w} height={130} fill="#fffaf0" />
      {[0, 1, 2].map((q) => (
        <rect key={q} x={-w / 2 + (q * 2 * w) / 6 + 2} y={-128} width={w / 6} height={126} fill={c} stroke="none" opacity={0.85} />
      ))}
      <path d={`M${-w / 2 - 16} -126L0 -196L${w / 2 + 16} -126Z`} fill={c} />
      <path d="M-20 0V-66Q0 -92 20 -66V0Z" fill="#fff" />
      <Txt x={0} y={-18} s={52} c={c}>
        ?
      </Txt>
      <path d={`M0 -196V-236`} strokeWidth={5} />
      <path d={`M2 -236L${38 + sn(t, 0.9, i * 0.2) * 5} -224L2 -210Z`} fill="#ffd052" strokeWidth={3.6} />
    </g>
  );
/** a samosa with a coin's rim and very good manners */
export const Samosa: React.FC<{t: number; x: number; y: number; r: number; a?: number; feel?: Feel; hat?: number; o?: number}> = ({t, x, y, r, a = 0, feel = 'shy', hat = 0, o = 1}) => {
  const sh = blink(t, 2);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`} {...O} opacity={o}>
      <path d="M-6 -104Q8 -112 20 -96L108 62Q114 84 92 90Q0 108 -92 88Q-114 82 -106 60Z" fill="url(#gPastry)" strokeWidth={7} />
      <path d="M-104 66Q0 92 108 66" stroke="#a9641a" strokeWidth={6} fill="none" />
      {[...Array(11)].map((_, i) => (
        <path key={i} d={`M${-88 + i * 18} ${76 + 9 * Math.sin((i / 10) * Math.PI)}l5 14`} stroke="#a9641a" strokeWidth={6} />
      ))}
      <path d="M-74 38Q-48 -22 -14 -76" stroke="#fff2c6" strokeWidth={12} fill="none" opacity={0.85} />
      {[[-40, 48], [46, 44], [12, -52], [62, 14]].map(([q, w], i) => (
        <ellipse key={i} cx={q} cy={w} rx={7} ry={4.4} fill="#c57a22" stroke="none" transform={`rotate(${i * 40} ${q} ${w})`} />
      ))}
      {[-24, 26].map((d) =>
        sh > 0.6 ? (
          <path key={d} d={`M${d - 11} 6Q${d} 14 ${d + 11} 6`} strokeWidth={6} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={4} rx={13} ry={16} fill="#fff" strokeWidth={3.4} />
            <circle cx={d + 3} cy={feel === 'shy' ? 10 : 4} r={7.6} fill={INK} stroke="none" />
          </g>
        ),
      )}
      <ellipse cx={-46} cy={26} rx={12} ry={7} fill="#f0584a" opacity={0.5} stroke="none" />
      <ellipse cx={48} cy={26} rx={12} ry={7} fill="#f0584a" opacity={0.5} stroke="none" />
      <path d={feel === 'shy' ? 'M-10 36Q2 30 12 36' : 'M-14 30Q0 46 14 30'} strokeWidth={6} fill="none" />
      {hat > 0 && (
        <g transform={`translate(${6 + hat * 46} ${-104 - hat * 26}) rotate(${hat * 26})`} strokeWidth={5}>
          <ellipse cy={2} rx={52} ry={11} fill="#ffeebc" />
          <path d="M-31 0V-30Q0 -38 31 -30V0Q0 9 -31 0Z" fill="#fff4cf" />
          <path d="M-31 -2V-14Q0 -6 31 -14V-2Q0 8 -31 -2Z" fill="#7a5ad0" strokeWidth={3} />
        </g>
      )}
    </g>
  );
};
/** the blue whale: enormous, friendly, dressed for lunch. x, y = the water line under its chin; faces left */
export const Whale: React.FC<{t: number; x: number; y: number; s?: number; feel?: 'happy' | 'sad' | 'calm'; lx?: number; bib?: boolean; spout?: number; flowers?: boolean; flip?: boolean}> = ({t, x, y, s = 1, feel = 'happy', lx = 0, bib = true, spout = 0, flowers, flip}) => {
  const sh = blink(t, 4);
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.2) * 7 * s}) scale(${flip ? -s : s} ${s}) rotate(${sn(t, 4.4) * 1.2})`} {...O} strokeWidth={8}>
      {spout > 0 &&
        [...Array(16)].map((_, i) => {
          const q = (t * 0.9 + i / 16) % 1,
            d = i % 2 ? 1 : -1;
          return <circle key={i} cx={40 + d * (20 + 130 * q) * (0.4 + rnd(i))} cy={-430 - Math.sin(q * Math.PI * 0.9) * 210 * (0.7 + rnd(i * 3) * 0.5)} r={(15 - 9 * q) * spout} fill="#d9f4ff" stroke="#2467b4" strokeWidth={3} />;
        })}
      <path d="M-392 40Q-420 -190 -250 -318Q-60 -440 190 -398Q470 -350 560 -120Q600 -10 610 60Z" fill="url(#gWhale)" />
      <path d="M-392 40Q-404 -70 -366 -152Q-210 -96 20 -96Q200 -96 250 60Z" fill="#eef8ff" strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${-372 + i * 22} ${-116 + i * 36}Q${-190 + i * 10} ${-66 + i * 32} ${60 + i * 26} ${-58 + i * 30}`} stroke="#a9cdea" strokeWidth={6} fill="none" />
      ))}
      <path d={feel === 'sad' ? 'M-366 -152Q-200 -112 -60 -128Q20 -138 66 -108' : 'M-366 -152Q-210 -84 -20 -112Q60 -124 104 -176'} strokeWidth={9} fill="none" />
      <path d="M-300 -262Q-180 -372 20 -378" stroke="#d3f0ff" strokeWidth={20} fill="none" opacity={0.7} />
      {[[250, -300, 14], [320, -250, 20], [230, -240, 9], [400, -190, 13]].map(([a, b, r], i) => (
        <circle key={i} cx={a} cy={b} r={r} fill="#a8dcff" stroke="none" opacity={0.7} />
      ))}
      <g transform="translate(20 -214)">
        {sh > 0.6 ? (
          <path d="M-34 4Q0 26 34 4" strokeWidth={9} fill="none" />
        ) : (
          <g>
            <ellipse rx={36} ry={42} fill="#fff" strokeWidth={6} />
            <circle cx={lx * 13} cy={4} r={22} fill={INK} stroke="none" />
            <circle cx={lx * 13 + 8} cy={-5} r={7} fill="#fff" stroke="none" />
          </g>
        )}
        <path d={feel === 'sad' ? 'M-44 -46Q-10 -70 34 -60' : 'M-36 -62Q0 -82 38 -58'} strokeWidth={10} fill="none" />
        <ellipse cx={62} cy={48} rx={30} ry={16} fill="#ff8fb4" opacity={0.6} stroke="none" />
      </g>
      {bib && (
        <g transform="translate(-196 -20)" strokeWidth={6}>
          <path d="M-96 -34Q0 6 110 -20L76 118Q4 150 -66 112Z" fill="#fff" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${-84 + i * 9} ${10 + i * 36}Q4 ${46 + i * 36} ${100 - i * 9} ${20 + i * 36}`} stroke={PINK} strokeWidth={9} fill="none" />
          ))}
        </g>
      )}
      {flowers && (
        <g transform="translate(-330 -52) rotate(-24)" strokeWidth={5}>
          <path d="M-46 0L0 116L46 0Z" fill="#fff" />
          {[[-34, -14, '#ff8fb4'], [0, -34, '#ffd052'], [34, -14, '#ff8fb4'], [-14, 4, '#fff'], [18, 6, '#c79cf0']].map(([a, b, c], i) => (
            <g key={i} transform={`translate(${a} ${b})`}>
              {[0, 1, 2, 3, 4].map((q) => (
                <circle key={q} cx={Math.cos(q * 1.257) * 13} cy={Math.sin(q * 1.257) * 13} r={10} fill={c as string} strokeWidth={3} />
              ))}
              <circle r={7} fill="#f0a020" strokeWidth={2.6} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};
/** foam where something stands in the water */
export const Foam: React.FC<{t: number; x: number; y: number; w: number}> = ({t, x, y, w}) => (
  <g>
    {[...Array(15)].map((_, i) => (
      <ellipse key={i} cx={x + (i / 14 - 0.5) * w} cy={y + sn(t, 1.5, i * 0.31) * 5} rx={w * 0.052} ry={13 + 5 * rnd(i)} fill="#fff" opacity={0.92} />
    ))}
  </g>
);

/* ================= WEIGHING, MEASURING ================= */
/** a pair of scales; tip = -1 (left down) .. 1 (right down). l, r are drawn standing in the pans */
export const Scales: React.FC<{x: number; y: number; s?: number; tip: number; l?: any; r?: any}> = ({x, y, s = 1, tip, l, r}) => {
  const a = tip * 15,
    g = (a * Math.PI) / 180,
    end = (d: number): P => [d * 300 * Math.cos(g), -420 + d * 300 * Math.sin(g)];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={6}>
      <ellipse cy={4} rx={170} ry={20} fill="#4a3358" opacity={0.2} stroke="none" />
      <path d="M-120 0Q-110 -34 -24 -40L-13 -420H13L24 -40Q110 -34 120 0Z" fill="url(#gBrass)" />
      {[-1, 1].map((d) => {
        const [ex, ey] = end(d);
        return (
          <g key={d}>
            <path d={`M${ex} ${ey}L${ex - 104} ${ey + 220}M${ex} ${ey}L${ex + 104} ${ey + 220}`} stroke="#a9700f" strokeWidth={5} />
            <g transform={`translate(${ex} ${ey + 222})`}>
              <g>{d < 0 ? l : r}</g>
              <path d="M-124 -4Q-100 44 0 46Q100 44 124 -4Q0 14 -124 -4Z" fill="url(#gBrass)" />
              <path d="M-96 14Q-60 32 -10 34" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} />
            </g>
          </g>
        );
      })}
      <g transform={`translate(0 -420) rotate(${a})`}>
        <path d="M-306 -9Q0 -34 306 -9V9Q0 4 -306 9Z" fill="url(#gBrass)" />
      </g>
      <circle cy={-420} r={24} fill="url(#gGold)" />
    </g>
  );
};

/* ================= THE MAYBE MACHINE ================= */
const Gear: React.FC<{x: number; y: number; r: number; n: number; a: number; c?: string}> = ({x, y, r, n, a, c = 'url(#gBrass)'}) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const g = (i / n) * Math.PI * 2,
      w = Math.PI / n;
    [[-0.62, 0.84], [-0.34, 1.02], [0.34, 1.02], [0.62, 0.84]].forEach(([q, m], k) => (d += `${i || k ? 'L' : 'M'}${(Math.cos(g + q * w) * r * m).toFixed(1)} ${(Math.sin(g + q * w) * r * m).toFixed(1)}`));
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} {...O} strokeWidth={4.5}>
      <path d={d + 'Z'} fill={c} />
      <circle r={r * 0.56} fill="none" strokeWidth={3} stroke="#a9700f" />
      {[0, 90, 180, 270].map((q) => (
        <circle key={q} cx={r * 0.38} r={r * 0.12} fill="#fff6dc" strokeWidth={3} transform={`rotate(${q + 45})`} />
      ))}
      <circle r={r * 0.14} fill="url(#gSteel)" strokeWidth={3} />
    </g>
  );
};
const SP: P = [-330, -176], // the bowl of the spoon, at rest
  PIV: P = [-120, -150],
  CATCH: P = [286, -330];
/** where the coin is during one toss, p = 0..1: wound down, thrown, caught, rolled home */
export const FIRE = 0.2,
  LAND = 0.6,
  HOME = 0.74;
const arm = (p: number) => (p < FIRE ? 12 * eio(p / FIRE) : p < FIRE + 0.05 ? mix(12, -20, (p - FIRE) / 0.05) : p < 0.5 ? -20 * Math.exp(-(p - FIRE - 0.05) * 16) * Math.cos((p - FIRE - 0.05) * 60) : 0);
const bowl = (p: number): P => {
  const g = (-arm(p) * Math.PI) / 180,
    dx = SP[0] - PIV[0],
    dy = SP[1] - PIV[1];
  return [PIV[0] + dx * Math.cos(g) - dy * Math.sin(g), PIV[1] + dx * Math.sin(g) + dy * Math.cos(g)];
};
/** the parts, numbered: 0 base and posts, 1 spoon, 2 spring, 3 clock and gears, 4 catcher and rail, 5 name plate. k(i) = how far part i has arrived */
export const Machine: React.FC<{t: number; x: number; y: number; s?: number; p: number; n: number; lands?: Side; count?: number; k?: (i: number) => number; steam?: number; high?: number; face?: boolean; glow?: number}> = ({t, x, y, s = 1, p, n, lands = 'H', count = n, k = () => 1, steam = 0, high = 560, face = true, glow = 0}) => {
  const A = arm(p),
    [bx, by] = bowl(p),
    done = count,
    h = HEADS[Math.min(1000, done)],
    flight = cl((p - FIRE) / (LAND - FIRE)),
    gear = (n + eio(cl(p / FIRE)) * 0.8 + 0.2 * cl((p - FIRE) / (1 - FIRE))) * 90;
  // the coin's own path
  let cx = bx,
    cy = by - 40,
    ang = 0;
  const end = lands === 'H' ? 0 : 180;
  if (p >= FIRE && p < LAND) {
    const q = flight,
      [sx, sy] = bowl(FIRE);
    cx = mix(sx, CATCH[0], q * q * (3 - 2 * q) * 0.4 + q * 0.6);
    cy = mix(sy - 40, CATCH[1] - 40, q) - 4 * high * q * (1 - q);
    ang = q * (1080 + end);
  } else if (p >= LAND && p < HOME) {
    cx = CATCH[0];
    cy = CATCH[1] - 42 - hump(p, LAND, LAND + 0.05) * 16;
    ang = end;
  } else if (p >= HOME) {
    const q = (p - HOME) / (1 - HOME),
      u = q * q * (3 - 2 * q);
    cx = mix(CATCH[0], SP[0], u);
    cy = mix(CATCH[1] - 42, SP[1] - 40, u) + 16 * Math.sin(u * Math.PI);
    ang = end;
  }
  const part = (i: number, dx: number, dy: number, el: any, a = 0) => {
    const q = k(i);
    return q <= 0 ? null : <g transform={`translate(${dx * (1 - q)} ${dy * (1 - q)}) rotate(${a * (1 - q)})`}>{el}</g>;
  };
  const coil = (() => {
    const top = by + 26,
      b = -34,
      m = 7;
    let d = `M${SP[0] - 30} ${b}`;
    for (let i = 0; i < m; i++) d += `L${SP[0] + (i % 2 ? -34 : 34)} ${mix(b, top, (i + 0.5) / m)}`;
    return d + `L${bx} ${top}`;
  })();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={5}>
      {part(0, 0, 300, (
        <g>
          <ellipse cy={6} rx={560} ry={26} fill="#4a3358" opacity={0.2} stroke="none" />
          <path d="M-500 -36H500L528 0H-528Z" fill="url(#gWood)" />
          <path d="M-470 -26H300" stroke="#fff0d0" strokeWidth={5} opacity={0.8} />
          {[-478, 478].map((q) => (
            <circle key={q} cx={q} cy={-17} r={7} fill="url(#gBrass)" strokeWidth={3} />
          ))}
          <path d={`M${PIV[0] - 30} -36L${PIV[0] - 12} -166H${PIV[0] + 12}L${PIV[0] + 30} -36Z`} fill="url(#gWood)" />
        </g>
      ))}
      {part(4, 500, -100, (
        <g>
          <path d={`M${CATCH[0] - 14} -36V${CATCH[1] + 30}H${CATCH[0] + 14}V-36Z`} fill="url(#gWood)" />
          <path d={`M${CATCH[0] - 60} ${CATCH[1] + 22}L${SP[0] + 74} ${SP[1] - 10}V${SP[1] + 8}L${CATCH[0] - 60} ${CATCH[1] + 42}Z`} fill="url(#gSteel)" />
          {[0.2, 0.5, 0.8].map((q) => {
            const X = mix(CATCH[0] - 60, SP[0] + 74, q),
              Y = mix(CATCH[1] + 32, SP[1], q);
            return q === 0.5 ? <path key={q} d={`M${X} ${Y + 8}V-36`} strokeWidth={11} stroke="#8a5a26" /> : <circle key={q} cx={X} cy={Y} r={5} fill={INK} stroke="none" />;
          })}
          <g transform={`rotate(${p >= HOME ? -14 * Math.sin(cl((p - HOME) / 0.12) * Math.PI) : 0} ${CATCH[0]} ${CATCH[1] + 24}) translate(0 ${hump(p, LAND - 0.005, LAND + 0.08) * 12})`}>
            <path d={`M${CATCH[0] - 86} ${CATCH[1] - 14}Q${CATCH[0] - 60} ${CATCH[1] + 30} ${CATCH[0]} ${CATCH[1] + 32}Q${CATCH[0] + 60} ${CATCH[1] + 30} ${CATCH[0] + 86} ${CATCH[1] - 14}Q${CATCH[0]} ${CATCH[1] + 10} ${CATCH[0] - 86} ${CATCH[1] - 14}Z`} fill="#fff" />
            <path d={`M${CATCH[0] - 72} ${CATCH[1] + 1}Q${CATCH[0]} ${CATCH[1] + 24} ${CATCH[0] + 72} ${CATCH[1] + 1}`} stroke={PINK} strokeWidth={6} fill="none" />
          </g>
          <path d={`M${CATCH[0] + 14} ${CATCH[1] + 70}H${430 + hump(p, LAND, LAND + 0.09) * 14}`} strokeWidth={11} stroke="#8fa3b6" />
        </g>
      ))}
      {part(2, -200, -420, <g><path d={coil} fill="none" strokeWidth={15} /><path d={coil} fill="none" stroke="#dfe8f0" strokeWidth={7} /></g>, 60)}
      {part(3, 300, -420, (
        <g>
          <Gear x={36} y={-96} r={58} n={12} a={-gear} />
          <Gear x={122} y={-72} r={34} n={7} a={gear * 1.71 + 12} c="url(#gGold)" />
          {/* four pegs on the big wheel: one of them lifts the handle of the spoon, then slips off and lets the spring throw */}
          {[0, 1, 2, 3].map((q) => {
            const g = ((-20 - gear + q * 90) * Math.PI) / 180;
            return <circle key={q} cx={36 + Math.cos(g) * 56} cy={-96 + Math.sin(g) * 56} r={9} fill={PINK} strokeWidth={3.6} />;
          })}
        </g>
      ), 120)}
      {part(1, -260, -460, (
        <g transform={`rotate(${-A} ${PIV[0]} ${PIV[1]})`}>
          <path d={`M${SP[0] + 50} ${SP[1] - 4}L92 -152Q106 -148 104 -137Q102 -126 90 -127L${SP[0] + 50} ${SP[1] + 22}Z`} fill="url(#gSpoon)" />
          <path d={`M${SP[0] - 76} ${SP[1] - 10}Q${SP[0] - 66} ${SP[1] + 28} ${SP[0]} ${SP[1] + 30}Q${SP[0] + 66} ${SP[1] + 26} ${SP[0] + 76} ${SP[1] + 2}Q${SP[0] + 40} ${SP[1] - 4} ${SP[0]} ${SP[1] - 2}Q${SP[0] - 40} ${SP[1]} ${SP[0] - 76} ${SP[1] - 10}Z`} fill="url(#gSpoon)" />
          <path d={`M${SP[0] + 70} ${SP[1] + 4}L40 -142`} stroke="#ffe3b8" strokeWidth={5} opacity={0.8} />
          <circle cx={PIV[0]} cy={PIV[1]} r={12} fill="url(#gBrass)" strokeWidth={4} />
        </g>
      ), -70)}
      {part(3, 420, -480, (
        <g>
          <path d="M452 -36V-250H478V-36Z" fill="url(#gWood)" />
          <rect x={352} y={-244} width={226} height={134} rx={18} fill="#fff" />
          {(['H', 'T'] as Side[]).map((q, i) => (
            <g key={q} transform={`translate(${412 + i * 106} -178)`}>
              <rect x={-45} y={-54} width={90} height={108} rx={12} fill={hue(q)} strokeWidth={4} />
              <Txt x={0} y={-22} s={28}>
                {q}
              </Txt>
              <rect x={-38} y={-12} width={76} height={54} rx={8} fill="#fff" strokeWidth={3} />
              <Txt x={0} y={30} s={done > 99 ? 38 : 46} c={hue(q)}>
                {q === 'H' ? h : done - h}
              </Txt>
            </g>
          ))}
          <Clock t={t} x={465} y={-356} r={100} m={done + cl((p - LAND) / 0.05) * (p >= LAND ? 0 : 0)} feel={face ? (p > FIRE && p < LAND ? 'wow' : 'calm') : 'none'} ly={p > FIRE && p < LAND ? -0.8 : 0} lx={-0.7} />
        </g>
      ), 40)}
      {k(5) > 0 && (
        <g transform={`translate(-10 -4) scale(${k(5)})`}>
          <rect x={-178} y={-28} width={356} height={62} rx={14} fill="url(#gBrass)" strokeWidth={5} />
          <Txt x={0} y={18} s={42} c={INK}>
            Maybe Machine
          </Txt>
        </g>
      )}
      {glow > 0 && <Glow x={cx} y={cy} r={170} c="#fff2a0" o={glow} />}
      {k(4) > 0.9 && k(1) > 0.9 && <Spin t={t} x={cx} y={cy} r={44} ang={ang} a={p >= HOME ? -((p - HOME) / (1 - HOME)) * 720 : 0} feel={p >= FIRE && p < LAND ? 'joy' : 'calm'} />}
      {steam > 0 &&
        [...Array(9)].map((_, i) => {
          const q = (t * 0.6 + i / 9) % 1;
          return <circle key={i} cx={PIV[0] + 120 + sn(t, 3, i * 0.2) * 24 + (i % 3) * 40 - 40} cy={-190 - q * 230} r={(10 + q * 34) * steam} fill="#fff" stroke="#cfd9e6" strokeWidth={3} opacity={(1 - q) * 0.85} />;
        })}
    </g>
  );
};
/** the kitchen clock, before and after it was borrowed */
export const Clock: React.FC<{t: number; x: number; y: number; r: number; m?: number; feel?: 'calm' | 'wow' | 'none'; lx?: number; ly?: number}> = ({t, x, y, r, m = 0, feel = 'calm', lx = 0, ly = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`} {...O} strokeWidth={6}>
    <circle r={100} fill="url(#gT)" />
    <circle r={80} fill="#fffdf6" strokeWidth={4} />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-3} y={-74} width={6} height={i % 3 ? 10 : 18} rx={3} fill={NAVY} stroke="none" transform={`rotate(${i * 30})`} />
    ))}
    {feel !== 'none' &&
      [-20, 20].map((d) => (
        <g key={d}>
          <ellipse cx={d} cy={-14} rx={11} ry={feel === 'wow' ? 15 : 12} fill="#fff" strokeWidth={3} />
          <circle cx={d + lx * 4} cy={-13 + ly * 6} r={5.6} fill={INK} stroke="none" />
        </g>
      ))}
    {feel !== 'none' && (feel === 'wow' ? <ellipse cy={26} rx={7} ry={9} fill={INK} stroke="none" /> : <path d="M-14 22Q0 34 14 22" strokeWidth={5} fill="none" />)}
    <rect x={-4} y={-60} width={8} height={66} rx={4} fill={NAVY} stroke="none" transform={`rotate(${m * 36})`} />
    <rect x={-5} y={-40} width={10} height={46} rx={5} fill={PINK} stroke="none" transform={`rotate(${m * 3.6 + 70})`} />
    <circle r={8} fill="url(#gBrass)" strokeWidth={3} />
    <path d="M-60 -64A88 88 0 0 1 -20 -86" stroke="#fff" strokeWidth={8} fill="none" opacity={0.75} />
  </g>
);

/* ================= A THOUSAND COINS ================= */
/** places for n coins on the big square, in the order they were tossed, nearest row first */
export const crowd = (n: number): {x: number; y: number; r: number}[] => {
  const rows = n > 200 ? 20 : n > 20 ? 5 : 1,
    per = Math.ceil(n / rows);
  return [...Array(n)].map((_, i) => {
    const w = Math.floor(i / per),
      c = i % per,
      q = rows === 1 ? 0 : w / (rows - 1),
      y = n > 200 ? mix(1010, 640, Math.pow(q, 0.82)) : n > 20 ? mix(960, 690, q) : 880,
      half = n > 200 ? mix(1010, 640, q) : n > 20 ? mix(800, 610, q) : 760,
      r = n > 200 ? mix(18.5, 9.5, q) : n > 20 ? mix(37, 24, q) : 66;
    return {x: 960 + ((c + 0.5) / per - 0.5) * 2 * half + (rnd(i * 3.1) - 0.5) * (n > 200 ? 6 : 0), y: y + (rnd(i * 7.3) - 0.5) * (n > 200 ? 7 : 0), r};
  });
};
export const CROWD10 = crowd(10),
  CROWD100 = crowd(100),
  CROWD1000 = crowd(1000);
/** the last coins of the side that is ahead: the ones that find no partner on the other side */
export const spare = (n: number) => {
  const lead = 2 * HEADS[n] - n,
    out = new Set<number>(),
    all = [...Array(n)].map((_, i) => i).filter((i) => side(i) === 'H');
  for (let k = 0; k < lead; k++) out.add(all[Math.floor(((k + 0.5) / lead) * all.length)]);
  return out;
};
export const SPARE10 = spare(10),
  SPARE1000 = spare(1000);

/* ================= SIXTY-FOUR PATHS ================= */
/* The side that means heads is swapped at every other fork, so that the all-heads path climbs the middle of the hill. */
export type Node = {x: number; y: number; h: number; s: Side; path: string; px: number; py: number};
const YS = [990, 842, 706, 584, 474, 376, 262];
export const TREE: Node[] = (() => {
  const out: Node[] = [];
  const grow = (path: string, x0: number, x1: number, px: number, py: number) => {
    const lv = path.length,
      f = (x0 + x1) / 2,
      sp = mix(1.0, 0.86, lv / 6),
      x = 960 + (f - 0.5) * 1560 * sp,
      y = YS[lv] + (lv === 6 ? 26 * Math.pow((f - 0.5) * 2, 2) : 0);
    if (lv) out.push({x, y, h: lv, s: path[lv - 1] as Side, path, px, py});
    if (lv === 6) return;
    const m = (x0 + x1) / 2,
      left: Side = lv % 2 ? 'T' : 'H',
      right: Side = left === 'H' ? 'T' : 'H';
    grow(path + left, x0, m, x, y);
    grow(path + right, m, x1, x, y);
  };
  grow('', 0, 1, 960, YS[0]);
  return out.sort((a, b) => a.h - b.h);
})();
export const node = (path: string) => TREE.find((q) => q.path === path) || {x: 960, y: YS[0], h: 0, s: 'H' as Side, path: '', px: 960, py: YS[0]};
const bend = (q: Node) => `M${q.px} ${q.py}C${q.px} ${mix(q.py, q.y, 0.55)} ${q.x} ${mix(q.py, q.y, 0.45)} ${q.x} ${q.y}`;
/** a point on the way from the fork below to this one */
export const onPath = (q: Node, u: number): P => {
  const y1 = mix(q.py, q.y, 0.55),
    y2 = mix(q.py, q.y, 0.45),
    w = 1 - u;
  return [w * w * w * q.px + 3 * w * w * u * q.px + 3 * w * u * u * q.x + u * u * u * q.x, w * w * w * q.py + 3 * w * w * u * y1 + 3 * w * u * u * y2 + u * u * u * q.y];
};
/** grown = 0..6 levels drawn; keep(path) = how clearly a path is still there; lit = how much of the all-heads path shines */
export const Tree: React.FC<{t: number; grown: number; keep?: (path: string) => number; lit?: number}> = ({t, grown, keep = () => 1, lit = 0}) => (
  <g strokeLinecap="round" fill="none">
    {[0, 1, 2].map((lay) => (
      <g key={lay}>
        {TREE.map((q) => {
          const g = cl(grown - q.h + 1);
          if (g <= 0) return null;
          const w = [0, 30, 25, 20, 15, 10.5, 7][q.h],
            len = 200 + Math.abs(q.x - q.px);
          return <path key={q.path} d={bend(q)} stroke={lay === 0 ? INK : lay === 1 ? '#fff7e4' : hue(q.s)} strokeWidth={lay === 0 ? w + 7 : lay === 1 ? w : w * 0.42} opacity={(lay ? 1 : 0.75) * keep(q.path)} strokeDasharray={g < 1 ? `${len * g} 2000` : undefined} />;
        })}
      </g>
    ))}
    {lit > 0 &&
      [1, 2, 3, 4, 5, 6].map((h) => {
        const g = cl(lit * 6 - h + 1),
          q = node('HHHHHH'.slice(0, h));
        return g <= 0 ? null : (
          <g key={h}>
            <path d={bend(q)} stroke="#fff6a8" strokeWidth={34 - h * 2.6} opacity={0.75 + 0.15 * sn(t, 0.8)} strokeDasharray={g < 1 ? `${240 * g} 2000` : undefined} />
            <path d={bend(q)} stroke={BLUE} strokeWidth={20 - h * 1.6} strokeDasharray={g < 1 ? `${240 * g} 2000` : undefined} />
          </g>
        );
      })}
    {grown >= 5.9 &&
      TREE.filter((q) => q.h === 6).map((q) => (
        <circle key={q.path} cx={q.x} cy={q.y} r={(q.path === 'HHHHHH' && lit >= 1 ? 17 : 8.6) * cl((grown - 5.9) * 10)} fill={hue(q.s)} stroke={INK} strokeWidth={3} opacity={keep(q.path)} />
      ))}
  </g>
);

/* ================= SMALL THINGS ================= */
export const Stamp: React.FC<{x: number; y: number; k: number; s?: number; a?: number; children: string; c?: string}> = ({x, y, k, s = 60, a = -8, children, c = PINK}) => {
  if (k <= 0) return null;
  const w = children.length * s * 0.64 + s;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${mix(2.2, 1, eo(cl(k)))})`} opacity={cl(k * 3)}>
      <rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.9} rx={s * 0.26} fill="#fff" stroke={c} strokeWidth={s * 0.15} />
      <rect x={-w / 2 + s * 0.2} y={-s * 0.76} width={w - s * 0.4} height={s * 1.52} rx={s * 0.16} fill="none" stroke={c} strokeWidth={s * 0.05} />
      <Txt x={0} y={s * 0.36} s={s} c={c}>
        {children}
      </Txt>
    </g>
  );
};
/** small text in a corner: where the numbers come from */
export const Source: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => (
  <g opacity={pr(t, a, a + 0.4) * (1 - pr(t, b - 0.3, b))}>
    <rect x={1512} y={988} width={336} height={48} rx={24} fill="#fff" opacity={0.88} />
    <Txt x={1680} y={1022} s={28} c={NAVY}>
      one run of 1,000 tosses
    </Txt>
  </g>
);
export const Scissors: React.FC<{x: number; y: number; s?: number; open: number; a?: number}> = ({x, y, s = 1, open, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={5}>
    {[-1, 1].map((d) => (
      <g key={d} transform={`rotate(${d * open * 24})`}>
        <path d={`M0 0L6 ${-d * 9}L-120 ${d * 2}Z`} fill="url(#gSteel)" />
        <path d={`M0 0Q30 ${d * 10} 48 ${d * 24}`} strokeWidth={16} fill="none" />
        <ellipse cx={74} cy={d * 34} rx={34} ry={22} fill="none" strokeWidth={20} />
        <ellipse cx={74} cy={d * 34} rx={34} ry={22} fill="none" stroke={PINK} strokeWidth={11} />
      </g>
    ))}
    <circle r={8} fill="url(#gBrass)" strokeWidth={3} />
  </g>
);
/** the family's own light: warm specks in the air of a room */
export const Air: React.FC<{t: number}> = ({t}) => <Motes t={t} n={22} c="#fff3c4" o={0.75} r={4} />;
export const walkBob = (t: number, go: number) => Math.abs(Math.sin(t * 7.2)) * 14 * go;
export {kf};
export type {Mood, View};
