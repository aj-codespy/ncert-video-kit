// The cast and props of "How Do You Add a Hundred Numbers in a Breath?". People and places are painted; tiles, chalk, desks and the rest are drawn here.
import React from 'react';
import {Eye, Pic, Txt, back, blink, cl, ei, eo, fontFamily, hOf, makePeople, mix, pr, rnd, sn, type Person} from '@kit';

export const INK = '#3a230f'; // warm dark outline, as in the paintings
export const NAVY = '#1b2a4a';
export const CHALK = '#f6f3e8';
export const BLUE = '#2f5fd0';
export const CORAL = '#f2725a';
export const GOLDC = '#f5b82e';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ---------- people ---------- */
// Zoya's poses are painted without a face: hers is drawn here. Mr Mehra's face is painted, but his glasses are empty: only his eyes are drawn.
const girl = {skin: '#d99a6c', brow: '#2a1a14', lips: '#9c3b3b', size: 1.75};
const ZOYA = {
  zoya_done: {face: [212, 212, 40], ...girl},
  zoya_draw: {face: [268, 178, 30], ...girl, tilt: -4},
  zoya_sleep: {face: [232, 232, 36], ...girl, tilt: 8},
} satisfies Record<string, Person>;
const Z = makePeople(ZOYA as Record<keyof typeof ZOYA, Person>, 'zoya_done');
export type ZPose = keyof typeof ZOYA;
export type MPose = 'mehra_sleep' | 'mehra_peek' | 'mehra_point' | 'mehra_teach';
const MH = 1617, // the height of mehra_peek in its own pixels: the ruler for both people
  ZH = 1516;
/** Zoya. x,y = between her feet; gh = how tall Mr Mehra would stand here (both share one scale) */
export const Zoya: React.FC<{t: number; id: ZPose; x: number; y: number; gh: number; mood?: any; lx?: number; ly?: number; shut?: number; flip?: boolean; a?: number; o?: number}> = ({t, id, x, y, gh, ...r}) => (
  <Z.Kid t={t} id={id} x={x} y={y} gh={(gh * ZH) / MH} seed={0.7} {...r} />
);
/** where a pixel of Zoya's picture is on screen */
export const atZ = (id: ZPose, x: number, y: number, gh: number, px: number, py: number, flip = false) => Z.at(id, x, y, (gh * ZH) / MH, px, py, flip);
/** his eyes: x, y, half width in the pixels of each picture, and the slant of his head */
const MEYES: Record<MPose, {at: [number, number, number][]; tilt: number; lx: number; ly: number}> = {
  mehra_sleep: {at: [[602, 233, 17], [672, 272, 13]], tilt: 24, lx: 0, ly: 0},
  mehra_peek: {at: [[178, 222, 15], [286, 200, 15]], tilt: -11, lx: 0, ly: 0},
  mehra_point: {at: [[374, 195, 14.5], [444, 181, 8.5]], tilt: 0, lx: 0.5, ly: -0.25},
  mehra_teach: {at: [[352, 201, 15], [462, 201, 15]], tilt: 0, lx: 0.2, ly: 0},
};
/** Mr Mehra. x,y = between his feet; gh = his standing height on screen. sag squashes him (tired), lean tips him.
 *  lx, ly = where he looks (in the picture, before flip); one = only one eye open; wide = both eyes wide open */
export const Mehra: React.FC<{t: number; id: MPose; x: number; y: number; gh: number; flip?: boolean; a?: number; sag?: number; o?: number; lx?: number; ly?: number; one?: boolean; wide?: number}> = ({t, id, x, y, gh, flip, a = 0, sag = 0, o = 1, lx, ly, one, wide = 0}) => {
  if (o <= 0) return null;
  const k = gh / MH,
    W = id === 'mehra_sleep' ? 840 : id === 'mehra_peek' ? 515 : id === 'mehra_point' ? 951 : 851,
    H = hOf(id, W),
    breath = id === 'mehra_sleep' ? sn(t, 3.6) * 0.012 : sn(t, 2.9, 0.2) * 0.004;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * (1 + breath - sag * 0.05)}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      {MEYES[id].at.map(([ex, ey, r], i) => (
        <g key={i} transform={`rotate(${MEYES[id].tilt} ${ex} ${ey})`}>
          <Eye
            x={ex}
            y={ey}
            r={r * (1 + wide * 0.2)}
            ry={(r + 3) * (1 + wide * 0.25)}
            lx={lx ?? MEYES[id].lx}
            ly={ly ?? MEYES[id].ly}
            lid={cl(0.24 + sag * 0.3) * (1 - wide)}
            p={0.56 - wide * 0.1}
            skin="#dca27c"
            closed={id === 'mehra_sleep' || (one && i === 0) ? 1 : blink(t, 0.35) * (1 - wide)}
            line={INK}
            pc="#2a1710"
            w="#fffaf0"
          />
        </g>
      ))}
    </g>
  );
};
/** where a pixel of one of Mr Mehra's pictures is on screen */
export const atM = (id: MPose, x: number, y: number, gh: number, px: number, py: number, flip = false): [number, number] => {
  const k = gh / MH,
    W = id === 'mehra_sleep' ? 840 : id === 'mehra_peek' ? 515 : id === 'mehra_point' ? 951 : 851,
    H = hOf(id, W);
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** a soft shadow on the floor */
export const Shadow: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => (
  <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.07} fill="#6a4a8a" opacity={o} />
);

