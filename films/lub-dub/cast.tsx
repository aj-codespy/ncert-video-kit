// The cast, props and sets of "What Is Your Heart Slamming Shut?". People and places are painted (pictures.json);
// the guests (blood), the doors (valves) and every prop are drawn here so they can act.
import React from 'react';
import {Glow, Pic, Spark, back, blink, cl, eio, eo, fontFamily, hOf, makePeople, mix, pr, rnd, sc, sn, type Person} from '@kit';

export const INK = '#4a1820'; // warm maroon outline, as in the paintings
export const RUBY = '#d42a48',
  SAPH = '#2f63c9',
  ROSE = '#e8a487',
  CHAMP = '#fbf0d6',
  LAMP = '#ffc94a';

/* ---- the heartbeat: 72 a minute, a low "lub" and 0.3 s later a sharp "dub" ---- */
export const BEAT = 60 / 72;
/** how hard the heart is thumping at t (0 to 1): a soft big lub, then a smaller sharp dub. a = when the beating starts */
export const thump = (t: number, a = 0, per = BEAT) => {
  if (t < a) return 0;
  const p = (t - a) % per;
  return Math.exp(-p * 13) + (p > 0.3 ? 0.7 * Math.exp(-(p - 0.3) * 22) : 0);
};

/* ---- people ---- */
const tara = {skin: '#d28c5f', brow: '#1c1e32', lips: '#8a3a3a'};
const PEOPLE = {
  tara_phone: {face: [252, 164, 26], ...tara, size: 1.22},
  tara_count: {face: [253, 160, 23], ...tara, tilt: 4, size: 1.22},
  tara_chest: {face: [257, 164, 27], ...tara, size: 1.22},
  tara_sleep: {face: [186, 104, 22], ...tara, tilt: -62, size: 1.15},
} satisfies Record<string, Person>;
export const {Kid: Tara, at: taraAt} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'tara_phone');
const RULER = hOf('tara_phone', 1) / sc('tara_phone', 1); // Tara's standing height in the sheet's own pixels

/** Mr Bose is painted with his whole face (spectacles, moustache), so nothing is drawn on him: he only breathes and leans.
 * gh = how tall Tara stands on screen, so both keep the sheet's true sizes */
export type BoseId = 'bose_bow' | 'bose_show' | 'bose_listen';
export const Bose: React.FC<{t: number; id: BoseId; x: number; y: number; gh: number; flip?: boolean; a?: number; o?: number; lean?: number}> = ({t, id, x, y, gh, flip, a = 0, o = 1, lean = 0}) => {
  if (o <= 0) return null;
  const W = 1 / sc(id, 1),
    H = hOf(id, 1) * W,
    k = gh / RULER;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a + lean * sn(t, 3.4)}) scale(${flip ? -k : k} ${k * (1 + sn(t, 3.1, 0.2) * 0.004)}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
    </g>
  );
};
/** where a pixel of Mr Bose's picture lands on screen */
export const boseAt = (id: BoseId, x: number, y: number, gh: number, px: number, py: number, flip = false): [number, number] => {
  const W = 1 / sc(id, 1),
    H = hOf(id, 1) * W,
    k = gh / RULER;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** a soft shadow on the floor under someone */
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.14} fill="#4a1a20" opacity={o} />
);

/** shaded colours; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="gRed" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#ff8a96" />
      <stop offset=".45" stopColor="#e2344f" />
      <stop offset="1" stopColor="#9c0f2c" />
    </radialGradient>
    <radialGradient id="gBlue" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#a9c8ff" />
      <stop offset=".45" stopColor="#4a7fe0" />
      <stop offset="1" stopColor="#1f3f97" />
    </radialGradient>
    <linearGradient id="gGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2b8" />
      <stop offset=".45" stopColor="#f0b840" />
      <stop offset="1" stopColor="#a86a12" />
    </linearGradient>
    <linearGradient id="gRoseGold" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe3d4" />
      <stop offset=".5" stopColor="#e8a487" />
      <stop offset="1" stopColor="#b06a52" />
    </linearGradient>
    <linearGradient id="gWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d89a62" />
      <stop offset=".5" stopColor="#a8643a" />
      <stop offset="1" stopColor="#6e3a1e" />
    </linearGradient>
    <linearGradient id="gIvory" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset="1" stopColor="#ecd9b4" />
    </linearGradient>
    <linearGradient id="gSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#c3cdd6" />
      <stop offset=".6" stopColor="#8a99a6" />
      <stop offset="1" stopColor="#dde4ea" />
    </linearGradient>
    <linearGradient id="gGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#eaf8ff" stopOpacity=".55" />
      <stop offset=".3" stopColor="#ffffff" stopOpacity=".85" />
      <stop offset="1" stopColor="#cfe9f5" stopOpacity=".5" />
    </linearGradient>
    <radialGradient id="gHeart" cx=".38" cy=".3" r=".9">
      <stop offset="0" stopColor="#ff9aa6" />
      <stop offset=".5" stopColor="#e0405a" />
      <stop offset="1" stopColor="#a2163a" />
    </radialGradient>
  </defs>
);

/* ---- a guest: one blood cell, a little disc with a dimple, a face, legs and arms ----
   ox = how much oxygen it carries: 0 tired and sapphire, 1 fresh and ruby */
