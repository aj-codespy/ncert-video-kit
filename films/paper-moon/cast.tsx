// The cast, props and sets of "How Many Folds to Reach the Moon?". The boy and the places are painted; the paper, the Moon, planes and numbers are drawn here so they can act.
import React from 'react';
import {Eye, Glow, Layer, Pic, Txt, back, blink, cl, ei, eio, eo, fontFamily, makePeople, mix, pr, rnd, sn, type Mood, type Person, type View} from '@kit';

export const INK = '#3a2a3c'; // the soft dark outline of the paintings
export const NAVY = '#1d2b4f',
  CORAL = '#f2705a',
  SUN = '#ffc93c',
  MINT = '#3fcf9e',
  SKY = '#4aa3e0',
  LILAC = '#a68ce0',
  CREAM = '#fffaf0';

const kid = {skin: '#d58d5d', brow: '#2a2a30', lips: '#8a3a32', size: 1.32};
const PEOPLE = {
  fold: {face: [356, 240, 40], ...kid, tilt: 4},
  show: {face: [339, 240, 42], ...kid},
  lookup: {face: [326, 182, 36], ...kid, tilt: -24},
  reach: {face: [352, 432, 40], ...kid, tilt: 14},
  ride: {face: [398, 240, 40], ...kid, tilt: -3},
  wave: {face: [451, 242, 42], ...kid},
  shrug: {face: [473, 242, 42], ...kid},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
/** the boy: gh = how tall he stands on screen (the `show` pose is the ruler) */
export const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'show');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** a soft shadow on the ground under feet or things */
export const Shadow: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.32}) => (
  <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.09} fill="url(#pmShadow)" opacity={o} />
);
/** the boy, standing on a floor, with a shadow and a breath */
export const Boy: React.FC<{t: number; pose: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; a?: number; seed?: number; o?: number; hop?: number}> = ({
  t,
  pose,
  x,
  y,
  gh,
  mood = 'happy2',
  lx = 0,
  ly = 0,
  flip,
  a = 0,
  seed = 0.3,
  o = 1,
  hop = 0,
}) => (
  <g opacity={o}>
    <Shadow x={x + gh * 0.06} y={y} w={gh * (pose === 'ride' ? 0.62 : 0.42) * (1 - hop / (gh * 2))} />
    <Kid t={t} id={pose} x={x} y={y - hop} gh={gh} mood={mood} lx={lx} ly={ly} flip={flip} a={a + sn(t, 3.1, seed) * 0.6} seed={seed} />
  </g>
);

/** colours that shade the paper, the Moon and the rest; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pmFront" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f6f4ee" />
      <stop offset="1" stopColor="#e6e4ef" />
    </linearGradient>
    <linearGradient id="pmSide" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#d8d6e6" />
      <stop offset="1" stopColor="#b9b6d0" />
    </linearGradient>
    <linearGradient id="pmTop" x1="0" x2="1" y1="1" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#fff6dc" />
    </linearGradient>
    <linearGradient id="pmSheet" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".7" stopColor="#f7f5fb" />
      <stop offset="1" stopColor="#e4e1f0" />
    </linearGradient>
    <radialGradient id="pmShadow">
      <stop offset="0" stopColor="#2a2040" stopOpacity="1" />
      <stop offset=".6" stopColor="#2a2040" stopOpacity=".55" />
      <stop offset="1" stopColor="#2a2040" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="pmMoon" cx=".38" cy=".32" r=".8">
      <stop offset="0" stopColor="#fffef6" />
      <stop offset=".55" stopColor="#f1eef6" />
      <stop offset="1" stopColor="#c9c3de" />
    </radialGradient>
    <radialGradient id="pmEarth" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#8fe0ff" />
      <stop offset=".45" stopColor="#2c8fd8" />
      <stop offset="1" stopColor="#123b86" />
    </radialGradient>
    <linearGradient id="pmCard" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#f5efe2" />
    </linearGradient>
    <linearGradient id="pmBody" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#eef2f8" />
      <stop offset="1" stopColor="#b8c2d6" />
    </linearGradient>
    <linearGradient id="pmTrail" x1="0" x2="1">
      <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
      <stop offset="1" stopColor="#ffffff" stopOpacity=".9" />
    </linearGradient>
    <linearGradient id="pmCoral" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff9d84" />
      <stop offset="1" stopColor="#d94f3d" />
    </linearGradient>
    <linearGradient id="pmMint" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#8ff0c8" />
      <stop offset="1" stopColor="#25a77c" />
    </linearGradient>
  </defs>
);

/**
 * The star: a stack of folded paper. x = middle of the front face, y = the floor it stands on, w = width, h = height (world px).
 * n = how many layers it has; the edge shows them one by one while they are big enough, then in bundles, so you know it is paper at every size.
 * d = depth of the top face; light comes from the upper left.
 */
