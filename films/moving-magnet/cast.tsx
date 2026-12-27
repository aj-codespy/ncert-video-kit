// The cast, props and sets of this film. People and places are painted (pictures.json); the magnet, the coil, the guests and the bike are drawn here so they can act.
import React from 'react';
import {Glow, GOLD, Layer, Pic, Place, Txt, back, blink, cl, eio, fontFamily, hOf, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INK = '#2b1b12',
  RED = '#e8483f',
  BLUE = '#2f7fd0',
  NAVY = '#12304a';
const s4 = {stroke: INK, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/* ------------------------------------------------------------------ the physics: everything that glows comes from here */
/** where the magnet is (u = 0 is the middle of the coil, negative is out to the left) */
export type Path = (t: number) => number;
/** magnetic flux through the coil, 1 when the magnet sits in the middle */
export const PHI = (u: number) => Math.pow(1 + (u / 150) ** 2, -1.5);
/** how fast the flux changes, times the turns. Above 0: flux growing (magnet coming in) */
export const rate = (p: Path, t: number, turns = 7) => ((PHI(p(t + 0.02)) - PHI(p(t - 0.02))) / 0.04) * (turns / 7);
/** how brightly the bulb burns for that rate: nothing at all when nothing changes */
export const glow = (e: number) => {
  const g = 1 - Math.exp(-Math.abs(e) / 1.9);
  return g < 0.03 ? 0 : g;
};
export const OUT = -500; // the magnet is right out of the coil

/* ------------------------------------------------------------------ people */
const skin = '#d18f5c',
  brow = '#221c1c';
const PEOPLE = {
  boylounge: {face: [322, 150, 25], skin, brow, size: 0.92},
  boyreach: {face: [258, 152, 25], skin, brow, size: 0.92},
  boypush: {face: [440, 150, 19], skin, brow, size: 0.86},
  boytired: {face: [462, 168, 20], skin, brow, size: 0.86, tilt: 24},
  boyidea: {face: [352, 152, 26], skin, brow, size: 0.92},
  boypedal: {face: [448, 152, 19], skin, brow, size: 0.86},
  boybow: {face: [130, 262, 24], skin, brow, size: 0.9, tilt: 10},
  auntstop: {face: [486, 130, 21], skin, brow, size: 0.88, lips: '#a51f3c'},
  auntpull: {face: [512, 126, 21], skin, brow, size: 0.88, lips: '#a51f3c'},
  grandma: {face: [450, 204, 29], skin, brow: '#b9b9b9', size: 1, lips: '#a5383c'},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'boyidea');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const popUp = (t: number, a: number, b: number) => popIn(t, a) * (1 - pr(t, b - 0.2, b));

/** a soft shadow on the floor */
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.22}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.09 + 4} fill="#5b3a28" opacity={o} />;

/** where a point of a Place (depth d) lands on the screen */
export const onPlace = (v: View, d: number, x: number, y: number): P => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z,
    cx = 960 + cl((v.cx - 960) * d, -X, X),
    cy = 540 + cl((v.cy - 540) * d, -Y, Y);
  return [960 + (x - cx) * z, 540 + (y - cy) * z];
};

export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="mCopper" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffc79a" />
      <stop offset=".4" stopColor="#d9793f" />
      <stop offset="1" stopColor="#8f3f16" />
    </linearGradient>
    <linearGradient id="mBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffeaa6" />
      <stop offset=".5" stopColor="#e3a636" />
      <stop offset="1" stopColor="#96601a" />
    </linearGradient>
    <linearGradient id="mSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#bccad3" />
      <stop offset="1" stopColor="#7f929d" />
    </linearGradient>
    <linearGradient id="mWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c98a52" />
      <stop offset="1" stopColor="#8a5128" />
    </linearGradient>
    <linearGradient id="mRed" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff8f7d" />
      <stop offset=".45" stopColor={RED} />
      <stop offset="1" stopColor="#a92822" />
    </linearGradient>
    <linearGradient id="mBlue" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#83bdf5" />
      <stop offset=".45" stopColor={BLUE} />
      <stop offset="1" stopColor="#1b4f8c" />
    </linearGradient>
    <linearGradient id="mTeal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7fd3cf" />
      <stop offset=".5" stopColor="#3aa3a3" />
      <stop offset="1" stopColor="#1f6e74" />
    </linearGradient>
    <linearGradient id="mGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd873" />
      <stop offset="1" stopColor="#f0a014" />
    </linearGradient>
    <radialGradient id="mOff" cx=".35" cy=".28" r=".95">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#d5e6ec" />
      <stop offset="1" stopColor="#8fb0bd" />
    </radialGradient>
    <radialGradient id="mOn" cx=".5" cy=".45" r=".7">
      <stop offset="0" stopColor="#fffde6" />
      <stop offset=".5" stopColor="#ffe680" />
      <stop offset="1" stopColor="#ffb42a" />
    </radialGradient>
    <linearGradient id="mBody" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fff" stopOpacity=".28" />
      <stop offset=".45" stopColor="#fff" stopOpacity="0" />
      <stop offset="1" stopColor="#3a1020" stopOpacity=".26" />
    </linearGradient>
  </defs>
);

/* ------------------------------------------------------------------ a face for things */
export type Feel = 'sleep' | 'bored' | 'calm' | 'joy' | 'shock' | 'strain' | 'sad' | 'sly';
export const Mug: React.FC<{t: number; r: number; feel?: Feel; lx?: number; ly?: number; seed?: number; ink?: string; skin?: string}> = ({t, r, feel = 'calm', lx = 0, ly = 0, seed = 0, ink = INK, skin: sk = '#fff'}) => {
  const b = feel === 'sleep' ? 1 : blink(t, seed),
    e = feel === 'shock' ? 1.25 : 1;
  return (
    <g strokeLinecap="round">
      {[-1, 1].map((d) => {
        const x = d * r * 0.36;
        if (feel === 'joy' || feel === 'strain')
          return <path key={d} d={feel === 'joy' ? `M${x - r * 0.15} 0q${r * 0.15} ${-r * 0.24} ${r * 0.3} 0` : `M${x - d * r * 0.16} ${-r * 0.13}L${x + d * r * 0.1} 0L${x - d * r * 0.16} ${r * 0.12}`} transform={feel === 'strain' ? `translate(${-0} 0)` : undefined} stroke={ink} strokeWidth={r * 0.09} fill="none" strokeLinejoin="round" />;
        if (b > 0.7) return <path key={d} d={`M${x - r * 0.16} 0q${r * 0.16} ${r * 0.16} ${r * 0.32} 0`} stroke={ink} strokeWidth={r * 0.08} fill="none" />;
        return (
          <g key={d}>
            <ellipse cx={x} rx={r * 0.18 * e} ry={r * 0.22 * e} fill="#fff" stroke={ink} strokeWidth={r * 0.045} />
            <circle cx={x + lx * r * 0.07} cy={ly * r * 0.08 + (feel === 'bored' ? r * 0.05 : 0)} r={r * 0.1} fill={ink} />
            <circle cx={x + lx * r * 0.07 + r * 0.035} cy={ly * r * 0.08 - r * 0.04} r={r * 0.032} fill="#fff" />
            {(feel === 'bored' || feel === 'sly') && <path d={`M${x - r * 0.21} ${r * 0.02}A${r * 0.2} ${r * 0.24} 0 0 1 ${x + r * 0.21} ${r * 0.02}Z`} fill={sk} stroke={ink} strokeWidth={r * 0.045} />}
            {feel === 'sad' && <path d={`M${x - r * 0.18} ${-r * (d < 0 ? 0.28 : 0.4)}L${x + r * 0.18} ${-r * (d < 0 ? 0.4 : 0.28)}`} stroke={ink} strokeWidth={r * 0.07} />}
          </g>
        );
      })}
      {feel === 'joy' ? (
        <path d={`M${-r * 0.26} ${r * 0.24}Q0 ${r * 0.3} ${r * 0.26} ${r * 0.24}Q${r * 0.2} ${r * 0.62} 0 ${r * 0.62}Q${-r * 0.2} ${r * 0.62} ${-r * 0.26} ${r * 0.24}Z`} fill="#8c2433" stroke={ink} strokeWidth={r * 0.05} strokeLinejoin="round" />
      ) : feel === 'shock' ? (
        <ellipse cy={r * 0.46} rx={r * 0.1} ry={r * 0.15} fill="#8c2433" stroke={ink} strokeWidth={r * 0.05} />
      ) : feel === 'strain' ? (
        <path d={`M${-r * 0.24} ${r * 0.36}l${r * 0.08} ${r * 0.1}l${r * 0.08} ${-r * 0.1}l${r * 0.08} ${r * 0.1}l${r * 0.08} ${-r * 0.1}l${r * 0.08} ${r * 0.1}l${r * 0.08} ${-r * 0.1}`} stroke={ink} strokeWidth={r * 0.07} fill="none" strokeLinejoin="round" />
      ) : (
        <path d={feel === 'bored' ? `M${-r * 0.14} ${r * 0.42}H${r * 0.16}` : feel === 'sad' ? `M${-r * 0.2} ${r * 0.48}Q0 ${r * 0.3} ${r * 0.2} ${r * 0.48}` : `M${-r * 0.2} ${r * 0.36}Q0 ${r * (feel === 'sleep' ? 0.46 : 0.54)} ${r * 0.2} ${r * 0.36}`} stroke={ink} strokeWidth={r * 0.075} fill="none" />
      )}
    </g>
  );
};
export const Zzz: React.FC<{t: number; x: number; y: number; s?: number; c?: string}> = ({t, x, y, s = 40, c = NAVY}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.42 + i / 3) % 1;
      return (
        <Txt key={i} x={x + q * s * 1.6 + sn(q, 1) * 8} y={y - q * s * 2.4} s={s * (0.5 + q * 0.7)} c={c} o={Math.sin(q * Math.PI) * 0.9}>
          z
        </Txt>
      );
    })}
  </g>
);

