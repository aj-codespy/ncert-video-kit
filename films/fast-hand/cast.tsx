// "Who Moved Your Hand?" The cast, props and sets. Arjun and the places are painted; everyone else is drawn here so they can act.
import React from 'react';
import {Glow, Place, Pic, Spark, back, blink, cl, eio, eo, fontFamily, kf, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';
import {Eye} from '@kit';

export const INK = '#2a1433'; // the outline on everything drawn here
export const BLUE = '#2f8cff',
  CORAL = '#ff7a5c',
  BUTTER = '#ffd75e',
  MINT = '#5fe0b4',
  PINK = '#ff9cc0';

/* ---------- Arjun: eight painted poses, faces drawn ---------- */
const boy = {skin: '#c98a5c', brow: '#1d1a22', lips: '#7a3328', size: 1};
const PEOPLE = {
  reach: {face: [574, 228, 30], ...boy},
  jerk: {face: [444, 268, 31], ...boy, tilt: -4},
  shake: {face: [440, 222, 32], ...boy},
  puzzled: {face: [372, 234, 31], ...boy, tilt: 3},
  cool: {face: [288, 228, 30], ...boy},
  walk: {face: [332, 210, 30], ...boy},
  tongs: {face: [222, 228, 30], ...boy},
  bat: {face: [272, 226, 30], ...boy},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'puzzled');
/** points of each picture, in its own pixels: where hands are */
export const HAND: Record<string, P> = {
  reach: [880, 440], // fingertips of the reaching hand
  reachBand: [752, 476],
  jerk: [712, 92],
  jerkBand: [708, 182],
  shake: [118, 196],
  puzzled: [96, 478],
  cool: [500, 630],
  walk: [652, 352], // the flat palm: the plate stands here
  tongs: [418, 584], // the closed fist: the tongs start here
  bat: [92, 610], // both fists
  shakeKnee: [190, 640],
  puzzledKnee: [440, 960],
};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/** shared gradients: put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="pBrain" cx=".38" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffe0ea" />
      <stop offset=".45" stopColor="#ff9fc0" />
      <stop offset="1" stopColor="#e2588e" />
    </radialGradient>
    <radialGradient id="pBean" cx=".36" cy=".28" r=".85">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#f6efe2" />
      <stop offset="1" stopColor="#cdbfa8" />
    </radialGradient>
    <linearGradient id="pMint" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#a6f5da" />
      <stop offset="1" stopColor="#2fb88c" />
    </linearGradient>
    <linearGradient id="pLilac" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d9c8ff" />
      <stop offset="1" stopColor="#8a6be0" />
    </linearGradient>
    <radialGradient id="pSpark" cx=".38" cy=".32" r=".75">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".35" stopColor="#bfe8ff" />
      <stop offset=".75" stopColor="#3d9bff" />
      <stop offset="1" stopColor="#1f5fe0" />
    </radialGradient>
    <linearGradient id="pIron" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5a5560" />
      <stop offset=".5" stopColor="#2e2a33" />
      <stop offset="1" stopColor="#17141c" />
    </linearGradient>
    <linearGradient id="pSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#c3d0d8" />
      <stop offset="1" stopColor="#7d909c" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e9b27a" />
      <stop offset="1" stopColor="#a8683a" />
    </linearGradient>
    <radialGradient id="pRoti" cx=".4" cy=".35" r=".75">
      <stop offset="0" stopColor="#ffe7a6" />
      <stop offset=".6" stopColor="#f2bd5c" />
      <stop offset="1" stopColor="#c9822e" />
    </radialGradient>
    <linearGradient id="pPaper" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#efe8da" />
    </linearGradient>
    <radialGradient id="pMuscle" cx=".4" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffb3a6" />
      <stop offset=".55" stopColor="#f2705f" />
      <stop offset="1" stopColor="#b8403d" />
    </radialGradient>
    <radialGradient id="pBall" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ff9a8a" />
      <stop offset=".5" stopColor="#d8262e" />
      <stop offset="1" stopColor="#7d0f1c" />
    </radialGradient>
    <radialGradient id="pVesicle" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
      <stop offset=".6" stopColor="#ffd2ef" stopOpacity=".75" />
      <stop offset="1" stopColor="#d77bc4" stopOpacity=".85" />
    </radialGradient>
    <radialGradient id="pHot" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor="#ffe08a" stopOpacity=".95" />
      <stop offset=".5" stopColor="#ff7a3a" stopOpacity=".55" />
      <stop offset="1" stopColor="#ff4a2a" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="pGlass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".7" />
      <stop offset="1" stopColor="#bfe6ff" stopOpacity=".35" />
    </linearGradient>
  </defs>
);

/** a soft shadow on the ground */
export const Shadow: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.22}) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.16} fill="#5a3a7a" opacity={o} />
);

