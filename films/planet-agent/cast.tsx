// The cast and props of "Why Is Nobody Home on Venus?". Mr Khanna and Ira are painted (pictures.json); every planet, door, gauge and molecule is drawn here so it can act.
import React from 'react';
import {Eye, Glow, Pic, Place, Txt, back, blink, cl, eio, eo, fontFamily, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INK = '#13204a'; // the navy outline on everything drawn in code
export const COBALT = '#2f6bff',
  TANGERINE = '#ff8a1f',
  LEMON = '#ffe14d',
  CORAL = '#ff6f61',
  MINT = '#5fe0b0',
  PEARL = '#fffaf0';

const K_SKIN = {skin: '#d08a5c', brow: '#8f9298', lips: '#7a2f33'};
const I_SKIN = {skin: '#d48c5e', brow: '#1d1420', lips: '#8a2f35'};
const PEOPLE = {
  agent_present: {face: [348, 176, 44], ...K_SKIN, size: 1.4, mouth: false},
  agent_smile: {face: [503, 188, 38], ...K_SKIN, size: 1.32, mouth: false},
  agent_sweat: {face: [378, 162, 44], ...K_SKIN, size: 1.4, mouth: false, tilt: -4},
  agent_keys: {face: [512, 170, 44], ...K_SKIN, size: 1.4, mouth: false},
  ira_stand: {face: [216, 206, 40], ...I_SKIN, size: 1.25, tilt: -3, mouth: false},
  ira_check: {face: [486, 212, 37], ...I_SKIN, size: 1.2, mouth: false},
  ira_write: {face: [300, 234, 40], ...I_SKIN, size: 1.25, mouth: false},
  ira_float: {face: [684, 204, 40], ...I_SKIN, size: 1.25, tilt: -4, mouth: false},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
export type KPose = 'agent_present' | 'agent_smile' | 'agent_sweat' | 'agent_keys';
export type IPose = 'ira_stand' | 'ira_check' | 'ira_write' | 'ira_float';
const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'ira_stand');
export {at};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** Mr Khanna is a grown man: drawn this much taller than the girl for the same gh */
export const KH = 1.14;

const DIM: Record<Pose, [number, number]> = {
  agent_present: [996, 1315],
  agent_smile: [709, 1287],
  agent_sweat: [780, 1318],
  agent_keys: [1020, 1302],
  ira_stand: [507, 1304],
  ira_check: [793, 1310],
  ira_write: [549, 1308],
  ira_float: [1029, 1129],
};
/** draw children in a pose's own pixels, placed exactly where the picture is */
const InPic: React.FC<{id: Pose; x: number; y: number; gh: number; a?: number; flip?: boolean; children: any}> = ({id, x, y, gh, a = 0, flip, children}) => {
  const [W, H] = DIM[id],
    k = gh / 1304;
  return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(${-W / 2} ${-H})`}>{children}</g>;
};
/** the head of each pose: centre and radius of the glass bubble, in the picture's pixels */
const HEAD: Record<Pose, [number, number, number]> = {
  agent_present: [326, 192, 214],
  agent_smile: [478, 200, 206],
  agent_sweat: [366, 182, 214],
  agent_keys: [520, 186, 214],
  ira_stand: [214, 200, 198],
  ira_check: [516, 200, 196],
  ira_write: [300, 214, 198],
  ira_float: [700, 192, 200],
};
/** the mouth under the moustache, in the picture's pixels */
const MOUTH: Partial<Record<Pose, [number, number, number]>> = {
  agent_present: [350, 284, 1],
  agent_smile: [498, 300, 0.9],
  agent_sweat: [384, 280, 1],
  agent_keys: [502, 288, 1],
  ira_stand: [219, 256, 0.8],
  ira_check: [484, 260, 0.75],
  ira_write: [300, 284, 0.8],
  ira_float: [688, 254, 0.8],
};
const Bubble: React.FC<{t: number; c: [number, number, number]; frost?: number; fog?: number}> = ({t, c, frost = 0, fog = 0}) => {
  const [x, y, r] = c;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="url(#pGlass)" stroke="#e9fbff" strokeWidth={7} opacity={0.95} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.35} />
      {fog > 0 && <circle cx={x} cy={y} r={r - 4} fill="#fff2dc" opacity={fog * 0.45} />}
      {frost > 0 && (
        <g opacity={frost}>
          <circle cx={x} cy={y} r={r - 4} fill="none" stroke="#e3f4ff" strokeWidth={r * 0.18} opacity={0.6} />
          {[...Array(9)].map((_, i) => {
            const g = (i / 9) * Math.PI * 2 + 0.3;
            return <path key={i} d={`M${x + Math.cos(g) * r * 0.98} ${y + Math.sin(g) * r * 0.98}l${-Math.cos(g) * r * 0.22} ${-Math.sin(g) * r * 0.22}m${Math.cos(g + 1) * 12} ${Math.sin(g + 1) * 12}l${Math.cos(g - 1) * -24} ${Math.sin(g - 1) * -24}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />;
          })}
        </g>
      )}
      <path d={`M${x - r * 0.72} ${y - r * 0.28}A${r * 0.78} ${r * 0.78} 0 0 1 ${x - r * 0.2} ${y - r * 0.74}`} stroke="#fff" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" opacity={0.85} />
      <circle cx={x + r * 0.55} cy={y - r * 0.5} r={r * 0.05} fill="#fff" opacity={0.8 + 0.2 * sn(t, 1.3)} />
      <path d={`M${x - r * 0.75} ${y + r * 0.66}Q${x} ${y + r * 0.86} ${x + r * 0.75} ${y + r * 0.66}`} stroke="#b8d8e6" strokeWidth={r * 0.06} fill="none" opacity={0.7} />
    </g>
  );
};
const KMouth: React.FC<{m: [number, number, number]; mood: Mood; t: number}> = ({m, mood, t}) => {
  const [x, y, s] = m;
  const c = '#6a2228';
  if (mood === 'shock') return <ellipse cx={x} cy={y + 6} rx={13 * s} ry={(16 + 2 * sn(t, 0.4)) * s} fill={c} />;
  if (mood === 'laugh' || mood === 'happy2' || mood === 'happy')
    return (
      <g>
        <path d={`M${x - 30 * s} ${y - 4}Q${x} ${y + 30 * s} ${x + 30 * s} ${y - 4}Z`} fill={c} />
        <path d={`M${x - 24 * s} ${y - 1}Q${x} ${y + 5} ${x + 24 * s} ${y - 1}`} stroke="#fff" strokeWidth={7 * s} fill="none" />
      </g>
    );
  if (mood === 'worry') return <path d={`M${x - 24 * s} ${y + 6}q8 -9 16 0t16 0t16 0`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (mood === 'sour') return <path d={`M${x - 20 * s} ${y + 4}Q${x} ${y - 2} ${x + 20 * s} ${y + 6}`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />;
  return <path d={`M${x - 22 * s} ${y}Q${x} ${y + (mood === 'sly' ? 18 : 12) * s} ${x + 22 * s} ${y - (mood === 'sly' ? 6 : 0)}`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />;
};

type ActorP = {t: number; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; seed?: number; bubble?: boolean; shadow?: number; frost?: number; fog?: number; shut?: number};
/** Mr Khanna, alive: breathes, sways, blinks; a mouth under his moustache; a glass bubble off Earth. sweat = drops flying off */
export const Agent: React.FC<ActorP & {id: KPose; sweat?: number; ice?: number; shades?: number}> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, o = 1, seed = 0.3, bubble, shadow = 0.25, frost = 0, fog = 0, shut = 0, sweat = 0, ice = 0, shades = 0}) => {
  if (o <= 0) return null;
  const G = gh * KH,
    sw = a + sn(t, 3.3, seed) * 0.9;
  const m = MOUTH[id]!;
  return (
    <g opacity={cl(o)}>
      {shadow > 0 && <ellipse cx={x + G * 0.04} cy={y} rx={G * 0.22} ry={G * 0.028} fill="#3a2a7a" opacity={shadow} />}
      <Kid t={t} id={id} x={x} y={y} gh={G} mood={mood} lx={flip ? -lx : lx} ly={ly} a={sw} flip={flip} seed={seed} shut={shut} />
      <InPic id={id} x={x} y={y} gh={G} a={sw} flip={flip}>
        <KMouth m={m} mood={mood} t={t} />
        {shades > 0 && (
          <g transform={`translate(${PEOPLE[id].face[0]} ${PEOPLE[id].face[1] - (1 - shades) * 120}) rotate(${(PEOPLE[id] as Person).tilt || 0})`} opacity={cl(shades * 2)}>
            {[-1, 1].map((d) => (
              <g key={d}>
                <ellipse cx={d * PEOPLE[id].face[2]} cy={4} rx={PEOPLE[id].face[2] * 0.78} ry={PEOPLE[id].face[2] * 0.6} fill="#1d2a5a" stroke={INK} strokeWidth={6} />
                <path d={`M${d * PEOPLE[id].face[2] - 18} -8l14 -10`} stroke="#9fd8ff" strokeWidth={8} strokeLinecap="round" />
              </g>
            ))}
            <path d={`M${-PEOPLE[id].face[2] * 0.25} 0h${PEOPLE[id].face[2] * 0.5}`} stroke={INK} strokeWidth={8} />
            <path d={`M${-PEOPLE[id].face[2] * 1.75} -4l-60 -14M${PEOPLE[id].face[2] * 1.75} -4l60 -14`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
        )}
        {ice > 0 && (
          <g opacity={ice}>
            {[-70, -40, -12, 18, 46, 72].map((d, i) => (
              <path key={i} d={`M${m[0] + d * 1.1 - 7} ${m[1] - 30}l7 ${30 + (i % 3) * 14}l7 ${-30 - (i % 3) * 14}Z`} fill="#dff4ff" stroke="#7fb6d8" strokeWidth={2} />
            ))}
          </g>
        )}
        {sweat > 0 &&
          [0, 1, 2, 3].map((i) => {
            const q = (t * 1.3 + i * 0.25) % 1,
              hx = HEAD[id][0] + (i % 2 ? 1 : -1) * (150 + q * 110),
              hy = HEAD[id][1] - 60 + q * q * 260 - q * 120;
            return <path key={i} opacity={sweat * Math.sin(q * Math.PI)} d={`M${hx} ${hy - 22}q16 22 0 30q-16 -8 0 -30Z`} fill="#bfefff" stroke="#3a87b8" strokeWidth={3} />;
          })}
        {bubble && <Bubble t={t} c={HEAD[id]} frost={frost} fog={fog} />}
      </InPic>
    </g>
  );
};
/** Ira, alive. Same as Agent */
export const Ira: React.FC<ActorP & {id: IPose; read?: number}> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, o = 1, seed = 0.7, bubble, shadow = 0.25, frost = 0, fog = 0, shut = 0, read}) => {
  if (o <= 0) return null;
  const sw = a + sn(t, 2.9, seed) * 0.8;
  return (
    <g opacity={cl(o)}>
      {shadow > 0 && id !== 'ira_float' && <ellipse cx={x + gh * 0.03} cy={y} rx={gh * 0.17} ry={gh * 0.026} fill="#3a2a7a" opacity={shadow} />}
      <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={flip ? -lx : lx} ly={ly} a={sw} flip={flip} seed={seed} shut={shut} />
      {(
        <InPic id={id} x={x} y={y} gh={gh} a={sw} flip={flip}>
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={MOUTH[id]![0] + d * 62} cy={MOUTH[id]![1] - 22} rx={16} ry={10} fill="#f0584a" opacity={0.3} />
          ))}
          <KMouth m={MOUTH[id]!} mood={mood} t={t} />
          {bubble && <Bubble t={t} c={HEAD[id]} frost={frost} fog={fog} />}
          {id === 'ira_check' && read !== undefined && <ReadTag t={t} v={read} flip={flip} />}
        </InPic>
      )}
    </g>
  );
};
/** the reading beside the painted thermometer of ira_check, in that pose's pixels (top of the tube at 54,218) */
const ReadTag: React.FC<{t: number; v: number; flip?: boolean}> = ({t, v, flip}) => {
  const hot = v > 120,
    cold = v < -60;
  return (
    <g>
      {hot && <Glow x={60} y={240} r={150 + 20 * sn(t, 0.5)} c="#ffb04a" o={0.6} />}
      {cold && <Glow x={60} y={240} r={140} c="#bfe6ff" o={0.7} />}
      <g transform={`translate(70 40) scale(${flip ? -2 : 2} 2) rotate(${sn(t, 2.1) * 2})`}>
        <path d="M-8 30L0 52L10 30Z" fill={PEARL} stroke={INK} strokeWidth={4} />
        <rect x={-74} y={-40} width={148} height={80} rx={22} fill={PEARL} stroke={INK} strokeWidth={5} />
        <text textAnchor="middle" y={18} fontFamily={fontFamily} fontWeight={800} fontSize={48} fill={hot ? '#e0283c' : cold ? '#1f6fd8' : INK}>
          {`${Math.round(v)}°`}
        </text>
      </g>
    </g>
  );
};
/** where her hand holds the thermometer, and where his hand holds the keys (pose pixels) */
export const HAND = {ira_check: [40, 232] as P, agent_keys: [96, 210] as P, ira_write: [250, 640] as P};
export const handAt = (id: Pose, x: number, y: number, gh: number, flip = false) => {
  const G = id.startsWith('agent') ? gh * KH : gh;
  const h = (HAND as any)[id] as P;
  return at(id, x, y, G, h[0], h[1], flip);
};

