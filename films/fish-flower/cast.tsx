// The cast, props and sets of "How Does a Fish Grow a Flower?".
// The naturalist, the creatures and the places are painted (pictures.json); faces, wings, thread and water are drawn here so they can act.
import React from 'react';
import {Glow, Pic, back, blink, cl, fontFamily, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INKY = '#3a1a08'; // the warm dark outline of the painted creatures
export const RED = '#e0283f'; // the detective thread
export const GOLDEN = '#ffcf3a';
export const SKY = '#3fa9e0';

/* ---------------- the naturalist ---------------- */
const her = {skin: '#d9915c', brow: '#1c1a24', lips: '#9a3a3a', size: 1.5};
const PEOPLE = {
  notes: {face: [450, 322, 48], ...her},
  crouch: {face: [688, 350, 46], ...her, tilt: 6},
  spy: {face: [360, 300, 46], ...her},
  aha: {face: [405, 333, 54], ...her},
  puzzled: {face: [438, 300, 50], ...her, tilt: -4},
  strollby: {face: [455, 308, 47], ...her},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
const people = makePeople(PEOPLE as Record<Pose, Person>, 'notes');
export const at = people.at;
const RULER_H = 2282;
const SIZES: Record<Pose, [number, number]> = {
  notes: [837, 2282],
  crouch: [1000, 1480],
  spy: [782, 2286],
  aha: [854, 2290],
  puzzled: [996, 2275],
  strollby: [811, 2287],
};

/** The naturalist. x,y = between her feet; gh = how tall she stands. In `spy` her eyes are behind the binoculars, so only a smile is drawn. */
export const Her: React.FC<{
  t: number;
  id: Pose;
  x: number;
  y: number;
  gh: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  a?: number;
  flip?: boolean;
  o?: number;
  bob?: number;
}> = ({t, id, x, y, gh, mood = 'calm', lx = 0.4, ly = 0, a = 0, flip, o = 1, bob = 0}) => {
  if (o <= 0) return null;
  const sway = sn(t, 3.4) * 0.6;
  const shadow = <ellipse cx={x} cy={y - 4} rx={gh * (id === 'crouch' ? 0.24 : 0.14)} ry={gh * 0.022} fill="#2a3a10" opacity={0.32 * o} />;
  if (id === 'spy') {
    const [W, H] = SIZES.spy,
      k = gh / RULER_H;
    return (
      <g opacity={o}>
        {shadow}
        <g transform={`translate(${x} ${y - bob}) rotate(${a + sway}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8) * 0.003)}) translate(${-W / 2} ${-H})`}>
          <Pic id="spy" x={0} y={0} w={W} />
          <path d={mood === 'shock' ? 'M330 418q14 22 28 0z' : 'M318 412q22 18 44 -4'} fill={mood === 'shock' ? '#6b2230' : 'none'} stroke="#8a3434" strokeWidth={8} strokeLinecap="round" />
          <ellipse cx={300} cy={392} rx={18} ry={10} fill="#f0584a" opacity={0.3} />
        </g>
      </g>
    );
  }
  return (
    <g opacity={o}>
      {shadow}
      <people.Kid t={t} id={id} x={x} y={y - bob} gh={gh} mood={mood} lx={lx} ly={ly} a={a + sway} flip={flip} />
    </g>
  );
};

/* ---------------- shared paint ---------------- */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="gPollen" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#fffbd0" />
      <stop offset=".45" stopColor="#ffd23a" />
      <stop offset="1" stopColor="#d98a08" />
    </radialGradient>
    <radialGradient id="gBubble" cx=".35" cy=".3" r=".75">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
      <stop offset=".35" stopColor="#d8fbff" stopOpacity=".35" />
      <stop offset=".9" stopColor="#9ee8f0" stopOpacity=".15" />
      <stop offset="1" stopColor="#ffffff" stopOpacity=".8" />
    </radialGradient>
    <linearGradient id="gBeeWing" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".9" />
      <stop offset="1" stopColor="#bfe6ff" stopOpacity=".35" />
    </linearGradient>
    <linearGradient id="gWeed" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#2f8a3c" />
      <stop offset=".5" stopColor="#7fcf55" />
      <stop offset="1" stopColor="#2c7a38" />
    </linearGradient>
    <linearGradient id="gBeam" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffbe0" stopOpacity=".55" />
      <stop offset="1" stopColor="#fffbe0" stopOpacity="0" />
    </linearGradient>
    <linearGradient id="gCard" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf4" />
      <stop offset="1" stopColor="#fbeccc" />
    </linearGradient>
    <linearGradient id="gStake" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#b5793c" />
      <stop offset=".5" stopColor="#e3ae6a" />
      <stop offset="1" stopColor="#8d5524" />
    </linearGradient>
    <radialGradient id="gSun" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor="#fffbe8" />
      <stop offset=".5" stopColor="#ffe48a" stopOpacity=".7" />
      <stop offset="1" stopColor="#ffd23a" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/* ---------------- the fish: a small, pleased, unhurried hero ---------------- */
export type FishMood = 'calm' | 'happy' | 'sly' | 'shock' | 'chew' | 'puzzled' | 'sleepy';
/** x,y = the middle of the fish; w = its length on screen. `open` opens the mouth (0..1). */
export const Fish: React.FC<{
  t: number;
  id: string;
  x: number;
  y: number;
  w: number;
  mood?: FishMood;
  flip?: boolean;
  a?: number;
  look?: number;
  open?: number;
  wag?: number;
  o?: number;
}> = ({t, id, x, y, w, mood = 'calm', flip, a = 0, look = 0.3, open = 0, wag = 1, o = 1}) => {
  if (o <= 0) return null;
  const k = w / 1156,
    tail = sn(t, 0.9 / Math.max(0.3, wag)) * 9 * wag,
    sh = mood === 'shock',
    shut = Math.max(blink(t, rnd(id.length)), mood === 'happy' || mood === 'chew' ? 1 : 0),
    lid = mood === 'sly' ? 0.45 : mood === 'sleepy' ? 0.55 : 0,
    chew = mood === 'chew' ? Math.abs(Math.sin(t * 9)) : 0,
    ex = 990,
    ey = 372;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(-578 -395)`}>
      <defs>
        <clipPath id={id + 'b'}>
          <path d="M292 -10H1200V820H292Z" />
        </clipPath>
        <clipPath id={id + 't'}>
          <path d="M-20 -10H306V820H-20Z" />
        </clipPath>
      </defs>
      <g transform={`rotate(${tail} 300 392)`}>
        <g clipPath={`url(#${id}t)`}>
          <Pic id="fish" x={0} y={0} w={1156} />
        </g>
      </g>
      <g clipPath={`url(#${id}b)`}>
        <Pic id="fish" x={0} y={0} w={1156} />
      </g>
      {/* the eye */}
      <g>
        <circle cx={ex} cy={ey} r={48} fill="#fffaf0" stroke="#b5481c" strokeWidth={6} />
        {shut > 0.6 ? (
          <path d={mood === 'happy' || mood === 'chew' ? `M${ex - 30} ${ey + 6}q30 -34 60 0` : `M${ex - 32} ${ey}q32 14 64 0`} stroke="#5a1e08" strokeWidth={9} fill="none" strokeLinecap="round" />
        ) : (
          <g>
            <circle cx={ex + look * 14} cy={ey + 2} r={sh ? 20 : 27} fill="#1c0f0a" />
            <circle cx={ex + look * 14 - 9} cy={ey - 9} r={sh ? 7 : 9} fill="#fff" />
            <circle cx={ex + look * 14 + 9} cy={ey + 10} r={3.5} fill="#fff" opacity={0.8} />
            {lid > 0 && (
              <path d={`M${ex - 50} ${ey - 50}H${ex + 50}V${ey - 50 + 100 * lid}Q${ex} ${ey - 40 + 100 * lid} ${ex - 50} ${ey - 50 + 100 * lid}Z`} fill="#f39a2c" stroke="#b5481c" strokeWidth={5} />
            )}
          </g>
        )}
        {/* brow */}
        <path
          d={
            sh
              ? `M${ex - 40} ${ey - 78}q40 -26 80 0`
              : mood === 'sly'
                ? `M${ex - 44} ${ey - 50}q44 -6 84 -28`
                : mood === 'puzzled'
                  ? `M${ex - 40} ${ey - 70}q40 -30 80 -6`
                  : `M${ex - 38} ${ey - 64}q38 -18 76 0`
          }
          stroke="#a8461a"
          strokeWidth={11}
          fill="none"
          strokeLinecap="round"
        />
      </g>
      {/* mouth and cheek */}
      {(open > 0.05 || chew > 0) && <ellipse cx={1104} cy={432} rx={20 + 14 * open} ry={6 + 26 * Math.max(open, chew * 0.5)} fill="#7a1f12" stroke="#b5481c" strokeWidth={6} />}
      {mood === 'chew' && <ellipse cx={1030} cy={468} rx={52 + chew * 14} ry={38 + chew * 10} fill="#ffa23a" stroke="#b5481c" strokeWidth={6} />}
      {(mood === 'happy' || mood === 'chew') && <ellipse cx={1010} cy={455} rx={26} ry={14} fill="#ff6a5a" opacity={0.45} />}
    </g>
  );
};

/* ---------------- the bee ---------------- */
/** x,y = the middle of the bee; w = its length. Wings blur in code. `load` makes the pollen on its legs glow. */
export const Bee: React.FC<{
  t: number;
  x: number;
  y: number;
  w: number;
  flip?: boolean;
  a?: number;
  load?: number;
  o?: number;
  seed?: number;
  fly?: number;
}> = ({t, x, y, w, flip, a = 0, load = 0, o = 1, seed = 0, fly = 1}) => {
  if (o <= 0) return null;
  const k = w / 1047,
    f = fly > 0 ? Math.abs(Math.sin(t * 41 + seed * 7)) : 0.15;
  return (
    <g opacity={o} transform={`translate(${x} ${y + sn(t, 0.5, seed) * 6 * fly}) rotate(${a + sn(t, 1.3, seed) * 3}) scale(${flip ? -k : k} ${k}) translate(-523 -332)`}>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${560 - i * 70} 120) rotate(${-28 - i * 16}) scale(1 ${0.25 + 0.75 * f})`}>
          <ellipse cx={-150} cy={-110} rx={230} ry={95} fill="url(#gBeeWing)" stroke="#6f8fa8" strokeWidth={6} opacity={0.75} />
          <path d="M0 0Q-120 -90 -330 -120" stroke="#8fb4cc" strokeWidth={5} fill="none" opacity={0.6} />
        </g>
      ))}
      <Pic id="bee" x={0} y={0} w={1047} />
      {load > 0 && <Glow x={290} y={420} r={150 + 20 * sn(t, 0.6)} c="#fff2a0" o={load} />}
    </g>
  );
};

/* ---------------- the dragonfly ---------------- */
const Wing: React.FC<{
  x: number;
  y: number;
  len: number;
  ang: number;
  o: number;
  flat: number;
}> = ({x, y, len, ang, o, flat}) => {
  const s = len / 1148;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${s} ${s * flat})`} opacity={o}>
      <Pic id="dragonwing" x={-20} y={-115} w={1148} />
    </g>
  );
};
/** x,y = the middle of its body; w = its length. hover = how fast the wings beat (0 = folded at rest). `chomp` clacks the jaws, `wink` shuts one eye. */
export const Dragonfly: React.FC<{
  t: number;
  x: number;
  y: number;
  w: number;
  flip?: boolean;
  a?: number;
  hover?: number;
  chomp?: number;
  wink?: number;
  o?: number;
  seed?: number;
  spread?: number;
}> = ({t, x, y, w, flip, a = 0, hover = 1, chomp = 0, wink = 0, o = 1, seed = 0, spread = 1}) => {
  if (o <= 0) return null;
  const k = w / 1167,
    ph = t * 38 + seed * 5,
    beat = (off: number) => (hover > 0 ? Math.sin(ph + off) : 0),
    len = 880 * spread,
    fore = (off: number) => -150 + beat(off) * 34 * hover + (1 - hover) * -22,
    flat = (off: number) => 0.55 + 0.45 * Math.abs(Math.cos(ph + off)) * hover + (1 - hover) * 0.3,
    jaw = chomp > 0 ? Math.abs(Math.sin(t * 18)) * chomp : 0;
  return (
    <g opacity={o} transform={`translate(${x} ${y + sn(t, 0.7, seed) * 5 * hover}) rotate(${a + sn(t, 2.1, seed) * 2 * hover}) scale(${flip ? -k : k} ${k}) translate(-583 -170)`}>
      {/* far wings */}
      <Wing x={880} y={70} len={len} ang={fore(1.7) + 8} o={0.5} flat={flat(1.7)} />
      <Wing x={790} y={78} len={len * 0.95} ang={fore(0) + 14} o={0.5} flat={flat(0)} />
      <Pic id="dragonbody" x={0} y={0} w={1167} />
      {/* jaws */}
      <g stroke="#173a3a" strokeWidth={8} fill="#8fd16a" strokeLinejoin="round">
        <path d={`M1086 214q30 ${18 + jaw * 26} 4 ${42 + jaw * 20}q-6 -24 -22 -30z`} />
        <path d={`M1060 220q8 ${26 - jaw * 10} -14 ${40 - jaw * 12}q0 -24 4 -36z`} />
      </g>
      {/* eyelid for the wink */}
      {wink > 0 && (
        <g>
          <clipPath id={`dfe${seed}`}>
            <ellipse cx={1032} cy={128} rx={56} ry={82} />
          </clipPath>
          <rect x={970} y={40} width={130} height={180 * wink} fill="#b51e34" stroke="#6a0f1c" strokeWidth={6} clipPath={`url(#dfe${seed})`} />
        </g>
      )}
      {/* near wings */}
      <Wing x={880} y={60} len={len} ang={fore(1.7)} o={0.85} flat={flat(1.7)} />
      <Wing x={790} y={66} len={len * 0.95} ang={fore(0) + 6} o={0.85} flat={flat(0)} />
    </g>
  );
};