export const Stack: React.FC<{x: number; y: number; w: number; h: number; n?: number; d?: number; sw?: number; o?: number; seed?: number; shiver?: number; t?: number; hi?: number; tint?: string}> = ({
  x,
  y,
  w,
  h,
  n = 2,
  d,
  sw = 4,
  o = 1,
  seed = 0,
  shiver = 0,
  t = 0,
  hi = 0,
  tint,
}) => {
  if (h <= 0 || o <= 0) return null;
  const D = d ?? w * 0.34,
    dx = D * 0.62,
    dy = -D * 0.42,
    X0 = x - w / 2 + (shiver ? Math.sin(t * 61 + seed) * shiver : 0),
    X1 = X0 + w,
    T = y - h,
    m = Math.max(1, Math.min(n, Math.floor(h / Math.max(3.2, sw * 1.4)), 360)),
    gap = h / m;
  const rows = [];
  for (let i = 1; i < m; i++) {
    const yy = y - i * gap,
      bulge = (rnd(i * 1.7 + seed) - 0.5) * Math.min(gap * 0.9, sw * 2.2);
    rows.push(
      <g key={i}>
        <path d={`M${X0} ${yy}H${X1}l${dx} ${dy}`} stroke={i % 8 ? '#b6b8d0' : '#9a9cc0'} strokeWidth={Math.min(sw * 0.45, gap * 0.4)} fill="none" />
        <path d={`M${X1 - 2} ${yy + bulge * 0.2}h${4 + Math.abs(bulge)}`} stroke="#ffffff" strokeWidth={Math.min(sw * 0.4, gap * 0.35)} opacity={0.8} />
      </g>,
    );
  }
  const bands = n > m && m > 3;
  return (
    <g opacity={o} strokeLinejoin="round">
      <polygon points={`${X1},${y} ${X1 + dx},${y + dy} ${X1 + dx},${T + dy} ${X1},${T}`} fill="url(#pmSide)" />
      <rect x={X0} y={T} width={w} height={h} fill="url(#pmFront)" />
      {tint && <rect x={X0} y={T} width={w} height={h} fill={tint} opacity={0.32} />}
      {bands &&
        [...Array(Math.min(m, 160))].map((_, i) =>
          i % 2 ? null : <rect key={i} x={X0} y={y - (i + 1) * (h / Math.min(m, 160))} width={w} height={h / Math.min(m, 160)} fill="#eae8f4" opacity={0.5} />,
        )}
      {rows}
      <polygon points={`${X0},${T} ${X1},${T} ${X1 + dx},${T + dy} ${X0 + dx},${T + dy}`} fill="url(#pmTop)" />
      {hi > 0 && <rect x={X0} y={T} width={w} height={h} fill="#fff6b0" opacity={hi * 0.6} />}
      <path d={`M${X0 + sw * 0.9} ${y - sw}V${T + sw}`} stroke="#ffffff" strokeWidth={sw * 0.9} opacity={0.9} />
      <path
        d={`M${X0} ${y}H${X1}l${dx} ${dy}V${T + dy}l${-dx} ${-dy}H${X0}ZM${X0} ${T}l${dx} ${dy}H${X1 + dx}M${X1} ${T}V${y}`}
        fill="none"
        stroke={INK}
        strokeWidth={sw}
      />
    </g>
  );
};

