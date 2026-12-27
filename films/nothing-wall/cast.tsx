// The people and things of "How Do You Build a Wall Out of Nothing?"
import React from 'react';
import {Eye, Glow, Laugh, Layer, Motes, Pic, Place, back, blink, cl, eio, eo, hOf, kf, mix, pr, rnd, sc, sn, type P, type View} from '@kit';
import timing from '@film/data/timing.json';

export const INKY = '#1b1014',
  SKIN = '#e0a26d',
  SHADE = '#c47f55',
  EDGE = '#4a1c18',
  CLOTH = '#232323',
  RED = '#c93a2e';

/* ------------------------------------------------------------------ the one line ------------------------------------------------------------------ */
/** The invisible wall. It stands here, in the painting `stage`, for the whole film. Inside the palace is left, outside is right. */
export const WALL = 1060,
  FLOOR = 968,
  GH = 720, // how tall the boy stands
  K = GH / 1267, // one pixel of his picture, on stage
  KNOB = 610; // the door handle, on the same line

/* ------------------------------------------------------------------ faces ------------------------------------------------------------------ */
export type Feel = 'calm' | 'happy' | 'proud' | 'worry' | 'shock' | 'strain' | 'focus' | 'laugh' | 'grin' | 'sad' | 'itch';
type FaceMap = {eyes: [number, number, number][]; m: [number, number, number]; rot?: number; side?: boolean; cheek: [number, number][]};
/** eyes: x, y, size. m: the mouth (in a side view its front end, on the edge of the face). All in the picture's own pixels. */
const FACES: Record<string, FaceMap> = {
  stand: {eyes: [[227, 163, 1], [298, 163, 1]], m: [262, 214, 40], cheek: [[212, 200], [313, 200]]},
  rabbit: {eyes: [[249, 163, 1], [320, 163, 1]], m: [284, 214, 40], cheek: [[234, 200], [335, 200]]},
  big: {eyes: [[470, 160, 1], [540, 160, 1]], m: [505, 209, 44], cheek: [[454, 196], [555, 196]]},
  snip: {eyes: [[285, 167, 0.98], [341, 172, 0.86]], m: [303, 221, 34], rot: 12, cheek: [[270, 206], [344, 210]]},
  pull: {eyes: [[147, 155, 0.98], [200, 151, 0.88]], m: [178, 205, 38], rot: -4, cheek: [[130, 194], [210, 190]]},
  far: {eyes: [[249, 155, 1]], m: [281, 208, 30], side: true, cheek: [[238, 196]]},
  one: {eyes: [[194, 155, 1]], m: [223, 205, 30], side: true, cheek: [[184, 194]]},
  itch: {eyes: [[361, 155, 1]], m: [384, 222, 28], side: true, cheek: [[346, 200]]},
  walk: {eyes: [[388, 160, 1]], m: [418, 212, 30], side: true, cheek: [[376, 200]]},
  near: {eyes: [[338, 163, 1]], m: [347, 231, 30], side: true, rot: 20, cheek: [[314, 204]]},
  queen: {eyes: [[407, 168, 1]], m: [404, 240, 30], side: true, rot: 22, cheek: [[378, 208]]},
  child: {eyes: [[238, 132, 1.02], [294, 129, 0.88]], m: [272, 176, 32], cheek: [[226, 164], [303, 160]]},
};
export type Look = {t: number; mood?: Feel; lx?: number; ly?: number; shut?: number; wide?: number; blush?: number; seed?: number; talk?: number};
const Features: React.FC<Look & {id: string}> = ({t, id, mood = 'calm', lx = 0, ly = 0, shut = 0, wide = 1, blush = 0, seed = 0.4}) => {
  const f = FACES[id],
    skin = id === 'child' ? '#c58a5e' : SKIN,
    dark = id === 'child' ? '#2a1a16' : '#17130f',
    sh = mood === 'shock',
    joy = mood === 'laugh' || mood === 'grin',
    st = mood === 'strain',
    lid = mood === 'focus' ? 0.2 : mood === 'proud' ? 0.3 : mood === 'itch' ? 0.35 : sh ? 0 : 0.07,
    [mx, my, mw] = f.m,
    lip = '#7c2f33',
    // how far a brow is lifted, and how it leans (towards the nose is positive)
    [up, tip] = {calm: [0.5, 4], happy: [0.7, 4], grin: [0.8, 2], laugh: [0.8, 2], proud: [0.95, -4], worry: [0.75, -18], sad: [0.6, -20], shock: [1.15, -2], strain: [0.02, 20], focus: [0.18, 12], itch: [0.5, -14]}[mood];
  return (
    <g>
      {f.cheek.map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={17} ry={11} fill="#f0584a" opacity={0.2 + blush * 0.4} />
      ))}
      {f.eyes.map(([x, y, s], i) => {
        const dir = f.side ? 1 : i ? -1 : 1, // which way the nose is
          r = 13.6 * s * (f.side ? 0.88 : 1) * (sh ? 1.2 : 1) * wide,
          ry = 16.6 * s * (sh ? 1.3 : 1) * wide,
          closed = Math.max(shut, joy ? 1 : blink(t, seed));
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${f.rot || 0})`}>
            {st ? (
              <path d={`M${-dir * r * 0.9} ${-ry * 0.55}L${dir * r * 0.8} 0L${-dir * r * 0.9} ${ry * 0.5}`} transform={`scale(${1 + 0.05 * sn(t, 0.23)})`} stroke={dark} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <>
            {closed < 0.9 && <ellipse rx={r + 2.6} ry={ry + 2.6} fill={dark} />}
            <Eye x={0} y={0} r={r} ry={ry} lx={lx} ly={ly} lid={lid} p={sh ? 0.42 : 0.76} skin={skin} closed={closed} happy={joy} line={dark} pc="#2a1712" w="#fffaf0" />
              </>
            )}
            <path d={`M${-r * 1.05} 0Q0 ${-r * 0.55} ${r * 1.05} 0`} transform={`translate(0 ${-ry - r * (0.35 + up * 0.62)}) rotate(${dir * tip})`} stroke={dark} strokeWidth={7.4 * s} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <g transform={`translate(${mx} ${my}) rotate(${f.rot || 0})`} strokeLinecap="round" strokeLinejoin="round" fill="none" stroke={lip} strokeWidth={5}>
        {f.side ? (
          sh ? (
            <path d="M0 -8Q-20 -10 -20 4Q-18 18 -2 15Z" fill="#5a1a22" strokeWidth={3} />
          ) : joy || mood === 'happy' ? (
            <path d={`M-1 -5Q${-mw * 0.5} ${joy ? 6 : 5} ${-mw} -9Q${-mw * 0.8} ${joy ? 17 : 6} -3 ${joy ? 11 : 1}Z`} fill={joy ? '#5a1a22' : lip} strokeWidth={joy ? 3 : 4} />
          ) : st ? (
            <path d={`M0 -7L${-mw} -5L${-mw + 2} 8L-2 8ZM${-mw * 0.33} -6V8M${-mw * 0.66} -6V8`} fill="#fff" strokeWidth={3} />
          ) : (
            <path d={mood === 'worry' || mood === 'sad' ? `M0 2Q${-mw * 0.4} -6 ${-mw * 0.9} 5` : mood === 'itch' ? `M0 ${sn(t, 0.4) * 4}Q${-mw * 0.4} -7 ${-mw * 0.8} 3` : mood === 'focus' ? `M0 0L${-mw * 0.7} 0` : `M0 -1Q${-mw * 0.5} 5 ${-mw * 0.9} -5`} />
          )
        ) : sh ? (
          <ellipse rx={11} ry={15 + sn(t, 0.5)} fill="#5a1a22" strokeWidth={3} />
        ) : joy ? (
          <Laugh x={0} y={-7} w={mw * (mood === 'laugh' ? 1.4 : 1.15)} h={mood === 'laugh' ? 30 : 19} />
        ) : st ? (
          <path d={`M${-mw * 0.6} -8Q0 -13 ${mw * 0.6} -8L${mw * 0.62} 9Q0 5 ${-mw * 0.62} 9ZM${-mw * 0.2} -10V7M${mw * 0.2} -10V7`} fill="#fff" strokeWidth={3.4} />
        ) : mood === 'worry' ? (
          <path d={`M${-mw * 0.45} 3q${mw * 0.15} -9 ${mw * 0.3} 0t${mw * 0.3} 0t${mw * 0.3} 0`} />
        ) : mood === 'sad' ? (
          <path d={`M${-mw * 0.4} 5Q0 -10 ${mw * 0.4} 5`} />
        ) : mood === 'focus' ? (
          <path d={`M${-mw * 0.32} 0H${mw * 0.32}`} />
        ) : mood === 'proud' ? (
          <path d={`M${-mw * 0.4} -1Q${mw * 0.1} 9 ${mw * 0.5} -6`} />
        ) : (
          <path d={`M${-mw * 0.5} -3Q0 ${mood === 'happy' ? 15 : 9} ${mw * 0.5} -3`} />
        )}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ the boy, as painted ------------------------------------------------------------------ */
export type Pose = 'stand' | 'rabbit' | 'snip' | 'far' | 'near' | 'one' | 'itch' | 'walk' | 'pull' | 'big' | 'queen' | 'child' | 'teacher' | 'pair';
export const size = (id: string): P => {
  const w = 1 / sc(id, 1);
  return [w, hOf(id, 1) * w];
};
/** x, y = the point between the feet. gh = how tall the boy stands, whoever this is. a leans about the feet, sy squashes. */
export const Actor: React.FC<Look & {id: Pose; x: number; y: number; gh?: number; flip?: boolean; a?: number; sx?: number; sy?: number; o?: number; shadow?: number; skew?: number; now?: number}> = ({
  t, id, x, y, now = t, gh = GH, flip, a = 0, sx = 1, sy = 1, o = 1, shadow = 1, skew = 0, seed = 0.4, ...look
}) => {
  if (o <= 0) return null;
  const [W, H] = size(id),
    k = gh / 1267;
  return (
    <g opacity={cl(o)}>
      {shadow > 0 && <ellipse cx={x} cy={y - 4 * k} rx={W * 0.4 * k} ry={22 * k} fill="#5a2f12" opacity={0.26 * shadow} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) skewX(${skew}) scale(${(flip ? -1 : 1) * k * sx} ${k * sy * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H + 4})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {FACES[id] && <Features t={now} id={id} seed={seed} {...look} />}
      </g>
    </g>
  );
};
/** where a pixel of a picture lands */
export const spot = (id: Pose, x: number, y: number, px: number, py: number, gh = GH, flip = false): P => {
  const [W, H] = size(id),
    k = gh / 1267;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - 4 - py) * k];
};

/** The boy who pulls a heavy thing. Both fists stay on the handle at hx, hy while the body leans about the feet. */
export const PullBoy: React.FC<Look & {hx: number; hy: number; floor?: number; a?: number; gh?: number; flip?: boolean}> = ({t, hx, hy, floor = FLOOR, a = 0, gh = GH, flip, ...look}) => {
  const [W, H] = size('pull'),
    k = gh / 1267,
    g = (a * Math.PI) / 180,
    lx = (flip ? -1 : 1) * (505 - W / 2) * k,
    ly = (hy - floor - lx * Math.sin(g)) / Math.cos(g);
  return <Actor t={0} id="pull" x={hx - (lx * Math.cos(g) - ly * Math.sin(g))} y={floor} gh={gh} flip={flip} a={a} sy={ly / ((535 - H + 4) * k)} {...{...look, now: t}} />;
};

/* ------------------------------------------------------------------ hands ------------------------------------------------------------------ */
/** A flat hand seen from its edge. The palm is the line x = 0, the heel of the hand is at y = 0, the fingers point up. */
export const FlatHand: React.FC<{dark?: boolean}> = ({dark}) => {
  const s = dark ? '#c98c5f' : SKIN,
    d = dark ? '#a5683f' : SHADE;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M-50 -6C-41 -16 -38 -32 -38 -62C-37 -90 -30 -108 -22 -122C-17 -131 -7 -130 -6 -121C-1 -119 0 -112 0 -102L0 -8C0 10 -12 22 -30 34Z" fill={s} stroke={EDGE} strokeWidth={5} />
      <path d="M-2.5 -84L-2.5 -8C-3 8 -13 19 -30 31L-38 18C-22 8 -14 -2 -12 -20L-9 -84Z" fill={d} opacity={0.8} />
      <path d="M-31 -60Q-28 -90 -15 -114M-19 -56Q-17 -82 -7 -106" stroke={EDGE} strokeWidth={4} fill="none" />
    </g>
  );
};
/** a closed hand round something: the grip is at 0, 0 */
export const Fist: React.FC<{dark?: boolean}> = ({dark}) => (
  <g strokeLinejoin="round" strokeLinecap="round" stroke={EDGE} strokeWidth={5}>
    <path d="M-62 -14C-46 -34 -18 -42 4 -36C22 -32 26 -18 24 0C24 20 14 34 -8 34C-30 36 -48 28 -62 18Z" fill={dark ? '#c98c5f' : SKIN} />
    <path d="M-2 -34C16 -32 24 -24 22 -14L0 -14M22 -12C26 -4 24 4 20 6L-2 4M20 8C22 16 18 22 12 24L-6 20" fill="none" strokeWidth={4} />
    <path d="M-40 -14C-24 -22 -8 -20 2 -8" fill="none" strokeWidth={4} />
  </g>
);
type Pt = {x: number; y: number};
/** a sleeve from the shoulder to the wrist, with an elbow that hangs down */
const Sleeve: React.FC<{s: Pt; w: Pt; dark?: boolean; up?: number}> = ({s, w, dark, up = 1}) => {
  const A = 186,
    B = 178,
    d = Math.hypot(w.x - s.x, w.y - s.y),
    f = Math.max(1, d / (A + B - 2)),
    a = A * f,
    b = B * f,
    q = Math.acos(cl((a * a + d * d - b * b) / (2 * a * d), -1, 1)),
    g = Math.atan2(w.y - s.y, w.x - s.x) + q * up,
    // the elbow stays on his side of the wall, too
    e = {x: Math.min(s.x + Math.cos(g) * a, -56), y: s.y + Math.sin(g) * a};
  const seg = (p: Pt, r1: number, q2: Pt, r2: number, over = 0) => {
    const h = Math.atan2(q2.y - p.y, q2.x - p.x),
      nx = -Math.sin(h),
      ny = Math.cos(h),
      ex = q2.x + Math.cos(h) * over,
      ey = q2.y + Math.sin(h) * over;
    return `M${p.x + nx * r1} ${p.y + ny * r1}L${ex + nx * r2} ${ey + ny * r2}L${ex - nx * r2} ${ey - ny * r2}L${p.x - nx * r1} ${p.y - ny * r1}Z`;
  };
  const r = [43, 38, 32],
    fill = dark ? '#171717' : CLOTH,
    h1 = Math.atan2(e.y - s.y, e.x - s.x),
    h2 = Math.atan2(w.y - e.y, w.x - e.x),
    off = (p: Pt, h: number, n: number) => `${p.x + Math.sin(h) * n} ${p.y - Math.cos(h) * n}`;
  const body = (
    <>
      <circle cx={s.x} cy={s.y} r={r[0]} />
      <path d={seg(s, r[0], e, r[1])} />
      <circle cx={e.x} cy={e.y} r={r[1]} />
      <path d={seg(e, r[1], w, r[2])} />
    </>
  );
  return (
    <g strokeLinejoin="round">
      <g fill="#0b0b0b" stroke="#0b0b0b" strokeWidth={11}>
        <path d={seg(s, r[0], e, r[1])} />
        <circle cx={e.x} cy={e.y} r={r[1]} />
        <path d={seg(e, r[1], w, r[2])} />
      </g>
      <g fill={fill}>{body}</g>
      {[[s, e, h1, r[0] - 12], [e, w, h2, r[2] - 9]].map(([p, q, h, n]: any, i) => (
        <path key={i} d={`M${off({x: mix(p.x, q.x, 0.24), y: mix(p.y, q.y, 0.24)}, h, n)}L${off({x: mix(p.x, q.x, 0.8), y: mix(p.y, q.y, 0.8)}, h, n)}`} stroke={dark ? '#2b2b2b' : '#3f3f3f'} strokeWidth={8} fill="none" strokeLinecap="round" />
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ the boy at the wall ------------------------------------------------------------------ */
/**
 * His hands are nailed to the wall and his body is not. The painted body has its arms cut away; the arms are drawn from the shoulders
 * to the hands, so whatever the body does, a palm that touches stays on the line x = WALL to the last pixel.
 */
export type Base = 'one' | 'near' | 'far';
const BODY: Record<Base, {keep: string; chest: string; front: P; rear: P; at: number}> = {
  // keep: the part of the picture without arms. chest: the front of the shirt, which the arm used to hide. at: the picture pixel that stands at body x
  one: {keep: 'M-20 -20H300V268H168Q206 300 208 372L232 372V1120H340V1300H-20Z', chest: 'M166 292Q204 312 207 376', front: [126, 336], rear: [172, 350], at: 130},
  near: {keep: 'M-20 -20H438V130L374 220L350 238L330 268L258 292Q284 400 224 542H340V1300H-20Z', chest: 'M256 290Q284 400 222 545', front: [168, 372], rear: [232, 336], at: 150},
  far: {keep: 'M-20 -20H420V250L252 256L238 288Q306 314 330 400H640V1300H-20Z', chest: 'M238 284Q306 314 332 404', front: [214, 350], rear: [276, 322], at: 330},
};
export type Touch = {
  /** height of the heel of the hand above the floor, in pixels of his picture */
  y: number;
  /** 0 = away from the wall, 1 = flat on the wall */
  on: number;
  /** where the hand waits when it is away: distance from the wall, and height */
  x0?: number;
  y0?: number;
  /** how far it is turned while it waits: 46 = ready, 150 = hanging down */
  r0?: number;
  fist?: boolean;
  /** pushes the hand through the line (only for the door that opens, and for the bad wall) */
  dx?: number;
};
/** the hand: where it is and how it leans. It lands flat, and it leaves heel first, fingertips last. */
const handAt = (h: Touch) => {
  const p = cl(h.on),
    swing = h.r0 === 150 ? Math.sin(Math.PI * p) : 0, // a hanging arm comes up in a curve, almost straight
    x = mix(-(h.x0 ?? 150), 0, p) + 90 * swing + (h.dx || 0),
    y = 70 * swing - mix(h.y0 ?? h.y - 60, h.y, p),
    r = (1 - p) * (h.r0 ?? 46); // clockwise about the fingertips: the heel comes away first
  const g = (r * Math.PI) / 180,
    tx = -8,
    ty = -120,
    turn = (px: number, py: number) => ({x: x + tx + (px - tx) * Math.cos(g) - (py - ty) * Math.sin(g), y: y + ty + (px - tx) * Math.sin(g) + (py - ty) * Math.cos(g)});
  return {x, y, r, wrist: h.fist ? {x: x - 60, y: y + 2} : turn(-40, 14)};
};
export const WallBoy: React.FC<
  Look & {
    base: Base;
    /** where his body stands, in picture pixels from the wall (negative is before it) */
    bx: number;
    /** leans the body from the feet, degrees, positive = towards the wall */
    lean?: number;
    near?: Touch;
    rear?: Touch;
    /** -1 = he stands on the other side and faces left */
    side?: 1 | -1;
    wall?: number;
    floor?: number;
    gh?: number;
    o?: number;
    ghost?: string;
    sy?: number;
  }
> = ({t, base, bx, lean = 0, near, rear, side = 1, wall = WALL, floor = FLOOR, gh = GH, o = 1, ghost, sy = 1, ...look}) => {
  const B = BODY[base],
    [W, H] = size(base),
    k = gh / 1267,
    tan = Math.tan((lean * Math.PI) / 180);
  const sh = ([px, py]: P): Pt => {
    const y = (py - H + 4) * sy;
    return {x: bx + px - B.at - tan * y, y};
  };
  const hn = near && handAt(near),
    hr = rear && handAt(rear),
    id = `b${base}${side}${ghost ? 'g' : ''}`;
  const hand = (h: ReturnType<typeof handAt>, T: Touch, dark: boolean) => (
    <g transform={T.fist ? `translate(${h.x} ${h.y})` : `translate(${h.x} ${h.y}) rotate(${h.r} -8 -120)`}>{T.fist ? <Fist dark={dark} /> : <FlatHand dark={dark} />}</g>
  );
  return (
    <g opacity={o}>
      {!ghost && <ellipse cx={wall + side * bx * k} cy={floor - 2} rx={W * 0.36 * k} ry={13} fill="#5a2f12" opacity={0.26} />}
      <g transform={`translate(${wall} ${floor}) scale(${side * k} ${k})`} style={ghost ? {filter: ghost} : undefined}>
        {hr && (
          <g>
            {hand(hr, rear!, true)}
            <Sleeve s={sh([B.rear[0] - 30 * (1 - cl(rear!.on)), B.rear[1]])} w={hr.wrist} dark />
          </g>
        )}
        <g transform={`translate(${bx} 0) skewX(${-lean}) scale(1 ${sy}) translate(${-B.at} ${-H + 4})`}>
          <clipPath id={id}>
            <path d={B.keep} />
          </clipPath>
          <g clipPath={`url(#${id})`}>
            <Pic id={base} x={0} y={0} w={W} />
          </g>
          <path d={B.chest} fill="none" stroke="#0b0b0b" strokeWidth={7} strokeLinecap="round" />
          <Features t={t} id={base} {...look} />
        </g>
        {hn && (
          <g>
            {hand(hn, near!, false)}
            <Sleeve s={sh(B.front)} w={hn.wrist} />
          </g>
        )}
      </g>
    </g>
  );
};
/** a dry little burst where a palm lands: x and y on the stage */
export const Toc: React.FC<{t: number; a: number; x: number; y: number; side?: 1 | -1}> = ({t, a, x, y, side = 1}) => {
  const p = (t - a) / 0.42;
  if (p < 0 || p > 1) return null;
  return (
    <g transform={`translate(${x} ${y})`} stroke="#f08a2a" strokeWidth={7 * (1 - p)} strokeLinecap="round">
      {[-62, -30, 0, 30, 62].map((d) => {
        const g = (d * Math.PI) / 180,
          r0 = 34 + eo(p) * 34,
          r1 = r0 + 26 * (1 - p);
        return <path key={d} d={`M${side * Math.cos(g) * r0} ${Math.sin(g) * r0}L${side * Math.cos(g) * r1} ${Math.sin(g) * r1}`} />;
      })}
    </g>
  );
};
/** the dotted line that shows, for a second, where the wall is */
export const Dots: React.FC<{t: number; a: number; b: number; y0?: number; y1?: number}> = ({t, a, b, y0 = 118, y1 = FLOOR}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, eo),
    o = 1 - pr(t, b - 0.3, b);
  return (
    <g opacity={o}>
      <path d={`M${WALL} ${mix((y0 + y1) / 2, y0, p)}V${mix((y0 + y1) / 2, y1, p)}`} stroke="#fff" strokeWidth={13} opacity={0.75} />
      <path d={`M${WALL} ${mix((y0 + y1) / 2, y0, p)}V${mix((y0 + y1) / 2, y1, p)}`} stroke="#1c7f8c" strokeWidth={6} strokeDasharray="2 17" strokeLinecap="round" />
    </g>
  );
};

