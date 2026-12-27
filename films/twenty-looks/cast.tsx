// The cast, props and sets of "How Do You Find One Book in a Million?". People and places are painted; every prop is drawn here so it can act.
import React from 'react';
import {Glow, KFace, Pic, Txt, back, blink, cl, ei, eo, fontFamily, hOf, mix, mixc, pr, rnd, sn, wd, LE, type Mood, type P} from '@kit';

export const INK = '#3b1630'; // the plum-brown outline the paintings use
export const PLUM = '#7d2e6e',
  HONEY = '#f2b32e',
  PEACH = '#ffb48a',
  ROBIN = '#8fd3e0',
  IVORY = '#fff7e6',
  TOMATO = '#e8503a';

/* ---------- the binary search the film shows: every number on screen comes from here ---------- */
export const TARGET = 731406;
export const STEPS: {lo: number; hi: number; mid: number; res: 'small' | 'big' | 'found'}[] = (() => {
  const out: {lo: number; hi: number; mid: number; res: 'small' | 'big' | 'found'}[] = [];
  let lo = 1,
    hi = 1000000;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2),
      res = mid === TARGET ? 'found' : mid < TARGET ? 'small' : 'big';
    out.push({lo, hi, mid, res});
    if (res === 'found') break;
    if (res === 'small') lo = mid + 1;
    else hi = mid - 1;
  }
  return out;
})(); // 20 steps: 500000, 750000, 625000 ... 731406
export const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

/* ---------- Lal's count: book 1, 2, 3 on the words of line 1, then steadily on to 219 on the last line ---------- */
export const lalBook = (t: number) => {
  const a = wd(1, 'one', 2),
    b = wd(1, 'two', 2),
    c = wd(1, 'three'),
    z = wd(14, 'nineteen');
  if (t < a) return 0;
  if (t > LE(14) + 3) return 220;
  if (t < b) return 1;
  if (t < c) return 2;
  return Math.min(219, 3 + Math.floor(((t - c) / (z - c)) * 216));
};

/* ---------- shaded paints; put one <Paint/> in every scene ---------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff1a8" />
      <stop offset=".45" stopColor="#f2b32e" />
      <stop offset="1" stopColor="#a8650e" />
    </linearGradient>
    <linearGradient id="pGoldH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fff1a8" />
      <stop offset=".5" stopColor="#f2b32e" />
      <stop offset="1" stopColor="#b8701a" />
    </linearGradient>
    <linearGradient id="pPlum" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#c45aa8" />
      <stop offset=".55" stopColor="#8a3478" />
      <stop offset="1" stopColor="#5a1f50" />
    </linearGradient>
    <radialGradient id="pPorc" cx=".32" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#fbf1e2" />
      <stop offset="1" stopColor="#d9c3ad" />
    </radialGradient>
    <linearGradient id="pPorcH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".55" stopColor="#f6ead8" />
      <stop offset="1" stopColor="#cdb59c" />
    </linearGradient>
    <radialGradient id="pTea" cx=".4" cy=".4" r=".7">
      <stop offset="0" stopColor="#d98a4a" />
      <stop offset="1" stopColor="#8a4a1e" />
    </radialGradient>
    <linearGradient id="pCream" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf6" />
      <stop offset="1" stopColor="#f3e2c2" />
    </linearGradient>
    <linearGradient id="pRed" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff8a6a" />
      <stop offset=".5" stopColor="#e8503a" />
      <stop offset="1" stopColor="#a52a22" />
    </linearGradient>
    <linearGradient id="pSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#c9d6de" />
      <stop offset="1" stopColor="#7f94a2" />
    </linearGradient>
    <linearGradient id="pSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7cc6ee" />
      <stop offset="1" stopColor="#dff3fb" />
    </linearGradient>
    <linearGradient id="pIce" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f4feff" />
      <stop offset="1" stopColor="#a8e2f2" />
    </linearGradient>
  </defs>
);

/* ---------- people: painted poses with drawn faces ---------- */
type PoseId = 'queen_sit' | 'queen_demand' | 'queen_read' | 'lal_look' | 'lal_walk' | 'bina_skate' | 'bina_stop' | 'bina_give';
const POSE: Record<PoseId, {m: number; ax: number; ay: number}> = {
  queen_sit: {m: 0.72, ax: 320, ay: 1222},
  queen_demand: {m: 0.8, ax: 380, ay: 1286},
  queen_read: {m: 0.8, ax: 300, ay: 1252},
  lal_look: {m: 1, ax: 270, ay: 1192},
  lal_walk: {m: 1, ax: 300, ay: 1292},
  bina_skate: {m: 0.92, ax: 700, ay: 1220},
  bina_stop: {m: 0.92, ax: 520, ay: 1278},
  bina_give: {m: 0.92, ax: 400, ay: 1028},
};
const RULER = 1305; // lal_walk: `h` is how tall Lal stands on screen
const kOf = (id: PoseId, h: number) => (h / RULER) * POSE[id].m;
/** where a pixel of a pose lands on screen */
export const pt = (id: PoseId, x: number, y: number, h: number, px: number, py: number, flip = false): P => {
  const k = kOf(id, h),
    p = POSE[id];
  return [x + (flip ? -1 : 1) * (px - p.ax) * k, y + (py - p.ay) * k];
};

const QSKIN = '#d18c5f',
  BSKIN = '#d7925f';