/** a painted place cut to a shape drawn in the painting's own coordinates (e.g. the counter, to stand people behind it) */
export const PlaceCut: React.FC<{id: string; v: View; d?: number; clip: string; cid: string}> = ({id, v, d = 0.4, clip, cid}) => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z,
    cx = 960 + cl((v.cx - 960) * d, -X, X),
    cy = 540 + cl((v.cy - 540) * d, -Y, Y);
  return (
    <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>
      <clipPath id={cid}>
        <path d={clip} />
      </clipPath>
      <g clipPath={`url(#${cid})`}>
        <Pic id={id} x={-96} y={-54} w={2112} />
      </g>
    </g>
  );
};
/** where a point pinned to a painting (Place children coordinates) lands on the screen */
export const pinXY = (v: View, d: number, x: number, y: number): P => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z,
    cx = 960 + cl((v.cx - 960) * d, -X, X),
    cy = 540 + cl((v.cy - 540) * d, -Y, Y);
  return [960 + (x - cx) * z, 540 + (y - cy) * z];
};

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="pGlass" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".18" />
      <stop offset=".7" stopColor="#bfeaff" stopOpacity=".12" />
      <stop offset="1" stopColor="#8fd3ff" stopOpacity=".38" />
    </radialGradient>
    <linearGradient id="pTube" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#d9f3ff" />
      <stop offset=".35" stopColor="#ffffff" />
      <stop offset="1" stopColor="#a9cde0" />
    </linearGradient>
    <linearGradient id="pRed" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ff8a7a" />
      <stop offset=".5" stopColor="#f0303f" />
      <stop offset="1" stopColor="#a8122a" />
    </linearGradient>
    <radialGradient id="pBulb" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffb0a0" />
      <stop offset=".5" stopColor="#f0303f" />
      <stop offset="1" stopColor="#9c0e26" />
    </radialGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff1b0" />
      <stop offset=".5" stopColor="#f2b43a" />
      <stop offset="1" stopColor="#a8661a" />
    </linearGradient>
    <linearGradient id="pChrome" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#d4def0" />
      <stop offset=".6" stopColor="#9fb0cc" />
      <stop offset="1" stopColor="#e6ecf7" />
    </linearGradient>
    <linearGradient id="pCoral" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffb0a0" />
      <stop offset=".45" stopColor="#ff6f61" />
      <stop offset="1" stopColor="#c23a3a" />
    </linearGradient>
    <linearGradient id="pMint" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c8ffe9" />
      <stop offset=".5" stopColor="#5fe0b0" />
      <stop offset="1" stopColor="#24a07a" />
    </linearGradient>
    <linearGradient id="pLemon" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff8c0" />
      <stop offset=".5" stopColor="#ffe14d" />
      <stop offset="1" stopColor="#e0a414" />
    </linearGradient>
    <linearGradient id="pTang" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd0a0" />
      <stop offset=".5" stopColor="#ff8a1f" />
      <stop offset="1" stopColor="#c45208" />
    </linearGradient>
    <linearGradient id="pCobalt" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#8fb6ff" />
      <stop offset=".5" stopColor="#2f6bff" />
      <stop offset="1" stopColor="#1a3fb0" />
    </linearGradient>
    <linearGradient id="pPaper" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#f4ead2" />
    </linearGradient>
    <linearGradient id="pLead" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e6ecf4" />
      <stop offset=".5" stopColor="#8d97a8" />
      <stop offset="1" stopColor="#4f5870" />
    </linearGradient>
    <radialGradient id="pShade" cx=".32" cy=".28" r="1">
      <stop offset=".5" stopColor="#1a2a7a" stopOpacity="0" />
      <stop offset="1" stopColor="#1a2a7a" stopOpacity=".5" />
    </radialGradient>
    <linearGradient id="pSkyLift" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4f8bff" />
      <stop offset=".7" stopColor="#7fb0ff" />
      <stop offset="1" stopColor="#b8d6ff" />
    </linearGradient>
    <linearGradient id="pFloor" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
      <stop offset="1" stopColor="#ffffff" stopOpacity=".5" />
    </linearGradient>
  </defs>
);

