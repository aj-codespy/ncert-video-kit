// The cast and props of "Why Doesn't the Moon Fall Down?". Tanvi is painted (pictures.json); the ball, the Moon, the Earth and every prop are drawn here so they can act.
import React from 'react';
import {ASIA, Face, Glow, fontFamily, INDIA, LANKA, PIECES, Place, Txt, back, blink, cl, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INK = '#13204a'; // the navy outline used on everything drawn in code
export const COBALT = '#2f6bff',
  CORAL = '#ff6f61',
  LEMON = '#ffe14d',
  AQUA = '#3fe0d0',
  RED = '#d7263d';

const skin = {skin: '#d4875a', brow: '#1d1420', lips: '#8a2f35'};
const PEOPLE = {
  run: {face: [742, 150, 21], ...skin, size: 0.8},
  leap: {face: [352, 221, 27], ...skin, size: 0.92},
  release: {face: [868, 194, 29], ...skin, size: 0.98, tilt: 6},
  stand: {face: [281, 141, 30], ...skin, size: 1},
  watch: {face: [349, 160, 30], ...skin, size: 1},
  eat: {face: [377, 205, 40], ...skin, size: 1.32, mouth: false},
  float: {face: [948, 122, 29], ...skin, size: 0.98, tilt: -8},
  step: {face: [409, 165, 32], ...skin, size: 1.05},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'stand');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** where the ball sits in a hand, in each pose's own pixels */
export const HAND: Partial<Record<Pose, P>> = {run: [150, 505], leap: [62, 120], release: [905, 630]};

/** Tanvi with life in her: she breathes, sways and blinks. bob lifts her (for runs and hops) */
export const Tanvi: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; shadow?: number; seed?: number}> = ({
  t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, o = 1, shadow = 0.28, seed = 0.4,
}) => (
  <g>
    {shadow > 0 && <ellipse cx={x + gh * 0.05} cy={y} rx={gh * 0.24} ry={gh * 0.03} fill="#1b2a6b" opacity={shadow} />}
    <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} a={a + sn(t, 3.1, seed) * 0.8} flip={flip} o={o} seed={seed} />
  </g>
);

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="pBall" cx=".34" cy=".3" r=".8">
      <stop offset="0" stopColor="#ff8d7a" />
      <stop offset=".45" stopColor="#e0283c" />
      <stop offset="1" stopColor="#7c0d22" />
    </radialGradient>
    <radialGradient id="pMoon" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".55" stopColor="#e6ecf7" />
      <stop offset="1" stopColor="#a7b3cf" />
    </radialGradient>
    <radialGradient id="pSea" cx=".38" cy=".32" r=".8">
      <stop offset="0" stopColor="#7fd4ff" />
      <stop offset=".5" stopColor="#2a8fe8" />
      <stop offset="1" stopColor="#1546a8" />
    </radialGradient>
    <radialGradient id="pShade" cx=".3" cy=".25" r="1">
      <stop offset=".55" stopColor="#0b1a5c" stopOpacity="0" />
      <stop offset="1" stopColor="#0b1a5c" stopOpacity=".45" />
    </radialGradient>
    <linearGradient id="pLand" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#9be26a" />
      <stop offset=".6" stopColor="#4fb04a" />
      <stop offset="1" stopColor="#c9b36a" />
    </linearGradient>
    <linearGradient id="pSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#bfcbe0" />
      <stop offset=".6" stopColor="#8d9bb8" />
      <stop offset="1" stopColor="#d8e0ee" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fff1c9" />
      <stop offset=".5" stopColor="#f0c97a" />
      <stop offset="1" stopColor="#c48a3a" />
    </linearGradient>
    <linearGradient id="pCoral" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffb0a0" />
      <stop offset=".4" stopColor="#ff6f61" />
      <stop offset="1" stopColor="#c23a3a" />
    </linearGradient>
    <linearGradient id="pCobalt" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7aa8ff" />
      <stop offset=".45" stopColor="#2f6bff" />
      <stop offset="1" stopColor="#1736a8" />
    </linearGradient>
    <linearGradient id="pLemon" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff7b0" />
      <stop offset=".5" stopColor="#ffe14d" />
      <stop offset="1" stopColor="#e0a400" />
    </linearGradient>
    <linearGradient id="pAqua" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c4fff7" />
      <stop offset=".5" stopColor="#3fe0d0" />
      <stop offset="1" stopColor="#14998f" />
    </linearGradient>
    <radialGradient id="pApple" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ff9d84" />
      <stop offset=".5" stopColor="#e8322f" />
      <stop offset="1" stopColor="#8e1420" />
    </radialGradient>
    <linearGradient id="pSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#2a62f0" />
      <stop offset=".6" stopColor="#4f97ff" />
      <stop offset="1" stopColor="#8fd2ff" />
    </linearGradient>
    <linearGradient id="pSpaceLift" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5f9bff" />
      <stop offset="1" stopColor="#b8e6ff" />
    </linearGradient>
    <linearGradient id="pRock" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#f2d9b8" />
      <stop offset=".45" stopColor="#c99b78" />
      <stop offset="1" stopColor="#8a6a80" />
    </linearGradient>
  </defs>
);

