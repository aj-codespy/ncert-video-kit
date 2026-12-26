// The cast of this film. The man and the places are painted (pictures.json); the ox, the traders and everything that changes hands are drawn here so they can act.
import React from 'react';
import {Pic, Txt, back, blink, cl, fontFamily, hOf, mix, pr, rnd, sc, sn, type P} from '@kit';

export const INK = '#1b1a24'; // the dark outline of the painted man
const BARK = '#2c1a12'; // the warm outline used on props and on the ox
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** 0, up to 1 and back to 0 between two moments */
export const hump = (t: number, a: number, b: number) => (t <= a || t >= b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="oHide" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-500" y2="-20">
      <stop offset="0" stopColor="#c9c3bd" />
      <stop offset=".16" stopColor="#f3ebdf" />
      <stop offset=".5" stopColor="#fbf4e8" />
      <stop offset=".8" stopColor="#e2d2bf" />
      <stop offset="1" stopColor="#cdb8a2" />
    </linearGradient>
    <linearGradient id="oFar" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-260" y2="-10">
      <stop offset="0" stopColor="#c0ab97" />
      <stop offset="1" stopColor="#a8917d" />
    </linearGradient>
    <linearGradient id="oFace" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset=".6" stopColor="#f6ecdd" />
      <stop offset="1" stopColor="#d8c5b0" />
    </linearGradient>
    <radialGradient id="oNose" cx=".4" cy=".25" r=".9">
      <stop offset="0" stopColor="#eab9a6" />
      <stop offset=".6" stopColor="#cf9384" />
      <stop offset="1" stopColor="#a4675e" />
    </radialGradient>
    <linearGradient id="oHorn" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5b4438" />
      <stop offset=".5" stopColor="#b69a7c" />
      <stop offset="1" stopColor="#dcc7a5" />
    </linearGradient>
    <linearGradient id="gGold" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff1a8" />
      <stop offset=".45" stopColor="#f6bf35" />
      <stop offset="1" stopColor="#c47a12" />
    </linearGradient>
    <linearGradient id="gGold2" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f0ae28" />
      <stop offset="1" stopColor="#ffdb6a" />
    </linearGradient>
    <linearGradient id="gCoral" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff9576" />
      <stop offset=".45" stopColor="#e85f49" />
      <stop offset="1" stopColor="#a93427" />
    </linearGradient>
    <linearGradient id="gTeal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5cc0b6" />
      <stop offset="1" stopColor="#1f6d72" />
    </linearGradient>
    <linearGradient id="gClay" x1="0" x2="1" y1="0" y2=".4">
      <stop offset="0" stopColor="#f0a06a" />
      <stop offset=".45" stopColor="#cf6b3a" />
      <stop offset="1" stopColor="#8a3c1c" />
    </linearGradient>
    <linearGradient id="gWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c48a52" />
      <stop offset=".2" stopColor="#a56d3a" />
      <stop offset="1" stopColor="#6e4220" />
    </linearGradient>
    <linearGradient id="gSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#dbe4e8" />
      <stop offset=".5" stopColor="#8b9ba6" />
      <stop offset="1" stopColor="#4e5d69" />
    </linearGradient>
    <linearGradient id="gNote" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#e6f3dd" />
      <stop offset=".5" stopColor="#b8dcc0" />
      <stop offset="1" stopColor="#84b8a5" />
    </linearGradient>
    <linearGradient id="gShell" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf2" />
      <stop offset=".6" stopColor="#f7dfb4" />
      <stop offset="1" stopColor="#d9a86a" />
    </linearGradient>
  </defs>
);

/* ---- one eye, used by everybody ---- */
const Peep: React.FC<{x: number; y: number; rx: number; ry: number; lx?: number; ly?: number; lid?: number; la?: number; shut?: number; happy?: boolean; skin: string; p?: number; iris?: string; ink?: string; lash?: number; w?: number}> = ({
  x, y, rx, ry, lx = 0, ly = 0, lid = 0, la = 0, shut = 0, happy, skin, p = 0.62, iris = '#4a2616', ink = INK, lash = 0, w = 0.16,
}) => {
  const id = `pp${Math.round(rx * 10)}_${Math.round(ry * 10)}`,
    c = Math.max(shut, lid),
    line = Math.max(3, ry * w);
  if (happy || shut > 0.85)
    return <path d={`M${x - rx} ${y + (happy ? ry * 0.3 : 0)}Q${x} ${y + (happy ? -ry * 0.85 : ry * 0.6)} ${x + rx} ${y + (happy ? ry * 0.3 : 0)}`} stroke={ink} strokeWidth={line * 1.35} fill="none" strokeLinecap="round" />;
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}>
        <ellipse rx={rx} ry={ry} />
      </clipPath>
      <ellipse rx={rx} ry={ry} fill="#fffdf6" stroke={ink} strokeWidth={line * 0.7} />
      <g clipPath={`url(#${id})`}>
        <ellipse cx={lx * rx * 0.42} cy={ly * ry * 0.4} rx={rx * p} ry={rx * p * 1.12} fill={iris} />
        <ellipse cx={lx * rx * 0.42} cy={ly * ry * 0.4} rx={rx * p * 0.68} ry={rx * p * 0.76} fill="#120c10" />
        <circle cx={lx * rx * 0.42 + rx * p * 0.34} cy={ly * ry * 0.4 - rx * p * 0.46} r={rx * p * 0.3} fill="#fff" />
        <circle cx={lx * rx * 0.42 - rx * p * 0.34} cy={ly * ry * 0.4 + rx * p * 0.46} r={rx * p * 0.13} fill="#fff" opacity=".8" />
        <g transform={`rotate(${la})`}>
          <rect x={-2 * rx} y={-3 * ry} width={4 * rx} height={2 * ry + 2 * ry * c} fill={skin} />
          {c > 0.04 && <path d={`M${-2 * rx} ${-ry + 2 * ry * c}H${2 * rx}`} stroke={ink} strokeWidth={line} />}
        </g>
      </g>
      <path d={`M${-rx} ${-ry * 0.12}A${rx} ${ry} 0 0 1 ${rx} ${-ry * 0.12}`} stroke={ink} strokeWidth={line} fill="none" strokeLinecap="round" />
      {lash !== 0 &&
        [0, 1, 2].map((i) => (
          <path key={i} d={`M${lash * rx * (0.55 + i * 0.2)} ${-ry * (0.84 - i * 0.26)}l${lash * rx * (0.22 + i * 0.12)} ${-ry * (0.3 - i * 0.08)}`} stroke={ink} strokeWidth={line * 0.8} strokeLinecap="round" />
        ))}
    </g>
  );
};

