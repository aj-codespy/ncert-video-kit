// Places with depth, and a camera that travels through them. Use these instead of an empty coloured background.
import React from 'react';
import {Pic, cl, ei, back, eio, fontFamily, kf, mix, pr, rnd, sn} from './core';

/** what the camera looks at (cx, cy) and how close it is (z) */
export type View = {cx: number; cy: number; z: number; r?: number};
/** a camera path: [time, cx, cy, zoom] stops, with a slight drift so that no shot is ever frozen */
export const fly = (t: number, stops: [number, number, number, number][], drift = 1): View => ({
  cx: kf(t, stops.map((s) => [s[0], s[1]] as [number, number])) + sn(t, 7.3) * 9 * drift,
  cy: kf(t, stops.map((s) => [s[0], s[2]] as [number, number])) + sn(t, 5.9, 0.3) * 6 * drift,
  z: Math.exp(kf(t, stops.map((s) => [s[0], Math.log(s[3])] as [number, number]))) * (1 + sn(t, 8.7, 0.1) * 0.006 * drift),
  r: sn(t, 9.7) * 0.25 * drift,
});
/** a knock: shakes the camera for `d` seconds from moment `a` */
export const knock = (v: View, t: number, a: number, size = 16, d = 0.45): View => {
  const k = t < a || t > a + d ? 0 : (1 - (t - a) / d) ** 2 * size;
  return {...v, cx: v.cx + Math.sin(t * 91) * k, cy: v.cy + Math.cos(t * 77) * k};
};
/** where a point of the world lands on the screen */
export const proj = (v: View, x: number, y: number): [number, number] => [960 + (x - v.cx) * v.z, 540 + (y - v.cy) * v.z];
/** things in the world. d = depth: 1 is where the action is, under 1 is farther away, over 1 is in front */
export const Layer: React.FC<{v: View; d?: number; children: any}> = ({v, d = 1, children}) => (
  <g transform={`translate(960 540) rotate(${(v.r || 0) * d}) scale(${1 + (v.z - 1) * d}) translate(${-(960 + (v.cx - 960) * d)} ${-(540 + (v.cy - 540) * d)})`}>
    {children}
  </g>
);
const frame = (v: View, d: number, free = false) => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = free ? 0 : 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl((v.cx - 960) * d, -X, X), cy: 540 + cl((v.cy - 540) * d, -Y, Y)};
};
/** the camera as a Place really uses it: held back where the painting ends. To put a label on something inside a <Place>, use proj(held(v), x, y) */
export const held = (v: View, d = 1): View => frame(v, d);
/** a painted place behind the action; it never shows its own edge */
export const Place: React.FC<{id: string; v: View; d?: number; op?: number; children?: any}> = ({id, v, d = 0.4, op, children}) => {
  const f = frame(v, d);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>
      <Pic id={id} x={-96} y={-54} w={2112} op={op} />
      {/* children are pinned to the painting: use the positions on work/check/place_<id>.jpg */}
      {children}
    </g>
  );
};
/** a painted place that rolls past for ever: x = how far it has moved, in pixels */
export const Roll: React.FC<{id: string; x: number; v: View; d?: number; op?: number}> = ({id, x, v, d = 0.4, op}) => {
  const f = frame(v, d, true),
    W = 2111,
    i0 = Math.floor((x - 1100) / W);
  return (
    <g transform={`translate(960 540) scale(${f.z}) translate(${-960} ${-f.cy})`}>
      {[0, 1, 2, 3].map((k) => {
        const i = i0 + k,
          X = i * W - x;
        if (X > 1960 || X + W < -40) return null;
        return (
          <g key={i} transform={i % 2 ? `translate(${2 * X + W} 0) scale(-1 1)` : undefined}>
            <Pic id={id} x={X} y={-54} w={2112} op={op} />
          </g>
        );
      })}
    </g>
  );
};
/** light that reveals a place: needs "lit": true on that place in pictures.json, which makes <id>_lit */
export const Lit: React.FC<{id: string; v: View; d?: number; x: number; y: number; r?: number; on: number}> = ({id, v, d = 0.4, x, y, r = 1500, on}) =>
  on <= 0.01 ? null : (
    <g>
      <defs>
        <radialGradient id={'lg' + id}>
          <stop offset="0" stopColor="#fff" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity=".12" />
        </radialGradient>
        <mask id={'lm' + id} maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
          <circle cx={x} cy={y} r={r * (0.35 + 0.65 * on)} fill={`url(#lg${id})`} />
        </mask>
      </defs>
      <g mask={`url(#lm${id})`} opacity={on}>
        <Place id={id + '_lit'} v={v} d={d} />
      </g>
    </g>
  );
