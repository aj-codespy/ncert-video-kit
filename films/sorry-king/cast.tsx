// The cast, props and sets of "The King Who Won and Said Sorry".
// The king and the carver are painted (pictures.json); everything else is drawn here, shaded to sit in the paintings.
import React from 'react';
import {Glow, Pic, cl, fontFamily, mix, mixc, pr, rnd, sn, eo, back, ASIA, INDIA, LANKA, RIVERS, mapXY, type P} from '@kit';
import art from '@film/data/art.json';

const A = art as unknown as Record<string, [number, number, string]>;
export const INK = '#1a0b08'; // the dark edge used on everything drawn, as in the paintings
export const lin = (x: number) => x,
  smooth = (x: number) => x * x * (3 - 2 * x);
export const popIn = (t: number, a: number, d = 0.4) => (t < a ? 0 : pr(t, a, a + d, back));

/* ---------- people: the painted poses, used as they are ---------- */
export type Pose = 'victory' | 'command' | 'walkslow' | 'kneeldown' | 'folded' | 'speak' | 'touch' | 'carver';
const KH = 1299; // how tall the king stands in his own pixels (the `folded` pose, turban included); every pose shares the sheet's scale
/** where a pixel of a pose lands on screen, for a person whose feet are at x,y and who stands h tall */
export const at = (id: Pose, x: number, y: number, h: number, px: number, py: number, flip = false): P => {
  const [W, H] = A[id],
    k = h / KH;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/**
 * A painted person. x,y = the point between the feet; h = how tall the king stands on screen.
 * dark = how much the figure sinks into the night (a flat colour laid over it); rim = a warm edge of torchlight on the left.
 */
export const Person: React.FC<{
  t: number;
  id: Pose;
  x: number;
  y: number;
  h: number;
  flip?: boolean;
  o?: number;
  a?: number;
  seed?: number;
  dark?: number;
  tint?: string;
  rim?: number;
  rimc?: string;
  lean?: number;
  shadow?: number;
}> = ({t, id, x, y, h, flip, o = 1, a = 0, seed = 0, dark = 0, tint = '#120a18', rim = 0, rimc = '#ff9a3c', lean = 0, shadow = 0.45}) => {
  if (o <= 0) return null;
  const [W, H] = A[id],
    k = h / KH,
    breath = 1 + sn(t, 3.4, seed) * 0.005,
    sway = sn(t, 5.1, seed + 0.2) * 0.5 + lean;
  const fid = 'fl' + tint.slice(1),
    rid = 'fl' + rimc.slice(1);
  const rgb = (c: string) => [1, 3, 5].map((i) => (parseInt(c.slice(i, i + 2), 16) / 255).toFixed(3));
  const flat = (c: string, id: string) => {
    const [r, g, b] = rgb(c);
    return (
      <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values={`0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 1 0`} />
      </filter>
    );
  };
  return (
    <g opacity={cl(o)}>
      <defs>
        {flat(tint, fid)}
        {flat(rimc, rid)}
      </defs>
      {shadow > 0 && <ellipse cx={x} cy={y - 4} rx={W * k * 0.42} ry={h * 0.03} fill="#05030a" opacity={shadow} />}
      <g transform={`translate(${x} ${y}) rotate(${a + sway}) scale(${flip ? -k : k} ${k * breath}) translate(${-W / 2} ${-H})`}>
        {rim > 0 && (
          <g opacity={rim} style={{filter: `url(#${rid})`}}>
            <Pic id={id} x={-9} y={-3} w={W} />
          </g>
        )}
        <Pic id={id} x={0} y={0} w={W} />
        {id === 'carver' && (
          <g fill="none" stroke="#4a2414" strokeWidth={4.5} strokeLinecap="round">
            <path d="M272 121Q284 128 297 121" />
            <path d="M318 119Q327 125 336 118" />
          </g>
        )}
        {dark > 0 && (
          <g opacity={dark} style={{filter: `url(#${fid})`}}>
            <Pic id={id} x={0} y={0} w={W} />
          </g>
        )}
      </g>
    </g>
  );
};
/** a person's shadow thrown on a wall by a lamp at lx,ly: their outline made s times bigger about the lamp */
export const WallShadow: React.FC<{id: Pose; x: number; y: number; h: number; lx: number; ly: number; s: number; o?: number; flip?: boolean; c?: string}> = ({id, x, y, h, lx, ly, s, o = 0.5, flip, c = '#0a0406'}) => {
  if (o <= 0) return null;
  const [W, H] = A[id],
    k = (h / KH) * s;
  const v = [1, 3, 5].map((i) => (parseInt(c.slice(i, i + 2), 16) / 255).toFixed(3));
  return (
    <g opacity={o}>
      <defs>
        <filter id={'ws' + c.slice(1)} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={`0 0 0 0 ${v[0]} 0 0 0 0 ${v[1]} 0 0 0 0 ${v[2]} 0 0 0 1 0`} />
        </filter>
      </defs>
      <g style={{filter: `url(#ws${c.slice(1)})`}} transform={`translate(${lx + s * (x - lx)} ${ly + s * (y - ly)}) scale(${flip ? -k : k} ${k}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
      </g>
    </g>
  );
};

/* ---------- shading: one <Paint/> in every scene ---------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pWood" x1="0" x2="1">
      <stop offset="0" stopColor="#7a4a26" />
      <stop offset=".35" stopColor="#b77a42" />
      <stop offset="1" stopColor="#4a2812" />
    </linearGradient>
    <linearGradient id="pBronze" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0a8" />
      <stop offset=".45" stopColor="#e0a43a" />
      <stop offset="1" stopColor="#7a4610" />
    </linearGradient>
    <linearGradient id="pBlade" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff6c8" />
      <stop offset=".5" stopColor="#e6b24a" />
      <stop offset=".55" stopColor="#b47a22" />
      <stop offset="1" stopColor="#f2c868" />
    </linearGradient>
    <linearGradient id="pStone" x1="0" x2="1">
      <stop offset="0" stopColor="#fff3dc" />
      <stop offset=".3" stopColor="#ecd2a8" />
      <stop offset=".75" stopColor="#b8946a" />
      <stop offset="1" stopColor="#7a5a3e" />
    </linearGradient>
    <linearGradient id="pStoneV" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3dc" />
      <stop offset=".55" stopColor="#d8b88c" />
      <stop offset="1" stopColor="#8a6a48" />
    </linearGradient>
    <linearGradient id="pPillar" x1="0" x2="1">
      <stop offset="0" stopColor="#8a6a50" />
      <stop offset=".18" stopColor="#e4cfb0" />
      <stop offset=".3" stopColor="#fff8ea" />
      <stop offset=".42" stopColor="#dcc4a0" />
      <stop offset=".8" stopColor="#a88a68" />
      <stop offset="1" stopColor="#5e4632" />
    </linearGradient>
    <linearGradient id="pLeaf" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f6e2a4" />
      <stop offset="1" stopColor="#caa25a" />
    </linearGradient>
    <radialGradient id="pFoliage" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#b6dc6a" />
      <stop offset=".55" stopColor="#5f9a34" />
      <stop offset="1" stopColor="#2e5a1c" />
    </radialGradient>
    <linearGradient id="pOx" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#efe0c6" />
      <stop offset=".55" stopColor="#c4ab88" />
      <stop offset="1" stopColor="#86705a" />
    </linearGradient>
    <radialGradient id="pFlame" cx=".5" cy=".75" r=".7">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".35" stopColor="#ffd25a" />
      <stop offset=".75" stopColor="#ff7a1e" />
      <stop offset="1" stopColor="#d43a10" />
    </radialGradient>
    <radialGradient id="pParch" cx=".45" cy=".4" r=".75">
      <stop offset="0" stopColor="#f1d9a6" />
      <stop offset=".7" stopColor="#c99a5c" />
      <stop offset="1" stopColor="#7a5028" />
    </radialGradient>
    <linearGradient id="pWater" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#bfe8ff" />
      <stop offset="1" stopColor="#3f7fa8" />
    </linearGradient>
  </defs>
);

/* ---------- the dark grade: night and torchlight, then the dawn ---------- */
/** a vignette and a colour wash over the whole frame. night 0..1 sinks the edges into indigo; warm adds torch-orange or dawn-gold light */
export const Grade: React.FC<{id: string; night?: number; warm?: number; wc?: string; cx?: number; cy?: number; r?: number}> = ({id, night = 0.6, warm = 0, wc = '#ff8a30', cx = 0.5, cy = 0.5, r = 0.75}) => (
  <g pointerEvents="none">
    <defs>
      <radialGradient id={'gv' + id} cx={cx} cy={cy} r={r}>
        <stop offset=".35" stopColor="#07041a" stopOpacity="0" />
        <stop offset=".8" stopColor="#07041a" stopOpacity={0.55 * night} />
        <stop offset="1" stopColor="#030110" stopOpacity={0.9 * night} />
      </radialGradient>
    </defs>
    {warm > 0 && <rect width={1920} height={1080} fill={wc} opacity={warm * 0.22} style={{mixBlendMode: 'soft-light'}} />}
    <rect width={1920} height={1080} fill={`url(#gv${id})`} />
  </g>
);
/** a whole-frame wash that drains colour (blend mode, so it costs nothing) */
export const Drain: React.FC<{p: number}> = ({p}) => (p <= 0 ? null : <rect width={1920} height={1080} fill="#808080" opacity={cl(p)} style={{mixBlendMode: 'saturation'}} />);
export const Tint: React.FC<{c: string; o: number; mode?: string}> = ({c, o, mode = 'multiply'}) =>
  o <= 0 ? null : <rect x={-20} y={-20} width={1960} height={1120} fill={c} opacity={cl(o)} style={{mixBlendMode: mode as any}} />;

/* ---------- fire ---------- */
/** a flame that never holds still; s = height */
export const Flame: React.FC<{t: number; x: number; y: number; s: number; seed?: number; o?: number}> = ({t, x, y, s, seed = 0, o = 1}) => {
  if (s <= 0.5 || o <= 0) return null;
  const f = (k: number, p: number) => sn(t, p, seed + k) * 0.5 + sn(t, p * 0.37, seed * 3 + k) * 0.5;
  const w = s * 0.42,
    tip = s * (1 + f(1, 0.23) * 0.16),
    lean = f(2, 0.31) * s * 0.18;
  const d = (q: number) =>
    `M${-w * q} 0C${-w * q} ${-s * 0.3 * q} ${-w * 0.4 * q + lean * 0.3} ${-tip * 0.55 * q} ${lean} ${-tip * q}C${w * 0.5 * q + lean * 0.3} ${-tip * 0.5 * q} ${w * q} ${-s * 0.3 * q} ${w * q} 0C${w * q} ${s * 0.28 * q} ${-w * q} ${s * 0.28 * q} ${-w * q} 0Z`;
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <path d={d(1)} fill="#e2481a" opacity={0.85} />
      <path d={d(0.78)} fill="url(#pFlame)" />
      <path d={d(0.42)} transform={`translate(0 ${s * 0.04})`} fill="#fff6cc" opacity={0.9} />
    </g>
  );
};
/** a torch on a pole: on = 1 burning, 0 out (a curl of smoke rises when it dies) */
export const Torch: React.FC<{t: number; x: number; y: number; h?: number; on?: number; seed?: number; glow?: number; out?: number}> = ({t, x, y, h = 260, on = 1, seed = 0, glow = 1, out = -1}) => {
  const k = h / 260,
    top = y - h;
  return (
    <g>
      {on > 0 && glow > 0 && <Glow x={x} y={top - 40 * k} r={220 * k * (0.9 + 0.1 * sn(t, 0.27, seed))} c="#ff8a2a" o={0.55 * on * glow} />}
      <path d={`M${x - 6 * k} ${y}L${x - 4 * k} ${top}H${x + 4 * k}L${x + 6 * k} ${y}Z`} fill="url(#pWood)" stroke={INK} strokeWidth={3 * k} />
      <path d={`M${x - 15 * k} ${top + 6 * k}L${x - 12 * k} ${top - 30 * k}H${x + 12 * k}L${x + 15 * k} ${top + 6 * k}Z`} fill="#4a2a18" stroke={INK} strokeWidth={3 * k} />
      <path d={`M${x - 13 * k} ${top - 18 * k}H${x + 13 * k}M${x - 14 * k} ${top - 6 * k}H${x + 14 * k}`} stroke="#8a5a30" strokeWidth={3 * k} />
      <Flame t={t} x={x} y={top - 26 * k} s={80 * k * on} seed={seed} />
      {out >= 0 && t > out && t < out + 3 && (
        <g opacity={0.5 * (1 - (t - out) / 3)}>
          {[0, 1, 2].map((i) => {
            const q = cl((t - out) / 3 - i * 0.12);
            return <circle key={i} cx={x + sn(t, 1.3, i * 0.3) * 14 * k + q * 30 * k} cy={top - 40 * k - q * 220 * k} r={(10 + q * 40) * k} fill="#6a6470" opacity={1 - q} />;
          })}
        </g>
      )}
    </g>
  );
};
/** embers drifting up through the air */
export const Embers: React.FC<{t: number; n?: number; o?: number; seed?: number; c?: string; vy?: number}> = ({t, n = 40, o = 0.8, seed = 0, c = '#ffb04a', vy = 60}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const k = 0.5 + rnd(i * 2.1 + seed),
        y = 1120 - ((((rnd(i * 5.3 + seed) * 1200 + t * vy * k) % 1200) + 1200) % 1200),
        x = rnd(i * 1.7 + seed) * 1960 - 20 + sn(t, 3 + k, i * 0.13) * 40 + t * 8 * k;
      return <circle key={i} cx={((x % 1960) + 1960) % 1960} cy={y} r={2 + 2.6 * k} fill={c} opacity={o * (0.4 + 0.6 * Math.abs(sn(t, 1.1 + k, rnd(i))))} />;
    })}
  </g>
);
/** a small clay oil lamp */
export const Diya: React.FC<{t: number; x: number; y: number; s?: number; on?: number; seed?: number}> = ({t, x, y, s = 1, on = 1, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <Glow x={0} y={-36} r={170} c="#ffb44a" o={0.7 * on} />}
    <path d="M-46 -12Q-40 18 0 18Q40 18 46 -12Q20 -2 0 -2Q-20 -2 -46 -12Z" fill="#a8542a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-46 -12Q0 -26 46 -12L58 -22Q30 -2 0 -2Q-20 -2 -46 -12Z" fill="#d6844a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-30 4Q0 12 30 4" stroke="#ffc48a" strokeWidth={3} fill="none" opacity={0.6} />
    <Flame t={t} x={50} y={-22} s={46 * on} seed={seed} />
  </g>
);

