// The cast and props of "The Day Friction Quit". The man and the places are painted (pictures.json);
// Friction himself, the ball, the cars and every prop are drawn here so that they can act.
import React from 'react';
import {Glow, Spark, Txt, back, blink, cl, eio, eo, fontFamily, makePeople, mix, mixc, pr, rnd, sn, type Person} from '@kit';

export const INK = '#3b2212'; // warm dark outline, as in the paintings
export const NAVY = '#16264a';
export const COBALT = '#2f5fd0',
  SUN = '#ffc93a',
  TOMATO = '#ff5a3c',
  MINT = '#5fe0b4',
  PEACH = '#ffd2b0',
  CREAM = '#fff8ec';

/* ---- the man: one sheet, seven poses, faces drawn here ---- */
const man = {skin: '#d99669', brow: '#1c1a24', lips: '#8a3a30', size: 0.82};
const PEOPLE = {
  walk: {face: [392, 128, 21], ...man},
  slip: {face: [312, 270, 25], ...man, mouth: false, tilt: -8},
  glide: {face: [470, 140, 25], ...man},
  run: {face: [610, 168, 21], ...man},
  cling: {face: [553, 182, 21], ...man},
  sorry: {face: [271, 184, 29], ...man},
  stand: {face: [267, 152, 29], ...man},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'stand');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** a soft shadow on the ground */
export const Shadow: React.FC<{x: number; y: number; w: number; o?: number; h?: number}> = ({x, y, w, o = 0.28, h}) => (
  <ellipse cx={x} cy={y} rx={w / 2} ry={h ?? w * 0.09} fill="#3a1c10" opacity={o} />
);

