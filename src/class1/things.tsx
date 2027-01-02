// Animals and things. Some things are pictures (they have to be packed), the others are drawn here and are always there.
import React, {useContext} from 'react';
import {fontFamily} from '@kit';
import {ANIMALS, THINGS} from './cast';
import {Placed, move, now, type Moves, type Track} from './move';
import {Art, World, has, size} from './pics';
import {Face, type Mood, type Talk} from './who';

const INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
type Drawn = {w: number; h: number; draw: (c?: string, text?: string) => React.ReactNode};
const Book = (c: string, d: string, y = 0, x = 0, w = 170) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-34} width={w} height={34} rx={6} fill={c} {...K} />
    <rect x={-w / 2 + 14} y={-26} width={w - 11} height={18} fill="#fff8e6" stroke={INK} strokeWidth={3} />
    <path d={`M${-w / 2 + 20} -17H${w / 2 - 6}`} stroke="#d8c7a0" strokeWidth={2.5} />
    <rect x={-w / 2} y={-34} width={20} height={34} rx={6} fill={d} {...K} strokeWidth={4} />
  </g>
);
/** things drawn in code: bottom middle at 0,0, in their own size. `c` changes their main colour, `text` what is written on a block, a slate or a sign */
export const DRAWN: Record<string, Drawn> = {
  stool: {w: 190, h: 150, draw: (c = '#f4b63f') => (
    <g {...K}>
      <path d="M-62 -128L-84 0H-62L-36 -128Z" fill="#c9802f" />
      <path d="M62 -128L84 0H62L36 -128Z" fill="#b06c25" />
      <path d="M-66 -52H66V-34H-70Z" fill="#dc9640" />
      <path d="M-22 -128L-26 0H-6L-2 -128Z" fill="#b06c25" opacity={0} />
      <ellipse cy={-122} rx={92} ry={22} fill="#b06c25" />
      <ellipse cy={-132} rx={92} ry={20} fill={c} />
      <path d="M-66 -138Q-20 -148 34 -144" stroke="#fff" opacity={0.55} fill="none" strokeWidth={7} />
    </g>
  )},
  chair: {w: 180, h: 270, draw: (c = '#5fb6e6') => (
    <g {...K}>
      <path d="M-66 -130V0H-48V-130ZM66 -130V0H48V-130Z" fill="#c9802f" />
      <rect x={-72} y={-268} width={144} height={92} rx={22} fill={c} />
      <path d="M-58 -180V-130M58 -180V-130" strokeWidth={14} stroke="#c9802f" />
      <rect x={-82} y={-148} width={164} height={28} rx={12} fill={c} />
      <path d="M-48 -250H30" stroke="#fff" opacity={0.5} strokeWidth={7} />
    </g>
  )},
  book: {w: 170, h: 36, draw: (c = '#ef6a5a') => Book(c, '#b8433a')},
  books: {w: 190, h: 108, draw: () => <g>{Book('#4c9ed9', '#2f6fa3', 0, 0, 186)}{Book('#f4b63f', '#c98420', -35, -8, 164)}{Book('#ef6a5a', '#b8433a', -70, 7, 172)}</g>},
  box: {w: 190, h: 150, draw: (c = '#dca866') => (
    <g {...K}>
      <rect x={-92} y={-140} width={184} height={140} rx={6} fill={c} />
      <path d="M-92 -140H92V-112H-92Z" fill="#fff" opacity={0.22} stroke="none" />
      <rect x={-18} y={-140} width={36} height={140} fill="#f2d9a8" strokeWidth={3} />
    </g>
  )},
  bucket: {w: 150, h: 150, draw: (c = '#49b6c9') => (
    <g {...K}>
      <path d="M-64 -120Q0 -210 64 -120" fill="none" stroke="#8b98a5" strokeWidth={8} />
      <path d="M-70 -122L-52 -6Q0 10 52 -6L70 -122Z" fill={c} />
      <path d="M-54 -104L-42 -16" stroke="#fff" opacity={0.5} strokeWidth={9} />
      <ellipse cy={-122} rx={70} ry={16} fill="#2d8799" />
    </g>
  )},
  pillow: {w: 220, h: 84, draw: (c = '#b99be8') => (
    <g {...K}>
      <path d="M-104 -66Q0 -96 104 -66Q116 -40 104 -10Q0 8 -104 -10Q-116 -40 -104 -66Z" fill={c} />
      <path d="M-82 -60Q-10 -78 60 -68" stroke="#fff" opacity={0.55} strokeWidth={7} fill="none" />
      <path d="M-104 -66l-12 -10M104 -66l12 -10M-104 -10l-12 8M104 -10l12 8" />
    </g>
  )},
  pot: {w: 190, h: 130, draw: (c = '#c9d3dc') => (
    <g {...K}>
      <path d="M-86 -96Q-96 0 -50 0H50Q96 0 86 -96Z" fill={c} />
      <path d="M-66 -78Q-70 -28 -42 -16" stroke="#fff" opacity={0.8} strokeWidth={9} fill="none" />
      <rect x={-100} y={-110} width={200} height={22} rx={11} fill="#e6edf2" />
      <path d="M-20 -110q20 -34 40 0" fill="#e6edf2" />
    </g>
  )},
  drum: {w: 170, h: 130, draw: (c = '#ef5f5f') => (
    <g {...K}>
      <path d="M-80 -108V-18Q0 16 80 -18V-108Z" fill={c} />
      <path d="M-80 -92L-46 -8L-8 -88L26 -4L56 -90L80 -24" fill="none" stroke="#ffe08a" strokeWidth={6} />
      <ellipse cy={-108} rx={80} ry={22} fill="#fff3d8" />
    </g>
  )},
  block: {w: 120, h: 120, draw: (c = '#5fc07a', text = '') => (
    <g {...K}>
      <rect x={-58} y={-116} width={116} height={116} rx={16} fill={c} />
      <rect x={-44} y={-102} width={88} height={88} rx={10} fill="#fff8e6" strokeWidth={3} />
      <text y={-34} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={c} stroke="none">{text}</text>
    </g>
  )},
  slate: {w: 230, h: 180, draw: (c = '#2f6b58', text = '') => (
    <g {...K}>
      <rect x={-112} y={-176} width={224} height={176} rx={12} fill="#d99b4e" />
      <rect x={-94} y={-158} width={188} height={140} rx={4} fill={c} strokeWidth={4} />
      <text y={-58} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={84} fill="#fff" stroke="none">{text}</text>
    </g>
  )},
  sign: {w: 220, h: 220, draw: (c = '#ffd95a', text = '') => (
    <g {...K}>
      <rect x={-10} y={-120} width={20} height={120} fill="#c9802f" />
      <rect x={-106} y={-214} width={212} height={112} rx={18} fill={c} />
      <text y={-138} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={58} fill="#4a2717" stroke="none">{text}</text>
    </g>
  )},
  pencil: {w: 40, h: 220, draw: (c = '#ffc93a') => (
    <g {...K}>
      <path d="M-18 -46L0 0L18 -46Z" fill="#f3d3a4" />
      <path d="M-6 -15L0 0L6 -15Z" fill={INK} />
      <rect x={-18} y={-186} width={36} height={140} fill={c} />
      <path d="M-6 -180V-50M7 -180V-50" strokeWidth={2.5} opacity={0.5} />
      <rect x={-18} y={-216} width={36} height={32} rx={8} fill="#f58a98" />
    </g>
  )},
  umbrella: {w: 260, h: 250, draw: (c = '#ef5f5f') => (
    <g {...K}>
      <path d="M0 -236V-16Q0 2 -16 0Q-30 -2 -28 -18" fill="none" strokeWidth={9} />
      <path d="M-128 -116Q-120 -236 0 -240Q120 -236 128 -116Q106 -138 84 -116Q62 -138 42 -116Q20 -138 0 -116Q-20 -138 -42 -116Q-62 -138 -84 -116Q-106 -138 -128 -116Z" fill={c} />
      <path d="M0 -240Q-46 -190 -42 -116Q-20 -138 0 -116Q20 -138 42 -116Q46 -190 0 -240Z" fill="#fff" opacity={0.4} />
    </g>
  )},
  kite: {w: 180, h: 240, draw: (c = '#ef5f9a') => (
    <g {...K}>
      <path d="M0 -240L88 -140L0 -30L-88 -140Z" fill={c} />
      <path d="M0 -240L88 -140H-88Z" fill="#ffd34d" />
      <path d="M0 -240V-30M-88 -140H88" strokeWidth={4} />
      <path d="M0 -30q24 14 0 26" fill="none" strokeWidth={4} />
    </g>
  )},
  star: {w: 120, h: 116, draw: (c = '#ffd23a') => <path d="M0 -112L17 -76L58 -70L29 -41L36 0L0 -19L-36 0L-29 -41L-58 -70L-17 -76Z" fill={c} {...K} />},
  leaf: {w: 110, h: 70, draw: (c = '#63b94f') => (
    <g {...K}>
      <path d="M-52 -4Q-46 -70 54 -66Q46 4 -52 -4Z" fill={c} />
      <path d="M-44 -8Q0 -32 42 -58" fill="none" strokeWidth={3.5} />
    </g>
  )},
  flower: {w: 90, h: 130, draw: (c = '#ff8fb3') => (
    <g {...K}>
      <path d="M0 -70V0M0 -22q24 -22 34 -6q-12 16 -34 10" fill="#63b94f" stroke="#3f7d35" strokeWidth={6} />
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`translate(0 -88) rotate(${a})`} cy={-22} rx={16} ry={20} fill={c} strokeWidth={4} />)}
      <circle cy={-88} r={13} fill="#ffd23a" strokeWidth={4} />
    </g>
  )},
  apple: {w: 110, h: 120, draw: (c = '#ec4b46') => (
    <g {...K}>
      <path d="M0 -88Q-58 -106 -54 -46Q-48 4 -14 0Q0 -6 14 0Q48 4 54 -46Q58 -106 0 -88Z" fill={c} />
      <path d="M0 -86Q0 -108 12 -116" fill="none" strokeWidth={6} />
      <path d="M8 -98Q26 -122 46 -108Q34 -90 8 -98Z" fill="#63b94f" strokeWidth={4} />
      <path d="M-36 -66Q-38 -44 -30 -28" stroke="#fff" opacity={0.6} strokeWidth={8} fill="none" />
    </g>
  )},
  egg: {w: 80, h: 100, draw: (c = '#fff3dc') => <g {...K}><path d="M0 -98C34 -98 42 -46 40 -32C38 -10 20 0 0 0C-20 0 -38 -10 -40 -32C-42 -46 -34 -98 0 -98Z" fill={c} /><path d="M-22 -62Q-20 -78 -8 -84" stroke="#fff" strokeWidth={7} fill="none" /></g>},
  cup: {w: 110, h: 90, draw: (c = '#7cc6ee') => (
    <g {...K}>
      <path d="M34 -66q34 0 28 26q-6 20 -36 18" fill="none" strokeWidth={11} />
      <path d="M-44 -84H44L36 -10Q0 6 -36 -10Z" fill={c} />
      <ellipse cy={-84} rx={44} ry={10} fill="#b5763e" />
    </g>
  )},
  plate: {w: 220, h: 50, draw: (c = '#e3eaf0') => <g {...K}><ellipse cy={-22} rx={108} ry={22} fill={c} /><ellipse cy={-26} rx={74} ry={12} fill="#f8fbfd" strokeWidth={3} /></g>},
  stone: {w: 130, h: 70, draw: (c = '#b9b4c6') => <g {...K}><path d="M-62 0Q-70 -40 -30 -56Q10 -76 44 -50Q72 -26 60 0Z" fill={c} /><path d="M-34 -42Q-10 -56 16 -50" stroke="#fff" opacity={0.6} fill="none" strokeWidth={7} /></g>},
  cap: {w: 130, h: 60, draw: (c = '#4c9ed9') => <g {...K}><path d="M-52 -6Q-52 -60 0 -60Q52 -60 52 -6Z" fill={c} /><path d="M20 -14Q70 -18 80 0Q40 8 -52 -4Z" fill="#2f6fa3" /><circle cy={-60} r={6} fill="#2f6fa3" strokeWidth={3} /></g>},
  hanky: {w: 120, h: 90, draw: (c = '#fff') => <g {...K}><path d="M-56 -84Q0 -74 56 -84L50 -4Q0 -14 -50 -4Z" fill={c} /><path d="M-44 -72Q0 -64 44 -72" stroke="#f27d9a" fill="none" /></g>},
};
/** the height of a thing when it is w wide: put the next thing on top of it */
export const high = (id: string, w?: number): number => {
  if (DRAWN[id]) return (DRAWN[id].h * (w ?? DRAWN[id].w)) / DRAWN[id].w;
  const [W, H] = size(id);
  return (H * (w ?? THINGS[id] ?? 150)) / W;
};

