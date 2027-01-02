// The cast, props and sets of "frozen-lake". People, Sultan and the places are painted (pictures.json); everything that has to act is drawn here.
import React from 'react';
import {Glow, Pic, Spark, Txt, back, blink, cl, fontFamily, hOf, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INK = '#16324a'; // the navy outline used on everything drawn here
export const ICE = '#e9fbff';
const skin = '#cf8a5b',
  brow = '#1d1418';
/** Tara is painted at a different scale in each pose: k says how much to shrink each pose so that her head stays one size */
const POSE = {tara_explain: 1, tara_lower: 0.93, tara_feed: 0.67, tara_sit: 0.64} as const;
const S = 1.22;
const PEOPLE = {
  tara_explain: {face: [322, 210, 36], skin, brow, size: S},
  tara_lower: {face: [386, 254, 34], skin, brow, size: S / 0.93, tilt: 6},
  tara_feed: {face: [540, 330, 45], skin, brow, size: S / 0.67, tilt: 10},
  tara_sit: {face: [472, 372, 55], skin, brow, size: S / 0.64},
} satisfies Record<string, Person>;
const people = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'tara_explain');
export type TaraPose = keyof typeof POSE;
/** Tara: x,y = between her feet (or under her knees / seat); gh = how tall she would stand */
export const Tara: React.FC<{t: number; id: TaraPose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; shut?: number}> = ({id, gh, t, ...r}) => (
  <people.Kid t={t} id={id} gh={gh * POSE[id]} {...r} a={(r.a || 0) + sn(t, 3.1, 0.2) * 0.6} />
);
/** where a pixel of a Tara picture lands on screen */
export const taraAt = (id: TaraPose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => people.at(id, x, y, gh * POSE[id], px, py, flip);

/** Mr Bhalla: his faces are painted, so he only breathes, sways and leans. h = his height on screen */
export const Bhalla: React.FC<{t: number; id: 'bhalla_boast' | 'bhalla_quiet'; x: number; y: number; h: number; flip?: boolean; a?: number; o?: number; puff?: number}> = ({t, id, x, y, h, flip, a = 0, o = 1, puff = 0}) => {
  const W = id === 'bhalla_boast' ? 1100 : 507,
    k = h / hOf(id, W),
    br = 1 + sn(t, 3.4) * 0.006 + puff * 0.03;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.1, 0.3) * 0.7}) scale(${(flip ? -k : k) * (1 + puff * 0.02)} ${k * br})`}>
      <ellipse cx={0} cy={-6} rx={W * 0.36} ry={28} fill="#1d3550" opacity={0.25} />
      <Pic id={id} x={-W / 2} y={-hOf(id, W)} w={W} />
    </g>
  );
};

/** Sultan the koi, side-on, facing right; x,y = middle of his body, w = his length. His tail beats; sleep closes his eye */
export const Sultan: React.FC<{t: number; x: number; y: number; w: number; a?: number; flip?: boolean; sleep?: number; beat?: number; o?: number; ghost?: string}> = ({t, x, y, w, a = 0, flip, sleep = 0, beat = 1, o = 1, ghost}) => {
  const k = w / 1400,
    tail = sn(t, 1.3 / Math.max(0.35, beat)) * 7 * beat,
    shut = Math.max(sleep, blink(t, 0.7)),
    id = 'sul' + Math.round(x * 3 + y * 7 + w);
  return (
    <g opacity={o} transform={`translate(${x} ${y + sn(t, 2.6) * 6 * beat}) rotate(${a + sn(t, 3.3) * 1.5 * beat}) scale(${flip ? -k : k} ${k}) translate(-700 -346)`}>
      <defs>
        <clipPath id={id + 't'}>
          <rect x={-40} y={-40} width={580} height={780} />
        </clipPath>
        <clipPath id={id + 'b'}>
          <rect x={480} y={-40} width={1000} height={780} />
        </clipPath>
      </defs>
      <g transform={`rotate(${tail} 520 330)`} clipPath={`url(#${id}t)`}>
        <Pic id="sultan_swim" x={0} y={0} w={1400} />
      </g>
      <g clipPath={`url(#${id}b)`}>
        <Pic id="sultan_swim" x={0} y={0} w={1400} />
      </g>
      {ghost && <rect x={0} y={0} width={1400} height={692} fill={ghost} opacity={0.0} />}
      {shut > 0.05 && (
        <g>
          <circle cx={1190} cy={265} r={40} fill="#f6a640" />
          <path d={`M1152 ${265 + 6 * shut}Q1190 ${265 + 24 * shut} 1228 ${265 + 6 * shut}`} stroke="#6b3412" strokeWidth={7} fill="none" strokeLinecap="round" opacity={shut} />
        </g>
      )}
    </g>
  );
};