/** the gradients every drawn thing uses: put one <Paint/> in each scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="fFur" cx=".34" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffc078" />
      <stop offset=".45" stopColor="#ef8a3a" />
      <stop offset="1" stopColor="#9a4a1c" />
    </radialGradient>
    <radialGradient id="fBall" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#fff" />
      <stop offset=".55" stopColor="#fff4e2" />
      <stop offset="1" stopColor="#d8c2a4" />
    </radialGradient>
    <linearGradient id="fGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2a8" />
      <stop offset=".5" stopColor="#f2b324" />
      <stop offset="1" stopColor="#a0640e" />
    </linearGradient>
    <linearGradient id="fCobalt" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#6f9cff" />
      <stop offset=".45" stopColor="#2f5fd0" />
      <stop offset="1" stopColor="#1a357e" />
    </linearGradient>
    <linearGradient id="fTomato" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffa084" />
      <stop offset=".45" stopColor="#ff5a3c" />
      <stop offset="1" stopColor="#b52a1a" />
    </linearGradient>
    <linearGradient id="fMint" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c4ffe8" />
      <stop offset=".45" stopColor="#5fe0b4" />
      <stop offset="1" stopColor="#23977a" />
    </linearGradient>
    <linearGradient id="fSun" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0a0" />
      <stop offset=".45" stopColor="#ffc93a" />
      <stop offset="1" stopColor="#d9860c" />
    </linearGradient>
    <linearGradient id="fWhite" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#eef3fa" />
      <stop offset="1" stopColor="#b9c6d8" />
    </linearGradient>
    <linearGradient id="fGlass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#d8f3ff" />
      <stop offset=".5" stopColor="#7cc0e8" />
      <stop offset="1" stopColor="#2f6ea8" />
    </linearGradient>
    <linearGradient id="fWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f2bf7a" />
      <stop offset=".5" stopColor="#d08a44" />
      <stop offset="1" stopColor="#8f5124" />
    </linearGradient>
    <linearGradient id="fSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f3f6fa" />
      <stop offset=".5" stopColor="#a8b6c4" />
      <stop offset="1" stopColor="#5c6a7a" />
    </linearGradient>
    <linearGradient id="fTyre" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4a4e5e" />
      <stop offset="1" stopColor="#15161e" />
    </linearGradient>
    <linearGradient id="fMarble" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".4" stopColor="#f4f1f8" />
      <stop offset="1" stopColor="#cfd5e6" />
    </linearGradient>
    <linearGradient id="fHoney" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe3a0" />
      <stop offset=".5" stopColor="#f1b04c" />
      <stop offset="1" stopColor="#b8681e" />
    </linearGradient>
    <linearGradient id="fBook" x1="0" x2="0" y1="1" y2="0">
      <stop offset="0" stopColor="#8fb4ff" />
      <stop offset=".5" stopColor="#3a68d8" />
      <stop offset="1" stopColor="#1b3a8c" />
    </linearGradient>
  </defs>
);

/* ---- Friction: a palm-sized fuzzy worker with a hundred hooked hands ---- */
export type FMood = 'tired' | 'sly' | 'shock' | 'sad' | 'happy' | 'grit' | 'calm' | 'sigh' | 'proud';
export type FArms = 'rest' | 'wave' | 'shrug' | 'push' | 'pushL' | 'up' | 'hold' | 'point' | 'cross' | 'thumb' | 'grip' | 'tip' | 'clasp';
const ARMS: Record<FArms, [number, number, number, number]> = {
  // left hand x,y ; right hand x,y  (body radius = 100, centre of the body = 0,0)
  rest: [-128, 52, 128, 52],
  wave: [-128, 52, 150, -150],
  shrug: [-170, -40, 170, -40],
  push: [-60, 10, 190, -10],
  pushL: [-190, -10, 60, 10],
  up: [-150, -170, 150, -170],
  hold: [-46, 40, 46, 40],
  point: [-128, 52, 200, -60],
  cross: [52, 30, -52, 20],
  thumb: [-128, 52, 150, -40],
  grip: [-190, 90, 190, 90],
  tip: [-128, 52, 40, -120],
  clasp: [-30, 6, 30, 6],
};
const FUR = [...Array(64)].map((_, i) => 1 + (i % 2 ? 0.07 : -0.01) + rnd(i * 3.3) * 0.05);
export const Fric: React.FC<{
  t: number;
  x: number;
  y: number; // the ground under him
  r?: number; // body radius on screen
  mood?: FMood;
  arms?: FArms;
  arms2?: FArms; // blend towards this pose by `ab`
  ab?: number;
  hooks?: number; // 0 = tucked in, 1 = all out and gripping the ground
  look?: number; // -1 .. 1
  badge?: number; // 0 .. 1, how much of the badge is on his chest
  flip?: boolean;
  a?: number; // lean, degrees
  hop?: number; // pixels in the air, in body units
  seed?: number;
  o?: number;
  sweat?: boolean;
}> = ({t, x, y, r = 60, mood = 'tired', arms = 'rest', arms2, ab = 0, hooks = 0.5, look = 0.3, badge = 1, flip, a = 0, hop = 0, seed = 0, o = 1, sweat}) => {
  if (o <= 0 || r <= 0) return null;
  const k = r / 100,
    br = sn(t, 2.6, seed) * 0.025, // breath
    A = ARMS[arms],
    B = ARMS[arms2 || arms],
    H = A.map((v, i) => mix(v, B[i], ab)),
    wave = arms === 'wave' || arms2 === 'wave' ? sn(t, 0.55, seed) * 26 : 0,
    by = -100 - hop - 8; // body centre above the ground
  const fur = FUR.map((q, i) => {
    const g = (i / FUR.length) * Math.PI * 2,
      w = q + sn(t, 1.7 + (i % 5) * 0.2, i * 0.13) * 0.012;
    return `${Math.cos(g) * 100 * w * (1 + br)},${Math.sin(g) * 100 * w * (1 - br)}`;
  });
  const shut = mood === 'happy' || mood === 'proud' || mood === 'sigh' ? 1 : blink(t, seed + 0.4);
  const lid = {tired: 0.48, sly: 0.55, shock: 0, sad: 0.3, happy: 0, grit: 0.3, calm: 0.32, sigh: 0, proud: 0}[mood];
  const brow = {tired: 6, sly: -14, shock: 0, sad: 22, happy: 4, grit: -24, calm: 4, sigh: 10, proud: 0}[mood];
  const eyeR = mood === 'shock' ? 25 : 21;
  const hand = (d: number) => {
    const hx = d < 0 ? H[0] : H[2] + (d > 0 ? wave : 0),
      hy = d < 0 ? H[1] : H[3];
    const sx = d * 74,
      sy = -10;
    return (
      <g key={d}>
        <path d={`M${sx} ${sy}Q${(sx + hx) / 2 + d * 26} ${(sy + hy) / 2 + 30} ${hx} ${hy}`} stroke={INK} strokeWidth={21} fill="none" strokeLinecap="round" />
        <path d={`M${sx} ${sy}Q${(sx + hx) / 2 + d * 26} ${(sy + hy) / 2 + 30} ${hx} ${hy}`} stroke="#d9772e" strokeWidth={13} fill="none" strokeLinecap="round" />
        <g transform={`translate(${hx} ${hy}) rotate(${Math.atan2(hy - sy, hx - sx) * (180 / Math.PI) - 90})`}>
          {[-1, 0, 1].map((f) => (
            <path key={f} d={`M${f * 8} 8q${f * 4} 16 ${f * 4 + 8} 18q6 -2 2 -8`} stroke={INK} strokeWidth={5.5} fill="none" strokeLinecap="round" />
          ))}
          <circle r={17} fill="#f39a4e" stroke={INK} strokeWidth={5} />
          <circle cx={-5} cy={-5} r={5} fill="#ffd2a0" />
        </g>
      </g>
    );
  };
  // the little hooks all round the lower half
  const NH = 26;
  const hookEls = [...Array(NH)].map((_, i) => {
    const q = i / (NH - 1),
      g = mix(-0.15, Math.PI + 0.15, q),
      bx = Math.cos(g) * 92,
      byy = Math.sin(g) * 92,
      reach = 14 + hooks * 50 * (0.75 + 0.5 * rnd(i + seed)),
      wig = sn(t, 0.9 + rnd(i) * 0.6, rnd(i * 7)) * (1 - hooks * 0.6) * 10,
      // when gripping, they reach down to the ground; otherwise they point outwards
      tx = mix(bx + Math.cos(g) * reach, bx * 1.15, hooks * 0.6) + wig,
      ty = mix(byy + Math.sin(g) * reach, -by - 4 - hop, hooks * Math.sin(g) > 0.3 ? hooks : 0) + wig * 0.3;
    const curl = mix(0.5, 1, hooks);
    return (
      <g key={i}>
        <path d={`M${bx} ${byy}Q${(bx + tx) / 2 + sn(t, 1.3, i * 0.2) * 4} ${(byy + ty) / 2} ${tx} ${ty}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d={`M${bx} ${byy}Q${(bx + tx) / 2 + sn(t, 1.3, i * 0.2) * 4} ${(byy + ty) / 2} ${tx} ${ty}`} stroke="#c8692c" strokeWidth={4.5} fill="none" strokeLinecap="round" />
        <path d={`M${tx} ${ty}q${(i % 2 ? 1 : -1) * 10 * curl} 5 ${(i % 2 ? 1 : -1) * 10 * curl} -7`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    );
  });
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k})`}>
      <ellipse cy={2} rx={110 - hop * 0.3} ry={16} fill="#3a1c10" opacity={0.3} />
      <g transform={`rotate(${a} 0 ${by})`}>
        <g transform={`translate(0 ${by})`}>
          {hookEls}
          {/* feet */}
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * 40} cy={88 + hop * 0} rx={28} ry={15} fill="#c9662a" stroke={INK} strokeWidth={5} />
          ))}
          <polygon points={fur.join(' ')} fill="url(#fFur)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          {/* tufts */}
          {[...Array(16)].map((_, i) => {
            const g = rnd(i * 5.1) * Math.PI * 2,
              d = 30 + rnd(i * 2.7) * 55;
            return (
              <path
                key={i}
                d={`M${Math.cos(g) * d} ${Math.sin(g) * d}q6 -10 14 -8`}
                stroke={Math.sin(g) < 0 ? '#ffd39a' : '#a85322'}
                strokeWidth={4}
                fill="none"
                strokeLinecap="round"
                opacity={0.8}
              />
            );
          })}
          <ellipse cx={-34} cy={-52} rx={26} ry={13} fill="#fff1cf" opacity={0.45} transform="rotate(-30 -34 -52)" />
          {/* his worker's cap */}
          <g transform={`translate(${6 + look * 4} -78) rotate(${-10 + sn(t, 3.7, seed) * 2})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M-50 4Q-48 -40 0 -42Q48 -40 50 4Z" fill="url(#fCobalt)" />
            <path d="M28 2Q70 -4 86 10Q60 16 28 12Z" fill="#1a357e" />
            <path d="M-50 4H50" strokeWidth={7} />
            <path d="M-30 -22Q-20 -34 0 -36" stroke="#9fc0ff" strokeWidth={6} fill="none" strokeLinecap="round" />
            <circle cy={-42} r={7} fill={SUN} />
          </g>
          {/* eyes */}
          {[-1, 1].map((d) => {
            const ex = d * 34 + look * 6,
              ey = -26;
            return (
              <g key={d}>
                {shut > 0.9 ? (
                  <path
                    d={mood === 'sigh' ? `M${ex - 16} ${ey + 4}h32` : `M${ex - 16} ${ey + 4}q16 -16 32 0`}
                    stroke={INK}
                    strokeWidth={6}
                    fill="none"
                    strokeLinecap="round"
                  />
                ) : (
                  <g>
                    <clipPath id={`fe${d}${Math.round(seed * 10)}_${Math.round(look * 10)}_${eyeR}`}>
                      <ellipse cx={ex} cy={ey} rx={eyeR * 0.85} ry={eyeR} />
                    </clipPath>
                    <ellipse cx={ex} cy={ey} rx={eyeR * 0.85} ry={eyeR} fill="#fffaf0" />
                    <g clipPath={`url(#fe${d}${Math.round(seed * 10)}_${Math.round(look * 10)}_${eyeR})`}>
                      <circle cx={ex + look * 7} cy={ey + 4} r={mood === 'shock' ? 8 : 11} fill="#2a160c" />
                      <circle cx={ex + look * 7 + 4} cy={ey} r={3.6} fill="#fff" />
                      <rect x={ex - 30} y={ey - eyeR - 30} width={60} height={30 + eyeR * 2 * Math.max(lid, shut)} fill="#e0843c" />
                      <path d={`M${ex - 30} ${ey - eyeR + eyeR * 2 * Math.max(lid, shut)}h60`} stroke={INK} strokeWidth={5} />
                    </g>
                    <ellipse cx={ex} cy={ey} rx={eyeR * 0.85} ry={eyeR} fill="none" stroke={INK} strokeWidth={4.5} />
                  </g>
                )}
                {/* bags under tired eyes */}
                {(mood === 'tired' || mood === 'sigh' || mood === 'sad') && (
                  <path d={`M${ex - 13} ${ey + 25}q13 8 26 0`} stroke="#a85322" strokeWidth={4} fill="none" strokeLinecap="round" />
                )}
                {/* bushy brow */}
                <path
                  d={`M${ex - 20} ${ey - eyeR - 10}q20 -12 40 0`}
                  stroke="#5a2a10"
                  strokeWidth={11}
                  fill="none"
                  strokeLinecap="round"
                  transform={`rotate(${d * brow} ${ex} ${ey - eyeR - 12})`}
                />
              </g>
            );
          })}
          {/* nose and mouth */}
          <ellipse cx={look * 6} cy={2} rx={13} ry={10} fill="#c55a24" stroke={INK} strokeWidth={4} />
          <ellipse cx={look * 6 - 4} cy={-1} rx={4} ry={3} fill="#ffcf9a" />
          {mood === 'shock' ? (
            <ellipse cx={look * 5} cy={34} rx={11} ry={15} fill="#5a1a10" stroke={INK} strokeWidth={4} />
          ) : mood === 'sigh' ? (
            <ellipse cx={look * 5 + 10} cy={30} rx={9} ry={7} fill="#5a1a10" stroke={INK} strokeWidth={4} />
          ) : mood === 'grit' ? (
            <g>
              <rect x={-24 + look * 5} y={22} width={48} height={18} rx={6} fill="#fff8e6" stroke={INK} strokeWidth={4} />
              <path d={`M${-12 + look * 5} 22v18M${look * 5} 22v18M${12 + look * 5} 22v18`} stroke={INK} strokeWidth={2.5} />
            </g>
          ) : mood === 'happy' || mood === 'proud' ? (
            <path d={`M${-22 + look * 5} 22Q${look * 5} 50 ${22 + look * 5} 22Z`} fill="#7a2416" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          ) : (
            <path
              d={mood === 'sad' ? `M${-16 + look * 5} 36q16 -12 32 0` : mood === 'sly' ? `M${-18 + look * 5} 28q20 8 34 -6` : `M${-16 + look * 5} 28q16 ${mood === 'tired' ? 5 : 10} 32 0`}
              stroke={INK}
              strokeWidth={5.5}
              fill="none"
              strokeLinecap="round"
            />
          )}
          {/* the enamel badge */}
          {badge > 0 && (
            <g transform={`translate(${-44} 52) scale(${badge}) rotate(${-8 + sn(t, 3.1, seed) * 2})`}>
              <Badge r={22} />
            </g>
          )}
          {hand(-1)}
          {hand(1)}
          {sweat && <path d={`M80 ${-70 + ((t * 40) % 30)}q8 12 0 15q-8 -3 0 -15`} fill="#9fe2ff" stroke="#2f6ea8" strokeWidth={2} />}
        </g>
      </g>
    </g>
  );
};
/** his enamel badge: a cobalt shield with two gold ranges that lock */
export const Badge: React.FC<{r: number; shine?: number}> = ({r, shine = 0}) => (
  <g transform={`scale(${r / 22})`} strokeLinejoin="round">
    <path d="M0 -24L21 -16V2Q21 18 0 26Q-21 18 -21 2V-16Z" fill="url(#fGold)" stroke={INK} strokeWidth={2.6} />
    <path d="M0 -19L16 -13V2Q16 14 0 20Q-16 14 -16 2V-13Z" fill="url(#fCobalt)" />
    <path d="M-13 6l5 -7l5 7l5 -7l5 7l5 -7l1 3V9H-13Z" fill="url(#fSun)" stroke="#7a4a08" strokeWidth={1.2} />
    <path d="M-13 -5l5 7l5 -7l5 7l5 -7l5 7l1 -3V-9H-13Z" fill="#fff4c8" stroke="#7a4a08" strokeWidth={1.2} />
    <ellipse cx={-7} cy={-14} rx={5} ry={2.4} fill="#fff" opacity={0.7} transform="rotate(-20 -7 -14)" />
    {shine > 0 && <Spark x={10} y={-12} r={16 * shine} c="#fffbe0" />}
  </g>
);