/* ---------------- the larva ---------------- */
export const Larva: React.FC<{
  t: number;
  x: number;
  y: number;
  w: number;
  flip?: boolean;
  a?: number;
  o?: number;
  seed?: number;
  scared?: number;
  walk?: number;
}> = ({t, x, y, w, flip, a = 0, o = 1, seed = 0, scared = 0, walk = 0}) => {
  if (o <= 0) return null;
  const k = w / 1124;
  return (
    <g
      opacity={o}
      transform={`translate(${x} ${y + sn(t, 1.6, seed) * 4}) rotate(${a + sn(t, 2.2, seed) * 2 + walk * sn(t, 0.4, seed) * 3}) scale(${flip ? -k : k} ${k * (1 + sn(t, 1.1, seed) * 0.015)}) translate(-562 -320)`}
    >
      <Pic id="larva" x={0} y={0} w={1124} />
      {scared > 0 && (
        <g opacity={scared}>
          <path d="M900 150q40 -40 90 -30" stroke="#3a2a08" strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d="M1060 90q12 30 0 48q-12 -18 0 -48z" fill="#bff0ff" stroke="#3a7a90" strokeWidth={5} />
          <path d="M1100 140q10 24 0 38q-10 -14 0 -38z" fill="#bff0ff" stroke="#3a7a90" strokeWidth={5} />
        </g>
      )}
    </g>
  );
};

