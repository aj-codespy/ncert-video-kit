// The cast, props and diagrams of "How Can a Football Turn a Corner in the Air?". People and places are painted; the ball, the air and every prop are drawn here.
import React from 'react';
import {Glow, GOLD, Pic, Txt, back, blink, cl, eio, eo, fontFamily, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INK = '#1c2340'; // the navy outline used on everything drawn in code
export const BLUE = '#1f4fb8', // Mira's royal blue
  CRIMSON = '#c8283a',
  SKY = '#8fd3f0',
  LOWC = '#5ab8ff', // low pressure: cool blue
  HIGHC = '#ff6a4a'; // high pressure: warm red

const skin = {skin: '#c8875a', brow: '#20161a'};
const PEOPLE = {
  mira_stand: {face: [332, 205, 32], ...skin, size: 1.35},
  mira_kick: {face: [636, 242, 28], ...skin, size: 1.22, tilt: 8},
  mira_oops: {face: [284, 270, 32], ...skin, size: 1.35, tilt: 6},
  mira_cheer: {face: [274, 292, 30], ...skin, size: 1.3, tilt: -12},
  dadi_talk: {face: [307, 162, 40], skin: '#b97c55', brow: '#8b8f98', mouth: false, size: 1},
  dadi_blow: {face: [434, 166, 29], skin: '#b97c55', brow: '#8b8f98', mouth: false, size: 0.95},
  boy_wall: {face: [275, 196, 34], ...skin, size: 1.35},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'boy_wall');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/** the screen place of a point pinned to a painting drawn with <Place v d> (the same clamping as Place) */
export const pp = (v: View, d: number, x: number, y: number): P => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z,
    cx = 960 + cl((v.cx - 960) * d, -X, X),
    cy = 540 + cl((v.cy - 540) * d, -Y, Y);
  return [960 + (x - cx) * z, 540 + (y - cy) * z];
};