/** the fold counter that stays in the top corner once folding starts; n may be fractional while it rolls */
export const Counter: React.FC<{t: number; n: number; sub?: string; o?: number; x?: number; y?: number; dark?: boolean}> = ({t, n, sub, o = 1, x = 1700, y = 150, dark}) => {
  if (o <= 0) return null;
  const a = Math.floor(n + 1e-6),
    f = eio(cl(n - a));
  const roll = (k: number, dy: number, op: number) => (
    <text x={72} y={34 + dy} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={80} fill={CORAL} opacity={op}>
      {k < 0 ? '?' : k}
    </text>
  );
  return (
    <g transform={`translate(${x} ${y + sn(t, 4.2) * 3}) scale(${o < 1 ? mix(0.6, 1, back(o)) : 1})`} opacity={cl(o * 1.4)}>
      <rect x={-148} y={-72} width={300} height={sub ? 194 : 144} rx={30} fill="#1d2b4f" opacity={0.18} transform="translate(8 10)" />
      <rect x={-148} y={-72} width={300} height={sub ? 194 : 144} rx={30} fill={dark ? '#fffaf0' : '#ffffff'} stroke={INK} strokeWidth={4} />
      <path d="M-118 -40h40l20 18-20 18h-40z" fill={SUN} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-78 -40v36" stroke={INK} strokeWidth={2.5} />
      <text x={-122} y={42} fontFamily={fontFamily} fontWeight={800} fontSize={27} fill={NAVY} letterSpacing={1}>
        FOLDS
      </text>
      <clipPath id="ctrclip">
        <rect x={-4} y={-62} width={150} height={124} />
      </clipPath>
      <g clipPath="url(#ctrclip)">
        {roll(a, -f * 110, 1 - f)}
        {f > 0 && n >= 0 && roll(a + 1, (1 - f) * 110, f)}
      </g>
      {sub && (
        <g>
          <path d="M-120 82H124" stroke="#e6e1ef" strokeWidth={3} />
          <text x={2} y={112} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={NAVY}>
            {sub}
          </text>
        </g>
      )}
    </g>
  );
};
/** thickness of the paper after k folds, in centimetres (0.001 cm doubled k times) */
export const thick = (k: number) => 0.001 * Math.pow(2, k);
export const say = (k: number) => {
  const c = thick(k);
  if (c < 1) return `${(c * 10).toFixed(c < 0.1 ? 2 : 1)} mm`;
  if (c < 100) return `${c.toFixed(c < 10 ? 1 : 0)} cm`;
  if (c < 100000) return `${(c / 100).toFixed(c < 1000 ? 2 : c < 10000 ? 1 : 0)} m`;
  const km = c / 100000;
  return `${km < 100 ? km.toFixed(1) : Math.round(km).toLocaleString('en-IN')} km`;
};