/* ---- the runaway ball ---- */
export const Ball: React.FC<{t: number; x: number; y: number; r?: number; roll: number; tired?: number; look?: number; o?: number; squash?: number}> = ({
  t,
  x,
  y,
  r = 40,
  roll,
  tired = 0,
  look = 1,
  o = 1,
  squash = 0,
}) => {
  if (o <= 0) return null;
  const ang = (roll / r) * (180 / Math.PI),
    id = `bc${Math.round(x)}_${Math.round(r)}`,
    lid = cl(tired * 0.75),
    sq = 1 - squash * 0.12;
  return (
    <g opacity={o}>
      <ellipse cx={x} cy={y + 2} rx={r * 0.95} ry={r * 0.16} fill="#3a1c10" opacity={0.3} />
      <g transform={`translate(${x} ${y - r * sq}) scale(${2 - sq} ${sq})`}>
        <clipPath id={id}>
          <circle r={r} />
        </clipPath>
        <circle r={r} fill="url(#fBall)" />
        <g clipPath={`url(#${id})`}>
          <g transform={`rotate(${ang})`}>
            {[0, 72, 144, 216, 288].map((g) => (
              <path key={g} transform={`rotate(${g}) translate(0 ${-r * 0.86}) scale(.8)`} d={`M0 ${-r * 0.3}L${r * 0.29} ${-r * 0.09}L${r * 0.18} ${r * 0.25}H${-r * 0.18}L${-r * 0.29} ${-r * 0.09}Z`} fill="url(#fTomato)" />
            ))}
          </g>
          <circle r={r} fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={r * 0.3} transform={`translate(${r * 0.12} ${r * 0.12})`} />
        </g>
        <circle r={r} fill="none" stroke={INK} strokeWidth={Math.max(2.5, r * 0.07)} />
        <ellipse cx={-r * 0.38} cy={-r * 0.45} rx={r * 0.22} ry={r * 0.12} fill="#fff" opacity={0.8} transform={`rotate(-35 ${-r * 0.38} ${-r * 0.45})`} />
        {/* a face that does not roll */}
        <g transform={`translate(${look * r * 0.14} ${r * 0.08})`}>
          {[-1, 1].map((d) => (
            <g key={d}>
              <ellipse cx={d * r * 0.24} cy={-r * 0.12} rx={r * 0.13} ry={r * 0.17} fill="#fff" stroke={INK} strokeWidth={r * 0.04} />
              <circle cx={d * r * 0.24 + look * r * 0.04} cy={-r * 0.1} r={r * 0.075} fill={INK} />
              <rect x={d * r * 0.24 - r * 0.16} y={-r * 0.32} width={r * 0.32} height={r * 0.36 * lid + r * 0.03} fill="#fff4e2" />
              {lid > 0.05 && <path d={`M${d * r * 0.24 - r * 0.15} ${-r * 0.29 + r * 0.36 * lid}h${r * 0.3}`} stroke={INK} strokeWidth={r * 0.04} strokeLinecap="round" />}
            </g>
          ))}
          {tired > 0.6 ? (
            <ellipse cx={0} cy={r * 0.2} rx={r * 0.09} ry={r * 0.07 + r * 0.03 * Math.abs(sn(t, 0.9))} fill="#6a1a10" />
          ) : (
            <path d={`M${-r * 0.16} ${r * 0.14}Q0 ${r * (0.32 - tired * 0.2)} ${r * 0.16} ${r * 0.14}`} stroke={INK} strokeWidth={r * 0.05} fill="none" strokeLinecap="round" />
          )}
        </g>
      </g>
      {tired > 0.7 && <path d={`M${x + r * 0.7} ${y - r * 1.5 + ((t * 30) % 20)}q${r * 0.1} ${r * 0.15} 0 ${r * 0.2}q${-r * 0.1} ${-r * 0.05} 0 ${-r * 0.2}`} fill="#9fe2ff" />}
    </g>
  );
};