const LalEyes: React.FC<{t: number; at: [P, P]; r: number; mood: Mood; lx: number; ly: number; seed: number}> = ({t, at, r, mood, lx, ly, seed}) => {
  const shut = mood === 'happy' || mood === 'laugh' ? 1 : blink(t, seed),
    big = mood === 'shock' ? 1.3 : 1,
    lid = mood === 'sly' ? 0.45 : mood === 'worry' ? 0.25 : 0;
  return (
    <g>
      {at.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {shut > 0.6 ? (
            <path d={`M${-r} 0Q0 ${mood === 'happy' || mood === 'laugh' ? -r * 0.9 : r * 0.5} ${r} 0`} stroke="#2a1a22" strokeWidth={r * 0.32} fill="none" strokeLinecap="round" />
          ) : (
            <g>
              <ellipse rx={r * big} ry={r * 1.15 * big} fill="#fffaf0" stroke="#5a3a3a" strokeWidth={r * 0.14} />
              <circle cx={lx * r * 0.45} cy={ly * r * 0.45} r={r * 0.58} fill="#2a2040" />
              <circle cx={lx * r * 0.45 + r * 0.2} cy={ly * r * 0.45 - r * 0.24} r={r * 0.18} fill="#fff" />
              {lid > 0 && <path d={`M${-r * 1.2} ${-r * 1.3}H${r * 1.2}V${-r * 1.15 + r * 2.3 * lid}Q0 ${-r * 0.9 + r * 2.3 * lid} ${-r * 1.2} ${-r * 1.15 + r * 2.3 * lid}Z`} fill="#efc3a2" stroke="#5a3a3a" strokeWidth={r * 0.12} />}
            </g>
          )}
        </g>
      ))}
      {/* the shine of the glass stays over the eyes */}
      {at.map(([x, y], i) => (
        <path key={'g' + i} d={`M${x - r * 1.6} ${y + r * 0.6}L${x - r * 0.4} ${y - r * 1.6}`} stroke="#fff" strokeWidth={r * 0.5} opacity={0.35} strokeLinecap="round" />
      ))}
    </g>
  );
};
const ProfileFace: React.FC<{t: number; mood: Mood; lx: number; seed: number}> = ({t, mood, lx, seed}) => {
  const shut = mood === 'happy' || mood === 'laugh' ? 1 : blink(t, seed),
    sh = mood === 'shock';
  return (
    <g>
      <ellipse cx={884} cy={202} rx={13} ry={8} fill="#f0584a" opacity={0.3} />
      {shut > 0.6 ? (
        <path d="M858 166Q870 156 882 166" stroke="#1e1c24" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <ellipse cx={871} cy={164} rx={sh ? 11 : 9} ry={sh ? 15 : 13} fill="#fff3d6" stroke="#2a1a22" strokeWidth={2} />
          <ellipse cx={874 + lx * 2} cy={165} rx={6} ry={7.5} fill="#17124a" />
          <circle cx={876 + lx * 2} cy={161} r={2.2} fill="#fff" />
        </g>
      )}
      <path d={mood === 'sly' ? 'M856 140L884 146' : sh ? 'M857 136Q870 128 885 136' : 'M857 142Q870 135 885 141'} stroke="#1e1c24" strokeWidth={6} fill="none" strokeLinecap="round" />
      {sh ? <ellipse cx={890} cy={226} rx={5} ry={7} fill="#6b2230" /> : <path d={mood === 'sly' ? 'M878 224Q888 228 897 219' : 'M879 222Q889 231 898 221'} stroke="#7c2f33" strokeWidth={4.5} fill="none" strokeLinecap="round" />}
    </g>
  );
};
export const Actor: React.FC<{
  t: number;
  id: PoseId;
  x: number;
  y: number;
  h: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  flip?: boolean;
  a?: number;
  o?: number;
  sq?: number;
  seed?: number;
  shadow?: number;
}> = ({t, id, x, y, h, mood = 'calm', lx = 0, ly = 0, flip, a = 0, o = 1, sq = 0, seed = 0.3, shadow = 0.28}) => {
  if (o <= 0) return null;
  const k = kOf(id, h),
    p = POSE[id],
    breath = 1 + sn(t, 2.9, seed) * 0.006 - sq * 0.12;
  const S = k * (1 + sq * 0.08);
  const f = (() => {
    switch (id) {
      case 'queen_sit':
        return <g transform="translate(290 290) scale(1.45)"><KFace t={t} cx={0} cy={0} g={33} mood={mood} lx={lx} ly={ly} skin={QSKIN} bc="#6e6672" mc="#8a2b3a" seed={seed} /></g>;
      case 'queen_demand':
        return <g transform="translate(410 282) scale(1.4)"><KFace t={t} cx={0} cy={0} g={30} mood={mood} lx={lx} ly={ly} skin={QSKIN} bc="#6e6672" mc="#8a2b3a" seed={seed} /></g>;
      case 'queen_read':
        return <g transform="translate(300 300) scale(1.45)"><KFace t={t} cx={0} cy={0} g={33} mood={mood} lx={lx} ly={ly} skin={QSKIN} bc="#6e6672" mc="#8a2b3a" seed={seed} /></g>;
      case 'bina_stop':
        return <g transform="translate(372 172) scale(0.98)"><KFace t={t} cx={0} cy={0} g={34} mood={mood} lx={lx} ly={ly} skin={BSKIN} bc="#1e1c24" seed={seed} /></g>;
      case 'bina_give':
        return <g transform="translate(424 168) scale(0.94)"><KFace t={t} cx={0} cy={0} g={32} mood={mood} lx={lx} ly={ly} skin={BSKIN} bc="#1e1c24" seed={seed} /></g>;
      case 'bina_skate':
        return <ProfileFace t={t} mood={mood} lx={lx} seed={seed} />;
      case 'lal_look':
        return <LalEyes t={t} at={[[452, 180], [516, 189]]} r={9} mood={mood} lx={lx} ly={ly} seed={seed} />;
      case 'lal_walk':
        return <LalEyes t={t} at={[[427, 174], [498, 178]]} r={9} mood={mood} lx={lx} ly={ly} seed={seed} />;
    }
  })();
  return (
    <g opacity={cl(o)}>
      {shadow > 0 && <ellipse cx={x} cy={y + 4} rx={h * 0.2 * POSE[id].m} ry={h * 0.025} fill="#5a3a6a" opacity={shadow} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -1 : 1) * S} ${S * breath}) translate(${-p.ax} ${-p.ay})`}>
        <Pic id={id} x={0} y={0} w={widthPx(id)} />
        {f}
      </g>
    </g>
  );
};
const SIZES: Record<PoseId, [number, number]> = {
  queen_sit: [643, 1231],
  queen_demand: [926, 1299],
  queen_read: [644, 1259],
  lal_look: [702, 1204],
  lal_walk: [611, 1305],
  bina_skate: [1099, 1236],
  bina_stop: [933, 1288],
  bina_give: [935, 1046],
};
const widthPx = (id: PoseId) => SIZES[id][0];
/** the top of a pose's head on screen */
export const topOf = (id: PoseId, y: number, h: number) => y - POSE[id].ay * kOf(id, h);

/* ---------- the throne, drawn behind the seated queen; x,y = the floor under her feet ---------- */
export const Throne: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => {
  const k = h / 1000;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <ellipse cx={0} cy={6} rx={330} ry={34} fill="#6a3a5a" opacity={0.25} stroke="none" />
      {/* back */}
      <path d="M-250 -330V-900Q-250 -1080 0 -1130Q250 -1080 250 -900V-330Z" fill="url(#pGold)" />
      <path d="M-200 -360V-880Q-200 -1030 0 -1072Q200 -1030 200 -880V-360Z" fill="url(#pPlum)" />
      {[...Array(5)].map((_, i) => (
        <circle key={i} cx={-120 + i * 60} cy={-760 + (i % 2) * 120} r={9} fill="#ffd86a" stroke="none" opacity={0.8} />
      ))}
      <path d="M-160 -900Q-150 -1000 -40 -1040" stroke="#fff" strokeWidth={14} fill="none" opacity={0.35} strokeLinecap="round" />
      {/* crown on top */}
      <path d="M-90 -1120L-70 -1210L-30 -1150L0 -1240L30 -1150L70 -1210L90 -1120Z" fill="url(#pGold)" />
      <circle cx={0} cy={-1160} r={18} fill="#d8264a" />
      {/* seat and arms */}
      <rect x={-300} y={-380} width={600} height={90} rx={40} fill="url(#pPlum)" />
      <path d="M-330 -520Q-350 -580 -290 -590H-230V-300H-320Z" fill="url(#pGold)" />
      <path d="M330 -520Q350 -580 290 -590H230V-300H320Z" fill="url(#pGold)" />
      <circle cx={-300} cy={-560} r={34} fill="url(#pGold)" />
      <circle cx={300} cy={-560} r={34} fill="url(#pGold)" />
      {/* legs */}
      <path d="M-270 -300L-250 0H-200L-210 -300Z M270 -300L250 0H200L210 -300Z" fill="url(#pGold)" />
      <rect x={-280} y={-310} width={560} height={50} rx={14} fill="url(#pGold)" />
    </g>
  );
};

/* ---------- a book standing up, its spine to us; n on a ribbon ---------- */
const SPINE = ['#e8503a', '#7d2e6e', '#3f9fb5', '#f2b32e', '#5aa06a', '#ff8fa3', '#4a6fd0', '#c46a2a'];
export const spineC = (i: number) => SPINE[((Math.floor(i) % 8) + 8) % 8];
export const Book: React.FC<{x: number; y: number; w: number; h: number; c: string; a?: number; o?: number; face?: Mood | 'sleep' | null; t?: number; seed?: number; lit?: number}> = ({x, y, w, h, c, a = 0, o = 1, face = null, t = 0, seed = 0, lit = 0}) => {
  if (o <= 0) return null;
  const dark = mixc(c, '#2a1030', 0.35),
    hi = mixc(c, '#ffffff', 0.35);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      {lit > 0 && <Glow x={0} y={-h / 2} r={h * 0.9} c="#fff2a0" o={lit} />}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.12} fill={c} stroke={INK} strokeWidth={Math.max(1.5, w * 0.05)} />
      <rect x={w * 0.18} y={-h + w * 0.08} width={w * 0.28} height={h - w * 0.16} rx={w * 0.1} fill={dark} opacity={0.45} />
      <rect x={-w * 0.36} y={-h + w * 0.08} width={w * 0.16} height={h - w * 0.16} rx={w * 0.08} fill={hi} opacity={0.6} />
      {[0.14, 0.22, 0.8, 0.88].map((q) => (
        <rect key={q} x={-w / 2 + w * 0.06} y={-h + h * q} width={w * 0.88} height={Math.max(2, h * 0.025)} fill="#ffd86a" opacity={0.9} />
      ))}
      {face && (
        <g transform={`translate(0 ${-h * 0.55})`}>
          {face === 'sleep' ? (
            [-1, 1].map((d) => <path key={d} d={`M${d * w * 0.2 - w * 0.1} 0q${w * 0.1} ${w * 0.08} ${w * 0.2} 0`} stroke={INK} strokeWidth={w * 0.05} fill="none" strokeLinecap="round" />)
          ) : (
            <g>
              {[-1, 1].map((d) =>
                blink(t, seed) > 0.6 ? (
                  <path key={d} d={`M${d * w * 0.2 - w * 0.08} 0h${w * 0.16}`} stroke={INK} strokeWidth={w * 0.05} strokeLinecap="round" />
                ) : (
                  <g key={d}>
                    <ellipse cx={d * w * 0.2} cy={0} rx={w * (face === 'shock' ? 0.13 : 0.1)} ry={w * (face === 'shock' ? 0.16 : 0.12)} fill="#fff" stroke={INK} strokeWidth={w * 0.03} />
                    <circle cx={d * w * 0.2} cy={w * 0.01} r={w * 0.055} fill={INK} />
                  </g>
                ),
              )}
              <path d={face === 'happy' || face === 'happy2' || face === 'laugh' ? `M${-w * 0.12} ${w * 0.2}q${w * 0.12} ${w * 0.12} ${w * 0.24} 0` : face === 'worry' || face === 'sour' ? `M${-w * 0.12} ${w * 0.28}q${w * 0.12} ${-w * 0.1} ${w * 0.24} 0` : face === 'shock' ? `M${-w * 0.05} ${w * 0.26}a${w * 0.05} ${w * 0.07} 0 1 0 ${w * 0.1} 0a${w * 0.05} ${w * 0.07} 0 1 0 ${-w * 0.1} 0` : `M${-w * 0.08} ${w * 0.24}h${w * 0.16}`} stroke={INK} strokeWidth={w * 0.045} fill={face === 'shock' ? INK : 'none'} strokeLinecap="round" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/** a ribbon with a number on it; x,y = its middle */
export const Ribbon: React.FC<{x: number; y: number; s?: number; c?: string; fg?: string; a?: number; p?: number; children: string}> = ({x, y, s = 40, c = TOMATO, fg = '#fff', a = 0, p = 1, children}) => {
  if (p <= 0) return null;
  const w = children.length * s * 0.6 + s * 1.2,
    h = s * 1.5,
    n = s * 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${p})`} strokeLinejoin="round">
      <path d={`M${-w / 2 - n * 1.6} ${-h * 0.3}H${-w / 2 + 4}V${h * 0.62}H${-w / 2 - n * 1.6}L${-w / 2 - n * 0.8} ${h * 0.16}Z`} fill={mixc(c, '#2a1030', 0.3)} stroke={INK} strokeWidth={s * 0.08} />
      <path d={`M${w / 2 + n * 1.6} ${-h * 0.3}H${w / 2 - 4}V${h * 0.62}H${w / 2 + n * 1.6}L${w / 2 + n * 0.8} ${h * 0.16}Z`} fill={mixc(c, '#2a1030', 0.3)} stroke={INK} strokeWidth={s * 0.08} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={s * 0.16} fill={c} stroke={INK} strokeWidth={s * 0.1} />
      <rect x={-w / 2 + s * 0.2} y={-h / 2 + s * 0.14} width={w - s * 0.4} height={s * 0.18} rx={s * 0.09} fill="#fff" opacity={0.35} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};