/** the Moon, a calm and slightly sleepy character; face = how awake its face is (0 shows a plain Moon) */
export const Moon: React.FC<{t: number; x: number; y: number; r: number; face?: number; shut?: number; lx?: number; ly?: number; mood?: 'calm' | 'shock' | 'smile' | 'worry'; o?: number; glow?: number; seed?: number; yawn?: number}> = ({
  t,
  x,
  y,
  r,
  face = 1,
  shut = 0,
  lx = 0,
  ly = 0,
  mood = 'calm',
  o = 1,
  glow = 1,
  seed = 0,
  yawn = 0,
}) => {
  if (o <= 0) return null;
  const CR = [
    [-0.6, -0.48, 0.14],
    [0.56, 0.5, 0.16],
    [0.16, -0.7, 0.1],
    [-0.38, 0.68, 0.11],
    [0.76, -0.22, 0.09],
    [-0.8, 0.22, 0.08],
    [0.08, 0.84, 0.07],
  ];
  const sh = mood === 'shock';
  return (
    <g opacity={o}>
      {glow > 0 && <Glow x={x} y={y} r={r * 2.4} c="#fff6d8" o={0.55 * glow} />}
      <g transform={`translate(${x} ${y})`}>
        <circle r={r} fill="url(#pmMoon)" />
        <clipPath id={'mc' + Math.round(r) + Math.round(seed * 10)}>
          <circle r={r} />
        </clipPath>
        <g clipPath={`url(#mc${Math.round(r)}${Math.round(seed * 10)})`}>
          {CR.map(([a, b, c], i) => (
            <g key={i}>
              <ellipse cx={a * r} cy={b * r} rx={c * r} ry={c * r * 0.86} fill="#d6d0e6" opacity={0.6} />
              <path d={`M${(a - c * 0.8) * r} ${(b + c * 0.3) * r}A${c * r} ${c * r * 0.86} 0 0 0 ${(a + c * 0.8) * r} ${(b + c * 0.3) * r}`} stroke="#ffffff" strokeWidth={r * 0.025} fill="none" opacity={face > 0.5 ? 0.35 : 0.9} />
            </g>
          ))}
          <circle cx={r * 0.5} cy={r * 0.45} r={r * 1.15} fill="none" stroke="#a79fc8" strokeWidth={r * 0.55} opacity={0.22} />
        </g>
        <circle r={r} fill="none" stroke="#8f87b4" strokeWidth={Math.max(1.5, r * 0.022)} />
        {face > 0.02 && (
          <g opacity={face}>
            {[-1, 1].map((d) => (
              <Eye
                key={d}
                x={d * r * 0.27}
                y={-r * 0.02}
                r={r * (sh ? 0.12 : 0.1)}
                ry={r * (sh ? 0.15 : 0.125)}
                lx={lx}
                ly={ly}
                lid={mood === 'worry' ? 0.2 : 0}
                p={sh ? 0.36 : 0.55}
                skin="#efebf6"
                closed={Math.max(shut, blink(t, seed + 1.3))}
                happy={mood === 'smile' && shut > 0.9}
                brow={[sh ? 0.75 : 0.5, d * (mood === 'worry' ? 16 : sh ? -4 : 4), 0]}
                bc="#9089b6"
                line="#5d5788"
                w="#ffffff"
                pc="#2b2a5a"
              />
            ))}
            {mood === 'smile' && <path d={`M${-r * 0.12} ${r * 0.22}Q0 ${r * 0.32} ${r * 0.12} ${r * 0.22}`} stroke="#5d5788" strokeWidth={r * 0.03} fill="none" strokeLinecap="round" />}
            {sh && <ellipse cy={r * 0.27} rx={r * 0.05} ry={r * 0.07} fill="#5d5788" />}
            {yawn > 0.05 && !sh && <ellipse cy={r * 0.3} rx={r * 0.06 * (0.6 + yawn * 0.4)} ry={r * 0.1 * yawn} fill="#5d5788" />}
            {[-1, 1].map((d) => (
              <ellipse key={d} cx={d * r * 0.42} cy={r * 0.16} rx={r * 0.07} ry={r * 0.04} fill="#ff9fb0" opacity={0.35} />
            ))}
          </g>
        )}
      </g>
    </g>
  );
};

