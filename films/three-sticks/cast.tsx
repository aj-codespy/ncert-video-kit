// The cast and props of this film. People and places are painted (pictures.json); the dog, the cloud, the sticks and everything that is measured is drawn here.
// One dog = one unit `u`. Sticks, gaps and the dog in one shot always share the same u.
import React from 'react';
import {Glow, Layer, Motes, Pic, Place, Spark, Txt, back, blink, cl, eio, eo, fontFamily, hOf, mix, pr, rnd, sc, sn, type P, type View} from '@kit';

export const INK = '#1b1f33',
  RASP = '#d81b60',
  COB = '#1c55c8',
  CREAM = '#fff8ea',
  ROPE = '#f6e3b4';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
const RAD = Math.PI / 180;

export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="gFur" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d98243" />
      <stop offset=".5" stopColor="#b9602c" />
      <stop offset="1" stopColor="#92441d" />
    </linearGradient>
    <linearGradient id="gEar" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#a04c20" />
      <stop offset="1" stopColor="#6f2f12" />
    </linearGradient>
    <linearGradient id="gTan" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd9a0" />
      <stop offset="1" stopColor="#eab06a" />
    </linearGradient>
    <linearGradient id="gStick" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f3c882" />
      <stop offset=".45" stopColor="#d99a4c" />
      <stop offset="1" stopColor="#a4672b" />
    </linearGradient>
    <linearGradient id="gGiant" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e3b273" />
      <stop offset=".45" stopColor="#bf8042" />
      <stop offset="1" stopColor="#865022" />
    </linearGradient>
    <linearGradient id="gCloud" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f7f6ff" />
      <stop offset=".55" stopColor="#d5d5ee" />
      <stop offset="1" stopColor="#a9abd3" />
    </linearGradient>
    <linearGradient id="gCloth" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ff7aa6" />
      <stop offset=".5" stopColor="#ea3d78" />
      <stop offset="1" stopColor="#c21f5c" />
    </linearGradient>
    <linearGradient id="gClothIn" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d6457c" />
      <stop offset="1" stopColor="#ff9dbd" />
    </linearGradient>
    <linearGradient id="gBank" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="740" y2="1070">
      <stop offset="0" stopColor="#bcd65f" />
      <stop offset=".6" stopColor="#a3c34c" />
      <stop offset=".74" stopColor="#adc554" />
      <stop offset="1" stopColor="#b6c95a" stopOpacity="0" />
    </linearGradient>
    <linearGradient id="gSoil" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c98a5e" />
      <stop offset="1" stopColor="#e6ae7c" />
    </linearGradient>
    <linearGradient id="gWicker" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e9b56c" />
      <stop offset="1" stopColor="#b97a35" />
    </linearGradient>
    <radialGradient id="gBiscuit" cx=".38" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffe3a6" />
      <stop offset=".6" stopColor="#eeb45f" />
      <stop offset="1" stopColor="#c67f30" />
    </radialGradient>
  </defs>
);

/* ------------------------------------------------ people ------------------------------------------------ */
export type Look = 'calm' | 'smile' | 'joy' | 'shock' | 'worry' | 'hmm' | 'proud' | 'talk';
type Pose = {who: 'ira' | 'veer'; e: [number, number, number]; turn: -1 | 0 | 1; side?: 1 | -1; m?: [number, number]; tilt?: number; foot: [number, number]; nomouth?: boolean};
/** e = [x, y, gap] of the eyes in the picture's own pixels; side = a true profile, with one eye and the mouth at m */
const POSES = {
  gasp: {who: 'ira', e: [322, 178, 37], turn: 0, foot: [320, 420]},
  kneel: {who: 'ira', e: [543, 176, 0], turn: 0, side: 1, m: [553, 241], foot: [400, 620]},
  think: {who: 'ira', e: [178, 166, 32], turn: 1, foot: [230, 400], nomouth: true},
  show: {who: 'ira', e: [290, 174, 34], turn: 1, foot: [260, 400]},
  sit: {who: 'ira', e: [296, 176, 37], turn: 0, foot: [296, 560]},
  cheer: {who: 'ira', e: [358, 250, 34], turn: -1, tilt: -4, foot: [380, 300]},
  sure: {who: 'veer', e: [320, 152, 31], turn: 0, foot: [320, 480]},
  tie: {who: 'veer', e: [322, 158, 0], turn: 0, side: -1, m: [310, 217], foot: [470, 640]},
  push: {who: 'veer', e: [548, 148, 0], turn: 0, side: 1, m: [563, 204], foot: [420, 700]},
  carry: {who: 'veer', e: [366, 142, 0], turn: 0, side: 1, m: [390, 193], foot: [350, 600]},
  shrug: {who: 'veer', e: [414, 154, 32], turn: 0, tilt: 3, foot: [420, 420]},
  squeeze: {who: 'veer', e: [248, 186, 31], turn: 0, foot: [245, 300]},
} satisfies Record<string, Pose>;
export type PoseId = keyof typeof POSES;
/** Ira stands 2.4 dogs tall, Veer 2.9 */
const PX = {ira: 2.4 / 1234, veer: 2.9 / 1323};
const size = (id: PoseId): [number, number] => [1 / sc(id, 1), hOf(id, 1) / sc(id, 1)];

