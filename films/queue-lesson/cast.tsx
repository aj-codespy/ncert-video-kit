// The cast, props and sets of this film. People and places are painted (pictures.json); the faces, five guests, the children and every prop are drawn here so they can act.
import React, {useId} from 'react';
import {Glow, Layer, Pic, Place, Spark, Txt, back, blink, cl, eio, eo, hOf, kf, mix, mixc, pr, rnd, sn, type View} from '@kit';

export const C = {coral: '#f0614f', yellow: '#f8b62d', blue: '#3fa6ec', violet: '#9b63de', cobalt: '#2558dc', deep: '#16307f', ink: '#2a1a18', navy: '#17254d', cream: '#fff7e6', gold: '#e8a92c', paper: '#fffaf0'};
export const FOUR = [C.coral, C.yellow, C.blue, C.violet];
export const lin = (x: number) => x;
export const useU = () => 'u' + useId().replace(/[^a-zA-Z0-9]/g, '');
/** draws its children only between two moments */
export const Shot: React.FC<{t: number; a?: number; b?: number; children: any}> = ({t, a = -1, b = 1e9, children}) => (t >= a && t < b ? <g>{children}</g> : null);

/* ---------- faces ---------- */
export type Feel = 'calm' | 'smile' | 'beam' | 'flat' | 'frown' | 'shock' | 'worry' | 'laugh' | 'bliss' | 'strict' | 'puzzled' | 'proud' | 'chew' | 'cry';
type FaceSpec = {c: [number, number]; g: number; turn: number; tilt?: number; skin: string; brow: string; lash?: boolean; mouth?: boolean; mo?: [number, number]; k?: number; lip?: string};
const MOODS: Record<Feel, {lid?: number; low?: number; brow?: number; ang?: number; one?: number; eye?: number; shut?: boolean; m: 'smile' | 'big' | 'open' | 'line' | 'down' | 'o' | 'wave' | 'side' | 'chew'}> = {
  calm: {m: 'smile'},
  smile: {m: 'big', low: 0.08, brow: 2},
  beam: {m: 'open', brow: 5},
  flat: {m: 'line', lid: 0.3},
  frown: {m: 'down', lid: 0.26, ang: 15, brow: -4},
  shock: {m: 'o', brow: 11, eye: 1.2},
  worry: {m: 'wave', ang: -16, brow: 4},
  laugh: {m: 'open', shut: true, brow: 5},
  bliss: {m: 'big', shut: true, brow: 4},
  strict: {m: 'line', lid: 0.4, ang: 8, one: 9},
  puzzled: {m: 'side', one: 9, brow: 1},
  proud: {m: 'big', lid: 0.34, brow: 4},
  chew: {m: 'chew', brow: 3},
  cry: {m: 'open', shut: true, ang: -18, brow: 3},
};
export const Mug: React.FC<{t: number; f: FaceSpec; mood: Feel; lx?: number; ly?: number; talk?: boolean; seed?: number; lift?: number; liftK?: number}> = ({t, f, mood, lx = 0, ly = 0, talk, seed = 0, lift = 0, liftK = 1}) => {
  const id = useU(),
    m = MOODS[mood],
    k = f.g / 28,
    shut = m.shut ? 1 : blink(t, seed),
    T = f.turn,
    lid = Math.max(m.lid || 0, shut),
    ink = '#2b1a1c',
    [mx, my] = f.mo || [T * 7, 51],
    lip = f.lip || '#8f3a38';
  const sm = (w: number, b: number) => <path d={`M${mx - w} ${my - 2}Q${mx} ${my + b} ${mx + w} ${my - 2}`} stroke={lip} strokeWidth={4.6} fill="none" strokeLinecap="round" />;
  const mouth = () => {
    if (talk) {
      const q = 0.25 + 0.75 * Math.abs(Math.sin(t * 11 + seed)) * (0.6 + 0.4 * Math.abs(Math.sin(t * 4.3)));
      return (
        <g>
          <ellipse cx={mx} cy={my + 2} rx={11 + 3 * Math.sin(t * 7)} ry={3 + 9 * q} fill="#6b1f2b" />
          <ellipse cx={mx} cy={my + 4 + 6 * q} rx={7} ry={3.4 * q} fill="#f07a72" />
        </g>
      );
    }
    switch (m.m) {
      case 'smile':
        return sm(13, 10);
      case 'big':
        return sm(18, 16);
      case 'open':
        return (
          <g>
            <clipPath id={id + 'm'}>
              <path d={`M${mx - 21} ${my - 7}Q${mx} ${my - 1} ${mx + 21} ${my - 7}Q${mx + 18} ${my + 17} ${mx} ${my + 17}Q${mx - 18} ${my + 17} ${mx - 21} ${my - 7}Z`} />
            </clipPath>
            <g clipPath={`url(#${id}m)`}>
              <rect x={mx - 24} y={my - 12} width={48} height={34} fill="#6b1f2b" />
              <rect x={mx - 24} y={my - 12} width={48} height={15} fill="#fff" />
              <ellipse cx={mx} cy={my + 18} rx={13} ry={8} fill="#f07a72" />
            </g>
          </g>
        );
      case 'line':
        return <path d={`M${mx - 13} ${my + 1}H${mx + 13}`} stroke={lip} strokeWidth={4.8} strokeLinecap="round" />;
      case 'down':
        return <path d={`M${mx - 14} ${my + 6}Q${mx} ${my - 7} ${mx + 14} ${my + 6}`} stroke={lip} strokeWidth={4.8} fill="none" strokeLinecap="round" />;
      case 'o':
        return <ellipse cx={mx} cy={my + 3} rx={8} ry={11 + sn(t, 0.5)} fill="#6b1f2b" />;
      case 'wave':
        return <path d={`M${mx - 16} ${my + 3}q5.5 -8 11 0t11 0t11 0`} stroke={lip} strokeWidth={4.4} fill="none" strokeLinecap="round" />;
      case 'side':
        return <path d={`M${mx - 9} ${my + 3}Q${mx + 4} ${my + 4} ${mx + 13} ${my - 4}`} stroke={lip} strokeWidth={4.8} fill="none" strokeLinecap="round" />;
      default:
        return <ellipse cx={mx + 4 * sn(t, 0.5)} cy={my} rx={11} ry={5 + 3 * sn(t, 0.25)} fill={lip} />;
    }
  };
  return (
    <g transform={`translate(${f.c[0]} ${f.c[1]}) rotate(${f.tilt || 0}) scale(${k})`}>
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 34 + T * 5} cy={31} rx={11} ry={7} fill="#ee5a45" opacity={0.26} />
      ))}
      {[-1, 1].map((d) => {
        const far = d * T > 0.2 ? 0.82 : 1,
          s = (m.eye || 1) * (f.k || 1),
          L = -13 + 26 * lid;
        return (
          <g key={d} transform={`translate(${d * 28 * (far < 1 ? 0.92 : 1)} 0) scale(${far * s} ${s})`}>
            {shut > 0.9 ? (
              <path d={m.shut && mood !== 'cry' ? 'M-11 4Q0 -11 11 4' : 'M-11 0Q0 8 11 0'} stroke={ink} strokeWidth={4.6} fill="none" strokeLinecap="round" />
            ) : (
              <>
                <clipPath id={id + (d > 0 ? 'r' : 'l')}>
                  <ellipse rx={10.5} ry={13} />
                </clipPath>
                <g clipPath={`url(#${id + (d > 0 ? 'r' : 'l')})`}>
                  <rect x={-12} y={-14} width={24} height={28} fill="#fffdf6" />
                  <circle cx={cl(lx, -1, 1) * 4.6} cy={cl(ly, -1, 1) * 5} r={7.2} fill="#5a3320" />
                  <circle cx={cl(lx, -1, 1) * 4.6} cy={cl(ly, -1, 1) * 5} r={4.6} fill="#1c1013" />
                  <circle cx={cl(lx, -1, 1) * 4.6 + 2.6} cy={cl(ly, -1, 1) * 5 - 3} r={2.3} fill="#fff" />
                  {lid > 0 && <rect x={-14} y={-16} width={28} height={16 + L} fill={f.skin} />}

                  {m.low && <rect x={-14} y={13 - 26 * m.low} width={28} height={16} fill={f.skin} />}
                </g>
                {lid > 0 && <path d={`M-11.5 ${L * 0.6}Q-11 -14 0 -14Q11 -14 11.5 ${L * 0.6}`} stroke={f.skin} strokeWidth={3} fill="none" />}
                <path d={lid > 0.12 ? `M-11.5 ${L + 1}Q0 ${L - 3} 11.5 ${L + 1}` : 'M-11.5 -4Q-8 -14.5 0 -14.5Q8 -14.5 11.5 -4'} stroke={ink} strokeWidth={4} fill="none" strokeLinecap="round" />
                {f.lash && <path d={`M${d * 10} ${lid > 0.12 ? L : -7}l${d * 7} -5`} stroke={ink} strokeWidth={3.4} strokeLinecap="round" />}
              </>
            )}
          </g>
        );
      })}
      {[-1, 1].map((d) => {
        const near = d * (T || -1) < 0,
          up = (m.brow || 0) + (near ? m.one || 0 : 0) + (near ? lift : 0),
          g = near && lift ? liftK : 1;
        return (
          <g key={d} transform={`translate(${d * 28 * (d * T > 0.2 ? 0.92 : 1)} ${-25 - up}) rotate(${d * (m.ang || 0)}) scale(${g * (d * T > 0.2 ? 0.85 : 1)} ${g})`}>
            <path d={`M-14 ${d < 0 ? 4 : 1}Q0 -7 14 ${d < 0 ? 1 : 4}`} stroke={f.brow} strokeWidth={f.lash ? 5.2 : 7.4} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <path d={T > 0.2 ? 'M8 12Q17 28 7 31' : T < -0.2 ? 'M-8 12Q-17 28 -7 31' : 'M-6 29Q0 34 6 29'} stroke={mixc(f.skin, '#5c2412', 0.5)} strokeWidth={4} fill="none" strokeLinecap="round" />
      {f.mouth !== false && mouth()}
    </g>
  );
};

/* ---------- the painted people ---------- */
export type Id = 'stroll' | 'note' | 'strict' | 'ask' | 'portrait' | 'oops' | 'explain' | 'small' | 'kabir' | 'aunt' | 'uncle' | 'empty' | 'bite' | 'grandmother';
const HAIR = '#1f3f9e',
  DARK = '#1f1613',
  GREY = '#8d8a88';
const CAST: Record<Id, FaceSpec & {fx: number}> = {
  stroll: {c: [336, 138], g: 25, turn: 1, skin: '#f7ba8f', brow: HAIR, fx: 315},
  note: {c: [361, 146], g: 27, turn: 1, tilt: 9, skin: '#f7ba8f', brow: HAIR, fx: 236},
  strict: {c: [216, 138], g: 26, turn: -1, skin: '#f7ba8f', brow: HAIR, mo: [6, 54], fx: 253},
  ask: {c: [256, 150], g: 27, turn: -1, tilt: -9, skin: '#f7ba8f', brow: HAIR, fx: 379},
  portrait: {c: [251, 142], g: 30, turn: 0, skin: '#f7ba8f', brow: HAIR, fx: 257},
  oops: {c: [154, 146], g: 27, turn: -1, skin: '#d79767', brow: DARK, lash: true, mo: [-2, 52], fx: 322},
  explain: {c: [252, 146], g: 31, turn: 0, skin: '#d79767', brow: DARK, lash: true, fx: 322},
  small: {c: [264, 160], g: 28, turn: 0.8, skin: '#e3a072', brow: DARK, lash: true, k: 1.1, mo: [5, 45], fx: 260},
  kabir: {c: [265, 152], g: 38, turn: 0, skin: '#eab285', brow: DARK, mo: [0, 40], fx: 264},
  aunt: {c: [252, 142], g: 26, turn: 1, skin: '#d99a6d', brow: DARK, lash: true, mo: [-2, 52], fx: 229, lip: '#b5303a'},
  uncle: {c: [230, 136], g: 26, turn: 1, skin: '#ca8b5e', brow: '#241b18', fx: 236, lip: '#7a3128'},
  empty: {c: [395, 128], g: 26, turn: -1, skin: '#f5c194', brow: GREY, fx: 407},
  bite: {c: [246, 142], g: 25, turn: 1, skin: '#f9c99e', brow: GREY, lash: true, fx: 232, lip: '#b0444a'},
  grandmother: {c: [330, 172], g: 28, turn: -1, skin: '#cb8b63', brow: GREY, lash: true, fx: 324, lip: '#a83a44'},
};
export const RULER = 1322;
const dimOf = (id: string): [number, number] => {
  const h = hOf(id, 1000) / 1000;
  return [DIM[id], h * DIM[id]];
};
const DIM: Record<string, number> = {stroll: 606, note: 615, strict: 566, ask: 622, portrait: 719, oops: 615, explain: 646, small: 632, kabir: 530, aunt: 443, uncle: 448, empty: 665, bite: 564, grandmother: 615};
export type WhoProps = {t: number; id: Id; x: number; y: number; gh?: number; mood?: Feel; lx?: number; ly?: number; flip?: boolean; a?: number; sx?: number; sy?: number; talk?: boolean; lift?: number; liftK?: number; seed?: number; sh?: number; back?: any; children?: any; live?: number};
/** x, y = the point between the feet; gh = how tall the painted man would stand here. children are drawn in the picture's own pixels, so a prop sits exactly in a hand. */
export const Who: React.FC<WhoProps> = ({t, id, x, y, gh = 540, mood = 'calm', lx = 0, ly = 0, flip, a = 0, sx = 1, sy = 1, talk, lift, liftK, seed, sh = 0.24, back: behind, children, live = 1}) => {
  const [W, H] = dimOf(id),
    k = gh / RULER,
    f = CAST[id],
    s = seed ?? f.c[0] % 7;
  return (
    <g>
      {sh > 0 && <ellipse cx={x} cy={y - 4 * k} rx={W * 0.36 * k} ry={34 * k} fill="#27356e" opacity={sh} />}
      <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 3.7, s * 0.13) * 0.5 * live}) scale(${(flip ? -k : k) * sx} ${k * sy * (1 + sn(t, 2.6, s * 0.21) * 0.005 * live)}) translate(${-f.fx} ${-H})`}>
        {behind}
        <Pic id={id} x={0} y={0} w={W} />
        <Mug t={t} f={f} mood={mood} lx={flip ? -lx : lx} ly={ly} talk={talk} seed={s} lift={lift} liftK={liftK} />
        {children}
      </g>
    </g>
  );
};
/** where a pixel of somebody's picture lands */
export const spot = (id: Id, x: number, y: number, gh: number, px: number, py: number, flip = false): [number, number] => {
  const [, H] = dimOf(id),
    k = gh / RULER;
  return [x + (flip ? -1 : 1) * (px - CAST[id].fx) * k, y - (H - py) * k];
};
/** the painted man walking: his legs open and close under his jacket. p = steps so far; still = how far apart the feet are when he stands */
export const Walk: React.FC<Omit<WhoProps, 'id'> & {p: number; go?: number; still?: number}> = ({t, x, y, gh = 540, p, go = 1, still = 0.6, mood = 'calm', lx = 0, ly = 0, flip, a = 0, talk, sh = 0.24, children}) => {
  const id = useU(),
    k = gh / RULER,
    [W, H] = dimOf('stroll'),
    f = CAST.stroll,
    open = mix(still, 0.5 + 0.5 * Math.abs(Math.cos(p * Math.PI)), go),
    up = (1 - open) * 26 * go;
  return (
    <g>
      <ellipse cx={x} cy={y - 4 * k} rx={(150 + 120 * open) * k} ry={32 * k} fill="#27356e" opacity={sh} />
      <g transform={`translate(${x} ${y}) rotate(${a + go * (1.5 + Math.sin(p * Math.PI * 2) * 1.6)}) scale(${flip ? -k : k} ${k}) translate(${-f.fx} ${-H})`}>
        <clipPath id={id + 'a'}>
          <path d="M112 690H488V870H606V1322H0V870H112Z" />
        </clipPath>
        <clipPath id={id + 'b'}>
          <path d="M0 0H606V868H486V750H114V868H0Z" />
        </clipPath>
        <g transform={`translate(300 0) scale(${open} 1) translate(-300 0)`}>
          <g clipPath={`url(#${id}a)`}>
            <Pic id="stroll" x={0} y={0} w={W} />
          </g>
        </g>
        <g transform={`translate(0 ${-up})`}>
          <g clipPath={`url(#${id}b)`}>
            <Pic id="stroll" x={0} y={0} w={W} />
          </g>
          <Mug t={t} f={f} mood={mood} lx={flip ? -lx : lx} ly={ly} talk={talk} seed={1} />
          {children}
        </g>
      </g>
    </g>
  );
};

