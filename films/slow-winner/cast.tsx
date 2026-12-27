// The cast, props and sets of this film. The people and the places are painted (pictures.json); bicycles, legs, cake, duck and clocks are drawn here so they can act.
import React from 'react';
import {Eye, KFace, Layer, Pic, Place, Shimmer, Spark, Txt as KTxt, back, blink, cl, eio, fly, fontFamily, kf, mix, pr, rnd, sn, type Mood, type P, type View} from '@kit';
import art from '@film/data/art.json';

export const OUT = '#101a30', // the dark outline of the painted people
  NAVY = '#17305a',
  HIS = '#2b6fd6',
  HERS = '#e4343f',
  CREAM = '#fff8e8',
  SUN = '#ffc42e';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** lettering never takes over the outline of the thing it is written on */
export const Txt: typeof KTxt = (p) => (
  <g stroke="none">
    <KTxt {...p} />
  </g>
);

/* ---- THE TIMETABLE. Every clock, signpost, map and dot in the film asks these two functions. Minutes in, kilometres out. ---- */
export const heAt = (m: number) => kf(m, [[0, 0], [5, 2], [10, 2], [15, 4], [25, 4], [27.5, 5], [37.5, 5], [40, 6]], lin);
export const sheAt = (m: number) => cl(m, 0, 30) / 5;
/** his three stops, in minutes: hair, ice cream, duck */
export const STOPS: [number, number][] = [[5, 10], [15, 25], [27.5, 37.5]];
/** along the river one kilometre is always this many pixels: exactly the distance between two trees */
export const KM = 780;

/* ---- camera ---- */
const LIM = (v: View, free: boolean): View => {
  const z = Math.max(1.03, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: free ? v.cx : 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y), r: 0};
};
/** a camera path that never leaves the painting, so that drawn things stay nailed to it */
export const cam = (t: number, stops: [number, number, number, number][], drift = 0.7) => LIM(fly(t, stops, drift), false);
/** the same for the endless river road */
export const roadCam = (t: number, stops: [number, number, number, number][], drift = 0.7) => LIM(fly(t, stops, drift), true);
export const fix = (v: View, free = false) => LIM(v, free);

/** colours that shade the drawn things; one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="qSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#c3d0dc" />
      <stop offset="1" stopColor="#8a9bb0" />
    </linearGradient>
    <linearGradient id="qGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0a8" />
      <stop offset=".5" stopColor="#ffc93c" />
      <stop offset="1" stopColor="#e08a12" />
    </linearGradient>
    <linearGradient id="qCream" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".55" stopColor="#fff6e2" />
      <stop offset="1" stopColor="#ecd6bd" />
    </linearGradient>
    <linearGradient id="qRed" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff7a78" />
      <stop offset=".45" stopColor="#ea3d47" />
      <stop offset="1" stopColor="#b81f35" />
    </linearGradient>
    <linearGradient id="qBlue" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#79b8ff" />
      <stop offset=".45" stopColor="#2f78de" />
      <stop offset="1" stopColor="#1b4ea3" />
    </linearGradient>
    <radialGradient id="qCherry" cx=".34" cy=".28" r=".85">
      <stop offset="0" stopColor="#ff9a94" />
      <stop offset=".4" stopColor="#ea2f40" />
      <stop offset="1" stopColor="#9c1230" />
    </radialGradient>
    <radialGradient id="qDuck" cx=".42" cy=".25" r=".95">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#fbf8f2" />
      <stop offset="1" stopColor="#c9c3e6" />
    </radialGradient>
    <radialGradient id="qDial" cx=".42" cy=".36" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#eef1fb" />
    </radialGradient>
    <linearGradient id="qWicker" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f3cd8b" />
      <stop offset="1" stopColor="#c98f48" />
    </linearGradient>
    <linearGradient id="qPost" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#ccd5e6" />
    </linearGradient>
    <linearGradient id="qCone" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffd592" />
      <stop offset="1" stopColor="#d58f3f" />
    </linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="7" />
    </filter>
  </defs>
);

/* ---- people ---- */
export type Feel = 'calm' | 'happy' | 'grin' | 'laugh' | 'shock' | 'sly' | 'bliss' | 'worry' | 'keen';
type PoseId = 'boyride' | 'boywave' | 'girlride' | 'boyhair' | 'boylick' | 'boytalk' | 'boyshock' | 'girlserve';
const SKIN = '#d18d5c';
type Head = {eye: P; mouth: P; d: 1 | -1; tilt?: number} | {c: P; g: number; k: number; tilt?: number};
/** at = the pixel of the picture that is put on x, y: the feet of people who stand, the hip of people who ride */
const POSE: Record<PoseId, {at: P; head: Head; feet?: number}> = {
  boyride: {at: [165, 745], head: {eye: [698, 250], mouth: [703, 327], d: 1, tilt: 6}},
  boywave: {at: [170, 838], head: {eye: [508, 222], mouth: [526, 305], d: 1}},
  girlride: {at: [175, 797], head: {eye: [474, 219], mouth: [494, 297], d: 1}},
  boyhair: {at: [300, 1306], head: {c: [288, 190], g: 34, k: 1.12}, feet: 200},
  boylick: {at: [390, 1290], head: {eye: [484, 178], mouth: [515, 240], d: 1}, feet: 330},
  boytalk: {at: [520, 1030], head: {eye: [434, 192], mouth: [415, 262], d: -1}, feet: 290},
  boyshock: {at: [412, 1304], head: {c: [411, 186], g: 38, k: 1.2}, feet: 210},
  girlserve: {at: [430, 1270], head: {c: [398, 170], g: 35, k: 1.12}, feet: 200},
};
const FRONT: Record<Feel, Mood> = {calm: 'calm', happy: 'happy2', grin: 'happy2', laugh: 'laugh', shock: 'shock', sly: 'sly', bliss: 'happy', worry: 'worry', keen: 'calm'};
/** a face seen exactly from the side: one eye, one brow, and a mouth that begins at the edge of the face */
const SideFace: React.FC<{t: number; h: {eye: P; mouth: P; d: 1 | -1; tilt?: number}; feel: Feel; lx: number; ly: number; girl?: boolean; seed: number}> = ({t, h, feel, lx, ly, girl, seed}) => {
  const {eye, mouth, d} = h,
    shut = feel === 'laugh' || feel === 'bliss' ? 1 : blink(t, seed),
    sh = feel === 'shock',
    brow = {calm: [0.62, -4], happy: [0.75, -8], grin: [0.8, -10], laugh: [0.8, -8], shock: [0.95, -4], sly: [0.4, 12], bliss: [0.7, -10], worry: [0.65, -20], keen: [0.35, 16]}[feel];
  const ink = '#6b1f2c';
  return (
    <g>
      <ellipse cx={mouth[0] - d * 44} cy={mouth[1] - 24} rx={19} ry={12} fill="#f0584a" opacity=".32" />
      <g transform={`translate(${eye[0]} ${eye[1]}) rotate(${(h.tilt || 0) * d})`}>
        <Eye x={0} y={0} r={sh ? 17 : 15} ry={sh ? 25 : 21} lx={lx * d} ly={ly} p={sh ? 0.42 : 0.64} skin={SKIN} closed={shut} happy={feel === 'laugh'} lid={feel === 'sly' ? 0.4 : feel === 'keen' ? 0.2 : 0} bc="#141a2c" brow={null} line="#141a2c" />
        {girl && shut < 0.9 && <path d={`M${d * 8} -19l${d * 11} -8M${d * 13} -12l${d * 11} -4`} stroke="#141a2c" strokeWidth={5} strokeLinecap="round" />}
        <path d={`M${-d * 17} ${-21 - brow[0] * 17}Q0 ${-31 - brow[0] * 17} ${d * 17} ${-21 - brow[0] * 17}`} transform={`rotate(${brow[1] * d} 0 -34)`} stroke="#141a2c" strokeWidth={girl ? 7 : 10} fill="none" strokeLinecap="round" />
      </g>
      <g transform={`translate(${mouth[0]} ${mouth[1]}) scale(${d} 1)`} strokeLinecap="round" strokeLinejoin="round">
        {feel === 'grin' || feel === 'laugh' ? (
          <g>
            <path d="M2 -7Q-20 0 -44 -14Q-42 18 -16 20Q0 18 2 -7Z" fill="#7a1530" stroke={ink} strokeWidth={4} />
            <path d="M0 -6Q-20 1 -41 -12Q-41 -4 -39 0Q-20 9 -1 3Z" fill="#fff" />
          </g>
        ) : sh ? (
          <ellipse cx={-12} cy={6} rx={11} ry={16} fill="#7a1530" />
        ) : (
          <path d={feel === 'worry' ? 'M0 8Q-16 -8 -34 6' : feel === 'keen' ? 'M0 2L-30 -2' : feel === 'sly' ? 'M0 2Q-18 14 -42 -10' : 'M0 -2Q-14 16 -38 -4'} stroke={ink} strokeWidth={6} fill="none" />
        )}
      </g>
    </g>
  );
};
// the riding pictures come with a bit of thigh; it is cut away here because the legs are drawn below
const KEEP: Partial<Record<PoseId, string>> = {
  boyride: 'M-9 -9H950V840H575V728L480 684L303 622L296 640L300 840H-9Z',
  boywave: 'M-9 -9H700L692 185L600 322L549 330V446L650 474H900V910H560V838L480 800L300 740V910H-9Z',
  girlride: 'M-9 -9H830V880H600V812L520 790L470 822L318 734L312 760V880H-9Z',
};
export const Pose: React.FC<{t: number; id: PoseId; x: number; y: number; s: number; feel?: Feel; lx?: number; ly?: number; flip?: boolean; a?: number; wave?: number; behind?: any; children?: any; shadow?: boolean; sq?: number}> = ({
  t, id, x, y, s, feel = 'calm', lx = 0.4, ly = 0, flip, a = 0, wave = 0, behind, children, shadow = true, sq = 0,
}) => {
  const p = POSE[id],
    [w] = (art as any)[id] as [number, number],
    girl = id.startsWith('girl'),
    k = 1 + sn(t, 2.7) * 0.004 - sq * 0.08,
    side = 'eye' in p.head;
  return (
    <g>
      {p.feet && shadow && <ellipse cx={x} cy={y} rx={p.feet * s * 1.15} ry={p.feet * s * 0.14} fill="#3b3d6b" opacity=".26" />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -s : s) * (1 + sq * 0.07)} ${s * k}) translate(${-p.at[0]} ${-p.at[1]})`}>
        {behind}
        {id === 'boywave' && (
          <g transform={`rotate(${wave} 560 392)`}>
            <clipPath id="kWaveArm">
              <path d="M549 330L600 322L692 185L700 -9H900V300L650 470L549 450Z" />
            </clipPath>
            <g clipPath="url(#kWaveArm)">
              <Pic id={id} x={0} y={0} w={w} />
            </g>
          </g>
        )}
        {KEEP[id] ? (
          <>
            <clipPath id={'k' + id}>
              <path d={KEEP[id]} />
            </clipPath>
            <g clipPath={`url(#k${id})`}>
              <Pic id={id} x={0} y={0} w={w} />
            </g>
          </>
        ) : (
          <Pic id={id} x={0} y={0} w={w} />
        )}
        {side ? (
          <SideFace t={t} h={p.head as any} feel={feel} lx={lx} ly={ly} girl={girl} seed={girl ? 0.8 : 0.3} />
        ) : (
          <g transform={`translate(${(p.head as any).c[0]} ${(p.head as any).c[1]}) scale(${(p.head as any).k})`}>
            <KFace t={t} cx={0} cy={0} g={(p.head as any).g / (p.head as any).k} mood={FRONT[feel]} lx={lx * (flip ? -1 : 1)} ly={ly} skin={SKIN} bc="#141a2c" mc={girl ? '#a3283a' : '#7c2f33'} seed={girl ? 0.8 : 0.3} />
            {girl && FRONT[feel] !== 'laugh' && FRONT[feel] !== 'happy' && <path d="M-46 -14l-9 -7M46 -14l9 -7" stroke="#141a2c" strokeWidth={4} strokeLinecap="round" />}
          </g>
        )}
        {children}
      </g>
    </g>
  );
};

