// The cast, props and sets of this film. The girl and the places are painted (pictures.json); everything else is drawn here so that it can act.
import React from 'react';
import {Face, Glow as KGlow, GOLD, Pic, Spark as KSpark, Txt as KTxt, back, blink, cl, ei, eo, hOf, makePeople, mix, pr, rnd, sc, sn, type Mood, type Person, type View} from '@kit';
import {Globe, gp, parallel, poleLine, type G} from './globe';
export {Globe, gp, parallel, poleLine, type G};

/* these sit inside outlined groups, so they must not take the outline */
const Glow: typeof KGlow = (p) => <g stroke="none">{KGlow(p) as any}</g>,
  Spark: typeof KSpark = (p) => <g stroke="none">{KSpark(p) as any}</g>,
  Txt: typeof KTxt = (p) => <g stroke="none">{KTxt(p) as any}</g>;
export const OUT = '#10202e'; // the dark outline, as in the painted pictures
export const LINE = '#7dffe8'; // the date line, everywhere in the film
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** up, a small bounce, still */
export const hop = (t: number, a: number, d = 0.4) => Math.sin(Math.PI * cl((t - a) / d));

/* ---- the girl ---- */
const indian = {skin: '#d08d58', brow: '#1c2530'};
const PEOPLE = {
  walk: {face: [470, 240, 30], ...indian},
  walkleft: {face: [266, 240, 30], ...indian},
  step: {face: [716, 322, 34], ...indian, size: 1.06, tilt: 9},
  clock: {face: [304, 296, 42], ...indian, size: 1.1, tilt: -3},
  yawn: {face: [408, 224, 42], ...indian, size: 1.1, tilt: 3, mouth: false},
  cheer: {face: [292, 326, 42], ...indian, size: 1.1, tilt: 4},
} satisfies Record<string, Person>;
type Pose = keyof typeof PEOPLE;
const {Kid} = makePeople(PEOPLE as Record<Pose, Person>, 'clock');
const TALL = 1512;
const dims = (id: Pose): [number, number] => {
  const W = 1 / sc(id, 1);
  return [W, hOf(id, 1) * W];
};
type GirlProps = {t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; go?: number; yawn?: number; o?: number; shut?: number; sh?: boolean};
/** go = how many steps a second (only for the two walking poses); x, y = the point between the feet */
export const Girl: React.FC<GirlProps> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, go = 0, yawn = 0, o = 1, shut = 0, sh = true}) => {
  const [W, H] = dims(id),
    k = gh / TALL,
    ph = t * go * Math.PI,
    bob = go ? Math.abs(Math.cos(ph)) * 16 : 0;
  const shadow = sh && <ellipse cx={x - (id === 'step' ? 40 * k : 0)} cy={y} rx={W * k * (id === 'step' ? 0.17 : 0.42)} ry={gh * 0.028} fill="#071525" opacity={0.35 * o} />;
  if (id !== 'walk' && id !== 'walkleft')
    return (
      <g>
        {shadow}
        <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} a={a} o={o} shut={Math.max(shut, yawn > 0.4 ? 1 : 0)} />
        {id === 'yawn' && (
          <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${k}) translate(${-W / 2} ${-H})`}>
            {yawn > 0.05 ? (
              <g transform="translate(405 292)">
                <ellipse rx={mix(12, 25, yawn)} ry={mix(5, 34, yawn)} fill="#6b1f2c" stroke="#4a1420" strokeWidth={4} />
                <ellipse cy={18 * yawn} rx={16 * yawn} ry={13 * yawn} fill="#f27a72" />
              </g>
            ) : (
              <path d="M382 282Q404 302 428 284" stroke="#7c2f33" strokeWidth={6} fill="none" strokeLinecap="round" />
            )}
          </g>
        )}
      </g>
    );
  // side view: her legs swing from the knee, and she has one eye and a profile
  const L = id === 'walkleft',
    m = (q: number) => (L ? W - q : q),
    pt = (...q: number[]) => q.reduce((d, v, i) => d + (i % 2 ? v + ' ' : (i ? 'L' : 'M') + m(v) + ' '), '') + 'Z',
    sw = go ? Math.sin(ph) * 15 : 0,
    leg = (key: string, clip: string, px: number, py: number, r: number) => (
      <g key={key} transform={`rotate(${L ? -r : r} ${m(px)} ${py})`}>
        <ellipse cx={m(px)} cy={py + 4} rx={52} ry={40} fill="#b9713f" />
        <g clipPath={`url(#${clip})`}>
          <Pic id={id} x={0} y={0} w={W} />
        </g>
      </g>
    );
  const happy = mood === 'laugh' || mood === 'happy',
    c = happy ? 1 : Math.max(shut, blink(t, 0.4)),
    big = mood === 'shock' ? 1.2 : 1;
  return (
    <g opacity={o}>
      {shadow}
      <defs>
        <clipPath id={id + 'F'}>
          <path d={pt(335, 1030, 520, 960, 737, 1150, 737, 1470, 380, 1470, 360, 1200)} />
        </clipPath>
        <clipPath id={id + 'B'}>
          <path d={pt(190, 975, 335, 1035, 345, 1150, 270, 1470, 0, 1470, 0, 1150)} />
        </clipPath>
        <clipPath id={id + 'T'}>
          <path d={pt(0, 0, 737, 0, 737, 960, 520, 978, 400, 1040, 336, 1078, 290, 1062, 205, 1012, 100, 960, 0, 960)} />
        </clipPath>
      </defs>
      <g transform={`translate(${x} ${y - bob * k}) rotate(${a + (go ? Math.sin(ph * 2) * 1.2 : 0)}) scale(${k}) translate(${-W / 2} ${-H})`}>
        {leg('b', id + 'B', 262, 1010, -sw)}
        {leg('f', id + 'F', 420, 1010, sw)}
        <g clipPath={`url(#${id}T)`}>
          <Pic id={id} x={0} y={0} w={W} />
        </g>
        <g transform={L ? `translate(${W} 0) scale(-1 1)` : undefined}>
          <ellipse cx={452} cy={292} rx={22} ry={13} fill="#f0584a" opacity=".32" />
          <path d={`M462 ${190 - (big - 1) * 60}Q488 ${174 - (big - 1) * 60} 512 ${190 - (big - 1) * 40}`} stroke="#1c2530" strokeWidth={9} fill="none" strokeLinecap="round" />
          {c > 0.8 ? (
            <path d={happy ? 'M470 244Q488 218 506 244' : 'M470 236Q488 248 506 236'} stroke="#1c1c33" strokeWidth={8} fill="none" strokeLinecap="round" />
          ) : (
            <g transform={`translate(490 236) scale(${big} ${big * (1 - c)})`}>
              <ellipse rx={16} ry={24} fill="#fff3d6" />
              <ellipse cx={4 + Math.abs(lx) * 3} cy={ly * 8} rx={11} ry={15} fill="#17124a" />
              <circle cx={8} cy={-6 + ly * 8} r={4.4} fill="#fff" />
            </g>
          )}
          {mood === 'shock' ? <ellipse cx={502} cy={324} rx={10} ry={14} fill="#6b2230" /> : mood === 'worry' ? <path d="M480 330Q500 316 518 326" stroke="#7c2f33" strokeWidth={6} fill="none" strokeLinecap="round" /> : happy || mood === 'happy2' ? <path d="M470 312Q492 346 522 310Z" fill="#7c2f33" stroke="#7c2f33" strokeWidth={4} strokeLinejoin="round" /> : <path d="M480 318Q500 332 520 314" stroke="#7c2f33" strokeWidth={6} fill="none" strokeLinecap="round" />}
        </g>
      </g>
    </g>
  );
};

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['pGold', '#fff0b0', '#f2b83c', '#a8661a'],
        ['pRoo', '#fff3d2', '#f6c667', '#c67a2c'],
        ['pCoral', '#ffab90', '#ef6a55', '#a5342a'],
        ['pFace', '#ffffff', '#fdf3dc', '#d9c39a'],
        ['pTan', '#f3cf9a', '#c98d56', '#87552e'],
        ['pLion', '#ffe2a0', '#eab054', '#b06f24'],
        ['pMane', '#e08a3c', '#a8521f', '#6b2c10'],
        ['pCrab', '#ffa58a', '#ee5f49', '#9e2b26'],
        ['pCream', '#ffffff', '#ffe9c4', '#e0a978'],
      ] as const
    ).map(([id, a, b, c]) => (
      <radialGradient key={id} id={id} cx=".36" cy=".26" r=".9">
        <stop offset="0" stopColor={a} />
        <stop offset=".5" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </radialGradient>
    ))}
    {(
      [
        ['pWood', '#d79a5a', '#a4642f', '#5b3216'],
        ['pBrass', '#ffe9a0', '#e0a030', '#8d5712'],
        ['pTeal', '#5fc6c0', '#1f7f8a', '#0e4152'],
        ['pNavy', '#3b6a94', '#1c3d63', '#0d1f3a'],
        ['pSail', '#fffaf0', '#ffe3b4', '#e9b27a'],
        ['pRed', '#ff9c84', '#e8563f', '#98291f'],
        ['pHat', '#41527c', '#1f2a4a', '#0e1530'],
      ] as const
    ).map(([id, a, b, c]) => (
      <linearGradient key={id} id={id} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset=".45" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </linearGradient>
    ))}
  </defs>
);
const ink = (w = 4) => ({stroke: OUT, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});