/* ---- a wall clock ---- */
export const Clock: React.FC<{x: number; y: number; r: number; min: number; ring?: number; t: number}> = ({x, y, r, min, ring = 0, t}) => {
  const sec = Math.floor(t / 0.3) * 6; // the second hand ticks
  const ha = (min / 720) * 360,
    ma = (min % 60) * 6,
    j = ring * Math.sin(t * 60) * 4;
  return (
    <g transform={`translate(${x + j} ${y}) rotate(${ring * Math.sin(t * 45) * 3})`} strokeLinejoin="round">
      <circle r={r * 1.04} cy={r * 0.06} fill="#3a1c10" opacity={0.18} />
      <circle r={r} fill="url(#fCobalt)" stroke={NAVY} strokeWidth={r * 0.05} />
      <circle r={r * 0.84} fill={CREAM} stroke={NAVY} strokeWidth={r * 0.025} />
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-r * 0.025} y={-r * 0.78} width={r * 0.05} height={i % 3 ? r * 0.08 : r * 0.16} rx={r * 0.02} fill={i % 3 ? '#7a8aa8' : NAVY} transform={`rotate(${i * 30})`} />
      ))}
      <rect x={-r * 0.045} y={-r * 0.46} width={r * 0.09} height={r * 0.52} rx={r * 0.045} fill={NAVY} transform={`rotate(${ha})`} />
      <rect x={-r * 0.03} y={-r * 0.68} width={r * 0.06} height={r * 0.76} rx={r * 0.03} fill={TOMATO} transform={`rotate(${ma})`} />
      <rect x={-r * 0.012} y={-r * 0.74} width={r * 0.024} height={r * 0.9} fill="#e0362a" transform={`rotate(${sec})`} />
      <circle r={r * 0.07} fill={SUN} stroke={NAVY} strokeWidth={r * 0.02} />
      <path d={`M${-r * 0.6} ${-r * 0.5}A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.1} ${-r * 0.78}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" opacity={0.6} />
    </g>
  );
};
/** hands drawn on the painted clock tower */
export const TowerHands: React.FC<{x: number; y: number; r: number; min: number}> = ({x, y, r, min}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-r * 0.06} y={-r * 0.5} width={r * 0.12} height={r * 0.56} rx={r * 0.06} fill="#2b2a3a" transform={`rotate(${(min / 720) * 360})`} />
    <rect x={-r * 0.04} y={-r * 0.78} width={r * 0.08} height={r * 0.84} rx={r * 0.04} fill="#2b2a3a" transform={`rotate(${(min % 60) * 6})`} />
    <circle r={r * 0.09} fill="#c99a3a" />
  </g>
);

/* ---- a wooden crate ---- */
export const Crate: React.FC<{x: number; y: number; w: number; mood?: 'calm' | 'shock' | 'grit'; a?: number}> = ({x, y, w, mood, a = 0}) => {
  const h = w * 0.82;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a} ${w / 2} 0)`} stroke={INK} strokeWidth={w * 0.018} strokeLinejoin="round">
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.03} fill="url(#fWood)" />
      {[0.25, 0.5, 0.75].map((q) => (
        <path key={q} d={`M${-w / 2} ${-h * q}H${w / 2}`} strokeWidth={w * 0.008} opacity={0.5} />
      ))}
      <rect x={-w / 2} y={-h} width={w * 0.14} height={h} fill="#e3a35c" />
      <rect x={w / 2 - w * 0.14} y={-h} width={w * 0.14} height={h} fill="#b8743a" />
      <path d={`M${-w / 2 + w * 0.14} ${-h + w * 0.04}L${w / 2 - w * 0.14} ${-w * 0.04}`} strokeWidth={w * 0.07} stroke={INK} />
      <path d={`M${-w / 2 + w * 0.14} ${-h + w * 0.04}L${w / 2 - w * 0.14} ${-w * 0.04}`} strokeWidth={w * 0.045} stroke="#e3a35c" />
      <rect x={-w / 2} y={-h} width={w} height={w * 0.1} fill="#f2bf7a" />
      <rect x={-w / 2} y={-w * 0.1} width={w} height={w * 0.1} fill="#a8642c" />
      {mood && (
        <g transform={`translate(${w * 0.02} ${-h * 0.56})`} stroke="none">
          {[-1, 1].map((d) => (
            <g key={d}>
              <ellipse cx={d * w * 0.1} cy={0} rx={w * 0.05} ry={w * (mood === 'shock' ? 0.075 : 0.06)} fill="#fff" stroke={INK} strokeWidth={w * 0.012} />
              <circle cx={d * w * 0.1 + w * 0.012} cy={w * 0.01} r={w * 0.025} fill={INK} />
              {mood === 'grit' && <path d={`M${d * w * 0.16} ${-w * 0.09}L${d * w * 0.04} ${-w * 0.06}`} stroke={INK} strokeWidth={w * 0.025} strokeLinecap="round" />}
            </g>
          ))}
          {mood === 'shock' ? <ellipse cy={w * 0.12} rx={w * 0.03} ry={w * 0.04} fill={INK} /> : <path d={`M${-w * 0.05} ${w * 0.11}q${w * 0.05} ${mood === 'grit' ? -w * 0.02 : w * 0.04} ${w * 0.1} 0`} stroke={INK} strokeWidth={w * 0.018} fill="none" strokeLinecap="round" />}
        </g>
      )}
    </g>
  );
};

