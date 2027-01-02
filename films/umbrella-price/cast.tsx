// The cast, props and sets of "Why Does an Umbrella Cost More in the Rain?".
// People and places are painted (pictures.json); the cloud, the umbrellas, the board, the crowd and the graph are drawn here so they can act.
import React from 'react';
import {Eye, Arc, Laugh, Pic, Glow, Spark, back, blink, cl, eio, eo, fontFamily, mix, pr, rnd, sn} from '@kit';

export const INK = '#3b1d2a'; // the warm dark edge of the painted pictures
export const RUBY = '#d8283a',
  MARI = '#ffb323',
  BLUE = '#2f7fc1',
  PLUM = '#6b2f6e',
  CREAM = '#fff4df',
  CEDAR = '#9a5a2c',
  CHALK = '#f6f3e6';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const F = fontFamily;

/* ---------------------------------------------------------------- the people ---- */
type Pose = 'kabir_point' | 'kabir_write' | 'kabir_swamped' | 'kabir_slump' | 'kabir_wise' | 'neelam_tea' | 'suri_sell';
/** x, y = the point between the eyes, g = half the distance between them, r = eye size; m = mouth; brows: false when painted */
type FaceSpec = {x: number; y: number; g: number; r: number; m?: [number, number]; brows?: boolean; skin: string; k?: number; tilt?: number};
const KSKIN = '#db9563';
const FACES: Record<Pose, FaceSpec | null> = {
  kabir_point: {x: 452, y: 198, g: 36, r: 13, m: [462, 262], brows: false, skin: KSKIN},
  kabir_write: {x: 392, y: 214, g: 37, r: 13.5, m: [388, 272], skin: KSKIN},
  kabir_swamped: {x: 437, y: 304, g: 42, r: 14, m: [437, 362], skin: KSKIN},
  kabir_slump: null, // the whole gloomy face is painted
  kabir_wise: {x: 440, y: 206, g: 36, r: 13, m: [432, 262], skin: KSKIN},
  neelam_tea: {x: 284, y: 184, g: 47, r: 11.5, m: [286, 256], skin: '#d8996a'},
  suri_sell: {x: 392, y: 158, g: 34, r: 12.5, m: [396, 263], skin: '#d5935e'},
};
/** some poses came out a little bigger on the sheet: this puts every head at the same size */
const SIZE: Partial<Record<Pose, number>> = {kabir_slump: 0.84, neelam_tea: 1.0, suri_sell: 1.02};
export type Mood = 'calm' | 'happy' | 'grin' | 'shock' | 'sly' | 'worry' | 'laugh' | 'cross' | 'smug';
const RULER = 1360;
const W0: Record<Pose, number> = {kabir_point: 960, kabir_write: 691, kabir_swamped: 877, kabir_slump: 767, kabir_wise: 726, neelam_tea: 608, suri_sell: 938};
const H0: Record<Pose, number> = {kabir_point: 1331, kabir_write: 1382, kabir_swamped: 1398, kabir_slump: 1033, kabir_wise: 1362, neelam_tea: 1336, suri_sell: 1342};

const FaceOn: React.FC<{t: number; f: FaceSpec; mood: Mood; lx: number; ly: number; seed: number; shut: number}> = ({t, f, mood, lx, ly, seed, shut}) => {
  const sh = mood === 'shock',
    ha = mood === 'laugh' || mood === 'happy',
    wo = mood === 'worry',
    cr = mood === 'cross',
    sl = mood === 'sly' || mood === 'smug',
    r = f.r * (f.k ?? 1.4) * (sh ? 1.12 : 1); // big enough to read on a phone: an eye about a sixth of the head
  const browA = wo ? 16 : cr ? -18 : sl ? -10 : 4;
  return (
    <g>
      {[-1, 1].map((d) => (
        <ellipse key={'c' + d} cx={f.x + d * (f.g + r * 0.9)} cy={f.y + r * 2.1} rx={r * 0.8} ry={r * 0.5} fill="#f0584a" opacity={0.28} />
      ))}
      {[-1, 1].map((d) => (
        <Eye
          key={d}
          x={f.x + d * f.g}
          y={f.y}
          r={r}
          ry={r * 1.22}
          lx={lx}
          ly={ly}
          p={sh ? 0.4 : 0.6}
          lid={sl ? 0.38 : cr ? 0.2 : 0}
          skin={f.skin}
          closed={ha ? 1 : Math.max(shut, blink(t, seed))}
          happy={ha}
          brow={f.brows === false ? null : [sh ? 0.75 : 0.5, d * browA, 0]}
          bc="#241a1e"
          line="#2a1a22"
        />
      ))}
      {f.m &&
        (sh ? (
          <ellipse cx={f.m[0]} cy={f.m[1] + 4} rx={r * 0.6} ry={r * (0.8 + 0.05 * sn(t, 0.4))} fill="#5e1f2c" />
        ) : mood === 'laugh' || mood === 'grin' ? (
          <Laugh x={f.m[0]} y={f.m[1] - r * 0.3} w={r * 3.8} h={r * 2.1} />
        ) : wo ? (
          <path d={`M${f.m[0] - r * 1.3} ${f.m[1] + 2}q${r * 0.43} ${-r * 0.6} ${r * 0.86} 0t${r * 0.86} 0t${r * 0.86} 0`} stroke="#7c2f33" strokeWidth={r * 0.34} fill="none" strokeLinecap="round" />
        ) : cr ? (
          <Arc x={f.m[0]} y={f.m[1] + 4} w={r * 3} b={-r * 0.8} s={r * 0.36} c="#7c2f33" />
        ) : sl ? (
          <path d={`M${f.m[0] - r * 1.3} ${f.m[1]}Q${f.m[0]} ${f.m[1] + r * 0.9} ${f.m[0] + r * 1.5} ${f.m[1] - r * 0.5}`} stroke="#7c2f33" strokeWidth={r * 0.34} fill="none" strokeLinecap="round" />
        ) : (
          <Arc x={f.m[0]} y={f.m[1]} w={r * 3.4} b={r * (ha ? 1.4 : 1)} s={r * 0.36} c="#7c2f33" />
        ))}
    </g>
  );
};

