// The cast, props and sets of "How Can Four Letters Write a Tiger?". People and places are painted (pictures.json);
// the slip, the beads, the waiters and everything else that has to act is drawn here, in the same warm, outlined style.
import React from 'react';
import {Glow, KFace, Pic, Spark, back, blink, cl, eio, eo, fontFamily, hOf, mix, mixc, pr, rnd, sn, type Mood, type P} from '@kit';

export const INK = '#3a1a08'; // the warm dark outline of the paintings
export const NAVY = '#14213d';
export const GOLDC = '#f2b630';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ---------- the four letters: one colour each, the same everywhere ---------- */
export const LC: Record<string, string> = {A: '#25a05a', T: '#8a3fc0', U: '#e0344e', G: '#e8960c', C: '#2c63d6'};
export const PAIR: Record<string, string> = {A: 'U', U: 'A', G: 'C', C: 'G'};
/** the recipe for the whisker protein, as it is in the book (DNA) and on the slip (mRNA) */
export const DNA = 'GCCATGGACTCCGTCCTGCCGGCTTAAGC';
export const RNA = DNA.replace(/T/g, 'U');
export const START = 3; // where AUG begins on the slip
/** the amino acids of that recipe, codon by codon: Met Asp Ser Val Leu Pro Ala, then UAA = stop. Lose the G after AUG and it reads Met Thr Pro Ser Cys Arg Leu */
export const AA = [
  {k: 0, n: 'Met'},
  {k: 1, n: 'Asp'},
  {k: 2, n: 'Ser'},
  {k: 3, n: 'Val'},
  {k: 4, n: 'Leu'},
  {k: 5, n: 'Pro'},
  {k: 6, n: 'Ala'},
];

