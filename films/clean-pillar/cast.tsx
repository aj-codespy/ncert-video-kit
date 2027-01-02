// The cast and props of "Why Has This Iron Pillar Not Rusted Away?". Neel and Mrs Kapoor are painted (pictures.json);
// the gate, the pillar, the troublemakers (oxygen and water), the teacup and every other prop are drawn here so that they can act.
import React from 'react';
import {ASIA, Eye, Face, Glow, INDIA, KFace, LANKA, PIECES, Pic, Spark, Txt, back, blink, cl, eo, fontFamily, hOf, mix, mixc, pr, rnd, sn, type Mood, type P} from '@kit';

export const INK = '#2b1a12'; // the warm dark outline of the paintings
export const NAVY = '#14264a';
export const GOLD = '#f2c14e';
export const RUST = '#c8622a';
export const SAPPHIRE = '#2f5fc4';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ---------------- people ---------------- */
/** Neel's poses came with painted brows and mouth but no eyes: only the eyes are drawn, under the painted brows (never a second mouth or brow).
 *  eyes = [left x, left y, right x, right y, radius, ry/r] in the pose's own pixels. Mrs Kapoor's are blank behind her glasses: eyes and mouth are drawn. */
const POSE = {
  neel_explain: {eyes: [301, 152, 359, 150, 11.5, 1.2]},
  neel_shrug: {eyes: [401, 163, 469, 154, 12, 1.15]},
  neel_sit: {eyes: [239, 163, 328, 160, 13.5, 1.2]},
  kapoor_point: {face: [565, 143, 33], tilt: 0, size: 0.85},
  kapoor_cross: {face: [186, 162, 46], tilt: -10, size: 1.0},
  kapoor_cup: {face: [393, 170, 31], tilt: 4, size: 0.85},
  kapoor_proud: {face: [233, 159, 46], tilt: 7, size: 1.0},
} as Record<string, {face?: [number, number, number]; tilt?: number; size?: number; eyes?: number[]}>;
/** the default look of Neel's eyes in each pose: where he looks, how low the lids are, how wide */
const NEEL_EYE: Record<string, {lx: number; ly: number; lid: number; p: number; wide: number}> = {
  neel_explain: {lx: 0.55, ly: 0.05, lid: 0.12, p: 0.55, wide: 1},
  neel_shrug: {lx: -0.15, ly: 0.25, lid: 0.38, p: 0.55, wide: 1},
  neel_sit: {lx: 0, ly: 0, lid: 0, p: 0.42, wide: 1.12},
};
const NeelEyes: React.FC<{t: number; id: string; mood: Mood; lx: number; ly: number; seed: number; shut: number}> = ({t, id, mood, lx, ly, seed, shut}) => {
  const e = POSE[id].eyes!,
    d = NEEL_EYE[id],
    wide = mood === 'shock' ? 1.15 : d.wide,
    r = e[4] * wide,
    ry = r * e[5],
    happy = mood === 'happy' || mood === 'laugh',
    gx = lx || d.lx,
    gy = ly || d.ly,
    lid = mood === 'shock' ? 0 : mood === 'sly' || mood === 'sour' ? 0.42 : d.lid,
    closed = happy ? 1 : Math.max(shut, blink(t, seed + 0.17));
  return (
    <g>
      {[0, 1].map((k) => (
        <g key={k}>
          {closed < 0.92 && <ellipse cx={e[k * 2]} cy={e[k * 2 + 1]} rx={r + 2.2} ry={ry + 2.2} fill="#3a2016" />}
          <Eye x={e[k * 2]} y={e[k * 2 + 1]} r={r} ry={ry} lx={gx} ly={gy} lid={lid} p={mood === 'shock' ? 0.4 : d.p} skin="#c98552" closed={closed} happy={happy} brow={null} w="#fffaf0" pc="#2a160e" line="#2a160e" />
        </g>
      ))}
    </g>
  );
};
export type Pose = 'neel_explain' | 'neel_shrug' | 'neel_sit' | 'kapoor_point' | 'kapoor_cross' | 'kapoor_cup' | 'kapoor_proud';
const STAND = 1345; // a standing pose is this many pixels tall on the sheet: gh means its height on screen
const dims = (id: string): [number, number] => {
  const H = hOf(id, 1000) / 1000;
  return [1, H];
};
const W0 = (id: string) => ({neel_explain: 701, neel_shrug: 910, neel_sit: 576, kapoor_point: 932, kapoor_cross: 478, kapoor_cup: 634, kapoor_proud: 502})[id as Pose];
/** x, y = the point between the feet; gh = how tall a standing person is on screen */
export const Who: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; a?: number; o?: number; seed?: number; shut?: number; shadow?: number; sq?: number}> = ({
  t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, flip, a = 0, o = 1, seed = 0.4, shut = 0, shadow = 0.28, sq = 0,
}) => {
  if (o <= 0) return null;
  const W = W0(id),
    H = W * dims(id)[1],
    k = gh / STAND,
    f = POSE[id],
    br = 1 + sn(t, 3.1, seed) * 0.005 - sq * 0.06;
  return (
    <g opacity={cl(o)}>
      {shadow > 0 && <ellipse cx={x} cy={y - 4} rx={W * k * (id === 'kapoor_point' ? 0.24 : 0.36)} ry={gh * 0.022} fill="#3a2410" opacity={shadow} />}
      <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.3, seed) * 0.5}) scale(${(flip ? -k : k) * (1 + sq * 0.04)} ${k * br}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {f.eyes && <NeelEyes t={t} id={id} mood={mood} lx={lx} ly={ly} seed={seed} shut={shut} />}
        {f.face && (
          <g transform={`translate(${f.face[0]} ${f.face[1]}) rotate(${f.tilt || 0}) scale(${f.size || 1})`}>
            <KFace t={t} cx={0} cy={0} g={f.face[2] / (f.size || 1)} mood={mood} lx={lx} ly={ly} skin="#dea27a" bc="#7d7480" mc="#9c3a3a" shut={shut} seed={seed} />
          </g>
        )}
      </g>
    </g>
  );
};
/** where a pixel of a pose lands on screen: to put something exactly in a hand */
export const hand = (id: Pose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const W = W0(id),
    H = W * dims(id)[1],
    k = gh / STAND;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** hands and fingertips, in each pose's own pixels */
export const HANDS = {
  explainPalm: [628, 318] as P,
  shrugL: [110, 335] as P,
  shrugR: [815, 335] as P,
  pointTip: [14, 236] as P,
  cupPinch: [546, 240] as P,
};

/* ---------------- shared colours ---------------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pIron" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#3a2e28" />
      <stop offset=".2" stopColor="#8f7462" />
      <stop offset=".33" stopColor="#b8987e" />
      <stop offset=".58" stopColor="#6a5446" />
      <stop offset="1" stopColor="#2e241f" />
    </linearGradient>
    <linearGradient id="pGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".45" stopColor="#f2c14e" />
      <stop offset="1" stopColor="#a8701a" />
    </linearGradient>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe9a0" />
      <stop offset=".5" stopColor="#e0a030" />
      <stop offset="1" stopColor="#8d5712" />
    </linearGradient>
    <linearGradient id="pSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f3f8fa" />
      <stop offset=".45" stopColor="#a9b9c2" />
      <stop offset=".6" stopColor="#7b8d98" />
      <stop offset="1" stopColor="#c7d3d9" />
    </linearGradient>
    <linearGradient id="pPlate" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d9e2e8" />
      <stop offset=".12" stopColor="#9aa8b3" />
      <stop offset="1" stopColor="#5d6a75" />
    </linearGradient>
    <linearGradient id="pRust" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f0a060" />
      <stop offset=".5" stopColor="#c8622a" />
      <stop offset="1" stopColor="#8a3a16" />
    </linearGradient>
    <linearGradient id="pSkin" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f6b070" />
      <stop offset=".5" stopColor="#d27434" />
      <stop offset="1" stopColor="#a4501e" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d99a5a" />
      <stop offset=".5" stopColor="#a8642e" />
      <stop offset="1" stopColor="#6e3c18" />
    </linearGradient>
    <linearGradient id="pPink" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd0e4" />
      <stop offset=".45" stopColor="#ff8fbf" />
      <stop offset="1" stopColor="#d4558f" />
    </linearGradient>
    <radialGradient id="pPorc" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f3eee4" />
      <stop offset="1" stopColor="#c9c1b2" />
    </radialGradient>
    <radialGradient id="pOxy" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffb3a8" />
      <stop offset=".5" stopColor="#f0564a" />
      <stop offset="1" stopColor="#a8242a" />
    </radialGradient>
    <radialGradient id="pDrop" cx=".35" cy=".35" r=".85">
      <stop offset="0" stopColor="#e8fbff" />
      <stop offset=".45" stopColor="#7fd0f5" />
      <stop offset="1" stopColor="#2a86c8" />
    </radialGradient>
    <radialGradient id="pSun" cx=".4" cy=".35" r=".8">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".5" stopColor="#ffd84a" />
      <stop offset="1" stopColor="#ff9a1a" />
    </radialGradient>
    <radialGradient id="pMoon" cx=".38" cy=".32" r=".85">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#dfe3ec" />
      <stop offset="1" stopColor="#a9b0c2" />
    </radialGradient>
    <radialGradient id="pSea" cx=".38" cy=".32" r=".8">
      <stop offset="0" stopColor="#7fd4ff" />
      <stop offset=".5" stopColor="#2a8fe8" />
      <stop offset="1" stopColor="#1546a8" />
    </radialGradient>
    <radialGradient id="pShade" cx=".3" cy=".25" r="1">
      <stop offset=".55" stopColor="#0b1a5c" stopOpacity="0" />
      <stop offset="1" stopColor="#0b1a5c" stopOpacity=".45" />
    </radialGradient>
    <linearGradient id="pLand" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#9be26a" />
      <stop offset=".6" stopColor="#4fb04a" />
      <stop offset="1" stopColor="#c9b36a" />
    </linearGradient>
    <linearGradient id="pSpace" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5f9cf0" />
      <stop offset=".6" stopColor="#8fc4ff" />
      <stop offset="1" stopColor="#cfe8ff" />
    </linearGradient>
    <linearGradient id="pBlade" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#3b4a8f" />
      <stop offset="1" stopColor="#22306a" />
    </linearGradient>
  </defs>
);

/* ---------------- the gate ---------------- */
/** Mrs Kapoor's gate. Its own coordinates: hinges at x 0 and x 880, ground at y 0. rust = brown all over, spot = the one orange spot */
export const GW = 1644;
const H2 = GW / 2;
const topY = (x: number) => -700 - 150 * Math.sin((Math.PI * x) / GW);
export const SPOT: P = [GW - 646, -430];
export const Gate: React.FC<{t: number; x: number; y: number; s?: number; rust?: number; spot?: number; shine?: number; open?: number; seed?: number}> = ({
  t, x, y, s = 1, rust = 0, spot = 0, shine = -1, open = 0,
}) => {
  const iron = mixc('#2e3445', '#9a4a1e', rust),
    hi = mixc('#9aa6c4', '#e89a5a', rust),
    gold = mixc('#f2c14e', '#b0582a', rust),
    gold2 = mixc('#a8701a', '#6e2e12', rust),
    bars = [...Array(18)].map((_, i) => 58 + i * 42);
  const leaf = (side: number) => (
    <g transform={side > 0 ? `translate(${GW} 0) scale(${-Math.cos(open * 1.2)} 1)` : `scale(${Math.cos(open * 1.2)} 1)`}>
      {/* the bars */}
      {bars.map((bx) => (
        <g key={bx}>
          <path d={`M${bx} -30V${topY(bx) - 4}`} stroke={INK} strokeWidth={13} />
          <path d={`M${bx} -30V${topY(bx) - 4}`} stroke={iron} strokeWidth={9} />
          <path d={`M${bx - 2} -40V${topY(bx) + 6}`} stroke={hi} strokeWidth={2.4} opacity={0.7} />
          <path d={`M${bx} ${topY(bx) - 52}l-11 24l11 26l11 -26Z`} fill={gold} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <circle cx={bx} cy={topY(bx) - 6} r={7} fill={gold} stroke={INK} strokeWidth={2.5} />
        </g>
      ))}
      {/* rails */}
      {[-40, -300, -130].map((ry) => (
        <g key={ry}>
          <rect x={20} y={ry - 10} width={H2 - 20} height={20} fill={iron} stroke={INK} strokeWidth={4} />
          <rect x={22} y={ry - 8} width={H2 - 24} height={4} fill={hi} opacity={0.6} />
        </g>
      ))}
      <path d={`M20 ${topY(20) + 24}${[...Array(26)].map((_, i) => `L${Math.min(H2, 20 + i * 32)} ${topY(Math.min(H2, 20 + i * 32)) + 24}`).join('')}`} stroke={INK} strokeWidth={24} fill="none" />
      <path d={`M20 ${topY(20) + 24}${[...Array(26)].map((_, i) => `L${Math.min(H2, 20 + i * 32)} ${topY(Math.min(H2, 20 + i * 32)) + 24}`).join('')}`} stroke={iron} strokeWidth={17} fill="none" />
      <path d={`M20 ${topY(20) + 70}${[...Array(26)].map((_, i) => `L${Math.min(H2, 20 + i * 32)} ${topY(Math.min(H2, 20 + i * 32)) + 70}`).join('')}`} stroke={gold} strokeWidth={7} fill="none" />
      {/* gold scrolls between the rails */}
      {[105, 215, 325, 435, 545, 655].map((cx) => (
        <g key={cx} transform={`translate(${cx} -215)`} fill="none" strokeLinecap="round">
          {[-1, 1].map((d) => (
            <path key={d} d={`M0 ${-d * 66}C${d * 50} ${-d * 66} ${d * 52} ${-d * 6} ${d * 22} ${-d * 4}C${d * 4} ${-d * 2} ${d * 6} ${-d * 26} ${d * 22} ${-d * 24}`} stroke={INK} strokeWidth={13} />
          ))}
          {[-1, 1].map((d) => (
            <path key={d} d={`M0 ${-d * 66}C${d * 50} ${-d * 66} ${d * 52} ${-d * 6} ${d * 22} ${-d * 4}C${d * 4} ${-d * 2} ${d * 6} ${-d * 26} ${d * 22} ${-d * 24}`} stroke={gold} strokeWidth={8} />
          ))}
          <circle r={12} fill={gold} stroke={INK} strokeWidth={3} />
        </g>
      ))}
      {/* the stiles: a wide one on the hinge, a slim one where the leaves meet */}
      <rect x={-50} y={-730} width={100} height={732} fill={iron} stroke={INK} strokeWidth={5} />
      <rect x={-40} y={-722} width={14} height={716} fill={hi} opacity={0.55} />
      {[-640, -120].map((hy) => (
        <rect key={hy} x={-58} y={hy} width={116} height={34} rx={6} fill={gold} stroke={INK} strokeWidth={4} />
      ))}
      <circle cx={0} cy={-756} r={34} fill={gold} stroke={INK} strokeWidth={4} />
      <ellipse cx={-8} cy={-760} rx={9} ry={6} fill="#fff8d0" opacity={0.8 - rust * 0.6} />
      <rect x={H2 - 16} y={topY(H2) + 20} width={16} height={-topY(H2) - 20} fill={iron} stroke={INK} strokeWidth={4} />
      {/* rust speckles: a calm, even skin, not flakes */}
      {rust > 0.02 &&
        [...Array(140)].map((_, i) => {
          const bx = bars[i % bars.length],
            by = -60 - rnd(i * 3.1) * 600;
          return <circle key={i} cx={bx + (rnd(i) - 0.5) * 5} cy={by} r={2 + rnd(i * 7) * 2.5} fill={i % 2 ? '#e08a48' : '#6e2c10'} opacity={rust * 0.8} />;
        })}
    </g>
  );
  const sx = shine * (GW + 400) - 200;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={GW / 2} cy={4} rx={GW * 0.52} ry={18} fill="#3a1a0a" opacity={0.25} />
      {leaf(-1)}
      {leaf(1)}
      {/* the crest where the two leaves meet */}
      <g transform={`translate(${GW / 2} -930) scale(${Math.cos(open * 1.2)} 1)`}>
        {[...Array(12)].map((_, i) => (
          <path key={i} d="M0 -64L9 -100L-9 -100Z" fill={gold} stroke={INK} strokeWidth={3} strokeLinejoin="round" transform={`rotate(${i * 30})`} />
        ))}
        <circle r={70} fill={gold} stroke={INK} strokeWidth={6} />
        <circle r={54} fill={gold2} stroke={INK} strokeWidth={3} />
        <circle r={48} fill={gold} />
        <text y={26} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={76} fill={mixc('#7a4c0a', '#4a1e08', rust)}>
          K
        </text>
        <ellipse cx={-26} cy={-30} rx={18} ry={9} fill="#fff8d0" opacity={0.75 - rust * 0.55} transform="rotate(-30 -26 -30)" />
      </g>
      {/* the orange spot */}
      {spot > 0 && (
        <g transform={`translate(${SPOT[0]} ${SPOT[1]}) scale(${spot})`}>
          <path d="M-9 -4Q-8 -12 0 -11Q10 -12 10 -3Q12 7 2 9Q-9 11 -10 3Z" fill="#e8742a" stroke="#8a3412" strokeWidth={1.6} />
          <circle cx={-2} cy={-3} r={3} fill="#ffb060" />
          <circle cx={4} cy={4} r={1.6} fill="#8a3412" />
        </g>
      )}
      {/* glints running along the gold */}
      {shine >= 0 &&
        bars.flatMap((bx) => [bx, GW - bx]).map((bx, i) => {
          const q = cl(1 - Math.abs(bx - sx) / 90);
          return q > 0 ? <Spark key={i} x={bx} y={topY(bx) - 34} r={26 * q} c="#fffbe0" /> : null;
        })}
    </g>
  );
};

