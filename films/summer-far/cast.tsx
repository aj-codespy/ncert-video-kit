// The cast, props and sets of this film. The brother, the sister and the places are painted (pictures.json).
// The Earth, the Sun, the tape measure, the butter and everything else that acts is drawn here.
import React, {useId} from 'react';
import {Arc, Eye, Face, Glow, GOLD, Layer, Pic, Place, Txt, back, blink, cl, eio, hOf, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INKY = '#16283a', // the dark outline of the painted people, used on everything
  SKIN = '#dc985f',
  MANGO = '#ffc21f',
  CORAL = '#ef5f50',
  TEAL = '#12a5a8';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const useKey = () => 'k' + useId().replace(/[^a-zA-Z0-9]/g, '');
const RAD = Math.PI / 180;

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['cOcean', '#c4f4ff', '#4cc4ea', '#1f86c9'],
        ['cSun', '#fffbd0', '#ffd93b', '#ff9d1c'],
        ['cScoop', '#fff3b4', '#ffc93a', '#f0930f'],
        ['cCoral', '#ffb3a0', '#f36a58', '#c03c38'],
        ['cWhite', '#ffffff', '#f4f6fa', '#bfcbdc'],
        ['cTeal', '#a8f3e8', '#25b9b6', '#0b7b86'],
        ['cRoo', '#f3c08c', '#cf8a52', '#9a5a34'],
        ['cBall', '#ff9a86', '#e23b36', '#9c1b28'],
      ] as const
    ).map(([id, a, b, c]) => (
      <radialGradient key={id} id={id} cx=".36" cy=".28" r=".85">
        <stop offset="0" stopColor={a} />
        <stop offset=".45" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </radialGradient>
    ))}
    {(
      [
        ['dCone', '#f7c884', '#e8a552', '#bd7430'],
        ['dButter', '#fff6b0', '#ffe04e', '#fbbf2a'],
        ['dButterTop', '#fffbd8', '#fff29a', '#ffe768'],
        ['dBread', '#ffeecb', '#fbdcA2', '#efc37c'],
        ['dCrust', '#e3a158', '#c98039', '#a05f26'],
        ['dSteel', '#f7fbfd', '#b9cad6', '#7f95a6'],
        ['dStraw', '#fff0b8', '#fbd676', '#e2a83c'],
        ['dWood', '#f4c78c', '#d99a55', '#a86a34'],
        ['dCoral', '#ff9e8a', '#ef5f50', '#c23f3b'],
        ['dTeal', '#7fe6da', '#1fb4b2', '#0c8088'],
        ['dTape', '#fff08a', '#ffd52e', '#f2a915'],
        ['dNavy', '#5876a4', '#2f4d7a', '#1c3357'],
        ['dBowl', '#ffffff', '#e8f3f8', '#b4cbd9'],
      ] as const
    ).map(([id, a, b, c]) => (
      <linearGradient key={id} id={id} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset=".5" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </linearGradient>
    ))}
  </defs>
);

