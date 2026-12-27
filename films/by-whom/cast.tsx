// The cast of this film. People and places are painted (pictures.json). The words are actors too, and they are built here:
// coral = the doer, honey yellow = the thing acted on, sky blue = the form of be, royal blue = the verb itself, aqua = by.
import React from 'react';
import {GOLD, Pic, Place, Spark, back, blink, cl, ei, eio, eo, fontFamily, mix, pr, rnd, sn, type P, type View} from '@kit';

export const INK = '#4a342a'; // the soft dark line of the paintings
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** the camera for a scene that is pinned to its painting: everything inside lives in the painting's own coordinates */
export const Set: React.FC<{id: string; v: View; children?: any; blur?: boolean}> = ({id, v, children, blur}) => (
  <Place id={blur ? id + '_blur' : id} v={v} d={1}>
    {children}
  </Place>
);

/* ------------------------------------------------------------------ people ------------------------------------------------------------------ */
export type Feel = 'calm' | 'smile' | 'happy' | 'laugh' | 'shock' | 'worry' | 'sad' | 'sly' | 'stern' | 'prim' | 'guilty' | 'serene' | 'sour' | 'brave';
type Who = 'nani' | 'boy' | 'girl' | 'tiny' | 'grandpa';
/** f = the point between the eyes in the picture's own pixels, g = half the distance between them, turn = where the nose points (-1 left, 1 right) */
type Pose = {who: Who; f: [number, number]; g: number; tilt?: number; turn?: number; foot: [number, number]};
const POSES = {
  naniask: {who: 'nani', f: [298, 148], g: 34, foot: [305, 1240]},
  nanilook: {who: 'nani', f: [386, 158], g: 27, tilt: 9, turn: 0.75, foot: [255, 1180]},
  nanipull: {who: 'nani', f: [372, 178], g: 26, tilt: 2, turn: 0.75, foot: [330, 1262]},
  naniwipe: {who: 'nani', f: [242, 148], g: 34, foot: [245, 1235]},
  boyprim: {who: 'boy', f: [230, 160], g: 33, foot: [228, 1310]},
  boypoint: {who: 'boy', f: [237, 152], g: 26, turn: 0.75, foot: [320, 1262]},
  girlsorry: {who: 'girl', f: [258, 164], g: 29, tilt: 9, turn: 0.3, foot: [225, 1200]},
  girlpoint: {who: 'girl', f: [443, 148], g: 27, turn: -0.7, foot: [505, 1200]},
  tinyclean: {who: 'tiny', f: [268, 158], g: 36, foot: [268, 930]},
  tinyreach: {who: 'tiny', f: [370, 162], g: 29, tilt: -6, turn: 0.6, foot: [285, 975]},
  tinybrave: {who: 'tiny', f: [288, 148], g: 31, turn: 0.5, foot: [280, 960]},
  grandpa: {who: 'grandpa', f: [430, 136], g: 34, foot: [430, 1312]},
} satisfies Record<string, Pose>;
export type PoseId = keyof typeof POSES;
/** everyone is measured against Nani, who is 1236 picture pixels from sole to hair. The smallest is painted too tall: she must be half of Nani. */
const TALL: Record<Who, number> = {nani: 1, boy: 1, girl: 0.955, tiny: 0.66, grandpa: 1.0};
const LOOK: Record<Who, {skin: string; dark: string; brow: string; lip: string; lash?: boolean; iris: string}> = {
  nani: {skin: '#d2935f', dark: '#a9683e', brow: '#8f8c8c', lip: '#a4473f', lash: true, iris: '#4d3222'},
  boy: {skin: '#d7986a', dark: '#ad6b45', brow: '#2b2422', lip: '#9c4a3c', iris: '#3d271c'},
  girl: {skin: '#d7986a', dark: '#ad6b45', brow: '#2b2422', lip: '#b04a4a', lash: true, iris: '#3d271c'},
  tiny: {skin: '#dda271', dark: '#b37249', brow: '#2b2422', lip: '#b84a48', lash: true, iris: '#3d271c'},
  grandpa: {skin: '#c58a63', dark: '#99603f', brow: '#e9e6e2', lip: '#97493b', iris: '#3d271c'},
};
/** 0..1: how far a mouth is open while somebody speaks between two moments */
export const talk = (t: number, a: number, b: number) => (t < a || t > b ? 0 : 0.25 + 0.75 * Math.abs(Math.sin(t * 11) * Math.sin(t * 6.3 + 1)));

const Face: React.FC<{t: number; p: Pose; mood: Feel; lx: number; ly: number; say: number; shut: number; seed: number}> = ({t, p, mood, lx, ly, say, shut, seed}) => {
  const c = LOOK[p.who],
    turn = p.turn || 0,
    g = p.g,
    K = p.who === 'tiny' ? 1.14 : 1,
    big = mood === 'shock' ? 1.22 : mood === 'worry' || mood === 'guilty' || mood === 'brave' ? 1.06 : 1,
    closed = mood === 'happy' || mood === 'laugh' || mood === 'serene' ? 1 : Math.max(shut, blink(t, seed)),
    lid = mood === 'sly' || mood === 'prim' ? 0.42 : mood === 'sad' || mood === 'sour' ? 0.34 : mood === 'stern' ? 0.28 : 0,
    // brows: how high, and how much the inner end is lifted
    [bh, bt] = ({calm: [0, 0], smile: [3, 2], happy: [6, 3], laugh: [8, 4], shock: [13, 6], worry: [6, 15], sad: [3, 17], sly: [2, -9], stern: [-4, -15], prim: [9, 2], guilty: [7, 13], serene: [3, 6], sour: [-1, 9], brave: [0, -8]} as Record<Feel, [number, number]>)[mood],
    my = 54 + (p.who === 'grandpa' ? 34 : 0),
    mx = turn * 9;
  const eye = (d: number) => {
    const far = d * turn > 0 ? 1 - Math.abs(turn) * 0.24 : 1,
      rx = 12.5 * K * big * far,
      ry = 16 * K * big,
      x = d * g,
      up = closed > 0.85;
    return (
      <g key={d} transform={`translate(${x} 0)`}>
        {up ? (
          <path
            d={mood === 'happy' || mood === 'laugh' ? `M${-rx} 4Q0 ${-ry * 0.95} ${rx} 4` : `M${-rx} -1Q0 ${ry * 0.75} ${rx} -1`}
            stroke={INK}
            strokeWidth={4.4}
            fill="none"
            strokeLinecap="round"
          />
        ) : (
          <g>
            <ellipse rx={rx} ry={ry} fill="#fffaf2" />
            <ellipse cx={cl(lx, -1, 1) * rx * 0.38} cy={cl(ly, -1, 1) * ry * 0.34} rx={rx * (mood === 'shock' ? 0.42 : 0.62)} ry={ry * (mood === 'shock' ? 0.36 : 0.58)} fill={c.iris} />
            <circle cx={cl(lx, -1, 1) * rx * 0.38 + rx * 0.2} cy={cl(ly, -1, 1) * ry * 0.34 - ry * 0.22} r={rx * 0.2} fill="#fff" />
            {(lid > 0 || closed > 0.05) && <path d={`M${-rx - 1.5} ${-ry - 2}H${rx + 1.5}V${mix(-ry, ry, Math.max(lid, closed)) - 1}Q0 ${mix(-ry, ry, Math.max(lid, closed)) + 4} ${-rx - 1.5} ${mix(-ry, ry, Math.max(lid, closed)) - 1}Z`} fill={c.skin} />}
            <path
              d={`M${-rx - 1} ${mix(-ry * 0.25, ry, Math.max(lid * 0.7, closed))}Q0 ${mix(-ry * 1.75, ry * 1.1, Math.max(lid * 0.75, closed))} ${rx + 1} ${mix(-ry * 0.25, ry, Math.max(lid * 0.7, closed))}`}
              stroke={INK}
              strokeWidth={4.2}
              fill="none"
              strokeLinecap="round"
            />
            {c.lash && <path d={`M${d * rx} ${-ry * 0.3}l${d * 6} -5`} stroke={INK} strokeWidth={3.6} strokeLinecap="round" />}
          </g>
        )}
        <path
          d={`M${-15 * far} 2Q0 -6 ${15 * far} 2`}
          transform={`translate(${d * 1.5} ${-ry - 10 - bh}) rotate(${d * bt + (mood === 'sly' && d > 0 ? -8 : 0)})`}
          stroke={c.brow}
          strokeWidth={p.who === 'nani' || p.who === 'grandpa' ? 6.5 : 6}
          fill="none"
          strokeLinecap="round"
        />
      </g>
    );
  };
  const open = say > 0.05 && !['laugh', 'shock'].includes(mood);
  return (
    <g transform={`translate(${p.f[0]} ${p.f[1]}) rotate(${p.tilt || 0})`}>
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * (g + 9) + turn * 3} cy={31} rx={10 * (d * turn > 0 ? 0.7 : 1)} ry={6.5} fill="#ef5a4a" opacity={0.26} />
      ))}
      {[-1, 1].map(eye)}
      <path d={turn ? `M${turn * 9} 12Q${turn * 21} 29 ${turn * 6} 31` : 'M-5 29Q0 34 6 29'} stroke={c.dark} strokeWidth={3.8} fill="none" strokeLinecap="round" />
      {p.who === 'nani' && <path d={`M${-24 + mx} 40q-6 8 -3 16M${24 + mx} 40q6 8 3 16`} stroke={c.dark} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.6} />}
      <g transform={`translate(${mx} ${my})`}>
        {mood === 'laugh' || (mood === 'happy' && !open) ? (
          <g>
            <path d={`M-18 -5Q0 0 18 -5Q16 ${mood === 'laugh' ? 20 : 13} 0 ${mood === 'laugh' ? 20 : 13}Q-16 ${mood === 'laugh' ? 20 : 13} -18 -5Z`} fill="#7a2630" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <path d="M-14 -2Q0 2 14 -2L12 3Q0 6 -12 3Z" fill="#fff" />
          </g>
        ) : mood === 'shock' ? (
          <ellipse cy={3} rx={8} ry={10} fill="#7a2630" stroke={INK} strokeWidth={3} />
        ) : open ? (
          <g>
            <ellipse cy={2} rx={11 - say * 2} ry={3 + say * 8} fill="#7a2630" stroke={INK} strokeWidth={3} />
            {say > 0.4 && <path d={`M-7 ${-say * 4}H7`} stroke="#fff" strokeWidth={3.5} strokeLinecap="round" />}
          </g>
        ) : (
          <path
            d={
              {
                calm: 'M-13 0Q0 7 13 0',
                smile: 'M-18 -3Q0 13 18 -3',
                happy: '',
                laugh: '',
                shock: '',
                worry: 'M-14 3q7 -8 14 0t14 0',
                sad: 'M-13 6Q0 -6 13 6',
                sly: 'M-14 1Q4 9 17 -5',
                stern: 'M-12 2H12',
                prim: 'M-8 2Q0 -2 8 2',
                guilty: 'M-14 0Q-6 6 0 0T14 1',
                serene: 'M-14 -2Q0 9 14 -2',
                sour: 'M-15 5Q-8 -5 0 2T15 -2',
                brave: 'M-11 3Q0 0 11 3',
              }[mood]
            }
            stroke={c.lip}
            strokeWidth={5}
            fill="none"
            strokeLinecap="round"
          />
        )}
      </g>
    </g>
  );
};