/* ---------------- the iron pillar ---------------- */
/** the pillar, standing on x, y; h = its height above the ground on screen. It is about 15 times as tall as it is wide. */
export const Pillar: React.FC<{t: number; x: number; y: number; h: number; under?: number; marks?: number; glow?: number; id?: string}> = ({t, x, y, h, under = 0, marks = 1, glow = 0, id = 'pl'}) => {
  const w0 = h / 12.5,
    w1 = w0 * 0.78,
    sh = h * 0.82; // where the shaft ends and the capital begins
  const shaft = `M${-w0 / 2} 0L${-w1 / 2} ${-sh}H${w1 / 2}L${w0 / 2} 0Z`;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cx={w0 * 1.6} cy={0} rx={w0 * 2.4} ry={w0 * 0.25} fill="#3a2410" opacity={0.28} />
      {glow > 0 && <Glow x={0} y={-h * 0.5} r={h * 0.7} c="#fff1b0" o={glow * 0.6} />}
      {under > 0 && (
        <g opacity={under} fill="none" stroke="#fff6e0" strokeWidth={Math.max(3, w0 * 0.07)} strokeDasharray={`${w0 * 0.35} ${w0 * 0.25}`}>
          <path d={`M${-w0 / 2} 0L${-w0 * 0.52} ${h * 0.13}Q${-w0 * 1.1} ${h * 0.15} ${-w0 * 0.9} ${h * 0.18}H${w0 * 0.9}Q${w0 * 1.1} ${h * 0.15} ${w0 * 0.52} ${h * 0.13}L${w0 / 2} 0`} />
        </g>
      )}
      <path d={`M${-w0 * 1.5} 2L${-w0 * 1.3} ${-w0 * 0.35}H${w0 * 1.3}L${w0 * 1.5} 2Z`} fill="#c99a72" stroke={INK} strokeWidth={Math.max(2, w0 * 0.05)} />
      <path d={`M${-w0 * 1.3} ${-w0 * 0.3}H${w0 * 1.3}`} stroke="#f0d2b0" strokeWidth={Math.max(2, w0 * 0.06)} />
      <path d={shaft} fill="url(#pIron)" stroke={INK} strokeWidth={Math.max(2.5, w0 * 0.06)} />
      {/* a warm brown bloom: it is rusted, evenly and thinly */}
      <path d={shaft} fill="#9a5a30" opacity={0.18} />
      {[...Array(26)].map((_, i) => (
        <ellipse key={i} cx={(rnd(i * 3.3) - 0.5) * w1 * 0.8} cy={-rnd(i * 5.1) * sh} rx={w0 * (0.04 + rnd(i) * 0.06)} ry={w0 * 0.025} fill={i % 3 ? '#2a1f19' : '#b0703e'} opacity={0.45} />
      ))}
      <path d={`M${-w0 * 0.22} -6L${-w1 * 0.2} ${-sh + 6}`} stroke="#f1d6b4" strokeWidth={Math.max(2, w0 * 0.07)} opacity={0.38} strokeLinecap="round" />
      {/* the inscription band: decorative carved marks only, never a reading */}
      {marks > 0 && (
        <g opacity={marks} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {[0, 1, 2, 3, 4, 5].map((r) =>
            [...Array(7)].map((_, c) => {
              const gx = -w0 * 0.33 + c * w0 * 0.11,
                gy = -h * 0.27 - r * w0 * 0.15,
                k = Math.floor(rnd(r * 9 + c * 1.7) * 8),
                u = w0 * 0.032;
              const d = [
                `M${gx - u} ${gy - u}H${gx + u}M${gx} ${gy - u}V${gy + u}Q${gx} ${gy + u * 1.4} ${gx + u * 0.8} ${gy + u}`,
                `M${gx - u} ${gy + u}V${gy - u}H${gx + u}V${gy + u * 0.2}`,
                `M${gx} ${gy - u}A${u * 0.8} ${u * 0.8} 0 1 0 ${gx + 0.01} ${gy - u}M${gx} ${gy + u * 0.6}V${gy + u * 1.2}`,
                `M${gx - u} ${gy + u}L${gx} ${gy - u}L${gx + u} ${gy + u}M${gx - u * 0.5} ${gy + u * 0.1}H${gx + u * 0.5}`,
                `M${gx - u} ${gy}Q${gx} ${gy - u * 1.6} ${gx + u} ${gy}Q${gx} ${gy + u * 1.6} ${gx - u} ${gy}`,
                `M${gx - u} ${gy - u}V${gy + u}M${gx - u} ${gy}H${gx + u}V${gy + u}`,
                `M${gx - u} ${gy - u * 0.4}Q${gx} ${gy + u * 1.2} ${gx + u} ${gy - u * 0.4}M${gx} ${gy - u * 1.1}V${gy - u * 0.5}`,
                `M${gx + u} ${gy - u}H${gx - u}V${gy + u}H${gx + u}`,
              ][k];
              return (
                <g key={`${r}${c}`}>
                  <path d={d} stroke="#e8cdb0" strokeWidth={Math.max(1, w0 * 0.012)} transform={`translate(${w0 * 0.004} ${w0 * 0.005})`} opacity={0.6} />
                  <path d={d} stroke="#21170f" strokeWidth={Math.max(1.2, w0 * 0.011)} />
                </g>
              );
            }),
          )}
        </g>
      )}
      {/* the capital: a bell of petals, a ribbed neck, a square block and a top post */}
      <g transform={`translate(0 ${-sh})`} stroke={INK} strokeWidth={Math.max(2.5, w0 * 0.05)}>
        <path d={`M${-w1 * 0.55} 0Q${-w0 * 1.05} ${-h * 0.03} ${-w0 * 0.72} ${-h * 0.075}H${w0 * 0.72}Q${w0 * 1.05} ${-h * 0.03} ${w1 * 0.55} 0Z`} fill="url(#pIron)" />
        {[-2, -1, 0, 1, 2].map((i) => (
          <path key={i} d={`M${i * w0 * 0.18} -2Q${i * w0 * 0.3} ${-h * 0.04} ${i * w0 * 0.26} ${-h * 0.072}`} fill="none" strokeWidth={Math.max(1.5, w0 * 0.03)} opacity={0.6} />
        ))}
        <rect x={-w0 * 0.5} y={-h * 0.105} width={w0} height={h * 0.03} fill="url(#pIron)" />
        <rect x={-w0 * 0.62} y={-h * 0.12} width={w0 * 1.24} height={h * 0.016} rx={w0 * 0.05} fill="url(#pIron)" />
        <rect x={-w0 * 0.72} y={-h * 0.165} width={w0 * 1.44} height={h * 0.045} fill="url(#pIron)" />
        <rect x={-w0 * 0.32} y={-h * 0.18} width={w0 * 0.64} height={h * 0.016} fill="url(#pIron)" />
      </g>
      <ellipse cx={-w0 * 0.3} cy={-sh - h * 0.05} rx={w0 * 0.12} ry={h * 0.012} fill="#fff1cf" opacity={0.35 + 0.15 * sn(t, 2.3)} />
    </g>
  );
};