/* ---------- THE BRAIN: plump, pink, vain, reading glasses ---------- */
const BRAIN_PATH = (() => {
  const pts: string[] = [];
  const N = 72;
  for (let i = 0; i <= N; i++) {
    const g = (i / N) * Math.PI * 2;
    const r = 1 + 0.055 * Math.sin(g * 11) + 0.03 * Math.sin(g * 5 + 1);
    const x = Math.cos(g) * 140 * r,
      y = Math.sin(g) * 112 * r * (Math.sin(g) > 0 ? 0.92 : 1);
    pts.push(`${x.toFixed(1)},${(y - 190).toFixed(1)}`);
  }
  return 'M' + pts.join('L') + 'Z';
})();
const FOLDS = [
  'M0 -300Q-12 -270 4 -240Q-8 -215 2 -196',
  'M-118 -232Q-90 -250 -64 -232Q-40 -262 -18 -250',
  'M-128 -180Q-100 -196 -86 -176Q-66 -200 -46 -186',
  'M22 -258Q46 -276 70 -256Q96 -270 112 -246',
  'M44 -214Q70 -230 92 -210Q112 -222 128 -200',
  'M-98 -276Q-70 -292 -44 -278',
  'M58 -292Q80 -300 96 -286',
];
export type BrainMood = 'calm' | 'sleep' | 'read' | 'ouch' | 'proud' | 'sweat' | 'think' | 'shock' | 'happy';
export const brainHand = (x: number, y: number, s: number, side: -1 | 1, ang: number, lean = 0): P => {
  const sx = side * 118,
    sy = -150,
    g = ((ang + lean) * Math.PI) / 180,
    L = 92;
  const hx = sx + side * Math.cos(g) * L,
    hy = sy + Math.sin(g) * L;
  return [x + hx * s, y + hy * s];
};
/** x, y = between the feet; s = scale (1 is about 330 px tall); la/ra = arm angles in degrees (0 = straight out, 90 = down, -70 = up) */
export const Brain: React.FC<{
  t: number;
  x: number;
  y: number;
  s?: number;
  mood?: BrainMood;
  la?: number;
  ra?: number;
  lx?: number;
  ly?: number;
  a?: number;
  legs?: boolean;
  glasses?: number;
  holdR?: any;
  holdL?: any;
  flip?: boolean;
  squash?: number;
}> = ({t, x, y, s = 1, mood = 'calm', la = 70, ra = 70, lx = 0, ly = 0, a = 0, legs = true, glasses = 1, holdR, holdL, flip, squash = 0}) => {
  const breathe = sn(t, mood === 'sleep' ? 3.2 : 2.6) * (mood === 'sleep' ? 0.03 : 0.012);
  const sh = mood === 'shock' || mood === 'ouch';
  const shut = mood === 'sleep' ? 1 : mood === 'ouch' ? 1 : mood === 'happy' ? 1 : blink(t, 2.2);
  const arm = (side: -1 | 1, ang: number, hold: any) => {
    const [hx, hy] = brainHand(0, 0, 1, side, ang);
    const sx = side * 118,
      sy = -150,
      mx = (sx + hx) / 2 + side * 6,
      my = (sy + hy) / 2 + 10;
    return (
      <g>
        <path d={`M${sx} ${sy}Q${mx} ${my} ${hx} ${hy}`} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
        <path d={`M${sx} ${sy}Q${mx} ${my} ${hx} ${hy}`} stroke="#ff9fc0" strokeWidth={20} fill="none" strokeLinecap="round" />
        <circle cx={hx} cy={hy} r={20} fill="#fff" stroke={INK} strokeWidth={5} />
        <path d={`M${hx - 10} ${hy - 4}q10 -8 20 0`} stroke="#d9cfe0" strokeWidth={4} fill="none" />
        {hold && <g transform={`translate(${hx} ${hy})`}>{hold}</g>}
      </g>
    );
  };
  const mouthY = -132;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -s : s) * (1 + squash * 0.12)} ${s * (1 + breathe - squash * 0.12)})`} strokeLinejoin="round" strokeLinecap="round">
      {legs && (
        <g>
          {[-1, 1].map((d) => (
            <g key={d}>
              <path d={`M${d * 42} -80L${d * 46} -14`} stroke={INK} strokeWidth={26} />
              <path d={`M${d * 42} -80L${d * 46} -14`} stroke="#2b3a6b" strokeWidth={17} />
              <ellipse cx={d * 54} cy={-8} rx={30} ry={14} fill="#1c1830" stroke={INK} strokeWidth={4} />
              <ellipse cx={d * 46} cy={-14} rx={10} ry={4} fill="#fff" opacity={0.5} />
            </g>
          ))}
        </g>
      )}
      {arm(-1, la, holdL)}
      <path d={BRAIN_PATH} fill="url(#pBrain)" stroke={INK} strokeWidth={6} />
      <g fill="none" stroke="#c4467a" strokeWidth={5} opacity={0.75}>
        {FOLDS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <path d="M-70 -270Q-40 -296 -6 -292" stroke="#fff" strokeWidth={9} fill="none" opacity={0.55} />
      {/* collar and bow tie: a vain boss */}
      <path d="M-34 -84L0 -70L34 -84L28 -66L0 -58L-28 -66Z" fill="#fff" stroke={INK} strokeWidth={4} />
      <path d="M0 -70L-30 -86L-30 -54ZM0 -70L30 -86L30 -54Z" fill={BLUE} stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-70} r={8} fill="#1f5fe0" stroke={INK} strokeWidth={3} />
      {/* face */}
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 66} cy={-142} rx={18} ry={11} fill="#ff5a7a" opacity={mood === 'sweat' || mood === 'proud' ? 0.6 : 0.35} />
      ))}
      {[-1, 1].map((d) => (
        <Eye
          key={d}
          x={d * 36}
          y={-176}
          r={sh ? 22 : 19}
          ry={sh ? 26 : 22}
          lx={lx}
          ly={mood === 'read' ? 0.8 : ly}
          lid={mood === 'proud' ? 0.45 : mood === 'think' ? 0.3 : 0}
          p={sh ? 0.36 : 0.55}
          skin="#ffb8cf"
          closed={shut}
          happy={mood === 'happy'}
          brow={[mood === 'shock' ? 0.8 : 0.5, mood === 'sweat' ? d * 16 : mood === 'proud' ? d * -8 : mood === 'think' ? (d > 0 ? -14 : 8) : d * 4, 0]}
          bc="#8a2456"
          line={INK}
        />
      ))}
      {glasses > 0 && (
        <g opacity={glasses} transform={`translate(0 ${mood === 'proud' ? -2 : 0})`}>
          {[-1, 1].map((d) => (
            <circle key={d} cx={d * 36} cy={-174} r={30} fill="#dff3ff" fillOpacity={0.22} stroke="#24305e" strokeWidth={6} />
          ))}
          <path d="M-8 -178Q0 -186 8 -178" stroke="#24305e" strokeWidth={6} fill="none" />
          <path d="M-66 -178L-110 -190M66 -178L110 -190" stroke="#24305e" strokeWidth={5} />
          <path d="M-52 -190l12 -8M20 -190l12 -8" stroke="#fff" strokeWidth={5} opacity={0.8} />
        </g>
      )}
      {mood === 'sleep' ? (
        <ellipse cx={0} cy={mouthY + 2} rx={10} ry={6 + 3 * Math.abs(sn(t, 3.2))} fill="#6b1a3a" />
      ) : sh ? (
        <ellipse cx={0} cy={mouthY + 4} rx={16} ry={20 + 2 * sn(t, 0.3)} fill="#6b1a3a" stroke={INK} strokeWidth={4} />
      ) : mood === 'proud' || mood === 'happy' ? (
        <path d={`M-30 ${mouthY - 6}Q0 ${mouthY + 26} 30 ${mouthY - 6}Q0 ${mouthY + 6} -30 ${mouthY - 6}Z`} fill="#6b1a3a" stroke={INK} strokeWidth={4} />
      ) : mood === 'sweat' ? (
        <path d={`M-24 ${mouthY}q8 -8 16 0t16 0t16 0`} stroke={INK} strokeWidth={5} fill="none" />
      ) : mood === 'think' ? (
        <path d={`M-14 ${mouthY}Q4 ${mouthY - 6} 20 ${mouthY + 2}`} stroke={INK} strokeWidth={6} fill="none" />
      ) : (
        <path d={`M-20 ${mouthY - 4}Q0 ${mouthY + 10} 20 ${mouthY - 4}`} stroke={INK} strokeWidth={6} fill="none" />
      )}
      {mood === 'sweat' &&
        [0, 1].map((i) => {
          const p = (t * 0.9 + i * 0.5) % 1;
          return <path key={i} d="M0-14C6-4 9 2 9 6A9 9 0 0 1-9 6C-9 2-6-4 0-14Z" fill="#bfe6ff" stroke="#3a7bd5" strokeWidth={3} transform={`translate(${i ? 120 : -116} ${-236 + p * 60}) scale(${1.4 * Math.min(1, p * 4)})`} opacity={p > 0.8 ? (1 - p) * 5 : 1} />;
        })}
      {arm(1, ra, holdR)}
    </g>
  );
};

/* ---------- small round characters: the Guard, the Medulla, the Cerebellum ---------- */
export type BeanMood = 'alert' | 'calm' | 'proud' | 'wink' | 'shock' | 'happy' | 'sleep';
export const beanHand = (x: number, y: number, s: number, side: -1 | 1, ang: number): P => {
  const g = (ang * Math.PI) / 180;
  return [x + (side * 62 + side * Math.cos(g) * 64) * s, y + (-104 + Math.sin(g) * 64) * s];
};
export const Bean: React.FC<{
  t: number;
  x: number;
  y: number;
  s?: number;
  kind?: 'guard' | 'medulla' | 'cerebellum';
  mood?: BeanMood;
  la?: number;
  ra?: number;
  lx?: number;
  ly?: number;
  a?: number;
  holdR?: any;
  holdL?: any;
  hop?: number;
  watch?: boolean;
}> = ({t, x, y, s = 1, kind = 'guard', mood = 'alert', la = 75, ra = 75, lx = 0.3, ly = 0, a = 0, holdR, holdL, hop = 0, watch = true}) => {
  const body = kind === 'guard' ? 'url(#pBean)' : kind === 'medulla' ? 'url(#pLilac)' : 'url(#pBrain)';
  const shirt = kind === 'guard' ? 'url(#pMint)' : kind === 'medulla' ? '#ffe27a' : '#ffffff';
  const sh = mood === 'shock';
  const arm = (side: -1 | 1, ang: number, hold: any) => {
    const [hx, hy] = beanHand(0, 0, 1, side, ang);
    return (
      <g>
        <path d={`M${side * 62} -104L${hx} ${hy}`} stroke={INK} strokeWidth={24} strokeLinecap="round" />
        <path d={`M${side * 62} -104L${hx} ${hy}`} stroke={kind === 'guard' ? '#4fcf9f' : kind === 'medulla' ? '#ffd24a' : '#ffffff'} strokeWidth={15} strokeLinecap="round" />
        <circle cx={hx} cy={hy} r={15} fill={kind === 'guard' ? '#f6efe2' : kind === 'medulla' ? '#c9b4ff' : '#ff9fc0'} stroke={INK} strokeWidth={4.5} />
        {hold && <g transform={`translate(${hx} ${hy})`}>{hold}</g>}
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y - hop}) rotate(${a}) scale(${s} ${s * (1 + sn(t, 2.2, x * 0.001) * 0.015)})`} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 24} -40L${d * 26} -10`} stroke={INK} strokeWidth={20} />
          <path d={`M${d * 24} -40L${d * 26} -10`} stroke="#2b3a6b" strokeWidth={12} />
          <ellipse cx={d * 32} cy={-6} rx={22} ry={10} fill="#1c1830" stroke={INK} strokeWidth={3.5} />
        </g>
      ))}
      {arm(-1, la, holdL)}
      {kind === 'cerebellum' ? (
        <g>
          <ellipse cx={0} cy={-112} rx={78} ry={82} fill={body} stroke={INK} strokeWidth={5} />
          {[-46, -26, -6, 14, 34].map((yy, i) => (
            <path key={i} d={`M${-66 + Math.abs(yy + 6) * 0.4} ${-112 + yy + 30}Q0 ${-112 + yy + 18} ${66 - Math.abs(yy + 6) * 0.4} ${-112 + yy + 30}`} stroke="#c4467a" strokeWidth={4.5} fill="none" opacity={0.7} />
          ))}
        </g>
      ) : (
        <path d="M-66 -60Q-74 -186 0 -190Q74 -186 66 -60Q60 -30 0 -30Q-60 -30 -66 -60Z" fill={body} stroke={INK} strokeWidth={5} />
      )}
      {kind !== 'cerebellum' && <path d="M-64 -84Q0 -60 64 -84L62 -56Q56 -32 0 -32Q-56 -32 -62 -56Z" fill={shirt} stroke={INK} strokeWidth={4.5} />}
      {kind === 'guard' && <path d="M-10 -70L4 -70L-4 -54L8 -54L-8 -34L-2 -50L-12 -50Z" fill={BUTTER} stroke={INK} strokeWidth={2.5} />}
      <path d="M-40 -168Q-20 -182 6 -180" stroke="#fff" strokeWidth={8} fill="none" opacity={0.6} />
      {[-1, 1].map((d) => (
        <Eye
          key={d}
          x={d * 26}
          y={-128}
          r={sh ? 19 : 16}
          ry={sh ? 23 : 19}
          lx={lx}
          ly={ly}
          lid={mood === 'alert' ? 0.3 : mood === 'proud' ? 0.4 : 0}
          la={mood === 'alert' ? d * -10 : 0}
          p={sh ? 0.36 : 0.56}
          skin={kind === 'guard' ? '#efe6d4' : kind === 'medulla' ? '#bba4f2' : '#ffb0c8'}
          closed={mood === 'sleep' || mood === 'happy' ? 1 : mood === 'wink' && d > 0 ? 1 : blink(t, x * 0.01)}
          happy={mood === 'happy' || mood === 'wink'}
          brow={[0.55, mood === 'alert' ? d * -16 : mood === 'shock' ? 0 : d * 6, 0]}
          bc="#3a2a4a"
          line={INK}
        />
      ))}
      {sh ? (
        <ellipse cx={0} cy={-94} rx={9} ry={12} fill="#4a1a2a" />
      ) : mood === 'happy' || mood === 'proud' || mood === 'wink' ? (
        <path d="M-16 -98Q0 -82 16 -98" stroke={INK} strokeWidth={5} fill="none" />
      ) : (
        <path d="M-12 -94L12 -95" stroke={INK} strokeWidth={5} />
      )}
      {kind === 'guard' && (
        <g transform="translate(0 -172)">
          <path d="M-62 4Q-60 -54 0 -56Q60 -54 62 4Z" fill="url(#pMint)" stroke={INK} strokeWidth={5} />
          <path d="M-10 2Q40 -6 92 14Q60 26 -6 18Z" fill="#2fb88c" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={-26} r={13} fill={BUTTER} stroke={INK} strokeWidth={3.5} />
          <path d="M-36 -40Q-20 -50 0 -50" stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} />
        </g>
      )}
      {kind === 'medulla' && (
        <g>
          <path d="M-60 -136Q-62 -206 0 -208Q62 -206 60 -136" stroke="#3a3f6b" strokeWidth={10} fill="none" />
          {[-1, 1].map((d) => (
            <rect key={d} x={d * 60 - 14} y={-152} width={28} height={40} rx={12} fill={CORAL} stroke={INK} strokeWidth={4} />
          ))}
          <path d="M-62 -120Q-60 -86 -26 -88" stroke="#3a3f6b" strokeWidth={5} fill="none" />
          <circle cx={-24} cy={-88} r={6} fill="#3a3f6b" />
        </g>
      )}
      {kind === 'guard' && watch && (
        <g>
          <path d="M-30 -84L0 -52L30 -84" stroke="#e0562f" strokeWidth={4} fill="none" />
          <Stopwatch t={t} x={0} y={-48} r={17} p={(t * 0.5) % 1} />
        </g>
      )}
      {arm(1, ra, holdR)}
    </g>
  );
};

/* ---------- the electric signal: a blue spark that runs ---------- */
export const Zing: React.FC<{t: number; x: number; y: number; r?: number; run?: number; dir?: number; mood?: 'go' | 'shock' | 'happy' | 'push'; lean?: number; o?: number; trail?: number}> = ({
  t,
  x,
  y,
  r = 60,
  run = 1,
  dir = 1,
  mood = 'go',
  lean = 0,
  o = 1,
  trail = 0,
}) => {
  if (o <= 0) return null;
  const ph = t * 9 * run,
    bob = Math.abs(Math.sin(ph)) * r * 0.12 * run;
  const leg = (k: number) => {
    const g = Math.sin(ph + k * Math.PI) * 0.9 * run;
    const hx = Math.sin(g) * r * 0.55,
      hy = Math.cos(g) * r * 0.55;
    return `M${k ? 10 : -10} ${r * 0.7}l${hx} ${hy}`;
  };
  return (
    <g opacity={o} transform={`translate(${x} ${y - bob}) scale(${dir} 1) rotate(${lean})`}>
      {trail > 0 &&
        [1, 2, 3, 4].map((i) => <circle key={i} cx={-i * r * 0.55} cy={i * 2} r={r * (0.9 - i * 0.17)} fill="#7cc4ff" opacity={0.28 * trail * (1 - i * 0.2)} />)}
      <Glow x={0} y={0} r={r * 2.6} c="#7cc4ff" o={0.8} />
      <g stroke={INK} strokeLinecap="round" strokeWidth={r * 0.13}>
        <path d={leg(0)} fill="none" />
        <path d={leg(1)} fill="none" />
      </g>
      <g stroke="#2f8cff" strokeLinecap="round" strokeWidth={r * 0.07}>
        <path d={leg(0)} fill="none" />
        <path d={leg(1)} fill="none" />
      </g>
      {/* a crown of little lightning flames */}
      {[...Array(7)].map((_, i) => {
        const g = -Math.PI / 2 + (i - 3) * 0.42,
          L = r * (0.45 + 0.25 * Math.abs(Math.sin(t * 13 + i * 2.1)));
        const bx = Math.cos(g) * r * 0.85,
          by = Math.sin(g) * r * 0.85;
        return (
          <path
            key={i}
            d={`M${bx - r * 0.1} ${by}L${bx + Math.cos(g) * L * 0.5 + r * 0.08} ${by + Math.sin(g) * L * 0.5}L${bx + Math.cos(g) * L * 0.45 - r * 0.05} ${by + Math.sin(g) * L * 0.45}L${bx + Math.cos(g) * L} ${by + Math.sin(g) * L}L${bx + r * 0.1} ${by}Z`}
            fill="#bfe8ff"
            stroke="#1f5fe0"
            strokeWidth={r * 0.04}
            strokeLinejoin="round"
          />
        );
      })}
      <circle r={r} fill="url(#pSpark)" stroke="#173a9a" strokeWidth={r * 0.07} />
      <ellipse cx={-r * 0.35} cy={-r * 0.42} rx={r * 0.22} ry={r * 0.13} fill="#fff" opacity={0.85} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.42})`} />
      {/* arms pumping */}
      {[0, 1].map((k) => {
        const g = Math.sin(ph + k * Math.PI) * 0.8 * run + (mood === 'shock' ? -1.6 : 0);
        return <path key={k} d={`M${k ? r * 0.85 : -r * 0.85} ${r * 0.1}l${Math.sin(g) * r * 0.5 * (k ? 1 : -1)} ${Math.cos(g) * r * 0.45}`} stroke="#173a9a" strokeWidth={r * 0.11} strokeLinecap="round" />;
      })}
      {[-1, 1].map((d) => (
        <Eye key={d} x={r * 0.2 + d * r * 0.3} y={-r * 0.08} r={r * (mood === 'shock' ? 0.22 : 0.18)} ry={r * (mood === 'shock' ? 0.27 : 0.22)} lx={0.7} p={mood === 'shock' ? 0.35 : 0.55} skin="#9fd6ff" closed={mood === 'happy' ? 1 : blink(t, x * 0.003)} happy={mood === 'happy'} brow={[0.5, mood === 'go' || mood === 'push' ? d * 14 : 0, 0]} bc="#173a9a" line="#173a9a" />
      ))}
      {mood === 'shock' ? (
        <ellipse cx={r * 0.22} cy={r * 0.42} rx={r * 0.12} ry={r * 0.16} fill="#173a9a" />
      ) : (
        <path d={`M${r * 0.02} ${r * 0.38}Q${r * 0.22} ${r * (mood === 'happy' ? 0.62 : 0.5)} ${r * 0.44} ${r * 0.36}`} stroke="#173a9a" strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
/** a jagged little bolt between two points */
export const Bolt: React.FC<{t: number; a: P; b: P; w?: number; seed?: number; o?: number; c?: string}> = ({t, a, b, w = 6, seed = 0, o = 1, c = '#bfe8ff'}) => {
  const n = 7,
    k = Math.floor(t * 20);
  const pts = [...Array(n + 1)].map((_, i) => {
    const q = i / n,
      j = i === 0 || i === n ? 0 : (rnd(i * 7 + k * 3 + seed) - 0.5) * 34;
    const nx = -(b[1] - a[1]),
      ny = b[0] - a[0],
      L = Math.hypot(nx, ny) || 1;
    return `${mix(a[0], b[0], q) + (nx / L) * j},${mix(a[1], b[1], q) + (ny / L) * j}`;
  });
  return (
    <g opacity={o} fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={'M' + pts.join('L')} stroke="#2f8cff" strokeWidth={w * 2.2} opacity={0.5} />
      <path d={'M' + pts.join('L')} stroke={c} strokeWidth={w} />
    </g>
  );
};

/* ---------- the kitchen props ---------- */
/** the iron tawa: x, y = the middle of its bottom; heat 0..1 */
export const Pan: React.FC<{t: number; x: number; y: number; s?: number; heat?: number; flip?: boolean}> = ({t, x, y, s = 1, heat = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={6} rx={190} ry={30} fill="url(#pHot)" opacity={heat} />
    <path d="M150 -14L330 -40Q350 -42 352 -26Q352 -12 336 -10L156 6Z" fill="url(#pIron)" stroke={INK} strokeWidth={5} />
    <path d="M250 -28L340 -38Q352 -36 350 -24Q348 -14 338 -14L252 -6Z" fill="url(#pWood)" stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={170} ry={34} fill="#17141c" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-8} rx={168} ry={30} fill="url(#pIron)" stroke={INK} strokeWidth={5} />
    <ellipse cx={-10} cy={-12} rx={136} ry={20} fill="#3c3742" />
    <path d="M-120 -18Q-60 -30 20 -28" stroke="#9a96a8" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
    <ellipse cx={0} cy={-8} rx={168} ry={30} fill="none" stroke="#ff6a2a" strokeWidth={7} opacity={heat * (0.55 + 0.25 * sn(t, 0.7))} />
    {heat > 0.05 &&
      [0, 1, 2, 3].map((i) => {
        const q = (t * 0.6 + i * 0.25) % 1;
        return (
          <path
            key={i}
            d={`M${-90 + i * 60} ${-30 - q * 150}q14 -20 0 -40t0 -40`}
            stroke="#fff3e0"
            strokeWidth={7}
            fill="none"
            strokeLinecap="round"
            opacity={heat * 0.7 * Math.sin(q * Math.PI)}
          />
        );
      })}
  </g>
);
/** a paratha: r = radius; tilt 0 = seen flat from the side, 1 = seen from above; a = turn */
export const Paratha: React.FC<{x: number; y: number; r?: number; tilt?: number; a?: number; glow?: number}> = ({x, y, r = 120, tilt = 0.25, a = 0, glow = 0}) => {
  const ry = Math.max(0.06, Math.abs(tilt)) * r;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      {glow > 0 && <Glow x={0} y={0} r={r * 2.4} c="#ffd75e" o={glow} />}
      <ellipse cx={0} cy={ry * 0.18 + 4} rx={r} ry={ry} fill="#b8741f" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={0} rx={r} ry={ry} fill="url(#pRoti)" stroke={INK} strokeWidth={4} />
      {ry > 14 && (
        <g>
          {[0.72, 0.46, 0.22].map((q, i) => (
            <ellipse key={i} cx={0} cy={0} rx={r * q} ry={ry * q} fill="none" stroke="#d8913a" strokeWidth={3.5} opacity={0.7} />
          ))}
          {[...Array(9)].map((_, i) => (
            <ellipse key={i} cx={(rnd(i * 3) - 0.5) * r * 1.4} cy={(rnd(i * 5) - 0.5) * ry * 1.3} rx={r * 0.09} ry={ry * 0.08} fill="#a8571a" opacity={0.65} />
          ))}
          <ellipse cx={-r * 0.3} cy={-ry * 0.35} rx={r * 0.3} ry={ry * 0.18} fill="#fff6c8" opacity={0.55} />
        </g>
      )}
    </g>
  );
};
/** a white hob like the painted one, for the wide kitchen shots: x, y = its front middle */
export const Hob: React.FC<{t: number; x: number; y: number; s?: number; flame?: number}> = ({t, x, y, s = 1, flame = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-250 0L-210 -60H210L250 0Z" fill="#f7f7f4" stroke={INK} strokeWidth={5} />
    <path d="M-250 0H250V12H-250Z" fill="#d9dbe0" stroke={INK} strokeWidth={4} />
    {[-110, 110].map((cx) => (
      <g key={cx}>
        <ellipse cx={cx} cy={-30} rx={74} ry={18} fill="#2a2730" stroke={INK} strokeWidth={4} />
        {flame > 0 &&
          [...Array(9)].map((_, i) => {
            const g = (i / 9) * Math.PI * 2;
            return <path key={i} d={`M${cx + Math.cos(g) * 40} ${-30 + Math.sin(g) * 9}q-4 -12 0 ${-18 - 6 * Math.abs(sn(t, 0.3, i * 0.2))}q4 10 0 18`} fill="#5ab8ff" opacity={flame * 0.9} />;
          })}
        <path d={`M${cx - 80} -30H${cx + 80}M${cx} -46V-14`} stroke="#2a2730" strokeWidth={9} strokeLinecap="round" />
      </g>
    ))}
    {[-50, 50].map((k) => (
      <ellipse key={k} cx={k} cy={-8} rx={12} ry={8} fill="#fff" stroke={INK} strokeWidth={3.5} />
    ))}
  </g>
);
/** steel kitchen tongs, pointing right from the fist at 0,0 */
export const Tongs: React.FC<{open?: number; s?: number; a?: number}> = ({open = 0.3, s = 1, a = 0}) => (
  <g transform={`rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => (
      <g key={d} transform={`rotate(${d * open * 6})`}>
        <path d={`M-30 ${d * 4}L250 ${d * 12}Q270 ${d * 14} 274 ${d * 26}L262 ${d * 30}Q258 ${d * 20} 246 ${d * 20}L-30 ${d * 12}Z`} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
        <path d={`M-20 ${d * 6}L120 ${d * 11}`} stroke="#fff" strokeWidth={3} opacity={0.8} />
      </g>
    ))}
    <rect x={-46} y={-14} width={40} height={28} rx={10} fill={CORAL} stroke={INK} strokeWidth={4} />
  </g>
);
/** a white plate seen from the side, with n parathas on it; x, y = the middle of its foot */
export const Plate: React.FC<{x: number; y: number; s?: number; n?: number; a?: number}> = ({x, y, s = 1, n = 3, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-40 0H40L30 -12H-30Z" fill="#e6eef2" stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={-14} rx={150} ry={22} fill="#ffffff" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-18} rx={110} ry={14} fill="#eef4f7" />
    {[...Array(n)].map((_, i) => (
      <Paratha key={i} x={(i % 2 ? 4 : -4)} y={-30 - i * 13} r={100} tilt={0.14} />
    ))}
  </g>
);
export const Bat: React.FC<{a?: number; s?: number}> = ({a = 0, s = 1}) => (
  <g transform={`rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-12} y={-150} width={24} height={150} rx={10} fill="#2b3a6b" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M-12 ${-130 + i * 26}l24 10`} stroke="#5a6fb0" strokeWidth={4} />
    ))}
    <path d="M-30 0H30L34 420Q34 440 0 444Q-34 440 -34 420Z" fill="url(#pWood)" stroke={INK} strokeWidth={5} />
    <path d="M-16 20L-18 410" stroke="#fff4dc" strokeWidth={7} opacity={0.6} strokeLinecap="round" />
  </g>
);
export const CricketBall: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <circle r={r} fill="url(#pBall)" stroke={INK} strokeWidth={Math.max(1.5, r * 0.1)} />
    <path d={`M${-r * 0.2} ${-r * 0.95}Q${r * 0.35} 0 ${-r * 0.2} ${r * 0.95}`} stroke="#fff3e0" strokeWidth={Math.max(1, r * 0.1)} fill="none" strokeDasharray={`${r * 0.12} ${r * 0.1}`} />
    <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.22} ry={r * 0.14} fill="#fff" opacity={0.7} />
  </g>
);
/** a round stopwatch; p = how far round the hand is */
export const Stopwatch: React.FC<{t: number; x: number; y: number; r: number; p: number; red?: number; a?: number}> = ({t, x, y, r, p, red = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    <rect x={-r * 0.18} y={-r * 1.32} width={r * 0.36} height={r * 0.3} rx={r * 0.08} fill="url(#pSteel)" stroke={INK} strokeWidth={r * 0.07} />
    <circle r={r * 1.08} fill="url(#pSteel)" stroke={INK} strokeWidth={r * 0.08} />
    <circle r={r * 0.9} fill="#ffffff" stroke={INK} strokeWidth={r * 0.04} />
    {red > 0 && <path d={`M0 0L0 ${-r * 0.88}A${r * 0.88} ${r * 0.88} 0 ${red > 0.5 ? 1 : 0} 1 ${Math.sin(red * Math.PI * 2) * r * 0.88} ${-Math.cos(red * Math.PI * 2) * r * 0.88}Z`} fill="#ffb3a0" />}
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-r * 0.03} y={-r * 0.86} width={r * 0.06} height={r * (i % 3 ? 0.1 : 0.18)} fill={INK} transform={`rotate(${i * 30})`} />
    ))}
    <path d={`M0 ${r * 0.12}L0 ${-r * 0.74}`} stroke="#e0362f" strokeWidth={r * 0.08} strokeLinecap="round" transform={`rotate(${p * 360})`} />
    <circle r={r * 0.1} fill={INK} />
  </g>
);
/** a big lever on a base; on 0 = up, 1 = slammed down */
export const Lever: React.FC<{x: number; y: number; s?: number; on: number}> = ({x, y, s = 1, on}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-70 0L-60 -40H60L70 0Z" fill="url(#pSteel)" stroke={INK} strokeWidth={5} />
    <g transform={`translate(0 -40) rotate(${mix(-38, 52, on)})`}>
      <rect x={-9} y={-150} width={18} height={150} rx={8} fill="url(#pSteel)" stroke={INK} strokeWidth={4.5} />
      <circle cx={0} cy={-156} r={26} fill={CORAL} stroke={INK} strokeWidth={5} />
      <circle cx={-8} cy={-164} r={8} fill="#fff" opacity={0.7} />
    </g>
    <circle cx={0} cy={-40} r={14} fill="#3a3f6b" stroke={INK} strokeWidth={4} />
  </g>
);
/** a memo; stamp 0..1 shows the red stamp */
export const Memo: React.FC<{x: number; y: number; s?: number; a?: number; stamp?: number; title?: string}> = ({x, y, s = 1, a = 0, stamp = 0, title = 'REPORT'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-80 -100H50L80 -70V100H-80Z" fill="url(#pPaper)" stroke={INK} strokeWidth={5} />
    <path d="M50 -100V-70H80" fill="#e4dccb" stroke={INK} strokeWidth={4} />
    <text x={-62} y={-60} fontFamily={fontFamily} fontWeight={800} fontSize={24} fill={BLUE}>
      {title}
    </text>
    {[-30, -4, 22, 48].map((yy, i) => (
      <rect key={i} x={-62} y={yy} width={i === 3 ? 70 : 120} height={9} rx={4} fill="#b9c4d6" />
    ))}
    {stamp > 0 && (
      <g transform={`translate(4 40) rotate(-14) scale(${1 + (1 - stamp) * 1.4})`} opacity={cl(stamp * 1.5)}>
        <rect x={-74} y={-30} width={148} height={60} rx={10} fill="none" stroke="#e0362f" strokeWidth={7} />
        <text textAnchor="middle" y={13} fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#e0362f">
          MY IDEA
        </text>
      </g>
    )}
  </g>
);
/** a rubber stamp held at its handle */
export const Stamp: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={-10} rx={20} ry={22} fill="url(#pWood)" stroke={INK} strokeWidth={4} />
    <rect x={-8} y={6} width={16} height={36} fill="url(#pWood)" stroke={INK} strokeWidth={4} />
    <rect x={-40} y={40} width={80} height={22} rx={5} fill="#3a3f6b" stroke={INK} strokeWidth={4} />
    <rect x={-40} y={60} width={80} height={8} fill="#e0362f" stroke={INK} strokeWidth={3} />
  </g>
);
/** the little reflex hammer, with a face */
export const Hammer: React.FC<{t: number; x: number; y: number; a?: number; s?: number; dizzy?: number}> = ({t, x, y, a = 0, s = 1, dizzy = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-8} y={0} width={16} height={190} rx={7} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
    <path d="M-70 -30L70 -46Q84 -20 70 6L-70 -8Q-80 -20 -70 -30Z" fill={CORAL} stroke={INK} strokeWidth={5} />
    <path d="M-50 -26L40 -38" stroke="#ffd0c0" strokeWidth={6} opacity={0.8} />
    {[-1, 1].map((d) => (
      <Eye key={d} x={d * 22} y={-20} r={9} ry={11} lx={0.4} p={0.55} skin="#ff9a80" closed={dizzy > 0 ? 1 : blink(t, 1.7)} happy={dizzy > 0} bc={INK} line={INK} brow={null} />
    ))}
    {dizzy > 0 &&
      [0, 1, 2].map((i) => {
        const g = t * 6 + (i * Math.PI * 2) / 3;
        return <Spark key={i} x={Math.cos(g) * 70} y={-80 + Math.sin(g) * 18} r={14} c={BUTTER} />;
      })}
  </g>
);
/** the arm muscle: c = how much it has contracted (shorter and fatter) */
export const Muscle: React.FC<{t: number; x: number; y: number; w?: number; c: number; face?: Mood}> = ({t, x, y, w = 520, c, face}) => {
  const L = w * (1 - 0.22 * c),
    H = w * (0.24 + 0.14 * c);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <path d={`M${-L / 2 - 70} -10H${-L / 2 + 10}M${L / 2 - 10} -10H${L / 2 + 70}`} stroke="#fff6e8" strokeWidth={34} strokeLinecap="round" />
      <path d={`M${-L / 2 - 70} -10H${-L / 2 + 10}M${L / 2 - 10} -10H${L / 2 + 70}`} stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />
      <path d={`M${-L / 2} -10C${-L / 4} ${-H} ${L / 4} ${-H} ${L / 2} -10C${L / 4} ${H * 0.62} ${-L / 4} ${H * 0.62} ${-L / 2} -10Z`} fill="url(#pMuscle)" stroke={INK} strokeWidth={6} />
      {[-0.5, -0.25, 0, 0.25, 0.5].map((q, i) => (
        <path key={i} d={`M${-L / 2 + 30} ${-10 + q * H * 0.5}Q0 ${-10 + q * H * 1.3 - H * 0.12} ${L / 2 - 30} ${-10 + q * H * 0.5}`} stroke="#ffc9bd" strokeWidth={4} fill="none" opacity={0.7} />
      ))}
      <path d={`M${-L * 0.25} ${-H * 0.62}Q0 ${-H * 0.78} ${L * 0.2} ${-H * 0.6}`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
      {face && (
        <g>
          {[-1, 1].map((d) => (
            <Eye key={d} x={d * 30} y={-H * 0.25} r={14} ry={17} lx={0.2} p={0.55} skin="#f58a7a" closed={face === 'laugh' ? 1 : blink(t, 0.9)} happy={face === 'laugh'} brow={[0.5, face === 'sly' ? d * -16 : 0, 0]} bc={INK} line={INK} />
          ))}
          <path d={`M-18 ${-H * 0.25 + 30}Q0 ${-H * 0.25 + (face === 'laugh' ? 50 : 38)} 18 ${-H * 0.25 + 30}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
/** a chemical messenger in its little bubble boat, rowing */
export const Boat: React.FC<{t: number; x: number; y: number; s?: number; row?: number; seed?: number; cargo?: string}> = ({t, x, y, s = 1, row = 1, seed = 0, cargo}) => {
  const g = Math.sin(t * 7 + seed) * 0.6 * row;
  return (
    <g transform={`translate(${x} ${y + sn(t, 1.3, seed) * 4}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * 20} -14L${d * 20 + d * Math.cos(g) * 70} ${18 + Math.sin(g) * 22}`} stroke="#a8683a" strokeWidth={7} />
      ))}
      <path d="M-62 -8Q-60 34 0 36Q60 34 62 -8Z" fill="url(#pVesicle)" stroke={INK} strokeWidth={4.5} />
      <path d="M-46 4Q-20 18 20 14" stroke="#fff" strokeWidth={5} fill="none" opacity={0.8} />
      {[-22, 0, 22].map((cx, i) => (
        <g key={i}>
          <circle cx={cx} cy={-22 - (i === 1 ? 8 : 0)} r={14} fill={[CORAL, BUTTER, MINT][(i + seed) % 3]} stroke={INK} strokeWidth={4} />
          <circle cx={cx + 3} cy={-24 - (i === 1 ? 8 : 0)} r={2.6} fill={INK} />
          <circle cx={cx - 5} cy={-24 - (i === 1 ? 8 : 0)} r={2.6} fill={INK} />
        </g>
      ))}
      {cargo && (
        <g transform="translate(0 -62)">
          <path d="M-30 -18H30V18H-30Z" fill="#fff" stroke={INK} strokeWidth={4} />
          <path d="M-30 -18L0 4L30 -18" stroke={INK} strokeWidth={3.5} fill="none" />
        </g>
      )}
    </g>
  );
};