/** Dadi: the painted grandmother, with eyes behind her painted glasses and a mouth drawn here */
export const Dadi: React.FC<{t: number; id: 'dadi_talk' | 'dadi_blow'; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; puff?: number}> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, puff = 1}) => {
  const k = gh / 1506,
    blow = id === 'dadi_blow',
    [mx, my] = blow ? [454, 244] : [312, 238];
  const smile = mood === 'happy' || mood === 'happy2' || mood === 'laugh';
  return (
    <g transform={`rotate(${a} ${x} ${y})`}>
      <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} flip={flip} seed={0.8} />
      <g transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k}) translate(${-(blow ? 661 : 674) / 2} ${-(blow ? 1408 : 1435)})`}>
        {blow ? (
          <g>
            <ellipse cx={mx} cy={my} rx={9 + 3 * puff} ry={8 + 2 * puff} fill="#a04a4a" stroke="#6b2a2a" strokeWidth={3} />
            <ellipse cx={mx} cy={my} rx={4} ry={4} fill="#4a1820" />
          </g>
        ) : mood === 'shock' ? (
          <ellipse cx={mx} cy={my} rx={8} ry={11} fill="#6b2230" />
        ) : (
          <path d={`M${mx - 18} ${my - 3}Q${mx} ${my + (smile ? 14 : 8)} ${mx + 18} ${my - 4}`} stroke="#7c2f33" strokeWidth={5} fill="none" strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};

/** shared colours; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="pBall" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f1f4fa" />
      <stop offset="1" stopColor="#aebbd6" />
    </radialGradient>
    <radialGradient id="pPanel" cx=".4" cy=".3" r=".9">
      <stop offset="0" stopColor="#4f82e8" />
      <stop offset="1" stopColor="#163a8c" />
    </radialGradient>
    <radialGradient id="pAir" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#d6f3ff" />
      <stop offset="1" stopColor="#7cc6ea" />
    </radialGradient>
    <radialGradient id="pAirHot" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#fff4ec" />
      <stop offset=".5" stopColor="#ffd0b8" />
      <stop offset="1" stopColor="#ff8a66" />
    </radialGradient>
    <linearGradient id="pGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0a8" />
      <stop offset=".5" stopColor="#f2b52c" />
      <stop offset="1" stopColor="#b07812" />
    </linearGradient>
    <linearGradient id="pCrim" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff7a7a" />
      <stop offset=".5" stopColor="#d8323f" />
      <stop offset="1" stopColor="#8e1626" />
    </linearGradient>
    <linearGradient id="pRoyal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7fb0ff" />
      <stop offset=".5" stopColor="#2a62d6" />
      <stop offset="1" stopColor="#163a8c" />
    </linearGradient>
    <linearGradient id="pPaper" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fffdf6" />
      <stop offset=".7" stopColor="#f6efdc" />
      <stop offset="1" stopColor="#e2d6b8" />
    </linearGradient>
    <linearGradient id="pWing" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".55" stopColor="#dfe7f2" />
      <stop offset="1" stopColor="#9fb0c8" />
    </linearGradient>
    <linearGradient id="pGlass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".85" />
      <stop offset=".25" stopColor="#d9f4ff" stopOpacity=".45" />
      <stop offset=".8" stopColor="#bfe8ff" stopOpacity=".35" />
      <stop offset="1" stopColor="#8fcbea" stopOpacity=".7" />
    </linearGradient>
    <linearGradient id="pCake" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd6e6" />
      <stop offset="1" stopColor="#e889b0" />
    </linearGradient>
    <linearGradient id="pCream" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#f3e6d2" />
    </linearGradient>
    <linearGradient id="pLilo" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd56a" />
      <stop offset="1" stopColor="#f08a1c" />
    </linearGradient>
    <linearGradient id="pSepia" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fbf0d6" />
      <stop offset="1" stopColor="#ecd8a8" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe9a0" />
      <stop offset=".5" stopColor="#e0a030" />
      <stop offset="1" stopColor="#8d5712" />
    </linearGradient>
    <linearGradient id="pBoot" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffb08a" />
      <stop offset="1" stopColor="#e8582e" />
    </linearGradient>
    <radialGradient id="pLow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor={LOWC} stopOpacity=".55" />
      <stop offset="1" stopColor={LOWC} stopOpacity="0" />
    </radialGradient>
    <radialGradient id="pLowSky" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor="#f2fdff" stopOpacity=".85" />
      <stop offset=".6" stopColor="#c8f2ff" stopOpacity=".5" />
      <stop offset="1" stopColor="#c8f2ff" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="pHigh" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor={HIGHC} stopOpacity=".55" />
      <stop offset="1" stopColor={HIGHC} stopOpacity="0" />
    </radialGradient>
  </defs>
);

/** a pale wash that turns a painting into the background of a diagram, still bright */
export const Veil: React.FC<{o?: number}> = ({o = 0.55}) => <rect x={-200} y={-200} width={2320} height={1480} fill="#f4fbff" opacity={o} />;

/* ---------------- the football ---------------- */
const pent = (r: number) =>
  [...Array(5)].map((_, i) => `${Math.cos(((i * 72 - 90) * Math.PI) / 180) * r},${Math.sin(((i * 72 - 90) * Math.PI) / 180) * r}`).join(' ');
/** the football: white with royal blue panels. spin = degrees it has turned (negative = anticlockwise on screen); nose = draw a face on its front, pointing that way (degrees) */
export const Ball: React.FC<{x: number; y: number; r: number; spin?: number; nose?: number; mood?: 'calm' | 'happy' | 'shock'; blur?: number; o?: number; seams?: number}> = ({x, y, r, spin = 0, nose, mood = 'calm', blur = 0, o = 1, seams = 0}) => {
  if (r <= 0 || o <= 0) return null;
  const id = 'bc' + Math.round(x * 7 + y * 3 + r);
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle r={r} fill="url(#pBall)" />
      <g clipPath={`url(#${id})`} transform={`rotate(${spin})`}>
        <polygon points={pent(r * 0.34)} fill="url(#pPanel)" stroke={INK} strokeWidth={r * 0.035} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4].map((i) => {
          const g = ((i * 72 - 90) * Math.PI) / 180;
          return (
            <g key={i}>
              <path d={`M${Math.cos(g) * r * 0.34} ${Math.sin(g) * r * 0.34}L${Math.cos(g) * r * 0.66} ${Math.sin(g) * r * 0.66}`} stroke={INK} strokeWidth={r * 0.03} opacity={0.6} />
              <g transform={`translate(${Math.cos(g + Math.PI / 5) * r * 0.98} ${Math.sin(g + Math.PI / 5) * r * 0.98}) rotate(${i * 72 + 36})`}>
                <polygon points={pent(r * 0.3)} fill="url(#pPanel)" stroke={INK} strokeWidth={r * 0.035} strokeLinejoin="round" />
              </g>
            </g>
          );
        })}
        {seams > 0 && (
          <g opacity={seams}>
            {/* raised stitching and a pimpled skin: a rough ball */}
            <polygon points={pent(r * 0.4)} fill="none" stroke="#ffffff" strokeWidth={r * 0.035} strokeDasharray={`${r * 0.035} ${r * 0.04}`} />
            {[...Array(28)].map((_, i) => (
              <circle key={i} cx={Math.cos(i * 2.4) * r * (0.45 + 0.45 * ((i * 7) % 10) / 10)} cy={Math.sin(i * 2.4) * r * (0.45 + 0.45 * ((i * 7) % 10) / 10)} r={r * 0.022} fill="#3a4a7a" opacity={0.55} />
            ))}
          </g>
        )}
      </g>
      {/* shading: light from the upper left */}
      <circle r={r} fill="none" stroke="#5a6a9a" strokeOpacity=".25" strokeWidth={r * 0.18} transform={`translate(${r * 0.06} ${r * 0.06})`} clipPath={`url(#${id})`} />
      <ellipse cx={-r * 0.36} cy={-r * 0.42} rx={r * 0.24} ry={r * 0.14} fill="#fff" opacity={0.75} transform={`rotate(-35 ${-r * 0.36} ${-r * 0.42})`} />
      {blur > 0 && <circle r={r} fill="#eef3ff" opacity={blur * 0.55} />}
      <circle r={r} fill="none" stroke={INK} strokeWidth={Math.max(2.5, r * 0.06)} />
      {nose !== undefined && (
        <g transform={`rotate(${nose})`}>
          {/* a face on the front of the ball: it looks the way the front points */}
          <g transform={`translate(${r * 0.5} 0) rotate(90)`}>
            <ellipse cx={0} cy={r * 0.08} rx={r * 0.5} ry={r * 0.34} fill="#fff" opacity={0.9} />
            {[-1, 1].map((d) => (
              <g key={d}>
                <ellipse cx={d * r * 0.2} cy={0} rx={r * 0.1} ry={mood === 'shock' ? r * 0.15 : r * 0.13} fill="#fff" stroke={INK} strokeWidth={r * 0.03} />
                <circle cx={d * r * 0.2} cy={-r * 0.04} r={r * 0.06} fill={INK} />
              </g>
            ))}
            <path d={`M${-r * 0.06} ${-r * 0.22}L0 ${-r * 0.34}L${r * 0.06} ${-r * 0.22}Z`} fill="#ff9a6a" stroke={INK} strokeWidth={r * 0.025} strokeLinejoin="round" />
            {mood === 'shock' ? (
              <ellipse cx={0} cy={r * 0.24} rx={r * 0.06} ry={r * 0.08} fill="#6b2230" />
            ) : (
              <path d={`M${-r * 0.12} ${r * 0.2}Q0 ${r * (mood === 'happy' ? 0.34 : 0.28)} ${r * 0.12} ${r * 0.2}`} stroke={INK} strokeWidth={r * 0.035} fill="none" strokeLinecap="round" />
            )}
          </g>
        </g>
      )}
    </g>
  );
};
/** a soft shadow on the ground under something */
export const Shadow: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.32}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.22} fill="#24406a" opacity={o} />;

