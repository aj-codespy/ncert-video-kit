// The family, the props and the places of this film. People and places are painted (pictures.json); the rest is drawn here so it can act.
import React from 'react';
import art from '@film/data/art.json';
import {Pic, Txt, back, blink, cl, ei, eio, eo, kf, mix, pr, rnd, sn, Pop, type View} from '@kit';

export const INK = '#3b2c26'; // the outline of the painted people
export const NAVY = '#17406b';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** a small jump that starts at a */
export const hop = (t: number, a: number, h = 40, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI) * h);

/* ---------- the family: one colour each, everywhere ---------- */
export type Who = 'granny' | 'grandpa' | 'dev' | 'leela' | 'rhea' | 'kabir' | 'anu' | 'tara';
export const COL: Record<Who, string> = {granny: '#b38fd0', grandpa: '#ecd9ae', dev: '#3f76bd', leela: '#d83c63', rhea: '#a4dbf2', kabir: '#f78f36', anu: '#fcd548', tara: '#2c4d7e'};
export const DARK: Record<Who, string> = {granny: '#7e5aa0', grandpa: '#b89a62', dev: '#234c84', leela: '#93203f', rhea: '#5ba6c4', kabir: '#b85c12', anu: '#cf9c12', tara: '#172e52'};
export const ALL: Who[] = ['granny', 'grandpa', 'dev', 'leela', 'rhea', 'kabir', 'anu'];

/* ---------- faces ---------- */
export type Mood = 'calm' | 'smile' | 'joy' | 'laugh' | 'shock' | 'worry' | 'cross' | 'sly' | 'proud' | 'hope';
type F = {x: number; y: number; g: number; turn?: number; skin: string; brow?: string | null; my?: number; nose?: boolean; s?: number; tilt?: number; lips?: string};
const S1 = '#d8935f',
  S2 = '#cd8a5b',
  S3 = '#e2a062';
