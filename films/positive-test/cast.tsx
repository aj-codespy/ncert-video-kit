// The cast and props of this film. People and places are painted (pictures.json); every portrait, the machine and all the paper is drawn here so it can act.
import React from 'react';
import {Eye, Glow, Pic, Place, Txt, back, blink, cl, eo, fontFamily, makePeople, mix, pr, rnd, sn, type P, type Person, type View} from '@kit';
import {type Painting} from './paintings';

export const LINE = '#4a2a1c',
  NAVY = '#16324a',
  FAKE = '#ee5a3c',
  REAL = '#2f86d6',
  BEEP = '#ffb81c',
  BEEPD = '#b87400',
  CREAM = '#fffaf0';
const skin = '#d59261';
const PEOPLE = {
  tarahold: {face: [250, 143, 27], skin, brow: '#241f22', size: 0.94},
  tarathink: {face: [191, 137, 27], skin, brow: '#241f22', size: 0.94},
  tararun: {face: [634, 146, 26], skin, brow: '#241f22', size: 0.94, tilt: 4},
  tarapoint: {face: [307, 141, 27], skin, brow: '#241f22', size: 0.94},
  directorproud: {face: [502, 128, 27], skin, brow: '#2c2b30', size: 0.94},
  directorlook: {face: [232, 158, 23], skin, brow: '#2c2b30', size: 0.88, tilt: -10},
  grandmother: {face: [319, 148, 27], skin: '#c98555', brow: '#8f8f93', size: 0.94, lips: '#a5352f'},
} satisfies Record<string, Person>;
export const {Kid, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'tarathink');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/** a painted place with everything pinned to it */
export const World: React.FC<{id: string; v: View; children?: any}> = ({id, v, children}) => (
  <Place id={id} v={v} d={1}>
    {children}
  </Place>
);

export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['gGold', ['#fff0b0', '#f2bd4a', '#c98420', '#ffe08a']],
        ['gWhite', ['#ffffff', '#f3ead9', '#d9cbb4', '#fffaf0']],
        ['gRose', ['#d98a63', '#a9583a', '#7d3a28', '#cf8259']],
        ['gSky', ['#d6efff', '#8cc2e6', '#5b95c4', '#c2e4fa']],
        ['gCream', ['#fffdf6', '#f7ecd8', '#e2cfae', '#f4e6cc']],
        ['gCoral', ['#ffab92', '#f4765c', '#cf4a36', '#f58a70']],
        ['gLilac', ['#efe6fb', '#c9b5e6', '#a48bcb', '#d7c8ee']],
        ['gSteel', ['#ffffff', '#cbd6e0', '#93a5b5', '#dfe7ee']],
        ['gNavy', ['#5d8db3', '#2f5a80', '#1e3f5e', '#3f6f96']],
      ] as [string, string[]][]
    ).map(([id, c]) => (
      <linearGradient key={id} id={id} x1="0" y1="0" x2=".35" y2="1">
        <stop offset="0" stopColor={c[0]} />
        <stop offset=".4" stopColor={c[1]} />
        <stop offset=".78" stopColor={c[2]} />
        <stop offset="1" stopColor={c[3]} />
      </linearGradient>
    ))}
    <radialGradient id="gBulb" cx=".4" cy=".3" r=".85">
      <stop offset="0" stopColor="#fffde0" />
      <stop offset=".5" stopColor="#ffd23a" />
      <stop offset="1" stopColor="#ff9d0a" />
    </radialGradient>
    <radialGradient id="gBulbOff" cx=".4" cy=".3" r=".85">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#e9dfc6" />
      <stop offset="1" stopColor="#c7b891" />
    </radialGradient>
    <radialGradient id="gLens" cx=".38" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#d7f1ff" />
      <stop offset="1" stopColor="#7fbfe2" />
    </radialGradient>
    <radialGradient id="gCanvas" cx=".5" cy=".38" r=".8">
      <stop offset="0" stopColor="#d3e6f7" />
      <stop offset=".6" stopColor="#a3b9e0" />
      <stop offset="1" stopColor="#8286c0" />
    </radialGradient>
    <radialGradient id="gLight" cx=".5" cy=".4" r=".75">
      <stop offset="0" stopColor="#fff" stopOpacity=".6" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
    <MiniDefs />
  </defs>
);

/* ---- everybody's looks ---- */
export type Mood = 'calm' | 'cross' | 'joy' | 'shock' | 'sly' | 'sad';
export type Look = {bg: string; skin: string; coat: string; hair: string; hat: number; st: number; neck: number; frame: string; specs?: boolean; lady?: boolean};
const pick = <T,>(a: T[], n: number) => a[Math.floor(rnd(n) * a.length) % a.length];
const VAR = 36;
const looks: Look[] = Array.from({length: VAR}, (_, k) => {
  const lady = k % 3 === 1;
  return {
    bg: pick(['#cfe3f4', '#f8dcc6', '#e4d7f3', '#f9e8b4', '#d2ecdf', '#f9d0c6', '#dfe9c9'], k * 1.7 + 1),
    skin: pick(['#d4905c', '#b9743f', '#e3ab7c', '#94603a', '#efc49b'], k * 2.9 + 4),
    coat: pick(['#2f5a86', '#7d4c8c', '#e06a50', '#2c8a92', '#eda62c', '#a23a4a', '#8a77c4', '#f1e4c8', '#4f7f4a'], k * 3.7 + 2),
    hair: pick(['#2a2226', '#4a3122', '#8c8d92', '#e4e4e6', '#6a4326'], k * 5.3 + 3),
    hat: lady ? pick([6, 7, 6, 8], k * 1.3) : pick([0, 1, 1, 2, 3, 4, 5, 9], k * 4.1 + 6),
    st: lady ? 0 : pick([0, 1, 2, 3, 4, 2, 3], k * 6.7 + 2),
    neck: pick([0, 1, 2, 3], k * 7.9),
    frame: pick(['gGold', 'gGold', 'gWhite', 'gRose', 'gSky', 'gLilac'], k * 8.3),
    specs: rnd(k * 9.1) > 0.82,
    lady,
  };
});
const vary = (i: number) => (i * 11 + Math.floor(i / 7) * 5) % VAR;
export const lookOf = (i: number): Look => looks[vary(i)];
export const DUKELOOK: Look = {bg: '#e4d7f3', skin: '#efc49b', coat: '#7d4c8c', hair: '#6a4326', hat: 3, st: 3, neck: 1, frame: 'gGold'};
export const ADMIRAL: Look = {bg: '#cfe3f4', skin: '#e3ab7c', coat: '#2f5a86', hair: '#e4e4e6', hat: 5, st: 4, neck: 3, frame: 'gGold'};
export const KING: Look = {bg: '#f9e8b4', skin: '#d4905c', coat: '#a23a4a', hair: '#e4e4e6', hat: 2, st: 4, neck: 1, frame: 'gRose'};
export const DUKES: Look[] = [
  {bg: '#f9d0c6', skin: '#efc49b', coat: '#2c8a92', hair: '#4a3122', hat: 3, st: 2, neck: 1, frame: 'gGold'},
  {bg: '#d2ecdf', skin: '#d4905c', coat: '#a23a4a', hair: '#2a2226', hat: 1, st: 3, neck: 2, frame: 'gWhite'},
  {bg: '#cfe3f4', skin: '#e3ab7c', coat: '#eda62c', hair: '#e4e4e6', hat: 4, st: 4, neck: 1, frame: 'gGold'},
  {bg: '#f9e8b4', skin: '#b9743f', coat: '#8a77c4', hair: '#4a3122', hat: 3, st: 3, neck: 1, frame: 'gLilac'},
];

const dark = (c: string, k = 0.75) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');