/* ---- the rooster: it has to crow at every sunrise, and there is always one somewhere ---- */
export type Cluck = 'calm' | 'shock' | 'sleep' | 'joy' | 'dizzy' | 'tired';
export const Rooster: React.FC<{t: number; x: number; y: number; s?: number; mood?: Cluck; crow?: number; flap?: number; walk?: number; flip?: boolean; a?: number; hat?: 'party' | 'map' | 'mask' | 'captain'; look?: number; full?: number; shadow?: boolean; seed?: number}> = ({
  t, x, y, s = 1, mood = 'calm', crow = 0, flap = 0, walk = 0, flip, a = 0, hat, look = 0.4, full = 0, shadow = true, seed = 0,
}) => {
  const ph = t * walk * Math.PI,
    st = (d: number) => (walk ? [Math.sin(ph + (d > 0 ? Math.PI : 0)) * 12, -Math.max(0, Math.cos(ph + (d > 0 ? Math.PI : 0))) * 10] : [0, 0]),
    nod = walk ? Math.sin(ph * 2) * 4 : sn(t, 2.1, rnd(seed)) * 1.5,
    w = flap ? Math.sin(t * 26) * 34 * flap - 30 * flap : sn(t, 2.6, rnd(seed)) * 2,
    shut = mood === 'sleep' ? 1 : mood === 'tired' ? 0.5 : blink(t, 0.3 + seed),
    e = mood === 'shock' ? 1.35 : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} {...ink(3.4)}>
      {shadow && <ellipse cy={1} rx={44} ry={7} fill="#071525" opacity=".35" stroke="none" />}
      {[-1, 1].map((d) => {
        const [fx, fy] = st(d);
        return <path key={d} d={`M${d * 10 + 2} -30L${d * 10 + 2 + fx * 0.5} ${-14 + fy}L${d * 10 + fx} ${-3 + fy}m-9 3l9 -3l12 3m-12 -3l3 5`} stroke="#d9822b" strokeWidth={5} fill="none" />;
      })}
      {['#0f5f6d', '#1f8f96', '#164a78', '#ef6a55', '#1f8f96'].map((c, i) => {
        const b = sn(t, 1.9, i * 0.08) * 4 + (flap ? sn(t, 0.24, i * 0.1) * 5 : 0),
          up = i * 17;
        return <path key={i} d={`M-30 ${-52 - i * 4}Q${-66 - i * 3 + b} ${-70 - up} ${-92 + i * 8 + b} ${-46 - up * 1.15}Q${-86 + i * 9 + b} ${-94 - up * 1.05} ${-26 + i * 3} ${-76 - i * 3}Z`} fill={c} />;
      })}
      <path d={`M-46 -66C-48 ${-28 + full * 10} -22 ${-14 + full * 10} 4 ${-14 + full * 10}C${36 + full * 16} ${-14 + full * 10} ${50 + full * 18} -40 44 -74C42 -94 34 -106 24 -114L-4 -106C-10 -88 -34 -92 -46 -66Z`} fill="url(#pRoo)" />
      <path d="M-4 -26q8 6 16 0M8 -36q8 6 16 0M20 -26q7 5 13 0" stroke="#b06a24" strokeWidth={2.6} fill="none" opacity=".7" />
      <g transform={`rotate(${-20 * crow + nod} 14 -88) translate(0 ${-crow * 10})`}>
        <path d="M-10 -92L-12 -72L0 -82L6 -66L16 -80L26 -66L32 -82L44 -74L40 -112Q36 -146 14 -146Q-8 -144 -10 -92Z" fill="url(#pCoral)" />
        <path d="M-6 -140Q-14 -164 2 -158Q4 -178 16 -164Q26 -180 30 -160Q44 -164 34 -142Z" fill="url(#pRed)" />
        <circle cx={18} cy={-128} r={24} fill="url(#pRoo)" />
        <path d={`M38 -138L${64 + crow * 6} ${-130 - crow * 10}L38 -124Z`} fill="url(#pGold)" />
        <path d={`M36 -126L${58 + crow * 2} ${-122 + crow * 20}L34 ${-116 + crow * 8}Z`} fill="#d98a1c" />
        <path d={`M32 -114Q28 ${-92 + sn(t, 1.1) * 2} 38 -92Q48 -96 42 -116Z`} fill="url(#pRed)" />
        {[8, 27].map((q, i) =>
          mood === 'dizzy' ? (
            <path key={q} d={`M${q - 5} -135l10 10m0 -10l-10 10`} strokeWidth={3.6} fill="none" />
          ) : mood === 'joy' || crow > 0.5 ? (
            <path key={q} d={`M${q - 6} -129q6 -10 12 0`} strokeWidth={3.8} fill="none" />
          ) : shut > 0.85 ? (
            <path key={q} d={`M${q - 6} -131q6 6 12 0`} strokeWidth={3.6} fill="none" />
          ) : (
            <g key={q}>
              <circle cx={q} cy={-132} r={(i ? 8.5 : 9.5) * e} fill="#fff" strokeWidth={2.6} />
              <circle cx={q + look * 4} cy={-131} r={4} fill={OUT} stroke="none" />
              {shut > 0.2 && <path d={`M${q - 10} -132a10 10 0 0 1 20 0z`} fill="#f6c667" strokeWidth={2.4} />}
            </g>
          ),
        )}
        {hat === 'party' && (
          <g>
            <path d="M-6 -150L16 -204L34 -148Q14 -140 -6 -150Z" fill="url(#pTeal)" />
            <path d="M2 -168L26 -166M8 -184L22 -182" stroke="#ffe08a" strokeWidth={5} />
            <circle cx={16} cy={-206} r={8} fill="#ff8fa3" />
          </g>
        )}
        {hat === 'map' && (
          <g>
            <path d="M-20 -146Q-10 -178 18 -176Q50 -174 44 -148Q14 -158 -20 -146Z" fill="url(#pCoral)" />
            <circle cx={16} cy={-177} r={6} fill="#ffd23a" />
          </g>
        )}
        {hat === 'captain' && (
          <g>
            <path d="M-20 -152Q-26 -184 16 -184Q56 -184 48 -152Z" fill="#fff" />
            <path d="M-18 -152Q14 -162 48 -152L58 -142Q14 -152 -18 -144Z" fill="url(#pNavy)" />
            <circle cx={16} cy={-168} r={6} fill="#ffd23a" strokeWidth={2.4} />
          </g>
        )}
        {hat === 'mask' && (
          <g>
            <path d="M-6 -140Q18 -148 44 -138Q46 -120 32 -120Q24 -120 19 -126Q12 -118 2 -120Q-8 -124 -6 -140Z" fill="#6f7fd6" />
            <path d="M2 -131q6 5 12 0M25 -131q6 5 12 0" stroke="#fff" strokeWidth={3} fill="none" />
          </g>
        )}
        {crow > 0.3 &&
          [0, 1, 2].map((i) => {
            const q = (t * 2 + i / 3) % 1;
            return <path key={i} d={`M${72 + q * 46} ${-154 - q * 16}q${12 + q * 10} ${16 + q * 10} 0 ${36 + q * 26}`} stroke="#fff6d0" strokeWidth={5} fill="none" opacity={Math.sin(q * Math.PI) * crow} />;
          })}
      </g>
      <g transform={`rotate(${w} 6 -78)`}>
        <path d="M12 -84Q-16 -92 -34 -66Q-42 -48 -30 -38Q-22 -46 -18 -42Q-12 -32 -4 -34Q0 -44 6 -42Q22 -48 12 -84Z" fill="url(#pTeal)" />
        <path d="M-22 -60q8 4 14 -2M-10 -52q8 3 12 -4" stroke="#bff3e8" strokeWidth={2.6} fill="none" opacity=".8" />
      </g>
      {mood === 'sleep' && <Zzz t={t} x={flip ? -46 : 46} y={-160} flip={flip} />}
    </g>
  );
};
export const Zzz: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean}> = ({t, x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.45 + i / 3) % 1;
      return (
        <text key={i} x={q * 40 + Math.sin(q * 6) * 8} y={-q * 70} fontFamily="Montserrat" fontWeight={800} fontSize={18 + q * 26} fill="#e6f1ff" stroke={OUT} strokeWidth={5} paintOrder="stroke" opacity={Math.sin(q * Math.PI)}>
          z
        </text>
      );
    })}
  </g>
);
/** "KUKDU-KOO!" in a jagged bubble; the tip is at x, y */
export const Crow: React.FC<{t: number; a: number; b: number; x: number; y: number; s?: number; left?: boolean}> = ({t, a, b, x, y, s = 1, left}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.25) * (1 - pr(t, b - 0.15, b, ei)),
    d = left ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${p * s}) rotate(${sn(t, 0.22) * 1.6})`}>
      <path d={`M0 0L${d * 60} -34L${d * 46} -74L${d * 92} -92L${d * 110} -128L${d * 170} -112L${d * 230} -140L${d * 290} -112L${d * 356} -130L${d * 372} -92L${d * 420} -72L${d * 384} -38L${d * 398} 2L${d * 330} -6L${d * 270} 24L${d * 214} -4L${d * 150} 18L${d * 112} -14Z`} fill="#fff7e2" {...ink(6)} />
      <text x={d * 236} y={-40} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={43} fill="#d8452f">
        KUKDU-KOO!
      </text>
    </g>
  );
};

/* ---- time pieces ---- */
/** h = the hour as a number: 5.5 is half past five */
export const Clock: React.FC<{t: number; x: number; y: number; r: number; h: number; ring?: boolean; mood?: Mood; num?: boolean; a?: number; lx?: number}> = ({t, x, y, r, h, ring = true, mood, num = true, a = 0, lx = 0}) => {
  const hh = (((h % 12) + 12) % 12) * 30,
    mm = (((h % 1) + 1) % 1) * 360;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`} {...ink(5)}>
      {ring && (
        <g>
          <circle cy={-128} r={17} fill="none" stroke={OUT} strokeWidth={15} />
          <circle cy={-128} r={17} fill="none" stroke="#f2b83c" strokeWidth={7} />
          <rect x={-12} y={-118} width={24} height={16} rx={4} fill="url(#pBrass)" />
        </g>
      )}
      <circle r={104} fill="url(#pBrass)" />
      <circle r={86} fill="url(#pFace)" strokeWidth={3.5} />
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-2.4} y={-80} width={4.8} height={num && i % 3 === 0 ? 8 : 13} rx={2} fill="#2a4660" stroke="none" transform={`rotate(${i * 30})`} />
      ))}
      {num &&
        ([[12, 0, -50], [3, 55, 12], [6, 0, 70], [9, -55, 12]] as const).map(([n, X, Y]) => (
          <Txt key={n} x={X} y={Y} s={30} c="#24405a">
            {n}
          </Txt>
        ))}
      {mood && (
        <g opacity=".9">
          <Face t={t} r={64} mood={mood} lx={lx} skin="#fdf3dc" ink="#24405a" seed={r} />
        </g>
      )}
      <path d="M-5 14L-6 -34L0 -50L6 -34L5 14Z" fill="#1d3a58" strokeWidth={2} transform={`rotate(${hh})`} />
      <path d="M-3.4 18L-4 -60L0 -74L4 -60L3.4 18Z" fill="#e0452f" strokeWidth={2} transform={`rotate(${mm})`} />
      <circle r={8} fill="url(#pBrass)" strokeWidth={3} />
      <path d="M-62 -34A70 70 0 0 1 -18 -68" stroke="#fff" strokeWidth={8} fill="none" opacity=".8" />
    </g>
  );
};
export const DAYS: Record<string, [string, string, string]> = {SAT: ['SAT', '1', '#2a7fb8'], SUN: ['SUN', '2', '#e8563f'], FRI: ['FRI', '30', '#5a9c62']};
const Half: React.FC<{d: string; top: boolean; id: string}> = ({d, top, id}) => (
  <g clipPath={`url(#${id}${top ? 'T' : 'B'})`}>
    <rect x={-120} y={-130} width={240} height={260} rx={22} fill="url(#pCream)" stroke={OUT} strokeWidth={8} />
    <path d="M-120 -52V-108A22 22 0 0 1 -98 -130H98A22 22 0 0 1 120 -108V-52Z" fill={DAYS[d][2]} stroke={OUT} strokeWidth={8} />
    <Txt x={0} y={-64} s={55}>
      {DAYS[d][0]}
    </Txt>
    <Txt x={0} y={88} s={150} c="#1c3048">
      {DAYS[d][1]}
    </Txt>
  </g>
);
/** a calendar card whose pages turn. seq = [[time, day], ...]; the first entry is what it shows before anything happens */
export const DayCard: React.FC<{t: number; x: number; y: number; s?: number; seq: [number, string][]; id: string; a?: number}> = ({t, x, y, s = 1, seq, id, a = 0}) => {
  let i = 0;
  seq.forEach(([q], k) => {
    if (t >= q) i = k;
  });
  const p = i ? cl((t - seq[i][0]) / 0.34) : 1,
    now = seq[i][1],
    was = i ? seq[i - 1][1] : now;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <defs>
        <clipPath id={id + 'T'}>
          <rect x={-130} y={-140} width={260} height={140} />
        </clipPath>
        <clipPath id={id + 'B'}>
          <rect x={-130} y={0} width={260} height={140} />
        </clipPath>
      </defs>
      <rect x={-112} y={-116} width={240} height={262} rx={22} fill="#071525" opacity=".35" />
      <Half d={now} top id={id} />
      <Half d={p < 1 ? was : now} top={false} id={id} />
      {p < 0.5 && (
        <g transform={`scale(1 ${Math.cos(p * Math.PI)})`}>
          <Half d={was} top id={id} />
        </g>
      )}
      {p >= 0.5 && p < 1 && (
        <g transform={`scale(1 ${-Math.cos(p * Math.PI)})`}>
          <Half d={now} top={false} id={id} />
        </g>
      )}
      <path d="M-120 0H120" stroke={OUT} strokeWidth={4} opacity=".55" />
      {[-66, 66].map((q) => (
        <rect key={q} x={q - 9} y={-152} width={18} height={46} rx={9} fill="url(#pBrass)" stroke={OUT} strokeWidth={5} />
      ))}
    </g>
  );
};