/* ---- the bicycles. Drawn in units of the riding pictures; the ground is y = 0 and the pedals are at x = 350 ---- */
const R = 250,
  RW: P = [0, -R],
  BB: P = [350, -238],
  HIP: P = [200, -745],
  CRANK = 98;
const BK = {
  boy: {FW: [905, -R] as P, top: [772, -704] as P, low: [806, -560] as P, gear: 2.7, body: 'url(#qBlue)', hi: '#cfe6ff', c: '#2f78de', d: '#1b4ea3'},
  girl: {FW: [890, -R] as P, top: [742, -748] as P, low: [782, -560] as P, gear: 2.1, body: 'url(#qCream)', hi: '#ffffff', c: '#fff3dc', d: '#d9bf9c'},
};
/** a limb: two circles and the skin between them */
const cap = (a: P, b: P, ra: number, rb: number) => {
  const g = Math.atan2(b[1] - a[1], b[0] - a[0]),
    n: P = [-Math.sin(g), Math.cos(g)];
  return `M${a[0] + n[0] * ra} ${a[1] + n[1] * ra}L${b[0] + n[0] * rb} ${b[1] + n[1] * rb}A${rb} ${rb} 0 0 0 ${b[0] - n[0] * rb} ${b[1] - n[1] * rb}L${a[0] - n[0] * ra} ${a[1] - n[1] * ra}A${ra} ${ra} 0 0 0 ${a[0] + n[0] * ra} ${a[1] + n[1] * ra}Z`;
};
const lerp = (a: P, b: P, k: number): P => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
const Leg: React.FC<{who: 'boy' | 'girl'; near: boolean; foot: P; a: number}> = ({who, near, foot, a}) => {
  // hip and ankle are given, the knee is found: two bones of 300 and 290
  const ank: P = [foot[0] - 30, foot[1] - 66],
    A = 302,
    B = 292,
    dx = ank[0] - HIP[0],
    dy = ank[1] - HIP[1],
    d = Math.min(Math.hypot(dx, dy), A + B - 1),
    g = Math.atan2(dy, dx) - Math.acos((d * d + A * A - B * B) / (2 * d * A)),
    kn: P = [HIP[0] + Math.cos(g) * A, HIP[1] + Math.sin(g) * A];
  const boy = who === 'boy',
    skin = boy ? (near ? '#d18d5c' : '#b06d49') : near ? '#fdfdff' : '#ccd6ea',
    dim = boy ? '#b06d49' : '#cdd7ec',
    cloth = boy ? (near ? '#223f66' : '#192c4e') : near ? '#ec474d' : '#c02f40',
    len = boy ? 0.84 : 0.66,
    hem = lerp(HIP, kn, len),
    r0 = 84,
    r1 = boy ? 66 : 74,
    n: P = [-Math.sin(g), Math.cos(g)],
    at = (f: number, side: number): string => {
      const c = lerp(HIP, hem, f),
        r = mix(r0, r1, f);
      return `${c[0] + side * n[0] * r} ${c[1] + side * n[1] * r}`;
    };
  const flesh = [cap(lerp(HIP, kn, 0.55), kn, 58, 50), cap(kn, ank, 50, boy ? 33 : 36)];
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g fill={OUT} stroke={OUT} strokeWidth={14}>
        {flesh.map((q, i) => (
          <path key={i} d={q} />
        ))}
      </g>
      {flesh.map((q, i) => (
        <path key={i} d={q} fill={skin} />
      ))}
      {near && <path d={`M${kn[0] - 22} ${kn[1] + 24}L${ank[0] - 14} ${ank[1]}`} stroke={dim} strokeWidth={18} opacity=".55" />}
      {!boy && <path d={`M${ank[0] - 32} ${ank[1] + 4}L${ank[0] + 30} ${ank[1] + 8}`} stroke="#d18d5c" strokeWidth={26} />}
      <g transform={`translate(${foot[0]} ${foot[1]}) rotate(${a})`} stroke={OUT} strokeWidth={7}>
        <path d="M-72 -6V-52Q-66 -78 -40 -74Q-22 -70 -2 -58Q22 -40 62 -34Q86 -28 84 -4Z" fill={near ? '#ffffff' : '#d5ddec'} />
        <path d="M-70 -17H82" stroke="#6f7fa0" strokeWidth={6} />
        <path d="M-6 -52L10 -62M14 -42L30 -51" stroke="#6f7fa0" strokeWidth={6} />
      </g>
      <path d={cap(HIP, hem, r0, r1)} fill={cloth} />
      <path d={`M${at(0.42, -1)}L${at(1, -1)}L${at(1, 1)}L${at(boy ? 0.24 : 0.2, 1)}`} fill="none" stroke={OUT} strokeWidth={8} />
      <path d={cap(lerp(HIP, hem, 0.5), hem, mix(r0, r1, 0.5) - 3, r1 - 4)} fill={cloth} />
      {near && <path d={`M${lerp(HIP, hem, 0.3)}L${lerp(HIP, hem, 0.86)}`} transform={`translate(${-n[0] * 30} ${-n[1] * 30})`} stroke={boy ? '#3a5f93' : '#ff7d7d'} strokeWidth={20} opacity=".6" />}
    </g>
  );
};
const Wheel: React.FC<{c: P; a: number; girl?: boolean; fast?: number}> = ({c, a, girl, fast = 0}) => (
  <g transform={`translate(${c[0]} ${c[1]})`}>
    <circle r={R - 14} fill="#eaf3ff" opacity={0.28 + fast * 0.3} />
    <g transform={`rotate(${a})`}>
      {[...Array(16)].map((_, i) => (
        <path key={i} d={`M0 ${i % 2 ? 13 : -13}L${R - 26} 0`} stroke={i % 2 ? '#8fa0b8' : '#dfe7f1'} strokeWidth={5} transform={`rotate(${i * 22.5})`} />
      ))}
      {[0, 180].map((q) => (
        <rect key={q} x={R - 92} y={-13} width={48} height={26} rx={9} fill={girl ? '#ff6d74' : SUN} stroke={OUT} strokeWidth={5} transform={`rotate(${q + 11})`} />
      ))}
    </g>
    <circle r={R - 15} fill="none" stroke={OUT} strokeWidth={34} />
    <circle r={R - 14} fill="none" stroke={girl ? '#f4e3c8' : '#3a4a66'} strokeWidth={18} />
    <circle r={R - 34} fill="none" stroke={girl ? HERS : '#e9f2ff'} strokeWidth={10} />
    <path d={`M${-R * 0.7} ${-R * 0.62}A${R - 12} ${R - 12} 0 0 1 ${-R * 0.1} ${-R * 0.945}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity=".7" />
    <circle r={24} fill="url(#qSteel)" stroke={OUT} strokeWidth={6} />
  </g>
);
const Tube: React.FC<{d: string; w: number; c: string; hi: string}> = ({d, w, c, hi}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={OUT} strokeWidth={w + 13} />
    <path d={d} stroke={c} strokeWidth={w} />
    <path d={d} stroke={hi} strokeWidth={w * 0.26} transform={`translate(${-w * 0.12} ${-w * 0.2})`} opacity=".9" />
  </g>
);
/** the basket: x, y = the middle of its floor. open = how far the lid is up; the cake looks out over the rim */
const Basket: React.FC<{t: number; x: number; y: number; s?: number; open?: number; cake?: boolean; lx?: number}> = ({t, x, y, s = 1, open = 1, cake = true, lx = 0.5}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    {open > 0.02 && (
      <g transform={`translate(-128 -176) rotate(${-open * 108})`}>
        <rect x={0} y={-26} width={264} height={30} rx={12} fill="url(#qWicker)" />
        <path d="M22 -11H242" stroke="#a86f30" strokeWidth={5} strokeDasharray="22 14" />
      </g>
    )}
    {cake && open > 0.3 && <Cake t={t} x={2} y={-172} s={0.72} lx={lx} />}
    <path d="M-136 -178H136L112 0H-112Z" fill="url(#qWicker)" />
    {[0, 1, 2, 3].map((r) => (
      <path key={r} d={`M${-124 + r * 6} ${-140 + r * 38}H${124 - r * 6}`} stroke="#a86f30" strokeWidth={6} strokeDasharray="26 17" strokeDashoffset={r % 2 ? 21 : 0} opacity=".8" />
    ))}
    <path d="M-140 -182H140Q146 -146 112 -136Q96 -160 74 -136Q52 -112 32 -140Q8 -166 -16 -138Q-40 -112 -62 -140Q-84 -164 -104 -138Q-146 -140 -140 -182Z" fill="#fff" />
    <g stroke="none" fill={HERS} opacity=".85">
      {[-118, -66, -14, 38, 90].map((q) => (
        <path key={q} d={`M${q} -178h26l-2 18h-24zM${q + 25} -160h24l-3 14h-22z`} />
      ))}
    </g>
    <path d="M-140 -182H140" strokeWidth={9} />
    {open <= 0.02 && <rect x={-142} y={-208} width={284} height={32} rx={13} fill="url(#qWicker)" />}
  </g>
);
export type RideProps = {
  t: number; who: 'boy' | 'girl'; x: number; y: number; s: number;
  /** road covered, in the same pixels as x: it turns the wheels, and the wheels turn the pedals */
  d: number;
  pose?: 'ride' | 'wave' | 'none'; feel?: Feel; lx?: number; ly?: number; wave?: number; a?: number; flip?: boolean; fast?: number; shadow?: boolean; open?: number; cake?: boolean; helmet?: boolean; turn?: number;
};
/** a bicycle, with or without its rider. x = where the pedals are, y = the ground */
export const Rider: React.FC<RideProps> = ({t, who, x, y, s, d, pose = 'ride', feel = 'calm', lx = 0.6, ly = 0, wave = 0, a = 0, flip, fast = 0, shadow = true, open = 1, cake = true, helmet, turn = 1}) => {
  const b = BK[who],
    boy = who === 'boy',
    wh = d / (R * s),
    cr = wh / b.gear + 0.35,
    ped: P = [BB[0] + Math.cos(cr) * CRANK, BB[1] + Math.sin(cr) * CRANK],
    pe2: P = [BB[0] - Math.cos(cr) * CRANK, BB[1] - Math.sin(cr) * CRANK],
    bob = Math.sin(cr * 2) * (boy ? 5 : 2),
    deg = (wh * 180) / Math.PI,
    tilt = (c: number) => 8 + Math.sin(c) * 10;
  const id: PoseId = !boy ? 'girlride' : pose === 'wave' ? 'boywave' : 'boyride';
  return (
    <g>
      {shadow && <ellipse cx={x + (450 - BB[0]) * s * (flip ? -1 : 1) * turn} cy={y + 4 * s} rx={640 * s * Math.max(0.25, Math.abs(turn))} ry={34 * s} fill="#3b3d6b" opacity=".28" />}
      <g transform={`translate(${x} ${y}) scale(${(flip ? -s : s) * turn} ${s}) rotate(${a}) translate(${-BB[0]} 0)`}>
        {pose !== 'none' && <Leg who={who} near={false} foot={pe2} a={tilt(cr + Math.PI)} />}
        <path d={`M${BB}L${pe2}`} stroke={OUT} strokeWidth={32} strokeLinecap="round" />
        <path d={`M${BB}L${pe2}`} stroke="#8a9bb0" strokeWidth={19} strokeLinecap="round" />
        <rect x={pe2[0] - 46} y={pe2[1] - 4} width={92} height={20} rx={8} fill="#5b6b86" stroke={OUT} strokeWidth={6} />
        <Wheel c={RW} a={deg} girl={!boy} fast={fast} />
        <Wheel c={b.FW} a={deg + 40} girl={!boy} fast={fast} />
        {boy ? (
          <g>
            <Tube d={`M${RW}L210 -648`} w={15} c="#e9f2ff" hi="#fff" />
            <Tube d={`M${RW}L${BB}`} w={18} c="#e9f2ff" hi="#fff" />
            <Tube d={`M${b.top}L${b.low}Q826 -470 ${b.FW}`} w={22} c="#e9f2ff" hi="#fff" />
            <Tube d={`M${BB}L200 -668`} w={27} c={b.c} hi={b.hi} />
            <Tube d="M214 -632L776 -672" w={27} c={b.c} hi={b.hi} />
            <Tube d={`M${BB}L798 -585`} w={38} c={b.c} hi={b.hi} />
            <Tube d={`M${b.top}L${b.low}`} w={34} c={b.d} hi={b.hi} />
            <path d="M560 -444L610 -470L598 -424L648 -450L566 -376L580 -416L536 -396Z" fill={SUN} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <path d="M90 -694Q180 -724 318 -708Q340 -696 316 -684Q230 -670 190 -654Q110 -660 90 -694Z" fill="#26344f" stroke={OUT} strokeWidth={7} />
            <Tube d="M768 -712L757 -800" w={24} c="#26344f" hi="#7d8fb0" />
            <Tube d="M757 -800H866Q914 -798 912 -748Q908 -694 850 -696" w={22} c="#26344f" hi="#7d8fb0" />
          </g>
        ) : (
          <g>
            <path d={`M-268 -330A285 285 0 0 1 200 -452`} fill="none" stroke={OUT} strokeWidth={26} strokeLinecap="round" />
            <path d={`M-268 -330A285 285 0 0 1 200 -452`} fill="none" stroke={HERS} strokeWidth={14} strokeLinecap="round" />
            <path d={`M690 -452A285 285 0 0 1 1128 -410`} fill="none" stroke={OUT} strokeWidth={26} strokeLinecap="round" />
            <path d={`M690 -452A285 285 0 0 1 1128 -410`} fill="none" stroke={HERS} strokeWidth={14} strokeLinecap="round" />
            <Tube d={`M${RW}L-60 -560H196`} w={13} c="#e9f2ff" hi="#fff" />
            <Tube d={`M${RW}L200 -560`} w={16} c={b.c} hi={b.hi} />
            <Tube d={`M${RW}L${BB}`} w={20} c={b.c} hi={b.hi} />
            <Tube d={`M${b.top}L${b.low}Q806 -470 ${b.FW}`} w={24} c={b.c} hi={b.hi} />
            <Tube d={`M${BB}L198 -680`} w={28} c={b.c} hi={b.hi} />
            <Tube d={`M${BB}Q560 -270 776 -600`} w={36} c={b.c} hi={b.hi} />
            <Tube d={`M262 -470Q520 -430 760 -690`} w={22} c={b.c} hi={b.hi} />
            <path d={`M-20 -300Q160 -330 ${BB[0] + 50} -318Q430 -240 ${BB[0] + 40} -170Q160 -196 -20 -206Q-60 -250 -20 -300Z`} fill="url(#qRed)" stroke={OUT} strokeWidth={7} />
            <path d="M84 -700Q180 -742 306 -716Q334 -702 306 -686Q240 -680 204 -652H164Q90 -656 84 -700Z" fill="#a5623a" stroke={OUT} strokeWidth={7} />
            <Tube d="M742 -752L728 -812" w={24} c="#dfe7f1" hi="#fff" />
            <Tube d="M900 -842Q800 -846 728 -812Q700 -800 650 -806" w={20} c="#dfe7f1" hi="#fff" />
            <Tube d="M694 -805L644 -807" w={30} c={HERS} hi="#ffb0b0" />
            <Tube d="M800 -690H1000" w={13} c="#dfe7f1" hi="#fff" />
            <Tube d={`M960 -690L${b.FW[0] + 8} ${b.FW[1]}`} w={9} c="#dfe7f1" hi="#fff" />
            <Basket t={t} x={962} y={-694} s={1.06} open={open} cake={cake} />
          </g>
        )}
        <circle cx={BB[0]} cy={BB[1]} r={58} fill={boy ? 'url(#qGold)' : 'url(#qSteel)'} stroke={OUT} strokeWidth={8} />
        <circle cx={BB[0]} cy={BB[1]} r={34} fill="none" stroke={OUT} strokeWidth={5} strokeDasharray="14 12" transform={`rotate(${(cr * 180) / Math.PI} ${BB[0]} ${BB[1]})`} />
        {boy && <path d={`M4 -274L346 -296M4 -226L346 -180`} stroke={OUT} strokeWidth={9} strokeDasharray="12 7" strokeDashoffset={-cr * 58} />}
        {boy && (
          <g transform="translate(700 -712)" stroke={OUT} strokeWidth={6}>
            <circle r={26} fill="url(#qGold)" />
            <path d="M-14 -10Q-6 -20 6 -18" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        )}
        {helmet && (
          <g transform="translate(800 -800) rotate(12)" stroke={OUT} strokeWidth={8} strokeLinejoin="round">
            <path d="M-120 40Q-130 -90 20 -100Q150 -92 160 50Q80 30 20 40Q-60 70 -120 40Z" fill="#fff" />
            <path d="M-50 -40Q0 -66 50 -62M-30 0Q30 -30 100 -20" stroke="#9fb0d0" strokeWidth={16} fill="none" strokeLinecap="round" />
          </g>
        )}
        {pose !== 'none' && (
          <Pose t={t} id={id} x={HIP[0]} y={HIP[1] + bob * 0.4} s={boy ? 1 : 0.95} feel={feel} lx={lx} ly={ly} wave={wave} a={Math.sin(cr * 2 + 0.6) * (boy ? 1.3 : 0.5) * (fast + 0.4)} />
        )}
        <path d={`M${BB}L${ped}`} stroke={OUT} strokeWidth={34} strokeLinecap="round" />
        <path d={`M${BB}L${ped}`} stroke="#dfe7f1" strokeWidth={20} strokeLinecap="round" />
        <circle cx={BB[0]} cy={BB[1]} r={15} fill="#5b6b86" stroke={OUT} strokeWidth={5} />
        <rect x={ped[0] - 50} y={ped[1] - 4} width={100} height={22} rx={8} fill="#5b6b86" stroke={OUT} strokeWidth={6} />
        {pose !== 'none' && <Leg who={who} near foot={ped} a={tilt(cr)} />}
      </g>
    </g>
  );
};
/** people who stand are drawn to this much of the size of people who ride, so that they match */

/* ---- the cake: one expression, for ever ---- */
export const Cake: React.FC<{t: number; x: number; y: number; s: number; sq?: number; belt?: number; lx?: number; ly?: number; glow?: number; cut?: boolean; tilt?: number}> = ({t, x, y, s, sq = 0, belt = 0, lx = 0, ly = 0, glow = -1, cut, tilt = 0}) => {
  const lid = blink(t, 1.1);
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s * (1 + sq * 0.14)} ${s * (1 - sq * 0.16)})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-150 -168V-26Q-146 6 0 8Q146 6 150 -26V-168Z" fill="url(#qCream)" />
      <path d="M-150 -76Q-76 -58 0 -58T150 -76" fill="none" stroke="#f3b9a6" strokeWidth={9} />
      <ellipse cy={-168} rx={150} ry={36} fill="#fffdf6" />
      <path d="M-150 -168Q-152 -122 -134 -122Q-116 -122 -116 -146Q-98 -96 -80 -100Q-62 -104 -64 -136Q-42 -118 -26 -128Q-8 -138 6 -132Q26 -124 34 -134Q48 -94 68 -98Q86 -102 84 -140Q104 -110 118 -116Q130 -122 128 -146Q150 -130 150 -168A150 36 0 0 0 -150 -168Z" fill="url(#qRed)" />
      <path d="M-122 -180Q-60 -196 10 -194" stroke="#ffc1bd" strokeWidth={9} fill="none" />
      {[-126, -76, -25, 26, 77, 127].map((q) => (
        <circle key={q} cx={q} cy={0 - Math.abs(q) * 0.05} r={25} fill="#fff" />
      ))}
      {[-88, 0, 88].map((q, i) => (
        <g key={q} transform={`translate(${q} ${-190 + (i === 1 ? 6 : 0)})`}>
          {cut && i === 2 ? null : (
            <g>
              <path d="M-38 6Q-40 -18 -14 -20Q0 -40 16 -20Q42 -16 38 6Q0 22 -38 6Z" fill="#fff" />
              <circle cy={-36} r={27} fill="url(#qCherry)" />
              <path d="M2 -60Q8 -88 30 -92" fill="none" strokeWidth={5} stroke="#4b7a34" />
              <ellipse cx={-9} cy={-46} rx={8} ry={5} fill="#fff" stroke="none" opacity=".85" transform="rotate(-30 -9 -46)" />
              {glow === i && (
                <g stroke="none">
                  <Spark x={20} y={-58} r={34} c="#fff" />
                </g>
              )}
            </g>
          )}
        </g>
      ))}
      {/* the face that never changes */}
      <g stroke="none">
        {[-40, 40].map((q) => (
          <g key={q}>
            <ellipse cx={q * 1.7} cy={-46} rx={15} ry={9} fill="#ff9c93" opacity=".7" />
            {lid > 0.6 ? (
              <path d={`M${q - 12} -68q12 8 24 0`} stroke={OUT} strokeWidth={6} fill="none" />
            ) : (
              <g>
                <ellipse cx={q} cy={-70} rx={12} ry={16} fill={OUT} />
                <circle cx={q + 4 + lx * 3} cy={-76 + ly * 4} r={5} fill="#fff" />
              </g>
            )}
          </g>
        ))}
        <path d="M-15 -46Q0 -32 15 -46" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      {belt > 0 && (
        <g>
          <path d={`M-152 -34Q${mix(-152, 0, belt)} ${mix(-34, -4, belt)} ${mix(-152, 152, belt)} -34`} fill="none" strokeWidth={34} />
          <path d={`M-152 -34Q${mix(-152, 0, belt)} ${mix(-34, -4, belt)} ${mix(-152, 152, belt)} -34`} fill="none" stroke={HIS} strokeWidth={22} />
          {belt >= 1 && <rect x={-28} y={-42} width={56} height={44} rx={9} fill="url(#qGold)" />}
          {belt >= 1 && <rect x={-12} y={-29} width={24} height={18} rx={4} fill={HERS} strokeWidth={4} />}
        </g>
      )}
    </g>
  );
};
/** his slice, on its plate, with the same face */
export const Slice: React.FC<{t: number; x: number; y: number; s: number; plate?: boolean; cherry?: boolean; seed?: number}> = ({t, x, y, s, plate = true, cherry = true, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {plate && <ellipse cy={4} rx={132} ry={26} fill="#fff" />}
    {plate && <ellipse cy={0} rx={92} ry={15} fill="#e2e9f7" stroke="none" />}
    <path d="M-86 -96L86 -112V-6L-86 0Z" fill="#ffe7b3" />
    <path d="M-86 -56L86 -68V-48L-86 -36Z" fill="#ff9aa0" stroke="none" />
    <path d="M-86 -96L-20 -138Q50 -140 86 -112Z" fill="url(#qRed)" />
    <path d="M-86 -96L86 -112V-92Q66 -78 52 -92Q34 -74 16 -88Q-4 -70 -24 -84Q-44 -66 -62 -82Q-78 -70 -86 -80Z" fill="#fff" />
    {cherry && <circle cx={14} cy={-146} r={24} fill="url(#qCherry)" />}
    {cherry && <path d="M16 -168Q22 -190 40 -194" fill="none" strokeWidth={5} stroke="#4b7a34" />}
    {[-24, 24].map((q) => (blink(t, 1.1 + seed) > 0.6 ? <path key={q} d={`M${q - 8} -40q8 6 16 0`} fill="none" strokeWidth={5} /> : <ellipse key={q} cx={q} cy={-42 - q * 0.07} rx={8} ry={11} fill={OUT} stroke="none" />))}
    <path d="M-10 -25Q0 -16 10 -26" fill="none" strokeWidth={5} />
  </g>
);

/* ---- the duck. It has seen a great many racing bikes ---- */
export const Duck: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; go?: number; pace?: number; watch?: number; talk?: number; m?: number; nod?: number; shake?: number; lid?: number; sit?: boolean; look?: number; napkin?: boolean; wave?: number; card?: any; judge?: boolean}> = ({
  t, x, y, s = 1, flip, go = 0, pace = 1.7, watch = 0, talk = 0, m = 0, nod = 0, shake = 0, lid = 0.46, sit, look = 0.6, napkin, wave = 0, card, judge,
}) => {
  const ph = t * pace * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 7 * go + sn(t, 2.9) * 1.5,
    hx = nod * 4 + watch * 6 + Math.sin(ph * 2) * 5 * go,
    hy = nod * 16 + watch * 12 + 20,
    b = blink(t, 0.4) > 0.5 ? 1 : lid,
    beak = talk * (0.5 + 0.5 * Math.sin(t * 17));
  const shapes = (
    <>
      <path d="M-70 -118Q-116 -128 -138 -164Q-92 -168 -40 -134Z" />
      <ellipse cx={-10} cy={-84} rx={92} ry={62} />
      <path d={`M14 -118Q36 -150 ${40 + hx} ${-196 + hy}L${94 + hx} ${-190 + hy}Q86 -140 72 -84Z`} />
      <circle cx={68 + hx} cy={-212 + hy} r={44} />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      {!sit && <ellipse cx={-4} cy={3} rx={96} ry={13} fill="#3b3d6b" opacity=".28" />}
      {!sit &&
        [0, 1].map((i) => {
          const q = ph + i * Math.PI,
            fx = (i ? 16 : -24) + Math.sin(q) * 26 * go,
            fy = -Math.max(0, Math.cos(q)) * 16 * go;
          return (
            <g key={i} stroke={OUT} strokeWidth={6}>
              <path d={`M${i ? 12 : -26} -36L${fx} ${fy - 8}`} strokeWidth={17} />
              <path d={`M${i ? 12 : -26} -36L${fx} ${fy - 8}`} stroke="#ff9a2b" strokeWidth={8} />
              <path d={`M${fx - 12} ${fy - 10}L${fx + 40} ${fy - 6}Q${fx + 46} ${fy + 2} ${fx + 34} ${fy + 2}H${fx - 14}Z`} fill="#ff9a2b" />
            </g>
          );
        })}
      <g transform={`translate(0 ${-bob - (sit ? 0 : 14)}) rotate(${Math.sin(ph) * 3 * go} 0 -80)`}>
        <g fill={OUT} stroke={OUT} strokeWidth={13}>
          {shapes}
        </g>
        <g fill="url(#qDuck)">{shapes}</g>
        <path d="M-84 -66Q-30 -22 50 -44" stroke="#b9b0de" strokeWidth={12} fill="none" opacity=".6" />
        {/* waistcoat and bow tie */}
        <path d="M22 -124Q60 -112 82 -88Q82 -44 34 -26Q8 -24 -8 -26Q22 -70 22 -124Z" fill={NAVY} stroke={OUT} strokeWidth={5} />
        <path d="M22 -124Q30 -96 58 -80Q72 -92 74 -100" fill="#fff" stroke={OUT} strokeWidth={4} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={56 - i * 5} cy={-68 + i * 14} r={4.6} fill={SUN} />
        ))}
        <g transform={`translate(${64 + hx * 0.4} ${-130 + hy * 0.3}) rotate(6)`} stroke={OUT} strokeWidth={5}>
          <path d="M0 0L-32 -20Q-40 0 -32 20ZM0 0L32 -20Q40 0 32 20Z" fill="url(#qRed)" />
          <circle r={9} fill="#ff7a78" />
        </g>
        {napkin && <path d="M28 -122H94L88 -56L62 -36L34 -60Z" fill="#fff" stroke={OUT} strokeWidth={5} />}
        {/* head */}
        <g transform={`translate(${68 + hx} ${-212 + hy}) scale(${1 - Math.abs(shake) * 0.25} 1) translate(${shake * 8} 0) rotate(${watch * 10})`}>
          <path d={`M-8 -42Q-20 -66 -36 -66M0 -44Q-4 -74 -16 -82M8 -43Q12 -66 4 -78`} stroke={OUT} strokeWidth={13} fill="none" />
          <path d={`M-8 -42Q-20 -66 -36 -66M0 -44Q-4 -74 -16 -82M8 -43Q12 -66 4 -78`} stroke="#fff" strokeWidth={5} fill="none" />
          <g stroke={OUT} strokeWidth={6}>
            <path d={`M30 ${10 + beak * 5}Q70 ${14 + beak * 22} 88 ${14 + beak * 24}Q76 ${28 + beak * 26} 34 28Z`} fill="#f07d16" />
            <path d="M28 -14Q56 -16 66 -2Q80 8 98 8Q94 20 66 18Q44 18 28 20Z" fill="#ffab3d" />
            <circle cx={60} cy={1} r={2.6} fill={OUT} strokeWidth={0} />
          </g>
          <g transform="translate(10 -12)">
            <circle r={17} fill="#fff" stroke={OUT} strokeWidth={5} />
            <circle cx={look * 6} cy={watch * 6 + 2} r={8.5} fill={OUT} />
            <circle cx={look * 6 + 3} cy={watch * 6 - 1} r={2.8} fill="#fff" />
            <path d={`M-17 0A17 17 0 0 1 17 0L17 ${-17 + 34 * b}Q0 ${-13 + 36 * b} -17 ${-17 + 34 * b}Z`} fill="#e9e3f7" stroke={OUT} strokeWidth={4.5} />
          </g>
          <path d={`M-6 ${-38 - (1 - lid) * 8}Q10 ${-48 - (1 - lid) * 8} 28 ${-38}`} stroke={OUT} strokeWidth={6} fill="none" />
          {judge && (
            <g stroke={OUT} strokeWidth={5} fill="#fff">
              {[[-40, 30], [-44, 6], [-36, -18], [-16, -36], [10, -44], [32, -34]].map(([X, Y], i) => (
                <circle key={i} cx={X} cy={Y} r={16} />
              ))}
            </g>
          )}
        </g>
        {/* the wing with the watch on it */}
        <g transform={`translate(-22 -104) rotate(${mix(mix(8, -66, watch), -112, wave) + (wave ? sn(t, 0.5) * 14 * wave : 0)})`}>
          <path d="M-22 -14Q14 -34 66 -10Q104 10 112 30Q86 34 74 30Q70 44 48 38Q20 52 -14 34Q-40 14 -22 -14Z" fill="url(#qDuck)" stroke={OUT} strokeWidth={6} />
          <path d="M20 8Q44 14 62 8M8 22Q28 28 46 24" stroke="#b9b0de" strokeWidth={5} fill="none" />
          <g transform="translate(78 10) rotate(18)">
            <rect x={-10} y={-26} width={20} height={52} rx={6} fill={HERS} stroke={OUT} strokeWidth={5} />
            <circle r={19} fill="#fff" stroke={OUT} strokeWidth={6} />
            <circle r={15} fill="none" stroke={SUN} strokeWidth={4} />
            <path d="M0 2V-11" stroke={HERS} strokeWidth={4} transform={`rotate(${m * 6 - 18 + mix(-8, 66, watch)})`} />
          </g>
          {card && <g transform="translate(104 20) rotate(104)">{card}</g>}
        </g>
      </g>
    </g>
  );
};

/* ---- the ice cream; x, y = the fist ---- */
export const Cone: React.FC<{t: number; x: number; y: number; s?: number; a?: number; eaten?: number}> = ({t, x, y, s = 1, a = 0, eaten = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round">
    <path d="M-44 -74H44L6 76Q0 84 -6 76Z" fill="url(#qCone)" />
    <path d="M-34 -40L20 24M-20 -70L32 -10M34 -40L-20 24M20 -70L-32 -10" stroke="#b46f28" strokeWidth={4} />
    <g transform={`translate(0 -74) scale(1 ${1 - eaten * 0.35}) translate(0 74)`}>
      <path d="M-58 -76Q-70 -106 -44 -120Q-46 -160 0 -164Q46 -160 44 -120Q70 -106 58 -76Q40 -58 22 -74Q0 -54 -22 -74Q-42 -56 -58 -76Z" fill="#fffaf0" />
      <path d="M-40 -122Q-10 -140 36 -128" stroke="#ffd9e0" strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d="M-26 -148Q-10 -158 6 -156" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={6} cy={-178} r={20} fill="url(#qCherry)" />
    </g>
    <path d={`M30 -66q10 ${16 + ((t * 9) % 8)} 0 ${24 + ((t * 9) % 8)}q-10 -8 0 -${24}`} fill="#fffaf0" strokeWidth={4} />
  </g>
);

/* ---- signposts, clocks, cards ---- */
export const Sign: React.FC<{x: number; y: number; n: number; s?: number; p?: number; hot?: number; c?: string; h?: number}> = ({x, y, n, s = 1, p = 1, hot = 0, c = NAVY, h = 190}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * p})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
      <ellipse cx={4} cy={0} rx={34} ry={7} fill="#3b3d6b" opacity=".3" stroke="none" />
      <rect x={-10} y={-h} width={20} height={h} fill="url(#qPost)" />
      <rect x={-10} y={-70} width={20} height={26} fill={HERS} strokeWidth={4} />
      <g transform={`translate(0 ${-h - 36}) scale(${1 + hot * 0.22})`}>
        <circle r={58} fill={hot > 0.3 ? SUN : '#fff'} strokeWidth={6} />
        <circle r={47} fill="none" stroke={c} strokeWidth={5} />
        <Txt x={0} y={16} s={62} c={c}>
          {n}
        </Txt>
        <Txt x={0} y={37} s={20} c={c}>
          km
        </Txt>
      </g>
    </g>
  );
const wedge = (r: number, a: number, b: number) => {
  const p = (m: number) => `${Math.sin((m * Math.PI) / 30) * r} ${-Math.cos((m * Math.PI) / 30) * r}`;
  return b - a >= 59.99 ? `M0 ${-r}A${r} ${r} 0 1 1 -0.1 ${-r}Z` : `M0 0L${p(a)}A${r} ${r} 0 ${b - a > 30 ? 1 : 0} 1 ${p(b)}Z`;
};
/** a dial that counts minutes: m is the time, parts are coloured pieces of it */
export const Dial: React.FC<{t: number; x: number; y: number; r: number; m: number; parts?: [number, number, string][]; text?: string; p?: number; frame?: boolean; hand?: boolean; ring?: number; bell?: boolean}> = ({t, x, y, r, m, parts = [], text, p = 1, frame = true, hand = true, ring = 0, bell = false}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${(r / 100) * p}) rotate(${ring * Math.sin(t * 60) * 5})`} stroke={OUT} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
      {bell && [-1, 1].map((d) => <ellipse key={d} cx={d * 62} cy={-96} rx={32} ry={24} fill="url(#qRed)" strokeWidth={4} transform={`rotate(${d * 34} ${d * 62} -96)`} />)}
      {frame && <circle r={112} fill="url(#qRed)" strokeWidth={4} />}
      {frame && <path d="M-86 -52A101 101 0 0 1 -20 -99" stroke="#ffc9c6" strokeWidth={7} fill="none" />}
      <circle r={98} fill="url(#qDial)" />
      {parts.map(([a, b, c], i) => (b > a ? <path key={i} d={wedge(96, a, b)} fill={c} strokeWidth={1.6} stroke="#fff" /> : null))}
      {[...Array(60)].map((_, i) => (
        <rect key={i} x={i % 5 ? -0.7 : -1.8} y={-95} width={i % 5 ? 1.4 : 3.6} height={i % 5 ? 5 : 10} fill={NAVY} stroke="none" transform={`rotate(${i * 6})`} />
      ))}
      {[10, 20, 30, 40, 50, 60].map((q) => (
        <text key={q} x={Math.sin((q * Math.PI) / 30) * 72} y={-Math.cos((q * Math.PI) / 30) * 72 + 7.5} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={21} fill={NAVY} stroke="#fff" strokeWidth={4} paintOrder="stroke">
          {q}
        </text>
      ))}
      {hand && (
        <g transform={`rotate(${m * 6})`}>
          <path d="M-5.5 14L-4 -46L0 -58L4 -46L5.5 14Z" fill={HERS} strokeWidth={2.4} />
        </g>
      )}
      {hand && <circle r={8} fill="url(#qGold)" />}
      {text && (
        <g transform="translate(0 128)">
          <rect x={-text.length * 10.5 - 14} y={-20} width={text.length * 21 + 28} height={42} rx={21} fill="#fff" strokeWidth={4} />
          <Txt x={0} y={12} s={32} c={NAVY}>
            {text}
          </Txt>
        </g>
      )}
    </g>
  );