const OneEye: React.FC<{x: number; y: number; rx: number; ry: number; lx: number; ly: number; shut: number; joy?: boolean; lash?: number; pupil?: number}> = ({x, y, rx, ry, lx, ly, shut, joy, lash = 0, pupil = 0.62}) => {
  const id = `ey${Math.round(x * 7)}_${Math.round(y * 7)}_${Math.round(rx * 5)}`;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round" fill="none">
      {joy || shut > 0.75 ? (
        <path d={joy ? `M${-rx} 4Q0 ${-ry * 1.05} ${rx} 4` : `M${-rx} 0Q0 ${ry * 0.6} ${rx} 0`} stroke={INK} strokeWidth={6} />
      ) : (
        <>
          <clipPath id={id}>
            <ellipse rx={rx} ry={ry * (1 - shut * 0.8)} />
          </clipPath>
          <g clipPath={`url(#${id})`}>
            <rect x={-rx} y={-ry} width={2 * rx} height={2 * ry} fill="#fffdf6" />
            <ellipse cx={lx * rx * 0.42} cy={ly * ry * 0.42} rx={Math.min(rx, ry) * pupil} ry={ry * pupil * 0.95} fill="#241a2b" />
            <circle cx={lx * rx * 0.42 + rx * 0.2} cy={ly * ry * 0.42 - ry * 0.28} r={rx * 0.22} fill="#fff" />
          </g>
          <path d={`M${-rx} ${-ry * 0.35 * (1 - shut)}Q0 ${-ry * 1.35 * (1 - shut)} ${rx} ${-ry * 0.35 * (1 - shut)}`} stroke={INK} strokeWidth={5.5} />
        </>
      )}
      {lash !== 0 && <path d={`M${lash * rx * 0.95} ${-ry * 0.4}l${lash * 9} -7`} stroke={INK} strokeWidth={5} />}
    </g>
  );
};
const Features: React.FC<{t: number; p: Pose; mood: Look; lx: number; ly: number; seed: number; shut: number}> = ({t, p, mood, lx, ly, seed, shut}) => {
  const [x, y, g] = p.e,
    wow = mood === 'shock',
    joy = mood === 'joy',
    s = Math.max(shut, joy ? 0 : blink(t, seed), mood === 'proud' ? 0.35 : 0),
    girl = p.who === 'ira',
    talk = mood === 'talk' ? Math.abs(sn(t, 0.34)) * Math.abs(sn(t, 0.9, 0.2)) : 0,
    lift = wow ? -15 : joy ? -7 : mood === 'hmm' ? -3 : 0,
    slope = mood === 'worry' ? 9 : mood === 'proud' ? -5 : mood === 'hmm' ? -4 : 2,
    LIP = '#8a2f33';
  const mouth = (mx: number, my: number, w: number, dir = 0) =>
    wow ? (
      <ellipse cx={mx} cy={my + 4} rx={w * 0.42} ry={w * 0.58} fill="#7a2230" stroke={INK} strokeWidth={4} />
    ) : joy || talk > 0.25 ? (
      <path d={`M${mx - w} ${my - 6}Q${mx} ${my + 4} ${mx + w * (dir ? 0.7 : 1)} ${my - 6}Q${mx + w * 0.7} ${my + 24 * (joy ? 1 : talk)} ${mx} ${my + 25 * (joy ? 1 : talk)}Q${mx - w * 0.7} ${my + 24 * (joy ? 1 : talk)} ${mx - w} ${my - 6}Z`} fill="#fff" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    ) : (
      <path
        d={
          mood === 'worry'
            ? `M${mx - w * 0.8} ${my + 6}q${w * 0.4} -10 ${w * 0.8} 0t${w * 0.8} 0`
            : mood === 'hmm'
              ? `M${mx - w * 0.6} ${my + 2}Q${mx} ${my - 3} ${mx + w * 0.7} ${my + 1}`
              : `M${mx - w * 0.9} ${my - 4}Q${mx + 2} ${my + (mood === 'calm' ? 9 : 17)} ${mx + w * 0.9} ${my - (mood === 'proud' ? 9 : 4)}`
        }
        stroke={LIP}
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
      />
    );
  if (p.side) {
    const d = p.side,
      [mx, my] = p.m!;
    return (
      <g>
        <ellipse cx={x - d * 14} cy={y + 38} rx={14} ry={9} fill="#f0584a" opacity=".28" />
        <OneEye x={x} y={y} rx={wow ? 12 : 10.5} ry={wow ? 22 : 18} lx={d * 0.8 + lx * 0.3} ly={ly} shut={s} joy={joy} lash={girl ? -d : 0} />
        <path d={`M${x - d * 17} ${y - 30 + lift + slope * 0.6}Q${x} ${y - 40 + lift} ${x + d * 17} ${y - 31 + lift - slope * 0.4}`} stroke={INK} strokeWidth={girl ? 8 : 10} fill="none" strokeLinecap="round" />
        {wow ? (
          <ellipse cx={mx - d * 9} cy={my} rx={8} ry={12} fill="#7a2230" stroke={INK} strokeWidth={4} />
        ) : joy || talk > 0.25 ? (
          <path d={`M${mx} ${my - 5}Q${mx - d * 16} ${my + 1} ${mx - d * 30} ${my - 9}Q${mx - d * 24} ${my + 17} ${mx - d * 3} ${my + 11}Z`} fill="#fff" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        ) : (
          <path d={mood === 'worry' || mood === 'hmm' ? `M${mx} ${my + 2}Q${mx - d * 14} ${my - 5} ${mx - d * 26} ${my + 3}` : `M${mx} ${my}Q${mx - d * 14} ${my + 9} ${mx - d * 28} ${my - 5}`} stroke={LIP} strokeWidth={6} fill="none" strokeLinecap="round" />
        )}
      </g>
    );
  }
  return (
    <g transform={p.tilt ? `rotate(${p.tilt} ${x} ${y})` : undefined}>
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={x + d * (g + 14)} cy={y + 34} rx={12} ry={8} fill="#f0584a" opacity={p.turn === d ? 0.15 : 0.28} />
      ))}
      {[-1, 1].map((d) => {
        const far = p.turn === d ? 0.84 : 1;
        return (
          <g key={d}>
            <OneEye x={x + d * g} y={y} rx={(wow ? 17 : 14.5) * far} ry={wow ? 23 : 18.5} lx={p.turn * 0.4 + lx} ly={ly} shut={s} joy={joy} lash={girl ? d : 0} pupil={wow ? 0.45 : 0.62} />
            <path d={`M${x + d * (g - 17)} ${y - 33 + lift - slope}Q${x + d * g} ${y - 42 + lift} ${x + d * (g + 17)} ${y - 32 + lift + slope}`} stroke={INK} strokeWidth={girl ? 8 : 10} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <path d={`M${x + p.turn * 7 - 5} ${y + 27}q6 6 12 -1`} stroke="#b0623a" strokeWidth={5} fill="none" strokeLinecap="round" />
      {!p.nomouth && mouth(x + p.turn * 5, y + 50, 20)}
    </g>
  );
};
export type KidProps = {t: number; id: PoseId; x: number; y: number; u: number; mood?: Look; lx?: number; ly?: number; flip?: boolean; a?: number; shut?: number; o?: number; sq?: number; shade?: boolean; up?: number; seed?: number};
/** x, y = the ground under the middle of the feet; up = how high off the ground */
export const Kid: React.FC<KidProps> = ({t, id, x, y, u, mood = 'calm', lx = 0, ly = 0, flip, a = 0, shut = 0, o = 1, sq = 0, shade = true, up = 0, seed}) => {
  if (o <= 0) return null;
  const p = POSES[id] as Pose,
    [W, H] = size(id),
    k = u * PX[p.who],
    f = flip ? -1 : 1;
  return (
    <g opacity={o}>
      {shade && <ellipse cx={x} cy={y - 2} rx={(p.foot[1] / 2) * k * (1 - cl(up / 400) * 0.5)} ry={u * 0.07} fill="#2c4a2a" opacity={0.26} />}
      <g transform={`translate(${x} ${y - up}) rotate(${a}) scale(${f * k * (1 + sq * 0.5)} ${k * (1 - sq) * (1 + sn(t, 2.9, rnd(p.who === 'ira' ? 3 : 8)) * 0.004)}) translate(${-p.foot[0]} ${-H + 6})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {id === 'gasp' && <ellipse cx={278} cy={272} rx={9} ry={14} fill="#1c1f30" />}
        <Features t={t} p={p} mood={mood} lx={flip ? -lx : lx} ly={ly} seed={seed ?? (p.who === 'ira' ? 0.4 : 1.1)} shut={shut} />
      </g>
    </g>
  );
};
/** where a pixel of a pose lands: to put something exactly into a hand */
export const hand = (id: PoseId, x: number, y: number, u: number, px: number, py: number, flip = false): P => {
  const p = POSES[id] as Pose,
    k = u * PX[p.who];
  return [x + (flip ? -1 : 1) * (px - p.foot[0]) * k, y - (size(id)[1] - 6 - py) * k];
};
/** only the fist of a pose, drawn again on top of whatever it holds */
export const Fist: React.FC<{id: PoseId; x: number; y: number; u: number; px: number; py: number; r: number; flip?: boolean; a?: number}> = ({id, x, y, u, px, py, r, flip, a = 0}) => {
  const p = POSES[id] as Pose,
    [W, H] = size(id),
    k = u * PX[p.who],
    c = `fi${id}${px}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(${-p.foot[0]} ${-H + 6})`}>
      <clipPath id={c}>
        <circle cx={px} cy={py} r={r} />
      </clipPath>
      <g clipPath={`url(#${c})`}>
        <Pic id={id} x={0} y={0} w={W} />
      </g>
    </g>
  );
};

/* ------------------------------------------------ the dog ------------------------------------------------
   Drawn in a box 1000 wide: 1000 = one dog = u. Ground at y = 0, facing right. */
export type Feel = 'calm' | 'keen' | 'joy' | 'shy' | 'sleep' | 'smug' | 'wow' | 'away';
const LW = 13;
const Ear: React.FC<{a: number}> = ({a}) => (
  <g transform={`rotate(${a})`}>
    <path d="M-6 -8C-62 14 -86 112 -52 172C-26 212 26 184 34 112C38 62 28 14 -6 -8Z" fill="url(#gEar)" stroke={INK} strokeWidth={LW} strokeLinejoin="round" />
    <path d="M-34 60C-46 100 -40 136 -26 152" stroke="#cf7d46" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".7" />
  </g>
);
/** side head, origin at the middle of the skull; the nose tip is 193 in front of it */
const Head: React.FC<{t: number; feel: Feel; ear?: number; lx?: number; ly?: number; mud?: number}> = ({t, feel, ear = 0, lx = 0.5, ly = 0, mud = 0}) => {
  const shut = feel === 'sleep' ? 1 : blink(t, 0.7);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M-82 -6C-88 -92 -14 -116 44 -96C80 -83 98 -48 134 -32C166 -24 190 -14 187 16C184 48 162 60 128 65C74 78 22 92 -30 80C-70 68 -80 32 -82 -6Z" fill="url(#gFur)" stroke={INK} strokeWidth={LW} />
      <path d="M48 34C78 6 146 -2 181 12C184 42 162 54 128 59C96 68 62 72 44 66C36 58 40 44 48 34Z" fill="url(#gTan)" />
      <ellipse cx={64} cy={-77} rx={15} ry={9} fill="#ffcf92" transform="rotate(24 64 -77)" />
      <path d={feel === 'joy' || feel === 'keen' ? 'M176 30C150 52 116 50 88 28' : feel === 'smug' ? 'M176 34C150 44 116 46 84 20' : 'M174 34C150 44 124 44 100 38'} stroke={INK} strokeWidth={9} fill="none" />
      {feel === 'joy' && <path d="M146 44C150 78 118 84 112 47Z" fill="#ff7d8f" stroke={INK} strokeWidth={7} />}
      <ellipse cx={166} cy={-12} rx={21} ry={17} fill={INK} />
      <ellipse cx={160} cy={-18} rx={7} ry={4} fill="#fff" opacity=".75" />
      {shut > 0.7 ? (
        <path d="M36 -36q18 14 36 0" stroke={INK} strokeWidth={9} fill="none" />
      ) : feel === 'joy' || feel === 'smug' ? (
        <path d="M36 -30q18 -24 36 0" stroke={INK} strokeWidth={10} fill="none" />
      ) : (
        <g>
          <ellipse cx={54} cy={-38} rx={feel === 'wow' ? 23 : 19} ry={feel === 'wow' ? 27 : 22} fill="#fff" stroke={INK} strokeWidth={6} />
          <circle cx={54 + lx * 8} cy={-37 + ly * 9} r={feel === 'wow' ? 9 : 12.5} fill={INK} />
          <circle cx={58 + lx * 8} cy={-43 + ly * 9} r={4.4} fill="#fff" />
        </g>
      )}
      {mud > 0 && (
        <g fill="#7a4a2a" opacity={mud}>
          <ellipse cx={120} cy={-26} rx={26} ry={11} transform="rotate(22 120 -26)" />
          <circle cx={-34} cy={-66} r={20} />
          <circle cx={96} cy={50} r={14} />
        </g>
      )}
      <g transform="translate(-26 -66)">
        <Ear a={ear} />
      </g>
    </g>
  );
};
const Collar: React.FC<{x: number; y: number; a: number; w?: number}> = ({x, y, a, w = 150}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={9}>
    <rect x={-17} y={-w / 2} width={34} height={w} rx={15} fill={RASP} />
    <circle cx={4} cy={w / 2 + 16} r={21} fill="#ffd23a" />
  </g>
);
const Mud: React.FC<{o: number; pts: [number, number, number][]}> = ({o, pts}) =>
  o <= 0 ? null : (
    <g fill="#7a4a2a" opacity={o}>
      {pts.map(([x, y, r], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.7} />
          <circle cx={x + r * 1.1} cy={y + r * 0.5} r={r * 0.3} />
        </g>
      ))}
    </g>
  );
/** stretched out flat: exactly one u from the tail tip (x) to the nose. `k` under 1 bunches him up between two stamps */
export const DogFlat: React.FC<{t: number; x: number; y: number; u: number; flip?: boolean; feel?: Feel; k?: number; ear?: number; mud?: number}> = ({t, x, y, u, flip, feel = 'calm', k = 1, ear = 0, mud = 0}) => {
  const s = u / 1000,
    breath = feel === 'sleep' ? sn(t, 2.4) * 8 : 0;
  return (
    <g transform={`translate(${flip ? x + u : x} ${y}) scale(${(flip ? -s : s) * k} ${s * (2 - k)})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={500} cy={0} rx={470} ry={20} fill="#2c4a2a" opacity=".3" />
      <path d="M250 -120C160 -100 90 -60 7 -22C80 -22 180 -30 260 -50Z" fill="url(#gFur)" stroke={INK} strokeWidth={LW} />
      <path d="M700 -70C760 -60 840 -48 880 -34C900 -20 890 -6 868 -6H720C690 -10 680 -50 700 -70Z" fill="url(#gTan)" stroke={INK} strokeWidth={LW} />
      <path d={`M205 -80C195 -178 300 ${-206 - breath} 430 ${-200 - breath}C560 ${-196 - breath} 650 ${-206 - breath} 745 -214C800 -214 830 -160 815 -90C800 -20 740 -8 640 -8H290C230 -8 208 -30 205 -80Z`} fill="url(#gFur)" stroke={INK} strokeWidth={LW} />
      <path d="M300 -172C420 -186 540 -184 660 -188" stroke="#f0a76a" strokeWidth={14} fill="none" opacity=".7" />
      <path d="M225 -60C225 -130 330 -140 350 -70C356 -36 330 -8 300 -8H130C104 -8 104 -36 130 -38H224Z" fill="url(#gFur)" stroke={INK} strokeWidth={LW} />
      <path d="M170 -36H132C108 -34 108 -12 130 -12H176Z" fill="url(#gTan)" />
      <Mud o={mud} pts={[[420, -120, 36], [600, -70, 30], [330, -40, 24]]} />
      <Collar x={752} y={-112} a={12} w={176} />
      <g transform="translate(800 -88)">
        <Head t={t} feel={feel} ear={ear} mud={mud} />
      </g>
    </g>
  );
};
/** on his feet: walking, digging, pushing with his nose. x = the middle of the dog */
export const Dog: React.FC<{t: number; x: number; y: number; u: number; flip?: boolean; feel?: Feel; go?: number; pace?: number; dig?: number; nod?: number; ear?: number; tail?: number; lx?: number; ly?: number; mud?: number; a?: number; shade?: boolean}> = ({
  t, x, y, u, flip, feel = 'calm', go = 0, pace = 3.2, dig = 0, nod = 0, ear, tail = 1, lx = 0.5, ly = 0, mud = 0, a = 0, shade = true,
}) => {
  const s = u / 1000,
    ph = t * pace * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 16 * go + Math.abs(sn(t, 0.17)) * 12 * dig,
    fl = ear ?? go * (18 + 14 * Math.sin(ph * 1)) + dig * (30 + 26 * Math.sin(t * 34)),
    wag = Math.sin(t * (feel === 'joy' || feel === 'keen' ? 17 : 7)) * 16 * tail,
    leg = (lx0: number, off: number, front: boolean) => {
      const q = ph + off * Math.PI,
        dq = t * 30 + off * Math.PI,
        dx = Math.sin(q) * 62 * go + (front ? dig * (70 + Math.cos(dq) * 76) : 0),
        dy = -Math.max(0, Math.cos(q)) * 42 * go - (front ? dig * (30 + Math.sin(dq) * 50) : 0);
      return (
        <g key={lx0}>
          <path d={`M${lx0 - 34} ${-150 - bob}L${lx0 - 26 + dx * 0.8} ${-30 + dy}H${lx0 + 34 + dx * 0.8}L${lx0 + 42} ${-150 - bob}Z`} fill="url(#gFur)" stroke={INK} strokeWidth={LW} />
          <path d={`M${lx0 - 32 + dx} ${dy}C${lx0 - 38 + dx} ${-46 + dy} ${lx0 + 34 + dx} ${-54 + dy} ${lx0 + 58 + dx} ${-24 + dy}C${lx0 + 66 + dx} ${-6 + dy} ${lx0 + 56 + dx} ${dy} ${lx0 + 44 + dx} ${dy}Z`} fill="url(#gTan)" stroke={INK} strokeWidth={LW} />
        </g>
      );
    };
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s}) translate(-520 0)`} strokeLinejoin="round" strokeLinecap="round">
      {shade && <ellipse cx={470} cy={0} rx={360} ry={26} fill="#2c4a2a" opacity=".28" />}
      <g transform={`rotate(${dig * 13} 250 0)`}>
        {leg(330, 0.5, false)}
        {leg(690, 1.5, true)}
        <g transform={`translate(210 ${-226 - bob}) rotate(${wag - dig * 20})`}>
          <path d="M20 26C-40 -10 -76 -70 -92 -146C-52 -110 -10 -62 40 -24Z" fill="url(#gFur)" stroke={INK} strokeWidth={LW} />
        </g>
        <path d={`M190 ${-180 - bob}C185 ${-264 - bob} 262 ${-276 - bob} 350 ${-268 - bob}C500 ${-258 - bob} 600 ${-268 - bob} 680 ${-316 - bob}C740 ${-366 - bob} 800 ${-352 - bob} 812 ${-296 - bob}C818 ${-220 - bob} 780 ${-140 - bob} 730 ${-108 - bob}C660 ${-76 - bob} 420 ${-80 - bob} 280 ${-90 - bob}C210 ${-98 - bob} 192 ${-130 - bob} 190 ${-180 - bob}Z`} fill="url(#gFur)" stroke={INK} strokeWidth={LW} />
        <path d={`M280 ${-244 - bob}C400 ${-250 - bob} 540 ${-238 - bob} 650 ${-270 - bob}`} stroke="#f0a76a" strokeWidth={14} fill="none" opacity=".7" />
        <path d={`M770 ${-240 - bob}C776 ${-190 - bob} 740 ${-128 - bob} 690 ${-104 - bob}C720 ${-150 - bob} 724 ${-200 - bob} 770 ${-240 - bob}Z`} fill="url(#gTan)" />
        <Mud o={mud} pts={[[430, -200, 40], [560, -140, 34], [300, -170, 26], [670, -230, 24]]} />
        {leg(270, 0, false)}
        {leg(640, 1, true)}
        <Collar x={748} y={-300 - bob} a={38} w={164} />
        <g transform={`translate(${800 + nod * 46} ${-366 - bob * 1.4 + nod * 190}) rotate(${nod * 24 + sn(t, 2.6) * 2})`}>
          <Head t={t} feel={feel} ear={fl} lx={lx} ly={ly} mud={mud} />
        </g>
      </g>
    </g>
  );
};
/** sitting, seen from the front. eL and eR lift his ears: 0 hang, 100 up, under 0 over the eye */
export const DogFront: React.FC<{t: number; x: number; y: number; u: number; feel?: Feel; eL?: number; eR?: number; lx?: number; ly?: number; mud?: number; tilt?: number; sq?: number; paw?: number}> = ({t, x, y, u, feel = 'calm', eL = 0, eR = 0, lx = 0, ly = 0, mud = 0, tilt = 0, sq = 0, paw = 0}) => {
  const s = u / 1000,
    shut = feel === 'sleep' ? 1 : feel === 'smug' ? 0 : blink(t, 0.7),
    wag = Math.sin(t * (feel === 'joy' || feel === 'keen' || feel === 'smug' ? 15 : 5)) * 14,
    br = sn(t, 2.7) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse rx={250} ry={26} fill="#2c4a2a" opacity=".28" />
      <g transform={`translate(120 -60) rotate(${wag})`}>
        <path d="M0 30C80 10 130 -50 150 -130C100 -90 50 -60 0 -40Z" fill="url(#gFur)" stroke={INK} strokeWidth={LW} />
      </g>
      <path d={`M-150 -40C-190 -160 -130 -350 0 ${-356 + br}C130 -350 190 -160 150 -40C130 0 -130 0 -150 -40Z`} fill="url(#gFur)" stroke={INK} strokeWidth={LW} />
      <path d="M-72 -300C-92 -200 -70 -110 0 -90C70 -110 92 -200 72 -300C30 -270 -30 -270 -72 -300Z" fill="url(#gTan)" />
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(${d} 1)`}>
          <path d="M84 -10C90 -120 190 -130 206 -56C214 -10 180 0 150 0H96Z" fill="url(#gFur)" stroke={INK} strokeWidth={LW} />
          <path d="M110 0C104 -44 190 -50 214 -22C222 -6 212 0 200 0Z" fill="url(#gTan)" stroke={INK} strokeWidth={LW} />
        </g>
      ))}
      <Mud o={mud} pts={[[-60, -180, 36], [70, -120, 30], [-120, -90, 30], [40, -290, 20]]} />
      {[-1, 1].map((d) => {
        const l = d > 0 ? paw : 0;
        return (
          <g key={d} transform={`translate(${d * 48} -190) rotate(${-l * 84})`}>
            <path d="M-32 0L-28 160H28L32 0Z" fill="url(#gFur)" stroke={INK} strokeWidth={LW} />
            <path d="M-40 190C-46 136 46 136 40 190Z" fill="url(#gTan)" stroke={INK} strokeWidth={LW} />
          </g>
        );
      })}
      <g transform={`translate(0 ${-330 + br})`}>
        <rect x={-96} y={-22} width={192} height={38} rx={18} fill={RASP} stroke={INK} strokeWidth={9} />
        <circle cy={30} r={23} fill="#ffd23a" stroke={INK} strokeWidth={9} />
      </g>
      <g transform={`translate(0 ${-460 + br}) rotate(${tilt + sn(t, 3.3) * 1.6})`}>
        <path d="M-128 -20C-134 -120 -60 -150 0 -150C60 -150 134 -120 128 -20C124 40 96 62 84 92C66 128 30 138 0 138C-30 138 -66 128 -84 92C-96 62 -124 40 -128 -20Z" fill="url(#gFur)" stroke={INK} strokeWidth={LW} />
        <path d="M-20 -128C-26 -70 -30 -20 -56 20C-90 60 -76 128 0 130C76 128 90 60 56 20C30 -20 26 -70 20 -128Z" fill="url(#gTan)" opacity=".96" />
        <path d="M-15 -134C-22 -80 -26 -40 -40 -4H40C26 -40 22 -80 15 -134Z" fill="#c46a33" opacity=".85" />
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * 58} cy={-74} rx={20} ry={11} fill="#ffcf92" transform={`rotate(${d * (feel === 'shy' ? 24 : -12)} ${d * 58} -74)`} />
        ))}
        {[-1, 1].map((d) =>
          shut > 0.7 ? (
            <path key={d} d={`M${d * 58 - 24} -26q24 18 48 0`} stroke={INK} strokeWidth={10} fill="none" />
          ) : feel === 'joy' || feel === 'smug' ? (
            <path key={d} d={`M${d * 58 - 25} -18q25 -34 50 0`} stroke={INK} strokeWidth={11} fill="none" />
          ) : (
            <g key={d}>
              <ellipse cx={d * 58} cy={-28} rx={feel === 'wow' ? 32 : 27} ry={feel === 'wow' ? 37 : 31} fill="#fff" stroke={INK} strokeWidth={7} />
              <circle cx={d * 58 + lx * 12} cy={-26 + ly * 13} r={feel === 'wow' ? 12 : 18} fill={INK} />
              <circle cx={d * 58 + lx * 12 + 6} cy={-34 + ly * 13} r={6} fill="#fff" />
            </g>
          ),
        )}
        <path d="M-34 34C-34 14 34 14 34 34C34 56 14 68 0 68C-14 68 -34 56 -34 34Z" fill={INK} />
        <ellipse cx={-10} cy={30} rx={10} ry={5} fill="#fff" opacity=".7" />
        <path d={feel === 'shy' ? 'M0 68V82M-34 100Q0 80 34 100' : feel === 'joy' || feel === 'smug' || feel === 'keen' ? 'M0 68V84M-48 80Q-30 112 0 88Q30 112 48 80' : 'M0 68V86M-32 92Q-14 100 0 88Q14 100 32 92'} stroke={INK} strokeWidth={10} fill="none" />
        {feel === 'joy' && <path d="M-22 101Q0 88 22 101Q20 140 0 140Q-20 140 -22 101Z" fill="#ff7d8f" stroke={INK} strokeWidth={8} />}
        {feel === 'shy' && [-1, 1].map((d) => <ellipse key={d} cx={d * 88} cy={30} rx={24} ry={14} fill="#ff6a7c" opacity=".5" />)}
        {mud > 0 && (
          <g fill="#7a4a2a" opacity={mud}>
            <ellipse cx={-70} cy={-104} rx={34} ry={18} transform="rotate(-20 -70 -104)" />
            <ellipse cx={64} cy={84} rx={24} ry={14} />
            <circle cx={96} cy={-60} r={13} />
            <ellipse cx={-6} cy={14} rx={26} ry={9} />
          </g>
        )}
        {[-1, 1].map((d) => {
          const e = d < 0 ? eL : eR;
          return (
            <g key={d} transform={`scale(${d} 1) translate(106 -86)`}>
              <g transform={`scale(-1.08 1.14)`}>
                <Ear a={e >= 0 ? e * 1.3 + sn(t, 2.1, d) * 2 : e * 0.62} />
              </g>
            </g>
          );
        })}
      </g>
    </g>
  );
};
/** from straight above, for the map */
export const DogTop: React.FC<{t: number; x: number; y: number; a: number; u: number; go?: number}> = ({t, x, y, a, u, go = 0}) => {
  const s = u / 1000,
    w = Math.sin(t * 22) * go;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s}) translate(-500 0)`} strokeLinejoin="round" strokeLinecap="round" stroke={INK} strokeWidth={LW * 1.4}>
      <ellipse cx={480} cy={26} rx={360} ry={130} fill="#2c4a2a" opacity=".25" stroke="none" />
      {[[330, -1, 1], [330, 1, -1], [680, -1, -1], [680, 1, 1]].map(([lx, d, q], i) => (
        <ellipse key={i} cx={lx + w * q * 60} cy={d * 108} rx={52} ry={30} fill="url(#gTan)" />
      ))}
      <path d={`M210 -30C130 -30 60 ${-20 + sn(t, 0.28) * 60} 10 ${sn(t, 0.28) * 70}C70 ${30 + sn(t, 0.28) * 60} 130 40 210 34Z`} fill="url(#gFur)" />
      <path d="M190 0C190 -120 300 -124 440 -112C560 -108 640 -124 720 -100C780 -60 780 60 720 100C640 124 560 108 440 112C300 124 190 120 190 0Z" fill="url(#gFur)" />
      <path d="M260 0H660" stroke="#f0a76a" strokeWidth={26} opacity=".6" />
      <rect x={712} y={-92} width={36} height={184} rx={16} fill={RASP} />
      <path d="M740 -84C800 -110 860 -80 900 -44C950 -34 994 -24 994 0C994 24 950 34 900 44C860 80 800 110 740 84Z" fill="url(#gFur)" />
      <ellipse cx={974} cy={0} rx={22} ry={18} fill={INK} stroke="none" />
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(800 ${d * 84}) scale(1 ${d}) rotate(${-14 - go * 20 + w * 8})`}>
          <path d="M20 -20C-20 10 -110 70 -120 120C-90 150 0 90 40 20Z" fill="url(#gEar)" />
        </g>
      ))}
    </g>
  );
};

/* ------------------------------------------------ the cloud: small, grey, punctual ------------------------------------------------ */
export const Cloud: React.FC<{t: number; x: number; y: number; s?: number; watch?: number; lx?: number; ly?: number; legs?: number; step?: number; smile?: boolean; flip?: boolean; tap?: number}> = ({t, x, y, s = 1, watch = 0, lx = 0, ly = 0, legs = 0, step = 0, smile, flip, tap = 0}) => {
  const L2 = '#4c4f7c',
    fy = sn(t, 3.4) * 7;
  const leg = (d: number) => {
    const q = step * Math.PI + (d > 0 ? Math.PI : 0),
      fx = d * 44 + Math.sin(q) * 62,
      up = Math.max(0, Math.cos(q)) * 44;
    return (
      <g key={d} stroke={L2} strokeWidth={6} strokeLinejoin="round">
        <path d={`M${d * 44} 60L${fx} ${176 - up}`} stroke={L2} strokeWidth={26} strokeLinecap="round" />
        <path d={`M${d * 44} 60L${fx} ${176 - up}`} stroke="#fbe2cf" strokeWidth={15} strokeLinecap="round" />
        <path d={`M${d * 44 - 30} 50L${mix(d * 44, fx, 0.62) - 27} ${mix(60, 176 - up, 0.62)}h54L${d * 44 + 30} 50Z`} fill="#4a6fd0" />
        <path d={`M${fx - 20} ${190 - up}q0 -22 20 -22q34 0 36 22Z`} fill="#fbe2cf" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y + fy}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      {legs > 0 && [-1, 1].map(leg)}
      {tap > 0 && (
        <g stroke={L2} strokeWidth={6}>
          <rect x={-16} y={66} width={32} height={44} rx={6} fill="#ffd35a" />
          <rect x={-46} y={98} width={62} height={24} rx={11} fill="#ffc03a" />
          <rect x={-46} y={110} width={24} height={30} rx={6} fill="#ffc03a" />
          <g transform={`translate(0 74) rotate(${tap * 90})`}>
            <rect x={-34} y={-9} width={68} height={18} rx={9} fill="#e5486f" />
          </g>
        </g>
      )}
      <path d="M-170 62C-236 62 -246 -22 -178 -36C-184 -104 -104 -132 -66 -92C-40 -156 64 -160 86 -92C136 -118 198 -82 184 -28C244 -14 232 62 168 62Z" fill="url(#gCloud)" stroke={L2} strokeWidth={8} />
      <path d="M-128 -60C-116 -88 -88 -94 -70 -80M-30 -112C-6 -132 34 -130 52 -108" stroke="#fff" strokeWidth={11} fill="none" opacity=".9" />
      <g transform="translate(10 -16)">
        {[-1, 1].map((d) => (
          <g key={d}>
            <circle cx={d * 44} r={34} fill="#fff" fillOpacity=".75" stroke="#3b3f6b" strokeWidth={8} />
            {blink(t, 1.9) > 0.6 ? (
              <path d={`M${d * 44 - 13} 0q13 9 26 0`} stroke="#23264a" strokeWidth={7} fill="none" />
            ) : (
              <circle cx={d * 44 + lx * 13} cy={ly * 13} r={11} fill="#23264a" />
            )}
          </g>
        ))}
        <path d="M-10 -4Q0 -12 10 -4" stroke="#3b3f6b" strokeWidth={8} fill="none" />
        <path d={smile ? 'M-20 40Q0 60 20 40' : 'M-14 46H14'} stroke="#3b3f6b" strokeWidth={7} fill="none" />
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * 74} cy={34} rx={16} ry={9} fill="#ff8fb0" opacity=".45" />
        ))}
      </g>
      {/* the arm with the wristwatch */}
      <g transform={`translate(150 30) rotate(${mix(30, -52, watch)})`}>
        <path d="M0 0H74" stroke={L2} strokeWidth={30} />
        <path d="M0 0H74" stroke="#dcdcf2" strokeWidth={17} />
        <g transform="translate(58 0)">
          <rect x={-10} y={-21} width={20} height={42} rx={5} fill="#7a4a2a" stroke={L2} strokeWidth={4} />
          <circle r={20} fill="#fff" stroke="#e0a030" strokeWidth={7} />
          <path d="M0 0V-12M0 0L8 5" stroke={INK} strokeWidth={4} />
        </g>
        <circle cx={92} r={17} fill="#efeffb" stroke={L2} strokeWidth={6} />
      </g>
    </g>
  );
};

/* ------------------------------------------------ sticks, rope, cloth ------------------------------------------------ */
/** a stick from (x, y), n dogs long, ang degrees up from the right. The two ends of its middle line are exactly n*u apart */
export const Stick: React.FC<{t: number; x: number; y: number; n: number; u: number; ang: number; kind?: 'short' | 'giant'; feel?: 'keen' | 'sleep' | 'one' | 'joy' | 'worry' | 'calm' | 'wow' | 'yawn' | null; up?: boolean; at?: number; marks?: number; line?: string | null; glow?: string | null; o?: number}> = ({t, x, y, n, u, ang, kind = 'short', feel = 'calm', up, at, marks = 1, line, glow, o = 1}) => {
  const w = u * (kind === 'giant' ? 0.24 : 0.17),
    Ln = n * u,
    a = ((ang % 360) + 360) % 360,
    turn = a > 90 && a < 270 ? -1 : 1,
    ex = Ln * (at ?? (kind === 'giant' ? 0.62 : 0.72)),
    r = u * (kind === 'giant' ? 0.1 : 0.105);
  const m1 = kind === 'giant' ? u * 0.055 : w * 0.4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${-ang}) scale(1 ${turn})`} opacity={o} strokeLinejoin="round">
      {glow && <rect x={-u * 0.08} y={-w / 2 - u * 0.08} width={Ln + u * 0.16} height={w + u * 0.16} rx={w} fill={glow} opacity={0.55 + 0.15 * sn(t, 0.9)} />}
      <rect x={0} y={-w / 2} width={Ln} height={w} rx={w * 0.34} fill={kind === 'giant' ? 'url(#gGiant)' : 'url(#gStick)'} stroke={INK} strokeWidth={u * 0.022} />
      {[...Array(Math.round(n * 3))].map((_, i) => {
        const bx = (i + 0.3 + rnd(i * 3 + n) * 0.5) * (Ln / Math.round(n * 3)),
          by = (rnd(i * 7 + n) - 0.4) * w * 0.5;
        return <path key={i} d={`M${bx} ${by}q${u * 0.06} ${-w * 0.08} ${u * 0.13} 0`} stroke="#7d4a1e" strokeWidth={u * 0.014} fill="none" opacity=".55" strokeLinecap="round" />;
      })}
      <ellipse cx={u * 0.035} rx={u * 0.03} ry={w * 0.36} fill="#ffe2b0" stroke="#a4672b" strokeWidth={u * 0.01} />
      <ellipse cx={Ln - u * 0.035} rx={u * 0.03} ry={w * 0.36} fill="#ffe2b0" stroke="#a4672b" strokeWidth={u * 0.01} />
      {line && <rect x={0} y={-w * 0.16} width={Ln} height={w * 0.32} rx={w * 0.16} fill={line} stroke="#fff" strokeWidth={u * 0.014} />}
      {marks > 0 &&
        [...Array(Math.max(0, Math.ceil(Math.min(n, marks * n)) - 1))].map((_, i) => <rect key={i} x={(i + 1) * u - u * 0.018} y={-w / 2 + u * 0.01} width={u * 0.036} height={w - u * 0.02} fill="#fff" opacity=".95" />)}
      {feel && (
        <g transform={`translate(${ex} ${kind === 'giant' || up ? 0 : -w * 0.5}) ${up ? `scale(1 ${turn}) rotate(${ang}) scale(1.25)` : ''}`}>
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${d * r * 1.02} ${-r * 0.55})`}>
              <circle r={r} fill="#fff" stroke={INK} strokeWidth={u * 0.018} />
              {feel === 'sleep' || feel === 'yawn' || (feel === 'one' && d < 0) || blink(t, rnd(n) * 3) > 0.6 ? (
                <>
                  <circle r={r} fill={kind === 'giant' ? '#c98d50' : '#e0a55a'} stroke={INK} strokeWidth={u * 0.018} />
                  <path d={`M${-r * 0.7} ${r * 0.1}Q0 ${r * 0.6} ${r * 0.7} ${r * 0.1}`} stroke={INK} strokeWidth={u * 0.018} fill="none" />
                </>
              ) : feel === 'joy' ? (
                <path d={`M${-r * 0.6} ${r * 0.2}Q0 ${-r * 0.8} ${r * 0.6} ${r * 0.2}`} stroke={INK} strokeWidth={u * 0.026} fill="none" strokeLinecap="round" />
              ) : (
                <circle cx={r * (kind === 'giant' ? 0 : 0.34)} cy={feel === 'worry' ? -r * 0.2 : r * 0.1} r={r * (feel === 'wow' ? 0.34 : 0.54)} fill={INK} />
              )}
            </g>
          ))}
          {feel === 'yawn' && <ellipse cy={m1 + r * 0.9} rx={r * 0.7} ry={r * (0.8 + 0.3 * Math.abs(sn(t, 1.6)))} fill="#7a2230" stroke={INK} strokeWidth={u * 0.018} />}
          <path
            opacity={feel === 'yawn' ? 0 : 1}
            d={feel === 'joy' || feel === 'keen' ? `M${-r * 0.8} ${m1}Q0 ${m1 + r * 0.9} ${r * 0.8} ${m1}` : feel === 'worry' ? `M${-r * 0.7} ${m1 + r * 0.4}Q0 ${m1 - r * 0.2} ${r * 0.7} ${m1 + r * 0.4}` : `M${-r * 0.7} ${m1 + r * 0.2}H${r * 0.7}`}
            stroke={INK}
            strokeWidth={u * 0.026}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
};
/** a loop of rope round a joint */
export const Loop: React.FC<{x: number; y: number; u: number; p?: number; ends?: P[]}> = ({x, y, u, p = 1, ends}) =>
  p <= 0 ? null : (
    <g strokeLinecap="round" fill="none">
      {ends?.map(([ex, ey], i) => (
        <g key={i}>
          <path d={`M${x} ${y}Q${(x + ex) / 2} ${(y + ey) / 2 + 8} ${ex} ${ey}`} stroke={INK} strokeWidth={u * 0.07} />
          <path d={`M${x} ${y}Q${(x + ex) / 2} ${(y + ey) / 2 + 8} ${ex} ${ey}`} stroke={ROPE} strokeWidth={u * 0.042} />
        </g>
      ))}
      {[-1, 0, 1].map((i) => (
        <g key={i} transform={`translate(${x + i * u * 0.055} ${y + u * 0.08}) scale(${p})`}>
          <ellipse rx={u * 0.055} ry={u * 0.21} stroke={INK} strokeWidth={u * 0.07} />
          <ellipse rx={u * 0.055} ry={u * 0.21} stroke={ROPE} strokeWidth={u * 0.044} />
        </g>
      ))}
    </g>
  );
/** where the third corner is when sides l (left) and r (right) stand on a base */
export const apex = (l: number, r: number, base: number): P => {
  const x = (l * l + base * base - r * r) / (2 * base);
  return [x, Math.sqrt(Math.max(0, l * l - x * x))];
};
export const angles = (l: number, r: number, base: number): P => {
  const [x, y] = apex(l, r, base);
  return [Math.atan2(y, x) / RAD, Math.atan2(y, base - x) / RAD];
};
export const tip = (x: number, y: number, n: number, u: number, ang: number): P => [x + Math.cos(ang * RAD) * n * u, y - Math.sin(ang * RAD) * n * u];

/** the finished tent: its front is the triangle A, B, apex; the cloth runs back to a peg behind the left corner */
export const Tent: React.FC<{t: number; A: P; B: P; C: P; u: number; p?: number; inside?: any}> = ({t, A, B, C, u, p = 1, inside}) => {
  const G: P = [A[0] - u * 0.75, A[1] - u * 0.42],
    q = eo(cl(p)),
    f = (a: P): P => [mix(C[0], a[0], q), mix(C[1], a[1], q)],
    [ax, ay] = f(A),
    [bx, by] = f(B),
    [gx, gy] = f(G),
    fl = sn(t, 2.1) * u * 0.02;
  return (
    <g strokeLinejoin="round" strokeWidth={u * 0.028} stroke={INK}>
      <ellipse cx={(A[0] + B[0]) / 2 - u * 0.3} cy={A[1] + u * 0.12} rx={u * 3.4} ry={u * 0.16} fill="#2c4a2a" opacity={0.25 * q} stroke="none" />
      <path d={`M${ax} ${ay}L${bx} ${by}L${C[0]} ${C[1]}Z`} fill="url(#gClothIn)" />
      {inside && (
        <g>
          <clipPath id="tentin">
            <path d={`M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${C[0]} ${C[1]}Z`} />
          </clipPath>
          <g clipPath="url(#tentin)" strokeWidth={0}>{inside}</g>
        </g>
      )}
      <path d={`M${C[0]} ${C[1]}L${gx} ${gy}Q${mix(gx, ax, 0.5)} ${mix(gy, ay, 0.5) + fl} ${ax} ${ay}Z`} fill="url(#gCloth)" />
      <path d={`M${mix(C[0], gx, 0.5)} ${mix(C[1], gy, 0.5)}L${mix(gx, ax, 0.55)} ${mix(gy, ay, 0.55)}`} stroke="#ffb3cb" strokeWidth={u * 0.03} fill="none" opacity=".7" />
      {q > 0.95 && (
        <g>
          <path d={`M${G[0]} ${G[1]}l${-u * 0.16} ${u * 0.08}`} stroke={ROPE} strokeWidth={u * 0.04} />
          <rect x={G[0] - u * 0.22} y={G[1] - u * 0.06} width={u * 0.07} height={u * 0.22} rx={u * 0.03} fill="#ffd23a" />
        </g>
      )}
    </g>
  );
};
/** loose cloth: h = how high its middle stands (1 = like a tent, 0 = a puddle) */
export const Cloth: React.FC<{t: number; x: number; y: number; w: number; h: number; tri?: number}> = ({t, x, y, w, h, tri = 0}) => {
  const f = (i: number) => sn(t, 1.7, i * 0.23) * (2 + h * 0.03);
  return (
    <g strokeLinejoin="round" stroke={INK} strokeWidth={4}>
      <ellipse cx={x} cy={y} rx={w * 0.55} ry={14} fill="#2c4a2a" opacity=".22" stroke="none" />
      {tri > 0 ? (
        <path d={`M${x - w / 2} ${y}Q${mix(x - w * 0.4, x - w * 0.25, tri)} ${y - h * mix(0.9, 0.5, tri)} ${x - w * 0.03} ${y - h}Q${x} ${y - h - 6} ${x + w * 0.03} ${y - h}Q${mix(x + w * 0.4, x + w * 0.25, tri)} ${y - h * mix(0.9, 0.5, tri)} ${x + w / 2} ${y}Z`} fill="url(#gCloth)" />
      ) : (
        <path d={`M${x - w / 2} ${y}C${x - w * 0.42} ${y - h * 0.4 - 26 + f(0)} ${x - w * 0.3} ${y - h * 0.7 - 12} ${x - w * 0.16} ${y - h * 0.86 - 30 + f(1)}C${x - w * 0.04} ${y - h - 34} ${x + w * 0.08} ${y - h - 20 + f(2)} ${x + w * 0.2} ${y - h * 0.8 - 34}C${x + w * 0.32} ${y - h * 0.6 - 20 + f(3)} ${x + w * 0.44} ${y - h * 0.3 - 30} ${x + w / 2} ${y}Q${x} ${y + 16} ${x - w / 2} ${y}Z`} fill="url(#gCloth)" />
      )}
      {[-0.3, -0.08, 0.16, 0.33].map((q, i) => (
        <path key={i} d={`M${x + w * q} ${y - 4}Q${x + w * q * 0.8} ${y - h * 0.3 - 8} ${x + w * q * 0.5} ${y - h * (0.7 - Math.abs(q) * 0.7) - 8}`} stroke="#a3164b" strokeWidth={4} fill="none" opacity=".45" strokeLinecap="round" />
      ))}
    </g>
  );
};

/* ------------------------------------------------ the bank, the hill, and what is buried in it ------------------------------------------------ */
export const Poles: React.FC<{x: number; y: number; u: number; a?: number; shine?: number; t?: number}> = ({x, y, u, a = 0, shine = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={u * 0.018}>
    {[[0.03, -0.17], [-0.03, -0.105], [0.02, -0.04], [-0.01, 0.025], [0.025, 0.09]].map(([dx, dy], i) => (
      <g key={i} transform={`translate(${dx * u} ${dy * u})`}>
        <rect x={-0.62 * u} y={-0.024 * u} width={1.24 * u} height={0.048 * u} rx={0.022 * u} fill={i % 2 ? '#b9c4dc' : '#d6deee'} />
        <rect x={-0.6 * u} y={-0.015 * u} width={1.2 * u} height={0.011 * u} fill="#fff" stroke="none" />
        {[-0.34, 0.06].map((q) => (
          <rect key={q} x={(q + dx * 2) * u} y={-0.033 * u} width={0.13 * u} height={0.066 * u} rx={0.014 * u} fill="#8794b4" />
        ))}
        <circle cx={0.64 * u} r={0.034 * u} fill="#5b6787" />
        <circle cx={-0.64 * u} r={0.034 * u} fill="#5b6787" />
      </g>
    ))}
    {[-0.17, 0.25].map((q) => (
      <g key={q}>
        <rect x={q * u} y={-u * 0.225} width={u * 0.075} height={u * 0.37} rx={u * 0.03} fill={RASP} />
        <path d={`M${(q + 0.037) * u} ${-u * 0.225}q${-0.1 * u} ${-0.12 * u} ${-0.15 * u} ${-0.02 * u}q${0.05 * u} ${0.05 * u} ${0.15 * u} ${0.02 * u}q${0.1 * u} ${-0.12 * u} ${0.15 * u} ${-0.02 * u}q${-0.05 * u} ${0.05 * u} ${-0.15 * u} ${0.02 * u}Z`} fill="#ff7aa6" />
      </g>
    ))}
    {shine > 0 && (
      <g stroke="none">
        {[0, 1, 2].map((i) => (
          <Spark key={i} x={(-0.4 + i * 0.38) * u} y={-u * 0.2 + sn(t, 2, i * 0.3) * 6} r={u * 0.12 * shine * Math.abs(sn(t, 1.3, i * 0.33))} c="#fff" />
        ))}
      </g>
    )}
  </g>
);
const Tuft: React.FC<{x: number; y: number; s?: number; t: number; c?: string}> = ({x, y, s = 1, t, c = '#7fa53a'}) => (
  <path d={`M${x - 14 * s} ${y}Q${x - 12 * s} ${y - 16 * s} ${x - 20 * s + sn(t, 2.3, x) * 3} ${y - 30 * s}Q${x - 6 * s} ${y - 18 * s} ${x - 3 * s} ${y - 6 * s}Q${x - 2 * s} ${y - 26 * s} ${x + 3 * s + sn(t, 2.1, x) * 4} ${y - 42 * s}Q${x + 6 * s} ${y - 22 * s} ${x + 6 * s} ${y - 6 * s}Q${x + 12 * s} ${y - 18 * s} ${x + 24 * s + sn(t, 2.6, x) * 3} ${y - 26 * s}Q${x + 16 * s} ${y - 12 * s} ${x + 14 * s} ${y}Z`} fill={c} />
);
export const Flower: React.FC<{x: number; y: number; s?: number; c?: string; t: number; bend?: number}> = ({x, y, s = 1, c = '#ff6f9f', t, bend = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.8, x) * 4 + bend})`} strokeLinecap="round">
    <path d="M0 0Q-4 -26 0 -52" stroke="#4f8a34" strokeWidth={7} fill="none" />
    <path d="M0 -18Q18 -30 26 -22Q16 -10 0 -14Z" fill="#6aa83f" />
    {[...Array(6)].map((_, i) => (
      <ellipse key={i} cy={-15} rx={9} ry={14} fill={c} stroke={INK} strokeWidth={2} transform={`translate(0 -60) rotate(${i * 60})`} />
    ))}
    <circle cy={-60} r={9} fill="#ffd23a" stroke={INK} strokeWidth={2} />
  </g>
);
/* the fixed world of every scene on the meadow, in the pixels of the painting */
export const U = 130, // one dog
  BX = 1330, // the foot of the bank
  GY = 984, // the grass the sticks lie on
  GW = U * 0.24,
  PY = GY - GW - U * 0.085; // the height of the corners: the short sticks lie on top of the giant
const BANK = `M${BX - 90} 1140V${GY + 60}C${BX - 30} ${GY + 40} ${BX - 4} ${GY - 10} ${BX + 4} ${GY - 44}C${BX + 22} ${GY - 134} ${BX + 90} ${GY - 172} ${BX + 210} ${GY - 196}C${BX + 380} ${GY - 226} ${BX + 520} ${GY - 236} ${BX + 760} ${GY - 262}V1140Z`;
/** dug = dogs of tunnel; giant = dogs of the giant inside; cut = 1 opens the side of the hill so that we can look in */
export const Bank: React.FC<{t: number; dug?: number; giant?: number; cut?: number; poles?: boolean; flower?: boolean}> = ({t, dug = 0, giant = 0, cut = 0, poles = true, flower = true}) => (
  <g>
    <path d={BANK} fill="url(#gBank)" />
    <path d={`M${BX + 4} ${GY - 44}C${BX + 22} ${GY - 134} ${BX + 90} ${GY - 172} ${BX + 210} ${GY - 196}C${BX + 380} ${GY - 226} ${BX + 520} ${GY - 236} ${BX + 760} ${GY - 262}`} stroke="#d5e67f" strokeWidth={9} fill="none" strokeLinecap="round" />
    {[[60, -152], [150, -184], [262, -204], [360, -220], [470, -230], [560, -238], [40, 10], [320, 40], [500, 30]].map(([x, y], i) => (
      <Tuft key={i} t={t} x={BX + x} y={GY + y + 6} s={0.7 + rnd(i) * 0.4} />
    ))}
    {flower && <Flower t={t} x={BX + 112} y={GY - 168} s={0.8} />}
    {cut > 0 && (
      <g opacity={cut}>
        <path d={`M${BX + 26} ${GY + 8}C${BX + 24} ${GY - 60} ${BX + 50} ${GY - 118} ${BX + 130} ${GY - 138}C${BX + 280} ${GY - 170} ${BX + 400} ${GY - 176} ${BX + 560} ${GY - 190}V${GY + 52}H${BX + 60}Q${BX + 28} ${GY + 50} ${BX + 26} ${GY + 8}Z`} fill="url(#gSoil)" stroke="#8a5530" strokeWidth={5} />
        {[...Array(12)].map((_, i) => (
          <ellipse key={i} cx={BX + 70 + rnd(i * 3) * 460} cy={GY - 110 + rnd(i * 5) * 40 + (i % 2) * 118} rx={6 + rnd(i) * 9} ry={5 + rnd(i) * 5} fill={i % 3 ? '#b87f58' : '#f3cda6'} />
        ))}
        {poles && <Poles t={t} x={BX + 2.87 * U} y={GY - 20} u={U} shine={0.8} />}
      </g>
    )}
    {dug > 0 && (
      <g>
        <path d={`M${BX - 8} ${GY + 4}V${GY - 26}Q${BX - 4} ${GY - 62} ${BX + 34} ${GY - 62}H${BX + (cut > 0.1 ? Math.max(34, dug * U - 24) : 34)}q34 0 34 34q0 32 -34 32Z`} fill="#7d4a2c" stroke="#5e341c" strokeWidth={4} />
        {cut > 0.1 && giant > 0 && (
          <g>
            <clipPath id="inhill">
              <rect x={BX} y={GY - 80} width={600} height={120} />
            </clipPath>
            <g clipPath="url(#inhill)">
              <Stick t={t} x={BX - (8 - giant) * U} y={GY - GW / 2} n={8} u={U} ang={0} kind="giant" feel={null} />
            </g>
          </g>
        )}
      </g>
    )}
  </g>
);

/* ------------------------------------------------ the meadow, always the same one ------------------------------------------------ */
const Fly: React.FC<{t: number; i: number; c: string}> = ({t, i, c}) => {
  const x = 300 + rnd(i * 3) * 1200 + sn(t, 7 + i, rnd(i)) * 160,
    y = 640 + rnd(i * 5) * 200 + sn(t, 3.1 + i * 0.4, 0.3) * 50,
    f = Math.abs(Math.sin(t * 13 + i));
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 2, i) * 18})`} stroke={INK} strokeWidth={1.5}>
      <ellipse cx={-7 * f - 2} rx={9 * f + 1} ry={11} fill={c} />
      <ellipse cx={7 * f + 2} rx={9 * f + 1} ry={11} fill={c} />
      <rect x={-1.6} y={-8} width={3.2} height={17} rx={1.6} fill={INK} />
    </g>
  );
};
export const Meadow: React.FC<{t: number; v: View; blur?: boolean; children?: any; over?: any; bank?: any; id?: string}> = ({t, v, blur, children, bank}) => (
  <g>
    <Place id={blur ? 'meadow_blur' : 'meadow'} v={v} d={1}>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${((i * 900 + t * 9 + 200) % 2400) - 200} ${150 + i * 110}) scale(${1 - i * 0.3})`} fill="#fff" opacity=".8">
          <ellipse rx={150} ry={26} />
          <ellipse cx={-46} cy={-24} rx={62} ry={34} />
          <ellipse cx={36} cy={-34} rx={76} ry={44} />
        </g>
      ))}
      {!blur && [0, 1, 2].map((i) => <Fly key={i} t={t} i={i} c={['#ffd23a', '#ffffff', '#ff8fb4'][i]} />)}
      {children}
      {bank}
    </Place>
    <Motes t={t} n={18} c="#fffbe0" o={0.55} r={3.4} />
  </g>
);
/** big soft leaves in front, for depth */
export const Leaves: React.FC<{t: number; v: View; side?: 'l' | 'r' | 'both'}> = ({t, v, side = 'both'}) => (
  <Layer v={v} d={1.5}>
    {(side === 'r' ? [1] : side === 'l' ? [-1] : [-1, 1]).map((d) => (
      <g key={d} transform={`translate(${960 + d * 1010} 1130) scale(${d} 1) rotate(${sn(t, 4.4, d) * 2})`} opacity=".92">
        <path d="M60 20C-60 -80 -180 -120 -300 -90C-190 -40 -100 20 0 60Z" fill="#6f9f3b" />
        <path d="M60 20C0 -130 -90 -230 -190 -270C-140 -150 -70 -40 20 50Z" fill="#8cba48" />
      </g>
    ))}
  </Layer>
);

