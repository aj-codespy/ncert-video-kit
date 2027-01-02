// The cast, props and sets of "Why Does a Bell Make Your Mouth Water?". People and places are painted (pictures.json); every prop is drawn here.
import React from 'react';
import {Glow, Pic, Place, Txt, back, blink, cl, ei, eo, fontFamily, hOf, makePeople, mix, pr, rnd, sn, type P, type Person, type View} from '@kit';

export const INK = '#3a1a08'; // the warm dark outline of the paintings
export const NAVY = '#14284a';
const meher = {skin: '#d28a5c', brow: '#1d1416', size: 2.05, lips: '#8a3030'};
const PEOPLE = {
  meher_ring: {face: [440, 236, 46], ...meher},
  meher_laugh: {face: [418, 214, 48], ...meher, tilt: -8},
  meher_flute: {face: [398, 226, 46], ...meher},
  meher_phone: {face: [482, 240, 54], ...meher},
} satisfies Record<string, Person>;
export type MId = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<MId, Person>, 'meher_ring');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ---- Meher: the painted girl, with breath and a soft shadow; h = her height on screen ---- */
export const Meher: React.FC<{t: number; id: MId; x: number; y: number; h: number; mood?: any; lx?: number; ly?: number; flip?: boolean; a?: number; shut?: number; blush?: number; hop?: number}> = ({
  t, id, x, y, h, mood = 'calm', lx = 0, ly = 0, flip, a = 0, shut = 0, blush = 0, hop = 0,
}) => {
  const [fx, fy] = at(id, x, y - hop, h, PEOPLE[id].face[0], PEOPLE[id].face[1], flip),
    k = h / 1921;
  return (
    <g>
      <ellipse cx={x} cy={y + 4} rx={h * 0.17 * (1 - hop / 400)} ry={h * 0.022} fill="#7a3a10" opacity={0.28} />
      <g transform={`rotate(${a + sn(t, 3.3, x / 700) * 0.6} ${x} ${y})`}>
        <Kid t={t} id={id} x={x} y={y - hop} gh={h} mood={mood} lx={lx} ly={ly} flip={flip} shut={shut} seed={x / 300} />
        {blush > 0 &&
          [-1, 1].map((d) => <ellipse key={d} cx={fx + d * 96 * k} cy={fy + 60 * k} rx={34 * k} ry={18 * k} fill="#ff5a5a" opacity={0.55 * blush} />)}
      </g>
    </g>
  );
};
/** the point of Meher's picture px,py on screen (her hand, her lip) */
export const mAt = (id: MId, x: number, y: number, h: number, px: number, py: number, flip = false): P => at(id, x, y, h, px, py, flip);
export const HAND = {ring: [936, 236] as P, point: [1162, 200] as P, phone: [120, 488] as P, lipRing: [470, 318] as P, lipPhone: [470, 332] as P, cheek: [600, 300] as P};

/* ---- Toffee: painted, with his eyes drawn here. Same scale as Meher: h is Meher's height ---- */
const DOG = {
  toffee_sit: {mouth: [78, 238] as P, nose: [46, 140] as P, cheek: [190, 230] as P},
  toffee_tilt: {mouth: [276, 336] as P, nose: [268, 245] as P, cheek: [330, 300] as P},
  toffee_turn: {mouth: [915, 278] as P, nose: [960, 190] as P, cheek: [820, 250] as P},
};
export type DId = keyof typeof DOG;
/* the picture leaves the eyes out: [x, y, lean of the head, how far the lid is down]. Side-on he shows one */
const DOGEYES: Record<DId, [number, number, number, number][]> = {
  toffee_sit: [[170, 118, 12, 0.34]],
  toffee_tilt: [[180, 160, -13, 0.12], [312, 128, -13, 0.12]],
  toffee_turn: [[834, 154, -10, 0.34]],
};
const DogEye: React.FC<{id: DId; x: number; y: number; r: number; lid: number}> = ({id, x, y, r, lid}) => {
  const ly = -21 + 42 * lid, // the edge of the upper lid
    w = 19 * Math.sqrt(Math.max(0, 1 - (ly / 21) ** 2)) + 4,
    look = id === 'toffee_tilt' ? 0 : id === 'toffee_sit' ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinecap="round">
      <clipPath id={`dogeye${id}${x}`}>
        <rect x={-30} y={ly} width={60} height={60} />
      </clipPath>
      {lid < 0.95 && (
        <g clipPath={`url(#dogeye${id}${x})`}>
          <ellipse rx={19} ry={21} fill="#2a140c" />
          <ellipse cx={look * 3} cy={4} rx={13} ry={14} fill="#7a4220" />
          <ellipse cx={look * 4} cy={3} rx={9} ry={10} fill="#1a0c08" />
          <circle cx={look * 4 - 5} cy={Math.max(-7, ly + 8)} r={5} fill="#fff" />
        </g>
      )}
      <path d={`M${-w} ${ly + 3}Q0 ${ly - 7 + 14 * lid} ${w} ${ly + 3}`} stroke="#4a2412" strokeWidth={6} fill="none" />
    </g>
  );
};
const dimOf = (id: string): [number, number] => [wOf(id), hOf(id, wOf(id))];
function wOf(id: string) {
  return {toffee_sit: 928, toffee_tilt: 691, toffee_turn: 1004}[id as DId] ?? 1000;
}
/** where a point of Toffee's picture lands on screen */
export const dAt = (id: DId, x: number, y: number, h: number, px: number, py: number, flip = false): P => {
  const [W, H] = dimOf(id),
    k = h / 1921;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
export const mouthOf = (id: DId, x: number, y: number, h: number, flip = false) => dAt(id, x, y, h, DOG[id].mouth[0], DOG[id].mouth[1], flip);
export const cheekOf = (id: DId, x: number, y: number, h: number, flip = false) => dAt(id, x, y, h, DOG[id].cheek[0], DOG[id].cheek[1], flip);
export const Toffee: React.FC<{t: number; id: DId; x: number; y: number; h: number; flip?: boolean; a?: number; sq?: number; o?: number; glow?: number}> = ({t, id, x, y, h, flip, a = 0, sq = 0, o = 1, glow = 0}) => {
  const [W, H] = dimOf(id),
    k = h / 1921,
    br = sn(t, 2.6, x / 900) * 0.006;
  if (o <= 0) return null;
  const [cx, cy] = cheekOf(id, x, y, h, flip);
  return (
    <g opacity={o}>
      <ellipse cx={x} cy={y + 2} rx={W * k * 0.46} ry={h * 0.024} fill="#7a3a10" opacity={0.3} />
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.06)} ${k * (1 + br - sq * 0.06)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {DOGEYES[id].map(([ex, ey, r, lid]) => (
          <DogEye key={ex} id={id} x={ex} y={ey} r={r} lid={mix(lid, 1, blink(t, 0.3))} />
        ))}
      </g>
      {glow > 0 && (
        <g opacity={glow}>
          <Glow x={cx} y={cy} r={h * 0.09} c="#ffd76a" />
        </g>
      )}
    </g>
  );
};