/* ---- the man: painted, only his eyes are drawn. Numbers are pixels of his own pictures ---- */
export type Pose = 'lead' | 'offer' | 'refuse' | 'think' | 'coins' | 'cheer';
export type Look = 'calm' | 'happy' | 'shock' | 'sly' | 'worry' | 'shut' | 'flat';
type E4 = [number, number, number, number];
const EYES: Record<Pose, {e: E4[]; tilt: number}> = {
  lead: {e: [[561, 164, 13, 17]], tilt: 0},
  offer: {e: [[369, 167, 17, 18], [441, 168, 10, 17]], tilt: 0},
  refuse: {e: [[208, 187, 17, 18], [289, 164, 18, 18]], tilt: -14},
  think: {e: [[318, 191, 10, 17], [391, 174, 17, 18]], tilt: -8},
  coins: {e: [[345, 187, 10, 17], [421, 180, 17, 18]], tilt: -4},
  cheer: {e: [[373, 341, 10, 17], [443, 350, 17, 18]], tilt: 6},
};
// heel, toe and kind of each foot, so that he can wear the shoes once he has them: f = seen from the front
const FEET: Record<Pose, [number, number, number, number, 's' | 'f'][]> = {
  lead: [[92, 1712, 282, 1836, 's'], [664, 1862, 878, 1786, 's']],
  offer: [[318, 1806, 540, 1830, 's'], [132, 1700, 132, 1874, 'f']],
  refuse: [[190, 1806, 8, 1862, 's'], [382, 1808, 562, 1862, 's']],
  think: [[382, 1800, 152, 1826, 's'], [568, 1700, 568, 1874, 'f']],
  coins: [[438, 1800, 206, 1826, 's'], [622, 1700, 622, 1874, 'f']],
  cheer: [[448, 1752, 368, 1918, 's'], [764, 1716, 742, 1890, 's']],
};
const SKIN = '#cc885d';
const GHOST = {fill: '#fff6d8', fillOpacity: 0.3, stroke: '#fff6d8', strokeWidth: 10, strokeDasharray: '22 16', strokeLinecap: 'round'} as const;
const FootShoe: React.FC<{f: [number, number, number, number, 's' | 'f']; ghost?: boolean}> = ({f: [ax, ay, bx, by, k], ghost}) => {
  if (k === 'f')
    return (
      <g transform={`translate(${ax} ${by})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
        <path d="M-52 -92Q-76 -40 -70 -10Q-40 8 0 8Q40 8 70 -10Q76 -40 52 -92Q0 -54 -52 -92Z" fill="url(#gCoral)" />
        <path d="M-70 -14Q0 14 70 -14L66 6Q0 24 -66 6Z" fill="#6b3a1c" />
        <path d="M-40 -74Q0 -38 40 -74" stroke="#ffd86a" strokeWidth={9} fill="none" />
        <path d="M0 -44l14 16l-14 16l-14 -16z" fill="#ffd86a" stroke="none" />
      </g>
    );
  const L = Math.hypot(bx - ax, by - ay),
    a = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI,
    s = L / 230,
    up = bx >= ax ? 1 : -1;
  return (
    <g transform={`translate(${ax} ${ay}) rotate(${a}) scale(${s} ${s * up})`}>
      {ghost ? <path d={SHOE} {...GHOST} /> : <ShoeShape />}
    </g>
  );
};
const SHOE = 'M-14 6Q-22 -40 -10 -82Q10 -92 34 -74Q62 -44 104 -52Q168 -40 214 -20Q252 -16 256 -58Q276 -30 262 0Q244 24 200 26H4Q-12 24 -14 6Z';
/** heel at 0,0; the toe curls up past 230 */
const ShoeShape: React.FC<{c?: string}> = ({c = 'url(#gCoral)'}) => (
  <g stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <path d={SHOE} fill={c} />
    <path d="M-14 8Q-10 30 8 30H198Q240 30 260 4Q232 14 190 12H-14Z" fill="#7a4320" />
    <path d="M-6 -70Q14 -78 32 -60Q62 -30 108 -38" stroke="#ffd86a" strokeWidth={8} fill="none" />
    <path d="M150 -30Q164 -12 150 0Q134 -12 150 -30ZM184 -20Q194 -8 184 2Q172 -8 184 -20Z" fill="#ffd86a" stroke="none" />
    <path d="M4 -44Q2 -20 8 -2" stroke="#fff" strokeWidth={7} opacity=".45" fill="none" />
    <circle cx={257} cy={-60} r={9} fill="#ffd86a" strokeWidth={5} />
  </g>
);
const MW = (id: Pose): [number, number] => [1 / sc(id, 1), hOf(id, 1) / sc(id, 1)];
/** x, y = the point between his feet; gh = his height on screen */
export const Man: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; look?: Look; lx?: number; ly?: number; flip?: boolean; a?: number; shod?: boolean | 'ghost'; shut?: number; o?: number; shadow?: boolean; sx?: number; sy?: number}> = ({
  t, id, x, y, gh, look = 'calm', lx = 0.4, ly = 0, flip, a = 0, shod, shut = 0, o = 1, shadow = true, sx = 1, sy = 1,
}) => {
  const [W, H] = MW(id),
    k = gh / 1885,
    d = EYES[id];
  if (o <= 0) return null;
  return (
    <g opacity={o}>
      {shadow && <ellipse cx={x} cy={y - gh * 0.006} rx={gh * (id === 'lead' ? 0.24 : 0.19)} ry={gh * 0.022} fill="#1a0f0a" opacity=".32" />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * sx} ${k * sy * (1 + sn(t, 2.8) * 0.004)}) translate(${-W / 2} ${-H + 10})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {d.e.map(([ex, ey, rx, ry], i) => {
          const sh = look === 'shock' ? 1.22 : 1;
          return (
            <Peep key={i} x={ex} y={ey + (look === 'shock' ? 3 : 0)} rx={rx * (sh > 1 ? 1.12 : 1)} ry={ry * sh} lx={lx} ly={ly} skin={SKIN} p={look === 'shock' ? 0.46 : 0.66} lid={look === 'sly' ? 0.4 : look === 'flat' ? 0.45 : look === 'worry' ? 0.2 : 0.06} la={d.tilt + (look === 'worry' ? (i ? -1 : 1) * -14 : 0)} shut={look === 'shut' ? 1 : Math.max(shut, blink(t, 0.4))} happy={look === 'happy'} w={0.22} />
          );
        })}
        {shod && FEET[id].map((f, i) => <FootShoe key={i} f={f} ghost={shod === 'ghost'} />)}
      </g>
    </g>
  );
};
/** where a pixel of his picture lands: use it to put something exactly in his hand */
export const manAt = (id: Pose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const [W, H] = MW(id),
    k = gh / 1885;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - 10 - py) * k];
};

/* ---- the ox: always the same one ---- */
export type OxMood = 'calm' | 'happy' | 'shock' | 'worry' | 'sad' | 'proud' | 'sleep' | 'flat' | 'love' | 'dizzy' | 'cross';
type Face = {lid: number; la: number; p: number; big: number; by: number; ba: number; mouth: 'smile' | 'grin' | 'o' | 'wave' | 'line' | 'down' | 'smirk'; ear: number; happy?: boolean; shut?: boolean};
const OXF: Record<OxMood, Face> = {
  calm: {lid: 0.24, la: 0, p: 0.74, big: 1, by: 0, ba: 0, mouth: 'smile', ear: 0},
  happy: {lid: 0, la: 0, p: 0.78, big: 1, by: -6, ba: 0, mouth: 'grin', ear: 14, happy: true},
  shock: {lid: 0, la: 0, p: 0.38, big: 1.3, by: -26, ba: 8, mouth: 'o', ear: 44},
  worry: {lid: 0.1, la: 14, p: 0.6, big: 1.08, by: -8, ba: 20, mouth: 'wave', ear: -16},
  sad: {lid: 0.34, la: 18, p: 0.76, big: 1.05, by: 0, ba: 24, mouth: 'down', ear: -34},
  proud: {lid: 0.42, la: -6, p: 0.7, big: 1, by: -10, ba: -8, mouth: 'smirk', ear: 24},
  sleep: {lid: 1, la: 0, p: 0.7, big: 1, by: 4, ba: 4, mouth: 'smile', ear: -14, shut: true},
  flat: {lid: 0.46, la: 0, p: 0.7, big: 1, by: 6, ba: 0, mouth: 'line', ear: -6},
  love: {lid: 0, la: 0, p: 0.92, big: 1.18, by: -14, ba: 6, mouth: 'grin', ear: 26},
  dizzy: {lid: 0.1, la: 0, p: 0.4, big: 1.1, by: -6, ba: 12, mouth: 'wave', ear: -20},
  cross: {lid: 0.12, la: 0, p: 0.5, big: 1.1, by: -8, ba: 0, mouth: 'line', ear: 10},
};
/** the head alone, centred between the eyes. yaw: 0 looks at us, 1 looks right, -1 looks left */
export const OxHead: React.FC<{t: number; mood?: OxMood; yaw?: number; lx?: number; ly?: number; chew?: number; grass?: boolean; ear?: number; old?: number; shut?: number; glasses?: boolean; tongue?: number; munch?: React.ReactNode}> = ({
  t, mood = 'calm', yaw = 0, lx = 0, ly = 0, chew = 0, grass, ear = 0, old = 0, shut = 0, glasses, tongue = 0, munch,
}) => {
  const f = OXF[mood],
    q = (x: number, y: number, k = 0.3) => `${(x * (1 - 0.1 * Math.abs(yaw)) + yaw * (y + 95) * k).toFixed(1)} ${y}`,
    mx = yaw * 62,
    cx = chew * Math.sin(t * 7.4) * 15,
    cy = chew * Math.abs(Math.cos(t * 7.4)) * 11,
    flick = Math.max(0, Math.sin(t * 2.1)) ** 14 * 16,
    jaw = f.mouth === 'o' ? 24 + sn(t, 0.3) * 2 : f.mouth === 'grin' ? 10 : 0,
    skull = `M${q(-52, -96)}C${q(-92, -92)} ${q(-104, -40)} ${q(-88, 12)}C${q(-78, 52)} ${q(-72, 84)} ${q(-66, 122)}L${q(66, 122)}C${q(72, 84)} ${q(78, 52)} ${q(88, 12)}C${q(104, -40)} ${q(92, -92)} ${q(52, -96)}Q${q(0, -108)} ${q(-52, -96)}Z`;
  const horn = (d: number) => {
    const w = d * yaw < 0 ? 0.92 : 1.02,
      X = (v: number) => d * v * w - yaw * 10;
    const o = `M${X(28)} -88C${X(70)} -96 ${X(118)} -128 ${X(98)} -226C${X(142)} -150 ${X(132)} -62 ${X(66)} -56Z`;
    return (
      <g key={'h' + d}>
        <path d={o} fill="url(#oHorn)" stroke={BARK} strokeWidth={9} strokeLinejoin="round" />
        <path d={`M${X(106)} -138Q${X(116)} -128 ${X(128)} -128L${X(124)} -108Q${X(110)} -106 ${X(99)} -120Z`} fill="#e85f49" stroke={BARK} strokeWidth={4} />
        <path d={`M${X(98)} -226C${X(114)} -198 ${X(121)} -184 ${X(124)} -170L${X(106)} -172Q${X(106)} -196 ${X(98)} -226Z`} fill="#f6bf35" stroke={BARK} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={X(98)} cy={-228} r={9} fill="#f6bf35" stroke={BARK} strokeWidth={4} />
      </g>
    );
  };
  const earS = (d: number) => (
    <g key={'e' + d} transform={`translate(${d * 84 - yaw * 14} -48) scale(${d} 1) rotate(${18 - f.ear - ear - flick * (d > 0 ? 1 : 0.4) + sn(t, 3.1, d * 0.2) * 3})`}>
      <path d="M-14 -20C40 -50 104 -36 132 6C96 40 34 46 -14 24Z" fill="#e6d7c6" stroke={BARK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M14 -8C48 -24 84 -16 106 6C78 24 40 26 14 14Z" fill="#dd9d8c" />
      <path d="M8 6q34 -8 60 2" stroke="#b7756a" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
  const eye = (d: number) => {
    const far = d * yaw < 0,
      w = 1 - (far ? 0.3 : 0.02) * Math.abs(yaw),
      x = d * 47 * (1 - 0.06 * Math.abs(yaw)) + yaw * 25,
      cross = mood === 'cross',
      dz = mood === 'dizzy',
      ex = cross ? -d * 1.1 : dz ? Math.cos(t * 9 + d) : lx,
      ey = cross ? 1 : dz ? Math.sin(t * 9 + d) : ly;
    return (
      <g key={'y' + d}>
        <Peep x={x} y={-6} rx={25 * w * f.big} ry={31 * f.big} lx={ex} ly={ey} lid={f.lid} la={f.la * -d} skin="#eadccb" p={f.p} shut={f.shut ? 1 : Math.max(shut, blink(t, 0.9))} happy={f.happy} ink={BARK} iris="#5a3018" lash={d} w={0.17} />
        <path d={`M${x - 26 * w} ${-58 + f.by}Q${x} ${-74 + f.by} ${x + 26 * w} ${-58 + f.by}`} transform={`rotate(${f.ba * d} ${x} ${-62 + f.by})`} stroke={old > 0.4 ? '#ffffff' : '#8b7465'} strokeWidth={11 + old * 9} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g>
      {[-1, 1].map(earS)}
      {[-1, 1].map(horn)}
      {/* jaw */}
      <path d={`M${mx - 52 + cx} 118Q${mx - 50 + cx} ${172 + jaw + cy} ${mx + cx} ${174 + jaw + cy}Q${mx + 50 + cx} ${172 + jaw + cy} ${mx + 52 + cx} 118Z`} fill="#e9d3bf" stroke={BARK} strokeWidth={9} strokeLinejoin="round" />
      {(f.mouth === 'o' || f.mouth === 'grin') && <path d={`M${mx - 38} 128Q${mx} ${150 + jaw * 1.1} ${mx + 38} 128Z`} fill="#6b2430" stroke={BARK} strokeWidth={5} transform={`translate(0 ${jaw * 0.4 + 6})`} />}
      {tongue > 0 && (
        <path d={`M${mx + 4} 140Q${mx + 10} ${150 + 60 * tongue} ${mx + 34 + 24 * tongue} ${152 + 78 * tongue}Q${mx + 62} ${146 + 60 * tongue} ${mx + 40} 138Z`} fill="#f0818a" stroke={BARK} strokeWidth={6} strokeLinejoin="round" />
      )}
      {old > 0 && (
        <path d={`M${mx - 46} 150Q${mx - 60} ${170 + 110 * old} ${mx + sn(t, 1.7) * 8} ${180 + 210 * old}Q${mx + 60} ${170 + 110 * old} ${mx + 46} 150Q${mx} 176 ${mx - 46} 150Z`} fill="#ffffff" stroke="#8d8a94" strokeWidth={6} strokeLinejoin="round" />
      )}
      {old > 0.2 && [-1, 0, 1].map((d) => <path key={d} d={`M${mx + d * 22} 178Q${mx + d * 26} ${180 + 90 * old} ${mx + d * 9 + sn(t, 1.7) * 7} ${180 + 160 * old}`} stroke="#c3c2cc" strokeWidth={5} fill="none" strokeLinecap="round" />)}
      <path d={skull} fill="url(#oFace)" stroke={BARK} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M${q(62, -86)}C${q(96, -70)} ${q(98, -30)} ${q(84, 14)}C${q(76, 50)} ${q(70, 84)} ${q(66, 116)}L${q(40, 116)}C${q(48, 70)} ${q(66, 10)} ${q(62, -86)}Z`} fill="#b79d89" opacity=".42" />
      <path d={`M${q(-14, -60, 0.32)}C${q(-26, -10, 0.32)} ${q(-20, 40, 0.32)} ${q(-18, 74, 0.32)}`} stroke="#fff" strokeWidth={13} opacity=".75" fill="none" strokeLinecap="round" />
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 62 + yaw * 36} cy={48} rx={17} ry={11} fill="#f08a78" opacity={mood === 'love' || mood === 'happy' ? 0.62 : 0.3} />
      ))}
      {[-1, 1].map(eye)}
      {/* muzzle */}
      <path d={`M${mx - 72} 108C${mx - 76} 62 ${mx - 34} 58 ${mx} 60C${mx + 34} 58 ${mx + 76} 62 ${mx + 72} 108C${mx + 72} 142 ${mx + 34} 148 ${mx} 146C${mx - 34} 148 ${mx - 72} 142 ${mx - 72} 108Z`} fill="url(#oNose)" stroke={BARK} strokeWidth={9} strokeLinejoin="round" transform={`translate(${cx * 0.25} 0)`} />
      <g transform={`translate(${mx + yaw * 10 + cx * 0.25} 0)`}>
        {[-1, 1].map((d) => (
          <path key={d} d={`M${d * 20} 92Q${d * 34} 76 ${d * 48} 90Q${d * 50} 104 ${d * 34} 104Q${d * 22} 102 ${d * 20} 92Z`} fill="#4a211f" />
        ))}
        <path d="M-40 74Q-20 66 4 68" stroke="#fff" strokeWidth={8} opacity=".55" fill="none" strokeLinecap="round" />
        {f.mouth === 'smile' && <path d="M-36 124Q0 142 36 124" stroke={BARK} strokeWidth={6} fill="none" strokeLinecap="round" />}
        {f.mouth === 'smirk' && <path d="M-22 130Q14 138 44 116" stroke={BARK} strokeWidth={6} fill="none" strokeLinecap="round" />}
        {f.mouth === 'line' && <path d="M-32 128H34" stroke={BARK} strokeWidth={6} fill="none" strokeLinecap="round" />}
        {f.mouth === 'down' && <path d="M-30 134Q0 116 30 134" stroke={BARK} strokeWidth={6} fill="none" strokeLinecap="round" />}
        {f.mouth === 'wave' && <path d="M-38 128q9 -10 19 0t19 0t19 0t19 0" stroke={BARK} strokeWidth={6} fill="none" strokeLinecap="round" />}
      </g>
      {/* forelock */}
      <path d={`M${yaw * 6 - 34} -100Q${yaw * 6 - 20} -128 ${yaw * 6 + 6} -112Q${yaw * 6 + 34} -122 ${yaw * 6 + 36} -96Q${yaw * 6 + 26} -66 ${yaw * 8 + 12} -50Q${yaw * 6 + 8} -72 ${yaw * 6 - 4} -46Q${yaw * 6 - 14} -70 ${yaw * 6 - 26} -60Q${yaw * 6 - 40} -80 ${yaw * 6 - 34} -100Z`} fill={old > 0.4 ? '#f4f0ee' : '#9c8576'} stroke={BARK} strokeWidth={7} strokeLinejoin="round" />
      {glasses && (
        <g fill="#dff4ff" fillOpacity=".3" stroke="#c47a12" strokeWidth={8}>
          <circle cx={-47 + yaw * 25} cy={-4} r={42} />
          <circle cx={47 + yaw * 25} cy={-4} r={42} />
          <path d={`M${-5 + yaw * 25} -8h10`} />
        </g>
      )}
      {grass && (
        <g transform={`translate(${mx + 34 + cx} ${132 + cy * 0.6}) rotate(${-6 + Math.sin(t * 7.4) * 9 * chew + sn(t, 2.6) * 4})`} strokeLinecap="round">
          <path d="M0 0Q60 20 128 -18" stroke={BARK} strokeWidth={13} fill="none" />
          <path d="M0 0Q60 20 128 -18" stroke="#8fb648" strokeWidth={7} fill="none" />
          <path d="M64 8Q88 -26 104 -20Q96 6 64 8Z" fill="#a8cc58" stroke={BARK} strokeWidth={4} />
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx={0} cy={-15} rx={10} ry={14} transform={`translate(134 -20) rotate(${r})`} fill="#fff6e6" stroke={BARK} strokeWidth={3} />
          ))}
          <circle cx={134} cy={-20} r={9} fill="#f6bf35" stroke={BARK} strokeWidth={3} />
        </g>
      )}
      {munch}
    </g>
  );
};

