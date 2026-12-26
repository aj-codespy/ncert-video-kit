// The cast, props and skies of "Who Is Stealing the Stars?". The detective and the places are painted; stars, the thief and every prop are drawn here so they can act.
import React from 'react';
import {Face, Glow, KFace, fontFamily, Pic, back, blink, cl, ei, eo, hOf, mix, mixc, pr, rnd, sc, sn, type Mood, type P} from '@kit';

export const NAVY = '#0b1030'; // the dark outline used on drawn things, as in the paintings
export const GOLDL = '#ffc65a';
export const CORAL = '#ff7a6b';
export const CYAN = '#7fe8ff';
export const SILVER = '#eef4ff';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const fade = (t: number, a: number, b: number, d = 0.3) => pr(t, a, a + d) * (1 - pr(t, b - d, b));

/* ---------------- shared colours: put one <Paint/> in every scene ---------------- */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="sHalo">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".9" />
      <stop offset=".18" stopColor="#dfe9ff" stopOpacity=".45" />
      <stop offset=".5" stopColor="#9fb8ff" stopOpacity=".12" />
      <stop offset="1" stopColor="#9fb8ff" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="sAmber">
      <stop offset="0" stopColor="#ffd890" stopOpacity=".9" />
      <stop offset=".4" stopColor="#ff9a50" stopOpacity=".35" />
      <stop offset="1" stopColor="#ff7a40" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="sStarBody" cx=".38" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#f3f6ff" />
      <stop offset="1" stopColor="#a9b8e6" />
    </radialGradient>
    <radialGradient id="sSun" cx=".4" cy=".35" r=".75">
      <stop offset="0" stopColor="#fffbe8" />
      <stop offset=".35" stopColor="#fff0b0" />
      <stop offset=".75" stopColor="#ffb848" />
      <stop offset="1" stopColor="#ff7a2a" />
    </radialGradient>
    <linearGradient id="sGlove" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#5a5f78" />
      <stop offset=".45" stopColor="#24283a" />
      <stop offset="1" stopColor="#0c0e18" />
    </linearGradient>
    <linearGradient id="sThief" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffb26b" stopOpacity=".55" />
      <stop offset=".45" stopColor="#ff8a5c" stopOpacity=".8" />
      <stop offset="1" stopColor="#ffd27a" stopOpacity=".95" />
    </linearGradient>
    <linearGradient id="sSack" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#4a3c78" />
      <stop offset=".6" stopColor="#261c4c" />
      <stop offset="1" stopColor="#120c2a" />
    </linearGradient>
    <linearGradient id="sMetal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5d6b8a" />
      <stop offset=".5" stopColor="#2b3350" />
      <stop offset="1" stopColor="#141a30" />
    </linearGradient>
    <linearGradient id="sDome" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#f2f5ff" />
      <stop offset=".55" stopColor="#b9c4e0" />
      <stop offset="1" stopColor="#5e6a92" />
    </linearGradient>
    <linearGradient id="sSkyGlow" x1="0" x2="0" y1="1" y2="0">
      <stop offset="0" stopColor="#ff9a4a" stopOpacity=".95" />
      <stop offset=".35" stopColor="#d9604a" stopOpacity=".6" />
      <stop offset=".75" stopColor="#5a2a5a" stopOpacity=".25" />
      <stop offset="1" stopColor="#2a1440" stopOpacity="0" />
    </linearGradient>
    <linearGradient id="sNightTop" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#030616" stopOpacity=".95" />
      <stop offset=".55" stopColor="#0a1236" stopOpacity=".55" />
      <stop offset="1" stopColor="#0a1236" stopOpacity="0" />
    </linearGradient>
    <filter id="gNight" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values=".80 0 0 0 0  0 .80 0 0 .005  0 0 .92 0 .03  0 0 0 1 0" />
    </filter>
    <filter id="gWarm" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values=".98 0 0 0 .03  0 .9 0 0 .01  0 0 .8 0 0  0 0 0 1 0" />
    </filter>
    {(['C', 'A', 'W'] as const).map((k) => (
      <filter key={k} id={'rim' + k} x="-10%" y="-10%" width="120%" height="120%">
        <feFlood floodColor={k === 'C' ? '#8ff0ff' : k === 'A' ? '#ffb45a' : '#fff0d0'} />
        <feComposite in2="SourceAlpha" operator="in" />
        <feGaussianBlur stdDeviation="5" />
      </filter>
    ))}
  </defs>
);

/* ---------------- the detective ---------------- */
export type Pose = 'sneak' | 'torch' | 'lens' | 'gaze' | 'accuse' | 'switch';
const SKIN = '#cd8a5b',
  BROW = '#1d1b2a';
