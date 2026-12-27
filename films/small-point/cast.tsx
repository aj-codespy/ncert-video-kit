// The cast and props of "How Can One Small Dot Cost a Fortune?". People and places are painted; numbers, the dot and every prop are drawn here.
import React from 'react';
import {Eye, Glow, Laugh, Pic, Spark, back, blink, cl, eio, eo, fontFamily, hOf, mix, pr, rnd, sc, sn, type P} from '@kit';

export const INK = '#3b1d2a'; // the warm plum-brown outline of the paintings
export const NAVY = '#1d2b5c';
export const GOLD = '#f5c542';
export const PLUM = '#7a2a5e';
export const ROSE = '#ef7fa6';
export const SAFF = '#f39a1e';
export const ROYAL = '#2f56c9';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const fade = (t: number, a: number, b: number, d = 0.3) => cl((t - a) / d) * (1 - cl((t - b) / d));

/* ---------- shared colours ---------- */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="gGold" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".3" stopColor="#ffd95a" />
      <stop offset=".75" stopColor="#e9a51c" />
      <stop offset="1" stopColor="#a8620a" />
    </radialGradient>
    <linearGradient id="gGoldV" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff1a8" />
      <stop offset=".45" stopColor="#f2bd3c" />
      <stop offset="1" stopColor="#a86a12" />
    </linearGradient>
    <linearGradient id="gGoldH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#b5741a" />
      <stop offset=".35" stopColor="#ffe48a" />
      <stop offset=".6" stopColor="#f0b83a" />
      <stop offset="1" stopColor="#9c5f10" />
    </linearGradient>
    <linearGradient id="gPaper" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#fdf7ea" />
      <stop offset="1" stopColor="#efe2c6" />
    </linearGradient>
    <linearGradient id="gWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c98a4b" />
      <stop offset=".5" stopColor="#a5652e" />
      <stop offset="1" stopColor="#6f3d17" />
    </linearGradient>
    <linearGradient id="gIvory" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#e9dcc2" />
      <stop offset=".3" stopColor="#fffaf0" />
      <stop offset="1" stopColor="#e3d2b0" />
    </linearGradient>
    <linearGradient id="gPlum" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#b2468a" />
      <stop offset="1" stopColor="#5e1c47" />
    </linearGradient>
    <linearGradient id="gRoyal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5f86f0" />
      <stop offset="1" stopColor="#1f3c9c" />
    </linearGradient>
    <linearGradient id="gSaff" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffc15a" />
      <stop offset="1" stopColor="#d9700d" />
    </linearGradient>
    <linearGradient id="gRose" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffb3cc" />
      <stop offset="1" stopColor="#d24f80" />
    </linearGradient>
    <linearGradient id="gTeal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7fe0d0" />
      <stop offset="1" stopColor="#1e8d84" />
    </linearGradient>
    <radialGradient id="gPorc" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".7" stopColor="#f6f1ea" />
      <stop offset="1" stopColor="#cfc4b8" />
    </radialGradient>
    <linearGradient id="gSilver" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#c9d0d8" />
      <stop offset="1" stopColor="#8a939e" />
    </linearGradient>
    <radialGradient id="gTea" cx=".4" cy=".4" r=".7">
      <stop offset="0" stopColor="#d99a55" />
      <stop offset="1" stopColor="#8a4d1e" />
    </radialGradient>
    <linearGradient id="gParch" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fbefcf" />
      <stop offset="1" stopColor="#e4c98f" />
    </linearGradient>
    <radialGradient id="gShade">
      <stop offset="0" stopColor="#5a3a40" stopOpacity=".45" />
      <stop offset="1" stopColor="#5a3a40" stopOpacity="0" />
    </radialGradient>
  </defs>
);
/** a soft shadow on the floor */
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 1}) => (
  <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.09} fill="url(#gShade)" stroke="none" opacity={o} />
);

/* ---------- the people: painted poses, faces drawn here ---------- */
export type Mood = 'calm' | 'happy' | 'laugh' | 'shock' | 'sly' | 'worry' | 'shut' | 'smug';
type Face = {e: [P, P]; r: number; brows: boolean; mouth: [number, number, number] | null; blush?: boolean; brow?: string};
type Pose = {k: number; skin: string; f: Face; hand?: P};
const KAP = {skin: '#d99a6c', brow: '#7d6b66'},
  BHA = {skin: '#d2905f'},
  ZOY = {skin: '#d9946a', brow: '#2a1a1a'};
