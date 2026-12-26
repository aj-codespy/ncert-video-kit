// The cast, props and sets of this film. Places and the girl are painted (pictures.json); the drop, the neighbours, the animals and everything that moves are drawn here.
import React from 'react';
import {Glow, KFace, Layer, Pic, Place, Txt, back, blink, cl, eo, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INKY = '#14222c'; // the dark outline of the painted people
export const CLAY = '#4a2413'; // the dark outline of everything made of brick and clay
const girl = {skin: '#d08a5b', brow: '#10202a'};
const PEOPLE = {
  pour: {face: [385, 238, 46], size: 1.7, ...girl},
  run: {face: [842, 232, 36], size: 1.55, ...girl, tilt: 6},
  point: {face: [372, 250, 48], size: 1.75, ...girl},
  carry: {face: [446, 500, 34], size: 1.5, ...girl},
  seal: {face: [398, 232, 47], size: 1.7, ...girl},
  wave: {face: [450, 228, 54], size: 1.85, ...girl},
} satisfies Record<string, Person>;
export const {Kid, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'wave');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** where a point pinned to a painting lands on the screen (the same sum as <Place>) */
export const pin = (v: View, x: number, y: number, d = 1): P => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return [960 + (x - 960 - cl((v.cx - 960) * d, -X, X)) * z, 540 + (y - 540 - cl((v.cy - 540) * d, -Y, Y)) * z];
};
const line = (p: P[]) => 'M' + p.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L');
export const poly = (p: P[]) => line(p) + 'Z';
/** how far along a line of points we are (q = 0 to 1): x, y and the slope in degrees */
export const along = (p: P[], q: number): [number, number, number] => {
  const seg = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1])),
    all = seg.reduce((a, b) => a + b, 0);
  let s = cl(q) * all;
  for (let i = 0; i < seg.length; i++) {
    if (s <= seg[i] || i === seg.length - 1) {
      const k = s / seg[i];
      return [mix(p[i][0], p[i + 1][0], k), mix(p[i][1], p[i + 1][1], k), (Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0]) * 180) / Math.PI];
    }
    s -= seg[i];
  }
  return [0, 0, 0];
};
export const long = (p: P[]) => p.slice(1).reduce((a, b, i) => a + Math.hypot(b[0] - p[i][0], b[1] - p[i][1]), 0);