/* ------------------------------------------------------------------ the narrator ------------------------------------------------------------------ */
const WORDS = (timing as any).words as [number, string, number][];
/** how far the narrator's mouth is open: it follows the spoken words */
export const talking = (t: number) => {
  let v = 0;
  for (const [, w, a] of WORDS) {
    const d = Math.min(0.34, 0.12 + w.length * 0.03);
    if (t >= a && t < a + d) v = Math.max(v, Math.sin(((t - a) / d) * Math.PI));
  }
  return v;
};
export type MicFeel = 'chat' | 'proud' | 'worry' | 'shock' | 'hush' | 'pain' | 'sly' | 'joy' | 'off' | 'calm';
const Glove: React.FC<{x: number; y: number; r?: number; flip?: boolean; kind?: 'open' | 'fist' | 'point'}> = ({x, y, r = 0, flip, kind = 'open'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -1 : 1} 1)`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" fill="#fffdf8">
    {kind === 'open' ? (
      <path d="M-14 24C-26 12 -34 -2 -30 -8C-26 -14 -18 -6 -15 0L-18 -30C-18 -40 -7 -40 -6 -30L-3 -12L0 -36C2 -45 13 -43 12 -34L10 -12L18 -28C22 -36 32 -31 29 -23C24 -4 22 14 12 24Z" />
    ) : kind === 'point' ? (
      <path d="M-14 24C-26 14 -26 -8 -14 -12L-10 -44C-9 -54 3 -54 3 -44L3 -14C18 -14 22 6 12 24Z" />
    ) : (
      <path d="M-14 24C-30 14 -28 -16 -8 -18C16 -20 26 4 12 24ZM-10 -6H6M-8 6H8" />
    )}
    <rect x={-18} y={22} width={34} height={13} rx={6} fill="#e9e3d8" />
  </g>
);
/** x, y = the foot of the stand. gl, gr = where the two gloves are, from the middle of the head. */
export const Mic: React.FC<{t: number; x: number; y: number; s?: number; feel?: MicFeel; lx?: number; ly?: number; a?: number; bend?: number; gl?: [number, number, number?]; gr?: [number, number, number?]; kind?: 'open' | 'fist' | 'point'; hat?: number; o?: number; red?: number; mute?: boolean; drop?: number}> = ({
  t, x, y, s = 1, feel = 'chat', lx = 0.5, ly = 0, a = 0, bend = 0, gl, gr, kind = 'open', hat = 0, o = 1, red = 0, mute, drop = 0,
}) => {
  if (o <= 0) return null;
  const say = mute ? 0 : talking(t),
    hx = bend * 1.5,
    hy = -330 + Math.abs(bend) * 0.55 + drop - say * 5,
    tilt = a + sn(t, 3.1) * 1.6 + bend * 0.32;
  const [gx, gy, gr1 = -12] = gl || [-104 + sn(t, 2.3) * 5, 74 + sn(t, 1.9) * 8 - say * 16, -14],
    [qx, qy, gr2 = 12] = gr || [104 + sn(t, 2.1) * 5, 66 + sn(t, 1.7, 0.3) * 8 - say * 26, 14];
  const eyes = feel === 'hush' || feel === 'shock' ? 1.2 : 1,
    shut = feel === 'off' ? 1 : feel === 'pain' ? 0.75 : feel === 'joy' ? 1 : blink(t, 0.77),
    brow = {chat: [0.5, 6], proud: [0.8, -8], worry: [0.7, -20], shock: [1, 0], hush: [0.9, -16], pain: [0.3, -22], sly: [0.5, 14], joy: [0.8, 0], off: [0.2, 0], calm: [0.5, 0]}[feel];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse rx={92} ry={15} fill="#5a2f12" opacity={0.28} cy={4} />
      <g stroke={INKY} strokeWidth={6} strokeLinejoin="round">
        <path d="M-70 2Q-70 -20 0 -22Q70 -20 70 2Z" fill="url(#micmetal)" />
        <path d={`M0 -18Q${-bend * 0.2} -170 ${hx} ${hy + 80}`} stroke={INKY} strokeWidth={21} fill="none" strokeLinecap="round" />
        <path d={`M0 -18Q${-bend * 0.2} -170 ${hx} ${hy + 80}`} stroke="#b9c4cc" strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>
      <defs>
        <linearGradient id="micmetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#cbd5dc" />
          <stop offset="1" stopColor="#8596a3" />
        </linearGradient>
      </defs>
      <g transform={`translate(${hx} ${hy}) rotate(${tilt})`} strokeLinejoin="round" strokeLinecap="round">
        <path d="M-30 78H30L22 104H-22Z" fill="#8596a3" stroke={INKY} strokeWidth={6} />
        <rect x={-74} y={-88} width={148} height={172} rx={72} fill="url(#micmetal)" stroke={INKY} strokeWidth={7} />
        {/* the grille */}
        {[-62, -46, 50, 64].map((q) => (
          <path key={q} d={`M${-Math.sqrt(1 - (q / 88) ** 2) * 62} ${q}H${Math.sqrt(1 - (q / 88) ** 2) * 62}`} stroke="#7b8b97" strokeWidth={5} />
        ))}
        <rect x={-74} y={-34} width={148} height={74} fill="#fff4e2" stroke={INKY} strokeWidth={5} />
        <rect x={-74} y={-34} width={148} height={74} fill="#ff6a4d" opacity={red * 0.55} />
        {[-1, 1].map((d) => (
          <g key={d}>
            <Eye x={d * 29} y={-8} r={13 * eyes} ry={16 * eyes} lx={lx} ly={ly} p={0.6} skin="#fff4e2" closed={shut} happy={feel === 'joy'} line={INKY} w="#fff" pc="#1d2a38" brow={[brow[0], brow[1] * d, 0]} bc={INKY} lid={feel === 'sly' ? 0.35 : 0} />
            {shut < 0.9 && <ellipse cx={d * 29} cy={-8} rx={13 * eyes} ry={16 * eyes} fill="none" stroke={INKY} strokeWidth={3} />}
            <ellipse cx={d * 52} cy={14} rx={10} ry={7} fill="#ff7f66" opacity={0.35 + red * 0.5} />
          </g>
        ))}
        {say > 0.05 && feel !== 'hush' ? (
          <ellipse cy={23} rx={13 + 5 * say} ry={3 + 11 * say} fill="#5a1a22" stroke={INKY} strokeWidth={3} />
        ) : feel === 'shock' ? (
          <ellipse cy={24} rx={8} ry={11} fill="#5a1a22" />
        ) : (
          <path d={feel === 'worry' || feel === 'pain' ? 'M-14 27Q0 15 14 27' : 'M-15 20Q0 32 15 20'} stroke={INKY} strokeWidth={5} fill="none" />
        )}
        {hat > 0 && (
          <g transform={`translate(0 ${-82 - (1 - hat) * 160}) rotate(${-6 + sn(t, 0.5) * 3})`} stroke={INKY} strokeWidth={6}>
            <path d="M-52 0Q-56 -62 -30 -62Q0 -50 30 -62Q56 -62 52 0Z" fill="#e8b13a" />
            <path d="M-52 -4Q0 12 52 -4L53 -20Q0 -6 -53 -20Z" fill={RED} strokeWidth={4} />
            <ellipse rx={92} ry={13} cy={2} fill="#e8b13a" />
          </g>
        )}
        <Glove x={gx} y={gy} r={gr1} kind={feel === 'hush' ? 'open' : kind} />
        <Glove x={qx} y={qy} r={gr2} flip kind={feel === 'hush' ? 'open' : kind} />
      </g>
    </g>
  );
};
/** an empty speech bubble; the tip is at 0, 0 */
export const Bubble: React.FC<{x: number; y: number; s?: number; k?: number; flip?: boolean; c?: string; lines?: number}> = ({x, y, s = 1, k = 1, flip, c = '#fffdf6', lines = 0}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * k})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
      <path transform={flip ? 'scale(-1 1)' : undefined} d="M0 0Q26 -18 28 -48C-20 -52 -44 -78 -40 -112C-36 -152 20 -170 92 -170C168 -170 222 -150 224 -110C226 -70 176 -48 78 -46Q52 -12 0 0Z" fill={c} />
      {lines > 0 && (
        <g transform={flip ? 'scale(-1 1)' : undefined} strokeWidth={9} strokeLinecap="round" stroke="#c9c2b4">
          {[0, 1, 2].slice(0, lines).map((i) => (
            <path key={i} d={`M${-2 + i * 4} ${-134 + i * 26}h${[180, 188, 110][i]}`} />
          ))}
        </g>
      )}
    </g>
  );

/* ------------------------------------------------------------------ the audience ------------------------------------------------------------------ */
/** shoes, knees and a pair of hands: the lower half of somebody in the front row */
const Lap: React.FC<{x: number; c: string; skirt?: boolean; skin: string; lift?: number}> = ({x, c, skirt, skin, lift = 0}) => (
  <g transform={`translate(${x} ${-lift})`} stroke={INKY} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 6} 1046Q${d * 8} 1032 ${d * 24} 1032Q${d * 42} 1034 ${d * 44} 1048Z`} fill="#3a2a2a" />
    ))}
    {skirt ? (
      <g>
        <path d="M-46 946Q-44 924 0 924Q44 924 46 946L54 1036Q0 1048 -54 1036Z" fill={c} />
        <path d="M-20 944L-28 1036M4 946V1040M26 944L32 1036" fill="none" strokeWidth={2.4} opacity={0.6} />
      </g>
    ) : (
      [-1, 1].map((d) => <path key={d} d={`M${d * 3} 944Q${d * 4} 922 ${d * 26} 922Q${d * 50} 924 ${d * 48} 950L${d * 42} 1034H${d * 8}Z`} fill={c} />)
    )}
    {[-1, 1].map((d) => (
      <ellipse key={d} cx={d * 14} cy={928} rx={14} ry={9} fill={skin} transform={`rotate(${d * 14} ${d * 14} 928)`} />
    ))}
  </g>
);
type Kind = {skin: string; hair: string; top: string; top2: string; style: 'short' | 'long' | 'turban' | 'bob' | 'bald' | 'bun' | 'curly' | 'bunch'; specs?: boolean; beard?: string; ear?: string; collar: 'suit' | 'round' | 'saree' | 'band' | 'polo'};
export const KINDS: Kind[] = [
  {skin: '#d99a68', hair: '#1f1a1c', top: '#2f4a7a', top2: '#ffffff', style: 'short', specs: true, collar: 'suit'},
  {skin: '#e3ab78', hair: '#241518', top: '#e8694f', top2: '#f6c65b', style: 'long', ear: '#f6c65b', collar: 'saree'},
  {skin: '#cf8f5d', hair: '#2a1c1a', top: '#f4ead6', top2: '#c9a04c', style: 'turban', beard: '#2a1c1a', collar: 'band'},
  {skin: '#c98a5a', hair: '#17131a', top: '#2a9a94', top2: '#ffffff', style: 'bob', ear: '#ffffff', collar: 'round'},
  {skin: '#dba274', hair: '#e8e6e4', top: '#7fb8de', top2: '#ffffff', style: 'bald', specs: true, beard: '#e8e6e4', collar: 'round'},
  {skin: '#d6965f', hair: '#1c1416', top: '#f2b632', top2: '#c93a2e', style: 'bun', ear: '#c93a2e', collar: 'saree'},
  {skin: '#b97a4c', hair: '#2b1a14', top: '#d8493a', top2: '#ffffff', style: 'curly', collar: 'polo'},
  {skin: '#e0ab80', hair: '#cfcbd0', top: '#b9a3d9', top2: '#f4ead6', style: 'bun', specs: true, ear: '#e9e3d8', collar: 'saree'},
];
export type GuestFeel = 'calm' | 'shock' | 'joy' | 'smile' | 'puzzled' | 'duck';
/** 0, 0 = the middle of the head; the shoulders are at 92 and the body goes down to 330 */
export const Guest: React.FC<{t: number; i: number; x: number; y: number; s?: number; feel?: GuestFeel; lx?: number; ly?: number; a?: number; clap?: number; seed?: number; flip?: boolean; simple?: boolean}> = ({
  t, i, x, y, s = 1, feel = 'smile', lx = 0, ly = 0, a = 0, clap = 0, seed = 0, flip, simple,
}) => {
  const q = KINDS[i % KINDS.length],
    sh = feel === 'shock' || feel === 'duck',
    line = {stroke: INKY, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    shut = feel === 'joy' ? 1 : feel === 'duck' ? 1 : blink(t, seed + i * 0.31),
    nod = a + sn(t, 3.4, seed) * 1.6,
    c = Math.abs(sn(t, 0.42, seed));
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g {...line}>
        <path d="M-104 330C-116 190 -112 122 -58 100L-24 88H24L58 100C112 122 116 190 104 330Z" fill={q.top} />
        <path d="M-70 210C-76 250 -76 290 -72 330M70 210C76 250 76 290 72 330" fill="none" strokeWidth={4} opacity={0.75} />
        {q.collar === 'suit' && <path d="M-26 90L0 156L26 90L10 82H-10ZM-26 90L-44 108L-8 210M26 90L44 108L8 210" fill={q.top2} />}
        {q.collar === 'suit' && <path d="M-7 116H7L12 190L0 206L-12 190Z" fill={RED} strokeWidth={4} />}
        {q.collar === 'saree' && <path d="M-26 90Q0 124 26 90L52 98C10 170 -50 230 -108 262L-109 200C-60 170 -34 130 -48 98Z" fill={q.top2} />}
        {q.collar === 'round' && <path d="M-30 90Q0 128 30 90" fill={q.skin} />}
        {q.collar === 'band' && <path d="M-24 80H24L26 102Q0 112 -26 102ZM0 108V300" fill={q.top2} />}
        {q.collar === 'polo' && <path d="M-34 88L0 132L34 88L22 80H-22Z" fill={q.top2} />}
      </g>
      <g transform={`rotate(${nod} 0 70)`}>
        <g {...line}>
          {q.style === 'long' && <path d="M-62 -10C-72 60 -78 110 -58 132C-30 120 30 120 58 132C78 110 72 60 62 -10Z" fill={q.hair} />}
          {q.style === 'bob' && <path d="M-66 -20C-78 40 -72 66 -56 70H56C72 66 78 40 66 -20Z" fill={q.hair} />}
          {q.style === 'bun' && <circle cx={0} cy={-76} r={27} fill={q.hair} />}
          <path d="M-20 50H20V88Q0 104 -20 88Z" fill={q.skin} />
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * 58} cy={4} rx={11} ry={15} fill={q.skin} />
          ))}
          <path d="M-57 -14C-58 -62 58 -62 57 -14C58 34 34 70 0 70C-34 70 -58 34 -57 -14Z" fill={q.skin} />
        </g>
        {q.beard && q.style === 'turban' && <path d="M-55 6C-54 48 -36 78 0 80C36 78 54 48 55 6C44 26 28 22 0 20C-28 22 -44 26 -55 6Z" fill={q.beard} {...line} strokeWidth={4} />}
        {q.style !== 'turban' && [-34, 34].map((d) => <ellipse key={d} cx={d} cy={22} rx={12} ry={7} fill="#f0584a" opacity={0.28} />)}
        {[-1, 1].map((d) => (
          <g key={d}>
            {!simple && shut < 0.9 && <ellipse cx={d * 24} cy={-2} rx={sh ? 14 : 12} ry={sh ? 18 : 15} fill={INKY} />}
            <Eye x={d * 24} y={-2} r={sh ? 12 : 10} ry={sh ? 16 : 13} lx={lx * (flip ? -1 : 1)} ly={ly} p={sh ? 0.5 : 0.8} skin={q.skin} closed={shut} happy={feel === 'joy'} line={INKY} w="#fffaf0" pc="#24150f" brow={[sh ? 1 : feel === 'puzzled' ? (d > 0 ? 1 : 0.4) : 0.65, d * (feel === 'puzzled' ? -10 : 4), 0]} bc={q.style === 'bald' ? '#cfcac6' : q.hair === '#cfcbd0' ? '#a7a2a8' : q.hair} />
          </g>
        ))}
        <path d="M-3 10Q8 18 -4 20" stroke={EDGE} strokeWidth={3.6} fill="none" strokeLinecap="round" opacity={0.7} />
        {feel === 'shock' ? (
          <ellipse cy={42} rx={9} ry={13} fill="#5a1a22" />
        ) : feel === 'joy' ? (
          <Laugh x={0} y={31} w={42} h={22} />
        ) : feel === 'duck' ? (
          <path d="M-14 42Q0 30 14 42" stroke="#6b2a2a" strokeWidth={4.6} fill="none" strokeLinecap="round" />
        ) : (
          <path d={feel === 'smile' ? 'M-15 36Q0 50 15 36' : 'M-10 40H10'} stroke="#6b2a2a" strokeWidth={4.6} fill="none" strokeLinecap="round" />
        )}
        {q.beard && q.style === 'bald' && <path d="M-22 33Q0 18 22 33Q12 36 0 31Q-12 36 -22 33Z" fill={q.beard} {...line} strokeWidth={3} />}
        {q.specs && (
          <g fill="none" stroke="#6a4a1c" strokeWidth={4}>
            <circle cx={-24} cy={-1} r={19} />
            <circle cx={24} cy={-1} r={19} />
            <path d="M-5 -3Q0 -7 5 -3" />
          </g>
        )}
        <g {...line}>
          {q.style === 'short' && <path d="M-61 -6C-72 -78 66 -86 61 -6C54 -22 50 -32 46 -40C10 -26 -30 -28 -48 -42C-52 -30 -56 -20 -61 -6Z" fill={q.hair} />}
          {(q.style === 'long' || q.style === 'bun') && <path d="M-63 10C-76 -84 76 -84 63 10C58 -20 40 -40 2 -52C-40 -40 -58 -20 -63 10Z" fill={q.hair} />}
          {q.style === 'bob' && <path d="M-66 20C-78 -84 78 -84 66 20C60 -8 56 -22 50 -28C16 -22 -24 -22 -50 -28C-56 -20 -60 -6 -66 20Z" fill={q.hair} />}
          {q.style === 'curly' && <path d="M-60 -4C-82 -14 -78 -46 -58 -46C-60 -74 -28 -82 -18 -68C-6 -88 22 -84 26 -68C46 -80 68 -62 58 -44C80 -40 78 -12 60 -4C56 -22 48 -30 38 -28C20 -22 -20 -22 -38 -28C-50 -28 -56 -20 -60 -4Z" fill={q.hair} />}
          {q.style === 'bald' && [-1, 1].map((d) => <path key={d} transform={`scale(${d} 1)`} d="M52 -30C70 -28 74 2 62 14C56 6 54 -10 52 -30Z" fill={q.hair} />)}
          {q.style === 'turban' && <path d="M-66 -10C-84 -100 84 -100 66 -10C40 -34 14 -40 0 -44C-14 -40 -40 -34 -66 -10Z" fill="#f2a62c" />}
          {q.style === 'turban' && <path d="M0 -44C-20 -52 -50 -44 -70 -34M0 -44C20 -52 50 -44 70 -34M0 -44C-10 -66 -40 -74 -56 -66M0 -44C10 -66 40 -74 56 -66" fill="none" strokeWidth={3.6} />}
        </g>
        {q.ear && [-1, 1].map((d) => <circle key={d} cx={d * 60} cy={24} r={6} fill={q.ear} stroke={INKY} strokeWidth={2.5} />)}
      </g>
      {clap > 0 && (
        <g {...line} fill={q.skin} transform={`translate(0 ${150 - clap * 30})`}>
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${d * (8 + c * 34)} 0) scale(${d} 1) rotate(${10 + c * 14})`}>
              <path d="M70 92L22 34L44 20L104 70Z" fill={q.top} />
              <path d="M4 -38C14 -46 26 -36 26 -22L42 22L20 36C4 26 0 8 0 -10Z" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};
/** the same people from behind; 0, 0 = the middle of the head */
export const GuestBack: React.FC<{t: number; i: number; x: number; y: number; s?: number; a?: number; up?: number; hands?: number}> = ({t, i, x, y, s = 1, a = 0, up = 0, hands = 0}) => {
  const q = KINDS[i % KINDS.length],
    line = {stroke: INKY, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    c = Math.abs(sn(t, 0.4, i * 0.17));
  return (
    <g transform={`translate(${x} ${y - up}) scale(${s})`} {...line}>
      {hands > 0 && [-1, 1].map((d) => (
        <g key={d} fill="none">
          {/* arms up, clapping over the head */}
          <path d={`M${d * 86} 150L${d * 104} 4L${d * (30 + c * 44)} -104`} stroke={INKY} strokeWidth={42} />
          <path d={`M${d * 86} 150L${d * 104} 4L${d * (30 + c * 44)} -104`} stroke={q.top} strokeWidth={32} />
          <g transform={`translate(${d * (24 + c * 46)} -112) scale(${d} 1) rotate(${c * 22 - 4})`} fill={q.skin}>
            <path d="M-16 6C-22 -22 -22 -50 -18 -78C-16 -86 -6 -86 -5 -78C-4 -88 8 -88 8 -78C10 -84 20 -82 19 -72L18 -34C28 -42 38 -36 32 -26L18 4C12 14 -12 16 -16 6Z" />
            <path d="M-5 -78V-44M8 -76V-44" strokeWidth={3.5} />
          </g>
        </g>
      ))}
      <path d="M-104 330C-116 180 -112 122 -58 100L-24 84H24L58 100C112 122 116 180 104 330Z" fill={q.top} />
      <g transform={`rotate(${a + sn(t, 3.6, i * 0.2) * 1.5} 0 70)`}>
        <path d="M-20 44H20V92H-20Z" fill={q.skin} />
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * 58} cy={6} rx={10} ry={14} fill={q.skin} />
        ))}
        {q.style === 'bald' ? (
          <>
            <path d="M-57 -14C-58 -66 58 -66 57 -14C58 34 34 66 0 66C-34 66 -58 34 -57 -14Z" fill={q.skin} />
            <path d="M-60 -10C-54 20 54 20 60 -10C64 30 40 58 0 58C-40 58 -64 30 -60 -10Z" fill={q.hair} />
          </>
        ) : q.style === 'turban' ? (
          <path d="M-54 0C-56 60 56 60 54 0Z" fill={q.hair} />
        ) : null}
        {q.style === 'bald' ? null : q.style === 'turban' ? (
          <path d="M-64 6C-84 -96 84 -96 64 6C40 34 -40 34 -64 6ZM-66 -20Q0 -60 66 -30M-60 6Q0 -30 66 -8" fill="#f2a62c" />
        ) : q.style === 'long' ? (
          <>
            <path d="M-62 -10C-70 -84 70 -84 62 -10C70 50 66 100 40 146C26 134 14 150 0 160C-14 150 -26 134 -40 146C-66 100 -70 50 -62 -10Z" fill={q.hair} />
            <path d="M-34 -52C-46 0 -42 70 -26 122M0 -64C-4 10 0 70 0 134M34 -52C46 0 42 70 26 122" stroke="#5a4146" strokeWidth={4} fill="none" />
          </>
        ) : q.style === 'bob' ? (
          <path d="M-64 -10C-72 -84 72 -84 64 -10C78 40 70 62 58 68H-58C-70 62 -78 40 -64 -10Z" fill={q.hair} />
        ) : q.style === 'curly' ? (
          <path d="M-56 30C-86 20 -86 -14 -66 -22C-72 -60 -36 -84 -18 -68C-6 -88 22 -84 26 -68C52 -80 74 -52 64 -26C86 -14 84 20 56 30C40 58 -40 58 -56 30Z" fill={q.hair} />
        ) : (
          <path d="M-61 -8C-68 -82 68 -82 61 -8C62 34 40 54 0 54C-40 54 -62 34 -61 -8Z" fill={q.hair} />
        )}
        {q.style === 'bun' && <path d="M-46 -34C-20 -46 20 -46 46 -34" stroke={q.hair === '#cfcbd0' ? '#8f8a92' : '#5a4146'} strokeWidth={4} fill="none" />}
        {q.style === 'bun' && <circle cy={-62} r={30} fill={q.hair} />}
      </g>
    </g>
  );
};
/** the back of a theatre seat, seen from the front; 0, 0 = the middle of its top */
export const Seat: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#5f3a1e" strokeWidth={6} strokeLinejoin="round">
    <path d="M-150 420V60Q-150 0 -84 -6Q0 -16 84 -6Q150 0 150 60V420Z" fill="#b8763f" />
    <path d="M-126 420V70Q-126 26 -78 20Q0 12 78 20Q126 26 126 70V420Z" fill="#fbf1dc" strokeWidth={5} />
    <path d="M-104 420V84Q-104 50 -70 44Q-20 38 20 38" fill="none" stroke="#fffdf6" strokeWidth={12} strokeLinecap="round" />
    <path d="M112 420V80Q112 60 100 46" fill="none" stroke="#e3cda3" strokeWidth={14} strokeLinecap="round" />
  </g>
);
/** popcorn that has just been thrown up; it hangs in the air while hold = 1 */
export const Popcorn: React.FC<{t: number; a: number; x: number; y: number; n?: number; fall?: number}> = ({t, a, x, y, n = 26, fall = 1e9}) => {
  const d = t - a;
  if (d < 0) return null;
  const f = Math.max(0, t - fall);
  return (
    <g stroke="#a9742c" strokeWidth={3}>
      {[...Array(n)].map((_, i) => {
        const p = eo(cl(d / 0.7)),
          X = x + (rnd(i * 3) - 0.5) * 420 * p,
          Y = y - (90 + rnd(i * 5) * 250) * p + sn(t, 2 + rnd(i), rnd(i * 9)) * 7 + f * f * 900,
          r = 11 + rnd(i * 7) * 7;
        return (
          <g key={i} transform={`translate(${X} ${Y}) rotate(${i * 50 + p * 160})`} fill="#fff3cf">
            <circle cx={-r * 0.5} r={r * 0.7} />
            <circle cx={r * 0.5} cy={-r * 0.2} r={r * 0.65} />
            <circle cy={-r * 0.6} r={r * 0.6} fill="#fffaf0" />
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ places with people in them ------------------------------------------------------------------ */
/** The stage. Everything on it is a child of the painting, so nothing can slide against the back wall. */
export const Stage: React.FC<{t: number; v: View; id?: string; children?: any; dust?: boolean; front?: any}> = ({t, v, id = 'stage', children, dust = true, front}) => (
  <g>
    <Place id={id} v={v} d={1}>
      <Glow x={960} y={360} r={620} c="#fff6dc" o={0.5} />
      {children}
      {id === 'stage' && [38, 340, 677, 1238, 1552, 1880].map((x, i) => (
        <Glow key={i} x={x} y={1020} r={130 + 10 * sn(t, 2.4, i * 0.2)} c="#fff0b8" o={0.5} />
      ))}
    </Place>
    {dust && <Motes t={t} n={22} c="#fff6d8" o={0.6} r={3} />}
    {front && (
      <Layer v={v} d={1.5}>
        {front}
      </Layer>
    )}
  </g>
);
/** the red curtain across the stage: p = 1 is shut */
export const Curtain: React.FC<{t: number; p: number; x0: number; x1: number; y0: number; y1: number; n?: number}> = ({t, p, x0, x1, y0, y1, n = 9}) => {
  if (p <= 0) return null;
  const half = ((x1 - x0) / 2) * p;
  return (
    <g>
      <defs>
        <linearGradient id="fold" x1="0" x2="1">
          <stop offset="0" stopColor="#a92c25" />
          <stop offset=".35" stopColor="#ee6650" />
          <stop offset=".7" stopColor="#cf4034" />
          <stop offset="1" stopColor="#8f221f" />
        </linearGradient>
      </defs>
      {[-1, 1].map((d) => (
        <g key={d}>
          {[...Array(n)].map((_, i) => {
            const w = half / n,
              x = d < 0 ? x0 + i * w : x1 - (i + 1) * w,
              sw = sn(t, 2.6, i * 0.13) * w * 0.12;
            return <path key={i} d={`M${x} ${y0}H${x + w * 1.1}L${x + w * 1.1 + sw} ${y1}Q${x + w / 2 + sw} ${y1 + w * 0.18} ${x + sw} ${y1}Z`} fill="url(#fold)" stroke="#6f1b1a" strokeWidth={Math.min(4, w * 0.05)} />;
          })}
          <rect x={d < 0 ? x0 : x1 - half} y={y1 - (y1 - y0) * 0.045} width={half} height={(y1 - y0) * 0.02} fill="#f2c14e" opacity={0.9} />
        </g>
      ))}
    </g>
  );
};
/* the seats painted in `hall`: height of the seat tops, how big a head is there, and the seats of the left block (the right block mirrors it about x = 960) */
const HALL: [number, number, number[]][] = [
  [598, 0.17, [450, 530, 612, 690]],
  [620, 0.2, [345, 432, 518, 604, 688]],
  [650, 0.24, [250, 350, 450, 550, 652, 750]],
  [682, 0.29, [120, 236, 350, 466, 580, 694]],
  [724, 0.34, [66, 192, 318, 444, 570, 694]],
];
const FRONT = [128, 294, 460, 626, 1294, 1460, 1626, 1792];
export type HallFeel = {feel?: GuestFeel; duck?: number; lean?: number; lx?: number; ly?: number; clap?: number; up?: number; nod?: number; feet?: number};
/** three hundred people, more or less. Rows from the back to the front; each person is cut off by the seats in front. */
export const Hall: React.FC<{t: number; v: View; f?: (row: number, x: number) => HallFeel; children?: any; front?: boolean}> = ({t, v, f = (): HallFeel => ({}), children, front = true}) => (
  <Place id="hall" v={v} d={1}>
    {children}
    {HALL.map(([y, s, X], r) => (
      <g key={r}>
        <g>
          {[...X.map((x) => [x, 0]), ...X.map((x) => [1920 - x, 1])].map(([x, m], j) => {
            const q = f(r, x),
              i = Math.floor(rnd(r * 11 + j * 3.7) * 8);
            return <Guest key={j} t={t} i={i} x={x} y={y - 22 * (s / 0.24) + (q.duck || 0) * 150 * s - (q.up || 0) * 190 * s} s={s} seed={rnd(j + r * 7)} feel={q.feel} lx={q.lx ?? (960 - x) / 1400} ly={q.ly ?? 0.3} a={(q.lean || 0) + (q.nod || 0)} clap={q.clap || 0} simple={!m && s < 0.2} />;
          })}
        </g>
        {/* the seats in front of them */}
        {(HALL[r + 1] ? [...HALL[r + 1][2], ...HALL[r + 1][2].map((x) => 1920 - x)] : FRONT).map((x, j) => (
          <Seat key={j} x={x} y={HALL[r + 1] ? HALL[r + 1][0] - 4 : 806} s={HALL[r + 1] ? HALL[r + 1][1] * 1.28 : 0.55} />
        ))}
      </g>
    ))}
    {front &&
      FRONT.map((x, j) => {
        const q = f(5, x),
          s = 0.46;
        return (
          <g key={j}>
            <clipPath id={`fr${j}`}>
              <rect x={x - 90} y={300} width={180} height={690} />
            </clipPath>
            <g clipPath={`url(#fr${j})`}>
              <Guest t={t} i={[2, 5, 0, 3, 7, 4, 1, 6][j]} x={x} y={800 + (q.duck || 0) * 62 - (q.up || 0) * 80} s={s} seed={j * 0.37} feel={q.feel} lx={q.lx ?? (960 - x) / 1400} ly={q.ly ?? 0.2} a={(q.lean || 0) + (q.nod || 0)} clap={q.clap || 0} />
            </g>
            <Lap x={x} lift={q.feet || 0} skin={KINDS[[2, 5, 0, 3, 7, 4, 1, 6][j]].skin} skirt={[1, 3, 4, 6].includes(j)} c={['#efe4cb', '#f2b632', '#24395f', '#207a75', '#a68fca', '#5f93b8', '#e8694f', '#3a4a66'][j]} />
          </g>
        );
      })}
  </Place>
);
/** Row two, close: the child stands and holds on to the seat in front of her; five neighbours who are always the same. */
export type RowFeel = {feel?: GuestFeel; mood?: Feel; duck?: number; nod?: (i: number) => number; lx?: number; ly?: number; hop?: number; clx?: number; cly?: number; lean?: number};
export const RowTwo: React.FC<{t: number; v: View; q: RowFeel; children?: any; over?: any; snail?: number}> = ({t, v, q, children, over, snail = 0}) => {
  const who: [number, number, number][] = [[4, 190, 1.02], [5, 510, 1], [0, 1390, 1.03], [7, 1700, 0.98]];
  return (
    <g>
      <Place id="hall" v={{...v, z: 1.42 + (v.z - 1) * 0.5}} d={1} />
      <rect width={1920} height={1080} fill="#fff6e2" opacity={0.3} />
      <Layer v={v} d={0.75}>
        {[...Array(9)].map((_, j) => (
          <g key={j}>
            <Guest t={t} i={(j * 5 + 3) % 8} x={-60 + j * 255} y={470 + (j % 2) * 10 + (q.duck || 0) * 60} s={0.78} seed={j * 0.21} feel={q.feel === 'calm' ? 'smile' : q.feel} lx={q.lx ?? 0} ly={q.ly ?? 0.2} a={q.nod ? q.nod(j + 5) : 0} />
            <Seat x={-60 + j * 255} y={594} s={0.84} />
          </g>
        ))}
        <rect x={-400} y={840} width={2800} height={500} fill="#caa170" />
      </Layer>
      {children}
      <Layer v={v}>
        {who.map(([i, x, s], j) => (
          <Guest key={j} t={t} i={i} x={x} y={560 + (q.duck || 0) * 130} s={s * 1.25} seed={j * 0.43} feel={q.feel} lx={q.lx ?? 0} ly={q.ly ?? 0.2} a={(q.nod ? q.nod(j + 1) : 0) + (q.lean || 0)} />
        ))}
        <Actor t={t} id="child" x={930} y={1290 - Math.abs(q.hop || 0)} gh={1130} shadow={0} mood={q.mood || 'calm'} lx={q.clx ?? 0.5} ly={q.cly ?? 0} a={q.nod ? q.nod(0) : sn(t, 3.7) * 0.8} seed={0.9} />
        {[-130, 190, 510, 830, 1150, 1470, 1790, 2110].map((x, j) => (
          <Seat key={j} x={x} y={852} s={1.06} />
        ))}
        {snail > 0 && (
          <g transform={`translate(${1340 - snail * 150} 846)`}>
            <Snail t={t} x={0} y={0} s={0.86} flip />
          </g>
        )}
      </Layer>
      {over}
    </g>
  );
};
/* the painted seats of `backrow`, row by row: size of a head there, and for every seat its middle and its top */
const BACKS: [number, P[]][] = [
  [0.19, [[373, 675], [428, 682], [482, 688], [540, 696], [738, 697], [800, 699], [862, 702], [925, 702], [993, 702], [1060, 702], [1128, 699], [1185, 697], [1376, 697], [1432, 690], [1490, 684], [1540, 678]]],
  [0.27, [[318, 738], [396, 726], [470, 716], [640, 745], [735, 748], [825, 750], [912, 753], [1008, 753], [1098, 750], [1185, 748], [1270, 743], [1452, 718], [1530, 732], [1660, 742]]],
  [0.35, [[590, 760], [682, 765], [790, 769], [895, 770], [1005, 770], [1120, 769], [1225, 765], [1330, 760]]],
  [0.46, [[425, 800], [570, 809], [725, 814], [880, 818], [1040, 818], [1190, 814], [1350, 807], [1480, 799]]],
  [0.6, [[475, 842], [652, 850], [858, 855], [1060, 855], [1258, 850], [1450, 842]]],
  [0.76, [[230, 893], [552, 897], [825, 905], [1090, 905], [1375, 897], [1690, 893]]],
];
export const BackRow: React.FC<{t: number; v: View; children?: any; up?: number; clap?: number; front?: any}> = ({t, v, children, up = 0, clap = 0, front}) => (
  <Place id="backrow" v={v} d={1}>
    <Glow x={960} y={390} r={330} c="#fff6dc" o={0.55} />
    {children}
    {BACKS.map(([s, X], r) => (
      <g key={r}>
        {X.map(([x, y], j) => (
          <g key={j}>
            <clipPath id={`bk${r}_${j}`}>
              <rect x={x - 200} y={0} width={400} height={y + 5} />
            </clipPath>
            <g clipPath={`url(#bk${r}_${j})`}>
              <GuestBack t={t} i={Math.floor(rnd(r * 5 + j * 2.3) * 8)} x={x} y={y - 112 * s} s={s} up={up * (120 + 40 * rnd(j + r)) * s + (up ? Math.abs(sn(t, 0.7, rnd(j * 3 + r))) * 20 * s : 0)} hands={clap} />
            </g>
          </g>
        ))}
      </g>
    ))}
    {front}
  </Place>
);