/* ---- the ball: a red cricket ball with a white seam and a determined little face ---- */
export type BallMood = 'grit' | 'happy' | 'shock' | 'calm' | 'wink' | 'sleep' | 'dizzy';
export const CBall: React.FC<{t: number; x: number; y: number; r?: number; spin?: number; mood?: BallMood; look?: number; lookY?: number; o?: number; trail?: number; dir?: number; wave?: number; squash?: number; seed?: number}> = ({
  t, x, y, r = 40, spin = 0, mood = 'grit', look = 0.6, lookY = 0, o = 1, trail = 0, dir = 0, wave = 0, squash = 0, seed = 1,
}) => {
  if (o <= 0 || r <= 0.5) return null;
  const s = r / 40,
    sh = blink(t, seed) > 0.5 && mood !== 'shock',
    e = mood === 'shock' ? 1.3 : 1;
  const eyes = (d: number) => {
    if (mood === 'sleep' || mood === 'happy' || (mood === 'wink' && d > 0) || sh)
      return <path key={d} d={`M${d - 7} -3q7 ${mood === 'happy' || mood === 'wink' ? -8 : 6} 14 0`} stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
    if (mood === 'dizzy') return <path key={d} d={`M${d - 6} -9l12 12M${d + 6} -9l-12 12`} stroke={INK} strokeWidth={3.4} strokeLinecap="round" />;
    return (
      <g key={d}>
        <ellipse cx={d} cy={-3} rx={7.5 * e} ry={9 * e} fill="#fff" stroke={INK} strokeWidth={2} />
        <circle cx={d + look * 3} cy={-2 + lookY * 3} r={4.2} fill={INK} />
        <circle cx={d + look * 3 - 1.5} cy={-3.6 + lookY * 3} r={1.4} fill="#fff" />
      </g>
    );
  };
  return (
    <g opacity={o}>
      {trail > 0 && (
        <g transform={`translate(${x} ${y}) rotate(${dir})`}>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={-r * (1.2 + trail * 4.5)} y={(i - 1) * r * 0.55 - r * 0.08} width={r * trail * 4.2 * (1 - i * 0.1 + (i === 1 ? 0.25 : 0))} height={r * 0.16} rx={r * 0.08} fill="#fff" opacity={0.75 - Math.abs(i - 1) * 0.25} />
          ))}
          <path d={`M${-r * 0.9} ${-r * 0.95}Q${-r * (1.6 + trail * 3)} 0 ${-r * 0.9} ${r * 0.95}`} fill="#ffd6cf" opacity={0.45 * cl(trail * 2)} />
        </g>
      )}
      <g transform={`translate(${x} ${y}) scale(${s * (1 + squash)} ${s * (1 - squash)})`}>
        <circle r={40} fill="url(#pBall)" stroke={INK} strokeWidth={3.4} />
        <g transform={`rotate(${spin})`}>
          <clipPath id={`bc${seed}`}>
            <circle r={39} />
          </clipPath>
          <g clipPath={`url(#bc${seed})`}>
            <path d="M-46 -6Q0 22 46 -6" stroke="#fff6ea" strokeWidth={5} fill="none" />
            <path d="M-46 4Q0 32 46 4" stroke="#fff6ea" strokeWidth={2.4} fill="none" strokeDasharray="3 4" opacity={0.85} />
            <path d="M-46 -16Q0 12 46 -16" stroke="#fff6ea" strokeWidth={2.4} fill="none" strokeDasharray="3 4" opacity={0.85} />
          </g>
        </g>
        <ellipse cx={-14} cy={-22} rx={12} ry={6} fill="#fff" opacity=".7" transform="rotate(-28 -14 -22)" />
        {[-12, 12].map(eyes)}
        {mood !== 'sleep' && mood !== 'dizzy' && <path d={`M${-19} ${-17}L-6 ${mood === 'grit' ? -12 : -15}M19 -17L6 ${mood === 'grit' ? -12 : -15}`} stroke={INK} strokeWidth={3.6} strokeLinecap="round" />}
        {mood === 'shock' ? (
          <ellipse cy={18} rx={6} ry={8} fill="#5a0b1c" stroke={INK} strokeWidth={2} />
        ) : mood === 'grit' ? (
          <g>
            <rect x={-11} y={11} width={22} height={9} rx={3} fill="#fff" stroke={INK} strokeWidth={2.4} />
            <path d="M-11 15.5H11M-4 11V20M4 11V20" stroke={INK} strokeWidth={1.4} />
          </g>
        ) : mood === 'sleep' ? (
          <ellipse cy={16} rx={4} ry={3} fill="#5a0b1c" />
        ) : (
          <path d="M-10 12Q0 23 10 12" stroke={INK} strokeWidth={3.4} fill={mood === 'happy' ? '#5a0b1c' : 'none'} strokeLinecap="round" />
        )}
        {wave > 0 && (
          <g transform={`translate(34 -14) rotate(${-40 + sn(t, 0.35) * 25 * wave})`}>
            <path d="M0 0L26 -26" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <circle cx={28} cy={-28} r={8} fill="#fff" stroke={INK} strokeWidth={2.6} />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---- the Moon: serene, silver, with craters ---- */
export const MoonC: React.FC<{t: number; x: number; y: number; r: number; mood?: 'serene' | 'whistle' | 'calm' | 'shock' | 'wink' | 'smile'; look?: number; o?: number; a?: number}> = ({t, x, y, r, mood = 'serene', look = 0, o = 1, a = 0}) => {
  if (o <= 0) return null;
  const k = r / 100,
    shut = mood === 'serene' || mood === 'whistle';
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}>
      <circle r={150} fill="#fff" opacity={0.12} />
      <circle r={118} fill="#fff" opacity={0.18} />
      <circle r={100} fill="url(#pMoon)" stroke="#5d6a96" strokeWidth={4} />
      {[[-46, -44, 18], [40, -52, 12], [52, 30, 22], [-20, 48, 14], [-62, 16, 9], [12, -12, 7], [70, -8, 8]].map(([cx, cy, cr], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={cr} fill="#c3cbe0" />
          <path d={`M${cx - cr * 0.8} ${cy - cr * 0.3}A${cr} ${cr} 0 0 1 ${cx + cr * 0.6} ${cy - cr * 0.75}`} stroke="#8e9abb" strokeWidth={3} fill="none" />
        </g>
      ))}
      <path d="M100 0A100 100 0 0 1 -60 80A90 100 0 0 0 100 0Z" fill="#8a97c4" opacity=".35" />
      <ellipse cx={-38} cy={-56} rx={28} ry={12} fill="#fff" opacity=".7" transform="rotate(-30 -38 -56)" />
      <g transform="translate(0 6)">
        {mood === 'serene' || mood === 'whistle' || mood === 'wink' ? (
          [-1, 1].map((d) =>
            mood === 'wink' && d < 0 ? (
              <g key={d}>
                <ellipse cx={d * 34} cy={-6} rx={12} ry={14} fill="#fff" stroke={INK} strokeWidth={3} />
                <circle cx={d * 34 + look * 4} cy={-4} r={6} fill={INK} />
              </g>
            ) : (
              <path key={d} d={`M${d * 34 - 14} -6q14 10 28 0`} stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
            ),
          )
        ) : (
          [-1, 1].map((d) => (
            <g key={d}>
              <ellipse cx={d * 34} cy={-6} rx={mood === 'shock' ? 15 : 12} ry={mood === 'shock' ? 18 : 14} fill="#fff" stroke={INK} strokeWidth={3} />
              {blink(t, 2) > 0.5 ? <path d={`M${d * 34 - 12} -6h24`} stroke={INK} strokeWidth={4} /> : <circle cx={d * 34 + look * 5} cy={-4} r={6.5} fill={INK} />}
            </g>
          ))
        )}
        {[-1, 1].map((d) => (
          <ellipse key={'c' + d} cx={d * 52} cy={18} rx={13} ry={7} fill="#ff9fb0" opacity=".55" />
        ))}
        {[-1, 1].map((d) => (
          <path key={'b' + d} d={`M${d * 22} -30Q${d * 34} ${shut ? -36 : -40} ${d * 48} -30`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        ))}
        {mood === 'whistle' ? (
          <ellipse cx={4} cy={30} rx={7 + sn(t, 0.5) * 1.2} ry={8} fill="#5a3050" stroke={INK} strokeWidth={3} />
        ) : mood === 'shock' ? (
          <ellipse cy={32} rx={10} ry={13} fill="#5a3050" stroke={INK} strokeWidth={3} />
        ) : (
          <path d={`M-18 24Q0 ${mood === 'smile' || mood === 'wink' ? 42 : 36} 18 24`} stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        )}
      </g>
      {shut && <ellipse cx={0} cy={0} rx={100} ry={100} fill="none" stroke="#fff" strokeWidth={3} opacity={0.3 + 0.1 * sn(t, 2)} />}
    </g>
  );
};
/** music notes drifting from a whistling mouth */
export const Notes: React.FC<{t: number; x: number; y: number; s?: number; o?: number}> = ({t, x, y, s = 1, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.6 + i / 3) % 1;
      return (
        <g key={i} transform={`translate(${x + q * 140 * s + sn(t, 1.3, i * 0.3) * 12} ${y - q * 120 * s}) scale(${s * (0.7 + 0.3 * Math.sin(q * Math.PI))}) rotate(${sn(t, 1, i * 0.2) * 12})`} opacity={Math.sin(q * Math.PI)}>
          <ellipse cx={0} cy={0} rx={11} ry={8} fill="#fff" stroke={INK} strokeWidth={2.4} transform="rotate(-20)" />
          <path d="M9 -3V-40" stroke={INK} strokeWidth={4} />
          {i % 2 ? <path d="M9 -40q14 6 12 20" stroke={INK} strokeWidth={4} fill="none" /> : null}
        </g>
      );
    })}
  </g>
);

