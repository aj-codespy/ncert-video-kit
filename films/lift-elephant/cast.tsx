// The cast, props and sets of "How Can One Girl Lift an Elephant?". Rhea and Moti are painted (pictures.json);
// everything else (the phone, the plank, the fulcrum, the joule bricks, the parrot) is drawn here so it can act.
import React from 'react';
import {Eye, Glow, KFace, Motes, Pic, Spark, Txt, back, blink, cl, eo, fontFamily, hOf, mix, pr, rnd, sn, sweat, type Mood, type P} from '@kit';

export const INK = '#3b1f2e'; // the warm dark outline used on everything drawn, as in the paintings
export const NAVY = '#14234a';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/* ------------------------------------------------------------------ paints */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd9a0" />
      <stop offset=".35" stopColor="#e2a35a" />
      <stop offset="1" stopColor="#9c5a26" />
    </linearGradient>
    <linearGradient id="pStone" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff6ea" />
      <stop offset=".55" stopColor="#e9cdb8" />
      <stop offset="1" stopColor="#b48a7a" />
    </linearGradient>
    <linearGradient id="pGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3b0" />
      <stop offset=".45" stopColor="#ffc93a" />
      <stop offset="1" stopColor="#d98612" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe9a0" />
      <stop offset=".5" stopColor="#e0a030" />
      <stop offset="1" stopColor="#8d5712" />
    </linearGradient>
    <linearGradient id="pTeal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#8ff0e6" />
      <stop offset=".5" stopColor="#25b5b0" />
      <stop offset="1" stopColor="#127a86" />
    </linearGradient>
    <linearGradient id="pPink" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffb8cf" />
      <stop offset=".5" stopColor="#f2668b" />
      <stop offset="1" stopColor="#b8355e" />
    </linearGradient>
    <linearGradient id="pRoyal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#6f9cff" />
      <stop offset=".5" stopColor="#3156c9" />
      <stop offset="1" stopColor="#1b2f86" />
    </linearGradient>
    <linearGradient id="pPhone" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#5a6aa8" />
      <stop offset="1" stopColor="#1d2350" />
    </linearGradient>
    <linearGradient id="pScreen" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#9fffe9" />
      <stop offset=".5" stopColor="#4fd6d0" />
      <stop offset="1" stopColor="#2b8fd8" />
    </linearGradient>
    <linearGradient id="pSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f3f8fa" />
      <stop offset=".45" stopColor="#a9b9c2" />
      <stop offset=".6" stopColor="#7b8d98" />
      <stop offset="1" stopColor="#c7d3d9" />
    </linearGradient>
    <linearGradient id="pLeaf" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#9cf07a" />
      <stop offset="1" stopColor="#2e9a4e" />
    </linearGradient>
    <radialGradient id="pBall" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#fff6b8" />
      <stop offset=".45" stopColor="#ffb52e" />
      <stop offset="1" stopColor="#e0661a" />
    </radialGradient>
    <radialGradient id="pShade" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor="#5b3f73" stopOpacity=".55" />
      <stop offset="1" stopColor="#5b3f73" stopOpacity="0" />
    </radialGradient>
  </defs>
);
/** a soft lilac shadow on the floor */
export const Shadow: React.FC<{x: number; y: number; w: number; h?: number; o?: number}> = ({x, y, w, h = w * 0.12, o = 1}) => (
  <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill="url(#pShade)" opacity={o} />
);

