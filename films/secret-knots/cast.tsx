// The cast and props of "How Do You Say No to the Colour Red?". Tara and the places are painted; Red, the cloth, the knots and every prop are drawn here so that they can act.
import React from 'react';
import {Eye, Glow, KFace, Laugh, Pic, back, blink, cl, ei, eio, eo, fontFamily, hOf, mix, mixc, pr, rnd, sc, sn, type Mood, type P} from '@kit';

export const INK = '#3b1408'; // the warm dark outline used on everything drawn
export const NAVY = '#14233f';
export const RED = '#e3122b';
export const YEL = '#ffc21a';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ---------- shared paints: put one <Paint/> in every scene ---------- */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="pRed" cx=".34" cy=".26" r=".85">
      <stop offset="0" stopColor="#ff8a7a" />
      <stop offset=".3" stopColor="#ff2c3c" />
      <stop offset=".75" stopColor="#d10a22" />
      <stop offset="1" stopColor="#8e0016" />
    </radialGradient>
    <radialGradient id="pPurple" cx=".34" cy=".26" r=".85">
      <stop offset="0" stopColor="#e58bd8" />
      <stop offset=".4" stopColor="#b02a9c" />
      <stop offset="1" stopColor="#5d0e63" />
    </radialGradient>
    <radialGradient id="pSeed" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#fff4a8" />
      <stop offset=".45" stopColor="#f2b51c" />
      <stop offset="1" stopColor="#a5610a" />
    </radialGradient>
    <linearGradient id="pCopper" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#7a3214" />
      <stop offset=".22" stopColor="#e08a4a" />
      <stop offset=".38" stopColor="#ffd2a0" />
      <stop offset=".6" stopColor="#c8622a" />
      <stop offset="1" stopColor="#6a2a10" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".5" stopColor="#e5a83a" />
      <stop offset="1" stopColor="#8d5712" />
    </linearGradient>
    <linearGradient id="pGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#dff3ff" stopOpacity=".35" />
      <stop offset=".25" stopColor="#ffffff" stopOpacity=".6" />
      <stop offset=".5" stopColor="#cfe8f5" stopOpacity=".12" />
      <stop offset="1" stopColor="#9cc6dc" stopOpacity=".45" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e7b071" />
      <stop offset="1" stopColor="#99582a" />
    </linearGradient>
    <linearGradient id="pCloth" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#ece6ee" />
    </linearGradient>
    <linearGradient id="pKnot" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#d9d3e6" />
      <stop offset=".35" stopColor="#ffffff" />
      <stop offset="1" stopColor="#bfb6d2" />
    </linearGradient>
    <radialGradient id="pSoft">
      <stop offset="0" stopColor="#fff" stopOpacity=".9" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/* ---------- Tara ---------- */
type Pose = 'stand' | 'pinch' | 'tie' | 'dip' | 'pull' | 'tired' | 'twirl' | 'wait';
/* [x, y, gap] between the eyes in the picture's own pixels; side = looking down in profile: one eye only */
const FACE: Record<Pose, {f: [number, number, number]; size?: number; tilt?: number; side?: boolean}> = {
  stand: {f: [305, 196, 37], size: 1.15},
  tie: {f: [392, 232, 37], size: 1.15},
  pull: {f: [532, 200, 31], size: 1.05, tilt: -4},
  tired: {f: [606, 222, 33], size: 1.05, tilt: -12},
  twirl: {f: [584, 162, 31], size: 1.05, tilt: 8},
  wait: {f: [252, 176, 31], size: 1.05, tilt: 3},
  pinch: {f: [516, 234, 0], side: true},
  dip: {f: [526, 240, 0], side: true},
};
const SKIN = '#d5885b',
  BROW = '#1b1530';