/** shaded colours: put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pPaper" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf4" />
      <stop offset=".7" stopColor="#fbf0d6" />
      <stop offset="1" stopColor="#ecd8ac" />
    </linearGradient>
    <linearGradient id="pGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff1a8" />
      <stop offset=".45" stopColor="#f2b630" />
      <stop offset="1" stopColor="#a8650c" />
    </linearGradient>
    <linearGradient id="pRuby" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e25a5f" />
      <stop offset=".5" stopColor="#b3203a" />
      <stop offset="1" stopColor="#6e0e22" />
    </linearGradient>
    <linearGradient id="pPlum" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#9a5a9e" />
      <stop offset="1" stopColor="#4e2152" />
    </linearGradient>
    <linearGradient id="pRoyal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5b8ff0" />
      <stop offset="1" stopColor="#1f3f9a" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d79b5e" />
      <stop offset=".3" stopColor="#a8652e" />
      <stop offset="1" stopColor="#6b3a16" />
    </linearGradient>
    <linearGradient id="pMarble" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f3ede4" />
      <stop offset="1" stopColor="#d9cdbd" />
    </linearGradient>
    <linearGradient id="pCopper" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffc39a" />
      <stop offset=".45" stopColor="#d0743c" />
      <stop offset="1" stopColor="#7a3410" />
    </linearGradient>
    <linearGradient id="pWaiter" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".7" stopColor="#f3f1ff" />
      <stop offset="1" stopColor="#c9c6e6" />
    </linearGradient>
    <radialGradient id="pCell" cx=".38" cy=".32" r=".8">
      <stop offset="0" stopColor="#ff9a92" />
      <stop offset=".6" stopColor="#e0343f" />
      <stop offset="1" stopColor="#a31226" />
    </radialGradient>
    <radialGradient id="pMango" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#ffe680" />
      <stop offset=".55" stopColor="#ffb020" />
      <stop offset="1" stopColor="#e2620e" />
    </radialGradient>
    <radialGradient id="pLobeA" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#f1e4ff" />
      <stop offset=".55" stopColor="#c9a6ff" />
      <stop offset="1" stopColor="#8a5fd0" />
    </radialGradient>
    <radialGradient id="pLobeB" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#e6f7ff" />
      <stop offset=".55" stopColor="#9ad6ff" />
      <stop offset="1" stopColor="#4a92c8" />
    </radialGradient>
    <radialGradient id="pWarm" cx=".5" cy=".5" r=".6">
      <stop offset="0" stopColor="#fff4cf" />
      <stop offset=".7" stopColor="#ffd98a" />
      <stop offset="1" stopColor="#f0a94a" />
    </radialGradient>
  </defs>
);

/* ---------- people: all poses from one sheet, one scale ---------- */
const ART: Record<string, [number, number]> = {
  kabir_stand: [893, 1430],
  kabir_read: [706, 1395],
  kabir_write: [735, 1296],
  kabir_sneeze: [1076, 1330],
  rukmini_stand: [438, 1471],
  rukmini_point: [889, 1448],
};
export type Who = keyof typeof ART;
const RULER = 1430; // gh = how tall Kabir stands on screen
const FACE: Partial<Record<Who, {f: [number, number, number]; size: number; tilt?: number; skin: string; brow: string; lips: string}>> = {
  kabir_stand: {f: [450, 214, 33], size: 1.24, skin: '#d99a66', brow: '#2a1d1a', lips: '#8a3a32'},
  kabir_read: {f: [377, 224, 27], size: 1.12, tilt: -3, skin: '#d99a66', brow: '#2a1d1a', lips: '#8a3a32'},
  kabir_write: {f: [236, 236, 25], size: 1.08, tilt: -28, skin: '#d99a66', brow: '#2a1d1a', lips: '#8a3a32'},
  kabir_sneeze: {f: [448, 206, 32], size: 1.2, skin: '#d99a66', brow: '#2a1d1a', lips: '#8a3a32'},
  rukmini_stand: {f: [220, 184, 34], size: 1.24, skin: '#d4935e', brow: '#3a2a28', lips: '#9a2c40'},
};
/** where a pixel of a pose lands on screen (x, y = the point between the feet) */
export const at = (id: Who, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const [W, H] = ART[id],
    k = gh / RULER;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
export const Person: React.FC<{
  t: number;
  id: Who;
  x: number;
  y: number;
  gh: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  shut?: number;
  flip?: boolean;
  a?: number;
  o?: number;
  seed?: number;
  sq?: number; // squash and stretch, 0 = none
  shadow?: number;
}> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, shut = 0, flip, a = 0, o = 1, seed = 0.4, sq = 0, shadow = 0.28}) => {
  if (o <= 0) return null;
  const [W, H] = ART[id],
    k = gh / RULER,
    br = 1 + sn(t, 3.1, seed) * 0.006,
    f = FACE[id];
  return (
    <g opacity={cl(o)}>
      {shadow > 0 && <ellipse cx={x} cy={y + 4} rx={W * k * 0.42} ry={22 * k * 3} fill="#6a3c22" opacity={shadow} />}
      <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.3, seed) * 0.5}) scale(${(flip ? -k : k) * (1 - sq * 0.5)} ${k * br * (1 + sq)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {f && (
          <g transform={`translate(${f.f[0]} ${f.f[1]}) rotate(${f.tilt || 0}) scale(${f.size})`}>
            <KFace t={t} cx={0} cy={0} g={f.f[2] / f.size} mood={mood} lx={flip ? -lx : lx} ly={ly} skin={f.skin} bc={f.brow} mc={f.lips} shut={shut} seed={seed} />
          </g>
        )}
        {id === 'rukmini_point' && (
          /* a face in profile: one eye, one brow, a small closed smile */
          <g>
            <ellipse cx={568} cy={160} rx={15} ry={blink(t, seed) > 0.5 || shut > 0.5 ? 2 : 18} fill="#fff3d6" stroke="#2a1a1a" strokeWidth={3} />
            {blink(t, seed) <= 0.5 && shut <= 0.5 && <circle cx={561} cy={162} r={9.5} fill="#2a1a2a" />}
            {blink(t, seed) <= 0.5 && shut <= 0.5 && <circle cx={558} cy={158} r={3} fill="#fff" />}
            <path d="M549 134Q566 122 586 131" stroke="#3a2a28" strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M549 228Q561 236 575 229" stroke="#9a2c40" strokeWidth={5.5} fill="none" strokeLinecap="round" />
            <ellipse cx={580} cy={196} rx={11} ry={7} fill="#f0584a" opacity={0.3} />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---------- the tiger ---------- */
export const TIGER_W = 1400,
  TIGER_H = 578;
/** the sleeping tiger: x, y = its top-left corner, w = width. breath swells the ribs; grow lengthens the new whisker */
export const Tiger: React.FC<{t: number; x: number; y: number; w: number; grow?: number; twitch?: number; snore?: number}> = ({t, x, y, w, grow = 0, twitch = 0, snore = 1}) => {
  const k = w / TIGER_W,
    b = sn(t, 3.6) * 0.5 + 0.5;
  const nose: P = [1100, 370];
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <ellipse cx={720} cy={540} rx={700} ry={50} fill="#7a4a20" opacity={0.3} />
      <g transform={`translate(560 560) scale(1 ${1 + b * 0.022}) translate(-560 -560)`}>
        <Pic id="tiger_sleep" x={0} y={0} w={TIGER_W} />
      </g>
      {/* the new whisker, the one that was cooked tonight: it sticks out past the others, over the rock */}
      {(() => {
        const L = 150 + grow * 150,
          x0 = 1150,
          y0 = 398,
          ex = x0 + L,
          ey = y0 + 46 + grow * 18 + twitch * 10,
          d = `M${x0} ${y0}Q${x0 + L * 0.5} ${y0 + 8 + twitch * 8} ${ex} ${ey}`;
        return (
          <g>
            <path d={d} stroke="#5a3a20" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.35} />
            <path d={d} stroke="#fffdf2" strokeWidth={5.5} fill="none" strokeLinecap="round" />
            {grow > 0.02 && grow < 0.99 && <path d={d} stroke="#fff6b0" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.45 * Math.sin(grow * Math.PI)} />}
            {grow > 0.02 && <Spark x={ex} y={ey} r={18 * cl(grow * 3) * (0.6 + 0.4 * sn(t, 0.7))} c="#fff8d0" />}
          </g>
        );
      })()}
      {twitch > 0 && <ellipse cx={nose[0] - 5} cy={nose[1] + 10} rx={26} ry={12} fill="#f08a8a" opacity={0.5 * twitch} />}
      {snore > 0 &&
        [0, 1, 2].map((i) => {
          const q = (t * 0.32 + i / 3) % 1;
          return (
            <text
              key={i}
              x={1180 + q * 120 + sn(t, 2, i) * 10}
              y={250 - q * 220}
              fontFamily={fontFamily}
              fontWeight={800}
              fontSize={64 + q * 70}
              fill="#fffaf0"
              stroke={NAVY}
              strokeWidth={6}
              paintOrder="stroke"
              opacity={snore * Math.sin(q * Math.PI)}
            >
              z
            </text>
          );
        })}
    </g>
  );
};

/* ---------- a letter tile and the slip of messenger RNA ---------- */
export const Letter: React.FC<{x: number; y: number; s: number; ch: string; flip?: number; c?: string; o?: number; card?: boolean; rot?: number}> = ({x, y, s, ch, flip = 0, c, o = 1, card = true, rot = 0}) => {
  const shown = flip > 0.5 ? 'U' : ch,
    q = Math.abs(Math.cos(flip * Math.PI));
  const col = c || LC[shown] || NAVY;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1 ${Math.max(0.04, q)})`} opacity={o}>
      {card && <rect x={-s * 0.42} y={-s * 0.52} width={s * 0.84} height={s * 1.04} rx={s * 0.14} fill="#fffaf0" stroke={col} strokeWidth={s * 0.06} />}
      <text y={s * 0.3} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s * 0.78} fill={col}>
        {shown}
      </text>
    </g>
  );
};
/**
 * the slip: x = left end, y = middle, s = width of one letter. text is drawn from letter `from` on.
 * look(i) can move, recolour, hide or flip any letter.
 */
export type LookFn = (i: number) => {dx?: number; dy?: number; rot?: number; o?: number; flip?: number; c?: string; glow?: number} | undefined;
export const Slip: React.FC<{x: number; y: number; s: number; text: string; n?: number; look?: LookFn; tilt?: number; tail?: number; stamp?: number; paper?: boolean}> = ({
  x,
  y,
  s,
  text,
  n = text.length,
  look,
  tilt = 0,
  tail = 0.6,
  stamp = 0,
  paper = true,
}) => {
  const W = n * s,
    h = s * 1.3;
  return (
    <g transform={`rotate(${tilt} ${x} ${y})`}>
      {paper && (
        <g>
          <rect x={x - s * tail + 8} y={y - h / 2 + 10} width={W + s * tail * 2} height={h} rx={10} fill="#7a4a20" opacity={0.22} />
          <path
            d={`M${x - s * tail} ${y - h / 2}H${x + W + s * tail}l${-s * 0.22} ${h / 4}l${s * 0.22} ${h / 4}l${-s * 0.22} ${h / 4}l${s * 0.22} ${h / 4}H${x - s * tail}Z`}
            fill="url(#pPaper)"
            stroke={INK}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <path d={`M${x - s * tail + 6} ${y - h / 2 + 7}H${x + W + s * tail - 6}`} stroke="#fff" strokeWidth={3} opacity={0.8} />
          <text x={x - s * tail + 12} y={y - h / 2 + s * 0.24} fontFamily={fontFamily} fontWeight={800} fontSize={s * 0.18} fill="#b89060">
            5'
          </text>
        </g>
      )}
      {[...text.slice(0, n)].map((ch, i) => {
        const l = look?.(i) || {};
        if ((l.o ?? 1) <= 0) return null;
        return (
          <g key={i}>
            {(l.glow || 0) > 0 && <rect x={x + i * s + 2} y={y - h / 2 + 4} width={s - 4} height={h - 8} rx={8} fill="#fff2a0" opacity={l.glow} />}
            <Letter x={x + i * s + s / 2 + (l.dx || 0)} y={y + (l.dy || 0)} s={s * 0.9} ch={ch} flip={l.flip} c={l.c} o={l.o ?? 1} rot={l.rot} card={false} />
          </g>
        );
      })}
      {stamp > 0 && (
        <g transform={`translate(${x + s * 3.2} ${y - h * 0.5 - s * 0.55}) rotate(-10) scale(${stamp * 1.5})`}>
          <rect x={-s * 1.25} y={-s * 0.36} width={s * 2.5} height={s * 0.72} rx={s * 0.14} fill="#fff8e0" stroke="#c0392b" strokeWidth={5} />
          <text y={s * 0.17} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s * 0.44} fill="#c0392b">
            mRNA
          </text>
        </g>
      )}
    </g>
  );
};
/** a gold bracket round three letters of a slip (x = left edge of its first letter) */
export const Bracket: React.FC<{x: number; y: number; s: number; n?: number; c?: string; o?: number; p?: number}> = ({x, y, s, n = 3, c = GOLDC, o = 1, p = 1}) => {
  if (o <= 0) return null;
  const w = n * s - 8,
    h = s * 1.5;
  return (
    <g opacity={o} transform={`translate(${x + n * s * 0.5} ${y}) scale(${p})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={s * 0.25} fill="none" stroke={INK} strokeWidth={13} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={s * 0.25} fill="none" stroke={c} strokeWidth={7} />
    </g>
  );
};

