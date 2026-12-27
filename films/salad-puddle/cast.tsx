// The cast, props and sets of this film. People and places are painted (pictures.json); cucumbers, molecules and cells are drawn here so they can act.
import React from 'react';
import {Arc, Face, Laugh, Eye, Layer, Pic, Place, Spark, blink, cl, eio, fontFamily, hOf, mix, mixc, pr, rnd, sc, sn, back, type Mood, type P, type View} from '@kit';

export const LEAF = '#143d2a', // the dark outline of everything that grows
  NAVY = '#17364a',
  AQUA = '#25b8c4',
  CORAL = '#ff6f5b',
  LILAC = '#6b45a8';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** colours that shade the round things; put one <Paint/> in every scene */
const rad = (id: string, a: string, b: string, c: string, m = 0.5) => (
  <radialGradient id={id} cx=".36" cy=".28" r=".85">
    <stop offset="0" stopColor={a} />
    <stop offset={m} stopColor={b} />
    <stop offset="1" stopColor={c} />
  </radialGradient>
);
const lin = (id: string, ...c: string[]) => (
  <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
    {c.map((q, i) => (
      <stop key={i} offset={i / (c.length - 1)} stopColor={q} />
    ))}
  </linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    {rad('pH2O', '#d4f3ff', '#5fb9f2', '#1f74c9')}
    {rad('pH', '#ffffff', '#eaf6ff', '#a9cbe6')}
    {rad('pNa', '#ffd2c4', '#ff8368', '#d2432f')}
    {rad('pCl', '#ffffff', '#f6f1ea', '#c9bfb4')}
    {rad('pJuice', '#f3e8ff', '#c7a4f3', '#8f63cf')}
    {rad('pBlood', '#ffb0a0', '#ee5548', '#b92a30')}
    {rad('pFlesh', '#fbffe6', '#e6f5bb', '#c2e086', 0.6)}
    {rad('pTomato', '#ffb39a', '#f0523c', '#b32a22')}
    {rad('pLemon', '#fffbd0', '#ffe04f', '#dba51c')}
    {rad('pMango', '#fff0a0', '#ffb92e', '#ee7a1a')}
    {rad('pGerm', '#d8fff2', '#5fd0b4', '#24907f')}
    {lin('pPeel', '#5cb865', '#2f8f4e', '#1d6b3c')}
    {lin('pWall', '#eaf8c4', '#c4e58c', '#93c65e')}
    {lin('pWood', '#f3cf9a', '#dca566', '#bd8346')}
    {lin('pSteel', '#ffffff', '#c3d1da', '#8fa3b0', '#d5dfe5')}
    {lin('pBrass', '#fff0b0', '#e8b23c', '#a9741a')}
    {lin('pBowl', '#ffffff', '#eef4f7', '#c3d5de')}
    {lin('pTaxi', '#ffe680', '#ffcb2e', '#e09a12')}
    {lin('pWater', '#d2f5fb', '#8edbea', '#5bbfd6')}
    <linearGradient id="pMem" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#d9bcff" />
      <stop offset=".45" stopColor="#b48cf0" />
      <stop offset="1" stopColor="#8d61d2" />
    </linearGradient>
    <radialGradient id="pBag" cx=".4" cy=".35" r=".8">
      <stop offset="0" stopColor="#fbfff0" />
      <stop offset=".6" stopColor="#dcf5cf" />
      <stop offset="1" stopColor="#c3b5f0" />
    </radialGradient>
  </defs>
);

