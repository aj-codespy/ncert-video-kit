// The cast, props and sets of "How Tall Is a Tower You Cannot Climb?".
// People and places are painted (pictures.json); the tower, the garland, the clinometer and the small props are drawn here so they can act.
import React from 'react';
import {Glow, Pic, back, blink, cl, ei, eio, eo, fontFamily, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INK = '#4a2412'; // the warm dark outline of the paintings
export const NAVY = '#13324a';
export const MARI = '#ff9a1a',
  TURM = '#ffc928',
  COBALT = '#2f6fd6',
  TEAL = '#25b8a4',
  ROSE = '#e9967f';

/* ---------------- people ---------------- */
const skin = '#c98a5a';
const PEOPLE = {
  zara_stand: {face: [300, 146, 33], skin, brow: '#2a1a14', size: 0.95, tilt: -8},
  zara_sight: {face: [318, 154, 27], skin, brow: '#2a1a14', size: 0.86, tilt: -4},
  zara_back: {face: [262, 140, 30], skin, brow: '#2a1a14', size: 0.92, tilt: 6},
  zara_shout: {face: [352, 304, 44], skin, brow: '#2a1a14', size: 1.12},
  zara_write: {face: [566, 244, 2], skin, brow: '#2a1a14', size: 0.0001, mouth: false},
  zara_sip: {face: [312, 170, 40], skin, brow: '#2a1a14', size: 1.02, mouth: false},
  man_cut: {face: [500, 188, 2], skin: '#b9784c', brow: '#eee', size: 0.0001, mouth: false},
  man_wait: {face: [393, 180, 2], skin: '#b9784c', brow: '#eee', size: 0.0001, mouth: false},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at, GShadow} = makePeople(PEOPLE as Record<Who, Person>, 'zara_stand');
/** Zara's eye is 1.5 m above the ground; she is 1.69 m tall. gh for a scale of k px per metre */
export const ZH = 1.69;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const rot = (p: P, c: P, deg: number): P => {
  const g = (deg * Math.PI) / 180,
    dx = p[0] - c[0],
    dy = p[1] - c[1];
  return [c[0] + dx * Math.cos(g) - dy * Math.sin(g), c[1] + dx * Math.sin(g) + dy * Math.cos(g)];
};
export const D2R = Math.PI / 180;

/** a soft shadow under feet */
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.14} fill="#5a3a6a" opacity={o} />
);

/** small eyes behind round spectacles, for the flower man (his face is painted) */
const SPEC: Record<string, [number, number][]> = {man_cut: [[455, 188], [546, 186]], man_wait: [[338, 181], [448, 181]]};
export const Man: React.FC<{t: number; id: 'man_cut' | 'man_wait'; x: number; y: number; gh: number; lx?: number; ly?: number; a?: number; flip?: boolean; shut?: number; seed?: number; o?: number}> = ({
  t, id, x, y, gh, lx = 0, ly = 0, a = 0, flip, shut = 0, seed = 0.3, o = 1,
}) => {
  const k = gh / 1272,
    b = Math.max(shut, blink(t, seed + 1.1));
  return (
    <g opacity={o} transform={`rotate(${a} ${x} ${y})`}>
      <Kid t={t} id={id} x={x} y={y} gh={gh} flip={flip} seed={seed} />
      {SPEC[id].map(([px, py], i) => {
        const [ex, ey] = at(id, x, y, gh, px, py, flip),
          r = 9.5 * k;
        return (
          <g key={i}>
            <ellipse cx={ex} cy={ey} rx={r * 1.05} ry={r * 1.25 * (1 - b * 0.9)} fill="#fff8ea" />
            {b < 0.6 && <ellipse cx={ex + lx * r * 0.45 * (flip ? -1 : 1)} cy={ey + ly * r * 0.4} rx={r * 0.62} ry={r * 0.72} fill="#2a1408" />}
            {b < 0.6 && <circle cx={ex + lx * r * 0.45 * (flip ? -1 : 1) + r * 0.22} cy={ey + ly * r * 0.4 - r * 0.28} r={r * 0.2} fill="#fff" />}
          </g>
        );
      })}
    </g>
  );
};