/* ------------------------------------------------------------------ the palace on its way ------------------------------------------------------------------ */
/** the real palace: paint on canvas in a wooden frame. x, y = the middle of its lower edge. fall = the tower that comes off */
export const Flat: React.FC<{x: number; y: number; w: number; a?: number; o?: number}> = ({x, y, w, a = 0, o = 1}) => {
  const h = w * 0.5625,
    b = w * 0.018;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <rect x={-w / 2 - b} y={-h - b} width={w + 2 * b} height={h + 2 * b} rx={b * 0.4} fill="#d9a566" stroke="#5f3a1e" strokeWidth={5} />
      <Pic id="palace" x={-w / 2} y={-h} w={w} />
      <path d={`M${-w / 2} ${-h}L${-w * 0.36} ${-h}L${-w / 2} ${-h * 0.74}Z`} fill="#fff" opacity={0.12} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([p, q], i) => (
        <circle key={i} cx={p * (w / 2)} cy={q < 0 ? -h : 0} r={b * 0.42} fill="#8a5a2c" />
      ))}
    </g>
  );
};
const Wheel: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <circle r={r} fill="#2b2a30" stroke={INKY} strokeWidth={5} />
    <circle r={r * 0.55} fill="#d5dde2" stroke={INKY} strokeWidth={4} />
    {[0, 60, 120].map((g) => (
      <path key={g} d={`M${-r * 0.42} 0H${r * 0.42}`} transform={`rotate(${g})`} stroke="#8596a3" strokeWidth={6} />
    ))}
  </g>
);
/** the lorry with the palace on its back; it points to the right. x, y = the road under its middle */
export const Truck: React.FC<{t: number; x: number; y: number; s?: number; go?: number; mood?: GuestFeel}> = ({t, x, y, s = 1, go = 0, mood = 'calm'}) => (
  <g transform={`translate(${x} ${y + sn(t, 0.22) * 1.6}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={640} ry={20} fill="#33405a" opacity={0.25} />
    <Flat x={-150} y={-122} w={880} a={sn(t, 1.4) * 0.35} />
    <g stroke="#7a4b22" strokeWidth={9} strokeLinecap="round">
      <path d="M-560 -122L-420 -610M260 -122L130 -610" stroke="#f4ead6" />
    </g>
    <g stroke={INKY} strokeWidth={6} strokeLinejoin="round">
      <rect x={-620} y={-124} width={920} height={46} rx={8} fill="#2f7f8c" />
      <path d="M310 -60V-330Q312 -352 336 -352H470Q494 -350 506 -326L556 -214Q600 -206 604 -172V-60Z" fill="#33a3ae" />
      <path d="M430 -324H466Q478 -322 484 -310L526 -216H430Z" fill="#dff4fb" />
      <path d="M336 -110H590" stroke="#eafcff" strokeWidth={8} />
      <circle cx={590} cy={-132} r={15} fill="#fff2b0" />
    </g>
    <Guest t={t} i={6} x={446} y={-262} s={0.38} feel={mood} lx={0.8} />
    <path d="M310 -190V-214H526L540 -186L552 -60H310Z" fill="#33a3ae" />
    <path d="M526 -216H410" stroke={INKY} strokeWidth={5} />
    {[-470, -350, 420].map((q, i) => (
      <Wheel key={i} x={q} y={-44} r={46} a={go} />
    ))}
  </g>
);
/** the bus with the other actors: a king, a guard, and one who is asleep. Pointing right */
export const Bus: React.FC<{t: number; x: number; y: number; s?: number; go?: number}> = ({t, x, y, s = 1, go = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 0.27) * 1.5}) scale(${s})`}>
    <ellipse rx={390} ry={18} cy={2} fill="#33405a" opacity={0.25} />
    <g stroke={INKY} strokeWidth={6} strokeLinejoin="round">
      <path d="M-370 -56V-320Q-368 -366 -322 -368H296Q344 -366 356 -310L374 -170V-56Z" fill="#f5b83d" />
      <path d="M-368 -150H372V-112H-368Z" fill="#fff6e0" />
      <rect x={-338} y={-330} width={600} height={164} rx={18} fill="#dff4fb" />
      <path d="M284 -330H310Q328 -326 334 -300L350 -176H284Z" fill="#dff4fb" />
    </g>
    <clipPath id="buswin">
      <rect x={-338} y={-330} width={600} height={164} rx={18} />
    </clipPath>
    <g clipPath="url(#buswin)">
      {/* the king */}
      <Guest t={t} i={2} x={170} y={-232} s={0.62} feel="calm" lx={0.7} />
      <path d="M118 -272L112 -330L142 -302L170 -340L198 -302L228 -330L222 -272Z" fill="#ffd23a" stroke={INKY} strokeWidth={4.4} strokeLinejoin="round" />
      {/* the guard */}
      <Guest t={t} i={0} x={-28} y={-226} s={0.62} feel="puzzled" lx={0.7} />
      <path d="M-74 -252Q-76 -326 -28 -328Q20 -326 18 -252Q-28 -268 -74 -252Z" fill="#cbd5dc" stroke={INKY} strokeWidth={4.4} />
      <path d="M-28 -328Q-40 -360 -70 -350" stroke={RED} strokeWidth={13} fill="none" strokeLinecap="round" />
      {/* asleep against the window */}
      <Guest t={t} i={6} x={-226} y={-214 + sn(t, 3) * 4} s={0.62} feel="duck" a={-20 + sn(t, 3) * 2} />
    </g>
    {[-238, 262 - 324].map((q, i) => (
      <path key={i} d={`M${q + 100} -330V-166`} stroke={INKY} strokeWidth={6} />
    ))}
    {[-220, 230].map((q, i) => (
      <Wheel key={i} x={q} y={-42} r={44} a={go} />
    ))}
  </g>
);
export const Car: React.FC<{t: number; x: number; y: number; s?: number; c?: string; i?: number; go?: number}> = ({t, x, y, s = 1, c = '#e8694f', i = 1, go = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 0.25, i * 0.3) * 1.4}) scale(${s})`}>
    <ellipse rx={215} ry={14} cy={2} fill="#33405a" opacity={0.25} />
    <g stroke={INKY} strokeWidth={6} strokeLinejoin="round">
      <path d="M-120 -116Q-92 -212 -40 -214H50Q96 -212 128 -120Z" fill="#dff4fb" />
    </g>
    <clipPath id={`car${i}`}>
      <path d="M-120 -116Q-92 -212 -40 -214H50Q96 -212 128 -120Z" />
    </clipPath>
    <g clipPath={`url(#car${i})`}>
      <Guest t={t} i={i} x={34} y={-152} s={0.4} feel="calm" lx={0.6} />
    </g>
    <path d="M-208 -36V-96Q-200 -118 -124 -120H132Q196 -112 206 -80V-36Z" fill={c} stroke={INKY} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-190 -84H180" stroke="#fff" strokeWidth={7} opacity={0.45} strokeLinecap="round" />
    <path d="M10 -214V-122" stroke={INKY} strokeWidth={5} />
    {[-128, 124].map((q, j) => (
      <Wheel key={j} x={q} y={-34} r={36} a={go} />
    ))}
  </g>
);
export const Snail: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean}> = ({t, x, y, s = 1, flip}) => {
  const c = Math.abs(sn(t, 1.4)) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${-92 - c} 0Q-60 -20 0 -18Q46 -18 58 -56Q70 -84 92 -66Q104 -52 90 -22Q82 0 50 0Z`} fill="#f3c98f" />
      <path d={`M72 -70L${66 + sn(t, 1.1) * 3} -106M88 -66L${98 + sn(t, 1.3) * 3} -100`} fill="none" />
      <circle cx={66 + sn(t, 1.1) * 3} cy={-110} r={9} fill="#fff" />
      <circle cx={98 + sn(t, 1.3) * 3} cy={-104} r={9} fill="#fff" />
      <circle cx={69 + sn(t, 1.1) * 3} cy={-110} r={3.4} fill={INKY} stroke="none" />
      <circle cx={101 + sn(t, 1.3) * 3} cy={-104} r={3.4} fill={INKY} stroke="none" />
      <path d="M80 -40Q88 -34 94 -42" fill="none" strokeWidth={4} />
      <circle cx={-14} cy={-56} r={50} fill="#e8694f" />
      <path d="M-14 -56m0 0a12 12 0 1 1 -12 12a26 26 0 1 0 28 -36a38 38 0 0 0 -46 34" fill="none" stroke="#a8362a" strokeWidth={7} />
      <path d="M-44 -86Q-30 -100 -10 -100" stroke="#ffb9a2" strokeWidth={8} fill="none" />
    </g>
  );
};
export const Clock: React.FC<{x: number; y: number; r: number; min: number; k?: number; a?: number}> = ({x, y, r, min, k = 1, a = 0}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k}) rotate(${a})`} stroke={INKY} strokeLinecap="round">
      <circle cx={-r * 0.62} cy={-r * 0.9} r={r * 0.3} fill={RED} strokeWidth={6} />
      <circle cx={r * 0.62} cy={-r * 0.9} r={r * 0.3} fill={RED} strokeWidth={6} />
      <circle r={r} fill="#fffdf6" strokeWidth={9} />
      <path d={`M0 0V${-r * 0.8}A${r * 0.8} ${r * 0.8} 0 0 0 ${-Math.sin((min / 60) * Math.PI * 2) * r * 0.8} ${-Math.cos((min / 60) * Math.PI * 2) * r * 0.8}Z`} fill="#ffcf5a" stroke="none" />
      {[...Array(12)].map((_, i) => (
        <path key={i} d={`M0 ${-r * 0.88}V${-r * (i % 3 ? 0.8 : 0.72)}`} transform={`rotate(${i * 30})`} strokeWidth={i % 3 ? 4 : 7} />
      ))}
      <path d={`M0 0V${-r * 0.74}`} transform={`rotate(${-min * 6})`} strokeWidth={8} stroke={RED} />
      <path d={`M0 0V${-r * 0.46}`} transform="rotate(-2)" strokeWidth={10} />
      <circle r={r * 0.08} fill={INKY} />
    </g>
  );