/* ---------- shared colours ---------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="hWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e9b66d" />
      <stop offset=".5" stopColor="#c98a42" />
      <stop offset="1" stopColor="#9a5f28" />
    </linearGradient>
    <linearGradient id="hWoodTop" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#f6cf8c" />
      <stop offset="1" stopColor="#d69a50" />
    </linearGradient>
    <linearGradient id="hBlue" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#6f9cff" />
      <stop offset=".45" stopColor="#3466dd" />
      <stop offset="1" stopColor="#1f45a8" />
    </linearGradient>
    <linearGradient id="hCoral" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffb39b" />
      <stop offset=".45" stopColor="#f2725a" />
      <stop offset="1" stopColor="#c84a3a" />
    </linearGradient>
    <linearGradient id="hGold" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffe28a" />
      <stop offset=".5" stopColor="#f5b82e" />
      <stop offset="1" stopColor="#c98612" />
    </linearGradient>
    <linearGradient id="hGrey" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#c9d3e6" />
      <stop offset="1" stopColor="#8796b8" />
    </linearGradient>
    <linearGradient id="hSlate" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#4c5a63" />
      <stop offset="1" stopColor="#2b353c" />
    </linearGradient>
    <linearGradient id="hPaper" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf6" />
      <stop offset="1" stopColor="#efe6cf" />
    </linearGradient>
    <linearGradient id="hScroll" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fbecc4" />
      <stop offset="1" stopColor="#e2c98e" />
    </linearGradient>
    <radialGradient id="hFrog" cx=".38" cy=".3" r=".8">
      <stop offset="0" stopColor="#b8f28a" />
      <stop offset=".6" stopColor="#62c04a" />
      <stop offset="1" stopColor="#2f8a3a" />
    </radialGradient>
    <radialGradient id="hMoon" cx=".4" cy=".35" r=".7">
      <stop offset="0" stopColor="#fffbe8" />
      <stop offset="1" stopColor="#f3d98a" />
    </radialGradient>
  </defs>
);

/* ---------- a honey-wood desk drawn in front of whoever leans on it. x,y = the front edge of its top; w wide; h down to the floor ---------- */
export const Desk: React.FC<{x: number; y: number; w: number; h: number; d?: number; children?: any}> = ({x, y, w, h, d = 0.1, children}) => {
  const D = w * d,
    th = w * 0.06, // thickness of the top
    lw = w * 0.07; // leg width
  return (
    <g strokeLinejoin="round" stroke={INK} strokeWidth={w * 0.007}>
      <ellipse cx={x + w / 2} cy={y + h} rx={w * 0.6} ry={w * 0.05} fill="#6a4a8a" opacity={0.22} stroke="none" />
      {/* the back legs, in shade */}
      <rect x={x + D * 0.6 + w * 0.05} y={y - D} width={lw * 0.8} height={h + D * 0.4} fill="#8a5424" />
      <rect x={x + w + D * 0.6 - w * 0.05 - lw * 0.8} y={y - D} width={lw * 0.8} height={h + D * 0.4} fill="#8a5424" />
      <path d={`M${x + D * 0.6} ${y - D}H${x + w + D * 0.6}L${x + w} ${y}H${x}Z`} fill="url(#hWoodTop)" />
      {children}
      <rect x={x} y={y} width={w} height={th} rx={w * 0.01} fill="#c88a46" />
      <rect x={x + w * 0.04} y={y + th} width={w * 0.92} height={w * 0.14} fill="url(#hWood)" />
      <rect x={x + w * 0.36} y={y + th + w * 0.035} width={w * 0.28} height={w * 0.07} rx={w * 0.012} fill="#d9a05a" />
      <circle cx={x + w * 0.5} cy={y + th + w * 0.07} r={w * 0.012} fill="url(#hGold)" />
      {/* the front legs */}
      <path d={`M${x + w * 0.04} ${y + th}h${lw}l${-lw * 0.12} ${h - th}h${-lw * 0.76}Z`} fill="url(#hWood)" />
      <path d={`M${x + w * 0.96} ${y + th}h${-lw}l${lw * 0.12} ${h - th}h${lw * 0.76}Z`} fill="url(#hWood)" />
      <rect x={x + w * 0.05} y={y + w * 0.008} width={w * 0.9} height={w * 0.012} rx={3} fill="#fff" opacity={0.35} stroke="none" />
    </g>
  );
};