/** colours that shade the drawn things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pIce" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".3" stopColor="#dff6ff" />
      <stop offset="1" stopColor="#9fd6ee" />
    </linearGradient>
    <linearGradient id="pIceSide" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f4fdff" stopOpacity=".95" />
      <stop offset=".6" stopColor="#bfe8f7" stopOpacity=".9" />
      <stop offset="1" stopColor="#7fc3e2" stopOpacity=".92" />
    </linearGradient>
    <linearGradient id="pGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".55" />
      <stop offset=".18" stopColor="#e6f8ff" stopOpacity=".18" />
      <stop offset=".8" stopColor="#e6f8ff" stopOpacity=".1" />
      <stop offset="1" stopColor="#ffffff" stopOpacity=".45" />
    </linearGradient>
    <linearGradient id="pSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f6fafc" />
      <stop offset=".45" stopColor="#b5c4cc" />
      <stop offset=".62" stopColor="#8899a4" />
      <stop offset="1" stopColor="#cfd9de" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffeaa6" />
      <stop offset=".5" stopColor="#e3a636" />
      <stop offset="1" stopColor="#94601a" />
    </linearGradient>
    <linearGradient id="pRedLiq" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ff8a7a" />
      <stop offset=".45" stopColor="#e8392f" />
      <stop offset="1" stopColor="#a8171a" />
    </linearGradient>
    <linearGradient id="pCard" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf6" />
      <stop offset="1" stopColor="#f1e4c8" />
    </linearGradient>
    <linearGradient id="pPanel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".93" />
      <stop offset="1" stopColor="#eaf7ff" stopOpacity=".9" />
    </linearGradient>
    <linearGradient id="pHeater" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fff3ea" />
      <stop offset=".5" stopColor="#f2d4c4" />
      <stop offset="1" stopColor="#c99886" />
    </linearGradient>
    <linearGradient id="pMango" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffd25a" />
      <stop offset=".5" stopColor="#ffa41f" />
      <stop offset="1" stopColor="#e07a0a" />
    </linearGradient>
    <linearGradient id="pWarm" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd9c2" stopOpacity=".85" />
      <stop offset="1" stopColor="#ff9f86" stopOpacity=".85" />
    </linearGradient>
    <linearGradient id="pCold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#bfe7ff" stopOpacity=".9" />
      <stop offset="1" stopColor="#4d9ee0" stopOpacity=".9" />
    </linearGradient>
    <radialGradient id="pBall" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".9" />
      <stop offset=".35" stopColor="#ffffff" stopOpacity=".15" />
      <stop offset="1" stopColor="#000000" stopOpacity=".18" />
    </radialGradient>
  </defs>
);

/* ---- temperatures as colours: 0 °C is pale ice, 4 °C is the deep lake blue, warm water is coral ---- */
const ss = (x: number) => x * x * (3 - 2 * x);
export const tCol = (T: number) => (T <= 4 ? mixc('#e4f7ff', '#2a74d0', cl(T / 4)) : mixc('#3a86e6', '#ff7d50', ss(cl((T - 6.4) / 1.4))));