// [x, y, gap, size, tilt] read off the pictures: the point between the eyes and half the distance between them
const FACE: Partial<Record<Pose, [number, number, number, number, number]>> = {
  sneak: [541, 184, 27, 1.1, 0],
  torch: [372, 346, 30, 1.18, -6],
  lens: [626, 214, 30, 1.18, 9],
  accuse: [357, 198, 33, 1.22, 0],
};
const RULER_H = 2032; // the accuse picture is the ruler: gh means how tall he stands on screen
const dim = (id: string): [number, number] => {
  const W = 1 / sc(id, 1);
  return [W, hOf(id, 1) * W];
};
/** where a pixel of a pose lands on screen (x,y = between the feet) */
export const at = (pose: Pose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const [W, H] = dim(pose),
    k = gh / RULER_H;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** hand points of each pose, in picture pixels */
export const HAND = {
  torchLens: [846, 58] as P, // the glass of the torch
  torchAng: -18, // the torch points up-right at this angle (degrees)
  glass: [776, 286] as P, // centre of the magnifying glass
  glassR: 50,
  finger: [913, 190] as P, // accuse: tip of the pointing finger
  press: [729, 149] as P, // switch: tip of the pressing finger
};
/**
 * The detective. rim = colour of the light along his edge ('C' cyan, 'A' amber, 'W' warm white), grade = night or warm.
 * Small life is always on: breath, a sway, a blink.
 */
export const Det: React.FC<{
  t: number;
  pose: Pose;
  x: number;
  y: number;
  gh: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  flip?: boolean;
  rim?: 'C' | 'A' | 'W' | null;
  rx?: number;
  grade?: 'gNight' | 'gWarm' | null;
  o?: number;
  a?: number;
  shadow?: number;
  seed?: number;
}> = ({t, pose, x, y, gh, mood = 'calm', lx = 0.5, ly = 0, flip, rim = 'C', rx = -7, grade = 'gNight', o = 1, a = 0, shadow = 0.45, seed = 0.3}) => {
  if (o <= 0) return null;
  const [W, H] = dim(pose),
    k = gh / RULER_H,
    sway = sn(t, 3.4, seed) * 0.5 + a,
    br = 1 + sn(t, 2.9, seed) * 0.004,
    f = FACE[pose];
  const body = (
    <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${flip ? -k : k} ${k * br}) translate(${-W / 2} ${-H})`}>
      <Pic id={pose} x={0} y={0} w={W} />
      {f && (
        <g transform={`translate(${f[0]} ${f[1]}) rotate(${f[4]}) scale(${f[3]})`}>
          <KFace t={t} cx={0} cy={0} g={f[2] / f[3]} mood={mood} lx={lx} ly={ly} skin={SKIN} bc={BROW} mc="#7a2e2a" seed={seed} />
        </g>
      )}
      {pose === 'switch' && <ProfileEye t={t} seed={seed} mood={mood} />}
    </g>
  );
  return (
    <g opacity={cl(o)}>
      {shadow > 0 && <ellipse cx={x} cy={y + 4} rx={gh * 0.2} ry={gh * 0.022} fill="#02040e" opacity={shadow} />}
      {rim && (
        <g transform={`translate(${rx} ${-Math.abs(rx) * 0.4})`} opacity={0.8}>
          <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${flip ? -k : k} ${k * br}) translate(${-W / 2} ${-H})`} filter={`url(#rim${rim})`}>
            <Pic id={pose} x={0} y={0} w={W} />
          </g>
        </g>
      )}
      <g filter={grade ? `url(#${grade})` : undefined}>{body}</g>
    </g>
  );
};
/** his eye and brow, seen from the side, for the switch pose */
const ProfileEye: React.FC<{t: number; seed: number; mood: Mood}> = ({t, seed, mood}) => {
  const shut = blink(t, seed),
    happy = mood === 'happy' || mood === 'happy2' || mood === 'laugh';
  return (
    <g transform="translate(347 181)">
      <path d={`M-20 -26Q-2 ${-36 - (mood === 'shock' ? 6 : 0)} 20 -27`} stroke={BROW} strokeWidth={8} fill="none" strokeLinecap="round" />
      {happy || shut > 0.6 ? (
        <path d="M-12 0Q0 -9 12 0" stroke="#1c1c33" strokeWidth={5} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <path d="M-13 0Q-2 -14 13 -3Q4 11 -13 0Z" fill="#fff" stroke="#1c1c33" strokeWidth={3} strokeLinejoin="round" />
          <circle cx={6} cy={-2} r={6.5} fill="#2a1a12" />
          <circle cx={8} cy={-4} r={2.2} fill="#fff" />
        </g>
      )}
    </g>
  );
};

/* ---------------- stars ---------------- */
/** one star: a soft halo, a hot core and, if bright, four thin spikes. b = brightness 0..1 */
export const StarPt: React.FC<{x: number; y: number; b?: number; c?: string; t?: number; seed?: number; o?: number; s?: number}> = ({x, y, b = 0.6, c = SILVER, t = 0, seed = 0, o = 1, s = 1}) => {
  if (o <= 0.01 || b <= 0) return null;
  const tw = 1 + 0.18 * sn(t, 1.3 + rnd(seed) * 1.7, rnd(seed * 3)),
    r = (2 + b * 6) * s * tw;
  return (
    <g opacity={cl(o)}>
      {b > 0.35 && <circle cx={x} cy={y} r={r * 5} fill="url(#sHalo)" opacity={0.5 + b * 0.4} />}
      {b > 0.6 && (
        <path
          d={`M${x - r * 4.5} ${y}L${x + r * 4.5} ${y}M${x} ${y - r * 4.5}L${x} ${y + r * 4.5}`}
          stroke={c}
          strokeWidth={Math.max(1, r * 0.22)}
          strokeLinecap="round"
          opacity={0.55 * tw}
        />
      )}
      <circle cx={x} cy={y} r={r} fill={c} />
      <circle cx={x} cy={y} r={r * 0.5} fill="#fff" />
    </g>
  );
};
/**
 * A field of stars in a box. Most are faint, a few are bright, as in a real sky.
 * glow = how bright the sky behind them is: a star fainter than the sky disappears. rot turns the field about (cx, cy).
 */