/* ---------- the army, only ever in silhouette ---------- */
/** a foot soldier against the firelight: helmet, spear, round shield; walk = phase of the stride (or -1 to stand) */
export const Soldier: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; walk?: number; torch?: boolean; cheer?: number; c?: string; rim?: string}> = ({
  t,
  x,
  y,
  s = 1,
  seed = 0,
  walk = -1,
  torch,
  cheer = 0,
  c = '#140910',
  rim = '#ff8a3a',
}) => {
  const ph = walk >= 0 ? walk * Math.PI * 2 : 0,
    leg = walk >= 0 ? Math.sin(ph) * 16 : 0,
    bob = walk >= 0 ? Math.abs(Math.cos(ph)) * 5 : sn(t, 2.6, seed) * 1.5,
    up = cheer * (0.5 + 0.5 * Math.abs(sn(t, 0.5 + rnd(seed) * 0.3, seed))),
    sp = rnd(seed * 3.1) > 0.4,
    sh = rnd(seed * 7.7) > 0.3;
  return (
    <g transform={`translate(${x} ${y - bob - up * 18}) scale(${s})`}>
      <g fill={c} stroke={rim} strokeWidth={2.4} strokeOpacity={0.55} strokeLinejoin="round">
        <path d={`M-12 -96L-14 -40L${-12 + leg} 0H${-2 + leg}L-2 -46L2 -46L${4 - leg} 0H${13 - leg}L14 -40L12 -96Z`} />
        <path d="M-30 -150Q-32 -100 -20 -92H20Q32 -100 30 -150Q0 -164 -30 -150Z" />
        <circle cy={-170} r={17} />
        <path d="M-20 -176Q-20 -200 0 -202Q20 -200 20 -176Q0 -182 -20 -176Z" />
        <path d="M0 -202Q8 -222 -6 -232" fill="none" strokeWidth={5} stroke={c} />
        {sp && <path d={`M${22 + up * 10} ${-12 - up * 60}L${30 + up * 14} ${-250 - up * 80}`} strokeWidth={6} stroke={c} fill="none" />}
        {sp && <path d={`M${30 + up * 14} ${-250 - up * 80}l-8 22h16z`} />}
        {sh && <ellipse cx={-26} cy={-118} rx={22} ry={36} />}
        {cheer > 0 && !sp && <path d={`M16 -142L${26 + up * 6} ${-190 - up * 46}`} strokeWidth={13} stroke={c} strokeLinecap="round" fill="none" />}
        {torch && <path d={`M24 -120L${40 + up * 6} ${-210 - up * 50}`} strokeWidth={7} stroke={c} fill="none" />}
      </g>
      {torch && <Flame t={t} x={40 + up * 6} y={-214 - up * 50} s={46} seed={seed} />}
      {torch && <Glow x={40} y={-230 - up * 50} r={120} c="#ff8a2a" o={0.45} />}
    </g>
  );
};
/** a war elephant in silhouette, facing right, walking; ph = stride phase. Drawn twice so only the outer edge catches the firelight */
export const Elephant: React.FC<{t: number; x: number; y: number; s?: number; ph?: number; c?: string; rim?: string; seed?: number}> = ({t, x, y, s = 1, ph = 0, c = '#130810', rim = '#ff7a2a', seed = 0}) => {
  const g = ph * Math.PI * 2,
    trunk = sn(t, 2.3, seed) * 8,
    leg = (dx: number, k: number, far: boolean) => {
      const a = Math.sin(g + k) * 10;
      return <path key={dx} d="M-24 0L-21 128Q-21 140 0 140Q21 140 21 128L24 0Z" transform={`translate(${dx} -140) rotate(${a})`} opacity={far ? 0.75 : 1} />;
    };
  const shapes = (
    <g>
      {leg(-110, Math.PI, true)}
      {leg(70, 0, true)}
      <ellipse cx={-20} cy={-215} rx={170} ry={108} />
      <path d="M-186 -230Q-196 -190 -192 -150" fill="none" strokeWidth={7} />
      <circle cx={150} cy={-245} r={78} />
      <path d={`M190 -230Q236 -200 ${232 + trunk * 0.5} -130Q${228 + trunk} -60 ${250 + trunk} -30Q${262 + trunk} -24 ${266 + trunk} -40Q${252 + trunk} -60 ${256 + trunk * 0.5} -130Q260 -210 214 -260Z`} />
      {leg(-70, 0, false)}
      {leg(110, Math.PI, false)}
      <path d="M-100 -318L-90 -392H70L80 -318Z" />
      <path d="M-112 -398H92L80 -414H-100Z" />
      <rect x={-14} y={-530} width={8} height={120} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y - Math.abs(Math.sin(g)) * 4}) scale(${s})`}>
      <g fill={rim} stroke={rim} strokeWidth={9} strokeLinejoin="round" opacity={0.55}>
        {shapes}
      </g>
      <g fill={c} stroke={c} strokeWidth={0.5}>
        {shapes}
      </g>
      <path d="M118 -290Q84 -264 92 -196Q116 -170 146 -200Q156 -262 118 -290Z" fill="#241218" />
      <path d="M220 -196Q252 -184 278 -212" fill="none" stroke="#efe2c6" strokeWidth={10} strokeLinecap="round" />
      <circle cx={186} cy={-262} r={5} fill="#ffb04a" opacity={0.7} />
      <path d={`M-10 -530Q30 ${-522 + sn(t, 0.9, seed) * 8} 74 ${-510 + sn(t, 0.9, seed + 0.3) * 12}L-10 -478Z`} fill="#8a1a1a" stroke="#ff9a4a" strokeWidth={3} />
      <path d="M-90 -350Q-10 -326 70 -350" fill="none" stroke="#ffb04a" strokeWidth={5} opacity={0.7} />
    </g>
  );
};
/** a big war drum on a stand, beaten: hit = 0..1 just after a beat */
export const Drum: React.FC<{x: number; y: number; s?: number; hit?: number}> = ({x, y, s = 1, hit = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-80 -10L-60 -120M80 -10L60 -120M0 -10V-110" stroke="#2a140c" strokeWidth={10} />
    <path d="M-110 -150Q-100 -60 0 -60Q100 -60 110 -150Z" fill="#5a2a14" />
    <path d="M-100 -130Q0 -100 100 -130" stroke="#c8922e" strokeWidth={6} fill="none" />
    <ellipse cy={-150} rx={110} ry={26} fill="#d8b47a" />
    <ellipse cy={-150} rx={110 * (0.3 + hit * 0.9)} ry={26 * (0.3 + hit * 0.9)} fill="none" stroke="#fff0c0" strokeWidth={5} opacity={1 - hit} />
    <g transform={`rotate(${-30 + hit * 30} 60 -150)`}>
      <path d="M60 -150L150 -250" stroke="#2a140c" strokeWidth={9} />
      <circle cx={150} cy={-250} r={12} fill="#8a4a24" />
    </g>
  </g>
);

/* ---------- the sword he lays down ---------- */
export const Sword: React.FC<{x: number; y: number; a?: number; s?: number; glint?: number}> = ({x, y, a = 0, s = 1, glint = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 -10L330 -14L372 0L330 14L0 10Z" fill="url(#pBlade)" />
    <path d="M10 0H340" stroke="#8a5a1a" strokeWidth={2.5} opacity={0.6} />
    <rect x={-14} y={-34} width={18} height={68} rx={8} fill="url(#pBronze)" />
    <rect x={-84} y={-9} width={72} height={18} rx={8} fill="#5a2a14" />
    <circle cx={-92} r={14} fill="url(#pBronze)" />
    {glint > 0 && <path transform={`translate(${60 + glint * 280} -2) scale(${Math.sin(glint * Math.PI) * 26})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fff" stroke="none" />}
  </g>
);