export type Feel = 'tired' | 'fresh' | 'shock' | 'joy' | 'push' | 'sleep' | 'peek';
export const Guest: React.FC<{
  t: number;
  x: number;
  y: number;
  r?: number;
  ox?: number;
  feel?: Feel;
  go?: number;
  pace?: number;
  seed?: number;
  flip?: boolean;
  bag?: boolean;
  arms?: number;
  up?: number;
  a?: number;
  o?: number;
  towel?: boolean;
}> = ({t, x, y, r = 40, ox = 0, feel, go = 0, pace = 2.4, seed = 0, flip, bag, arms = 0, up = 0, a = 0, o = 1, towel}) => {
  if (r <= 1 || o <= 0) return null;
  const f: Feel = feel || (ox > 0.5 ? 'fresh' : 'tired'),
    ph = (t * pace + rnd(seed * 3.3)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 5 * go + Math.abs(sn(t, 1.9, rnd(seed))) * 1.4 + up,
    shut = f === 'sleep' ? 1 : blink(t, rnd(seed) * 2.3),
    lift = Math.max(arms, f === 'joy' ? 1 : 0),
    C = INK;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -r : r) / 40} ${r / 40})`} opacity={o}>
      <ellipse cy={1} rx={30} ry={5} fill="#3a1018" opacity={0.3} />
      {[-1, 1].map((d) => {
        const q = ph + (d > 0 ? Math.PI : 0),
          fx = d * 10 + Math.sin(q) * 12 * go,
          fy = -Math.max(0, Math.cos(q)) * 9 * go - up * 0.9,
          hx = d * mix(36, 40, lift) + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 8 * go + (f === 'push' ? 22 : 0),
          hy = mix(-40, -96, lift) - bob + (f === 'push' ? -14 : 0) + (lift ? sn(t, 0.5, rnd(seed) + d) * 4 : 0);
        return (
          <g key={d}>
            <path d={`M${d * 10} ${-24 - bob}Q${(d * 10 + fx) / 2 + 4 * go} ${-12 + fy / 2} ${fx} ${fy - 4}`} stroke={C} strokeWidth={5.5} fill="none" strokeLinecap="round" />
            <path d={`M${fx - 6} ${fy - 1}Q${fx - 6} ${fy - 9} ${fx + 2} ${fy - 9}Q${fx + 13} ${fy - 7} ${fx + 13} ${fy - 1}Z`} fill={['#f4d27a', '#ffffff', '#e8a487', '#f2668b'][Math.floor(rnd(seed * 9.7) * 4)]} stroke={C} strokeWidth={2} strokeLinejoin="round" />
            <path d={`M${d * 26} ${-50 - bob}Q${d * 36} ${(-50 - bob + hy) / 2} ${hx} ${hy}`} stroke={C} strokeWidth={5} fill="none" strokeLinecap="round" />
            <circle cx={hx} cy={hy} r={6} fill="#fff" stroke={C} strokeWidth={2} />
          </g>
        );
      })}
      {bag && (
        <g transform={`translate(${44} ${-26 - bob * 0.5}) rotate(${sn(t, 1.2, seed) * 4})`} stroke={C} strokeWidth={2.4} strokeLinejoin="round">
          <path d="M-6 -22V-30H8V-22" fill="none" />
          <rect x={-14} y={-22} width={30} height={26} rx={5} fill="url(#gRoseGold)" />
          <path d="M-14 -10H16" strokeWidth={1.6} />
        </g>
      )}
      <g transform={`translate(0 ${-52 - bob})`}>
        <circle r={34} fill="url(#gBlue)" stroke={C} strokeWidth={3} />
        {ox > 0 && <circle r={34} fill="url(#gRed)" opacity={cl(ox)} />}
        {ox > 0 && <circle r={34} fill="none" stroke={C} strokeWidth={3} />}
        <ellipse cx={1} cy={3} rx={20} ry={18} fill={ox > 0.5 ? '#9c1530' : '#1f3c8a'} opacity={0.32} />
        <ellipse cx={-12} cy={-19} rx={10} ry={5} fill="#fff" opacity={0.75} transform="rotate(-28 -12 -19)" />
        {towel && <path d="M-30 -14Q0 -46 30 -14Q22 -30 0 -34Q-22 -30 -30 -14Z" fill="#fff" stroke={C} strokeWidth={2} />}
        {[-10, 10].map((d) =>
          shut > 0.6 || f === 'joy' ? (
            <path key={d} d={`M${d - 5} ${f === 'joy' ? 0 : -1}q5 ${f === 'joy' ? -7 : 5} 10 0`} stroke={C} strokeWidth={3} fill="none" strokeLinecap="round" />
          ) : (
            <g key={d}>
              <ellipse cx={d} cy={-1} rx={f === 'shock' ? 8 : 6.5} ry={f === 'shock' ? 9.5 : 8} fill="#fff" stroke={C} strokeWidth={1.4} />
              <circle cx={d + (f === 'peek' ? 3 : 1.5)} cy={0} r={3.8} fill={C} />
              {f === 'tired' && <path d={`M${d - 7.5} -5Q${d} -1 ${d + 7.5} -5V-10H${d - 7.5}Z`} fill={ox > 0.5 ? '#c42440' : '#3b66c6'} stroke={C} strokeWidth={1.4} />}
            </g>
          ),
        )}
        {f === 'shock' ? (
          <ellipse cy={15} rx={4} ry={5} fill={C} />
        ) : f === 'joy' || f === 'fresh' ? (
          <path d="M-8 9Q0 20 8 9Z" fill="#7c1a2a" stroke={C} strokeWidth={1.8} strokeLinejoin="round" />
        ) : f === 'push' ? (
          <path d="M-7 13H7" stroke={C} strokeWidth={3} strokeLinecap="round" />
        ) : (
          <path d="M-7 15Q0 9 7 15" stroke={C} strokeWidth={3} fill="none" strokeLinecap="round" />
        )}
        {(f === 'fresh' || f === 'joy') && [-1, 1].map((d) => <ellipse key={d} cx={d * 19} cy={9} rx={5} ry={3} fill="#ffb0b8" opacity={0.7} />)}
        {f === 'sleep' &&
          [0, 1].map((i) => {
            const q = (t * 0.5 + rnd(seed) + i * 0.5) % 1;
            return (
              <text key={i} x={22 + q * 18} y={-34 - q * 30} fontFamily={fontFamily} fontWeight={800} fontSize={12 + q * 10} fill="#fff" opacity={Math.sin(q * Math.PI)}>
                z
              </text>
            );
          })}
      </g>
    </g>
  );
};

/* ---- a ceiling door between floors (tricuspid / bicuspid): two leaves hinged at the sides of an opening.
   open: 0 = shut flat, 1 = hanging down wide open. Strings (chordae) tie the leaves to the floor below. ---- */
export const FloorDoor: React.FC<{x: number; y: number; w: number; open: number; wob?: number; c?: string; cusps?: number}> = ({x, y, w, open, wob = 0, c = '#f0b49a', cusps = 3}) => {
  const ang = cl(open, -0.04, 1) * 80;
  const leaf = (d: number) => (
    <g transform={`translate(${x + (d * w) / 2} ${y}) rotate(${d * ang + d * wob})`}>
      <rect x={d > 0 ? -w / 2 : 0} y={-13} width={w / 2} height={26} rx={10} fill={c} stroke={INK} strokeWidth={4} />
      <path d={`M${d > 0 ? -w / 2 + 14 : 14} -2H${d > 0 ? -14 : w / 2 - 14}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      {[...Array(cusps === 3 ? 2 : 1)].map((_, i) => (
        <path key={i} d={`M${d * (w * (0.16 + i * 0.16))} 9 L${d * (w * (0.12 + i * 0.16))} 60`} stroke="#fff" strokeWidth={3} opacity={0.65} />
      ))}
    </g>
  );
  return (
    <g>
      <rect x={x - w / 2} y={y - 22} width={w} height={44} fill="#fff6dc" stroke={INK} strokeWidth={3} />
      <Glow x={x} y={y + 20} r={w * 0.45} c="#fff3c4" o={cl(open) * 0.8} />
      <rect x={x - w / 2 - 26} y={y - 16} width={26} height={32} rx={6} fill="url(#gGold)" stroke={INK} strokeWidth={3} />
      <rect x={x + w / 2} y={y - 16} width={26} height={32} rx={6} fill="url(#gGold)" stroke={INK} strokeWidth={3} />
      {leaf(-1)}
      {leaf(1)}
    </g>
  );
};

