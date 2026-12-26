// The cast, props and optics of this film. The girl and the places are painted (pictures.json); the spoon, the mirrors and every ray are drawn here.
import React from 'react';
import {Face, Glow, Pic, Spark, Txt, back, blink, cl, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

/* ---------------- the girl ---------------- */
const girl = {skin: '#c98a5c', brow: '#1d1a22', size: 1.55};
const PEOPLE = {
  front: {face: [354, 352, 62], ...girl},
  lean: {face: [548, 360, 56], ...girl, tilt: 4},
  hold: {face: [388, 318, 56], ...girl},
  shock: {face: [312, 362, 62], ...girl},
  point: {face: [384, 372, 60], ...girl, tilt: -3},
  think: {face: [272, 318, 58], ...girl, mouth: false},
  proud: {face: [318, 312, 60], ...girl, tilt: -3},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'front');
/** the fist of the `hold` pose, in the picture's own pixels: a spoon handle goes through here */
export const FIST: P = [664, 566];
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** the girl, alive: breathing, a small sway, and a soft shadow on the floor */
export const Girl: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; o?: number; hop?: number; a?: number; shadow?: number}> = ({
  t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, flip, o = 1, hop = 0, a = 0, shadow = 0.32,
}) => (
  <g opacity={o}>
    <ellipse cx={x + gh * 0.03} cy={y + gh * 0.004} rx={gh * Math.max(0.04, 0.17 - (hop / gh) * 0.2)} ry={gh * 0.022} fill="#5a2a12" opacity={shadow} />
    <Kid t={t} id={id} x={x} y={y - hop} gh={gh} mood={mood} lx={lx} ly={ly} flip={flip} a={a + sn(t, 3.3, x * 0.001) * 0.6} seed={0.3} />
  </g>
);

/* ---------------- shared colours ---------------- */
export const INK = '#33303f';
export const GOLDR = '#ffc531',
  CORAL = '#ff6a5c',
  TURQ = '#1fc9c0',
  SKY = '#5cb8ff';
export const RAYC = ['#ffc531', '#ff8a4c', '#ff6a5c', '#ff5f9e', '#9b7bff', '#3fa9ff', '#1fc9c0'];

export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="mRim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".35" stopColor="#d9e2ea" />
      <stop offset=".6" stopColor="#9aa8b6" />
      <stop offset=".8" stopColor="#f4e2cf" />
      <stop offset="1" stopColor="#8a96a5" />
    </linearGradient>
    <radialGradient id="mIn" cx=".55" cy=".72" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".35" stopColor="#e4ebf1" />
      <stop offset=".75" stopColor="#9eacba" />
      <stop offset="1" stopColor="#5f6b7a" />
    </radialGradient>
    <radialGradient id="mOut" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".25" stopColor="#eef3f7" />
      <stop offset=".65" stopColor="#a8b5c2" />
      <stop offset="1" stopColor="#6a7686" />
    </radialGradient>
    <radialGradient id="mVig" cx=".5" cy=".5" r=".55">
      <stop offset=".55" stopColor="#c9d4de" stopOpacity="0" />
      <stop offset=".88" stopColor="#c9d4de" stopOpacity=".55" />
      <stop offset="1" stopColor="#56616f" stopOpacity=".9" />
    </radialGradient>
    <linearGradient id="mHandle" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#7d8998" />
      <stop offset=".3" stopColor="#ffffff" />
      <stop offset=".55" stopColor="#c8d2dc" />
      <stop offset=".8" stopColor="#f7e3cc" />
      <stop offset="1" stopColor="#6c7787" />
    </linearGradient>
    <linearGradient id="mBar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".25" stopColor="#dfe8ef" />
      <stop offset=".6" stopColor="#a5b3c0" />
      <stop offset="1" stopColor="#6d7988" />
    </linearGradient>
    <linearGradient id="mGold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".45" stopColor="#e7b343" />
      <stop offset="1" stopColor="#9a6418" />
    </linearGradient>
    <linearGradient id="mCoral" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffb09a" />
      <stop offset=".45" stopColor="#f2705a" />
      <stop offset="1" stopColor="#b2402f" />
    </linearGradient>
    <linearGradient id="mTooth" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f4f1ea" />
      <stop offset="1" stopColor="#cfd6dc" />
    </linearGradient>
    <linearGradient id="mCream" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset="1" stopColor="#fbe9cf" />
    </linearGradient>
  </defs>
);