export const Field: React.FC<{t: number; n: number; x0?: number; y0?: number; w?: number; h?: number; seed?: number; glow?: number; rot?: number; cx?: number; cy?: number; s?: number; o?: number; show?: number}> = ({
  t, n, x0 = 0, y0 = 0, w = 1920, h = 1080, seed = 0, glow = 0, rot = 0, cx = 960, cy = 540, s = 1, o = 1, show = 1,
}) => {
  const g = (rot * Math.PI) / 180,
    C = Math.cos(g),
    S = Math.sin(g);
  return (
    <g opacity={o}>
      {[...Array(n)].map((_, i) => {
        if (rnd(i * 1.31 + seed * 7) > show) return null;
        const b = Math.pow(rnd(i * 2.7 + seed), 3.2),
          vis = cl((b - glow * 0.9) / 0.12);
        if (vis <= 0.02) return null;
        const px = x0 + rnd(i + seed) * w - cx,
          py = y0 + rnd(i * 3.3 + seed) * h - cy,
          X = cx + px * C - py * S,
          Y = cy + px * S + py * C;
        const col = rnd(i * 5.1 + seed) < 0.12 ? '#ffd9b0' : rnd(i * 6.3 + seed) < 0.15 ? '#cfe0ff' : SILVER;
        if (b < 0.3) return <circle key={i} cx={X} cy={Y} r={(1.1 + b * 4) * s} fill={col} opacity={vis * (0.45 + 0.5 * Math.abs(sn(t, 2 + rnd(i) * 3, rnd(i * 4))))} />;
        return <StarPt key={i} x={X} y={Y} b={b} c={col} t={t} seed={i} o={vis} s={s} />;
      })}
    </g>
  );
};
/** the Milky Way: a soft band of light and dust along a line from a to b */
export const MilkyWay: React.FC<{t: number; a: P; b: P; w?: number; o?: number; seed?: number}> = ({t, a, b, w = 260, o = 1, seed = 3}) => {
  if (o <= 0) return null;
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    L = Math.hypot(dx, dy),
    ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <g opacity={o} transform={`translate(${a[0]} ${a[1]}) rotate(${ang})`}>
      {[...Array(22)].map((_, i) => {
        const q = i / 21;
        return <ellipse key={'c' + i} cx={q * L + sn(t, 19, i * 0.1) * 6} cy={(rnd(i + seed) - 0.5) * w * 0.4} rx={w * (0.8 + rnd(i * 3) * 0.6)} ry={w * (0.35 + rnd(i * 5) * 0.25)} fill="url(#sHalo)" opacity={0.2 + 0.25 * Math.sin(q * Math.PI)} />;
      })}
      {[...Array(9)].map((_, i) => (
        <ellipse key={'d' + i} cx={rnd(i * 7 + seed) * L} cy={(rnd(i * 2) - 0.5) * w * 0.25} rx={w * 0.7} ry={w * 0.06 + rnd(i) * 10} fill="#0a0820" opacity={0.18} transform={`rotate(${(rnd(i * 9) - 0.5) * 16} ${rnd(i * 7 + seed) * L} 0)`} />
      ))}
      {[...Array(420)].map((_, i) => {
        const q = rnd(i * 1.7 + seed),
          spread = (rnd(i * 2.9 + seed) + rnd(i * 4.1 + seed) + rnd(i * 6.7) - 1.5) * w * 0.55;
        return <circle key={i} cx={q * L} cy={spread} r={0.9 + rnd(i * 3.3) * 1.9} fill={i % 7 ? '#eef2ff' : '#ffe2c0'} opacity={0.35 + 0.5 * Math.abs(sn(t, 2.5 + rnd(i) * 3, rnd(i)))} />;
      })}
    </g>
  );
};

/* ---------------- true star positions ---------------- */
type Sd = {n: string; ra: number; de: number; m: number; c?: string};
export const ORION: Sd[] = [
  {n: 'Betelgeuse', ra: 5.919, de: 7.41, m: 0.5, c: '#ffab6b'},
  {n: 'Bellatrix', ra: 5.419, de: 6.35, m: 1.6},
  {n: 'Alnitak', ra: 5.679, de: -1.94, m: 1.8},
  {n: 'Alnilam', ra: 5.604, de: -1.2, m: 1.7},
  {n: 'Mintaka', ra: 5.533, de: -0.3, m: 2.2},
  {n: 'Saiph', ra: 5.796, de: -9.67, m: 2.1},
  {n: 'Rigel', ra: 5.242, de: -8.2, m: 0.1, c: '#cfe2ff'},
  {n: 'Meissa', ra: 5.585, de: 9.93, m: 3.4},
];
export const CMA: Sd[] = [
  {n: 'Sirius', ra: 6.752, de: -16.72, m: -1.46, c: '#e6f0ff'},
  {n: 'Mirzam', ra: 6.378, de: -17.96, m: 2.0},
  {n: 'Muliphein', ra: 7.062, de: -15.63, m: 4.1},
  {n: 'Adhara', ra: 6.977, de: -28.97, m: 1.5},
  {n: 'Wezen', ra: 7.14, de: -26.39, m: 1.8},
  {n: 'Aludra', ra: 7.402, de: -29.3, m: 2.4},
  {n: 'Furud', ra: 6.338, de: -30.06, m: 3.0},
];
export const DIPPER: Sd[] = [
  {n: 'Dubhe', ra: 11.062, de: 61.75, m: 1.8},
  {n: 'Merak', ra: 11.031, de: 56.38, m: 2.4},
  {n: 'Phecda', ra: 11.897, de: 53.69, m: 2.4},
  {n: 'Megrez', ra: 12.257, de: 57.03, m: 3.3},
  {n: 'Alioth', ra: 12.9, de: 55.96, m: 1.8},
  {n: 'Mizar', ra: 13.399, de: 54.93, m: 2.2},
  {n: 'Alkaid', ra: 13.792, de: 49.31, m: 1.9},
];
export const POLARIS: Sd = {n: 'Polaris', ra: 2.53, de: 89.26, m: 2.0};
/** a patch of sky facing south: east is left. s = pixels per degree, centred on (ra0, de0) at (x, y) */
export const radec = (d: Sd, ra0: number, de0: number, s: number, x: number, y: number): P => [
  x - (d.ra - ra0) * 15 * Math.cos((de0 * Math.PI) / 180) * s,
  y - (d.de - de0) * s,
];
/** the sky round the pole, facing north: lst = sidereal time in hours; stars turn counter-clockwise as lst grows */
export const polar = (d: Sd, lst: number, s: number, x: number, y: number): P => {
  const H = ((lst - d.ra) * 15 * Math.PI) / 180,
    r = (90 - d.de) * s;
  return [x - r * Math.sin(H), y - r * Math.cos(H)];
};
/** brightness 0..1 from a magnitude */
export const magB = (m: number) => cl(0.55 + (2.4 - m) * 0.16, 0.3, 1);

/** a line of starlight drawn from a to b, growing with p */
export const Link: React.FC<{a: P; b: P; p: number; c?: string; w?: number; o?: number}> = ({a, b, p, c = '#9fdcff', w = 4, o = 0.8}) =>
  p <= 0 ? null : (
    <g opacity={o} strokeLinecap="round">
      <path d={`M${a[0]} ${a[1]}L${mix(a[0], b[0], p)} ${mix(a[1], b[1], p)}`} stroke={c} strokeWidth={w * 3.2} opacity={0.18} />
      <path d={`M${a[0]} ${a[1]}L${mix(a[0], b[0], p)} ${mix(a[1], b[1], p)}`} stroke={c} strokeWidth={w} />
    </g>
  );