export type Act = {
  t: number;
  id: Pose;
  x: number;
  y: number;
  h: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  flip?: boolean;
  a?: number;
  o?: number;
  seed?: number;
  shut?: number;
  sq?: number;
  clip?: number; // hide everything below this screen-space height (behind a counter)
};
/** a painted person; x, y = the point between the feet, h = how tall Kabir stands */
export const Who: React.FC<Act> = ({t, id, x, y, h, mood = 'calm', lx = 0, ly = 0, flip, a = 0, o = 1, seed = 0.4, shut = 0, sq = 0}) => {
  if (o <= 0) return null;
  const W = W0[id],
    H = H0[id],
    k = (h / RULER) * (SIZE[id] || 1),
    f = FACES[id],
    br = 1 + sn(t, 2.9, seed) * 0.006;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.5)} ${k * br * (1 - sq)}) translate(${-W / 2} ${-(H - 11)})`}>
      <Pic id={id} x={0} y={0} w={W} />
      {f && (
        <FaceOn t={t} f={f} mood={mood} lx={flip ? -lx : lx} ly={ly} seed={seed * 3} shut={shut} />
      )}
    </g>
  );
};
/** where a pixel of a pose lands on screen (to put a thing exactly in a hand) */
export const at = (id: Pose, x: number, y: number, h: number, px: number, py: number, flip = false, a = 0): [number, number] => {
  const k = (h / RULER) * (SIZE[id] || 1),
    dx = (flip ? -1 : 1) * (px - W0[id] / 2) * k,
    dy = -(H0[id] - 11 - py) * k,
    g = (a * Math.PI) / 180;
  return [x + dx * Math.cos(g) - dy * Math.sin(g), y + dx * Math.sin(g) + dy * Math.cos(g)];
};
export const HANDS = {
  chalk: [27, 174] as [number, number], // kabir_write, between the pinched fingers
  point: [941, 277] as [number, number], // kabir_point, the fingertip
  palm: [40, 398] as [number, number], // kabir_wise, on the open palm
  fist: [44, 374] as [number, number], // neelam_tea, the curled fingers
  saucer: [232, 547] as [number, number], // neelam_tea, the flat hand
  sell: [60, 396] as [number, number], // suri_sell, the fist
};
/** a soft shadow on the floor under someone */
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#3b2a6a" opacity={o} />
);

/* ---------------------------------------------------------------- shading ---- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="uRed" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ff6b6b" />
      <stop offset=".45" stopColor="#e2283c" />
      <stop offset="1" stopColor="#9c1328" />
    </linearGradient>
    <linearGradient id="uRed2" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff8a7a" />
      <stop offset="1" stopColor="#c21c33" />
    </linearGradient>
    <radialGradient id="cloudG" cx=".38" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f2f6ff" />
      <stop offset="1" stopColor="#bcc9ee" />
    </radialGradient>
    <linearGradient id="slate" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#2f5a4b" />
      <stop offset="1" stopColor="#1d3c35" />
    </linearGradient>
    <linearGradient id="cedar" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c98a4e" />
      <stop offset=".5" stopColor="#a4612e" />
      <stop offset="1" stopColor="#74401c" />
    </linearGradient>
    <linearGradient id="cedarH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#c98a4e" />
      <stop offset=".5" stopColor="#a4612e" />
      <stop offset="1" stopColor="#74401c" />
    </linearGradient>
    <linearGradient id="brass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0a8" />
      <stop offset=".5" stopColor="#e2a637" />
      <stop offset="1" stopColor="#8f5a14" />
    </linearGradient>
    <linearGradient id="card" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f1c98e" />
      <stop offset="1" stopColor="#c8904f" />
    </linearGradient>
    <linearGradient id="porc" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f4f0ea" />
      <stop offset="1" stopColor="#c9c3d8" />
    </linearGradient>
    <linearGradient id="note" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#d9f2c4" />
      <stop offset="1" stopColor="#8cc58a" />
    </linearGradient>
    <linearGradient id="cab" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffc24a" />
      <stop offset="1" stopColor="#e5781c" />
    </linearGradient>
    <linearGradient id="bed" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4f9be0" />
      <stop offset="1" stopColor="#1f5a9c" />
    </linearGradient>
    <linearGradient id="glassW" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#e9f7ff" stopOpacity=".9" />
      <stop offset="1" stopColor="#9cc9e8" stopOpacity=".8" />
    </linearGradient>
  </defs>
);

/* ---------------------------------------------------------------- the umbrella: one prop, used everywhere ---- */
/** x, y = where the hand grips; open 0 (rolled) to 1; s = size (1 is about 300 px wide open) */
export const Brolly: React.FC<{x: number; y: number; s?: number; open?: number; a?: number; c?: string; face?: 'shrug' | 'calm' | 'sad' | null; t?: number; shrug?: number; wet?: number}> = ({
  x, y, s = 1, open = 1, a = 0, c, face = null, t = 0, shrug = 0, wet = 0,
}) => {
  const L = 250,
    hw = mix(20, 160, open),
    hh = mix(190, 96, open),
    top = -L - 26,
    rim = top + hh,
    fill = c ? c : 'url(#uRed)';
  const sc = [...Array(6)].map((_, i) => {
    const x0 = -hw + (i * 2 * hw) / 6,
      x1 = x0 + (2 * hw) / 6;
    return `Q${(x0 + x1) / 2} ${rim - 16 * open} ${x1} ${rim}`;
  });
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {/* the J handle and the shaft */}
      <path d={`M0 ${rim}V26q0 34 -30 34q-26 0 -28 -26`} stroke={INK} strokeWidth={17} fill="none" />
      <path d={`M0 ${rim}V26q0 34 -30 34q-26 0 -28 -26`} stroke="#8a4a22" strokeWidth={10} fill="none" />
      <path d={`M-3 ${rim}V20`} stroke="#d9a070" strokeWidth={3} fill="none" opacity={0.7} />
      <g transform={`translate(0 ${rim}) rotate(${shrug * 8 * sn(t, 0.5)}) translate(0 ${-rim + shrug * -10})`}>
        <path d={`M0 ${top}C${-hw * 0.55} ${top + 4} ${-hw} ${top + hh * 0.45} ${-hw} ${rim}${sc.join('')}C${hw} ${top + hh * 0.45} ${hw * 0.55} ${top + 4} 0 ${top}Z`} fill={fill} stroke={INK} strokeWidth={6} />
        {open > 0.3 &&
          [-2, -1, 0, 1, 2].map((k) => (
            <path key={k} d={`M0 ${top + 4}Q${(k * hw) / 3.2} ${top + hh * 0.3} ${(k * hw) / 3} ${rim - 6 * open}`} stroke="#ffffff" strokeOpacity={k === -1 ? 0.45 : 0.16} strokeWidth={k === -1 ? 9 : 4} fill="none" />
          ))}
        <path d={`M${-hw * 0.6} ${top + hh * 0.4}Q${-hw * 0.4} ${top + hh * 0.12} 0 ${top + 6}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={8} fill="none" />
        <circle cx={0} cy={top - 6} r={9} fill="url(#brass)" stroke={INK} strokeWidth={4} />
        {wet > 0 &&
          [0, 1, 2, 3].map((i) => {
            const q = (t * 0.9 + i * 0.27) % 1;
            return <ellipse key={i} cx={-hw * 0.8 + (i * 1.6 * hw) / 3} cy={rim + 8 + q * 70} rx={5} ry={8} fill="#d7eeff" opacity={wet * (1 - q)} />;
          })}
        {face && (
          <g transform={`translate(0 ${top + hh * 0.55})`}>
            {[-1, 1].map((d) => (
              <ellipse key={d} cx={d * 30} cy={0} rx={10} ry={face === 'shrug' ? 4 + 9 * (1 - blink(t, 2)) : 12 * (1 - blink(t, 2)) + 1} fill="#fff" stroke={INK} strokeWidth={3} />
            ))}
            {[-1, 1].map((d) => (
              <circle key={'p' + d} cx={d * 30 + 2} cy={1} r={5} fill={INK} />
            ))}
            {face === 'sad' ? <path d="M-16 32Q0 22 16 32" stroke={INK} strokeWidth={5} fill="none" /> : <path d="M-18 24Q0 38 22 20" stroke={INK} strokeWidth={5} fill="none" />}
          </g>
        )}
      </g>
    </g>
  );
};