export const POSES = {
  kapoor_sit: {k: 0.95, skin: KAP.skin, hand: [455, 470], f: {e: [[302, 172], [352, 168]], r: 11, brows: true, brow: KAP.brow, mouth: [334, 232, 24], blush: true}},
  kapoor_stand: {k: 0.95, skin: KAP.skin, hand: [60, 330], f: {e: [[372, 168], [432, 168]], r: 12, brows: true, brow: KAP.brow, mouth: [402, 230, 28], blush: true}},
  bhalla_smile: {k: 1, skin: BHA.skin, hand: [900, 440], f: {e: [[466, 152], [551, 152]], r: 13, brows: false, mouth: [510, 256, 34]}},
  bhalla_bow: {k: 1, skin: BHA.skin, hand: [80, 600], f: {e: [[272, 213], [345, 190]], r: 0, brows: false, mouth: null}},
  bhalla_shock: {k: 1, skin: BHA.skin, f: {e: [[374, 108], [452, 131]], r: 14, brows: false, mouth: [392, 228, 30]}},
  zoya_point: {k: 0.8, skin: ZOY.skin, hand: [762, 62], f: {e: [[300, 170], [354, 165]], r: 12, brows: true, brow: ZOY.brow, mouth: [330, 228, 24], blush: true}},
  zoya_sit: {k: 0.8, skin: ZOY.skin, f: {e: [[318, 252], [400, 252]], r: 14, brows: true, brow: ZOY.brow, mouth: [359, 312, 30], blush: true}},
} satisfies Record<string, Pose>;
export type Id = keyof typeof POSES;
const RULER = 1425; // Mr Bhalla standing, in picture pixels
const dims = (id: Id): [number, number] => {
  const W = 1 / sc(id, 1);
  return [W, hOf(id, 1) * W];
};
/** where a pixel of a pose lands on screen; h = how tall Mr Bhalla would stand */
export const at = (id: Id, x: number, y: number, h: number, px: number, py: number, flip = false): P => {
  const [W, H] = dims(id),
    k = (h / RULER) * POSES[id].k;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
const PFace: React.FC<{t: number; id: Id; mood: Mood; lx: number; ly: number; seed: number}> = ({t, id, mood, lx, ly, seed}) => {
  const P = POSES[id] as Pose,
    f = P.f,
    sh = mood === 'shock',
    la = mood === 'laugh',
    sl = mood === 'sly' || mood === 'smug',
    wo = mood === 'worry',
    shut = mood === 'shut' || id === 'bhalla_bow' ? 1 : 0;
  const [a, b] = f.e,
    cx = (a[0] + b[0]) / 2,
    cy = (a[1] + b[1]) / 2,
    ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI,
    gap = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2,
    r = f.r * (sh ? 1.2 : 1);
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${ang})`}>
      {f.blush && [-1, 1].map((d) => <ellipse key={d} cx={d * (gap + r * 0.9)} cy={r * 2.1} rx={r * 0.8} ry={r * 0.5} fill="#f0584a" opacity=".28" />)}
      {[-1, 1].map((d) => (
        <Eye
          key={d}
          x={d * gap}
          y={0}
          r={r}
          ry={r * 1.22}
          lx={lx}
          ly={ly}
          p={sh ? 0.36 : 0.6}
          lid={sl ? 0.45 : 0}
          la={sl ? d * -8 : 0}
          skin={P.skin}
          closed={la || shut ? 1 : blink(t, seed)}
          happy={la || mood === 'smug'}
          brow={f.brows ? [sh ? 0.75 : 0.5, wo ? d * 16 : sl ? d * -10 : d * 4, 0] : null}
          bc={f.brow || '#2a1a1a'}
          line="#2a1420"
        />
      ))}
      {f.mouth &&
        (() => {
          const mx = f.mouth[0] - cx,
            my = f.mouth[1] - cy,
            w = f.mouth[2];
          const R = (-ang * Math.PI) / 180,
            X = mx * Math.cos(R) - my * Math.sin(R),
            Y = mx * Math.sin(R) + my * Math.cos(R);
          const bha = id.startsWith('bhalla');
          if (sh) return <ellipse cx={X} cy={Y} rx={w * 0.26} ry={w * (0.36 + 0.03 * sn(t, 0.4))} fill="#5e1b2a" stroke="#3a0f18" strokeWidth={2} />;
          if (la) return <Laugh x={X} y={Y - w * 0.15} w={w * 1.2} h={w * 0.7} />;
          if (bha && mood !== 'happy') return null;
          if (wo) return <path d={`M${X - w / 2} ${Y}q${w / 6} ${-w / 5} ${w / 3} 0t${w / 3} 0t${w / 3} 0`} stroke="#7a2a30" strokeWidth={w * 0.13} fill="none" strokeLinecap="round" />;
          const bend = mood === 'happy' || mood === 'smug' ? 0.45 : sl ? 0.3 : 0.25;
          return (
            <path
              d={sl ? `M${X - w / 2} ${Y + w * 0.05}Q${X} ${Y + w * bend} ${X + w / 2} ${Y - w * 0.18}` : `M${X - w / 2} ${Y}Q${X} ${Y + w * bend} ${X + w / 2} ${Y}`}
              stroke="#8a2f3a"
              strokeWidth={w * 0.14}
              fill="none"
              strokeLinecap="round"
            />
          );
        })()}
    </g>
  );
};
/** one of the painted people. x, y = between the feet; h = how tall Mr Bhalla would stand here */
export const Who: React.FC<{t: number; id: Id; x: number; y: number; h: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; a?: number; o?: number; seed?: number; sq?: number; shadow?: boolean}> = ({
  t,
  id,
  x,
  y,
  h,
  mood = 'calm',
  lx = 0,
  ly = 0,
  flip,
  a = 0,
  o = 1,
  seed = 0.3,
  sq = 0,
  shadow = true,
}) => {
  if (o <= 0) return null;
  const [W, H] = dims(id),
    k = (h / RULER) * POSES[id].k,
    bare = POSES[id].f.r === 0,
    br = sn(t, 3.1, seed) * 0.005;
  return (
    <g opacity={cl(o)}>
      {shadow && <Shade x={x} y={y} w={W * k * 0.9} />}
      <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.3, seed) * 0.6}) scale(${(flip ? -k : k) * (1 + sq * 0.5)} ${k * (1 + br - sq)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        {!bare && <PFace t={t} id={id} mood={mood} lx={flip ? -lx : lx} ly={ly} seed={seed} />}
      </g>
    </g>
  );
};

/* ---------- Dot: the decimal point, a little gold hero ---------- */
export const Dot: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood; lx?: number; ly?: number; o?: number; legs?: boolean; wink?: number; a?: number}> = ({
  t,
  x,
  y,
  r,
  mood = 'happy',
  lx = 0,
  ly = 0,
  o = 1,
  legs,
  wink = 0,
  a = 0,
}) => {
  if (o <= 0 || r <= 0.5) return null;
  const sh = mood === 'shock',
    s = r / 50;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <Glow x={0} y={0} r={120} c="#ffe68a" o={0.55 + 0.15 * sn(t, 1.3)} />
      {legs && (
        <g stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none">
          <path d={`M-16 40L${-20 + sn(t, 0.5) * 3} 74`} />
          <path d={`M16 40L${20 - sn(t, 0.5) * 3} 74`} />
          <path d="M-31 76H-12M12 76H31" strokeWidth={10} stroke="#8a2f3a" />
        </g>
      )}
      <circle r={50} fill="url(#gGold)" stroke={INK} strokeWidth={4} />
      <ellipse cx={-17} cy={-24} rx={15} ry={8} fill="#fff" opacity=".85" transform="rotate(-30 -17 -24)" />
      <path d="M30 26A40 40 0 0 1 4 44" stroke="#fff3b8" strokeWidth={4} fill="none" strokeLinecap="round" opacity=".7" />
      {[-1, 1].map((d) => (
        <Eye
          key={d}
          x={d * 15}
          y={-4}
          r={sh ? 11 : 9}
          ry={sh ? 14 : 11.5}
          lx={lx}
          ly={ly}
          p={sh ? 0.38 : 0.62}
          skin="#f7c94a"
          closed={mood === 'laugh' || (d > 0 && wink > 0.5) ? 1 : blink(t, x * 0.01)}
          happy={mood === 'laugh' || (d > 0 && wink > 0.5)}
          lid={mood === 'sly' ? 0.45 : 0}
          brow={[sh ? 0.8 : 0.5, mood === 'worry' ? d * 16 : mood === 'sly' ? d * -12 : d * 4, 0]}
          bc={INK}
          line={INK}
        />
      ))}
      {sh ? (
        <ellipse cy={22} rx={6} ry={8} fill="#6b1d2a" />
      ) : mood === 'laugh' ? (
        <Laugh x={0} y={14} w={26} h={16} />
      ) : mood === 'worry' ? (
        <path d="M-10 24q5 -6 10 0t10 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      ) : (
        <path d={mood === 'sly' ? 'M-11 20Q2 30 13 16' : 'M-12 17Q0 30 12 17'} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 27} cy={12} rx={7} ry={4} fill="#ff7a5a" opacity=".45" />
      ))}
    </g>
  );
};
/** the little reception desk that Dot sits on: the decimal point's place */
export const Desk: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <Shade x={0} y={2} w={250} />
      <path d="M-100 0V-120H100V0Z" fill="url(#gWood)" />
      <rect x={-84} y={-104} width={168} height={88} rx={6} fill="none" stroke="#f5c542" strokeWidth={4} />
      <path d="M-118 -120H118L110 -140H-110Z" fill="url(#gGoldV)" />
      <circle cx={0} cy={-60} r={16} fill="url(#gGold)" strokeWidth={3} />
    </g>
  );

/* ---------- digit guests: a digit with eyes, legs and a suitcase ---------- */
export const DCOL: Record<string, [string, string]> = {
  royal: ['url(#gRoyal)', '#18307a'],
  plum: ['url(#gPlum)', '#4a1238'],
  saff: ['url(#gSaff)', '#8f4708'],
  rose: ['url(#gRose)', '#8f2a55'],
  teal: ['url(#gTeal)', '#0f5550'],
  gold: ['url(#gGoldV)', '#7a4a08'],
};
export const Guest: React.FC<{
  t: number;
  ch: string;
  x: number;
  y: number;
  h: number;
  col?: keyof typeof DCOL;
  mood?: Mood;
  go?: number;
  bag?: boolean;
  seed?: number;
  lx?: number;
  ly?: number;
  o?: number;
  up?: number;
  a?: number;
  tip?: number;
}> = ({t, ch, x, y, h, col = 'royal', mood = 'calm', go = 0, bag = true, seed = 0, lx = 0, ly = 0, o = 1, up = 0, a = 0, tip = 0}) => {
  if (o <= 0 || h <= 1) return null;
  const fs = h / 0.72,
    leg = h * 0.26 + tip,
    ph = (t * 2.4 + rnd(seed)) * Math.PI * 2,
    bob = go ? Math.abs(Math.sin(ph)) * h * 0.04 * go : Math.abs(sn(t, 2.2, rnd(seed))) * h * 0.012,
    by = -leg - bob - up,
    wd = ch === '1' ? h * 0.42 : h * 0.62,
    [fill, dark] = DCOL[col],
    e = h * 0.085,
    sh = mood === 'shock';
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a})`}>
      <Shade x={0} y={0} w={wd * 1.5} o={1 - cl(up / 200)} />
      <g stroke={INK} strokeWidth={h * 0.045} strokeLinecap="round" fill="none">
        {[-1, 1].map((d) => {
          const sw = Math.sin(ph + (d > 0 ? Math.PI : 0)) * h * 0.1 * go;
          return <path key={d} d={`M${d * wd * 0.22} ${by + 4}Q${d * wd * 0.24 + sw * 0.5} ${by / 2} ${d * wd * 0.24 + sw} ${-up - Math.max(0, Math.cos(ph + (d > 0 ? Math.PI : 0))) * h * 0.04 * go}`} />;
        })}
        {[-1, 1].map((d) => {
          const sw = Math.sin(ph + (d > 0 ? Math.PI : 0)) * h * 0.1 * go;
          return <path key={'f' + d} d={`M${d * wd * 0.24 + sw - h * 0.03} ${-up}h${h * 0.13}`} stroke="#8a2f3a" strokeWidth={h * 0.075} />;
        })}
      </g>
      <g transform={`translate(0 ${by})`}>
        <text
          textAnchor="middle"
          y={0}
          fontFamily={fontFamily}
          fontWeight={800}
          fontSize={fs}
          fill={fill}
          stroke={INK}
          strokeWidth={h * 0.05}
          strokeLinejoin="round"
          paintOrder="stroke"
        >
          {ch}
        </text>
        <text textAnchor="middle" x={-h * 0.03} y={-h * 0.03} fontFamily={fontFamily} fontWeight={800} fontSize={fs} fill="#fff" opacity={0.18} style={{mixBlendMode: 'screen'}}>
          {ch}
        </text>
        {[-1, 1].map((d) => (
          <Eye
            key={d}
            x={d * e * 1.15 + (ch === '1' ? h * 0.02 : 0)}
            y={-h * 0.72}
            r={e * (sh ? 1.15 : 1)}
            ry={e * 1.25 * (sh ? 1.15 : 1)}
            lx={lx}
            ly={ly}
            p={sh ? 0.36 : 0.6}
            skin={dark}
            closed={mood === 'laugh' || mood === 'shut' ? 1 : blink(t, seed * 1.7)}
            happy={mood === 'laugh'}
            lid={mood === 'sly' ? 0.45 : 0}
            brow={[sh ? 0.8 : 0.45, mood === 'worry' ? d * 16 : mood === 'sly' ? d * -12 : d * 5, 0]}
            bc={INK}
            line={INK}
          />
        ))}
        {sh ? (
          <ellipse cx={ch === '1' ? h * 0.02 : 0} cy={-h * 0.53} rx={e * 0.45} ry={e * 0.6} fill="#2a0f18" />
        ) : (
          <path
            d={`M${-e * 0.8 + (ch === '1' ? h * 0.02 : 0)} ${-h * 0.56}q${e * 0.8} ${mood === 'worry' ? -e * 0.6 : e * 0.7} ${e * 1.6} 0`}
            stroke="#fff"
            strokeWidth={h * 0.025}
            fill="none"
            strokeLinecap="round"
          />
        )}
        {bag && (
          <g transform={`translate(${wd * 0.5 + h * 0.06} ${-h * 0.08}) rotate(${go ? Math.sin(ph) * 6 : sn(t, 2.2) * 2})`} stroke={INK} strokeWidth={h * 0.03} strokeLinejoin="round">
            <path d={`M${-h * 0.1} ${-h * 0.42}Q${-h * 0.02} ${-h * 0.36} 0 ${-h * 0.25}`} fill="none" strokeLinecap="round" strokeWidth={h * 0.04} />
            <path d={`M${-h * 0.06} ${-h * 0.2}v${-h * 0.05}h${h * 0.12}v${h * 0.05}`} fill="none" />
            <rect x={-h * 0.13} y={-h * 0.2} width={h * 0.26} height={h * 0.2} rx={h * 0.03} fill="url(#gSaff)" />
            <path d={`M${-h * 0.13} ${-h * 0.1}h${h * 0.26}`} stroke="#fff3b0" strokeWidth={h * 0.02} />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---------- rooms: a door that gets grander or smaller ---------- */
export const Room: React.FC<{x: number; y: number; h: number; lvl: number; open?: number; label?: string; ls?: number; o?: number; glow?: number}> = ({
  x,
  y,
  h,
  lvl,
  open = 0,
  label,
  ls = 40,
  o = 1,
  glow = 0,
}) => {
  if (o <= 0 || h <= 1) return null;
  const w = h * (lvl >= 3 ? 0.62 : lvl === 2 ? 0.58 : 0.5),
    s = h / 400,
    arch = lvl >= 1,
    top = arch ? -h + w * 0.5 : -h,
    leaf = (d: number) => {
      const lw = (w / 2 - 14 * s) * (1 - open * 0.8);
      return (
        <g key={d}>
          <path
            d={`M${d * 0} ${-4 * s}V${top + 10 * s}${arch ? `A${w / 2 - 14 * s} ${w / 2 - 14 * s} 0 0 ${d > 0 ? 1 : 0} ${d * (w / 2 - 14 * s)} ${top + w * 0.02 + (w / 2 - 14 * s) * 0.0}` : `H${d * (w / 2 - 14 * s)}`}`}
            fill="none"
            stroke="none"
          />
          <rect x={d > 0 ? 0 : -lw} y={top + (arch ? w * 0.06 : 12 * s)} width={lw} height={-top - (arch ? w * 0.06 : 12 * s) - 4 * s} fill={lvl >= 2 ? 'url(#gRoyal)' : 'url(#gIvory)'} stroke={INK} strokeWidth={3 * s + 1} />
          <rect x={d > 0 ? lw * 0.18 : -lw * 0.82} y={top + h * 0.22} width={lw * 0.64} height={h * 0.28} rx={6 * s} fill="none" stroke={GOLD} strokeWidth={4 * s + 1} />
          <rect x={d > 0 ? lw * 0.18 : -lw * 0.82} y={-h * 0.36} width={lw * 0.64} height={h * 0.24} rx={6 * s} fill="none" stroke={GOLD} strokeWidth={4 * s + 1} />
          <circle cx={d * lw * 0.12} cy={-h * 0.45} r={8 * s + 2} fill="url(#gGold)" stroke={INK} strokeWidth={2} />
        </g>
      );
    };
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y})`}>
      <Shade x={0} y={0} w={w * 1.5} />
      {glow > 0 && <Glow x={0} y={-h * 0.5} r={h * 0.9} c="#fff0a0" o={glow} />}
      <clipPath id={`rm${Math.round(x)}_${Math.round(h)}`}>
        <path d={arch ? `M${-w / 2 + 12 * s} 0V${top}A${w / 2 - 12 * s} ${w / 2 - 12 * s} 0 0 1 ${w / 2 - 12 * s} ${top}V0Z` : `M${-w / 2 + 12 * s} 0V${top + 12 * s}H${w / 2 - 12 * s}V0Z`} />
      </clipPath>
      <path
        d={arch ? `M${-w / 2 - 14 * s} 0V${top}A${w / 2 + 14 * s} ${w / 2 + 14 * s} 0 0 1 ${w / 2 + 14 * s} ${top}V0Z` : `M${-w / 2 - 10 * s} 0V${top - 4 * s}H${w / 2 + 10 * s}V0Z`}
        fill="url(#gGoldH)"
        stroke={INK}
        strokeWidth={4 * s + 1}
      />
      <g clipPath={`url(#rm${Math.round(x)}_${Math.round(h)})`}>
        <rect x={-w} y={-h * 1.2} width={2 * w} height={h * 1.3} fill="#fff3c4" />
        <Glow x={0} y={-h * 0.4} r={h * 0.6} c="#ffd76a" o={0.8} />
        {leaf(-1)}
        {leaf(1)}
      </g>
      {lvl >= 2 &&
        [-1, 1].map((d) => (
          <g key={d}>
            <rect x={d * (w / 2 + 24 * s) - 14 * s} y={top - 10 * s} width={28 * s} height={-top + 10 * s} fill="url(#gIvory)" stroke={INK} strokeWidth={3 * s + 1} />
            <rect x={d * (w / 2 + 24 * s) - 22 * s} y={top - 26 * s} width={44 * s} height={18 * s} fill="url(#gGoldV)" stroke={INK} strokeWidth={3 * s + 1} />
          </g>
        ))}
      {lvl >= 3 && (
        <g>
          <path d={`M${-w * 0.28} ${top - w * 0.5}Q0 ${top - w * 0.95} ${w * 0.28} ${top - w * 0.5}`} fill="url(#gGoldV)" stroke={INK} strokeWidth={4 * s + 1} />
          <circle cx={0} cy={top - w * 0.75} r={22 * s} fill="url(#gGold)" stroke={INK} strokeWidth={3 * s + 1} />
          <path d={`M${-44 * s} ${top - w * 0.95}l${14 * s} ${-40 * s}l${14 * s} ${26 * s}l${16 * s} ${-36 * s}l${16 * s} ${36 * s}l${14 * s} ${-26 * s}l${14 * s} ${40 * s}Z`} fill="url(#gGoldV)" stroke={INK} strokeWidth={3 * s + 1} strokeLinejoin="round" />
        </g>
      )}
      {label && <Plate x={0} y={top - (lvl >= 3 ? w * 0.42 : lvl >= 1 ? 40 * s + ls * 0.9 : 30 * s + ls * 0.8)} s={ls} text={label} />}
    </g>
  );
};
/** a brass name plate */
export const Plate: React.FC<{x: number; y: number; s?: number; text: string; o?: number; c?: string; fg?: string}> = ({x, y, s = 40, text, o = 1, c = 'url(#gGoldV)', fg = NAVY}) => {
  if (o <= 0) return null;
  const w = [...text].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[I1.,: ]/.test(ch) ? 0.38 : 0.74), 0) * s + s * 1.1;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.64} rx={s * 0.3} fill={c} stroke={INK} strokeWidth={Math.max(2, s * 0.08)} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {text}
      </text>
    </g>
  );
};

