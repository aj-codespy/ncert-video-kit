// The cast and props of this film. People and places are painted (pictures.json); faces, tickets, ribbons and everything that moves is drawn here.
import React from 'react';
import {Glow, Layer, Pic, Txt as Txt0, back, blink, cl, ei, eio, eo, fly, fontFamily, hOf, kf, mix, pr, rnd, sn, type View} from '@kit';

export const INK = '#33221b',
  NAVY = '#1f3357',
  CORAL = '#e8503f',
  CREAM = '#fff8ea';
/** lettering never takes over the outline of the thing it is written on */
export const Txt: typeof Txt0 = (p: any) => (
  <g stroke="none">
    <Txt0 {...p} />
  </g>
);
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** shown from a to b, with a small pop at both ends */
export const span = (t: number, a: number, b = 1e9, d = 0.32) => (t < a || t > b ? 0 : Math.max(0, pr(t, a, a + d, back) * (1 - pr(t, b - 0.2, b, ei))));

/* ---- camera and sets: one view for the painting and for everything that stands in it, so nothing slides on its floor ---- */
export const cam = (t: number, stops: [number, number, number, number][], drift = 1): View => {
  const v = fly(t, stops, drift),
    z = Math.max(1.03, v.z),
    X = 1050 - 960 / z - 4,
    Y = 588 - 540 / z - 3;
  return {cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y), z, r: 0};
};
export const Paint0: React.FC<{id: string; op?: number}> = ({id, op}) => <Pic id={id} x={-96} y={-54} w={2112} op={op} />;
export const Set: React.FC<{id: string; v: View; children?: any; op?: number}> = ({id, v, children, op}) => (
  <Layer v={v}>
    <Paint0 id={id} op={op} />
    {children}
  </Layer>
);
/** the part of a painting below y again, in front of whoever stands behind it (the counter, the table) */
export const Below: React.FC<{id: string; y: number}> = ({id, y}) => (
  <g>
    <clipPath id={`bl${id}${y}`}>
      <rect x={-100} y={y} width={2120} height={1200} />
    </clipPath>
    <g clipPath={`url(#bl${id}${y})`}>
      <Paint0 id={id} />
    </g>
  </g>
);
export type Shot = {a: number; el: () => any; k?: 'iris' | 'push' | 'cut' | 'fade'; x?: number; y?: number; c?: string};
/** the shots of one scene, one after another */
export const Cuts: React.FC<{t: number; id: string; list: Shot[]}> = ({t, id, list}) => {
  let i = 0;
  list.forEach((s, k) => {
    if (t >= s.a) i = k;
  });
  const s = list[i],
    d = s.k === 'cut' ? 0 : s.k === 'push' ? 0.5 : 0.46,
    q = i ? (t - s.a) / d : 1;
  if (q >= 1) return <g key={i}>{s.el()}</g>;
  if (s.k === 'push') {
    const p = eio(q) * 1920;
    return (
      <g>
        <g transform={`translate(${-p} 0)`}>{list[i - 1].el()}</g>
        <g transform={`translate(${1920 - p} 0)`}>
          {s.el()}
          <rect x={-8} width={16} height={1080} fill="#fff" />
        </g>
      </g>
    );
  }
  if (s.k === 'fade')
    return (
      <g>
        {list[i - 1].el()}
        <g opacity={q}>{s.el()}</g>
      </g>
    );
  const r = eio(q) * 2200;
  return (
    <g>
      {list[i - 1].el()}
      <clipPath id={`ct${id}${i}`}>
        <circle cx={s.x ?? 960} cy={s.y ?? 540} r={r} />
      </clipPath>
      <circle cx={s.x ?? 960} cy={s.y ?? 540} r={r + 26} fill={s.c || '#fff'} />
      <g clipPath={`url(#ct${id}${i})`}>{s.el()}</g>
    </g>
  );
};

const stops = (id: string, c: string[], vert = true) => (
  <linearGradient id={id} key={id} x1="0" y1="0" x2={vert ? '0' : '1'} y2={vert ? '1' : '0'}>
    {c.map((q, i) => (
      <stop key={i} offset={i / (c.length - 1)} stopColor={q} />
    ))}
  </linearGradient>
);
const TONES: Record<string, string[]> = {
  coral: ['#ff9f8d', '#f4695b', '#ec5a4c', '#c8433a'],
  blue: ['#a9d8f7', '#62ade6', '#539fdb', '#3a7cb8'],
  lemon: ['#fff09a', '#fcd444', '#f6c72f', '#d9a017'],
  lilac: ['#e2d2fb', '#b79aeb', '#a988e2', '#8465c2'],
  ivory: ['#fffdf5', '#fbf0d8', '#f4e4c1', '#dcc593'],
  pale: ['#ffffff', '#fbe6df', '#f7dcd3', '#e6bfb3'],
};
export type Tone = 'coral' | 'blue' | 'lemon' | 'lilac' | 'ivory' | 'pale';
/** put one in every scene */
export const Paint: React.FC = () => (
  <defs>
    {Object.entries(TONES).map(([k, c]) => stops('q' + k, c))}
    {stops('qbrass', ['#ffeeb0', '#e7b64c', '#d9a23a', '#9c6a1c'])}
    {stops('qnavy', ['#5a7fb4', '#2f4f82', '#1f3763'])}
    {stops('qsteel', ['#ffffff', '#cfdbe3', '#a4b5c1', '#dfe8ed'])}
    {stops('qpaper', ['#fdf3dc', '#ecd3a4', '#dcbd85'], false)}
    {stops('qglass', ['#ffffff', '#cfeefa', '#e9f8fd'], false)}
    <radialGradient id="qmoon" cx=".38" cy=".32" r=".8">
      <stop offset="0" stopColor="#fffef2" />
      <stop offset=".55" stopColor="#fff1bd" />
      <stop offset="1" stopColor="#efc870" />
    </radialGradient>
    <radialGradient id="qcrust" cx=".5" cy=".5" r=".5">
      <stop offset=".8" stopColor="#f2b45c" />
      <stop offset=".93" stopColor="#e3963c" />
      <stop offset="1" stopColor="#b96a22" />
    </radialGradient>
  </defs>
);
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.24}) => (
  <g fill="#6a4a5e">
    <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} opacity={o * 0.6} />
    <ellipse cx={x} cy={y} rx={w * 0.72} ry={w * 0.085} opacity={o} />
  </g>
);