/* ---------------------------------------------------------------- the cloud who goes shopping ---- */
export const Cloudy: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lean?: number; rain?: number; go?: number; lx?: number; ly?: number; proud?: number; bag?: boolean}> = ({
  t, x, y, s = 1, mood = 'happy', lean = 0, rain = 0, go = 0, lx = 0.3, ly = 0, proud = 0, bag = true,
}) => {
  const ph = t * 2.6 * Math.PI,
    bob = Math.abs(Math.sin(ph)) * 10 * go + sn(t, 3.2) * 6,
    puff = 1 + proud * 0.1 + sn(t, 2.2) * 0.015;
  const blobs: [number, number, number][] = [
    [-150, -40, 95], [-60, -110, 120], [70, -120, 130], [175, -50, 95], [0, -30, 120], [-200, 10, 60], [215, 10, 62],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {rain > 0 && (
        <g opacity={cl(rain)}>
          <ellipse cx={0} cy={250} rx={230} ry={20} fill="#9fd0f0" opacity={0.35} />
          {[...Array(26)].map((_, i) => {
            const q = (t * 1.6 + rnd(i)) % 1,
              xx = -200 + rnd(i * 3) * 400;
            return <path key={i} d={`M${xx} ${30 + q * 210}l-6 26`} stroke="#bfe3ff" strokeWidth={5} strokeLinecap="round" opacity={1 - q * 0.6} />;
          })}
        </g>
      )}
      {/* two stubby legs, so that it can walk */}
      {[-1, 1].map((d) => {
        const st = Math.sin(ph + (d > 0 ? Math.PI : 0)) * 22 * go,
          lift = Math.max(0, Math.cos(ph + (d > 0 ? Math.PI : 0))) * 18 * go;
        return (
          <g key={d}>
            <path d={`M${d * 66} ${70 - bob}Q${d * 70 + st * 0.5} ${150} ${d * 70 + st} ${200 - lift}`} stroke={INK} strokeWidth={50} strokeLinecap="round" fill="none" />
            <path d={`M${d * 66} ${70 - bob}Q${d * 70 + st * 0.5} ${150} ${d * 70 + st} ${200 - lift}`} stroke="#dfe7fb" strokeWidth={36} strokeLinecap="round" fill="none" />
            {/* yellow rain boots */}
            <path d={`M${d * 70 + st - 26} ${172 - lift}H${d * 70 + st + 22}V${222 - lift}H${d * 70 + st + 48}Q${d * 70 + st + 56} ${240 - lift} ${d * 70 + st + 40} ${242 - lift}H${d * 70 + st - 28}Z`} fill="#ffc928" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <path d={`M${d * 70 + st - 18} ${180 - lift}V${214 - lift}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
          </g>
        );
      })}
      <ellipse cx={0} cy={252} rx={150} ry={18} fill="#2c2a6a" opacity={0.18} />
      <g transform={`translate(0 ${-bob}) rotate(${lean}) scale(${puff})`}>
        <g stroke={INK} strokeWidth={8}>
          {blobs.map(([bx, by, r], i) => (
            <circle key={i} cx={bx} cy={by} r={r + sn(t, 1.7 + i * 0.3, i * 0.2) * 3} />
          ))}
        </g>
        {blobs.map(([bx, by, r], i) => (
          <circle key={i} cx={bx} cy={by} r={r - 2 + sn(t, 1.7 + i * 0.3, i * 0.2) * 3} fill="url(#cloudG)" />
        ))}
        <ellipse cx={-70} cy={-170} rx={60} ry={22} fill="#fff" opacity={0.9} transform="rotate(-18 -70 -170)" />
        <g transform="translate(10 -50)">
          {[-1, 1].map((d) => (
            <ellipse key={'c' + d} cx={d * 66} cy={34} rx={20} ry={11} fill="#ff8aa0" opacity={0.5} />
          ))}
          {[-1, 1].map((d) => (
            <Eye key={d} x={d * 40} y={0} r={mood === 'shock' ? 21 : 18} ry={mood === 'shock' ? 26 : 23} lx={lx} ly={ly} p={0.58} skin="#f6f8ff" closed={mood === 'laugh' ? 1 : blink(t, 1.3)} happy={mood === 'laugh'} lid={mood === 'sly' || mood === 'smug' ? 0.35 : 0} brow={[0.55, d * (mood === 'sly' || mood === 'smug' ? -10 : 6), 0]} bc="#5a5f8a" line={INK} />
          ))}
          {mood === 'laugh' || mood === 'grin' ? <Laugh x={0} y={34} w={58} h={32} /> : mood === 'shock' ? <ellipse cx={0} cy={50} rx={11} ry={15} fill="#5e1f2c" /> : <Arc x={0} y={40} w={50} b={mood === 'happy' || mood === 'smug' ? 22 : 12} s={7} c={INK} />}
        </g>
        {bag && (
          <g transform={`translate(205 40) rotate(${sn(t, 1.3) * 6})`}>
            <path d="M-26 -36Q0 -80 26 -36" stroke={INK} strokeWidth={8} fill="none" />
            <path d="M-26 -36Q0 -80 26 -36" stroke="#d9a070" strokeWidth={4} fill="none" />
            <path d="M-40 -40H40L34 50H-34Z" fill="#ff6fa1" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <path d="M-30 -30H-14L-18 40H-28Z" fill="#fff" opacity={0.35} />
            <circle cx={0} cy={6} r={14} fill={MARI} stroke={INK} strokeWidth={4} />
          </g>
        )}
      </g>
    </g>
  );
};
/** a puddle with rings */
export const Puddle: React.FC<{t: number; x: number; y: number; w: number; o?: number}> = ({t, x, y, w, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={cl(o)}>
      <ellipse cx={x} cy={y} rx={w * cl(o * 1.4)} ry={w * 0.18 * cl(o * 1.4)} fill="#bfe6fb" stroke="#7bb6d8" strokeWidth={4} opacity={0.85} />
      <ellipse cx={x - w * 0.3} cy={y - w * 0.04} rx={w * 0.25} ry={w * 0.04} fill="#fff" opacity={0.7} />
      {[0, 1].map((i) => {
        const q = (t * 0.7 + i * 0.5) % 1;
        return <ellipse key={i} cx={x + w * 0.2} cy={y} rx={w * 0.5 * q} ry={w * 0.09 * q} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - q} />;
      })}
    </g>
  );

/* ---------------------------------------------------------------- rain, silver in sunlight ---- */
export const Silver: React.FC<{t: number; o?: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; seed?: number; len?: number}> = ({
  t, o = 0.6, n = 90, x0 = -40, x1 = 1960, y0 = -40, y1 = 1120, seed = 0, len = 46,
}) =>
  o <= 0 ? null : (
    <g strokeLinecap="round" opacity={o}>
      {[...Array(n)].map((_, i) => {
        const H = y1 - y0,
          sp = 1300 + 700 * rnd(i + seed),
          y = y0 + ((rnd(i * 3 + seed) * H + t * sp) % H),
          x = mix(x0, x1, rnd(i * 7 + seed)) - ((t * sp) % H) * 0.12;
        return <path key={i} d={`M${x} ${y}l${-len * 0.22} ${len}`} stroke={i % 3 ? '#e8f6ff' : '#ffffff'} strokeWidth={i % 4 ? 3 : 5} opacity={0.5 + 0.5 * rnd(i * 11)} />;
      })}
    </g>
  );
/** little splashes along the ground */
export const Splashes: React.FC<{t: number; y0: number; y1: number; n?: number; o?: number; x0?: number; x1?: number}> = ({t, y0, y1, n = 26, o = 0.8, x0 = 0, x1 = 1920}) =>
  o <= 0 ? null : (
    <g opacity={o} fill="none" stroke="#ffffff" strokeWidth={3}>
      {[...Array(n)].map((_, i) => {
        const q = (t * 1.6 + rnd(i * 5)) % 1,
          k = Math.floor(t * 1.6 + rnd(i * 5)),
          x = mix(x0, x1, rnd(i * 3 + k * 7)),
          y = mix(y0, y1, rnd(i * 9 + k * 3)),
          r = 6 + 26 * q;
        return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.3} opacity={1 - q} />;
      })}
    </g>
  );
/** the sun breaking through */
export const SunBurst: React.FC<{t: number; x: number; y: number; on: number; r?: number}> = ({t, x, y, on, r = 120}) =>
  on <= 0 ? null : (
    <g opacity={cl(on)}>
      <Glow x={x} y={y} r={r * 5 * on} c="#fff3b0" />
      <g transform={`translate(${x} ${y}) rotate(${t * 6})`} style={{mixBlendMode: 'screen'}}>
        {[...Array(12)].map((_, i) => (
          <path key={i} d={`M0 0L${-40} ${-r * 6 * on}L${40} ${-r * 6 * on}Z`} fill="#fff7c8" opacity={0.25} transform={`rotate(${i * 30})`} />
        ))}
      </g>
      <circle cx={x} cy={y} r={r * on} fill="#fff6c0" stroke="#ffc23a" strokeWidth={10} />
      <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.3 * on} fill="#fff" opacity={0.7} />
    </g>
  );

/* ---------------------------------------------------------------- the chalk board on its easel ---- */
/** x, y = the feet; the slate is 420 x 300, its top-left corner at (-210, -560). Children are drawn in slate coordinates. */
export const Board: React.FC<{x: number; y: number; s?: number; a?: number; children?: any; wet?: number; t?: number}> = ({x, y, s = 1, a = 0, children, wet = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={240} ry={22} fill="#3b2a6a" opacity={0.25} />
    <path d="M-150 0L-100 -600M150 0L100 -600" stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <path d="M-150 0L-100 -600M150 0L100 -600" stroke="url(#cedar)" strokeWidth={20} strokeLinecap="round" />
    <path d="M-130 -150H130" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d="M-130 -150H130" stroke="#b77940" strokeWidth={10} strokeLinecap="round" />
    <rect x={-236} y={-586} width={472} height={352} rx={20} fill="url(#cedar)" stroke={INK} strokeWidth={8} />
    <rect x={-210} y={-560} width={420} height={300} rx={8} fill="url(#slate)" stroke="#5a3418" strokeWidth={5} />
    <path d="M-200 -548H200" stroke="#fff" strokeOpacity={0.08} strokeWidth={30} />
    <rect x={-150} y={-238} width={300} height={14} rx={7} fill="#c98a4e" stroke={INK} strokeWidth={4} />
    <rect x={-120} y={-246} width={36} height={10} rx={5} fill={CHALK} />
    <g transform="translate(-210 -560)">{children}</g>
    {wet > 0 &&
      [0, 1, 2, 3, 4].map((i) => {
        const q = (t * 0.6 + rnd(i) ) % 1;
        return <ellipse key={i} cx={-220 + i * 110} cy={-586 + q * 40} rx={6} ry={9} fill="#d7eeff" opacity={wet * (1 - q)} />;
      })}
  </g>
);
/** chalk writing that appears from left to right as p goes 0 to 1 */
export const Chalk: React.FC<{x: number; y: number; s: number; p?: number; c?: string; anchor?: 'start' | 'middle' | 'end'; children: string; w?: number; o?: number}> = ({
  x, y, s, p = 1, c = CHALK, anchor = 'middle', children, w, o = 1,
}) => {
  if (p <= 0 || o <= 0) return null;
  const est = w ?? children.length * s * 0.62,
    left = anchor === 'middle' ? x - est / 2 : anchor === 'end' ? x - est : x;
  const id = 'ck' + Math.round(x * 7 + y * 13 + s) + children.length;
  return (
    <g opacity={o}>
      <clipPath id={id}>
        <rect x={left - 20} y={y - s * 1.2} width={(est + 40) * cl(p)} height={s * 1.6} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <text x={x + 2} y={y + 2} textAnchor={anchor} fontFamily={F} fontWeight={800} fontSize={s} fill={c} opacity={0.25}>
          {children}
        </text>
        <text x={x} y={y} textAnchor={anchor} fontFamily={F} fontWeight={800} fontSize={s} fill={c} opacity={0.92}>
          {children}
        </text>
      </g>
    </g>
  );
};
export const ChalkSun: React.FC<{x: number; y: number; r?: number; o?: number; t: number}> = ({x, y, r = 26, o = 1, t}) =>
  o <= 0 ? null : (
    <g opacity={o} stroke={MARI} strokeWidth={6} strokeLinecap="round" fill="none" transform={`translate(${x} ${y}) rotate(${t * 20})`}>
      <circle r={r} fill="#ffd76a" fillOpacity={0.35} />
      {[...Array(8)].map((_, i) => (
        <path key={i} d={`M0 ${-r - 10}V${-r - 24}`} transform={`rotate(${i * 45})`} />
      ))}
    </g>
  );
export const ChalkRain: React.FC<{x: number; y: number; o?: number; t: number}> = ({x, y, o = 1, t}) =>
  o <= 0 ? null : (
    <g opacity={o} transform={`translate(${x} ${y})`} strokeLinecap="round">
      <path d="M-40 6Q-44 -24 -14 -24Q-4 -46 22 -38Q46 -34 44 -10Q60 -4 52 12Z" fill="#cfe6ff" fillOpacity={0.3} stroke="#cfe6ff" strokeWidth={5} />
      {[-26, -4, 18, 38].map((d, i) => {
        const q = (t * 1.4 + i * 0.3) % 1;
        return <path key={d} d={`M${d} ${18 + q * 24}l-4 12`} stroke="#9fd3ff" strokeWidth={5} opacity={1 - q} />;
      })}
    </g>
  );
/** two chalk lines under something */
export const Underline: React.FC<{x: number; y: number; w: number; p: number}> = ({x, y, w, p}) =>
  p <= 0 ? null : (
    <g stroke={CHALK} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.9}>
      <path d={`M${x} ${y}q${w / 2} -8 ${w * cl(p * 2)} 2`} />
      {p > 0.5 && <path d={`M${x + 10} ${y + 16}q${w / 2} -6 ${(w - 20) * cl(p * 2 - 1)} 2`} />}
    </g>
  );
export const ChalkStick: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <rect x={-24} y={-7} width={48} height={14} rx={6} fill={CHALK} stroke="#7f7466" strokeWidth={3} />
    <rect x={-18} y={-5} width={30} height={4} rx={2} fill="#fff" />
  </g>
);

/* ---------------------------------------------------------------- the crowd: simple drawn tourists ---- */
const COATS = ['#2f7fc1', '#ffb323', '#6b2f6e', '#1fa39a', '#ef6a8a', '#3bb273', '#f07a2a', '#5a6fd6'];
const SKINS = ['#e0a271', '#c98654', '#f0bd8c', '#b9784a', '#d79a6a'];
const HAIR = ['#231a1c', '#3b2416', '#1b1b2a', '#5a3a22', '#e8e3dc'];
export type Folk = {
  t: number;
  x: number;
  y: number;
  s?: number;
  seed?: number;
  mood?: Mood;
  go?: number;
  wet?: number;
  money?: number;
  brolly?: number; // holds an open umbrella
  bag?: boolean; // shopping bag on the head
  corn?: boolean;
  shades?: boolean;
  look?: number;
  back?: boolean;
  o?: number;
  hl?: number; // glow round them
  arm?: number; // raise the money arm
  shared?: boolean;
  gran?: boolean; // white hair in a bun, round glasses
};
/** one tourist, about 300 px tall at s = 1, standing on x, y */
export const Tourist: React.FC<Folk> = ({t, x, y, s = 1, seed = 0, mood = 'calm', go = 0, wet = 0, money = 0, brolly = 0, bag, corn, shades, look = 0, back, o = 1, hl = 0, arm = 0, gran}) => {
  if (o <= 0 || s <= 0.01) return null;
  const coat = COATS[Math.floor(rnd(seed * 13.7 + 5.1) * COATS.length)],
    skin = SKINS[Math.floor(rnd(seed * 29.3 + 2.7) * SKINS.length)],
    hair = gran ? '#eeece8' : HAIR[Math.floor(rnd(seed * 41.9 + 3.3) * (HAIR.length - 1))],
    tall = 0.9 + rnd(seed * 2.2) * 0.2,
    girl = gran || rnd(seed * 9.1) > 0.5,
    ph = (t * 2.2 + rnd(seed)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 6 * go + sn(t, 2.4, rnd(seed)) * 1.5,
    shiver = wet > 0 ? Math.sin(t * 40 + seed) * 1.6 * wet : 0;
  const leg = (d: number) => Math.sin(ph + (d > 0 ? Math.PI : 0)) * 16 * go;
  const handY = -150 - arm * 70;
  return (
    <g opacity={cl(o)} transform={`translate(${x + shiver} ${y}) scale(${s * (back ? -1 : 1)} ${s * tall})`} strokeLinejoin="round" strokeLinecap="round">
      {hl > 0 && <Glow x={0} y={-150} r={220} c="#fff3a0" o={hl} />}
      <ellipse cx={0} cy={2} rx={58} ry={10} fill="#2c2a6a" opacity={0.22} />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 16} -100L${d * 16 + leg(d)} -8`} stroke={INK} strokeWidth={26} />
          <path d={`M${d * 16} -100L${d * 16 + leg(d)} -8`} stroke={girl ? '#f4eee2' : '#2c3e66'} strokeWidth={17} />
          <ellipse cx={d * 16 + leg(d) + 8} cy={-5} rx={19} ry={9} fill={rnd(seed + d) > 0.5 ? '#fff' : '#8a4a22'} stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <g transform={`translate(0 ${-bob})`}>
        {/* the coat */}
        <path d="M-44 -96Q-52 -190 -30 -206Q0 -218 30 -206Q52 -190 44 -96Q0 -84 -44 -96Z" fill={coat} stroke={INK} strokeWidth={6} />
        <path d="M-30 -196Q-40 -150 -34 -104" stroke="#fff" strokeOpacity={0.35} strokeWidth={10} fill="none" />
        <path d="M0 -206V-92" stroke={INK} strokeOpacity={0.25} strokeWidth={4} />
        {/* arms */}
        <path d={`M-36 -192Q-58 -150 -44 -120`} stroke={INK} strokeWidth={22} fill="none" />
        <path d={`M-36 -192Q-58 -150 -44 -120`} stroke={coat} strokeWidth={14} fill="none" />
        <circle cx={-44} cy={-118} r={10} fill={skin} stroke={INK} strokeWidth={4} />
        <path d={`M36 -192Q${58 + arm * 6} ${-160 - arm * 30} 44 ${handY + 30}`} stroke={INK} strokeWidth={22} fill="none" />
        <path d={`M36 -192Q${58 + arm * 6} ${-160 - arm * 30} 44 ${handY + 30}`} stroke={coat} strokeWidth={14} fill="none" />
        <circle cx={44} cy={handY + 32} r={10} fill={skin} stroke={INK} strokeWidth={4} />
        {money > 0 && (
          <g transform={`translate(52 ${handY + 18}) rotate(${-14 + sn(t, 0.7, seed) * 10}) scale(${money})`}>
            <rect x={-6} y={-28} width={56} height={30} rx={4} fill="url(#note)" stroke="#3d6b3a" strokeWidth={3} />
            <circle cx={22} cy={-13} r={8} fill="none" stroke="#3d6b3a" strokeWidth={3} />
          </g>
        )}
        {corn && (
          <g transform={`translate(-44 -124) rotate(-30)`}>
            <rect x={-10} y={-66} width={22} height={58} rx={11} fill="#ffcf3a" stroke={INK} strokeWidth={4} />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M-6 ${-56 + i * 12}h14`} stroke="#c9780f" strokeWidth={3} />)}
            <path d="M-10 -14Q-26 -2 -18 10M12 -14Q28 -2 20 10" stroke="#7cb342" strokeWidth={6} fill="none" />
          </g>
        )}
        {/* the head */}
        <g transform={`translate(0 -246) rotate(${sn(t, 3.3, seed) * 3})`}>
          <circle r={46} fill={skin} stroke={INK} strokeWidth={6} />
          <path d={girl ? 'M-48 6Q-56 -54 0 -52Q56 -54 48 6Q44 -22 30 -30Q0 -16 -32 -28Q-44 -20 -48 6Z' : 'M-46 -6Q-50 -52 0 -50Q50 -52 46 -6Q40 -30 0 -32Q-40 -30 -46 -6Z'} fill={hair} stroke={INK} strokeWidth={5} />
          {girl && !gran && <path d="M38 -8Q60 30 44 60" stroke={hair} strokeWidth={14} fill="none" />}
          {gran && <circle cx={0} cy={-56} r={20} fill={hair} stroke={INK} strokeWidth={5} />}
          {gran && !back && (
            <g fill="none" stroke="#9a5a2c" strokeWidth={3.5}>
              <circle cx={look * 10 - 16} cy={0} r={12} />
              <circle cx={look * 10 + 16} cy={0} r={12} />
              <path d={`M${look * 10 - 4} 0h8`} />
            </g>
          )}
          {!back && (
            <g transform={`translate(${look * 10} 4)`}>
              {shades ? (
                <g>
                  <path d="M-34 -8H34" stroke={INK} strokeWidth={4} />
                  <rect x={-34} y={-14} width={28} height={20} rx={8} fill="#26304a" />
                  <rect x={6} y={-14} width={28} height={20} rx={8} fill="#26304a" />
                  <path d="M-28 -10l10 0" stroke="#fff" strokeWidth={3} opacity={0.7} />
                </g>
              ) : (
                [-1, 1].map((d) => (
                  <g key={d}>
                    <ellipse cx={d * 16} cy={-4} rx={mood === 'shock' ? 8 : 6} ry={(mood === 'shock' ? 10 : 8) * (1 - blink(t, seed) * 0.9)} fill="#fff" stroke={INK} strokeWidth={2.5} />
                    <circle cx={d * 16 + look * 2} cy={-3} r={3.6} fill={INK} />
                    <path d={`M${d * 16 - 8} ${mood === 'worry' ? -18 + d * 3 : mood === 'cross' ? -20 - d * 3 : -18}l16 ${mood === 'worry' ? -d * 4 : mood === 'cross' ? d * 5 : 0}`} stroke={INK} strokeWidth={4} />
                  </g>
                ))
              )}
              {mood === 'happy' || mood === 'laugh' ? <path d="M-14 18Q0 32 14 18Z" fill="#7c2f33" stroke={INK} strokeWidth={3} /> : mood === 'shock' ? <ellipse cx={0} cy={22} rx={6} ry={8} fill="#7c2f33" /> : <path d={mood === 'worry' || mood === 'cross' ? 'M-10 24Q0 16 10 24' : 'M-10 18Q0 24 10 18'} stroke={INK} strokeWidth={4} fill="none" />}
              <ellipse cx={-28} cy={12} rx={8} ry={5} fill="#f06a6a" opacity={0.35} />
              <ellipse cx={28} cy={12} rx={8} ry={5} fill="#f06a6a" opacity={0.35} />
            </g>
          )}
          {bag && (
            <g transform="translate(0 -36)">
              <path d="M-56 4L-46 -64H46L56 4Z" fill="#fff4df" stroke={INK} strokeWidth={5} />
              <path d="M-20 -64Q0 -96 20 -64" stroke={INK} strokeWidth={6} fill="none" />
              <path d="M-30 -50H-16V-6H-34Z" fill="#fff" opacity={0.6} />
              <circle cx={10} cy={-30} r={12} fill={RUBY} />
            </g>
          )}
          {wet > 0.2 && !bag && !brolly && [0, 1].map((i) => {
            const q = (t * 1.1 + i * 0.5 + rnd(seed)) % 1;
            return <ellipse key={i} cx={-30 + i * 56} cy={-20 + q * 60} rx={4} ry={7} fill="#cfeaff" opacity={wet * (1 - q)} />;
          })}
        </g>
      </g>
      {brolly > 0 && <Brolly x={44} y={handY + 34 - bob} s={0.78 * brolly} open={brolly} a={-6} t={t} wet={wet} />}
    </g>
  );
};
/** a row of people standing in a queue along y; the first stands at x0 and they go to the right, gap apart */
export const Queue: React.FC<{t: number; x0: number; y: number; n: number; gap?: number; s?: number; seed?: number; wet?: number; money?: number; mood?: Mood; show?: (i: number) => number; dy?: number}> = ({
  t, x0, y, n, gap = 110, s = 0.8, seed = 0, wet = 1, money = 1, mood = 'worry', show, dy = 0,
}) => (
  <g>
    {[...Array(n)].map((_, k) => {
      const i = n - 1 - k,
        v = show ? show(i) : 1;
      return (
        <Tourist key={i} t={t} x={x0 + i * gap + rnd(i + seed) * 20} y={y + i * dy + (i % 2) * 8} s={s * cl(v)} seed={i + seed} wet={wet} money={money} mood={mood} look={-0.8} arm={rnd(i * 3 + seed) > 0.6 ? 0.6 : 0} o={cl(v * 3)} />
      );
    })}
  </g>
);

/* ---------------------------------------------------------------- boxes, trucks and shelves ---- */
export const Crate: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-60} y={-90} width={120} height={90} rx={6} fill="url(#card)" stroke={INK} strokeWidth={5} />
    <path d="M-60 -72H60" stroke="#a8743a" strokeWidth={4} />
    <rect x={-12} y={-90} width={24} height={18} fill="#e9d6a8" stroke="#a8743a" strokeWidth={2} />
    <g transform="translate(0 -36) scale(.13)">
      <path d="M-160 0Q-150 -110 0 -120Q150 -110 160 0Q120 -24 80 0Q40 -24 0 0Q-40 -24 -80 0Q-120 -24 -160 0Z" fill={RUBY} />
      <path d="M0 0V80q0 30 -30 30" stroke={INK} strokeWidth={22} fill="none" />
    </g>
  </g>
);
/** a cheerful hill truck; x, y = the middle of the ground under it; facing right */
export const Truck: React.FC<{t: number; x: number; y: number; s?: number; a?: number; load?: number; go?: number; flip?: boolean}> = ({t, x, y, s = 1, a = 0, load = 1, go = 1, flip}) => {
  const rot = t * 400 * go,
    bump = Math.abs(Math.sin(t * 9)) * 3 * go;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
      <ellipse cx={0} cy={4} rx={230} ry={18} fill="#2c2a6a" opacity={0.25} />
      <g transform={`translate(0 ${-bump})`}>
        {load > 0 &&
          [...Array(Math.round(load * 6))].map((_, i) => <Crate key={i} x={-170 + (i % 3) * 112} y={-132 - Math.floor(i / 3) * 86} s={0.92} a={(rnd(i) - 0.5) * 4} />)}
        <path d="M-230 -140H70V-44H-230Z" fill="url(#bed)" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={-200 + i * 62} cy={-92} r={12} fill={[MARI, '#ef6a8a', '#3bb273', '#fff', MARI][i]} stroke={INK} strokeWidth={3} />
        ))}
        <path d="M70 -44V-170Q70 -190 92 -190H160Q190 -190 204 -150L226 -96Q232 -80 232 -60V-44Z" fill="url(#cab)" stroke={INK} strokeWidth={6} />
        <path d="M96 -170H156Q176 -170 186 -146L198 -112H96Z" fill="url(#glassW)" stroke={INK} strokeWidth={5} />
        <path d="M106 -164L124 -118" stroke="#fff" strokeWidth={8} opacity={0.6} />
        <rect x={204} y={-84} width={26} height={16} rx={6} fill="#fff6c0" stroke={INK} strokeWidth={3} />
        <path d="M72 -206Q120 -226 168 -206" stroke="#ef6a8a" strokeWidth={10} fill="none" />
        {[90, 120, 150].map((d) => (
          <path key={d} d={`M${d} -212l-6 14h12z`} fill={MARI} />
        ))}
        <path d="M-230 -44H232" stroke={INK} strokeWidth={8} />
      </g>
      {[-150, 150].map((d) => (
        <g key={d} transform={`translate(${d} -26) rotate(${rot})`}>
          <circle r={36} fill="#2a2a3a" stroke={INK} strokeWidth={5} />
          <circle r={16} fill="#c8ccd8" />
          <path d="M-16 0H16M0 -16V16" stroke="#6a6f80" strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};
/** shelves of the stockroom, filled with boxes up to `fill` (0..1) */
export const BoxWall: React.FC<{x: number; y: number; cols: number; rows: number; fill: number; s?: number; seed?: number}> = ({x, y, cols, rows, fill, s = 1, seed = 0}) => {
  const n = cols * rows,
    m = Math.round(fill * n);
  return (
    <g>
      {[...Array(m)].map((_, i) => {
        const c = i % cols,
          r = Math.floor(i / cols);
        return <Crate key={i} x={x + c * 118 * s + (r % 2) * 8} y={y - r * 88 * s} s={s} a={(rnd(i + seed) - 0.5) * 3} />;
      })}
    </g>
  );
};

/* ---------------------------------------------------------------- the tea things ---- */
export const Teapot: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  // x, y = the handle, held in a hand; the spout points to the right
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M10 -26Q-22 -26 -22 4Q-22 30 12 30" stroke={INK} strokeWidth={16} fill="none" />
    <path d="M10 -26Q-22 -26 -22 4Q-22 30 12 30" stroke="url(#brass)" strokeWidth={9} fill="none" />
    <path d="M130 -10Q170 -16 186 -52L200 -48Q190 0 138 22Z" fill="url(#brass)" stroke={INK} strokeWidth={6} />
    <ellipse cx={70} cy={4} rx={74} ry={56} fill="url(#brass)" stroke={INK} strokeWidth={6} />
    <path d="M20 -30Q70 -54 120 -30" stroke={INK} strokeWidth={6} fill="none" />
    <ellipse cx={70} cy={-48} rx={30} ry={10} fill="url(#brass)" stroke={INK} strokeWidth={5} />
    <circle cx={70} cy={-62} r={10} fill="url(#brass)" stroke={INK} strokeWidth={4} />
    <ellipse cx={40} cy={-16} rx={20} ry={10} fill="#fff" opacity={0.6} transform="rotate(-24 40 -16)" />
    <path d="M10 20Q70 44 130 20" stroke={RUBY} strokeWidth={8} fill="none" />
  </g>
);
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; steam?: number; fill?: number}> = ({t, x, y, s = 1, steam = 1, fill = 1}) => (
  // x, y = the bottom of the saucer
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={-6} rx={58} ry={12} fill="url(#porc)" stroke={INK} strokeWidth={5} />
    <path d="M40 -46Q66 -46 62 -28Q58 -14 36 -18" stroke={INK} strokeWidth={10} fill="none" />
    <path d="M40 -46Q66 -46 62 -28Q58 -14 36 -18" stroke="#fff" strokeWidth={5} fill="none" />
    <path d="M-40 -58Q-38 -14 0 -12Q38 -14 40 -58Z" fill="url(#porc)" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-58} rx={40} ry={9} fill={fill > 0 ? '#b8692e' : '#f4f0ea'} stroke={INK} strokeWidth={4} />
    <path d="M-40 -50Q0 -40 40 -50" stroke={MARI} strokeWidth={4} fill="none" />
    {steam > 0 &&
      [0, 1, 2].map((i) => {
        const q = (t * 0.5 + i / 3) % 1;
        return <path key={i} d={`M${-16 + i * 16} ${-70 - q * 90}q${sn(t, 1.4, i * 0.3) * 14} -20 0 -40`} stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={steam * Math.sin(q * Math.PI) * 0.8} />;
      })}
  </g>
);

/* ---------------------------------------------------------------- a dog with its own umbrella ---- */
export const Pup: React.FC<{t: number; x: number; y: number; s?: number; go?: number; brolly?: number}> = ({t, x, y, s = 1, go = 1, brolly = 1}) => {
  const ph = t * 3.4 * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 4 * go;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={2} rx={70} ry={9} fill="#2c2a6a" opacity={0.22} />
      {[-40, -24, 26, 42].map((d, i) => (
        <path key={d} d={`M${d} -36L${d + Math.sin(ph + i * 1.6) * 10 * go} -4`} stroke={INK} strokeWidth={14} />
      ))}
      {[-40, -24, 26, 42].map((d, i) => (
        <path key={'i' + d} d={`M${d} -36L${d + Math.sin(ph + i * 1.6) * 10 * go} -4`} stroke="#e8b06a" strokeWidth={7} />
      ))}
      <g transform={`translate(0 ${-bob})`}>
        <path d={`M-56 -50Q-86 ${-80 + sn(t, 0.3) * 10} -76 -96`} stroke={INK} strokeWidth={12} fill="none" />
        <path d={`M-56 -50Q-86 ${-80 + sn(t, 0.3) * 10} -76 -96`} stroke="#e8b06a" strokeWidth={6} fill="none" />
        <ellipse cx={0} cy={-50} rx={60} ry={28} fill="#e8b06a" stroke={INK} strokeWidth={5} />
        <ellipse cx={-14} cy={-60} rx={22} ry={12} fill="#fff1d8" opacity={0.8} />
        <g transform="translate(58 -78)">
          <circle r={30} fill="#e8b06a" stroke={INK} strokeWidth={5} />
          <path d="M-14 -22Q-30 -6 -24 14Q-12 4 -8 -14Z" fill="#9a5a2c" stroke={INK} strokeWidth={4} />
          <ellipse cx={26} cy={8} rx={10} ry={8} fill={INK} />
          <circle cx={8} cy={-6} r={5} fill={INK} />
          <path d="M12 18Q20 24 26 18" stroke={INK} strokeWidth={3} fill="none" />
        </g>
        <rect x={-30} y={-80} width={44} height={14} rx={6} fill={RUBY} stroke={INK} strokeWidth={3} />
        {brolly > 0 && <Brolly x={-6} y={-64} s={0.4} open={brolly} a={6} t={t} />}
      </g>
    </g>
  );
};

/* ---------------------------------------------------------------- shop fronts drawn into the Mall ---- */
/** the shawl shop: a sign that swings round from SHAWLS to UMBRELLAS (turn 0..1) and a window that fills with umbrellas (umb 0..1) */
export const ShawlShop: React.FC<{t: number; x: number; y: number; s?: number; turn: number; umb: number; lit?: number}> = ({t, x, y, s = 1, turn, umb, lit = 0}) => {
  const sx = Math.cos(turn * Math.PI),
    side = turn < 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {lit > 0 && <Glow x={0} y={60} r={360} c="#fff0a0" o={lit * (0.8 + 0.2 * sn(t, 1))} />}
      {/* the hanging sign on its bracket */}
      <path d="M-170 -40H170" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d="M-120 -40V-10M120 -40V-10" stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 30) scale(${Math.max(0.04, Math.abs(sx))} 1) rotate(${sn(t, 2.3) * 0.8})`}>
        <rect x={-170} y={-40} width={340} height={84} rx={16} fill={side ? PLUM : RUBY} stroke={INK} strokeWidth={7} />
        <rect x={-158} y={-30} width={324} height={16} rx={8} fill="#fff" opacity={0.22} />
        <text x={0} y={20} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={side ? 50 : 42} fill={side ? '#ffd76a' : '#fff'}>
          {side ? 'SHAWLS' : 'UMBRELLAS'}
        </text>
      </g>
      {/* shawls in the window, then umbrellas */}
      <g transform="translate(0 110)">
        {[...Array(5)].map((_, i) => {
          const q = cl(umb * 5 - i);
          return (
            <g key={i} transform={`translate(${-150 + i * 75} 0)`}>
              <path d={`M-30 0Q0 ${-12 + sn(t, 2, i * 0.2) * 3} 30 0L${26 - 8 * q} ${150 - 100 * q}H${-26 + 8 * q}Z`} fill={['#6b2f6e', '#1fa39a', '#ffb323', '#ef6a8a', '#2f7fc1'][i]} stroke={INK} strokeWidth={4} opacity={1 - q} />
              {q > 0 && <Brolly x={0} y={130} s={0.36 * q} open={1} t={t} a={(i - 2) * 6} />}
            </g>
          );
        })}
      </g>
    </g>
  );
};
/** a bright chemist's counter, shelves of medicine boxes behind (full 0..1); cap 0..1 draws the price ceiling */
export const Chemist: React.FC<{t: number; full: number}> = ({t, full}) => {
  const cols = ['#e9f6ff', '#fff2c8', '#ffe1ea', '#e2f7e6'];
  return (
    <g strokeLinejoin="round">
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={360} y={250 + r * 170} width={1200} height={22} rx={6} fill="url(#cedar)" stroke={INK} strokeWidth={5} />
          {[...Array(13)].map((_, i) => {
            const q = cl(full * 14 - i - r * 0.6);
            if (q <= 0) return null;
            const h = 90 + ((i * 17 + r * 7) % 4) * 14;
            return (
              <g key={i} transform={`translate(${400 + i * 90} ${250 + r * 170}) scale(${q})`}>
                <rect x={-34} y={-h} width={68} height={h} rx={6} fill={cols[(i + r) % 4]} stroke={INK} strokeWidth={4} />
                <rect x={-34} y={-h + 18} width={68} height={16} fill={['#2f9aa0', RUBY, BLUE, '#3bb273'][(i * 3 + r) % 4]} />
                <path d={`M-6 ${-h / 2 + 10}h12M0 ${-h / 2 + 4}v12`} stroke="#3bb273" strokeWidth={5} />
              </g>
            );
          })}
        </g>
      ))}
      <path d="M220 820H1700V1120H220Z" fill="url(#cedar)" stroke={INK} strokeWidth={7} />
      <rect x={200} y={790} width={1520} height={44} rx={14} fill="#f6e7c8" stroke={INK} strokeWidth={6} />
      <rect x={230} y={798} width={1460} height={10} rx={5} fill="#fff" opacity={0.6} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={280 + i * 360} y={870} width={300} height={200} rx={14} fill="none" stroke="#5a3418" strokeWidth={5} opacity={0.5} />
      ))}
      <g transform={`translate(1620 120) rotate(${sn(t, 3) * 2})`}>
        <rect x={-60} y={-60} width={120} height={120} rx={20} fill="#fff" stroke={INK} strokeWidth={6} />
        <path d="M-14 -42H14V-14H42V14H14V42H-14V14H-42V-14H-14Z" fill="#2fb36a" stroke={INK} strokeWidth={4} />
        <Glow x={0} y={0} r={120} c="#b8ffcf" o={0.5 + 0.2 * sn(t, 1.2)} />
      </g>
    </g>
  );
};

