// The cast, props and sets of this film. People and places are painted (pictures.json); every plant, letter and cell is drawn here so it can act.
import React from 'react';
import {Clouds, Eye, Layer, Motes, Pic, Place, Spark, Txt, back, blink, cl, eio, fontFamily, hOf, makePeople, mix, pr, rnd, sc, sn, type Mood, type P, type Person, type View} from '@kit';

export const PLUM = '#33204a', // the dark outline of violet things
  GREEN = '#1f4d2e', // and of green things
  WARM = '#5a3218', // and of warm things
  VIOLET = '#8a3fd1',
  SKY = '#3fb2ea',
  CORAL = '#ff7a62',
  RED = '#e23b3b',
  GO = '#1f9d63';

/* ---- people ---- */
const her = {skin: '#d9985f', brow: '#17202b', size: 0.76, lips: '#b3392f'},
  him = {skin: '#d2965f', brow: '#3b3b3f', size: 0.82, lips: '#8a4334'};
const PEOPLE = {
  sellproud: {face: [384, 166, 23], ...her, size: 0.8},
  selllens: {face: [497, 168, 16], ...her},
  sellcall: {face: [176, 172, 21], ...her, tilt: -7},
  sellthink: {face: [181, 164, 23], ...her, tilt: -4, mouth: false},
  sellcarry: {face: [361, 147, 14], ...her},
  sellwork: {face: [354, 164, 20], ...her, tilt: 7},
  sellpoint: {face: [296, 148, 20], ...her, tilt: -2},
  sellbow: {face: [170, 172, 20], ...her, tilt: -4},
  manphone: {face: [240, 112, 23], ...him},
  manjoy: {face: [373, 122, 25], ...him},
} satisfies Record<string, Person>;
type Who = keyof typeof PEOPLE;
const K = makePeople(PEOPLE as Record<Who, Person>, 'sellproud');
export const at = K.at;
/** a face seen from the side: one eye, one brow, half a mouth. [eye x, eye y, mouth x, mouth y] in picture pixels */
const SIDE: Partial<Record<Who, [number, number, number, number]>> = {sellcarry: [363, 146, 372, 196], selllens: [500, 168, 490, 221]};
type Body = {t: number; id: Who; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; shut?: number; flip?: boolean; seed?: number; shade?: number};
/** a person standing on y, with a soft shadow under the feet */
export const Kid: React.FC<Body> = ({shade = 0.26, ...p}) => {
  const {t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, shut = 0, flip, seed = 0.5} = p,
    side = SIDE[id],
    W = 1 / sc(id, 1),
    H = hOf(id, W),
    k = gh / 1318;
  const eye = Math.max(shut, blink(t, seed));
  return (
    <g>
      {shade > 0 && <ellipse cx={x + 10 * k} cy={y - 14 * k} rx={W * 0.42 * k + 40 * k} ry={26 * k} fill="#3b2a55" opacity={shade} />}
      {!side ? (
        <K.Kid {...p} />
      ) : (
        <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
          <Pic id={id} x={0} y={0} w={W} />
          <Eye x={side[0]} y={side[1]} r={10.5} ry={13} lx={0.5 + lx * 0.5} ly={ly * 0.7 + 0.1} lid={0.12} p={0.62} skin={her.skin} w="#fff" pc="#2a1a14" line="#17202b" closed={eye} happy={mood === 'laugh'} />
          {eye < 0.9 && <path d={`M${side[0] - 11} ${side[1] - 7}Q${side[0]} ${side[1] - 17} ${side[0] + 11} ${side[1] - 7}`} stroke="#17202b" strokeWidth={3.6} fill="none" strokeLinecap="round" />}
          <path d={`M${side[0] - 14} ${side[1] - 24 - (mood === 'shock' ? 8 : 0)}Q${side[0] + 2} ${side[1] - 36 - (mood === 'shock' ? 8 : 0)} ${side[0] + 15} ${side[1] - 25 + (mood === 'sly' ? 5 : 0)}`} stroke="#17202b" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d={`M${side[2] - 17} ${side[3] - (mood === 'worry' ? 0 : 5)}Q${side[2] - 7} ${side[3] + (mood === 'worry' ? -5 : 5)} ${side[2] + 3} ${side[3]}`} stroke={her.lips} strokeWidth={4.6} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/* ---- timing helpers ---- */
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** 1 for a moment around `a`, then gone: hops, flashes, knocks */
export const bump = (t: number, a: number, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));

const G: React.FC<{id: string; s: [number, string][]; v?: boolean}> = ({id, s, v}) => {
  const st = s.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />);
  return v ? <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">{st}</linearGradient> : <radialGradient id={id} cx=".38" cy=".28" r=".85">{st}</radialGradient>;
};
/** colours that shade everything; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <G id="hStV" v s={[[0, '#a45be8'], [0.55, '#8a3fd1'], [1, '#6a27b0']]} />
    <G id="hWgV" v s={[[0, '#a3308f'], [1, '#6f1668']]} />
    <G id="hStW" v s={[[0, '#ffffff'], [0.6, '#fbfcff'], [1, '#d9e0fa']]} />
    <G id="hWgW" v s={[[0, '#ffffff'], [1, '#cfd8f6']]} />
    <G id="hKeel" v s={[[0, '#fffdf2'], [1, '#dfe8c2']]} />
    <G id="hLeaf" v s={[[0, '#8fd06a'], [1, '#3f9450']]} />
    <G id="hStip" v s={[[0, '#a3dc7c'], [1, '#54a65a']]} />
    <G id="hPod" v s={[[0, '#a6dd78'], [1, '#4c9c4c']]} />
    <G id="hPot1" v s={[[0, '#8edcff'], [0.45, '#3fb2ea'], [1, '#1f7fc0']]} />
    <G id="hPot2" v s={[[0, '#ffb29f'], [0.45, '#ff7a62'], [1, '#d94a3b']]} />
    <G id="hPot0" v s={[[0, '#fffaf0'], [0.45, '#f1e3c8'], [1, '#cfb88e']]} />
    <G id="hSeed" s={[[0, '#d9cfae'], [0.5, '#a99a72'], [1, '#6f6245']]} />
    <G id="hPol" s={[[0, '#fff3a8'], [0.5, '#ffd24a'], [1, '#e79a12']]} />
    <G id="hEgg" s={[[0, '#fff4ea'], [0.55, '#ffcfb0'], [1, '#ef9470']]} />
    <G id="hLetV" v s={[[0, '#b06cf2'], [1, '#6f2bbd']]} />
    <G id="hLetW" v s={[[0, '#ffffff'], [1, '#e3e8fb']]} />
    <G id="hBrass" v s={[[0, '#fff0b0'], [0.5, '#e8b23c'], [1, '#a86d14']]} />
    <G id="hSteel" v s={[[0, '#ffffff'], [0.5, '#c3d2dc'], [1, '#8399a8']]} />
    <G id="hWood" v s={[[0, '#e9bd86'], [1, '#b87d42']]} />
    <G id="hSuit" v s={[[0, '#d99a5b'], [1, '#9b5f2c']]} />
    <G id="hStyle" v s={[[0, '#cdeb8e'], [1, '#6fb554']]} />
    <G id="hCard" v s={[[0, '#ffffff'], [1, '#f3ead8']]} />
    <radialGradient id="hSpot">
      <stop offset="0" stopColor="#fffbe0" stopOpacity=".95" />
      <stop offset="1" stopColor="#fff3b0" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/* ---- a face for drawn things ---- */
export const Mien: React.FC<{t: number; r: number; gap?: number; mood?: Mood; lx?: number; ly?: number; skin: string; ink: string; seed?: number; shut?: number}> = ({t, r, gap = 0.24, mood = 'calm', lx = 0, ly = 0, skin, ink, seed = 0, shut = 0}) => {
  const sh = mood === 'shock',
    sl = mood === 'sly',
    wo = mood === 'worry',
    so = mood === 'sour',
    la = mood === 'laugh',
    e = r * (sh ? 0.155 : 0.135),
    lid = sl ? 0.36 : so ? 0.5 : 0,
    closed = la ? 1 : Math.max(shut, blink(t, seed)),
    top = -r * 0.07 - e * (sh ? 2 : 1.75),
    inn = sl ? e * 0.2 : wo ? -e * 0.42 : 0;
  return (
    <g stroke="none">
      {[-1, 1].map((d) => (
        <g key={d}>
          {closed < 0.9 && <ellipse cx={d * r * gap} cy={-r * 0.07} rx={e * 1.17} ry={e * 1.32} fill={ink} />}
          <Eye x={d * r * gap} y={-r * 0.07} r={e} ry={e * 1.15} lx={lx} ly={ly} lid={lid} p={sh ? 0.36 : 0.56} skin={skin} w="#fff" pc={ink} line={ink} closed={closed} happy={la} />
          {lid > 0 && closed < 0.9 && <path d={`M${d * r * gap - e} ${-r * 0.07 - e * 1.15 + 2.3 * e * lid}h${2 * e}`} stroke={ink} strokeWidth={r * 0.032} />}
          {(sh || sl || wo) && <path d={`M${d * r * gap - e} ${top + d * inn}L${d * r * gap + e} ${top - d * inn}`} stroke={ink} strokeWidth={r * 0.045} strokeLinecap="round" />}
        </g>
      ))}
      {la || mood === 'happy2' ? (
        <path d={`M${-r * 0.16} ${r * 0.17}Q0 ${r * 0.23} ${r * 0.16} ${r * 0.17}Q${r * 0.14} ${r * 0.38} 0 ${r * 0.38}Q${-r * 0.14} ${r * 0.38} ${-r * 0.16} ${r * 0.17}Z`} fill="#8a1f3b" stroke={ink} strokeWidth={r * 0.03} strokeLinejoin="round" />
      ) : sh ? (
        <ellipse cy={r * 0.28} rx={r * 0.065} ry={r * 0.09} fill={ink} />
      ) : (
        <path d={`M${-r * 0.12} ${r * (wo ? 0.3 : so ? 0.25 : 0.2)}Q0 ${r * (wo ? 0.19 : so ? 0.25 : 0.31)} ${r * 0.12} ${r * (wo ? 0.3 : so ? 0.25 : sl ? 0.15 : 0.2)}`} stroke={ink} strokeWidth={r * 0.042} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
/** an arm with a glove */
export const Arm: React.FC<{a: P; b: P; bend?: number; w?: number; c?: string; ink?: string}> = ({a, b, bend = 20, w = 13, c = '#fff', ink = PLUM}) => {
  const mx = (a[0] + b[0]) / 2,
    my = (a[1] + b[1]) / 2,
    D = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
    cx = mx - ((b[1] - a[1]) / D) * bend,
    cy = my + ((b[0] - a[0]) / D) * bend;
  return (
    <g strokeLinecap="round">
      <path d={`M${a[0]} ${a[1]}Q${cx} ${cy} ${b[0]} ${b[1]}`} stroke={ink} strokeWidth={w} fill="none" />
      <path d={`M${a[0]} ${a[1]}Q${cx} ${cy} ${b[0]} ${b[1]}`} stroke={c} strokeWidth={w * 0.48} fill="none" />
      <circle cx={b[0]} cy={b[1]} r={w * 1.1} fill="#fff" stroke={ink} strokeWidth={w * 0.3} />
    </g>
  );
};

/* ---- the pea flower ---- */
export type Colour = 'V' | 'v'; // V violet, v white
const STANDARD = 'M0 66C-34 68 -112 44 -116 -14C-119 -70 -66 -102 -24 -94Q-8 -91 0 -78Q8 -91 24 -94C66 -102 119 -70 116 -14C112 44 34 68 0 66Z';
const WING = 'M4 34C-20 26 -62 40 -62 74C-62 104 -30 116 -10 104C6 94 8 54 4 34Z';
export type FlowerP = {
  t: number; x?: number; y?: number; s?: number; a?: number; k?: Colour;
  /** 0 a closed bud, 1 fully open */ open?: number;
  mood?: Mood; lx?: number; ly?: number; shut?: number; seed?: number; face?: boolean;
  /** a small flower far away: fewer lines */ mini?: boolean;
  /** a party mask over the eyes: 1 on; between 1 and 0 it falls */ mask?: number;
  halo?: number; children?: any;
};
export const Calyx: React.FC<{s?: number}> = ({s = 1}) => (
  <path transform={`scale(${s})`} d="M-30 74L-66 40L-34 50L-30 20L-8 44L0 10L8 44L30 20L34 50L66 40L30 74Q16 104 0 108Q-16 104 -30 74Z" fill="url(#hLeaf)" stroke={GREEN} strokeWidth={4.5} strokeLinejoin="round" />
);
export const Flower: React.FC<FlowerP> = ({t, x = 0, y = 0, s = 1, a = 0, k = 'V', open = 1, mood = 'calm', lx = 0, ly = 0, shut = 0, seed = 0, face = true, mini, mask = 0, halo = 0, children}) => {
  if (s <= 0) return null;
  const w = k === 'v',
    ink = w ? '#5d6690' : PLUM,
    st = w ? 'url(#hStW)' : 'url(#hStV)',
    wg = w ? 'url(#hWgW)' : 'url(#hWgV)',
    q = cl((open - 0.35) / 0.65),
    sw = mini ? 6 : 5;
  if (open < 0.35)
    return (
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (0.62 + open * 0.8)})`} strokeLinejoin="round">
        <path d="M0 92C-40 80 -46 10 -14 -40Q-4 -56 8 -58Q34 -30 38 20C40 60 24 88 0 92Z" fill={st} stroke={ink} strokeWidth={sw} />
        <path d="M8 -58Q-10 10 -2 84" stroke={ink} strokeWidth={3} fill="none" opacity={0.5} />
        <path d="M-36 40L-42 -4L-18 26L0 -14L18 26L44 0L38 44Q34 104 0 108Q-34 104 -36 40Z" fill="url(#hLeaf)" stroke={GREEN} strokeWidth={sw} />
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <g transform={`translate(0 60) scale(${mix(0.3, 1, q)} ${mix(0.75, 1, q)}) translate(0 -60)`}>
        <g transform="translate(0 20)">
          <Calyx s={0.94} />
        </g>
        <path d={STANDARD} fill={st} stroke={ink} strokeWidth={sw} />
        {!mini && (
          <g fill="none" stroke={w ? '#b9cfa6' : '#5c1f9c'} strokeWidth={2.4} strokeLinecap="round" opacity={w ? 0.75 : 0.5}>
            <path d="M0 -76Q-3 -40 0 40" strokeWidth={3} />
            {[-1, 1].map((d) => (
              <g key={d}>
                <path d={`M${d * 14} 50Q${d * 40} 10 ${d * 34} -66`} />
                <path d={`M${d * 20} 52Q${d * 74} 20 ${d * 78} -52`} />
                <path d={`M${d * 24} 54Q${d * 80} 40 ${d * 100} -8`} />
              </g>
            ))}
          </g>
        )}
        <path d="M-74 -62Q-92 -48 -96 -22" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={w ? 0.95 : 0.35} />
        {/* the keel, a small closed boat between the wings */}
        <path d="M-20 60Q-22 106 0 122Q22 106 20 60Z" fill="url(#hKeel)" stroke={ink} strokeWidth={sw - 1} />
        <path d={WING} fill={wg} stroke={ink} strokeWidth={sw} />
        <path d={WING} fill={wg} stroke={ink} strokeWidth={sw} transform="scale(-1 1)" />
        {!mini && [-1, 1].map((d) => <path key={d} d={`M${d * 8} 46Q${d * 34} 60 ${d * 38} 92`} stroke={w ? '#b9cfa6' : '#d85fc0'} strokeWidth={2.6} fill="none" opacity={0.7} strokeLinecap="round" />)}
      </g>
      {mask > 0.98 && <Mask x={0} y={-30} s={1.02} />}
      {face && q > 0.6 && (
        <g transform="translate(0 -24)">
          {mini ? (
            <g>
              {[-30, 30].map((d) => (blink(t, seed) > 0.6 || mood === 'laugh' ? <path key={d} d={`M${d - 12} 2q12 -14 24 0`} stroke={w ? PLUM : '#fff'} strokeWidth={6} fill="none" /> : (
                <g key={d}>
                  <ellipse cx={d} rx={16} ry={19} fill="#fff" stroke={w ? PLUM : 'none'} strokeWidth={4} />
                  <circle cx={d + lx * 6} cy={2 + ly * 6} r={9} fill={PLUM} />
                </g>
              )))}
              <path d={mood === 'worry' || mood === 'shock' ? 'M-10 38Q0 28 10 38' : 'M-12 32Q0 44 12 32'} stroke={w ? PLUM : '#fff'} strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>
          ) : (
            <Mien t={t} r={112} gap={0.27} mood={mood} lx={lx} ly={ly} shut={shut} seed={seed} skin={w ? '#f4f6ff' : '#8a3fd1'} ink={w ? '#2f3558' : '#241038'} />
          )}
        </g>
      )}
      {mask > 0 && mask <= 0.98 && <Mask x={(1 - mask) * 60} y={-30 + (1 - mask) ** 2 * 420} s={1.02} a={(1 - mask) * 110} />}
      {halo > 0 && (
        <g transform={`translate(0 ${-128 + sn(t, 2.1, seed) * 3})`} opacity={halo}>
          <path d="M20 4Q64 26 58 96" stroke="#8c97a6" strokeWidth={4} fill="none" />
          <ellipse rx={56} ry={15} fill="none" stroke={WARM} strokeWidth={15} />
          <ellipse rx={56} ry={15} fill="none" stroke="#ffd84a" strokeWidth={9} />
        </g>
      )}
      {children}
    </g>
  );
};
/** a violet party mask with a gold edge */
export const Mask: React.FC<{x: number; y: number; s?: number; a?: number; stick?: boolean}> = ({x, y, s = 1, a = 0, stick}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {stick && <path d="M74 14L96 150" stroke="url(#hBrass)" strokeWidth={9} strokeLinecap="round" />}
    <path d="M58 -30Q92 -86 74 -112Q48 -86 44 -34Z" fill="#ffd84a" stroke={WARM} strokeWidth={3.5} />
    <path d="M44 -30Q58 -86 34 -106Q22 -74 30 -28Z" fill="#ff9db8" stroke={WARM} strokeWidth={3.5} />
    <path fillRule="evenodd" d="M0 -22Q-40 -50 -92 -40Q-92 14 -56 30Q-20 36 0 10Q20 36 56 30Q92 14 92 -40Q40 -50 0 -22ZM-31 -18A20 19 0 1 0 -30.9 -18ZM31 -18A20 19 0 1 0 31.1 -18Z" fill="#4b1d86" stroke="#ffcf4a" strokeWidth={6} />
    {[-72, 72].map((d) => <circle key={d} cx={d} cy={-22} r={5} fill="#ffe9a0" />)}
  </g>
);

/* ---- the pea plant ---- */
/** one leaf, drawn along +x: a pair of big stipules, two pairs of leaflets, branched tendrils */
export const Leaf: React.FC<{t: number; s?: number; seed?: number; simple?: boolean}> = ({t, s = 1, seed = 0, simple}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0H128" stroke={GREEN} strokeWidth={9} />
    <path d="M0 0H128" stroke="#6fbf5c" strokeWidth={4} />
    <g fill="none" stroke={GREEN} strokeWidth={4}>
      <path d={`M128 0Q160 ${-4 + sn(t, 3.7, seed) * 4} 176 -22Q184 -38 172 -42Q162 -40 168 -30`} />
      <path d={`M136 0Q162 14 184 ${8 + sn(t, 3.1, seed) * 4}Q198 4 194 -6`} />
      {!simple && <path d="M130 2Q146 22 164 26Q176 28 174 18" />}
    </g>
    {[46, 98].map((q) => [-1, 1].map((d) => (
      <g key={q + d} transform={`translate(${q} 0) rotate(${d * 62 + sn(t, 3.3, seed + q) * 3})`}>
        <path d="M0 0Q12 -22 38 -21Q60 -12 62 0Q60 12 38 21Q12 22 0 0Z" fill="url(#hLeaf)" stroke={GREEN} strokeWidth={4} />
        {!simple && <path d="M6 0H50" stroke={GREEN} strokeWidth={2} opacity={0.5} />}
      </g>
    )))}
  </g>
);
/** two half-heart stipules holding the stem, larger than a leaflet, and the violet ring of a violet-flowered plant */
const Node: React.FC<{x: number; y: number; k: Colour; s?: number}> = ({x, y, k, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <path key={d} transform={`scale(${d} 1)`} d="M2 14C10 30 44 34 58 6C70 -18 62 -44 50 -58C46 -34 30 -14 2 -8Z" fill="url(#hStip)" stroke={GREEN} strokeWidth={4} />
    ))}
    {k === 'V' && <path d="M-11 -4Q0 5 11 -4" stroke="#a03bd0" strokeWidth={8} fill="none" strokeLinecap="round" />}
  </g>
);
/** pot: 1 the sky-blue pot of suspect 1, 2 the coral pot of suspect 2, 0 a plain one. n = show the number (0 to 1) */
export const Pot: React.FC<{x?: number; y?: number; s?: number; pot: 0 | 1 | 2; n?: number}> = ({x = 0, y = 0, s = 1, pot, n = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={14} cy={2} rx={92} ry={13} fill="#3b2a55" opacity={0.24} />
    <path d="M-76 -112L-58 -6Q-56 2 -46 2H46Q56 2 58 -6L76 -112Z" fill={`url(#hPot${pot})`} stroke={pot === 1 ? '#12496f' : pot === 2 ? '#7d2219' : WARM} strokeWidth={5} />
    <rect x={-88} y={-136} width={176} height={34} rx={10} fill={`url(#hPot${pot})`} stroke={pot === 1 ? '#12496f' : pot === 2 ? '#7d2219' : WARM} strokeWidth={5} />
    <path d="M-60 -92L-50 -30" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.45} />
    {pot > 0 && n > 0 && (
      <g transform={`translate(0 -50) scale(${n})`}>
        <circle r={35} fill="#fff" stroke={pot === 1 ? '#12496f' : '#7d2219'} strokeWidth={5} />
        <text textAnchor="middle" y={18} fontFamily={fontFamily} fontWeight={800} fontSize={52} fill={pot === 1 ? '#12496f' : '#7d2219'}>{pot}</text>
      </g>
    )}
  </g>
);
export type PlantP = {
  t: number; x: number; y: number; s?: number; k?: Colour; pot?: 0 | 1 | 2 | null; n?: number; a?: number; sq?: number; seed?: number;
  /** how high the two leaves are lifted, in degrees above level */ la?: number; ra?: number;
  /** 0 to 1: how far it has grown */ grow?: number;
  fl?: Partial<FlowerP>; /** pods instead of a second bud */ pods?: number; children?: any; front?: any;
};
/** where the flower's face is, measured from the foot of the pot, at size 1 */
export const FACE: P = [14, -452];
export const Plant: React.FC<PlantP> = ({t, x, y, s = 1, k = 'V', pot = 0, n = 1, a = 0, sq = 0, seed = 0, la = -14, ra = -8, grow = 1, fl, pods = 0, children, front}) => {
  const sway = sn(t, 4.1, seed) * 1.3 + a,
    base = pot === null ? 0 : -122;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.12)})`}>
      {pot !== null && <ellipse cx={0} cy={-126} rx={76} ry={9} fill="#5b3a22" />}
      <g transform={`translate(0 ${base}) rotate(${sway}) scale(${grow})`}>
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* the stem goes on past the flower: a pea never flowers at its tip */}
          <path d="M0 4C12 -100 -24 -170 -12 -250S24 -400 -40 -486" stroke={GREEN} strokeWidth={17} fill="none" />
          <path d="M0 4C12 -100 -24 -170 -12 -250S24 -400 -40 -486" stroke="#7cc65f" strokeWidth={9} fill="none" />
          <g transform="translate(-38 -480) rotate(-118)">
            <Leaf t={t} s={0.62} seed={seed + 3} simple />
          </g>
          <g transform="translate(-24 -462) rotate(-24)">
            <Leaf t={t} s={0.5} seed={seed + 5} simple />
          </g>
        </g>
        <g transform={`translate(0 -92) scale(-1 1) rotate(${-la})`}><Leaf t={t} seed={seed} /></g>
        <Node x={0} y={-88} k={k} />
        <g transform={`translate(-10 -186) rotate(${-ra})`}><Leaf t={t} seed={seed + 1} /></g>
        {/* the flower stalk, out of the angle between leaf and stem */}
        <path d="M-10 -190Q40 -196 38 -234Q34 -250 18 -254" stroke={GREEN} strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d="M-10 -190Q40 -196 38 -234Q34 -250 18 -254" stroke="#8fd06a" strokeWidth={6} fill="none" strokeLinecap="round" />
        <Node x={-10} y={-184} k={k} s={0.9} />
        {pods > 0 && <Pod x={-14} y={-196} s={0.62 * pods} a={118} />}
        {pods > 0 && <Pod x={22} y={-240} s={0.6 * pods} a={62} />}
        <Flower t={t} seed={seed} k={k} x={FACE[0]} y={FACE[1] + 122} s={0.92} {...fl} />
        {children}
      </g>
      {pot !== null && <Pot pot={pot} n={n} />}
      {front}
    </g>
  );
};
/** a closed pod lying along +x, the dry calyx still on its foot; open = split to show one row of seeds */
export const Pod: React.FC<{x: number; y: number; s?: number; a?: number; open?: number; n?: number}> = ({x, y, s = 1, a = 0, open = 0, n = 5}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-4 0L-20 -16L-6 -10L4 -22L10 -8L20 0L10 8L4 22L-6 10L-20 16Z" fill="#c9a765" stroke={WARM} strokeWidth={3} />
    <path d="M6 -4C40 -40 170 -40 214 2Q222 8 212 8C170 38 40 34 6 -4Z" fill="url(#hPod)" stroke={GREEN} strokeWidth={5} />
    {open > 0 && (
      <g opacity={open}>
        <path d="M22 -2C50 -26 164 -26 200 3C162 26 50 24 22 -2Z" fill="#e4f7bd" stroke={GREEN} strokeWidth={3} />
        {[...Array(n)].map((_, i) => <g key={i}><path d={`M${mix(48, 172, i / (n - 1))} -18v10`} stroke={GREEN} strokeWidth={3} /><circle cx={mix(48, 172, i / (n - 1))} cy={2} r={12} fill="url(#hSeed)" stroke={WARM} strokeWidth={3} /></g>)}
      </g>
    )}
    <path d="M30 -16C70 -30 130 -30 170 -18" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.4} />
  </g>
);
export const Seed: React.FC<{x: number; y: number; r?: number; a?: number}> = ({x, y, r = 13, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 13})`}>
    <circle r={13} fill="url(#hSeed)" stroke={WARM} strokeWidth={2.6} />
    <ellipse cx={5} cy={3} rx={2} ry={4} fill="#4d4128" />
    <circle cx={-4.5} cy={-5} r={3} fill="#fff" opacity={0.65} />
  </g>
);
/** a child plant: a small pot, a stem, two leaves, and one flower from the side of the stem. y = its foot. s 1 is about 100 high */
export const Child: React.FC<{t: number; x: number; y: number; s?: number; k?: Colour; open?: number; grow?: number; pot?: 0 | 1 | 2 | null; seed?: number; mood?: Mood; lx?: number; ly?: number; fs?: number}> = ({t, x, y, s = 1, k = 'V', open = 1, grow = 1, pot = 0, seed = 0, mood = 'calm', lx = 0, ly = 0, fs = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {grow > 0 && (
      <g transform={`translate(0 ${pot === null ? 0 : -24}) rotate(${sn(t, 3.6, rnd(seed)) * 3}) scale(${grow})`}>
        <path d="M0 0C5 -24 -8 -46 -4 -66S6 -98 -14 -112" stroke={GREEN} strokeWidth={5} fill="none" />
        <path d="M-14 -112q-12 -6 -10 -16q6 -5 9 3M-14 -112q6 -12 15 -9" stroke={GREEN} strokeWidth={2.4} fill="none" />
        {[[-1, -20], [1, -32]].map(([d, q]) => (
          <g key={d} transform={`translate(0 ${q}) scale(${d} 1) rotate(-14)`}>
            <path d="M0 0H26q10 0 13 -7" stroke={GREEN} strokeWidth={2.4} fill="none" />
            <ellipse cx={15} cy={-7} rx={10} ry={6} fill="url(#hLeaf)" stroke={GREEN} strokeWidth={2} transform="rotate(-24 15 -7)" />
            <ellipse cx={17} cy={7} rx={10} ry={6} fill="url(#hLeaf)" stroke={GREEN} strokeWidth={2} transform="rotate(24 17 7)" />
            <path d="M0 5Q14 8 15 -8Q8 -9 0 -4Z" fill="url(#hStip)" stroke={GREEN} strokeWidth={2} />
          </g>
        ))}
        <path d="M-1 -34Q13 -36 8 -50" stroke={GREEN} strokeWidth={3.4} fill="none" />
        {open >= 0 && <Flower t={t} x={3} y={-74} s={0.27 * fs} k={k} open={open} mini seed={rnd(seed) * 2} mood={mood} lx={lx} ly={ly} />}
      </g>
    )}
    {pot !== null && (
      <g stroke={pot === 1 ? '#12496f' : pot === 2 ? '#7d2219' : WARM} strokeWidth={2.4}>
        <path d="M-17 -24L-13 0H13L17 -24Z" fill={`url(#hPot${pot})`} />
        <rect x={-20} y={-30} width={40} height={9} rx={3} fill={`url(#hPot${pot})`} />
      </g>
    )}
  </g>
);

/* ---- the two alleles: a letter as a small person ---- */
/** just the letter, no face: used in cells, boxes and lists. s 1 is about 100 high for V */
export const Glyph: React.FC<{k: Colour; x?: number; y?: number; s?: number; o?: number}> = ({k, x = 0, y = 0, s = 1, o = 1}) => {
  const q = k === 'V' ? s : s * 0.72;
  return (
    <g transform={`translate(${x} ${y + (k === 'v' ? s * 12 : 0)}) scale(${q})`} opacity={o} fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d="M-32 -36L0 34L32 -36" stroke={k === 'V' ? '#ffffff' : '#4a3a78'} strokeWidth={k === 'V' ? 40 : 38} />
      <path d="M-32 -36L0 34L32 -36" stroke={k === 'V' ? '#7a30c8' : '#ffffff'} strokeWidth={k === 'V' ? 26 : 22} />
    </g>
  );
};
export type AlP = {
  t: number; x: number; y: number; s?: number; k: Colour; mood?: Mood; lx?: number; ly?: number; shut?: number; a?: number; sq?: number; o?: number; flip?: boolean;
  /** hands, in the letter's own coordinates (0,0 between the feet) */ hl?: P; hr?: P; go?: number; seed?: number; children?: any; behind?: any;
};
/** V about 215 high at size 1; v is the same person, two thirds as tall */
export const Al: React.FC<AlP> = ({t, x, y, s = 1, k, mood = 'calm', lx = 0, ly = 0, shut, a = 0, sq = 0, o = 1, flip, hl, hr, go = 0, seed = 0, children, behind}) => {
  if (s <= 0 || o <= 0) return null;
  const big = k === 'V',
    z = big ? s : s * 0.7,
    ink = big ? PLUM : '#4a3a78',
    ph = t * 2.3 * Math.PI * 2 + seed,
    step = (d: number): P => [d * 24 + Math.sin(ph + (d > 0 ? Math.PI : 0)) * 20 * go, -Math.max(0, Math.cos(ph + (d > 0 ? Math.PI : 0))) * 14 * go],
    bob = Math.abs(Math.sin(ph)) * 7 * go + (1 - go) * (sn(t, 2.3, seed) + 1) * 2,
    HL = hl || [-78, -52 + sn(t, 2.3, seed) * 4],
    HR = hr || [78, -52 - sn(t, 2.3, seed) * 4];
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${z * (1 + sq * 0.16) * (flip ? -1 : 1)} ${z * (1 - sq * 0.18)})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={6} cy={3} rx={58} ry={9} fill="#3b2a55" opacity={0.25} />
      {behind}
      {[-1, 1].map((d) => {
        const f = step(d);
        return (
          <g key={d}>
            <path d={`M${d * 12} -40L${f[0]} ${f[1] - 8}`} stroke={ink} strokeWidth={12} />
            <ellipse cx={f[0] + 6} cy={f[1] - 6} rx={20} ry={10} fill={big ? '#ffd84a' : '#7fa8e8'} stroke={ink} strokeWidth={4} />
          </g>
        );
      })}
      <g transform={`translate(0 ${-bob})`}>
        <Arm a={[-46, -86]} b={HL} bend={14} ink={ink} c={big ? '#b06cf2' : '#fff'} />
        <path d="M-64 -184L0 -58L64 -184" stroke={ink} strokeWidth={78} fill="none" />
        <path d="M-64 -184L0 -58L64 -184" stroke={big ? '#8a3fd1' : '#ffffff'} strokeWidth={66} fill="none" />
        <path d="M-80 -196L-52 -142" stroke="#fff" strokeWidth={10} fill="none" opacity={big ? 0.45 : 0} />
        {!big && <path d="M14 -34Q40 -58 88 -166" stroke="#d3dbf6" strokeWidth={9} fill="none" />}
        <g transform="translate(0 -84)">
          <Mien t={t} r={96} gap={0.25} mood={mood} lx={flip ? -lx : lx} ly={ly} shut={shut} seed={seed} skin={big ? '#8a3fd1' : '#ffffff'} ink={big ? '#241038' : '#2f2558'} />
        </g>
        <Arm a={[46, -86]} b={HR} bend={-14} ink={ink} c={big ? '#b06cf2' : '#fff'} />
        {children}
      </g>
    </g>
  );
};

