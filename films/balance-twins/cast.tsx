// The cast, props and sets of this film. People and places are painted (pictures.json); money, machines and books are drawn here so they can act.
// Colours never change meaning: debit = left = blue, credit = right = marigold.
import React from 'react';
import {Arc, Eye, Face, KFace, Laugh, Layer, Pic, Place, back, blink, cl, ei, eio, eo, fontFamily, hOf, mix, pr, rnd, sc, sn, sweat, type Mood, type P, type View} from '@kit';

export const INKY = '#241a2a',
  DR = '#1f74dc',
  CR = '#f29a05',
  ROSE = '#d81e5b',
  NAVY = '#17304a',
  COCOA = '#7a4528',
  PAPER = '#fffaf0';
export type T = {t: number};
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.38) => (t < a ? 0 : pr(t, a, a + d, back));
/** a hop: up and down once, starting at a */
export const hop = (t: number, a: number, h = 46, d = 0.42) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI) * h);
/** hopping for as long as it lasts */
export const hops = (t: number, per: number, h: number, ph = 0) => Math.abs(sn(t, per * 2, ph)) * h;
/** 1200000 written the Indian way */
export const inr = (n: number) => {
  const s = String(Math.round(n)),
    tail = s.slice(-3),
    head = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return '₹' + (head ? head + ',' + tail : tail);
};

export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="cGold" cx=".36" cy=".28" r=".85">
      <stop offset="0" stopColor="#fff3b0" />
      <stop offset=".45" stopColor="#ffcf3e" />
      <stop offset="1" stopColor="#e8930f" />
    </radialGradient>
    <linearGradient id="cSteel" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".4" stopColor="#dbe6ee" />
      <stop offset=".62" stopColor="#a9bccb" />
      <stop offset="1" stopColor="#e6eef4" />
    </linearGradient>
    <linearGradient id="cBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffeeb0" />
      <stop offset=".5" stopColor="#e3ac45" />
      <stop offset="1" stopColor="#ae7722" />
    </linearGradient>
    <linearGradient id="cBrassH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffeeb0" />
      <stop offset=".45" stopColor="#e3ac45" />
      <stop offset="1" stopColor="#a9721f" />
    </linearGradient>
    <linearGradient id="cBlue" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#6db1ff" />
      <stop offset=".5" stopColor="#2f84ea" />
      <stop offset="1" stopColor="#1757b0" />
    </linearGradient>
    <linearGradient id="cMari" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd36a" />
      <stop offset=".5" stopColor="#f9ab1c" />
      <stop offset="1" stopColor="#d87d00" />
    </linearGradient>
    <linearGradient id="cRose" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff6d9b" />
      <stop offset=".45" stopColor="#e2306c" />
      <stop offset="1" stopColor="#ab1147" />
    </linearGradient>
    <linearGradient id="cSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d6ecfa" />
      <stop offset=".5" stopColor="#9fcbe8" />
      <stop offset="1" stopColor="#6ba3cb" />
    </linearGradient>
    <linearGradient id="cPaper" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf6" />
      <stop offset="1" stopColor="#f6ead2" />
    </linearGradient>
    <linearGradient id="cWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e2b27c" />
      <stop offset="1" stopColor="#a86f3c" />
    </linearGradient>
    <linearGradient id="cSack" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f5e4c0" />
      <stop offset="1" stopColor="#cfa973" />
    </linearGradient>
    <linearGradient id="cShoe" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4c5672" />
      <stop offset=".35" stopColor="#20283c" />
      <stop offset="1" stopColor="#0e1220" />
    </linearGradient>
    <linearGradient id="cLilac" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e9d6fb" />
      <stop offset="1" stopColor="#a987d0" />
    </linearGradient>
    <filter id="cSoft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="9" />
    </filter>
  </defs>
);

/* ================= people ================= */
type FaceSpec = {k: 'front' | 'side'; f: [number, number, number]; size?: number; tilt?: number; skin: string; brow: string; m?: P};
const HER = {skin: '#dc9a67', brow: '#120f16'},
  NAN = {skin: '#d2976c', brow: '#9b9aa0'},
  HIM = {skin: '#d49062', brow: '#120f16'};
const FACES = {
  sweep: {k: 'front', f: [382, 152, 28], size: 1.02, ...HER},
  accuse: {k: 'side', f: [386, 146, 0], m: [402, 200], size: 1.05, ...HER},
  gasp: {k: 'front', f: [216, 152, 34], size: 1.08, ...HER},
  shoes: {k: 'front', f: [178, 186, 32], size: 1.0, ...HER},
  welcome: {k: 'front', f: [430, 146, 29], size: 1.02, ...HER},
  naniread: {k: 'front', f: [266, 153, 28], size: 0.92, tilt: 9, ...NAN},
  nanipoint: {k: 'side', f: [362, 147, 0], m: [374, 200], size: 0.92, ...NAN},
  nanilook: {k: 'front', f: [147, 163, 30], size: 0.92, tilt: -17, ...NAN},
  guilty: {k: 'front', f: [264, 150, 32], size: 1.08, ...HIM},
  relief: {k: 'front', f: [236, 146, 30], size: 1.05, tilt: 4, ...HIM},
} satisfies Record<string, FaceSpec>;
export type Who = keyof typeof FACES;
const W = (id: string) => 1 / sc(id, 1),
  H = (id: string) => hOf(id, 1) * W(id),
  RULER = 1236;