/* ---------------------------------------------------------------- the price graph ---- */
/** the graph lives in a box; price goes up, quantity goes right. Lines are drawn in unit space (0..1). */
export type GBox = {x: number; y: number; w: number; h: number};
export const gp = (b: GBox, q: number, p: number): [number, number] => [b.x + q * b.w, b.y + b.h - p * b.h];
/** demand: high price, few wanted. shift moves the whole line right */
export const dLine = (q: number, shift = 0) => 0.92 - (q - shift) * 0.84;
/** supply: high price, more for sale */
export const sLine = (q: number) => 0.08 + q * 0.84;
export const cross = (shift = 0): [number, number] => {
  const q = (0.84 + 0.84 * shift) / 1.68;
  return [q, sLine(q)];
};
export const Axes: React.FC<{b: GBox; p?: number; c?: string; qLabel?: string}> = ({b, p = 1, c = '#16324a', qLabel = 'UMBRELLAS'}) =>
  p <= 0 ? null : (
    <g opacity={cl(p * 2)} strokeLinecap="round">
      <path d={`M${b.x} ${b.y + b.h}V${b.y + b.h - b.h * cl(p)}`} stroke={c} strokeWidth={10} />
      <path d={`M${b.x} ${b.y + b.h}H${b.x + b.w * cl(p)}`} stroke={c} strokeWidth={10} />
      <path d={`M${b.x - 18} ${b.y + 26}L${b.x} ${b.y - 4}L${b.x + 18} ${b.y + 26}`} stroke={c} strokeWidth={10} fill="none" opacity={p > 0.9 ? 1 : 0} />
      <path d={`M${b.x + b.w - 26} ${b.y + b.h - 18}L${b.x + b.w + 4} ${b.y + b.h}L${b.x + b.w - 26} ${b.y + b.h + 18}`} stroke={c} strokeWidth={10} fill="none" opacity={p > 0.9 ? 1 : 0} />
      <text x={b.x - 34} y={b.y + b.h / 2} transform={`rotate(-90 ${b.x - 34} ${b.y + b.h / 2})`} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={c}>
        PRICE
      </text>
      <text x={b.x + b.w / 2} y={b.y + b.h + 66} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={c}>
        {qLabel}
      </text>
    </g>
  );