/* ---- two half-moon doors in an arch (semilunar valve). open 0 = shut, 1 = swung right out ---- */
export const MoonDoor: React.FC<{x: number; y: number; r: number; open: number; wob?: number; label?: boolean}> = ({x, y, r, open, wob = 0}) => {
  const k = Math.cos(cl(open) * 1.35) * (1 + wob * 0.04);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-r - 8} 0V${-r * 0.2}A${r + 8} ${r + 8} 0 0 1 ${r + 8} ${-r * 0.2}V0`} fill="none" stroke={INK} strokeWidth={24} />
      <path d={`M${-r - 8} 0V${-r * 0.2}A${r + 8} ${r + 8} 0 0 1 ${r + 8} ${-r * 0.2}V0`} fill="none" stroke="#f0b840" strokeWidth={16} />
      <path d={`M${-r - 8} 0V${-r * 0.2}A${r + 8} ${r + 8} 0 0 1 ${r + 8} ${-r * 0.2}`} fill="none" stroke="#fff2b8" strokeWidth={4} transform="translate(-2 -3)" />
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * r} 0) scale(${k} 1)`}>
          <path d={`M0 0V${-r * 0.2}A${r} ${r * 1.02} 0 0 ${d > 0 ? 0 : 1} ${-d * r} ${-r * 1.18}V0Z`} fill="url(#gRoseGold)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M${-d * r * 0.5} ${-r * 0.15}A${r * 0.42} ${r * 0.42} 0 0 ${d > 0 ? 1 : 0} ${-d * r * 0.5} ${-r * 0.8}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} />
          <circle cx={-d * r * 0.82} cy={-r * 0.5} r={7} fill="url(#gGold)" stroke={INK} strokeWidth={2} />
        </g>
      ))}
    </g>
  );
};

