// The cast and props of this film. People and places are painted (pictures.json); spoons, mirrors, light and everything that acts is drawn here.
import React, {useId} from 'react';
import {Glow, Pic, Place, Txt, back, blink, cl, hOf, mix, pr, rnd, sc, sn, type P, type View} from '@kit';
import HEADS from './heads.json'; // outlines of the painted heads, so that a close-up stays sharp

export const NAVY = '#17304a',
  TANG = '#ff8a1f',
  SKYB = '#2f9fe8',
  LEMON = '#ffd23a',
  LEAF = '#3f9a3a';
const uid = () => 'u' + useId().replace(/\W/g, '');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** a bump: 0 → 1 → 0 between two moments */
export const bump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));

/** colours for the shiny things; one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {/* a sharp head melts into the painted body, so that no line shows across the shirt */}
    <linearGradient id="tracedG" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="440" y2="540">
      <stop offset="0" stopColor="#fff" />
      <stop offset="1" stopColor="#000" />
    </linearGradient>
    <mask id="traced" maskUnits="userSpaceOnUse" x={-50} y={-50} width={900} height={596}>
      <rect x={-50} y={-50} width={900} height={596} fill="url(#tracedG)" />
    </mask>
    <linearGradient id="mHandle" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#7f93a8" />
      <stop offset=".16" stopColor="#f4f9fc" />
      <stop offset=".36" stopColor="#c3d2de" />
      <stop offset=".55" stopColor="#ffffff" />
      <stop offset=".74" stopColor="#a9bccb" />
      <stop offset="1" stopColor="#6d8298" />
    </linearGradient>
    <linearGradient id="mRim" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".3" stopColor="#bccbd8" />
      <stop offset=".5" stopColor="#f6fafd" />
      <stop offset=".72" stopColor="#91a5b8" />
      <stop offset="1" stopColor="#eef5fa" />
    </linearGradient>
    <linearGradient id="mSide" gradientUnits="userSpaceOnUse" x1="-20" x2="40" y1="0" y2="14">
      <stop offset="0" stopColor="#dfe9f1" />
      <stop offset=".5" stopColor="#c3d3e0" />
      <stop offset=".78" stopColor="#f3f8fc" />
      <stop offset="1" stopColor="#9db1c3" />
    </linearGradient>
    <linearGradient id="mHollow" x1=".2" x2=".7" y1="0" y2="1">
      <stop offset="0" stopColor="#8fa5ba" />
      <stop offset=".4" stopColor="#c5d6e4" />
      <stop offset="1" stopColor="#fbfdff" />
    </linearGradient>
    <linearGradient id="mBack" x1=".2" x2=".7" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#d3e1ec" />
      <stop offset="1" stopColor="#8ba1b6" />
    </linearGradient>
    <radialGradient id="mIn" cx=".5" cy=".5" r=".5">
      <stop offset=".55" stopColor="#6f8aa3" stopOpacity="0" />
      <stop offset=".84" stopColor="#6f8aa3" stopOpacity=".28" />
      <stop offset="1" stopColor="#4b667f" stopOpacity=".72" />
    </radialGradient>
    <radialGradient id="mOut" cx=".42" cy=".38" r=".62">
      <stop offset=".5" stopColor="#ffffff" stopOpacity="0" />
      <stop offset=".82" stopColor="#8fb0ca" stopOpacity=".34" />
      <stop offset="1" stopColor="#557490" stopOpacity=".8" />
    </radialGradient>
    <linearGradient id="gGlass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#c9ecfa" />
      <stop offset="1" stopColor="#86cbea" />
    </linearGradient>
    <linearGradient id="gTang" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffc06a" />
      <stop offset=".45" stopColor="#ff9634" />
      <stop offset="1" stopColor="#ee6a12" />
    </linearGradient>
    <linearGradient id="gCream" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#f1dfc0" />
    </linearGradient>
    <linearGradient id="gBlue" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#a5e0fb" />
      <stop offset="1" stopColor="#3b9edb" />
    </linearGradient>
    <linearGradient id="gLeaf" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#a5dc62" />
      <stop offset=".5" stopColor="#4fae45" />
      <stop offset="1" stopColor="#22773a" />
    </linearGradient>
    <linearGradient id="gTooth" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f7fbff" />
      <stop offset="1" stopColor="#cfe0ee" />
    </linearGradient>
    <linearGradient id="gWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe6b4" />
      <stop offset=".5" stopColor="#ecc07c" />
      <stop offset="1" stopColor="#c08c46" />
    </linearGradient>
    <radialGradient id="gSun" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".5" stopColor="#ffdf52" />
      <stop offset="1" stopColor="#ffab1c" />
    </radialGradient>
    <radialGradient id="gSunO" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#fff0da" />
      <stop offset=".5" stopColor="#ffa040" />
      <stop offset="1" stopColor="#f26a10" />
    </radialGradient>
    <radialGradient id="gSunB" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#eefaff" />
      <stop offset=".5" stopColor="#57bdf5" />
      <stop offset="1" stopColor="#1b84d8" />
    </radialGradient>
  </defs>
);

