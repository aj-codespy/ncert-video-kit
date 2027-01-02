// The people of Class 1: ready-made pictures with blank faces. Their faces are drawn here, so that they can blink, look, talk and change mood.
import React, {useContext} from 'react';
import {blink, cl, mix, pr, rnd, sn} from '@kit';
import {CAST, type FaceSpot, type Name, type PersonInfo} from './cast';
import {Placed, changed, move, now, type Moves, type Track} from './move';
import {Art, World, size} from './pics';
import {Thing} from './things';

export type Mood = 'calm' | 'happy' | 'laugh' | 'wow' | 'shock' | 'sad' | 'worry' | 'sly' | 'cross' | 'think' | 'sleepy' | 'proud';
export type Look = 'me' | 'left' | 'right' | 'up' | 'down' | [number, number];
const MOODS: Record<Mood, {lid?: number; big?: number; iris?: number; by?: number; ba?: number; shut?: boolean; mouth: string; pink?: number}> = {
  calm: {mouth: 'smile'},
  happy: {mouth: 'grin', by: 0.12, pink: 0.5},
  laugh: {mouth: 'laugh', shut: true, by: 0.2, pink: 0.55},
  wow: {mouth: 'o', big: 1.14, by: 0.4, ba: 2, pink: 0.45},
  shock: {mouth: 'O', big: 1.2, iris: 0.72, by: 0.5},
  sad: {mouth: 'frown', lid: 0.16, ba: 17, by: 0.05},
  worry: {mouth: 'wave', ba: 15, by: 0.15, big: 1.04},
  sly: {mouth: 'smirk', lid: 0.34, ba: -9, by: -0.12},
  cross: {mouth: 'flat', lid: 0.26, ba: -17, by: -0.22},
  think: {mouth: 'small', by: 0.18, ba: 4},
  sleepy: {mouth: 'small', lid: 0.6, by: 0.05, ba: 5},
  proud: {mouth: 'smile', shut: true, by: 0.3, pink: 0.45},
};
const usual: Record<string, Mood> = {cheer: 'laugh', shock: 'shock', laugh: 'laugh', think: 'think', reach: 'happy', shrug: 'calm'};
const LINE = '#3d1d14',
  LIP = '#8a3430';