/* ---------------- the butterfly: two painted wings that fold, and a thin body ---------------- */
export const Butterfly: React.FC<{
  t: number;
  x: number;
  y: number;
  h: number;
  a?: number;
  o?: number;
  seed?: number;
  rate?: number;
}> = ({t, x, y, h, a = 0, o = 1, seed = 0, rate = 1}) => {
  if (o <= 0) return null;
  const s = h / 816,
    f = 0.2 + 0.8 * Math.abs(Math.cos(t * 9 * rate + seed * 3));
  return (
    <g opacity={o} transform={`translate(${x} ${y + sn(t, 0.6, seed) * 10}) rotate(${a}) scale(${s})`}>
      <g transform={`scale(${f} 1)`}>
        <Pic id="wingleft" x={-545} y={-408} w={553} />
      </g>
      <g transform={`scale(${f} 1)`}>
        <Pic id="wingright" x={-8} y={-408} w={553} />
      </g>
      <path d="M-6 -230Q-40 -330 -70 -360M6 -230Q40 -330 70 -360" stroke="#2a1608" strokeWidth={9} fill="none" strokeLinecap="round" />
      <circle cx={-72} cy={-362} r={13} fill="#2a1608" />
      <circle cx={72} cy={-362} r={13} fill="#2a1608" />
      <ellipse cx={0} cy={-190} rx={26} ry={30} fill="#3a2414" stroke="#1a0c04" strokeWidth={6} />
      <ellipse cx={0} cy={0} rx={22} ry={220} fill="#4a2e18" stroke="#1a0c04" strokeWidth={6} />
      <path d="M-14 -120h28M-16 -40h32M-15 40h30M-12 120h24" stroke="#c88a4a" strokeWidth={5} />
    </g>
  );
};