/* ---- the Earth: true coasts (Natural Earth) projected on a sphere ---- */
type LL = [number, number][];
const parse = (d: string, f: (x: number, y: number) => [number, number]): LL[] =>
  d
    .replace(/Z/g, '')
    .split('M')
    .filter((s) => s.trim())
    .map((s) =>
      s
        .split('L')
        .map((q) => q.trim().split(/[\s,]+/).map(Number))
        .filter((q) => q.length >= 2 && !isNaN(q[0]))
        .map(([x, y]) => f(x, y)),
    );
const grid = (x: number, y: number): [number, number] => [x / 18.4101 + 60, 40 - y / 20];
const piece = (lon: number, lat: number, sx: number, sy: number, ox: number, oy: number) => (x: number, y: number): [number, number] => [lon + (x - ox) / sx, lat - (y - oy) / sy];
const LANDS: LL[] = [
  ...parse(ASIA, grid),
  ...parse(LANKA, grid),
  ...parse(PIECES.africa, piece(17, 1, 5.75, 5.9, -5.5, 4)),
  ...parse(PIECES.madagascar, piece(46.8, -19, 5.75, 5.9, 0, -1)),
  ...parse(PIECES.australia, piece(133.5, -25, 5.3, 7.0, -4.5, 15.5)),
  // northern Asia, simplified: the ASIA outline stops at 58 N
  [[40, 55], [60, 55], [80, 54], [100, 53], [120, 53], [135, 54], [142, 56], [160, 60], [178, 66], [170, 70], [150, 71], [130, 72], [113, 74], [100, 77], [85, 74], [70, 73], [60, 69], [45, 68], [38, 66], [32, 60]],
];
const INDIA_LL: LL[] = parse(INDIA, grid);
const ortho = (lon: number, lat: number, lon0: number, lat0: number, R: number): [number, number, number] => {
  const r = Math.PI / 180,
    f = lat * r,
    f0 = lat0 * r,
    d = (lon - lon0) * r;
  const x = R * Math.cos(f) * Math.sin(d),
    y = -R * (Math.cos(f0) * Math.sin(f) - Math.sin(f0) * Math.cos(f) * Math.cos(d)),
    c = Math.sin(f0) * Math.sin(f) + Math.cos(f0) * Math.cos(f) * Math.cos(d);
  if (c >= 0) return [x, y, c];
  const l = Math.hypot(x, y) || 1;
  return [(x / l) * R, (y / l) * R, c];
};
const shape = (ll: LL, lon0: number, lat0: number, R: number) => {
  let vis = false,
    prev: number | null = null;
  const pts: string[] = [];
  for (const [lo, la] of ll) {
    const p = ortho(lo, la, lon0, lat0, R);
    if (p[2] > 0) {
      vis = true;
      prev = null;
      pts.push(`${p[0].toFixed(1)} ${p[1].toFixed(1)}`);
      continue;
    }
    // behind the Earth: walk along the rim instead of cutting across it
    const g = Math.atan2(p[1], p[0]);
    if (prev !== null) {
      let d = g - prev;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      const n = Math.floor(Math.abs(d) / 0.12);
      for (let k = 1; k <= n; k++) {
        const q = prev + (d * k) / (n + 1);
        pts.push(`${(Math.cos(q) * R).toFixed(1)} ${(Math.sin(q) * R).toFixed(1)}`);
      }
    }
    prev = g;
    pts.push(`${(Math.cos(g) * R).toFixed(1)} ${(Math.sin(g) * R).toFixed(1)}`);
  }
  return vis ? 'M' + pts.join('L') + 'Z' : '';
};
/** the Earth. lon = which longitude faces us (it turns with time if spin is set); face = an optional mood */
export const Earth: React.FC<{t: number; x: number; y: number; r: number; lon?: number; lat?: number; spin?: number; t0?: number; o?: number; india?: boolean; detail?: boolean; id?: string}> = ({
  t, x, y, r, lon = 82, lat = 14, spin = 0, t0 = 0, o = 1, india = true, detail = true, id = 'e',
}) => {
  if (o <= 0 || r <= 0) return null;
  const l0 = lon + (t - t0) * spin;
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <circle r={r * 1.12} fill="#9fe0ff" opacity={0.22} />
      <circle r={r * 1.05} fill="#c9f0ff" opacity={0.35} />
      <clipPath id={'ec' + id}>
        <circle r={r} />
      </clipPath>
      <circle r={r} fill="url(#pSea)" />
      <g clipPath={`url(#ec${id})`}>
        {detail && (
          <g fill="url(#pLand)" stroke="none">
            {LANDS.map((ll, i) => {
              const d = shape(ll, l0, lat, r);
              return d ? <path key={i} d={d} /> : null;
            })}
            {india &&
              INDIA_LL.map((ll, i) => {
                const d = shape(ll, l0, lat, r);
                return d ? <path key={'in' + i} d={d} fill="none" stroke="#fff3b0" strokeWidth={Math.max(1, r * 0.006)} opacity={0.8} /> : null;
              })}
          </g>
        )}
        {/* clouds that drift a little faster than the land */}
        {[...Array(detail ? 9 : 4)].map((_, i) => {
          const g = rnd(i * 3.3) * 360 + t * (spin * 1.3 + 2),
            la = (rnd(i * 7.1) - 0.5) * 120,
            p = ortho(g, la, 0, lat, r);
          if (p[2] < 0.1) return null;
          return <ellipse key={i} cx={p[0]} cy={p[1]} rx={r * (0.16 + rnd(i) * 0.12) * (0.4 + 0.6 * p[2])} ry={r * 0.04} fill="#fff" opacity={0.75 * p[2]} transform={`rotate(${-8 + rnd(i * 2) * 16} ${p[0]} ${p[1]})`} />;
        })}
        <circle r={r} fill="url(#pShade)" />
      </g>
      <circle r={r} fill="none" stroke="#e8fbff" strokeWidth={Math.max(1.5, r * 0.02)} opacity={0.8} />
      <circle r={r} fill="none" stroke={INK} strokeWidth={Math.max(1.5, r * 0.008)} opacity={0.6} />
      <ellipse cx={-r * 0.42} cy={-r * 0.5} rx={r * 0.26} ry={r * 0.12} fill="#fff" opacity=".28" transform={`rotate(-35 ${-r * 0.42} ${-r * 0.5})`} />
    </g>
  );
};