/* ---------- writing in stone ---------- */
const glyph = (i: number, s: number) => {
  // a worn chisel mark: two or three strokes, never a real letter
  const parts: string[] = [];
  const n = 2 + Math.floor(rnd(i * 3.7) * 2);
  for (let k = 0; k < n; k++) {
    const r = rnd(i * 11.3 + k * 5.1),
      x0 = (rnd(i * 7.1 + k) - 0.5) * s * 0.5,
      y0 = (rnd(i * 2.9 + k * 3) - 0.5) * s * 0.6;
    if (r < 0.3) parts.push(`M${x0} ${-s * 0.45}V${s * 0.45}`);
    else if (r < 0.55) parts.push(`M${-s * 0.3} ${y0}H${s * 0.3}`);
    else if (r < 0.8) parts.push(`M${-s * 0.28} ${y0 - s * 0.2}Q${s * 0.35} ${y0} ${-s * 0.28} ${y0 + s * 0.28}`);
    else parts.push(`M${x0} ${y0}l${s * 0.05} 0`);
  }
  return parts.join('');
};
/** rows of chisel marks cut into rock; n = how many have been cut so far (fractional = the one being cut) */
export const Marks: React.FC<{x: number; y: number; cols: number; rows: number; s?: number; n: number; seed?: number; c?: string; lit?: string; glow?: number}> = ({x, y, cols, rows, s = 34, n, seed = 0, c = '#3a2418', lit = '#fff4dc', glow = 0}) => (
  <g transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round">
    {[...Array(cols * rows)].map((_, i) => {
      if (i >= n) return null;
      const q = cl(n - i),
        gx = (i % cols) * s * 1.05 + (rnd(i + seed) - 0.5) * 4,
        gy = Math.floor(i / cols) * s * 1.55,
        d = glyph(i + seed * 100, s);
      return (
        <g key={i} transform={`translate(${gx} ${gy})`} opacity={q}>
          <path d={d} stroke={lit} strokeWidth={s * 0.13} transform="translate(1.5 2.5)" opacity={0.55} />
          <path d={d} stroke={c} strokeWidth={s * 0.13} />
          {glow > 0 && <path d={d} stroke="#ffd27a" strokeWidth={s * 0.09} opacity={glow} />}
        </g>
      );
    })}
  </g>
);
/** a spark where steel meets stone */
export const Chip: React.FC<{t: number; a: number; x: number; y: number; s?: number; seed?: number}> = ({t, a, x, y, s = 1, seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > 0.5) return null;
  return (
    <g>
      <Glow x={x} y={y} r={70 * s * (1 - d * 2)} c="#ffe3a0" o={1 - d * 2} />
      {[...Array(9)].map((_, i) => {
        const g = -Math.PI * 0.9 + rnd(i + seed) * Math.PI * 0.8 - 0.4,
          v = (120 + rnd(i * 3 + seed) * 220) * s,
          X = x + Math.cos(g) * v * d,
          Y = y + Math.sin(g) * v * d + 600 * d * d * s;
        return <circle key={i} cx={X} cy={Y} r={(3 + rnd(i * 5) * 3) * s * (1 - d * 2)} fill={i % 3 ? '#ffd27a' : '#fff'} />;
      })}
    </g>
  );
};
/** a hammer and chisel in a hand-less close-up: the hammer swings down on every beat */
export const Chisel: React.FC<{t: number; x: number; y: number; s?: number; a0: number; per: number; n: number}> = ({t, x, y, s = 1, a0, per, n}) => {
  const d = t - a0,
    k = d < 0 ? -1 : Math.floor(d / per),
    p = d < 0 ? 0.6 : (d % per) / per,
    live = k < n,
    swing = live ? (p < 0.2 ? 1 - p / 0.2 : smooth(cl((p - 0.25) / 0.75))) : 1,
    a = -12 - swing * 48;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <g transform={`translate(${live && p < 0.12 ? 6 : 0} 0) rotate(-24)`}>
        <path d="M0 -9L190 -12V12L0 9Z" fill="#a8b4bc" />
        <path d="M0 -9L190 -12V-3L0 0Z" fill="#e6eef2" stroke="none" />
        <path d="M-14 -11L0 -9V9L-14 11Z" fill="#7d8a92" />
        <rect x={186} y={-16} width={30} height={32} rx={9} fill="#6d7a82" />
      </g>
      <g transform={`rotate(${a} 400 40)`}>
        <rect x={208} y={30} width={196} height={20} rx={9} fill="url(#pWood)" />
        <path d="M188 -14H244V94H188Z" fill="#6d7a82" />
        <path d="M188 -14H244V8H188Z" fill="#b8c4ca" stroke="none" />
      </g>
    </g>
  );
};