/* ------------------------------------------------ the brother and the sister ------------------------------------------------ */
const kid = {skin: SKIN, brow: '#26262a', size: 1.32};
const PEOPLE = {
  melt: {face: [340, 186, 38], ...kid},
  doubt: {face: [182, 184, 35], ...kid, tilt: -7},
  walk: {face: [330, 170, 30], ...kid, mouth: false},
  point: {face: [256, 200, 33], ...kid, size: 1.22, tilt: -8},
  wow: {face: [458, 182, 36], ...kid, tilt: -7},
  shiver: {face: [179, 186, 38], ...kid},
  spread: {face: [512, 186, 34], ...kid, size: 1.24, tilt: 5},
  cosy: {face: [426, 184, 38], ...kid},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
const team = makePeople(PEOPLE as Record<Pose, Person>, 'melt');
export const at = team.at;
const TALL = 1302;
type ActP = {t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; shut?: number; flip?: boolean; since?: number; go?: number; pace?: number; sh?: number; o?: number};
/** a person who lands softly in every new pose. since = when this pose began; go = how briskly the walker walks */
export const Act: React.FC<ActP> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, shut = 0, flip, since = -9, go = 1, pace = 1.25, sh = 0.22, o = 1}) => {
  const k = gh / TALL,
    q = cl((t - since) / 0.45),
    jump = Math.sin(q * Math.PI * 2) * (1 - q) * 0.045;
  const clip = useKey();
  const w = id === 'walk' ? 608 : 0,
    ph = t * pace * Math.PI,
    c = mix(1, Math.cos(ph), go),
    rise = id === 'walk' ? Math.abs(Math.sin(ph)) * 8 * go : 0;
  return (
    <g opacity={o}>
      {sh > 0 && <ellipse cx={x} cy={y - 3} rx={gh * 0.17} ry={gh * 0.022} fill="#2a3f7a" opacity={sh} />}
      <g transform={`translate(${x} ${y}) scale(${1 - jump} ${1 + jump}) translate(${-x} ${-y})`}>
        {id !== 'walk' ? (
          <team.Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} a={a} shut={shut} flip={flip} />
        ) : (
          <g transform={`translate(${x} ${y}) rotate(${a + Math.sin(ph) * 1.2 * go}) scale(${flip ? -k : k} ${k}) translate(${-w / 2} -1286)`}>
            <clipPath id={clip + 'n'}>
              <path d="M318 946L386 930L418 898L640 1100V1300H400L318 1000Z" />
            </clipPath>
            <clipPath id={clip + 'f'}>
              <path d="M262 944L212 938L164 914L140 896L-20 1100V1300H215L262 960Z" />
            </clipPath>
            <clipPath id={clip + 's'}>
              <path d="M140 885L165 907L210 931L266 934L273 915L284 939L328 938L383 923L422 893V690H140Z" />
            </clipPath>
            <clipPath id={clip + 'u'}>
              <path d="M-20 -20H640V800H426V712L352 716L302 708L240 687L200 707L158 712L145 800H-20Z" />
            </clipPath>
            {/* the two legs are cut from the painting and swing from the hip; the one that moves forward is lifted */}
            {[-1, 1].map((d) => (
              <g key={d} transform={`translate(265 ${720 - rise}) rotate(${d * (22 - 22 * c) - d * 22}) scale(1 ${((460 + rise) / (496 * Math.cos(22 * c * RAD))) * (1 - 0.07 * go * Math.max(0, -d * Math.sin(ph)))}) rotate(${d * 22}) translate(-265 -720)`}>
                <path d={d > 0 ? 'M293 790L334 950L350 1000H419L413 950L385 790Z' : 'M203 790L152 945L120 1000H215L239 950L277 790Z'} fill="#d6915a" stroke={INKY} strokeWidth={5} />
                <g clipPath={`url(#${clip}${d > 0 ? 'n' : 'f'})`}>
                  <Pic id="walk" x={0} y={0} w={w} />
                </g>
              </g>
            ))}
            <g transform={`translate(0 ${-rise})`}>
              <g transform={`translate(275 0) scale(${0.8 + 0.2 * Math.abs(c)} 1) translate(-275 0)`}>
                <g clipPath={`url(#${clip}s)`}>
                  <Pic id="walk" x={0} y={0} w={w} />
                </g>
              </g>
              <g clipPath={`url(#${clip}u)`}>
                <Pic id="walk" x={0} y={0} w={w} />
              </g>
              <ellipse cx={344} cy={210} rx={16} ry={10} fill="#f0584a" opacity={0.32} />
              <Eye x={366} y={172} r={15} ry={mood === 'shock' ? 28 : 23} lx={0.5 + lx * 0.4} ly={ly} p={0.62} skin={SKIN} closed={mood === 'happy' || mood === 'laugh' ? 1 : Math.max(shut, blink(t, 0.4))} happy={mood === 'happy' || mood === 'laugh'} brow={[mood === 'shock' ? 1 : 0.6, -6, 0]} bc="#26262a" line="#1c1c33" />
              {mood === 'shock' ? <ellipse cx={378} cy={232} rx={7} ry={10} fill="#6b2230" /> : <path d={mood === 'worry' ? 'M362 238Q374 226 390 234' : 'M360 226Q374 242 390 230'} stroke="#7c2f33" strokeWidth={6} fill="none" strokeLinecap="round" />}
            </g>
          </g>
        )}
      </g>
    </g>
  );
};
/** the shadow a person throws on the ground: a point h above the feet lands kx*h to the side and ky*h towards us */
export const Shade: React.FC<{id: Pose; x: number; y: number; gh: number; kx: number; ky?: number; o?: number; flip?: boolean}> = ({id, x, y, gh, kx, ky = 0.12, o = 0.2, flip}) => {
  const W = {melt: 614, doubt: 380, walk: 608, point: 657, wow: 842, shiver: 362, spread: 834, cosy: 659}[id],
    H = hOf(id, W),
    k = gh / TALL;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) matrix(${flip ? -k : k} 0 ${-kx * k} ${-ky * k} 0 0) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} style={{filter: 'brightness(0) invert(26%) sepia(60%) saturate(1200%) hue-rotate(205deg)'}} />
    </g>
  );
};
/** the sister pulls her roll-neck up to her eyes. p = how far */
export const RollNeck: React.FC<{t: number; x: number; y: number; gh: number; p: number}> = ({t, x, y, gh, p}) => {
  if (p <= 0) return null;
  const k = gh / TALL,
    up = mix(80, 0, p) + sn(t, 2.8) * 2;
  return (
    <g opacity={cl(p * 5)} transform={`translate(${x} ${y}) scale(${k}) translate(-181 -1263) translate(0 ${up})`} strokeLinejoin="round">
      <path d={`M88 ${222}Q180 ${196} 270 ${222}Q284 ${272} 262 ${322 - up}Q180 ${348 - up} 96 ${322 - up}Q76 ${272} 88 ${222}Z`} fill="#fdbd10" stroke="#1c1c22" strokeWidth={8} />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${104 + i * 19} ${219 - Math.sin(((i + 0.5) / 9) * Math.PI) * 9}V${318 - up + Math.sin(((i + 0.5) / 9) * Math.PI) * 12}`} stroke="#d99505" strokeWidth={5} strokeLinecap="round" />
      ))}
    </g>
  );
};
/** breath in cold air */
export const Breath: React.FC<{t: number; x: number; y: number; s?: number; dir?: number; seed?: number}> = ({t, x, y, s = 1, dir = -1, seed = 0}) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const q = (t / 1.7 + i * 0.16 + seed) % 1;
      return q > 0.62 ? null : <circle key={i} cx={x + dir * q * 190 * s + sn(t, 2, i) * 5} cy={y - q * 70 * s} r={(12 + q * 46) * s} fill="#fff" opacity={0.62 * (1 - q / 0.62)} />;
    })}
  </g>
);
export const Sweat: React.FC<{t: number; x: number; y: number; s?: number; seed?: number}> = ({t, x, y, s = 1, seed = 0}) => {
  const q = (t * 0.75 + seed) % 1;
  return <path d="M0 -13Q9 0 9 6A9 9 0 0 1 -9 6Q-9 0 0 -13Z" fill="#bdf0ff" stroke="#3a9cc4" strokeWidth={2.5} opacity={Math.sin(q * Math.PI)} transform={`translate(${x} ${y + q * q * 70 * s}) scale(${s})`} />;
};

/* ------------------------------------------------ the Earth: a true little globe ------------------------------------------------
   Space in this film: x to the right, y up, z towards us. The Sun is the middle. The axis always leans to the right by 23.5 degrees.
   So the Earth is left of the Sun in June (north leans towards the Sun) and right of it in December (north leans away). */
export const TILT = 23.5;
/** where on its path the Earth is on day d of the year: 0 = December solstice, going anticlockwise seen from above the north pole */
export const angleOf = (d: number) => ((d + 10) / 365.25) * Math.PI * 2;
/** the path seen from a camera that looks down by `el` degrees. The real path is so nearly a circle that the difference is under a pixel or two */
export const orbit = (d: number, R: number, el: number, cx = 960, cy = 540) => {
  const a = angleOf(d),
    e = el * RAD,
    q = R * (1 - 0.0167 * Math.cos(a - 0.22));
  return {
    x: cx + q * Math.cos(a),
    y: cy - q * Math.sin(a) * Math.sin(e),
    front: Math.sin(a) < 0,
    k: 1 - 0.2 * Math.sin(a) * Math.cos(e),
    light: [-Math.cos(a), -Math.sin(a) * Math.sin(e), Math.sin(a) * Math.cos(e)] as V3,
  };
};
export type V3 = [number, number, number];
/** a town on the globe -> [right, up, towards us], in radii */
export const onGlobe = (lat: number, lon: number, spin: number, el = 0, tilt = TILT): V3 => {
  const a = lat * RAD,
    b = (lon + spin) * RAD,
    q = tilt * RAD,
    e = el * RAD;
  const X = Math.cos(a) * Math.sin(b),
    Y = Math.sin(a),
    Z = Math.cos(a) * Math.cos(b);
  const x = X * Math.cos(q) + Y * Math.sin(q),
    y = -X * Math.sin(q) + Y * Math.cos(q);
  return [x, y * Math.cos(e) - Z * Math.sin(e), y * Math.sin(e) + Z * Math.cos(e)];
};
/* soft land shapes, [lat, lon] pairs. No borders, no coast lines */
const LAND: [string, number[]][] = [
  ['#8fd06a', [36, -8, 35, 10, 31, 20, 31, 32, 14, 41, 11, 51, 0, 43, -12, 40, -26, 33, -35, 20, -18, 12, 0, 9, 5, -4, 8, -13, 20, -17]],
  ['#8fd06a', [44, -9, 58, -4, 58, 8, 70, 22, 68, 45, 74, 80, 76, 105, 71, 140, 66, 178, 60, 163, 54, 138, 42, 131, 38, 121, 28, 121, 21, 108, 10, 106, 1, 103, 13, 98, 22, 90, 16, 81, 8, 77, 20, 72, 25, 62, 13, 45, 29, 34, 37, 34, 41, 28, 38, 15]],
  ['#8fd06a', [-12, 131, -11, 142, -25, 153, -37, 150, -38, 141, -32, 132, -35, 118, -23, 114]],
  ['#8fd06a', [70, -162, 70, -128, 68, -95, 60, -78, 52, -56, 44, -66, 31, -81, 25, -98, 9, -80, 16, -98, 32, -117, 48, -124, 60, -148]],
  ['#8fd06a', [10, -74, 5, -52, -7, -35, -23, -42, -38, -57, -53, -70, -38, -73, -18, -71, -4, -81]],
  ['#eef9ff', [60, -44, 70, -23, 82, -28, 82, -55, 72, -56]],
];
const PATCH: [string, number[]][] = [
  ['#ffe08a', [31, -6, 30, 18, 28, 32, 16, 36, 15, 8, 19, -14]],
  ['#ffe08a', [28, 38, 26, 55, 16, 48, 18, 42]],
  ['#ffe08a', [48, 60, 48, 85, 42, 105, 38, 78, 40, 62]],
  ['#ffe08a', [-20, 122, -20, 138, -29, 139, -29, 122]],
  ['#5fb858', [6, 11, 4, 28, -9, 26, -6, 13]],
  ['#5fb858', [2, -70, 0, -52, -13, -52, -12, -70]],
  ['#5fb858', [60, 60, 66, 100, 58, 125, 52, 95]],
];
const blob = (a: number[], spin: number, el: number, tilt: number) => {
  const Q: P[] = [];
  let seen = false;
  for (let i = 0; i < a.length; i += 2) {
    const [x, y, z] = onGlobe(a[i], a[i + 1], spin, el, tilt),
      m = z >= 0 ? 1 : 1 / (Math.hypot(x, y) || 1);
    seen = seen || z >= 0;
    Q.push([x * m * 100, -y * m * 100]);
  }
  if (!seen) return null;
  const n = Q.length,
    mid = (i: number) => `${((Q[i % n][0] + Q[(i + 1) % n][0]) / 2).toFixed(1)} ${((Q[i % n][1] + Q[(i + 1) % n][1]) / 2).toFixed(1)}`;
  return `M${mid(n - 1)}` + Q.map((q, i) => `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${mid(i)}`).join('') + 'Z';
};
/** the half that has night, for light that comes from [right, up, towards us] */
const night = (l: V3, soft: number) => {
  const m = Math.hypot(...l) || 1,
    c = cl(l[2] / m + soft, -0.999, 0.999),
    g = (-Math.atan2(l[1], l[0]) * 180) / Math.PI,
    k = Math.abs(c) * 101;
  return {d: `M0 -101A101 101 0 0 0 0 101A${k} 101 0 0 ${c > 0 ? 1 : 0} 0 -101Z`, g};
};
export type EarthP = {
  t: number;
  x: number;
  y: number;
  r: number;
  el?: number;
  tilt?: number;
  spin?: number;
  light?: V3;
  dark?: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  face?: number;
  pole?: number;
  poleGlow?: number;
  halves?: number;
  belt?: number;
  north?: 'sun' | 'wool' | null;
  south?: 'sun' | 'wool' | null;
  nh?: number;
  sh?: number;
  arms?: [P, P] | null;
  a?: number;
};
export const leanOf = (tilt: number, el: number) => (Math.atan2(Math.sin(tilt * RAD), Math.cos(tilt * RAD) * Math.cos(el * RAD)) * 180) / Math.PI;
export const Earth: React.FC<EarthP> = ({
  t, x, y, r, el = 0, tilt = TILT, spin = t * 26, light = [1, 0, 0.25], dark = 0.62, mood, lx = 0, ly = 0, face = 1, pole = 0, poleGlow = 0, halves = 0, belt = 0, north, south, nh = 1, sh = 1, arms, a = 0,
}) => {
  const k = useKey();
  if (r <= 0) return null;
  const lean = leanOf(tilt, el),
    up = Math.hypot(Math.sin(tilt * RAD), Math.cos(tilt * RAD) * Math.cos(el * RAD)) * 100, // how far from the middle the pole appears
    dep = Math.abs(Math.cos(tilt * RAD) * Math.sin(el * RAD)) * 100;
  const rod = (y0: number, y1: number) => (
    <g strokeLinecap="round">
      <path d={`M0 ${y0}V${y1}`} stroke={INKY} strokeWidth={13} />
      <path d={`M0 ${y0}V${y1}`} stroke={mixc('#ef5f50', '#ffe14a', poleGlow)} strokeWidth={7} />
    </g>
  );
  const len = 100 + 44 * pole;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`} strokeLinejoin="round" stroke="none">
      <clipPath id={k}>
        <circle r={100} />
      </clipPath>
      <circle r={114} fill="#eafcff" opacity={0.5 + 0.06 * sn(t, 2.6)} />
      <circle r={107} fill="#fff" opacity={0.55} />
      {arms &&
        arms.map(([hx, hy], i) => {
          const d = i ? 1 : -1,
            sx = d * 90,
            sy = 34;
          return <path key={i} d={`M${sx} ${sy}Q${(sx + hx) / 2 + d * 26} ${(sy + hy) / 2 + 22} ${hx} ${hy}`} stroke={INKY} strokeWidth={9} fill="none" strokeLinecap="round" />;
        })}
      {pole > 0 && (
        <g transform={`rotate(${lean})`}>
          {poleGlow > 0 && <path d={`M0 ${-len - 6}V${len + 6}`} stroke="#fff6b0" strokeWidth={30} strokeLinecap="round" opacity={0.75 * poleGlow} />}
          {rod(up * 0.9, (up * len) / 100)}
        </g>
      )}
      <circle r={101} fill="url(#cOcean)" stroke={INKY} strokeWidth={4.5} />
      <g clipPath={`url(#${k})`}>
        {LAND.map(([c, q], i) => {
          const d = blob(q, spin, el, tilt);
          return d && <path key={i} d={d} fill={c} stroke="#d8fbff" strokeOpacity={0.55} strokeWidth={5} paintOrder="stroke" />;
        })}
        {PATCH.map(([c, q], i) => {
          const d = blob(q, spin, el, tilt);
          return d && <path key={i} d={d} fill={c} opacity={0.8} />;
        })}
        {[1, -1].map((s) => {
          const d = blob([...Array(18)].flatMap((_, i) => [s * (74 + 4 * Math.sin(i * 2.4)), i * 20]), spin, el, tilt);
          return d && <path key={s} d={d} fill="#fbfeff" />;
        })}
        {[...Array(11)].map((_, i) => {
          const [cx, cy, z] = onGlobe(-55 + rnd(i * 7) * 110, i * 33 + 20 * rnd(i), spin * 1.12, el, tilt);
          return z < 0.1 ? null : (
            <g key={i} transform={`translate(${cx * 100} ${-cy * 100}) rotate(${lean}) scale(${0.35 + 0.65 * z} 1)`} fill="#fff" opacity={0.85 * cl(z * 2)}>
              <ellipse rx={17 + 7 * rnd(i)} ry={2.6} />
              <ellipse cx={5} cy={-3} rx={8} ry={3.2} />
              <ellipse cx={-7} cy={2.6} rx={9} ry={2} />
            </g>
          );
        })}
        <g transform={`rotate(${lean})`}>
          {halves > 0 && (
            <g opacity={halves}>
              <path d={`M-102 0A102 102 0 0 1 102 0A102 ${dep || 0.01} 0 0 1 -102 0Z`} fill="#fff3b0" opacity={0.36} />
              <path d={`M-102 0A102 102 0 0 0 102 0A102 ${dep || 0.01} 0 0 1 -102 0Z`} fill="#8b6be0" opacity={0.36} />
            </g>
          )}
          {belt > 0 && (
            <g opacity={belt}>
              <path d={`M-101 0A101 ${dep || 0.01} 0 0 0 101 0`} stroke="#fff" strokeWidth={6} fill="none" />
              <path d={`M-101 0A101 ${dep || 0.01} 0 0 0 101 0`} stroke={CORAL} strokeWidth={3} strokeDasharray="9 7" fill="none" />
            </g>
          )}
        </g>
        {[0, 0.07, 0.14].map((s) => {
          const q = night(light, s);
          return <path key={s} d={q.d} fill="#23408f" opacity={dark * 0.42} transform={`rotate(${q.g})`} />;
        })}
        <path d="M-80 -34A88 88 0 0 1 -30 -82" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity=".7" />
      </g>
      {mood && face > 0 && (
        <g transform={`rotate(${lean * 0.8}) translate(${lx * 6} ${8 + ly * 5})`} opacity={face}>
          {[-1, 1].map((d) => (
            <g key={d}>
              <ellipse cx={d * 55} cy={25} rx={12} ry={7} fill="#ff7d6b" opacity=".55" />
              <ellipse cx={d * 34} cy={-6} rx={mood === 'shock' ? 21 : 18.5} ry={mood === 'shock' ? 27 : 23.5} fill={mood === 'laugh' || blink(t, 3) > 0.92 ? 'none' : INKY} />
            </g>
          ))}
          <Face t={t} r={100} mood={mood} lx={lx} ly={ly} skin="#5cc9e8" ink={INKY} seed={3} gap={0.34} />
        </g>
      )}
      {pole > 0 && (
        <g transform={`rotate(${lean})`}>
          {rod(-up, (-up * len) / 100)}
          <circle cy={(-up * len) / 100} r={9} fill={mixc('#ff8f7d', '#fff27a', poleGlow)} stroke={INKY} strokeWidth={4} />
        </g>
      )}
      {north && (
        <g transform={`rotate(${lean}) translate(0 ${-up + 6}) scale(${nh})`}>
          <Hat kind={north} />
        </g>
      )}
      {south && (
        <g transform={`rotate(${lean + 180}) translate(0 ${-up + 6}) scale(${sh})`}>
          <Hat kind={south} />
        </g>
      )}
      {arms &&
        arms.map(([hx, hy], i) => (
          <g key={i} transform={`translate(${hx} ${hy}) scale(${i ? 1 : -1} 1)`}>
            <circle r={15} fill="url(#cWhite)" stroke={INKY} strokeWidth={4} />
            <path d="M-10 -8Q-20 -14 -15 -22Q-6 -24 -2 -13" fill="#fff" stroke={INKY} strokeWidth={4} />
          </g>
        ))}
    </g>
  );
};
/** a hat that sits on a head 100 wide, at 0,0 */
export const Hat: React.FC<{kind: 'sun' | 'wool'}> = ({kind}) =>
  kind === 'sun' ? (
    <g stroke={INKY} strokeWidth={4.5} strokeLinejoin="round">
      <ellipse cy={3} rx={74} ry={17} fill="url(#dStraw)" />
      <path d="M-42 0Q-44 -52 0 -54Q44 -52 42 0Q0 13 -42 0Z" fill="url(#dStraw)" />
      <path d="M-43 -16Q0 0 43 -16L42 2Q0 15 -42 2Z" fill={CORAL} />
      <path d="M-26 -42Q-10 -48 4 -47M-58 6Q-40 12 -24 14" stroke="#fff8d8" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  ) : (
    <g stroke={INKY} strokeWidth={4.5} strokeLinejoin="round">
      <path d="M-52 2Q-56 -70 0 -72Q56 -70 52 2Z" fill="url(#dCoral)" />
      {[-26, 0, 26].map((q) => (
        <path key={q} d={`M${q * 0.75} -66Q${q * 1.35} -36 ${q * 1.35} -6`} stroke="#ffc3b6" strokeWidth={5} fill="none" />
      ))}
      <rect x={-59} y={-13} width={118} height={26} rx={12} fill="#fff" />
      {[...Array(8)].map((_, i) => (
        <path key={i} d={`M${-45 + i * 13} -8V8`} stroke="#c9d6e4" strokeWidth={4} strokeLinecap="round" />
      ))}
      <circle cy={-80} r={19} fill="url(#cWhite)" />
    </g>
  );