/** Zara crouching with chalk: she is in profile, so one eye only. Returns her chalk tip too (chalkAt). */
export const Writer: React.FC<{t: number; x: number; y: number; gh: number; flip?: boolean; look?: number; joy?: boolean; o?: number}> = ({t, x, y, gh, flip, look = 0, joy, o = 1}) => {
  const k = gh / 1272,
    [ex, ey] = at('zara_write', x, y, gh, 568, 242, flip),
    b = blink(t, 2.2),
    r = 12 * k,
    s = flip ? -1 : 1;
  return (
    <g opacity={o}>
      <Kid t={t} id="zara_write" x={x} y={y} gh={gh} flip={flip} seed={0.8} />
      <g transform={`translate(${ex} ${ey}) scale(${s} 1) rotate(18)`}>
        {joy ? (
          <path d={`M${-r} ${r * 0.2}Q0 ${-r * 1.1} ${r} ${r * 0.2}`} stroke="#22140e" strokeWidth={r * 0.32} fill="none" strokeLinecap="round" />
        ) : (
          <>
            <ellipse rx={r * 0.8} ry={r * (1 - b * 0.9)} fill="#fff8ea" />
            {b < 0.5 && <ellipse cx={r * 0.25 + look * r * 0.2} cy={r * 0.25} rx={r * 0.5} ry={r * 0.6} fill="#22140e" />}
            {b < 0.5 && <circle cx={r * 0.38} cy={0} r={r * 0.16} fill="#fff" />}
          </>
        )}
        <rect x={-r * 0.9} y={-r * 1.9} width={r * 1.9} height={r * 0.42} rx={r * 0.2} fill="#2a1a14" transform={`rotate(${-8})`} />
        <path d={`M${r * 0.2} ${r * 3.1}q${r * 0.7} ${r * 0.45} ${r * 1.3} ${-r * 0.1}`} stroke="#7c2f33" strokeWidth={r * 0.28} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};
export const chalkAt = (x: number, y: number, gh: number, flip = false): P => at('zara_write', x, y, gh, 660, 948, flip);

/* --------- Zara sighting through her straw: the straw and the line of sight are ONE line --------- */
const EYE: P = [348, 152],
  HIP: P = [196, 792],
  PAINTED = 22.2; // the painted straw rises at 22.2 degrees
/** where Zara's eye is and how her body leans when the straw points up at `ang` degrees; x,y = between her feet */
export const sightPose = (x: number, y: number, gh: number, ang: number) => {
  const k = gh / 1272,
    W = 690,
    H = 1272,
    phi = ang - PAINTED,
    a1 = -phi * 0.3, // whole body leans back about the feet
    a2 = -phi * 0.7; // and the upper body bends back about the hip
  const toScr = (p: P): P => rot([x + (p[0] - W / 2) * k, y - (H - p[1]) * k], [x, y], a1);
  const eyeP = rot(EYE, HIP, a2);
  return {k, a1, a2, eye: toScr(eyeP), hip: toScr(HIP), toScr, up: (p: P) => toScr(rot(p, HIP, a2))};
};
export const Sighter: React.FC<{t: number; x: number; y: number; gh: number; ang: number; mood?: Mood; tool?: boolean; reading?: boolean; seed?: number; toolR?: number}> = ({
  t, x, y, gh, ang, mood = 'calm', tool = true, reading = true, seed = 0.4, toolR = 46,
}) => {
  const {k, a1, a2} = sightPose(x, y, gh, ang),
    W = 690,
    H = 1272,
    x0 = x - (W / 2) * k,
    y0 = y - H * k,
    id = `sg${Math.round(x)}_${Math.round(gh)}`;
  const body = (
    <g transform={`scale(${1 / k}) translate(${-x0} ${-y0})`}>
      <Kid t={t} id="zara_sight" x={x} y={y} gh={gh} mood={mood} lx={0.9} ly={-0.5} seed={seed} />
    </g>
  );
  const g = -PAINTED * D2R;
  const sx = EYE[0],
    sy = EYE[1],
    L = 352;
  return (
    <g transform={`rotate(${a1} ${x} ${y})`}>
      <defs>
        <clipPath id={id + 'lo'}>
          <path d={`M-50 ${HIP[1] - 20}H${W + 50}V${H + 40}H-50Z`} />
        </clipPath>
        <clipPath id={id + 'hi'}>
          <path d={`M-200 -300H${W + 300}V${HIP[1] + 14}H-200Z`} />
        </clipPath>
      </defs>
      <g transform={`translate(${x0} ${y0}) scale(${k})`}>
        <g clipPath={`url(#${id}lo)`}>{body}</g>
        <g transform={`rotate(${a2} ${HIP[0]} ${HIP[1]})`}>
          {/* a piece of kurta that fills the hip as she bends back */}
          <path d={`M110 ${HIP[1] - 70}L300 ${HIP[1] - 70}L310 ${HIP[1] + 40}L100 ${HIP[1] + 40}Z`} fill="#2d5fc0" />
          <g clipPath={`url(#${id}hi)`}>{body}</g>
          {/* the straw, drawn over the painted one so that it is exactly the line we draw */}
          <g transform={`translate(${sx} ${sy}) rotate(${-PAINTED})`}>
            <rect x={-4} y={-9} width={L} height={18} rx={8} fill="#fbe6a0" stroke={INK} strokeWidth={3.5} />
            <rect x={4} y={-6} width={L - 14} height={5} rx={2} fill="#fffbe6" opacity={0.9} />
            {[60, 150, 240, 320].map((u) => (
              <rect key={u} x={u} y={-8} width={16} height={16} fill="#f6a23a" opacity={0.85} />
            ))}
          </g>
          {/* her two hands are painted over the straw; we draw the hands again on top so they still hold it */}
          <g>
            <Hands />
          </g>
          {tool && <Clino t={t} x={sx + Math.cos(g) * 140} y={sy + Math.sin(g) * 140} r={toolR} ang={ang} tilt={-PAINTED} reading={reading} gravity={-(a1 + a2)} />}
        </g>
      </g>
    </g>
  );
};
/** the fingers that wrap round the straw, cut from the painted pose */
const Hands: React.FC = () => (
  <>
    <defs>
      <clipPath id="handA">
        <path d="M392 88L452 62L470 120L410 150Z" />
      </clipPath>
      <clipPath id="handB">
        <path d="M455 70L520 30L560 20L600 95L520 120Z" />
      </clipPath>
    </defs>
    <g clipPath="url(#handA)">
      <Pic id="zara_sight" x={0} y={0} w={690} />
    </g>
    <g clipPath="url(#handB)">
      <Pic id="zara_sight" x={0} y={0} w={690} />
    </g>
  </>
);

/**
 * The clinometer: a school protractor taped under the straw, a thread with a weight hanging from its middle.
 * x,y = the middle of the protractor's straight edge; tilt = how the straw lies in this drawing (degrees, screen);
 * gravity = extra turn of the whole drawing, so the thread still hangs straight down. ang = the angle of elevation it shows.
 */
export const Clino: React.FC<{t: number; x: number; y: number; r: number; ang: number; tilt?: number; reading?: boolean; gravity?: number; thread?: number; tape?: number; nums?: boolean; swing?: number}> = ({
  t, x, y, r, ang, tilt = 0, reading = true, gravity = 0, thread = 1, tape = 1, nums = false, swing = 0,
}) => {
  // the thread points straight down on the screen: undo tilt and the lean of the person
  const down = 90 - tilt - gravity + swing,
    T = r * 1.25 * thread;
  const ticks = [...Array(19)].map((_, i) => i * 10);
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <path d={`M${-r} 0A${r} ${r} 0 0 0 ${r} 0Z`} fill="#eafaff" fillOpacity={0.72} stroke={INK} strokeWidth={r * 0.05} />
      <path d={`M${-r * 0.55} 0A${r * 0.55} ${r * 0.55} 0 0 0 ${r * 0.55} 0`} fill="none" stroke="#7fb8cc" strokeWidth={r * 0.03} />
      {ticks.map((a) => {
        const g = a * D2R,
          l = a % 30 ? 0.1 : 0.2;
        return <path key={a} d={`M${Math.cos(g) * r * 0.97} ${Math.sin(g) * r * 0.97}L${Math.cos(g) * r * (0.97 - l)} ${Math.sin(g) * r * (0.97 - l)}`} stroke={NAVY} strokeWidth={r * 0.025} />;
      })}
      {nums &&
        [0, 30, 60, 90, 120, 150, 180].map((a) => {
          const g = a * D2R;
          return (
            <text key={a} x={Math.cos(g) * r * 0.66} y={Math.sin(g) * r * 0.66 + r * 0.05} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.13} fill={NAVY}>
              {Math.abs(90 - a)}
            </text>
          );
        })}
      {reading && thread > 0.9 && (
        <path
          d={`M0 0L0 ${r * 0.9}A${r * 0.9} ${r * 0.9} 0 0 ${down > 90 ? 1 : 0} ${Math.cos(down * D2R) * r * 0.9} ${Math.sin(down * D2R) * r * 0.9}Z`}
          fill={MARI}
          opacity={0.55}
        />
      )}
      {/* tape */}
      {tape > 0 &&
        [-0.62, 0.62].map((u, i) => (
          <rect key={i} x={u * r - r * 0.13} y={-r * 0.32} width={r * 0.26} height={r * 0.5 * cl(tape * 2 - i)} rx={r * 0.03} fill="#fffef4" opacity={0.85} stroke="#d9d2bb" strokeWidth={r * 0.015} />
        ))}
      {thread > 0 && (
        <g>
          <path d={`M0 0L${Math.cos(down * D2R) * T} ${Math.sin(down * D2R) * T}`} stroke="#c4302b" strokeWidth={r * 0.035} />
          <g transform={`translate(${Math.cos(down * D2R) * T} ${Math.sin(down * D2R) * T}) rotate(${down - 90})`}>
            <path d={`M${-r * 0.12} 0Q${-r * 0.16} ${r * 0.2} 0 ${r * 0.3}Q${r * 0.16} ${r * 0.2} ${r * 0.12} 0Z`} fill="url(#pBrass)" stroke={INK} strokeWidth={r * 0.03} />
          </g>
        </g>
      )}
      <circle r={r * 0.05} fill={NAVY} />
    </g>
  );
};

