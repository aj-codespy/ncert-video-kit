// The cast, props and sets of "Who Painted the Moths Black?". The inspector and the places are painted (pictures.json);
// every moth, the robin and all the evidence are drawn here so that they can act.
import React from 'react';
import {Arc, Eye, Glow, Laugh, Pic, Txt, back, blink, cl, eio, eo, fontFamily, hOf, mix, mixc, pr, rnd, sn, type Mood, type P} from '@kit';

export const NAVY = '#1f1a33'; // the outline on everything drawn, like the dark edges in the paintings
export const PLUM = '#7d2a5c',
  HONEY = '#f2b134',
  MOSS = '#3f9c8a',
  SKY = '#7cc4ea',
  ROBIN = '#e8572c',
  BIRCH = '#fbf6ea';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ------------------------------------------------------------------ the inspector */
type Pose = 'enter' | 'magnify' | 'think' | 'ask' | 'wash' | 'hide' | 'aha' | 'close';
/** [x, y, gap] between the eyes, tilt of the head, where the mouth is (dx, dy from the eyes), whether brows are painted, whether the mouth shows */
const FACE: Record<Pose, {f: [number, number, number]; tilt?: number; m?: [number, number]; brow?: boolean; mouth?: boolean; eyes?: boolean}> = {
  enter: {f: [516, 137, 26], m: [10, 56], brow: true},
  magnify: {f: [606, 175, 25], tilt: 17, m: [4, 52], brow: true},
  think: {f: [226, 152, 35], brow: true, mouth: false},
  ask: {f: [162, 157, 32], tilt: -7, m: [6, 54], brow: true},
  wash: {f: [305, 157, 27], m: [8, 54]},
  hide: {f: [0, 0, 1], eyes: false, mouth: false},
  aha: {f: [325, 146, 34], m: [0, 56]},
  close: {f: [233, 148, 35], m: [0, 56]},
};
const RULER = 1330; // the standing height of "think" in its own pixels: gh means how tall she stands on screen
const dim = (id: Pose): [number, number] => {
  const W = ({enter: 796, magnify: 805, think: 452, ask: 754, wash: 619, hide: 784, aha: 623, close: 463} as Record<Pose, number>)[id];
  return [W, hOf(id, W)];
};
export type IMood = Mood | 'hmm' | 'smug';
const LENS = '#e6bda2';
const IFace: React.FC<{t: number; pose: Pose; mood: IMood; lx: number; ly: number; seed: number}> = ({t, pose, mood, lx, ly, seed}) => {
  const F = FACE[pose];
  if (F.eyes === false) return null;
  const [cx, cy, g] = F.f,
    s = g / 30,
    sh = mood === 'shock',
    ha = mood === 'happy' || mood === 'laugh',
    m = F.m || [0, 56];
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${F.tilt || 0}) scale(${s})`}>
      {[-1, 1].map((d) => (
        <Eye
          key={d}
          x={d * 30}
          y={1}
          r={sh ? 10.5 : 9}
          ry={sh ? 12.5 : 10.5}
          lx={lx}
          ly={ly}
          p={sh ? 0.42 : 0.62}
          skin={LENS}
          w="#fffaf2"
          pc="#2a1712"
          line="#3a1f16"
          closed={ha ? 1 : blink(t, seed)}
          happy={ha}
          lid={mood === 'sly' || mood === 'smug' ? 0.4 : mood === 'hmm' ? 0.22 : 0}
          brow={F.brow ? null : [0.9, mood === 'worry' ? d * 14 : mood === 'sly' || mood === 'hmm' ? d * -10 : sh ? 0 : d * 4, 0]}
          bc="#3b3436"
        />
      ))}
      {F.mouth === false ? null : (
        <g transform={`translate(${m[0] / s} ${m[1] / s})`}>
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * 34} cy={-12} rx={9} ry={5.5} fill="#e8604f" opacity={0.28} />
          ))}
          {sh ? (
            <ellipse cx={0} cy={2} rx={6.5} ry={8.5 + sn(t, 0.5) * 0.6} fill="#5e1f28" />
          ) : mood === 'laugh' ? (
            <Laugh x={0} y={-4} w={30} h={17} />
          ) : mood === 'worry' ? (
            <path d="M-12 2q4 -5 8 0t8 0t8 0" stroke="#7a2c35" strokeWidth={3.6} fill="none" strokeLinecap="round" />
          ) : mood === 'hmm' ? (
            <path d="M-10 1L9 -1" stroke="#7a2c35" strokeWidth={3.8} strokeLinecap="round" />
          ) : mood === 'sly' || mood === 'smug' ? (
            <path d="M-12 -1Q2 7 13 -5" stroke="#7a2c35" strokeWidth={3.8} fill="none" strokeLinecap="round" />
          ) : (
            <Arc x={0} y={-3} w={mood === 'happy2' ? 28 : 22} b={mood === 'happy2' || ha ? 11 : 7} s={3.6} c="#7a2c35" />
          )}
        </g>
      )}
    </g>
  );
};
/** Inspector Iyer. x, y = between her feet; gh = how tall she stands. bounce squashes her a little (landing, surprise). */
export const Iyer: React.FC<{
  t: number;
  pose: Pose;
  x: number;
  y: number;
  gh: number;
  mood?: IMood;
  lx?: number;
  ly?: number;
  flip?: boolean;
  a?: number;
  o?: number;
  seed?: number;
  sq?: number;
}> = ({t, pose, x, y, gh, mood = 'calm', lx = 0, ly = 0, flip, a = 0, o = 1, seed = 0.3, sq = 0}) => {
  if (o <= 0) return null;
  const [W, H] = dim(pose),
    k = gh / RULER,
    br = 1 + sn(t, 3.1, seed) * 0.006 - sq * 0.06;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.3, seed) * 0.5}) scale(${(flip ? -k : k) * (1 + sq * 0.04)} ${k * br}) translate(${-W / 2} ${-H})`}>
      <Pic id={pose} x={0} y={0} w={W} />
      <IFace t={t} pose={pose} mood={mood} lx={flip ? -lx : lx} ly={ly} seed={seed} />
    </g>
  );
};
/** where a pixel of a pose lands on screen (to put a moth in her palm or in her lens) */
export const iat = (pose: Pose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const [W, H] = dim(pose),
    k = gh / RULER;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** a soft shadow on the ground under someone */
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#3b2a52" opacity={o} />
);