/* ---------- chalk: words that write themselves from left to right ---------- */
export const Chalk: React.FC<{t: number; a: number; d?: number; x: number; y: number; s: number; c?: string; anchor?: 'start' | 'middle' | 'end'; o?: number; w?: number; children: string}> = ({
  t, a, d = 0.6, x, y, s, c = CHALK, anchor = 'start', o = 1, w, children,
}) => {
  if (t < a || o <= 0) return null;
  const W = Math.max(w ?? 0, children.length * s * 0.7),
    x0 = anchor === 'start' ? x : anchor === 'middle' ? x - W / 2 : x - W,
    p = pr(t, a, a + d, lin),
    id = `ch${Math.round(x * 7 + y * 3 + a * 100)}`;
  return (
    <g opacity={o}>
      <clipPath id={id}>
        <rect x={x0 - s * 0.3} y={y - s * 1.2} width={(W + s * 0.6) * p} height={s * 1.6} />
      </clipPath>
      <text clipPath={p < 1 ? `url(#${id})` : undefined} x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={700} fontSize={s} fill={c} opacity={0.94} style={{letterSpacing: s * 0.02}}>
        {children}
      </text>
      {p > 0 && p < 1 && <circle cx={x0 + W * p} cy={y - s * 0.3} r={s * 0.1} fill="#fff" opacity={0.9} />}
    </g>
  );
};
/** a hand-drawn chalk line that draws itself */
export const ChalkLine: React.FC<{t: number; a: number; d?: number; path: string; len: number; w?: number; c?: string; o?: number}> = ({t, a, d = 0.4, path, len, w = 7, c = CHALK, o = 1}) =>
  t < a ? null : <path d={path} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - pr(t, a, a + d, lin))} opacity={0.92 * o} />;

/* ---------- a word card: navy on white, or white on a colour; it hangs and sways ---------- */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 64, c = '#fffaf0', fg = NAVY, r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b, ei)),
    w = [...children].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.92 : /[ ,.1il:]/.test(ch) ? 0.34 : /[A-Z0-9+=×−]/.test(ch) ? 0.7 : 0.6), 0) * s + s * 1.1,
    h = s * 1.55;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + sn(t, 3.7, x / 300) * 1.2}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 9} width={w} height={h} rx={h * 0.32} fill="#3a2a6a" opacity={0.22} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.32} fill={c} stroke={NAVY} strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};
/** a number that counts up from a to b between two moments */
export const count = (t: number, a: number, b: number, from: number, to: number) => Math.round(mix(from, to, pr(t, a, b, eo)));
export const fmt = (n: number) => n.toLocaleString('en-US');

/* ---------- tiles ---------- */
/** one column of glossy tiles. x = left, y = bottom, w = width, n = how many tiles (fractional = still rising), u = tile height. down = hangs from y instead */
export const Column: React.FC<{x: number; y: number; w: number; n: number; u: number; c?: 'blue' | 'coral' | 'gold' | 'grey'; down?: boolean; glow?: number; lines?: boolean}> = ({x, y, w, n, u, c = 'blue', down, glow = 0, lines = true}) => {
  if (n <= 0) return null;
  const H = n * u,
    top = down ? y : y - H,
    fill = c === 'blue' ? 'url(#hBlue)' : c === 'coral' ? 'url(#hCoral)' : c === 'gold' ? 'url(#hGold)' : 'url(#hGrey)',
    edge = c === 'blue' ? '#0f2a6e' : c === 'coral' ? '#8a2a1e' : c === 'gold' ? '#7a4e08' : '#4a5470',
    sw = Math.min(4, Math.max(1, w * 0.06));
  return (
    <g>
      {glow > 0 && <rect x={x - 8} y={top - 8} width={w + 16} height={H + 16} rx={10} fill="#fff6b0" opacity={glow * 0.8} />}
      <rect x={x} y={top} width={w} height={H} rx={Math.min(6, w * 0.15)} fill={fill} stroke={edge} strokeWidth={sw} />
      {lines && u > 9 &&
        [...Array(Math.max(0, Math.ceil(n) - 1))].map((_, i) => (
          <rect key={i} x={x + sw} y={down ? top + (i + 1) * u - 1 : y - (i + 1) * u - 1} width={w - 2 * sw} height={2} fill={edge} opacity={0.45} />
        ))}
      <rect x={x + w * 0.14} y={top + Math.min(6, H * 0.1)} width={Math.max(1.5, w * 0.14)} height={Math.max(0, H - Math.min(12, H * 0.2))} rx={w * 0.07} fill="#fff" opacity={0.35} />
    </g>
  );
};