/* ------------------------------------------------------------------ hands, very close ------------------------------------------------------------------ */
/** a finger, or any soft round limb: points joined by a thick line with an outline */
const Limb: React.FC<{d: string; w: number; c?: string; e?: string; shade?: boolean}> = ({d, w, c = SKIN, e = EDGE, shade = true}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={e} strokeWidth={w + 13} />
    <path d={d} stroke={c} strokeWidth={w} />
    {shade && <path d={d} stroke="#f3c08e" strokeWidth={w * 0.26} transform={`translate(${-w * 0.2} ${-w * 0.16})`} opacity={0.75} />}
  </g>
);
const ang = (x: number, y: number, len: number, a: number): string => `${x + Math.sin((a * Math.PI) / 180) * len} ${y - Math.cos((a * Math.PI) / 180) * len}`;
const Arm: React.FC<{len?: number}> = ({len = 700}) => (
  <g strokeLinejoin="round">
    <path d={`M-92 250L-118 ${250 + len}H118L92 250Z`} fill={CLOTH} stroke="#0b0b0b" strokeWidth={14} />
    <path d={`M-70 270L-92 ${250 + len}`} stroke="#474747" strokeWidth={15} fill="none" />
    <path d="M-66 180H66V262H-66Z" fill={SKIN} stroke={EDGE} strokeWidth={12} />
    <path d="M22 186H60V256H34Z" fill={SHADE} />
    <path d="M-96 250Q0 272 96 250L100 306Q0 330 -100 306Z" fill="#2c2c2c" stroke="#0b0b0b" strokeWidth={12} />
  </g>
);
/** two fingers up. open = how far they are apart. ears = 1 turns it into a rabbit, steel = 1 into a pair of scissors */
export const VHand: React.FC<{t: number; x: number; y: number; s?: number; a?: number; open: number; ears?: number; steel?: number; mood?: Feel; lx?: number}> = ({t, x, y, s = 1, a = 0, open, ears = 0, steel = 0, lx = 0}) => {
  const g = 5 + open * 17;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <Arm />
      {[-1, 1].map((d) => (
        <g key={d}>
          <Limb d={`M${d * 34} 20L${ang(d * 34, 20, 250, d * g)}`} w={58} />
          {ears > 0 && <path d={`M${d * 34 + d * 4} -20L${ang(d * 34 + d * 4, -20, 176, d * g)}`} stroke="#f2a3a0" strokeWidth={26} strokeLinecap="round" opacity={ears} />}
          {steel > 0 && (
            <g transform={`translate(${d * 34} 30) rotate(${d * g}) scale(${d} 1)`} opacity={steel} stroke={INKY} strokeWidth={9} strokeLinejoin="round">
              <path d="M-34 0L-28 -330Q-12 -342 34 -262L34 0Z" fill="#dfe8ee" />
              <path d="M8 -20L-8 -276" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
            </g>
          )}
        </g>
      ))}
      <path d="M-88 40C-100 -10 -60 -26 0 -26C70 -26 100 0 94 60C92 130 76 196 62 210H-62C-82 180 -86 120 -88 40Z" fill={SKIN} stroke={EDGE} strokeWidth={13} strokeLinejoin="round" />
      <path d="M70 20C84 80 70 150 52 200H12C50 150 66 90 70 20Z" fill={SHADE} opacity={0.75} />
      {/* the folded fingers and the thumb across them */}
      {ears < 0.5 && steel < 0.5 && (
        <g>
          <path d="M44 -6Q78 6 74 46Q70 72 40 70M20 -4Q50 8 48 44" stroke={EDGE} strokeWidth={9} fill="none" strokeLinecap="round" />
          <Limb d="M-66 86Q-20 40 36 46" w={46} />
        </g>
      )}
      {(ears >= 0.5 || steel >= 0.5) && (
        <g>
          {[-1, 1].map((d) => (
            <g key={d}>
              <ellipse cx={d * 32} cy={54} rx={19} ry={24} fill={INKY} />
              <Eye x={d * 32} y={54} r={16} ry={21} lx={lx} ly={0.1} p={0.62} skin={SKIN} closed={blink(t, 0.2)} line={INKY} w="#fff" pc={INKY} brow={steel >= 0.5 ? [0.7, d * 20, 0] : null} bc={INKY} />
            </g>
          ))}
          {ears >= 0.5 ? (
            <g stroke={INKY} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
              <path d="M-10 90H10L0 102Z" fill="#f2847c" />
              <path d="M0 104Q-6 118 -20 114M0 104Q6 118 20 114M-34 98H-74M-34 108L-72 118M34 98H74M34 108L72 118" fill="none" />
              <path d="M-9 116V132H9V116" fill="#fff" />
            </g>
          ) : (
            <path d="M-20 116Q0 98 20 116" stroke={INKY} strokeWidth={8} fill="none" strokeLinecap="round" />
          )}
        </g>
      )}
    </g>
  );
};
/** The hand that holds a pair of scissors: thumb through one handle, finger through the other. glow = how much of the scissors we are allowed to see. */
export const GripHand: React.FC<{t: number; x: number; y: number; s?: number; a?: number; open: number; glow: number}> = ({x, y, s = 1, a = 0, open, glow}) => {
  const g = open * 15; // the thumb goes down, the fingers go up
  // the scissors point to the right; the screw is at 60, -10
  const half = (d: 1 | -1) => (
    <g transform={`translate(70 -6) rotate(${d * g})`}>
      <path d={`M-14 ${d * 10}L330 ${-d * 2}Q344 ${-d * 8} 326 ${-d * 16}L-6 ${-d * 16}Z`} />
      <path d={`M0 0L-104 ${d * 46}`} strokeWidth={24} fill="none" />
      <ellipse cx={-150} cy={d * 70} rx={62} ry={44} fill="none" strokeWidth={20} transform={`rotate(${-d * 20} -150 ${d * 70})`} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {/* the arm comes from the left */}
      <g strokeLinejoin="round">
        <path d="M-392 -78L-1300 -150V210L-392 96Z" fill={CLOTH} stroke="#0b0b0b" strokeWidth={14} />
        <path d="M-420 -52L-1300 -112" stroke="#474747" strokeWidth={16} />
        <path d="M-410 -58H-300V82H-410Z" fill={SKIN} stroke={EDGE} strokeWidth={13} />
        <path d="M-436 -84Q-420 8 -436 104L-388 100Q-374 8 -388 -82Z" fill="#2c2c2c" stroke="#0b0b0b" strokeWidth={12} />
      </g>
      {/* palm */}
      <path d="M-316 -72C-270 -120 -190 -118 -160 -84C-138 -40 -146 30 -186 76C-232 112 -290 104 -316 86Z" fill={SKIN} stroke={EDGE} strokeWidth={13} strokeLinejoin="round" />
      <path d="M-306 78C-258 92 -214 82 -190 58C-164 26 -158 -6 -162 -30C-130 30 -150 72 -186 88C-230 112 -284 102 -306 78Z" fill={SHADE} opacity={0.7} />
      {glow > 0 && (
        <g opacity={glow}>
          <g stroke="#ffffff" strokeWidth={26} fill="#fff" strokeLinejoin="round" strokeLinecap="round" opacity={0.85}>
            {half(1)}
            {half(-1)}
          </g>
          <g stroke="#1c7f8c" strokeWidth={9} fill="#e8fbff" strokeLinejoin="round" strokeLinecap="round">
            {half(1)}
            {half(-1)}
          </g>
        </g>
      )}
      {/* fingers above, folded round the upper handle; the thumb below through the other */}
      <g transform={`rotate(${-g * 0.8} -230 -40)`}>
        <Limb d="M-200 -84Q-130 -136 -58 -104Q-36 -92 -52 -70" w={50} />
        <Limb d="M-212 -52Q-140 -96 -76 -70Q-52 -56 -72 -36" w={48} />
        <Limb d="M-220 -14Q-156 -52 -100 -32Q-78 -20 -98 -2" w={44} />
      </g>
      <g transform={`rotate(${g * 0.9} -250 40)`}>
        <Limb d="M-262 40Q-190 96 -124 78L-66 62" w={54} />
        <path d="M-86 46Q-58 44 -58 62Q-58 78 -80 80" fill="none" stroke={EDGE} strokeWidth={6} strokeLinecap="round" />
      </g>
    </g>
  );
};
/** a fist that hangs from its arm: the handle is at 0, 0 and the arm goes up */
export const HangFist: React.FC<{x: number; y: number; s?: number; a?: number; stretch?: number}> = ({x, y, s = 1, a = 0, stretch = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a} 0 -900)`}>
    <g strokeLinejoin="round" transform={`translate(0 ${stretch})`}>
      <path d="M-104 -190L-150 -1300H150L104 -190Z" fill={CLOTH} stroke="#0b0b0b" strokeWidth={14} />
      <path d="M-76 -220L-112 -1300" stroke="#474747" strokeWidth={16} />
      <path d="M-62 -196H62V-84H-62Z" fill={SKIN} stroke={EDGE} strokeWidth={13} />
      <path d="M20 -190H56V-90H34Z" fill={SHADE} />
      <path d="M-108 -236Q0 -214 108 -236L112 -180Q0 -156 -112 -180Z" fill="#2c2c2c" stroke="#0b0b0b" strokeWidth={12} />
      <path d="M-112 -70C-100 -112 -50 -122 0 -122C56 -122 104 -110 114 -66C122 -20 116 26 96 44H-94C-118 24 -120 -30 -112 -70Z" fill={SKIN} stroke={EDGE} strokeWidth={13} />
      {[-78, -26, 26, 78].map((q, i) => (
        <Limb key={i} d={`M${q} -26V${26 - Math.abs(q) * 0.08}`} w={44} />
      ))}
      <Limb d="M-108 -56Q-60 -84 -6 -66" w={42} />
    </g>
  </g>
);
/** a hand on a round knob that nobody can see; turn = degrees. It comes from the right, from outside. 0, 0 = the knob, on the wall */
export const KnobHand: React.FC<{x: number; y: number; s?: number; turn?: number; reach?: number; grip?: number}> = ({x, y, s = 1, turn = 0, reach = 0, grip = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(${reach} ${reach * 0.25})`}>
    <g strokeLinejoin="round">
      <path d="M268 -96L1300 -20V420L268 104Z" fill={CLOTH} stroke="#0b0b0b" strokeWidth={14} />
      <path d="M300 -66L1300 20" stroke="#474747" strokeWidth={17} />
      <path d="M170 -60H292V76H170Z" fill={SKIN} stroke={EDGE} strokeWidth={13} />
      <path d="M256 -104Q240 2 256 112L304 122Q288 4 304 -100Z" fill="#2c2c2c" stroke="#0b0b0b" strokeWidth={12} />
    </g>
    <g transform={`rotate(${turn})`}>
      <path d="M176 -74C150 -112 84 -112 56 -84C34 -50 36 50 60 82C92 108 150 104 176 78Z" fill={SKIN} stroke={EDGE} strokeWidth={13} strokeLinejoin="round" />
      <path d="M170 76C146 98 96 98 66 78C100 70 140 50 150 10C160 40 172 60 170 76Z" fill={SHADE} opacity={0.7} />
      {[-78, -34, 12, 54].map((q, i) => (
        <Limb key={i} d={`M92 ${q}Q${mix(30, 8, grip)} ${q - 26} ${mix(-20, -2, grip)} ${q * mix(1, 0.72, grip) + mix(-18, 8, grip)}`} w={42 - i * 2} />
      ))}
      <Limb d={`M108 84Q50 ${mix(120, 96, grip)} ${mix(-6, 8, grip)} ${mix(108, 70, grip)}`} w={46} />
    </g>
  </g>
);