/* moustaches: 1 small, 2 handlebar, 3 grand, 4 walrus. up = -1 droops, 1 bristles */
const Stache: React.FC<{k: number; c: string; up?: number; w?: number}> = ({k, c, up = 0, w = 1}) => {
  if (!k) return null;
  const X = [0, 9, 15, 21, 13][k] * w,
    y = [0, 2, -3, -5, 8][k] - up * [0, 2, 6, 9, 3][k],
    b = [0, 4, 5, 6, 9][k];
  return (
    <g fill={c} stroke={dark(c, 0.6)} strokeWidth={0.9} strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <path key={d} transform={`scale(${d} 1)`} d={`M0 -2.4Q${X * 0.35} ${-b * 0.9} ${X * 0.65} ${y * 0.4 - 1}Q${X * 0.85} ${y * 0.9 + 1} ${X} ${y}Q${X * 0.95} ${y + b * 0.8} ${X * 0.6} ${b * 0.8 + y * 0.3}Q${X * 0.25} ${b * 0.9} 0 ${b * 0.3}Z`} />
      ))}
    </g>
  );
};
const Hat: React.FC<{k: number; c: string; coat: string; mini?: boolean}> = ({k, c, coat, mini}) => {
  const s = {stroke: LINE, strokeWidth: mini ? 2 : 1.4, strokeLinejoin: 'round' as const};
  const acc = coat === '#e06a50' ? '#2f5a86' : '#e06a50';
  switch (k) {
    case 0: // neat short hair
      return <path d="M-19 -8Q-23 -32 0 -33Q23 -32 19 -8Q15 -19 3 -21Q-12 -21 -19 -8Z" fill={c} {...s} />;
    case 1: // turban
      return (
        <g {...s}>
          <path d="M-22 -12Q-27 -38 0 -40Q27 -38 22 -12Q10 -22 0 -23Q-10 -22 -22 -12Z" fill={acc} />
          {!mini && <path d="M-20 -20Q0 -36 16 -34M-10 -23Q8 -34 23 -24M-22 -15Q-14 -30 2 -38" fill="none" opacity=".55" />}
          <circle cy={-27} r={3} fill="#ffd23a" />
        </g>
      );
    case 2: // crown
      return (
        <g {...s}>
          <path d="M-19 -8Q-22 -24 0 -25Q22 -24 19 -8Q14 -17 0 -18Q-14 -17 -19 -8Z" fill={c} />
          <path d="M-20 -22L-23 -42L-11 -32L0 -46L11 -32L23 -42L20 -22Q0 -28 -20 -22Z" fill="url(#gGold)" />
          {!mini && [-11, 0, 11].map((x) => <circle key={x} cx={x} cy={x ? -27 : -29} r={2.4} fill={x ? '#2f86d6' : '#ee5a3c'} strokeWidth={0.8} />)}
        </g>
      );
    case 3: // velvet hat with a feather, long hair
      return (
        <g {...s}>
          <path d="M-19 -14Q-27 2 -20 16Q-13 14 -16 -4ZM19 -14Q27 2 20 16Q13 14 16 -4Z" fill={c} />
          <path d="M-29 -16Q0 -30 29 -16Q20 -22 18 -24Q16 -40 0 -40Q-16 -40 -18 -24Q-20 -22 -29 -16Z" fill={acc} />
          <path d="M8 -30Q20 -52 40 -42Q32 -28 10 -26Z" fill="#fffaf0" />
          {!mini && <path d="M10 -28Q22 -40 36 -41" fill="none" strokeWidth={1} />}
        </g>
      );
    case 4: // white wig
      return (
        <g {...s}>
          <path d="M-18 -10Q-22 -38 0 -39Q22 -38 18 -10Q12 -22 0 -23Q-12 -22 -18 -10Z" fill="#f3f1ec" />
          {[-1, 1].map((d) => [0, 1, 2].map((i) => <ellipse key={`${d}${i}`} cx={d * (21 + i)} cy={-12 + i * 10} rx={6.5} ry={5.4} fill="#f3f1ec" />))}
        </g>
      );
    case 5: // admiral's hat
      return (
        <g {...s}>
          <path d="M-19 -10Q-22 -22 0 -22Q22 -22 19 -10Q12 -17 0 -17Q-12 -17 -19 -10Z" fill={c} />
          <path d="M-36 -18Q-22 -26 -16 -40Q0 -50 16 -40Q22 -26 36 -18Q0 -32 -36 -18Z" fill="#24476b" />
          <path d="M-33 -19Q0 -34 33 -19" fill="none" stroke="#ffd23a" strokeWidth={mini ? 3 : 2.4} />
          <circle cy={-37} r={4.4} fill="#ffd23a" />
        </g>
      );
    case 6: // hair in a bun
      return (
        <g {...s}>
          <circle cy={-36} r={9} fill={c} />
          <path d="M-20 -2Q-24 -32 0 -33Q24 -32 20 -2Q17 -18 0 -23Q-17 -18 -20 -2Z" fill={c} />
        </g>
      );
    case 7: // sari over the head
      return (
        <g {...s}>
          <path d="M-31 30Q-30 -38 0 -39Q30 -38 31 30Q20 26 20 4Q21 -24 0 -27Q-21 -24 -20 4Q-20 26 -31 30Z" fill={acc} />
          <path d="M-20 4Q-21 -24 0 -27Q21 -24 20 4" fill="none" stroke="#ffd23a" strokeWidth={2.6} />
        </g>
      );
    case 8: // tiara and long hair
      return (
        <g {...s}>
          <path d="M-19 -6Q-30 16 -24 30H-14Q-18 12 -15 -4ZM19 -6Q30 16 24 30H14Q18 12 15 -4Z" fill={c} />
          <path d="M-20 -2Q-24 -32 0 -33Q24 -32 20 -2Q16 -18 -2 -22Q-16 -16 -20 -2Z" fill={c} />
          <path d="M-14 -27L-10 -36L-5 -31L0 -41L5 -31L10 -36L14 -27Q0 -33 -14 -27Z" fill="url(#gGold)" />
        </g>
      );
    default: // bald and proud
      return <path d="M-19 0Q-23 -10 -18 -16Q-17 -6 -17 0ZM19 0Q23 -10 18 -16Q17 -6 17 0Z" fill={c} {...s} />;
  }
};
const Neck: React.FC<{k: number; mini?: boolean; coat: string}> = ({k, mini, coat}) => {
  const s = {stroke: LINE, strokeWidth: mini ? 1.6 : 1.2, strokeLinejoin: 'round' as const};
  if (k === 1)
    return (
      <g fill="#fffaf0" {...s}>
        {(mini ? [-14, 0, 14] : [-22, -13, -4.4, 4.4, 13, 22]).map((x) => (
          <ellipse key={x} cx={x} cy={23 - Math.abs(x) * 0.12} rx={mini ? 9 : 6.4} ry={6.6} />
        ))}
      </g>
    );
  if (k === 2)
    return (
      <g {...s}>
        <path d="M-10 16L0 34L10 16Z" fill="#fffaf0" />
        <path d="M0 24L-10 18V31ZM0 24L10 18V31Z" fill="#ee5a3c" />
      </g>
    );
  if (k === 3)
    return (
      <g {...s}>
        <path d="M-12 15Q0 24 12 15L12 23Q0 32 -12 23Z" fill={dark(coat, 0.8)} />
        {[32, 41].map((y) => (
          <circle key={y} cy={y} r={2.4} fill="#ffd23a" />
        ))}
      </g>
    );
  return <path d="M-9 14L0 48L9 14Z" fill="#fffaf0" {...s} />;
};

/** The small ones: `<use>` a drawing made once, so that a thousand of them can move at once. 24 x 29, centred. */
const MiniDefs: React.FC = () => (
  <>
    {looks.map((l, k) => (
      <g key={k} id={'mini' + k}>
        <g transform="scale(.275 .242)">
          <rect x={-46} y={-56} width={92} height={112} rx={3} fill={`url(#${l.frame})`} stroke={LINE} strokeWidth={4} />
          <rect x={-36} y={-46} width={72} height={92} fill={l.bg} stroke={LINE} strokeWidth={2.4} />
          <path d="M-36 46Q-35 22 -14 17H14Q35 22 36 46Z" fill={l.coat} stroke={LINE} strokeWidth={2} />
          <rect x={-7} y={8} width={14} height={14} fill={dark(l.skin, 0.82)} />
          <Neck k={l.neck} mini coat={l.coat} />
          <ellipse cy={-6} rx={18} ry={21.5} fill={l.skin} stroke={LINE} strokeWidth={2} />
          <Hat k={l.hat} c={l.hair} coat={l.coat} mini />
          <circle cx={-7} cy={-7} r={2.7} fill="#2a1a18" />
          <circle cx={7} cy={-7} r={2.7} fill="#2a1a18" />
          {l.st ? (
            <g transform="translate(0 4)">
              <Stache k={l.st} c={l.hair} />
            </g>
          ) : (
            <path d="M-5 5Q0 9 5 5" stroke="#8c2f2a" strokeWidth={2.2} fill="none" strokeLinecap="round" />
          )}
        </g>
      </g>
    ))}
  </>
);
export type Spot = {x: number; y: number; s?: number; o?: number; lamp?: number; mk?: number; r?: number};
/** any number of small paintings, each at its own spot. mk = how clearly its truth shows (coral: fake, blue: real) */
export const Minis: React.FC<{list: Painting[]; at: (p: Painting, k: number) => Spot | null; look?: (i: number) => number}> = ({list, at, look = vary}) => (
  <g>
    {list.map((p, k) => {
      const q = at(p, k);
      if (!q || (q.o ?? 1) <= 0.01) return null;
      const s = q.s ?? 1;
      return (
        <g key={p.i} transform={`translate(${q.x.toFixed(2)} ${q.y.toFixed(2)}) scale(${s.toFixed(3)})${q.r ? ` rotate(${q.r.toFixed(2)})` : ''}`} opacity={q.o ?? 1}>
          {!!q.mk && <rect x={-14.6} y={-17} width={29.2} height={34} rx={3.4} fill={p.fake ? FAKE : REAL} opacity={q.mk} />}
          <use href={`#mini${look(p.i)}`} />
          {!!q.lamp && <circle cx={0} cy={-15} r={4.6 * q.lamp} fill="url(#gBulb)" stroke="#8a5200" strokeWidth={0.9} />}
        </g>
      );
    })}
  </g>
);

