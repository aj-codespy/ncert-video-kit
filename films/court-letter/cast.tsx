// The cast and props of this film. The lawyer and the places are painted (pictures.json); everything else is drawn here so it can act.
import React from 'react';
import {Glow as KGlow, Pic, back, blink, cl, eio, fontFamily, hOf, makePeople, mix, mixc, pr, rnd, sc, sn, type Mood, type P, type Person} from '@kit';

export const INK = '#3a2418';
/* a glow that never picks up the outline of the group it sits in */
export const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = (p) => (
  <g stroke="none">
    <KGlow {...p} />
  </g>
); // the warm dark outline of the painted pictures
export const NAVY = '#16324a';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/* ---------------- the lawyer ---------------- */
const skin = '#d6926a',
  brow = '#2a2024';
const POSES = {
  read: {face: [377, 207, 36], skin, brow, size: 0.98, mouth: false, tilt: 4},
  stand: {face: [345, 184, 49], skin, brow, size: 1.22, mouth: false},
  walk: {face: [554, 177, 31], skin, brow, size: 1.05, mouth: false, tilt: -3},
  speak: {face: [487, 179, 35], skin, brow, size: 1.08, mouth: false, tilt: 3},
  write: {face: [497, 254, 56], skin, brow, size: 1.2, mouth: false},
  back: {face: [-999, -999, 30], skin, brow, size: 1, mouth: false},
  listen: {face: [157, 214, 40], skin, brow, size: 1.1, mouth: false, tilt: -8},
} satisfies Record<string, Person>;
export type PoseId = keyof typeof POSES;
export const {Kid, at} = makePeople(POSES as Record<PoseId, Person>, 'stand');
/* where the drawn mouth goes on each painted face: x, y, width, angle (picture pixels) */
const MOUTH: Record<PoseId, [number, number, number, number]> = {
  read: [389, 289, 30, -4],
  stand: [345, 266, 38, 0],
  walk: [553, 258, 28, -4],
  speak: [478, 262, 30, 5],
  write: [497, 343, 44, 0],
  back: [0, 0, 0, 0],
  listen: [165, 288, 30, -8],
};
const dim = (id: string): [number, number] => {
  const W = 1 / sc(id, 1);
  return [W, hOf(id, 1) * W];
};
/** the lawyer, in one of her seven poses. x, y = between her feet; gh = how tall she stands */
export const Her: React.FC<{t: number; id?: PoseId; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; talk?: number; shadow?: number}> = ({
  t, id = 'stand', x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip = false, o = 1, talk = 0, shadow = 0.28,
}) => {
  if (o <= 0) return null;
  const [W, H] = dim(id),
    k = gh / dim('stand')[1];
  const sway = sn(t, 3.3, 0.2) * 0.6;
  if (id === 'back')
    return (
      <g opacity={cl(o)} transform={`rotate(${a + sway} ${x} ${y})`}>
        <ellipse cx={x} cy={y} rx={W * k * 0.42} ry={W * k * 0.06} fill="#4a3020" opacity={shadow} />
        <g transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8) * 0.004)}) translate(${-W / 2} ${-H})`}>
          <Pic id="back" x={0} y={0} w={W} />
        </g>
      </g>
    );
  const [mx, my, mw, mr] = MOUTH[id],
    [sx, sy] = at(id, x, y, gh, mx, my, flip),
    f = POSES[id].face,
    [ex, ey] = at(id, x, y, gh, f[0], f[1], flip),
    open = talk > 0 ? Math.abs(sn(t, 0.27)) * talk : 0;
  const smile = mood === 'happy2' || mood === 'laugh' ? 1 : mood === 'worry' ? -0.6 : mood === 'shock' ? 0 : 0.45;
  return (
    <g opacity={cl(o)} transform={`rotate(${a + sway} ${x} ${y})`}>
      <ellipse cx={x} cy={y} rx={W * k * 0.42} ry={W * k * 0.06} fill="#4a3020" opacity={shadow} />
      <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} flip={flip} seed={0.3} />
      <g transform={`translate(${sx} ${sy}) scale(${flip ? -k : k} ${k}) rotate(${mr})`}>
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * mw * 1.25} cy={-mw * 0.35} rx={mw * 0.36} ry={mw * 0.2} fill="#ef6a5a" opacity={0.22} />
        ))}
        {mood === 'shock' || open > 0.15 ? (
          <ellipse cx={0} cy={2} rx={mw * (mood === 'shock' ? 0.2 : 0.3)} ry={mw * (mood === 'shock' ? 0.3 : 0.1 + open * 0.22)} fill="#6b2230" />
        ) : (
          <path d={`M${-mw / 2} ${-smile * 2}Q0 ${smile * mw * 0.42} ${mw / 2} ${-smile * 2}`} stroke="#7c2f33" strokeWidth={Math.max(4.5, mw * 0.14)} fill="none" strokeLinecap="round" />
        )}
      </g>
      {/* glass catches the light again, over the drawn eyes */}
      <g transform={`translate(${ex} ${ey}) scale(${flip ? -k : k} ${k}) rotate(${(POSES[id] as Person).tilt || 0})`} opacity={0.42 + 0.12 * sn(t, 2.2)}>
        {[-1, 1].map((d) => (
          <path key={d} d={`M${d * f[2] - f[2] * 0.55} ${-f[2] * 0.2}L${d * f[2] - f[2] * 0.15} ${-f[2] * 0.62}`} stroke="#fff" strokeWidth={f[2] * 0.16} strokeLinecap="round" />
        ))}
      </g>
    </g>
  );
};
/** a chair for `read` (she sits on nothing in the painting): drawn behind her. x, y, gh as for Her */
export const ReadChair: React.FC<{x: number; y: number; gh: number; flip?: boolean}> = ({x, y, gh, flip}) => {
  const A = (px: number, py: number) => at('read', x, y, gh, px, py, flip),
    [bx, by] = A(70, 560),
    [b2x, b2y] = A(190, 1040),
    [sx, sy] = A(110, 1010),
    [s2x, s2y] = A(720, 1060),
    [fx, fy] = A(660, 1480),
    [rx, ry] = A(140, 1480);
  return (
    <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <rect x={Math.min(rx, fx) + 10} y={ry - 26} width={Math.abs(fx - rx) - 20} height={20} rx={8} fill="#4a2c18" opacity={0.25} stroke="none" />
      <path d={`M${rx} ${ry}L${rx} ${sy}M${fx} ${fy}L${fx} ${s2y}`} stroke="#6b3d1e" strokeWidth={22} />
      <rect x={Math.min(bx, b2x) - 20} y={by - 10} width={130} height={b2y - by + 20} rx={40} fill="url(#pWood)" />
      <rect x={Math.min(bx, b2x) + 4} y={by + 16} width={82} height={b2y - by - 40} rx={26} fill="#f3d9a4" strokeWidth={4} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${Math.min(bx, b2x) + 8} ${by + 40 + i * ((b2y - by - 80) / 6)}h74`} stroke="#c8a060" strokeWidth={3} />
      ))}
      <rect x={Math.min(sx, s2x)} y={sy} width={Math.abs(s2x - sx)} height={s2y - sy + 34} rx={16} fill="url(#pWood)" />
      <rect x={Math.min(sx, s2x) + 14} y={sy + 6} width={Math.abs(s2x - sx) - 28} height={12} rx={6} fill="#f3c98e" opacity={0.5} stroke="none" />
    </g>
  );
};
/** the desk for `write`: its back edge lies on the thin dark line of the painting, so her arms and papers rest on it */
export const WriteDesk: React.FC<{x: number; y: number; gh: number; w?: number}> = ({x, y, gh, w = 2.6}) => {
  const [lx, ly] = at('write', x, y, gh, 0, 782),
    [rx] = at('write', x, y, gh, 971, 782),
    W = (rx - lx) * w,
    cx = (lx + rx) / 2,
    D = (rx - lx) * 0.42;
  return (
    <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <path d={`M${cx - W / 2} ${ly}L${cx + W / 2} ${ly}L${cx + W / 2 + 40} ${ly + D}L${cx - W / 2 - 40} ${ly + D}Z`} fill="url(#pDesk)" />
      <rect x={cx - W / 2 - 40} y={ly + D} width={W + 80} height={60} fill="#6b3d1e" />
      <path d={`M${cx - W / 2 + 30} ${ly + D * 0.3}L${cx + W / 2 - 30} ${ly + D * 0.3}`} stroke="#f6d7a6" strokeWidth={4} opacity={0.5} />
    </g>
  );
};