/** a red NO stamp that lands */
export const Stamp: React.FC<{t: number; a: number; x: number; y: number; s?: number; r?: number; text?: string; c?: string}> = ({t, a, x, y, s = 1, r = -12, text = 'NO', c = '#d8263a'}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.22, ei),
    z = mix(2.4, 1, p),
    w = text.length * 46 + 50;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * z})`} opacity={cl(p * 1.5)}>
      <rect x={-w / 2} y={-44} width={w} height={88} rx={18} fill="#fff6f0" fillOpacity={0.85} stroke={c} strokeWidth={9} />
      <rect x={-w / 2 + 10} y={-34} width={w - 20} height={68} rx={12} fill="none" stroke={c} strokeWidth={3} />
      <text textAnchor="middle" y={22} fontFamily={fontFamily} fontWeight={800} fontSize={62} fill={c}>
        {text}
      </text>
    </g>
  );
};

/* ---------- Lal's brass counter: it runs all film long ---------- */
export const LalCount: React.FC<{t: number; x?: number; y?: number; s?: number; o?: number}> = ({t, x = 70, y = 960, s = 1, o = 1}) => {
  const n = lalBook(t);
  if (n < 1 || o <= 0) return null;
  const tick = ((t * 1.56) % 1) < 0.12 ? 1.04 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <rect x={4} y={6} width={370} height={76} rx={20} fill="#3b1630" opacity={0.25} />
      <rect width={370} height={76} rx={20} fill="url(#pGold)" stroke={INK} strokeWidth={4} />
      <rect x={8} y={8} width={354} height={60} rx={14} fill="#fff7e2" stroke="#a8650e" strokeWidth={2} />
      {/* his round glasses */}
      <g transform="translate(46 38)" stroke="#2a1a22" strokeWidth={4} fill="#dff3fb">
        <circle cx={-13} r={12} />
        <circle cx={13} r={12} />
        <path d="M-1 0h2" />
      </g>
      <text x={86} y={50} fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#3b1630">
        LAL:
      </text>
      <g transform={`translate(${184} 50) scale(${tick})`}>
        <text fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#3f8fa6">
          {`book ${n}`}
        </text>
      </g>
    </g>
  );
};

/** Bina's golden count of looks */
export const Looks: React.FC<{t: number; n: number; x: number; y: number; s?: number; a?: number; of?: string}> = ({t, n, x, y, s = 1, a = -1e9, of}) => {
  const pop = t > a && t < a + 0.4 ? 1 + 0.25 * Math.sin(pr(t, a, a + 0.4) * Math.PI) : 1;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) scale(${s * pop})`}>
      <circle r={86} fill="#3b1630" opacity={0.2} transform="translate(6 8)" />
      <circle r={86} fill="url(#pGold)" stroke={INK} strokeWidth={5} />
      <circle r={70} fill="#fff7e2" stroke="#a8650e" strokeWidth={3} />
      {/* an eye */}
      <path d="M-40 -30Q0 -62 40 -30Q0 2 -40 -30Z" fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-30} r={13} fill={TOMATO} stroke={INK} strokeWidth={3} />
      <circle cx={0} cy={-30} r={5} fill={INK} />
      <text textAnchor="middle" y={38} fontFamily={fontFamily} fontWeight={800} fontSize={n > 9 ? 58 : 66} fill="#3b1630">
        {String(n)}
      </text>
      <text textAnchor="middle" y={60} fontFamily={fontFamily} fontWeight={800} fontSize={17} fill="#a8650e">
        {of || (n === 1 ? 'LOOK' : 'LOOKS')}
      </text>
    </g>
  );
};