const ik = (ax: number, ay: number, fx: number, fy: number, l1: number, l2: number, s: number): [P, P] => {
  const dx = fx - ax,
    dy = fy - ay,
    a = Math.atan2(dy, dx),
    d = cl(Math.hypot(dx, dy), 20, l1 + l2 - 1),
    c = Math.acos(cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  return [
    [ax + Math.cos(a + s * c) * l1, ay + Math.sin(a + s * c) * l1],
    [ax + Math.cos(a) * d, ay + Math.sin(a) * d],
  ];
};
/** a limb that gets thinner: a filled outline through its joints */
const taper = (pts: P[], w: number[]) => {
  const l: string[] = [],
    r: string[] = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)],
      b = pts[Math.min(pts.length - 1, i + 1)],
      n = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2;
    l.push(`${(p[0] + Math.cos(n) * w[i]).toFixed(1)} ${(p[1] + Math.sin(n) * w[i]).toFixed(1)}`);
    r.unshift(`${(p[0] - Math.cos(n) * w[i]).toFixed(1)} ${(p[1] - Math.sin(n) * w[i]).toFixed(1)}`);
  });
  const smooth = (a: string[]) => a.map((p, i) => (i === 0 ? p : i < a.length - 1 ? `Q${p} ${mid(p, a[i + 1])}` : `L${p}`)).join('');
  return `M${smooth(l)}L${smooth(r)}Z`;
};
const mid = (a: string, b: string) => {
  const [x, y] = a.split(' ').map(Number),
    [u, v] = b.split(' ').map(Number);
  return `${((x + u) / 2).toFixed(1)} ${((y + v) / 2).toFixed(1)}`;
};
export const STEP = 172; // how far the ox goes in one full walking cycle, in its own units
/** x, y = the ground under its belly. dist = how far it has walked on screen (keeps the hooves from sliding), go = 0 stands .. 1 walks */
export const Ox: React.FC<{
  t: number; x: number; y: number; s?: number; flip?: boolean; mood?: OxMood; yaw?: number; lx?: number; ly?: number; nod?: number; hx?: number; hy?: number; dist?: number; go?: number; lie?: number; chew?: number; grass?: boolean; ear?: number; shoes?: boolean | number; old?: number; glasses?: boolean; a?: number; sy?: number; sx?: number; dangle?: number; wag?: number; tongue?: number; garland?: boolean; shadow?: boolean; shut?: number; children?: any; under?: any; munch?: React.ReactNode;
}> = ({
  t, x, y, s = 1, flip, mood = 'calm', yaw = 0.75, lx = 0.3, ly = 0, nod = 0, hx = 0, hy = 0, dist = 0, go = 0, lie = 0, chew = 0, grass, ear, shoes = false, old = 0, glasses, a = 0, sy = 1, sx = 1, dangle = 0, wag = 1, tongue, garland, shadow = true, shut, children, under, munch,
}) => {
  const ph = dist / s / STEP,
    bob = -Math.abs(Math.sin(ph * Math.PI * 2)) * 8 * go - (1 - go) * (1 - dangle) * (sn(t, 3.2) * 2 + 2),
    drop = lie * 172,
    by = bob + drop - 40,
    breath = 1 + sn(t, lie > 0.5 ? 3.6 : 2.6) * 0.008;
  const leg = (k: number) => {
    const front = k % 2 === 1,
      far = k >= 2,
      hipx = (front ? 128 : -172) + (far ? (front ? 46 : 44) : 0),
      hipy = -212 + by,
      q = (((ph + [0, 0.25, 0.5, 0.75][far ? (front ? 3 : 2) : front ? 1 : 0]) % 1) + 1) % 1,
      S = 104,
      sw = (q - 0.62) / 0.38,
      step = q < 0.62 ? mix(S / 2, -S / 2, q / 0.62) : mix(-S / 2, S / 2, sw * sw * (3 - 2 * sw)),
      lift = q < 0.62 ? 0 : Math.sin(sw * Math.PI) * 40;
    let fx = hipx + step * go + (front ? 4 : -8),
      fy = -25 - lift * go - (far ? 12 : 0);
    if (lie > 0) {
      fx = mix(fx, hipx + (front ? 206 - (far ? 20 : 0) : 168 - (far ? 20 : 0)), lie);
      fy = mix(fy, front ? -34 : -26 - (far ? 8 : 0), lie);
    }
    if (dangle > 0) {
      fx = mix(fx, hipx + Math.sin(t * 6.4 + k * 1.7) * 46, dangle);
      fy = mix(fy, hipy + 196 + Math.cos(t * 6.4 + k * 1.7) * 14, dangle);
    }
    const [kn, ft] = ik(hipx, hipy, fx, fy, 118, 110, front || lie > 0.5 ? -1 : 1),
      ang = lie > 0.2 ? (front ? -72 * lie : 0) : sw > 0 && q > 0.62 ? 34 * Math.sin(sw * Math.PI) * go : dangle ? Math.sin(t * 6.4 + k) * 16 : 0,
      d = taper([[hipx, hipy - 24], [mix(hipx, kn[0], 0.5), mix(hipy, kn[1], 0.5)], kn, [mix(kn[0], ft[0], 0.5), mix(kn[1], ft[1], 0.5)], ft], front ? [48, 38, 23, 17, 19] : [62, 48, 25, 17, 19]);
    const shod = typeof shoes === 'number' ? shoes > k : shoes;
    const hoof = (
      <g transform={`translate(${ft[0]} ${ft[1]}) rotate(${ang})`}>
        <path d="M-19 -6Q-24 12 -25 25H29Q26 6 18 -6Z" fill={far ? '#4a3a36' : '#5d4a44'} stroke={BARK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M6 2Q8 14 6 24" stroke={BARK} strokeWidth={5} fill="none" />
        {shod && (
          <g transform="translate(-24 14) scale(.36)">
            <ShoeShape c={far ? '#b8432f' : undefined} />
          </g>
        )}
      </g>
    );
    return {d, hoof, far};
  };
  const near = [0, 1].map(leg),
    back2 = [2, 3].map(leg);
  const HX = 322 + hx,
    HY = -392 + hy + by;
  const bodyD = `M-238 ${-330 + by}C-222 ${-392 + by} -150 ${-396 + by} -84 ${-382 + by}C-30 ${-372 + by} 6 ${-380 + by} 34 ${-406 + by}C62 ${-436 + by} 62 ${-500 + by} 116 ${-502 + by}C176 ${-500 + by} 158 ${-436 + by} 214 ${-412 + by}C262 ${-350 + by} 258 ${-232 + by} 200 ${-172 + by}C150 ${-140 + by} -40 ${-128 * breath + by} -132 ${-158 + by}C-210 ${-172 + by} -254 ${-240 + by} -238 ${-330 + by}Z`;
  const nx = HX - 6,
    neckD = `M108 ${-440 + by}C190 ${-470 + by} ${nx - 90} ${HY - 74} ${nx - 14} ${HY - 74}L${nx - 6} ${HY + 84}C${nx - 40} ${HY + 118} ${nx - 50} ${HY + 150} ${mix(nx, 200, 0.5) + sn(t, 1.6) * 4 * (0.4 + go)} ${mix(HY + 210, -170 + by, 0.55)}C230 ${-140 + by} 176 ${-150 + by} 130 ${-190 + by}Z`;
  const tw = sn(t, 1.5) * 16 * wag + sn(t, 0.62) * 5 * wag,
    tx = -238,
    ty = -338 + by,
    tail = `M${tx + 8} ${ty}C${tx - 46} ${ty + 6} ${tx - 40 + tw * 0.6} ${ty + 100} ${tx - 30 + tw} ${ty + 168 - lie * 40}`,
    tuft: P = [tx - 30 + tw, ty + 168 - lie * 40];
  // the bell hangs from the middle of the neck
  const bx = mix(214, HX, 0.36),
    bTop = mix(-446 + by, HY - 74, 0.5),
    bBot = mix(-168 + by, HY + 168, 0.5);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -s : s) * sx} ${s * sy})`}>
      {shadow && <ellipse cx={10} cy={2} rx={300} ry={26} fill="#1a0f0a" opacity=".34" />}
      {under}
      <path d={tail} stroke={BARK} strokeWidth={27} fill="none" strokeLinecap="round" />
      <path d={tail} stroke="#efe4d6" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M${tuft[0] - 11} ${tuft[1] - 8}Q${tuft[0] - 40 + tw * 0.4} ${tuft[1] + 50} ${tuft[0] + tw * 0.9} ${tuft[1] + 84}Q${tuft[0] + 34 + tw * 0.4} ${tuft[1] + 44} ${tuft[0] + 11} ${tuft[1] - 8}Z`} fill="#4b3a36" stroke={BARK} strokeWidth={8} strokeLinejoin="round" />
      {back2.map((l, i) => (
        <g key={i}>
          <path d={l.d} fill="url(#oFar)" stroke={BARK} strokeWidth={9} strokeLinejoin="round" />
          {l.hoof}
        </g>
      ))}
      <g stroke={BARK} strokeWidth={20} strokeLinejoin="round" fill={BARK}>
        <path d={bodyD} />
        <path d={neckD} />
        {near.map((l, i) => (
          <path key={i} d={l.d} />
        ))}
      </g>
      <path d={bodyD} fill="url(#oHide)" />
      {near.map((l, i) => (
        <path key={i} d={l.d} fill="url(#oHide)" stroke={BARK} strokeWidth={lie > 0.3 ? 9 : 0} strokeLinejoin="round" />
      ))}
      <path d={neckD} fill="url(#oHide)" />
      {/* light and shade */}
      <path d={`M-196 ${-166 + by}C-60 ${-118 + by} 120 ${-128 + by} 206 ${-176 + by}C170 ${-206 + by} 120 ${-176 + by} 20 ${-176 + by}C-80 ${-176 + by} -140 ${-196 + by} -196 ${-166 + by}Z`} fill="#9d8470" opacity=".34" />
      <path d={`M66 ${-438 + by}C76 ${-490 + by} 96 ${-496 + by} 116 ${-496 + by}C154 ${-494 + by} 152 ${-452 + by} 172 ${-432 + by}C140 ${-400 + by} 92 ${-404 + by} 66 ${-438 + by}Z`} fill="#8e8582" opacity=".55" />
      <path d={`M88 ${-462 + by}Q96 ${-484 + by} 116 ${-484 + by}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".55" />
      <path d={`M-206 ${-352 + by}C-170 ${-380 + by} -110 ${-378 + by} -60 ${-366 + by}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity=".8" />
      <path d={`M-112 ${-318 + by}C-92 ${-260 + by} -112 ${-210 + by} -128 ${-182 + by}`} stroke="#8a7060" strokeWidth={7} fill="none" strokeLinecap="round" opacity=".6" />
      <path d={`M74 ${-330 + by}C62 ${-280 + by} 78 ${-226 + by} 92 ${-196 + by}`} stroke="#8a7060" strokeWidth={7} fill="none" strokeLinecap="round" opacity=".55" />
      <path d={`M${nx - 60} ${HY + 124}C${nx - 100} ${HY + 176} 240 ${-250 + by} 204 ${-190 + by}M${nx - 88} ${HY + 96}C${nx - 122} ${HY + 146} 214 ${-280 + by} 180 ${-226 + by}`} stroke="#8a7060" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.45 * cl(1 - Math.abs(hy) / 60)} />
      {near.map((l, i) => (
        <g key={i}>{l.hoof}</g>
      ))}
      {/* the red cord and the bell */}
      <path d={`M${bx - 40} ${bTop}Q${bx + 34} ${mix(bTop, bBot, 0.5)} ${bx - 8} ${bBot}`} stroke={BARK} strokeWidth={24} fill="none" strokeLinecap="round" />
      <path d={`M${bx - 40} ${bTop}Q${bx + 34} ${mix(bTop, bBot, 0.5)} ${bx - 8} ${bBot}`} stroke="#e85f49" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M${bx - 40} ${bTop}Q${bx + 34} ${mix(bTop, bBot, 0.5)} ${bx - 8} ${bBot}`} stroke="#ffd86a" strokeWidth={6} strokeDasharray="1 20" fill="none" strokeLinecap="round" />
      <g transform={`translate(${bx - 8} ${bBot + 2}) rotate(${sn(t, go > 0.3 ? 0.62 : 1.9) * (6 + go * 14)})`} stroke={BARK} strokeWidth={7} strokeLinejoin="round">
        <circle cy={56} r={11} fill="#8d5712" />
        <path d="M-12 0Q-14 18 -22 32Q-32 46 -32 54H32Q32 46 22 32Q14 18 12 0Z" fill="url(#gGold)" />
        <path d="M-12 14Q-14 28 -19 40" stroke="#fff" strokeWidth={6} opacity=".7" fill="none" strokeLinecap="round" />
      </g>
      {garland && (
        <g>
          {[...Array(15)].map((_, i) => {
            const u = i / 14,
              gx = mix(170, 262, u) + Math.sin(u * Math.PI) * -10,
              gy = mix(-450, -420, u) + Math.sin(u * Math.PI) * mix(250, 170, lie) + by + Math.max(0, hy) * 0.8 * u;
            return <circle key={i} cx={gx} cy={gy} r={19} fill={i % 3 === 1 ? '#fff3df' : i % 2 ? '#f6a52a' : '#ef7a2e'} stroke={BARK} strokeWidth={5} />;
          })}
        </g>
      )}
      <g transform={`translate(${HX} ${HY}) rotate(${nod + sn(t, 3.7) * 1.4}) scale(.98)`}>
        <OxHead t={t} mood={mood} yaw={yaw} lx={lx} ly={ly} chew={chew} grass={grass} ear={ear} old={old} glasses={glasses} tongue={tongue} shut={shut} munch={munch} />
      </g>
      {children}
    </g>
  );
};
/* ---- the traders ---- */
export type Folk = {skin: string; hair: string; top: string; top2: string; shawl?: string; head?: 'turban' | 'bun' | 'veil' | 'cap' | 'short' | 'bald' | 'curls'; hc?: string; beard?: 'full' | 'tache' | 'none'; apron?: string; woman?: boolean; skirt?: string; bindi?: boolean; wide?: number; tall?: number};
export const FOLK: Record<string, Folk> = {
  shoemaker: {skin: '#b87546', hair: '#e9e4dd', top: '#d9a441', top2: '#a8742a', head: 'turban', hc: '#e85f49', beard: 'full', apron: '#8a4f2a', wide: 1.08},
  farmer: {skin: '#a7663a', hair: '#241d20', top: '#f0e2c4', top2: '#c7ad84', head: 'turban', hc: '#5aa05a', beard: 'tache', shawl: '#5aa05a'},
  potter: {skin: '#bd7a4c', hair: '#2a1c1e', top: '#c4563a', top2: '#8d3323', head: 'bun', woman: true, skirt: '#c4563a', shawl: '#f0b445', bindi: true},
  weaver: {skin: '#d29a6b', hair: '#1f1a22', top: '#6a4ba0', top2: '#45306f', head: 'veil', hc: '#8a63c4', woman: true, skirt: '#6a4ba0', shawl: '#8a63c4', bindi: true},
  fisher: {skin: '#99582f', hair: '#1b181d', top: '#2f8f93', top2: '#1d5f66', head: 'curls', beard: 'none', shawl: '#f3ead6', wide: 0.96},
  fruit: {skin: '#b9774a', hair: '#f2eee8', top: '#fbf3e2', top2: '#d3bf9d', head: 'bald', beard: 'full', shawl: '#e8853a', wide: 1.1, tall: 0.95},
  spice: {skin: '#c78a5c', hair: '#2a1b18', top: '#e0567a', top2: '#a1344f', head: 'bun', woman: true, skirt: '#2f7d7a', shawl: '#2f9a94', bindi: true},
  salt: {skin: '#8f5330', hair: '#1c1a1f', top: '#4a6fb5', top2: '#2f4a80', head: 'cap', hc: '#f3ead6', beard: 'tache'},
  buyer: {skin: '#b57144', hair: '#241a1c', top: '#2f8a5a', top2: '#1d5f3d', head: 'veil', hc: '#3fa870', woman: true, skirt: '#2f8a5a', shawl: '#3fa870', bindi: true, wide: 1.04},
  granny: {skin: '#c48a5e', hair: '#f0ece8', top: '#f7efe0', top2: '#cdbb9e', head: 'veil', hc: '#fff8ea', woman: true, skirt: '#f7efe0', shawl: '#e85f49', bindi: true, tall: 0.9},
};
export type Say = 'smile' | 'open' | 'flat' | 'o' | 'sad' | 'laugh';
type Grip = 'open' | 'hold' | 'point' | 'flat';
const Hand: React.FC<{x: number; y: number; a: number; skin: string; grip: Grip; up?: boolean}> = ({x, y, a, skin, grip, up}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(1.12 ${up ? -1.12 : 1.12})`} stroke={INK} strokeWidth={6.5} strokeLinejoin="round" strokeLinecap="round" fill={skin}>
    {grip === 'open' &&
      [-24, -8, 9, 25].map((d, i) => <path key={i} d={`M30 ${d * 0.8}Q60 ${d * 1.1 - 3} ${[82, 94, 92, 78][i]} ${d * 1.35}Q${[90, 103, 101, 86][i]} ${d * 1.35 + 7} ${[82, 93, 91, 77][i]} ${d * 1.35 + 11}Q58 ${d * 1.1 + 12} 30 ${d * 0.8 + 12}Z`} />)}
    {grip === 'flat' && [0, 1, 2].map((i) => <path key={i} d={`M24 ${-16 + i * 12}Q70 ${-20 + i * 11} 108 ${-16 + i * 9}Q118 ${-10 + i * 9} 106 ${-4 + i * 9}Q70 ${-2 + i * 10} 24 ${i * 12}Z`} />)}
    {grip === 'point' && <path d="M26 -22Q70 -26 104 -20Q114 -13 104 -7Q70 -4 26 0Z" />}
    <path d="M-10 -26Q24 -40 46 -26Q56 0 46 26Q24 36 -10 26Z" />
    {grip === 'hold' && <path d="M18 -20Q40 -12 38 4M12 -2Q32 4 32 18" fill="none" strokeWidth={5} />}
    <path d="M8 -20Q14 -52 32 -54Q46 -50 38 -34Q34 -20 36 -12Z" />
  </g>
);
/** x, y = the point between the feet; gh = the height of the painted man on screen, so nobody's size drifts. Hands are given in picture units: 0,0 between the feet, up is negative */
export const Trader: React.FC<{t: number; who: keyof typeof FOLK | string; x: number; y: number; gh: number; yaw?: number; look?: Look; say?: Say; lx?: number; ly?: number; lh?: P; rh?: P; lg?: Grip; rg?: Grip; la?: number; ra?: number; nod?: number; lean?: number; seed?: number; shadow?: boolean; hold?: React.ReactNode; bare?: boolean; go?: number}> = ({
  t, who, x, y, gh, yaw = 0, look = 'calm', say = 'smile', lx = 0, ly = 0, lh = [-270, -880], rh = [270, -880], lg = 'hold', rg = 'hold', la, ra, nod = 0, lean = 0, seed = 0, shadow = true, hold, go = 0,
}) => {
  const f = FOLK[who],
    k = gh / 1885,
    W = f.wide || 1,
    H = f.tall || 1,
    w = f.woman ? 168 : 206,
    br = sn(t, 2.9, seed) * 4,
    hatD = f.woman ? 0.96 : 1;
  const shY = -1455 + br;
  const arm = (d: number, h: P, g: Grip, ang?: number) => {
    const ax = d * (w - 40) * W,
      ay = shY + 52,
      hh: P = [h[0], h[1]],
      [q1, q2] = [ik(ax, ay, hh[0], hh[1], 310, 290, 1), ik(ax, ay, hh[0], hh[1], 310, 290, -1)],
      best = (q: [P, P]) => q[0][1] + d * q[0][0] * 0.7,
      [el, wr] = best(q1) > best(q2) ? q1 : q2, // elbows hang down and out
      a = ang ?? (Math.atan2(wr[1] - el[1], wr[0] - el[0]) * 180) / Math.PI,
      cuff: P = [mix(el[0], wr[0], 0.86), mix(el[1], wr[1], 0.86)],
      d1 = taper([[ax, ay], [mix(ax, el[0], 0.5), mix(ay, el[1], 0.5)], el, [mix(el[0], cuff[0], 0.5), mix(el[1], cuff[1], 0.5)], cuff], [60, 57, 50, 43, 41]);
    return (
      <g key={d}>
        <path d={taper([el, [mix(el[0], wr[0], 0.5), mix(el[1], wr[1], 0.5)], wr], [30, 30, 25])} fill={f.skin} stroke={INK} strokeWidth={8} />
        <Hand x={wr[0]} y={wr[1]} a={a} skin={f.skin} grip={g} up={d < 0 ? Math.abs(a) < 90 : Math.abs(a) > 90} />
        <circle cx={ax} cy={ay + 4} r={66} fill={f.top} stroke={INK} strokeWidth={9} />
        <path d={d1} fill={f.top} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <ellipse cx={ax - d * 17} cy={ay + 8} rx={64} ry={60} fill={f.top} />
        <path d={taper([[ax + 24, ay + 20], [mix(ax, el[0], 0.5) + 26, mix(ay, el[1], 0.5) + 8], [el[0] + 18, el[1] + 16]], [14, 20, 16])} fill={f.top2} opacity=".7" />
        <path d={`M${mix(el[0], cuff[0], 0.94) - 0} ${mix(el[1], cuff[1], 0.94)}L${cuff[0]} ${cuff[1]}`} stroke={f.shawl || f.top2} strokeWidth={80} opacity=".9" />
      </g>
    );
  };
  const X = (v: number, d = 1) => v + yaw * 26 * d; // features slide with the head
  const e = 0.12 * Math.abs(yaw);
  const eye = (d: number) => {
    const far = d * yaw < 0,
      rx = 21 * (1 - (far ? 0.36 : 0) * Math.abs(yaw));
    const big = look === 'shock' ? 1.25 : 1;
    return (
      <g key={d}>
        <Peep x={X(d * 40)} y={-1706} rx={rx * (big > 1 ? 1.1 : 1)} ry={21 * big} lx={lx} ly={ly} skin={f.skin} p={big > 1 ? 0.46 : 0.68} lid={look === 'sly' || look === 'flat' ? 0.42 : look === 'worry' ? 0.2 : 0.05} la={look === 'worry' ? d * -14 : 0} shut={look === 'shut' ? 1 : blink(t, seed * 0.7 + 0.2)} happy={look === 'happy'} w={0.22} lash={f.woman ? d : 0} />
        <path d={`M${X(d * 40) - 27 * (rx / 21)} ${-1744 + (big - 1) * -40}Q${X(d * 40)} ${-1762 + (big - 1) * -50} ${X(d * 40) + 27 * (rx / 21)} ${-1744 + (big - 1) * -40}`} transform={`rotate(${look === 'worry' ? d * 14 : d * 4} ${X(d * 40)} -1750)`} stroke={f.beard === 'full' ? f.hair : '#241c20'} strokeWidth={f.woman ? 9 : 14} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  const mY = -1622;
  const hem = f.woman ? -60 : -640;
  return (
    <g transform={`translate(${x} ${y}) scale(${k} ${k * H})`}>
      {shadow && <ellipse cx={0} cy={-10} rx={330} ry={38} fill="#1a0f0a" opacity=".32" />}
      <g transform={`rotate(${lean})`}>
        {/* legs */}
        {!f.woman ? (
          <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
            {[-1, 1].map((d) => {
              const st = Math.sin(t * 9 + (d > 0 ? Math.PI : 0)) * go;
              return (
                <g key={d} transform={`translate(${st * 70} ${-Math.max(0, st) * 40})`}>
                  <path d={`M${d * 78 - 30} -200L${d * 82 - 34} -50Q${d * 100 - 60} -10 ${d * 130 - 40} -6H${d * 130 + 46}Q${d * 130 + 40} -44 ${d * 84 + 34} -70L${d * 78 + 34} -200Z`} fill={f.skin} />
                  <path d={`M${d * 20 - 60} -720L${d * 96 - 92} -240Q${d * 86} -190 ${d * 96 + 88} -236L${d * 60 + 130} -720Z`} fill="#f4e7c8" />
                  <path d={`M${d * 90 - 40} -600Q${d * 100} -420 ${d * 96 + 30} -260M${d * 90 + 20} -640Q${d * 110 + 20} -480 ${d * 96 + 50} -330`} stroke="#b79f7a" strokeWidth={8} fill="none" />
                </g>
              );
            })}
          </g>
        ) : (
          <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
            <path d="M-120 -40Q-110 0 -60 -4H-10V-60ZM120 -40Q110 0 60 -4H10V-60Z" fill={f.skin} />
          </g>
        )}
        {/* neck */}
        <path d="M-52 -1640L-58 -1450Q0 -1400 58 -1450L52 -1640Z" fill={f.skin} stroke={INK} strokeWidth={9} />
        <path d="M-50 -1590Q0 -1520 50 -1590V-1560Q0 -1490 -50 -1550Z" fill="#5a2a18" opacity=".35" />
        {/* body */}
        <path
          d={
            f.woman
              ? `M${-60 * W} ${-1500 + br}C${-130 * W} ${-1488 + br} ${-w * W} ${-1470 + br} ${-w * W - 8} ${-1380 + br}L${-150 * W} -1080C-190 -960 -230 -500 -246 ${hem}Q0 ${hem + 50} 246 ${hem}C230 -500 190 -960 ${150 * W} -1080L${w * W + 8} ${-1380 + br}C${w * W} ${-1470 + br} ${130 * W} ${-1488 + br} ${60 * W} ${-1500 + br}Q0 ${-1440 + br} ${-60 * W} ${-1500 + br}Z`
              : `M${-62 * W} ${-1506 + br}C${-140 * W} ${-1490 + br} ${-w * W} ${-1470 + br} ${-w * W - 14} ${-1370 + br}L${-200 * W} -1050L${-236 * W} ${hem}Q0 ${hem + 56} ${236 * W} ${hem}L${200 * W} -1050L${w * W + 14} ${-1370 + br}C${w * W} ${-1470 + br} ${140 * W} ${-1490 + br} ${62 * W} ${-1506 + br}Q0 ${-1440 + br} ${-62 * W} ${-1506 + br}Z`
          }
          fill={f.top}
          stroke={INK}
          strokeWidth={11}
          strokeLinejoin="round"
        />
        <path d={`M${w * W - 40} ${-1420 + br}L${w * W + 8} ${-1370 + br}L${(f.woman ? 146 : 194) * W} -1050L${(f.woman ? 236 : 230) * W} ${hem}L${120 * W} ${hem + 30}Q${150 * W} -1000 ${w * W - 40} ${-1420 + br}Z`} fill={f.top2} opacity=".75" />
        <path d={`M${-w * W + 16} ${-1400 + br}Q${-190 * W} -1200 ${-176 * W} -1040`} stroke="#fff" strokeWidth={12} opacity=".28" fill="none" strokeLinecap="round" />
        {f.woman && <path d={`M-110 -1000Q-120 -500 -150 ${hem + 6}M-10 -1010Q0 -500 -20 ${hem + 22}M90 -1000Q110 -540 110 ${hem + 14}`} stroke={f.top2} strokeWidth={10} fill="none" strokeLinecap="round" />}
        {f.woman && <path d={`M-244 ${hem - 46}Q0 ${hem + 6} 244 ${hem - 46}`} stroke="#ffd86a" strokeWidth={18} fill="none" />}
        {!f.woman && !f.apron && <path d={`M0 ${-1448 + br}V-1180`} stroke={f.top2} strokeWidth={9} fill="none" strokeLinecap="round" />}
        {f.woman && <path d={`M${-150 * W} -1090Q0 -1040 ${150 * W} -1090L${158 * W} -1030Q0 -980 ${-158 * W} -1030Z`} fill={f.shawl} stroke={INK} strokeWidth={7} />}
        {f.apron && (
          <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
            <path d={`M-118 ${-1300 + br}Q0 ${-1270 + br} 118 ${-1300 + br}L170 -1040L190 -700Q0 -660 -190 -700L-170 -1040Z`} fill={f.apron} />
            <path d={`M-118 ${-1300 + br}L-74 ${-1500 + br}M118 ${-1300 + br}L74 ${-1500 + br}`} stroke={INK} strokeWidth={28} />
            <path d={`M-118 ${-1300 + br}L-74 ${-1500 + br}M118 ${-1300 + br}L74 ${-1500 + br}`} stroke={f.apron} strokeWidth={14} />
            <path d="M-96 -980H96L88 -840Q0 -816 -88 -840Z" fill="#6f3c1e" />
            <path d="M-84 -964H84" stroke="#e0b070" strokeWidth={5} strokeDasharray="14 12" />
          </g>
        )}
        {f.shawl && !f.woman && (
          <path d={`M${84 * W} ${-1506 + br}Q${150 * W} ${-1470 + br} ${146 * W} -1300L${150 * W} -930L${40 * W} -920Q${50 * W} -1240 ${30 * W} ${-1440 + br}Z`} fill={f.shawl} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        )}
        {f.woman && (
          <g>
            <path d={`M${-126 * W} ${-1486 + br}Q${-40 * W} ${-1500 + br} ${-20 * W} ${-1462 + br}L${156 * W} -1090L${40 * W} -1050Z`} fill={f.shawl} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
            <path d={`M${-108 * W} ${-1466 + br}L${60 * W} -1070`} stroke="#ffe08a" strokeWidth={12} />
          </g>
        )}
        {/* head */}
        <g transform={`translate(0 ${br}) rotate(${nod + sn(t, 4.1, seed) * 1.2} 0 -1600)`}>
          {f.head === 'veil' && <path d={`M-128 -1500C-176 -1680 -150 -1880 0 -1886C150 -1880 176 -1680 128 -1500Q60 -1450 0 -1460Q-60 -1450 -128 -1500Z`} fill={f.hc} stroke={INK} strokeWidth={10} strokeLinejoin="round" />}
          {f.head === 'bun' && <circle cx={-96 * (yaw >= 0 ? 1 : -1)} cy={-1770} r={58} fill={f.hair} stroke={INK} strokeWidth={9} />}
          {(f.head === 'bun' || f.head === 'curls' || f.head === 'short') && <path d="M-108 -1640C-136 -1800 -80 -1880 0 -1878C80 -1880 136 -1800 108 -1640Z" fill={f.hair} stroke={INK} strokeWidth={9} />}
          {[-1, 1].map((d) => (f.head === 'veil' ? null : <ellipse key={d} cx={d * 98 - yaw * 14} cy={-1688} rx={22 * (1 - (d * yaw > 0 ? 0.6 : 0) * Math.abs(yaw))} ry={34} fill={f.skin} stroke={INK} strokeWidth={8} />))}
          {f.woman && f.head !== 'veil' && [-1, 1].map((d) => <circle key={d} cx={d * 100 - yaw * 14} cy={-1640} r={12} fill="#f6bf35" stroke={INK} strokeWidth={5} />)}
          <path d={`M-94 -1770C-102 -1700 ${-92 + yaw * 8} -1640 ${-66 + yaw * 14} -1602Q${-34 + yaw * 20} -1566 ${yaw * 24} -1564Q${34 + yaw * 20} -1566 ${66 + yaw * 14} -1602C${92 + yaw * 8} -1640 102 -1700 94 -1770Q80 -1850 0 -1852Q-80 -1850 -94 -1770Z`} fill={f.skin} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <path d={`M${64 - yaw * 40} -1820Q${100 - yaw * 30} -1700 ${58 - yaw * 16} -1590Q${92} -1630 96 -1740Q92 -1790 ${64 - yaw * 40} -1820Z`} fill="#7a3a20" opacity=".26" />
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={X(d * 58)} cy={-1660} rx={17} ry={11} fill="#ef6a58" opacity=".3" />
          ))}
          <path d={`M${X(-4 + yaw * 6, 1.1)} -1706Q${X(yaw * 16, 1.3)} -1672 ${X(yaw * 20 + 2, 1.3)} -1656Q${X(yaw * 6, 1.2)} -1644 ${X(-16 + yaw * 6)} -1650`} stroke="#6d321e" strokeWidth={8} fill="none" strokeLinecap="round" />
          {f.beard === 'full' && (
            <path d={`M-94 -1700C-98 -1600 ${-70 + yaw * 14} -1500 ${yaw * 24} -1482C${70 + yaw * 14} -1500 98 -1600 94 -1700Q${84 + yaw * 6} -1650 ${X(46)} ${mY - 12}Q${X(0)} ${mY - 44} ${X(-46)} ${mY - 12}Q${-84 + yaw * 6} -1650 -94 -1700Z`} fill={f.hair} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          )}
          {/* mouth */}
          {say === 'smile' && <path d={`M${X(-27)} ${mY + 4}Q${X(0)} ${mY + 24} ${X(27)} ${mY + 4}`} stroke="#6b2430" strokeWidth={9} fill="none" strokeLinecap="round" />}
          {say === 'flat' && <path d={`M${X(-22)} ${mY + 12}H${X(22)}`} stroke="#6b2430" strokeWidth={9} fill="none" strokeLinecap="round" />}
          {say === 'sad' && <path d={`M${X(-24)} ${mY + 20}Q${X(0)} ${mY + 2} ${X(24)} ${mY + 20}`} stroke="#6b2430" strokeWidth={9} fill="none" strokeLinecap="round" />}
          {say === 'o' && <ellipse cx={X(0)} cy={mY + 14} rx={14} ry={18 + sn(t, 0.4) * 2} fill="#5a1d26" stroke={INK} strokeWidth={5} />}
          {(say === 'open' || say === 'laugh') && (
            <g>
              <path d={`M${X(-34)} ${mY - 2}Q${X(0)} ${mY + 8} ${X(34)} ${mY - 2}Q${X(28)} ${mY + (say === 'laugh' ? 48 : 34) + sn(t, 0.36, seed) * 5} ${X(0)} ${mY + (say === 'laugh' ? 48 : 36) + sn(t, 0.36, seed) * 5}Q${X(-28)} ${mY + 34} ${X(-34)} ${mY - 2}Z`} fill="#6b2430" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <path d={`M${X(-29)} ${mY + 1}Q${X(0)} ${mY + 10} ${X(29)} ${mY + 1}L${X(24)} ${mY + 11}Q${X(0)} ${mY + 19} ${X(-24)} ${mY + 11}Z`} fill="#fff" />
            </g>
          )}
          {(f.beard === 'full' || f.beard === 'tache') && (
            <path d={`M${X(0)} ${mY - 20}Q${X(30)} ${mY - 34} ${X(62)} ${mY + 8}Q${X(26)} ${mY + 10} ${X(0)} ${mY - 4}Q${X(-26)} ${mY + 10} ${X(-62)} ${mY + 8}Q${X(-30)} ${mY - 34} ${X(0)} ${mY - 20}Z`} fill={f.beard === 'full' ? '#fbf8f3' : f.hair} stroke={INK} strokeWidth={f.beard === 'full' ? 6 : 3} strokeLinejoin="round" />
          )}
          {[-1, 1].map(eye)}
          {f.bindi && <circle cx={X(0)} cy={-1760} r={9} fill="#d43a35" />}
          {/* what is on the head */}
          {(f.head === 'bun' || f.head === 'veil') && <path d={`M-96 -1740C-100 -1850 -40 -1866 ${X(0)} -1812C40 -1866 100 -1850 96 -1740C104 -1850 70 -1880 0 -1880C-70 -1880 -104 -1850 -96 -1740Z`} fill={f.hair} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
          {(f.head === 'curls' || f.head === 'short') && (
            <path d="M-108 -1730C-120 -1800 -112 -1860 -64 -1862C-50 -1904 0 -1904 14 -1880C50 -1908 94 -1880 92 -1850C124 -1830 118 -1770 106 -1730C96 -1760 92 -1784 70 -1790C48 -1766 20 -1786 6 -1800C-20 -1776 -50 -1780 -66 -1792C-90 -1780 -100 -1756 -108 -1730Z" fill={f.hair} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          )}
          {f.head === 'veil' && <path d={`M-106 -1560C-150 -1700 -130 -1860 0 -1868C130 -1860 150 -1700 106 -1560`} stroke={INK} strokeWidth={30} fill="none" />}
          {f.head === 'veil' && <path d={`M-106 -1560C-150 -1700 -130 -1860 0 -1868C130 -1860 150 -1700 106 -1560`} stroke="#ffd86a" strokeWidth={14} fill="none" />}
          {f.head === 'cap' && <path d="M-104 -1772Q-104 -1890 0 -1892Q104 -1890 104 -1772Q0 -1806 -104 -1772Z" fill={f.hc} stroke={INK} strokeWidth={9} strokeLinejoin="round" />}
          {f.head === 'turban' && (
            <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
              <path d="M-122 -1764C-160 -1850 -90 -1940 10 -1936C110 -1934 156 -1840 118 -1762C60 -1800 -50 -1806 -122 -1764Z" fill={f.hc} />
              <path d="M-128 -1782C-60 -1850 60 -1860 124 -1786M-124 -1834C-50 -1896 60 -1890 128 -1828M-40 -1926Q40 -1880 130 -1806" stroke={INK} strokeWidth={7} fill="none" opacity=".7" />
              <path d="M-96 -1868Q-60 -1916 0 -1918" stroke="#fff" strokeWidth={13} opacity=".4" fill="none" strokeLinecap="round" />
              <circle cx={X(0)} cy={-1838} r={17} fill="#f6bf35" strokeWidth={6} />
            </g>
          )}
        </g>
        {arm(-1, lh, lg, la)}
        {arm(1, rh, rg, ra)}
        {hold}
      </g>
    </g>
  );
};
/** where a hand of a trader is on screen */
export const handAt = (who: string, x: number, y: number, gh: number, h: P): P => [x + (h[0] * gh) / 1885, y + (h[1] * gh * (FOLK[who].tall || 1)) / 1885];