/** a line of the graph that draws itself as p goes 0..1 */
export const GLine: React.FC<{b: GBox; f: (q: number) => number; p: number; c: string; q0?: number; q1?: number; w?: number; glow?: number; label?: string; lq?: number; left?: boolean}> = ({
  b, f, p, c, q0 = 0.02, q1 = 0.98, w = 16, glow = 0, label, lq = 0.9, left,
}) => {
  if (p <= 0) return null;
  const pts: string[] = [];
  const N = 30;
  for (let i = 0; i <= N; i++) {
    const q = mix(q0, mix(q0, q1, cl(p)), i / N),
      v = f(q);
    if (v < -0.02 || v > 1.02) continue;
    const [x, y] = gp(b, q, v);
    pts.push(`${x},${y}`);
  }
  const [lx, ly] = gp(b, lq, f(lq));
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      {glow > 0 && <polyline points={pts.join(' ')} stroke={c} strokeWidth={w * 3} opacity={0.25 * glow} />}
      <polyline points={pts.join(' ')} stroke="#ffffff" strokeWidth={w + 10} />
      <polyline points={pts.join(' ')} stroke={c} strokeWidth={w} />
      {label && p > 0.95 && (
        <text x={left ? lx - 30 : lx + 24} y={left ? ly - 26 : ly + 14} textAnchor={left ? 'end' : 'start'} fontFamily={F} fontWeight={800} fontSize={46} fill={c} stroke="#fff" strokeWidth={10} paintOrder="stroke">
          {label}
        </text>
      )}
    </g>
  );
};