/* ---------- a small yawning tile (it has a face) ---------- */
export const TileFace: React.FC<{t: number; x: number; y: number; s: number; yawn?: number; c?: string}> = ({t, x, y, s, yawn = 0, c = 'url(#hBlue)'}) => (
  <g transform={`translate(${x} ${y}) scale(${s / 100})`} strokeLinejoin="round">
    <rect x={-50} y={-50} width={100} height={100} rx={16} fill={c} stroke="#0f2a6e" strokeWidth={6} />
    <rect x={-38} y={-40} width={14} height={78} rx={7} fill="#fff" opacity={0.35} />
    {[-18, 18].map((d) =>
      yawn > 0.3 || blink(t, 2) > 0.5 ? (
        <path key={d} d={`M${d - 10} -8q10 7 20 0`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
      ) : (
        <g key={d}>
          <ellipse cx={d} cy={-8} rx={9} ry={11} fill="#fff" />
          <circle cx={d + 2} cy={-6} r={5} fill={NAVY} />
        </g>
      ),
    )}
    <ellipse cy={22} rx={8 + yawn * 6} ry={3 + yawn * 16} fill="#3a0d1e" />
  </g>
);

/* ---------- sleepy z's rising from a point ---------- */
export const Zzz: React.FC<{t: number; x: number; y: number; s?: number; n?: number; c?: string; o?: number}> = ({t, x, y, s = 60, n = 3, c = '#ffffff', o = 1}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.45 + i / n) % 1;
      return (
        <text key={i} x={x + q * s * 1.6 + sn(t, 1.6, i * 0.3) * s * 0.15} y={y - q * s * 2.4} fontFamily={fontFamily} fontWeight={800} fontSize={s * (0.5 + q * 0.7)} fill={c} stroke={NAVY} strokeWidth={s * 0.09} paintOrder="stroke" opacity={Math.sin(q * Math.PI)} transform={`rotate(${-12 + q * 20} ${x + q * s * 1.6} ${y - q * s * 2.4})`}>
          z
        </text>
      );
    })}
  </g>
);