/** a parcel of lake water with a face. T = its temperature; it shivers when cold, wears a crown when it is the densest */
export const Blob: React.FC<{t: number; x: number; y: number; r?: number; T: number; mood?: 'calm' | 'shiver' | 'happy' | 'smug' | 'shock' | 'sleep' | 'no'; crown?: number; scarf?: boolean; seed?: number; o?: number; num?: boolean; arms?: 'cross' | 'up' | null}> = ({
  t, x, y, r = 50, T, mood = 'calm', crown = 0, scarf, seed = 0, o = 1, num, arms = null,
}) => {
  if (o <= 0 || r <= 0) return null;
  const c = tCol(T),
    dark = mixc(c, '#0d2a4a', 0.45),
    sh = mood === 'shiver' ? Math.sin(t * 50 + seed) * r * 0.04 : 0,
    sq = 1 + sn(t, 1.6, rnd(seed)) * 0.04,
    shut = mood === 'sleep' ? 1 : blink(t, rnd(seed) * 3),
    look = mood === 'no' ? Math.sin(t * 9) * 0.9 : 0,
    ink = T < 2.5 ? '#1d4f78' : INK;
  return (
    <g opacity={o} transform={`translate(${x + sh} ${y}) scale(${(r / 50) * (2 - sq)} ${(r / 50) * sq})`}>
      <ellipse cy={44} rx={40} ry={8} fill="#0d2a4a" opacity={0.18} />
      {arms === 'cross' && <path d="M-34 14Q0 34 34 14" stroke={dark} strokeWidth={13} fill="none" strokeLinecap="round" />}
      {arms === 'up' && (
        <g stroke={dark} strokeWidth={11} strokeLinecap="round" fill="none">
          <path d={`M-40 0Q-62 -26 -58 ${-50 + sn(t, 0.5) * 6}`} />
          <path d={`M40 0Q62 -26 58 ${-50 - sn(t, 0.5) * 6}`} />
        </g>
      )}
      <path d="M0 -54C22 -54 50 -24 50 8C50 34 28 48 0 48C-28 48 -50 34 -50 8C-50 -24 -22 -54 0 -54Z" fill={c} stroke={ink} strokeWidth={4.5} />
      <path d="M0 -54C22 -54 50 -24 50 8C50 34 28 48 0 48C-28 48 -50 34 -50 8C-50 -24 -22 -54 0 -54Z" fill="url(#pBall)" />
      <ellipse cx={-20} cy={-22} rx={9} ry={14} fill="#fff" opacity={0.7} transform="rotate(30 -20 -22)" />
      {[-15, 15].map((d) =>
        shut > 0.6 || mood === 'happy' ? (
          <path key={d} d={`M${d - 7} 2q7 ${mood === 'happy' ? -8 : 6} 14 0`} stroke={ink} strokeWidth={4} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={2} rx={mood === 'shock' ? 10 : 8} ry={mood === 'shock' ? 12 : 10} fill="#fff" stroke={ink} strokeWidth={2} />
            <circle cx={d + look * 3} cy={mood === 'smug' ? 4 : 3} r={4.6} fill={ink} />
            {mood === 'smug' && <rect x={d - 10} y={-10} width={20} height={9} fill={c} />}
          </g>
        ),
      )}
      {mood === 'shiver' ? (
        <path d="M-12 22l4 -4l4 4l4 -4l4 4l4 -4l4 4" stroke={ink} strokeWidth={3.4} fill="none" strokeLinejoin="round" />
      ) : mood === 'shock' ? (
        <ellipse cy={24} rx={6} ry={8} fill={ink} />
      ) : mood === 'no' ? (
        <path d="M-10 24H10" stroke={ink} strokeWidth={4} strokeLinecap="round" />
      ) : (
        <path d={mood === 'happy' || mood === 'smug' ? 'M-12 18Q0 30 12 18' : 'M-8 20Q0 25 8 20'} stroke={ink} strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
      {mood !== 'shock' && <ellipse cx={-27} cy={16} rx={7} ry={4} fill="#ff8a8a" opacity={0.45} />}
      {mood !== 'shock' && <ellipse cx={27} cy={16} rx={7} ry={4} fill="#ff8a8a" opacity={0.45} />}
      {scarf && (
        <g stroke={INK} strokeWidth={3} strokeLinejoin="round">
          <path d="M-42 26Q0 44 42 26L44 36Q0 56 -44 36Z" fill="#ef6a6a" />
          <path d={`M24 38L${30 + sn(t, 0.8) * 4} 64L42 62L36 36Z`} fill="#ef6a6a" />
          <path d="M-30 33L-26 44M-12 37L-10 48M6 38L6 49M22 35L20 46" stroke="#fff" strokeWidth={3} opacity={0.8} />
        </g>
      )}
      {crown > 0 && (
        <g transform={`translate(0 ${-50 - (1 - crown) * 40}) scale(${crown})`} stroke="#8a5a0a" strokeWidth={3} strokeLinejoin="round">
          <path d="M-24 4L-28 -24L-12 -10L0 -30L12 -10L28 -24L24 4Z" fill="url(#pBrass)" />
          <circle cy={-30} r={4} fill="#ff6a8a" />
        </g>
      )}
      {num && (
        <g transform="translate(0 -78)">
          <rect x={-40} y={-24} width={80} height={44} rx={22} fill="#fff" stroke={ink} strokeWidth={3.5} />
          <text textAnchor="middle" y={11} fontFamily={fontFamily} fontWeight={800} fontSize={31} fill={ink}>
            {`${Math.round(T)}°C`}
          </text>
        </g>
      )}
    </g>
  );
};

/** a glass thermometer: (x, y) is the bulb; it reads T (0 to 12 °C) on a tube h long */
export const Thermo: React.FC<{t: number; x: number; y: number; h?: number; T: number; s?: number; a?: number; lock?: number; tag?: boolean}> = ({t, x, y, h = 300, T, s = 1, a = 0, lock = 0, tag = true}) => {
  const top = -h,
    q = cl(T / 12),
    lev = -38 - (h - 60) * q;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <rect x={-17} y={top - 20} width={34} height={h - 10} rx={17} fill="#ffffff" opacity={0.85} stroke={INK} strokeWidth={5} />
      <rect x={-7} y={lev} width={14} height={-lev} fill="url(#pRedLiq)" />
      {[...Array(13)].map((_, i) => (
        <rect key={i} x={i % 2 ? 2 : -14} y={-38 - (h - 60) * (i / 12) - 1.5} width={i % 2 ? 10 : 14} height={3} fill={INK} opacity={0.75} />
      ))}
      <circle r={30} fill="url(#pRedLiq)" stroke={INK} strokeWidth={5} />
      <ellipse cx={-9} cy={-10} rx={7} ry={10} fill="#fff" opacity={0.7} />
      <rect x={-10} y={top - 10} width={6} height={h - 50} rx={3} fill="#fff" opacity={0.7} />
      <circle cx={0} cy={top - 30} r={9} fill="url(#pBrass)" stroke={INK} strokeWidth={3} />
      {tag && (
        <g transform={`translate(${62} ${lev}) rotate(${-a})`}>
          <path d="M-22 0L-8 -12V12Z" fill={lock > 0.5 ? '#2a74d0' : '#ffffff'} stroke={INK} strokeWidth={3} />
          <rect x={-10} y={-30} width={118} height={60} rx={16} fill={lock > 0.5 ? '#2a74d0' : '#ffffff'} stroke={INK} strokeWidth={4} />
          <text x={49} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={lock > 0.5 ? '#ffffff' : INK}>
            {`${Math.round(T)}°C`}
          </text>
        </g>
      )}
      {lock > 0 && <Glow x={0} y={0} r={110 * lock} c="#bfe6ff" o={0.6 * lock * (0.8 + 0.2 * sn(t, 0.7))} />}
    </g>
  );
};

/** a slab of ice from x0 to x1, its top at y, th thick; cracks and glints */
export const IceSlab: React.FC<{t: number; x0: number; x1: number; y: number; th: number; seed?: number; snow?: boolean; o?: number}> = ({t, x0, x1, y, th, seed = 0, snow = true, o = 1}) => {
  if (x1 - x0 < 2 || o <= 0) return null;
  return (
    <g opacity={o}>
      <rect x={x0} y={y} width={x1 - x0} height={th} fill="url(#pIceSide)" stroke="#5aa6cc" strokeWidth={3} />
      <rect x={x0} y={y} width={x1 - x0} height={Math.min(14, th * 0.3)} fill="#ffffff" opacity={0.9} />
      {snow && <path d={`M${x0} ${y + 2}${[...Array(Math.ceil((x1 - x0) / 60))].map((_, i) => `Q${x0 + i * 60 + 30} ${y - 8 - rnd(i + seed) * 6} ${Math.min(x1, x0 + i * 60 + 60)} ${y + 2}`).join('')}V${y + 6}H${x0}Z`} fill="#ffffff" />}
      {[...Array(Math.ceil((x1 - x0) / 170))].map((_, i) => {
        const cx = x0 + 60 + i * 170 + rnd(i * 3 + seed) * 80;
        return cx > x1 - 20 ? null : (
          <path key={i} d={`M${cx} ${y + th * 0.2}l${12 + rnd(i) * 10} ${th * 0.3}l-14 ${th * 0.25}l10 ${th * 0.2}`} stroke="#ffffff" strokeWidth={2.5} fill="none" opacity={0.75} />
        );
      })}
      {[...Array(4)].map((_, i) => (
        <Spark key={i} x={mix(x0, x1, rnd(i * 7 + seed))} y={y + 6} r={10 + 10 * Math.abs(sn(t, 1.7 + i * 0.3, rnd(i + seed)))} c="#ffffff" />
      ))}
    </g>
  );
};

/** frost creeping over water: p from 0 (none) to 1 (covered); it grows from the far right edge of [x0, x1] towards x0 */
export const Frost: React.FC<{t: number; x0: number; x1: number; y0: number; y1: number; p: number; seed?: number; lean?: number}> = ({t, x0, x1, y0, y1, p, seed = 0, lean = 260}) => {
  if (p <= 0) return null;
  const e = mix(x1, x0, p),
    pts = [...Array(13)].map((_, i) => {
      const y = mix(y0, y1, i / 12);
      // farther water (higher up) freezes first: the edge leans
      return `${e - (1 - i / 12) * lean * p + (i % 2 ? 1 : -1) * rnd(i + seed) * 40} ${y}`;
    });
  return (
    <g>
      <defs>
        <linearGradient id="frostG" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset=".3" stopColor="#f2fbff" stopOpacity=".75" />
          <stop offset="1" stopColor="#e2f5ff" stopOpacity=".88" />
        </linearGradient>
      </defs>
      <path d={`M${x1 + 40} ${y0}L${pts.join('L')}L${x1 + 40} ${y1}Z`} fill="url(#frostG)" />
      {[...Array(10)].map((_, i) => {
        const fx = mix(x0, x1, rnd(i * 3 + seed)),
          fy = mix(y0, y1, rnd(i * 5 + seed));
        return fx > e ? <path key={i} d={`M${fx} ${fy}l${30 + rnd(i) * 40} ${10 + rnd(i * 2) * 20}l${20} ${-14}l${30} ${12}`} stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.8} /> : null;
      })}
      {[...Array(14)].map((_, i) => {
        const fx = mix(x0, x1, rnd(i * 3 + seed + 1));
        return fx > e ? <Spark key={i} x={fx} y={mix(y0, y1, rnd(i * 5 + seed + 2))} r={8 + 8 * Math.abs(sn(t, 1.3, rnd(i)))} c="#ffffff" /> : null;
      })}
    </g>
  );
};