/* ---------- people drawn in code: five guests, and children ---------- */
type Look = {skin: string; hair: string; do: 'bun' | 'short' | 'curls' | 'long' | 'bob' | 'plaits'; top: string; low: string; kind: 'dress' | 'trousers' | 'shorts' | 'skirt'; shoe: string; hat?: string; band?: string; kid?: boolean; lash?: boolean; dots?: string; h?: number};
export const GUESTS: Look[] = [
  {skin: '#d99a6d', hair: '#241a1c', do: 'bun', top: '#b79aec', low: '#b79aec', kind: 'dress', shoe: '#7a55b8', lash: true, h: 0.94},
  {skin: '#c98757', hair: '#2a1d1b', do: 'short', top: '#8fcdf5', low: '#f4ead2', kind: 'trousers', shoe: '#a8683a', hat: '#f6e2b0', band: '#2f5fd0'},
  {skin: '#e3aa7c', hair: '#33211d', do: 'long', top: '#fffaf0', low: '#fffaf0', kind: 'dress', shoe: '#f0614f', hat: '#ffd15c', band: '#f0614f', lash: true, dots: '#f58c74', h: 0.95},
  {skin: '#b97a4d', hair: '#1f1817', do: 'curls', top: '#f58a5c', low: '#2f4d8f', kind: 'shorts', shoe: '#ffffff', h: 0.84},
  {skin: '#d39164', hair: '#5a5455', do: 'short', top: '#3b5a9c', low: '#dcdfe8', kind: 'trousers', shoe: '#5a3726', h: 1.04},
];
export const KIDS: Look[] = [
  {skin: '#b97a4d', hair: '#1f1817', do: 'curls', top: '#ffffff', low: '#2f4d8f', kind: 'shorts', shoe: '#23325f', kid: true},
  {skin: '#e3aa7c', hair: '#3a231c', do: 'plaits', top: '#ffffff', low: '#f8b62d', kind: 'skirt', shoe: '#23325f', kid: true, lash: true, h: 0.95},
  {skin: '#cf8f5f', hair: '#1f1817', do: 'short', top: '#ffffff', low: '#2f4d8f', kind: 'shorts', shoe: '#23325f', kid: true, h: 1.06},
  {skin: '#d99a6d', hair: '#241a1c', do: 'bob', top: '#ffffff', low: '#f8b62d', kind: 'skirt', shoe: '#23325f', kid: true, lash: true},
];
export const PLAY: Look[] = [
  {...KIDS[0], top: '#f58a5c', low: '#2f4d8f', shoe: '#ffffff'},
  {...KIDS[1], top: '#b79aec', low: '#7a55b8', shoe: '#ffffff'},
  {...KIDS[2], top: '#7cc4f2', low: '#e9dcc0', shoe: '#f0614f'},
  {...KIDS[3], top: '#ff9fa0', low: '#ffffff', shoe: '#f0614f'},
];
const OUT = '#2a1a18';
/** face: 0 = we see the back, 1 = the head is turned to us. armL / armR: degrees, 0 hangs down, negative swings to the right */
export const Toon: React.FC<{t: number; l: Look; x: number; y: number; gh?: number; face?: number; mood?: Feel; lx?: number; ly?: number; turn?: number; armL?: number; armR?: number; a?: number; flip?: boolean; step?: number; seed?: number; sh?: number; talk?: boolean; hand?: any; front?: boolean; sit?: boolean}> = ({t, l, x, y, gh = 540, face = 0, mood = 'calm', lx = 0, ly = 0, turn = 0, armL = 6, armR = -6, a = 0, flip, step, seed = 0, sh = 0.24, talk, hand, front, sit}) => {
  const id = useU(),
    k = (gh / RULER) * (l.h || 1),
    kid = l.kid,
    LG = kid ? 330 : 590,
    TR = kid ? 270 : 400,
    sw = kid ? 104 : l.lash ? 118 : 146,
    ww = kid ? 92 : l.lash ? 88 : 122,
    hipY = -LG,
    shY = -LG - TR,
    hr = kid ? 100 : 80,
    hy = shY - (kid ? 118 : 116),
    dark = (c: string) => mixc(c, '#2b2358', 0.24),
    st = {stroke: OUT, strokeWidth: 5.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    w = step === undefined ? 0 : Math.sin(step * Math.PI) * 60,
    see = face > 0.5;
  const legs = l.kind === 'trousers' || l.kind === 'shorts',
    hem = l.kind === 'dress' ? -LG * 0.44 : -LG * 0.5;
  const seat = LG - 46;
  const leg = (d: number) => {
    if (sit)
      return (
        <g key={d} transform={`translate(${d * 8} ${hipY + (d < 0 ? 8 : -8)})`}>
          <path d={`M-20 0L${LG * 0.86} 26`} stroke={OUT} strokeWidth={56} strokeLinecap="round" />
          <path d={`M-20 0L${LG * 0.86} 26`} stroke={l.skin} strokeWidth={45} strokeLinecap="round" />
          <path d={`M-20 0L${LG * 0.42} 12`} stroke={OUT} strokeWidth={98} strokeLinecap="butt" />
          <path d={`M-24 0L${LG * 0.42 - 5} 12`} stroke={l.low} strokeWidth={87} strokeLinecap="butt" />
          <path d={`M${LG * 0.82} 48Q${LG * 0.8} -46 ${LG * 0.92} -52Q${LG * 1.02} -52 ${LG * 0.99} 50Z`} fill={l.shoe} {...st} />
        </g>
      );
    const o = d * w,
      f = d * (kid ? 32 : 36) + o,
      h = d * (kid ? 30 : 34),
      q = kid ? 21 : l.lash ? 24 : 27,
      T0 = l.kind === 'trousers',
      kn = hipY + LG * 0.46,
      lift = step === undefined ? 0 : Math.max(0, Math.sin(step * Math.PI + (d > 0 ? 0 : Math.PI))) * 14;
    return (
      <g key={d} transform={`translate(0 ${-lift})`}>
        <path d={`M${f - 32} -46Q${f - 40} -8 ${f - 30} -5H${f + 62}Q${f + 74} -8 ${f + 62} -24Q${f + 40} -34 ${f + 26} -48Z`} fill={l.shoe} {...st} transform={turn < -0.2 && step !== undefined ? `translate(${2 * f} 0) scale(-1 1)` : undefined} />
        <path d={`M${f - 32} -11H${f + 66}`} stroke={mixc(l.shoe, '#ffffff', 0.6)} strokeWidth={7} strokeLinecap="round" />
        {!T0 && <path d={`M${h - q - 7} ${hipY}C${h - q - 8} ${kn - 40} ${mix(h, f, 0.6) - q - 5} ${kn} ${mix(h, f, 0.75) - q - 7} ${kn + LG * 0.18}Q${f - 18} -90 ${f - 17} -38H${f + 17}Q${f + 20} -90 ${mix(h, f, 0.75) + q + 3} ${kn + LG * 0.18}C${mix(h, f, 0.6) + q + 3} ${kn} ${h + q + 6} ${kn - 40} ${h + q + 7} ${hipY}Z`} fill={d < 0 ? l.skin : mixc(l.skin, '#5c2412', 0.16)} {...st} />}
        {kid && <path d={`M${f - 19} -100L${f - 18} -40H${f + 18}L${f + 20} -100Z`} fill="#ffffff" {...st} />}
        {T0 && <path d={`M${h - 54} ${hipY - 10}Q${h - 50} ${kn} ${f - 36} -36Q${f} -26 ${f + 36} -36Q${h + 46} ${kn} ${h + 50} ${hipY - 10}Z`} fill={d < 0 ? l.low : dark(l.low)} {...st} />}
        {T0 && <path d={`M${h + 4} ${hipY + 70}Q${h + 6} ${kn} ${f + 4} -60`} stroke={OUT} strokeWidth={3} opacity={0.3} fill="none" />}
        {l.kind === 'shorts' && <path d={`M${h - 50} ${hipY - 10}Q${h - 52} ${hipY + 60} ${mix(h, f, 0.4) - 50} ${kn - 10}Q${mix(h, f, 0.4)} ${kn + 4} ${mix(h, f, 0.4) + 50} ${kn - 10}Q${h + 52} ${hipY + 60} ${h + 50} ${hipY - 10}Z`} fill={d < 0 ? l.low : dark(l.low)} {...st} />}
      </g>
    );
  };
  const arm = (d: number, g: number, held?: any) => {
    const A = TR * 0.94,
      wd0 = kid ? 34 : l.lash ? 36 : 44,
      e = d * 16,
      path = `M0 6Q${e * 1.6} ${A * 0.5} ${e * 0.2} ${A}`,
      long = l.kind === 'trousers',
      sl = `M0 0Q${e * 1.1} ${A * (long ? 0.45 : 0.2)} ${long ? e * 0.7 : e * 0.8} ${A * (long ? 0.8 : 0.36)}`;
    return (
      <g transform={`translate(${d * (sw - 22)} ${shY + 40}) rotate(${g + sn(t, 3, seed + d * 0.2) * 1.4})`} fill="none" strokeLinecap="round">
        <ellipse cx={e * 0.1} cy={A + 16} rx={23} ry={30} fill={l.skin} {...st} />
        <path d={`M${e * 0.1 + 10} ${A + 6}q14 10 6 28`} stroke={OUT} strokeWidth={4} />
        <path d={path} stroke={OUT} strokeWidth={wd0 + 11} strokeLinecap="butt" />
        <path d={path} stroke={l.skin} strokeWidth={wd0} />
        <path d={sl} stroke={OUT} strokeWidth={wd0 + 31} strokeLinecap="butt" />
        <path d={`M0 0L0 -1`} stroke={OUT} strokeWidth={wd0 + 31} />
        <path d={sl} stroke={d > 0 ? dark(l.top) : l.top} strokeWidth={wd0 + 20} strokeLinecap="butt" strokeDasharray="none" />
        <path d={`M0 0L0 -1`} stroke={d > 0 ? dark(l.top) : l.top} strokeWidth={wd0 + 20} />
        <path d={sl} stroke={mixc(l.top, '#2b2358', 0.4)} strokeWidth={4} opacity={0.35} transform={`translate(${wd0 * 0.28} 6)`} />
        {held && <g transform={`translate(${e * 0.1} ${A + 22})`}>{held}</g>}
      </g>
    );
  };
  const hx = ww + (l.kind === 'trousers' || l.kind === 'shorts' ? 10 : 6);
  const torso = `M-32 ${shY - 20}C-60 ${shY - 4} ${-sw * 0.86} ${shY + 2} ${-sw} ${shY + 44}C${-sw + 6} ${shY + TR * 0.34} ${-ww - 4} ${shY + TR * 0.46} ${-ww} ${shY + TR * 0.64}Q${-hx - 6} ${hipY - 10} ${-hx} ${hipY + 26}Q0 ${hipY + 44} ${hx} ${hipY + 26}Q${hx + 6} ${hipY - 10} ${ww} ${shY + TR * 0.64}C${ww + 4} ${shY + TR * 0.46} ${sw - 6} ${shY + TR * 0.34} ${sw} ${shY + 44}C${sw * 0.86} ${shY + 2} 60 ${shY - 4} 32 ${shY - 20}Z`,
    fl = kid ? 62 : 84,
    skirt = `M${-ww + 2} ${shY + TR * 0.62}Q0 ${shY + TR * 0.7} ${ww - 2} ${shY + TR * 0.62}C${ww + 24} ${hipY + 30} ${ww + fl - 10} ${mix(hipY, hem, 0.6)} ${ww + fl} ${hem}q${-(ww + fl) / 4} 26 ${-(ww + fl) / 2} 8t${-(ww + fl) / 2} 8t${-(ww + fl) / 2} -2t${-(ww + fl) / 2} -14C${-ww - fl + 10} ${mix(hipY, hem, 0.6)} ${-ww - 24} ${hipY + 30} ${-ww + 2} ${shY + TR * 0.62}Z`;
  const cap = () => {
    // hair, drawn over the skull; from behind it covers everything
    const h = l.hair,
      top = `M${-hr - 10} ${hy + 16}Q${-hr - 22} ${hy - hr - 40} 0 ${hy - hr - 44}Q${hr + 22} ${hy - hr - 40} ${hr + 10} ${hy + 16}`;
    if (!see) return <path d={`${top}Q${hr + 6} ${hy + hr * (l.do === 'long' || l.do === 'bob' ? 1.35 : 0.72)} 0 ${hy + hr * (l.do === 'long' || l.do === 'bob' ? 1.4 : 0.86)}Q${-hr - 6} ${hy + hr * (l.do === 'long' || l.do === 'bob' ? 1.35 : 0.72)} ${-hr - 10} ${hy + 16}Z`} fill={h} {...st} />;
    if (l.do === 'short') return <path d={`M${-hr - 6} ${hy - 4}Q${-hr - 18} ${hy - hr - 40} 0 ${hy - hr - 42}Q${hr + 18} ${hy - hr - 40} ${hr + 6} ${hy - 4}L${hr - 10} ${hy - hr * 0.34}Q${hr - 14} ${hy - hr * 0.7} ${hr * 0.42} ${hy - hr * 0.74}Q${-hr * 0.2} ${hy - hr * 0.8} ${-hr * 0.5} ${hy - hr * 0.62}Q${-hr + 6} ${hy - hr * 0.5} ${-hr + 8} ${hy - hr * 0.3}Z`} fill={h} {...st} />;
    return <path d={`${top}Q${hr - 2} ${hy - hr * 0.5} ${turn * 14} ${hy - hr * 0.86}Q${-hr * 0.7} ${hy - hr * 0.72} ${-hr - 10} ${hy + 16}Z`} fill={h} {...st} />;
  };
  return (
    <g>
      {sh > 0 && <ellipse cx={x} cy={y - 4 * k} rx={190 * k * (kid ? 0.8 : 1)} ry={32 * k} fill="#27356e" opacity={sh} />}
      <g transform={`translate(${x} ${y + (sit ? seat * k : 0)}) rotate(${a + sn(t, 3.4, seed * 0.37) * 0.6}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.5, seed * 0.3) * 0.006)})`}>
        {leg(-1)}
        {leg(1)}
        {!front && arm(1, armR, hand)}
        {!front && arm(-1, armL)}
        {l.do === 'long' && see && <path d={`M${-hr - 14} ${hy - 20}Q${-hr - 40} ${hy + 130} ${-hr + 24} ${hy + 170}L${hr - 24} ${hy + 170}Q${hr + 40} ${hy + 130} ${hr + 14} ${hy - 20}Z`} fill={l.hair} {...st} />}
        <clipPath id={id + 't'}>
          <path d={torso} />
        </clipPath>
        <path d={`M-30 ${shY - 60}h60v60h-60Z`} fill={dark(l.skin)} {...st} />
        <path d={torso} fill={l.top} {...st} />
        <g clipPath={`url(#${id}t)`}>
          <path d={`M${sw * 0.3} ${shY - 30}Q${ww * 0.3} ${shY + TR * 0.5} ${ww * 0.5} ${hipY + 40}H400V${shY - 40}Z`} fill="#2b2358" opacity={0.16} />
          {l.dots && [...Array(14)].map((_, i) => <circle key={i} cx={(rnd(i + 40) - 0.5) * 240} cy={mix(shY, hipY, rnd(i * 3 + 40))} r={11} fill={l.dots} />)}
          {!see && <path d={`M-46 ${shY + 6}Q0 ${shY + 34} 46 ${shY + 6}`} stroke={OUT} strokeWidth={4} opacity={0.4} fill="none" />}
          {!see && <path d={`M-70 ${shY + TR * 0.36}q16 40 6 90M66 ${shY + TR * 0.34}q-12 44 -2 96`} stroke={OUT} strokeWidth={4} opacity={0.22} fill="none" strokeLinecap="round" />}
          {see && <path d={`M-34 ${shY - 18}Q0 ${shY + 40} 34 ${shY - 18}`} fill={dark(l.skin)} stroke={OUT} strokeWidth={5} />}
        </g>
        {(l.kind === 'dress' || l.kind === 'skirt') && (
          <g>
            <clipPath id={id + 's'}>
              <path d={skirt} />
            </clipPath>
            <path d={skirt} fill={l.low} {...st} />
            <g clipPath={`url(#${id}s)`}>
              <path d={`M${ww * 0.35} ${shY}L${ww * 0.7} ${hem + 40}H400V${shY}Z`} fill="#2b2358" opacity={0.14} />
              {[-0.7, -0.25, 0.2, 0.62].map((q) => (
                <path key={q} d={`M${q * ww * 0.9} ${hipY + 20}Q${q * ww * 1.2} ${hipY + 90} ${q * ww * 1.9} ${hem + 20}`} stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.35} />
              ))}
              {l.dots && [...Array(26)].map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 400} cy={mix(hipY - 150, hem + 20, rnd(i * 3))} r={11} fill={l.dots} />)}
            </g>
          </g>
        )}
        {kid && l.kind === 'skirt' && <path d={`M${-ww + 14} ${shY + TR * 0.62}L${-ww + 22} ${shY - 4}M${ww - 14} ${shY + TR * 0.62}L${ww - 22} ${shY - 4}`} stroke={l.low} strokeWidth={24} />}
        {!kid && l.do === 'bun' && !see && <circle cy={hy + 22} r={46} fill={mixc(l.hair, '#ffffff', 0.06)} {...st} />}
        {l.do === 'bob' && see && <path d={`M${-hr - 14} ${hy - 20}Q${-hr - 34} ${hy + 70} ${-hr + 20} ${hy + 98}H${hr - 20}Q${hr + 34} ${hy + 70} ${hr + 14} ${hy - 20}Z`} fill={l.hair} {...st} />}
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * (hr - 2) - turn * 12} cy={hy + 12} rx={16} ry={22} fill={l.skin} {...st} />
        ))}
        <path d={`M${-hr + 4} ${hy - 20}Q${-hr} ${hy + hr * 1.06} 0 ${hy + hr * 1.12}Q${hr} ${hy + hr * 1.06} ${hr - 4} ${hy - 20}Q${hr - 10} ${hy - hr} 0 ${hy - hr}Q${-hr + 10} ${hy - hr} ${-hr + 4} ${hy - 20}Z`} fill={l.skin} {...st} />
        {see && <Mug t={t} f={{c: [turn * 16, hy + (kid ? 14 : 4)], g: kid ? 34 : 29, turn, skin: l.skin, brow: l.hair, lash: l.lash, k: kid ? 1.06 : 1}} mood={mood} lx={flip ? -lx : lx} ly={ly} talk={talk} seed={seed} />}
        {cap()}
        {!l.hat && l.do !== 'curls' && <path d={`M${-hr * 0.62} ${hy - hr * 0.9}Q${-hr * 0.1} ${hy - hr * 1.34} ${hr * 0.5} ${hy - hr * 1.02}`} stroke={mixc(l.hair, '#8fb0ff', 0.45)} strokeWidth={9} strokeLinecap="round" fill="none" />}
        {l.do === 'curls' && [-3, -2, -1, 0, 1, 2, 3].map((q) => <circle key={q} cx={q * hr * 0.33} cy={hy - hr * (1.02 - Math.abs(q) * 0.11)} r={hr * 0.33} fill={l.hair} {...st} />)}
        {l.do === 'curls' && <ellipse cy={hy - hr * 0.74} rx={hr * 0.9} ry={hr * 0.36} fill={l.hair} />}
        {l.do === 'plaits' && [-1, 1].map((d) => <path key={d} d={`M${d * (hr + 2)} ${hy + 14}q${d * 30} 40 ${d * 10} 110`} stroke={l.hair} strokeWidth={30} fill="none" strokeLinecap="round" />)}
        {l.do === 'bun' && see && <circle cx={-turn * 40} cy={hy - hr - 58} r={38} fill={l.hair} {...st} />}
        {l.hat && (
          <g>
            <ellipse cy={hy - hr * 0.62} rx={hr * (l.lash ? 2.1 : 1.7)} ry={l.lash ? 40 : 28} fill={l.hat} {...st} />
            <path d={`M${-hr * 0.92} ${hy - hr * 0.7}Q${-hr * 0.9} ${hy - hr * 1.75} 0 ${hy - hr * 1.72}Q${hr * 0.9} ${hy - hr * 1.75} ${hr * 0.92} ${hy - hr * 0.7}Q0 ${hy - hr * 0.44} ${-hr * 0.92} ${hy - hr * 0.7}Z`} fill={mixc(l.hat, '#ffffff', 0.2)} {...st} />
            <path d={`M${-hr * 0.92} ${hy - hr * 0.78}Q0 ${hy - hr * 0.5} ${hr * 0.92} ${hy - hr * 0.78}`} stroke={l.band} strokeWidth={22} fill="none" />
          </g>
        )}
        {front && arm(1, armR, hand)}
        {front && arm(-1, armL)}
      </g>
    </g>
  );
};