/** specks floating in the air */
export const Motes: React.FC<{t: number; n?: number; c?: string; o?: number; r?: number; vx?: number; vy?: number; seed?: number}> = ({
  t,
  n = 40,
  c = '#ffe9a8',
  o = 0.7,
  r = 4,
  vx = 12,
  vy = -14,
  seed = 0,
}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const k = 0.4 + rnd(i * 3.1 + seed) * 1.2,
        wrap = (q: number, m: number) => ((q % m) + m) % m;
      return (
        <circle
          key={i}
          cx={wrap(rnd(i + seed) * 2000 + vx * k * t + sn(t, 4 + k * 2, i) * 16, 2000) - 40}
          cy={wrap(rnd(i * 7.7 + seed) * 1140 + vy * k * t, 1140) - 30}
          r={r * k}
          fill={c}
          opacity={o * (0.35 + 0.65 * Math.abs(sn(t, 2.4 + k, rnd(i * 5))))}
        />
      );
    })}
  </g>
);
/** moving light on water, between two heights of the screen */
export const Shimmer: React.FC<{t: number; y0: number; y1: number; x0?: number; x1?: number; n?: number; c?: string; o?: number; seed?: number}> = ({
  t,
  y0,
  y1,
  x0 = 0,
  x1 = 1920,
  n = 60,
  c = '#9fd8ea',
  o = 0.5,
  seed = 0,
}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = rnd(i * 2.3 + seed) ** 0.8,
        life = Math.abs(sn(t, 2.6 + rnd(i) * 2, rnd(i * 9 + seed))),
        w = (24 + 120 * q) * (0.4 + 0.6 * life);
      return (
        <rect
          key={i}
          x={mix(x0, x1, rnd(i * 5.1 + seed)) + sn(t, 5, rnd(i)) * 24 - w / 2}
          y={mix(y0, y1, q)}
          width={w}
          height={2 + 5 * q}
          rx={3}
          fill={c}
          opacity={o * life}
        />
      );
    })}
  </g>
);
export const Clouds: React.FC<{t: number; y?: number; n?: number; c?: string; o?: number; v?: number; s?: number; seed?: number}> = ({
  t,
  y = 160,
  n = 4,
  c = '#8fb4d8',
  o = 0.16,
  v = 14,
  s = 1,
  seed = 0,
}) => (
  <g fill={c} opacity={o}>
    {[...Array(n)].map((_, i) => {
      const k = 0.6 + rnd(i + seed) * 0.8,
        x = ((((i / n) * 2600 + v * k * t) % 2600) + 2600) % 2600;
      return (
        <g key={i} transform={`translate(${x - 340} ${y + (rnd(i * 3 + seed) - 0.5) * 200}) scale(${k * s})`}>
          <ellipse rx={190} ry={30} />
          <ellipse cx={-60} cy={-26} rx={80} ry={40} />
          <ellipse cx={40} cy={-40} rx={96} ry={54} />
          <ellipse cx={120} cy={-14} rx={70} ry={30} />
        </g>
      );
    })}
  </g>
);
export const Rain: React.FC<{t: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; o?: number}> = ({
  t,
  n = 80,
  x0 = 0,
  x1 = 1920,
  y0 = 0,
  y1 = 1080,
  o = 0.4,
}) => (
  <g stroke="#cfe6f5" strokeWidth={3} strokeLinecap="round" opacity={o}>
    {[...Array(n)].map((_, i) => {
      const H = y1 - y0,
        y = y0 + ((rnd(i * 3) * H + t * (900 + 500 * rnd(i))) % H),
        x = mix(x0, x1, rnd(i * 7));
      return <path key={i} d={`M${x} ${y}l-9 34`} />;
    })}
  </g>
);
/** big words that jump in one after another, with a dark edge so they read on any picture */
export const Pop: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; edge?: string; r?: number; children: string}> = ({
  t,
  a,
  b = 1e9,
  x,
  y,
  s = 84,
  c = '#ffffff',
  edge = '#0b1f33',
  r = 0,
  children,
}) => {
  if (t < a || t > b) return null;
  const W = children.split(' '),
    w = W.map((q) => [...q].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.95 : /[iIl.,:!']/.test(ch) ? 0.36 : /[A-Z0-9]/.test(ch) ? 0.74 : 0.62), 0) * s),
    sp = s * 0.3,
    all = w.reduce((p, q) => p + q, 0) + sp * (W.length - 1),
    out = pr(t, b - 0.22, b, ei);
  let X = -all / 2;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 4}) rotate(${r + sn(t, 4.3) * 0.5}) scale(${1 - out})`}>
      {W.map((q, i) => {
        const k = t < a + i * 0.09 ? 0 : pr(t, a + i * 0.09, a + i * 0.09 + 0.38, back),
          cx = X + w[i] / 2;
        X += w[i] + sp;
        return (
          <g key={i} transform={`translate(${cx} ${(1 - k) * 60}) scale(${k}) rotate(${(1 - k) * -14})`}>
            <text
              textAnchor="middle"
              y={s * 0.36}
              fontFamily={fontFamily}
              fontWeight={800}
              fontSize={s}
              fill={c}
              stroke={edge}
              strokeWidth={s * 0.24}
              strokeLinejoin="round"
              paintOrder="stroke"
              textLength={w[i]}
              lengthAdjust="spacingAndGlyphs"
            >
              {q}
            </text>
          </g>
        );
      })}
    </g>
  );
};
/** a small sign on a pointer: the tip is at x, y; the words sit dx, dy away */
export const Point: React.FC<{t: number; a: number; b?: number; x: number; y: number; dx?: number; dy?: number; s?: number; c?: string; children: string}> = ({
  t,
  a,
  b = 1e9,
  x,
  y,
  dx = 0,
  dy = -130,
  s = 40,
  c = '#fff7e2',
  children,
}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, ei)),
    q = pr(t, a, a + 0.3, eio),
    w = children.length * s * 0.6 + s * 1.3;
  return (
    <g>
      <path d={`M${x} ${y}L${x + dx * q} ${y + dy * q}`} stroke="#0b1f33" strokeWidth={14} strokeLinecap="round" opacity={p > 0 ? 1 : 0} />
      <path d={`M${x} ${y}L${x + dx * q} ${y + dy * q}`} stroke={c} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={13 * p} fill={c} stroke="#0b1f33" strokeWidth={5} />
      <g transform={`translate(${x + dx} ${y + dy}) scale(${Math.max(p, 0)}) rotate(${sn(t, 3.3) * 1.1})`}>
        <rect x={-w / 2} y={-s * 0.86} width={w} height={s * 1.72} rx={s * 0.5} fill={c} stroke="#0b1f33" strokeWidth={6} />
        <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="#0b1f33">
          {children}
        </text>
      </g>
    </g>
  );
};