/* ---------- words: a white card with navy letters, no outline on small words ---------- */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; text: string; c?: string; fg?: string; tail?: number; r?: number}> = ({
  t,
  a,
  b = 1e9,
  x,
  y,
  s = 70,
  text,
  c = '#fffaf0',
  fg = NAVY,
  tail,
  r = 0,
}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, eio)),
    w = [...text].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[I1.,: ']/.test(ch) ? 0.38 : /[a-z]/.test(ch) ? 0.62 : 0.74), 0) * s + s * 1.2,
    h = s * 1.7;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.2, x * 0.001) * 4}) rotate(${r}) scale(${Math.max(0, p)})`}>
      {tail !== undefined && <path d={`M${tail - s * 0.35} ${h / 2 - 4}L${tail + s * 0.1} ${h / 2 + s * 0.7}L${tail + s * 0.45} ${h / 2 - 4}Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.32} fill={c} stroke={INK} strokeWidth={5} />
      {tail !== undefined && <rect x={tail - s * 0.33} y={h / 2 - 9} width={s * 0.76} height={10} fill={c} />}
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {text}
      </text>
    </g>
  );
};
/** big gold words with a white edge (bright film) */
export const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; text: string; c?: string; edge?: string; r?: number}> = ({
  t,
  a,
  b = 1e9,
  x,
  y,
  s = 110,
  text,
  c = NAVY,
  edge = '#ffffff',
  r = 0,
}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.2, b, eio));
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 4}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${Math.max(0, p)})`}>
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={edge} strokeWidth={s * 0.16} strokeLinejoin="round" paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

/* ---------- props ---------- */
/** a porcelain teacup on its saucer; tilt turns the cup, lift raises it off the saucer */
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; tilt?: number; lift?: number; tea?: number; steam?: number; saucer?: boolean}> = ({
  t,
  x,
  y,
  s = 1,
  tilt = 0,
  lift = 0,
  tea = 1,
  steam = 1,
  saucer = true,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    {saucer && (
      <g>
        <ellipse cx={0} cy={6} rx={70} ry={16} fill="url(#gPorc)" />
        <ellipse cx={0} cy={2} rx={58} ry={11} fill="none" stroke={GOLD} strokeWidth={3} />
      </g>
    )}
    <g transform={`translate(0 ${-lift}) rotate(${tilt} 0 -30)`}>
      <path d="M38 -44Q66 -46 62 -26Q58 -10 30 -12" fill="none" strokeWidth={9} stroke={INK} />
      <path d="M38 -44Q66 -46 62 -26Q58 -10 30 -12" fill="none" strokeWidth={4.5} stroke="#fbf6ee" />
      <path d="M-44 -54Q-42 -4 0 0Q42 -4 44 -54Z" fill="url(#gPorc)" />
      <path d="M-36 -32Q-16 -22 0 -26Q18 -22 36 -34" fill="none" stroke={ROSE} strokeWidth={5} />
      {[-22, 0, 22].map((d) => (
        <circle key={d} cx={d} cy={-27 + Math.abs(d) * 0.1} r={5} fill={ROSE} stroke="none" />
      ))}
      <ellipse cx={0} cy={-54} rx={44} ry={10} fill="#f6efe4" />
      {tea > 0 && <ellipse cx={0} cy={-53 + (1 - tea) * 6} rx={38 * (0.6 + 0.4 * tea)} ry={7 * (0.6 + 0.4 * tea)} fill="url(#gTea)" stroke="none" />}
      <ellipse cx={0} cy={-54} rx={44} ry={10} fill="none" stroke={GOLD} strokeWidth={3} />
    </g>
    {steam > 0 &&
      [0, 1, 2].map((i) => {
        const q = (t * 0.45 + i / 3) % 1;
        return (
          <path
            key={i}
            d={`M${-16 + i * 16} ${-62 - lift - q * 70}q${10 * sn(t, 1.6, i * 0.3)} -14 0 -28t0 -26`}
            stroke="#ffffff"
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
            opacity={steam * 0.7 * Math.sin(q * Math.PI)}
          />
        );
      })}
  </g>
);

/** the hotel bill. amount is printed large on the TOTAL line */
export const Bill: React.FC<{t: number; x: number; y: number; s?: number; a?: number; amount: string; col?: string; gold?: number; o?: number; len?: number}> = ({
  t,
  x,
  y,
  s = 1,
  a = 0,
  amount,
  col = NAVY,
  gold = 0,
  o = 1,
  len = 1,
}) => {
  if (o <= 0) return null;
  const H = 560 * len;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <rect x={-196} y={-H / 2 + 14} width={400} height={H} rx={8} fill="#3b1d2a" opacity={0.18} />
      <path
        d={`M-200 ${-H / 2}H200V${H / 2 - 10}${[...Array(10)].map((_, i) => `l-20 10l-20 -10`).join('')}Z`}
        fill="url(#gPaper)"
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <rect x={-200} y={-H / 2} width={400} height={66} fill={PLUM} />
      <path d={`M-200 ${-H / 2 + 66}H200`} stroke={GOLD} strokeWidth={6} />
      <text textAnchor="middle" y={-H / 2 + 46} fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#ffe8a8">
        TEA LOUNGE
      </text>
      {len > 0.6 && (
        <g fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#7a6a70">
          <text x={-168} y={-H / 2 + 130}>
            1 tea
          </text>
          <rect x={-168} y={-H / 2 + 160} width={300} height={12} rx={6} fill="#e7dccb" />
          <rect x={-168} y={-H / 2 + 196} width={220} height={12} rx={6} fill="#e7dccb" />
          <path d={`M-170 ${-H / 2 + 238}H170`} stroke="#b8a892" strokeWidth={4} strokeDasharray="12 10" />
        </g>
      )}
      <text x={-168} y={H / 2 - 142} fontFamily={fontFamily} fontWeight={800} fontSize={32} fill="#7a6a70">
        TOTAL
      </text>
      {gold > 0 && <Glow x={0} y={H / 2 - 70} r={200} c="#ffe27a" o={gold * (0.6 + 0.2 * sn(t, 0.8))} />}
      <text textAnchor="middle" x={0} y={H / 2 - 50} fontFamily={fontFamily} fontWeight={800} fontSize={80} fill={col} {...(amount.length > 7 ? {textLength: 360, lengthAdjust: 'spacingAndGlyphs'} : {})}>
        {amount}
      </text>
    </g>
  );
};

/** a gold one-rupee coin seen face on, cut into n slices that drift apart by `split` */
export const Rupee: React.FC<{x: number; y: number; r: number; n?: number; split?: number; hi?: number; o?: number; label?: boolean; spin?: number}> = ({x, y, r, n = 1, split = 0, hi = -1, o = 1, label = true, spin = 0}) => {
  if (o <= 0) return null;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={r * 1.08} rx={r * 0.9} ry={r * 0.1} fill="#5a3a40" opacity={0.25} />
      <g transform={`rotate(${spin})`}>
      {[...Array(n)].map((_, i) => {
        const a0 = (i / n) * Math.PI * 2 - Math.PI / 2,
          a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2,
          m = (a0 + a1) / 2,
          dx = Math.cos(m) * split * r * 0.35 * (i === hi ? 2.2 : 1),
          dy = Math.sin(m) * split * r * 0.35 * (i === hi ? 2.2 : 1);
        const d = n === 1 ? '' : `M0 0L${Math.cos(a0) * r} ${Math.sin(a0) * r}A${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r}Z`;
        return (
          <g key={i} transform={`translate(${dx} ${dy})`}>
            {n === 1 ? (
              <circle r={r} fill="url(#gGold)" stroke={INK} strokeWidth={Math.max(3, r * 0.03)} />
            ) : (
              <path d={d} fill={i === hi ? '#fff2a0' : 'url(#gGold)'} stroke={INK} strokeWidth={Math.max(2.5, r * 0.025)} strokeLinejoin="round" />
            )}
          </g>
        );
      })}
      {n === 1 && <circle r={r * 0.84} fill="none" stroke="#b97a14" strokeWidth={r * 0.04} strokeDasharray={`${r * 0.05} ${r * 0.05}`} />}
      {n === 1 && label && (
        <text textAnchor="middle" y={r * 0.3} fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.85} fill="#9a5c0c">
          ₹1
        </text>
      )}
      </g>
      {n === 1 && <ellipse cx={-r * 0.4} cy={-r * 0.48} rx={r * 0.28} ry={r * 0.12} fill="#fff" opacity={0.6} transform={`rotate(-35 ${-r * 0.4} ${-r * 0.48})`} />}
    </g>
  );
};
/** a stack of n small coins, standing on y */
export const Stack: React.FC<{x: number; y: number; n: number; r?: number; h?: number; c?: 'gold' | 'silver'}> = ({x, y, n, r = 46, h = 9, c = 'gold'}) => (
  <g transform={`translate(${x} ${y})`}>
    <Shade x={0} y={4} w={r * 3} />
    {[...Array(Math.max(0, Math.floor(n)))].map((_, i) => (
      <g key={i} transform={`translate(${(rnd(i * 3.1) - 0.5) * 4} ${-i * h})`}>
        <ellipse cy={0} rx={r} ry={r * 0.32} fill={c === 'gold' ? '#c07c12' : '#8a939e'} stroke={INK} strokeWidth={2} />
        <rect x={-r} y={-h * 0.9} width={r * 2} height={h * 0.9} fill={c === 'gold' ? '#e8a929' : '#b8c0ca'} />
        <ellipse cy={-h * 0.9} rx={r} ry={r * 0.32} fill={c === 'gold' ? 'url(#gGold)' : 'url(#gSilver)'} stroke={INK} strokeWidth={2} />
      </g>
    ))}
  </g>
);
/** a little brass padlock */
export const Lock: React.FC<{x: number; y: number; s?: number; o?: number; shut?: number}> = ({x, y, s = 1, o = 1, shut = 1}) =>
  o <= 0 ? null : (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <path d={`M-16 ${-6 - (1 - shut) * 14}V-24A16 16 0 0 1 16 -24V${-6 - (1 - shut) * 2}`} fill="none" stroke="#8a939e" strokeWidth={9} />
      <path d={`M-16 ${-6 - (1 - shut) * 14}V-24A16 16 0 0 1 16 -24V${-6 - (1 - shut) * 2}`} fill="none" stroke="#e5e9ee" strokeWidth={4} />
      <rect x={-26} y={-8} width={52} height={42} rx={8} fill="url(#gGoldV)" />
      <circle cx={0} cy={9} r={6} fill={INK} stroke="none" />
      <rect x={-2.5} y={10} width={5} height={12} fill={INK} stroke="none" />
    </g>
  );
/** a tick in a green circle */
export const Tick: React.FC<{t: number; a: number; x: number; y: number; s?: number}> = ({t, a, x, y, s = 40}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.3, back);
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <circle r={s} fill="#2fae6a" stroke="#fff" strokeWidth={s * 0.12} />
      <path d={`M${-s * 0.45} ${0}L${-s * 0.12} ${s * 0.32}L${s * 0.48} ${-s * 0.34}`} stroke="#fff" strokeWidth={s * 0.22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
/** a curved arrow drawn as a path, from (x0,y0) to (x1,y1) bending by `bend` */
export const Hop: React.FC<{x0: number; y0: number; x1: number; y1: number; bend?: number; p?: number; c?: string; w?: number}> = ({x0, y0, x1, y1, bend = -80, p = 1, c = SAFF, w = 12}) => {
  if (p <= 0) return null;
  const mx = (x0 + x1) / 2,
    my = (y0 + y1) / 2 + bend,
    q = (u: number): P => [mix(mix(x0, mx, u), mix(mx, x1, u), u), mix(mix(y0, my, u), mix(my, y1, u), u)];
  const pts = [...Array(21)].map((_, i) => q((i / 20) * p));
  const [ex, ey] = pts[20],
    [px, py] = pts[19],
    an = Math.atan2(ey - py, ex - px);
  return (
    <g>
      <path d={'M' + pts.map((v) => v.join(' ')).join('L')} stroke={INK} strokeWidth={w + 8} fill="none" strokeLinecap="round" />
      <path d={'M' + pts.map((v) => v.join(' ')).join('L')} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />
      <path transform={`translate(${ex} ${ey}) rotate(${(an * 180) / Math.PI})`} d={`M${w * 2.2} 0L${-w * 1.2} ${-w * 1.9}L${-w * 1.2} ${w * 1.9}Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};