/* ---- bright space: the painted nebula or Moon sky, washed with cobalt daylight. Space is never black in this film ---- */
export const Space: React.FC<{t: number; v: View; d?: number; id: 'orbit' | 'moonview'; sky?: number}> = ({t, v, d = 0.35, id, sky}) => {
  const h = sky ?? (id === 'moonview' ? 760 : 1080);
  return (
    <g>
      <Place id={id} v={v} d={d} />
      <defs>
        <linearGradient id={'sl' + id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3d7bff" />
          <stop offset={id === 'moonview' ? '.62' : '.8'} stopColor="#5d95ff" />
          <stop offset={id === 'moonview' ? '.72' : '1'} stopColor="#7aaaff" stopOpacity={id === 'moonview' ? 0 : 1} />
        </linearGradient>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#sl${id})`} opacity={id === 'moonview' ? 0.85 : 0.62} style={{mixBlendMode: 'screen'}} />
      {id === 'moonview' && <rect x={-200} y={-200} width={2320} height={1480} fill="#ffffff" opacity={0.12} style={{mixBlendMode: 'screen'}} />}
      {[...Array(28)].map((_, i) => {
        const x = rnd(i * 4.1 + 2) * 1920,
          y = rnd(i * 2.7 + 1) * h * 0.9;
        const s = 0.6 + rnd(i * 5);
        return <path key={i} d="M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2Z" fill="#fff" opacity={0.4 + 0.5 * Math.abs(sn(t, 2 + rnd(i) * 3, rnd(i * 9)))} transform={`translate(${x} ${y}) scale(${s})`} />;
      })}
    </g>
  );
};

/* ---- Ira's thermometer: the one prop that reads every planet. x,y = the hand; v = degrees C; s = scale ---- */
export const Thermo: React.FC<{t: number; x: number; y: number; v: number; s?: number; a?: number; pop?: number; tag?: boolean; tagSide?: number; burst?: number; frost?: number}> = ({t, x, y, v, s = 1, a = 0, pop = 0, tag = true, tagSide = 1, burst = 0, frost = 0}) => {
  // the tube is 330 tall above the bulb; -200 C at the bottom, 500 C at the top
  const lvl = cl((v + 200) / 700, 0, 1.25),
    top = -40 - 300 * Math.min(lvl, 1),
    hot = v > 120,
    cold = v < -60;
  const c = hot ? '#f0303f' : cold ? '#3aa0ff' : '#f0303f';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + pop * 0.08)})`} strokeLinejoin="round">
      {hot && <Glow x={0} y={top} r={70 + 10 * sn(t, 0.5)} c="#ffb04a" o={0.5} />}
      <rect x={-22} y={-372} width={44} height={350} rx={22} fill="url(#pTube)" stroke={INK} strokeWidth={5} />
      {[...Array(8)].map((_, i) => (
        <rect key={i} x={6} y={-60 - i * 40} width={i % 2 ? 10 : 16} height={4} rx={2} fill={INK} opacity={0.55} />
      ))}
      <rect x={-9} y={top} width={18} height={-24 - top} rx={9} fill={cold ? '#3aa0ff' : 'url(#pRed)'} />
      <circle cy={0} r={40} fill={cold ? '#3aa0ff' : 'url(#pBulb)'} stroke={INK} strokeWidth={5} />
      <ellipse cx={-14} cy={-12} rx={9} ry={14} fill="#fff" opacity={0.7} transform="rotate(30 -14 -12)" />
      <rect x={-14} y={-360} width={7} height={300} rx={3} fill="#fff" opacity={0.75} />
      {frost > 0 && (
        <g opacity={frost}>
          <rect x={-26} y={-376} width={52} height={358} rx={26} fill="#e8f6ff" opacity={0.55} />
          <circle r={44} fill="#e8f6ff" opacity={0.5} />
        </g>
      )}
      {burst > 0 && (
        <g>
          {[...Array(9)].map((_, i) => {
            const g = -Math.PI / 2 + (i - 4) * 0.28,
              d = burst * (120 + rnd(i) * 160);
            return <circle key={i} cx={Math.cos(g) * d} cy={-372 + Math.sin(g) * d + burst * burst * 140} r={12 * (1 - burst * 0.5)} fill={c} stroke={INK} strokeWidth={3} opacity={1 - burst} />;
          })}
          {[0, 1, 2].map((i) => (
            <path key={'k' + i} d={`M${-20 + i * 20} -372l${-10 + i * 10} ${-28 - i * 6}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={1 - burst} />
          ))}
        </g>
      )}
      {tag && (
        <g transform={`translate(${tagSide * 118} ${top + 10}) rotate(${sn(t, 2.1) * 2 - a})`}>
          <path d={`M${-tagSide * 88} 0l${tagSide * 22} -16v32Z`} fill={PEARL} stroke={INK} strokeWidth={5} />
          <rect x={-74} y={-40} width={148} height={80} rx={22} fill={PEARL} stroke={INK} strokeWidth={6} />
          <text textAnchor="middle" y={18} fontFamily={fontFamily} fontWeight={800} fontSize={48} fill={hot ? '#e0283c' : cold ? '#1f6fd8' : INK}>
            {`${Math.round(v)}°`}
          </text>
        </g>
      )}
    </g>
  );
};