/* ---------- places with things added ---------- */
/** the kitchen island in front of the counter: redrawn over Arjun so he stands behind it */
export const ISLAND = 'M-200 952L1990 952L2100 1200L-200 1200Z';
/** the office desk's back edge: things in the chair go behind it */
export const DESK = 'M-200 800L240 780L450 757L675 735L900 720L1125 717L1320 735L1350 770L1350 1300L-200 1300Z';
/** the big screen on the office wall, and the two small ones */
export const SCREEN = 'M66 214L572 276L572 580L66 582Z';
export const SCREEN2 = 'M598 276L824 276L824 416L598 416Z';
export const SCREEN3 = 'M598 440L824 440L824 578L598 578Z';
/** a clip of the painting, drawn on top (so that people stand behind it) */
export const Front: React.FC<{id: string; v: View; d?: number; clip: string; cid: string; op?: number}> = ({id, v, d = 0.4, clip, cid, op}) => (
  <g>
    <defs>
      <clipPath id={cid}>
        <path d={clip} />
      </clipPath>
    </defs>
    <Place id={id} v={v} d={d} op={0}>
      <g clipPath={`url(#${cid})`}>
        <Pic id={id} x={-96} y={-54} w={2112} op={op} />
      </g>
    </Place>
  </g>
);
/** a black office screen that lights up and shows something; content is in painting coordinates */
export const Screen: React.FC<{id: string; clip: string; on: number; children?: any; tint?: string}> = ({id, clip, on, children, tint = '#eaf6ff'}) => (
  <g>
    <defs>
      <clipPath id={id}>
        <path d={clip} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${id})`} opacity={on}>
      <rect x={0} y={150} width={900} height={500} fill={tint} />
      {children}
      <path d="M40 160L300 160L120 640L-140 640Z" fill="#fff" opacity={0.18} />
    </g>
  </g>
);
/** a thought bubble that grows from a point */
export const Bubble: React.FC<{t: number; x: number; y: number; w: number; h: number; p: number; from: P; id: string; children?: any}> = ({t, x, y, w, h, p, from, id, children}) => {
  if (p <= 0) return null;
  const N = 16;
  const pts = [...Array(N)].map((_, i) => {
    const g = (i / N) * Math.PI * 2 + 0.1,
      r = 1 + 0.03 * Math.sin(t * 0.9 + i);
    return [x + Math.cos(g) * (w / 2) * r, y + Math.sin(g) * (h / 2) * r] as P;
  });
  const path =
    `M${pts[0][0]},${pts[0][1]}` +
    pts
      .map((_, i) => {
        const q = pts[(i + 1) % N],
          p0 = pts[i],
          R = Math.hypot(q[0] - p0[0], q[1] - p0[1]) * 0.6;
        return `A${R} ${R} 0 0 1 ${q[0]},${q[1]}`;
      })
      .join('') +
    'Z';

  return (
    <g>
      {[0.2, 0.45, 0.7].map((q, i) => (
        <circle key={i} cx={mix(from[0], x, q * 0.8)} cy={mix(from[1], y + h * 0.4, q * 0.8)} r={(10 + i * 10) * cl(p * 3 - i * 0.5)} fill="#fff" stroke={INK} strokeWidth={5} />
      ))}
      <g transform={`translate(${x} ${y}) scale(${pr(p, 0, 1, back)}) translate(${-x} ${-y})`}>
        <defs>
          <clipPath id={id}>
            <path d={path} />
          </clipPath>
        </defs>
        <path d={path} fill="#fff" stroke={INK} strokeWidth={14} />
        <g clipPath={`url(#${id})`}>{children}</g>
        <path d={path} fill="none" stroke="#fff" strokeWidth={6} />
      </g>
    </g>
  );
};
/** heat rising: wavy lines */
export const Heat: React.FC<{t: number; x: number; y: number; w: number; n?: number; o?: number; h?: number}> = ({t, x, y, w, n = 5, o = 0.6, h = 220}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.7 + i / n) % 1;
      return (
        <path
          key={i}
          d={`M${x - w / 2 + (i + 0.5) * (w / n)} ${y - q * h}q16 -22 0 -44t0 -44`}
          stroke="#ff8a4a"
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
          opacity={o * Math.sin(q * Math.PI)}
        />
      );
    })}
  </g>
);
/** a white card with big navy letters */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 56, c = '#fffaf0', r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, eio));
  const w = children.length * s * 0.64 + s * 1.2;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-s * 0.82 + 8} width={w} height={s * 1.64} rx={s * 0.4} fill="#3a2a6a" opacity={0.25} />
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.64} rx={s * 0.4} fill={c} stroke={INK} strokeWidth={6} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={INK}>
        {children}
      </text>
    </g>
  );
};
export {eo, eio, kf, mixc};