/* ---- the Sun ---- */
export const Sun: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood; lx?: number; ly?: number; seed?: number}> = ({t, x, y, r, mood = 'calm', lx = 0, ly = 0, seed = 2}) => (
  <g>
    <Glow x={x} y={y} r={r * 3.4} c="#ffb52e" o={0.8} />
    <g transform={`translate(${x} ${y})`}>
      <g transform={`rotate(${t * 9})`}>
        {[...Array(16)].map((_, i) => (
          <path key={i} transform={`rotate(${i * 22.5}) scale(${1 + 0.06 * sn(t, 1.4, i * 0.3)})`} d={`M${-r * 0.15} ${-r * 1.06}Q0 ${-r * (i % 2 ? 1.52 : 1.34)} ${r * 0.15} ${-r * 1.06}Z`} fill={i % 2 ? '#ffc93a' : '#ff9a2e'} />
        ))}
      </g>
      <circle r={r} fill="url(#pGold)" stroke="#a85a14" strokeWidth={r * 0.04} />
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * r * 0.55} cy={r * 0.2} rx={r * 0.14} ry={r * 0.09} fill="#ff8a4a" opacity=".7" />
      ))}
      <Face t={t} r={r} mood={mood} lx={lx} ly={ly} skin="#f8cc5a" ink="#6b2a10" seed={seed} />
    </g>
  </g>
);