/* ---- cells ---- */
/** a pollen grain ('p', golden) or an egg cell ('e', peach, larger) with the one allele it carries */
export const Cell: React.FC<{t: number; x: number; y: number; r?: number; kind: 'p' | 'e'; k?: Colour | null; seed?: number; face?: boolean; a?: number; mood?: Mood; lx?: number}> = ({t, x, y, r = 50, kind, k, seed = 0, face, a = 0, mood = 'calm', lx = 0}) => {
  if (r <= 0) return null;
  const p = kind === 'p',
    ink = p ? '#8a5206' : '#9c4526',
    z = r / 50;
  return (
    <g transform={`translate(${x} ${y}) scale(${z})`}>
      <g transform={`rotate(${a})`}>
        <ellipse rx={p ? 54 : 52} ry={p ? 46 : 52} fill={p ? 'url(#hPol)' : 'url(#hEgg)'} stroke={ink} strokeWidth={4} />
        {p ? (
          <g fill="none" stroke="#c9820c" strokeWidth={3.4} strokeLinecap="round" opacity={0.75}>
            <path d="M-36 -26Q-50 0 -36 26M36 -26Q50 0 36 26M-20 -36Q0 -44 20 -36" />
          </g>
        ) : (
          <circle r={43} fill="none" stroke="#fff" strokeWidth={3} opacity={0.75} />
        )}
        <ellipse cx={-22} cy={-28} rx={11} ry={5} fill="#fff" opacity={0.8} transform="rotate(-30 -22 -28)" />
      </g>
      {k && <circle r={30} fill={p ? '#fff3c4' : '#ffe9dc'} stroke={ink} strokeWidth={2.5} />}
      {k && <Glyph k={k} s={0.42} y={1} />}
      {face && !k && <Mien t={t} r={62} gap={0.26} mood={mood} lx={lx} seed={seed} skin={p ? '#ffd24a' : '#ffcfb0'} ink={ink} />}
    </g>
  );
};