/* ---- a fat force arrow with an outline; l > 0 points right ---- */
export const Force: React.FC<{x: number; y: number; l: number; c: string; w?: number; label?: string; p?: number; ly?: number; s?: number}> = ({x, y, l, c, w = 34, label, p = 1, ly, s = 40}) => {
  if (p <= 0.01) return null;
  const L = l * p,
    d = Math.sign(l) || 1,
    head = Math.min(Math.abs(L), w * 1.4) * d,
    shaft = L - head;
  return (
    <g strokeLinejoin="round">
      <path
        d={`M${x} ${y - w / 2}H${x + shaft}V${y - w}L${x + L} ${y}L${x + shaft} ${y + w}V${y + w / 2}H${x}Z`}
        fill={c}
        stroke={INK}
        strokeWidth={6}
      />
      <path d={`M${x + d * 6} ${y - w / 2 + 6}H${x + shaft - d * 4}`} stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
      {label && p > 0.6 && (
        <text
          x={x + L / 2}
          y={y + (ly ?? -w - 18)}
          textAnchor="middle"
          fontFamily={fontFamily}
          fontWeight={800}
          fontSize={s}
          fill="#fff"
          stroke={INK}
          strokeWidth={s * 0.22}
          paintOrder="stroke"
          strokeLinejoin="round"
          opacity={cl((p - 0.6) * 4)}
        >
          {label}
        </text>
      )}
    </g>
  );
};

/* ---- a little car with headlight eyes ---- */
export const Car: React.FC<{t: number; x: number; y: number; w?: number; c?: string; spin: number; mood?: 'calm' | 'worry' | 'shock' | 'happy'; brake?: number; bow?: number; flip?: boolean; shake?: number}> = ({
  t,
  x,
  y,
  w = 520,
  c = 'fTomato',
  spin,
  mood = 'calm',
  brake = 0,
  bow = 0,
  flip,
  shake = 0,
}) => {
  const k = w / 520,
    wr = 62,
    jx = shake * Math.sin(t * 70) * 3,
    jy = shake * Math.cos(t * 57) * 2;
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} ${-wr})`}>
      <circle r={wr} fill="url(#fTyre)" stroke="#0c0c14" strokeWidth={5} />
      <circle r={wr * 0.6} fill="url(#fSteel)" stroke="#0c0c14" strokeWidth={4} />
      <g transform={`rotate(${spin})`}>
        {[0, 72, 144, 216, 288].map((g) => (
          <rect key={g} x={-5} y={-wr * 0.56} width={10} height={wr * 0.5} rx={4} fill="#5c6a7a" transform={`rotate(${g})`} />
        ))}
      </g>
      <circle r={wr * 0.14} fill={SUN} stroke="#0c0c14" strokeWidth={3} />
    </g>
  );
  return (
    <g transform={`translate(${x + jx} ${y + jy}) scale(${flip ? -k : k} ${k})`} strokeLinejoin="round">
      <ellipse cy={2} rx={260} ry={20} fill="#2a1c20" opacity={0.3} />
      <g transform={`rotate(${bow * 7} 200 -40)`}>
        <path d="M-250 -60Q-262 -130 -200 -140L-120 -146Q-70 -230 40 -232Q130 -232 175 -150L230 -138Q262 -128 258 -60Z" fill={`url(#${c})`} stroke={INK} strokeWidth={6} />
        <path d="M-96 -150Q-56 -212 30 -214Q100 -214 138 -150Z" fill="url(#fGlass)" stroke={INK} strokeWidth={5} />
        <path d="M30 -214V-150" stroke={INK} strokeWidth={6} />
        <path d="M-70 -160Q-40 -200 10 -204" stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
        <path d="M-236 -100H244" stroke="#fff" strokeWidth={5} opacity={0.35} />
        <rect x={-20} y={-120} width={36} height={8} rx={4} fill="#fff" opacity={0.7} />
        {/* headlight eye at the front, tail light at the back */}
        <g transform="translate(232 -108)">
          <ellipse rx={20} ry={mood === 'shock' ? 24 : 18} fill="#fffbe6" stroke={INK} strokeWidth={4} />
          <circle cx={4 + sn(t, 3) * 2} cy={2} r={8} fill={INK} />
          <path d={mood === 'worry' ? 'M-20 -30L18 -22' : mood === 'happy' ? 'M-20 -24Q0 -36 18 -24' : 'M-18 -26L18 -30'} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </g>
        <path d={mood === 'happy' ? 'M196 -80Q220 -64 246 -78' : mood === 'shock' ? 'M214 -80a10 12 0 1 0 0.1 0' : 'M200 -76Q222 -70 246 -80'} stroke={INK} strokeWidth={5} fill={mood === 'shock' ? '#5a1a10' : 'none'} strokeLinecap="round" />
        <rect x={-258} y={-120} width={22} height={30} rx={8} fill={brake > 0 ? '#ff2a1a' : '#b52a1a'} stroke={INK} strokeWidth={4} />
        {brake > 0 && <Glow x={-252} y={-104} r={80} c="#ff3a20" o={brake * 0.8} />}
      </g>
      {wheel(-150)}
      {wheel(150)}
    </g>
  );
};