/** a point of a person's picture, on the screen */
export const at = (id: Who, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const k = gh / RULER;
  return [x + (flip ? -1 : 1) * (px - W(id) / 2) * k, y - (H(id) - py) * k];
};
const Lens: React.FC<{x: number; y: number; rx?: number; ry?: number; a?: number}> = ({x, y, rx = 24, ry = 24, a = 0}) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${a} ${x} ${y})`} fill="#e9b793" stroke="#3a2a22" strokeWidth={6} />
);
export const Man: React.FC<{
  t: number; id: Who; x: number; y: number; gh?: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; sq?: number; shut?: number; tint?: number; seed?: number; shadow?: boolean; behind?: any; front?: any;
}> = ({t, id, x, y, gh = 720, mood = 'calm', lx = 0, ly = 0, a = 0, flip, o = 1, sq = 0, shut = 0, tint = 0, seed = 0.5, shadow = true, behind, front}) => {
  if (o <= 0) return null;
  const s: FaceSpec = FACES[id],
    k = gh / RULER,
    w = W(id),
    h = H(id),
    z = s.size || 1,
    L = flip ? -lx : lx,
    him = id === 'guilty' || id === 'relief',
    nan = id.startsWith('nani');
  return (
    <g opacity={cl(o)}>
      {shadow && <ellipse cx={x} cy={y - 4} rx={gh * 0.2} ry={gh * 0.022} fill="#5b3b63" opacity={0.22} />}
      <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.1, seed) * 0.35}) scale(${(flip ? -k : k) * (1 + sq * 0.5)} ${k * (1 - sq) * (1 + sn(t, 2.6, seed) * 0.005)}) translate(${-w / 2} ${-h})`}>
        {behind}
        <Pic id={id} x={0} y={0} w={w} />
        {id === 'naniread' && <Lens x={294} y={158} rx={21} ry={23} a={8} />}
        {id === 'nanilook' && <Lens x={121} y={170} rx={21} ry={23} a={-14} />}
        {tint > 0 && <ellipse cx={264} cy={158} rx={52} ry={74} fill="#3f95ff" opacity={tint * 0.7} filter="url(#cSoft)" />}
        <g transform={`translate(${s.f[0]} ${s.f[1]}) rotate(${s.tilt || 0}) scale(${z})`}>
          {s.k === 'front' ? (
            <KFace t={t} cx={0} cy={0} g={s.f[2] / z} mood={mood} lx={L} ly={ly} skin={nan ? '#e9b793' : s.skin} bc={s.brow} mouth shut={shut} seed={seed} mc="#7c2f33" />
          ) : (
            <g>
              <Eye x={0} y={0} r={mood === 'shock' ? 14 : 12} ry={mood === 'shock' ? 22 : 18} lx={L * 0.7 + 0.35} ly={ly} p={mood === 'shock' ? 0.42 : 0.66} skin={nan ? '#e9b793' : s.skin} closed={mood === 'laugh' || mood === 'happy' ? 1 : Math.max(shut, blink(t, seed))} happy={mood === 'laugh' || mood === 'happy'} brow={nan ? null : [0.55, mood === 'sly' ? 16 : mood === 'worry' ? -16 : -4, 2]} bc={s.brow} line="#1c1c33" />
              {mood === 'shock' ? (
                <ellipse cx={(s.m![0] - s.f[0]) / z - 2} cy={(s.m![1] - s.f[1]) / z} rx={7} ry={11} fill="#6b2230" />
              ) : (
                <path d={`M${(s.m![0] - s.f[0]) / z - 20} ${(s.m![1] - s.f[1]) / z - (mood === 'worry' ? -3 : 5)}q12 ${mood === 'worry' ? -8 : 8} 25 ${mood === 'worry' ? 3 : 2}`} stroke="#7c2f33" strokeWidth={5} fill="none" strokeLinecap="round" />
              )}
            </g>
          )}
        </g>
        {him && (
          <path
            transform={`translate(${s.f[0]} ${s.f[1] + 31 * z}) rotate(${s.tilt || 0})`}
            d={`M0 0C-6 -8 -18 -8 -34 ${2 + sn(t, 1.3) * 1.4}C-20 4 -8 5 0 3C8 5 20 4 34 ${2 - sn(t, 1.3) * 1.4}C18 -8 6 -8 0 0Z`}
            fill="#15111a"
          />
        )}
        {id === 'guilty' && mood === 'worry' && [0, 1, 2].map((i) => <g key={i}>{sweat(t, [196, 332, 214][i], [92, 100, 60][i], 9, i)}</g>)}
        {front}
      </g>
    </g>
  );
};
/** the running joke: until the shoes give the answer, the waiter is always somewhere, looking guilty */
export const Peek: React.FC<{t: number; x: number; y: number; gh?: number; up?: number; id: string; a?: number; lx?: number; ly?: number; mood?: Mood; flip?: boolean; w?: number; who?: Who; show?: number}> = ({t, x, y, gh = 560, up = 1, id, a = 0, lx = 0, ly = 0, mood = 'worry', flip, w = 0.5, who = 'guilty', show: sh = 330}) => {
  if (up <= 0) return null;
  const k = gh / RULER,
    show = sh * k * up;
  return (
    <g>
      <clipPath id={id}>
        <rect x={x - gh * w} y={y - 700} width={gh * w * 2} height={700} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Man t={t} id={who} x={x} y={y + H(who) * k - show} gh={gh} mood={mood} a={a} lx={lx} ly={ly} flip={flip} shadow={false} />
      </g>
    </g>
  );
};
/** the broom, drawn behind the sweeping fists (picture coordinates of "sweep") */
export const Broom: React.FC<T & {go?: number}> = ({t, go = 1}) => (
  <g transform={`rotate(${sn(t, 0.9) * 2.2 * go} 566 380)`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <rect x={555} y={210} width={20} height={850} rx={10} fill="url(#cWood)" />
    <path d="M520 1050H610L640 1220Q565 1246 490 1220Z" fill="#f3cf7c" />
    <rect x={516} y={1034} width={98} height={34} rx={10} fill="url(#cRose)" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${534 + i * 15} 1080L${512 + i * 26} 1218`} strokeWidth={4} stroke="#b98228" />)}
  </g>
);

/* ================= words and amounts ================= */
/** a big word: strong colour, white edge, thin navy line round it */
export const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 120, c = ROSE, r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.36, back) * (1 - pr(t, b - 0.2, b, ei)),
    e = {textAnchor: 'middle' as const, y: s * 0.36, fontFamily, fontWeight: 800, fontSize: s, strokeLinejoin: 'round' as const};
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 3}) rotate(${r + sn(t, 4.3) * 0.4}) scale(${Math.max(p, 0.001)})`}>
      <text {...e} stroke={NAVY} strokeWidth={s * 0.29} fill={NAVY}>{children}</text>
      <text {...e} stroke="#fff" strokeWidth={s * 0.18} fill="#fff">{children}</text>
      <text {...e} fill={c}>{children}</text>
    </g>
  );
};
export const Say: React.FC<{x: number; y: number; s: number; c?: string; children: any; anchor?: any; o?: number}> = ({x, y, s, c = NAVY, children, anchor = 'middle', o = 1}) => (
  <text stroke="none" x={x} y={y + s * 0.36} textAnchor={anchor} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} opacity={o}>{children}</text>
);
const wide = (s: string) => [...s].reduce((n, ch) => n + (/[MWmw₹]/.test(ch) ? 0.86 : /[iIl.,:!' ]/.test(ch) ? 0.34 : /[A-Z0-9]/.test(ch) ? 0.72 : 0.6), 0);
/** words on a white card */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; bg?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 46, c = NAVY, bg = PAPER, r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.34, back) * (1 - pr(t, b - 0.2, b, ei)),
    w = wide(children) * s + s * 1.2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + sn(t, 3.7) * 0.5}) scale(${Math.max(p, 0.001)})`}>
      <rect x={-w / 2 + 6} y={-s * 0.82 + 9} width={w} height={s * 1.64} rx={s * 0.4} fill="#4a3560" opacity={0.25} />
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.64} rx={s * 0.4} fill={bg} stroke={c === '#fff' ? '#fff' : c} strokeWidth={5} />
      <Say x={0} y={0} s={s} c={c}>{children}</Say>
    </g>
  );
};

/* ================= money ================= */
export type Feel = 'glad' | 'calm' | 'shock' | 'tired' | 'worry' | 'dizzy' | 'proud';
const CoinFace: React.FC<{t: number; r: number; feel: Feel; lx?: number; ly?: number; seed?: number; glasses?: boolean}> = ({t, r, feel, lx = 0, ly = 0, seed = 0, glasses}) => {
  const e = feel === 'shock' ? 1.25 : 1,
    shut = feel === 'glad' || feel === 'proud' ? 1 : blink(t, seed);
  return (
    <g>
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * r * 0.3} ${-r * 0.3})`}>
          {shut > 0.7 ? (
            <path d={`M${-r * 0.14} ${r * 0.04}Q0 ${feel === 'glad' || feel === 'proud' ? -r * 0.18 : r * 0.12} ${r * 0.14} ${r * 0.04}`} stroke={INKY} strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />
          ) : (
            <>
              <ellipse rx={r * 0.17 * e} ry={r * 0.21 * e * (feel === 'tired' ? 0.6 : 1)} fill="#fff" stroke={INKY} strokeWidth={r * 0.035} />
              <circle cx={lx * r * 0.07} cy={ly * r * 0.09} r={r * 0.1} fill={INKY} />
              <circle cx={lx * r * 0.07 + r * 0.035} cy={ly * r * 0.09 - r * 0.04} r={r * 0.03} fill="#fff" />
            </>
          )}
          {(feel === 'worry' || feel === 'tired') && <path d={`M${-d * r * 0.17} ${-r * 0.33}L${d * r * 0.15} ${-r * 0.24}`} stroke={INKY} strokeWidth={r * 0.06} strokeLinecap="round" />}
        </g>
      ))}
      {glasses && (
        <g fill="none" stroke="#8a5a10" strokeWidth={r * 0.07}>
          {[-1, 1].map((d) => <circle key={d} cx={d * r * 0.3} cy={-r * 0.3} r={r * 0.25} />)}
          <path d={`M${-r * 0.06} ${-r * 0.32}Q0 ${-r * 0.4} ${r * 0.06} ${-r * 0.32}`} />
        </g>
      )}
      {feel === 'shock' ? (
        <ellipse cy={r * 0.06} rx={r * 0.08} ry={r * 0.1} fill={INKY} />
      ) : feel === 'glad' || feel === 'proud' ? (
        <path d={`M${-r * 0.17} ${-r * 0.03}Q0 ${r * 0.27} ${r * 0.17} ${-r * 0.03}Z`} fill="#8a2338" stroke={INKY} strokeWidth={r * 0.035} strokeLinejoin="round" />
      ) : feel === 'worry' || feel === 'tired' || feel === 'dizzy' ? (
        <path d={`M${-r * 0.13} ${r * 0.08}q${r * 0.065} ${-r * 0.1} ${r * 0.13} 0t${r * 0.13} 0`} stroke={INKY} strokeWidth={r * 0.055} fill="none" strokeLinecap="round" />
      ) : (
        <path d={`M${-r * 0.12} ${r * 0.02}Q0 ${r * 0.13} ${r * 0.12} ${r * 0.02}`} stroke={INKY} strokeWidth={r * 0.055} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
/** the flat of a coin, centred: 1 coin of the crowd is always ₹10,000 */
export const Disc: React.FC<{t: number; r: number; feel?: Feel; lx?: number; ly?: number; seed?: number; glasses?: boolean; bow?: boolean}> = ({t, r, feel = 'calm', lx, ly, seed = 0, glasses, bow}) => (
  <g>
    <circle cy={r * 0.07} r={r} fill="#b8690b" stroke={INKY} strokeWidth={r * 0.07} />
    <circle r={r} fill="url(#cGold)" stroke={INKY} strokeWidth={r * 0.07} />
    <circle r={r * 0.84} fill="none" stroke="#c97f10" strokeWidth={r * 0.045} strokeDasharray={`${r * 0.09} ${r * 0.075}`} />
    <path d={`M${-r * 0.66} ${-r * 0.36}A${r * 0.76} ${r * 0.76} 0 0 1 ${-r * 0.1} ${-r * 0.75}`} stroke="#fff" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" opacity={0.85} />
    <CoinFace t={t} r={r} feel={feel} lx={lx} ly={ly} seed={seed} glasses={glasses} />
    <Say x={0} y={r * 0.5} s={r * 0.56} c="#9a5806">₹</Say>
    {bow && <path d={`M0 ${-r * 0.92}L${-r * 0.46} ${-r * 1.28}V${-r * 0.66}ZM0 ${-r * 0.92}L${r * 0.46} ${-r * 1.28}V${-r * 0.66}Z`} fill="url(#cRose)" stroke={INKY} strokeWidth={r * 0.06} strokeLinejoin="round" />}
  </g>
);
/** a coin of the crowd with little legs, standing on y */
export const Mini: React.FC<{t: number; x: number; y: number; r?: number; feel?: Feel; lx?: number; ly?: number; seed?: number; glasses?: boolean; bow?: boolean; up?: number; go?: number; arms?: number; a?: number}> = ({t, x, y, r = 40, feel = 'calm', lx, ly, seed = 0, glasses, bow, up = 0, go = 0, arms = 0, a = 0}) => {
  if (r <= 1) return null;
  const ph = (t * 2.3 + rnd(seed * 3.1)) * Math.PI * 2,
    b = up + Math.abs(Math.sin(ph)) * r * 0.12 * go;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx={r * cl(1 - up / 700, 0.3)} ry={r * 0.16} fill="#5b3b63" opacity={0.25 * cl(1 - up / 500, 0.2)} />
      <g transform={`translate(0 ${-b}) rotate(${a})`}>
        {[-1, 1].map((d) => {
          const q = go ? Math.sin(ph + (d > 0 ? Math.PI : 0)) : 0,
            fx = d * r * 0.3 + q * r * 0.3 * go;
          return (
            <g key={d} stroke={INKY} strokeLinecap="round" fill="none">
              <path d={`M${d * r * 0.3} ${-r * 0.5}L${fx} ${-r * 0.06}`} strokeWidth={r * 0.13} />
              <path d={`M${fx - r * 0.05} ${-r * 0.05}h${r * 0.2}`} strokeWidth={r * 0.17} />
              <path d={`M${d * r * 0.92} ${-r * 1.2}Q${d * r * 1.3} ${-r * mix(1.0, 1.6, arms)} ${d * r * 1.22} ${-r * mix(0.62, 2.05, arms) + sn(t, 0.5, seed + d) * 5 * arms}`} strokeWidth={r * 0.11} />
            </g>
          );
        })}
        <g transform={`translate(0 ${-r * 1.34})`}>
          <Disc t={t} r={r} feel={feel} lx={lx} ly={ly} seed={seed} glasses={glasses} bow={bow} />
        </g>
      </g>
    </g>
  );
};
/* one shoe of the Rupee: seen from behind (heel towards us) or from the side (toe to the right) */
const Boot: React.FC<{side: -1 | 1; view: 'back' | 'side'; r: number}> = ({side, view, r}) =>
  view === 'back' ? (
    <g stroke={INKY} strokeWidth={r * 0.05} strokeLinejoin="round">
      <path d={`M${-r * 0.25} 0Q${-r * 0.3} ${-r * 0.36} 0 ${-r * 0.4}Q${r * 0.3} ${-r * 0.36} ${r * 0.25} 0Z`} fill={side < 0 ? 'url(#cBlue)' : 'url(#cMari)'} />
      <rect x={-r * 0.27} y={-r * 0.1} width={r * 0.54} height={r * 0.12} rx={r * 0.05} fill="#fff" />
      <path d={`M0 ${-r * 0.38}V${-r * 0.12}`} strokeWidth={r * 0.035} opacity={0.5} />
      <path d={`M${-r * 0.13} ${-r * 0.28}q${r * 0.03} ${-r * 0.06} ${r * 0.08} ${-r * 0.06}`} stroke="#fff" strokeWidth={r * 0.045} fill="none" strokeLinecap="round" opacity={0.8} />
    </g>
  ) : (
    <g stroke={INKY} strokeWidth={r * 0.05} strokeLinejoin="round">
      <path d={`M${-r * 0.22} 0V${-r * 0.36}H${r * 0.1}Q${r * 0.16} ${-r * 0.24} ${r * 0.4} ${-r * 0.2}Q${r * 0.54} ${-r * 0.14} ${r * 0.52} 0Z`} fill={side < 0 ? 'url(#cBlue)' : 'url(#cMari)'} />
      <rect x={-r * 0.24} y={-r * 0.09} width={r * 0.78} height={r * 0.12} rx={r * 0.05} fill="#fff" />
      <path d={`M${r * 0.1} ${-r * 0.27}l${r * 0.1} ${-r * 0.02}`} stroke="#fff" strokeWidth={r * 0.045} strokeLinecap="round" opacity={0.8} />
    </g>
  );
/** the hero. Its heels point at us (view "back") and the coin is turned round on its legs, so that its left foot is on our left, always.
 *  In the "side" view it walks to the right: the far leg is the left one (blue), the near leg the right one (marigold). */
export const Rupee: React.FC<{
  t: number; x: number; y: number; r?: number; view?: 'back' | 'side'; feel?: Feel; lx?: number; ly?: number; go?: number; pace?: number; up?: number; tuck?: number; liftL?: number; liftR?: number; a?: number; arms?: number; spin?: number; sq?: number; armL?: number; armR?: number; shade?: boolean; children?: any;
}> = ({t, x, y, r = 110, shade = true, view = 'back', feel = 'calm', lx = 0, ly = 0, go = 0, pace = 1.7, up = 0, tuck = 0, liftL = 0, liftR = 0, a = 0, arms = 0, spin = 1, sq = 0, armL = 0, armR = 0, children}) => {
  const ph = t * pace * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * r * 0.1 * go,
    foot = (d: -1 | 1): [number, number, number] => {
      const q = ph + (d > 0 ? Math.PI : 0),
        lift = Math.max(0, Math.cos(q)) * r * 0.24 * go + (d < 0 ? tuck * r * 0.52 + liftL * r : liftR * r);
      return view === 'back' ? [d * r * 0.4, -lift, 0] : [d * r * 0.06 + Math.sin(q) * r * 0.42 * go - (d < 0 ? tuck * r * 0.42 : 0), -lift, d < 0 ? tuck * 55 : 0];
    },
    order: (-1 | 1)[] = [-1, 1];
  return (
    <g transform={`translate(${x} ${y})`}>
      {shade && <ellipse rx={r * 0.95 * cl(1 - up / 900, 0.3)} ry={r * 0.14} fill="#5b3b63" opacity={0.26} />}
      <g transform={`translate(0 ${-up}) rotate(${a}) scale(${1 + sq * 0.4} ${1 - sq})`}>
        {order.map((d) => {
          const [fx, fy, rot] = foot(d),
            hx = d * r * (view === 'back' ? 0.36 : 0.16);
          return (
            <g key={d}>
              <path d={`M${hx} ${-r * 1.0 - bob}Q${(hx + fx) / 2 + r * 0.1 * (view === 'side' ? 1 : d)} ${(-r + fy) / 2} ${fx} ${fy - r * 0.26}`} stroke={INKY} strokeWidth={r * 0.17} fill="none" strokeLinecap="round" />
              <path d={`M${hx} ${-r * 1.0 - bob}Q${(hx + fx) / 2 + r * 0.1 * (view === 'side' ? 1 : d)} ${(-r + fy) / 2} ${fx} ${fy - r * 0.26}`} stroke="#ffd766" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" />
              <g transform={`translate(${fx} ${fy}) rotate(${rot})`}>
                <Boot side={d} view={view} r={r} />
              </g>
            </g>
          );
        })}
        {[-1, 1].map((d) => {
          const u = Math.max(arms, d < 0 ? armL : armR),
            sw = Math.sin(ph + (d > 0 ? 0 : Math.PI)) * r * 0.16 * go,
            hx = d * r * mix(1.3, 1.32, u) + sw,
            hy = -r * mix(1.25, 2.75, u) - bob + (u ? sn(t, 0.55, d) * r * 0.05 : 0);
          return (
            <g key={d}>
              <path d={`M${d * r * 0.9} ${-r * 1.75 - bob}Q${d * r * 1.42} ${-r * mix(1.7, 1.9, u) - bob} ${hx} ${hy}`} stroke={INKY} strokeWidth={r * 0.15} fill="none" strokeLinecap="round" />
              <path d={`M${d * r * 0.9} ${-r * 1.75 - bob}Q${d * r * 1.42} ${-r * mix(1.7, 1.9, u) - bob} ${hx} ${hy}`} stroke="#ffd766" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />
              <circle cx={hx} cy={hy} r={r * 0.15} fill="#fff" stroke={INKY} strokeWidth={r * 0.045} />
            </g>
          );
        })}
        <g transform={`translate(0 ${-r * 1.8 - bob}) scale(${spin} 1)`}>
          <Disc t={t} r={r} feel={feel} lx={lx} ly={ly} seed={3} />
          {feel === 'dizzy' && [0, 1, 2].map((i) => <Star5 key={i} x={Math.cos(t * 4 + i * 2.1) * r * 0.9} y={-r * 1.15 + Math.sin(t * 4 + i * 2.1) * r * 0.2} r={r * 0.15} />)}
          {feel === 'tired' && [0, 1].map((i) => <g key={i}>{sweat(t, (i ? 0.75 : -0.8) * r, -r * 0.5, r * 0.09, i)}</g>)}
        </g>
        {children}
      </g>
    </g>
  );
};
const Star5: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <path transform={`translate(${x} ${y}) scale(${r})`} d="M0-1L.29-.4.95-.31.48.15.59.81 0 .5-.59.81-.48.15-.95-.31-.29-.4Z" fill="#ffd23a" stroke={INKY} strokeWidth={0.14} strokeLinejoin="round" />
);