/* ------------------------------------------------------------------ the magnet: S on the left (blue), N on the right (red) */
export const MAG = 400;
export const Magnet: React.FC<{t: number; x: number; y: number; s?: number; a?: number; feel?: Feel; lx?: number; face?: boolean; hat?: number}> = ({t, x, y, s = 1, a = 0, feel = 'sleep', lx = 0.4, face = true, hat = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M0 -48H-184Q-200 -48 -200 -32V32Q-200 48 -184 48H0Z" fill="url(#mBlue)" {...s4} strokeWidth={6} />
    <path d="M0 -48H184Q200 -48 200 -32V32Q200 48 184 48H0Z" fill="url(#mRed)" {...s4} strokeWidth={6} />
    <rect x={-186} y={-39} width={372} height={11} rx={5.5} fill="#fff" opacity=".5" />
    <rect x={-7} y={-46} width={14} height={92} fill="#fff" opacity=".55" />
    <Txt x={-160} y={25} s={68}>
      S
    </Txt>
    <Txt x={162} y={25} s={68}>
      N
    </Txt>
    {face && (
      <g transform={`translate(0 ${-6 + sn(t, 3) * 1.5})`}>
        <ellipse rx={62} ry={40} cy={5} fill="#fff3df" stroke={INK} strokeWidth={5} />
        <g transform="translate(0 -4)">
          <Mug t={t} r={54} feel={feel} lx={lx} seed={2} skin="#ffe0b8" />
        </g>
      </g>
    )}
    {hat > 0 && (
      <g transform={`translate(-60 -46) rotate(-14) scale(${hat})`} {...s4}>
        <path d="M-34 0L0 -78L34 0Z" fill="#ff6f91" />
        <path d="M-22 -28L20 -32M-12 -52L12 -52" stroke="#fff" strokeWidth={7} />
        <circle cy={-80} r={11} fill={GOLD} />
      </g>
    )}
  </g>
);

/* ------------------------------------------------------------------ the magnet's field, worked out from its two poles */
const LINES: P[][] = [10, 24, 40, 58, 80, 106, 138].map((deg) => {
  const a = 165,
    out: P[] = [];
  let x = a + 26 * Math.cos((deg * Math.PI) / 180),
    y = -26 * Math.sin((deg * Math.PI) / 180);
  for (let i = 0; i < 900; i++) {
    if (i % 5 === 0) out.push([x, y]);
    const n = Math.hypot(x - a, y) ** 3,
      s = Math.hypot(x + a, y) ** 3,
      bx = (x - a) / n - (x + a) / s,
      by = y / n - y / s,
      b = Math.hypot(bx, by);
    x += (bx / b) * 7;
    y += (by / b) * 7;
    if (Math.hypot(x + a, y) < 24 || Math.abs(x) > 1900 || Math.abs(y) > 1300) break;
  }
  out.push([x, y]);
  return out;
});
/** does line i of the field pass through a hoop of radius r that stands at x = X beside the magnet? */
export const through = (i: number, X: number, r: number) => {
  const L = LINES[i],
    k = L.findIndex((q) => q[0] >= X);
  return k >= 0 && Math.abs(L[k][1]) < r;
};
/** field lines around a magnet: out of N, round, and back in at S. p = how far they have been drawn */
export const Field: React.FC<{t: number; x: number; y: number; s?: number; p?: number; c?: string; w?: number; o?: number; n?: number; hit?: (i: number) => boolean}> = ({x, y, s = 1, p = 1, c = '#ff9d2e', w = 6, o = 1, n = 7, hit}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
      {LINES.slice(0, n).map((L, i) => {
        const k = Math.max(2, Math.round(L.length * cl(p * 1.5 - i * 0.07))),
          q = L.slice(0, k),
          d = 'M' + q.map((z) => z.map((j) => j.toFixed(1)).join(',')).join('L'),
          m = Math.min(Math.floor(L.length * 0.5), 9),
          open = Math.hypot(L[L.length - 1][0] + 165, L[L.length - 1][1]) > 60; // it leaves the picture; its other end comes back into S
        return [1, -1].flatMap((f) => (open ? [[f, 1], [f, -1]] : [[f, 1]])).map(([f, h]) => (
          <g key={i + '_' + f + h} transform={`scale(${h} ${f})`}>
            <path d={d} stroke="#fff" strokeWidth={w + 6} opacity=".7" />
            <path d={d} stroke={h > 0 && hit?.(i) ? '#e6336b' : c} strokeWidth={h > 0 && hit?.(i) ? w + 4 : w} />
            {k > m + 2 && L[m + 1] && (
              <path d={h > 0 ? 'M13 -13L-9 0L13 13' : 'M-13 -13L9 0L-13 13'} stroke={h > 0 && hit?.(i) ? '#e6336b' : c} strokeWidth={w + 2} transform={`translate(${L[m][0]} ${L[m][1]}) rotate(${(Math.atan2(L[m][1] - L[m + 1][1], L[m][0] - L[m + 1][0]) * 180) / Math.PI})`} />
            )}
          </g>
        ));
      })}
    </g>
  );

/* ------------------------------------------------------------------ the bulb */
export const Bulb: React.FC<{t: number; x: number; y: number; r?: number; on: number; feel?: Feel; lx?: number; ly?: number; turn?: number}> = ({t, x, y, r = 80, on, feel, lx = 0, ly = 0, turn = 1}) => {
  const f: Feel = feel ?? (on > 0.12 ? 'joy' : 'bored');
  return (
    <g>
      <Glow x={x} y={y - r * 0.3} r={r * (3 + 3.6 * on)} c="#ffd84a" o={on * 0.95} />
      {on > 0.06 &&
        [...Array(12)].map((_, i) => (
          <rect key={i} x={-r * 0.055} y={-r * (1.36 + 0.55 * on + 0.06 * sn(t, 0.4, i / 5))} width={r * 0.11} height={r * (0.18 + 0.42 * on * (i % 2 ? 1 : 0.65))} rx={r * 0.05} fill="#ffb21f" stroke="#fff" strokeWidth={r * 0.02} transform={`translate(${x} ${y - r * 0.3}) rotate(${-135 + i * 24.5})`} opacity={cl(on * 3)} />
        ))}
      <g transform={`translate(${x} ${y})`} {...s4}>
        <path d={`M${-r * 0.42} ${r * 0.72}Q${-r * 0.44} ${r * 0.42} ${-r * 0.76} ${r * 0.16}A${r} ${r} 0 1 1 ${r * 0.76} ${r * 0.16}Q${r * 0.44} ${r * 0.42} ${r * 0.42} ${r * 0.72}Z`} fill="url(#mOff)" strokeWidth={r * 0.07} />
        <path d={`M${-r * 0.42} ${r * 0.72}Q${-r * 0.44} ${r * 0.42} ${-r * 0.76} ${r * 0.16}A${r} ${r} 0 1 1 ${r * 0.76} ${r * 0.16}Q${r * 0.44} ${r * 0.42} ${r * 0.42} ${r * 0.72}Z`} fill="url(#mOn)" strokeWidth={r * 0.07} opacity={cl(on * 1.7)} />
        <path d={`M${-r * 0.2} ${r * 0.7}L${-r * 0.3} ${-r * 0.92}l${r * 0.1} ${-r * 0.16}l${r * 0.1} ${r * 0.16}l${r * 0.1} ${-r * 0.16}l${r * 0.1} ${r * 0.16}l${r * 0.1} ${-r * 0.16}l${r * 0.1} ${r * 0.16}L${r * 0.2} ${r * 0.7}`} fill="none" stroke={mixc('#7e99a5', '#ff7a10', on)} strokeWidth={r * 0.045} opacity=".75" />
        <ellipse cx={-r * 0.6} cy={-r * 0.72} rx={r * 0.13} ry={r * 0.3} fill="#fff" stroke="none" opacity=".9" transform={`rotate(32 ${-r * 0.6} ${-r * 0.72})`} />
        <g transform={`translate(${lx * r * 0.1} ${-r * 0.24}) scale(${turn} 1)`} opacity={cl(Math.abs(turn) * 4 - 0.6)}>
          <Mug t={t} r={r * 0.94} feel={f} lx={lx} ly={ly} seed={4} skin={on > 0.3 ? '#ffe680' : '#cfe0e7'} />
        </g>
        <rect x={-r * 0.46} y={r * 0.68} width={r * 0.92} height={r * 0.46} rx={r * 0.08} fill="url(#mSteel)" strokeWidth={r * 0.05} />
        {[0, 1].map((i) => (
          <path key={i} d={`M${-r * 0.48} ${r * (0.86 + i * 0.15)}Q0 ${r * (0.94 + i * 0.15)} ${r * 0.48} ${r * (0.8 + i * 0.15)}`} fill="none" strokeWidth={r * 0.045} />
        ))}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ the coil, side on. The front of every turn leans to the right as it goes up,
   so a current that goes UP in front leaves by the right-hand wire. Right-hand rule: up in front = the left end is a north pole. */
const RC = 104,
  LC = 300;
const cub = (a: P, b: P, c: P, d: P, q: number): P => {
  const n = 1 - q;
  return [0, 1].map((i) => n * n * n * a[i] + 3 * n * n * q * b[i] + 3 * n * q * q * c[i] + q * q * q * d[i]) as P;
};
const strands = (turns: number) => {
  const d = LC / turns;
  return [...Array(turns)].map((_, i) => {
    const x = -LC / 2 + i * d;
    return {
      f: [[x, RC], [x - 17, RC * 0.45], [x + d / 2 - 17, -RC * 0.45], [x + d / 2, -RC]] as P[],
      b: [[x + d / 2, -RC], [x + d / 2 + 17, -RC * 0.45], [x + d + 17, RC * 0.45], [x + d, RC]] as P[],
    };
  });
};
const pc = (q: P[]) => `M${q[0]}C${q[1]} ${q[2]} ${q[3]}`;
export const CoilBack: React.FC<{turns?: number}> = ({turns = 7}) => (
  <g fill="none" strokeLinecap="round">
    {strands(turns).map((q, i) => (
      <g key={i}>
        <path d={pc(q.b)} stroke={INK} strokeWidth={17} />
        <path d={pc(q.b)} stroke="#a4552a" strokeWidth={10} />
      </g>
    ))}
  </g>
);
/** e = rate of change of flux; q = flux (how far the charges have been moved along) */
export const CoilFront: React.FC<{turns?: number; e: number; q: number; show?: number}> = ({turns = 7, e, q, show = 1}) => {
  const on = glow(e) * show;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {strands(turns).map((z, i) => {
        const k = (((q * 5 + i * 0.37) % 1) + 1) % 1,
          [x, y] = cub(z.f[0], z.f[1], z.f[2], z.f[3], k),
          [x2, y2] = cub(z.f[0], z.f[1], z.f[2], z.f[3], cl(k + 0.05)),
          a = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI;
        return (
          <g key={i}>
            <path d={pc(z.f)} stroke={INK} strokeWidth={18} />
            <path d={pc(z.f)} stroke="#d9793f" strokeWidth={11} />
            <path d={pc(z.f)} stroke="#ffd2a6" strokeWidth={4} transform="translate(-3 0)" />
            {on > 0.04 && <path d={pc(z.f)} stroke="#fff27a" strokeWidth={11} opacity={on * 0.8} />}
            {on > 0.1 && (
              <g transform={`translate(${x} ${y}) rotate(${a + (e < 0 ? 180 : 0)})`} opacity={cl(on * 2.2) * cl(Math.sin(k * Math.PI) * 4)}>
                <path d="M-13 -17L10 0L-13 17Z" fill="#fff" stroke={NAVY} strokeWidth={5} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};
/* one lead: from the right end of the coil, to the bulb, and back to the left end */
const LEAD: P[] = [[150, 104], [150, 168], [312, 168], [312, 96], [352, 96], [352, 196], [-150, 196], [-150, 104]];
const LEN = LEAD.slice(1).map((p, i) => Math.hypot(p[0] - LEAD[i][0], p[1] - LEAD[i][1]));
export const leadPt = (u0: number): [number, number, number] => {
  const all = LEN.reduce((a, b) => a + b, 0);
  let u = ((u0 % all) + all) % all;
  for (let i = 0; i < LEN.length; i++) {
    if (u <= LEN[i]) return [mix(LEAD[i][0], LEAD[i + 1][0], u / LEN[i]), mix(LEAD[i][1], LEAD[i + 1][1], u / LEN[i]), (Math.atan2(LEAD[i + 1][1] - LEAD[i][1], LEAD[i + 1][0] - LEAD[i][0]) * 180) / Math.PI];
    u -= LEN[i];
  }
  return [...LEAD[0], 0];
};
/** The whole project: magnet, coil and bulb on a wooden board. Give it a path for the magnet and it does the rest. */
export const Rig: React.FC<{
  t: number; x: number; y: number; s?: number; a?: number; pos: Path; turns?: number; feel?: Feel; bulb?: Feel; blx?: number; bturn?: number; poles?: boolean; field?: number; my?: number; ma?: number;
  hold?: any; hat?: number; charges?: boolean; board?: boolean; coilFace?: Feel | null; magnet?: boolean; earrings?: number; flipPoles?: boolean; on?: number;
}> = ({t, x, y, s = 1, a = 0, pos, turns = 7, feel = 'sleep', bulb, blx = -0.5, bturn = 1, poles, field = 0, my = 0, ma = 0, hold, hat = 0, charges = true, board = true, coilFace = null, magnet = true, earrings = 0, flipPoles, on: forced}) => {
  const u = pos(t),
    e = rate(pos, t, turns),
    on = forced ?? glow(e),
    q = PHI(u);
  const face = e * (flipPoles ? -1 : 1) > 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {board && (
        <g>
          <ellipse cx={40} cy={236} rx={440} ry={20} fill="#5b3a28" opacity=".22" />
          <rect x={-340} y={196} width={760} height={36} rx={12} fill="url(#mWood)" {...s4} strokeWidth={6} />
          <path d="M-320 208H-60M10 214H260M300 206H396" stroke="#fff" strokeWidth={3} opacity=".3" />
          {[-205, 205].map((k) => (
            <path key={k} d={`M${k - 26} 198L${k - 13} 62H${k + 13}L${k + 26} 198Z`} fill="url(#mWood)" {...s4} strokeWidth={5} />
          ))}
        </g>
      )}
      {/* a clear tube for the magnet to slide in */}
      <rect x={-262} y={-62} width={524} height={124} rx={20} fill="#e8f7fb" opacity=".5" stroke="#7fa9b8" strokeWidth={4} />
      <CoilBack turns={turns} />
      {field > 0 && <Field t={t} x={u} y={my} p={field} n={6} />}
      {magnet && <Magnet t={t} x={u} y={my} a={ma} feel={feel} hat={hat} />}
      {hold}
      <path d="M-250 -52H250" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity=".7" />
      {/* the wire to the bulb and back */}
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={'M' + LEAD.map((p) => p.join(',')).join('L')} stroke={INK} strokeWidth={19} />
        <path d={'M' + LEAD.map((p) => p.join(',')).join('L')} stroke="#d9793f" strokeWidth={11} />
        <path d={'M' + LEAD.map((p) => p.join(',')).join('L')} stroke="#fff27a" strokeWidth={9} opacity={on * 0.85} />
      </g>
      {charges &&
        [...Array(15)].map((_, i) => {
          const [cx, cy] = leadPt((i * LEN.reduce((A, B) => A + B, 0)) / 15 + (flipPoles ? -q : q) * 760);
          return <circle key={i} cx={cx} cy={cy} r={8.5} fill={on > 0.05 ? '#fff9c4' : '#ffd9a0'} stroke={INK} strokeWidth={3} />;
        })}
      <CoilFront turns={turns} e={flipPoles ? -e : e} q={flipPoles ? -q : q} />
      {coilFace && (
        <g transform="translate(0 -138)">
          <path d="M-58 44V-4Q-58 -48 0 -48Q58 -48 58 -4V44Z" fill="url(#mCopper)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <Mug t={t} r={64} feel={coilFace} lx={u < -100 ? -1 : 0} seed={7} skin="#e59a63" />
        </g>
      )}
      {earrings > 0 &&
        [-150, 165].map((k) => (
          <g key={k} transform={`translate(${k} ${84}) rotate(${sn(t, 0.7) * 10}) scale(${earrings})`} {...s4}>
            <circle cy={10} r={9} fill="url(#mBrass)" />
            <path d="M-16 46Q-16 22 0 20Q16 22 16 46Z" fill="url(#mBrass)" />
            <circle cy={52} r={6} fill="#e6336b" />
          </g>
        ))}
      <Bulb t={t} x={332} y={10} r={82} on={on} feel={bulb} lx={blx} turn={bturn} />
      {poles &&
        on > 0.08 &&
        [-1, 1].map((d) => {
          const north = d < 0 ? face : !face;
          return (
            <g key={d} transform={`translate(${d * 186} -${RC + 34}) scale(${0.6 + 0.55 * on})`}>
              <circle r={46} fill={north ? RED : BLUE} stroke="#fff" strokeWidth={9} />
              <circle r={51} fill="none" stroke={INK} strokeWidth={4} />
              <Txt x={0} y={23} s={64}>
                {north ? 'N' : 'S'}
              </Txt>
            </g>
          );
        })}
    </g>
  );
};
/** a fat arrow that says which way something pushes */
export const Push: React.FC<{x: number; y: number; l: number; c: string; s?: number; o?: number}> = ({x, y, l, c, s = 30, o = 1}) => {
  const d = Math.sign(l) || 1,
    k = Math.abs(l);
  return k < s * 1.4 ? null : (
    <path d={`M0 ${-s / 2}H${k - s * 1.1}V${-s * 1.1}L${k} 0L${k - s * 1.1} ${s * 1.1}V${s / 2}H0Z`} transform={`translate(${x} ${y}) scale(${d} 1)`} fill={c} stroke="#fff" strokeWidth={s * 0.24} strokeLinejoin="round" paintOrder="stroke" opacity={o} />
  );
};

/* ------------------------------------------------------------------ the guests */
const WEAR = ['#e6336b', '#2aa7a4', '#f5a623', '#4b7bd8', '#8e62c9', '#ef6b4a', '#5fae57', '#f2b8c6'];
const TONE = ['#e0a274', '#c98755', '#b67543', '#efbd92'];
const HAIR = ['#2a1d1a', '#3b241c', '#1f1b22', '#8f8f96'];
export type GFeel = 'calm' | 'joy' | 'shock' | 'sleep' | 'cross' | 'dizzy';
/** one guest, feet at (x, y), s = height in pixels. go = how briskly the legs walk; arms = 0 down, 1 up */
export const Guest: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; feel?: GFeel; go?: number; pace?: number; arms?: number; look?: number; flip?: boolean; gift?: boolean; up?: number; a?: number; point?: number; o?: number}> = ({
  t, x, y, s = 200, seed = 0, feel = 'calm', go = 0, pace = 2, arms = 0, look = 0, flip, gift, up = 0, a = 0, point = 0, o = 1,
}) => {
  if (s <= 1 || o <= 0) return null;
  const R = (k: number) => rnd(seed * 7.31 + k),
    wear = WEAR[Math.floor(R(1) * WEAR.length)],
    trim = WEAR[Math.floor(R(2) * WEAR.length)],
    tone = TONE[Math.floor(R(3) * TONE.length)],
    hair = HAIR[Math.floor(R(4) * 3.4)],
    kind = Math.floor(R(5) * 7),
    gown = kind === 1 || kind === 5,
    ph = (t * pace + R(6)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 4 * go + Math.abs(sn(t, 2.1, R(7))) * 1.2 * (1 - go),
    leg = (d: number) => {
      const q = ph + (d > 0 ? Math.PI : 0);
      return [d * 11 + Math.sin(q) * 13 * go, -Math.max(0, Math.cos(q)) * 9 * go] as P;
    },
    K = s / 200,
    shut = feel === 'sleep' ? 1 : blink(t, R(8) * 2);
  const arm = (d: number) => {
    const lift = d > 0 && point ? 0 : arms,
      hx = point && d > 0 ? 78 : d * mix(40, 46, lift) + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 9 * go,
      hy = point && d > 0 ? -98 : mix(-62, -168, lift) + (lift ? sn(t, 0.46, R(9) + d) * 7 : 0);
    if (gift && !lift) return null;
    return (
      <g key={d}>
        <path d={`M${d * 24} -100Q${d * 42} ${(-100 + hy) / 2 - 4} ${hx} ${hy}`} stroke={INK} strokeWidth={19} fill="none" strokeLinecap="round" />
        <path d={`M${d * 24} -100Q${d * 42} ${(-100 + hy) / 2 - 4} ${hx} ${hy}`} stroke={wear} strokeWidth={13} fill="none" strokeLinecap="round" />
        <circle cx={hx} cy={hy} r={9.5} fill={tone} stroke={INK} strokeWidth={3} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -K : K} ${K}) `} opacity={o}>
      <ellipse cy={1} rx={Math.max(8, 44 - up * 0.1)} ry={7} fill="#5b3a28" opacity=".25" />
      <g transform={`translate(0 ${-up}) rotate(${a})`}>
        {[-1, 1].map((d) => {
          const [fx, fy] = leg(d);
          return (
            <g key={d}>
              <path d={`M${d * 11} -46L${fx} ${fy - 6}`} stroke={INK} strokeWidth={15} strokeLinecap="round" />
              <path d={`M${d * 11} -46L${fx} ${fy - 6}`} stroke="#fff4e0" strokeWidth={9} strokeLinecap="round" />
              <path d={`M${fx - 9} ${fy}Q${fx - 10} ${fy - 14} ${fx + 3} ${fy - 13}Q${fx + 18} ${fy - 10} ${fx + 18} ${fy}Z`} fill={trim} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            </g>
          );
        })}
        <g transform={`translate(0 ${-bob})`}>
          {arm(-1)}
          <path d={gown ? 'M-24 -112Q0 -122 24 -112Q34 -60 44 -20Q0 -8 -44 -20Q-34 -60 -24 -112Z' : 'M-26 -110Q0 -122 26 -110Q36 -70 32 -34Q0 -26 -32 -34Q-36 -70 -26 -110Z'} fill={wear} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d={gown ? 'M-24 -112Q0 -122 24 -112Q34 -60 44 -20Q0 -8 -44 -20Q-34 -60 -24 -112Z' : 'M-26 -110Q0 -122 26 -110Q36 -70 32 -34Q0 -26 -32 -34Q-36 -70 -26 -110Z'} fill="url(#mBody)" />
          {gown ? <path d="M-22 -110Q14 -84 34 -34" stroke={trim} strokeWidth={9} fill="none" /> : <path d="M0 -114V-74M-32 -40Q0 -32 32 -40" stroke={trim} strokeWidth={5} fill="none" strokeLinecap="round" />}
          {arm(1)}
          <g transform={`translate(${look * 3} -146) rotate(${sn(t, 3.7, R(10)) * 2 * (1 - go)})`}>
            {kind === 5 && <path d="M-36 -8Q-42 44 -26 48H26Q42 44 36 -8Z" fill={hair} stroke={INK} strokeWidth={4} />}
            <circle r={35} fill={tone} stroke={INK} strokeWidth={4} />
            {[-1, 1].map((d) => (
              <circle key={d} cx={d * 35} cy={4} r={7} fill={tone} stroke={INK} strokeWidth={3} />
            ))}
            {kind !== 2 && kind !== 4 && <path d="M-36 -2Q-40 -40 0 -40Q40 -40 36 -2Q26 -22 4 -22Q-22 -22 -36 -2Z" fill={hair} stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />}
            {kind === 1 && <circle cx={0} cy={-44} r={14} fill={hair} stroke={INK} strokeWidth={3.6} />}
            {kind === 2 && (
              <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
                <path d="M-39 -8Q-46 -52 0 -56Q46 -52 39 -8Q0 -28 -39 -8Z" fill={trim} />
                <path d="M-36 -14Q0 -48 30 -46M-20 -20Q14 -44 38 -26" fill="none" strokeWidth={3} opacity=".5" />
                <circle cy={-36} r={6} fill={GOLD} strokeWidth={3} />
              </g>
            )}
            {kind === 3 && (
              <g stroke={INK} strokeWidth={3.6} strokeLinejoin="round" transform="rotate(10)">
                <path d="M-22 -32L0 -84L22 -32Q0 -24 -22 -32Z" fill={trim} />
                <circle cy={-84} r={8} fill={GOLD} />
              </g>
            )}
            {kind === 4 && <path d="M-36 0Q-38 -18 -28 -26M36 0Q38 -18 28 -26" stroke={HAIR[3]} strokeWidth={9} fill="none" strokeLinecap="round" />}
            {kind === 6 && [-26, -10, 8, 25].map((q, i) => <circle key={i} cx={q} cy={-32 - (i % 3 ? 7 : 0)} r={12} fill={hair} stroke={INK} strokeWidth={3} />)}
            {[-12, 12].map((d) =>
              feel === 'joy' ? (
                <path key={d} d={`M${d - 7} 2q7 -11 14 0`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
              ) : shut > 0.6 ? (
                <path key={d} d={`M${d - 7} 0q7 6 14 0`} stroke={INK} strokeWidth={3.6} fill="none" strokeLinecap="round" />
              ) : feel === 'dizzy' ? (
                <path key={d} d={`M${d - 6} -6l12 12M${d + 6} -6l-12 12`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
              ) : (
                <g key={d}>
                  <ellipse cx={d} rx={feel === 'shock' ? 9 : 7.5} ry={feel === 'shock' ? 11 : 9} fill="#fff" stroke={INK} strokeWidth={2} />
                  <circle cx={d + look * 3} r={4.4} fill={INK} />
                  {feel === 'cross' && <path d={`M${d - 9} ${d < 0 ? -16 : -10}L${d + 9} ${d < 0 ? -10 : -16}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />}
                </g>
              ),
            )}
            {(kind === 4 || kind === 2) && <path d="M0 13Q-8 7 -18 14Q-10 20 0 16Q10 20 18 14Q8 7 0 13Z" fill={kind === 4 ? HAIR[3] : hair} stroke={INK} strokeWidth={1.6} />}
            {gown && <circle cy={-13} r={3.4} fill="#c2183f" />}
            {R(11) > 0.72 && feel !== 'joy' && (
              <g fill="none" stroke="#33475a" strokeWidth={3}>
                <circle cx={-12} r={12} />
                <circle cx={12} r={12} />
              </g>
            )}
            {feel === 'joy' ? (
              <path d="M-12 14Q0 18 12 14Q9 29 0 29Q-9 29 -12 14Z" fill="#8c2433" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
            ) : feel === 'shock' ? (
              <ellipse cy={21} rx={5} ry={7} fill="#8c2433" stroke={INK} strokeWidth={2.4} />
            ) : (
              <path d={feel === 'cross' || feel === 'dizzy' ? 'M-8 23Q0 16 8 23' : 'M-8 19Q0 26 8 19'} stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />
            )}
          </g>
          {gift && (
            <g transform="translate(6 -62)" {...s4}>
              <rect x={-30} y={-26} width={60} height={50} rx={5} fill={trim === wear ? '#fff4e0' : trim} />
              <path d="M0 -26V24M-30 -4H30" stroke={GOLD} strokeWidth={8} />
              <path d="M0 -26Q-24 -52 -20 -30ZM0 -26Q24 -52 20 -30Z" fill={GOLD} strokeWidth={3} />
              {[-30, 30].map((d) => (
                <circle key={d} cx={d} cy={4} r={9} fill={tone} strokeWidth={3} />
              ))}
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ the doorbell */
export const Bell: React.FC<{t: number; x: number; y: number; s?: number; swing: number; feel?: Feel; lx?: number; ring?: number}> = ({t, x, y, s = 1, swing, feel = 'sleep', lx = 0, ring = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-96 -36H-40Q0 -38 0 -8" stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" />
    <path d="M-96 -36H-40Q0 -38 0 -8" stroke="url(#mBrass)" strokeWidth={10} fill="none" strokeLinecap="round" />
    <rect x={-112} y={-72} width={26} height={76} rx={8} fill="url(#mBrass)" {...s4} />
    {ring > 0.03 &&
      [0, 1, 2].map((i) => {
        const q = (t * 1.6 + i / 3) % 1;
        return [-1, 1].map((d) => <path key={i + '_' + d} d={`M${d * (78 + q * 90)} ${20 - q * 20}Q${d * (100 + q * 100)} 62 ${d * (78 + q * 90)} ${104 + q * 20}`} stroke="#ff8a1f" strokeWidth={10 * (1 - q) + 3} fill="none" strokeLinecap="round" opacity={cl(ring * 1.4) * (1 - q)} />);
      })}
    <g transform={`rotate(${swing})`} {...s4} strokeWidth={5}>
      <circle cy={-4} r={11} fill="url(#mBrass)" />
      <g transform={`rotate(${-swing * 1.5} 0 20)`}>
        <path d="M0 70V122" strokeWidth={8} />
        <circle cy={128} r={15} fill="url(#mBrass)" />
      </g>
      <path d="M-64 112Q-66 98 -54 90Q-44 70 -42 44Q-38 6 0 6Q38 6 42 44Q44 70 54 90Q66 98 64 112Q0 126 -64 112Z" fill="url(#mBrass)" />
      <path d="M-56 98Q0 110 56 98" fill="none" strokeWidth={4} opacity=".6" />
      <path d="M-28 34Q-26 20 -14 16" stroke="#fff" strokeWidth={8} fill="none" />
      <g transform="translate(0 56)">
        <Mug t={t} r={42} feel={feel} lx={lx} seed={9} skin="#f0c050" />
      </g>
    </g>
  </g>
);
/** how a bell swings when it is struck at the moments given: [when, how hard] */
export const struck = (t: number, hits: [number, number][]) => hits.reduce((a, [h, k]) => (t < h ? a : a + Math.sin((t - h) * 17) * 34 * k * Math.exp(-(t - h) * 2.6)), 0);
export const ringing = (t: number, hits: [number, number][]) => cl(hits.reduce((a, [h, k]) => (t < h ? a : a + k * Math.exp(-(t - h) * 2.2)), 0));

/* ------------------------------------------------------------------ the clock */
export const Clock: React.FC<{t: number; x: number; y: number; r: number; mins: number; feel?: Feel}> = ({x, y, r, mins}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={r * 0.06} cy={r * 0.1} r={r * 1.08} fill="#5b3a28" opacity=".25" />
    <circle r={r * 1.08} fill="url(#mBrass)" stroke={INK} strokeWidth={r * 0.06} />
    <circle r={r * 0.9} fill="#fffdf6" stroke={INK} strokeWidth={r * 0.03} />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-r * 0.03} y={-r * 0.84} width={r * 0.06} height={r * (i % 3 ? 0.1 : 0.17)} rx={r * 0.02} fill={NAVY} transform={`rotate(${i * 30})`} />
    ))}
    {[12, 3, 6, 9].map((n, i) => (
      <text key={n} x={[0, 0.54, 0, -0.54][i] * r} y={[-0.42, 0.1, 0.63, 0.1][i] * r} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.26} fill={NAVY}>
        {n}
      </text>
    ))}
    <rect x={-r * 0.055} y={-r * 0.5} width={r * 0.11} height={r * 0.58} rx={r * 0.05} fill={NAVY} transform={`rotate(${mins / 2})`} />
    <rect x={-r * 0.038} y={-r * 0.78} width={r * 0.076} height={r * 0.88} rx={r * 0.035} fill={RED} transform={`rotate(${mins * 6})`} />
    <circle r={r * 0.09} fill={NAVY} />
  </g>
);

/* ------------------------------------------------------------------ the giant 70, two hundred bulbs */
const D7 = 'M-250 -200H-20V-128L-120 200H-214L-122 -112H-250Z',
  D0o = 'M140 -210A118 210 0 0 1 140 210A118 210 0 0 1 140 -210Z',
  D0i = 'M140 -118A38 118 0 0 0 140 118A38 118 0 0 0 140 -118Z';
const DOTS: P[] = (() => {
  const o: P[] = [];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 13; i++) o.push([-236 + i * 17, -184 + r * 28]); // bar of the 7: 39
  for (let c = 0; c < 3; c++) for (let i = 0; i < 17; i++) o.push([mix(-108, -198, i / 16) + c * 31, mix(-98, 186, i / 16)]); // its leg: 51
  for (const [rx, ry, n] of [[103, 193, 46], [78, 164, 36], [53, 136, 28]]) for (let i = 0; i < n; i++) o.push([140 + Math.cos((i / n) * 2 * Math.PI) * rx, Math.sin((i / n) * 2 * Math.PI) * ry]); // the 0: 110
  return o;
})();
export const BULBS = DOTS.length;
/** on = 0 to 1 for every bulb; lit(i) can light single ones */
export const Sign: React.FC<{t: number; x: number; y: number; s?: number; on: number | ((i: number) => number); cloth?: number}> = ({t, x, y, s = 1, on, cloth = 0}) => {
  const f = typeof on === 'number' ? () => on : on,
    all = typeof on === 'number' ? on : DOTS.reduce((a, _, i) => a + f(i), 0) / BULBS;
  return (
    <g>
      <Glow x={x} y={y} r={620 * s} c="#ffc21f" o={all} />
      {all > 0.02 &&
        [...Array(28)].map((_, i) => (
          <rect key={i} x={-7} y={-(i % 2 ? 372 : 392) * s - 10 * sn(t, 0.9, i / 7)} width={14} height={(i % 2 ? 40 : 66) * s} rx={7} fill={i % 2 ? '#ff8a1f' : '#ffb21f'} stroke="#fff" strokeWidth={3} transform={`translate(${x} ${y}) rotate(${(i / 28) * 360})`} opacity={all} />
        ))}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <g transform="translate(10 14)" fill="#5b3a28" opacity=".3">
          <path d={D7} />
          <path d={D0o + D0i} fillRule="evenodd" />
        </g>
        <g {...s4} strokeWidth={9}>
          <path d={D7} fill={mixc('#3aa3a3', '#d4245c', all)} />
          <path d={D0o + D0i} fillRule="evenodd" fill={mixc('#3aa3a3', '#d4245c', all)} />
        </g>
        <g fill="none" stroke="#ffe9b0" strokeWidth={4} opacity=".8">
          <path d={D7} transform="translate(-135 0) scale(.955) translate(135 0)" />
        </g>
        {DOTS.map(([px, py], i) => {
          const g = cl(f(i));
          return (
            <g key={i}>
              {g > 0.05 && <circle cx={px} cy={py} r={9 + (5 + 1.5 * sn(t, 0.6, rnd(i))) * g} fill="#ffc02e" opacity={0.85 * g} />}
              <circle cx={px} cy={py} r={8.2} fill={mixc('#dfe9ec', '#fffbd6', g)} stroke={mixc('#476a74', '#ff9a14', g)} strokeWidth={2.4} />
              <circle cx={px - 2.4} cy={py - 2.8} r={2.2} fill="#fff" />
            </g>
          );
        })}
        {cloth < 1 && (
          <g transform={`translate(0 ${cloth * 620}) scale(${1 + cloth * 0.12} ${1 - cloth * 0.5})`} opacity={1 - cl(cloth * 3 - 2)}>
            <path d={`M-290 -238Q0 -262 290 -238Q${304 + sn(t, 2) * 5} 0 296 236Q250 262 200 238T100 240T0 238T-100 240T-200 238T-296 236Q-306 0 -290 -238Z`} fill="#f58ca6" {...s4} strokeWidth={7} />
            {[-210, -110, 0, 110, 205].map((q, i) => (
              <path key={i} d={`M${q} -244Q${q + 24 + sn(t, 2.2, i * 0.2) * 6} 0 ${q - 6} 234`} stroke="#c75577" strokeWidth={9} fill="none" opacity=".55" />
            ))}
          </g>
        )}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ the party room, everything pinned to the painting */
const FAIRY = [...Array(27)].map((_, i): P => {
  const x = -60 + i * 78,
    q = (i % 6) / 6;
  return [x, 20 + Math.sin(q * Math.PI) * 52];
});
/** strings of party lights and the wall lamps. power = 0 or 1 (or in between) */
export const Lights: React.FC<{t: number; power: number}> = ({t, power}) => (
  <g>
    {[[630, 356], [1292, 356]].map(([x, y]) => (
      <g key={x}>
        <path d={`M${x - 19} ${y - 27}H${x + 19}L${x + 26} ${y + 27}H${x - 26}Z`} fill="#b9bfd0" opacity={0.85 * (1 - power)} />
        <Glow x={x} y={y} r={130} c="#ffd98a" o={power * 0.8} />
      </g>
    ))}
    <ellipse cx={960} cy={93} rx={17} ry={5} fill="#b9bfd0" opacity={1 - power} />
    <path d={'M' + FAIRY.map((p) => p.join(',')).join('L')} stroke="#5a4636" strokeWidth={4} fill="none" />
    {FAIRY.map(([x, y], i) => {
      const c = ['#ff5f7a', '#ffc93a', '#35c1bd', '#5b8ef0'][i % 4],
        q = cl(power * 1.3 - rnd(i) * 0.3);
      return (
        <g key={i}>
          {q > 0 && <Glow x={x} y={y + 16} r={52 + 6 * sn(t, 0.7, i * 0.3)} c={c} o={q * 0.8} />}
          <rect x={x - 5} y={y - 3} width={10} height={9} rx={2} fill="#5a4636" />
          <ellipse cx={x} cy={y + 17} rx={9} ry={12.5} fill={mixc('#a9aebc', c, q)} stroke={INK} strokeWidth={2.6} />
          <ellipse cx={x - 3} cy={y + 13} rx={2.4} ry={4} fill="#fff" opacity=".85" />
        </g>
      );
    })}
  </g>
);
export const FLOOR = 985;
/** the sofa: the boy lounges on it, the project lives under it */
export const Sofa: React.FC<{x: number; y: number; s?: number; dent?: number}> = ({x, y, s = 1, dent = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...s4} strokeWidth={6}>
    <ellipse cy={-4} rx={370} ry={22} fill="#5b3a28" opacity=".2" stroke="none" />
    {[-300, 300].map((q) => (
      <path key={q} d={`M${q - 14} -92H${q + 14}L${q + 7} 0H${q - 7}Z`} fill="url(#mWood)" />
    ))}
    <path d="M-300 -120V-350Q-296 -392 -252 -394H252Q296 -392 300 -350V-120Z" fill="url(#mTeal)" />
    {[-190, -64, 64, 190].map((q) => (
      <circle key={q} cx={q} cy={-310} r={7} fill="#1f6e74" strokeWidth={3} />
    ))}
    <path d={`M-292 -196Q-146 ${-216 + dent * 12} 0 ${-206 + dent * 18}Q146 ${-216 + dent * 12} 292 -196V-138H-292Z`} fill="#58bdb9" />
    <path d={`M0 ${-204 + dent * 18}V-140`} strokeWidth={5} />
    <path d="M-306 -142H306V-88Q306 -80 296 -80H-296Q-306 -80 -306 -88Z" fill="url(#mTeal)" />
    {[-1, 1].map((d) => (
      <g key={d} transform={`scale(${d} 1)`}>
        <path d="M268 -84V-226Q268 -268 310 -268Q354 -268 354 -226V-84Z" fill="url(#mTeal)" />
        <circle cx={311} cy={-228} r={22} fill="#58bdb9" strokeWidth={5} />
      </g>
    ))}
  </g>
);
export const Table: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 420, h = 150}) => (
  <g transform={`translate(${x} ${y})`} {...s4} strokeWidth={5}>
    <ellipse cy={2} rx={w * 0.52} ry={14} fill="#5b3a28" opacity=".22" stroke="none" />
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * w * 0.4 - 9} ${-h}H${d * w * 0.4 + 9}L${d * w * 0.44 + 5} 0H${d * w * 0.44 - 7}Z`} fill="url(#mBrass)" />
    ))}
    <rect x={-w / 2} y={-h - 14} width={w} height={26} rx={10} fill="#fffaf0" />
    <path d={`M${-w * 0.42} ${-h - 5}H${w * 0.1}M${w * 0.2} ${-h - 4}H${w * 0.38}`} stroke="#d9cdb8" strokeWidth={3} />
  </g>
);
export const Samosa: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...s4}>
    <path d="M-34 0Q-40 -8 -30 -18L-6 -54Q0 -62 8 -54L34 -16Q42 -4 32 0Q0 8 -34 0Z" fill="#e9ab4a" />
    <path d="M-30 -8Q0 2 32 -8" stroke="#a5661f" strokeWidth={4} fill="none" />
    <path d="M-10 -38Q-2 -46 4 -40M-18 -22h8M8 -24h9M0 -14h8" stroke="#b9772a" strokeWidth={4} fill="none" />
  </g>
);
export const Plate: React.FC<{x: number; y: number; n?: number; s?: number}> = ({x, y, n = 3, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={86} ry={15} fill="#fff" {...s4} />
    <ellipse cy={-3} rx={62} ry={8} fill="#e7f1f3" />
    {[[-36, -6, -6], [34, -6, 8], [0, -10, 0]].slice(0, n).map(([a, b, c], i) => (
      <Samosa key={i} x={a} y={b} a={c} />
    ))}
  </g>
);
/** speech or thought: shut = 0..1 */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; p: number; tail?: P; think?: boolean; children?: any; c?: string}> = ({x, y, w, h, p, tail = [0, 90], think, children, c = '#fffdf6'}) => {
  const tx = cl(tail[0], -w / 2 + 70, w / 2 - 74);
  return p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      {think ? (
        [0.35, 0.65, 0.95].map((q, i) => <circle key={i} cx={tail[0] * q + (Math.sign(tail[0]) * w) / 4} cy={h / 2 + tail[1] * q} r={24 - i * 6} fill={c} stroke={INK} strokeWidth={5} />)
      ) : (
        <path d={`M${tx - 30} ${h / 2 - 10}L${tail[0]} ${h / 2 + tail[1]}L${tx + 32} ${h / 2 - 10}Z`} fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      )}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={think ? h * 0.42 : 34} fill={c} stroke={INK} strokeWidth={6} />
      {!think && <path d={`M${tx - 26} ${h / 2 - 9}H${tx + 28}`} stroke={c} strokeWidth={14} />}
      {children}
    </g>
  );
};
export const Cake: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...s4}>
    <ellipse rx={74} ry={13} fill="url(#mBrass)" />
    <path d="M-58 -4V-48Q0 -60 58 -48V-4Q0 8 -58 -4Z" fill="#fff4e0" />
    <path d="M-58 -46Q-46 -26 -34 -42Q-22 -22 -10 -42Q2 -22 14 -42Q26 -24 38 -42Q50 -26 58 -46Q0 -62 -58 -46Z" fill="#ff8fa9" />
    <path d="M-38 -54V-88Q0 -98 38 -88V-54Q0 -46 -38 -54Z" fill="#fff4e0" />
    <path d="M-38 -86Q-28 -70 -18 -84Q-8 -68 2 -84Q12 -70 22 -84Q32 -72 38 -86Q0 -98 -38 -86Z" fill="#ff8fa9" />
    <rect x={-4} y={-122} width={8} height={30} rx={3} fill="#5b8ef0" strokeWidth={3} />
    <path d={`M0 -${146 + sn(t, 0.4) * 3}Q12 -132 0 -124Q-12 -132 0 -146Z`} fill={GOLD} strokeWidth={3} />
  </g>
);

/* ------------------------------------------------------------------ the front door: the two leaves of the painting open */
const HOLE = 'M724 264Q815 304 905 254H1016Q1108 304 1198 264V888H724Z';
export const Door: React.FC<{t: number; v: View; open: number; d?: number; outside?: any; children?: any; handle?: number}> = ({t, v, open, d = 1, outside, children, handle = 0}) => (
  <Place id="hall" v={v} d={d}>
    <defs>
      <clipPath id="hole">
        <path d={HOLE} />
      </clipPath>
      <clipPath id="leafL">
        <rect x={724} y={250} width={237} height={640} />
      </clipPath>
      <clipPath id="leafR">
        <rect x={961} y={250} width={238} height={640} />
      </clipPath>
    </defs>
    {open > 0.005 && (
      <g clipPath="url(#hole)">
        <Pic id="gate" x={420} y={210} w={1240} />
        <Glow x={960} y={560} r={620} c="#fff3c4" o={0.75} />
        {outside}
        {[0, 1].map((i) => {
          const k = 1 - open * 0.8,
            hx = i ? 1198 : 724;
          return (
            <g key={i} transform={`translate(${hx} 0) scale(${k} 1) translate(${-hx} 0)`}>
              <g clipPath={`url(#leaf${i ? 'R' : 'L'})`}>
                <Pic id="hall" x={-96} y={-54} w={2112} />
                <rect x={720} y={250} width={480} height={640} fill="#0c4a4e" opacity={0.3 * open} />
              </g>
            </g>
          );
        })}
      </g>
    )}
    {[602, 1318].map((x) => (
      <path key={x} d={`M${x - 16} 326Q${x} 322 ${x + 16} 326L${x + 26} 379Q${x} 386 ${x - 26} 379Z`} fill="#b9bfd0" opacity=".85" />
    ))}
    {handle !== 0 &&
      [-1, 1].map((d) => (
        <g key={d} transform={`translate(${960 + d * 26} 649) scale(${d * 0.6} 0.6)`} {...s4} strokeWidth={3}>
          {d < 0 && <rect x={20} y={-24} width={84} height={48} fill="#5fa39a" stroke="none" />}
          <path d="M-24 -92Q-24 -104 -12 -106Q0 -126 12 -106Q24 -104 24 -92V74Q24 86 12 88Q0 106 -12 88Q-24 86 -24 74Z" fill="url(#mBrass)" transform="scale(.92 1)" />
          <path d="M-13 -84V68H13V-84Z" fill="none" strokeWidth={2} opacity=".5" />
          <g transform={`rotate(${(d < 0 ? handle : 0) * 32})`}>
            <path d="M0 -12Q22 -14 40 -9Q62 -3 84 -9Q98 -10 98 2Q96 13 80 11Q56 13 34 9Q18 12 0 12Z" fill="url(#mBrass)" />
            <circle r={18} fill="url(#mBrass)" />
            <path d="M22 -5Q50 2 84 -3" stroke="#fff3c4" strokeWidth={4} fill="none" />
          </g>
        </g>
      ))}
    {children}
  </Place>
);