/* ---- the two people: painted, with faces drawn the same way in every pose ---- */
type Pose = 'offer' | 'call' | 'gasp' | 'sprinkle' | 'welcome' | 'bored' | 'halt' | 'hold';
type Spec = {who: 'host' | 'door'; x: number; y: number; g?: number; tilt?: number; turn?: number; side?: 1 | -1; m?: P};
const POSE: Record<Pose, Spec> = {
  offer: {who: 'host', x: 199, y: 124, g: 25},
  call: {who: 'host', x: 382, y: 258, g: 25},
  gasp: {who: 'host', x: 231, y: 142, g: 23, tilt: -8, turn: -1},
  sprinkle: {who: 'host', x: 405, y: 120, g: 21, turn: -1},
  welcome: {who: 'door', x: 504, y: 186, g: 27},
  bored: {who: 'door', x: 190, y: 146, g: 27, tilt: -5},
  halt: {who: 'door', x: 409, y: 128, side: -1, m: [-20, 60]},
  hold: {who: 'door', x: 482, y: 119, side: 1, m: [-33, 58], tilt: 0},
};
const WHO = {
  host: {skin: '#df9b69', shade: '#c47c4e', brow: '#241a1c', lip: '#b83f45', tall: 'offer'},
  door: {skin: '#cb8c5d', shade: '#a96c42', brow: '#1d1a1e', lip: '#8a4334', tall: 'bored'},
};
const Tache: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#1d1a1e'}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -3Q-8 -8 -16 -2Q-21 2 -25 -1Q-22 8 -13 7Q-5 7 0 2Q5 7 13 7Q22 8 25 -1Q21 2 16 -2Q8 -8 0 -3Z" fill={c} />
);
const Mug: React.FC<{t: number; f: Spec; mood: Mood; lx: number; ly: number; shut: number}> = ({t, f, mood, lx, ly, shut}) => {
  const w = WHO[f.who],
    ha = mood === 'happy' || mood === 'laugh',
    sh = mood === 'shock',
    lid = mood === 'sly' ? 0.46 : 0.08,
    wo = mood === 'worry',
    closed = ha ? 1 : Math.max(shut, blink(t, f.who === 'host' ? 0.4 : 1.1));
  if (f.side) {
    // a side view: one eye near the front of the face, the mouth on its edge
    const [mx, my] = f.m!;
    return (
      <g transform={`scale(${f.side === 1 ? -1 : 1} 1)`}>
        <ellipse cx={mx + 30} cy={34} rx={13} ry={8} fill="#f0584a" opacity=".25" />
        {closed > 0.9 ? (
          <path d="M-8 2Q0 -8 8 2" stroke="#1c1c33" strokeWidth={3.4} fill="none" strokeLinecap="round" />
        ) : (
          <g>
            <path d={`M-9 ${1 - 11 * (1 - closed)}Q2 ${-13 * (1 - closed)} 10 ${2 - 4 * (1 - closed)}Q6 12 -7 11Z`} fill="#fff" stroke="#1c1c33" strokeWidth={2.2} strokeLinejoin="round" />
            <ellipse cx={-3 + lx * f.side * -2} cy={1 + ly * 3} rx={5} ry={7 * (1 - closed)} fill="#1c1c33" />
            <circle cx={-4} cy={-2} r={1.7} fill="#fff" />
            {lid > 0.2 && <path d="M-11 -2Q0 -14 12 0L11 -10H-11Z" fill={w.skin} />}
          </g>
        )}
        <path d={`M-13 ${sh ? -27 : mood === 'sly' ? -15 : -20}Q0 ${sh ? -33 : -27} 14 ${sh ? -24 : -18}`} stroke={w.brow} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d={`M${mx - 7} ${my - 17}q14 -5 28 3q5 4 10 2q-6 9 -18 6q-12 -1 -20 -4Z`} fill={w.brow} />
        {sh ? <ellipse cx={mx + 5} cy={my + 2} rx={5} ry={7} fill="#6b2230" /> : <path d={`M${mx} ${my}q10 ${wo ? -5 : 5} 20 ${ha ? -8 : wo ? 5 : -3}`} stroke={w.lip} strokeWidth={4} fill="none" strokeLinecap="round" />}
      </g>
    );
  }
  const g = f.g!,
    turn = f.turn || 0;
  return (
    <g>
      {[-1, 1].map((d) => {
        const far = turn * d > 0 ? 0.86 : 1;
        return (
          <g key={d}>
            <ellipse cx={d * (g + 9) * far} cy={26} rx={10} ry={6.5} fill="#f0584a" opacity=".28" />
            <Eye x={d * g * far} y={0} r={(sh ? 14 : 12) * far} ry={sh ? 17.5 : 14.5} lx={lx + turn * 0.3} ly={ly} p={sh ? 0.4 : 0.6} lid={lid} skin={w.skin} closed={closed} happy={ha} brow={[sh ? 0.75 : 0.42, wo ? d * 16 : mood === 'sly' ? d * -5 : d * 6, 0]} bc={w.brow} line="#1c1c33" />
            {f.who === 'host' && closed < 0.6 && <path d={`M${d * (g + 10) * far} -8l${d * 7} -5`} stroke="#241a1c" strokeWidth={3} strokeLinecap="round" />}
          </g>
        );
      })}
      <path d={`M${turn * 5 - 3} 17q${turn ? -7 : 0} 9 ${turn ? 5 : 7} 9`} stroke={w.shade} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      {f.who === 'door' && <Tache x={turn * 4} y={36} s={0.95} />}
      <g transform={`translate(${turn * 5} ${f.who === 'door' ? 10 : 0})`}>
        {sh ? (
          <ellipse cy={44} rx={7.5} ry={9.5} fill="#6b2230" />
        ) : mood === 'laugh' ? (
          <Laugh x={0} y={35} w={34} h={18} />
        ) : wo ? (
          <path d="M-14 44q5 -6 10 0t9 0t9 0" stroke={w.lip} strokeWidth={4} fill="none" strokeLinecap="round" />
        ) : (
          <Arc x={0} y={38} w={mood === 'sly' ? 22 : ha ? 32 : 27} b={mood === 'sly' ? 0 : ha || mood === 'happy2' ? 15 : 8} s={4.4} c={w.lip} />
        )}
      </g>
    </g>
  );
};
const size = (id: string): P => [1 / sc(id, 1), hOf(id, 1) / sc(id, 1)];
type ManP = {t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; shut?: number; flip?: boolean; sq?: number; shade?: boolean};
/** x,y = the point between the feet; gh = how tall the person stands upright */
export const Man: React.FC<ManP> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, shut = 0, flip, sq = 0, shade = true}) => {
  const [W, H] = size(id),
    f = POSE[id],
    k = gh / size(WHO[f.who].tall)[1];
  return (
    <g>
      {shade && <ellipse cx={x} cy={y - 4 * k} rx={150 * k} ry={17 * k} fill="#3b5672" opacity=".28" />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (1 - sq)} ${k * (1 + sq * 0.12) * (1 + sn(t, 2.8, 0.3) * 0.003)}) translate(${-W / 2} ${-H})`}>
        <Pic id={id} x={0} y={0} w={W} />
        <g transform={`translate(${f.x} ${f.y}) rotate(${f.tilt || 0})`}>
          <Mug t={t} f={f} mood={mood} lx={flip ? -lx : lx} ly={ly} shut={shut} />
        </g>
      </g>
    </g>
  );
};
/** where a pixel of a pose lands on screen */
export const at = (id: Pose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const [W, H] = size(id),
    k = gh / size(WHO[POSE[id].who].tall)[1];
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};

/* ---- a small face for small things ---- */
export type Feel = 'go' | 'wait' | 'shock' | 'sleep' | 'joy' | 'tired' | 'grump' | 'pity';
export const Mini: React.FC<{t: number; r: number; feel?: Feel; look?: number; ly?: number; seed?: number; ink?: string}> = ({t, r, feel = 'wait', look = 0.4, ly = 0, seed = 0, ink = '#12304a'}) => {
  const shut = feel === 'sleep' ? 1 : blink(t, rnd(seed) * 2),
    e = feel === 'shock' ? 1.3 : 1;
  return (
    <g transform={`scale(${r / 24})`}>
      {[-8, 8].map((d) =>
        shut > 0.6 || feel === 'joy' ? (
          <path key={d} d={`M${d - 5} ${feel === 'joy' ? 0 : -2}q5 ${feel === 'joy' ? -7 : 5} 10 0`} stroke={ink} strokeWidth={2.8} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-2} rx={5.8 * e} ry={7 * e} fill="#fff" stroke={ink} strokeWidth={1.4} />
            <circle cx={d + look * 2.4} cy={-1.4 + ly * 3} r={3.3} fill={ink} />
            {feel === 'pity' && <path d={`M${d - 7} -4Q${d} -12 ${d + 7} -4Z`} fill={ink} opacity=".35" />}
          </g>
        ),
      )}
      {feel === 'grump' && <path d="M-15 -13L-4 -8M15 -13L4 -8" stroke={ink} strokeWidth={3} strokeLinecap="round" />}
      {feel === 'shock' ? (
        <ellipse cy={12} rx={3.4} ry={4.6} fill={ink} />
      ) : feel === 'joy' ? (
        <path d="M-7 6Q0 18 7 6Z" fill="#8a2f3a" stroke={ink} strokeWidth={1.4} strokeLinejoin="round" />
      ) : (
        <path d={feel === 'go' ? 'M-6 7Q0 14 6 7' : feel === 'tired' || feel === 'grump' ? 'M-6 12Q0 6 6 12' : 'M-4 10Q0 12 4 10'} stroke={ink} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

/* ---- water: one blue ball, two small white ones ---- */
export type WaterP = {t: number; x: number; y: number; r?: number; feel?: Feel; look?: number; seed?: number; legs?: number; umb?: boolean; a?: number; o?: number};
export const H2O: React.FC<WaterP> = ({t, x, y, r = 28, feel = 'go', look = 0.6, seed = 0, legs = 1, umb, a = 0, o = 1}) => {
  const ph = (t * 2.1 + rnd(seed)) * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y - Math.abs(Math.sin(ph)) * 4 * legs}) rotate(${a}) scale(${r / 24})`} opacity={o}>
      {legs > 0 &&
        [-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0);
          return <path key={d} d={`M${d * 7} 20L${d * 8 + Math.sin(q) * 8} ${33 - Math.max(0, Math.cos(q)) * 6}h${look < 0 ? -7 : 7}`} stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
        })}
      {[-1, 1].map((d) => (
        <circle key={d} cx={d * 21} cy={-15} r={12} fill="url(#pH)" stroke={NAVY} strokeWidth={2.4} />
      ))}
      <circle r={23} fill="url(#pH2O)" stroke={NAVY} strokeWidth={2.6} />
      <ellipse cx={-8} cy={-14} rx={6.5} ry={3.2} fill="#fff" opacity=".85" transform="rotate(-24 -8 -14)" />
      <Mini t={t} r={23} feel={feel} look={look} seed={seed} />
      {umb && (
        <g stroke={NAVY} strokeWidth={2.4} strokeLinejoin="round">
          <path d={`M${look < 0 ? -24 : 24} 14V-46`} fill="none" strokeWidth={3} />
          <path d={`M${(look < 0 ? -24 : 24) - 34} -44Q${look < 0 ? -24 : 24} -84 ${(look < 0 ? -24 : 24) + 34} -44q-8 -7 -17 0q-8 -7 -17 0q-8 -7 -17 0q-9 -7 -17 0Z`} fill="#ffd23a" />
        </g>
      )}
    </g>
  );
};
/* ---- dissolved salt: coral balls and white balls ---- */
export const Ion: React.FC<{t: number; x: number; y: number; r?: number; kind?: number; feel?: Feel; look?: number; seed?: number; legs?: number; tache?: boolean; a?: number; o?: number}> = ({t, x, y, r = 28, kind = 0, feel = 'wait', look = 0.5, seed = 0, legs = 0, tache, a = 0, o = 1}) => {
  const ph = (t * 2 + rnd(seed)) * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r * (kind ? 1.12 : 1)) / 24})`} opacity={o}>
      {legs > 0 &&
        [-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0);
          return <path key={d} d={`M${d * 7} 20L${d * 8 + Math.sin(q) * 8 * legs} ${34 - Math.max(0, Math.cos(q)) * 7 * legs}h7`} stroke="#5a241c" strokeWidth={4.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
        })}
      <circle r={23} fill={kind ? 'url(#pCl)' : 'url(#pNa)'} stroke="#5a241c" strokeWidth={2.6} />
      <ellipse cx={-8} cy={-14} rx={6.5} ry={3.2} fill="#fff" opacity=".8" transform="rotate(-24 -8 -14)" />
      <Mini t={t} r={23} feel={feel} look={look} seed={seed} ink="#4a1d18" />
      {tache && <Tache x={0} y={8} s={0.78} c="#2a1a14" />}
    </g>
  );
};
/** what gives the juice its taste: sugar and other things, all lilac here */
export const Juice: React.FC<{t: number; x: number; y: number; r?: number; seed?: number; o?: number; feel?: Feel}> = ({t, x, y, r = 24, seed = 0, o = 1, feel}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 24})`} opacity={o}>
    <path d="M0 -25L21 -12V12L0 25L-21 12V-12Z" fill="url(#pJuice)" stroke="#53318c" strokeWidth={2.6} strokeLinejoin="round" transform={`rotate(${sn(t, 5, rnd(seed)) * 14})`} />
    <path d="M-12 -11L0 -18" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" opacity=".8" />
    <Mini t={t} r={18} feel={feel || (rnd(seed * 3.1) > 0.6 ? 'sleep' : 'wait')} look={sn(t, 3, rnd(seed))} seed={seed} ink="#3a2068" />
  </g>
);
/** dry salt: a tiny cube */
export const Cube: React.FC<{x: number; y: number; r?: number; a?: number; o?: number}> = ({x, y, r = 12, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 12})`} opacity={o} stroke="#6f8aa0" strokeWidth={1.8} strokeLinejoin="round">
    <path d="M0 -13L12 -7V7L0 13L-12 7V-7Z" fill="#fff" />
    <path d="M0 -13L12 -7L0 0L-12 -7Z" fill="#fff" />
    <path d="M0 0L12 -7V7L0 13Z" fill="#d3e2ee" />
    <path d="M0 0L-12 -7V7L0 13Z" fill="#f1f7fb" />
  </g>
);

/* ---- the law of the film: whenever water crosses, it crosses both ways ---- */
export type Mode = 'in' | 'out' | 'even';
/** [from left to right, from right to left]. The outside of a cell is on the left, the inside on the right. */
export const COUNT: Record<Mode, [number, number]> = {in: [5, 2], out: [2, 5], even: [4, 4]};
export type Mover = {i: number; dir: 1 | -1; lane: number; p: number; round: number};
/** every crossing in every scene comes from here. p runs 0..1 and is at the membrane at 0.5 */
export const crossing = (t: number, a: number, mode: Mode, per = 4.6, wave = 1): Mover[] => {
  const [R, Lf] = COUNT[mode],
    n = R + Lf,
    few: 1 | -1 = R < Lf ? 1 : -1;
  return [...Array(n)].map((_, i) => {
    const dir: 1 | -1 = R === Lf ? (i % 2 ? -1 : 1) : i === 2 || i === 5 ? few : ((-few) as 1 | -1),
      q = (t - a) / per - (((i * 3) % n) / n) * wave,
      round = Math.floor(q);
    return {i, dir, lane: i, p: q - round, round};
  });
};
/** how many have crossed since `a`, for the counters */
export const crossed = (t: number, a: number, mode: Mode, dir: 1 | -1, per: number, wave: number) => crossing(t, a, mode, per, wave).filter((m) => m.dir === dir && t > a && m.round >= 0 && m.p > 0.5).length;

/* ---- a cut through a membrane: outside on the left, inside on the right ---- */
export type CutP = {
  t: number; mode: Mode; mx?: number; a?: number; per?: number; wave?: number; wall?: boolean; salt?: number; juice?: number; crowd?: [number, number]; outC?: string; inC?: string; r?: number; y0?: number; y1?: number; umb?: boolean; from?: number; reach?: number; ionsFar?: number; legs?: number; top?: [number, number]; o?: [number, number]; calm?: boolean; skip?: [number, number]; memC?: string; low?: number; children?: any;
};
export const memX = (y: number, t: number, mx: number) => mx + Math.sin(y / 150 + t * 0.7) * 7;
export const Cut: React.FC<CutP> = ({t, mode, mx = 960, a = 0, per = 4.6, wave = 1, wall, salt = 0, juice = 0, crowd = [8, 8], outC = '#7fd8ea', inC = '#d9c6ff', r = 30, y0 = 60, y1 = 1020, umb, from = 0, reach = 1180, ionsFar = 0, legs = 1, top = [-400, -400], o = [0.34, 0.42], calm, skip, memC, low = 1010, children}) => {
  const M = t < from ? [] : crossing(t, a, mode, per, wave),
    n = COUNT[mode][0] + COUNT[mode][1],
    sp = (y1 - y0) / n,
    laneY = (i: number) => y0 + (i + 0.5) * sp,
    // a little door opens in the membrane only while water walks through it
    open = [...Array(n)].map((_, i) => M.filter((m) => m.lane === i).reduce((s, m) => Math.max(s, cl(1.6 - (Math.abs(m.p - 0.5) * 2 * reach) / 70)), 0)),
    inSkip = (y: number) => skip && y > skip[0] && y < skip[1];
  const seg: P[] = [];
  let y = -80;
  open.forEach((q, i) => {
    if (q > 0.02 && !inSkip(laneY(i))) {
      seg.push([y, laneY(i) - q * r * 1.35]);
      y = laneY(i) + q * r * 1.35;
    }
  });
  if (skip) {
    const j = seg.findIndex(([, b]) => b > skip[0]);
    if (j < 0) {
      seg.push([y, skip[0]]);
      y = skip[1];
    } else {
      const [s0, s1] = seg[j];
      seg.splice(j, 1, [s0, skip[0]], [skip[1], s1]);
    }
  }
  seg.push([y, 1160]);
  const line = ([p, q]: P) => {
    const k = Math.max(2, Math.ceil((q - p) / 34));
    return 'M' + [...Array(k + 1)].map((_, i) => `${memX(mix(p, q, i / k), t, mx).toFixed(1)} ${mix(p, q, i / k).toFixed(1)}`).join('L');
  };
  const wx = mx - 170,
    surf = (x0: number, x1: number, h: number, s: number) => `M${x0} 1500V${h}` + [...Array(25)].map((_, i) => `L${mix(x0, x1, i / 24)} ${h + Math.sin(i * 0.9 + t * 2 + s) * 5}`).join('') + `V1500Z`;
  return (
    <g>
      <path d={surf(-900, mx, top[0], 0)} fill={outC} opacity={o[0]} />
      <path d={surf(mx, 2900, top[1], 2)} fill={inC} opacity={o[1]} />
      {top[0] > -300 && [[-900, mx, top[0]], [mx, 2900, top[1]]].map(([p, q, h], i) => <path key={i} d={`M${p} ${h}` + [...Array(25)].map((_, k) => `L${mix(p, q, k / 24)} ${h + Math.sin(k * 0.9 + t * 2 + i * 2) * 5}`).join('')} stroke="#fff" strokeWidth={9} fill="none" opacity=".85" />)}
      {wall && (
        <g>
          {/* the wall is a net: water and salt both walk through its holes */}
          <rect x={wx - 34} y={-90} width={68} height={1260} fill="#9ccc66" stroke={LEAF} strokeWidth={5} opacity=".95" />
          <rect x={wx - 26} y={-90} width={14} height={1260} fill="#eaf8c4" opacity=".75" />
          {[...Array(n * 2 + 2)].map((_, i) => (
            <rect key={i} x={wx - 38} y={y0 + (i - 0.5) * (sp / 2) - sp * 0.19 + sp / 4} width={76} height={sp * 0.38} rx={16} fill={mixc(outC, '#ffffff', 0.35)} stroke={LEAF} strokeWidth={4} />
          ))}
        </g>
      )}
      {([[crowd[0], -1], [crowd[1], 1]] as P[]).map(([c, d]) =>
        [...Array(c)].map((_, i) => {
          const u = (i + 0.5) / c,
            x = mx + d * (wall && d < 0 ? 300 : 150 + 0) + d * ((rnd(i * 3.7 + d) * 0.9 + 0.1) * 720),
            yy = Math.max(d < 0 ? top[0] + 60 : top[1] + 60, 40 + u * 980 + (rnd(i * 5.1 + d) - 0.5) * 60);
          return <H2O key={d + '_' + i} t={t} x={x + sn(t, 4 + rnd(i) * 2, rnd(i * 2)) * 26} y={yy + sn(t, 3.4 + rnd(i * 4), rnd(i)) * 16} r={r * 0.62} feel={i % 4 === 0 ? 'sleep' : 'wait'} look={sn(t, 5, rnd(i))} seed={i + 9} legs={0} o={0.62} />;
        }),
      )}
      {/* the membrane, with small doors */}
      <g fill="none" strokeLinecap="round">
        {seg.filter(([p, q]) => q > p).map((s, i) => (
          <g key={i}>
            <path d={line(s)} stroke="#4c2c86" strokeWidth={48} />
            <path d={line(s)} stroke={memC || '#b48cf0'} strokeWidth={38} />
            <path d={line(s)} stroke="#e5d1ff" strokeWidth={10} transform="translate(-9 0)" />
            <path d={line(s)} stroke="#7d52c4" strokeWidth={5} strokeDasharray="2 17" transform="translate(9 0)" />
          </g>
        ))}
      </g>
      {[...Array(salt)].map((_, i) => {
        const far = i >= salt - ionsFar,
          Y = y0 + (((i * 5) % (n + 1)) * sp * n) / n,
          sw = calm ? 60 : 120 + rnd(i * 2.3) * 190,
          x = far ? mx - 330 - rnd(i * 4.1) * 560 + sn(t, 5 + rnd(i) * 3, rnd(i * 6)) * 40 : mx - 28 - r * 1.12 - (calm ? 60 + i * 30 : 0) - Math.abs(sn(t, 5.2 + rnd(i) * 3, rnd(i * 7))) * sw,
          yy = far ? 70 + rnd(i * 7.7) * 930 : Y + (calm ? sn(t, 4, rnd(i)) * 14 : 0),
          hit = !far && !calm && x > mx - 28 - r * 1.12 - 16;
        return <Ion key={'s' + i} t={t} x={x} y={cl(yy, Math.max(56, top[0] + 60), low)} r={r * 0.95} kind={((i >> 1) % 2) as 0 | 1} feel={hit ? 'shock' : calm ? 'wait' : i % 3 ? 'grump' : 'wait'} look={0.7} seed={i} a={sn(t, 4, rnd(i)) * 10} />;
      })}
      {[...Array(juice)].map((_, i) => {
        const near = i < n + 1,
          Y = near ? y0 + (((i * 5 + 1) % (n + 1)) * sp * n) / n : 80 + rnd(i * 5.3) * 900;
        const x = near ? mx + 32 + r + (calm ? 60 + i * 30 : 0) + (calm ? 0 : rnd(i * 9 + 4) * 150) + Math.abs(sn(t, 6 + rnd(i) * 3, rnd(i * 5))) * (calm ? 60 : 130 + rnd(i) * 160) : mx + 300 + rnd(i * 3.3) * 560 + sn(t, 6, rnd(i)) * 30;
        return <Juice key={'j' + i} t={t} x={x} y={cl(Y, Math.max(56, top[1] + 60), low)} r={r * 0.9} seed={i + 20} />;
      })}
      {M.map((m) => {
        const s = m.p * 2 - 1,
          x = mx + m.dir * s * reach,
          near = cl(1 - Math.abs(s) * 9);
        const lonely = umb && m.dir === (COUNT[mode][0] < COUNT[mode][1] ? 1 : -1);
        return <H2O key={'m' + m.i} t={t} x={x} y={laneY(m.lane) + Math.sin(s * 9 + m.i * 2) * 16 * (1 - near)} r={r} look={m.dir * 0.9} feel="go" seed={m.i} legs={legs} umb={lonely} />;
      })}
      {children}
    </g>
  );
};
/** the count beside an arrow: how many crossed, and which way */
export const Count: React.FC<{t: number; a: number; b?: number; x: number; y: number; dir: 1 | -1; n: number | string; s?: number; c?: string}> = ({t, a, b = 1e9, x, y, dir, n, s = 1, c = '#1f74c9'}) =>
  t < a || t > b ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * popIn(t, a) * (1 - pr(t, b - 0.2, b))})`}>
      <g transform={`scale(${dir} 1) translate(${sn(t, 0.9) * 5} 0)`}>
        <path d="M-120 -44H40V-78L142 0L40 78V44H-120Z" fill={c} stroke="#fff" strokeWidth={12} strokeLinejoin="round" />
        <path d="M-120 -44H40V-78L142 0L40 78V44H-120Z" fill={c} stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <text x={-dir * 26} y={27} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={78} fill="#fff">
        {n}
      </text>
    </g>
  );

