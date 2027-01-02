// The cast and props of "How Fast Is the Cheetah Right Now?". People and places are painted (pictures.json); every prop, number and sign is drawn here.
import React from 'react';
import {Glow, Pic, back, cl, ei, eo, fontFamily, makePeople, mix, pr, rnd, sn, type Person} from '@kit';

export const INK = '#3a2412'; // the warm dark outline of the paintings
export const NAVY = '#1d2f5c';
export const SAFFRON = '#f39a1e';
export const ROSE = '#e8677a';
export const GOLDC = '#f6c445';
export const IVORY = '#fff8ea';
export const FUR = '#ebae5c';

/* ---------------- Meera: painted poses, faces drawn here ---------------- */
const meera = {skin: '#cb8350', brow: '#231a1c', lips: '#8a3a3a', size: 1.55};
const PEOPLE = {
  meera_show: {face: [440, 208, 37], ...meera, tilt: 3},
  meera_point: {face: [352, 202, 40], ...meera, tilt: 2},
  meera_think: {face: [250, 206, 46], ...meera, mouth: true},
  meera_open: {face: [495, 212, 49], ...meera},
} satisfies Record<string, Person>;
export type MeeraPose = keyof typeof PEOPLE;
export const {Kid: Meera, at: meeraAt} = makePeople(PEOPLE as Record<MeeraPose, Person>, 'meera_open');
/** where her hands are, in the picture's own pixels */
export const HAND = {show: [950, 476] as [number, number], point: [820, 278] as [number, number], openL: [92, 1000] as [number, number], openR: [878, 1000] as [number, number]};

export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const fade = (t: number, a: number, b: number, d = 0.25) => pr(t, a, a + d) * (1 - pr(t, b - d, b));