/* ---- a planet. kind sets the paint; face gives it a mood; spin moves its surface ---- */
export type PK = 'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'moon';
const PCOL: Record<PK, [string, string, string]> = {
  mercury: ['#f2eee8', '#b9b2ad', '#6f6a72'],
  venus: ['#fff2b0', '#f6c25a', '#c47a1e'],
  earth: ['#9fe0ff', '#2a8fe8', '#1546a8'],
  mars: ['#ffb08a', '#e0623a', '#8e2c1c'],
  jupiter: ['#fff0d8', '#e8b98a', '#a8673e'],
  saturn: ['#fff6d0', '#ecd08a', '#b08a3e'],
  uranus: ['#e0fffb', '#8fe8e0', '#3aa8b0'],
  neptune: ['#a8c8ff', '#3f6fff', '#1a2aa8'],
  moon: ['#ffffff', '#d8dde8', '#8f97aa'],
};
export const Planet: React.FC<{t: number; kind: PK; x: number; y: number; r: number; mood?: Mood | null; lx?: number; ly?: number; spin?: number; a?: number; seed?: number; tagText?: string}> = ({t, kind, x, y, r, mood = null, lx = 0, ly = 0, spin = 1, a = 0, seed = 0}) => {
  if (r <= 0.5) return null;
  const [c0, c1, c2] = PCOL[kind],
    id = `pl${kind}${Math.round(x)}_${Math.round(y)}_${Math.round(r)}`;
  const s = (t * 14 * spin) % 200;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <defs>
        <radialGradient id={id} cx=".34" cy=".3" r=".85">
          <stop offset="0" stopColor={c0} />
          <stop offset=".5" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </radialGradient>
        <clipPath id={id + 'c'}>
          <circle r={r} />
        </clipPath>
      </defs>
      {kind === 'saturn' && <ellipse rx={r * 1.9} ry={r * 0.46} fill="none" stroke="#e8cf8a" strokeWidth={r * 0.28} opacity={0.9} transform="rotate(-14)" strokeDasharray={`${r * 6} ${r * 6}`} strokeDashoffset={r * 3} />}
      <circle r={r} fill={`url(#${id})`} />
      <g clipPath={`url(#${id}c)`}>
        {(kind === 'jupiter' || kind === 'saturn') &&
          [-0.62, -0.34, -0.08, 0.2, 0.46, 0.7].map((q, i) => <rect key={i} x={-r * 1.2} y={r * q} width={r * 2.4} height={r * (0.1 + 0.06 * (i % 2))} fill={i % 2 ? '#c8804a' : '#fff6e0'} opacity={0.55} />)}
        {kind === 'jupiter' && <ellipse cx={r * 0.3 + ((s * r) / 200 - r) * 0.2} cy={r * 0.32} rx={r * 0.2} ry={r * 0.12} fill="#d0583a" stroke="#fff0d8" strokeWidth={r * 0.03} />}
        {kind === 'earth' &&
          [0, 1, 2, 3].map((i) => {
            const X = ((i * 0.9 + (s / 200) * 2) % 2.8) - 1.4;
            return <path key={i} transform={`translate(${X * r} ${(rnd(i + 3) - 0.5) * r * 1.1}) scale(${r / 100})`} d="M-30 -20Q-10 -44 18 -30Q44 -16 30 10Q14 34 -10 22Q-40 8 -30 -20Z" fill="#5fc85a" stroke="#2f8a3a" strokeWidth={3} />;
          })}
        {kind === 'earth' &&
          [0, 1, 2].map((i) => {
            const X = ((i * 1.1 + (s / 200) * 3) % 3) - 1.5;
            return <ellipse key={'c' + i} cx={X * r} cy={(rnd(i * 7) - 0.5) * r * 1.4} rx={r * 0.3} ry={r * 0.06} fill="#fff" opacity={0.8} />;
          })}
        {(kind === 'mercury' || kind === 'moon' || kind === 'mars') &&
          [0, 1, 2, 3, 4].map((i) => {
            const X = ((rnd(i + seed) * 2 + (s / 200) * 1.2) % 2.4) - 1.2;
            return <circle key={i} cx={X * r} cy={(rnd(i * 3 + seed) - 0.5) * r * 1.3} r={r * (0.08 + rnd(i * 5) * 0.1)} fill={c2} opacity={0.35} stroke="#fff" strokeWidth={r * 0.015} />;
          })}
        {kind === 'mars' && <ellipse cx={0} cy={-r * 0.92} rx={r * 0.4} ry={r * 0.14} fill="#fff" opacity={0.85} />}
        {kind === 'venus' &&
          [0, 1, 2].map((i) => <path key={i} d={`M${-r * 1.2} ${r * (-0.4 + i * 0.4)}q${r * 0.6} ${-r * 0.2} ${r * 1.2} 0t${r * 1.2} 0`} stroke="#fff6d0" strokeWidth={r * 0.08} fill="none" opacity={0.6} transform={`translate(${((s / 200) * r * 0.6) % (r * 0.6)} 0)`} />)}
      </g>
      <circle r={r} fill="url(#pShade)" />
      <circle r={r} fill="none" stroke={INK} strokeWidth={Math.max(2, r * 0.035)} />
      <ellipse cx={-r * 0.4} cy={-r * 0.48} rx={r * 0.24} ry={r * 0.11} fill="#fff" opacity={0.5} transform={`rotate(-35 ${-r * 0.4} ${-r * 0.48})`} />
      {kind === 'saturn' && <path d={`M${-r * 1.84} ${r * 0.44}A${r * 1.9} ${r * 0.46} 0 0 0 ${r * 1.84} ${-r * 0.48}`} transform="rotate(-14)" fill="none" stroke="#f4dc9a" strokeWidth={r * 0.28} />}
      {mood && <PFace t={t} r={r} mood={mood} lx={lx} ly={ly} seed={seed} skin={c1} />}
    </g>
  );
};
/** a small face on anything round */
export const PFace: React.FC<{t: number; r: number; mood: Mood; lx?: number; ly?: number; seed?: number; skin: string; y?: number}> = ({t, r, mood, lx = 0, ly = 0, seed = 0, skin, y = 0}) => {
  const e = r * 0.16,
    sh = mood === 'shock',
    ha = mood === 'happy' || mood === 'laugh' || mood === 'happy2';
  return (
    <g transform={`translate(0 ${y})`}>
      {[-1, 1].map((d) => (
        <Eye key={d} x={d * r * 0.3} y={-r * 0.08} r={e * (sh ? 1.2 : 1)} ry={e * (sh ? 1.45 : 1.2)} lx={lx} ly={ly} p={sh ? 0.38 : 0.58} skin={skin} closed={mood === 'laugh' ? 1 : blink(t, seed)} happy={mood === 'laugh'} brow={[sh ? 0.7 : 0.45, mood === 'worry' ? d * 18 : mood === 'sly' ? d * -12 : mood === 'sour' ? d * -16 : d * 4, 0]} bc={INK} line={INK} />
      ))}
      {sh ? (
        <ellipse cy={r * 0.34} rx={r * 0.09} ry={r * 0.13} fill="#6a2228" />
      ) : mood === 'worry' ? (
        <path d={`M${-r * 0.2} ${r * 0.38}q${r * 0.067} ${-r * 0.08} ${r * 0.133} 0t${r * 0.133} 0t${r * 0.133} 0`} stroke={INK} strokeWidth={r * 0.045} fill="none" strokeLinecap="round" />
      ) : mood === 'sour' ? (
        <path d={`M${-r * 0.16} ${r * 0.4}Q0 ${r * 0.28} ${r * 0.16} ${r * 0.4}`} stroke={INK} strokeWidth={r * 0.045} fill="none" strokeLinecap="round" />
      ) : ha ? (
        <path d={`M${-r * 0.2} ${r * 0.24}Q0 ${r * 0.5} ${r * 0.2} ${r * 0.24}Z`} fill="#6a2228" stroke={INK} strokeWidth={r * 0.03} strokeLinejoin="round" />
      ) : (
        <path d={`M${-r * 0.16} ${r * 0.3}Q0 ${r * 0.42} ${r * 0.16} ${r * 0.3}`} stroke={INK} strokeWidth={r * 0.045} fill="none" strokeLinecap="round" />
      )}
      {[-1, 1].map((d) => (
        <ellipse key={'b' + d} cx={d * r * 0.46} cy={r * 0.2} rx={r * 0.09} ry={r * 0.05} fill="#ff6f61" opacity={0.4} />
      ))}
    </g>
  );
};