/* ---------------- the spoon ---------------- */
/** the outline of the bowl: an egg, wider towards the tip. ry = half its height */
export const bowlPath = (rx: number, ry: number, k = 1) => {
  const n = 56;
  return (
    'M' +
    [...Array(n)]
      .map((_, i) => {
        const g = (i / n) * Math.PI * 2;
        return `${(rx * k * Math.sin(g) * (1 + 0.1 * Math.cos(g))).toFixed(1)} ${(-ry * k * Math.cos(g)).toFixed(1)}`;
      })
      .join('L') +
    'Z'
  );
};
const handlePath = (s: number) => {
  const r = s,
    y0 = r * 0.9,
    L = r * 2.7;
  return `M${-0.09 * r} ${y0}C${-0.06 * r} ${y0 + 0.4 * r} ${-0.07 * r} ${y0 + L * 0.5} ${-0.13 * r} ${y0 + L * 0.78}C${-0.24 * r} ${y0 + L * 0.95} ${-0.17 * r} ${y0 + L * 1.06} 0 ${y0 + L * 1.06}C${0.17 * r} ${y0 + L * 1.06} ${0.24 * r} ${y0 + L * 0.95} ${0.13 * r} ${y0 + L * 0.78}C${0.07 * r} ${y0 + L * 0.5} ${0.06 * r} ${y0 + 0.4 * r} ${0.09 * r} ${y0}Z`;
};
/** the most expensive spoon in the city. x,y = centre of the bowl; s = half the bowl's height; a = turn in the picture plane (0 = tip up);
 * turn = 0 shows the hollow inside, 1 the bulging back; view(side) draws what the bowl reflects, in the bowl's own coordinates. */