/* ------------------------------------------------------------------ Rhea */
// Face points in each picture's own pixels: [x, y, half the distance between the eyes]; measured on the sheet.
const RFACE: Record<string, [number, number, number]> = {
  rhea_stand: [270, 180, 32],
  rhea_lift: [466, 210, 30],
  rhea_hang: [250, 354, 31],
  rhea_phone: [285, 182, 32],
};
export type Pose = 'stand' | 'lift' | 'push' | 'hang' | 'phone';
const RH = 1300; // rhea_stand is the ruler: h = how tall she stands on screen
const dimR = (id: string): [number, number] => {
  const W = ({rhea_stand: 573, rhea_lift: 571, rhea_push: 1026, rhea_hang: 494, rhea_phone: 532} as any)[id];
  return [W, hOf(id, W)];
};
/** where a pixel of one of Rhea's pictures lands on screen, for feet at x,y */
export const rAt = (pose: Pose, x: number, y: number, h: number, px: number, py: number, flip = false): P => {
  const id = 'rhea_' + pose,
    [W, H] = dimR(id),
    k = h / RH;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** her hands, in each picture's own pixels */
export const HANDS = {hang: [247, 40] as P, push: [1010, 272] as P, lift: [400, 790] as P};
export const SKIN = '#d48e5c';
export const Rhea: React.FC<{
  t: number;
  pose?: Pose;
  x: number;
  y: number;
  h: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  flip?: boolean;
  a?: number;
  o?: number;
  seed?: number;
  sw?: number;
  sq?: number;
}> = ({t, pose = 'stand', x, y, h, mood = 'calm', lx = 0, ly = 0, flip, a = 0, o = 1, seed = 0.3, sw = 0, sq = 0}) => {
  if (o <= 0) return null;
  const id = 'rhea_' + pose,
    [W, H] = dimR(id),
    k = h / RH,
    br = 1 + sn(t, 2.6, seed) * 0.006 - sq * 0.08;
  const f = RFACE[id];
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.05)} ${k * br}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      {f ? (
        <KFace t={t} cx={f[0]} cy={f[1]} g={f[2]} mood={mood} lx={lx} ly={ly} skin={SKIN} bc="#3a2418" mc="#8a2f33" seed={seed} />
      ) : (
        <ProfileFace t={t} mood={mood} seed={seed} />
      )}
      {sw > 0 && f && [0, 1].map((i) => <g key={i}>{sweat(t + seed, f[0] + 62 + i * 18, f[1] - 60 + i * 20, 6 * sw, i)}</g>)}
      {sw > 0 && !f && [0, 1].map((i) => <g key={i}>{sweat(t + seed, 660 + i * 20, 130 + i * 20, 6 * sw, i)}</g>)}
    </g>
  );
};
/** rhea_push is drawn in profile, nose to the right: one eye, close to the nose */
const ProfileFace: React.FC<{t: number; mood: Mood; seed: number}> = ({t, mood, seed}) => {
  const sh = mood === 'shock',
    shut = mood === 'happy' || mood === 'laugh' ? 1 : blink(t, seed);
  return (
    <g>
      <ellipse cx={706} cy={222} rx={11} ry={7} fill="#f0584a" opacity=".3" />
      <Eye x={720} y={196} r={sh ? 16 : 13.5} ry={sh ? 20 : 17} lx={0.7} p={0.62} skin={SKIN} closed={shut} happy={shut > 0.9 && mood !== 'worry'} brow={[0.45, mood === 'worry' ? 16 : 4, 0]} bc="#3a2418" line="#1c1c33" />
      {mood === 'worry' ? (
        <path d="M716 240q5 -6 10 0t9 -1" stroke="#8a2f33" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      ) : sh ? (
        <ellipse cx={728} cy={240} rx={6} ry={8} fill="#6b2230" />
      ) : (
        <path d="M717 236q9 7 18 -2" stroke="#8a2f33" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
/** Rhea hanging: x,y = the point between her two fists */
export const Hanger: React.FC<{t: number; x: number; y: number; h: number; mood?: Mood; swing?: number; seed?: number; sw?: number}> = ({t, x, y, h, mood = 'happy2', swing = 0, seed, sw}) => {
  const k = h / RH,
    H = dimR('rhea_hang')[1],
    fy = y + (H - HANDS.hang[1]) * k,
    fx = x - (HANDS.hang[0] - 494 / 2) * k;
  return (
    <g transform={`rotate(${swing} ${x} ${y})`}>
      <Rhea t={t} pose="hang" x={fx} y={fy} h={h} mood={mood} lx={0} ly={0.5} seed={seed} sw={sw} />
    </g>
  );
};

/* ------------------------------------------------------------------ Moti */
// Moti is fully painted, eyes shut and smiling. Reactions come from an open eye laid over the shut one, sweat, dust and a flower.
const MOTI = {
  moti_sit: {w: 1400, foot: 1100, eye: [972, 300] as P, mouth: [980, 400] as P, trunk: [1356, 650] as P, rear: [300, 1010] as P},
  moti_up: {w: 1400, foot: 1165, eye: [985, 236] as P, mouth: [1075, 520] as P, trunk: [1325, 40] as P, rear: [140, 850] as P},
};
export const LILAC = '#b3a3b8';
/** where a pixel of Moti lands on screen; x,y = the middle of his feet line; h = how tall the sitting picture is on screen */
export const mAt = (pose: 'sit' | 'up', x: number, y: number, h: number, px: number, py: number, a = 0, flip = false): P => {
  const id = 'moti_' + pose,
    W = 1400,
    H = MOTI[id as keyof typeof MOTI].foot,
    k = h / 1114,
    dx = (flip ? -1 : 1) * (px - W / 2) * k,
    dy = -(H - py) * k,
    g = (a * Math.PI) / 180;
  return [x + dx * Math.cos(g) - dy * Math.sin(g), y + dx * Math.sin(g) + dy * Math.cos(g)];
};
export const Moti: React.FC<{
  t: number;
  pose?: 'sit' | 'up';
  x: number;
  y: number;
  h: number;
  a?: number;
  peek?: number;
  look?: number;
  flower?: number;
  chew?: boolean;
  sw?: number;
  flip?: boolean;
  sq?: number;
  o?: number;
  wink?: number;
}> = ({t, pose = 'sit', x, y, h, a = 0, peek = 0, look = 0.6, flower = 0, chew = true, sw = 0, flip, sq = 0, o = 1, wink = 0}) => {
  const id = 'moti_' + pose,
    m = MOTI[id as keyof typeof MOTI],
    W = 1400,
    H = m.foot,
    k = h / 1114,
    br = 1 + sn(t, 3.4) * 0.007 - sq * 0.05;
  const [ex, ey] = m.eye,
    [mx, my] = m.trunk;
  const ch = chew ? sn(t, 0.55) : 0;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.04)} ${k * br}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      {/* an open eye in his own lilac skin, over the shut one */}
      {peek > 0.02 && (
        <g transform={`translate(${ex} ${ey}) scale(${cl(peek)})`}>
          <ellipse rx={34} ry={30} fill="#b5a7b9" />
          <Eye x={0} y={0} r={20} ry={22} lx={look} ly={-0.1} p={0.55} skin="#b5a7b9" closed={blink(t, 2.2)} brow={[0.5, -10, 0]} bc="#5d4a63" line="#3b2a40" />
        </g>
      )}
      {wink > 0 && (
        <g transform={`translate(${ex} ${ey})`}>
          <path d="M-26 6Q0 -18 26 4" stroke="#3b2a40" strokeWidth={8} fill="none" strokeLinecap="round" opacity={wink} />
          <path d="M-22 -34L-10 -26M0 -40V-28M22 -34L10 -26" stroke="#3b2a40" strokeWidth={6} strokeLinecap="round" opacity={wink} />
        </g>
      )}
      {flower > 0 && (
        <g transform={`translate(${mx} ${my + ch * 5}) rotate(${-10 + ch * 8}) scale(${flower})`}>
          <path d="M0 0L-10 -70" stroke="#3a8a3a" strokeWidth={9} strokeLinecap="round" />
          <path d="M-6 -36q-30 -14 -26 -34q22 8 26 34Z" fill="url(#pLeaf)" stroke="#215c2a" strokeWidth={3} />
          <Marigold x={-12} y={-92} r={34} t={t} />
        </g>
      )}
      {sw > 0 && [0, 1, 2].map((i) => <g key={i}>{sweat(t, ex - 90 - i * 40, ey - 60 + i * 30, 14 * sw, i)}</g>)}
    </g>
  );
};
export const Marigold: React.FC<{x: number; y: number; r: number; t?: number; a?: number}> = ({x, y, r, t = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 3) * 4}) scale(${r / 30})`} stroke="#b0480c" strokeWidth={2.2}>
    {[...Array(12)].map((_, i) => (
      <ellipse key={i} cx={0} cy={-20} rx={10} ry={15} fill={i % 2 ? '#ff9a1a' : '#ffb52e'} transform={`rotate(${i * 30})`} />
    ))}
    {[...Array(8)].map((_, i) => (
      <ellipse key={i} cx={0} cy={-11} rx={7} ry={10} fill="#ffc94a" transform={`rotate(${i * 45 + 20})`} />
    ))}
    <circle r={8} fill="#e8780c" />
  </g>
);

/* ------------------------------------------------------------------ the phone */
/** Rhea's phone, standing up, screen to the viewer. x,y = bottom middle; s = height on screen */
export const Phone: React.FC<{t: number; x: number; y: number; s: number; ring?: number; calls?: number; a?: number; talk?: number}> = ({t, x, y, s, ring = 0, calls = 9, a = 0, talk = 0}) => {
  const buzz = ring > 0 ? Math.sin(t * 70) * 1.6 * ring * (sn(t, 1.1) > -0.2 ? 1 : 0) : 0,
    k = s / 300;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + buzz}) scale(${k}) translate(-75 -300)`}>
      {ring > 0 && <Glow x={75} y={150} r={320} c="#8ff7ea" o={0.55 * ring * (0.75 + 0.25 * sn(t, 0.55))} />}
      {ring > 0 &&
        [0, 1, 2].map((i) => {
          const q = (t * 1.4 + i / 3) % 1;
          return <rect key={i} x={-q * 70} y={-q * 70} width={150 + q * 140} height={300 + q * 140} rx={26 + q * 30} fill="none" stroke="#bffff4" strokeWidth={8 * (1 - q)} opacity={ring * (1 - q)} />;
        })}
      {ring > 0 &&
        sn(t, 0.55) > -0.3 &&
        [-1, 1].map((d) => (
          <path key={d} d={d < 0 ? 'M-40 90l-24 14l24 14l-24 14' : 'M190 90l24 14l-24 14l24 14'} stroke={NAVY} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ring * 0.8} transform={`translate(${d * Math.abs(Math.sin(t * 30)) * 6} 0)`} />
        ))}
      <rect x={0} y={0} width={150} height={300} rx={26} fill="url(#pPhone)" stroke={NAVY} strokeWidth={6} />
      <rect x={10} y={14} width={130} height={262} rx={16} fill={talk ? '#ffe6a8' : 'url(#pScreen)'} />
      <rect x={58} y={20} width={34} height={7} rx={3.5} fill={NAVY} />
      {/* Maa calling */}
      <circle cx={75} cy={95} r={36} fill="#ffd2a8" stroke={NAVY} strokeWidth={4} />
      <path d="M45 82Q48 48 75 50Q104 48 106 84Q92 66 75 70Q58 66 45 82Z" fill="#2b1a22" />
      <circle cx={63} cy={98} r={4} fill={NAVY} />
      <circle cx={87} cy={98} r={4} fill={NAVY} />
      <path d="M64 112q11 9 22 0" stroke="#a33" strokeWidth={4} fill="none" strokeLinecap="round" />
      <circle cx={75} cy={70} r={7} fill="#e8473c" />
      <text x={75} y={172} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={42} fill={NAVY}>
        Maa
      </text>
      {!talk && (
        <g>
          <circle cx={38} cy={238} r={20} fill="#2fc46a" stroke={NAVY} strokeWidth={3} />
          <circle cx={112} cy={238} r={20} fill="#ef4b4b" stroke={NAVY} strokeWidth={3} />
          <path d="M30 236q6 -12 16 0" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M104 240q8 6 16 0" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      )}
      {talk > 0 &&
        [...Array(7)].map((_, i) => (
          <rect key={i} x={24 + i * 15} y={230 - Math.abs(sn(t, 0.3 + i * 0.05, i * 0.2)) * 30 * talk} width={9} height={8 + Math.abs(sn(t, 0.3 + i * 0.05, i * 0.2)) * 60 * talk} rx={4} fill={NAVY} />
        ))}
      {calls > 0 && !talk && (
        <g transform={`translate(140 8) scale(${1 + 0.12 * Math.max(0, sn(t, 0.55))})`}>
          <circle r={30} fill="#ef3b4b" stroke="#fff" strokeWidth={6} />
          <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#fff">
            {calls}
          </text>
        </g>
      )}
      <rect x={14} y={18} width={30} height={250} rx={12} fill="#fff" opacity=".12" />
    </g>
  );
};