/** the Earth, drawn small for the planet-sized pictures: ocean, cloud swirls and air, no borders */
export const Earth: React.FC<{t: number; x: number; y: number; r: number}> = ({t, x, y, r}) => (
  <g transform={`translate(${x} ${y})`}>
    <Glow x={0} y={0} r={r * 1.7} c="#7cc8ff" o={0.6} />
    <circle r={r} fill="url(#pmEarth)" />
    <clipPath id={'ec' + Math.round(r)}>
      <circle r={r} />
    </clipPath>
    <g clipPath={`url(#ec${Math.round(r)})`}>
      {[...Array(7)].map((_, i) => {
        const a = rnd(i * 3.1) * r * 1.6 - r * 0.8 + ((t * r * 0.02) % (r * 0.4)),
          b = rnd(i * 5.7) * r * 1.6 - r * 0.8;
        return <ellipse key={i} cx={a} cy={b} rx={r * (0.18 + rnd(i) * 0.2)} ry={r * 0.05} fill="#ffffff" opacity={0.75} transform={`rotate(${-20 + rnd(i * 9) * 40} ${a} ${b})`} />;
      })}
      {[...Array(4)].map((_, i) => (
        <ellipse key={i} cx={(rnd(i * 2.2 + 9) - 0.5) * r * 1.3} cy={(rnd(i * 4.4 + 3) - 0.5) * r * 1.3} rx={r * (0.16 + rnd(i * 7) * 0.12)} ry={r * (0.1 + rnd(i * 5) * 0.1)} fill="#6fcf8a" opacity={0.55} />
      ))}
      <circle cx={r * 0.45} cy={r * 0.4} r={r * 1.1} fill="none" stroke="#061a44" strokeWidth={r * 0.6} opacity={0.3} />
    </g>
    <circle r={r} fill="none" stroke="#bfe8ff" strokeWidth={Math.max(1.5, r * 0.03)} opacity={0.8} />
  </g>
);

/** an aeroplane seen from the side, flying right (flip flies left), with its trail */
export const Plane: React.FC<{x: number; y: number; s?: number; flip?: boolean; trail?: number; o?: number}> = ({x, y, s = 1, flip, trail = 600, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o} strokeLinejoin="round">
    <rect x={-trail - 120} y={-14} width={trail} height={7} rx={3.5} fill="url(#pmTrail)" />
    <rect x={-trail - 120} y={6} width={trail} height={7} rx={3.5} fill="url(#pmTrail)" />
    <path d="M-150 -6L-178 -62H-150L-104 -10Z" fill="url(#pmCoral)" stroke={INK} strokeWidth={3} />
    <path d="M-170 0C-170 -14 -150 -22 -110 -22H110C140 -22 164 -12 176 0C164 12 140 18 110 18H-120C-150 18 -170 12 -170 0Z" fill="url(#pmBody)" stroke={INK} strokeWidth={3.5} />
    <path d="M150 -14C158 -12 166 -7 170 -2H146Z" fill="#2b4a7a" />
    {[...Array(14)].map((_, i) => (
      <rect key={i} x={-90 + i * 16} y={-11} width={8} height={8} rx={3} fill="#4f7bb8" />
    ))}
    <path d="M-20 4L-70 46H-40L36 6Z" fill="#d7deea" stroke={INK} strokeWidth={3} />
    <rect x={-30} y={14} width={44} height={14} rx={7} fill="#9aa8c0" stroke={INK} strokeWidth={2.5} />
    <path d="M-160 -2H-116" stroke={CORAL} strokeWidth={5} />
    <path d="M-100 -17H120" stroke="#ffffff" strokeWidth={3} opacity={0.8} />
  </g>
);