/* ---------- the queue: always these nine, in this order, facing right ---------- */
export const QX = 110,
  QGAP = 186,
  QY = 1004,
  QGH = 545,
  CAKE = 1905;
export const qx = (i: number) => QX + i * QGAP;
export const Queue: React.FC<{t: number; dx?: (i: number) => number; hop?: (i: number) => number; mood?: (i: number) => Feel; lx?: (i: number) => number; face?: (i: number) => number; lift?: number; liftK?: number; nod?: number; print?: boolean; lean?: number; from?: number; to?: number; y?: number; gh?: number}> = ({t, dx = () => 0, hop = () => 0, mood = () => 'calm' as Feel, lx = () => 0.6, face = () => 0, lift = 0, liftK = 1, nod = 0, print, lean = 0, from = 0, to = 9, y = QY, gh = QGH}) => {
  const ids: Id[] = ['uncle', 'aunt', 'empty', 'bite'];
  return (
    <g>
      {[...Array(9)].map((_, i) => {
        if (i < from || i >= to) return null;
        const x = qx(i) + dx(i),
          Y = y - hop(i);
        return (
          <g key={i}>
            {i < 4 ? (
              <Who t={t} id={ids[i]} x={x} y={Y} gh={gh} flip={i === 2} mood={mood(i)} lx={lx(i)} seed={i * 1.7} lift={i === 0 ? lift : 0} liftK={liftK} a={i === 0 ? nod * 3 + lean : 0}>
                {i === 0 && print && <Smudge x={150} y={262} s={0.55} />}
              </Who>
            ) : (
              <Toon t={t} l={GUESTS[i - 4]} x={x} y={Y} gh={gh} face={face(i)} mood={mood(i)} lx={lx(i)} seed={i * 1.3} turn={face(i) > 0.5 ? -0.5 : 0} />
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ---------- props ---------- */
export const Smudge: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; r?: number}> = ({x, y, s = 1, c = C.cobalt, o = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={c} opacity={o}>
    <path d="M-34 -8Q-30 -34 -6 -28Q14 -44 26 -20Q48 -14 34 8Q36 30 10 24Q-10 40 -22 20Q-46 16 -34 -8Z" />
    <circle cx={50} cy={-26} r={7} />
    <circle cx={-46} cy={30} r={6} />
    <circle cx={30} cy={42} r={5} />
    <path d="M-20 -12Q-8 -22 6 -16" stroke="#8fb4ff" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);
/** one stroke of paint along a path, drawn from 0 to 1 */
export const Swipe: React.FC<{d: string; c: string; w?: number; p: number; seed?: number; o?: number}> = ({d, c, w = 60, p, seed = 0, o = 1}) =>
  p <= 0 ? null : (
    <g fill="none" opacity={o} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} pathLength={1} stroke={c} strokeWidth={w} strokeDasharray={`${cl(p)} 3`} />
      {[-0.36, -0.2, -0.03, 0.16, 0.33].map((q, i) => (
        <path key={i} d={d} pathLength={1} stroke={i % 2 ? mixc(c, '#ffffff', 0.38) : mixc(c, '#2a1748', 0.16)} strokeWidth={w * (0.05 + 0.05 * rnd(i + seed))} strokeDasharray={`${cl(p * (0.8 + 0.2 * rnd(i * 3 + seed)))} 3`} transform={`translate(${q * w * 0.25} ${q * w})`} opacity={0.75} />
      ))}
    </g>
  );
/** a paintbrush; the tip is at x, y and the handle points along r (0 = up) */
export const Brush: React.FC<{x: number; y: number; r?: number; s?: number; c: string}> = ({x, y, r = 0, s = 1, c}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={C.ink} strokeWidth={4} strokeLinejoin="round">
    <path d="M-10 -96L-15 -250Q0 -276 15 -250L10 -96Z" fill="#c98645" />
    <path d="M-3 -100L-6 -246" stroke="#f0bd80" strokeWidth={5} />
    <rect x={-16} y={-104} width={32} height={40} fill="#d9dde6" />
    <path d="M-10 -92H12M-10 -78H12" stroke="#8c93a5" strokeWidth={4} />
    <path d="M-17 -64Q-26 -30 0 0Q26 -30 17 -64Z" fill="#f2dfb8" />
    <path d="M-21 -40Q-18 -14 0 0Q18 -14 21 -40Q8 -30 0 -38Q-10 -28 -21 -40Z" fill={c} />
  </g>
);
/** the mango cake: `n` of its 8 slices are left */
export const Cake: React.FC<{t: number; x: number; y: number; r?: number; n: number; bend?: number; lit?: boolean}> = ({t, x, y, r = 130, n, bend = 0, lit = true}) => {
  const f = 0.36,
    h = r * 0.62,
    pt = (g: number, q = 1): [number, number] => [Math.cos(g) * r * q, Math.sin(g) * r * f * q],
    a0 = Math.PI * 0.86;
  const slices = [...Array(Math.max(0, Math.min(8, Math.round(n))))].map((_, i) => {
    const g1 = a0 + (i * Math.PI) / 4,
      g2 = g1 + Math.PI / 4;
    return {i, g1, g2, m: (g1 + g2) / 2};
  });
  slices.sort((a, b) => Math.sin(a.m) - Math.sin(b.m));
  const side = (g: number) => {
    const [px, py] = pt(g);
    return (
      <g>
        <path d={`M0 0L${px} ${py}v${h}L0 ${h}Z`} fill="#fff0c2" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
        <path d={`M0 ${h * 0.33}L${px} ${py + h * 0.33}M0 ${h * 0.68}L${px} ${py + h * 0.68}`} stroke="#f59a2d" strokeWidth={h * 0.13} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-${r * 0.16} ${h + 6}L-${r * 0.36} ${h + r * 0.52}H${r * 0.36}L${r * 0.16} ${h + 6}Z`} fill="#ffffff" stroke={C.ink} strokeWidth={3.4} />
      <ellipse cy={h + 5} rx={r * 1.28} ry={r * 0.44} fill="#dfe8f6" stroke={C.ink} strokeWidth={3.4} />
      <ellipse cy={h - 1} rx={r * 1.2} ry={r * 0.4} fill="#ffffff" />
      {slices.map(({i, g1, g2, m}) => {
        const [ax, ay] = pt(g1),
          [bx, by] = pt(g2),
          [mx, my] = pt(m, 0.68),
          front = Math.sin(m) > -0.2;
        return (
          <g key={i}>
            {Math.cos(g1) < 0 && side(g1)}
            {Math.cos(g2) > 0 && side(g2)}
            {front && <path d={`M${ax} ${ay}A${r} ${r * f} 0 0 1 ${bx} ${by}v${h}A${r} ${r * f} 0 0 0 ${ax} ${ay + h}Z`} fill={Math.cos(m) > 0 ? '#f29f1f' : '#ffc23a'} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />}
            <path d={`M0 0L${ax} ${ay}A${r} ${r * f} 0 0 1 ${bx} ${by}Z`} fill="#ffd65a" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
            {front && <path d={`M${ax} ${ay + 3}Q${(ax + bx) / 2 + (mx - (ax + bx) / 2) * -0.3} ${(ay + by) / 2 + h * 0.52} ${bx} ${by + 3}`} fill="#fff6dc" opacity={0.95} />}
            <ellipse cx={mx} cy={my - 7} rx={r * 0.13} ry={r * 0.085} fill="#ff8f1f" stroke={C.ink} strokeWidth={2.6} />
            <ellipse cx={mx - 3} cy={my - 10} rx={r * 0.05} ry={r * 0.025} fill="#ffd9a0" />
            {lit && (
              <g transform={`translate(${mx + r * 0.1} ${my - 8})`}>
                <rect x={-4} y={-r * 0.34} width={8} height={r * 0.34} fill={i % 2 ? '#7fc4f4' : '#f58c74'} stroke={C.ink} strokeWidth={2} />
                <g transform={`translate(0 ${-r * 0.36}) rotate(${bend * 70 + sn(t, 0.7, i * 0.3) * 5})`}>
                  <path d={`M0 0Q-9 ${-r * 0.1} 0 ${-r * 0.22}Q9 ${-r * 0.1} 0 0Z`} fill="#ffb62e" stroke="#e5641e" strokeWidth={2} />
                </g>
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};
/** the cake on its table; y = the floor */
export const CakeTable: React.FC<{t: number; x: number; y: number; n: number; s?: number; bend?: number}> = ({t, x, y, n, s = 1, bend}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={-2} rx={190} ry={24} fill="#27356e" opacity={0.24} />
    <path d="M-176 -236Q-190 -90 -168 -8Q-120 14 -84 -6Q-40 16 0 -2Q44 16 84 -6Q124 14 168 -8Q190 -90 176 -236Z" fill="#fffdf6" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-120 -220Q-134 -100 -110 -14M-36 -204Q-44 -90 -30 -8M52 -204Q60 -90 44 -8M130 -220Q146 -100 124 -14" stroke="#c9cde6" strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M96 -210Q120 -90 100 -4Q130 8 168 -8Q190 -90 176 -236Z" fill="#8d96cf" opacity={0.26} />
    <ellipse cy={-240} rx={178} ry={46} fill="#ffffff" stroke={C.ink} strokeWidth={4} />
    <path d="M-176 -230Q-120 -170 -60 -196Q0 -160 60 -196Q120 -170 176 -230" stroke={C.coral} strokeWidth={9} fill="none" />
    <Cake t={t} x={0} y={-388} r={108} n={n} bend={bend} />
  </g>
);
export const Plate: React.FC<{x: number; y: number; r?: number; f?: number; bite?: number; crumbs?: boolean; shine?: number; cakeBite?: boolean}> = ({x, y, r = 120, f = 0.3, bite = 0, crumbs, shine = 0, cakeBite}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy={r * 0.1} rx={r * 0.98} ry={r * f * 1.02} fill="#aab6d8" stroke={C.ink} strokeWidth={r * 0.03} />
    <ellipse rx={r} ry={r * f} fill="#ffffff" stroke={C.ink} strokeWidth={r * 0.03} />
    <ellipse rx={r * 0.86} ry={r * f * 0.86} fill="none" stroke={C.cobalt} strokeWidth={r * 0.035} opacity={0.75} />
    <ellipse cy={r * f * 0.03} rx={r * 0.62} ry={r * f * 0.62} fill="#eef3fc" />
    <path d={`M${-r * 0.5} ${-r * f * 0.1}Q${-r * 0.4} ${-r * f * 0.46} 0 ${-r * f * 0.5}`} stroke="#ffffff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" />
    {bite > 0 && (
      <g transform={`translate(${r * 0.1} ${r * f * 0.02}) scale(${(bite * r) / 120})`}>
        {cakeBite ? (
          <g stroke={C.ink} strokeWidth={3} strokeLinejoin="round">
            <path d="M-24 -4L6 6L26 -8V-34L-4 -44L-24 -30Z" fill="#fff0c2" />
            <path d="M-24 -30L-4 -44L26 -34L6 -20Z" fill="#ffd65a" />
            <path d="M-24 -16L6 -6L26 -21" stroke="#f59a2d" strokeWidth={6} fill="none" />
          </g>
        ) : (
          <g>
            <ellipse cy={4} rx={30} ry={9} fill="#c9d2e8" />
            <path d="M-27 2Q-31 -21 -7 -25Q23 -29 28 -4Q28 8 0 9Q-24 9 -27 2Z" fill="#fff3d3" stroke={C.ink} strokeWidth={3} />
            <path d="M-17 -17Q3 -33 22 -14Q12 -4 -4 -8Q-14 -8 -17 -17Z" fill="#f59a2d" stroke={C.ink} strokeWidth={2.6} />
            <circle cx={2} cy={-17} r={4} fill="#f0614f" />
          </g>
        )}
      </g>
    )}
    {crumbs && [0, 1, 2].map((i) => <circle key={i} cx={(i - 1) * r * 0.2} cy={r * f * (0.1 + 0.16 * i)} r={r * 0.02} fill="#f0b24a" />)}
    {shine > 0 && <Spark x={-r * 0.42} y={-r * f * 0.35} r={r * 0.34 * shine} c="#fff" />}
    {shine > 0 && <Spark x={r * 0.5} y={-r * f * 0.1} r={r * 0.2 * shine} c="#ffe48a" />}
  </g>
);
/** the clock: h is the time in hours, 12.97 = two minutes to one */
export const Clock: React.FC<{x: number; y: number; r?: number; h: number; one?: number; t?: number}> = ({x, y, r = 110, h, one = 0, t = 0}) => {
  const hand = (deg: number, l: number, w: number, c: string) => <path d={`M0 ${r * 0.12}L0 ${-l}`} transform={`rotate(${deg})`} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cy={r * 0.07} r={r * 1.13} fill="#27356e" opacity={0.2} />
      <circle r={r * 1.12} fill={C.gold} stroke={C.ink} strokeWidth={r * 0.045} />
      <path d={`M${-r * 0.92} ${-r * 0.5}A${r * 1.04} ${r * 1.04} 0 0 1 ${r * 0.1} ${-r * 1.04}`} stroke="#ffe39a" strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />
      <circle r={r * 0.95} fill="#fffdf4" stroke={C.ink} strokeWidth={r * 0.03} />
      {one > 0 && <path d={`M0 0L0 ${-r * 0.9}A${r * 0.9} ${r * 0.9} 0 0 1 ${r * 0.45} ${-r * 0.78}Z`} fill={C.coral} opacity={0.35 * one * (0.75 + 0.25 * sn(t, 0.8))} />}
      {[...Array(12)].map((_, i) => (
        <text key={i} x={Math.sin((i * Math.PI) / 6) * r * 0.74} y={-Math.cos((i * Math.PI) / 6) * r * 0.74 + r * 0.08} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={800} fontSize={r * (i === 1 && one > 0 ? 0.3 : 0.21)} fill={i === 1 && one > 0 ? C.coral : C.navy}>
          {i || 12}
        </text>
      ))}
      {hand((h % 12) * 30, r * 0.46, r * 0.1, C.navy)}
      {hand((h % 1) * 360, r * 0.68, r * 0.065, C.cobalt)}
      <circle r={r * 0.08} fill={C.coral} stroke={C.ink} strokeWidth={r * 0.02} />
    </g>
  );
};
/** the dog, who queues better than anybody */
export const Dog: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; up?: number; mood?: Feel; wag?: number}> = ({t, x, y, s = 1, flip, up = 0, mood = 'calm', wag = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={0} rx={62} ry={10} fill="#27356e" opacity={0.22} stroke="none" />
    <path d={`M-44 -20Q-82 ${-30 + sn(t, 0.5) * 16 * wag} -76 ${-62 + sn(t, 0.5) * 20 * wag}`} stroke={C.ink} strokeWidth={20} fill="none" />
    <path d={`M-44 -20Q-82 ${-30 + sn(t, 0.5) * 16 * wag} -76 ${-62 + sn(t, 0.5) * 20 * wag}`} stroke="#fff3dc" strokeWidth={12} fill="none" />
    <path d={`M-50 0Q-62 -56 -18 -78L24 -${84 + up}Q46 -50 40 0Z`} fill="#fff3dc" />
    <path d="M-50 0Q-60 -44 -26 -48Q0 -40 -6 0Z" fill="#c98a4e" />
    <path d="M12 0V-34M34 0V-40" fill="none" />
    <path d="M6 0h22v-9h-22ZM30 0h20v-9h-20Z" fill="#fff3dc" />
    <g transform={`translate(20 ${-104 - up}) rotate(${sn(t, 2.7) * 4})`}>
      <path d="M-34 -10Q-34 -44 4 -44Q40 -42 42 -12Q58 -6 54 10Q44 24 16 22Q-30 26 -34 -10Z" fill="#fff3dc" />
      <path d="M-34 -12Q-34 -44 0 -44Q6 -20 -10 -4Q-26 8 -34 -12Z" fill="#c98a4e" />
      <path d="M-26 -34Q-56 -40 -50 4Q-40 20 -26 -4Z" fill="#8f5a30" />
      <circle cx={12} cy={-14} r={5.4} fill={C.ink} stroke="none" transform={blink(t, 2.4) > 0.6 ? 'translate(0 -12) scale(1 .15)' : undefined} />
      <circle cx={14} cy={-16} r={1.8} fill="#fff" stroke="none" />
      <ellipse cx={51} cy={-3} rx={8} ry={6.4} fill={C.ink} stroke="none" />
      <path d={mood === 'shock' ? 'M34 12q6 8 12 0' : 'M22 8Q34 18 46 8'} fill="none" strokeWidth={3.4} />
    </g>
    <path d={`M-14 ${-80 - up * 0.8}Q10 ${-66 - up * 0.8} 34 ${-82 - up}`} stroke={C.coral} strokeWidth={9} fill="none" />
  </g>
);
/** a gold frame. x, y = its middle. cur = how far the curtain is open. who = the man is in it; without him there is a hole in the paint. */
export const Frame: React.FC<{t: number; x: number; y: number; w?: number; h?: number; cur: number; who?: number; r?: number; mood?: Feel; lx?: number; ly?: number; hang?: any; back?: number; plate?: boolean}> = ({t, x, y, w = 400, h = 580, cur, who = 1, r = 0, mood = 'calm', lx, ly, hang, back: stepBack = 0, plate}) => {
  const id = useU(),
    gh = h * 0.97,
    fy = h / 2 - 16 - stepBack * 16,
    k = gh / RULER,
    ax = plate ? -28 : 0, // room for the plate at the edge of the picture
    P = (dx: number) => <Pic id="portrait_sh" x={-CAST.portrait.fx * k + dx} y={fy - 1333 * k} w={719 * k} />;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r} 0 ${-h / 2 - 60})`}>
      <path d={`M${-w * 0.32} ${-h / 2 - 20}L0 ${-h / 2 - 92}L${w * 0.32} ${-h / 2 - 20}`} stroke="#a9802c" strokeWidth={5} fill="none" />
      <circle cy={-h / 2 - 92} r={9} fill={C.gold} stroke={C.ink} strokeWidth={3} />
      <rect x={-w / 2 - 22} y={-h / 2 - 14} width={w + 66} height={h + 62} fill="#27356e" opacity={0.16} />
      <clipPath id={id + 'c'}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} />
      </clipPath>
      <mask id={id + 'm'} maskUnits="userSpaceOnUse" x={-w} y={-h} width={2 * w} height={2 * h}>
        <rect x={-w} y={-h} width={2 * w} height={2 * h} fill="#fff" />
        <g style={{filter: 'brightness(0)'}}>{P(ax)}</g>
      </mask>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fffaf0" />
        {[...Array(12)].map((_, i) => (
          <path key={i} d={`M${-w / 2} ${-h / 2 + i * 52}H${w / 2}`} stroke="#e6dcc4" strokeWidth={2} />
        ))}
        <g mask={who < 0.5 ? `url(#${id}m)` : undefined}>
          <Pic id="canvas" x={-h * 1.05} y={-h * 0.56} w={h * 2} />
        </g>
        {who >= 0.5 && (
          <Who t={t} id="portrait" x={ax} y={fy} gh={gh * (1 - stepBack * 0.09)} mood={mood} lx={lx} ly={ly} live={0.4} sh={0.2}>
            {plate && (
              <g>
                <Plate x={640} y={348} r={92} f={0.3} bite={1.25} cakeBite />
                <g fill="#ffd65a" stroke={C.ink} strokeWidth={3}>
                  <path d="M276 262l20 -7l9 15l-15 10Z" />
                  <path d="M300 300l13 -3l3 11l-12 3Z" />
                </g>
              </g>
            )}
          </Who>
        )}
        {hang}
      </g>
      <g fill="none" strokeLinejoin="round">
        <rect x={-w / 2 - 17} y={-h / 2 - 17} width={w + 34} height={h + 34} stroke={C.ink} strokeWidth={48} />
        <rect x={-w / 2 - 17} y={-h / 2 - 17} width={w + 34} height={h + 34} stroke={C.gold} strokeWidth={40} />
        <rect x={-w / 2 - 25} y={-h / 2 - 25} width={w + 50} height={h + 50} stroke="#ffdf86" strokeWidth={8} />
        <rect x={-w / 2 - 6} y={-h / 2 - 6} width={w + 12} height={h + 12} stroke="#a86f13" strokeWidth={7} />
      </g>
      {[-1, 1].map((a) => [-1, 1].map((b) => <g key={a + '' + b} transform={`translate(${a * (w / 2 + 17)} ${b * (h / 2 + 17)})`}><circle r={30} fill={C.gold} stroke={C.ink} strokeWidth={4} /><circle r={15} fill="#ffe39a" stroke="#a86f13" strokeWidth={4} /></g>))}
      {cur < 1.01 && (
        <g>
          {[-1, 1].map((d) => {
            const W = mix(w / 2 + 40, 74, cur);
            return (
              <g key={d} transform={`translate(${d * (w / 2 + 42)} 0) scale(${-d} 1)`}>
                <path d={`M0 ${-h / 2 - 50}H${W}Q${W - 8 + sn(t, 2.4) * 5} 0 ${W + sn(t, 3) * 5} ${h / 2 + 44}H0Z`} fill={C.coral} stroke={C.ink} strokeWidth={4} />
                {[0.2, 0.45, 0.7, 0.92].map((q) => (
                  <path key={q} d={`M${W * q} ${-h / 2 - 46}Q${W * q - 8} 0 ${W * q + sn(t, 3, q) * 5} ${h / 2 + 40}`} stroke={q > 0.6 ? '#ff9683' : '#c8402f'} strokeWidth={W * 0.06} fill="none" opacity={0.8} />
                ))}
              </g>
            );
          })}
          <rect x={-w / 2 - 74} y={-h / 2 - 66} width={w + 148} height={22} rx={11} fill={C.gold} stroke={C.ink} strokeWidth={4} />
          {[-1, 1].map((d) => (
            <circle key={d} cx={d * (w / 2 + 78)} cy={-h / 2 - 55} r={18} fill="#ffdf86" stroke={C.ink} strokeWidth={4} />
          ))}
        </g>
      )}
    </g>
  );
};
/** his list: a strip of paper that gets longer. d = the path it follows; p = how much of it is out */
export const Paper: React.FC<{x: number; y: number; w?: number; h: number; rules?: number; t: number; from?: number; r?: number}> = ({x, y, w = 190, h, rules = 60, t, from = 1, r = 0}) =>
  h < 8 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path d={`M${-w / 2} 0H${w / 2}Q${w / 2 + 12 + sn(t, 2.2) * 6} ${h / 2} ${w / 2} ${h}H${-w / 2}Q${-w / 2 + 12 + sn(t, 2.2) * 6} ${h / 2} ${-w / 2} 0Z`} fill={C.paper} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      {[...Array(Math.max(0, Math.min(rules, Math.floor((h - 16) / 34))))].map((_, i) => (
        <g key={i} transform={`translate(${-w / 2 + 16 + Math.sin(((i * 34) / h) * Math.PI) * 6} ${34 + i * 34})`}>
          <Txt x={14} y={7} s={20} c={C.cobalt}>
            {from + i}
          </Txt>
          <path d={`M36 0q6 -8 12 0t12 0t12 0${i % 3 ? 't12 0t12 0' : 't12 0'}${i % 2 && w > 160 ? 't12 0' : ''}`} stroke={C.navy} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d={`M${-w / 2 - 6} ${h - 4}Q0 ${h + 24} ${w / 2 + 6} ${h - 4}Q0 ${h + 6} ${-w / 2 - 6} ${h - 4}Z`} fill="#eadfc4" stroke={C.ink} strokeWidth={4} />
    </g>
  );
/** the measuring ruler that his list turns into */
export const Ruler: React.FC<{x: number; y: number; l?: number; w?: number; r?: number; c?: string; n?: number; kind?: 'line' | 'brow' | 'dot' | 'wave' | 'star'}> = ({x, y, l = 520, w = 66, r = 0, c = '#f3c873', n = 12, kind = 'line'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={C.ink} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-w / 2} y={-l} width={w} height={l} rx={6} fill={c} strokeWidth={4} />
    <rect x={w * 0.24} y={-l + 6} width={w * 0.18} height={l - 12} fill="#5b3a12" opacity={0.16} stroke="none" />
    {[...Array(n)].map((_, i) => {
      const Y = -l + ((i + 0.7) * l) / n;
      if (kind === 'brow') return <path key={i} d={`M${-w * 0.3} ${Y + 5}Q0 ${Y - 12} ${w * 0.3} ${Y + 5}`} strokeWidth={8} fill="none" />;
      if (kind === 'dot') return <circle key={i} cy={Y} r={i % 3 ? 5 : 10} fill={C.ink} stroke="none" />;
      if (kind === 'wave') return <path key={i} d={`M${-w * 0.34} ${Y}q6 -8 12 0t12 0`} strokeWidth={4} fill="none" />;
      if (kind === 'star') return (
        <g key={i} stroke="none">
          <Spark x={0} y={Y} r={i % 2 ? 12 : 19} c={C.ink} />
        </g>
      );
      return <path key={i} d={`M${-w / 2} ${Y}h${i % 2 ? w * 0.28 : w * 0.5}`} strokeWidth={4} />;
    })}
  </g>
);
export const HighChair: React.FC<{part: 'back' | 'front'}> = ({part}) =>
  // drawn in Kabir's own picture pixels: he sits at (264, 590)
  part === 'back' ? (
    <g stroke={C.ink} strokeWidth={6} strokeLinejoin="round">
      <path d="M120 240Q264 170 408 240L420 640H108Z" fill="#8fd0f5" />
      <path d="M150 262Q264 210 378 262L386 600H142Z" fill="#c6e8fb" stroke="none" />
      <path d="M70 640H458L520 1180H470L430 760H98L58 1180H8Z" fill="#ffffff" />
    </g>
  ) : (
    <g stroke={C.ink} strokeWidth={6} strokeLinejoin="round">
      <path d="M176 262L236 470M352 262L292 470" stroke="#3a56a8" strokeWidth={20} fill="none" />
      <rect x={236} y={446} width={56} height={44} rx={8} fill={C.gold} />
      <path d="M20 500Q264 470 508 500L528 560Q264 600 0 560Z" fill="#ffffff" />
      <path d="M0 560Q264 600 528 560V590Q264 632 0 590Z" fill="#cfe3f5" />
    </g>
  );
/** the big eyebrow */
export const Brow: React.FC<{t: number; x: number; y: number; s?: number; r?: number}> = ({t, x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + sn(t, 1.9) * 1.2}) scale(${s})`}>
    <path d="M-160 44Q-70 -58 60 -48Q144 -40 172 26Q86 4 10 14Q-80 26 -160 44Z" fill="#2c211e" stroke="#171010" strokeWidth={6} strokeLinejoin="round" />
    {[...Array(15)].map((_, i) => {
      const q = i / 14,
        X = mix(-126, 146, q),
        Y = 26 - Math.sin(q * Math.PI * 0.92 + 0.2) * 56;
      return <path key={i} d={`M${X} ${Y + 22}q${18 + q * 14} ${-26 + q * 10} ${30 + q * 12} ${-26 + q * 22}`} stroke={i % 3 ? '#4b3a35' : '#71605a'} strokeWidth={5} fill="none" strokeLinecap="round" />;
    })}
  </g>
);

/* ---------- places ---------- */
/** the painting behind the queue, placed so that the painted floor always lies under the feet */
const grounded = (v: View, d: number): View => {
  const feet = (QY - v.cy) * v.z,
    z = Math.max(1.02, 1 + (v.z - 1) * d, (540 - feet) / 143);
  return {z, cx: 960 + (v.cx - 960) * d, cy: 985 - feet / z, r: v.r};
};
export const Terrace: React.FC<{t: number; v: View; n?: number; children?: any; table?: boolean; d?: number; bend?: number}> = ({t, v, n = 8, children, table = true, d = 0.42, bend}) => (
  <g>
    <Place id="terrace" v={grounded(v, d)} d={1} />
    <Petals t={t} />
    <Layer v={v}>
      {table && <CakeTable t={t} x={CAKE} y={QY + 6} n={n} bend={bend} />}
      {children}
    </Layer>
  </g>
);
export const Petals: React.FC<{t: number; n?: number; seed?: number}> = ({t, n = 14, seed = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const s = 0.6 + rnd(i + seed),
        x = (((rnd(i * 3 + seed) * 2200 + t * 46 * s) % 2200) + 2200) % 2200,
        y = (((rnd(i * 7 + seed) * 1200 + t * 58 * s) % 1200) + 1200) % 1200;
      return <ellipse key={i} cx={x - 140} cy={y - 60 + sn(t, 3, rnd(i)) * 18} rx={11 * s} ry={6.5 * s} fill={i % 3 ? '#f27ba0' : '#b98be8'} opacity={0.85} transform={`rotate(${sn(t, 2.3, rnd(i)) * 60 + i * 40} ${x - 140} ${y - 60})`} />;
    })}
  </g>
);
/** the pavement seen from above, and what stands on it */
export const Above: React.FC<{t: number; v: View; children: any}> = ({t, v, children}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill="#f3e3c8" />
    <Layer v={v}>
      {[...Array(9)].map((_, r) =>
        [...Array(14)].map((_, c) => {
          const x = -600 + c * 250 + (r % 2) * 125,
            y = -360 + r * 220,
            q = rnd(r * 31 + c);
          return (
            <g key={r + '-' + c}>
              <rect x={x + 4} y={y + 4} width={242} height={212} rx={10} fill={mixc('#fdf1da', '#ecd3b0', q)} stroke="#d6b98f" strokeWidth={5} />
              <path d={`M${x + 24} ${y + 24}h${60 + 90 * q}`} stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
              {q > 0.6 && <path d={`M${x + 60 + 100 * q} ${y + 120}l30 26l22 -8`} stroke="#d9bd95" strokeWidth={4} fill="none" />}
            </g>
          );
        }),
      )}
      {/* the shade of the bougainvillea, and its petals on the stone */}
      {[...Array(22)].map((_, i) => (
        <ellipse key={i} cx={-200 + rnd(i * 5) * 1100 + sn(t, 6, rnd(i)) * 12} cy={-160 + rnd(i * 9) * 330} rx={70 + 60 * rnd(i)} ry={34 + 30 * rnd(i * 2)} fill="#8f8ad0" opacity={0.16} />
      ))}
      {[...Array(34)].map((_, i) => (
        <ellipse key={i} cx={-300 + rnd(i * 11) * 2600} cy={-80 + rnd(i * 17) * 1240} rx={13} ry={8} fill={['#f27ba0', '#b98be8', '#f58c74'][i % 3]} transform={`rotate(${i * 47} ${-300 + rnd(i * 11) * 2600} ${-80 + rnd(i * 17) * 1240})`} />
      ))}
      {children}
    </Layer>
  </g>
);
const TOPS = [
  {b: '#f3e3bd', h: '#2c2422', s: 1.12},
  {b: '#ee6a5a', h: '#1f1613', s: 0.98, bun: 1},
  {b: '#9aa3b2', h: '#dfe1e4', s: 1.02},
  {b: '#7d4a86', h: '#cfd0d3', s: 0.96},
  {b: '#b79aec', h: '#241a1c', s: 0.96, bun: 1},
  {b: '#8fcdf5', h: '#f6e2b0', s: 1.05, hat: '#2f5fd0'},
  {b: '#fffaf0', h: '#ffd15c', s: 1, hat: '#f0614f'},
  {b: '#f58a5c', h: '#1f1817', s: 0.84},
  {b: '#3b5a9c', h: '#5a5455', s: 1.1},
] as {b: string; h: string; s: number; bun?: number; hat?: string}[];
/** one of the nine, or him (i = 9), or Tara (i = 10), seen from above and facing right */
export const Top: React.FC<{t: number; i: number; x: number; y: number; step?: number; r?: number; chalk?: boolean; s?: number}> = ({t, i, x, y, step = 0, r = 0, chalk, s: S = 1}) => {
  const l = i === 9 ? {b: C.cobalt, h: '#2c55c4', s: 1.05} : i === 10 ? {b: '#fff6df', h: '#1f1613', s: 0.92} : TOPS[i],
    w = Math.sin(step * Math.PI) * 26,
    hat = (l as any).hat as string | undefined;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3, i * 0.3) * 2}) rotate(${r}) scale(${l.s * S})`} stroke={C.ink} strokeWidth={4} strokeLinejoin="round">
      <ellipse cx={18} cy={22} rx={56} ry={78} fill="#27356e" opacity={0.2} stroke="none" />
      <ellipse cx={34 + w} cy={-24} rx={28} ry={14} fill="#4a3326" />
      <ellipse cx={34 - w} cy={24} rx={28} ry={14} fill="#4a3326" />
      {chalk && (
        <g>
          <path d="M10 52L70 58" stroke={C.ink} strokeWidth={26} strokeLinecap="round" />
          <path d="M10 52L70 58" stroke={l.b} strokeWidth={18} strokeLinecap="round" />
          <circle cx={78} cy={58} r={12} fill="#d99a6d" />
          <rect x={82} y={52} width={34} height={12} rx={4} fill="#ffffff" />
        </g>
      )}
      <ellipse rx={38} ry={70} fill={l.b} />
      <path d="M-20 -52Q-36 0 -20 52" stroke="#27356e" strokeWidth={9} opacity={0.18} fill="none" />
      {hat ? (
        <>
          <circle r={50} fill={l.h} />
          <circle r={28} fill={mixc(l.h, '#ffffff', 0.25)} stroke={hat} strokeWidth={9} />
        </>
      ) : (
        <>
          <ellipse cx={3} rx={34} ry={31} fill={l.h} />
          <path d="M-14 -14Q2 -24 18 -14" stroke="#ffffff" strokeWidth={5} opacity={0.35} fill="none" strokeLinecap="round" />
          {(l as any).bun && <circle cx={-30} r={16} fill={l.h} />}
          <ellipse cx={34} rx={5} ry={6} fill="#d99a6d" strokeWidth={3} />
        </>
      )}
    </g>
  );
};
/** the line on the floor that nobody drew: chalk, with a dot for every person */
export const Chalk: React.FC<{t: number; y: number; p: number; o?: number; pluck?: number; x0?: number; x1?: number; dots?: number[]; f?: number; w?: number; c?: string}> = ({t, y, p, o = 1, pluck = 0, x0 = -40, x1 = 1720, dots = [], f = 1, w = 12, c = C.cobalt}) => {
  const n = 60,
    pts = [...Array(n + 1)].map((_, i) => {
      const q = i / n;
      return `${mix(x0, x1, q * p)},${y + Math.sin(q * Math.PI * 5 - t * 46) * pluck * Math.sin(q * Math.PI)}`;
    });
  return p <= 0 ? null : (
    <g opacity={o}>
      <polyline points={pts.join(' ')} fill="none" stroke="#ffffff" strokeWidth={w * 1.9} strokeLinecap="round" />
      <polyline points={pts.join(' ')} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${w * 2.6} ${w * 1.5}`} />
      {dots.map((x, i) => {
        const q = cl(((p * (x1 - x0) + x0 - x) / 90) * 1);
        return q <= 0 ? null : (
          <g key={i} transform={`translate(${x} ${y}) scale(${back(q)} ${back(q) * f})`}>
            <circle r={w * 4.4} fill="#ffffff" />
            <circle r={w * 3.6} fill="none" stroke={c} strokeWidth={w * 0.8} />
          </g>
        );
      })}
    </g>
  );
};
/** paints a picture into view with broad strokes; p from 0 to 1 */
export const Painted: React.FC<{p: number; children: any; n?: number}> = ({p, children, n = 8}) => {
  const id = useU(),
    H = 1080 / n;
  if (p <= 0) return null;
  if (p >= 1) return <g>{children}</g>;
  return (
    <g>
      <mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
        {[...Array(n)].map((_, i) => {
          const q = eio(cl((p * (n + 2) - ((i * 3) % n)) / 3)),
            y = (i + 0.5) * H;
          return q <= 0 ? null : <path key={i} d={i % 2 ? `M2000 ${y - 50}C1300 ${y + 90} 600 ${y - 90} -80 ${y + 40}` : `M-80 ${y + 50}C600 ${y - 90} 1300 ${y + 90} 2000 ${y - 40}`} pathLength={1} stroke="#fff" strokeWidth={H * 1.95} strokeDasharray={`${q} 3`} fill="none" strokeLinecap="round" />;
        })}
      </mask>
      <g mask={`url(#${id})`}>{children}</g>
    </g>
  );
};
export const Linen: React.FC = () => (
  <g>
    <rect x={-20} y={-20} width={1960} height={1120} fill="#fff8ea" />
    {[...Array(28)].map((_, i) => (
      <path key={i} d={`M0 ${i * 40}H1920`} stroke="#efe2c8" strokeWidth={3} />
    ))}
    {[...Array(48)].map((_, i) => (
      <path key={i} d={`M${i * 40} 0V1080`} stroke="#f5ebd6" strokeWidth={3} />
    ))}
  </g>
);
export {Glow, eo, kf, pr};