/* ---------------- a fly, drawn here ---------------- */
export const Fly: React.FC<{
  t: number;
  x: number;
  y: number;
  s: number;
  flip?: boolean;
  o?: number;
  seed?: number;
}> = ({t, x, y, s, flip, o = 1, seed = 0}) => {
  if (o <= 0) return null;
  const f = Math.abs(Math.sin(t * 47 + seed));
  return (
    <g opacity={o} transform={`translate(${x} ${y + sn(t, 0.3, seed) * 5}) scale(${flip ? -s : s} ${s})`} stroke="#141c24" strokeWidth={3} strokeLinejoin="round">
      <g transform={`scale(1 ${0.3 + 0.7 * f})`}>
        <ellipse cx={-6} cy={-26} rx={30} ry={14} fill="#e8f6ff" opacity={0.7} transform="rotate(-24 -6 -26)" />
        <ellipse cx={-18} cy={-22} rx={26} ry={12} fill="#e8f6ff" opacity={0.55} transform="rotate(-40 -18 -22)" />
      </g>
      <path d="M-10 10l-10 20M2 12l-2 22M14 10l8 20" fill="none" strokeWidth={3} />
      <ellipse cx={-18} cy={2} rx={28} ry={16} fill="#465a6a" />
      <path d="M-34 -2h30M-36 8h32" stroke="#8aa0b0" strokeWidth={3} />
      <circle cx={12} cy={-2} r={14} fill="#2e3c48" />
      <circle cx={22} cy={-6} r={11} fill="#c8282c" />
      <circle cx={19} cy={-10} r={3} fill="#fff" stroke="none" />
    </g>
  );
};