/* ---------------- the troublemakers ---------------- */
/** an oxygen molecule: two red atoms holding on to each other */
export const Oxy: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood; a?: number; seed?: number; o?: number; lx?: number}> = ({t, x, y, r = 34, mood = 'sly', a = 0, seed = 0, o = 1, lx = 0.4}) =>
  o <= 0 ? null : (
    <g opacity={o} transform={`translate(${x} ${y + sn(t, 1.3, seed) * r * 0.08}) rotate(${a + sn(t, 2.1, seed) * 6})`}>
      <circle cx={-r * 0.62} r={r * 0.86} fill="url(#pOxy)" stroke={INK} strokeWidth={r * 0.08} />
      <circle cx={r * 0.5} r={r} fill="url(#pOxy)" stroke={INK} strokeWidth={r * 0.08} />
      <ellipse cx={r * 0.18} cy={-r * 0.5} rx={r * 0.24} ry={r * 0.12} fill="#fff" opacity={0.7} transform={`rotate(-25 ${r * 0.18} ${-r * 0.5})`} />
      <g transform={`translate(${r * 0.5} ${r * 0.08})`}>
        <Face t={t} r={r * 1.05} mood={mood} skin="#f0564a" ink={INK} seed={seed} lx={lx} />
      </g>
    </g>
  );
