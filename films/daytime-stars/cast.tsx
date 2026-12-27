// The cast, props and places of this film. People and places are painted (pictures.json); every star, the Sun, the torch and the cat are drawn here so that they can act.
import React from 'react';
import {Clouds, Eye, Face, KFace, Motes, Pic, Place, Spark, Txt, back, blink, cl, hOf, mix, mixc, pr, rnd, sn, type Mood, type P, type View} from '@kit';
import {DUSKLAWN_SKY, STARRIDGE_SKY, TERRACE_SKY} from './skies';

export const INKY = '#1d2440'; // the dark outline of the painted people, used on everything drawn here
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** a hop: up and down once, h high, starting at a */
export const hop = (t: number, a: number, h = 60, d = 0.42) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI) * h);
/** a landing: squashes and springs back */
export const squash = (t: number, a: number, k = 0.12) => (t < a ? 0 : Math.exp(-(t - a) * 7) * Math.cos((t - a) * 26) * k);

/** colours that shade the round things; one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="qSun" cx=".4" cy=".34" r=".78">
      <stop offset="0" stopColor="#fffbd2" />
      <stop offset=".45" stopColor="#ffdc55" />
      <stop offset="1" stopColor="#ffa726" />
    </radialGradient>
    <radialGradient id="qFlare" cx=".5" cy=".5" r=".5">
      <stop offset=".6" stopColor="#ffd23a" />
      <stop offset="1" stopColor="#ff9d2e" />
    </radialGradient>
    <radialGradient id="qHalo">
      <stop offset="0" stopColor="#fffbe0" stopOpacity=".95" />
      <stop offset=".4" stopColor="#fff0a8" stopOpacity=".55" />
      <stop offset="1" stopColor="#ffe48a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="qWhite">
      <stop offset="0" stopColor="#fff" stopOpacity="1" />
      <stop offset=".22" stopColor="#eaf0ff" stopOpacity=".62" />
      <stop offset="1" stopColor="#b9c8ff" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="qShade" cx=".32" cy=".26" r=".95">
      <stop offset="0" stopColor="#fff" stopOpacity=".75" />
      <stop offset=".35" stopColor="#fff" stopOpacity=".12" />
      <stop offset="1" stopColor="#5a3a9a" stopOpacity=".3" />
    </radialGradient>
    <linearGradient id="qTorch" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7af0e2" />
      <stop offset=".35" stopColor="#22b8ae" />
      <stop offset="1" stopColor="#0c7480" />
    </linearGradient>
    <linearGradient id="qSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#c4d2e4" />
      <stop offset=".62" stopColor="#8fa2be" />
      <stop offset="1" stopColor="#dce6f2" />
    </linearGradient>
    <linearGradient id="qGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".5" stopColor="#ffc93a" />
      <stop offset="1" stopColor="#d98a14" />
    </linearGradient>
    <linearGradient id="qCat" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#a9b4d8" />
      <stop offset="1" stopColor="#6b78a8" />
    </linearGradient>
    <linearGradient id="qPlate" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".55" stopColor="#eef2ff" />
      <stop offset="1" stopColor="#b8c4ea" />
    </linearGradient>
    <linearGradient id="qNight" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#2b2f9c" />
      <stop offset=".6" stopColor="#5a4fd0" />
      <stop offset="1" stopColor="#a98cf0" />
    </linearGradient>
    <linearGradient id="qNoon" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5fb4f5" />
      <stop offset="1" stopColor="#d8f0ff" />
    </linearGradient>
    <linearGradient id="qFold" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#3f7cc8" />
      <stop offset=".4" stopColor="#8cc8f6" />
      <stop offset=".62" stopColor="#6fb2ea" />
      <stop offset="1" stopColor="#3f7cc8" />
    </linearGradient>
    <radialGradient id="qLilac">
      <stop offset="0" stopColor="#f3e6ff" stopOpacity=".95" />
      <stop offset=".5" stopColor="#c9b4ff" stopOpacity=".45" />
      <stop offset="1" stopColor="#9a8cff" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="qRose">
      <stop offset="0" stopColor="#ffe0ea" stopOpacity=".9" />
      <stop offset=".5" stopColor="#ff9fc8" stopOpacity=".4" />
      <stop offset="1" stopColor="#ff8ac0" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="qDust">
      <stop offset="0" stopColor="#4a3aa8" stopOpacity=".55" />
      <stop offset="1" stopColor="#4a3aa8" stopOpacity="0" />
    </radialGradient>
    <filter id="qFlat" colorInterpolationFilters="sRGB">
      <feColorMatrix values="0 0 0 0 .29  0 0 0 0 .27  0 0 0 0 .56  0 0 0 1 0" />
    </filter>
  </defs>
);

/* ---- people ---- */
type Pose = {face: P; g?: number; side?: 1; tilt?: number; arm?: [string, number, number]; arm2?: [string, number, number]; lips: string};
const HER = '#a8433c',
  HIM = '#8a4430';