/* ---- one portrait, large enough to act. x, y = the middle of its lower edge (or its feet) ---- */
type PortraitProps = {
  t: number; x: number; y: number; h?: number; look: Look; mood?: Mood; lx?: number; ly?: number; lamp?: number; mk?: 'fake' | 'real'; mko?: number;
  legs?: boolean; go?: number; pace?: number; seed?: number; a?: number; o?: number; up?: number; sw?: number; flip?: boolean; cat?: boolean; hand?: 'quill' | 'watch' | 'salute'; kids?: any; hop?: number;
};
export const Portrait: React.FC<PortraitProps> = ({
  t, x, y, h = 150, look: l, mood = 'calm', lx = 0, ly = 0, lamp = 0, mk, mko = 1, legs, go = 0, pace = 2, seed = 0, a = 0, o = 1, up, sw = 1, flip, cat, hand, kids, hop = 0,
}) => {
  if (o <= 0 || h < 1) return null;
  const s = h / 122,
    id = `pt${Math.round(seed * 977)}_${Math.round(h)}`,
    ph = (t * pace + rnd(seed * 3.3)) * Math.PI * 2,
    bob = legs ? Math.abs(Math.sin(ph)) * 5 * go + 30 : 0,
    tilt = a + (legs ? Math.sin(ph) * 3.5 * go : 0),
    e = mood === 'shock' ? 1.3 : 1,
    shut = mood === 'joy' ? 1 : blink(t, rnd(seed * 7) * 3),
    stUp = up ?? (mood === 'cross' ? -0.5 : mood === 'shock' ? 1.3 : mood === 'sad' ? -1.2 : mood === 'joy' ? 0.7 : 0.15);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={cl(o)}>
      {legs && (
        <g>
          <ellipse cy={0} rx={38 - hop * 0.1} ry={6} fill="#6b4a3a" opacity=".28" />
          {[-1, 1].map((d) => {
            const q = ph + (d > 0 ? Math.PI : 0),
              fx = d * 16 + Math.sin(q) * 16 * go,
              fy = -Math.max(0, Math.cos(q)) * 11 * go - hop;
            return (
              <g key={d} stroke={LINE} strokeLinecap="round" strokeLinejoin="round">
                <path d={`M${d * 16} ${-bob - hop + 2}Q${(d * 16 + fx) / 2 + 5 * go} ${-16 + fy / 2 - hop / 2} ${fx} ${fy - 6}`} strokeWidth={7} fill="none" />
                <path d={`M${fx - 7} ${fy}Q${fx - 8} ${fy - 11} ${fx + 2} ${fy - 11}Q${fx + 15} ${fy - 9} ${fx + 15} ${fy}Z`} fill={l.coat} strokeWidth={2.4} />
              </g>
            );
          })}
        </g>
      )}
      <g transform={`translate(0 ${-bob - hop - 61}) rotate(${tilt})`} strokeLinejoin="round">
        {mk && <rect x={-60} y={-71} width={120} height={142} rx={12} fill={mk === 'fake' ? FAKE : REAL} stroke="#fff" strokeWidth={3} opacity={mko} />}
        {lamp > 0 && <Glow x={0} y={-70} r={60 * lamp} c="#ffc93a" o={0.75 * lamp} />}
        <rect x={-50} y={-61} width={100} height={122} rx={5} fill={`url(#${l.frame})`} stroke={LINE} strokeWidth={2.6} />
        <rect x={-45} y={-56} width={90} height={112} rx={3} fill="none" stroke="#fff" strokeWidth={1.6} opacity=".65" />
        {[-1, 1].map((d) => [-1, 1].map((q) => <circle key={`${d}${q}`} cx={d * 45} cy={q * 56} r={5.4} fill={`url(#${l.frame})`} stroke={LINE} strokeWidth={1.6} />))}
        <clipPath id={id}>
          <rect x={-38} y={-49} width={76} height={98} />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <rect x={-40} y={-50} width={80} height={100} fill={l.bg} />
          <rect x={-40} y={-50} width={80} height={100} fill="url(#gLight)" />
          <g transform="translate(0 4)">
            <path d="M-44 60Q-42 24 -14 17H14Q42 24 44 60Z" fill={l.coat} stroke={LINE} strokeWidth={1.8} />
            <path d="M-34 60Q-33 34 -26 28M34 60Q33 34 26 28" stroke={dark(l.coat, 0.7)} strokeWidth={1.8} fill="none" />
            {cat ? (
              <g>
                <CatHead t={t} mood={mood} lx={lx} />
                <g transform="translate(0 7)">
                  <Stache k={3} c="#6a3414" up={stUp} w={1.15} />
                </g>
              </g>
            ) : (
              <g>
                <path d="M-8 6V19Q0 26 8 19V6Z" fill={dark(l.skin, 0.8)} stroke={LINE} strokeWidth={1.4} />
                <Neck k={l.neck} coat={l.coat} />
                {[-1, 1].map((d) => (
                  <ellipse key={d} cx={d * 18} cy={-4} rx={4} ry={6} fill={l.skin} stroke={LINE} strokeWidth={1.4} />
                ))}
                <path d="M-18 -10Q-18 -28 0 -28Q18 -28 18 -10Q18 16 0 16Q-18 16 -18 -10Z" fill={l.skin} stroke={LINE} strokeWidth={1.7} />
                <path d="M9 -24Q17 -18 16.6 -6Q16 10 5 14.6Q14 2 9 -24Z" fill={dark(l.skin, 0.86)} opacity=".6" />
                {[-1, 1].map((d) => (
                  <g key={d}>
                    <ellipse cx={d * 11} cy={3} rx={4} ry={2.6} fill="#ee5a4a" opacity=".32" />
                    {shut > 0.7 ? (
                      <path d={`M${d * 7.4 - 4} ${mood === 'joy' ? -5.6 : -7}q4 ${mood === 'joy' ? -5 : 3.4} 8 0`} stroke="#2a1a18" strokeWidth={1.9} fill="none" strokeLinecap="round" />
                    ) : (
                      <g>
                        <ellipse cx={d * 7.4} cy={-7} rx={4.6 * e} ry={(mood === 'sly' ? 3.4 : 5.2) * e} fill="#fff" stroke={LINE} strokeWidth={0.9} />
                        <circle cx={d * 7.4 + lx * 2} cy={-6.8 + ly * 2} r={2.5} fill="#2a1a18" />
                        <circle cx={d * 7.4 + lx * 2 + 0.9} cy={-7.8 + ly * 2} r={0.8} fill="#fff" />
                      </g>
                    )}
                    <path
                      d={`M${d * 3} ${mood === 'cross' ? -12.5 : -15}L${d * 12.6} ${mood === 'cross' ? -17.5 : mood === 'sad' ? -12.5 : mood === 'shock' ? -18 : -15.6}`}
                      stroke={l.hair === '#e4e4e6' ? '#b9b9bf' : l.hair}
                      strokeWidth={2.6}
                      strokeLinecap="round"
                    />
                  </g>
                ))}
                <path d="M0 -5Q4 1 0.5 2.4" stroke={dark(l.skin, 0.62)} strokeWidth={1.5} fill="none" strokeLinecap="round" />
                {mood === 'shock' ? (
                  <ellipse cy={10.5} rx={3} ry={3.8} fill="#6b2230" />
                ) : mood === 'joy' ? (
                  <path d="M-6 7Q0 17 6 7Z" fill="#7c2130" stroke={LINE} strokeWidth={0.9} />
                ) : mood === 'sly' ? (
                  <ellipse cx={3} cy={10} rx={2} ry={2.3} fill="#6b2230" />
                ) : (
                  <path d={mood === 'cross' || mood === 'sad' ? 'M-5 11.5Q0 7 5 11.5' : 'M-5 8.6Q0 12.6 5 8.6'} stroke="#8c2f2a" strokeWidth={1.9} fill="none" strokeLinecap="round" />
                )}
                <Hat k={l.hat} c={l.hair} coat={l.coat} />
                {l.specs && (
                  <g fill="#fff" fillOpacity=".22" stroke="#8a5a1a" strokeWidth={1.4}>
                    <circle cx={-7.4} cy={-7} r={6.6} />
                    <circle cx={7.4} cy={-7} r={6.6} />
                  </g>
                )}
                <g transform={`translate(0 ${5.4 + sn(t, 1.7, seed) * 0.25})`}>
                  <Stache k={l.st} c={l.hair} up={stUp} w={sw} />
                </g>
              </g>
            )}
          </g>
          {kids}
          <path d="M-40 -50H6L-24 50H-40Z" fill="#fff" opacity=".1" />
        </g>
        <rect x={-38} y={-49} width={76} height={98} fill="none" stroke={LINE} strokeWidth={1.8} />
        {hand && <PArm t={t} coat={l.coat} skin={l.skin} hand={hand} />}
        {lamp > 0 && <Bulb x={0} y={-61} r={12 * lamp} on />}
      </g>
    </g>
  );
};
const PArm: React.FC<{t: number; coat: string; skin: string; hand: 'quill' | 'watch' | 'salute'}> = ({t, coat, skin: sk, hand}) => {
  const w = sn(t, 0.36) * 5;
  if (hand === 'quill')
    return (
      <g stroke={LINE} strokeLinecap="round">
        <path d={`M44 34Q74 44 ${72 + w} 64`} strokeWidth={17} fill="none" />
        <path d={`M44 34Q74 44 ${72 + w} 64`} strokeWidth={12.6} stroke={coat} fill="none" />
        <circle cx={72 + w} cy={68} r={8} fill={sk} strokeWidth={2} />
        <path d={`M${66 + w} 86L${74 + w} 66Q${84 + w} 26 ${106 + w} 14Q${108 + w} 44 ${78 + w} 68`} fill="#fff" strokeWidth={2} strokeLinejoin="round" />
        <path d={`M${66 + w} 86L${101 + w} 20`} strokeWidth={1.6} fill="none" />
      </g>
    );
  return (
    <g stroke={LINE} strokeLinecap="round">
      <path d="M44 34Q72 30 60 2" strokeWidth={17} fill="none" />
      <path d="M44 34Q72 30 60 2" strokeWidth={12.6} stroke={coat} fill="none" />
      <circle cx={57} cy={-6} r={8} fill={sk} strokeWidth={2} />
      {hand === 'watch' && (
        <g transform="translate(62 6) rotate(-20)">
          <rect x={-10} y={-4.6} width={20} height={9.2} rx={3} fill="#1d2f44" strokeWidth={1.4} />
          <rect x={-6} y={-3} width={12} height={6} rx={1.2} fill="#8ff0ff" stroke="none" />
        </g>
      )}
    </g>
  );
};
const CatHead: React.FC<{t: number; mood: Mood; lx: number}> = ({t, mood, lx}) => (
  <g stroke={LINE} strokeWidth={1.6} strokeLinejoin="round">
    <Neck k={1} coat="#2f5a86" />
    <path d="M-23 -6L-25 -38L-9 -26H9L25 -38L23 -6Q22 17 0 17Q-22 17 -23 -6Z" fill="#f2a24a" />
    <path d="M-20 -30L-18 -21L-13 -24ZM20 -30L18 -21L13 -24Z" fill="#f7c0b0" strokeWidth={1} />
    <path d="M-5 -26L-3 -17M0 -26V-16M5 -26L3 -17M-22 -2L-15 0M22 -2L15 0" stroke="#c46d1e" strokeWidth={2.6} strokeLinecap="round" />
    {[-9, 9].map((d) =>
      blink(t, 1.3) > 0.6 || mood === 'joy' ? (
        <path key={d} d={`M${d - 5} -6q5 4 10 0`} fill="none" strokeWidth={2} strokeLinecap="round" />
      ) : (
        <g key={d}>
          <ellipse cx={d} cy={-7} rx={5.4} ry={5.8} fill="#e6f59a" strokeWidth={1.2} />
          <ellipse cx={d + lx * 2} cy={-7} rx={1.8} ry={5} fill="#1a1420" stroke="none" />
        </g>
      ),
    )}
    <path d="M-3.4 0H3.4L0 4Z" fill="#e06a6a" strokeWidth={1} />
    <path d="M0 4V8M0 8Q-4 12 -8 9M0 8Q4 12 8 9" fill="none" strokeWidth={1.4} strokeLinecap="round" />
    <path d="M-14 3L-34 -1M-14 6L-34 8M14 3L34 -1M14 6L34 8" fill="none" stroke="#fffaf0" strokeWidth={1.3} strokeLinecap="round" />
  </g>
);
export const Bulb: React.FC<{x: number; y: number; r: number; on?: boolean}> = ({x, y, r, on}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-r * 0.7} y={-r * 0.3} width={r * 1.4} height={r * 0.5} rx={r * 0.15} fill="url(#gGold)" stroke={LINE} strokeWidth={r * 0.12} />
    <path d={`M${-r * 0.8} ${-r * 0.3}V${-r * 0.8}A${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.8} ${-r * 0.8}V${-r * 0.3}Z`} fill={on ? 'url(#gBulb)' : 'url(#gBulbOff)'} stroke={LINE} strokeWidth={r * 0.13} />
    <ellipse cx={-r * 0.3} cy={-r * 0.95} rx={r * 0.16} ry={r * 0.28} fill="#fff" opacity=".85" />
  </g>
);

