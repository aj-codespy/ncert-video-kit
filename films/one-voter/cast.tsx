// The cast, props and sets of this film. She and the places are painted (pictures.json); everybody and everything else is drawn here so it can act.
import React from 'react';
import {Eye, GOLD, KFace, Pic, Txt, back, blink, cl, hOf, makePeople, mix, pr, rnd, sn, fontFamily, type Mood, type P, type Person as Painted} from '@kit';

export const OUT = '#2b1714'; // the dark outline of the painted woman, used on everybody
export const NAVY = '#14283c';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="pDot" cx=".36" cy=".28" r=".85">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".45" stopColor="#ffe07a" />
      <stop offset="1" stopColor="#f2a52e" />
    </radialGradient>
    <linearGradient id="pBox" x1="0" x2=".5" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe794" />
      <stop offset=".5" stopColor="#f7c33f" />
      <stop offset="1" stopColor="#d98f1f" />
    </linearGradient>
    <linearGradient id="pBox2" x1="0" x2=".5" y1="0" y2="1">
      <stop offset="0" stopColor="#c9f0ec" />
      <stop offset=".5" stopColor="#6dbdb9" />
      <stop offset="1" stopColor="#2f7f83" />
    </linearGradient>
    <linearGradient id="pCoral" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff9a7e" />
      <stop offset="1" stopColor="#d1503e" />
    </linearGradient>
    <linearGradient id="pCream" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset="1" stopColor="#ecd9b4" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c98f57" />
      <stop offset="1" stopColor="#7e4f2b" />
    </linearGradient>
    <linearGradient id="pTrail" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d9b27a" />
      <stop offset=".25" stopColor="#b98a55" />
      <stop offset="1" stopColor="#6d4a2c" />
    </linearGradient>
    <linearGradient id="pGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0a6" />
      <stop offset=".5" stopColor="#f2be3a" />
      <stop offset="1" stopColor="#a96c14" />
    </linearGradient>
    <linearGradient id="pNavy" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#3d6480" />
      <stop offset="1" stopColor="#17324a" />
    </linearGradient>
    <linearGradient id="pGlass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#e9fbff" stopOpacity=".85" />
      <stop offset=".5" stopColor="#9fd3de" stopOpacity=".45" />
      <stop offset="1" stopColor="#d8f4fa" stopOpacity=".7" />
    </linearGradient>
  </defs>
);

/* ================= the voter: painted, with faces drawn here ================= */
const own = {skin: '#c98858', brow: '#3a3638', size: 1.5, lips: '#8c2f33'};
const FRONT = {
  finger: {face: [329, 190, 47], ...own},
  think: {face: [281, 178, 41], ...own},
  wave: {face: [452, 188, 46], ...own},
} satisfies Record<string, Painted>;
const {Kid} = makePeople(FRONT as Record<keyof typeof FRONT, Painted>, 'wave');
/** side faces: where the eye is, and how far the head is bowed */
const SIDE = {walk: [492, 188, 0], press: [430, 206, 13], look: [552, 220, 14]} as Record<string, [number, number, number]>;
export type Pose = 'walk' | 'press' | 'look' | 'finger' | 'think' | 'wave';
const RULER = 1838;
const dims = (id: string): P => [hOf(id, 1) ? ({walk: 822, finger: 689, press: 814, think: 533, look: 762, wave: 831} as any)[id] : 0, ({walk: 1829, finger: 1839, press: 1833, think: 1839, look: 1757, wave: 1838} as any)[id]];
const SideFace: React.FC<{t: number; id: string; mood: Mood; lx: number; ly: number}> = ({t, id, mood, lx, ly}) => {
  const [x, y, r] = SIDE[id],
    sh = mood === 'shock',
    ha = mood === 'happy' || mood === 'laugh',
    shut = ha || blink(t, 0.5) > 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinecap="round" fill="none">
      <ellipse cx={-30} cy={46} rx={22} ry={13} fill="#f0584a" opacity=".3" />
      <path d={mood === 'worry' ? 'M-30 -34Q-6 -52 20 -52' : `M-30 ${sh ? -46 : -36}Q0 ${sh ? -64 : -52} 22 ${sh ? -48 : -38}`} stroke="#3a3638" strokeWidth={10} />
      {shut ? (
        <path d={ha ? 'M-18 4Q0 -16 18 4' : 'M-18 0Q0 14 18 0'} stroke={OUT} strokeWidth={7} />
      ) : (
        <g>
          <ellipse rx={sh ? 18 : 16} ry={sh ? 28 : 23} fill="#fff3d6" stroke={OUT} strokeWidth={3} />
          <ellipse cx={5 + lx * 5} cy={2 + ly * 8} rx={9} ry={13} fill="#1c1c33" stroke="none" />
          <circle cx={8 + lx * 5} cy={-3 + ly * 8} r={3.6} fill="#fff" stroke="none" />
          <path d="M-18 -12Q0 -30 18 -12" stroke={OUT} strokeWidth={7} />
        </g>
      )}
      {sh ? (
        <ellipse cx={14} cy={78} rx={7} ry={10} fill="#6b2230" />
      ) : (
        <path d={mood === 'worry' ? 'M6 84Q16 72 28 78' : ha || mood === 'happy2' ? 'M-10 70Q8 92 30 76' : 'M2 76Q14 86 29 77'} stroke="#8c2f33" strokeWidth={7} />
      )}
    </g>
  );
};
type HerP = {t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; a?: number; ph?: number; wag?: number; hop?: number; shadow?: boolean};
/** x, y = the point on the ground between her feet; gh = how tall the painted woman stands. ph makes her walk (use steps()); wag moves her raised arm */
export const Her: React.FC<HerP> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, flip, a = 0, ph, wag, hop = 0, shadow = true}) => {
  const k = gh / RULER,
    [W, H] = dims(id);
  const sh = shadow && <ellipse cx={x} cy={y - 6 * k} rx={330 * k} ry={34 * k} fill="#1c0f0a" opacity={0.32} />;
  if (id === 'walk' && ph !== undefined) return <g>{sh}<Stroll t={t} x={x} y={y} k={k} ph={ph} mood={mood} lx={lx} ly={ly} flip={flip} a={a} /></g>;
  if (id === 'finger' || id === 'think' || id === 'wave') {
    if (wag === undefined || id === 'think') return <g>{sh}<Kid t={t} id={id} x={x} y={y - hop} gh={gh} mood={mood} lx={lx} ly={ly} flip={flip} a={a} /></g>;
    // the raised forearm is cut out and turned about the elbow
    const arm = id === 'finger' ? 'M562 180H720V752H545L512 640L560 600L584 530L584 432L562 420Z' : 'M-10 250H190L190 480L215 570L290 640L290 760H130L60 560Z',
      [ex, ey] = id === 'finger' ? [604, 700] : [200, 690];
    return (
      <g>
        {sh}
        <defs>
          <clipPath id={`arm${id}`}><path d={arm} /></clipPath>
          <clipPath id={`bod${id}`}><path clipRule="evenodd" d={`M-40 -40H900V1900H-40Z ${arm}`} /></clipPath>
        </defs>
        <g transform={`translate(${x} ${y - hop}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(${-W / 2} ${-H})`}>
          <g clipPath={`url(#bod${id})`}><Pic id={id} x={0} y={0} w={W} /></g>
          <g transform={`rotate(${wag} ${ex} ${ey})`}><g clipPath={`url(#arm${id})`}><Pic id={id} x={0} y={0} w={W} /></g></g>
          <g transform={`translate(${FRONT[id].face[0]} ${FRONT[id].face[1]}) scale(1.5)`}>
            <KFace t={t} cx={0} cy={0} g={FRONT[id].face[2] / 1.5} mood={mood} lx={lx} ly={ly} skin={own.skin} bc={own.brow} mc={own.lips} />
          </g>
        </g>
      </g>
    );
  }
  return (
    <g>
      {sh}
      <g transform={`translate(${x} ${y - hop}) rotate(${a}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8) * 0.003)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <SideFace t={t} id={id} mood={mood} lx={lx} ly={ly} />
      </g>
    </g>
  );
};
/** where a pixel of her picture is in the world */
export const herPt = (id: Pose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const [W, H] = dims(id),
    k = gh / RULER;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** how far a walk has got, in radians, for a distance covered on the ground: feet do not slide */
export const steps = (dist: number, gh: number, len = 170) => (dist / (gh / RULER)) * (Math.PI / 2 / len);
const footAt = (ph: number, d: number, A: number) => {
  const q = ph + (d > 0 ? Math.PI : 0),
    s = Math.sin(q);
  return {x: Math.cos(q) * A, y: s < 0 ? s * 80 : 0, r: s < 0 ? -s * 14 + Math.max(0, -Math.cos(q)) * 22 : 0};
};
/* her walk: the painting above the hem, with two sandals that really step under the skirt */
const HEM = 'M-40 -40H860V1625L684 1644L600 1694L500 1702L430 1702L330 1690L230 1662L150 1628L62 1586L-40 1560Z';
const Stroll: React.FC<{t: number; x: number; y: number; k: number; ph: number; mood: Mood; lx: number; ly: number; flip?: boolean; a: number}> = ({t, x, y, k, ph, mood, lx, ly, flip, a}) => {
  const bob = Math.cos(ph) ** 2 * 16;
  const foot = (d: number) => {
    const f = footAt(ph, d, 215),
      fx = 395 + f.x,
      fy = f.y;
    return (
      <g key={d}>
        <path d={`M${385 + f.x * 0.55} 1500L${fx - 20} ${1712 + fy}`} stroke={OUT} strokeWidth={92} strokeLinecap="round" />
        <path d={`M${385 + f.x * 0.55} 1500L${fx - 20} ${1712 + fy}`} stroke={d < 0 ? '#a76a45' : '#c98858'} strokeWidth={80} strokeLinecap="round" />
        <g transform={`translate(${fx} ${fy}) rotate(${f.r} -40 1810) translate(-655 0)`}>
          <clipPath id="sandal"><path d="M560 1700H830V1840H560Z" /></clipPath>
          <g clipPath="url(#sandal)"><Pic id="walk" x={0} y={0} w={822} /></g>
        </g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(-411 -1822)`}>
      {foot(-1)}
      {foot(1)}
      <g transform={`translate(0 ${bob}) rotate(${Math.sin(ph) * 0.8} 400 1200)`}>
        <clipPath id="hem"><path d={HEM} /></clipPath>
        <g clipPath="url(#hem)"><Pic id="walk" x={0} y={0} w={822} /></g>
        <SideFace t={t} id="walk" mood={mood} lx={lx} ly={ly} />
      </g>
    </g>
  );
};