/** gradients used by the props; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="cBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".45" stopColor="#e8b13e" />
      <stop offset="1" stopColor="#99621a" />
    </linearGradient>
    <linearGradient id="cGilt" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2b8" />
      <stop offset=".3" stopColor="#f0c04a" />
      <stop offset=".6" stopColor="#b9801e" />
      <stop offset="1" stopColor="#f7d474" />
    </linearGradient>
    <linearGradient id="cPaper" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#f3e9d4" />
    </linearGradient>
    <linearGradient id="cSteel" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#8f9aa6" />
      <stop offset=".35" stopColor="#f2f6f9" />
      <stop offset=".6" stopColor="#b8c3cc" />
      <stop offset="1" stopColor="#6d7884" />
    </linearGradient>
    <linearGradient id="cNavy" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#36508a" />
      <stop offset="1" stopColor="#172649" />
    </linearGradient>
    <linearGradient id="cTeak" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c98a4e" />
      <stop offset="1" stopColor="#7d4a22" />
    </linearGradient>
    <linearGradient id="cStraw" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fbe7a6" />
      <stop offset=".6" stopColor="#e9c068" />
      <stop offset="1" stopColor="#b98a38" />
    </linearGradient>
    <linearGradient id="cRose" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff9aa6" />
      <stop offset="1" stopColor="#c9465c" />
    </linearGradient>
    <linearGradient id="cRed" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff6b5a" />
      <stop offset="1" stopColor="#c22a26" />
    </linearGradient>
    <linearGradient id="cSaffron" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd27a" />
      <stop offset="1" stopColor="#e9800f" />
    </linearGradient>
    <linearGradient id="cTeal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7fe3d8" />
      <stop offset="1" stopColor="#1f9a9a" />
    </linearGradient>
    <radialGradient id="cFlash" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".4" stopColor="#fffbe8" stopOpacity=".85" />
      <stop offset="1" stopColor="#fff6d8" stopOpacity="0" />
    </radialGradient>
    <filter id="cSoft" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2.2" />
    </filter>
  </defs>
);

/* ---------------- words ---------------- */
export const W: React.FC<{x: number; y: number; s: number; c?: string; o?: number; a?: 'start' | 'middle' | 'end'; w?: number; edge?: string; ew?: number; r?: number; children: any}> = ({
  x, y, s, c = NAVY, o = 1, a = 'middle', w = 800, edge, ew = 0.16, r = 0, children,
}) => (
  <text
    x={x}
    y={y}
    textAnchor={a}
    fontFamily={fontFamily}
    fontWeight={w}
    fontSize={s}
    fill={c}
    opacity={o}
    stroke={edge || 'none'}
    strokeWidth={edge ? s * ew : 0}
    strokeLinejoin="round"
    paintOrder="stroke"
    transform={r ? `rotate(${r} ${x} ${y})` : undefined}
  >
    {children}
  </text>
);
/** an ivory card with navy words, a soft shadow and a coloured edge */
export const Card: React.FC<{x: number; y: number; w: number; h: number; p?: number; c?: string; r?: number; children?: any}> = ({x, y, w, h, p = 1, c = SAFFRON, r = 0, children}) =>
  p <= 0.001 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${p})`}>
      <rect x={-w / 2 + 8} y={-h / 2 + 14} width={w} height={h} rx={26} fill="#5a3410" opacity={0.18} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="url(#cPaper)" stroke={INK} strokeWidth={5} />
      <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={18} fill="none" stroke={c} strokeWidth={5} />
      {children}
    </g>
  );

/* ---------------- Laila the cheetah: painted poses ---------------- */
export type LailaPose = 'run' | 'sit' | 'lie';
const LP: Record<LailaPose, {id: string; w: number; h: number; eyes: [number, number, number, number][]}> = {
  // eyes: x, y, half width, tilt (degrees) in the picture's pixels; the painted eyes are closed and smug
  run: {id: 'laila_run', w: 1400, h: 536, eyes: [[1210, 136, 17, -14]]},
  sit: {id: 'laila_sit', w: 993, h: 1034, eyes: [[216, 132, 21, 18]]},
  lie: {id: 'laila_lie', w: 1400, h: 743, eyes: [[378, 122, 26, 6], [522, 122, 26, -6]]},
};
/** her eye, opened over the painted closed one: open 0..1, look = where the pupil points (-1..1) */
const CatEye: React.FC<{x: number; y: number; w: number; tilt: number; open: number; look: number; flip?: boolean}> = ({x, y, w, tilt, open, look}) => {
  if (open <= 0.02) return null;
  const id = `ce${Math.round(x)}${Math.round(y)}`,
    lid = mix(w * 0.34, -w * 0.5, open), // where the upper lid sits: at 0.7 she looks bored and superior
    almond = `M${-w} ${w * 0.05}Q${-w * 0.15} ${-w * 0.95} ${w} ${-w * 0.12}Q${w * 0.05} ${w * 0.72} ${-w} ${w * 0.05}Z`,
    px = look * w * 0.32;
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`} opacity={cl(open * 5)}>
      <ellipse rx={w * 1.45} ry={w * 0.95} fill={FUR} filter="url(#cSoft)" />
      <clipPath id={id}>
        <path d={almond} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-w * 1.2} y={-w} width={w * 2.4} height={w * 2} fill="#fffbe6" />
        <circle cx={px} cy={-w * 0.06} r={w * 0.52} fill="#e2a024" />
        <circle cx={px} cy={-w * 0.06} r={w * 0.52} fill="none" stroke="#8a5a10" strokeWidth={w * 0.07} />
        <ellipse cx={px} cy={-w * 0.06} rx={w * 0.2} ry={w * 0.4} fill="#1c120a" />
        <circle cx={px + w * 0.17} cy={-w * 0.24} r={w * 0.12} fill="#fff" />
        <rect x={-w * 1.2} y={-w * 1.4} width={w * 2.4} height={w * 1.4 + lid} fill="#d99a48" />
        <path d={`M${-w * 1.2} ${lid}H${w * 1.2}`} stroke="#2a1a0e" strokeWidth={w * 0.13} />
      </g>
      <path d={almond} fill="none" stroke="#2a1a0e" strokeWidth={w * 0.15} strokeLinejoin="round" />
      <path d={`M${w * 0.9} ${-w * 0.1}q${w * 0.3} ${-w * 0.08} ${w * 0.42} ${-w * 0.3}`} stroke="#2a1a0e" strokeWidth={w * 0.12} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** x, y = the middle of the ground line under her; h = how tall the picture is on screen */