const POSES = {
  sure: {face: [326, 140], g: 29, lips: HER, arm: ['500,0 655,0 655,462 574,452 522,388 500,380', 545, 432]},
  calm: {face: [186, 140], g: 24, lips: HER},
  beam: {face: [436, 142], side: 1, lips: HER},
  sit: {face: [360, 104], side: 1, tilt: -16, lips: HER},
  scoff: {face: [187, 160], g: 33, lips: HIM, arm: ['343,470 403,411 403,190 561,190 561,540 343,540', 385, 458]},
  stride: {face: [396, 148], side: 1, lips: HIM},
  wonder: {face: [0, 0], lips: HIM, arm: ['634,411 634,270 852,270 852,540 570,540 570,476', 610, 452], arm2: ['218,411 218,270 0,270 0,540 282,540 282,476', 242, 452]},
  wash: {face: [316, 168], side: 1, tilt: 14, lips: HIM, arm: ['272,470 518,470 518,640 236,640 236,578', 250, 535]},
} satisfies Record<string, Pose>;
export type PoseId = keyof typeof POSES;
const RULER = 1425; // `gh` is how tall the mother stands; the boy is 0.92 of that
const SKIN = '#d8996a';
const wh = (id: string): [number, number] => {
  const h1 = hOf(id, 1000) / 1000,
    w = {sure: 655, calm: 396, beam: 753, sit: 914, scoff: 561, stride: 638, wonder: 852, wash: 518}[id] as number;
  return [w, w * h1];
};
/** a face seen from the side: one eye, one brow, half a mouth */
const Side: React.FC<{t: number; mood: Mood; lx: number; ly: number; shut: number; lips: string; seed: number}> = ({t, mood, lx, ly, shut, lips, seed}) => {
  const ha = mood === 'happy' || mood === 'laugh',
    sh = mood === 'shock',
    m =
      mood === 'laugh' ? (
        <path d="M-10 52Q14 58 27 50Q24 78 6 76Q-8 72 -10 52Z" fill="#6b1235" stroke={lips} strokeWidth={3} strokeLinejoin="round" />
      ) : sh ? (
        <ellipse cx={18} cy={62} rx={8} ry={11} fill="#6b1235" />
      ) : (
        <path d={mood === 'worry' ? 'M-6 64Q10 54 26 62' : mood === 'sour' ? 'M0 62H26' : 'M-8 56Q10 72 27 58'} stroke={lips} strokeWidth={5.4} fill="none" strokeLinecap="round" />
      );
  return (
    <g>
      <ellipse cx={-22} cy={42} rx={13} ry={9} fill="#f0584a" opacity=".32" />
      <Eye x={0} y={0} r={sh ? 14.5 : 12.5} ry={sh ? 23 : 19} lx={lx} ly={ly} p={0.62} skin={SKIN} closed={ha ? 1 : Math.max(shut, blink(t, seed))} happy={ha} brow={[0.6, mood === 'worry' ? -14 : mood === 'sly' ? 12 : 4, 3]} bc="#1f1c22" line="#1c1c33" />
      {m}
    </g>
  );
};
/** x,y = the point between the feet. arm = degrees the free forearm is turned */
export const Who: React.FC<{
  t: number;
  id: PoseId;
  x: number;
  y: number;
  gh: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  a?: number;
  arm?: number;
  arm2?: number;
  sq?: number;
  flip?: boolean;
  shut?: number;
  shade?: number;
  o?: number;
  seed?: number;
  children?: any;
}> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, arm = 0, arm2, sq = 0, flip, shut = 0, shade = 1, o = 1, seed = 0.5, children}) => {
  if (o <= 0) return null;
  const p: Pose = POSES[id],
    [W, H] = wh(id),
    k = gh / RULER,
    br = sn(t, 2.8, seed) * 0.004;
  const bits = [p.arm && ([p.arm, arm, 'a'] as const), p.arm2 && ([p.arm2, arm2 ?? -arm, 'b'] as const)].filter(Boolean) as [[string, number, number], number, string][];
  return (
    <g opacity={cl(o)}>
      {shade > 0 && <ellipse cx={x} cy={y - 4 * k} rx={W * k * (id === 'sit' ? 0.46 : 0.42)} ry={26 * k} fill="#3d3a86" opacity={0.28 * shade} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq)} ${k * (1 + br - sq)}) translate(${-W / 2} ${-H})`}>
        {bits.length > 0 && (
          <defs>
            <clipPath id={'rest' + id}>
              <path clipRule="evenodd" d={`M-20 -20H${W + 20}V${H + 20}H-20Z` + bits.map((b) => 'M' + b[0][0].replace(/ /g, 'L') + 'Z').join('')} />
            </clipPath>
            {bits.map((b) => (
              <clipPath key={b[2]} id={'w' + b[2] + id}>
                <polygon points={b[0][0]} />
              </clipPath>
            ))}
          </defs>
        )}
        {bits.map((b) => (
          <g key={b[2]} transform={`rotate(${b[1]} ${b[0][1]} ${b[0][2]})`}>
            <g clipPath={`url(#w${b[2]}${id})`}>
              <Pic id={id} x={0} y={0} w={W} />
            </g>
          </g>
        ))}
        <g clipPath={bits.length ? `url(#rest${id})` : undefined}>
          <Pic id={id} x={0} y={0} w={W} />
        </g>
        {id !== 'wonder' && (
          <g transform={`translate(${p.face[0]} ${p.face[1]}) rotate(${p.tilt || 0})`}>
            {p.side ? <Side t={t} mood={mood} lx={lx} ly={ly} shut={shut} lips={p.lips} seed={seed} /> : <KFace t={t} cx={0} cy={0} g={p.g!} mood={mood} lx={lx} ly={ly} skin={SKIN} bc="#1f1c22" mc={p.lips} shut={shut} seed={seed} />}
          </g>
        )}
        {children}
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands (arm turned back to 0) */
export const at = (id: PoseId, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const [W, H] = wh(id),
    k = gh / RULER;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** the shadow a person throws on the floor at noon: short, away from the Sun */
export const Shade: React.FC<{id: PoseId; x: number; y: number; gh: number; kx?: number; ky?: number; o?: number; flip?: boolean}> = ({id, x, y, gh, kx = 0.5, ky = 0.2, o = 0.3, flip}) => {
  const [W, H] = wh(id),
    k = gh / RULER,
    f = flip ? -1 : 1;
  return (
    <g opacity={o} transform={`matrix(${k * f} 0 ${kx * k} ${-ky * k} ${x - ((k * W) / 2) * f - kx * k * H} ${y + ky * k * H})`}>
      <g filter="url(#qFlat)">
        <Pic id={id} x={0} y={0} w={W} />
      </g>
    </g>
  );
};
/** the boy walking to the right: the legs of the one painted step swing from the hip. ph = steps taken */
export const WalkBoy: React.FC<{t: number; x: number; y: number; gh: number; ph: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; a?: number; id?: string; dust?: number; children?: any}> = ({t, x, y, gh, ph, mood = 'happy2', lx = 0.7, ly = 0, flip, a = 0, id = 'w', dust = 0, children}) => {
  const k = gh / RULER,
    W = 638,
    H = 1305,
    c = Math.cos(ph * Math.PI),
    front = 25 - 25 * c, // 0 = as painted, 50 = right back
    rear = -(25 - 25 * c),
    lift = Math.abs(Math.sin(ph * Math.PI)) * 26,
    arm = 13 * c - 13;
  const leg = (cp: string, g: number, thigh: string, col: string) => (
    <g transform={`rotate(${g} 292 720)`}>
      <path d={thigh} stroke={INKY} strokeWidth={128} strokeLinecap="round" />
      <path d={thigh} stroke={col} strokeWidth={116} strokeLinecap="round" />
      <g clipPath={`url(#${id}${cp})`}>
        <Pic id="stride" x={0} y={0} w={W} />
      </g>
    </g>
  );
  return (
    <g>
      <ellipse cx={x} cy={y - 4 * k} rx={(250 - lift * 2) * k} ry={24 * k} fill="#3d3a86" opacity={0.28} />
      <g transform={`translate(${x} ${y - lift * k}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(${-W / 2} ${-H})`}>
        <defs>
          <clipPath id={id + 'F'}>
            <polygon points="198,650 400,650 410,760 455,950 520,1185 640,1185 640,1306 440,1306 424,1215 345,980 297,888 200,716" />
          </clipPath>
          <clipPath id={id + 'R'}>
            <polygon points="185,650 200,716 297,888 290,925 240,1015 135,1185 180,1230 180,1306 -5,1306 -5,1150 45,1140 165,930 205,790 195,700" />
          </clipPath>
          <clipPath id={id + 'T'}>
            <polygon points="-5,-5 645,-5 645,430 415,430 388,480 388,690 262,686 246,650 234,676 178,668 196,480 216,474 150,424 -5,424" />
          </clipPath>
          <clipPath id={id + 'N'}>
            <polygon points="-5,424 150,416 220,474 196,560 150,780 -5,790" />
          </clipPath>
          <clipPath id={id + 'M'}>
            <polygon points="386,452 420,440 640,560 640,760 480,740 386,560" />
          </clipPath>
        </defs>
        <g transform={`rotate(${-arm} 400 440)`}>
          <g clipPath={`url(#${id}M)`}>
            <Pic id="stride" x={0} y={0} w={W} />
          </g>
        </g>
        <g fill="none">
          {leg('R', rear, 'M285 735L232 930', '#22365c')}
          {leg('F', front, 'M300 735L368 930', '#2c4868')}
        </g>
        {dust > 0 && [...Array(9)].map((_, i) => <ellipse key={i} cx={250 + rnd(i) * 160} cy={960 + rnd(i * 3) * 190} rx={26} ry={16} fill="#e9cfa8" opacity={0.75 * dust} />)}
        <g clipPath={`url(#${id}T)`}>
          <Pic id="stride" x={0} y={0} w={W} />
        </g>
        <g transform={`rotate(${arm} 190 440)`}>
          <g clipPath={`url(#${id}N)`}>
            <Pic id="stride" x={0} y={0} w={W} />
          </g>
          {children}
        </g>
        <g transform="translate(396 148)">
          <Side t={t} mood={mood} lx={lx} ly={ly} shut={0} lips={HIM} seed={0.2} />
        </g>
      </g>
    </g>
  );
};

/* ---- stars ---- */
const five = (R: number, q = 0.56) =>
  'M' +
  [...Array(10)]
    .map((_, i) => {
      const g = (i * Math.PI) / 5 - Math.PI / 2,
        r = i % 2 ? R * q : R;
      return `${(Math.cos(g) * r).toFixed(1)} ${(Math.sin(g) * r).toFixed(1)}`;
    })
    .join('L') +
  'Z';
const BODY = five(40);
export const HUES = ['#ffe27a', '#bfe0ff', '#ffc2a0', '#fff3c4', '#d9ccff', '#ffd0dc'];
export type Extra = 'cap' | 'cup' | 'case' | 'watch' | 'shades' | 'bow' | 'knit' | 'tiny';
/** a star of the night crew: x,y = its feet. arms = [left, right] in degrees, 0 straight out, 90 up */
export const StarKid: React.FC<{
  t: number;
  x: number;
  y: number;
  r?: number;
  hue?: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  arms?: [number, number];
  go?: number;
  glow?: number;
  off?: number;
  sit?: boolean;
  legs?: boolean;
  kit?: Extra;
  seed?: number;
  a?: number;
  up?: number;
  o?: number;
  shut?: number;
}> = ({t, x, y, r = 60, hue = 0, mood = 'happy2', lx = 0, ly = 0, arms = [-35, -35], go = 0, glow = 0, off = 0, sit, legs = true, kit, seed = 0, a = 0, up = 0, o = 1, shut = 0}) => {
  if (o <= 0 || r <= 0) return null;
  const c = mixc(HUES[hue % 6], '#aab4cf', off * 0.8),
    ph = (t * 2.1 + rnd(seed)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 7 * go + (1 - go) * Math.abs(sn(t, 1.9, rnd(seed * 3))) * 2 + up,
    cy = legs ? (sit ? -44 : -78) - bob : 0,
    limb = (d: string) => (
      <g fill="none" strokeLinecap="round">
        <path d={d} stroke={INKY} strokeWidth={13} />
        <path d={d} stroke={c} strokeWidth={7.5} />
      </g>
    );
  const hand = (d: number) => {
    const g = ((d < 0 ? arms[0] : arms[1]) * Math.PI) / 180;
    return [d * 38 + d * Math.cos(g) * 34, cy - 4 - Math.sin(g) * 34] as P;
  };
  const [rh, lh] = [hand(1), hand(-1)];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 50})`} opacity={o}>
      {glow > 0 && <circle cy={cy} r={135 + 6 * sn(t, 1.3, rnd(seed))} fill="url(#qHalo)" opacity={glow} />}
      {legs && <ellipse rx={34 - bob * 0.3} ry={5} fill="#3d3a86" opacity=".25" />}
      {legs &&
        [-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            fx = d * 15 + Math.sin(q) * 13 * go,
            fy = -Math.max(0, Math.cos(q)) * 11 * go - up;
          return (
            <g key={d}>
              {limb(sit ? `M${d * 12} ${cy + 26}Q${20 + d * 12} ${cy + 22} ${42 + d * 9} -6` : `M${d * 13} ${cy + 26}Q${(d * 13 + fx) / 2 + 3 * go} ${(cy + 26 + fy) / 2} ${fx} ${fy - 6}`)}
              <path transform={`translate(${sit ? 42 + d * 9 : fx} ${sit ? -2 : fy})`} d="M-8 0Q-9 -13 3 -12Q17 -10 16 0Z" fill="#7a5cff" stroke={INKY} strokeWidth={3} strokeLinejoin="round" />
            </g>
          );
        })}
      {limb(`M${-30} ${cy + 2}Q${(-30 + lh[0]) / 2} ${(cy + lh[1]) / 2 + 9} ${lh[0]} ${lh[1]}`)}
      {limb(`M30 ${cy + 2}Q${(30 + rh[0]) / 2} ${(cy + rh[1]) / 2 + 9} ${rh[0]} ${rh[1]}`)}
      <g transform={`translate(0 ${cy}) rotate(${sn(t, 2.3, rnd(seed)) * 3})`} strokeLinejoin="round">
        <path d={BODY} fill={INKY} stroke={INKY} strokeWidth={27} />
        <path d={BODY} fill={c} stroke={c} strokeWidth={19} />
        <path d={BODY} fill="url(#qShade)" />
        <ellipse cx={-10} cy={-28} rx={5} ry={10} fill="#fff" opacity=".8" transform="rotate(20 -10 -28)" />
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * 25} cy={12} rx={7} ry={4.6} fill="#ff6f7d" opacity=".5" />
        ))}
        <g transform="translate(0 3)">
          <Face t={t} r={48} mood={mood} lx={lx} ly={ly} skin={c} ink={INKY} seed={seed} gap={0.27} shut={Math.max(shut, off)} />
        </g>
        {kit === 'cap' && (
          <g stroke={INKY} strokeWidth={3.4}>
            <path d={`M-26 -24Q-14 -66 20 -62Q${54 + sn(t, 1.7) * 4} -56 58 -24Q38 -44 24 -24Z`} fill="#7a5cff" />
            <path d="M-30 -20Q0 -36 28 -20L26 -31Q0 -45 -28 -31Z" fill="#fff" />
            <circle cx={58} cy={-20} r={8} fill="#fff" />
          </g>
        )}
        {kit === 'shades' && (
          <g stroke={INKY} strokeWidth={3}>
            <path d="M-30 -10H-3L-6 8Q-16 14 -26 7ZM3 -10H30L26 7Q16 14 6 8Z" fill="#33407e" />
            <path d="M-24 -6l8 0l-9 9M10 -6l8 0l-9 9" stroke="#fff" fill="none" strokeWidth={2.4} opacity=".7" />
          </g>
        )}
        {kit === 'bow' && <path d="M0 40L-17 31V50ZM0 40L17 31V50Z" fill="#ff5d7e" stroke={INKY} strokeWidth={3} />}
      </g>
      <g stroke={INKY} strokeWidth={3} strokeLinejoin="round">
        {kit === 'cup' && (
          <g transform={`translate(${rh[0] + 4} ${rh[1]}) rotate(${sn(t, 2.6, seed) * 5})`}>
            <path d="M17 -10Q32 -9 28 3Q25 11 14 8" fill="none" strokeWidth={5} />
            <path d="M-15 -16H19Q18 12 2 12Q-14 12 -15 -16Z" fill="#fff" />
            <ellipse cx={2} cy={-16} rx={17} ry={4.4} fill="#b06a34" />
            {[0, 1].map((i) => {
              const q = (t * 0.5 + i * 0.5) % 1;
              return <path key={i} d={`M${-3 + i * 10} ${-24 - q * 20}q6 -6 0 -12q-6 -6 0 -12`} stroke="#fff" strokeWidth={4} fill="none" opacity={Math.sin(q * Math.PI) * 0.9} strokeLinecap="round" />;
            })}
          </g>
        )}
        {kit === 'case' && (
          <g transform={`translate(${rh[0]} ${rh[1] + 6})`}>
            <path d="M-8 0V-8H10V0" fill="none" strokeWidth={5} />
            <rect x={-24} y={0} width={50} height={34} rx={6} fill="#ff8a5c" />
            <path d="M-12 0V34M14 0V34" strokeWidth={3} />
          </g>
        )}
        {kit === 'watch' && (
          <g transform={`translate(${rh[0]} ${rh[1]})`}>
            <circle r={12} fill="#fff" />
            <path d={`M0 0V-8M0 0L${6 * Math.cos(t * 3)} ${6 * Math.sin(t * 3)}`} strokeWidth={2.4} />
          </g>
        )}
        {kit !== 'cup' && kit !== 'watch' && <circle cx={rh[0]} cy={rh[1]} r={6.6} fill={c} />}
        <circle cx={lh[0]} cy={lh[1]} r={6.6} fill={c} />
      </g>
      {off > 0.5 &&
        [0, 1].map((i) => {
          const q = (t * 0.45 + rnd(seed) + i * 0.5) % 1;
          return (
            <Txt key={i} x={34 + q * 20} y={cy - 34 - q * 36} s={16 + q * 12} c="#5a57b8" o={Math.sin(q * Math.PI)}>
              z
            </Txt>
          );
        })}
    </g>
  );
};
/** a real star in the sky: a point of light, never a cartoon. on = how brightly it is seen */
export const Dot: React.FC<{t: number; x: number; y: number; r?: number; on: number; c?: string; steady?: boolean; seed?: number}> = ({t, x, y, r = 10, on, c = '#ffffff', steady, seed = 0}) => {
  if (on <= 0.01) return null;
  const tw = steady ? 1 : 1 + 0.14 * sn(t, 0.9 + rnd(seed) * 0.8, rnd(seed * 3));
  return (
    <g opacity={cl(on)}>
      <circle cx={x} cy={y} r={r * 5.2 * tw} fill="url(#qWhite)" opacity={0.8} />
      {!steady && <Spark x={x} y={y} r={r * 3 * tw} c="#ffffff" o={0.9} />}
      <circle cx={x} cy={y} r={r} fill={c} />
      <circle cx={x} cy={y} r={r * 0.6} fill="#fff" />
    </g>
  );
};
const dust = (n: number, seed: number, x0: number, x1: number, y0: number, y1: number) =>
  [...Array(n)].map((_, i) => `M${Math.round(mix(x0, x1, rnd(i * 1.7 + seed)))} ${Math.round(mix(y0, y1, rnd(i * 2.9 + seed * 3)))}h.01`).join('');
const FIELD = [0, 1, 2, 3].map((k) => dust([170, 120, 60, 26][k], 11 + k * 17, -90, 2010, -40, 700));
/** the thousands of ordinary stars, always in the same places. on = how much of them can be seen */
export const Field: React.FC<{t: number; on: number; k?: number; c?: string}> = ({t, on, k = 1, c = '#fff'}) =>
  on <= 0.005 ? null : (
    <g stroke={c} strokeLinecap="round" fill="none" opacity={cl(on)}>
      {FIELD.map((d, i) => (
        <path key={i} d={d} strokeWidth={[3, 4.4, 6.4, 9.5][i] * k} opacity={0.72 + 0.26 * sn(t, 1.7 + i * 0.6, i * 0.3)} />
      ))}
    </g>
  );

/* the Plough, as it stands high in the north at 8.30 pm in mid-May (30 degrees north): degrees from the middle, handle to the right, open side down */
export const PLOUGH: [string, number, number, number][] = [
  ['Alkaid', 14.3, 0.48, 1.05],
  ['Mizar', 8.03, 2.95, 0.98],
  ['Alioth', 3.84, 1.69, 1.08],
  ['Megrez', -1.47, 0.56, 0.72],
  ['Dubhe', -11.37, 3.3, 1.08],
  ['Merak', -11.24, -2.12, 0.94],
  ['Phecda', -3.42, -3.54, 0.94],
];
const joinP = (ps: P[], q: number) => {
  // a line that draws itself through the points: q = how many stars it has reached
  let d = '';
  ps.forEach((p, i) => {
    if (i === 0) d = `M${p[0]} ${p[1]}`;
    else if (q > i - 1) {
      const k = cl(q - (i - 1)),
        a = ps[i - 1];
      d += `L${mix(a[0], p[0], k)} ${mix(a[1], p[1], k)}`;
    }
  });
  return d;
};
export const Ladle: React.FC<{t: number; x: number; y: number; u?: number; on: (i: number) => number; line: number; body: number}> = ({t, x, y, u = 40, on, line, body}) => {
  const S = PLOUGH.map(([, a, b]) => [a * u, b * u] as P),
    B = [3, 4, 5, 6].map((i) => S[i]);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round" fill="none">
      {body > 0 && (
        <g opacity={body}>
          <path d={`M${S[0]}Q${S[1][0]} ${S[1][1] + 16} ${S[2]}L${S[3]}`} stroke="#fff" strokeWidth={u * 1.5} opacity=".25" />
          <path d={`M${S[0]}Q${S[1][0]} ${S[1][1] + 16} ${S[2]}L${S[3]}`} stroke="#c9b8ff" strokeWidth={u * 1.1} opacity=".5" />
          <circle cx={S[0][0] + 6} cy={S[0][1]} r={u * 0.3} fill="#6a5ae0" opacity=".8" />
          <path d={`M${B[0]}L${B[1]}Q${B[2][0] - u * 0.8} ${B[2][1] - u * 1.5} ${B[2][0] + u * 2.6} ${B[2][1] - u * 1.3}Q${B[3][0] + u * 1.6} ${B[3][1] - u * 1.3} ${B[0]}Z`} fill="#cbbcff" fillOpacity=".42" stroke="#fff" strokeOpacity=".55" strokeWidth={6} />
          <path d={`M${B[2][0] + u * 0.4} ${B[2][1] + u}Q${B[2][0] + u * 0.3} ${B[2][1] - u * 0.6} ${B[2][0] + u * 3} ${B[2][1] - u * 0.6}`} stroke="#fff" strokeWidth={9} opacity=".6" />
        </g>
      )}
      {line > 0 && <path d={joinP([...S, S[3]], line)} stroke="#ffe48a" strokeWidth={6} strokeDasharray="1 15" />}
      {S.map((p, i) => (
        <Dot key={i} t={t} x={p[0]} y={p[1]} r={11 * PLOUGH[i][3]} on={on(i)} seed={i + 2} />
      ))}
    </g>
  );
};

/* Orion, upright, in degrees from the middle star of the belt */
export const ORION: Record<string, [number, number, number, string]> = {
  Betelgeuse: [-4.95, -8.51, 1.15, '#ffb48a'],
  Bellatrix: [2.57, -7.63, 0.95, '#e6eeff'],
  Mintaka: [1.03, -0.93, 0.92, '#e6eeff'],
  Alnilam: [0, 0, 0.98, '#e6eeff'],
  Alnitak: [-1.13, 0.77, 0.95, '#e6eeff'],
  Saiph: [-2.66, 8.57, 0.92, '#e6eeff'],
  Rigel: [5.58, 6.89, 1.2, '#cfe2ff'],
  Meissa: [0, -11.16, 0.6, '#ffffff'],
};
/** body = how much of the drawn hunter shows, stars = how bright the eight stars are. wave turns his free arm; asleep closes his eyes */
export const Hunter: React.FC<{t: number; x: number; y: number; u?: number; a?: number; stars: number; line: number; body: number; wave?: number; mood?: Mood; asleep?: number; lx?: number; ly?: number; bow?: number}> = ({t, x, y, u = 30, a = -30, stars, line, body, wave = 0, mood = 'happy2', asleep = 0, lx = 0, ly = 0, bow = 0}) => {
  const o = (n: string) => [ORION[n][0] * u, ORION[n][1] * u] as P,
    p = (x: number, y: number) => `${(x * u).toFixed(1)} ${(y * u).toFixed(1)}`,
    w = u * 0.16;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round" strokeLinecap="round">
      {body > 0 && (
        <g opacity={body} stroke="#ffffff" strokeWidth={w} fill="#cfd8ff" fillOpacity=".5">
          <path d={`M${p(-1.4, 3)}L${p(-3.9, 8)}L${p(-3.9, 9.6)}H${(-0.6 * u).toFixed(1)}L${p(-1.4, 8)}L${p(1, 3.4)}Z`} />
          <path d={`M${p(1.4, 3)}L${p(4.4, 6.4)}L${p(4.4, 8)}H${(8 * u).toFixed(1)}Q${p(7.8, 6.6)} ${p(6.2, 5.9)}L${p(3.6, 2.4)}Z`} />
          {/* arm with the club */}
          <g transform={`rotate(${sn(t, 2.6) * 4 * (1 - asleep)} ${-5 * u} ${-8.5 * u})`}>
            <path d={`M${p(-7.7, -12.6)}L${p(-10.4, -19.2)}Q${p(-9.4, -21.4)} ${p(-7.4, -20.4)}L${p(-6.5, -13)}Z`} fill="#ffe1a8" fillOpacity=".7" />
            <path d={`M${p(-5.6, -7)}L${p(-8.6, -11.6)}Q${p(-8.4, -13.8)} ${p(-6.3, -13.2)}L${p(-3.4, -9.4)}Z`} />
          </g>
          {/* the arm that waves */}
          <g transform={`rotate(${wave} ${2.6 * u} ${-7.6 * u})`}>
            <path d={`M${p(2.2, -8.9)}Q${p(5.4, -9.4)} ${p(7.6, -11.8)}Q${p(9.6, -12.4)} ${p(9.2, -10.2)}Q${p(6.4, -6.6)} ${p(2.8, -6.2)}Z`} />
          </g>
          <path d={`M${p(-5.9, -8.6)}Q${p(-1.4, -10.6)} ${p(3.6, -8.4)}L${p(2.2, -0.9)}L${p(4.2, 3.4)}Q${p(1, 4.8)} ${p(-3, 4)}L${p(-2.2, 0.9)}Z`} />
          <path d={`M${p(-2.2, 0.7)}L${p(1.9, -1.7)}`} stroke="#ffe48a" strokeWidth={u * 0.9} opacity=".55" />
          <g transform={`translate(${-0.7 * u} ${-11.4 * u}) rotate(${bow * 24 + sn(t, 3.1) * 3}) scale(${u / 24})`}>
            <path d="M-34 -14Q-30 -62 4 -62Q40 -60 40 -14Q42 40 4 44Q-32 42 -34 -14Z" fill="#f3e9ff" fillOpacity=".85" />
            <path d="M-37 -20Q-34 -72 4 -72Q46 -70 43 -20Q4 -40 -37 -20Z" fill="#ffc93a" fillOpacity=".85" />
            <path d="M4 14Q-10 4 -30 20Q-14 30 4 21Q22 30 38 20Q18 4 4 14Z" fill="#7a5cff" fillOpacity=".95" strokeWidth={2.6} />
            <g stroke="none" fillOpacity="1">
              <g transform="translate(4 -6)">
                <Face t={t} r={60} mood={mood === 'happy2' ? 'calm' : mood} lx={lx} ly={ly} skin="#e6defc" ink={INKY} gap={0.26} shut={asleep} seed={4} />
              </g>
              <path d="M4 14Q-10 4 -30 20Q-14 30 4 21Q22 30 38 20Q18 4 4 14Z" fill="#7a5cff" />
              <path d="M-6 30Q4 38 14 30" stroke={INKY} strokeWidth={4} fill="none" />
            </g>
          </g>
        </g>
      )}
      {line > 0 && (
        <g fill="none" stroke="#ffe48a" strokeWidth={5} strokeDasharray="1 13">
          <path d={joinP(['Meissa', 'Betelgeuse', 'Alnitak', 'Saiph', 'Rigel', 'Mintaka', 'Bellatrix', 'Meissa'].map(o), line)} />
          {line > 3 && <path d={joinP(['Alnitak', 'Alnilam', 'Mintaka'].map(o), line - 3)} />}
          {line > 5 && <path d={joinP(['Betelgeuse', 'Bellatrix'].map(o), line - 5)} />}
        </g>
      )}
      {Object.keys(ORION).map((n, i) => (
        <Dot key={n} t={t} x={o(n)[0]} y={o(n)[1]} r={u * 0.34 * ORION[n][2]} on={stars} c={ORION[n][3]} seed={i + 20} />
      ))}
    </g>
  );
};

/* ---- the Sun: warm, enormous, and slightly sorry about it ---- */
export const Sun: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood; lx?: number; ly?: number; badge?: number; arms?: [number, number] | null; halo?: number; a?: number; blush?: number; sq?: number; shut?: number}> = ({t, x, y, r, mood = 'calm', lx = 0, ly = 0, badge = 0, arms = null, halo = 1, a = 0, blush = 0, sq = 0, shut = 0}) => {
  const hand = (d: number) => {
    const g = ((d < 0 ? arms![0] : arms![1]) * Math.PI) / 180;
    return [d * 96 + d * Math.cos(g) * 74, 18 - Math.sin(g) * 74] as P;
  };
  return (
    <g>
      <circle cx={x} cy={y} r={r * (2.9 + 0.08 * sn(t, 2.2))} fill="url(#qHalo)" opacity={halo} />
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r / 100) * (1 + sq)} ${(r / 100) * (1 - sq)})`} strokeLinejoin="round">
        <g transform={`rotate(${t * 5})`}>
          {[...Array(14)].map((_, i) => {
            const l = (i % 2 ? 132 : 146) + sn(t, 1.7, i * 0.37) * 5;
            return <path key={i} transform={`rotate(${(i * 360) / 14})`} d={`M-23 -90Q-19 -${l - 20} ${sn(t, 2.3, i * 0.2) * 5} -${l}Q19 -${l - 20} 23 -90Z`} fill={i % 2 ? '#ffb531' : '#ffd23a'} stroke="#e98a1c" strokeWidth={4} />;
          })}
        </g>
        {arms &&
          [-1, 1].map((d) => {
            const h = hand(d);
            return (
              <g key={d} strokeLinecap="round">
                <path d={`M${d * 84} 22Q${(d * 84 + h[0]) / 2} ${(22 + h[1]) / 2 + 14} ${h[0]} ${h[1]}`} stroke="#e98a1c" strokeWidth={21} fill="none" />
                <path d={`M${d * 84} 22Q${(d * 84 + h[0]) / 2} ${(22 + h[1]) / 2 + 14} ${h[0]} ${h[1]}`} stroke="#ffd23a" strokeWidth={13} fill="none" />
                <g transform={`translate(${h[0]} ${h[1]}) rotate(${-d * (d < 0 ? arms[0] : arms[1])}) scale(${d} 1)`} fill="#fff6d8" stroke="#e98a1c" strokeWidth={4}>
                  {[-1, 0, 1].map((i) => (
                    <rect key={i} x={6} y={i * 11 - 6} width={22} height={12} rx={6} transform={`rotate(${i * 14})`} />
                  ))}
                  <circle r={14} />
                  <rect x={-6} y={-25} width={12} height={20} rx={6} transform="rotate(-14)" />
                </g>
              </g>
            );
          })}
        <circle r={100} fill="url(#qSun)" stroke="#e98a1c" strokeWidth={5} />
        <path d="M70 -58A92 92 0 0 1 40 82" stroke="#ff9420" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".35" />
        <ellipse cx={-46} cy={-56} rx={20} ry={10} fill="#fff" opacity=".75" transform="rotate(-38 -46 -56)" />
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * 58} cy={20} rx={17} ry={11} fill="#ff6a4d" opacity={0.34 + blush * 0.4} />
        ))}
        <g transform="translate(0 -6)">
          <Face t={t} r={102} mood={mood} lx={lx} ly={ly} skin="#ffdc55" ink="#5a2a10" gap={0.3} seed={6} shut={shut} />
          {blush > 0 &&
            [-1, 1].map((d) => <path key={d} d={`M${d * 18} ${-40 - blush * 4}Q${d * 32} ${-46} ${d * 46} ${-34 + blush * 4}`} stroke="#5a2a10" strokeWidth={6} fill="none" strokeLinecap="round" opacity={blush} />)}
        </g>
        {badge > 0 && (
          <g transform={`translate(26 66) rotate(${-11 + sn(t, 2.1) * 2}) scale(${badge})`}>
            <rect x={-45} y={-21} width={90} height={42} rx={9} fill="#fff" stroke={INKY} strokeWidth={4.5} />
            <rect x={-45} y={-21} width={90} height={12} rx={6} fill="#5b6ee8" stroke={INKY} strokeWidth={4.5} />
            <Txt x={0} y={15} s={24} c={INKY}>
              STAR
            </Txt>
          </g>
        )}
      </g>
    </g>
  );
};