/* ---- a tall door in a wall, hinged on its left. open: 0 shut, 1 swung towards us, -1 pushed against its stop ---- */
export const WallDoor: React.FC<{x: number; y: number; w: number; h: number; open: number; shake?: number}> = ({x, y, w, h, open, shake = 0}) => {
  const k = Math.cos(cl(open) * 1.25),
    sk = cl(open) * 14;
  return (
    <g transform={`translate(${x + Math.sin(shake * 60) * shake * 8} ${y})`}>
      <rect x={-12} y={-h - 12} width={w + 24} height={h + 12} rx={6} fill="url(#gGold)" stroke={INK} strokeWidth={4} />
      <rect x={0} y={-h} width={w} height={h} fill="#7a4a3a" />
      <Glow x={w / 2} y={-h / 2} r={h * 0.6} c="#fff1c4" o={cl(open) * 0.9} />
      <g transform={`translate(0 ${-h}) matrix(${k} ${-sk / 100} 0 1 0 0)`}>
        <rect x={0} y={0} width={w} height={h} rx={4} fill="url(#gWood)" stroke={INK} strokeWidth={4} />
        <rect x={w * 0.14} y={h * 0.08} width={w * 0.72} height={h * 0.36} rx={6} fill="none" stroke="#f5c98a" strokeWidth={4} />
        <rect x={w * 0.14} y={h * 0.52} width={w * 0.72} height={h * 0.4} rx={6} fill="none" stroke="#f5c98a" strokeWidth={4} />
        <circle cx={w * 0.86} cy={h * 0.5} r={11} fill="url(#gGold)" stroke={INK} strokeWidth={3} />
      </g>
      <rect x={w - 6} y={-h} width={14} height={h} fill="url(#gGold)" stroke={INK} strokeWidth={2.5} />
    </g>
  );
};

/* ---- the stethoscope: ear tips at e, chest piece at c ---- */
export const Steth: React.FC<{e: [number, number]; c: [number, number]; s?: number; sag?: number}> = ({e, c, s = 1, sag = 160}) => {
  const [ex, ey] = e,
    [cx, cy] = c,
    yx = ex + 40 * s,
    yy = ey + 120 * s;
  const tube = `M${yx} ${yy}C${yx} ${yy + sag * s} ${cx} ${cy + sag * 0.5 * s} ${cx} ${cy - 30 * s}`;
  return (
    <g strokeLinecap="round" fill="none">
      <path d={`M${ex - 14 * s} ${ey}Q${yx - 30 * s} ${yy - 40 * s} ${yx} ${yy}M${ex + 22 * s} ${ey - 4 * s}Q${yx + 30 * s} ${yy - 40 * s} ${yx} ${yy}`} stroke="url(#gSteel)" strokeWidth={9 * s} />
      <path d={`M${ex - 14 * s} ${ey}Q${yx - 30 * s} ${yy - 40 * s} ${yx} ${yy}M${ex + 22 * s} ${ey - 4 * s}Q${yx + 30 * s} ${yy - 40 * s} ${yx} ${yy}`} stroke={INK} strokeWidth={2} opacity={0.5} />
      <path d={tube} stroke={INK} strokeWidth={17 * s} />
      <path d={tube} stroke="#2e3e5c" strokeWidth={11 * s} />
      <path d={tube} stroke="#7d93bd" strokeWidth={3 * s} opacity={0.7} transform={`translate(${-2 * s} ${-2 * s})`} />
      <g transform={`translate(${cx} ${cy})`}>
        <rect x={-7 * s} y={-34 * s} width={14 * s} height={16 * s} fill="url(#gSteel)" stroke={INK} strokeWidth={2.5} />
        <circle r={24 * s} fill="url(#gSteel)" stroke={INK} strokeWidth={3.5} />
        <circle r={15 * s} fill="#e9eef3" stroke="#8a99a6" strokeWidth={2} />
        <ellipse cx={-8 * s} cy={-9 * s} rx={6 * s} ry={3 * s} fill="#fff" />
      </g>
      <circle cx={ex - 14 * s} cy={ey} r={7 * s} fill="#2e3e5c" />
      <circle cx={ex + 22 * s} cy={ey - 4 * s} r={7 * s} fill="#2e3e5c" />
    </g>
  );
};