/* ------------------------------------------------ the Sun ------------------------------------------------ */
export const Sun: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood; lx?: number; ly?: number; glow?: number; shades?: number; shut?: number}> = ({t, x, y, r, mood = 'happy2', lx = 0, ly = 0, glow = 1, shades = 0, shut = 0}) =>
  r <= 0 ? null : (
    <g>
      <Glow x={x} y={y} r={r * 3.1} c="#fff3b0" o={glow * (0.95 + 0.05 * sn(t, 1.9))} />
      <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
        {[0, 1].map((j) => (
          <g key={j} transform={`rotate(${t * (j ? -8 : 10)})`} fill={j ? '#ffcf3a' : '#ffa62b'} stroke={j ? 'none' : '#d9730d'} strokeWidth={4} strokeLinejoin="round">
            {[...Array(12)].map((_, i) => {
              const h = 136 + 13 * sn(t, 1.5, i * 0.37 + j * 0.2) - j * 8;
              return <path key={i} transform={`rotate(${i * 30 + j * 15})`} d={`M-25 -84Q-15 ${-h * 0.86} 4 ${-h}Q12 ${-h * 0.82} 25 -84Z`} />;
            })}
          </g>
        ))}
        <circle r={100} fill="url(#cSun)" stroke="#d9730d" strokeWidth={5} />
        <path d="M-78 -34A84 84 0 0 1 -26 -80" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".9" />
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * 58} cy={24} rx={15} ry={9} fill="#ff7a3a" opacity=".5" />
        ))}
        <Face t={t} r={104} mood={mood} lx={lx} ly={ly} skin="#ffd93b" ink="#6b2f06" seed={1} gap={0.32} shut={shut} />
        {shades > 0 && (
          <g transform={`translate(0 ${-70 * (1 - shades) - 8})`} opacity={cl(shades * 3)} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
            <path d="M-72 -14Q-40 -24 -6 -14Q-6 24 -36 26Q-68 24 -72 -14ZM72 -14Q40 -24 6 -14Q6 24 36 26Q68 24 72 -14Z" fill="#1d3a5c" />
            <path d="M-60 -6L-44 14M14 -6L30 14" stroke="#8fd8f5" strokeWidth={7} strokeLinecap="round" />
          </g>
        )}
      </g>
    </g>
  );