/* ---- bright space: the painted nebula, washed with cobalt daylight ---- */
export const Space: React.FC<{t: number; v: View; d?: number; id?: 'earthspace' | 'moonland'}> = ({t, v, d = 0.3, id = 'earthspace'}) => (
  <g>
    <Place id={id} v={v} d={d} />
    <rect width={1920} height={1080} fill="url(#pSky)" opacity={id === 'moonland' ? 0.62 : 0.8} style={{mixBlendMode: 'screen'}} />
    <rect width={1920} height={1080} fill="url(#pSpaceLift)" opacity={id === 'moonland' ? 0.25 : 0.34} />
    {[...Array(26)].map((_, i) => {
      const x = rnd(i * 4.1) * 1920,
        y = rnd(i * 2.7) * (id === 'moonland' ? 700 : 1080);
      return <path key={i} d={`M${x} ${y - 9}L${x + 2} ${y - 2}L${x + 9} ${y}L${x + 2} ${y + 2}L${x} ${y + 9}L${x - 2} ${y + 2}L${x - 9} ${y}L${x - 2} ${y - 2}Z`} fill="#fff" opacity={0.35 + 0.5 * Math.abs(sn(t, 2 + rnd(i) * 3, rnd(i * 9)))} transform={`translate(${x} ${y}) scale(${0.6 + rnd(i * 5)}) translate(${-x} ${-y})`} />;
    })}
  </g>
);

