// The cast, props and sets of "Why Is Your Photo So Dull?".
// People and places are painted (pictures.json). The shikara, the goat, the phone, the far lamp, the guides and the small props are drawn here so they can act.
import React from 'react';
import {Eye, Glow, Pic, back, blink, cl, ei, eio, eo, fontFamily, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INK = '#4a2412'; // the warm dark outline of the paintings
export const NAVY = '#20304a';
export const GOLDC = '#ffc93a',
  APRICOT = '#ffb27a',
  ROSE = '#e9607e',
  TURQ = '#2fc4c0',
  PLUM = '#7a2a5c',
  IVORY = '#fff6e6';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ---------------- people ---------------- */
const kab = {skin: '#d1865b', brow: '#1c1420', lips: '#8a3a2e'};
const nan = {skin: '#d3956d', brow: '#d3956d', size: 0.0001, mouth: false};
const PEOPLE = {
  kabir_shoot: {face: [236, 172, 24], ...kab, size: 0.82},
  kabir_slump: {face: [262, 192, 30], ...kab, size: 0.9},
  kabir_smile: {face: [170, 182, 32], ...kab, size: 0.94, tilt: -6},
  kabir_lie: {face: [1064, 172, 24], ...kab, size: 0.82},
  nani_look: {face: [210, 190, 1], ...nan},
  nani_frame: {face: [330, 176, 1], ...nan},
  nani_point: {face: [378, 160, 1], ...nan},
  nani_sit: {face: [283, 160, 1], ...nan},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export type KPose = 'kabir_shoot' | 'kabir_slump' | 'kabir_smile' | 'kabir_lie';
export type NPose = 'nani_look' | 'nani_frame' | 'nani_point' | 'nani_sit';
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'kabir_smile');
/** Nani is a little shorter than her grandson */
export const NS = 0.9;
/** where a pixel of a pose lands on screen (Nani already scaled) */
export const hand = (id: Who, x: number, y: number, gh: number, px: number, py: number, flip = false): P =>
  at(id, x, y, id.startsWith('nani') ? gh * NS : gh, px, py, flip);

/** a soft lilac shadow on the ground */
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.3}) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.16} fill="#6a3a6a" opacity={o} />
);

const FOOT: Record<string, number> = {kabir_shoot: 0.17, kabir_slump: 0.15, kabir_smile: 0.15, kabir_lie: 0.5};
export const Kabir: React.FC<{
  t: number;
  pose: KPose;
  x: number;
  y: number;
  gh: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  a?: number;
  flip?: boolean;
  o?: number;
  shut?: number;
  shade?: boolean;
}> = ({t, pose, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, o = 1, shut = 0, shade = true}) => (
  <g opacity={cl(o)}>
    {shade && <Shade x={x + (pose === 'kabir_lie' ? 0 : 6)} y={y - 2} w={gh * FOOT[pose]} />}
    <g transform={`rotate(${a + sn(t, 3.3, 0.2) * 0.5} ${x} ${y})`}>
      <Kid t={t} id={pose} x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} flip={flip} shut={shut} seed={0.7} />
    </g>
  </g>
);

/** Nani's painted face has brows, nose and mouth: only her eyes behind the glasses are drawn */
const SPEC: Record<NPose, [number, number, number][]> = {
  nani_look: [
    [166, 193, 10.5],
    [254, 191, 12],
  ],
  nani_frame: [
    [277, 177, 12],
    [384, 177, 12],
  ],
  nani_point: [
    [340, 162, 11.5],
    [420, 162, 10.5],
  ],
  nani_sit: [
    [246, 162, 11],
    [324, 162, 11],
  ],
};
export const Nani: React.FC<{
  t: number;
  pose: NPose;
  x: number;
  y: number;
  gh: number;
  lx?: number;
  ly?: number;
  a?: number;
  flip?: boolean;
  o?: number;
  happy?: boolean;
  wink?: number;
  wide?: number;
  shade?: boolean;
  seed?: number;
}> = ({t, pose, x, y, gh, lx = 0, ly = 0, a = 0, flip, o = 1, happy, wink = 0, wide = 0, shade = true, seed = 0.2}) => {
  const g = gh * NS,
    k = g / 1322,
    b = blink(t + 0.9, seed);
  return (
    <g opacity={cl(o)}>
      {shade && pose !== 'nani_sit' && <Shade x={x} y={y - 2} w={g * 0.16} />}
      <g transform={`rotate(${a + sn(t, 3.7) * 0.5} ${x} ${y})`}>
        <Kid t={t} id={pose} x={x} y={y} gh={g} flip={flip} seed={seed} />
        {SPEC[pose].map(([px, py, r], i) => {
          const [ex, ey] = at(pose, x, y, g, px, py, flip);
          const closed = happy ? 1 : i === (flip ? 0 : 1) ? Math.max(wink, b) : b;
          return (
            <Eye
              key={i}
              x={ex}
              y={ey}
              r={r * k * (1 + wide * 0.25)}
              ry={r * k * 1.18 * (1 + wide * 0.3)}
              lx={(flip ? -1 : 1) * lx}
              ly={ly}
              lid={0.12 * (1 - wide)}
              p={0.56 - wide * 0.12}
              skin="#d9a07a"
              closed={closed}
              happy={happy || (wink > 0.9 && i === (flip ? 0 : 1))}
              line="#3a1a2a"
              pc="#2a1626"
              w="#fffaf0"
            />
          );
        })}
      </g>
    </g>
  );
};