/* ------------------------------------------------------------------ the exercise bike. All in the pixels of the boy's picture, his hips at 0,0 */
export const WHEEL: P = [700, 372];
const CRANK: P = [128, 408],
  CR = 88;
const KURTA = '#f5a80c',
  CREAM = '#f3ecd6',
  SHOE = '#b7642c';
const tube = (a: P, b: P, w: number, c = '#35a7a5', hi = '#a5e6e0') => (
  <g strokeLinecap="round" key={a.join() + b.join()}>
    <path d={`M${a}L${b}`} stroke={INK} strokeWidth={w + 10} />
    <path d={`M${a}L${b}`} stroke={c} strokeWidth={w} />
    <path d={`M${a}L${b}`} stroke={hi} strokeWidth={w * 0.22} transform={`translate(${-w * 0.16} ${-w * 0.2})`} />
  </g>
);
/** ang = how far the coil has turned (0: it stands upright, facing the field); the pedals turn half as fast */
export const Bike: React.FC<{t: number; x: number; y: number; s?: number; ang: number; w: number; rider?: Mood | null; coil?: number; magnets?: number; field?: number; load?: number; tag?: boolean; lean?: number; sweatN?: number; close?: boolean; lx?: number; ly?: number}> = ({
  t, x, y, s = 1, ang, w, rider = 'calm', coil = 0, magnets = 0, field = 0, load = 0, tag, lean = 0, sweatN = 0, close, lx = 0.6, ly = 0,
}) => {
  const cr = ang / 2 + 0.6,
    bob = rider ? Math.sin(cr * 2) * 5 : 0,
    ped = (k: number): P => [CRANK[0] + Math.sin(cr + k) * CR, CRANK[1] - Math.cos(cr + k) * CR],
    e = Math.sin(ang) * cl(w / 4), // size and sign of the EMF: the same function as the graph
    on = glow(e * 2.6);
  const leg = (foot: P, dark: boolean) => {
    const hip: P = [8, 4 + bob],
      ank: P = [foot[0] - 28, foot[1] - 52],
      a = 262,
      b = 262,
      dx = ank[0] - hip[0],
      dy = ank[1] - hip[1],
      d = Math.min(Math.hypot(dx, dy), a + b - 2),
      g = Math.atan2(dy, dx) - Math.acos((d * d + a * a - b * b) / (2 * d * a)),
      kn: P = [hip[0] + Math.cos(g) * a, hip[1] + Math.sin(g) * a],
      path = `M${hip}L${kn}L${ank}`;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d={`M${ank}L${foot[0] - 18} ${foot[1] - 26}`} stroke={INK} strokeWidth={42} />
        <path d={`M${ank}L${foot[0] - 18} ${foot[1] - 26}`} stroke={dark ? '#b87a4b' : '#d18f5c'} strokeWidth={32} />
        <path d={path} fill="none" stroke={INK} strokeWidth={92} />
        <path d={path} fill="none" stroke={dark ? '#d8ceb2' : CREAM} strokeWidth={81} />
        {!dark && <path d={path} fill="none" stroke="#cfc2a0" strokeWidth={17} transform="translate(-24 6)" opacity=".7" />}
        <g transform={`translate(${foot[0]} ${foot[1]})`} {...s4} strokeWidth={6}>
          <path d="M-58 -4V-36Q-46 -48 -22 -42Q0 -26 40 -26Q66 -20 66 -4Z" fill={dark ? '#8f4a1d' : SHOE} />
          <path d="M-58 -10H66" strokeWidth={5} />
          <path d="M-8 -36Q2 -28 18 -27" fill="none" strokeWidth={5} />
        </g>
      </g>
    );
  };
  const pedal = (p: P, dark: boolean) => (
    <g>
      <path d={`M${CRANK}L${p}`} stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d={`M${CRANK}L${p}`} stroke={dark ? '#8ea0aa' : '#d3dee4'} strokeWidth={20} strokeLinecap="round" />
      <rect x={p[0] - 44} y={p[1] - 3} width={92} height={20} rx={7} fill="#3a4d59" stroke={INK} strokeWidth={5} />
    </g>
  );
  const [wx, wy] = WHEEL,
    A: P = [Math.sin(ang) * 148, -Math.cos(ang) * 148];
  const H = hOf('boypedal', 716);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {!close && <ellipse cx={380} cy={604} rx={620} ry={26} fill="#5b3a28" opacity=".25" />}
      {!close && pedal(ped(Math.PI), true)}
      {!close && rider && leg(ped(Math.PI), true)}
      {/* frame */}
      {!close && (
        <g>
          <rect x={-120} y={566} width={210} height={34} rx={14} fill="url(#mSteel)" {...s4} strokeWidth={6} />
          <rect x={600} y={566} width={210} height={34} rx={14} fill="url(#mSteel)" {...s4} strokeWidth={6} />
          {tube([-10, 560], [128, 408], 30)}
          {tube([-6, 120], [128, 408], 34)}
          {tube([128, 408], [420, 470], 36)}
          {tube([420, 470], [700, 560], 34)}
          {tube([-10, 560], [700, 560], 22, '#c4d0d6', '#fff')}
          {tube([420, 470], [396, -30], 34)}
          <path d="M396 -30Q420 -66 470 -62L548 -88" stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
          <path d="M396 -30Q420 -66 470 -62L548 -88" stroke="#3a4d59" strokeWidth={19} fill="none" strokeLinecap="round" />
          <g transform="translate(392 -118) rotate(-12)" {...s4} strokeWidth={5}>
            <rect x={-54} y={-40} width={108} height={66} rx={12} fill="#3a4d59" />
            <rect x={-43} y={-30} width={86} height={45} rx={7} fill={w > 0.1 ? '#c9f7d6' : '#cfe0e7'} strokeWidth={3} />
            <Txt x={0} y={6} s={32} c={NAVY}>
              {`${Math.round(w * 9)}`}
            </Txt>
          </g>
        </g>
      )}
      {/* the wheel, with the coil on it, seen along the axle */}
      {tube([wx, wy], [wx, 560], 26, '#c4d0d6', '#fff')}
      <path d={`M${CRANK[0]} ${CRANK[1] - 62}L${wx} ${wy - 44}M${CRANK[0]} ${CRANK[1] + 62}L${wx} ${wy + 44}`} stroke={INK} strokeWidth={9} opacity={close ? 0 : 0.8} />
      <g transform={`translate(${wx} ${wy})`}>
        <circle r={172} fill="#fff" opacity=".6" />
        <circle r={166} fill="none" stroke={INK} strokeWidth={30} />
        <circle r={166} fill="none" stroke="#c4d0d6" strokeWidth={19} />
        <circle r={171} fill="none" stroke="#fff" strokeWidth={5} opacity=".8" />
        <g transform={`rotate(${(ang * 180) / Math.PI})`}>
          {[30, 90, 150].map((g) => (
            <rect key={g} x={-154} y={-5} width={308} height={10} fill="#dfe8ec" stroke={INK} strokeWidth={3} transform={`rotate(${g})`} />
          ))}
        </g>
        {field > 0 &&
          [-125, -75, -25, 25, 75, 125].map((q) => {
            const thru = Math.abs(q) < 146 * Math.abs(Math.cos(ang)),
              X0 = -236,
              X1 = 236;
            return (
              <g key={q} opacity={field} strokeLinecap="round" fill="none">
                <path d={`M${X0} ${q}H${X1}`} stroke="#fff" strokeWidth={13} opacity=".7" />
                <path d={`M${X0} ${q}H${X1}`} stroke={thru ? '#ff8a1f' : '#f3c48e'} strokeWidth={7} />
                <path d={`M${168} ${q - 12}l14 12l-14 12`} stroke={thru ? '#ff8a1f' : '#f3c48e'} strokeWidth={7} strokeLinejoin="round" />
              </g>
            );
          })}
        {coil > 0 && (
          <g transform={`scale(${coil})`}>
            <g transform={`rotate(${(ang * 180) / Math.PI})`}>
              <rect x={-15} y={-150} width={30} height={300} rx={14} fill="url(#mCopper)" {...s4} strokeWidth={6} />
              {[...Array(13)].map((_, i) => (
                <path key={i} d={`M-13 ${-126 + i * 21}H13`} stroke="#8f3f16" strokeWidth={4} />
              ))}
              {on > 0.03 && <rect x={-13} y={-148} width={26} height={296} rx={13} fill="#fff27a" opacity={on * 0.75} />}
            </g>
            {/* the two sides of the coil, end on: a dot comes out at us, a cross goes in */}
            {[1, -1].map((d) => {
              const o = e * d > 0;
              return (
                <g key={d} transform={`translate(${A[0] * d} ${A[1] * d}) scale(${close ? 0.62 + 0.5 * on : 0.6})`}>
                  {close && d > 0 && <circle r={47} fill="#e6336b" stroke={INK} strokeWidth={5} />}
                  <circle r={32} fill={on > 0.05 ? (o ? '#fff27a' : '#bfe9ff') : '#f3e2d0'} stroke={INK} strokeWidth={6} />
                  {on > 0.05 && (o ? <circle r={11} fill={INK} /> : <path d="M-13 -13L13 13M13 -13L-13 13" stroke={INK} strokeWidth={8} strokeLinecap="round" />)}
                </g>
              );
            })}
          </g>
        )}
        <circle r={30} fill="url(#mBrass)" stroke={INK} strokeWidth={5} />
        <circle r={16} fill="url(#mSteel)" stroke={INK} strokeWidth={4} />
      </g>
      {magnets > 0 &&
        [-1, 1].map((d) => (
          <g key={d} transform={`translate(${wx + d * (262 + (1 - magnets) * 620)} ${wy})`} {...s4} strokeWidth={6}>
            <path d={`M${-d * 26} -150Q${-d * 58} 0 ${-d * 26} 150H${d * 44}V-150Z`} fill={d < 0 ? 'url(#mRed)' : 'url(#mBlue)'} />
            <rect x={d > 0 ? 20 : -46} y={150} width={26} height={44} fill="url(#mSteel)" strokeWidth={5} />
            <g stroke="none"><Txt x={d * 6} y={22} s={64}>
              {d < 0 ? 'N' : 'S'}
            </Txt></g>
          </g>
        ))}
      {!close && (
        <g>
          <g transform={`rotate(${(cr * 180) / Math.PI} ${CRANK})`}>
            <circle cx={CRANK[0]} cy={CRANK[1]} r={62} fill="#dfe8ec" stroke={INK} strokeWidth={7} />
            {[0, 60, 120, 180, 240, 300].map((g) => (
              <circle key={g} cx={CRANK[0] + Math.cos((g * Math.PI) / 180) * 38} cy={CRANK[1] + Math.sin((g * Math.PI) / 180) * 38} r={10} fill="#8ea0aa" stroke={INK} strokeWidth={3} />
            ))}
          </g>
          {pedal(ped(0), false)}
          <circle cx={CRANK[0]} cy={CRANK[1]} r={17} fill="url(#mSteel)" stroke={INK} strokeWidth={5} />
          <path d={`M-128 66Q-128 34 -70 32H52Q100 34 106 58Q60 76 26 82L-30 96Q-120 104 -128 66Z`} fill="#3a4d59" {...s4} strokeWidth={6} />
          {rider && leg(ped(0), false)}
          {rider && (
            <g transform={`translate(0 ${bob}) rotate(${lean + Math.sin(cr * 2 + 0.8) * 1.2 * cl(w)})`}>
              <Kid t={t} id="boypedal" x={-118 + 358} y={-540 + H} gh={1322} mood={rider} lx={lx} ly={ly} />
              {/* the hem of his kurta covers the join */}
              <path d="M-112 -44Q-122 26 -88 62Q-30 84 40 62Q112 44 134 10Q132 -20 124 -46Q60 -8 -20 -14Q-80 -20 -112 -44Z" fill={KURTA} />
              <path d="M-112 -44Q-122 26 -88 62Q-30 84 40 62Q112 44 134 10Q132 -20 124 -46" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
              <path d="M-80 48Q-28 66 34 48Q84 34 118 12" stroke="#c97a08" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".7" />
              {[...Array(sweatN)].map((_, i) => {
                const q = (t * 1.3 + i * 0.37) % 1;
                return <path key={i} d="M0 -16C8 -4 11 2 11 7A11 11 0 0 1 -11 7C-11 2 -8 -4 0 -16Z" fill="#8fd6f5" stroke="#2f7fa5" strokeWidth={3} transform={`translate(${240 - q * 190 - i * 26} ${-490 - Math.sin(q * Math.PI) * 90 + i * 14}) rotate(${-50 - q * 60})`} opacity={1 - q} />;
              })}
            </g>
          )}
          {load > 0 && (
            <g transform={`translate(${wx} ${wy}) rotate(${sn(t, 0.5) * 4})`} opacity={cl(load * 3)}>
              <path d="M120 -186A222 222 0 0 0 -150 -164" fill="none" stroke="#fff" strokeWidth={50} />
              <path d="M120 -186A222 222 0 0 0 -150 -164" fill="none" stroke="#7b4dd6" strokeWidth={36} />
              <path d="M-210 -106L-190 -196L-122 -134Z" fill="#7b4dd6" stroke="#fff" strokeWidth={9} strokeLinejoin="round" paintOrder="stroke" />
            </g>
          )}
          {tag && (
            <g transform={`translate(520 -96) rotate(${10 + sn(t, 1.6) * 8})`} {...s4} strokeWidth={5}>
              <path d="M0 0L20 40" />
              <path d="M-34 52L14 34L78 58L64 132L-44 118Z" fill="#fff3b8" />
              <g stroke="none"><Txt x={18} y={98} s={36} c={RED}>
                NEW
              </Txt></g>
            </g>
          )}
        </g>
      )}
    </g>
  );
};
/** a coat: k picks its cut and colour */
export const Coat: React.FC<{x: number; y: number; s?: number; a?: number; k: number}> = ({x, y, s = 1, a = 0, k}) => {
  const c = ['#4b7bd8', '#ef6b4a', '#8e62c9', '#f2b8c6', '#5fae57', '#e6336b', '#c98a52', '#2f5f8f', '#f5c04a'][k % 9];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...s4} strokeWidth={6}>
      <path d="M-104 -40Q-140 60 -132 170L-92 176Q-88 90 -72 30Z" fill={c} />
      <path d="M104 -40Q140 60 132 170L92 176Q88 90 72 30Z" fill={c} />
      <path d="M-40 -92Q-96 -80 -106 -36Q-84 60 -98 236Q0 262 98 236Q84 60 106 -36Q96 -80 40 -92Q0 -66 -40 -92Z" fill={c} />
      <path d="M-40 -92Q-96 -80 -106 -36Q-84 60 -98 236Q0 262 98 236Q84 60 106 -36Q96 -80 40 -92Q0 -66 -40 -92Z" fill="url(#mBody)" stroke="none" />
      <path d="M-40 -92Q-30 -30 0 10Q30 -30 40 -92Q0 -66 -40 -92Z" fill={k % 2 ? '#fff4e0' : '#ffe0a3'} />
      <path d="M0 10V246M-62 130H-24M24 130H62" fill="none" strokeWidth={5} />
      {[50, 104, 158].map((q) => (
        <circle key={q} cx={13} cy={q} r={6.5} fill={GOLD} strokeWidth={3} />
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ a coil on a spindle between two magnets, seen a little from above.
   Field from left (N) to right (S). a = turn of the coil: 0 faces the field, 90 degrees is edge on. Flux = cos a, EMF = sin a. */
export const Spin: React.FC<{t: number; x: number; y: number; s?: number; a: number; w: number; field?: number; guests?: number}> = ({t, x, y, s = 1, a, w, field = 1}) => {
  const R = 190,
    H = 150,
    pj = (X: number, Y: number, Z: number): P => [X + Z * 0.42, -Y + Z * 0.46],
    dx = Math.sin(a),
    dz = Math.cos(a),
    e = Math.sin(a) * cl(w / 4),
    on = glow(e * 2.6);
  const loop = (k: number) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([q, h]) => pj(dx * R * q * k, H * h * k, dz * R * q * k));
  const lines = [-0.78, -0.26, 0.26, 0.78].flatMap((z) => [-0.7, 0, 0.7].map((h) => ({z: z * R, h: h * H})));
  const hit = (z: number) => (Math.abs(dz) > 0.02 ? (z / dz) * dx : 1e9),
    thru = (z: number) => Math.abs(dz) * R > Math.abs(z);
  const Line = ({z, h, part}: {z: number; h: number; part: 0 | 1}) => {
    const through = thru(z),
      X = through ? hit(z) : 0,
      [x0, y0] = pj(part ? X : -330, h, z),
      [x1, y1] = pj(part ? 330 : X, h, z);
    return (
      <g strokeLinecap="round" fill="none">
        <path d={`M${x0} ${y0}L${x1} ${y1}`} stroke="#fff" strokeWidth={12} opacity=".6" />
        <path d={`M${x0} ${y0}L${x1} ${y1}`} stroke={through ? '#ff8a1f' : '#e9bd8b'} strokeWidth={through ? 8 : 5} />
        {part === 1 && <path d={`M${x1 - 40} ${y1 - 11}l14 11l-14 11`} stroke={through ? '#ff8a1f' : '#e9bd8b'} strokeWidth={7} strokeLinejoin="round" />}
      </g>
    );
  };
  const L = loop(1),
    l2 = loop(0.86),
    path = (q: P[]) => 'M' + q.map((p) => p.map((j) => j.toFixed(1)).join(',')).join('L') + 'Z';
  // which lines run in front of the coil: those whose right-hand part is nearer to us
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={206} rx={500} ry={108} fill="#5b3a28" opacity=".22" />
      <ellipse cx={0} cy={186} rx={480} ry={100} fill="url(#mBrass)" {...s4} strokeWidth={6} />
      <ellipse cx={0} cy={174} rx={456} ry={90} fill="#fff6e2" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={174} rx={208} ry={46} fill="#ffe3b0" stroke="#e3a636" strokeWidth={5} />
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 400} 0)`} {...s4} strokeWidth={7}>
          <path d={`M${-60} ${-196}L${24} ${-236}L${84} ${-196 - 0}V176L${0} 190L${-60} 176Z`} fill={d < 0 ? 'url(#mRed)' : 'url(#mBlue)'} />
          <path d={`M-60 -196L24 -236L84 -196L0 -168Z`} fill={d < 0 ? '#ffb3a4' : '#a9d2f8'} />
          <path d="M0 -168V188" opacity=".35" />
          <g stroke="none"><Txt x={d < 0 ? 42 : -30} y={34} s={78}>
            {d < 0 ? 'N' : 'S'}
          </Txt></g>
        </g>
      ))}
      <path d="M0 -208V172" stroke={INK} strokeWidth={20} strokeLinecap="round" />
      <path d="M0 -208V172" stroke="#c4d0d6" strokeWidth={11} strokeLinecap="round" />
      <g opacity={field}>
        {lines.filter((q) => q.z < 0 || thru(q.z)).map((q, i) => (
          <Line key={i} {...q} part={0} />
        ))}
        {lines.filter((q) => q.z < 0 && !thru(q.z)).map((q, i) => (
          <Line key={i} {...q} part={1} />
        ))}
      </g>
      <path d={path(L) + path(l2.slice().reverse())} fillRule="evenodd" fill="url(#mCopper)" {...s4} strokeWidth={6} />
      <path d={path(loop(0.93))} fill="none" stroke="#8f3f16" strokeWidth={4} />
      <path d={path(l2)} fill="#ffb347" opacity={0.42 * Math.abs(dz)} />
      {on > 0.03 && <path d={path(loop(0.93))} fill="none" stroke="#fff27a" strokeWidth={14} strokeLinejoin="round" opacity={on} />}
      <g opacity={field}>
        {lines.filter((q) => thru(q.z)).map((q, i) => (
          <Line key={i} {...q} part={1} />
        ))}
        {lines.filter((q) => q.z >= 0 && !thru(q.z)).map((q, i) => (
          <g key={i}>
            <Line {...q} part={0} />
            <Line {...q} part={1} />
          </g>
        ))}
        {lines.filter((q) => thru(q.z)).map((q, i) => {
          const [cx, cy] = pj(hit(q.z), q.h, q.z);
          return <circle key={i} cx={cx} cy={cy} r={11} fill="#fff" stroke="#ff8a1f" strokeWidth={6} />;
        })}
      </g>
      <g transform="translate(0 -232)" {...s4}>
        <circle r={15} fill="url(#mBrass)" />
      </g>
    </g>
  );
};
export const linesThrough = (a: number) => [-0.78, -0.26, 0.26, 0.78].filter((z) => Math.abs(Math.cos(a)) > Math.abs(z)).length * 3;

/** a paper graph that is drawn by the coil itself: f(time) is the same function that turns the coil */
export const Graph: React.FC<{t: number; a: number; x: number; y: number; w: number; h: number; span?: number; rows: {f: (t: number) => number; c: string; name: string}[]; p?: number; from: number}> = ({t, x, y, w, h, span = 4, rows, p = 1, from}) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={24} fill="#fffdf6" stroke={INK} strokeWidth={6} />
      {rows.map((r, k) => {
        const H = h / rows.length,
          cy = -h / 2 + H * (k + 0.5),
          x0 = -w / 2 + 40,
          W = w - 80,
          pts: string[] = [];
        for (let i = 0; i <= 120; i++) {
          const tt = t - span * (1 - i / 120) * 0.86;
          if (tt < from) continue;
          pts.push(`${(x0 + (i / 120) * W * 0.86).toFixed(1)},${(cy - r.f(tt) * H * 0.26).toFixed(1)}`);
        }
        const now = r.f(t);
        return (
          <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={`M${x0} ${cy}H${x0 + W}`} stroke="#b8c6cf" strokeWidth={4} />
            {pts.length > 1 && <path d={'M' + pts.join('L')} stroke={r.c} strokeWidth={10} />}
            <circle cx={x0 + W * 0.86} cy={cy - now * H * 0.26} r={15} fill={r.c} stroke="#fff" strokeWidth={5} />
            <text x={x0 + 4} y={cy - H * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={Math.min(38, H * 0.2)} fill={r.c}>
              {r.name}
            </text>
          </g>
        );
      })}
    </g>
  );

/* ------------------------------------------------------------------ Grandma's car, driving to the left */
export const Car: React.FC<{t: number; x: number; y: number; s?: number; roll: number; children?: any; honk?: number}> = ({t, x, y, s = 1, roll, children, honk = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 0.34) * 1.6}) scale(${s})`} {...s4} strokeWidth={7}>
    <ellipse cy={6} rx={430} ry={24} fill="#5b3a28" opacity=".28" stroke="none" />
    <path d="M-196 -186L-120 -322Q-104 -344 -72 -344H180Q214 -344 232 -318L300 -186Z" fill="#fdf6e6" />
    <defs>
      <clipPath id="carwin">
        <path d="M44 -196V-314H172Q194 -314 206 -296L258 -196Z" />
      </clipPath>
    </defs>
    <path d="M-160 -196L-104 -298Q-94 -314 -74 -314H22V-196ZM44 -196V-314H172Q194 -314 206 -296L258 -196Z" fill="#cdeaf4" />
    <g clipPath="url(#carwin)">{children}</g>
    <path d="M-70 -300L-116 -206" stroke="#fff" strokeWidth={9} opacity=".7" />
    <path d="M44 -196V-314H172Q194 -314 206 -296L258 -196Z" fill="none" />
    <path d="M-404 -62Q-410 -140 -352 -154Q-262 -176 -196 -190H300Q382 -182 396 -142Q408 -96 400 -58Q396 -44 376 -44H-384Q-402 -46 -404 -62Z" fill="#f3b02c" />
    <path d="M-394 -108H398" stroke="#fff4c9" strokeWidth={7} opacity=".9" />
    <path d="M32 -190V-52M-150 -140H-118M70 -140H102" fill="none" strokeWidth={5} />
    <ellipse cx={-384} cy={-116} rx={17} ry={24} fill="#fff8d0" />
    <rect x={380} y={-132} width={22} height={34} rx={8} fill={RED} />
    <rect x={-420} y={-70} width={74} height={26} rx={11} fill="url(#mSteel)" />
    <rect x={344} y={-70} width={74} height={26} rx={11} fill="url(#mSteel)" />
    {[-242, 238].map((q) => (
      <g key={q} transform={`translate(${q} -46)`}>
        <path d="M-84 0A84 84 0 0 1 84 0Z" fill="#4a3426" />
        <circle r={62} fill="#3b3f49" />
        <g transform={`rotate(${-roll})`}>
          <circle r={36} fill="url(#mSteel)" strokeWidth={5} />
          {[0, 60, 120].map((g) => (
            <path key={g} d="M-34 0H34" transform={`rotate(${g})`} strokeWidth={5} />
          ))}
        </g>
      </g>
    ))}
    {honk > 0 &&
      [0, 1, 2].map((i) => (
        <path key={i} d={`M${-436 - i * 38 - honk * 20} ${-150 - i * 20}Q${-466 - i * 40 - honk * 20} -110 ${-436 - i * 38 - honk * 20} ${-70 + i * 20}`} stroke="#ff7a1f" strokeWidth={13} fill="none" opacity={cl(honk * 1.6 - i * 0.25)} />
      ))}
  </g>
);