/* ---------------- characters drawn in code ---------------- */
/** a star with a face, for the identity parade */
export const StarGuy: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood; lx?: number; ly?: number; seed?: number; hot?: number; spin?: number; card?: string; sweat?: number}> = ({
  t, x, y, r, mood = 'calm', lx = 0, ly = 0, seed = 0, hot = 0, spin = 0, card, sweat = 0,
}) => {
  const pts = [...Array(10)]
    .map((_, i) => {
      const q = i % 2 ? 0.5 : 1,
        g = (i * Math.PI) / 5 - Math.PI / 2;
      return `${(Math.cos(g) * q).toFixed(3)},${(Math.sin(g) * q).toFixed(3)}`;
    })
    .join(' ');
  const bob = sn(t, 2.2, rnd(seed)) * r * 0.04;
  return (
    <g transform={`translate(${x} ${y + bob})`}>
      <circle r={r * (2.6 + hot * 1.2)} fill="url(#sHalo)" opacity={0.55 + hot * 0.4} />
      {hot > 0 &&
        [...Array(12)].map((_, i) => (
          <path key={i} d={`M0 ${-r * 1.15}L0 ${-r * (1.35 + 0.35 * hot + 0.12 * sn(t, 0.5, i * 0.2))}`} stroke="#fff6c8" strokeWidth={r * 0.07} strokeLinecap="round" opacity={hot} transform={`rotate(${i * 30 + t * 20})`} />
        ))}
      <g transform={`rotate(${spin + sn(t, 3.1, rnd(seed * 2)) * 4}) scale(${r})`}>
        <polygon points={pts} fill="url(#sStarBody)" stroke="#5a6aa8" strokeWidth={0.06} strokeLinejoin="round" />
        <polygon points={pts} fill="#fff" transform="translate(-.06 -.08) scale(.45)" opacity={0.6} />
      </g>
      <g transform={`translate(0 ${r * 0.08})`}>
        <Face t={t} r={r * 0.95} mood={mood} lx={lx} ly={ly} skin="#f3f6ff" ink="#26305e" seed={seed} gap={0.26} />
      </g>
      {sweat > 0 && <path d={`M${r * 0.42} ${-r * 0.2 + ((t * 40) % (r * 0.3))}q${r * 0.08} ${r * 0.12} 0 ${r * 0.16}q${-r * 0.08} ${-r * 0.04} 0 ${-r * 0.16}`} fill="#9fe0ff" opacity={sweat} />}
      {card && (
        <g transform={`translate(0 ${r * 1.12}) rotate(${sn(t, 2.6, rnd(seed)) * 3})`}>
          <path d={`M${-r * 0.3} ${-r * 0.2}L0 ${-r * 0.45}L${r * 0.3} ${-r * 0.2}`} stroke="#c8d0e8" strokeWidth={4} fill="none" />
          <rect x={-r * 0.42} y={-r * 0.2} width={r * 0.84} height={r * 0.52} rx={8} fill="#101634" stroke="#c8d0e8" strokeWidth={4} />
          <text textAnchor="middle" y={r * 0.2} fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.36} fill="#ffe7a0">
            {card}
          </text>
        </g>
      )}
    </g>
  );
};
/** a black glove that reaches down from above and closes on a star. grab 0 open → 1 fist */
export const Glove: React.FC<{x: number; y: number; s?: number; grab: number; a?: number}> = ({x, y, s = 1, grab, a = 0}) => {
  const f = (i: number) => {
    const bend = grab * (50 + i * 6);
    return `rotate(${(i - 1.5) * 13 + (grab * (i - 1.5) * -6)})`.concat(` translate(0 ${-grab * 14}) rotate(${bend * (i % 2 ? 1 : 0.9)} 0 60)`);
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {/* sleeve up out of frame */}
      <path d="M-60 -60L-74 -900H74L60 -60Z" fill="#161a2c" stroke={CYAN} strokeOpacity=".6" strokeWidth={5} />
      <path d="M-40 -80L-48 -900" stroke="#3a4266" strokeWidth={14} />
      <rect x={-72} y={-92} width={144} height={40} rx={16} fill="#2b3566" stroke={NAVY} strokeWidth={5} />
      <path d="M-60 -60Q-70 30 -40 70H40Q70 30 60 -60Z" fill="url(#sGlove)" stroke={NAVY} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${-36 + i * 24} 60) ${f(i)}`}>
          <rect x={-12} y={-4} width={24} height={i === 0 || i === 3 ? 74 : 88} rx={12} fill="url(#sGlove)" stroke={NAVY} strokeWidth={5} />
          <path d="M-4 10V52" stroke="#6a7ac0" strokeWidth={4} opacity={0.6} />
        </g>
      ))}
      <g transform={`translate(-58 10) rotate(${30 - grab * 50})`}>
        <rect x={-14} y={-6} width={28} height={70} rx={14} fill="url(#sGlove)" stroke={NAVY} strokeWidth={5} />
      </g>
      <path d="M-44 -50Q-50 10 -32 50" stroke={CYAN} strokeWidth={5} fill="none" opacity={0.55} />
    </g>
  );
};
/** a fingerprint left on the sky: loops round a core, with small breaks, as a real print has */
export const Print: React.FC<{x: number; y: number; r: number; p: number; c?: string}> = ({x, y, r, p, c = '#ffcf7a'}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(-14)`} fill="none" stroke={c} strokeWidth={r * 0.055} strokeLinecap="round" opacity={p}>
      <ellipse rx={r * 1.25} ry={r * 1.55} fill={c} fillOpacity={0.08} stroke="none" />
      {[...Array(9)].map((_, i) => {
        const k = 0.12 + i * 0.13;
        return <ellipse key={i} cx={0} cy={r * 0.06 * i} rx={r * k} ry={r * k * 1.3} strokeDasharray={`${r * (1.2 + i * 0.5)} ${r * 0.12}`} strokeDashoffset={i * r * 0.37} pathLength={undefined} />;
      })}
    </g>
  );