/* ------------------------------------------------ the spinach ---- */
/** a crinkled leaf, about 100 tall, standing on 0,0 */
export const Leaf: React.FC<{x?: number; y?: number; s?: number; a?: number; bend?: number}> = ({x = 0, y = 0, s = 1, a = 0, bend = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path
      d={`M0 2C-10 -8 -26 -8 -30 -22C-42 -28 -40 -46 -30 -52C-36 -68 -20 -80 ${-10 + bend} -78C${-6 + bend} -94 ${8 + bend} -98 ${14 + bend} -84C30 -86 40 -70 31 -58C44 -48 40 -30 28 -26C26 -10 8 -8 0 2Z`}
      fill="url(#gLeaf)"
      stroke="#1d5a2c"
      strokeWidth={5}
    />
    <path d={`M0 0Q2 -44 ${8 + bend} -76M1 -24L-18 -38M2 -26L22 -40M3 -46L-14 -62M4 -48L20 -64`} stroke="#d3f2a0" strokeWidth={4} fill="none" />
  </g>
);

/* ------------------------------------------------ mouths and faces ---- */
/** an open smile, w wide, its top edge on 0,0. The leaf sits on her right front tooth: on our left when she faces us */
export const Smile: React.FC<{x: number; y: number; w: number; open?: number; leaf?: number; flap?: number}> = ({x, y, w, open = 1, leaf = 0, flap = 0}) => {
  const id = uid(),
    h = w * 0.36 * open,
    teeth = [0, 0.148, 0.278, 0.392, 0.49],
    lip = `M${-w / 2} ${-w * 0.05}Q0 ${w * 0.1} ${w / 2} ${-w * 0.05}Q${w * 0.4} ${h} 0 ${h}Q${-w * 0.4} ${h} ${-w / 2} ${-w * 0.05}Z`;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round">
      <clipPath id={id}>
        <path d={lip} />
      </clipPath>
      <path d={lip} fill="#9c2f3f" stroke="#c4555a" strokeWidth={w * 0.07} />
      <g clipPath={`url(#${id})`}>
        <ellipse cy={h * 1.02} rx={w * 0.26} ry={h * 0.36} fill="#ff8d8d" />
        {[-1, 1].map((d) =>
          teeth.slice(0, 4).map((q, i) => {
            const a = q * w * d,
              b = teeth[i + 1] * w * d,
              l = Math.min(a, b),
              ww = Math.abs(b - a),
              top = -w * 0.12,
              bot = w * (0.2 - 0.008 * i * i) * Math.min(1, open * 1.05);
            return <rect key={d + '' + i} x={l + w * 0.004} y={top} width={ww - w * 0.008} height={bot - top} rx={w * 0.04} fill="url(#gTooth)" stroke="#b9cbdb" strokeWidth={w * 0.007} />;
          }),
        )}
        {[-1, 1].map((d) => (
          <path key={d} d={`M${d * w * 0.05} ${w * 0.05}v${w * 0.07}`} stroke="#fff" strokeWidth={w * 0.02} />
        ))}
      </g>
      {leaf > 0 && <Leaf x={-w * 0.074} y={w * 0.175} s={(w / 100) * 0.155 * leaf} a={-10 + flap * 14} bend={flap * 10} />}
      <path d={`M${-w / 2 - w * 0.02} ${-w * 0.09}q${-w * 0.02} ${w * 0.05} ${w * 0.03} ${w * 0.07}M${w / 2 + w * 0.02} ${-w * 0.09}q${w * 0.02} ${w * 0.05} ${-w * 0.03} ${w * 0.07}`} stroke="#8c4a36" strokeWidth={w * 0.025} fill="none" />
    </g>
  );
};
export type Feel = 'calm' | 'happy' | 'grin' | 'shock' | 'worry' | 'sly' | 'tight' | 'joy';
const INKB = '#2b1a14';
const EyeB: React.FC<{x: number; y: number; r: number; d: number; lx: number; ly: number; shut: number; feel: Feel; lash?: string}> = ({x, y, r, d, lx, ly, shut, feel}) => {
  const big = feel === 'shock' ? 1.18 : 1,
    joy = feel === 'joy';
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round" strokeLinejoin="round">
      {joy || shut > 0.7 ? (
        <path d={joy ? `M${-r} ${r * 0.35}Q0 ${-r * 1.05} ${r} ${r * 0.35}` : `M${-r} 0Q0 ${r * 0.75} ${r} 0`} stroke={INKB} strokeWidth={r * 0.27} fill="none" />
      ) : (
        <g transform={`scale(${big} ${big * (1 - shut)})`}>
          <ellipse rx={r} ry={r * 1.22} fill="#fffdf8" />
          <g transform={`translate(${lx * r * 0.3} ${ly * r * 0.42})`}>
            <circle r={r * (feel === 'shock' ? 0.52 : 0.68)} fill="#6b3a1c" />
            <circle r={r * (feel === 'shock' ? 0.34 : 0.45)} fill="#22120c" />
            <circle cx={r * 0.24} cy={-r * 0.28} r={r * 0.2} fill="#fff" />
            <circle cx={-r * 0.24} cy={r * 0.26} r={r * 0.1} fill="#fff" opacity=".8" />
          </g>
          {feel === 'sly' && <path d={`M${-r * 1.1} ${-r * 1.3}H${r * 1.1}V${-r * 0.42}Q0 ${-r * 0.62} ${-r * 1.1} ${-r * 0.42}Z`} fill="#e1a06a" />}
          <path
            d={feel === 'sly' ? `M${-r * 1.02} ${-r * 0.4}Q0 ${-r * 0.62} ${r * 1.02} ${-r * 0.4}` : `M${-r * 1.02} ${-r * 0.3}Q${-r * 0.8} ${-r * 1.28} 0 ${-r * 1.26}Q${r * 0.8} ${-r * 1.28} ${r * 1.02} ${-r * 0.3}`}
            stroke={INKB}
            strokeWidth={r * 0.26}
            fill="none"
          />
          <path d={`M${d * r * 0.96} ${-r * 0.42}L${d * r * 1.34} ${-r * 0.78}`} stroke={INKB} strokeWidth={r * 0.2} />
          <path d={`M${-r * 0.7} ${r * 0.92}Q0 ${r * 1.36} ${r * 0.7} ${r * 0.92}`} stroke="#a5643f" strokeWidth={r * 0.1} fill="none" />
        </g>
      )}
    </g>
  );
};
type Look = {v: 'front' | 'q' | 'side'; x: number; y: number; g: number; my: number; mx?: number; tilt?: number; dir?: number};
const FACES: Record<string, Look> = {
  front: {v: 'front', x: 246, y: 186, g: 42, my: 55},
  oops: {v: 'front', x: 289, y: 188, g: 42, my: 55},
  pose: {v: 'front', x: 281, y: 300, g: 42, my: 56, tilt: -9},
  aim: {v: 'front', x: 253, y: 188, g: 39, my: 54},
  beckon: {v: 'q', x: 390, y: 228, g: 35, my: 56, mx: -6, dir: -1},
  closeup: {v: 'q', x: 447, y: 184, g: 36, my: 56, mx: 8, dir: 1},
  peer: {v: 'side', x: 522, y: 182, g: 0, my: 68, dir: 1},
  stride: {v: 'side', x: 432, y: 172, g: 0, my: 68, dir: 1},
};
const FaceG: React.FC<{t: number; id: string; feel: Feel; lx: number; ly: number; leaf: number; flap: number; seed: number; w: number}> = ({t, id, feel, lx, ly, leaf, flap, seed, w}) => {
  const f = FACES[id],
    aunt = id === 'aim' || id === 'beckon',
    lipc = aunt ? '#c43d4a' : '#93383a',
    shut = blink(t, seed),
    br = feel === 'shock' ? -9 : feel === 'joy' || feel === 'grin' ? -4 : 0,
    tl = feel === 'worry' || feel === 'tight' ? 13 : feel === 'sly' ? -9 : 0,
    dir = f.dir || 1;
  if (f.v === 'side') {
    // a true profile: one eye, and the mouth runs in from the edge of the face
    const X = f.x,
      Y = f.y,
      ex = X + 33,
      my = Y + f.my;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx={X - 16} cy={Y + 46} rx={20} ry={13} fill="#f2684e" opacity=".3" />
        <g transform={`translate(${X} ${Y}) scale(.74 1) translate(${-X} ${-Y})`}>
          <EyeB x={X} y={Y} r={18} d={-1} lx={lx * 0.7 + 0.5} ly={ly} shut={shut} feel={feel} />
        </g>
        <path d={`M${X - 20} ${Y - 36 + br}Q${X} ${Y - 48 + br - tl * 0.3} ${X + 18} ${Y - 38 + br + tl * 0.4}`} stroke={INKB} strokeWidth={7.5} fill="none" />
        {feel === 'grin' || feel === 'joy' ? (
          <g>
            <path d={`M${ex - 1} ${my - 4}Q${ex - 24} ${my + 2} ${ex - 48} ${my - 12}Q${ex - 38} ${my + 20} ${ex - 9} ${my + 17}Z`} fill="#fff" stroke="#a83f48" strokeWidth={5} />
            <path d={`M${ex - 13} ${my + 1}v14M${ex - 25} ${my}v13`} stroke="#c3d3e0" strokeWidth={2} />
            {leaf > 0 && <Leaf x={ex - 13} y={my + 15} s={0.17 * leaf} a={-8 + flap * 16} />}
          </g>
        ) : feel === 'shock' ? (
          <ellipse cx={ex - 14} cy={my + 7} rx={9} ry={13} fill="#7a2733" />
        ) : (
          <path d={`M${ex - 3} ${my}Q${ex - 20} ${my + (feel === 'worry' || feel === 'tight' ? -9 : 9)} ${ex - 36} ${my + (feel === 'worry' || feel === 'tight' ? 6 : -4)}`} stroke={lipc} strokeWidth={6} fill="none" />
        )}
      </g>
    );
  }
  const q = f.v === 'q',
    r = 17.5;
  return (
    <g transform={`translate(${f.x} ${f.y}) rotate(${f.tilt || 0})`} strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((d) => {
        const far = q && d === dir,
          x = d * f.g * (far ? 0.94 : 1);
        return (
          <g key={d}>
            <ellipse cx={x + d * (far ? 4 : 14)} cy={42} rx={far ? 11 : 18} ry={11} fill="#f2684e" opacity=".3" />
            <g transform={`translate(${x} 0) scale(${far ? 0.8 : 1} 1) translate(${-x} 0)`}>
              <EyeB x={x} y={0} r={r} d={d} lx={lx} ly={ly} shut={shut} feel={feel} />
            </g>
            <path
              d={`M${x - d * 17} ${-36 + br - tl * 0.5}Q${x} ${-46 + br} ${x + d * 19} ${-35 + br + tl * 0.55}`}
              stroke={INKB}
              strokeWidth={aunt ? 6 : 7.5}
              fill="none"
            />
          </g>
        );
      })}
      {aunt && <circle cx={q ? dir * 5 : 0} cy={-42} r={6} fill="#c43d4a" />}
      <path d={q ? `M${dir * 9} 14Q${dir * 21} 27 ${dir * 8} 31` : 'M-7 29Q0 35 7 29'} stroke="#a5643f" strokeWidth={4.5} fill="none" />
      {feel === 'grin' || feel === 'joy' ? (
        <Smile x={f.mx || 0} y={f.my - 3} w={w * (q ? 0.86 : 1)} open={feel === 'joy' ? 1.12 : 0.92} leaf={leaf} flap={flap} />
      ) : feel === 'shock' ? (
        <ellipse cx={f.mx || 0} cy={f.my + 10} rx={11} ry={15} fill="#7a2733" stroke={lipc} strokeWidth={4} />
      ) : feel === 'worry' || feel === 'tight' ? (
        <path d={`M${(f.mx || 0) - 24} ${f.my + 7}q8 -10 16 0t16 0t16 0`} stroke={lipc} strokeWidth={6} fill="none" />
      ) : (
        <path d={`M${(f.mx || 0) - 23} ${f.my}Q${(f.mx || 0) + (feel === 'sly' ? 10 : 0)} ${f.my + (feel === 'happy' ? 22 : 14)} ${(f.mx || 0) + 23} ${f.my - (feel === 'sly' ? 6 : 0)}`} stroke={lipc} strokeWidth={6} fill="none" />
      )}
    </g>
  );
};
const Trace: React.FC<{id: string}> = ({id}) => (
  <g mask="url(#traced)">
    {((HEADS as any)[id] as [string, string][]).map(([c, d], i) => (
      <path key={i} d={d} fill={c} stroke={c} strokeWidth={0.9} fillRule="evenodd" />
    ))}
  </g>
);
export type Pose = 'peer' | 'front' | 'oops' | 'stride' | 'closeup' | 'pose' | 'aim' | 'beckon';
/** a person: x, y is the point between the feet and gh the height of the girl. hd = sharp head for close-ups; under / over are drawn in the picture's own pixels */
export const Who: React.FC<{
  t: number; id: Pose; x: number; y: number; gh: number; feel?: Feel; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; hd?: boolean; leaf?: number; flap?: number; seed?: number; sx?: number; sy?: number; under?: any; over?: any; grin?: number; shade?: boolean;
}> = ({t, id, x, y, gh, feel = 'happy', lx = 0, ly = 0, a = 0, flip, o = 1, hd, leaf = 0, flap = 0, seed = 0.5, sx = 1, sy = 1, under, over, grin = 82, shade}) => {
  if (o <= 0 || gh <= 1) return null;
  const W = 1 / sc(id, 1),
    H = hOf(id, 1) * W,
    k = gh / 1540;
  return (
    <g opacity={cl(o)}>
      {shade && <ellipse cx={x} cy={y - gh * 0.012} rx={gh * 0.15 * Math.abs(sx)} ry={gh * 0.018} fill="#5a5f86" opacity=".32" />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * sx} ${k * sy * (1 + sn(t, 2.8, seed) * 0.004)}) translate(${-W / 2} ${-H})`}>
        {under}
        <Pic id={id} x={0} y={0} w={W} />
        {hd && (HEADS as any)[id] && <Trace id={id} />}
        <FaceG t={t} id={id} feel={feel} lx={flip ? -lx : lx} ly={ly} leaf={leaf} flap={flap} seed={seed} w={grin} />
        {over}
      </g>
    </g>
  );
};
/** where a pixel of a person's picture lands on the screen (no tilt) */
export const spot = (id: Pose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const W = 1 / sc(id, 1),
    H = hOf(id, 1) * W,
    k = gh / 1540;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** the aunt with her camera: her fingers lie over its edges */
const FINGERS = HEADS.hands;
export const Aunt: React.FC<React.ComponentProps<typeof Who> & {flash?: number}> = ({flash = 0, ...p}) => {
  const id = uid();
  return (
    <Who
      {...p}
      id="aim"
      over={
        <g strokeLinejoin="round">
          <g transform="translate(253 452)">
            <rect x={-26} y={-70} width={52} height={34} rx={8} fill="#33475c" stroke={NAVY} strokeWidth={6} />
            <rect x={-74} y={-48} width={148} height={104} rx={18} fill="url(#gTang)" stroke={NAVY} strokeWidth={6} />
            <rect x={-74} y={-48} width={148} height={26} rx={12} fill="#fff3dd" stroke={NAVY} strokeWidth={5} />
            <circle r={38} cy={10} fill="#eaf4fb" stroke={NAVY} strokeWidth={6} />
            <circle r={25} cy={10} fill="#4aa8e0" stroke={NAVY} strokeWidth={5} />
            <circle r={8} cx={-8} cy={2} fill="#fff" />
            {flash > 0 && <Glow x={0} y={-50} r={240 * flash} c="#ffffff" />}
          </g>
          <clipPath id={id}>
            <path d={FINGERS} />
          </clipPath>
          <g clipPath={`url(#${id})`}>
            <Pic id="aim" x={0} y={0} w={1 / sc('aim', 1)} />
            {p.hd && <Trace id="aim" />}
          </g>
        </g>
      }
    />
  );
};