export const Spoon: React.FC<{
  t: number; id: string; x: number; y: number; s: number; a?: number; turn?: number; view?: (side: 'in' | 'out') => any; glint?: number; face?: Mood | null; lx?: number; handle?: boolean; o?: number;
}> = ({t, id, x, y, s, a = 0, turn = 0, view, glint = -1, face = null, lx = 0, handle = true, o = 1}) => {
  const c = Math.cos(Math.PI * turn),
    sx = Math.max(Math.abs(c), 0.035),
    side: 'in' | 'out' = c >= 0 ? 'in' : 'out',
    rx = s * 0.7,
    ry = s,
    th = Math.sin(Math.PI * turn) * s * 0.3,
    lw = s * 0.022,
    gp = glint < 0 ? -1 : cl(glint);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <defs>
        <clipPath id={'sb' + id}>
          <path d={bowlPath(rx, ry, side === 'in' ? 0.9 : 0.985)} />
        </clipPath>
      </defs>
      {handle && (
        <g transform={`scale(${mix(0.35, 1, sx)} 1)`}>
          <path d={handlePath(s)} fill="url(#mHandle)" stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
          <path d={`M${-0.02 * s} ${s * 1.2}C${-0.015 * s} ${s * 2} ${-0.03 * s} ${s * 2.6} ${-0.07 * s} ${s * 2.95}`} stroke="#fff" strokeWidth={s * 0.035} fill="none" strokeLinecap="round" opacity=".85" />
          {/* filigree and a turquoise stone on the end: it is a very expensive spoon */}
          <g transform={`translate(0 ${s * 3.25})`}>
            <path d={`M${-0.12 * s} ${-0.05 * s}q${0.12 * s} ${-0.2 * s} ${0.24 * s} 0M${-0.1 * s} ${0.1 * s}q${0.1 * s} ${0.12 * s} ${0.2 * s} 0`} stroke="#b88a2c" strokeWidth={s * 0.022} fill="none" strokeLinecap="round" />
            <ellipse rx={s * 0.065} ry={s * 0.08} fill={TURQ} stroke="#0c5a5a" strokeWidth={lw * 0.8} />
            <ellipse cx={-s * 0.02} cy={-s * 0.03} rx={s * 0.02} ry={s * 0.025} fill="#fff" opacity=".9" />
          </g>
          <path d={`M${-0.07 * s} ${s * 0.95}q${0.07 * s} ${0.12 * s} ${0.14 * s} 0`} stroke={INK} strokeWidth={lw * 0.7} fill="none" opacity=".4" />
        </g>
      )}
      {/* the edge of the bowl: its thickness shows while it turns */}
      {Math.abs(th) > 1 && (
        <path d={`M0 ${-ry}Q${th * 2.2} 0 0 ${ry}Q${th * 2.2 - Math.sign(th) * s * 0.06} 0 0 ${-ry}Z`} fill="url(#mBar)" stroke={INK} strokeWidth={lw} transform={`translate(${-c * rx * 0.0} 0)`} />
      )}
      <g transform={`scale(${sx} 1)`}>
        <path d={bowlPath(rx, ry)} fill={side === 'in' ? 'url(#mRim)' : 'url(#mOut)'} stroke={INK} strokeWidth={lw / sx > lw * 4 ? lw * 4 : lw / Math.max(sx, 0.25)} />
        {side === 'in' && <path d={bowlPath(rx, ry, 0.9)} fill="url(#mIn)" />}
        {view && (
          <g clipPath={`url(#sb${id})`}>
            <g opacity={side === 'in' ? 0.92 : 0.88}>{view(side)}</g>
            <path d={bowlPath(rx, ry, side === 'in' ? 0.9 : 1)} fill="url(#mVig)" />
          </g>
        )}
        {side === 'in' ? (
          <g>
            <path d={`M${-rx * 0.62} ${ry * 0.18}Q${-rx * 0.6} ${ry * 0.72} ${rx * 0.05} ${ry * 0.82}`} stroke="#fff" strokeWidth={s * 0.05} fill="none" strokeLinecap="round" opacity=".75" />
            <path d={`M${rx * 0.5} ${-ry * 0.62}Q${rx * 0.72} ${-ry * 0.3} ${rx * 0.7} ${ry * 0.05}`} stroke="#fff" strokeWidth={s * 0.025} fill="none" strokeLinecap="round" opacity=".55" />
          </g>
        ) : (
          <g>
            <path d={`M${-rx * 0.55} ${-ry * 0.3}Q${-rx * 0.45} ${-ry * 0.62} ${-rx * 0.12} ${-ry * 0.72}`} stroke="#fff" strokeWidth={s * 0.045} fill="none" strokeLinecap="round" opacity=".7" />
            {/* the ridge, only on a bare spoon: over a reflection it would run down the face */}
            {!view && <path d={`M0 ${ry * 0.98}Q${rx * 0.04} ${ry * 0.5} 0 ${ry * 0.15}`} stroke="#fff" strokeWidth={s * 0.03} fill="none" strokeLinecap="round" opacity=".5" />}
            <path d={`M${rx * 0.75} ${-ry * 0.2}Q${rx * 0.8} ${ry * 0.3} ${rx * 0.5} ${ry * 0.7}`} stroke="#fff" strokeWidth={s * 0.02} fill="none" strokeLinecap="round" opacity=".4" />
          </g>
        )}
        {/* a flash of light runs across the metal */}
        {gp > 0 && gp < 1 && (
          <g clipPath={`url(#sb${id})`}>
            <rect x={mix(-rx * 2.2, rx * 1.6, gp)} y={-ry * 1.3} width={rx * 0.45} height={ry * 2.6} fill="#fff" opacity={0.7 * Math.sin(gp * Math.PI)} transform={`skewX(-24)`} />
          </g>
        )}
      </g>
      {gp > 0 && gp < 1.4 && <Spark x={rx * 0.55} y={-ry * 0.7} r={s * 0.22 * Math.sin(cl(gp / 1.2) * Math.PI)} c="#fffbe8" />}
      {face && (
        <g transform={`translate(0 ${s * 1.65})`}>
          <Face t={t} r={s * 0.52} mood={face} lx={lx} skin="#e6edf2" ink="#2b3240" seed={1.7} gap={0.3} />
        </g>
      )}
    </g>
  );
};