/* ------------------------------------------------------------------ the lever */
/** the storybook plank from a to b; th = thickness */
export const Plank: React.FC<{a: P; b: P; th?: number; grain?: number; glow?: number}> = ({a, b, th = 36, grain = 1, glow = 0}) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]),
    g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI,
    n = Math.max(1, Math.floor(L / 420));
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${g})`}>
      {glow > 0 && <rect x={-20} y={-th / 2 - 22} width={L + 40} height={th + 44} rx={th} fill="#fff1a8" opacity={0.5 * glow} />}
      <rect x={0} y={-th / 2} width={L} height={th} rx={th * 0.3} fill="url(#pWood)" stroke={INK} strokeWidth={4} />
      <rect x={th * 0.3} y={-th * 0.36} width={L - th * 0.6} height={th * 0.16} rx={th * 0.08} fill="#fff6d8" opacity=".55" />
      {grain > 0 &&
        [...Array(n)].map((_, i) => (
          <path key={i} d={`M${i * 420 + 60} ${th * 0.12}q60 -8 120 0t120 0`} stroke="#8a4a1c" strokeWidth={3} fill="none" opacity=".5" strokeLinecap="round" />
        ))}
    </g>
  );
};
/** a carved marble fulcrum; x,y = its tip (where the plank turns); s = height */
export const Fulcrum: React.FC<{t: number; x: number; y: number; s?: number; glow?: number}> = ({t, x, y, s = 150, glow = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    {glow > 0 && <Glow x={0} y={0} r={s * 2.2} c="#fff19a" o={glow * (0.8 + 0.2 * sn(t, 0.6))} />}
    <ellipse cx={4} cy={s + 2} rx={s * 1.3} ry={s * 0.14} fill="#5b3f73" opacity=".3" />
    <path d={`M${-s * 0.08} ${s * 0.02}Q0 ${-s * 0.06} ${s * 0.08} ${s * 0.02}L${s * 1.05} ${s * 0.86}Q${s * 1.1} ${s} ${s * 0.95} ${s}H${-s * 0.95}Q${-s * 1.1} ${s} ${-s * 1.05} ${s * 0.86}Z`} fill="url(#pStone)" stroke={INK} strokeWidth={Math.max(2.5, s * 0.07)} strokeLinejoin="round" />
    <path d={`M${-s * 0.05} ${s * 0.16}L${-s * 0.8} ${s * 0.9}H${-s * 0.5}Z`} fill="#fff" opacity=".55" />
    <path d={`M${-s * 0.45} ${s * 0.72}h${s * 0.9}`} stroke="#c48d6c" strokeWidth={Math.max(2, s * 0.05)} strokeLinecap="round" />
  </g>
);

/* ------------------------------------------------------------------ force, work and money */
/** a fat force arrow from a to b, with a dark edge, like a painted sign */
export const FArrow: React.FC<{a: P; b: P; w?: number; c?: string; p?: number; o?: number}> = ({a, b, w = 40, c = '#ff6a3d', p = 1, o = 1}) => {
  if (p <= 0.01) return null;
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) * p,
    g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI,
    hd = Math.min(w * 1.5, L * 0.6);
  const d = `M0 ${-w / 2}H${L - hd}V${-w}L${L} 0L${L - hd} ${w}V${w / 2}H0Z`;
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${g})`} opacity={o}>
      <path d={d} fill={c} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${w * 0.3} ${-w * 0.28}H${L - hd - w * 0.1}`} stroke="#fff" strokeWidth={w * 0.16} strokeLinecap="round" opacity=".45" />
    </g>
  );
};
/** a big word on a card: navy on white, tilted a little. a/b = when it is shown */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 64, c = '#fffaf0', fg = NAVY, r = -2, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.4) * (1 - pr(t, b - 0.25, b)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.9 : /[ .,:'1]/.test(ch) ? 0.36 : /[A-Z0-9=×]/.test(ch) ? 0.72 : 0.6), 0) * s + s * 1.1,
    h = s * 1.6;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={h * 0.28} fill="#5b3f73" opacity=".25" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.28} fill={c} stroke={NAVY} strokeWidth={6} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};
/** one joule brick: 500 N tall by 0.1 m wide, worth 50 J. x,y = top left */
export const Brick: React.FC<{x: number; y: number; w: number; h: number; o?: number; hot?: number}> = ({x, y, w, h, o = 1, hot = 0}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={Math.min(w, h) * 0.16} fill="url(#pGold)" stroke="#8d4a0c" strokeWidth={Math.min(3, w * 0.06)} />
    <rect x={x + w * 0.12} y={y + h * 0.14} width={w * 0.76} height={h * 0.2} rx={h * 0.1} fill="#fffbe0" opacity={0.6 + hot * 0.4} />
  </g>
);
/** a brass meter that counts joules */
export const Meter: React.FC<{t: number; x: number; y: number; v: number; s?: number; unit?: string; c?: string; tag?: string}> = ({t, x, y, v, s = 1, unit = 'J', c = '#ffc93a', tag}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.9) * 3}) scale(${s})`}>
    <rect x={-190} y={-62} width={380} height={124} rx={30} fill="#5b3f73" opacity=".25" transform="translate(8 10)" />
    <rect x={-190} y={-62} width={380} height={124} rx={30} fill="url(#pBrass)" stroke={NAVY} strokeWidth={6} />
    <rect x={-166} y={-42} width={332} height={84} rx={16} fill="#fffaf0" stroke={NAVY} strokeWidth={4} />
    <text x={70} y={26} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={70} fill={NAVY}>
      {Math.round(v).toLocaleString('en-IN')}
    </text>
    <text x={88} y={26} fontFamily={fontFamily} fontWeight={800} fontSize={60} fill={c === '#ffc93a' ? '#d98612' : c}>
      {unit}
    </text>
    {tag && (
      <g transform="translate(0 -96)">
        <rect x={-tag.length * 15 - 24} y={-28} width={tag.length * 30 + 48} height={56} rx={28} fill={NAVY} />
        <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={38} fill="#fff">
          {tag}
        </text>
      </g>
    )}
  </g>
);
/** a big gold coin with a number on it */
export const BigCoin: React.FC<{x: number; y: number; r: number; label?: string; a?: number; f?: number; sub?: string}> = ({x, y, r, label, a = 0, f = 1, sub}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${f} 1)`}>
    <circle cx={r * 0.06} cy={r * 0.1} r={r} fill="#b0600c" stroke={INK} strokeWidth={r * 0.04} />
    <circle r={r} fill="url(#pGold)" stroke={INK} strokeWidth={r * 0.04} />
    <circle r={r * 0.8} fill="none" stroke="#c87a12" strokeWidth={r * 0.05} strokeDasharray={`${r * 0.05} ${r * 0.12}`} />
    <path d={`M${-r * 0.6} ${-r * 0.5}A${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.1} ${-r * 0.78}`} stroke="#fffbe0" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" />
    {label && (
      <text y={r * (sub ? 0.12 : 0.2)} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * (label.length > 4 ? 0.42 : 0.6)} fill="#7a3a06">
        {label}
      </text>
    )}
    {sub && (
      <text y={r * 0.5} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.26} fill="#7a3a06">
        {sub}
      </text>
    )}
  </g>
);
/** a tape measure on the floor, from x0 to x1 at height y, numbered every `step` px */
export const Tape: React.FC<{x0: number; x1: number; y: number; ppm: number; marks: number[]; s?: number; p?: number; unit?: string}> = ({x0, x1, y, ppm, marks, s = 1, p = 1, unit = 'm'}) => {
  const X = mix(x0, x1, p);
  return (
    <g>
      <rect x={x0} y={y - 22 * s} width={Math.max(0, X - x0)} height={44 * s} rx={10 * s} fill="#ffd84a" stroke={INK} strokeWidth={4} />
      {marks
        .filter((m) => x0 + m * ppm <= X + 1)
        .map((m) => (
          <g key={m}>
            <path d={`M${x0 + m * ppm} ${y - 22 * s}v${26 * s}`} stroke={INK} strokeWidth={4} />
            <text x={x0 + m * ppm + 6 * s} y={y + 14 * s} fontFamily={fontFamily} fontWeight={800} fontSize={26 * s} fill={INK}>
              {m + (m === marks[marks.length - 1] || m === 0.5 ? ' ' + unit : '')}
            </text>
          </g>
        ))}
      {p < 1 && <circle cx={X} cy={y} r={30 * s} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />}
    </g>
  );
};

/* ------------------------------------------------------------------ the parrot, Rhea's friend */
export const Parrot: React.FC<{t: number; x: number; y: number; s?: number; flap?: number; flip?: boolean; carry?: boolean; a?: number}> = ({t, x, y, s = 1, flap = 1, flip, carry, a = 0}) => {
  const w = Math.sin(t * 22) * flap,
    e = blink(t, 1.3);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke="#1d3a1e" strokeWidth={4} strokeLinejoin="round">
      <path d="M-40 10Q-110 40 -150 30Q-110 14 -70 -4Z" fill="#2f9aa0" />
      <path d="M-40 6Q-100 20 -130 10" stroke="#127a86" strokeWidth={4} fill="none" />
      <ellipse cx={0} cy={0} rx={56} ry={34} fill="url(#pLeaf)" />
      <path d={`M-10 -10Q-40 ${-60 - w * 50} ${-70} ${-50 - w * 70}Q-30 ${-40 - w * 20} 10 -6Z`} fill="#5fd06a" />
      <path d={`M-10 -10Q-30 ${-40 - w * 30} ${-55} ${-38 - w * 50}`} fill="none" stroke="#2e9a4e" />
      <circle cx={46} cy={-22} r={30} fill="#7ee07a" />
      <path d="M62 -34Q96 -30 86 -6Q80 2 70 -6Q74 -20 62 -18Z" fill="#ff5a45" />
      <path d="M30 -2Q46 6 60 -2" stroke="#e8473c" strokeWidth={5} fill="none" />
      {e > 0.6 ? <path d="M42 -28q7 5 14 0" fill="none" strokeWidth={4} /> : <circle cx={50} cy={-28} r={7} fill="#fff" />}
      {e <= 0.6 && <circle cx={52} cy={-28} r={4} fill="#1d1d33" stroke="none" />}
      <path d="M-6 30l-6 18M10 30l4 18" strokeWidth={5} strokeLinecap="round" />
      {carry && (
        <g transform="translate(86 20) rotate(14)">
          <rect x={-22} y={0} width={44} height={84} rx={9} fill="url(#pPhone)" stroke={NAVY} strokeWidth={3} />
          <rect x={-17} y={6} width={34} height={70} rx={5} fill="url(#pScreen)" stroke="none" />
          <g stroke="none">
            <Glow x={0} y={40} r={90} c="#8ff7ea" o={0.5} />
          </g>
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ small things that give life */
/** petals drifting through sunlight */
export const Petals: React.FC<{t: number; n?: number; seed?: number; o?: number; vx?: number}> = ({t, n = 14, seed = 0, o = 0.9, vx = -40}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const W = 2300,
        X = ((((rnd(i + seed) * W + t * vx * (0.6 + rnd(i * 2 + seed) * 0.6)) % W) + W) % W) - 180,
        Y = ((rnd(i * 5 + seed) * 1200 + t * 38 * (0.6 + rnd(i * 3))) % 1200) - 60 + sn(t, 2.2, rnd(i)) * 30;
      return (
        <ellipse key={i} rx={12} ry={6.5} fill={i % 3 ? '#ff8fb0' : '#ffb52e'} stroke="#b0476a" strokeWidth={1.5} transform={`translate(${X} ${Y}) rotate(${t * 130 * (rnd(i * 4 + seed) - 0.3) + i * 40})`} />
      );
    })}
  </g>
);
/** pigeons crossing the sky; y = height, dir = 1 to the right */
export const Birds: React.FC<{t: number; y: number; n?: number; dir?: number; s?: number; seed?: number}> = ({t, y, n = 4, dir = 1, s = 1, seed = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const bx = dir > 0 ? ((t * (110 + i * 13) + i * 300 + seed * 500) % 2600) - 300 : 2300 - ((t * (110 + i * 13) + i * 300 + seed * 500) % 2600),
        f = Math.sin(t * 9 + i) * 16,
        by = y + i * 30 + sn(t, 3, i * 0.2) * 14;
      return (
        <path
          key={i}
          transform={`translate(${bx} ${by}) scale(${s})`}
          d={`M-26 ${0.4 * f - f}Q-10 -12 0 0Q10 -12 26 ${0.4 * f - f}`}
          stroke="#fff"
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
        />
      );
    })}
  </g>
);
/** dust kicked up from the floor at x,y */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; w?: number; n?: number; seed?: number}> = ({t, a, x, y, w = 200, n = 9, seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > 1.4) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const dir = (rnd(i + seed) - 0.5) * 2,
          e = eo(cl(d / 1.4));
        return <circle key={i} cx={x + dir * w * e} cy={y - 30 * e * (0.5 + rnd(i * 3 + seed)) - 10} r={(18 + 22 * rnd(i * 5 + seed)) * (0.4 + e)} fill="#f6e6d2" opacity={0.8 * (1 - d / 1.4)} />;
      })}
    </g>
  );
};
export {Motes, Spark, Txt};

/** a marble floor that belongs to the action layer, so feet stay on it while the camera moves; it fades into the painting above y */
export const Floor: React.FC<{y: number; c?: string; c2?: string; id?: string; tile?: number; x0?: number; x1?: number; fade?: number; o?: number}> = ({y, c = '#f7ebdf', c2 = '#e8cfc0', id = 'fl', tile = 180, x0 = -3000, x1 = 6000, fade = 70, o = 1}) => o <= 0 ? null : (
  <g opacity={o}>
    <defs>
      <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={c} stopOpacity="0" />
        <stop offset={fade / 900} stopColor={c} stopOpacity="1" />
        <stop offset="1" stopColor={c2} />
      </linearGradient>
    </defs>
    <rect x={x0} y={y - fade} width={x1 - x0} height={900} fill={`url(#${id})`} />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M${x0} ${y + 20 + i * i * 26}H${x1}`} stroke="#d8bfae" strokeWidth={2 + i} opacity={0.5} />
    ))}
    {[...Array(Math.ceil((x1 - x0) / tile))].map((_, i) => (
      <path key={'v' + i} d={`M${x0 + i * tile} ${y + 20}l${(x0 + i * tile - 960) * 0.25} 700`} stroke="#d8bfae" strokeWidth={2} opacity={0.4} />
    ))}
  </g>
);