/** a tiny skater: x,y = the blades; c = coat colour; it glides and leans */
export const Skater: React.FC<{t: number; x: number; y: number; s?: number; c?: string; seed?: number; flip?: boolean; o?: number}> = ({t, x, y, s = 1, c = '#c0392b', seed = 0, flip, o = 1}) => {
  const ph = t * 1.6 + rnd(seed) * 6,
    lean = Math.sin(ph) * 8,
    leg = Math.sin(ph) * 10,
    sc = ['#ffd23a', '#ffffff', '#2fb5a8', '#ff7aa2'][Math.floor(rnd(seed * 3) * 4)],
    hat = ['#7a4dc0', '#e74c3c', '#ffd23a', '#2a74d0'][Math.floor(rnd(seed * 5) * 4)],
    sk = ['#c98458', '#a8693f', '#e0a477', '#8a5434'][Math.floor(rnd(seed * 7) * 4)],
    hair = rnd(seed * 9) > 0.5 ? '#2a1a14' : '#4a2c1c',
    la = `M-7 -40L${-19} ${-30 + Math.sin(ph) * 3}`,
    ra = `M7 -40L19 ${-32 - Math.sin(ph) * 3}`;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={1} rx={18} ry={3.5} fill="#1d3550" opacity={0.22} />
      <g transform={`rotate(${lean})`}>
        {/* legs in dark trousers, white boots on silver blades */}
        <path d={`M-3 -22L${-6 + leg * 0.4} -5M3 -22L${8 - leg * 0.6} -6`} stroke={INK} strokeWidth={8} />
        <path d={`M-3 -22L${-6 + leg * 0.4} -5M3 -22L${8 - leg * 0.6} -6`} stroke="#34405e" strokeWidth={5} />
        <path d={`M${-10 + leg * 0.4} -6h8v-4h-6zM${4 - leg * 0.6} -7h8v-4h-6z`} fill="#ffffff" stroke={INK} strokeWidth={1.6} />
        <path d={`M${-12 + leg * 0.4} -1H${1 + leg * 0.4}M${2 - leg * 0.6} -2H${15 - leg * 0.6}`} stroke="#b8c6d0" strokeWidth={2.2} />
        {/* puffy coat, lit from the upper left */}
        <path d="M-10 -21Q-12 -36 -8 -45Q0 -50 8 -45Q12 -36 10 -21Q0 -18 -10 -21Z" fill={c} stroke={INK} strokeWidth={2} />
        <path d="M-7 -24Q-9 -36 -5 -43" stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.35} />
        <path d="M-10 -31Q0 -28 10 -31" stroke={INK} strokeWidth={1.2} fill="none" opacity={0.35} />
        {/* arms out for balance, with mittens */}
        <path d={`${la}${ra}`} stroke={INK} strokeWidth={7} />
        <path d={`${la}${ra}`} stroke={c} strokeWidth={4.4} />
        <circle cx={-19} cy={-30 + Math.sin(ph) * 3} r={3.4} fill={sc} stroke={INK} strokeWidth={1.4} />
        <circle cx={19} cy={-32 - Math.sin(ph) * 3} r={3.4} fill={sc} stroke={INK} strokeWidth={1.4} />
        {/* scarf with a tail that flies */}
        <path d={`M-7 -45Q0 -41 7 -45M-5 -44L${-13 - Math.sin(ph * 2) * 2} -37`} stroke={INK} strokeWidth={6} fill="none" />
        <path d={`M-7 -45Q0 -41 7 -45M-5 -44L${-13 - Math.sin(ph * 2) * 2} -37`} stroke={sc} strokeWidth={3.6} fill="none" />
        {/* head, hair and a bobble hat */}
        <circle cy={-53} r={8} fill={sk} stroke={INK} strokeWidth={1.8} />
        <path d="M-8 -52Q-9 -46 -6 -44M8 -52Q9 -46 6 -44" stroke={hair} strokeWidth={2.4} fill="none" />
        <path d="M-9 -55Q0 -70 9 -55Z" fill={hat} stroke={INK} strokeWidth={1.8} />
        <path d="M-9.5 -55.5H9.5" stroke="#ffffff" strokeWidth={2.4} opacity={0.8} />
        <circle cy={-66} r={3.4} fill="#ffffff" stroke={INK} strokeWidth={1.4} />
        <circle cx={-3} cy={-52} r={1.6} fill="#ff9a8a" opacity={0.8} />
      </g>
    </g>
  );
};
/** the crowd on the ice: n skaters going round inside a box */
export const Skaters: React.FC<{t: number; n: number; x0: number; x1: number; y0: number; y1: number; s?: number; show?: number; seed?: number; speed?: number}> = ({t, n, x0, x1, y0, y1, s = 1, show = 1, seed = 0, speed = 1}) => (
  <g>
    {[...Array(n)]
      .map((_, i) => {
        const row = rnd(i * 2.3 + seed),
          dir = rnd(i * 4.1 + seed) > 0.5 ? 1 : -1,
          W = x1 - x0 + 200,
          X = x0 - 100 + ((((rnd(i + seed) * W + dir * t * (40 + 50 * rnd(i * 7)) * speed) % W) + W) % W),
          Y = mix(y0, y1, row),
          k = mix(0.6, 1.15, row) * s,
          on = cl((show * n - i) * 1.5);
        return {i, X, Y, k, dir, on};
      })
      .sort((a, b) => a.Y - b.Y)
      .map(({i, X, Y, k, dir, on}) =>
        on > 0 ? <Skater key={i} t={t} x={X} y={Y} s={k * (0.6 + 0.4 * pr(on, 0, 1, back))} seed={i + seed} flip={dir < 0} c={['#c0392b', '#7a4dc0', '#2a74d0', '#1f8a6a', '#e67e22', '#8e2a4a'][i % 6]} o={on} /> : null,
      )}
  </g>
);