/* ---- the torch, always on ---- */
/** x,y = the middle of its handle; it points right, a = degrees down */
export const Torch: React.FC<{t: number; x: number; y: number; s?: number; a?: number; on?: number; mood?: Mood; lx?: number; ly?: number; glow?: number; face?: boolean; feet?: boolean}> = ({t, x, y, s = 1, a = 0, on = 1, mood = 'calm', lx = 0.8, ly = 0, glow = 1, face = true, feet}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INKY} strokeWidth={5}>
    {feet && [-62, 34].map((q) => <path key={q} d={`M${q} 30L${q - 11} 52H${q + 21}L${q + 10} 30Z`} fill="url(#qGold)" />)}
    <rect x={-122} y={-26} width={26} height={52} rx={9} fill="url(#qSteel)" />
    <rect x={-104} y={-35} width={174} height={70} rx={14} fill="url(#qTorch)" />
    <path d="M70 -35L118 -60V60L70 35Z" fill="url(#qSteel)" />
    <rect x={112} y={-66} width={26} height={132} rx={11} fill="url(#qSteel)" />
    <ellipse cx={138} cy={0} rx={13} ry={54} fill={on > 0 ? '#fffbe0' : '#a9c4d8'} />
    <rect x={-96} y={-27} width={156} height={9} rx={4} fill="#fff" opacity=".5" stroke="none" />
    {[-88, -76].map((q) => (
      <path key={q} d={`M${q} -20V20`} strokeWidth={4} opacity=".45" />
    ))}
    <rect x={-46} y={-49} width={44} height={17} rx={8} fill="#ff6f7d" transform={`translate(${on > 0 ? 14 : 0} 0)`} />
    {face && (
      <g transform="translate(12 2)" stroke="none">
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * 27} cy={11} rx={7} ry={5} fill="#ff8a8a" opacity=".7" />
        ))}
        <Face t={t} r={58} mood={mood} lx={lx} ly={ly} skin="#22b8ae" ink={INKY} seed={9} gap={0.3} />
      </g>
    )}
    {on > 0 && glow > 0 && <circle cx={138} r={150} fill="url(#qHalo)" stroke="none" opacity={glow} />}
  </g>
);
/** where the glass of the torch is */
export const glass = (x: number, y: number, s: number, a = 0): P => {
  const g = (a * Math.PI) / 180;
  return [x + Math.cos(g) * 140 * s, y + Math.sin(g) * 140 * s];
};
export const Beam: React.FC<{id: string; x: number; y: number; a: number; len: number; w0: number; w1: number; o: number; c?: string}> = ({id, x, y, a, len, w0, w1, o, c = '#fff0a0'}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <defs>
        <linearGradient id={'bm' + id} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={len} y2={0}>
          <stop offset="0" stopColor="#fffbe0" stopOpacity=".95" />
          <stop offset=".55" stopColor={c} stopOpacity=".6" />
          <stop offset="1" stopColor={c} stopOpacity=".12" />
        </linearGradient>
      </defs>
      <path d={`M0 ${-w0}L${len} ${-w1}Q${len + w1 * 0.5} 0 ${len} ${w1}L0 ${w0}Z`} fill={`url(#bm${id})`} />
    </g>
  );