/* ---------- the map of the empire ---------- */
export const PATNA = mapXY(85.14, 25.6),
  KALINGA = mapXY(85.8, 19.8);
/** edict sites (rock edicts and pillars), Dhammika / World History Encyclopedia */
export const SITES: [number, number][] = [
  [70.65, 21.52], // Girnar
  [72.8, 19.42], // Sopara
  [77.85, 30.52], // Kalsi
  [85.84, 20.19], // Dhauli
  [84.83, 19.53], // Jaugada
  [77.63, 15.18], // Yerragudi
  [76.65, 15.96], // Maski
  [76.81, 14.81], // Brahmagiri
  [77.74, 23.48], // Sanchi
  [83.02, 25.38], // Sarnath
  [84.4, 27.1], // Lauriya Nandangarh
  [84.55, 27.26], // Rampurva
  [72.29, 34.22], // Shahbazgarhi
  [73.2, 34.33], // Mansehra
  [77.2, 28.6], // Delhi-Topra (now in Delhi)
];
/**
 * The subcontinent on a parchment in torchlight. spread 0..1 = how far the empire's glow has reached from Pataliputra;
 * kal = how strongly Kalinga stands out as the land that had not bowed; dawn 0..1 turns the firelight to morning gold.
 * Children are drawn in map coordinates (mapXY).
 */