/* ------------------------------------------------------------------ the moth */
const FORE: P[] = [
    [4, -22],
    [40, -37],
    [86, -33],
    [101, -18],
    [92, -2],
    [60, 13],
    [30, 16],
    [4, 6],
  ],
  HIND: P[] = [
    [4, 4],
    [34, 10],
    [62, 19],
    [67, 31],
    [54, 44],
    [28, 45],
    [6, 30],
  ];
const inside = (p: P, poly: P[]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i],
      [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const speckle = (poly: P[], n: number, seed: number) => {
  const out: [number, number, number][] = [];
  for (let i = 0; out.length < n && i < n * 8; i++) {
    const p: P = [rnd(i * 3.7 + seed) * 105, -40 + rnd(i * 5.3 + seed) * 88];
    if (inside(p, poly)) out.push([p[0], p[1], 0.9 + rnd(i * 2.1 + seed) * 2.3]);
  }
  return out;
};
const SF = speckle(FORE, 70, 1),
  SH = speckle(HIND, 26, 9);
const FPATH = 'M4 -22C36 -40 76 -38 101 -18C97 -6 82 8 60 13C40 17 18 15 4 6Z',
  HPATH = 'M4 4C30 9 60 16 67 31C62 44 32 47 6 30Z';
/** colours for the moths; put one <MothPaint/> in every scene */
export const MothPaint: React.FC = () => (
  <defs>
    <linearGradient id="mPale" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#fffdf6" />
      <stop offset=".55" stopColor="#ece5d4" />
      <stop offset="1" stopColor="#c9bfad" />
    </linearGradient>
    <linearGradient id="mDark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#5d5268" />
      <stop offset=".5" stopColor="#3a3142" />
      <stop offset="1" stopColor="#211b28" />
    </linearGradient>
    <radialGradient id="mBody" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#f6efe0" />
      <stop offset="1" stopColor="#9d917e" />
    </radialGradient>
    <radialGradient id="mBodyD" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#5a5064" />
      <stop offset="1" stopColor="#1b1520" />
    </radialGradient>
    <radialGradient id="pRed" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffb086" />
      <stop offset=".5" stopColor="#ee6a35" />
      <stop offset="1" stopColor="#b8391c" />
    </radialGradient>
    <linearGradient id="pBrown" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#c09468" />
      <stop offset="1" stopColor="#7d5634" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".5" stopColor="#e2a634" />
      <stop offset="1" stopColor="#94601a" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d9a06a" />
      <stop offset="1" stopColor="#8c5630" />
    </linearGradient>
    <linearGradient id="pPaper" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf5" />
      <stop offset="1" stopColor="#efe4cb" />
    </linearGradient>
    <radialGradient id="pGlass" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".7" />
      <stop offset=".6" stopColor="#d8f3f6" stopOpacity=".25" />
      <stop offset="1" stopColor="#8fd2dc" stopOpacity=".45" />
    </radialGradient>
    <radialGradient id="pLeaf" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#d4f2c2" />
      <stop offset="1" stopColor="#6fae86" />
    </radialGradient>
  </defs>
);
export type MFeel = 'calm' | 'happy' | 'shock' | 'sleep' | 'proud' | 'strain' | 'blank' | 'sly' | 'sneeze' | 'joy';
/**
 * A peppered moth seen from above, resting with its wings flat, as they do on bark.
 * dark: 0 pale peppered, 1 the black form. flap: 0 spread, 1 wings up (in flight). hide: how much the outline melts into the bark.
 */
export const Moth: React.FC<{
  t: number;
  x: number;
  y: number;
  s?: number;
  dark?: number;
  flap?: number;
  a?: number;
  feel?: MFeel;
  hide?: number;
  seed?: number;
  o?: number;
  look?: number;
  glow?: number;
  face?: boolean;
}> = ({t, x, y, s = 1, dark = 0, flap = 0, a = 0, feel = 'calm', hide = 0, seed = 0, o = 1, look = 0, glow = 0, face = true}) => {
  if (o <= 0 || s <= 0) return null;
  const fx = 1 - flap * 0.8,
    line = hide > 0 ? mixc(NAVY, dark > 0.5 ? '#2a2230' : '#d8d0bf', hide) : NAVY,
    lo = 1 - hide * 0.85,
    shut = feel === 'sleep' || feel === 'strain' || feel === 'sneeze' ? 1 : blink(t, rnd(seed) * 3),
    big = feel === 'shock' ? 1.3 : 1,
    sw = 2.6;
  const wing = (back: boolean) => (
    <g transform={`scale(${fx} 1)`}>
      <path d={HPATH} fill="url(#mPale)" stroke={line} strokeWidth={sw} strokeOpacity={lo} strokeLinejoin="round" />
      {SH.map(([px, py, r], i) => (
        <circle key={i} cx={px} cy={py} r={r * 0.9} fill="#2f2a38" opacity={0.75} />
      ))}
      <path d={FPATH} fill="url(#mPale)" stroke={line} strokeWidth={sw} strokeOpacity={lo} strokeLinejoin="round" />
      {SF.map(([px, py, r], i) => (
        <circle key={i} cx={px} cy={py} r={r} fill="#2f2a38" opacity={0.8} />
      ))}
      <path d="M22 -30Q30 -14 26 8M52 -34Q60 -12 50 12M78 -30Q84 -12 74 6" stroke="#2f2a38" strokeWidth={1.8} fill="none" opacity={0.55} strokeDasharray="5 4" />
      {dark > 0 && (
        <g opacity={dark}>
          <path d={HPATH} fill="url(#mDark)" stroke={line} strokeWidth={sw} strokeOpacity={lo} />
          <path d={FPATH} fill="url(#mDark)" stroke={line} strokeWidth={sw} strokeOpacity={lo} />
          {SF.filter((_, i) => i % 4 === 0).map(([px, py, r], i) => (
            <circle key={i} cx={px} cy={py} r={r * 0.8} fill="#8a7f94" opacity={0.35} />
          ))}
          <path d="M14 -24Q50 -36 92 -20" stroke="#8d82a0" strokeWidth={2.4} fill="none" opacity={0.35} strokeLinecap="round" />
        </g>
      )}
      {!back && <path d="M14 -24Q50 -38 92 -21" stroke="#fff" strokeWidth={2.6} fill="none" opacity={0.5 - dark * 0.3} strokeLinecap="round" />}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
      {glow > 0 && <Glow x={0} y={0} r={190} c="#fff6cf" o={glow} />}
      <g opacity={1 - hide * 0.88}>
      <g transform="scale(-1 1)">{wing(true)}</g>
      {wing(false)}
      <ellipse cx={0} cy={8} rx={8} ry={30} fill={dark > 0.5 ? 'url(#mBodyD)' : 'url(#mBody)'} stroke={line} strokeWidth={sw} strokeOpacity={lo} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M-6 ${12 + i * 7}Q0 ${15 + i * 7} 6 ${12 + i * 7}`} stroke={dark > 0.5 ? '#14101a' : '#6f6555'} strokeWidth={1.4} fill="none" opacity={0.6} />
      ))}
      {[-1, 1].map((d) => (
        <g key={d} stroke={line} strokeOpacity={lo} fill="none" strokeLinecap="round">
          <path d={`M${d * 4} -36Q${d * 10} -56 ${d * 24} ${-62 + sn(t, 1.7, seed + d * 0.2) * 2}`} strokeWidth={2.4} />
          {[0.3, 0.5, 0.7, 0.9].map((q) => (
            <path key={q} d={`M${d * (4 + 18 * q)} ${-36 - 24 * q}l${d * 5} 3`} strokeWidth={1.6} />
          ))}
        </g>
      ))}
      <circle cx={0} cy={-28} r={13} fill={dark > 0.5 ? 'url(#mBodyD)' : 'url(#mBody)'} stroke={line} strokeWidth={sw} strokeOpacity={lo} />
      </g>
      {face &&
        [-1, 1].map((d) =>
          shut > 0.6 || feel === 'joy' || feel === 'happy' ? (
            <path key={d} d={feel === 'joy' || feel === 'happy' ? `M${d * 6.5 - 4} -28q4 -5 8 0` : `M${d * 6.5 - 4} -29q4 3 8 0`} stroke="#120e18" strokeWidth={2.2} fill="none" strokeLinecap="round" />
          ) : feel === 'blank' ? (
            <g key={d}>
              <circle cx={d * 6.5} cy={-29} r={5.4} fill="#fff" stroke="#120e18" strokeWidth={1.1} />
              <circle cx={d * 6.5 + sn(t, 0.9, d * 0.25) * 2} cy={-29 + sn(t, 1.3) * 1.5} r={1.6} fill="#120e18" />
            </g>
          ) : (
            <g key={d}>
              <ellipse cx={d * 6.5} cy={-29} rx={5.4 * big} ry={6.2 * big} fill="#fff" stroke="#120e18" strokeWidth={1.1} />
              <circle cx={d * 6.5 + look * 2} cy={-28.5} r={3.1} fill="#120e18" />
              <circle cx={d * 6.5 + look * 2 + 1} cy={-30} r={1} fill="#fff" />
              {feel === 'sly' && <path d={`M${d * 6.5 - 6} -33L${d * 6.5 + 6} -31`} stroke={dark > 0.5 ? '#3a3142' : '#cfc5b2'} strokeWidth={5} />}
            </g>
          ),
        )}
      {face &&
        (feel === 'shock' || feel === 'sneeze' ? (
          <ellipse cx={0} cy={-19.5} rx={2.4} ry={3} fill="#120e18" />
        ) : feel === 'proud' || feel === 'joy' || feel === 'happy' ? (
          <path d="M-4 -21Q0 -16 4 -21" stroke="#120e18" strokeWidth={1.8} fill="#c0485a" strokeLinejoin="round" />
        ) : feel === 'strain' ? (
          <path d="M-4 -20h8" stroke="#120e18" strokeWidth={2} strokeLinecap="round" />
        ) : (
          <path d="M-3 -20.5Q0 -18.5 3 -20.5" stroke="#120e18" strokeWidth={1.6} fill="none" strokeLinecap="round" />
        ))}
    </g>
  );
};
/** wing beat for a flying moth */
export const beat = (t: number, seed = 0, speed = 9) => Math.abs(Math.sin(t * speed + seed * 3));
/** a moth that flies from one point to another and lands; returns nothing until a, rests after b */
export const Flight: React.FC<{t: number; a: number; b: number; from: P; to: P; s?: number; dark?: number; seed?: number; feel?: MFeel; hide?: number; glow?: number; arc?: number; restA?: number}> = ({
  t,
  a,
  b,
  from,
  to,
  s = 1,
  dark = 0,
  seed = 0,
  feel,
  hide = 0,
  glow = 0,
  arc = -160,
  restA = 0,
}) => {
  if (t < a) return null;
  const p = pr(t, a, b, eio),
    x = mix(from[0], to[0], p) + Math.sin(p * Math.PI * 3 + seed) * 40 * (1 - p),
    y = mix(from[1], to[1], p) + Math.sin(p * Math.PI) * arc,
    fl = t < b ? beat(t, seed) : t < b + 0.25 ? 0.5 * (1 - (t - b) / 0.25) : 0,
    ang = t < b ? (to[0] > from[0] ? 25 : -25) * (1 - p) + sn(t, 0.6, seed) * 8 : restA;
  return <Moth t={t} x={x} y={y} s={s} dark={dark} flap={fl} a={ang} seed={seed} feel={feel} hide={t > b ? hide : 0} glow={glow} />;
};

/* ------------------------------------------------------------------ the robin */
/** A robin seen from the side, facing right. x, y = between its feet. peck 0..1 dips the head; glasses 0..1 raises opera glasses. */
export const Robin: React.FC<{
  t: number;
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  peck?: number;
  glasses?: number;
  napkin?: boolean;
  feel?: 'calm' | 'happy' | 'shock' | 'shrug' | 'hungry' | 'full';
  look?: number;
  hop?: number;
  wing?: number;
  seed?: number;
}> = ({t, x, y, s = 1, flip, peck = 0, glasses = 0, napkin = true, feel = 'calm', look = 0, hop = 0, wing = 0, seed = 0}) => {
  const bob = sn(t, 1.6, seed) * 2 - hop,
    hd = peck * 38,
    sh = feel === 'shock',
    shut = feel === 'happy' || feel === 'full' ? 1 : blink(t, seed + 0.7);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={70} ry={9} fill="#3b2a52" opacity={hop > 4 ? 0.12 : 0.25} />
      <g stroke={NAVY} strokeWidth={4} strokeLinecap="round" fill="none">
        <path d={`M-8 ${-34 + bob}L-12 0M-12 0l-14 3M-12 0l10 4M18 ${-34 + bob}L16 0M16 0l-12 3M16 0l12 4`} stroke="#c2763a" strokeWidth={5} />
      </g>
      <g transform={`translate(0 ${bob})`}>
        <path d={`M-62 -84Q-120 ${-70 + sn(t, 2.3, seed) * 6} -138 -52Q-110 -46 -54 -54Z`} fill="url(#pBrown)" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={0} cy={-88} rx={74} ry={60} fill="url(#pBrown)" stroke={NAVY} strokeWidth={4.5} />
        <path d="M20 -136Q78 -128 76 -84Q72 -40 24 -32Q-20 -32 -30 -54Q10 -50 30 -80Q36 -110 20 -136Z" fill="url(#pRed)" />
        <path d="M-40 -46Q0 -26 40 -38Q20 -30 -10 -32Q-30 -36 -40 -46Z" fill="#fbf1de" opacity={0.95} />
        <g transform={`rotate(${-wing * 50} -20 -100)`}>
          <path d="M-50 -110Q-6 -122 28 -96Q2 -60 -58 -66Q-74 -88 -50 -110Z" fill="#8b5f3a" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-44 -92Q-10 -96 14 -86M-48 -78Q-16 -80 4 -74" stroke="#5e3c22" strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
        <g transform={`rotate(${hd} 36 -108)`}>
          <circle cx={44} cy={-138} r={44} fill="url(#pBrown)" stroke={NAVY} strokeWidth={4.5} />
          <path d="M60 -170Q96 -150 86 -110Q72 -96 50 -100Q72 -126 60 -170Z" fill="url(#pRed)" />
          <path d={`M82 -136L${112 + (feel === 'hungry' ? 4 : 0)} -128L82 ${-120}Z`} fill={HONEY} stroke={NAVY} strokeWidth={3.5} strokeLinejoin="round" />
          {feel === 'hungry' && <path d="M84 -126L108 -126" stroke={NAVY} strokeWidth={2.5} />}
          {glasses < 0.5 ? (
            shut > 0.6 ? (
              <path d="M44 -142q8 -7 16 0" stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : (
              <g>
                <ellipse cx={54} cy={-144} rx={sh ? 14 : 12} ry={sh ? 16 : 13.5} fill="#fff" stroke={NAVY} strokeWidth={2.5} />
                <circle cx={57 + look * 4} cy={-143} r={sh ? 6 : 7.5} fill="#16121f" />
                <circle cx={60 + look * 4} cy={-147} r={2.6} fill="#fff" />
              </g>
            )
          ) : null}
          {feel === 'shrug' && <path d="M34 -170q10 -8 22 -4M60 -172q10 -2 18 6" stroke={NAVY} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
          {glasses > 0 && (
            <g transform={`translate(${58} ${-144}) scale(${glasses}) rotate(-6)`}>
              <path d="M-6 6L-30 60" stroke="#94601a" strokeWidth={5} strokeLinecap="round" />
              {[0, 1].map((i) => (
                <g key={i} transform={`translate(${i * 8} ${i * -2})`}>
                  <rect x={-2} y={-13} width={22 + glasses * 16} height={26} rx={6} fill="url(#pBrass)" stroke={NAVY} strokeWidth={3} />
                  <ellipse cx={20 + glasses * 16} cy={0} rx={6} ry={13} fill="#bfe7f0" stroke={NAVY} strokeWidth={3} />
                </g>
              ))}
            </g>
          )}
        </g>
        {napkin && (
          <g transform={`rotate(${hd * 0.4} 36 -108)`}>
            <path d={`M44 -102L92 -100L${68 + sn(t, 1.2, seed) * 3} -40Z`} fill="#ffffff" stroke={NAVY} strokeWidth={3.5} strokeLinejoin="round" />
            <path d="M56 -98L70 -56M80 -100L72 -58" stroke="#b9d6e6" strokeWidth={2.5} />
            <circle cx={68} cy={-101} r={6} fill="#fff" stroke={NAVY} strokeWidth={3} />
          </g>
        )}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ the world, drawn */
/** a soft puff of smoke or soot; k grows it */
export const Puff: React.FC<{x: number; y: number; r: number; c?: string; o?: number}> = ({x, y, r, c = '#cfc8cf', o = 0.85}) => {
  const id = 'pf' + c.slice(1);
  return (
    <g opacity={o}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={c} stopOpacity=".95" />
          <stop offset=".6" stopColor={c} stopOpacity=".75" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={x - r * 0.5} cy={y + r * 0.15} r={r * 0.85} fill={`url(#${id})`} />
      <circle cx={x + r * 0.45} cy={y + r * 0.1} r={r * 0.9} fill={`url(#${id})`} />
      <circle cx={x} cy={y - r * 0.25} r={r} fill={`url(#${id})`} />
      <circle cx={x - r * 0.25} cy={y - r * 0.45} r={r * 0.4} fill="#fff" opacity={0.25} />
    </g>
  );
};
/** smoke rising from a chimney top at x, y; on 0..1 */
export const Smoke: React.FC<{t: number; x: number; y: number; on: number; s?: number; seed?: number; dark?: number}> = ({t, x, y, on, s = 1, seed = 0, dark = 0.4}) =>
  on <= 0.01 ? null : (
    <g opacity={on}>
      {[...Array(7)].map((_, i) => {
        const q = (t * 0.22 + i / 7 + rnd(seed)) % 1;
        return <Puff key={i} x={x + q * 140 * s + sn(t, 3, i * 0.3) * 10} y={y - q * 260 * s} r={(16 + q * 60) * s} c={mixc('#e9e4ea', '#4a4250', Math.round(dark * 8) / 8)} o={0.8 * Math.sin(q * Math.PI) ** 0.6} />;
      })}
    </g>
  );
/** a frilly lichen rosette that grows like a flower (g 0..1) */
export const Lichen: React.FC<{x: number; y: number; r: number; g: number; seed?: number; c?: string}> = ({x, y, r, g, seed = 0, c = '#bfe0c9'}) => {
  if (g <= 0) return null;
  const n = 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${g}) rotate(${rnd(seed) * 60})`}>
      {[...Array(n)].map((_, i) => {
        const an = (i / n) * Math.PI * 2,
          d = r * (0.55 + 0.2 * rnd(i + seed));
        return <circle key={i} cx={Math.cos(an) * d} cy={Math.sin(an) * d * 0.85} r={r * (0.3 + 0.25 * rnd(i * 3 + seed))} fill={c} stroke="#7fae9d" strokeWidth={1.6} />;
      })}
      <circle r={r * 0.62} fill={mixc(c, '#ffffff', 0.35)} />
      {[...Array(5)].map((_, i) => (
        <circle key={i} cx={(rnd(i * 7 + seed) - 0.5) * r} cy={(rnd(i * 9 + seed) - 0.5) * r * 0.8} r={r * 0.09} fill="#8fbfae" />
      ))}
    </g>
  );
};
/** soot lying over the few pale lichens painted on bark_dark, soft and dark (positions are on the painting) */
export const SOOTED: [number, number, number, number][] = [
  [630, 225, 170, 100],
  [405, 180, 90, 55],
  [1440, 120, 150, 90],
  [1680, 262, 80, 75],
  [1600, 345, 70, 65],
  [165, 540, 140, 100],
  [345, 855, 140, 100],
  [1380, 810, 110, 85],
  [1845, 780, 110, 90],
  [270, 60, 150, 60],
  [1850, 960, 110, 100],
  [1600, 150, 130, 70],
  [560, 960, 120, 70],
];
export const Soot: React.FC<{o?: number}> = ({o = 0.9}) => (
  <g opacity={o}>
    <defs>
      <radialGradient id="soot">
        <stop offset="0" stopColor="#2a2131" stopOpacity=".92" />
        <stop offset=".6" stopColor="#2f2534" stopOpacity=".7" />
        <stop offset="1" stopColor="#2f2534" stopOpacity="0" />
      </radialGradient>
    </defs>
    {SOOTED.map(([x, y, rx, ry], i) => (
      <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="url(#soot)" transform={`rotate(-22 ${x} ${y})`} />
    ))}
  </g>
);
/** sun shafts from the upper left, always slightly moving */
export const Shafts: React.FC<{t: number; o?: number; x?: number; c?: string}> = ({t, o = 0.22, x = 300, c = '#fff3c4'}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={o}>
    {[0, 1, 2, 3].map((i) => (
      <polygon
        key={i}
        points={`${x + i * 230 + sn(t, 8, i * 0.3) * 40},-40 ${x + 90 + i * 230 + sn(t, 8, i * 0.3) * 40},-40 ${x + 760 + i * 300},1120 ${x + 520 + i * 300},1120`}
        fill={c}
        opacity={0.5 + 0.3 * sn(t, 3.7, i * 0.21)}
      />
    ))}
  </g>
);
/** the inspector's notebook, open, seen from above; lines appear as they are written */
export const Notebook: React.FC<{t: number; x: number; y: number; s?: number; a?: number; rows: [string, number][]; title?: string; ink?: string}> = ({t, x, y, s = 1, a = 0, rows, title, ink = '#2a3a6a'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <rect x={-430} y={-280} width={880} height={590} rx={26} fill="#3b2a52" opacity={0.25} transform="translate(14 18)" />
    <rect x={-440} y={-290} width={880} height={580} rx={24} fill={PLUM} stroke={NAVY} strokeWidth={5} />
    <rect x={-418} y={-272} width={414} height={546} rx={10} fill="url(#pPaper)" stroke={NAVY} strokeWidth={3} />
    <rect x={4} y={-272} width={414} height={546} rx={10} fill="url(#pPaper)" stroke={NAVY} strokeWidth={3} />
    {[...Array(9)].map((_, i) => (
      <g key={i}>
        <path d={`M-398 ${-200 + i * 56}H-24M24 ${-200 + i * 56}H398`} stroke="#a9c6dc" strokeWidth={2} />
      </g>
    ))}
    <path d="M-370 -272V274M52 -272V274" stroke="#f0a0a0" strokeWidth={2} />
    {[...Array(7)].map((_, i) => (
      <circle key={i} cx={0} cy={-240 + i * 80} r={9} fill="#d9d9e0" stroke={NAVY} strokeWidth={2.5} />
    ))}
    {title && (
      <text x={-210} y={-212} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={PLUM}>
        {title}
      </text>
    )}
    {rows.map(([r, p], i) => {
      if (p <= 0) return null;
      const n = Math.round(r.length * cl(p));
      return (
        <text key={i} x={i < 4 && title ? -380 : 30} y={-150 + (title ? i : i) * 112} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={ink} fontStyle="italic">
          {r.slice(0, n)}
        </text>
      );
    })}
  </g>
);
/** a pencil, point at x, y */
export const Pencil: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = -40, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={3} strokeLinejoin="round">
    <path d="M0 0L14 -8L14 8Z" fill="#f3d6a6" />
    <path d="M0 0L5 -3L5 3Z" fill="#2a2a3a" stroke="none" />
    <rect x={14} y={-8} width={150} height={16} fill={HONEY} />
    <rect x={164} y={-8} width={18} height={16} fill="#c9c9d2" />
    <rect x={182} y={-8} width={18} height={16} rx={5} fill="#f08aa0" />
  </g>
);
/** a fine paint brush, bristles at x, y, wet with black paint */
export const Brush: React.FC<{t: number; x: number; y: number; a?: number; s?: number; drip?: number}> = ({t, x, y, a = -30, s = 1, drip = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={3} strokeLinejoin="round">
    <path d="M0 0Q10 -14 34 -10L34 10Q10 14 0 0Z" fill="#2a2230" />
    <rect x={34} y={-9} width={30} height={18} fill="url(#pBrass)" />
    <path d="M64 -7L230 -4L230 4L64 7Z" fill={ROBIN} />
    {drip > 0 && <ellipse cx={4} cy={14 + ((t * 40) % 30) * drip} rx={5} ry={7} fill="#2a2230" stroke="none" opacity={1 - ((t * 40) % 30) / 30} />}
  </g>
);
/** a hand-drawn question mark sign */
export const Ask: React.FC<{t: number; x: number; y: number; s?: number; c?: string; p?: number}> = ({t, x, y, s = 1, c = HONEY, p = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y + sn(t, 2.2) * 6}) rotate(${sn(t, 3.1) * 6}) scale(${s * p})`}>
      <text textAnchor="middle" y={60} fontFamily={fontFamily} fontWeight={800} fontSize={190} fill={c} stroke={NAVY} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">
        ?
      </text>
    </g>
  );