/** the lake under the ice in one tall picture: `under` on top, `bottom` below; the surface is at y = 0, the pebbles near y = 1650 */
export const DEEP = 700;
export const Depth: React.FC<{t: number; light?: number}> = ({t, light = 0.26}) => (
  <g>
    <defs>
      <linearGradient id="dFade" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".6" stopColor="#fff" />
        <stop offset="1" stopColor="#000" />
      </linearGradient>
      <mask id="dMask" maskUnits="userSpaceOnUse" x={-200} y={-200} width={2400} height={1400}>
        <rect x={-200} y={-200} width={2400} height={1340} fill="url(#dFade)" />
      </mask>
      <linearGradient id="dJoin" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#2a86b4" />
        <stop offset=".7" stopColor="#257fb0" />
        <stop offset="1" stopColor="#257fb0" stopOpacity="0" />
      </linearGradient>
    </defs>
    <Pic id="bottom" x={-96} y={-54 + DEEP} w={2112} />
    <rect x={-120} y={DEEP - 60} width={2160} height={440} fill="url(#dJoin)" />
    <g mask="url(#dMask)">
      <Pic id="under" x={-96} y={-54} w={2112} />
    </g>
    <g style={{mixBlendMode: 'screen'}}>
      {[0, 1, 2, 3].map((i) => (
        <polygon key={i} points={`${300 + i * 420 + sn(t, 9, i * 0.3) * 60},-60 ${420 + i * 420 + sn(t, 9, i * 0.3) * 60},-60 ${560 + i * 400},1700 ${300 + i * 400},1700`} fill="#e6fbff" opacity={0.08 + 0.04 * sn(t, 3.3, i * 0.4)} />
      ))}
    </g>
    <rect x={-200} y={-200} width={2400} height={2200} fill="#cdf3ff" opacity={light} style={{mixBlendMode: 'screen'}} />
  </g>
);