/** curved motion lines behind something moving towards angle a (degrees) */
export const Whoosh: React.FC<{x: number; y: number; a: number; r: number; o?: number; t: number}> = ({x, y, a, r, o = 1, t}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} strokeLinecap="round" fill="none">
      {[-0.6, 0, 0.6].map((k, i) => (
        <path key={i} d={`M${-r * 1.2} ${k * r}L${-r * (2.4 + 0.5 * Math.abs(sn(t, 0.3, i * 0.3)))} ${k * r}`} stroke="#ffffff" strokeWidth={r * 0.16} opacity={0.85} />
      ))}
    </g>
  );

/* ---------------- the air ---------------- */
/** one molecule of air, far too big (not to scale); warm = squeezed, slow, pushing hard */
export const Air: React.FC<{x: number; y: number; r?: number; face?: boolean; warm?: boolean; o?: number; look?: number; t?: number; stretch?: number; a?: number}> = ({x, y, r = 14, face, warm, o = 1, look = 0, t = 0, stretch = 1, a = 0}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${stretch} ${1 / Math.sqrt(stretch)})`} opacity={o}>
      <circle r={r} fill={warm ? 'url(#pAirHot)' : 'url(#pAir)'} stroke={warm ? '#b04a2a' : '#2d6a8a'} strokeWidth={Math.max(1.6, r * 0.14)} />
      {face && r > 9 && (
        <g>
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * r * 0.32 + look * r * 0.12} cy={-r * 0.08} rx={r * 0.12} ry={r * 0.18 * (1 - blink(t, x * 0.01))} fill={INK} />
          ))}
          <path d={`M${-r * 0.2} ${r * 0.28}Q0 ${r * 0.44} ${r * 0.2} ${r * 0.28}`} stroke={INK} strokeWidth={r * 0.09} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );

/** a fat shaded arrow from x,y pointing at angle a (degrees), l long */
export const Push: React.FC<{x: number; y: number; a: number; l: number; w?: number; c?: string; o?: number}> = ({x, y, a, l, w = 26, c = GOLD, o = 1}) => {
  if (l <= 2 || o <= 0) return null;
  const h = Math.min(l * 0.55, w * 1.7);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <path d={`M0 ${-w / 2}L${l - h} ${-w / 2}L${l - h} ${-w * 1.05}L${l} 0L${l - h} ${w * 1.05}L${l - h} ${w / 2}L0 ${w / 2}Z`} fill={c} stroke={INK} strokeWidth={Math.max(3, w * 0.2)} strokeLinejoin="round" />
      <path d={`M${w * 0.3} ${-w * 0.22}L${l - h - w * 0.1} ${-w * 0.22}`} stroke="#fff" strokeWidth={w * 0.2} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

/** a streamline: a path with dashes running along it; speed in px/s */
export const Flow: React.FC<{t: number; d: string; speed: number; c?: string; w?: number; o?: number; dash?: number}> = ({t, d, speed, c = '#ffffff', w = 6, o = 1, dash = 40}) =>
  o <= 0 ? null : (
    <g opacity={o} fill="none" strokeLinecap="round">
      <path d={d} stroke={c} strokeWidth={w * 2.2} opacity={0.18} />
      <path d={d} stroke={c} strokeWidth={w} strokeDasharray={`${dash} ${dash * 0.8}`} strokeDashoffset={-t * speed} />
    </g>
  );

/** small words on a white pill, with no outline on the letters */
export const Tagline: React.FC<{x: number; y: number; s?: number; c?: string; bg?: string; o?: number; children: string}> = ({x, y, s = 40, c = INK, bg = '#ffffff', o = 1, children}) => {
  if (o <= 0) return null;
  const w = children.length * s * 0.6 + s;
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.8} fill={bg} opacity={0.92} stroke={INK} strokeWidth={3} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};

/* ---------------- the five brothers ---------------- */
/** music notes rising from a point */
export const Notes: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number}> = ({t, a, b = 1e9, x, y, s = 1}) => {
  if (t < a) return null;
  const fade = 1 - pr(t, b, b + 0.4);
  return (
    <g opacity={fade}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const q = (t - a - i * 0.45) / 1.8;
        if (q < 0) return null;
        const f = q % 1;
        return (
          <g key={i} transform={`translate(${x + sn(f * 2, 1, i * 0.3) * 30 * s + i * 8} ${y - f * 170 * s}) rotate(${sn(t, 1.3, i) * 15}) scale(${s})`} opacity={Math.sin(f * Math.PI)}>
            <path d={i % 2 ? 'M0 0V-38L22 -44V-6' : 'M0 0V-40'} stroke={INK} strokeWidth={5} fill="none" />
            <ellipse cx={-7} cy={2} rx={10} ry={7.5} fill={i % 3 ? GOLD : '#ff6aa8'} stroke={INK} strokeWidth={3.5} transform="rotate(-20 -7 2)" />
            {i % 2 ? <ellipse cx={15} cy={-4} rx={10} ry={7.5} fill={GOLD} stroke={INK} strokeWidth={3.5} transform="rotate(-20 15 -4)" /> : <path d="M0 -40Q14 -30 12 -16" stroke={INK} strokeWidth={5} fill="none" />}
          </g>
        );
      })}
    </g>
  );
};
/** one brother: always the same drawing; bob = head bob for humming; tip = leans back laughing */
export const Brother: React.FC<{t: number; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; bob?: number; tip?: number; seed?: number; o?: number}> = ({t, x, y, gh, mood = 'sly', lx = 0, ly = 0, bob = 0, tip = 0, seed = 0.3, o = 1}) => (
  <g opacity={o}>
    <Shadow x={x + gh * 0.03} y={y} w={gh * 0.17} o={0.3} />
    <Kid t={t} id="boy_wall" x={x} y={y + Math.abs(sn(t, 0.55)) * bob * -5} gh={gh} mood={mood} lx={lx} ly={ly} a={sn(t, 1.1) * bob * 2.5 - tip * 6} seed={seed} />
  </g>
);
/** the wall: five identical brothers side by side; f(i) can change any one of them */
export const Wall: React.FC<{t: number; x: number; y: number; gh: number; gap?: number; f?: (i: number) => Partial<React.ComponentProps<typeof Brother>>}> = ({t, x, y, gh, gap, f}) => {
  const g = gap ?? gh * 0.33;
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <Brother key={i} t={t} x={x + (i - 2) * g} y={y} gh={gh} seed={0.3} {...(f ? f(i) : {})} />
      ))}
    </g>
  );
};

/* ---------------- props ---------------- */
/** a paper aeroplane flying towards angle a */
export const PaperPlane: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
    <path d="M60 0L-50 -26L-20 0Z" fill="#ffffff" />
    <path d="M60 0L-20 0L-40 22Z" fill="#dfe8f5" />
    <path d="M60 0L-20 0L-30 8Z" fill="#b8c8de" />
  </g>
);
/** a sheet of paper hanging from (x, y); bend > 0 swings the bottom towards +x; face = little auntie face */
export const Sheet: React.FC<{t: number; x: number; y: number; h: number; w?: number; bend: number; face?: number; side?: 1 | -1}> = ({t, x, y, h, w = 16, bend, face = 0, side = 1}) => {
  const bx = x + bend * h * 0.55 + sn(t, 0.9, x * 0.01) * 3,
    by = y + h * (1 - Math.abs(bend) * 0.12),
    cx = x + bend * h * 0.12;
  const d = `M${x - w / 2} ${y}Q${cx - w / 2} ${y + h * 0.55} ${bx - w / 2} ${by}L${bx + w / 2} ${by}Q${cx + w / 2} ${y + h * 0.55} ${x + w / 2} ${y}Z`;
  const fx = mix(x, bx, 0.45),
    fy = mix(y, by, 0.42);
  return (
    <g>
      <path d={d} fill="url(#pPaper)" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {face > 0 && (
        <g transform={`translate(${fx} ${fy}) scale(${face})`}>
          {/* a gossiping auntie: wide eyes glancing at the other sheet, raised brows, a little "o" */}
          {[-1, 1].map((k) => (
            <g key={k}>
              <ellipse cx={k * 7} cy={-6} rx={4.6} ry={6} fill="#ffffff" stroke={INK} strokeWidth={1.6} />
              <circle cx={k * 7 + side * 1.8} cy={-5} r={2.8} fill={INK} />
              <path d={`M${k * 7 - 5} ${-16 - (k === side ? 2 : 0)}L${k * 7 + 5} ${-15}`} stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
            </g>
          ))}
          <ellipse cx={side * 2} cy={10} rx={3.6} ry={5} fill="#7a2236" />
          <circle cx={-11} cy={4} r={3} fill="#ff9aa8" opacity={0.6} />
          <circle cx={11} cy={4} r={3} fill="#ff9aa8" opacity={0.6} />
        </g>
      )}
    </g>
  );
};
/** a gauge: p = 0..1 how hard the air pushes */
export const Gauge: React.FC<{x: number; y: number; r?: number; p: number; label?: string}> = ({x, y, r = 70, p, label}) => {
  const g = mix(-130, 130, cl(p));
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
      <rect x={-12} y={r * 0.8} width={24} height={r * 0.7} fill="url(#pBrass)" />
      <circle r={r + 10} fill="url(#pBrass)" />
      <circle r={r} fill="#fffaf0" />
      {[...Array(9)].map((_, i) => (
        <rect key={i} x={-3} y={-r + 6} width={6} height={i % 2 ? 10 : 18} fill={INK} stroke="none" transform={`rotate(${-130 + i * 32.5})`} />
      ))}
      <path d={`M${-r * 0.75} ${r * 0.3}A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.3} ${-r * 0.72}`} stroke={LOWC} strokeWidth={9} fill="none" />
      <path d={`M${r * 0.3} ${-r * 0.72}A${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.75} ${r * 0.3}`} stroke={HIGHC} strokeWidth={9} fill="none" />
      <path d={`M-6 0L0 ${-r * 0.82}L6 0Z`} fill={CRIMSON} strokeWidth={3} transform={`rotate(${g})`} />
      <circle r={9} fill={INK} />
      {label && (
        <text y={r * 0.55} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.3} fill={INK} stroke="none">
          {label}
        </text>
      )}
    </g>
  );
};
/** the shape of a wing cut across: curved top, flatter bottom; chord c, at x,y (leading edge) */
export const foil = (x: number, y: number, c: number) =>
  `M${x} ${y}C${x + c * 0.05} ${y - c * 0.16} ${x + c * 0.35} ${y - c * 0.2} ${x + c * 0.55} ${y - c * 0.15}C${x + c * 0.75} ${y - c * 0.1} ${x + c * 0.92} ${y - c * 0.03} ${x + c} ${y + c * 0.02}C${x + c * 0.7} ${y + c * 0.04} ${x + c * 0.3} ${y + c * 0.06} ${x + c * 0.08} ${y + c * 0.05}C${x + c * 0.02} ${y + c * 0.04} ${x - c * 0.005} ${y + c * 0.02} ${x} ${y}Z`;

/** an airliner seen from the side, facing right; w = length */
export const Jet: React.FC<{x: number; y: number; w: number; t: number; a?: number}> = ({x, y, w, t, a = 0}) => {
  const k = w / 1000;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <path d="M-420 -10L-470 -190L-400 -190L-300 -40Z" fill="url(#pRoyal)" />
      <path d="M-430 10L-520 60L-470 60L-360 20Z" fill="#cfd9e8" />
      <path d="M-470 0Q-480 -50 -380 -55L380 -55Q470 -55 500 0Q470 55 380 55L-380 55Q-460 50 -470 0Z" fill="url(#pWing)" />
      <path d="M-380 18L400 18Q440 18 470 24" stroke={BLUE} strokeWidth={14} fill="none" />
      <path d="M410 -40Q450 -38 470 -16L420 -16Z" fill="#2b3e66" strokeWidth={4} />
      {[...Array(16)].map((_, i) => (
        <rect key={i} x={-300 + i * 42} y={-30} width={20} height={22} rx={8} fill="#2b3e66" strokeWidth={3} />
      ))}
      <path d="M-40 25L-250 150L-170 150L120 30Z" fill="url(#pWing)" />
      <g transform="translate(-60 95)">
        <rect x={-70} y={-24} width={150} height={48} rx={24} fill="#dfe7f2" />
        <ellipse cx={80} cy={0} rx={8} ry={22} fill="#2b3e66" strokeWidth={3} />
        <circle cx={-80} cy={0} r={4} fill="#ffd23a" stroke="none" opacity={0.5 + 0.5 * Math.abs(sn(t, 0.2))} />
      </g>
    </g>
  );
};

/** the birthday cake: two tiers, with candles; splat = 0..1 the ball has landed in it */
export const Cake: React.FC<{t: number; x: number; y: number; s?: number; splat?: number}> = ({t, x, y, s = 1, splat = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={130} ry={22} fill="#e8e8f2" />
    <ellipse cx={0} cy={0} rx={118} ry={18} fill="#ffffff" />
    <path d="M-100 -2V-90Q0 -110 100 -90V-2Q0 18 -100 -2Z" fill="url(#pCake)" />
    <path d="M-100 -90Q-90 -60 -78 -86Q-66 -56 -52 -88Q-38 -62 -24 -92Q-8 -60 6 -92Q22 -62 36 -90Q52 -58 64 -88Q80 -64 100 -90" fill="#fff8fb" />
    <path d={`M-66 -88V-160Q${-0 - splat * 30} ${-178 + splat * 30} 66 -160V-88Q0 -74 -66 -88Z`} fill="url(#pCake)" />
    <path d="M-66 -158Q-54 -134 -44 -156Q-30 -130 -18 -158Q-4 -132 10 -160Q24 -134 36 -158Q50 -136 66 -160" fill="#fff8fb" />
    {[-36, 0, 36].map((cx, i) => {
      const fall = splat * (i === 1 ? 0 : 1);
      return (
        <g key={i} transform={`translate(${cx + fall * (i - 1) * 90} ${-168 + fall * 120}) rotate(${fall * (i - 1) * 80})`}>
          <rect x={-6} y={-44} width={12} height={44} fill={i === 1 ? GOLD : '#7fd0ff'} strokeWidth={3} />
          {splat < 0.2 && (
            <path d={`M0 -48Q${-9 + sn(t, 0.3, i) * 2} -62 0 ${-78 - Math.abs(sn(t, 0.25, i)) * 6}Q9 -62 0 -48Z`} fill="#ffb02e" stroke="#e8701a" strokeWidth={2} />
          )}
        </g>
      );
    })}
    {splat < 0.5 && (
      <g transform="translate(0 -122)">
        <text textAnchor="middle" y={14} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={CRIMSON} stroke="none">
          6
        </text>
      </g>
    )}
    {splat > 0 && (
      <g opacity={cl(splat * 2)}>
        {[...Array(9)].map((_, i) => {
          const g = -Math.PI * (0.08 + 0.84 * (i / 8)),
            d = 90 + 160 * splat * (0.6 + rnd(i) * 0.6);
          return <ellipse key={i} cx={Math.cos(g) * d} cy={-150 + Math.sin(g) * d * 0.7 + splat * splat * 60} rx={16 + rnd(i * 3) * 12} ry={12 + rnd(i * 5) * 8} fill={i % 3 ? '#fff8fb' : '#ffc4dc'} strokeWidth={3} />;
        })}
      </g>
    )}
  </g>
);
/** a paper party crown */
export const Crown: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-50 20L-56 -28L-28 -4L0 -40L28 -4L56 -28L50 20Z" fill="url(#pGold)" />
    {[-56, 0, 56].map((cx, i) => (
      <circle key={i} cx={cx} cy={[-28, -40, -28][i]} r={7} fill="#ff6aa8" strokeWidth={3} />
    ))}
    <circle cx={0} cy={6} r={8} fill={BLUE} strokeWidth={3} />
  </g>
);
/** the man on the float: a striped lilo, a sunhat, a book held up, two feet at the far end. No face needed. */
export const Floater: React.FC<{t: number; x: number; y: number; s?: number; catchP?: number}> = ({t, x, y, s = 1, catchP = 0}) => {
  const bob = sn(t, 2.2) * 6;
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${sn(t, 3.1) * 1.5}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <ellipse cx={0} cy={44} rx={300} ry={30} fill="#ffffff" opacity={0.35} stroke="none" />
      <path d="M-280 10Q-290 -30 -240 -34L240 -34Q290 -30 280 10Q290 46 240 48L-240 48Q-290 46 -280 10Z" fill="url(#pLilo)" />
      {[-180, -100, -20, 60, 140, 220].map((cx) => (
        <path key={cx} d={`M${cx} -33V47`} stroke="#ffffff" strokeWidth={20} opacity={0.7} />
      ))}
      <path d="M-280 10Q-290 -30 -240 -34L240 -34Q290 -30 280 10Q290 46 240 48L-240 48Q-290 46 -280 10Z" fill="none" />
      {/* the man, lying down: legs and a shirt, a hat over the head end */}
      <path d="M-170 -30Q-160 -70 -60 -72L120 -66Q170 -62 200 -40L200 -30Z" fill="#ffffff" />
      <path d="M-60 -72L120 -66" stroke="#9ab8e0" strokeWidth={4} />
      <path d="M200 -46Q235 -70 250 -54Q262 -40 238 -34L200 -34Z" fill="#c8875a" />
      <path d="M190 -50Q226 -88 246 -72" stroke={INK} strokeWidth={4} fill="none" />
      <ellipse cx={-210} cy={-56} rx={92} ry={20} fill="#f6dc8a" />
      <path d="M-250 -60Q-250 -112 -205 -112Q-160 -112 -160 -60Z" fill="#f6dc8a" />
      <path d="M-250 -66Q-205 -76 -160 -66" stroke={CRIMSON} strokeWidth={10} fill="none" />
      {/* the book, held up open; it never moves */}
      <g transform="translate(-110 -150)">
        <path d="M-70 0L0 10L70 0L70 -80L0 -70L-70 -80Z" fill={BLUE} />
        <path d="M-64 -6L0 4L64 -6L64 -74L0 -64L-64 -74Z" fill="#fffdf4" strokeWidth={3} />
        <path d="M0 4V-64" strokeWidth={3} />
        {[-50, -40, -30].map((yy) => (
          <path key={yy} d={`M-54 ${yy}L-10 ${yy + 5}M10 ${yy + 5}L54 ${yy}`} stroke="#9aa6c0" strokeWidth={3} />
        ))}
        <ellipse cx={-76} cy={-30} rx={16} ry={20} fill="#c8875a" strokeWidth={4} />
        <ellipse cx={76} cy={-30} rx={16} ry={20} fill="#c8875a" strokeWidth={4} />
        <path d="M-84 -12L-96 60M84 -12L96 60" stroke="#c8875a" strokeWidth={22} />
        <path d="M-84 -12L-96 60M84 -12L96 60" stroke={INK} strokeWidth={4} opacity={0} />
      </g>
      {catchP > 0 && null}
    </g>
  );
};

/** a football boot (Mira's coral boot), toe pointing towards angle a */
export const Boot: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-210} y={-34} width={120} height={68} rx={20} fill="url(#pRoyal)" />
    <path d="M-100 -40Q-40 -52 30 -40Q100 -30 110 0Q100 34 30 40Q-40 50 -100 40Z" fill="url(#pBoot)" />
    <path d="M-60 -38L-50 38M-30 -40L-22 40M0 -38L6 38" stroke="#ffffff" strokeWidth={6} />
    <path d="M-100 -40Q-40 -52 30 -40Q100 -30 110 0Q100 34 30 40Q-40 50 -100 40Z" fill="none" />
  </g>
);

/** a curly white wig on a wooden wig stand: Newton was here */
export const Wig: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <rect x={-8} y={60} width={16} height={120} fill="#a8673a" />
    <ellipse cx={0} cy={182} rx={46} ry={12} fill="#8a5230" />
    <ellipse cx={0} cy={10} rx={46} ry={58} fill="#e8c9a0" />
    <g transform={`rotate(${sn(t, 2.6) * 2} 0 0)`}>
      {[-1, 1].map((d) =>
        [0, 1, 2, 3].map((k) => <circle key={`${d}${k}`} cx={d * (52 + (k % 2) * 6)} cy={-4 + k * 30} r={21} fill="#f7f5ef" />),
      )}
      <path d="M-60 0Q-66 -78 0 -80Q66 -78 60 0Q52 -40 0 -44Q-52 -40 -60 0Z" fill="#fbfaf6" />
      {[-40, -14, 14, 40].map((cx) => (
        <path key={cx} d={`M${cx - 12} ${-50 - (40 - Math.abs(cx)) * 0.5}q12 -16 24 0`} fill="none" strokeWidth={3} />
      ))}
      <path d="M-10 60Q0 90 10 60L6 110L-6 110Z" fill={INK} strokeWidth={2} />
    </g>
  </g>
);
/** a tennis racket */
export const Racket: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5}>
    <rect x={-10} y={60} width={20} height={130} rx={8} fill="#a8673a" />
    <ellipse cx={0} cy={0} rx={56} ry={72} fill="#fffaf0" fillOpacity={0.4} strokeWidth={12} />
    {[-36, -18, 0, 18, 36].map((d) => (
      <path key={d} d={`M${d} ${-Math.sqrt(1 - (d / 56) ** 2) * 68}V${Math.sqrt(1 - (d / 56) ** 2) * 68}`} strokeWidth={2} />
    ))}
    {[-48, -24, 0, 24, 48].map((d) => (
      <path key={d} d={`M${-Math.sqrt(1 - (d / 72) ** 2) * 52} ${d}H${Math.sqrt(1 - (d / 72) ** 2) * 52}`} strokeWidth={2} />
    ))}
  </g>
);
/** a fluffy tennis ball */
export const TBall: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 22}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#d8f04a" stroke={INK} strokeWidth={4} />
    <path d={`M${-r * 0.8} ${-r * 0.5}Q0 0 ${-r * 0.8} ${r * 0.5}M${r * 0.8} ${-r * 0.5}Q0 0 ${r * 0.8} ${r * 0.5}`} stroke="#fff" strokeWidth={3} fill="none" />
  </g>
);
/** a tear-off desk calendar showing a year */
export const Calendar: React.FC<{x: number; y: number; year: number; s?: number; flip?: number}> = ({x, y, year, s = 1, flip = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={-170} y={-120} width={340} height={260} rx={22} fill="#fffaf0" />
    <rect x={-170} y={-120} width={340} height={70} rx={22} fill="url(#pCrim)" />
    <rect x={-170} y={-80} width={340} height={30} fill="url(#pCrim)" stroke="none" />
    {[-90, 90].map((cx) => (
      <rect key={cx} x={cx - 10} y={-140} width={20} height={44} rx={8} fill="url(#pBrass)" />
    ))}
    <text y={70} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={110} fill={INK} stroke="none">
      {String(year)}
    </text>
    {flip > 0 && flip < 1 && <path d={`M-170 -50H170V${-50 + 190 * (1 - flip)}H-170Z`} fill="#f3ead6" transform={`skewX(${flip * 20})`} />}
  </g>
);

/** the glass pipe that narrows in the middle; returns the half-height of the pipe at x */
export const pipeH = (x: number) => 150 - 80 * Math.exp(-((x - 960) ** 2) / (2 * 200 ** 2));
export const Pipe: React.FC<{t: number; cy: number; o?: number}> = ({t, cy, o = 1}) => {
  const xs = [...Array(41)].map((_, i) => 180 + i * 39);
  const top = xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${cy - pipeH(x)}`).join(''),
    bot = xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${cy + pipeH(x)}`).join('');
  const body = top + xs.slice().reverse().map((x) => `L${x} ${cy + pipeH(x)}`).join('') + 'Z';
  return (
    <g opacity={o}>
      <path d={body} fill="url(#pGlass)" />
      <path d={top} stroke={INK} strokeWidth={7} fill="none" />
      <path d={bot} stroke={INK} strokeWidth={7} fill="none" />
      <path d={xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${cy - pipeH(x) + 16}`).join('')} stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.8} />
      {[180, 1740].map((x) => (
        <ellipse key={x} cx={x} cy={cy} rx={22} ry={150} fill="#e6f7ff" fillOpacity={0.6} stroke={INK} strokeWidth={6} />
      ))}
    </g>
  );
};
/** where an air dot is in the pipe: steady flow, the same amount per second through every part, so it is fastest in the narrow middle */
export const pipeX = (u: number) => {
  // u grows steadily; x is found by stepping with speed 1/h
  let x = 180,
    s = 0;
  const target = u;
  while (x < 1740 && s < target) {
    const h = pipeH(x);
    s += (h / 150) * 4;
    x += 4;
  }
  return x;
};