/** the part of an ellipse that is below the line `top`: an eye under its lid, without any clipping */
const under = (cx: number, cy: number, rx: number, ry: number, top: number) => {
  const q = (top - cy) / ry;
  if (q >= 0.98) return '';
  if (q <= -1) return `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;
  const h = rx * Math.sqrt(1 - q * q);
  return `M${cx - h} ${top}A${rx} ${ry} 0 ${q < 0 ? 1 : 0} 0 ${cx + h} ${top}Z`;
};
const Mouth: React.FC<{kind: string; w: number; open: number | null; t: number}> = ({kind, w, open, t}) => {
  const line = {stroke: LIP, strokeWidth: Math.max(3, w * 0.1), fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const D = (W: number, h: number) => (
    <g>
      <path d={`M${-W / 2} 0Q0 ${h * 0.14} ${W / 2} 0Q${W * 0.44} ${h} 0 ${h}Q${-W * 0.44} ${h} ${-W / 2} 0Z`} fill="#6d1f2c" stroke={LIP} strokeWidth={W * 0.06} strokeLinejoin="round" />
      {h > W * 0.34 && <ellipse cy={h * 0.8} rx={W * 0.23} ry={h * 0.15} fill="#f27d76" />}
      {h > W * 0.25 && <path d={`M${-W * 0.42} ${h * 0.05}Q0 ${h * 0.17} ${W * 0.42} ${h * 0.05}L${W * 0.37} ${h * 0.24}Q0 ${h * 0.36} ${-W * 0.37} ${h * 0.24}Z`} fill="#fff" />}
    </g>
  );
  if (open !== null) return D(w * (kind === 'o' || kind === 'O' ? 0.7 : 0.9), w * mix(0.12, 0.62, open));
  if (kind === 'grin') return D(w * 1.02, w * 0.46);
  if (kind === 'laugh') return D(w * 1.25, w * (0.74 + 0.05 * sn(t, 0.36)));
  if (kind === 'o' || kind === 'O') {
    const k = kind === 'o' ? 0.2 : 0.28;
    return <ellipse cy={w * 0.14} rx={w * k} ry={w * (k * 1.35 + 0.015 * sn(t, 0.5))} fill="#6d1f2c" stroke={LIP} strokeWidth={w * 0.06} />;
  }
  if (kind === 'frown') return <path d={`M${-w * 0.36} ${w * 0.2}Q0 ${-w * 0.16} ${w * 0.36} ${w * 0.2}`} {...line} />;
  if (kind === 'wave') return <path d={`M${-w * 0.4} ${w * 0.1}q${w * 0.13} ${-w * 0.18} ${w * 0.27} 0t${w * 0.27} 0t${w * 0.27} 0`} {...line} />;
  if (kind === 'flat') return <path d={`M${-w * 0.32} ${w * 0.12}Q0 ${w * 0.02} ${w * 0.32} ${w * 0.12}`} {...line} />;
  if (kind === 'small') return <path d={`M${-w * 0.2} ${w * 0.06}Q0 ${w * 0.14} ${w * 0.22} ${w * 0.02}`} {...line} />;
  if (kind === 'smirk') return <path d={`M${-w * 0.36} ${w * 0.08}Q${w * 0.1} ${w * 0.3} ${w * 0.46} ${-w * 0.08}`} {...line} />;
  return <path d={`M${-w * 0.44} 0Q0 ${w * 0.38} ${w * 0.44} 0`} {...line} />;
};

/** a face for a blank head, in the pixels of its picture */
const WhoFace: React.FC<{t: number; f: FaceSpot; p: PersonInfo; mood: Mood; look: [number, number]; open: number | null; seed: number}> = ({t, f, p, mood, look, open, seed}) => {
  const m = MOODS[mood] || MOODS.calm,
    r = f.r * (f.say || f.m === false ? 1 : m.big || 1),
    ry = r * 1.18,
    [ex, ey, gap] = f.e,
    turn = f.turn || 0,
    shut = m.shut ? 1 : Math.max(blink(t, seed), 0),
    top = -ry + 2 * ry * Math.max(m.lid ?? (m.big ? 0 : 0.07), shut),
    ir = r * 0.76 * (m.iris || 1),
    ix = look[0] * r * 0.24,
    iy = look[1] * ry * 0.2 + r * 0.04;
  const rad = ((f.k || 0) * Math.PI) / 180;
  const eyes = f.side ? [{x: 0, y: 0, w: 0.72, d: 1}] : [-1, 1].map((d) => {
    const far = turn * d > 0; // the eye on the side the face is turned to
    if (far && f.far) {
      const dx = f.far[0] - ex,
        dy = f.far[1] - ey;
      return {x: dx * Math.cos(rad) + dy * Math.sin(rad), y: -dx * Math.sin(rad) + dy * Math.cos(rad), w: f.far[2], d};
    }
    return {x: d * gap, y: 0, w: far ? 1 - 0.22 * Math.abs(turn) * 2 : 1, d};
  });
  const mouth = f.m === undefined ? ([turn * r * 0.5, r * (p.tall > 0.8 ? 3.4 : 2.95), r * 1.9] as const) : f.m;
  return (
    <g transform={`translate(${ex} ${ey}) rotate(${f.k || 0})`}>
      {f.cheek !== false &&
        (f.side ? [-r * 0.6] : [-1, 1].map((d) => d * gap * 1.22 * (turn * d > 0 ? 0.86 : 1.04) + turn * r * 0.2)).map((x, i) => (
          <ellipse key={i} cx={x} cy={r * (p.specs ? 2.95 : 1.85)} rx={r * 0.74} ry={r * 0.46} fill="#f0604a" opacity={m.pink ?? 0.32} />
        ))}
      {f.n !== false && !f.side && (
        <path d={`M${turn * r * 0.8 - r * 0.3} ${r * 1.42}q${r * 0.3} ${r * 0.36} ${r * 0.62} 0`} stroke="#a65a36" strokeWidth={r * 0.16} fill="none" strokeLinecap="round" />
      )}
      {eyes.map((e) => (
        <g key={e.d} transform={`translate(${e.x} ${e.y}) scale(${e.w} 1)`}>
          {shut > 0.9 ? (
            <path d={m.shut ? `M${-r * 0.95} ${r * 0.28}Q0 ${-r * 0.95} ${r * 0.95} ${r * 0.28}` : `M${-r * 0.95} 0Q0 ${r * 0.6} ${r * 0.95} 0`} stroke={LINE} strokeWidth={r * 0.24} fill="none" strokeLinecap="round" />
          ) : (
            <g>
              <path d={under(0, 0, r, ry, top)} fill="#fffaf2" stroke={LINE} strokeWidth={r * 0.1} />
              <path d={under(ix, iy, ir, ir * 1.14, Math.max(top, -ry * 0.97))} fill="#3a1d16" />
              <path d={under(ix, iy + ir * 0.3, ir * 0.72, ir * 0.72, Math.max(top, -ry))} fill="#7a4327" />
              <path d={under(ix, iy + ir * 0.06, ir * 0.5, ir * 0.56, Math.max(top, -ry))} fill="#1b0d0c" />
              {top < iy - ir * 0.5 && <circle cx={ix + ir * 0.32} cy={iy - ir * 0.42} r={ir * 0.28} fill="#fff" />}
              <circle cx={ix - ir * 0.34} cy={iy + ir * 0.4} r={ir * 0.13} fill="#fff" opacity={0.85} />
              {/* the upper lid */}
              <path
                d={top <= -ry * 0.9 ? `M${-r * 1.02} ${-ry * 0.3}Q${-r * 0.72} ${-ry * 1.1} 0 ${-ry * 1.04}Q${r * 0.72} ${-ry * 1.1} ${r * 1.02} ${-ry * 0.3}` : `M${-r * 1.04} ${top + r * 0.12}Q0 ${top - r * 0.14} ${r * 1.04} ${top + r * 0.12}`}
                stroke={LINE}
                strokeWidth={r * 0.2}
                fill="none"
                strokeLinecap="round"
              />
              {p.lash && e.w > 0.6 && <path d={`M${e.d * r * 0.94} ${Math.max(-ry * 0.5, top)}l${e.d * r * 0.42} ${-r * 0.24}M${e.d * r * 0.7} ${Math.max(-ry * 0.82, top)}l${e.d * r * 0.3} ${-r * 0.32}`} stroke={LINE} strokeWidth={r * 0.14} strokeLinecap="round" />}
            </g>
          )}
          {f.b !== false && (
            <path
              transform={`translate(0 ${-ry * 1.0 - r * (0.64 + (m.by || 0))}) rotate(${-(m.ba || 0) * -e.d})`}
              d={`M${-r * 0.8} ${r * 0.12}Q0 ${-r * 0.34} ${r * 0.8} ${r * 0.12}`}
              stroke={p.hair}
              strokeWidth={r * 0.26}
              fill="none"
              strokeLinecap="round"
            />
          )}
        </g>
      ))}
      {mouth && (
        <g transform={`translate(${mouth[0]} ${mouth[1] - (m.mouth === 'laugh' ? mouth[2] * 0.12 : 0)}) scale(${f.side ? 0.72 : 1 - Math.abs(turn) * 0.16} 1)`}>
          <Mouth kind={m.mouth} w={mouth[2]} open={open} t={t} />
        </g>
      )}
      {f.say && open !== null && open > 0.12 && (
        <g transform={`translate(${f.say[0]} ${f.say[1]})`}>
          <Mouth kind="smile" w={f.say[2]} open={open} t={t} />
        </g>
      )}
    </g>
  );
};

export type Talk = [number, number] | [number, number][];
const speaking = (t: number, talk: Talk | undefined, seed: number): number | null => {
  const says = talk ? (Array.isArray(talk[0]) ? (talk as [number, number][]) : [talk as [number, number]]) : [],
    on = says.find(([a, b]) => t >= a && t <= b);
  return on ? cl(Math.abs(sn(t, 0.31, seed)) * 0.75 + Math.abs(sn(t, 0.47, seed * 2)) * 0.45 - 0.12) * cl((on[1] - t) / 0.12) : null;
};
const wander = (t: number, seed: number, mid = 0, up = 0): [number, number] => {
  const c = (t + seed * 3) / 1.9,
    i = Math.floor(c),
    at = (n: number): [number, number] => [(rnd(n * 3.7 + seed) - 0.5) * 1.1 + mid, (rnd(n * 5.3 + seed) - 0.5) * 0.5 - up],
    e = pr(c - i, 0, 0.09),
    A = at(i - 1),
    B = at(i);
  return [mix(A[0], B[0], e), mix(A[1], B[1], e)];
};
/** puts a living face on anything you draw (a box, a roti, the sun). x, y = between the eyes, w = how wide the face is */
export const Face: React.FC<{t: number; x?: number; y?: number; w?: number; mood?: Track<Mood>; look?: Track<Exclude<Look, [number, number]>>; talk?: Talk; seed?: number}> = ({t, x = 0, y = 0, w = 100, mood = 'happy', look, talk, seed = 0.3}) => {
  const g = look && now<any>(look, t),
    m = now(mood, t);
  return (
    <WhoFace
      t={t}
      f={{foot: [0, 0], e: [x, y, w * 0.26], r: w * 0.125, n: false, hand: [0, 0], m: [0, w * 0.27, w * 0.27]}}
      p={{tall: 1, px: 1, skin: '', hair: LINE, poses: {}} as PersonInfo}
      mood={m}
      look={g ? ({me: [0, 0], left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1]} as any)[g] : wander(t, seed, 0, m === 'think' ? 0.8 : 0)}
      open={speaking(t, talk, seed)}
      seed={seed}
    />
  );
};

/** how tall a person stands, in pixels: tall('tara'). Put a thing on a head, or draw a height line, with it */
export const tall = (name: Name, h = 760) => CAST[name].tall * h;

/** a walking picture whose legs (and swinging hands) really close and open: the lower half is squeezed towards the middle, more and more further down */
const Steps: React.FC<{id: string; W: number; H: number; mid: number; open: number; hem: number}> = ({id, W, H, mid, open, hem}) => {
  const N = 16,
    y0 = H * hem,
    d = (H - y0) / N;
  return (
    <g>
      <svg x={0} y={0} width={W} height={y0 + 1} viewBox={`0 0 ${W} ${y0 + 1}`} overflow="hidden">
        <Art id={id} w={W} />
      </svg>
      {[...Array(N)].map((_, i) => {
        const q = cl(((i + 0.5) / N) * 1.25),
          k = mix(1, open, q * q * (3 - 2 * q)),
          y = y0 + i * d;
        return (
          <svg key={i} x={mid - mid * k} y={y} width={W * k} height={d + 1.2} viewBox={`0 ${y} ${W} ${d + 1.2}`} preserveAspectRatio="none" overflow="hidden">
            <Art id={id} w={W} />
          </svg>
        );
      })}
    </g>
  );
};

export type WhoProps = Omit<Moves, 'x'> & {
  /** middle between the feet */
  x?: number;
  /** tara kabir meenu joy (children), mummy papa dadi dada, teacher baker farmer shopkeeper driver doctor singer gardener */
  name: Name;
  /** the picture: a name, or [[time, name], ...]. Walking shows its own picture */
  pose?: Track<string>;
  /** the face; every pose brings a fitting one if you leave it out */
  mood?: Track<Mood>;
  /** where the eyes go: 'me' 'left' 'right' 'up' 'down' or a point [x, y] of the world */
  look?: Track<Look>;
  /** the mouth moves between these two moments (or several pairs) */
  talk?: Talk;
  /** something in the hand: a picture name, '' for nothing, or your own drawing around 0,0 */
  hold?: Track<string> | React.ReactElement;
  /** how wide the thing in the hand is */
  holdW?: number;
  /** something standing on the head: your own drawing, bottom middle at 0,0 */
  hat?: React.ReactNode;
  /** height of a grown-up in this picture (children are two thirds of it). A Stage sets it for everybody */
  h?: number;
  /** the shadow on the ground, 0 = none */
  shade?: number;
};
/** a person who acts. x = the middle, y = the feet */
export const Who: React.FC<WhoProps> = (q) => {
  const world = useContext(World),
    {t, name, h = world.h, hold, holdW = 90, hat, talk} = q,
    p = CAST[name] as PersonInfo;
  if (!p) throw new Error(`There is nobody called "${name}". The people are: ${Object.keys(CAST).join(', ')}`);
  const y = q.y ?? world.floor,
    k = (p.tall * h) / p.px,
    poses = Object.keys(p.poses);
  const track = q.pose ?? 'stand',
    want = now(track, t),
    wantOk = (x: string) => {
      if (!p.poses[x]) throw new Error(`${name} has no pose "${x}". There are: ${poses.join(', ')}`);
      return x;
    };
  wantOk(want);
  const gait = name === 'meenu' ? 'run' : p.poses.walk ? 'step' : 'waddle';
  let m = move({...q, y}, p.tall * h * (q.s ?? 1), p.tall * h * 0.34, gait, track, want === 'cheer' && !q.walk?.some((w, i) => i && t < w[0]));
  let pose = want;
  if (m.moving) {
    const fast = m.speed > p.tall * h * 1.5 && p.poses.run;
    pose = fast ? 'run' : p.poses.walk ? 'walk' : name === 'papa' ? 'carry' : want;
    if (fast) m = move({...q, y}, p.tall * h * (q.s ?? 1), p.tall * h * 0.34, 'run', track);
  }
  const f = p.poses[pose],
    id = poses.length === 1 ? name : `${name}_${pose}`,
    [W, H] = size(id);
  const seed = name.length * 0.37 + name.charCodeAt(0) * 0.11;
  const open = speaking(t, talk, seed);
  const mood = now(q.mood ?? usual[pose] ?? 'calm', t),
    face = m.face < 0 ? -1 : 1;
  // the eyes
  const gaze = now<Look | undefined>(q.look as any, t);
  let look: [number, number];
  if (gaze === undefined) look = wander(t, seed, (f.turn || (f.side ? 0.5 : 0)) * 0.8 + (mood === 'think' ? 0.4 : 0), mood === 'think' ? 0.8 : 0);
  else if (typeof gaze === 'string') look = ({me: [0, 0], left: [-1 * face, 0], right: [face, 0], up: [0, -1], down: [0, 1]} as any)[gaze];
  else {
    const dx = gaze[0] - (m.x + face * (f.e[0] - f.foot[0]) * k),
      dy = gaze[1] - (m.y - m.lift - (f.foot[1] - f.e[1]) * k),
      d = Math.hypot(dx, dy) || 1,
      far = Math.min(1, d / 120);
    look = [(dx / d) * far * face, (dy / d) * far];
  }
  const nod = open !== null ? sn(t, 0.42) * 0.9 : 0;
  const hand = f.hand,
    held = hold === undefined ? null : React.isValidElement(hold) ? hold : now(hold as Track<string>, t),
    grabbed = hold !== undefined && !React.isValidElement(hold) ? changed(hold as Track<string>, t) : null;
  const up = p.poses[poses[0]].e[1] * 0.8,
    rad = ((f.k || 0) * Math.PI) / 180;
  return (
    <Placed m={{...m, rot: m.rot + nod}} H={p.tall * h} W={p.tall * h * 0.34} shade={q.shade ?? 1} id={name}>
      <g transform={`scale(${k}) translate(${-f.foot[0]} ${-f.foot[1]})`}>
        {m.moving && (pose === 'walk' || pose === 'carry') && name !== 'meenu' ? <Steps id={id} W={W} H={H} mid={f.foot[0]} hem={name === 'dada' ? 0.74 : 0.56} open={mix(1, 0.48 + 0.52 * Math.abs(Math.cos(m.step * Math.PI)), m.go)} /> : <Art id={id} w={W} />}
        <WhoFace t={t} f={f} p={p} mood={mood} look={look} open={open} seed={seed} />
      </g>
      {hat && <g transform={`translate(${(f.e[0] + Math.sin(rad) * up - f.foot[0]) * k} ${(f.e[1] - Math.cos(rad) * up - f.foot[1]) * k}) rotate(${f.k || 0}) scale(${face} 1)`}>{hat}</g>}
      {held && (
        <g transform={`translate(${(hand[0] - f.foot[0]) * k} ${(hand[1] - f.foot[1]) * k}) rotate(${-m.rot * 0.6 * face}) scale(${face * (grabbed ? 0.6 + 0.4 * pr(t, grabbed[0], grabbed[0] + 0.25) : 1)} ${grabbed ? 0.6 + 0.4 * pr(t, grabbed[0], grabbed[0] + 0.25) : 1})`}>
          {typeof held === 'string' ? <Thing t={t} id={held} x={0} y={holdW * 0.45} w={holdW} shade={0} still /> : held}
        </g>
      )}
    </Placed>
  );
};