export const Laila: React.FC<{
  t: number;
  pose: LailaPose;
  x: number;
  y: number;
  h: number;
  flip?: boolean;
  open?: number;
  look?: number;
  a?: number;
  o?: number;
  shadow?: number;
  lift?: number;
  squash?: number;
  breathe?: number;
}> = ({t, pose, x, y, h, flip, open = 0, look = 0, a = 0, o = 1, shadow = 0.28, lift = 0, squash = 0, breathe = 1}) => {
  if (o <= 0 || h <= 1) return null;
  const P = LP[pose],
    k = h / P.h,
    w = P.w * k,
    br = 1 + sn(t, 3.1, rnd(P.w)) * 0.012 * breathe;
  return (
    <g opacity={cl(o)}>
      {shadow > 0 && <ellipse cx={x} cy={y + 4} rx={w * (pose === 'run' ? 0.34 : 0.42) * (1 - lift / (h * 3))} ry={h * 0.05 + 6} fill="#5a3a12" opacity={shadow * (1 - cl(lift / (h * 1.5)) * 0.6)} />}
      <g transform={`translate(${x} ${y - lift}) rotate(${a}) scale(${flip ? -1 : 1} 1) scale(${1 + squash * 0.12} ${(1 - squash * 0.12) * br}) translate(${-w / 2} ${-h})`}>
        <Pic id={P.id} x={0} y={0} w={w} />
        <g transform={`scale(${k})`}>
          {P.eyes.map(([ex, ey, ew, et], i) => (
            <CatEye key={i} x={ex} y={ey} w={ew * 1.25} tilt={et} open={open} look={flip ? -look : look} />
          ))}
        </g>
      </g>
    </g>
  );
};
/** where a pixel of a Laila picture lands on screen */
export const lailaAt = (pose: LailaPose, x: number, y: number, h: number, px: number, py: number, flip = false, lift = 0): [number, number] => {
  const P = LP[pose],
    k = h / P.h;
  return [x + (flip ? -1 : 1) * (px - P.w / 2) * k, y - lift - (P.h - py) * k];
};