/** a map pin that drops onto a point and bounces */
export const Pin: React.FC<{t: number; a: number; x: number; y: number; c: string; s?: number; b?: number}> = ({t, a, x, y, c, s = 1, b = 1e9}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.45, (q) => q),
    fall = (1 - eo(cl(p * 1.6))) * -260,
    sq = 1 + Math.sin(cl((p - 0.6) / 0.4) * Math.PI) * 0.18,
    out = 1 - pr(t, b - 0.25, b, ei);
  return (
    <g transform={`translate(${x} ${y + fall}) scale(${s * out * (2 - sq)} ${s * out * sq})`}>
      <ellipse cy={2} rx={16} ry={5} fill="#2a2040" opacity={0.3 * cl(p * 2)} />
      <path d="M0 0C-8 -18 -30 -38 -30 -62A30 30 0 0 1 30 -62C30 -38 8 -18 0 0Z" fill={c} stroke={INK} strokeWidth={4} />
      <circle cy={-62} r={11} fill="#ffffff" stroke={INK} strokeWidth={3} />
      <path d="M-18 -74A22 22 0 0 1 -4 -86" stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

/** a guess in a bubble that pops in at a, and bursts at b */
export const Bubble: React.FC<{t: number; a: number; b: number; x: number; y: number; s?: number; tx: string; c?: string; tail?: number}> = ({t, a, b, x, y, s = 70, tx, c = '#ffffff', tail = -1}) => {
  if (t < a || t > b + 0.6) return null;
  const p = pr(t, a, a + 0.4, back),
    burst = pr(t, b, b + 0.22, eo),
    w = tx.length * s * 0.6 + s * 1.2,
    h = s * 1.7;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.3) * 6})`}>
      {burst < 1 && (
        <g transform={`scale(${p * (1 + burst * 0.3)}) rotate(${sn(t, 3.1) * 2})`} opacity={1 - burst}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#1d2b4f" opacity={0.2} transform="translate(8 10)" />
          <path d={`M${tail * w * 0.2} ${h / 2 - 4}l${tail * 30} 46l${-tail * 52} -46z`} fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={c} stroke={INK} strokeWidth={5} />
          <path d={`M${tail * w * 0.2 - tail * 4} ${h / 2 - 6}l${-tail * 40} 0`} stroke={c} strokeWidth={8} />
          <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={NAVY}>
            {tx}
          </text>
        </g>
      )}
      {burst > 0 &&
        [...Array(12)].map((_, i) => {
          const g = (i / 12) * Math.PI * 2,
            q = eo(cl((t - b) / 0.6)),
            R = w * 0.35 + q * w * 0.45;
          return <circle key={i} cx={Math.cos(g) * R} cy={Math.sin(g) * R * 0.6} r={(1 - q) * 12} fill={i % 2 ? c : SUN} stroke={INK} strokeWidth={2} />;
        })}
    </g>
  );
};

/** a paper card with a number on it (for 2 x 2 x 2 ...) */
export const Card: React.FC<{x: number; y: number; w: number; h: number; tx: string; s?: number; r?: number; c?: string; o?: number; sw?: number}> = ({x, y, w, h, tx, s = 0.7, r = 0, c = NAVY, o = 1, sw = 4}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}>
      <rect x={-w / 2 + 6} y={-h / 2 + 9} width={w} height={h} rx={w * 0.08} fill="#1d2b4f" opacity={0.18} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.08} fill="url(#pmCard)" stroke={INK} strokeWidth={sw} />
      <path d={`M${w / 2 - w * 0.28} ${-h / 2}L${w / 2} ${-h / 2 + w * 0.28}`} stroke="#e4dccb" strokeWidth={sw * 0.8} />
      <text textAnchor="middle" y={h * s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={h * s} fill={c}>
        {tx}
      </text>
    </g>
  );

/** a painted place in the world, at depth d, with its sky carried on above its top edge so that a camera can look up past it */
export const Far: React.FC<{id: string; v: View; d?: number; up: string; top: [string, string]; x?: number; y?: number; k?: number; children?: any; stars?: number; t?: number; bot?: string; fade?: number}> = ({
  id,
  v,
  d = 1,
  up,
  top,
  x = 0,
  y = 0,
  k = 1,
  children,
  stars = 0,
  t = 0,
  bot,
  fade = 170,
}) => (
  <Layer v={v} d={d}>
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <defs>
        {/* one picture wide and reflected, like the painting's own copies beside it, so the colours meet all along the edge */}
        <linearGradient id={'fa' + id} gradientUnits="userSpaceOnUse" x1={-96} x2={2016} y1={0} y2={0} spreadMethod="reflect">
          <stop offset="0" stopColor={top[0]} />
          <stop offset="1" stopColor={top[1]} />
        </linearGradient>
        <linearGradient id={'fb' + id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={up} stopOpacity="1" />
          <stop offset="1" stopColor={up} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={'fm' + id} gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={-54} y2={fade}>
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={'fk' + id} maskUnits="userSpaceOnUse" x={-3000} y={-60} width={8000} height={fade + 60}>
          <rect x={-3000} y={-60} width={8000} height={fade + 60} fill={`url(#fm${id})`} />
        </mask>
      </defs>
      <rect x={-3000} y={-9000} width={8000} height={8952} fill={`url(#fa${id})`} />
      <rect x={-3000} y={-9000} width={8000} height={8400} fill={`url(#fb${id})`} />
      {bot && <rect x={-3000} y={1100} width={8000} height={2000} fill={bot} />}
      {stars > 0 &&
        [...Array(90)].map((_, i) => (
          <circle key={i} cx={-1000 + rnd(i * 2.1) * 3900} cy={-6000 + rnd(i * 4.3) * 3800} r={2 + rnd(i * 7) * 4} fill="#ffffff" opacity={stars * (0.4 + 0.5 * Math.abs(sn(t, 2 + rnd(i) * 3, rnd(i * 5))))} />
        ))}
      <Pic id={id} x={-96} y={-54} w={2112} />
      <g transform="translate(-186 0) scale(-1 1)">
        <Pic id={id} x={-96} y={-54} w={2112} />
      </g>
      <g transform="translate(4026 0) scale(-1 1)">
        <Pic id={id} x={-96} y={-54} w={2112} />
      </g>
      {/* the sky above melts into the top of the painting */}
      <rect x={-3000} y={-60} width={8000} height={fade + 60} fill={`url(#fa${id})`} mask={`url(#fk${id})`} />
      {children}
    </g>
  </Layer>
);