/* ---- goods ---- */
export type Good = 'shoes' | 'ox' | 'wheat' | 'pot' | 'cloth' | 'fish' | 'mango' | 'salt' | 'cat' | 'spice' | 'milk' | 'shell' | 'coin' | 'note' | 'code' | 'lamp' | 'honey';
/** every thing sits centred on 0,0 and is about 200 wide */
export const Thing: React.FC<{id: Good; t?: number; w?: number; x?: number; y?: number; a?: number; o?: number}> = ({id, t = 0, w = 200, x = 0, y = 0, a = 0, o = 1}) =>
  w <= 0.5 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 200})`} opacity={o} stroke={BARK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
      {id === 'shoes' && (
        <g>
          <g transform="translate(-76 18) scale(.7)">
            <ShoeShape c="#c74a37" />
          </g>
          <g transform="translate(-98 44) scale(.74)">
            <ShoeShape />
          </g>
        </g>
      )}
      {id === 'ox' && (
        <g transform="translate(0 18) scale(.62)">
          <OxHead t={t} mood="happy" yaw={0.25} />
        </g>
      )}
      {id === 'wheat' && (
        <g>
          {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(0 70) rotate(${i * 11 + sn(t, 2.4, i * 0.1) * 1.5})`}>
              <path d="M0 30V-120" stroke={BARK} strokeWidth={11} />
              <path d="M0 30V-120" stroke="#e8b84a" strokeWidth={5} />
              {[0, 1, 2, 3].map((j) => (
                <g key={j} fill="#f9d060" strokeWidth={4.5}>
                  <ellipse cx={-9} cy={-100 - j * 17 + 40} rx={8} ry={13} transform={`rotate(-24 -9 ${-60 - j * 17})`} />
                  <ellipse cx={9} cy={-100 - j * 17 + 40} rx={8} ry={13} transform={`rotate(24 9 ${-60 - j * 17})`} />
                </g>
              ))}
              <ellipse cx={0} cy={-128} rx={8} ry={14} fill="#f9d060" strokeWidth={4.5} />
            </g>
          ))}
          <path d="M-34 52Q0 66 34 52L30 78Q0 90 -30 78Z" fill="#e85f49" />
        </g>
      )}
      {id === 'pot' && (
        <g>
          <path d="M-34 -72C-34 -52 -92 -30 -92 24C-92 70 -46 88 0 88C46 88 92 70 92 24C92 -30 34 -52 34 -72Z" fill="url(#gClay)" />
          <rect x={-50} y={-92} width={100} height={26} rx={12} fill="url(#gClay)" />
          <path d="M-86 8q14 -16 29 0t29 0t29 0t29 0t29 0t24 0M-88 34Q0 54 88 34" stroke="#ffe2b0" strokeWidth={7} fill="none" />
          <path d="M-62 -14Q-76 10 -68 40" stroke="#fff" strokeWidth={10} opacity=".5" fill="none" />
        </g>
      )}
      {id === 'cloth' && (
        <g>
          <path d="M-92 -30Q-100 60 -86 74H86Q100 60 92 -30Q0 -56 -92 -30Z" fill="#7a55b5" />
          <path d="M-92 -30Q0 -6 92 -30Q0 -66 -92 -30Z" fill="#9a78d3" />
          <path d="M-94 8Q0 34 94 8M-94 40Q0 66 94 40" stroke="#ffd86a" strokeWidth={9} fill="none" />
          {[-60, -20, 20, 60].map((q) => (
            <path key={q} d={`M${q} 26l10 10l-10 10l-10 -10z`} fill="#ff9576" stroke="none" />
          ))}
        </g>
      )}
      {id === 'fish' && (
        <g transform={`rotate(${sn(t, 0.9) * 5})`}>
          <path d="M66 0L108 -44Q98 0 108 44Z" fill="#3f8fa3" />
          <path d="M-98 6Q-50 -62 20 -46Q66 -34 78 0Q66 38 20 48Q-50 62 -98 6Z" fill="#6fc3cf" />
          <path d="M-90 14Q-30 52 30 44Q62 34 76 6Q20 26 -90 14Z" fill="#e9f5ee" stroke="none" />
          <path d="M-40 -34Q-24 4 -42 38M0 -24q16 24 0 48M28 -20q14 20 0 40" fill="none" stroke="#2d6f80" strokeWidth={6} />
          <circle cx={-62} cy={-8} r={10} fill="#fff" />
          <circle cx={-62} cy={-8} r={4} fill={BARK} stroke="none" />
        </g>
      )}
      {id === 'mango' && (
        <g>
          <path d="M-10 -80C60 -100 100 -30 74 30C50 88 -30 96 -66 50C-104 0 -76 -66 -10 -80Z" fill="#ffb52e" />
          <path d="M-10 -80C-76 -66 -104 0 -66 50C-60 10 -54 -40 -10 -80Z" fill="#ff8a3a" stroke="none" />
          <path d="M34 -60Q60 -30 56 6" stroke="#fff" strokeWidth={12} opacity=".6" fill="none" />
          <path d="M-10 -80Q-6 -98 6 -106" fill="none" />
          <path d="M4 -100Q50 -132 78 -98Q40 -80 4 -100Z" fill="#6db04a" />
        </g>
      )}
      {id === 'salt' && (
        <g>
          <path d="M-88 6Q-88 84 0 84Q88 84 88 6Z" fill="url(#gWood)" />
          <path d="M-84 8Q-50 -78 0 -84Q50 -78 84 8Q0 30 -84 8Z" fill="#ffffff" />
          <path d="M10 -64Q50 -50 74 4Q40 18 8 18Q30 -20 10 -64Z" fill="#c9dbe8" stroke="none" />
          {[[-40, -20], [-14, -48], [-20, -4], [16, -20], [44, -14]].map(([u, v], i) => (
            <path key={i} d={`M${u} ${v - 7}l3 5l5 2l-5 2l-3 5l-3 -5l-5 -2l5 -2z`} fill="#9dc4dc" stroke="none" opacity={0.4 + 0.6 * Math.abs(sn(t, 1.4, i * 0.2))} />
          ))}
        </g>
      )}
      {id === 'cat' && (
        <g fill="#f0a24c">
          <path d="M56 70Q120 40 92 -20" stroke={BARK} strokeWidth={30} fill="none" />
          <path d="M56 70Q120 40 92 -20" stroke="#f0a24c" strokeWidth={16} fill="none" />
          <path d="M-58 86Q-66 6 0 0Q66 6 62 86Z" />
          <path d="M-62 -34L-60 -94L-26 -72H26L60 -94L62 -34Q62 24 0 26Q-62 24 -62 -34Z" />
          {[-26, 26].map((d) => (
            <g key={d}>
              <ellipse cx={d} cy={-34} rx={14} ry={16} fill="#e6ff9a" strokeWidth={5} />
              <ellipse cx={d} cy={-34} rx={5} ry={13} fill={BARK} stroke="none" />
            </g>
          ))}
          <path d="M-8 -12H8L0 -3Z" fill="#f08a8a" strokeWidth={4} />
          <path d="M0 -3q-8 12 -18 5M0 -3q8 12 18 5" fill="none" strokeWidth={5} />
        </g>
      )}
      {id === 'spice' && (
        <g>
          <path d="M-90 0H90L70 80H-70Z" fill="#c78a4a" />
          <path d="M-84 0Q-40 -86 0 -86Q40 -86 84 0Z" fill="#e8472f" />
          <path d="M-84 24H84M-78 52H78" stroke="#7a4a20" strokeWidth={6} />
        </g>
      )}
      {id === 'milk' && (
        <g>
          <path d="M-60 -60L-80 80Q0 96 80 80L60 -60Z" fill="url(#gGold)" />
          <ellipse cy={-60} rx={60} ry={20} fill="#fffdf6" />
        </g>
      )}
      {id === 'honey' && (
        <g>
          <path d="M-60 -50Q-84 20 -60 84H60Q84 20 60 -50Z" fill="#f6a52a" />
          <rect x={-66} y={-80} width={132} height={32} rx={12} fill="#f4e7c8" />
        </g>
      )}
      {id === 'lamp' && (
        <g>
          <path d="M-88 -4Q-60 66 10 66Q80 60 100 -16Q40 10 -88 -4Z" fill="url(#gClay)" />
          <path d={`M84 -22Q${70 + sn(t, 0.5) * 4} -70 92 -104Q118 -66 100 -22Z`} fill="#ffb52e" />
        </g>
      )}
      {id === 'shell' && <Cowrie />}
      {id === 'coin' && <Coin r={96} />}
      {id === 'note' && <Note w={230} t={t} />}
      {id === 'code' && <Code w={190} />}
    </g>
  );