const PX: Record<PoseId, [number, number]> = {
  naniask: [730, 1263], nanilook: [471, 1204], nanipull: [688, 1289], naniwipe: [494, 1259], boyprim: [444, 1335], boypoint: [777, 1293],
  girlsorry: [468, 1228], girlpoint: [731, 1222], tinyclean: [535, 954], tinyreach: [653, 1002], tinybrave: [526, 987], grandpa: [860, 1338],
};
/** x, y = the ground between the feet. gh = how tall NANI would be on screen: the same gh for everyone keeps the true heights */
export const Pn: React.FC<{
  t: number; id: PoseId; x: number; y: number; gh: number; mood?: Feel; lx?: number; ly?: number; say?: number; shut?: number; a?: number; flip?: boolean; seed?: number; o?: number; puff?: number; walk?: number; shadow?: boolean; choc?: boolean;
}> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, say = 0, shut = 0, a = 0, flip, seed = 0.4, o = 1, puff = 0, walk, shadow, choc = true}) => {
  if (o <= 0) return null;
  const p: Pose = POSES[id],
    k = (gh / 1236) * TALL[p.who],
    [W, H] = PX[id],
    bob = walk === undefined ? 0 : Math.abs(Math.sin(walk * Math.PI)) * 14,
    rock = walk === undefined ? 0 : Math.sin(walk * Math.PI) * 1.6;
  return (
    <g opacity={o}>
      {shadow && <ellipse cx={x + 8} cy={y + 2} rx={150 * k} ry={17 * k} fill="#5b4a55" opacity={0.24} />}
      <g transform={`translate(${x} ${y - bob}) rotate(${a + rock + sn(t, 4.1, seed) * 0.35}) scale(${(flip ? -k : k) * (1 + puff * 0.09)} ${k * (1 + sn(t, 2.9, seed) * 0.004 + puff * 0.05)}) translate(${-p.foot[0]} ${-p.foot[1]})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <Face t={t} p={p} mood={mood} lx={flip ? -lx : lx} ly={ly} say={say} shut={shut} seed={seed} />
        {choc && p.who === 'tiny' && <Choc id={id} />}
        <rect width={W} height={H} fill="none" />
      </g>
    </g>
  );
};
/** the clue: a small smear of chocolate on the back of her right ear, in the same place in all three pictures */
const EAR: Partial<Record<PoseId, P>> = {tinyclean: [183, 169], tinyreach: [285, 205], tinybrave: [200, 172]};
const Choc: React.FC<{id: PoseId}> = ({id}) => {
  const [x, y] = EAR[id]!;
  return (
    <g transform={`translate(${x - 1} ${y + 2})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-20 -9Q-22 -19 -11 -20Q-5 -26 3 -21Q14 -23 15 -13Q19 -7 15 -2V6Q15 11 11 11Q7 11 7 6V3Q4 1 2 4V20Q2 26 -3 26Q-8 26 -8 20V6Q-10 3 -12 6V11Q-12 15 -16 15Q-20 15 -20 11Z" fill="#8a4a22" stroke="#54290f" strokeWidth={1.6} />
      <path d="M-14 -12Q-8 -17 -1 -14" stroke="#dba878" strokeWidth={3} fill="none" />
      <circle cx={7} cy={-14} r={1.8} fill="#dba878" />
    </g>
  );
};
/** where a pixel of a person's picture is, for putting something exactly in a hand */
export const hand = (id: PoseId, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const p: Pose = POSES[id],
    k = (gh / 1236) * TALL[p.who];
  return [x + (flip ? -1 : 1) * (px - p.foot[0]) * k, y + (py - p.foot[1]) * k];
};

/* ------------------------------------------------------------------ words ------------------------------------------------------------------ */
export type Kind = 'doer' | 'thing' | 'be' | 'verb' | 'by';
const COL: Record<Kind, {hi: string; c: string; lo: string; side: string; ink: string; ed: string}> = {
  doer: {hi: '#ff9d90', c: '#f0635a', lo: '#dc4a45', side: '#ad3634', ink: '#ffffff', ed: '#b23a37'},
  thing: {hi: '#ffe996', c: '#ffd044', lo: '#f5b92a', side: '#c98d1c', ink: '#4a3208', ed: '#fff0ae'},
  be: {hi: '#c4eefd', c: '#7ad2f3', lo: '#56bce4', side: '#3391b9', ink: '#0f3a55', ed: '#d9f5ff'},
  verb: {hi: '#7fa6f5', c: '#3f6bd4', lo: '#3057b9', side: '#1f3d8a', ink: '#ffffff', ed: '#223f8c'},
  by: {hi: '#8fe3d4', c: '#35b3a1', lo: '#259786', side: '#176c60', ink: '#ffffff', ed: '#1a7568'},
};
const CW: Record<string, number> = {A: 0.786, B: 0.769, C: 0.73, D: 0.826, E: 0.672, F: 0.642, G: 0.77, H: 0.806, I: 0.339, J: 0.557, K: 0.752, L: 0.61, M: 0.954, N: 0.806, O: 0.846, P: 0.737, Q: 0.846, R: 0.74, S: 0.647, T: 0.635, U: 0.786, V: 0.766, W: 1.184, X: 0.737, Y: 0.693, Z: 0.679, ' ': 0.291, '?': 0.597, '+': 0.609, '.': 0.283, '!': 0.301};
const NARROW = 0.88;
export const tw = (w: string, s: number) => Math.max(...w.split('\n').map((l) => [...l].reduce((n, c) => n + (CW[c] ?? 0.65), 0))) * s * NARROW;
/** how wide a word block is */
export const bw = (w: string, s: number) => tw(w, s) + s * (w.length < 2 ? 0.8 : 0.58);
/** block heights in units of the letter size: feet, body, eyes */
export const LEG = 0.3,
  BODY = 1.42;
/** a word dropped on to its place at moment a: [how far above it still is, how squashed] */
export const land = (t: number, a: number, h = 900): [number, number] => {
  if (t < a - 0.3) return [1e4, 0];
  if (t < a) {
    const p = (t - a + 0.3) / 0.3;
    return [h * (1 - p * p), -0.12 * p];
  }
  const d = t - a;
  return [0, 0.26 * Math.exp(-7 * d) * Math.cos(d * 19)];
};
type BlockProps = {
  t: number; w: string; k: Kind; x: number; y: number; s: number; step?: number; lx?: number; ly?: number; mood?: Feel; a?: number; sq?: number; o?: number; face?: boolean; legs?: boolean; seed?: number; shut?: number;
  /** hands, measured in letter sizes from the middle of the feet */ arms?: [P | null, P | null]; hat?: 'police' | 'hard' | 'dentist' | 'bowler' | 'mask'; fork?: 0 | 1 | 2; ghost?: boolean; clock?: number; cake?: boolean; stripes?: boolean; shine?: number; children?: any;
};
export const Fork: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 100})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-7 60Q-8 0 -5 -26H5Q8 0 7 60Q0 68 -7 60Z" fill="#dfe7ea" />
    <path d="M-22 -84V-48Q-22 -24 0 -24Q22 -24 22 -48V-84H14V-50H6V-86H-6V-50H-14V-84Z" fill="#f3f7f8" />
    <path d="M-2 50V-10" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
  </g>
);
/** a word: a thick painted wooden block with feet, eyes and manners */
export const Block: React.FC<BlockProps> = ({
  t, w, k, x, y, s, step, lx = 0, ly = 0, mood = 'calm', a = 0, sq = 0, o = 1, face = true, legs = true, seed = 0, shut = 0, arms, hat, fork, ghost, clock, cake = w === 'THE CAKE', stripes, shine, children,
}) => {
  if (o <= 0 || s <= 0 || y < -900) return null;
  const c = COL[k],
    lines = w.split('\n'),
    W = bw(w, s),
    H = s * (BODY + (lines.length - 1) * 1.05) * (k === 'by' ? 1.16 : 1),
    e = s * 0.13,
    st = Math.max(3, s * 0.045),
    r = s * 0.2,
    lg = s * LEG,
    wheels = k === 'be' || k === 'by',
    walk = step === undefined ? 0 : Math.abs(Math.sin(step * Math.PI)) * s * 0.09,
    rock = step === undefined ? 0 : Math.sin(step * Math.PI) * 1.8,
    id = 'bk' + k,
    closed = mood === 'serene' || mood === 'happy' || mood === 'laugh' ? 1 : Math.max(shut, blink(t, 0.3 + rnd(seed + w.length) * 2)),
    er = s * 0.19 * (mood === 'shock' ? 1.18 : 1),
    lidv = mood === 'sly' || mood === 'prim' || mood === 'sad' ? 0.4 : 0,
    bt = {worry: 20, guilty: 18, sad: 22, stern: -18, brave: -12, shock: 6}[mood as string] ?? 0,
    top = -lg - H;
  const arm = (d: number, q: P | null) =>
    q && (
      <g key={d}>
        <path d={`M${d * W * 0.48} ${-lg - H * 0.45}Q${(d * W * 0.48 + q[0] * s) / 2 + d * s * 0.22} ${(-lg - H * 0.45 + q[1] * s) / 2 + s * 0.18} ${q[0] * s} ${q[1] * s}`} stroke={INK} strokeWidth={s * 0.17} fill="none" strokeLinecap="round" />
        <path d={`M${d * W * 0.48} ${-lg - H * 0.45}Q${(d * W * 0.48 + q[0] * s) / 2 + d * s * 0.22} ${(-lg - H * 0.45 + q[1] * s) / 2 + s * 0.18} ${q[0] * s} ${q[1] * s}`} stroke={c.c} strokeWidth={s * 0.1} fill="none" strokeLinecap="round" />
        {fork !== undefined && fork === (d < 0 ? 0 : 1) && <Fork x={q[0] * s} y={q[1] * s - s * 0.2} s={s * 1.0} a={d * 12 + sn(t, 0.9) * 8} />}
        <circle cx={q[0] * s} cy={q[1] * s} r={s * 0.13} fill={c.hi} stroke={INK} strokeWidth={st * 0.8} />
      </g>
    );
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={id} x1="0" x2="0.15" y1="0" y2="1">
          <stop offset="0" stopColor={c.hi} />
          <stop offset=".28" stopColor={c.c} />
          <stop offset="1" stopColor={c.lo} />
        </linearGradient>
      </defs>
      <ellipse cx={e * 0.6} cy={0} rx={W * 0.52} ry={s * 0.1} fill="#5b4a55" opacity={0.26} />
      <g transform={`rotate(${a + rock}) scale(${1 + sq * 0.6} ${1 - sq}) translate(0 ${-walk})`}>
        {legs &&
          [-1, 1].map((d) => {
            const q = step === undefined ? 0 : Math.sin(step * Math.PI + (d > 0 ? Math.PI : 0)),
              up = step === undefined ? 0 : Math.max(0, Math.cos(step * Math.PI + (d > 0 ? Math.PI : 0)));
            const X = d * Math.min(W * 0.28, s * 1.1);
            return wheels ? (
              <g key={d} transform={`translate(${d * (W / 2 - s * 0.34)} ${-s * 0.17 + walk}) rotate(${(step ?? 0) * 170})`}>
                <circle r={s * 0.17} fill="#6d5a4f" stroke={INK} strokeWidth={st} />
                <circle r={s * 0.07} fill="#f1e4c9" />
                <path d={`M${-s * 0.13} 0H${s * 0.13}M0 ${-s * 0.13}V${s * 0.13}`} stroke="#f1e4c9" strokeWidth={s * 0.03} />
              </g>
            ) : (
              <g key={d}>
                <path d={`M${X} ${-lg - 4}L${X + q * s * 0.2} ${-s * 0.1 - up * s * 0.14 + walk}`} stroke={INK} strokeWidth={s * 0.13} strokeLinecap="round" />
                <path
                  transform={`translate(${X + q * s * 0.2} ${-up * s * 0.14 + walk})`}
                  d={`M${-s * 0.13} 0V${-s * 0.09}Q${-s * 0.1} ${-s * 0.18} 0 ${-s * 0.17}Q${s * 0.2} ${-s * 0.14} ${s * 0.23} 0Z`}
                  fill={c.side}
                  stroke={INK}
                  strokeWidth={st * 0.8}
                  strokeLinejoin="round"
                />
              </g>
            );
          })}
        {/* the depth of the block, then its front */}
        {[1, 0.75, 0.5, 0.25].map((q) => (
          <rect key={q} x={-W / 2 + e * q} y={top - e * q * 0.8} width={W} height={H} rx={r} fill={c.side} stroke={q === 1 ? INK : c.side} strokeWidth={st} />
        ))}
        <path d={`M${W / 2 - r * 0.3} ${-lg - r * 0.2}l${e} ${-e * 0.8}M${-W / 2 + r * 0.3} ${top + r * 0.2}l${e} ${-e * 0.8}`} stroke={INK} strokeWidth={st} />
        <rect x={-W / 2} y={top} width={W} height={H} rx={r} fill={`url(#${id})`} stroke={INK} strokeWidth={st} strokeDasharray={ghost ? `${s * 0.2} ${s * 0.13}` : undefined} />
        {ghost && <rect x={-W / 2 + st / 2} y={top + st / 2} width={W - st} height={H - st} rx={r} fill="#fff" opacity={0.72} />}
        {stripes && [-0.42, -0.24, 0.24, 0.42].map((q) => <rect key={q} x={-W / 2 + st / 2} y={-lg - H / 2 + q * H - s * 0.05} width={W - st} height={s * 0.1} fill="#3c4a63" opacity={Math.abs(q) > 0.3 ? 0.85 : 0} />)}
        <rect x={-W / 2 + r * 0.6} y={top + s * 0.07} width={W - r * 1.2} height={s * 0.08} rx={s * 0.04} fill="#fff" opacity={0.5} />
        {k === 'by' && <path d={`M0 ${top}V${-lg}`} stroke={c.side} strokeWidth={st * 0.9} opacity={0.35} />}
        {shine !== undefined && shine > 0 && shine < 1 && (
          <g>
            <clipPath id={`sh${w.length}${Math.round(x)}`}>
              <rect x={-W / 2} y={top} width={W} height={H} rx={r} />
            </clipPath>
            <path clipPath={`url(#sh${w.length}${Math.round(x)})`} d={`M${mix(-W * 0.8, W * 0.8, shine)} ${top}h${s * 0.5}l${-s * 0.5} ${H}h${-s * 0.5}Z`} fill="#fff" opacity={0.6} />
          </g>
        )}
        {lines.map((l, i) => {
          const base = -lg - H / 2 + s * 0.36 + (i - (lines.length - 1) / 2) * s * 1.05,
            q = {x: 0, textAnchor: 'middle' as const, fontFamily, fontWeight: 800, fontSize: s, textLength: tw(l, s), lengthAdjust: 'spacingAndGlyphs' as const};
          return (
            <g key={i}>
              <text {...q} y={base + s * 0.05} fill={ghost ? '#fff' : c.ed}>
                {l}
              </text>
              <text {...q} y={base} fill={ghost ? c.side : c.ink}>
                {l}
              </text>
            </g>
          );
        })}
        {cake && <Icing W={W} s={s} y={top} t={t} />}
        {arms && arm(-1, arms[0])}
        {arms && arm(1, arms[1])}
        {k === 'be' && clock !== undefined && <Clock x={0} y={top - s * 0.34} r={s * 0.36} h={clock} t={t} lx={lx} />}
        {face && k !== 'by' && clock === undefined && (
          <g transform={`translate(${cake ? s * 0.95 : 0} ${top - er * 0.62})`}>
            {[-1, 1].map((d) => (
              <g key={d} transform={`translate(${d * er * 1.12} 0)`}>
                <circle r={er} fill="#fffaf2" stroke={INK} strokeWidth={st * 0.8} />
                {closed > 0.85 ? (
                  <g>
                    <circle r={er} fill={c.c} stroke={INK} strokeWidth={st * 0.8} />
                    <path d={mood === 'happy' || mood === 'laugh' ? `M${-er * 0.6} ${er * 0.2}Q0 ${-er * 0.6} ${er * 0.6} ${er * 0.2}` : `M${-er * 0.6} 0Q0 ${er * 0.6} ${er * 0.6} 0`} stroke={INK} strokeWidth={st * 0.9} fill="none" strokeLinecap="round" />
                  </g>
                ) : (
                  <g>
                    <circle cx={cl(lx, -1, 1) * er * 0.42} cy={cl(ly, -1, 1) * er * 0.42} r={er * (mood === 'shock' ? 0.32 : 0.48)} fill="#33241d" />
                    <circle cx={cl(lx, -1, 1) * er * 0.42 + er * 0.15} cy={cl(ly, -1, 1) * er * 0.42 - er * 0.18} r={er * 0.15} fill="#fff" />
                    {(lidv > 0 || closed > 0.05) && <path d={`M${-er} ${mix(-er, er, Math.max(lidv, closed)) * 0.4}A${er} ${er} 0 0 1 ${er} ${mix(-er, er, Math.max(lidv, closed)) * 0.4}Z`} fill={c.c} stroke={INK} strokeWidth={st * 0.6} />}
                  </g>
                )}
                {bt !== 0 && <path d={`M${-er * 0.8} 0H${er * 0.8}`} transform={`translate(0 ${-er * 1.5}) rotate(${d * bt})`} stroke={INK} strokeWidth={st * 1.3} strokeLinecap="round" />}
              </g>
            ))}
            <Hat kind={hat} er={er} st={st} s={s} t={t} />
          </g>
        )}
        {children}
      </g>
    </g>
  );
};
const Icing: React.FC<{W: number; s: number; y: number; t: number}> = ({W, s, y, t}) => {
  const n = Math.round(W / (s * 0.42)),
    q = W / n;
  let d = `M${-W / 2} ${y + s * 0.12}Q${-W / 2} ${y - s * 0.08} ${-W / 2 + s * 0.2} ${y - s * 0.08}H${W / 2 - s * 0.2}Q${W / 2} ${y - s * 0.08} ${W / 2} ${y + s * 0.12}`;
  for (let i = n; i > 0; i--) d += `Q${-W / 2 + i * q - q * 0.1} ${y + s * (0.2 + 0.13 * rnd(i * 3))} ${-W / 2 + (i - 0.5) * q} ${y + s * (0.2 + 0.1 * rnd(i * 3))}Q${-W / 2 + (i - 1) * q + q * 0.2} ${y + s * 0.18} ${-W / 2 + (i - 1) * q} ${y + s * 0.1}`;
  return (
    <g strokeLinejoin="round">
      <path d={d + 'Z'} fill="#fff6ee" stroke={INK} strokeWidth={s * 0.035} />
      <g transform={`translate(${-s * 0.6} ${y - s * 0.06})`} stroke={INK} strokeWidth={s * 0.035}>
        <rect x={-s * 0.07} y={-s * 0.42} width={s * 0.14} height={s * 0.42} fill="#fff" />
        <path d={`M${-s * 0.07} ${-s * 0.12}l${s * 0.14} ${-s * 0.1}M${-s * 0.07} ${-s * 0.28}l${s * 0.14} ${-s * 0.1}`} stroke="#8fc4e8" />
        <path d={`M0 ${-s * 0.76 - sn(t, 0.5) * s * 0.02}Q${s * 0.12} ${-s * 0.56} 0 ${-s * 0.46}Q${-s * 0.12} ${-s * 0.56} 0 ${-s * 0.76 - sn(t, 0.5) * s * 0.02}Z`} fill="#ffb33a" />
      </g>
    </g>
  );
};
const Hat: React.FC<{kind?: string; er: number; st: number; s: number; t: number}> = ({kind, er, st, s, t}) =>
  !kind ? null : (
    <g transform={`translate(0 ${-er * 0.7})`} stroke={INK} strokeWidth={st * 0.8} strokeLinejoin="round">
      {kind === 'police' && (
        <g>
          <path d={`M${-er * 2} 0Q${-er * 2.6} ${-er * 1.5} 0 ${-er * 1.7}Q${er * 2.6} ${-er * 1.5} ${er * 2} 0Z`} fill="#c9a56a" />
          <rect x={-er * 2} y={-er * 0.45} width={er * 4} height={er * 0.5} rx={er * 0.1} fill="#5d4326" />
          <path d={`M${-er * 1.7} 0Q0 ${er * 0.75} ${er * 1.7} 0Z`} fill="#5d4326" />
          <circle cy={-er * 0.95} r={er * 0.32} fill={GOLD} />
        </g>
      )}
      {kind === 'hard' && (
        <g>
          <path d={`M${-er * 1.9} 0Q${-er * 1.9} ${-er * 1.9} 0 ${-er * 1.9}Q${er * 1.9} ${-er * 1.9} ${er * 1.9} 0Z`} fill="#fff" />
          <rect x={-er * 0.35} y={-er * 2.05} width={er * 0.7} height={er * 2} rx={er * 0.2} fill="#e9eef2" />
          <rect x={-er * 2.4} y={-er * 0.2} width={er * 4.8} height={er * 0.4} rx={er * 0.2} fill="#fff" />
        </g>
      )}
      {kind === 'dentist' && (
        <g>
          <rect x={-er * 2.2} y={-er * 0.6} width={er * 4.4} height={er * 0.45} rx={er * 0.2} fill="#fff" />
          <circle cy={-er * 0.9} r={er * 0.85} fill="#dff3fb" />
          <circle cy={-er * 0.9} r={er * 0.25} fill="#8fb9cc" />
          <path d={`M${-er * 0.5} ${-er * 1.2}l${er * 0.3} ${-er * 0.3}`} stroke="#fff" />
        </g>
      )}
      {kind === 'bowler' && (
        <g>
          <path d={`M${-er * 1.3} 0V${-er * 0.8}Q${-er * 1.2} ${-er * 1.9} 0 ${-er * 1.9}Q${er * 1.2} ${-er * 1.9} ${er * 1.3} ${-er * 0.8}V0Z`} fill="#6b7a99" />
          <rect x={-er * 2.2} y={-er * 0.25} width={er * 4.4} height={er * 0.4} rx={er * 0.2} fill="#6b7a99" />
          <rect x={-er * 1.3} y={-er * 0.7} width={er * 2.6} height={er * 0.4} fill="#fff" />
        </g>
      )}
      {kind === 'mask' && <path d={`M${-er * 2.3} ${er * 0.7}Q${-er * 1.1} ${-er * 0.8} 0 ${er * 0.3}Q${er * 1.1} ${-er * 0.8} ${er * 2.3} ${er * 0.7}Q${er * 1.2} ${er * 2} 0 ${er * 1.1}Q${-er * 1.2} ${er * 2} ${-er * 2.3} ${er * 0.7}ZM${-er * 1.6} ${er * 0.7}a${er * 0.5} ${er * 0.5} 0 1 0 ${er} 0a${er * 0.5} ${er * 0.5} 0 1 0 ${-er} 0ZM${er * 0.6} ${er * 0.7}a${er * 0.5} ${er * 0.5} 0 1 0 ${er} 0a${er * 0.5} ${er * 0.5} 0 1 0 ${-er} 0Z`} fillRule="evenodd" fill="#3c4a63" />}
      {t < 0 && <g />}
    </g>
  );