/* ---- a painted place that can also be turned round; children are pinned to the painting ---- */
const frame = (v: View, d: number) => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl((v.cx - 960) * d, -X, X), cy: 540 + cl((v.cy - 540) * d, -Y, Y)};
};
export const Stage: React.FC<{id: string; v: View; d?: number; flip?: boolean; op?: number; children?: any}> = ({id, v, d = 1, flip, op, children}) => {
  const f = frame(v, d);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      <g transform={flip ? 'translate(1920 0) scale(-1 1)' : undefined}>
        <Pic id={id} x={-96} y={-54} w={2112} op={op} />
      </g>
      {children}
    </g>
  );
};

/* ---- the sea. We look north, so east, where the sky is getting light, is on the right ---- */
export const HOR = 830;
export const seaY = (t: number, x: number, k = 1) => (Math.sin(x / 150 + t * 1.5) * 6 + Math.sin(x / 83 - t * 2.1) * 3) * k;
/** the date line on the water: it runs away from us to the horizon, due north */
export const SeaLine: React.FC<{t: number; x: number; p?: number; beam?: number; o?: number}> = ({t, x, p = 1, beam = 1, o = 1}) => {
  if (p <= 0) return null;
  const top = mix(1160, HOR + 1, 1 - (1 - p) ** 2),
    w = (y: number) => mix(3, 30, (y - HOR) / 330);
  return (
    <g opacity={o}>
      <defs>
        <linearGradient id="dlBeam" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={LINE} stopOpacity="0" />
          <stop offset="1" stopColor={LINE} stopOpacity=".75" />
        </linearGradient>
      </defs>
      <g style={{mixBlendMode: 'screen'}}>
        <path d={`M${x - w(top) * 5} ${top}H${x + w(top) * 5}L${x + 170} 1160H${x - 170}Z`} fill={LINE} opacity={0.2 + 0.05 * sn(t, 1.3)} />
        <path d={`M${x - w(top) * 2.4} ${top}H${x + w(top) * 2.4}L${x + 76} 1160H${x - 76}Z`} fill={LINE} opacity=".35" />
        {p >= 1 && beam > 0 && (
          <g opacity={beam}>
            <rect x={x - 26} y={330} width={52} height={HOR - 330} fill="url(#dlBeam)" opacity={0.4 + 0.1 * sn(t, 1.7)} />
            <rect x={x - 6} y={240} width={12} height={HOR - 240} fill="url(#dlBeam)" />
          </g>
        )}
      </g>
      <path d={`M${x - w(top)} ${top}H${x + w(top)}L${x + 30} 1160H${x - 30}Z`} fill="#f2fffb" />
      {/* light running north along it */}
      {[...Array(9)].map((_, i) => {
        const q = (t * 0.55 + i / 9) % 1,
          y = mix(1160, HOR, 1 - (1 - q) ** 2.2);
        return y < top ? null : <ellipse key={i} cx={x + sn(t, 1.1, i * 0.3) * w(y) * 2.4} cy={y} rx={w(y) * 1.5} ry={w(y) * 0.28} fill="#fff" opacity=".85" />;
      })}
      {p < 1 && <Glow x={x} y={top} r={90} c={LINE} />}
    </g>
  );
};
export const Sea: React.FC<{t: number; v: View; line?: number; beam?: number; lx?: number; children?: any; behind?: any; night?: number}> = ({t, v, line = 1, beam = 1, lx = 960, children, behind, night = 0}) => {
  const wave = (y: number, k: number, ph: number) => {
    let d = `M-140 ${y}`;
    for (let x = -140; x <= 2060; x += 40) d += `L${x} ${(y + seaY(t + ph, x * 1.3 + ph * 400, k)).toFixed(1)}`;
    return d + 'L2060 1250L-140 1250Z';
  };
  return (
    <g>
      <Stage id="ocean" v={v} flip>
        {[...Array(18)].map((_, i) => (
          <Spark key={i} x={rnd(i * 3.3) * 1050 - 40} y={rnd(i * 5.7) * 560} r={4 + 9 * Math.abs(sn(t, 2 + rnd(i) * 2, rnd(i * 2)))} c="#e4f3ff" />
        ))}
        {(() => {
          const q = ((t + 1.2) % 5.3) / 0.8;
          return q < 1 ? <path d={`M${260 + q * 520} ${90 + q * 190}l-110 -40`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={Math.sin(q * Math.PI)} /> : null;
        })()}
        <Glow x={1730} y={760} r={420 + 20 * sn(t, 3)} c="#ffd98a" o={0.45} />
        {[...Array(5)].map((_, i) => {
          const bx = 1180 + ((t * (30 + i * 5) + i * 170) % 900),
            by = 520 + i * 26 + sn(t, 3, i * 0.2) * 14,
            f = Math.sin(t * 7 + i) * 11;
          return <path key={i} d={`M${bx - 20} ${by - f}Q${bx - 8} ${by - 8} ${bx} ${by}Q${bx + 8} ${by - 8} ${bx + 20} ${by - f}`} stroke="#5a3a50" strokeWidth={4} fill="none" strokeLinecap="round" opacity=".75" />;
        })}
        {[...Array(70)].map((_, i) => {
          const q = rnd(i * 2.3) ** 1.3,
            X = rnd(i * 5.1) * 2050 - 60 + sn(t, 5, rnd(i)) * 22,
            life = Math.abs(sn(t, 2.4 + rnd(i) * 2, rnd(i * 9))),
            w = (16 + 90 * q) * (0.4 + 0.6 * life);
          return <rect key={i} x={X - w / 2} y={HOR + 8 + q * 240} width={w} height={2 + 5 * q} rx={3} fill={X > 1150 ? '#ffe9b4' : '#9fd8ea'} opacity={0.55 * life} />;
        })}
        {night > 0 && <rect x={-100} y={-60} width={2120} height={1200} fill="#050d28" opacity={night} />}
        {behind}
        <SeaLine t={t} x={lx} p={line} beam={beam} />
        {children}
        <defs>
          <linearGradient id="wv" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#173a5c" />
            <stop offset=".5" stopColor="#2c6a86" />
            <stop offset="1" stopColor="#d98d6c" />
          </linearGradient>
        </defs>
        <path d={wave(1046, 1.4, 0.4)} fill="url(#wv)" opacity=".62" />
        <path d={wave(1046, 1.4, 0.4)} fill="none" stroke="#dff8ff" strokeWidth={4} opacity=".5" />
        <path d={wave(1086, 1.9, 1.7)} fill="url(#wv)" opacity=".85" />
      </Stage>
    </g>
  );
};
/** a ring of foam that spreads on the water */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string}> = ({t, a, x, y, s = 1, c = '#eafcff'}) => {
  const p = (t - a) / 0.8;
  if (p < 0 || p > 1) return null;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={170 * s * eo(p)} ry={34 * s * eo(p)} fill="none" stroke={c} strokeWidth={9 * (1 - p)} />
      {[...Array(14)].map((_, i) => {
        const vx = ((i + 0.5) / 14 - 0.5 + (rnd(i * 3.3) - 0.5) * 0.2) * 520 * s,
          vy = -(260 + rnd(i * 7.1) * 340) * s,
          X = x + vx * p * 0.8,
          Y = y + vy * p * 0.8 + 620 * s * p * p;
        return Y > y + 20 ? null : <ellipse key={i} cx={X} cy={Y} rx={(5 + 6 * rnd(i)) * s * cl(p * 5)} ry={(8 + 8 * rnd(i)) * s * cl(p * 5)} fill={c} opacity={1 - p * 0.6} />;
      })}
    </g>
  );
};