/** colours that shade everything round; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pBrass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#8a5412" />
      <stop offset=".22" stopColor="#e7a93a" />
      <stop offset=".4" stopColor="#fff0b0" />
      <stop offset=".6" stopColor="#f0b43e" />
      <stop offset="1" stopColor="#7a4610" />
    </linearGradient>
    <linearGradient id="pBrassV" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe9a0" />
      <stop offset=".5" stopColor="#e0a030" />
      <stop offset="1" stopColor="#8d5712" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#5a2a0e" />
      <stop offset=".4" stopColor="#b0662a" />
      <stop offset=".6" stopColor="#c97a38" />
      <stop offset="1" stopColor="#5a2a0e" />
    </linearGradient>
    <linearGradient id="pBowl" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#14306e" />
      <stop offset=".3" stopColor="#3a6ad8" />
      <stop offset=".45" stopColor="#8fb4ff" />
      <stop offset=".62" stopColor="#2f5cc4" />
      <stop offset="1" stopColor="#102660" />
    </linearGradient>
    <radialGradient id="pDrop" cx=".38" cy=".62" r=".7">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#bfeaff" />
      <stop offset="1" stopColor="#5fb4e8" />
    </radialGradient>
    <radialGradient id="pKib" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#e7a25a" />
      <stop offset="1" stopColor="#7a3c12" />
    </radialGradient>
    <linearGradient id="pCard" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#fff1d6" />
    </linearGradient>
    <linearGradient id="pCoral" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff9c84" />
      <stop offset=".4" stopColor="#ef6a55" />
      <stop offset="1" stopColor="#b33a2a" />
    </linearGradient>
    <linearGradient id="pRoyal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5d8cf0" />
      <stop offset="1" stopColor="#1d3f9c" />
    </linearGradient>
    <linearGradient id="pBamboo" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe7a8" />
      <stop offset=".45" stopColor="#d9a24c" />
      <stop offset="1" stopColor="#8a5a1c" />
    </linearGradient>
    <linearGradient id="pGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".55" />
      <stop offset=".3" stopColor="#e8f8ff" stopOpacity=".25" />
      <stop offset="1" stopColor="#bfe4f5" stopOpacity=".5" />
    </linearGradient>
    <linearGradient id="pSaliva" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#5fc0f0" />
      <stop offset=".4" stopColor="#bdf0ff" />
      <stop offset="1" stopColor="#3a9ad8" />
    </linearGradient>
    <radialGradient id="pGold" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#fff6c0" />
      <stop offset=".5" stopColor="#f2c14a" />
      <stop offset="1" stopColor="#9a6312" />
    </radialGradient>
  </defs>
);

/* ---- the brass bell: one design for the whole film. Origin = middle of the rim; s = 1 is 150 px tall ---- */
export const Bell: React.FC<{t: number; x: number; y: number; s?: number; a?: number; ring?: number; shadow?: boolean; sad?: boolean; halo?: number}> = ({t, x, y, s = 1, a = 0, ring = 0, shadow, sad, halo = 0}) => {
  const cl2 = ring > 0 ? Math.sin(t * 34) * 9 * ring : 0;
  return (
    <g>
      {halo > 0 && (
        <g opacity={halo}>
          <Glow x={x} y={y - 70 * s} r={190 * s * (1 + 0.05 * sn(t, 0.9))} c="#ffe48a" />
          {[...Array(10)].map((_, i) => (
            <rect key={i} x={x - 4 * s} y={y - 70 * s - 160 * s} width={8 * s} height={46 * s * (0.8 + 0.3 * Math.abs(sn(t, 1.3, i / 7)))} rx={4 * s} fill="#fff3b8" transform={`rotate(${i * 36 + t * 8} ${x} ${y - 70 * s})`} />
          ))}
        </g>
      )}
      {shadow && <ellipse cx={x + 10 * s} cy={y + 3 * s} rx={60 * s} ry={9 * s} fill="#5a2a0e" opacity={0.35} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3.2} strokeLinejoin="round">
        {/* clapper, swinging the other way */}
        <g transform={`rotate(${-a * 0.8 + cl2})`}>
          <path d="M0 -40V2" stroke={INK} strokeWidth={4} />
          <circle cy={6} r={10} fill="url(#pBrassV)" />
        </g>
        <path d="M-54 0Q-48 -14 -41 -24Q-36 -76 0 -82Q36 -76 41 -24Q48 -14 54 0Z" fill="url(#pBrass)" />
        <ellipse cy={0} rx={54} ry={9} fill="#7a4610" />
        <ellipse cy={-2} rx={54} ry={7} fill="none" stroke="#ffe08a" strokeWidth={2.4} />
        <path d="M-40 -26Q0 -18 40 -26" fill="none" stroke="#9a5f16" strokeWidth={2.4} />
        <path d="M-28 -66Q-34 -40 -30 -14" fill="none" stroke="#fff8d8" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
        <rect x={-15} y={-92} width={30} height={14} rx={6} fill="url(#pBrass)" />
        <path d="M-10 -92L-12 -128Q-12 -136 0 -136Q12 -136 12 -128L10 -92Z" fill="url(#pWood)" />
        <circle cy={-142} r={13} fill="url(#pWood)" />
        <circle cx={-4} cy={-146} r={4} fill="#fff" opacity={0.6} stroke="none" />
        {sad && (
          <g stroke="none">
            <path d="M-18 -46q5 4 10 0M8 -46q5 4 10 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d="M-8 -30q8 -6 16 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>
        )}
      </g>
      {/* a shine that runs over the brass every few seconds */}
      <g opacity={Math.max(0, sn(t, 3.4, x / 999)) ** 8}>
        <circle cx={x - 20 * s} cy={y - 60 * s} r={9 * s} fill="#fff" />
        <path d={`M${x - 20 * s} ${y - 88 * s}V${y - 32 * s}M${x - 48 * s} ${y - 60 * s}H${x + 8 * s}`} stroke="#fff" strokeWidth={3 * s} strokeLinecap="round" />
      </g>
    </g>
  );
};
/** the grip of a bell held from its knob: puts the bell so its knob is at x,y; a = swing */
export const HeldBell: React.FC<{t: number; x: number; y: number; s?: number; a?: number; ring?: number}> = ({t, x, y, s = 1, a = 0, ring}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <Bell t={t} x={0} y={128 * s} s={s} ring={ring} />
  </g>
);
/** a ding: gold rings that spread from x,y for 1.3 s after `a` */
export const Ding: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; n?: number; deep?: boolean; w?: number}> = ({t, a, x, y, r = 160, c = '#ffc93a', n = 3, deep, w = 9}) => (
  <g fill="none" strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const q = (t - a - i * (deep ? 0.32 : 0.16)) / (deep ? 1.8 : 1.2);
      if (q < 0 || q > 1) return null;
      const R = r * (0.25 + eo(q) * 1.1);
      return (
        <g key={i} opacity={(1 - q) * 0.95}>
          {[-1, 1].map((d) => (
            <path key={d} d={`M${x + d * R * Math.cos(0.7)} ${y - R * Math.sin(0.7)}A${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${x + d * R * Math.cos(0.7)} ${y + R * Math.sin(0.7)}`} stroke="#fff" strokeWidth={w + 6} opacity={0.7} />
          ))}
          {[-1, 1].map((d) => (
            <path key={d} d={`M${x + d * R * Math.cos(0.7)} ${y - R * Math.sin(0.7)}A${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${x + d * R * Math.cos(0.7)} ${y + R * Math.sin(0.7)}`} stroke={c} strokeWidth={deep ? w * 1.8 : w} />
          ))}
        </g>
      );
    })}
  </g>
);