/* ---- Great-Grandfather: always the same frame, the same sitter ---- */
export type Face = {look?: [number, number]; brow?: number; stache?: number; wide?: number; mouth?: 'calm' | 'o' | 'smile' | 'grim'; shut?: number; tear?: number};
const GGHead: React.FC<{t: number; f: Face}> = ({t, f}) => {
  const [lx, ly] = f.look || [0, 0],
    br = f.brow ?? 0, // -1 cross, 1 raised, 2 sad
    st = (f.stache ?? 0.35) + sn(t, 2.1) * 0.03,
    wide = f.wide ?? 1,
    X = 112 * wide,
    Y = 12 - st * 62,
    c = '#4a4347';
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <g key={d}>
          <ellipse cx={d * 72} cy={-22} rx={24} ry={14} fill="#ee5a4a" opacity=".22" />
          <Eye x={d * 48} y={-78} r={27} ry={mix(30, 35, cl(br))} lx={lx} ly={ly} p={0.56} skin="#cd8a58" closed={Math.max(f.shut || 0, blink(t, 0.9))} line="#3a2420" lid={br < 0 ? 0.3 * -br : 0.06} la={br < 0 ? d * 12 : 0} />
          <path
            d={`M${d * 20} ${-122 - (br > 0 ? 16 * Math.min(br, 1) : 0) + (br < 0 ? 12 : 0)}Q${d * 50} ${-140 - (br > 0 ? 18 : 0)} ${d * 82} ${-120 - (br < 0 ? 12 : 0) + (br > 1 ? 12 : 0)}`}
            stroke={c}
            strokeWidth={15}
            fill="none"
          />
        </g>
      ))}
      <path d="M-4 -70Q-16 -32 -20 -26Q-14 -14 0 -14Q14 -14 20 -26" stroke="#99562f" strokeWidth={6} fill="none" opacity=".8" />
      {f.mouth === 'o' ? (
        <ellipse cy={42} rx={14} ry={18} fill="#6b2230" stroke="#3a1a18" strokeWidth={4} />
      ) : f.mouth === 'smile' ? (
        <path d="M-34 30Q0 70 34 30Q0 42 -34 30Z" fill="#7c2130" stroke="#3a1a18" strokeWidth={4} />
      ) : (
        <path d={f.mouth === 'grim' ? 'M-24 46Q0 34 24 46' : 'M-24 36Q0 52 24 36'} stroke="#8c3a2c" strokeWidth={7} fill="none" />
      )}
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(0 6) scale(${d} 1)`}>
          <path
            d={`M0 -18C${X * 0.22} ${-34} ${X * 0.55} ${-22} ${X * 0.72} ${Y * 0.35 - 6}Q${X * 0.92} ${Y * 0.6} ${X} ${Y}Q${X * 1.04} ${Y * 0.4 + 16} ${X * 0.78} ${Y * 0.2 + 18}C${X * 0.5} ${30 + Y * 0.1} ${X * 0.2} 24 0 8Z`}
            fill={c}
            stroke="#251d20"
            strokeWidth={4.5}
          />
          <path d={`M10 -10C${X * 0.3} -20 ${X * 0.5} -10 ${X * 0.8} ${Y * 0.45 + 2}`} stroke="#8d868b" strokeWidth={4} fill="none" />
          <path d={`M14 2C${X * 0.3} 0 ${X * 0.5} 8 ${X * 0.72} ${Y * 0.3 + 10}`} stroke="#6d666b" strokeWidth={3} fill="none" />
        </g>
      ))}
      {!!f.tear && <path d={`M${-62} ${-44 + f.tear * 46}c10 14 8 24 0 24s-10 -10 0 -24`} fill="#bfe9ff" stroke="#5aa6cf" strokeWidth={3} />}
    </g>
  );
};
/** x, y = the middle of the lower edge; h = height of the whole frame */
export const GG: React.FC<{t: number; x: number; y: number; h: number; f?: Face; lamp?: number; a?: number; mk?: number; sx?: number; o?: number; legs?: boolean; go?: number; hop?: number}> = ({t, x, y, h, f = {}, lamp = 0, a = 0, mk = 0, sx = 1, o = 1, legs, go = 0, hop = 0}) => {
  const s = h / 960,
    ph = t * 2 * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s})`} opacity={cl(o)}>
      {legs && (
        <g stroke={LINE} strokeLinecap="round" strokeLinejoin="round">
          <ellipse rx={330} ry={42} fill="#6b4a3a" opacity=".28" stroke="none" />
          {[-1, 1].map((d) => {
            const q = ph + (d > 0 ? Math.PI : 0),
              fx = d * 130 + Math.sin(q) * 120 * go,
              fy = -Math.max(0, Math.cos(q)) * 80 * go - hop;
            return (
              <g key={d}>
                <path d={`M${d * 130} ${-240 - hop}Q${(d * 130 + fx) / 2 + 30} ${-120 + fy / 2} ${fx} ${fy - 40}`} strokeWidth={56} fill="none" />
                <path d={`M${d * 130} ${-240 - hop}Q${(d * 130 + fx) / 2 + 30} ${-120 + fy / 2} ${fx} ${fy - 40}`} strokeWidth={38} stroke="#f4e6c8" fill="none" />
                <path d={`M${fx - 50} ${fy}Q${fx - 60} ${fy - 80} ${fx + 10} ${fy - 80}Q${fx + 110} ${fy - 70} ${fx + 130} ${fy - 30}Q${fx + 120} ${fy} ${fx} ${fy}Z`} fill="#ee6a55" strokeWidth={14} />
              </g>
            );
          })}
        </g>
      )}
      <g transform={`translate(0 ${-(legs ? 200 + Math.abs(Math.sin(ph)) * 30 * go : 0) - hop}) rotate(${a + (legs ? Math.sin(ph) * 3 * go : 0)}) translate(0 -480)`}>
        {mk > 0 && <rect x={-430} y={-520} width={860} height={1040} rx={60} fill={REAL} stroke="#fff" strokeWidth={16} opacity={mk} />}
        {lamp > 0 && <Glow x={0} y={-540} r={420 * lamp} c="#ffc93a" o={0.8 * lamp} />}
        <rect x={-380} y={-480} width={760} height={960} rx={26} fill="url(#gGold)" stroke={LINE} strokeWidth={12} />
        <rect x={-356} y={-456} width={712} height={912} rx={16} fill="none" stroke="#fff3c0" strokeWidth={9} />
        <rect x={-334} y={-434} width={668} height={868} rx={8} fill="none" stroke="#a86a16" strokeWidth={7} />
        {[...Array(9)].map((_, i) => (
          <g key={i} fill="#ffe9a0" stroke="#a86a16" strokeWidth={4}>
            <ellipse cx={-272 + i * 68} cy={-446} rx={20} ry={10} />
            <ellipse cx={-272 + i * 68} cy={446} rx={20} ry={10} />
          </g>
        ))}
        {[...Array(11)].map((_, i) => (
          <g key={i} fill="#ffe9a0" stroke="#a86a16" strokeWidth={4}>
            <ellipse cy={-350 + i * 70} cx={-346} rx={10} ry={20} />
            <ellipse cy={-350 + i * 70} cx={346} rx={10} ry={20} />
          </g>
        ))}
        {[-1, 1].map((d) =>
          [-1, 1].map((q) => (
            <g key={`${d}${q}`} transform={`translate(${d * 346} ${q * 446})`}>
              <circle r={48} fill="url(#gGold)" stroke={LINE} strokeWidth={10} />
              <circle r={26} fill="#ee6a55" stroke="#a86a16" strokeWidth={7} />
              <circle cx={-8} cy={-9} r={7} fill="#fff" opacity=".8" />
            </g>
          )),
        )}
        <clipPath id={`gg${Math.round(h)}`}>
          <rect x={-318} y={-418} width={636} height={836} />
        </clipPath>
        <g clipPath={`url(#gg${Math.round(h)})`}>
          <rect x={-320} y={-420} width={640} height={840} fill="url(#gCanvas)" />
          <path d="M-320 -420H-120Q-190 -200 -320 60ZM320 -420H190Q240 -220 320 -60Z" fill="#fff" opacity=".22" />
          <Pic id="greatgrand" x={-346} y={-372} w={698} />
          <g transform="translate(0 -12)">
            <GGHead t={t} f={f} />
          </g>
          <path d="M-320 -420H40L-200 420H-320Z" fill="#fff" opacity=".08" />
        </g>
        <rect x={-318} y={-418} width={636} height={836} fill="none" stroke={LINE} strokeWidth={9} />
        {lamp > 0 && <Bulb x={0} y={-486} r={78 * lamp} on />}
      </g>
    </g>
  );
};