export const EmpireMap: React.FC<{t: number; id: string; spread: number; kal?: number; dawn?: number; children?: any; label?: number}> = ({t, id, spread, kal = 0, dawn = 0, children, label = 0}) => {
  const [px, py] = PATNA,
    [kx, ky] = KALINGA,
    R = spread * 700,
    fire = mixc('#ff8a2a', '#ffc860', dawn),
    fire2 = mixc('#c23a12', '#e08a3a', dawn);
  return (
    <g>
      <defs>
        <clipPath id={'land' + id}>
          <path d={INDIA} />
          <path d={ASIA} />
        </clipPath>
        <radialGradient id={'emp' + id} gradientUnits="userSpaceOnUse" cx={px} cy={py} r={Math.max(1, R)}>
          <stop offset="0" stopColor={fire} stopOpacity=".85" />
          <stop offset=".55" stopColor={fire} stopOpacity=".55" />
          <stop offset=".88" stopColor={fire2} stopOpacity=".35" />
          <stop offset="1" stopColor={fire2} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={'kal' + id} gradientUnits="userSpaceOnUse" cx={kx} cy={ky - 6} r={40}>
          <stop offset="0" stopColor="#5a1a12" stopOpacity=".55" />
          <stop offset=".7" stopColor="#3a0e0c" stopOpacity=".4" />
          <stop offset="1" stopColor="#3a0e0c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={'south' + id} gradientUnits="userSpaceOnUse" x1={0} y1={mapXY(80, 15)[1]} x2={0} y2={mapXY(80, 11)[1]}>
          <stop offset="0" stopColor="#1a0a0c" stopOpacity="0" />
          <stop offset="1" stopColor="#1a0a0c" stopOpacity=".9" />
        </linearGradient>
        <radialGradient id={'fb' + id}>
          <stop offset="0" stopColor="#000" stopOpacity="1" />
          <stop offset=".5" stopColor="#000" stopOpacity=".9" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={'fk' + id} gradientUnits="userSpaceOnUse" cx={kx} cy={ky - 6} r={46}>
          <stop offset="0" stopColor="#000" stopOpacity="1" />
          <stop offset=".55" stopColor="#000" stopOpacity=".9" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <mask id={'em' + id} maskUnits="userSpaceOnUse" x={-500} y={-400} width={2000} height={1500}>
          <rect x={-500} y={-400} width={2000} height={1500} fill="#fff" />
          <circle cx={mapXY(78, 7.5)[0]} cy={mapXY(78, 7.5)[1]} r={110} fill={`url(#fb${id})`} />
          <circle cx={mapXY(73, 8.5)[0]} cy={mapXY(73, 8.5)[1]} r={60} fill={`url(#fb${id})`} />
          <circle cx={mapXY(90, 37)[0]} cy={mapXY(90, 37)[1]} r={230} fill={`url(#fb${id})`} />
          <circle cx={mapXY(80, 39.5)[0]} cy={mapXY(80, 39.5)[1]} r={150} fill={`url(#fb${id})`} />
          <circle cx={mapXY(68, 40)[0]} cy={mapXY(68, 40)[1]} r={140} fill={`url(#fb${id})`} />
          <circle cx={mapXY(55, 31)[0]} cy={mapXY(55, 31)[1]} r={170} fill={`url(#fb${id})`} />
          <circle cx={mapXY(98, 22)[0]} cy={mapXY(98, 22)[1]} r={170} fill={`url(#fb${id})`} />
          <circle cx={mapXY(94, 14)[0]} cy={mapXY(94, 14)[1]} r={100} fill={`url(#fb${id})`} />
          <circle cx={mapXY(92, 27.5)[0]} cy={mapXY(92, 27.5)[1]} r={40} fill={`url(#fb${id})`} />
          <circle cx={kx} cy={ky - 6} r={46} fill={`url(#fk${id})`} />
        </mask>
      </defs>
      {/* the sea and the far lands, dark */}
      <path d={ASIA} fill="#8a6038" stroke="#3a1c0a" strokeWidth={2} />
      <path d={INDIA} fill="#8a6038" />
      <path d={LANKA} fill="#8a6038" stroke="#3a1c0a" strokeWidth={2} />
      <g clipPath={`url(#land${id})`}>
        <circle cx={px} cy={py} r={Math.max(1, R)} fill={`url(#emp${id})`} mask={`url(#em${id})`} />
        {kal > 0 && <circle cx={kx} cy={ky - 6} r={40} fill={`url(#kal${id})`} opacity={kal} />}
      </g>
      {Object.values(RIVERS).map((d, i) => (
        <path key={i} d={d} fill="none" stroke={mixc('#3a6a8a', '#7ab8d8', dawn)} strokeWidth={2.2} opacity={0.7} />
      ))}
      <path d={INDIA} fill="none" stroke="#2a140a" strokeWidth={1.5} opacity={0.6} />
      {kal > 0 && <circle cx={kx} cy={ky - 6} r={26 + 4 * sn(t, 1.2)} fill="none" stroke="#ff6a3a" strokeWidth={2.5} strokeDasharray="5 5" opacity={kal * 0.9} />}
      {children}
      <Glow x={px} y={py} r={18 + 4 * sn(t, 0.8)} c="#fff2c0" o={spread > 0 ? 0.9 : 0} />
    </g>
  );
};

/* ---------- the Sarnath capital and the flag ---------- */
/* flame-shaped locks around a mane: a jagged ring of points */
const mane = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number, n: number) =>
  [...Array(n * 2 + 1)]
    .map((_, i) => {
      const g = ((a0 + ((a1 - a0) * i) / (n * 2)) * Math.PI) / 180,
        r = i % 2 ? r1 : r0;
      return `${(cx + Math.cos(g) * r).toFixed(1)} ${(cy + Math.sin(g) * r).toFixed(1)}`;
    })
    .join('L');