/* ---------- tea ---------- */
/** wisps of steam rising from x,y; k = how hot (0 none) */
export const Steam: React.FC<{t: number; x: number; y: number; s?: number; k?: number; n?: number}> = ({t, x, y, s = 1, k = 1, n = 3}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
      {[...Array(n)].map((_, i) => {
        const q = (t * 0.45 + i / n) % 1,
          dx = (i - (n - 1) / 2) * 34,
          h = 220;
        const d = `M${dx} 0C${dx + 30 * sn(t, 1.6, i)} ${-h * 0.25} ${dx - 40} ${-h * 0.5} ${dx + 10 * sn(t, 2.1, i * 0.3)} ${-h * 0.75}S${dx + 30} ${-h} ${dx} ${-h * 1.1}`;
        return (
          <g key={i} opacity={k * Math.sin(q * Math.PI) * 0.9} transform={`translate(0 ${-q * 60})`}>
            <path d={d} stroke="#fff" strokeWidth={18} opacity={0.5} />
            <path d={d} stroke="#fff" strokeWidth={7} />
          </g>
        );
      })}
    </g>
  );
/** a big teacup with saucer; x,y = the bottom of the saucer; cold = 0 (hot) to 1 (frozen) */
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; cold?: number; steam?: number; tilt?: number}> = ({t, x, y, s = 1, cold = 0, steam = 1, tilt = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={-6} rx={250} ry={40} fill="#6a3a5a" opacity={0.2} stroke="none" />
    <ellipse cx={0} cy={-30} rx={240} ry={46} fill="url(#pPorc)" />
    <ellipse cx={0} cy={-38} rx={170} ry={28} fill="#efe0c8" />
    <path d="M-230 -38Q0 10 230 -38" fill="none" stroke="#f2b32e" strokeWidth={8} />
    {/* handle */}
    <path d="M150 -230Q260 -240 250 -160Q240 -90 140 -100" fill="none" stroke={INK} strokeWidth={34} />
    <path d="M150 -230Q260 -240 250 -160Q240 -90 140 -100" fill="none" stroke="#fbf1e2" strokeWidth={22} />
    {/* bowl */}
    <path d="M-170 -290Q-170 -60 0 -55Q170 -60 170 -290Z" fill="url(#pPorc)" />
    <path d="M-150 -230Q-150 -90 -40 -70" stroke="#fff" strokeWidth={16} fill="none" opacity={0.8} />
    <path d="M-120 -170q30 -40 60 0t60 0t60 0t60 0" stroke="#c45aa8" strokeWidth={8} fill="none" />
    {[-80, 0, 80].map((d) => (
      <circle key={d} cx={d} cy={-130} r={11} fill="#d8264a" strokeWidth={3} />
    ))}
    <ellipse cx={0} cy={-290} rx={170} ry={36} fill="url(#pGold)" />
    <ellipse cx={0} cy={-288} rx={154} ry={28} fill={mixc('#b5652a', '#cfeefa', cold)} />
    <ellipse cx={-40} cy={-294} rx={70} ry={9} fill="#fff" opacity={0.35} stroke="none" />
    {cold > 0.2 && (
      <g opacity={cl((cold - 0.2) * 2)} stroke="none">
        {[...Array(9)].map((_, i) => (
          <path key={i} d={`M${-150 + i * 37} -262l${10 - (i % 3) * 3} ${30 + (i % 3) * 18}l${10 - (i % 3) * 3} ${-30 - (i % 3) * 18}Z`} fill="url(#pIce)" />
        ))}
        <path d="M-60 -296l40 -10l60 14l-40 8Z" fill="#fff" />
      </g>
    )}
    <Steam t={t} x={0} y={-300} k={steam * (1 - cold)} s={1} />
  </g>
);
/** the tea thermometer in the corner */
export const Thermo: React.FC<{t: number; x: number; y: number; heat: number; s?: number}> = ({t, x, y, heat, s = 1}) => {
  const h = 260,
    lv = cl(heat);
  const c = mixc('#6cc6ea', '#e8503a', lv);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 3.1) * 2})`} stroke={INK} strokeWidth={5}>
      <rect x={-34} y={-h - 40} width={68} height={h + 40} rx={34} fill="#fffdf6" />
      <rect x={-14} y={-h - 20} width={28} height={h} rx={14} fill="#f1e6d6" strokeWidth={3} />
      <rect x={-14} y={-20 - h * lv} width={28} height={h * lv + 10} rx={14} fill={c} stroke="none" />
      <circle cx={0} cy={14} r={40} fill={c} />
      <ellipse cx={-12} cy={2} rx={10} ry={6} fill="#fff" opacity={0.6} stroke="none" />
      <text x={56} y={-h + 6} fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#e8503a" stroke="none">
        HOT
      </text>
      <text x={56} y={-30} fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#3f8fa6" stroke="none">
        COLD
      </text>
      <text x={0} y={-h - 60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={28} fill="#7d2e6e" stroke="none">
        TEA
      </text>
    </g>
  );
};

/* ---------- golden scissors; open 0..1 ---------- */
export const Scissors: React.FC<{x: number; y: number; s?: number; open: number; a?: number}> = ({x, y, s = 1, open, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <g key={d} transform={`rotate(${d * open * 22})`}>
        <path d={`M0 0L230 ${-d * 10}Q250 0 230 ${d * 8}L0 ${d * 16}Z`} fill="url(#pSteel)" />
        <path d={`M0 ${d * 4}L-80 ${d * 46}`} stroke={INK} strokeWidth={20} strokeLinecap="round" />
        <path d={`M0 ${d * 4}L-80 ${d * 46}`} stroke="#f2b32e" strokeWidth={12} strokeLinecap="round" />
        <ellipse cx={-120} cy={d * 62} rx={50} ry={32} fill="none" stroke={INK} strokeWidth={24} />
        <ellipse cx={-120} cy={d * 62} rx={50} ry={32} fill="none" stroke="url(#pGold)" strokeWidth={14} />
      </g>
    ))}
    <circle r={14} fill="url(#pGold)" />
  </g>
);

/* ---------- a desk calendar that tears off days ---------- */
export const Calendar: React.FC<{t: number; x: number; y: number; day: number; s?: number; top?: string; foot?: string; max?: number}> = ({t, x, y, day, s = 1, top = 'DAY', foot, max = 1e9}) => {
  const d = Math.floor(day),
    f = day - d;
  const page = (n: number, extra?: any) => (
    <g {...extra}>
      <rect x={-130} y={-120} width={260} height={250} rx={18} fill="url(#pCream)" stroke={INK} strokeWidth={5} />
      <text textAnchor="middle" y={70} fontFamily={fontFamily} fontWeight={800} fontSize={130} fill="#3b1630">
        {n > max ? '' : String(n)}
      </text>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 3.7) * 2})`}>
      <rect x={-136} y={-114} width={272} height={252} rx={20} fill="#3b1630" opacity={0.2} transform="translate(8 10)" />
      {page(d + 1)}
      {page(d, {transform: `translate(0 ${-120}) scale(1 ${Math.cos(f * Math.PI * 0.55)}) translate(0 120) rotate(${f * 18})`, opacity: 1 - f * 0.6})}
      <rect x={-140} y={-176} width={280} height={66} rx={16} fill="url(#pRed)" stroke={INK} strokeWidth={5} />
      <text textAnchor="middle" y={-128} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#fff">
        {top}
      </text>
      {[-80, 80].map((q) => (
        <rect key={q} x={q - 10} y={-196} width={20} height={44} rx={10} fill="url(#pSteel)" stroke={INK} strokeWidth={3} />
      ))}
      {foot && (
        <text textAnchor="middle" y={112} fontFamily={fontFamily} fontWeight={800} fontSize={26} fill="#a8650e">
          {foot}
        </text>
      )}
    </g>
  );
};