const RULER = 1320; // the height of "stand": gh means the standing height on screen
export const dimOf = (id: Pose): P => [1 / sc(id, 1), hOf(id, 1) / sc(id, 1)];
/** a transform that draws in a pose's own pixels, so a prop sits exactly in her hands */
export const poseT = (id: Pose, x: number, y: number, gh: number, flip = false) => {
  const [W, H] = dimOf(id),
    k = gh / RULER;
  return `translate(${x} ${y}) scale(${flip ? -k : k} ${k}) translate(${-W / 2} ${-H})`;
};
/** where a pixel (px, py) of a pose lands on screen for Tara with feet at x, y */
export const hand = (id: Pose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const [W, H] = dimOf(id),
    k = gh / RULER;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
const SideFace: React.FC<{t: number; mood: Mood; seed: number; shut: number}> = ({t, mood, seed, shut}) => {
  const ha = mood === 'happy' || mood === 'laugh' || mood === 'happy2',
    sh = mood === 'shock',
    wo = mood === 'worry';
  return (
    <g>
      <ellipse cx={14} cy={34} rx={14} ry={8} fill="#f0584a" opacity={0.35} />
      <Eye
        x={0}
        y={0}
        r={sh ? 17 : 14.5}
        ry={sh ? 20 : 17}
        lx={0.55}
        ly={0.75}
        lid={0.32}
        p={0.6}
        skin={SKIN}
        closed={mood === 'laugh' ? 1 : Math.max(shut, blink(t, seed))}
        happy={mood === 'laugh'}
        brow={[sh ? 0.7 : 0.5, wo ? 14 : mood === 'sly' ? -10 : 6, 2]}
        bc={BROW}
        line="#1c1c33"
      />
      {sh ? (
        <ellipse cx={26} cy={64} rx={7} ry={9} fill="#6b2230" />
      ) : (
        <path d={ha ? 'M12 58q12 10 24 -2' : wo ? 'M12 64q10 -6 22 0' : 'M12 60q11 6 22 -1'} stroke="#7c2f33" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
/** Tara: x, y = between the feet (bottom of the picture); gh = her standing height on screen */
export const Tara: React.FC<{t: number; pose: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; seed?: number; shut?: number; sq?: number}> = ({
  t,
  pose,
  x,
  y,
  gh,
  mood = 'calm',
  lx = 0,
  ly = 0,
  a = 0,
  flip,
  o = 1,
  seed = 0.4,
  shut = 0,
  sq = 0,
}) => {
  if (o <= 0) return null;
  const [W, H] = dimOf(pose),
    k = gh / RULER,
    F = FACE[pose],
    br = 1 + sn(t, 2.9, seed) * 0.006;
  return (
    <g opacity={cl(o)}>
      <ellipse cx={x} cy={y - 4} rx={W * k * (pose === 'tired' || pose === 'tie' ? 0.46 : 0.36)} ry={gh * 0.03} fill="#5a3a5a" opacity={0.22} />
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.3)} ${k * br * (1 - sq * 0.3)}) translate(${-W / 2} ${-H})`}>
        <Pic id={pose} x={0} y={0} w={W} />
        <g transform={`translate(${F.f[0]} ${F.f[1]}) rotate(${F.tilt || 0}) scale(${F.size || 1})`}>
          {F.side ? (
            <SideFace t={t} mood={mood} seed={seed} shut={shut} />
          ) : (
            <KFace t={t} cx={0} cy={0} g={F.f[2] / (F.size || 1)} mood={mood} lx={lx} ly={ly} skin={SKIN} bc={BROW} mc="#7c2f33" shut={shut} seed={seed} />
          )}
        </g>
      </g>
    </g>
  );
};

/* ---------- Red: a vain, glossy wave of scarlet ---------- */
export type RedMood = 'vain' | 'happy' | 'hungry' | 'shock' | 'strain' | 'cross' | 'bow' | 'sad';
const blobPath = (t: number, r: number, sy: number, flat: number, seed: number, n = 28) => {
  const pts: P[] = [];
  for (let i = 0; i < n; i++) {
    const g = (i / n) * Math.PI * 2;
    let rr = r * (1 + 0.05 * Math.sin(3 * g + t * 3.1 + seed) + 0.035 * Math.sin(5 * g - t * 4.3 + seed * 2));
    let X = Math.cos(g) * rr * (1 + flat * 0.25),
      Y = Math.sin(g) * rr * sy;
    if (Y > 0) Y = Y * (1 - flat * 0.55);
    pts.push([X, Y]);
  }
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n],
      p1 = pts[i],
      p2 = pts[(i + 1) % n],
      p3 = pts[(i + 2) % n];
    if (i === 0) d += `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6],
      c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + 'Z';
};
/** an arm of liquid from the body to (ex, ey), with a round blob hand */
const Tendril: React.FC<{x0: number; y0: number; ex: number; ey: number; w: number; fill: string; t: number; seed: number}> = ({x0, y0, ex, ey, w, fill, t, seed}) => {
  const mx = (x0 + ex) / 2 + sn(t, 1.3, seed) * w * 0.6,
    my = (y0 + ey) / 2 - w * 0.8;
  return (
    <g>
      <path d={`M${x0} ${y0}Q${mx} ${my} ${ex} ${ey}`} stroke={INK} strokeWidth={w + 8} fill="none" strokeLinecap="round" />
      <path d={`M${x0} ${y0}Q${mx} ${my} ${ex} ${ey}`} stroke={fill} strokeWidth={w} fill="none" strokeLinecap="round" />
      <circle cx={ex} cy={ey} r={w * 0.75} fill={fill} stroke={INK} strokeWidth={4} />
      <circle cx={ex - w * 0.22} cy={ey - w * 0.25} r={w * 0.2} fill="#fff" opacity={0.5} />
    </g>
  );
};
export const Red: React.FC<{
  t: number;
  x: number;
  y: number;
  r?: number;
  mood?: RedMood;
  sy?: number;
  flat?: number;
  lean?: number;
  lx?: number;
  ly?: number;
  purple?: number;
  crown?: number;
  arms?: [number, number][];
  napkin?: number;
  seed?: number;
  flip?: boolean;
  o?: number;
  shadow?: boolean;
}> = ({t, x, y, r = 140, mood = 'vain', sy = 1, flat = 0, lean = 0, lx = 0, ly = 0, purple = 0, crown = 1, arms = [], napkin = 0, seed = 0, flip, o = 1, shadow = true}) => {
  if (o <= 0 || r <= 1) return null;
  const breathe = 1 + sn(t, 1.7, seed) * 0.03,
    body = blobPath(t, r, sy * breathe, flat, seed),
    fill = purple > 0.5 ? 'url(#pPurple)' : 'url(#pRed)',
    armFill = purple > 0.5 ? '#b02a9c' : '#f0223a';
  const e = r * 0.2,
    ey = -r * 0.12 * sy,
    sh = mood === 'shock',
    st = mood === 'strain',
    va = mood === 'vain',
    hu = mood === 'hungry',
    cr = mood === 'cross',
    sa = mood === 'sad',
    hap = mood === 'happy' || mood === 'bow';
  const cl0 = st || hap ? 1 : blink(t, seed + 0.3);
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${lean}) scale(${flip ? -1 : 1} 1)`}>
      {shadow && <ellipse cx={0} cy={r * sy * (1 - flat * 0.55) + 6} rx={r * 1.05} ry={r * 0.14} fill="#7a1020" opacity={0.25} />}
      {arms.map(([ax, ay], i) => (
        <Tendril key={i} t={t} seed={i + seed} x0={(ax > 0 ? 1 : -1) * r * 0.7} y0={r * 0.15} ex={ax} ey={ay} w={r * 0.2} fill={armFill} />
      ))}
      {/* the crown-like splash on top */}
      {crown > 0 && (
        <g transform={`translate(0 ${-r * sy * 0.88}) scale(${crown})`}>
          {[-1, 0, 1].map((k) => {
            const hh = r * (k === 0 ? 0.62 : 0.46) * (1 + sn(t, 0.9, k * 0.3 + seed) * 0.08),
              bx = k * r * 0.36;
            return (
              <g key={k} transform={`translate(${bx} 0) rotate(${k * 22 + sn(t, 1.1, k) * 4})`}>
                <path d={`M${-r * 0.16} ${r * 0.1}Q${-r * 0.06} ${-hh * 0.5} 0 ${-hh}Q${r * 0.06} ${-hh * 0.5} ${r * 0.16} ${r * 0.1}Z`} fill={armFill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                <circle cx={0} cy={-hh - r * 0.12 - Math.abs(sn(t, 0.9, k * 0.3 + seed)) * r * 0.06} r={r * 0.07} fill={armFill} stroke={INK} strokeWidth={4} />
              </g>
            );
          })}
        </g>
      )}
      <path d={body} fill={fill} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {purple > 0 && purple < 1 && <path d={body} fill="url(#pPurple)" opacity={purple} />}
      {/* gloss */}
      <path d={`M${-r * 0.62} ${-r * 0.25 * sy}Q${-r * 0.55} ${-r * 0.7 * sy} ${-r * 0.12} ${-r * 0.78 * sy}`} stroke="#fff" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" opacity={0.75} />
      <circle cx={-r * 0.66} cy={-r * 0.02 * sy} r={r * 0.045} fill="#fff" opacity={0.7} />
      <path d={`M${r * 0.3} ${r * 0.72 * sy * (1 - flat * 0.55)}Q${r * 0.7} ${r * 0.55 * sy} ${r * 0.82} ${r * 0.18 * sy}`} stroke="#ff9a8a" strokeWidth={r * 0.05} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* face */}
      <g transform={`translate(${r * 0.05} ${ey})`}>
        {[-1, 1].map((d) => (
          <Eye
            key={d}
            x={d * r * 0.3}
            y={0}
            r={e * (sh ? 1.2 : 1)}
            ry={e * (sh ? 1.45 : 1.2)}
            lx={lx}
            ly={ly}
            lid={va ? (d < 0 ? 0.42 : 0.2) : cr ? 0.35 : sa ? 0.3 : 0}
            la={cr ? d * -14 : sa ? d * 14 : 0}
            p={sh ? 0.36 : 0.55}
            skin={purple > 0.5 ? '#b02a9c' : '#e8142c'}
            closed={st ? 1 : hap ? 1 : cl0}
            happy={hap}
            w="#fffaf2"
            pc="#2a0610"
            line={INK}
            brow={
              va
                ? d < 0
                  ? [0.6, 6, 0]
                  : [1.25, -14, 0]
                : cr || st
                  ? [0.4, d * -22, 0]
                  : sh
                    ? [0.9, d * 6, 0]
                    : sa
                      ? [0.5, d * 18, 0]
                      : [0.6, d * 4, 0]
            }
            bc={INK}
          />
        ))}
        {sh ? (
          <ellipse cx={0} cy={r * 0.42} rx={r * 0.12} ry={r * 0.17} fill="#3a0612" stroke={INK} strokeWidth={4} />
        ) : hu ? (
          <g>
            <Laugh x={0} y={r * 0.26} w={r * 0.62} h={r * 0.4} />
            <path d={`M${r * 0.06} ${r * 0.52}q${r * 0.08} ${r * 0.2 + sn(t, 0.6) * r * 0.04} ${r * 0.2} ${r * 0.02}`} fill="#ff7b8e" stroke={INK} strokeWidth={4} />
          </g>
        ) : st ? (
          <g>
            <rect x={-r * 0.3} y={r * 0.24} width={r * 0.6} height={r * 0.2} rx={r * 0.06} fill="#fff6ea" stroke={INK} strokeWidth={5} />
            <path d={`M${-r * 0.1} ${r * 0.24}v${r * 0.2}M${r * 0.1} ${r * 0.24}v${r * 0.2}M${-r * 0.3} ${r * 0.34}h${r * 0.6}`} stroke={INK} strokeWidth={3} />
          </g>
        ) : mood === 'happy' || mood === 'bow' ? (
          <Laugh x={0} y={r * 0.24} w={r * 0.52} h={r * 0.32} />
        ) : cr || sa ? (
          <path d={`M${-r * 0.2} ${r * 0.44}Q0 ${r * 0.28} ${r * 0.2} ${r * 0.44}`} stroke={INK} strokeWidth={r * 0.055} fill="none" strokeLinecap="round" />
        ) : (
          <path d={`M${-r * 0.22} ${r * 0.32}Q${r * 0.05} ${r * 0.5} ${r * 0.3} ${r * 0.24}`} stroke={INK} strokeWidth={r * 0.055} fill="none" strokeLinecap="round" />
        )}
        {st && [0, 1, 2].map((i) => {
          const p = (t * 1.4 + i * 0.33) % 1;
          return <ellipse key={i} cx={r * (0.6 + i * 0.1)} cy={-r * 0.3 + p * r * 0.6} rx={r * 0.04} ry={r * 0.06} fill="#cfefff" opacity={1 - p} />;
        })}
      </g>
      {/* a napkin tucked in, like a guest at dinner */}
      {napkin > 0 && (
        <g transform={`translate(${r * 0.05} ${r * 0.66 * sy}) scale(${napkin})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d={`M${-r * 0.5} 0Q0 ${r * 0.08} ${r * 0.5} 0L${r * 0.3} ${r * 0.42}Q0 ${r * 0.5} ${-r * 0.3} ${r * 0.42}Z`} fill="#fffaf0" />
          <path d={`M${-r * 0.5} 0Q0 ${r * 0.08} ${r * 0.5} 0`} stroke="#ffb21a" strokeWidth={8} fill="none" />
          <circle cx={-r * 0.16} cy={-r * 0.02} r={r * 0.07} fill="#ffe3a0" />
          <circle cx={r * 0.16} cy={-r * 0.02} r={r * 0.07} fill="#ffe3a0" />
        </g>
      )}
    </g>
  );
};
/** a stream of Red pouring along a path of points, wobbling, glossy */
export const Stream: React.FC<{t: number; pts: P[]; w: number; grow?: number}> = ({t, pts, w, grow = 1}) => {
  if (grow <= 0) return null;
  const n = pts.length,
    m = Math.max(2, Math.ceil(n * cl(grow))),
    q = pts.slice(0, m);
  const d = q.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${(p[1] + sn(t, 0.8, i * 0.13) * w * 0.06).toFixed(1)}`).join('');
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={d} stroke={INK} strokeWidth={w + 10} />
      <path d={d} stroke="#d10a22" strokeWidth={w} />
      <path d={d} stroke="#ff3446" strokeWidth={w * 0.55} transform={`translate(0 ${-w * 0.12})`} />
      <path d={d} stroke="#fff" strokeWidth={w * 0.08} strokeDasharray={`${w * 0.9} ${w * 1.6}`} strokeDashoffset={-t * 300} opacity={0.6} transform={`translate(0 ${-w * 0.26})`} />
    </g>
  );
};

/* ---------- the dupatta: the same 300 dots before, during and after ---------- */
export const COLS = 25,
  ROWS = 12;
/** the 300 dots as (u, v) between 0 and 1 across the cloth */
export const DOTS: P[] = [...Array(COLS * ROWS)].map((_, i) => {
  const r = Math.floor(i / COLS),
    c = i % COLS;
  return [(c + 0.75 + (r % 2) * 0.5) / (COLS + 1), (r + 0.8) / (ROWS + 0.6)];
});
/** what one dot is doing: 0 nothing, 1 a pencil mark, 1.5 a ghost star, 2 a knot, 3 an open star. p = how far in. c = the colour of the knot */
export type DotState = {k: number; p?: number; c?: string; tw?: number};
export const StarDot: React.FC<{x: number; y: number; s: number; c?: string; tw?: number; ghost?: boolean}> = ({x, y, s, c = '#ffffff', tw = 0, ghost}) => {
  const k = s * (1 + tw * 0.4);
  const d = `M0 ${-k}Q${k * 0.2} ${-k * 0.2} ${k} 0Q${k * 0.2} ${k * 0.2} 0 ${k}Q${-k * 0.2} ${k * 0.2} ${-k} 0Q${-k * 0.2} ${-k * 0.2} 0 ${-k}Z`;
  return ghost ? (
    <path transform={`translate(${x} ${y})`} d={d} fill="none" stroke="#5f7fc8" strokeWidth={Math.max(1.5, s * 0.16)} strokeDasharray={`${s * 0.34} ${s * 0.2}`} opacity={0.8} />
  ) : (
    <g transform={`translate(${x} ${y}) rotate(${tw * 45})`}>
      <circle r={k * 0.62} fill={c} opacity={0.55} />
      <path d={d} fill={c} />
      <circle r={k * 0.16} fill={c === '#ffffff' ? '#f3c6cc' : '#e88a1a'} opacity={0.8} />
    </g>
  );
};
/** a tied knot seen from above the cloth: a little white spike bound with thread */
export const KnotDot: React.FC<{x: number; y: number; s: number; c?: string; p?: number; a?: number}> = ({x, y, s, c = '#ffffff', p = 1, a = 0}) => {
  const h = s * 2.1 * p;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <ellipse cx={s * 0.5} cy={s * 0.25} rx={s * 0.9} ry={s * 0.4} fill="#4a0a14" opacity={0.3} />
      <path d={`M${-s * 0.55} 0Q${-s * 0.3} ${-h * 0.6} 0 ${-h}Q${s * 0.3} ${-h * 0.6} ${s * 0.55} 0Z`} fill={c} stroke={INK} strokeWidth={Math.max(1, s * 0.12)} strokeLinejoin="round" />
      {p > 0.5 && [0.25, 0.45].map((q) => <path key={q} d={`M${-s * 0.42 * (1 - q * 0.6)} ${-h * q}q${s * 0.42} ${s * 0.2} ${s * 0.84 * (1 - q * 0.6)} 0`} stroke="#fff" strokeWidth={Math.max(1, s * 0.14)} fill="none" />)}
      {p > 0.5 && [0.25, 0.45].map((q) => <path key={q + 1} d={`M${-s * 0.42 * (1 - q * 0.6)} ${-h * q}q${s * 0.42} ${s * 0.2} ${s * 0.84 * (1 - q * 0.6)} 0`} stroke="#b9b0c8" strokeWidth={Math.max(0.6, s * 0.05)} fill="none" transform={`translate(0 ${s * 0.1})`} />)}
    </g>
  );
};
/**
 * The dupatta, flat, seen from the front. x, y = its centre; w, h = its size.
 * col = the colour of the cloth (white where dye has not reached); sweep = how far a new colour `next` has run in from the left (0 to 1).
 */
export const Dupatta: React.FC<{
  t: number;
  x: number;
  y: number;
  w: number;
  h: number;
  col?: string;
  next?: string;
  sweep?: number;
  dot?: (i: number, u: number, v: number) => DotState;
  wave?: number;
  a?: number;
  ds?: number;
  border?: boolean;
  id: string;
  bristle?: number;
  face?: Mood | null;
  sk?: number;
}> = ({t, x, y, w, h, col = '#ffffff', next, sweep = 0, dot, wave = 1, a = 0, ds = 1, border = true, id, bristle = 0, face = null, sk = 0}) => {
  const W = (u: number) => sn(t, 2.6, u * 1.3) * h * 0.05 * wave + Math.sin(u * 9 + t * 2.2) * h * 0.012 * wave;
  const N = 24,
    top: string[] = [],
    bot: string[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N,
      X = -w / 2 + u * w + sk * (W(u) * 0.3);
    top.push(`${i ? 'L' : 'M'}${X.toFixed(1)} ${(-h / 2 + W(u)).toFixed(1)}`);
    bot.unshift(`L${X.toFixed(1)} ${(h / 2 + W(u) * 1.15).toFixed(1)}`);
  }
  const shape = top.join('') + bot.join('') + 'Z';
  const s = Math.min(w / COLS, h / ROWS) * 0.3 * ds;
  const fringe = border ? [...Array(30)].map((_, i) => i / 29) : [];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <defs>
        <clipPath id={'dc' + id}>
          <path d={shape} />
        </clipPath>
        <linearGradient id={'ds' + id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#3a0a30" stopOpacity=".18" />
        </linearGradient>
      </defs>
      <path d={shape} fill="#5a1030" opacity={0.18} transform={`translate(${h * 0.04} ${h * 0.07})`} />
      <path d={shape} fill={col} />
      <g clipPath={`url(#dc${id})`}>
        {next && sweep > 0 && (
          <g>
            <rect x={-w / 2 - 40} y={-h} width={(w + 80) * sweep} height={h * 2} fill={next} />
            {[...Array(8)].map((_, i) => (
              <circle key={i} cx={-w / 2 - 40 + (w + 80) * sweep} cy={-h / 2 + (i + 0.5) * (h / 8)} r={h * 0.09 * (0.7 + 0.5 * Math.abs(sn(t, 0.7, i * 0.2)))} fill={next} />
            ))}
          </g>
        )}
        {/* soft folds */}
        {[0.18, 0.42, 0.66, 0.86].map((u, i) => (
          <path key={i} d={`M${-w / 2 + u * w} ${-h / 2 - 20}q${w * 0.02} ${h * 0.5} 0 ${h + 40}`} stroke="#000" strokeOpacity={0.025} strokeWidth={w * 0.03} fill="none" />
        ))}
        {border && (
          <g>
            <rect x={-w / 2 - 20} y={-h / 2 - 40} width={w + 40} height={h * 0.045 + 40} fill="#f2a516" opacity={0.95} transform={`translate(0 ${W(0.5)})`} />
            <rect x={-w / 2 - 20} y={h / 2 - h * 0.045} width={w + 40} height={h * 0.045 + 60} fill="#f2a516" opacity={0.95} transform={`translate(0 ${W(0.5) * 1.15})`} />
          </g>
        )}
        <rect x={-w / 2 - 20} y={-h} width={w + 40} height={h * 2} fill={`url(#ds${id})`} />
      </g>
      {dot &&
        DOTS.map(([u, v], i) => {
          const S = dot(i, u, v);
          if (!S || S.k <= 0) return null;
          const X = -w / 2 + u * w,
            Y = -h / 2 + v * h * 0.86 + h * 0.07 + W(u) * mix(1, 1.15, v);
          if (S.k === 1) return <circle key={i} cx={X} cy={Y} r={s * 0.35 * (S.p ?? 1)} fill="#4a5fa0" opacity={0.7} />;
          if (S.k === 1.5) return <StarDot key={i} x={X} y={Y} s={s * 1.1} ghost />;
          if (S.k === 2) return <KnotDot key={i} x={X} y={Y} s={s * (1 + bristle * 0.3)} c={S.c} p={S.p ?? 1} a={bristle * sn(t, 0.25, i * 0.37) * 14} />;
          return <StarDot key={i} x={X} y={Y} s={s * (S.p ?? 1)} c={S.c} tw={S.tw} />;
        })}
      {fringe.map((u, i) => (
        <g key={i}>
          <path d={`M${-w / 2 + u * w} ${h / 2 + W(u) * 1.15}l${sn(t, 1.4, u) * 4} ${h * 0.06}`} stroke="#f2a516" strokeWidth={Math.max(2, w * 0.004)} strokeLinecap="round" />
          <path d={`M${-w / 2 + u * w} ${-h / 2 + W(u)}l${sn(t, 1.4, u) * 4} ${-h * 0.05}`} stroke="#f2a516" strokeWidth={Math.max(2, w * 0.004)} strokeLinecap="round" />
        </g>
      ))}
      {face && (
        <g transform={`translate(0 ${-h * 0.02})`}>
          <ellipse cx={0} cy={0} rx={h * 0.32} ry={h * 0.22} fill={col} opacity={0.0} />
          {[-1, 1].map((d) => (
            <Eye key={d} x={d * h * 0.13} y={0} r={h * 0.07} ry={h * 0.085} lx={0} ly={0.2} skin={col} p={0.5} closed={blink(t, 2)} brow={[0.5, d * (face === 'sour' ? 24 : face === 'worry' ? -16 : 0), 0]} bc={NAVY} line={NAVY} w="#fffdf6" pc={NAVY} />
          ))}
          <path d={face === 'sour' ? `M${-h * 0.07} ${h * 0.14}q${h * 0.07} ${-h * 0.05} ${h * 0.14} 0` : `M${-h * 0.07} ${h * 0.12}q${h * 0.07} ${h * 0.05} ${h * 0.14} 0`} stroke={NAVY} strokeWidth={h * 0.02} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/* ---------- the knot, close up: tiny, stubborn, silent ---------- */
export const Knot: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'firm' | 'proud' | 'calm' | 'no' | 'wink' | 'sleep'; tip?: string; wind?: number; squeeze?: number; seed?: number; face?: number}> = ({
  t,
  x,
  y,
  s = 1,
  mood = 'firm',
  tip = '#ffffff',
  wind = 1,
  squeeze = 0,
  seed = 0,
  face = 1,
}) => {
  const h = 260,
    bw = 120 * (1 - squeeze * 0.15);
  const turns = Math.round(7 * cl(wind));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={20} cy={8} rx={170} ry={34} fill="#3a0a30" opacity={0.18} />
      {/* the cloth gathered into a spike, the bulb on top keeps the old colour */}
      <path d={`M-170 10Q-80 -10 -46 -120Q-40 -150 -60 -${h * 0.78}Q-${bw} -${h + 30} 0 -${h + 60}Q${bw} -${h + 30} 60 -${h * 0.78}Q40 -150 46 -120Q80 -10 170 10Z`} fill="url(#pKnot)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M-60 -${h * 0.78}Q-${bw} -${h + 30} 0 -${h + 60}Q${bw} -${h + 30} 60 -${h * 0.78}Z`} fill={tip} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M-20 -${h + 30}Q-70 -${h + 10} -66 -${h * 0.86}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
      {/* white thread wound round the neck */}
      {[...Array(turns)].map((_, i) => {
        const yy = -120 - i * 17;
        return (
          <g key={i}>
            <path d={`M-52 ${yy}Q0 ${yy + 16} 52 ${yy - 6}`} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />
            <path d={`M-52 ${yy}Q0 ${yy + 16} 52 ${yy - 6}`} stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      {face > 0 && (
        <g transform={`translate(0 -${h * 0.97}) scale(${face})`}>
          {mood === 'sleep' ? (
            [-1, 1].map((d) => <path key={d} d={`M${d * 26 - 11} 0q11 8 22 0`} stroke={NAVY} strokeWidth={5} fill="none" strokeLinecap="round" />)
          ) : (
            [-1, 1].map((d) => (
              <Eye
                key={d}
                x={d * 26}
                y={0}
                r={12}
                ry={14}
                lx={mood === 'wink' ? 0.3 : 0}
                ly={0}
                skin={tip}
                p={0.6}
                lid={mood === 'firm' || mood === 'no' ? 0.3 : 0}
                closed={mood === 'wink' && d > 0 ? 1 : mood === 'proud' ? 1 : blink(t, seed)}
                happy={mood === 'proud' || (mood === 'wink' && d > 0)}
                brow={[0.55, mood === 'firm' || mood === 'no' ? d * -24 : d * 6, 0]}
                bc={NAVY}
                line={NAVY}
                w="#ffffff"
                pc={NAVY}
              />
            ))
          )}
          {mood === 'no' ? (
            <path d="M-14 34h28" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
          ) : mood === 'firm' ? (
            <path d="M-12 34q12 -5 24 0" stroke={NAVY} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <path d="M-14 30q14 12 28 0" stroke={NAVY} strokeWidth={5} fill="none" strokeLinecap="round" />
          )}
        </g>
      )}
    </g>
  );
};

/* ---------- small props ---------- */
export const Seed: React.FC<{t: number; x: number; y: number; r?: number; sleep?: boolean; spin?: number}> = ({t, x, y, r = 30, sleep, spin = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${spin})`}>
    <ellipse cx={r * 0.2} cy={r * 0.9} rx={r} ry={r * 0.25} fill="#5a3a0a" opacity={0.25} />
    <circle r={r} fill="url(#pSeed)" stroke={INK} strokeWidth={Math.max(2, r * 0.1)} />
    <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.25} ry={r * 0.16} fill="#fff" opacity={0.7} transform="rotate(-30)" />
    {sleep && (
      <g>
        {[-1, 1].map((d) => <path key={d} d={`M${d * r * 0.32 - r * 0.14} ${r * 0.05}q${r * 0.14} ${r * 0.1} ${r * 0.28} 0`} stroke={INK} strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />)}
        <circle cx={0} cy={r * 0.42} r={r * 0.08} fill={INK} />
      </g>
    )}
  </g>
);
export const Zzz: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.5 + i / 3) % 1;
      return (
        <text key={i} x={x + p * 60 * s + sn(t, 1.5, i) * 6} y={y - p * 110 * s} fontFamily={fontFamily} fontWeight={800} fontSize={(26 + p * 26) * s} fill="#fff" stroke={NAVY} strokeWidth={5 * s} paintOrder="stroke" opacity={Math.sin(p * Math.PI)}>
          z
        </text>
      );
    })}
  </g>
);
/** a copper pot of dye seen from the side; liquid = colour of what is inside, lvl 0 to 1 */
export const Pot: React.FC<{t: number; x: number; y: number; s?: number; liquid?: string; steam?: number; bubble?: number}> = ({t, x, y, s = 1, liquid = RED, steam = 0, bubble = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={300} ry={40} fill="#4a1a10" opacity={0.25} />
    <path d="M-240 -330Q-330 -200 -250 -60Q-200 0 0 4Q200 0 250 -60Q330 -200 240 -330Z" fill="url(#pCopper)" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-200 -300Q-260 -190 -200 -80" stroke="#ffe0bc" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6} />
    <ellipse cx={0} cy={-334} rx={258} ry={52} fill="#8a3a18" stroke={INK} strokeWidth={7} />
    <ellipse cx={0} cy={-328} rx={232} ry={40} fill={liquid} />
    <ellipse cx={-60} cy={-336} rx={120} ry={12} fill="#fff" opacity={0.25} />
    {bubble > 0 &&
      [...Array(7)].map((_, i) => {
        const p = (t * (0.9 + rnd(i) * 0.5) + rnd(i * 3)) % 1;
        return <circle key={i} cx={-180 + rnd(i * 5) * 360} cy={-330 + rnd(i * 7) * 16} r={(6 + 14 * rnd(i * 9)) * Math.sin(p * Math.PI) * bubble} fill={mixc(liquid, '#ffffff', 0.25)} stroke={INK} strokeWidth={2} />;
      })}
    <path d="M-262 -340q-40 10 -30 50M262 -340q40 10 30 50" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M-262 -340q-40 10 -30 50M262 -340q40 10 30 50" stroke="#e08a4a" strokeWidth={12} fill="none" strokeLinecap="round" />
    {steam > 0 &&
      [0, 1, 2, 3].map((i) => {
        const p = (t * 0.45 + i / 4) % 1;
        return <path key={i} d={`M${-120 + i * 80} ${-380 - p * 260}q${30 + sn(t, 2, i) * 20} -40 0 -80q-30 -40 0 -80`} stroke="#fff" strokeWidth={18 * (1 - p)} fill="none" strokeLinecap="round" opacity={steam * 0.6 * Math.sin(p * Math.PI)} />;
      })}
  </g>
);
/** a glass jar with a coloured powder, or empty */
export const Jar: React.FC<{x: number; y: number; s?: number; c?: string | null; lid?: number; cob?: boolean}> = ({x, y, s = 1, c, lid = 0, cob}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={70} ry={12} fill="#5a3a3a" opacity={0.25} />
    {c && <path d="M-58 -6Q-60 -70 -58 -100H58Q60 -70 58 -6Q0 4 -58 -6Z" fill={c} />}
    {c && <ellipse cx={0} cy={-100} rx={58} ry={10} fill={mixc(c, '#ffffff', 0.3)} />}
    <path d="M-62 -2Q-70 -80 -60 -150Q-50 -166 -40 -170H40Q50 -166 60 -150Q70 -80 62 -2Q0 8 -62 -2Z" fill="url(#pGlass)" stroke={INK} strokeWidth={5} />
    <path d="M-44 -140Q-52 -80 -46 -20" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
    {cob && <path d="M-50 -150L-10 -110M-50 -120Q-30 -125 -25 -145M-50 -135Q-36 -132 -38 -150" stroke="#9aa6b8" strokeWidth={2} fill="none" />}
    <g transform={`translate(0 ${-178 - lid * 120}) rotate(${lid * -30})`} opacity={lid < 0 ? 0 : 1}>
      <rect x={-48} y={-14} width={96} height={26} rx={8} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
    </g>
  </g>
);
/** a small paper umbrella that guards one dot */
export const Umbrella: React.FC<{t: number; x: number; y: number; s?: number; open?: number; a?: number}> = ({t, x, y, s = 1, open = 1, a = 0}) => {
  const w = 40 + 200 * open;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <path d={`M0 -20V-300`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d={`M0 -20V-300`} stroke="#c98a4a" strokeWidth={7} strokeLinecap="round" />
      <path d="M0 -20q0 30 -26 26" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={`M${-w} -280Q${-w * 0.9} ${-280 - 120 * open - 20} 0 ${-420 - 10 * open}Q${w * 0.9} ${-280 - 120 * open - 20} ${w} -280Q${w * 0.75} -300 ${w * 0.5} -280Q${w * 0.25} -300 0 -280Q${-w * 0.25} -300 ${-w * 0.5} -280Q${-w * 0.75} -300 ${-w} -280Z`} fill="#22a3b8" stroke={INK} strokeWidth={7} />
      {[-0.5, 0, 0.5].map((k) => (
        <path key={k} d={`M${k * w} -282Q${k * w * 0.5} -360 0 -420`} stroke="#ffd34d" strokeWidth={6} fill="none" />
      ))}
      <path d={`M${-w * 0.7} -320Q${-w * 0.55} -380 ${-w * 0.2} -405`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />
      <circle cx={0} cy={-428} r={10} fill="#ffd34d" stroke={INK} strokeWidth={4} />
    </g>
  );
};
/** a spool of thread */
export const Spool: React.FC<{x: number; y: number; s?: number; c?: string; a?: number}> = ({x, y, s = 1, c = '#ffffff', a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={70} rx={80} ry={14} fill="#3a1a3a" opacity={0.2} />
    <rect x={-70} y={52} width={140} height={22} rx={8} fill="url(#pWood)" stroke={INK} strokeWidth={5} />
    <rect x={-70} y={-74} width={140} height={22} rx={8} fill="url(#pWood)" stroke={INK} strokeWidth={5} />
    <rect x={-52} y={-52} width={104} height={104} fill={c} stroke={INK} strokeWidth={5} />
    {[...Array(9)].map((_, i) => (
      <path key={i} d={`M-52 ${-44 + i * 11}L52 ${-40 + i * 11}`} stroke={mixc(c, '#8a7a9a', 0.35)} strokeWidth={2} />
    ))}
    <rect x={-40} y={-50} width={14} height={100} fill="#fff" opacity={0.45} />
  </g>
);
/** a pair of slippers left at the door */
export const Slippers: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = '#e0457a', o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 26} 0) rotate(${d * 6})`}>
        <ellipse cx={0} cy={4} rx={24} ry={8} fill="#3a1a2a" opacity={0.25} />
        <path d="M-18 0Q-22 -50 -10 -70Q0 -78 10 -70Q22 -50 18 0Q0 8 -18 0Z" fill="#c27a3a" stroke={INK} strokeWidth={4} />
        <path d="M-17 -38Q0 -24 17 -38L14 -50Q0 -40 -14 -50Z" fill={c} stroke={INK} strokeWidth={3.5} />
      </g>
    ))}
  </g>
);
/** a salt crystal that clicks shut like a tiny lock */
export const Crystal: React.FC<{t: number; x: number; y: number; s?: number; lock?: number; seed?: number}> = ({t, x, y, s = 1, lock = 0, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.2, seed) * 6})`} strokeLinejoin="round">
    <path d="M-30 -10L0 -26L30 -10L30 24L0 40L-30 24Z" fill="#f4fbff" stroke={NAVY} strokeWidth={4} />
    <path d="M-30 -10L0 6L30 -10M0 6V40" stroke="#b9d6ec" strokeWidth={3} fill="none" />
    <path d="M-22 -8L0 -20" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    <g transform={`translate(0 -32)`}>
      <path d={`M-14 4V${-10 + lock * 6}A14 14 0 0 1 ${14} ${-10 + lock * 6}V${4 - (1 - lock) * 10}`} stroke={NAVY} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={`M-14 4V${-10 + lock * 6}A14 14 0 0 1 ${14} ${-10 + lock * 6}V${4 - (1 - lock) * 10}`} stroke="#ffd34d" strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  </g>
);
/** a white card with navy words: the only big lettering in the film */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 64, c = '#fffaf0', fg = NAVY, r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.25, b, ei)),
    w = [...children].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.96 : /[A-Z0-9]/.test(ch) ? 0.74 : /[iIl.,:!' ]/.test(ch) ? 0.34 : 0.64), 0) * s + s * 1.2,
    hh = s * 1.6;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${p})`}>
      <rect x={-w / 2 + 8} y={-hh / 2 + 10} width={w} height={hh} rx={hh * 0.3} fill="#3a0a30" opacity={0.2} />
      <rect x={-w / 2} y={-hh / 2} width={w} height={hh} rx={hh * 0.3} fill={c} stroke={NAVY} strokeWidth={6} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};