/* ---------------- the speed camera's ticket ---------------- */
export const Ticket: React.FC<{t: number; x: number; y: number; s?: number; a?: number; gold?: number; stamp?: number; p?: number}> = ({t, x, y, s = 1, a = 0, gold = 0, stamp = 0, p = 1}) => {
  if (p <= 0.001) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * p})`}>
      {gold > 0 && <Glow x={0} y={0} r={420} c="#ffd45a" o={gold * (0.85 + 0.15 * sn(t, 0.9))} />}
      <rect x={-196} y={-126} width={400} height={262} rx={10} fill="#5a3410" opacity={0.2} />
      <path d={`M-200 -130H200V122${[...Array(10)].map((_, i) => `L${180 - i * 40} 134L${160 - i * 40} 122`).join('')}Z`} fill="url(#cPaper)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <rect x={-200} y={-130} width={400} height={64} fill="url(#cNavy)" stroke={INK} strokeWidth={4} />
      <W x={0} y={-86} s={30} c="#fff">
        SPEED NOTICE
      </W>
      <W x={-12} y={20} s={86} c={NAVY}>
        86
      </W>
      <W x={118} y={20} s={30} c={NAVY}>
        km/h
      </W>
      <path d="M-170 46H170" stroke="#c9b48a" strokeWidth={3} strokeDasharray="10 8" />
      <W x={-96} y={96} s={30} c="#c22a26">
        LIMIT 30
      </W>
      <W x={100} y={96} s={28} c={NAVY}>
        ₹2000
      </W>
      {gold > 0 && (
        <g transform={`translate(196 -128) scale(${pr(gold, 0.3, 1, back)})`}>
          <circle r={46} fill="#2fae6a" stroke="#fff" strokeWidth={7} />
          <path d="M-20 0L-5 16L22 -16" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {stamp > 0 && (
        <g transform={`rotate(-14) scale(${mix(2.2, 1, pr(stamp, 0, 1, eo))})`} opacity={cl(stamp * 3) * 0.92}>
          <rect x={-182} y={-46} width={364} height={92} rx={14} fill="none" stroke="#d6283a" strokeWidth={9} />
          <W x={0} y={20} s={56} c="#d6283a">
            CONTESTED
          </W>
        </g>
      )}
    </g>
  );
};

/* ---------------- the speed limit sign ---------------- */
export const SpeedSign: React.FC<{t: number; x: number; y: number; s?: number; wob?: number}> = ({t, x, y, s = 1, wob = 0}) => {
  const r = wob * Math.sin(t * 16) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={10} cy={4} rx={60} ry={10} fill="#6a4714" opacity={0.3} />
      <g transform={`rotate(${r})`}>
        <rect x={-10} y={-440} width={20} height={440} rx={6} fill="url(#cSteel)" stroke="#3c4650" strokeWidth={3} />
        <circle cy={-440} r={128} fill="#fff" stroke="#3c4650" strokeWidth={5} />
        <circle cy={-440} r={110} fill="none" stroke="url(#cRed)" strokeWidth={26} />
        <W x={0} y={-410} s={92} c="#1b1b24">
          30
        </W>
        <ellipse cx={-50} cy={-500} rx={26} ry={12} fill="#fff" opacity={0.5} transform="rotate(-35 -50 -500)" />
      </g>
    </g>
  );
};

/* ---------------- the speed camera's viewfinder ---------------- */
export const Finder: React.FC<{t: number; x: number; y: number; w: number; h: number; p: number; read?: string; stamp?: string}> = ({t, x, y, w, h, p, read, stamp}) => {
  if (p <= 0) return null;
  const k = mix(1.5, 1, pr(p, 0, 1, eo)),
    L = Math.min(w, h) * 0.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={cl(p * 2)}>
      {[
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([a, b], i) => (
        <g key={i}>
          <path d={`M${(a * w) / 2} ${(b * h) / 2 - b * L}V${(b * h) / 2}H${(a * w) / 2 - a * L}`} stroke={NAVY} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M${(a * w) / 2} ${(b * h) / 2 - b * L}V${(b * h) / 2}H${(a * w) / 2 - a * L}`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <circle cx={-w / 2 + 40} cy={-h / 2 + 40} r={14} fill="#ff3b3b" opacity={0.6 + 0.4 * Math.round(Math.abs(sn(t, 1)))} stroke="#fff" strokeWidth={4} />
      {stamp && (
        <W x={-w / 2 + 66} y={-h / 2 + 54} s={40} c="#fff" a="start" edge={NAVY} ew={0.25}>
          {stamp}
        </W>
      )}
      {read && (
        <g transform={`translate(${w / 2 - 210} ${h / 2 - 70}) scale(${popIn(p, 0.55, 0.3)})`}>
          <rect x={-200} y={-62} width={400} height={124} rx={22} fill="url(#cNavy)" stroke="#fff" strokeWidth={6} />
          <W x={0} y={28} s={78} c={GOLDC}>
            {read}
          </W>
        </g>
      )}
    </g>
  );
};