/* ---- a white sneaker, side on, toe to the right; undo = how far the bow has slid open ---- */
export const Sneaker: React.FC<{t: number; x: number; y: number; w?: number; undo?: number; a?: number; grip?: number; leg?: number}> = ({t, x, y, w = 700, undo = 0, a = 0, grip = 0, leg = 0}) => {
  const k = w / 700,
    loop = 1 - cl(undo * 1.4),
    fall = cl(undo * 1.6 - 0.4);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
      {/* trouser hem */}
      <g transform={`rotate(${leg} -60 -330)`}>
      <path d="M-250 -760L-222 -330Q-160 -296 -60 -318Q30 -296 96 -332L140 -760Z" fill="url(#fCobalt)" stroke={INK} strokeWidth={8} />
      <path d="M-120 -760L-118 -330" stroke="#8fb0ff" strokeWidth={12} opacity={0.45} />
      <path d="M-200 -380Q-120 -350 -40 -372M-60 -420Q0 -400 70 -410" stroke="#1a357e" strokeWidth={6} fill="none" opacity={0.6} />
      </g>
      <path d="M-300 -30Q-320 -200 -240 -290Q-150 -330 -40 -300Q40 -240 140 -200Q300 -150 340 -80Q352 -40 330 -20Z" fill="url(#fWhite)" stroke={INK} strokeWidth={9} />
      <path d="M-306 -40H336Q344 0 320 10H-290Q-312 0 -306 -40Z" fill={TOMATO} stroke={INK} strokeWidth={8} />
      {/* sole tread, which is where the grip lives */}
      {[...Array(14)].map((_, i) => (
        <path key={i} d={`M${-280 + i * 44} 10l16 14l16 -14`} fill={grip > 0 ? '#ffb43a' : '#d24426'} stroke={INK} strokeWidth={5} />
      ))}
      <path d="M-40 -296Q30 -240 120 -205" stroke="#cfd9e8" strokeWidth={22} fill="none" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={-20 + i * 42} cy={-280 + i * 22} r={8} fill={NAVY} />
      ))}
      {/* the laces: crossings, then a bow (or what is left of it) */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${-20 + i * 42} ${-280 + i * 22}L${22 + i * 42} ${-258 + i * 22}`} stroke={TOMATO} strokeWidth={10} opacity={1 - fall * 0.2} />
      ))}
      <g transform="translate(-30 -300)">
        {[-1, 1].map((d) => (
          <path
            key={d}
            d={`M0 0C${d * 70 * loop} ${-80 * loop} ${d * 120 * loop} ${-20 * loop} ${d * 10} ${4 * loop}`}
            stroke={TOMATO}
            strokeWidth={12}
            fill="none"
            strokeOpacity={loop > 0.05 ? 1 : 0}
          />
        ))}
        {[-1, 1].map((d) => (
          <path
            key={d}
            d={`M0 0Q${d * (30 + 40 * fall)} ${40 + 60 * fall} ${d * (36 + 80 * fall) + sn(t, 1.3, d) * 6} ${60 + 250 * fall}q${d * 20 * fall} ${30 * fall} ${d * 90 * fall} ${26 * fall}`}
            stroke={TOMATO}
            strokeWidth={11}
            fill="none"
          />
        ))}
        <circle r={12 * loop + 2} fill={TOMATO} stroke={INK} strokeWidth={4} />
      </g>
    </g>
  );
};

/* ---- a knitted jumper on a hanger; unravel 0..1 eats it from the hem, the thread runs to tx,ty ---- */
export const Jumper: React.FC<{t: number; x: number; y: number; w?: number; unravel?: number; tx?: number; ty?: number}> = ({t, x, y, w = 360, unravel = 0, tx, ty}) => {
  const k = w / 360,
    cut = 300 - unravel * 170; // the hem rises as it unravels (in jumper units)
  const id = `jc${Math.round(x)}`;
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${k}) rotate(${sn(t, 3.3) * 2} 0 -40)`} strokeLinejoin="round" strokeLinecap="round">
        <path d="M0 -40V-70Q0 -88 18 -88" stroke="url(#fSteel)" strokeWidth={8} fill="none" />
        <path d="M-120 0L0 -40L120 0" stroke="#6a4a2a" strokeWidth={10} fill="none" />
        <clipPath id={id}>
          <rect x={-300} y={-60} width={600} height={cut + 60} />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <path d="M-60 -30Q0 -6 60 -30L160 0L230 200L180 220L130 110V300H-130V110L-180 220L-230 200L-160 0Z" fill="url(#fMint)" stroke={INK} strokeWidth={7} />
          {[60, 140, 220].map((yy) => (
            <rect key={yy} x={-130} y={yy} width={260} height={26} fill="url(#fSun)" />
          ))}
          {[...Array(9)].map((_, i) => (
            <path key={i} d={`M${-112 + i * 28} 0V300`} stroke="#23977a" strokeWidth={3} strokeDasharray="10 8" opacity={0.6} />
          ))}
          <path d="M-60 -30Q0 6 60 -30" stroke={INK} strokeWidth={7} fill="none" />
        </g>
        {/* the frayed edge */}
        {unravel > 0.02 && (
          <path d={`M-130 ${cut}` + [...Array(13)].map((_, i) => `q10 ${i % 2 ? 10 : -10} 20 0`).join('')} stroke="#23977a" strokeWidth={6} fill="none" />
        )}
      </g>
      {unravel > 0.02 && tx !== undefined && ty !== undefined && (
        <path
          d={`M${x + 100 * k} ${y + cut * k}Q${(x + tx) / 2} ${Math.max(y + cut * k, ty) + 140} ${tx} ${ty}`}
          stroke="#3fc79a"
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

/* ---- jagged micro-ranges: one profile, so the upper one meshes exactly with the lower one ---- */
const PROF = [...Array(36)].map((_, i) => ({x: i * 84 - 300 + (rnd(i * 2.1) - 0.5) * 40, h: i % 2 ? 30 + rnd(i * 4.4) * 60 : 110 + rnd(i * 3.7) * 120}));
export const prof = (x: number) => {
  for (let i = 1; i < PROF.length; i++) if (x < PROF[i].x) return mix(PROF[i - 1].h, PROF[i].h, (x - PROF[i - 1].x) / (PROF[i].x - PROF[i - 1].x));
  return PROF[PROF.length - 1].h;
};
/** a micro-range: its edge is y - prof(x). The lower one fills downwards; the upper one (up) fills upwards,
 * so when the upper is drawn at y - gap the two mesh exactly. */
export const Range: React.FC<{y: number; up?: boolean; dx?: number}> = ({y, up, dx = 0}) => {
  const pts = PROF.map((p) => [p.x + dx, y - p.h] as const),
    base = up ? y - 900 : y + 600,
    s = up ? -1 : 1,
    tip = (i: number) => (up ? i % 2 === 1 : i % 2 === 0);
  return (
    <g strokeLinejoin="round">
      <path d={`M${pts[0][0]} ${base}` + pts.map(([x, yy]) => `L${x} ${yy}`).join('') + `L${pts[pts.length - 1][0]} ${base}Z`} fill={up ? 'url(#fBook)' : 'url(#fHoney)'} stroke={up ? NAVY : '#7a4410'} strokeWidth={6} />
      {/* facets lit from the upper left */}
      {pts.map(([x, yy], i) =>
        i > 0 && i < pts.length - 1 && tip(i) ? (
          <g key={i}>
            <path d={`M${pts[i - 1][0]} ${pts[i - 1][1]}L${x} ${yy}L${x + 8} ${yy + s * 150}Z`} fill="#fff" opacity={up ? 0.16 : 0.34} />
            <path d={`M${x} ${yy}L${pts[i + 1][0]} ${pts[i + 1][1]}L${x + 8} ${yy + s * 150}Z`} fill={up ? '#0a1a4a' : '#7a3a08'} opacity={0.22} />
          </g>
        ) : null,
      )}
      {!up && <path d={pts.map(([x, yy], i) => `${i ? 'L' : 'M'}${x} ${yy + 5}`).join('')} stroke="#fff6c8" strokeWidth={4} fill="none" opacity={0.7} />}
      {up && (
        <g>
          {/* above the cover: the pages of the book, magnified */}
          <rect x={-400} y={y - 1300} width={2800} height={1000} fill="#fff4dc" />
          {[...Array(40)].map((_, i) => (
            <path key={i} d={`M-400 ${y - 316 - i * 24}H2400`} stroke={i % 5 ? '#ecd8b0' : '#d9bf8e'} strokeWidth={i % 5 ? 3 : 5} />
          ))}
          <rect x={-400} y={y - 330} width={2800} height={26} fill="url(#fCobalt)" stroke={NAVY} strokeWidth={5} />
          <path d={`M-400 ${y - 322}H2400`} stroke="#9fc0ff" strokeWidth={4} opacity={0.7} />
        </g>
      )}
    </g>
  );
};
/** the points of the profile, for putting things on the peaks */
export const PEAKS = PROF.map((p, i) => ({x: p.x, h: p.h, peak: i % 2 === 0}));

/* ---- vehicles for the air and the water ---- */
export const Plane: React.FC<{x: number; y: number; w?: number; a?: number; brick?: boolean; t: number; mood?: 'calm' | 'grit' | 'happy'}> = ({x, y, w = 600, a = 0, brick, t, mood = 'calm'}) => {
  const k = w / 600;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
      {brick ? (
        <g>
          <path d="M-150 -10L-250 -130H-190L-60 -10Z" fill="url(#fTomato)" />
          <rect x={-280} y={-60} width={540} height={130} rx={8} fill="url(#fSun)" />
          {[...Array(6)].map((_, i) => (
            <rect key={i} x={-200 + i * 62} y={-36} width={30} height={30} rx={4} fill="url(#fGlass)" strokeWidth={4} />
          ))}
          <path d="M-60 30L-120 120H-20L60 30Z" fill="url(#fTomato)" />
          <rect x={250} y={-60} width={14} height={130} fill="#d9860c" />
        </g>
      ) : (
        <g>
          <path d="M-210 -14L-290 -140H-236L-120 -14Z" fill="url(#fCobalt)" />
          <path d="M-300 -6Q-300 -44 -200 -46H200Q300 -42 320 8Q300 40 200 40H-200Q-300 38 -300 -6Z" fill="url(#fWhite)" />
          <path d="M-296 10Q-100 22 316 14" stroke={COBALT} strokeWidth={10} fill="none" />
          <path d="M-296 22Q-100 30 300 24" stroke={TOMATO} strokeWidth={6} fill="none" />
          {[...Array(9)].map((_, i) => (
            <circle key={i} cx={-170 + i * 46} cy={-14} r={9} fill="url(#fGlass)" strokeWidth={3} />
          ))}
          <path d="M240 -30Q272 -34 296 -12H246Z" fill="url(#fGlass)" strokeWidth={4} />
          <path d="M-40 16L-150 110H-80L60 16Z" fill="url(#fCobalt)" />
          {mood !== 'calm' && null}
        </g>
      )}
      {/* a face in the cockpit window area */}
      <g transform={`translate(${brick ? 200 : 268} ${brick ? 20 : 4})`} stroke="none">
        <path d={mood === 'grit' ? 'M-14 4h24' : 'M-14 2q12 10 24 0'} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
      {brick && <path d={`M262 ${-40 + sn(t, 0.2) * 3}l18 -10M262 0l22 0M262 40l18 10`} strokeWidth={5} />}
    </g>
  );
};
export const Ship: React.FC<{x: number; y: number; w?: number; t: number; brick?: boolean}> = ({x, y, w = 560, t, brick}) => {
  const k = w / 560;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.4) * 4}) rotate(${sn(t, 3.1) * 1.2}) scale(${k})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
      {brick ? (
        <path d="M-240 -70H240V40H-240Z" fill="url(#fTomato)" />
      ) : (
        <path d="M-250 -70H190Q260 -70 300 -60Q250 0 200 40H-220Q-250 0 -250 -70Z" fill="url(#fCobalt)" />
      )}
      <path d={brick ? 'M-240 -40H240' : 'M-246 -40H270'} stroke="#fff" strokeWidth={10} />
      <path d="M-160 -70V-150H120Q160 -150 170 -70Z" fill="url(#fWhite)" />
      {[...Array(6)].map((_, i) => (
        <rect key={i} x={-140 + i * 44} y={-130} width={26} height={22} rx={6} fill="url(#fGlass)" strokeWidth={3} />
      ))}
      <path d="M-90 -150L-80 -220H-20L-30 -150Z" fill="url(#fTomato)" />
      <path d="M-82 -200H-22" stroke="#fff" strokeWidth={8} />
    </g>
  );
};
export const Train: React.FC<{x: number; y: number; w?: number; cars?: number}> = ({x, y, w = 900, cars = 2}) => {
  const k = w / 900;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
      {[...Array(cars)].map((_, c) => (
        <g key={c} transform={`translate(${-c * 520} 0)`}>
          <path d="M-500 -150H-20V0H-500Z" fill="url(#fWhite)" />
          <path d="M-500 -50H-20" stroke={COBALT} strokeWidth={16} />
          {[...Array(7)].map((_, i) => (
            <rect key={i} x={-480 + i * 64} y={-122} width={44} height={34} rx={8} fill="url(#fGlass)" strokeWidth={3} />
          ))}
        </g>
      ))}
      <path d="M-20 -150H120Q330 -130 420 -10Q430 0 400 0H-20Z" fill="url(#fWhite)" />
      <path d="M-20 -50H200Q330 -40 410 -8" stroke={COBALT} strokeWidth={16} fill="none" />
      <path d="M100 -140Q240 -124 300 -86H120Z" fill="url(#fGlass)" strokeWidth={4} />
      <path d="M-20 -26H380" stroke={TOMATO} strokeWidth={7} />
    </g>
  );
};
/** air or water flowing past something: lines that part round a bump of size h at cx (smooth = true) or pile up and curl (smooth = false) */
export const Flow: React.FC<{t: number; x0: number; x1: number; ys: number[]; cx: number; cy: number; h: number; w: number; smooth?: boolean; c?: string; o?: number; v?: number}> = ({
  t,
  x0,
  x1,
  ys,
  cx,
  cy,
  h,
  w,
  smooth = true,
  c = '#ffffff',
  o = 0.8,
  v = 520,
}) => (
  <g fill="none" strokeLinecap="round" opacity={o}>
    {ys.map((y0, i) => {
      const side = y0 < cy ? -1 : 1,
        d0 = Math.abs(y0 - cy),
        push = Math.max(0, h - d0 * 0.55);
      let d = '';
      for (let x = x0; x <= x1; x += 24) {
        const q = (x - cx) / w;
        const bump = smooth ? push * Math.exp(-q * q * 2.2) : push * (q < 0 ? Math.exp(-q * q * 6) : Math.exp(-q * q * 0.9)) * 1.2;
        const curl = !smooth && q > 0 ? Math.sin(q * 9 + t * 8 + i) * Math.min(40, push * 0.6) * Math.exp(-q * 0.8) : 0;
        d += `${x === x0 ? 'M' : 'L'}${x} ${y0 + side * bump + curl}`;
      }
      return (
        <path key={i} d={d} stroke={c} strokeWidth={6} strokeDasharray="90 60" strokeDashoffset={t * v + i * 37} />
      );
    })}
  </g>
);