/** a ring of dragged air round a spinning ball: n dots at radius R, turning with the ball */
export const Skin: React.FC<{t: number; x: number; y: number; R: number; n: number; spin: number; r?: number; o?: number; face?: boolean}> = ({t, x, y, R, n, spin, r = 9, o = 1, face}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      {[...Array(n)].map((_, i) => {
        const g = (spin * Math.PI) / 180 + (i / n) * Math.PI * 2,
          rr = R + sn(t, 1.3, i * 0.37) * r * 0.5;
        return <Air key={i} x={x + Math.cos(g) * rr} y={y + Math.sin(g) * rr} r={r} t={t} face={face && i % 4 === 0} a={(g * 180) / Math.PI + 90} stretch={1.25} />;
      })}
    </g>
  );

/** a curved trail behind the ball: points of the path up to now */
export const Trail: React.FC<{pts: P[]; c?: string; w?: number; o?: number}> = ({pts, c = '#ffffff', w = 12, o = 1}) =>
  pts.length < 2 || o <= 0 ? null : (
    <g opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={'M' + pts.map((p) => p.join(' ')).join('L')} stroke={INK} strokeWidth={w + 6} opacity={0.25} />
      <path d={'M' + pts.map((p) => p.join(' ')).join('L')} stroke={c} strokeWidth={w} strokeDasharray={`${w * 0.2} ${w * 1.6}`} />
    </g>
  );