/** the clock that every form of be carries on its head: h = the hour it shows */
export const Clock: React.FC<{t: number; x: number; y: number; r: number; h: number; lx?: number}> = ({x, y, r, h}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <rect x={-r * 0.3} y={r * 0.7} width={r * 0.6} height={r * 0.4} fill="#56bce4" stroke={INK} strokeWidth={r * 0.11} />
    <circle r={r} fill="#fffdf6" stroke={INK} strokeWidth={r * 0.13} />
    <circle r={r * 0.86} fill="none" stroke="#7ad2f3" strokeWidth={r * 0.1} />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-r * 0.03} y={-r * 0.74} width={r * 0.06} height={r * (i % 3 ? 0.1 : 0.18)} fill={INK} transform={`rotate(${i * 30})`} />
    ))}
    <path d={`M0 0V${-r * 0.42}`} stroke={INK} strokeWidth={r * 0.13} strokeLinecap="round" transform={`rotate(${h * 30})`} />
    <path d={`M0 0V${-r * 0.62}`} stroke="#3f6bd4" strokeWidth={r * 0.09} strokeLinecap="round" transform={`rotate(${h * 360})`} />
    <circle r={r * 0.1} fill={INK} />
  </g>
);
export type Part = {w: string; k: Kind};
export const part = (w: string, k: Kind): Part => ({w, k});
export const CAKE = part('THE CAKE', 'thing'),
  WAS = part('WAS', 'be'),
  EATEN = part('EATEN', 'verb'),
  BY = part('BY', 'by'),
  SOMEBODY = part('SOMEBODY', 'doer'),
  ATE = part('ATE', 'verb');