export const ChestPiece: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={24 * s} fill="url(#gSteel)" stroke={INK} strokeWidth={3.5} />
    <circle r={15 * s} fill="#e9eef3" stroke="#8a99a6" strokeWidth={2} />
    <ellipse cx={-8 * s} cy={-9 * s} rx={6 * s} ry={3 * s} fill="#fff" />
  </g>
);
/* ---- a rose-gold phone, tilted so it sits in a hand ---- */
export const Phone: React.FC<{x: number; y: number; s?: number; a?: number; glow?: number}> = ({x, y, s = 1, a = 0, glow = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <Glow x={0} y={0} r={70} c="#bfe2ff" o={glow * 0.5} />
    <rect x={-17} y={-34} width={34} height={68} rx={8} fill="url(#gRoseGold)" stroke={INK} strokeWidth={3} />
    <rect x={-12} y={-27} width={24} height={52} rx={4} fill="#cfeaff" opacity={glow} />
    <rect x={-12} y={-27} width={24} height={52} rx={4} fill="#2a2a44" opacity={1 - glow} />
  </g>
);

/* ---- a heart, roughly as it sits in the chest: apex down and to its left (the right of the screen) ---- */
export const HEART =
  'M-150 -90C-235 -60 -245 60 -185 140C-125 220 -10 265 95 292C165 225 232 120 222 0C212 -92 150 -142 72 -132C22 -126 -20 -112 -62 -106C-92 -110 -122 -110 -150 -90Z';
const tube = (d: string, c: string, w: number) => (
  <g key={d}>
    <path d={d} stroke={INK} strokeWidth={w + 10} fill="none" strokeLinecap="round" />
    <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />
    <path d={d} stroke="#fff" strokeWidth={w * 0.18} fill="none" strokeLinecap="round" opacity={0.45} transform={`translate(${-w * 0.2} 0)`} />
  </g>
);
export const Heart: React.FC<{x: number; y: number; s: number; a?: number; beat?: number; o?: number}> = ({x, y, s, a = 0, beat = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + beat * 0.05)})`} opacity={o}>
    {tube('M-128 -80V-262', '#5f8ae6', 46)}
    {tube('M-10 -96C-14 -190 -8 -250 70 -262C140 -270 170 -230 172 -170', '#e2445c', 52)}
    {tube('M52 -104C66 -150 90 -180 140 -196', '#6f97ee', 40)}
    <path d={HEART} fill="url(#gHeart)" stroke={INK} strokeWidth={8} />
    <path d="M40 -112C10 -20 20 120 92 286" stroke="#a8193c" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.55} />
    <path d="M-185 -20C-190 50 -160 110 -110 150" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.5} />
    <ellipse cx={-120} cy={-40} rx={30} ry={14} fill="#fff" opacity={0.5} transform="rotate(-30 -120 -40)" />
  </g>
);
export const Lung: React.FC<{x: number; y: number; s?: number; flip?: boolean; breath?: number; o?: number}> = ({x, y, s = 1, flip, breath = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -s : s) * (1 + breath * 0.06)} ${s * (1 + breath * 0.04)})`} opacity={o}>
    <defs>
      <radialGradient id="gLung" cx=".35" cy=".3" r=".9">
        <stop offset="0" stopColor="#ffe0e4" />
        <stop offset=".55" stopColor="#f6a9b6" />
        <stop offset="1" stopColor="#d86f84" />
      </radialGradient>
    </defs>
    <path d="M-40 -270C-115 -262 -205 -130 -215 40C-220 170 -175 250 -75 252C-22 252 12 222 12 160L12 -222C12 -256 -10 -270 -40 -270Z" fill="url(#gLung)" stroke={INK} strokeWidth={6} />
    <path d="M-190 -10C-130 -40 -70 -40 10 -70M-200 120C-140 90 -80 100 10 60" stroke="#c9667a" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M12 -200C-20 -150 -40 -90 -60 -30M-40 -100C-90 -70 -110 -30 -120 10" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} />
    <ellipse cx={-130} cy={-120} rx={22} ry={46} fill="#fff" opacity={0.45} transform="rotate(18 -130 -120)" />
  </g>
);

/* ---- a fist, for size ---- */
export const Fist: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M-60 120C-80 60 -110 20 -100 -40C-95 -80 -60 -100 -20 -100H90C120 -100 130 -60 120 -20C115 40 90 80 70 120Z" fill="#d28c5f" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${-70 + i * 46} -100c0 -40 44 -40 44 0v40c0 22 -44 22 -44 0Z`} fill="#dd9a6c" />
    ))}
    <path d="M-100 -10C-60 -30 0 -10 40 -40C60 -50 40 -70 10 -60C-40 -50 -80 -60 -100 -40" fill="#c97f52" />
    <path d="M-60 120H70V200H-60Z" fill="#e8a487" />
  </g>
);