/* ---------------------------------------------------------------- small signs ---- */
/** a card tag on a string with a price that flips over (flip 0..1 from a to b) */
export const PriceTag: React.FC<{t: number; x: number; y: number; s?: number; a: string; b?: string; flip?: number; c?: string}> = ({t, x, y, s = 1, a, b, flip = 0, c = '#fff4df'}) => {
  const k = Math.cos(flip * Math.PI),
    txt = flip < 0.5 || !b ? a : b;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 1.6) * 5})`} strokeLinejoin="round">
      <path d="M0 -70V-4" stroke={INK} strokeWidth={4} />
      <g transform={`scale(${Math.max(0.04, Math.abs(k))} 1)`}>
        <path d="M-90 0H70L104 46L70 92H-90Z" fill={flip >= 0.5 && b ? '#ffe36a' : c} stroke={INK} strokeWidth={6} />
        <circle cx={76} cy={46} r={9} fill="#fff" stroke={INK} strokeWidth={4} />
        <text x={-8} y={66} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={54} fill={flip >= 0.5 && b ? RUBY : INK}>
          {txt}
        </text>
      </g>
    </g>
  );
};
/** a wall clock face drawn over the painted one; h = hours turned */
export const ClockHands: React.FC<{x: number; y: number; r: number; h: number}> = ({x, y, r, h}) => (
  <g transform={`translate(${x} ${y})`} strokeLinecap="round">
    <circle r={r} fill="#fff8ea" stroke="#6a3e1c" strokeWidth={r * 0.18} />
    {[...Array(12)].map((_, i) => (
      <path key={i} d={`M0 ${-r * 0.78}V${-r * 0.64}`} stroke="#6a3e1c" strokeWidth={r * 0.06} transform={`rotate(${i * 30})`} />
    ))}
    <path d={`M0 0V${-r * 0.48}`} stroke={INK} strokeWidth={r * 0.1} transform={`rotate(${270 + h * 30})`} />
    <path d={`M0 0V${-r * 0.7}`} stroke={RUBY} strokeWidth={r * 0.07} transform={`rotate(${h * 360})`} />
    <circle r={r * 0.08} fill={INK} />
  </g>
);
/** a big card with a word on it, navy on white, that drops in like a shutter */
export const Shutter: React.FC<{t: number; a: number; b?: number; x: number; y: number; w: number; c?: string; children: string; s?: number}> = ({t, a, b = 1e9, x, y, w, c = RUBY, children, s = 96}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.45, back),
    out = pr(t, b - 0.25, b, eio);
  const h = s * 1.7;
  return (
    <g transform={`translate(${x} ${y - (1 - p) * 500 - out * 600}) rotate(${sn(t, 2.6) * 1.2})`}>
      <path d={`M${-w * 0.3} ${-h / 2 - 90}L${-w * 0.3} ${-h / 2}M${w * 0.3} ${-h / 2 - 90}L${w * 0.3} ${-h / 2}`} stroke={INK} strokeWidth={6} />
      <rect x={-w / 2} y={-h / 2 + 8} width={w} height={h} rx={24} fill="#2c1a3a" opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={24} fill="#fffaf0" stroke={INK} strokeWidth={8} />
      <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} rx={16} fill="none" stroke={c} strokeWidth={6} />
      <text x={0} y={s * 0.35} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
/** a pair of bars: how many people want, how many the shop has */
export const Meter: React.FC<{t: number; x: number; y: number; want: number; have: number; o?: number; max?: number}> = ({t, x, y, want, have, o = 1, max = 40}) =>
  o <= 0 ? null : (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * cl(o)})`}>
      <rect x={-20} y={-300} width={440} height={340} rx={28} fill="#fffaf0" stroke={INK} strokeWidth={7} />
      {[
        ['WANT', want, BLUE, 40],
        ['HAVE', have, RUBY, 240],
      ].map(([l, v, c, dx]: any) => (
        <g key={l} transform={`translate(${dx} 0)`}>
          <rect x={20} y={-30 - 200 * cl(v / max)} width={120} height={200 * cl(v / max) + 2} rx={10} fill={c} stroke={INK} strokeWidth={5} />
          <text x={80} y={-44 - 200 * cl(v / max)} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={52} fill={INK}>
            {Math.round(v)}
          </text>
          <text x={80} y={22} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={42} fill={INK}>
            {l}
          </text>
        </g>
      ))}
    </g>
  );
/** a rupee note flying from a to b as p goes 0..1 */
export const Note: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <rect x={-44} y={-22} width={88} height={44} rx={5} fill="url(#note)" stroke="#3d6b3a" strokeWidth={4} />
    <circle cx={0} cy={0} r={12} fill="none" stroke="#3d6b3a" strokeWidth={4} />
    <text x={-30} y={-6} fontFamily={F} fontWeight={800} fontSize={14} fill="#3d6b3a">
      ₹
    </text>
  </g>
);
export const sparkle = (t: number, x: number, y: number, r: number, seed = 0) => (
  <Spark key={seed} x={x} y={y} r={r * Math.abs(sn(t, 1.1, seed))} c="#fffbe0" />
);
export {eo, eio};