/** a ×10 tag, stamped */
export const Ten: React.FC<{t: number; a: number; x: number; y: number; s?: number; text?: string; c?: string}> = ({t, a, x, y, s = 60, text = '×10', c = SAFF}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.3, back),
    w = s * (text.length * 0.66 + 0.9);
  return (
    <g transform={`translate(${x} ${y}) scale(${(2 - p) * p}) rotate(${-6 + sn(t, 2.7, x * 0.01) * 2})`}>
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.5} fill={c} stroke={INK} strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="#fff">
        {text}
      </text>
    </g>
  );
};
/** sunlight falling through tall windows */
export const Shafts: React.FC<{t: number; x: number; y: number; n?: number; a?: number; o?: number; w?: number; len?: number}> = ({t, x, y, n = 4, a = 28, o = 0.22, w = 120, len = 1500}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={o * (0.85 + 0.15 * sn(t, 5.3))}>
    <defs>
      <linearGradient id="gShaft" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff6d8" stopOpacity=".9" />
        <stop offset="1" stopColor="#fff6d8" stopOpacity="0" />
      </linearGradient>
    </defs>
    {[...Array(n)].map((_, i) => (
      <rect key={i} x={x + i * w * 2.4} y={y} width={w * (0.7 + 0.5 * rnd(i))} height={len} fill="url(#gShaft)" transform={`rotate(${-a} ${x + i * w * 2.4} ${y})`} />
    ))}
  </g>
);
/** sparkle that runs over gold */
export const Gleam: React.FC<{t: number; x: number; y: number; r?: number; a?: number; per?: number}> = ({t, x, y, r = 40, a = 0, per = 2.4}) => {
  const q = ((t - a) % per) / per,
    k = Math.sin(cl(q / 0.25) * Math.PI);
  return k <= 0.01 ? null : <Spark x={x} y={y} r={r * k} c="#fffbe6" />;
};
export {eo, rnd};