/* ---- the dog bowl, royal blue, origin at the bottom middle, s = 1 is 220 px wide ---- */
export const Bowl: React.FC<{t: number; x: number; y: number; s?: number; full?: number; steam?: number; empty?: boolean}> = ({t, x, y, s = 1, full = 1, steam = 1, empty}) => (
  <g>
    <ellipse cx={x} cy={y + 2} rx={128 * s} ry={14 * s} fill="#5a2a0e" opacity={0.3} />
    {steam > 0 &&
      !empty &&
      [0, 1, 2].map((i) => {
        const q = (t * 0.5 + i / 3) % 1;
        return (
          <path
            key={i}
            d={`M${x + (i - 1) * 44 * s} ${y - 96 * s - q * 90 * s}q${14 * s} ${-18 * s} 0 ${-36 * s}q${-14 * s} ${-18 * s} 0 ${-36 * s}`}
            stroke="#fff"
            strokeWidth={8 * s}
            fill="none"
            strokeLinecap="round"
            opacity={steam * 0.55 * Math.sin(q * Math.PI)}
          />
        );
      })}
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={3.6} strokeLinejoin="round">
      <path d="M-110 -78Q-104 -6 -92 -2H92Q104 -6 110 -78Z" fill="url(#pBowl)" />
      <ellipse cy={-78} rx={110} ry={20} fill="#1d3f9c" />
      <ellipse cy={-76} rx={96} ry={14} fill="#0d2560" />
      {!empty &&
        [...Array(16)].map((_, i) => (
          <circle key={i} cx={-80 + (i % 8) * 23 + (i > 7 ? 11 : 0)} cy={-80 - (i > 7 ? 12 : 2) * full - Math.sin(((i % 8) / 7) * Math.PI) * 10 * full} r={12} fill="url(#pKib)" strokeWidth={2} opacity={cl(full * 2)} />
        ))}
      <path d="M-80 -60Q-78 -26 -70 -12" stroke="#cfe0ff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M-60 -38H60" stroke="#ffd23a" strokeWidth={5} opacity={0.9} />
      <circle cx={0} cy={-38} r={9} fill="#ffd23a" strokeWidth={2} />
    </g>
  </g>
);
/* ---- a bone-shaped biscuit ---- */
export const Biscuit: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <path d="M-34 -8H34A13 13 0 1 1 46 -2A13 13 0 1 1 34 10H-34A13 13 0 1 1 -46 4A13 13 0 1 1 -34 -8Z" fill="#e8b066" />
    <path d="M-30 -2H30" stroke="#fff3c8" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    {[-16, 0, 16].map((d) => (
      <circle key={d} cx={d} cy={3} r={2.4} fill="#9a5a20" stroke="none" />
    ))}
  </g>
);
/* ---- one glossy drool drop: clean, small, funny ---- */
export const Drop: React.FC<{x: number; y: number; r: number; o?: number; face?: 'sleep' | 'wake' | null; t?: number}> = ({x, y, r, o = 1, face = null, t = 0}) =>
  r <= 0.5 || o <= 0 ? null : (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${r / 20})`}>
      <path d="M0 -34C8 -18 20 -6 20 8A20 20 0 0 1 -20 8C-20 -6 -8 -18 0 -34Z" fill="url(#pDrop)" stroke="#2f7fb8" strokeWidth={2.4} />
      <ellipse cx={-8} cy={0} rx={4} ry={8} fill="#fff" opacity={0.9} transform="rotate(20 -8 0)" />
      {face === 'sleep' && <path d="M-9 8q4 3 8 0M3 8q4 3 8 0" stroke={NAVY} strokeWidth={2.2} fill="none" strokeLinecap="round" />}
      {face === 'wake' && (
        <g>
          <circle cx={-6} cy={6} r={4.4} fill="#fff" stroke={NAVY} strokeWidth={1.4} />
          <circle cx={7} cy={6} r={4.4} fill="#fff" stroke={NAVY} strokeWidth={1.4} />
          <circle cx={-5} cy={7} r={2.2} fill={NAVY} />
          <circle cx={8} cy={7} r={2.2} fill={NAVY} />
          <ellipse cx={1} cy={16} rx={3} ry={3.6} fill={NAVY} />
        </g>
      )}
    </g>
  );
/** a drop that swells at a lip from `a`, then falls `fall` px and plinks */
export const Drool: React.FC<{t: number; a: number; x: number; y: number; r?: number; fall?: number; hang?: number}> = ({t, a, x, y, r = 16, fall = 120, hang = 0.55}) => {
  if (t < a) return null;
  const g = pr(t, a, a + hang, eo),
    f = cl((t - a - hang - 0.25) / 0.38),
    dy = f * f * fall,
    land = a + hang + 0.25 + 0.38;
  return (
    <g>
      {f < 1 && <Drop x={x} y={y + r * 0.8 * g + dy} r={r * (0.35 + 0.65 * g) * (1 + 0.04 * sn(t, 0.5))} />}
      {t > land && t < land + 0.6 && (
        <g>
          <ellipse cx={x} cy={y + fall + r} rx={r * (1 + 3 * pr(t, land, land + 0.6, eo))} ry={r * 0.35 * (1 + 2 * pr(t, land, land + 0.6, eo))} fill="none" stroke="#bfeaff" strokeWidth={3} opacity={1 - pr(t, land, land + 0.6)} />
          {[-1, 1].map((d) => (
            <circle key={d} cx={x + d * r * 1.6 * pr(t, land, land + 0.4, eo)} cy={y + fall + r - Math.sin(pr(t, land, land + 0.4) * Math.PI) * r * 1.6} r={r * 0.22} fill="#bfeaff" opacity={1 - pr(t, land, land + 0.5)} />
          ))}
        </g>
      )}
    </g>
  );
};
/** a steady trickle of small drops while `on` > 0 */
export const Trickle: React.FC<{t: number; x: number; y: number; on: number; r?: number; fall?: number; rate?: number}> = ({t, x, y, on, r = 11, fall = 90, rate = 1.1}) =>
  on <= 0 ? null : (
    <g>
      {[0, 1, 2].map((i) => {
        const q = (t * rate + i / 3) % 1;
        return <Drop key={i} x={x} y={y + q * q * fall} r={r * on * (q < 0.25 ? q * 4 : 1)} o={q > 0.85 ? (1 - q) * 6.6 : 1} />;
      })}
    </g>
  );

/* ---- the bansuri, the flute Meher plays: from a to b ---- */
export const Flute: React.FC<{a: P; b: P; w?: number}> = ({a, b, w = 22}) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]),
    g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${g})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <rect x={-L * 0.08} y={-w / 2} width={L * 1.12} height={w} rx={w / 2} fill="url(#pBamboo)" />
      {[0.02, 0.3, 0.62, 0.96].map((q) => (
        <rect key={q} x={L * q - 4} y={-w / 2} width={8} height={w} fill="#8a3a1a" strokeWidth={1.6} />
      ))}
      {[0.12, 0.42, 0.52, 0.72, 0.8, 0.88].map((q) => (
        <ellipse key={q} cx={L * q} cy={-1} rx={4} ry={3.2} fill="#3a1a08" stroke="none" />
      ))}
      <rect x={-L * 0.06} y={-w / 2 + 3} width={L * 1.08} height={4} rx={2} fill="#fff" opacity={0.6} stroke="none" />
    </g>
  );
};

/* ---- Meher's phone; on = how lit the screen is; ping = the food app card ---- */
export const Phone: React.FC<{t: number; x: number; y: number; s?: number; a?: number; on?: number; ping?: number; mins?: string}> = ({t, x, y, s = 1, a = 0, on = 1, ping = 0, mins = '2 min'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {on > 0.3 && <Glow x={0} y={0} r={150} c="#fff4c8" o={on * 0.7} />}
    <rect x={-50} y={-92} width={100} height={184} rx={18} fill={NAVY} stroke="#0a1426" strokeWidth={3} />
    <rect x={-43} y={-84} width={86} height={168} rx={12} fill={on > 0.5 ? '#fff8ec' : '#2a3a5a'} />
    <rect x={-14} y={-80} width={28} height={6} rx={3} fill={NAVY} />
    {ping > 0 && (
      <g transform={`translate(0 ${-30 + (1 - ping) * -40}) scale(${ping})`}>
        <rect x={-38} y={-26} width={76} height={70} rx={10} fill="url(#pCoral)" stroke="#8a2a1a" strokeWidth={2} />
        <Pizza x={0} y={10} s={0.2} />
      </g>
    )}
    <rect x={-40} y={-80} width={18} height={160} rx={8} fill="#fff" opacity={0.18} />
  </g>
);
/* ---- a slice of pizza, point down; s = 1 is 260 px long ---- */
export const Pizza: React.FC<{x: number; y: number; s?: number; a?: number; t?: number; stretch?: number}> = ({x, y, s = 1, a = 0, t = 0, stretch = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#7a3a10" strokeWidth={4} strokeLinejoin="round">
    <path d="M-120 -130Q0 -170 120 -130L0 130Z" fill="#ffd060" />
    <path d="M-124 -128Q0 -172 124 -128L116 -108Q0 -146 -116 -108Z" fill="#d8862e" />
    <path d="M-96 -96Q0 -128 96 -96L66 -40Q50 -20 40 0L24 40Q8 60 0 96Q-10 60 -26 36Q-40 10 -60 -30Z" fill="#ffe680" stroke="none" />
    {[[-50, -70], [40, -80], [-6, -20], [22, 30], [-30, 0]].map(([cx, cy], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r={17} fill="#e2402e" strokeWidth={3} />
        <circle cx={cx - 5} cy={cy - 5} r={5} fill="#ff9a80" stroke="none" />
      </g>
    ))}
    {[[10, -60], [-40, -36], [30, -10]].map(([cx, cy], i) => (
      <path key={i} d={`M${cx - 8} ${cy}q8 -10 16 0q-8 8 -16 0Z`} fill="#3f9a3a" strokeWidth={2} />
    ))}
    {stretch > 0 && <path d={`M-6 128Q-10 ${128 + stretch * 60} 0 ${128 + stretch * 120}Q10 ${128 + stretch * 60} 6 128`} fill="#ffe680" stroke="#d8a030" strokeWidth={2} />}
  </g>
);
/* ---- Meher's notebook, open; rows = how much is written ---- */
export const Notebook: React.FC<{x: number; y: number; s?: number; a?: number; rows?: number; t: number}> = ({x, y, s = 1, a = 0, rows = 3, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-250 -150Q-120 -170 0 -146Q120 -170 250 -150V150Q120 130 0 154Q-120 130 -250 150Z" fill="#e8553f" stroke={INK} strokeWidth={4} transform="translate(0 10)" />
    <path d="M-236 -150Q-120 -166 0 -142V146Q-120 124 -236 140Z" fill="#fffaf0" stroke={INK} strokeWidth={3} />
    <path d="M236 -150Q120 -166 0 -142V146Q120 124 236 140Z" fill="#fffdf6" stroke={INK} strokeWidth={3} />
    {[...Array(7)].map((_, i) => (
      <path key={i} d={`M-216 ${-110 + i * 36}Q-110 ${-124 + i * 36} -20 ${-104 + i * 36}M20 ${-104 + i * 36}Q110 ${-124 + i * 36} 216 ${-110 + i * 36}`} stroke="#9fc4e8" strokeWidth={2} fill="none" />
    ))}
    {[...Array(6)].map((_, i) => {
      const p = cl(rows - i),
        X0 = i < 3 ? -206 : 34,
        Y0 = -118 + (i % 3) * 72 + (i < 3 ? 0 : 6);
      return p <= 0 ? null : <path key={i} d={`M${X0} ${Y0}c20 -14 30 10 50 -2s28 8 46 -4s30 10 52 -2`} stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="220" strokeDashoffset={220 * (1 - p)} />;
    })}
    <g transform="translate(-120 90) scale(.42)">
      <Bell t={t} x={0} y={40} s={0.9} />
    </g>
    <path d="M-80 80L-30 80" stroke={NAVY} strokeWidth={4} strokeLinecap="round" />
    <path d="M-44 70L-30 80L-44 90" stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" />
    <g transform="translate(20 100) scale(.4)">
      <Drop x={0} y={0} r={36} />
    </g>
    <path d="M110 70l16 20l34 -44" stroke="#2f9a4a" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={cl(rows - 5)} />
  </g>
);
/* ---- a metronome: wooden pyramid, arm ticking ---- */
export const Metronome: React.FC<{t: number; x: number; y: number; s?: number; go?: number}> = ({t, x, y, s = 1, go = 1}) => {
  const g = Math.sin(t * Math.PI * 1.6) * 28 * go;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round">
      <ellipse cx={8} cy={3} rx={70} ry={9} fill="#5a2a0e" opacity={0.3} stroke="none" />
      <path d="M-56 0L-24 -190H24L56 0Z" fill="url(#pWood)" />
      <path d="M-30 -40L-14 -170H14L30 -40Z" fill="#fff3d6" />
      {[...Array(6)].map((_, i) => (
        <path key={i} d={`M-6 ${-60 - i * 18}H6`} stroke={INK} strokeWidth={2} />
      ))}
      <g transform={`rotate(${g} 0 -40)`}>
        <path d="M0 -40V-196" stroke="#c9d5db" strokeWidth={6} />
        <path d="M-12 -140H12L9 -122H-9Z" fill="url(#pBrassV)" />
      </g>
      <rect x={-62} y={-16} width={124} height={16} rx={4} fill="#7a3c12" />
    </g>
  );
};
/* ---- the Nobel medal; spin turns it on its axis ---- */
export const Medal: React.FC<{x: number; y: number; s?: number; spin?: number}> = ({x, y, s = 1, spin = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-46 -200L-18 -70H18L46 -200Z" fill="url(#pRoyal)" stroke={NAVY} strokeWidth={3} />
    <path d="M-8 -200V-70" stroke="#ffd23a" strokeWidth={8} />
    <g transform={`scale(${Math.max(0.08, Math.abs(Math.cos(spin)))} 1)`}>
      <circle r={80} fill="url(#pGold)" stroke="#7a4a10" strokeWidth={4} />
      <circle r={62} fill="none" stroke="#9a6312" strokeWidth={3} />
      <path d="M-30 20Q-34 -20 0 -34Q34 -20 30 20Q0 30 -30 20Z" fill="#e8b440" stroke="#9a6312" strokeWidth={3} />
      <path d="M-50 -40A62 62 0 0 1 10 -62" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
    </g>
  </g>
);
/* ---- the drool meter: a glass tube; level 0..1 ---- */
export const Meter: React.FC<{t: number; x: number; y: number; h?: number; level: number; sleepy?: number; wake?: number}> = ({t, x, y, h = 360, level, sleepy = 0, wake = 0}) => {
  const w = 74,
    lv = cl(level),
    top = y - h + 30 + (h - 50) * (1 - lv);
  return (
    <g strokeLinejoin="round">
      <ellipse cx={x + 6} cy={y + 4} rx={60} ry={9} fill="#5a2a0e" opacity={0.3} />
      <rect x={x - w / 2 - 14} y={y - 24} width={w + 28} height={28} rx={8} fill="url(#pBrassV)" stroke={INK} strokeWidth={3} />
      <rect x={x - w / 2} y={y - h} width={w} height={h - 22} rx={w / 2} fill="#eaf8ff" stroke={NAVY} strokeWidth={4} />
      <clipPath id={`mt${Math.round(x)}`}>
        <rect x={x - w / 2 + 6} y={y - h + 6} width={w - 12} height={h - 34} rx={w / 2 - 6} />
      </clipPath>
      <g clipPath={`url(#mt${Math.round(x)})`}>
        <path d={`M${x - w} ${top + sn(t, 0.9) * 3}Q${x - w / 4} ${top - 8} ${x} ${top + sn(t, 0.7) * 3}T${x + w} ${top}V${y}H${x - w}Z`} fill="url(#pSaliva)" />
        {lv > 0.05 &&
          [0, 1, 2].map((i) => {
            const q = (t * 0.6 + i / 3) % 1;
            return <circle key={i} cx={x - 14 + i * 14} cy={mix(y - 30, top + 10, q)} r={4} fill="#fff" opacity={0.6 * (1 - q)} />;
          })}
      </g>
      {[0.25, 0.5, 0.75].map((q) => (
        <path key={q} d={`M${x + w / 2 - 22} ${y - 22 - (h - 50) * q}h18`} stroke={NAVY} strokeWidth={3} />
      ))}
      <rect x={x - w / 2 + 10} y={y - h + 20} width={12} height={h - 70} rx={6} fill="#fff" opacity={0.7} />
      <g transform={`translate(${x} ${y - h - 40})`}>
        <Drop x={0} y={0} r={30} face={sleepy > 0.5 ? 'sleep' : wake > 0.5 ? 'wake' : null} />
      </g>
      {sleepy > 0 &&
        [0, 1, 2].map((i) => {
          const q = (t * 0.45 + i / 3) % 1;
          return (
            <Txt key={i} x={x + 40 + q * 50} y={y - h - 70 - q * 80} s={30 + q * 26} c={NAVY} o={Math.sin(q * Math.PI) * sleepy}>
              z
            </Txt>
          );
        })}
    </g>
  );
};
/* ---- a white card with an icon and a short label under it ---- */
export type Icon = 'bell' | 'bowl' | 'drop' | 'metronome' | 'phone' | 'pizza' | 'biscuit' | 'flute' | 'note';
export const Card: React.FC<{t: number; x: number; y: number; s?: number; icon: Icon; label?: string; tone?: string; a?: number; ring?: number; o?: number; dim?: number}> = ({t, x, y, s = 1, icon, label, tone = '#e8553f', a = 0, ring = 0, o = 1, dim = 0}) =>
  s <= 0.01 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
      <rect x={-96} y={-104} width={200} height={216} rx={30} fill="#7a3a10" opacity={0.22} />
      <rect x={-100} y={-110} width={200} height={210} rx={30} fill="url(#pCard)" stroke={NAVY} strokeWidth={5} />
      <g opacity={1 - dim * 0.7}>
        {icon === 'bell' && <Bell t={t} x={0} y={42} s={0.8} a={ring ? sn(t, 0.25) * 16 * ring : 0} ring={ring} />}
        {icon === 'bowl' && <Bowl t={t} x={0} y={50} s={0.72} />}
        {icon === 'drop' && <Drop x={0} y={10} r={48} />}
        {icon === 'metronome' && <Metronome t={t} x={0} y={62} s={0.72} />}
        {icon === 'phone' && <Phone t={t} x={0} y={-4} s={0.82} ping={1} />}
        {icon === 'pizza' && <Pizza x={0} y={-6} s={0.52} />}
        {icon === 'biscuit' && <Biscuit x={0} y={-4} s={1.8} a={-14} />}
        {icon === 'flute' && <Flute a={[-70, 30]} b={[70, -30]} w={20} />}
        {icon === 'note' && <Note t={t} x={0} y={0} s={0.9} />}
      </g>
      {label && (
        <g transform="translate(0 132)">
          <rect x={-label.length * 22 - 26} y={-38} width={label.length * 44 + 52} height={76} rx={38} fill={tone} stroke="#fff" strokeWidth={5} />
          <text textAnchor="middle" y={19} fontFamily={fontFamily} fontWeight={800} fontSize={54} fill="#fff">
            {label}
          </text>
        </g>
      )}
    </g>
  );