/* ---- a measuring rod, striped every metre. h = its length on screen; face + arms when it acts ---- */
export const Rod: React.FC<{t: number; x: number; y: number; h: number; w?: number; n?: number; label?: string; mood?: BallMood | null; arm?: number; armL?: number; o?: number; c?: string; side?: number; a?: number}> = ({
  t, x, y, h, w = 34, n = 5, label = '5 m', mood = null, arm = -1, armL = -1, o = 1, c = '#ff6f61', side = 1, a = 0,
}) => {
  if (o <= 0 || h <= 1) return null;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
      <rect x={-w / 2 + 6} y={-h + 6} width={w} height={h} rx={w * 0.3} fill="#0b1a5c" opacity={0.18} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.3} fill="#fff" stroke={INK} strokeWidth={3.5} />
      {[...Array(n)].map((_, i) =>
        i % 2 === 0 ? <rect key={i} x={-w / 2 + 2} y={-h + (i * h) / n} width={w - 4} height={h / n} fill={c} /> : null,
      )}
      <rect x={-w / 2 + 4} y={-h + 4} width={w * 0.22} height={h - 8} rx={w * 0.1} fill="#fff" opacity={0.45} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.3} fill="none" stroke={INK} strokeWidth={3.5} />
      <rect x={-w * 0.8} y={-h - 6} width={w * 1.6} height={10} rx={5} fill="url(#pSteel)" stroke={INK} strokeWidth={3} />
      <rect x={-w * 0.8} y={-4} width={w * 1.6} height={10} rx={5} fill="url(#pSteel)" stroke={INK} strokeWidth={3} />
      {label && (
        <g transform={`translate(${side * (w / 2 + 16)} ${-h / 2})`}>
          <rect x={side > 0 ? 0 : -118} y={-34} width={118} height={68} rx={20} fill="#fff" stroke={INK} strokeWidth={4} />
          <Txt x={side > 0 ? 59 : -59} y={15} s={44} c={INK}>
            {label}
          </Txt>
        </g>
      )}
      {mood && (
        <g transform={`translate(0 ${-h * 0.78})`}>
          {arm >= 0 && (
            <path d={`M${w / 2} 30Q${w / 2 + 40} ${30 - 40 * arm} ${w / 2 + 70} ${50 - 90 * arm}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
          )}
          {armL >= 0 && (
            <path d={`M${-w / 2} 30Q${-w / 2 - 40} ${30 - 40 * armL} ${-w / 2 - 70} ${50 - 90 * armL}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
          )}
          <circle r={w * 1.05} fill="#fff" stroke={INK} strokeWidth={3.5} />
          <g transform={`scale(${w / 40})`}>
            <Face t={t} r={44} mood={(mood === 'happy' ? 'laugh' : mood === 'shock' ? 'shock' : mood === 'wink' ? 'sly' : 'happy2') as Mood} skin="#ffffff" ink={INK} seed={rnd(x)} />
          </g>
        </g>
      )}
    </g>
  );
};

/* ---- three stumps and two bails. hit = 0..1 how far the explosion has gone ---- */
export const Stumps: React.FC<{t: number; x: number; y: number; s?: number; hit?: number; face?: Mood | null; lx?: number; shake?: number}> = ({t, x, y, s = 1, hit = 0, face = null, lx = 0, shake = 0}) => {
  const j = shake * Math.sin(t * 50) * 3;
  return (
    <g transform={`translate(${x + j} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cx={26} cy={2} rx={120} ry={14} fill="#1b4a2a" opacity={0.28} />
      {[-46, 0, 46].map((d, i) => {
        const fly = hit > 0 ? hit : 0,
          dir = i - 1,
          rot = fly * (dir * 70 + (i === 1 ? -40 : 0)),
          tx = fly * dir * 140 + fly * (i === 1 ? -40 : 0),
          ty = -fly * (i === 1 ? 260 : 160) + fly * fly * 180;
        return (
          <g key={i} transform={`translate(${d + tx} ${ty}) rotate(${rot} 0 -100)`}>
            <rect x={-11} y={-250} width={22} height={250} rx={8} fill="url(#pWood)" stroke={INK} strokeWidth={4} />
            <rect x={-6} y={-244} width={5} height={236} rx={2.5} fill="#fff" opacity={0.6} />
            <path d="M-11 -8L0 14L11 -8Z" fill="#c48a3a" stroke={INK} strokeWidth={3} />
            {i === 1 && face && (
              <g transform="translate(0 -168)">
                <Face t={t} r={60} mood={face} lx={lx} skin="#f0c97a" ink={INK} seed={4} gap={0.2} />
              </g>
            )}
          </g>
        );
      })}
      {[-23, 23].map((d, i) => {
        const q = hit,
          g = (t * 3 + i * Math.PI) * (hit > 0 ? 1 : 0),
          ox = hit > 0 ? Math.cos(g) * 120 * cl(q * 2) + (i ? 60 : -60) * q : 0,
          oy = hit > 0 ? -q * 300 + Math.sin(g) * 40 * cl(q * 2) : 0;
        return (
          <g key={'b' + i} transform={`translate(${d + ox} ${-256 + oy}) rotate(${hit > 0 ? (t * 400 + i * 90) % 360 : 0})`}>
            <rect x={-26} y={-7} width={52} height={14} rx={7} fill="url(#pWood)" stroke={INK} strokeWidth={3.5} />
          </g>
        );
      })}
    </g>
  );
};

/* ---- a big round stopwatch: q = fraction of the dial, label in the middle ---- */
export const Watch: React.FC<{t: number; x: number; y: number; r?: number; q: number; label?: string; c?: string; a?: number}> = ({t, x, y, r = 110, q, label, c = CORAL, a = 0}) => {
  const g = q * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.1) * 2})`} strokeLinejoin="round">
      <ellipse cx={10} cy={r + 22} rx={r * 0.8} ry={r * 0.1} fill="#0b1a5c" opacity={0.18} />
      <rect x={-r * 0.16} y={-r * 1.28} width={r * 0.32} height={r * 0.26} rx={r * 0.06} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-r * 1.34} r={r * 0.13} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
      <circle r={r * 1.08} fill="url(#pCoral)" stroke={INK} strokeWidth={5} />
      <circle r={r * 0.92} fill="#fff" stroke={INK} strokeWidth={3} />
      <path d={`M0 0L0 ${-r * 0.88}A${r * 0.88} ${r * 0.88} 0 ${q % 1 > 0.5 ? 1 : 0} 1 ${Math.sin(g) * r * 0.88} ${-Math.cos(g) * r * 0.88}Z`} fill={LEMON} opacity={q >= 1 ? 0 : 0.85} />
      {q >= 1 && <circle r={r * 0.88} fill={LEMON} opacity={0.85} />}
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-3} y={-r * 0.9} width={6} height={i % 3 ? r * 0.1 : r * 0.18} rx={3} fill={INK} transform={`rotate(${i * 30})`} />
      ))}
      <rect x={-5} y={-r * 0.8} width={10} height={r * 0.88} rx={5} fill={c} stroke={INK} strokeWidth={2.5} transform={`rotate(${q * 360})`} />
      <circle r={r * 0.09} fill={INK} />
      {label && (
        <Txt x={0} y={r * 0.5} s={r * 0.32} c={INK}>
          {label}
        </Txt>
      )}
      <ellipse cx={-r * 0.4} cy={-r * 0.55} rx={r * 0.28} ry={r * 0.1} fill="#fff" opacity={0.5} transform={`rotate(-35 ${-r * 0.4} ${-r * 0.55})`} />
    </g>
  );
};