/* ---- the cat, who has always known ---- */
export const Cat: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; ly?: number; tip?: number; flip?: boolean; paw?: number; mood?: 'wide' | 'calm' | 'nap'}> = ({t, x, y, s = 1, lx = 0, ly = 0, tip = 0, flip, paw = 0, mood = 'calm'}) => {
  const e = mood === 'wide' ? 1.2 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INKY} strokeWidth={4.6} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={1} rx={56} ry={7} fill="#3d3a86" opacity=".25" stroke="none" />
      {[INKY, '#7e8bbb'].map((c, i) => (
        <path key={i} d={`M38 -12Q${92 + sn(t, 2.4) * 10} -4 ${88 + sn(t, 2.4) * 16} -52Q${86 + sn(t, 2.4, 0.1) * 20} -76 ${104 + sn(t, 2.4, 0.15) * 20} -84`} fill="none" stroke={c} strokeWidth={i ? 13 : 22} />
      ))}
      <path d={`M-36 0Q-50 -58 -24 -98Q0 -${112 + sn(t, 3) * 2} 24 -98Q56 -56 44 0Z`} fill="url(#qCat)" />
      <path d="M-20 -88Q0 -74 20 -88Q22 -36 0 -28Q-22 -36 -20 -88Z" fill="#fff" stroke="none" opacity=".92" />
      <path d="M-16 0Q-18 -22 -14 -34M16 0Q18 -22 14 -34" fill="none" />
      <ellipse cx={-17} cy={-3} rx={16} ry={9} fill="#fff" />
      {paw > 0 ? <path d={`M14 -58Q${44 + paw * 8} ${-70 - paw * 20} ${46 + paw * 6} ${-104 - paw * 26 + sn(t, 0.5) * 5}`} fill="none" stroke="#fff" strokeWidth={17} /> : <ellipse cx={17} cy={-3} rx={16} ry={9} fill="#fff" />}
      <g transform={`translate(${tip * 4} -118) rotate(${tip + sn(t, 3.6) * 1.6})`}>
        <path d="M-46 -8L-44 -54L-16 -38H16L44 -54L46 -8Q48 38 0 40Q-48 38 -46 -8Z" fill="url(#qCat)" />
        <path d="M-37 -42L-24 -34L-37 -26ZM37 -42L24 -34L37 -26Z" fill="#ffb3c4" stroke="none" />
        <path d="M-6 -37v13M6 -37v13M0 -37v17" strokeWidth={4} stroke="#56639a" />
        <path d="M-24 14Q0 -10 24 14Q20 38 0 38Q-20 38 -24 14Z" fill="#fff" stroke="none" />
        {[-20, 20].map((d) =>
          mood === 'nap' ? (
            <path key={d} d={`M${d - 9} -1q9 8 18 0`} fill="none" />
          ) : (
            <g key={d}>
              <ellipse cx={d} cy={-2} rx={11 * e} ry={12.5 * e} fill="#eaffb0" strokeWidth={3.4} />
              <ellipse cx={d + lx * 4.6} cy={-2 + ly * 5} rx={5.4} ry={7.6} fill={INKY} stroke="none" />
              <circle cx={d + lx * 4.6 + 2} cy={-5 + ly * 5} r={2.1} fill="#fff" stroke="none" />
            </g>
          ),
        )}
        <path d="M-5 13h10l-5 6zM0 19q-5 8 -11 4M0 19q5 8 11 4" fill="#ff8fa3" strokeWidth={3} />
        <path d="M-30 16l-24 -4M-30 22l-23 5M30 16l24 -4M30 22l23 5" strokeWidth={2.4} opacity=".7" />
      </g>
      <path d="M-27 -86Q0 -72 27 -86" fill="none" stroke="#ff6f7d" strokeWidth={9} />
      <circle cy={-72} r={8} fill="url(#qGold)" strokeWidth={3} />
    </g>
  );
};