export type Pose = 'granny' | 'grandpa' | 'dev' | 'leela' | 'rhea' | 'kabir' | 'anu' | 'shoot' | 'tell' | 'reach' | 'tarasit' | 'plan' | 'devsulk' | 'leelasulk';
const FACE: Record<Pose, F> = {
  granny: {x: 207, y: 138, g: 34, skin: S2, brow: '#a7a3a0', my: 66, nose: false, s: 0.95},
  grandpa: {x: 251, y: 147, g: 36, skin: S1, brow: null, my: 72, nose: false, s: 0.92},
  dev: {x: 264, y: 142, g: 34, skin: S2, brow: '#2a2422', my: 66},
  leela: {x: 207, y: 142, g: 31, skin: S1, brow: '#2a2422', my: 58, lips: '#a02a3c', s: 0.96},
  rhea: {x: 197, y: 142, g: 31, skin: S3, brow: '#2a2422', my: 58, lips: '#a8323f', s: 0.96},
  kabir: {x: 232, y: 152, g: 34, skin: S1, brow: '#2a2422', my: 64},
  anu: {x: 182, y: 138, g: 34, skin: S1, brow: '#2a2422', my: 48, s: 1.02},
  tarasit: {x: 180, y: 150, g: 31, skin: S3, brow: '#2a2422', my: 56, lips: '#a8323f'},
  shoot: {x: 322, y: 138, g: 24, turn: 0.75, skin: S3, brow: '#2a2422', my: 56, tilt: 8, lips: '#a8323f'},
  tell: {x: 290, y: 130, g: 25, turn: 0.6, skin: S3, brow: '#2a2422', my: 52, lips: '#a8323f'},
  reach: {x: 398, y: 130, g: 25, turn: -0.6, skin: S3, brow: '#2a2422', my: 52, lips: '#a8323f'},
  plan: {x: 308, y: 129, g: 31, turn: -0.35, skin: S1, brow: null, my: 70, nose: false, s: 0.88},
  devsulk: {x: 228, y: 134, g: 30, turn: -0.4, skin: S2, brow: '#2a2422', my: 60},
  leelasulk: {x: 172, y: 132, g: 28, turn: 0.4, skin: S1, brow: '#2a2422', my: 54, lips: '#a02a3c', s: 0.96},
};
const A = art as unknown as Record<string, [number, number, string]>;
export const Mug: React.FC<{t: number; id: Pose; mood?: Mood; lx?: number; ly?: number; seed?: number; say?: number}> = ({t, id, mood = 'calm', lx = 0, ly = 0, seed = 0.4, say = 0}) => {
  const f = FACE[id],
    turn = f.turn || 0,
    s = f.s || 1,
    closed = mood === 'joy' || mood === 'laugh',
    sh = mood === 'shock',
    b = closed ? 1 : blink(t, seed),
    lid = mood === 'sly' ? 0.42 : mood === 'proud' ? 0.46 : mood === 'cross' ? 0.3 : sh || mood === 'hope' ? 0 : 0.13,
    ry = (sh ? 19 : 15.5) * (1 - b * 0.95),
    browUp = sh ? 13 : mood === 'hope' ? 8 : mood === 'cross' ? -5 : mood === 'worry' ? 5 : 0,
    browA = mood === 'cross' ? -17 : mood === 'worry' ? 15 : mood === 'hope' ? 8 : mood === 'sly' ? -9 : 4,
    my = f.my || 58,
    mx = turn * 10,
    lips = f.lips || '#84413a',
    open = say > 0 ? (0.25 + 0.75 * Math.abs(Math.sin(t * 11.3 + seed * 9) * Math.sin(t * 5.1 + seed))) * say : 0;
  return (
    <g transform={`translate(${f.x} ${f.y}) rotate(${f.tilt || 0}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * (f.g + 9) * (1 - d * turn * 0.25) + turn * 4} cy={34} rx={12 * (1 - Math.max(0, d * turn) * 0.4)} ry={8} fill="#ee5a48" opacity={0.26} />
      ))}
      {[-1, 1].map((d) => {
        const far = Math.max(0, d * turn),
          w = 1 - far * 0.34,
          cx = d * f.g * (1 - far * 0.12),
          cid = `m${id}${d}${mood}${Math.round(seed * 100)}`;
        return (
          <g key={d} transform={`translate(${cx} 0) scale(${w} 1)`}>
            {b > 0.85 ? (
              <path d={closed ? 'M-14 5Q0 -13 14 5' : 'M-13 1Q0 8 13 1'} stroke="#2a1c1a" strokeWidth={5.4} fill="none" />
            ) : (
              <g>
                <clipPath id={cid}>
                  <ellipse rx={sh ? 15.5 : 14} ry={Math.max(1, ry)} />
                </clipPath>
                <g clipPath={`url(#${cid})`}>
                  <rect x={-20} y={-24} width={40} height={48} fill="#fffaf2" />
                  <circle cx={cl(lx, -1, 1) * 6.4} cy={cl(ly, -1, 1) * 6.5 + 0.5} r={sh ? 7 : 10.6} fill="#3a2016" />
                  <circle cx={cl(lx, -1, 1) * 6.4} cy={cl(ly, -1, 1) * 6.5 + 0.5} r={sh ? 4 : 6} fill="#150b08" />
                  <circle cx={cl(lx, -1, 1) * 6.4 + 3.4} cy={cl(ly, -1, 1) * 6.5 - 3.4} r={2.7} fill="#fff" />
                  {lid > 0 && <rect x={-22} y={-40} width={44} height={40 - ry + 2 * ry * lid} fill={f.skin} />}
                </g>
                <path d={lid > 0 ? `M-15 ${-ry + 2 * ry * lid}H15` : `M-15.5 ${-ry * 0.35}Q-10 ${-ry - 2.5} 0 ${-ry - 1.5}Q10 ${-ry - 2.5} 15.5 ${-ry * 0.35}`} stroke="#2a1c1a" strokeWidth={4.6} fill="none" />
              </g>
            )}
            {f.brow && (
              <path d="M-15 2Q-2 -7 15 1" transform={`translate(0 ${-27 - browUp}) rotate(${d * browA})`} stroke={f.brow} strokeWidth={6.6} fill="none" />
            )}
          </g>
        );
      })}
      {f.nose !== false && <path d={turn ? `M${turn * 12} 12Q${turn * 27} 31 ${turn * 11} 33` : 'M-6 31Q0 37 7 31'} stroke="#a65f38" strokeWidth={4} fill="none" />}
      <g transform={`translate(${mx} ${my}) scale(${1 - Math.abs(turn) * 0.22} 1)`}>
        {open > 0.05 ? (
          <g>
            <path d={`M-17 -4Q0 ${-9 - open * 2} 17 -4Q14 ${4 + open * 20} 0 ${5 + open * 20}Q-14 ${4 + open * 20} -17 -4Z`} fill="#6b1c26" stroke={lips} strokeWidth={3.4} />
            <path d="M-12 -4Q0 -7 12 -4L10 0Q0 -2 -10 0Z" fill="#fff" />
          </g>
        ) : mood === 'laugh' ? (
          <g>
            <path d="M-24 -7Q0 0 24 -7Q21 19 0 20Q-21 19 -24 -7Z" fill="#6b1c26" stroke={lips} strokeWidth={3.6} />
            <path d="M-19 -4Q0 2 19 -4L17 3Q0 8 -17 3Z" fill="#fff" />
          </g>
        ) : mood === 'joy' ? (
          <path d="M-23 -5Q0 17 23 -5" stroke={lips} strokeWidth={5.4} fill="none" />
        ) : sh ? (
          <ellipse cy={3} rx={9} ry={12} fill="#6b1c26" stroke={lips} strokeWidth={3} />
        ) : mood === 'cross' ? (
          <path d="M-16 5Q0 -8 16 5" stroke={lips} strokeWidth={5.2} fill="none" />
        ) : mood === 'worry' ? (
          <path d="M-17 2Q-9 -6 0 1T17 0" stroke={lips} strokeWidth={5} fill="none" />
        ) : mood === 'sly' || mood === 'proud' ? (
          <path d="M-15 1Q4 9 19 -6" stroke={lips} strokeWidth={5.2} fill="none" />
        ) : (
          <path d={mood === 'smile' || mood === 'hope' ? 'M-19 -3Q0 13 19 -3' : 'M-14 0Q0 6 14 0'} stroke={lips} strokeWidth={5.2} fill="none" />
        )}
      </g>
    </g>
  );
};
type Act = {t: number; mood?: Mood; lx?: number; ly?: number; seed?: number; say?: number};
/** a person. x,y = the middle of the feet; k = screen pixels for one pixel of the picture; cut = hide everything below this screen height above the feet */
export const Fig: React.FC<Act & {id: Pose; x: number; y: number; k?: number; a?: number; sy?: number; sx?: number; flip?: boolean; o?: number; cut?: number}> = ({id, x, y, k = 0.4, a = 0, sy = 1, sx = 1, flip, o = 1, cut, ...f}) => {
  if (o <= 0) return null;
  const [W, H] = A[id],
    seed = f.seed ?? id.length * 0.37 + W * 0.013;
  const body = (
    <g transform={`scale(${(flip ? -1 : 1) * k * sx} ${k * sy * (1 + sn(f.t, 3.1, seed) * 0.0035)}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <Mug id={id} {...f} lx={(flip ? -1 : 1) * (f.lx || 0)} seed={seed} />
    </g>
  );
  const cid = `cut${id}${Math.round(cut || 0)}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={cl(o)}>
      {cut !== undefined ? (
        <>
          <clipPath id={cid}>
            <rect x={-900} y={-1600} width={1800} height={1600 - cut} />
          </clipPath>
          <g clipPath={`url(#${cid})`}>{body}</g>
        </>
      ) : (
        body
      )}
    </g>
  );
};
/** where a pixel of a picture lands on screen */
export const spot = (id: Pose, x: number, y: number, k: number, px: number, py: number, flip = false): [number, number] => [x + (flip ? -1 : 1) * (px - A[id][0] / 2) * k, y - (A[id][1] - py) * k];

/* ---------- paint ---------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="qCane" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#e3e6ea" />
    </linearGradient>
    <pattern id="qWeave" width={16} height={16} patternUnits="userSpaceOnUse">
      <rect width={16} height={16} fill="#f6ead2" />
      <path d="M0 0L16 16M16 0L0 16" stroke="#d2b685" strokeWidth={2} />
      <path d="M8 0V16M0 8H16" stroke="#e4cfa6" strokeWidth={2} />
    </pattern>
    <linearGradient id="qSteel" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#9fb0bb" />
      <stop offset=".28" stopColor="#ffffff" />
      <stop offset=".55" stopColor="#c4d1d8" />
      <stop offset=".8" stopColor="#eef4f7" />
      <stop offset="1" stopColor="#8a9ca8" />
    </linearGradient>
    <radialGradient id="qSun" cx=".42" cy=".38" r=".75">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".6" stopColor="#ffe27a" />
      <stop offset="1" stopColor="#ffb93e" />
    </radialGradient>
    <radialGradient id="qHalo">
      <stop offset="0" stopColor="#fff3b8" stopOpacity=".95" />
      <stop offset=".4" stopColor="#ffe08a" stopOpacity=".45" />
      <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="qCrab" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff9f78" />
      <stop offset="1" stopColor="#e4573c" />
    </linearGradient>
    <linearGradient id="qWood" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fbe0b4" />
      <stop offset=".6" stopColor="#eebf82" />
      <stop offset="1" stopColor="#cf9654" />
    </linearGradient>
    <linearGradient id="qShade" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fff" stopOpacity=".38" />
      <stop offset=".45" stopColor="#fff" stopOpacity="0" />
      <stop offset="1" stopColor="#1b1030" stopOpacity=".26" />
    </linearGradient>
    <linearGradient id="qStraw" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fbe6ae" />
      <stop offset="1" stopColor="#dcb064" />
    </linearGradient>
    <linearGradient id="qBag" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff6e2" />
      <stop offset="1" stopColor="#e2cba0" />
    </linearGradient>
  </defs>
);

/* ---------- places and camera ---------- */
/** a camera path inside a painting, with a slight drift. stops: [time, x, y, zoom] in the numbers of work/check/place_<id>.jpg */
export const cam = (t: number, stops: [number, number, number, number][], shake?: [number, number][]): View => {
  const z0 = Math.exp(kf(t, stops.map((s) => [s[0], Math.log(s[3])] as [number, number]))) * (1 + sn(t, 8.7, 0.1) * 0.005),
    z = Math.max(1, z0);
  let cx = kf(t, stops.map((s) => [s[0], s[1]] as [number, number])) + sn(t, 7.3) * 7,
    cy = kf(t, stops.map((s) => [s[0], s[2]] as [number, number])) + sn(t, 5.9, 0.3) * 5;
  (shake || []).forEach(([a, n]) => {
    if (t > a && t < a + 0.4) {
      const q = (1 - (t - a) / 0.4) ** 2 * n;
      cx += Math.sin(t * 91) * q;
      cy += Math.cos(t * 77) * q;
    }
  });
  const X = 1054 - 960 / z,
    Y = 592 - 540 / z;
  return {cx: 960 + cl(cx - 960, -X, X), cy: 540 + cl(cy - 540, -Y, Y), z};
};
/** a painted place and everything that stands in it, moving as one */
export const World: React.FC<{id: string; v: View; children?: any}> = ({id, v, children}) => (
  <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
    <Pic id={id} x={-96} y={-54} w={2112} />
    {children}
  </g>
);
/** the afternoon gets a little warmer; q = 0 at twenty past five, 1 at six */
export const Warm: React.FC<{q: number}> = ({q}) => <rect width={1920} height={1080} fill="#ffb050" opacity={0.13 * cl(q)} />;

/** several shots inside one scene. k: how the next one arrives */
export type Shot = {a: number; k?: 'cut' | 'photo' | 'slide' | 'iris'; at?: [number, number]; C: () => any};
export const Shots: React.FC<{t: number; list: Shot[]; id: string}> = ({t, list, id}) => {
  let i = 0;
  list.forEach((s, j) => {
    if (t >= s.a) i = j;
  });
  const cur = list[i],
    k = i ? cur.k || 'cut' : 'cut',
    d = k === 'photo' ? 0.5 : 0.45,
    p = k === 'cut' ? 1 : cl((t - cur.a) / d);
  if (p >= 1) return <g>{cur.C()}</g>;
  if (k === 'iris') {
    const [x, y] = cur.at || [960, 540];
    return (
      <g>
        {list[i - 1].C()}
        <clipPath id={'ir' + id}>
          <circle cx={x} cy={y} r={ei(p) * 1500 + eio(p) * 500} />
        </clipPath>
        <circle cx={x} cy={y} r={ei(p) * 1500 + eio(p) * 500 + 22} fill="#fff" />
        <g clipPath={`url(#ir${id})`}>{cur.C()}</g>
      </g>
    );
  }
  if (k === 'slide')
    return (
      <g>
        <g transform={`translate(${-1960 * eio(p)} 0)`}>{list[i - 1].C()}</g>
        <g transform={`translate(${1960 * (1 - eio(p))} 0)`}>
          <clipPath id={'sl' + id}>
            <rect width={1920} height={1080} />
          </clipPath>
          <rect x={-40} width={40} height={1080} fill="#fff" />
          <g clipPath={`url(#sl${id})`}>{cur.C()}</g>
        </g>
      </g>
    );
  // the old shot becomes a photograph and drops away
  const q = eo(cl(p * 2.2)),
    f = ei(cl((p - 0.3) / 0.7));
  return (
    <g>
      {cur.C()}
      <g transform={`translate(960 ${540 + f * 1100}) rotate(${-4 * q - 14 * f}) scale(${1 - 0.22 * q}) translate(-960 -540)`}>
        <clipPath id={'ph' + id}>
          <rect width={1920} height={1080} />
        </clipPath>
        <rect x={-46} y={-46} width={2012} height={1172} rx={12} fill="#fff" />
        <g clipPath={`url(#ph${id})`}>{list[i - 1].C()}</g>
      </g>
    </g>
  );
};
/** strong navy (or coloured) words with a white edge */
export const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({c = NAVY, ...p}) => <Pop {...p} c={c} edge="#ffffff" />;

/* ---------- the Sun, which is also the clock ---------- */
export const Sun: React.FC<{t: number; x: number; y: number; r?: number; min?: number; o?: number}> = ({t, x, y, r = 46, min, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <circle r={r * 4.2 * (1 + sn(t, 4) * 0.03)} fill="url(#qHalo)" />
    <circle r={r} fill="url(#qSun)" />
    {min !== undefined && (
      <g strokeLinecap="round">
        <circle r={r * 0.86} fill="#fffdf0" opacity={0.9} stroke="#e79a20" strokeWidth={r * 0.05} />
        {[...Array(12)].map((_, i) => (
          <path key={i} d={`M0 ${-r * 0.74}V${-r * (i % 3 ? 0.67 : 0.6)}`} stroke="#b8650c" strokeWidth={r * 0.055} transform={`rotate(${i * 30})`} />
        ))}
        <path d={`M0 0V${-r * 0.4}`} stroke={NAVY} strokeWidth={r * 0.1} transform={`rotate(${(5 + min / 60) * 30})`} />
        <path d={`M0 0V${-r * 0.62}`} stroke="#d83c63" strokeWidth={r * 0.07} transform={`rotate(${min * 6})`} />
        <circle r={r * 0.08} fill={NAVY} />
      </g>
    )}
  </g>
);
/** how high the Sun stands above the horizon, in pixels, when it is `min` past five */
export const sunUp = (min: number) => mix(48, 300, (60 - min) / 40);

/* ---------- chairs ---------- */
/** a white cane chair from the front; x,y = the floor under its middle. Made for people at k = 0.4 */
export const Chair: React.FC<{x: number; y: number; s?: number; a?: number; sy?: number; o?: number; lit?: number; yawn?: number; t?: number}> = ({x, y, s = 1, a = 0, sy = 1, o = 1, lit = 0, yawn = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * sy})`} opacity={o} stroke={INK} strokeWidth={3.4} strokeLinejoin="round">
    <ellipse cx={12} cy={0} rx={118} ry={13} fill="#7a6a78" opacity={0.28} stroke="none" />
    {lit > 0 && <ellipse cy={-190} rx={190} ry={260} fill="url(#qHalo)" opacity={lit} stroke="none" />}
    <path d="M-84 -160L-90 0H-74L-66 -160ZM84 -160L90 0H74L66 -160Z" fill="url(#qCane)" />
    <path d="M-104 -176V-318Q-104 -398 0 -398Q104 -398 104 -318V-176Z" fill="url(#qCane)" />
    <path d="M-84 -190V-312Q-84 -377 0 -377Q84 -377 84 -312V-190Z" fill="url(#qWeave)" strokeWidth={2.4} />
    {yawn > 0 && (
      <g strokeLinecap="round">
        <path d="M-40 -318q12 9 24 0M16 -318q12 9 24 0" fill="none" strokeWidth={5} />
        <ellipse cy={-268} rx={14 + 8 * yawn} ry={5 + (18 + 4 * sn(t, 1.3, x)) * yawn} fill="#8a4a44" />
      </g>
    )}
    <path d="M-110 -196H110Q116 -196 116 -188V-168Q116 -158 106 -158H-106Q-116 -158 -116 -168V-188Q-116 -196 -110 -196Z" fill="url(#qCane)" />
    <path d="M-104 -188H104" stroke="#fff" strokeWidth={5} />
    <path d="M-80 -92H80" strokeWidth={9} />
    <path d="M-80 -92H80" stroke="#eef0f3" strokeWidth={4} />
  </g>
);
const LIFT: Partial<Record<Pose, number>> = {anu: 76, tarasit: 0};
/** somebody sitting on a chair */
export const Sit: React.FC<Act & {id: Pose; x: number; y: number; s?: number; up?: number; a?: number; sy?: number; chair?: boolean; lit?: number}> = ({id, x, y, s = 1, up = 0, a = 0, sy = 1, chair = true, lit, ...f}) => (
  <g>
    {chair && <Chair x={x} y={y} s={s} lit={lit} />}
    <Fig id={id} x={x} y={y - (LIFT[id] || 0) * s - up} k={0.4 * s} a={a} sy={sy} {...f} />
  </g>
);
/** somebody standing behind a chair: hidden from the waist down by its back */
export const Behind: React.FC<Act & {id: Pose; x: number; y: number; s?: number; up?: number; a?: number; duck?: number}> = ({id, x, y, s = 1, up = 0, a = 0, duck = 0, ...f}) => {
  const lift = (id === 'anu' ? 172 : 96) * s + up - duck;
  return <Fig id={id} x={x} y={y - lift} k={0.4 * s} a={a} cut={Math.max(0, 318 * s - lift)} {...f} />;
};
export const X7 = [270, 500, 730, 960, 1190, 1420, 1650];
export const X8 = [242.5, 447.5, 652.5, 857.5, 1062.5, 1267.5, 1472.5, 1677.5];
export const FLOOR = 992;

/* ---------- the peg dolls: the same people, 100 units tall ---------- */
export type PMood = 'calm' | 'smile' | 'cross' | 'shock' | 'joy' | 'dizzy';
export const Peg: React.FC<{t: number; id: Who; x: number; y: number; s?: number; a?: number; mood?: PMood; look?: number; o?: number; back?: boolean; sh?: boolean}> = ({t, id, x, y, s = 1, a = 0, mood = 'calm', look = 0, o = 1, back: turned, sh = true}) => {
  if (o <= 0 || s <= 0) return null;
  const k = s * (id === 'anu' ? 0.76 : id === 'granny' ? 0.94 : 1),
    grey = id === 'granny' || id === 'grandpa',
    hair = grey ? '#d9d8d6' : '#2b2523',
    bl = blink(t, rnd(x * 0.01 + id.length) * 3);
  return (
    <g transform={`translate(${x} ${y})`} opacity={cl(o)}>
      {sh && <ellipse cx={5 * k} cy={-1} rx={29 * k} ry={6 * k} fill="#5a3a20" opacity={0.28} />}
      <g transform={`rotate(${a}) scale(${k})`} stroke={INK} strokeWidth={2.8} strokeLinejoin="round" strokeLinecap="round">
        {id === 'leela' && <path d="M-25 -84Q-34 -52 -27 -34H27Q34 -52 25 -84Z" fill={hair} />}
        {id === 'tara' && <path d="M12 -100Q38 -104 32 -56Q24 -60 18 -84Z" fill={hair} />}
        {id === 'granny' && <circle cx={-22} cy={-66} r={10} fill={hair} />}
        <path d="M-15 -52Q-24 -30 -25 -5Q-25 0 -19 0H19Q25 0 25 -5Q24 -30 15 -52Z" fill={COL[id]} />
        {id === 'granny' && <path d="M12 -53Q-6 -36 -24 -18L-25 -8Q0 -28 16 -48Z" fill="#e9e6ee" strokeWidth={1.6} />}
        {id === 'grandpa' && !turned && (
          <g strokeWidth={1.6}>
            <path d="M-7 -53L0 -26L7 -53Z" fill="#fff" />
            <path d="M9 -34l4 -5l5 4l-1 5z" fill="#2c4d7e" />
          </g>
        )}
        {id === 'dev' && !turned && <path d="M0 -50V-4M-7 -52L0 -44L7 -52" fill="none" strokeWidth={1.8} />}
        {id === 'leela' && !turned && <path d="M-7 -52L0 -34L7 -52" fill="none" stroke="#ffd88a" strokeWidth={2.6} />}
        {id === 'rhea' && <path d="M-20 -26H20V-20H-20Z" fill="#fff" strokeWidth={1.4} />}
        {id === 'kabir' && !turned && <path d="M-9 -52L0 -42L9 -52M0 -42V-32" fill="none" strokeWidth={2} />}
        {id === 'tara' && <path d="M-15 -52Q-19 -42 -20 -34H-10V-52ZM15 -52Q19 -42 20 -34H10V-52Z" fill="#fff" strokeWidth={1.6} />}
        <path d="M-15 -52Q-24 -30 -25 -5Q-25 0 -19 0H19Q25 0 25 -5Q24 -30 15 -52Z" fill="url(#qShade)" />
        <circle cy={-73} r={23} fill="url(#qWood)" />
        {/* hair, the same shape as in the pictures */}
        {turned ? (
          <circle cy={-74} r={24} fill={hair} />
        ) : id === 'granny' ? (
          <path d="M-24 -72Q-24 -99 0 -99Q24 -99 24 -72Q14 -90 0 -90Q-14 -90 -24 -72Z" fill={hair} />
        ) : id === 'grandpa' ? (
          <path d="M-24 -72Q-28 -98 -6 -101Q22 -106 25 -72Q20 -88 4 -89Q-14 -90 -24 -72Z" fill={hair} />
        ) : id === 'dev' ? (
          <g>
            <path d="M-24 -70Q-28 -100 0 -101Q28 -100 24 -70L19 -86Q0 -92 -19 -86Z" fill={hair} />
            <path d="M-23 -78l3 8M23 -78l-3 8" stroke="#9b9896" strokeWidth={4} />
          </g>
        ) : id === 'leela' ? (
          <path d="M-25 -66Q-30 -101 0 -101Q30 -101 25 -66Q22 -86 -4 -92Q-20 -86 -25 -66Z" fill={hair} />
        ) : id === 'rhea' ? (
          <path d="M-27 -54Q-34 -102 0 -102Q34 -102 27 -54H18Q20 -80 6 -91Q-6 -82 -18 -78Q-20 -66 -18 -54Z" fill={hair} />
        ) : id === 'kabir' ? (
          <g>
            {[-19, -11, 0, 11, 19].map((q, i) => (
              <circle key={q} cx={q} cy={[-88, -95, -98, -95, -88][i]} r={9.5} fill={hair} />
            ))}
            <path d="M-20 -84Q0 -98 20 -84Q0 -90 -20 -84Z" fill={hair} stroke="none" />
          </g>
        ) : id === 'anu' ? (
          <g>
            <path d="M-24 -72Q-26 -101 0 -101Q26 -101 24 -72Q14 -84 2 -92Q-12 -84 -24 -72Z" fill={hair} />
            {[-1, 1].map((d) => (
              <g key={d}>
                <path d={`M${d * 24} -74Q${d * 33} -58 ${d * 28} -36`} stroke={INK} strokeWidth={11} fill="none" />
                <path d={`M${d * 24} -74Q${d * 33} -58 ${d * 28} -36`} stroke={hair} strokeWidth={8} fill="none" />
                <circle cx={d * 29} cy={-44} r={4.6} fill="#fcd548" strokeWidth={1.6} />
              </g>
            ))}
          </g>
        ) : (
          <path d="M-24 -70Q-27 -101 0 -101Q27 -101 24 -70Q20 -88 6 -92Q-14 -88 -24 -70Z" fill={hair} />
        )}
        {!turned && (
          <g>
            {[-9, 9].map((d) =>
              mood === 'dizzy' ? (
                <path key={d} d="M0 0q2 -2.4 3 0q.6 4 -4 3.6q-5 -1.2 -3.8 -6q2.4 -4.6 8 -2.6q3 1.6 3 4" strokeWidth={1.9} fill="none" transform={`translate(${d} -72) rotate(${t * 420 * (d < 0 ? 1 : -1)})`} />
              ) : bl > 0.7 || mood === 'joy' ? (
                <path key={d} d={`M${d - 4} ${mood === 'joy' ? -70 : -72}q4 ${mood === 'joy' ? -6 : 3} 8 0`} strokeWidth={2.8} fill="none" />
              ) : (
                <circle key={d} cx={d + look * 3} cy={-72} r={mood === 'shock' ? 4.6 : 3.7} fill={INK} stroke="none" />
              ),
            )}
            {mood === 'cross' && <path d="M-15 -83L-4 -78M15 -83L4 -78" strokeWidth={3} />}
            {mood === 'shock' ? (
              <ellipse cy={-60} rx={3} ry={4.4} fill={INK} stroke="none" />
            ) : (
              <path d={mood === 'cross' ? 'M-6 -58Q0 -63 6 -58' : mood === 'smile' || mood === 'joy' ? 'M-7 -63Q0 -55 7 -63' : 'M-5 -61Q0 -58 5 -61'} strokeWidth={2.6} fill="none" />
            )}
          </g>
        )}
      </g>
    </g>
  );
};
/** a tiny chair for a peg doll */
export const PegChair: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <Chair x={x} y={y} s={0.31 * s} />;

/* ---------- a photograph of a row of peg dolls ---------- */
export const Photo: React.FC<{t: number; x: number; y: number; s?: number; a?: number; order: Who[]; o?: number; mood?: PMood; hit?: Who[]; glow?: number}> = ({t, x, y, s = 1, a = 0, order, o = 1, mood = 'smile', hit = [], glow = 0}) => {
  if (o <= 0 || s <= 0) return null;
  const n = order.length,
    w = n * 52 + 40;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={cl(o)}>
      <rect x={-w / 2 - 12} y={-86} width={w + 34} height={184} rx={8} fill="#6a5868" opacity={0.2} />
      {glow > 0 && <rect x={-w / 2 - 30} y={-104} width={w + 60} height={212} rx={20} fill="#ffd84a" opacity={0.75 * glow} />}
      <rect x={-w / 2 - 14} y={-90} width={w + 28} height={184} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
      <rect x={-w / 2} y={-76} width={w} height={142} fill="#bfe6fa" />
      <rect x={-w / 2} y={-12} width={w} height={26} fill="#5fb6dc" />
      <rect x={-w / 2} y={12} width={w} height={54} fill="#f6e3bf" />
      {order.map((id, i) => (
        <g key={i}>
          {hit.includes(id) && <ellipse cx={(i - (n - 1) / 2) * 52} cy={6} rx={34} ry={64} fill="#fff3a0" opacity={0.9} />}
          <Peg t={t} id={id} x={(i - (n - 1) / 2) * 52} y={56} s={1} mood={mood} />
        </g>
      ))}
    </g>
  );
};

/* ---------- the wall: every order of seven people, one tiny photograph each ---------- */
const perms = (xs: number[]): number[][] => (xs.length < 2 ? [xs] : xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((r) => [x, ...r])));
export const EVERY = perms([0, 1, 2, 3, 4, 5, 6]); // indexes into ALL: Dev is 2, Leela is 3
const NEAR = EVERY.filter((p) => Math.abs(p.indexOf(2) - p.indexOf(3)) === 1),
  APART = EVERY.filter((p) => Math.abs(p.indexOf(2) - p.indexOf(3)) !== 1);
export const COUNT = {every: EVERY.length, near: NEAR.length, apart: APART.length};
export const CW = 20.4,
  CH = 11.9,
  WX = 64,
  WY = 282,
  GAPD = 26; // one photograph is CW x CH; the wall starts at WX, WY; GAPD parts the days
/** paths for a block of photographs, 60 to a column: the paper, and one path for each person's colour */
const block = (list: number[][]) => {
  let paper = '';
  const dots = ALL.map(() => '');
  list.forEach((p, n) => {
    const x = Math.floor(n / 60) * CW,
      y = (n % 60) * CH;
    paper += `M${x.toFixed(1)} ${y.toFixed(1)}h17.6v9.7h-17.6z`;
    p.forEach((w, i) => (dots[w] += `M${(x + 1.8 + i * 2.05).toFixed(2)} ${(y + 2.6).toFixed(1)}h1.6v4.8h-1.6z`));
  });
  return {paper, dots};
};
const DAYS = [block(APART.slice(0, 1440)), block(APART.slice(1440, 2880)), block(APART.slice(2880)), block(NEAR)];
export const Block: React.FC<{i: 0 | 1 | 2 | 3; cols?: number; from?: number; tint?: number; glow?: number}> = ({i, cols = 99, tint = 0, glow = 0}) => {
  const B = DAYS[i],
    n = i === 2 ? 12 : 24,
    W = n * CW;
  if (cols <= 0) return null;
  return (
    <g>
      <clipPath id={`bk${i}`}>
        <rect x={-4} y={-4} width={Math.min(cols, n) * CW + 4} height={60 * CH + 8} />
      </clipPath>
      {glow > 0 && <rect x={-9} y={-9} width={W + 15} height={60 * CH + 15} rx={8} fill="#ffd84a" opacity={0.85 * glow} />}
      <g clipPath={`url(#bk${i})`}>
        <rect x={-2} y={-2} width={W} height={60 * CH + 1} fill="#c9d3dc" />
        <path d={B.paper} fill="#ffffff" />
        {tint > 0 && <path d={B.paper} fill="#ff9db2" opacity={tint} />}
        {B.dots.map((d, w) => (
          <path key={w} d={d} fill={COL[ALL[w]]} />
        ))}
      </g>
    </g>
  );
};
/** where day block j starts, when they stand in the order day, day, disasters, half a day */
export const dayX = (j: number) => WX + j * (24 * CW + GAPD);

/* ---------- cards ---------- */
export const Card: React.FC<{t: number; x: number; y: number; s?: number; a?: number; ids: (Who | null)[]; o?: number; glow?: number; fold?: number}> = ({t, x, y, s = 1, a = 0, ids, o = 1, glow = 0, fold = 0}) => {
  if (o <= 0 || s <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={cl(o)}>
      {glow > 0 && <rect x={-116} y={-86} width={232} height={172} rx={26} fill="#ffcf3a" opacity={0.9 * glow} />}
      <rect x={-94} y={-62} width={196} height={134} rx={12} fill="#6a4a30" opacity={0.22} />
      <path d={fold ? `M-90 -66H${90 - 44 * fold}L100 ${-66 + 54 * fold}V56Q100 66 90 66H-90Q-100 66 -100 56V-56Q-100 -66 -90 -66Z` : 'M-90 -66H90Q100 -66 100 -56V56Q100 66 90 66H-90Q-100 66 -100 56V-56Q-100 -66 -90 -66Z'} fill="#fffdf6" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
      {fold > 0 && <path d={`M${90 - 44 * fold} -66L${88 - 40 * fold} ${-66 + 48 * fold}L100 ${-66 + 54 * fold}Z`} fill="#e9d9b6" stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
      {ids.map((id, i) => (
        <g key={i}>
          <rect x={-91 + i * 61} y={-52} width={58} height={112} rx={7} fill={id ? COL[id] : '#efe6d4'} opacity={id ? 0.5 : 1} />
          {id && <Peg t={t} id={id} x={-62 + i * 61} y={52} s={0.92} sh={false} mood="smile" />}
        </g>
      ))}
    </g>
  );
};
/** the same card, very small: three stripes */
export const Mini: React.FC<{x: number; y: number; s?: number; a?: number; ids: Who[]; o?: number; glow?: number}> = ({x, y, s = 1, a = 0, ids, o = 1, glow = 0}) =>
  o <= 0 || s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={cl(o)}>
      {glow > 0 && <rect x={-28} y={-21} width={56} height={42} rx={8} fill="#ff9a1f" opacity={glow} />}
      <rect x={-20} y={-13} width={44} height={30} rx={3} fill="#6a4a30" opacity={0.25} />
      <rect x={-22} y={-15} width={44} height={30} rx={3} fill="#fffdf6" stroke={INK} strokeWidth={1.6} />
      {ids.map((id, i) => (
        <rect key={i} x={-19 + i * 13} y={-12} width={12} height={24} fill={COL[id]} stroke={DARK[id]} strokeWidth={0.8} />
      ))}
    </g>
  );
/** all 35 teams of three, each in its six orders. The seven columns of five: the last column holds the five teams with both Dev and Leela */
const TEAMS0: Who[][] = [];
for (let a = 0; a < 7; a++) for (let b = a + 1; b < 7; b++) for (let c = b + 1; c < 7; c++) TEAMS0.push([ALL[a], ALL[b], ALL[c]]);
const both = (x: Who[]) => x.includes('dev') && x.includes('leela');
export const TEAMS = [...TEAMS0.filter((x) => !both(x)), ...TEAMS0.filter(both)];
export const SIX = (x: Who[]): Who[][] => [[x[0], x[1], x[2]], [x[0], x[2], x[1]], [x[1], x[0], x[2]], [x[1], x[2], x[0]], [x[2], x[0], x[1]], [x[2], x[1], x[0]]];

/* ---------- props ---------- */
export const Hat: React.FC<{x: number; y: number; s?: number; a?: number; part?: 'back' | 'front'}> = ({x, y, s = 1, a = 0, part}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    {part !== 'front' && (
      <g>
        <ellipse cx={14} cy={8} rx={250} ry={34} fill="#5a3a20" opacity={0.25} stroke="none" />
        <ellipse cy={-150} rx={190} ry={44} fill="url(#qStraw)" />
        <ellipse cy={-150} rx={118} ry={25} fill="#a87a3c" />
      </g>
    )}
    {part !== 'back' && (
      <g>
        <path d="M-118 -148Q-124 -30 -92 0Q0 26 92 0Q124 -30 118 -148Q0 -100 -118 -148Z" fill="url(#qStraw)" />
        <path d="M-120 -128Q0 -78 120 -128L118 -86Q0 -38 -119 -86Z" fill="#d83c63" />
        <path d="M-190 -150Q-190 -106 0 -104Q190 -106 190 -150Q130 -124 0 -123Q-130 -124 -190 -150Z" fill="#f6dc9c" />
        {[-70, -30, 20, 64].map((q) => (
          <path key={q} d={`M${q} -62L${q * 0.86} 8`} stroke="#b98a44" strokeWidth={2.4} opacity={0.6} />
        ))}
      </g>
    )}
  </g>
);
export const Pencil: React.FC<{x: number; y: number; a?: number; l?: number; s?: number}> = ({x, y, a = 0, l = 120, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={2.6} strokeLinejoin="round">
    <path d="M0 0L-9 -24H9Z" fill="#fbe0b4" />
    <path d="M0 0L-3.4 -9H3.4Z" fill={INK} />
    <rect x={-9} y={-24 - l} width={18} height={l} fill="#ff8f36" />
    <rect x={-3} y={-24 - l} width={6} height={l} fill="#ffb468" stroke="none" />
    <rect x={-9} y={-36 - l} width={18} height={14} rx={4} fill="#f2a0b0" />
  </g>
);
/** the lunch box: steel, round, two layers, a clip and a small dent. lid = how far the lid is up */
export const LunchBox: React.FC<{t: number; x: number; y: number; s?: number; a?: number; lid?: number; sweets?: boolean; shine?: number}> = ({t, x, y, s = 1, a = 0, lid = 0, sweets, shine = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#4a5a66" strokeWidth={3.4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-66 -10V-94H66V-10Q66 8 0 8Q-66 8 -66 -10Z" fill="url(#qSteel)" />
    <path d="M-66 -52Q0 -34 66 -52" fill="none" strokeWidth={5} />
    <path d="M30 -30q10 -8 18 2" fill="none" strokeWidth={3} opacity={0.6} />
    <ellipse cy={-94} rx={66} ry={19} fill={lid > 0.05 ? '#dfe8ec' : 'url(#qSteel)'} />
    {lid > 0.05 && sweets && (
      <g strokeWidth={2.2} stroke="#a8641a">
        {[...Array(8)].map((_, i) => {
          const g = (i / 8) * Math.PI * 2 + 0.4;
          return {g, i};
        })
          .sort((p, q) => Math.sin(p.g) - Math.sin(q.g))
          .map(({g, i}) => (
            <g key={i}>
              <circle cx={Math.cos(g) * 46} cy={-100 + Math.sin(g) * 14 - lid * 8} r={13} fill="#f4a83a" />
              <circle cx={Math.cos(g) * 46 - 4} cy={-105 + Math.sin(g) * 14 - lid * 8} r={3.4} fill="#ffe2a0" stroke="none" />
            </g>
          ))}
      </g>
    )}
    <g transform={`translate(${lid * 26} ${-lid * 86}) rotate(${lid * 16})`}>
      <path d="M-68 -98Q-68 -126 0 -128Q68 -126 68 -98Q68 -80 0 -78Q-68 -80 -68 -98Z" fill="url(#qSteel)" />
      <path d="M-18 -126Q0 -150 18 -126" fill="none" strokeWidth={7} />
      <path d="M-44 -112Q-10 -120 20 -118" stroke="#fff" strokeWidth={6} fill="none" opacity={0.9} />
    </g>
    {lid < 0.1 && <path d="M0 -84V-34M-9 -34H9" strokeWidth={7} stroke="#7a8b97" />}
    {shine > 0 && <path transform={`translate(-34 -112) scale(${shine * (22 + 5 * sn(t, 0.8))})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fff" stroke="none" />}
  </g>
);
/** Leela's bag. One steel edge looks out of it. flat = the box is gone */
export const Bag: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flat?: number; shine?: number}> = ({t, x, y, s = 1, a = 0, flat = 0, shine = 0.7}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round">
    <ellipse cx={8} rx={84} ry={9} fill="#7a6a78" opacity={0.3} stroke="none" />
    {flat < 0.5 && <LunchBox t={t} x={18} y={-24} s={0.62} a={9} shine={shine} />}
    <path d={`M-40 ${-86 * (1 - flat * 0.6)}Q-34 ${-160 * (1 - flat * 0.62)} 0 ${-160 * (1 - flat * 0.62)}Q34 ${-160 * (1 - flat * 0.62)} 40 ${-86 * (1 - flat * 0.6)}`} fill="none" strokeWidth={13} />
    <path d={`M-40 ${-86 * (1 - flat * 0.6)}Q-34 ${-160 * (1 - flat * 0.62)} 0 ${-160 * (1 - flat * 0.62)}Q34 ${-160 * (1 - flat * 0.62)} 40 ${-86 * (1 - flat * 0.6)}`} fill="none" stroke="#c98a4a" strokeWidth={7} />
    <path d={`M-70 ${-84 * (1 - flat * 0.62)}Q0 ${-72 * (1 - flat * 0.62)} 70 ${-84 * (1 - flat * 0.62)}L80 -6Q80 0 72 0H-72Q-80 0 -80 -6Z`} fill="url(#qBag)" />
    <path d={`M-66 ${-60 * (1 - flat * 0.62)}Q0 ${-48 * (1 - flat * 0.62)} 66 ${-60 * (1 - flat * 0.62)}`} fill="none" stroke="#c98a4a" strokeWidth={5} />
  </g>
);
/** a satin bow, one half in each colour */
export const Bow: React.FC<{t: number; x: number; y: number; s?: number; p?: number}> = ({t, x, y, s = 1, p = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * p}) rotate(${sn(t, 1.7) * 2.5})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <path d="M-6 6Q-30 40 -50 74L-30 70L-20 86Q-4 44 4 10Z" fill="#3f76bd" />
      <path d="M6 6Q30 40 50 74L30 70L20 86Q4 44 -4 10Z" fill="#d83c63" />
      <path d="M0 0Q-34 -48 -78 -34Q-92 0 -78 32Q-34 44 0 0Z" fill="#4f88d0" />
      <path d="M0 0Q34 -48 78 -34Q92 0 78 32Q34 44 0 0Z" fill="#ea5279" />
      <path d="M-14 -4Q-44 -22 -64 -18M14 -4Q44 -22 64 -18" fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
      <rect x={-16} y={-17} width={32} height={34} rx={11} fill="#f6b9c8" />
    </g>
  );
/** a camera like the one in Tara's hands, standing on three legs */
export const Tripod: React.FC<{t: number; x: number; y: number; s?: number; lamp?: number}> = ({t, x, y, s = 1, lamp = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <ellipse rx={130} ry={12} fill="#7a6a78" opacity={0.28} stroke="none" />
    {['M-8 -250L-100 0', 'M8 -250L100 0', 'M0 -250L6 6'].map((d) => (
      <g key={d}>
        <path d={d} strokeWidth={19} />
        <path d={d} stroke="#d9a868" strokeWidth={12} />
      </g>
    ))}
    <rect x={-34} y={-276} width={68} height={34} rx={8} fill="#56616b" />
    <rect x={-92} y={-392} width={184} height={118} rx={20} fill="#a9b1b8" />
    <rect x={-92} y={-392} width={184} height={34} rx={16} fill="#cfd6db" />
    <rect x={-74} y={-412} width={46} height={24} rx={8} fill="#7b868f" />
    <circle cx={64} cy={-366} r={9} fill={lamp > 0.5 ? '#ff4a3c' : '#7a2f2a'} />
  </g>
);
export const Crab: React.FC<{t: number; x: number; y: number; s?: number; go?: number; look?: number; up?: number; mood?: 'calm' | 'wow' | 'joy'; claw?: number; a?: number; children?: any}> = ({t, x, y, s = 1, go = 0, look = 0, up = 0, mood = 'calm', claw = 0, a = 0, children}) => {
  const st = (i: number) => Math.sin(t * 17 + i * 1.7) * 7 * go;
  return (
    <g transform={`translate(${x} ${y - up}) rotate(${a}) scale(${s})`} stroke="#7d2415" strokeWidth={3.4} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={up / s + 1} rx={52} ry={6} fill="#5a3a20" opacity={0.25} stroke="none" />
      {[-1, 1].map((d) =>
        [0, 1, 2].map((i) => <path key={d + '' + i} d={`M${d * 30} ${-20 + i * 4}Q${d * (52 + i * 2)} ${-30 + i * 6} ${d * (60 - i * 7) + st(i * d)} ${-1}`} fill="none" stroke="#c9472e" strokeWidth={6} />),
      )}
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 44} ${-34}) rotate(${d * (-10 - claw * 46) + sn(t, 1.3, d * 0.2) * 6})`}>
          <path d={`M${-d * 10} 8Q${d * 6} 4 ${d * 12} -12`} fill="none" stroke="#c9472e" strokeWidth={8} />
          <path d={`M${d * 6} -12Q${d * -4} -40 ${d * 18} -46L${d * 16} -30L${d * 30} -42Q${d * 40} -20 ${d * 18} -8Z`} fill="url(#qCrab)" />
        </g>
      ))}
      <path d="M-42 -20Q-42 -50 0 -50Q42 -50 42 -20Q42 -4 0 -4Q-42 -4 -42 -20Z" fill="url(#qCrab)" />
      <path d="M-26 -42Q-10 -47 6 -46" stroke="#fff" strokeWidth={5} opacity={0.55} fill="none" />
      {[-13, 13].map((q) => (
        <g key={q}>
          <path d={`M${q} -46V-60`} strokeWidth={5} />
          <circle cx={q} cy={-68} r={mood === 'wow' ? 13 : 11} fill="#fff" />
          {blink(t, 2.2 + s) > 0.7 || mood === 'joy' ? <path d={`M${q - 6} -67q6 -6 12 0`} fill="none" strokeWidth={3.6} /> : <circle cx={q + look * 4} cy={-67} r={5} fill="#2a1410" stroke="none" />}
        </g>
      ))}
      <path d={mood === 'wow' ? 'M-5 -24a5 6 0 1 0 10 0a5 6 0 1 0 -10 0' : 'M-9 -26Q0 -18 9 -26'} fill={mood === 'wow' ? '#7d2415' : 'none'} strokeWidth={3.4} />
      {children}
    </g>
  );
};
/** two fishermen, far away; turn = -1 looks at the water, 1 at the house */
export const Boat: React.FC<{t: number; x: number; y: number; s?: number; turn: number; crab?: boolean}> = ({t, x, y, s = 1, turn, crab}) => (
  <g transform={`translate(${x} ${y + sn(t, 3.2) * 5}) rotate(${sn(t, 4.1) * 1.6}) scale(${s})`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" strokeLinecap="round">
    {[-70, 40].map((q, i) => (
      <g key={q} transform={`translate(${q} -34)`}>
        <path d="M-26 0Q-28 -56 0 -58Q28 -56 26 0Z" fill={i ? '#fff' : '#f0b04a'} />
        <circle cy={-78} r={21} fill="#b9764a" />
        {[-7, 7].map((d) => (
          <circle key={d} cx={d + turn * 9} cy={-78} r={turn > 0.3 ? 3.4 : 2.6} fill="#2a1410" stroke="none" />
        ))}
        <path d={turn > 0.3 ? 'M4 -67a4 4 0 1 0 8 0a4 4 0 1 0 -8 0' : 'M-12 -68q4 3 8 0'} fill={turn > 0.3 ? '#6b1c26' : 'none'} strokeWidth={2.4} />
        <path d="M-40 -90Q-22 -96 -17 -98Q-12 -116 0 -116Q12 -116 17 -98Q22 -96 40 -90Q0 -80 -40 -90Z" fill="url(#qStraw)" />
        {!i && <path d="M-10 -34L-120 -120V-10" fill="none" strokeWidth={3} />}
      </g>
    ))}
    {crab && <Crab t={t} x={130} y={-40} s={0.72} look={turn} mood={turn > 0.3 ? 'wow' : 'calm'} />}
    <path d="M-190 -52Q-120 -30 0 -30Q120 -30 200 -58Q176 14 110 22H-108Q-170 14 -190 -52Z" fill="#fff" />
    <path d="M-184 -30Q-120 -10 0 -10Q120 -10 190 -34L176 -8Q120 8 0 8Q-120 8 -172 -8Z" fill="#2f9fc4" stroke="none" />
    <path d="M-220 24q30 -10 60 0t60 0t60 0t60 0t60 0t60 0t60 0" stroke="#fff" strokeWidth={5} fill="none" opacity={0.9} />
  </g>
);
/** a hut with a door of one colour; open = 0..1 shows the six doors behind it */
export const Hut: React.FC<{x: number; y: number; s?: number; id: Who; open: number; t: number; lit?: number; six?: number}> = ({x, y, s = 1, id, open, t, lit = 0, six = 1}) => {
  const rest = ALL.filter((w) => w !== id),
    w = 1 - open * 0.92;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3.6} strokeLinejoin="round">
      <ellipse cx={10} cy={2} rx={132} ry={12} fill="#7a5a40" opacity={0.3} stroke="none" />
      {lit > 0 && <ellipse cy={-190} rx={230} ry={300} fill="url(#qHalo)" opacity={lit} stroke="none" />}
      <rect x={-114} y={-330} width={228} height={330} fill="#fffaf0" />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${-114 + i * 28.5} -330V0`} stroke={COL[id]} strokeWidth={i % 2 ? 0 : 12} opacity={0.38} />
      ))}
      <path d="M-134 -322L0 -432L134 -322L118 -306L0 -400L-118 -306Z" fill={COL[id]} />
      <rect x={-84} y={-272} width={168} height={272} fill="#fff6dc" />
      {open > 0.02 && (
        <g>
          {rest.map((r, i) => {
            const q = popIn(open * six, 0.45 + i * 0.07, 0.25);
            return q <= 0 ? null : (
              <g key={r} transform={`translate(${-52 + (i % 3) * 52} ${-140 + Math.floor(i / 3) * 128}) scale(${q})`}>
                <rect x={-22} y={-104} width={44} height={104} rx={5} fill={COL[r]} strokeWidth={2.8} />
                <rect x={-14} y={-94} width={28} height={36} rx={3} fill="#fff" opacity={0.35} stroke="none" />
                <circle cx={14} cy={-46} r={3.4} fill="#ffe08a" strokeWidth={1.6} />
              </g>
            );
          })}
        </g>
      )}
      <g transform={`translate(-84 0) scale(${w} 1) skewY(${open * 10})`}>
        <rect y={-272} width={168} height={272} rx={4} fill={COL[id]} />
        <rect x={20} y={-248} width={128} height={96} rx={6} fill="#fff" opacity={0.32} stroke="none" />
        <rect x={20} y={-134} width={128} height={110} rx={6} fill="#fff" opacity={0.18} stroke="none" />
        <circle cx={146} cy={-128} r={8} fill="#ffe08a" />
      </g>
    </g>
  );
};
export const Label: React.FC<{x: number; y: number; s?: number; c?: string; bg?: string; p?: number; children: string}> = ({x, y, s = 40, c = NAVY, bg = '#fffdf6', p = 1, children}) => {
  const w = [...children].reduce((n, q) => n + (/[ .:!il]/.test(q) ? 0.34 : 0.68), 0) * s + s * 1.2;
  return p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.7} rx={s * 0.42} fill={bg} stroke={INK} strokeWidth={3.4} />
      <Txt x={0} y={s * 0.36} s={s} c={c}>
        {children}
      </Txt>
    </g>
  );
};