/** the middles of the blocks of a sentence whose first block starts at x0, and where the sentence ends */
export const lay = (ps: Part[], s: number, x0: number, gap = 0.16): {c: number[]; end: number; w: number} => {
  let x = x0;
  const c = ps.map((p) => {
    const W = bw(p.w, s),
      m = x + W / 2;
    x += W + gap * s;
    return m;
  });
  return {c, end: x - gap * s, w: x - gap * s - x0};
};
export const layC = (ps: Part[], s: number, cx: number, gap = 0.16) => lay(ps, s, cx - lay(ps, s, 0, gap).w / 2, gap);
/** a sentence standing still, or arriving word by word. at = when each word lands (or walks in, with from) */
export const Sentence: React.FC<{t: number; ps: Part[]; s: number; cx?: number; x0?: number; y: number; at?: number[]; from?: 'top' | 'left' | 'right' | 'below' | 'pop'; each?: (i: number) => Partial<BlockProps>; dot?: number}> = ({t, ps, s, cx = 960, x0, y, at, from = 'top', each, dot}) => {
  const l = x0 === undefined ? layC(ps, s, cx) : lay(ps, s, x0);
  return (
    <g>
      {ps.map((p, i) => {
        const a = at?.[i];
        let S = s,
          X = l.c[i],
          Y = y,
          sq = 0,
          step: number | undefined;
        if (a !== undefined) {
          if (from === 'top') {
            const [up, q] = land(t, a);
            if (up > 5000) return null;
            Y -= up;
            sq = q;
          } else if (from === 'pop') {
            S = s * popIn(t, a - 0.2);
          } else if (from === 'below') {
            if (t < a - 0.36) return null;
            Y += (1 - pr(t, a - 0.36, a, back)) * 430;
          } else {
            const d = from === 'left' ? -1 : 1,
              q = pr(t, a - 0.75, a, eo);
            if (t < a - 0.75) return null;
            X += d * (1 - q) * 1500;
            if (q < 0.97) step = (X / (s * 0.55)) as number;
          }
        }
        return <Block key={i} t={t} w={p.w} k={p.k} x={X} y={Y} s={S} sq={sq} step={step} seed={i} {...(each?.(i) || {})} />;
      })}
      {dot !== undefined && t > dot && <circle cx={l.end + s * 0.24} cy={y - s * 0.16} r={s * 0.12 * popIn(t, dot)} fill={INK} />}
    </g>
  );
};
/** dust that jumps up where a word lands */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; w: number}> = ({t, a, x, y, w}) => {
  const p = (t - a) / 0.6;
  if (p <= 0 || p >= 1) return null;
  return (
    <g fill="#fff" opacity={0.85 * (1 - p)}>
      {[...Array(8)].map((_, i) => {
        const d = i % 2 ? 1 : -1,
          q = rnd(i * 3.1 + a);
        return <circle key={i} cx={x + d * (w / 2 + eo(p) * (30 + 70 * q))} cy={y - 8 - eo(p) * 40 * rnd(i * 7)} r={(8 + 14 * q) * (1 - p * 0.5)} />;
      })}
    </g>
  );
};
/** the empty place at the end of a sentence where a doer could stand */
export const Gap: React.FC<{t: number; x: number; y: number; w: number; s: number; o?: number; mark?: string; pulse?: number}> = ({t, x, y, w, s, o = 1, mark = '?', pulse = 0}) =>
  o <= 0 ? null : (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${1 + pulse * 0.05 * sn(t, 0.7)})`}>
      <rect x={-w / 2} y={-s * (LEG + BODY)} width={w} height={s * (LEG + BODY)} rx={s * 0.2} fill="#fff" fillOpacity={0.55} stroke="#ee5f57" strokeWidth={s * 0.07} strokeDasharray={`${s * 0.26} ${s * 0.17}`} strokeDashoffset={-t * 26} />
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * s * 0.28} ${-s * 0.14}) rotate(${d * 8})`} fill="#9b8a80" opacity={0.75}>
          <ellipse rx={s * 0.13} ry={s * 0.07} />
          <ellipse cx={-s * 0.2} rx={s * 0.06} ry={s * 0.05} />
        </g>
      ))}
      {mark && (
        <text y={-s * 0.62 + sn(t, 1.6) * s * 0.03} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s * 1.05} fill="#ee5f57">
          {mark}
        </text>
      )}
    </g>
  );