/* ---- the twins ---- */
export type TwinP = {t: number; x: number; y: number; s?: number; size?: number; k?: number; bend?: number; band?: 'aqua' | 'coral' | null; mood?: Mood; lx?: number; ly?: number; shut?: number; arms?: [P | null, P | null]; legs?: 'stand' | 'sit' | 'none'; go?: number; a?: number; flip?: boolean; seed?: number; bandDown?: number; bandO?: number; old?: boolean; shade?: boolean; tag?: number; children?: any};
/** firm or wrinkled (k), upright or flopping over (bend). x,y = the ground between its feet; its middle is 140 s above */
export const Twin: React.FC<TwinP> = ({t, x, y, s = 1, size: z = 1, k = 0, bend = 0, band = null, mood = 'calm', lx = 0, ly = 0, shut = 0, arms = [null, null], legs = 'stand', go = 0, a = 0, flip, seed = 0, bandDown = 0, bandO = 1, old, shade = true, tag = 0, children}) => {
  const R = 100 * z,
    ph = (t * 1.9 + seed) * Math.PI * 2,
    breath = 1 + sn(t, 3.1, seed * 0.3) * 0.008;
  const W = (px: number, py: number): P => {
    const q = cl((R - py) / (2 * R));
    return [px + bend * q * q * 92, py + Math.abs(bend) * q * q * 46];
  };
  const ring = (r: number) =>
    'M' +
    [...Array(73)]
      .map((_, i) => {
        const g = (i / 72) * Math.PI * 2,
          q = r * (1 + k * (0.026 * Math.sin(7 * g + seed) + 0.022 * Math.sin(13 * g + 1) + 0.012 * Math.sin(19 * g)) - k * 0.012);
        return W(Math.cos(g) * q, Math.sin(g) * q).map((v) => v.toFixed(1)).join(' ');
      })
      .join('L') +
    'Z';
  const warp = (pts: P[]) => pts.map(([p, q]) => W(p * z, q * z).map((v) => v.toFixed(1)).join(' ')).join('L');
  const bandEdge = (yy: number): P[] => {
    const w = Math.sqrt(Math.max(0, 101 * 101 - yy * yy));
    return [...Array(13)].map((_, i) => [mix(-w, w, i / 12), yy + 9 * (1 - (i / 6 - 1) ** 2)] as P);
  };
  const by = -52 + bandDown * 50,
    bob = Math.abs(Math.sin(ph)) * 8 * go,
    [fx, fy] = W(0, -2 * z),
    skin = mixc('#eef9c9', '#e2dfa6', k);
  const hand = (d: number): P => arms[d > 0 ? 1 : 0] || [d * (R + 20 + sn(t, 2.6, d * 0.2) * 3 + Math.sin(ph + d) * 10 * go), 70 + bend * d * 10 + Math.sin(ph) * 6 * go];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      {shade && legs !== 'none' && <ellipse cy={2} rx={92 * z} ry={12} fill="#28506a" opacity=".3" />}
      <g transform={`rotate(${a} 0 -20)`}>
        {legs !== 'none' &&
          [-1, 1].map((d) => {
            const q = ph + (d > 0 ? Math.PI : 0),
              X = legs === 'sit' ? d * 52 : d * 32 + Math.sin(q) * 22 * go,
              Y = legs === 'sit' ? 0 : -Math.max(0, Math.cos(q)) * 16 * go;
            const D = `M${d * 30} ${-60 - bob}Q${d * 38 + (legs === 'sit' ? d * 30 : 0)} ${-30 + Y} ${X} ${Y - 10}`;
            return (
              <g key={d}>
                <path d={D} stroke={LEAF} strokeWidth={15} fill="none" />
                <path d={D} stroke="#7cc46a" strokeWidth={8} fill="none" />
                <path d={`M${X - 15} ${Y}Q${X - 17} ${Y - 17} ${X} ${Y - 17}Q${X + (d > 0 ? 24 : 20)} ${Y - 14} ${X + 22} ${Y}Z`} fill="#fff" stroke={LEAF} strokeWidth={4} />
              </g>
            );
          })}
        <g transform={`translate(0 ${-140 - bob}) scale(${breath} ${2 - breath})`}>
          <path d={ring(R)} fill="url(#pPeel)" stroke={LEAF} strokeWidth={6} />
          <path d={ring(R * 0.89)} fill="#d6eda0" stroke="#8fbf5a" strokeWidth={2} />
          <path d={ring(R * 0.84)} fill="url(#pFlesh)" />
          <path d={ring(R * 0.84)} fill="#c7a848" opacity={0.3 * k} />
          {[...Array(12)].map((_, i) => {
            const g = (i / 12) * Math.PI * 2 + 0.26,
              [sx, sy] = W(Math.cos(g) * R * 0.7, Math.sin(g) * R * 0.7);
            return <ellipse key={i} cx={sx} cy={sy} rx={R * 0.085} ry={R * 0.036} fill="#fbfde8" stroke="#a9c96a" strokeWidth={2} transform={`rotate(${(g * 180) / Math.PI} ${sx} ${sy})`} />;
          })}
          {k > 0.08 && (
            <g fill="none" stroke="#a08a3c" strokeWidth={3.6} opacity={cl(k * 1.3)}>
              {[[-40, 6, 14], [40, 6, -14], [-44, 14, 10], [44, 14, -10]].map(([px, py, c], i) => {
                const [q, w] = W(px * z, py * z);
                return <path key={i} d={`M${q - 11} ${w}q11 9 22 ${c > 0 ? 1 : -1}`} />;
              })}
              {[-34, -26].map((yy) => {
                const [q, w] = W(0, yy * z);
                return <path key={yy} d={`M${q - 26} ${w}q8 -7 15 0t14 0t14 0t8 -2`} />;
              })}
              {[...Array(14)].map((_, i) => {
                const g = (i / 14) * Math.PI * 2 + 0.1,
                  A = W(Math.cos(g) * R * 0.8, Math.sin(g) * R * 0.8),
                  B = W(Math.cos(g + 0.06) * R * 0.97, Math.sin(g + 0.06) * R * 0.97);
                return <path key={i} d={`M${A}L${B}`} stroke="#5d7a3a" />;
              })}
            </g>
          )}
          <path d={`M${warp([[-98, 22], [-62, 50], [-30, 50], [0, 80], [30, 50], [62, 50], [98, 22], [88, 50], [68, 74], [38, 93], [0, 100], [-38, 93], [-68, 74], [-88, 50]])}Z`} fill="url(#pPeel)" stroke={LEAF} strokeWidth={5} />
          <path d={`M${warp([[-62, 50], [-30, 48], [0, 80], [-22, 88], [-28, 70], [-46, 70]])}Z`} fill="#57b061" stroke={LEAF} strokeWidth={4} />
          <path d={`M${warp([[62, 50], [30, 48], [0, 80], [22, 88], [28, 70], [46, 70]])}Z`} fill="#57b061" stroke={LEAF} strokeWidth={4} />
          <g transform={`translate(${fx} ${fy}) rotate(${bend * 13}) scale(${z})`}>
            <ellipse cx={-42} cy={14} rx={10} ry={6} fill="#ff8f7a" opacity={0.42 * (1 - k)} />
            <ellipse cx={42} cy={14} rx={10} ry={6} fill="#ff8f7a" opacity={0.42 * (1 - k)} />
            <Face t={t} r={84} mood={mood} lx={lx} ly={ly} skin={skin} ink="#1c3527" seed={seed} gap={0.33} shut={shut} />
            {k > 0.55 && <path d="M-40 -24q10 -7 22 -2M40 -24q-10 -7 -22 -2" stroke="#8b7a3c" strokeWidth={4} fill="none" />}
            {old && (
              <g stroke="#7d8a92" strokeWidth={2.5}>
                <path d="M-46 -22Q-32 -40 -14 -24Q-30 -26 -46 -22ZM46 -22Q32 -40 14 -24Q30 -26 46 -22Z" fill="#fff" />
                <Tache x={0} y={15} s={1.15} c="#ffffff" />
                <circle cx={-28} cy={-6} r={18} fill="none" stroke="#c98a1e" strokeWidth={4} />
                <circle cx={28} cy={-6} r={18} fill="none" stroke="#c98a1e" strokeWidth={4} />
                <path d="M-10 -8q10 -6 20 0" fill="none" stroke="#c98a1e" strokeWidth={4} />
              </g>
            )}
          </g>
          {band && bandO > 0 && (
            <g opacity={cl(bandO)}>
              <path d={`M${warp([...bandEdge(by - 25), ...bandEdge(by).reverse()])}Z`} fill={band === 'aqua' ? AQUA : CORAL} stroke={LEAF} strokeWidth={5} />
              <path d={`M${warp(bandEdge(by - 17))}`} stroke="#fff" strokeWidth={5} strokeDasharray="3 9" fill="none" opacity=".85" />
            </g>
          )}
          {k < 0.35 && (
            <g opacity={1 - k * 2.6} fill="none" stroke="#fff">
              <path d={`M${warp([[-93, -18], [-86, -42], [-72, -62]])}`} strokeWidth={7} opacity=".75" />
              <path d={`M${warp([[-70, 14], [-72, -4], [-68, -20]])}`} strokeWidth={6} opacity=".7" />
            </g>
          )}
          {tag > 0 && (
            <g transform={`translate(0 ${mix(-60, 58, tag)}) scale(${tag})`} stroke={NAVY} strokeWidth={4}>
              <path d="M-26 -14L-54 -22M26 -14L54 -22" fill="none" stroke="#c98a1e" />
              <rect x={-36} y={-18} width={72} height={48} rx={10} fill="#fffaf0" />
              <circle cy={6} r={17} fill="#ffd23a" />
              <path d="M-10 4q4 4 8 0M2 4q4 4 8 0M-4 13q4 2 8 0" fill="none" strokeWidth={3} />
            </g>
          )}
          {[-1, 1].map((d) => {
            const [hx, hy] = hand(d),
              [ax, ay] = W(d * R * 0.95, 16 * z),
              D = `M${ax} ${ay}Q${(ax + hx) / 2 + d * 16} ${(ay + hy) / 2 + 12} ${hx} ${hy}`;
            return (
              <g key={d}>
                <path d={D} stroke={LEAF} strokeWidth={15} fill="none" />
                <path d={D} stroke={mixc('#7cc46a', '#a7b765', k)} strokeWidth={8} fill="none" />
                <circle cx={hx} cy={hy} r={12} fill={mixc('#e9f7bd', '#dcd89c', k)} stroke={LEAF} strokeWidth={4} />
              </g>
            );
          })}
          {children}
        </g>
      </g>
    </g>
  );
};
/** a twin lying back in water: only what is above the water is clear. y = the water line */
export const Floater: React.FC<TwinP & {id: string; deep?: number}> = ({id, x, y, s = 1, a = 0, deep = 20, t, ...q}) => {
  const Y = y + sn(t, 2.9, q.seed) * 5;
  const body = <Twin {...q} t={t} x={x} y={Y + (140 - deep) * s} s={s} a={a} legs="none" />;
  return (
    <g>
      <ellipse cx={x} cy={Y + 6 * s} rx={150 * s} ry={26 * s} fill="#fff" opacity=".35" />
      <clipPath id={id + 'a'}>
        <rect x={x - 400 * s} y={Y - 500 * s} width={800 * s} height={500 * s} />
      </clipPath>
      <clipPath id={id + 'b'}>
        <rect x={x - 400 * s} y={Y} width={800 * s} height={140 * s} />
      </clipPath>
      <g clipPath={`url(#${id}b)`} opacity=".42">
        {body}
      </g>
      <g clipPath={`url(#${id}a)`}>{body}</g>
      {[0, 1, 2].map((i) => {
        const p = (t * 0.32 + i / 3) % 1;
        return <ellipse key={i} cx={x} cy={Y + 2} rx={(104 + p * 90) * s} ry={(12 + p * 16) * s} fill="none" stroke="#fff" strokeWidth={5 * (1 - p)} opacity={0.9 * (1 - p)} />;
      })}
    </g>
  );
};