/* ---- the gate over the line: two rafts, two posts, one day board ---- */
export const Raft: React.FC<{t: number; x: number; y: number; w?: number; seed?: number}> = ({t, x, y, w = 480, seed = 0}) => (
  <g transform={`translate(${x} ${y + seaY(t, x)}) rotate(${sn(t, 3.1, seed) * 0.6})`} {...ink(5)}>
    <ellipse cy={56} rx={w * 0.54} ry={22} fill="#0a2236" opacity=".4" stroke="none" />
    {[-0.36, 0, 0.36].map((q) => (
      <g key={q} transform={`translate(${q * w} 44)`}>
        <ellipse rx={w * 0.14} ry={30} fill="url(#pRed)" />
        <path d={`M${-w * 0.13} -8Q0 8 ${w * 0.13} -8`} stroke="#fff" strokeWidth={10} fill="none" />
      </g>
    ))}
    <path d={`M${-w / 2 + 26} -20H${w / 2 - 26}L${w / 2} 22H${-w / 2}Z`} fill="url(#pWood)" />
    {[-0.3, -0.1, 0.1, 0.3].map((q) => (
      <path key={q} d={`M${q * (w - 50)} -20L${q * w} 22`} strokeWidth={3} opacity=".5" fill="none" />
    ))}
    <rect x={-w / 2} y={20} width={w} height={18} rx={5} fill="#7a4522" />
  </g>
);
export const Gate: React.FC<{t: number; seq: [number, string][]; x?: number; top?: number; jolt?: number}> = ({t, seq, x = 960, top = 330, jolt = 0}) => (
  <g {...ink(5)}>
    {[-1, 1].map((d) => {
      const px = x + d * 430,
        y = 958 + seaY(t, x + d * 330);
      return (
        <g key={d}>
          <rect x={px - 17} y={top + 4} width={34} height={y - top - 4} fill="url(#pWood)" />
          <rect x={px - 9} y={top + 10} width={7} height={y - top - 20} fill="#f0bd7c" opacity=".6" stroke="none" />
          {[0.25, 0.5, 0.75].map((q) => (
            <path key={q} d={`M${px - 17} ${mix(top, y, q)}l34 -14m-34 26l34 -14`} stroke="#f2e2b8" strokeWidth={6} />
          ))}
          <Glow x={px - d * 66} y={top + 96} r={90 + 8 * sn(t, 1.3, d)} c="#ffd36a" o={0.75} />
          <g transform={`translate(${px - d * 66} ${top + 30}) rotate(${sn(t, 2.4, d * 0.2) * 5})`}>
            <path d="M0 -6V34" strokeWidth={4} />
            <path d="M-20 36H20L26 86Q0 98 -26 86Z" fill="url(#pGold)" />
            <path d="M-22 36H22L14 22H-14Z" fill="url(#pTeal)" />
          </g>
        </g>
      );
    })}
    <path d={`M${x - 500} ${top + 6}Q${x} ${top - 40} ${x + 500} ${top + 6}L${x + 480} ${top + 44}Q${x} ${top + 2} ${x - 480} ${top + 44}Z`} fill="url(#pWood)" />
    {[...Array(17)].map((_, i) => {
      const q = i / 16,
        X = x - 400 + q * 800,
        Y = top + 40 + Math.sin(((q * 2) % 1) * Math.PI) * 26 - Math.sin(q * Math.PI) * 20;
      return Math.abs(X - x) < 150 ? null : <path key={i} d={`M${X - 13} ${Y}H${X + 13}L${X + sn(t, 1.4, i * 0.13) * 5} ${Y + 34}Z`} fill={['#ff8fa3', '#ffd23a', '#5fc6c0'][i % 3]} strokeWidth={3} />;
    })}
    <g transform={`rotate(${sn(t, 2.9) * 1.2 + jolt * Math.sin(t * 40) * 3} ${x} ${top - 10})`}>
      <path d={`M${x - 70} ${top - 8}V${top + 26}M${x + 70} ${top - 8}V${top + 26}`} strokeWidth={8} stroke="#6b4a2a" />
      <DayCard t={t} x={x} y={top + 156} s={1} seq={seq} id="gate" />
    </g>
  </g>
);