/* ================= footprints ================= */
/** the Rupee's print from above, toes up. side -1 = left = blue */
export const Print: React.FC<{x: number; y: number; s?: number; side: -1 | 1; a?: number; o?: number; c?: string; flat?: number; edge?: boolean}> = ({x, y, s = 1, side, a = 0, o = 1, c, flat = 1, edge = true}) =>
  o <= 0 || s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(1 ${flat}) rotate(${a}) scale(${s * -side} ${s})`} opacity={cl(o)}>
      <g fill={c || (side < 0 ? DR : CR)} stroke={edge ? '#fff' : 'none'} strokeWidth={edge ? 6 : 0} strokeLinejoin="round">
        <path d="M-26 -18C-34 -52 -20 -78 4 -78C30 -78 36 -50 28 -20C25 -8 -23 -6 -26 -18Z" />
        <path d="M-22 6H24Q30 52 2 54Q-26 52 -22 6Z" />
      </g>
      <path d="M-14 -56H18M-18 -42H22M-18 -28H22M-12 22H14M-10 36H12" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
    </g>
  );
/** her print, toes up: slim, pointed, with a heart on the heel */
export const ShoePrint: React.FC<{x: number; y: number; s?: number; side: -1 | 1; a?: number; o?: number; c?: string; hc?: string; flat?: number; glow?: number}> = ({x, y, s = 1, side, a = 0, o = 1, c = COCOA, hc = '#ffe3ec', flat = 1, glow = 0}) =>
  o <= 0 || s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(1 ${flat}) rotate(${a}) scale(${s * -side} ${s})`} opacity={cl(o)}>
      <path d="M-20 -14C-32 -50 -16 -92 8 -92C30 -90 32 -48 22 -14C16 -6 -14 -6 -20 -14Z" fill={c} />
      <path d="M-22 14C-24 6 24 6 24 14C30 58 16 64 1 64C-16 64 -28 56 -22 14Z" fill={c} />
      <path d="M-10 -60Q4 -68 16 -56M-14 -44Q4 -52 20 -42M-14 -28Q4 -36 20 -27" stroke="#fff" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.3} />
      <path d="M1 54C-22 40 -18 20 -6 20C-1 20 1 25 1 28C1 25 4 20 9 20C21 20 24 40 1 54Z" fill={hc} stroke={glow ? ROSE : 'none'} strokeWidth={glow * 4} transform={`translate(1 37) scale(${1 + glow * 0.18}) translate(-1 -37)`} />
    </g>
  );