/* ---------------- colours, put <Paint/> once in every scene ---------------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pStone" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffe1cf" />
      <stop offset=".35" stopColor="#f2b49c" />
      <stop offset=".75" stopColor="#d98b74" />
      <stop offset="1" stopColor="#b96a5e" />
    </linearGradient>
    <linearGradient id="pStoneD" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#f4c3ad" />
      <stop offset="1" stopColor="#a8584e" />
    </linearGradient>
    <linearGradient id="pDome" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#f4f1fb" />
      <stop offset="1" stopColor="#b9b4d6" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0a8" />
      <stop offset=".5" stopColor="#e7a92f" />
      <stop offset="1" stopColor="#9a6012" />
    </linearGradient>
    <linearGradient id="pDoor" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#c0763a" />
      <stop offset="1" stopColor="#7c3f1c" />
    </linearGradient>
    <radialGradient id="pMariO" cx=".38" cy=".32" r=".8">
      <stop offset="0" stopColor="#ffd27a" />
      <stop offset=".5" stopColor="#ff9416" />
      <stop offset="1" stopColor="#e25a08" />
    </radialGradient>
    <radialGradient id="pMariY" cx=".38" cy=".32" r=".8">
      <stop offset="0" stopColor="#fff6b0" />
      <stop offset=".5" stopColor="#ffd024" />
      <stop offset="1" stopColor="#f09a0c" />
    </radialGradient>
    <radialGradient id="pCow" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f1ece6" />
      <stop offset="1" stopColor="#c9bfcf" />
    </radialGradient>
    <linearGradient id="pJuice" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd34d" />
      <stop offset="1" stopColor="#ff8a1a" />
    </linearGradient>
    <linearGradient id="pGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".75" />
      <stop offset=".3" stopColor="#e8f8ff" stopOpacity=".25" />
      <stop offset="1" stopColor="#bfe6f5" stopOpacity=".5" />
    </linearGradient>
    <linearGradient id="pWater" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#8fd6ee" stopOpacity=".92" />
      <stop offset="1" stopColor="#3e9fd0" stopOpacity=".95" />
    </linearGradient>
    <linearGradient id="pBird" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d9def0" />
      <stop offset="1" stopColor="#8d93b5" />
    </linearGradient>
    <linearGradient id="pLeaf" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#6fe0a0" />
      <stop offset="1" stopColor="#1f8a62" />
    </linearGradient>
  </defs>
);

/* ---------------- the tower: a slim rose-sandstone minar, 30 m to the top, always the same ---------------- */
// heights in metres
const BAL = [7.5, 13.5, 19.5, 25];
const hw = (m: number) => mix(1.75, 1.15, cl((m - 1) / 24)); // half-width of the shaft
export const HOOK = 2.6; // the iron arm at the top holds the garland 2.6 m to the left of the axis, at 30 m
/** x,y = foot of the axis; h = 30 m in px. Returns where things are. */
export const tower = (x: number, y: number, h: number) => {
  const k = h / 30;
  return {k, top: [x - HOOK * k, y - h] as P, foot: [x - HOOK * k, y] as P, m: (u: number, v: number): P => [x + u * k, y - v * k]};
};
export const Minar: React.FC<{
  t: number;
  x: number;
  y: number;
  h: number;
  clock?: number; // minutes after 4 o'clock
  locked?: number; // 1 locked, 0 open
  lamps?: number;
  face?: Mood | null; // only in daydreams
  look?: number;
  arm?: boolean;
  flag?: boolean;
  shake?: number;
  glow?: number;
}> = ({t, x, y, h, clock = 30, locked = 1, lamps = 0, face = null, look = 0, arm = true, flag = true, shake = 0, glow = 0}) => {
  const k = h / 30,
    X = (u: number) => x + u * k,
    Y = (v: number) => y - v * k,
    sw = cl(k * 0.09, 1.4, 6);
  const shaft = `M${X(-hw(1))} ${Y(1)}L${X(-hw(25))} ${Y(25)}L${X(hw(25))} ${Y(25)}L${X(hw(1))} ${Y(1)}Z`;
  const win = (v: number, u = 0, s = 1) => {
    const w = 0.42 * s,
      hh = 1.3 * s;
    return <path key={`${v}_${u}`} d={`M${X(u - w)} ${Y(v)}V${Y(v + hh * 0.62)}Q${X(u - w)} ${Y(v + hh)} ${X(u)} ${Y(v + hh * 1.12)}Q${X(u + w)} ${Y(v + hh)} ${X(u + w)} ${Y(v + hh * 0.62)}V${Y(v)}Z`} fill={lamps > 0 ? `rgba(255,${Math.round(200 + 40 * lamps)},120,${0.5 + 0.5 * lamps})` : '#6a3a4a'} stroke={INK} strokeWidth={sw * 0.7} />;
  };
  const balcony = (v: number, i: number) => {
    const w = hw(v) + 0.75;
    return (
      <g key={i}>
        {/* brackets */}
        {[-1, -0.4, 0.4, 1].map((u, j) => (
          <path key={j} d={`M${X(u * (w - 0.4))} ${Y(v)}l${-0.15 * k} ${0.9 * k}h${0.3 * k}Z`} fill="#c97c68" stroke={INK} strokeWidth={sw * 0.6} />
        ))}
        <rect x={X(-w)} y={Y(v + 0.35)} width={2 * w * k} height={0.35 * k} fill="url(#pStoneD)" stroke={INK} strokeWidth={sw} />
        {/* railing */}
        <rect x={X(-w)} y={Y(v + 1.05)} width={2 * w * k} height={0.16 * k} fill="#fff1e6" stroke={INK} strokeWidth={sw * 0.7} />
        {[...Array(9)].map((_, j) => (
          <rect key={j} x={X(-w + 0.12 + (j * (2 * w - 0.34)) / 8)} y={Y(v + 0.95)} width={0.1 * k} height={0.6 * k} fill="#fff1e6" stroke={INK} strokeWidth={sw * 0.4} />
        ))}
        {lamps > 0 &&
          [...Array(7)].map((_, j) => {
            const u = -w + (j * 2 * w) / 6;
            return <circle key={'l' + j} cx={X(u)} cy={Y(v + 0.2) + Math.sin((j / 6) * Math.PI) * 0.4 * k} r={0.16 * k} fill="#fff4b8" opacity={lamps * (0.7 + 0.3 * sn(t, 1.3, j * 0.17 + i))} />;
          })}
      </g>
    );
  };
  const m = clock % 60,
    hr = 4 + clock / 60;
  return (
    <g transform={shake ? `rotate(${shake} ${x} ${y})` : undefined}>
      {glow > 0 && <Glow x={x} y={y - h * 0.6} r={h * 0.6} c="#fff1b8" o={glow} />}
      {/* plinth with steps */}
      <path d={`M${X(-3)} ${Y(0)}H${X(3)}V${Y(0.35)}H${X(2.6)}V${Y(0.7)}H${X(2.25)}V${Y(1.1)}H${X(-2.25)}V${Y(0.7)}H${X(-2.6)}V${Y(0.35)}H${X(-3)}Z`} fill="url(#pStone)" stroke={INK} strokeWidth={sw} />
      {/* shaft */}
      <path d={shaft} fill="url(#pStone)" stroke={INK} strokeWidth={sw} />
      {/* fluting: soft vertical light and shade */}
      {[-0.55, 0, 0.55].map((u, i) => (
        <path key={i} d={`M${X(u * hw(1))} ${Y(1.2)}L${X(u * hw(25))} ${Y(24.8)}`} stroke={i === 0 ? '#fff2e8' : '#c77d6c'} strokeWidth={sw * 1.2} opacity={0.5} />
      ))}
      {/* courses of stone */}
      {[...Array(16)].map((_, i) => {
        const v = 2.5 + i * 1.5;
        return <path key={i} d={`M${X(-hw(v))} ${Y(v)}H${X(hw(v))}`} stroke="#b8705e" strokeWidth={sw * 0.5} opacity={0.45} />;
      })}
      {/* a carved band */}
      {[4.2, 16.6, 22.4].map((v, i) => (
        <rect key={i} x={X(-hw(v) - 0.05)} y={Y(v + 0.35)} width={(hw(v) + 0.05) * 2 * k} height={0.35 * k} fill="#fff0e4" stroke={INK} strokeWidth={sw * 0.6} />
      ))}
      {/* door */}
      <path d={`M${X(-0.6)} ${Y(1.1)}V${Y(2.6)}Q${X(-0.6)} ${Y(3.3)} ${X(0)} ${Y(3.5)}Q${X(0.6)} ${Y(3.3)} ${X(0.6)} ${Y(2.6)}V${Y(1.1)}Z`} fill="url(#pDoor)" stroke={INK} strokeWidth={sw} />
      <path d={`M${X(0)} ${Y(1.1)}V${Y(3.45)}`} stroke={INK} strokeWidth={sw * 0.7} />
      {[1.6, 2.2, 2.8].map((v) => (
        <g key={v}>
          <circle cx={X(-0.3)} cy={Y(v)} r={0.06 * k} fill="#ffd36a" />
          <circle cx={X(0.3)} cy={Y(v)} r={0.06 * k} fill="#ffd36a" />
        </g>
      ))}
      {locked > 0 && <Padlock x={X(0)} y={Y(2.05)} s={k * 0.016} open={1 - locked} t={t} />}
      {/* windows */}
      {[5.3, 10, 15.4, 21.2].map((v) => win(v, 0, 1))}
      {[11].map((v) => null)}
      {/* clock */}
      <g transform={`translate(${X(0)} ${Y(9.6)})`}>
        <circle r={0.95 * k} fill="#fffaf0" stroke={INK} strokeWidth={sw} />
        <circle r={0.82 * k} fill="none" stroke="#e3a24a" strokeWidth={sw * 0.8} />
        {[...Array(12)].map((_, i) => (
          <rect key={i} x={-0.04 * k} y={-0.78 * k} width={0.08 * k} height={(i % 3 ? 0.12 : 0.22) * k} fill={NAVY} transform={`rotate(${i * 30})`} />
        ))}
        <rect x={-0.06 * k} y={-0.48 * k} width={0.12 * k} height={0.52 * k} rx={0.05 * k} fill={NAVY} transform={`rotate(${hr * 30})`} />
        <rect x={-0.045 * k} y={-0.72 * k} width={0.09 * k} height={0.76 * k} rx={0.04 * k} fill="#c4302b" transform={`rotate(${m * 6})`} />
        <circle r={0.08 * k} fill={NAVY} />
      </g>
      {BAL.map(balcony)}
      {/* the open pavilion on top, the white dome, the finial */}
      {[-0.95, -0.32, 0.32, 0.95].map((u, i) => (
        <rect key={i} x={X(u - 0.1)} y={Y(27.3)} width={0.2 * k} height={2.0 * k} fill="#fff4ec" stroke={INK} strokeWidth={sw * 0.6} />
      ))}
      <rect x={X(-1.35)} y={Y(27.6)} width={2.7 * k} height={0.32 * k} fill="url(#pStoneD)" stroke={INK} strokeWidth={sw} />
      <path d={`M${X(-1.2)} ${Y(27.6)}Q${X(-1.3)} ${Y(28.9)} ${X(0)} ${Y(29.5)}Q${X(1.3)} ${Y(28.9)} ${X(1.2)} ${Y(27.6)}Z`} fill="url(#pDome)" stroke={INK} strokeWidth={sw} />
      <path d={`M${X(-0.75)} ${Y(28.0)}Q${X(-0.7)} ${Y(28.8)} ${X(-0.15)} ${Y(29.25)}`} stroke="#fff" strokeWidth={sw * 1.4} fill="none" opacity={0.8} />
      {/* finial, mast and the iron arm with the hook at exactly 30 m */}
      <path d={`M${X(0)} ${Y(29.4)}V${Y(30.5)}`} stroke="url(#pBrass)" strokeWidth={0.16 * k} />
      <circle cx={X(0)} cy={Y(29.65)} r={0.14 * k} fill="url(#pBrass)" stroke={INK} strokeWidth={sw * 0.5} />
      {arm && (
        <g>
          <path d={`M${X(0)} ${Y(30.15)}H${X(-HOOK)}M${X(-0.1)} ${Y(29.75)}L${X(-1.1)} ${Y(30.15)}`} stroke="#3a2a30" strokeWidth={Math.max(1.5, 0.08 * k)} strokeLinecap="round" />
          <circle cx={X(-HOOK)} cy={Y(30.05)} r={Math.max(1.2, 0.1 * k)} fill="none" stroke="#3a2a30" strokeWidth={Math.max(1, 0.05 * k)} />
        </g>
      )}
      {flag && (
        <path
          d={`M${X(0)} ${Y(30.5)}Q${X(0.6)} ${Y(30.6) + sn(t, 0.9) * 0.15 * k} ${X(1.2)} ${Y(30.35)}Q${X(0.6)} ${Y(30.1) - sn(t, 0.9, 0.3) * 0.12 * k} ${X(0)} ${Y(30.15)}Z`}
          fill={MARI}
          stroke={INK}
          strokeWidth={sw * 0.5}
        />
      )}
      {lamps > 0 && <Glow x={X(0)} y={Y(28.4)} r={3 * k} c="#fff1b0" o={lamps * 0.6} />}
      {/* the daydream face: two windows become eyes */}
      {face && (
        <g>
          {[-0.55, 0.55].map((u) => (
            <g key={u}>
              <ellipse cx={X(u)} cy={Y(23.4)} rx={0.36 * k} ry={0.46 * k * (1 - 0.9 * blink(t, 3))} fill="#fffaf0" stroke={INK} strokeWidth={sw} />
              <circle cx={X(u + look * 0.12)} cy={Y(23.3) + (face === 'worry' ? 0.18 * k : 0)} r={0.18 * k} fill={NAVY} />
            </g>
          ))}
          <path d={face === 'worry' ? `M${X(-0.5)} ${Y(23.95)}L${X(-0.15)} ${Y(24.2)}M${X(0.5)} ${Y(23.95)}L${X(0.15)} ${Y(24.2)}` : `M${X(-0.6)} ${Y(24.1)}H${X(-0.2)}M${X(0.2)} ${Y(24.1)}H${X(0.6)}`} stroke={INK} strokeWidth={sw * 1.3} strokeLinecap="round" />
          <path d={face === 'worry' ? `M${X(-0.35)} ${Y(22.4)}Q${X(0)} ${Y(22.75)} ${X(0.35)} ${Y(22.4)}` : `M${X(-0.35)} ${Y(22.55)}Q${X(0)} ${Y(22.2)} ${X(0.35)} ${Y(22.55)}`} stroke={INK} strokeWidth={sw * 1.2} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

export const Padlock: React.FC<{x: number; y: number; s: number; open?: number; t: number; jig?: number}> = ({x, y, s, open = 0, t, jig = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${jig * Math.sin(t * 40) * 12}) scale(${s})`}>
    <path d={`M-14 -6V${-22 - open * 14}A14 14 0 0 1 14 ${-22 - open * 14}V${-12 - open * 14}`} fill="none" stroke="#8b8fa8" strokeWidth={7} strokeLinecap="round" />
    <path d={`M-14 -6V${-22 - open * 14}A14 14 0 0 1 14 ${-22 - open * 14}V${-12 - open * 14}`} fill="none" stroke="#dfe3f2" strokeWidth={3} strokeLinecap="round" />
    <rect x={-22} y={-8} width={44} height={36} rx={7} fill="url(#pBrass)" stroke={INK} strokeWidth={3} />
    <circle cx={0} cy={6} r={5} fill={INK} />
    <path d="M0 8v10" stroke={INK} strokeWidth={4} strokeLinecap="round" />
  </g>
);

export const Key: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3}>
    <circle cx={0} cy={-6} r={12} fill="none" stroke="#c9ccd9" strokeWidth={4} />
    <circle cx={0} cy={22} r={15} fill="url(#pBrass)" />
    <circle cx={0} cy={22} r={6} fill="#fff7d8" />
    <path d="M-4 36H4V96H-4Z" fill="url(#pBrass)" />
    <path d="M4 74H18V82H10V90H4Z" fill="url(#pBrass)" />
  </g>
);

/* ---------------- marigolds ---------------- */
const BLOOM = (() => {
  let d = '';
  for (let i = 0; i <= 10; i++) {
    const g0 = (i / 10) * Math.PI * 2,
      g1 = ((i + 0.5) / 10) * Math.PI * 2;
    d += i === 0 ? `M${Math.cos(g0)} ${Math.sin(g0)}` : '';
    if (i < 10) d += `Q${Math.cos(g1) * 1.28} ${Math.sin(g1) * 1.28} ${Math.cos(((i + 1) / 10) * Math.PI * 2)} ${Math.sin(((i + 1) / 10) * Math.PI * 2)}`;
  }
  return d + 'Z';
})();
export const Bloom: React.FC<{x: number; y: number; r: number; y2?: boolean; a?: number}> = ({x, y, r, y2, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r * 0.82})`}>
    <path d={BLOOM} fill={y2 ? 'url(#pMariY)' : 'url(#pMariO)'} stroke={INK} strokeWidth={Math.min(0.16, 2.4 / r)} />
    <circle r={0.55} fill="none" stroke={y2 ? '#e0900a' : '#c44a06'} strokeWidth={0.22} strokeDasharray=".3 .22" opacity={0.7} />
    <circle cx={-0.3} cy={-0.35} r={0.22} fill="#fff" opacity={0.45} />
  </g>
);
const lenOf = (pts: P[]) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
export const along = (pts: P[], u: number): P => {
  let s = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (s + l >= u) {
      const q = (u - s) / (l || 1);
      return [mix(pts[i - 1][0], pts[i][0], q), mix(pts[i - 1][1], pts[i][1], q)];
    }
    s += l;
  }
  return pts[pts.length - 1];
};
/** a string of marigolds along a path of points; `upto` = how much of it exists (0..1) */
export const Garland: React.FC<{pts: P[]; r: number; upto?: number; seed?: number; max?: number}> = ({pts, r, upto = 1, seed = 0, max = 400}) => {
  const L = lenOf(pts) * upto,
    step = Math.max(r * 1.55, L / max),
    n = Math.floor(L / step) + 1;
  if (L <= 0) return null;
  return (
    <g>
      <path d={'M' + pts.map((p) => p.join(' ')).join('L')} stroke="#5a8a3a" strokeWidth={Math.max(1, r * 0.15)} fill="none" opacity={0.6} />
      {[...Array(n)].map((_, i) => {
        const [x, y] = along(pts, i * step);
        return (
          <g key={i}>
            {(i + seed) % 9 === 4 && <path d={`M${x} ${y}q${r * 1.2} ${r * 0.2} ${r * 1.9} ${r * 1.3}q${-r * 1.2} ${r * 0.1} ${-r * 1.9} ${-r * 1.3}Z`} fill="url(#pLeaf)" stroke={INK} strokeWidth={Math.max(0.8, r * 0.08)} />}
            <Bloom x={x} y={y} r={r} y2={(i + seed) % 2 === 1} a={rnd(i + seed) * 60} />
          </g>
        );
      })}
    </g>
  );
};
/** points of a garland hanging from a hook, with a gentle swing. len in px; sway in px at the bottom */
export const hang = (x: number, y: number, len: number, sway = 0, n = 24): P[] =>
  [...Array(n + 1)].map((_, i) => {
    const q = i / n;
    return [x + sway * q * q * 0.6 + sway * q * 0.4, y + len * q];
  });
/** a heap of garland coiled on the ground: loose, untidy loops */
export const Heap: React.FC<{x: number; y: number; w: number; r: number; turns?: number; seed?: number; up?: number}> = ({x, y, w, r, turns = 5, seed = 0, up = 1}) => {
  const pts: P[] = [];
  const N = turns * 30;
  for (let i = 0; i <= N; i++) {
    const q = i / N,
      g = q * turns * Math.PI * 2 + sn(q * 7, 1, seed) * 0.6,
      rr = w * Math.sqrt(1 - q * 0.85) * (0.75 + 0.35 * rnd(Math.floor(q * turns * 2) + seed));
    pts.push([x + Math.cos(g) * rr + Math.cos(g * 2.7 + seed) * w * 0.12, y - Math.pow(q, 0.8) * w * 0.72 * up + Math.sin(g) * rr * 0.3 + Math.sin(g * 3.1) * w * 0.05]);
  }
  return <Garland pts={pts} r={r} seed={seed} />;
};

/* ---------------- the flower man's cow (part of the family) ---------------- */
export const Cow: React.FC<{t: number; x: number; y: number; s: number; flip?: boolean; mood?: 'calm' | 'happy' | 'shock' | 'sleep'; chew?: boolean; look?: number}> = ({t, x, y, s, flip, mood = 'calm', chew = true, look = 0}) => {
  const j = chew ? sn(t, 0.7) * 1.5 : 0,
    b = mood === 'sleep' ? 1 : blink(t, 4.2),
    tail = sn(t, 2.1) * 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={3.2} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={4} rx={120} ry={12} fill="#5a3a6a" opacity={0.25} stroke="none" />
      {/* far legs */}
      <path d="M-62 -40V-4H-48V-40M50 -40V-4H64V-40" fill="#d9d0d6" />
      {/* tail */}
      <path d={`M-96 -112Q-120 -80 ${-112 + tail * 0.5} -40`} fill="none" strokeWidth={5} />
      <path d={`M${-112 + tail * 0.5} -40l-6 16l12 -2z`} fill="#4a3a3a" />
      {/* body with a hump */}
      <path d="M-100 -118Q-104 -150 -60 -150Q0 -156 40 -150Q58 -176 82 -150Q100 -140 98 -110Q96 -60 80 -50H-84Q-104 -60 -100 -118Z" fill="url(#pCow)" />
      <path d="M-60 -140q30 10 20 40q-30 6 -40 -16q-4 -18 20 -24Z" fill="#e7d9e2" stroke="none" opacity={0.8} />
      {/* near legs */}
      <path d="M-82 -60V-2H-64V-58M36 -60V-2H54V-58" fill="#f3eef0" />
      <path d="M-82 -6H-64V0H-82ZM36 -6H54V0H36Z" fill="#4a3a3a" />
      {/* a marigold garland round the neck */}
      {/* head */}
      <g transform={`translate(102 -130) rotate(${sn(t, 3.1) * 3 + look * 10})`}>
        <path d="M-6 -26L-18 -56Q-20 -62 -12 -58L4 -30M22 -28L34 -58Q38 -64 42 -56L34 -26" fill="#fff4d8" />
        <path d="M-24 -18Q-34 -28 -44 -20Q-40 -10 -24 -8Z" fill="#f3d6d6" />
        <path d="M50 -18Q60 -28 70 -20Q66 -10 50 -8Z" fill="#f3d6d6" />
        <path d="M-22 -28Q14 -40 48 -28Q56 10 40 36Q14 46 -10 36Q-28 10 -22 -28Z" fill="url(#pCow)" />
        <ellipse cx={14} cy={30 + j} rx={28} ry={16} fill="#f6b7b0" />
        <ellipse cx={4} cy={30 + j} rx={4} ry={5} fill={INK} stroke="none" />
        <ellipse cx={24} cy={30 + j} rx={4} ry={5} fill={INK} stroke="none" />
        {[-2, 30].map((ex, i) =>
          mood === 'happy' || b > 0.6 ? (
            <path key={i} d={`M${ex - 8} ${-4}q8 ${mood === 'happy' ? -8 : 5} 16 0`} fill="none" strokeWidth={3.4} />
          ) : (
            <g key={i}>
              <ellipse cx={ex} cy={-4} rx={mood === 'shock' ? 10 : 8} ry={mood === 'shock' ? 12 : 9} fill="#fff" strokeWidth={2.4} />
              <circle cx={ex + 2 + look * 2} cy={-3} r={mood === 'shock' ? 3.5 : 4.5} fill={INK} stroke="none" />
            </g>
          ),
        )}
        <path d="M-10 -26q8 -6 14 2" fill="none" strokeWidth={2.6} />
      </g>
      {/* bell */}
      <path d="M88 -98q8 10 22 4" fill="none" stroke="#c4302b" strokeWidth={5} />
      <path d="M96 -94q-6 14 2 18q8 0 8 -14z" fill="url(#pBrass)" />
    </g>
  );
};

/* ---------------- a pigeon ---------------- */
export const Pigeon: React.FC<{t: number; x: number; y: number; s: number; fly?: number; flip?: boolean; seed?: number}> = ({t, x, y, s, fly = 0, flip, seed = 0}) => {
  const f = fly > 0 ? Math.sin(t * 22 + seed * 3) : 0,
    peck = fly > 0 ? 0 : Math.max(0, sn(t, 1.7, seed)) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={2.4} strokeLinejoin="round">
      {fly === 0 && <path d="M-4 0V8M4 0V8" stroke="#e0705a" strokeWidth={2.6} />}
      <path d="M-26 -10Q-30 -26 -8 -28Q16 -30 22 -14Q20 0 0 0Q-18 2 -26 -10Z" fill="url(#pBird)" />
      <path d="M-26 -12L-40 -16L-38 -6Z" fill="#8d93b5" />
      <g transform={`translate(18 ${-22 + peck}) rotate(${peck * 4})`}>
        <circle r={10} fill="#a7add0" />
        <path d="M-6 6q6 6 14 2" stroke="#4fb08a" strokeWidth={4} fill="none" />
        <circle cx={3} cy={-2} r={2.6} fill="#e8772e" stroke="none" />
        <circle cx={3.6} cy={-2} r={1.2} fill={INK} stroke="none" />
        <path d="M9 -1L16 2L9 4Z" fill="#e8b08a" />
      </g>
      <path d={`M-14 -18Q0 ${-26 - f * 26} 14 ${-18 - f * 30}Q4 -12 -14 -18Z`} fill="#c7cce6" />
    </g>
  );
};