/* ---- a whole plant cell: a stiff wall outside, a soft bag inside ---- */
const squircle = (a: number, b: number, e: number, wob: number, t: number, seed = 0) =>
  'M' +
  [...Array(65)]
    .map((_, i) => {
      const g = (i / 64) * Math.PI * 2,
        c = Math.cos(g),
        s = Math.sin(g),
        q = 1 + (wob * (Math.sin(7 * g + seed) + 0.7 * Math.sin(11 * g + 1 + t * 0.6))) / 100;
      return `${(Math.sign(c) * Math.abs(c) ** (2 / e) * a * q).toFixed(1)} ${(Math.sign(s) * Math.abs(s) ** (2 / e) * b * q).toFixed(1)}`;
    })
    .join('L') +
  'Z';
export type CellP = {t: number; x: number; y: number; w?: number; h?: number; f?: number; mood?: Mood; lx?: number; ly?: number; shut?: number; juice?: number; wall?: number; shift?: number; gapIons?: number; glow?: number; seed?: number; coat?: number; children?: any};
/** f = how full the bag is: 1 touches the wall, 0.6 has come away from it. The wall never changes. coat 0..1 = the wall folding round it */
export const PlantCell: React.FC<CellP> = ({t, x, y, w = 440, h = 380, f = 1, mood = 'calm', lx = 0, ly = 0, shut = 0, juice = 8, wall = 1, shift = 0, gapIons = 0, glow = 0, seed = 0, children}) => {
  const T = w * 0.075,
    a = (w / 2 - T * 0.7) * f,
    b = (h / 2 - T * 0.7) * f,
    e = mix(2.3, 5, cl((f - 0.6) / 0.4)),
    bag = squircle(a, b, e, (1 - Math.min(f, 1)) * 9, t, seed);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      {wall > 0 && (
        <g opacity={cl(wall)}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.12} fill="#bfeaf4" stroke={LEAF} strokeWidth={6} />
        </g>
      )}
      {[...Array(gapIons)].map((_, i) => {
        // salt in the gap: it came through the wall and stops at the bag
        const g = (i / gapIons) * Math.PI * 2 + 0.3,
          q = mix(a * 1.02 + w * 0.045, w / 2 - T * 1.3, 0.5 + 0.4 * Math.abs(sn(t, 4, rnd(i)))),
          q2 = mix(b * 1.02 + w * 0.045, h / 2 - T * 1.3, 0.5 + 0.4 * Math.abs(sn(t, 4, rnd(i))));
        const c = Math.cos(g),
          s = Math.sin(g);
        return <Ion key={i} t={t} x={Math.sign(c) * Math.abs(c) ** 0.6 * q} y={Math.sign(s) * Math.abs(s) ** 0.6 * q2} r={w * 0.028} kind={i % 2} seed={i} />;
      })}
      <g transform={`translate(${shift} 0)`}>
        <path d={bag} fill="url(#pBag)" stroke="#4c2c86" strokeWidth={w * 0.034 + 5} />
        <path d={bag} fill="url(#pBag)" stroke={glow > 0 ? mixc('#b48cf0', '#f3d9ff', glow) : '#b48cf0'} strokeWidth={w * 0.034} />
        <path d={`M${-a * 0.72} ${-b * 0.4}Q${-a * 0.7} ${-b * 0.74} ${-a * 0.3} ${-b * 0.76}`} stroke="#fff" strokeWidth={w * 0.022} fill="none" strokeLinecap="round" opacity=".9" />
        {[...Array(juice)].map((_, i) => {
          const g = (i / juice) * Math.PI * 2 + 0.5;
          return <Juice key={i} t={t} x={Math.cos(g) * a * 0.72 + sn(t, 4, rnd(i)) * 5} y={Math.sin(g) * b * 0.7 + sn(t, 3.3, rnd(i * 2)) * 5} r={w * 0.036} seed={i + seed} />;
        })}
        <Face t={t} r={Math.min(a, b) * 0.86} mood={mood} lx={lx} ly={ly} shut={shut} skin="#eefadd" ink="#2c2358" seed={seed} gap={0.3} />
        {children}
      </g>
      {wall > 0 && (
        <g opacity={cl(wall)} fill="none">
          <rect x={-w / 2 + T / 2} y={-h / 2 + T / 2} width={w - T} height={h - T} rx={w * 0.1} stroke={LEAF} strokeWidth={T + 7} />
          <rect x={-w / 2 + T / 2} y={-h / 2 + T / 2} width={w - T} height={h - T} rx={w * 0.1} stroke="#a9d873" strokeWidth={T - 1} />
          <rect x={-w / 2 + T / 2} y={-h / 2 + T / 2} width={w - T} height={h - T} rx={w * 0.1} stroke="#e8f8c0" strokeWidth={T * 0.32} transform={`translate(${-T * 0.16} ${-T * 0.16})`} />
          <rect x={-w / 2 + T / 2} y={-h / 2 + T / 2} width={w - T} height={h - T} rx={w * 0.1} stroke="#d2f1f8" strokeWidth={T * 0.86} strokeDasharray={`${w * 0.022} ${w * 0.085}`} />
        </g>
      )}
    </g>
  );
};