/* ---------------- a straw sun hat with a rose ribbon ---------------- */
export const SunHat: React.FC<{x: number; y: number; s?: number; a?: number; tip?: number}> = ({x, y, s = 1, a = 0, tip = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * (1 - tip * 0.6)})`} strokeLinejoin="round">
    <ellipse cx={6} cy={10} rx={150} ry={36} fill="#5a3a12" opacity={0.18} />
    <ellipse rx={150} ry={42} fill="url(#cStraw)" stroke={INK} strokeWidth={4} />
    {[0.45, 0.7].map((q) => (
      <ellipse key={q} rx={150 * q + 30} ry={42 * q + 8} fill="none" stroke="#b98a38" strokeWidth={2.5} opacity={0.6} />
    ))}
    <path d="M-72 -6Q-74 -86 0 -88Q74 -86 72 -6Q0 12 -72 -6Z" fill="url(#cStraw)" stroke={INK} strokeWidth={4} />
    <path d="M-72 -20Q0 -4 72 -20L73 -6Q0 12 -73 -6Z" fill="url(#cRose)" stroke={INK} strokeWidth={3} />
    <path d="M60 -12q34 18 30 52q-14 -8 -26 -10q4 -22 -4 -42z" fill="url(#cRose)" stroke={INK} strokeWidth={3} />
    <ellipse cx={-30} cy={-64} rx={20} ry={8} fill="#fff" opacity={0.45} transform="rotate(-20 -30 -64)" />
  </g>
);

/* ---------------- the photo: a print of the road with Laila in it ---------------- */
/** pos = where she is across the picture (0..1), stamp = the time printed under it */
export const Photo: React.FC<{t: number; x: number; y: number; w: number; a?: number; pos?: number; stamp?: string; p?: number; id: string; glow?: number; blur?: number; fs?: number}> = ({
  t, x, y, w, a = 0, pos = 0.5, stamp, p = 1, id, glow = 0, blur = 0, fs,
}) => {
  if (p <= 0.001) return null;
  const h = w * 0.62,
    m = w * 0.05,
    s = w / 1200,
    F = fs || w * 0.085,
    B = Math.max(m * 3.4, F * 1.5 + m); // the white margin under the picture
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${p})`}>
      {glow > 0 && <Glow x={0} y={0} r={w * 0.95} c="#fff2b0" o={glow} />}
      <rect x={-w / 2 - m + 10} y={-h / 2 - m + 16} width={w + 2 * m} height={h + B} rx={8} fill="#4a2a0c" opacity={0.2} />
      <rect x={-w / 2 - m} y={-h / 2 - m} width={w + 2 * m} height={h + B} rx={8} fill="url(#cPaper)" stroke={INK} strokeWidth={3} />
      <clipPath id={id}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${-w / 2} ${-h / 2})`}>
          <Pic id="road" x={(-96 - 250) * s} y={(-54 - 300) * s} w={2112 * s} />
          <g opacity={1 - blur}>
            <Laila t={0} pose="run" x={mix(-0.05, 1.05, pos) * w} y={h * 0.86} h={h * 0.36} lift={h * 0.08} shadow={0.25} breathe={0} />
          </g>
          {blur > 0 && [0, 1, 2, 3].map((i) => (
            <g key={i} opacity={blur * 0.25}>
              <Laila t={0} pose="run" x={mix(-0.05, 1.05, pos) * w - i * w * 0.04} y={h * 0.86} h={h * 0.36} lift={h * 0.08} shadow={0} breathe={0} />
            </g>
          ))}
        </g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.3} fill="#fff" opacity={0.08} />
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke="#3a2a18" strokeWidth={2} opacity={0.4} />
      {stamp && (
        <W x={0} y={h / 2 + (B - m) / 2 + F * 0.36} s={F} c={NAVY}>
          {stamp}
        </W>
      )}
    </g>
  );
};

/* ---------------- a lit readout panel ---------------- */
export const Readout: React.FC<{x: number; y: number; w: number; h?: number; p?: number; c?: string; s?: number; children: any; unit?: string}> = ({x, y, w, h = 130, p = 1, c = GOLDC, s = 82, children, unit}) =>
  p <= 0.001 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 12} width={w} height={h} rx={h * 0.24} fill="#2a1a08" opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.24} fill="url(#cBrass)" stroke={INK} strokeWidth={5} />
      <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} rx={h * 0.16} fill="url(#cNavy)" />
      <rect x={-w / 2 + 22} y={-h / 2 + 20} width={w - 44} height={(h - 28) * 0.3} rx={10} fill="#fff" opacity={0.08} />
      <W x={unit ? -w * 0.1 : 0} y={s * 0.36} s={s} c={c}>
        {children}
      </W>
      {unit && (
        <W x={w / 2 - 34} y={s * 0.36} s={s * 0.48} c="#fff" a="end">
          {unit}
        </W>
      )}
    </g>
  );

/* ---------------- a strip of film ---------------- */
export const FilmStrip: React.FC<{t: number; x: number; y: number; n: number; fw: number; shown: number; seed?: number}> = ({t, x, y, n, fw, shown}) => {
  const fh = fw * 0.72;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-fw * 0.06} y={-fh * 0.72} width={n * fw * 1.08 * cl(shown) + fw * 0.12} height={fh * 1.44} fill="#2a2430" stroke="#120e16" strokeWidth={4} rx={6} />
      {[...Array(n)].map((_, i) => {
        const fx = i * fw * 1.08;
        if (fx > n * fw * 1.08 * cl(shown)) return null;
        return (
          <g key={i}>
            {[-1, 1].map((d) => [0, 1, 2].map((j) => <rect key={d + '' + j} x={fx + j * fw * 0.34 + fw * 0.06} y={d * fh * 0.6 - 7} width={fw * 0.16} height={14} rx={3} fill="#f5eedd" />))}
            <rect x={fx} y={-fh / 2} width={fw} height={fh} fill="#f8dca0" />
            <rect x={fx} y={fh * 0.1} width={fw} height={fh * 0.4} fill="#e8c48a" />
            <rect x={fx} y={-fh / 2} width={fw} height={fh * 0.35} fill="#bfe3f2" />
            <Laila t={0} pose="run" x={fx + fw * (0.3 + (i % 7) * 0.06)} y={fh * 0.36} h={fh * 0.34} lift={fh * 0.06} shadow={0.2} breathe={0} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------------- Zeno's arrow ---------------- */
export const ZArrow: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-230} y={-7} width={420} height={14} rx={7} fill="url(#cTeak)" stroke={INK} strokeWidth={3.5} />
    <path d="M184 -26L250 0L184 26L196 0Z" fill="url(#cSteel)" stroke={INK} strokeWidth={4} />
    {[-1, 1].map((d) => (
      <path key={d} d={`M-228 0L-262 ${d * 40}L-200 ${d * 40}L-170 0Z`} fill={d < 0 ? 'url(#cRose)' : '#fff3e2'} stroke={INK} strokeWidth={3.5} />
    ))}
    <path d="M-160 -6v12M-150 -6v12" stroke={INK} strokeWidth={3} />
  </g>
);
/** two little leather books with the name on the spine */
export const Books: React.FC<{x: number; y: number; s?: number; n?: number; i0?: number}> = ({x, y, s = 1, n = 2, i0 = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {i0 === 0 && <ellipse cx={0} cy={4} rx={130} ry={14} fill="#5a3a12" opacity={0.25} />}
    {[...Array(n)].map((_, i) => (
      <g key={i} transform={`translate(${i * 8 - 4} ${-i * 52}) rotate(${i ? -4 : 2})`}>
        <rect x={-112} y={-48} width={224} height={48} rx={6} fill={i + i0 ? 'url(#cNavy)' : 'url(#cRose)'} stroke={INK} strokeWidth={4} />
        <rect x={-104} y={-42} width={208} height={6} fill="#fff" opacity={0.25} />
        <rect x={98} y={-46} width={10} height={44} fill="#fff3dc" />
        <W x={-4} y={-12} s={26} c={GOLDC}>
          ZENO
        </W>
      </g>
    ))}
  </g>
);

/* ---------------- a paw print ---------------- */
export const Paw: React.FC<{x: number; y: number; s?: number; c?: string; a?: number}> = ({x, y, s = 1, c = '#8a4a1a', a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill={c}>
    <path d="M0 4C-16 4 -24 18 -20 26C-16 34 -6 30 0 30C6 30 16 34 20 26C24 18 16 4 0 4Z" />
    {[
      [-20, -10],
      [-7, -20],
      [7, -20],
      [20, -10],
    ].map(([px, py], i) => (
      <ellipse key={i} cx={px} cy={py} rx={6.5} ry={8.5} />
    ))}
  </g>
);

/* ---------------- a gilt frame, a brass plate ---------------- */
export const Gilt: React.FC<{x: number; y: number; w: number; h: number; b?: number}> = ({x, y, w, h, b = 46}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <rect x={-w / 2 - b + 14} y={-h / 2 - b + 22} width={w + 2 * b} height={h + 2 * b} fill="#5a3410" opacity={0.25} />
    <rect x={-w / 2 - b} y={-h / 2 - b} width={w + 2 * b} height={h + 2 * b} rx={6} fill="url(#cGilt)" stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 - b * 0.55} y={-h / 2 - b * 0.55} width={w + b * 1.1} height={h + b * 1.1} fill="none" stroke="#a46d16" strokeWidth={5} />
    {[
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([a, c], i) => (
      <circle key={i} cx={(a * (w + b)) / 2} cy={(c * (h + b)) / 2} r={b * 0.32} fill="#fff1b0" stroke="#a46d16" strokeWidth={4} />
    ))}
    <rect x={-w / 2 - 4} y={-h / 2 - 4} width={w + 8} height={h + 8} fill="none" stroke={INK} strokeWidth={4} />
  </g>
);
export const Plate: React.FC<{x: number; y: number; w: number; h: number; p?: number; children?: any}> = ({x, y, w, h, p = 1, children}) =>
  p <= 0.001 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={12} fill="#5a3410" opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="url(#cBrass)" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={8} fill="none" stroke="#8d5712" strokeWidth={3} />
      {[-1, 1].map((d) => (
        <circle key={d} cx={d * (w / 2 - 24)} cy={0} r={7} fill="#fff0b0" stroke="#8d5712" strokeWidth={2.5} />
      ))}
      {children}
    </g>
  );

/* ---------------- a converter dial ---------------- */
export const Dial: React.FC<{t: number; x: number; y: number; r: number; spin: number; p?: number}> = ({t, x, y, r, spin, p = 1}) =>
  p <= 0.001 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <circle cx={8} cy={14} r={r} fill="#4a2a0c" opacity={0.22} />
      <circle r={r} fill="url(#cBrass)" stroke={INK} strokeWidth={6} />
      <circle r={r * 0.84} fill={IVORY} stroke="#8d5712" strokeWidth={4} />
      {[...Array(36)].map((_, i) => (
        <path key={i} d={`M0 ${-r * 0.82}V${-r * (i % 3 ? 0.76 : 0.7)}`} stroke={NAVY} strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${i * 10})`} />
      ))}
      <g transform={`rotate(${spin})`}>
        <path d={`M0 ${-r * 0.66}L${r * 0.06} 0L0 ${r * 0.12}L${-r * 0.06} 0Z`} fill="url(#cRed)" stroke={INK} strokeWidth={3} />
      </g>
      <circle r={r * 0.08} fill="url(#cBrass)" stroke={INK} strokeWidth={3} />
      <ellipse cx={-r * 0.4} cy={-r * 0.5} rx={r * 0.24} ry={r * 0.1} fill="#fff" opacity={0.5} transform={`rotate(-35 ${-r * 0.4} ${-r * 0.5})`} />
      {sn(t, 1) > 2 && null}
    </g>
  );