/* neck and shoulders for a close-up of the head, going off to the right */
export const OxNeck: React.FC = () => (
  <g stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <path d="M10 -70C120 -90 180 -150 280 -210C380 -260 470 -220 520 -150L1100 -120V900H190C240 640 120 420 -40 150Z" fill="#f6f0e8" />
    <path d="M280 -210C380 -260 470 -220 520 -150C440 -110 350 -120 280 -210Z" fill="#b3aeb6" stroke="none" />
    <path d="M-34 160C120 420 240 640 194 896H330C360 640 220 330 40 150Z" fill="#cfc3b8" opacity=".7" stroke="none" />
    <path d="M420 60Q380 200 440 340M560 -20Q600 160 560 320" stroke="#cfc3b8" strokeWidth={8} fill="none" />
    <path d="M130 -84C208 40 196 190 74 306" stroke={INK} strokeWidth={36} fill="none" />
    <path d="M130 -84C208 40 196 190 74 306" stroke="#e2503f" strokeWidth={24} fill="none" />
    <path d="M130 -84C208 40 196 190 74 306" stroke="#ffd86a" strokeWidth={9} strokeDasharray="1 24" fill="none" />
    <path d="M70 296C44 330 40 366 26 390H122C108 366 102 330 78 296Z" fill="url(#gGold)" />
  </g>
);
export const Cowrie: React.FC = () => (
  <g>
    <path d="M-92 4C-92 -46 -40 -66 6 -64C60 -62 96 -34 94 4C96 40 56 64 4 64C-44 66 -92 48 -92 4Z" fill="url(#gShell)" />
    <path d="M-74 4Q0 -26 76 2Q0 34 -74 4Z" fill="#6b3a26" strokeWidth={5} />
    {[...Array(9)].map((_, i) => (
      <path key={i} d={`M${-54 + i * 13.5} ${-7 - 3 * Math.sin((i / 8) * Math.PI)}v7M${-54 + i * 13.5} ${15 + 3 * Math.sin((i / 8) * Math.PI)}v-7`} stroke="#fff3da" strokeWidth={7} />
    ))}
    <path d="M-62 -28Q-20 -52 30 -48" stroke="#fff" strokeWidth={10} fill="none" />
  </g>
);