const TINT: [string, string, string, string][] = [
  ['dHero', '#e9fbff', '#5fc6f2', '#1c78bd'],
  ['dTeal', '#e2fff8', '#58d3c4', '#17857f'],
  ['dIndi', '#eceeff', '#8ea6f2', '#3d54b8'],
  ['dSky', '#f4feff', '#9be2f4', '#3f9ecb'],
  ['dClean', '#ffffff', '#b9f2ff', '#4bbde4'],
];
const DRESS: [string, string][] = [
  ['#2f9a95', '#155a5c'],
  ['#efb23c', '#b06f14'],
  ['#4f66b8', '#28346f'],
  ['#a7597c', '#64304c'],
  ['#7fa35a', '#47662f'],
  ['#ee7f52', '#a94424'],
];
/** colours, bricks and water; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {TINT.map(([id, a, b, c]) => (
      <radialGradient key={id} id={id} cx=".36" cy=".5" r=".72">
        <stop offset="0" stopColor={a} />
        <stop offset=".42" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </radialGradient>
    ))}
    {DRESS.map(([a, b], i) => (
      <linearGradient key={i} id={'fk' + i} x1="0" x2="1" y1="0" y2=".25">
        <stop offset="0" stopColor={b} />
        <stop offset=".4" stopColor={a} />
        <stop offset="1" stopColor={a} />
      </linearGradient>
    ))}
    <linearGradient id="pBrick" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#e89a68" />
      <stop offset=".5" stopColor="#cf7746" />
      <stop offset="1" stopColor="#a9532d" />
    </linearGradient>
    <linearGradient id="pClay" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f0905e" />
      <stop offset=".5" stopColor="#c8603a" />
      <stop offset="1" stopColor="#7e3219" />
    </linearGradient>
    <linearGradient id="pStone" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3d6" />
      <stop offset=".55" stopColor="#e6cd9c" />
      <stop offset="1" stopColor="#b58f58" />
    </linearGradient>
    <linearGradient id="pStraw" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f3cf78" />
      <stop offset=".5" stopColor="#c99738" />
      <stop offset="1" stopColor="#77501a" />
    </linearGradient>
    <linearGradient id="pBus" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe06a" />
      <stop offset=".5" stopColor="#ffbe1f" />
      <stop offset="1" stopColor="#d98a0a" />
    </linearGradient>
    <linearGradient id="pBull" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset=".6" stopColor="#e4d3bb" />
      <stop offset="1" stopColor="#a98f73" />
    </linearGradient>
    <linearGradient id="pUni" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d99a62" />
      <stop offset=".6" stopColor="#b36c38" />
      <stop offset="1" stopColor="#70391a" />
    </linearGradient>
    <linearGradient id="pWater" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#a5e2ec" />
      <stop offset=".25" stopColor="#4fa9c4" />
      <stop offset="1" stopColor="#1d5f80" />
    </linearGradient>
    <linearGradient id="pSea" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#8fdad8" />
      <stop offset=".3" stopColor="#3a9fb0" />
      <stop offset="1" stopColor="#14506c" />
    </linearGradient>
    <linearGradient id="pEarth" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#a8693c" />
      <stop offset=".5" stopColor="#7c4626" />
      <stop offset="1" stopColor="#4a2614" />
    </linearGradient>
    <linearGradient id="pDark" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#1e0e07" stopOpacity=".75" />
      <stop offset="1" stopColor="#1e0e07" stopOpacity=".1" />
    </linearGradient>
    <pattern id="wallS" width="56" height="28" patternUnits="userSpaceOnUse">
      <rect width="56" height="28" fill="#8a4a2a" />
      {[[1, 1, 0], [29, 1, 1], [-13, 15, 2], [15, 15, 3], [43, 15, 2]].map(([x, y, i], k) => (
        <rect key={k} x={x} y={y} width="26" height="12" rx="2" fill={['#cb8354', '#c2784a', '#d39062', '#ba7044'][i]} />
      ))}
    </pattern>
    <pattern id="wall" width="128" height="64" patternUnits="userSpaceOnUse">
      <rect width="128" height="64" fill="#7c3c20" />
      {[[2, 2, 0], [66, 2, 1], [-30, 34, 2], [34, 34, 3], [98, 34, 2]].map(([x, y, i], k) => (
        <g key={k}>
          <rect x={x} y={y} width="60" height="28" rx="4" fill={['#cf7b4a', '#c56f41', '#d9895a', '#bd673a'][i]} />
          <rect x={x + 3} y={y + 2.5} width="54" height="6" rx="3" fill="#f3b184" opacity=".5" />
        </g>
      ))}
    </pattern>
  </defs>
);

/* ---- the hero: one drop of bath water, and his friends. y = the ground he stands on, about 200 tall at s = 1 ---- */
export type Feel = 'calm' | 'joy' | 'shock' | 'worry' | 'sly' | 'strain' | 'sleep' | 'proud';
type Pt = [number, number];
const POSE: Record<string, [Pt, Pt]> = {
  down: [[-76, -52], [76, -52]],
  up: [[-84, -176], [84, -176]],
  wave: [[-78, -56], [92, -172]],
  shrug: [[-98, -112], [98, -112]],
  point: [[-72, -58], [122, -104]],
  push: [[70, -106], [84, -74]],
  come: [[-74, -56], [96, -120]],
  hips: [[-62, -68], [62, -68]],
  brow: [[-72, -58], [30, -150]],
  out: [[-104, -100], [104, -100]],
};
export type DropP = {
  t: number; x: number; y: number; s?: number; feel?: Feel; lx?: number; ly?: number; pose?: keyof typeof POSE; hands?: [Pt, Pt]; go?: number; pace?: number;
  lean?: number; hero?: boolean; hat?: number; tint?: number; seed?: number; dirt?: number; wind?: number; sq?: number; a?: number; flip?: boolean; o?: number; legs?: boolean; sit?: boolean; shade?: boolean; towel?: boolean;
};
export const Drop: React.FC<DropP> = ({
  t, x, y, s = 1, feel = 'calm', lx = 0, ly = 0, pose = 'down', hands, go = 0, pace = 2.4, lean = 0, hero, hat = 0, tint = hero ? 0 : 1, seed = 0, dirt = 0, wind = 0, sq = 0, a = 0, flip, o = 1, legs = true, sit, shade = true, towel = hero,
}) => {
  if (o <= 0 || s <= 0.01) return null;
  const ph = (t * pace + rnd(seed * 3.3)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 9 * go + sn(t, 1.7, rnd(seed)) * 2.5 * (1 - go) + (sit ? -26 : 0),
    tip = lean * 34 + sn(t, 1.3, rnd(seed)) * 5,
    base = POSE[pose],
    H = (hands || base).map(([hx, hy], i) => {
      const d = i ? 1 : -1,
        sw = pose === 'down' && !hands ? Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 26 * go : 0,
        wv = pose === 'wave' && i ? sn(t, 0.55) * 16 : pose === 'up' ? sn(t, 0.5, i * 0.5 + rnd(seed)) * 10 : pose === 'come' && i ? sn(t, 0.6) * 18 : 0;
      return [hx + sw + wv, hy + (hands ? 0 : Math.abs(sw) * -0.3 - bob * 0.6) - (pose === 'come' && i ? Math.abs(sn(t, 0.6)) * 26 : 0)] as Pt;
    }),
    foot = (d: number) => {
      const q = ph + (d > 0 ? Math.PI : 0);
      return sit ? [d * 24 + 6, -2 + sn(t, 1.4, d * 0.2) * 6] : [d * 24 + Math.sin(q) * 34 * go, -Math.max(0, Math.cos(q)) * 24 * go];
    },
    shut = feel === 'sleep' || feel === 'joy' ? 1 : blink(t, rnd(seed) * 2.5),
    big = feel === 'shock' ? 1.25 : 1,
    col = `url(#${TINT[tint % TINT.length][0]})`,
    ink = '#0f3350';
  const body = `M${tip} -212C${tip * 0.5 + 12} -176 64 -150 64 -92A64 64 0 0 1 -64 -92C-64 -150 ${tip * 0.5 - 12} -176 ${tip} -212Z`;
  const arm = (i: number) => {
    const d = i ? 1 : -1,
      [hx, hy] = H[i],
      sx = d * 52,
      sy = -88 - bob;
    return (
      <g key={i}>
        <path d={`M${sx} ${sy}Q${(sx + hx) / 2 + d * 14} ${(sy + hy) / 2 + 20} ${hx} ${hy}`} stroke={ink} strokeWidth={17} fill="none" strokeLinecap="round" />
        <path d={`M${sx} ${sy}Q${(sx + hx) / 2 + d * 14} ${(sy + hy) / 2 + 20} ${hx} ${hy}`} stroke={hero ? '#58b8e6' : '#7fcfe6'} strokeWidth={9} fill="none" strokeLinecap="round" />
        <circle cx={hx} cy={hy} r={14} fill="#f2fdff" stroke={ink} strokeWidth={4.5} />
        <path d={`M${hx - 5} ${hy - 10}q-2 -9 5 -9q6 1 4 10`} fill="#f2fdff" stroke={ink} strokeWidth={3.5} strokeLinecap="round" transform={`rotate(${d * -30} ${hx} ${hy})`} />
      </g>
    );
  };
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -s : s) * (1 + sq * 0.5)} ${s * (1 - sq)})`} strokeLinejoin="round">
      {shade && <ellipse cy={3} rx={66} ry={10} fill="#1c0d05" opacity=".3" />}
      {legs &&
        [-1, 1].map((d) => {
          const [fx, fy] = foot(d);
          return (
            <g key={d}>
              <path d={`M${d * 22} ${-40 - bob}Q${(d * 22 + fx) / 2 + 9 * go} ${-22 + fy / 2} ${fx} ${fy - 9}`} stroke={ink} strokeWidth={15} fill="none" strokeLinecap="round" />
              <path d={`M${d * 22} ${-40 - bob}Q${(d * 22 + fx) / 2 + 9 * go} ${-22 + fy / 2} ${fx} ${fy - 9}`} stroke={hero ? '#58b8e6' : '#7fcfe6'} strokeWidth={7} fill="none" strokeLinecap="round" />
              <path d={`M${fx - 13} ${fy}Q${fx - 14} ${fy - 17} ${fx + 5} ${fy - 17}Q${fx + 25} ${fy - 13} ${fx + 25} ${fy}Z`} fill={hero ? '#2f8fcb' : '#3aa6b8'} stroke={ink} strokeWidth={4.5} />
            </g>
          );
        })}
      {arm(0)}
      <g transform={`translate(0 ${-bob})`}>
        <path d={body} fill={col} stroke={ink} strokeWidth={6} />
        <path d="M44 -120A58 58 0 0 1 -26 -40A66 66 0 0 0 44 -120Z" fill="#0f4f86" opacity=".28" />
        <path d={`M-46 -108Q-48 -136 ${tip * 0.4 - 16} -162`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".85" />
        <circle cx={-46} cy={-88} r={5} fill="#fff" opacity=".85" />
        {dirt > 0 && (
          <g fill="#8a5a34" opacity={dirt * 0.85}>
            <path d="M22 -146q16 -6 20 8q-4 12 -16 8q-12 -4 -4 -16Z" />
            <path d="M-50 -66q12 -8 18 2q0 12 -10 12q-12 -2 -8 -14Z" />
            <circle cx={36} cy={-58} r={6} />
          </g>
        )}
        {/* face */}
        <g transform={`translate(${lx * 8} ${-104 + ly * 5})`}>
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${d * 22} 0)`}>
              {shut > 0.6 ? (
                <path d={feel === 'joy' ? 'M-12 5Q0 -14 12 5' : 'M-11 0Q0 10 11 0'} stroke={ink} strokeWidth={5.5} fill="none" strokeLinecap="round" />
              ) : (
                <>
                  <ellipse rx={14 * big} ry={(feel === 'strain' ? 8 : 17) * big} fill="#fff" stroke={ink} strokeWidth={3.5} />
                  <circle cx={lx * 6} cy={ly * 6 + 1} r={feel === 'shock' ? 6 : 8.5} fill={ink} />
                  <circle cx={lx * 6 + 3} cy={ly * 6 - 2.5} r={2.8} fill="#fff" />
                </>
              )}
              {(feel === 'worry' || feel === 'strain' || feel === 'sly' || feel === 'shock' || feel === 'proud') && (
                <path d={`M-13 ${-24 - (feel === 'shock' ? 10 : 0)}H13`} stroke={ink} strokeWidth={6} strokeLinecap="round" transform={`rotate(${feel === 'worry' ? d * 20 : feel === 'strain' || feel === 'sly' ? d * -18 : d * 6} 0 -24)`} />
              )}
            </g>
          ))}
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * 41} cy={16} rx={9} ry={6} fill="#ff8fa0" opacity=".6" />
          ))}
          {feel === 'joy' ? (
            <path d="M-15 17Q0 22 15 17Q13 40 0 40Q-13 40 -15 17Z" fill="#7d2038" stroke={ink} strokeWidth={4} />
          ) : feel === 'shock' ? (
            <ellipse cy={29} rx={8} ry={11} fill="#7d2038" stroke={ink} strokeWidth={4} />
          ) : feel === 'worry' ? (
            <path d="M-12 31Q0 19 12 31" stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : feel === 'strain' ? (
            <g>
              <rect x={-14} y={19} width={28} height={13} rx={6} fill="#fff" stroke={ink} strokeWidth={4} />
              <path d="M-5 19v13M5 19v13" stroke={ink} strokeWidth={2.5} />
            </g>
          ) : (
            <path d={feel === 'sleep' ? 'M-6 26Q0 30 6 26' : feel === 'sly' ? 'M-8 27Q6 32 15 20' : 'M-13 21Q0 35 13 21'} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />
          )}
        </g>
        {towel && (
          <g stroke="#6d2416" strokeWidth={4}>
            <path d={`M-54 -58Q${-76 - wind * 60} ${-56 + wind * 8 + sn(t, 0.7) * (4 + wind * 8)} ${-88 - wind * 86} ${-30 - wind * 34 + sn(t, 0.7, 0.2) * (4 + wind * 14)}L${-66 - wind * 78} ${-14 - wind * 22 + sn(t, 0.7, 0.2) * (4 + wind * 14)}Q${-58 - wind * 40} -34 -40 -46Z`} fill="#fff3da" />
            <path d={`M${-81 - wind * 80} ${-32 - wind * 32 + sn(t, 0.7, 0.2) * (4 + wind * 14)}L${-60 - wind * 72} ${-16 - wind * 22 + sn(t, 0.7, 0.2) * (4 + wind * 14)}`} stroke="#d8492f" strokeWidth={7} />
            <path d="M-62 -72Q0 -38 62 -72L58 -50Q0 -16 -54 -50Z" fill="#fff3da" />
            <path d="M-58 -59Q0 -25 58 -59" stroke="#d8492f" strokeWidth={6} fill="none" />
          </g>
        )}
        {hat === 1 && (
          <g transform={`translate(${tip * 0.7 + 14} -176)`} stroke={ink} strokeWidth={3}>
            {[0, 1, 2, 3, 4].map((i) => (
              <ellipse key={i} cy={-14} rx={9} ry={13} fill="#ffb3c4" transform={`rotate(${i * 72})`} />
            ))}
            <circle r={8} fill="#ffd23a" />
          </g>
        )}
        {hat === 2 && (
          <g stroke={ink} strokeWidth={4.5} transform="translate(0 4)">
            <path d="M-46 -150Q-50 -200 0 -206Q50 -200 46 -150Q0 -172 -46 -150Z" fill="#ef7f52" />
            <path d="M-42 -164Q0 -192 44 -170M-30 -186Q4 -202 38 -184" stroke="#a94424" fill="none" strokeWidth={4} />
            <circle cy={-172} r={8} fill="#ffd23a" />
          </g>
        )}
        {hat === 3 && (
          <g stroke="#6d2416" strokeWidth={2.5}>
            {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
              <circle key={i} cx={i * 16} cy={-44 - i * i * 3} r={8} fill={i % 2 ? '#fff3da' : '#e0563a'} />
            ))}
          </g>
        )}
        {hat === 4 && (
          <g stroke={CLAY} strokeWidth={4.5}>
            <path d="M-54 -148Q-50 -196 0 -198Q50 -196 54 -148Z" fill="url(#pClay)" />
            <rect x={-60} y={-156} width={120} height={14} rx={7} fill="#e58a5c" />
          </g>
        )}
        {hat === 5 && <path d="M0 -76Q-12 -88 -34 -72Q-16 -62 0 -72Q16 -62 34 -72Q12 -88 0 -76Z" fill="#3a2a24" stroke={ink} strokeWidth={2.5} />}
        {hat === 6 && (
          <g transform={`translate(${tip * 0.8} -190) rotate(${-20 + sn(t, 1.6) * 8})`} stroke="#25502a" strokeWidth={4}>
            <path d="M0 0Q30 -34 70 -18Q44 16 0 0Z" fill="#7cc15a" />
            <path d="M4 -1Q34 -12 62 -17" fill="none" strokeWidth={3} />
          </g>
        )}
      </g>
      {arm(1)}
    </g>
  );
};