/* ------------------------------------------------ the spoon ---- */
const BOWL = 'M0 -142C62 -142 100 -84 100 -14C100 62 58 128 17 148L-17 148C-58 128 -100 62 -100 -14C-100 -84 -62 -142 0 -142Z';
/**
 * the spoon from the front. The bowl is 200 x 290 round 0,0 and the handle hangs below.
 * side: 'hollow' or 'back'. face = how far it has turned on its handle, 1 is square to us. Children are the reflection: they stay level while the spoon tilts (a).
 */
export const Spoon: React.FC<{t: number; x: number; y: number; s: number; a?: number; side: 'hollow' | 'back'; face?: number; children?: any; handle?: number; gleam?: number; shadow?: boolean; line?: number}> = ({
  t, x, y, s, a = 0, side, face = 1, children, handle = 1, gleam = 1, line = 3.4,
}) => {
  const id = uid(),
    w = Math.max(0.05, Math.abs(face)),
    hol = side === 'hollow',
    sw = ((t * 0.32) % 1.5) - 0.25; // a streak of light that keeps travelling along the metal
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <clipPath id={id}>
          <path d={BOWL} transform={`rotate(${a}) scale(${w * 0.905} .93)`} />
        </clipPath>
        <clipPath id={id + 'h'}>
          <path d="M-15 142C-12 190 -9 230 -10 280L-23 560C-25 610 25 610 23 560L10 280C9 230 12 190 15 142Z" />
        </clipPath>
      </defs>
      <g transform={`rotate(${a}) scale(${w} 1)`}>
        {handle > 0 && (
          <g>
            <path d="M-15 142C-12 190 -9 230 -10 280L-23 560C-25 610 25 610 23 560L10 280C9 230 12 190 15 142Z" fill="url(#mHandle)" stroke="#3d5166" strokeWidth={line} />
            <path d="M-12 556C-13 590 13 590 12 556L6 440H-6Z" fill="none" stroke="#7c93a8" strokeWidth={2} opacity=".8" />
            <g clipPath={`url(#${id}h)`}>
              <rect x={-30} y={mix(120, 640, sw)} width={60} height={46} fill="#fff" opacity={0.85 * gleam} transform="skewY(-24)" />
            </g>
          </g>
        )}
        <path d={BOWL} fill="url(#mRim)" stroke="#3d5166" strokeWidth={line} />
      </g>
      <g clipPath={`url(#${id})`}>
        <rect x={-160} y={-160} width={320} height={320} fill={hol ? 'url(#mHollow)' : 'url(#mBack)'} />
        {children}
        <rect x={-160} y={-160} width={320} height={320} fill={hol ? '#9fb9d0' : '#c3d8ea'} opacity=".17" />
        <g transform={`rotate(${a}) scale(${w} 1)`}>
          <ellipse rx={101} ry={148} fill={hol ? 'url(#mIn)' : 'url(#mOut)'} />
          {/* a hollow is lit on its far lip, a bulge on its near shoulder */}
          {hol ? (
            <g fill="none" stroke="#fff">
              <path d="M-52 104Q0 146 54 100" strokeWidth={9} opacity={0.75} />
              <path d="M74 60Q90 14 80 -40" strokeWidth={6} opacity={0.6} />
              <path d={`M${-78 + sn(t, 5) * 3} -46Q-62 -104 -22 -122`} strokeWidth={4} opacity=".45" />
            </g>
          ) : (
            <g>
              <ellipse cx={-42 + sn(t, 5) * 5} cy={-86} rx={24} ry={11} fill="#fff" opacity=".9" transform="rotate(-38 -42 -86)" />
              <ellipse cx={-70} cy={-46} rx={6} ry={16} fill="#fff" opacity=".65" transform="rotate(18 -70 -46)" />
              <path d="M70 62Q40 116 -14 126" fill="none" stroke="#fff" strokeWidth={5} opacity=".55" />
            </g>
          )}
          <path d={`M${mix(-260, 260, sw)} -170l46 0l-130 340l-46 0Z`} fill="#fff" opacity={0.2 * gleam} />
        </g>
      </g>
      <g transform={`rotate(${a}) scale(${w} 1)`}>
        <path d={BOWL} transform="scale(.905 .93)" fill="none" stroke={hol ? '#6f879d' : '#ffffff'} strokeWidth={2.2} opacity=".9" />
      </g>
    </g>
  );
};
/** the same spoon from the side, hollow to the left. The bowl is 150 tall round 0,0 */
export const SpoonSide: React.FC<{x?: number; y?: number; s?: number; a?: number; flip?: boolean; line?: number}> = ({x = 0, y = 0, s = 1, a = 0, flip, line = 4}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke="#3d5166" strokeWidth={line} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-16 -77C-22 -76 -21 -70 -16 -68C12 -46 18 34 -4 72C-12 112 -1 170 -3 230L-7 370C-7 388 11 388 11 370L9 230C10 172 2 122 10 84C48 40 38 -58 -16 -77Z" fill="url(#mSide)" />
    <path d="M-12 -72C30 -50 38 38 6 74C-2 118 6 172 4 240L3 356" fill="none" stroke="#fff" strokeWidth={line * 1.1} opacity=".95" />
    <path d="M-2 -60C36 -34 38 36 12 72C4 118 9 172 8 236" fill="none" stroke="#6d859c" strokeWidth={line * 0.9} opacity=".45" />
    <path d="M-14 -70C14 -46 18 32 -2 70" fill="none" stroke="#7d95ab" strokeWidth={line * 0.6} opacity=".7" />
  </g>
);

/* ------------------------------------------------ what a curved mirror shows ---- */
/** the garden bent by a bulging mirror: the middle is roomy and the edges are squeezed. Many small triangles, each a straight piece of the picture */
const GW = 9,
  GH = 7;
export const BentGarden: React.FC<{rx: number; ry: number; sx: number; sy: number; cx?: number; cy?: number; id?: string; b?: number}> = ({rx, ry, sx, sy, cx = 960, cy = 560, id = 'garden', b = 0.9}) => {
  const u = uid();
  const src = (p: number, q: number): P => {
    const k = (1 + b * (p * p + q * q)) / (1 + b);
    return [cx + p * k * sx, cy + q * k * sy];
  };
  const tri: any[] = [];
  for (let i = 0; i < GW; i++)
    for (let j = 0; j < GH; j++) {
      const p = [i, i + 1].map((n) => (n / GW) * 2 - 1),
        q = [j, j + 1].map((n) => (n / GH) * 2 - 1);
      for (const c of [[[0, 0], [1, 0], [0, 1]], [[1, 1], [0, 1], [1, 0]]]) {
        const D = c.map(([m, n]) => [p[m] * rx, q[n] * ry]),
          S = c.map(([m, n]) => src(p[m], q[n]));
        const [ax, ay] = S[0],
          bx = S[1][0] - ax, by = S[1][1] - ay, dx = S[2][0] - ax, dy = S[2][1] - ay,
          det = bx * dy - dx * by;
        const m = (k: 0 | 1) => {
          const e = D[1][k] - D[0][k],
            f = D[2][k] - D[0][k];
          return [(e * dy - f * by) / det, (f * bx - e * dx) / det];
        };
        const [A, C] = m(0),
          [B, E] = m(1);
        const mx = (D[0][0] + D[1][0] + D[2][0]) / 3,
          my = (D[0][1] + D[1][1] + D[2][1]) / 3;
        tri.push([D.map(([X, Y]) => `${(mx + (X - mx) * 1.05).toFixed(2)},${(my + (Y - my) * 1.05).toFixed(2)}`).join(' '), [A, B, C, E, D[0][0] - A * ax - C * ay, D[0][1] - B * ax - E * ay].map((n) => +n.toFixed(5)).join(' ')]);
      }
    }
  return (
    <g>
      <defs>
        <g id={u}>
          <rect x={-900} y={-900} width={3700} height={1000} fill="#d5edf8" />
          <rect x={-900} y={1000} width={3700} height={1200} fill="#f4f1ee" />
          <Pic id={id} x={-96} y={-54} w={2112} />
        </g>
        {tri.map((q, i) => (
          <clipPath key={i} id={u + i}>
            <polygon points={q[0]} />
          </clipPath>
        ))}
      </defs>
      {tri.map((q, i) => (
        <g key={i} clipPath={`url(#${u + i})`}>
          <use href={`#${u}`} transform={`matrix(${q[1]})`} />
        </g>
      ))}
    </g>
  );
};
/** size of the picture in a curved mirror, compared with a flat one, for someone q focal lengths away. Below 0 means upside down */
export const hollowSize = (q: number) => 1 / (1 - q);
export const backSize = (q: number) => 1 / (1 + q);
/**
 * everything a mirror shows, drawn as if we faced it. A flat mirror swaps left and right; a bulge does the same and makes it small;
 * a hollow, from a distance, gives that picture turned through half a turn.
 */
export const Seen: React.FC<{t: number; kind: 'hollow' | 'back' | 'flat'; children?: any; blur?: number; bg?: any; gx?: number; gy?: number}> = ({kind, children, blur = 0, bg, gx = 0, gy = 0}) => {
  const id = uid();
  return (
    <g>
      {blur > 0.05 && (
        <filter id={id} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      )}
      <g transform={kind === 'hollow' ? 'scale(1 -1)' : 'scale(-1 1)'} filter={blur > 0.05 ? `url(#${id})` : undefined}>
        {bg}
        <g transform={`translate(${gx} ${gy})`}>{children}</g>
      </g>
    </g>
  );
};

/* ------------------------------------------------ light ---- */
const COL = {sun: ['url(#gSun)', '#ffd23a', '#b96a00'], orange: ['url(#gSunO)', '#ff8a1f', '#a8430a'], blue: ['url(#gSunB)', '#3fb2f2', '#0f4f8a']} as const;
export type Hue = keyof typeof COL;
export const Ball: React.FC<{t: number; x: number; y: number; r?: number; c?: Hue; feel?: 'go' | 'joy' | 'oops' | 'bow'; a?: number; hat?: boolean; lx?: number; sq?: number; bare?: boolean}> = ({t, x, y, r = 34, c = 'sun', feel = 'go', a = 0, hat, lx = 0.5, sq = 0, bare}) => {
  if (r <= 0.5) return null;
  const [fill, glow, ink] = COL[c];
  return (
    <g>
      {!bare && <Glow x={x} y={y} r={r * 3.1} c={glow} o={0.75 + 0.1 * sn(t, 0.7)} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r / 34) * (1 + sq * 0.3)} ${(r / 34) * (1 - sq * 0.3)})`} strokeLinecap="round" strokeLinejoin="round">
        <circle r={33} fill={fill} stroke={ink} strokeWidth={4} />
        <ellipse cx={-12} cy={-18} rx={9} ry={5} fill="#fff" opacity=".9" transform="rotate(-28 -12 -18)" />
        {[-11, 11].map((d) =>
          feel === 'joy' || feel === 'bow' ? (
            <path key={d} d={`M${d - 6} ${feel === 'bow' ? -3 : 0}q6 ${feel === 'bow' ? 7 : -9} 12 0`} stroke={NAVY} strokeWidth={4} fill="none" />
          ) : (
            <g key={d}>
              <ellipse cx={d} cy={-3} rx={8} ry={feel === 'oops' ? 11 : 9.5} fill="#fff" stroke={ink} strokeWidth={1.6} />
              <circle cx={d + lx * 3.4} cy={-2} r={4.6} fill={NAVY} />
            </g>
          ),
        )}
        {feel === 'oops' ? <ellipse cy={15} rx={4.5} ry={6} fill={NAVY} /> : <path d={feel === 'joy' ? 'M-10 9Q0 25 10 9Z' : 'M-8 12Q0 19 8 12'} stroke={NAVY} strokeWidth={3.6} fill={feel === 'joy' ? '#8a2c1a' : 'none'} />}
        {hat && (
          <g transform="translate(6 -30) rotate(12)" stroke={NAVY} strokeWidth={3.4}>
            <rect x={-15} y={-30} width={30} height={30} rx={3} fill="#33547a" />
            <rect x={-15} y={-11} width={30} height={8} fill="#ff8a1f" stroke="none" />
            <rect x={-26} y={-3} width={52} height={8} rx={4} fill="#33547a" />
          </g>
        )}
      </g>
    </g>
  );
};
const len = (p: P[]) => p.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
/** the point a part p (0 to 1) of the way along a path, and its direction in degrees */
export const along = (pts: P[], p: number): [number, number, number] => {
  let d = len(pts) * cl(p);
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (d <= l || i === pts.length - 1) {
      const k = l ? Math.min(1, d / l) : 0;
      return [mix(pts[i - 1][0], pts[i][0], k), mix(pts[i - 1][1], pts[i][1], k), (Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]) * 180) / Math.PI];
    }
    d -= l;
  }
  return [pts[0][0], pts[0][1], 0];
};
/** a ray of light drawn up to p of its length, with arrows running along it */
export const Beam: React.FC<{t: number; pts: P[]; p?: number; c?: Hue; w?: number; o?: number; arrows?: number}> = ({t, pts, p = 1, c = 'sun', w = 13, o = 1, arrows = 3}) => {
  if (p <= 0 || o <= 0) return null;
  const L = len(pts),
    [, glow, ink] = COL[c],
    d = 'M' + pts.map((q) => q.join(' ')).join('L'),
    dash = {strokeDasharray: `${L * p} ${L + 40}`},
    n = Math.max(1, Math.round((L / 520) * arrows));
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
      <path d={d} stroke={glow} strokeWidth={w * 3} opacity=".32" {...dash} />
      <path d={d} stroke="#fff" strokeWidth={w * 1.7} {...dash} />
      <path d={d} stroke={glow} strokeWidth={w} {...dash} />
      {[...Array(n)].map((_, i) => {
        const q = ((i + 0.5) / n + t * 0.28) % 1;
        if (q > p - 0.02 || q < 0.02) return null;
        const [x, y, a] = along(pts, q);
        return <path key={i} d={`M${-w * 0.9} ${-w * 1.25}L${w * 0.9} 0L${-w * 0.9} ${w * 1.25}`} stroke={ink} strokeWidth={w * 0.55} transform={`translate(${x} ${y}) rotate(${a})`} />;
      })}
    </g>
  );
};
/** the angle between two directions, as a coloured slice */
export const Wedge: React.FC<{x: number; y: number; a: number; b: number; r: number; c: string; o?: number}> = ({x, y, a, b, r, c, o = 0.6}) => {
  if (r <= 0) return null;
  const f = (g: number) => `${x + Math.cos((g * Math.PI) / 180) * r} ${y + Math.sin((g * Math.PI) / 180) * r}`;
  return <path d={`M${x} ${y}L${f(a)}A${r} ${r} 0 0 ${b > a ? 1 : 0} ${f(b)}Z`} fill={c} fillOpacity={o} stroke="#fff" strokeWidth={6} strokeLinejoin="round" />;
};
/** the law of reflection: direction d off a surface whose normal is n (both of length 1) */
export const bounce = (d: P, n: P): P => {
  const k = 2 * (d[0] * n[0] + d[1] * n[1]);
  return [d[0] - k * n[0], d[1] - k * n[1]];
};
export const unit = (a: P, b: P): P => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
};
export const go = (p: P, d: P, l: number): P => [p[0] + d[0] * l, p[1] + d[1] * l];

/* ------------------------------------------------ the tiny mirrors ---- */
export type TMood = 'calm' | 'joy' | 'oops' | 'proud' | 'cross';
const TileFace: React.FC<{t: number; mood: TMood; lx: number; ly: number; seed: number; s?: number}> = ({t, mood, lx, ly, seed, s = 1}) => {
  const shut = blink(t, rnd(seed) * 2) > 0.6 || mood === 'proud';
  return (
    <g transform={`scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
      {[-11, 11].map((d) => (
        <g key={d}>
          {shut || mood === 'joy' ? (
            <path d={`M${d - 6} ${mood === 'joy' ? 0 : -3}q6 ${mood === 'joy' ? -9 : 6} 12 0`} stroke={NAVY} strokeWidth={4} fill="none" />
          ) : (
            <>
              <ellipse cx={d} cy={-3} rx={8.4} ry={mood === 'oops' ? 11.5 : 10} fill="#fff" stroke={NAVY} strokeWidth={2} />
              <circle cx={d + lx * 3.6} cy={-3 + ly * 4} r={4.6} fill={NAVY} />
            </>
          )}
          {mood === 'cross' && <path d={`M${d - 8 * Math.sign(d)} -13L${d + 8 * Math.sign(d)} -19`} stroke={NAVY} strokeWidth={4.4} />}
        </g>
      ))}
      {mood === 'oops' ? (
        <ellipse cy={16} rx={4.5} ry={6} fill={NAVY} />
      ) : (
        <path d={mood === 'joy' ? 'M-9 10Q0 26 9 10Z' : mood === 'cross' ? 'M-8 17Q0 10 8 17' : mood === 'proud' ? 'M-6 13H8' : 'M-8 12Q0 20 8 12'} stroke={NAVY} strokeWidth={3.8} fill={mood === 'joy' ? '#8a2c1a' : 'none'} />
      )}
    </g>
  );
};
/** a tiny mirror seen from the front, standing on x, y. turn: 0 faces us, 1 is edge on */
export const Tile: React.FC<{t: number; x: number; y: number; s?: number; mood?: TMood; turn?: number; go?: number; seed?: number; up?: number; lean?: number; feet?: number; look?: number; arms?: number}> = ({
  t, x, y, s = 1, mood = 'calm', turn = 0, go: walk = 0, seed = 0, up = 0, lean = 0, feet = 1, look = 0, arms = 0,
}) => {
  const ph = t * Math.PI * 2 * 2.1 + rnd(seed) * 6,
    bob = Math.abs(Math.sin(ph)) * 8 * walk + up,
    c = Math.cos(turn * 1.5),
    sk = Math.sin(turn * 1.5) * 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {feet > 0 && <ellipse cy={1} rx={46} ry={7} fill="#54648c" opacity={0.3 * cl(1 - up / 200)} />}
      <g transform={`rotate(${lean + Math.sin(ph) * 2.4 * walk})`}>
        {feet > 0 &&
          [-1, 1].map((d) => {
            const q = ph + (d > 0 ? Math.PI : 0),
              fx = d * 19 + Math.sin(q) * 12 * walk,
              fy = -Math.max(0, Math.cos(q)) * 12 * walk - up;
            return (
              <g key={d}>
                <path d={`M${d * 19} ${-28 - bob}L${fx} ${fy - 6}`} stroke={NAVY} strokeWidth={7} />
                <path d={`M${fx - 9} ${fy}Q${fx - 9} ${fy - 13} ${fx + 3} ${fy - 12}Q${fx + 16} ${fy - 10} ${fx + 16} ${fy}Z`} fill={TANG} stroke={NAVY} strokeWidth={3} />
                <path d={`M${d * 46 * c} ${-66 - bob}Q${d * (64 + 8 * arms)} ${-60 - bob - 30 * arms} ${d * 62 + Math.sin(q) * -8 * walk} ${mix(-44, -112 + sn(t, 0.5, d * 0.2) * 6, arms) - bob}`} stroke={NAVY} strokeWidth={6} fill="none" />
                <circle cx={d * 62 + Math.sin(q) * -8 * walk} cy={mix(-44, -112 + sn(t, 0.5, d * 0.2) * 6, arms) - bob} r={8} fill="#fff" stroke={NAVY} strokeWidth={3} />
              </g>
            );
          })}
        <g transform={`translate(0 ${-76 - bob}) matrix(${c} ${(sk * c) / 60} 0 1 0 0)`}>
          <rect x={-50} y={-50} width={100} height={100} rx={13} fill="url(#gTang)" stroke={NAVY} strokeWidth={4.5} />
          <rect x={-40} y={-40} width={80} height={80} rx={7} fill="url(#gGlass)" stroke="#8a4a10" strokeWidth={2.4} />
          <path d="M-34 -4L-4 -36H14L-34 16ZM-34 27L27 -36H33L-34 36Z" fill="#fff" opacity=".7" />
          <TileFace t={t} mood={mood} lx={look} ly={0} seed={seed} s={1.3} />
        </g>
      </g>
    </g>
  );
};
/** a tiny mirror from the side. Its shiny face passes through x, y and looks left at ang 0; the hatched side is its back */
export const Slab: React.FC<{t: number; x: number; y: number; ang: number; l?: number; mood?: TMood; look?: number; ly?: number; seed?: number; up?: number; glow?: number; legs?: number}> = ({t, x, y, ang, l = 126, mood = 'calm', look = -0.8, ly = 0, seed = 0, up = -ang * 0.45, glow = 0, legs}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`} strokeLinejoin="round" strokeLinecap="round">
    {glow > 0 && <rect x={-16} y={-l / 2 - 10} width={34} height={l + 20} rx={16} fill="#fff" opacity={glow} />}
    {legs !== undefined &&
      [-1, 1].map((d) => {
        const q = t * 14 + seed + (d > 0 ? Math.PI : 0);
        return <path key={d} d={`M60 ${d * 28}L${88 - Math.max(0, Math.cos(q)) * 12 * legs} ${d * 28 + Math.sin(q) * 16 * legs}l0 -14`} stroke={NAVY} strokeWidth={8} fill="none" />;
      })}
    <g stroke="#7d8ea0" strokeWidth={3.4}>
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M62 ${-l / 2 + 8 + (i * (l - 18)) / 8}l15 9`} />
      ))}
    </g>
    <rect x={10} y={-l / 2} width={54} height={l} rx={14} fill="url(#gTang)" stroke={NAVY} strokeWidth={4.5} />
    <rect x={0} y={-l / 2 + 2} width={15} height={l - 4} rx={6} fill="url(#gGlass)" stroke={NAVY} strokeWidth={4} />
    <path d={`M5 ${-l / 2 + 12}V${l / 2 - 22}`} stroke="#fff" strokeWidth={4} />
    <g transform={`translate(38 0) rotate(${up})`}>
      <TileFace t={t} mood={mood} lx={look} ly={ly} seed={seed} s={0.98} />
    </g>
  </g>
);