/* ---- a small boat. x, y = the water under its middle; it sails to the right (flip: to the left) ---- */
export const Boat: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; c?: string; sail?: string; children?: any; front?: any; go?: number; mast?: number}> = ({t, x, y, s = 1, flip, c = 'pRed', sail = 'pSail', children, front, go = 1, mast = -60}) => {
  const Y = y + seaY(t, x, 1.3),
    a = sn(t, 2.7) * 2.2,
    puff = sn(t, 1.9) * 8 + 26 * go;
  return (
    <g transform={`translate(${x} ${Y}) rotate(${a}) scale(${s})`}>
      <g transform={flip ? 'scale(-1 1)' : undefined} {...ink(5)}>
        <ellipse cy={18} rx={330} ry={26} fill="#06182a" opacity=".45" stroke="none" />
        <rect x={mast - 9} y={-560} width={18} height={490} rx={8} fill="url(#pWood)" />
        <path d={`M${mast - 14} -540Q${mast - 150 - puff} -340 ${mast - 246} -150Q${mast - 120} -128 ${mast - 14} -140Z`} fill={`url(#${sail})`} />
        <path d={`M${mast - 14} -440Q${mast - 110 - puff * 0.7} -400 ${mast - 104} -390M${mast - 14} -330Q${mast - 120} -290 ${mast - 168} -278M${mast - 14} -220Q${mast - 130} -204 ${mast - 218} -200`} strokeWidth={4} fill="none" opacity=".35" />
        <path d={`M${mast} -560L${mast - 62 + sn(t, 0.7) * 8} ${-586 + sn(t, 0.6) * 5}L${mast} -610Z`} fill="url(#pCoral)" />
        <path d="M-296 -82L-250 -96H262L340 -122L330 -84Z" fill="#5b3216" />
      </g>
      {children}
      <g transform={flip ? 'scale(-1 1)' : undefined} {...ink(5)}>
        <path d="M-306 -84Q-120 -66 60 -68Q230 -72 350 -126Q330 -10 236 22H-222Q-292 -8 -306 -84Z" fill={`url(#${c})`} />
        <path d="M-300 -56Q-120 -38 60 -40Q220 -44 340 -92L332 -70Q220 -22 60 -18Q-120 -16 -290 -32Z" fill="#fff4dc" strokeWidth={3} />
        {[-190, -80, 30, 140].map((q) => (
          <g key={q}>
            <circle cx={q} cy={0 - (q > 100 ? 8 : 0)} r={14} fill="url(#pBrass)" strokeWidth={4} />
            <circle cx={q} cy={0 - (q > 100 ? 8 : 0)} r={7} fill="#ffe9a0" strokeWidth={2} />
          </g>
        ))}
      </g>
      {front}
      <g transform={flip ? 'scale(-1 1)' : undefined}>
        {[0, 1, 2, 3].map((i) => {
          const q = (t * 0.9 + i / 4) % 1;
          return <ellipse key={i} cx={320 - q * 640} cy={22 + sn(t, 0.8, i * 0.3) * 4} rx={54} ry={9} fill="#eafcff" opacity={0.75 * Math.sin(q * Math.PI)} />;
        })}
        {go > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${-330 - ((t * 120 + i * 70) % 210)} ${18 + i * 9}h${-90 - i * 20}`} stroke="#eafcff" strokeWidth={6} strokeLinecap="round" opacity={0.55 * go} />)}
      </g>
    </g>
  );
};

/* ---- cakes ---- */
export const Cake: React.FC<{t: number; x: number; y: number; s?: number; lit?: number; c?: string; tiers?: number}> = ({t, x, y, s = 1, lit = 1, c = '#ff9db0', tiers = 2}) => {
  const top = tiers > 1 ? -150 : -88;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...ink(5)}>
      <ellipse cy={2} rx={128} ry={17} fill="#e8f1f4" />
      <path d="M-104 -84V-8Q0 14 104 -8V-84Z" fill="url(#pTan)" />
      <path d="M-104 -52Q0 -32 104 -52V-38Q0 -18 -104 -38Z" fill="#fff" strokeWidth={3} />
      <path d={`M-108 -88Q0 -112 108 -88V-66q-14 22 -27 2q-14 26 -27 4q-14 22 -27 2q-14 22 -27 2q-14 22 -27 0q-14 20 -27 -2q-14 20 -27 -2q-14 16 -27 -4Z`} fill={c} />
      {tiers > 1 && (
        <g>
          <path d="M-66 -148V-92Q0 -78 66 -92V-148Z" fill="url(#pTan)" />
          <path d="M-70 -150Q0 -168 70 -150V-134q-12 18 -23 2q-12 20 -24 2q-12 18 -23 2q-12 18 -24 0q-12 16 -23 -2q-12 14 -23 -4Z" fill="#fff4dc" />
        </g>
      )}
      {(tiers > 1 ? [-36, 0, 36] : [-52, 0, 52]).map((q, i) => (
        <g key={q} transform={`translate(${q} ${top - 2})`}>
          <rect x={-6} y={-42} width={12} height={44} rx={4} fill={['#5fc6c0', '#ffd23a', '#ef6a55'][i]} strokeWidth={3} />
          {lit > 0.05 && (
            <g transform={`translate(0 -46) scale(${lit})`} stroke="none">
              <Glow x={0} y={-12} r={56} c="#ffd36a" o={0.8} />
              <path d={`M0 4Q-11 -8 ${sn(t, 0.31, i * 0.3) * 4} -30Q11 -8 0 4Z`} fill="#ff9a2e" />
              <path d={`M0 2Q-5 -6 ${sn(t, 0.31, i * 0.3) * 2} -16Q5 -6 0 2Z`} fill="#fff3b0" />
            </g>
          )}
        </g>
      ))}
    </g>
  );
};

/* ---- lunch in the far east, sleep in the west ---- */
export const Roo: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; bite?: number; flip?: boolean; food?: boolean; lx?: number}> = ({t, x, y, s = 1, mood = 'happy2', bite = 0, flip, food = true, lx = 0}) => {
  const chew = Math.abs(sn(t, 0.5)) * 3,
    b = sn(t, 2.2) * 2,
    hy = mix(-150, -206, bite);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} {...ink(5)}>
      <ellipse rx={130} ry={14} fill="#071525" opacity=".3" stroke="none" />
      <path d={`M-40 -40Q-130 10 -190 ${-22 + sn(t, 1.7) * 10}Q-150 -4 -56 -92Z`} fill="url(#pTan)" />
      <path d={`M-70 -14Q-88 -120 -40 ${-190 + b}Q0 ${-214 + b} 34 ${-186 + b}Q82 -120 66 -14Q0 8 -70 -14Z`} fill="url(#pTan)" />
      <path d="M-34 -20Q-42 -110 0 -138Q42 -110 34 -20Q0 -8 -34 -20Z" fill="#f8e2bd" strokeWidth={3} />
      <path d="M-34 -74Q0 -56 34 -74" fill="none" strokeWidth={4} />
      <path d="M-86 0Q-92 -26 -50 -26Q-14 -22 -12 0ZM86 0Q92 -26 50 -26Q14 -22 12 0Z" fill="url(#pTan)" />
      <g transform={`translate(0 ${-196 + b}) rotate(${sn(t, 2.6) * 2.5})`}>
        {[-1, 1].map((d) => (
          <g key={d} transform={`rotate(${d * 17 + sn(t, 1.3, d * 0.2) * 4})`}>
            <path d={`M${d * 14 - 18} -66Q${d * 24 - 6} -158 ${d * 14 + 10} -158Q${d * 24 + 22} -120 ${d * 14 + 18} -62Z`} fill="url(#pTan)" />
            <path d={`M${d * 14 - 6} -74Q${d * 20} -140 ${d * 14 + 8} -138Q${d * 20 + 8} -110 ${d * 14 + 6} -74Z`} fill="#f2a58c" strokeWidth={2} />
          </g>
        ))}
        <path d="M-50 -36Q-52 -86 0 -88Q52 -86 50 -36Q46 14 0 16Q-46 14 -50 -36Z" fill="url(#pTan)" />
        <ellipse cy={-8 + chew} rx={31} ry={23} fill="#f8e2bd" strokeWidth={3} />
        <path d="M-12 -24Q0 -34 12 -24Q6 -10 0 -10Q-6 -10 -12 -24Z" fill="#3a2418" strokeWidth={2} />
        <path d={`M-12 ${-2 + chew}Q0 ${8 + chew} 12 ${-2 + chew}`} fill="none" strokeWidth={4} />
        <g transform="translate(0 -44)">
          {[-22, 22].map((d) =>
            mood === 'laugh' ? (
              <path key={d} d={`M${d - 9} 2q9 -14 18 0`} fill="none" strokeWidth={5} />
            ) : (
              <g key={d}>
                <ellipse cx={d} rx={10} ry={mood === 'shock' ? 15 : 12} fill="#fff" strokeWidth={3} />
                <circle cx={d + lx * 4} cy={2} r={6} fill={OUT} stroke="none" />
                {blink(t, 0.8) > 0.5 && <ellipse cx={d} rx={11} ry={13} fill="#c98d56" strokeWidth={3} />}
              </g>
            ),
          )}
        </g>
      </g>
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * 48} -156Q${d * 84} -128 ${d * 30} ${hy + 26}`} stroke={OUT} strokeWidth={28} fill="none" />
      ))}
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * 48} -156Q${d * 84} -128 ${d * 30} ${hy + 26}`} stroke="#c98d56" strokeWidth={19} fill="none" />
      ))}
      {food && (
        <g transform={`translate(0 ${hy + 14}) rotate(${sn(t, 1.7) * 3})`}>
          <path d="M-58 0Q-54 -36 0 -38Q54 -36 58 0Z" fill="#e0a050" />
          <path d="M-62 4q12 -12 22 0t22 0t22 0t22 0t22 0t14 -2L56 12H-58Z" fill="#7cc26a" strokeWidth={3} />
          <rect x={-58} y={10} width={116} height={9} fill="#e8563f" strokeWidth={3} />
          <path d="M-58 20H58Q56 40 40 40H-40Q-56 40 -58 20Z" fill="#e0a050" />
          <path d="M-30 -22l6 -4M-6 -28l6 -3M20 -24l6 -3" stroke="#fff3d0" strokeWidth={4} />
        </g>
      )}
    </g>
  );
};
const Mane: React.FC<{r: number; n?: number}> = ({r, n = 13}) => (
  <path
    d={[...Array(n)].map((_, i) => {
      const a = (i / n) * Math.PI * 2,
        b = ((i + 1) / n) * Math.PI * 2,
        m = (a + b) / 2;
      return `${i ? '' : `M${Math.cos(a) * r} ${Math.sin(a) * r}`}Q${Math.cos(m) * r * 1.42} ${Math.sin(m) * r * 1.42} ${Math.cos(b) * r} ${Math.sin(b) * r}`;
    }).join('') + 'Z'}
    fill="url(#pMane)"
  />
);
export const LionHead: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'sleep' | 'calm' | 'shock' | 'joy'; a?: number; lx?: number}> = ({t, x, y, s = 1, mood = 'calm', a = 0, lx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 3.2) * 2}) scale(${s})`} {...ink(5)}>
    <Mane r={66} />
    {[-1, 1].map((d) => (
      <circle key={d} cx={d * 42} cy={-42} r={17} fill="url(#pLion)" />
    ))}
    <circle r={52} fill="url(#pLion)" />
    <ellipse cy={22} rx={28} ry={20} fill="#fff0cf" strokeWidth={3} />
    <path d="M-10 8Q0 2 10 8Q6 20 0 20Q-6 20 -10 8Z" fill="#6b2c1a" strokeWidth={2} />
    {mood === 'shock' ? <ellipse cy={33} rx={7} ry={9} fill="#6b2230" strokeWidth={3} /> : <path d="M-11 26Q-5 34 0 26Q5 34 11 26" fill="none" strokeWidth={3.6} />}
    {[-20, 20].map((q) =>
      mood === 'sleep' || mood === 'joy' ? (
        <path key={q} d={mood === 'joy' ? `M${q - 9} -4q9 -13 18 0` : `M${q - 9} -7q9 8 18 0`} fill="none" strokeWidth={4.6} />
      ) : (
        <g key={q}>
          <ellipse cx={q} cy={-7} rx={9} ry={mood === 'shock' ? 15 : 11} fill="#fff" strokeWidth={3} />
          <circle cx={q + lx * 4} cy={-6} r={5} fill={OUT} stroke="none" />
        </g>
      ),
    )}
  </g>
);
export const Lion: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => {
  const br = sn(t, 3.2) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...ink(5)}>
      <ellipse rx={190} ry={16} fill="#050c1c" opacity=".4" stroke="none" />
      <path d={`M150 -20Q214 -24 206 ${-70 + sn(t, 2.4) * 10}`} fill="none" stroke={OUT} strokeWidth={20} />
      <path d={`M150 -20Q214 -24 206 ${-70 + sn(t, 2.4) * 10}`} fill="none" stroke="#d99a42" strokeWidth={11} />
      <circle cx={205} cy={-82 + sn(t, 2.4) * 10} r={17} fill="url(#pMane)" />
      <path d={`M-110 0Q-130 ${-96 - br} 20 ${-104 - br}Q172 ${-100 - br} 168 -20Q166 0 140 0Z`} fill="url(#pLion)" />
      <path d="M70 0Q70 -52 118 -52Q160 -48 160 0Z" fill="url(#pLion)" />
      <path d="M-150 0Q-152 -26 -120 -26H-30Q-14 -14 -20 0Z" fill="url(#pLion)" />
      <LionHead t={t} x={-92} y={-62 - br * 0.5} s={0.98} mood="sleep" a={-6} />
      <Zzz t={t} x={-40} y={-150} s={1.6} />
    </g>
  );
};