/* ---- the machine: never evil, only too sure of itself ---- */
type MMood = 'proud' | 'calm' | 'shock' | 'sad' | 'joy' | 'squint';
type Arm = 'hips' | 'up' | 'point' | 'down' | 'salute' | 'shrug';
/** x, y = where the wheel touches the floor; about 600 units tall at s = 1. needle: -1 real, 0 rest, 1 fake */
export const Machine: React.FC<{
  t: number; x: number; y: number; s?: number; flip?: boolean; lamp?: number; needle?: number; mood?: MMood; lx?: number; ly?: number; lit?: number; litReal?: number; medal?: number; roll?: number; lean?: number; arms?: [Arm, Arm]; beam?: number; word?: string;
}> = ({t, x, y, s = 1, flip, lamp = 0, needle = 0, mood = 'calm', lx: look = 0, ly = 0, lit = 0, medal = 0, roll = 0, lean: tip = 0, arms: pair = ['hips', 'hips'], beam = 0, word}) => {
  const OUT = '#4a3140',
    lx = flip ? -look : look, // it faces the other way, but its dial never does
    lean = flip ? -tip : tip,
    arms = flip ? [pair[1], pair[0]] : pair,
    j = lamp > 0.5 ? Math.sin(t * 60) * 3 : 0,
    breathe = sn(t, 2.4) * 3,
    lid = mood === 'proud' ? 0.3 : mood === 'sad' ? 0.36 : mood === 'squint' ? 0.44 : 0.02,
    shut = mood === 'joy' ? 1 : blink(t, 2.2);
  const hand = (d: 1 | -1, k: Arm): [number, number, number] =>
    k === 'hips' ? [d * 128, -168, 0] : k === 'up' ? [d * 190, -470 + sn(t, 0.5) * 10, -d * 20] : k === 'point' ? [d * 236, -300, d * 80] : k === 'salute' ? [d * 118, -498, -d * 50] : k === 'shrug' ? [d * 208, -300 + sn(t, 0.9) * 6, d * 60] : [d * 150, -140, d * 170];
  const arm = (d: 1 | -1, k: Arm) => {
    const [hx, hy, r] = hand(d, k),
      sx = d * 104,
      sy = -300,
      ex = k === 'hips' ? d * 212 : k === 'down' ? d * 172 : k === 'salute' ? d * 220 : (sx + hx) / 2 + d * 26,
      ey = k === 'hips' ? -236 : k === 'salute' ? -360 : (sy + hy) / 2 + (k === 'up' ? 40 : 46);
    return (
      <g key={d} strokeLinecap="round" strokeLinejoin="round">
        <path d={`M${sx} ${sy}Q${ex} ${ey} ${hx} ${hy}`} stroke={OUT} strokeWidth={30} fill="none" />
        <path d={`M${sx} ${sy}Q${ex} ${ey} ${hx} ${hy}`} stroke="#d9c4e6" strokeWidth={20} fill="none" />
        <path d={`M${sx} ${sy}Q${ex} ${ey} ${hx} ${hy}`} stroke="#a48bcb" strokeWidth={20} strokeDasharray="4 12" fill="none" strokeLinecap="butt" />
        <g transform={`translate(${hx} ${hy}) rotate(${r})`} fill="#fff" stroke={OUT} strokeWidth={6}>
          {k === 'point' ? (
            <>
              <rect x={-9} y={-66} width={18} height={56} rx={9} />
              <ellipse rx={25} ry={24} />
              <path d="M-14 4H14M-12 13H12" strokeWidth={4} fill="none" />
            </>
          ) : (
            <>
              {[-16, 0, 16].map((q) => (
                <rect key={q} x={q - 8} y={-44 + Math.abs(q) * 0.4} width={16} height={36} rx={8} />
              ))}
              <rect x={d * 22 - 8} y={-20} width={16} height={32} rx={8} transform={`rotate(${d * 48} ${d * 20} 0)`} />
              <ellipse rx={26} ry={24} />
            </>
          )}
          <rect x={-22} y={18} width={44} height={16} rx={8} fill="url(#gCoral)" />
        </g>
      </g>
    );
  };
  const an = -90 + cl(needle, -1.1, 1.1) * 66 + sn(t, 0.31) * 1.6;
  const pt = (r: number, deg: number): P => [Math.cos((deg * Math.PI) / 180) * r, Math.sin((deg * Math.PI) / 180) * r];
  const arc = (a0: number, a1: number, r: number) => `M${pt(r, a0)}A${r} ${r} 0 0 1 ${pt(r, a1)}`;
  return (
    <g transform={`translate(${x + j * s} ${y}) scale(${s})`}>
      <ellipse cy={2} rx={120} ry={15} fill="#6b4a3a" opacity=".3" />
      <g transform={`rotate(${lean})`} strokeLinejoin="round">
        {/* wheel */}
        <g transform="translate(0 -50)" stroke={OUT}>
          <g transform={`rotate(${(roll / 50) * 57.3})`}>
            <circle r={48} fill="url(#gCoral)" strokeWidth={7} />
            <circle r={32} fill={CREAM} strokeWidth={5} />
            {[0, 45, 90, 135].map((q) => (
              <path key={q} d="M-30 0H30" transform={`rotate(${q})`} strokeWidth={5} />
            ))}
            <circle r={10} fill="url(#gGold)" strokeWidth={5} />
          </g>
          <path d="M-46 -50Q-62 -14 -14 0M46 -50Q62 -14 14 0" strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d="M-46 -50Q-62 -14 -14 0M46 -50Q62 -14 14 0" strokeWidth={6} stroke="#f2bd4a" fill="none" strokeLinecap="round" />
        </g>
        <g transform={`translate(0 ${-breathe * 0.4})`}>
          {arm(-1, arms[0])}
          {/* body */}
          <path d="M-84 -92Q-122 -120 -118 -232Q-116 -330 -70 -346H70Q116 -330 118 -232Q122 -120 84 -92Q0 -76 -84 -92Z" fill="url(#gCream)" stroke={OUT} strokeWidth={8} />
          <path d="M-70 -338Q-104 -318 -106 -232Q-108 -146 -84 -112" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity=".9" />
          <path d="M-117 -262Q0 -240 117 -262V-242Q0 -220 -117 -242Z" fill="url(#gGold)" stroke={OUT} strokeWidth={5} transform="translate(0 -56) scale(.94 1)" />
          {/* gauge */}
          <g transform="translate(0 -176)">
            <path d="M-86 18V4A86 86 0 0 1 86 4V18Q0 30 -86 18Z" fill="url(#gGold)" stroke={OUT} strokeWidth={6} />
            <path d="M-72 8A72 72 0 0 1 72 8Q0 18 -72 8Z" fill="#fff" stroke={OUT} strokeWidth={4} />
            <path d={arc(-172, -122, 56)} stroke={REAL} strokeWidth={15} fill="none" />
            <path d={arc(-118, -62, 56)} stroke="#e7e2d6" strokeWidth={15} fill="none" />
            <path d={arc(-58, -8, 56)} stroke={FAKE} strokeWidth={15} fill="none" />
            {[...Array(11)].map((_, i) => {
              const [a, b] = pt(44, -170 + i * 16),
                [c, d] = pt(38, -170 + i * 16);
              return <path key={i} d={`M${a} ${b}L${c} ${d}`} stroke={OUT} strokeWidth={2.4} />;
            })}
            <g transform={`rotate(${an + 90})`}>
              <path d="M-5 6L0 -58L5 6Z" fill="#2a2338" stroke={OUT} strokeWidth={2} />
            </g>
            <circle r={10} fill="url(#gCoral)" stroke={OUT} strokeWidth={4} />
          </g>
          {/* ten lamps on its belt */}
          <rect x={-100} y={-142} width={200} height={26} rx={13} fill="#fff" stroke={OUT} strokeWidth={5} />
          {[...Array(10)].map((_, i) => (
            <circle key={i} cx={-81 + i * 18} cy={-129} r={7} fill={i < lit ? 'url(#gBulb)' : '#d8cdbb'} stroke={OUT} strokeWidth={2.6} />
          ))}
          {medal > 0 && (
            <g transform={`translate(66 -296) scale(${medal}) rotate(${sn(t, 1.1) * 5})`} stroke={OUT} strokeWidth={4}>
              <path d="M-16 -22L-8 14H8L16 -22Z" fill="#2f86d6" />
              <path d="M-5 -22L-3 14H3L5 -22Z" fill="#fff" stroke="none" />
              <circle cy={30} r={23} fill="url(#gGold)" />
              <path d="M0 16L4 26L14 27L6 34L9 44L0 38L-9 44L-6 34L-14 27L-4 26Z" fill="#fff3b0" strokeWidth={2.4} />
            </g>
          )}
          {arm(1, arms[1])}
          {/* neck and head */}
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cy={-350 - i * 9} rx={34 - i * 2} ry={8} fill="url(#gSteel)" stroke={OUT} strokeWidth={4} />
          ))}
          <g transform={`translate(${lx * 6} ${-372 + breathe * 0.6}) rotate(${lx * 3 + (mood === 'sad' ? 7 : 0)})`}>
            {[-1, 1].map((d) => (
              <g key={d}>
                <rect x={d * 104 - 15} y={-112} width={30} height={60} rx={13} fill="url(#gCoral)" stroke={OUT} strokeWidth={6} />
              </g>
            ))}
            <rect x={-100} y={-172} width={200} height={172} rx={62} fill="url(#gCream)" stroke={OUT} strokeWidth={8} />
            <path d="M-74 -150Q-88 -130 -88 -92" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />
            {beam > 0 && <Glow x={0} y={-92} r={150} c="#bfeaff" o={beam} />}
            <circle cy={-92} r={66} fill="url(#gGold)" stroke={OUT} strokeWidth={7} />
            <circle cy={-92} r={52} fill="url(#gLens)" stroke={OUT} strokeWidth={5} />
            <clipPath id={`lens${Math.round(x)}_${Math.round(s * 100)}`}>
              <circle cy={-92} r={50} />
            </clipPath>
            <g clipPath={`url(#lens${Math.round(x)}_${Math.round(s * 100)})`}>
              <circle cx={lx * 18} cy={-92 + ly * 16} r={mood === 'shock' ? 18 : 29} fill="#2f6d9c" stroke="#1d3f5e" strokeWidth={5} />
              <circle cx={lx * 20} cy={-92 + ly * 18} r={mood === 'shock' ? 9 : 16} fill="#14243a" />
              <circle cx={lx * 20 + 9} cy={-104 + ly * 18} r={7} fill="#fff" />
              <g transform={mood === 'sad' ? 'rotate(10 0 -92)' : mood === 'squint' ? 'rotate(-8 0 -92)' : undefined}>
                <rect x={-80} y={-164} width={160} height={20 + 104 * Math.max(lid, shut)} fill="#f1e2c6" stroke={OUT} strokeWidth={6} />
              </g>
              {mood === 'squint' && <rect x={-80} y={-62} width={160} height={40} fill="#f1e2c6" stroke={OUT} strokeWidth={6} />}
            </g>
            <path d={`M-58 ${mood === 'shock' ? -174 : -160}Q0 ${mood === 'sad' ? -168 : mood === 'proud' ? -196 : -182} 58 ${mood === 'sad' ? -146 : mood === 'shock' ? -174 : -160}`} stroke={OUT} strokeWidth={12} fill="none" strokeLinecap="round" />
            {mood === 'shock' ? (
              <ellipse cy={-15} rx={9} ry={8} fill="#6b2230" stroke={OUT} strokeWidth={4} />
            ) : mood === 'joy' ? (
              <path d="M-26 -22Q0 6 26 -22Z" fill="#7c2130" stroke={OUT} strokeWidth={5} />
            ) : (
              <path d={mood === 'sad' ? 'M-22 -10Q0 -24 22 -10' : 'M-24 -20Q0 0 24 -20'} stroke={OUT} strokeWidth={7} fill="none" strokeLinecap="round" />
            )}
            {/* the lamp on its head */}
            {lamp > 0 && (
              <g>
                <Glow x={0} y={-214} r={330} c="#ffc93a" o={lamp} />
                {[...Array(9)].map((_, i) => (
                  <rect key={i} x={-6} y={-96 - 10 * Math.sin(t * 20 + i)} width={12} height={40 * lamp} rx={6} fill="#ffb81c" stroke="#fff" strokeWidth={3} transform={`translate(0 -206) rotate(${-88 + i * 22})`} />
                ))}
              </g>
            )}
            <Bulb x={0} y={-172} r={42} on={lamp > 0.15} />
          </g>
        </g>
      </g>
      {word && (
        <Txt x={0} y={-640} s={60} c={NAVY}>
          {word}
        </Txt>
      )}
    </g>
  );
};