/* ---------- a music note from the wedding next door ---------- */
export const Note: React.FC<{x: number; y: number; s?: number; a?: number; c?: string; dbl?: boolean; o?: number}> = ({x, y, s = 1, a = 0, c = GOLDC, dbl, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
    {dbl ? (
      <>
        <path d="M-10 0V-58L34 -68V-12" fill="none" strokeWidth={8} stroke={INK} />
        <path d="M-10 0V-58L34 -68V-12" fill="none" strokeWidth={4} stroke={c} />
        <path d="M-10 -58L34 -68V-56L-10 -46Z" fill={c} />
        <ellipse cx={-20} cy={0} rx={14} ry={10} fill={c} transform="rotate(-20 -20 0)" />
        <ellipse cx={24} cy={-12} rx={14} ry={10} fill={c} transform="rotate(-20 24 -12)" />
      </>
    ) : (
      <>
        <path d="M8 0V-62Q22 -50 30 -36" fill="none" strokeWidth={9} stroke={INK} strokeLinecap="round" />
        <path d="M8 0V-62Q22 -50 30 -36" fill="none" strokeWidth={4.5} stroke={c} strokeLinecap="round" />
        <ellipse cx={-3} cy={0} rx={14} ry={10} fill={c} transform="rotate(-20 -3 0)" />
      </>
    )}
  </g>
);

/* ---------- a stopwatch ---------- */
export const Stopwatch: React.FC<{t: number; x: number; y: number; r: number; sec: number}> = ({t, x, y, r, sec}) => {
  const g = (sec / 60) * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.2) * 3})`} strokeLinejoin="round">
      <ellipse cx={r * 0.12} cy={r * 1.12} rx={r * 0.9} ry={r * 0.12} fill="#6a4a8a" opacity={0.2} />
      <rect x={-r * 0.16} y={-r * 1.32} width={r * 0.32} height={r * 0.3} rx={r * 0.06} fill="url(#hGold)" stroke={INK} strokeWidth={r * 0.04} />
      <rect x={-r * 0.28} y={-r * 1.44} width={r * 0.56} height={r * 0.16} rx={r * 0.08} fill="url(#hGold)" stroke={INK} strokeWidth={r * 0.04} />
      <circle r={r * 1.04} fill="url(#hGold)" stroke={INK} strokeWidth={r * 0.05} />
      <circle r={r * 0.88} fill="#fffaf0" stroke={INK} strokeWidth={r * 0.03} />
      <path d={`M0 0L0 ${-r * 0.82}A${r * 0.82} ${r * 0.82} 0 ${sec > 30 ? 1 : 0} 1 ${Math.sin(g) * r * 0.82} ${-Math.cos(g) * r * 0.82}Z`} fill="#ffd9c8" />
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-r * 0.02} y={-r * 0.84} width={r * 0.04} height={i % 3 ? r * 0.08 : r * 0.15} fill={NAVY} transform={`rotate(${i * 30})`} />
      ))}
      <rect x={-r * 0.035} y={-r * 0.76} width={r * 0.07} height={r * 0.84} rx={r * 0.035} fill={CORAL} stroke={INK} strokeWidth={r * 0.015} transform={`rotate(${(g * 180) / Math.PI})`} />
      <circle r={r * 0.08} fill={NAVY} />
      <text y={r * 0.5} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.34} fill={NAVY}>
        {sec.toFixed(1) + ' s'}
      </text>
    </g>
  );
};

/* ---------- a student of the class: a rounded figure in a royal-blue blazer, seen over a desk. down = head on arms (asleep), w = writing ---------- */
export const Student: React.FC<{t: number; x: number; y: number; s: number; seed: number; down?: number; write?: number; look?: number}> = ({t, x, y, s, seed, down = 0, write = 1, look = 0}) => {
  const girlish = rnd(seed * 3.1) > 0.5,
    hair = ['#2a1a14', '#3b2416', '#1d1414'][Math.floor(rnd(seed * 5.3) * 3)],
    skin = ['#d99a6c', '#c9875a', '#e0a77a', '#b8784e'][Math.floor(rnd(seed * 7.7) * 4)],
    bob = write * (Math.abs(sn(t, 0.42 + rnd(seed) * 0.2, rnd(seed * 2))) * 4) * (1 - down),
    hy = mix(-118, -62, down) + bob,
    hx = mix(0, 10, down) + look * 6,
    pen = write * (1 - down) * sn(t, 0.25 + rnd(seed) * 0.1, rnd(seed * 9)) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {/* shoulders and blazer */}
      <path d="M-70 0Q-72 -66 -36 -78Q0 -88 36 -78Q72 -66 70 0Z" fill="url(#hBlue)" stroke="#0f2a6e" strokeWidth={4} />
      <path d="M-12 -82L0 -52L12 -82Z" fill="#fff" stroke="#0f2a6e" strokeWidth={2.5} />
      <path d="M-30 -76L-8 -30M30 -76L8 -30" stroke={GOLDC} strokeWidth={4} fill="none" opacity={0.9} />
      {/* head */}
      <g transform={`translate(${hx} ${hy}) rotate(${down * 14})`}>
        <ellipse cx={0} cy={0} rx={38} ry={42} fill={skin} stroke={INK} strokeWidth={3.5} />
        <path d={girlish ? 'M-42 4Q-46 -50 0 -48Q46 -50 42 4Q36 -20 22 -30Q0 -18 -30 -26Q-38 -14 -42 4Z' : 'M-40 -6Q-42 -50 0 -48Q42 -50 40 -6Q32 -30 0 -32Q-30 -30 -40 -6Z'} fill={hair} stroke={INK} strokeWidth={3} />
        {girlish && <path d="M36 -6Q56 20 46 58" stroke={hair} strokeWidth={12} fill="none" strokeLinecap="round" />}
        {down > 0.5 ? (
          [-14, 14].map((d) => <path key={d} d={`M${d - 7} 6q7 5 14 0`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />)
        ) : (
          <>
            {[-14, 14].map((d) => (
              <path key={d} d={`M${d - 7} 10q7 4 14 0`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            ))}
            <path d="M-6 26q6 3 12 0" stroke="#8a3a2a" strokeWidth={3} fill="none" strokeLinecap="round" />
          </>
        )}
      </g>
      {/* arms on the desk, with a pen */}
      <path d={`M-62 -6Q-40 ${-14 - down * 10} -4 ${-10 - down * 8}`} stroke="#1f45a8" strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d={`M62 -6Q40 ${-14 - down * 10} 6 ${-10 - down * 8}`} stroke="#1f45a8" strokeWidth={26} fill="none" strokeLinecap="round" />
      <circle cx={-2 + pen} cy={-12 - down * 8} r={11} fill={skin} stroke={INK} strokeWidth={3} />
      {down < 0.5 && <path d={`M${pen + 4} -18l18 -26`} stroke="#c0392b" strokeWidth={6} strokeLinecap="round" />}
    </g>
  );
};
/** a page on a desk with writing on it */
export const Page: React.FC<{x: number; y: number; w: number; a?: number; children?: any}> = ({x, y, w, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-w / 2 + 6} y={-w * 0.36 + 8} width={w} height={w * 0.72} rx={6} fill="#5a3a2a" opacity={0.25} />
    <rect x={-w / 2} y={-w * 0.36} width={w} height={w * 0.72} rx={6} fill="url(#hPaper)" stroke="#8a7a5a" strokeWidth={2} />
    {[...Array(7)].map((_, i) => (
      <rect key={i} x={-w * 0.44} y={-w * 0.26 + i * w * 0.085} width={w * 0.88} height={1.5} fill="#9cc0e8" opacity={0.6} />
    ))}
    <rect x={-w * 0.36} y={-w * 0.36} width={1.5} height={w * 0.72} fill="#f08a8a" opacity={0.6} />
    {children}
  </g>
);
/** a pen lying or falling */
export const Pen: React.FC<{x: number; y: number; l: number; a?: number}> = ({x, y, l, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    <rect x={-l / 2} y={-l * 0.05} width={l} height={l * 0.1} rx={l * 0.05} fill="url(#hBlue)" stroke={NAVY} strokeWidth={l * 0.015} />
    <path d={`M${l / 2} ${-l * 0.05}L${l * 0.62} 0L${l / 2} ${l * 0.05}Z`} fill={GOLDC} stroke={NAVY} strokeWidth={l * 0.012} />
    <rect x={-l * 0.42} y={-l * 0.075} width={l * 0.28} height={l * 0.03} rx={l * 0.015} fill={GOLDC} stroke={NAVY} strokeWidth={l * 0.01} />
  </g>
);

/* ---------- the frog who hops up the stairs ---------- */
export const Frog: React.FC<{t: number; x: number; y: number; s?: number; jump?: number; flip?: boolean; joy?: boolean}> = ({t, x, y, s = 1, jump = 0, flip, joy}) => {
  const st = 1 + jump * 0.25,
    sq = 1 - jump * 0.15;
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s * sq} ${s * st})`} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
      <ellipse cy={2} rx={40} ry={7} fill="#5a3a5a" opacity={0.25 * (1 - jump)} stroke="none" />
      <path d={`M-30 0Q-48 ${-10 - jump * 10} -34 -22`} fill="none" stroke="#2f8a3a" strokeWidth={12} strokeLinecap="round" />
      <path d={`M30 0Q48 ${-10 - jump * 10} 34 -22`} fill="none" stroke="#2f8a3a" strokeWidth={12} strokeLinecap="round" />
      <ellipse cx={0} cy={-26} rx={36} ry={28} fill="url(#hFrog)" />
      <ellipse cx={0} cy={-18} rx={22} ry={14} fill="#e9f7b8" stroke="none" opacity={0.8} />
      {[-16, 16].map((d) => (
        <g key={d}>
          <circle cx={d} cy={-52} r={13} fill="url(#hFrog)" />
          <circle cx={d} cy={-53} r={8} fill="#fff" strokeWidth={2} />
          {joy || blink(t, 4) > 0.5 ? (
            <path d={`M${d - 5} -52q5 -5 10 0`} fill="none" strokeWidth={3} />
          ) : (
            <circle cx={d + 2} cy={-52} r={4} fill={NAVY} stroke="none" />
          )}
        </g>
      ))}
      <path d={joy ? 'M-14 -34Q0 -20 14 -34Z' : 'M-12 -34Q0 -28 12 -34'} fill={joy ? '#c0392b' : 'none'} strokeWidth={3} strokeLinecap="round" />
      <ellipse cx={-22} cy={-30} rx={6} ry={4} fill="#ff8f7a" opacity={0.6} stroke="none" />
      <ellipse cx={22} cy={-30} rx={6} ry={4} fill="#ff8f7a" opacity={0.6} stroke="none" />
    </g>
  );
};