/* ---- the people of the city. h = height; hands are given for a person 400 tall, feet at 0,0 ---- */
export type FolkP = {
  t: number; x: number; y: number; h?: number; k?: number; mood?: Mood; lx?: number; ly?: number; go?: number; pace?: number; hands?: [Pt, Pt]; flip?: boolean; item?: 'pot' | 'bundle' | 'basket' | 'none'; seed?: number; o?: number; lean?: number; kid?: boolean;
};
const elbow = (sx: number, sy: number, hx: number, hy: number, d: number): Pt => {
  const L = 62,
    dx = hx - sx,
    dy = hy - sy,
    r = Math.min(Math.hypot(dx, dy) || 1, 2 * L - 1),
    b = Math.sqrt(Math.max(0, L * L - (r * r) / 4)),
    n = Math.hypot(dx, dy) || 1;
  const nx = (-dy / n) * d,
    ny = (dx / n) * d;
  return [sx + dx / 2 + nx * b, sy + dy / 2 + ny * b];
};
export const Folk: React.FC<FolkP> = ({t, x, y, h = 400, k = 0, mood = 'happy2', lx = 0, ly = 0, go = 0, pace = 1.1, hands, flip, item = 'none', seed = k, o = 1, lean = 0, kid}) => {
  if (o <= 0 || h < 4) return null;
  const ph = (t * pace + rnd(seed * 2.7)) * Math.PI * 2,
    bob = Math.abs(Math.cos(ph)) * 7 * go + sn(t, 2.6, rnd(seed)) * 1.4,
    S = '#cf8a5c',
    S2 = ['#cf8a5c', '#b97648', '#c98154', '#c58560', '#cf8a5c', '#bd7a4e'][k % 6],
    c = k % 6,
    man = c === 1 || c === 2 || c === 4,
    old = c === 3;
  const foot = (d: number): Pt => {
    const q = ph + (d > 0 ? Math.PI : 0);
    return [d * mix(20, 6, go) + Math.sin(q) * 46 * go, -Math.max(0, Math.cos(q)) * 22 * go];
  };
  const H: [Pt, Pt] = hands || [
    item === 'pot' ? [-34, -404 - bob] : [-62 + Math.sin(ph + Math.PI) * 34 * go, -150 - bob],
    item === 'bundle' ? [38, -300 - bob] : item === 'basket' ? [52, -190 - bob] : [62 + Math.sin(ph) * 34 * go, -150 - bob],
  ];
  if (!hands && item === 'basket') H[0] = [10, -188 - bob];
  const limb = (p: string, w: number, col: string) => (
    <>
      <path d={p} stroke={INKY} strokeWidth={w + 9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={p} stroke={col} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
  const arm = (i: number) => {
    const d = i ? 1 : -1,
      sx = d * 40,
      sy = -256 - bob,
      [hx, hy] = H[i],
      [ex, ey] = elbow(sx, sy, hx, hy, hy < sy - 60 ? d : -d);
    return (
      <g key={i}>
        {limb(`M${sx} ${sy}L${ex} ${ey}L${hx} ${hy}`, 15, S2)}
        <circle cx={hx} cy={hy} r={11} fill={S2} stroke={INKY} strokeWidth={4.5} />
        {!man && [0, 1, 2].map((j) => <circle key={j} cx={mix(hx, ex, 0.2 + j * 0.1)} cy={mix(hy, ey, 0.2 + j * 0.1)} r={8.5} fill="#fff6e4" stroke={INKY} strokeWidth={2.4} />)}
        <path d={`M${sx - d * 4} ${sy}L${mix(sx, ex, 0.55)} ${mix(sy, ey, 0.55)}`} stroke={INKY} strokeWidth={35} strokeLinecap="round" />
        <path d={`M${sx - d * 4} ${sy}L${mix(sx, ex, 0.55)} ${mix(sy, ey, 0.55)}`} stroke={DRESS[c][0]} strokeWidth={26} strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${lean}) scale(${((flip ? -1 : 1) * h) / 400} ${h / 400})`} strokeLinejoin="round">
      <ellipse cy={2} rx={72} ry={10} fill="#241006" opacity=".3" />
      {[-1, 1].map((d) => {
        const [fx, fy] = foot(d);
        return (
          <g key={d}>
            {limb(`M${d * 17} ${-112 - bob}Q${(d * 17 + fx) / 2 + 12 * go} ${-58 + fy / 2} ${fx} ${fy - 14}`, 17, S2)}
            <path d={`M${fx - 13} ${fy}Q${fx - 12} ${fy - 19} ${fx + 4} ${fy - 18}Q${fx + 30} ${fy - 12} ${fx + 30} ${fy}Z`} fill={S2} stroke={INKY} strokeWidth={4.5} />
          </g>
        );
      })}
      {arm(item === 'pot' ? 1 : 0)}
      <g transform={`translate(0 ${-bob})`}>
        <path d={`M-38 -280Q0 -296 38 -280Q54 -272 52 -240L42 -186Q${62 + go * 8} -130 ${66 + go * 10} -86Q0 -66 ${-66 - go * 10} -86Q${-60 - go * 6} -130 -42 -186L-52 -240Q-54 -272 -38 -280Z`} fill={`url(#fk${c})`} stroke={INKY} strokeWidth={5} />
        <path d={`M${66 + go * 10} -86Q0 -66 ${-66 - go * 10} -86L${-64 - go * 9} -104Q0 -84 ${64 + go * 9} -104Z`} fill="#fbe9c8" stroke={INKY} strokeWidth={3.5} />
        <path d="M34 -282L-46 -196L-42 -180L48 -262Z" fill="#fbe9c8" stroke={INKY} strokeWidth={3.5} />
        <path d="M-43 -190Q0 -176 43 -190L44 -176Q0 -162 -44 -176Z" fill={DRESS[c][1]} stroke={INKY} strokeWidth={3.5} />
        <path d="M-12 -160Q-20 -126 -14 -92M22 -160Q30 -126 26 -96" stroke={DRESS[c][1]} strokeWidth={4} fill="none" strokeLinecap="round" opacity=".7" />
      </g>
      {/* head */}
      <g transform={`translate(${lean * 0.4} ${-334 - bob}) rotate(${sn(t, 3.4, rnd(seed)) * 2})`}>
        <rect x={-13} y={30} width={26} height={30} rx={8} fill="#a9683f" stroke={INKY} strokeWidth={4} />
        {!man && <circle cx={-40} cy={-22} r={25} fill={old ? '#c9ccd2' : '#13222c'} stroke={INKY} strokeWidth={4} />}
        <ellipse cy={-8} rx={54} ry={53} fill={old ? '#c9ccd2' : '#13222c'} stroke={INKY} strokeWidth={4} />
        <path d="M-41 -8Q-42 46 0 49Q42 46 41 -8Q30 -34 2 -40Q-32 -34 -41 -8Z" fill={S2} stroke={INKY} strokeWidth={3.5} />
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * 44} cy={8} rx={8} ry={11} fill={S} stroke={INKY} strokeWidth={3.5} />
        ))}
        {c === 2 && <path d="M-40 6Q-44 66 0 70Q44 66 40 6Q28 24 0 24Q-28 24 -40 6Z" fill="#1b2a33" stroke={INKY} strokeWidth={3.5} />}
        {c === 1 && (
          <g stroke={INKY} strokeWidth={4}>
            <path d="M-56 -14Q-62 -70 0 -74Q62 -70 56 -14Q0 -42 -56 -14Z" fill="#fbe9c8" />
            <path d="M-50 -28Q0 -64 54 -34M-36 -56Q4 -76 44 -54" stroke="#d8492f" fill="none" strokeWidth={5} />
          </g>
        )}
        {c === 4 && <path d="M-52 -16Q-52 -30 0 -40Q52 -30 52 -16Q0 -30 -52 -16Z" fill="#fbe9c8" stroke={INKY} strokeWidth={3.5} />}
        {!man && <path d="M-52 -30Q-34 -52 -26 -62" stroke="#ee6a4d" strokeWidth={9} fill="none" strokeLinecap="round" />}
        <g transform={`translate(${lx * 4} ${4 + ly * 3}) scale(.64)`}>
          <KFace t={t} cx={0} cy={0} g={29} mood={mood} lx={lx} ly={ly} skin={S2} bc={old ? '#8d9098' : '#10202a'} seed={rnd(seed) * 2} />
        </g>
        {c === 1 && <path d="M0 24Q-9 14 -26 25Q-12 34 0 27Q12 34 26 25Q9 14 0 24Z" fill="#13222c" />}
      </g>
      {item === 'pot' && <Pot x={0} y={-376 - bob} s={0.92} a={sn(t, 1.2, seed) * 2} />}
      {item === 'bundle' && (
        <g transform={`translate(-52 ${-292 - bob})`} stroke={INKY} strokeWidth={5}>
          <path d="M52 -6L96 -20" stroke="#8a5a2c" strokeWidth={10} strokeLinecap="round" />
          <path d="M-60 6Q-64 -52 0 -54Q58 -50 54 8Q50 58 -4 58Q-58 54 -60 6Z" fill="#fbe9c8" />
          <path d="M-58 -10Q0 14 52 -12M-6 -54Q14 2 -4 58" stroke="#d8492f" strokeWidth={5} fill="none" />
        </g>
      )}
      {item === 'basket' && <Basket x={34} y={-158 - bob} s={0.9} />}
      {arm(item === 'pot' ? 0 : 1)}
      {kid && <circle r={0} />}
    </g>
  );
};