/* ------------------------------------------------ the tape measure ------------------------------------------------ */
/** from a (where its box sits) to b. The number is in million kilometres */
export const Tape: React.FC<{t: number; a: P; b: P; p?: number; w?: number; text?: string; box?: number; run?: number}> = ({a, b, p = 1, w = 34, text, box = 1, run = 0}) => {
  const L0 = Math.hypot(b[0] - a[0], b[1] - a[1]),
    len = L0 * p,
    g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI,
    flip = Math.abs(g) > 90;
  const k = useKey();
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${g})`} strokeLinejoin="round">
      {len > 4 && (
        <g>
          <clipPath id={k}>
            <rect x={0} y={-w / 2} width={len} height={w} />
          </clipPath>
          <rect x={0} y={-w / 2 + 6} width={len} height={w} rx={3} fill="#1f5f9a" opacity=".22" />
          <rect x={0} y={-w / 2} width={len} height={w} rx={3} fill="url(#dTape)" stroke={INKY} strokeWidth={4} />
          <g clipPath={`url(#${k})`}>
            {[...Array(Math.ceil(len / 16) + 9)].map((_, i) => (
              <path key={i} d={`M${i * 16 - ((((-run) % 128) + 128) % 128)} ${-w / 2}v${i % 8 ? (i % 4 ? w * 0.3 : w * 0.45) : w * 0.72}`} stroke={i % 8 ? INKY : '#d23b35'} strokeWidth={i % 8 ? 2.6 : 4.5} />
            ))}
          </g>
          <rect x={len - 9} y={-w * 0.72} width={12} height={w * 1.44} rx={4} fill={CORAL} stroke={INKY} strokeWidth={4} />
        </g>
      )}
      {box > 0 && (
        <g transform={`scale(${box})${flip ? ' rotate(180)' : ''}`} stroke={INKY} strokeWidth={5}>
          <rect x={-46} y={-40} width={92} height={80} rx={24} fill="url(#dTeal)" />
          <circle r={24} fill="#fff" />
          <circle r={24} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="4 6" />
          <path d={`M0 0L0 -16`} transform={`rotate(${run * 1.7})`} strokeLinecap="round" />
          <circle r={5} fill={INKY} stroke="none" />
        </g>
      )}
      {text && (
        <g transform={`translate(${len / 2} 0) rotate(${flip ? 180 : 0})`}>
          <Card text={text} />
        </g>
      )}
    </g>
  );
};
/** dark words on a white card */
export const Card: React.FC<{text: string; s?: number; c?: string; bg?: string; x?: number; y?: number; a?: number; p?: number}> = ({text, s = 46, c = INKY, bg = '#fffdf5', x = 0, y = 0, a = 0, p = 1}) => {
  const w = [...text].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.92 : /[iIl.,:!' ]/.test(ch) ? 0.34 : /[A-Z0-9]/.test(ch) ? 0.73 : 0.62), 0) * s + s * 1.05;
  return p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${p})`}>
      <rect x={-w / 2 + 4} y={-s * 0.8 + 8} width={w} height={s * 1.6} rx={s * 0.42} fill="#1f4f8a" opacity=".22" />
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.42} fill={bg} stroke={INKY} strokeWidth={5} />
      <Txt x={0} y={s * 0.35} s={s} c={c}>
        {text}
      </Txt>
    </g>
  );
};
/** how far we are, between closest and farthest. v = million kilometres */
export const Gauge: React.FC<{t: number; x: number; y: number; v: number; w?: number; p?: number}> = ({t, x, y, v, w = 620, p = 1}) => {
  const q = cl((v - 147.1) / 5, -0.02, 1.02) * w - w / 2;
  return p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2 - 60} y={-64} width={w + 120} height={150} rx={34} fill="#fffdf5" stroke={INKY} strokeWidth={5} />
      <rect x={-w / 2} y={-14} width={w} height={26} rx={13} fill="#dff2f7" stroke={INKY} strokeWidth={4} />
      <rect x={-w / 2 + 3} y={-11} width={Math.max(0, q + w / 2 - 3)} height={20} rx={10} fill={MANGO} />
      {[...Array(11)].map((_, i) => (
        <path key={i} d={`M${-w / 2 + (i * w) / 10} 16v${i % 5 ? 8 : 15}`} stroke={INKY} strokeWidth={3.5} strokeLinecap="round" />
      ))}
      <Txt x={-w / 2 + 66} y={68} s={34} c={TEAL}>
        closest
      </Txt>
      <Txt x={w / 2 - 70} y={68} s={34} c="#d9432f">
        farthest
      </Txt>
      <g transform={`translate(${q} ${-14 + sn(t, 0.9) * 2})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
        <path d="M0 6L-22 -30A26 26 0 1 1 22 -30Z" fill={CORAL} />
        <circle cy={-46} r={12} fill="#fff" />
      </g>
    </g>
  );
};
export const Scale: React.FC<{x?: number; y?: number; o?: number}> = ({x = 1690, y = 1010, o = 1}) => (
  <g opacity={o}>
    <rect x={x - 172} y={y - 27} width={344} height={52} rx={26} fill="#fff" opacity=".82" />
    <Txt x={x} y={y + 10} s={28} c="#24507a">
      NOT TO SCALE
    </Txt>
  </g>
);

/* ------------------------------------------------ the ice cream ------------------------------------------------ */
export const ScoopBall: React.FC<{t: number; r?: number; melt?: number; mood?: Mood; lx?: number; ly?: number}> = ({t, r = 50, melt = 0, mood = 'happy2', lx = 0, ly = 0}) => {
  const rx = r * (1 + 0.22 * melt),
    ry = r * (1 - 0.34 * melt),
    drip = (i: number) => ry * 0.55 + 10 + melt * (16 + 26 * rnd(i * 3.7)) + sn(t, 1.1, i * 0.3) * 3;
  const xs = [-0.82, -0.42, -0.02, 0.4, 0.82];
  let d = `M${-rx} ${ry * 0.2}Q${-rx * 1.04} ${-ry} 0 ${-ry}Q${rx * 1.04} ${-ry} ${rx} ${ry * 0.2}`;
  for (let i = xs.length - 1; i >= 0; i--) d += `Q${(xs[i] + 0.17) * rx} ${drip(i) + 6} ${xs[i] * rx} ${drip(i)}Q${(xs[i] - 0.19) * rx} ${drip(i) - 4} ${(xs[i] - 0.21) * rx} ${ry * 0.55}`;
  return (
    <g>
      <path d={d + 'Z'} fill="url(#cScoop)" stroke={INKY} strokeWidth={4.5} strokeLinejoin="round" />
      <ellipse cx={-rx * 0.42} cy={-ry * 0.52} rx={rx * 0.24} ry={ry * 0.13} fill="#fff" opacity=".85" transform={`rotate(-28 ${-rx * 0.42} ${-ry * 0.52})`} />
      <g transform={`translate(0 ${-ry * 0.05}) scale(1 ${1 - melt * 0.15})`}>
        <Face t={t} r={r * 0.98} mood={mood} lx={lx} ly={ly} skin="#ffcf4a" ink="#5a2c08" seed={2} gap={0.36} />
      </g>
    </g>
  );
};
/** x, y = the tip of the wafer. scoop = 0 when it has gone */
export const Cone: React.FC<{t: number; x: number; y: number; s?: number; a?: number; melt?: number; scoop?: boolean; mood?: Mood; lx?: number; ly?: number}> = ({t, x, y, s = 1, a = 0, melt = 0, scoop = true, mood, lx, ly}) => {
  const k = useKey();
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <clipPath id={k}>
        <path d="M0 0L-40 -112H40Z" />
      </clipPath>
      <path d="M0 0L-40 -112H40Z" fill="url(#dCone)" stroke={INKY} strokeWidth={4.5} />
      <g clipPath={`url(#${k})`} stroke="#a8662a" strokeWidth={3.4} opacity=".75">
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${i * 20 - 40} 0L${i * 20 + 34} -112M${i * 20 + 40} 0L${i * 20 - 34} -112`} />
        ))}
      </g>
      <rect x={-46} y={-122} width={92} height={18} rx={9} fill="#f2b96c" stroke={INKY} strokeWidth={4.5} />
      {scoop ? (
        <g transform="translate(0 -146)">
          <ScoopBall t={t} melt={melt} mood={mood} lx={lx} ly={ly} />
        </g>
      ) : (
        <ellipse cy={-118} rx={34} ry={6} fill="#ffc93a" stroke={INKY} strokeWidth={3} />
      )}
      {melt > 0.3 &&
        [0, 1].map((i) => {
          const q = (t * 0.9 + i * 0.5) % 1;
          return <path key={i} d="M0 -9Q6 0 6 5A6 6 0 0 1 -6 5Q-6 0 0 -9Z" fill="#ffc93a" stroke={INKY} strokeWidth={2.4} transform={`translate(${i ? 34 : -30} ${-104 + q * q * 210}) scale(${Math.min(1, q * 5)})`} opacity={1 - q * 0.6} />;
        })}
    </g>
  );
};
export const Puddle: React.FC<{t: number; x: number; y: number; s: number; mood?: Mood; ly?: number; lx?: number}> = ({t, x, y, s, mood = 'worry', ly = -0.6, lx = 0}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 + sn(t, 1.6) * 0.02)})`}>
      <path d="M-130 4Q-136 -22 -92 -24Q-70 -50 -20 -46Q40 -60 74 -32Q130 -34 132 -4Q136 22 82 24Q40 38 -10 28Q-60 40 -92 24Q-126 26 -130 4Z" fill="url(#cScoop)" stroke={INKY} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-84 -10Q-60 -28 -30 -28" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity=".8" />
      <circle cx={158} cy={12} r={9} fill="#ffc93a" stroke={INKY} strokeWidth={4} />
      <g transform="translate(6 -10) scale(1 .72)">
        <Face t={t} r={62} mood={mood} lx={lx} ly={ly} skin="#ffcf4a" ink="#5a2c08" seed={4} gap={0.42} />
      </g>
    </g>
  );