/* ---------- a slate in a wooden frame ---------- */
export const Slate: React.FC<{x: number; y: number; w: number; a?: number; children?: any}> = ({x, y, w, a = 0, children}) => {
  const h = w * 0.72;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.04} fill="url(#hWood)" stroke={INK} strokeWidth={w * 0.015} />
      <rect x={-w * 0.43} y={-h * 0.4} width={w * 0.86} height={h * 0.8} rx={w * 0.02} fill="url(#hSlate)" />
      <path d={`M${-w * 0.38} ${-h * 0.3}L${-w * 0.1} ${-h * 0.36}`} stroke="#fff" strokeWidth={w * 0.02} opacity={0.15} strokeLinecap="round" />
      {children}
    </g>
  );
};

/* ---------- a paper scroll that unrolls downwards. p = how far ---------- */
export const Scroll: React.FC<{x: number; y: number; w: number; h: number; p: number; children?: any}> = ({x, y, w, h, p, children}) => {
  const H = h * p,
    id = `sc${Math.round(x + y)}`;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <rect x={-w / 2 + 10} y={12} width={w} height={H} fill="#5a3a2a" opacity={0.2} />
      <rect x={-w / 2} y={0} width={w} height={H} fill="url(#hScroll)" stroke="#8a6a3a" strokeWidth={4} />
      <clipPath id={id}>
        <rect x={-w / 2} y={0} width={w} height={H} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {[0, H].map((yy, i) => (
        <g key={i}>
          <rect x={-w / 2 - 24} y={yy - 18} width={w + 48} height={36} rx={18} fill="url(#hScroll)" stroke="#8a6a3a" strokeWidth={4} />
          <rect x={-w / 2 - 40} y={yy - 12} width={18} height={24} rx={6} fill="#9a5f28" stroke={INK} strokeWidth={3} />
          <rect x={w / 2 + 22} y={yy - 12} width={18} height={24} rx={6} fill="#9a5f28" stroke={INK} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

/* ---------- a small carriage that crosses the old square ---------- */
export const Carriage: React.FC<{t: number; x: number; y: number; s: number}> = ({t, x, y, s}) => {
  const spin = t * 300,
    trot = Math.abs(sn(t, 0.5)) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={4}>
      <ellipse cx={-40} cy={4} rx={190} ry={14} fill="#5a3a5a" opacity={0.2} stroke="none" />
      {/* horse */}
      <g transform={`translate(110 ${-trot})`}>
        <path d="M-40 -60Q-40 -96 10 -96Q50 -96 60 -120L86 -150Q104 -140 96 -120L80 -86Q70 -60 40 -56Z" fill="#b5713a" />
        <path d="M-34 -60L-40 -2M-10 -60L-4 -2M30 -60L38 -2M44 -60L56 -2" strokeWidth={9} strokeLinecap="round" stroke="#7a4a22" />
        <path d="M80 -150Q60 -146 54 -118" stroke="#3a2010" strokeWidth={10} fill="none" />
        <circle cx={88} cy={-134} r={4} fill={INK} />
      </g>
      {/* coach */}
      <path d="M-210 -60Q-216 -170 -120 -176Q-40 -178 -30 -100L-30 -60Z" fill="#c7402e" />
      <rect x={-170} y={-150} width={90} height={56} rx={10} fill="#fff3d0" />
      <path d="M-226 -60H40" strokeWidth={6} />
      <path d="M-30 -80L80 -70" strokeWidth={5} />
      {[-180, -60].map((wx, i) => (
        <g key={i} transform={`translate(${wx} -30) rotate(${spin})`}>
          <circle r={i ? 30 : 34} fill="#f5d590" />
          {[0, 45, 90, 135].map((g) => (
            <path key={g} d={`M0 0L${Math.cos((g * Math.PI) / 180) * 30} ${Math.sin((g * Math.PI) / 180) * 30}M0 0L${-Math.cos((g * Math.PI) / 180) * 30} ${-Math.sin((g * Math.PI) / 180) * 30}`} strokeWidth={3} />
          ))}
        </g>
      ))}
    </g>
  );
};

/* ---------- a moon ---------- */
export const Moon: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.8} fill="#fff6c8" opacity={0.25} />
    <circle r={r} fill="url(#hMoon)" stroke="#c9a24a" strokeWidth={3} />
    <circle cx={-r * 0.3} cy={r * 0.2} r={r * 0.16} fill="#e6c36a" opacity={0.6} />
    <circle cx={r * 0.3} cy={-r * 0.25} r={r * 0.1} fill="#e6c36a" opacity={0.6} />
  </g>
);

/* ---------- a whip pan: streaks across the screen ---------- */
export const Whip: React.FC<{t: number; a: number; d?: number; c?: string}> = ({t, a, d = 0.5, c = '#fff8e0'}) => {
  const p = (t - a) / d;
  if (p < 0 || p > 1) return null;
  const o = Math.sin(p * Math.PI);
  return (
    <g opacity={o}>
      <rect width={1920} height={1080} fill={c} opacity={0.55} />
      {[...Array(16)].map((_, i) => (
        <rect key={i} x={2000 - ((p * 3000 + rnd(i) * 1800) % 3200)} y={rnd(i * 3) * 1080} width={500 + rnd(i * 5) * 600} height={10 + rnd(i * 7) * 22} rx={12} fill="#fff" />
      ))}
    </g>
  );
};
/** a dust puff of chalk */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number}> = ({t, a, x, y, r = 60, n = 9}) => {
  const p = (t - a) / 1.1;
  if (p < 0 || p > 1) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = rnd(i * 2.3 + a) * Math.PI * 2,
          e = eo(p);
        return <circle key={i} cx={x + Math.cos(g) * r * e} cy={y + Math.sin(g) * r * 0.6 * e - p * 40} r={r * 0.22 * (1 - p) * (0.6 + rnd(i * 3))} fill="#fffef6" opacity={0.85} />;
      })}
    </g>
  );
};
export {Txt};