/* ---- a measuring jug, filled from 0 to 1 ---- */
export const Jug: React.FC<{x: number; y: number; s?: number; fill: number; label?: string}> = ({x, y, s = 1, fill, label}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={4} rx={66} ry={10} fill="#3a1018" opacity={0.25} />
    <clipPath id={`jug${Math.round(x)}`}>
      <path d="M-55 0L-62 -170H62L55 0Z" />
    </clipPath>
    <g clipPath={`url(#jug${Math.round(x)})`}>
      <rect x={-70} y={-170 * cl(fill)} width={140} height={175} fill="url(#gRed)" />
      <ellipse cy={-170 * cl(fill)} rx={64} ry={7} fill="#ff8a96" opacity={fill > 0.01 ? 0.9 : 0} />
    </g>
    <path d="M-55 0L-62 -170H62L55 0Z" fill="url(#gGlass)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M62 -150C100 -140 100 -60 58 -40" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d="M62 -150C100 -140 100 -60 58 -40" stroke="#eaf6fb" strokeWidth={6} fill="none" strokeLinecap="round" />
    {[0.25, 0.5, 0.75].map((q) => (
      <path key={q} d={`M-50 ${-170 * q}h${q === 0.5 ? 30 : 18}`} stroke={INK} strokeWidth={3} />
    ))}
    {label && (
      <text x={0} y={-60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">
        {label}
      </text>
    )}
  </g>
);

/* ---- a sound trace: lub is wide and low, dub thin and sharp. p = how far it has been drawn ---- */
export const Trace: React.FC<{x: number; y: number; w: number; p: number; kind: 'lub' | 'dub' | 'both' | 'whoosh'; c?: string; amp?: number}> = ({x, y, w, p, kind, c = '#ffffff', amp = 1}) => {
  const n = 160,
    pts: string[] = [];
  for (let i = 0; i <= n * cl(p); i++) {
    const u = i / n,
      X = x + u * w;
    const lub = Math.exp(-(((u - (kind === 'both' ? 0.3 : 0.5)) / 0.07) ** 2)) * Math.sin(u * 70) * 90,
      dub = Math.exp(-(((u - (kind === 'both' ? 0.62 : 0.5)) / 0.025) ** 2)) * Math.sin(u * 260) * 75,
      wh = kind === 'whoosh' ? Math.sin(u * 300) * Math.sin(u * 37) * 40 * Math.exp(-(((u - 0.5) / 0.2) ** 2)) : 0;
    const v = kind === 'lub' ? lub : kind === 'dub' ? dub : kind === 'both' ? lub + dub : wh;
    pts.push(`${X.toFixed(1)},${(y - v * amp).toFixed(1)}`);
  }
  if (pts.length < 2) return null;
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <polyline points={pts.join(' ')} stroke={INK} strokeWidth={14} opacity={0.5} />
      <polyline points={pts.join(' ')} stroke={c} strokeWidth={7} />
    </g>
  );
};

/* ---- a ring of sound spreading from a point ---- */
export const Ring: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; life?: number; w?: number}> = ({t, a, x, y, r = 120, c = '#fff3c4', life = 0.7, w = 8}) => {
  const d = (t - a) / life;
  if (d < 0 || d > 1) return null;
  return <circle cx={x} cy={y} r={r * eo(d)} fill="none" stroke={c} strokeWidth={w * (1 - d) + 1} opacity={1 - d} />;
};
/** rings on every beat from a (lub big, dub small) */
export const Beats: React.FC<{t: number; a: number; b?: number; x: number; y: number; r?: number; c?: string; per?: number}> = ({t, a, b = 1e9, x, y, r = 110, c, per = BEAT}) => {
  if (t < a) return null;
  const k = Math.floor((Math.min(t, b + 1) - a) / per),
    out = [];
  for (let i = Math.max(0, k - 1); i <= k; i++) {
    const s = a + i * per;
    if (s > b) continue;
    out.push(<Ring key={'l' + i} t={t} a={s} x={x} y={y} r={r} c={c} w={10} />);
    out.push(<Ring key={'d' + i} t={t} a={s + 0.3} x={x} y={y} r={r * 0.7} c={c} w={6} />);
  }
  return <g>{out}</g>;
};

/* ---- chalk-gold tally marks: n of them, in neat gates of five ---- */
export const Tally: React.FC<{x: number; y: number; n: number; s?: number; cols?: number}> = ({x, y, n, s = 1, cols = 10}) => {
  const out = [];
  for (let i = 0; i < n; i++) {
    const g = Math.floor(i / 5),
      j = i % 5,
      gx = x + (g % cols) * 64 * s,
      gy = y + Math.floor(g / cols) * 70 * s;
    out.push(
      j < 4 ? (
        <path key={i} d={`M${gx + j * 12 * s} ${gy}v${46 * s}`} stroke="#fff6dc" strokeWidth={5 * s} strokeLinecap="round" />
      ) : (
        <path key={i} d={`M${gx - 6 * s} ${gy + 36 * s}L${gx + 44 * s} ${gy + 8 * s}`} stroke="#ffd98a" strokeWidth={5 * s} strokeLinecap="round" />
      ),
    );
  }
  return <g>{out}</g>;
};