/** a red tint laid over a painted place, where a mask lets it */
export const Tint: React.FC<{id: string; c: string; o: number; children: any}> = ({id, c, o, children}) =>
  o <= 0 ? null : (
    <g>
      <defs>
        <mask id={'tm' + id} maskUnits="userSpaceOnUse" x={-200} y={-200} width={2320} height={1480}>
          {children}
        </mask>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill={c} opacity={o} mask={`url(#tm${id})`} style={{mixBlendMode: 'multiply'}} />
    </g>
  );
/** a round sunburst flash, pale, for impacts in a bright film */
export const Flash: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string}> = ({t, a, x, y, r = 300, c = '#fff6d8'}) => {
  const p = (t - a) / 0.5;
  if (p < 0 || p > 1) return null;
  return (
    <g opacity={1 - p}>
      <circle cx={x} cy={y} r={r * eo(p)} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 4} />
      {[...Array(10)].map((_, i) => {
        const g = (i / 10) * Math.PI * 2;
        return <path key={i} d={`M${x + Math.cos(g) * r * 0.5 * eo(p)} ${y + Math.sin(g) * r * 0.5 * eo(p)}L${x + Math.cos(g) * r * 1.1 * eo(p)} ${y + Math.sin(g) * r * 1.1 * eo(p)}`} stroke={c} strokeWidth={10 * (1 - p) + 2} strokeLinecap="round" />;
      })}
    </g>
  );
};
export {Glow, mix, eio, eo};