/* ---- a round door from the office to a planet: brass ring, a pearl leaf that swings open, and a nameplate ---- */
export const Door: React.FC<{t: number; x: number; y: number; r: number; open: number; name: string; plate?: string; children?: any; id: string; glow?: string}> = ({t, x, y, r, open, name, plate = LEMON, children, id, glow = '#fff3c0'}) => {
  const o = cl(open);
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={id}>
          <circle r={r} />
        </clipPath>
      </defs>
      <ellipse cy={r * 1.2} rx={r * 0.9} ry={r * 0.08} fill="#3a2a7a" opacity={0.18} />
      <circle r={r * 1.14} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
      <circle r={r} fill={glow} />
      {o > 0.01 && <g clipPath={`url(#${id})`}>{children}</g>}
      {o > 0.01 && <Glow x={0} y={0} r={r * 1.6} c={glow} o={o * 0.3} />}
      {[...Array(12)].map((_, i) => {
        const g = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(g) * r * 1.07} cy={Math.sin(g) * r * 1.07} r={r * 0.028} fill="#fff6d0" stroke={INK} strokeWidth={2} />;
      })}
      {/* the leaf, hinged on the left */}
      <g transform={`translate(${-r} 0) scale(${Math.cos(o * Math.PI * 0.47)} 1) translate(${r} 0)`}>
        <circle r={r * 0.98} fill="url(#pChrome)" stroke={INK} strokeWidth={6} />
        <circle r={r * 0.62} fill="#cfe9ff" stroke={INK} strokeWidth={5} />
        <circle r={r * 0.62} fill={glow} opacity={0.35} />
        <path d={`M${-r * 0.4} ${-r * 0.3}A${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.1} ${-r * 0.52}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" />
        <rect x={r * 0.66} y={-r * 0.1} width={r * 0.24} height={r * 0.2} rx={r * 0.08} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
      </g>
      <g transform={`translate(0 ${-r * 1.36}) rotate(${sn(t, 3.7) * 1.5})`}>
        <rect x={-name.length * 17 - 34} y={-34} width={name.length * 34 + 68} height={68} rx={34} fill={plate} stroke={INK} strokeWidth={6} />
        <text textAnchor="middle" y={15} fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={INK}>
          {name}
        </text>
      </g>
    </g>
  );
};

/* ---- Ira's notebook list, which grows through the film ---- */
export const Notebook: React.FC<{t: number; x: number; y: number; s?: number; a?: number; rows: [string, number][]; title?: string; strike?: number}> = ({t, x, y, s = 1, a = 0, rows, title = 'A HOME'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.1) * 0.6}) scale(${s})`} strokeLinejoin="round">
    <rect x={-250} y={-200 + 14} width={500} height={420} rx={22} fill="#3a2a7a" opacity={0.2} />
    <rect x={-250} y={-210} width={500} height={420} rx={22} fill="url(#pPaper)" stroke={INK} strokeWidth={6} />
    <rect x={-250} y={-210} width={500} height={84} rx={22} fill="url(#pCoral)" stroke={INK} strokeWidth={6} />
    {[...Array(7)].map((_, i) => (
      <circle key={i} cx={-200 + i * 66} cy={-210} r={11} fill="#fff" stroke={INK} strokeWidth={4} />
    ))}
    <text x={0} y={-152} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#fff">
      {title}
    </text>
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M-220 ${-62 + i * 72}H220`} stroke="#9cc8ff" strokeWidth={3} />
    ))}
    {rows.map(([txt, a0], i) => {
      if (t < a0) return null;
      const n = Math.floor(cl((t - a0) / 0.7) * txt.length);
      return (
        <text key={i} x={-210} y={-76 + i * 72} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={INK}>
          {txt.slice(0, Math.max(1, n))}
        </text>
      );
    })}
  </g>
);

/* ---- molecules with faces ---- */
export const CO2: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood; seed?: number; a?: number; arms?: number}> = ({t, x, y, r = 34, mood = 'sly', seed = 0, a = 0, arms = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.3, seed) * 6})`}>
    {[-1, 1].map((d) => (
      <g key={d}>
        <rect x={d > 0 ? r * 0.6 : -r * 1.3} y={-r * 0.12} width={r * 0.7} height={r * 0.24} fill="#fff" stroke={INK} strokeWidth={r * 0.06} />
        <circle cx={d * r * 1.55} r={r * 0.62} fill="url(#pCoral)" stroke={INK} strokeWidth={r * 0.07} />
        <ellipse cx={d * r * 1.55 - r * 0.18} cy={-r * 0.24} rx={r * 0.16} ry={r * 0.08} fill="#fff" opacity={0.7} />
        {arms > 0 && <path d={`M${d * r * 2.05} ${-r * 0.2}q${d * r * 0.5} ${-r * 0.6 * arms} ${d * r * 0.3} ${-r * 1.1 * arms}`} stroke={INK} strokeWidth={r * 0.12} fill="none" strokeLinecap="round" />}
      </g>
    ))}
    <circle r={r * 0.78} fill="#5a5f78" stroke={INK} strokeWidth={r * 0.07} />
    <ellipse cx={-r * 0.24} cy={-r * 0.34} rx={r * 0.2} ry={r * 0.1} fill="#fff" opacity={0.45} />
    <PFace t={t} r={r * 0.78} mood={mood} seed={seed} skin="#5a5f78" />
  </g>
);
/** a molecule of air: two blue balls */
export const AirM: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood; seed?: number; c?: string; wave?: number}> = ({t, x, y, r = 26, mood = 'happy2', seed = 0, c = '#7fc8ff', wave = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.7, seed) * 10})`}>
    <circle cx={r * 0.7} cy={-r * 0.1} r={r * 0.8} fill={c} stroke={INK} strokeWidth={r * 0.08} />
    <circle cx={-r * 0.4} cy={r * 0.05} r={r} fill={c} stroke={INK} strokeWidth={r * 0.08} />
    <ellipse cx={-r * 0.7} cy={-r * 0.4} rx={r * 0.24} ry={r * 0.12} fill="#fff" opacity={0.7} />
    <g transform={`translate(${-r * 0.4} ${r * 0.05})`}>
      <PFace t={t} r={r} mood={mood} seed={seed} skin={c} />
    </g>
    {wave > 0 && <path d={`M${r * 1.3} ${-r * 0.4}q${r * 0.4} ${-r * 0.4} ${r * 0.3 + sn(t, 0.4, seed) * r * 0.3} ${-r * 1.1}`} stroke={INK} strokeWidth={r * 0.14} fill="none" strokeLinecap="round" opacity={wave} />}
  </g>
);
/** a fast, dangerous particle from the Sun */
export const Zip: React.FC<{t: number; x: number; y: number; r?: number; a?: number; seed?: number; mood?: Mood}> = ({t, x, y, r = 22, a = 0, seed = 0, mood = 'sour'}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M0 0L${-r * 4 * Math.cos((a * Math.PI) / 180)} ${-r * 4 * Math.sin((a * Math.PI) / 180)}`} stroke="#ffb04a" strokeWidth={r * 0.8} strokeLinecap="round" opacity={0.45} />
    <g transform={`rotate(${t * 300 + seed * 50})`}>
      <path d={[...Array(16)].map((_, i) => {
        const g = (i / 16) * Math.PI * 2,
          q = i % 2 ? r * 0.7 : r * 1.2;
        return `${i ? 'L' : 'M'}${Math.cos(g) * q} ${Math.sin(g) * q}`;
      }).join(' ') + 'Z'} fill="url(#pTang)" stroke={INK} strokeWidth={r * 0.1} />
    </g>
    <PFace t={t} r={r * 0.7} mood={mood} seed={seed} skin="#ff8a1f" />
  </g>
);