/* ---- a framed painting on the wall that jumps with each thump ---- */
export const Frame: React.FC<{x: number; y: number; w: number; h: number; jump: number; a?: number}> = ({x, y, w, h, jump, a = 0}) => {
  const id = `fr${Math.round(x)}${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y - jump * 22}) rotate(${a + jump * 5})`}>
      <defs>
        <linearGradient id={`${id}s`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffb98a" />
          <stop offset=".55" stopColor="#ffe2b0" />
          <stop offset="1" stopColor="#fff4d8" />
        </linearGradient>
        <linearGradient id={`${id}w`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8fc4e0" />
          <stop offset="1" stopColor="#4a86b8" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} />
        </clipPath>
      </defs>
      {/* its shadow on the wall stays put while the frame jumps */}
      <rect x={-w / 2 - 6} y={-h / 2 + jump * 22 + 4} width={w + 40} height={h + 40} rx={8} fill="#5a2a1a" opacity={0.18} />
      <path d={`M0 ${-h / 2 - 46}L${-w / 3} ${-h / 2 - 16}M0 ${-h / 2 - 46}L${w / 3} ${-h / 2 - 16}`} stroke="#8a5a2a" strokeWidth={3} />
      <circle cy={-h / 2 - 46} r={7} fill="url(#gGold)" stroke={INK} strokeWidth={2} />
      <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} rx={8} fill="url(#gGold)" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={4} fill="none" stroke="#fff2b8" strokeWidth={3} opacity={0.8} />
      <rect x={-w / 2 - 7} y={-h / 2 - 7} width={w + 14} height={h + 14} fill="#a86a12" />
      <g clipPath={`url(#${id}c)`}>
        {/* a little painting: a lake palace at sunset */}
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}s)`} />
        <circle cx={w * 0.22} cy={-h * 0.12} r={h * 0.13} fill="#fff3b0" />
        <path d={`M${-w / 2} ${h * 0.08}Q${-w * 0.25} ${-h * 0.14} 0 ${h * 0.04}T${w / 2} ${-h * 0.02}V${h / 2}H${-w / 2}Z`} fill="#d99a8a" />
        <path d={`M${-w / 2} ${h * 0.16}Q${-w * 0.1} ${h * 0.02} ${w * 0.2} ${h * 0.12}T${w / 2} ${h * 0.1}V${h / 2}H${-w / 2}Z`} fill="#b87a7a" />
        <g transform={`translate(${-w * 0.12} ${h * 0.14})`} fill="#fff8ec" stroke={INK} strokeWidth={1.2}>
          <rect x={-w * 0.16} y={-h * 0.12} width={w * 0.32} height={h * 0.12} />
          <path d={`M${-w * 0.07} ${-h * 0.12}Q${-w * 0.07} ${-h * 0.3} 0 ${-h * 0.33}Q${w * 0.07} ${-h * 0.3} ${w * 0.07} ${-h * 0.12}Z`} />
          <path d={`M${-w * 0.15} ${-h * 0.12}V${-h * 0.22}M${w * 0.15} ${-h * 0.12}V${-h * 0.22}`} strokeWidth={2.4} />
        </g>
        <rect x={-w / 2} y={h * 0.14} width={w} height={h * 0.36} fill={`url(#${id}w)`} />
        {[0.2, 0.3, 0.4].map((q) => (
          <path key={q} d={`M${-w * 0.3 + q * 40} ${h * q}h${w * 0.22}`} stroke="#fff" strokeWidth={2} opacity={0.7} strokeLinecap="round" />
        ))}
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={2} />
      <path d={`M${-w / 2 + 6} ${-h / 2 + 6}L${-w * 0.1} ${-h / 2 + 6}L${-w / 2 + 6} ${h * 0.1}Z`} fill="#fff" opacity={0.25} />
    </g>
  );
};

/* ---- a grand drum on a stand, and the porter's trolley that takes it away ---- */
export const Drum: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-150 -60V60A150 40 0 0 0 150 60V-60Z" fill="url(#gRed)" />
    {[-120, -60, 0, 60, 120].map((q, i) => (
      <path key={i} d={`M${q} ${-60 + Math.abs(q) * 0.05 + 30}L${q + (i % 2 ? 30 : -30)} ${60 + 34 - Math.abs(q) * 0.06}`} stroke="url(#gGold)" strokeWidth={8} />
    ))}
    <ellipse cy={-60} rx={150} ry={40} fill="url(#gIvory)" />
    <path d="M-150 54A150 40 0 0 0 150 54" stroke="url(#gGold)" strokeWidth={14} fill="none" />
    <path d="M-150 -54A150 40 0 0 0 150 -54" stroke="url(#gGold)" strokeWidth={14} fill="none" />
  </g>
);
export const Trolley: React.FC<{x: number; y: number; s?: number; t: number; go?: number}> = ({x, y, s = 1, t, go = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-190 -230Q-200 -270 -170 -280H170Q200 -270 190 -230" stroke="url(#gGold)" strokeWidth={14} fill="none" />
    <path d="M-180 -270V-40M180 -270V-40" stroke="url(#gGold)" strokeWidth={12} />
    <rect x={-210} y={-50} width={420} height={30} rx={8} fill="#c2213e" />
    {[-150, 150].map((q) => (
      <g key={q} transform={`translate(${q} 0) rotate(${(t * go * 400) % 360})`}>
        <circle r={30} fill="#3a2a2a" />
        <circle r={12} fill="url(#gGold)" />
        <path d="M0 -30V30M-30 0H30" stroke="#6a5a5a" strokeWidth={3} />
      </g>
    ))}
  </g>
);

/* ---- the complaint form on hotel card, with fields that write themselves (p = 0..1 each) ---- */
export const Form: React.FC<{x: number; y: number; s?: number; a?: number; fields: [string, string, number][]; head?: number}> = ({x, y, s = 1, a = 0, fields}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <rect x={-334} y={-424} width={680} height={980} rx={14} fill="#3a1018" opacity={0.2} />
    <rect x={-340} y={-430} width={680} height={980} rx={14} fill="url(#gIvory)" stroke={INK} strokeWidth={5} />
    <rect x={-340} y={-430} width={680} height={120} rx={14} fill={RUBY} stroke={INK} strokeWidth={5} />
    <rect x={-337} y={-330} width={674} height={22} fill={RUBY} />
    <text x={0} y={-352} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={54} fill="#fff6dc">
      GUEST COMPLAINT
    </text>
    {fields.map(([k, v, p], i) => {
      const n = Math.round(v.length * cl(p));
      return (
        <g key={i} transform={`translate(-290 ${-230 + i * 200})`}>
          <text x={0} y={0} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={RUBY}>
            {k}
          </text>
          <path d="M0 96H580" stroke="#c9a77a" strokeWidth={3} />
          <text x={0} y={80} fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#1d2a5a" fontStyle="italic">
            {v.slice(0, n)}
          </text>
        </g>
      );
    })}
  </g>
);
export const Stamp: React.FC<{x: number; y: number; p: number; a?: number; s?: number; word?: string}> = ({x, y, p, a = -14, s = 1, word = 'NOTED'}) => {
  if (p <= 0) return null;
  const k = mix(2.2, 1, back(cl(p))) * s;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} opacity={cl(p * 3) * 0.92}>
      <rect x={-200} y={-66} width={400} height={132} rx={18} fill="none" stroke="#2a7a5a" strokeWidth={12} />
      <text textAnchor="middle" y={27} fontFamily={fontFamily} fontWeight={800} fontSize={76} fill="#2a7a5a">
        {word}
      </text>
    </g>
  );
};