/* ---- a red blood cell: no wall ---- */
export const Blood: React.FC<{t: number; x: number; y: number; r?: number; shrink?: number; swell?: number; mood?: Mood; lx?: number; ly?: number; seed?: number; o?: number; soft?: number}> = ({t, x, y, r = 100, shrink = 0, swell = 0, mood = 'calm', lx = 0, ly = 0, seed = 0, o = 1, soft = 0}) => {
  const R = r * (1 - 0.24 * shrink + 0.2 * swell),
    fl = mix(0.82, 1, Math.max(swell, shrink * 0.6)) + soft * 0.1;
  const d =
    'M' +
    [...Array(97)]
      .map((_, i) => {
        const g = (i / 96) * Math.PI * 2,
          q = R * (1 + shrink * 0.13 * Math.abs(Math.sin(6 * g + 0.4)) ** 3 * 1.6 - shrink * 0.06);
        return `${(Math.cos(g) * q * (1 - soft * 0.12)).toFixed(1)} ${(Math.sin(g) * q * fl).toFixed(1)}`;
      })
      .join('L') +
    'Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 3.7, seed) * 3})`} opacity={o} strokeLinejoin="round">
      <path d={d} fill="url(#pBlood)" stroke="#6d1420" strokeWidth={r * 0.055} />
      <ellipse rx={R * 0.68} ry={R * 0.68 * fl} fill="#c8333a" opacity={0.42 * (1 - swell) * (1 - shrink * 0.5)} />
      <ellipse cx={-R * 0.45} cy={-R * 0.56 * fl} rx={R * 0.22} ry={R * 0.09} fill="#fff" opacity=".75" transform={`rotate(-30 ${-R * 0.45} ${-R * 0.56 * fl})`} />
      <Face t={t} r={R * 0.92} mood={mood} lx={lx} ly={ly} skin="#e5645a" ink="#4d0e18" seed={seed} gap={0.3} />
    </g>
  );
};

/* ---- a germ: a rod in a coat. loose 0..1 = its inside has shrunk away from the coat ---- */
export const Germ: React.FC<{t: number; x: number; y: number; s?: number; loose?: number; go?: number; mood?: Mood; lx?: number; seed?: number; bag?: boolean; plan?: number}> = ({t, x, y, s = 1, loose = 0, go = 0, mood = 'happy2', lx = 0.6, seed = 0, bag = true, plan = 0}) => {
  const ph = (t * 2 + seed * 0.37) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 7 * go,
    q = 1 - loose * 0.36;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#124b45" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2} rx={100} ry={11} fill="#8a4a10" opacity=".3" stroke="none" />
      {[-44, -14, 20, 50].map((d, i) => (
        <path key={d} d={`M${d} -36L${d + Math.sin(ph + i * 1.7) * 13 * go} -4h9`} fill="none" strokeWidth={7} />
      ))}
      <path d={`M-104 ${-80 - bob}q-30 ${sn(t, 0.9) * 16} -58 ${sn(t, 0.9, 0.2) * 14}`} fill="none" />
      <g transform={`translate(0 ${-78 - bob})`}>
        <rect x={-108} y={-48} width={216} height={96} rx={48} fill="#e6fff6" />
        <rect x={-98 * q} y={-39 * q + loose * 9} width={196 * q} height={78 * q} rx={39 * q} fill="url(#pGerm)" strokeWidth={4} />
        <g transform={`translate(${40 * q} ${loose * 9})`}>
          <Face t={t} r={64 * mix(1, 0.82, loose)} mood={mood} lx={lx} skin="#7fdcc4" ink="#0f3d38" seed={seed} gap={0.36} />
        </g>
        <path d="M-80 -30Q-60 -42 -30 -42" stroke="#fff" strokeWidth={6} fill="none" opacity=".8" />
      </g>
      {bag && <Case x={118} y={0} s={0.62} seed={seed} />}
      {plan > 0 && (
        <g transform={`translate(20 ${-190 - bob}) scale(${plan}) rotate(-5)`}>
          <rect x={-84} y={-62} width={168} height={118} rx={6} fill="#dff1ff" />
          <path d="M-50 34V-10L0 -44L50 -10V34ZM-14 34V6H14V34M-36 0H-20V14H-36Z" fill="none" stroke="#2b7fc4" strokeWidth={6} />
        </g>
      )}
    </g>
  );
};
export const Case: React.FC<{x: number; y: number; s?: number; seed?: number}> = ({x, y, s = 1, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#5a2a14" strokeWidth={6} strokeLinejoin="round">
    <path d="M-22 -94V-112H22V-94" fill="none" />
    <rect x={-62} y={-94} width={124} height={90} rx={12} fill={['#ff8f6b', '#6fb7e8', '#c79be8'][seed % 3]} />
    <path d="M-34 -94V-4M34 -94V-4" stroke="#fff3d8" strokeWidth={9} />
    <rect x={-10} y={-62} width={20} height={16} rx={4} fill="url(#pBrass)" strokeWidth={4} />
  </g>
);

/* ---- spa props ---- */
export const Sign: React.FC<{x: number; y: number; s?: number; kind: 'drop' | 'salt'; towel?: boolean; t: number}> = ({x, y, s = 1, kind, towel, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={2} rx={60} ry={9} fill="#28506a" opacity=".3" stroke="none" />
    <rect x={-11} y={-190} width={22} height={190} fill="url(#pWood)" />
    <rect x={-130} y={-390} width={260} height={210} rx={22} fill="#fffaf0" />
    <rect x={-114} y={-374} width={228} height={178} rx={14} fill={kind === 'drop' ? '#cdf3f7' : '#ffe0d6'} stroke="none" />
    {kind === 'drop' ? (
      <g>
        <path d="M0 -362C26 -326 48 -300 48 -266A48 48 0 0 1 -48 -266C-48 -300 -26 -326 0 -362Z" fill="#46b4ea" />
        <path d="M-26 -262A28 28 0 0 0 -4 -238" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    ) : (
      <g>
        <path d="M-96 -204Q-60 -262 -30 -272Q0 -300 34 -270Q66 -256 96 -204Z" fill="#fff" />
        {[[-52, -222], [-14, -240], [24, -226], [58, -218], [-30, -212], [4, -216]].map(([a, b], i) => (
          <Cube key={i} x={a} y={b} r={11} a={i * 17} />
        ))}
        <g transform="translate(6 -316)">
          <path d="M-44 6Q-52 -30 -20 -36Q8 -46 34 -28Q54 -10 40 14Q24 34 -8 30Q-36 30 -44 6Z" fill="#8a5a86" />
          <path d="M-28 -14q14 10 4 26M-4 -26q12 14 2 34q-4 8 4 16M20 -20q10 12 0 26" stroke="#5b3259" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      </g>
    )}
    {towel && (
      <g>
        <path d={`M-96 -396H-10V-250Q-30 ${-240 + sn(t, 2) * 5} -53 -250T-96 -250Z`} fill={CORAL} />
        <path d="M-96 -290H-10" stroke="#fff" strokeWidth={9} />
      </g>
    )}
  </g>
);
/** the picture of grandfather, or of whoever looks like him */
export const Portrait: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-170} y={-200} width={340} height={400} rx={18} fill="#28506a" opacity=".25" transform="translate(12 16)" />
    <rect x={-170} y={-200} width={340} height={400} rx={18} fill="url(#pBrass)" stroke="#6b4410" strokeWidth={7} />
    <rect x={-138} y={-168} width={276} height={336} rx={8} fill="#cfe9ee" stroke="#6b4410" strokeWidth={5} />
    <clipPath id={'po' + Math.round(x)}>
      <rect x={-136} y={-166} width={272} height={332} />
    </clipPath>
    <g clipPath={`url(#po${Math.round(x)})`}>
      <circle cy={-10} r={150} fill="#fff" opacity=".4" />
      <Twin t={1} x={-6} y={138} s={1.02} size={0.9} k={1} bend={0.28} mood="calm" old seed={2} arms={[null, [104, 60]]} shade={false} />
      <path d="M96 150V26Q96 4 78 6" stroke="#6b4410" strokeWidth={13} fill="none" strokeLinecap="round" />
    </g>
  </g>
);
/** a lunch box that thinks it is a taxi. lid 0..1 */
export const Taxi: React.FC<{t: number; x: number; y: number; s?: number; lid?: number; go?: number; children?: any}> = ({t, x, y, s = 1, lid = 0, go = 0, children}) => {
  const j = go * Math.sin(t * 26) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
      <ellipse cy={6} rx={300} ry={24} fill="#28506a" opacity=".3" stroke="none" />
      <g transform={`translate(0 ${j - 150}) rotate(${-lid * 64} -236 0)`}>
        <path d="M-250 0V-60Q-250 -96 -214 -96H214Q250 -96 250 -60V0Z" fill="#fff6d8" />
        <rect x={-60} y={-134} width={120} height={40} rx={10} fill="#fff" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={-50 + i * 20} y={i % 2 ? -114 : -128} width={20} height={14} fill={NAVY} stroke="none" />
        ))}
        <path d="M-200 -70H40" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      </g>
      {children}
      <g transform={`translate(0 ${j})`}>
        <path d="M-260 -154H260L244 -40Q240 -20 216 -20H-216Q-240 -20 -244 -40Z" fill="url(#pTaxi)" />
        {[...Array(18)].map((_, i) => (
          <rect key={i} x={-252 + i * 28} y={i % 2 ? -126 : -112} width={28} height={14} fill={NAVY} stroke="none" />
        ))}
        <ellipse cx={-206} cy={-70} rx={22} ry={24} fill="#fffbe0" />
        <ellipse cx={206} cy={-70} rx={22} ry={24} fill="#fffbe0" />
        <path d="M-70 -62Q0 -30 70 -62" fill="none" strokeWidth={9} strokeLinecap="round" />
      </g>
      {[-150, 150].map((q) => (
        <g key={q} transform={`translate(${q} -18) rotate(${go * t * 500})`}>
          <circle r={42} fill="#33485a" />
          <circle r={20} fill="url(#pSteel)" />
          <path d="M-14 0H14M0 -14V14" />
        </g>
      ))}
    </g>
  );
};
/** a level ruler laid over two heads */
export const Ruler: React.FC<{x: number; y: number; w: number; a?: number; h?: number}> = ({x, y, w, a = 0, h = 40}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
    <rect x={-w / 2} y={-h} width={w} height={h} rx={5} fill="#ffe9a8" />
    {[...Array(Math.floor(w / 16))].map((_, i) => (
      <path key={i} d={`M${-w / 2 + 8 + i * 16} 0v${i % 5 ? -h * 0.32 : -h * 0.58}`} strokeWidth={3} />
    ))}
  </g>
);