/* ---------------- shaded materials: one <Paint/> in every scene ---------------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pWood" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#d79a5c" />
      <stop offset=".5" stopColor="#a8622f" />
      <stop offset="1" stopColor="#6b3a1a" />
    </linearGradient>
    <linearGradient id="pDesk" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#b8733c" />
      <stop offset="1" stopColor="#d9975a" />
    </linearGradient>
    <linearGradient id="pStone" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset=".35" stopColor="#f3e6cf" />
      <stop offset=".8" stopColor="#d9c3a0" />
      <stop offset="1" stopColor="#b99c78" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".45" stopColor="#e8b03a" />
      <stop offset="1" stopColor="#9a6312" />
    </linearGradient>
    <radialGradient id="pMedal" cx=".38" cy=".3" r=".8">
      <stop offset="0" stopColor="#fffbe6" />
      <stop offset=".6" stopColor="#f6e2b0" />
      <stop offset="1" stopColor="#d8b46a" />
    </radialGradient>
    <linearGradient id="pCover" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#2f7f8f" />
      <stop offset=".6" stopColor="#1d5868" />
      <stop offset="1" stopColor="#123f4d" />
    </linearGradient>
    <linearGradient id="pPage" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#f1e2c4" />
      <stop offset=".12" stopColor="#fffaf0" />
      <stop offset=".9" stopColor="#fff6e2" />
      <stop offset="1" stopColor="#e6d2ad" />
    </linearGradient>
    <linearGradient id="pDoor" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#c27a3e" />
      <stop offset=".55" stopColor="#9a5526" />
      <stop offset="1" stopColor="#6e3816" />
    </linearGradient>
    <linearGradient id="pDoorR" x1="1" x2="0" y1="0" y2="0">
      <stop offset="0" stopColor="#c27a3e" />
      <stop offset=".55" stopColor="#9a5526" />
      <stop offset="1" stopColor="#6e3816" />
    </linearGradient>
    <radialGradient id="pDaylight" cx=".5" cy=".55" r=".6">
      <stop offset="0" stopColor="#fffef6" />
      <stop offset=".5" stopColor="#fff3c4" />
      <stop offset="1" stopColor="#ffd98a" />
    </radialGradient>
    <linearGradient id="pScroll" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff6dc" />
      <stop offset="1" stopColor="#ecd3a2" />
    </linearGradient>
    <linearGradient id="pRed" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff8a78" />
      <stop offset="1" stopColor="#c4402f" />
    </linearGradient>
  </defs>
);

/* ---------------- cut-paper people ---------------- */
type Kind = {body: string; low: string; skin: string; head: 'turban' | 'cap' | 'bun' | 'plait' | 'white' | 'hair' | 'coat'; hc: string; saree?: boolean; stick?: boolean; h?: number};
export const KINDS: Kind[] = [
  {body: '#f2b33d', low: '#fff3dc', skin: '#c9875a', head: 'turban', hc: '#e0533d'},
  {body: '#5fb7d9', low: '#f3e9d6', skin: '#b97a4e', head: 'bun', hc: '#2a2024', saree: true},
  {body: '#fff6e6', low: '#fff6e6', skin: '#a86c45', head: 'white', hc: '#f4f1ea', stick: true},
  {body: '#e86b6b', low: '#5a6f8a', skin: '#c48455', head: 'hair', hc: '#2a2024'},
  {body: '#9c7fd8', low: '#ffd36a', skin: '#c98a5e', head: 'plait', hc: '#2a2024', saree: true, h: 0.8},
  {body: '#3fae9a', low: '#f6ecd8', skin: '#b5784c', head: 'cap', hc: '#fff8ec'},
  {body: '#f08aa2', low: '#ffe3a0', skin: '#ba7b50', head: 'bun', hc: '#2a2024', saree: true},
  {body: '#7fb3e8', low: '#3a4d6a', skin: '#c4875c', head: 'hair', hc: '#2a2024', h: 0.72},
];
const grey = (c: string) => {
  const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const l = Math.round(0.3 * v[0] + 0.55 * v[1] + 0.15 * v[2]),
    g = Math.round(mix(l, 205, 0.35));
  return '#' + [g, g, Math.round(g * 0.97)].map((q) => q.toString(16).padStart(2, '0')).join('');
};
/**
 * one cut-paper person: dignified, flat, with a white paper rim and a soft shadow behind.
 * x, y = feet; h = height; k = which person; col = 0 newsprint grey .. 1 full colour; walk = how briskly they walk;
 * sit = sitting against a wall; mood: 'wait' eyes low, 'up' looks up, 'joy' smiles and waves
 */