/* ---------- a handwritten l (the last term), so it never reads as a capital I. x,y = baseline left; s = font size; p = how much is drawn ---------- */
export const ScriptL: React.FC<{x: number; y: number; s: number; c?: string; o?: number; p?: number}> = ({x, y, s, c = CHALK, o = 1, p = 1}) =>
  o <= 0 || p <= 0 ? null : (
    <path
      d="M4 -8C22 -24 38 -54 34 -68C31 -80 16 -76 14 -60L10 -12C9 2 22 2 32 -8"
      transform={`translate(${x} ${y}) scale(${s / 100})`}
      fill="none"
      stroke={c}
      strokeWidth={11}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={200}
      strokeDashoffset={200 * (1 - cl(p))}
      opacity={o * 0.94}
    />
  );
/** "l = ..." written in chalk: the handwritten l, then the rest */
export const LIs: React.FC<{t: number; a: number; d?: number; x: number; y: number; s: number; c?: string; o?: number; children: string}> = ({t, a, d = 0.4, x, y, s, c = CHALK, o = 1, children}) =>
  t < a ? null : (
    <g>
      <ScriptL x={x} y={y} s={s} c={c} o={o} p={pr(t, a, a + d * 0.3, lin)} />
      <Chalk t={t} a={a + d * 0.3} d={d * 0.7} x={x + s * 0.62} y={y} s={s} c={c} o={o}>
        {children}
      </Chalk>
    </g>
  );