/* ---------- the twenty amino acids: one bead each ---------- */
const BEAD = [
  '#e8452f', '#2fa7d8', '#f2b630', '#8e44ad', '#27ae60', '#ff7a45', '#c2185b', '#16a085', '#3f51b5', '#f06292',
  '#9ccc3c', '#795548', '#00acc1', '#ffb74d', '#7e57c2', '#ef5350', '#26a69a', '#d4a017', '#5c6bc0', '#ec407a',
];
export const beadCol = (k: number) => BEAD[((k % 20) + 20) % 20];
export const Bead: React.FC<{x: number; y: number; r: number; k: number; o?: number; face?: boolean; t?: number}> = ({x, y, r, k, o = 1, face, t = 0}) => {
  if (r <= 0.5 || o <= 0) return null;
  const c = beadCol(k),
    g = k % 5;
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <circle r={r} fill={c} stroke={INK} strokeWidth={Math.max(1.5, r * 0.09)} />
      <path d={`M${r * 0.15} ${r * 0.96}A${r} ${r} 0 0 0 ${r * 0.96} ${r * 0.15}A${r * 1.25} ${r * 1.25} 0 0 1 ${r * 0.15} ${r * 0.96}Z`} fill="#2a0a00" opacity={0.25} />
      <circle r={r * 0.72} fill="none" stroke="#2a0a00" strokeWidth={r * 0.04} opacity={0.15} />
      {/* each kind has its own little mark, so twenty can be told apart */}
      <g fill="#fff" opacity={0.82}>
        {g === 0 && <circle r={r * 0.26} />}
        {g === 1 && <rect x={-r * 0.24} y={-r * 0.24} width={r * 0.48} height={r * 0.48} rx={r * 0.06} transform={`rotate(${k * 9})`} />}
        {g === 2 && <path d={`M0 ${-r * 0.32}L${r * 0.3} ${r * 0.22}H${-r * 0.3}Z`} />}
        {g === 3 && <path d={`M0 ${-r * 0.34}L${r * 0.26} 0L0 ${r * 0.34}L${-r * 0.26} 0Z`} />}
        {g === 4 && <path d={`M${-r * 0.3} ${-r * 0.08}h${r * 0.6}v${r * 0.16}h${-r * 0.6}ZM${-r * 0.08} ${-r * 0.3}h${r * 0.16}v${r * 0.6}h${-r * 0.16}Z`} />}
      </g>
      {k >= 10 && <circle r={r * 0.5} fill="none" stroke="#fff" strokeWidth={r * 0.07} opacity={0.6} />}
      <ellipse cx={-r * 0.38} cy={-r * 0.42} rx={r * 0.26} ry={r * 0.15} fill="#fff" opacity={0.75} transform={`rotate(-35 ${-r * 0.38} ${-r * 0.42})`} />
      {face && (
        <g>
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * r * 0.3} cy={-r * 0.02} rx={r * 0.09} ry={blink(t, k) > 0.5 ? r * 0.02 : r * 0.13} fill={INK} />
          ))}
          <path d={`M${-r * 0.16} ${r * 0.24}Q0 ${r * 0.38} ${r * 0.16} ${r * 0.24}`} stroke={INK} strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