/* ---------- a sun with a face, for time going by ---------- */
export const Sun: React.FC<{t: number; x: number; y: number; r?: number; moon?: boolean}> = ({t, x, y, r = 70, moon}) => (
  <g transform={`translate(${x} ${y})`}>
    <Glow x={0} y={0} r={r * 3} c={moon ? '#e8f4ff' : '#fff3a0'} o={0.8} />
    {!moon &&
      [...Array(10)].map((_, i) => (
        <rect key={i} x={-r * 0.08} y={-r * 1.55} width={r * 0.16} height={r * 0.36} rx={r * 0.08} fill="#ffd23a" transform={`rotate(${i * 36 + t * 40})`} />
      ))}
    <circle r={r} fill={moon ? '#f4f6ff' : '#ffd23a'} stroke={moon ? '#8a90b8' : '#c47a10'} strokeWidth={4} />
    {moon && <circle cx={r * 0.35} cy={-r * 0.2} r={r * 0.85} fill="#7cc6ee" opacity={0.0} />}
    <path d={`M${-r * 0.42} ${-r * 0.05}q${r * 0.12} ${moon ? r * 0.1 : -r * 0.14} ${r * 0.24} 0M${r * 0.18} ${-r * 0.05}q${r * 0.12} ${moon ? r * 0.1 : -r * 0.14} ${r * 0.24} 0`} stroke="#6a3a10" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />
    <path d={`M${-r * 0.25} ${r * 0.3}q${r * 0.25} ${r * 0.2} ${r * 0.5} 0`} stroke="#6a3a10" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />
  </g>
);