/* ---------------- the flower bush: bald or blooming ---------------- */
/** x,y = the bottom middle; w = its width. bloom 0..1 opens the flowers from the middle outwards. */
export const Bush: React.FC<{
  t: number;
  id: string;
  x: number;
  y: number;
  w: number;
  bloom: number;
  flip?: boolean;
  o?: number;
}> = ({t, id, x, y, w, bloom, flip, o = 1}) => {
  if (o <= 0) return null;
  const k = w / 1144,
    b = cl(bloom);
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${sn(t, 3.7, w) * 0.8}) scale(${flip ? -k : k} ${k}) translate(-572 -790)`}>
      <ellipse cx={572} cy={790} rx={560} ry={40} fill="#1e4a12" opacity={0.3} />
      {b < 1 && <Pic id="baldbush" x={0} y={0} w={1145} />}
      {b > 0 && (
        <g>
          <clipPath id={id}>
            <circle cx={572} cy={430} r={20 + b * 760} />
          </clipPath>
          <g clipPath={`url(#${id})`}>
            <Pic id="bloom" x={0} y={0} w={1144} />
          </g>
        </g>
      )}
    </g>
  );
};

/* ---------------- small things ---------------- */
export const Pollen: React.FC<{
  x: number;
  y: number;
  r: number;
  o?: number;
  t?: number;
}> = ({x, y, r, o = 1, t = 0}) =>
  o <= 0 ? null : (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${t * 40})`}>
      {[...Array(8)].map((_, i) => (
        <path key={i} d={`M0 ${-r * 0.8}L${r * 0.18} ${-r * 1.25}L${-r * 0.18} ${-r * 1.25}Z`} fill="#e9a516" transform={`rotate(${i * 45})`} />
      ))}
      <circle r={r} fill="url(#gPollen)" stroke="#b56d06" strokeWidth={Math.max(1, r * 0.12)} />
      <circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.25} fill="#fff" opacity={0.8} />
    </g>
  );
export const Bubble: React.FC<{
  x: number;
  y: number;
  r: number;
  o?: number;
}> = ({x, y, r, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill="url(#gBubble)" stroke="#e8ffff" strokeWidth={Math.max(1.2, r * 0.1)} />
      <circle cx={x - r * 0.35} cy={y - r * 0.38} r={r * 0.22} fill="#fff" />
    </g>
  );
/** rising bubbles that never stop */
export const Bubbles: React.FC<{
  t: number;
  n: number;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  seed?: number;
  r?: number;
}> = ({t, n, x0, x1, y0, y1, seed = 0, r = 9}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const H = y1 - y0,
        sp = 70 + 90 * rnd(i + seed),
        y = y1 - ((rnd(i * 3 + seed) * H + t * sp) % H),
        x = mix(x0, x1, rnd(i * 7 + seed)) + sn(t, 1.8, rnd(i)) * 12;
      return <Bubble key={i} x={x} y={y} r={r * (0.5 + rnd(i * 5 + seed))} o={0.85 * cl((y1 - y) / 80) * cl((y - y0) / 80)} />;
    })}
  </g>
);
/** rings spreading on the water from x,y, starting at a */
export const Ripples: React.FC<{
  t: number;
  a: number;
  x: number;
  y: number;
  r?: number;
  n?: number;
  sq?: number;
}> = ({t, a, x, y, r = 160, n = 3, sq = 0.28}) => (
  <g fill="none">
    {[...Array(n)].map((_, i) => {
      const p = (t - a - i * 0.28) / 1.6;
      if (p < 0 || p > 1) return null;
      return <ellipse key={i} cx={x} cy={y} rx={r * p} ry={r * p * sq} stroke="#ffffff" strokeWidth={6 * (1 - p) + 1} opacity={0.85 * (1 - p)} />;
    })}
  </g>
);
/** a burst of drops from the water at moment a */
export const Splash: React.FC<{
  t: number;
  a: number;
  x: number;
  y: number;
  s?: number;
  n?: number;
  seed?: number;
}> = ({t, a, x, y, s = 1, n = 14, seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > 1.2) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const ang = -Math.PI / 2 + (rnd(i + seed) - 0.5) * 2.2,
          v = (380 + 420 * rnd(i * 3 + seed)) * s,
          px = x + Math.cos(ang) * v * d,
          py = y + Math.sin(ang) * v * d + 900 * s * d * d,
          r = (8 + 10 * rnd(i * 5 + seed)) * s * (1 - d / 1.2);
        return py > y + 10 ? null : <ellipse key={i} cx={px} cy={py} rx={r * 0.8} ry={r} fill="#e8fbff" stroke="#5ab8d8" strokeWidth={2.5} />;
      })}
    </g>
  );
};

/* ---------------- the detective thread ---------------- */
/** a red thread through the points, sagging a little; `wave` shifts each knot up or down; `draw` 0..1 unrolls it */
export const Thread: React.FC<{
  t: number;
  pts: P[];
  draw?: number;
  sag?: number;
  glow?: number;
  c?: string;
  w?: number;
  pins?: boolean;
}> = ({t, pts, draw = 1, sag = 40, glow = 0, c = RED, w = 7, pins = true}) => {
  if (draw <= 0 || pts.length < 2) return null;
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1],
      [bx, by] = pts[i];
    d += `Q${(ax + bx) / 2} ${(ay + by) / 2 + sag + sn(t, 2.6, i * 0.3) * 4} ${bx} ${by}`;
  }
  return (
    <g>
      {glow > 0 && <path d={d} stroke="#ffe27a" strokeWidth={w * 5} fill="none" opacity={glow * 0.45} strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 2`} />}
      <path d={d} stroke="#5a0610" strokeWidth={w + 4} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 2`} />
      <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 2`} />
      <path d={d} stroke="#ff9aa6" strokeWidth={w * 0.3} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 2`} opacity={0.7} transform="translate(0 -2)" />
      {pins &&
        pts.map(([x, y], i) =>
          i / (pts.length - 1) <= draw + 0.01 ? (
            <g key={i}>
              <circle cx={x + 3} cy={y + 4} r={w * 1.6} fill="#000" opacity={0.25} />
              <circle cx={x} cy={y} r={w * 1.6} fill="#ffd23a" stroke="#8a5a06" strokeWidth={2.5} />
              <circle cx={x - w * 0.5} cy={y - w * 0.5} r={w * 0.5} fill="#fff" />
            </g>
          ) : null,
        )}
    </g>
  );
};

/* a round clue card with one of the creatures in it */
export type Who = 'fish' | 'larva' | 'dragonfly' | 'bee' | 'flower' | 'pollen' | 'seed' | 'butterfly' | 'fly';
export const Badge: React.FC<{
  t: number;
  who: Who;
  x: number;
  y: number;
  r: number;
  p?: number;
  tint?: string;
  dim?: number;
  seed?: number;
}> = ({t, who, x, y, r, p = 1, tint = '#ff7a5a', dim = 0, seed = 0}) => {
  if (p <= 0) return null;
  const id = 'bd' + who + seed;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.4, seed) * 4}) scale(${p}) rotate(${sn(t, 3.1, seed) * 2})`}>
      <circle cx={6} cy={10} r={r} fill="#0b2531" opacity={0.25} />
      <circle r={r} fill="url(#gCard)" stroke={tint} strokeWidth={r * 0.12} />
      <clipPath id={id}>
        <circle r={r * 0.86} />
      </clipPath>
      <g clipPath={`url(#${id})`} opacity={1 - dim * 0.6}>
        <circle r={r} fill="#d9f4f2" />
        {who === 'fish' && <Fish t={t} id={id + 'f'} x={0} y={0} w={r * 1.6} mood="happy" />}
        {who === 'larva' && <Larva t={t} x={0} y={r * 0.05} w={r * 1.6} />}
        {who === 'dragonfly' && <Dragonfly t={t} x={-r * 0.1} y={r * 0.2} w={r * 1.7} hover={0.6} seed={seed} />}
        {who === 'bee' && <Bee t={t} x={0} y={r * 0.05} w={r * 1.4} seed={seed} />}
        {who === 'flower' && <Bush t={t} id={id + 'b'} x={0} y={r * 0.6} w={r * 1.8} bloom={1} />}
        {who === 'butterfly' && <Butterfly t={t} x={0} y={0} h={r * 1.2} seed={seed} />}
        {who === 'fly' && <Fly t={t} x={0} y={0} s={r / 40} />}
        {who === 'pollen' && [0, 1, 2, 3, 4].map((i) => <Pollen key={i} x={(rnd(i + 3) - 0.5) * r} y={(rnd(i + 9) - 0.5) * r} r={r * 0.2} t={t} />)}
        {who === 'seed' && <Seed x={0} y={0} s={r / 50} />}
      </g>
      {dim > 0 && (
        <path d={`M${-r * 0.6} ${-r * 0.6}L${r * 0.6} ${r * 0.6}M${r * 0.6} ${-r * 0.6}L${-r * 0.6} ${r * 0.6}`} stroke="#e0283f" strokeWidth={r * 0.14} strokeLinecap="round" opacity={dim} />
      )}
    </g>
  );
};
export const Seed: React.FC<{
  x: number;
  y: number;
  s: number;
  o?: number;
}> = ({x, y, s, o = 1}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-20)`} opacity={o}>
      <path d="M0 -34C26 -30 30 10 0 34C-30 10 -26 -30 0 -34Z" fill="#a86a2a" stroke="#4a2a08" strokeWidth={4} />
      <path d="M-8 -20C2 -18 6 0 -4 18" stroke="#e0b07a" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );

/** an up or down arrow beside a badge: more or fewer */
export const MoreLess: React.FC<{
  x: number;
  y: number;
  up: boolean;
  p: number;
  s?: number;
}> = ({x, y, up, p, s = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * pr(p, 0, 1, back)}) ${up ? '' : 'rotate(180)'}`}>
      <path d="M0 -44L34 0H14V40H-14V0H-34Z" fill={up ? '#3cc26a' : '#ff5a4a'} stroke={up ? '#145a2a' : '#7a1010'} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-6 -30L-20 -4" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
    </g>
  );