export type ThingProps = Moves & {
  /** a picture (mango, gift, ball ...) or something drawn (stool, book, box ...) */
  id: Track<string>;
  /** width in pixels */
  w?: number;
  /** main colour (drawn things only) */
  c?: string;
  /** what is written on it (block, slate, sign) */
  text?: string;
  /** shadow, 0 = none */
  shade?: number;
  /** no breathing: for things in a hand or in a pile */
  still?: boolean;
  /** gives it a living face with this mood */
  face?: Track<Mood>;
  /** where the face sits: [across, up, width], in parts of the thing; the middle is [0, 0.55, 0.6] */
  faceAt?: [number, number, number];
  /** its mouth moves between these two moments (needs a face) */
  talk?: Talk;
};
/** anything that is not alive. x = the middle, y = the bottom */
export const Thing: React.FC<ThingProps> = (p) => {
  const world = useContext(World),
    id = now(p.id, p.t),
    d = DRAWN[id];
  if (!d && !has(id)) throw new Error(`There is no thing called "${id}". Drawn: ${Object.keys(DRAWN).join(', ')}. Pictures: ${Object.keys(THINGS).join(', ')}`);
  const w = p.w ?? (d ? d.w : (THINGS[id] ?? 150)),
    h = high(id, w),
    s = p.s ?? 1,
    m = move({...p, y: p.y ?? world.floor}, h * s, w * s, 'slide', p.id);
  if (p.still) m.sy = m.sx = m.sx > 0.99 ? s : m.sx;
  return (
    <Placed m={m} H={h} W={w} shade={p.shade ?? 1} id={id}>
      {d ? <g transform={`scale(${w / d.w})`}>{d.draw(p.c, p.text)}</g> : <Art id={id} x={-w / 2} y={-h * 0.985} w={w} />}
      {p.face && <Face t={p.t} x={(p.faceAt?.[0] ?? 0) * w} y={-h * (p.faceAt?.[1] ?? 0.55)} w={w * (p.faceAt?.[2] ?? 0.6)} mood={p.face} talk={p.talk} seed={id.length * 0.31} />}
    </Placed>
  );
};