/** a drop of water */
export const Drop: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood; a?: number; seed?: number; o?: number; sq?: number; lx?: number}> = ({t, x, y, r = 34, mood = 'sly', a = 0, seed = 0, o = 1, sq = 0, lx = 0.3}) =>
  o <= 0 ? null : (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${1 + sq * 0.3} ${1 - sq * 0.3})`}>
      <path d={`M0 ${-r * 1.7}C${r * 0.4} ${-r * 1.0} ${r} ${-r * 0.55} ${r} 0A${r} ${r} 0 1 1 ${-r} 0C${-r} ${-r * 0.55} ${-r * 0.4} ${-r * 1.0} 0 ${-r * 1.7}Z`} fill="url(#pDrop)" stroke={NAVY} strokeWidth={r * 0.08} />
      <ellipse cx={-r * 0.42} cy={-r * 0.45} rx={r * 0.16} ry={r * 0.3} fill="#fff" opacity={0.8} transform={`rotate(25 ${-r * 0.42} ${-r * 0.45})`} />
      <g transform={`translate(0 ${r * 0.1})`}>
        <Face t={t} r={r * 1.1} mood={mood} skin="#7fd0f5" ink={NAVY} seed={seed} lx={lx} />
      </g>
    </g>
  );
/** an atom with its letter: P (phosphorus) or Cu (copper) */
export const Atom: React.FC<{t: number; x: number; y: number; r?: number; el: 'P' | 'Cu'; o?: number}> = ({t, x, y, r = 40, el, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={o} transform={`translate(${x} ${y + sn(t, 1.7, x * 0.01) * 4})`}>
      <Glow x={0} y={0} r={r * 2.2} c={el === 'P' ? '#fff2a0' : '#ffc9a0'} o={0.55} />
      <circle r={r} fill={el === 'P' ? 'url(#pGold)' : 'url(#pRust)'} stroke={INK} strokeWidth={r * 0.08} />
      <ellipse cx={-r * 0.35} cy={-r * 0.42} rx={r * 0.26} ry={r * 0.14} fill="#fff" opacity={0.75} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.42})`} />
      <text y={r * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * (el === 'P' ? 1.05 : 0.9)} fill={INK}>
        {el}
      </text>
    </g>
  );