/** sparkles of light, as on water or a polished floor */
export const Glints: React.FC<{t: number; pts: P[]; r?: number}> = ({t, pts, r = 16}) => (
  <g>
    {pts.map(([x, y], i) => {
      const q = Math.max(0, sn(t, 1.6 + rnd(i) * 1.2, rnd(i * 3)));
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${q})`} opacity={q}>
          <path d={`M0 ${-r}L${r * 0.18} ${-r * 0.18}L${r} 0L${r * 0.18} ${r * 0.18}L0 ${r}L${-r * 0.18} ${r * 0.18}L${-r} 0L${-r * 0.18} ${-r * 0.18}Z`} fill="#ffffff" />
        </g>
      );
    })}
  </g>
);

/** soft sunlight shafts from the upper left */
export const Shafts: React.FC<{t: number; o?: number; x?: number}> = ({t, o = 0.22, x = 0}) => (
  <g opacity={o} style={{mixBlendMode: 'screen'}}>
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${x + 100 + i * 300} -60L${x + 260 + i * 300} -60L${x + 900 + i * 360} 1140L${x + 620 + i * 360} 1140Z`} fill="#fff6d6" opacity={0.5 + 0.5 * Math.abs(sn(t, 5 + i, i * 0.3))} />
    ))}
  </g>
);