/** a white sun awning over the terrace, which the paper tower goes through; rip = 0..1 */
export const Awning: React.FC<{t: number; y: number; x0: number; x1: number; rip: number; hole: number; hw: number}> = ({t, y, x0, x1, rip, hole, hw}) => {
  const W = x1 - x0,
    n = 9,
    sag = 26;
  const strip = (i: number) => {
    const a = x0 + (W * i) / n,
      b = a + W / n;
    const gone = rip > 0 && b > hole - hw && a < hole + hw;
    if (gone) return null;
    const flap = rip > 0 ? Math.exp(-Math.abs((a + b) / 2 - hole) / 300) * Math.sin(t * 20 + i) * 18 * cl(2 - rip) : 0;
    return (
      <path
        key={i}
        d={`M${a} ${y}H${b}L${b + 6} ${y + 70 + flap}Q${(a + b) / 2} ${y + 70 + sag + flap} ${a - 6} ${y + 70 + flap}Z`}
        fill={i % 2 ? '#ffffff' : CORAL}
        stroke={INK}
        strokeWidth={4}
      />
    );
  };
  return (
    <g strokeLinejoin="round">
      <rect x={x0 - 20} y={y - 24} width={W + 40} height={28} rx={8} fill="#c98a52" stroke={INK} strokeWidth={4} />
      <rect x={x0 - 30} y={y - 24} width={24} height={1200} fill="#c98a52" stroke={INK} strokeWidth={4} />
      <rect x={x1 + 6} y={y - 24} width={24} height={1200} fill="#c98a52" stroke={INK} strokeWidth={4} />
      {[...Array(n)].map((_, i) => strip(i))}
    </g>
  );
};

/** bits of paper or canvas that fly from a point */
export const Bits: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; c?: string[]; seed?: number; up?: number}> = ({t, a, x, y, n = 18, v = 700, c = ['#ffffff', CORAL], seed = 0, up = 0.5}) => {
  const d = t - a;
  if (d < 0 || d > 2.4) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = rnd(i + seed) * Math.PI * 2,
          sp = v * (0.4 + 0.6 * rnd(i * 3 + seed)),
          X = x + Math.cos(g) * sp * d * 0.8,
          Y = y + (Math.sin(g) - up) * sp * d * 0.6 + 600 * d * d;
        return <rect key={i} x={-14} y={-9} width={28} height={18 * Math.abs(Math.cos(d * 8 + i)) + 3} fill={c[i % c.length]} stroke={INK} strokeWidth={2} transform={`translate(${X} ${Y}) rotate(${d * 400 * (rnd(i * 5) - 0.5) + i * 30})`} opacity={cl((2.4 - d) * 2)} />;
      })}
    </g>
  );
};