/* ---- money ---- */
/** the invented mark on every coin of this film: a plain cart wheel with six spokes */
export const Wheel: React.FC<{r: number; o?: number}> = ({r, o = 1}) => (
  <g opacity={o} fill="none" strokeLinecap="round">
    {[['#fff3b8', 1.6], ['#8d5712', 0]].map(([c, d]) => (
      <g key={c as string} stroke={c as string} strokeWidth={r * 0.15} transform={`translate(${(d as number) * r * 0.02} ${(d as number) * r * 0.03})`}>
        <circle r={r} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M0 0L${Math.cos((i * Math.PI) / 3 + 0.5) * r} ${Math.sin((i * Math.PI) / 3 + 0.5) * r}`} />
        ))}
        <circle r={r * 0.2} fill={c as string} />
      </g>
    ))}
  </g>
);
export type CoinMood = 'calm' | 'happy' | 'shock' | 'sleep' | 'sly';
/** turn = 0..1 round the coin once (0 shows the wheel). face = show its face instead of the wheel; mark = how deeply it has been stamped */
export const Coin: React.FC<{t?: number; x?: number; y?: number; r: number; a?: number; turn?: number; face?: CoinMood; mark?: number; lx?: number; ly?: number; o?: number}> = ({t = 0, x = 0, y = 0, r, a = 0, turn = 0, face, mark = 1, lx = 0, ly = 0, o = 1}) => {
  const c = Math.cos(turn * Math.PI * 2),
    w = Math.max(0.07, Math.abs(c)),
    th = r * 0.16 * Math.sqrt(1 - Math.min(1, c * c)) + r * 0.05;
  if (r <= 0.5 || o <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} stroke={BARK} strokeWidth={Math.max(2.5, r * 0.055)} strokeLinejoin="round">
      <ellipse cx={th} rx={r * w} ry={r} fill="#a8640f" />
      <ellipse rx={r * w} ry={r} fill="url(#gGold)" />
      <g transform={`scale(${w} 1)`} strokeWidth={0} stroke="none">
        <circle r={r * 0.84} fill="url(#gGold2)" />
        {[...Array(20)].map((_, i) => (
          <circle key={i} cx={Math.cos((i * Math.PI) / 10) * r * 0.91} cy={Math.sin((i * Math.PI) / 10) * r * 0.91} r={r * 0.035} fill="#a8640f" />
        ))}
        {!face && <Wheel r={r * 0.5} o={mark} />}
        {face && (
          <g>
            {[-1, 1].map((d) => (
              <Peep key={d} x={d * r * 0.3} y={-r * 0.12} rx={r * 0.17} ry={r * (face === 'shock' ? 0.28 : 0.22)} lx={lx} ly={ly} skin="#f3b83a" lid={face === 'sly' ? 0.4 : 0} shut={face === 'sleep' ? 1 : blink(t, 0.2)} happy={face === 'happy'} ink="#5a3208" iris="#5a3208" w={0.24} />
            ))}
            {[-1, 1].map((d) => (
              <ellipse key={d} cx={d * r * 0.52} cy={r * 0.2} rx={r * 0.12} ry={r * 0.08} fill="#f0704a" opacity=".6" />
            ))}
            {face === 'shock' ? <ellipse cy={r * 0.38} rx={r * 0.1} ry={r * 0.14} fill="#5a1d12" /> : <path d={`M${-r * 0.24} ${r * 0.26}Q0 ${r * (face === 'sleep' ? 0.36 : 0.52)} ${r * 0.24} ${r * 0.26}`} stroke="#5a3208" strokeWidth={r * 0.075} fill="none" strokeLinecap="round" />}
          </g>
        )}
        <path d={`M${-r * 0.62} ${-r * 0.36}A${r * 0.74} ${r * 0.74} 0 0 1 ${-r * 0.1} ${-r * 0.7}`} stroke="#fff" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" opacity=".85" />
      </g>
    </g>
  );
};
/** an invented banknote: a wheel, a wavy border and nothing else. bend = how much it flaps */
export const Note: React.FC<{t?: number; x?: number; y?: number; w: number; a?: number; bend?: number; o?: number; fold?: number; ph?: number}> = ({t = 0, x = 0, y = 0, w, a = 0, bend = 0.5, o = 1, fold = 1, ph = 0}) => {
  const h = w * 0.48,
    b = Math.sin(t * 4.2 + ph * 6) * h * 0.22 * bend,
    c = Math.cos(t * 3.1 + ph * 6) * h * 0.12 * bend;
  if (o <= 0 || w <= 0.5) return null;
  const curve = (y0: number, d = 1) => `C${(-w / 6) * d} ${y0 - b} ${(w / 6) * d} ${y0 + b} ${(w / 2) * d} ${y0 + c * d}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${fold} 1)`} opacity={o} stroke={BARK} strokeWidth={Math.max(3, w * 0.02)} strokeLinejoin="round">
      <path d={`M${-w / 2} ${-h / 2 - c}${curve(-h / 2)}V${h / 2 + c}C${w / 6} ${h / 2 + b} ${-w / 6} ${h / 2 - b} ${-w / 2} ${h / 2 - c}Z`} fill="url(#gNote)" />
      <path d={`M${-w * 0.44} ${-h * 0.36 - c}C${-w / 6} ${-h * 0.36 - b} ${w / 6} ${-h * 0.36 + b} ${w * 0.44} ${-h * 0.36 + c}V${h * 0.36 + c}C${w / 6} ${h * 0.36 + b} ${-w / 6} ${h * 0.36 - b} ${-w * 0.44} ${h * 0.36 - c}Z`} fill="none" stroke="#3d8a78" strokeWidth={w * 0.014} />
      <g stroke="none">
        <circle r={h * 0.27} fill="#f4fbee" opacity=".8" />
        <Wheel r={h * 0.17} />
        {[-1, 1].map((d) => (
          <g key={d} fill="none" stroke="#3d8a78" strokeWidth={w * 0.013} strokeLinecap="round">
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${d * w * 0.24} ${h * (-0.16 + i * 0.16) + (d * c) / 2}q${d * w * 0.04} ${-h * 0.1} ${d * w * 0.08} 0t${d * w * 0.08} 0`} />
            ))}
          </g>
        ))}
      </g>
    </g>
  );
};
/** the square of dots: a random-looking pattern with a shoe in the middle. It has no corner markers, so no phone can read it */
export const Code: React.FC<{x?: number; y?: number; w: number; a?: number; show?: number; t?: number}> = ({x = 0, y = 0, w, a = 0, show = 1, t = 0}) => {
  const n = 13,
    g = (w * 0.84) / n;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <rect x={-w / 2} y={-w / 2} width={w} height={w} rx={w * 0.08} fill="#fffdf4" stroke={BARK} strokeWidth={Math.max(3, w * 0.025)} />
      {[...Array(n * n)].map((_, i) => {
        const c = i % n,
          r = Math.floor(i / n),
          mid2 = Math.abs(c - 6) < 2.6 && Math.abs(r - 6) < 2.6;
        if (mid2 || rnd(i * 1.7 + 3) < 0.44) return null;
        const p = cl(show * (n * 2) - (c + r)),
          k = 0.8 + 0.2 * Math.abs(sn(t, 1.6, (c + r) / 20));
        return <circle key={i} cx={(c - 6) * g} cy={(r - 6) * g} r={g * 0.43 * p * k} fill={(c * 3 + r * 5) % 11 === 0 ? '#e85f49' : '#17405a'} />;
      })}
      <g transform={`translate(${-w * 0.12} ${w * 0.06}) scale(${(w * 0.24 * cl(show * 2)) / 250})`}>
        <ShoeShape />
      </g>
    </g>
  );
};