/* ---- props ---- */
/** a magnifying glass: whatever is inside `children` is drawn in a circle of radius r around 0,0 */
export const Lens: React.FC<{id: string; x: number; y: number; r: number; a?: number; children: any; bg?: string; handle?: number}> = ({id, x, y, r, a = 0, children, bg = '#e6f7ff', handle = 1.5}) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${a})`}>
      <rect x={-r * 0.12} y={r * 1.0} width={r * 0.24} height={r * 0.34} fill="url(#hBrass)" stroke={WARM} strokeWidth={r * 0.03} />
      <rect x={-r * 0.16} y={r * 1.3} width={r * 0.32} height={r * handle} rx={r * 0.13} fill="#7a3f22" stroke="#3a1a08" strokeWidth={r * 0.04} />
    </g>
    <clipPath id={id}><circle r={r} /></clipPath>
    <g clipPath={`url(#${id})`}>
      <rect x={-r} y={-r} width={2 * r} height={2 * r} fill={bg} />
      {children}
      <path d={`M${-r * 0.75} ${-r * 0.2}A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.1} ${-r * 0.8}`} stroke="#fff" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" opacity={0.75} />
    </g>
    <circle r={r * 1.04} fill="none" stroke={WARM} strokeWidth={r * 0.17} />
    <circle r={r * 1.04} fill="none" stroke="#f1bd4a" strokeWidth={r * 0.11} />
  </g>
);
/** the seed packet. The words arrive with w (0 to 1); seal = 1 adds the new gold seal */
export const Packet: React.FC<{t: number; x: number; y: number; s?: number; a?: number; w?: number; seal?: number}> = ({t, x, y, s = 1, a = 0, w = 1, seal = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-100 -150H100V146Q100 152 94 152H-94Q-100 152 -100 146Z" fill="url(#hCard)" stroke={PLUM} strokeWidth={6} />
    <path d="M-100 -150H100V-118H-100Z" fill="#8a3fd1" stroke={PLUM} strokeWidth={6} />
    {[-80, -48, -16, 16, 48, 80].map((q) => <path key={q} d={`M${q} -146v24`} stroke="#fff" strokeWidth={3} opacity={0.5} />)}
    <g transform={`translate(0 -72) scale(${w <= 0 ? 0 : mix(1.8, 1, cl(w))})`} opacity={cl(w * 2)}>
      <Txt x={0} y={10} s={40} c="#6a27b0">ALWAYS</Txt>
      <Txt x={0} y={52} s={40} c="#6a27b0">VIOLET</Txt>
    </g>
    <Flower t={t} x={0} y={62} s={0.52} mini seed={0.7} />
    {seal > 0 && (
      <g transform={`translate(72 116) scale(${seal}) rotate(-12)`}>
        <path d={[...Array(16)].map((_, i) => `${i ? 'L' : 'M'}${Math.cos((i * Math.PI) / 8) * (i % 2 ? 40 : 48)} ${Math.sin((i * Math.PI) / 8) * (i % 2 ? 40 : 48)}`).join('') + 'Z'} fill="#ffd23a" stroke={WARM} strokeWidth={4} />
        <path d="M-18 0L-5 15L20 -15" stroke={GO} strokeWidth={11} fill="none" strokeLinecap="round" />
      </g>
    )}
  </g>
);
/** a page or board with words */
export const Sheet: React.FC<{x: number; y: number; w: number; h: number; a?: number; s?: number; c?: string; edge?: string; children?: any}> = ({x, y, w, h, a = 0, s = 1, c = '#fffaf0', edge = PLUM, children}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={22} fill="#3b2a55" opacity={0.22} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill={c} stroke={edge} strokeWidth={6} />
      {children}
    </g>
  );
export const Suitcase: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#3a1a08" strokeWidth={5} strokeLinejoin="round">
    <path d="M-20 -78V-94Q-20 -102 -12 -102H12Q20 -102 20 -94V-78" fill="none" strokeWidth={8} />
    <rect x={-60} y={-80} width={120} height={80} rx={12} fill="url(#hSuit)" />
    <path d="M-34 -80V0M34 -80V0" strokeWidth={8} stroke="#6b3c16" />
    <rect x={-10} y={-48} width={20} height={14} rx={3} fill="#ffd84a" strokeWidth={3} />
  </g>
);
export const Tweezers: React.FC<{x: number; y: number; a?: number; s?: number; shut?: number}> = ({x, y, a = 0, s = 1, shut = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {[-1, 1].map((d) => <path key={d} transform={`rotate(${d * (1 - shut) * 5} 0 -300)`} d={`M0 0L${d * 7} -40Q${d * 20} -180 ${d * 6} -300H0Z`} fill="url(#hSteel)" stroke="#3f5563" strokeWidth={3.6} />)}
  </g>
);
export const Brush: React.FC<{x: number; y: number; a?: number; s?: number; load?: number}> = ({x, y, a = 0, s = 1, load = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-8 -90L-6 -330Q0 -342 6 -330L8 -90Z" fill="#d94a5a" stroke="#6b1a26" strokeWidth={4} />
    <rect x={-13} y={-96} width={26} height={34} rx={4} fill="url(#hSteel)" stroke="#3f5563" strokeWidth={3.6} />
    <path d="M-13 -62Q-26 -28 0 0Q26 -28 13 -62Z" fill="#8a5a34" stroke="#3a1a08" strokeWidth={4} />
    {load > 0 && [...Array(9)].map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 28} cy={-6 - rnd(i * 3) * 28} r={5 * load} fill="#ffd24a" stroke="#8a5206" strokeWidth={1.6} />)}
  </g>
);
/** a curved arrow through three points, drawn on from 0 to 1 */
export const Bow: React.FC<{a: P; m: P; b: P; p: number; c?: string; w?: number; o?: number}> = ({a, m, b, p, c = '#ffb01f', w = 14, o = 1}) => {
  if (p <= 0 || o <= 0) return null;
  const q = (u: number): P => [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * m[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * m[1] + u * u * b[1]],
    N = 28,
    e = q(p),
    f = q(Math.max(0, p - 0.05)),
    g = (Math.atan2(e[1] - f[1], e[0] - f[0]) * 180) / Math.PI,
    d = [...Array(N + 1)].map((_, i) => q((i / N) * Math.max(0.001, p - 0.03))).map((z, i) => `${i ? 'L' : 'M'}${z[0]} ${z[1]}`).join('');
  return (
    <g opacity={o} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#fff" strokeWidth={w * 1.9} fill="none" />
      <path d={d} stroke={c} strokeWidth={w} fill="none" />
      <path d={`M${w * 1.3} 0L${-w * 1.6} ${-w * 1.7}L${-w * 0.8} 0L${-w * 1.6} ${w * 1.7}Z`} transform={`translate(${e[0]} ${e[1]}) rotate(${g})`} fill={c} stroke="#fff" strokeWidth={w * 0.4} />
    </g>
  );
};
/** the inside of a flower: ten stamens and one curved pistil, standing on x,y. out = how many anthers have been taken away; dust = how much pollen sits on the stigma */
export const Inside: React.FC<{t: number; x: number; y: number; s?: number; out?: number; dust?: number; shake?: number}> = ({t, x, y, s = 1, out = 0, dust = 0, shake = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
    {[...Array(10)].map((_, i) => {
      const d = i < 5 ? i - 5 : i - 4,
        X = d * 40 + sn(t, 0.18, i) * shake * 3,
        Y = -330 + Math.abs(d) * 17 + (i % 2) * 24;
      return (
        <g key={i}>
          <path d={`M${d * 12} 0Q${d * 30} -150 ${X} ${Y}`} stroke="#7d8f4a" strokeWidth={10} fill="none" />
          <path d={`M${d * 12} 0Q${d * 30} -150 ${X} ${Y}`} stroke="#eef4c8" strokeWidth={5} fill="none" />
          {i >= out && <ellipse cx={X} cy={Y - 10} rx={14} ry={21} fill="url(#hPol)" stroke="#8a5206" strokeWidth={4} transform={`rotate(${d * 6} ${X} ${Y})`} />}
        </g>
      );
    })}
    <path d="M-32 0Q-46 -96 -14 -138Q-8 -260 22 -348Q40 -360 44 -340Q22 -240 22 -140Q48 -90 34 0Z" fill="url(#hStyle)" stroke={GREEN} strokeWidth={5} />
    <ellipse cx={34} cy={-350} rx={20} ry={12} fill="#dff2a6" stroke={GREEN} strokeWidth={5} transform="rotate(-14 34 -350)" />
    {[...Array(9)].map((_, i) => i < dust * 9 && <circle key={i} cx={20 + rnd(i) * 30} cy={-366 + rnd(i * 5) * 14} r={7} fill="url(#hPol)" stroke="#8a5206" strokeWidth={2} />)}
  </g>
);
/** a table square of a self-pollinated Vv plant, 440 wide around 0,0. on = how many boxes are filled, in reading order VV, Vv, vV, vv */
export const Square: React.FC<{t: number; x: number; y: number; s?: number; on: [number, number, number, number]; hd?: number}> = ({t, x, y, s = 1, on, hd = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-226} y={-216} width={468} height={468} rx={26} fill="#3b2a55" opacity={0.22} />
    <rect x={-234} y={-234} width={468} height={468} rx={26} fill="#fffaf0" stroke={PLUM} strokeWidth={7} />
    <path d="M0 -234V234M-234 0H234" stroke={PLUM} strokeWidth={6} />
    {(['VV', 'Vv', 'vV', 'vv'] as const).map((g, i) => {
      const X = i % 2 ? 117 : -117,
        Y = i > 1 ? 117 : -117,
        q = on[i];
      return q > 0 ? (
        <g key={i} transform={`translate(${X} ${Y}) scale(${q})`}>
          <rect x={-110} y={-110} width={220} height={220} rx={14} fill={g === 'vv' ? '#dff3ff' : '#eadcff'} />
          <Flower t={t} x={0} y={-34} s={0.62} k={g === 'vv' ? 'v' : 'V'} mini seed={i * 0.3} />
          <Glyph k={g === 'vv' ? 'v' : 'V'} x={-34} y={74} s={0.42} />
          <Glyph k={g === 'VV' ? 'V' : 'v'} x={34} y={74} s={0.42} />
        </g>
      ) : null;
    })}
    {(['V', 'v'] as const).map((k, i) => (
      <g key={k}>
        <Cell t={t} kind="p" k={k} x={i ? 117 : -117} y={-296} r={44 * hd} />
        <Cell t={t} kind="e" k={k} x={-300} y={i ? 117 : -117} r={48 * hd} />
      </g>
    ))}
  </g>
);
/** a round window that opens on to another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}><circle cx={x} cy={y} r={p * 2100} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );

/* ---- the places, always alive ---- */
type Pl = {t: number; v: View; children?: any; behind?: any; blur?: boolean};
const Birds: React.FC<{t: number; y: number; n?: number}> = ({t, y, n = 2}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const X = ((t * 62 + i * 900) % 2300) - 150,
        f = sn(t, 0.55, i * 0.3) * 11;
      return <path key={i} d={`M${X - 24} ${y + i * 40 - f}q14 -12 24 ${f + 4}q10 ${-f - 16} 24 -4`} stroke="#4a6f8c" strokeWidth={4} fill="none" strokeLinecap="round" />;
    })}
  </g>
);
/** a butterfly that belongs to the garden */
const Flutter: React.FC<{t: number; x: number; y: number; c?: string; s?: number; seed?: number}> = ({t, x, y, c = '#ff9f43', s = 1, seed = 0}) => {
  const w = 0.25 + Math.abs(sn(t, 0.42, seed)) * 0.75;
  return (
    <g transform={`translate(${x + sn(t, 7.1, seed) * 130} ${y + sn(t, 3.7, seed) * 46}) rotate(${sn(t, 5, seed) * 14}) scale(${s})`}>
      {[-1, 1].map((d) => <path key={d} transform={`scale(${d * w} 1)`} d="M0 0C10 -28 40 -30 38 -8C36 6 16 6 0 2C16 8 26 22 14 26C6 26 0 12 0 0Z" fill={c} stroke={WARM} strokeWidth={2.6} />)}
      <path d="M0 -8V18" stroke={WARM} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
const beam = (t: number, i: number, x0: number, dx: number, o = 0.16) => <path key={i} d={`M${x0 + i * dx} -60L${x0 - 330 + i * dx + sn(t, 7, i * 0.2) * 40} 1010H${x0 - 90 + i * dx + sn(t, 7, i * 0.2) * 40}L${x0 + 120 + i * dx} -60Z`} fill="#fffbe0" opacity={o + 0.05 * sn(t, 3.6, i * 0.3)} />;
export const TABLE = 'M118 989H1795L2040 1078V1200H-120V1078Z';
/** the glasshouse. behind = people on the stone floor (feet about y 955); children stand on the marble table (y 1010 to 1050) */
export const Glasshouse: React.FC<Pl> = ({t, v, behind, children, blur}) => (
  <g>
    <Place id={blur ? 'glasshouse_blur' : 'glasshouse'} v={v} d={blur ? 0.45 : 1}>
      {[0, 1, 2].map((i) => beam(t, i, 760, 380))}
      {!blur && <Birds t={t} y={120} n={2} />}
      {!blur && <Flutter t={t} x={400} y={600} s={0.8} />}
      {!blur && <Flutter t={t} x={1500} y={560} s={0.7} c="#5fb7ff" seed={0.4} />}
      {behind}
      {!blur && (
        <g>
          <clipPath id="ovGlass"><path d={TABLE} /></clipPath>
          <g clipPath="url(#ovGlass)"><Pic id="glasshouse" x={-96} y={-54} w={2112} /></g>
          {children}
        </g>
      )}
    </Place>
    {blur && <Layer v={v}>{children}</Layer>}
    <Motes t={t} n={26} c="#fffbe0" o={0.8} r={4} />
  </g>
);
/** foot points of the 48 plants of the hotel, back bed first; which six are white */
export const BEDS: {x: number; y: number; s: number; i: number}[] = ([[700, 620, 1300, 0.62], [757, 525, 1395, 0.74], [838, 430, 1490, 0.94], [962, 262, 1662, 1.3]] as const).flatMap(([y, x0, x1, s], r) =>
  [...Array(12)].map((_, j) => ({x: mix(x0, x1, j / 11) + (rnd(r * 12 + j) - 0.5) * 16, y: y + (rnd(r * 7 + j * 3) - 0.5) * 10, s, i: r * 12 + j})),
);
export const HOTEL_WHITE = [5, 13, 22, 30, 38, 44];
/** the hotel garden. plants = how each of the 48 stands: its colour, how far it has grown, how far open */
export const Hotel: React.FC<Pl & {plants?: (i: number) => {k: Colour; grow: number; open: number; mood?: Mood; lx?: number; hop?: number; fs?: number}}> = ({t, v, behind, children, plants}) => (
  <g>
    <Place id="hotel" v={v} d={1}>
      {[0, 1, 2, 3, 4].map((i) => {
        const q = (t * 0.9 + i / 5) % 1;
        return <circle key={i} cx={960 + (i - 2) * 26 * q} cy={400 + q * q * 90 - q * 30} r={5} fill="#d8f6ff" opacity={1 - q} />;
      })}
      <Flutter t={t} x={420} y={560} s={0.7} c="#ffd84a" seed={0.2} />
      <Flutter t={t} x={1540} y={520} s={0.7} c="#ff8fb0" seed={0.6} />
      {behind}
      {plants && BEDS.map((b) => {
        const p = plants(b.i);
        return p.grow > 0 ? <Child key={b.i} t={t} x={b.x} y={b.y - (p.hop || 0)} s={b.s} k={p.k} grow={p.grow} open={p.open} mood={p.mood} lx={p.lx} fs={p.fs ?? 1.15} pot={null} seed={b.i} /> : null;
      })}
      {children}
    </Place>
    <Motes t={t} n={18} c="#fffbe0" o={0.8} r={4} />
  </g>
);
/** four shelves of ten. row 0 is the back shelf */
export const SHELF: [number, number, number, number][] = [[570, 250, 1670, 0.78], [643, 220, 1700, 0.86], [730, 180, 1740, 0.98], [836, 135, 1785, 1.14]];
export const spot = (i: number) => {
  const r = Math.floor(i / 10),
    [y, x0, x1, s] = SHELF[r];
  return {x: mix(x0, x1, (i % 10) / 9), y, s, r, j: i % 10};
};
/** the forty children on the potting bench */
export const Bench: React.FC<Pl & {day?: number; kids?: (i: number) => {k: Colour; open: number; grow: number; mood?: Mood; hop?: number; lx?: number; ly?: number}; pot?: 0 | 1 | 2}> = ({t, v, behind, children, blur, kids, pot = 0, day = -1}) => (
  <g>
    <Place id={blur ? 'bench_blur' : 'bench'} v={v} d={blur ? 0.45 : 1}>
      {day >= 0 && [0, 1, 2].map((i) => {
        const c = [[284, 690], [744, 1174], [1236, 1636]][i];
        return <rect key={i} x={c[0]} y={78} width={c[1] - c[0]} height={424} fill="#3d4f9c" opacity={0.42 * cl(Math.sin(day * Math.PI * 2))} />;
      })}
      {[0, 1, 2].map((i) => beam(t, i, 640, 480, 0.1))}
      {behind}
      {kids && [...Array(40)].map((_, i) => {
        const p = spot(i),
          q = kids(i);
        return <Child key={i} t={t} x={p.x} y={p.y - (q.hop || 0)} s={p.s} fs={1.22} k={q.k} open={q.open} grow={q.grow} mood={q.mood} lx={q.lx} ly={q.ly} pot={pot} seed={i} />;
      })}
      {!blur && children}
    </Place>
    {blur && <Layer v={v}>{children}</Layer>}
    <Motes t={t} n={20} c="#fffbe0" o={0.8} r={4} />
  </g>
);
export const Doorstep: React.FC<Pl> = ({t, v, children}) => (
  <g>
    <Place id="doorstep" v={v} d={1}>
      <clipPath id="ovSky"><rect x={0} y={0} width={190} height={210} /></clipPath>
      <g clipPath="url(#ovSky)"><Clouds t={t} y={90} n={4} c="#ffffff" o={0.75} v={24} s={0.4} seed={3} /></g>
      <Flutter t={t} x={300} y={620} s={0.8} c="#ffd84a" />
      <Flutter t={t} x={1720} y={560} s={0.7} c="#ff8fb0" seed={0.5} />
      {children}
    </Place>
    <Motes t={t} n={22} c="#fffbe0" o={0.8} r={4} />
  </g>
);
/** inside the closed flower */
export const PetalHall: React.FC<Pl> = ({t, v, behind, children, blur}) => (
  <g>
    <Place id={blur ? 'petalhall_blur' : 'petalhall'} v={v} d={blur ? 0.5 : 1}>
      {[0, 1, 2, 3].map((i) => beam(t, i, 520, 330, 0.18))}
      {behind}
      {!blur && children}
    </Place>
    {blur && <Layer v={v}>{children}</Layer>}
    <Motes t={t} n={34} c="#ffe08a" o={0.9} r={5} vy={-10} />
  </g>
);
/** the theatre: stage floor y 912 to 1040. spots = where the two lamps point [x, y, strength] */
export const Theatre: React.FC<Pl & {spots?: [number, number, number][]}> = ({t, v, behind, children, spots = []}) => (
  <g>
    <Place id="theatre" v={v} d={1}>
      {spots.map(([x, y, o], i) => o > 0 && (
        <g key={i} opacity={o}>
          <path d={`M${960 + (x - 960) * 0.4 - 30} 60L${x - 210} ${y}Q${x} ${y + 46} ${x + 210} ${y}L${960 + (x - 960) * 0.4 + 30} 60Z`} fill="#fffbe0" opacity={0.42} />
          <ellipse cx={x} cy={y} rx={230} ry={36} fill="url(#hSpot)" />
        </g>
      ))}
      {behind}
      {children}
    </Place>
    <Motes t={t} n={26} c="#fff3c0" o={0.85} r={4} vy={8} />
  </g>
);
export const Ballroom: React.FC<Pl> = ({t, v, behind, children, blur}) => (
  <g>
    <Place id={blur ? 'ballroom_blur' : 'ballroom'} v={v} d={blur ? 0.5 : 1}>
      {!blur && [[600, 350], [960, 230], [1320, 350]].map(([x, y], j) => [0, 1, 2, 3, 4].map((i) => <Spark key={j * 9 + i} x={x + (rnd(i + j * 5) - 0.5) * 200} y={y + (rnd(i * 3 + j) - 0.5) * 110} r={15 * Math.max(0, sn(t, 2.3 + rnd(i), rnd(i * 7 + j)))} c="#ffffff" />))}
      {behind}
      {!blur && children}
    </Place>
    {blur && <Layer v={v}>{children}</Layer>}
    <Motes t={t} n={34} c="#fff3b8" o={0.9} r={5} vy={16} />
  </g>
);
export const FRAMES = [318, 638, 960, 1282, 1602];
export const Gallery: React.FC<Pl> = ({t, v, children}) => (
  <g>
    <Place id="gallery" v={v} d={1}>
      {[0, 1, 2, 3].map((i) => beam(t, i, 480, 420, 0.13))}
      {children}
    </Place>
    <Motes t={t} n={20} c="#ffffff" o={0.8} r={4} />
  </g>
);
export {Txt, eio};

/* ---- the guests of the masked party: a flower in a coat, with a pocket ---- */
export type GuestP = {
  t: number; x: number; y: number; s?: number; k?: Colour; seed?: number; a?: number; sq?: number; go?: number; hop?: number; fl?: Partial<FlowerP>;
  la?: number; ra?: number; /** 0 to 1: the pocket opens and the two letters look out */ pocket?: number; al?: [Colour, Colour]; sash?: string; children?: any; flip?: boolean;
};
export const Guest: React.FC<GuestP> = ({t, x, y, s = 1, k = 'V', seed = 0, a = 0, sq = 0, go = 0, hop = 0, fl, la = -38, ra = -38, pocket = 0, al, sash, children, flip}) => {
  const w = k === 'v',
    ink = w ? '#5d6690' : PLUM,
    ph = t * 2.2 * Math.PI * 2 + seed * 3,
    foot = (d: number): P => [d * 26 + Math.sin(ph + (d > 0 ? Math.PI : 0)) * 20 * go, -Math.max(0, Math.cos(ph + (d > 0 ? Math.PI : 0))) * 14 * go];
  return (
    <g transform={`translate(${x} ${y - hop}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={8} cy={2 + hop / s} rx={84} ry={12} fill="#3b2a55" opacity={0.24} />
      {[-1, 1].map((d) => {
        const f = foot(d);
        return (
          <g key={d}>
            <path d={`M${d * 22} -70L${f[0]} ${f[1] - 8}`} stroke={GREEN} strokeWidth={15} />
            <path d={`M${d * 22} -70L${f[0]} ${f[1] - 8}`} stroke="#7cc65f" strokeWidth={7} />
            <ellipse cx={f[0] + 7} cy={f[1] - 6} rx={23} ry={11} fill={w ? '#7fa8e8' : '#ffd84a'} stroke={ink} strokeWidth={4} />
          </g>
        );
      })}
      <g transform={`rotate(${a + sn(t, 3.4, seed) * 1.2}) translate(0 ${-Math.abs(Math.sin(ph)) * 8 * go}) scale(${1 + sq * 0.1} ${1 - sq * 0.14})`}>
        <g transform={`translate(-54 -222) scale(-1 1) rotate(${-la})`}><Leaf t={t} s={0.72} seed={seed} simple /></g>
        <g transform={`translate(54 -222) rotate(${-ra})`}><Leaf t={t} s={0.72} seed={seed + 1} simple /></g>
        <path d="M-44 -266Q-78 -250 -92 -62Q-44 -34 0 -50Q44 -34 92 -62Q78 -250 44 -266Q0 -246 -44 -266Z" fill={w ? 'url(#hStW)' : 'url(#hStV)'} stroke={ink} strokeWidth={5} />
        <path d="M0 -250V-52" stroke={ink} strokeWidth={3.5} />
        <path d="M-44 -266L-30 -196L0 -240L30 -196L44 -266Q0 -246 -44 -266Z" fill={w ? '#eef2ff' : '#a45be8'} stroke={ink} strokeWidth={4} />
        {[-172, -132, -92].map((q) => <circle key={q} cx={-12} cy={q} r={5.5} fill="#ffd84a" stroke={WARM} strokeWidth={2} />)}
        {sash && (
          <g>
            <path d="M-66 -214L70 -92L84 -122L-46 -244Z" fill="#ffd23a" stroke={WARM} strokeWidth={4} />
            <text transform="translate(9 -160) rotate(41)" textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={27} fill="#5a2a00">{sash}</text>
          </g>
        )}
        {!sash && (
          <g>
            {pocket > 0 && al && (
              <g>
                <Glyph k={al[0]} x={26} y={-112 - pocket * 44} s={0.5} />
                <Glyph k={al[1]} x={68} y={-112 - pocket * 44} s={0.5} />
              </g>
            )}
            <path d="M14 -122H78L74 -70Q46 -60 18 -70Z" fill={w ? '#dfe6fb' : '#6a27b0'} stroke={ink} strokeWidth={4} />
            <g transform={`translate(46 -122) scale(1 ${mix(1, -0.7, cl(pocket))})`}>
              <path d="M-34 0H34L28 20H-28Z" fill={w ? '#eef2ff' : '#9a50e0'} stroke={ink} strokeWidth={4} />
            </g>
          </g>
        )}
        <Flower t={t} x={0} y={-362} s={0.95} k={k} seed={seed} {...fl} />
        {children}
      </g>
    </g>
  );
};
/** a piece of coat with one big pocket, w about 400 wide; the letters stand inside */
export const Pocket: React.FC<{t: number; x: number; y: number; s?: number; k?: Colour; children?: any; over?: any}> = ({x, y, s = 1, k = 'V', children, over}) => {
  const w = k === 'v',
    ink = w ? '#5d6690' : PLUM;
  return s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-222} y={-262} width={460} height={560} rx={44} fill="#3b2a55" opacity={0.2} />
      <rect x={-230} y={-280} width={460} height={560} rx={44} fill={w ? 'url(#hStW)' : 'url(#hStV)'} stroke={ink} strokeWidth={7} />
      {[...Array(11)].map((_, i) => <path key={i} d={`M${-190 + i * 38} -268V268`} stroke={w ? '#cdd7f6' : '#7a30c8'} strokeWidth={3} opacity={0.5} />)}
      <path d="M-172 -20H172V-60H-172Z" fill={w ? '#aebbe6' : '#3f1470'} />
      <clipPath id="pkt"><rect x={-600} y={-700} width={1200} height={790} /></clipPath>
      <g clipPath="url(#pkt)">{children}</g>
      <path d="M-178 -10H178L166 214Q0 256 -166 214Z" fill={w ? '#eef2ff' : '#9a50e0'} stroke={ink} strokeWidth={7} />
      <path d="M-160 8H160L150 198Q0 236 -150 198Z" fill="none" stroke={w ? '#aebbe6' : '#ffd84a'} strokeWidth={4} strokeDasharray="14 11" />
      {over}
    </g>
  );
};

/* ---- more props ---- */
/** a desk lamp that shines on x,y+ : stands on x,y */
export const DeskLamp: React.FC<{x: number; y: number; s?: number; flip?: boolean; on: number}> = ({x, y, s = 1, flip, on}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    {on > 0 && <path d="M66 -334L560 -560L560 -190L104 -262Z" fill="#fff3a0" opacity={0.6 * on} />}
    <ellipse cx={0} cy={-6} rx={62} ry={16} fill="#3f5563" stroke="#1d2b34" strokeWidth={5} />
    <path d="M0 -10L-50 -170L30 -290" stroke="#1d2b34" strokeWidth={17} fill="none" />
    <path d="M0 -10L-50 -170L30 -290" stroke="#8fa8b6" strokeWidth={8} fill="none" />
    <path d="M14 -300L62 -346L112 -252L48 -262Z" fill="#e23b3b" stroke="#6b1a26" strokeWidth={5} />
    <ellipse cx={88} cy={-299} rx={13} ry={54} fill={on > 0 ? '#fffbe0' : '#c9d3da'} stroke="#6b1a26" strokeWidth={5} transform="rotate(-28 88 -299)" />
  </g>
);
export const Water: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-30 -92L-23 0H23L30 -92Z" fill="#eafaff" opacity={0.85} stroke="#2a6f86" strokeWidth={5} />
    <path d="M-27 -62L-21 -5H21L27 -62Z" fill="#7fd3f2" />
    <path d="M-17 -80L-13 -20" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
  </g>
);
export const Chair: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#ff7a62'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={WARM} strokeWidth={5}>
    <path d="M-58 -80L-64 0M58 -80L64 0" strokeWidth={14} strokeLinecap="round" />
    <path d="M-66 -230Q0 -276 66 -230L58 -96H-58Z" fill={c} />
    <path d="M-46 -216Q0 -248 46 -216L40 -112H-40Z" fill="#fff" opacity={0.25} stroke="none" />
    <rect x={-74} y={-104} width={148} height={34} rx={14} fill={c} />
  </g>
);
/** one copy of a gene: a short stretch of DNA, about 150 wide */
export const Gene: React.FC<{t: number; x: number; y: number; s?: number; a?: number; c?: string; c2?: string}> = ({t, x, y, s = 1, a = 0, c = '#1fa9bd', c2 = '#f2a13a'}) => {
  const N = 26,
    w = (i: number, p: number) => Math.sin((i / N) * Math.PI * 3 + t * 1.6 + p) * 30,
    line = (p: number) => [...Array(N + 1)].map((_, i) => `${i ? 'L' : 'M'}${-78 + i * 6} ${w(i, p)}`).join('');
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[2, 5, 8, 11, 14, 17, 20, 23].map((i) => <path key={i} d={`M${-78 + i * 6} ${w(i, 0)}L${-78 + i * 6} ${w(i, Math.PI)}`} stroke="#9fb4c4" strokeWidth={6} />)}
      {[[0, c], [Math.PI, c2]].map(([p, q]) => (
        <g key={String(q)}>
          <path d={line(p as number)} stroke="#17364a" strokeWidth={17} />
          <path d={line(p as number)} stroke={q as string} strokeWidth={10} />
        </g>
      ))}
    </g>
  );
};
/** a folding screen on the stage, 460 wide, foot at x,y */
export const FoldScreen: React.FC<{x: number; y: number; s?: number; shake?: number}> = ({x, y, s = 1, shake = 0}) => (
  <g transform={`translate(${x + shake} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={260} ry={20} fill="#3b2a55" opacity={0.25} />
    {[-1, 0, 1].map((i) => (
      <g key={i}>
        <path d={`M${i * 156 - 78} ${i ? -520 : -500}L${i * 156 + 78} ${i ? -520 : -500}L${i * 156 + 78} 0H${i * 156 - 78}Z`} fill={i ? '#ffe6c9' : '#fff4e2'} stroke={WARM} strokeWidth={7} />
        <path d={`M${i * 156 - 56} -474H${i * 156 + 56}V-30H${i * 156 - 56}Z`} fill="none" stroke="#e8a23c" strokeWidth={4} />
        <g transform={`translate(${i * 156} -250)`} fill="none" stroke="#3f9450" strokeWidth={5} strokeLinecap="round">
          <path d="M0 130C30 50 -30 -20 0 -110" />
          <path d="M4 60q40 -10 46 -46M-6 0q-40 -10 -44 -46M0 -60q34 -6 38 -38" />
        </g>
      </g>
    ))}
  </g>
);
export const Mic: React.FC<{x: number; y: number; s?: number; h?: number}> = ({x, y, s = 1, h = 260}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={-4} rx={54} ry={13} fill="#3f5563" stroke="#1d2b34" strokeWidth={5} />
    <path d={`M0 -8V${-h}`} stroke="#1d2b34" strokeWidth={13} />
    <path d={`M0 -8V${-h}`} stroke="#a9bac6" strokeWidth={5} />
    <rect x={-25} y={-h - 72} width={50} height={78} rx={25} fill="url(#hSteel)" stroke="#1d2b34" strokeWidth={5} />
    <path d={`M-23 ${-h - 44}H23M-23 ${-h - 26}H23`} stroke="#5c7180" strokeWidth={4} />
  </g>
);
/** the open book v is reading; p = how far the page has turned */
export const Book: React.FC<{x: number; y: number; s?: number; p?: number; a?: number}> = ({x, y, s = 1, p = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={WARM} strokeWidth={5}>
    <path d="M-86 -52L0 -40L86 -52V34L0 48L-86 34Z" fill="#1fa9bd" />
    <path d="M-76 -58Q-36 -66 0 -46Q36 -66 76 -58V24Q36 18 0 38Q-36 18 -76 24Z" fill="#fffaf0" />
    <path d="M0 -46V38" />
    {p > 0 && p < 1 && <path d={`M0 -46Q${36 * Math.cos(p * Math.PI)} ${-66 - 40 * Math.sin(p * Math.PI)} ${76 * Math.cos(p * Math.PI)} ${-58 - 40 * Math.sin(p * Math.PI)}V${24 - 40 * Math.sin(p * Math.PI)}Q${36 * Math.cos(p * Math.PI)} 0 0 38Z`} fill="#fff" />}
  </g>
);
/** a playing card with a flower or a joker on it */
export const Card: React.FC<{t: number; x: number; y: number; s?: number; a?: number; k?: Colour; turn?: number}> = ({t, x, y, s = 1, a = 0, k = 'V', turn = 1}) => {
  const f = Math.cos((1 - turn) * Math.PI);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * Math.max(0.04, Math.abs(f))} ${s})`}>
      <rect x={-50} y={-66} width={100} height={132} rx={12} fill={f > 0 ? '#fffaf0' : '#1fa9bd'} stroke={PLUM} strokeWidth={5} />
      {f > 0 ? <Flower t={t} x={0} y={-8} s={0.36} k={k} mini seed={rnd(x + y)} /> : <path d="M0 -40L28 0L0 40L-28 0Z" fill="#fff" opacity={0.7} />}
    </g>
  );
};
/** chance: a playing card with a flower's face and a joker's cap. Its foot is at x,y */
export const Joker: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: Mood; lx?: number; ly?: number; hl?: P; hr?: P; spin?: number; children?: any}> = ({t, x, y, s = 1, a = 0, mood = 'sly', lx = 0, ly = 0, hl = [-190, -190], hr = [190, -190], spin = 1, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.9) * 2}) scale(${s * spin} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-44 -30L-52 0M44 -30L52 0" stroke={PLUM} strokeWidth={14} />
    <ellipse cx={-58} cy={-4} rx={28} ry={12} fill="#e23b3b" stroke={PLUM} strokeWidth={5} />
    <ellipse cx={58} cy={-4} rx={28} ry={12} fill="#1fa9bd" stroke={PLUM} strokeWidth={5} />
    <Arm a={[-110, -230]} b={hl} w={15} c="#ffd84a" />
    <Arm a={[110, -230]} b={hr} w={15} bend={-20} c="#ffd84a" />
    <rect x={-120} y={-360} width={240} height={336} rx={26} fill="#fffaf0" stroke={PLUM} strokeWidth={7} />
    <path d="M-100 -330L-84 -306L-100 -282L-116 -306ZM100 -102L116 -78L100 -54L84 -78Z" transform="translate(6 0) scale(.92 1)" fill="#e23b3b" />
    <g transform="translate(0 -176)">
      <Flower t={t} s={0.8} mood={mood} lx={lx} ly={ly} seed={0.9} />
      <path d="M-74 -62Q-140 -120 -132 -196Q-84 -190 -52 -132Q-40 -196 0 -226Q40 -196 52 -132Q84 -190 132 -196Q140 -120 74 -62Q0 -94 -74 -62Z" fill="#e23b3b" stroke={PLUM} strokeWidth={6} />
      <path d="M-52 -132Q-40 -196 0 -226Q40 -196 52 -132Q30 -84 0 -82Q-30 -84 -52 -132Z" fill="#1fa9bd" stroke={PLUM} strokeWidth={6} />
      {[[-132, -200], [0, -230], [132, -200]].map(([p, q], i) => <circle key={i} cx={p + sn(t, 0.9, i * 0.3) * 4} cy={q} r={15} fill="#ffd84a" stroke={WARM} strokeWidth={5} />)}
    </g>
    {children}
  </g>
);
/** a kitchen scale with a dial. p = how far the needle has gone, 1 is the end */
export const Dial: React.FC<{x: number; y: number; s?: number; p: number; c?: string; children?: any}> = ({x, y, s = 1, p, c = '#1fa9bd', children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={210} ry={18} fill="#3b2a55" opacity={0.25} />
    <path d={`M-16 -300V${-346 + p * 26}H16V-300Z`} fill="url(#hSteel)" stroke="#3f5563" strokeWidth={5} />
    <path d="M-130 -300H130L176 0H-176Z" fill={c} stroke="#17364a" strokeWidth={7} />
    <circle cy={-142} r={112} fill="#fffaf0" stroke="#17364a" strokeWidth={7} />
    {[...Array(11)].map((_, i) => {
      const g = ((-210 + i * 24) * Math.PI) / 180;
      return <path key={i} d={`M${Math.cos(g) * 84} ${-142 + Math.sin(g) * 84}L${Math.cos(g) * 100} ${-142 + Math.sin(g) * 100}`} stroke={i === 10 ? '#e23b3b' : '#17364a'} strokeWidth={i === 10 ? 11 : 6} strokeLinecap="round" />;
    })}
    <g transform={`translate(0 -142) rotate(${-210 + p * 240})`}>
      <path d="M-18 -7L88 0L-18 7Z" fill="#e23b3b" stroke="#6b1a26" strokeWidth={3} />
      <circle r={12} fill="#17364a" />
    </g>
    <g transform={`translate(0 ${p * 26})`}>
      {children}
      <path d="M-190 -376H190Q176 -338 130 -338H-130Q-176 -338 -190 -376Z" fill="url(#hBrass)" stroke={WARM} strokeWidth={6} />
    </g>
  </g>
);
/** hats of other times, for the family portraits; sits on top of a flower of size 1 */
export const Hat: React.FC<{n: number}> = ({n}) => (
  <g transform="translate(0 -86)" stroke={WARM} strokeWidth={5} strokeLinejoin="round">
    {n === 0 && <g><path d="M-46 0V-92H46V0Z" fill="#33333b" /><path d="M-46 -20H46V-4H-46Z" fill="#e23b3b" /><path d="M-84 6Q0 -14 84 6Q0 22 -84 6Z" fill="#33333b" /></g>}
    {n === 1 && <g><path d="M-100 8Q0 -30 100 8Q0 34 -100 8Z" fill="#ffd84a" /><path d="M-46 0Q-40 -52 0 -52Q40 -52 46 0Q0 10 -46 0Z" fill="#ffd84a" /><circle cx={44} cy={-10} r={15} fill="#ff7a62" /><circle cx={66} cy={-4} r={11} fill="#fff" /></g>}
    {n === 2 && <g><path d="M-62 4Q-66 -62 0 -66Q66 -62 62 4Q0 -14 -62 4Z" fill="#1fa9bd" /><path d="M36 -40Q92 -104 104 -56Q80 -40 40 -20Z" fill="#ff9db8" /></g>}
    {n === 3 && <g><ellipse cy={-24} rx={66} ry={34} fill="#e23b3b" /><path d="M-40 -2H40V12H-40Z" fill="#33333b" /><circle cy={-60} r={10} fill="#e23b3b" /></g>}
    {n === 4 && <g><path d="M-60 6Q-62 -58 0 -60Q62 -58 60 6Z" fill="#3fb2ea" /><path d="M40 -6Q110 -14 116 12Q80 18 36 8Z" fill="#1f7fc0" /></g>}
  </g>
);
/** the wooden sign beside the door; words = how many of its seven words can be read */
export const Sign: React.FC<{x: number; y: number; s?: number; words: number; a?: number}> = ({x, y, s = 1, words, a = 0}) => {
  const W = ['WHAT', 'YOU', 'SEE', 'IS', 'WHAT', 'YOU', 'GET'],
    row = (i0: number, i1: number) => W.map((q, i) => (i < words ? q : '')).slice(i0, i1).join(' ');
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <rect x={-15} y={-330} width={30} height={336} fill="url(#hWood)" stroke={WARM} strokeWidth={6} />
      <path d="M-272 -376L264 -384L276 -190L-264 -180Z" fill="url(#hWood)" stroke={WARM} strokeWidth={7} />
      <path d="M-250 -350L248 -356M-250 -208L254 -214" stroke="#fff" strokeWidth={4} opacity={0.35} />
      <text textAnchor="middle" y={-292} fontFamily={fontFamily} fontWeight={800} fontSize={47} fill="#3a1a08">{row(0, 3)}</text>
      <text textAnchor="middle" y={-226} fontFamily={fontFamily} fontWeight={800} fontSize={47} fill="#3a1a08">{row(3, 7)}</text>
      {[[-246, -356], [244, -362], [-242, -200], [252, -208]].map(([p, q], i) => <circle key={i} cx={p} cy={q} r={6} fill="#6b3c16" />)}
    </g>
  );
};
/** a speech bubble with anything in it; the tail points down to the speaker */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; s?: number; tail?: number; children?: any}> = ({x, y, w, h, s = 1, tail = 0, children}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d={`M${-w / 2 + 30} ${-h / 2}H${w / 2 - 30}Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 30}V${h / 2 - 30}Q${w / 2} ${h / 2} ${w / 2 - 30} ${h / 2}H${tail > 0 ? tail + 26 : 30}L${tail} ${h / 2 + 54}L${tail - 26} ${h / 2}H${-w / 2 + 30}Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 30}V${-h / 2 + 30}Q${-w / 2} ${-h / 2} ${-w / 2 + 30} ${-h / 2}Z`} fill="#fff" stroke={PLUM} strokeWidth={6} />
      {children}
    </g>
  );
/** a tally board with four rows of ten empty places, for one suspect */
export const Board: React.FC<{t: number; x: number; y: number; s?: number; pot: 1 | 2}> = ({t, x, y, s = 1, pot}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-362} y={-206} width={740} height={440} rx={26} fill="#3b2a55" opacity={0.2} />
      <rect x={-370} y={-220} width={740} height={440} rx={26} fill="#fffaf0" stroke={pot === 1 ? '#12496f' : '#7d2219'} strokeWidth={8} />
      {[...Array(40)].map((_, i) => <Child key={i} t={t} x={-306 + (i % 10) * 68} y={-104 + Math.floor(i / 10) * 100 - Math.max(0, sn(t, 1.6, -(i % 10) * 0.07 - Math.floor(i / 10) * 0.05) - 0.4) * 26} s={1.25} grow={0} pot={pot} />)}
    </g>
  );
/** where a person must stand so that the pixel px,py of the picture (a hand) is at X,Y */
export const hold = (id: Who, gh: number, px: number, py: number, X: number, Y: number): P => {
  const [x, y] = at(id, 0, 0, gh, px, py);
  return [X - x, Y - y];
};
/** a glass jar for shaking two letters; foot at 0,0 */
export const Jar: React.FC<{children: any}> = ({children}) => (
  <g strokeLinejoin="round">
    <ellipse cy={4} rx={260} ry={24} fill="#3b2a55" opacity={0.22} />
    <path d="M-230 -520V-40Q-230 0 -190 0H190Q230 0 230 -40V-520Z" fill="#e9fbff" opacity={0.7} />
    {children}
    <path d="M-230 -520V-40Q-230 0 -190 0H190Q230 0 230 -40V-520" fill="none" stroke="#2a6f86" strokeWidth={10} />
    <path d="M-196 -470V-90" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.8} />
    <rect x={-250} y={-590} width={500} height={84} rx={24} fill="url(#hBrass)" stroke={WARM} strokeWidth={8} />
  </g>
);
/** a white petal, falling */
export const Petal: React.FC<{x: number; y: number; a?: number; s?: number; k?: Colour}> = ({x, y, a = 0, s = 1, k = 'v'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-6 48C-10 28 -52 14 -48 -16C-44 -40 -20 -46 2 -40C24 -48 50 -34 46 -8C42 20 4 28 -6 48Z" fill={k === 'v' ? 'url(#hStW)' : 'url(#hStV)'} stroke={k === 'v' ? '#5d6690' : PLUM} strokeWidth={4} />
    <path d="M-3 34C-2 14 -4 -2 -2 -20M-6 26C-14 10 -26 0 -30 -14M1 26C10 10 22 2 27 -12" fill="none" stroke={k === 'v' ? '#b9cfa6' : '#5c1f9c'} strokeWidth={2.4} />
  </g>
);
export const Hearts: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => (
  <g>{[0, 1, 2].map((i) => {
    const p = cl((t - a - i * 0.25) / 1.3);
    return p > 0 && p < 1 ? <path key={i} transform={`translate(${x + (i - 1) * 50 + sn(t, 1.2, i) * 8} ${y - p * 130}) scale(${0.9 * Math.sin(p * Math.PI)})`} d="M0 18C-34 -6 -20 -30 0 -14C20 -30 34 -6 0 18Z" fill="#ff5a7a" stroke="#8a1f3b" strokeWidth={4} /> : null;
  })}</g>
);