/** spilled cocoa on a floor */
export const Spill: React.FC<{x: number; y: number; s?: number; flat?: number}> = ({x, y, s = 1, flat = 0.42}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * flat})`}>
    <path d="M-300 10C-330 -90 -210 -110 -160 -140C-90 -200 40 -150 90 -170C200 -190 330 -90 300 -10C330 70 220 90 160 140C60 190 -40 130 -110 160C-230 170 -290 110 -300 10Z" fill="#8f5634" />
    <path d="M-250 0C-270 -70 -170 -90 -130 -112C-70 -160 40 -120 80 -134C170 -150 270 -70 246 -10C268 56 180 70 130 112C50 150 -30 100 -90 126C-190 136 -240 84 -250 0Z" fill="#a4673f" />
    {[...Array(46)].map((_, i) => {
      const g = rnd(i) * 6.28,
        q = 200 + rnd(i * 3) * 190;
      return <circle key={i} cx={Math.cos(g) * q} cy={Math.sin(g) * q * 0.62} r={3 + rnd(i * 5) * 8} fill={i % 3 ? '#8f5634' : '#6d3d22'} />;
    })}
  </g>
);

/* ================= the café's things ================= */
/** the cash box, standing on y. open 0..1, coins = how full it looks */
export const CashBox: React.FC<{t: number; x: number; y: number; s?: number; open?: number; mood?: Mood; lx?: number; ly?: number; shrug?: number; face?: boolean; children?: any}> = ({t, x, y, s = 1, open = 0, mood = 'calm', lx = 0, ly = 0, shrug = 0, face = true, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={2} rx={210} ry={18} fill="#5b3b63" opacity={0.25} stroke="none" />
    <g transform={`translate(0 ${-shrug * 12})`}>
      <path d={`M-186 -190L-160 ${-190 - open * 150}H160L186 -190Z`} fill="#86b6da" />
      {open > 0.05 && <path d={`M-168 -196L-146 ${-186 - open * 132}H146L168 -196Z`} fill="#5f94bd" strokeWidth={4} />}
      {children}
      <g transform={`translate(0 ${-open * 3})`} opacity={cl(1 - open * 6)}>
        <path d="M-196 -186Q-196 -246 -140 -246H140Q196 -246 196 -186Z" fill="url(#cSky)" />
        <path d={`M-52 -246q0 ${-34 - shrug * 14} 52 ${-34 - shrug * 14}t52 ${34 + shrug * 14}`} fill="none" strokeWidth={20} />
        <path d={`M-52 -246q0 ${-34 - shrug * 14} 52 ${-34 - shrug * 14}t52 ${34 + shrug * 14}`} fill="none" stroke="url(#cBrass)" strokeWidth={10} />
        <path d="M-166 -222H60" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
      </g>
    </g>
    <path d="M-200 -190H200V-22Q200 0 178 0H-178Q-200 0 -200 -22Z" fill="url(#cSky)" />
    <path d="M-200 -190H200V-168H-200Z" fill="url(#cBrass)" strokeWidth={5} />
    {[-178, 178].map((d) => [-146, -28].map((e) => <circle key={d + e} cx={d} cy={e} r={7} fill="url(#cBrass)" strokeWidth={3} />))}
    <path d="M-184 -148V-40" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.55} />
    {face ? (
      <g transform="translate(0 -84)">
        <g stroke="none"><Face t={t} r={96} mood={mood} lx={lx} ly={ly} skin="#a9d0ea" ink={INKY} seed={2} gap={0.56} /></g>
      </g>
    ) : (
      <Lock t={t} x={0} y={-92} s={0.62} shrug={shrug} />
    )}
  </g>
);
export const Lock: React.FC<{t: number; x: number; y: number; s?: number; shrug?: number; mood?: Mood; lx?: number}> = ({t, x, y, s = 1, shrug = 0, mood = 'calm', lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round">
    <path d="M-52 -50V-92Q-52 -146 0 -146Q52 -146 52 -92V-50" fill="none" strokeWidth={36} />
    <path d="M-52 -50V-92Q-52 -146 0 -146Q52 -146 52 -92V-50" fill="none" stroke="url(#cSteel)" strokeWidth={22} />
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 90} ${10 - shrug * 26}Q${d * 130} ${20 - shrug * 60} ${d * 150} ${30 - shrug * 74}`} fill="none" strokeWidth={13} strokeLinecap="round" />
        <circle cx={d * 152} cy={32 - shrug * 78} r={13} fill="#fff" strokeWidth={5} />
      </g>
    ))}
    <rect x={-96} y={-58 - shrug * 6} width={192} height={150} rx={30} fill="url(#cBrass)" />
    <path d={`M-72 ${-36 - shrug * 6}H36`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
    <g transform={`translate(0 ${14 - shrug * 6})`}>
      <g stroke="none"><Face t={t} r={78} mood={mood} lx={lx} skin="#eec266" ink={INKY} seed={1} gap={0.5} /></g>
    </g>
  </g>
);
/** the coffee machine: two dials for eyes, a spout for a nose, steam for a temper. Stands on y, about 520 x 470 */
export type MMood = 'calm' | 'shock' | 'hiss' | 'proud' | 'innocent' | 'nap';
export const Machine: React.FC<{t: number; x: number; y: number; s?: number; mood?: MMood; lx?: number; ly?: number; steam?: number; o?: number; leaf?: number; bare?: boolean}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, ly = 0, steam = 0.3, leaf = 0, bare}) => {
  const shake = mood === 'hiss' ? Math.sin(t * 60) * 3 : 0,
    big = mood === 'shock' || mood === 'hiss' ? 1.12 : 1,
    shut = mood === 'proud' ? 1 : mood === 'nap' ? 1 : blink(t, 0.7);
  return (
    <g transform={`translate(${x + shake * s} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
      {!bare && <ellipse cy={2} rx={270} ry={20} fill="#5b3b63" opacity={0.25} stroke="none" />}
      {!bare &&
        [-1, 1].map((d) =>
          [...Array(6)].map((_, i) => {
            const q = (t * (0.5 + steam * 0.7) + i / 6 + (d > 0 ? 0.08 : 0)) % 1;
            return <circle key={d + '' + i} cx={d * (262 + q * 150 * (0.4 + steam) + sn(t, 1.7, i) * 10)} cy={-300 - q * 190} r={(16 + q * 56) * (0.4 + steam * 0.8)} fill="#fff" stroke="none" opacity={cl(steam * 1.6) * (1 - q) * 0.85} />;
          }),
        )}
      {[-1, 1].map((d) => (
        <rect key={d} x={d * 180 - 26} y={-26} width={52} height={26} rx={6} fill="url(#cShoe)" />
      ))}
      {/* rail with cups on top */}
      <path d="M-196 -432V-456H196V-432" fill="none" stroke={INKY} strokeWidth={14} />
      <path d="M-196 -432V-456H196V-432" fill="none" stroke="url(#cBrass)" strokeWidth={7} />
      {[-130, -58, 60, 132].map((q, i) => (
        <g key={q} transform={`translate(${q} -418)`}>
          <path d="M-28 -40H28L22 0H-22Z" fill={i % 2 ? '#fff' : '#ffd3e1'} strokeWidth={5} />
          <path d="M27 -32q18 2 14 16q-4 10 -18 8" fill="none" strokeWidth={5} />
        </g>
      ))}
      <rect x={-250} y={-420} width={500} height={394} rx={46} fill="url(#cSteel)" />
      <path d="M-250 -372Q-250 -420 -204 -420H204Q250 -420 250 -372V-352H-250Z" fill="url(#cRose)" />
      <path d="M-214 -396H70" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      <Say x={0} y={-386} s={0.01}>{''}</Say>
      {/* dials */}
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 112} -262) scale(${big})`}>
          <circle r={66} fill="url(#cBrass)" />
          <circle r={54} fill="#fff" strokeWidth={4} />
          {[...Array(9)].map((_, i) => <path key={i} d="M0 -48V-38" strokeWidth={4} stroke={i > 6 ? ROSE : '#8a9bab'} transform={`rotate(${-120 + i * 30})`} />)}
          {shut > 0.7 ? (
            <path d={mood === 'nap' ? 'M-26 4Q0 22 26 4' : 'M-26 10Q0 -22 26 10'} fill="none" strokeWidth={10} strokeLinecap="round" />
          ) : (
            <g transform={`translate(${lx * 18} ${ly * 18})`}>
              <circle r={mood === 'shock' ? 14 : 22} fill={INKY} stroke="none" />
              <circle cx={8} cy={-8} r={7} fill="#fff" stroke="none" />
            </g>
          )}
          {mood === 'innocent' && <path d={`M-44 ${-78 - (d > 0 ? 10 : 0)}q44 -26 88 0`} fill="none" strokeWidth={10} strokeLinecap="round" />}
          {mood === 'hiss' && <path d={d < 0 ? 'M-44 -96L40 -72' : 'M44 -96L-40 -72'} fill="none" strokeWidth={12} strokeLinecap="round" />}
        </g>
      ))}
      {/* group head and spout: the nose and mouth */}
      <path d="M-62 -196H62L48 -150H-48Z" fill="url(#cBrass)" />
      <path d="M-18 -150V-122H-34V-104M18 -150V-122H34V-104" fill="none" strokeWidth={15} />
      <path d="M-18 -150V-122H-34V-104M18 -150V-122H34V-104" fill="none" stroke="#c6d3dd" strokeWidth={6} />
      <path d="M62 -178H128" strokeWidth={26} strokeLinecap="round" />
      <path d="M64 -178H126" stroke="#5a3a28" strokeWidth={14} strokeLinecap="round" />
      {(mood === 'proud' || mood === 'innocent' || mood === 'calm') && <path d={mood === 'innocent' ? 'M-150 -150q12 -10 24 0' : 'M-160 -160Q-140 -138 -116 -156'} fill="none" strokeWidth={8} strokeLinecap="round" />}
      {mood === 'shock' && <ellipse cx={-140} cy={-148} rx={13} ry={18} fill={INKY} />}
      {/* tray */}
      <rect x={-212} y={-72} width={424} height={30} rx={10} fill="url(#cBrass)" />
      {[...Array(13)].map((_, i) => <path key={i} d={`M${-192 + i * 32} -66V-48`} strokeWidth={5} opacity={0.55} />)}
      {/* steam wands */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 250} -300H${d * 280}Q${d * 296} -300 ${d * 292} -270L${d * 276} -150`} fill="none" strokeWidth={17} strokeLinecap="round" />
          <path d={`M${d * 250} -300H${d * 280}Q${d * 296} -300 ${d * 292} -270L${d * 276} -150`} fill="none" stroke="#dbe6ee" strokeWidth={7} strokeLinecap="round" />
        </g>
      ))}
      {leaf > 0 && (
        <g transform={`translate(0 -452) scale(${leaf})`}>
          <path d="M-34 0H34L26 -44H-26Z" fill="#d9764a" transform="scale(1 -1) translate(0 -2) scale(1 -1)" />
          {[-46, -16, 16, 46].map((q, i) => <path key={q} d={`M0 -40Q${q * 0.6 - 16} ${-110 - (i % 2) * 24} ${q * 1.5} ${-140 - (i % 2) * 24}Q${q * 1.2 + 20} -90 0 -40Z`} fill={i % 2 ? '#4fa66a' : '#7bc47f'} strokeWidth={5} />)}
        </g>
      )}
    </g>
  );
};
/** a marble table with two rose chairs, about 520 x 290, standing on y */
export const Tables: React.FC<{x: number; y: number; s?: number; bare?: boolean}> = ({x, y, s = 1, bare}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    {!bare && <ellipse cy={0} rx={250} ry={16} fill="#5b3b63" opacity={0.22} stroke="none" />}
    {[-1, 1].map((d) => (
      <g key={d} transform={`scale(${d} 1)`}>
        <path d="M108 -120L92 0M196 -120L214 0" strokeWidth={15} />
        <path d="M108 -120L92 0M196 -120L214 0" stroke="url(#cBrassH)" strokeWidth={7} />
        <path d="M184 -128Q190 -278 226 -286Q258 -286 246 -230L212 -124Z" fill="url(#cRose)" />
        <path d="M206 -146Q212 -240 230 -262" stroke="#ff9dbd" strokeWidth={6} fill="none" strokeLinecap="round" />
        <rect x={88} y={-148} width={130} height={34} rx={16} fill="url(#cRose)" />
      </g>
    ))}
    <path d="M-13 -200H13L20 -20H-20Z" fill="url(#cBrassH)" />
    <path d="M-72 0Q0 -44 72 0Z" fill="url(#cBrass)" />
    <ellipse cy={-206} rx={146} ry={26} fill="#d8d0de" />
    <ellipse cy={-218} rx={146} ry={26} fill="#fff" />
    <path d="M-96 -222Q-30 -206 10 -226T96 -218" stroke="#cfc3d6" strokeWidth={4} fill="none" />
    <path d="M-16 -224q-4 -34 0 -42h32q4 8 0 42z" fill="#bfe0f2" strokeWidth={5} />
    <path d="M0 -266q-26 -28 -10 -44q18 6 10 44q4 -44 26 -40q8 22 -26 40z" fill="#ff7fa8" strokeWidth={4} />
  </g>
);
/** a sack of beans and a tower of cups, about 400 x 250 */
export const Beans: React.FC<{x: number; y: number; s?: number; bare?: boolean}> = ({x, y, s = 1, bare}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    {!bare && <ellipse rx={200} ry={14} fill="#5b3b63" opacity={0.22} stroke="none" />}
    <path d="M-184 -6Q-206 -120 -160 -168Q-172 -196 -154 -204H-34Q-16 -196 -28 -168Q18 -120 -4 -6Q-94 10 -184 -6Z" fill="url(#cSack)" />
    <ellipse cx={-94} cy={-200} rx={62} ry={18} fill="#6b3b22" />
    {[...Array(11)].map((_, i) => (
      <g key={i} transform={`translate(${-142 + (i % 6) * 19} ${-206 - (i > 5 ? 10 : 0) - (i % 2) * 5}) rotate(${i * 41})`}>
        <ellipse rx={12} ry={8.5} fill="#8a4d2c" strokeWidth={3} />
        <path d="M-9 0Q0 4 9 0" strokeWidth={2.4} fill="none" />
      </g>
    ))}
    <g transform="translate(-94 -92)">
      <ellipse rx={34} ry={24} fill="#8a4d2c" strokeWidth={4} transform="rotate(-24)" />
      <path d="M-28 12Q0 -10 28 -12" strokeWidth={4} fill="none" />
    </g>
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${108 + (i % 2) * 5} ${-i * 58})`}>
        <ellipse cy={-6} rx={62} ry={10} fill="#fff" strokeWidth={5} />
        <path d="M-44 -60H44Q42 -10 20 -8H-20Q-42 -10 -44 -60Z" fill={['#fff', '#ffd3e1', '#cfe6f6', '#fff'][i]} />
        <path d="M42 -50q26 0 22 20q-6 16 -28 12" fill="none" strokeWidth={6} />
      </g>
    ))}
  </g>
);
/** coins turn over and become a thing: each coin flips and shows its own tile of it. `cols*rows` coins of ₹10,000 */
export const Become: React.FC<{t: number; a: number; d?: number; id: string; x: number; y: number; w: number; h: number; cols: number; rows: number; r?: number; from: (i: number) => P; thing: any; whole: any; land?: number}> = ({t, a, d = 1, id, x, y, w, h, cols, rows, r = 40, from, thing, whole, land = 0.5}) => {
  const n = cols * rows,
    done = a + d + 0.3;
  if (t > done) return <g transform={`translate(${x} ${y}) scale(${1 + hop(t, done, 0.1, 0.35)} ${1 - hop(t, done, 0.08, 0.35)}) translate(${-x} ${-y})`}>{whole}</g>;
  const tw = w / cols,
    th = h / rows;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const c = i % cols,
          q = Math.floor(i / cols),
          [fx, fy] = from(i),
          X = x - w / 2 + (c + 0.5) * tw,
          Y = y - h + (q + 0.5) * th,
          s = a - land + (i / n) * land * 0.5,
          p = pr(t, s, s + land * 0.75, eio),
          cx = mix(fx, X, p),
          cy = mix(fy, Y, p) - Math.sin(p * Math.PI) * 170,
          f = pr(t, a + ((c + (rows - 1 - q)) / (cols + rows)) * d, a + ((c + (rows - 1 - q)) / (cols + rows)) * d + 0.34, lin),
          k = Math.abs(Math.cos(f * Math.PI));
        return f < 0.5 ? (
          <g key={i} transform={`translate(${cx} ${cy}) scale(${Math.max(k, 0.02)} 1)`}>
            <Disc t={t} r={mix(r, Math.min(tw, th) * 0.5, p)} feel={p > 0 ? 'glad' : 'calm'} seed={i} />
          </g>
        ) : (
          <g key={i} transform={`translate(${X} 0) scale(${Math.max(k, 0.02)} 1) translate(${-X} 0)`}>
            <clipPath id={id + i}>
              <rect x={X - tw / 2 - 1} y={Y - th / 2 - 1} width={tw + 2} height={th + 2} />
            </clipPath>
            <g clipPath={`url(#${id + i})`}>
              <rect x={X - tw / 2} y={Y - th / 2} width={tw} height={th} fill="#fff6d8" opacity={0.75} />
              {thing}
            </g>
            <rect x={X - tw / 2} y={Y - th / 2} width={tw} height={th} fill="none" stroke="#ffcf3e" strokeWidth={6 * (1 - pr(t, done - 0.3, done))} />
          </g>
        );
      })}
    </g>
  );
};
/** the notebook as a character, standing open on y */
export const Book: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; a?: number; text?: string; children?: any}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, a = 0, text, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <ellipse rx={190} ry={16} fill="#5b3b63" opacity={0.25} stroke="none" />
    <path d="M-196 -270L0 -248L196 -270V-10L0 12L-196 -10Z" fill="url(#cRose)" />
    <path d="M-180 -276Q-90 -290 0 -252V-4Q-90 -40 -180 -22Z" fill="url(#cPaper)" strokeWidth={5} />
    <path d="M180 -276Q90 -290 0 -252V-4Q90 -40 180 -22Z" fill="url(#cPaper)" strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-160 ${-70 + i * 14 - 6}Q-90 ${-86 + i * 14} -20 ${-52 + i * 14}M160 ${-70 + i * 14 - 6}Q90 ${-86 + i * 14} 20 ${-52 + i * 14}`} strokeWidth={3} stroke="#9fc0dc" fill="none" />)}
    <g transform="translate(0 -176)">
      <g stroke="none"><Face t={t} r={110} mood={mood} lx={lx} skin="#fbf3e2" ink={INKY} seed={4} gap={0.6} /></g>
    </g>
    {text && (
      <g>
        <rect x={-150} y={-90} width={300} height={74} rx={16} fill="#fff" strokeWidth={5} />
        <Say x={0} y={-53} s={48}>{text}</Say>
      </g>
    )}
    {children}
  </g>
);
/** the notebook held open in somebody's hands: we see its covers */
export const Cover: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <path d="M-150 -118L-6 -88L150 -128L146 -10L0 26L-146 0Z" fill="#fff" strokeWidth={5} />
    <path d="M-160 -104L0 -70L160 -114L154 4L0 42L-154 14Z" fill="url(#cRose)" />
    <path d="M0 -70V42" strokeWidth={8} />
    <path d="M-120 -66L-40 -50V-20L-120 -36Z" fill="#ffd3e1" strokeWidth={4} />
  </g>
);
export const Magnifier: React.FC<{x: number; y: number; s?: number; a?: number; children?: any; id: string}> = ({x, y, s = 1, a = 0, children, id}) => (
  <g transform={`translate(${x} ${y})`}>
    <clipPath id={id}>
      <circle r={150 * s} />
    </clipPath>
    <g transform={`rotate(${a})`} stroke={INKY} strokeWidth={6}>
      <rect x={-19 * s} y={150 * s} width={38 * s} height={200 * s} rx={18 * s} fill="url(#cWood)" />
      <rect x={-24 * s} y={150 * s} width={48 * s} height={44 * s} rx={8 * s} fill="url(#cBrass)" />
    </g>
    <circle r={150 * s} fill="#f4fbff" />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle r={156 * s} fill="none" stroke={INKY} strokeWidth={30 * s} />
    <circle r={156 * s} fill="none" stroke="url(#cBrass)" strokeWidth={18 * s} />
    <path d={`M${-104 * s} ${-56 * s}A${118 * s} ${118 * s} 0 0 1 ${-40 * s} ${-110 * s}`} stroke="#fff" strokeWidth={13 * s} fill="none" strokeLinecap="round" opacity={0.85} />
  </g>
);
/** the café cat, which has seen everything */
export const Cat: React.FC<{t: number; x: number; y: number; s?: number; flip?: boolean; mood?: 'calm' | 'shock' | 'nap' | 'smug'; lx?: number; ly?: number; paw?: number; cocoa?: boolean; a?: number}> = ({t, x, y, s = 1, flip, mood = 'calm', lx = 0, ly = 0, paw = 0, cocoa, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse rx={84} ry={10} fill="#5b3b63" opacity={0.22} stroke="none" />
    <path d={`M50 -14Q${120 + sn(t, 2.4) * 16} -10 ${112 + sn(t, 2.4) * 22} ${-70 + sn(t, 2.4, 0.2) * 10}`} fill="none" strokeWidth={26} />
    <path d={`M50 -14Q${120 + sn(t, 2.4) * 16} -10 ${112 + sn(t, 2.4) * 22} ${-70 + sn(t, 2.4, 0.2) * 10}`} fill="none" stroke="#fff4e2" strokeWidth={16} />
    <path d="M-56 0Q-66 -112 -8 -128Q58 -112 62 0Z" fill="#fff4e2" />
    <path d="M44 -70Q62 -40 60 -4Q36 -20 44 -70Z" fill="#f2a45c" strokeWidth={0} />
    <path d="M-24 0V-46M24 0V-46" strokeWidth={5} fill="none" />
    <ellipse cx={-24} cy={-4} rx={20} ry={10} fill="#fff" />
    <g transform={`translate(${24 - paw * 6} ${-4 - paw * 66}) rotate(${-paw * 30})`}>
      <path d="M-14 6V-30H14V6Z" fill="#fff4e2" strokeWidth={paw ? 5 : 0} />
      <ellipse rx={20} ry={11} fill={cocoa ? '#8f5634' : '#fff'} />
    </g>
    <g transform={`translate(-4 ${-146 + sn(t, 3.1) * 1.5}) rotate(${sn(t, 3.7) * 3})`}>
      <path d="M-58 -20L-52 -74L-20 -52H20L52 -74L58 -20Q62 44 0 46Q-62 44 -58 -20Z" fill="#fff4e2" />
      <path d="M-58 -20L-52 -74L-20 -52L-14 -30Q-38 -20 -40 6Q-56 4 -58 -20Z" fill="#f2a45c" strokeWidth={0} />
      <path d="M-58 -20L-52 -74L-20 -52H20L52 -74L58 -20Q62 44 0 46Q-62 44 -58 -20Z" fill="none" />
      {[-24, 24].map((d) =>
        mood === 'nap' || mood === 'smug' || blink(t, 1.3) > 0.7 ? (
          <path key={d} d={mood === 'smug' ? `M${d - 12} -4q12 -14 24 0` : `M${d - 12} -8q12 12 24 0`} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-8} rx={mood === 'shock' ? 16 : 13} ry={mood === 'shock' ? 18 : 14} fill="#d9f2a8" strokeWidth={4} />
            <ellipse cx={d + (flip ? -lx : lx) * 5} cy={-8 + ly * 5} rx={mood === 'shock' ? 4 : 6} ry={10} fill={INKY} stroke="none" />
          </g>
        ),
      )}
      <path d="M-7 12h14l-7 7z" fill="#ff8aa8" strokeWidth={3.4} />
      <path d="M0 20q-8 10 -16 3M0 20q8 10 16 3" fill="none" strokeWidth={4} />
      <path d="M-34 14l-34 -6M-34 20l-34 6M34 14l34 -6M34 20l34 6" strokeWidth={2.6} opacity={0.6} />
    </g>
  </g>
);
/** "the business": the café itself as a small person, so that owner and business are two different people. Stands on y, about 320 x 330 */
export const Shop: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; bow?: number; armR?: number; armL?: number; children?: any}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, ly = 0, bow = 0, armR = 0, armL = 0, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse rx={170} ry={15} fill="#5b3b63" opacity={0.25} stroke="none" />
    {[-60, 60].map((d) => (
      <g key={d}>
        <path d={`M${d} -60V-14`} strokeWidth={16} />
        <path d={`M${d - 14} -8h34`} strokeWidth={20} />
      </g>
    ))}
    <g transform={`translate(0 -46) rotate(${bow * 24}) translate(0 46)`}>
      {[-1, 1].map((d) => {
        const u = d < 0 ? armL : armR,
          ex = d * mix(196, 236, u),
          ey = mix(-110, -196, u);
        return (
          <g key={d}>
            <path d={`M${d * 146} -170Q${d * 200} ${mix(-160, -200, u)} ${ex} ${ey}`} fill="none" strokeWidth={15} />
            <circle cx={ex} cy={ey} r={17} fill="#fff" strokeWidth={5} />
          </g>
        );
      })}
      <rect x={-150} y={-270} width={300} height={222} rx={14} fill="#fff3dc" />
      <path d="M-150 -76H150V-62Q150 -48 136 -48H-136Q-150 -48 -150 -62Z" fill="#9fcbe8" strokeWidth={5} />
      <g transform="translate(0 -152)">
        {[-72, 72].map((d) => <rect key={d} x={d - 42} y={-44} width={84} height={84} rx={42} fill="#e6f4fc" strokeWidth={5} />)}
        <g stroke="none"><Eye x={-72} y={-2} r={24} ry={28} lx={lx} ly={ly} p={mood === 'shock' ? 0.4 : 0.56} skin="#fff3dc" closed={mood === 'happy' || mood === 'laugh' ? 1 : blink(t, 1.9)} happy={mood === 'happy' || mood === 'laugh'} line={INKY} w="#ffffff" /></g>
        <g stroke="none"><Eye x={72} y={-2} r={24} ry={28} lx={lx} ly={ly} p={mood === 'shock' ? 0.4 : 0.56} skin="#fff3dc" closed={mood === 'happy' || mood === 'laugh' ? 1 : blink(t, 1.9)} happy={mood === 'happy' || mood === 'laugh'} line={INKY} w="#ffffff" /></g>
        {mood === 'laugh' || mood === 'happy' ? <Laugh x={0} y={24} w={54} h={34} /> : mood === 'worry' ? <Arc x={0} y={48} w={44} b={-18} s={7} c={INKY} /> : <Arc x={0} y={34} w={40} b={14} s={7} c={INKY} />}
      </g>
      <path d="M-186 -262L-150 -346H150L186 -262Z" fill="#fff" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-150 + i * 86} -346h43L${-132 + i * 93 + 9} -262h-52Z`} fill="url(#cRose)" strokeWidth={3} />)}
      <path d="M-186 -262q23 28 46.5 0q23 28 46.5 0q23 28 46.5 0q23 28 46.5 0q23 28 46.5 0q23 28 46.5 0q23 28 46.5 0q23 28 46.5 0" fill="#ffd3e1" strokeWidth={5} />
      <rect x={-64} y={-396} width={128} height={50} rx={12} fill="url(#cBrass)" />
      <path d="M-20 -384h34v12q0 14 -17 14t-17 -14zM14 -380q14 0 10 10q-4 6 -11 5" fill="#fff" strokeWidth={4} />
      {children}
    </g>
  </g>
);
/** a paper promise to pay */
export const Iou: React.FC<{x: number; y: number; s?: number; a?: number; to: string; amt: string; c?: string}> = ({x, y, s = 1, a = 0, to, amt, c = CR}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-170 -100H170V92l-24 14l-24 -14l-24 14l-24 -14l-24 14l-24 -14l-24 14l-24 -14l-24 14l-24 -14l-24 14l-24 -14l-24 14l-28 -14Z" fill="url(#cPaper)" />
    <path d="M-170 -100H170V-42H-170Z" fill={c} />
    <Say x={0} y={-71} s={34} c="#fff">{'I OWE ' + to}</Say>
    <Say x={0} y={22} s={56}>{amt}</Say>
  </g>
);

/* ================= the scale ================= */
export type Blk = {n: number; name: string; c: string; o?: number; tag?: string; fly?: number};
export const PER = 1.28; // pixels of height for each ₹1,000
export const Stack: React.FC<{t: number; items: Blk[]; w?: number}> = ({items, w = 340}) => {
  let y = 0;
  return (
    <g>
      {items.map((b, i) => {
        const h = (b.n / 1000) * PER,
          top = y - h,
          s = Math.min(34, h * 0.56),
          k = b.o ?? 1;
        y = top;
        if (k <= 0) {
          y += h;
          return null;
        }
        return (
          <g key={i} transform={`translate(0 ${-(1 - cl(k)) * 520})`} opacity={cl(k * 3)}>
            <rect x={-w / 2} y={top} width={w} height={h} rx={10} fill={b.c} stroke={INKY} strokeWidth={5} />
            <rect x={-w / 2 + 10} y={top + 7} width={w - 20} height={Math.min(10, h * 0.16)} rx={5} fill="#fff" opacity={0.45} />
            {h > 96 ? (
              <>
                <Say x={0} y={top + h / 2 - 22} s={36} c={NAVY}>{b.name}</Say>
                <Say x={0} y={top + h / 2 + 24} s={40} c={NAVY}>{inr(b.n)}</Say>
              </>
            ) : (
              <>
                <Say x={-w / 2 + 16} y={top + h / 2 + 2} s={s * 0.86} anchor="start">{b.name}</Say>
                <Say x={w / 2 - 14} y={top + h / 2 + 2} s={s * 0.94} anchor="end">{inr(b.n)}</Say>
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};
/** a brass balance standing on y (about 1300 x 760). tilt in degrees: positive = the right side goes down */
export const ARM = 440;
export const Balance: React.FC<{t: number; x: number; y: number; tilt?: number; s?: number; left: Blk[]; right: Blk[]; L?: any; R?: any; drop?: number}> = ({t, x, y, tilt = 0, s = 1, left, right, L: Lc, R: Rc, drop = 0}) => {
  const g = (tilt * Math.PI) / 180,
    top = -700,
    side = (d: number) => {
      const px = d * ARM * Math.cos(g),
        py = top + d * ARM * Math.sin(g);
      return (
        <g transform={`translate(${px} ${py})`}>
          <circle r={16} fill="url(#cBrass)" />
          <path d="M0 10L-196 62M0 10L196 62" strokeWidth={12} fill="none" />
          <path d="M0 10L-196 62M0 10L196 62" stroke="url(#cBrassH)" strokeWidth={6} fill="none" />
          {[-1, 1].map((e) => (
            <g key={e}>
              <path d={`M${e * 196} 60V566`} strokeWidth={11} />
              <path d={`M${e * 196} 60V566`} stroke="#f0c768" strokeWidth={5} />
            </g>
          ))}
          <g transform="translate(0 562)">{(d < 0 ? Lc : Rc) || <Stack t={t} items={d < 0 ? left : right} />}</g>
          <path d="M-226 560H226Q210 606 120 610H-120Q-210 606 -226 560Z" fill="url(#cBrass)" />
          <path d="M-190 574H60" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.6} />
        </g>
      );
    };
  return (
    <g transform={`translate(${x} ${y - drop}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
      <ellipse rx={230} ry={20} fill="#5b3b63" opacity={0.25 * (drop ? 0.4 : 1)} stroke="none" />
      <path d="M-190 0Q-180 -56 -60 -64H60Q180 -56 190 0Z" fill="url(#cBrass)" />
      <path d="M-19 -60L-13 -690H13L19 -60Z" fill="url(#cBrassH)" />
      {[-160, -330, -500].map((q) => <rect key={q} x={-26} y={q} width={52} height={20} rx={9} fill="url(#cBrass)" />)}
      {side(-1)}
      {side(1)}
      <g transform={`translate(0 ${top}) rotate(${tilt})`}>
        <path d={`M${-ARM - 16} -9Q${-ARM / 2} -46 0 -34Q${ARM / 2} -46 ${ARM + 16} -9V9Q${ARM / 2} -4 0 30Q${-ARM / 2} -4 ${-ARM - 16} 9Z`} fill="url(#cBrass)" />
        <path d={`M0 -34V-104`} strokeWidth={13} />
        <path d={`M0 -34V-104`} stroke={ROSE} strokeWidth={6} />
      </g>
      <circle cy={top} r={38} fill="url(#cBrass)" />
      <circle cy={top} r={14} fill="#fff" strokeWidth={4} />
    </g>
  );
};

/* ================= a T-account ================= */
export type Entry = {side: -1 | 1; text: string; a: number; row?: number};
export const TAcc: React.FC<{t: number; a?: number; x: number; y: number; s?: number; title: string; heads?: number; entries?: Entry[]; seats?: {l: string; r: string; p?: number}; hot?: number; r?: number; w?: number; children?: any}> = ({t, a = -1, x, y, s = 1, title, heads = 1, entries = [], seats, hot = 0, r = 0, w = 640, children}) => {
  const k = popIn(t, a, 0.42);
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * k})`} strokeLinejoin="round">
      <rect x={-w / 2 + 10} y={-196} width={w} height={420} rx={26} fill="#4a3560" opacity={0.22} />
      <rect x={-w / 2} y={-210} width={w} height={420} rx={26} fill={PAPER} stroke={INKY} strokeWidth={7} />
      {hot !== 0 && <rect x={hot < 0 ? -w / 2 + 8 : 6} y={-118} width={w / 2 - 14} height={318} rx={16} fill={hot < 0 ? DR : CR} opacity={0.2 * Math.abs(hot)} />}
      <Say x={0} y={-168} s={Math.min(54, (w - 60) / wide(title))}>{title}</Say>
      <path d={`M${-w / 2 + 30} -124H${w / 2 - 30}M0 -124V186`} stroke={INKY} strokeWidth={12} strokeLinecap="round" />
      {heads > 0 && (
        <g opacity={heads}>
          <rect x={-w / 2 + 24} y={-106} width={w / 2 - 44} height={56} rx={14} fill={DR} />
          <Say x={-w / 4 - 2} y={-78} s={36} c="#fff">DEBIT</Say>
          <rect x={20} y={-106} width={w / 2 - 44} height={56} rx={14} fill={CR} />
          <Say x={w / 4 + 2} y={-78} s={36} c="#3a2300">CREDIT</Say>
        </g>
      )}
      {entries.map((e, i) => {
        const p = t < e.a ? 0 : pr(t, e.a, e.a + 0.22, eo),
          X = (e.side * w) / 4,
          Y = 6 + (e.row || 0) * 74;
        return p <= 0 ? null : (
          <g key={i} transform={`translate(${X} ${Y}) scale(${mix(2.6, 1, p)}) rotate(${e.side * mix(12, 2, p)})`} opacity={p}>
            <rect x={-w / 4 + 26} y={-32} width={w / 2 - 52} height={64} rx={12} fill={e.side < 0 ? '#dcecff' : '#ffeccb'} stroke={e.side < 0 ? DR : CR} strokeWidth={6} />
            <Say x={0} y={1} s={Math.min(42, (w / 2 - 84) / wide(e.text))} c={e.side < 0 ? '#1553a8' : '#8a4b00'}>{e.text}</Say>
          </g>
        );
      })}
      {seats &&
        ([-1, 1] as const).map((d) => {
          const sign = d < 0 ? seats.l : seats.r;
          return (
            <g key={d} transform={`translate(${(d * w) / 4} 70) scale(${seats.p ?? 1})`}>
              <circle r={64} fill={sign === '+' ? '#fff' : '#f3e9f7'} stroke={d < 0 ? DR : CR} strokeWidth={10} />
              <path d={sign === '+' ? 'M-34 0H34M0 -34V34' : 'M-34 0H34'} stroke={INKY} strokeWidth={17} strokeLinecap="round" />
            </g>
          );
        })}
      {children}
    </g>
  );
};

/* ================= bits ================= */
export const Heart: React.FC<{x: number; y: number; s?: number; c?: string; a?: number}> = ({x, y, s = 1, c = ROSE, a = 0}) => (
  <path transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} d="M0 30C-44 2 -34 -30 -14 -30C-5 -30 0 -22 0 -17C0 -22 5 -30 14 -30C34 -30 44 2 0 30Z" fill={c} stroke={INKY} strokeWidth={4} strokeLinejoin="round" />
);
/** a tear-off calendar with the day on it */
export const Day: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; children: string; r?: number}> = ({t, a, b = 1e9, x, y, s = 1, children, r = -4}) =>
  t < a || t > b ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r + sn(t, 3) * 0.8}) scale(${s * popIn(t, a) * (1 - pr(t, b - 0.2, b, ei))})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
      <rect x={-150} y={-90} width={300} height={190} rx={22} fill={PAPER} />
      <path d="M-150 -34V-68Q-150 -90 -128 -90H128Q150 -90 150 -68V-34Z" fill="url(#cRose)" />
      {[-80, 80].map((d) => <rect key={d} x={d - 9} y={-112} width={18} height={44} rx={9} fill="url(#cSteel)" strokeWidth={5} />)}
      <Say x={0} y={34} s={Math.min(64, 250 / wide(children))}>{children}</Say>
    </g>
  );
/** very big soft shapes that pass close to the camera */
export const Near: React.FC<{v: View; kind?: 'cup' | 'leaf'; items: [number, number, number][]}> = ({v, kind = 'leaf', items}) => (
  <Layer v={v} d={1.7}>
    <g filter="url(#cSoft)" opacity={0.9}>
      {items.map(([x, y, s], i) =>
        kind === 'leaf' ? (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            {[-70, -30, 10, 50, 90].map((a, j) => <path key={a} d="M0 0Q-46 -120 0 -260Q46 -120 0 0Z" fill={j % 2 ? '#8fcf9a' : '#6fb984'} transform={`rotate(${a})`} />)}
          </g>
        ) : (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M-110 -130H110Q104 20 40 24H-40Q-104 20 -110 -130Z" fill="#ffd9e5" />
            <ellipse cy={-130} rx={110} ry={26} fill="#fff" />
          </g>
        ),
      )}
    </g>
  </Layer>
);
/** keeps the camera inside the painting, so that things drawn on it never slide against it */
export const hold = (v: View): View => {
  const z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y), r: 0};
};
/** a painted place and the things standing in it, in the painting's own coordinates */
export const Set: React.FC<{t: number; id: string; v: View; children?: any; near?: any}> = ({t, id, v, children, near}) => {
  const c = hold(v);
  return (
    <g>
      <Place id={id} v={c} d={1} />
      <Layer v={c}>{children}</Layer>
      <g opacity={0.8}>
        {[...Array(16)].map((_, i) => (
          <circle key={i} cx={(rnd(i) * 1960 + t * (6 + 10 * rnd(i * 3))) % 1960} cy={(((rnd(i * 7) * 1080 - t * 9 * (0.5 + rnd(i))) % 1080) + 1080) % 1080} r={2 + 4 * rnd(i * 5)} fill="#fff" opacity={0.3 + 0.5 * Math.abs(sn(t, 3 + rnd(i), rnd(i * 2)))} />
        ))}
      </g>
      {near && <Near v={c} {...near} />}
    </g>
  );
};
/** people behind the marble counter (its back edge is at y = 748) */
export const Behind: React.FC<{id: string; y?: number; children: any}> = ({id, y = 748, children}) => (
  <g>
    <clipPath id={id}>
      <rect x={-200} y={-200} width={2320} height={y + 200} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);