/** the subject's place: a cream step with a gold sign. on = how brightly the sign is lit */
export const Step: React.FC<{t: number; x: number; y: number; w: number; h?: number; on?: number}> = ({t, x, y, w, h = 84, on = 0}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cx={8} cy={2} rx={w * 0.54} ry={15} fill="#5b4a55" opacity={0.25} />
    <path d={`M${-w / 2 + 26} ${-h - 22}H${w / 2 - 18}L${w / 2 + 6} ${-h}H${-w / 2 - 6}Z`} fill="#fffdf4" stroke={INK} strokeWidth={4.5} />
    <rect x={-w / 2 - 6} y={-h} width={w + 12} height={h} rx={6} fill="#f3e4c6" stroke={INK} strokeWidth={4.5} />
    {on > 0 && <rect x={-206} y={-h + 2} width={412} height={h - 4} rx={18} fill="#fff3a8" opacity={0.55 * on + 0.2 * on * sn(t, 1.1)} />}
    <rect x={-186} y={-h + 10} width={372} height={h - 20} rx={14} fill={on > 0.5 ? '#ffd23a' : '#e6cf98'} stroke={INK} strokeWidth={4} />
    <text y={-h / 2 + 20} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={56} textLength={318} lengthAdjust="spacingAndGlyphs" fill="#4a3208">
      SUBJECT
    </text>
  </g>
);
/** a small round-cornered sign that jumps in */
export const Sign: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; edge?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 64, c = '#fffaf0', fg = '#3a2a22', edge = INK, r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b, ei)),
    w = tw(children.toUpperCase(), s) * (children === children.toUpperCase() ? 1.12 : 0.92) + s * 1.1;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.max(0, p)}) rotate(${r + sn(t, 3.7) * 0.7})`}>
      <rect x={-w / 2 + 5} y={-s * 0.8 + 8} width={w} height={s * 1.6} rx={s * 0.42} fill="#5b4a55" opacity={0.25} />
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.42} fill={c} stroke={edge} strokeWidth={5} />
      <text y={s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};

/* ------------------------------------------------------------------ props ------------------------------------------------------------------ */
/** a calm white cat. pose: sitting towards us, or walking to the right. s = 1 is about 150 high */
export const Cat: React.FC<{t: number; x: number; y: number; s?: number; pose?: 'sit' | 'walk'; lx?: number; ly?: number; mood?: 'calm' | 'wow' | 'proud' | 'shut'; paw?: number; flip?: boolean; icing?: boolean; step?: number; bow?: number; violin?: number; a?: number}> = ({
  t, x, y, s = 1, pose = 'sit', lx = 0, ly = 0, mood = 'calm', paw = 0, flip, icing, step = 0, bow = 0, violin, a = 0,
}) => {
  const O = {stroke: '#6a5850', strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    shut = mood === 'proud' || mood === 'shut' ? 1 : blink(t, 1.7);
  const head = (hx: number, hy: number) => (
    <g transform={`translate(${hx} ${hy}) rotate(${sn(t, 4.3) * 2 + bow * 16})`} {...O}>
      <path d="M-37 -14L-34 -52L-12 -34Q0 -38 12 -34L34 -52L37 -14Q42 24 0 26Q-42 24 -37 -14Z" fill="#fffdf9" />
      <path d="M-30 -30L-29 -42L-19 -33ZM30 -30L29 -42L19 -33Z" fill="#f7b7b0" stroke="none" />
      {[-15, 15].map((d) =>
        shut > 0.7 ? (
          <path key={d} d={`M${d - 8} ${-6}q8 ${mood === 'proud' ? -7 : 7} 16 0`} fill="none" strokeWidth={3.6} />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-7} rx={mood === 'wow' ? 10.5 : 9} ry={mood === 'wow' ? 12 : 8.5} fill="#bfe3a0" strokeWidth={3} />
            <ellipse cx={d + lx * 4} cy={-7 + ly * 3} rx={mood === 'wow' ? 5.5 : 3.4} ry={mood === 'wow' ? 7.5 : 7} fill="#2c211c" stroke="none" />
            <circle cx={d + lx * 4 + 1.6} cy={-10 + ly * 3} r={1.7} fill="#fff" stroke="none" />
          </g>
        ),
      )}
      <path d="M-4.5 5H4.5L0 9.5Z" fill="#ef8f88" strokeWidth={2} />
      <path d="M0 10q-6 7 -11 2M0 10q6 7 11 2" fill="none" strokeWidth={2.8} />
      <path d="M-26 6L-46 2M-26 11L-45 14M26 6L46 2M26 11L45 14" strokeWidth={1.8} opacity={0.6} />
      {icing && <path d="M-9 2Q-12 -8 0 -8Q12 -8 9 2Q4 8 0 6Q-5 8 -9 2Z" fill="#ffd1dc" strokeWidth={2.4} />}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cy={1} rx={56} ry={8} fill="#5b4a55" opacity={0.24} />
      {pose === 'sit' ? (
        <g>
          <path d={`M34 -10Q${84 + sn(t, 2.7) * 10} -8 ${74 + sn(t, 2.7) * 16} -52`} stroke="#6a5850" strokeWidth={21} fill="none" strokeLinecap="round" />
          <path d={`M34 -10Q${84 + sn(t, 2.7) * 10} -8 ${74 + sn(t, 2.7) * 16} -52`} stroke="#fffdf9" strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d="M-42 -2Q-50 -50 -24 -84Q0 -100 24 -84Q50 -50 42 -2Q0 4 -42 -2Z" fill="#fffdf9" {...O} />
          <path d="M-14 -2Q-20 -26 -16 -44M14 -2Q20 -26 16 -44M-20 -1a11 8 0 0 1 20 0M0 -1a11 8 0 0 1 20 0" fill="none" {...O} strokeWidth={3} />
          {head(0, -100)}
          {paw > 0 && (
            <g transform={`translate(-30 -52) rotate(${-120 * paw + sn(t, 0.7) * 6 * paw})`}>
              <path d="M-9 -6Q-13 30 0 36Q13 30 9 -6Z" fill="#fffdf9" {...O} />
              <path d="M-4 31v-6M4 31v-6" {...O} strokeWidth={2.4} />
            </g>
          )}
          {violin !== undefined && (
            <g transform="translate(26 -66) rotate(-28)" {...O} strokeWidth={3}>
              <rect x={26} y={-4} width={42} height={8} fill="#5d4326" />
              <path d="M-26 0Q-28 -18 -10 -16Q0 -8 10 -13Q26 -14 27 0Q26 14 10 13Q0 8 -10 16Q-28 18 -26 0Z" fill="#c9783a" />
              <path d="M-14 0H66" strokeWidth={1.8} stroke="#fff3d6" />
              <g transform={`translate(${Math.sin(violin * 5) * 15} 0) rotate(78)`}>
                <path d="M-46 0H46" strokeWidth={4.5} />
                <circle cx={-34} cy={3} r={9} fill="#fffdf9" />
              </g>
            </g>
          )}
        </g>
      ) : (
        <g transform={`translate(0 ${-Math.abs(Math.sin(step * Math.PI)) * 3})`}>
          <path d={`M-62 -62Q-104 -70 -96 ${-116 + sn(t, 1.6) * 8}`} stroke="#6a5850" strokeWidth={20} fill="none" strokeLinecap="round" />
          <path d={`M-62 -62Q-104 -70 -96 ${-116 + sn(t, 1.6) * 8}`} stroke="#fffdf9" strokeWidth={12} fill="none" strokeLinecap="round" />
          {[-46, -30, 34, 50].map((lx0, i) => (
            <g key={i} transform={`translate(${lx0} -34) rotate(${Math.sin(step * Math.PI + i * 1.7) * 22})`}>
              <path d="M-10 -8V26Q-10 35 2 35H12Q12 26 9 24V-8Z" fill={i % 2 ? '#fffdf9' : '#eae2da'} {...O} strokeWidth={3.4} />
            </g>
          ))}
          <path d="M-70 -58Q-66 -84 -20 -80Q40 -88 66 -66Q74 -34 44 -30Q-20 -22 -58 -30Q-72 -38 -70 -58Z" fill="#fffdf9" {...O} />
          <g transform="scale(.9)">{head(84, -96)}</g>
        </g>
      )}
    </g>
  );
};
export const Plate: React.FC<{t: number; x: number; y: number; s?: number; a?: number; hop?: number; forks?: number}> = ({t, x, y, s = 1, a = 0, hop = 0, forks = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={8} cy={10} rx={178} ry={30} fill="#5b4a55" opacity={0.2} />
    <g transform={`rotate(${a})`}>
      <ellipse rx={170} ry={38} fill="#e3f2f8" stroke={INK} strokeWidth={4} />
      <ellipse cy={-5} rx={164} ry={33} fill="#fff" />
      <ellipse cy={-3} rx={112} ry={20} fill="#eef6f9" stroke="#a9c9d6" strokeWidth={3} />
      {[...Array(13)].map((_, i) => {
        const X = (rnd(i * 3.3) - 0.5) * 190,
          Y = -4 + (rnd(i * 7.1) - 0.5) * 24,
          j = hop > 0 ? Math.abs(Math.sin(cl(hop - rnd(i) * 0.3, 0, 1) * Math.PI)) * (26 + 40 * rnd(i * 2)) : 0;
        return <path key={i} d="M-9 3L-6 -6L3 -8L9 -1L5 6Z" transform={`translate(${X} ${Y - j}) rotate(${i * 50 + j * 3}) scale(${0.6 + rnd(i * 5) * 0.8})`} fill={i % 3 ? '#8a4b25' : '#fff1e2'} stroke={INK} strokeWidth={2.4} />;
      })}
      <path d="M-58 -8Q-40 -22 -12 -14Q-26 2 -50 2Z" fill="#fff1e2" stroke={INK} strokeWidth={2.6} />
    </g>
    {forks > 0 && (
      <g transform="translate(292 -6) scale(1 .55) rotate(-52)">
        {[...Array(forks)].map((_, i) => (
          <g key={i} transform={`translate(${(i - 1) * 78} ${i === 1 ? -12 : 0})`}>
            <Fork x={0} y={0} s={104} />
          </g>
        ))}
      </g>
    )}
    {t < 0 && <g />}
  </g>
);
/** wax numbers: birthday candles */
export const Candle: React.FC<{t: number; x: number; y: number; n: string; s: number; a?: number; lit?: boolean; smoke?: number; c?: string}> = ({t, x, y, n, s, a = 0, lit, smoke, c = '#8fc4e8'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M0 ${-s * 0.74}V${-s * 0.9}`} stroke={INK} strokeWidth={s * 0.05} strokeLinecap="round" />
    <text textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.07} paintOrder="stroke" strokeLinejoin="round">
      {n}
    </text>
    <path d={`M${-s * 0.17} ${-s * 0.62}H${s * 0.1}`} stroke="#fff" strokeWidth={s * 0.05} strokeLinecap="round" opacity={0.8} />
    {lit && <path d={`M0 ${-s * 1.3 - sn(t, 0.45) * s * 0.03}Q${s * 0.17} ${-s * 1.02} 0 ${-s * 0.9}Q${-s * 0.17} ${-s * 1.02} 0 ${-s * 1.3 - sn(t, 0.45) * s * 0.03}Z`} fill="#ffb33a" stroke={INK} strokeWidth={s * 0.04} />}
    {smoke !== undefined && <Smoke t={t} x={0} y={-s * 0.95} s={s} o={smoke} />}
  </g>
);
export const Smoke: React.FC<{t: number; x: number; y: number; s: number; o?: number}> = ({t, x, y, s, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.45 + i / 3) % 1;
      return <circle key={i} cx={x + Math.sin(p * 7 + i) * s * 0.16} cy={y - p * s * 1.5} r={s * (0.05 + p * 0.14)} fill="#aab6c0" opacity={0.6 * (1 - p)} />;
    })}
  </g>
);
/** the second cake. left = how much of it is still there, 1 to 0 */
export const Cake: React.FC<{t: number; x: number; y: number; s?: number; left?: number; lit?: boolean}> = ({t, x, y, s = 1, left = 1, lit = true}) => {
  const W = 330,
    cut = -W / 2 + W * left;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cx={6} cy={4} rx={205} ry={26} fill="#5b4a55" opacity={0.22} />
      <path d="M-40 0L-24 -34H24L40 0Z" fill="#dcecf2" stroke={INK} strokeWidth={4} />
      <ellipse cy={-38} rx={200} ry={22} fill="#fff" stroke={INK} strokeWidth={4} />
      {left > 0.02 && (
        <g>
          <clipPath id="ckl">
            <rect x={-260} y={-420} width={260 + cut} height={420} />
          </clipPath>
          <g clipPath="url(#ckl)" stroke={INK} strokeWidth={4.5}>
            <path d="M-165 -150V-48Q0 -18 165 -48V-150Z" fill="#8a4b25" />
            <path d="M-165 -112Q0 -82 165 -112V-94Q0 -64 -165 -94Z" fill="#fff1e2" strokeWidth={3} />
            <ellipse cy={-150} rx={165} ry={26} fill="#a55d31" />
            <path d="M-165 -150Q-160 -178 0 -180Q160 -178 165 -150Q160 -112 136 -122Q118 -92 96 -118Q74 -88 48 -114Q20 -84 -8 -114Q-40 -86 -62 -116Q-90 -88 -112 -118Q-146 -104 -165 -150Z" fill="#fff6ee" />
            <path d="M-108 -240V-166Q0 -146 108 -166V-240Z" fill="#8a4b25" />
            <path d="M-108 -240Q-104 -262 0 -264Q104 -262 108 -240Q102 -204 82 -214Q62 -190 40 -210Q14 -186 -12 -210Q-36 -190 -58 -212Q-88 -198 -108 -240Z" fill="#ffd1dc" />
            {[-134, -88, -40, 40, 88, 134].map((q, i) => (
              <g key={q} transform={`translate(${q} ${-172 + Math.abs(q) * 0.06})`}>
                <path d="M-15 -4Q-13 -20 0 -20Q13 -20 15 -4Q10 14 0 17Q-10 14 -15 -4Z" fill="#ef4f52" strokeWidth={3.4} />
                <path d="M-10 -17L0 -10L10 -17L2 -24Z" fill="#7dbb5c" strokeWidth={2.6} />
                <path d={`M-5 ${-2 + (i % 2)}v1M4 4v1M5 -5v1`} stroke="#ffe0a0" strokeWidth={3} strokeLinecap="round" />
              </g>
            ))}
          </g>
          {left > 0.75 && <Candle t={t} x={-30} y={-252} n="7" s={74} lit={lit} />}
          {left > 0.75 && <Candle t={t} x={30} y={-252} n="0" s={74} lit={lit} />}
        </g>
      )}
      {left < 0.98 &&
        [...Array(8)].map((_, i) => <path key={i} d="M-8 3L-5 -6L4 -7L8 0L4 6Z" transform={`translate(${(rnd(i * 3) - 0.3) * 260} ${-40 + (rnd(i * 5) - 0.5) * 18}) rotate(${i * 60})`} fill={i % 2 ? '#8a4b25' : '#fff1e2'} stroke={INK} strokeWidth={2.4} opacity={cl((0.95 - left) * 4 - rnd(i))} />)}
    </g>
  );
};
export const Mango: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; mood?: 'calm' | 'wow'; a?: number}> = ({t, x, y, s = 1, lx = -0.6, mood = 'calm', a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={4} cy={1} rx={56} ry={8} fill="#5b4a55" opacity={0.25} stroke="none" />
    <path d="M-50 -34Q-60 -82 -22 -108Q14 -130 40 -98Q62 -66 46 -30Q32 0 -4 0Q-42 0 -50 -34Z" fill="#ffc53d" />
    <path d="M14 -118Q42 -106 50 -68Q54 -30 34 -8Q48 -60 14 -118Z" fill="#f2713f" stroke="none" opacity={0.8} />
    <path d="M-50 -34Q-60 -82 -22 -108Q14 -130 40 -98Q62 -66 46 -30Q32 0 -4 0Q-42 0 -50 -34Z" fill="none" />
    <path d="M4 -117Q6 -130 16 -134" fill="none" strokeWidth={6} strokeLinecap="round" />
    <path d="M12 -131Q36 -154 60 -134Q36 -118 12 -131Z" fill="#8cc466" />
    {[-14, 14].map((d) => (
      <g key={d}>
        <ellipse cx={d - 6} cy={-54} rx={10} ry={mood === 'wow' ? 13 : 11} fill="#fffaf2" strokeWidth={3} />
        <circle cx={d - 6 + lx * 4} cy={-53} r={mood === 'wow' ? 4 : 5.5} fill="#33241d" stroke="none" />
      </g>
    ))}
    {mood === 'wow' ? <ellipse cx={-6} cy={-28} rx={5} ry={7} fill="#7a2630" strokeWidth={2.4} /> : <path d="M-16 -30Q-6 -23 4 -30" fill="none" strokeLinecap="round" />}
    {t < 0 && <g />}
  </g>
);
/** the painted table drawn again, so that people can stand behind it */
export const TableTop: React.FC<{blur?: boolean}> = ({blur}) => (
  <g>
    <clipPath id="tbl">
      <path d="M345 886Q352 883 366 883H1556Q1566 883 1574 887L1760 992Q1772 1000 1776 1024L1800 1140H120L150 1030Q156 1004 178 992Z" />
    </clipPath>
    <g clipPath="url(#tbl)">
      <Pic id={blur ? 'dining_blur' : 'dining'} x={-96} y={-54} w={2112} />
    </g>
  </g>
);
/** a heavy aqua curtain across the arch of the stage. down = how far it has fallen, open = how far it is pulled aside */
export const Curtain: React.FC<{t: number; down?: number; open?: number; x0?: number; x1?: number; y0?: number; y1?: number; arch?: boolean}> = ({t, down = 1, open = 0, x0 = 452, x1 = 1468, y0 = 60, y1 = 912, arch = true}) => {
  if (down <= 0) return null;
  const Y = mix(y0, y1, down),
    half = (x1 - x0) / 2,
    n = 7;
  const side = (d: number) => {
    const W = half * (1 - open * 0.86),
      X = d < 0 ? x0 : x1,
      f = W / n;
    let path = `M${X} ${y0}H${X - d * W}V${Y}`;
    for (let i = n; i > 0; i--) path += `Q${X - d * (i - 0.5) * f} ${Y + 14 + sn(t, 2.4, i * 0.17) * 5} ${X - d * (i - 1) * f} ${Y}`;
    return (
      <g key={d}>
        <path d={path + 'Z'} fill="#35b3a1" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {[...Array(n)].map((_, i) => {
          const q = X - d * i * f,
            w = sn(t, 2.4, i * 0.17) * 6;
          return (
            <g key={i}>
              <path d={`M${q} ${y0}h${-d * f * 0.42}Q${q - d * f * 0.42 + w} ${(y0 + Y) / 2} ${q - d * f * 0.42} ${Y + 4}h${d * f * 0.42}Z`} fill="#1f8f7f" opacity={0.55} />
              <path d={`M${q - d * f * 0.68} ${y0}Q${q - d * f * 0.68 + w} ${(y0 + Y) / 2} ${q - d * f * 0.68} ${Y - 6}`} stroke="#8fe3d4" strokeWidth={Math.max(3, f * 0.12)} fill="none" opacity={0.75} />
            </g>
          );
        })}
        <path d={`M${X} ${Y - 40}H${X - d * W}`} stroke="#ffd96a" strokeWidth={13} />
      </g>
    );
  };
  return (
    <g>
      {arch && (
        <clipPath id="arc">
          <path d="M453 960V382Q470 90 960 84Q1448 90 1466 382V960Z" />
        </clipPath>
      )}
      <g clipPath={arch ? 'url(#arc)' : undefined}>{[-1, 1].map(side)}</g>
    </g>
  );
};
/** a warm shaft of light from above */
export const Shaft: React.FC<{x: number; y: number; w: number; o: number; from?: number; top?: number}> = ({x, y, w, o, from = -160, top = -80}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <defs>
        <linearGradient id="shaft" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fffbe0" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff2a8" stopOpacity=".5" />
        </linearGradient>
      </defs>
      <path d={`M${x + from - w * 0.18} ${top}H${x + from + w * 0.18}L${x + w / 2} ${y}H${x - w / 2}Z`} fill="url(#shaft)" />
      <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.06} fill="#fff6bf" opacity={0.85} />
    </g>
  );