/* ---------------- shared paint ---------------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="dWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c9783a" />
      <stop offset=".5" stopColor="#9a5228" />
      <stop offset="1" stopColor="#5e2c16" />
    </linearGradient>
    <linearGradient id="dCanopy" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff8aa6" />
      <stop offset=".6" stopColor="#d8467a" />
      <stop offset="1" stopColor="#8e2458" />
    </linearGradient>
    <linearGradient id="dGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2a8" />
      <stop offset=".5" stopColor="#ffc93a" />
      <stop offset="1" stopColor="#c47a10" />
    </linearGradient>
    <linearGradient id="dKurta" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset="1" stopColor="#e6d6c0" />
    </linearGradient>
    <radialGradient id="dGoat" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f6eee2" />
      <stop offset="1" stopColor="#d8c6b0" />
    </radialGradient>
    <linearGradient id="dPhone" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#5a4a7a" />
      <stop offset=".5" stopColor="#2a2240" />
      <stop offset="1" stopColor="#4a3a66" />
    </linearGradient>
    <linearGradient id="dCard" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf6" />
      <stop offset="1" stopColor="#f3e6cf" />
    </linearGradient>
    <radialGradient id="dLamp" cx=".4" cy=".35" r=".7">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#fff1a0" />
      <stop offset="1" stopColor="#ffb830" />
    </radialGradient>
    <radialGradient id="dSun" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor="#fffbe8" stopOpacity="1" />
      <stop offset=".35" stopColor="#ffe6a0" stopOpacity=".75" />
      <stop offset="1" stopColor="#ffb870" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/* ---------------- the shikara ---------------- */