/* ---------------- Zara's juice glass ---------------- */
export const Glass: React.FC<{t: number; x: number; y: number; s: number; straw?: number; level?: number; tower?: boolean}> = ({t, x, y, s, straw = 0, level = 0.78, tower}) => {
  // straw: 0 in the glass, 1 pulled right out (up)
  const H = 150,
    W0 = 46,
    W1 = 58,
    top = -H,
    jy = top + H * (1 - level),
    sy = -straw * 260;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={W0 * 1.5} ry={9} fill="#5a3a6a" opacity={0.22} />
      <defs>
        <clipPath id="gIn">
          <path d={`M${-W0 + 4} -4L${-W1 + 5} ${top}H${W1 - 5}L${W0 - 4} -4Z`} />
        </clipPath>
      </defs>
      {/* straw behind the juice line */}
      {straw < 2 && <g transform={`translate(${12} ${sy}) rotate(${10 - straw * 10})`}>
        <rect x={-6} y={-H - 70} width={12} height={H + 60} rx={5} fill="#fbe6a0" stroke={INK} strokeWidth={2.6} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={-5} y={-H - 60 + i * 34} width={10} height={12} fill="#f6a23a" opacity={0.85} />
        ))}
      </g>}
      <g clipPath="url(#gIn)">
        <rect x={-80} y={jy + sn(t, 1.6) * 1.5} width={160} height={H} fill="url(#pJuice)" />
        <path d={`M-80 ${jy + sn(t, 1.6) * 1.5}h160`} stroke="#fff0a0" strokeWidth={4} />
        {tower && (
          // the tower seen upside down in the juice
          <g opacity={0.55} transform={`translate(0 ${jy + 8}) scale(1 -1)`}>
            <path d="M-6 0L-4 -70L4 -70L6 0Z" fill="#c86e5e" />
            <path d="M-7 -70Q0 -84 7 -70Z" fill="#fff" />
            <path d="M-10 -22H10M-9 -40H9M-8 -56H8" stroke="#8a3e3a" strokeWidth={3} />
          </g>
        )}
        {[[-18, jy + 26], [14, jy + 40]].map(([ix, iy], i) => (
          <rect key={i} x={ix - 13} y={iy - 13 + sn(t, 2.2, i * 0.4) * 2} width={26} height={24} rx={6} fill="#fffef4" opacity={0.55} stroke="#ffffff" strokeWidth={2} transform={`rotate(${14 + i * 20} ${ix} ${iy})`} />
        ))}
      </g>
      <path d={`M${-W0} 0L${-W1} ${top}H${W1}L${W0} 0Z`} fill="url(#pGlass)" stroke={INK} strokeWidth={3.2} strokeLinejoin="round" />
      <ellipse cx={0} cy={top} rx={W1} ry={7} fill="none" stroke={INK} strokeWidth={2.4} />
      <path d={`M${-W1 + 12} ${top + 14}L${-W0 + 10} -14`} stroke="#fff" strokeWidth={6} opacity={0.8} strokeLinecap="round" />
      {/* a slice of orange on the rim */}
      <g transform={`translate(${-W1 + 6} ${top - 2}) rotate(-20)`}>
        <path d="M-24 0A24 24 0 0 1 24 0Z" fill="#ffb02e" stroke={INK} strokeWidth={2.6} />
        <path d="M-18 -2A18 18 0 0 1 18 -2Z" fill="#ffe08a" />
        {[-50, -90, -130].map((a) => (
          <path key={a} d={`M0 -1L${Math.cos(a * D2R) * 17} ${Math.sin(a * D2R) * 17}`} stroke="#f5a020" strokeWidth={1.6} />
        ))}
      </g>
    </g>
  );
};