/* ------------------------------------------------ measuring things ------------------------------------------------ */
/** a bar n dogs long, cut into dogs. Compare bars only from the same left edge and with the same u */
export const Bar: React.FC<{x: number; y: number; n: number; u: number; c: string; h?: number; p?: number; num?: string; o?: number; ticks?: boolean}> = ({x, y, n, u, c, h = 58, p = 1, num, o = 1, ticks = true}) => {
  const w = n * u * cl(p);
  if (w < 2 || o <= 0) return null;
  return (
    <g opacity={o}>
      <rect x={x - 5} y={y - h / 2 - 5} width={w + 10} height={h + 10} rx={12} fill="#fff" />
      <rect x={x} y={y - h / 2} width={w} height={h} rx={8} fill={c} />
      <rect x={x + 4} y={y - h / 2 + 5} width={Math.max(0, w - 8)} height={h * 0.2} rx={5} fill="#fff" opacity=".28" />
      {ticks && [...Array(Math.max(0, Math.ceil(w / u) - 1))].map((_, i) => (
        <rect key={i} x={x + (i + 1) * u - 1.5} y={y - h / 2} width={3} height={h} fill="#fff" opacity=".75" />
      ))}
      {num && p > 0.6 && <Big x={x + w / 2} y={y} s={h * 0.92} c={c}>{num}</Big>}
    </g>
  );
};
/** a number or a short word in strong colour with a white edge */
export const Big: React.FC<{x: number; y: number; s: number; c: string; children: string; o?: number; edge?: string}> = ({x, y, s, c, children, o = 1, edge = '#fff'}) => (
  <text x={x} y={y + s * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={edge} strokeWidth={s * 0.22} strokeLinejoin="round" paintOrder="stroke" opacity={o}>
    {children}
  </text>
);
/** a bracket over a length, with what it measures */
export const Span: React.FC<{x0: number; x1: number; y: number; c: string; p: number; label: string; s?: number; below?: boolean}> = ({x0, x1, y, c, p, label, s = 46, below}) => {
  if (p <= 0) return null;
  const m = (x0 + x1) / 2,
    w = ((x1 - x0) / 2) * cl(p),
    d = below ? 1 : -1;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      {[
        ['#fff', 15],
        [c, 7],
      ].map(([q, k]) => (
        <path key={q} d={`M${m - w} ${y}v${d * 20}H${m + w}v${-d * 20}`} stroke={q as string} strokeWidth={k as number} />
      ))}
      <g transform={`translate(${m} ${y + d * (32 + s * 0.6)}) scale(${cl(p, 0, 1.2)})`}>
        <Big x={0} y={0} s={s} c={c}>
          {label}
        </Big>
      </g>
    </g>
  );
};
/** the outline of a dog who is not there */
export const NoDog: React.FC<{x: number; y: number; u: number; o?: number}> = ({x, y, u, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${u / 1000})`} opacity={o}>
    <path d="M8 -20C90 -60 160 -100 210 -110C230 -200 330 -206 430 -200C560 -196 650 -206 730 -212C780 -230 850 -220 880 -160C920 -120 992 -110 990 -70C980 -20 930 -10 880 -8H130C80 -10 40 -16 8 -20Z" fill="#fff" fillOpacity=".55" stroke={INK} strokeWidth={15} strokeDasharray="44 30" strokeLinejoin="round" />
    <path d="M770 -176C724 -150 716 -60 742 -18C766 6 806 -12 806 -66C808 -120 796 -160 770 -176Z" fill="#fff" fillOpacity=".6" stroke={INK} strokeWidth={14} strokeDasharray="34 24" />
    <circle cx={856} cy={-128} r={16} fill={INK} />
    <circle cx={972} cy={-92} r={20} fill={INK} />
  </g>
);
export const Biscuit: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 50})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    {/* a bone */}
    <path d="M-28 -13C-34 -34 -62 -26 -52 -4C-66 14 -40 34 -28 13H28C40 34 66 14 52 -4C62 -26 34 -34 28 -13Z" fill="url(#gBiscuit)" />
    {[-18, 0, 18].map((q) => (
      <circle key={q} cx={q} cy={q ? 2 : -3} r={2.6} fill="#a8641f" stroke="none" />
    ))}
  </g>
);
/** earth thrown up behind a digging dog */
export const Dirt: React.FC<{t: number; x: number; y: number; n?: number; v?: number; dir?: number; s?: number; up?: number}> = ({t, x, y, n = 26, v = 520, dir = -1, s = 1, up = 1}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const life = 0.75 + rnd(i * 3) * 0.4,
        q = (t / life + rnd(i * 7)) % 1,
        k = Math.floor(t / life + rnd(i * 7)),
        an = (0.35 + rnd(i * 5 + k) * 0.85) * up,
        d = q * life,
        px = x + dir * Math.cos(an) * v * (0.5 + rnd(i + k) * 0.7) * d,
        py = y - Math.sin(an) * v * (0.7 + rnd(i * 2 + k) * 0.6) * d + 620 * s * d * d,
        r = (5 + rnd(i * 9) * 12) * s;
      return <path key={i} transform={`translate(${px} ${py}) rotate(${q * 400 + i * 40}) scale(${r})`} d={i % 3 ? "M-1 -.2Q-.8 -.9 -.1 -.8Q.7 -.9 .9 -.1Q1 .6 .3 .7Q-.6 .9 -1 -.2Z" : "M-1.2 0Q-.5 -.7 .2 -.4Q1 -.6 1.1 .1Q.4 .7 -.2 .4Q-.9 .6 -1.2 0Z"} fill={['#8a5530', '#a86f45', '#6f4224', '#6f9f3b'][i % 4]} opacity={cl((1 - q) * 4)} />;
    })}
  </g>
);
export const Clock: React.FC<{x: number; y: number; r: number; min: number; p?: number}> = ({x, y, r, min, p = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${(p * r) / 100})`} stroke={INK} strokeWidth={6}>
      <circle cx={-62} cy={-84} r={26} fill={RASP} />
      <circle cx={62} cy={-84} r={26} fill={RASP} />
      <circle r={100} fill="#fff" />
      <circle r={86} fill="#fff8ea" stroke="none" />
      {/* the last hour before the rain */}
      <path d={`M0 0L${Math.sin(((min % 60) / 60) * 2 * Math.PI) * 78} ${-Math.cos(((min % 60) / 60) * 2 * Math.PI) * 78}A78 78 0 ${60 - min > 30 ? 1 : 0} 1 -0.01 -78Z`} fill="#9cc6ff" stroke="none" opacity={min >= 60 ? 0 : 0.9} />
      {min <= 0 && <circle r={78} fill="#9cc6ff" stroke="none" opacity=".9" />}
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-3} y={-88} width={6} height={i % 3 ? 9 : 17} rx={3} fill={INK} stroke="none" transform={`rotate(${i * 30})`} />
      ))}
      <rect x={-5} y={-50} width={10} height={56} rx={5} fill={INK} stroke="none" transform={`rotate(${120 + min * 0.5})`} />
      <rect x={-4} y={-74} width={8} height={80} rx={4} fill={RASP} stroke="none" transform={`rotate(${min * 6})`} />
      <circle r={8} fill={INK} stroke="none" />
    </g>
  );