/* ---- a ring of keys, one tag per planet ---- */
export const Keys: React.FC<{t: number; x: number; y: number; s?: number; n?: number; a?: number; sw?: number}> = ({t, x, y, s = 1, n = 7, a = 0, sw = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <circle r={34} fill="none" stroke="url(#pBrass)" strokeWidth={9} />
    <circle r={34} fill="none" stroke={INK} strokeWidth={2} />
    {[...Array(n)].map((_, i) => {
      const g = 40 + (i - (n - 1) / 2) * 15 + sn(t, 0.9, i * 0.13) * 6 * sw;
      const C = [CORAL, LEMON, MINT, '#a8c8ff', TANGERINE, '#ffb0e0', '#8fe8e0', PEARL][i % 8];
      return (
        <g key={i} transform={`rotate(${g + 40}) translate(0 34)`}>
          <rect x={-8} y={0} width={16} height={58} rx={6} fill="url(#pBrass)" stroke={INK} strokeWidth={3} />
          <path d="M8 40h10v6h-10M8 50h14v6h-14" fill="url(#pBrass)" stroke={INK} strokeWidth={2.5} />
          <circle cy={-2} r={13} fill="url(#pBrass)" stroke={INK} strokeWidth={3} />
          <circle cy={-2} r={5} fill={INK} />
          <rect x={-14} y={62} width={28} height={22} rx={8} fill={C} stroke={INK} strokeWidth={3} />
        </g>
      );
    })}
  </g>
);

/* ---- a blanket: a quilted coral or mint slab ---- */
export const Blanket: React.FC<{x: number; y: number; w: number; h?: number; c?: string; a?: number}> = ({x, y, w, h = 44, c = 'url(#pCoral)', a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.45} fill={c} stroke={INK} strokeWidth={4} />
    {[...Array(Math.max(1, Math.floor(w / 70)))].map((_, i, A) => (
      <path key={i} d={`M${-w / 2 + ((i + 1) * w) / (A.length + 1)} ${-h / 2 + 6}v${h - 12}`} stroke="#fff" strokeWidth={3} strokeDasharray="6 7" opacity={0.75} />
    ))}
    <rect x={-w / 2 + 12} y={-h / 2 + 6} width={w - 24} height={h * 0.2} rx={h * 0.1} fill="#fff" opacity={0.35} />
  </g>
);

/* ---- a small modern home, whose roof can lift off ---- */
export const House: React.FC<{t: number; x: number; y: number; s?: number; roof?: number}> = ({t, x, y, s = 1, roof = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={4} rx={190} ry={16} fill="#5a2a1a" opacity={0.25} />
    <rect x={-150} y={-190} width={300} height={190} rx={10} fill="url(#pPaper)" stroke={INK} strokeWidth={6} />
    <rect x={-40} y={-110} width={80} height={110} rx={10} fill="url(#pCoral)" stroke={INK} strokeWidth={5} />
    {[-100, 100].map((d) => (
      <g key={d}>
        <rect x={d - 34} y={-150} width={68} height={60} rx={10} fill="#bfe6ff" stroke={INK} strokeWidth={5} />
        <path d={`M${d - 20} -140l20 40`} stroke="#fff" strokeWidth={6} opacity={0.8} />
      </g>
    ))}
    <g transform={`translate(${roof * 60} ${-190 - roof * 340}) rotate(${roof * 24})`}>
      <path d="M-180 0L0 -120L180 0Z" fill="url(#pMint)" stroke={INK} strokeWidth={6} />
      <path d="M-150 -14L0 -104" stroke="#fff" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
    </g>
  </g>
);

/* ---- the lead weight that melts ---- */
export const Lead: React.FC<{x: number; y: number; s?: number; melt: number; t: number}> = ({x, y, s = 1, melt, t}) => {
  const m = cl(melt);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={6} rx={170} ry={22} fill="#3a2a7a" opacity={0.2} />
      <ellipse cy={0} rx={160} ry={30} fill="url(#pChrome)" stroke={INK} strokeWidth={5} />
      {m > 0 && <ellipse cy={-6} rx={40 + m * 92} ry={10 + m * 12} fill="url(#pLead)" stroke={INK} strokeWidth={4} />}
      {m > 0 && <ellipse cx={-20 - m * 20} cy={-10} rx={18 + m * 30} ry={4} fill="#fff" opacity={0.6} />}
      <g transform={`translate(0 ${-6}) scale(${1 + m * 0.6} ${1 - m * 0.95})`}>
        <path d="M0 -150Q12 -150 14 -134L60 -14Q60 0 0 0Q-60 0 -60 -14L-14 -134Q-12 -150 0 -150Z" fill="url(#pLead)" stroke={INK} strokeWidth={5} />
        <circle cy={-150} r={14} fill="none" stroke={INK} strokeWidth={6} />
        <text y={-40} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#fff" opacity={1 - m}>
          Pb
        </text>
        <path d="M-30 -110L-46 -30" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      </g>
      {m > 0.2 &&
        [0, 1, 2].map((i) => {
          const q = (t * 0.9 + i / 3) % 1;
          return <path key={i} d={`M${-40 + i * 40} ${-30 - q * 120}q14 -20 0 -40q-14 -20 0 -40`} stroke="#fff" strokeWidth={6} fill="none" opacity={(1 - q) * 0.7} strokeLinecap="round" />;
        })}
    </g>
  );
};

/* ---- the thermostat of the Earth, with little hands nudging it ---- */
export const Dial: React.FC<{t: number; x: number; y: number; r?: number; v: number; hands?: number}> = ({t, x, y, r = 150, v, hands = 0}) => {
  const g = -130 + 260 * cl(v);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <circle r={r * 1.12} fill="url(#pChrome)" stroke={INK} strokeWidth={6} />
      <circle r={r} fill={PEARL} stroke={INK} strokeWidth={5} />
      <path d={`M${Math.cos((-220 * Math.PI) / 180) * r * 0.8} ${Math.sin((-220 * Math.PI) / 180) * r * 0.8}A${r * 0.8} ${r * 0.8} 0 1 1 ${Math.cos((40 * Math.PI) / 180) * r * 0.8} ${Math.sin((40 * Math.PI) / 180) * r * 0.8}`} stroke="url(#pTang)" strokeWidth={r * 0.14} fill="none" strokeLinecap="round" />
      <path d={`M${Math.cos((-220 * Math.PI) / 180) * r * 0.8} ${Math.sin((-220 * Math.PI) / 180) * r * 0.8}A${r * 0.8} ${r * 0.8} 0 0 1 ${Math.cos((-130 * Math.PI) / 180) * r * 0.8} ${Math.sin((-130 * Math.PI) / 180) * r * 0.8}`} stroke="#5fb0ff" strokeWidth={r * 0.14} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${g})`}>
        <path d={`M-${r * 0.08} 0L0 ${-r * 0.7}L${r * 0.08} 0Z`} fill="#e0283c" stroke={INK} strokeWidth={4} />
      </g>
      <circle r={r * 0.14} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
      {hands > 0 &&
        [...Array(7)].map((_, i) => {
          const a0 = ((g - 60 + i * 9) * Math.PI) / 180 - Math.PI / 2,
            push = sn(t, 0.5, i * 0.17) * 8;
          const hx = Math.cos(a0) * (r * 1.18 + push),
            hy = Math.sin(a0) * (r * 1.18 + push);
          return (
            <g key={i} opacity={cl(hands * 7 - i)} transform={`translate(${hx} ${hy}) rotate(${(a0 * 180) / Math.PI + 90})`}>
              <path d={`M0 0v${60 + i * 6}`} stroke="#d48c5e" strokeWidth={10} strokeLinecap="round" />
              <path d={`M0 0v${60 + i * 6}`} stroke={['#ff6f61', '#2f6bff', '#5fe0b0', '#ffe14d', '#ff8a1f', '#ffffff', '#a070ff'][i]} strokeWidth={14} strokeLinecap="butt" strokeDasharray={`0 ${30 + i * 6} 40`} />
              <circle r={13} fill="#d48c5e" stroke={INK} strokeWidth={3} />
            </g>
          );
        })}
    </g>
  );
};

/** small letters: drawings not to scale */
export const NotToScale: React.FC<{x?: number; y?: number; o?: number}> = ({x = 1820, y = 1020, o = 1}) => (
  <text x={x} y={y} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={28} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={o}>
    Sizes and distances not to scale
  </text>
);

/** a big number card on a stand: used for temperatures */
export const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 1, c = '#e0283c', children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.2, b));
  const w = children.length * 62 + 80;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.7) * 4}) scale(${p * s}) rotate(${sn(t, 3.9) * 1.5})`}>
      <rect x={-w / 2} y={-70 + 10} width={w} height={140} rx={36} fill="#3a2a7a" opacity={0.2} />
      <rect x={-w / 2} y={-70} width={w} height={140} rx={36} fill={PEARL} stroke={INK} strokeWidth={8} />
      <text textAnchor="middle" y={34} fontFamily={fontFamily} fontWeight={800} fontSize={100} fill={c}>
        {children}
      </text>
    </g>
  );
};

/** heat shimmer: wavy lines rising */
export const Heat: React.FC<{t: number; x0: number; x1: number; y: number; h?: number; n?: number; o?: number; c?: string}> = ({t, x0, x1, y, h = 300, n = 10, o = 0.5, c = '#fff4d0'}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.6 + rnd(i * 3)) % 1,
        x = mix(x0, x1, rnd(i * 7));
      return <path key={i} d={`M${x} ${y - q * h}q12 -20 0 -40t0 -40t0 -40`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />;
    })}
  </g>
);

/** steam puffs leaving something hot */
export const Steam: React.FC<{t: number; x: number; y: number; s?: number; n?: number; o?: number}> = ({t, x, y, s = 1, n = 5, o = 0.8}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.7 + i / n) % 1;
      return <circle key={i} cx={x + sn(t, 1.4, i * 0.2) * 14 * s + (i - n / 2) * 6 * s} cy={y - q * 140 * s} r={(10 + q * 26) * s} fill="#fff" opacity={o * (1 - q)} />;
    })}
  </g>
);

export {eio, eo, mixc};