/* ---------- a firework over the wedding: it climbs, bursts and fades. a = when it bursts ---------- */
export const Firework: React.FC<{t: number; a: number; x: number; y: number; r: number; c: string; c2?: string}> = ({t, a, x, y, r, c, c2 = '#ffffff'}) => {
  const up = pr(t, a - 0.45, a, eo),
    p = (t - a) / 1.3;
  if (t < a - 0.45 || p > 1) return null;
  if (t < a)
    return (
      <g>
        <path d={`M${x} ${y + 320 * (1 - up) + 60}L${x} ${y + 320 * (1 - up)}`} stroke={c} strokeWidth={6} strokeLinecap="round" opacity={0.8} />
        <circle cx={x} cy={y + 320 * (1 - up)} r={7} fill="#fff" />
      </g>
    );
  const e = eo(cl(p * 1.6)),
    fade = 1 - cl((p - 0.35) / 0.65);
  return (
    <g opacity={fade}>
      <circle cx={x} cy={y} r={r * 0.9 * e} fill={c} opacity={0.18 * (1 - p)} />
      {[...Array(14)].map((_, i) => {
        const g = (i / 14) * Math.PI * 2 + a,
          rr = r * e,
          dy = p * p * 60;
        return (
          <g key={i}>
            <path d={`M${x + Math.cos(g) * rr * 0.55} ${y + Math.sin(g) * rr * 0.55 + dy}L${x + Math.cos(g) * rr} ${y + Math.sin(g) * rr + dy}`} stroke={i % 2 ? c : c2} strokeWidth={7} strokeLinecap="round" />
            <circle cx={x + Math.cos(g) * rr * 1.08} cy={y + Math.sin(g) * rr * 1.08 + dy} r={6} fill={i % 2 ? c2 : c} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------- a dhol, with its ropes, and a brass trumpet: the band next door ---------- */
export const Dhol: React.FC<{t: number; x: number; y: number; s: number; hit: number}> = ({t, x, y, s, hit}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={4}>
    <ellipse cx={4} cy={58} rx={70} ry={10} fill="#3a1a3a" opacity={0.2} stroke="none" />
    <path d="M-60 -36H60V36H-60Z" fill="url(#hCoral)" />
    <path d={`M-60 -36${[...Array(6)].map((_, i) => `L${-40 + i * 20} ${i % 2 ? -36 : 36}`).join('')}L60 36`} fill="none" stroke="#ffe28a" strokeWidth={4} />
    <rect x={-60} y={-36} width={120} height={10} fill="#ffe28a" opacity={0.6} stroke="none" />
    <ellipse cx={-60} cy={0} rx={14} ry={38} fill="#fff1cf" />
    <ellipse cx={60} cy={0} rx={14} ry={38} fill="#fff1cf" />
    {/* the sticks: one hits on every beat */}
    <path d={`M${-70} ${-70 + hit * 40}L${-56} ${-6}`} stroke="#7a4a22" strokeWidth={8} strokeLinecap="round" transform={`rotate(${-hit * 18} -56 -6)`} />
    <path d={`M${92} ${-60 + (1 - hit) * 30}L${66} ${-4}`} stroke="#7a4a22" strokeWidth={6} strokeLinecap="round" />
    {hit > 0.7 && <path d="M-92 -12l-18 -6M-92 4l-20 2M-90 18l-16 10" stroke="#fff6b0" strokeWidth={5} strokeLinecap="round" />}
  </g>
);
export const Trumpet: React.FC<{t: number; x: number; y: number; s: number; a?: number; blow: number}> = ({t, x, y, s, a = 0, blow}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={4}>
    <rect x={-90} y={-8} width={130} height={16} rx={8} fill="url(#hGold)" />
    <path d="M-40 8C-40 34 20 34 20 8" fill="none" stroke={INK} strokeWidth={14} />
    <path d="M-40 8C-40 34 20 34 20 8" fill="none" stroke="#f5b82e" strokeWidth={8} />
    {[-24, -6, 12].map((vx) => (
      <rect key={vx} x={vx - 5} y={-30} width={10} height={24} rx={4} fill="url(#hGold)" />
    ))}
    <path d={`M40 -8C70 -10 84 -${34 + blow * 6} 96 -${40 + blow * 6}V${40 + blow * 6}C84 ${34 + blow * 6} 70 10 40 8Z`} fill="url(#hGold)" />
    <ellipse cx={96} cy={0} rx={10} ry={40 + blow * 6} fill="#c98612" />
    <rect x={-104} y={-6} width={18} height={12} rx={4} fill="#c98612" />
  </g>
);
