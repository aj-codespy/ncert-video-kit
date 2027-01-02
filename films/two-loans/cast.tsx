// The family, their faces, and every prop of "two loans". People and places are painted; the props are drawn here so they can act.
import React from 'react';
import {Coin, Glow, Pic, Txt, back, blink, cl, eio, eo, fontFamily, hOf, mix, mixc, pr, rnd, sn, type P} from '@kit';

export const INK = '#4a1f12'; // the warm dark outline used on every drawn thing, like the paintings
export const NAVY = '#1d2a55';
export const MAROON = '#7d1d3a';
export const FUCHSIA = '#e0338a';
export const SAFFRON = '#f39a1e';
export const MARIGOLD = '#ffc21a';
export const IVORY = '#fff6e4';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 0 before a, rises over d, stays 1 until b, falls over d */
export const win = (t: number, a: number, b: number, d = 0.3) => pr(t, a, a + d, eo) * (1 - pr(t, b - d, b, eio));

/* ------------------------------------------------------------------ shading ---- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="gSilk" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ff7ab8" />
      <stop offset=".45" stopColor="#e0338a" />
      <stop offset="1" stopColor="#a0175c" />
    </linearGradient>
    <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff2b0" />
      <stop offset=".45" stopColor="#f2b832" />
      <stop offset="1" stopColor="#a8640e" />
    </linearGradient>
    <linearGradient id="gBrass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#a8640e" />
      <stop offset=".3" stopColor="#ffe08a" />
      <stop offset=".6" stopColor="#e0a030" />
      <stop offset="1" stopColor="#8d5212" />
    </linearGradient>
    <linearGradient id="gPaper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#f3e6cc" />
    </linearGradient>
    <linearGradient id="gSteel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#8d9aa5" />
      <stop offset=".35" stopColor="#f4f8fb" />
      <stop offset=".7" stopColor="#b9c4cc" />
      <stop offset="1" stopColor="#7c8893" />
    </linearGradient>
    <linearGradient id="gRed" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ff8a6a" />
      <stop offset=".5" stopColor="#e8452f" />
      <stop offset="1" stopColor="#a52416" />
    </linearGradient>
    <linearGradient id="gSaffron" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffd27a" />
      <stop offset=".5" stopColor="#f39a1e" />
      <stop offset="1" stopColor="#c0650a" />
    </linearGradient>
    <linearGradient id="gIndigo" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7d93e8" />
      <stop offset=".5" stopColor="#3e55b8" />
      <stop offset="1" stopColor="#24327a" />
    </linearGradient>
    <linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#d99a5a" />
      <stop offset="1" stopColor="#8a4e22" />
    </linearGradient>
    <linearGradient id="gLeaf" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#a6e36a" />
      <stop offset="1" stopColor="#3f8f2c" />
    </linearGradient>
    <linearGradient id="gDry" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#f2d46a" />
      <stop offset="1" stopColor="#b88a2a" />
    </linearGradient>
    <linearGradient id="gSkin" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#f2b98a" />
      <stop offset="1" stopColor="#c47f52" />
    </linearGradient>
    <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#9fd6ff" />
      <stop offset="1" stopColor="#e6f6ff" />
    </linearGradient>
    <radialGradient id="gShine" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".9" />
      <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/* ------------------------------------------------------------------ people ---- */
export type Id = 'dadi_point' | 'dadi_sew' | 'meera_talk' | 'meera_carry' | 'meera_read' | 'arjun_stand' | 'arjun_kneel';
export type Mood = 'calm' | 'happy' | 'joy' | 'shock' | 'worry' | 'sly' | 'sad' | 'proud';
type FaceSpec = {eyes: [number, number, number][]; brow?: boolean; mouth?: [number, number, number] | null; skin: string; profile?: boolean; lid?: string};
const HAIR = '#2a1a17';
// eyes [x, y, r] and mouth [x, y, half-width], in the picture's own pixels (read off enlarged crops of each pose)
const FACES: Record<Id, FaceSpec> = {
  dadi_point: {eyes: [[268, 174, 18], [360, 173, 18]], mouth: [313, 246, 26], skin: '#dd9c6e', brow: false},
  dadi_sew: {eyes: [[370, 178, 15], [438, 177, 13]], mouth: [393, 250, 19], skin: '#d8956a', brow: false},
  meera_talk: {eyes: [[330, 156, 14], [390, 154, 14]], mouth: [357, 216, 22], skin: '#e6a06c'},
  meera_carry: {eyes: [[466, 149, 13]], mouth: [471, 205, 11], skin: '#e6a06c', profile: true},
  meera_read: {eyes: [[326, 176, 14], [387, 174, 14]], mouth: [357, 232, 21], skin: '#e6a06c'},
  arjun_stand: {eyes: [[421, 156, 15], [485, 156, 15]], mouth: [453, 230, 19], skin: '#e29e6b'},
  arjun_kneel: {eyes: [[262, 196, 13], [322, 204, 13]], mouth: [314, 266, 15], skin: '#e09b68'},
};
const RULER = 1444; // arjun_stand's height in pixels: every pose is on one sheet at one scale