/** a chain of beads joined by gold peptide bonds, along a list of points */
export const Chain: React.FC<{pts: P[]; r: number; ks: number[]; o?: number; link?: (i: number) => number; t?: number}> = ({pts, r, ks, o = 1, link, t = 0}) => (
  <g opacity={o}>
    {pts.slice(1).map((p, i) => {
      const q = pts[i],
        L = link ? link(i) : 1;
      if (L <= 0) return null;
      return (
        <g key={i}>
          <path d={`M${q[0]} ${q[1]}L${mix(q[0], p[0], L)} ${mix(q[1], p[1], L)}`} stroke={INK} strokeWidth={r * 0.42} strokeLinecap="round" />
          <path d={`M${q[0]} ${q[1]}L${mix(q[0], p[0], L)} ${mix(q[1], p[1], L)}`} stroke={GOLDC} strokeWidth={r * 0.24} strokeLinecap="round" />
        </g>
      );
    })}
    {pts.map((p, i) => (
      <Bead key={i} x={p[0]} y={p[1]} r={r} k={ks[i % ks.length]} t={t} />
    ))}
  </g>
);

/* ---------- the waiters: transfer RNA. An upturned L with a tray on top and three letters at the bottom ---------- */
export type WMood = 'calm' | 'happy' | 'shrug' | 'look' | 'clap';
export const Waiter: React.FC<{t: number; x: number; y: number; s?: number; badge: string; k?: number; bead?: number; mood?: WMood; seed?: number; walk?: number; flip?: boolean; glow?: number}> = ({
  t,
  x,
  y,
  s = 1,
  badge,
  k = 0,
  bead = 1,
  mood = 'calm',
  seed = 0,
  walk = 0,
  flip,
  glow = 0,
}) => {
  const bob = Math.abs(Math.sin((t * 2.4 + seed) * Math.PI)) * 8 * walk + sn(t, 2.2, seed) * 2,
    shrug = mood === 'shrug' ? Math.abs(sn(t, 0.9, seed)) : 0,
    clap = mood === 'clap' ? Math.abs(Math.sin(t * 9)) : 0,
    eyeY = mood === 'look' ? 6 : 0;
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${s})`}>
      <ellipse cy={bob + 4} rx={60} ry={10} fill="#5a3010" opacity={0.25} />
      {glow > 0 && <Glow x={0} y={-30} r={120} c="#fff2a0" o={glow} />}
      {/* the badge: the anticodon, three letters that fit one codon */}
      <rect x={-62} y={-48} width={124} height={50} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={4} />
      {[...badge].map((ch, i) => (
        <text key={i} x={(i - 1) * 38} y={-10} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={38} fill={LC[ch] || NAVY}>
          {ch}
        </text>
      ))}
      <g transform={flip ? 'scale(-1 1)' : undefined}>
      {/* the body: a stem and an arm, like an upturned L */}
      <path d="M-30 -50V-190Q-30 -214 -4 -214H70Q92 -214 92 -192V-180Q92 -164 70 -164H30V-50Z" fill="url(#pWaiter)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-30 -110H30V-50H-30Z" fill="url(#pRoyal)" stroke={INK} strokeWidth={3} />
      <path d="M-12 -164L0 -152L12 -164L0 -176Z" fill="#c0392b" stroke={INK} strokeWidth={2.5} />
      <path d="M-14 -170L-2 -164L-14 -158ZM14 -170L2 -164L14 -158Z" fill="#c0392b" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      {/* face */}
      {[-11, 11].map((d) =>
        mood === 'happy' || mood === 'clap' ? (
          <path key={d} d={`M${d - 6} -188q6 -7 12 0`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-190} rx={6} ry={blink(t, seed) > 0.5 ? 1 : 8} fill="#fff" stroke={INK} strokeWidth={2} />
            {blink(t, seed) <= 0.5 && <circle cx={d + 1.5} cy={-189 + eyeY} r={3.6} fill={INK} />}
          </g>
        ),
      )}
      <path d={mood === 'shrug' ? 'M-7 -174Q0 -178 7 -174' : 'M-7 -176Q0 -170 7 -176'} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* the tray, held up at the end of the arm, with one amino acid on it */}
      <g transform={`translate(70 ${-214 - shrug * 14}) rotate(${shrug * 8})`}>
        <path d="M-6 0V-20" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <ellipse cy={-22} rx={44} ry={9} fill="url(#pGold)" stroke={INK} strokeWidth={3} />
        {bead > 0 && <Bead x={0} y={-50} r={26 * bead} k={k} />}
      </g>
      {/* clapping hands for the one who applauds */}
      {mood === 'clap' &&
        [-1, 1].map((d) => <circle key={d} cx={d * (10 + clap * 22)} cy={-130} r={12} fill="#fff" stroke={INK} strokeWidth={3} />)}
      {mood === 'shrug' && [-1, 1].map((d) => <path key={d} d={`M${d * 30} -100q${d * 22} ${-14 - shrug * 16} ${d * 34} ${-24 - shrug * 16}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      </g>
    </g>
  );
};