/** speed lines going down the screen (we are going up) */
export const Rush: React.FC<{t: number; o: number; n?: number; seed?: number; c?: string}> = ({t, o, n = 22, seed = 0, c = '#ffffff'}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      {[...Array(n)].map((_, i) => {
        const q = (t * (1.6 + rnd(i + seed)) + rnd(i * 3 + seed)) % 1,
          h = 160 + rnd(i * 5) * 300;
        return <rect key={i} x={60 + rnd(i * 7 + seed) * 1800} y={-400 + q * 1900} width={5} height={h} rx={2.5} fill={c} opacity={0.6 * Math.sin(q * Math.PI)} />;
      })}
    </g>
  );

/** a little label on paper: a white rounded tag with a small coloured dot */
export const Note: React.FC<{t: number; a: number; b?: number; x: number; y: number; tx: string; s?: number; c?: string; dot?: string}> = ({t, a, b = 1e9, x, y, tx, s = 44, c = NAVY, dot = CORAL}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, ei)),
    w = tx.length * s * 0.58 + s * 1.6,
    h = s * 1.6;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.7) * 3}) scale(${p})`}>
      <rect x={-w / 2 + 5} y={-h / 2 + 7} width={w} height={h} rx={h / 2} fill="#1d2b4f" opacity={0.18} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#ffffff" stroke={INK} strokeWidth={4} />
      <circle cx={-w / 2 + h * 0.5} r={s * 0.22} fill={dot} />
      <text x={s * 0.3} y={s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {tx}
      </text>
    </g>
  );
};
/** a small, honest note in the corner */
export const Scale: React.FC<{t: number; a: number; b?: number; tx?: string; x?: number; y?: number; light?: boolean}> = ({t, a, b = 1e9, tx = 'not to scale', x = 170, y = 1010, light}) =>
  t < a || t > b ? null : (
    <g opacity={pr(t, a, a + 0.4) * (1 - pr(t, b - 0.3, b))}>
      <Txt x={x} y={y} s={30} c={light ? '#ffffff' : NAVY} o={0.85}>
        {tx}
      </Txt>
    </g>
  );
export {back, eo, ei, eio};

/** soft painted clouds hung in the sky at world positions, between heights y0 and y1 */
export const Puffs: React.FC<{t: number; y0: number; y1: number; n?: number; x0?: number; x1?: number; s?: number; seed?: number; o?: number}> = ({t, y0, y1, n = 10, x0 = -600, x1 = 2600, s = 1, seed = 0, o = 0.95}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const k = (0.6 + rnd(i * 3 + seed) * 0.8) * s,
        x = mix(x0, x1, rnd(i + seed)) + t * 12 * k,
        y = mix(y0, y1, (i + rnd(i * 7 + seed)) / n);
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
          <ellipse cx={10} cy={22} rx={210} ry={46} fill="#c9cdea" opacity={0.6} />
          <ellipse rx={200} ry={52} fill="#ffffff" />
          <ellipse cx={-80} cy={-34} rx={96} ry={68} fill="#ffffff" />
          <ellipse cx={30} cy={-62} rx={118} ry={86} fill="#ffffff" />
          <ellipse cx={130} cy={-20} rx={84} ry={52} fill="#ffffff" />
          <ellipse cx={0} cy={26} rx={190} ry={22} fill="#e6e8f6" />
          <ellipse cx={-30} cy={-80} rx={60} ry={30} fill="#fffdf2" />
        </g>
      );
    })}
  </g>
);