/** a sign in the sky, like the ones a stadium hangs; light words on a royal card */
export const Board: React.FC<{x: number; y: number; w: number; s?: number; children: string; c?: string; a?: number; o?: number}> = ({x, y, w, s = 52, children, c = BLUE, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
    <rect x={-w / 2 + 6} y={-s * 0.9 + 8} width={w} height={s * 1.8} rx={16} fill="#24406a" opacity={0.25} />
    <rect x={-w / 2} y={-s * 0.9} width={w} height={s * 1.8} rx={16} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 10} y={-s * 0.9 + 10} width={w - 20} height={s * 1.8 - 20} rx={10} fill="none" stroke={GOLD} strokeWidth={3} />
    <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="#ffffff">
      {children}
    </text>
  </g>
);

/** easing for a ball's flight: x goes on steadily, height follows a curve */
export const along = (pts: P[], q: number): P => {
  // a smooth path through 3 or 4 points (quadratic / cubic Bezier)
  const u = cl(q),
    v = 1 - u;
  if (pts.length === 3) return [v * v * pts[0][0] + 2 * u * v * pts[1][0] + u * u * pts[2][0], v * v * pts[0][1] + 2 * u * v * pts[1][1] + u * u * pts[2][1]];
  return [
    v * v * v * pts[0][0] + 3 * v * v * u * pts[1][0] + 3 * v * u * u * pts[2][0] + u * u * u * pts[3][0],
    v * v * v * pts[0][1] + 3 * v * v * u * pts[1][1] + 3 * v * u * u * pts[2][1] + u * u * u * pts[3][1],
  ];
};
export const trailOf = (pts: P[], q: number, n = 30): P[] => [...Array(n + 1)].map((_, i) => along(pts, (q * i) / n));
export {Glow, Txt, eo, eio, Pic};