/* ---- the islanders of an invented island ---- */
export const Crab: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'calm' | 'shock' | 'joy' | 'worry'; seed?: number; lx?: number; walk?: number; up?: number; hat?: number; c?: string}> = ({t, x, y, s = 1, mood = 'calm', seed = 0, lx = 0, walk = 0, up = 0, hat = 0, c}) => {
  const j = mood === 'joy' ? Math.abs(sn(t, 0.5, rnd(seed))) * 34 : 0,
    arm = Math.max(up, mood === 'joy' ? 1 : 0),
    w = walk ? Math.sin(t * walk * 9) * 6 : 0;
  return (
    <g transform={`translate(${x} ${y - j * s}) scale(${s}) rotate(${sn(t, 1.4, rnd(seed)) * 2})`} {...ink(4.4)}>
      <ellipse cy={2 + j} rx={62 - j * 0.4} ry={8} fill="#071525" opacity=".32" stroke="none" />
      {[-1, 1].map((d) => (
        <g key={d}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${d * (30 + i * 6)} -22Q${d * (58 + i * 10)} ${-36 + i * 6} ${d * (58 + i * 12) + w * (i % 2 ? 1 : -1)} 0`} fill="none" stroke="#b8392e" strokeWidth={8} />
          ))}
          <path d={`M${d * 40} -40Q${d * 72} -46 ${d * 70} ${mix(-62, -92, arm)}`} fill="none" stroke="#c8443a" strokeWidth={12} />
          <g transform={`translate(${d * 70} ${mix(-70, -102, arm)}) rotate(${d * (12 + sn(t, 0.8, rnd(seed)) * 9)})`}>
            <path d={`M-22 6Q-30 -30 -4 -40Q-10 -20 2 -16Q8 -32 20 -34Q32 -8 14 12Q-6 22 -22 6Z`} fill="url(#pCrab)" />
          </g>
        </g>
      ))}
      <path d="M-56 -30Q-52 -72 0 -74Q52 -72 56 -30Q36 -4 0 -4Q-36 -4 -56 -30Z" fill={c ? `url(#${c})` : 'url(#pCrab)'} />
      <ellipse cx={-22} cy={-56} rx={14} ry={6} fill="#fff" opacity=".5" stroke="none" transform="rotate(-18 -22 -56)" />
      {[-17, 17].map((q) => (
        <g key={q}>
          <path d={`M${q} -70V-86`} strokeWidth={7} stroke="#b8392e" />
          <circle cx={q} cy={-94} r={mood === 'shock' ? 15 : 12.5} fill="#fff" strokeWidth={3.4} />
          {mood === 'joy' ? <path d={`M${q - 6} -92q6 -8 12 0`} fill="none" strokeWidth={4} /> : <circle cx={q + lx * 5} cy={-93} r={5.6} fill={OUT} stroke="none" />}
        </g>
      ))}
      {mood === 'joy' ? <path d="M-16 -40Q0 -12 16 -40Z" fill="#6b1f2c" strokeWidth={3} /> : mood === 'shock' ? <ellipse cy={-32} rx={7} ry={9} fill="#6b1f2c" strokeWidth={3} /> : <path d={mood === 'worry' ? 'M-14 -28Q0 -42 14 -28' : 'M-14 -36Q0 -24 14 -36'} fill="none" strokeWidth={4} />}
      {hat === 1 && <path d="M-40 -104Q0 -122 40 -104Q24 -110 20 -132Q0 -142 -20 -132Q-24 -110 -40 -104Z" fill="#f2d28a" />}
      {hat === 2 && <path d="M0 -106L-22 -118V-94ZM0 -106L22 -118V-94Z" fill="#ffd23a" />}
    </g>
  );
};
/** an island seen from above and a little from the side, for the map */
export const Isle: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; hut?: boolean}> = ({t, x, y, s = 1, seed = 0, hut = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...ink(4)}>
    <ellipse cy={10} rx={118} ry={62} fill="#a8f5ea" opacity={0.4 + 0.1 * sn(t, 2, seed)} stroke="none" />
    <ellipse cy={6} rx={94} ry={46} fill="#f6dfa4" strokeWidth={3.4} />
    <path d="M-72 0Q-60 -34 -20 -30Q10 -44 44 -28Q80 -20 70 6Q30 24 -30 20Q-70 18 -72 0Z" fill="#7cb95a" strokeWidth={3} />
    {[[-44, -8, -8], [46, -10, 10]].map(([px, py, a], i) => (
      <g key={i} transform={`translate(${px} ${py}) rotate(${a + sn(t, 2.6, i * 0.3 + seed) * 4})`}>
        <path d="M-4 0Q-2 -34 4 -54L11 -53Q6 -30 7 0Z" fill="#9a6335" strokeWidth={3} />
        {[-150, -105, -60, -15, 25].map((g) => (
          <path key={g} d="M0 0Q22 -16 46 2Q22 -2 0 6Z" fill="#3f9a5a" strokeWidth={2.6} transform={`translate(7 -54) rotate(${g})`} />
        ))}
      </g>
    ))}
    {hut && (
      <g transform="translate(2 4)">
        <rect x={-20} y={-24} width={40} height={24} fill="#e0b070" strokeWidth={3} />
        <rect x={-6} y={-16} width={12} height={16} fill="#ffdf8a" strokeWidth={2} />
        <path d="M-30 -22L0 -50L30 -22Z" fill="#c78b45" strokeWidth={3} />
      </g>
    )}
  </g>
);

/* ---- jokes that do not work ---- */
export const TimeMachine: React.FC<{t: number; x: number; y: number; s?: number; on?: number; a?: number}> = ({t, x, y, s = 1, on = 0, a = 0}) => (
  <g transform={`translate(${x + on * Math.sin(t * 43) * 3} ${y}) rotate(${a}) scale(${s})`} {...ink(5)}>
    <path d="M-120 0L-104 -270Q-100 -320 0 -324Q100 -320 104 -270L120 0Z" fill="url(#pBrass)" />
    <path d="M-88 -10L-76 -250Q-70 -286 0 -288Q70 -286 76 -250L88 -10Z" fill="url(#pTeal)" />
    <circle cy={-186} r={56} fill="#0d2438" />
    <g fill="none" strokeWidth={7} stroke={LINE} opacity={0.4 + 0.6 * on}>
      <path d={`M0 0${[...Array(40)].map((_, i) => `L${Math.cos(i * 0.42) * i * 1.15} ${Math.sin(i * 0.42) * i * 1.15}`).join('')}`} transform={`translate(0 -186) rotate(${t * 300})`} />
    </g>
    {[-48, 0, 48].map((q, i) => (
      <circle key={q} cx={q} cy={-94} r={15} fill={(t * 9 + i) % 3 < 1 + on ? ['#ff6a55', '#ffd23a', '#7dffb0'][i] : '#33506a'} strokeWidth={4} />
    ))}
    <rect x={-60} y={-62} width={120} height={36} rx={8} fill="#10263a" />
    <Txt x={0} y={-34} s={26} c="#ffb24a">
      {`-${Math.floor(((t * 37) % 1) * 90) + 10} h`}
    </Txt>
    <path d={`M112 -120L168 ${-190 + on * 50}`} strokeWidth={13} />
    <path d={`M112 -120L168 ${-190 + on * 50}`} strokeWidth={6} stroke="#c9d5db" />
    <circle cx={168} cy={-190 + on * 50} r={18} fill="url(#pRed)" />
    <path d="M0 -324V-366" strokeWidth={9} />
    <circle cy={-378} r={17} fill={on ? '#fff3a0' : '#c9d5db'} />
    {on > 0 &&
      [0, 1, 2, 3].map((i) => {
        const q = (t * 1.3 + i / 4) % 1;
        return <circle key={i} cx={-130 - q * 50} cy={-250 - q * 110} r={14 + q * 26} fill="#f4f0ea" opacity={(1 - q) * 0.8} stroke="none" />;
      })}
  </g>
);
export const MagicHat: React.FC<{x: number; y: number; s?: number; a?: number; front?: boolean}> = ({x, y, s = 1, a = 0, front}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...ink(5)}>
    {!front ? (
      <ellipse cy={-150} rx={92} ry={22} fill="#0a1024" />
    ) : (
      <g>
        <path d="M-92 -150Q0 -114 92 -150L76 -6Q0 16 -76 -6Z" fill="url(#pHat)" />
        <path d="M-84 -84Q0 -52 84 -84L80 -46Q0 -16 -80 -46Z" fill="url(#pRed)" />
        <path d="M-128 -152Q-120 -128 0 -118Q120 -128 128 -152Q120 -134 0 -128Q-120 -134 -128 -152Z" fill="url(#pHat)" />
        <Spark x={-30} y={-100} r={16} />
        <Spark x={38} y={-24} r={12} />
      </g>
    )}
  </g>
);
/** the emergency chain of an Indian railway carriage, which does not work on planets */
export const Chain: React.FC<{x: number; y: number; pull: number; off?: number; a?: number}> = ({x, y, pull, off = 0, a = 0}) => (
  <g>
    <g {...ink(4)}>
      {[...Array(30)].map((_, i) => {
        const yy = y + pull - 46 - i * 34;
        return off && i < 1 ? null : <rect key={i} x={x - (i % 2 ? 6 : 10)} y={yy} width={i % 2 ? 12 : 20} height={42} rx={9} fill="none" stroke={i % 2 ? '#8fa2ad' : '#d5dde2'} strokeWidth={6} />;
      })}
    </g>
    <g transform={`translate(${x} ${y + pull + off}) rotate(${a})`} {...ink(6)}>
      <path d="M0 -30L-70 0H70Z" fill="none" strokeWidth={13} />
      <path d="M0 -30L-70 0H70Z" fill="none" stroke="#c9d5db" strokeWidth={6} />
      <rect x={-196} y={-6} width={392} height={34} rx={17} fill="url(#pRed)" />
      <rect x={-176} y={-1} width={352} height={7} rx={3.5} fill="#fff" opacity=".5" stroke="none" />
    </g>
  </g>
);

/* ---- a round window on another place; f = 0 a window of radius r at x,y .. 1 the whole screen ---- */
export const Win: React.FC<{id: string; x: number; y: number; r: number; f?: number; fx?: number; fy?: number; z?: number; children: any; rim?: string}> = ({id, x, y, r, f = 0, fx = 960, fy = 540, z = 0.62, children, rim = 'url(#pBrass)'}) => {
  if (r <= 1) return null;
  const X = mix(x, 960, f),
    Y = mix(y, 540, f),
    R = mix(r, 1180, f * f),
    k = mix(z * (r / 230), 1, f),
    ax = mix(fx, 960, f),
    ay = mix(fy, 540, f);
  return (
    <g>
      <clipPath id={id}>
        <circle cx={X} cy={Y} r={R} />
      </clipPath>
      <circle cx={X + 8} cy={Y + 14} r={R + 18} fill="#040b18" opacity=".45" />
      <circle cx={X} cy={Y} r={R + 14} fill={rim} stroke={OUT} strokeWidth={6} />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${X} ${Y}) scale(${k}) translate(${-ax} ${-ay})`}>{children}</g>
      </g>
      <circle cx={X} cy={Y} r={R} fill="none" stroke={OUT} strokeWidth={5} />
    </g>
  );
};
/** a pin on the globe */
export const Pin: React.FC<{t: number; p: [number, number, number]; s?: number; c?: string}> = ({t, p, s = 1, c = '#ff6a45'}) =>
  p[2] < 0.05 ? null : (
    <g>
      <Glow x={p[0]} y={p[1]} r={64 * s * (1 + 0.15 * sn(t, 1.2))} c="#ffd36a" o={0.85} />
      <g transform={`translate(${p[0]} ${p[1] - Math.abs(sn(t, 1.6)) * 4}) scale(${s})`} {...ink(4)}>
        <path d="M0 0Q-26 -34 -26 -52A26 26 0 0 1 26 -52Q26 -34 0 0Z" fill={c} />
        <circle cy={-52} r={10} fill="#fff" />
      </g>
    </g>
  );
/** an arrow that follows a line of latitude, pointing east or west */
export const Wind: React.FC<{g: G; lat: number; a: number; b: number; p: number; c?: string; w?: number; h?: number}> = ({g, lat, a, b, p, c = GOLD, w = 20, h = 1.03}) => {
  if (p <= 0.02) return null;
  const e = a + (b - a) * p,
    [x, y] = gp(g, e, lat, h),
    [x0, y0] = gp(g, e - (b - a) * 0.02, lat, h),
    d = parallel(g, lat, a, e, h),
    r = (Math.atan2(y - y0, x - x0) * 180) / Math.PI,
    head = <path d={`M${-w * 0.4} ${-w * 1.5}L${w * 2} 0L${-w * 0.4} ${w * 1.5}Z`} transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round" />;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={OUT} strokeWidth={w + 12} />
      <g fill={OUT} stroke={OUT} strokeWidth={12}>
        {head}
      </g>
      <path d={d} stroke={c} strokeWidth={w} />
      <g fill={c}>{head}</g>
    </g>
  );
};
/** a small wooden sign on the ground */
export const Sign: React.FC<{t: number; x: number; y: number; a: number; w?: number; s?: number; c?: string; children: string}> = ({t, x, y, a, w = 150, s = 46, c = '#fff1cf', children}) => {
  const p = popIn(t, a);
  return p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${sn(t, 3.4, x) * 1})`} {...ink(5)}>
      <rect x={-9} y={-120} width={18} height={122} fill="url(#pWood)" />
      <rect x={-w / 2} y={-190} width={w} height={84} rx={14} fill={c} />
      <Txt x={0} y={-148 + s * 0.36} s={s} c="#24303c">
        {children}
      </Txt>
    </g>
  );
};