/* ---- a music note with a face ---- */
export const Note: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'hi' | 'oops' | 'none'; a?: number}> = ({t, x, y, s = 1, mood = 'none', a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
    <path d="M22 30V-74Q50 -60 62 -30Q46 -46 30 -46" fill="#5d8cf0" />
    <ellipse cx={-2} cy={34} rx={30} ry={23} fill="#5d8cf0" transform="rotate(-20 -2 34)" />
    <ellipse cx={-10} cy={26} rx={9} ry={5} fill="#fff" opacity={0.7} stroke="none" transform="rotate(-20 -10 26)" />
    {mood !== 'none' && (
      <g stroke="none">
        <circle cx={-12} cy={32} r={4.5} fill="#fff" />
        <circle cx={6} cy={28} r={4.5} fill="#fff" />
        <circle cx={-11} cy={33} r={2.3} fill={NAVY} />
        <circle cx={7} cy={29} r={2.3} fill={NAVY} />
        {mood === 'oops' ? <path d="M-8 46q7 -5 14 -2" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" /> : <path d="M-8 42q8 7 15 -2" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />}
        {mood === 'oops' && <path d={`M28 ${4 + ((t * 30) % 20)}q4 6 0 8q-4 -2 0 -8`} fill="#bfeaff" />}
      </g>
    )}
  </g>
);
/* ---- three arcs of sparkling water: the fountain ---- */
export const Fountain: React.FC<{t: number; x: number; y: number; p: number; s?: number}> = ({t, x, y, p, s = 1}) =>
  p <= 0 ? null : (
    <g>
      {[-1.6, -0.9, 0.9, 1.6].map((d) => (
        <g key={d}>
          {[...Array(9)].map((_, i) => {
            const q = ((t * 1.4 + i / 9) % 1) * cl(p * 1.4),
              X = x + d * 220 * s * q,
              Y = y - (Math.sin(q * Math.PI) * (Math.abs(d) < 1 ? 60 : 40) - q * 200) * s * p;
            return <Drop key={i} x={X} y={Y} r={(10 + 4 * rnd(i + d * 3)) * s * p} o={q > 0.85 ? (1 - q) * 6 : 1} />;
          })}
        </g>
      ))}
      {[...Array(10)].map((_, i) => {
        const q = (t * 0.9 + rnd(i)) % 1;
        return <circle key={i} cx={x + (rnd(i * 3) - 0.5) * 360 * s} cy={y - 40 * s - q * 200 * s} r={3 + 3 * rnd(i * 5)} fill="#fff" opacity={p * Math.sin(q * Math.PI)} />;
      })}
    </g>
  );
/* ---- a dotted-outline dog: the dogs of 1900 are shown only like this. A sitting retriever in profile, facing right (flip: left) ---- */
export const DotDog: React.FC<{t: number; x: number; y: number; s?: number; o?: number; c?: string; flip?: boolean}> = ({t, x, y, s = 1, o = 1, c = '#2f6fb8', flip}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(0 ${sn(t, 2.4, x / 500) * 1.5})`} opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx={0} cy={2} rx={120} ry={11} fill="#5a2a0e" opacity={0.2} />
      <path
        d="M48 0L64 -2Q74 -6 68 -16L60 -118Q82 -148 80 -176L118 -190Q134 -196 128 -212L100 -234Q80 -262 48 -258Q18 -254 8 -228Q-12 -188 -42 -150Q-102 -112 -106 -52Q-110 -6 -60 0Z"
        fill="#fff6e4"
        fillOpacity={0.82}
        stroke={c}
        strokeWidth={7}
        strokeDasharray="1 12"
      />
      <path d="M40 -246Q18 -230 26 -188Q46 -198 52 -236" fill="#ffe9c4" fillOpacity={0.9} stroke={c} strokeWidth={6} strokeDasharray="1 11" />
      <path d="M-102 -28Q-150 -22 -146 8Q-120 14 -96 4M-28 -16Q-40 -80 -92 -84M22 -4L30 -110" stroke={c} strokeWidth={6} strokeDasharray="1 12" />
      <circle cx={86} cy={-230} r={7} fill={c} stroke="none" />
      <circle cx={129} cy={-210} r={8} fill={c} stroke="none" />
    </g>
  );
/** where a DotDog's lip is */
export const dotLip = (x: number, y: number, s = 1, flip = false): P => [x + (flip ? -1 : 1) * 116 * s, y - 190 * s];
/* ---- a flip calendar ---- */
export const Calendar: React.FC<{x: number; y: number; s?: number; day: number; flip?: number}> = ({x, y, s = 1, day, flip = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-96} y={-110} width={200} height={226} rx={20} fill="#7a3a10" opacity={0.25} />
    <rect x={-100} y={-120} width={200} height={230} rx={20} fill="#fffdf6" stroke={NAVY} strokeWidth={5} />
    <path d="M-100 -60V-100A20 20 0 0 1 -80 -120H80A20 20 0 0 1 100 -100V-60Z" fill="url(#pCoral)" stroke={NAVY} strokeWidth={5} />
    {[-50, 50].map((d) => (
      <rect key={d} x={d - 8} y={-138} width={16} height={36} rx={8} fill="url(#pBrassV)" stroke={NAVY} strokeWidth={3} />
    ))}
    <text textAnchor="middle" y={-70} fontFamily={fontFamily} fontWeight={800} fontSize={54} fill="#fff">
      DAY
    </text>
    <g transform={`translate(0 20) scale(1 ${Math.max(0.05, Math.abs(Math.cos(flip * Math.PI)))})`}>
      <text textAnchor="middle" y={46} fontFamily={fontFamily} fontWeight={800} fontSize={128} fill={NAVY}>
        {day}
      </text>
    </g>
  </g>
);
/* ---- phone signal bars ---- */
export const Signal: React.FC<{x: number; y: number; s?: number; bars: number; cross?: number}> = ({x, y, s = 1, bars, cross = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-100} y={-120} width={220} height={160} rx={36} fill="#fffdf6" stroke={NAVY} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-70 + i * 40} y={10 - (i + 1) * 28} width={26} height={(i + 1) * 28} rx={6} fill={i < bars ? '#2f9a4a' : '#d6dde6'} stroke={NAVY} strokeWidth={3} />
    ))}
    {cross > 0 && (
      <g opacity={cross} stroke="#e8553f" strokeWidth={14} strokeLinecap="round">
        <path d="M70 -100l40 40M110 -100l-40 40" />
      </g>
    )}
  </g>
);
/* ---- a small table clock showing a time ---- */
export const Clock: React.FC<{x: number; y: number; s?: number; h: number; m: number}> = ({x, y, s = 1, h, m}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={3}>
    <ellipse cx={4} cy={2} rx={66} ry={8} fill="#5a2a0e" opacity={0.3} stroke="none" />
    <path d="M-60 0V-70Q-60 -140 0 -140Q60 -140 60 -70V0Z" fill="url(#pWood)" />
    <circle cy={-74} r={44} fill="#fffdf6" stroke="url(#pBrassV)" strokeWidth={8} />
    {[...Array(12)].map((_, i) => (
      <path key={i} d="M0 -38V-32" transform={`translate(0 -74) rotate(${i * 30})`} strokeWidth={3} />
    ))}
    <path d={`M0 -74L${Math.sin((h / 12) * Math.PI * 2 + (m / 720) * Math.PI * 2) * 22} ${-74 - Math.cos((h / 12) * Math.PI * 2 + (m / 720) * Math.PI * 2) * 22}`} strokeWidth={6} strokeLinecap="round" stroke={NAVY} />
    <path d={`M0 -74L${Math.sin((m / 60) * Math.PI * 2) * 34} ${-74 - Math.cos((m / 60) * Math.PI * 2) * 34}`} strokeWidth={4} strokeLinecap="round" stroke={NAVY} />
    <circle cy={-74} r={5} fill={NAVY} />
  </g>
);
/* ---- a word on a white pill: few, large, never on a face ---- */
export const Word: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; bg?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 64, c = NAVY, bg = '#fffdf6', r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, ei)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[iIl.,:!' ]/.test(ch) ? 0.36 : /[A-Z0-9]/.test(ch) ? 0.74 : /[mw]/.test(ch) ? 0.9 : 0.62), 0) * s + s * 1.3;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.2, x / 500) * 3}) rotate(${r}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-s * 0.8 + 8} width={w} height={s * 1.6} rx={s * 0.8} fill="#7a3a10" opacity={0.22} />
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.8} fill={bg} stroke={c} strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
/** a thought bubble with something inside it */
export const Bubble: React.FC<{t: number; x: number; y: number; r: number; p: number; from: P; children?: any}> = ({t, x, y, r, p, from, children}) =>
  p <= 0 ? null : (
    <g>
      {[0.2, 0.45, 0.7].map((q, i) => (
        <circle key={i} cx={mix(from[0], x, q)} cy={mix(from[1], y + r * 0.6, q)} r={(8 + i * 8) * cl(p * 3 - i * 0.6)} fill="#fffdf6" stroke={NAVY} strokeWidth={4} />
      ))}
      <g transform={`translate(${x} ${y + sn(t, 2.8) * 5}) scale(${p})`}>
        <path d={`M${-r} 0${[...Array(10)].map((_, i) => {
          const g1 = Math.PI + (i / 10) * Math.PI * 2,
            g2 = Math.PI + ((i + 1) / 10) * Math.PI * 2;
          return `Q${Math.cos((g1 + g2) / 2) * r * 1.28} ${Math.sin((g1 + g2) / 2) * r * 0.86} ${Math.cos(g2) * r} ${Math.sin(g2) * r * 0.66}`;
        }).join('')}Z`} fill="#fffdf6" stroke={NAVY} strokeWidth={5} />
        {children}
      </g>
    </g>
  );
/** a forward arrow drawn as a thick path from a to b, growing with p */
export const Go: React.FC<{a: P; b: P; p: number; c?: string; w?: number; dash?: boolean}> = ({a, b, p, c = '#e8553f', w = 16, dash}) => {
  if (p <= 0) return null;
  const x = mix(a[0], b[0], p),
    y = mix(a[1], b[1], p),
    g = Math.atan2(b[1] - a[1], b[0] - a[0]);
  return (
    <g strokeLinecap="round">
      <path d={`M${a[0]} ${a[1]}L${x} ${y}`} stroke="#fff" strokeWidth={w + 10} strokeDasharray={dash ? `${w * 0.1} ${w * 2}` : undefined} />
      <path d={`M${a[0]} ${a[1]}L${x} ${y}`} stroke={c} strokeWidth={w} strokeDasharray={dash ? `${w * 0.1} ${w * 2}` : undefined} />
      <path d={`M${x + Math.cos(g) * w * 1.6} ${y + Math.sin(g) * w * 1.6}L${x + Math.cos(g + 2.3) * w * 2} ${y + Math.sin(g + 2.3) * w * 2}L${x + Math.cos(g - 2.3) * w * 2} ${y + Math.sin(g - 2.3) * w * 2}Z`} fill={c} stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};
/** a red cross over something */
export const No: React.FC<{t: number; a: number; x: number; y: number; s?: number}> = ({t, a, x, y, s = 1}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.3, back);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * p})`} strokeLinecap="round">
      <path d="M-60 -60L60 60M60 -60L-60 60" stroke="#fff" strokeWidth={34} />
      <path d="M-60 -60L60 60M60 -60L-60 60" stroke="#e8553f" strokeWidth={22} />
    </g>
  );
};
/** a set: a painted place with the action pinned into it */
export const Stage: React.FC<{id: string; v: View; d?: number; children?: any; op?: number}> = ({id, v, d = 1, children, op}) => (
  <Place id={id} v={v} d={d} op={op}>
    {children}
  </Place>
);
/** warm drifting light shafts for interiors */
export const Shafts: React.FC<{t: number; x?: number; o?: number; n?: number}> = ({t, x = 300, o = 0.12, n = 3}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {[...Array(n)].map((_, i) => (
      <polygon key={i} points={`${x + i * 380 + sn(t, 8, i * 0.3) * 30},-20 ${x + 160 + i * 380 + sn(t, 8, i * 0.3) * 30},-20 ${x + 620 + i * 380},1100 ${x + 300 + i * 380},1100`} fill="#fff1c0" opacity={o + 0.04 * sn(t, 3.3, i * 0.4)} />
    ))}
  </g>
);
export {blink};