/* ================= everybody else: one jointed puppet in many clothes ================= */
export type Hair = 'short' | 'bob' | 'curly' | 'bald' | 'bun' | 'long' | 'braids' | 'turban' | 'hijab' | 'cap' | 'beanie' | 'vip';
export type Top = 'shirt' | 'kurta' | 'saree' | 'jacket' | 'vest';
export type Look = {skin: string; hair: Hair; hc?: string; top: Top; c: string; c2?: string; legs: string; wd?: number; glasses?: boolean; tache?: string; beard?: string; card?: boolean; ring?: boolean; tall?: number; sash?: boolean; chair?: boolean; shoe?: string};
export type HandK = 'fist' | 'open' | 'point';
const reach = (a: P, b: P, l1: number, l2: number, s: number): [P, P] => {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    d0 = Math.hypot(dx, dy) || 1,
    d = cl(d0, Math.abs(l1 - l2) + 2, l1 + l2 - 2),
    g = Math.atan2(dy, dx),
    c = Math.acos(cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  return [
    [a[0] + Math.cos(g + s * c) * l1, a[1] + Math.sin(g + s * c) * l1],
    [a[0] + Math.cos(g) * d, a[1] + Math.sin(g) * d],
  ];
};
export const shade = (c: string, k = 0.75) => '#' + [1, 3, 5].map((i) => Math.round(cl(parseInt(c.slice(i, i + 2), 16) * k, 0, 255)).toString(16).padStart(2, '0')).join('');
const Tube: React.FC<{p: P[]; w: number; c: string}> = ({p, w, c}) => {
  const d = 'M' + p.map((q) => q.join(' ')).join('L');
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={OUT} strokeWidth={w + 14} />
      <path d={d} stroke={c} strokeWidth={w} />
      <path d={d} stroke={shade(c, 0.78)} strokeWidth={w * 0.32} transform={`translate(${-w * 0.27} ${w * 0.08})`} />
    </g>
  );
};
export const Hand: React.FC<{x: number; y: number; a: number; k?: HandK; skin: string; m?: number; ink?: number}> = ({x, y, a, k = 'fist', skin, m = 1, ink = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(1 ${m})`} fill={skin} stroke={OUT} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {k === 'open' ? (
      <g>
        {[-26, -9, 8, 24].map((g, i) => (
          <rect key={g} x={34} y={-9} width={[50, 60, 58, 46][i]} height={19} rx={9} transform={`rotate(${g})`} />
        ))}
        <rect x={6} y={-12} width={50} height={20} rx={10} transform="translate(8 -18) rotate(-62)" />
        <ellipse cx={26} rx={34} ry={31} />
        <path d="M44 -26Q58 0 42 26" stroke="none" />
      </g>
    ) : (
      <g>
        {k === 'point' && <rect x={30} y={-24} width={78} height={21} rx={10} />}
        {ink > 0 && <path d="M78 -14H102" stroke="#4a2a7a" strokeWidth={12} fill="none" />}
        {ink > 0 && <circle cx={84} cy={-14} r={112 * ink} fill="none" stroke="#fff" strokeWidth={26} />}
        {ink > 0 && <circle cx={84} cy={-14} r={112 * ink} fill="none" stroke="#6a45b0" strokeWidth={14} />}
        <rect x={-6} y={-32} width={68} height={62} rx={28} />
        <path d="M58 -10H36M60 6H38M54 20H36" fill="none" strokeWidth={4.5} />
        <rect x={6} y={-36} width={46} height={21} rx={10} transform="rotate(12 6 -36)" />
      </g>
    )}
  </g>
);
const HAIR: Record<Hair, (c: string, c2: string) => [any, any]> = {
  short: (c) => [null, <path key="h" d="M-122 -140Q-142 -300 0 -318Q142 -300 122 -140Q112 -170 108 -212Q40 -200 -30 -236Q-70 -200 -108 -212Q-112 -170 -122 -140Z" fill={c} />],
  bob: (c) => [<path key="b" d="M-146 -40Q-176 -318 0 -326Q176 -318 146 -40Q100 -16 70 -40H-70Q-100 -16 -146 -40Z" fill={c} />, <path key="h" d="M-122 -120Q-140 -304 0 -318Q140 -304 122 -120Q110 -196 60 -236Q-30 -190 -104 -196Q-114 -160 -122 -120Z" fill={c} />],
  curly: (c) => [null, <g key="h" fill={c}>{[[-112, -190, 34], [-96, -244, 42], [-46, -286, 48], [14, -300, 50], [70, -276, 46], [108, -230, 40], [118, -178, 30]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}<path d="M-108 -190Q0 -260 108 -190Q100 -290 0 -300Q-100 -290 -108 -190Z" stroke="none" /></g>],
  bald: (c) => [<g key="b" fill={c}><ellipse cx={-116} cy={-150} rx={26} ry={48} /><ellipse cx={116} cy={-150} rx={26} ry={48} /></g>, <path key="h" d="M-60 -256Q-30 -280 6 -282" stroke="#fff" strokeWidth={12} opacity=".5" fill="none" />],
  bun: (c) => [<circle key="b" cx={-104} cy={-262} r={58} fill={c} />, <path key="h" d="M-122 -130Q-142 -304 0 -318Q142 -304 122 -130Q104 -226 4 -252Q-104 -226 -122 -130Z" fill={c} />],
  long: (c) => [<path key="b" d="M-140 130Q-180 -318 0 -326Q180 -318 140 130Q90 150 60 100H-60Q-90 150 -140 130Z" fill={c} />, <path key="h" d="M-122 -120Q-140 -304 0 -318Q140 -304 122 -120Q104 -226 -20 -252Q-104 -210 -122 -120Z" fill={c} />],
  braids: (c) => [<g key="b" fill={c}>{[-1, 1].map((d) => <g key={d}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={d * (124 + i * 6)} cy={-60 + i * 50} rx={27} ry={33} />)}<path d={`M${d * 144} 118l-26 -22v44zM${d * 144} 118l26 -22v44z`} fill="#ff7a68" /></g>)}</g>, <path key="h" d="M-122 -120Q-140 -304 0 -318Q140 -304 122 -120Q110 -226 0 -256Q-110 -226 -122 -120Z" fill={c} />],
  turban: (_, c2) => [null, <g key="h" fill={c2}><path d="M-134 -178Q-170 -330 0 -356Q170 -330 134 -178Q60 -232 0 -262Q-60 -232 -134 -178Z" /><path d="M-128 -210Q-20 -330 128 -300M-92 -238Q20 -340 110 -326M128 -210Q60 -290 -20 -300" fill="none" strokeWidth={5} opacity=".6" /></g>],
  hijab: (_, c2) => [<path key="b" d="M-158 40Q-170 -330 0 -338Q170 -330 158 40Q0 120 -158 40Z" fill={c2} />, <path key="h" fillRule="evenodd" d="M-140 -110Q-150 -322 0 -330Q150 -322 140 -110Q130 40 0 60Q-130 40 -140 -110ZM-98 -140Q-94 -20 0 -10Q94 -20 98 -140Q92 -252 0 -256Q-92 -252 -98 -140Z" fill={c2} />],
  cap: (c, c2) => [null, <g key="h"><path d="M-122 -140Q-140 -290 0 -300Q140 -290 122 -140Q110 -180 108 -220H-108Q-110 -180 -122 -140Z" fill={c} /><path d="M-116 -228Q-110 -336 0 -338Q110 -336 116 -228Q0 -258 -116 -228Z" fill={c2} /></g>],
  beanie: (c, c2) => [null, <g key="h"><path d="M-120 -130Q-134 -240 -110 -240H110Q134 -240 120 -130Q106 -190 100 -214H-100Q-106 -190 -120 -130Z" fill={c} /><path d="M-124 -226Q-130 -354 0 -358Q130 -354 124 -226Z" fill={c2} /><rect x={-136} y={-250} width={272} height={50} rx={24} fill="#fff3d6" /><circle cy={-366} r={34} fill="#fff3d6" /><path d="M-60 -262Q-56 -320 -20 -346M20 -262V-350M70 -262Q66 -310 52 -336" fill="none" strokeWidth={5} opacity=".5" /></g>],
  vip: (c) => [null, <path key="h" d="M-122 -130Q-142 -304 0 -318Q142 -304 122 -130Q112 -200 70 -238Q0 -226 -70 -238Q-112 -200 -122 -130Z" fill={c} />],
};
export type PersonP = {
  t: number; x: number; y: number; gh: number; look: Look; ph?: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; a?: number; turn?: number;
  L?: P; R?: P; hl?: HandK; hr?: HandK; behind?: any; front?: any; hold?: any; hat?: any; head?: number; up?: number; seed?: number; shadow?: boolean; o?: number; ink?: number;
};
/** a person drawn in code. x, y = the ground between the feet; gh = height next to the painted woman. L and R = where the hand on the left / right of the picture reaches, in the puppet's own units (feet 0, shoulders -1400, she is 1838 tall) */
export const Person: React.FC<PersonP> = ({t, x, y, gh, look: q, ph, mood = 'calm', lx = 0, ly = 0, flip, a = 0, turn = 1, L, R, hl, hr, behind, front, hold, hat, head = 0, up = 0, seed = 0, shadow = true, o = 1, ink}) => {
  const k = gh / RULER,
    wd = q.wd ?? 1,
    W = 165 * wd,
    H = 140 * wd,
    walk = ph !== undefined && !q.chair,
    p = ph ?? 0,
    drop = q.chair ? 300 : walk ? Math.cos(p) ** 2 * 26 : sn(t, 2.6, rnd(seed + 1)) * 4,
    HIP = -900,
    skirt = q.top === 'saree';
  const fL = q.chair ? {x: 230, y: -170, r: 0} : walk ? footAt(p, -1, 170) : {x: -62 * wd, y: 0, r: 0},
    fR = q.chair ? {x: 290, y: -170, r: 0} : walk ? footAt(p, 1, 170) : {x: 62 * wd, y: 0, r: 0};
  const leg = (d: number, f: {x: number; y: number; r: number}) => {
    const hip: P = [d * 58 * wd, HIP + drop],
      [kn, an] = reach(hip, [f.x - 14, f.y - 74], 417, 417, turn < 0 ? 1 : -1),
      fp = !walk && !q.chair && turn === 0 && d < 0 ? -1 : 1;
    return (
      <g key={d}>
        <Tube p={[hip, kn, an]} w={skirt ? 70 : 96} c={skirt ? q.skin : d < 0 ? shade(q.legs, 0.85) : q.legs} />
        <g transform={`translate(${an[0]} ${an[1]}) rotate(${f.r}) scale(${fp} 1)`} stroke={OUT} strokeWidth={7} strokeLinejoin="round">
          <path d="M-52 74V20Q-40 -10 8 -4Q34 28 92 36Q118 46 116 74Z" fill={q.shoe || '#5b3a2a'} />
          <path d="M-54 74V60H116V74Q116 80 108 80H-46Q-54 80 -54 74Z" fill={shade(q.shoe || '#5b3a2a', 0.55)} />
        </g>
      </g>
    );
  };
  const sw = walk ? Math.cos(p) * 170 : 0,
    hL: P = L || (q.chair ? [-150, -860] : [-W - 46 + sw * 0.9, -770 - Math.abs(sw) * 0.25]),
    hR: P = R || (q.chair ? [190, -850] : [W + 46 - sw * 0.9, -770 - Math.abs(sw) * 0.25]);
  const arm = (d: number, to: P, kind: HandK) => {
    const s: P = [d * (W - 26), -1396],
      [el, wr] = reach(s, to, 330, 300, (d < 0 ? 1 : -1) * (to[1] < -1420 || (to[1] < -1050 && d * (to[0] - s[0]) > 185) ? -1 : 1)),
      long = q.top === 'jacket' || q.top === 'vest' || q.top === 'kurta',
      g = (Math.atan2(wr[1] - el[1], wr[0] - el[0]) * 180) / Math.PI,
      mid: P = [mix(s[0], el[0], 0.72), mix(s[1], el[1], 0.72)],
      cc = q.top === 'jacket' ? q.c : q.top === 'vest' ? q.c2 || '#fff3d6' : q.top === 'saree' ? q.c2 || q.c : q.c,
      cuff: P = [mix(el[0], wr[0], 0.8), mix(el[1], wr[1], 0.8)];
    return (
      <g>
        <Hand x={wr[0]} y={wr[1]} a={g} k={kind} skin={q.skin} m={d} ink={d > 0 ? ink : 0} />
        <Tube p={[s, el, wr]} w={58} c={q.skin} />
        <Tube p={long ? [s, el, cuff] : [s, mid]} w={long ? 78 : 86} c={d < 0 ? shade(cc, 0.92) : cc} />
        {d > 0 && q.top !== 'vest' && <circle cx={s[0] - 30} cy={s[1] + 8} r={36} fill={cc} />}
      </g>
    );
  };
  const [hb, hf] = HAIR[q.hair](q.hc || '#2b2526', q.c2 || q.c),
    st = {stroke: OUT, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const body = (hem: number, flare: number) =>
    `M${-W} -1380Q${-W} -1462 ${-W * 0.5} -1482L-50 -1500Q0 -1462 50 -1500L${W * 0.5} -1482Q${W} -1462 ${W} -1380L${H} -1060L${H + flare} ${hem}Q0 ${hem + 34} ${-H - flare} ${hem}L${-H} -1060Z`;
  const dark = (hem: number, flare: number) => `M${-W} -1380Q${-W} -1462 ${-W * 0.5} -1482Q${-W * 0.42} -1200 ${-H * 0.45} -1040L${-H * 0.4} ${hem + 24}Q${-H} ${hem + 14} ${-H - flare} ${hem}L${-H} -1060Z`;
  return (
    <g opacity={o}>
      {shadow && <ellipse cx={x} cy={y - 4 * k} rx={(q.chair ? 420 : 270) * k} ry={34 * k} fill="#1c0f0a" opacity={0.34 * (1 - cl(up / 200))} />}
      <g transform={`translate(${x} ${y - up}) rotate(${a}) scale(${(flip ? -k : k) * 1} ${k}) scale(1 ${q.tall ?? 1})`}>
        {q.chair && (
          <g {...st}>
            <path d="M-190 -1000V-560H190" fill="none" strokeWidth={46} />
            <path d="M-190 -1000V-560H190" fill="none" stroke="#d1503e" strokeWidth={30} />
            <path d="M190 -560L250 -120H330" fill="none" strokeWidth={26} />
          </g>
        )}
        {!q.chair && <g transform={`translate(0 ${drop})`}>{arm(-1, hL, hl || 'fist')}</g>}
        <g transform={`translate(0 ${drop})`}>{behind}</g>
        {leg(-1, fL)}
        {leg(1, fR)}
        <g transform={`translate(0 ${drop})`}>
          <g transform={`translate(0 -1480) rotate(${head})`} {...st}>{hb}</g>
          {skirt ? (
            <g {...st}>
              <path d={`M${-H} -1060L${-H - 70} -130Q0 -84 ${H + 70} -130L${H} -1060Z`} fill={q.c} />
              <path d={`M${-H - 62} -210L${-H - 70} -130Q0 -84 ${H + 70} -130L${H + 62} -210Q0 -164 ${-H - 62} -210Z`} fill={q.legs} />
              <path d={body(-900, 0)} fill={q.c2 || q.c} />
              <path d={`M${W * 0.3} -1486L${W * 0.86} -1460Q${W * 0.7} -1100 ${-H - 14} -700L${-H - 10} -1010Q${W * 0.1} -1200 ${W * 0.3} -1486Z`} fill={q.c} />
              <path d={`M${W * 0.3} -1486Q${W * 0.1} -1200 ${-H - 10} -1010`} fill="none" stroke={q.legs} strokeWidth={24} />
            </g>
          ) : (
            <g {...st}>
              <path d={q.top === 'kurta' ? body(-560, 44) : body(-850, 6)} fill={q.top === 'jacket' ? q.c2 || '#fff3d6' : q.c} />
              <path d={q.top === 'kurta' ? dark(-560, 44) : dark(-850, 6)} fill={OUT} opacity=".16" stroke="none" />
              {q.top === 'kurta' && <path d={`M0 -1470V-1230M-14 -1400h2M-14 -1330h2M${-H - 40} -600Q0 -566 ${H + 40} -600`} fill="none" strokeWidth={6} opacity=".7" />}
              {q.top === 'shirt' && <path d="M0 -1466V-840M-58 -1494L-26 -1420L0 -1466L26 -1420L58 -1494" fill="none" strokeWidth={6} />}
              {q.top === 'jacket' && (
                <g>
                  <path d={`M-62 -1498L-28 -1100L-44 -838Q${-H * 0.6} -820 ${-H - 10} -840L${-H} -1060L${-W} -1380Q${-W} -1462 ${-W * 0.5} -1482Z`} fill={shade(q.c, 0.86)} />
                  <path d={`M62 -1498L28 -1100L44 -838Q${H * 0.6} -820 ${H + 10} -840L${H} -1060L${W} -1380Q${W} -1462 ${W * 0.5} -1482Z`} fill={q.c} />
                </g>
              )}
              {q.top === 'vest' && (
                <g>
                  <path d="M-54 -1498L0 -1290L54 -1498Q0 -1462 -54 -1498Z" fill={q.c2 || '#fff3d6'} />
                  {[0, 1, 2].map((i) => <path key={i} d={`M${-H} ${-1010 + i * 50}l28 -20l28 20l28 -20l28 20l28 -20l28 20l28 -20l28 20l28 -20l${H * 2 - 252} 20`} fill="none" stroke="#fff3d6" strokeWidth={7} opacity=".65" />)}
                </g>
              )}
            </g>
          )}
          {q.sash && <path d={`M${-W * 0.7} -1470L${-W * 0.2} -1490L${H + 4} -930L${H - 30} -850Z`} fill="url(#pGold)" {...st} />}
          {q.card && (
            <g {...st}>
              <path d="M-52 -1490L-4 -1210L48 -1490" fill="none" stroke="#17424f" strokeWidth={10} />
              <rect x={-46} y={-1214} width={84} height={104} rx={10} fill="#fffaf0" strokeWidth={5} />
              <circle cx={-4} cy={-1180} r={15} fill="#8aa7b0" strokeWidth={0} />
              <path d="M-28 -1142H20M-28 -1126H8" strokeWidth={6} stroke="#8aa7b0" />
            </g>
          )}
          {front}
          <g transform={`translate(0 -1480) rotate(${head})`} {...st}>
            <path d="M-44 -50V6Q0 46 44 6V-50Z" fill={shade(q.skin, 0.82)} />
            <ellipse cx={-116} cy={-140} rx={22} ry={32} fill={shade(q.skin, 0.85)} />
            <ellipse cx={116} cy={-140} rx={22} ry={32} fill={q.skin} />
            <path d="M-116 -150Q-116 -290 0 -290Q116 -290 116 -150Q112 -8 0 -4Q-112 -8 -116 -150Z" fill={q.skin} />
            <path d="M-116 -150Q-116 -290 -30 -288Q-92 -200 -70 -24Q-112 -60 -116 -150Z" fill={OUT} opacity=".1" stroke="none" />
            {q.beard && <path d="M-114 -140Q-108 20 0 26Q108 20 114 -140Q92 -96 50 -92Q0 -104 -50 -92Q-92 -96 -114 -140Z" fill={q.beard} />}
            <g transform={`translate(${turn * 22} -152) scale(1.5)`} stroke="none">
              <KFace t={t} cx={0} cy={0} g={29} mood={mood} lx={lx} ly={ly} skin={q.skin} bc={q.hc === '#e6e2da' ? '#cfc9bf' : '#2b2526'} mc="#7c2f33" seed={seed} mouth={!q.tache || mood === 'shock' || mood === 'laugh'} />
              <path d="M-2 10Q10 24 -4 26" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
              {q.beard && <path d="M-16 38Q0 50 16 38" stroke="#5e2024" strokeWidth={5} fill="none" strokeLinecap="round" />}
            </g>
            {q.tache && <path d={`M${turn * 22} -96Q${turn * 22 - 36} -118 ${turn * 22 - 76} -78Q${turn * 22 - 40} -68 ${turn * 22} -84Q${turn * 22 + 40} -68 ${turn * 22 + 76} -78Q${turn * 22 + 36} -118 ${turn * 22} -96Z`} fill={q.tache} />}
            {hf}
            {q.glasses && (
              <g fill="#dff6ff" fillOpacity=".25" stroke="#7a2f3a" strokeWidth={9}>
                <circle cx={turn * 22 - 46} cy={-150} r={39} />
                <circle cx={turn * 22 + 46} cy={-150} r={39} />
              </g>
            )}
            {hat}
          </g>
          {q.chair && <g transform={`translate(0 0)`}>{arm(-1, hL, hl || 'fist')}</g>}
        </g>
        <g transform={`translate(0 ${drop})`}>{arm(1, hR, hr || 'fist')}</g>
        {q.chair && (
          <g transform="translate(-40 -300)" {...st} fill="none">
            <circle r={290} strokeWidth={44} />
            <circle r={290} stroke="#4d5b66" strokeWidth={28} />
            {[...Array(12)].map((_, i) => <path key={i} d="M0 0V-270" stroke="#c9d5db" strokeWidth={8} transform={`rotate(${i * 30 + (p * 180) / Math.PI / 2})`} />)}
            <circle r={34} fill="#c9d5db" />
            <circle cx={360} cy={220} r={70} strokeWidth={26} />
          </g>
        )}
        <g transform={`translate(0 ${drop})`}>{hold}</g>
      </g>
    </g>
  );
};
/** a point of a puppet, in the world */
export const rigPt = (x: number, y: number, gh: number, px: number, py: number, flip = false, tall = 1): P => [x + ((flip ? -1 : 1) * px * gh) / RULER, y + (py * tall * gh) / RULER];

/* the three officials */
export const LEADER: Look = {skin: '#b87545', hair: 'bob', hc: '#2b2526', top: 'kurta', c: '#4a9396', legs: '#f0dfba', glasses: true, card: true, wd: 0.95};
export const PORTER: Look = {skin: '#c98858', hair: 'beanie', hc: '#8d8a86', top: 'vest', c: '#b5533f', c2: '#f6ead0', legs: '#4c5568', tache: '#a39e97', card: true, wd: 1.28, tall: 0.94};
export const TALL: Look = {skin: '#8f5733', hair: 'curly', hc: '#231d1e', top: 'jacket', c: '#54618a', c2: '#f3d78e', legs: '#6a5344', card: true, wd: 0.86, tall: 1.07};
/* people of the town */
export const TOWN: Look[] = [
  {skin: '#c98858', hair: 'turban', c2: '#d1503e', top: 'kurta', c: '#f3e3c0', legs: '#f3e3c0', tache: '#d8d2c8', wd: 1.05},
  {skin: '#b87545', hair: 'bun', top: 'saree', c: '#8c4a78', c2: '#e8b04a', legs: '#f0c860', wd: 0.98},
  {skin: '#d9a273', hair: 'hijab', c2: '#5d87a8', top: 'kurta', c: '#33566f', legs: '#f0dfba', wd: 0.98},
  {skin: '#8f5733', hair: 'short', top: 'shirt', c: '#ee7560', legs: '#3f4a63'},
  {skin: '#c98858', hair: 'long', top: 'kurta', c: '#eebf4e', legs: '#7a3f55', wd: 0.94},
  {skin: '#a8683c', hair: 'cap', c2: '#fffaf0', hc: '#3a3230', top: 'kurta', c: '#cfe0df', legs: '#dfe9e8', beard: '#4a4140'},
  {skin: '#d9a273', hair: 'bald', hc: '#e6e2da', top: 'vest', c: '#5f7f86', c2: '#fff3d6', legs: '#6b5a4c', glasses: true},
  {skin: '#8f5733', hair: 'curly', top: 'jacket', c: '#c25a72', c2: '#fff3d6', legs: '#40506b', wd: 0.95},
  {skin: '#b87545', hair: 'short', hc: '#5b4a42', top: 'jacket', c: '#3f7d84', c2: '#f3d78e', legs: '#3a4254', chair: true},
  {skin: '#c98858', hair: 'bun', hc: '#e6e2da', top: 'saree', c: '#e8dcc4', c2: '#b5533f', legs: '#b5533f'},
];

/* ================= a simple face for things ================= */
export type Feel = 'smile' | 'joy' | 'shock' | 'scared' | 'sleep' | 'cross' | 'sly' | 'oh' | 'puff' | 'smug' | 'sad';
export const Mug: React.FC<{t: number; x?: number; y?: number; s?: number; feel?: Feel; lx?: number; ly?: number; seed?: number; ink?: string; lid?: string; wide?: number}> = ({t, x = 0, y = 0, s = 1, feel = 'smile', lx = 0, ly = 0, seed = 0, ink = OUT, lid = '#f0b73c', wide = 27}) => {
  const big = feel === 'shock' || feel === 'scared' ? 1.28 : 1,
    arc = feel === 'joy' || feel === 'smug' || feel === 'sleep' || feel === 'puff' || blink(t, seed) > 0.55,
    upw = feel === 'joy' || feel === 'smug';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((d) =>
        arc ? (
          <path key={d} d={feel === 'puff' ? `M${d * wide + d * 13} -9L${d * wide - d * 9} 0L${d * wide + d * 13} 9` : `M${d * wide - 14} ${upw ? 5 : -2}q14 ${upw ? -20 : 13} 28 0`} stroke={ink} strokeWidth={6.5} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d * wide} rx={17 * big} ry={21 * big} fill="#fff" stroke={ink} strokeWidth={4.5} />
            <circle cx={d * wide + lx * 7} cy={ly * 8} r={feel === 'shock' ? 7 : 10} fill={ink} />
            <circle cx={d * wide + lx * 7 + 3.4} cy={ly * 8 - 4} r={3.2} fill="#fff" />
            {feel === 'sly' && <path d={`M${d * wide - 21} -24H${d * wide + 21}V-3H${d * wide - 21}Z`} fill={lid} />}
            {feel === 'sly' && <path d={`M${d * wide - 18} -3H${d * wide + 18}`} stroke={ink} strokeWidth={5} />}
          </g>
        ),
      )}
      {(feel === 'cross' || feel === 'scared' || feel === 'sad') && [-1, 1].map((d) => <path key={d} d={`M${d * wide - 15} ${-32 - (feel === 'cross' ? -d : d) * -5}L${d * wide + 15} ${-32 + (feel === 'cross' ? -d : d) * 5}`} stroke={ink} strokeWidth={7} />)}
      {feel === 'joy' ? (
        <g>
          <path d="M-19 24H19Q17 50 0 50Q-17 50 -19 24Z" fill="#7c2f33" stroke={ink} strokeWidth={4.5} />
          <path d="M-10 43Q0 33 10 43Q6 49 0 49Q-6 49 -10 43Z" fill="#ff8f7a" />
        </g>
      ) : feel === 'shock' || feel === 'oh' ? (
        <ellipse cy={39} rx={8} ry={feel === 'oh' ? 9 : 13} fill="#7c2f33" stroke={ink} strokeWidth={4} />
      ) : feel === 'scared' ? (
        <path d="M-18 38q6 -9 12 0t12 0t12 0" stroke={ink} strokeWidth={5.5} fill="none" />
      ) : feel === 'puff' ? (
        <path d="M-6 36h12" stroke={ink} strokeWidth={6} fill="none" />
      ) : (
        <path d={feel === 'cross' || feel === 'sad' ? 'M-14 42Q0 30 14 42' : feel === 'smug' || feel === 'sly' ? 'M-10 34Q8 46 20 28' : 'M-15 31Q0 47 15 31'} stroke={ink} strokeWidth={5.5} fill="none" />
      )}
      {[-1, 1].map((d) => <ellipse key={d} cx={d * (wide + 21)} cy={26} rx={feel === 'puff' ? 19 : 9} ry={feel === 'puff' ? 17 : 6} fill="#ff6a55" opacity={feel === 'puff' ? 0.6 : 0.4} />)}
    </g>
  );
};
export const Glove: React.FC<{x: number; y: number; a?: number; s?: number; open?: boolean; flat?: boolean}> = ({x, y, a = 0, s = 1, open, flat}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill="#fffdf6" stroke={OUT} strokeWidth={4} strokeLinejoin="round">
    {(open || flat) && [-24, 0, 24].map((g) => <rect key={g} x={8} y={-7} width={27} height={14} rx={7} transform={`rotate(${flat ? g * 0.4 : g})`} />)}
    <rect x={-2} y={-22} width={13} height={24} rx={6} transform="rotate(-14)" />
    <circle r={16} />
    <rect x={-24} y={-11} width={11} height={22} rx={5} fill="#ff9a7e" />
  </g>
);
const Noodle: React.FC<{a: P; b: P; bend?: number; w?: number; c?: string}> = ({a, b, bend = 24, w = 13, c = '#8a5a38'}) => {
  const mx = (a[0] + b[0]) / 2,
    my = (a[1] + b[1]) / 2 + bend,
    d = `M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={OUT} strokeWidth={w + 8} />
      <path d={d} stroke={c} strokeWidth={w} />
    </g>
  );
};