/** the round badge that stands for a rider on a map */
export const Badge: React.FC<{x: number; y: number; s?: number; who: 'boy' | 'girl'}> = ({x, y, s = 1, who}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={4} strokeLinejoin="round">
    <circle r={27} fill={who === 'boy' ? HIS : HERS} />
    <path d="M-15 4Q-15 20 0 20Q15 20 15 4Z" fill="#d99663" strokeWidth={3} />
    <path d="M-20 6Q-21 -19 1 -19Q21 -18 21 6Q0 -2 -20 6Z" fill={who === 'boy' ? '#fff' : '#ff5c63'} strokeWidth={3.4} />
    <path d="M-8 -8Q0 -12 9 -9" stroke={who === 'boy' ? '#9fb0d0' : '#b81f35'} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);
/** the small map: a clock and the whole road, always telling the truth */
export const Hud: React.FC<{t: number; m: number; p?: number; parts?: [number, number, string][]; bar?: boolean}> = ({t, m, p = 1, parts, bar = true}) =>
  p <= 0 ? null : (
    <g transform={`translate(0 ${(1 - p) * -330})`}>
      {bar && (
        <g transform="translate(120 0) scale(.78)">
          <g stroke={OUT} strokeWidth={6}>
            <rect x={210} y={92} width={900} height={140} rx={70} fill="#fff" />
            <path d="M330 162H1050" stroke="#cdd7ec" strokeWidth={16} strokeLinecap="round" />
          </g>
          {[...Array(7)].map((_, i) => (
            <circle key={i} cx={330 + i * 120} cy={162} r={10} fill={i === 6 ? SUN : NAVY} />
          ))}
          <Badge x={330 + heAt(m) * 120} y={197} who="boy" />
          <Badge x={330 + sheAt(m) * 120} y={127} who="girl" />
        </g>
      )}
      <Dial t={t} x={186} y={176} r={100} m={m} parts={parts} text={`${Math.round(m)} min`} />
    </g>
  );