/** a small rain cloud that follows the unlucky */
export const RainCloud: React.FC<{t: number; x: number; y: number; s?: number; o?: number}> = ({t, x, y, s = 1, o = 1}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y + sn(t, 2.2) * 6}) scale(${s})`} opacity={o}>
      <g stroke="#7fa6d8" strokeWidth={5} strokeLinecap="round">
        {[...Array(7)].map((_, i) => {
          const q = (t * 1.6 + rnd(i)) % 1;
          return <path key={i} d={`M${-70 + i * 24} ${30 + q * 150}l-6 22`} opacity={1 - q} />;
        })}
      </g>
      <g stroke="#6a6a9a" strokeWidth={5} fill="#b9bfe0">
        <path d="M-100 30Q-130 30 -125 0Q-120 -30 -85 -25Q-75 -70 -25 -65Q10 -95 50 -60Q95 -70 105 -25Q135 -20 125 10Q120 30 95 30Z" />
      </g>
      <path d="M-70 -20Q-50 -48 -20 -45" stroke="#fff" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
      <path d="M-40 0q8 -8 16 0M10 0q8 -8 16 0M-22 14q14 -8 28 0" stroke="#4a4a7a" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );

/** a white beard that keeps growing below Lal's chin; x,y = the chin, l = length */
export const Beard: React.FC<{t: number; x: number; y: number; l: number; w?: number}> = ({t, x, y, l, w = 46}) => {
  if (l <= 4) return null;
  const n = 14,
    side = (d: number) =>
      [...Array(n + 1)].map((_, i) => {
        const q = i / n,
          yy = q * l,
          ww = w * (1 - 0.75 * q) + Math.sin(q * 22 + t * 3 + d) * 4,
          sway = Math.sin(q * 3 + t * 1.6) * w * 0.5 * q;
        return `${sway + d * ww} ${yy}`;
      });
  const L = side(-1),
    R = side(1).reverse();
  const tip = Math.sin(t * 1.6 + 3) * w * 0.5;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${L.join('L')}Q${tip - w * 0.6} ${l + w * 0.5} ${tip + w * 0.1} ${l + w * 0.2}L${R.join('L')}Z`} fill="#f3f0ea" stroke="#a9adb5" strokeWidth={2.5} strokeLinejoin="round" />
      {[-0.45, 0, 0.45].map((q, i) => (
        <path key={i} d={`M${q * w} ${l * 0.04}C${q * w + Math.sin(t * 1.6) * w * 0.3} ${l * 0.35} ${q * w * 0.5 + Math.sin(t * 1.6 + 1) * w * 0.4} ${l * 0.65} ${q * w * 0.25 + tip * 0.8} ${l * 0.9}`} fill="none" stroke="#c9ccd2" strokeWidth={2.5} strokeLinecap="round" />
      ))}
    </g>
  );
};