/* ================= the ballot box, who is carried up the mountain ================= */
export type BoxP = {t: number; x: number; y: number; s?: number; feel?: Feel; lx?: number; ly?: number; legs?: number; ph?: number; L?: P; R?: P; gl?: boolean; gr?: boolean; a?: number; sq?: number; beep?: number; curtain?: number; other?: boolean; tilt?: number; lamp?: number; shadow?: boolean; children?: any; handle?: number; panel?: any};
/** x, y = where it stands. 300 wide and 262 tall at s = 1 (plus 60 of legs). sq > 0 squashes it. curtain = how far its modest little curtain is closed. */
export const Box: React.FC<BoxP> = ({t, x, y, s = 1, feel = 'smile', lx = 0, ly = 0, legs = 0, ph, L = [-196, -62], R = [204, -62], gl, gr, a = 0, sq = 0, beep = 0, curtain = 1, other, lamp = 0, shadow = true, children, handle = 1, panel}) => {
  const lift = legs * 60,
    f = (d: number) => (ph === undefined ? {x: 0, y: 0} : {x: Math.cos(ph + (d > 0 ? Math.PI : 0)) * 34, y: Math.min(0, Math.sin(ph + (d > 0 ? Math.PI : 0))) * 24}),
    bob = ph === undefined ? 0 : Math.abs(Math.sin(ph)) * 9,
    st = {stroke: OUT, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    main = other ? 'url(#pBox2)' : 'url(#pBox)',
    side = other ? '#25666b' : '#b87318',
    trim = other ? '#ffd97a' : 'url(#pCoral)',
    q = 1 - curtain;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`}>
      {shadow && <ellipse cx={8} cy={2} rx={176} ry={17} fill="#1c0f0a" opacity=".33" />}
      {legs > 0 &&
        [-1, 1].map((d) => {
          const g = f(d);
          return (
            <g key={d}>
              <Noodle a={[d * 72, -lift - 4]} b={[d * 72 + g.x, g.y - 16]} bend={0} w={18} c={other ? '#2f7f83' : '#c98020'} />
              <path transform={`translate(${d * 72 + g.x} ${g.y})`} d="M-26 0V-20Q-22 -36 4 -34Q12 -22 30 -18Q40 -12 38 0Z" fill="#6b3f2c" {...st} strokeWidth={5} />
            </g>
          );
        })}
      <g transform={`translate(0 ${-lift - bob})`}>
        {handle > 0 && (
          <g>
            <path d="M-62 -254V-288Q-62 -312 -38 -312H38Q62 -312 62 -288V-254" fill="none" stroke={OUT} strokeWidth={28} />
            <path d="M-62 -254V-288Q-62 -312 -38 -312H38Q62 -312 62 -288V-254" fill="none" stroke={other ? '#ffd97a' : '#e8694f'} strokeWidth={16} />
          </g>
        )}
        <path d="M118 -262L160 -244Q176 -238 176 -218V-34Q176 -18 162 -12L118 0Z" fill={side} {...st} />
        <rect x={-150} y={-262} width={294} height={262} rx={36} fill={main} {...st} />
        <path d="M-150 -196H144" {...st} strokeWidth={4} opacity=".5" />
        <rect x={-126} y={-248} width={200} height={16} rx={8} fill="#fff" opacity=".55" />
        {[[-150, -262, 0], [144, -262, 90], [144, 0, 180], [-150, 0, 270]].map(([cx, cy, r]) => (
          <path key={r} transform={`translate(${cx} ${cy}) rotate(${r})`} d="M0 62V36Q0 0 36 0H62Q56 40 40 40Q42 56 0 62Z" fill={trim} {...st} strokeWidth={5} />
        ))}
        {/* the lamp that lights when a vote is in */}
        <g transform="translate(104 -262)">
          {beep > 0 && <circle cy={-14} r={60 * beep} fill="#ff6a55" opacity={0.35 * beep} />}
          <path d="M-18 2V-10Q-18 -30 0 -30Q18 -30 18 -10V2Z" fill={beep > 0.3 || lamp ? '#ff6a55' : '#a8574a'} {...st} strokeWidth={5} />
          <ellipse cx={-6} cy={-16} rx={4} ry={7} fill="#fff" opacity=".7" />
        </g>
        <Mug t={t} x={-3} y={-168} s={1.35} feel={feel} lx={lx} ly={ly} seed={other ? 1.2 : 0.2} lid={other ? '#8fd0cb' : '#f9cf5c'} wide={34} />
        {/* the panel, and the curtain that keeps it private */}
        <rect x={-104} y={-84} width={202} height={68} rx={10} fill="#17324a" {...st} strokeWidth={5} />
        {q > 0 && panel}
        {[0, 1].map((d) => {
          const w = 104 * (1 - q * 0.72),
            X = d ? 101 - w : -107,
            c = other ? '#f0c04e' : '#d95a47';
          return (
            <g key={d} strokeLinejoin="round">
              <path d={`M${X} -84H${X + w}V-10Q${X + w * 0.83} 0 ${X + w * 0.67} -10T${X + w * 0.34} -10T${X} -10Z`} fill={c} stroke={OUT} strokeWidth={5} />
              {[0.17, 0.34, 0.5, 0.67, 0.84].map((k, i) => <path key={k} d={`M${X + w * k} -80V-12`} stroke={i % 2 ? '#fff' : OUT} strokeWidth={i % 2 ? 4 : 5} opacity={0.22} />)}
            </g>
          );
        })}
        <rect x={-114} y={-92} width={222} height={13} rx={6} fill="#7a4e30" {...st} strokeWidth={4} />
        {children}
        <Noodle a={[-144, -112]} b={L} />
        <Noodle a={[150, -112]} b={R} />
        <Glove x={L[0]} y={L[1]} a={(Math.atan2(L[1] + 112, L[0] + 144) * 180) / Math.PI} s={1.25} open={gl} />
        <Glove x={R[0]} y={R[1]} a={(Math.atan2(R[1] + 112, R[0] - 150) * 180) / Math.PI} s={1.25} open={gr} />
      </g>
    </g>
  );
};

/* ================= one vote ================= */
export const Dot: React.FC<{t: number; x: number; y: number; r?: number; feel?: Feel | null; lx?: number; ly?: number; glow?: number; a?: number; o?: number; seed?: number; sq?: number}> = ({t, x, y, r = 40, feel = 'smile', lx = 0, ly = 0, glow = 1, a = 0, o = 1, seed = 0.4, sq = 0}) =>
  r <= 0.5 || o <= 0 ? null : (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r * 2.5} fill="#ffe28a" opacity={0.16 * glow} />
      <circle cx={x} cy={y} r={r * 1.7} fill="#ffe9a8" opacity={0.25 * glow} />
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r / 40) * (1 + sq)} ${(r / 40) * (1 - sq)})`}>
        <circle r={39} fill="url(#pDot)" stroke="#8f5212" strokeWidth={4.5} />
        <ellipse cx={-14} cy={-22} rx={11} ry={6} fill="#fff" opacity=".9" transform="rotate(-26 -14 -22)" />
        {feel && <Mug t={t} y={-3} s={0.5} feel={feel} lx={lx} ly={ly} seed={seed} lid="#ffe07a" ink="#4a2408" />}
      </g>
    </g>
  );