/**
 * The thief: a tall cat-burglar made only of city glow. Its coat is full of tiny lit windows and fades into the glow at the bottom.
 * sack = how open the sack is, lean = degrees it leans, grin 0..1, shh = finger to its lips 0..1
 */
export const Thief: React.FC<{t: number; x: number; y: number; s?: number; lean?: number; sack?: number; o?: number; grin?: number; look?: number; seed?: number; shh?: number; step?: number}> = ({
  t, x, y, s = 1, lean = 0, sack = 0, o = 1, grin = 0.5, look = 0, seed = 0, shh = 0, step = 0,
}) => {
  if (o <= 0) return null;
  const sh = blink(t, 1.7),
    breathe = 1 + sn(t, 3.3) * 0.012,
    hem = (i: number) => sn(t, 1.7 + i * 0.13, i * 0.21) * 16 + Math.sin(step + i) * 10 * (step ? 1 : 0);
  // hood with a pointed back, broad shoulders, a long coat that flares into the glow
  const body = `M-40 -930C-10 -990 70 -985 96 -930C118 -885 116 -840 104 -800C150 -790 210 -760 226 -690C250 -560 250 -380 270 -200C285 -90 300 -30 320 0${[...Array(8)]
    .map((_, i) => `Q${300 - i * 80 - 40} ${30 + hem(i)} ${300 - (i + 1) * 80} ${hem(i + 1) * 0.6}`)
    .join('')}C-330 -60 -300 -260 -260 -460C-230 -620 -200 -740 -120 -790C-150 -830 -120 -880 -80 -900C-110 -940 -140 -990 -40 -930Z`;
  const id = 'th' + seed;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${lean}) scale(${s} ${s * breathe})`}>
      <defs>
        <linearGradient id={id + 'm'} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".7" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={id + 'k'} maskUnits="userSpaceOnUse" x={-500} y={-1100} width={1000} height={1200}>
          <rect x={-500} y={-1100} width={1000} height={1150} fill={`url(#${id}m)`} />
        </mask>
        <clipPath id={id + 'c'}>
          <path d={body} />
        </clipPath>
      </defs>
      <ellipse cx={0} cy={-480} rx={460} ry={640} fill="url(#sAmber)" opacity={0.6} />
      {/* the far arm over its shoulder, holding the sack behind */}
      <g transform={`translate(150 -760) rotate(${-6 + sn(t, 2.6) * 2})`}>
        <path d="M6 -36C80 -112 180 -150 292 -92L272 -26C190 -66 124 -14 78 66Z" fill="#d9774e" stroke="#fff0c0" strokeWidth={6} strokeLinejoin="round" />
        <path d="M36 -34C100 -86 180 -114 262 -76" stroke="#ffc890" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
        <Sack t={t} x={250} y={74} s={0.8} open={sack} a={14} />
        <circle cx={284} cy={-44} r={36} fill="#26102c" stroke="#fff0c0" strokeWidth={6} />
      </g>
      <g mask={`url(#${id}k)`}>
        <path d={body} fill="url(#sThief)" opacity={0.78} />
        <g clipPath={`url(#${id}c)`}>
          {[...Array(130)].map((_, i) => {
            const cx = -300 + (i % 13) * 46 + (Math.floor(i / 13) % 2) * 18,
              cy = -60 - Math.floor(i / 13) * 76;
            const on = rnd(i * 3.1 + seed) > 0.4 ? 0.55 + 0.45 * Math.abs(sn(t, 3 + rnd(i) * 4, rnd(i))) : 0.12;
            return <rect key={i} x={cx} y={cy} width={16} height={26} rx={2} fill={i % 9 ? '#fff6d0' : CYAN} opacity={on * 0.7} />;
          })}
          <path d="M-60 -790Q0 -700 40 -60" stroke="#c0503a" strokeWidth={14} opacity={0.35} fill="none" />
          <path d="M-200 -600Q-150 -300 -190 0" stroke="#fff" strokeWidth={22} opacity={0.18} fill="none" strokeLinecap="round" />
        </g>
        <path d={body} fill="none" stroke="#fff0c0" strokeWidth={7} opacity={0.9} />
      </g>
      {/* the hood opening, the mask and the eyes */}
      <path d="M-58 -860C-62 -912 -14 -936 26 -932C72 -928 96 -888 86 -838C76 -790 -46 -790 -58 -860Z" fill="#26102c" />
      <path d="M-64 -882Q14 -910 94 -880L90 -846Q12 -872 -60 -848Z" fill="#0e0410" />
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${16 + d * 30 + look * 10} -864)`}>
          <ellipse rx={24} ry={12} fill={CYAN} opacity={0.3} />
          <path d={`M-14 ${2 - 6 * (1 - sh)}Q0 ${-8 * (1 - sh)} 14 ${2 - 6 * (1 - sh) + d * 3}Q0 ${4} -14 ${2 - 6 * (1 - sh)}Z`} fill={CYAN} />
        </g>
      ))}
      <path d={`M-20 -822Q14 ${-822 + 26 * grin} 50 -826`} stroke="#ffe2a0" strokeWidth={7} fill="none" strokeLinecap="round" />
      {/* the near arm: a finger to its lips, or down by its side */}
      <g strokeLinecap="round" fill="none">
        {[['#fff0c0', 76], ['#d9774e', 64]].map(([c, w]) => (
          <path key={c} d={`M-150 -716Q${mix(-236, -190, shh)} ${mix(-520, -640, shh)} ${mix(-214, -46, shh)} ${mix(-350, -790, shh)}`} stroke={c as string} strokeWidth={w as number} />
        ))}
        {shh > 0.5 && <path d="M-24 -806L-6 -872" stroke="#26102c" strokeWidth={26} />}
        <circle cx={mix(-214, -34, shh)} cy={mix(-322, -796, shh)} r={34} fill="#26102c" stroke="#fff0c0" strokeWidth={6} />
      </g>
    </g>
  );
};
/** a sack of stolen stars; open 0..1 lets their light out */
export const Sack: React.FC<{t: number; x: number; y: number; s?: number; open: number; a?: number}> = ({t, x, y, s = 1, open, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.6, 0.3) * 3}) scale(${s})`} strokeLinejoin="round">
    {open > 0 && <circle cx={-40} cy={-150} r={260 * open} fill="url(#sHalo)" opacity={open} />}
    <path d="M-150 -60C-200 60 -160 230 0 240C160 230 200 60 150 -60C120 -120 60 -140 0 -140C-60 -140 -120 -120 -150 -60Z" fill="url(#sSack)" stroke={NAVY} strokeWidth={8} />
    <path d="M-50 -138C-104 -176 -96 -216 -58 -206C-44 -232 -14 -232 0 -208C14 -232 44 -232 58 -206C96 -216 104 -176 50 -138Z" fill="url(#sSack)" stroke={NAVY} strokeWidth={8} />
    <path d="M-34 -128C-80 -90 -110 -40 -122 20M-10 -130C-24 -80 -34 -40 -38 10M20 -130C44 -90 66 -50 74 -6M46 -122C86 -90 112 -50 124 0" stroke="#0e0828" strokeWidth={7} fill="none" opacity={0.45} strokeLinecap="round" />
    <path d="M-118 0C-146 70 -122 160 -44 202" stroke="#8a78d8" strokeWidth={10} fill="none" opacity={0.55} strokeLinecap="round" />
    {[...Array(9)].map((_, i) => (
      <circle key={i} cx={-110 + rnd(i * 3) * 220} cy={-40 + rnd(i * 5) * 230} r={3 + rnd(i) * 3} fill="#ffe9a8" opacity={0.4 + 0.5 * Math.abs(sn(t, 1.5, rnd(i)))} />
    ))}
    <path d="M-60 -136Q0 -170 60 -136" stroke="#c9a060" strokeWidth={14} fill="none" strokeLinecap="round" />
    {/* stars peeking out of the neck */}
    {[0, 1, 2].map((i) => {
      const k = cl(open * 1.4 - i * 0.2);
      return k > 0 ? <StarPt key={i} x={-40 + i * 40} y={-150 - k * (60 + i * 30)} b={0.9} t={t} seed={i} s={1.3} /> : null;
    })}
  </g>
);