/* ---------------- a camera on a tripod, for the family photo ---------------- */
export const Tripod: React.FC<{t: number; x: number; y: number; s: number; flash?: number; blinkOn?: boolean}> = ({t, x, y, s, flash = 0, blinkOn}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
    <path d="M0 -150L-40 0M0 -150L40 0M0 -150L4 0" stroke="#3a3040" strokeWidth={6} fill="none" />
    <rect x={-50} y={-210} width={100} height={64} rx={12} fill="#2f3550" />
    <rect x={-30} y={-226} width={34} height={18} rx={4} fill="#4a5070" />
    <circle cx={-56} cy={-178} r={26} fill="#5a6488" />
    <circle cx={-56} cy={-178} r={15} fill="#8fd0ff" />
    <circle cx={-61} cy={-184} r={5} fill="#fff" stroke="none" />
    <circle cx={30} cy={-196} r={6} fill={blinkOn && Math.floor(t * 4) % 2 ? '#ff3b3b' : '#7a2a2a'} stroke="none" />
    {flash > 0 && <Glow x={-56} y={-178} r={600 * flash} c="#ffffff" o={flash} />}
  </g>
);

/* ---------------- a theodolite: the brass telescope surveyors used ---------------- */
export const Theodolite: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = -10}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
    <path d="M0 -120L-46 0M0 -120L46 0M0 -120L0 0" stroke="#7a4a22" strokeWidth={8} fill="none" />
    <rect x={-34} y={-140} width={68} height={22} rx={6} fill="url(#pBrass)" />
    <path d="M-20 -140V-176H20V-140" fill="url(#pBrass)" />
    <g transform={`translate(0 -170) rotate(${a})`}>
      <rect x={-70} y={-13} width={140} height={26} rx={10} fill="url(#pBrass)" />
      <rect x={60} y={-17} width={22} height={34} rx={6} fill="#c98a2a" />
      <circle cx={0} cy={0} r={10} fill="#fff3c0" />
    </g>
  </g>
);