/* ------------------------------------------------------------------ the revolving door: panels that really turn, in the painted drum */
export const Revolve: React.FC<{t: number; v: View; d?: number; a: number; guests?: (behind: boolean) => any; children?: any}> = ({v, d = 1, a, guests, children}) => {
  const X = 961,
    R = 262,
    top = 262,
    bot = 846,
    leaf = [0, 1, 2, 3].map((i) => {
      const g = a + (i * Math.PI) / 2;
      return {x: Math.sin(g) * R, z: Math.cos(g)};
    });
  const Panel = ({x, z, k}: {x: number; z: number; k: number}) => {
    const y0 = top + z * 26,
      y1 = bot + z * 22;
    return (
      <g key={k} {...s4} strokeWidth={5}>
        <path d={`M${X} ${top}L${X + x} ${y0}V${y1}L${X} ${bot}Z`} fill="#dff5fa" fillOpacity={0.42} stroke={INK} strokeWidth={22} />
        <path d={`M${X} ${top}L${X + x} ${y0}V${y1}L${X} ${bot}Z`} fill="none" stroke="#d6a445" strokeWidth={13} />
        <path d={`M${X} 590L${X + x} ${590 + z * 24}`} stroke={INK} strokeWidth={17} />
        <path d={`M${X} 590L${X + x} ${590 + z * 24}`} stroke="#f0c766" strokeWidth={9} />
      </g>
    );
  };
  return (
    <Place id="revolve" v={v} d={d}>
      <defs>
        <clipPath id="drum">
          <path d="M656 272Q961 208 1268 272V850Q961 912 656 850Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#drum)">
        <Pic id="gate" x={-560} y={-60} w={2060} />
        <rect x={650} y={200} width={630} height={720} fill="#f3fbf6" opacity=".45" />
        <ellipse cx={961} cy={862} rx={312} ry={46} fill="#f6ead2" />
        {leaf.filter((q) => q.z <= 0).map((q, i) => (
          <Panel key={i} {...q} k={i} />
        ))}
        {guests?.(true)}
        {leaf.filter((q) => q.z > 0).map((q, i) => (
          <Panel key={i} {...q} k={i} />
        ))}
        {guests?.(false)}
        <rect x={X - 13} y={230} width={26} height={640} rx={12} fill="url(#mBrass)" {...s4} strokeWidth={5} />
        <path d="M688 300V830M720 290V838M1236 300V830" stroke="#fff" strokeWidth={9} opacity=".55" />
      </g>
      <path d="M656 272V850M1268 272V850" stroke="#8d5f1c" strokeWidth={12} />
      <path d="M656 850Q961 912 1268 850" stroke="#c98f35" strokeWidth={15} fill="none" />
      <path d="M656 272Q961 208 1268 272" stroke="#8d5f1c" strokeWidth={8} fill="none" />
      {children}
    </Place>
  );
};
/** a big generator: something turns the wheel on the left, the wheel turns the magnet on the right, the coils around it stand still */
export const Turbine: React.FC<{t: number; x: number; y: number; s?: number; steam?: boolean; p: number}> = ({t, x, y, s = 1, steam, p}) => {
  const a = t * (steam ? 420 : 300),
    e = Math.sin((a * Math.PI) / 180);
  return p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * p})`}>
      <rect x={-330} y={-190} width={660} height={380} rx={40} fill="#fffdf6" stroke={INK} strokeWidth={8} />
      <rect x={-316} y={-176} width={632} height={352} rx={30} fill={steam ? '#ffe9d6' : '#d8f1fb'} />
      <rect x={-170} y={-13} width={330} height={26} rx={8} fill="url(#mSteel)" {...s4} />
      {/* what pushes */}
      {[...Array(12)].map((_, i) => {
        const q = (t * 1.5 + i / 12) % 1;
        return steam ? (
          <circle key={i} cx={-316 + q * 210} cy={-96 + rnd(i) * 40 - q * 20} r={13 + q * 20} fill="#fff" stroke="#c9b3a0" strokeWidth={3} opacity={1 - q * 0.8} />
        ) : (
          <path key={i} d="M0 -15C8 -4 11 2 11 7A11 11 0 0 1 -11 7C-11 2 -8 -4 0 -15Z" fill="#3fa9e0" stroke="#fff" strokeWidth={3} transform={`translate(${-262 + rnd(i) * 26 - q * 6} ${-166 + q * 260}) scale(1.4)`} />
        );
      })}
      <g transform={`translate(-170 0) rotate(${-a})`} {...s4} strokeWidth={5}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((g) => (
          <path key={g} d="M-12 -34Q-34 -92 4 -122Q26 -86 12 -34Z" fill={steam ? '#f08a4a' : '#4b9fe0'} transform={`rotate(${g})`} />
        ))}
        <circle r={38} fill="url(#mSteel)" />
      </g>
      {/* the generator */}
      <g transform="translate(150 0)" {...s4} strokeWidth={6}>
        <circle r={142} fill="url(#mSteel)" />
        <circle r={112} fill="#fff8ea" />
        {[0, 90, 180, 270].map((g) => (
          <g key={g} transform={`rotate(${g})`}>
            <rect x={-42} y={-138} width={84} height={38} rx={10} fill="url(#mCopper)" />
            <path d="M-26 -136V-102M-9 -136V-102M9 -136V-102M26 -136V-102" stroke="#8f3f16" strokeWidth={4} />
            <rect x={-40} y={-136} width={80} height={34} rx={9} fill="#fff27a" stroke="none" opacity={0.75 * Math.abs(g % 180 ? Math.cos((a * Math.PI) / 180) : e)} />
          </g>
        ))}
        <g transform={`rotate(${a})`}>
          <path d="M-26 0V-74Q0 -92 26 -74V0Z" fill="url(#mRed)" />
          <path d="M-26 0V74Q0 92 26 74V0Z" fill="url(#mBlue)" />
          <g stroke="none"><Txt x={0} y={-36} s={36}>
            N
          </Txt></g>
          <g stroke="none"><Txt x={0} y={62} s={36}>
            S
          </Txt></g>
        </g>
      </g>
    </g>
  );
};
/** beads of current that run round the painted copper rings of the coil world. dir = 1 clockwise as we look, -1 the other way */
export const RingRun: React.FC<{t: number; q: number; on: number; dir: number; n?: number}> = ({q, on, dir, n = 11}) =>
  on <= 0.03 ? null : (
    <g>
      {[...Array(n)].map((_, i) => {
        const k = Math.pow((i + 0.5) / n, 1.5),
          r = mix(222, 900, k),
          cy = mix(648, 505, k),
          a0 = Math.PI * 0.82,
          a1 = Math.PI * 2.18;
        return (
          <g key={i}>
            <path d={`M${960 + Math.cos(a0) * r} ${cy + Math.sin(a0) * r}A${r} ${r} 0 1 1 ${960 + Math.cos(a1) * r} ${cy + Math.sin(a1) * r}`} fill="none" stroke="#fff27a" strokeWidth={mix(5, 30, k)} opacity={on * 0.6} strokeLinecap="round" />
            {[0, 1, 2, 3].map((j) => {
              const f = (((q * 2.4 * dir + j / 4 + i * 0.13) % 1) + 1) % 1,
                g = mix(a0, a1, f);
              return (
                <path key={j} d="M-13 -17L12 0L-13 17Z" fill="#fff" stroke={NAVY} strokeWidth={4} transform={`translate(${960 + Math.cos(g) * r} ${cy + Math.sin(g) * r}) rotate(${(g * 180) / Math.PI + (dir > 0 ? 90 : -90)}) scale(${mix(0.4, 2.1, k)})`} opacity={cl(on * 1.6) * cl(Math.sin(f * Math.PI) * 5)} />
              );
            })}
          </g>
        );
      })}
    </g>
  );
export {eio};
export type {Mood};

/* ------------------------------------------------------------------ whole rooms, used at many framings */
/** somebody holds the left (S) end of the magnet of a Rig that stands at x, y with scale s */
export const Holder: React.FC<{t: number; pos: Path; x: number; y: number; s: number; k: number; lazy?: boolean; mood?: Mood; lx?: number; ly?: number; back?: number; a?: number}> = ({t, pos, x, y, s, k, lazy, mood = 'calm', lx = 0.8, ly = 0.2, back: b = 0, a = 0}) => {
  const hx = x + (pos(t) - 188) * s - b,
    [W, H, px, py] = lazy ? [813, 1138, 768, 186] : [861, 1252, 782, 322];
  return <Kid t={t} id={lazy ? 'boyreach' : 'boypush'} x={hx - (px - W / 2) * k} y={y + (H - py) * k} gh={1322 * k} mood={mood} lx={lx} ly={ly} a={a} />;
};
export const SOFA: P = [500, 985],
  DESK: P = [1400, 1000];
export const RIGS = 0.5,
  RIGY = 1000 - 304 - 116;
export const SIGN: P = [962, 548];
/** the party room. Everything is pinned to the painting, so it can be filmed from anywhere */
export const Room: React.FC<{
  t: number; v: View; power?: number; sign?: number | ((i: number) => number); cloth?: number; lounge?: Mood | null; sofa?: boolean; lx?: number; ly?: number; pos?: Path | null; feel?: Feel; bulb?: Feel; hat?: number;
  behind?: any; children?: any; shut?: number;
}> = ({t, v, power = 0, sign = 0, cloth = 1, lounge = null, sofa = true, lx = 0.5, ly = 0, pos = null, feel, bulb, hat, behind, children, shut = 0}) => (
  <Place id="party" v={v} d={1}>
    <Lights t={t} power={power} />
    <Sign t={t} x={SIGN[0]} y={SIGN[1]} s={0.92} on={sign} cloth={cloth} />
    {behind}
    {sofa && <Sofa x={SOFA[0]} y={SOFA[1]} s={0.8} dent={lounge ? 1 : 0} />}
    {lounge && <Kid t={t} id="boylounge" x={SOFA[0] - 8} y={SOFA[1] + 10} gh={651} mood={lounge} lx={lx} ly={ly} shut={shut} />}
    {pos && (
      <g>
        <Table x={DESK[0]} y={DESK[1]} w={500} h={290} />
        <Rig t={t} x={DESK[0]} y={RIGY} s={RIGS} pos={pos} feel={feel} bulb={bulb} hat={hat} />
      </g>
    )}
    {children}
  </Place>
);
/** the table top, close to us, with a blurred room behind it */
export const Close: React.FC<{t: number; v: View; top?: number; bg?: string; behind?: any; held?: any; children?: any; d?: number}> = ({v, top = 860, bg = 'party_blur', behind, held, children, d = 0.35}) => (
  <g>
    <Place id={bg} v={v} d={d} />
    <Layer v={v}>
      {behind}
      <rect x={-1400} y={top - 34} width={4720} height={1500} fill="#fffaf0" stroke={INK} strokeWidth={6} />
      <rect x={-1400} y={top + 74} width={4720} height={1400} fill="#f6e9d2" />
      <path d={`M-1400 ${top + 74}H3400`} stroke="#d9c4a0" strokeWidth={6} />
      <path d={`M-1400 ${top + 122}H3400`} stroke="#f0a014" strokeWidth={26} />
      <path d={`M-1400 ${top + 122}H3400`} stroke="#fff0c0" strokeWidth={7} strokeDasharray="4 34" strokeLinecap="round" />
      {children}
      {/* somebody who stands behind the table, with the hands in front of the magnet */}
      {held && (
        <g>
          <clipPath id="tabletop">
            <rect x={-1400} y={-1500} width={4800} height={1500 + top - 37} />
          </clipPath>
          <g clipPath="url(#tabletop)">{held}</g>
        </g>
      )}
    </Layer>
  </g>
);

/** the guests who fill the ballroom: row by row, the nearest last. n = how many have arrived */
const PARTY = [46, 45, 37, 63, 54, 41, 26, 34, 48, 60, 2, 43, 55, 23, 51, 59, 32, 47, 62, 68, 50, 27, 58, 19, 64, 13, 36, 67, 29, 61, 4, 35, 56, 40];
export const CROWD: {x: number; y: number; s: number; k: number}[] = [[862, 168, 620, 1310, 8], [905, 205, 500, 1430, 8], [965, 255, 430, 1540, 9], [1050, 325, 340, 1660, 9]].flatMap(([y, s, a, b, n]) => [...Array(n)].map((_, i) => ({x: mix(a, b, i / (n - 1)) + (rnd(i * 3 + y) - 0.5) * 50, y: y + rnd(i * 5 + y) * 18, s, k: 0}))).map((q, i) => ({...q, k: PARTY[i]}));
export const Hall: React.FC<{t: number; v: View; bell: any; crowd?: (i: number, x: number) => any; behind?: any; children?: any; d?: number}> = ({t, v, bell, crowd, behind, children, d = 1}) => (
  <Place id="ballroom" v={v} d={d}>
    {behind}
    {crowd &&
      CROWD.map((q, i) => {
        const p = crowd(i, q.x);
        return p ? <Guest key={i} t={t} x={q.x} y={q.y} s={q.s} seed={q.k} {...p} /> : null;
      })}
    <Bell t={t} x={152} y={322} s={0.98} {...bell} />
    {children}
  </Place>
);
/** a machine that takes payment */
export const Till: React.FC<{x: number; y: number; s?: number; out: number; rows: [string, string][]}> = ({x, y, s = 1, out, rows}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...s4} strokeWidth={6}>
    <clipPath id="slip">
      <rect x={-200} y={-900} width={400} height={742} />
    </clipPath>
    <g clipPath="url(#slip)">
      <g transform={`translate(0 ${(1 - out) * 440 - 40})`}>
        <path d={`M-150 60V-560L-125 -584L-100 -560L-75 -584L-50 -560L-25 -584L0 -560L25 -584L50 -560L75 -584L100 -560L125 -584L150 -560V60Z`} fill="#fffdf6" />
        {rows.map(([a, b], i) => (
          <g key={i} stroke="none">
            <Txt x={-126} y={-496 + i * 68} s={36} c={NAVY} anchor="start">
              {a}
            </Txt>
            <Txt x={126} y={-496 + i * 68} s={36} c={i === rows.length - 1 ? RED : NAVY} anchor="end">
              {b}
            </Txt>
            <path d={`M-126 ${-476 + i * 68}H126`} stroke="#c9d3da" strokeWidth={3} strokeDasharray="8 9" />
          </g>
        ))}
      </g>
    </g>
    <path d="M-190 -40L-160 -170H160L190 -40Z" fill="url(#mTeal)" />
    <rect x={-168} y={-172} width={336} height={18} rx={8} fill="#1f6e74" />
    <rect x={-220} y={-44} width={440} height={104} rx={18} fill="url(#mTeal)" />
    <rect x={-60} y={-8} width={120} height={18} rx={8} fill="url(#mBrass)" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={-120 + (i % 3) * 46} y={-132 + Math.floor(i / 3) * 40} width={34} height={28} rx={8} fill={i % 2 ? '#ffe9b0' : '#fff'} strokeWidth={4} />
    ))}
    <rect x={36} y={-134} width={104} height={62} rx={10} fill="#c9f7d6" strokeWidth={5} />
  </g>
);

/** how far a wheel has turned when its speed follows [time, radians a second] stops */
export const turned = (t: number, w: [number, number][]) => {
  let a = 0;
  for (let i = 1; i < w.length; i++) {
    const [t0, w0] = w[i - 1],
      [t1, w1] = w[i];
    if (t <= t0) return a;
    const q = Math.min(t, t1) - t0;
    a += w0 * q + ((w1 - w0) * q * q) / (2 * (t1 - t0));
  }
  const [t1, w1] = w[w.length - 1];
  return a + Math.max(0, t - t1) * w1;
};
export const Scarf: React.FC<{a: P; b: P; sag: number}> = ({a, b, sag}) => {
  const d = `M${a}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag} ${b}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={31} />
      <path d={d} stroke="#ff8a3d" strokeWidth={21} />
      <path d={d} stroke="#fff2c0" strokeWidth={21} strokeDasharray="12 34" strokeLinecap="butt" />
    </g>
  );
};

/* the kit's font has no Greek: these letters are drawn, so that they look the same on every computer. Height 100, foot at 0,0. */
export const Greek: React.FC<{k: 'phi' | 'theta' | 'delta'; x: number; y: number; s: number; c: string}> = ({k, x, y, s, c}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 100})`} fill="none" stroke={c} strokeWidth={14} strokeLinejoin="round">
    {k === 'phi' && <path d="M0 0V-72M-18 -7H18M-18 -65H18M-30 -36A30 21 0 1 1 30 -36A30 21 0 1 1 -30 -36Z" />}
    {k === 'theta' && <path d="M-21 -37A21 32 0 1 1 21 -37A21 32 0 1 1 -21 -37ZM-19 -37H19" />}
    {k === 'delta' && <path d="M-29 -7H29L0 -65Z" />}
  </g>
);