/** the same slim wooden shikara everywhere. x,y = middle of the waterline; s = scale (1 = 400 px long); faces right */
export const Boat: React.FC<{
  t: number;
  x: number;
  y: number;
  s: number;
  row?: number;
  wake?: number;
  glow?: number;
  brave?: number;
  still?: boolean;
  flip?: boolean;
  refl?: number;
  seed?: number;
}> = ({t, x, y, s, row = 0.5, wake = 0, glow = 0.6, brave = 0, still, flip, refl = 0.35, seed = 0}) => {
  const tt = still ? 0 : t,
    bob = sn(tt, 2.6, seed) * 3,
    tilt = sn(tt, 3.4, seed + 0.3) * 1.6,
    st = row > 0 ? (tt * 0.7 * row + seed) % 1 : 0.25,
    pa = -24 + Math.sin(st * Math.PI * 2) * 22 * cl(row * 2),
    sw = 3.2;
  const hull = 'M-205 -32Q-212 -58 -196 -64Q-170 -30 -120 -18L150 -18Q196 -26 214 -82Q236 -86 228 -66Q214 -10 160 12Q60 26 -80 22Q-170 18 -205 -32Z';
  const body = (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* canopy */}
      <g stroke={INK} strokeWidth={sw}>
        {[-70, -10, 50, 110].map((px) => (
          <rect key={px} x={px - 3} y={-104} width={6} height={88} fill="url(#dGold)" />
        ))}
        <path d="M-86 -100Q-60 -132 20 -136Q100 -132 126 -100Q20 -112 -86 -100Z" fill="url(#dCanopy)" />
        <path d="M-86 -100Q20 -112 126 -100L126 -90Q20 -100 -86 -90Z" fill="url(#dGold)" strokeWidth={2} />
        {[...Array(9)].map((_, i) => (
          <path key={i} d={`M${-80 + i * 25} ${-90 + Math.abs(i - 4) * 0.6}l0 ${10 + sn(tt, 1.4, i * 0.13) * 2}`} stroke="#ffd85a" strokeWidth={4} />
        ))}
        {/* cushions under the canopy */}
        <path d="M-74 -20Q-70 -46 -36 -46Q0 -46 6 -20Z" fill="#2fb3a8" />
        <path d="M14 -20Q18 -44 54 -44Q90 -44 100 -20Z" fill="#f0a23a" />
      </g>
      {/* boatman, seen from behind, at the stern */}
      <g transform={`translate(-150 -20) scale(${1 + brave * 0.12})`} stroke={INK} strokeWidth={sw}>
        <path d={`M8 -60L${8 + Math.cos(((pa - 90) * Math.PI) / 180) * -40} ${-60 + Math.sin(((pa - 90) * Math.PI) / 180) * -40}`} stroke="none" />
        <g transform={`rotate(${pa} 6 -64)`}>
          <path d="M6 -112L6 40" stroke={INK} strokeWidth={9} />
          <path d="M6 -112L6 40" stroke="#c08040" strokeWidth={5} />
          <path d="M-4 34Q6 74 16 34Z" fill="#c08040" />
        </g>
        <path d="M-18 0L-20 -58Q-20 -78 0 -80Q22 -80 24 -58L22 0Z" fill="url(#dKurta)" />
        <path d="M-12 -2L-12 6M16 -2L16 6" strokeWidth={7} />
        <rect x={-6} y={-90} width={14} height={14} rx={4} fill="#9a5a38" />
        <ellipse cx={1} cy={-100} rx={15} ry={15} fill="#2a1a18" />
        <path d="M-15 -104Q-14 -124 2 -124Q18 -124 17 -104Q2 -110 -15 -104Z" fill="#ff8a1e" />
        <path d="M-14 -106Q2 -112 16 -106" stroke="#ffd060" strokeWidth={3} fill="none" />
      </g>
      {/* hull */}
      <path d={hull} fill="url(#dWood)" stroke={INK} strokeWidth={sw} />
      <path d="M-196 -48Q-160 -14 -110 -8L156 -8Q200 -18 220 -70" fill="none" stroke="#ffd060" strokeWidth={5} />
      <path d="M-150 6Q20 18 150 2" fill="none" stroke="#ffe8b0" strokeWidth={3} opacity={0.55} />
      {/* lantern on the prow */}
      <g transform={`translate(214 -84) rotate(${sn(tt, 1.9, seed) * 6})`} stroke={INK} strokeWidth={2.5}>
        <path d="M0 0L0 -22" />
        <path d="M-9 -2H9L11 20H-11Z" fill="url(#dLamp)" />
        <path d="M-12 20H12L8 26H-8Z" fill="url(#dGold)" />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + bob * s}) scale(${flip ? -s : s} ${s})`}>
      {wake > 0 && (
        <g opacity={wake} fill="none" strokeLinecap="round">
          {[0, 1, 2, 3].map((i) => {
            const q = ((t * 0.8 + i / 4) % 1) * 1,
              L = 160 + q * 420;
            return <path key={i} d={`M${-200 - q * 60} ${8 + q * 6}Q${-200 - L * 0.6} ${10 + q * 18} ${-200 - L} ${4 + q * 34}`} stroke="#fff7df" strokeWidth={5 * (1 - q)} opacity={1 - q} />;
          })}
        </g>
      )}
      {/* reflection */}
      <g opacity={refl} transform={`translate(0 ${24}) scale(1 -0.55) rotate(${-tilt})`}>
        <path d={hull} fill="#5e2c16" />
        <path d="M-86 -100Q-60 -132 20 -136Q100 -132 126 -100L126 -20L-86 -20Z" fill="#d8467a" opacity={0.6} />
      </g>
      {[0, 1, 2].map((i) => (
        <ellipse
          key={i}
          cx={sn(tt, 3, i * 0.3) * 10}
          cy={22 + i * 12}
          rx={(220 + i * 50) * (1 + ((tt * 0.3 + i / 3) % 1) * 0.15)}
          ry={6 + i * 3}
          fill="none"
          stroke="#fff6dc"
          strokeWidth={2.5}
          opacity={0.45 - i * 0.12}
        />
      ))}
      <g transform={`rotate(${tilt})`}>{body}</g>
      <g transform={`rotate(${tilt})`}>
        <Glow x={214} y={-74} r={46 + glow * 60 + brave * 40} c="#fff0a0" o={0.5 + glow * 0.5} />
      </g>
    </g>
  );
};
/** where the lantern of the boat is (for a glint) */
export const lantern = (x: number, y: number, s: number): P => [x + 214 * s, y - 74 * s];

/* ---------------- the goat ---------------- */
export type GoatMood = 'calm' | 'yawn' | 'sad' | 'happy' | 'shock' | 'shout';
export const Goat: React.FC<{t: number; x: number; y: number; s: number; mood?: GoatMood; flip?: boolean; walk?: number; look?: number; seed?: number}> = ({
  t,
  x,
  y,
  s,
  mood = 'calm',
  flip,
  walk = 0,
  look = 0,
  seed = 0,
}) => {
  const b = blink(t, seed + 2),
    leg = (i: number) => (walk ? Math.sin(t * 9 * walk + i * Math.PI) * 14 : 0),
    yawn = mood === 'yawn' ? 1 : 0,
    shut = mood === 'happy' || yawn ? 1 : b;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={2} rx={66} ry={9} fill="#6a3a6a" opacity={0.25} stroke="none" />
      {[-40, -22, 26, 44].map((lx, i) => (
        <g key={i} transform={`rotate(${leg(i)} ${lx} -46)`}>
          <path d={`M${lx - 5} -48L${lx - 5} -6L${lx + 5} -6L${lx + 5} -48Z`} fill={i % 2 ? '#e8dccb' : '#f6eee2'} />
          <rect x={lx - 6} y={-8} width={12} height={8} rx={2} fill="#4a3428" />
        </g>
      ))}
      <path d={`M-52 -60Q-66 -${70 + sn(t, 0.6) * 4} -72 -${84 + sn(t, 0.6) * 6}`} fill="none" strokeWidth={6} />
      <ellipse cx={0} cy={-66} rx={58} ry={30} fill="url(#dGoat)" />
      <path d="M-30 -86Q-6 -96 8 -78Q-4 -62 -30 -70Z" fill="#c8864a" strokeWidth={0} />
      <g transform={`translate(52 -84) rotate(${-10 + look * 10 + sn(t, 2.3, seed) * 4})`}>
        <path d="M-6 -24Q-14 -48 -30 -50Q-14 -40 -12 -22Z" fill="#a08a6a" />
        <path d="M4 -24Q0 -50 -14 -56Q-2 -40 -4 -22Z" fill="#b89a72" />
        <path d="M-14 -10Q-38 -14 -40 0Q-30 6 -12 0Z" fill="#f0e2cc" />
        <path d="M-16 -18Q-10 -30 10 -28Q34 -24 40 0Q42 16 30 22Q14 26 0 16Q-18 6 -16 -18Z" fill="url(#dGoat)" />
        <path d="M24 20Q26 40 18 46Q14 32 14 22Z" fill="#e8dccb" />
        <Eye x={10} y={-8} r={8} ry={9} lx={0.4 + look * 0.4} ly={mood === 'sad' ? 0.6 : 0} skin="#f6eee2" closed={shut} happy={mood === 'happy'} line={INK} pc="#3a2418" p={0.52} brow={mood === 'sad' ? [0.4, -16, 0] : mood === 'shout' ? [0.4, 18, 0] : null} bc={INK} />
        <ellipse cx={36} cy={2} rx={3} ry={2.5} fill={INK} stroke="none" />
        {mood === 'shout' || yawn ? (
          <ellipse cx={30} cy={14} rx={7} ry={yawn ? 10 : 7 + sn(t, 0.25) * 2} fill="#7a2030" strokeWidth={2.5} />
        ) : mood === 'sad' ? (
          <path d="M22 16Q30 10 38 16" fill="none" strokeWidth={2.5} />
        ) : (
          <path d="M22 12Q30 18 38 12" fill="none" strokeWidth={2.5} />
        )}
      </g>
    </g>
  );
};

/* ---------------- the phone, and a frame that shows a picture ---------------- */
/** a phone held sideways; children are drawn on a 1920 x 1080 screen and shrunk into it. x,y = centre, w = width */
export const Phone: React.FC<{id: string; x: number; y: number; w: number; a?: number; children: any; flash?: number; glint?: number; o?: number}> = ({
  id,
  x,
  y,
  w,
  a = 0,
  children,
  flash = 0,
  glint = -1,
  o = 1,
}) => {
  const h = w * 0.5,
    sw = w * 0.9,
    sh = sw * (1080 / 1920),
    k = sw / 1920;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <rect x={-w / 2 + 8} y={-h / 2 + 14} width={w} height={h} rx={h * 0.16} fill="#5a2a5a" opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.16} fill="url(#dPhone)" stroke={INK} strokeWidth={Math.max(2, w * 0.004)} />
      <rect x={-w / 2 + w * 0.006} y={-h / 2 + w * 0.006} width={w - w * 0.012} height={h - w * 0.012} rx={h * 0.15} fill="none" stroke="#a898d0" strokeWidth={w * 0.004} opacity={0.7} />
      <clipPath id={'ph' + id}>
        <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={w * 0.015} />
      </clipPath>
      <g clipPath={`url(#ph${id})`}>
        <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#fff6e6" />
        <g transform={`translate(${-sw / 2} ${-sh / 2}) scale(${k})`}>{children}</g>
        {glint >= 0 && glint <= 1 && (
          <path
            d={`M${-sw / 2 + glint * sw * 1.6 - sw * 0.4} ${-sh / 2}l${sw * 0.12} 0l${-sw * 0.3} ${sh}l${-sw * 0.12} 0Z`}
            fill="#fff"
            opacity={0.35}
          />
        )}
        {flash > 0 && <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} fill="#fff" opacity={flash} />}
      </g>
      <circle cx={w / 2 - w * 0.025} cy={0} r={w * 0.008} fill="#151020" />
    </g>
  );
};
/** a picture shown as a white-edged print, children on a 1920 x 1080 sheet */
export const Print: React.FC<{id: string; x: number; y: number; w: number; a?: number; children: any; o?: number; edge?: number; c?: string}> = ({
  id,
  x,
  y,
  w,
  a = 0,
  children,
  o = 1,
  edge = 0.035,
  c = '#fffdf6',
}) => {
  const h = w * (1080 / 1920),
    e = w * edge;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <rect x={-w / 2 - e + 6} y={-h / 2 - e + 12} width={w + 2 * e} height={h + 2 * e} rx={6} fill="#5a2a5a" opacity={0.22} />
      <rect x={-w / 2 - e} y={-h / 2 - e} width={w + 2 * e} height={h + 2 * e} rx={6} fill={c} stroke={INK} strokeWidth={2} />
      <clipPath id={'pr' + id}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} />
      </clipPath>
      <g clipPath={`url(#pr${id})`}>
        <g transform={`translate(${-w / 2} ${-h / 2}) scale(${w / 1920})`}>{children}</g>
      </g>
    </g>
  );
};