/** what a spoon shows: the room and the girl. inverted = upside down (the hollow side); k = how small she is in it */
export const Reflection: React.FC<{t: number; s: number; place: string; inv: boolean; pose?: Pose; mood?: Mood; k?: number; room?: number; lx?: number; dy?: number}> = ({
  t, s, place, inv, pose = 'front', mood = 'calm', k = 1, room = 1, lx = 0, dy = 0,
}) => {
  const gh = s * 3.1 * k,
    W = s * 2.2 * room,
    BW = (s * 2.3) / 0.5625;
  const id = 'rf' + place + (inv ? 'i' : 'o') + Math.round(room * 100);
  return (
    <g transform={inv ? 'rotate(180)' : undefined}>
      {/* the room, stretched to fill the bowl, and the same room squeezed smaller in the middle: a curved mirror wraps it */}
      <Pic id={place} x={-BW / 2} y={-s * 1.15} w={BW} />
      {room < 0.95 && (
        <g>
          <defs>
            <radialGradient id={id}>
              <stop offset=".6" stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id={id + 'm'} maskContentUnits="userSpaceOnUse">
              <ellipse rx={W * 0.52} ry={W * 0.5625 * 0.62} fill={`url(#${id})`} />
            </mask>
          </defs>
          <g mask={`url(#${id}m)`}>
            <Pic id={place} x={-W / 2} y={-W * 0.5625 / 2} w={W} />
          </g>
        </g>
      )}
      <rect x={-BW} y={-BW} width={BW * 2} height={BW * 2} fill="#e8eef4" opacity=".14" />
      {k > 0 && <Kid t={t} id={pose} x={0} y={gh * 0.8 + dy * s} gh={gh} mood={mood} lx={lx} />}
    </g>
  );
};