export const Stopwatch: React.FC<{t: number; x: number; y: number; r?: number; v: number; c?: string; a?: number; p?: number; ring?: number}> = ({t, x, y, r = 130, v, c = CORAL, a = 0, p = 1, ring = 0}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a + (ring ? Math.sin(t * 60) * 5 * ring : 0)}) scale(${(p * r) / 130})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round">
      <rect x={-20} y={-178} width={40} height={34 - 10 * ring} rx={9} fill="url(#dSteel)" transform={`translate(0 ${10 * ring})`} />
      <rect x={-13} y={-152} width={26} height={24} fill="url(#dSteel)" />
      <rect x={-11} y={-20} width={22} height={34} rx={7} fill="url(#dSteel)" transform="rotate(40) translate(0 -142)" />
      <circle r={132} fill={`url(#${c === CORAL ? 'cCoral' : 'cTeal'})`} />
      <circle r={106} fill="#fffef8" />
      <path d={`M0 0V-98A98 98 0 ${v > 30 ? 1 : 0} 1 ${Math.sin(v * 6 * RAD) * 98} ${-Math.cos(v * 6 * RAD) * 98}Z`} fill="#ffdc6b" stroke="none" />
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-3} y={-98} width={6} height={i % 3 ? 11 : 19} rx={3} fill={INKY} stroke="none" transform={`rotate(${i * 30})`} />
      ))}
      <rect x={-5} y={-86} width={10} height={98} rx={5} fill="#e0402f" strokeWidth={3} transform={`rotate(${v * 6})`} />
      <g stroke="none">
        <Txt x={0} y={62} s={76} c={INKY}>
          {String(Math.floor(v + 0.001))}
        </Txt>
      </g>
      <circle r={9} fill={INKY} stroke="none" />
    </g>
  );