/** a zebra looking up out of a page */
export const Zebra: React.FC<{t: number; x: number; y: number; s?: number; up: number}> = ({t, x, y, s = 1, up}) => (
  <g transform={`translate(${x} ${y - up * 210}) scale(${s}) rotate(${sn(t, 2.6) * 4})`} stroke="#1e1c24" strokeWidth={5} strokeLinejoin="round">
    <path d="M-70 210Q-80 60 -40 -10L40 -10Q80 60 70 210Z" fill="#fff" />
    {[40, 90, 140, 190].map((q) => (
      <path key={q} d={`M${-70 + q * 0.04} ${q}q35 -18 60 -4M${72 - q * 0.04} ${q - 10}q-30 -14 -56 4`} stroke="#1e1c24" strokeWidth={14} fill="none" strokeLinecap="round" />
    ))}
    <path d="M-62 -40Q-70 -150 0 -160Q70 -150 62 -40Q60 20 0 22Q-60 20 -62 -40Z" fill="#fff" />
    <path d="M-50 -120q25 10 50 0q25 10 50 0M-58 -80q30 12 58 0q28 12 58 0" stroke="#1e1c24" strokeWidth={12} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={0} rx={44} ry={30} fill="#9a8a9a" />
    <circle cx={-14} cy={-2} r={5} fill="#1e1c24" />
    <circle cx={14} cy={-2} r={5} fill="#1e1c24" />
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 40} -150L${d * 62} -215L${d * 18} -165Z`} fill="#fff" />
        <ellipse cx={d * 30} cy={-62} rx={13} ry={15} fill="#fff" />
        <circle cx={d * 30} cy={-66 + up * 0} r={8} fill="#1e1c24" />
        <circle cx={d * 32} cy={-70} r={3} fill="#fff" stroke="none" />
      </g>
    ))}
    <path d="M-20 -170q10 -40 20 -40q10 0 20 40" fill="#1e1c24" />
  </g>
);

/** a balance scale; tilt in degrees (positive: the right pan goes down) */
export const Scale: React.FC<{x: number; y: number; s?: number; tilt: number; left?: any; right?: any}> = ({x, y, s = 1, tilt, left, right}) => {
  const g = (tilt * Math.PI) / 180,
    L = 300;
  const end = (d: number): P => [d * L * Math.cos(g), d * L * Math.sin(g) - 420];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <ellipse cx={0} cy={4} rx={180} ry={24} fill="#6a3a5a" opacity={0.25} stroke="none" />
      <path d="M-120 0Q-110 -40 -40 -44H40Q110 -40 120 0Z" fill="url(#pGold)" />
      <rect x={-16} y={-430} width={32} height={392} rx={10} fill="url(#pGold)" />
      <g transform={`translate(0 -420) rotate(${tilt})`}>
        <rect x={-L - 10} y={-12} width={2 * L + 20} height={24} rx={12} fill="url(#pGold)" />
      </g>
      <circle cx={0} cy={-420} r={26} fill="url(#pGold)" />
      <path d="M0 -460l-12 -30h24z" fill="url(#pGold)" />
      {[-1, 1].map((d) => {
        const [ex, ey] = end(d);
        return (
          <g key={d} transform={`translate(${ex} ${ey})`}>
            <path d="M0 0L-120 180M0 0L120 180" stroke="#a8650e" strokeWidth={4} />
            <path d="M-150 180Q0 250 150 180Z" fill="url(#pGold)" />
            <g transform="translate(0 178)">{d < 0 ? left : right}</g>
          </g>
        );
      })}
    </g>
  );
};

/** a magnifying glass; one "search" */
export const Glass: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = -30}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4}>
    <rect x={-8} y={26} width={16} height={50} rx={7} fill="#a8650e" />
    <circle r={30} fill="#dff6ff" fillOpacity={0.8} />
    <circle r={30} fill="none" stroke="url(#pGold)" strokeWidth={9} />
    <path d="M-14 -12q6 -10 18 -12" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/** light shafts falling from the upper left, over any place */
export const Shafts: React.FC<{t: number; o?: number; x0?: number; n?: number; c?: string}> = ({t, o = 1, x0 = 200, n = 4, c = '#fff4c8'}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={o}>
    {[...Array(n)].map((_, i) => {
      const x = x0 + i * 380 + sn(t, 9, i * 0.3) * 30;
      return <polygon key={i} points={`${x},-40 ${x + 130},-40 ${x + 760},1120 ${x + 420},1120`} fill={c} opacity={0.13 + 0.05 * sn(t, 4.3, i * 0.37)} />;
    })}
  </g>
);

/** sparks thrown from a braking skate at x,y, from moment a */
export const SkateSparks: React.FC<{t: number; a: number; x: number; y: number; dir?: number; n?: number; life?: number}> = ({t, a, x, y, dir = -1, n = 22, life = 0.8}) => {
  const d = t - a;
  if (d < 0 || d > life + 0.4) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const st = (rnd(i * 3.1) * life) / 1.2,
          q = d - st;
        if (q < 0 || q > 0.45) return null;
        const an = Math.PI + (rnd(i) - 0.5) * 1.1 - 0.35,
          sp = 500 + 500 * rnd(i * 7);
        const X = x + dir * -Math.cos(an) * sp * q * -1,
          Y = y + Math.sin(an) * sp * q * 0.6 + 900 * q * q - 200 * q;
        return <path key={i} d={`M${X} ${Y}l${dir * 26} -6`} stroke={i % 3 ? '#ffd23a' : '#fff6c0'} strokeWidth={5} strokeLinecap="round" opacity={1 - q / 0.45} />;
      })}
    </g>
  );
};

/** fixed "random" colours for a long row of tiny books */
export const BookRow: React.FC<{x0: number; x1: number; y: number; h: number; w?: number; seed?: number; o?: number; sleep?: number; fade?: (x: number) => number}> = ({x0, x1, y, h, w = 16, seed = 0, o = 1, fade}) => {
  const n = Math.max(1, Math.floor((x1 - x0) / w));
  return (
    <g opacity={o}>
      {[...Array(n)].map((_, i) => {
        const x = x0 + i * w,
          hh = h * (0.82 + 0.18 * rnd(i * 1.3 + seed)),
          f = fade ? fade(x) : 1;
        return <rect key={i} x={x} y={y - hh} width={w - 2} height={hh} rx={2} fill={mixc(spineC(rnd(i * 2.7 + seed) * 8), '#cbbfe0', 1 - f)} />;
      })}
    </g>
  );
};

/** Lal's end of the line, and his little sign of patience (a candle) */
export const Candle: React.FC<{t: number; x: number; y: number; s?: number; left?: number}> = ({t, x, y, s = 1, left = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3}>
    <ellipse cx={0} cy={2} rx={40} ry={9} fill="url(#pGold)" />
    <rect x={-14} y={-70 * left - 4} width={28} height={70 * left + 4} rx={6} fill="#fff7e6" />
    <Glow x={0} y={-70 * left - 22} r={50} c="#ffd86a" o={0.8} />
    <path d={`M0 ${-70 * left - 4}q${-12 + sn(t, 0.5) * 3} -16 0 -36q${12 + sn(t, 0.6) * 3} 20 0 36Z`} fill="#ffb02e" stroke="#e8503a" strokeWidth={2} />
  </g>
);

export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const fadeOut = (t: number, a: number, d = 0.3) => 1 - pr(t, a, a + d, ei);
export const arrive = (t: number, a: number, b: number) => pr(t, a, b, eo);
export const endOf = LE;