/* ---- kitchen props ---- */
/** a slice lying nearly flat. f = how flat (1 = seen from straight above) */
export const Slice: React.FC<{x: number; y: number; r: number; f?: number; a?: number; k?: number; film?: number; ring?: boolean; children?: any}> = ({x, y, r, f = 0.42, a = 0, k = 0, film = 0, ring, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100} ${(r / 100) * f})`}>
    <ellipse cy={16 / f} rx={100} ry={100} fill="#1d6b3c" stroke={LEAF} strokeWidth={6} />
    <circle r={100} fill="url(#pPeel)" stroke={LEAF} strokeWidth={6} />
    <circle r={89} fill="#d6eda0" />
    <circle r={84} fill="url(#pFlesh)" />
    <circle r={84} fill="#c7a848" opacity={k * 0.3} />
    {[...Array(12)].map((_, i) => (
      <ellipse key={i} cx={60} rx={13} ry={5.4} fill="#fbfde8" stroke="#a9c96a" strokeWidth={2.4} transform={`rotate(${i * 30 + 12})`} />
    ))}
    {[0, 1, 2].map((i) => (
      <path key={i} d="M8 0Q34 -10 46 0Q34 10 8 0Z" fill="#c5e08c" opacity=".8" transform={`rotate(${i * 120 + 40})`} />
    ))}
    {film > 0 && (
      <g opacity={film}>
        <circle r={98} fill="#bff0fb" opacity=".55" />
        <path d="M-70 -40Q-40 -78 10 -78M-80 -14L-78 -20" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
      </g>
    )}
    {ring && (
      <g>
        <circle r={112} fill="none" stroke="#fff" strokeWidth={34} />
        <circle r={112} fill="none" stroke={CORAL} strokeWidth={34} strokeDasharray="88 88" />
        <circle r={130} fill="none" stroke={NAVY} strokeWidth={5} />
        <circle r={94} fill="none" stroke={NAVY} strokeWidth={5} />
      </g>
    )}
    {children}
  </g>
);
export const Bowl: React.FC<{t: number; x: number; y: number; w?: number; water?: number; children?: any}> = ({t, x, y, w = 1000, water = 0, children}) => {
  // seen from the front and a little above. The rim is at y; things float at about y
  const rx = w / 2,
    ry = w * 0.17,
    d = w * 0.36;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cy={d + ry * 0.2} rx={rx * 0.72} ry={ry * 0.5} fill="#28506a" opacity=".28" />
      <ellipse rx={rx} ry={ry} fill="url(#pBowl)" stroke={NAVY} strokeWidth={7} />
      <ellipse rx={rx * 0.94} ry={ry * 0.9} fill="#dfeaf0" />
      <clipPath id={'bw' + Math.round(x) + '_' + Math.round(w)}>
        <path d={`M${-rx * 0.945} ${-900}H${rx * 0.945}V0A${rx * 0.945} ${ry * 0.93} 0 0 1 ${-rx * 0.945} 0Z`} />
      </clipPath>
      <g clipPath={`url(#bw${Math.round(x)}_${Math.round(w)})`}>
        {water > 0 && <ellipse cy={ry * 0.1 * (2 - water)} rx={rx * 0.93 * mix(0.8, 1, water)} ry={ry * 0.88 * mix(0.7, 1, water)} fill="url(#pWater)" opacity={cl(water * 2)} />}
        {water > 0 &&
          [...Array(5)].map((_, i) => {
            const p = (t * 0.25 + i / 5) % 1;
            return <ellipse key={i} cx={(rnd(i) - 0.5) * rx * 0.8} cy={(rnd(i * 3) - 0.4) * ry} rx={p * rx * 0.3} ry={p * ry * 0.3} fill="none" stroke="#fff" strokeWidth={5 * (1 - p)} opacity={(1 - p) * water} />;
          })}
        {children}
      </g>
      <path d={`M${-rx} 0A${rx} ${ry} 0 0 0 ${rx} 0Q${rx * 0.96} ${d * 0.8} ${rx * 0.42} ${d}Q0 ${d + ry * 0.42} ${-rx * 0.42} ${d}Q${-rx * 0.96} ${d * 0.8} ${-rx} 0Z`} fill="url(#pBowl)" stroke={NAVY} strokeWidth={7} />
      <path d={`M${-rx * 0.965} ${ry * 0.28}A${rx} ${ry} 0 0 0 ${rx * 0.965} ${ry * 0.28}`} fill="none" stroke={AQUA} strokeWidth={w * 0.014} />
      <path d={`M${-rx * 0.82} ${d * 0.42}Q${-rx * 0.7} ${d * 0.78} ${-rx * 0.42} ${d * 0.9}`} fill="none" stroke="#fff" strokeWidth={w * 0.016} strokeLinecap="round" />
    </g>
  );
};
export const Chair: React.FC<{x: number; y: number; s?: number; flip?: boolean}> = ({x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke="#5a3322" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={90} ry={10} fill="#8a6a50" opacity=".3" stroke="none" />
    <path d="M-50 -150L-70 0M54 -150L70 0M-20 -146L-30 -14M36 -146L44 -14" stroke="#5a3322" strokeWidth={15} />
    <path d="M-50 -150L-70 0M54 -150L70 0M-20 -146L-30 -14M36 -146L44 -14" stroke="#c98a55" strokeWidth={8} />
    <path d="M-84 -330Q-60 -350 -34 -334Q-18 -240 -14 -200Q40 -190 84 -178Q92 -160 70 -146H-40Q-62 -150 -66 -180Z" fill="#f58a74" />
    <path d="M-72 -318Q-58 -240 -48 -184Q20 -176 70 -168" fill="none" stroke="#ffc0b0" strokeWidth={8} />
  </g>
);
export const Jug: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number}> = ({t, x, y, s = 1, mood = 'calm', lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={2} rx={80} ry={11} fill="#28506a" opacity=".3" stroke="none" />
    <path d="M60 -190Q140 -190 124 -110Q112 -60 66 -56" fill="none" strokeWidth={24} />
    <path d="M60 -190Q140 -190 124 -110Q112 -60 66 -56" fill="none" stroke="#cfe3ec" strokeWidth={13} />
    <path d="M-56 0Q-92 -60 -70 -130Q-54 -170 -58 -210L-86 -232Q-20 -244 56 -226Q52 -170 70 -130Q92 -60 56 0Z" fill="#cfe3ec" />
    <path d="M-50 -20Q-74 -70 -56 -126" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />
    <g transform="translate(0 -96)">
      <Face t={t} r={92} mood={mood} lx={lx} skin="#cfe3ec" ink={NAVY} seed={4} gap={0.32} />
    </g>
  </g>
);
export const TapGuy: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number}> = ({t, x, y, s = 1, mood = 'calm', lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={2} rx={80} ry={11} fill="#28506a" opacity=".3" stroke="none" />
    <path d="M-10 -120V-220Q-10 -290 -76 -290Q-138 -290 -138 -228V-200" fill="none" strokeWidth={42} strokeLinecap="round" />
    <path d="M-10 -120V-220Q-10 -290 -76 -290Q-138 -290 -138 -228V-200" fill="none" stroke="#e8b23c" strokeWidth={30} strokeLinecap="round" />
    <path d="M-20 -130V-222Q-20 -280 -76 -280" fill="none" stroke="#fff0b0" strokeWidth={7} strokeLinecap="round" />
    <path d="M40 -160H96" strokeWidth={26} strokeLinecap="round" />
    <path d="M40 -160H96" stroke="#e8b23c" strokeWidth={15} strokeLinecap="round" />
    <path d="M-66 0L-56 -170Q0 -190 56 -170L66 0Z" fill="url(#pBrass)" />
    <g transform="translate(0 -92)">
      <Face t={t} r={86} mood={mood} lx={lx} skin="#eec25a" ink="#4a3008" seed={6} gap={0.32} />
    </g>
  </g>
);
export const CloudGuy: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number}> = ({t, x, y, s = 1, mood = 'calm', lx = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.7) * 6}) scale(${s})`} strokeLinejoin="round">
    <path d="M-110 40A46 46 0 0 1 -112 -48A62 62 0 0 1 -26 -92A66 66 0 0 1 82 -74A56 56 0 0 1 122 38Z" fill="#fff" stroke="#6f9cba" strokeWidth={6} />
    <path d="M-100 28Q0 44 112 26" stroke="#cfe6f5" strokeWidth={14} fill="none" strokeLinecap="round" />
    <Face t={t} r={92} mood={mood} lx={lx} skin="#ffffff" ink={NAVY} seed={8} gap={0.32} />
  </g>
);
/** notes of a tune whistled by somebody who has nothing to hide */
export const Whistle: React.FC<{t: number; x: number; y: number; s?: number; seed?: number}> = ({t, x, y, s = 1, seed = 0}) => (
  <g>
    {[0, 1].map((i) => {
      const p = (t * 0.7 + i / 2 + seed * 0.3) % 1;
      return (
        <g key={i} transform={`translate(${x + p * 60 * s} ${y - p * 90 * s}) scale(${s * Math.sin(p * Math.PI)}) rotate(${sn(t, 1, i * 0.3) * 14})`} fill={NAVY}>
          <ellipse cx={-10} cy={18} rx={12} ry={9} transform="rotate(-18 -10 18)" />
          <path d="M-1 16V-26Q14 -22 18 -6" stroke={NAVY} strokeWidth={5} fill="none" />
        </g>
      );
    })}
  </g>
);
export const Tomato: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
    <ellipse rx={104} ry={92} fill="url(#pTomato)" stroke="#6d1a14" strokeWidth={7} />
    <path d="M0 -84Q-34 -96 -56 -70Q-30 -74 -16 -62Q-6 -46 2 -62Q22 -74 52 -66Q30 -96 0 -84Z" fill="#4d9e4f" stroke={LEAF} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={-46} cy={-34} rx={22} ry={13} fill="#fff" opacity=".7" transform="rotate(-34 -46 -34)" />
  </g>
);
export const Lettuce: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`} strokeLinejoin="round">
    <path d={`M${[...Array(26)].map((_, i) => ((g) => `${(Math.sin(g) * (i % 2 ? 112 : 84) * 0.98).toFixed(1)} ${(Math.cos(g) * (i % 2 ? 112 : 84)).toFixed(1)}`)((i / 26) * 6.283)).join('Q').replace(/Q([^Q]+)Q/g, 'Q$1 ')}Z`} fill="#8fd05e" stroke={LEAF} strokeWidth={6} />
    <path d="M0 84V-70M0 30L-50 -4M0 30L50 -4M0 -16L-38 -46M0 -16L38 -46" stroke="#dff5b6" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