export type AnimalProps = Moves & {
  /** the picture, or [[time, picture], ...]: cat_sit cat_walk cat_shock cat_sleep, dog_sit dog_run dog_sad dog_tilt, monkey_sit monkey_jump monkey_think, mouse elephant elephant_sad cow hen chick duck snake camel bear tortoise crow goat */
  id: Track<string>;
  /** another picture while it moves along (cat_walk and dog_run come by themselves) */
  go?: string;
  /** height of a grown-up in this picture: a Stage sets it */
  h?: number;
  shade?: number;
};
/** an animal that acts; its face is painted. x = the middle, y = the feet. All of them look to the right */
export const Animal: React.FC<AnimalProps> = (p) => {
  const world = useContext(World),
    h = p.h ?? world.h,
    s = p.s ?? 1;
  let id = now(p.id, p.t);
  const info = (i: string) => {
    if (!ANIMALS[i]) throw new Error(`There is no animal picture "${i}". There are: ${Object.keys(ANIMALS).join(', ')}`);
    return ANIMALS[i];
  };
  const y = p.y ?? world.floor;
  let H = info(id).tall * h,
    m = move({...p, y}, H * s, H * s, info(id).gait, p.id);
  if (m.moving) {
    const run = p.go ?? ({cat_sit: 'cat_walk', dog_sit: 'dog_run', dog_tilt: 'dog_run', monkey_sit: 'monkey_jump', monkey_think: 'monkey_jump'} as Record<string, string>)[id];
    if (run) {
      id = run;
      H = info(id).tall * h;
      m = move({...p, y}, H * s, H * s, info(id).gait, p.id);
    }
  }
  const [W0, H0] = size(id),
    w = (W0 * H) / H0;
  return (
    <Placed m={m} H={H} W={w} shade={p.shade ?? 0.9} id={id}>
      <Art id={id} x={-w / 2} y={-H * 0.985} w={w} />
    </Placed>
  );
};