/* ---- a little brass plaque with words, nailed on a painting ---- */
export const Plaque: React.FC<{x: number; y: number; s?: number; c?: string; fg?: string; p?: number; a?: number; children: string}> = ({x, y, s = 44, c = '#fff4dc', fg = INK, p = 1, a = 0, children}) => {
  if (p <= 0) return null;
  const w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[iIl.,:!' ]/.test(ch) ? 0.36 : /[A-Z0-9]/.test(ch) ? 0.74 : 0.6), 0) * s + s * 1.3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${p})`}>
      <rect x={-w / 2 - 7} y={-s * 0.95} width={w + 14} height={s * 1.9} rx={s * 0.4} fill="url(#gGold)" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2} y={-s * 0.75} width={w} height={s * 1.5} rx={s * 0.3} fill={c} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};

/** dust puff when a door slams */
export const Puff: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string; seed?: number}> = ({t, a, x, y, r = 90, n = 9, c = '#fff1d8', seed = 0}) => {
  const p = (t - a) / 0.8;
  if (p < 0 || p > 1) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = (Math.PI * 2 * i) / n + rnd(i + seed),
          e = eo(p);
        return <circle key={i} cx={x + Math.cos(g) * r * e} cy={y + Math.sin(g) * r * 0.5 * e} r={r * 0.28 * (1 - p) * (0.6 + rnd(i * 3 + seed))} fill={c} stroke={INK} strokeWidth={2} strokeOpacity={0.25} />;
      })}
    </g>
  );
};
/** wobble lines beside something that just banged */
export const Wobble: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string}> = ({t, a, x, y, s = 1, c = '#fff'}) => {
  const p = (t - a) / 0.7;
  if (p < 0 || p > 1) return null;
  return (
    <g opacity={1 - p} transform={`translate(${x} ${y}) scale(${s * (0.8 + p * 0.5)})`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round">
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 80} -40q${d * 20} 20 0 40t0 40`} />
          <path d={`M${d * 120} -60q${d * 24} 30 0 60t0 60`} />
        </g>
      ))}
    </g>
  );
};
/** sparkles */
export const Twinkle: React.FC<{t: number; pts: [number, number][]; r?: number; c?: string}> = ({t, pts, r = 16, c = '#fff6d0'}) => (
  <g>
    {pts.map(([x, y], i) => (
      <Spark key={i} x={x} y={y} r={r * Math.abs(sn(t, 1.3 + rnd(i) * 1.1, rnd(i * 3)))} c={c} />
    ))}
  </g>
);
/** a big curved arrow along a path, drawn from 0 to p */
export const PathArrow: React.FC<{d: string; p: number; c?: string; w?: number; len?: number}> = ({d, p, c = LAMP, w = 16, len = 2000}) =>
  p <= 0 ? null : (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={w + 8} strokeDasharray={`${len * cl(p)} ${len * 2}`} opacity={0.6} />
      <path d={d} stroke={c} strokeWidth={w} strokeDasharray={`${len * cl(p)} ${len * 2}`} />
    </g>
  );
export const lerp2 = (a: [number, number], b: [number, number], p: number): [number, number] => [mix(a[0], b[0], p), mix(a[1], b[1], p)];
export const eased = (t: number, a: number, b: number) => pr(t, a, b, eio);