export const Folk: React.FC<{t: number; x: number; y: number; h?: number; k?: number; col?: number; walk?: number; sit?: boolean; mood?: 'wait' | 'up' | 'joy' | 'calm'; o?: number; flip?: boolean; seed?: number; wave?: number; coat?: boolean; shirt?: string; vest?: string}> = ({
  t, x, y, h = 200, k = 0, col = 1, walk = 0, sit = false, mood = 'calm', o = 1, flip = false, seed = 0, wave = 0, coat = false, shirt, vest,
}) => {
  if (o <= 0 || h <= 1) return null;
  const K = KINDS[((k % KINDS.length) + KINDS.length) % KINDS.length],
    s = (h / 200) * (K.h || 1),
    C = (c: string) => mixc(grey(c), c, col);
  const ph = (t * 1.6 + rnd(seed + 3)) * Math.PI * 2,
    sw = Math.sin(ph) * 26 * walk,
    bob = Math.abs(Math.cos(ph)) * 4 * walk + sn(t, 3.1, rnd(seed)) * 1.2;
  const body = coat ? '#24303f' : shirt || K.body;
  const lift = mood === 'joy' ? 1 : wave;
  const armR = lift > 0 ? -150 * lift + sn(t, 0.5, seed) * 18 * lift : sw * -0.8;
  const draw = (pass: 'sh' | 'rim' | 'fill') => {
    const F = (c: string) => (pass === 'sh' ? '#3a2616' : pass === 'rim' ? '#fffaf0' : C(c)),
      st = pass === 'fill' ? INK : pass === 'rim' ? '#fffaf0' : '#3a2616',
      sw2 = pass === 'fill' ? 2.6 : pass === 'rim' ? 11 : 4;
    const P = {fill: undefined as any, stroke: st, strokeWidth: sw2, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
    if (sit)
      return (
        <g {...P}>
          <path d="M-46 -4Q-52 -34 -22 -40L22 -40Q52 -34 46 -4Q0 6 -46 -4Z" fill={F(K.low)} />
          <path d={K.saree ? 'M-26 -124Q-40 -80 -38 -36L38 -36Q40 -80 26 -124Q0 -132 -26 -124Z' : 'M-25 -124Q-34 -86 -34 -38L34 -38Q34 -86 25 -124Q0 -132 -25 -124Z'} fill={F(body)} />
          <path d="M-25 -116Q-46 -80 -26 -46M25 -116Q46 -80 26 -46" stroke={pass === 'fill' ? F(body) : st} strokeWidth={pass === 'fill' ? 14 : pass === 'rim' ? 24 : 16} fill="none" />
          <circle cx={-24} cy={-44} r={8} fill={F(K.skin)} />
          <circle cx={24} cy={-44} r={8} fill={F(K.skin)} />
          {head(F, -150)}
        </g>
      );
    return (
      <g {...P}>
        {[-1, 1].map((d) => (
          <g key={d} transform={`rotate(${d * sw} 0 -62)`}>
            <rect x={d * 9 - 7} y={-64} width={14} height={60} rx={6} fill={F(K.low)} />
            <path d={`M${d * 9 - 8} -4h18q2 6 -4 6h-14z`} fill={F('#5a3a28')} />
          </g>
        ))}
        {K.saree && !coat ? (
          <path d="M-24 -142Q-40 -70 -44 -6L44 -6Q40 -70 24 -142Q0 -150 -24 -142Z" fill={F(body)} />
        ) : (
          <path d={coat ? 'M-27 -142Q-36 -100 -36 -50L36 -50Q36 -100 27 -142Q0 -150 -27 -142Z' : 'M-26 -142Q-34 -100 -35 -56L35 -56Q34 -100 26 -142Q0 -150 -26 -142Z'} fill={F(body)} />
        )}
        {K.saree && !coat && <path d="M-22 -140Q10 -110 40 -20L30 -12Q4 -96 -26 -124Z" fill={F(K.low)} />}
        {coat && <path d="M-8 -146L0 -110L8 -146Z" fill={F('#ffffff')} />}
        {vest && <path d="M-25 -140Q-31 -100 -30 -70L-4 -70L-8 -144ZM25 -140Q31 -100 30 -70L4 -70L8 -144Z" fill={F(vest)} />}
        <g transform={`rotate(${sw * 0.8} -26 -136)`}>
          <path d="M-26 -136Q-38 -110 -34 -84" stroke={pass === 'fill' ? F(body) : st} strokeWidth={pass === 'fill' ? 13 : pass === 'rim' ? 23 : 15} fill="none" />
          <circle cx={-34} cy={-80} r={7.5} fill={F(K.skin)} />
          {K.stick && <path d="M-36 -80L-46 0" stroke={F('#8a5a32')} strokeWidth={pass === 'fill' ? 6 : 14} />}
        </g>
        <g transform={`rotate(${armR} 26 -136)`}>
          <path d="M26 -136Q38 -110 34 -84" stroke={pass === 'fill' ? F(body) : st} strokeWidth={pass === 'fill' ? 13 : pass === 'rim' ? 23 : 15} fill="none" />
          <circle cx={34} cy={-80} r={7.5} fill={F(K.skin)} />
        </g>
        {head(F, -168)}
      </g>
    );
  };
  function head(F: (c: string) => string, hy: number) {
    const hc = F(K.hc),
      sk = F(K.skin);
    return (
      <g transform={`translate(0 ${hy})`}>
        <rect x={-7} y={14} width={14} height={14} fill={sk} />
        {K.head === 'bun' && <circle cx={18} cy={-8} r={11} fill={hc} />}
        {K.head === 'plait' && <path d="M14 0Q24 24 18 46" stroke={hc} strokeWidth={9} fill="none" />}
        <circle r={21} fill={sk} />
        {K.head === 'turban' && <path d="M-23 -4Q-26 -30 0 -32Q26 -30 23 -4Q12 -14 0 -10Q-12 -14 -23 -4Z" fill={hc} />}
        {K.head === 'cap' && <path d="M-20 -8Q-20 -26 0 -26Q20 -26 20 -8Z" fill={hc} />}
        {(K.head === 'bun' || K.head === 'plait' || K.head === 'hair') && <path d="M-21 -2Q-22 -24 0 -24Q22 -24 21 -2Q12 -14 0 -14Q-12 -14 -21 -2Z" fill={hc} />}
        {K.head === 'white' && <path d="M-21 0Q-22 -22 0 -23Q22 -22 21 0Q16 -10 0 -10Q-16 -10 -21 0ZM-10 10Q0 22 10 10Q0 14 -10 10Z" fill={hc} />}
      </g>
    );
  }
  const shut = Math.max(mood === 'wait' ? 0.6 : 0, blink(t, rnd(seed) * 3)),
    ey = mood === 'up' ? -4 : mood === 'wait' ? 2 : -1;
  const hy = sit ? -150 : -168;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y - bob * s}) scale(${flip ? -s : s} ${s})`}>
      <g transform="translate(7 5)" opacity={0.22}>
        {draw('sh')}
      </g>
      {draw('rim')}
      {draw('fill')}
      <g transform={`translate(0 ${hy})`}>
        {[-7.5, 7.5].map((d) =>
          shut > 0.5 || mood === 'joy' ? (
            <path key={d} d={`M${d - 4} ${ey + 1}q4 ${mood === 'joy' ? -5 : 3} 8 0`} stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          ) : (
            <circle key={d} cx={d + 1} cy={ey} r={2.9} fill={INK} />
          ),
        )}
        <path d={mood === 'joy' ? 'M-6 8Q0 15 6 8Z' : mood === 'wait' ? 'M-4 10H4' : 'M-5 9Q0 12 5 9'} stroke={INK} strokeWidth={2.2} fill={mood === 'joy' ? '#9a3a2a' : 'none'} strokeLinecap="round" />
      </g>
    </g>
  );
};

/* ---------------- props ---------------- */
/** a tear-off wall calendar; n = how many months have gone (it may be fractional while a page flies) */
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
export const monthOf = (i: number, y0 = 1973, m0 = 0) => [MON[(((m0 + i) % 12) + 12) % 12], String(y0 + Math.floor((m0 + i) / 12))];
export const CalPage: React.FC<{i: number; w?: number; y0?: number}> = ({i, w = 200, y0 = 1973}) => {
  const [m, y] = monthOf(i, y0);
  return (
    <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <rect x={-w / 2} y={0} width={w} height={w * 1.1} rx={8} fill="#fffaf0" />
      <rect x={-w / 2} y={0} width={w} height={w * 0.34} rx={8} fill="url(#pRed)" />
      <text x={0} y={w * 0.25} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.2} fill="#fff" stroke="none">
        {m}
      </text>
      <text x={0} y={w * 0.78} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.3} fill={NAVY} stroke="none">
        {y}
      </text>
      {[0, 1, 2, 3, 4, 5].map((q) => (
        <rect key={q} x={-w * 0.36 + q * w * 0.13} y={w * 0.9} width={w * 0.07} height={w * 0.07} fill="#d9c3a0" stroke="none" />
      ))}
    </g>
  );
};
export const Calendar: React.FC<{t: number; x: number; y: number; w?: number; n: number; y0?: number}> = ({t, x, y, w = 200, n, y0 = 1973}) => {
  const i = Math.floor(n),
    q = n - i;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2 + 6} y={10} width={w} height={w * 1.1} rx={8} fill="#3a2616" opacity={0.2} />
      <CalPage i={i + 1} w={w} y0={y0} />
      {q < 0.98 && (
        <g transform={`translate(${q * w * 0.9} ${-q * w * 0.4 + q * q * w * 2}) rotate(${q * 70})`} opacity={1 - q * 0.4}>
          <CalPage i={i} w={w} y0={y0} />
        </g>
      )}
      <rect x={-w * 0.3} y={-12} width={w * 0.6} height={22} rx={8} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-26} r={9} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};
/** a balance of brass. tilt in degrees (positive: the right pan goes down) */
export const Scales: React.FC<{t: number; x: number; y: number; s?: number; tilt?: number; glow?: number}> = ({t, x, y, s = 1, tilt = 0, glow = 0}) => {
  const g = (tilt * Math.PI) / 180,
    L = 120;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
      {glow > 0 && <Glow x={0} y={-150} r={260} c="#fff1b0" o={glow} />}
      <ellipse cx={0} cy={4} rx={70} ry={10} fill="#3a2616" opacity={0.18} stroke="none" />
      <path d="M-55 0Q-50 -22 0 -24Q50 -22 55 0Z" fill="url(#pBrass)" />
      <rect x={-7} y={-170} width={14} height={150} rx={6} fill="url(#pBrass)" />
      <circle cx={0} cy={-176} r={14} fill="url(#pBrass)" />
      <g transform={`translate(0 -170) rotate(${tilt})`}>
        <rect x={-L - 6} y={-6} width={2 * L + 12} height={12} rx={6} fill="url(#pBrass)" />
      </g>
      {[-1, 1].map((d) => {
        const px = d * L * Math.cos(g),
          py = -170 + d * L * Math.sin(g);
        return (
          <g key={d}>
            <path d={`M${px} ${py}L${px - 40} ${py + 80}M${px} ${py}L${px + 40} ${py + 80}`} stroke="#8a5a1a" strokeWidth={3} fill="none" />
            <path d={`M${px - 50} ${py + 80}Q${px} ${py + 112} ${px + 50} ${py + 80}Z`} fill="url(#pBrass)" />
            <circle cx={px} cy={py} r={6} fill="#fff0b0" />
          </g>
        );
      })}
      <ellipse cx={-4} cy={-182} rx={4} ry={6} fill="#fff" opacity={0.8} stroke="none" />
    </g>
  );
};
export const Gear: React.FC<{r: number; a: number; c?: string}> = ({r, a, c = 'url(#pBrass)'}) => {
  const n = 9,
    pts: string[] = [];
  for (let i = 0; i < n * 4; i++) {
    const q = ((i / (n * 4)) * Math.PI * 2),
      R = i % 4 < 2 ? r : r * 0.78;
    pts.push(`${Math.cos(q) * R},${Math.sin(q) * R}`);
  }
  return (
    <g transform={`rotate(${a})`}>
      <polygon points={pts.join(' ')} fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <circle r={r * 0.36} fill="#fff6dc" stroke={INK} strokeWidth={4} />
      <circle r={r * 0.12} fill={INK} />
    </g>
  );
};
export const Quill: React.FC<{s?: number; a?: number}> = ({s = 1, a = 0}) => (
  <g transform={`rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 60L4 30Q30 -20 46 -66Q10 -40 -6 20Z" fill="#fffaf0" />
    <path d="M2 50Q20 -6 44 -62" stroke="#c9a46a" strokeWidth={3} fill="none" />
    <path d="M-2 62L2 70L6 62Z" fill={NAVY} />
  </g>
);
/** a big stone pillar, new and bright, with a sign of its work on a medallion. rise 0..1 grows it out of the ground at y */
export const Pillar: React.FC<{t: number; x: number; y: number; h: number; w?: number; rise?: number; sym: 'pen' | 'gear' | 'scales'; lit?: number; label?: string; spin?: number; tilt?: number}> = ({
  t, x, y, h, w = 150, rise = 1, sym, lit = 0, label, spin = 0, tilt = 0,
}) => {
  if (rise <= 0) return null;
  const id = 'pc' + Math.round(x),
    dy = (1 - rise) * (h + 120);
  return (
    <g>
      <clipPath id={id}>
        <rect x={x - w * 3} y={y - h - 600} width={w * 6} height={h + 600} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${x} ${y + dy})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <rect x={-w * 0.78} y={-60} width={w * 1.56} height={60} fill="url(#pStone)" />
          <rect x={-w * 0.66} y={-86} width={w * 1.32} height={28} fill="url(#pStone)" />
          <rect x={-w / 2} y={-h + 70} width={w} height={h - 156} fill="url(#pStone)" />
          {[-0.3, -0.1, 0.1, 0.3].map((q) => (
            <path key={q} d={`M${q * w} ${-h + 84}V${-100}`} stroke="#c8ad86" strokeWidth={4} opacity={0.8} />
          ))}
          <rect x={-w * 0.64} y={-h + 40} width={w * 1.28} height={32} fill="url(#pStone)" />
          <rect x={-w * 0.76} y={-h} width={w * 1.52} height={42} fill="url(#pStone)" />
          {label && (
            <text x={0} y={-22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.2} fill="#8a6a46" stroke="none" textLength={w * 1.3} lengthAdjust="spacingAndGlyphs">
              {label}
            </text>
          )}
          <g transform={`translate(0 ${-h * 0.6})`}>
            {lit > 0 && <Glow x={0} y={0} r={w * 1.5} c="#fff0a0" o={lit} />}
            <circle r={w * 0.42} fill="url(#pMedal)" strokeWidth={6} />
            <circle r={w * 0.34} fill="none" stroke="#d8b46a" strokeWidth={4} />
            {sym === 'pen' && <Quill s={w / 190} a={20 + sn(t, 2.6) * 4} />}
            {sym === 'gear' && <Gear r={w * 0.24} a={spin} />}
            {sym === 'scales' && <Scales t={t} x={0} y={w * 0.2} s={w / 560} tilt={tilt} />}
          </g>
        </g>
      </g>
    </g>
  );
};
/** the Constitution: a great book. open 0 shut .. 1 open flat */
export const Book: React.FC<{t: number; x: number; y: number; w: number; open: number; glow?: number}> = ({t, x, y, w, open, glow = 0}) => {
  const h = w * 0.72,
    hw = w / 2,
    q = cl(open);
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      {glow > 0 && <Glow x={0} y={0} r={w * 1.2} c="#fff4c0" o={glow} />}
      {q < 0.5 ? (
        <g transform={`scale(${1 - q * 1.6} 1)`}>
          <rect x={-hw * 0.5} y={-h / 2} width={hw} height={h} rx={10} fill="url(#pCover)" />
          <rect x={-hw * 0.5 + 16} y={-h / 2 + 16} width={hw - 32} height={h - 32} rx={6} fill="none" stroke="#f0cf78" strokeWidth={5} />
          <text x={0} y={-h * 0.06} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.05} fill="#ffe08a" stroke="none">
            THE
          </text>
          <text x={0} y={h * 0.06} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.058} fill="#ffe08a" stroke="none" textLength={hw * 0.8} lengthAdjust="spacingAndGlyphs">
            CONSTITUTION
          </text>
          <circle cx={0} cy={h * 0.24} r={w * 0.035} fill="none" stroke="#f0cf78" strokeWidth={5} />
        </g>
      ) : (
        <g>
          <path d={`M0 ${-h / 2 + 8}Q${-hw * 0.5} ${-h / 2 - 18} ${-hw} ${-h / 2}L${-hw} ${h / 2}Q${-hw * 0.5} ${h / 2 - 18} 0 ${h / 2 + 8}Z`} fill="url(#pPage)" transform={`scale(${(q - 0.5) * 2} 1)`} />
          <path d={`M0 ${-h / 2 + 8}Q${hw * 0.5} ${-h / 2 - 18} ${hw} ${-h / 2}L${hw} ${h / 2}Q${hw * 0.5} ${h / 2 - 18} 0 ${h / 2 + 8}Z`} fill="url(#pPage)" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <g key={i} opacity={cl((q - 0.6) * 3)}>
              <path d={`M${-hw * 0.85} ${-h * 0.3 + i * h * 0.1}H${-hw * 0.15}`} stroke="#b89a6a" strokeWidth={4} />
              <path d={`M${hw * 0.15} ${-h * 0.3 + i * h * 0.1}H${hw * (i === 6 ? 0.5 : 0.85)}`} stroke="#b89a6a" strokeWidth={4} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};