/** the picnic hamper that Veer leans on to push the giant: its right side is at x */
export const Hamper: React.FC<{x: number; y: number; u: number}> = ({x, y, u}) => (
  <g transform={`translate(${x} ${y}) scale(${u})`} stroke={INK} strokeWidth={0.024} strokeLinejoin="round">
    <ellipse cx={-0.5} cy={0} rx={0.62} ry={0.07} fill="#2c4a2a" opacity=".28" stroke="none" />
    <rect x={-1} y={-2.12} width={1} height={2.12} rx={0.1} fill="url(#gWicker)" />
    {[...Array(9)].map((_, r) => [...Array(5)].map((_, c) => <path key={r + '_' + c} d={`M${-0.93 + c * 0.18 + (r % 2) * 0.06} ${-1.95 + r * 0.22}q.07 -.07 .13 0`} stroke="#8a5722" strokeWidth={0.026} fill="none" strokeLinecap="round" />))}
    {[-1.62, -0.62].map((q) => (
      <g key={q}>
        <rect x={-1.02} y={q} width={1.04} height={0.13} rx={0.03} fill={RASP} />
        <rect x={-0.58} y={q - 0.03} width={0.16} height={0.19} rx={0.04} fill="#ffd23a" />
      </g>
    ))}
  </g>
);
export {Glow, Spark, Txt, eio};