/* ================= the four invented choices ================= */
export type CandId = 'kite' | 'lantern' | 'leaf' | 'drum';
export const CC: Record<CandId, string> = {kite: '#9a5aa8', lantern: '#e07a97', leaf: '#b88a3c', drum: '#76849a'};
export const CANDS: CandId[] = ['kite', 'lantern', 'leaf', 'drum'];
/** x, y = the ground. About 200 tall at s = 1 */
export const Cand: React.FC<{t: number; id: CandId; x: number; y: number; s?: number; ph?: number; feel?: Feel; lx?: number; ly?: number; up?: number; arms?: number; a?: number; seed?: number}> = ({t, id, x, y, s = 1, ph, feel = 'smile', lx = 0, ly = 0, up = 0, arms = 0, a = 0, seed = 0}) => {
  const c = CC[id],
    st = {stroke: OUT, strokeWidth: 5.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    f = (d: number) => (ph === undefined ? {x: 0, y: 0} : {x: Math.cos(ph + (d > 0 ? Math.PI : 0)) * 40, y: Math.min(0, Math.sin(ph + (d > 0 ? Math.PI : 0))) * 34}),
    bob = ph === undefined ? Math.abs(sn(t, 1.7, rnd(seed))) * 3 : Math.abs(Math.sin(ph)) * 12,
    sw = ph === undefined ? 0 : Math.cos(ph) * 40,
    hand = (d: number): P => [d * mix(86, 92, arms) + (1 - arms) * sw * -d * 0.8, mix(-58, -178, arms) + (arms ? sn(t, 0.42, d * 0.2 + seed) * 8 : 0)];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={1} rx={66 * (1 - cl(up / 260) * 0.5)} ry={11} fill="#1c0f0a" opacity=".32" />
      <g transform={`translate(0 ${-up}) rotate(${a})`}>
        {id === 'kite' && <g fill="none" {...st} strokeWidth={5}>
          <path d={`M-46 -92Q${-96} ${-60 + sn(t, 1.1) * 14} -128 ${-84 + sn(t, 0.9) * 16}T-196 ${-70 + sn(t, 0.8) * 18}`} />
          {[0, 1, 2].map((i) => <path key={i} transform={`translate(${-92 - i * 42} ${-74 + sn(t, 0.9, i * 0.2) * 14}) rotate(${sn(t, 0.8, i * 0.3) * 24})`} d="M0 0L-13 -11V11ZM0 0L13 -11V11Z" fill={i % 2 ? '#fff3d6' : c} strokeWidth={3.5} />)}
        </g>}
        {[-1, 1].map((d) => {
          const g = f(d);
          return (
            <g key={d}>
              <Noodle a={[d * 22, -62 - bob]} b={[d * 22 + g.x, g.y - 12]} bend={0} w={12} c={shade(c, 0.7)} />
              <path transform={`translate(${d * 22 + g.x} ${g.y}) rotate(${g.y * -0.5})`} d="M-17 0V-14Q-14 -25 4 -23Q10 -15 24 -12Q30 -8 29 0Z" fill="#fff3d6" {...st} strokeWidth={4.5} />
            </g>
          );
        })}
        <g transform={`translate(0 ${-bob})`}>
          <Noodle a={[-52, -108]} b={hand(-1)} bend={arms ? 14 : 22} w={10} c={shade(c, 0.7)} />
          <Noodle a={[52, -108]} b={hand(1)} bend={arms ? 14 : 22} w={10} c={shade(c, 0.7)} />
          {id === 'kite' && (
            <g {...st}>
              <path d="M0 -222L82 -126L0 -44L-82 -126Z" fill={c} />
              <path d="M0 -222L82 -126H0Z" fill="#fff" opacity=".28" stroke="none" />
              <path d="M0 -44L-82 -126H0Z" fill={OUT} opacity=".16" stroke="none" />
              <path d="M0 -222V-44M-82 -126H82" fill="none" strokeWidth={3} opacity=".45" />
            </g>
          )}
          {id === 'lantern' && (
            <g {...st}>
              <path d="M0 -236V-212" strokeWidth={8} />
              <rect x={-34} y={-216} width={68} height={20} rx={7} fill="#7a4e30" />
              <ellipse cy={-130} rx={76} ry={72} fill={c} />
              <path d="M-40 -190Q-74 -130 -40 -70M40 -190Q74 -130 40 -70" fill="none" strokeWidth={4} opacity=".4" />
              <ellipse cx={-34} cy={-168} rx={13} ry={20} fill="#fff" opacity=".5" stroke="none" transform="rotate(30 -34 -168)" />
              <rect x={-34} y={-68} width={68} height={18} rx={7} fill="#7a4e30" />
            </g>
          )}
          {id === 'leaf' && (
            <g {...st}>
              <path d="M6 -40Q-2 -22 -16 -18" fill="none" strokeWidth={9} />
              <path d="M10 -236Q96 -190 82 -112Q72 -50 0 -46Q-72 -52 -80 -116Q-86 -178 10 -236Z" fill={c} />
              <path d="M10 -236Q96 -190 82 -112Q72 -50 0 -46Q36 -130 10 -236Z" fill="#fff" opacity=".22" stroke="none" />
              <path d="M10 -232Q20 -190 14 -176M-54 -168L-36 -160M66 -168L50 -158M-68 -84L-50 -90M68 -86L52 -92" fill="none" strokeWidth={4} opacity=".5" />
            </g>
          )}
          {id === 'drum' && (
            <g {...st}>
              <path d="M-70 -196Q-92 -120 -62 -48Q0 -30 62 -48Q92 -120 70 -196Z" fill={c} />
              <path d="M-70 -196L-46 -160M-40 -186L-16 -158M4 -184L22 -160M46 -190L58 -162M-62 -48L-44 -74M62 -48L46 -74M-22 -40L-10 -64M24 -40L12 -64" strokeWidth={4.5} stroke="#fff3d6" fill="none" />
              <ellipse cy={-198} rx={72} ry={24} fill="#fff3d6" />
              <ellipse cy={-198} rx={30} ry={9} fill="#6b5a4c" stroke="none" />
            </g>
          )}
          <Mug t={t} y={id === 'drum' ? -122 : -140} s={0.86} feel={feel} lx={lx} ly={ly} seed={seed + 0.3} lid={c} wide={25} />
          {[-1, 1].map((d) => <circle key={d} cx={hand(d)[0]} cy={hand(d)[1]} r={13} fill="#fffdf6" {...st} strokeWidth={4} />)}
        </g>
      </g>
    </g>
  );
};
/** just the flat sign of a choice, for bars and buttons */
export const Sign: React.FC<{id: CandId; x: number; y: number; r: number; c?: string}> = ({id, x, y, r, c}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 50})`} fill={c || CC[id]} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    {id === 'kite' && <path d="M4 -44L40 -6L4 32L-30 -6ZM4 32L-14 46M4 -44V32M-30 -6H40" />}
    {id === 'lantern' && <g><ellipse rx={34} ry={30} /><rect x={-15} y={-40} width={30} height={11} rx={4} fill="#7a4e30" /><rect x={-15} y={28} width={30} height={11} rx={4} fill="#7a4e30" /></g>}
    {id === 'leaf' && <g><path d="M4 -44Q42 -22 36 10Q30 34 0 34Q-32 32 -34 6Q-36 -24 4 -44Z" /><path d="M4 -40Q10 0 -8 46" fill="none" /></g>}
    {id === 'drum' && <g><path d="M-32 -24Q-42 8 -28 36Q0 46 28 36Q42 8 32 -24Z" /><ellipse cy={-26} rx={33} ry={12} fill="#fff3d6" /></g>}
  </g>
);

/* ================= the rule book, who is in charge ================= */
export const Book: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; lx?: number; ly?: number; L?: P; R?: P; ph?: number; whistle?: number; sq?: number; a?: number; gl?: boolean; gr?: boolean; title?: boolean}> = ({t, x, y, s = 1, feel = 'smile', lx = 0, ly = 0, L = [-190, -110], R = [190, -110], ph, whistle = 0, sq = 0, a = 0, gl, gr, title = true}) => {
  const st = {stroke: '#0d1c2b', strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    f = (d: number) => (ph === undefined ? {x: 0, y: 0} : {x: Math.cos(ph + (d > 0 ? Math.PI : 0)) * 34, y: Math.min(0, Math.sin(ph + (d > 0 ? Math.PI : 0))) * 26});
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.4)} ${s * (1 - sq)})`}>
      <ellipse cx={8} rx={170} ry={18} fill="#0a1018" opacity=".35" />
      {[-1, 1].map((d) => {
        const g = f(d);
        return (
          <g key={d}>
            <Noodle a={[d * 58, -56]} b={[d * 58 + g.x, g.y - 14]} bend={0} w={18} c="#24465f" />
            <path transform={`translate(${d * 58 + g.x} ${g.y})`} d="M-24 0V-18Q-20 -34 4 -32Q12 -20 30 -17Q40 -11 38 0Z" fill="#e8694f" {...st} strokeWidth={5} />
          </g>
        );
      })}
      <path d="M-118 -46L142 -46Q160 -46 160 -62V-396H-118Z" fill="#0f2435" {...st} />
      <path d="M-104 -56H150V-388H-104Z" fill="#fff6dd" stroke="#0d1c2b" strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M136 ${-70 - i * 0}V-380`} transform={`translate(${-i * 6 + 6} 0)`} stroke="#c9b487" strokeWidth={2} />)}
      <path d="M-140 -60Q-140 -46 -124 -46H124V-406H-124Q-140 -406 -140 -390Z" fill="url(#pNavy)" {...st} />
      <path d="M-112 -404V-48" {...st} strokeWidth={4} opacity=".6" />
      <rect x={-92} y={-388} width={198} height={324} rx={12} fill="none" stroke="#f2be3a" strokeWidth={5} opacity=".85" />
      {title && (
        <text x={7} y={-326} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={52} fill="#ffd97a" stroke="#0d1c2b" strokeWidth={8} paintOrder="stroke">
          RULES
        </text>
      )}
      <Mug t={t} x={7} y={-236} s={1.4} feel={feel} lx={lx} ly={ly} seed={2.1} ink="#0d1c2b" lid="#2f5570" />
      <path d="M-86 -96Q7 -40 100 -96" fill="none" stroke="#ffd97a" strokeWidth={8} />
      <g transform={`translate(${mix(7, 14, whistle)} ${mix(-76, -178, whistle)}) rotate(${whistle * -8}) scale(1.3)`} {...st} strokeWidth={4}>
        <path d="M-10 -12H44V4H20A19 19 0 1 1 -10 -2Z" fill="#ffd23a" />
        <circle cx={4} cy={8} r={6} fill="#7a4e10" stroke="none" />
      </g>
      <Noodle a={[-136, -190]} b={L} c="#24465f" w={15} />
      <Noodle a={[132, -190]} b={R} c="#24465f" w={15} />
      <Glove x={L[0]} y={L[1]} a={(Math.atan2(L[1] + 190, L[0] + 136) * 180) / Math.PI} s={1.6} open={gl} />
      <Glove x={R[0]} y={R[1]} a={(Math.atan2(R[1] + 190, R[0] - 132) * 180) / Math.PI} s={1.6} open={gr} />
    </g>
  );
};

/* ================= the trail: a painted-looking path that climbs ================= */
const fr = (x: number) => x - Math.floor(x);
/** height of the ground at X. slope > 0 climbs to the right */
export const ground = (X: number, slope: number) => -slope * X + Math.sin(X / 310) * 16 + Math.sin(X / 127 + 2) * 7;
export const Trail: React.FC<{x0: number; x1: number; y: number; slope: number; t: number; dusk?: number; front?: boolean}> = ({x0, x1, y, slope, t, dusk = 0, front}) => {
  const st = 40,
    a = Math.floor(x0 / st) * st,
    n = Math.ceil((x1 - a) / st) + 1,
    pt = (i: number, d = 0) => `${a + i * st} ${y + ground(a + i * st, slope) + d}`,
    row = (d: number) => [...Array(n)].map((_, i) => pt(i, d)).join('L'),
    rev = (d: number) => [...Array(n)].map((_, i) => pt(n - 1 - i, d)).join('L');
  const G = dusk ? '#b8863c' : '#87a04a',
    G2 = dusk ? '#7d5a2c' : '#56702f';
  const each = (gap: number, seed: number, f: (X: number, r: number, k: number) => any) => {
    const i0 = Math.floor(x0 / gap) - 1;
    return [...Array(Math.ceil((x1 - x0) / gap) + 3)].map((_, j) => {
      const k = i0 + j,
        r = fr(Math.sin(k * 91.7 + seed) * 4371.3),
        X = (k + r * 0.8) * gap;
      return <g key={k} transform={`translate(${X} ${y + ground(X, slope)})`}>{f(X, r, k)}</g>;
    });
  };
  const tuft = (h: number, r: number, c: string) => (
    <path d={`M-14 6Q-20 ${-h * 0.5} ${-26 + sn(t, 2.6, r) * 7} ${-h * 0.8}Q-10 ${-h * 0.4} -4 4Q-6 ${-h * 0.6} ${2 + sn(t, 2.3, r) * 8} ${-h}Q6 ${-h * 0.4} 8 4Q14 ${-h * 0.4} ${28 + sn(t, 2.9, r) * 7} ${-h * 0.72}Q20 ${-h * 0.2} 18 6Z`} fill={c} stroke={shade(c, 0.6)} strokeWidth={2.5} strokeLinejoin="round" />
  );
  if (front)
    return (
      <g>
        {each(330, 9, (X, r, k) => <g transform={`translate(0 ${96 + r * 40})`}>{k % 3 === 0 ? <g><path d="M-74 40Q-80 -22 -30 -40Q20 -56 60 -26Q90 0 84 40Z" fill={dusk ? '#a98672' : '#9b9384'} stroke={OUT} strokeWidth={5} /><path d="M-30 -40Q20 -56 60 -26Q20 -20 -40 -8Z" fill="#fff" opacity=".25" /></g> : tuft(90 + r * 50, r, G2)}</g>)}
      </g>
    );
  return (
    <g>
      <path d={`M${row(-20)}L${rev(30)}Z`} fill={G} />
      {each(74, 3, (X, r) => <g transform="translate(0 -12)">{tuft(30 + r * 44, r, r > 0.5 ? G : G2)}</g>)}
      {each(260, 5, (X, r) => <g transform="translate(0 -28)">{[0, 1, 2].map((i) => <circle key={i} cx={i * 17 - 16 + sn(t, 2.4, r) * 3} cy={-14 - ((i * 13) % 20)} r={6.5} fill={r > 0.5 ? '#fff6e6' : '#ff9a8a'} stroke="#8a5a4a" strokeWidth={1.6} />)}</g>)}
      <path d={`M${row(-6)}L${rev(1400)}Z`} fill={dusk ? '#a9713f' : '#b98a55'} />
      <path d={`M${row(-6)}L${rev(26)}Z`} fill={dusk ? '#eab06a' : '#e3c08a'} />
      <path d={`M${row(26)}L${rev(60)}Z`} fill={dusk ? '#c98f52' : '#cda06a'} />
      <path d={`M${row(100)}L${rev(1400)}Z`} fill={dusk ? '#7d5030' : '#8d6640'} />
      {each(110, 7, (X, r) => <ellipse cy={20 + r * 66} rx={10 + r * 22} ry={4 + r * 6} fill={r > 0.5 ? '#f3dcb2' : '#94693d'} opacity=".75" />)}
      {each(420, 13, (X, r) => <path transform={`translate(0 ${120 + r * 60})`} d="M-60 26Q-64 -14 -20 -26Q30 -36 58 -6Q70 14 56 28Z" fill={dusk ? '#8f6a56' : '#8a8274'} stroke={OUT} strokeWidth={4} />)}
    </g>
  );
};
/** a pine tree, as in the painting. c = its middle colour */
export const Pine: React.FC<{x: number; y: number; s?: number; t: number; c?: string}> = ({x, y, s = 1, t, c = '#3b5a45'}) => {
  const tier = (i: number) => {
    const w = 46 + i * 21,
      top = -440 + i * 62,
      n = 5 + i,
      low = top + 104;
    let d = `M0 ${top - 14}L${w} ${low}`;
    for (let k = 1; k <= n * 2; k++) d += `L${w - (k * w) / n} ${low + (k % 2 ? -20 : 8 + ((k * 7) % 9))}`;
    return d + 'Z';
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 4.3, x / 900) * 1.2})`} strokeLinejoin="round">
      <path d="M-11 4L-7 -120H7L11 4Z" fill="#4d3524" />
      {[5, 4, 3, 2, 1, 0].map((i) => (
        <g key={i} transform={`rotate(${sn(t, 3.1, i * 0.13) * 0.8})`}>
          <path d={tier(i)} fill={shade(c, 0.62 + (5 - i) * 0.03)} stroke={shade(c, 0.42)} strokeWidth={2.5} />
          <path d={`M0 ${-452 + i * 62}L${46 + i * 21} ${-336 + i * 62}L${20 + i * 9} ${-352 + i * 62}L6 ${-380 + i * 62}Z`} fill={shade(c, 1.15)} opacity=".75" />
        </g>
      ))}
    </g>
  );
};
/** soft dust, for landings */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string; o?: number; flat?: number}> = ({t, a, x, y, r = 150, n = 12, c = '#f3e2c0', o = 0.6, flat = 0.35}) => {
  const p = (t - a) / 0.95;
  if (p < 0 || p > 1) return null;
  const e = 1 - (1 - p) ** 3;
  return (
    <g fill={c}>
      {[...Array(n)].map((_, i) => {
        const g = (Math.PI * 2 * i) / n + rnd(i * 3.7) * 0.5;
        return <circle key={i} cx={x + Math.cos(g) * r * e * (0.8 + rnd(i) * 0.7)} cy={y + Math.sin(g) * r * flat * e - e * r * 0.18 * rnd(i * 5)} r={r * (0.1 + 0.2 * e) * (0.6 + rnd(i * 2) * 0.7)} opacity={o * (1 - p) ** 1.3} />;
      })}
    </g>
  );
};
/** drifting bands of mist */
export const Mist: React.FC<{t: number; y: number; o?: number; n?: number; v?: number; seed?: number; c?: string}> = ({t, y, o = 0.4, n = 6, v = 20, seed = 0, c = '#fff4e0'}) => (
  <g fill={c}>
    <defs>
      <radialGradient id={'mist' + c.slice(1)}>
        <stop offset="0" stopColor={c} stopOpacity=".9" />
        <stop offset="1" stopColor={c} stopOpacity="0" />
      </radialGradient>
    </defs>
    {[...Array(n)].map((_, i) => {
      const W = 3000,
        X = ((((rnd(i + seed) * W + t * v * (0.6 + rnd(i * 3))) % W) + W) % W) - 540;
      return <ellipse key={i} cx={X} cy={y + (rnd(i * 5 + seed) - 0.5) * 120} rx={420 + rnd(i * 2) * 260} ry={70 + 50 * rnd(i * 7)} fill={`url(#mist${c.slice(1)})`} opacity={o} />;
    })}
  </g>
);
/** her left hand, very close, in the style of the painting. p = how much of the ink line is drawn */
export const BigHand: React.FC<{p: number; wet?: number}> = ({p, wet = 0}) => {
  const st = {stroke: '#4a2410', strokeWidth: 11, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    S = '#cf8f5e',
    D = '#a96a42';
  return (
    <g {...st}>
      {/* the back of her left hand: thumb tucked away on the right */}
      <path d="M250 470Q352 400 344 300Q338 226 290 214Q250 214 244 290Z" fill={D} />
      <path d="M288 226Q318 232 324 292" fill="none" strokeWidth={6} opacity=".5" />
      <path d="M-250 760L-262 380Q-300 260 -262 170L230 150Q330 250 306 420L300 760Z" fill={S} />
      <path d="M-250 760L-262 380Q-300 260 -262 170L-190 168Q-220 300 -186 420L-180 760Z" fill={D} stroke="none" opacity=".55" />
      {/* folded fingers */}
      {[[-272, 116], [-150, 124], [-22, 130]].map(([x, w], i) => (
        <g key={i}>
          <path d={`M${x} 300V${120 - i * 14}Q${x} ${52 - i * 14} ${x + w / 2} ${52 - i * 14}Q${x + w} ${52 - i * 14} ${x + w} ${120 - i * 14}V300Q${x + w / 2} 338 ${x} 300Z`} fill={S} />
          <path d={`M${x + 18} ${140 - i * 14}Q${x + w / 2} ${118 - i * 14} ${x + w - 18} ${140 - i * 14}`} fill="none" strokeWidth={6} opacity=".6" />
        </g>
      ))}
      {/* the pointing finger */}
      <path d="M100 340V-300Q100 -386 172 -386Q244 -386 244 -300V340Z" fill={S} stroke="none" />
      <path d="M100 330V-300Q100 -386 172 -386Q244 -386 244 -300V310" fill="none" />
      <path d="M100 330V-300Q100 -350 124 -372Q134 -100 140 340Z" fill={D} stroke="none" opacity=".5" />
      <path d="M118 -60Q172 -40 226 -60M118 -42Q172 -22 226 -42M116 180Q172 204 228 180" fill="none" strokeWidth={6} opacity=".55" />
      <path d="M124 -262Q122 -362 172 -362Q222 -362 220 -262Q218 -226 172 -224Q126 -226 124 -262Z" fill="#f3c3a4" strokeWidth={7} />
      <path d="M140 -280Q142 -342 166 -346" fill="none" stroke="#fff" strokeWidth={9} opacity=".7" />
      {/* ink: from the top of the nail to the first joint */}
      {p > 0 && (
        <g>
          <clipPath id="inkc"><rect x={100} y={-370} width={150} height={Math.max(0, 300 * p)} /></clipPath>
          <path clipPath="url(#inkc)" d="M160 -352Q176 -360 188 -350Q194 -250 190 -160Q192 -110 184 -78Q172 -66 162 -80Q156 -200 160 -352Z" fill="#33204f" stroke="none" />
          <path clipPath="url(#inkc)" d="M168 -340Q166 -230 170 -110" fill="none" stroke="#9a86d8" strokeWidth={7} opacity={0.35 + 0.5 * wet} />
        </g>
      )}
    </g>
  );
};
/** a wooden sign on posts */
export const Board: React.FC<{x: number; y: number; w: number; h?: number; k?: number; s?: number; children: string; c?: string}> = ({x, y, w, h = 90, k = 1, s = 48, children, c = 'url(#pCream)'}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round">
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="url(#pWood)" />
    <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={8} fill={c} strokeWidth={4} />
    <g stroke="none"><Txt x={0} y={s * 0.36} s={s} c={NAVY}>{children}</Txt></g>
  </g>
);

/** the mountain goat, who is never impressed. ph makes it walk */
export const Goat: React.FC<{t: number; x: number; y: number; s?: number; ph?: number; flip?: boolean; look?: number; a?: number; up?: number}> = ({t, x, y, s = 1, ph, flip, look = 0, a = 0, up = 0}) => {
  const st = {stroke: OUT, strokeWidth: 5.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    leg = (X: number, q: number, back?: boolean) => {
      const g = ph === undefined ? 0 : Math.cos(ph + q) * 30,
        l = ph === undefined ? 0 : Math.max(0, -Math.sin(ph + q)) * 16;
      return (
        <g>
          <path d={`M${X} -84L${X + g * 0.4 + 5} ${-44 - l * 0.5}L${X + g} ${-8 - l}`} fill="none" {...st} strokeWidth={24} />
          <path d={`M${X} -84L${X + g * 0.4 + 5} ${-44 - l * 0.5}L${X + g} ${-8 - l}`} fill="none" {...st} stroke={back ? '#cbb795' : '#efe2c8'} strokeWidth={14} />
          <path d={`M${X + g - 11} ${-l}V${-14 - l}H${X + g + 11}L${X + g + 15} ${-l}Z`} fill="#4a3426" {...st} strokeWidth={4} />
        </g>
      );
    },
    chew = sn(t, 0.55) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse rx={96} ry={11} fill="#1c0f0a" opacity=".3" />
      <g transform={`translate(0 ${-up}) rotate(${a})`}>
        {leg(-50, 0.4, true)}
        {leg(46, 3.5, true)}
        <path d={`M-84 -138Q-110 -150 ${-108 + sn(t, 0.7) * 6} -172Q-92 -168 -76 -152Z`} fill="#fffaf0" {...st} />
        <path d="M-88 -92Q-98 -152 -50 -156Q10 -166 52 -154Q84 -150 82 -112Q80 -70 40 -68Q-20 -56 -58 -66Q-84 -70 -88 -92Z" fill="#fffaf0" {...st} />
        <path d="M-82 -86Q-60 -120 -20 -96T44 -90T78 -92Q70 -70 40 -68Q-20 -56 -58 -66Q-80 -70 -82 -86Z" fill="#d9c7a4" opacity=".8" />
        <path d="M-40 -154Q-52 -120 -22 -116Q12 -118 6 -158Z" fill="#b88758" />
        {leg(-66, 3.5)}
        {leg(62, 0.4)}
        <g transform={`translate(74 -140) rotate(${look})`}>
          <path d="M-22 20Q-18 -40 8 -66L46 -40Q40 0 14 30Z" fill="#fffaf0" {...st} />
          <path d="M14 -78Q-10 -120 -46 -112Q-24 -100 -8 -66Z" fill="#8b7a63" {...st} />
          <path d="M6 -62Q-22 -60 -34 -40Q-10 -34 12 -46Z" fill="#e8d3b4" {...st} strokeWidth={4.5} />
          <path d={`M2 -78Q30 -92 52 -72L92 ${-44 + chew * 0.4}Q100 -28 84 ${-20 + chew}Q60 ${-12 + chew} 40 -22Q8 -30 2 -78Z`} fill="#fffaf0" {...st} />
          <path d="M24 -84Q12 -122 -18 -126Q4 -106 10 -76Z" fill="#a08c70" {...st} />
          <path d={`M58 ${-14 + chew}Q60 ${14 + chew} 50 ${24 + chew}Q42 ${4 + chew} 44 ${-18 + chew}Z`} fill="#efe2c8" {...st} strokeWidth={4.5} />
          <ellipse cx={42} cy={-60} rx={9} ry={blink(t, 0.7) > 0.5 ? 1.5 : 10} fill="#fff" {...st} strokeWidth={4} />
          <ellipse cx={45} cy={-59} rx={4.4} ry={blink(t, 0.7) > 0.5 ? 1 : 3} fill={OUT} />
          <path d={`M84 ${-26 + chew}Q72 ${-22 + chew} 62 ${-28 + chew}M90 -40h.5`} fill="none" {...st} strokeWidth={5} />
          <path d={`M88 ${-24 + chew}q18 -4 26 ${-14 + chew * 2}M92 ${-24 + chew}q16 8 24 ${2 - chew}`} fill="none" stroke="#7f9a45" strokeWidth={6} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};
/** the frame that the box rides in, on the porter's back: goes in <Person behind> */
export const Carry: React.FC<{t: number; feel?: Feel; lx?: number; ly?: number; jolt?: number; L?: P; R?: P; empty?: boolean; gl?: boolean; gr?: boolean; a?: number}> = ({t, feel = 'smile', lx = 0, ly = 0, jolt = 0, L, R, empty, gl, gr, a = 0}) => (
  <g>
    <path d="M-620 -850H-150M-600 -850V-1480M-190 -850V-1480M-600 -1480H-190" stroke={OUT} strokeWidth={42} strokeLinecap="round" fill="none" />
    <path d="M-620 -850H-150M-600 -850V-1480M-190 -850V-1480M-600 -1480H-190" stroke="#a87343" strokeWidth={26} strokeLinecap="round" fill="none" />
    {!empty && <Box t={t} x={-400} y={-868 - jolt} s={1.72} feel={feel} lx={lx} ly={ly} shadow={false} L={L} R={R} gl={gl} gr={gr} a={a} />}
  </g>
);
/** a big rucksack with a rolled poster and a folding chair, for the tall one */
export const Rucksack: React.FC = () => (
  <g stroke={OUT} strokeWidth={8} strokeLinejoin="round">
    <rect x={-360} y={-1730} width={60} height={560} rx={30} fill="#fff3d6" transform="rotate(-9 -330 -1300)" />
    <rect x={-300} y={-1660} width={54} height={500} rx={27} fill="#ee7a60" transform="rotate(4 -270 -1300)" />
    <path d="M-440 -1360Q-440 -1470 -320 -1470H-60V-860H-340Q-440 -860 -440 -960Z" fill="#7d8f57" />
    <path d="M-440 -1300H-60" />
    <rect x={-410} y={-1140} width={170} height={190} rx={24} fill="#96a86c" />
    <path d="M-410 -1080H-240" />
    <rect x={-450} y={-860} width={390} height={76} rx={38} fill="#c5728a" />
  </g>
);
/** the inked-finger crowd: rows of people filling a street. dir = which way each row strolls */
export const Crowd: React.FC<{t: number; rows: {y: number; gh: number; gap: number; v: number; seed: number}[]; cheer?: (x: number) => number; dots?: number; x0?: number; x1?: number}> = ({t, rows, cheer, dots = 0, x0 = -200, x1 = 2120}) => (
  <g>
    {rows.map((r, w) => {
      const off = t * r.v,
        i0 = Math.floor((x0 - off) / r.gap);
      return (
        <g key={w}>
          {[...Array(Math.ceil((x1 - x0) / r.gap) + 1)].map((_, j) => {
            const i = i0 + j,
              x = i * r.gap + off,
              q = (((i * 3 + r.seed) % TOWN.length) + TOWN.length) % TOWN.length,
              c = cheer ? cheer(x) : 0,
              hop = c > 0 ? Math.abs(Math.sin(t * 6.5 + rnd(i) * 3)) * 46 * c * (r.gh / 500) : 0,
              k = r.gh / RULER,
              look = TOWN[q];
            return (
              <g key={i}>
                <Person t={t} x={x} y={r.y} gh={r.gh * (0.93 + 0.12 * rnd(i * 3.1))} look={look} ph={c > 0.3 || !r.v ? undefined : steps(t * Math.abs(r.v), r.gh) + i} flip={r.v < 0} up={look.chair ? hop * 0.2 : hop} mood={c > 0.3 ? 'laugh' : rnd(i * 5) > 0.5 ? 'happy2' : 'calm'} seed={i} R={c > 0.1 ? [330 + sn(t, 0.7, rnd(i)) * 40, -1940] : undefined} hr={c > 0.1 ? 'point' : 'fist'} />
                {dots > 0 && <Dot t={t} x={x} y={r.y - hop - 2160 * k - sn(t, 2, rnd(i)) * 5} r={dots * r.gh * 0.06} feel={r.gh > 420 ? 'joy' : null} seed={i} />}
              </g>
            );
          })}
        </g>
      );
    })}
  </g>
);