/* ---- people ---- */
export type Mood = 'calm' | 'smile' | 'happy' | 'proud' | 'shock' | 'worry' | 'think' | 'flat' | 'sly' | 'sour' | 'shout' | 'laugh';
type FaceMap = {
  e: [number, number, number, number][]; // eyes: x, y, half width, half height, in the picture's own pixels
  n: [number, number, number]; // nose: x, y, which way it points
  m: [number, number, number]; // mouth: x, y, width
  tilt?: number;
  side?: boolean; // a true side view: one eye, and a mouth that starts at the edge of the face
  who: 'girl' | 'cashier' | 'manager' | 'granny' | 'uncle' | 'cheer';
  foot: [number, number];
};
const WHO = {
  girl: {brow: '#2a211e', bw: 4.6, lash: true, lip: '#a4473f', shade: '#c17f52'},
  cashier: {brow: '#221d1c', bw: 7, lash: false, lip: '#8a4338', shade: '#a96f45'},
  manager: {brow: '#8b8a8c', bw: 7, lash: false, lip: '#9c5344', shade: '#c08058'},
  granny: {brow: '#a3a1a3', bw: 4.6, lash: true, lip: '#9a4644', shade: '#a26e4b'},
  uncle: {brow: '#221d1c', bw: 6.4, lash: false, lip: '#8f4a3b', shade: '#a96f45'},
  cheer: {brow: '#38231c', bw: 4.6, lash: true, lip: '#b04a48', shade: '#c17f52'},
};
export const FACES = {
  stride: {who: 'girl', e: [[314, 129, 8.5, 14]], n: [340, 150, 1], m: [337, 174, 24], side: true, foot: [285, 1112]},
  hold: {who: 'girl', e: [[177, 133, 12, 15], [221, 133, 8.6, 14]], n: [211, 155, 1], m: [202, 180, 30], foot: [185, 1140]},
  proud: {who: 'girl', e: [[222, 134, 12.5, 15], [282, 134, 12.5, 15]], n: [253, 157, 1], m: [252, 181, 34], foot: [310, 1140]},
  stunned: {who: 'girl', e: [[299, 131, 12, 15], [343, 131, 8.6, 14]], n: [333, 152, 1], m: [324, 177, 30], foot: [310, 1120]},
  point: {who: 'girl', e: [[356, 133, 12, 15], [403, 133, 9, 14]], n: [393, 156, 1], m: [383, 182, 30], foot: [310, 1115]},
  lounge: {who: 'girl', e: [[218, 111, 12, 14.5], [262, 101, 9, 14]], n: [257, 124, 1], m: [252, 148, 29], tilt: -13, foot: [512, 562]},
  scan: {who: 'cashier', e: [[283, 128, 9, 13], [329, 119, 12, 14]], n: [294, 152, -1], m: [317, 186, 24], tilt: -11, foot: [450, 1150]},
  folded: {who: 'cashier', e: [[150, 127, 12, 14], [197, 129, 9, 13]], n: [187, 150, 1], m: [186, 177, 26], tilt: 2, foot: [215, 1240]},
  offer: {who: 'manager', e: [[383, 126, 9, 13], [430, 126, 12, 14]], n: [396, 150, -1], m: [402, 180, 32], foot: [460, 1250]},
  sum: {who: 'manager', e: [[334, 136, 12, 13], [382, 138, 9, 12]], n: [371, 162, 1], m: [360, 190, 28], tilt: 3, foot: [230, 1170]},
  climb: {who: 'manager', e: [[240, 107, 8.5, 13]], n: [275, 128, 1], m: [268, 164, 25], side: true, foot: [100, 1235]},
  granny: {who: 'granny', e: [[186, 186, 9, 13], [236, 186, 12, 14]], n: [200, 210, -1], m: [204, 238, 28], foot: [235, 1225]},
  uncle: {who: 'uncle', e: [[50, 123, 8.5, 13], [96, 122, 12, 14]], n: [61, 147, -1], m: [70, 181, 28], tilt: -2, foot: [240, 1200]},
  cheer: {who: 'cheer', e: [[272, 256, 9, 14], [318, 256, 12, 15]], n: [284, 279, -1], m: [291, 301, 32], foot: [330, 1270]},
} satisfies Record<string, FaceMap>;
export type Pose = keyof typeof FACES;
const SKIN: Record<Pose, string> = {stride: '#dfa173', hold: '#dea16f', proud: '#e09e6c', stunned: '#e29d6c', point: '#e1a170', lounge: '#e1a06f', scan: '#cd9266', folded: '#cb9466', offer: '#dfa47a', sum: '#e1a37b', climb: '#e0a982', granny: '#c68d67', uncle: '#cc8f60', cheer: '#e1a472'};
// lid: how far the upper lid is down; up: eyebrow height; in: inner end of the eyebrow up (+) or down (-)
const LOOKS: Record<Mood, {lid?: number; up?: number; inn?: number; one?: number; big?: number; shut?: boolean; mouth: string}> = {
  calm: {up: 0.1, mouth: 'smile'},
  smile: {up: 0.4, mouth: 'wide'},
  happy: {up: 0.5, shut: true, mouth: 'open'},
  laugh: {up: 0.6, shut: true, mouth: 'big'},
  proud: {lid: 0.26, up: 0.6, mouth: 'smirk'},
  shock: {up: 1.3, big: 1.22, mouth: 'o'},
  worry: {up: 0.6, inn: 0.9, mouth: 'wave'},
  think: {up: 0.3, one: 0.9, mouth: 'aside'},
  flat: {lid: 0.2, mouth: 'line'},
  sly: {lid: 0.36, up: 0.2, one: 0.8, mouth: 'smirk'},
  sour: {lid: 0.16, inn: -0.7, up: -0.3, mouth: 'frown'},
  shout: {up: 0.8, mouth: 'shout'},
};
const LOOK_PINK = ['girl', 'cheer', 'granny'];
const Mouth: React.FC<{k: string; w: number; c: string; d: number; t: number}> = ({k, w, c, d, t}) => {
  const s = {stroke: c, strokeWidth: 4.4, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const},
    h = w / 2;
  if (k === 'open' || k === 'big' || k === 'talk') {
    const g = (k === 'big' ? 0.86 : k === 'talk' ? 0.25 + 0.35 * Math.abs(sn(t, 0.31)) : 0.6) * w;
    return (
      <g>
        <path d={`M${-h} -3Q0 3 ${h} -3Q${h * 0.8} ${g} 0 ${g}Q${-h * 0.8} ${g} ${-h} -3Z`} fill="#7a2430" stroke="#5a1f22" strokeWidth={2.6} strokeLinejoin="round" />
        <path d={`M${-h * 0.86} -1Q0 4 ${h * 0.86} -1L${h * 0.74} ${g * 0.28}Q0 ${g * 0.42} ${-h * 0.74} ${g * 0.28}Z`} fill="#fff" />
        <ellipse cy={g * 0.82} rx={h * 0.45} ry={g * 0.16} fill="#ef7d78" />
      </g>
    );
  }
  if (k === 'o') return <ellipse cy={3} rx={w * 0.2} ry={w * 0.27} fill="#7a2430" stroke="#5a1f22" strokeWidth={2.4} />;
  if (k === 'shout') return <ellipse cy={3} rx={w * 0.34} ry={w * (0.32 + 0.14 * Math.abs(sn(t, 0.34)))} fill="#7a2430" stroke="#5a1f22" strokeWidth={2.4} />;
  if (k === 'wave') return <path d={`M${-h * 0.8} 3q${h * 0.27} -8 ${h * 0.54} 0t${h * 0.54} 0t${h * 0.54} 0`} {...s} />;
  if (k === 'line') return <path d={`M${-h * 0.7} 0H${h * 0.7}`} {...s} />;
  if (k === 'aside') return <path d={`M${-h * 0.5 * d} 2Q${h * 0.2 * d} -4 ${h * 0.6 * d} -3`} {...s} />;
  if (k === 'frown') return <path d={`M${-h * 0.75} 6Q0 -7 ${h * 0.75} 6`} {...s} />;
  if (k === 'smirk') return <path d={`M${-h * 0.6 * d} 1Q${h * 0.2 * d} 10 ${h * 0.85 * d} -5`} {...s} />;
  return <path d={`M${-h * (k === 'wide' ? 1 : 0.8)} ${k === 'wide' ? -3 : 0}Q0 ${k === 'wide' ? 15 : 10} ${h * (k === 'wide' ? 1 : 0.8)} ${k === 'wide' ? -3 : 0}`} {...s} />;
};
/** one person's face, in the pixels of the pose it belongs to */
export const FaceOf: React.FC<{t: number; id: Pose; mood: Mood; lx?: number; ly?: number; shut?: number; seed?: number; talk?: boolean}> = ({t, id, mood, lx = 0, ly = 0, shut = 0, seed = 0.4, talk}) => {
  const f: FaceMap = FACES[id] as FaceMap,
    w = WHO[f.who],
    m = LOOKS[mood],
    d = f.n[2],
    skin = SKIN[id],
    tilt = f.tilt || 0,
    big = m.big || 1,
    closed = m.shut ? 1 : Math.max(shut, blink(t, seed));
  return (
    <g>
      {!f.side && LOOK_PINK.includes(f.who) && [0, 1].map((i) => <ellipse key={i} cx={f.e[i][0] + (i ? 4 : -4)} cy={f.e[i][1] + 27} rx={f.e[i][2] * 0.95} ry={6.5} fill="#f0685a" opacity={0.3} />)}
      {f.side && <ellipse cx={f.e[0][0] - 4} cy={f.e[0][1] + 29} rx={12} ry={7} fill="#f0685a" opacity={0.25} />}
      {f.e.map(([x, y, rx, ry], i) => {
        const inner = f.side ? d : Math.sign(f.n[0] - x) || 1,
          RX = rx * (big > 1 ? 1.12 : 1),
          RY = ry * big,
          cid = `ey${id}${i}${big > 1 ? 'b' : ''}`,
          ir = Math.min(RX * 0.78, 9.4) * (big > 1 ? 0.78 : 1),
          px = lx * RX * 0.4 + (f.side ? d * RX * 0.25 : d * RX * 0.1),
          py = ly * RY * 0.34 + 1,
          lid = m.lid || 0,
          raise = 7.5 + 7 * (m.up || 0) + (m.one && i === 0 ? m.one * 7 : 0),
          inn = (m.inn || 0) * 7,
          by = -RY - raise;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${tilt})`}>
            {closed > 0.85 ? (
              <path d={m.shut ? `M${-RX} 4Q0 ${-RY * 0.95} ${RX} 4` : `M${-RX} 1Q0 ${RY * 0.55} ${RX} 1`} stroke={INK} strokeWidth={4.2} fill="none" strokeLinecap="round" />
            ) : (
              <g>
                <clipPath id={cid}>
                  <ellipse rx={RX} ry={RY} />
                </clipPath>
                <g clipPath={`url(#${cid})`}>
                  <rect x={-RX} y={-RY} width={RX * 2} height={RY * 2} fill="#fffdf8" />
                  <ellipse cx={px} cy={py} rx={ir * (f.side ? 0.72 : 1)} ry={ir * 1.16} fill="#54301d" />
                  <ellipse cx={px} cy={py} rx={ir * 0.5} ry={ir * 0.62} fill="#1d1210" />
                  <circle cx={px + ir * 0.32} cy={py - ir * 0.45} r={ir * 0.3} fill="#fff" />
                  <rect x={-RX - 2} y={-RY - 2} width={RX * 2 + 4} height={2 + 2 * RY * Math.max(lid, closed)} fill={skin} />
                </g>
                <path
                  d={`M${-RX} ${mix(-RY * 0.1, 0, lid)}Q${-RX * 0.8} ${-RY + 2 * RY * lid} 0 ${-RY + 2 * RY * lid}Q${RX * 0.8} ${-RY + 2 * RY * lid} ${RX} ${mix(-RY * 0.1, 0, lid)}`}
                  stroke={INK}
                  strokeWidth={3.8}
                  fill="none"
                  strokeLinecap="round"
                />
                {w.lash && <path d={`M${-inner * RX * 0.95} ${-RY * 0.35 + RY * lid}l${-inner * 6} -5M${-inner * RX * 0.7} ${-RY * 0.72 + RY * lid * 1.4}l${-inner * 4} -6`} stroke={INK} strokeWidth={2.8} strokeLinecap="round" />}
                <path d={`M${-RX * 0.7} ${RY * 0.8}Q0 ${RY * 1.12} ${RX * 0.7} ${RY * 0.8}`} stroke={w.shade} strokeWidth={2} fill="none" strokeLinecap="round" />
              </g>
            )}
            <path d={`M${-inner * RX * 1.05} ${by + 4}Q${-inner * RX * 0.2} ${by - 5 - inn * 0.3} ${inner * RX * 0.9} ${by + 1 - inn}`} stroke={w.brow} strokeWidth={w.bw} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      {!f.side && <path d={`M${f.n[0] - d * 2} ${f.n[1] - 13}Q${f.n[0] + d * 9} ${f.n[1] + 1} ${f.n[0] - d * 3} ${f.n[1] + 3}`} stroke={w.shade} strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {f.side ? (
        <g transform={`translate(${f.m[0]} ${f.m[1]})`}>
          {['open', 'big', 'o', 'shout'].includes(m.mouth) || talk ? (
            <path d={`M${2 * d} -5Q${-f.m[2] * 0.5 * d} -4 ${-f.m[2] * 0.85 * d} -6Q${-f.m[2] * 0.6 * d} ${talk ? 4 + 7 * Math.abs(sn(t, 0.31)) : 12} ${-1 * d} 8Z`} fill="#7a2430" stroke="#5a1f22" strokeWidth={2.6} strokeLinejoin="round" />
          ) : (
            <path d={`M${0} 0Q${-f.m[2] * 0.4 * d} ${m.mouth === 'frown' || m.mouth === 'wave' ? -3 : 6} ${-f.m[2] * 0.85 * d} ${m.mouth === 'frown' || m.mouth === 'wave' ? 5 : m.mouth === 'line' ? 1 : -6}`} stroke={w.lip} strokeWidth={4.4} fill="none" strokeLinecap="round" />
          )}
        </g>
      ) : (
        <g transform={`translate(${f.m[0]} ${f.m[1]}) rotate(${tilt})`}>
          <Mouth k={talk && !['big', 'shout', 'o'].includes(m.mouth) ? 'talk' : m.mouth} w={f.m[2]} c={w.lip} d={d} t={t} />
        </g>
      )}
    </g>
  );
};
const RULER = 1141;
/** x, y = the point on the floor between the feet; h = how tall the girl would stand there. Everybody keeps their real size next to her. */
export const Who: React.FC<{t: number; id: Pose; x: number; y: number; h: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; shut?: number; o?: number; seed?: number; talk?: boolean; shade?: boolean; sq?: number}> = ({
  t, id, x, y, h, mood = 'calm', lx = 0, ly = 0, a = 0, flip, shut, o = 1, seed = 0.4, talk, shade = true, sq = 0,
}) => {
  if (o <= 0) return null;
  const f = FACES[id],
    W = {stride: 610, hold: 588, proud: 643, stunned: 681, point: 638, lounge: 1023, scan: 627, folded: 461, offer: 662, sum: 545, climb: 547, granny: 597, uncle: 488, cheer: 686}[id],
    k = h / RULER,
    br = 1 + sn(t, 3.1, seed) * 0.0035 - sq;
  return (
    <g opacity={o}>
      {shade && id !== 'lounge' && id !== 'climb' && id !== 'cheer' && <Shade x={x} y={y + 4} w={k * 290} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * br}) translate(${-f.foot[0]} ${-f.foot[1]})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <FaceOf t={t} id={id} mood={mood} lx={flip ? -lx : lx} ly={ly} shut={shut} seed={seed} talk={talk} />
      </g>
    </g>
  );
};
/** where a pixel of somebody's picture is, when they stand at x, y with height h */
export const hand = (id: Pose, x: number, y: number, h: number, px: number, py: number, flip = false): [number, number] => {
  const f = FACES[id],
    k = h / RULER;
  return [x + (flip ? -1 : 1) * (px - f.foot[0]) * k, y + (py - f.foot[1]) * k];
};

/* ---- money and tags ---- */
export const rs = (n: number) => '₹' + String(Math.round(n)).replace(/(\d)(?=(\d\d\d)$)/, '$1,');
const wide = (s: string, z: number) => [...s].reduce((n, c) => n + (/[MWmw%]/.test(c) ? 0.92 : /[iIl.,:!' ]/.test(c) ? 0.34 : /[A-Z]/.test(c) ? 0.76 : /[0-9₹]/.test(c) ? 0.66 : 0.6), 0) * z;
/** a white price card */
export const Price: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; bg?: string; r?: number; children: string}> = ({t, a, b, x, y, s = 60, c = NAVY, bg = '#fff', r = 0, children}) => {
  const p = span(t, a, b);
  if (p <= 0) return null;
  const w = wide(children, s) + s * 0.9;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + sn(t, 3.7) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 5} y={-s * 0.78 + 8} width={w} height={s * 1.56} rx={s * 0.3} fill="#6a4a5e" opacity={0.25} />
      <rect x={-w / 2} y={-s * 0.78} width={w} height={s * 1.56} rx={s * 0.3} fill={bg} stroke={INK} strokeWidth={s * 0.075} />
      <Txt x={0} y={s * 0.355} s={s} c={c}>
        {children}
      </Txt>
    </g>
  );
};
export const tagW = (s: string) => Math.max(wide(s, 34) + 62, 104);
/** the small tag on a string that says what a percentage is a percentage of. turn: 0 = its back, 1 = its words */
export const OfTag: React.FC<{t: number; x: number; y: number; s?: number; text: string; turn?: number; from?: [number, number]; swing?: number; p?: number}> = ({t, x, y, s = 1, text, turn = 1, from, swing = 1, p = 1}) => {
  if (p <= 0) return null;
  const f = 34,
    w = tagW(text),
    k = Math.cos((1 - turn) * Math.PI),
    ask = text === 'of ?',
    a = sn(t, 2.3, x * 0.001) * 4 * swing;
  return (
    <g>
      {from && <path d={`M${from[0]} ${from[1]}Q${(from[0] + x) / 2 + 8} ${(from[1] + y) / 2 + 22 * s} ${x} ${y}`} stroke={INK} strokeWidth={3.4 * s} fill="none" strokeLinecap="round" />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * p})`}>
        <g transform={`translate(0 34) scale(${Math.abs(k) < 0.05 ? 0.05 : k} 1)`}>
          <path d={`M-16 -36H16L${w / 2} -12V30Q${w / 2} 36 ${w / 2 - 6} 36H${-w / 2 + 6}Q${-w / 2} 36 ${-w / 2} 30V-12Z`} fill={k > 0 ? (ask ? '#ffe27a' : '#fff') : '#f3dcae'} stroke={INK} strokeWidth={4.4} strokeLinejoin="round" />
          <circle cy={-22} r={6} fill={INK} />
          {k > 0 && (
            <Txt x={0} y={21} s={f} c={ask ? '#b8351f' : NAVY}>
              {text}
            </Txt>
          )}
        </g>
      </g>
    </g>
  );
};

/* ---- the tickets: every discount is one of them ---- */
export type TMood = 'smile' | 'joy' | 'shock' | 'sad' | 'sly' | 'sleep' | 'think';
export const Ticket: React.FC<{
  t: number; x: number; y: number; s?: number; c?: Tone; num?: string; tag?: string | null; turn?: number; at?: [number, number]; side?: 1 | -1; mood?: TMood; go?: number; arms?: number | [number, number]; look?: number; a?: number; seed?: number; snip?: number; p?: number; sit?: boolean; arrow?: number;
}> = ({t, x, y, s = 1, c = 'coral', num = '50%', tag = 'of ?', turn = 1, at, side = 1, mood = 'smile', go = 0, arms = 0, look = 0, a = 0, seed = 0, snip, p = 1, sit, arrow = 0}) => {
  if (p <= 0) return null;
  const ph = (t * 2.3 + seed) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 7 * go + sn(t, 2.1, seed) * 1.6,
    shut = mood === 'joy' || mood === 'sleep' ? 1 : blink(t, seed * 1.7 + 0.3),
    [al, ar] = typeof arms === 'number' ? [arms, arms] : arms,
    dark = c === 'coral' ? '#7d1f19' : c === 'blue' ? '#173f68' : c === 'lemon' ? '#6b4700' : c === 'lilac' ? '#3f2a78' : '#8a2f22',
    hy = (v: number) => mix(-50, -138, v) - bob;
  const eye = (d: number) =>
    shut > 0.7 ? (
      <path key={d} d={`M${d * 21 - 10} -104q10 ${mood === 'joy' ? -13 : 9} 20 0`} stroke={INK} strokeWidth={4.4} fill="none" strokeLinecap="round" />
    ) : (
      <g key={d}>
        <ellipse cx={d * 21} cy={-106} rx={11.5} ry={mood === 'shock' ? 17 : 14} fill="#fff" stroke={INK} strokeWidth={3.4} />
        <circle cx={d * 21 + look * 5} cy={-104} r={mood === 'shock' ? 4.6 : 6.4} fill={INK} />
        <circle cx={d * 21 + look * 5 + 2.4} cy={-107} r={2.2} fill="#fff" />
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) scale(${s * p}) rotate(${a})`}>
      {!sit && <Shade x={0} y={3} w={54} o={0.22} />}
      {[-1, 1].map((d) => {
        const q = ph + (d > 0 ? Math.PI : 0),
          fx = sit ? d * 26 + 30 : d * 24 + Math.sin(q) * 15 * go,
          fy = sit ? -4 + sn(t, 1.3, d * 0.2) * 3 : -Math.max(0, Math.cos(q)) * 12 * go;
        return (
          <g key={d}>
            <path d={`M${d * 22} ${-36 - bob}L${fx} ${fy - 7}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <path d={`M${fx - 9} ${fy}Q${fx - 10} ${fy - 13} ${fx + 3} ${fy - 13}Q${fx + 19} ${fy - 11} ${fx + 19} ${fy}Z`} fill="#fff" stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
          </g>
        );
      })}
      <path d={`M-58 ${-86 - bob}Q-88 ${(hy(al) - 86 - bob) / 2 + 6} ${mix(-84, -92, al)} ${hy(al)}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      <g transform={`translate(0 ${-bob}) rotate(${sn(t, 2.7, seed) * 1.6})`}>
        <path d={`M-62 -148H62V-104A14 14 0 0 0 62 -76V-32H-62V-76A14 14 0 0 0 -62 -104Z`} fill={`url(#q${c})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-50 -80H50" stroke="#fff" strokeWidth={3} strokeDasharray="6 7" opacity={0.75} />
        <path d="M-54 -141H30" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        {[-1, 1].map(eye)}
        {mood === 'shock' ? (
          <ellipse cy={-88} rx={5} ry={6} fill={INK} />
        ) : (
          <path d={mood === 'sad' ? 'M-9 -86Q0 -94 9 -86' : mood === 'sleep' ? 'M-5 -88H5' : mood === 'think' ? 'M-7 -88L8 -91' : 'M-10 -92Q0 -82 10 -92'} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
        )}
        {mood === 'sad' && <path d="M-33 -124l16 -7M33 -124l-16 -7" stroke={INK} strokeWidth={4} strokeLinecap="round" />}
        {mood === 'sly' && <path d="M-32 -127l20 5M32 -131l-20 1" stroke={INK} strokeWidth={4} strokeLinecap="round" />}
        <text textAnchor="middle" x={arrow ? 12 : 0} y={-41} fontFamily={fontFamily} fontWeight={800} fontSize={arrow ? 36 : 43} fill="#fff" stroke={dark} strokeWidth={7} strokeLinejoin="round" paintOrder="stroke">
          {num}
        </text>
        {arrow !== 0 && <path transform={`translate(-42 -54) scale(1 ${arrow})`} d="M0 -14L12 1H5V13H-5V1H-12Z" fill="#fff" stroke={dark} strokeWidth={4} paintOrder="stroke" strokeLinejoin="round" />}
      </g>
      <g>
        <path d={`M58 ${-86 - bob}Q88 ${(hy(ar) - 86 - bob) / 2 + 6} ${mix(84, 92, ar)} ${hy(ar)}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
        {[[-1, al], [1, ar]].map(([d, v]) => (
          <circle key={d} cx={d * mix(84, 92, v)} cy={hy(v)} r={10} fill="#fff" stroke={INK} strokeWidth={3.6} />
        ))}
      </g>
      {snip !== undefined && <Scissors x={-side * mix(84, 92, side > 0 ? al : ar)} y={hy(side > 0 ? al : ar) - 6} s={0.6} open={snip} a={-side * 24} />}
      {tag && <OfTag t={t} x={at ? at[0] : side * (72 + tagW(tag) / 2)} y={at ? at[1] : -104} text={tag} turn={turn} from={[side * 56, -136 - bob]} />}
    </g>
  );
};
export const Scissors: React.FC<{x: number; y: number; s?: number; open: number; a?: number}> = ({x, y, s = 1, open, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <g key={d} transform={`rotate(${d * (3 + 24 * open)})`}>
        <path d={`M${-d * 3} 8L${d * 11} -128Q${d * 0} -140 ${-d * 7} -124L${-d * 11} 0Z`} fill="url(#qsteel)" />
        <path d={`M${-d * 8} 4Q${-d * 12} 34 ${-d * 22} 46`} strokeWidth={16} fill="none" strokeLinecap="round" />
        <path d={`M${-d * 8} 4Q${-d * 12} 34 ${-d * 22} 46`} strokeWidth={8} stroke="#f4695b" fill="none" strokeLinecap="round" />
        <ellipse cx={-d * 28} cy={72} rx={22} ry={28} fill="none" strokeWidth={19} />
        <ellipse cx={-d * 28} cy={72} rx={22} ry={28} fill="none" stroke="#f4695b" strokeWidth={10} />
      </g>
    ))}
    <circle r={7} fill="url(#qbrass)" />
  </g>
);

/* ---- the ribbon that is a price, and the elastic tape that is one hundred percent ---- */
export const Band: React.FC<{t: number; x: number; y: number; w: number; h: number; c?: Tone; a?: number; cutL?: boolean; cutR?: boolean; text?: string; tx?: number; s?: number; o?: number}> = ({t, x, y, w, h, c = 'coral', a = 0, cutL, cutR, text, tx, s, o = 1}) => {
  if (w < 1) return null;
  const z = Math.min(12, w / 6),
    r = cutR ? `L${w - z} ${h * 0.25}L${w} ${h * 0.5}L${w - z} ${h * 0.75}L${w} ${h}` : `L${w} ${h}`,
    l = cutL ? `L${z} ${h * 0.75}L0 ${h * 0.5}L${z} ${h * 0.25}Z` : 'Z',
    fs = s ?? h * 0.6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <rect x={4} y={9} width={Math.max(1, w)} height={h} fill="#6a4a5e" opacity={0.2} />
      <path d={`M0 0L${w} 0${r}L0 ${h}${l}`} fill={`url(#q${c})`} stroke={INK} strokeWidth={4.6} strokeLinejoin="round" />
      <path d={`M${z + 2} ${h * 0.13}H${Math.max(z + 3, w - z - 2)}M${z + 2} ${h * 0.87}H${Math.max(z + 3, w - z - 2)}`} stroke="#fff" strokeWidth={3} strokeDasharray="9 8" opacity={0.75} />
      {text && w > wide(text, fs) + 10 && (
        <text x={tx ?? w / 2} y={h / 2 + fs * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={fs} fill="#fff" stroke={c === 'lemon' ? '#7a5200' : c === 'blue' ? '#1c4a78' : c === 'pale' ? '#9b5a4c' : '#8e241c'} strokeWidth={fs * 0.2} strokeLinejoin="round" paintOrder="stroke">
          {text}
        </text>
      )}
    </g>
  );
};
export const Tape: React.FC<{t: number; x: number; y: number; w: number; tag?: string; h?: number; tagS?: number; tagDy?: number; mark?: number; o?: number}> = ({t, x, y, w, tag, h = 46, tagS = 1.15, tagDy = -4, mark, o = 1}) => {
  if (w < 4) return null;
  const n = w > 1000 ? 5 : 10;
  return (
    <g opacity={o}>
      <rect x={x + 3} y={y + 7} width={w} height={h} rx={6} fill="#6a4a5e" opacity={0.2} />
      <rect x={x} y={y} width={w} height={h} rx={6} fill="#fff3c4" stroke={INK} strokeWidth={4.4} />
      {[...Array(100 / n + 1)].map((_, i) => {
        const q = (i * n) / 100,
          big = i * n === 50 || i * n === 0 || i * n === 100;
        return <path key={i} d={`M${x + 3 + (w - 6) * q} ${y + h}v${-(big ? h * 0.42 : (i * n) % 10 ? h * 0.18 : h * 0.28)}`} stroke={big ? CORAL : INK} strokeWidth={big ? 5 : 3} />;
      })}
      {w > 210 &&
        [0, 50, 100].map((q) => (
          <Txt key={q} x={x + 14 + ((w - 28) * q) / 100} y={y + h * 0.55} s={Math.min(h * 0.52, 26)} c={INK} anchor={q === 0 ? 'start' : q === 100 ? 'end' : 'middle'}>
            {q + '%'}
          </Txt>
        ))}
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${x + w * i} ${y + h / 2})`} stroke={INK} strokeWidth={4}>
          <rect x={-10} y={-h * 0.72} width={20} height={h * 1.7} rx={7} fill="url(#qbrass)" />
          <circle cy={-h * 0.38} r={3.4} fill={INK} stroke="none" />
          <path d={`M-6 ${h * 0.72}H6`} />
        </g>
      ))}
      {mark !== undefined && mark > 0 && <path d={`M${x + w * mark} ${y - 16}l-13 -20h26z`} fill={CORAL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {tag && <OfTag t={t} x={x + w + 22 + (tagW(tag) / 2) * tagS} y={y + tagDy} text={tag} s={tagS} from={[x + w, y + 4]} />}
    </g>
  );
};
/** cut: when the scissors close; to: rupees left; snap: when the tape has let go and grips the shorter ribbon; tag: what the tape measures from then on */
export type Step = {cut: number; to: number; snap?: number; note?: string; gone?: number};
export const Rig: React.FC<{t: number; x: number; y: number; px: number; start: number; roll: number; clip: number; c?: Tone; h?: number; steps: Step[]; floor: number; ghost?: boolean; tagS?: number; numS?: number; tape?: boolean; tapeH?: number; fade?: number}> = ({
  t, x, y, px, start, roll, clip, c = 'coral', h = 110, steps, floor, ghost = true, tagS, numS, tape = true, tapeH = 46, fade = 0.35,
}) => {
  let left = start,
    whole = start;
  const drops: any[] = [];
  steps.forEach((s, i) => {
    const from = i ? steps[i - 1].to : start;
    if (t >= s.cut) {
      left = s.to;
      const q = cl((t - s.cut) / 0.55),
        f = q * q,
        after = t - s.cut - 0.55,
        hop = after > 0 && after < 0.4 ? Math.sin((after / 0.4) * Math.PI) * 14 : 0,
        o = s.gone ? 1 - pr(t, s.gone, s.gone + fade) : 1;
      if (o > 0) drops.push(<Band key={i} t={t} x={x + s.to * px + 20 * q} y={mix(y, floor - h, f) - hop} w={(from - s.to) * px} h={h} c="pale" cutL cutR={false} a={Math.sin(q * Math.PI) * 5} o={o * 0.96} text={'−' + rs(from - s.to)} s={numS ? numS * 0.8 : h * 0.5} />);
    }
    if (s.snap && t >= s.snap) whole = s.to;
  });
  const next = steps.find((s) => t < s.cut)?.to; // the amount is written in the middle of the part that will stay
  const W = start * px * pr(t, roll, roll + 0.75, eo);
  // the tape: grips, lets go after a cut, lies rolled up for a moment, grips again
  const keys: [number, number][] = [[clip, 0], [clip + 0.4, start * px]];
  steps.forEach((s, i) => {
    if (!s.snap) return;
    const from = (i ? steps[i - 1].to : start) * px;
    keys.push([Math.max(s.cut + 0.25, s.snap - 0.75), from], [Math.max(s.cut + 0.5, s.snap - 0.45), 34], [s.snap, 34], [s.snap + 0.2, s.to * px * 1.03], [s.snap + 0.36, s.to * px]);
  });
  const tw = t < clip ? 0 : kf(t, keys);
  const loose = steps.some((s) => s.snap && t > Math.max(s.cut + 0.3, s.snap - 0.7) && t < s.snap);
  return (
    <g>
      {ghost && t > roll + 0.75 && left < start && <rect x={x} y={y} width={start * px} height={h} rx={4} fill="#fff" fillOpacity={0.28} stroke={NAVY} strokeWidth={4} strokeDasharray="5 13" strokeLinecap="round" opacity={0.75} />}
      {drops}
      <Band t={t} x={x} y={y} w={Math.min(W, left * px)} h={h} c={c} cutR={left < start} text={W >= left * px - 2 ? rs(left) : undefined} tx={((next ?? left) * px) / 2} s={numS} />
      {tape && t >= clip && <Tape t={t} x={x} y={y - tapeH - 14} w={tw} h={tapeH} tagS={tagS} tag={loose ? undefined : 'of ' + rs(whole)} />}
    </g>
  );
};
/** scissors that come down on a cut */
export const SnipAt: React.FC<{t: number; cut: number; x: number; y: number; s?: number}> = ({t, cut, x, y, s = 0.8}) => {
  if (t < cut - 0.75 || t > cut + 0.55) return null;
  const k = pr(t, cut - 0.75, cut - 0.35, eo) * (1 - pr(t, cut + 0.18, cut + 0.55, ei));
  return <Scissors x={x} y={y + (1 - k) * 260} s={s} open={kf(t, [[cut - 0.4, 0.2], [cut - 0.15, 1], [cut, 0], [cut + 0.2, 0.1]])} />;
};

/* ---- things she buys ---- */
export const Telescope: React.FC<{t: number; x: number; y: number; s?: number; a?: number; eye?: number; look?: number; legs?: boolean}> = ({t, x, y, s = 1, a = 0, eye = 0, look = 0, legs}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {legs && <path d="M0 0L-60 170M0 0L60 170M0 0L4 176" strokeWidth={11} strokeLinecap="round" />}
    {legs && <path d="M0 0L-60 170M0 0L60 170M0 0L4 176" strokeWidth={4} stroke="#d9a23a" strokeLinecap="round" />}
    <g transform={`rotate(${a})`}>
      <rect x={-172} y={-17} width={60} height={34} rx={6} fill="url(#qbrass)" />
      <rect x={-118} y={-25} width={96} height={50} rx={7} fill="url(#qnavy)" />
      <rect x={-28} y={-33} width={120} height={66} rx={8} fill="url(#qnavy)" />
      <rect x={-34} y={-37} width={20} height={74} rx={6} fill="url(#qbrass)" />
      <rect x={82} y={-43} width={30} height={86} rx={9} fill="url(#qbrass)" />
      <path d="M-14 -20H74" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} />
      {eye > 0 && (
        <g transform={`translate(112 0) scale(${0.45 + 0.2 * eye} 1)`}>
          <ellipse rx={36} ry={40} fill="url(#qglass)" />
          <ellipse cx={look * 10} rx={16 * eye} ry={18 * eye} fill="#54301d" stroke="none" />
          <circle cx={look * 10 + 6} cy={-7} r={5} fill="#fff" stroke="none" />
          <rect x={-36} y={-42} width={72} height={84 * blink(t, 0.7)} rx={20} fill="#e7b64c" stroke="none" />
        </g>
      )}
    </g>
  </g>
);
export const Moon: React.FC<{t: number; x: number; y: number; r?: number; cord?: number; base?: boolean; face?: 'sleep' | 'smile' | null; label?: number}> = ({t, x, y, r = 80, cord = 0, base, face = 'sleep', label}) => (
  <g>
    <Glow x={x} y={y} r={r * 2.5} c="#fff0a8" o={0.75 + 0.08 * sn(t, 2.2)} />
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 3.4) * 2})`} stroke={INK} strokeWidth={r * 0.05} strokeLinejoin="round">
      {cord > 0 && <path d={`M0 ${-r}V${-r - cord}`} strokeWidth={r * 0.06} />}
      {cord > 0 && <rect x={-r * 0.22} y={-r * 1.18} width={r * 0.44} height={r * 0.26} rx={r * 0.06} fill="url(#qbrass)" />}
      {base && <path d={`M${-r * 0.5} ${r * 1.22}L${-r * 0.32} ${r * 0.86}H${r * 0.32}L${r * 0.5} ${r * 1.22}Z`} fill="url(#qbrass)" />}
      <circle r={r} fill="url(#qmoon)" />
      <g fill="#e8c67c" stroke="none" opacity={0.75}>
        <circle cx={-r * 0.5} cy={-r * 0.42} r={r * 0.17} />
        <circle cx={r * 0.55} cy={-r * 0.3} r={r * 0.12} />
        <circle cx={r * 0.42} cy={r * 0.56} r={r * 0.2} />
        <circle cx={-r * 0.6} cy={r * 0.38} r={r * 0.1} />
      </g>
      {face && (
        <g strokeLinecap="round" fill="none" strokeWidth={r * 0.06}>
          <path d={face === 'sleep' ? `M${-r * 0.36} 0q${r * 0.13} ${r * 0.12} ${r * 0.26} 0M${r * 0.1} 0q${r * 0.13} ${r * 0.12} ${r * 0.26} 0` : `M${-r * 0.36} 0q${r * 0.13} ${-r * 0.16} ${r * 0.26} 0M${r * 0.1} 0q${r * 0.13} ${-r * 0.16} ${r * 0.26} 0`} />
          <path d={`M${-r * 0.12} ${r * 0.26}q${r * 0.12} ${r * 0.12} ${r * 0.24} 0`} />
        </g>
      )}
    </g>
    {label !== undefined && (
      <g transform={`translate(${x + r * 0.72} ${y + r * 0.62})`}>
        <path d="M0 0Q10 24 24 40" stroke={INK} strokeWidth={4} fill="none" />
      </g>
    )}
  </g>
);
/** the hammock, hung from (ax, ay) to (bx, by). fold: 0 = open, 1 = it hugs whoever is in it */
export const Hammock: React.FC<{t: number; ax: number; ay: number; bx: number; by: number; sag?: number; fold?: number; children?: any}> = ({t, ax, ay, bx, by, sag = 250, fold = 0, children}) => {
  const w = bx - ax,
    sw = sn(t, 3.8) * 6,
    x0 = ax + w * 0.16,
    x1 = bx - w * 0.16,
    top = ay + sag * 0.42,
    low = ay + sag * 1.52,
    m = (ax + bx) / 2,
    lift = fold * 178,
    n = 7;
  return (
    <g transform={`translate(${sw} 0)`} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 0, 1].map((d) => (
        <g key={d} stroke={INK} strokeWidth={7}>
          <path d={`M${ax - sw} ${ay}L${x0} ${top + d * 13}M${bx - sw} ${by}L${x1} ${top + d * 13}`} />
          <path d={`M${ax - sw} ${ay}L${x0} ${top + d * 13}M${bx - sw} ${by}L${x1} ${top + d * 13}`} stroke="#f3dcae" strokeWidth={3} />
        </g>
      ))}
      <path d={`M${x0} ${top - 16}Q${m} ${low - 130} ${x1} ${top - 16}Q${m} ${low + 30} ${x0} ${top - 16}Z`} fill="#c8433a" stroke={INK} strokeWidth={5} />
      {children}
      <clipPath id="hamf">
        <path d={`M${x0} ${top - 10}Q${m} ${low - 6 - lift * 1.9} ${x1} ${top - 10}C${x1 - w * 0.1} ${low + 66} ${x0 + w * 0.1} ${low + 66} ${x0} ${top - 10}Z`} />
      </clipPath>
      <g clipPath="url(#hamf)">
        <rect x={x0 - 10} y={top - 260} width={x1 - x0 + 20} height={700} fill="#fff4e0" />
        {[...Array(n)].map((_, i) => {
          const q = x0 + ((x1 - x0) * (i + 0.5)) / n,
            W = (x1 - x0) / n / 4;
          return <path key={i} d={`M${q - W} ${top - 260}Q${mix(q, m, 0.12) - W} ${low} ${mix(q, m, 0.3) - W * 0.6} ${low + 200}H${mix(q, m, 0.3) + W * 0.6}Q${mix(q, m, 0.12) + W} ${low} ${q + W} ${top - 260}Z`} fill="#f4695b" />;
        })}
        <path d={`M${x0} ${top - 2}C${x0 + w * 0.1} ${low + 66} ${x1 - w * 0.1} ${low + 66} ${x1} ${top - 2}`} stroke="#8d3a30" strokeWidth={50} fill="none" opacity={0.2} />
      </g>
      <path d={`M${x0} ${top - 10}Q${m} ${low - 6 - lift * 1.9} ${x1} ${top - 10}C${x1 - w * 0.1} ${low + 66} ${x0 + w * 0.1} ${low + 66} ${x0} ${top - 10}Z`} fill="none" stroke={INK} strokeWidth={5} />
      {[x0, x1].map((q) => (
        <rect key={q} x={q - 9} y={top - 34} width={18} height={54} rx={8} fill="url(#qbrass)" stroke={INK} strokeWidth={4.4} />
      ))}
    </g>
  );
};
/** the same hammock rolled up, for the trolley */
const Roll0: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-100} y={-34} width={200} height={68} rx={30} fill="#fff4e0" />
    {[-62, -20, 22, 64].map((q) => (
      <rect key={q} x={q - 11} y={-33} width={22} height={66} fill="#f4695b" stroke="none" />
    ))}
    <rect x={-100} y={-34} width={200} height={68} rx={30} fill="none" />
    <ellipse cx={-84} rx={17} ry={33} fill="#ffe3cf" />
    <path d="M-84 -16a9 16 0 1 0 6 18" fill="none" strokeWidth={4} />
  </g>
);
/** x = the handle, y = the floor. len = how long the basket is. load = what is in it already, 0 to 3 */
export const Trolley: React.FC<{t: number; x: number; y: number; s?: number; len?: number; run?: number; load?: number; hy?: number}> = ({t, x, y, s = 1, len = 420, run = 0, load = 0, hy = 300}) => {
  const n = Math.round(len / 34);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <Shade x={len / 2 + 30} y={0} w={len * 0.56} o={0.2} />
      {load > 0 && <Telescope t={t} x={len * 0.36 + 40} y={-262 - (1 - Math.min(1, load)) * 200} s={1.05} a={-38} eye={0.9} look={sn(t, 5) * 0.8} />}
      {load > 1 && <Moon t={t} x={len * 0.62 + 40} y={-272} r={62} face="sleep" />}
      {load > 2 && <Roll0 x={len * 0.8 + 20} y={-252} s={0.8} />}
      <path d={`M34 ${-hy + 14}L64 -112L74 -50H${len + 10}`} stroke={INK} strokeWidth={15} fill="none" />
      <path d={`M34 ${-hy + 14}L64 -112L74 -50H${len + 10}`} stroke="#c9d6de" strokeWidth={6} fill="none" />
      <path d={`M52 -236H${len + 60}L${len + 14} -98H78Z`} fill="#eef6fa" fillOpacity={0.42} stroke={INK} strokeWidth={8} />
      <g stroke="#8fa3b0" strokeWidth={4}>
        {[...Array(n)].map((_, i) => {
          const q = (i + 1) / (n + 1);
          return <path key={i} d={`M${mix(52, len + 60, q)} -232L${mix(78, len + 14, q)} -102`} />;
        })}
        <path d={`M62 -190H${len + 44}M70 -144H${len + 29}`} />
      </g>
      <path d={`M52 -236H${len + 60}`} stroke={INK} strokeWidth={15} />
      <path d={`M52 -236H${len + 60}`} stroke="url(#qbrass)" strokeWidth={8} />
      <rect x={-8} y={-hy - 10} width={62} height={26} rx={13} fill="url(#qcoral)" stroke={INK} strokeWidth={5} />
      {[96, len - 20].map((q) => (
        <g key={q} transform={`translate(${q} -23) rotate(${run / 0.4})`}>
          <circle r={23} fill="#4d5b69" stroke={INK} strokeWidth={5} />
          <circle r={9} fill="url(#qsteel)" stroke={INK} strokeWidth={3} />
          <path d="M0 -18V-10M0 10V18M-18 0H-10M10 0H18" stroke="#c9d6de" strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};
/** a paper bag. open: 1 = wide open, 0 = its top folded down */
export const Bag: React.FC<{t: number; x: number; y: number; s?: number; open: number; children?: any; mood?: 'happy' | 'sad' | null}> = ({t, x, y, s = 1, open, children, mood}) => {
  const h = mix(212, 290, open),
    g = 26 * open;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      {open > 0.05 && <path d={`M-104 ${-h}Q0 ${-h - g * 2} 104 ${-h}Q0 ${-h + g * 2} -104 ${-h}Z`} fill="#b98f58" />}
      {children}
      <path d={`M-104 ${-h}Q0 ${-h + g * 2} 104 ${-h}L96 0H-96Z`} fill="url(#qpaper)" />
      <path d={`M70 ${-h + g * 0.6}L64 0`} strokeWidth={3} opacity={0.35} />
      {open < 0.95 && (
        <g transform={`translate(0 ${-h})`}>
          <path d={`M-105 0H105L101 ${(1 - open) * 58}H-101Z`} fill="#f7e2b8" />
          <path d={`M-20 ${(1 - open) * 40}h40`} strokeWidth={4} stroke={CORAL} opacity={1 - open} />
        </g>
      )}
      <path d="M0 -112C-14 -134 -46 -118 -30 -92C-22 -78 -8 -70 0 -60C8 -70 22 -78 30 -92C46 -118 14 -134 0 -112Z" fill="#f4695b" strokeWidth={4} />
      {mood && (
        <g fill="none" strokeWidth={4} strokeLinecap="round">
          <path d={mood === 'sad' ? 'M-16 -100q5 5 10 0M6 -100q5 5 10 0M-7 -82q7 -6 14 0' : 'M-16 -98q5 -7 10 0M6 -98q5 -7 10 0M-8 -88q8 9 16 0'} />
        </g>
      )}
    </g>
  );
};
export const Till: React.FC<{t: number; x: number; y: number; s?: number; text?: string; beep?: number; turned?: boolean}> = ({t, x, y, s = 1, text, beep = 0, turned}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-96} y={-34} width={192} height={34} rx={8} fill="url(#qbrass)" />
    <path d="M-16 -34V-60H16V-34" fill="url(#qsteel)" />
    <rect x={-104} y={-176} width={208} height={120} rx={14} fill={turned ? 'url(#qivory)' : 'url(#qnavy)'} />
    {!turned && <rect x={-90} y={-162} width={180} height={92} rx={8} fill={beep > 0 ? '#c9f7df' : '#eaf6fb'} strokeWidth={3} />}
    {!turned && text && (
      <Txt x={0} y={-102} s={42} c={NAVY}>
        {text}
      </Txt>
    )}
    {beep > 0 && [0, 1].map((i) => <circle key={i} cy={-116} r={130 + i * 40 + (1 - beep) * 60} fill="none" stroke="#fff" strokeWidth={9} opacity={beep * 0.8} />)}
  </g>
);
export const Scanner: React.FC<{x: number; y: number; s?: number; a?: number; on?: number}> = ({x, y, s = 1, a = 0, on = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {on > 0 && <path d="M-54 -8L-250 -84V90L-54 12Z" fill="#ff6a5c" opacity={0.42 * on} stroke="none" />}
    <path d="M-6 6L10 74H36L26 4Z" fill="url(#qnavy)" />
    <rect x={-58} y={-22} width={100} height={42} rx={14} fill="url(#qivory)" />
    <rect x={-64} y={-15} width={16} height={28} rx={5} fill="#ff6a5c" />
  </g>
);

/* ---- the shop's own small characters ---- */
export const Pigeon: React.FC<{t: number; x: number; y: number; s?: number; tie?: number; look?: number; away?: boolean}> = ({t, x, y, s = 1, tie = 0, look = 1, away}) => {
  const n = sn(t, 1.6) > 0.8 ? 6 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${away ? -s : s} ${s})`} stroke={INK} strokeWidth={4.4} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-8 -12V0M10 -12V0M-16 0H0M2 0H18" stroke="#e8683f" strokeWidth={5} />
      <path d="M-86 -30Q-62 -44 -44 -50Q-30 -80 8 -78Q40 -70 40 -40Q34 -8 0 -8Q-40 -8 -86 -30Z" fill="#a9bdd6" />
      <path d="M-70 -34Q-40 -64 2 -52Q-10 -22 -44 -20Z" fill="#7f97b8" />
      <g transform={`translate(${n} ${-n * 0.3})`}>
        <path d="M6 -64Q2 -112 34 -114Q60 -112 56 -84Q52 -64 40 -58Z" fill="#8fd0c6" />
        <path d="M56 -96L78 -88L56 -82Z" fill="#f2b04a" />
        <circle cx={40} cy={-94} r={8} fill="#fff" strokeWidth={3} />
        <circle cx={40 + look * 2.5} cy={-94} r={4} fill={INK} stroke="none" />
      </g>
      <g transform={`translate(34 -58) rotate(${mix(24, 0, tie) + sn(t, 0.3) * 5 * (tie > 0 && tie < 1 ? 1 : 0)})`}>
        <path d="M0 0L-19 -12V12ZM0 0L19 -12V12Z" fill="url(#qcoral)" strokeWidth={3.6} />
        <circle r={5} fill="#f4695b" strokeWidth={3} />
      </g>
    </g>
  );
};
export const Watcher: React.FC<{t: number; x: number; y: number; s?: number; look: [number, number]; mood?: 'stern' | 'soft'}> = ({t, x, y, s = 1, look, mood = 'stern'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-12} y={-300} width={24} height={240} fill="url(#qbrass)" />
    <path d="M-66 -30Q-66 -66 0 -66Q66 -66 66 -30Z" fill="url(#qivory)" />
    <circle cy={0} r={58} fill="url(#qsteel)" />
    <g transform={`translate(${look[0] * 14} ${look[1] * 12})`}>
      <circle r={37} fill="#fff" />
      <circle cx={look[0] * 9} cy={look[1] * 9} r={19} fill="#3b7fbd" />
      <circle cx={look[0] * 9} cy={look[1] * 9} r={9} fill={INK} stroke="none" />
      <circle cx={look[0] * 9 + 6} cy={look[1] * 9 - 7} r={5} fill="#fff" stroke="none" />
    </g>
    {mood === 'stern' && <path d="M-44 -34L44 -34" strokeWidth={13} strokeLinecap="round" />}
    <circle cx={44} cy={-44} r={7} fill={sn(t, 1.1) > 0 ? '#f4695b' : '#ffd2ca'} strokeWidth={3} />
  </g>
);
export const Dummy: React.FC<{t: number; x: number; y: number; s?: number; joy: number}> = ({t, x, y, s = 1, joy}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 -40V0M-44 4Q0 -14 44 4Z" fill="url(#qbrass)" strokeWidth={6} />
    <g transform={`rotate(${joy * 9 + sn(t, 3) * 0.6} 0 -20)`}>
      <path d="M-50 -250Q-62 -160 -40 -120Q-66 -60 -70 -36H70Q66 -60 40 -120Q62 -160 50 -250Q0 -276 -50 -250Z" fill="url(#qlilac)" />
      <path d="M-50 -250Q0 -222 50 -250M-40 -120H40" fill="none" strokeWidth={4} />
      <rect x={-12} y={-292} width={24} height={36} fill="#fbf0d8" />
      <ellipse cy={-326} rx={36} ry={44} fill="url(#qivory)" />
      <g opacity={joy} fill="none" strokeLinecap="round" strokeWidth={4.4}>
        <path d="M-20 -330q6 -9 12 0M8 -330q6 -9 12 0M-12 -314q12 13 24 0" />
        <ellipse cx={-24} cy={-318} rx={7} ry={4} fill="#f4695b" opacity={0.5} stroke="none" />
        <ellipse cx={24} cy={-318} rx={7} ry={4} fill="#f4695b" opacity={0.5} stroke="none" />
      </g>
    </g>
  </g>
);

/* ---- pizza ---- */
/** part = how much of it is left (1, 1/2, 1/4 ...). f = how flat it lies: 1 faces us */
export const Pizza: React.FC<{x: number; y: number; r: number; part: number; f?: number; a?: number}> = ({x, y, r, part, f = 1, a = 0}) => {
  if (part <= 0) return null;
  const g = Math.min(part, 0.9999) * Math.PI * 2,
    big = g > Math.PI ? 1 : 0,
    ex = Math.cos(g) * r,
    ey = Math.sin(g) * r,
    d = part > 0.999 ? `M${r} 0A${r} ${r} 0 1 1 ${-r} 0A${r} ${r} 0 1 1 ${r} 0Z` : `M0 0L${r} 0A${r} ${r} 0 ${big} 1 ${ex} ${ey}Z`,
    id = `pz${Math.round(1 / part)}_${Math.round(r)}`;
  return (
    <g transform={`translate(${x} ${y}) scale(1 ${f})`}>
      <g transform={`rotate(${a})`}>
        <path d={d} fill="#b96a22" transform={`translate(0 ${part < 0.2 ? 0 : r * 0.05})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d={d} fill="url(#qcrust)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <circle r={r * 0.83} fill="#f0593f" />
          <circle r={r * 0.78} fill="#ffd976" />
          {[...Array(22)].map((_, i) => {
            const q = i * 2.399,
              R = Math.sqrt((i + 0.6) / 22) * r * 0.7;
            return i % 3 === 0 ? (
              <g key={i}>
                <circle cx={Math.cos(q) * R} cy={Math.sin(q) * R} r={r * 0.1} fill="#e8503f" stroke="#a8301f" strokeWidth={3} />
                <circle cx={Math.cos(q) * R - r * 0.03} cy={Math.sin(q) * R - r * 0.03} r={r * 0.022} fill="#ffb3a0" />
              </g>
            ) : i % 3 === 1 ? (
              <ellipse key={i} cx={Math.cos(q) * R} cy={Math.sin(q) * R} rx={r * 0.075} ry={r * 0.036} fill="#4fa564" stroke="#2d7443" strokeWidth={2.4} transform={`rotate(${i * 50} ${Math.cos(q) * R} ${Math.sin(q) * R})`} />
            ) : (
              <circle key={i} cx={Math.cos(q) * R} cy={Math.sin(q) * R} r={r * 0.055} fill="#fff6d8" />
            );
          })}
        </g>
      </g>
    </g>
  );
};
/** a fraction, written the way the book does */
export const Frac: React.FC<{x: number; y: number; s?: number; a: string; b: string; c?: string; p?: number}> = ({x, y, s = 60, a, b, c = NAVY, p = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <Txt x={0} y={-s * 0.2} s={s} c={c}>
        {a}
      </Txt>
      <rect x={-s * (0.28 + 0.16 * b.length)} y={-s * 0.05} width={s * (0.56 + 0.32 * b.length)} height={s * 0.12} rx={s * 0.06} fill={c} />
      <Txt x={0} y={s * 0.92} s={s} c={c}>
        {b}
      </Txt>
    </g>
  );
export const Card: React.FC<{x: number; y: number; w: number; h: number; p?: number; c?: string; r?: number; children?: any}> = ({x, y, w, h, p = 1, c = '#fff', r = 0, children}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={24} fill="#6a4a5e" opacity={0.22} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={24} fill={c} stroke={INK} strokeWidth={5.5} />
      {children}
    </g>
  );
/** her member's card. flip: 0 = its back, 1 = its front */
export const Member: React.FC<{x: number; y: number; s?: number; flip: number; a?: number}> = ({x, y, s = 1, flip, a = 0}) => {
  const k = Math.cos((1 - flip) * Math.PI);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (Math.abs(k) < 0.04 ? 0.04 : k)} ${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <rect x={-170} y={-105} width={340} height={210} rx={22} fill="url(#qblue)" />
      {k > 0 ? (
        <g>
          <rect x={-146} y={-82} width={52} height={38} rx={7} fill="url(#qbrass)" strokeWidth={3} />
          <Txt x={34} y={-50} s={40} c="#fff">
            MEMBER
          </Txt>
          <Txt x={0} y={44} s={68} c="#fff">
            50% OFF
          </Txt>
          <path d="M-140 78H140" stroke="#fff" strokeWidth={4} strokeDasharray="8 9" opacity={0.7} />
        </g>
      ) : (
        <g>
          <rect x={-168} y={-72} width={336} height={42} fill="#2c4f7c" stroke="none" />
          <rect x={-140} y={8} width={190} height={36} rx={6} fill="#fff" strokeWidth={3} />
        </g>
      )}
    </g>
  );
};
/** the red letters on the shop's big board (front.jpg), pinned to the painting */
export const Sign: React.FC<{t: number; p?: number; dy?: number}> = ({p = 1, dy = 0}) => (
  <g transform={`translate(958 ${246 + dy}) scale(${p})`}>
    <text textAnchor="middle" y={62} fontFamily={fontFamily} fontWeight={800} fontSize={168} fill={CORAL} stroke="#fff" strokeWidth={14} paintOrder="stroke" strokeLinejoin="round" letterSpacing={4}>
      50% OFF
    </text>
  </g>
);
export const Spool: React.FC<{x: number; y: number; r: number; c: Tone; k?: number}> = ({x, y, r, c, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${Math.max(0.06, Math.abs(k))} 1)`} stroke={INK} strokeWidth={3}>
    <circle r={r} fill={k < 0 ? '#ead2a6' : `url(#q${c})`} />
    {k > 0 && <circle r={r * 0.7} fill="none" stroke="#fff" strokeWidth={2} opacity={0.6} />}
    <circle r={r * 0.32} fill="#fff8ea" strokeWidth={2.6} />
  </g>
);
export const Pen: React.FC<{x: number; y: number; a: number; c: string; s?: number}> = ({x, y, a, c, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 0L-9 -22H9Z" fill="#fbf0d8" />
    <rect x={-9} y={-118} width={18} height={97} rx={4} fill={c} />
    <rect x={-10} y={-128} width={20} height={20} rx={5} fill="url(#qbrass)" />
  </g>
);
export const Ladder: React.FC<{x: number; y: number; h: number; a?: number; w?: number}> = ({x, y, h, a = 0, w = 96}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeLinecap="round">
    {[...Array(Math.floor(h / 62))].map((_, i) => (
      <g key={i}>
        <path d={`M${-w / 2} ${-36 - i * 62}H${w / 2}`} strokeWidth={15} />
        <path d={`M${-w / 2} ${-36 - i * 62}H${w / 2}`} strokeWidth={7} stroke="#f0c98a" />
      </g>
    ))}
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${(d * w) / 2} 0V${-h}`} strokeWidth={21} />
        <path d={`M${(d * w) / 2} 0V${-h}`} strokeWidth={12} stroke="#e0a95c" />
      </g>
    ))}
  </g>
);
export const hPic = hOf;