/* ---- small things ---- */
export const Plate: React.FC<{x: number; y: number; w?: number; a?: number}> = ({x, y, w = 130, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 130})`} stroke={INKY} strokeWidth={3.6} strokeLinejoin="round">
    <path d="M-128 -12Q-92 14 -46 16H46Q92 14 128 -12Z" fill="url(#qPlate)" />
    <ellipse cy={-12} rx={128} ry={15} fill="#fff" />
    <ellipse cy={-11} rx={86} ry={8} fill="none" stroke="#7a8cf0" strokeWidth={3.4} />
  </g>
);
/** a tower of plates standing on y; plate i arrives at when(i) */
export const Tower: React.FC<{t: number; x: number; y: number; n: number; w?: number; when?: (i: number) => number; sway?: number; mess?: boolean}> = ({t, x, y, n, w = 130, when, sway = 1, mess}) => (
  <g>
    <ellipse cx={x} cy={y + 4} rx={w * 0.8} ry={w * 0.09} fill="#3d3a86" opacity=".25" />
    {[...Array(n)].map((_, i) => {
      const a = when ? when(i) : -9;
      if (t < a - 0.22) return null;
      const f = 1 - pr(t, a - 0.22, a, (q) => q * q),
        h = i * w * 0.155,
        q = (i / Math.max(6, n)) ** 2;
      const X = x + (rnd(i * 3.3) - 0.5) * w * 0.16 + sn(t, 1.9, i * 0.02) * 26 * q * sway;
      return (
        <g key={i}>
          <Plate x={X} y={y - w * 0.11 - h - f * 520} w={w * (0.92 + rnd(i * 7) * 0.12)} a={sn(t, 1.9, i * 0.02) * 4 * q * sway + (rnd(i * 5) - 0.5) * 3} />
          {mess && f === 0 && i % 3 === 0 && <ellipse cx={X + w * (rnd(i) - 0.5)} cy={y - w * 0.16 - h} rx={w * 0.12} ry={w * 0.035} fill="#ff8a3c" stroke={INKY} strokeWidth={2} />}
        </g>
      );
    })}
  </g>
);
export const Clock: React.FC<{t: number; x: number; y: number; r?: number; h: number; ring?: string}> = ({x, y, r = 80, h, ring = '#7a5cff'}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`} stroke={INKY} strokeWidth={6}>
    <circle r={112} fill={ring} />
    <circle r={92} fill="#fffdf4" />
    <g stroke="none" fill={INKY}>
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-4} y={-84} width={8} height={i % 3 ? 11 : 20} rx={3} transform={`rotate(${i * 30})`} />
      ))}
    </g>
    <rect x={-7} y={-52} width={14} height={60} rx={7} fill={INKY} stroke="none" transform={`rotate(${h * 30})`} />
    <rect x={-5} y={-76} width={10} height={86} rx={5} fill="#ff6f7d" stroke="none" transform={`rotate(${h * 360})`} />
    <circle r={9} fill={INKY} stroke="none" />
  </g>
);
export const Glassful: React.FC<{t: number; x: number; y: number; s?: number; fill: number}> = ({t, x, y, s = 1, fill}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {fill > 0 && <circle cy={-40} r={70 + fill * 90} fill="url(#qHalo)" opacity={fill} />}
    <clipPath id="gls">
      <path d="M-30 -84H30L24 -4H-24Z" />
    </clipPath>
    <path d="M-30 -84H30L24 -4H-24Z" fill="#dff0ff" fillOpacity=".5" />
    <g clipPath="url(#gls)">
      <rect x={-34} y={-6 - 66 * fill} width={68} height={80} fill="#ffe27a" />
      {fill > 0.1 && [...Array(7)].map((_, i) => <Spark key={i} x={-20 + rnd(i) * 40} y={-6 - rnd(i * 3) * 60 * fill} r={7 + 4 * sn(t, 0.8, i * 0.2)} c="#fff" />)}
    </g>
    <path d="M-30 -84H30L24 -4H-24Z" fill="none" stroke={INKY} strokeWidth={5} />
    <path d="M-19 -72L-15 -20" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity=".9" />
  </g>
);
export const Birds: React.FC<{t: number; x: number; y: number; n?: number; v?: number; s?: number; c?: string; span?: number}> = ({t, x, y, n = 5, v = 70, s = 1, c = '#4a5fa8', span = 2500}) => (
  <g stroke={c} strokeWidth={5 * s} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[...Array(n)].map((_, i) => {
      const X = ((((x + t * v - Math.abs(i - (n - 1) / 2) * 60 * s) % span) + span) % span) - 200,
        Y = y + (i - (n - 1) / 2) * 34 * s + sn(t, 3, i * 0.1) * 8,
        f = sn(t, 0.62, i * 0.13) * 15 * s;
      return <path key={i} d={`M${X - 25 * s} ${Y - f}Q${X - 9 * s} ${Y - 9 * s} ${X} ${Y}Q${X + 9 * s} ${Y - 9 * s} ${X + 25 * s} ${Y - f}`} />;
    })}
  </g>
);
export const Petals: React.FC<{t: number; n?: number; o?: number; c?: string}> = ({t, n = 12, o = 0.9, c = '#c58af0'}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const v = 50 + rnd(i) * 60,
        X = ((rnd(i * 3) * 2100 + t * v) % 2100) - 60,
        Y = ((rnd(i * 7) * 1100 + t * (26 + rnd(i) * 24)) % 1140) - 20 + sn(t, 2.6, rnd(i)) * 26;
      return <ellipse key={i} rx={12} ry={6.5} fill={i % 3 ? c : '#ff9ac4'} transform={`translate(${X} ${Y}) rotate(${t * 70 * (rnd(i) - 0.3) + i * 50})`} />;
    })}
  </g>
);
const BANDS = [0, 1, 2].map((k) =>
  [...Array([260, 170, 60][k])]
    .map((_, i) => {
      const q = rnd(i * 1.3 + k * 9) * 2600 - 1300,
        w = (rnd(i * 2.7 + k) + rnd(i * 4.1 + k) + rnd(i * 5.3 + k) - 1.5) * 190;
      return `M${q.toFixed(0)} ${w.toFixed(0)}h.01`;
    })
    .join(''),
);
/** the Milky Way as a pale band, lying along x */
export const MilkyBand: React.FC<{t: number; o: number}> = ({t, o}) => (
  <g opacity={o}>
    {[...Array(19)].map((_, i) => (
      <ellipse key={i} cx={-1260 + i * 140} cy={(rnd(i * 3) - 0.5) * 60} rx={250} ry={120 + 60 * rnd(i) + (i > 7 && i < 13 ? 50 : 0)} fill={i % 4 === 1 ? 'url(#qRose)' : 'url(#qLilac)'} opacity={0.42} />
    ))}
    {[...Array(12)].map((_, i) => (
      <ellipse key={i} cx={-1050 + i * 190} cy={(rnd(i * 5) - 0.5) * 50 + 8} rx={170} ry={26 + rnd(i) * 16} fill="url(#qDust)" transform={`rotate(${(rnd(i) - 0.5) * 14} ${-1050 + i * 190} 0)`} />
    ))}
    <g stroke="#fff" strokeLinecap="round" fill="none">
      {BANDS.map((d, i) => (
        <path key={i} d={d} strokeWidth={[3, 4.6, 7.5][i]} opacity={0.75 + 0.2 * sn(t, 1.6 + i * 0.5, i * 0.3)} />
      ))}
    </g>
  </g>
);
const arm = (k: number, q: number) => {
  // a point on spiral arm k; q runs from the middle (0) to the rim (1)
  const g = k * Math.PI + q * 5.2,
    r = 90 + q * 640;
  return [Math.cos(g) * r, Math.sin(g) * r] as P;
};
const SPIRAL = [0, 1, 2].map((s) =>
  [...Array([520, 260, 90][s])]
    .map((_, i) => {
      const q = Math.sqrt(rnd(i * 1.9 + s * 7)),
        [x, y] = arm(i % 2, q),
        j = 50 + q * 70;
      return `M${(x + (rnd(i * 3.1 + s) + rnd(i * 6.1 + s) - 1) * j).toFixed(0)} ${(y + (rnd(i * 4.3 + s) + rnd(i * 7.7 + s) - 1) * j).toFixed(0)}h.01`;
    })
    .join(''),
);
/** where our Sun sits in the disc: a bit more than half way out, on the near side */
export const HOME = arm(1, 0.5);
export const Galaxy: React.FC<{t: number; x: number; y: number; s: number; flat?: number; turn: number; children?: any}> = ({t, x, y, s, flat = 0.46, turn, children}) => (
  <g transform={`translate(${x} ${y}) rotate(-12) scale(${s} ${s * flat}) rotate(${turn})`}>
    <circle r={900} fill="url(#qLilac)" opacity=".55" />
    {[0, 1].map((k) =>
      [...Array(15)].map((_, i) => {
        const [px, py] = arm(k, i / 14);
        return <circle key={k + '_' + i} cx={px} cy={py} r={120 + i * 7} fill={i % 4 === 2 ? 'url(#qRose)' : 'url(#qLilac)'} opacity={0.62 - i * 0.022} />;
      }),
    )}
    <circle r={330} fill="url(#qHalo)" />
    <circle r={170} fill="url(#qHalo)" />
    <g stroke="#fff" strokeLinecap="round" fill="none">
      {SPIRAL.map((d, i) => (
        <path key={i} d={d} strokeWidth={[4, 6, 10][i]} opacity={0.8 + 0.18 * sn(t, 1.5 + i * 0.4, i * 0.3)} />
      ))}
    </g>
    {children}
  </g>
);
/** a planet. The bright side always faces the Sun: sun = direction to the Sun in degrees */
export const World: React.FC<{x: number; y: number; r: number; c: string; c2: string; sun: number; kind?: 'earth' | 'cloud' | 'band'; id: string; ring?: boolean}> = ({x, y, r, c, c2, sun, kind, id, ring}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
    <clipPath id={'wo' + id}>
      <circle r={100} />
    </clipPath>
    {ring && <path d="M-88 -18A170 44 -14 1 0 92 -44" fill="none" stroke="#ffe3b0" strokeWidth={17} />}
    <circle r={100} fill={c} stroke={INKY} strokeWidth={5} />
    <g clipPath={`url(#wo${id})`}>
      {kind === 'earth' && <path d="M-70 -70Q-20 -90 0 -56Q-10 -20 -44 -10Q-60 20 -84 -4ZM10 0Q56 -20 76 14Q64 66 26 76Q2 40 10 0ZM20 -84Q56 -76 66 -50Q40 -36 20 -52Z" fill="#6fd08c" stroke="#2c7a58" strokeWidth={4} />}
      {(kind === 'cloud' || kind === 'band') && [-56, -18, 22, 60].map((q, i) => <path key={q} d={`M-110 ${q}Q-40 ${q - 18 + i * 6} 10 ${q + 4}T110 ${q - 6}`} stroke={i % 2 ? '#fff' : c2} strokeWidth={kind === 'band' ? 18 : 13} fill="none" opacity=".6" />)}
      <g transform={`rotate(${sun})`}>
        <path d="M0 -104A104 104 0 0 0 0 104Q-16 60 -16 0Q-16 -60 0 -104Z" fill="#2a2468" opacity=".72" />
        <ellipse cx={58} rx={24} ry={52} fill="#fff" opacity=".5" />
      </g>
    </g>
    {ring && <path d="M-88 -18A170 44 -14 0 0 92 -44" fill="none" stroke="#ffe3b0" strokeWidth={17} />}
  </g>
);
export const Bubble: React.FC<{t: number; x: number; y: number; r: number; seed?: number}> = ({t, x, y, r, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 50}) rotate(${sn(t, 2.4, seed) * 8})`}>
    <circle r={50} fill="#dff4ff" fillOpacity=".38" stroke="#ffffff" strokeWidth={4} />
    <path d="M-34 14A38 38 0 0 0 20 34" stroke="#ff9fd0" strokeWidth={5} fill="none" strokeLinecap="round" opacity=".7" />
    <path d="M34 -14A38 38 0 0 1 14 36" stroke="#7ac0ff" strokeWidth={5} fill="none" strokeLinecap="round" opacity=".7" />
    <ellipse cx={-20} cy={-24} rx={11} ry={6} fill="#fff" transform="rotate(-40 -20 -24)" />
    <Spark x={2} y={2} r={24 + 4 * sn(t, 0.9, seed)} c="#ffd23a" />
    <Spark x={2} y={2} r={12} c="#fffbe0" />
  </g>
);
/** a straw sun hat; x,y = the middle of its brim */
export const Hat: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#7a4a12" strokeWidth={5} strokeLinejoin="round">
    <path d="M-78 -8Q-74 -96 0 -98Q74 -96 78 -8Z" fill="#ffdf8e" />
    <path d="M-52 -78Q0 -60 52 -78M-70 -52Q0 -34 70 -52" fill="none" strokeWidth={3} opacity=".5" />
    <path d="M-79 -14Q0 12 79 -14L77 -40Q0 -16 -77 -40Z" fill="#7a5cff" />
    <path d="M-168 6Q-150 -20 -78 -14Q0 8 78 -14Q150 -20 168 6Q90 44 0 44Q-90 44 -168 6Z" fill="#ffe7a4" />
    <path d="M-130 10Q0 48 130 10M-100 0Q0 30 100 0" fill="none" strokeWidth={3} opacity=".45" />
  </g>
);

/* ---- two hands shake on it. The mother's comes from the left, the boy's from the right ---- */
export const Shake: React.FC<{t: number; x: number; y: number; s?: number; gap?: number}> = ({x, y, s = 1, gap = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <g transform={`translate(${-gap} 0)`}>
      <path d="M-1300 214L-300 -66L-262 96L-1260 560Z" fill="#f6917a" />
      <path d="M-1290 244L-306 -32" stroke="#ffc0a8" strokeWidth={22} fill="none" />
      <path d="M-300 -52L-150 -84Q-70 -96 10 -70L40 60Q-60 96 -140 74L-266 84Z" fill="#d8996a" />
      <path d="M-286 -34L-150 -62" stroke="#f0bb90" strokeWidth={16} fill="none" />
    </g>
    <g transform={`translate(${gap} 0)`}>
      <path d="M1300 224L296 -70L262 92L1260 570Z" fill="#f2b03a" />
      <path d="M1290 254L300 -38" stroke="#ffd98a" strokeWidth={22} fill="none" />
      <path d="M298 -54L150 -92Q60 -110 -44 -66Q-96 -40 -92 8Q-88 52 -36 66Q60 92 140 76L266 84Z" fill="#dd9f70" />
      <path d="M286 -36L150 -70" stroke="#f3c39a" strokeWidth={16} fill="none" />
      <path d="M-80 -24Q-40 -14 10 -22M-88 6Q-44 14 6 6" fill="none" strokeWidth={5} opacity=".6" />
    </g>
    <g transform={`translate(${-gap} 0)`} fill="#d8996a">
      {/* her fingers come round the lower edge of his hand */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={-6 + i * 42} y={34 - i * 2} width={40} height={64 - i * 5} rx={20} transform={`rotate(${-14 + i * 5} ${i * 42} 60)`} />
      ))}
      {/* and her thumb over the top */}
      <path d="M-150 -84Q-110 -132 -50 -118Q30 -104 56 -74Q66 -52 38 -50Q-20 -62 -70 -52Z" />
      <path d="M22 -80Q40 -78 48 -66" stroke="#f7d9c0" strokeWidth={9} fill="none" />
    </g>
  </g>
);

/* ---- the places ---- */
/** the terrace at lunchtime. dim turns the blue daylight off without moving anything else; stars = how much of the stars is seen */
export const Terrace: React.FC<{t: number; v: View; dim?: number; stars?: number; sky?: any; birds?: boolean; clouds?: number; blur?: boolean; children?: any}> = ({t, v, dim = 0, stars = 0, sky, birds = true, clouds = 0.75, blur, children}) => (
  <g>
    <Place id={blur ? 'terrace_blur' : 'terrace'} v={v} d={1}>
      <defs>
        <clipPath id="cTer">
          <path d={TERRACE_SKY} />
        </clipPath>
      </defs>
      <g clipPath="url(#cTer)">
        {dim > 0 && <rect x={-100} y={-60} width={2120} height={740} fill="url(#qNight)" opacity={dim * 0.94} />}
        <Field t={t} on={stars} />
        <Clouds t={t} y={250} n={4} c="#ffffff" o={clouds * (1 - dim)} v={16} s={0.62} />
        {sky}
        {birds && <Birds t={t} x={500} y={330} n={5} s={0.8} c="#5a74b8" />}
      </g>
      {children}
    </Place>
  </g>
);
/** the lawn in the evening. dark = how far the evening has gone */
export const Lawn: React.FC<{t: number; v: View; dark?: number; sky?: any; children?: any; front?: any}> = ({t, v, dark = 0, sky, children, front}) => (
  <Place id="dusklawn" v={v} d={1}>
    <defs>
      <clipPath id="cDus">
        <path d={DUSKLAWN_SKY} />
      </clipPath>
      <linearGradient id="gDus" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#4a4fd0" />
        <stop offset=".62" stopColor="#8a78e8" />
        <stop offset="1" stopColor="#ffb7b0" />
      </linearGradient>
    </defs>
    {dark > 0 && <rect x={-100} y={-60} width={2120} height={1200} fill="#7a7ae8" opacity={dark * 0.55} style={{mixBlendMode: 'multiply'}} />}
    <g clipPath="url(#cDus)">
      {dark > 0 && <rect x={-100} y={-60} width={2120} height={760} fill="url(#gDus)" opacity={dark * 0.85} />}
      {sky}
    </g>
    {children}
    {front}
  </Place>
);
/** the ridge at night, glowing. The painted faint stars stay; every named star is drawn */
export const Ridge: React.FC<{t: number; v: View; stars?: number; sky?: any; lift?: number; children?: any}> = ({t, v, stars = 1, sky, lift = 1, children}) => (
  <Place id="starridge" v={v} d={1}>
    <defs>
      <clipPath id="cRid">
        <path d={STARRIDGE_SKY} />
      </clipPath>
      <linearGradient id="gRid" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#3f4ee0" stopOpacity=".62" />
        <stop offset=".62" stopColor="#8a70ff" stopOpacity=".62" />
        <stop offset=".78" stopColor="#ff9ad0" stopOpacity=".42" />
        <stop offset="1" stopColor="#b9a4ff" stopOpacity=".42" />
      </linearGradient>
    </defs>
    <rect x={-100} y={-60} width={2120} height={1200} fill="url(#gRid)" opacity={lift} style={{mixBlendMode: 'screen'}} />
    <g clipPath="url(#cRid)">
      <Field t={t} on={stars * 0.85} />
      {sky}
    </g>
    {children}
  </Place>
);
/** deep space, lifted to a clear bright blue */
export const Space: React.FC<{t: number; v: View; d?: number; children?: any}> = ({t, v, d = 1, children}) => (
  <g>
    <Place id="starsea" v={v} d={d} />
    <defs>
      <radialGradient id="gSpa" cx=".5" cy=".42" r=".75">
        <stop offset="0" stopColor="#8f9bff" stopOpacity=".72" />
        <stop offset="1" stopColor="#5a62f0" stopOpacity=".42" />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#gSpa)" style={{mixBlendMode: 'screen'}} />
    {children}
    <Motes t={t} n={34} c="#ffffff" o={0.7} r={3.4} vx={8} vy={-6} />
  </g>
);
/** a point pinned to a place drawn with d = 1, on the screen */
export const pin = (v: View, x: number, y: number): P => {
  const z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z,
    cx = 960 + cl(v.cx - 960, -X, X),
    cy = 540 + cl(v.cy - 540, -Y, Y);
  return [960 + (x - cx) * z, 540 + (y - cy) * z];
};
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffd23a'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 6} />}
    </g>
  );
