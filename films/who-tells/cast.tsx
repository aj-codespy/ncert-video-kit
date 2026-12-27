// The cast, props and camera of this film. People and places are painted (pictures.json); the vase, the cat and every thing that has to act is drawn here.
import React, {useId} from 'react';
import {Layer, Pic, Place, back, blink, cl, ei, eio, eo, fly, fontFamily, mix, pr, rnd, sn, type P, type View} from '@kit';

export const INK = '#2b1d22',
  NAVY = '#1d2b4f',
  RED = '#e8463f',
  GOLD = '#f2b632',
  CREAM = '#fffaf0',
  LILAC = '#cfc0ec';
export const popIn = (t: number, a: number, d = 0.38) => (t < a ? 0 : pr(t, a, a + d, back));
/** in at a, out again at b */
export const inOut = (t: number, a: number, b: number, d = 0.35) => popIn(t, a, d) * (1 - pr(t, b - 0.22, b, ei));
export const useUid = (p: string) => p + useId().replace(/\W/g, '_');
/** text without the outline of the group it stands in */
export const Tx: React.FC<{x: number; y: number; s: number; c?: string; o?: number; children: any}> = ({x, y, s, c = INK, o = 1, children}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke="none" opacity={o}>
    {children}
  </text>
);

/* ---- camera and cuts ---- */
/** a camera path that stays inside the painting, so that things standing on it never slide */
export const cam = (t: number, stops: [number, number, number, number][], drift = 1): View => {
  const f = fly(t, stops, drift),
    z = Math.max(1.03, f.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(f.cx - 960, -X, X), cy: 540 + cl(f.cy - 540, -Y, Y), r: 0};
};
/** a shake that keeps to the painting */
export const jolt = (v: View, t: number, a: number, size = 14, d = 0.5): View => {
  if (t < a || t > a + d) return v;
  const k = (1 - (t - a) / d) ** 2 * size,
    X = 1050 - 960 / v.z,
    Y = 588 - 540 / v.z;
  return {...v, cx: 960 + cl(v.cx - 960 + Math.sin(t * 91) * k, -X, X), cy: 540 + cl(v.cy - 540 + Math.cos(t * 77) * k, -Y, Y)};
};
export const World: React.FC<{id: string; v: View; flip?: boolean; pin?: any; children?: any}> = ({id, v, flip, pin, children}) => (
  <g>
    {flip ? (
      <g transform="translate(1920 0) scale(-1 1)">
        <Place id={id} v={{...v, cx: 1920 - v.cx}} d={1} />
      </g>
    ) : (
      <Place id={id} v={v} d={1}>
        {pin}
      </Place>
    )}
    <Layer v={v}>{children}</Layer>
  </g>
);
export type Shot = {a: number; k?: 'cut' | 'iris' | 'slide' | 'up' | 'down' | 'dis'; x?: number; y?: number; c?: string; f: () => any};
/** the shots of one scene, each from its own moment on */
export const Shots: React.FC<{t: number; list: Shot[]}> = ({t, list}) => {
  const id = useUid('sh');
  return (
    <g>
      {list.map((s, i) => {
        const n = list[i + 1],
          D = 0.44;
        if ((i && t < s.a) || (n && t >= n.a + (n.k && n.k !== 'cut' ? D : 0))) return null;
        const p = !i || !s.k || s.k === 'cut' ? 1 : pr(t, s.a, s.a + D, s.k === 'iris' ? ei : eio),
          q = !n || !n.k || n.k === 'cut' || n.k === 'iris' || n.k === 'dis' ? 0 : pr(t, n.a, n.a + D, eio),
          dx = s.k === 'slide' ? (1 - p) * 1930 : 0,
          dy = s.k === 'up' ? (1 - p) * 1090 : s.k === 'down' ? (p - 1) * 1090 : 0,
          ox = n?.k === 'slide' ? -q * 1930 : 0,
          oy = n?.k === 'up' ? -q * 1090 : n?.k === 'down' ? q * 1090 : 0,
          cid = `${id}_${i}`;
        const iris = s.k === 'iris' && p < 1;
        return (
          <g key={i}>
            <clipPath id={cid}>{iris ? <circle cx={s.x ?? 960} cy={s.y ?? 540} r={p * 1900} /> : <rect x={-4} y={-4} width={1928} height={1088} />}</clipPath>
            <g transform={dx || dy || ox || oy ? `translate(${dx + ox} ${dy + oy})` : undefined} opacity={s.k === 'dis' ? p : 1}>
              <g clipPath={`url(#${cid})`}>{s.f()}</g>
            </g>
            {iris && <circle cx={s.x ?? 960} cy={s.y ?? 540} r={p * 1900} fill="none" stroke={s.c ?? '#fff'} strokeWidth={34 * (1 - p) + 6} />}
          </g>
        );
      })}
    </g>
  );
};
/** only what is above the line y: for people who stand behind a table */
export const Above: React.FC<{y: number; children: any}> = ({y, children}) => {
  const id = useUid('ab');
  return (
    <g>
      <clipPath id={id}>
        <rect x={-900} y={y - 3000} width={3800} height={3000} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};

/* ---- people: painted bodies, drawn faces ---- */
export type Feel = 'calm' | 'happy' | 'laugh' | 'shock' | 'worry' | 'sly' | 'stern' | 'proud' | 'think' | 'sour';
type Pose = {e: [number, number, number]; m: P; d: number; tilt?: number; fx: number; who: 'mira' | 'rohan' | 'papa' | 'aunt'; mw?: number; low?: number};
/** e = between the eyes and half their distance, m = the mouth, d = which way the head is turned, fx = where the feet are; all in the picture's own pixels */
export const POSE = {
  write: {e: [230, 172, 27], m: [234, 214], d: 1, fx: 205, who: 'mira'},
  peer: {e: [482, 178, 26], m: [464, 220], d: 1, tilt: 19, fx: 255, who: 'mira'},
  tear: {e: [200, 170, 34], m: [200, 216], d: 0, fx: 200, who: 'mira'},
  read: {e: [350, 172, 27], m: [346, 214], d: -1, fx: 385, who: 'mira'},
  swear: {e: [270, 166, 33], m: [270, 215], d: 0, fx: 235, who: 'rohan'},
  swing: {e: [246, 164, 30], m: [250, 213], d: 1, fx: 285, who: 'rohan'},
  point: {e: [516, 164, 31], m: [514, 213], d: -1, fx: 490, who: 'rohan'},
  stern: {e: [313, 128, 31], m: [313, 205], d: 0, fx: 320, who: 'papa', mw: 0.8},
  push: {e: [326, 130, 28], m: [324, 204], d: -1, fx: 450, who: 'papa', mw: 0.75},
  sit: {e: [276, 150, 25], m: [286, 207], d: 1, fx: 600, who: 'papa', mw: 0.75, low: 1},
  laugh: {e: [180, 134, 28], m: [184, 188], d: 1, fx: 215, who: 'aunt'},
  present: {e: [414, 134, 29], m: [408, 188], d: -1, fx: 400, who: 'aunt'},
} satisfies Record<string, Pose>;
export type Who = keyof typeof POSE;
const HAIR = {mira: '#1f1a1d', rohan: '#1f1a1d', papa: '#26211f', aunt: '#6d6669'};
const LIPS = {mira: '#a8453c', rohan: '#8a3b30', papa: '#8a3b30', aunt: '#b02a4c'};
const Mug: React.FC<{t: number; p: Pose; mood: Feel; lx: number; ly: number; shut: number; talk: number; seed: number; red: number}> = ({t, p, mood, lx, ly, shut, talk, seed, red}) => {
  const {who, d} = p,
    g = p.e[2],
    sh = mood === 'shock',
    la = mood === 'laugh',
    pd = mood === 'proud',
    sl = mood === 'sly',
    st = mood === 'stern',
    wo = mood === 'worry',
    so = mood === 'sour',
    th = mood === 'think',
    big = who === 'rohan' ? 1.08 : 1,
    er = 12.5 * big,
    ey = (who === 'papa' || who === 'aunt' ? 14.5 : 16.5) * big * (sh ? 1.22 : 1),
    lid = la || pd ? 1 : Math.max(shut, blink(t, seed)),
    half = sl ? 0.42 : st || so ? 0.26 : 0,
    hair = HAIR[who],
    lips = LIPS[who],
    up = p.low ? 3 : 0;
  const uid = useUid('mg');
  const bh = -(sh ? 15 : wo ? 9 : st ? 1 : sl ? 4 : 7) + up * 1.4,
    ba = sh ? 0 : wo ? 17 : st ? -17 : sl ? -9 : so ? 8 : 0;
  const mw = (p.mw || 1) * 1,
    W = 40 * mw;
  const open = Math.max(0, talk) * (0.5 + 0.5 * Math.abs(Math.sin(t * 11 + Math.sin(t * 5) * 2)));
  const [mx, my] = [p.m[0] - p.e[0], p.m[1] - p.e[1]];
  return (
    <g transform={`translate(${p.e[0]} ${p.e[1]}) rotate(${p.tilt || 0})`}>
      {red > 0 && <ellipse cx={d * 3} cy={16} rx={56} ry={62} fill="#e8463f" opacity={0.42 * red} />}
      {(who === 'mira' || who === 'rohan') && [-1, 1].map((k) => <ellipse key={k} cx={k * (g + 12) * (k === d ? 0.85 : 1)} cy={27} rx={10} ry={6} fill="#f0584a" opacity={0.28} />)}
      {[-1, 1].map((k) => {
        const far = d && k === d ? 0.88 : 1,
          x = k * g * (d && k === d ? 0.92 : 1);
        return (
          <g key={k} transform={`translate(${x} 0)`}>
            {lid > 0.86 ? (
              <path d={la ? `M${-er} 5Q0 ${-ey * 0.9} ${er} 5` : `M${-er} -1Q0 ${ey * 0.62} ${er} -1`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
            ) : (
              <g transform={`scale(${far} 1)`}>
                <clipPath id={uid + (k + 1)}>
                  <path d={`M${-er} ${mix(0, ey * 0.5, lid)}Q${-er} ${mix(-ey, ey * 0.3, Math.max(lid, half * 0.9))} 0 ${mix(-ey, ey * 0.3, Math.max(lid, half * 0.9))}Q${er} ${mix(-ey, ey * 0.3, Math.max(lid, half * 0.9))} ${er} ${mix(0, ey * 0.5, lid)}Q${er} ${ey} 0 ${ey}Q${-er} ${ey} ${-er} ${mix(0, ey * 0.5, lid)}Z`} />
                </clipPath>
                <g clipPath={`url(#${uid + (k + 1)})`}>
                  <rect x={-20} y={-26} width={40} height={52} fill="#fff" />
                  <circle cx={lx * 5} cy={ly * 6} r={sh ? 6 : 8.6} fill="#3a2119" />
                  <circle cx={lx * 5 + 3} cy={ly * 6 - 3.4} r={2.8} fill="#fff" />
                </g>
                <path d={`M${-er} ${mix(0, ey * 0.5, lid)}Q${-er} ${mix(-ey, ey * 0.3, Math.max(lid, half * 0.9))} 0 ${mix(-ey, ey * 0.3, Math.max(lid, half * 0.9))}Q${er} ${mix(-ey, ey * 0.3, Math.max(lid, half * 0.9))} ${er} ${mix(0, ey * 0.5, lid)}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
                <path d={`M${-er * 0.8} ${ey * 0.7}Q0 ${ey * 1.12} ${er * 0.8} ${ey * 0.7}`} fill="none" stroke={INK} strokeWidth={2} opacity={0.6} />
              </g>
            )}
            {(who === 'mira' || who === 'aunt') && <path d={`M${k * er * 0.9} ${lid > 0.86 ? 0 : -ey * 0.45}l${k * 7} ${-5}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />}
            <path
              d={who === 'papa' ? 'M-15 3Q0 -7 15 2' : who === 'aunt' ? 'M-13 2Q1 -8 14 3' : 'M-13 2Q0 -6 13 2'}
              transform={`translate(0 ${-ey - 3 + bh + (th && k === 1 ? -8 : 0)}) rotate(${-ba * k}) scale(${far} ${p.low ? 0.8 : 1})`}
              stroke={hair}
              strokeWidth={who === 'papa' ? 9 : who === 'rohan' ? 7.5 : 5.5}
              fill="none"
              strokeLinecap="round"
            />
          </g>
        );
      })}
      <path d={d < 0 ? 'M-4 14q-9 10 1 13' : d > 0 ? 'M4 14q9 10 -1 13' : 'M-6 25q6 5 12 0'} stroke="#a8623c" strokeWidth={3.6} fill="none" strokeLinecap="round" />
      <g transform={`translate(${mx} ${my})`}>
        {open > 0.12 && !la ? (
          <path d={`M${-W * 0.36} -4Q0 -8 ${W * 0.36} -4Q${W * 0.3} ${4 + open * 17} 0 ${5 + open * 18}Q${-W * 0.3} ${4 + open * 17} ${-W * 0.36} -4Z`} fill="#6b1d2c" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        ) : la ? (
          <g>
            <path d={`M${-W * 0.62} -9Q0 -4 ${W * 0.62} -9Q${W * 0.5} 22 0 23Q${-W * 0.5} 22 ${-W * 0.62} -9Z`} fill="#6b1d2c" stroke={INK} strokeWidth={3.4} strokeLinejoin="round" />
            <path d={`M${-W * 0.52} -6Q0 -1 ${W * 0.52} -6L${W * 0.44} 2Q0 6 ${-W * 0.44} 2Z`} fill="#fff" />
            <ellipse cy={17} rx={W * 0.26} ry={5} fill="#ef7b78" />
          </g>
        ) : sh ? (
          <ellipse cy={3} rx={8 * mw + 1} ry={11 * mw + 1} fill="#6b1d2c" stroke={INK} strokeWidth={3} />
        ) : wo ? (
          <path d={`M${-W * 0.42} 4q${W * 0.14} -9 ${W * 0.28} 0t${W * 0.28} 0t${W * 0.28} 0`} stroke={lips} strokeWidth={4.6} fill="none" strokeLinecap="round" />
        ) : st || so ? (
          <path d={`M${-W * 0.36} ${so ? 5 : 2}Q0 ${so ? -6 : -1} ${W * 0.36} ${so ? 5 : 2}`} stroke={lips} strokeWidth={4.8} fill="none" strokeLinecap="round" />
        ) : th ? (
          <path d={`M${-W * 0.22} 2Q0 -3 ${W * 0.26} 1`} stroke={lips} strokeWidth={4.8} fill="none" strokeLinecap="round" />
        ) : (
          <path
            d={sl ? `M${-W * 0.4} 1Q${W * 0.1} 10 ${W * 0.46} -7` : `M${-W * (mood === 'happy' || pd ? 0.5 : 0.36)} -3Q0 ${mood === 'happy' || pd ? 14 : 8} ${W * (mood === 'happy' || pd ? 0.5 : 0.36)} -3`}
            stroke={lips}
            strokeWidth={4.8}
            fill="none"
            strokeLinecap="round"
          />
        )}
      </g>
    </g>
  );
};
const SIZE: Record<Who, P> = {write: [574, 1320], peer: [684, 1192], tear: [400, 1265], read: [782, 1321], swear: [466, 1199], swing: [527, 1149], point: [715, 1158], stern: [661, 1334], push: [842, 1206], sit: [831, 1175], laugh: [583, 1298], present: [714, 1299]};
export type ManProps = {t: number; id: Who; x: number; y: number; k?: number; mood?: Feel; lx?: number; ly?: number; shut?: number; talk?: number; flip?: boolean; a?: number; hop?: number; sq?: number; o?: number; seed?: number; sh?: number; red?: number; children?: any};
/** x, y = the ground between the feet; k = size (0.56 is the usual one). children are drawn in the picture's own pixels, in front */
export const Man: React.FC<ManProps & {behind?: any}> = ({t, id, x, y, k = 0.56, mood = 'calm', lx = 0, ly = 0, shut = 0, talk = 0, flip, a = 0, hop = 0, sq = 0, o = 1, seed = 0.5, sh = 0.2, red = 0, children, behind}) => {
  if (o <= 0) return null;
  const p = POSE[id] as Pose,
    [W, H] = SIZE[id],
    q = 1 + sn(t, 2.8, seed) * 0.0035;
  return (
    <g opacity={cl(o)}>
      {sh > 0 && <ellipse cx={x} cy={y - 3} rx={k * 250 * (1 - cl(hop / 500) * 0.5)} ry={k * 30} fill="#5a4580" opacity={sh * (1 - cl(hop / 400))} />}
      <g transform={`translate(${x} ${y - hop}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.1)} ${k * q * (1 - sq * 0.12)}) translate(${-p.fx} ${-H + 6})`}>
        {behind}
        <Pic id={id} x={0} y={0} w={W} />
        <Mug t={t} p={p} mood={mood} lx={flip ? -lx : lx} ly={ly} shut={shut} talk={talk} seed={seed} red={red} />
        {children}
      </g>
    </g>
  );
};
/** where a pixel of somebody's picture lands */
export const spot = (id: Who, x: number, y: number, k: number, nx: number, ny: number, flip = false): P => [x + (flip ? -1 : 1) * (nx - POSE[id].fx) * k, y - (SIZE[id][1] - 6 - ny) * k];

/* ---- the vase ---- */
const BODY = 'M-58 -24C-98 -46 -124 -96 -117 -146C-110 -200 -76 -222 -46 -240C-34 -250 -34 -276 -40 -292L40 -292C34 -276 34 -250 46 -240C76 -222 110 -200 117 -146C124 -96 98 -46 58 -24Z';
const zig = (y: number, a: number, n: number) => 'M-140 ' + y + [...Array(n)].map((_, i) => `L${-140 + ((i + 1) * 280) / n} ${y + (i % 2 ? 0 : -a)}`).join('');
export type VFace = {wake?: number; lx?: number; ly?: number; shut?: number; smile?: number; talk?: number; brow?: number};
/** the whole vase, standing on 0,0 and 325 high */
const VaseArt: React.FC<VFace & {t: number; uid: string}> = ({t, uid, wake = 0, lx = 0, ly = 0, shut = 0, smile = 0.5, talk = 0, brow = 0}) => {
  const op = talk * (0.45 + 0.55 * Math.abs(Math.sin(t * 10.5 + Math.sin(t * 4.3) * 2))),
    dip = 9 + smile * 17;
  const curve = (q: number, k: number): P => [mix(-50, 50, q), -106 + 4 * q * (1 - q) * k];
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id={uid + 'o'} x1="0" x2="1">
          <stop offset="0" stopColor="#ffb452" />
          <stop offset=".45" stopColor="#ff8a2a" />
          <stop offset="1" stopColor="#d9541c" />
        </linearGradient>
        <linearGradient id={uid + 'g'} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff0a0" />
          <stop offset=".5" stopColor="#f2b632" />
          <stop offset="1" stopColor="#b56f12" />
        </linearGradient>
        <clipPath id={uid + 'b'}>
          <path d={BODY} />
        </clipPath>
      </defs>
      {/* ears */}
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(${d} 1)`} fill="none">
          {[[INK, 23], [`url(#${uid}g)`, 14]].map(([c, w], i) => (
            <path key={i} d="M66 -232C96 -286 156 -278 154 -234C152 -196 110 -204 116 -230C120 -246 138 -242 136 -230M112 -168C146 -170 160 -200 154 -232" stroke={c as string} strokeWidth={w} />
          ))}
          <path d="M80 -246C100 -268 130 -270 142 -250" stroke="#fffbe0" strokeWidth={4} opacity={0.8} />
        </g>
      ))}
      {/* paws */}
      {[-62, -21, 21, 62].map((x, i) => (
        <g key={x} transform={`translate(${x} 0) scale(${i % 3 ? 0.86 : 1})`}>
          <path d="M-15 -34Q-20 -10 -24 -6Q-27 2 -17 2H19Q28 1 24 -8Q18 -14 15 -34Z" fill={`url(#${uid}g)`} stroke={INK} strokeWidth={5} />
          <path d="M-9 1V-8M3 1V-9M13 1V-7" stroke={INK} strokeWidth={3} />
        </g>
      ))}
      <path d={BODY} fill={`url(#${uid}o)`} stroke={INK} strokeWidth={6} />
      <g clipPath={`url(#${uid}b)`}>
        <rect x={-140} y={-62} width={280} height={14} fill="#f56aa6" />
        <path d={zig(-66, 24, 14)} fill="none" stroke="#12a3a0" strokeWidth={12} />
        <path d={zig(-32, 15, 18)} fill="none" stroke="#7b3fb5" strokeWidth={10} />
        <path d={zig(-212, 20, 16)} fill="none" stroke="#7b3fb5" strokeWidth={9} />
        <rect x={-60} y={-262} width={120} height={9} fill="#12a3a0" />
        <rect x={-60} y={-280} width={120} height={8} fill="#c8e04a" />
        {[-104, -84, 84, 104].map((x, i) => (
          <circle key={x} cx={x} cy={-118 - (i % 3 ? 0 : 26)} r={7} fill="#c8e04a" stroke={INK} strokeWidth={2.4} />
        ))}
        <path d="M-84 -196C-112 -160 -110 -96 -78 -56" stroke="#fff" strokeWidth={12} fill="none" opacity={0.5} />
        <path d="M150 -240C96 -200 118 -70 50 -20L150 0Z" fill="#8a2a10" opacity={0.18} />
      </g>
      {/* frill */}
      <g stroke={INK} strokeWidth={5}>
        <path d="M-40 -290Q-74 -296 -70 -314Q-62 -330 -46 -320Q-40 -338 -22 -326Q-12 -342 4 -328Q18 -342 28 -326Q44 -336 50 -320Q68 -328 70 -312Q72 -296 40 -290Q0 -280 -40 -290Z" fill="#ff7fb4" />
        <path d="M-44 -304Q-30 -296 -22 -304Q-10 -294 2 -304Q14 -294 24 -304Q34 -296 46 -304" fill="none" stroke="#c43a78" strokeWidth={4} />
      </g>
      {/* the garland: a mouth, for those who look twice */}
      {op > 0.08 && (
        <path d={`M-50 -106Q0 ${-106 + dip * 2} 50 -106Q0 ${-106 + dip * 2 + op * 46} -50 -106Z`} fill="#6b1235" stroke={INK} strokeWidth={4} />
      )}
      {[0, 1].map((low) =>
        low && op <= 0.08 ? null : (
          <g key={low}>
            <path d={`M-50 -106Q0 ${-106 + dip * 2 + low * op * 46} 50 -106`} stroke="#2f8a3e" strokeWidth={5.5} fill="none" />
            {[0, 0.2, 0.4, 0.6, 0.8, 1].map((q, i) => {
              const [x, y] = curve(q, dip + (low * op * 46) / 2);
              if (low && i % 5 !== 2) return null;
              return (
                <g key={q} transform={`translate(${x} ${y}) scale(${0.95 + 0.1 * (i % 2)})`}>
                  {i % 2 ? (
                    <path d="M-11 -1Q0 -12 11 1Q0 9 -11 -1Z" fill="#62bb46" stroke={INK} strokeWidth={2.4} />
                  ) : (
                    <g>
                      {[0, 1, 2, 3, 4].map((j) => (
                        <circle key={j} cx={Math.cos(j * 1.257) * 6} cy={Math.sin(j * 1.257) * 6} r={5.4} fill="#ff5a8e" stroke={INK} strokeWidth={1.8} />
                      ))}
                      <circle r={3.6} fill="#ffe27a" />
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        ),
      )}
      {/* two daisies, at the height of eyes */}
      {[-1, 1].map((d) => {
        const c = 17 + 6 * wake,
          lid = Math.max(shut, wake > 0.5 ? blink(t, 2.2) : 0);
        return (
          <g key={d} transform={`translate(${d * 47} -160)`}>
            {[...Array(11)].map((_, i) => (
              <ellipse key={i} cx={0} cy={-27 - 2 * wake} rx={10.4} ry={15} fill={i % 2 ? '#2f6fe0' : '#4b8df5'} stroke="#14306e" strokeWidth={3} transform={`rotate(${i * 32.7 + d * 6 - brow * d * 10})`} />
            ))}
            <circle r={c} fill={wake > 0.5 ? '#fff' : '#fff2b8'} stroke="#14306e" strokeWidth={4} />
            {lid < 0.75 && <circle cx={lx * 8 * wake} cy={ly * 8 * wake} r={6.5 + 4.5 * wake} fill="#14204e" />}
            {wake > 0.5 && lid < 0.75 && <circle cx={lx * 8 + 4} cy={ly * 8 - 4} r={3.4} fill="#fff" />}
            {lid > 0.05 && (
              <g>
                <path d={`M${-c} 0A${c} ${c} 0 0 1 ${c} 0Q0 ${mix(-c * 1.2, c * 1.5, lid)} ${-c} 0Z`} fill="#2f6fe0" stroke="#14306e" strokeWidth={4} />
              </g>
            )}
            {wake > 0.5 && brow !== 0 && <path d={`M${-20} ${-50}Q0 ${-60} 20 -50`} transform={`rotate(${brow * d * 16})`} stroke={INK} strokeWidth={7} fill="none" />}
          </g>
        );
      })}
    </g>
  );
};
/* where it broke: always along the same lines */
const CUT = {
  row1: [[-74, -252], [-68, -256], [-56, -244], [-24, -258], [0, -246], [30, -262], [60, -246], [68, -254], [74, -250]] as P[],
  row2: [[-128, -108], [-94, -118], [-60, -124], [-28, -112], [-4, -124], [30, -112], [64, -124], [94, -116], [128, -110]] as P[],
};
const pts = (a: P[]) => a.map((p) => p.join(',')).join(' ');
const LV: P[] = [[-68, -256], [-102, -216], [-92, -180], [-102, -146], [-94, -118]],
  RV: P[] = [[68, -254], [100, -210], [92, -176], [102, -148], [94, -116]],
  MV: P[] = [[0, -246], [7, -212], [-5, -176], [6, -146], [-4, -124]],
  BV: P[] = [[-4, -124], [10, -92], [-10, -58], [6, -30], [-2, 40]];
const PART: {poly: P[]; c: P}[] = [
  {poly: [[-74, -400], [74, -400], ...[...CUT.row1].reverse()], c: [0, -290]},
  {poly: [[-128, 40], [-128, -108], ...CUT.row2.slice(1, 5), ...BV.slice(1)], c: [-52, -58]},
  {poly: [[128, 40], [128, -110], ...[...CUT.row2.slice(4, 8)].reverse(), ...BV.slice(1)], c: [52, -58]},
  {poly: [[-220, -400], [-74, -400], [-74, -250], ...LV, [-220, -108]], c: [-124, -210]},
  {poly: [[220, -400], [74, -400], [74, -250], ...RV, [220, -110]], c: [124, -210]},
  {poly: [...CUT.row1.slice(1, 5), ...MV.slice(1), ...[...CUT.row2.slice(1, 4)].reverse(), ...[...LV].slice(1, 4).reverse()], c: [-47, -168]},
  {poly: [...CUT.row1.slice(4, 8), ...RV.slice(1), ...[...CUT.row2.slice(5, 7)].reverse(), ...[...MV].slice(1).reverse()], c: [47, -168]},
];
const SEAMS = [CUT.row1, CUT.row2, LV, RV, MV, BV].map((a) => 'M' + a.map((p) => p.join(' ')).join('L')).join('');
type Lay = [number, number, number][]; // where the middle of each piece lies, and how it is turned
export const TRAY: Lay = [[4, -104, 10], [-104, -48, -26], [106, -46, 24], [-172, -26, -78], [174, -24, 82], [-46, -58, -9], [48, -54, 13]];
export const FLOOR: Lay = [[150, -36, 78], [-150, -40, -40], [70, -44, 22], [-228, -20, -96], [238, -18, 100], [-62, -52, -18], [4, -46, 30]];
export type VaseProps = VFace & {t: number; x: number; y: number; s?: number; a?: number; lay?: Lay; p?: number; seams?: boolean; o?: number; jump?: (i: number) => [number, number, number]; flip?: boolean};
/** p = how far it has fallen apart into `lay` (0 = whole). Turns about its feet */
export const Vase: React.FC<VaseProps> = ({t, x, y, s = 1, a = 0, lay = TRAY, p = 0, seams, o = 1, jump, flip, ...face}) => {
  const uid = useUid('va');
  if (o <= 0) return null;
  const whole = p <= 0 && !jump;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      {whole ? (
        <g>
          <VaseArt t={t} uid={uid} {...face} />
          {seams && (
            <g>
              <clipPath id={uid + 's'}>
                <path d={BODY} />
              </clipPath>
              <g clipPath={`url(#${uid}s)`} fill="none" strokeLinejoin="round">
                <path d={SEAMS} stroke="#7a3410" strokeWidth={6} />
                <path d={SEAMS} stroke="#fff0b0" strokeWidth={3} />
              </g>
            </g>
          )}
        </g>
      ) : (
        PART.map((q, i) => {
          const [lx, ly, la] = lay[i],
            j = jump ? jump(i) : [0, 0, 0],
            X = mix(q.c[0], lx, p) + j[0],
            Y = mix(q.c[1], ly, p) + j[1];
          return (
            <g key={i} transform={`translate(${X} ${Y}) rotate(${la * p + j[2]}) translate(${-q.c[0]} ${-q.c[1]})`}>
              <clipPath id={`${uid}p${i}`}>
                <polygon points={pts(q.poly)} />
              </clipPath>
              <g clipPath={`url(#${uid}p${i})`}>
                <VaseArt t={t} uid={`${uid}${i}`} {...face} />
              </g>
              <clipPath id={`${uid}q${i}`}>
                <path d={BODY} />
              </clipPath>
              <g clipPath={`url(#${uid}q${i})`}>
                <polygon points={pts(q.poly)} fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
                <polygon points={pts(q.poly)} fill="none" stroke="#fff3df" strokeWidth={3.4} strokeLinejoin="round" />
              </g>
            </g>
          );
        })
      )}
    </g>
  );
};
/** the tray with the pieces: it listens in every real scene */
export const TrayV: React.FC<VFace & {t: number; x: number; y: number; s?: number; p?: number; jump?: VaseProps['jump']; seams?: boolean}> = ({t, x, y, s = 1, p = 1, jump, ...f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={14} rx={268} ry={40} fill="#5a4580" opacity={0.2} />
    <g stroke={INK} strokeWidth={5}>
      <ellipse cy={4} rx={258} ry={38} fill="#aeb9c8" />
      <ellipse cy={-3} rx={258} ry={36} fill="#eef3f8" />
      <ellipse cy={-3} rx={222} ry={26} fill="#cfd9e6" strokeWidth={2.5} />
    </g>
    <path d="M-190 -8Q-120 -26 -20 -26" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
    <Vase t={t} x={0} y={2} s={1} p={p} jump={jump} {...f} />
  </g>
);

/* ---- the cat, very sure of himself ---- */
const GIN = '#f09a45',
  GIN2 = '#d5762a',
  FUR = '#fffaf2';
export type CatMood = 'smug' | 'wow' | 'sleep' | 'proud' | 'hunt' | 'sour';
export const CatHead: React.FC<{t: number; mood?: CatMood; lx?: number; ly?: number; paint?: boolean; bite?: boolean; back?: boolean; seed?: number}> = ({t, mood = 'smug', lx = 0, ly = 0, paint, bite, back: bk, seed = 1.1}) => {
  const uid = useUid('ch'),
    shut = mood === 'sleep' || mood === 'proud' ? 1 : blink(t, seed),
    lid = mood === 'smug' ? 0.42 : mood === 'sour' ? 0.5 : mood === 'hunt' ? 0.24 : 0,
    tw = Math.max(0, sn(t, 3.7)) ** 8 * 10;
  const H = 'M-58 -34L-56 -84Q-54 -92 -46 -87L-18 -58Q0 -62 18 -58L46 -87Q54 -92 56 -84L58 -34Q78 -4 58 26Q36 50 0 50Q-36 50 -58 26Q-78 -4 -58 -34Z';
  return (
    <g stroke={INK} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
      <path d={H} fill={bk ? GIN : FUR} />
      <clipPath id={uid}>
        <path d={H} />
      </clipPath>
      <g clipPath={`url(#${uid})`} stroke="none">
        {bk ? (
          <path d="M-12 -70L-8 -30M10 -70L8 -30M-34 -60L-26 -30M34 -60L26 -30" stroke={GIN2} strokeWidth={9} fill="none" />
        ) : (
          <g>
            <path d="M-90 -110H90V-20Q50 -30 26 14Q10 -34 0 -36Q-10 -34 -26 14Q-50 -30 -90 -20Z" fill={GIN} />
            <path d="M0 -66V-44M-18 -62L-13 -44M18 -62L13 -44" stroke={GIN2} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M62 -40Q84 0 40 50H90V-60Z" fill={GIN2} opacity={0.3} />
          </g>
        )}
      </g>
      <path d={H} fill="none" />
      {!bk && (
        <g>
          <path d="M-47 -74L-44 -50L-28 -60ZM47 -74L44 -50L28 -60Z" fill="#f6a5a0" strokeWidth={3} />
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${d * 27} -10)`}>
              {shut > 0.8 ? (
                <path d={mood === 'proud' ? 'M-14 3Q0 -10 14 3' : 'M-14 -1Q0 10 14 -1'} fill="none" />
              ) : (
                <g>
                  <ellipse rx={15 * (mood === 'wow' ? 1.16 : 1)} ry={16 * (mood === 'wow' ? 1.2 : 1)} fill="#d6ee6a" strokeWidth={4} />
                  <ellipse cx={lx * 6} cy={ly * 5} rx={mood === 'wow' ? 9 : 5} ry={mood === 'wow' ? 11 : 11} fill="#1a1420" stroke="none" />
                  <circle cx={lx * 6 + 3} cy={ly * 5 - 5} r={3} fill="#fff" stroke="none" />
                  {lid > 0 && <path d={`M-17 -3Q0 ${mix(-20, 8, lid)} 17 -3L17 -20H-17Z`} transform={`rotate(${mood === 'sour' || mood === 'hunt' ? d * -14 : d * 5})`} fill={GIN} strokeWidth={4} />}
                </g>
              )}
            </g>
          ))}
          <path d="M-6 12H6L0 19Z" fill="#ee7f7a" strokeWidth={3} />
          {bite ? null : mood === 'wow' ? (
            <ellipse cy={31} rx={6} ry={8} fill="#6b1235" strokeWidth={3} />
          ) : (
            <path d={mood === 'sour' ? 'M0 20V26M-12 33Q0 22 12 33' : 'M0 20Q-3 32 -15 29M0 20Q3 32 17 26'} fill="none" strokeWidth={4} />
          )}
          <path d={`M-42 14l${-34 + tw} -7M-42 22l${-32 + tw} 6M42 14l${34 - tw} -7M42 22l${32 - tw} 6`} strokeWidth={2.6} fill="none" />
          {paint && <path d="M-50 8L-30 16M-50 20L-32 26M50 8L30 16M50 20L32 26" stroke={RED} strokeWidth={7} />}
        </g>
      )}
    </g>
  );
};
export const Tassel: React.FC<{t: number; x: number; y: number; s?: number; a?: number; face?: 'beast' | 'shy' | 'wow' | null; cord?: number}> = ({t, x, y, s = 1, a = 0, face = null, cord = 40}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M0 0V${cord}`} stroke={INK} strokeWidth={11} />
    <path d={`M0 0V${cord}`} stroke={GOLD} strokeWidth={5} />
    <path d={`M-24 ${cord + 38}Q-34 ${cord + 90} -30 ${cord + 122}L-18 ${cord + 114}L-8 ${cord + 126}L2 ${cord + 114}L13 ${cord + 126}L21 ${cord + 114}L31 ${cord + 121}Q34 ${cord + 90} 24 ${cord + 38}Z`} fill={RED} />
    <path d={`M-12 ${cord + 50}Q-16 ${cord + 84} -15 ${cord + 104}M1 ${cord + 50}V${cord + 104}M13 ${cord + 50}Q17 ${cord + 84} 16 ${cord + 104}`} stroke="#a3241f" fill="none" />
    <circle cy={cord + 14} r={26} fill={RED} />
    <path d={`M-17 ${cord + 4}Q-10 ${cord - 6} 2 ${cord - 5}`} stroke="#ffb0a0" strokeWidth={5} fill="none" />
    <rect x={-25} y={cord + 32} width={50} height={13} rx={6} fill={GOLD} />
    {face && (
      <g transform={`translate(0 ${cord + 14})`}>
        {[-1, 1].map((d) => (
          <g key={d}>
            <ellipse cx={d * 9.5} cy={-2} rx={7} ry={face === 'beast' ? 6 : 8} fill={face === 'beast' ? '#ffe94a' : '#fff'} strokeWidth={2.4} />
            <circle cx={d * 9.5 + (face === 'shy' ? 3 * sn(t, 1.7) : 0)} cy={-2} r={3} fill="#1a1420" stroke="none" />
            {face === 'beast' && <path d={`M${d * 17} -12L${d * 3} -6`} strokeWidth={4} />}
          </g>
        ))}
        {face === 'beast' ? <path d="M-13 8L-8 14L-4 8L0 14L4 8L8 14L13 8" fill="none" stroke="#fff" strokeWidth={3} /> : face === 'wow' ? <ellipse cy={12} rx={3.4} ry={5} fill="#1a1420" stroke="none" /> : <path d="M-2 11Q1 15 5 10" fill="none" strokeWidth={3} />}
      </g>
    )}
  </g>
);
type CatP = {t: number; x: number; y: number; s?: number; flip?: boolean; mood?: CatMood; lx?: number; ly?: number; a?: number; paw?: number; bite?: boolean; paint?: boolean; medal?: boolean; bow?: number; seed?: number; back?: boolean; coat?: number; hop?: number};
/** the cat, sitting; about 250 high. bow = 0 to 1 */
export const Cat: React.FC<CatP> = ({t, x, y, s = 1, flip, mood = 'smug', lx = 0, ly = 0, a = 0, paw = 0, bite, paint, medal, bow = 0, seed = 1.1, back: bk, coat = 0, hop = 0}) => {
  const tl = sn(t, 2.6, seed) * 16,
    br = 1 + sn(t, 2.9, seed) * 0.012;
  const B = 'M-44 -128Q-74 -72 -72 -30Q-72 0 -40 0H44Q74 0 72 -32Q72 -76 42 -128Z';
  return (
    <g transform={`translate(${x} ${y - hop}) rotate(${a}) scale(${flip ? -s : s} ${s * br})`} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={hop / s} rx={84} ry={10} fill="#5a4580" opacity={0.22} stroke="none" />
      {[[INK, 33], [GIN, 22]].map(([c, w], i) => (
        <path key={i} d={`M58 -14Q${126 + tl * 0.4} -6 ${122 + tl} -58Q${120 + tl} -84 ${100 + tl * 1.4} -92`} stroke={c as string} strokeWidth={w} fill="none" />
      ))}
      <path d={B} fill={bk ? GIN : FUR} />
      {bk ? (
        <path d="M-40 -60Q-20 -50 -22 -30M40 -60Q20 -50 22 -30M-14 -100H14M-18 -78H18" stroke={GIN2} strokeWidth={9} fill="none" />
      ) : (
        <g>
          <path d="M-48 -120Q-74 -72 -72 -30Q-72 -14 -58 -6Q-42 -50 -30 -112ZM46 -120Q72 -76 72 -32Q72 -14 58 -6Q44 -50 32 -112Z" fill={GIN} />
          <path d="M-20 -60V-6M20 -60V-6" fill="none" strokeWidth={4} />
          <path d="M-36 0Q-38 -16 -20 -16Q-4 -16 -5 0ZM5 0Q4 -16 20 -16Q38 -16 36 0Z" fill={FUR} />
        </g>
      )}
      {coat > 0 && (
        <g opacity={cl(coat * 3)}>
          <path d="M-52 -134Q-88 -70 -84 2H-24Q-14 -60 0 -118Q14 -60 24 2H84Q88 -70 52 -134Z" fill="#fff" />
          {[...Array(34)].map((_, i) => {
            const X = (i % 2 ? 1 : -1) * (30 + rnd(i * 3) * 44),
              Y = -16 - rnd(i * 7) * 92;
            return Math.abs(X) > 78 - Math.max(0, -Y - 60) * 0.42 ? null : (
              <text key={i} x={X} y={Y} fontFamily={fontFamily} fontWeight={800} fontSize={17} fill={['#5b5bd6', RED, NAVY][i % 3]} stroke="none" textAnchor="middle" transform={`rotate(${rnd(i) * 70 - 35} ${X} ${Y})`}>
                {'NARTOESWGHB'[i % 11]}
              </text>
            );
          })}
        </g>
      )}
      <g transform={`translate(${bow * 14} ${-162 + bow * 60}) rotate(${bow * 24})`}>
        <CatHead t={t} mood={mood} lx={flip ? -lx : lx} ly={ly} paint={paint} bite={bite} back={bk} seed={seed} />
        {bite && (
          <g transform="translate(0 30)">
            <Tassel t={t} x={-4} y={-6} s={0.72} a={sn(t, 1.5) * 9} cord={8} />
          </g>
        )}
      </g>
      {medal && (
        <g transform="translate(0 -112)">
          <path d="M-26 -8L0 34L26 -8" fill="none" stroke="#3f7fe0" strokeWidth={9} />
          <circle cy={42} r={19} fill={GOLD} strokeWidth={4} />
        </g>
      )}
      {paw > 0 && (
        <g transform={`translate(-34 -84) rotate(${mix(0, 118, paw)})`}>
          <path d="M-13 0Q-15 58 -12 64Q-2 78 12 64Q15 58 13 0Z" fill={GIN} />
          <path d="M-12 50Q-14 66 -4 70Q10 74 12 58L12 50Z" fill={FUR} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};
/** the cat in the air, facing left */
export const CatLeap: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flip?: boolean; bite?: boolean; paint?: boolean; mood?: CatMood; st?: number}> = ({t, x, y, s = 1, a = 0, flip, bite, paint, mood = 'hunt', st = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
    {[[INK, 31], [GIN, 20]].map(([c, w], i) => (
      <path key={i} d={`M112 -14Q170 ${-50 + sn(t, 0.5) * 12} 214 ${-18 + sn(t, 0.5) * 22}`} stroke={c as string} strokeWidth={w} fill="none" />
    ))}
    {[[84, 14, 60, 48], [104, 6, 84, 34]].map(([X, Y, dx, dy], i) => (
      <path key={i} d={`M${X - 26} ${Y}Q${X + dx * 0.4} ${Y + dy * 0.9} ${X + dx * st} ${Y + dy}Q${X + dx * st + 14} ${Y + dy - 14} ${X + dx * st} ${Y + dy - 22}Q${X + 24} ${Y + 6} ${X + 14} ${Y - 26}Z`} fill={i ? GIN : FUR} />
    ))}
    <path d="M-84 -8Q-70 -58 10 -58Q104 -60 122 -20Q128 22 84 32Q0 46 -66 34Q-92 20 -84 -8Z" fill={GIN} />
    <path d="M-72 26Q0 44 84 30Q40 8 -30 10Q-70 10 -72 26Z" fill={FUR} strokeWidth={3} />
    <path d="M10 -56L18 -32M40 -56L46 -32M70 -52L74 -30" stroke={GIN2} strokeWidth={9} fill="none" />
    {[[-62, 20, -66, 10], [-44, 30, -58, 34]].map(([X, Y, dx, dy], i) => (
      <path key={i} d={`M${X + 20} ${Y - 26}Q${X + dx * 0.5} ${Y + dy - 26} ${X + dx * st} ${Y + dy - 18}Q${X + dx * st - 16} ${Y + dy} ${X + dx * st + 4} ${Y + dy + 6}Q${X + dx * 0.4} ${Y + dy + 8} ${X + 18} ${Y + 14}Z`} fill={i ? GIN : FUR} />
    ))}
    <g transform="translate(-88 -44) rotate(-6)">
      <CatHead t={t} mood={mood} lx={-0.8} paint={paint} bite={bite} />
      {bite && <Tassel t={t} x={-4} y={24} s={0.72} a={sn(t, 0.7) * 22 + 20} cord={8} />}
    </g>
  </g>
);
/** the cat asleep on his cushion; up = one eye opens */
export const CatNap: React.FC<{t: number; x: number; y: number; s?: number; up?: number}> = ({t, x, y, s = 1, up = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={4} rx={150} ry={14} fill="#5a4580" opacity={0.2} stroke="none" />
    <path d="M-138 0Q-152 -40 -122 -44Q0 -58 122 -44Q152 -40 138 0Q0 14 -138 0Z" fill="#6fb7e8" />
    <path d="M-122 -26Q0 -38 122 -26" fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} />
    <g transform={`translate(0 ${sn(t, 3.2) * -1.5})`}>
      <path d={`M-96 -36Q-104 ${-104 - sn(t, 3.2) * 3} 6 -108Q104 -106 108 -44Q108 -30 90 -30H-80Q-94 -30 -96 -36Z`} fill={GIN} />
      <path d="M20 -106L24 -84M48 -102L50 -80M74 -92L74 -72" stroke={GIN2} strokeWidth={9} fill="none" />
      <path d="M100 -44Q80 -22 0 -28Q-20 -30 -14 -42Q40 -40 70 -56" fill={GIN} />
      <g transform={`translate(-58 ${-66 - up * 26}) rotate(${-8 + up * 8})`}>
        <CatHead t={t} mood={up > 0.5 ? 'wow' : 'sleep'} lx={0.5} ly={-0.8} />
      </g>
    </g>
  </g>
);

/* ---- things ---- */
export const Bat: React.FC<{x: number; y: number; a?: number; s?: number; flip?: boolean; thread?: boolean; t?: number}> = ({x, y, a = 0, s = 1, thread, t = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-11} y={-60} width={22} height={150} rx={9} fill="#3f7fe0" />
    {[-44, -26, -8, 10, 28, 46, 64].map((q) => (
      <path key={q} d={`M-9 ${q}L9 ${q + 9}`} stroke="#1d4a9c" strokeWidth={4} />
    ))}
    <path d="M-12 88L-38 118V390Q-38 412 0 414Q38 412 38 390V118L12 88Z" fill="#f3d79a" />
    <path d="M10 96L38 120V392Q36 408 12 412Z" fill="#cf9f55" stroke="none" />
    <path d="M-14 150V380M2 140V392" stroke="#d9b06a" strokeWidth={4} fill="none" />
    {thread && <path d={`M-36 300q-34 ${10 + sn(t, 1.3) * 8} -30 40q2 20 -22 24`} stroke={RED} strokeWidth={8} fill="none" />}
  </g>
);
/** scribbled lines, never words. n = how many lines are written so far */
export const Scrawl: React.FC<{w: number; n: number; gap?: number; seed?: number; c?: string; sw?: number}> = ({w, n, gap = 26, seed = 0, c = NAVY, sw = 5}) => (
  <g stroke={c} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[...Array(Math.ceil(n))].map((_, i) => {
      const len = w * (i % 4 === 3 ? 0.6 : 0.92 - rnd(i + seed) * 0.1) * cl(n - i);
      let d = `M0 ${i * gap}`;
      for (let x = 7; x < len; x += 7) d += `L${x} ${i * gap + (rnd(i * 31 + x + seed) - 0.5) * gap * 0.62 * (rnd(i * 5 + Math.floor(x / 7) + seed) > 0.82 ? 0 : 1)}`;
      return <path key={i} d={d} />;
    })}
  </g>
);
export const Page: React.FC<{x: number; y: number; w?: number; h?: number; a?: number; s?: number; n?: number; seed?: number; tear?: number; children?: any}> = ({x, y, w = 190, h = 250, a = 0, s = 1, n = 7, seed = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d={`M${-w / 2} ${-h / 2}H${w / 2 - 28}L${w / 2} ${-h / 2 + 28}V${h / 2}H${-w / 2}Z`} fill={CREAM} stroke={INK} strokeWidth={5} />
    <path d={`M${w / 2 - 28} ${-h / 2}V${-h / 2 + 28}H${w / 2}Z`} fill="#e4dbc8" stroke={INK} strokeWidth={4} />
    <g transform={`translate(${-w / 2 + 20} ${-h / 2 + 44})`}>
      <Scrawl w={w - 40} n={n} seed={seed} />
    </g>
    {children}
  </g>
);
/** an open notebook lying flat, seen from the front; open 0 to 1 */
export const Notebook: React.FC<{x: number; y: number; s?: number; a?: number; open?: number; n?: number; m?: number}> = ({x, y, s = 1, a = 0, open = 1, n = 0, m = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={62} rx={300} ry={20} fill="#5a4580" opacity={0.18} stroke="none" />
    {[-1, 1].map((d) => (
      <g key={d} transform={`skewX(${d * -14 * open}) scale(${d * mix(0.06, 1, open)} 1)`}>
        <path d="M0 -92Q130 -124 262 -96V58Q130 34 0 62Z" fill={RED} />
        <path d="M0 -100Q126 -130 250 -104V46Q126 22 0 50Z" fill={CREAM} />
        <path d="M0 -100Q60 -118 90 -119V29Q40 38 0 50Z" fill="#e9dfcb" opacity={0.8} stroke="none" />
      </g>
    ))}
    {open > 0.8 && (
      <g>
        <g transform="translate(-206 -84) skewY(-5)">
          <Scrawl w={170} n={m} gap={22} seed={4} sw={4.5} />
        </g>
        <g transform="translate(36 -96) skewY(5)">
          <Scrawl w={170} n={n} gap={22} seed={9} sw={4.5} />
        </g>
      </g>
    )}
    <path d="M0 -100V50" strokeWidth={5} />
  </g>
);
export const Pencil: React.FC<{x: number; y: number; a?: number; s?: number; l?: number}> = ({x, y, a = 0, s = 1, l = 170}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d={`M0 0L-14 -34H14Z`} fill="#f7dcae" />
    <path d="M0 0L-5 -12H5Z" fill={INK} strokeWidth={2} />
    <rect x={-14} y={-34 - l} width={28} height={l} fill={RED} />
    <path d={`M-4 ${-34 - l}V-36`} stroke="#ff9a88" strokeWidth={5} />
    <rect x={-14} y={-52 - l} width={28} height={18} fill="#d7dde6" />
    <path d={`M-14 ${-52 - l}Q-14 ${-78 - l} 0 ${-78 - l}Q14 ${-78 - l} 14 ${-52 - l}Z`} fill="#f7a6b8" />
  </g>
);
/** the word I, as a thing one can push about. 0,0 = the ground under it; 300 high */
export const BigI: React.FC<{x: number; y: number; s?: number; a?: number; c?: string; o?: number; sq?: number}> = ({x, y, s = 1, a = 0, c = '#6a5be2', o = 1, sq = 0}) => {
  const d = 'M-84 0V-52H-34V-248H-84V-300H84V-248H34V-52H84V0Z';
  return s <= 0 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.12)})`} strokeLinejoin="round" opacity={o}>
      <ellipse cy={2} rx={110} ry={13} fill="#5a4580" opacity={0.22} />
      <path d={d} transform="translate(18 -10)" fill="#3a2f96" stroke={INK} strokeWidth={8} />
      <path d={d} fill={c} stroke={INK} strokeWidth={8} />
      <path d="M-70 -286H56M-20 -236V-66" stroke="#fff" strokeWidth={9} opacity={0.45} strokeLinecap="round" fill="none" />
    </g>
  );
};
export const Glass: React.FC<{x: number; y: number; r?: number; a?: number; children?: any}> = ({x, y, r = 90, a = 40, children}) => {
  const id = useUid('gl');
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`rotate(${a})`} stroke={INK} strokeWidth={5}>
        <rect x={-11} y={r} width={22} height={r * 1.15} rx={10} fill={RED} />
        <rect x={-13} y={r - 4} width={26} height={16} rx={4} fill={GOLD} />
      </g>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      {children && <g clipPath={`url(#${id})`}>{children}</g>}
      <circle r={r} fill="#d8f2ff" fillOpacity={children ? 0.12 : 0.4} stroke={INK} strokeWidth={r * 0.2 + 4} />
      <circle r={r} fill="none" stroke={GOLD} strokeWidth={r * 0.13} />
      <path d={`M${-r * 0.62} ${-r * 0.2}A${r * 0.66} ${r * 0.66} 0 0 1 ${-r * 0.1} ${-r * 0.65}`} stroke="#fff" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** m = minutes after four o'clock */
export const Clock: React.FC<{t?: number; x: number; y: number; r?: number; m: number; legs?: boolean; ring?: number}> = ({x, y, r = 74, m, legs, ring = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${ring * Math.sin(t * 60) * 5})`} stroke={INK} strokeWidth={r * 0.07} strokeLinejoin="round">
    {legs && (
      <g>
        <path d={`M${-r * 0.55} ${r * 0.8}L${-r * 0.74} ${r * 1.16}M${r * 0.55} ${r * 0.8}L${r * 0.74} ${r * 1.16}`} strokeWidth={r * 0.18} strokeLinecap="round" />
        {[-1, 1].map((d) => (
          <path key={d} d={`M${d * r * 0.16} ${-r * 1.08}Q${d * r * 0.3} ${-r * 1.5} ${d * r * 0.72} ${-r * 1.24}Q${d * r * 1} ${-r * 1} ${d * r * 0.84} ${-r * 0.66}Z`} fill={GOLD} />
        ))}
      </g>
    )}
    <circle r={r} fill={RED} />
    <circle r={r * 0.82} fill="#fffdf6" strokeWidth={r * 0.04} />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-r * 0.03} y={-r * 0.74} width={r * 0.06} height={i % 3 ? r * 0.1 : r * 0.18} fill={NAVY} stroke="none" transform={`rotate(${i * 30})`} />
    ))}
    <rect x={-r * 0.06} y={-r * 0.44} width={r * 0.12} height={r * 0.5} rx={r * 0.05} fill={NAVY} stroke="none" transform={`rotate(${120 + m * 0.5})`} />
    <rect x={-r * 0.045} y={-r * 0.66} width={r * 0.09} height={r * 0.74} rx={r * 0.04} fill={RED} stroke={INK} strokeWidth={r * 0.02} transform={`rotate(${m * 6})`} />
    <circle r={r * 0.09} fill={NAVY} stroke="none" />
  </g>
);
export const Pot: React.FC<{t: number; x: number; y: number; s?: number; awake?: number; talk?: number; a?: number; lx?: number}> = ({t, x, y, s = 1, awake = 0, talk = 0, a = 0, lx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={92} ry={10} fill="#5a4580" opacity={0.2} stroke="none" />
    <path d="M70 -94Q132 -100 126 -56Q120 -22 70 -26" fill="none" stroke={INK} strokeWidth={22} />
    <path d="M70 -94Q132 -100 126 -56Q120 -22 70 -26" fill="none" stroke="#8fd0f2" strokeWidth={11} />
    <path d="M-72 -34Q-104 -40 -112 -92L-134 -104L-108 -118Q-84 -70 -64 -76Z" fill="#8fd0f2" />
    <path d="M-74 -66Q-78 -118 0 -118Q78 -118 76 -66Q76 -2 34 0H-34Q-74 -2 -74 -66Z" fill="#aee0f7" />
    <path d="M-72 -48Q0 -30 74 -48" stroke="#fff" strokeWidth={9} fill="none" />
    <path d="M-48 -116Q-40 -140 0 -140Q40 -140 48 -116Q0 -106 -48 -116Z" fill="#8fd0f2" />
    <circle cy={-150} r={11} fill={RED} />
    {awake > 0 && <Dots t={t} x={0} y={-76} s={awake * 1.1} talk={talk} lx={lx} />}
  </g>
);
/** two eyes and a mouth for any thing that is lent the word I */
export const Dots: React.FC<{t: number; x: number; y: number; s?: number; talk?: number; lx?: number; sad?: boolean}> = ({t, x, y, s = 1, talk = 0, lx = 0, sad}) => {
  const o = talk * Math.abs(Math.sin(t * 11)),
    b = blink(t, x * 0.01);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinecap="round">
      {[-1, 1].map((d) =>
        b > 0.7 ? (
          <path key={d} d={`M${d * 20 - 9} 0q9 6 18 0`} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d * 20} rx={12} ry={14} fill="#fff" />
            <circle cx={d * 20 + lx * 5} cy={1} r={6} fill={INK} stroke="none" />
          </g>
        ),
      )}
      {o > 0.15 ? <ellipse cy={28} rx={10} ry={3 + o * 10} fill="#6b1235" /> : <path d={sad ? 'M-12 32Q0 22 12 32' : 'M-13 24Q0 36 13 24'} fill="none" strokeWidth={5} />}
    </g>
  );
};
export const Cup: React.FC<{x: number; y: number; s?: number; c?: string; hop?: number}> = ({x, y, s = 1, c = '#ffffff', hop = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={0} rx={62} ry={12} fill="#fff" />
    <g transform={`translate(0 ${-hop}) rotate(${hop * 0.3})`}>
      <path d="M34 -44Q66 -46 62 -24Q56 -10 30 -14" fill="none" strokeWidth={9} />
      <path d="M-40 -56H40Q38 -2 14 -2H-14Q-38 -2 -40 -56Z" fill={c} />
      <ellipse cy={-56} rx={40} ry={8} fill="#c9823f" />
      <path d="M-36 -34Q0 -26 36 -34" stroke={RED} strokeWidth={5} fill="none" />
    </g>
  </g>
);
export const Chair: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={130} ry={14} fill="#5a4580" opacity={0.2} stroke="none" />
    <path d="M-84 -118L-92 0M84 -118L92 0M-60 -118L-58 -10M60 -118L58 -10" stroke={INK} strokeWidth={17} />
    <path d="M-84 -118L-92 0M84 -118L92 0M-60 -118L-58 -10M60 -118L58 -10" stroke="#c98d4b" strokeWidth={8} />
    <path d="M-112 -140Q-132 -320 0 -326Q132 -320 112 -140Z" fill="#e0aa66" />
    <path d="M-78 -150Q-92 -290 0 -294Q92 -290 78 -150Z" fill="#c98d4b" />
    {[-52, -26, 0, 26, 52].map((q) => (
      <path key={q} d={`M${q} -150Q${q * 1.2} -230 ${q * 0.8} -286`} stroke="#f0c58a" strokeWidth={4} fill="none" />
    ))}
    {[-180, -212, -244].map((q) => (
      <path key={q} d={`M-82 ${q}Q0 ${q + 12} 82 ${q}`} stroke="#f0c58a" strokeWidth={4} fill="none" />
    ))}
    <path d="M-116 -150Q0 -172 116 -150L108 -112Q0 -96 -108 -112Z" fill="#fff8ea" />
  </g>
);
export const Bag: React.FC<{x: number; y: number; s?: number; open?: number; children?: any}> = ({x, y, s = 1, open = 0, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={2} rx={190} ry={14} fill="#5a4580" opacity={0.2} stroke="none" />
    <path d="M-84 -190Q-80 -330 0 -330Q80 -330 84 -190" fill="none" stroke={INK} strokeWidth={26} />
    <path d="M-84 -190Q-80 -330 0 -330Q80 -330 84 -190" fill="none" stroke="#a83a5e" strokeWidth={13} />
    <g transform={`translate(0 ${-196 - open * 6}) rotate(${-open * 9}) scale(1 ${1 - open * 0.1})`}>{open > 0 && <path d="M-150 0Q0 -64 150 0Q0 30 -150 0Z" fill="#4a1730" />}</g>
    {children}
    <path d="M-150 -198Q-186 -40 -160 0H160Q186 -40 150 -198Q0 -170 -150 -198Z" fill="#c94a72" />
    <path d="M-150 -198Q0 -170 150 -198L146 -146Q0 -116 -146 -146Z" fill="#a83a5e" />
    <circle cy={-150} r={17} fill={GOLD} />
    <path d="M-126 -60Q-136 -110 -128 -130" stroke="#f79ab4" strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);

/* ---- the living room. From left to right: window, table with the vase, marks, glass door, curtain with the tassel, cat, Rohan ---- */
export const TX0 = 318,
  TX1 = 806,
  TY = 690, // the table top, where things stand
  FL = 988, // the floor under it
  VS = 0.8, // size of the vase in this room
  N = 9, // Sundays so far
  EDGE = 332,
  STEP = 48,
  TAS: P = [1000, 588];
/** where the vase stands after n more Sundays (0 = the first one) */
export const sunday = (n: number) => EDGE + (N - 1 - n) * STEP;
export const Marks: React.FC<{n?: number; lit?: (i: number) => number; hop?: (i: number) => number; o?: number}> = ({n = N, lit, hop, o = 1}) => {
  const id = useUid('mk');
  return (
  <g fill="none" clipPath={`url(#${id})`}>
    <clipPath id={id}>
      <path d={`M${TX0 + 22} 500H${TX1 - 22}V672L${TX1} 708H${TX0}L${TX0 + 22} 672Z`} />
    </clipPath>
    {[...Array(Math.max(0, Math.ceil(n)))].map((_, i) => {
      const l = lit ? lit(i) : 0,
        h = hop ? hop(i) : 0;
      return (
        <g key={i} transform={`translate(${sunday(i)} ${TY - 2 - h})`} opacity={o * cl(n - i)}>
          <ellipse rx={33} ry={9.5} stroke={l > 0 ? '#fff6c8' : '#fff1d8'} strokeWidth={5 + l * 5} opacity={l > 0 ? 1 : 0.75} />
          <ellipse rx={33} ry={9.5} stroke={l > 0 ? RED : '#8a5530'} strokeWidth={2.6 + l * 2.4} />
        </g>
      );
    })}
  </g>
  );
};
export const Table: React.FC<{a?: number; dy?: number; children?: any}> = ({a = 0, dy = 0, children}) => (
  <g>
    <ellipse cx={562} cy={FL + 2} rx={270} ry={17} fill="#5a4580" opacity={0.2} />
    <g transform={`translate(${TX1 - 40} ${FL + dy}) rotate(${a}) translate(${-TX1 + 40} ${-FL})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      {[[TX0 + 48, TX0 + 34], [TX1 - 48, TX1 - 34]].map(([p, q], i) => (
        <g key={i}>
          <path d={`M${p} 716L${q} ${FL}`} stroke={INK} strokeWidth={21} />
          <path d={`M${p} 716L${q} ${FL}`} stroke={GOLD} strokeWidth={11} />
        </g>
      ))}
      <path d={`M${TX0 + 42} 884H${TX1 - 42}`} stroke={INK} strokeWidth={15} />
      <path d={`M${TX0 + 42} 884H${TX1 - 42}`} stroke={GOLD} strokeWidth={6} />
      <path d={`M${TX0 + 22} 672H${TX1 - 22}L${TX1} 708H${TX0}Z`} fill="#c98a55" />
      <path d={`M${TX0 + 60} 682H${TX1 - 90}M${TX0 + 120} 697H${TX1 - 40}`} stroke="#dba673" strokeWidth={3} />
      <rect x={TX0} y={706} width={TX1 - TX0} height={26} rx={5} fill="#a5683a" />
      {children}
    </g>
  </g>
);
/** wave = how hard the cloth moves, swing = angle of the tassel, gone = the cat has it */
export const Curtain: React.FC<{t: number; wave?: number; swing?: number; gone?: boolean; face?: any; behind?: any}> = ({t, wave = 0, swing = 0, gone, face, behind}) => {
  const gid = useUid('gd');
  const w = (y: number, k: number) => Math.sin(y * 0.012 - t * 9 + k) * 26 * wave * cl((y - 210) / 260) + sn(t, 5, k) * 3,
    X = (y: number, k: number) => {
      const tie = Math.exp(-(((y - 590) / 150) ** 2));
      return 1062 + k * mix(66, 24, tie) + w(y, 0);
    },
    ys = [...Array(38)].map((_, i) => 210 + i * 19.6),
    side = (k: number, r = false) => (r ? [...ys].reverse() : ys).map((y) => `${X(y, k)} ${y}`).join('L');
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g stroke={INK} strokeWidth={5}>
        <rect x={842} y={206} width={232} height={694} rx={4} fill="#fbf7f2" />
        <rect x={866} y={232} width={184} height={640} fill="#cdeaf7" />
        <g stroke="none">
          <path d="M866 610Q880 540 912 560Q930 500 962 540Q990 490 1016 548Q1040 530 1050 580V760H866Z" fill="#bfe0b0" />
          <path d="M866 700Q890 640 930 668Q960 620 996 664Q1030 640 1050 680V872H866Z" fill="#a3d08c" />
          <path d="M866 790Q950 762 1050 786V872H866Z" fill="#c4e4a2" />
          {[...Array(13)].map((_, i) => (
            <circle key={i} cx={872 + rnd(i) * 172} cy={672 + rnd(i * 3) * 80} r={5 + rnd(i * 5) * 4} fill={i % 3 ? '#ff9db0' : '#fff'} />
          ))}
        </g>
        <clipPath id={gid}>
          <rect x={866} y={232} width={184} height={640} />
        </clipPath>
        <g clipPath={`url(#${gid})`}>{behind}</g>
        <path d="M880 250L920 250L890 420M940 260L952 260L936 330" fill="#fff" stroke="none" opacity={0.6} />
        <path d="M958 232V872M866 448H1050M866 664H1050" stroke={INK} strokeWidth={17} />
        <path d="M958 232V872M866 448H1050M866 664H1050" stroke="#fbf7f2" strokeWidth={9} />
      </g>
      <path d="M816 196H1150" stroke={INK} strokeWidth={18} />
      <path d="M816 196H1150" stroke={GOLD} strokeWidth={9} />
      <circle cx={814} cy={196} r={14} fill={GOLD} stroke={INK} strokeWidth={5} />
      <circle cx={1152} cy={196} r={14} fill={GOLD} stroke={INK} strokeWidth={5} />
      <path d={`M${side(-1)}L${side(1, true)}Z`} fill="#fff3d9" stroke={INK} strokeWidth={5} />
      {[-0.6, -0.2, 0.25, 0.65].map((k) => (
        <path key={k} d={`M${side(k)}`} stroke="#e0c793" strokeWidth={5} fill="none" />
      ))}
      {[1006, 1034, 1062, 1090, 1118].map((x) => (
        <circle key={x} cx={x} cy={203} r={9} fill="none" stroke={INK} strokeWidth={4} />
      ))}
      <path d={`M${X(590, -1) - 6} 592Q${X(590, 0)} 612 ${X(590, 1) + 6} 588`} stroke={INK} strokeWidth={17} fill="none" />
      <path d={`M${X(590, -1) - 6} 592Q${X(590, 0)} 612 ${X(590, 1) + 6} 588`} stroke={RED} strokeWidth={8} fill="none" />
      {!gone && (
        <g>
          <path d={`M${X(590, -1)} 592Q${1018} 580 ${TAS[0] + w(590, 0)} ${TAS[1]}`} stroke={GOLD} strokeWidth={6} fill="none" />
          <Tassel t={t} x={TAS[0] + w(590, 0)} y={TAS[1]} s={0.78} a={swing} cord={26} face={face} />
        </g>
      )}
    </g>
  );
};
/** the accident, always the same. u = seconds since the bat went back. The bat meets the curtain at 0.4 and the vase meets the floor at 2.6 */
export const ACC = {touch: 0.4, shake: 0.62, wake: 0.95, leap: 1.15, bite: 1.45, land: 1.8, tip: 1.86, drop: 2.12, crash: 2.6};
export const accident = (u: number) => {
  const A = ACC,
    lift = pr(u, 0, A.touch, eo) - pr(u, A.touch + 0.25, A.touch + 0.55, eio),
    through = pr(u, A.touch + 0.25, A.touch + 0.6, eo);
  const hit = u > A.touch ? Math.exp(-(u - A.touch) * 0.9) * cl((u - A.touch) * 6) : 0,
    swing = u > A.shake - 0.1 ? Math.sin((u - A.shake + 0.1) * 7) * 34 * Math.exp(-(u - A.shake) * 0.35) : 0;
  // the cat: from the cushion up to the tassel, and down on the right end of the table
  const l1 = pr(u, A.leap, A.bite, eo),
    l2 = cl((u - A.bite) / (A.land - A.bite)),
    slide = pr(u, A.land, A.land + 0.5, eo);
  const cat = u < A.leap ? {x: 948, y: 930, st: 0} : u < A.bite ? {x: mix(948, 1040, l1), y: mix(930, 650, l1), st: 1} : u < A.land ? {x: mix(1040, 790, l2), y: 650 - Math.sin(l2 * Math.PI) * 70 + l2 * l2 * 10, st: 2} : {x: mix(760, 700, slide), y: TY, st: 3};
  // the vase
  const tip = pr(u, A.tip, A.drop, ei),
    f = cl((u - A.drop) / (A.crash - A.drop)),
    knock = u > A.land && u < A.land + 0.4 ? Math.sin((u - A.land) * 40) * 5 * (1 - (u - A.land) / 0.4) : 0;
  const vase = {x: mix(EDGE, 292, tip) - f * 70, y: TY + tip * 18 + f * f * 230, a: -tip * 34 - f * 78, broken: u >= A.crash};
  return {lift, through, hit, swing, cat, vase, table: knock, gone: u > A.bite, wake: pr(u, A.wake, A.wake + 0.2)};
};
/** the bat in Rohan's hands: angle of the blade while he lifts it and hits */
export const batAngle = (lift: number, through: number) => mix(mix(18, 96, lift), -70, through);
const SwingFront: React.FC<{t: number; a: number; thread?: boolean}> = ({t, a, thread}) => {
  const id = useUid('sf');
  return (
    <g>
      <Bat x={64} y={512} a={a} s={0.98} thread={thread} t={t} />
      <clipPath id={id}>
        <path d="M0 455H150L175 520L130 610H0Z" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Pic id="swing" x={0} y={0} w={527} />
      </g>
    </g>
  );
};
export const RX = 1362;
export const RohanBat: React.FC<{t: number; x?: number; y?: number; k?: number; lift?: number; through?: number; mood?: Feel; lx?: number; ly?: number; hop?: number; thread?: boolean}> = ({t, x = RX, y = 1000, k = 0.56, lift = 0, through = 0, mood = 'happy', lx = 0.9, ly = -0.3, hop = 0, thread}) => (
  <Man t={t} id="swing" x={x} y={y} k={k} mood={mood} lx={lx} ly={ly} hop={hop} a={through * 4 - lift * 3} behind={through < 0.45 && <Bat x={64} y={512} a={batAngle(lift, through)} s={0.98} thread={thread} t={t} />}>
    {through >= 0.45 && <SwingFront t={t} a={batAngle(lift, through)} thread={thread} />}
  </Man>
);

/* ---- whose story is it? ---- */
export const Frame: React.FC<{t: number; k: 'rohan' | 'cat' | 'vase'; o?: number}> = ({t, k, o = 1}) => {
  if (o <= 0) return null;
  const n = k === 'rohan' ? 0 : k === 'cat' ? 34 : 38,
    at = (q: number): [number, number, number] => {
      const p = ((q % 1) + 1) % 1,
        L = 2 * (1920 + 1080),
        d = p * L;
      if (d < 1920) return [d, 0, 0];
      if (d < 3000) return [1920, d - 1920, 90];
      if (d < 4920) return [4920 - d, 1080, 180];
      return [0, 6000 - d, 270];
    };
  if (k === 'rohan') {
    const wave = (off: number) => {
      let d = '';
      const a = 34 - off;
      for (let x = 0; x <= 1920; x += 40) d += `${x ? 'L' : 'M'}${x} ${a + Math.sin(x * 0.026 + t * 1.6) * 9}`;
      for (let y = 0; y <= 1080; y += 40) d += `L${1920 - a + Math.sin(y * 0.026 + t * 1.6) * 9} ${y}`;
      for (let x = 1920; x >= 0; x -= 40) d += `L${x} ${1080 - a + Math.sin(x * 0.026 - t * 1.6) * 9}`;
      for (let y = 1080; y >= 0; y -= 40) d += `L${a + Math.sin(y * 0.026 - t * 1.6) * 9} ${y}`;
      return d + 'Z';
    };
    return (
      <g opacity={o}>
        <path d={`M-20 -20H1940V1100H-20Z${wave(0)}`} fill="#4aa3e0" fillRule="evenodd" />
        <path d={wave(0)} fill="none" stroke="#fff" strokeWidth={6} />
        <path d={wave(16)} fill="none" stroke="#bfe1f7" strokeWidth={5} strokeDasharray="30 22" />
      </g>
    );
  }
  return (
    <g opacity={o}>
      <rect x={-6} y={-6} width={1932} height={1092} fill="none" stroke={k === 'cat' ? '#ffb3a0' : '#ffe08a'} strokeWidth={34} />
      {[...Array(n)].map((_, i) => {
        const [x, y, a] = at(i / n + 0.004);
        return k === 'cat' ? (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a + (i % 2 ? 24 : -20) + sn(t, 3, rnd(i)) * 6}) scale(${1 + rnd(i * 3) * 0.35})`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round">
            <path d="M0 -18Q58 -8 46 62Q-18 52 0 -18Z" fill={i % 3 ? '#f4705c' : '#ff9d84'} />
            <path d="M4 -8Q28 26 44 58" fill="none" stroke="#b8392d" strokeWidth={3.4} />
          </g>
        ) : (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40 + t * 5}) scale(${0.95 + rnd(i * 3) * 0.4})`}>
            {[...Array(9)].map((_, j) => (
              <ellipse key={j} cy={-24} rx={9.5} ry={15} fill={j % 2 ? '#2f6fe0' : '#4b8df5'} stroke="#14306e" strokeWidth={2.6} transform={`rotate(${j * 40})`} />
            ))}
            <circle r={12} fill="#ffe27a" stroke="#14306e" strokeWidth={3} />
          </g>
        );
      })}
    </g>
  );
};

/* ---- words on the screen: few, and only the ones for the exam ---- */
export const Plate: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 84, c = '#fff', fg = NAVY, r = -2, children}) => {
  if (t < a || t > b) return null;
  const p = inOut(t, a, b, 0.42),
    w = [...children].reduce((n, ch) => n + (ch === ' ' ? 0.32 : /[MW]/.test(ch) ? 0.98 : /[I.,:!']/.test(ch) ? 0.36 : 0.76), 0) * s + s * 0.9;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 4}) rotate(${r + sn(t, 4.3) * 0.5}) scale(${p})`}>
      <rect x={-w / 2 + 9} y={-s * 0.8 + 11} width={w} height={s * 1.6} rx={s * 0.3} fill={INK} opacity={0.22} />
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.3} fill={c} stroke={NAVY} strokeWidth={8} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg} textLength={w - s * 0.9} lengthAdjust="spacingAndGlyphs">
        {children}
      </text>
    </g>
  );
};
/** a thought: small bubbles from fx, fy up to a cloud at x, y */
export const Cloud: React.FC<{t: number; x: number; y: number; s?: number; p?: number; fx?: number; fy?: number; c?: string; children?: any}> = ({t, x, y, s = 1, p = 1, fx, fy, c = '#fff', children}) => {
  const id = useUid('cl');
  if (p <= 0) return null;
  const d = 'M-150 52A62 62 0 0 1 -146 -62A78 78 0 0 1 -34 -112A84 84 0 0 1 96 -92A66 66 0 0 1 158 24A64 64 0 0 1 88 96A90 90 0 0 1 -60 100A66 66 0 0 1 -150 52Z';
  return (
    <g>
      {fx !== undefined &&
        fy !== undefined &&
        [0.12, 0.38].map((q, i) => <circle key={q} cx={mix(fx, x, q)} cy={mix(fy, y, q) + sn(t, 1.9, q) * 3} r={(9 + i * 8) * s * p} fill={c} stroke={INK} strokeWidth={4} />)}
      <g transform={`translate(${x} ${y + sn(t, 2.7, x * 0.001) * 5}) scale(${s * p})`}>
        <path d={d} fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
        <g clipPath={`url(#${id})`}>{children}</g>
        <path d={d} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </g>
  );
};
export const Heart: React.FC<{x: number; y: number; s?: number; a?: number; o?: number}> = ({x, y, s = 1, a = 0, o = 1}) => (
  <path transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} d="M0 30C-60 -10 -34 -52 0 -22C34 -52 60 -10 0 30Z" fill="#ff6b8b" stroke={INK} strokeWidth={5} opacity={o} strokeLinejoin="round" />
);
export const Halo: React.FC<{x: number; y: number; s?: number; a?: number; o?: number}> = ({x, y, s = 1, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill="none" opacity={o}>
    <ellipse rx={70} ry={18} stroke={INK} strokeWidth={20} />
    <ellipse rx={70} ry={18} stroke="#ffd84a" strokeWidth={11} />
    <path d="M-60 -8Q-30 -20 4 -19" stroke="#fffbe0" strokeWidth={4} />
  </g>
);