export const Lemon: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`}>
    <circle r={100} fill="url(#pLemon)" stroke="#8a6410" strokeWidth={7} />
    <circle r={82} fill="#fffbe0" />
    {[...Array(8)].map((_, i) => (
      <path key={i} d="M10 0L70 -22Q78 0 70 22Z" fill="#ffe25a" stroke="#ffe25a" strokeWidth={5} strokeLinejoin="round" transform={`rotate(${i * 45 + 10})`} />
    ))}
  </g>
);
export const Jar: React.FC<{t: number; x: number; y: number; s?: number; children?: any}> = ({t, x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={2} rx={130} ry={15} fill="#6b4a20" opacity=".3" />
    <path d="M-112 -258Q-136 -240 -136 -206V-28Q-136 0 -108 0H108Q136 0 136 -28V-206Q136 -240 112 -258Z" fill="#fff6d0" stroke={NAVY} strokeWidth={7} />
    <path d="M-128 -196V-30Q-128 -8 -106 -8H106Q128 -8 128 -30V-196Q0 -182 -128 -196Z" fill="#f7a52c" />
    {[[-70, -46, 20], [10, -40, -8], [78, -56, 30], [-84, -110, -30], [-14, -98, 14], [62, -122, -20], [-46, -160, 6], [30, -164, 26], [92, -170, -8]].map(([a, b, g], i) => (
      <g key={i} transform={`translate(${a} ${b + sn(t, 4, i * 0.2) * 2}) rotate(${g})`} stroke="#8a3f0c" strokeWidth={4}>
        <path d="M-44 14Q-34 -26 0 -28Q34 -26 44 14Q0 30 -44 14Z" fill="url(#pMango)" />
        <path d="M-44 14Q0 30 44 14Q40 24 34 28Q0 40 -34 28Q-42 22 -44 14Z" fill="#5f9d3c" />
      </g>
    ))}
    {[...Array(9)].map((_, i) => (
      <circle key={i} cx={-110 + rnd(i) * 220} cy={-20 - rnd(i * 3) * 160} r={5} fill="#a3271c" />
    ))}
    <path d="M-104 -230Q-112 -140 -106 -40" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity=".75" />
    <path d="M-122 -270Q0 -292 122 -270L134 -232Q90 -246 66 -230Q30 -246 0 -230Q-34 -246 -66 -230Q-96 -246 -134 -232Z" fill="#ff8f7a" stroke={NAVY} strokeWidth={6} />
    <path d="M-116 -262Q0 -280 116 -262" stroke="#fff" strokeWidth={7} strokeDasharray="4 14" fill="none" strokeLinecap="round" />
    {children}
  </g>
);

/* ---- a very small doorman for a very small door ---- */
export const Tiny: React.FC<{x: number; y: number; s?: number; bow?: number}> = ({x, y, s = 1, bow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={3} strokeLinejoin="round">
    <path d="M-7 0V-30H7V0Z" fill="#fff" />
    <g transform={`rotate(${bow * 52} 0 -28)`}>
      <rect x={-13} y={-62} width={26} height={36} rx={7} fill="#f5c84c" />
      <circle cy={-73} r={11} fill="#cb8c5d" />
      <rect x={-11} y={-92} width={22} height={15} rx={3} fill="#f5c84c" />
    </g>
  </g>
);

/** a place pinned behind (and under) everything, moving with the camera */
export const Set: React.FC<{id: string; v: View; children?: any; op?: number}> = ({id, v, children, op}) => (
  <Place id={id} v={v} d={1} op={op}>
    {children}
  </Place>
);
/** several shots in one scene; each opens as a round window over the last one (or cuts) */
export const Shots: React.FC<{t: number; id: string; s: [number, () => any, (number | 'cut')?, number?][]}> = ({t, id, s}) => {
  let i = 0;
  s.forEach((q, k) => {
    if (t >= q[0]) i = k;
  });
  const [a, C, x = 960, y = 540] = s[i],
    p = pr(t, a, a + 0.5, eio);
  if (!i || p >= 1 || x === 'cut') return <g>{C()}</g>;
  return (
    <g>
      {s[i - 1][1]()}
      <clipPath id={id + i}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id}${i})`}>{C()}</g>
      <circle cx={x} cy={y} r={p * 2100} fill="none" stroke="#fff" strokeWidth={30 * (1 - p) + 8} />
    </g>
  );
};
export const Bubbles: React.FC<{t: number; n?: number; o?: number; seed?: number}> = ({t, n = 22, o = 0.7, seed = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const p = (t * (0.05 + rnd(i + seed) * 0.08) + rnd(i * 3 + seed)) % 1,
        r = 5 + rnd(i * 5) * 13;
      return (
        <g key={i} transform={`translate(${rnd(i * 7 + seed) * 1920 + sn(t, 3, rnd(i)) * 14} ${1120 - p * 1200})`} opacity={o}>
          <circle r={r} fill="#fff" fillOpacity=".25" stroke="#fff" strokeWidth={2.4} />
          <circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.24} fill="#fff" />
        </g>
      );
    })}
  </g>
);
export const Twinkle: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number}> = ({t, a, x, y, r = 120, n = 6}) =>
  t < a ? null : (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = (i / n) * 6.28 + 0.4,
          p = cl(1 - Math.abs(((t - a) * 1.4 + rnd(i)) % 1.4 - 0.5) * 2);
        return <Spark key={i} x={x + Math.cos(g) * r} y={y + Math.sin(g) * r * 0.9} r={24 * p} c="#ffffff" />;
      })}
    </g>
  );
export {Layer};
/** a chair seen from behind, pushed in to the table */
export const ChairBack: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#6b3526" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={76} ry={9} fill="#8a6a50" opacity=".3" stroke="none" />
    <path d="M-34 -120L-56 0M34 -120L56 0" strokeWidth={16} />
    <path d="M-34 -120L-56 0M34 -120L56 0" stroke="#c98a55" strokeWidth={8} />
    <path d="M-56 -290Q0 -316 56 -290Q70 -200 58 -128Q0 -108 -58 -128Q-70 -200 -56 -290Z" fill="#f58a74" />
    <path d="M-40 -278Q0 -294 34 -282" fill="none" stroke="#ffc9bb" strokeWidth={9} />
  </g>
);
export const Clock: React.FC<{t: number; x: number; y: number; s?: number; h: number; face?: boolean}> = ({t, x, y, s = 1, h}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={7}>
    <circle r={92} fill="#fffdf4" />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-3.5} y={-80} width={7} height={i % 3 ? 11 : 19} rx={3} fill={NAVY} stroke="none" transform={`rotate(${i * 30})`} />
    ))}
    <path d="M0 8V-44" strokeWidth={11} strokeLinecap="round" transform={`rotate(${h * 30})`} />
    <path d="M0 10V-68" strokeWidth={6} strokeLinecap="round" stroke="#e0562f" transform={`rotate(${h * 360})`} />
    <circle r={8} fill={NAVY} />
  </g>
);
export const Splash: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string}> = ({t, a, x, y, s = 1, c = '#bff0fb'}) => {
  const d = t - a;
  if (d < 0 || d > 0.9) return null;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={(40 + d * 190) * s} ry={(8 + d * 34) * s} fill="none" stroke="#fff" strokeWidth={8 * (1 - d / 0.9)} />
      {[...Array(13)].map((_, i) => {
        const g = -Math.PI / 2 + (i / 12 - 0.5) * 2.1,
          v = (330 + rnd(i * 3) * 330) * s,
          X = x + (i / 12 - 0.5) * 120 * s + Math.cos(g) * v * d,
          Y = y + Math.sin(g) * v * d + 780 * s * d * d;
        return Y > y + 14 ? null : <ellipse key={i} cx={X} cy={Y} rx={(6 + rnd(i) * 9) * s * cl(d * 6)} ry={(8 + rnd(i) * 12) * s * cl(d * 6)} fill={c} stroke="#3a9cc4" strokeWidth={2.5} transform={`rotate(${(g * 180) / Math.PI + 90} ${X} ${Y})`} />;
      })}
    </g>
  );
};