/** a number card on two small feet: tap = how impatiently it waits */
export const Card: React.FC<{t: number; x: number; y: number; s?: number; c: string; big: string; small?: string; tap?: number; p?: number; feet?: boolean; sq?: number; w?: number}> = ({t, x, y, s = 1, c, big, small, tap = 0, p = 1, feet = true, sq = 0, w = 560}) => {
  if (p <= 0) return null;
  const f = tap * Math.max(0, Math.sin(t * 13)) * 24;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * p * (1 + sq * 0.1)} ${s * p * (1 - sq * 0.16)})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
      {feet && <ellipse cy={4} rx={w * 0.42} ry={12} fill="#3b3d6b" opacity=".25" stroke="none" />}
      {feet &&
        [-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${d * 90} -44V-14`} strokeWidth={13} />
            <path d={`M${d * 90 - 20} 0V-22Q${d * 90} -36 ${d * 90 + 22} -22Q${d * 90 + 44} -14 ${d * 90 + 42} 0Z`} fill="#fff" transform={d > 0 ? `rotate(${-f} ${d * 90 - 20} 0)` : undefined} />
          </g>
        ))}
      <g transform={`rotate(${tap * sn(t, 1.4) * 1.6})`}>
        <rect x={-w / 2} y={-272} width={w} height={230} rx={34} fill="#fff" />
        <path d={`M${-w / 2} -${small ? 200 : 236}V-238A34 34 0 0 1 ${-w / 2 + 34} -272H${w / 2 - 34}A34 34 0 0 1 ${w / 2} -238V-${small ? 200 : 236}Z`} fill={c} />
        {small && (
          <Txt x={0} y={-218} s={42} c="#fff">
            {small}
          </Txt>
        )}
        <Txt x={0} y={small ? -80 : -100} s={112} c={c}>
          {big}
        </Txt>
      </g>
    </g>
  );
};
/** big words that read on a bright picture */
export const Word: React.FC<{x: number; y: number; s: number; c?: string; children: string; p?: number; r?: number; edge?: string}> = ({x, y, s, c = NAVY, children, p = 1, r = 0, edge = '#fff'}) =>
  p <= 0 ? null : (
    <text transform={`translate(${x} ${y}) rotate(${r}) scale(${p})`} y={s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={edge} strokeWidth={s * 0.22} strokeLinejoin="round" paintOrder="stroke">
      {children}
    </text>
  );

/* ---- the river road ---- */
const TW = 1560,
  CUT = 276; // the painting from 276 to 1836, then mirrored: this puts a tree every 780 pixels, for ever
const PH = 1000; // a signpost stands this far into a tile, clear of the trees
export const River: React.FC<{t: number; v: View; blur?: boolean; n0?: number; n1?: number; hot?: (n: number) => number; signs?: boolean; children?: any; front?: any}> = ({t, v, blur, n0 = 0, n1 = 6, hot, signs = true, children, front}) => {
  const a = Math.floor((v.cx - 980 / v.z + PH) / TW),
    b = Math.floor((v.cx + 980 / v.z + PH) / TW),
    x0 = v.cx - 1000 / v.z,
    x1 = v.cx + 1000 / v.z;
  return (
    <g>
      <Layer v={v}>
        {[...Array(b - a + 1)].map((_, k) => {
          const i = a + k,
            X = i * TW - PH;
          return (
            <g key={i} transform={i % 2 ? `translate(${2 * X + TW} 0) scale(-1 1)` : undefined}>
              <svg x={X - 1} y={-54} width={TW + 2} height={1188} viewBox={`${CUT - 1} 0 ${TW + 2} 1188`} preserveAspectRatio="none">
                <Pic id={blur ? 'riverpath_blur' : 'riverpath'} x={0} y={0} w={2112} />
              </svg>
            </g>
          );
        })}
        <Shimmer t={t} y0={606} y1={690} x0={x0} x1={x1} n={34} c="#ffffff" o={0.5} />
        {[0, 1, 2].map((i) => {
          // gulls, in step with the camera so that there are always some
          const X = x0 + ((((t * (70 + i * 16) + i * 560 - x0 * 0.7) % 2100) + 2100) % 2100),
            f = Math.sin(t * 8 + i * 2) * 13,
            Y = 150 + i * 62 + sn(t, 3.2, i * 0.3) * 18;
          return <path key={i} d={`M${X - 30} ${Y - f}Q${X - 12} ${Y - 14} ${X} ${Y}Q${X + 12} ${Y - 14} ${X + 30} ${Y - f}`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />;
        })}
        {signs && [...Array(n1 - n0 + 1)].map((_, k) => ((n0 + k) * KM > x0 - 90 && (n0 + k) * KM < x1 + 90 ? <Sign key={k} x={(n0 + k) * KM} y={936} n={n0 + k} s={1.12} h={440} hot={hot?.(n0 + k) ?? 0} /> : null))}
        {children}
      </Layer>
      {/* petals on the wind, a little nearer than the action */}
      {[...Array(12)].map((_, i) => {
        const W = 2200,
          X = ((((rnd(i) * W - v.cx * v.z * (0.9 + rnd(i * 2) * 0.5) - t * 46) % W) + W) % W) - 140;
        return <ellipse key={i} rx={12} ry={6.5} fill={i % 3 ? '#ffb3c2' : '#fff'} stroke="#d97f97" strokeWidth={1.5} transform={`translate(${X} ${180 + rnd(i * 5) * 760 + sn(t, 2.2, rnd(i)) * 44}) rotate(${t * 140 * (rnd(i * 4) - 0.3) + i * 40})`} />;
      })}
      {front}
    </g>
  );
};
/** flowers so near the camera that they are soft: they rush past and give the picture depth */
export const Near: React.FC<{t: number; v: View; seed?: number; o?: number}> = ({t, v, seed = 0, o = 1}) => (
  <g opacity={o} filter="url(#soft)">
    {[...Array(5)].map((_, i) => {
      const W = 3100,
        X = ((((i * 620 + rnd(i + seed) * 260 - v.cx * v.z * 1.6) % W) + W) % W) - 500,
        k = 1 + rnd(i * 3 + seed) * 0.5;
      return (
        <g key={i} transform={`translate(${X} 1190) rotate(${sn(t, 3, rnd(i)) * 4}) scale(${k})`}>
          <path d="M-130 0Q-120 -70 -70 -90Q-60 -40 -30 0ZM30 0Q60 -60 130 -84Q140 -40 150 0Z" fill="#7dbb62" />
          {[[-60, -96, 0], [36, -126, 1], [128, -92, 2]].map(([x, y, c]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              {[0, 1, 2, 3, 4].map((q) => (
                <ellipse key={q} cy={-24} rx={19} ry={25} fill={['#ff7b86', '#ffffff', '#f4525f'][c]} transform={`rotate(${q * 72})`} />
              ))}
              <circle r={14} fill="#ffd15c" />
            </g>
          ))}
        </g>
      );
    })}
  </g>
);
/** lines of wind behind something quick: x, y = its back */
export const Wind: React.FC<{t: number; x: number; y: number; l?: number; h?: number; n?: number; o?: number; c?: string}> = ({t, x, y, l = 320, h = 260, n = 7, o = 0.9, c = '#ffffff'}) =>
  o <= 0 ? null : (
    <g strokeLinecap="round" stroke={c} opacity={o}>
      {[...Array(n)].map((_, i) => {
        const q = (t * (2.2 + rnd(i)) + rnd(i * 3)) % 1,
          w = l * (0.35 + 0.5 * rnd(i * 5));
        return <path key={i} d={`M${x - q * l} ${y - (i + 0.5) * (h / n)}h${-w}`} strokeWidth={6 + 4 * rnd(i * 7)} opacity={Math.sin(q * Math.PI)} />;
      })}
    </g>
  );

/* ---- the toy road: six equal pieces, two lanes ---- */
export const KT = 262; // pixels for one kilometre on the toy road
export const TX = (km: number) => 130 + km * KT;
export const LANE = {girl: 934, boy: 1004};
export const Toy: React.FC<{t: number; v: View; posts?: (n: number) => number; hot?: (n: number) => number; road?: number; door?: number; children?: any; over?: any}> = ({t, v, posts = () => 1, hot, road = 1, door = 1, children, over}) => {
  const x1 = mix(TX(0) - 70, TX(6) + 172, road);
  return (
    <g>
      <Place id="track" v={v} d={1} />
      <Layer v={v}>
        {[0, 1, 2].map((i) => {
          const X = ((((i * 760 + t * 20) % 2300) + 2300) % 2300) - 200;
          return (
            <g key={i} fill="#fff" opacity=".7" transform={`translate(${X} ${330 + (i % 2) * 90}) scale(${0.5 + i * 0.12})`}>
              <ellipse rx={150} ry={26} />
              <ellipse cx={-40} cy={-26} rx={62} ry={38} />
              <ellipse cx={46} cy={-32} rx={76} ry={48} />
            </g>
          );
        })}
        <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
          <ellipse cx={(TX(0) - 70 + x1) / 2} cy={1050} rx={(x1 - TX(0) + 90) / 2} ry={18} fill="#6b5fa0" opacity=".25" stroke="none" />
          <rect x={TX(0) - 70} y={894} width={Math.max(1, x1 - TX(0) + 70)} height={148} rx={20} fill="#9fb3da" />
          <rect x={TX(0) - 70} y={890} width={Math.max(1, x1 - TX(0) + 70)} height={130} rx={18} fill="#e9f0fd" />
        </g>
        {road >= 1 &&
          [0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={TX(i)} y={893} width={KT} height={124} fill={i % 2 ? '#dbe6fa' : '#f6f9ff'} />)}
        <path d={`M${TX(0) - 50} 958H${x1 - 20}`} stroke="#fff" strokeWidth={6} strokeDasharray="26 20" />
        <path d={`M${TX(0) - 50} 958H${x1 - 20}`} stroke="#9fb3da" strokeWidth={3} strokeDasharray="26 20" />
        {door > 0 && (
          <g transform={`translate(${TX(6) + 88} 896) scale(${door})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
            <path d="M-72 0V-196L0 -262L72 -196V0Z" fill="#fff" />
            <path d="M-88 -186L0 -268L88 -186" fill="none" strokeWidth={22} />
            <path d="M-88 -186L0 -268L88 -186" fill="none" stroke={HERS} strokeWidth={13} />
            <rect x={-36} y={-134} width={72} height={134} rx={6} fill="url(#qRed)" />
            <circle cx={22} cy={-62} r={6} fill={SUN} />
            {[[-46, '#5fb4ff'], [0, SUN], [46, '#ff7f8a']].map(([q, c], i) => (
              <g key={i}>
                <path d={`M0 -262Q${+q * 0.4} -320 ${q} -344`} fill="none" strokeWidth={3} />
                <ellipse cx={+q + sn(t, 2.4, i * 0.3) * 6} cy={-376 + (i === 1 ? -26 : 0)} rx={27} ry={33} fill={c as string} />
              </g>
            ))}
          </g>
        )}
        {[0, 1, 2, 3, 4, 5, 6].map((n) => (
          <Sign key={n} x={TX(n)} y={896} n={n} s={0.8} h={284} p={posts(n)} hot={hot?.(n) ?? 0} />
        ))}
        <Duck t={t} x={TX(5) + 46} y={898} s={0.3} watch={0} />
        {children}
      </Layer>
      {over}
    </g>
  );
};
/** a rider on the toy road, standing on a small painted base */
export const Token: React.FC<{t: number; who: 'boy' | 'girl'; km: number; s?: number; pose?: 'ride' | 'wave'; feel?: Feel; wave?: number; fast?: number}> = ({t, who, km, s = 0.15, pose, feel = 'happy', wave, fast}) => (
  <g>
    <ellipse cx={TX(km) + 12} cy={LANE[who] + 3} rx={106} ry={17} fill={who === 'boy' ? HIS : HERS} stroke={OUT} strokeWidth={4} />
    <Rider t={t} who={who} x={TX(km)} y={LANE[who]} s={s} d={km * KT} pose={pose} feel={feel} wave={wave} fast={fast} shadow={false} />
  </g>
);