/* ---------- the release factor: a plain key, with a polite face ---------- */
export const Key: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <circle cx={0} cy={-120} r={58} fill="url(#pGold)" />
    <circle cx={0} cy={-120} r={22} fill="#fff4d0" />
    <path d="M-16 -64H16V40H-16Z" fill="url(#pGold)" />
    <path d="M16 0H46V18H16ZM16 26H38V40H16Z" fill="url(#pGold)" />
    {[-12, 12].map((d) => (
      <ellipse key={d} cx={d} cy={-150} rx={4.5} ry={blink(t, 3) > 0.5 ? 1 : 6} fill={INK} stroke="none" />
    ))}
    <path d="M-8 -86Q0 -80 8 -86" fill="none" strokeWidth={3} />
  </g>
);

/* ---------- the cookbook: the DNA ---------- */
/** open = 0 shut, 1 open flat. rows of letters on the pages scroll by `scroll` letters. lock = a chain and padlock */
export const Book: React.FC<{t: number; x: number; y: number; w: number; open?: number; scroll?: number; lock?: number; title?: string; hi?: number; tilt?: number}> = ({
  t,
  x,
  y,
  w,
  open = 1,
  scroll = 0,
  lock = 0,
  title = 'DNA',
  hi = -1,
  tilt = 0,
}) => {
  const h = w * 0.66,
    pw = w / 2,
    rows = 7,
    per = 9,
    cover = Math.cos(open * Math.PI); // 1 shut on the right page, -1 laid open on the left
  const page = (side: number) => {
    const id = `bk${Math.round(x)}${side}`;
    return (
      <g>
        <clipPath id={id}>
          <rect x={side < 0 ? -pw + 14 : 14} y={-h / 2 + 18} width={pw - 28} height={h - 36} />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          {[...Array(rows + 2)].map((_, r) => {
            const off = (scroll / per) % 1,
              row = r + Math.floor(scroll / per) + (side > 0 ? rows : 0);
            return [...Array(per)].map((__, c) => {
              const ch = DNA[(row * per + c + (side > 0 ? 3 : 0)) % DNA.length];
              return (
                <text
                  key={r * 20 + c}
                  x={(side < 0 ? -pw : 0) + 30 + c * ((pw - 60) / (per - 1))}
                  y={-h / 2 + 52 + (r - off) * ((h - 70) / rows)}
                  textAnchor="middle"
                  fontFamily={fontFamily}
                  fontWeight={800}
                  fontSize={pw * 0.1}
                  fill={LC[ch]}
                  opacity={hi >= 0 && row !== hi ? 0.35 : 1}
                >
                  {ch}
                </text>
              );
            });
          })}
        </g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x - (pw / 2) * (1 - cl(open * 2))} ${y}) rotate(${tilt})`}>
      <ellipse cy={h / 2 + 10} rx={w * 0.55} ry={16} fill="#5a3010" opacity={0.25} />
      {open > 0.02 && (
        <g opacity={cl(open * 4)}>
          <path d={`M${-pw - 10} ${-h / 2 - 6}H${pw + 10}V${h / 2 + 12}H${-pw - 10}Z`} fill="url(#pRuby)" stroke={INK} strokeWidth={4} />
          <path d={`M${-pw} ${-h / 2}Q${-pw / 2} ${-h / 2 - 14} 0 ${-h / 2 + 4}Q${pw / 2} ${-h / 2 - 14} ${pw} ${-h / 2}V${h / 2}Q${pw / 2} ${h / 2 - 12} 0 ${h / 2 + 6}Q${-pw / 2} ${h / 2 - 12} ${-pw} ${h / 2}Z`} fill="url(#pPaper)" stroke={INK} strokeWidth={3.5} />
          <path d={`M0 ${-h / 2 + 4}V${h / 2 + 6}`} stroke="#c9a878" strokeWidth={4} />
          {page(-1)}
          {page(1)}
        </g>
      )}
      {/* the front cover swings over */}
      <g transform={`scale(${cover} 1)`}>
        {cover > -0.98 && (
          <g>
            <path d={`M0 ${-h / 2 - 6}H${pw + 10}V${h / 2 + 12}H0Z`} fill={cover > 0 ? 'url(#pRuby)' : '#8a1d2e'} stroke={INK} strokeWidth={4} />
            {cover > 0 && (
              <g>
                <rect x={pw * 0.14} y={-h * 0.36} width={pw * 0.78} height={h * 0.72} rx={8} fill="none" stroke={GOLDC} strokeWidth={5} />
                {[0, 1].map((i) => (
                  <path key={i} d={`M${i ? pw + 10 : 0} ${-h / 2 - 6}l${i ? -36 : 36} 0l${i ? 36 : -36} 36Z`} fill={GOLDC} stroke={INK} strokeWidth={2} />
                ))}
                <text x={pw * 0.53} y={h * 0.08} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={pw * 0.3} fill="#ffe39a" stroke={INK} strokeWidth={3} paintOrder="stroke">
                  {title}
                </text>
                <ellipse cx={pw * 0.3} cy={-h * 0.3} rx={pw * 0.12} ry={h * 0.05} fill="#fff" opacity={0.25} />
              </g>
            )}
          </g>
        )}
      </g>
      {lock > 0 && (
        <g opacity={cl(lock * 3)} transform={`translate(0 ${(1 - lock) * -120})`}>
          {[...Array(13)].map((_, i) => (
            <ellipse key={i} cx={-pw - 30 + i * ((w + 60) / 12)} cy={-6 + Math.sin(i * 0.5) * 6} rx={24} ry={13} fill="none" stroke="#8d98a5" strokeWidth={9} transform={`rotate(${i % 2 ? 0 : 90} ${-pw - 30 + i * ((w + 60) / 12)} ${-6})`} />
          ))}
          <g transform={`translate(0 ${30}) scale(${popIn(lock, 0.6, 0.4) || 0.001})`}>
            <path d="M-34 -30V-56Q-34 -92 0 -92Q34 -92 34 -56V-30" fill="none" stroke="#7d8a96" strokeWidth={14} />
            <rect x={-56} y={-34} width={112} height={92} rx={14} fill="url(#pGold)" stroke={INK} strokeWidth={5} />
            <circle cy={6} r={10} fill={INK} />
            <path d="M0 6V32" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
        </g>
      )}
    </g>
  );
};

/* ---------- small props ---------- */
/** the order ticket, with a sketch of a whisker */
export const Ticket: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M0 -28V0" stroke={INK} strokeWidth={5} />
    <path d="M-120 0H120V260L100 248L80 260L60 248L40 260L20 248L0 260L-20 248L-40 260L-60 248L-80 260L-100 248L-120 260Z" fill="url(#pPaper)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <circle cy={18} r={8} fill="#c9a878" stroke={INK} strokeWidth={2} />
    <text y={70} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#c0392b">
      ORDER
    </text>
    <path d="M-100 86H100" stroke="#c9a878" strokeWidth={3} strokeDasharray="10 8" />
    {/* a tiger nose and one long whisker */}
    <path d="M-80 150Q-74 136 -60 140Q-46 136 -42 150Q-52 164 -60 166Q-70 164 -80 150Z" fill="#f2a0a0" stroke={INK} strokeWidth={3} />
    <path d="M-40 156Q20 150 96 176" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M-40 146Q10 128 80 128" stroke="#9c8a70" strokeWidth={3} fill="none" strokeLinecap="round" />
    <text y={230} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={NAVY}>
      1 whisker
    </text>
  </g>
);
/** a magnifying glass, the lens centred on x, y */
export const Lens: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 35}) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${a})`}>
      <rect x={r * 0.96} y={-r * 0.16} width={r * 1.3} height={r * 0.32} rx={r * 0.12} fill="url(#pWood)" stroke={INK} strokeWidth={4} />
    </g>
    <circle r={r} fill="#dff4ff" opacity={0.08} />
    <circle r={r} fill="none" stroke={INK} strokeWidth={r * 0.18} />
    <circle r={r} fill="none" stroke="url(#pGold)" strokeWidth={r * 0.11} />
    <path d={`M${-r * 0.6} ${-r * 0.3}A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.2} ${-r * 0.68}`} stroke="#fff" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);