/* ---- props ---- */
/** a clay pot standing on y */
export const Pot: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={CLAY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-26 -96Q-24 -84 -44 -72Q-66 -56 -62 -30Q-54 0 0 0Q54 0 62 -30Q66 -56 44 -72Q24 -84 26 -96Z" fill="url(#pClay)" />
    <path d="M-62 -40Q0 -22 62 -40" stroke="#f4bd90" strokeWidth={5} fill="none" />
    <ellipse cy={-98} rx={32} ry={9} fill="#e88a5c" />
    <ellipse cy={-98} rx={21} ry={5} fill="#4a1d0c" strokeWidth={3} />
    <ellipse cx={-34} cy={-54} rx={8} ry={14} fill="#fff" opacity=".35" stroke="none" transform="rotate(24 -34 -54)" />
  </g>
);
export const Basket: React.FC<{x: number; y: number; s?: number; full?: boolean}> = ({x, y, s = 1, full}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#3f2708" strokeWidth={5} strokeLinejoin="round">
    {full && <path d="M-58 -52Q-52 -92 -18 -84Q4 -110 28 -84Q58 -90 60 -52Z" fill="#6b4a2c" />}
    <path d="M-66 -54L-50 0Q0 12 50 0L66 -54Z" fill="url(#pStraw)" />
    <path d="M-60 -36Q0 -22 60 -36M-55 -18Q0 -4 55 -18M-30 -48L-24 4M0 -46V8M30 -48L24 4" stroke="#8a5f1c" strokeWidth={4} fill="none" />
    <path d="M-68 -54Q0 -38 68 -54" fill="none" strokeWidth={9} />
  </g>
);
/** a baked brick: four times as long as it is thick; x, y = the middle of its front face */
export const Brick: React.FC<{x: number; y: number; w?: number; a?: number; o?: number; hot?: number; seed?: number; top?: boolean}> = ({x, y, w = 200, a = 0, o = 1, hot = 0, seed = 0, top = true}) => {
  const h = w / 4,
    d = w * 0.09;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} stroke={CLAY} strokeWidth={Math.max(2.5, w * 0.018)} strokeLinejoin="round">
      {top && <path d={`M${-w / 2} ${-h / 2}l${d * 1.2} ${-d}H${w / 2 + d * 1.2}L${w / 2} ${-h / 2}Z`} fill="#f2b68a" />}
      {top && <path d={`M${w / 2} ${-h / 2}l${d * 1.2} ${-d}V${h / 2 - d}L${w / 2} ${h / 2}Z`} fill="#8f4322" />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.012} fill="url(#pBrick)" />
      <path d={`M${-w * 0.45} ${-h * 0.3}H${w * 0.42}`} stroke="#ffd0a4" strokeWidth={h * 0.09} opacity=".7" strokeLinecap="round" />
      <path d={`M${w * (rnd(seed) * 0.6 - 0.35)} ${h * 0.12}l${w * 0.09} ${h * 0.08}M${w * (rnd(seed + 5) * 0.5 - 0.1)} ${h * 0.24}h${w * 0.05}`} stroke="#8f4322" strokeWidth={w * 0.012} opacity=".7" fill="none" strokeLinecap="round" />
      {hot > 0 && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fff1b0" stroke="#ffd23a" strokeWidth={w * 0.03} fillOpacity={0.35} opacity={hot} />}
    </g>
  );
};
/** a leaf used as a raft; y = the water it lies on */
export const Leaf: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#23491f" strokeWidth={6} strokeLinejoin="round">
    <path d="M-128 -6Q-60 -30 40 -24Q120 -18 168 -40Q142 24 40 28Q-80 30 -128 -6Z" fill="#6fb04c" />
    <path d="M-128 -6Q-60 -30 40 -24Q120 -18 168 -40Q120 0 30 0Q-60 4 -128 -6Z" fill="#a4d86e" />
    <path d="M-116 -7Q20 0 156 -34M-60 -4l-16 -12M-10 -3l-18 -15M44 -7l-20 -13" fill="none" strokeWidth={4} stroke="#4f8a37" />
    <path d="M-128 -6Q-150 -10 -168 -28" fill="none" strokeWidth={9} strokeLinecap="round" />
  </g>
);
/** moving water: its surface is a line of small waves at height y */
export const Wave: React.FC<{t: number; y: number; h: number; x0?: number; x1?: number; v?: number; amp?: number; len?: number; fill?: string; o?: number; ph?: number}> = ({t, y, h, x0 = -200, x1 = 2120, v = 260, amp = 9, len = 210, fill = 'url(#pWater)', o = 0.75, ph = 0}) => {
  const n = Math.ceil((x1 - x0) / (len < 250 ? 20 : 40)),
    Y = (x: number) => y + Math.sin(((x - v * t) / len) * 2 * Math.PI + ph) * amp + Math.sin(((x - v * 0.6 * t) / (len * 2.7)) * 2 * Math.PI + ph * 2) * amp * 0.7;
  const top = [...Array(n + 1)].map((_, i) => {
    const x = x0 + ((x1 - x0) * i) / n;
    return `${x.toFixed(1)} ${Y(x).toFixed(1)}`;
  });
  return (
    <g>
      <path d={`M${top.join('L')}L${x1} ${y + h}L${x0} ${y + h}Z`} fill={fill} opacity={o} />
      <path d={`M${top.join('L')}`} stroke="#eafcff" strokeWidth={5} fill="none" opacity={0.8} strokeLinecap="round" />
    </g>
  );
};
/** water thrown up where something lands */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; seed?: number; c?: string}> = ({t, a, x, y, r = 120, n = 14, seed = 0, c = '#9fe2f5'}) => {
  const p = (t - a) / 0.75;
  if (p < 0 || p > 1) return null;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r * eo(p) * 1.2} ry={r * eo(p) * 0.26} fill="none" stroke="#eafcff" strokeWidth={9 * (1 - p)} />
      {[...Array(n)].map((_, i) => {
        const g = -Math.PI * (0.12 + 0.76 * rnd(i + seed)),
          q = r * (1.1 + rnd(i * 3 + seed)) * p * 1.3;
        return <ellipse key={i} cx={x + Math.cos(g) * q} cy={y + Math.sin(g) * q * 1.5 + p * p * r * 1.9} rx={r * 0.075 * (1.2 - p) * (0.6 + rnd(i * 5))} ry={r * 0.11 * (1.2 - p) * (0.6 + rnd(i * 5))} fill={c} stroke="#0f3350" strokeWidth={2.4} />;
      })}
    </g>
  );
};
/** a stream of water falling from a pot: from x0,y0 to x1,y1. p = how far it has reached, off = how much of its top has run out */
export const Pour: React.FC<{t: number; x0: number; y0: number; x1: number; y1: number; p: number; off?: number; w?: number}> = ({t, x0, y0, x1, y1, p, off = 0, w = 30}) => {
  if (p <= 0 || off >= 1) return null;
  const N = 14,
    pt = (q: number): P => [mix(x0, x1, Math.sqrt(q)), mix(y0, y1, q)],
    L: string[] = [],
    R: string[] = [];
  for (let i = 0; i <= N; i++) {
    const q = mix(off, p, i / N),
      [x, y] = pt(q),
      ww = w * (0.55 + 0.45 * Math.sin((i / N) * 2.4 + 0.4)) * (1 + 0.16 * Math.sin(q * 17 - t * 24));
    L.push(`${x - ww / 2} ${y}`);
    R.unshift(`${x + ww / 2} ${y + 3}`);
  }
  return (
    <g strokeLinejoin="round">
      <path d={`M${L.join('L')}L${R.join('L')}Z`} fill="#7fd0ea" stroke="#0f3350" strokeWidth={5} />
      <path d={`M${L.slice(1, -1).map((s) => s.split(' ').map(Number)).map(([x, y]) => `${x + w * 0.3} ${y}`).join('L')}`} stroke="#fff" strokeWidth={w * 0.2} fill="none" strokeLinecap="round" opacity=".8" strokeDasharray="70 26" strokeDashoffset={-t * 700} />
    </g>
  );
};
/** the thing that blocks the drain: mud, twigs, a broken pot. shake = how much it is being bothered */
export const Clog: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'smug' | 'worry' | 'shock'; shake?: number}> = ({t, x, y, s = 1, mood = 'smug', shake = 0}) => (
  <g transform={`translate(${x + Math.sin(t * 47) * 7 * shake} ${y}) scale(${s * (1 + sn(t, 2.2) * 0.012)} ${s * (1 - sn(t, 2.2) * 0.02)}) rotate(${Math.sin(t * 39) * 2 * shake})`} stroke="#23140a" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-96 -200L-168 -286M-128 -238L-176 -232M70 -218L136 -312M104 -262L160 -264M104 -268L98 -318" stroke="#23140a" strokeWidth={20} fill="none" />
    <path d="M-96 -200L-168 -286M-128 -238L-176 -232M70 -218L136 -312M104 -262L160 -264M104 -268L98 -318" stroke="#94683a" strokeWidth={9} fill="none" />
    <path d="M-190 0Q-206 -76 -150 -104Q-160 -186 -84 -196Q-50 -250 22 -226Q96 -240 112 -172Q178 -150 166 -88Q208 -50 188 0Z" fill="#7b5231" />
    <path d="M-190 0Q-206 -76 -150 -104Q-126 -60 -60 -40Q40 -20 188 -20L188 0Z" fill="#523319" stroke="none" />
    <path d="M-60 -222Q-30 -240 14 -226" stroke="#b78857" strokeWidth={9} fill="none" />
    <path d="M118 -168L176 -196L196 -128L148 -110Z" fill="url(#pClay)" />
    <path d="M-150 -40q24 -30 60 -14q-14 30 -60 14Z" fill="#7cae4c" />
    <path d="M70 -52q30 -26 62 -4q-22 28 -62 4Z" fill="#b8a13e" />
    <circle cx={-118} cy={-128} r={9} fill="#a77a4b" strokeWidth={4} />
    <circle cx={128} cy={-88} r={12} fill="#a77a4b" strokeWidth={4} />
    <g transform="translate(-12 -132)">
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 42} 0)`}>
          <ellipse rx={27} ry={mood === 'smug' ? 21 : 31} fill="#fff6dc" strokeWidth={5} />
          <circle cx={mood === 'worry' ? sn(t, 0.7) * 9 : -8} cy={2} r={mood === 'shock' ? 7 : 11} fill="#23140a" stroke="none" />
          {mood === 'smug' && <path d="M-29 -9Q0 -20 29 -9L29 -26H-29Z" fill="#7b5231" stroke="none" />}
          <path d="M-28 0H28" transform={`translate(0 ${mood === 'smug' ? -14 : -42}) rotate(${mood === 'smug' ? d * -9 : d * 16})`} strokeWidth={11} />
        </g>
      ))}
      {mood === 'smug' ? <path d="M-34 48Q8 72 44 38" fill="none" strokeWidth={8} /> : mood === 'worry' ? <path d="M-34 60q12 -16 24 0t24 0t24 0" fill="none" strokeWidth={8} /> : <ellipse cy={60} rx={18} ry={22} fill="#23140a" stroke="none" />}
    </g>
  </g>
);
/** animals of the seals: a humped bull, and one with a single horn. x, y = under its belly on the ground, about 330 long */
export const Beast: React.FC<{t: number; x: number; y: number; s?: number; kind: 'bull' | 'horn'; go?: number; flip?: boolean; feel?: 'calm' | 'joy' | 'wow'; head?: number; lick?: number}> = ({t, x, y, s = 1, kind, go = 0, flip, feel = 'calm', head = 0, lick = 0}) => {
  const ph = t * 1.35 * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 5 * go,
    ink = '#2c180c',
    bull = kind === 'bull',
    skin = bull ? 'url(#pBull)' : 'url(#pUni)',
    leg = (lx: number, q: number, far: boolean) => {
      const f = Math.sin(ph + q) * 26 * go,
        up = Math.max(0, Math.cos(ph + q)) * 16 * go;
      return (
        <g key={lx}>
          <path d={`M${lx} ${-92 - bob}Q${lx + f * 0.2 + 6} ${-52} ${lx + f} ${-14 - up}`} stroke={ink} strokeWidth={34} strokeLinecap="round" fill="none" />
          <path d={`M${lx} ${-92 - bob}Q${lx + f * 0.2 + 6} ${-52} ${lx + f} ${-14 - up}`} stroke={bull ? (far ? '#b8a288' : '#eadcc6') : far ? '#8a4c24' : '#bd7540'} strokeWidth={24} strokeLinecap="round" fill="none" />
          <path d={`M${lx + f - 16} ${-up}V${-15 - up}H${lx + f + 17}L${lx + f + 21} ${-up}Z`} fill="#4b3323" stroke={ink} strokeWidth={4} />
        </g>
      );
    };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
      <ellipse cy={3} rx={160} ry={13} fill="#241006" opacity=".32" />
      {leg(-92, 2.2, true)}
      {leg(94, 0.6, true)}
      <g transform={`translate(0 ${-bob})`} stroke={ink} strokeWidth={6}>
        <path d={`M-134 -150Q-${166 + sn(t, 1.4) * 10} -120 -${154 + sn(t, 1.4) * 14} -58`} fill="none" strokeWidth={9} />
        <path d={`M-${154 + sn(t, 1.4) * 14} -66q-13 14 -4 32q14 -4 12 -28Z`} fill="#3b2415" strokeWidth={4} />
        <path d={bull ? 'M-132 -168Q-60 -190 26 -172Q34 -236 78 -228Q112 -216 106 -170Q140 -156 136 -104Q124 -66 60 -66H-90Q-142 -72 -140 -122Q-142 -150 -132 -168Z' : 'M-130 -164Q-40 -182 60 -176Q112 -182 136 -152Q148 -108 124 -78Q100 -66 50 -72H-92Q-138 -78 -138 -122Q-140 -150 -130 -164Z'} fill={skin} />
        {bull && <path d="M108 -108Q132 -44 156 -84" fill="#e4d3bb" />}
        {!bull && <path d="M20 -176L60 -80L120 -86L112 -176Z" fill="#f3d9a4" opacity=".9" />}
        {!bull && <path d="M34 -170L68 -84M60 -174L88 -84M88 -176L106 -86" stroke="#c0452c" strokeWidth={5} fill="none" />}
      </g>
      {leg(-66, 5.2, false)}
      {leg(66, 3.6, false)}
      <g transform={`translate(134 ${-158 - bob}) rotate(${sn(t, 2.4) * 3 + head})`} stroke={ink} strokeWidth={6}>
        {!bull && <path d="M-20 26Q0 -34 20 -46L44 -10Q30 24 6 46Z" fill={skin} />}
        {bull ? (
          <g fill="#f0e2c6">
            <path d="M8 -36Q-24 -72 -2 -112Q10 -76 30 -44Z" />
            <path d="M34 -40Q30 -84 64 -104Q58 -70 54 -36Z" />
          </g>
        ) : (
          <path d="M30 -46Q42 -104 96 -122Q80 -78 54 -38Z" fill="#f0e2c6" />
        )}
        {!bull && <path d="M46 -62l12 6M52 -78l13 7M62 -94l13 8" strokeWidth={4} />}
        {lick > 0 && <path d={`M96 28Q${116 + lick * 40} 40 ${112 + lick * 54} ${22 - lick * 10}`} stroke={ink} strokeWidth={22} fill="none" strokeLinecap="round" />}
        {lick > 0 && <path d={`M96 28Q${116 + lick * 40} 40 ${112 + lick * 54} ${22 - lick * 10}`} stroke="#ff8f97" strokeWidth={13} fill="none" strokeLinecap="round" />}
        <path d="M-14 -20Q14 -54 58 -36Q92 -22 110 4Q118 32 90 38Q52 42 24 34Q-14 22 -14 -20Z" fill={skin} />
        <path d="M88 -8Q120 0 110 28Q98 42 78 34Q72 8 88 -8Z" fill={bull ? '#c9a58c' : '#7f4526'} strokeWidth={4} />
        <circle cx={101} cy={8} r={4} fill={ink} stroke="none" />
        <path d="M-8 -28Q-44 -34 -52 -10Q-26 4 -4 -8Z" fill={bull ? '#e4d3bb' : '#a5602f'} />
        {feel === 'joy' ? (
          <path d="M28 -10Q40 -26 52 -8" fill="none" strokeLinecap="round" />
        ) : (
          <g>
            <ellipse cx={40} cy={-12} rx={feel === 'wow' ? 15 : 12} ry={feel === 'wow' ? 17 : 13} fill="#fff" strokeWidth={4} />
            <circle cx={45} cy={-10} r={6.5} fill={ink} stroke="none" />
          </g>
        )}
        <path d="M74 26Q88 34 100 26" fill="none" strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};
/** made-up marks, only to show the idea of a writing: none is copied from a real seal */
const MARKS = [
  'M-26 0A26 26 0 1 1 0 26A16 16 0 1 1 4 -6',
  'M-28 26L-14 -26L0 26L14 -26L28 26',
  'M-26 -22H26M0 -22V28M-18 28Q0 6 18 28',
  'M-28 6Q-14 -22 0 6T28 6M-10 26h20M-10 -26h20',
  'M0 -30L26 0L0 30L-26 0ZM0 -8V8',
  'M-24 -28V28M24 -28V28M-24 -10H24M-24 14H24',
];
export const Mark: React.FC<{i: number; x: number; y: number; s?: number; c?: string; p?: number; q?: number}> = ({i, x, y, s = 1, c = '#5a3516', p = 1, q = 0}) => {
  const sx = Math.abs(Math.cos(q * Math.PI)),
    ask = q > 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * Math.max(sx, 0.02)} ${s})`}>
      {ask ? (
        <g>
          <Txt x={4} y={34} s={92} c="#8a4a1a">
            ?
          </Txt>
          <Txt x={0} y={30} s={92} c="#ffd23a">
            ?
          </Txt>
        </g>
      ) : (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={MARKS[i % 6]} stroke="#fff6dd" strokeWidth={11} transform="translate(2.5 3)" pathLength={1} strokeDasharray={`${p} 1.2`} opacity={p > 0 ? 0.8 : 0} />
          <path d={MARKS[i % 6]} stroke={c} strokeWidth={9} pathLength={1} strokeDasharray={`${p} 1.2`} opacity={p > 0 ? 1 : 0} />
        </g>
      )}
    </g>
  );
};
/** the outline of an animal pressed into clay or cut into stone */
export const Relief: React.FC<{t: number; kind: 'bull' | 'horn'; x: number; y: number; s?: number; look?: number}> = ({t, kind, x, y, s = 1, look = 0}) => {
  const bull = kind === 'bull',
    ink = '#5a3516',
    leg = (q: number, far: boolean) => (
      <g key={q} fill="none" strokeLinecap="round">
        <path d={`M${q} -96Q${q + 7} -52 ${q + 1} -12`} stroke={ink} strokeWidth={33} />
        <path d={`M${q} -96Q${q + 7} -52 ${q + 1} -12`} stroke={far ? '#8d6233' : '#b5824a'} strokeWidth={22} />
        <path d={`M${q - 14} -2V-15H${q + 16}V-2Z`} fill={ink} stroke={ink} strokeWidth={4} />
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#b5824a" stroke={ink} strokeWidth={6} strokeLinejoin="round">
      {leg(-90, true)}
      {leg(98, true)}
      <path d={`M-134 -150Q-166 -122 ${-152 + sn(t, 1.3) * 12} -56`} fill="none" strokeWidth={9} strokeLinecap="round" />
      <path d={`M${-152 + sn(t, 1.3) * 12} -64q-13 14 -4 32q14 -4 12 -28Z`} fill={ink} strokeWidth={4} />
      <path d={bull ? 'M-132 -168Q-60 -190 26 -172Q34 -236 78 -228Q112 -216 106 -170Q140 -156 136 -104Q124 -66 60 -66H-90Q-142 -72 -140 -122Q-142 -150 -132 -168Z' : 'M-130 -164Q-40 -182 60 -176Q112 -182 136 -152Q148 -108 124 -78Q100 -66 50 -72H-92Q-138 -78 -138 -122Q-140 -150 -130 -164Z'} />
      <path d="M-116 -148Q-40 -166 40 -158" fill="none" stroke="#e6c48e" strokeWidth={7} strokeLinecap="round" />
      {!bull && <path d="M20 -172L56 -80M44 -174L78 -80M70 -175L98 -82" fill="none" strokeWidth={5} />}
      {leg(-62, false)}
      {leg(68, false)}
      <g transform={`translate(134 -158) rotate(${sn(t, 2.4) * 2.5 - look * 16})`}>
        <path d="M-22 30Q-6 -34 20 -46L44 -10Q30 24 0 52Z" />
        {bull ? <path d="M8 -36Q-24 -72 -2 -112Q10 -76 30 -44ZM34 -40Q30 -84 64 -104Q58 -70 54 -36Z" fill="#e6c48e" /> : <path d="M30 -46Q42 -104 96 -122Q80 -78 54 -38Z" fill="#e6c48e" />}
        {!bull && <path d="M46 -62l12 6M52 -78l13 7M62 -94l13 8" strokeWidth={4} />}
        <path d="M-14 -20Q14 -54 58 -36Q92 -22 110 4Q118 32 90 38Q52 42 24 34Q-14 22 -14 -20Z" />
        <path d={`M-8 -28Q-44 ${-34 - look * 12} -52 -10Q-26 4 -4 -8Z`} fill="#8d6233" />
        <circle cx={101} cy={8} r={4} fill={ink} stroke="none" />
        <ellipse cx={42} cy={-12} rx={13} ry={blink(t, 0.7) > 0.6 ? 2 : 14} fill="#fff6dd" strokeWidth={4} />
        {blink(t, 0.7) <= 0.6 && <circle cx={44 + look * 1} cy={-10 - look * 6} r={6} fill={ink} stroke="none" />}
        <path d={look ? 'M74 30Q86 20 98 28' : 'M74 26Q88 34 100 26'} fill="none" strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};
/** a reed boat with a sail; x, y = the middle of its waterline, about 620 long */
export const Boat: React.FC<{t: number; x: number; y: number; s?: number; a?: number; wind?: number; children?: any}> = ({t, x, y, s = 1, a = 0, wind = 1, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.7) * 2}) scale(${s})`} stroke="#3f2708" strokeWidth={6} strokeLinejoin="round">
    <path d="M10 -40V-420" stroke="#3f2708" strokeWidth={22} strokeLinecap="round" />
    <path d="M10 -40V-420" stroke="#9a6a34" strokeWidth={11} strokeLinecap="round" />
    <path d={`M10 -410L-256 -70M10 -410L262 -80`} strokeWidth={3.5} fill="none" />
    <g>
      <path d={`M-136 -392Q${10 + wind * 40} -376 156 -392Q${190 + wind * 46 + sn(t, 1.6) * 8} -260 150 -128Q${10 + wind * 60} -96 -130 -128Q${-96 + wind * 46 + sn(t, 1.6) * 8} -260 -136 -392Z`} fill="#fbe9c8" />
      {[0.22, 0.5, 0.78].map((q) => (
        <path key={q} d={`M${mix(-132, 152, q)} ${-388}Q${mix(-92, 186, q) + wind * 50 + sn(t, 1.6) * 8} -260 ${mix(-128, 148, q)} -118`} stroke="#d8492f" strokeWidth={17} fill="none" opacity=".85" />
      ))}
      <path d="M-146 -394H166" stroke="#3f2708" strokeWidth={20} strokeLinecap="round" />
      <path d="M-146 -394H166" stroke="#b98544" strokeWidth={10} strokeLinecap="round" />
    </g>
    <Pot x={-150} y={-40} s={0.9} />
    <Pot x={-62} y={-34} s={1.05} />
    {children}
    <path d="M-330 -152Q-298 -52 -160 -56H160Q300 -52 344 -172Q352 28 180 44H-160Q-336 34 -330 -152Z" fill="url(#pStraw)" />
    <path d="M-312 -84Q-280 -22 -160 -24H170Q288 -26 334 -100M-280 -20Q-220 10 -160 10H180Q260 6 300 -32" stroke="#8a5f1c" strokeWidth={5} fill="none" />
    {[-250, -160, -70, 20, 110, 200, 270].map((q) => (
      <path key={q} d={`M${q} ${-50 - (Math.abs(q) > 190 ? (Math.abs(q) - 190) * 0.55 : 0)}Q${q - 10} 0 ${q * 0.92} 40`} stroke="#6b4312" strokeWidth={9} fill="none" />
    ))}
    <path d="M-330 -152l-24 -20M-330 -152l-4 -34M344 -172l24 -22M344 -172l4 -36" strokeWidth={11} stroke="#c99738" strokeLinecap="round" />
  </g>
);
/** a school bus, only a ruler: w = its length on the picture */
export const Bus: React.FC<{t: number; x: number; y: number; w: number; seed?: number; a?: number}> = ({t, x, y, w, seed = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 420})`} stroke="#33230a" strokeWidth={6} strokeLinejoin="round">
    <path d="M-207 -22V-142Q-207 -162 -186 -162H176Q200 -160 204 -130L207 -78V-22Z" fill="url(#pBus)" />
    <rect x={-207} y={-70} width={414} height={13} fill="#33230a" stroke="none" />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={-190 + i * 66} y={-144} width={54} height={56} rx={9} fill="#cfeffc" />
        {(i + seed) % 2 === 0 && (
          <g transform={`translate(${-163 + i * 66} ${-104 + sn(t, 0.9, i * 0.2 + seed * 0.1) * 5})`} strokeWidth={4} stroke="#0f3350">
            <path d="M0 -34C4 -22 20 -14 20 4A20 14 0 0 1 -20 4C-20 -14 -4 -22 0 -34Z" fill="url(#dHero)" />
            <circle cx={-7} cy={-2} r={3} fill="#0f3350" stroke="none" />
            <circle cx={7} cy={-2} r={3} fill="#0f3350" stroke="none" />
          </g>
        )}
      </g>
    ))}
    <path d="M146 -144H178Q188 -142 190 -126L194 -88H146Z" fill="#cfeffc" />
    <circle cx={198} cy={-40} r={9} fill="#fff6c8" strokeWidth={4} />
    {[-120, 118].map((q) => (
      <g key={q} transform={`translate(${q} -24) rotate(${t * 40})`}>
        <circle r={34} fill="#2b2f36" />
        <circle r={15} fill="#c4ced2" />
        <path d="M-15 0H15M0 -15V15" strokeWidth={3} />
      </g>
    ))}
  </g>
);
/** a small clay-brick house of the sand model, standing at x, y */
export const Toy: React.FC<{x: number; y: number; s?: number; a?: number; h?: number; o?: number}> = ({x, y, s = 1, a = 0, h = 70, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} stroke={CLAY} strokeWidth={5} strokeLinejoin="round">
    <path d={`M-62 -18L0 16V${16 - h}L-62 ${-18 - h}Z`} fill="#b7643b" />
    <path d={`M62 -18L0 16V${16 - h}L62 ${-18 - h}Z`} fill="#dd9460" />
    <path d={`M-62 ${-18 - h}L0 ${-52 - h}L62 ${-18 - h}L0 ${16 - h}Z`} fill="#f7d6a4" />
    <path d={`M-44 ${-18 - h}L0 ${-42 - h}L44 ${-18 - h}L0 ${6 - h}Z`} fill="#e6b981" strokeWidth={3} />
    <path d="M22 4V-34L42 -45V-7Z" fill="#5a3018" strokeWidth={3.5} />
    <path d="M-44 -34v-16l14 8v16Z" fill="#5a3018" strokeWidth={3} />
  </g>
);
/** a small cloud with a face. full = how much rain it has left */
export const Cloud: React.FC<{t: number; x: number; y: number; s?: number; full?: number; feel?: 'happy' | 'worry' | 'strain'}> = ({t, x, y, s = 1, full = 1, feel = 'happy'}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (feel === 'strain' ? 1 + sn(t, 0.42) * 0.05 : 1)} ${s * (feel === 'strain' ? 1 - sn(t, 0.42) * 0.07 : 1)})`} stroke="#3c5670" strokeWidth={6} strokeLinejoin="round">
    <path d="M-150 40A58 58 0 0 1 -140 -70A80 80 0 0 1 -10 -120A84 84 0 0 1 130 -70A58 58 0 0 1 150 40Z" fill={full > 0.6 ? '#86a6c4' : '#e9eef2'} />
    <path d="M-150 40A58 58 0 0 1 -176 6Q-60 26 176 2A58 58 0 0 1 150 40Z" fill={full > 0.6 ? '#5d80a2' : '#bccad6'} stroke="none" />
    {[-36, 36].map((d) => (
      <g key={d}>
        {feel === 'strain' ? <path d={d < 0 ? 'M-50 -40L-26 -28L-50 -16' : 'M50 -40L26 -28L50 -16'} fill="none" strokeLinecap="round" strokeWidth={8} /> : <ellipse cx={d} cy={-28} rx={12} ry={15} fill="#1d3142" stroke="none" />}
        {feel === 'worry' && <path d={`M${d - 16} ${-54 + (d < 0 ? 6 : -6)}L${d + 16} ${-54 + (d < 0 ? -6 : 6)}`} strokeLinecap="round" strokeWidth={8} />}
      </g>
    ))}
    <path d={feel === 'happy' ? 'M-20 -2Q0 20 20 -2' : 'M-20 12Q0 -10 20 12'} fill="none" strokeLinecap="round" strokeWidth={8} />
  </g>
);
/** rubbish: small sun rays through a hole above */
export const Shaft: React.FC<{x: number; y: number; w0: number; w1: number; h: number; o: number; c?: string}> = ({x, y, w0, w1, h, o, c = '#ffe7a8'}) =>
  o <= 0 ? null : (
    <g style={{mixBlendMode: 'screen'}} opacity={o}>
      <defs>
        <linearGradient id="shaft" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={c} stopOpacity=".85" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`M${x - w0} ${y}H${x + w0}L${x + w1} ${y + h}H${x - w1}Z`} fill="url(#shaft)" />
    </g>
  );

/* ---- the city from above: streets traced from the painting (positions on place_aerial.jpg) ---- */
export const STREET: Record<'A' | 'B' | 'C' | 'D', P[]> = {
  A: [[330, 1040], [480, 930], [650, 838], [780, 738], [930, 648], [1050, 590], [1150, 520], [1260, 450], [1400, 368], [1486, 326]],
  B: [[1195, 1050], [1290, 930], [1385, 812], [1455, 760], [1560, 656], [1660, 556], [1760, 466], [1830, 390]],
  C: [[238, 684], [350, 748], [450, 806], [570, 868], [680, 916], [800, 984], [920, 1040]],
  D: [[720, 548], [850, 592], [960, 632], [1080, 664], [1200, 704], [1340, 746], [1450, 766], [1570, 806], [1700, 850], [1840, 888]],
};
/** short drains from the houses to the street outside them */
export const TWIG: P[][] = [
  [[600, 806], [640, 846]], [[748, 700], [790, 734]], [[1012, 556], [1060, 586]], [[1185, 478], [1212, 484]], [[1268, 424], [1300, 428]], [[1390, 368], [1408, 366]],
  [[716, 896], [690, 918]], [[840, 955], [812, 988]], [[372, 726], [362, 752]], [[505, 800], [492, 826]], [[924, 566], [912, 612]], [[1166, 646], [1158, 690]], [[1244, 664], [1236, 712]],
  [[1398, 716], [1392, 754]], [[1540, 640], [1572, 646]], [[1608, 588], [1628, 590]], [[1720, 482], [1742, 484]], [[1568, 770], [1552, 798]], [[1700, 806], [1690, 846]], [[1332, 820], [1376, 824]], [[1250, 890], [1310, 902]], [[1016, 744], [1010, 744]],
];
/** the drains under the streets. p = how much of them is drawn, one street after another */
export const Net: React.FC<{t: number; p: (id: number) => number; twig?: (i: number) => number; hot?: number; c?: string; band?: number}> = ({t, p, twig, hot = 0, c = '#38c3ee', band}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    {(['A', 'B', 'C', 'D'] as const).map((k, i) => {
      const q = p(i),
        d = line(STREET[k]);
      if (q > 0 && band)
        return (
          <g key={k}>
            <path d={d} pathLength={1} strokeDasharray={`${q} 1.5`} stroke={c} strokeWidth={band} opacity=".5" />
            <path d={d} pathLength={1} strokeDasharray={`${q} 1.5`} stroke="#fff6cf" strokeWidth={5} opacity=".9" />
          </g>
        );
      return q <= 0 ? null : (
        <g key={k}>
          <path d={d} pathLength={1} strokeDasharray={`${q} 1.5`} stroke="#0c3a5a" strokeWidth={24 + hot * 6} opacity=".85" />
          <path d={d} pathLength={1} strokeDasharray={`${q} 1.5`} stroke={c} strokeWidth={15 + hot * 6} />
          {q >= 0.99 && <path d={d} stroke="#eafcff" strokeWidth={5} strokeDasharray="70 110" strokeDashoffset={-t * 190} opacity=".95" />}
        </g>
      );
    })}
    {twig &&
      TWIG.map((g, i) => {
        const q = twig(i);
        return q <= 0 ? null : (
          <g key={i}>
            <path d={line(g)} pathLength={1} strokeDasharray={`${q} 1.5`} stroke="#0c3a5a" strokeWidth={14} />
            <path d={line(g)} pathLength={1} strokeDasharray={`${q} 1.5`} stroke={c} strokeWidth={7} />
            <circle cx={g[0][0]} cy={g[0][1]} r={10 * q} fill="#eafcff" stroke="#0c3a5a" strokeWidth={4} />
          </g>
        );
      })}
  </g>
);

/* ---- the cutaway: the house, its wall and the street, sliced open like a cake, with the drain below. All in one long world ---- */
export const FLOOR = 1085,
  WALL = 1900,
  OUT = 2040,
  DRAIN = 1440; // the water in the drain
/** the way of the bath water: along the floor, through the wall, down the pipe, into the drain */
export const WAY: P[] = [[1420, FLOOR], [WALL, FLOOR], [OUT, FLOOR + 6], [2110, 1160], [2230, 1330], [2290, DRAIN]];
export const Cutaway: React.FC<{t: number; v: View; flow?: number; walkers?: boolean; front?: boolean; children?: any}> = ({t, v, flow = 1, walkers = true, front = true, children}) => (
  <Layer v={v}>
    <rect x={-700} y={-900} width={6000} height={3600} fill="#f3d8ab" />
    <Pic id="house" x={-96} y={-54} w={2112} />
    <clipPath id="ctSt">
      <rect x={OUT} y={-54} width={4400} height={FLOOR + 54} />
    </clipPath>
    <g clipPath="url(#ctSt)">
      <Pic id="street" x={OUT} y={31} w={2112} />
      <g transform={`translate(${2 * (OUT + 2111)} 0) scale(-1 1)`}>
        <Pic id="street" x={OUT} y={31} w={2112} />
      </g>
      {walkers && (
        <g>
          <Folk t={t} x={3500 - ((t * 105) % 1500)} y={1050} h={250} k={0} item="pot" go={1} flip pace={1} />
          <Folk t={t} x={2360 + ((t * 120) % 1700)} y={1070} h={272} k={1} item="basket" go={1} pace={1.1} />
          <Folk t={t} x={2560} y={1040} h={246} k={3} lx={0.7} hands={[[-62, -150], [70, -330 + sn(t, 0.7) * 16]]} />
        </g>
      )}
    </g>
    {/* the earth */}
    <rect x={-700} y={FLOOR} width={6000} height={1600} fill="url(#pEarth)" />
    {[...Array(90)].map((_, i) => {
      const x = -100 + rnd(i) * 4400,
        y = 1180 + rnd(i * 3.1) * 760;
      return y > 1190 && y < 1640 && x > 1960 ? null : <ellipse key={i} cx={x} cy={y} rx={8 + rnd(i * 5) * 24} ry={6 + rnd(i * 5) * 13} fill={i % 3 ? '#5b3018' : '#b98055'} opacity=".6" transform={`rotate(${rnd(i) * 40} ${x} ${y})`} />;
    })}
    {/* brick floor and brick paving, cut through */}
    <rect x={-700} y={FLOOR} width={WALL + 700} height={64} fill="url(#wall)" stroke={CLAY} strokeWidth={6} />
    <rect x={OUT} y={FLOOR} width={3300} height={64} fill="url(#wall)" stroke={CLAY} strokeWidth={6} />
    <rect x={-700} y={FLOOR - 2} width={WALL + 700} height={9} fill="#ffd7a8" opacity=".8" />
    {/* the wall of the house, with its hole */}
    <path d={`M${WALL} -900H${OUT}V${FLOOR - 118}H${WALL}Z`} fill="url(#wall)" stroke={CLAY} strokeWidth={7} />
    <path d={`M${WALL} -900H${WALL + 22}V${FLOOR - 118}H${WALL}Z`} fill="#ffd7a8" opacity=".35" />
    <rect x={WALL} y={FLOOR - 118} width={OUT - WALL} height={120} fill="#4a2413" />
    <rect x={WALL} y={FLOOR} width={OUT - WALL} height={190} fill="url(#wall)" stroke={CLAY} strokeWidth={7} />
    {/* the pipe */}
    <g strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d={`M${OUT - 30} ${FLOOR - 50}L2092 1110L2236 1300L2262 1350`} stroke={CLAY} strokeWidth={172} strokeLinecap="butt" />
      <path d={`M${OUT - 30} ${FLOOR - 50}L2092 1110L2236 1300L2262 1350`} stroke="#c8693f" strokeWidth={156} strokeLinecap="butt" />
      <path d={`M${OUT - 30} ${FLOOR - 50}L2092 1110L2236 1300L2262 1350`} stroke="#5a2a15" strokeWidth={118} strokeLinecap="butt" />
    </g>
    {/* the drain below the street */}
    <rect x={2150} y={1262} width={3200} height={334} fill="url(#wall)" stroke={CLAY} strokeWidth={8} />
    <rect x={2196} y={1306} width={3200} height={240} fill="url(#wall)" />
    <rect x={2196} y={1306} width={3200} height={240} fill="#2c1409" opacity=".5" />
    <rect x={2196} y={1306} width={3200} height={90} fill="url(#pDark)" />
    <path d={`M2196 1262L2150 1262L2210 1335L2300 1306H2320L2286 1262Z`} fill="#5a2a15" />
    {[...Array(20)].map((_, i) => (
      <g key={i}>
        <rect x={2330 + i * 150} y={1236} width={144} height={42} rx={7} fill="#d9b98a" stroke={CLAY} strokeWidth={6} />
        <rect x={2340 + i * 150} y={1242} width={124} height={8} rx={4} fill="#fff0cc" opacity=".7" />
      </g>
    ))}
    {/* water on the floor and in the pipe */}
    {flow > 0 && (
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={line(WAY)} stroke="#2b7ba0" strokeWidth={22} pathLength={1} strokeDasharray={`${flow} 1.5`} />
        <path d={line(WAY)} stroke="#8fdcf0" strokeWidth={12} pathLength={1} strokeDasharray={`${flow} 1.5`} />
        {flow >= 1 && <path d={line(WAY)} stroke="#fff" strokeWidth={5} strokeDasharray="30 60" strokeDashoffset={-t * 420} opacity=".9" />}
      </g>
    )}
    <Wave t={t} y={DRAIN - 8} h={114} x0={2198} x1={5200} v={300} amp={5} o={0.95} />
    {children}
    {front && (
      <g>
        <Wave t={t} y={DRAIN + 12} h={94} x0={2198} x1={5200} v={380} amp={6} len={150} o={0.6} ph={2} />
        <rect x={2150} y={1546} width={3200} height={50} fill="url(#wall)" stroke={CLAY} strokeWidth={7} />
      </g>
    )}
  </Layer>
);

/** a wall of bricks that builds itself and then opens on the next place. a = when it starts, b = when it is closed, c = when it opens */
export const BrickWipe: React.FC<{t: number; a: number; b: number; c: number; id: string; children: any}> = ({t, a, b, c, id, children}) => {
  const W = 216,
    H = 54,
    cells: {x: number; y: number; i: number; r: number}[] = [];
  for (let r = 0; r < 20; r++) for (let k = -1; k < 9; k++) cells.push({x: k * W + (r % 2 ? W / 2 : 0) + W / 2, y: 1080 - r * H - H / 2, i: r * 11 + k + 1, r});
  const land = (q: {i: number; r: number}) => a + 0.3 + ((b - a - 0.35) * (q.r + rnd(q.i) * 2.4)) / 21,
    gone = (q: {x: number; y: number; i: number}) => c + (Math.hypot(q.x - 960, q.y - 560) / 1150) * 0.4 + rnd(q.i) * 0.08;
  return (
    <g>
      {t > c && (
        <g>
          {t < c + 0.75 && (
            <clipPath id={id}>
              {cells.map((q) => {
                const p = pr(t, gone(q), gone(q) + 0.12);
                return p <= 0 ? null : <rect key={q.i} x={q.x - (W / 2) * p - 1} y={q.y - (H / 2) * p - 1} width={W * p + 2} height={H * p + 2} />;
              })}
            </clipPath>
          )}
          <g clipPath={t < c + 0.75 ? `url(#${id})` : undefined}>{children}</g>
        </g>
      )}
      {t < c + 0.7 &&
        cells.map((q) => {
          const l = land(q),
            p = pr(t, l - 0.42, l, (x) => x * x),
            g = pr(t, gone(q), gone(q) + 0.2);
          if (p <= 0 || g >= 1) return null;
          const from = [rnd(q.i * 3) * 1920, 1180 + rnd(q.i) * 200];
          return <Brick key={q.i} x={mix(from[0], q.x, p)} y={mix(from[1], q.y, p) - Math.sin(p * Math.PI) * 520} w={W * (1 - g * 0.5)} a={(1 - p) * (rnd(q.i * 7) - 0.5) * 500 + g * 60} o={1 - g} seed={q.i} top={p < 1} />;
        })}
    </g>
  );
};
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#bfeaf7'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2150} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />
    </g>
  );