/* ---- a speech bubble from the crowd of complainers ---- */
export const Bubble: React.FC<{x: number; y: number; s: number; tail?: number; c?: string; children: string}> = ({x, y, s, tail = 1, c = CREAM, children}) => {
  if (s <= 0.01) return null;
  const w = children.length * 30 + 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d={`M${-w / 2 + 30} 0H${w / 2 - 30}A30 30 0 0 1 ${w / 2 - 30} 70H${tail * 30 + 20}L${tail * 10} 108L${tail * 8 - 6} 70H${-w / 2 + 30}A30 30 0 0 1 ${-w / 2 + 30} 0Z`} transform="translate(0 -35)" fill={c} stroke={INK} strokeWidth={6} />
      <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={INK}>
        {children}
      </text>
    </g>
  );
};

/* ---- a single wool fibre-bundle: short fibres twisted into a yarn along y; apart = 0 holds, 1 = slid apart ---- */
export const Yarn: React.FC<{t: number; x0: number; x1: number; y: number; r?: number; apart?: number; seed?: number; tw?: number}> = ({t, x0, x1, y, r = 70, apart = 0, seed = 0, tw = 1}) => {
  const N = 52,
    cols = ['#ff8a3c', '#ffb347', '#ffd27a', '#ff6a3c', '#ffc35a'];
  return (
    <g fill="none" strokeLinecap="round">
      {[...Array(N)].map((_, i) => {
        const L = 200 + rnd(i * 3 + seed) * 140,
          sx = mix(x0 - 200, x1, rnd(i * 7.1 + seed)),
          ph = rnd(i * 2.3 + seed) * Math.PI * 2,
          go = cl(apart * 1.6 - rnd(i * 5 + seed) * 0.6), // each fibre lets go at its own moment
          dx = (rnd(i * 9 + seed) - 0.5) * 500 * go,
          dy = (rnd(i * 4 + seed) - 0.5) * 520 * go,
          A = r * (1 - go * 0.6);
        let d = '';
        for (let k = 0; k <= 12; k++) {
          const x = sx + (L * k) / 12,
            g = ph + (x / 140) * tw + t * 0.2;
          d += `${k ? 'L' : 'M'}${x + dx} ${y + Math.sin(g) * A + dy + sn(t, 3, i * 0.1) * 3}`;
        }
        return (
          <g key={i}>
            <path d={d} stroke="#8a3a12" strokeWidth={22} opacity={0.75} />
            <path d={d} stroke={cols[i % 5]} strokeWidth={15} />
            <path d={d} stroke="#fff3c8" strokeWidth={4} opacity={0.6} transform="translate(-2 -4)" />
          </g>
        );
      })}
    </g>
  );
};

/** a glowing footprint on the ground */
export const Print: React.FC<{x: number; y: number; s?: number; o: number}> = ({x, y, s = 1, o}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * 0.32})`} opacity={o}>
      <ellipse rx={70} ry={34} fill="#fff3a8" opacity={0.5} />
      <path d="M-46 -10Q-40 -24 0 -22Q40 -22 50 -6Q52 12 20 14H-30Q-50 12 -46 -10Z" fill="#ffd23a" stroke="#c98a10" strokeWidth={4} />
    </g>
  );

export {eo, eio, mixc};