/* ---------------- props ---------------- */
/** Mrs Kapoor's teacup on its saucer: x, y = the bottom of the saucer, w = the saucer's width */
export const TeaCup: React.FC<{t: number; x: number; y: number; w?: number; steam?: number; tape?: number}> = ({t, x, y, w = 260, steam = 1, tape = 0}) => {
  const k = w / 260;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <ellipse cx={14} cy={6} rx={140} ry={16} fill="#3a2410" opacity={0.25} stroke="none" />
      <ellipse cy={-8} rx={130} ry={24} fill="url(#pPorc)" />
      <ellipse cy={-12} rx={100} ry={14} fill="#e9e2d4" strokeWidth={2} />
      <path d="M70 -110Q132 -110 122 -72Q112 -42 66 -48" fill="none" strokeWidth={16} />
      <path d="M70 -110Q132 -110 122 -72Q112 -42 66 -48" fill="none" stroke="#f6f1e8" strokeWidth={9} />
      <path d="M-84 -134Q-82 -24 0 -20Q82 -24 84 -134Z" fill="url(#pPorc)" />
      <path d="M-82 -104Q0 -92 82 -104" stroke={SAPPHIRE} strokeWidth={12} fill="none" />
      <path d="M-82 -104Q0 -92 82 -104" stroke={GOLD} strokeWidth={3} fill="none" transform="translate(0 9)" />
      <ellipse cy={-134} rx={84} ry={16} fill="#8a4a20" />
      <ellipse cy={-133} rx={72} ry={11} fill="#c27a3e" stroke="none" />
      <ellipse cy={-134} rx={84} ry={16} fill="none" stroke={GOLD} strokeWidth={5} />
      <path d="M-62 -118Q-60 -50 -30 -34" stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
      {tape > 0 && <path d={`M-84 -76Q0 -60 84 -76`} stroke="#ffd23a" strokeWidth={9} fill="none" strokeDasharray={`${tape * 190} 400`} />}
      {steam > 0 &&
        [0, 1, 2].map((i) => {
          const q = (t * 0.45 + i / 3) % 1;
          return <path key={i} d={`M${-30 + i * 30} ${-150 - q * 120}q${18 * sn(t, 2, i * 0.3)} -20 0 -40q-18 -20 0 -40`} stroke="#fff" strokeWidth={7} fill="none" opacity={steam * 0.6 * Math.sin(q * Math.PI)} strokeLinecap="round" />;
        })}
    </g>
  );
};
/** a biscuit: soak = how much of it has been in the tea, droop = how far the wet part sags, gone = the wet part has dropped off */
export const Biscuit: React.FC<{x: number; y: number; a?: number; soak?: number; droop?: number; gone?: number; s?: number}> = ({x, y, a = 0, soak = 0, droop = 0, gone = 0, s = 1}) => {
  const L = 200,
    wet = L * 0.45;
  const dots = (x0: number, x1: number) =>
    [...Array(6)].map((_, i) => <circle key={i} cx={mix(x0, x1, (i + 0.5) / 6)} cy={i % 2 ? -12 : 12} r={4} fill="#a5642a" stroke="none" />);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <rect x={-L / 2 + wet} y={-30} width={L - wet} height={60} rx={10} fill="#e8b062" />
      <g>{dots(-L / 2 + wet + 10, L / 2 - 10)}</g>
      {gone < 1 && (
        <g transform={`translate(${-L / 2 + wet} 0) rotate(${-droop * 40}) translate(0 ${gone * 300})`} opacity={1 - gone}>
          <path d={`M0 -30H${-wet + 10}Q${-wet} -30 ${-wet} -18V18Q${-wet} 30 ${-wet + 10} 30H0Z`} fill={mixc('#e8b062', '#a8682a', soak)} />
          <g>{dots(-wet + 8, -6)}</g>
          {droop > 0.3 && <path d="M-4 -26L-10 0L-2 26" fill="none" stroke="#6e3c18" strokeWidth={3} />}
        </g>
      )}
    </g>
  );
};
/** a pink plastic lunch box, latched */
export const LunchBox: React.FC<{t: number; x: number; y: number; w?: number; a?: number}> = ({t, x, y, w = 300, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 300})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-150} y={-170} width={300} height={170} rx={34} fill="url(#pPink)" />
    <rect x={-158} y={-200} width={316} height={56} rx={24} fill="#ff6fa8" />
    <rect x={-132} y={-192} width={190} height={12} rx={6} fill="#fff" opacity={0.55} stroke="none" />
    {[-90, 90].map((d) => (
      <rect key={d} x={d - 20} y={-160} width={40} height={44} rx={10} fill="#fff4f9" />
    ))}
    <circle cx={0} cy={-80} r={30} fill="#fff4f9" />
    <path d="M-12 -84q12 14 24 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
    <circle cx={-10} cy={-92} r={3.5} fill={INK} stroke="none" />
    <circle cx={10} cy={-92} r={3.5} fill={INK} stroke="none" />
    <g stroke="none"><Spark x={110} y={-180} r={18 + 6 * sn(t, 0.8)} c="#fff" /></g>
  </g>
);
/** a tablet; children are drawn on its screen, which is w x w*0.66 with 0,0 at its top-left */
export const Tablet: React.FC<{x: number; y: number; w?: number; a?: number; children?: any}> = ({x, y, w = 420, a = 0, children}) => {
  const h = w * 0.66;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} rx={30} fill="#26303c" stroke={INK} strokeWidth={5} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#f8fbff" />
      <svg x={-w / 2} y={-h / 2} width={w} height={h} overflow="hidden">
        {children}
      </svg>
      <path d={`M${-w / 2 + 20} ${-h / 2 + 10}L${-w / 2 + 120} ${-h / 2 + 10}L${-w / 2 + 20} ${h / 2 - 20}Z`} fill="#fff" opacity={0.25} />
    </g>
  );
};
/** a wooden river boat seen from the side, bow to the right */
export const Boat: React.FC<{t: number; x: number; y: number; L?: number; a?: number; front?: boolean}> = ({t, x, y, L = 900, a = 0, front = false}) => {
  const k = L / 900;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      {!front && <path d="M-420 -60H420" stroke="#6e3c18" strokeWidth={10} />}
      {front && (
        <g>
          <path d="M-470 -90Q-430 60 -300 70H330Q440 60 480 -110L440 -80Q300 -40 0 -40Q-300 -40 -430 -70Z" fill="url(#pWood)" />
          {[-10, 14, 38].map((q) => (
            <path key={q} d={`M-440 ${-60 + q}Q-300 ${-20 + q} 0 ${-20 + q}Q300 ${-20 + q} 450 ${-70 + q}`} fill="none" stroke="#6e3c18" strokeWidth={4} />
          ))}
          <path d="M-430 -70Q-300 -40 0 -40Q300 -40 440 -80" fill="none" stroke="#f2c14e" strokeWidth={10} />
          <circle cx={360} cy={-20} r={16} fill={GOLD} />
          <path d="M-300 70H330" stroke="#1e3a5a" strokeWidth={8} opacity={0.4} />
        </g>
      )}
    </g>
  );
};
/** the Sun with a face */
export const Sun: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood}> = ({t, x, y, r, mood = 'happy2'}) => (
  <g transform={`translate(${x} ${y})`}>
    <Glow x={0} y={0} r={r * 2.6} c="#fff2a0" o={0.8} />
    <g transform={`rotate(${t * 8})`}>
      {[...Array(14)].map((_, i) => (
        <path key={i} d={`M${-r * 0.16} ${-r * 1.08}L0 ${-r * (1.45 + 0.08 * sn(t, 1.2, i * 0.1))}L${r * 0.16} ${-r * 1.08}Z`} fill="#ffc22a" stroke="#c96a0a" strokeWidth={r * 0.03} strokeLinejoin="round" transform={`rotate(${i * (360 / 14)})`} />
      ))}
    </g>
    <circle r={r} fill="url(#pSun)" stroke="#c96a0a" strokeWidth={r * 0.04} />
    <Face t={t} r={r * 1.1} mood={mood} skin="#ffd84a" ink="#7a3a0a" seed={2} />
  </g>
);
/** the Moon; dark = how deep it is in the Earth's shadow (it turns a coppery red, as in a real total eclipse) */
export const Moon: React.FC<{t: number; x: number; y: number; r: number; dark?: number; mood?: Mood}> = ({t, x, y, r, dark = 0, mood}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="url(#pMoon)" stroke="#5a6480" strokeWidth={r * 0.04} />
    {[[-0.3, -0.2, 0.22], [0.35, 0.25, 0.16], [0.05, 0.5, 0.12], [0.4, -0.4, 0.1]].map(([a, b, c], i) => (
      <circle key={i} cx={a * r} cy={b * r} r={c * r} fill="#b8bfcf" />
    ))}
    <circle r={r} fill="#8a3418" opacity={dark * 0.72} />
    {mood && <Face t={t} r={r * 1.05} mood={mood} skin={mixc('#e4e8f0', '#a55a3a', dark)} ink="#3a3550" seed={4} />}
  </g>
);
/** a paintbrush, its tip at 0,0 pointing down-left */
export const Brush: React.FC<{x: number; y: number; a?: number; s?: number; c?: string}> = ({x, y, a = 0, s = 1, c = '#2a2a33'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 0Q-6 -40 10 -70H40Q52 -40 30 0Q16 8 0 0Z" fill={c} />
    <rect x={6} y={-120} width={40} height={52} rx={6} fill="url(#pSteel)" />
    <path d="M10 -120L16 -360Q26 -372 36 -360L42 -120Z" fill="#d04a3a" />
    <path d="M18 -130L22 -340" stroke="#ff9a80" strokeWidth={5} />
  </g>
);
/** a small myna bird; hop lifts it */
export const Bird: React.FC<{t: number; x: number; y: number; s?: number; hop?: number; flap?: number; flip?: boolean}> = ({t, x, y, s = 1, hop = 0, flap = 0, flip}) => {
  const f = flap > 0 ? Math.sin(t * 40) * 40 * flap : 0;
  return (
    <g transform={`translate(${x} ${y - hop}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <path d="M-6 0L-10 14M6 0L4 14" stroke="#e8b020" strokeWidth={4} />
      <path d="M-40 -10Q-30 -40 0 -40Q26 -40 30 -20Q30 0 0 2Q-24 2 -56 -2Z" fill="#5a3a2a" />
      <path d={`M-14 -28Q-30 ${-48 - f} -44 ${-24 - f * 0.4}Q-24 -18 -14 -28Z`} fill="#3a2418" />
      <circle cx={20} cy={-44} r={16} fill="#2a1a12" />
      <path d="M32 -46L50 -40L32 -36Z" fill="#ffc21a" />
      <circle cx={24} cy={-47} r={5} fill="#ffd84a" />
      <circle cx={25} cy={-47} r={2.2} fill={INK} stroke="none" />
    </g>
  );
};
/** a white lab stool: x, y = the floor under its middle; top = the height of its seat */
export const Stool: React.FC<{x: number; y: number; top: number; w?: number}> = ({x, y, top, w = 300}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={w * 0.6} ry={14} fill="#3a2410" opacity={0.2} stroke="none" />
    <path d={`M${-w * 0.36} 0L${-w * 0.2} ${-top}M${w * 0.36} 0L${w * 0.2} ${-top}`} stroke="#5d6b78" strokeWidth={14} />
    <path d={`M${-w * 0.3} ${-top * 0.3}H${w * 0.3}`} stroke="#5d6b78" strokeWidth={10} />
    <rect x={-w / 2} y={-top - 34} width={w} height={40} rx={18} fill="#f4f7fa" />
    <rect x={-w / 2 + 14} y={-top - 28} width={w * 0.6} height={8} rx={4} fill="#fff" stroke="none" />
  </g>
);
/** a brass weight tag hanging on a chain from 0,0 */
export const WeightTag: React.FC<{t: number; x: number; y: number; s?: number; text: string; swing?: number}> = ({t, x, y, s = 1, text, swing = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${swing}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 0V60" strokeWidth={5} strokeDasharray="10 6" />
    <path d="M-170 140L-80 60H80L170 140V230Q170 250 150 250H-150Q-170 250 -170 230Z" fill="url(#pBrass)" />
    <circle cx={0} cy={86} r={12} fill="#6e4a10" />
    <Txt x={0} y={210} s={60} c="#4a2a06">
      {text}
    </Txt>
    <path d="M-140 150L-90 100" stroke="#fff6c0" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
  </g>
);
/** a gold crown */
export const Crown: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <g stroke="none"><Glow x={0} y={-60} r={240} c="#fff1a0" o={0.6} /></g>
    <path d="M-130 0L-150 -120L-80 -60L0 -150L80 -60L150 -120L130 0Z" fill="url(#pGold)" />
    <rect x={-136} y={-10} width={272} height={40} rx={10} fill="url(#pGold)" />
    {[-90, 0, 90].map((q, i) => (
      <circle key={q} cx={q} cy={10} r={12} fill={i === 1 ? '#e8345a' : SAPPHIRE} />
    ))}
    {[-150, 0, 150].map((q) => (
      <circle key={q} cx={q} cy={q ? -124 : -154} r={14} fill="#fff6d0" />
    ))}
    <g stroke="none"><Spark x={-50} y={-90} r={22 + 8 * sn(t, 0.9)} c="#fff" /></g>
  </g>
);
/** a magnifying glass, the middle of its lens at 0,0 */
export const Magnifier: React.FC<{x: number; y: number; r?: number; a?: number; children?: any; id?: string}> = ({x, y, r = 120, a = 30, children, id = 'mg'}) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${a})`}>
      <rect x={-r * 0.14} y={r * 1.02} width={r * 0.28} height={r * 1.3} rx={r * 0.12} fill="#8a3a2a" stroke={INK} strokeWidth={5} />
    </g>
    <clipPath id={id}>
      <circle r={r} />
    </clipPath>
    <circle r={r} fill="#ffffff" opacity={0.25} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle r={r} fill="none" stroke="url(#pBrass)" strokeWidth={r * 0.14} />
    <circle r={r * 1.07} fill="none" stroke={INK} strokeWidth={4} />
    <path d={`M${-r * 0.6} ${-r * 0.3}A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.2} ${-r * 0.66}`} stroke="#fff" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);
/** a cream card with a few words, hung on a cord or stuck on a wall */
export const Card: React.FC<{x: number; y: number; w: number; text: string; s?: number; a?: number; c?: string; fg?: string; sc?: number}> = ({x, y, w, text, s = 54, a = 0, c = '#fff8ea', fg = NAVY, sc = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${sc})`}>
    <rect x={-w / 2 + 8} y={-s * 0.95 + 10} width={w} height={s * 1.9} rx={s * 0.45} fill="#2a1a12" opacity={0.2} />
    <rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.9} rx={s * 0.45} fill={c} stroke={INK} strokeWidth={5} />
    <text y={s * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
      {text}
    </text>
  </g>
);

/* ---------------- the Earth: true coasts (Natural Earth) on a sphere ---------------- */
type LL = [number, number][];
const parse = (d: string, f: (x: number, y: number) => [number, number]): LL[] =>
  d
    .replace(/Z/g, '')
    .split('M')
    .filter((s) => s.trim())
    .map((s) =>
      s
        .split('L')
        .map((q) => q.trim().split(/[\s,]+/).map(Number))
        .filter((q) => q.length >= 2 && !isNaN(q[0]))
        .map(([x, y]) => f(x, y)),
    );
const grid = (x: number, y: number): [number, number] => [x / 18.4101 + 60, 40 - y / 20];
const piece = (lon: number, lat: number, sx: number, sy: number, ox: number, oy: number) => (x: number, y: number): [number, number] => [lon + (x - ox) / sx, lat - (y - oy) / sy];
const LANDS: LL[] = [
  ...parse(ASIA, grid),
  ...parse(LANKA, grid),
  ...parse(PIECES.africa, piece(17, 1, 5.75, 5.9, -5.5, 4)),
  ...parse(PIECES.madagascar, piece(46.8, -19, 5.75, 5.9, 0, -1)),
  ...parse(PIECES.australia, piece(133.5, -25, 5.3, 7.0, -4.5, 15.5)),
  [[40, 55], [60, 55], [80, 54], [100, 53], [120, 53], [135, 54], [142, 56], [160, 60], [178, 66], [170, 70], [150, 71], [130, 72], [113, 74], [100, 77], [85, 74], [70, 73], [60, 69], [45, 68], [38, 66], [32, 60]],
];
const INDIA_LL: LL[] = parse(INDIA, grid);
const ortho = (lon: number, lat: number, lon0: number, lat0: number, R: number): [number, number, number] => {
  const r = Math.PI / 180,
    f = lat * r,
    f0 = lat0 * r,
    d = (lon - lon0) * r;
  const x = R * Math.cos(f) * Math.sin(d),
    y = -R * (Math.cos(f0) * Math.sin(f) - Math.sin(f0) * Math.cos(f) * Math.cos(d)),
    c = Math.sin(f0) * Math.sin(f) + Math.cos(f0) * Math.cos(f) * Math.cos(d);
  if (c >= 0) return [x, y, c];
  const l = Math.hypot(x, y) || 1;
  return [(x / l) * R, (y / l) * R, c];
};
const shape = (ll: LL, lon0: number, lat0: number, R: number) => {
  let vis = false,
    prev: number | null = null;
  const pts: string[] = [];
  for (const [lo, la] of ll) {
    const p = ortho(lo, la, lon0, lat0, R);
    if (p[2] > 0) {
      vis = true;
      prev = null;
      pts.push(`${p[0].toFixed(1)} ${p[1].toFixed(1)}`);
      continue;
    }
    const g = Math.atan2(p[1], p[0]);
    if (prev !== null) {
      let d = g - prev;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      const n = Math.floor(Math.abs(d) / 0.12);
      for (let k = 1; k <= n; k++) {
        const q = prev + (d * k) / (n + 1);
        pts.push(`${(Math.cos(q) * R).toFixed(1)} ${(Math.sin(q) * R).toFixed(1)}`);
      }
    }
    prev = g;
    pts.push(`${(Math.cos(g) * R).toFixed(1)} ${(Math.sin(g) * R).toFixed(1)}`);
  }
  return vis ? 'M' + pts.join('L') + 'Z' : '';
};
/** the Earth; lon = the longitude that faces us. It spins west to east, so the land moves from left to right as lon falls. */
export const Earth: React.FC<{t: number; x: number; y: number; r: number; lon?: number; lat?: number; o?: number; id?: string; mood?: Mood; dark?: number}> = ({t, x, y, r, lon = 78, lat = 18, o = 1, id = 'e', mood, dark = 0}) => {
  if (o <= 0 || r <= 0) return null;
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <circle r={r * 1.12} fill="#9fe0ff" opacity={0.22} />
      <circle r={r * 1.05} fill="#c9f0ff" opacity={0.35} />
      <clipPath id={'ec' + id}>
        <circle r={r} />
      </clipPath>
      <circle r={r} fill="url(#pSea)" />
      <g clipPath={`url(#ec${id})`}>
        <g fill="url(#pLand)" stroke="none">
          {LANDS.map((ll, i) => {
            const d = shape(ll, lon, lat, r);
            return d ? <path key={i} d={d} /> : null;
          })}
          {INDIA_LL.map((ll, i) => {
            const d = shape(ll, lon, lat, r);
            return d ? <path key={'in' + i} d={d} fill="none" stroke="#fff3b0" strokeWidth={Math.max(1, r * 0.006)} opacity={0.8} /> : null;
          })}
        </g>
        {[...Array(7)].map((_, i) => {
          const g = rnd(i * 3.3) * 360 - lon * 1.1,
            la = (rnd(i * 7.1) - 0.5) * 120,
            p = ortho(g, la, 0, lat, r);
          if (p[2] < 0.1) return null;
          return <ellipse key={i} cx={p[0]} cy={p[1]} rx={r * (0.16 + rnd(i) * 0.12) * (0.4 + 0.6 * p[2])} ry={r * 0.04} fill="#fff" opacity={0.75 * p[2]} />;
        })}
        <circle r={r} fill="url(#pShade)" />
        {dark > 0 && <rect x={0} y={-r} width={r} height={2 * r} fill="#0b1a5c" opacity={dark} />}
      </g>
      <circle r={r} fill="none" stroke="#e8fbff" strokeWidth={Math.max(1.5, r * 0.02)} opacity={0.8} />
      <circle r={r} fill="none" stroke={NAVY} strokeWidth={Math.max(1.5, r * 0.012)} opacity={0.7} />
      <ellipse cx={-r * 0.42} cy={-r * 0.5} rx={r * 0.26} ry={r * 0.12} fill="#fff" opacity=".28" transform={`rotate(-35 ${-r * 0.42} ${-r * 0.5})`} />
      {mood && (
        <g transform={`translate(0 ${r * 0.05})`}>
          <Face t={t} r={r * 0.9} mood={mood} skin="#2a8fe8" ink={NAVY} seed={6} />
        </g>
      )}
    </g>
  );
};
/** bright space: clear blue with pale stars */
export const Space: React.FC<{t: number; dx?: number}> = ({t, dx = 0}) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill="url(#pSpace)" />
    {[...Array(60)].map((_, i) => {
      const x = (((rnd(i * 4.1) * 2100 + dx * (0.3 + rnd(i) * 0.7)) % 2100) + 2100) % 2100 - 90,
        y = rnd(i * 2.7) * 1080;
      return <Spark key={i} x={x} y={y} r={(4 + rnd(i * 5) * 8) * (0.5 + 0.5 * Math.abs(sn(t, 2 + rnd(i) * 3, rnd(i * 9))))} c="#ffffff" o={0.85} />;
    })}
  </g>
);
export {blink, eo};