/* ---------------- what the photos show ---------------- */
/** the lake as Kabir's photo: the painting, moving light on the water, the boat and whatever else */
export const LakePhoto: React.FC<{t: number; bx?: number; by?: number; bs?: number; still?: boolean; children?: any; boat?: boolean; zoom?: number; zx?: number; zy?: number; row?: number; wake?: number; glow?: number; brave?: number}> = ({
  t,
  bx = 960,
  by = 760,
  bs = 0.6,
  still,
  children,
  boat = true,
  zoom = 1,
  zx = 960,
  zy = 540,
  row = 0.4,
  wake = 0,
  glow = 0.6,
  brave = 0,
}) => (
  <g transform={`translate(${zx} ${zy}) scale(${zoom}) translate(${-zx} ${-zy})`}>
    <Pic id="lake" x={-96} y={-54} w={2112} />
    <Glints t={still ? 0 : t} y0={600} y1={1060} />
    {boat && <Boat t={t} x={bx} y={by} s={bs} still={still} row={row} wake={wake} glow={glow} brave={brave} />}
    {children}
  </g>
);
/** sparkles of sun on the water */
export const Glints: React.FC<{t: number; y0: number; y1: number; x0?: number; x1?: number; n?: number; seed?: number; c?: string; o?: number}> = ({
  t,
  y0,
  y1,
  x0 = 0,
  x1 = 1920,
  n = 46,
  seed = 0,
  c = '#fff6d0',
  o = 0.85,
}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = rnd(i * 2.1 + seed),
        life = Math.max(0, sn(t, 1.6 + rnd(i) * 1.8, rnd(i * 5 + seed))),
        w = (10 + 50 * q) * life;
      return (
        <ellipse
          key={i}
          cx={mix(x0, x1, rnd(i * 7.3 + seed)) + sn(t, 4, rnd(i)) * 14}
          cy={mix(y0, y1, q * q)}
          rx={w}
          ry={1.2 + 3 * q}
          fill={c}
          opacity={o * life}
        />
      );
    })}
  </g>
);