const SIDE = `M-74 0Q-96 -44 -84 -92Q-74 -124 -44 -136L${mane(26, -160, 74, 90, 158, 322, 9)}L104 -208Q118 -200 128 -180L126 -164L104 -160L120 -146L114 -134Q98 -126 84 -122L${mane(26, -160, 64, 78, 46, 70, 2)}L62 -96L60 0H10L12 -56Q-4 -50 -18 -56L-22 0Z`;
/** one seated lion in profile, facing right, carved in pale polished stone */
const Lion: React.FC<{x: number; y: number; s?: number; flip?: boolean; shade?: string}> = ({x, y, s = 1, flip, shade = 'url(#pStoneV)'}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <path d={SIDE} fill={shade} stroke="#4a3424" strokeWidth={4} />
    {/* carved locks and the line of the haunch */}
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const g = ((175 + i * 26) * Math.PI) / 180;
      return <path key={i} d={`M${26 + Math.cos(g) * 30} ${-160 + Math.sin(g) * 30}L${26 + Math.cos(g) * 70} ${-160 + Math.sin(g) * 70}`} stroke="#8a6a4c" strokeWidth={3} opacity={0.8} />;
    })}
    <path d="M-60 -20Q-70 -70 -40 -96" fill="none" stroke="#8a6a4c" strokeWidth={3} opacity={0.8} />
    <path d="M36 -8V-80" stroke="#8a6a4c" strokeWidth={2.5} opacity={0.6} />
    {/* the face: brow, eye, open mouth */}
    <path d="M92 -198L116 -190" fill="none" stroke="#4a3424" strokeWidth={4.5} strokeLinecap="round" />
    <path d="M98 -184Q104 -188 112 -184Q104 -180 98 -184Z" fill="#3a2418" stroke="#3a2418" strokeWidth={2.5} />
    <path d="M104 -160L120 -146L106 -150Z" fill="#5a3a2a" />
  </g>
);
/** the lion capital: three of the four lions show, back to back on a round drum carved with a wheel, over a bell of lotus petals */
export const Capital: React.FC<{t: number; x: number; y: number; s?: number; wheel?: number; turn?: number}> = ({t, x, y, s = 1, wheel = 1, turn = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-62 150L-74 900H74L62 150Z" fill="url(#pPillar)" stroke="#4a3424" strokeWidth={4} />
    {/* the bell of petals */}
    <path d="M-120 140Q-150 40 -96 0H96Q150 40 120 140Z" fill="url(#pStone)" stroke="#4a3424" strokeWidth={4} />
    {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${i * 33} 4Q${i * 36 - 18} 70 ${i * 38} 136Q${i * 36 + 18} 70 ${i * 33} 4`} fill="none" stroke="#8a6a4c" strokeWidth={3} opacity={0.7} />
    ))}
    <rect x={-130} y={128} width={260} height={22} rx={6} fill="url(#pStone)" stroke="#4a3424" strokeWidth={4} />
    {/* the round drum (abacus) */}
    <rect x={-150} y={-74} width={300} height={74} rx={10} fill="url(#pStone)" stroke="#4a3424" strokeWidth={4} />
    <rect x={-156} y={-86} width={312} height={16} rx={6} fill="#f6e6c8" stroke="#4a3424" strokeWidth={3.5} />
    {wheel > 0 && <Wheel x={0} y={-37} r={28} spokes={24} c="#6a4a32" w={3.2} o={wheel} turn={turn} />}
    {[-96, 96].map((d) => (
      <Wheel key={d} x={d} y={-37} r={22} spokes={24} c="#7a5a40" w={2.6} o={0.75} turn={turn} />
    ))}
    {/* lions: one to each side and one facing us */}
    <Lion x={-54} y={-86} s={0.95} flip />
    <Lion x={54} y={-86} s={0.95} />
    <g transform="translate(0 -86)" strokeLinejoin="round">
      <path d="M-48 0L-42 -100Q0 -112 42 -100L48 0Z" fill="url(#pStone)" stroke="#4a3424" strokeWidth={4} />
      <path d="M-36 0L-32 -64H-8L-6 0ZM36 0L32 -64H8L6 0Z" fill="#f2deba" stroke="#4a3424" strokeWidth={3.5} />
      <path d={'M' + mane(0, -160, 62, 80, 0, 360, 11) + 'Z'} fill="url(#pStone)" stroke="#4a3424" strokeWidth={4} />
      {[...Array(11)].map((_, i) => {
        const g = (i / 11) * Math.PI * 2 + 0.14;
        return <path key={i} d={`M${Math.cos(g) * 40} ${-160 + Math.sin(g) * 40}L${Math.cos(g) * 66} ${-160 + Math.sin(g) * 66}`} stroke="#8a6a4c" strokeWidth={3} opacity={0.8} />;
      })}
      {/* a broad, stern face */}
      {/* small round ears, set in the mane */}
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 40} -206) scale(${d} 1)`}>
          <path d="M-14 8Q-14 -18 6 -18Q24 -14 16 14Z" fill="#f2deba" stroke="#4a3424" strokeWidth={3.5} />
          <path d="M-4 6Q-4 -8 6 -8Q12 -4 9 8Z" fill="#b08a64" />
        </g>
      ))}
      {/* a cat's head: wide brow, long flat nose bridge, heavy muzzle */}
      <path d="M-40 -188Q-24 -208 0 -206Q24 -208 40 -188Q46 -168 35 -150Q38 -128 20 -118Q0 -108 -20 -118Q-38 -128 -35 -150Q-46 -168 -40 -188Z" fill="#f6e6c8" stroke="#4a3424" strokeWidth={3.5} />
      <path d="M-10 -196Q-15 -176 -14 -158M10 -196Q15 -176 14 -158" fill="none" stroke="#8a6a4c" strokeWidth={2.6} strokeLinecap="round" />
      <path d="M-34 -178Q-24 -188 -14 -177M34 -178Q24 -188 14 -177" fill="none" stroke="#4a3424" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M-31 -171Q-23 -179 -15 -169Q-24 -164 -31 -171ZM31 -171Q23 -179 15 -169Q24 -164 31 -171Z" fill="#3a2418" />
      <path d="M-15 -157Q0 -163 15 -157Q12 -146 0 -142Q-12 -146 -15 -157Z" fill="#5a3a2a" stroke="#4a3424" strokeWidth={2} strokeLinejoin="round" />
      <path d="M0 -142V-133M0 -133Q-9 -124 -25 -131M0 -133Q9 -124 25 -131" fill="none" stroke="#4a3424" strokeWidth={3.4} strokeLinecap="round" />
      {[-26, -20, 20, 26].map((q, i) => (
        <circle key={q} cx={q} cy={-141 + (i % 3 ? 4 : 0)} r={1.7} fill="#6a4a34" />
      ))}
    </g>
    <Glow x={-40} y={-200} r={140} c="#fff1c8" o={0.25 + 0.05 * sn(t, 3)} />
  </g>
);
/** a wheel of `spokes` spokes */
export const Wheel: React.FC<{x: number; y: number; r: number; spokes?: number; c?: string; w?: number; o?: number; turn?: number}> = ({x, y, r, spokes = 24, c = '#000080', w = 4, o = 1, turn = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`} opacity={o} stroke={c} fill="none" strokeWidth={w}>
    <circle r={r} />
    <circle r={r * 0.16} fill={c} />
    {[...Array(spokes)].map((_, i) => {
      const g = (i / spokes) * Math.PI * 2;
      return <path key={i} d={`M${Math.cos(g) * r * 0.16} ${Math.sin(g) * r * 0.16}L${Math.cos(g) * r} ${Math.sin(g) * r}`} strokeWidth={w * 0.6} />;
    })}
  </g>
);
/** the national flag waving: saffron, white, green in equal bands, a navy wheel of 24 spokes; w = width (3:2) */
export const Flag: React.FC<{t: number; x: number; y: number; w: number; unfurl?: number; wheel?: number}> = ({t, x, y, w, unfurl = 1, wheel = 1}) => {
  const h = (w * 2) / 3,
    W = w * unfurl,
    N = 24,
    wave = (u: number) => Math.sin(u * 5 - t * 4.2) * 14 * u + Math.sin(u * 9 - t * 6.1) * 4 * u,
    edge = (yy: number) => [...Array(N + 1)].map((_, i) => [x + (i / N) * W, y + yy + wave(i / N)] as P),
    band = (y0: number, y1: number) => {
      const a = edge(y0),
        b = edge(y1).reverse();
      return 'M' + [...a, ...b].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
    },
    shade = [...Array(N)].map((_, i) => Math.cos((i / N) * 5 - t * 4.2) * 0.12);
  return (
    <g>
      <rect x={x - 14} y={y - 20} width={12} height={h * 2.6} rx={5} fill="url(#pWood)" stroke={INK} strokeWidth={3} />
      <circle cx={x - 8} cy={y - 26} r={10} fill="url(#pBronze)" stroke={INK} strokeWidth={3} />
      <path d={band(0, h / 3)} fill="#ff9933" />
      <path d={band(h / 3, (2 * h) / 3)} fill="#ffffff" />
      <path d={band((2 * h) / 3, h)} fill="#138808" />
      {shade.map((k, i) => (
        <path key={i} d={`M${x + (i / N) * W} ${y + wave(i / N)}L${x + ((i + 1) / N) * W} ${y + wave((i + 1) / N)}V${y + h + wave((i + 1) / N)}L${x + (i / N) * W} ${y + h + wave(i / N)}Z`} fill={k > 0 ? '#fff' : '#000'} opacity={Math.abs(k)} />
      ))}
      <path d={band(0, h)} fill="none" stroke="#3a2a1a" strokeWidth={2.5} opacity={0.6} />
      {unfurl > 0.5 && wheel > 0 && <Wheel x={x + W / 2} y={y + h / 2 + wave(0.5)} r={h / 3 / 2 * 0.92} spokes={24} c="#000080" w={h * 0.012} o={wheel} />}
    </g>
  );
};

/* ---------- the road: trees, well water, an ox with a bandaged leg ---------- */
/** a young shade tree in a brick guard that grows: g 0..1 */
export const Tree: React.FC<{t: number; x: number; y: number; s?: number; g: number; seed?: number}> = ({t, x, y, s = 1, g, seed = 0}) => {
  if (g <= 0) return null;
  const h = 230 * s * smooth(cl(g * 1.25)),
    leaves = cl((g - 0.2) / 0.8),
    sw = sn(t, 3.3, seed) * 2.5;
  const blobs = [...Array(26)].map((_, i) => {
    const a = rnd(i * 3.3 + seed) * Math.PI * 2,
      r = Math.sqrt(rnd(i * 5.7 + seed)),
      bx = Math.cos(a) * r * (70 + 22 * rnd(seed * 3 + 1)),
      by = Math.sin(a) * r * 56 - 14;
    return [bx, by, 22 + rnd(i * 1.9 + seed) * 16, rnd(i * 7.1 + seed)] as number[];
  });
  const greens = ['#38582a', '#486c30', '#5e8438', '#7a9c48'];
  return (
    <g>
      <ellipse cx={x + 24 * s} cy={y} rx={90 * s * leaves + 30 * s} ry={10 * s + 6 * s * leaves} fill="#3a2a10" opacity={0.3} />
      <path d={`M${x - 5 * s} ${y}Q${x - 4 * s} ${y - h * 0.5} ${x + sw} ${y - h}L${x + 3 * s + sw} ${y - h}Q${x + 4 * s} ${y - h * 0.5} ${x + 6 * s} ${y}Z`} fill="url(#pWood)" stroke="#2a1608" strokeWidth={2.5} />
      <g transform={`translate(${x + sw} ${y - h}) scale(${leaves * s})`}>
        {blobs.map(([bx, by, r], i) => (
          <ellipse key={'o' + i} cx={bx} cy={by} rx={r + 2.5} ry={(r + 2.5) * 0.8} fill="#263a18" />
        ))}
        {blobs.map(([bx, by, r, c], i) => (
          <ellipse key={i} cx={bx + sn(t, 2.6, i * 0.1) * 1.5} cy={by} rx={r} ry={r * 0.8} fill={greens[Math.min(3, Math.floor((c * 0.6 + (-by + 60) / 220) * 4))]} />
        ))}
        {blobs.slice(0, 9).map(([bx, by, r], i) => (
          <ellipse key={'h' + i} cx={bx - r * 0.3} cy={by - r * 0.35} rx={r * 0.45} ry={r * 0.3} fill="#c4d488" opacity={0.28} />
        ))}
      </g>
      {/* the brick guard that protects a planted sapling */}
      <g stroke="#3a1a0a" strokeWidth={2.5}>
        <path d={`M${x - 34 * s} ${y}V${y - 46 * s}Q${x} ${y - 54 * s} ${x + 34 * s} ${y - 46 * s}V${y}Q${x} ${y + 8 * s} ${x - 34 * s} ${y}Z`} fill="#b0623a" />
        {[0, 1, 2].map((r) => (
          <path key={r} d={`M${x - 34 * s} ${y - 14 * s - r * 14 * s}Q${x} ${y - 6 * s - r * 14 * s} ${x + 34 * s} ${y - 14 * s - r * 14 * s}`} fill="none" strokeWidth={1.6} opacity={0.7} />
        ))}
      </g>
    </g>
  );
};
/** a humped ox (zebu) standing, facing left; bandage 0..1 wraps its near front leg; head 0..1 lowers it towards the herbs */
export const Ox: React.FC<{t: number; x: number; y: number; s?: number; bandage?: number; head?: number; seed?: number}> = ({t, x, y, s = 1, bandage = 0, head = 0, seed = 0}) => {
  const tail = sn(t, 1.7, seed) * 10,
    nod = head * 18 + sn(t, 3.1, seed) * 1.5,
    ear = sn(t, 2.2, seed + 0.4) * 5,
    br = 1 + sn(t, 3.6, seed) * 0.01;
  const leg = (d: string, c: string) => <path d={d} fill={c} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#3a2418" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={30} cy={0} rx={190} ry={16} fill="#2a1a0a" opacity={0.3} stroke="none" />
      {/* far legs */}
      {leg('M116 -120Q112 -84 122 -64Q118 -32 124 -8H138Q138 -36 142 -62Q152 -90 150 -120Z', '#a8967e')}
      {leg('M-62 -112Q-64 -80 -56 -62Q-60 -30 -54 -8H-40Q-42 -36 -38 -60Q-32 -86 -32 -112Z', '#a8967e')}
      <path d={`M168 -206Q190 -170 ${186 + tail} -96`} fill="none" strokeWidth={5} />
      <path d={`M${186 + tail} -104q${4 + tail * 0.2} 18 -2 34q-8 -16 2 -34z`} fill="#4a3424" />
      {/* body, hump, dewlap */}
      <g transform={`scale(1 ${br})`}>
        <path d="M-104 -220Q-98 -296 -44 -252Q40 -238 130 -230Q182 -222 178 -168Q174 -122 146 -104Q40 -84 -50 -100Q-100 -108 -112 -140Q-118 -180 -104 -220Z" fill="url(#pOx)" />
        <path d="M-50 -104Q40 -96 146 -106Q150 -120 140 -130Q40 -120 -50 -124Z" fill="#8a7660" opacity={0.35} stroke="none" />

        <path d="M-106 -168Q-128 -124 -98 -106Q-88 -134 -94 -164Z" fill="#e6d8c0" />
        <path d="M-104 -220Q-98 -296 -44 -252Q-20 -200 -60 -170Q-100 -160 -112 -140Q-118 -180 -104 -220Z" fill="#5a4a3a" opacity={0.35} stroke="none" />
        <path d="M-70 -200Q-40 -170 -50 -124M110 -214Q90 -170 120 -118" fill="none" stroke="#8a7660" strokeWidth={2.5} opacity={0.7} />
        <ellipse cx={30} cy={-200} rx={80} ry={16} fill="#fffaf0" opacity={0.35} stroke="none" />
      </g>
      {/* near legs, the front one bandaged */}
      {leg('M94 -118Q90 -82 100 -62Q96 -30 102 -8H116Q116 -36 120 -60Q130 -88 128 -118Z', '#d2c0a4')}
      {leg('M-94 -116Q-98 -82 -88 -62Q-92 -30 -86 -8H-72Q-74 -34 -70 -60Q-62 -86 -62 -116Z', '#d2c0a4')}
      <path d="M100 -10H118L119 0H99ZM-88 -10H-70L-69 0H-89Z" fill="#3a2418" />
      {bandage > 0 && (
        <g>
          {[0, 1, 2].map((i) => (i < bandage * 3 ? <path key={i} d={`M-93 ${-70 + i * 12}Q-80 ${-76 + i * 12} -66 ${-72 + i * 12}V${-62 + i * 12}Q-80 ${-66 + i * 12} -93 ${-60 + i * 12}Z`} fill="#fffaf0" strokeWidth={2.5} /> : null))}
          {bandage > 0.9 && <path d="M-66 -58l14 6l-6 7z" fill="#fffaf0" strokeWidth={2.5} />}
        </g>
      )}
      {/* neck and head */}
      <g transform={`rotate(${-nod} -100 -200)`}>
        <path d="M-96 -228Q-140 -232 -158 -206L-148 -160Q-120 -150 -102 -156Z" fill="url(#pOx)" />
        <path d="M-150 -216Q-176 -224 -192 -196L-206 -150Q-208 -130 -190 -126Q-170 -128 -160 -150L-144 -190Z" fill="url(#pOx)" />
        <ellipse cx={-198} cy={-140} rx={13} ry={15} fill="#6a5040" />
        <circle cx={-202} cy={-144} r={2.5} fill="#2a1a10" stroke="none" />
        <path d="M-158 -218Q-170 -248 -152 -266M-146 -214Q-150 -244 -132 -258" fill="none" strokeWidth={8} stroke="#3a2418" />
        <path d="M-158 -218Q-170 -248 -152 -266M-146 -214Q-150 -244 -132 -258" fill="none" strokeWidth={3.5} stroke="#ece0c4" />
        <path d={`M-146 -202Q-124 ${-212 + ear} -110 ${-200 + ear}Q-128 -192 -146 -194Z`} fill="#d8c8ae" />
        <path d="M-174 -194q6 -5 12 0" fill="none" strokeWidth={3.5} />
      </g>
    </g>
  );
};
/** a round brass magnifier; children are seen through the glass, k times larger, about the lens centre */
export const Lens: React.FC<{id: string; x: number; y: number; r?: number; k?: number; t: number; children?: any; o?: number}> = ({id, x, y, r = 150, k = 1.8, t, children, o = 1}) => (
  <g opacity={o}>
    <path d={`M${x + r * 0.7} ${y + r * 0.7}L${x + r * 1.55} ${y + r * 1.55}`} stroke={INK} strokeWidth={r * 0.26} strokeLinecap="round" />
    <path d={`M${x + r * 0.7} ${y + r * 0.7}L${x + r * 1.55} ${y + r * 1.55}`} stroke="url(#pWood)" strokeWidth={r * 0.17} strokeLinecap="round" />
    <clipPath id={'lc' + id}>
      <circle cx={x} cy={y} r={r} />
    </clipPath>
    <g clipPath={`url(#lc${id})`}>
      <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>{children}</g>
      <circle cx={x} cy={y} r={r} fill="#fff8e0" opacity={0.08} />
      <path d={`M${x - r * 0.6} ${y - r * 0.2}A${r * 0.65} ${r * 0.65} 0 0 1 ${x - r * 0.1} ${y - r * 0.62}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" opacity={0.6 + 0.2 * sn(t, 2)} strokeLinecap="round" />
    </g>
    <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={r * 0.17} />
    <circle cx={x} cy={y} r={r} fill="none" stroke="url(#pBronze)" strokeWidth={r * 0.1} />
  </g>
);
/** a light lifting off the ground, one for a life; `a` = when it rises */
export const Souls: React.FC<{t: number; a: number; n: number; x0: number; x1: number; y0: number; y1: number; seed?: number; span?: number; c?: string; r?: number}> = ({t, a, n, x0, x1, y0, y1, seed = 0, span = 2, c = '#ffe6b0', r = 5}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const st = a + rnd(i * 1.3 + seed) * span,
        d = t - st;
      if (d < 0) return null;
      const q = rnd(i * 4.1 + seed),
        gx = mix(x0, x1, rnd(i * 2.7 + seed)),
        gy = mix(y0, y1, q),
        k = 0.4 + q * 0.9,
        Y = gy - d * (70 + 70 * rnd(i * 9 + seed)) * k,
        X = gx + sn(t, 3 + rnd(i) * 2, rnd(i * 5)) * 12 * k;
      const o = cl(d * 1.5) * cl((Y + 200) / 400);
      return (
        <g key={i} opacity={o}>
          <circle cx={X} cy={Y} r={r * 3.2 * k} fill={c} opacity={0.18} />
          <circle cx={X} cy={Y} r={r * k} fill="#fffaf0" />
        </g>
      );
    })}
  </g>
);
/** a long palm-leaf page on a low stand, written on line by line: n = how many marks so far */
export const PalmLeaf: React.FC<{x: number; y: number; s?: number; n: number}> = ({x, y, s = 1, n}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-120 0L100 -118M120 0L-100 -112" stroke="#3a1a0a" strokeWidth={9} />
    <path d="M-150 -112L160 -126L162 -112L-148 -98Z" fill="url(#pWood)" />
    <path d="M-160 -150Q0 -168 170 -160L176 -120Q0 -128 -156 -110Z" fill="url(#pLeaf)" />
    <circle cx={-90} cy={-134} r={5} fill="#5a3a1a" stroke="none" />
    <circle cx={90} cy={-141} r={5} fill="#5a3a1a" stroke="none" />
    <g transform="translate(-140 -146) skewY(-2)">
      <Marks x={0} y={0} cols={22} rows={2} s={12} n={n} c="#3a1a08" lit="#f8e8c0" seed={9} />
    </g>
  </g>
);
/** a heart-shaped pipal (bodhi) leaf of light, the sign of the Buddha's teaching */
export const Bodhi: React.FC<{t: number; x: number; y: number; s?: number; o?: number}> = ({t, x, y, s = 1, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <Glow x={x} y={y} r={300 * s} c="#ffe7a0" o={0.8} />
      <g transform={`translate(${x} ${y}) rotate(${sn(t, 4.4) * 4}) scale(${s})`} stroke="#8a5a10" strokeWidth={4} strokeLinejoin="round">
        <path d="M0 -96C40 -128 104 -92 92 -20C82 40 34 74 0 176C-34 74 -82 40 -92 -20C-104 -92 -40 -128 0 -96Z" fill="url(#pBronze)" />
        <path d="M0 -96V-140M0 -96V150M0 -40L-58 -70M0 -40L58 -70M0 10L-70 -18M0 10L70 -18M0 60L-48 34M0 60L48 34" stroke="#a8721a" strokeWidth={3} fill="none" />
      </g>
    </g>
  );
/** a polished stone pillar with a bell capital and a seated lion on top; glint 0..1 runs a highlight up its shaft */
export const Pillar: React.FC<{t: number; x: number; y: number; h: number; s?: number; glint?: number; rise?: number}> = ({t, x, y, h, s = 1, glint = -1, rise = 1}) => {
  const H = h * rise,
    w = 44 * s;
  return (
    <g>
      <ellipse cx={x + 60 * s} cy={y} rx={110 * s} ry={14 * s} fill="#1a0a04" opacity={0.35} />
      <defs>
        <clipPath id={'pc' + Math.round(x)}>
          <rect x={x - 200 * s} y={y - H - 300 * s} width={400 * s} height={H + 300 * s} />
        </clipPath>
      </defs>
      <g clipPath={`url(#pc${Math.round(x)})`}>
        <path d={`M${x - w} ${y}L${x - w * 0.72} ${y - h}H${x + w * 0.72}L${x + w} ${y}Z`} fill="url(#pPillar)" stroke="#4a2e18" strokeWidth={3.5 * s} />
        {glint >= 0 && glint <= 1 && <path d={`M${x - w * 0.5} ${y - h * glint + 40 * s}L${x - w * 0.36} ${y - h * glint - 60 * s}`} stroke="#fff" strokeWidth={10 * s} strokeLinecap="round" opacity={Math.sin(glint * Math.PI)} />}
        <g transform={`translate(${x} ${y - h}) scale(${s * 0.42})`}>
          <path d="M-100 0Q-130 -80 -80 -110H80Q130 -80 100 0Z" fill="url(#pStone)" stroke="#4a2e18" strokeWidth={7} />
          {[-2, -1, 0, 1, 2].map((i) => (
            <path key={i} d={`M${i * 36} -108Q${i * 40 - 12} -50 ${i * 42} -4`} stroke="#8a6a4c" strokeWidth={5} fill="none" />
          ))}
          <rect x={-110} y={-150} width={220} height={44} rx={8} fill="url(#pStone)" stroke="#4a2e18" strokeWidth={7} />
          <g transform="translate(-40 -150) scale(1.1)">
            <Lion x={0} y={0} />
          </g>
        </g>
      </g>
    </g>
  );
};

/** soft big words for the cinematic look: thin dark edge, slow fade, no bounce */
export const Title: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; children: string; sp?: number; edge?: string}> = ({t, a, b = 1e9, x, y, s = 90, c = '#fff4dc', children, sp = 0.12, edge = '#12060a'}) => {
  if (t < a || t > b + 0.6) return null;
  const p = pr(t, a, a + 0.8, eo) * (1 - pr(t, b, b + 0.6));
  return (
    <text
      x={x}
      y={y + (1 - p) * 16}
      textAnchor="middle"
      fontFamily={fontFamily}
      fontWeight={800}
      fontSize={s}
      letterSpacing={s * sp}
      fill={c}
      opacity={p}
      stroke={edge}
      strokeWidth={s * 0.14}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {children}
    </text>
  );
};