/** a gold bead of light flying from a to b (q = 0..1 along the way), with a tapering tail */
export const Bead: React.FC<{a: P; b: P; q: number; r?: number; c?: string; o?: number}> = ({a, b, q, r = 7, c = '#ffd27a', o = 1}) => {
  if (q <= 0 || q >= 1) return null;
  const x = mix(a[0], b[0], q),
    y = mix(a[1], b[1], q),
    L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
    ux = (b[0] - a[0]) / L,
    uy = (b[1] - a[1]) / L,
    tl = Math.min(L * q, r * 9),
    k = Math.sin(q * Math.PI) * 0.7 + 0.3;
  return (
    <g opacity={o * k}>
      <circle cx={x} cy={y} r={r * 2.2} fill={c} opacity={0.12} />
      <path d={`M${x - uy * r * 0.8} ${y + ux * r * 0.8}L${x - ux * tl} ${y - uy * tl}L${x + uy * r * 0.8} ${y - ux * r * 0.8}Z`} fill={c} opacity={0.55} />
      <circle cx={x} cy={y} r={r * 0.85} fill="#fff8e0" />
    </g>
  );
};
/** light leaking out of a lamp in every direction, most of it upwards. up = share that goes up (0..1) */
export const Leak: React.FC<{t: number; x: number; y: number; n?: number; up?: number; len?: number; seed?: number; o?: number; down?: boolean; r?: number}> = ({
  t, x, y, n = 14, up = 0.6, len = 420, seed = 0, o = 1, down, r = 6,
}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const u = rnd(i * 3.7 + seed),
        ang = down ? Math.PI / 2 + (rnd(i * 5.3 + seed) - 0.5) * 1.1 : u < up ? -Math.PI / 2 + (rnd(i * 5.3 + seed) - 0.5) * 1.5 : rnd(i * 2.1 + seed) * Math.PI * 2,
        per = 1.4 + rnd(i * 1.9 + seed) * 1.2,
        q = (t / per + rnd(i * 7.7 + seed)) % 1,
        L = len * (0.6 + 0.6 * rnd(i * 8.1 + seed));
      return <Bead key={i} a={[x, y]} b={[x + Math.cos(ang) * L, y + Math.sin(ang) * L]} q={q} r={r} />;
    })}
  </g>
);

/** a street-lamp hood: a dark cap that drops over a globe at (x, y) so the light goes only down. p = 0 up out of view, 1 in place */
export const Hood: React.FC<{x: number; y: number; r: number; p: number}> = ({x, y, r, p}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y - (1 - p) * r * 6})`} opacity={cl(p * 3)} strokeLinejoin="round">
      <path d={`M${-r * 1.5} ${r * 0.15}Q${-r * 1.3} ${-r * 1.4} 0 ${-r * 1.45}Q${r * 1.3} ${-r * 1.4} ${r * 1.5} ${r * 0.15}Z`} fill="url(#sMetal)" stroke={NAVY} strokeWidth={r * 0.12} />
      <path d={`M${-r * 1.0} ${-r * 0.85}Q0 ${-r * 1.3} ${r * 0.6} ${-r * 1.05}`} stroke="#8fa0d0" strokeWidth={r * 0.12} fill="none" opacity={0.6} strokeLinecap="round" />
      <rect x={-r * 0.25} y={-r * 1.75} width={r * 0.5} height={r * 0.35} rx={r * 0.1} fill="#2b3350" stroke={NAVY} strokeWidth={r * 0.08} />
    </g>
  );
/** a cone of light that falls straight down from a hooded lamp */
export const DownCone: React.FC<{x: number; y: number; w: number; h: number; o: number; id: string}> = ({x, y, w, h, o, id}) =>
  o <= 0 ? null : (
    <g opacity={o} style={{mixBlendMode: 'screen'}}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffe2a0" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffb860" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`M${x - w * 0.12} ${y}L${x - w} ${y + h}H${x + w}L${x + w * 0.12} ${y}Z`} fill={`url(#${id})`} />
      <ellipse cx={x} cy={y + h} rx={w * 1.1} ry={w * 0.18} fill="#ffcf80" opacity={0.35} />
    </g>
  );