/** big soft pots and cloth very near the camera, so that the place has depth */
export const Near: React.FC<{t: number; v: View; kind?: 'pots' | 'cloth' | 'grass'; o?: number}> = ({t, v, kind = 'pots', o = 0.9}) => (
  <Layer v={v} d={1.6}>
    <g opacity={o}>
      {kind === 'pots' && (
        <g opacity=".95">
          <Pot x={-60} y={1240} s={3.6} />
          <Pot x={2010} y={1290} s={4} />
        </g>
      )}
      {kind === 'cloth' && (
        <g fill="#8f3524" stroke="#2a0f08" strokeWidth={8}>
          <path d={`M-400 -300H2400V-60Q2100 ${40 + sn(t, 2.6) * 14} 1800 -70Q1500 ${10 + sn(t, 2.6, 0.2) * 14} 1200 -90Q900 ${0 + sn(t, 2.6, 0.4) * 14} 600 -80Q300 ${30 + sn(t, 2.6, 0.6) * 14} -400 -50Z`} />
        </g>
      )}
      {kind === 'grass' &&
        [...Array(34)].map((_, i) => {
          const gx = -300 + i * 78,
            sw = sn(t, 2.1, i * 0.06) * 22;
          return <path key={i} d={`M${gx} 1240Q${gx + 6} 1130 ${gx + 26 + sw + (rnd(i) - 0.5) * 60} ${1030 - rnd(i * 3) * 80}Q${gx + 24} 1140 ${gx + 24} 1240Z`} fill={i % 2 ? '#6a4a1e' : '#8a6426'} />;
        })}
    </g>
  </Layer>
);
/** birds far away */
export const Birds: React.FC<{t: number; x: number; y: number; n?: number; c?: string; vx?: number; s?: number}> = ({t, x, y, n = 5, c = '#4a3a34', vx = 40, s = 1}) => (
  <g stroke={c} strokeWidth={5 * s} fill="none" strokeLinecap="round" opacity=".75">
    {[...Array(n)].map((_, i) => {
      const f = sn(t, 0.7, i * 0.23) * 9 * s,
        bx = x + vx * t + (i - n / 2) * 62 * s + rnd(i) * 30,
        by = y + Math.abs(i - n / 2) * 26 * s + sn(t, 3, i * 0.2) * 8;
      return <path key={i} d={`M${bx - 18 * s} ${by - f}Q${bx - 6 * s} ${by - 5 * s} ${bx} ${by}Q${bx + 6 * s} ${by - 5 * s} ${bx + 18 * s} ${by - f}`} />;
    })}
  </g>
);
/** the towel as a parachute, with the hero hanging from it; x, y = his feet */
export const Chute: React.FC<{t: number; x: number; y: number; s?: number; open: number; feel?: Feel; lx?: number; ly?: number; a?: number; dirt?: number}> = ({t, x, y, s = 1, open, feel = 'joy', lx = 0, ly = 0.8, a = 0, dirt = 1}) => {
  const w = mix(40, 190, open),
    top = mix(-230, -470, open);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.4) * 5}) scale(${s})`}>
      {open > 0.02 && (
        <g stroke="#6d2416" strokeWidth={5} strokeLinejoin="round">
          <path d={`M-66 -172L${-w} ${top + 90}M66 -172L${w} ${top + 90}M-60 -172L${-w * 0.3} ${top + 74}M60 -172L${w * 0.3} ${top + 74}`} strokeWidth={3.5} fill="none" />
          <path d={`M${-w} ${top + 90}Q${-w * 0.95} ${top - 40 * open} 0 ${top - 56 * open}Q${w * 0.95} ${top - 40 * open} ${w} ${top + 90}Q${w * 0.66} ${top + 60 + sn(t, 0.9) * 6} ${w * 0.33} ${top + 78}Q0 ${top + 50 + sn(t, 0.9, 0.3) * 6} ${-w * 0.33} ${top + 78}Q${-w * 0.66} ${top + 60 + sn(t, 0.9, 0.6) * 6} ${-w} ${top + 90}Z`} fill="#fff3da" />
          <path d={`M${-w * 0.98} ${top + 62}Q${-w * 0.86} ${top - 24 * open} 0 ${top - 38 * open}Q${w * 0.86} ${top - 24 * open} ${w * 0.98} ${top + 62}`} stroke="#d8492f" strokeWidth={13} fill="none" />
        </g>
      )}
      <Drop t={t} x={0} y={0} hero towel={open < 0.3} feel={feel} lx={lx} ly={ly} pose="up" hands={[[-66, -172], [66, -172]]} sit go={0} dirt={dirt} shade={false} />
    </g>
  );
};
export {Place, Glow};