/* ---- a dial gauge for the pull: q = 0..1 along the dial ---- */
export const Gauge: React.FC<{t: number; x: number; y: number; r?: number; q: number; label?: string; marks?: string[]}> = ({t, x, y, r = 120, q, label = 'PULL', marks = []}) => {
  const g = -120 + 240 * cl(q, 0, 1.05) + Math.sin(t * 30) * 0.8;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <circle r={r * 1.1} fill="url(#pSteel)" stroke={INK} strokeWidth={5} />
      <circle r={r * 0.94} fill="#fffdf3" stroke={INK} strokeWidth={3} />
      {[...Array(13)].map((_, i) => (
        <rect key={i} x={-3} y={-r * 0.9} width={6} height={i % 3 ? r * 0.1 : r * 0.18} rx={3} fill={INK} transform={`rotate(${-120 + i * 20})`} />
      ))}
      <path d={`M${Math.sin((60 * Math.PI) / 180) * r * 0.78} ${-Math.cos((60 * Math.PI) / 180) * r * 0.78}A${r * 0.78} ${r * 0.78} 0 0 1 ${Math.sin((120 * Math.PI) / 180) * r * 0.78} ${-Math.cos((120 * Math.PI) / 180) * r * 0.78}`} stroke={CORAL} strokeWidth={r * 0.08} fill="none" />
      {marks.map((m, i) => {
        const a = ((-120 + (240 * i) / Math.max(1, marks.length - 1)) * Math.PI) / 180;
        return (
          <Txt key={i} x={Math.sin(a) * r * 0.58} y={-Math.cos(a) * r * 0.58 + r * 0.08} s={r * 0.2} c={INK}>
            {m}
          </Txt>
        );
      })}
      <g transform={`rotate(${g})`}>
        <path d={`M-${r * 0.06} 0L0 ${-r * 0.82}L${r * 0.06} 0Z`} fill={RED} stroke={INK} strokeWidth={2.5} />
      </g>
      <circle r={r * 0.1} fill={INK} />
      <Txt x={0} y={r * 0.55} s={r * 0.2} c={INK}>
        {label}
      </Txt>
    </g>
  );
};

/* ---- a heavy cushion: a mass with a face ---- */
export const Cushion: React.FC<{t: number; x: number; y: number; w?: number; c?: string; mood?: Mood; lx?: number; label?: string; squash?: number; seed?: number}> = ({t, x, y, w = 200, c = 'url(#pCobalt)', mood = 'calm', lx = 0, label, squash = 0, seed = 1}) => {
  const h = w * 0.62,
    b = 1 + sn(t, 2.4, seed) * 0.015;
  return (
    <g transform={`translate(${x} ${y}) scale(${b * (1 + squash)} ${(2 - b) * (1 - squash)})`} strokeLinejoin="round">
      <ellipse cx={w * 0.05} cy={h * 0.55} rx={w * 0.5} ry={h * 0.08} fill="#0b1a5c" opacity={0.22} />
      <path d={`M${-w / 2} ${-h / 2}Q0 ${-h * 0.36} ${w / 2} ${-h / 2}Q${w * 0.42} 0 ${w / 2} ${h / 2}Q0 ${h * 0.36} ${-w / 2} ${h / 2}Q${-w * 0.42} 0 ${-w / 2} ${-h / 2}Z`} fill={c} stroke={INK} strokeWidth={w * 0.022} />
      {[-1, 1].map((d) => [-1, 1].map((e) => <circle key={`${d}${e}`} cx={(d * w) / 2} cy={(e * h) / 2} r={w * 0.035} fill={LEMON} stroke={INK} strokeWidth={w * 0.012} />))}
      <path d={`M${-w * 0.36} ${-h * 0.3}Q0 ${-h * 0.22} ${w * 0.3} ${-h * 0.32}`} stroke="#fff" strokeWidth={w * 0.04} fill="none" strokeLinecap="round" opacity={0.5} />
      <circle cx={0} cy={h * 0.02} r={w * 0.03} fill={INK} opacity={0.5} />
      <g transform={`translate(0 ${-h * 0.02})`}>
        <Face t={t} r={w * 0.42} mood={mood} lx={lx} skin="#5d8cff" ink={INK} seed={seed} gap={0.3} />
      </g>
      {label && (
        <g transform={`translate(0 ${-h * 0.72})`}>
          <rect x={-w * 0.22} y={-w * 0.11} width={w * 0.44} height={w * 0.22} rx={w * 0.08} fill="#fff" stroke={INK} strokeWidth={w * 0.015} />
          <Txt x={0} y={w * 0.065} s={w * 0.16} c={INK}>
            {label}
          </Txt>
        </g>
      )}
    </g>
  );
};

/** a spring of pull between two points: k = strength (thick and bright when strong) */
export const Pull: React.FC<{t: number; a: P; b: P; k: number; n?: number; o?: number}> = ({t, a, b, k, n = 14, o = 1}) => {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    L = Math.hypot(dx, dy) || 1,
    nx = -dy / L,
    ny = dx / L,
    amp = 10 + 30 * k + sn(t, 0.25) * 2 * k;
  const d =
    'M' +
    [...Array(n * 2 + 1)]
      .map((_, i) => {
        const q = i / (n * 2),
          m = i === 0 || i === n * 2 ? 0 : i % 2 ? amp : -amp;
        return `${a[0] + dx * q + nx * m} ${a[1] + dy * q + ny * m}`;
      })
      .join('L');
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={o}>
      <path d={d} stroke={INK} strokeWidth={6 + 10 * k} />
      <path d={d} stroke={mixc('#9fd8ff', LEMON, cl(k))} strokeWidth={2 + 7 * k} />
      <path d={d} stroke="#fff" strokeWidth={1 + 2 * k} opacity={0.7} />
    </g>
  );
};