/* ---------------- optics: exact rays on flat and curved mirrors ---------------- */
/** A mirror whose middle (vertex) is at vx, on the axis y = ay, facing left. k = 1/R: k > 0 hollow (concave), k < 0 bulging (convex), 0 flat. */
export type Mir = {vx: number; ay: number; k: number; h: number};
/** the x of the silvered surface at height y */
export const surfX = (m: Mir, y: number) => {
  const q = y - m.ay,
    a = Math.abs(m.k);
  if (a < 1e-7) return m.vx;
  return m.vx - Math.sign(m.k) * (1 - Math.sqrt(Math.max(0, 1 - a * a * q * q))) / a;
};
const slope = (m: Mir, y: number) => {
  const q = y - m.ay,
    a = Math.abs(m.k);
  if (a < 1e-7) return 0;
  return (-Math.sign(m.k) * a * q) / Math.sqrt(Math.max(1e-9, 1 - a * a * q * q)); // dx/dy
};
/** where a ray from o along d meets the mirror: the point, the unit normal (pointing back into the room) and the bounced direction */
export const hit = (m: Mir, o: P, d: P): {p: P; n: P; r: P} | null => {
  const L = Math.hypot(d[0], d[1]),
    u: P = [d[0] / L, d[1] / L];
  const f = (s: number) => o[0] + u[0] * s - surfX(m, o[1] + u[1] * s);
  let a = 0,
    b = -1;
  for (let s = 8; s < 6000; s += 8)
    if (f(s) >= 0) {
      a = s - 8;
      b = s;
      break;
    }
  if (b < 0) return null;
  for (let i = 0; i < 40; i++) {
    const c = (a + b) / 2;
    if (f(c) >= 0) b = c;
    else a = c;
  }
  const p: P = [o[0] + u[0] * b, o[1] + u[1] * b];
  const sl = slope(m, p[1]),
    nl = Math.hypot(1, sl),
    n: P = [-1 / nl, sl / nl];
  const dn = u[0] * n[0] + u[1] * n[1];
  return {p, n, r: [u[0] - 2 * dn * n[0], u[1] - 2 * dn * n[1]]};
};
/** a ray from o along d, bounced once: [start, hit, end]; `go` = how far it travels after the bounce */
export const trace = (m: Mir, o: P, d: P, go = 900): {pts: P[]; n: P; r: P} => {
  const h = hit(m, o, d);
  if (!h) {
    const L = Math.hypot(d[0], d[1]);
    return {pts: [o, [o[0] + (d[0] / L) * 3000, o[1] + (d[1] / L) * 3000]], n: [-1, 0], r: d};
  }
  return {pts: [o, h.p, [h.p[0] + h.r[0] * go, h.p[1] + h.r[1] * go]], n: h.n, r: h.r};
};
/** where the bounced ray crosses the vertical line x = X */
export const atX = (h: {pts: P[]; r: P}, X: number): P => {
  const p = h.pts[1],
    s = (X - p[0]) / h.r[0];
  return [X, p[1] + h.r[1] * s];
};
/** where two lines a + s*u and b + s*v meet */
export const meet = (a: P, u: P, b: P, v: P): P => {
  const den = u[0] * v[1] - u[1] * v[0];
  if (Math.abs(den) < 1e-9) return a;
  const s = ((b[0] - a[0]) * v[1] - (b[1] - a[1]) * v[0]) / den;
  return [a[0] + u[0] * s, a[1] + u[1] * s];
};
const segLen = (pts: P[]) => pts.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
/** cut a polyline at a length, from its start */
export const partOf = (pts: P[], len: number): P[] => {
  const out: P[] = [pts[0]];
  let left = len;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (left >= l) {
      out.push(pts[i]);
      left -= l;
    } else {
      const k = left / l;
      out.push([mix(pts[i - 1][0], pts[i][0], k), mix(pts[i - 1][1], pts[i][1], k)]);
      break;
    }
  }
  return out;
};
const dOf = (pts: P[]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
/** a ray of light: drawn from its start to a fraction q of its length, with a bright bead at the head and beads flowing along it */
export const Beam: React.FC<{t: number; pts: P[]; q: number; c: string; w?: number; o?: number; beads?: boolean; head?: boolean}> = ({t, pts, q, c, w = 10, o = 1, beads = true, head = true}) => {
  if (q <= 0 || o <= 0) return null;
  const L = segLen(pts),
    part = partOf(pts, L * cl(q)),
    d = dOf(part),
    tip = part[part.length - 1],
    sh = q < 1 && head;
  return (
    <g opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={c} strokeWidth={w * 3.2} opacity=".22" />
      <path d={d} stroke="#5a2a10" strokeWidth={w * 1.35} opacity=".28" />
      <path d={d} stroke={c} strokeWidth={w} />
      <path d={d} stroke="#fffbe6" strokeWidth={w * 0.36} opacity=".9" />
      {beads && <path d={d} stroke="#fff" strokeWidth={w * 0.75} strokeDasharray={`0.1 ${w * 7}`} strokeDashoffset={-t * w * 28} opacity=".95" />}
      {sh && (
        <g>
          <circle cx={tip[0]} cy={tip[1]} r={w * 2.6} fill={c} opacity=".35" />
          <circle cx={tip[0]} cy={tip[1]} r={w * 1.25} fill="#fffbe6" stroke={c} strokeWidth={w * 0.45} />
        </g>
      )}
    </g>
  );
};
/** a dashed line: where the eye thinks light came from */
export const Ghost: React.FC<{a: P; b: P; c: string; q?: number; w?: number; t: number}> = ({a, b, c, q = 1, w = 6, t}) =>
  q <= 0 ? null : (
    <path d={`M${a[0]} ${a[1]}L${mix(a[0], b[0], cl(q))} ${mix(a[1], b[1], cl(q))}`} stroke={c} strokeWidth={w} strokeDasharray={`${w * 2.2} ${w * 2}`} strokeDashoffset={-t * 30} strokeLinecap="round" opacity=".85" />
  );
/** the normal at a point on a mirror, with the two equal angles opening like fans */
export const Angles: React.FC<{p: P; n: P; din: P; dout: P; q: number; r?: number; c1?: string; c2?: string; w?: number}> = ({p, n, din, dout, q, r = 110, c1 = '#ffb02e', c2 = '#ff7a3c', w = 5}) => {
  if (q <= 0) return null;
  const an = Math.atan2(n[1], n[0]),
    ai = Math.atan2(-din[1], -din[0]),
    ao = Math.atan2(dout[1], dout[0]);
  const wrap = (x: number) => Math.atan2(Math.sin(x), Math.cos(x));
  const fan = (a2: number, col: string, rr: number) => {
    const da = wrap(a2 - an) * cl(q * 1.4),
      e = an + da;
    const big = 0;
    return (
      <path
        d={`M${p[0]} ${p[1]}L${p[0] + Math.cos(an) * rr} ${p[1] + Math.sin(an) * rr}A${rr} ${rr} 0 ${big} ${da > 0 ? 1 : 0} ${p[0] + Math.cos(e) * rr} ${p[1] + Math.sin(e) * rr}Z`}
        fill={col}
        fillOpacity={0.6}
        stroke={INK}
        strokeWidth={w * 0.6}
      />
    );
  };
  const L = r * 1.9 * cl(q * 2);
  return (
    <g>
      {fan(ai, c1, r)}
      {fan(ao, c2, r)}
      <path d={`M${p[0] - n[0] * 20} ${p[1] - n[1] * 20}L${p[0] + n[0] * L} ${p[1] + n[1] * L}`} stroke="#fff" strokeWidth={w * 1.6} strokeLinecap="round" opacity=".5" />
      <path d={`M${p[0] - n[0] * 20} ${p[1] - n[1] * 20}L${p[0] + n[0] * L} ${p[1] + n[1] * L}`} stroke={INK} strokeWidth={w * 0.8} strokeDasharray={`${w * 3} ${w * 2.4}`} strokeLinecap="round" />
    </g>
  );
};
/** a mirror cut through, seen from the side: a polished silver band with a dark back. `frame` adds gilded ends */
export const MirrorSide: React.FC<{m: Mir; w?: number; frame?: boolean; t: number; shine?: number}> = ({m, w = 26, frame, t, shine = 1}) => {
  const n = 40,
    pts: P[] = [...Array(n + 1)].map((_, i) => {
      const y = m.ay - m.h + (2 * m.h * i) / n;
      return [surfX(m, y), y];
    });
  const front = dOf(pts),
    back = dOf(pts.map(([x, y]) => [x + w, y] as P).reverse()),
    body = front + back.replace('M', 'L') + 'Z';
  return (
    <g strokeLinejoin="round">
      <path d={body} transform="translate(14 16)" fill="#3a2010" opacity=".2" />
      <path d={body} fill="#b9c5d1" stroke={INK} strokeWidth={4} />
      <path d={dOf(pts.map(([x, y]) => [x + w * 0.62, y] as P))} stroke="#8794a3" strokeWidth={w * 0.3} fill="none" />
      <path d={front} stroke="url(#mBar)" strokeWidth={w * 0.55} fill="none" transform={`translate(${w * 0.28} 0)`} />
      <path d={front} stroke="#fff" strokeWidth={w * 0.18} fill="none" transform={`translate(${w * 0.06} 0)`} />
      {shine > 0 &&
        pts
          .filter((_, i) => i % 5 === 2)
          .map(([x, y], i) => <circle key={i} cx={x + w * 0.2} cy={y} r={w * 0.16 * Math.abs(sn(t, 1.7, i * 0.37))} fill="#fff" />)}
      {frame &&
        [pts[0], pts[n]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x + w / 2} ${y})`}>
            <rect x={-w * 0.95} y={-w * 0.55} width={w * 1.9} height={w * 1.1} rx={w * 0.4} fill="url(#mGold)" stroke={INK} strokeWidth={4} />
            <circle cy={i ? w * 0.8 : -w * 0.8} r={w * 0.42} fill="url(#mGold)" stroke={INK} strokeWidth={4} />
          </g>
        ))}
    </g>
  );
};
/** a burst of light where rays meet */
export const Burst: React.FC<{t: number; x: number; y: number; p: number; r?: number; c?: string}> = ({t, x, y, p, r = 120, c = '#fff3b0'}) => {
  if (p <= 0) return null;
  const k = back(cl(p * 1.6)) * (1 + 0.06 * sn(t, 0.5));
  return (
    <g>
      <Glow x={x} y={y} r={r * 2.4 * k} c={c} o={0.9} />
      {[...Array(8)].map((_, i) => (
        <rect key={i} x={-r * 0.06} y={-r * (1 + 0.25 * (i % 2)) * k} width={r * 0.12} height={r * (0.55 + 0.2 * (i % 2)) * k} rx={r * 0.06} fill="#fffbe6" transform={`translate(${x} ${y}) rotate(${i * 45 + t * 20})`} />
      ))}
      <Spark x={x} y={y} r={r * 0.8 * k} c="#ffffff" />
    </g>
  );
};

/* ---------------- characters drawn in code ---------------- */
/** a tooth with a face: the dentist's patient */
export const Tooth: React.FC<{t: number; x: number; y: number; h: number; mood?: Mood; lx?: number; o?: number; inv?: boolean; shine?: number}> = ({t, x, y, h, mood = 'happy', lx = 0, o = 1, inv, shine = 0}) => {
  if (o <= 0 || Math.abs(h) < 1) return null;
  const k = h / 300;
  return (
    <g transform={`translate(${x} ${y}) scale(${k} ${inv ? -k : k})`} opacity={o}>
      <g transform="translate(0 -160)" stroke="#5b4a40" strokeWidth={8} strokeLinejoin="round">
        <path d="M-110 -40Q-130 -150 -50 -150Q-20 -150 0 -130Q20 -150 50 -150Q130 -150 110 -40Q100 40 80 110Q70 160 50 160Q30 160 22 100Q14 60 0 60Q-14 60 -22 100Q-30 160 -50 160Q-70 160 -80 110Q-100 40 -110 -40Z" fill="url(#mTooth)" />
        <path d="M-80 -110Q-90 -60 -76 -20" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" />
        <g transform="translate(0 -40)" stroke="none">
          <Face t={t} r={140} mood={mood} lx={lx} skin="#ffffff" ink="#4a3a33" seed={2.2} gap={0.3} />
        </g>
      </g>
      {shine > 0 && <Spark x={70} y={-260} r={60 * shine * (0.8 + 0.2 * sn(t, 0.4))} c="#fffbe0" />}
    </g>
  );
};
/** a cheerful truck, seen from the front */
export const Truck: React.FC<{t: number; x: number; y: number; s: number; mood?: Mood}> = ({t, x, y, s, mood = 'happy'}) => {
  const k = s / 400,
    j = sn(t, 0.23) * 3;
  return (
    <g transform={`translate(${x} ${y + j * k}) scale(${k})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
      <ellipse cy={10} rx={300} ry={30} fill="#3a2a20" opacity=".3" stroke="none" />
      {[-210, 210].map((d) => (
        <rect key={d} x={d - 45} y={-90} width={90} height={100} rx={20} fill="#2c2c36" />
      ))}
      <path d="M-260 -420H260V-90H-260Z" fill="url(#mCoral)" />
      <path d="M-240 -400H240V-250H-240Z" fill="#bfe8f2" />
      <path d="M-220 -380L-120 -380L-200 -270H-220Z" fill="#fff" opacity=".6" stroke="none" />
      <path d="M-270 -470Q0 -540 270 -470L260 -420H-260Z" fill="#ffd24a" />
      {[-180, -90, 0, 90, 180].map((d, i) => (
        <circle key={d} cx={d} cy={-480} r={14} fill={RAYC[i]} strokeWidth={4} />
      ))}
      <rect x={-150} y={-230} width={300} height={90} rx={14} fill="#c9d2da" />
      {[-120, -60, 0, 60, 120].map((d) => (
        <path key={d} d={`M${d} -224V-146`} strokeWidth={6} />
      ))}
      {[-200, 200].map((d) => (
        <g key={d}>
          <circle cx={d} cy={-180} r={36} fill="#fff6c8" />
          <circle cx={d} cy={-180} r={18} fill="#ffe27a" stroke="none" />
        </g>
      ))}
      <g transform="translate(0 -330)" stroke="none">
        <Face t={t} r={190} mood={mood} skin="#bfe8f2" ink="#28323d" seed={4} gap={0.3} lx={0} />
      </g>
      <rect x={-270} y={-120} width={540} height={40} rx={12} fill="#9aa6b2" />
    </g>
  );
};
/** a little silver spoon character with a face and arms, for the jokes */
export const SpoonPal: React.FC<{t: number; id: string; x: number; y: number; s: number; mood: Mood; lx?: number; arms?: 'up' | 'shrug' | 'down'; a?: number; turn?: number; view?: (side: 'in' | 'out') => any}> = ({t, id, x, y, s, mood, lx = 0, arms = 'down', a = 0, turn = 0, view}) => {
  const hy = s * 1.5,
    up = arms === 'up' ? -1 : arms === 'shrug' ? -0.3 : 0.6,
    wav = sn(t, 0.6) * 0.12;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      {[-1, 1].map((d) => {
        const ex = d * s * 0.95,
          ey = hy + s * (up + wav * d) * 0.9;
        return (
          <g key={d}>
            <path d={`M${d * s * 0.1} ${hy}Q${d * s * 0.6} ${hy + s * 0.2} ${ex} ${ey}`} stroke={INK} strokeWidth={s * 0.11} fill="none" strokeLinecap="round" />
            <path d={`M${d * s * 0.1} ${hy}Q${d * s * 0.6} ${hy + s * 0.2} ${ex} ${ey}`} stroke="#d5dde5" strokeWidth={s * 0.06} fill="none" strokeLinecap="round" />
            <circle cx={ex} cy={ey} r={s * 0.12} fill="#fff" stroke={INK} strokeWidth={s * 0.03} />
          </g>
        );
      })}
      <Spoon t={t} id={id} x={0} y={0} s={s} turn={turn} view={view} />
      {Math.cos(Math.PI * turn) > 0.3 && (
        <g transform={`scale(${Math.cos(Math.PI * turn)} 1)`}>
          <Face t={t} r={s * 0.95} mood={mood} lx={lx} skin="#eef3f7" ink="#2b3240" seed={1.7} gap={0.3} />
        </g>
      )}
    </g>
  );
};

/** a card for a few words: cream with a coral edge */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; children: string; r?: number}> = ({t, a, b = 1e9, x, y, s = 64, c = CORAL, children, r = 0}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.25, b)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.92 : /[A-Z0-9]/.test(ch) ? 0.7 : /[ il.,'!]/.test(ch) ? 0.34 : 0.58), 0) * s + s * 1.2;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.4) * 4}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 8} y={-s * 0.82 + 12} width={w} height={s * 1.64} rx={s * 0.4} fill="#5a2a12" opacity=".25" />
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.64} rx={s * 0.4} fill="url(#mCream)" stroke={c} strokeWidth={s * 0.11} />
      <Txt x={0} y={s * 0.34} s={s} c="#3a2418">
        {children}
      </Txt>
    </g>
  );
};
/** twinkling glints on polished things */
export const Glints: React.FC<{t: number; pts: P[]; r?: number; c?: string}> = ({t, pts, r = 18, c = '#fffbe6'}) => (
  <g>
    {pts.map(([x, y], i) => (
      <Spark key={i} x={x} y={y} r={r * Math.max(0, sn(t, 1.6 + rnd(i) * 1.4, rnd(i * 3)))} c={c} />
    ))}
  </g>
);
export {blink, mixc};