const PFace: React.FC<{t: number; f: FaceSpec; mood: Mood; lx: number; ly: number; talk: number; seed: number}> = ({t, f, mood, lx, ly, talk, seed}) => {
  const shut = Math.max(blink(t, seed), mood === 'joy' ? 1 : 0);
  const down = mood === 'sad' || mood === 'worry';
  return (
    <g>
      {f.eyes.map(([x, y, r], i) => {
        const d = f.eyes.length > 1 ? (i ? 1 : -1) : 1;
        const rx = r * (f.profile ? 0.7 : 0.8),
          ry = r * (mood === 'shock' ? 1.25 : 1);
        const ba = mood === 'worry' || mood === 'sad' ? d * -16 : mood === 'sly' ? d * 12 : mood === 'shock' ? 0 : mood === 'proud' ? d * 6 : d * 3;
        const by = y - r * (mood === 'shock' ? 2.3 : 1.85);
        return (
          <g key={i}>
            {shut > 0.6 ? (
              <path d={`M${x - rx} ${y}Q${x} ${y + (mood === 'joy' ? -r * 0.9 : r * 0.5)} ${x + rx} ${y}`} stroke={HAIR} strokeWidth={r * 0.32} fill="none" strokeLinecap="round" />
            ) : (
              <g>
                <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fffaf0" />
                <ellipse cx={x + lx * rx * 0.45} cy={y + ly * ry * 0.4} rx={rx * 0.62} ry={ry * 0.66} fill="#2b1810" />
                <circle cx={x + lx * rx * 0.45 + rx * 0.22} cy={y + ly * ry * 0.4 - ry * 0.25} r={r * 0.2} fill="#fff" />
                {(down || mood === 'sly') && <path d={`M${x - rx * 1.1} ${y - ry * 1.1}H${x + rx * 1.1}V${y - ry * (mood === 'sly' ? 0.1 : 0.35)}H${x - rx * 1.1}Z`} fill={f.skin} />}
                <path d={`M${x - rx * 1.05} ${y - ry * (down ? 0.3 : mood === 'sly' ? 0.05 : 0.55)}Q${x} ${y - ry * (down ? 0.55 : 1.25)} ${x + rx * 1.05} ${y - ry * (down ? 0.3 : 0.55)}`} stroke={HAIR} strokeWidth={r * 0.26} fill="none" strokeLinecap="round" />
              </g>
            )}
            {f.brow !== false && (
              <path
                d={`M${x - r * 1.05} ${by + r * 0.15}Q${x} ${by - r * 0.35} ${x + r * 1.05} ${by + r * 0.15}`}
                transform={`rotate(${ba} ${x} ${by})`}
                stroke={HAIR}
                strokeWidth={r * 0.42}
                fill="none"
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}
      {f.mouth && (() => {
        const [x, y, w] = f.mouth,
          open = talk > 0 ? Math.abs(Math.sin(t * 13 + seed * 3)) * Math.abs(Math.sin(t * 5.1)) * talk : 0;
        if (mood === 'shock') return <ellipse cx={x} cy={y + w * 0.2} rx={w * 0.4} ry={w * 0.55} fill="#6b2230" />;
        if (mood === 'joy' || open > 0.15 || mood === 'proud')
          return (
            <path
              d={`M${x - w} ${y}Q${x} ${y + w * 0.25} ${x + w} ${y}Q${x} ${y + w * (mood === 'joy' ? 1.3 : 0.4 + open * 0.9)} ${x - w} ${y}Z`}
              fill="#7c2a33"
              stroke="#5a1a22"
              strokeWidth={w * 0.12}
              strokeLinejoin="round"
            />
          );
        if (mood === 'worry' || mood === 'sad') return <path d={`M${x - w * 0.75} ${y + w * 0.3}Q${x} ${y - w * 0.3} ${x + w * 0.75} ${y + w * 0.3}`} stroke="#7c2a33" strokeWidth={w * 0.2} fill="none" strokeLinecap="round" />;
        if (mood === 'sly') return <path d={`M${x - w * 0.8} ${y + w * 0.05}Q${x} ${y + w * 0.3} ${x + w * 0.9} ${y - w * 0.35}`} stroke="#7c2a33" strokeWidth={w * 0.2} fill="none" strokeLinecap="round" />;
        return <path d={`M${x - w * 0.8} ${y}Q${x} ${y + w * (mood === 'happy' ? 0.7 : 0.4)} ${x + w * 0.8} ${y}`} stroke="#7c2a33" strokeWidth={w * 0.2} fill="none" strokeLinecap="round" />;
      })()}
    </g>
  );
};

/** a person: x, y = the point between the feet; h = how tall Arjun would stand on screen, so everyone keeps one scale */
export const Who: React.FC<{
  t: number;
  id: Id;
  x: number;
  y: number;
  h: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  flip?: boolean;
  a?: number;
  o?: number;
  talk?: number;
  seed?: number;
  shadow?: number;
  sq?: number;
}> = ({t, id, x, y, h, mood = 'calm', lx = 0, ly = 0, flip, a = 0, o = 1, talk = 0, seed = 0.4, shadow = 0.28, sq = 0}) => {
  if (o <= 0) return null;
  const W = wOf(id),
    H = hOf(id, W);
  const k = h / RULER,
    breathe = 1 + sn(t, 3.1, seed) * 0.006 + sq,
    sway = sn(t, 4.3, seed) * 0.6;
  return (
    <g opacity={cl(o)}>
      {shadow > 0 && <ellipse cx={x} cy={y} rx={W * k * 0.42} ry={W * k * 0.07} fill="#5a3418" opacity={shadow} />}
      <g transform={`translate(${x} ${y}) rotate(${a + sway}) scale(${flip ? -k : k} ${k * breathe}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {id === 'dadi_sew' && <path d="M458 150q14 -2 20 10q-4 12 -18 12" fill="#c9c6c6" stroke="#8d8a8a" strokeWidth={3} />}
        <PFace t={t} f={FACES[id]} mood={mood} lx={flip ? -lx : lx} ly={ly} talk={talk} seed={seed} />
      </g>
    </g>
  );
};
const WIDTH: Record<Id, number> = {dadi_point: 650, dadi_sew: 772, meera_talk: 783, meera_carry: 762, meera_read: 587, arjun_stand: 721, arjun_kneel: 803};
const wOf = (id: Id) => WIDTH[id];
/** where a pixel of a pose lands on screen, for a person drawn with Who at x, y, h */
export const spot = (id: Id, x: number, y: number, h: number, px: number, py: number, flip = false): P => {
  const k = h / RULER,
    W = wOf(id),
    H = hOf(id, W);
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
export const HANDS = {
  dadi_point: [60, 210] as P,
  dadi_sew_l: [566, 345] as P,
  dadi_sew_r: [684, 300] as P,
  meera_carry: [640, 530] as P,
  meera_read_l: [372, 432] as P,
  meera_read_r: [548, 440] as P,
  arjun_palm: [105, 400] as P,
  arjun_kneel_l: [40, 830] as P,
  arjun_kneel_r: [275, 730] as P,
  meera_talk_l: [60, 310] as P,
  meera_talk_r: [735, 365] as P,
};

/* ------------------------------------------------------------------ small parts ---- */
export const Shadow: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.3}) => <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.09} fill="#5a3418" opacity={o} />;

/** a word or number with a white edge, drawn as a vector */
export const Word: React.FC<{x: number; y: number; s: number; c?: string; edge?: string; o?: number; anchor?: 'middle' | 'start' | 'end'; w?: number; children: any; r?: number}> = ({x, y, s, c = NAVY, edge = '#ffffff', o = 1, anchor = 'middle', w = 800, children, r = 0}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={w} fontSize={s} fill={c} stroke={edge} strokeWidth={edge === 'none' ? 0 : s * 0.16} strokeLinejoin="round" paintOrder="stroke" opacity={o} transform={r ? `rotate(${r} ${x} ${y})` : undefined}>
    {children}
  </text>
);

/** a sweet in a round brass plate: laddoo or barfi */
export const Laddoo: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#ffb02e" stroke={INK} strokeWidth={r * 0.08} />
    {[...Array(6)].map((_, i) => (
      <circle key={i} cx={Math.cos(i * 1.7) * r * 0.55} cy={Math.sin(i * 2.3) * r * 0.5} r={r * 0.09} fill="#d9780f" />
    ))}
    <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.3} ry={r * 0.18} fill="#fff6c8" opacity=".8" />
  </g>
);

/** a sweet box: fuchsia card, gold ribbon. w wide, sits on y */
export const SweetBox: React.FC<{x: number; y: number; w?: number; a?: number; lid?: number}> = ({x, y, w = 120, a = 0, lid = 0}) => {
  const h = w * 0.42;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={w * 0.025} strokeLinejoin="round">
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.04} fill="url(#gSilk)" />
      <rect x={-w * 0.07} y={-h} width={w * 0.14} height={h} fill="url(#gGold)" strokeWidth={w * 0.012} />
      <rect x={-w / 2} y={-h * 0.62} width={w} height={h * 0.18} fill="url(#gGold)" strokeWidth={w * 0.012} />
      <path d={`M0 ${-h}q${-w * 0.18} ${-w * 0.16} ${-w * 0.22} ${-w * 0.02}q${w * 0.1} ${w * 0.06} ${w * 0.22} ${w * 0.02}q${w * 0.18} ${-w * 0.16} ${w * 0.22} ${-w * 0.02}q${-w * 0.1} ${w * 0.06} ${-w * 0.22} ${w * 0.02}`} fill="#ffd24a" strokeWidth={w * 0.015} />
      <rect x={-w * 0.45} y={-h * 0.92} width={w * 0.3} height={h * 0.12} rx={3} fill="#fff" opacity=".35" stroke="none" />
      {lid > 0 && <rect x={-w / 2} y={-h - w * 0.1 * lid} width={w} height={w * 0.08} fill="url(#gSilk)" transform={`rotate(${-20 * lid} ${-w / 2} ${-h})`} />}
    </g>
  );
};

/** a price tag on a string, swinging */
export const PriceTag: React.FC<{t: number; x: number; y: number; s?: number; text: string; c?: string; a?: number}> = ({t, x, y, s = 1, text, c = MARIGOLD, a}) => {
  const sw = a ?? sn(t, 1.6) * 6;
  const w = Math.max(180, text.length * 34 + 60);
  return (
    <g transform={`translate(${x} ${y}) rotate(${sw}) scale(${s})`} strokeLinejoin="round">
      <path d={`M0 0L${-w * 0.12} 46`} stroke={INK} strokeWidth={4} />
      <g transform="translate(-30 40) rotate(-8)">
        <path d={`M0 0H${w}V96H0L-36 48Z`} fill={c} stroke={INK} strokeWidth={6} />
        <circle cx={-8} cy={48} r={9} fill="#fff" stroke={INK} strokeWidth={4} />
        <rect x={10} y={10} width={w - 24} height={14} rx={7} fill="#fff" opacity=".4" />
        <text x={w / 2 + 4} y={68} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={54} fill={INK}>
          {text}
        </text>
      </g>
    </g>
  );
};

/** a speech bubble with words; tail points to (tx, ty) relative to the bubble centre */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; s?: number; p?: number; tx?: number; ty?: number; fill?: string; children?: any; think?: boolean}> = ({x, y, w, h, s = 1, p = 1, tx = -60, ty = 110, fill = '#ffffff', children, think}) => {
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * p})`} strokeLinejoin="round">
      {think ? (
        <g fill={fill} stroke={NAVY} strokeWidth={5}>
          <circle cx={tx * 0.6} cy={ty * 0.6} r={14} />
          <circle cx={tx} cy={ty} r={8} />
        </g>
      ) : (
        <path d={`M${-w * 0.12} ${h / 2 - 6}L${tx} ${ty}L${w * 0.1} ${h / 2 - 6}Z`} fill={fill} stroke={NAVY} strokeWidth={5} />
      )}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(h / 2, 46)} fill={fill} stroke={NAVY} strokeWidth={5} />
      {!think && <path d={`M${-w * 0.12 + 5} ${h / 2 - 5}L${w * 0.1 - 5} ${h / 2 - 5}`} stroke={fill} strokeWidth={8} />}
      {children}
    </g>
  );
};

/* ------------------------------------------------------------------ Dadi's cushion ---- */
const RULE = ['NEVER', 'BORROW', 'MONEY'];
// widths of Montserrat ExtraBold capitals, in em: the rule is centred from these so BORROW stays inside the ivory panel
const CAP: Record<string, number> = {N: 0.78, E: 0.62, V: 0.72, R: 0.69, B: 0.7, O: 0.8, W: 1.03, M: 0.93, Y: 0.66};
const RS = 64;
const capW = (w: string) => [...w].reduce((a, c) => a + (CAP[c] ?? 0.7) * RS - 2, 0);
const SMALL = 'terms and conditions: if the risk is high and nothing protects you, think twice. ask about the interest, the collateral, the papers and the repayment. prefer banks and cooperatives. family may lend kindly. ';
/** the cushion, about 2*r wide. letters = how many letters of the rule are stitched; edge = how much of the small print; glow = how much BORROW shines */
export const Cushion: React.FC<{t: number; x: number; y: number; r?: number; a?: number; letters?: number; edge?: number; glow?: number; needle?: boolean}> = ({t, x, y, r = 300, a = 0, letters = 99, edge = 0, glow = 0, needle}) => {
  const k = r / 300;
  let left = letters;
  const rows = RULE.map((w) => {
    const n = Math.max(0, Math.min(w.length, Math.floor(left)));
    left -= w.length;
    return w.slice(0, n);
  });
  // where the needle is: just after the last stitched letter
  const row = rows.findIndex((s, i) => s.length < RULE[i].length);
  const ri = row < 0 ? 2 : row,
    nx = -capW(RULE[ri]) / 2 + capW(rows[ri]) + 6,
    ny = -92 + ri * 92;
  const sm = Math.floor(SMALL.length * 2 * cl(edge));
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} strokeLinejoin="round">
      <ellipse cx={10} cy={300} rx={280} ry={26} fill="#5a3418" opacity=".25" />
      {/* tassels */}
      {[[-292, -292], [292, -292], [-292, 292], [292, 292]].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx} ${cy}) rotate(${(i % 2 ? 1 : -1) * 45 + (cy > 0 ? (i % 2 ? 90 : -90) : 0) + sn(t, 2.4, i * 0.3) * 6})`}>
          <path d="M0 0L-12 54L12 54Z" fill="url(#gGold)" stroke={INK} strokeWidth={4} />
          <circle r={12} fill="url(#gGold)" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <path d="M-280 -270Q0 -300 280 -270Q300 0 280 270Q0 300 -280 270Q-300 0 -280 -270Z" fill="url(#gSilk)" stroke={INK} strokeWidth={8} />
      <path d="M-244 -236Q0 -262 244 -236Q262 0 244 236Q0 262 -244 236Q-262 0 -244 -236Z" fill="none" stroke="url(#gGold)" strokeWidth={22} />
      <path d="M-244 -236Q0 -262 244 -236Q262 0 244 236Q0 262 -244 236Q-262 0 -244 -236Z" fill="none" stroke={INK} strokeWidth={2.5} opacity=".5" />
      <path d="M-200 -196Q0 -216 200 -196Q216 0 200 196Q0 216 -200 196Q-216 0 -200 -196Z" fill={IVORY} stroke={INK} strokeWidth={4} />
      {/* paisleys in the corners */}
      {[[-160, -158, 0], [160, -158, 90], [160, 158, 180], [-160, 158, 270]].map(([cx, cy, g], i) => (
        <path key={i} transform={`translate(${cx} ${cy}) rotate(${g})`} d="M0 18C-26 18 -24 -16 0 -20C16 -22 22 -6 12 4C6 10 0 6 2 0" fill="none" stroke={FUCHSIA} strokeWidth={5} strokeLinecap="round" />
      ))}
      {rows.map((s, i) => {
        const bright = i === 1 ? glow : 0;
        return (
          <g key={i}>
            {bright > 0 && <rect x={-185} y={-140 + i * 90} width={370} height={92} rx={40} fill="#fff2a0" opacity={bright * (0.6 + 0.25 * sn(t, 0.6))} />}
            <text x={-capW(RULE[i]) / 2} y={-66 + i * 90} fontFamily={fontFamily} fontWeight={800} fontSize={RS} fill={bright > 0 ? mixc(MAROON, '#e8452f', bright) : MAROON} letterSpacing={-2}>
              {s}
            </text>
            <text x={-capW(RULE[i]) / 2} y={-66 + i * 90} fontFamily={fontFamily} fontWeight={800} fontSize={RS} fill="none" stroke="#ffd7e8" strokeWidth={1.6} strokeDasharray="5 7" letterSpacing={-2} opacity=".85">
              {s}
            </text>
          </g>
        );
      })}
      {needle && (
        <g transform={`translate(${nx - RULE[ri].length * 0 - 0} ${ny + 10}) rotate(${-35 + sn(t, 0.35) * 14})`}>
          <path d={`M0 0Q${60 + sn(t, 0.7) * 20} -30 120 -120`} stroke={MAROON} strokeWidth={3} fill="none" />
          <path d="M0 -4L70 -84L74 -80L4 4Z" fill="url(#gSteel)" stroke="#57626b" strokeWidth={2} />
        </g>
      )}
      {edge > 0.01 && edge < 0.99 && (() => {
        // a bright needle racing round the border, just ahead of the small print
        const q = (edge * 4) % 4,
          f = q % 1,
          side = Math.floor(q),
          px = [mix(-224, 224, f), 228, mix(224, -224, f), -228][side],
          py = [-222, mix(-216, 216, f), 222, mix(216, -216, f)][side];
        return (
          <g transform={`translate(${px} ${py}) rotate(${side * 90 - 30})`}>
            <Glow x={0} y={0} r={34} c="#ffffff" o={0.8} />
            <path d="M-20 0L20 0" stroke="#57626b" strokeWidth={5} strokeLinecap="round" />
            <path d="M-20 0L20 0" stroke="#eef3f6" strokeWidth={2.5} strokeLinecap="round" />
          </g>
        );
      })()}
      {sm > 0 && (
        <g>
          <path id="cushEdge" d="M-224 -216Q0 -240 224 -216Q240 0 224 216Q0 240 -224 216Q-240 0 -224 -216" fill="none" />
          <text fontFamily={fontFamily} fontWeight={600} fontSize={11.5} fill={MAROON} letterSpacing={0.3}>
            <textPath href="#cushEdge">{(SMALL + SMALL).slice(0, sm)}</textPath>
          </text>
        </g>
      )}
    </g>
  );
};

/** a gold photo frame on a little stand, holding a painted face (child = the person, drawn around 0,0) */
export const Frame: React.FC<{x: number; y: number; w: number; tip?: number; id: string; children: any}> = ({x, y, w, tip = 0, id, children}) => {
  const h = w * 1.22;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cx={0} cy={2} rx={w * 0.55} ry={w * 0.07} fill="#5a3418" opacity={0.3} />
      <g transform={`rotate(${tip * 28}) scale(1 ${1 - tip * 0.25})`}>
        <clipPath id={id}>
          <rect x={-w / 2 + w * 0.12} y={-h + w * 0.12} width={w * 0.76} height={h - w * 0.24} rx={w * 0.3} />
        </clipPath>
        <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.36} fill="url(#gGold)" stroke={INK} strokeWidth={w * 0.03} />
        <rect x={-w / 2 + w * 0.12} y={-h + w * 0.12} width={w * 0.76} height={h - w * 0.24} rx={w * 0.3} fill="#bfe3f2" stroke={INK} strokeWidth={w * 0.02} />
        <g clipPath={`url(#${id})`}>{children}</g>
        <path d={`M${-w * 0.28} ${-h + w * 0.25}q${w * 0.1} ${-w * 0.06} ${w * 0.2} ${-w * 0.04}`} stroke="#fff" strokeWidth={w * 0.04} fill="none" strokeLinecap="round" opacity=".7" />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ the kitchen and the order ---- */
export const OrderSlip: React.FC<{x: number; y: number; s?: number; a?: number; signed?: number}> = ({x, y, s = 1, a = 0, signed = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-150} y={-190} width={300} height={380} rx={10} fill="#3a2a20" opacity=".18" transform="translate(10 12)" />
    <path d="M-150 -190H150V170L125 190L100 170L75 190L50 170L25 190L0 170L-25 190L-50 170L-75 190L-100 170L-125 190L-150 170Z" fill="url(#gPaper)" stroke={INK} strokeWidth={5} />
    <rect x={-150} y={-190} width={300} height={70} fill={FUCHSIA} stroke={INK} strokeWidth={5} />
    <Txt x={0} y={-140} s={40} c="#fff">
      ORDER
    </Txt>
    <Txt x={0} y={-50} s={62} c={MAROON}>
      500
    </Txt>
    <Txt x={0} y={0} s={36} c={MAROON}>
      BOXES
    </Txt>
    <path d="M-110 40H110M-110 76H60" stroke="#c9b48c" strokeWidth={8} strokeLinecap="round" />
    <Txt x={0} y={118} s={30} c={NAVY}>
      PAY IN 1 MONTH
    </Txt>
    {signed > 0 && <path d="M-100 166q20 -30 36 -6t30 -6t26 4t40 -14" stroke={NAVY} strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray={260} strokeDashoffset={260 * (1 - signed)} />}
  </g>
);

/** a big steel tin of ghee */
export const GheeTin: React.FC<{x: number; y: number; s?: number; sq?: number}> = ({x, y, s = 1, sq = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + sq)} ${s * (1 - sq)})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={120} ry={16} fill="#5a3418" opacity=".3" />
    <rect x={-100} y={-250} width={200} height={250} rx={12} fill="url(#gSteel)" stroke="#3a4650" strokeWidth={6} />
    <rect x={-100} y={-200} width={200} height={120} fill="url(#gSaffron)" stroke="#3a4650" strokeWidth={5} />
    <Txt x={0} y={-128} s={46} c="#fff">
      GHEE
    </Txt>
    <path d="M-86 -115h172" stroke="#fff" strokeWidth={3} opacity=".6" />
    <rect x={-40} y={-282} width={80} height={36} rx={8} fill="url(#gGold)" stroke="#3a4650" strokeWidth={5} />
    <rect x={-80} y={-236} width={20} height={220} rx={10} fill="#fff" opacity=".45" />
  </g>
);

/** a sweet-shop sign over the kitchen */
export const ShopSign: React.FC<{t: number; x: number; y: number; s?: number; big?: number}> = ({t, x, y, s = 1, big = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 3) * 3}) scale(${s})`} strokeLinejoin="round">
    <path d="M-170 -110L-110 -190M170 -110L110 -190" stroke={INK} strokeWidth={5} />
    <rect x={-230} y={-110} width={460} height={150} rx={26} fill="url(#gSaffron)" stroke={INK} strokeWidth={7} />
    <rect x={-210} y={-92} width={420} height={114} rx={18} fill="none" stroke="#fff2b0" strokeWidth={4} strokeDasharray="10 8" />
    <Txt x={0} y={-36} s={46} c={MAROON}>
      MEERA SWEETS
    </Txt>
    <Txt x={0} y={14} s={30} c="#fff">
      {big > 0.5 ? 'NOW 2 OVENS!' : 'JAIPUR'}
    </Txt>
    {[...Array(7)].map((_, i) => (
      <circle key={i} cx={-200 + i * 66} cy={52} r={9} fill={i % 2 ? '#ffe36a' : '#ff8fc0'} stroke={INK} strokeWidth={3} opacity={0.6 + 0.4 * Math.abs(sn(t, 0.8, i * 0.2))} />
    ))}
  </g>
);

/** a gleaming steel oven */
export const Oven: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0.6}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={150} ry={16} fill="#5a3418" opacity=".3" />
    <rect x={-140} y={-260} width={280} height={260} rx={18} fill="url(#gSteel)" stroke="#3a4650" strokeWidth={6} />
    <rect x={-110} y={-200} width={220} height={150} rx={14} fill={mixc('#4a3a3a', '#ffb24a', glow)} stroke="#3a4650" strokeWidth={5} />
    <rect x={-96} y={-188} width={80} height={20} rx={10} fill="#fff" opacity=".45" />
    {[-70, 0, 70].map((d) => (
      <circle key={d} cx={d} cy={-228} r={13} fill="url(#gGold)" stroke="#3a4650" strokeWidth={4} />
    ))}
    <rect x={-90} y={-36} width={180} height={14} rx={7} fill="url(#gGold)" stroke="#3a4650" strokeWidth={3} />
  </g>
);

/* ------------------------------------------------------------------ the bank ---- */
/** a cream scooter, facing right; tag = how far the 'may be sold' tag has dropped down */
export const Scooter: React.FC<{t: number; x: number; y: number; s?: number; tag?: number; flip?: boolean}> = ({t, x, y, s = 1, tag = 0, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
    <ellipse cx={0} cy={6} rx={200} ry={20} fill="#5a3418" opacity=".3" stroke="none" />
    {[-120, 130].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={-52} r={52} fill="#2b2b33" />
        <circle cx={cx} cy={-52} r={24} fill="url(#gSteel)" strokeWidth={4} />
      </g>
    ))}
    <path d="M-190 -70Q-200 -170 -90 -170H20Q40 -120 80 -110L110 -100L120 -60H-40Q-60 -110 -120 -110Q-170 -110 -176 -70Z" fill="#ffe7b8" />
    <path d="M110 -100L150 -270" strokeWidth={16} stroke={INK} />
    <path d="M110 -100L150 -270" strokeWidth={8} stroke="#e8452f" />
    <path d="M118 -150Q160 -150 176 -96L184 -60H140Z" fill="#e8452f" />
    <path d="M120 -270h70" strokeWidth={12} strokeLinecap="round" />
    <ellipse cx={160} cy={-252} rx={22} ry={16} fill="#fff6c8" strokeWidth={4} />
    <path d="M-150 -180Q-90 -205 -20 -180L-28 -164H-146Z" fill="#7a2a1a" />
    <path d="M-160 -120Q-120 -150 -60 -146" stroke="#fff" strokeWidth={8} fill="none" opacity=".6" strokeLinecap="round" />
    {tag > 0 && (
      <g transform={`translate(150 -260) rotate(${sn(t, 1.3) * 10 + (1 - tag) * 60}) scale(${flip ? -1 : 1} 1)`}>
        <path d={`M0 0L0 ${60 * tag}`} strokeWidth={3} />
        <g transform={`translate(0 ${60 * tag})`}>
          <rect x={-58} y={0} width={116} height={54} rx={8} fill={MARIGOLD} strokeWidth={4} />
          <Txt x={0} y={38} s={34} c={INK}>
            {'sold?'}
          </Txt>
        </g>
      </g>
    )}
  </g>
);

/** a brass padlock; open = 0 shut, 1 open */
export const Padlock: React.FC<{x: number; y: number; s?: number; open?: number; glow?: number}> = ({x, y, s = 1, open = 0, glow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {glow > 0 && <Glow x={0} y={-10} r={150} c="#fff2a0" o={glow} />}
    <path d={`M-38 -40V-80Q-38 -120 0 -120Q38 -120 38 -80V${-40 - open * 40}`} fill="none" stroke={INK} strokeWidth={26} transform={`translate(0 ${-open * 30})`} />
    <path d={`M-38 -40V-80Q-38 -120 0 -120Q38 -120 38 -80V${-40 - open * 40}`} fill="none" stroke="url(#gSteel)" strokeWidth={14} transform={`translate(0 ${-open * 30})`} />
    <rect x={-62} y={-50} width={124} height={100} rx={18} fill="url(#gGold)" stroke={INK} strokeWidth={7} />
    <circle cx={0} cy={-8} r={13} fill={INK} />
    <path d="M-6 0h12l4 30h-20z" fill={INK} />
    <rect x={-50} y={-40} width={30} height={70} rx={12} fill="#fff" opacity=".35" />
  </g>
);

/** a document: lines of print, a title, optional signature line and stamp */
export const Paper: React.FC<{x: number; y: number; w?: number; a?: number; title?: string; sign?: number; stamp?: string; c?: string; lines?: number}> = ({x, y, w = 220, a = 0, title, sign = -1, stamp, c = '#3e55b8', lines = 5}) => {
  const h = w * 1.3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={6} fill="#3a2a20" opacity=".16" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="url(#gPaper)" stroke={INK} strokeWidth={w * 0.02} />
      {title && (
        <Txt x={0} y={-h / 2 + w * 0.22} s={w * 0.15} c={c}>
          {title}
        </Txt>
      )}
      {[...Array(lines)].map((_, i) => (
        <path key={i} d={`M${-w * 0.36} ${-h / 2 + w * (0.38 + i * 0.13)}H${w * (i % 3 === 2 ? 0.1 : 0.36)}`} stroke="#c9b48c" strokeWidth={w * 0.035} strokeLinecap="round" />
      ))}
      {sign >= 0 && (
        <g>
          <path d={`M${-w * 0.36} ${h / 2 - w * 0.14}H${w * 0.36}`} stroke={NAVY} strokeWidth={w * 0.012} />
          <path d={`M${-w * 0.32} ${h / 2 - w * 0.17}q${w * 0.1} ${-w * 0.16} ${w * 0.17} ${-w * 0.02}t${w * 0.16} ${-w * 0.03}t${w * 0.15} ${w * 0.01}`} stroke={NAVY} strokeWidth={w * 0.022} fill="none" strokeLinecap="round" strokeDasharray={w * 0.8} strokeDashoffset={w * 0.8 * (1 - cl(sign))} />
        </g>
      )}
      {stamp && (
        <g transform={`translate(${w * 0.2} ${h * 0.14}) rotate(-14)`}>
          <rect x={-w * 0.26} y={-w * 0.1} width={w * 0.52} height={w * 0.2} rx={w * 0.03} fill="none" stroke="#d1342a" strokeWidth={w * 0.025} />
          <Txt x={0} y={w * 0.055} s={w * 0.13} c="#d1342a">
            {stamp}
          </Txt>
        </g>
      )}
    </g>
  );
};

/** one of the four term cards */
export const TermCard: React.FC<{x: number; y: number; s?: number; a?: number; c: string; title: string; note: string; icon: string}> = ({x, y, s = 1, a = 0, c, title, note, icon}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-170 + 10} y={-210 + 12} width={340} height={420} rx={30} fill="#3a2a20" opacity=".2" />
    <rect x={-170} y={-210} width={340} height={420} rx={30} fill={IVORY} stroke={INK} strokeWidth={7} />
    <rect x={-170} y={-210} width={340} height={110} rx={30} fill={c} stroke={INK} strokeWidth={7} />
    <rect x={-166} y={-130} width={332} height={30} fill={c} />
    <Txt x={0} y={-140} s={title.length > 10 ? 38 : 46} c="#fff">
      {title}
    </Txt>
    <g transform="translate(0 10)">
      {icon === 'pct' && (
        <Txt x={0} y={40} s={120} c={c}>
          12%
        </Txt>
      )}
      {icon === 'lock' && <Padlock x={0} y={30} s={0.9} />}
      {icon === 'sign' && <Paper x={0} y={0} w={110} sign={1} lines={3} />}
      {icon === 'cal' && <Calendar x={0} y={0} w={130} text="1" sub="MONTH" />}
    </g>
    <Txt x={0} y={178} s={32} c={INK}>
      {note}
    </Txt>
  </g>
);

/** a desk calendar page */
export const Calendar: React.FC<{x: number; y: number; w?: number; text: string; sub?: string; a?: number; c?: string; flip?: number}> = ({x, y, w = 160, text, sub, a = 0, c = '#e8452f', flip = 0}) => {
  const h = w * 1.05;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.08} fill="#fff" stroke={INK} strokeWidth={w * 0.035} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.26} rx={w * 0.08} fill={c} stroke={INK} strokeWidth={w * 0.035} />
      {[-0.25, 0.25].map((q) => (
        <rect key={q} x={q * w - w * 0.04} y={-h / 2 - w * 0.08} width={w * 0.08} height={w * 0.18} rx={w * 0.04} fill="url(#gSteel)" stroke={INK} strokeWidth={w * 0.02} />
      ))}
      <Txt x={0} y={h * 0.2} s={w * (text.length > 4 ? 0.26 : text.length > 2 ? 0.34 : 0.48)} c={INK}>
        {text}
      </Txt>
      {sub && (
        <Txt x={0} y={h * 0.4} s={w * 0.15} c={c}>
          {sub}
        </Txt>
      )}
      {flip > 0 && <path d={`M${-w / 2} ${-h * 0.24}H${w / 2}V${-h * 0.24 + h * 0.7 * (1 - flip)}H${-w / 2}Z`} fill="#fff" stroke={INK} strokeWidth={w * 0.02} opacity={1 - flip} />}
    </g>
  );
};

/* ------------------------------------------------------------------ the lane ---- */
/** a cup of chai on a saucer, steaming */
export const Chai: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[0, 1, 2].map((i) => {
      const q = (t * 0.6 + i / 3) % 1;
      return <path key={i} d={`M${-16 + i * 16} ${-60 - q * 70}q${10 + sn(t, 1.2, i) * 8} -14 0 -28t0 -28`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.8} />;
    })}
    <ellipse cx={0} cy={0} rx={70} ry={14} fill="url(#gGold)" stroke={INK} strokeWidth={5} />
    <path d="M-46 -60H46L36 -6Q0 6 -36 -6Z" fill="#fff6e4" stroke={INK} strokeWidth={5} />
    <path d="M46 -48q30 0 26 20q-4 16 -32 14" fill="none" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-60} rx={46} ry={9} fill="#b5733a" stroke={INK} strokeWidth={4} />
    <path d="M-40 -50L-32 -14" stroke={FUCHSIA} strokeWidth={6} />
  </g>
);

/** a bundle of notes with a paper band */
export const Cash: React.FC<{x: number; y: number; s?: number; a?: number; label?: string}> = ({x, y, s = 1, a = 0, label = '₹50,000'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {[3, 2, 1, 0].map((i) => (
      <rect key={i} x={-120 + i * 3} y={-56 - i * 7} width={240} height={112} rx={8} fill={i ? '#c9a3d6' : '#d9b8e6'} stroke={INK} strokeWidth={4} />
    ))}
    <circle cx={-70} cy={-56} r={26} fill="none" stroke="#9a6fb0" strokeWidth={4} />
    <rect x={-26} y={-60} width={52} height={112} fill="#fff6e4" stroke={INK} strokeWidth={4} />
    <Txt x={0} y={-4} s={38} c={INK}>
      ₹
    </Txt>
    {label && (
      <g transform="translate(0 92)">
        <rect x={-110} y={-30} width={220} height={60} rx={30} fill={NAVY} />
        <Txt x={0} y={14} s={38} c="#fff">
          {label}
        </Txt>
      </g>
    )}
  </g>
);

/** the land papers: a rolled deed tied with a red ribbon */
export const Deed: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-120} y={-60} width={240} height={120} rx={14} fill="#f4e2b8" stroke={INK} strokeWidth={6} />
    <ellipse cx={-120} cy={0} rx={22} ry={60} fill="#e8cf98" stroke={INK} strokeWidth={6} />
    <ellipse cx={120} cy={0} rx={22} ry={60} fill="#e8cf98" stroke={INK} strokeWidth={6} />
    <path d="M-20 -60V60M20 -60V60" stroke="#d1342a" strokeWidth={14} />
    <circle cx={0} cy={0} r={42} fill="#c2261e" stroke={INK} strokeWidth={5} />
    <Txt x={0} y={9} s={23} c="#ffe1a0">
      LAND
    </Txt>
  </g>
);

/** a kindly hand reaching from the left edge, in a white sleeve; grip = 0 open, 1 closed. points along +x */
export const Hand: React.FC<{x: number; y: number; s?: number; a?: number; grip?: number; sleeve?: string; plump?: boolean; arm?: number; skin?: string}> = ({x, y, s = 1, a = 0, grip = 0, sleeve = '#fdf8ee', plump, arm = 330, skin = 'url(#gSkin)'}) => {
  const f = plump ? 1.35 : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
      <path d={`M${-arm} ${-62 * f}L-330 ${-62 * f}Q-200 ${-80 * f} -70 ${-66 * f}Q-56 0 -70 ${66 * f}Q-200 ${84 * f} -330 ${62 * f}L${-arm} ${62 * f}Z`} fill={sleeve} />
      <path d={`M-300 ${-20 * f}Q-200 ${-34 * f} -120 ${-20 * f}M-290 ${30 * f}Q-200 ${18 * f} -110 ${34 * f}`} stroke={INK} strokeWidth={3} fill="none" opacity={0.35} />
      <path d={`M-320 ${-50 * f}Q-200 ${-66 * f} -80 ${-52 * f}`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
      <path d={`M-84 ${-72 * f}Q-60 0 -84 ${72 * f}H-44Q-30 0 -44 ${-72 * f}Z`} fill={plump ? MARIGOLD : '#e8d6b0'} />
      <path d={`M-44 ${-50 * f}Q40 ${-70 * f} 70 ${-40 * f}Q90 0 70 ${44 * f}Q30 ${64 * f} -44 ${50 * f}Z`} fill={skin} />
      {[-36, -12, 12, 34].map((d, i) => (
        <rect key={i} x={60 - grip * 40} y={(d - 10) * f} width={(90 - i * 8 - grip * 50) * (plump ? 0.9 : 1)} height={22 * f} rx={11 * f} fill={skin} transform={`rotate(${grip * 30} 60 ${d * f})`} />
      ))}
      <path d={`M20 ${-44 * f}Q50 ${-80 * f} 92 ${-82 * f}`} stroke={INK} strokeWidth={34 * f} strokeLinecap="round" fill="none" />
      <path d={`M20 ${-44 * f}Q50 ${-80 * f} 92 ${-82 * f}`} stroke="#e8a874" strokeWidth={22 * f} strokeLinecap="round" fill="none" />
      {plump && <circle cx={20} cy={-10} r={14} fill="url(#gGold)" strokeWidth={4} />}
    </g>
  );
};

/** a round stopwatch */
export const Watch: React.FC<{x: number; y: number; r?: number; p: number; text?: string}> = ({x, y, r = 90, p, text}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <rect x={-16} y={-r - 30} width={32} height={26} rx={6} fill="url(#gGold)" stroke={INK} strokeWidth={5} />
    <circle r={r} fill="url(#gGold)" stroke={INK} strokeWidth={7} />
    <circle r={r * 0.82} fill="#fff" stroke={INK} strokeWidth={4} />
    <path d={`M0 0L0 ${-r * 0.82}A${r * 0.82} ${r * 0.82} 0 ${p > 0.5 ? 1 : 0} 1 ${Math.sin(p * Math.PI * 2) * r * 0.82} ${-Math.cos(p * Math.PI * 2) * r * 0.82}Z`} fill="#ffd0a0" />
    <path d={`M0 0L${Math.sin(p * Math.PI * 2) * r * 0.7} ${-Math.cos(p * Math.PI * 2) * r * 0.7}`} stroke="#d1342a" strokeWidth={7} strokeLinecap="round" />
    <circle r={8} fill={INK} />
    {text && (
      <Txt x={0} y={r * 0.5} s={r * 0.28} c={INK}>
        {text}
      </Txt>
    )}
  </g>
);

/** the moneylender's little ledger page */
export const Ledger: React.FC<{t: number; x: number; y: number; s?: number; a?: number; tiny?: number; ring?: number}> = ({t, x, y, s = 1, a = 0, tiny = 0, ring = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-300 + 14} y={-200 + 16} width={600} height={400} rx={12} fill="#3a2a20" opacity=".18" />
    <rect x={-300} y={-200} width={600} height={400} rx={12} fill="#fffbe9" stroke={INK} strokeWidth={6} />
    <path d="M-300 -200H300V-150H-300Z" fill="#d1342a" stroke={INK} strokeWidth={6} />
    {[...Array(6)].map((_, i) => (
      <path key={i} d={`M-280 ${-100 + i * 56}H280`} stroke="#bcd3e6" strokeWidth={3} />
    ))}
    <path d="M-200 -150V200" stroke="#f08a8a" strokeWidth={3} />
    <Txt x={-250} y={-40} s={34} c={NAVY}>
      ₹
    </Txt>
    <text x={-180} y={-40} fontFamily={fontFamily} fontWeight={700} fontSize={44} fill={NAVY}>
      50,000 to Arjun
    </text>
    <text x={-180} y={70} fontFamily={fontFamily} fontWeight={800} fontSize={120} fill="#d1342a">
      5%
    </text>
    <text x={44} y={66} fontFamily={fontFamily} fontWeight={600} fontSize={mix(14, 54, tiny)} fill={tiny > 0.9 ? '#d1342a' : NAVY} opacity={cl(tiny * 4)}>
      a month
    </text>
    {ring > 0 && <ellipse cx={160} cy={48} rx={134} ry={58} fill="none" stroke="#d1342a" strokeWidth={8} strokeDasharray={640} strokeDashoffset={640 * (1 - ring)} transform={`rotate(${sn(t, 3) * 2} 136 52)`} />}
    <path d="M-180 150q20 -26 40 -4t30 -4" stroke={NAVY} strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/* ------------------------------------------------------------------ the field ---- */
/** a pest: a small round beetle with a face; it walks when go > 0 */
export const Bug: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; flip?: boolean; mood?: 'munch' | 'shrug' | 'shock'}> = ({t, x, y, s = 1, seed = 0, flip, mood = 'munch'}) => {
  const leg = (i: number) => sn(t, 0.25, seed + i * 0.5) * 6;
  const chew = Math.abs(sn(t, 0.3, seed)) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={4}>
      {[-16, 0, 16].map((d, i) => (
        <g key={d}>
          <path d={`M${d} 8l${-8 + leg(i)} 18`} strokeWidth={4} strokeLinecap="round" />
          <path d={`M${d} 8l${8 - leg(i)} 18`} strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
      <ellipse cx={0} cy={0} rx={30} ry={22} fill="#7a3fa0" />
      <path d="M0 -22V22" strokeWidth={3} />
      <circle cx={-12} cy={-6} r={5} fill="#c58ae6" stroke="none" />
      <circle cx={12} cy={4} r={4} fill="#c58ae6" stroke="none" />
      <g transform="translate(32 -4)">
        <circle r={17} fill="#9a5cc4" />
        <path d="M4 -16q8 -16 18 -18M10 -12q12 -10 22 -6" fill="none" strokeWidth={3} strokeLinecap="round" />
        <circle cx={4} cy={-4} r={6} fill="#fff" strokeWidth={2} />
        <circle cx={12} cy={-4} r={6} fill="#fff" strokeWidth={2} />
        <circle cx={5.5 + (mood === 'shrug' ? -1 : 1.5)} cy={-3} r={2.8} fill={INK} stroke="none" />
        <circle cx={13.5 + (mood === 'shrug' ? -1 : 1.5)} cy={-3} r={2.8} fill={INK} stroke="none" />
        {mood === 'shock' ? <ellipse cx={8} cy={9} rx={3} ry={4} fill={INK} /> : mood === 'shrug' ? <path d="M2 9h12" strokeWidth={3} strokeLinecap="round" /> : <path d={`M2 ${8}q6 ${chew} 12 0`} fill="#5a1a22" strokeWidth={2.5} />}
      </g>
    </g>
  );
};

/** a spray bottle held by its neck at 0,0 (pointing left); mist = 0..1 */
export const Sprayer: React.FC<{t: number; x: number; y: number; s?: number; mist?: number; a?: number}> = ({t, x, y, s = 1, mist = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {mist > 0 &&
      [...Array(16)].map((_, i) => {
        const g = (rnd(i) - 0.5) * 0.9,
          d = (40 + rnd(i * 3) * 200) * (0.4 + mist * 0.6);
        return <circle key={i} cx={-60 - Math.cos(g) * d} cy={-14 + Math.sin(g) * d + d * 0.3} r={6 + rnd(i * 5) * 10} fill="#dff4ff" stroke="#9ccbe0" strokeWidth={2} opacity={mist * (1 - d / 300)} />;
      })}
    <path d="M-60 -24H-10V-4H-60Z" fill="#e8452f" stroke={INK} strokeWidth={4} />
    <path d="M-14 -30H24V0H-14Z" fill="#e8452f" stroke={INK} strokeWidth={4} />
    <path d="M-10 0H22V30Q40 40 40 70V170Q40 186 22 186H-22Q-40 186 -40 170V70Q-40 40 -10 30Z" fill="#9ad9f0" fillOpacity=".85" stroke={INK} strokeWidth={5} />
    <path d="M-36 100H36V170Q36 182 22 182H-22Q-36 182 -36 170Z" fill="#5ab6d8" opacity=".7" />
    <rect x={-28} y={50} width={10} height={100} rx={5} fill="#fff" opacity=".55" />
  </g>
);

/** a few groundnut plants drawn over the painted rows; life = 1 green, 0 dry */
export const Plant: React.FC<{t: number; x: number; y: number; s?: number; life?: number; seed?: number; grow?: number}> = ({t, x, y, s = 1, life = 1, seed = 0, grow = 1}) => {
  if (grow <= 0) return null;
  const c1 = mixc('#8fd45a', '#e8c24a', 1 - life),
    c2 = mixc('#3f8f2c', '#a8802a', 1 - life),
    ink = mixc('#24501a', '#6a4a14', 1 - life);
  const stems = [-58, -30, -6, 18, 44, 66].map((g, i) => g + (rnd(seed * 7 + i) - 0.5) * 16);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * grow}) rotate(${sn(t, 2.6, seed) * 2.5})`} strokeLinejoin="round">
      <ellipse cx={0} cy={2} rx={46} ry={7} fill="#5a3418" opacity={0.25} />
      {stems.map((g, i) => {
        const L = 34 + rnd(seed * 3 + i) * 16,
          droop = (1 - life) * 40;
        return (
          <g key={i} transform={`rotate(${g + Math.sign(g) * droop})`}>
            <path d={`M0 0L0 ${-L}`} stroke={ink} strokeWidth={2.4} />
            {[-1, 1].map((d) =>
              [0.62, 1].map((q, j) => (
                <ellipse key={d + '' + j} cx={d * 8} cy={-L * q} rx={7.5} ry={12} fill={j ? c1 : c2} stroke={ink} strokeWidth={1.6} transform={`rotate(${d * 48} ${d * 8} ${-L * q})`} />
              )),
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ sums ---- */
/** a tower of coins standing on y; n coins high */
export const Tower: React.FC<{x: number; y: number; n: number; r?: number; gap?: number; c?: 'gold' | 'rose'; wob?: number; t?: number}> = ({x, y, n, r = 60, gap = 13, c = 'gold', wob = 0, t = 0}) => {
  const whole = Math.floor(n),
    part = n - whole;
  const items = [...Array(whole + (part > 0.01 ? 1 : 0))];
  return (
    <g>
      <ellipse cx={x} cy={y + 6} rx={r * 1.3} ry={r * 0.3} fill="#5a3418" opacity=".25" />
      {items.map((_, i) => {
        const last = i === whole,
          dy = last ? -(1 - part) * 120 : 0;
        return (
          <g key={i} transform={`translate(${x + sn(t, 1.7, i * 0.07) * wob * i * 0.6} ${y - i * gap + dy})`} opacity={last ? part : 1}>
            <path d={`M${-r} 0V${-gap}A${r} ${r * 0.32} 0 0 1 ${r} ${-gap}V0A${r} ${r * 0.32} 0 0 1 ${-r} 0Z`} fill={c === 'gold' ? '#d9820f' : '#c2456a'} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={0} cy={-gap} rx={r} ry={r * 0.32} fill={c === 'gold' ? '#fbc62c' : '#ff8fb0'} stroke={INK} strokeWidth={2.5} />
            <ellipse cx={-r * 0.2} cy={-gap - r * 0.05} rx={r * 0.45} ry={r * 0.12} fill="#fff6c0" opacity=".5" />
          </g>
        );
      })}
    </g>
  );
};
export {Coin};

/** a brass balance; tilt > 0 drops the right pan */
export const Balance: React.FC<{x: number; y: number; s?: number; tilt: number; left?: any; right?: any}> = ({x, y, s = 1, tilt, left, right}) => {
  const g = (tilt * Math.PI) / 180,
    L = 360,
    lx = -Math.cos(g) * L,
    ly = -Math.sin(g) * L,
    rx = Math.cos(g) * L,
    ry = Math.sin(g) * L;
  const pan = (px: number, py: number, kids: any) => (
    <g transform={`translate(${px} ${py})`}>
      <path d="M0 0L-130 230M0 0L130 230" stroke={INK} strokeWidth={5} />
      {kids && <g transform="translate(0 230)">{kids}</g>}
      <path d="M-160 230H160Q140 280 0 284Q-140 280 -160 230Z" fill="url(#gBrass)" stroke={INK} strokeWidth={6} />
      <circle r={14} fill="url(#gGold)" stroke={INK} strokeWidth={5} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cx={0} cy={560} rx={220} ry={28} fill="#5a3418" opacity=".3" />
      <path d="M-30 0L-46 540H46L30 0Z" fill="url(#gBrass)" stroke={INK} strokeWidth={6} />
      <path d="M-150 540Q0 500 150 540V560H-150Z" fill="url(#gBrass)" stroke={INK} strokeWidth={6} />
      <path d={`M${lx} ${ly}L${rx} ${ry}`} stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d={`M${lx} ${ly}L${rx} ${ry}`} stroke="url(#gGold)" strokeWidth={18} strokeLinecap="round" />
      <circle r={30} fill="url(#gGold)" stroke={INK} strokeWidth={6} />
      <path d="M0 -30L-10 -90H10Z" fill="url(#gGold)" stroke={INK} strokeWidth={5} />
      {pan(lx, ly, left)}
      {pan(rx, ry, right)}
    </g>
  );
};

/** a rain cloud with a sulky face */
export const Cloud: React.FC<{t: number; x: number; y: number; s?: number; rain?: number}> = ({t, x, y, s = 1, rain = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {rain > 0 &&
      [...Array(7)].map((_, i) => {
        const q = (t * 1.6 + rnd(i)) % 1;
        return <path key={i} d={`M${-60 + i * 20} ${30 + q * 90}l-6 18`} stroke="#5ab6d8" strokeWidth={6} strokeLinecap="round" opacity={rain * (1 - q)} />;
      })}
    <path d="M-80 30Q-110 30 -110 0Q-110 -34 -74 -34Q-66 -74 -24 -74Q14 -90 40 -56Q90 -66 96 -22Q120 -14 112 12Q104 30 80 30Z" fill="#eef4fa" stroke="#4a5a7a" strokeWidth={6} />
    <circle cx={-20} cy={-12} r={6} fill="#2a3450" />
    <circle cx={20} cy={-12} r={6} fill="#2a3450" />
    <path d="M-14 12q14 -10 28 0" stroke="#2a3450" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/** a safety net, slung under something; p = how far it has slid in */
export const Net: React.FC<{x: number; y: number; w: number; p: number}> = ({x, y, w, p}) => {
  if (p <= 0) return null;
  const X = x + (1 - p) * 900;
  return (
    <g transform={`translate(${X} ${y})`}>
      {[-1, 1].map((d) => (
        <rect key={d} x={d * w * 0.5 - 12} y={-80} width={24} height={150} rx={8} fill="url(#gWood)" stroke={INK} strokeWidth={5} />
      ))}
      <path d={`M${-w / 2} -60Q0 80 ${w / 2} -60`} fill="#fff6e4" fillOpacity=".35" stroke="#e8452f" strokeWidth={7} />
      {[...Array(9)].map((_, i) => {
        const q = i / 8 - 0.5;
        return <path key={i} d={`M${q * w} ${-60 + (1 - 4 * q * q) * 70 * 0}L${q * w * 0.7} ${-60 + (1 - 4 * q * q) * 140}`} stroke="#e8452f" strokeWidth={3} opacity=".7" />;
      })}
      <path d={`M${-w * 0.45} -10Q0 50 ${w * 0.45} -10`} fill="none" stroke="#e8452f" strokeWidth={3} opacity=".7" />
    </g>
  );
};

/** a striped umbrella opening over a crop; open 0..1 */
export const Umbrella: React.FC<{x: number; y: number; s?: number; open: number}> = ({x, y, s = 1, open}) => {
  const w = mix(30, 220, open),
    h = mix(160, 90, open);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
      <path d="M0 -150V40Q0 70 -26 70" fill="none" strokeWidth={9} />
      <path d={`M${-w} -150Q0 ${-150 - h * 1.6} ${w} -150Q${w * 0.5} -170 0 -150Q${-w * 0.5} -170 ${-w} -150Z`} fill={SAFFRON} />
      <path d={`M${-w * 0.33} -158Q0 ${-150 - h * 1.6} ${w * 0.33} -158Q0 -166 ${-w * 0.33} -158Z`} fill="#fff6e4" strokeWidth={4} />
      <circle cx={0} cy={-150 - h * 0.8} r={9} fill="url(#gGold)" strokeWidth={4} />
    </g>
  );
};

/** a plain blue shield standing for the central bank that watches over banks (not the real logo) */
export const Shield: React.FC<{t: number; x: number; y: number; s?: number; look?: number}> = ({t, x, y, s = 1, look = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.2) * 8}) scale(${s})`} strokeLinejoin="round">
    <Glow x={0} y={0} r={260} c="#cfe8ff" o={0.8} />
    <path d="M0 -150Q80 -110 140 -120Q150 40 0 150Q-150 40 -140 -120Q-80 -110 0 -150Z" fill="url(#gIndigo)" stroke={NAVY} strokeWidth={8} />
    <path d="M0 -122Q64 -92 112 -98Q118 30 0 118Q-118 30 -112 -98Q-64 -92 0 -122Z" fill="none" stroke="#cfe0ff" strokeWidth={4} />
    <ellipse cx={0} cy={-30} rx={50} ry={32} fill="#fff" stroke={NAVY} strokeWidth={5} />
    <circle cx={look * 18} cy={-30} r={18} fill={NAVY} />
    <circle cx={look * 18 + 6} cy={-36} r={6} fill="#fff" />
    <Txt x={0} y={34} s={30} c="#fff">
      RESERVE
    </Txt>
    <Txt x={0} y={66} s={30} c="#fff">
      BANK OF
    </Txt>
    <Txt x={0} y={98} s={28} c="#fff">
      INDIA
    </Txt>
  </g>
);

/** an envelope of money; text on its face */
export const Envelope: React.FC<{x: number; y: number; s?: number; a?: number; text?: string}> = ({x, y, s = 1, a = 0, text = '0%'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
    <rect x={-150} y={-95} width={300} height={190} rx={12} fill="#fff1d6" />
    <path d="M-150 -95L0 20L150 -95" fill="#ffe2b0" />
    <rect x={-130} y={-120} width={170} height={40} fill="#c9a3d6" strokeWidth={4} transform="rotate(-6)" />
    <circle cx={0} cy={20} r={52} fill="#e8452f" />
    <Txt x={0} y={38} s={46} c="#fff">
      {text}
    </Txt>
  </g>
);

/** a mehndi-orange wooden stool for Dadi's sewing seat shadow, and a small embroidery hoop */
export const Hoop: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={110} ry={110} fill="none" stroke={INK} strokeWidth={22} />
    <ellipse rx={110} ry={110} fill="none" stroke="url(#gWood)" strokeWidth={14} />
  </g>
);

/** a loop of arrows chasing each other round an ellipse; turn = how far round */
export const Loop: React.FC<{t: number; x: number; y: number; rx: number; ry: number; turn: number; c?: string; o?: number; close?: number}> = ({x, y, rx, ry, turn, c = '#e8452f', o = 1, close = 0}) => (
  <g opacity={o}>
    {close > 0 && <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={c} strokeWidth={36 * close} opacity={0.9} />}
    {[...Array(5)].map((_, i) => {
      const g0 = turn * Math.PI * 2 + (i / 5) * Math.PI * 2,
        g1 = g0 + 0.85,
        p = (g: number): P => [x + Math.cos(g) * rx, y + Math.sin(g) * ry];
      const pts = [...Array(9)].map((_, k) => p(mix(g0, g1, k / 8)));
      const [ex, ey] = pts[8],
        [px, py] = pts[7],
        ang = (Math.atan2(ey - py, ex - px) * 180) / Math.PI;
      return (
        <g key={i}>
          <path d={'M' + pts.map((q) => q.join(' ')).join('L')} stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" />
          <path d={'M' + pts.map((q) => q.join(' ')).join('L')} stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" />
          <path d="M-10 -34L44 0L-10 34Z" fill={c} stroke={INK} strokeWidth={6} transform={`translate(${ex} ${ey}) rotate(${ang})`} />
        </g>
      );
    })}
  </g>
);

/** a little fence round a plot with a SOLD board */
export const Sold: React.FC<{x: number; y: number; s?: number; p: number}> = ({x, y, s = 1, p}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * p})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
      {[-90, -45, 0, 45, 90].map((d) => (
        <rect key={d} x={d - 7} y={-50} width={14} height={60} rx={4} fill="url(#gWood)" />
      ))}
      <path d="M-100 -34H100M-100 -10H100" strokeWidth={7} stroke="#8a4e22" />
      <rect x={-12} y={-150} width={24} height={110} fill="url(#gWood)" />
      <rect x={-90} y={-190} width={180} height={76} rx={10} fill="#e8452f" />
      <Txt x={0} y={-136} s={46} c="#fff">
        SOLD
      </Txt>
    </g>
  );

/** a sack of groundnuts; full 0..1 */
export const Sack: React.FC<{x: number; y: number; s?: number; full: number}> = ({x, y, s = 1, full}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
    <ellipse cx={0} cy={4} rx={120} ry={16} fill="#5a3418" opacity=".3" stroke="none" />
    <path d={`M-100 0Q-120 ${-120 * full - 40} -60 ${-170 * full - 40}H60Q120 ${-120 * full - 40} 100 0Z`} fill="#d9b77a" />
    <path d={`M-60 ${-170 * full - 40}Q0 ${-150 * full - 70} 60 ${-170 * full - 40}`} fill="#e9cd94" />
    {[...Array(Math.round(full * 6))].map((_, i) => (
      <ellipse key={i} cx={-40 + (i % 3) * 40} cy={-170 * full - 46 - Math.floor(i / 3) * 14} rx={16} ry={9} fill="#c88a4a" strokeWidth={3} />
    ))}
    <path d="M-70 -40H70" stroke="#a8844a" strokeWidth={4} />
  </g>
);

/** a white glow-burst behind a moment, for a bright film */
export const Burst: React.FC<{t: number; x: number; y: number; a: number; r?: number; c?: string}> = ({t, x, y, a, r = 260, c = '#fff6c8'}) => {
  const p = (t - a) / 0.7;
  if (p < 0 || p > 1) return null;
  return <circle cx={x} cy={y} r={r * eo(p)} fill="none" stroke={c} strokeWidth={30 * (1 - p)} opacity={1 - p} />;
};

/** floating rose petals and marigold flakes */
export const Petals: React.FC<{t: number; n?: number; seed?: number; o?: number}> = ({t, n = 14, seed = 0, o = 0.9}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const W = 2200,
        X = (((rnd(i + seed) * W + t * (30 + rnd(i * 2) * 40)) % W) + W) % W - 140,
        Y = ((rnd(i * 5 + seed) * 1200 + t * (40 + rnd(i * 3) * 30)) % 1200) - 60;
      return <ellipse key={i} rx={11} ry={6} fill={i % 3 ? '#ff8fc0' : '#ffc21a'} stroke="#b0577a" strokeWidth={1.4} transform={`translate(${X + sn(t, 3, rnd(i)) * 30} ${Y}) rotate(${t * 90 * (rnd(i * 4) - 0.5) + i * 40})`} />;
    })}
  </g>
);

/** where to stand a person so that pixel (px, py) of their pose lands on screen point (X, Y) */
export const feetFor = (id: Id, px: number, py: number, X: number, Y: number, h: number): P => {
  const k = h / RULER,
    W = wOf(id),
    H = hOf(id, W);
  return [X - (px - W / 2) * k, Y + (H - py) * k];
};