/* ---------------- a flash of the camera ---------------- */
export const Flash: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => {
  const d = t - a;
  if (d < 0 || d > 0.7) return null;
  const p = 1 - d / 0.7;
  return (
    <g>
      <circle cx={x} cy={y} r={mix(2600, 200, p)} fill="url(#cFlash)" opacity={p} />
      <rect x={-50} y={-50} width={2020} height={1180} fill="#fffdf2" opacity={p * p * 0.85} />
    </g>
  );
};

/** grass blades along a line, swaying (or held still when frozen) */
export const Blades: React.FC<{t: number; x0: number; x1: number; y: number; n?: number; h?: number; still?: boolean; seed?: number; c?: string}> = ({t, x0, x1, y, n = 40, h = 70, still, seed = 0, c = '#c99a3a'}) => (
  <g stroke={c} strokeLinecap="round" fill="none">
    {[...Array(n)].map((_, i) => {
      const x = mix(x0, x1, rnd(i + seed)),
        hh = h * (0.5 + rnd(i * 3 + seed)),
        sw = still ? 0.4 : sn(t, 1.6 + rnd(i) * 1.4, rnd(i * 7));
      return <path key={i} d={`M${x} ${y}Q${x + sw * 8} ${y - hh * 0.6} ${x + sw * 18 + (rnd(i * 5) - 0.5) * 20} ${y - hh}`} strokeWidth={3 + rnd(i * 2) * 3} opacity={0.75} />;
    })}
  </g>
);