/* ---- paper, clocks, wheels ---- */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; w: number; h: number; c?: string; r?: number; fill?: string; children?: any}> = ({t, a, b = 1e9, x, y, w, h, c = NAVY, r = 0, fill = CREAM, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.2, b));
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 40}) scale(${Math.max(p, 0)}) rotate(${r + sn(t, 4.1) * 0.35})`}>
      <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={26} fill="#5a4030" opacity=".22" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={fill} stroke={c} strokeWidth={8} />
      {children}
    </g>
  );
};
export type Part = string | [string, string];
/** one line of notation; coral F = fake, blue F′ = real, gold B = beep */
export const Eq: React.FC<{x: number; y: number; s: number; p: Part[]; c?: string; anchor?: string; o?: number; edge?: number}> = ({x, y, s, p, c = NAVY, anchor = 'middle', o = 1, edge = 0}) => (
  <text x={x} y={y + s * 0.35} textAnchor={anchor as any} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} opacity={o} stroke="#fff" strokeWidth={edge} paintOrder="stroke" strokeLinejoin="round" style={{whiteSpace: 'pre'}}>
    {p.map((q, i) =>
      typeof q === 'string' ? (
        <tspan key={i}>{q}</tspan>
      ) : (
        <tspan key={i} fill={q[1]}>
          {q[0]}
        </tspan>
      ),
    )}
  </text>
);
export const F_: Part = ['F', FAKE],
  R_: Part = ['F′', REAL],
  B_: Part = ['B', BEEPD];
export const pF: Part[] = ['P(', F_, ')'],
  pR: Part[] = ['P(', R_, ')'],
  pB: Part[] = ['P(', B_, ')'],
  pBF: Part[] = ['P(', B_, ' | ', F_, ')'],
  pBR: Part[] = ['P(', B_, ' | ', R_, ')'],
  pFB: Part[] = ['P(', F_, ' | ', B_, ')'];
export const Frac: React.FC<{x: number; y: number; s: number; top: Part[]; bot: Part[]; w: number; c?: string; bar?: number; o?: number; ot?: number; ob?: number}> = ({x, y, s, top, bot, w, c = NAVY, bar = 1, o = 1, ot = 1, ob = 1}) => (
  <g opacity={o}>
    <Eq x={x} y={y - s * 0.72} s={s} p={top} c={c} o={ot} />
    <rect x={x - (w / 2) * bar} y={y - s * 0.05} width={w * bar} height={s * 0.1} rx={s * 0.05} fill={c} />
    <Eq x={x} y={y + s * 0.74} s={s} p={bot} c={c} o={ob} />
  </g>
);
/** the exam words: large, coral with a white edge, on a cream ribbon */
export const Key: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 78, c = '#d6402a', children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.42, back) * (1 - pr(t, b - 0.22, b)),
    w = [...children].reduce((n, q) => n + (q === ' ' ? 0.3 : /[MW]/.test(q) ? 0.9 : /[I']/.test(q) ? 0.34 : 0.68), 0) * s,
    W = w + s * 1.3,
    H = s * 1.62;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.7) * 3}) scale(${Math.max(0, p)}) rotate(${sn(t, 5.1) * 0.4})`}>
      <path d={`M${-W / 2 - s * 0.7} ${-H * 0.3}L${-W / 2 - s * 0.4} ${H * 0.12}L${-W / 2 - s * 0.7} ${H * 0.62}H${W / 2 + s * 0.7}L${W / 2 + s * 0.4} ${H * 0.12}L${W / 2 + s * 0.7} ${-H * 0.3}Z`} fill={dark(c, 0.72)} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={16} fill={c} stroke="#fff" strokeWidth={7} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="#fff" textLength={w} lengthAdjust="spacingAndGlyphs">
        {children}
      </text>
    </g>
  );
};
export const Clock: React.FC<{x: number; y: number; r: number; m: number; p?: number; mark?: boolean}> = ({x, y, r, m, p = 1, mark}) => (
  <g transform={`translate(${x} ${y}) scale(${(p * r) / 100})`} stroke={LINE} strokeLinecap="round">
    <circle cx={5} cy={9} r={112} fill="#5a4030" opacity=".22" stroke="none" />
    <circle r={112} fill="url(#gGold)" strokeWidth={6} />
    <circle r={94} fill="#fffdf6" strokeWidth={5} />
    {mark && <path d="M0 0L0 -90A90 90 0 0 0 -45 -78Z" fill="#ffc8b6" stroke="none" />}
    {[...Array(12)].map((_, i) => (
      <path key={i} d={`M0 ${i % 3 ? -84 : -86}V${i % 3 ? -76 : -68}`} strokeWidth={i % 3 ? 5 : 9} transform={`rotate(${i * 30})`} />
    ))}
    <path d="M0 10V-46" strokeWidth={12} stroke={NAVY} transform={`rotate(${m / 2})`} />
    <path d="M0 14V-72" strokeWidth={8} stroke={FAKE} transform={`rotate(${m * 6})`} />
    <circle r={9} fill={NAVY} strokeWidth={3} />
  </g>
);
export const Van: React.FC<{t: number; x: number; y: number; s?: number; go?: number; flip?: boolean; beepy?: number}> = ({t, x, y, s = 1, go = 0, flip, beepy = 0}) => (
  <g transform={`translate(${x} ${y + (go ? Math.sin(t * 40) * 2 : 0)}) scale(${flip ? -s : s} ${s})`} stroke={LINE} strokeWidth={7} strokeLinejoin="round">
    <ellipse cy={4} rx={300} ry={20} fill="#6b4a3a" opacity=".3" stroke="none" />
    <path d="M-280 -40V-250Q-280 -282 -248 -282H100V-40Z" fill="url(#gLilac)" />
    <path d="M100 -40V-232H176Q200 -232 212 -210L252 -136Q284 -128 284 -100V-40Z" fill="url(#gCream)" />
    <path d="M122 -212H168Q184 -212 192 -196L222 -138H122Z" fill="#c9ebfb" />
    <path d="M-280 -118H284V-92H-280Z" fill="url(#gCoral)" strokeWidth={5} />
    <rect x={-240} y={-252} width={300} height={110} rx={12} fill="#fffaf0" strokeWidth={5} />
    <g transform="translate(-90 -196) scale(.62)">
      <rect x={-150} y={-50} width={70} height={92} fill="url(#gGold)" strokeWidth={6} />
      <rect x={-134} y={-34} width={38} height={60} fill="#cfe3f4" strokeWidth={4} />
      <path d="M-40 0H80M50 -34L88 0L50 34" stroke={FAKE} strokeWidth={18} fill="none" strokeLinecap="round" />
    </g>
    <circle cx={262} cy={-76} r={16} fill="url(#gBulb)" />
    {beepy > 0 && (
      <g stroke="none">
        <Glow x={280} y={-76} r={120} c="#ffd76a" o={beepy} />
      </g>
    )}
    <path d="M148 -112Q168 -98 192 -112" fill="none" strokeWidth={6} strokeLinecap="round" />
    {[-180, 180].map((q) => (
      <g key={q} transform={`translate(${q} -36) rotate(${go * t * 500})`}>
        <circle r={46} fill="#3d4757" />
        <circle r={24} fill="url(#gSteel)" strokeWidth={5} />
        <path d="M-20 0H20M0 -20V20" strokeWidth={4} />
      </g>
    ))}
  </g>
);
/** a long sheet that unrolls downwards from its top edge. p = how far */
export const Scroll: React.FC<{t: number; x: number; y: number; w: number; h: number; p: number; lines?: number; seed?: number; title?: string; children?: any}> = ({t, x, y, w, h, p, lines = 0, seed = 0, title, children}) => {
  const H = h * p;
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round">
      <path d={`M${-w / 2} 0H${w / 2}V${H}Q${w * 0.2} ${H + 10 + sn(t, 1.7) * 5} ${-w / 2} ${H}Z`} fill="#fffdf4" strokeWidth={5} />
      <clipPath id={`scr${Math.round(x)}${seed}`}>
        <rect x={-w / 2} y={0} width={w} height={H} />
      </clipPath>
      <g clipPath={`url(#scr${Math.round(x)}${seed})`} stroke="none">
        {title && (
          <Txt x={0} y={74} s={58} c={NAVY}>
            {title}
          </Txt>
        )}
        {[...Array(lines)].map((_, i) => (
          <path key={i} d={`M${-w * 0.4} ${(title ? 120 : 50) + i * 34}${[...Array(9)].map((_, k) => `q${w * 0.02} ${(rnd(i * 9 + k + seed) - 0.5) * 22} ${w * 0.04} 0t${w * 0.04 * (i % 4 === 3 ? 0.5 : 1)} 0`).join('')}`} stroke="#4b6a94" strokeWidth={5} fill="none" strokeLinecap="round" />
        ))}
        {children}
      </g>
      <rect x={-w / 2 - 12} y={-14} width={w + 24} height={26} rx={13} fill="url(#gRose)" strokeWidth={4} />
      <rect x={-w / 2 - 12} y={H - 10} width={w + 24} height={26} rx={13} fill="url(#gRose)" strokeWidth={4} />
    </g>
  );
};
/** a stamp that slams down */
export const Stamp: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 90, c = FAKE, r = -10, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.16, eo),
    w = children.length * s * 0.7 + s * 0.8;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${mix(2.4, 1, p)})`} opacity={cl(p * 1.4)}>
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={16} fill="#fffaf0" stroke={c} strokeWidth={s * 0.12} />
      <rect x={-w / 2 + s * 0.14} y={-s * 0.66} width={w - s * 0.28} height={s * 1.32} rx={10} fill="none" stroke={c} strokeWidth={s * 0.035} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} textLength={w - s * 0.75} lengthAdjust="spacingAndGlyphs">
        {children}
      </text>
    </g>
  );
};
export const Heart: React.FC<{x: number; y: number; s: number; c?: string; o?: number}> = ({x, y, s, c = '#ee5a6a', o = 1}) => (
  <path opacity={o} transform={`translate(${x} ${y}) scale(${s})`} d="M0 .9C-1.4 -.1 -1.1 -1 -.5 -1C-.15 -1 0 -.7 0 -.55C0 -.7 .15 -1 .5 -1C1.1 -1 1.4 -.1 0 .9Z" fill={c} stroke="#fff" strokeWidth={0.14} />
);
export const Bubble: React.FC<{t: number; a: number; b?: number; x: number; y: number; w?: number; h?: number; dir?: number; children?: any}> = ({t, a, b = 1e9, x, y, w = 200, h = 120, dir = -1, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b));
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.max(0, p)})`}>
      <path d={`M${dir * w * 0.1} ${h * 0.4}L${dir * w * 0.42} ${h * 0.85}L${dir * w * 0.34} ${h * 0.3}Z`} fill="#fff" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.42} fill="#fff" stroke={LINE} strokeWidth={6} />
      <path d={`M${dir * w * 0.12} ${h * 0.36}L${dir * w * 0.32} ${h * 0.36}`} stroke="#fff" strokeWidth={14} />
      {children}
    </g>
  );
};