/* ------------------------------------------------ props of the wrong idea ------------------------------------------------ */
export const FireBowl: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; reach?: number}> = ({t, x, y, s = 1, mood = 'happy2', lx = 0, reach = 0}) => {
  const fl = (h: number, w: number, ph: number, dx: number) => {
    const q = h * (1 + 0.07 * sn(t, 0.62, ph)),
      b = sn(t, 0.9, ph) * 14 + reach * 46;
    return `M${dx - w} 0Q${dx - w * 1.25} ${-q * 0.42} ${dx - w * 0.3 + b * 0.5} ${-q * 0.62}Q${dx - w * 0.2 + b} ${-q * 0.84} ${dx + b} ${-q}Q${dx + w * 0.3 + b * 0.8} ${-q * 0.7} ${dx + w * 0.72 + b * 0.4} ${-q * 0.5}Q${dx + w * 1.25} ${-q * 0.3} ${dx + w} 0Z`;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={2} rx={150} ry={16} fill="#2a3f7a" opacity=".22" />
      <g transform="translate(0 -150)">
        <path d={fl(262, 46, 0.1, -98)} fill="#ff9a2b" stroke={INKY} strokeWidth={5} />
        <path d={fl(234, 44, 0.5, 104)} fill="#ff9a2b" stroke={INKY} strokeWidth={5} />
        <path d={fl(350, 100, 0, 0)} fill="#ff7a2e" stroke={INKY} strokeWidth={6} />
        <path d={fl(286, 84, 0.3, 0)} fill="#ffc23a" />
        <path d={fl(190, 62, 0.6, 0)} fill="#fff0a0" />
        <g transform={`translate(${reach * 14} -88)`}>
          <Face t={t} r={96} mood={mood} lx={lx} ly={0} skin="#ffdc6a" ink="#7a2a08" seed={5} gap={0.34} />
        </g>
      </g>
      <g stroke={INKY} strokeWidth={6}>
        <path d="M-92 -70L-124 0M92 -70L124 0M0 -60V0" stroke={INKY} strokeWidth={18} strokeLinecap="round" />
        <path d="M-92 -70L-124 0M92 -70L124 0M0 -60V0" stroke="#5b7896" strokeWidth={8} strokeLinecap="round" />
        <path d="M-162 -158H162Q150 -52 0 -52Q-150 -52 -162 -158Z" fill="url(#dTeal)" />
        <rect x={-176} y={-176} width={352} height={32} rx={16} fill="url(#dSteel)" />
      </g>
      {[...Array(9)].map((_, i) => {
        const q = (t * 0.7 + rnd(i)) % 1;
        return <circle key={i} cx={(rnd(i * 3) - 0.5) * 180 + sn(t, 1.4, i) * 14 + reach * q * 90} cy={-300 - q * 260} r={5 * (1 - q) + 1.5} fill="#ff9a2b" opacity={1 - q} />;
      })}
    </g>
  );
};
/** the hand cart. x, y = the ground under its middle; the handle is 235 to the left and 298 up */
export const Trolley: React.FC<{x: number; y: number; roll: number; s?: number; children?: any}> = ({x, y, roll, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={4} rx={210} ry={16} fill="#2a5a9a" opacity=".2" stroke="none" />
    <path d="M-168 -96L-206 -298H-248" stroke={INKY} strokeWidth={24} fill="none" />
    <path d="M-168 -96L-206 -298H-248" stroke="#b9cad6" strokeWidth={12} fill="none" />
    {children}
    <path d="M-182 -120H182L162 -62H-162Z" fill="url(#dCoral)" />
    <path d="M-160 -104H120" stroke="#ffc3b6" strokeWidth={7} />
    {[-112, 112].map((q) => (
      <g key={q} transform={`translate(${q} -34) rotate(${roll})`}>
        <circle r={34} fill="#3d5a7c" />
        <circle r={18} fill="url(#dSteel)" />
        <path d="M-14 0H14M0 -14V14" strokeWidth={5} />
      </g>
    ))}
  </g>
);
/** a hanging board */
export const Board: React.FC<{x: number; y: number; text: string; a?: number; s?: number; c?: string; rope?: number; bg?: string}> = ({x, y, text, a = 0, s = 1, c = '#fff', rope = 0, bg = 'url(#dCoral)'}) => {
  const w = text.length * 48 + 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      {rope > 0 && <path d={`M${-w * 0.36} -52V${-52 - rope}M${w * 0.36} -52V${-52 - rope}`} stroke={INKY} strokeWidth={7} />}
      <rect x={-w / 2 + 6} y={-46} width={w} height={110} rx={18} fill="#1f4f8a" opacity=".2" />
      <rect x={-w / 2} y={-55} width={w} height={110} rx={18} fill={bg} stroke={INKY} strokeWidth={7} />
      <rect x={-w / 2 + 12} y={-43} width={w - 24} height={86} rx={11} fill="none" stroke="#fff" strokeWidth={4} opacity=".75" />
      <Txt x={0} y={23} s={64} c={c}>
        {text}
      </Txt>
    </g>
  );
};
/** a big gloved hand that reaches down from above and holds something at 0,0 */
export const Glove: React.FC<{x: number; y: number; a?: number; s?: number; grip?: number}> = ({x, y, a = 0, s = 1, grip = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-46 -210L-60 -900H60L46 -210Z" fill="url(#dNavy)" />
    <rect x={-64} y={-250} width={128} height={56} rx={22} fill="#fff" />
    <path d={`M-58 -196Q-92 -130 ${-62 - 14 * (1 - grip)} -66Q${-50 - 22 * (1 - grip)} -16 ${-14 - 26 * (1 - grip)} 6Q${2 - 24 * (1 - grip)} 8 ${-4 - 22 * (1 - grip)} -18Q-18 -52 -14 -84Z`} fill="url(#cWhite)" />
    <path d={`M58 -196Q98 -128 ${66 + 14 * (1 - grip)} -60Q${54 + 22 * (1 - grip)} -10 ${16 + 26 * (1 - grip)} 10Q${-2 + 24 * (1 - grip)} 10 ${6 + 22 * (1 - grip)} -18Q22 -56 6 -90Q-40 -120 -58 -196Z`} fill="url(#cWhite)" />
    <path d="M-22 -188V-142M4 -188V-146M28 -188V-142" stroke="#a9b8cc" strokeWidth={6} />
  </g>
);
/** a protractor standing on 0,0; the needle leans by v degrees */
export const Protractor: React.FC<{x: number; y: number; r: number; v: number; p: number}> = ({x, y, r, v, p}) => {
  if (p <= 0) return null;
  const pt = (d: number, q: number): string => `${(Math.sin(d * RAD) * q).toFixed(1)} ${(-Math.cos(d * RAD) * q).toFixed(1)}`;
  return (
    <g transform={`translate(${x} ${y})`} opacity={cl(p * 2)}>
      <path d={`M${pt(-14, r)}A${r} ${r} 0 0 1 ${pt(mix(-14, 62, p), r)}L${pt(mix(-14, 62, p), r * 0.8)}A${r * 0.8} ${r * 0.8} 0 0 0 ${pt(-14, r * 0.8)}Z`} fill="#fffdf5" fillOpacity=".93" stroke={INKY} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${pt(0, r * 0.98)}A${r * 0.98} ${r * 0.98} 0 0 1 ${pt(Math.max(0.1, v), r * 0.98)}L${pt(Math.max(0.1, v), r * 0.82)}A${r * 0.82} ${r * 0.82} 0 0 0 ${pt(0, r * 0.82)}Z`} fill={MANGO} />
      {[...Array(15)].map((_, i) => {
        const d = -10 + i * 5;
        return d > mix(-14, 60, p) ? null : <path key={i} d={`M${pt(d, r)}L${pt(d, r * (d % 10 ? 0.955 : 0.92))}`} stroke={INKY} strokeWidth={d ? 3.4 : 6} />;
      })}
      <path d={`M0 0L${pt(0, r * 1.06)}`} stroke="#fff" strokeWidth={11} strokeDasharray="4 20" strokeLinecap="round" />
      <path d={`M0 0L${pt(0, r * 1.06)}`} stroke={INKY} strokeWidth={5} strokeDasharray="4 20" strokeLinecap="round" />
    </g>
  );
};

/* ------------------------------------------------ cricket ------------------------------------------------ */
export const Ball: React.FC<{x: number; y: number; r?: number; a?: number}> = ({x, y, r = 20, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 20})`}>
    <circle r={20} fill="url(#cBall)" stroke={INKY} strokeWidth={4} />
    <path d="M-6 -19Q5 0 -6 19M2 -20Q13 0 2 20" stroke="#fff" strokeWidth={2.4} strokeDasharray="3 3" fill="none" />
  </g>
);
export const Bat: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <path d="M-22 -64Q-24 -84 0 -86Q24 -84 22 -64L26 -262Q26 -284 0 -284Q-26 -284 -26 -262Z" fill="url(#dWood)" />
    <path d="M-10 -92L-10 -250" stroke="#ffe2b4" strokeWidth={7} strokeLinecap="round" />
    <rect x={-10} y={-72} width={20} height={98} rx={9} fill={TEAL} />
    <path d="M-9 -44H9M-9 -20H9M-9 4H9" strokeWidth={3.5} />
  </g>
);
/** the wicket keeper */
export const Roo: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; up?: number; hands?: number; flip?: boolean}> = ({t, x, y, s = 1, mood = 'happy2', lx = 0, ly = 0, up = 0, hands = 0, flip}) => (
  <g transform={`translate(${x} ${y - up}) scale(${flip ? -s : s} ${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={up / s + 2} rx={130 - up * 0.2} ry={14} fill="#2a5a3a" opacity=".22" stroke="none" />
    <path d={`M44 -60Q130 -30 190 ${-26 + sn(t, 1.3) * 10}Q214 ${-34 + sn(t, 1.3) * 14} 196 ${-8 + sn(t, 1.3) * 8}Q120 14 30 -14Z`} fill="url(#cRoo)" />
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 30} -344) rotate(${d * (14 + sn(t, 1.9, d * 0.2) * 6)})`}>
        <path d="M-20 6Q-34 -84 0 -112Q34 -84 20 6Z" fill="url(#cRoo)" />
        <path d="M-9 0Q-16 -62 0 -86Q16 -62 9 0Z" fill="#ffc9b0" stroke="none" />
      </g>
    ))}
    <path d="M-62 -210Q-104 -110 -82 -40Q-60 0 0 0Q60 0 82 -40Q104 -110 62 -210Z" fill="url(#cRoo)" />
    <path d="M-42 -160Q-66 -90 -46 -40Q0 -18 46 -40Q66 -90 42 -160Q0 -186 -42 -160Z" fill="#ffe6c8" strokeWidth={4} />
    <path d="M-44 -76Q0 -54 44 -76" fill="none" strokeWidth={5} />
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 34} -6Q${d * 30} -30 ${d * 62} -30Q${d * 122} -26 ${d * 124} -4Q${d * 122} 6 ${d * 104} 6H${d * 40}Q${d * 32} 4 ${d * 34} -6Z`} fill="url(#cRoo)" />
    ))}
    <path d="M-74 -272Q-78 -352 0 -356Q78 -352 74 -272Q66 -204 0 -200Q-66 -204 -74 -272Z" fill="url(#cRoo)" />
    <ellipse cy={-236} rx={46} ry={32} fill="#ffe6c8" strokeWidth={4} />
    <ellipse cy={-254} rx={17} ry={11} fill="#3a2530" stroke="none" />
    <g stroke="none">
      {[-1, 1].map((d) => (
        <Eye key={d} x={d * 34} y={-290} r={15} ry={19} lx={lx} ly={ly} p={0.62} skin="#d8945c" closed={mood === 'laugh' ? 1 : blink(t, 1.7)} happy={mood === 'laugh'} line={INKY} />
      ))}
      <Arc x={0} y={-230} w={34} b={mood === 'worry' ? -9 : 14} s={5} c={INKY} />
    </g>
    <path d="M-72 -308Q-66 -372 0 -372Q66 -372 72 -308Q0 -330 -72 -308Z" fill="url(#dTeal)" />
    <path d="M-66 -314Q0 -338 66 -314Q96 -300 100 -290Q0 -322 -72 -304Z" fill="#0c8088" />
    {[-1, 1].map((d) => {
      const hx = d * mix(66, 58, hands),
        hy = mix(-104, -430, hands) + sn(t, 0.8, d * 0.2) * 5;
      return (
        <g key={d}>
          <path d={`M${d * 58} -178Q${d * 112} ${(-178 + hy) / 2} ${hx} ${hy}`} stroke={INKY} strokeWidth={32} fill="none" />
          <path d={`M${d * 58} -178Q${d * 112} ${(-178 + hy) / 2} ${hx} ${hy}`} stroke="#cf8a52" strokeWidth={21} fill="none" />
          <path d={`M${hx - 27} ${hy + 20}Q${hx - 34} ${hy - 26} ${hx - 14} ${hy - 34}Q${hx} ${hy - 44} ${hx + 14} ${hy - 34}Q${hx + 34} ${hy - 26} ${hx + 27} ${hy + 20}Z`} fill="url(#cWhite)" />
        </g>
      );
    })}
  </g>
);

/* ------------------------------------------------ butter and toast ------------------------------------------------
   The same ribbon (W wide, measured across the light) always. On level ground it covers W / sin(height of the Sun). */
export const W0 = 240;
export const SUMMER = 80, // how high the midday Sun is over Delhi: mid-May ...
  WINTER = 38; // ... and late December
export const foot = (alt: number, w = W0) => w / Math.sin(alt * RAD);
export const THICK = 82; // butter on the summer toast; everywhere else the same amount
export const thick = (alt: number) => (THICK * foot(SUMMER)) / foot(alt);
/** light, or butter, that comes from the Sun, `len` away, along a slope and stops at the height y1.
    k: 0 = light, 1 = butter. head = how far its front has come (0-1); tail = how far its end has come */
export const Ribbon: React.FC<{t: number; x: number; y1: number; alt: number; k: number; w?: number; len?: number; head?: number; tail?: number; o?: number; ink?: number}> = ({t, x, y1, alt, k, w = W0, len = 700, head = 1, tail = 0, o = 1, ink = 1}) => {
  const c = useKey();
  if (head <= 0 || o <= 0 || tail >= 1) return null;
  const y0 = -len * (1 - tail),
    ye = head >= 1 ? w : -len * (1 - head),
    n = Math.max(4, Math.ceil((ye - y0) / 40));
  const bulge = (y: number, i: number) => (Math.sin(y / 74 - t * 7 + i * 2.1) * 6 + Math.sin(y / 31 - t * 9.3 + i) * 2.6) * k;
  const side = (d: number, m = 1) =>
    [...Array(n + 1)].map((_, i) => {
      const y = mix(y0, ye, i / n);
      return `${(d * (w / 2 + bulge(y, d) * m)).toFixed(1)} ${y.toFixed(1)}`;
    });
  const r = side(1).reverse(),
    round = w * 0.3;
  const shape = `M${side(-1).join('L')}Q${-w * 0.4} ${ye + round} 0 ${ye + round}Q${w * 0.4} ${ye + round} ${r[0]}L${r.join('L')}Q0 ${y0 - (tail > 0 ? round * 1.4 : 0)} ${side(-1)[0]}Z`;
  return (
    <g opacity={o}>
      <clipPath id={c}>
        <rect x={-2600} y={y1 - 3000} width={7000} height={3000} />
      </clipPath>
      <clipPath id={c + 's'}>
        <path d={shape} />
      </clipPath>
      <linearGradient id={c + 'g'} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor={mixc('#ffe98a', '#fbc02d', k)} />
        <stop offset=".25" stopColor={mixc('#fffbe4', '#fff08a', k)} />
        <stop offset=".6" stopColor={mixc('#fff3a8', '#ffe04e', k)} />
        <stop offset="1" stopColor={mixc('#ffdf6a', '#f6a81c', k)} />
      </linearGradient>
      <g clipPath={`url(#${c})`}>
        <g transform={`translate(${x} ${y1}) rotate(${90 - alt})`}>
          <path d={shape} fill={`url(#${c}g)`} opacity={mix(0.8, 1, k)} stroke={k > 0.4 && ink ? INKY : '#fff'} strokeWidth={6} strokeOpacity={mix(0.7, 1, k)} strokeLinejoin="round" />
          <g clipPath={`url(#${c}s)`}>
            {[...Array(Math.round(len / 60))].map((_, i) => {
              const q = (t * (0.9 + 0.5 * rnd(i)) + rnd(i * 3)) % 1,
                u = (rnd(i * 7) - 0.5) * w * 0.84;
              return <rect key={i} x={u - 4} y={-len - 100 + q * (len + 200)} width={6 + 7 * rnd(i)} height={70 + 90 * rnd(i * 5)} rx={6} fill="#fff" opacity={0.9 - 0.3 * k} />;
            })}
            {k > 0.3 && <path d={`M${side(-0.62).join('L')}`} stroke="#fffbe0" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.8 * k} />}
          </g>
        </g>
      </g>
    </g>
  );
};
/** a little lump of light that turns into a lump of butter. k: 0 = light, 1 = butter */
export const Pat: React.FC<{t: number; x: number; y: number; r: number; k: number; mood?: Mood; a?: number; seed?: number; lx?: number; arms?: number; ly?: number}> = ({t, x, y, r, k, mood = 'happy2', a = 0, seed = 0, lx = 0.4, ly = 0, arms = 1}) => {
  const c = mix(100, 26, k),
    h = mix(100, 74, k);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.1, seed) * 5}) scale(${r / 100})`} strokeLinejoin="round" strokeLinecap="round">
      {k < 0.98 && (
        <g opacity={1 - k} transform={`rotate(${t * 60})`}>
          {[...Array(10)].map((_, i) => (
            <path key={i} d="M-9 -118L0 -152L9 -118Z" fill="#fff6b8" stroke="#f2a52a" strokeWidth={4} transform={`rotate(${i * 36})`} />
          ))}
        </g>
      )}
      {arms > 0 &&
        [-1, 1].map((d) => {
          const hy = -64 + sn(t, 0.6, seed + d * 0.2) * 16;
          return (
            <g key={d}>
              <path d={`M${d * 92} 6Q${d * 134} 0 ${d * 146} ${hy}`} stroke={INKY} strokeWidth={10} fill="none" />
              <circle cx={d * 146} cy={hy} r={16} fill="#fff" stroke={INKY} strokeWidth={5} />
            </g>
          );
        })}
      <rect x={-100} y={-h} width={200} height={h * 2} rx={c} fill={k > 0.5 ? 'url(#dButter)' : 'url(#cSun)'} stroke={INKY} strokeWidth={6} />
      {k > 0.05 && <path d={`M-98 ${-h + 22}L-62 ${-h - 34 * k}H${128}L98 ${-h + 22}Q92 ${-h} 74 ${-h}H-74Q-92 ${-h} -98 ${-h + 22}ZM98 ${-h + 22}L128 ${-h - 34 * k}V${h - 60}L100 ${h - 24}Z`} fill="url(#dButterTop)" stroke={INKY} strokeWidth={6} opacity={k} />}
      <path d="M-70 -34Q-64 -62 -34 -66" stroke="#fff" strokeWidth={10} fill="none" opacity=".9" />
      <Face t={t} r={96} mood={mood} lx={lx} ly={ly} skin="#ffe04e" ink="#5a2c08" seed={seed + 2} gap={0.36} />
    </g>
  );
};
export const TH = 74; // how thick a slice is
/** a slice lying on the table; x, y = the table under its middle. len = how long; butter = [length, thickness] */
export const Toast: React.FC<{t: number; x: number; y: number; len: number; butter?: [number, number]; sag?: number; mood?: Mood; lx?: number; ly?: number; warm?: number; children?: any; seed?: number}> = ({t, x, y, len, butter, sag = 0, mood = 'calm', lx = 0, ly = 0, warm = 0, children, seed = 0}) => {
  const h = len / 2,
    b = sag * 26, // the middle sinks
    top = -TH;
  const [bl, bt] = butter || [0, 0],
    q = bl / 2;
  const drip = (i: number) => (6 + 16 * Math.abs(((i + 0.5) / Math.max(3, Math.round(bl / 74))) * 2 - 1) * (0.6 + 0.4 * rnd(i * 3 + seed))) * cl(bt / 60) + sn(t, 1.7, i * 0.23) * 3;
  const n = Math.max(3, Math.round(bl / 74));
  let under = '';
  for (let i = n - 1; i >= 0; i--) {
    const x0 = -q + ((i + 0.5) * bl) / n,
      u = (bl / n) * 0.5;
    under += `Q${x0 + u * 0.8} ${top - 6 + b + drip(i) + 8} ${x0} ${top - 6 + b + drip(i) + 8}Q${x0 - u * 0.8} ${top - 6 + b + drip(i) + 8} ${x0 - u} ${top - 8 + b}`;
  }
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cy={2} rx={h + 34} ry={20} fill="#5b6fa8" opacity=".24" />
      {/* the top of the slice */}
      <path d={`M${-h} ${top}Q${-h + 2} ${top - 50} ${-h + 44} ${top - 58}H${h - 44}Q${h - 2} ${top - 50} ${h} ${top}Q0 ${top + b * 2} ${-h} ${top}Z`} fill="url(#dBread)" stroke={INKY} strokeWidth={6} />
      {/* the front: crust */}
      <path d={`M${-h} ${top}Q0 ${top + b * 2} ${h} ${top}Q${h + 8} ${top + 44} ${h - 6} -8Q${h - 10} 0 ${h - 26} 0Q0 ${b * 0.7} ${-h + 26} 0Q${-h + 10} 0 ${-h + 6} -8Q${-h - 8} ${top + 44} ${-h} ${top}Z`} fill="url(#dCrust)" stroke={INKY} strokeWidth={6} />
      <path d={`M${-h + 14} ${top + 13}Q0 ${top + 13 + b * 2} ${h - 14} ${top + 13}`} stroke="#ffd9a0" strokeWidth={9} fill="none" strokeLinecap="round" />
      {warm > 0 && <path d={`M${-h} ${top}Q0 ${top + b * 2} ${h} ${top}V-10H${-h}Z`} fill="#ff7a2e" opacity={0.28 * warm} />}
      <g transform={`translate(${-Math.min(0, 0)} ${-TH * 0.42 + b * 0.8})`}>
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * 42} cy={12} rx={10} ry={6} fill="#ff6a4a" opacity=".5" />
        ))}
        <Face t={t} r={62} mood={mood} lx={lx} ly={ly} skin="#cf8840" ink="#3f1f0a" seed={7 + seed} gap={0.36} />
      </g>
      {bt > 1 && (
        <g>
          <path d={`M${-q} ${top - 8 + b * 0.4}V${top - 8 - bt + 12}Q${-q} ${top - 8 - bt} ${-q + 12} ${top - 8 - bt}H${q - 12}Q${q} ${top - 8 - bt} ${q} ${top - 8 - bt + 12}V${top - 8 + b * 0.4}${under}Z`} fill="url(#dButter)" stroke={INKY} strokeWidth={5.5} />
          <path d={`M${-q + 2} ${top - 6 - bt + 6}L${-q + 34} ${top - 40 - bt}H${q - 34}L${q - 2} ${top - 6 - bt + 6}Q${q - 6} ${top - 8 - bt} ${q - 14} ${top - 8 - bt}H${-q + 14}Q${-q + 6} ${top - 8 - bt} ${-q + 2} ${top - 6 - bt + 6}Z`} fill="url(#dButterTop)" stroke={INKY} strokeWidth={5.5} />
          <path d={`M${-q + 40} ${top - 26 - bt}H${q * 0.2}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity=".95" />
          {bt > 40 && <path d={`M${-q + 20} ${top - bt + 22}V${top - 26}`} stroke="#fffbe0" strokeWidth={9} strokeLinecap="round" opacity=".9" />}
        </g>
      )}
      {children}
    </g>
  );
};
export const Knife: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5.5} strokeLinejoin="round">
    <rect x={-92} y={-13} width={104} height={26} rx={12} fill="url(#dCoral)" />
    <path d="M10 -15H150Q192 -14 194 8Q192 20 160 18H10Z" fill="url(#dSteel)" />
    <path d="M24 -5H140" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
  </g>
);
/** a measure that shows how thick something is */
export const Thickness: React.FC<{x: number; y: number; h: number; p: number; text: string; c?: string; side?: number}> = ({x, y, h, p, text, c = CORAL, side = 1}) =>
  p <= 0 ? null : (
    <g opacity={cl(p * 2)}>
      <path d={`M${x} ${y}V${y - h * p}M${x - 18} ${y}H${x + 18}M${x - 18} ${y - h * p}H${x + 18}`} stroke="#fff" strokeWidth={17} strokeLinecap="round" />
      <path d={`M${x} ${y}V${y - h * p}M${x - 18} ${y}H${x + 18}M${x - 18} ${y - h * p}H${x + 18}`} stroke={c} strokeWidth={9} strokeLinecap="round" />
      <Card text={text} s={44} c={c} x={x + side * 108} y={y - h / 2} p={cl(p)} />
    </g>
  );