/* ---- scissors that try to cut the string that is not there ---- */
export const Scissors: React.FC<{x: number; y: number; s?: number; open: number; a?: number}> = ({x, y, s = 1, open, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <g key={d} transform={`rotate(${d * open * 18})`}>
        <path d={`M0 0L140 ${d * -8}Q150 ${d * -2} 140 ${d * 6}L0 ${d * 10}Z`} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
        <path d={`M0 ${d * 4}L-40 ${d * 22}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <circle cx={-70} cy={d * 34} r={28} fill="none" stroke={INK} strokeWidth={18} />
        <circle cx={-70} cy={d * 34} r={28} fill="none" stroke={d > 0 ? CORAL : AQUA} strokeWidth={11} />
      </g>
    ))}
    <circle r={8} fill={LEMON} stroke={INK} strokeWidth={3} />
  </g>
);

/* ---- an aeroplane, side-on, flying right; faces at the windows ---- */
export const Plane: React.FC<{t: number; x: number; y: number; s?: number; look?: number}> = ({t, x, y, s = 1, look = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 1.4) * 4}) scale(${s})`} strokeLinejoin="round">
    <path d="M-60 -4L-120 -90H-80L10 -4Z" fill="url(#pCoral)" stroke={INK} strokeWidth={4} />
    <path d="M-230 -20Q-240 -46 -200 -46H160Q230 -46 250 -10Q230 22 160 22H-200Q-236 20 -230 -20Z" fill="url(#pSteel)" stroke={INK} strokeWidth={5} />
    <path d="M-250 -30L-280 -120H-238L-190 -30Z" fill="url(#pCobalt)" stroke={INK} strokeWidth={4} />
    <path d="M180 -36Q216 -34 230 -14H184Z" fill="#9fd8ff" stroke={INK} strokeWidth={3} />
    {[...Array(7)].map((_, i) => (
      <g key={i} transform={`translate(${-150 + i * 44} -18)`}>
        <rect x={-13} y={-13} width={26} height={24} rx={10} fill="#bfe8ff" stroke={INK} strokeWidth={2.5} />
        <circle cx={0} cy={1} r={8} fill={i % 2 ? '#d4875a' : '#e9b48a'} />
        <circle cx={-3 + look * 3} cy={-1} r={2} fill={INK} />
        <circle cx={3 + look * 3} cy={-1} r={2} fill={INK} />
        <ellipse cx={look * 2} cy={5} rx={2} ry={2.4} fill={INK} />
      </g>
    ))}
    <path d="M-120 10L-20 70H30L-30 10Z" fill="url(#pCoral)" stroke={INK} strokeWidth={4} />
    <path d="M-200 0H170" stroke={CORAL} strokeWidth={5} />
  </g>
);

/* ---- the space station seen from outside ---- */
export const Station: React.FC<{t: number; x: number; y: number; s?: number; a?: number; cut?: number}> = ({t, x, y, s = 1, a = 0, cut = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <g key={d}>
        <rect x={d > 0 ? 70 : -70 - 16} y={-6} width={16} height={12} fill="url(#pSteel)" stroke={INK} strokeWidth={3} />
        {[0, 1].map((k) => (
          <g key={k} transform={`translate(${d * (100 + k * 110)} 0)`}>
            <rect x={-48} y={-70} width={96} height={140} rx={6} fill="url(#pCobalt)" stroke={INK} strokeWidth={4} />
            {[...Array(4)].map((_, i) => (
              <path key={i} d={`M-48 ${-35 + i * 35 - 35}H48`} stroke="#9fd8ff" strokeWidth={2} opacity={0.6} />
            ))}
            <path d="M0 -70V70" stroke="#9fd8ff" strokeWidth={2} opacity={0.6} />
            <path d={`M-40 -62L-10 -62L-30 -20Z`} fill="#fff" opacity={0.35 + 0.2 * sn(t, 2, k * 0.3 + d)} />
          </g>
        ))}
      </g>
    ))}
    <rect x={-70} y={-34} width={140} height={68} rx={30} fill="url(#pSteel)" stroke={INK} strokeWidth={5} />
    <rect x={-30} y={-46} width={60} height={92} rx={20} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={0} r={13} fill="#9fd8ff" stroke={INK} strokeWidth={3} />
    {cut > 0 && <rect x={-60} y={-26} width={120} height={52} rx={22} fill="#bfe8ff" stroke={INK} strokeWidth={3} opacity={cut} />}
  </g>
);