/* ---- signs of thought ---- */
/** a thought: a cloud with three small bubbles that lead back to the thinker at (tx, ty) from its middle */
export const Bubble: React.FC<{t: number; a: number; b?: number; x: number; y: number; w?: number; tx: number; ty: number; children?: any; c?: string}> = ({t, a, b = 1e9, x, y, w = 340, tx, ty, children, c = '#fffaf0'}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.42) * (1 - pr(t, b - 0.18, b));
  return (
    <g>
      {[0.94, 0.8, 0.66].map((q, i) => (
        <circle key={i} cx={x + tx * q} cy={y + ty * q + sn(t, 1.8, i * 0.2) * 4} r={(9 + i * 7) * (w / 340) * popIn(t, a - 0.16 + i * 0.06, 0.2) * p} fill={c} stroke={INK} strokeWidth={6} />
      ))}
      <g transform={`translate(${x} ${y + sn(t, 3.3) * 5}) scale(${(p * w) / 340}) rotate(${sn(t, 4) * 1.4})`}>
        <path d="M-150 34A62 62 0 0 1 -128 -72A76 76 0 0 1 -28 -124A88 88 0 0 1 104 -104A74 74 0 0 1 160 -8A68 68 0 0 1 122 96A84 84 0 0 1 10 126A86 86 0 0 1 -106 106A62 62 0 0 1 -150 34Z" fill={c} stroke={INK} strokeWidth={8} />
        {children}
      </g>
    </g>
  );
};
/** half of a deal: what someone has and what they want. side 1 = the knobs point right, -1 = the holes are on the left */
export const Half: React.FC<{t: number; x: number; y: number; s?: number; side: 1 | -1; top: Good; low: Good; topSay: 'HAS' | 'WANTS'; glow?: number; a?: number; grey?: number}> = ({t, x, y, s = 1, side, top, low, topSay, glow = 0, a = 0, grey = 0}) => {
  const knob = (yy: number, k: string) => (side > 0 ? `V${yy - 26}C190 ${yy - 60} 232 ${yy - 40} 232 ${yy}C232 ${yy + 40} 190 ${yy + 60} 150 ${yy + 26}` : k),
    d =
      side > 0
        ? `M-150 -190Q-150 -210 -130 -210H150${knob(-104, '')}${knob(104, '')}V210H-130Q-150 210 -150 190Z`
        : `M150 -190Q150 -210 130 -210H-150V-130C-110 -164 -68 -144 -68 -104C-68 -64 -110 -44 -150 -78V78C-110 44 -68 64 -68 104C-68 144 -110 164 -150 130V210H130Q150 210 150 190Z`,
    c = mixCol(glow, grey);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d={d} fill={c} stroke={INK} strokeWidth={11} strokeLinejoin="round" />
      <path d={`M${side > 0 ? -140 : -66} 0H${side > 0 ? 140 : 140}`} stroke={INK} strokeWidth={5} strokeDasharray="14 12" opacity=".5" />
      {[top, low].map((g, i) => (
        <g key={i}>
          <Txt x={side > 0 ? -10 : 34} y={-168 + i * 208} s={32} c={INK}>
            {i === 0 ? topSay : topSay === 'HAS' ? 'WANTS' : 'HAS'}
          </Txt>
          <Thing id={g} t={t} w={g === 'ox' ? 112 : 132} x={side > 0 ? -10 : 34} y={-82 + i * 208 + (g === 'ox' ? 10 : 0)} />
        </g>
      ))}
    </g>
  );
};
const mixCol = (glow: number, grey: number) => (glow > 0.5 ? '#ffe27a' : grey > 0.5 ? '#d7dadf' : '#fff4dc');