/** leaves on the wind */
export const Leaves: React.FC<{t: number; n?: number; x0: number; x1: number; y0: number; y1: number; v?: number; seed?: number}> = ({t, n = 6, x0, x1, y0, y1, v = 260, seed = 0}) => (
  <g stroke={INK} strokeWidth={2.4}>
    {[...Array(n)].map((_, i) => {
      const W = x1 - x0,
        X = x1 - ((rnd(i + seed) * W + t * v * (0.7 + 0.6 * rnd(i * 3 + seed))) % W),
        Y = mix(y0, y1, rnd(i * 5 + seed)) + sn(t, 1.9, rnd(i)) * 40;
      return <path key={i} d="M-15 0Q0 -13 17 0Q0 13 -15 0ZM-12 0H12" fill={i % 2 ? '#a9cf6d' : '#f2b2bd'} transform={`translate(${X} ${Y}) rotate(${t * 150 * (rnd(i * 7) - 0.4) + i * 50})`} />;
    })}
  </g>
);
export const Bunting: React.FC<{t: number; x0: number; x1: number; y: number; y1?: number; n?: number; sag?: number; s?: number}> = ({t, x0, x1, y, y1 = y, n = 11, sag = 70, s = 1}) => {
  const at = (q: number): P => [mix(x0, x1, q), mix(y, y1, q) + 4 * sag * q * (1 - q) + sn(t, 3.1, q) * 4];
  return (
    <g stroke={INK} strokeLinejoin="round">
      <path d={[...Array(25)].map((_, i) => `${i ? 'L' : 'M'}${at(i / 24)}`).join('')} fill="none" strokeWidth={4} />
      {[...Array(n)].map((_, i) => {
        const [X, Y] = at((i + 0.5) / n);
        return <path key={i} d="M-26 0H26L0 52Z" fill={['#f0635a', '#ffd044', '#7ad2f3', '#fffaf0', '#c9a6e0'][i % 5]} strokeWidth={3.4} transform={`translate(${X} ${Y}) rotate(${(0.5 - (i + 0.5) / n) * -26 + sn(t, 1.7, i * 0.23) * 9}) scale(${s})`} />;
      })}
    </g>
  );
};
export const Balloon: React.FC<{t: number; x: number; y: number; r?: number; c?: string; lean?: number; seed?: number}> = ({t, x, y, r = 46, c = '#7ad2f3', lean = 0, seed = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 3.6, seed) * 8}) rotate(${lean * 28 + sn(t, 4.7, seed) * 4} 0 ${r * 4})`} strokeLinejoin="round">
    <path d={`M0 ${r * 1.25}Q${r * 0.4} ${r * 2.6} 0 ${r * 4}`} stroke={INK} strokeWidth={2.4} fill="none" />
    <path d={`M0 ${r * 1.12}L${-r * 0.16} ${r * 1.34}H${r * 0.16}Z`} fill={c} stroke={INK} strokeWidth={3} />
    <ellipse rx={r} ry={r * 1.16} fill={c} stroke={INK} strokeWidth={3.4} />
    <ellipse cx={-r * 0.36} cy={-r * 0.45} rx={r * 0.18} ry={r * 0.32} fill="#fff" opacity={0.8} transform={`rotate(24 ${-r * 0.36} ${-r * 0.45})`} />
  </g>
);
/** short lines that fly out from something that has just happened */
export const Bang: React.FC<{t: number; a: number; x: number; y: number; r: number; n?: number; c?: string}> = ({t, a, x, y, r, n = 10, c = '#fff'}) => {
  const p = (t - a) / 0.45;
  if (p <= 0 || p >= 1) return null;
  return (
    <g transform={`translate(${x} ${y})`} stroke={c} strokeWidth={r * 0.07 * (1 - p) + 2} strokeLinecap="round">
      {[...Array(n)].map((_, i) => (
        <path key={i} d={`M0 ${-r * (0.7 + 0.5 * eo(p))}V${-r * (1.0 + 0.7 * eo(p))}`} transform={`rotate(${(i * 360) / n + 9})`} />
      ))}
    </g>
  );
};
export const Twinkle: React.FC<{t: number; a: number; x: number; y: number; r?: number; d?: number}> = ({t, a, x, y, r = 44, d = 0.8}) => {
  const p = (t - a) / d;
  return p <= 0 || p >= 1 ? null : (
    <g>
      <Spark x={x} y={y} r={r * Math.sin(p * Math.PI) * 1.25} c="#ffc93a" />
      <Spark x={x} y={y} r={r * Math.sin(p * Math.PI)} c="#ffffff" />
    </g>
  );
};
export const Tick: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string}> = ({t, a, x, y, s = 60, c = '#e23f3f'}) => {
  const p = pr(t, a, a + 0.3, eio);
  return p <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${s / 60})`} d="M-34 4L-8 32L40 -38" fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 2`} />;
};
/** the red pen of forty years */
export const Pen: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 28}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 0L-13 -34H13Z" fill="#f1e4c9" />
    <path d="M0 0L-4 -11H4Z" fill="#e23f3f" />
    <rect x={-13} y={-166} width={26} height={132} fill="#e23f3f" />
    <rect x={-13} y={-184} width={26} height={22} rx={4} fill="#fff" />
    <path d="M-4 -156V-46" stroke="#ff9d90" strokeWidth={5} strokeLinecap="round" />
  </g>
);
/** a lantern: it lights the thing that matters */
export const Lantern: React.FC<{t: number; x: number; y: number; s?: number; on?: number; a?: number; word?: boolean}> = ({t, x, y, s = 1, on = 1, a = 0, word = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 -210V-900" strokeWidth={7} />
    <circle cy={-196} r={17} fill="none" />
    <path d="M-66 -128Q-60 -178 0 -180Q60 -178 66 -128Z" fill="#ffd23a" />
    <path d="M-84 -128H84L72 -106H-72Z" fill="#e6b84a" />
    <path d="M-62 -106H62L78 26H-78Z" fill="#fff8d2" />
    {on > 0 && (
      <g stroke="none">
        <circle cy={-40} r={150 + 8 * sn(t, 0.9)} fill="#fff0a0" opacity={0.42 * on} />
        <path d={`M0 ${-88 - 5 * sn(t, 0.4)}Q26 -44 0 -12Q-26 -44 0 ${-88 - 5 * sn(t, 0.4)}Z`} fill="#ffb33a" opacity={on} />
      </g>
    )}
    <path d="M-20 -106L-26 26M20 -106L26 26" strokeWidth={3.4} fill="none" />
    <path d="M-92 26H92L80 56H-80Z" fill="#e6b84a" />
    {word && (
      <g>
        <rect x={-178} y={62} width={356} height={92} rx={22} fill="#fffaf0" />
        <text y={130} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={INK} stroke="none">
          PASSIVE
        </text>
      </g>
    )}
  </g>
);
/** a long arm that comes from outside the picture: somebody does it, and we never see who */
export const Arm: React.FC<{from: P; to: P; children?: any}> = ({from, to, children}) => {
  const d = `M${from}Q${(from[0] + to[0]) / 2 + 60} ${(from[1] + to[1]) / 2 + 40} ${to}`;
  return (
    <g strokeLinecap="round" fill="none">
      <path d={d} stroke={INK} strokeWidth={46} />
      <path d={d} stroke="#f0635a" strokeWidth={35} />
      {children}
      <g transform={`translate(${to})`} stroke={INK} strokeWidth={5}>
        <circle r={33} fill="#ff9d90" />
        {[-20, 0, 20].map((x) => (
          <rect key={x} x={x - 11} y={2} width={22} height={38} rx={11} fill="#ff9d90" />
        ))}
      </g>
    </g>
  );
};