/* ---- a sandwich, an apple, a magnifying glass ---- */
export const Sandwich: React.FC<{x: number; y: number; s?: number; a?: number; bite?: number}> = ({x, y, s = 1, a = 0, bite = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-48 18L0 -40L48 18Z" fill="#fff0c8" stroke={INK} strokeWidth={4} />
    <path d="M-50 22Q-20 10 0 18Q24 6 50 22L48 30H-48Z" fill="#7ad04a" stroke={INK} strokeWidth={3} />
    <path d="M-46 30L46 30L48 40L-48 40Z" fill="#ff7a5a" stroke={INK} strokeWidth={3} />
    <path d="M-48 40L48 40L0 52Z" fill="#fff0c8" stroke={INK} strokeWidth={4} />
    {bite > 0 && <circle cx={34} cy={-6} r={16 * bite} fill="#000" opacity={0} />}
  </g>
);
export const Apple: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood; a?: number}> = ({t, x, y, r = 30, mood = 'calm', a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 30})`} strokeLinejoin="round">
    <path d="M0 -26Q2 -40 10 -46" stroke="#6a3a1a" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M4 -36Q22 -50 34 -38Q20 -28 4 -36Z" fill="#6cc24a" stroke={INK} strokeWidth={2.5} />
    <path d="M0 -24Q-34 -38 -32 -2Q-28 32 0 30Q28 32 32 -2Q34 -38 0 -24Z" fill="url(#pApple)" stroke={INK} strokeWidth={3} />
    <ellipse cx={-14} cy={-12} rx={7} ry={4} fill="#fff" opacity={0.6} transform="rotate(-30 -14 -12)" />
    <g transform="translate(0 4)">
      <Face t={t} r={36} mood={mood} skin="#e8322f" ink={INK} seed={7} gap={0.3} />
    </g>
  </g>
);
export const Magnifier: React.FC<{x: number; y: number; r: number; children?: any; id: string; a?: number}> = ({x, y, r, children, id, a = 40}) => (
  <g strokeLinejoin="round">
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <rect x={-r * 0.14} y={r * 1.02} width={r * 0.28} height={r * 1.1} rx={r * 0.1} fill="url(#pCoral)" stroke={INK} strokeWidth={6} />
    </g>
    <clipPath id={id}>
      <circle cx={x} cy={y} r={r} />
    </clipPath>
    <circle cx={x} cy={y} r={r} fill="#eaf8ff" />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle cx={x} cy={y} r={r} fill="none" stroke="url(#pSteel)" strokeWidth={r * 0.12} />
    <circle cx={x} cy={y} r={r * 1.06} fill="none" stroke={INK} strokeWidth={5} />
    <circle cx={x} cy={y} r={r * 0.94} fill="none" stroke={INK} strokeWidth={3} />
    <path d={`M${x - r * 0.6} ${y - r * 0.35}A${r * 0.7} ${r * 0.7} 0 0 1 ${x - r * 0.2} ${y - r * 0.68}`} stroke="#fff" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

/* ---- a white card with big navy words, for numbers that matter ---- */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; children: string; r?: number}> = ({t, a, b = 1e9, x, y, s = 64, c = INK, children, r = 0}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b)),
    w = [...children].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.92 : /[iIl.,:!'1 ]/.test(ch) ? 0.38 : /[A-Z0-9]/.test(ch) ? 0.7 : 0.58), 0) * s + s * 0.9;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 8} y={-s * 0.72 + 10} width={w} height={s * 1.44} rx={s * 0.4} fill="#0b1a5c" opacity={0.2} />
      <rect x={-w / 2} y={-s * 0.72} width={w} height={s * 1.44} rx={s * 0.4} fill="#fff" stroke={INK} strokeWidth={s * 0.07} />
      <Txt x={0} y={s * 0.34} s={s} c={c}>
        {children}
      </Txt>
    </g>
  );
};

/** a dashed path with a moving dash: the way something will go */
export const Dash: React.FC<{d: string; t: number; c?: string; w?: number; o?: number; speed?: number}> = ({d, t, c = '#fff', w = 7, o = 1, speed = 60}) => (
  <g fill="none" strokeLinecap="round" opacity={o}>
    <path d={d} stroke={INK} strokeWidth={w + 6} strokeDasharray={`${w * 2.4} ${w * 2.6}`} strokeDashoffset={-t * speed} opacity={0.5} />
    <path d={d} stroke={c} strokeWidth={w} strokeDasharray={`${w * 2.4} ${w * 2.6}`} strokeDashoffset={-t * speed} />
  </g>
);

/** a small arrow head + shaft from a to b */
export const Arr: React.FC<{a: P; b: P; c?: string; w?: number; o?: number}> = ({a, b, c = LEMON, w = 8, o = 1}) => {
  const g = Math.atan2(b[1] - a[1], b[0] - a[0]),
    L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (L < 2 || o <= 0) return null;
  const hd = Math.min(L * 0.5, w * 3.2);
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${(g * 180) / Math.PI})`} opacity={o} strokeLinejoin="round">
      <path d={`M0 ${-w / 2}H${L - hd}V${-w * 1.5}L${L} 0L${L - hd} ${w * 1.5}V${w / 2}H0Z`} fill={c} stroke={INK} strokeWidth={Math.max(2, w * 0.4)} />
    </g>
  );
};

/** the 'not to scale' stamp */
export const NotToScale: React.FC<{t: number; a: number; b?: number; x?: number; y?: number}> = ({t, a, b = 1e9, x = 1640, y = 990}) =>
  t < a || t > b ? null : (
    <g transform={`translate(${x} ${y}) rotate(-3) scale(${pr(t, a, a + 0.3, back) * (1 - pr(t, b - 0.2, b))})`}>
      <rect x={-150} y={-30} width={300} height={60} rx={14} fill="#fff" opacity={0.92} stroke={INK} strokeWidth={4} />
      <Txt x={0} y={12} s={32} c={INK}>
        not to scale
      </Txt>
    </g>
  );

/** puffs of air: little blue blobs that thin out as you go up */
export const Air: React.FC<{t: number; n?: number; y0: number; y1: number; o?: number; seed?: number}> = ({t, n = 30, y0, y1, o = 1, seed = 0}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const q = rnd(i * 3.7 + seed),
        y = mix(y1, y0, Math.sqrt(q)),
        x = ((rnd(i * 1.3 + seed) * 2200 + t * (30 + 40 * rnd(i))) % 2200) - 140;
      return <circle key={i} cx={x} cy={y + sn(t, 2.5, rnd(i)) * 10} r={7 + 6 * rnd(i * 2)} fill="#dff4ff" stroke="#7fb8e8" strokeWidth={2} opacity={0.8} />;
    })}
  </g>
);

/** the speed read-out on a lemon board */
export const Speedo: React.FC<{t: number; x: number; y: number; v: string; unit?: string; s?: number; o?: number}> = ({t, x, y, v, unit = 'km/s', s = 1, o = 1}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y + sn(t, 2.7) * 3}) scale(${s})`} opacity={o} strokeLinejoin="round">
      <rect x={-196} y={-84} width={392} height={168} rx={34} fill="#0b1a5c" opacity={0.2} transform="translate(10 12)" />
      <rect x={-196} y={-84} width={392} height={168} rx={34} fill="url(#pLemon)" stroke={INK} strokeWidth={6} />
      <rect x={-170} y={-62} width={340} height={124} rx={22} fill={INK} />
      <text x={70} y={30} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={92} fill={LEMON} style={{fontVariantNumeric: 'tabular-nums'}}>
        {v}
      </text>
      <Txt x={120} y={24} s={36} c="#fff">
        {unit}
      </Txt>
    </g>
  );