/** the few who cross at one place of a whole cell: always 5 and 2, or 4 and 4 */
export const Walkers: React.FC<{t: number; a?: number; mode: Mode; mx: number; y0: number; y1: number; reach?: number; per?: number; r?: number; legs?: number; wave?: number; o?: number}> = ({t, a = 0, mode, mx, y0, y1, reach = 300, per = 3, r = 24, legs = 1, wave = 1, o = 1}) => {
  const M = crossing(t, a, mode, per, wave);
  return (
    <g opacity={o}>
      {M.map((m) => {
        const k = cl(Math.min(m.p, 1 - m.p) * 9);
        return k <= 0.02 ? null : <H2O key={m.i} t={t} x={mx + m.dir * (m.p * 2 - 1) * reach} y={mix(y0, y1, (m.lane + 0.5) / M.length)} r={r * k} look={m.dir} seed={m.i} legs={legs} />;
      })}
    </g>
  );
};
/** the door in the membrane where the doorman works */
export const Doorway: React.FC<{x: number}> = ({x}) => (
  <g transform={`translate(${x - 1090} 0)`}>
    <path d="M1030 990V190Q1030 120 1090 120T1150 190V990H1126V196Q1124 146 1090 146T1054 196V990Z" stroke="#6b4410" strokeWidth={6} fill="url(#pBrass)" strokeLinejoin="round" />
    <path d="M1126 200L1290 250V1040L1126 990Z" fill="#b48cf0" stroke="#4c2c86" strokeWidth={8} strokeLinejoin="round" />
    <path d="M1150 250L1260 284V640L1150 610Z" fill="#d9c2ff" stroke="#7d52c4" strokeWidth={5} />
    <circle cx={1152} cy={700} r={12} fill="url(#pBrass)" stroke="#6b4410" strokeWidth={4} />
  </g>
);
/** a fat arrow with a dark edge: at x,y, pointing along `g` degrees, l long */
export const Push: React.FC<{x: number; y: number; g: number; l?: number; c: string; p: number; t: number}> = ({x, y, g, l = 110, c, p, t}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${g}) translate(${Math.abs(sn(t, 1)) * 10} 0) scale(${p})`}>
      <path d={`M${-l / 2} -19H${l / 2 - 42}V-46L${l / 2} 0L${l / 2 - 42} 46V19H${-l / 2}Z`} fill={c} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
/** a glass bowl on a tray with something swimming in it */
export const Glass: React.FC<{t: number; x: number; y: number; s?: number; c?: string; children?: any}> = ({t, x, y, s = 1, c = '#bdeaf6', children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={196} rx={190} ry={22} fill="#28506a" opacity=".22" />
    <path d="M-216 -170Q-250 40 -128 176Q0 208 128 176Q250 40 216 -170Z" fill="#ffffff" opacity=".55" />
    <path d="M-222 -100Q-232 60 -124 164Q0 194 124 164Q232 60 222 -100Z" fill={c} opacity=".82" />
    <ellipse cy={-100} rx={222} ry={30} fill="#eafaff" stroke="#fff" strokeWidth={5} />
    {children}
    <path d="M-216 -170Q-250 40 -128 176Q0 208 128 176Q250 40 216 -170" fill="none" stroke="#5b8ba6" strokeWidth={7} />
    <ellipse cy={-170} rx={216} ry={30} fill="none" stroke="#5b8ba6" strokeWidth={6} />
    <path d="M-196 -110Q-206 20 -146 104" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity=".9" />
  </g>
);
export const Paper: React.FC<{t: number; x: number; y: number; s?: number; turn?: number}> = ({t, x, y, s = 1, turn = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 -70L-104 -84V52L0 70L104 52V-84Z" fill="#fffdf4" />
    <path d="M0 -70V70" />
    <path d={`M0 -70L${104 - turn * 208} ${-84 - Math.sin(turn * Math.PI) * 26}V${52 - Math.sin(turn * Math.PI) * 26}L0 70Z`} fill="#f1ead8" opacity={turn > 0 && turn < 1 ? 1 : 0} />
    {[-1, 1].map((d) => (
      <circle key={d} cx={d * 104} cy={16} r={13} fill="#ff9a8c" />
    ))}
  </g>
);
/** a clear bag of salt water on a stand with wheels. No needle, no patient */
export const Drip: React.FC<{t: number; x: number; y: number; s?: number; go?: number}> = ({t, x, y, s = 1, go = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={6} rx={110} ry={12} fill="#28506a" opacity=".25" stroke="none" />
    <path d="M0 -10V-620M-90 0L0 -34L90 0M-70 -600Q-70 -640 0 -640T70 -600" fill="none" strokeWidth={16} />
    <path d="M0 -10V-620M-90 0L0 -34L90 0M-70 -600Q-70 -640 0 -640T70 -600" fill="none" stroke="#dfe8ee" strokeWidth={7} />
    {[-90, 90].map((q) => (
      <circle key={q} cx={q} cy={2} r={11} fill="#33485a" />
    ))}
    <g transform={`translate(70 -600) rotate(${sn(t, 1.3) * (2 + go * 8)})`}>
      <path d="M-62 20Q0 0 62 20V190Q62 214 40 216H-40Q-62 214 -62 190Z" fill="#eefaff" />
      <path d="M-56 70Q0 58 56 70V188Q56 208 38 210H-38Q-56 208 -56 188Z" fill="#aee4f4" stroke="none" />
      <path d="M-44 40V170" stroke="#fff" strokeWidth={9} />
      <path d="M0 216V250" />
      <rect x={-13} y={250} width={26} height={46} rx={10} fill="#eefaff" />
      <path d={`M0 296Q-6 400 -60 ${420 + sn(t, 2) * 8}T-66 520`} fill="none" stroke="#5b8ba6" strokeWidth={8} />
      <path d={`M0 296Q-6 400 -60 ${420 + sn(t, 2) * 8}T-66 520`} fill="none" stroke="#dff5fb" strokeWidth={4} />
    </g>
  </g>
);
/** the wall as a very large jacket, the shrunken cell inside it. roll 0..1 = one sleeve pushed up */
export const Suit: React.FC<{t: number; x: number; y: number; s?: number; roll?: number}> = ({t, x, y, s = 1, roll = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LEAF} strokeWidth={8} strokeLinejoin="round">
    <ellipse cy={6} rx={330} ry={26} fill="#3f6a4c" opacity=".3" stroke="none" />
    {[-1, 1].map((d) => {
      const u = d > 0 ? roll : 0;
      return (
        <g key={d}>
          <path d={`M${d * 210} -540Q${d * 360} -500 ${d * 372} ${mix(-120, -300, u)}Q${d * 330} ${mix(-92, -276, u)} ${d * 262} ${mix(-112, -300, u)}L${d * 220} -380Z`} fill="url(#pWall)" />
          <path d={`M${d * 372} ${mix(-120, -300, u)}Q${d * 330} ${mix(-92, -276, u)} ${d * 262} ${mix(-112, -300, u)}`} fill="none" stroke="#5f9a3c" strokeWidth={14} />
        </g>
      );
    })}
    <path d="M-74 -600Q-190 -580 -250 -520L-262 0Q0 30 262 0L250 -520Q190 -580 74 -600Q0 -520 -74 -600Z" fill="url(#pWall)" />
    <path d="M-74 -600Q0 -520 74 -600L0 -300Z" fill="#6f9f4a" />
    <PlantCell t={t} x={0} y={-560 + sn(t, 2.4) * 5} w={250} h={230} f={0.98} wall={0} juice={0} mood="worry" lx={sn(t, 2.6)} ly={0.4} seed={3} />
    <path d="M-262 -520Q-250 -470 -120 -440L0 -270L120 -440Q250 -470 262 -520L250 -400Q120 -200 0 -180Q-120 -200 -250 -400Z" fill="url(#pWall)" stroke="none" />
    <path d="M-84 -604L-160 -470L-108 -440L0 -230L-26 -200L-196 -430L-180 -560Z" fill="#a9d873" />
    <path d="M84 -604L160 -470L108 -440L0 -230L26 -200L196 -430L180 -560Z" fill="#a9d873" />
    <path d="M0 -226V14" />
    {[-170, -100, -30].map((q) => (
      <circle key={q} cx={26} cy={q} r={12} fill="#fffaf0" strokeWidth={5} />
    ))}
    <path d="M-190 -120H-90M90 -120H190" strokeWidth={7} />
    <path d="M-226 -470V-40M226 -470V-40" stroke="#fff" strokeWidth={9} strokeDasharray="4 22" strokeLinecap="round" opacity=".8" />
  </g>
);
/** a calendar that loses its leaves. n = how many are gone */
export const Months: React.FC<{t: number; x: number; y: number; s?: number; a: number; b: number}> = ({t, x, y, s = 1, a, b}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={4} rx={170} ry={16} fill="#6b4a20" opacity=".3" stroke="none" />
    <path d="M-150 0L-120 -270H120L150 0Z" fill="#fff" />
    <path d="M-124 -236H124L120 -270H-120Z" fill={CORAL} />
    {[-80, 0, 80].map((q) => (
      <path key={q} d={`M${q} -284V-254`} strokeWidth={10} strokeLinecap="round" />
    ))}
    {[...Array(20)].map((_, i) => (
      <rect key={i} x={-104 + (i % 5) * 45} y={-212 + Math.floor(i / 5) * 48} width={30} height={30} rx={6} fill={i % 7 === 3 ? '#ffd23a' : '#cfe6f5'} stroke="none" />
    ))}
    {[...Array(9)].map((_, i) => {
      const d = (t - mix(a, b, i / 9)) / 1.3;
      if (d < 0 || d > 1) return null;
      return (
        <g key={i} transform={`translate(${d * (260 + rnd(i) * 420)} ${-130 - Math.sin(d * 2.4) * (150 + rnd(i * 3) * 120) + d * d * 160}) rotate(${d * (200 + rnd(i) * 200)}) scale(${1 - d * 0.35})`} opacity={cl((1 - d) * 4)}>
          <rect x={-110} y={-96} width={220} height={192} rx={6} fill="#fffdf4" strokeWidth={5} />
          <rect x={-110} y={-96} width={220} height={40} fill={['#ff8f7a', '#ffd23a', '#7fd8ea', '#b48cf0'][i % 4]} strokeWidth={5} />
        </g>
      );
    })}
  </g>
);