/* ------------------------------------------------ days, months, things to wear ------------------------------------------------ */
/** 24 hours; the first `h` of them are light */
export const DayBar: React.FC<{x: number; y: number; h: number; w?: number; o?: number; c?: string; p?: number}> = ({x, y, h, w = 960, o = 1, c = MANGO, p = 1}) => {
  const q = w / 24;
  return p <= 0 ? null : (
    <g transform={`translate(${x - (w / 2) * p} ${y}) scale(${p})`} opacity={o}>
      <rect x={-12} y={-34} width={w + 24} height={68} rx={22} fill="#fffdf5" stroke={INKY} strokeWidth={5} />
      {[...Array(24)].map((_, i) => {
        const f = cl(h - i);
        return (
          <g key={i}>
            <rect x={i * q + 3} y={-22} width={q - 6} height={44} rx={7} fill="#b9cdea" />
            {f > 0 && <rect x={i * q + 3} y={-22} width={(q - 6) * f} height={44} rx={7} fill={c} />}
          </g>
        );
      })}
    </g>
  );
};
export const Page: React.FC<{t: number; x: number; y: number; s?: number; text: string; turn?: number; a?: number; c?: string}> = ({x, y, s = 1, text, turn = 1, a = 0, c = CORAL}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <rect x={-112} y={-96} width={236} height={214} rx={20} fill="#1f4f8a" opacity=".2" stroke="none" />
    <rect x={-118} y={-104} width={236} height={214} rx={20} fill="#fffdf5" />
    <path d="M-118 -46V-84Q-118 -104 -98 -104H98Q118 -104 118 -84V-46Z" fill={c} />
    {[-62, 62].map((q) => (
      <rect key={q} x={q - 8} y={-124} width={16} height={42} rx={8} fill="url(#dSteel)" strokeWidth={4} />
    ))}
    <g transform={`translate(0 34) scale(1 ${turn})`}>
      <g stroke="none">
        <Txt x={0} y={text.length > 5 ? 16 : 28} s={text.length > 7 ? 32 : text.length > 5 ? 37 : 78} c={INKY}>
          {text}
        </Txt>
      </g>
    </g>
  </g>
);
/** folded, with a ribbon of its own colour. x, y = the middle of its lower edge */
export const Folded: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5.5} strokeLinejoin="round">
    <path d="M-98 -26Q-104 0 -84 2H84Q104 0 98 -26Z" fill="#0c8088" />
    <path d="M-100 -52Q-106 -24 -86 -22H86Q106 -24 100 -52Z" fill="url(#dTeal)" />
    <path d="M-98 -54Q-100 -92 -72 -92H72Q100 -92 98 -54Q96 -46 86 -46H-86Q-96 -46 -98 -54Z" fill="url(#dTeal)" />
    <path d="M-40 -92Q-36 -116 0 -116Q36 -116 40 -92Q36 -76 0 -76Q-36 -76 -40 -92Z" fill="#0c8088" />
    <ellipse cy={-101} rx={24} ry={8} fill="#075a63" strokeWidth={3} />
    {[-70, -46, 46, 70].map((q) => (
      <path key={q} d={`M${q} -84l7 8l-7 8l7 8`} stroke="#c9fff4" strokeWidth={4} fill="none" />
    ))}
  </g>
);
export const Soup: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; hand: P; legs?: number}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, hand}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={4} rx={120} ry={13} fill="#2a3f7a" opacity=".22" stroke="none" />
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 40} -44V-8`} strokeWidth={10} />
        <path d={`M${d * 40 - 18} 0Q${d * 40 - 20} -18 ${d * 40} -18Q${d * 40 + 26} -16 ${d * 40 + 26} 0Z`} fill={CORAL} />
      </g>
    ))}
    {[0, 1, 2].map((i) => {
      const q = (t * 0.5 + i / 3) % 1;
      return <path key={i} d={`M${-46 + i * 46} ${-222 - q * 70}q18 -16 0 -32t0 -32`} stroke="#fff" strokeWidth={13} fill="none" opacity={0.85 * Math.sin(q * Math.PI)} />;
    })}
    <ellipse cy={-190} rx={132} ry={30} fill="url(#dBowl)" />
    <ellipse cy={-188} rx={112} ry={21} fill="#ff9a4a" strokeWidth={4} />
    <path d="M-132 -188Q-126 -44 -46 -38H46Q126 -44 132 -188Q0 -140 -132 -188Z" fill="url(#dBowl)" />
    <path d="M-124 -140Q0 -94 124 -140" stroke={TEAL} strokeWidth={9} fill="none" />
    <g transform="translate(0 -92)">
      <Face t={t} r={84} mood={mood} lx={lx} ly={0} skin="#eef6fa" ink={INKY} seed={9} gap={0.36} />
    </g>
    <path d={`M-122 -120Q${(-122 + hand[0]) / 2} ${hand[1] + 34} ${hand[0]} ${hand[1]}`} strokeWidth={10} fill="none" />
    <circle cx={hand[0]} cy={hand[1]} r={19} fill="url(#cWhite)" />
  </g>
);
export const ConeGuy: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; hand: P}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, hand}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={4} rx={90} ry={12} fill="#2a3f7a" opacity=".22" stroke="none" />
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 14} -62L${d * 26} -8`} strokeWidth={10} />
        <path d={`M${d * 26 - 20} 0Q${d * 26 - 22} -18 ${d * 26} -18Q${d * 26 + 26} -16 ${d * 26 + 26} 0Z`} fill={TEAL} />
      </g>
    ))}
    <g strokeWidth={4}>
      <Cone t={t} x={0} y={-44} s={1.45} mood={mood} lx={lx} />
    </g>
    <path d={`M36 -150Q${(36 + hand[0]) / 2} ${hand[1] + 40} ${hand[0]} ${hand[1]}`} strokeWidth={10} fill="none" />
    <circle cx={hand[0]} cy={hand[1]} r={19} fill="url(#cWhite)" />
  </g>
);