/* ------------------------------------------------ the garden, with a table people can stand behind ---- */
const glass = (x: number, y: number, h: number) => `M${x - 22} ${y}C${x - 30} ${y + h * 0.36} ${x - 20} ${y + h * 0.56} ${x - 4} ${y + h * 0.6}L${x - 4} ${y + h}H${x + 4}L${x + 4} ${y + h * 0.6}C${x + 20} ${y + h * 0.56} ${x + 30} ${y + h * 0.36} ${x + 22} ${y}Z`;
const TABLE = ['M-100 946H1583L1800 1140H-100Z', ...HEADS.bouquets.split(/(?=M)/), 'M283 928h42v30h-42z'];
const GLASSES: P[] = [[346, 871], [491, 900], [796, 871], [959, 901], [1395, 899], [1459, 872], [10, 899]];
export const Bunting: React.FC<{t: number}> = ({t}) => (
  <g stroke="#b06a28" strokeWidth={3} strokeLinejoin="round">
    <path d="M560 -8Q960 150 1560 -8" fill="none" stroke="#a5713f" strokeWidth={5} />
    {[...Array(9)].map((_, i) => {
      const q = (i + 0.7) / 9.4,
        x = mix(560, 1560, q),
        y = -8 + 4 * q * (1 - q) * 79 + 2;
      return <path key={i} d="M-29 0H29L0 62Z" fill={['#ff8a1f', '#fff6e0', '#ffd23a', '#54b9ee'][i % 4]} transform={`translate(${x} ${y}) rotate(${(0.5 - q) * 16 + sn(t, 1.9, i * 0.13) * 9})`} />;
    })}
  </g>
);
export const Garden: React.FC<{t: number; v: View; children?: any; front?: any; bunting?: boolean}> = ({t, v, children, front, bunting = true}) => {
  const id = uid();
  return (
    <Place id="garden" v={v} d={1}>
      {bunting && <Bunting t={t} />}
      {[...Array(9)].map((_, i) => {
        const q = (t * 0.12 + rnd(i * 3)) % 1;
        return <ellipse key={i} rx={8} ry={5} fill={i % 2 ? '#ff9a5a' : '#fff'} stroke="#c9713a" strokeWidth={1.4} transform={`translate(${mix(900, 1900, rnd(i * 7)) - q * 420 + sn(t, 2.4, rnd(i)) * 30} ${mix(180, 1040, q)}) rotate(${t * 120 * (rnd(i) - 0.5) + i * 50})`} opacity={cl(q * 6) * cl((1 - q) * 6)} />;
      })}
      {children}
      <clipPath id={id}>
        {TABLE.map((d) => (
          <path key={d} d={d} />
        ))}
      </clipPath>
      <clipPath id={id + 'g'}>
        {GLASSES.map(([x, y]) => (
          <path key={x} d={glass(x, y, 110)} />
        ))}
      </clipPath>
      {/* what stands behind a glass shows through it */}
      <g clipPath={`url(#${id}g)`} style={{mixBlendMode: 'multiply'}} opacity={0.5}>
        <Pic id="garden" x={-96} y={-54} w={2112} />
      </g>
      {GLASSES.map(([x, y]) => (
        <g key={x}>
          <path d={glass(x, y + 3, 90)} fill="#fff" opacity=".2" />
          <path d={`M${x - 17} ${y + 9}Q${x - 21} ${y + 32} ${x - 13} ${y + 48}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity=".75" />
        </g>
      ))}
      <g clipPath={`url(#${id})`}>
        <Pic id="garden" x={-96} y={-54} w={2112} />
      </g>
      {front}
    </Place>
  );
};
export const Butterfly: React.FC<{t: number; x: number; y: number; s?: number; c?: string}> = ({t, x, y, s = 1, c = '#ffb02e'}) => {
  const f = 0.25 + 0.75 * Math.abs(Math.sin(t * 13));
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 1.4) * 14}) scale(${s})`} stroke={NAVY} strokeWidth={2.4}>
      <ellipse cx={-13 * f} cy={-6} rx={14 * f} ry={14} fill={c} />
      <ellipse cx={13 * f} cy={-6} rx={14 * f} ry={14} fill={c} />
      <ellipse cx={-9 * f} cy={9} rx={9 * f} ry={9} fill="#fff" />
      <ellipse cx={9 * f} cy={9} rx={9 * f} ry={9} fill="#fff" />
      <rect x={-2.5} y={-14} width={5} height={28} rx={2.5} fill={NAVY} />
    </g>
  );
};

/* ------------------------------------------------ props ---- */
export const TripodCam: React.FC<{t: number; x: number; y: number; s?: number; left?: number; mood?: 'wait' | 'click'}> = ({t, x, y, s = 1, left = 60}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={110} ry={13} fill="#54648c" opacity=".3" stroke="none" />
    {[-1, 0, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 12} -300L${d * 96} 0`} strokeWidth={17} />
        <path d={`M${d * 12} -300L${d * 96} 0`} strokeWidth={8} stroke="#ffb55a" />
      </g>
    ))}
    <g transform={`translate(0 -360) rotate(${sn(t, 1, 0.1) * 2})`}>
      <rect x={-94} y={-66} width={188} height={132} rx={22} fill="url(#gTang)" />
      <rect x={-94} y={-66} width={188} height={34} rx={16} fill="#fff3dd" />
      <rect x={-34} y={-98} width={68} height={34} rx={9} fill="#33547a" />
      <circle cy={12} r={52} fill="#eaf4fb" />
      <circle cy={12} r={36} fill="#4aa8e0" />
      <circle cx={-12} cy={0} r={11} fill="#fff" stroke="none" />
      <circle cx={70} cy={-48} r={9} fill={sn(t, 0.5) > 0 ? '#ff4a3a' : '#ffd0c8'} strokeWidth={3} />
    </g>
    <g transform="translate(0 -560)">
      <circle r={86} fill="#fff" strokeWidth={7} />
      <path d={left >= 60 ? 'M0 0' : `M0 0L0 -68A68 68 0 ${60 - left > 30 ? 1 : 0} 1 ${Math.sin(((60 - left) / 60) * Math.PI * 2) * 68} ${-Math.cos(((60 - left) / 60) * Math.PI * 2) * 68}Z`} fill="#ff9a5a" stroke="none" />
      {[...Array(12)].map((_, i) => (
        <path key={i} d="M0 -78V-68" transform={`rotate(${i * 30})`} strokeWidth={5} />
      ))}
      <path d="M0 8V-60" transform={`rotate(${(60 - left) * 6})`} strokeWidth={9} stroke="#e8451e" />
      <circle r={9} fill={NAVY} />
    </g>
  </g>
);
export const Jar: React.FC<{x: number; y: number; s?: number; a?: number; children?: any}> = ({x, y, s = 1, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-66 -150H66Q84 -140 84 -112V-24Q84 0 60 0H-60Q-84 0 -84 -24V-112Q-84 -140 -66 -150Z" fill="#ff7a4a" />
    <path d="M-66 -150H66Q82 -142 84 -118Q30 -100 -10 -116T-84 -118Q-82 -142 -66 -150Z" fill="#ffe3d2" stroke="none" />
    <rect x={-74} y={-186} width={148} height={40} rx={9} fill="url(#gCream)" />
    <rect x={-54} y={-92} width={108} height={62} rx={9} fill="#fffaf0" strokeWidth={3} />
    <g stroke="none">
      <Txt x={0} y={-48} s={38} c="#d8481c">
        jam
      </Txt>
    </g>
    <path d="M-68 -106V-34" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity=".8" />
    {children}
  </g>
);
export const Grape: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={5}>
    <path d="M0 -84Q4 -108 26 -112" fill="none" stroke="#6d8f34" strokeWidth={10} strokeLinecap="round" />
    <path d="M6 -92Q34 -128 66 -100Q54 -72 6 -92Z" fill="url(#gLeaf)" strokeWidth={4} />
    {[[-34, -62], [2, -72], [38, -60], [-18, -32], [20, -30], [54, -28], [-48, -26], [2, 0], [-34, 4], [38, 4]].map(([a, b], i) => (
      <g key={i} transform={`translate(${a} ${b})`}>
        <circle r={23} fill={i % 3 ? '#a77be0' : '#8d5fd0'} />
        <ellipse cx={-8} cy={-9} rx={6} ry={8} fill="#fff" stroke="none" transform="rotate(30 -8 -9)" />
      </g>
    ))}
  </g>
);
export const Teapot: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#3d5166" strokeWidth={5} strokeLinejoin="round">
    <path d="M86 -100Q160 -118 146 -66Q138 -34 90 -36" fill="none" strokeWidth={24} strokeLinecap="round" />
    <path d="M86 -100Q160 -118 146 -66Q138 -34 90 -36" fill="none" stroke="#c5d6e4" strokeWidth={13} strokeLinecap="round" />
    <path d="M-86 -76Q-130 -76 -150 -128L-126 -138Q-112 -104 -76 -108Z" fill="url(#mRim)" />
    <path d="M-96 -66C-96 -126 -50 -146 0 -146S96 -126 96 -66C96 -20 60 0 0 0S-96 -20 -96 -66Z" fill="url(#mBack)" />
    <path d="M-46 -142Q0 -176 46 -142Z" fill="url(#mRim)" />
    <circle cy={-172} r={12} fill={TANG} />
    <ellipse cx={-46} cy={-100} rx={18} ry={9} fill="#fff" stroke="none" transform="rotate(-30 -46 -100)" />
  </g>
);
/** a clean tooth with a face, standing on x, y */
export const Tooth: React.FC<{t: number; x: number; y: number; s?: number; feel?: 'joy' | 'calm' | 'oops'; lx?: number; feet?: boolean}> = ({t, x, y, s = 1, feel = 'joy', lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#5b7a96" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-104 -250C-150 -254 -142 -160 -122 -112C-104 -66 -108 -6 -74 0C-40 4 -40 -78 0 -78S40 4 74 0C108 -6 104 -66 122 -112C142 -160 150 -254 104 -250C60 -262 40 -238 0 -238S-60 -262 -104 -250Z" fill="url(#gTooth)" />
    <path d="M-108 -216Q-114 -170 -98 -130" stroke="#fff" strokeWidth={14} fill="none" />
    <g transform="translate(0 -158)">
      {[-38, 38].map((d) =>
        feel === 'joy' || blink(t, 1.2) > 0.6 ? (
          <path key={d} d={`M${d - 15} 4q15 -24 30 0`} stroke={NAVY} strokeWidth={8} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d} rx={17} ry={21} fill="#fff" stroke={NAVY} strokeWidth={4} />
            <circle cx={d + lx * 6} cy={1} r={10} fill={NAVY} stroke="none" />
          </g>
        ),
      )}
      <path d={feel === 'oops' ? 'M-8 34a8 10 0 1 0 16 0a8 10 0 1 0 -16 0' : 'M-20 24Q0 58 20 24Z'} fill="#b23a48" stroke={NAVY} strokeWidth={5} />
      {[-70, 70].map((d) => (
        <ellipse key={d} cx={d} cy={26} rx={15} ry={9} fill="#ff9a8a" opacity=".6" stroke="none" />
      ))}
    </g>
  </g>
);
/** a round mirror on a handle; the picture in it is the children, drawn round 0,0 inside radius r */
export const RoundMirror: React.FC<{t: number; x: number; y: number; r: number; a?: number; kind?: 'makeup' | 'dental'; children?: any; s?: number}> = ({t, x, y, r, a = 0, kind = 'makeup', children, s = 1}) => {
  const id = uid(),
    mk = kind === 'makeup',
    q = ((t * 0.3) % 1.4) - 0.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <g transform={`rotate(${a})`} stroke={mk ? '#8a3d08' : '#3d5166'} strokeWidth={r * 0.028}>
        {mk ? (
          <path d={`M${-r * 0.13} ${r * 1.05}L${-r * 0.19} ${r * 2.15}Q0 ${r * 2.4} ${r * 0.19} ${r * 2.15}L${r * 0.13} ${r * 1.05}Z`} fill="url(#gTang)" />
        ) : (
          <path d={`M${-r * 0.07} ${r * 1.0}L${-r * 0.09} ${r * 4}H${r * 0.09}L${r * 0.07} ${r * 1.0}Z`} fill="url(#mHandle)" />
        )}
        <circle r={r * (mk ? 1.16 : 1.1)} fill={mk ? 'url(#gTang)' : 'url(#mRim)'} />
        {mk && <circle r={r * 1.09} fill="none" stroke="#ffe2b8" strokeWidth={r * 0.03} />}
      </g>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle r={r} fill="#e6f4fb" />
      <g clipPath={`url(#${id})`}>
        {children}
        <circle r={r * 1.01} fill="url(#mIn)" opacity=".75" />
        <path d={`M${mix(-2.4, 2.4, q) * r} ${-r * 1.2}h${r * 0.34}l${-r * 1.0} ${r * 2.4}h${-r * 0.34}Z`} fill="#fff" opacity=".22" />
      </g>
      <circle r={r} fill="none" stroke={mk ? '#8a3d08' : '#3d5166'} strokeWidth={r * 0.022} />
      <path d={`M${-r * 0.82} ${-r * 0.3}A${r * 0.88} ${r * 0.88} 0 0 1 ${-r * 0.3} ${-r * 0.82}`} stroke="#fff" strokeWidth={r * 0.045} fill="none" strokeLinecap="round" opacity=".9" />
    </g>
  );
};
export const Bag: React.FC<{t: number; x: number; y: number; s?: number; open?: number; a?: number}> = ({t, x, y, s = 1, open = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={170} ry={16} fill="#54648c" opacity=".25" stroke="none" />
    <path d={`M-84 -196C-84 -300 84 -300 84 -196`} fill="none" strokeWidth={26} />
    <path d={`M-84 -196C-84 -300 84 -300 84 -196`} fill="none" stroke="#ffe3b0" strokeWidth={14} />
    <path d="M-140 -200H140L160 -22Q160 0 138 0H-138Q-160 0 -160 -22Z" fill="url(#gBlue)" />
    <path d={`M-140 -200H140L${130 + open * 10} ${-146 + open * 26}Q0 ${-110 + open * 40} ${-130 - open * 10} ${-146 + open * 26}Z`} fill="#fff3dd" />
    <circle cy={-124 + open * 30} r={13} fill={LEMON} />
    {[-70, 0, 70].map((d, i) => (
      <path key={d} d="M0 -20q8 12 20 14q-12 6 -20 20q-8 -14 -20 -20q12 -2 20 -14z" transform={`translate(${d} ${-50 + (i % 2) * 14}) scale(.8)`} fill="#fff" stroke="none" opacity=".85" />
    ))}
  </g>
);
/** a painted lorry coming straight at us, standing on x, y; 300 wide */
export const Lorry: React.FC<{t: number; x: number; y: number; s?: number; feel?: 'calm' | 'joy'}> = ({t, x, y, s = 1, feel = 'calm'}) => (
  <g transform={`translate(${x} ${y + sn(t, 0.34) * 3 * s}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={190} ry={18} fill="#54648c" opacity=".32" stroke="none" />
    {[-1, 1].map((d) => (
      <rect key={d} x={d * 112 - 32} y={-72} width={64} height={76} rx={14} fill="#3b4a5e" />
    ))}
    <path d="M-150 -330L-160 -452Q0 -492 160 -452L150 -330Z" fill="#ffd23a" />
    <path d="M-128 -350V-436M-64 -350V-452M0 -350V-458M64 -350V-452M128 -350V-436" stroke="#e8661a" strokeWidth={10} />
    <rect x={-150} y={-346} width={300} height={286} rx={24} fill="url(#gTang)" />
    <rect x={-128} y={-322} width={256} height={112} rx={18} fill="url(#gGlass)" />
    <path d="M0 -322V-210" strokeWidth={7} />
    {[-62, 62].map((d) => (
      <g key={d}>
        <ellipse cx={d} cy={-262} rx={32} ry={36} fill="#fff" />
        <circle cx={d + sn(t, 3) * 5} cy={-254} r={17} fill={NAVY} stroke="none" />
        <circle cx={d + 6} cy={-262} r={6} fill="#fff" stroke="none" />
      </g>
    ))}
    {[...Array(9)].map((_, i) => (
      <circle key={i} cx={-128 + i * 32} cy={-196 + Math.sin((i / 8) * Math.PI) * 20} r={13} fill={i % 2 ? '#ffd23a' : '#fff'} strokeWidth={3} />
    ))}
    <rect x={-80} y={-152} width={160} height={50} rx={10} fill="#fff" />
    <g stroke="none">
      <Txt x={0} y={-117} s={28} c="#d8481c">
        HORN OK
      </Txt>
    </g>
    {[-112, 112].map((d) => (
      <circle key={d} cx={d} cy={-126} r={25} fill="#fff8c9" />
    ))}
    <rect x={-162} y={-86} width={324} height={34} rx={10} fill="#eaf2f8" />
    {feel === 'joy' && <path d="M-46 -66Q0 -34 46 -66" fill="none" strokeWidth={8} />}
  </g>
);
/** the spinach grown to the size of a tree, with a nest in it and a small notice */
export const SpinachTree: React.FC<{t: number; x: number; y: number; s?: number; a?: number; sign?: number}> = ({t, x, y, s = 1, a = 0, sign = 1}) => {
  const w = sn(t, 2.6) * 1.6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <g transform={`rotate(${w})`}>
        <path d="M-30 6C-22 -120 -34 -240 -6 -330L18 -330C10 -240 24 -110 34 6Q0 -12 -30 6Z" fill="#a9d56a" stroke="#1d5a2c" strokeWidth={8} />
        <path d="M-10 -10C-6 -110 -12 -210 4 -300" stroke="#e6f8bd" strokeWidth={9} fill="none" />
        <Leaf x={-14} y={-196} s={2.6} a={-68 + w * 2} />
        <Leaf x={18} y={-216} s={2.5} a={64 + w * 2} />
        <Leaf x={-10} y={-270} s={3.4} a={-36 + w * 3} />
        <Leaf x={14} y={-276} s={3.4} a={36 + w * 3} />
        <Leaf x={2} y={-290} s={4.4} a={w * 3} bend={w} />
        {/* a nest, already lived in */}
        <g transform="translate(150 -372)" stroke="#6b4320" strokeWidth={5}>
          <g transform={`translate(-14 ${-34 + Math.min(0, sn(t, 0.8)) * 10})`}>
            <circle r={26} fill="#ffd23a" />
            <circle cx={9} cy={-6} r={5} fill={NAVY} stroke="none" />
            <path d="M22 -4L44 2L22 9Z" fill="#ff8a1f" />
          </g>
          <circle cx={30} cy={-20} r={17} fill="#fff6dc" />
          <path d="M-60 -22Q0 6 60 -22Q52 34 0 36Q-52 34 -60 -22Z" fill="#c98f4e" />
          <path d="M-48 -4L10 14M-20 -8L44 6M-34 18L30 22" strokeWidth={4} fill="none" />
        </g>
      </g>
      {sign > 0 && (
        <g transform={`translate(-206 0) scale(${sign})`} stroke="#6b4320" strokeWidth={6}>
          <rect x={-9} y={-120} width={18} height={124} fill="url(#gWood)" />
          <rect x={-104} y={-190} width={208} height={84} rx={12} fill="url(#gWood)" />
          <Txt x={0} y={-136} s={40} c="#5a3410">
            Leaf Park
          </Txt>
        </g>
      )}
    </g>
  );
};
export const CarMirror: React.FC<{x: number; y: number; s?: number; children?: any; words?: number}> = ({x, y, s = 1, children, words = 0}) => {
  const id = uid(),
    g = 'M-300 -150Q-296 -196 -240 -204Q0 -226 232 -196Q296 -186 302 -130L300 88Q296 150 226 164Q0 190 -214 172Q-288 164 -296 96Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M230 90L480 210L520 420L330 420Q250 250 180 170Z" fill="url(#gTang)" stroke={NAVY} strokeWidth={9} />
      <path d={g} transform="scale(1.13 1.17) translate(6 4)" fill="url(#gTang)" stroke={NAVY} strokeWidth={9} />
      <path d={g} transform="scale(1.045 1.065)" fill="#e9f2f8" stroke={NAVY} strokeWidth={5} />
      <clipPath id={id}>
        <path d={g} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        {children}
        <path d="M-300 -40L-90 -230H-20L-300 40Z" fill="#fff" opacity=".28" />
        {words > 0 && (
          <g opacity={words}>
            <rect x={-320} y={104} width={640} height={90} fill="#fff" opacity=".82" />
            <Txt x={0} y={144} s={27} c={NAVY}>
              CLOSER THAN THEY APPEAR
            </Txt>
          </g>
        )}
      </g>
      <path d={g} fill="none" stroke={NAVY} strokeWidth={6} />
    </g>
  );
};