/* ---------------- the far lamp that balances the boat ---------------- */
export const Lamp: React.FC<{t: number; x: number; y: number; s: number; on: number}> = ({t, x, y, s, on}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <Glow x={0} y={-62} r={90 + 40 * on + 6 * sn(t, 0.9)} c="#fff2a8" o={on} />}
    {on > 0 &&
      [...Array(8)].map((_, i) => (
        <path
          key={i}
          d={`M0 -62L${Math.cos((i * Math.PI) / 4 + t * 0.3) * (60 + 30 * on)} ${-62 + Math.sin((i * Math.PI) / 4 + t * 0.3) * (60 + 30 * on)}`}
          stroke="#fffbe0"
          strokeWidth={3}
          opacity={on * 0.7}
          strokeLinecap="round"
        />
      ))}
    <g stroke={INK} strokeWidth={2.5} strokeLinejoin="round">
      <rect x={-3} y={-48} width={6} height={48} fill="url(#dGold)" />
      <path d="M-10 -48H10L12 -76H-12Z" fill={on > 0.2 ? 'url(#dLamp)' : '#e8d8b0'} />
      <path d="M-14 -76H14L0 -88Z" fill="url(#dGold)" />
    </g>
  </g>
);

/* ---------------- guides drawn with light ---------------- */
/** the lines of thirds on a 1920 x 1080 picture; p = how far they are drawn, hot = which crossing glows */
export const Thirds: React.FC<{t: number; p: number; q?: number; hot?: number; o?: number; c?: string}> = ({t, p, q = p, hot = -1, o = 1, c = '#fff4c0'}) => {
  const L = (x1: number, y1: number, x2: number, y2: number, k: number, i: number) => (
    <g key={i}>
      <path d={`M${x1} ${y1}L${mix(x1, x2, k)} ${mix(y1, y2, k)}`} stroke="#ffb020" strokeWidth={14} strokeLinecap="round" opacity={0.35} />
      <path d={`M${x1} ${y1}L${mix(x1, x2, k)} ${mix(y1, y2, k)}`} stroke={c} strokeWidth={5} strokeLinecap="round" />
      {k > 0 && k < 1 && <Glow x={mix(x1, x2, k)} y={mix(y1, y2, k)} r={50} c="#fff6c0" />}
    </g>
  );
  const pts: P[] = [
    [640, 360],
    [1280, 360],
    [640, 720],
    [1280, 720],
  ];
  return (
    <g opacity={o}>
      {L(640, 0, 640, 1080, pr(p, 0, 0.6, eio), 0)}
      {L(1280, 0, 1280, 1080, pr(p, 0.25, 1, eio), 1)}
      {L(0, 360, 1920, 360, pr(q, 0, 0.6, eio), 2)}
      {L(0, 720, 1920, 720, pr(q, 0.25, 1, eio), 3)}
      {hot >= 0 && (
        <g>
          <Glow x={pts[hot][0]} y={pts[hot][1]} r={110 + 10 * sn(t, 0.8)} c="#fff2a0" />
          <circle cx={pts[hot][0]} cy={pts[hot][1]} r={22} fill="none" stroke="#fff" strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

/** corner marks, as on an id photo */
export const Corners: React.FC<{x: number; y: number; w: number; h: number; c?: string; s?: number; o?: number}> = ({x, y, w, h, c = '#fff', s = 6, o = 1}) => {
  const l = Math.min(w, h) * 0.18;
  return (
    <g stroke={c} strokeWidth={s} fill="none" strokeLinecap="round" opacity={o}>
      <path d={`M${x} ${y + l}V${y}H${x + l}M${x + w - l} ${y}H${x + w}V${y + l}M${x + w} ${y + h - l}V${y + h}H${x + w - l}M${x + l} ${y + h}H${x}V${y + h - l}`} />
      <path d={`M${x + w / 2 - 20} ${y + h / 2}h40M${x + w / 2} ${y + h / 2 - 20}v40`} strokeWidth={s * 0.6} />
    </g>
  );
};

/* ---------------- noise: everything shouting at once ---------------- */
export const Shout: React.FC<{t: number; x: number; y: number; s: number; a?: number; on: number; seed?: number; c?: string}> = ({t, x, y, s, a = 0, on, seed = 0, c = '#ffffff'}) => {
  if (on <= 0) return null;
  const j = Math.sin(t * 40 + seed * 7) * 3;
  return (
    <g transform={`translate(${x + j} ${y}) rotate(${a}) scale(${s * on})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <path d="M0 -14L46 -34L46 34L0 14Z" fill={ROSE} />
      <rect x={-18} y={-16} width={20} height={32} rx={5} fill="#ffd85a" />
      {[0, 1, 2].map((i) => {
        const q = (t * 2.2 + i / 3 + seed) % 1;
        return <path key={i} d={`M${60 + q * 70} ${-30 - q * 20}Q${78 + q * 90} 0 ${60 + q * 70} ${30 + q * 20}`} fill="none" stroke={c} strokeWidth={7 * (1 - q) + 1} opacity={1 - q} />;
      })}
    </g>
  );
};

/** a passport page: the boat's id photo */
export const Passport: React.FC<{t: number; x: number; y: number; s: number; a?: number; stamp: number; children: any}> = ({t, x, y, s, a = 0, stamp, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <rect x={-412} y={-262} width={840} height={540} rx={26} fill="#5a2a5a" opacity={0.22} />
    <rect x={-420} y={-270} width={840} height={540} rx={26} fill="#1f4a7a" stroke={INK} strokeWidth={4} />
    <rect x={-400} y={-250} width={800} height={500} rx={16} fill="url(#dCard)" stroke={INK} strokeWidth={3} />
    {[...Array(9)].map((_, i) => (
      <path key={i} d={`M-400 ${-200 + i * 52}Q0 ${-180 + i * 52 + sn(i, 4) * 10} 400 ${-200 + i * 52}`} stroke="#d8e4f0" strokeWidth={2} fill="none" />
    ))}
    <rect x={-360} y={-200} width={300} height={380} rx={6} fill="#fff" stroke={INK} strokeWidth={3} />
    <clipPath id="ppPhoto">
      <rect x={-350} y={-190} width={280} height={360} />
    </clipPath>
    <g clipPath="url(#ppPhoto)">{children}</g>
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={-20} y={-170 + i * 64} width={i % 2 ? 260 : 340} height={18} rx={9} fill="#c9d6e4" />
    ))}
    <text x={-20} y={-196} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#1f4a7a">
      BOAT
    </text>
    {stamp > 0 && (
      <g transform={`translate(230 140) rotate(-14) scale(${mix(2.4, 1, stamp)})`} opacity={cl(stamp * 2) * 0.85}>
        <ellipse rx={132} ry={74} fill="none" stroke="#d83a5a" strokeWidth={9} />
        <ellipse rx={112} ry={56} fill="none" stroke="#d83a5a" strokeWidth={3} />
        <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#d83a5a">
          BORING
        </text>
      </g>
    )}
  </g>
);

/** a big friendly eye that runs along a path */
export const EyeBall: React.FC<{t: number; x: number; y: number; r: number; lx?: number; squash?: number; legs?: number; a?: number}> = ({t, x, y, r, lx = 0.6, squash = 0, legs = 0, a = 0}) => {
  const b = blink(t, 1.3);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={4} strokeLinecap="round">
      {legs > 0 &&
        [-1, 1].map((d) => {
          const ph = Math.sin(t * 16 + (d > 0 ? Math.PI : 0)) * 0.6;
          return <path key={d} d={`M${d * r * 0.3} ${r * 0.8}L${d * r * 0.3 + Math.sin(ph) * r * 0.6} ${r * 1.5}l${r * 0.25} 0`} fill="none" strokeWidth={6} />;
        })}
      <g transform={`scale(${1 + squash * 0.25} ${1 - squash * 0.25})`}>
        <Glow x={0} y={0} r={r * 2} c="#fff6c0" o={0.7} />
        <ellipse rx={r} ry={r * 0.95} fill="#fffdf6" />
        {b < 0.6 ? (
          <g>
            <circle cx={lx * r * 0.42} cy={0} r={r * 0.5} fill={TURQ} />
            <circle cx={lx * r * 0.42} cy={0} r={r * 0.27} fill="#1a1430" stroke="none" />
            <circle cx={lx * r * 0.42 + r * 0.14} cy={-r * 0.15} r={r * 0.1} fill="#fff" stroke="none" />
          </g>
        ) : (
          <path d={`M${-r * 0.8} 0Q0 ${r * 0.4} ${r * 0.8} 0`} fill="none" strokeWidth={5} />
        )}
        <path d={`M${-r * 0.9} ${-r * 0.5}Q0 ${-r * 1.15} ${r * 0.9} ${-r * 0.5}`} fill="none" strokeWidth={5} />
      </g>
    </g>
  );
};

/** our own simple drawing after "There Comes Papa": a mother with a child on her arm, both looking left, towards a door full of light. Drawn in a box w x h at 0,0 */
export const Homage: React.FC<{t: number; w: number; h: number; look?: number}> = ({t, w, h, look = 1}) => {
  const k = w / 260,
    hk = h / 345;
  return (
    <g>
      <defs>
        <linearGradient id="hmWall" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#f4d8a0" />
          <stop offset=".45" stopColor="#c8925e" />
          <stop offset="1" stopColor="#8a5a3c" />
        </linearGradient>
        <linearGradient id="hmSari" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#e04a6a" />
          <stop offset=".55" stopColor="#a82a52" />
          <stop offset="1" stopColor="#6a1a40" />
        </linearGradient>
        <linearGradient id="hmSkin" x1="0" x2="1">
          <stop offset="0" stopColor="#f0be90" />
          <stop offset="1" stopColor="#c08458" />
        </linearGradient>
      </defs>
      <g transform={`scale(${k} ${hk})`}>
        <rect width={260} height={345} fill="url(#hmWall)" />
        {/* the doorway on the left, full of light: where someone is coming from */}
        <rect x={0} y={20} width={46} height={300} fill="#fff6d8" />
        <rect x={40} y={14} width={12} height={306} fill="#7a4a2a" />
        <path d={`M46 40L190 110L190 330L46 330Z`} fill="#fff2c0" opacity={0.22 + 0.06 * sn(t, 2.5)} />
        <rect x={0} y={300} width={260} height={45} fill="#9a6a42" />
        <rect x={0} y={300} width={260} height={6} fill="#c89a6a" />
        {/* a curtain on the right */}
        <path d="M222 0Q236 120 214 345H260V0Z" fill="#3a6a5a" />
        <path d="M232 0Q244 140 228 345" stroke="#5a8a7a" strokeWidth={4} fill="none" />
      </g>
      <g transform={`scale(${k} ${hk})`} stroke="#3a1a10" strokeWidth={1.4} strokeLinejoin="round" strokeLinecap="round">
        {/* mother's saree, falling to the floor */}
        <path d="M116 112Q98 150 100 200L86 318Q140 328 200 318L184 200Q186 140 168 112Z" fill="url(#hmSari)" />
        <path d="M100 312Q140 322 196 312" stroke="#f2c040" strokeWidth={6} fill="none" />
        <path d="M158 108Q192 150 186 214Q180 270 198 316" stroke="#f2c040" strokeWidth={5} fill="none" />
        {/* blouse and the pallu over her shoulder */}
        <path d="M118 106Q142 96 166 108L168 140Q142 132 116 142Z" fill="#2f8a6a" />
        <path d="M150 104Q178 106 178 140L176 200Q170 160 156 140Z" fill="#c0365e" />
        {/* neck and head, in profile towards the left */}
        <path d="M128 80L128 106L148 106L146 82Z" fill="url(#hmSkin)" />
        <g transform={`rotate(${-5 * look} 140 64)`}>
          <path d="M150 40Q126 34 120 54Q118 60 114 66L120 68Q118 74 122 78Q124 86 136 86Q150 86 156 72Q162 52 150 40Z" fill="url(#hmSkin)" />
          <path d="M120 54Q124 30 148 32Q170 36 168 62Q166 78 156 84Q160 62 150 50Q138 44 120 54Z" fill="#241210" />
          <circle cx={172} cy={64} r={12} fill="#241210" />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={172 + Math.cos(i * 1.3) * 12} cy={64 + Math.sin(i * 1.3) * 12} r={2.6} fill="#fffaf0" strokeWidth={0.6} />
          ))}
          <path d="M124 58q4 -3 8 0" fill="none" strokeWidth={1.4} />
          <circle cx={127} cy={61} r={1.6} fill="#241210" stroke="none" />
          <path d="M119 74q4 2 8 0" fill="none" stroke="#a03a3a" strokeWidth={1.8} />
          <circle cx={134} cy={48} r={1.6} fill="#d02a2a" stroke="none" />
          <circle cx={148} cy={74} r={2.4} fill="#f2c040" strokeWidth={0.6} />
        </g>
        {/* the child on her arm */}
        <path d="M96 150Q84 162 90 200L134 202Q140 168 124 150Z" fill="#fff4dc" />
        <path d="M92 196L86 226L100 228L108 200Z" fill="url(#hmSkin)" />
        <g transform={`rotate(${-8 * look} 108 130)`}>
          <path d="M120 116Q98 112 92 128Q90 132 88 136L93 138Q92 144 98 146Q112 150 120 140Q128 128 120 116Z" fill="url(#hmSkin)" />
          <path d="M92 126Q96 108 116 110Q130 114 126 132Q120 120 106 120Q98 122 92 126Z" fill="#241210" />
          <circle cx={97} cy={130} r={1.5} fill="#241210" stroke="none" />
          <path d="M92 140q3 1 6 0" fill="none" stroke="#a03a3a" strokeWidth={1.4} />
        </g>
        {/* the child's arm reaching left, her arm holding the child */}
        <path d={`M98 166Q78 ${160 - look * 6} ${62 - look * 4} ${150 - look * 8}`} fill="none" stroke="#f0be90" strokeWidth={8} />
        <path d={`M98 166Q78 ${160 - look * 6} ${62 - look * 4} ${150 - look * 8}`} fill="none" strokeWidth={1} />
        <path d="M136 186Q120 204 96 200" fill="none" stroke="#e0a878" strokeWidth={10} />
        <path d="M136 186Q120 204 96 200" fill="none" strokeWidth={1} />
        <circle cx={120} cy={199} r={2.4} fill="#f2c040" strokeWidth={0.6} />
      </g>
    </g>
  );
};

/** a small paper tag hanging under a frame */
export const Plaque: React.FC<{x: number; y: number; s: number; a?: number; lines: string[]}> = ({x, y, s, a = 0, lines}) => {
  const w = Math.max(...lines.map((l) => l.length)) * s * 0.56 + s * 1.4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <rect x={-w / 2 + 4} y={8} width={w} height={lines.length * s * 1.3 + s * 0.7} rx={8} fill="#5a2a5a" opacity={0.2} />
      <rect x={-w / 2} y={0} width={w} height={lines.length * s * 1.3 + s * 0.7} rx={8} fill="#fffaf0" stroke={INK} strokeWidth={3} />
      {lines.map((l, i) => (
        <text key={i} x={0} y={s * 1.25 + i * s * 1.3} textAnchor="middle" fontFamily={fontFamily} fontWeight={i ? 600 : 800} fontSize={i ? s * 0.82 : s} fill={NAVY}>
          {l}
        </text>
      ))}
    </g>
  );
};

/** a music staff with notes and a long rest */
export const Staff: React.FC<{t: number; x: number; y: number; w: number; p: number; rest: number}> = ({t, x, y, w, p, rest}) => (
  <g transform={`translate(${x} ${y})`} opacity={p}>
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M0 ${i * 22}L${w * pr(p, 0, 1)} ${i * 22 + sn(t, 4, i * 0.1) * 2}`} stroke="#fffaf0" strokeWidth={3.5} opacity={0.9} strokeLinecap="round" />
    ))}
    {[
      [80, 66],
      [170, 44],
      [250, 22],
      [330, 55],
    ].map(([nx, ny], i) => {
      const k = popIn(p * 10, 2 + i * 1.2),
        bounce = Math.abs(sn(t, 0.9, i * 0.25)) * 8;
      return (
        <g key={i} transform={`translate(${nx} ${ny - bounce}) scale(${k})`} stroke={INK} strokeWidth={2.5}>
          <ellipse rx={16} ry={11} transform="rotate(-20)" fill={PLUM} />
          <path d="M14 -4L14 -76" strokeWidth={5} stroke={PLUM} />
          <path d="M14 -76Q34 -60 30 -40" fill="none" stroke={PLUM} strokeWidth={5} />
        </g>
      );
    })}
    {rest > 0 && (
      <g transform={`translate(${w * 0.68} 44) scale(${rest})`}>
        <rect x={-120} y={-14} width={240} height={30} rx={6} fill="#fffaf0" stroke={INK} strokeWidth={3} />
        <Glow x={0} y={0} r={150} c="#fff6c8" o={0.6} />
      </g>
    )}
  </g>
);

/** a bright frame that grows out of Nani's fingers */
export const LightFrame: React.FC<{x: number; y: number; w: number; h: number; o?: number; s?: number}> = ({x, y, w, h, o = 1, s = 10}) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill="none" stroke="#ffb020" strokeWidth={s * 3} opacity={0.3} />
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill="none" stroke="#fff8d8" strokeWidth={s} />
  </g>
);

/** gentle sun rays from a point */
export const Shafts: React.FC<{t: number; x: number; y: number; o?: number; n?: number; r?: number; a?: number}> = ({t, x, y, o = 0.25, n = 9, r = 2200, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 20) * 3})`} style={{mixBlendMode: 'screen'}} opacity={o}>
    {[...Array(n)].map((_, i) => {
      const g = ((i / n) * 160 + 10 + rnd(i) * 8) * (Math.PI / 180),
        d = 0.035 + 0.03 * rnd(i * 3);
      return <polygon key={i} points={`0,0 ${Math.cos(g - d) * r},${Math.sin(g - d) * r} ${Math.cos(g + d) * r},${Math.sin(g + d) * r}`} fill="#fff2c8" opacity={0.5 + 0.5 * Math.abs(sn(t, 5 + i, rnd(i)))} />;
    })}
  </g>
);

/** birds far away, a few strokes each */
export const Birds: React.FC<{t: number; x: number; y: number; n?: number; s?: number; v?: number; seed?: number}> = ({t, x, y, n = 5, s = 1, v = 40, seed = 0}) => (
  <g stroke="#7a4a5a" strokeWidth={3} fill="none" strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const f = Math.sin(t * 7 + i * 1.7) * 6;
      const bx = x + i * 46 * s + t * v + rnd(i + seed) * 30,
        by = y + rnd(i * 3 + seed) * 60 * s + sn(t, 3, i * 0.2) * 6;
      return <path key={i} d={`M${bx - 12 * s} ${by + f * 0.3 * s}Q${bx - 5 * s} ${by - f * s} ${bx} ${by}Q${bx + 5 * s} ${by - f * s} ${bx + 12 * s} ${by + f * 0.3 * s}`} />;
    })}
  </g>
);

/** a big word with a white edge */
export const Word: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string; spread?: number}> = ({
  t,
  a,
  b = 1e9,
  x,
  y,
  s = 110,
  c = PLUM,
  r = 0,
  children,
  spread = 0,
}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back),
    out = pr(t, b - 0.25, b, ei);
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 4}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p * (1 - out)})`}>
      <text
        textAnchor="middle"
        y={s * 0.35}
        fontFamily={fontFamily}
        fontWeight={800}
        fontSize={s}
        fill={c}
        stroke="#fffaf0"
        strokeWidth={s * 0.2}
        strokeLinejoin="round"
        paintOrder="stroke"
        letterSpacing={spread}
      >
        {children}
      </text>
    </g>
  );
};
export {eo, eio, ei};