/* ---- the market ---- */
/** a stall: x, y = the middle of the foot of its counter. Whoever stands behind the counter is `who`; goods lie on it */
export const Stall: React.FC<{t: number; x: number; y: number; w?: number; h?: number; c?: [string, string]; who?: any; goods?: any; cloth?: string; hang?: any; tall?: number; open?: boolean}> = ({t, x, y, open, w = 560, h = 230, c = ['#e85f49', '#fff0d6'], who, goods, cloth = '#2f8f93', hang, tall = 860}) => {
  const n = 7,
    s = (w + 90) / n;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={4} rx={w * 0.58} ry={24} fill="#1a0f0a" opacity=".34" />
      {!open && [-1, 1].map((d) => (
        <rect key={d} x={d * (w / 2 - 14) - 11} y={-tall} width={22} height={tall - 40} rx={8} fill="url(#gWood)" stroke={BARK} strokeWidth={7} />
      ))}
      {hang}
      {who}
      <g stroke={BARK} strokeWidth={7} strokeLinejoin="round">
        <rect x={-w / 2 + 10} y={-h + 10} width={w - 20} height={h - 10} rx={10} fill="url(#gWood)" />
        {[1, 2].map((i) => (
          <path key={i} d={`M${-w / 2 + 14} ${-h + 10 + (i * h) / 3}H${w / 2 - 14}`} strokeWidth={4} opacity=".6" />
        ))}
        <path d={`M${-w / 2 + 40} ${-h}Q${-w / 2 + 34} ${-h * 0.4} ${-w / 2 + 50} ${-h * 0.32}Q${-w * 0.25} ${-h * 0.18} 0 ${-h * 0.3}Q${w * 0.25} ${-h * 0.18} ${w / 2 - 50} ${-h * 0.32}Q${w / 2 - 34} ${-h * 0.4} ${w / 2 - 40} ${-h}Z`} fill={cloth} />
        <path d={`M${-w / 2 + 46} ${-h * 0.46}Q${-w * 0.25} ${-h * 0.32} 0 ${-h * 0.44}Q${w * 0.25} ${-h * 0.32} ${w / 2 - 46} ${-h * 0.46}`} stroke="#ffd86a" strokeWidth={8} fill="none" />
        <rect x={-w / 2 - 12} y={-h - 14} width={w + 24} height={30} rx={10} fill="#c48a52" />
      </g>
      {goods}
      {!open && <g stroke={BARK} strokeWidth={7} strokeLinejoin="round">
        {[...Array(n)].map((_, i) => {
          const X = -(w + 90) / 2 + i * s,
            sway = sn(t, 2.8, i * 0.06) * 5;
          return <path key={i} d={`M${X * 0.86} ${-tall - 60}H${(X + s) * 0.86}L${X + s} ${-tall + 62}Q${X + s / 2 + sway} ${-tall + 106 + sway} ${X} ${-tall + 62}Z`} fill={c[i % 2]} />;
        })}
        <path d={`M${-(w + 90) / 2} ${-tall + 58}Q0 ${-tall + 72} ${(w + 90) / 2} ${-tall + 58}`} stroke="#1a0f0a" strokeWidth={16} opacity=".16" fill="none" />
        <rect x={(-(w + 90) / 2) * 0.88} y={-tall - 76} width={(w + 90) * 0.88} height={22} rx={10} fill="#a56d3a" />
      </g>}
    </g>
  );
};
/** shoes hanging on strings in the shoemaker's stall */
export const Hung: React.FC<{t: number; xs: number[]; y?: number}> = ({t, xs, y = -770}) => (
  <g>
    {xs.map((x, i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${sn(t, 2.2, i * 0.17) * 5})`}>
        <path d={`M0 0V${96 + (i % 2) * 40}`} stroke={BARK} strokeWidth={6} />
        <g transform={`translate(-34 ${138 + (i % 2) * 40}) scale(.36) `}>
          <ShoeShape c={['url(#gCoral)', 'url(#gTeal)', '#e0a030', '#8a63c4'][i % 4]} />
        </g>
      </g>
    ))}
  </g>
);
export const Shoe: React.FC<{x: number; y: number; w?: number; a?: number; c?: string; o?: number; ghost?: boolean}> = ({x, y, w = 200, a = 0, c, o = 1, ghost}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 280}) translate(-120 0)`} opacity={o}>
    {ghost ? <path d={SHOE} {...GHOST} /> : <ShoeShape c={c} />}
  </g>
);

/* ---- things that act once ---- */
export const Moth: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => {
  const f = Math.abs(Math.sin(t * 19));
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={BARK} strokeWidth={4} strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(${d * (0.25 + 0.75 * f)} 1)`}>
          <path d="M3 -4C24 -44 66 -40 62 -10C60 8 30 12 3 4Z" fill="#d9c7a8" />
          <path d="M3 4C26 6 46 20 36 34C24 42 8 24 3 10Z" fill="#c2a981" />
          <circle cx={40} cy={-18} r={7} fill="#8d6a4a" strokeWidth={2} />
        </g>
      ))}
      <ellipse rx={7} ry={20} fill="#8d6a4a" />
      <path d="M-2 -18Q-10 -34 -18 -34M2 -18Q10 -34 18 -34" fill="none" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};
export const Flower: React.FC<{t: number; x: number; y: number; s?: number; c?: string; seed?: number; cut?: number}> = ({t, x, y, s = 1, c = '#ff9576', seed = 0, cut = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.1, seed) * 6})`} stroke={BARK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0Q8 -30 0 -60" stroke={BARK} strokeWidth={11} fill="none" />
    <path d="M0 0Q8 -30 0 -60" stroke="#6da044" strokeWidth={5} fill="none" />
    <path d="M2 -14Q26 -38 38 -26Q26 -6 2 -14Z" fill="#86bb52" />
    {cut < 0.5 && (
      <g transform="translate(0 -72)">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <ellipse key={r} cy={-16} rx={11} ry={15} transform={`rotate(${r})`} fill={c} />
        ))}
        <circle r={10} fill="#ffd86a" />
      </g>
    )}
  </g>
);
export const Heart: React.FC<{x: number; y: number; r: number; o?: number; a?: number}> = ({x, y, r, o = 1, a = 0}) => (
  <path transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 20})`} opacity={o} d="M0 16C-26 0 -20 -20 -8 -18Q0 -16 0 -8Q0 -16 8 -18C20 -20 26 0 0 16Z" fill="#f0586a" stroke={BARK} strokeWidth={3.4} strokeLinejoin="round" />
);
/** a rope between two points that hangs by `sag` */
export const Rope: React.FC<{a: P; b: P; sag?: number; w?: number}> = ({a, b, sag = 60, w = 9}) => {
  const d = `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag * 2} ${b[0]} ${b[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={w + 6} />
      <path d={d} stroke="#61749a" strokeWidth={w} />
    </g>
  );
};
/** a clay pot for keeping coins in, with a lid that lifts */
export const Pot: React.FC<{t: number; x: number; y: number; s?: number; lid?: number; inside?: any; shake?: number}> = ({t, x, y, s = 1, lid = 0, inside, shake = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 30) * shake * 3})`} stroke={BARK} strokeWidth={8} strokeLinejoin="round">
    <ellipse cy={2} rx={170} ry={20} fill="#1a0f0a" opacity=".35" stroke="none" />
    <ellipse cy={-276} rx={92} ry={24} fill="#4a1e0e" />
    {inside}
    <path d="M-92 -276C-92 -236 -176 -200 -176 -110C-176 -30 -90 0 0 0C90 0 176 -30 176 -110C176 -200 92 -236 92 -276Q0 -232 -92 -276Z" fill="url(#gClay)" />
    <path d="M-92 -276Q0 -232 92 -276L98 -252Q0 -208 -98 -252Z" fill="#e58a55" />
    <path d="M-168 -140q28 -30 56 0t56 0t56 0t56 0t56 0t56 0M-172 -90Q0 -50 172 -90" stroke="#ffe2b0" strokeWidth={10} fill="none" />
    <path d="M-120 -190Q-146 -150 -140 -100" stroke="#fff" strokeWidth={14} opacity=".45" fill="none" strokeLinecap="round" />
    <g transform={`translate(${lid * 150} ${-280 - lid * 90}) rotate(${lid * 40})`}>
      <path d="M-104 10Q-90 -36 0 -40Q90 -36 104 10Q0 34 -104 10Z" fill="url(#gClay)" />
      <circle cy={-48} r={17} fill="#e58a55" />
    </g>
  </g>
);
/** a big balance. tip = -1 (left pan down) .. 1 (right pan down). Returns with its two pans' contents */
export const Balance: React.FC<{t: number; x: number; y: number; tip: number; left?: any; right?: any; arm?: number; dial?: number; hgt?: number}> = ({x, y, tip, left, right, arm = 560, dial = 0, hgt = 760}) => {
  const an = tip * 13,
    r = (an * Math.PI) / 180,
    end = (d: number): P => [d * Math.cos(r) * arm, -hgt + d * Math.sin(r) * arm];
  const pan = (d: number, c: any) => {
    const [ex, ey] = end(d),
      py = ey + 470;
    return (
      <g key={d}>
        <g stroke={BARK} strokeWidth={13}>
          <path d={`M${ex} ${ey}L${ex - 250} ${py}M${ex} ${ey}L${ex + 250} ${py}`} />
        </g>
        <g stroke="#f6bf35" strokeWidth={6}>
          <path d={`M${ex} ${ey}L${ex - 250} ${py}M${ex} ${ey}L${ex + 250} ${py}`} />
        </g>
        <g transform={`translate(${ex} ${py})`}>
          {c}
          <path d="M-272 -6H272Q240 66 0 70Q-240 66 -272 -6Z" fill="url(#gGold)" stroke={BARK} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-230 14Q-150 44 -20 48" stroke="#fff" strokeWidth={9} opacity=".7" fill="none" strokeLinecap="round" />
          <rect x={-282} y={-18} width={564} height={22} rx={11} fill="#ffdf7a" stroke={BARK} strokeWidth={7} />
        </g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy={8} rx={290} ry={30} fill="#0a0c18" opacity=".45" />
      <g stroke={BARK} strokeWidth={9} strokeLinejoin="round">
        <path d="M-230 0Q-220 -56 -90 -70L-34 -110H34L90 -70Q220 -56 230 0Z" fill="url(#gGold)" />
        <path d={`M-24 -100L-15 ${-hgt}H15L24 -100Z`} fill="url(#gGold)" />
        <path d={`M-10 -120L-6 ${-hgt + 40}`} stroke="#fff" strokeWidth={6} opacity=".6" />
        <g transform={`translate(0 ${-hgt}) rotate(${an})`}>
          <path d={`M${-arm} -10Q${-arm * 0.5} -54 0 -34Q${arm * 0.5} -54 ${arm} -10V10Q${arm * 0.5} -8 0 26Q${-arm * 0.5} -8 ${-arm} 10Z`} fill="url(#gGold)" />
          {[-1, 1].map((d) => (
            <circle key={d} cx={d * arm} r={20} fill="#e85f49" />
          ))}
        </g>
        <g transform={`translate(0 ${-hgt})`}>
          <circle r={86} fill="#fffaf0" />
          {[...Array(9)].map((_, i) => (
            <path key={i} d="M0 -76V-62" strokeWidth={5} transform={`rotate(${-100 + i * 25})`} />
          ))}
          <path d="M-7 10L0 -58L7 10Z" fill="#e85f49" strokeWidth={4} transform={`rotate(${an * 5 + dial})`} />
          <circle r={12} fill="#1b1a24" />
        </g>
      </g>
      {pan(-1, left)}
      {pan(1, right)}
    </g>
  );
};
/** where the middle of a pan is */
export const panAt = (x: number, y: number, tip: number, d: number, arm = 560, hgt = 760): P => {
  const r = (tip * 13 * Math.PI) / 180;
  return [x + d * Math.cos(r) * arm, y - hgt + d * Math.sin(r) * arm + 470];
};
export const Phone: React.FC<{x: number; y: number; w: number; a?: number; children?: any; lit?: number}> = ({x, y, w, a = 0, children, lit = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 200})`}>
    <rect x={-100} y={-180} width={200} height={360} rx={30} fill="#1d2b3e" stroke={INK} strokeWidth={9} />
    <rect x={-84} y={-156} width={168} height={312} rx={16} fill={lit ? '#dff7f2' : '#2a3a50'} />
    <path d="M-84 60L84 -110V-140Q84 -156 68 -156H-68Q-84 -156 -84 -140Z" fill="#fff" opacity=".22" />
    {children}
  </g>
);
export const Num2: React.FC<{x: number; y: number; s: number; c?: string; children: any; edge?: string}> = ({x, y, s, c = '#fff', edge = '#0b1f33', children}) => (
  <text x={x} y={y + s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={edge} strokeWidth={s * 0.2} strokeLinejoin="round" paintOrder="stroke">
    {children}
  </text>
);

/** his purse, held upside down: there is nothing in it but a moth */
export const Purse: React.FC<{t: number; x: number; y: number; s?: number; shake?: number; full?: boolean}> = ({t, x, y, s = 1, shake = 0, full}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 24) * 12 * shake})`} stroke={BARK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    {full ? (
      <path d="M-26 0C-90 40 -80 130 0 130C80 130 90 40 26 0Q46 -30 30 -44Q0 -30 -30 -44Q-46 -30 -26 0Z" fill="url(#gCoral)" />
    ) : (
      <path d="M-44 0Q-62 60 -30 96Q-60 132 -44 150Q0 132 44 150Q60 132 30 96Q62 60 44 0Q0 -22 -44 0Z" fill="url(#gCoral)" />
    )}
    <path d={full ? 'M-28 2Q0 14 28 2' : 'M-32 96Q0 108 32 96'} stroke="#ffd86a" strokeWidth={10} fill="none" />
    {!full && <ellipse cy={146} rx={36} ry={9} fill="#4a1512" strokeWidth={5} />}
  </g>
);
/** a crab that has already found a use for its shell */
export const Crab: React.FC<{t: number; x: number; y: number; s?: number; shell?: boolean}> = ({t, x, y, s = 1, shell}) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 11)) * 5 * s}) scale(${s})`} stroke={BARK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => (
      <g key={d}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${d * 40} ${-20 + i * 8}q${d * 30} ${-14 + Math.sin(t * 22 + i * 2 + d) * 9} ${d * 42} ${22 + Math.sin(t * 22 + i * 2 + d) * 5}`} fill="none" stroke="#c8482f" strokeWidth={9} />
        ))}
        <path d={`M${d * 44} -42q${d * 34} -10 ${d * 34} -42`} fill="none" strokeWidth={12} />
        <path d={`M${d * 78} -84q${d * -26} -24 ${d * -6} -46q${d * 4} 18 ${d * 12} 20q${d * 2} -16 ${d * 14} -20q${d * 14} 26 ${d * -20} 46z`} fill="#f0734f" transform={`rotate(${Math.sin(t * 9 + d) * 9} ${d * 78} -84)`} />
        <path d={`M${d * 16} -56V-84`} strokeWidth={7} />
        <circle cx={d * 16} cy={-90} r={12} fill="#fff" />
        <circle cx={d * 16 + 4} cy={-90} r={5} fill={BARK} stroke="none" />
      </g>
    ))}
    <path d="M-58 -30Q-50 -68 0 -68Q50 -68 58 -30Q40 4 0 4Q-40 4 -58 -30Z" fill="#ee6a48" />
    <path d="M-16 -24Q0 -10 16 -24" fill="none" />
    {shell && (
      <g transform="translate(0 -128) scale(.62)">
        <Cowrie />
      </g>
    )}
  </g>
);
export const Anvil: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={BARK} strokeWidth={9} strokeLinejoin="round">
    <ellipse cy={6} rx={250} ry={24} fill="#0a0608" opacity=".5" stroke="none" />
    <path d="M-150 0Q-140 -50 -90 -60Q-60 -110 -90 -150H90Q60 -110 90 -60Q140 -50 150 0Z" fill="url(#gSteel)" />
    <path d="M-330 -236Q-250 -170 -170 -150H190L210 -236Z" fill="url(#gSteel)" />
    <rect x={-190} y={-250} width={410} height={34} rx={8} fill="#dbe4e8" />
    <path d="M-170 -240H190" stroke="#fff" strokeWidth={6} opacity=".8" />
  </g>
);
/** the grip of the hammer is at 0,0; its head is up the handle */
export const Hammer: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={BARK} strokeWidth={8} strokeLinejoin="round">
    <rect x={-15} y={-250} width={30} height={290} rx={12} fill="url(#gWood)" />
    <rect x={-86} y={-320} width={172} height={96} rx={16} fill="url(#gSteel)" />
    <path d="M-70 -304H70" stroke="#fff" strokeWidth={8} opacity=".7" />
  </g>
);
export const Sack: React.FC<{t: number; x: number; y: number; s?: number; a?: number; full?: number}> = ({t, x, y, s = 1, a = 0, full = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * (0.35 + 0.65 * full)})`} stroke={BARK} strokeWidth={9} strokeLinejoin="round">
    <ellipse cy={4} rx={230} ry={24} fill="#1a0f0a" opacity=".35" stroke="none" />
    {[...Array(9)].map((_, i) => (
      <Coin key={i} x={-88 + i * 22} y={-352 - Math.sin((i / 8) * Math.PI) * 34 + (i % 2) * 10} r={34} a={i * 23} />
    ))}
    <path d="M-110 -350C-150 -290 -230 -220 -226 -110C-222 -20 -130 0 0 0C130 0 222 -20 226 -110C230 -220 150 -290 110 -350Q0 -306 -110 -350Z" fill="#c9a26a" />
    <path d="M150 -276C214 -200 236 -120 196 -50C160 -8 90 -4 40 -4C120 -40 170 -130 150 -276Z" fill="#8d6838" opacity=".55" stroke="none" />
    <path d="M-170 -210Q-196 -150 -186 -90" stroke="#fff" strokeWidth={14} opacity=".4" fill="none" strokeLinecap="round" />
    <path d="M-124 -330Q0 -284 124 -330L112 -358Q0 -312 -112 -358Z" fill="#e85f49" />
    <g transform={`translate(0 -140) scale(${1 + sn(t, 1.7) * 0.02})`}>
      <circle r={62} fill="#f4e2b8" strokeWidth={6} />
      <Wheel r={38} />
    </g>
  </g>
);