/* ---------------- a wooden sign on a stake by each pond ---------------- */
export const Stake: React.FC<{
  t: number;
  x: number;
  y: number;
  s: number;
  text: string;
  p?: number;
}> = ({t, x, y, s, text, p = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 3, x) * 1.2}) scale(1 ${p})`}>
      <ellipse cx={0} cy={0} rx={40} ry={8} fill="#1e3a0e" opacity={0.35} />
      <rect x={-9} y={-170} width={18} height={170} fill="url(#gStake)" stroke="#4a2a08" strokeWidth={4} />
      <rect x={-80} y={-250} width={160} height={100} rx={14} fill="url(#gCard)" stroke="#8d5524" strokeWidth={7} />
      <text x={0} y={-180} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={62} fill="#7a3a10">
        {text}
      </text>
    </g>
  );

/* ---------------- under the water ---------------- */
/** sunbeams that sway down through water */
export const Beams: React.FC<{
  t: number;
  n?: number;
  o?: number;
  x0?: number;
  x1?: number;
}> = ({t, n = 6, o = 1, x0 = 200, x1 = 1700}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={o}>
    {[...Array(n)].map((_, i) => {
      const x = mix(x0, x1, (i + 0.5) / n) + sn(t, 6 + i, i * 0.2) * 40,
        w = 60 + 70 * rnd(i),
        op = 0.35 + 0.25 * sn(t, 3 + rnd(i) * 3, rnd(i));
      return <path key={i} d={`M${x - w / 2} -40H${x + w / 2}L${x + w * 1.8 + 160} 1100H${x - w * 0.4 + 160}Z`} fill="url(#gBeam)" opacity={op} />;
    })}
  </g>
);
/** water weeds in front: long ribbons that sway more towards the tip */
export const Weeds: React.FC<{
  t: number;
  xs: number[];
  y: number;
  h: number;
  seed?: number;
  o?: number;
}> = ({t, xs, y, h, seed = 0, o = 1}) => (
  <g opacity={o}>
    {xs.map((x, i) => {
      const hh = h * (0.7 + 0.5 * rnd(i + seed)),
        w = 22 + 16 * rnd(i * 5 + seed),
        ph = rnd(i * 3 + seed),
        per = 2.6 + rnd(i) * 1.5,
        N = 12,
        L: [number, number][] = [],
        R: [number, number][] = [],
        C: [number, number][] = [];
      for (let k = 0; k <= N; k++) {
        const q = k / N,
          cx = x + Math.sin(q * 3 + ph * 6) * 26 * q + sn(t, per, ph + q * 0.35) * 70 * q * q,
          cy = y - hh * q,
          ww = w * (1 - q * 0.85) * (0.8 + 0.3 * Math.sin(q * 9 + ph * 4));
        L.push([cx - ww, cy]);
        R.push([cx + ww, cy]);
        C.push([cx, cy]);
      }
      const d =
        'M' +
        L.map((p) => p.join(' ')).join('L') +
        'L' +
        R.reverse()
          .map((p) => p.join(' '))
          .join('L') +
        'Z';
      const tone = ['#3f9a3a', '#5cb848', '#2f8a46'][i % 3];
      return (
        <g key={i}>
          <path d={d} fill={tone} stroke="#164a1e" strokeWidth={4} strokeLinejoin="round" />
          <path
            d={
              'M' +
              C.slice(0, N)
                .map((p) => `${p[0] - 4} ${p[1]}`)
                .join('L')
            }
            stroke="#c8f59a"
            strokeWidth={4}
            fill="none"
            opacity={0.55}
          />
        </g>
      );
    })}
  </g>
);
/** a wavy water surface that wipes up the screen: everything below `y` shows `children` */
export const Surface: React.FC<{
  t: number;
  id: string;
  y: number;
  children: any;
  amp?: number;
}> = ({t, id, y, children, amp = 22}) => {
  if (y > 1140) return null;
  let d = `M-20 1120V${y}`;
  for (let x = -20; x <= 1960; x += 60) d += `L${x} ${y + Math.sin(x / 110 + t * 5) * amp + Math.sin(x / 47 - t * 3) * amp * 0.4}`;
  d += 'V1120Z';
  let edge = '';
  for (let x = -20; x <= 1960; x += 60) edge += `${x === -20 ? 'M' : 'L'}${x} ${y + Math.sin(x / 110 + t * 5) * amp + Math.sin(x / 47 - t * 3) * amp * 0.4}`;
  return (
    <g>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {y > -40 && (
        <g>
          <path d={edge} stroke="#ffffff" strokeWidth={14} fill="none" opacity={0.9} />
          <path d={edge} stroke="#7fe0f0" strokeWidth={34} fill="none" opacity={0.35} transform="translate(0 18)" />
        </g>
      )}
    </g>
  );
};
/** a round window that opens on another place */
export const Iris: React.FC<{
  id: string;
  x: number;
  y: number;
  p: number;
  children: any;
  c?: string;
}> = ({id, x, y, p, children, c = '#ffd23a'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 6} />}
    </g>
  );
/** speed lines for a whip pan */
export const Whip: React.FC<{t: number; a: number; d?: number}> = ({t, a, d = 0.4}) => {
  const p = (t - a) / d;
  if (p < 0 || p > 1) return null;
  const o = Math.sin(p * Math.PI);
  return (
    <g opacity={o}>
      <rect width={1920} height={1080} fill="#fff8e0" opacity={0.35} />
      {[...Array(22)].map((_, i) => (
        <rect key={i} x={-200 + rnd(i) * 1900 - p * 600} y={rnd(i * 3) * 1080} width={300 + rnd(i * 7) * 600} height={6 + rnd(i * 5) * 14} rx={8} fill="#ffffff" opacity={0.7} />
      ))}
    </g>
  );
};
/** warm late-afternoon light over everything */
export const Golden: React.FC<{o: number}> = ({o}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <defs>
        <radialGradient id="gGold" cx=".15" cy=".1" r="1.1">
          <stop offset="0" stopColor="#fff0b0" stopOpacity=".9" />
          <stop offset=".5" stopColor="#ffb850" stopOpacity=".35" />
          <stop offset="1" stopColor="#ff7a3a" stopOpacity=".25" />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#gGold)" style={{mixBlendMode: 'overlay'}} opacity={0.6} />
      <rect width={1920} height={1080} fill="#ff9a40" opacity={0.18} style={{mixBlendMode: 'multiply'}} />
      <circle cx={140} cy={60} r={520} fill="url(#gSun)" opacity={0.7} />
    </g>
  );
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