/** a camel with a rider, walking: ph = step phase */
export const Camel: React.FC<{t: number; x: number; y: number; s?: number; ph?: number; lamp?: boolean}> = ({t, x, y, s = 1, ph = 0, lamp}) => {
  const w = t * 3.4 + ph,
    leg = (i: number) => Math.sin(w + (i % 2 ? Math.PI : 0) + (i > 1 ? 0.6 : 0)) * 16,
    bob = Math.abs(Math.sin(w)) * 4;
  const C = '#0d1230';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={110} ry={9} fill="#02040e" opacity={0.4} />
      {[0, 1, 2, 3].map((i) => {
        const hx = i < 2 ? 50 : -50;
        return <path key={i} d={`M${hx + (i % 2) * 14} -110Q${hx + leg(i) * 0.5} -60 ${hx + leg(i)} 0`} stroke={C} strokeWidth={13} fill="none" strokeLinecap="round" />;
      })}
      <g transform={`translate(0 ${-bob})`}>
        <path d="M-90 -110C-100 -150 -70 -175 -40 -170C-20 -215 30 -215 45 -170C70 -160 80 -130 78 -112C100 -130 110 -170 118 -210C122 -232 150 -236 160 -220C168 -210 170 -200 158 -196C146 -190 140 -170 134 -130C126 -96 100 -80 60 -84H-60C-80 -84 -92 -94 -90 -110Z" fill={C} stroke="#3a4a8a" strokeWidth={3} />
        <path d="M-90 -112C-104 -100 -116 -80 -112 -60" stroke={C} strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* rider */}
        <path d="M-10 -200C-14 -240 -4 -262 8 -262C22 -262 30 -240 24 -200Z" fill={C} stroke="#3a4a8a" strokeWidth={3} />
        <circle cx={8} cy={-276} r={16} fill={C} stroke="#3a4a8a" strokeWidth={3} />
        <path d="M-6 -284Q8 -302 24 -284" fill="#1b2350" stroke="#3a4a8a" strokeWidth={3} />
        <path d="M16 -240L50 -268" stroke={C} strokeWidth={9} strokeLinecap="round" />
        {lamp && (
          <g transform={`translate(-40 -120) rotate(${sn(t, 0.9, ph) * 8})`}>
            <path d="M0 0V24" stroke="#3a4a8a" strokeWidth={3} />
            <Glow x={0} y={36} r={46} c="#ffb04a" o={0.9} />
            <rect x={-7} y={24} width={14} height={20} rx={4} fill="#ffd27a" stroke="#6a3a10" strokeWidth={2} />
          </g>
        )}
      </g>
    </g>
  );
};

/** the white domes of the telescopes at Hanle */
export const Dome: React.FC<{x: number; y: number; s?: number; slit?: number}> = ({x, y, s = 1, slit = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={86} ry={10} fill="#02040e" opacity={0.4} />
    <rect x={-60} y={-70} width={120} height={70} fill="url(#sDome)" stroke={NAVY} strokeWidth={5} />
    <path d="M-66 -70A66 66 0 0 1 66 -70Z" fill="url(#sDome)" stroke={NAVY} strokeWidth={5} />
    <rect x={-10} y={-134} width={20} height={64} fill="#1a2040" opacity={slit} />
    <rect x={-14} y={-40} width={28} height={40} fill="#3a2a20" stroke={NAVY} strokeWidth={4} />
    <path d="M-50 -100A60 60 0 0 1 -8 -132" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);

/** a light switch on a wall: on = 1 up (lit), 0 down */
export const Switch: React.FC<{x: number; y: number; s?: number; on: number}> = ({x, y, s = 1, on}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-46} y={-66} width={92} height={132} rx={14} fill="#0a0a1a" opacity={0.4} transform="translate(8 10)" />
    <rect x={-46} y={-66} width={92} height={132} rx={14} fill="#e8e2d4" stroke={NAVY} strokeWidth={5} />
    <rect x={-20} y={-40} width={40} height={80} rx={8} fill="#b9b2a2" stroke={NAVY} strokeWidth={4} />
    <rect x={-16} y={on > 0.5 ? -36 : 2} width={32} height={34} rx={6} fill="#fffaf0" stroke={NAVY} strokeWidth={4} />
    <circle cx={0} cy={-54} r={4} fill={on > 0.5 ? '#ff6a4a' : '#555'} />
  </g>
);