/** a saffron start flag on a pole: x, y = the foot of the pole */
export const Flag: React.FC<{t: number; x: number; y: number; s?: number; p?: number; word?: string; c?: string}> = ({t, x, y, s = 1, p = 1, word = 'START', c = '#ff9a1f'}) => {
  if (p <= 0) return null;
  const w = 6 * sn(t, 0.8);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * p})`}>
      <rect x={-5} y={-170} width={10} height={170} rx={5} fill="url(#pGold)" stroke={INK} strokeWidth={3} />
      <path d={`M5 -166Q60 ${-176 + w} 130 -160Q120 -136 130 -112Q60 ${-124 - w} 5 -116Z`} fill={c} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <text x={66} y={-129} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={26} fill="#fff">
        {word}
      </text>
    </g>
  );
};
/** a red stop sign: an octagon on a short post */
export const Stop: React.FC<{x: number; y: number; r: number; o?: number; a?: number; word?: string}> = ({x, y, r, o = 1, a = 0, word = 'STOP'}) => {
  if (o <= 0 || r <= 0) return null;
  const pts = [...Array(8)].map((_, i) => `${Math.cos(((i + 0.5) * Math.PI) / 4) * r},${Math.sin(((i + 0.5) * Math.PI) / 4) * r}`).join(' ');
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <polygon points={pts} fill="#d62839" stroke={INK} strokeWidth={r * 0.07} strokeLinejoin="round" />
      <polygon points={pts} fill="none" stroke="#fff" strokeWidth={r * 0.06} transform="scale(.84)" />
      <text y={r * 0.2} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.52} fill="#fff">
        {word}
      </text>
    </g>
  );
};
/** a codon tile: three letters on a card */
export const Tile: React.FC<{x: number; y: number; s: number; w3: string; o?: number; a?: number; red?: boolean; dim?: boolean}> = ({x, y, s, w3, o = 1, a = 0, red, dim}) => {
  if (o <= 0 || s <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <rect x={-s * 1.5 + 4} y={-s * 0.6 + 6} width={s * 3} height={s * 1.2} rx={s * 0.22} fill="#5a3010" opacity={0.2} />
      <rect x={-s * 1.5} y={-s * 0.6} width={s * 3} height={s * 1.2} rx={s * 0.22} fill={red ? '#d62839' : dim ? '#e8dcc6' : '#fffaf0'} stroke={INK} strokeWidth={Math.max(2, s * 0.06)} />
      {[...w3].map((ch, i) => (
        <text key={i} x={(i - 1) * s * 0.86} y={s * 0.3} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s * 0.82} fill={red ? '#fff' : LC[ch] || NAVY}>
          {ch}
        </text>
      ))}
    </g>
  );
};
/** a copper pan hanging from a hook at x, y, swinging by `a` degrees */
export const Pan: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    {/* an S-hook, a long iron handle, and a copper pan seen a little from the side */}
    <path d="M0 -6C14 -6 14 16 0 16C-14 16 -14 38 0 38" fill="none" stroke="#a87a2a" strokeWidth={6} />
    <path d="M-8 44H8L12 172H-12Z" fill="#4c4a52" />
    <path d="M-3 52V164" stroke="#8a8890" strokeWidth={3} />
    <circle cy={52} r={7} fill="none" stroke="#2a2a30" strokeWidth={4} />
    <ellipse cy={252} rx={100} ry={90} fill="#7a3410" />
    <ellipse cx={-6} cy={248} rx={88} ry={78} fill="url(#pCopper)" stroke="#6a2a08" strokeWidth={3} />
    <ellipse cx={4} cy={258} rx={62} ry={54} fill="#c8662e" opacity={0.55} stroke="none" />
    <path d="M-78 214A88 78 0 0 1 -20 172" stroke="#ffe0c0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
    <ellipse cx={-40} cy={226} rx={16} ry={30} fill="#fff" opacity={0.35} stroke="none" transform="rotate(30 -40 226)" />
  </g>
);
/** a marble-topped desk: x, y = middle of its top edge */
export const Desk: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d={`M${-w / 2 + 30} 40V420H${-w / 2 + 70}V40ZM${w / 2 - 70} 40V420H${w / 2 - 30}V40Z`} fill="url(#pWood)" />
    <rect x={-w / 2 + 20} y={36} width={w - 40} height={80} fill="url(#pWood)" />
    <rect x={-w / 2} y={0} width={w} height={40} rx={8} fill="url(#pMarble)" />
    <path d={`M${-w / 2 + 40} 12Q${-w / 4} 22 0 10T${w / 2 - 40} 16`} stroke="#c8bba8" strokeWidth={2} fill="none" />
  </g>
);
/** a balance: tip > 0 sinks the right pan */
export const Balance: React.FC<{x: number; y: number; tip: number; left?: any; right?: any}> = ({x, y, tip, left, right}) => {
  const a = tip * 14,
    r = (a * Math.PI) / 180,
    L = 300,
    ly = -Math.sin(r) * L,
    ry = Math.sin(r) * L;
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <path d="M-90 300H90L60 270H-60Z" fill="url(#pGold)" />
      <rect x={-12} y={-20} width={24} height={300} fill="url(#pGold)" />
      <g transform={`rotate(${a})`}>
        <rect x={-L - 10} y={-12} width={2 * L + 20} height={24} rx={12} fill="url(#pGold)" />
      </g>
      <circle r={22} fill="url(#pGold)" />
      {[
        [-1, ly, left],
        [1, ry, right],
      ].map(([d, yy, ch]: any) => (
        <g key={d} transform={`translate(${d * Math.cos(r) * L} ${yy})`}>
          <path d="M0 0L-110 150M0 0L110 150" strokeWidth={3} fill="none" />
          <path d="M-130 150H130Q120 190 0 190Q-120 190 -130 150Z" fill="url(#pGold)" />
          <g transform="translate(0 150)">{ch}</g>
        </g>
      ))}
    </g>
  );
};
/** a samosa on a big empty plate */
export const Samosa: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cy={20} rx={200} ry={50} fill="url(#pMarble)" />
    <ellipse cy={16} rx={150} ry={34} fill="none" stroke="#e0c070" strokeWidth={5} />
    <path d="M-60 20L0 -80L60 20Q0 34 -60 20Z" fill="#e8a23a" />
    <path d="M0 -80L10 24" stroke="#b56d16" strokeWidth={3} fill="none" />
    <ellipse cx={-18} cy={-30} rx={8} ry={20} fill="#fff" opacity={0.35} stroke="none" transform="rotate(30 -18 -30)" />
  </g>
);
/** a round red blood cell (sick = the sickle shape) */
export const Blood: React.FC<{x: number; y: number; r: number; a?: number; sick?: boolean}> = ({x, y, r, a = 0, sick}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke="#7a1020" strokeWidth={r * 0.07}>
    {sick ? (
      <path d={`M${-r * 1.3} ${r * 0.35}Q${-r * 0.9} ${-r * 1.0} 0 ${-r * 0.95}Q${r * 0.9} ${-r * 1.0} ${r * 1.3} ${r * 0.35}Q${r * 1.1} ${r * 0.4} ${r * 0.9} ${r * 0.3}Q${r * 0.5} ${-r * 0.25} 0 ${-r * 0.25}Q${-r * 0.5} ${-r * 0.25} ${-r * 0.9} ${r * 0.3}Q${-r * 1.1} ${r * 0.4} ${-r * 1.3} ${r * 0.35}Z`} fill="url(#pCell)" strokeLinejoin="round" />
    ) : (
      <g>
        <circle r={r} fill="url(#pCell)" />
        <ellipse rx={r * 0.48} ry={r * 0.42} fill="#b81e30" opacity={0.45} stroke="none" />
      </g>
    )}
  </g>
);
/** a clock face whose hand has turned `turns` times */
export const Clock: React.FC<{x: number; y: number; r: number; turns: number}> = ({x, y, r, turns}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeLinecap="round">
    <circle r={r + 14} fill="url(#pGold)" strokeWidth={5} />
    <circle r={r} fill="#fffaf0" strokeWidth={3} />
    {[...Array(12)].map((_, i) => (
      <path key={i} d={`M0 ${-r * 0.82}V${-r * 0.94}`} strokeWidth={6} transform={`rotate(${i * 30})`} />
    ))}
    <path d={`M0 0V${-r * 0.5}`} strokeWidth={10} transform={`rotate(${turns * 30})`} />
    <path d={`M0 0V${-r * 0.76}`} strokeWidth={6} stroke="#c0392b" transform={`rotate(${turns * 360})`} />
    <circle r={9} fill={INK} stroke="none" />
  </g>
);
/** a lit kitchen window with the little dictionary on its sill: the same book everywhere */
export const Window: React.FC<{t: number; x: number; y: number; r: number; o?: number; seed?: number}> = ({t, x, y, r, o = 1, seed = 0}) => {
  if (o <= 0) return null;
  return (
    <g transform={`translate(${x} ${y})`} opacity={cl(o)}>
      <Glow x={0} y={0} r={r * 2.2} c="#fff0b0" o={0.7 + 0.2 * sn(t, 1.4, seed)} />
      <clipPath id={`wn${seed}`}>
        <circle r={r * 0.95} />
      </clipPath>
      {/* inside: a tiny lit kitchen, with its own gold stove, a pan rail and the same code book on a shelf */}
      <g clipPath={`url(#wn${seed})`}>
        <circle r={r} fill="url(#pWarm)" />
        {[...Array(7)].map((_, i) => (
          <path key={i} d={`M${-r + i * r * 0.34} ${-r}V${r * 0.3}`} stroke="#f0c27a" strokeWidth={r * 0.015} opacity={0.6} />
        ))}
        <rect x={-r} y={r * 0.3} width={2 * r} height={r} fill="url(#pMarble)" stroke={INK} strokeWidth={r * 0.02} />
        <path d={`M${-r * 0.75} ${-r * 0.62}H${r * 0.75}`} stroke="#b07a2a" strokeWidth={r * 0.04} strokeLinecap="round" />
        {[-0.55, -0.3, 0.35, 0.6].map((u, i) => (
          <g key={i} transform={`translate(${u * r} ${-r * 0.62}) rotate(${sn(t, 1.7, i + seed) * 6})`}>
            <path d={`M0 0V${r * 0.12}`} stroke="#b07a2a" strokeWidth={r * 0.02} />
            <circle cy={r * 0.22} r={r * 0.1} fill="url(#pCopper)" stroke={INK} strokeWidth={r * 0.015} />
          </g>
        ))}
        {/* the stove: a gold dome on the counter */}
        <g transform={`translate(${r * 0.38} ${r * 0.3})`} stroke={INK} strokeWidth={r * 0.018}>
          <path d={`M${-r * 0.3} 0Q${-r * 0.3} ${-r * 0.36} 0 ${-r * 0.38}Q${r * 0.3} ${-r * 0.36} ${r * 0.3} 0Z`} fill="url(#pGold)" />
          <circle cy={-r * 0.2} r={r * 0.06} fill="#fffaf0" />
        </g>
        <g transform={`translate(${-r * 0.42} ${-r * 0.12}) scale(${r / 260})`}>
          <Book t={t} x={0} y={0} w={180} open={0} title="CODE" />
        </g>
        {/* a tiny waiter crossing the counter */}
        <g transform={`translate(${((t * 40 + seed * 80) % (r * 1.6)) - r * 0.8} ${r * 0.62}) scale(${r / 420})`}>
          <Waiter t={t} x={0} y={0} badge="UAC" k={seed} walk={1} />
        </g>
        <ellipse cx={-r * 0.35} cy={-r * 0.45} rx={r * 0.22} ry={r * 0.08} fill="#fff" opacity={0.45} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.45})`} />
      </g>
      <circle r={r} fill="none" stroke={INK} strokeWidth={Math.max(3, r * 0.06) + r * 0.1} />
      <circle r={r} fill="none" stroke="url(#pGold)" strokeWidth={r * 0.1} />
    </g>
  );
};
/** a mango cut open like a doll's house, with a kitchen window inside */
export const Mango: React.FC<{t: number; x: number; y: number; s?: number; win?: number}> = ({t, x, y, s = 1, win = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 3.4) * 2})`}>
    <path d="M0 -250Q8 -300 40 -320" stroke="#5a3a10" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M40 -320Q120 -360 170 -300Q110 -290 40 -320Z" fill="#3f9a3a" stroke={INK} strokeWidth={4} />
    <path d="M0 -250C150 -260 230 -110 200 40C170 190 40 260 -60 230C-200 190 -230 30 -190 -90C-150 -210 -80 -246 0 -250Z" fill="url(#pMango)" stroke={INK} strokeWidth={6} />
    <ellipse cx={-90} cy={-140} rx={40} ry={70} fill="#fff" opacity={0.35} transform="rotate(30 -90 -140)" />
    <Window t={t} x={0} y={0} r={140} o={win} seed={2} />
  </g>
);
/** a rod-shaped bacterium with a window */
export const Bacterium: React.FC<{t: number; x: number; y: number; s?: number; win?: number}> = ({t, x, y, s = 1, win = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-8 + sn(t, 2.7) * 3})`}>
    {[...Array(6)].map((_, i) => (
      <path key={i} d={`M${200 + (i % 2) * 6} ${-40 + i * 16}q40 ${sn(t, 0.7, i * 0.2) * 20} 90 0`} stroke="#3c8a6e" strokeWidth={6} fill="none" strokeLinecap="round" />
    ))}
    <rect x={-230} y={-120} width={460} height={240} rx={120} fill="#7fd6a8" stroke={INK} strokeWidth={6} />
    <rect x={-210} y={-100} width={420} height={200} rx={100} fill="none" stroke="#bdf0d2" strokeWidth={6} opacity={0.7} />
    <Window t={t} x={0} y={0} r={100} o={win} seed={4} />
  </g>
);
/** a mushroom with a window in its stem */
export const Mushroom: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-70 0Q-80 -120 -60 -160H60Q80 -120 70 0Z" fill="#fff4e0" />
    <path d="M-200 -150Q-180 -320 0 -320Q180 -320 200 -150Q0 -120 -200 -150Z" fill="url(#pRuby)" />
    {[
      [-110, -230, 26],
      [10, -270, 22],
      [110, -210, 30],
    ].map(([a, b, r], i) => (
      <circle key={i} cx={a} cy={b} r={r} fill="#fff" stroke="none" opacity={0.9} />
    ))}
    <Window t={t} x={0} y={-70} r={52} seed={6} />
  </g>
);