/** a dotted measuring tape laid along the track: 0 m at x0, `px` pixels per metre */
export const Tape: React.FC<{x0: number; y: number; px: number; to: number; step?: number; p?: number}> = ({x0, y, px, to, step = 10, p = 1}) => (
  <g opacity={cl(p * 2)}>
    <rect x={x0 - 30} y={y - 4} width={(to * px + 60) * cl(p)} height={46} rx={8} fill="#fff6cf" stroke={INK} strokeWidth={4} />
    {[...Array(Math.floor(to) + 1)].map((_, m) =>
      m * px > to * px * cl(p) ? null : (
        <rect key={m} x={x0 + m * px - (m % step ? 1.5 : 3)} y={y - 4} width={m % step ? 3 : 6} height={m % step ? (m % 5 ? 12 : 20) : 30} fill={INK} />
      ),
    )}
    {[...Array(Math.floor(to / step) + 1)].map((_, i) =>
      i * step * px > to * px * cl(p) ? null : (
        <W key={i} x={x0 + i * step * px} y={y + 82} s={34} c={NAVY} edge="#fff8ea" ew={0.3}>
          {`${i * step}`}
        </W>
      ),
    )}
  </g>
);

/** a bracket with a label between two points on one height */
export const Span: React.FC<{x0: number; x1: number; y: number; p: number; c?: string; label?: string; s?: number; up?: boolean}> = ({x0, x1, y, p, c = ROSE, label, s = 50, up = true}) => {
  if (p <= 0) return null;
  const m = (x0 + x1) / 2,
    hw = ((x1 - x0) / 2) * pr(p, 0, 0.7, eo),
    d = up ? -1 : 1;
  return (
    <g>
      <path d={`M${m - hw} ${y - d * 26}V${y}H${m + hw}V${y - d * 26}`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${m - hw} ${y - d * 26}V${y}H${m + hw}V${y - d * 26}`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {label && (
        <g transform={`translate(${m} ${y + d * (s * 0.95)}) scale(${pr(p, 0.4, 1, back)})`}>
          <W x={0} y={s * 0.36} s={s} c={c} edge="#fff" ew={0.22}>
            {label}
          </W>
        </g>
      )}
    </g>
  );
};

export {ei, eo};