/* ---------------- the crowd seen from behind: heads, hats and phones ---------------- */
export const Crowd: React.FC<{t: number; y: number; n?: number; s?: number; phones?: number; cheer?: number; seed?: number; x0?: number; x1?: number; lamp?: number}> = ({
  t, y, n = 18, s = 1, phones = 0.5, cheer = 0, seed = 0, x0 = -40, x1 = 1960, lamp = 0,
}) => {
  const HAIR = ['#2a1a14', '#3a2418', '#1c1410', '#4a2e1e'],
    HAT = [MARI, '#e8453c', TEAL, COBALT, '#ffffff', '#c23a7a', TURM],
    TOP = [COBALT, MARI, '#ffffff', TEAL, '#e8453c', '#f2c4d6', TURM, '#7b4dff'];
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const u = (i + 0.5) / n,
          x = mix(x0, x1, u) + (rnd(i * 3 + seed) - 0.5) * 50,
          sc = s * (0.85 + rnd(i * 5 + seed) * 0.3),
          hop = cheer * Math.max(0, Math.sin(t * 7 + rnd(i + seed) * 6)) * 26,
          kind = Math.floor(rnd(i * 7 + seed) * 5),
          sway = sn(t, 2.4 + rnd(i) * 1.5, rnd(i * 2)) * 3,
          phone = rnd(i * 11 + seed) < phones;
        const armA = cheer > 0 ? -150 + sn(t, 0.6, rnd(i)) * 15 : -120;
        return (
          <g key={i} transform={`translate(${x} ${y - hop}) scale(${sc}) rotate(${sway})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
            {/* shoulders and back */}
            <path d="M-70 120Q-72 30 -40 20Q0 8 40 20Q72 30 70 120Z" fill={TOP[i % TOP.length]} />
            <path d="M-30 22Q0 40 30 22" fill="none" opacity={0.4} />
            {(phone || cheer > 0) && (
              <g transform={`translate(${i % 2 ? 46 : -46} 30) rotate(${(i % 2 ? 1 : -1) * (armA + 90) - 0})`}>
                <path d="M-10 0Q-12 -60 -6 -92H8Q12 -60 10 0Z" fill={TOP[i % TOP.length]} />
                <ellipse cx={1} cy={-100} rx={11} ry={13} fill="#c98a5a" />
                {phone && cheer === 0 && (
                  <g transform="translate(1 -128)">
                    <rect x={-16} y={-26} width={32} height={50} rx={6} fill="#22253a" />
                    <rect x={-12} y={-21} width={24} height={40} rx={3} fill={lamp > 0 ? '#ffe7a8' : '#bfe8ff'} />
                    <path d="M0 15V-12" stroke="#d98b74" strokeWidth={4} />
                    <circle cx={-6} cy={14} r={2} fill={MARI} stroke="none" />
                  </g>
                )}
              </g>
            )}
            {/* head from behind */}
            <ellipse cx={0} cy={-8} rx={32} ry={36} fill={HAIR[i % HAIR.length]} />
            <ellipse cx={-31} cy={-4} rx={6} ry={10} fill="#c98a5a" />
            <ellipse cx={31} cy={-4} rx={6} ry={10} fill="#c98a5a" />
            {kind === 0 && <path d="M-36 -18Q-38 -56 0 -58Q38 -56 36 -18Q0 -28 -36 -18Z" fill={HAT[i % HAT.length]} />}
            {kind === 1 && (
              <g>
                <path d="M-38 -12Q-44 -62 0 -66Q44 -62 38 -12Q0 -26 -38 -12Z" fill={HAT[(i + 2) % HAT.length]} />
                <path d="M-30 -30Q0 -44 30 -30M-34 -20Q0 -36 34 -20" fill="none" opacity={0.5} />
              </g>
            )}
            {kind === 2 && <circle cx={0} cy={-46} r={16} fill={HAIR[(i + 1) % HAIR.length]} />}
            {kind === 2 && <path d="M-14 -34q14 6 28 0" stroke={HAT[i % HAT.length]} strokeWidth={6} fill="none" />}
            {kind === 3 && <path d="M-40 -16H40Q36 -30 26 -30Q22 -60 0 -60Q-22 -60 -26 -30Q-36 -30 -40 -16Z" fill={HAT[(i + 4) % HAT.length]} />}
            <path d="M-18 -30q10 -10 22 -8" stroke="#fff" strokeWidth={3} opacity={0.25} fill="none" />
          </g>
        );
      })}
    </g>
  );
};

/* ---------------- chalk ---------------- */
/** part of a path drawn so far: p from 0 to 1 */
export const partPts = (pts: P[], p: number): P[] => {
  if (p <= 0) return [pts[0], pts[0]];
  const L = lenOf(pts) * cl(p),
    out: P[] = [pts[0]];
  let s = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (s + l >= L) {
      const q = (L - s) / (l || 1);
      out.push([mix(pts[i - 1][0], pts[i][0], q), mix(pts[i - 1][1], pts[i][1], q)]);
      return out;
    }
    out.push(pts[i]);
    s += l;
  }
  return out;
};
export const Chalk: React.FC<{pts: P[]; p?: number; w?: number; c?: string; o?: number; dash?: boolean}> = ({pts, p = 1, w = 9, c = '#fffdf6', o = 0.92, dash}) => {
  if (p <= 0) return null;
  const q = partPts(pts, p),
    d = 'M' + q.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L');
  return (
    <g opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={c} strokeWidth={w} strokeDasharray={dash ? `${w * 2.2} ${w * 1.8}` : undefined} />
      <path d={d} stroke="#ffffff" strokeWidth={w * 0.35} opacity={0.6} strokeDasharray={`${w * 0.9} ${w * 0.6}`} transform={`translate(${w * 0.15} ${-w * 0.12})`} />
    </g>
  );
};
/** chalk words: written letter by letter */
export const ChalkText: React.FC<{x: number; y: number; s: number; p: number; c?: string; anchor?: 'start' | 'middle' | 'end'; children: string; r?: number}> = ({x, y, s, p, c = '#fffdf6', anchor = 'middle', children, r = 0}) => {
  const n = Math.floor(children.length * cl(p) + 0.999);
  if (n <= 0) return null;
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} opacity={0.93} transform={r ? `rotate(${r} ${x} ${y})` : undefined} stroke="#ffffff" strokeOpacity={0.25} strokeWidth={s * 0.03}>
      {children.slice(0, n)}
    </text>
  );
};

/** an angle arc at c from direction a0 to a1 (degrees, screen: 0 = right, negative = up) */
export const AngleArc: React.FC<{c: P; r: number; a0: number; a1: number; fill?: string; stroke?: string; w?: number; o?: number}> = ({c, r, a0, a1, fill = MARI, stroke = '#fff', w = 5, o = 0.75}) => {
  const p0: P = [c[0] + Math.cos(a0 * D2R) * r, c[1] + Math.sin(a0 * D2R) * r],
    p1: P = [c[0] + Math.cos(a1 * D2R) * r, c[1] + Math.sin(a1 * D2R) * r],
    big = Math.abs(a1 - a0) > 180 ? 1 : 0,
    sweep = a1 > a0 ? 1 : 0;
  return (
    <g>
      <path d={`M${c[0]} ${c[1]}L${p0[0]} ${p0[1]}A${r} ${r} 0 ${big} ${sweep} ${p1[0]} ${p1[1]}Z`} fill={fill} opacity={o} />
      <path d={`M${p0[0]} ${p0[1]}A${r} ${r} 0 ${big} ${sweep} ${p1[0]} ${p1[1]}`} fill="none" stroke={stroke} strokeWidth={w} />
    </g>
  );
};
/** a right-angle mark */
export const RightMark: React.FC<{c: P; s: number; dx?: number; dy?: number; stroke?: string; w?: number}> = ({c, s, dx = -1, dy = -1, stroke = '#fff', w = 5}) => (
  <path d={`M${c[0] + dx * s} ${c[1]}V${c[1] + dy * s}H${c[0]}`} fill="none" stroke={stroke} strokeWidth={w} />
);

/** a badge with a number, like a bell that rings */
export const Badge: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; children: string; ring?: boolean}> = ({t, a, b = 1e9, x, y, s = 1, c = TURM, fg = NAVY, children, ring}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, ei)),
    wob = ring ? Math.sin((t - a) * 18) * 14 * Math.exp(-(t - a) * 3) : sn(t, 3) * 2,
    w = Math.max(150, children.length * 50 + 70);
  return (
    <g transform={`translate(${x} ${y}) rotate(${wob}) scale(${p * s})`}>
      <rect x={-w / 2} y={-62} width={w} height={124} rx={62} fill={c} stroke="#fff" strokeWidth={9} />
      <rect x={-w / 2 + 14} y={-50} width={w - 28} height={30} rx={15} fill="#fff" opacity={0.3} />
      <text textAnchor="middle" y={28} fontFamily={fontFamily} fontWeight={800} fontSize={84} fill={fg}>
        {children}
      </text>
    </g>
  );
};

/** a white card with navy words: the clean way to put a few words on a bright picture */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 56, c = '#fffaf0', fg = NAVY, r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, ei)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.92 : /[il.,:!' ]/.test(ch) ? 0.34 : /[A-Z0-9]/.test(ch) ? 0.7 : 0.6), 0) * s + s * 1.2;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-s * 0.82 + 8} width={w} height={s * 1.64} rx={s * 0.4} fill="#5a3a6a" opacity={0.18} />
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.64} rx={s * 0.4} fill={c} stroke={NAVY} strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};

/** petals that drift down */
export const Petals: React.FC<{t: number; n?: number; a?: number; o?: number; seed?: number; v?: number}> = ({t, n = 30, a = -1e9, o = 1, seed = 0, v = 120}) => {
  if (t < a) return null;
  return (
    <g opacity={o}>
      {[...Array(n)].map((_, i) => {
        const d = t - a,
          k = 0.6 + rnd(i * 3 + seed) * 0.8,
          x = ((rnd(i + seed) * 2100 + sn(t, 3 + k, rnd(i)) * 60 + d * 20 * k) % 2100) - 90,
          y = ((rnd(i * 7 + seed) * 1300 + v * k * d) % 1300) - 110;
        return <ellipse key={i} cx={x} cy={y} rx={9 * k} ry={5 * k} fill={i % 3 ? MARI : TURM} stroke={INK} strokeWidth={1.2} transform={`rotate(${t * 90 * (rnd(i) - 0.5) + i * 30} ${x} ${y})`} />;
      })}
    </g>
  );
};

/** water that rises over a floor (for the daydream lake) */
export const Flood: React.FC<{t: number; y: number; o?: number}> = ({t, y, o = 1}) => (
  <g opacity={o}>
    <path d={`M-100 ${y}${[...Array(25)].map((_, i) => `Q${-60 + i * 90} ${y + sn(t, 1.4, i * 0.21) * 10 - 8} ${-20 + i * 90} ${y}`).join('')}V1200H-100Z`} fill="url(#pWater)" />
    {[...Array(14)].map((_, i) => (
      <rect key={i} x={((rnd(i) * 2000 + t * 30 * (rnd(i * 3) - 0.5)) % 2000) - 40} y={y + 30 + rnd(i * 5) * 220} width={60 + rnd(i * 2) * 120} height={5} rx={3} fill="#e8fbff" opacity={0.5 * Math.abs(sn(t, 2 + rnd(i), rnd(i * 4)))} />
    ))}
  </g>
);
export {eo, eio};