/* ------------------------------------------------------------------ small things ------------------------------------------------------------------ */
/** an old wooden chair, a lamp and a door: the things a stage usually has */
export const Prop: React.FC<{kind: 'chair' | 'lamp' | 'door' | 'sword'; x: number; y: number; s?: number; a?: number; rope?: number}> = ({kind, x, y, s = 1, a = 0, rope = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {rope > 0 && <path d={`M0 ${kind === 'chair' ? -250 : kind === 'door' ? -430 : kind === 'sword' ? -250 : -330}V-1700`} stroke="#c99a55" strokeWidth={9} />}
    {kind === 'chair' && (
      <g fill="#d98f45">
        <path d="M-66 0L-60 -120H60L66 0H48L44 -96H-44L-48 0Z" />
        <path d="M-62 -128V-252Q0 -276 62 -252V-128Z" fill={RED} />
        <rect x={-74} y={-140} width={148} height={26} rx={10} fill="#f2c14e" />
      </g>
    )}
    {kind === 'lamp' && (
      <g>
        <path d="M-50 0Q0 -24 50 0Z" fill="#e8b13a" />
        <path d="M0 -10V-210" strokeWidth={16} />
        <path d="M0 -10V-210" stroke="#e8b13a" strokeWidth={7} />
        <path d="M-78 -196L-44 -320H44L78 -196Z" fill="#fff0c0" />
      </g>
    )}
    {kind === 'door' && (
      <g>
        <path d="M-104 0V-330Q0 -470 104 -330V0Z" fill="#e8b13a" />
        <path d="M-82 0V-320Q0 -430 82 -320V0Z" fill="#3b93b8" />
        <path d="M0 -384V0" />
        <circle cx={18} cy={-180} r={8} fill="#ffd23a" />
      </g>
    )}
    {kind === 'sword' && (
      <g>
        <path d="M-10 -70V-220L0 -246L10 -220V-70Z" fill="#e6eef3" />
        <path d="M-42 -70H42" strokeWidth={15} />
        <path d="M-42 -70H42" stroke="#ffd23a" strokeWidth={6} />
        <path d="M0 -64V-24" strokeWidth={17} />
        <circle cy={-16} r={12} fill={RED} />
      </g>
    )}
  </g>
);
/** a thought: a soft white cloud with a picture in it. x, y = its middle; tx, ty = the head it belongs to */
export const Thought: React.FC<{t: number; id: string; x: number; y: number; w: number; k: number; tx: number; ty: number; pic?: string; px?: number; py?: number; pz?: number; children?: any}> = ({t, id, x, y, w, k, tx, ty, pic = 'dream', px = 960, py = 480, pz = 0.42, children}) => {
  if (k <= 0) return null;
  const h = w * 0.62,
    d = `M${-w * 0.42} ${h * 0.24}A${w * 0.14} ${h * 0.24} 0 0 1 ${-w * 0.42} ${-h * 0.2}A${w * 0.17} ${h * 0.3} 0 0 1 ${-w * 0.14} ${-h * 0.42}A${w * 0.2} ${h * 0.24} 0 0 1 ${w * 0.2} ${-h * 0.4}A${w * 0.16} ${h * 0.28} 0 0 1 ${w * 0.43} ${-h * 0.12}A${w * 0.13} ${h * 0.26} 0 0 1 ${w * 0.38} ${h * 0.3}A${w * 0.18} ${h * 0.24} 0 0 1 ${w * 0.08} ${h * 0.42}A${w * 0.2} ${h * 0.22} 0 0 1 ${-w * 0.26} ${h * 0.4}A${w * 0.14} ${h * 0.2} 0 0 1 ${-w * 0.42} ${h * 0.24}Z`;
  return (
    <g>
      {[0.12, 0.32, 0.55].map((q, i) => (
        <circle key={i} cx={mix(tx, x, q)} cy={mix(ty, y + h * 0.35, q) + sn(t, 1.9, i * 0.2) * 3} r={w * (0.016 + i * 0.012) * cl(k * 3 - i * 0.6)} fill="#fffdf6" stroke={INKY} strokeWidth={4} />
      ))}
      <g transform={`translate(${x} ${y + sn(t, 3.3, x * 0.01) * 5}) scale(${k})`}>
        <path d={d} fill="#fffdf6" stroke={INKY} strokeWidth={7} strokeLinejoin="round" />
        <clipPath id={id}>
          <path d={d} transform="scale(.93)" />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <g transform={`scale(${pz}) translate(${-px} ${-py})`}>
            <Pic id={pic} x={-96} y={-54} w={2112} />
            {pic === 'dream' && <rect x={-96} y={-900} width={2112} height={850} fill="#7cbae5" />}
            {children}
          </g>
        </g>
      </g>
    </g>
  );
};
/** the rabbit that lives on the highest tower */
export const Rabbit: React.FC<{t: number; x: number; y: number; s?: number; hop?: number}> = ({t, x, y, s = 1, hop = 0}) => {
  const j = Math.abs(sn(t, 0.9)) * hop;
  return (
    <g transform={`translate(${x} ${y - j * 50}) scale(${s} ${s * (1 + j * 0.06)})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" fill="#fffdf8">
      <path d={`M-24 -132C-50 -230 -30 -250 -18 -244C-4 -236 -8 -180 -6 -138ZM6 -138C4 -190 ${16 + sn(t, 1.7) * 6} -250 30 -244C46 -236 40 -180 26 -130Z`} />
      <path d="M-18 -148C-28 -200 -24 -226 -19 -226M18 -148C22 -196 28 -222 30 -222" stroke="#f2a3a0" strokeWidth={9} fill="none" />
      <path d="M-56 0C-76 -40 -50 -80 0 -80C50 -80 76 -40 56 0Z" />
      <circle cy={-104} r={46} />
      <ellipse cx={-16} cy={-108} rx={5} ry={8} fill={INKY} stroke="none" />
      <ellipse cx={16} cy={-108} rx={5} ry={8} fill={INKY} stroke="none" />
      <path d="M-6 -94H6L0 -88ZM0 -87Q-6 -78 -12 -82M0 -87Q6 -78 12 -82" fill="#f2847c" strokeWidth={4} />
      <ellipse cx={-30} cy={0} rx={24} ry={11} />
      <ellipse cx={30} cy={0} rx={24} ry={11} />
    </g>
  );
};
/** face paint, waiting to be asked */
export const Pots: React.FC<{t: number; x: number; y: number; s?: number; hope: number}> = ({t, x, y, s = 1, hope}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    {['#fffdf8', '#2a2528', '#d8392e'].map((c, i) => {
      const j = Math.abs(sn(t, 0.7, i * 0.16)) * hope;
      return (
        <g key={i} transform={`translate(${i * 78} ${-j * 34})`}>
          <path d="M-32 0Q-36 -44 -30 -50H30Q36 -44 32 0Z" fill="#cfe8ee" />
          <ellipse cy={-50} rx={31} ry={10} fill={c} />
          <circle cx={-10} cy={-26} r={4} fill={INKY} stroke="none" />
          <circle cx={10} cy={-26} r={4} fill={INKY} stroke="none" />
          <path d={hope > 0.4 ? 'M-9 -15Q0 -7 9 -15' : 'M-9 -10Q0 -18 9 -10'} fill="none" strokeWidth={4} />
        </g>
      );
    })}
  </g>
);
/** opera glasses, held by somebody in the last row who sees nothing */
export const Opera: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <path d="M-60 34L-46 -30H-14L-6 34ZM6 34L14 -30H46L60 34Z" fill="#d8a63a" />
    <rect x={-10} y={-10} width={20} height={16} fill="#f6d37a" />
    <path d="M-44 -30H-16M16 -30H44" stroke="#fff2c8" strokeWidth={8} />
  </g>
);
export {kf, eio, back};
