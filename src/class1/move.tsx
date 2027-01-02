// Acting for still pictures: one set of props that makes anybody or anything walk, hop, land, shake, peek out and turn round.
// Everything is worked out from t (seconds), so every frame can be drawn on its own.
import React from 'react';
import {back, cl, ei, eio, mix, pr, sn} from '@kit';

/** a value, or a list of [time, value]: it changes at those times. mood="calm" or mood={[[0, 'calm'], [3.2, 'laugh']]} */
export type Track<T> = T | [number, T][];
const isTrack = (v: any): v is [number, any][] => Array.isArray(v) && Array.isArray(v[0]);
/** the value of a track now */
export const now = <T,>(v: Track<T>, t: number): T => {
  if (!isTrack(v)) return v as T;
  let r = v[0][1];
  for (const [a, x] of v) if (t >= a) r = x;
  return r;
};
/** the last change of a track: [when, what it was before] */
export const changed = <T,>(v: Track<T>, t: number): [number, T] | null => {
  if (!isTrack(v)) return null;
  let r: [number, T] | null = null;
  for (let i = 1; i < v.length; i++) if (t >= v[i][0] && v[i][1] !== v[i - 1][1]) r = [v[i][0], v[i - 1][1]];
  return r;
};
/** the next change of a track, in seconds from now */
export const nextChange = (v: any, t: number) => (isTrack(v) ? v.slice(1).find((x, i) => x[0] > t && x[1] !== v[i][1])?.[0] : undefined);
export const list = (v?: number | number[]): number[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

/** the props that everybody and everything understands */
export type Moves = {
  /** seconds since the film began */
  t: number;
  /** middle, in the 1920 x 1080 world */
  x?: number;
  /** where the feet (or the bottom) are. In a Stage it is the floor if you leave it out */
  y?: number;
  /** a journey: [[time, x], [time, x], ...] or [time, x, y]. Steps, bobbing and turning round come by themselves */
  walk?: ([number, number] | [number, number, number])[];
  /** moments of taking off for a jump */
  hop?: number | number[];
  /** how high a hop goes, in pixels (a quarter of the height if left out) */
  high?: number;
  /** falls from the sky and lands at this moment */
  drop?: number;
  /** [appears with a pop, disappears]; the second one can be left out */
  show?: number | [number, number];
  /** moments of trembling (fright, cold, a phone that rings) */
  shake?: number | number[];
  /** sways in time to music between these two moments */
  dance?: [number, number];
  /** comes out from behind an edge at the first moment, goes back at the second. `from` says which edge */
  peek?: [number, number];
  /** the edge for peek: 'down' = up from behind a wall or table top at y, 'left' / 'right' = sideways from behind something at x */
  from?: 'down' | 'left' | 'right';
  /** faces left instead of right (a track turns it round) */
  flip?: Track<boolean>;
  /** tilt in degrees */
  a?: number;
  /** size, 1 = normal */
  s?: number;
  /** how solid, 0 to 1 */
  o?: number;
};
export type Motion = {x: number; y: number; lift: number; sx: number; sy: number; rot: number; face: number; go: number; step: number; moving: boolean; speed: number; on: boolean; o: number; clip: null | 'down' | 'left' | 'right'};

/** squash and stretch right after a landing */
const thud = (d: number, k = 0.22) => (d < 0 || d > 0.6 ? 0 : k * Math.exp(-7 * d) * Math.cos(d * 19));

/** works out where something is and how it is stretched. H, W = its size on screen; gait = how it moves along */
export const move = (p: Moves, H: number, W: number, gait: 'step' | 'waddle' | 'run' | 'roll' | 'slide' = 'step', pose?: Track<string>, jumpy = false): Motion => {
  const {t, walk} = p;
  let x = p.x ?? 960,
    y = p.y ?? 960,
    lift = 0,
    sq = 0, // above 0 = squashed flat
    rot = p.a ?? 0,
    go = 0,
    moving = false,
    speed = 0,
    step = 0,
    s = p.s ?? 1,
    on = true,
    turned = now(p.flip ?? false, t),
    turnAt = changed(p.flip ?? false, t)?.[0];
  if (walk?.length) {
    x = walk[0][1];
    y = walk[0][2] ?? y;
    let dir = 0,
      far = 0;
    for (let i = 0; i < walk.length; i++) {
      const [t0, x0, y0 = p.y ?? 960] = walk[i],
        b = walk[i + 1];
      if (t >= t0) (x = x0), (y = y0);
      if (!b) break;
      const [t1, x1, y1 = p.y ?? 960] = b,
        d = Math.hypot(x1 - x0, y1 - y0);
      const moves = d > 4;
      if (moves && t >= t0) {
        const q = cl((t - t0) / (t1 - t0)),
          e = mix(q, q * q * (3 - 2 * q), 0.5);
        x = mix(x0, x1, e);
        y = mix(y0, y1, e);
        far += d * e;
        if (q < 1) (moving = true), (speed = d / (t1 - t0)), (go = cl(Math.min((t - t0) / 0.18, (t1 - t) / 0.18)));
        const D = Math.sign(x1 - x0);
        if (D && D !== dir) {
          if (dir || (D < 0) !== turned) turnAt = t0;
          dir = D;
          turned = D < 0;
        }
      } else if (i === 0 && moves && p.flip === undefined && x1 < x0) turned = true;
    }
    // a flip after the walk wins again
    const f = changed(p.flip ?? false, t);
    if (f && f[0] >= (walk[walk.length - 1][0] ?? 0)) (turned = now(p.flip!, t)), (turnAt = f[0]);
    step = far / (H * (gait === 'run' ? 0.62 : gait === 'waddle' ? 0.3 : 0.4));
  }
  const beat = Math.sin(step * Math.PI);
  if (gait === 'step') (lift += Math.abs(beat) * H * 0.022 * go), (rot += (beat * 1.6 + (turned ? -3 : 3)) * go);
  if (gait === 'waddle') (lift += Math.abs(beat) * H * 0.04 * go), (rot += beat * 6 * go);
  if (gait === 'run') (lift += Math.abs(beat) * H * 0.16 * go), (rot += (Math.cos(step * Math.PI * 2) * 5 + (turned ? -3 : 3)) * go), (sq -= 0.05 * Math.abs(beat) * go);
  // hops: get ready, fly, land
  for (const h of list(p.hop)) {
    const d = t - h,
      air = 0.52;
    if (d > -0.16 && d < 0) sq += 0.16 * Math.sin(((d + 0.16) / 0.16) * Math.PI * 0.5);
    else if (d >= 0 && d < air) {
      const q = d / air;
      lift += 4 * q * (1 - q) * (p.high ?? H * 0.25);
      sq -= 0.1 * Math.abs(1 - 2 * q);
    } else sq += thud(d - air);
  }
  if (jumpy) {
    const c = changed(pose!, t),
      d = (t - (c ? c[0] : 0)) % 0.72,
      q = d / 0.5;
    if (q < 1) lift += 4 * q * (1 - q) * H * 0.13;
    else sq += 0.1 * Math.sin(((d - 0.5) / 0.22) * Math.PI);
  }
  if (p.drop !== undefined) {
    const d = t - p.drop;
    if (d < -0.5) on = false;
    else if (d < 0) (lift += (1 - ((d + 0.5) / 0.5) ** 2) * 1100), (sq -= 0.14);
    else {
      sq += thud(d, 0.3);
      const q = (d - 0.06) / 0.3;
      if (q > 0 && q < 1) lift += 4 * q * (1 - q) * Math.min(40, H * 0.12);
    }
  }
  const [a, b] = p.show === undefined ? [undefined, undefined] : Array.isArray(p.show) ? p.show : [p.show, undefined];
  if (a !== undefined) {
    if (t < a) on = false;
    else s *= Math.max(0.001, pr(t, a, a + 0.4, back));
  }
  if (b !== undefined) {
    if (t > b) on = false;
    else s *= Math.max(0.001, 1 - pr(t, b - 0.22, b, ei));
  }
  for (const h of list(p.shake)) {
    const d = t - h;
    if (d > 0 && d < 0.8) (x += Math.sin(d * 62) * H * 0.018 * (1 - d / 0.8)), (rot += Math.sin(d * 51) * 2.4 * (1 - d / 0.8));
  }
  if (p.dance && t > p.dance[0] && t < p.dance[1]) {
    const k = cl(Math.min((t - p.dance[0]) / 0.3, (p.dance[1] - t) / 0.3)),
      q = (t - p.dance[0]) / 0.5;
    rot += Math.sin(q * Math.PI) * 6 * k;
    lift += Math.abs(Math.sin(q * Math.PI)) * H * 0.05 * k;
    sq += 0.05 * Math.cos(q * Math.PI * 2) * k;
  }
  // a pose changes inside a tiny squash, so it never just jumps to the next picture
  if (pose !== undefined) {
    const c = changed(pose, t),
      n = nextChange(pose, t);
    if (c) sq += thud(t - c[0], 0.11);
    if (n && n - t < 0.09) sq += 0.11 * (1 - (n - t) / 0.09);
  }
  let clip: Motion['clip'] = null;
  if (p.peek) {
    const from = p.from ?? 'down',
      q = pr(t, p.peek[0], p.peek[0] + 0.45, back) * (1 - pr(t, p.peek[1] - 0.3, p.peek[1], eio));
    if (q <= 0.001) on = false;
    clip = from;
    const hide = 1 - q * 0.62;
    if (from === 'down') lift -= H * hide;
    else x += (from === 'left' ? 1 : -1) * W * (hide - 0.5);
    rot += sn(t, 1.7) * 2;
  }
  let face = turned ? -1 : 1;
  if (turnAt !== undefined && t - turnAt < 0.2) {
    const q = mix(-face, face, pr(t, turnAt, turnAt + 0.2));
    face = Math.abs(q) < 0.16 ? 0.16 * (q < 0 ? -1 : 1) : q;
  }
  sq += sn(t, 3.1, H * 0.0013) * 0.004; // breathing
  return {x, y, lift, sx: s * (1 + sq * 0.7), sy: s * (1 - sq), rot, face, go, step, moving, speed, on, o: cl(p.o ?? 1), clip};
};

/** soft shadow on the ground: smaller and paler the higher something is */
export const Ground: React.FC<{x: number; y: number; w: number; lift?: number; o?: number}> = ({x, y, w, lift = 0, o = 1}) => {
  const k = 1 / (1 + Math.max(0, lift) / 260);
  return (
    <g opacity={o * k}>
      <ellipse cx={x} cy={y} rx={w * 0.56 * k} ry={w * 0.095 * k} fill="#2b2352" opacity={0.13} />
      <ellipse cx={x} cy={y} rx={w * 0.4 * k} ry={w * 0.06 * k} fill="#2b2352" opacity={0.2} />
    </g>
  );
};

/** puts a moved thing in its place. Its children are drawn around 0,0 = the point where it touches the ground */
export const Placed: React.FC<{m: Motion; H: number; W: number; shade?: number; id: string; children: any}> = ({m, H, W, shade = 1, id, children}) => {
  if (!m.on || m.o <= 0) return null;
  const body = <g transform={`translate(${m.x} ${m.y - m.lift}) rotate(${m.rot}) scale(${m.face * m.sx} ${m.sy})`}>{children}</g>;
  if (!m.clip)
    return (
      <g opacity={m.o}>
        {shade > 0 && <Ground x={m.x} y={m.y} w={W * shade * m.sx} lift={m.lift} />}
        {body}
      </g>
    );
  // sideways: it is drawn before the thing it hides behind. Upwards: the edge at y cuts it off
  if (m.clip !== 'down') return <g opacity={m.o}>{body}</g>;
  const key = `pk${id}${Math.round(m.x)}_${Math.round(m.y)}`;
  return (
    <g opacity={m.o}>
      <clipPath id={key}>
        <rect x={m.x - 2000} y={m.y - 3000} width={4000} height={3000} />
      </clipPath>
      <g clipPath={`url(#${key})`}>{body}</g>
    </g>
  );
};

/** makes your own drawing act: <Act t={t} x={500} y={900} w={200} h={150} hop={3}><rect .../></Act>. Draw it around 0,0 = bottom middle */
export const Act: React.FC<Moves & {w?: number; h?: number; shade?: number; gait?: 'step' | 'waddle' | 'run' | 'roll' | 'slide'; children: any}> = ({children, w = 160, h = 160, shade = 1, gait = 'slide', ...p}) => {
  const s = p.s ?? 1;
  return (
    <Placed m={move(p, h * s, w * s, gait)} H={h} W={w} shade={shade} id="act">
      {children}
    </Placed>
  );
};