/* ------------------------------------------------ places and changes of place ------------------------------------------------ */
/** a round window that opens on another place */
export const Iris: React.FC<{x: number; y: number; p: number; children: any; c?: string}> = ({x, y, p, children, c = '#fff3c4'}) => {
  const id = useKey();
  return p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2150} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={36 * (1 - p) + 10} />}
    </g>
  );
};
/** the camera whips from one place to the next: dx, dy = which way it looks */
export const Whip: React.FC<{t: number; a: number; d?: number; dx?: number; dy?: number; from: any; to: any}> = ({t, a, d = 0.55, dx = 1, dy = 0, from, to}) => {
  const p = pr(t, a, a + d, eio),
    k = useKey();
  const cut = (c: any) => <g clipPath={`url(#${k})`}>{c}</g>;
  return (
    <g>
      <clipPath id={k}>
        <rect x={-2} y={-2} width={1924} height={1084} />
      </clipPath>
      {p < 1 && <g transform={`translate(${-dx * 1920 * p} ${-dy * 1080 * p})`}>{cut(from)}</g>}
      {p > 0 && <g transform={`translate(${dx * 1920 * (1 - p)} ${dy * 1080 * (1 - p)})`}>{cut(to)}</g>}
    </g>
  );
};
/** bright space, with slow stars in front of the painted ones */
export const Space: React.FC<{t: number; v: View; children?: any; seed?: number}> = ({t, v, children, seed = 0}) => (
  <g>
    <Place id="brightspace" v={v} d={0.35} />
    <Layer v={v} d={0.55}>
      {[...Array(34)].map((_, i) => {
        const r = (3 + 7 * rnd(i * 3 + seed)) * (0.7 + 0.3 * Math.abs(sn(t, 2 + rnd(i) * 2, rnd(i * 5))));
        return <path key={i} transform={`translate(${-900 + rnd(i * 7 + seed) * 3700} ${-300 + rnd(i * 11 + seed) * 1700}) scale(${r})`} d="M0-2.4Q.3-.3 2.4 0Q.3.3 0 2.4Q-.3.3-2.4 0Q-.3-.3 0-2.4Z" fill="#fffef0" opacity={0.85} />;
      })}
    </Layer>
    {children}
  </g>
);
/** the winter park: low mist, marigolds that nod, a dry leaf or two */
/** low winter sunshine over the painted park: Delhi has no snow, so what is white there turns to gold */
export const Low: React.FC = () => (
  <g style={{mixBlendMode: 'multiply'}}>
    <linearGradient id="low" x2="0" y2="1">
      <stop offset=".12" stopColor="#fff" />
      <stop offset=".42" stopColor="#ffedc4" />
      <stop offset=".62" stopColor="#f5e0a2" />
      <stop offset="1" stopColor="#fce7b2" />
    </linearGradient>
    <rect x={-300} y={-100} width={2520} height={1280} fill="url(#low)" />
  </g>
);
export const Park: React.FC<{t: number; v: View; children?: any; d?: number}> = ({t, v, children, d = 1}) => (
  <g>
    <Place id="winterpark" v={v} d={d}>
      <defs>
        <radialGradient id="mist">
          <stop offset="0" stopColor="#fffaf0" stopOpacity=".95" />
          <stop offset=".45" stopColor="#fffaf0" stopOpacity=".6" />
          <stop offset="1" stopColor="#fffaf0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <Low />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx={sn(t, 17, i * 0.21) * 160 + i * 480} cy={[575, 690, 600, 700, 585][i]} rx={620} ry={[92, 58, 100, 56, 94][i]} fill="url(#mist)" opacity={0.95} />
      ))}
      <Glow x={1620} y={250} r={620} c="#ffe9a8" o={0.6} />
    </Place>
    {children}
    {[...Array(7)].map((_, i) => {
      const q = (t * 0.13 + rnd(i * 3)) % 1;
      return <path key={i} d="M0 -13Q12 -4 0 15Q-12 -4 0 -13Z" fill={i % 2 ? '#f0a13a' : '#e0762f'} transform={`translate(${rnd(i) * 1900 + sn(t, 3, i) * 60 - q * 160} ${-40 + q * 1180}) rotate(${t * 70 + i * 50})`} opacity=".9" />;
    })}
  </g>
);
/** the roof in May: hot air, petals, a bird */
export const Roof: React.FC<{t: number; v: View; children?: any; heat?: number; sunX?: number; soft?: number}> = ({t, v, children, heat = 1, sunX = 1010, soft = 0}) => (
  <g>
    {soft < 1 && <Place id="terrace" v={v} d={1} />}
    {soft > 0 && <Place id="terrace_blur" v={v} d={1} op={soft} />}
    <Place id="terrace" v={v} d={1} op={0}>
      <Sun t={t} x={sunX} y={185} r={70} mood="sly" shades={1} />
      {[...Array(9)].map((_, i) => {
        const q = (t * 0.32 + i / 9) % 1,
          x = 130 + i * 205;
        return <path key={i} d={`M${x} ${1010 - q * 420}q20 -26 0 -52t0 -52t0 -52`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.42 * heat * Math.sin(q * Math.PI)} />;
      })}
      <Flap t={t} x={((t * 90) % 2500) - 250} y={330 + sn(t, 3) * 26} />
    </Place>
    {children}
    {[...Array(8)].map((_, i) => {
      const q = (t * 0.1 + rnd(i * 3 + 2)) % 1;
      return <ellipse key={i} rx={11} ry={7} fill={i % 2 ? '#e8408f' : '#ff7ab8'} transform={`translate(${-60 + rnd(i) * 1300 + q * 700} ${300 + rnd(i * 7) * 250 + q * 560 + sn(t, 2, i) * 26}) rotate(${t * 80 + i * 40})`} opacity={0.9 * Math.sin(q * Math.PI)} />;
    })}
  </g>
);
export const Flap: React.FC<{t: number; x: number; y: number; s?: number; c?: string}> = ({t, x, y, s = 1, c = '#3d5a7c'}) => {
  const f = Math.sin(t * 9);
  return <path d={`M-34 ${-14 * f}Q-14 ${-10 * f - 6} 0 0Q14 ${-10 * f - 6} 34 ${-14 * f}Q14 ${-2 * f + 3} 0 7Q-14 ${-2 * f + 3} -34 ${-14 * f}Z`} fill={c} transform={`translate(${x} ${y}) scale(${s})`} />;
};
export {GOLD};