/* ---- the guests: every one different ---- */
type G = {hair: string; top: string; skin: string; cut: 'bun' | 'short' | 'tail' | 'curl' | 'braid' | 'bob' | 'patka' | 'grey'; hat?: string; h: number; w?: number};
const GUESTS: G[] = [
  {hair: '#1c2233', top: '#7fc6f2', skin: '#c78557', cut: 'tail', hat: SUN, h: 1},
  {hair: '#d8dbe8', top: '#b79be0', skin: '#c08152', cut: 'grey', h: 1.12, w: 1.1},
  {hair: '#2a1c1c', top: '#ffd35a', skin: '#a96a42', cut: 'curl', h: 0.94},
  {hair: '#141c30', top: '#ff9a62', skin: '#d29566', cut: 'short', hat: HERS, h: 1.06},
  {hair: '#e4343f', top: '#5fb39a', skin: '#c58253', cut: 'patka', h: 1.08},
  {hair: '#23182a', top: '#ff9db0', skin: '#b87446', cut: 'bun', h: 1.1, w: 1.05},
  {hair: '#181c30', top: '#5b7fe0', skin: '#cf9061', cut: 'braid', hat: '#fff', h: 0.96},
  {hair: '#3a2320', top: '#fff0c8', skin: '#d79c6e', cut: 'bob', h: 0.9},
];
export const Guest: React.FC<{t: number; i: number; x: number; y: number; s: number; back?: boolean; joy?: number; eat?: boolean}> = ({t, i, x, y, s, back: b = false, joy = 0, eat}) => {
  const g = GUESTS[i % GUESTS.length],
    hop = joy * Math.abs(sn(t, 0.56, i * 0.17)) * 26,
    nod = sn(t, 1.6 + (i % 3) * 0.3, i * 0.23) * 3,
    w = g.w || 1,
    sway = sn(t, 2.2, i * 0.31) * 3;
  const bite = Math.max(0, sn(t, 1.3, i * 0.21)); // plate in one hand, spoon in the other
  const arm = (d: number) => {
    const up = joy * (0.7 + 0.3 * sn(t, 0.56, i * 0.2 + d));
    const h: P = eat ? (d < 0 ? [-88, -152] : [mix(92, 74, bite), mix(-150, -236, bite)]) : [d * mix(78, 92, up), mix(-96, -270, up)];
    return `M${d * 48 * w} -178Q${d * mix(92, 104, up) * w} ${mix(-140, -200, up)} ${h[0] * w} ${h[1]}`;
  };
  return (
    <g transform={`translate(${x} ${y - hop}) scale(${s * g.h}) rotate(${sway * 0.5})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={hop / s} rx={66} ry={9} fill="#3b3d6b" opacity=".25" stroke="none" />
      {i % 3 === 0 ? (
        <g>
          <path d="M-20 -50V-8M20 -50V-8" strokeWidth={27} />
          <path d="M-20 -50V-10M20 -50V-10" stroke={g.skin} strokeWidth={16} />
          <path d={`M${-40 * w} -124H${40 * w}Q${54 * w} -70 ${64 * w} -44Q0 -28 ${-64 * w} -44Q${-54 * w} -70 ${-40 * w} -124Z`} fill={i % 2 ? '#fff' : '#ff8a93'} />
        </g>
      ) : (
        <g>
          <path d={`M${-24 * w} -110L-24 -10M${24 * w} -110L24 -10`} strokeWidth={46} />
          <path d={`M${-24 * w} -110L-24 -12M${24 * w} -110L24 -12`} stroke={['#3c5687', '#e9dcc3', '#7d8bb5'][i % 3]} strokeWidth={34} />
        </g>
      )}
      {[-1, 1].map((d) => (
        <path key={d} d={b ? `M${d * 24 - 19} 0V-10Q${d * 24} -26 ${d * 24 + 19} -10V0Z` : `M${d * 24 - 20} 0Q${d * 24 - 22} -22 ${d * 24} -22Q${d * 24 + 22} -22 ${d * 24 + 20} 0Z`} fill="#fff" />
      ))}
      <path d={`M${-52 * w} -184Q${-40 * w} -206 0 -206Q${40 * w} -206 ${52 * w} -184Q${50 * w} -140 ${44 * w} -98Q0 -86 ${-44 * w} -98Q${-50 * w} -140 ${-52 * w} -184Z`} fill={g.top} />
      <path d={`M${32 * w} -198Q${42 * w} -140 ${32 * w} -92L${44 * w} -98Q${50 * w} -140 ${52 * w} -184Z`} fill={OUT} opacity=".12" stroke="none" />
      {b && <path d={`M${-18} -202Q0 -190 18 -202`} fill="none" stroke="#fff" strokeWidth={6} />}
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={arm(d)} fill="none" strokeWidth={34} />
          <path d={arm(d)} fill="none" stroke={g.skin} strokeWidth={22} />
        </g>
      ))}
      {eat && (
        <g strokeWidth={5}>
          <ellipse cx={-98} cy={-168} rx={40} ry={10} fill="#fff" />
          <path d="M-120 -172V-194L-84 -200V-172Z" fill="#ffe7b3" />
          <path d="M-120 -192L-104 -208L-84 -200Z" fill={HERS} />
          <g transform={`translate(${mix(92, 74, bite)} ${mix(-150, -236, bite)}) rotate(${mix(20, -52, bite)})`}>
            <path d="M0 0V-34" strokeWidth={7} />
            <circle cy={-42} r={10} fill={bite > 0.1 ? '#ff9aa0' : '#e6ecf8'} />
          </g>
        </g>
      )}
      <rect x={-16} y={-224} width={32} height={30} fill={g.skin} strokeWidth={5} />
      <g transform={`translate(0 -262) rotate(${nod})`}>
        {g.cut === 'tail' && <path d="M0 -10Q-16 40 6 92Q30 50 22 0Z" fill={g.hair} transform={b ? undefined : 'translate(34 0) rotate(-24)'} />}
        {g.cut === 'braid' && !b && <path d="M34 0Q52 40 40 84" stroke={g.hair} strokeWidth={18} fill="none" />}
        {[-1, 1].map((d) => <circle key={d} cx={d * 50} cy={6} r={11} fill={g.skin} />)}
        <circle r={52} fill={b ? g.hair : g.skin} />
        {b ? (
          <g>
            {g.cut === 'short' && <path d="M-46 24Q0 60 46 24Q40 50 0 52Q-40 50 -46 24Z" fill={g.skin} />}
            {g.cut === 'grey' && <path d="M-40 34Q0 58 40 34Q34 50 0 52Q-34 50 -40 34Z" fill={g.skin} />}
            {g.cut === 'bun' && <circle cy={4} r={26} fill={g.hair} />}
            {g.cut === 'bun' && <path d="M-12 -2Q0 -14 14 -2" fill="none" stroke="#6a5a78" strokeWidth={4} />}
            {g.cut === 'bob' && <path d="M-54 0Q-60 56 -44 62H44Q60 56 54 0Z" fill={g.hair} />}
            {g.cut === 'braid' && <path d="M0 20Q-8 60 2 118" stroke={OUT} strokeWidth={30} fill="none" />}
            {g.cut === 'braid' && <path d="M0 20Q-8 60 2 118" stroke={g.hair} strokeWidth={20} fill="none" />}
            {g.cut === 'braid' && <circle cx={2} cy={116} r={10} fill={HERS} strokeWidth={4} />}
            {g.cut === 'patka' && <path d="M-46 24Q0 44 46 24M-36 -20Q0 6 36 -20" fill="none" stroke="#a81f33" strokeWidth={5} />}
            <path d="M-34 -24Q-16 -42 8 -40" fill="none" stroke="#fff" strokeWidth={7} opacity=".25" />
          </g>
        ) : (
          <g>
            <path d={g.cut === 'bob' ? 'M-54 44Q-62 -58 0 -58Q62 -58 54 44Q40 40 40 -14Q0 -24 -40 -14Q-40 40 -54 44Z' : 'M-53 4Q-58 -58 0 -58Q58 -58 53 4Q44 -22 10 -26Q-30 -26 -53 4Z'} fill={g.hair} />
            {[-18, 18].map((d) => (joy > 0.4 ? <path key={d} d={`M${d - 8} 4q8 -11 16 0`} fill="none" strokeWidth={5} /> : <ellipse key={d} cx={d} cy={2} rx={6} ry={8} fill={OUT} stroke="none" />))}
            <path d="M-16 20Q0 42 16 20Z" fill="#7a1530" strokeWidth={4} />
          </g>
        )}
        {g.cut === 'curl' && [...Array(9)].map((_, k) => <circle key={k} cx={Math.cos((k / 8) * Math.PI) * -46} cy={-Math.sin((k / 8) * Math.PI) * 40 - (b ? 4 : 20)} r={18} fill={g.hair} strokeWidth={4} />)}
        {g.cut === 'curl' && <path d={b ? 'M-44 0A44 46 0 0 1 44 0Z' : 'M-44 -20A44 32 0 0 1 44 -20Z'} fill={g.hair} stroke="none" />}
        {g.cut === 'patka' && <circle cy={-54} r={15} fill={g.hair} />}
        {g.hat && (
          <g transform="translate(6 -44) rotate(8)">
            <path d="M-30 0L0 -76L30 0Q0 12 -30 0Z" fill={g.hat} />
            <path d="M-20 -24L24 -14M-10 -50L14 -40" stroke={g.hat === HERS ? '#fff' : HERS} strokeWidth={8} />
            <circle cy={-78} r={10} fill="#fff" />
          </g>
        )}
      </g>
    </g>
  );
};
/** a balloon on a string */
export const Balloon: React.FC<{t: number; x: number; y: number; r?: number; c: string; seed?: number}> = ({t, x, y, r = 44, c, seed = 0}) => (
  <g transform={`translate(${x + sn(t, 3, seed) * 9} ${y}) rotate(${sn(t, 2.6, seed) * 5})`} stroke={OUT} strokeWidth={4}>
    <path d={`M0 ${r * 1.2}Q${sn(t, 1.4, seed) * 12} ${r * 2} 0 ${r * 3}`} fill="none" strokeWidth={3} />
    <ellipse rx={r} ry={r * 1.2} fill={c} />
    <path d={`M-8 ${r * 1.18}h16l-8 -9z`} fill={c} />
    <ellipse cx={-r * 0.35} cy={-r * 0.5} rx={r * 0.18} ry={r * 0.3} fill="#fff" stroke="none" opacity=".75" transform={`rotate(24 ${-r * 0.35} ${-r * 0.5})`} />
  </g>
);

/* ---- moving between shots ---- */
/** a whip pan: the first picture rushes out to the left while the second rushes in */
export const Whip: React.FC<{t: number; at: number; d?: number; dir?: 1 | -1; a: () => any; b: () => any}> = ({t, at, d = 0.34, dir = 1, a, b}) => {
  const p = eio(cl((t - at) / d));
  return (
    <g>
      {p < 1 && <g transform={`translate(${-dir * p * 1920} 0)`}>{a()}</g>}
      {p > 0 && <g transform={`translate(${dir * (1 - p) * 1920} 0)`}>{b()}</g>}
      {p > 0 && p < 1 && (
        <g opacity={Math.sin(p * Math.PI) * 0.8} fill="#fff">
          {[...Array(12)].map((_, i) => (
            <rect key={i} x={-200 + rnd(i * 3) * 900} y={rnd(i * 7) * 1060} width={700 + 700 * rnd(i)} height={8 + 14 * rnd(i * 5)} rx={8} />
          ))}
        </g>
      )}
    </g>
  );
};
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#fff'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={p < 1 ? `url(#${id})` : undefined}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );
/** inside the basket: sun through the gaps, dust in the light */
export const Inside: React.FC<{t: number; v: View; children: any}> = ({t, v, children}) => (
  <g>
    <Place id="cakeworld" v={v} d={1} />
    <Layer v={v}>
      <g style={{mixBlendMode: 'screen'}}>
        {[0, 1, 2, 3].map((i) => (
          <polygon key={i} points={`${420 + i * 300 + sn(t, 6, i * 0.3) * 40},150 ${500 + i * 300 + sn(t, 6, i * 0.3) * 40},150 ${700 + i * 270},1000 ${480 + i * 270},1000`} fill="#fff3c8" opacity={0.1 + 0.04 * sn(t, 3.1, i * 0.4)} />
        ))}
      </g>
      {children}
    </Layer>
    {[...Array(18)].map((_, i) => (
      <circle key={i} cx={(rnd(i) * 1900 + t * 12 * (rnd(i * 2) + 0.3)) % 1920} cy={(rnd(i * 5) * 1000 - t * 16 * rnd(i * 3) + 9000) % 1000} r={3 + 4 * rnd(i * 7)} fill="#fff" opacity={0.4 + 0.4 * sn(t, 2.4, rnd(i))} />
    ))}
  </g>
);
export {wedge};