/** the duke's wrist, very close */
export const WatchBig: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-12)`} stroke={LINE} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-900 -190H-330Q-300 0 -330 190H-900Z" fill="#7d4c8c" />
    <path d="M-900 -120H-340M-900 110H-340" stroke="#653a73" strokeWidth={10} />
    <path d="M-420 -196Q-390 0 -420 196" stroke="#ffd23a" strokeWidth={26} fill="none" />
    {[...Array(9)].map((_, i) => (
      <ellipse key={i} cx={-296 + (i % 2) * 26} cy={-196 + i * 49} rx={66} ry={36} fill="#fffaf0" strokeWidth={6} />
    ))}
    <path d="M-250 -128Q-60 -140 120 -132Q230 -150 330 -110Q470 -120 560 -60Q590 -30 540 -16L400 -30Q560 -10 590 30Q590 62 545 60L390 32Q530 70 540 104Q530 134 490 122L350 76Q440 124 430 150Q410 172 372 154L250 108Q200 140 110 128Q-60 138 -250 128Z" fill="#efc49b" />
    <path d="M250 -80Q330 -190 430 -200Q470 -196 452 -160Q400 -130 360 -60" fill="#efc49b" />
    <path d="M-90 -146Q-60 0 -90 146L70 146Q100 0 70 -146Z" fill="#22384f" />
    <rect x={-128} y={-134} width={236} height={268} rx={56} fill="url(#gSteel)" />
    <rect x={-104} y={-110} width={188} height={220} rx={38} fill="#17293d" strokeWidth={6} />
    <path d="M-88 -92Q-40 -108 20 -96L-60 96Q-92 80 -92 50Z" fill="#fff" opacity=".12" stroke="none" />
    <g stroke="none">
      <Txt x={-10} y={10} s={66} c="#8ff0ff">
        17:21
      </Txt>
    </g>
    <path d={`M-78 56h30l12 ${-22 - 8 * sn(t, 0.5)}l16 44l14 -34l10 12h46`} stroke="#7dffb0" strokeWidth={6} fill="none" />
    <rect x={106} y={-34} width={20} height={56} rx={8} fill="url(#gCoral)" strokeWidth={6} />
  </g>
);
export const Rope: React.FC<{x0: number; x1: number; y: number; n?: number; h?: number}> = ({x0, x1, y, n = 4, h = 120}) => (
  <g stroke={LINE} strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const x = mix(x0, x1, i / (n - 1)),
        d = (x1 - x0) / (n - 1);
      return (
        <g key={i}>
          {i < n - 1 && <path d={`M${x} ${y - h + 14}Q${x + d / 2} ${y - h * 0.3} ${x + d} ${y - h + 14}`} strokeWidth={20} fill="none" />}
          {i < n - 1 && <path d={`M${x} ${y - h + 14}Q${x + d / 2} ${y - h * 0.3} ${x + d} ${y - h + 14}`} strokeWidth={12} stroke="#ee6a55" fill="none" />}
          <ellipse cx={x} cy={y} rx={30} ry={9} fill="url(#gGold)" strokeWidth={4} />
          <rect x={x - 6} y={y - h} width={12} height={h} rx={6} fill="url(#gGold)" strokeWidth={4} />
          <circle cx={x} cy={y - h} r={13} fill="url(#gGold)" strokeWidth={4} />
        </g>
      );
    })}
  </g>
);

/** Great-Grandfather long ago, sitting for the painter. x, y = the middle of the seat */
export const Sitter: React.FC<{t: number; x: number; y: number; s?: number; f?: Face}> = ({t, x, y, s = 1, f = {}}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeLinecap="round" strokeLinejoin="round">
    <g transform="translate(0 -400)">
      <g transform={`translate(0 ${sn(t, 3.2) * 3})`}>
        <Pic id="greatgrand" x={-346} y={-372} w={698} />
        <g transform="translate(0 -12)" stroke="none">
          <GGHead t={t} f={f} />
        </g>
      </g>
    </g>
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 60} 400L${d * 66} 470Q${d * 60} 500 ${d * 120} 502Q${d * 250} 506 ${d * 246} 470Q${d * 230} 440 ${d * 176} 420V400Z`} fill="url(#gCoral)" strokeWidth={11} />
        <path d={`M${d * 50} 120Q${d * 40} 300 ${d * 62} 424H${d * 190}Q${d * 262} 250 ${d * 268} 130Q${d * 262} 10 ${d * 150} 0H${d * 40}Z`} fill="#fbf3e0" strokeWidth={11} />
        <path d={`M${d * 78} 340Q${d * 130} 356 ${d * 196} 336M${d * 76} 376Q${d * 130} 392 ${d * 186} 372`} stroke="#c7b48e" strokeWidth={9} fill="none" />
        <path d={`M${d * 340} -10Q${d * 380} 110 ${d * 270} 128L${d * 200} 100Q${d * 236} 40 ${d * 230} -10Z`} fill="#f1e2c0" strokeWidth={11} />
        <path d={`M${d * 262} 60Q${d * 200} 40 ${d * 140} 70Q${d * 104} 96 ${d * 112} 132Q${d * 124} 158 ${d * 150} 146Q${d * 168} 168 ${d * 194} 152Q${d * 220} 166 ${d * 240} 140Q${d * 280} 120 ${d * 262} 60Z`} fill="#d59261" strokeWidth={10} />
        <path d={`M${d * 150} 146L${d * 160} 112M${d * 194} 152L${d * 200} 114`} strokeWidth={7} fill="none" />
      </g>
    ))}
  </g>
);

/** Grandmother's stare: the kit's faces only smile, so her brows and mouth are drawn here */
const {Kid: Bare} = makePeople({...PEOPLE, grandmother: {...PEOPLE.grandmother, mouth: false}} as Record<keyof typeof PEOPLE, Person>, 'tarathink');
export const Stare: React.FC<{t: number; x: number; y: number; gh: number; lx: number; flip?: boolean}> = ({t, x, y, gh, lx, flip}) => {
  const [mx, my] = at('grandmother', x, y, gh, 319, 186, flip),
    k = gh / 1000;
  return (
    <g>
      <Bare t={t} id="grandmother" x={x} y={y} gh={gh} flip={flip} mood="sly" lx={lx} />
      <path d={`M${mx - 17 * k} ${my + 7 * k}Q${mx} ${my - 9 * k} ${mx + 17 * k} ${my + 7 * k}`} stroke="#a5352f" strokeWidth={6 * k} fill="none" strokeLinecap="round" />
    </g>
  );
};