/** several shots in one scene. how: 'cut', 'left' (the next one pushes in from the right), 'up', 'iris' */
export type Shot = {a: number; C: () => any; how?: 'cut' | 'left' | 'right' | 'up' | 'down' | 'iris'; x?: number; y?: number};
export const Shots: React.FC<{t: number; id: string; shots: Shot[]}> = ({t, id, shots}) => {
  let i = 0;
  shots.forEach((s, k) => {
    if (t >= s.a) i = k;
  });
  const cur = shots[i],
    prev = i ? shots[i - 1] : null,
    how = cur.how || 'cut',
    dur = how === 'iris' ? 0.5 : 0.42;
  if (!prev || how === 'cut' || t > cur.a + dur) return cur.C();
  const p = pr(t, cur.a, cur.a + dur, eio);
  if (how === 'iris')
    return (
      <g>
        {prev.C()}
        <clipPath id={id + 'i'}>
          <circle cx={cur.x ?? 960} cy={cur.y ?? 540} r={p * 2100} />
        </clipPath>
        <g clipPath={`url(#${id}i)`}>{cur.C()}</g>
        <circle cx={cur.x ?? 960} cy={cur.y ?? 540} r={p * 2100} fill="none" stroke="#fff" strokeWidth={26} />
      </g>
    );
  const dx = how === 'left' ? -1920 : how === 'right' ? 1920 : 0,
    dy = how === 'up' ? -1080 : how === 'down' ? 1080 : 0;
  return (
    <g>
      <clipPath id={id + 'c'}>
        <rect width={1920} height={1080} />
      </clipPath>
      <g transform={`translate(${dx * p} ${dy * p})`}>
        <g clipPath={`url(#${id}c)`}>{prev.C()}</g>
      </g>
      <g transform={`translate(${dx * (p - 1)} ${dy * (p - 1)})`}>
        <g clipPath={`url(#${id}c)`}>{cur.C()}</g>
      </g>
    </g>
  );
};
/** her new shoe from the side, very large: toe to the right. a = tipped up on its toe, to show the heel */
export const RoseShoe: React.FC<{x: number; y: number; s?: number; a?: number; flip?: boolean; leg?: boolean}> = ({x, y, s = 1, a = 0, flip, leg = true}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INKY} strokeWidth={8} strokeLinejoin="round">
    <ellipse cx={20} cy={4} rx={240} ry={16} fill="#5b3b63" opacity={0.25} stroke="none" />
    <g transform={`rotate(${a} 200 0)`}>
      {leg && (
        <>
          <path d="M-190 -560H-20L-40 -150Q-30 -100 60 -70L-160 -60Q-196 -120 -180 -200Z" fill="#dc9a67" />
          <path d="M-190 -560H-140L-150 -200Q-160 -120 -130 -62L-160 -60Q-196 -120 -180 -200Z" fill="#b8754a" stroke="none" />
          <path d="M-230 -640H18L-4 -400H-206Z" fill="#f7ead2" />
          <path d="M-230 -640H-160L-150 -400H-206Z" fill="#e0c9a0" stroke="none" />
        </>
      )}
      <path d="M-206 -150Q-186 -120 -176 -84Q-90 -36 40 -78Q90 -96 120 -84Q240 -52 256 -20Q258 -2 236 0H-96Q-110 -30 -140 -26V0H-208Q-222 -80 -206 -150Z" fill="url(#cRose)" />
      <path d="M130 -62Q190 -46 214 -26" stroke="#ffb3cb" strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d="M-206 -150Q-186 -120 -176 -84Q-90 -36 40 -78" fill="none" strokeWidth={14} stroke="#ab1147" />
      <path d="M-208 0H-140V-26" fill="#8c0f3b" />
    </g>
  </g>
);
/** a sole held up to be looked at: hers with a heart, his plain and enormous */
export const Sole: React.FC<{x: number; y: number; s?: number; a?: number; his?: boolean; glow?: number}> = ({x, y, s = 1, a = 0, his, glow = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round">
    <path d="M-86 -60C-120 -220 -60 -330 6 -330C78 -330 116 -220 84 -60C80 -20 84 40 80 90C76 190 50 214 0 214C-52 214 -78 190 -82 90C-84 40 -80 -20 -86 -60Z" fill={his ? 'url(#cShoe)' : 'url(#cRose)'} />
    <path d="M-66 -70C-94 -210 -46 -306 6 -306C58 -306 92 -210 64 -70C50 -40 -52 -40 -66 -70Z" fill={his ? '#6d5a50' : '#f7d9b8'} strokeWidth={5} />
    <path d="M-62 60C-64 40 62 40 62 60C66 170 40 192 0 192C-42 192 -66 170 -62 60Z" fill={his ? '#5a4a42' : '#eebf96'} strokeWidth={5} />
    {his ? (
      <g strokeWidth={9} opacity={0.6}>
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-58 ${-256 + i * 34}L0 ${-240 + i * 34}L58 ${-256 + i * 34}`} fill="none" />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M-44 ${86 + i * 34}H44`} />)}
      </g>
    ) : (
      <>
        <path d="M-46 -220H50M-52 -180H56M-54 -140H58M-52 -100H54" strokeWidth={5} opacity={0.35} />
        <Heart x={0} y={120} s={1.45 * (1 + glow * 0.12)} />
      </>
    )}
  </g>
);
/** his shoe from the side: as big as a boat */
export const BigShoe: React.FC<{x: number; y: number; s?: number; a?: number; rose?: boolean; leg?: boolean}> = ({x, y, s = 1, a = 0, rose, leg = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={8} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={380} ry={20} fill="#5b3b63" opacity={0.28} stroke="none" />
    {leg && <path d="M-330 -420H-60L-90 -190H-310Z" fill="#26395c" />}
    {leg && <path d="M-330 -420H-270L-262 -190H-310Z" fill="#1b2a47" stroke="none" />}
    <path d="M-330 -210Q-200 -170 -80 -206Q-40 -150 60 -130Q300 -110 370 -40H-340Q-360 -130 -330 -210Z" fill={rose ? 'url(#cRose)' : 'url(#cShoe)'} />
    <path d="M-346 -40H376Q392 0 360 0H-150V-14H-180V0H-346Z" fill="#3a2a24" />
    <path d="M120 -102Q240 -90 300 -62" stroke="#aeb9d6" strokeWidth={16} fill="none" strokeLinecap="round" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <path d={`M${-96 + i * 40} ${-178 + i * 14}l54 -22`} strokeWidth={14} />
        <path d={`M${-96 + i * 40} ${-178 + i * 14}l54 -22`} stroke="#fff" strokeWidth={7} />
      </g>
    ))}
  </g>
);
/** a shoebox with its lid off, and the bill */
export const ShoeBox: React.FC<{x: number; y: number; s?: number; open?: number; children?: any}> = ({x, y, s = 1, open = 0, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <ellipse rx={190} ry={15} fill="#5b3b63" opacity={0.25} stroke="none" />
    {children}
    <rect x={-170} y={-130} width={340} height={130} rx={8} fill="#ffd3e1" />
    <path d="M-170 -130H170V-104H-170Z" fill="#f7a9c3" stroke="none" />
    <Heart x={0} y={-56} s={1.1} />
    <g transform={`translate(${open * 250} ${-130 - open * 60}) rotate(${open * 34})`}>
      <rect x={-186} y={-44} width={372} height={50} rx={8} fill="url(#cRose)" />
      <path d="M0 -44V6" stroke="#fff" strokeWidth={26} />
      <path d="M0 -46q-50 -56 -66 -14q10 22 66 14q50 -56 66 -14q-10 22 -66 14z" fill="#fff" strokeWidth={5} />
    </g>
  </g>
);
export const Piggy: React.FC<{t: number; x: number; y: number; s?: number; shake?: number}> = ({t, x, y, s = 1, shake = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 34) * 7 * shake + shake * 16}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {[-90, -40, 50, 100].map((q) => <path key={q} d={`M${q} -60V0`} strokeWidth={34} />)}
    {[-90, -40, 50, 100].map((q) => <path key={q} d={`M${q} -60V0`} strokeWidth={22} stroke="#ff9dbd" />)}
    <path d={`M150 -130q34 ${-10 + sn(t, 0.6) * 8} 28 -34q-12 -16 -22 2q0 20 24 14`} fill="none" strokeWidth={8} />
    <ellipse cy={-126} rx={160} ry={106} fill="#ffb3cb" />
    <path d="M-90 -196Q-20 -236 60 -214" stroke="#fff" strokeWidth={14} fill="none" opacity={0.7} />
    <path d="M-20 -228H46" strokeWidth={14} />
    <path d="M-96 -214L-104 -268L-46 -238Z" fill="#ff8fb3" />
    <ellipse cx={-158} cy={-116} rx={30} ry={38} fill="#ff8fb3" />
    <path d="M-166 -128v14M-150 -128v14" strokeWidth={8} />
    <circle cx={-104} cy={-158} r={shake > 0.3 ? 12 : 9} fill={INKY} stroke="none" />
    <path d={shake > 0.3 ? 'M-120 -74q12 -16 28 0' : 'M-122 -84q14 16 30 2'} fill="none" strokeWidth={7} />
  </g>
);
export const Coffee: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    {[-24, 6, 34].map((q, i) => <path key={q} d={`M${q} ${-130 - ((t * 40 + i * 30) % 60)}q14 -18 0 -36t0 -36`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8 * (1 - ((t * 40 + i * 30) % 60) / 60)} />)}
    <ellipse cy={-6} rx={112} ry={18} fill="#fff" />
    <path d="M-78 -108H78Q74 -18 34 -12H-34Q-74 -18 -78 -108Z" fill="#fff" />
    <path d="M76 -92q44 0 36 34q-10 26 -46 20" fill="none" strokeWidth={9} />
    <ellipse cy={-108} rx={78} ry={18} fill="#a4673f" />
    <path d="M0 -98C-22 -106 -16 -118 -6 -118Q0 -118 0 -112Q0 -118 6 -118C16 -118 22 -106 0 -98Z" fill="#ffeeda" stroke="none" />
  </g>
);