/** a law on a scroll. torn 0 whole .. 1 gone in pieces */
export const Scroll: React.FC<{t: number; x: number; y: number; w?: number; torn?: number; bad?: number; a?: number}> = ({t, x, y, w = 220, torn = 0, bad = 0, a = 0}) => {
  if (torn >= 1) return null;
  const h = w * 1.2;
  const bits = [...Array(12)].map((_, i) => [rnd(i * 3.1) - 0.5, rnd(i * 5.7) - 0.5]);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      {torn <= 0 ? (
        <g>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#pScroll)" />
          <rect x={-w / 2 - 16} y={-h / 2 - 22} width={w + 32} height={30} rx={15} fill="url(#pWood)" />
          <rect x={-w / 2 - 16} y={h / 2 - 8} width={w + 32} height={30} rx={15} fill="url(#pWood)" />
          <text x={0} y={-h * 0.28} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.15} fill={NAVY} stroke="none">
            NEW LAW
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${-w * 0.36} ${-h * 0.1 + i * h * 0.11}H${w * (i === 4 ? 0.1 : 0.36)}`} stroke="#b89a6a" strokeWidth={5} />
          ))}
          {bad > 0 && <path d={`M${-w * 0.4} ${h * 0.05}l${w * 0.16} ${-w * 0.08}l${w * 0.16} ${w * 0.1}l${w * 0.16} ${-w * 0.12}l${w * 0.16} ${w * 0.1}`} stroke="#e0402f" strokeWidth={9} fill="none" strokeDasharray={`${bad * 400} 400`} strokeLinecap="round" />}
        </g>
      ) : (
        bits.map(([u, v], i) => (
          <rect
            key={i}
            x={u * w + u * torn * 700 - 22}
            y={v * h + v * torn * 600 - torn * torn * 200 - 22}
            width={44}
            height={36}
            fill="url(#pScroll)"
            opacity={1 - torn}
            transform={`rotate(${torn * 400 * (rnd(i) - 0.5)} ${u * w + u * torn * 700} ${v * h + v * torn * 600})`}
          />
        ))
      )}
    </g>
  );
};
/** a tall door with a brass ring knocker. open 0..1 swings the leaves away; knock 0..1 lifts the ring */
export const Door: React.FC<{t: number; x: number; y: number; w: number; h: number; open?: number; knock?: number; light?: number; inside?: any}> = ({t, x, y, w, h, open = 0, knock = 0, light = 1, inside}) => {
  const hw = w / 2,
    arch = hw * 0.9,
    sq = Math.cos(cl(open) * Math.PI * 0.46);
  const leaf = (d: number) => {
    const ww = hw * sq;
    return (
      <g transform={`translate(${d * hw} 0) scale(${-d * sq} 1)`}>
        <path d={`M0 0V${-h + arch}Q0 ${-h} ${hw} ${-h}V0Z`} fill={d < 0 ? 'url(#pDoor)' : 'url(#pDoorR)'} />
        {[0.25, 0.5, 0.75].map((q) => (
          <path key={q} d={`M${hw * 0.12} ${-h * q}H${hw * 0.92}`} stroke="#5a2c10" strokeWidth={10} />
        ))}
        {[0.2, 0.45, 0.7].map((q) => (
          <path key={q} d={`M${hw * q} -20V${-h + arch * 0.7}`} stroke="#b06a34" strokeWidth={4} opacity={0.7} />
        ))}
        {ww > 0 && [0.25, 0.5, 0.75].map((q) => [0.2, 0.5, 0.8].map((r) => <circle key={q + '' + r} cx={hw * r} cy={-h * q} r={6} fill="#f0c860" stroke={INK} strokeWidth={2} />))}
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <path d={`M${-hw - 40} 10V${-h + arch}Q${-hw - 40} ${-h - 50} 0 ${-h - 50}Q${hw + 40} ${-h - 50} ${hw + 40} ${-h + arch}V10Z`} fill="url(#pStone)" />
      <path d={`M${-hw} 0V${-h + arch}Q${-hw} ${-h} 0 ${-h}Q${hw} ${-h} ${hw} ${-h + arch}V0Z`} fill="url(#pDaylight)" opacity={light} />
      {inside && open > 0.02 && (
        <g>
          <clipPath id="doorIn">
            <path d={`M${-hw} 0V${-h + arch}Q${-hw} ${-h} 0 ${-h}Q${hw} ${-h} ${hw} ${-h + arch}V0Z`} />
          </clipPath>
          <g clipPath="url(#doorIn)" stroke="none">
            <g transform={`translate(${-x} ${-y})`}>{inside}</g>
            <path d={`M${-hw} 0V${-h + arch}Q${-hw} ${-h} 0 ${-h}Q${hw} ${-h} ${hw} ${-h + arch}V0Z`} fill="#fff6d8" opacity={0.35 * (1 - open) + 0.15} />
          </g>
        </g>
      )}
      {open > 0.02 && <Glow x={0} y={-h * 0.45} r={w * 0.9} c="#fff6c8" o={cl(open * 1.4) * 0.9} />}
      {leaf(-1)}
      {leaf(1)}
      {open < 0.3 && (
        <g transform={`translate(${hw * 0.28 * sq} ${-h * 0.5})`}>
          <circle r={26} fill="url(#pBrass)" />
          <g transform={`rotate(${-knock * 70} 0 0)`}>
            <path d="M-34 6A34 34 0 1 0 34 6" fill="none" stroke={INK} strokeWidth={16} />
            <path d="M-34 6A34 34 0 1 0 34 6" fill="none" stroke="#f0c860" strokeWidth={9} />
          </g>
        </g>
      )}
    </g>
  );
};
/** the two wooden leaves of the prison gate, drawn over the painted ones (pinned to the painting). open 0..1 swings them in */
export const GATE = {x0: 776, x1: 1144, top: 360, spring: 520, y: 872};
export const GateLeaves: React.FC<{t: number; open: number}> = ({t, open}) => {
  const {x0, x1, top, spring, y} = GATE,
    cx = (x0 + x1) / 2,
    hw = (x1 - x0) / 2,
    sq = Math.cos(cl(open) * Math.PI * 0.47),
    shape = `M${x0} ${y}V${spring}Q${x0 + 20} ${top + 60} ${cx} ${top}Q${x1 - 20} ${top + 60} ${x1} ${spring}V${y}Z`;
  const leaf = (d: number) => (
    <g transform={`translate(${d < 0 ? x0 : x1} 0) scale(${sq} 1) translate(${d < 0 ? -x0 : -x1} 0)`}>
      <clipPath id={'gl' + d}>
        <rect x={d < 0 ? x0 : cx} y={top - 10} width={hw} height={y - top + 20} />
      </clipPath>
      <g clipPath={`url(#gl${d})`}>
        <path d={shape} fill={d < 0 ? 'url(#pDoor)' : 'url(#pDoorR)'} stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${x0 + 12 + i * 60} ${y}V${top}`} stroke="#6e3816" strokeWidth={3} opacity={0.6} />
        ))}
        {[0.12, 0.38, 0.64, 0.88].map((q) => (
          <g key={q}>
            <rect x={x0} y={mix(spring - 40, y, q) - 9} width={x1 - x0} height={18} fill="#4a3a30" stroke={INK} strokeWidth={3} />
            {[...Array(12)].map((_, i) => (
              <circle key={i} cx={x0 + 16 + i * 31} cy={mix(spring - 40, y, q)} r={4.5} fill="#c8a060" />
            ))}
          </g>
        ))}
      </g>
      <path d={`M${cx} ${top + 4}V${y}`} stroke={INK} strokeWidth={5} />
    </g>
  );
  return (
    <g>
      <path d={shape} fill="url(#pDaylight)" stroke={INK} strokeWidth={6} />
      {open > 0.01 && <Glow x={cx} y={(top + y) / 2 + 40} r={420 + 60 * open} c="#fffbe0" o={cl(open * 2)} />}
      {leaf(-1)}
      {leaf(1)}
      {open < 0.05 && <rect x={cx - 70} y={(spring + y) / 2 + 10} width={140} height={16} rx={8} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />}
    </g>
  );
};
/** a stack of case files tied with tape */
export const Files: React.FC<{x: number; y: number; n: number; w?: number; seed?: number}> = ({x, y, n, w = 170, seed = 0}) => {
  const C = ['#f2d38a', '#e9b46e', '#f6e2b0', '#d8a46a', '#eec27e'];
  const N = Math.floor(n);
  return (
    <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
      <ellipse cx={x} cy={y + 4} rx={w * 0.62} ry={12} fill="#3a2616" opacity={0.18} stroke="none" />
      {[...Array(N)].map((_, i) => {
        const dx = (rnd(i * 2.3 + seed) - 0.5) * 18,
          hh = 22 + rnd(i * 4.1 + seed) * 10,
          yy = y - [...Array(i)].reduce((s, _, j) => s + 22 + rnd(j * 4.1 + seed) * 10, 0);
        return (
          <g key={i}>
            <rect x={x - w / 2 + dx} y={yy - hh} width={w} height={hh} rx={3} fill={C[Math.floor(rnd(i + seed) * 5)]} />
            <rect x={x - 6 + dx} y={yy - hh} width={12} height={hh} fill="#c4402f" strokeWidth={2} />
          </g>
        );
      })}
    </g>
  );
};
/** a small bird folded from newspaper; flap = wing beat phase (radians) */
export const Bird: React.FC<{x: number; y: number; s?: number; flap?: number; a?: number}> = ({x, y, s = 1, flap = 0, a = 0}) => {
  const f = Math.sin(flap);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <path d={`M-10 0L${-30} ${-70 * f - 10}L30 -4Z`} fill="#e9e4d8" />
      <path d="M-60 6L0 -14L70 -30L40 0L0 22Z" fill="#f6f2e8" />
      <path d="M-60 6L-84 -20L-40 4Z" fill="#dcd6c8" />
      <path d="M70 -30L92 -46L76 -20Z" fill="#f6f2e8" />
      <path d={`M0 -4L${16} ${-80 * f - 6}L46 -6Z`} fill="#fbf8f0" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${-30 + i * 22} ${4 - i * 4}h14`} stroke="#9a9488" strokeWidth={2.5} />
      ))}
    </g>
  );
};
/** printed dots of a news photograph of the prison yard: u, v in 0..1 */
const dark = (u: number, v: number) => {
  let d = v < 0.2 ? 0.12 : v < 0.72 ? 0.42 + 0.08 * Math.sin(u * 40) * (v > 0.25 ? 1 : 0) : 0.2;
  if (u > 0.4 && u < 0.6 && v > 0.3 && v < 0.72) d = 0.78;
  [0.08, 0.16, 0.24, 0.32, 0.68, 0.76, 0.84, 0.92].forEach((c) => {
    const dx = (u - c) / 0.035,
      dy = (v - 0.6) / 0.06,
      hd = Math.hypot((u - c) / 0.022, (v - 0.52) / 0.035);
    if (dx * dx + dy * dy < 1 || hd < 1) d = 0.88;
  });
  return d;
};
export const Halftone: React.FC<{x: number; y: number; w: number; h: number; n?: number; ink?: string; paper?: string}> = ({x, y, w, h, n = 46, ink = '#4a4a52', paper = '#f7f3e8'}) => {
  const cell = w / n,
    m = Math.round(h / cell),
    dots: any[] = [];
  for (let j = 0; j < m; j++)
    for (let i = 0; i < n; i++) {
      const r = Math.sqrt(dark((i + 0.5) / n, (j + 0.5) / m)) * cell * 0.6;
      dots.push(<circle key={i + '_' + j} cx={x + (i + 0.5) * cell} cy={y + (j + 0.5) * cell} r={r} />);
    }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={paper} />
      <g fill={ink}>{dots}</g>
    </g>
  );
};
/** a newspaper lying open (fold 0) or folded in half (fold 1) */
export const Paper: React.FC<{t: number; x: number; y: number; w: number; fold?: number; a?: number; o?: number; sy?: number}> = ({t, x, y, w, fold = 0, a = 0, o = 1, sy = 1}) => {
  if (o <= 0) return null;
  const h = w * 0.68,
    hw = w / 2,
    f = cl(fold);
  const page = (side: number) => (
    <g>
      <rect x={side < 0 ? -hw : 0} y={-h / 2} width={hw} height={h} fill={side < 0 ? '#f4efe2' : '#fbf8ee'} />
      {side < 0 ? (
        <g>
          <text x={-hw * 0.5} y={-h * 0.33} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.062} fill="#2a2a30" stroke="none" textLength={hw * 0.78} lengthAdjust="spacingAndGlyphs">
            THE DAILY
          </text>
          <path d={`M${-hw * 0.92} ${-h * 0.27}H${-hw * 0.08}`} stroke="#2a2a30" strokeWidth={3} />
          <text x={-hw * 0.92} y={-h * 0.22} fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.022} fill="#2a2a30" stroke="none">
            MORNING · 1979
          </text>
          <Halftone x={-hw * 0.9} y={-h * 0.15} w={hw * 0.82} h={h * 0.34} n={30} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M${-hw * 0.9} ${h * 0.25 + i * h * 0.04}H${-hw * (i === 5 ? 0.5 : 0.08)}`} stroke="#9a968c" strokeWidth={3} />
          ))}
        </g>
      ) : (
        <g>
          {[0, 1].map((i) => (
            <rect key={i} x={hw * 0.08} y={-h * 0.4 + i * h * 0.1} width={hw * (i ? 0.6 : 0.84)} height={h * 0.06} fill="#3a3a40" stroke="none" />
          ))}
          {[...Array(12)].map((_, i) => (
            <path key={i} d={`M${hw * 0.08 + (i % 2) * hw * 0.44} ${-h * 0.14 + Math.floor(i / 2) * h * 0.08}H${hw * (0.48 + (i % 2) * 0.44)}`} stroke="#9a968c" strokeWidth={3} />
          ))}
        </g>
      )}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(1 ${sy}) rotate(${a})`} opacity={o} stroke={INK} strokeWidth={3}>
      <rect x={-hw + 10} y={-h / 2 + 12} width={w * (1 - f * 0.5)} height={h} fill="#3a2616" opacity={0.16} stroke="none" />
      {f >= 0.5 && <g transform={`scale(${1 - 2 * f} 1)`}><rect x={0} y={-h / 2} width={hw} height={h} fill="#e9e3d4" /></g>}
      {page(-1)}
      {f < 0.5 && <g transform={`scale(${1 - 2 * f} 1)`}>{page(1)}</g>}
      <path d={`M0 ${-h / 2}V${h / 2}`} stroke="#c8c2b4" strokeWidth={3} />
    </g>
  );
};
/** a big counting number, digits rolling */
export const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/** a teacup that steams */
export const Cup: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    {[0, 1, 2].map((i) => {
      const q = ((t * 0.4 + i / 3) % 1);
      return <path key={i} d={`M${-14 + i * 14} ${-60 - q * 90}q${10 * sn(t, 1.6, i)} -18 0 -36`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.55 * Math.sin(q * Math.PI)} strokeLinecap="round" />;
    })}
    <ellipse cx={0} cy={4} rx={70} ry={14} fill="#fffaf0" />
    <path d="M-44 -54H44Q40 0 0 2Q-40 0 -44 -54Z" fill="#fffaf0" />
    <path d="M44 -44Q70 -44 62 -24Q56 -12 38 -16" fill="none" strokeWidth={7} />
    <ellipse cx={0} cy={-54} rx={44} ry={9} fill="#b0703a" />
    <path d="M-30 -30Q-26 -14 -12 -8" stroke="#5fb7d9" strokeWidth={6} fill="none" />
  </g>
);
export type {P};
export const ease = eio;