/** a brass weight with a handle, like the ones on a shop balance; x,y = bottom middle, s = height */
export const Weight: React.FC<{x: number; y: number; s: number; label: string; a?: number}> = ({x, y, s, label, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 200})`} strokeLinejoin="round">
    <ellipse cx={10} cy={2} rx={190} ry={16} fill="#5b3f73" opacity=".3" />
    <path d="M-60 -200A40 40 0 0 1 60 -200" stroke={INK} strokeWidth={30} fill="none" />
    <path d="M-60 -200A40 40 0 0 1 60 -200" stroke="url(#pBrass)" strokeWidth={18} fill="none" />
    <path d="M-120 -170H120L170 0H-170Z" fill="url(#pBrass)" stroke={INK} strokeWidth={8} />
    <path d="M-100 -150H-20L-60 -20H-140Z" fill="#fff6c8" opacity=".35" />
    <text y={-62} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={label.length > 5 ? 58 : 70} fill="#5a2c04">
      {label}
    </text>
  </g>
);
/** a palace clock; x,y = centre, r = radius, h = hours on the dial (4 = four o'clock) */
export const Clock: React.FC<{x: number; y: number; r: number; h: number; ring?: number; t: number}> = ({x, y, r, h, ring = 0, t}) => {
  const ha = (h % 12) * 30,
    ma = (h % 1) * 360;
  return (
    <g transform={`translate(${x} ${y})`}>
      {ring > 0 &&
        [0, 1, 2].map((i) => {
          const q = (t * 1.6 + i / 3) % 1;
          return <circle key={i} r={r * (1.1 + q * 0.9)} fill="none" stroke="#fff4c0" strokeWidth={10 * (1 - q)} opacity={ring * (1 - q)} />;
        })}
      <circle r={r * 1.12} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
      <circle r={r} fill="#fffaf0" stroke={INK} strokeWidth={4} />
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-4} y={-r * 0.92} width={8} height={i % 3 ? r * 0.1 : r * 0.18} rx={3} fill={NAVY} transform={`rotate(${i * 30})`} />
      ))}
      <rect x={-7} y={-r * 0.5} width={14} height={r * 0.56} rx={7} fill={NAVY} transform={`rotate(${ha})`} />
      <rect x={-4.5} y={-r * 0.8} width={9} height={r * 0.86} rx={4.5} fill="#e8473c" transform={`rotate(${ma})`} />
      <circle r={10} fill="url(#pGold)" stroke={INK} strokeWidth={3} />
    </g>
  );
};
/** a wooden crate; x,y = bottom middle, s = side */
export const Crate: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 200})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={-100} y={-200} width={200} height={200} rx={10} fill="url(#pWood)" />
    <rect x={-100} y={-200} width={200} height={34} rx={8} fill="#c9853f" />
    <rect x={-100} y={-34} width={200} height={34} rx={8} fill="#c9853f" />
    <path d="M-84 -166L84 -34" strokeWidth={22} stroke="#b06a2a" />
    <path d="M-84 -166L84 -34" strokeWidth={6} fill="none" />
    <path d="M-80 -150h60" stroke="#fff6d8" strokeWidth={8} opacity=".5" strokeLinecap="round" />
  </g>
);
/** a paper price tag on a string; x,y = where the string hangs from */
export const PriceTag: React.FC<{t: number; x: number; y: number; s?: number; label: string; len?: number; swing?: number}> = ({t, x, y, s = 1, label, len = 120, swing = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.2) * 8 * swing}) scale(${s})`}>
    <path d={`M0 0V${len}`} stroke={INK} strokeWidth={4} />
    <g transform={`translate(0 ${len}) rotate(-8)`}>
      <path d={`M-20 0L20 0L${label.length * 21 + 30} 26V110H${-label.length * 21 - 30}V26Z`} fill="#fffaf0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <circle cy={18} r={8} fill="#f2668b" stroke={INK} strokeWidth={3} />
      <text y={88} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={50} fill={NAVY}>
        {label}
      </text>
    </g>
  </g>
);