/** the cot of the story, drawn in starlight: corners at four stars; a grandmother asleep on it */
export const StarCot: React.FC<{t: number; c: [P, P, P, P]; o: number; p?: number}> = ({t, c, o, p = 1}) => {
  if (o <= 0) return null;
  const [a, b, d, e] = c; // a, b: far corners; d, e: near corners (as drawn)
  const cx = (a[0] + b[0] + d[0] + e[0]) / 4,
    cy = (a[1] + b[1] + d[1] + e[1]) / 4;
  const weave = [...Array(7)].map((_, i) => {
    const q = (i + 1) / 8;
    return `M${mix(a[0], e[0], q)} ${mix(a[1], e[1], q)}L${mix(b[0], d[0], q)} ${mix(b[1], d[1], q)}M${mix(a[0], b[0], q)} ${mix(a[1], b[1], q)}L${mix(e[0], d[0], q)} ${mix(e[1], d[1], q)}`;
  });
  const zz = (t * 0.6) % 1;
  return (
    <g opacity={o} strokeLinecap="round" strokeLinejoin="round">
      <path d={weave.join('')} stroke="#ffe2a8" strokeWidth={2.5} opacity={0.4 * p} fill="none" />
      {[a, b, d, e].map((q, i) => (
        <path key={i} d={`M${q[0]} ${q[1]}v${46 * p}`} stroke="#ffe2a8" strokeWidth={7} opacity={0.8} />
      ))}
      <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${d[0]} ${d[1]}L${e[0]} ${e[1]}Z`} stroke="#ffe2a8" strokeWidth={8} fill="#ffcf80" fillOpacity={0.06} opacity={0.9} />
      {/* grandmother: a blanket, a head with a bun and closed eyes */}
      <g transform={`translate(${cx} ${cy - 10}) scale(${p})`} opacity={p}>
        <path d={`M-110 10C-100 ${-40 - sn(t, 3.6) * 4} 60 ${-50 - sn(t, 3.6) * 5} 100 0Z`} fill="#c06a8a" fillOpacity={0.35} stroke="#ffb8d0" strokeWidth={5} />
        <ellipse cx={-150} cy={4} rx={44} ry={18} fill="#fff" fillOpacity={0.2} stroke="#ffe2a8" strokeWidth={4} />
        <circle cx={-128} cy={-16} r={30} fill="#ffd9b0" fillOpacity={0.3} stroke="#ffe2a8" strokeWidth={5} />
        <path d="M-156 -24A30 30 0 0 1 -104 -36" stroke="#e8e8ff" strokeWidth={12} fill="none" strokeLinecap="round" />
        <circle cx={-160} cy={-34} r={13} fill="#e8e8ff" fillOpacity={0.5} stroke="#f0f0ff" strokeWidth={4} />
        <path d="M-140 -14q6 5 12 0M-122 -16q6 5 12 0M-130 0q6 3 10 0" stroke="#ffe2a8" strokeWidth={4} fill="none" strokeLinecap="round" />
        <text x={-100 + zz * 40} y={-60 - zz * 40} fontFamily={fontFamily} fontWeight={800} fontSize={26 + zz * 20} fill="#fff" opacity={Math.sin(zz * Math.PI)}>
          z
        </text>
      </g>
    </g>
  );
};
/** a little thief made of a star, in a mask, creeping on tiptoe. go = step phase speed */
export const Creeper: React.FC<{t: number; x: number; y: number; r?: number; go?: number; seed?: number; o?: number; look?: number}> = ({t, x, y, r = 22, go = 1, seed = 0, o = 1, look = 1}) => {
  if (o <= 0) return null;
  const ph = t * 5 + seed * 2,
    lift = Math.abs(Math.sin(ph)) * 8 * go;
  return (
    <g transform={`translate(${x} ${y - lift})`} opacity={o} strokeLinecap="round">
      <StarPt x={0} y={0} b={0.85} t={t} seed={seed} s={r / 18} />
      <path d={`M${-r * 0.5} ${r * 0.6}l${-6 + Math.sin(ph) * 10 * go} ${r * 0.9}M${r * 0.5} ${r * 0.6}l${6 - Math.sin(ph) * 10 * go} ${r * 0.9}`} stroke="#ffe2a8" strokeWidth={5} />
      <path d={`M${-r * 0.6} -4h${r * 1.2}`} stroke="#120614" strokeWidth={r * 0.4} />
      <circle cx={-r * 0.25 + look * 2} cy={-4} r={r * 0.1} fill={CYAN} />
      <circle cx={r * 0.3 + look * 2} cy={-4} r={r * 0.1} fill={CYAN} />
    </g>
  );
};

/** a big eye in the dark whose pupil opens as it gets used to the night. open = 0 small pupil → 1 wide */
export const BigEye: React.FC<{t: number; x: number; y: number; r: number; open: number; lx?: number; shut?: number}> = ({t, x, y, r, open, lx = 0, shut = 0}) => {
  const lid = Math.max(shut, blink(t, 0.9));
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={`be${Math.round(x)}`}>
        <path d={`M${-r * 1.3} 0Q0 ${-r * 1.1 * (1 - lid)} ${r * 1.3} 0Q0 ${r * 1.1 * (1 - lid)} ${-r * 1.3} 0Z`} />
      </clipPath>
      <path d={`M${-r * 1.3} 0Q0 ${-r * 1.1} ${r * 1.3} 0Q0 ${r * 1.1} ${-r * 1.3} 0Z`} fill="#1a1430" opacity={0.6} />
      <g clipPath={`url(#be${Math.round(x)})`}>
        <rect x={-r * 1.4} y={-r * 1.2} width={r * 2.8} height={r * 2.4} fill="#d8dcef" />
        <circle cx={lx * r * 0.2} r={r * 0.62} fill="#5a3a22" />
        <circle cx={lx * r * 0.2} r={r * 0.62} fill="none" stroke="#2a180c" strokeWidth={r * 0.06} />
        {[...Array(16)].map((_, i) => (
          <path key={i} d={`M${lx * r * 0.2} 0L${lx * r * 0.2 + Math.cos(i * 0.39) * r * 0.58} ${Math.sin(i * 0.39) * r * 0.58}`} stroke="#8a5a32" strokeWidth={r * 0.03} opacity={0.6} />
        ))}
        <circle cx={lx * r * 0.2} r={r * mix(0.14, 0.46, open)} fill="#05040c" />
        <circle cx={lx * r * 0.2 - r * 0.2} cy={-r * 0.22} r={r * 0.11} fill="#fff" opacity={0.9} />
      </g>
      <path d={`M${-r * 1.3} 0Q0 ${-r * 1.1 * (1 - lid)} ${r * 1.3} 0`} stroke="#3a2a40" strokeWidth={r * 0.08} fill="none" />
    </g>
  );
};

/** a soft wash of light glow that grows up from the bottom of the screen: the lit sky over a city */
export const SkyGlow: React.FC<{o: number; top?: number; id?: string}> = ({o, top = 0}) =>
  o <= 0 ? null : <rect x={-100} y={top} width={2120} height={1180 - top} fill="url(#sSkyGlow)" opacity={cl(o)} style={{mixBlendMode: 'screen'}} />;

export {mixc, eo, ei};