/** a big rubber stamp that lands with a thump */
export const Stamp: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 1, c = '#d93b4a', r = -10, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.22, eo),
    k = mix(2.4, 1, p),
    w = children.length * 44 + 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k * s})`} opacity={cl(p * 1.5)}>
      <rect x={-w / 2} y={-52} width={w} height={104} rx={16} fill="#fff8ee" fillOpacity={0.85} stroke={c} strokeWidth={10} />
      <rect x={-w / 2 + 12} y={-40} width={w - 24} height={80} rx={10} fill="none" stroke={c} strokeWidth={3} />
      <text textAnchor="middle" y={22} fontFamily={fontFamily} fontWeight={800} fontSize={64} fill={c} letterSpacing={4}>
        {children}
      </text>
    </g>
  );
};
/** a big word on a white card, navy letters: for the few words this film puts on screen */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; bg?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 64, c = NAVY, bg = '#fffaf0', r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, eio)),
    w = children.length * s * 0.6 + s * 1.2,
    h = s * 1.6;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={h * 0.3} fill="#3b2a52" opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.3} fill={bg} stroke={NAVY} strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
/** an evidence photo with a pin, a white border, and something drawn inside it */
export const Photo: React.FC<{x: number; y: number; w: number; h: number; a?: number; bg?: string; children?: any; id: string; pin?: string}> = ({x, y, w, h, a = 0, bg = '#e8f3f2', children, id, pin = ROBIN}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} fill="#3b2a52" opacity={0.22} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fffdf6" stroke={NAVY} strokeWidth={4} />
    <clipPath id={id}>
      <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 52} />
    </clipPath>
    <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 52} fill={bg} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle cx={0} cy={-h / 2 + 4} r={13} fill={pin} stroke={NAVY} strokeWidth={3} />
    <circle cx={-4} cy={-h / 2} r={4} fill="#fff" opacity={0.7} />
  </g>
);

/* ------------------------------------------------------------------ the model behind the wall of a hundred moths */
/**
 * A simple model, labelled as one on screen. Each year, on sooty bark a pale moth survives about 22% less often than a dark one;
 * on clean bark a dark moth survives about 18% less often. Soot rises after 1848 and clears after the clean air laws of the late 1950s.
 * A few of each form are always there (the share stays between 2 and 97 in 100), as the brief's sources say.
 */
export const soot = (yr: number) => cl((yr - 1848) / 30) * (1 - cl((yr - 1958) / 12));
export const darkShare = (yr: number) => {
  let p = 0.02;
  for (let y = 1850; y < Math.floor(yr); y++) {
    const s = soot(y),
      wd = mix(0.82, 1, s),
      wp = mix(1, 0.78, s);
    p = cl((p * wd) / (p * wd + (1 - p) * wp), 0.02, 0.97);
  }
  return p;
};
/** which of the 100 places in the wall hold a dark moth this year: the same places stay dark as the share grows */
const ORDER = [...Array(100)].map((_, i) => i).sort((a, b) => rnd(a * 7.31 + 2) - rnd(b * 7.31 + 2));
export const darkSet = (yr: number) => {
  const n = Math.round(darkShare(yr) * 100),
    s = new Set<number>();
  for (let i = 0; i < n; i++) s.add(ORDER[i]);
  return s;
};
/** the wall: 10 by 10 moths in a glass case, w wide, for the year yr; ring = the moth whose life we follow */
export const MothWall: React.FC<{t: number; x: number; y: number; w: number; yr: number; show?: number; ring?: number}> = ({t, x, y, w, yr, show = 1, ring = -1}) => {
  const D = darkSet(yr),
    c = w / 10,
    n = Math.round(darkShare(yr) * 100);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2 - 36} y={-w / 2 - 36} width={w + 72} height={w + 72 + 60} rx={22} fill="#3b2a52" opacity={0.25} transform="translate(12 16)" />
      <rect x={-w / 2 - 36} y={-w / 2 - 36} width={w + 72} height={w + 72 + 60} rx={22} fill="url(#pWood)" stroke={NAVY} strokeWidth={5} />
      <rect x={-w / 2 - 14} y={-w / 2 - 14} width={w + 28} height={w + 28} rx={8} fill={mixc('#f6efdc', '#cfc3ad', soot(yr) * 0.6)} stroke={NAVY} strokeWidth={3} />
      {[...Array(100)].map((_, i) => {
        const cx = -w / 2 + c * ((i % 10) + 0.5),
          cy = -w / 2 + c * (Math.floor(i / 10) + 0.5),
          q = cl(show * 12 - (i % 10) * 0.6 - Math.floor(i / 10) * 0.5);
        return q <= 0 ? null : (
          <g key={i}>
            <Moth t={t} x={cx} y={cy + 4} s={(c / 230) * q} dark={D.has(i) ? 1 : 0} seed={i} face={c > 60} />
            {ring === i && <circle cx={cx} cy={cy} r={c * 0.55} fill="none" stroke={HONEY} strokeWidth={6} />}
          </g>
        );
      })}
      <rect x={-w / 2 - 14} y={-w / 2 - 14} width={w + 28} height={w + 28} rx={8} fill="url(#pGlass)" opacity={0.5} />
      <text x={-w / 2} y={w / 2 + 68} fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#fff8e8">
        {Math.floor(yr)}
      </text>
      <text x={w / 2} y={w / 2 + 68} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#fff8e8">
        {`${n} dark in 100`}
      </text>
    </g>
  );
};

/* ------------------------------------------------------------------ props for the later scenes */
/** a small beetle on the crops; sleep tips it over, tough gives it a helmet */
export const Bug: React.FC<{t: number; x: number; y: number; s?: number; sleep?: number; tough?: boolean; seed?: number; shrug?: number}> = ({t, x, y, s = 1, sleep = 0, tough, seed = 0, shrug = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 0.7, seed) * 1.5}) rotate(${sleep * 160}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={26} ry={6} fill="#3b2a52" opacity={0.2 * (1 - sleep)} />
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 10} -6l${d * 14} 10M${d * 12} -14l${d * 16} 4M${d * 8} -20l${d * 14} -4`} stroke={NAVY} strokeWidth={3} strokeLinecap="round" />
    ))}
    <ellipse cx={0} cy={-14} rx={20} ry={16} fill={tough ? '#3f9c8a' : '#e0533c'} stroke={NAVY} strokeWidth={3} />
    <path d="M0 -30V2" stroke={NAVY} strokeWidth={2.5} />
    {[[-8, -18], [9, -12], [-6, -6]].map(([a, b], i) => (
      <circle key={i} cx={a} cy={b} r={3.4} fill={NAVY} />
    ))}
    <circle cx={0} cy={-34} r={11} fill="#2d2840" stroke={NAVY} strokeWidth={3} />
    {sleep > 0.5 ? (
      <path d="M-6 -35q3 3 5 0M2 -35q3 3 5 0" stroke="#fff" strokeWidth={2} fill="none" />
    ) : (
      <g>
        <circle cx={-4} cy={-36} r={3.4} fill="#fff" />
        <circle cx={5} cy={-36} r={3.4} fill="#fff" />
        <circle cx={-3.5} cy={-36} r={1.6} fill={NAVY} />
        <circle cx={5.5} cy={-36} r={1.6} fill={NAVY} />
      </g>
    )}
    {tough && <path d="M-13 -38Q-12 -54 0 -54Q12 -54 13 -38Z" fill={HONEY} stroke={NAVY} strokeWidth={2.5} />}
    {shrug > 0 && <path d={`M-24 ${-30 - shrug * 10}l-8 -6M24 ${-30 - shrug * 10}l8 -6`} stroke={NAVY} strokeWidth={3} strokeLinecap="round" />}
    {sleep > 0.5 &&
      [0, 1].map((i) => {
        const q = (t * 0.6 + rnd(seed) + i * 0.5) % 1;
        return (
          <Txt key={i} x={-20 - q * 20} y={-50 - q * 30} s={14 + q * 10} c="#fff" o={Math.sin(q * Math.PI)}>
            z
          </Txt>
        );
      })}
  </g>
);
/** a tractor with a spray boom, facing right; mist 0..1 */
export const Sprayer: React.FC<{t: number; x: number; y: number; s?: number; mist?: number}> = ({t, x, y, s = 1, mist = 1}) => {
  const wob = sn(t, 0.25) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={260} ry={20} fill="#3b2a52" opacity={0.25} />
      {mist > 0 &&
        [...Array(16)].map((_, i) => {
          const q = (t * 1.3 + rnd(i)) % 1;
          return <circle key={i} cx={-300 + rnd(i * 3) * 160 - q * 60} cy={-90 + q * 110} r={14 + q * 30} fill="#e9f7f4" opacity={mist * 0.6 * (1 - q)} />;
        })}
      <rect x={-330} y={-108} width={140} height={10} rx={5} fill="#8a96a8" stroke={NAVY} strokeWidth={3} />
      {[-320, -280, -240, -200].map((nx) => (
        <path key={nx} d={`M${nx} -98v12`} stroke={NAVY} strokeWidth={4} />
      ))}
      <g transform={`translate(0 ${wob})`}>
        <rect x={-200} y={-180} width={150} height={110} rx={18} fill="#e8f2f5" stroke={NAVY} strokeWidth={4} />
        <rect x={-188} y={-168} width={126} height={60} rx={12} fill="#9fd6e6" opacity={0.6} />
        <path d="M-60 -150H90L140 -90V-40H-60Z" fill={ROBIN} stroke={NAVY} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M-40 -230H70V-150H-40Z" fill="#bfe6f5" stroke={NAVY} strokeWidth={4.5} fillOpacity={0.7} />
        <path d="M-50 -236H80" stroke={NAVY} strokeWidth={8} strokeLinecap="round" />
        <rect x={100} y={-180} width={12} height={40} fill="#5a5a6a" stroke={NAVY} strokeWidth={3} />
      </g>
      {[
        [-20, -50, 54],
        [150, -36, 38],
      ].map(([wx, wy, r], i) => (
        <g key={i} transform={`translate(${wx} ${wy}) rotate(${t * 140})`}>
          <circle r={r} fill="#2d2840" stroke={NAVY} strokeWidth={4} />
          <circle r={r * 0.5} fill={HONEY} stroke={NAVY} strokeWidth={3} />
          <path d={`M0 ${-r * 0.5}V${r * 0.5}M${-r * 0.5} 0H${r * 0.5}`} stroke={NAVY} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};
/** a glass dish of bacteria seen from above; cells come from the caller */
export const Dish: React.FC<{x: number; y: number; r: number; children?: any; id: string}> = ({x, y, r, children, id}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={14} cy={22} rx={r + 20} ry={(r + 20) * 0.98} fill="#3b2a52" opacity={0.22} />
    <circle r={r + 18} fill="#eef9fb" stroke={NAVY} strokeWidth={5} />
    <circle r={r} fill="#fff3c8" stroke="#9fc9d2" strokeWidth={4} />
    <clipPath id={id}>
      <circle r={r - 4} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
    <path d={`M${-r * 0.7} ${-r * 0.55}A${r * 0.9} ${r * 0.9} 0 0 1 ${-r * 0.1} ${-r * 0.9}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);
/** one bacterium: a rounded rod with a face; shield = it survives the drug */
export const Germ: React.FC<{t: number; x: number; y: number; s?: number; a?: number; pop?: number; shield?: boolean; seed?: number}> = ({t, x, y, s = 1, a = 0, pop = 0, shield, seed = 0}) => {
  if (pop >= 1) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2, seed) * 6}) scale(${s * (1 + pop * 0.6)})`} opacity={1 - pop}>
      <rect x={-30} y={-15} width={60} height={30} rx={15} fill={shield ? '#7cc4ea' : '#a9db6a'} stroke={NAVY} strokeWidth={3} />
      <ellipse cx={-10} cy={-6} rx={12} ry={4} fill="#fff" opacity={0.5} />
      <circle cx={-6} cy={-2} r={3.6} fill="#fff" />
      <circle cx={6} cy={-2} r={3.6} fill="#fff" />
      <circle cx={-5.5} cy={-1.5} r={1.8} fill={NAVY} />
      <circle cx={6.5} cy={-1.5} r={1.8} fill={NAVY} />
      <path d={pop > 0 ? 'M-3 8a3 3 0 1 0 6 0a3 3 0 1 0 -6 0' : 'M-4 7q4 3 8 0'} stroke={NAVY} strokeWidth={2} fill="none" />
      {shield && <path d="M22 -20L36 -14V0Q36 12 22 18Q8 12 8 0V-14Z" fill={HONEY} stroke={NAVY} strokeWidth={2.5} />}
    </g>
  );
};
/** a baby pram, side view, facing right; babies is the number of little dark moths peeping out */
export const Pram: React.FC<{t: number; x: number; y: number; s?: number; babies?: number; dark?: number; roll?: number}> = ({t, x, y, s = 1, babies = 3, dark = 1, roll = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={110} ry={12} fill="#3b2a52" opacity={0.22} />
    {[-58, 58].map((wx) => (
      <g key={wx} transform={`translate(${wx} -26) rotate(${roll * 60})`}>
        <circle r={26} fill="#fff" stroke={NAVY} strokeWidth={4} />
        <path d="M0 -26V26M-26 0H26" stroke={NAVY} strokeWidth={2.5} />
      </g>
    ))}
    {[...Array(babies)].map((_, i) => (
      <Moth key={i} t={t} x={-40 + i * 36} y={-128 + Math.abs(sn(t, 0.9, i * 0.3)) * -10} s={0.36} dark={dark} seed={i + 40} a={(i - 1) * 12} feel="happy" />
    ))}
    <path d="M-100 -110Q-100 -40 -60 -40H70Q100 -40 104 -110Z" fill={PLUM} stroke={NAVY} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M-100 -110Q-96 -190 -10 -196Q-20 -150 -20 -110Z" fill="#a8426f" stroke={NAVY} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M104 -110L150 -160" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
    <path d="M-90 -84H96" stroke={HONEY} strokeWidth={6} />
  </g>
);
/** a sealed letter flying; label is written on it */
export const Letter: React.FC<{x: number; y: number; a?: number; s?: number; label: string; c?: string}> = ({x, y, a = 0, s = 1, label, c = '#d93b4a'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <rect x={-150} y={-90} width={310} height={196} rx={10} fill="#3b2a52" opacity={0.2} transform="translate(10 14)" />
    <rect x={-150} y={-95} width={300} height={190} rx={10} fill="url(#pPaper)" stroke={NAVY} strokeWidth={4.5} />
    <path d="M-150 -95L0 10L150 -95" fill="none" stroke={NAVY} strokeWidth={3.5} strokeLinejoin="round" />
    <circle cx={0} cy={10} r={22} fill={c} stroke={NAVY} strokeWidth={3} />
    <text x={0} y={72} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={38} fill={NAVY} fontStyle="italic">
      {label}
    </text>
    <rect x={92} y={-82} width={44} height={52} fill="#7cc4ea" stroke={NAVY} strokeWidth={2.5} />
  </g>
);
/** the desk lamp of an interview, warm and bright, aimed down-right */
export const DeskLamp: React.FC<{t: number; x: number; y: number; s?: number; on?: number}> = ({t, x, y, s = 1, on = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && (
      <g opacity={on} style={{mixBlendMode: 'screen'}}>
        <path d="M118 -250L420 0H-40L52 -230Z" fill="#fff1b8" opacity={0.32 + 0.04 * sn(t, 1.3)} />
      </g>
    )}
    <ellipse cx={0} cy={0} rx={70} ry={16} fill="url(#pBrass)" stroke={NAVY} strokeWidth={4} />
    <path d="M0 -8L-30 -170L80 -250" stroke={NAVY} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M0 -8L-30 -170L80 -250" stroke="url(#pBrass)" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={-30} cy={-170} r={10} fill={HONEY} stroke={NAVY} strokeWidth={3} />
    <g transform="translate(80 -250) rotate(40)">
      <path d="M-40 0Q-40 -54 0 -60Q40 -54 40 0Z" fill={MOSS} stroke={NAVY} strokeWidth={4.5} />
      <ellipse cx={0} cy={0} rx={40} ry={10} fill="#fff6c8" stroke={NAVY} strokeWidth={3} />
      {on > 0 && <Glow x={0} y={6} r={70} c="#fff3b0" o={on} />}
    </g>
  </g>
);
/** a tiny chair, front view */
export const Chair: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={0} cy={2} rx={60} ry={8} fill="#3b2a52" opacity={0.25} stroke="none" />
    <path d="M-40 0V-60M40 0V-60M-30 -10V-60M30 -10V-60" stroke="#8c5630" strokeWidth={7} />
    <rect x={-48} y={-70} width={96} height={16} rx={5} fill="url(#pWood)" />
    <rect x={-44} y={-160} width={88} height={92} rx={14} fill={PLUM} />
    <rect x={-32} y={-148} width={64} height={66} rx={10} fill="#a8426f" />
  </g>
);
/** a tiny bath tub with foam */
export const Tub: React.FC<{t: number; x: number; y: number; s?: number; foam?: number}> = ({t, x, y, s = 1, foam = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={120} ry={14} fill="#3b2a52" opacity={0.22} />
    {[-80, 80].map((fx) => (
      <path key={fx} d={`M${fx} -10l${fx > 0 ? 10 : -10} 14`} stroke={HONEY} strokeWidth={8} strokeLinecap="round" />
    ))}
    {foam > 0 &&
      [...Array(14)].map((_, i) => (
        <circle key={i} cx={-90 + i * 14} cy={-74 + sn(t, 1.3, i * 0.17) * 4 - rnd(i) * 18} r={(16 + rnd(i * 3) * 12) * foam} fill="#ffffff" stroke="#bfe2f0" strokeWidth={2} />
      ))}
    <path d="M-110 -70H110Q106 0 60 0H-60Q-106 0 -110 -70Z" fill="#f4fbff" stroke={NAVY} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M-96 -54Q-90 -16 -50 -12" stroke="#bfe2f0" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M-116 -72H116" stroke={NAVY} strokeWidth={8} strokeLinecap="round" />
    {foam > 0 &&
      [...Array(6)].map((_, i) => {
        const q = (t * 0.5 + rnd(i * 5)) % 1;
        return <circle key={i} cx={-60 + rnd(i * 9) * 120 + sn(t, 1, i) * 10} cy={-90 - q * 200} r={6 + rnd(i) * 10} fill="none" stroke="#9ed6ee" strokeWidth={2.5} opacity={1 - q} />;
      })}
  </g>
);
/** a short soft wave of wipe: a soft edge that sweeps across the screen, for soot rolling over the wood */
export const sweep = (t: number, a: number, b: number) => pr(t, a, b, eio);