/** rising bubbles and drifting specks in water */
export const Bubbles: React.FC<{t: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; seed?: number; o?: number}> = ({t, n = 18, x0 = 0, x1 = 1920, y0 = 0, y1 = 1080, seed = 0, o = 0.8}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const H = y1 - y0,
        q = ((t * (0.12 + rnd(i * 3 + seed) * 0.12) + rnd(i + seed)) % 1),
        r = 4 + rnd(i * 5 + seed) * 9;
      return (
        <g key={i} opacity={o * Math.sin(q * Math.PI)}>
          <circle cx={mix(x0, x1, rnd(i * 7 + seed)) + sn(t, 2 + rnd(i), rnd(i)) * 14} cy={y1 - q * H} r={r} fill="none" stroke="#ffffff" strokeWidth={2.4} />
          <circle cx={mix(x0, x1, rnd(i * 7 + seed)) + sn(t, 2 + rnd(i), rnd(i)) * 14 - r * 0.35} cy={y1 - q * H - r * 0.35} r={r * 0.25} fill="#ffffff" />
        </g>
      );
    })}
  </g>
);

/** a white card with words, a little shadow and a tilt */
export const Card: React.FC<{x: number; y: number; w: number; h: number; a?: number; s?: number; children?: any; c?: string}> = ({x, y, w, h, a = 0, s = 1, children, c = 'url(#pCard)'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={14} fill="#0d2a4a" opacity={0.22} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={c} stroke={INK} strokeWidth={4} />
    {children}
  </g>
);
/** words drawn without an outline, for cards */
export const Word: React.FC<{x: number; y: number; s: number; c?: string; children: any; w?: number; anchor?: any; o?: number}> = ({x, y, s, c = INK, children, w = 800, anchor = 'middle', o = 1}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={w} fontSize={s} fill={c} stroke="none" opacity={o}>
    {children}
  </text>
);

/** an invitation envelope with a gold seal */
export const Envelope: React.FC<{x: number; y: number; s?: number; a?: number; open?: number; name?: string}> = ({x, y, s = 1, a = 0, name = 'SULTAN'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <rect x={-120} y={-78} width={240} height={156} rx={10} fill="url(#pCard)" />
    <path d="M-120 -72L0 18L120 -72" fill="none" />
    <circle cx={0} cy={16} r={22} fill="#c0392b" />
    <path d="M-8 10l8 12l8 -12" stroke="#ffd9a0" strokeWidth={3} fill="none" />
    {name && (
      <Word x={0} y={66} s={30} c="#8e2a4a">
        {name}
      </Word>
    )}
  </g>
);

/** fish food flakes falling from a hand at (x, y) into water at wy */
export const Flakes: React.FC<{t: number; a: number; b: number; x: number; y: number; wy: number}> = ({t, a, b, x, y, wy}) => (
  <g>
    {[...Array(16)].map((_, i) => {
      const st = a + i * ((b - a) / 16),
        d = t - st;
      if (d < 0) return null;
      const fy = Math.min(wy, y + 80 * d + 260 * d * d),
        fx = x + (rnd(i) - 0.5) * 70 + d * 20 + sn(t, 1, rnd(i)) * 6,
        sink = fy >= wy ? cl(1 - (d - Math.sqrt((wy - y) / 260)) * 0.8) : 1;
      return sink > 0 ? <rect key={i} x={fx - 6} y={fy - 4} width={12} height={8} rx={3} fill={['#ff9f43', '#e8543f', '#ffd23a'][i % 3]} stroke="#7a3a10" strokeWidth={1.5} opacity={sink} transform={`rotate(${d * 200 + i * 40} ${fx} ${fy})`} /> : null;
    })}
  </g>
);

/** a glass jug of water: level 0..1; tint = how warm (coral) or cold (blue) */
export const Jug: React.FC<{t: number; x: number; y: number; s?: number; level: number; warm: number; steam?: number; frost?: number}> = ({t, x, y, s = 1, level, warm, steam = 0, frost = 0}) => {
  const top = -300 + (1 - level) * 240,
    c = mixc('#7fc8f0', '#ff9a7a', warm);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={4} rx={110} ry={14} fill="#1d3550" opacity={0.2} />
      <clipPath id={`jug${Math.round(x)}`}>
        <path d="M-90 0L-100 -300H100L90 0Z" />
      </clipPath>
      <g clipPath={`url(#jug${Math.round(x)})`}>
        <rect x={-120} y={top} width={240} height={320} fill={c} opacity={0.85} />
        <ellipse cx={0} cy={top} rx={100} ry={10} fill="#ffffff" opacity={0.6} />
        <path d={`M-100 ${top + 6 + sn(t, 1.3) * 3}Q0 ${top + 14} 100 ${top + 6 - sn(t, 1.3) * 3}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} />
      </g>
      <path d="M-90 0L-100 -300H100L90 0Z" fill="url(#pGlass)" stroke={INK} strokeWidth={5} />
      <path d="M100 -260Q160 -250 150 -170Q140 -110 94 -100" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M100 -260Q160 -250 150 -170Q140 -110 94 -100" stroke="#e8f6ff" strokeWidth={6} fill="none" strokeLinecap="round" />
      <rect x={-78} y={-284} width={12} height={250} rx={6} fill="#fff" opacity={0.6} />
      {[...Array(5)].map((_, i) => (
        <path key={i} d={`M-96 ${-60 - i * 48}h18`} stroke={INK} strokeWidth={3} opacity={0.6} />
      ))}
      {steam > 0 &&
        [0, 1, 2].map((i) => {
          const q = (t * 0.6 + i / 3) % 1;
          return <path key={i} d={`M${-40 + i * 40} ${-310 - q * 120}q-16 -24 0 -48q16 -24 0 -48`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={steam * Math.sin(q * Math.PI) * 0.8} />;
        })}
      {frost > 0 &&
        [...Array(6)].map((_, i) => <Spark key={i} x={-80 + rnd(i * 3) * 160} y={-280 + rnd(i * 5) * 250} r={10 * frost * (0.6 + 0.4 * Math.abs(sn(t, 1.4, rnd(i))))} c="#ffffff" />)}
    </g>
  );
};

/** a brass balance; tip = -1 (left down) .. 1 (right down) */
export const Balance: React.FC<{x: number; y: number; s?: number; tip: number; children?: [any, any]}> = ({x, y, s = 1, tip, children}) => {
  const g = tip * 12,
    r = (g * Math.PI) / 180,
    L = 300,
    pans = [-1, 1].map((d) => [d * L * Math.cos(r), -360 + d * L * Math.sin(r)] as P);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
      <ellipse cy={6} rx={170} ry={16} fill="#1d3550" opacity={0.2} stroke="none" />
      <path d="M-120 0H120L90 -36H-90Z" fill="url(#pBrass)" />
      <rect x={-14} y={-360} width={28} height={330} fill="url(#pBrass)" />
      <g transform={`rotate(${g} 0 -360)`}>
        <rect x={-L - 10} y={-372} width={2 * L + 20} height={24} rx={12} fill="url(#pBrass)" />
      </g>
      <circle cy={-360} r={22} fill="url(#pBrass)" />
      {pans.map(([px, py], i) => (
        <g key={i} transform={`translate(${px} ${py})`}>
          <path d="M0 0L-110 150M0 0L110 150" fill="none" strokeWidth={4} />
          <path d="M-130 150H130Q110 190 0 192Q-110 190 -130 150Z" fill="url(#pBrass)" />
          <g transform="translate(0 150)">{children?.[i]}</g>
        </g>
      ))}
    </g>
  );
};

/** an oil-filled heater on wheels with n fins */
export const Heater: React.FC<{t: number; x: number; y: number; n: number; s?: number; glow?: number}> = ({t, x, y, n, s = 1, glow = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={n * 34} cy={6} rx={n * 36 + 40} ry={14} fill="#1d3550" opacity={0.2} stroke="none" />
    <rect x={-10} y={-260} width={n * 68 + 20} height={18} rx={9} fill="url(#pSteel)" />
    <rect x={-10} y={-60} width={n * 68 + 20} height={18} rx={9} fill="url(#pSteel)" />
    {[...Array(n)].map((_, i) => (
      <g key={i}>
        <rect x={i * 68 + 4} y={-290} width={58} height={270} rx={26} fill="url(#pHeater)" />
        <rect x={i * 68 + 14} y={-276} width={10} height={240} rx={5} fill="#fff" opacity={0.6} stroke="none" />
      </g>
    ))}
    {[0, n * 68].map((wx, i) => (
      <circle key={i} cx={wx} cy={-6} r={14} fill="#3a4a5a" />
    ))}
    <rect x={-60} y={-200} width={56} height={90} rx={10} fill="url(#pSteel)" />
    <circle cx={-32} cy={-170} r={12} fill="#e8543f" />
    <circle cx={-32} cy={-170} r={20 * glow} fill="#ff8a5c" opacity={0.3 * glow * (0.7 + 0.3 * sn(t, 0.6))} stroke="none" />
  </g>
);

/** a calendar page that flips; it shows a label */
export const Calendar: React.FC<{t: number; x: number; y: number; s?: number; flip: number; top: string; big: string; c?: string}> = ({x, y, s = 1, flip, top, big, c = '#c0392b'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-110} y={-120} width={232} height={262} rx={18} fill="#0d2a4a" opacity={0.2} />
    <rect x={-120} y={-130} width={240} height={260} rx={18} fill="#fffdf6" stroke={INK} strokeWidth={5} />
    <path d="M-120 -70V-112Q-120 -130 -102 -130H102Q120 -130 120 -112V-70Z" fill={c} stroke={INK} strokeWidth={5} />
    <Word x={0} y={-86} s={34} c="#ffffff">
      {top}
    </Word>
    <Word x={0} y={70} s={104} c={INK}>
      {big}
    </Word>
    {[-60, 0, 60].map((r) => (
      <rect key={r} x={r - 7} y={-148} width={14} height={36} rx={7} fill="url(#pSteel)" stroke={INK} strokeWidth={3} />
    ))}
    {flip > 0 && flip < 1 && (
      <g transform={`translate(0 -70) scale(1 ${Math.cos(flip * Math.PI)})`}>
        <rect x={-120} y={0} width={240} height={200} rx={14} fill={flip < 0.5 ? '#fffdf6' : '#efe6d4'} stroke={INK} strokeWidth={4} />
      </g>
    )}
  </g>
);

/** one water molecule: a red oxygen with two white hydrogens (104.5 degrees apart); r = oxygen radius */
export const Mol: React.FC<{x: number; y: number; r?: number; a?: number; o?: number; face?: boolean; t?: number}> = ({x, y, r = 30, a = 0, o = 1, face, t = 0}) => {
  const h = r * 0.62,
    d = r * 1.05,
    g = (52.25 * Math.PI) / 180;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={r * 0.1}>
      {[-1, 1].map((k) => (
        <g key={k}>
          <circle cx={Math.sin(g) * d * k} cy={Math.cos(g) * d} r={h} fill="#f4f8ff" />
          <circle cx={Math.sin(g) * d * k - h * 0.3} cy={Math.cos(g) * d - h * 0.3} r={h * 0.3} fill="#fff" stroke="none" />
        </g>
      ))}
      <circle r={r} fill="#ef5a4c" />
      <circle cx={-r * 0.32} cy={-r * 0.34} r={r * 0.28} fill="#ffb3a6" stroke="none" />
      {face && (
        <g transform={`rotate(${-a})`} stroke="none">
          {[-1, 1].map((k) => (blink(t, x * 0.01) > 0.5 ? <rect key={k} x={k * r * 0.32 - r * 0.12} y={-r * 0.04} width={r * 0.24} height={r * 0.06} fill={INK} /> : <circle key={k} cx={k * r * 0.32} cy={0} r={r * 0.11} fill={INK} />))}
          <path d={`M${-r * 0.18} ${r * 0.28}Q0 ${r * 0.44} ${r * 0.18} ${r * 0.28}`} stroke={INK} strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** a juice bottle; burst 0..1 pushes the cap off and a frozen plume out */
export const Bottle: React.FC<{t: number; x: number; y: number; s?: number; burst: number; ice?: number}> = ({x, y, s = 1, burst, ice = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={6} rx={84} ry={12} fill="#1d3550" opacity={0.2} stroke="none" />
    <path d="M-70 0V-230Q-70 -280 -30 -300V-340H30V-300Q70 -280 70 -230V0Z" fill="url(#pMango)" />
    <path d="M-70 -200H70V-90H-70Z" fill="#fffaf0" />
    <g transform="translate(0 -145)">
      <path d="M-30 6Q-34 -26 0 -30Q34 -28 30 4Q24 30 -4 30Q-28 28 -30 6Z" fill="#ffb02e" strokeWidth={4} />
      <path d="M-18 -8Q-10 -20 6 -22" stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
      <path d="M2 -30Q14 -50 34 -44Q22 -28 2 -30Z" fill="#3aa35a" strokeWidth={3} />
    </g>
    <rect x={-54} y={-280} width={14} height={240} rx={7} fill="#fff" opacity={0.5} stroke="none" />
    {burst > 0 && (
      <path d={`M-30 -340Q${-90} ${-340 - 120 * burst} ${-20} ${-340 - 200 * burst}Q0 ${-340 - 250 * burst} ${24} ${-340 - 190 * burst}Q${90} ${-340 - 120 * burst} 30 -340Z`} fill={mixc('#ffb43a', '#ffe7a8', ice * 0.6)} strokeWidth={3} />
    )}
    <g transform={`translate(${burst * 70} ${-360 - burst * 170}) rotate(${burst * 140})`}>
      <rect x={-36} y={-20} width={72} height={40} rx={8} fill="#2a9a6a" />
      <path d="M-28 -20V20M-14 -20V20M0 -20V20M14 -20V20M28 -20V20" strokeWidth={2.5} opacity={0.5} />
    </g>
    {ice > 0 && (
      <g stroke="none">
        {[...Array(5)].map((_, i) => (
          <Spark key={i} x={-60 + i * 30} y={-300 - rnd(i) * 160 * burst} r={12 * ice} c="#ffffff" />
        ))}
      </g>
    )}
  </g>
);

/** a reserved card on a little brass stand */
export const Reserved: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={4} rx={130} ry={12} fill="#0d2a4a" opacity={0.25} />
    <path d="M-110 0L-96 -150H96L110 0Z" fill="url(#pCard)" stroke={INK} strokeWidth={5} />
    <path d="M-86 -130H86" stroke="#c9a040" strokeWidth={4} />
    <Word x={0} y={-80} s={30} c="#8e2a4a">
      RESERVED
    </Word>
    <Word x={0} y={-30} s={30} c={INK} w={700}>
      for Sultan
    </Word>
  </g>
);

/** a little label that says "not to scale" or "exaggerated" */
export const Small: React.FC<{x: number; y: number; children: string; anchor?: any; c?: string}> = ({x, y, children, anchor = 'middle', c = '#ffffff'}) => (
  <g>
    {c === '#ffffff' && (
      <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={INK} stroke={INK} strokeWidth={8} strokeLinejoin="round" opacity={0.55}>
        {children}
      </text>
    )}
    <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={c}>
      {children}
    </text>
  </g>
);

/** a ring of arrows that turns: the convection wheel. spin = how far it has turned, o = how visible */
export const Wheel: React.FC<{x: number; y: number; rx: number; ry: number; spin: number; o?: number}> = ({x, y, rx, ry, spin, o = 1}) => (
  <g opacity={o}>
    {[...Array(4)].map((_, i) => {
      const g0 = spin + (i * Math.PI) / 2,
        pts = [...Array(9)].map((_, k) => {
          const g = g0 + (k / 8) * 1.1;
          return [x + Math.cos(g) * rx, y + Math.sin(g) * ry];
        }),
        e = pts[8],
        g = g0 + 1.1,
        tx = -Math.sin(g) * rx,
        ty = Math.cos(g) * ry,
        l = Math.hypot(tx, ty),
        col = Math.cos(g0 + 0.55) > 0 ? '#4d9ee0' : '#ff8a5c';
      return (
        <g key={i}>
          <path d={'M' + pts.map((p) => p.join(' ')).join('L')} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
          <path d={'M' + pts.map((p) => p.join(' ')).join('L')} stroke={Math.cos(g0 + 0.55) > 0 ? '#4d9ee0' : '#ff8a5c'} strokeWidth={13} fill="none" strokeLinecap="round" />
          <path transform={`translate(${e[0]} ${e[1]}) rotate(${(Math.atan2(ty / l, tx / l) * 180) / Math.PI})`} d="M-6 -24L30 0L-6 24Z" fill={col} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>
      );
    })}
  </g>
);

export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
