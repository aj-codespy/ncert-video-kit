// The crew, the four suspects and the tools of this film. The girl and the places are painted (pictures.json); everything that has to act or hold water is drawn here.
import React from 'react';
import {Eye, Glow, KFace, Laugh, Pic, Txt as Plain, back, blink, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type Mood, type P, type View} from '@kit';

export const INKY = '#1b2036', // outline, as in the painted girl
  RASP = '#d9305c',
  MARI = '#ffbe2e',
  POWDER = '#a9d8ee',
  SKIN = '#d49464',
  CREAM = '#fff8ea';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** lettering that never takes on the outline of the thing it is written on */
export const Txt: typeof Plain = (p) => (
  <g stroke="none">
    <Plain {...p} />
  </g>
);
/** up and down again between two moments */
export const hump = (t: number, a: number, b: number) => Math.sin(cl((t - a) / (b - a)) * Math.PI);
export const lines = {stroke: INKY, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** colours that shade the round things; put one <Paint/> in every scene */
const G: [string, [number, string, number?][], boolean?][] = [
  ['gPea', [[0, '#fff3d2'], [0.45, '#f3cd8c'], [1, '#c88d48']], true],
  ['gSand', [[0, '#fff0ac'], [0.45, '#fbc34a'], [1, '#dc8f22']], true],
  ['gRaspR', [[0, '#ff8fab'], [0.45, '#e23c67'], [1, '#a81c44']], true],
  ['gBlueR', [[0, '#d8f2ff'], [0.45, '#6fbde2'], [1, '#2f7fae']], true],
  ['gMariR', [[0, '#fff1b0'], [0.45, '#ffc23a'], [1, '#dc8412']], true],
  ['gMintR', [[0, '#e2fff0'], [0.45, '#7dd6a8'], [1, '#3a9a70']], true],
  ['gSteelR', [[0, '#ffffff'], [0.5, '#a9bccb'], [1, '#6d8296']], true],
  ['gSteel', [[0, '#f8fcff'], [0.4, '#b9c8d4'], [0.6, '#8fa2b2'], [1, '#dbe6ee']]],
  ['gBrass', [[0, '#fff0b8'], [0.5, '#e6ad42'], [1, '#a8701c']]],
  ['gRasp', [[0, '#ff7d9c'], [0.4, '#e0365f'], [1, '#b01f49']]],
  ['gChina', [[0, '#ffffff'], [0.6, '#fbf0de'], [1, '#dccab4']]],
  ['gBlue', [[0, '#e6f6ff'], [0.5, '#a9d8ee'], [1, '#6fb2d4']]],
  ['gWater', [[0, '#c9f2ff'], [1, '#6fc6ea']]],
  ['gWetSand', [[0, '#f7cf78'], [1, '#d99a3c']]],
  ['gShade', [[0, '#8f80c4'], [1, '#6a5fa6']]],
];
export const Paint: React.FC = () => (
  <defs>
    {G.map(([id, st, round]) => {
      const s = st.map(([o, c], i) => <stop key={i} offset={o} stopColor={c} />);
      return round ? (
        <radialGradient key={id} id={id} cx=".36" cy=".28" r=".85">
          {s}
        </radialGradient>
      ) : (
        <linearGradient key={id} id={id} x1="0" x2="0" y1="0" y2="1">
          {s}
        </linearGradient>
      );
    })}
    <linearGradient id="gShaft" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#c3d1dc" />
      <stop offset="1" stopColor="#7f93a4" />
    </linearGradient>
    <pattern id="mesh" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path d="M0 0H15M0 0V15" stroke="#6f8496" strokeWidth="3.4" />
    </pattern>
  </defs>
);

/* ------------------------------------------------ the girl ------------------------------------------------ */
type Pose = 'elbow' | 'oops' | 'plan' | 'sneak' | 'hold' | 'shake' | 'pour' | 'innocent';
type Head = {f: [number, number, number]; tilt?: number; side?: boolean; mouth?: boolean};
const HEADS: Record<Pose, Head> = {
  elbow: {f: [482, 196, 0], side: true},
  oops: {f: [198, 212, 45], mouth: false},
  plan: {f: [270, 212, 46]},
  sneak: {f: [406, 214, 0], side: true, tilt: 8},
  hold: {f: [378, 212, 40], tilt: 3},
  shake: {f: [250, 208, 40], tilt: 2},
  pour: {f: [298, 222, 40], tilt: 8},
  innocent: {f: [226, 194, 41], tilt: -5},
};
const HANDS: Partial<Record<Pose, [number, number, number, number][]>> = {
  shake: [[448, 580, 112, 100]],
  pour: [[318, 385, 108, 118], [422, 405, 96, 120]],
  hold: [[676, 232, 114, 100]],
};
const RULER = 1326; // the pose `plan` stands gh tall
const dim = (id: Pose): [number, number] => {
  const W = 1 / sc(id, 1);
  return [W, hOf(id, 1) * W];
};
type GirlP = {t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; sq?: number; shut?: number; seed?: number};
const stand = (p: GirlP) => {
  const [W, H] = dim(p.id),
    k = p.gh / RULER,
    q = p.sq || 0;
  return `translate(${p.x} ${p.y}) rotate(${p.a || 0}) scale(${(p.flip ? -k : k) * (1 + q)} ${k * (1 - q) * (1 + sn(p.t, 2.8) * 0.003)}) translate(${-W / 2} ${-H})`;
};
export const Girl: React.FC<GirlP> = (p) => {
  const {t, id, mood = 'calm', lx = 0, ly = 0, shut = 0} = p,
    h = HEADS[id],
    [W] = dim(id),
    sh = mood === 'shock',
    happy = mood === 'laugh' || mood === 'happy',
    fx = p.flip ? -lx : lx;
  return (
    <g transform={stand(p)}>
      <Pic id={id} x={0} y={0} w={W} />
      <g transform={`translate(${h.f[0]} ${h.f[1]}) rotate(${h.tilt || 0}) scale(1.16)`}>
        {h.side ? (
          <g>
            <ellipse cx={-26} cy={34} rx={13} ry={8} fill="#f0584a" opacity=".32" />
            <Eye x={0} y={0} r={sh ? 15 : 12.5} ry={sh ? 23 : 19.5} lx={Math.max(fx, 0.2)} ly={ly} p={sh ? 0.42 : 0.66} skin={SKIN} closed={happy ? 1 : Math.max(shut, blink(t, 0.5))} happy={happy} lid={mood === 'sly' ? 0.35 : 0} brow={[sh ? 0.8 : 0.5, mood === 'worry' ? -16 : mood === 'sly' ? 14 : 2, 2]} bc="#1f1c22" line="#1c1c33" />
            {sh ? (
              <ellipse cx={11} cy={58} rx={8} ry={11} fill="#6b2230" />
            ) : mood === 'laugh' ? (
              <Laugh x={6} y={48} w={34} h={20} />
            ) : (
              <path d={mood === 'worry' ? 'M-6 64Q8 52 24 58' : 'M-10 54Q6 70 23 56'} stroke="#7c2f33" strokeWidth={5} fill="none" strokeLinecap="round" />
            )}
          </g>
        ) : (
          <KFace t={t} cx={0} cy={0} g={h.f[2] / 1.16} mood={mood} lx={fx} ly={ly} skin={SKIN} bc="#1f1c22" mouth={h.mouth ?? true} shut={shut} />
        )}
      </g>
    </g>
  );
};
/** only her hands, drawn again on top of the thing she holds */
export const Grip: React.FC<GirlP> = (p) => {
  const [W] = dim(p.id);
  return (
    <g transform={stand(p)}>
      <clipPath id={'grip' + p.id}>
        {(HANDS[p.id] || []).map((r, i) => (
          <rect key={i} x={r[0]} y={r[1]} width={r[2]} height={r[3]} />
        ))}
        {/* this hand lies on her own clothes: cut round the fingers */}
        {p.id === 'shake' && <path d="M160 640L215 631L240 645L258 655L266 662L256 670L236 670L226 664L236 679L250 688L272 693L282 703L274 712L245 717L205 722L190 717L165 690Z" />}
      </clipPath>
      <g clipPath={`url(#grip${p.id})`}>
        <Pic id={p.id} x={0} y={0} w={W} />
      </g>
    </g>
  );
};
/** where a pixel of her picture lands */
export const spot = (p: Omit<GirlP, 't' | 'mood'>, px: number, py: number): P => {
  const [W, H] = dim(p.id),
    k = p.gh / RULER,
    g = ((p.a || 0) * Math.PI) / 180,
    q = p.sq || 0,
    X = (p.flip ? -1 : 1) * (px - W / 2) * k * (1 + q),
    Y = -(H - py) * k * (1 - q);
  return [p.x + X * Math.cos(g) - Y * Math.sin(g), p.y + X * Math.sin(g) + Y * Math.cos(g)];
};
/** everything inside stands behind the table whose top edge is at y */
export const Behind: React.FC<{y: number; children: any}> = ({y, children}) => (
  <g>
    <clipPath id={'beh' + Math.round(y)}>
      <rect x={-400} y={-800} width={2800} height={800 + y} />
    </clipPath>
    <g clipPath={`url(#beh${Math.round(y)})`}>{children}</g>
  </g>
);
/** where a point of a <Place d={1}> lands on the screen */
export const onScreen = (v: View, x: number, y: number): P => {
  const z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z,
    cx = 960 + cl(v.cx - 960, -X, X),
    cy = 540 + cl(v.cy - 540, -Y, Y);
  return [960 + (x - cx) * z, 540 + (y - cy) * z];
};

/* ------------------------------------------------ the suspects ------------------------------------------------ */
export type Kind = 'pea' | 'sand' | 'salt' | 'pin';
export type Feel = 'calm' | 'joy' | 'shock' | 'sly' | 'sad' | 'sleep' | 'pure' | 'puff';
export type Arm = 'none' | 'down' | 'up' | 'wave' | 'point' | 'tip' | 'pray' | 'shh' | 'hips';
const Mug: React.FC<{t: number; feel: Feel; look?: number; ly?: number; seed?: number; cool?: boolean}> = ({t, feel, look = 0, ly = 0, seed = 0, cool}) => {
  const shut = feel === 'sleep' || feel === 'puff' ? 1 : blink(t, rnd(seed) * 2),
    e = feel === 'shock' ? 1.32 : feel === 'pure' ? 1.22 : 1;
  return (
    <g stroke="none">
      {feel === 'pure' && [-13, 13].map((d) => <ellipse key={d} cx={d} cy={7} rx={4} ry={2.4} fill="#ff7f98" opacity=".65" />)}
      {cool ? (
        <g>
          <path d="M-17 -7H17V-4Q15 5 8 5Q2 5 1 -3H-1Q-2 5 -8 5Q-15 5 -17 -4Z" fill="#22284a" stroke={INKY} strokeWidth={1.4} />
          <path d="M-13 -4l6 0M4 -4l6 0" stroke="#9fd6f2" strokeWidth={2} strokeLinecap="round" />
        </g>
      ) : (
        [-7.5, 7.5].map((d) =>
          shut > 0.6 || feel === 'joy' ? (
            <path key={d} d={feel === 'puff' ? `M${d - 4 * Math.sign(-d)} -4L${d + 4 * Math.sign(-d)} -1M${d - 4 * Math.sign(-d)} 2L${d + 4 * Math.sign(-d)} -1` : `M${d - 4.4} ${feel === 'joy' ? 0 : -2}q4.4 ${feel === 'joy' ? -7 : 4} 8.8 0`} stroke={INKY} strokeWidth={2.6} fill="none" strokeLinecap="round" />
          ) : (
            <g key={d}>
              <ellipse cx={d} cy={-2} rx={5.6 * e} ry={6.6 * e} fill="#fff" stroke={INKY} strokeWidth={1.3} />
              <circle cx={d + look * 2.2} cy={(feel === 'pure' ? -4 : -1.6) + ly * 2.4} r={feel === 'pure' ? 3.9 : 3.2} fill={INKY} />
              <circle cx={d + look * 2.2 + 1.3} cy={(feel === 'pure' ? -5.4 : -2.8) + ly * 2.4} r={feel === 'pure' ? 1.5 : 1} fill="#fff" />
              {(feel === 'sly' || feel === 'sad') && <path d={feel === 'sly' ? `M${d - 7} -4H${d + 7}` : `M${d - 7} ${d < 0 ? -3 : -8}L${d + 7} ${d < 0 ? -8 : -3}`} stroke={INKY} strokeWidth={3} strokeLinecap="round" />}
            </g>
          ),
        )
      )}
      {feel === 'shock' ? (
        <ellipse cy={11} rx={3.4} ry={4.6} fill="#7c2438" stroke={INKY} strokeWidth={1} />
      ) : feel === 'joy' ? (
        <path d="M-7 6Q0 18 7 6Z" fill="#8c2a40" stroke={INKY} strokeWidth={1.5} strokeLinejoin="round" />
      ) : feel === 'pure' ? (
        <path d="M-3 9.5Q0 12.5 3 9.5" stroke={INKY} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      ) : feel === 'puff' ? (
        <circle cy={9} r={2.4} fill={INKY} />
      ) : (
        <path d={feel === 'sly' ? 'M-6 9Q3 13 8 6' : feel === 'sad' ? 'M-6 13Q0 7 6 13' : 'M-5 8Q0 12 5 8'} stroke={INKY} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
const SANDS = ['M-15 -20L6 -25L22 -10L24 9L9 23L-14 21L-25 3Z', 'M-20 -14L-3 -25L18 -18L25 2L15 20L-8 24L-24 12Z', 'M-10 -24L14 -21L25 -3L18 18L-3 25L-22 15L-24 -8Z'];
/** the body alone, about 24 units in radius */
export const Body: React.FC<{kind: Kind; seed?: number; w?: number}> = ({kind, seed = 0, w = 2.4}) =>
  kind === 'pea' ? (
    <g {...lines} strokeWidth={w}>
      <path d="M-6 -24Q1 -34 7 -25Q26 -20 25 2Q23 25 0 25Q-24 24 -25 1Q-24 -19 -6 -24Z" fill="url(#gPea)" />
      <path d="M2 -26Q9 -20 9 -13" fill="none" stroke="#a86f30" strokeWidth={w * 0.9} />
      <path d="M-20 11Q-12 21 2 21" fill="none" stroke="#a86f30" strokeWidth={w * 0.7} opacity=".5" />
      <ellipse cx={-12} cy={-13} rx={7} ry={4} fill="#fff" opacity=".8" stroke="none" transform="rotate(-34 -12 -13)" />
    </g>
  ) : kind === 'sand' ? (
    <g {...lines} strokeWidth={w}>
      <path d={SANDS[Math.floor(rnd(seed * 3.7) * 3)]} fill="url(#gSand)" />
      <path d="M-14 -17L4 -21L-4 -12L-19 -4Z" fill="#fff8d0" opacity=".8" stroke="none" />
      <path d="M12 20L22 7L12 9Z" fill="#c97c1a" opacity=".45" stroke="none" />
    </g>
  ) : (
    <g {...lines} strokeWidth={w}>
      <path d="M-22 -13L-13 -23H22V10L14 22H-22Z" fill="#cfe4f4" />
      <path d="M-22 -13L-13 -23H22L14 -13Z" fill="#ffffff" />
      <rect x={-22} y={-13} width={36} height={35} fill="#f7fcff" />
      <path d="M-18 -9H-6" stroke="#fff" strokeWidth={4} />
      <path d="M-18 18H9" stroke="#d6e8f5" strokeWidth={3.4} />
    </g>
  );
export const Halo: React.FC<{t: number; y?: number; p?: number}> = ({t, y = -40, p = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(0 ${y + sn(t, 1.7) * 1.6}) scale(${p})`}>
      <ellipse rx={19} ry={6} fill="none" stroke="#c98a10" strokeWidth={6.4} />
      <ellipse rx={19} ry={6} fill="none" stroke="#ffe27a" strokeWidth={3.8} />
    </g>
  );
/** one of the crowd. With legs, y is the ground; without, y is its middle. */
export const Grain: React.FC<{t: number; kind: Exclude<Kind, 'pin'>; x: number; y: number; r?: number; feel?: Feel; seed?: number; look?: number; ly?: number; rot?: number; o?: number; legs?: boolean; go?: number; pace?: number; arm?: Arm; dir?: number; halo?: number; cool?: boolean; sq?: number; up?: number; face?: boolean; children?: any}> = ({
  t, kind, x, y, r = 24, feel = 'calm', seed = 0, look = 0, ly = 0, rot = 0, o = 1, legs, go = 0, pace = 2.2, arm = 'down', dir = 1, halo = 0, cool, sq = 0, up = 0, face = true, children,
}) => {
  if (o <= 0 || r <= 0.5) return null;
  const mug = face && (
    <g transform={kind === 'salt' ? 'translate(-4 4) scale(.92)' : 'translate(0 1)'}>
      <Mug t={t} feel={feel} look={look} ly={ly} seed={seed} cool={cool} />
    </g>
  );
  if (!legs)
    return (
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(r / 24) * (1 + sq)} ${(r / 24) * (1 - sq)})`} opacity={o}>
        <Body kind={kind} seed={seed} w={face ? 2.4 : 3} />
        {mug}
        <Halo t={t} p={halo} />
        {children}
      </g>
    );
  const ph = (t * pace + rnd(seed * 3.3)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 5 * go + Math.abs(sn(t, 1.9, rnd(seed))) * 1.6 * (1 - go) + up,
    foot = (d: number) => {
      const q = ph + (d > 0 ? Math.PI : 0);
      return [d * 9 + Math.sin(q) * 12 * go, -Math.max(0, Math.cos(q)) * 9 * go - up * 0.92] as const;
    },
    hand = (d: number): [number, number] => {
      const sw = Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 7 * go,
        w = sn(t, 0.5, rnd(seed) + d * 0.2) * 4;
      const at: Record<Arm, [number, number]> = {
        none: [0, 0],
        down: [d * 31 + sw, -26],
        up: [d * 33, -76 + w],
        wave: d === dir ? [d * 36 + w * 1.6, -72] : [d * 31, -26],
        point: d === dir ? [d * 52 + w * 0.5, -46] : [d * 34, -28],
        tip: [dir * (d > 0 ? 38 : 26), (d > 0 ? -54 : -44) + sw * 0.7],
        pray: [d * 5, -20],
        shh: d === dir ? [d * 5, -31] : [d * 31, -26],
        hips: [d * 22, -26],
      };
      const [hx, hy] = at[arm];
      return [hx, hy - bob * 0.9];
    };
  const [bx, by] = [0, -41 - bob];
  const armLine = (d: number) => {
    const [hx, hy] = hand(d),
      ex = arm === 'hips' ? d * 42 : (d * 20 + hx) / 2 + (arm === 'pray' || arm === 'shh' ? d * 16 : d * 7);
    return (
      <g key={d}>
        <path d={`M${d * 20} ${-40 - bob}Q${ex} ${(-36 - bob + hy) / 2 + 3} ${hx} ${hy}`} stroke={INKY} strokeWidth={4.4} fill="none" strokeLinecap="round" />
        <circle cx={hx} cy={hy} r={5.4} fill="#fff" stroke={INKY} strokeWidth={1.9} />
      </g>
    );
  };
  const front = arm === 'pray' || arm === 'shh';
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 24})`} opacity={o}>
      <ellipse cy={1} rx={Math.max(6, 23 - up * 0.2)} ry={4.4} fill="#5b4a86" opacity={0.26} />
      <g transform={`rotate(${rot} 0 -20)`}>
        {[-1, 1].map((d) => {
          const [fx, fy] = foot(d);
          return (
            <g key={d}>
              <path d={`M${d * 9} ${-20 - bob}Q${(d * 9 + fx) / 2 + 4 * go * dir} ${-12 + fy / 2} ${fx} ${fy - 4}`} stroke={INKY} strokeWidth={5} fill="none" strokeLinecap="round" />
              <path transform={`translate(${fx} ${fy}) scale(${dir} 1)`} d="M-6 -1Q-6 -8 1 -8Q11 -6 12 -1Z" fill={RASP} stroke={INKY} strokeWidth={1.8} strokeLinejoin="round" />
            </g>
          );
        })}
        {arm !== 'none' && !front && [-1, 1].map(armLine)}
        <g transform={`translate(${bx} ${by}) scale(${1 + sq} ${1 - sq})`}>
          <Body kind={kind} seed={seed} />
          {mug}
          <Halo t={t} p={halo} />
          {children}
        </g>
        {front && [-1, 1].map(armLine)}
      </g>
    </g>
  );
};
export const PINC = ['gRaspR', 'gBlueR', 'gMariR', 'gMintR'];
/** a steel pin. x, y = its point; a = how far it leans (180: hanging head down from its point) */
export const Pin: React.FC<{t: number; x: number; y: number; h?: number; a?: number; seed?: number; feel?: Feel; look?: number; ly?: number; face?: boolean; arm?: 'none' | 'wave' | 'hug' | 'flex'; glint?: number; sunk?: number}> = ({
  t, x, y, h = 300, a = 0, seed = 0, feel = 'calm', look = 0, ly = 0, face = true, arm = 'none', glint = -1, sunk = 0,
}) => {
  const R = h * 0.115,
    w = Math.max(3.2, h * 0.032),
    top = -h + R,
    c = PINC[((Math.floor(seed) % 4) + 4) % 4],
    flip = Math.cos((a * Math.PI) / 180) < 0 ? -1 : 1,
    hw = sn(t, 0.55, rnd(seed)) * R * 0.5,
    lw = Math.max(1.6, h * 0.009);
  const limb = (d: number) => {
    const s: P = [d * w * 0.4, top + R * 1.9],
      e: P = arm === 'hug' ? [d * w * 0.2, top + R * 3.6] : arm === 'flex' ? [d * R * 1.5, top + R * 0.7] : d > 0 ? [R * 1.9 + hw, top + (flip > 0 ? -R * 0.3 : R * 3.1)] : [-R * 1.3, top + R * 3],
      m: P = arm === 'flex' ? [d * R * 2.1, top + R * 2.6] : [(s[0] + e[0]) / 2 + d * R * (arm === 'hug' ? 1.5 : 0.7), (s[1] + e[1]) / 2 + R * 0.4];
    return (
      <g key={d}>
        <path d={`M${s}Q${m} ${e}`} stroke={INKY} strokeWidth={lw * 2.2} fill="none" strokeLinecap="round" />
        <circle cx={e[0]} cy={e[1]} r={R * 0.24} fill="#fff" stroke={INKY} strokeWidth={lw} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} {...lines}>
      <path d={`M${-w / 2} ${top}L${-w / 2} ${-h * 0.13 - sunk}L0 ${-sunk}L${w / 2} ${-h * 0.13 - sunk}V${top}Z`} fill="url(#gShaft)" strokeWidth={lw} />
      {glint >= 0 && glint <= 1 && <rect x={-w * 0.4} y={mix(top, -h * 0.3, glint)} width={w * 0.8} height={h * 0.16} rx={w * 0.4} fill="#fff" stroke="none" />}
      {arm !== 'none' && [-1, 1].map(limb)}
      <circle cy={top} r={R} fill={`url(#${c})`} strokeWidth={lw * 1.4} />
      <ellipse cx={-R * 0.36} cy={top - R * 0.5} rx={R * 0.3} ry={R * 0.17} fill="#fff" opacity=".85" stroke="none" transform={`rotate(-30 ${-R * 0.36} ${top - R * 0.5})`} />
      {face && (
        <g transform={`translate(0 ${top}) rotate(${-a}) scale(${R / 23})`}>
          <Mug t={t} feel={feel} look={look} ly={ly} seed={seed + 0.3} />
        </g>
      )}
    </g>
  );
};
/** salt that has dissolved: tiny, bright, spread out in the water */
export const Speck: React.FC<{t: number; x: number; y: number; r?: number; feel?: 'calm' | 'shh' | 'giggle' | 'wave'; look?: number; seed?: number; o?: number}> = ({t, x, y, r = 13, feel = 'calm', look = 0, seed = 0, o = 1}) =>
  o <= 0 || r <= 0.3 ? null : (
    <g transform={`translate(${x} ${y + (feel === 'giggle' ? Math.abs(sn(t, 0.22)) * -r * 0.5 : 0)}) scale(${r / 10})`} opacity={o}>
      <circle r={17} fill="#fff" opacity=".3" />
      {feel === 'wave' && (
        <g stroke={INKY} strokeWidth={2} strokeLinecap="round">
          <path d={`M8 -3Q14 -8 ${15 + sn(t, 0.4) * 4} -16`} fill="none" />
          <circle cx={15 + sn(t, 0.4) * 4} cy={-17} r={2.8} fill="#fff" strokeWidth={1.2} />
        </g>
      )}
      <circle r={10} fill="#fff" stroke="#4f9dc4" strokeWidth={1.8} />
      {[-3.5, 3.5].map((d) =>
        feel === 'giggle' || blink(t, rnd(seed) * 2) > 0.6 ? <path key={d} d={`M${d - 2} 0q2 -3 4 0`} stroke={INKY} strokeWidth={1.4} fill="none" strokeLinecap="round" /> : <circle key={d} cx={d + look * 1.4} cy={-1} r={1.9} fill={INKY} />,
      )}
      {feel === 'shh' ? <circle cy={5} r={1.5} fill={INKY} /> : <path d={feel === 'giggle' ? 'M-3 3Q0 8 3 3Z' : 'M-2.6 4Q0 6.4 2.6 4'} stroke={INKY} strokeWidth={1.3} fill={feel === 'giggle' ? '#8c2a40' : 'none'} strokeLinecap="round" />}
      {feel === 'shh' && [-1, 1].map((d) => <ellipse key={d} cx={d * 7.5} cy={3} rx={2.6} ry={2} fill="#ff8aa2" opacity=".8" />)}
    </g>
  );
/** water leaving as vapour: nobody can see it, so it is only a dotted outline */
export const Vapour: React.FC<{t: number; x: number; y: number; r?: number; seed?: number; o?: number}> = ({t, x, y, r = 34, seed = 0, o = 1}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x + sn(t, 2.2, rnd(seed)) * r * 0.5} ${y}) rotate(${sn(t, 1.9, rnd(seed)) * 9}) scale(${r / 30})`} opacity={o} strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 -36C14 -22 27 -8 25 8C23 24 14 26 10 34C6 26 -2 28 -6 36C-10 27 -24 24 -25 8C-26 -8 -12 -22 0 -36Z" fill="#fff" fillOpacity=".5" stroke="#2f8fc0" strokeWidth={3.6} strokeDasharray=".5 7.4" />
      {[-8, 8].map((d) => (
        <path key={d} d={`M${d - 4} 2q4 -6 8 0`} stroke="#2f7fae" strokeWidth={3} fill="none" />
      ))}
      <path d="M-5 11Q0 17 5 11" stroke="#2f7fae" strokeWidth={3} fill="none" />
    </g>
  );

/* ------------------------------------------------ kitchen things ------------------------------------------------ */
export const Shadow: React.FC<{x: number; y: number; w: number; h?: number; o?: number}> = ({x, y, w, h = 14, o = 0.24}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="#6b5a94" opacity={o} />;
/** the crowd in a heap: `kinds` says who is in it. w = width, h = height of the pile, base at y=0 */
export const Heap: React.FC<{t: number; w: number; h: number; kinds: Kind[]; seed?: number; n?: number; jig?: number; feel?: Feel; faces?: boolean; ps?: number}> = ({t, w, h, kinds, seed = 1, n = 110, jig = 0, feel = 'calm', faces = true, ps = 1}) => {
  const fine = kinds.filter((k) => k === 'salt' || k === 'sand') as ('salt' | 'sand')[],
    top = (q: number) => -h * Math.pow(Math.max(0, 1 - q * q), 0.62);
  const mix2 = fine.length === 2;
  return (
    <g>
      {fine.length > 0 && <path d={`M${-w / 2} 0Q${-w * 0.42} ${-h * 0.8} ${-w * 0.16} ${-h * 0.97}Q0 ${-h * 1.05} ${w * 0.18} ${-h * 0.95}Q${w * 0.42} ${-h * 0.78} ${w / 2} 0Q0 ${h * 0.24} ${-w / 2} 0Z`} fill={mix2 ? '#fbe3ab' : fine[0] === 'salt' ? '#f6fbff' : '#f7c65c'} stroke={INKY} strokeWidth={3} />}
      {fine.length > 0 &&
        [...Array(n)].map((_, i) => {
          const q = rnd(i + seed) * 1.84 - 0.92,
            y = top(q) * (0.06 + 0.9 * rnd(i * 3.3 + seed)) + jig * sn(t, 0.16, rnd(i)) * 3,
            s = w * 0.011 * (0.8 + 0.6 * rnd(i * 5)),
            k = fine[i % fine.length];
          return <rect key={i} x={(q * w) / 2 - s} y={y - s} width={2 * s} height={2 * s} rx={k === 'salt' ? 1 : s * 0.8} fill={k === 'salt' ? '#ffffff' : '#eda52e'} stroke={k === 'salt' ? '#86aecb' : '#a96a12'} strokeWidth={s * 0.28} transform={`rotate(${rnd(i * 7) * 90} ${(q * w) / 2} ${y})`} />;
        })}
      {kinds.includes('pin') &&
        [-0.52, -0.2, 0.16, 0.44, 0.66].map((q, i) => <Pin key={i} t={t} x={q * w * 0.36} y={top(q * 0.7) * 0.6} h={h * 1.5 * ps} a={q * 58 + sn(t, 2.2, i * 0.3) * 2 + jig * sn(t, 0.2, i * 0.2) * 5} seed={i} feel={feel} look={sn(t, 2.6, i * 0.2)} />)}
      {kinds.includes('pea') &&
        [-0.74, -0.42, -0.08, 0.3, 0.62, -0.58, 0.08, 0.46].map((q, i) => (
          <Grain key={i} t={t} kind="pea" x={(q * w) / 2} y={top(q) * (i < 5 ? 0.72 : 0.22) - (jig ? Math.abs(sn(t, 0.3, i * 0.2)) * 10 * jig : 0)} r={w * (fine.length || kinds.length > 1 ? 0.075 : 0.092) * ps} feel={feel} seed={i + seed} rot={(rnd(i + seed) - 0.5) * 40} look={sn(t, 3.1, i * 0.17)} face={faces} />
        ))}
    </g>
  );
};
/** a china bowl; x, y = middle of its foot, w = width at the rim. children sit inside it, drawn from the rim (0,0) up */
export const Bowl: React.FC<{x: number; y: number; w: number; band?: string; children?: any; a?: number; sign?: string}> = ({x, y, w, band = RASP, children, a = 0, sign}) => {
  const h = w * 0.46,
    e = w * 0.075;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} {...lines} strokeWidth={Math.max(3, w * 0.012)}>
      <Shadow x={w * 0.03} y={2} w={w * 0.42} h={w * 0.035} />
      <ellipse cy={-h} rx={w / 2} ry={e} fill="#e9dccb" />
      <g transform={`translate(0 ${-h + e * 0.3})`}>{children}</g>
      <path d={`M${-w / 2} ${-h}Q${-w * 0.47} ${-h * 0.28} ${-w * 0.2} ${-w * 0.035}L${-w * 0.17} 0H${w * 0.17}L${w * 0.2} ${-w * 0.035}Q${w * 0.47} ${-h * 0.28} ${w / 2} ${-h}A${w / 2} ${e} 0 0 1 ${-w / 2} ${-h}Z`} fill="url(#gChina)" />
      <path d={`M${-w * 0.488} ${-h * 0.76}Q0 ${-h * 0.76 + e * 2.05} ${w * 0.488} ${-h * 0.76}L${w * 0.468} ${-h * 0.58}Q0 ${-h * 0.58 + e * 2} ${-w * 0.468} ${-h * 0.58}Z`} fill={band} stroke="none" />
      <path d={`M${-w * 0.41} ${-h * 0.62}Q${-w * 0.37} ${-h * 0.32} ${-w * 0.24} ${-h * 0.17}`} fill="none" stroke="#fff" strokeWidth={w * 0.026} opacity=".85" />
      {sign && (
        <g transform={`translate(0 ${-h * 0.3})`}>
          <rect x={-w * 0.36} y={-w * 0.052} width={w * 0.72} height={w * 0.125} rx={w * 0.02} fill="#fffdf4" strokeWidth={2.5} />
          <Txt x={0} y={w * 0.036} s={w * 0.078} c={INKY}>
            {sign}
          </Txt>
        </g>
      )}
    </g>
  );
};
/** the inside of a glass bowl, w wide, foot at 0,0 */
const glassIn = (w: number) => {
  const h = w * 0.6;
  return `M${-w * 0.47} ${-h}Q${-w * 0.47} ${-h * 0.05} 0 ${-w * 0.03}Q${w * 0.47} ${-h * 0.05} ${w * 0.47} ${-h}Z`;
};
const flaskIn = (w: number) => {
  const h = w * 1.02;
  return `M${-w * 0.12} ${-h}V${-h * 0.68}L${-w * 0.45} ${-w * 0.12}Q${-w * 0.47} ${-w * 0.03} ${-w * 0.38} ${-w * 0.03}H${w * 0.38}Q${w * 0.47} ${-w * 0.03} ${w * 0.45} ${-w * 0.12}L${w * 0.12} ${-h * 0.68}V${-h}Z`;
};
/** a glass bowl with level water, however it is tipped. When tipped it turns about its right lip. fill 0..1; sand 0..1 */
export const Glass: React.FC<{t: number; id: string; x: number; y: number; w: number; fill: number; tip?: number; sand?: number; sandy?: number; salty?: number; swirl?: number; children?: any; flask?: boolean; held?: boolean}> = ({t, id, x, y, w, fill, tip = 0, sand = 0, salty = 0, swirl = 0, children, flask, held}) => {
  const h = w * (flask ? 1.02 : 0.6),
    e = w * (flask ? 0.14 : 0.5),
    lip: P = [x + e, y - h],
    T = `translate(${lip[0]} ${lip[1]}) rotate(${tip}) translate(${-e} ${h})`,
    level = mix(y - w * 0.03, y - h * (flask ? 0.66 : 0.94), fill),
    ly = tip > 0 ? mix(level, lip[1] + 3, cl(tip / 26)) : level,
    wave = (3 + swirl * 9) * (fill > 0.02 ? 1 : 0);
  const surf = [...Array(17)].map((_, i) => `${x - w + (i * w) / 6} ${ly + Math.sin(i * 1.1 + t * (3 + swirl * 9)) * wave * 0.5}`).join('L');
  return (
    <g {...lines}>
      {!held && <Shadow x={x + w * 0.04} y={y + 3} w={w * 0.4} h={w * 0.03} />}
      <clipPath id={'gl' + id}>
        <path d={flask ? flaskIn(w) : glassIn(w)} transform={T} />
      </clipPath>
      <g transform={T}>
        <path d={flask ? flaskIn(w) : `M${-w / 2} ${-h}Q${-w * 0.5} 0 0 0Q${w * 0.5} 0 ${w / 2} ${-h}Z`} fill="#ffffff" fillOpacity=".34" stroke="none" />
      </g>
      <g clipPath={`url(#gl${id})`}>
        {fill > 0.01 && (
          <g>
            <path d={`M${surf}V${y + w}H${x - w}Z`} fill="url(#gWater)" opacity=".82" stroke="none" />
            <path d={`M${surf}`} fill="none" stroke="#fff" strokeWidth={5} opacity=".95" />
          </g>
        )}
        {children}
        {salty > 0 &&
          [...Array(26)].map((_, i) => {
            const q = rnd(i * 3.1);
            return <circle key={i} cx={x + (rnd(i) - 0.5) * w * 0.8 + sn(t, 4, rnd(i)) * 6} cy={mix(ly + 14, y - 8, q)} r={2.4 + 1.4 * Math.abs(sn(t, 2, rnd(i * 2)))} fill="#fff" stroke="none" opacity={salty * 0.8} />;
          })}
        <g transform={T}>
          {sand > 0 && (
            <g stroke="none">
              <path d={`M${-w * 0.36} ${-h * 0.2 * sand - w * 0.02}Q${-w * 0.1} ${-h * 0.28 * sand - w * 0.03} ${w * 0.1} ${-h * 0.24 * sand - w * 0.02}T${w * 0.38} ${-h * 0.2 * sand - w * 0.02}Q${w * 0.3} 20 0 20Q${-w * 0.3} 20 ${-w * 0.36} ${-h * 0.2 * sand - w * 0.02}Z`} fill="url(#gWetSand)" stroke="#a96a12" strokeWidth={3} />
              {[...Array(34)].map((_, i) => (
                <circle key={i} cx={(rnd(i * 2.1) - 0.5) * w * 0.56} cy={-w * 0.03 - rnd(i * 5) * h * 0.18 * sand} r={w * 0.007} fill={i % 3 ? '#a96a12' : '#ffe9a8'} />
              ))}
            </g>
          )}
        </g>
      </g>
      {flask ? (
        <g transform={T}>
          <path d={flaskIn(w)} fill="none" stroke="#2c5f80" strokeWidth={w * 0.02} />
          <path d={`M${-w * 0.36} ${-w * 0.16}L${-w * 0.15} ${-h * 0.55}`} fill="none" stroke="#fff" strokeWidth={w * 0.032} opacity=".95" />
          <rect x={-w * 0.155} y={-h - w * 0.03} width={w * 0.31} height={w * 0.045} rx={w * 0.02} fill="#eaf8ff" stroke="#2c5f80" strokeWidth={w * 0.016} />
        </g>
      ) : (
        <g transform={T}>
        <path d={`M${-w / 2} ${-h}Q${-w * 0.5} 0 0 0Q${w * 0.5} 0 ${w / 2} ${-h}`} fill="none" stroke="#2c5f80" strokeWidth={w * 0.017} />
        <path d={`M${-w * 0.42} ${-h * 0.8}Q${-w * 0.4} ${-h * 0.4} ${-w * 0.27} ${-h * 0.2}`} fill="none" stroke="#fff" strokeWidth={w * 0.026} opacity=".95" />
        <path d={`M${w * 0.42} ${-h * 0.75}Q${w * 0.41} ${-h * 0.56} ${w * 0.37} ${-h * 0.43}`} fill="none" stroke="#fff" strokeWidth={w * 0.014} opacity=".8" />
        <ellipse cy={-h} rx={w / 2} ry={w * 0.03} fill="#fff" fillOpacity=".25" stroke="#2c5f80" strokeWidth={w * 0.013} />
      </g>
      )}
    </g>
  );
};
/** falling water from a lip to a surface */
export const Stream: React.FC<{t: number; a: P; b: P; w?: number; o?: number; gold?: number}> = ({t, a, b, w = 26, o = 1, gold = 0}) => {
  if (o <= 0) return null;
  const d = `M${a[0]} ${a[1]}Q${mix(a[0], b[0], 0.85)} ${a[1] + 6} ${b[0]} ${mix(a[1], b[1], 0.42)}L${b[0]} ${b[1]}`;
  return (
    <g fill="none" strokeLinecap="round" opacity={cl(o * 2)}>
      <path d={d} stroke="#2f8fc0" strokeWidth={(w + 7) * o} />
      <path d={d} stroke="#9fe0f6" strokeWidth={w * o} />
      <path d={d} stroke="#fff" strokeWidth={w * 0.24 * o} strokeDasharray="60 34" strokeDashoffset={-t * 900} transform={`translate(${-w * 0.2} 0)`} />
      {gold > 0 && <path d={d} stroke="#d98f1e" strokeWidth={w * 0.34} strokeDasharray="1 74" strokeDashoffset={-t * 700} opacity={gold} />}
      {[0, 1, 2, 3, 4].map((i) => {
        const q = (t * 2.2 + i * 0.2) % 1;
        return <circle key={i} cx={b[0] + (i - 2) * w * 0.9 * q} cy={b[1] - Math.sin(q * Math.PI) * w * 1.3} r={w * 0.16 * (1 - q * 0.6)} fill="#eafaff" stroke="#2f8fc0" strokeWidth={2} />;
      })}
    </g>
  );
};
/** a powder-blue enamel jug; its lip is at the right. x, y = the lip; a = how far it tips */
export const Jug: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...lines} strokeWidth={6}>
    <path d="M-176 -8Q-262 -10 -250 84Q-236 162 -164 150" fill="none" stroke={INKY} strokeWidth={36} />
    <path d="M-176 -8Q-262 -10 -250 84Q-236 162 -164 150" fill="none" stroke="#8cc4e0" strokeWidth={23} />
    <ellipse cx={-94} cy={-6} rx={84} ry={17} fill="#6fb2d4" />
    <path d="M-178 -6Q-94 26 -20 0L0 -10L-22 30Q-34 90 -12 170Q-6 216 -30 232H-158Q-182 216 -176 170Q-154 90 -178 -6Z" fill="url(#gBlue)" />
    <path d="M-156 46Q-138 120 -152 196" fill="none" stroke="#fff" strokeWidth={13} opacity=".85" />
    <path d="M-164 128Q-92 152 -18 128L-14 150Q-92 176 -168 150Z" fill={RASP} stroke="none" />
  </g>
);
/** a round kitchen sieve from the side: x, y = middle of its rim. children sit in it */
export const Sieve: React.FC<{x: number; y: number; w: number; a?: number; children?: any}> = ({x, y, w, a = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} {...lines} strokeWidth={5}>
    <ellipse rx={w / 2} ry={w * 0.1} fill="#dfe9f1" />
    {children}
    <path d={`M${-w * 0.47} 8Q${-w * 0.38} ${w * 0.32} 0 ${w * 0.33}Q${w * 0.38} ${w * 0.32} ${w * 0.47} 8Q0 ${w * 0.2} ${-w * 0.47} 8Z`} fill="#eaf3fa" fillOpacity=".62" stroke="none" />
    <path d={`M${-w * 0.47} 8Q${-w * 0.38} ${w * 0.32} 0 ${w * 0.33}Q${w * 0.38} ${w * 0.32} ${w * 0.47} 8Q0 ${w * 0.2} ${-w * 0.47} 8Z`} fill="url(#mesh)" strokeWidth={4.5} />
    <path d={`M${-w / 2} -2A${w / 2} ${w * 0.1} 0 0 0 ${w / 2} -2V${w * 0.065}A${w / 2} ${w * 0.1} 0 0 1 ${-w / 2} ${w * 0.065}Z`} fill="url(#gSteel)" />
    <path d={`M${-w * 0.4} ${w * 0.07}A${w / 2} ${w * 0.1} 0 0 0 ${-w * 0.08} ${w * 0.122}`} fill="none" stroke="#fff" strokeWidth={6} />
  </g>
);
/** the magnet on its string. x, y = between its two ends; top = where the string goes */
export const poles = (x: number, y: number, s: number): P[] => [[x - 78 * s, y], [x + 78 * s, y]];
export const Magnet: React.FC<{t: number; x: number; y: number; s?: number; top: P; feel?: Feel; look?: number; ly?: number; pull?: number}> = ({t, x, y, s = 1, top, feel = 'sly', look = 0, ly = 0.6, pull = 0}) => (
  <g>
    <path d={`M${top[0]} ${top[1]}Q${(top[0] + x) / 2 + sn(t, 1.4) * 8} ${(top[1] + y) / 2} ${x} ${y - 262 * s}`} stroke={INKY} strokeWidth={13 * Math.max(0.6, s)} fill="none" strokeLinecap="round" />
    <path d={`M${top[0]} ${top[1]}Q${(top[0] + x) / 2 + sn(t, 1.4) * 8} ${(top[1] + y) / 2} ${x} ${y - 262 * s}`} stroke="#fff3d8" strokeWidth={7 * Math.max(0.6, s)} strokeDasharray="14 5" fill="none" />
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 1.7) * 1.5})`} {...lines} strokeWidth={7}>
      {pull > 0 &&
        [0, 1, 2].map((i) => {
          const q = (t * 0.8 + i / 3) % 1;
          return <path key={i} d={`M${-78 - q * 70} ${26 + q * 30}Q0 ${110 + q * 190} ${78 + q * 70} ${26 + q * 30}`} fill="none" stroke="#5db4e0" strokeWidth={8} strokeDasharray="2 22" opacity={pull * Math.sin(q * Math.PI)} />;
        })}
      <circle cy={-250} r={17} fill="url(#gBrass)" />
      <path d="M-118 0V-122A118 118 0 0 1 118 -122V0H40V-120A40 40 0 0 0 -40 -120V0Z" fill="url(#gRasp)" />
      <path d="M-118 -46H-40V0H-118ZM40 -46H118V0H40Z" fill="url(#gSteel)" />
      <path d="M-96 -74V-122A96 96 0 0 1 -42 -206" fill="none" stroke="#fff" strokeWidth={13} opacity=".7" />
      <g transform="translate(0 -188) scale(2.3)">
        <Mug t={t} feel={feel} look={look} ly={ly} seed={4} />
      </g>
    </g>
  </g>
);
export const Cushion: React.FC<{t: number; x: number; y: number; s?: number; n: number; at?: (i: number) => number}> = ({t, x, y, s = 1, n, at}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...lines} strokeWidth={5}>
    <Shadow x={4} y={2} w={122} h={11} />
    {[...Array(n)].map((_, i) => {
      const q = (i - (n - 1) / 2) / n,
        d = at ? at(i) : 1;
      return d <= 0 ? null : <Pin key={i} t={t} x={q * 190} y={-78 + q * q * 70 - (1 - d) * 260} h={150} a={q * 74 + (1 - d) * 20} seed={i} feel="joy" sunk={0} />;
    })}
    <path d="M-124 -44Q-126 -100 -50 -102Q0 -92 50 -102Q126 -100 124 -44Q120 0 0 0Q-120 0 -124 -44Z" fill="url(#gRasp)" />
    <path d="M0 -94Q-60 -60 -62 -4M0 -94Q60 -60 62 -4M0 -94V0" stroke="#9c1a40" fill="none" strokeWidth={4} opacity=".55" />
    <path d="M-102 -58Q-100 -84 -62 -88" stroke="#fff" fill="none" strokeWidth={9} opacity=".55" />
  </g>
);
/** a glass jar with a brass lid. x, y = middle of its foot */
const JAR = 'M-48 -108H48V-98Q70 -92 70 -74V-18Q70 0 52 0H-52Q-70 0 -70 -18V-74Q-70 -92 -48 -98Z';
export const Jar: React.FC<{t: number; kind: Kind; x: number; y: number; w?: number; a?: number; full?: number; lid?: number}> = ({t, kind, x, y, w = 150, a = 0, full = 1, lid = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a} 0 -55) scale(${w / 150})`} {...lines} strokeWidth={5}>
    <path d={JAR} fill="#dff3fc" fillOpacity=".72" />
    {full > 0 && (
      <g>
        <clipPath id={'jar' + kind}>
          <rect x={-65} y={-92} width={130} height={87} rx={16} />
        </clipPath>
        <g clipPath={`url(#jar${kind})`}>
          {kind === 'salt' || kind === 'sand' ? (
            <g>
              <rect x={-70} y={-78 * full} width={140} height={90} fill={kind === 'salt' ? '#ffffff' : '#f7c04a'} stroke="none" />
              {[...Array(30)].map((_, i) => (
                <rect key={i} x={-64 + rnd(i) * 124} y={-74 * full + rnd(i * 3) * 70} width={5} height={5} rx={kind === 'salt' ? 0 : 2.5} fill={kind === 'salt' ? '#bcd8ea' : '#b9761a'} stroke="none" />
              ))}
            </g>
          ) : kind === 'pea' ? (
            [...Array(12)].map((_, i) => <Grain key={i} t={t} kind="pea" x={-50 + (i % 4) * 34 + (Math.floor(i / 4) % 2) * 12} y={-16 - Math.floor(i / 4) * 27} r={18} seed={i} face={i % 3 === 0} />)
          ) : (
            [...Array(8)].map((_, i) => <Pin key={i} t={t} x={-46 + i * 13} y={-4} h={82} a={(i - 3.5) * 5} seed={i} face={false} />)
          )}
        </g>
      </g>
    )}
    <path d={JAR} fill="none" stroke="#2c5f80" />
    {lid < 1 && <ellipse cy={-109} rx={49} ry={6} fill="#fff" fillOpacity=".7" stroke="#2c5f80" strokeWidth={4} />}
    <path d="M-55 -72V-28" stroke="#fff" strokeWidth={10} />
    <path d="M52 -66V-50" stroke="#fff" strokeWidth={7} />
    {lid > 0 && (
      <g>
        <rect x={-62} y={-122} width={124} height={27} rx={9} fill="url(#gBrass)" />
        <path d="M-48 -112H-8" stroke="#fff8d8" strokeWidth={5} />
      </g>
    )}
  </g>
);
/** hours as a number: 5.8333 is ten to six */
export const Clock: React.FC<{t: number; x: number; y: number; r: number; h: number; rim?: boolean; left?: number; six?: number; shake?: number}> = ({t, x, y, r, h, rim = true, left = 0, six = 0, shake = 0}) => {
  const tick = Math.floor(t * 2) / 2 + pr(t * 2 - Math.floor(t * 2), 0, 0.3, back) / 2,
    A = (q: number, l: number): P => [Math.sin((q * Math.PI) / 6) * l, -Math.cos((q * Math.PI) / 6) * l];
  const [ax, ay] = A(h, r * 0.8);
  return (
    <g transform={`translate(${x + shake * Math.sin(t * 70) * r * 0.03} ${y}) rotate(${shake * Math.sin(t * 55) * 3})`} {...lines} strokeWidth={r * 0.035}>
      {rim && (
        <g>
          <circle cx={r * 0.05} cy={r * 0.09} r={r * 1.13} fill="#6b5a94" opacity=".25" stroke="none" />
          <circle r={r * 1.13} fill="url(#gBrass)" />
          <circle r={r * 0.98} fill="#fffdf6" />
          {[...Array(12)].map((_, i) => {
            const [a, b] = A(i, r * 0.88),
              [c, d] = A(i, r * (i % 3 ? 0.8 : 0.72));
            return <path key={i} d={`M${a} ${b}L${c} ${d}`} strokeWidth={r * (i % 3 ? 0.035 : 0.06)} />;
          })}
          {[12, 3, 6, 9].map((q) => {
            const [a, b] = A(q, r * 0.56);
            return (
              <Txt key={q} x={a} y={b + r * 0.075} s={r * 0.21} c={q === 6 && six > 0 ? RASP : INKY}>
                {q}
              </Txt>
            );
          })}
        </g>
      )}
      {left > 0 && <path d={`M0 0L${ax} ${ay}A${r * 0.8} ${r * 0.8} 0 0 1 ${A(mix(h, 6, left), r * 0.8).join(' ')}Z`} fill={RASP} opacity=".42" stroke="none" />}
      {six > 0 && <circle cy={r * 0.62} r={r * 0.25 * six * (1 + 0.08 * sn(t, 0.5))} fill="none" stroke={RASP} strokeWidth={r * 0.05} />}
      <path d={`M0 0L${A(h, r * 0.46).join(' ')}`} strokeWidth={r * 0.095} />
      <path d={`M0 0L${A((h % 1) * 12, r * 0.72).join(' ')}`} strokeWidth={r * 0.062} />
      <path d={`M${A(tick * 0.2 + 6, r * 0.16).join(' ')}L${A(tick * 0.2, r * 0.78).join(' ')}`} stroke={RASP} strokeWidth={r * 0.028} />
      <circle r={r * 0.075} fill={RASP} />
    </g>
  );
};
/** Grandmother: only ever a lilac shadow with a raspberry handbag. bag 1 = held high, 0 = hanging down */
export const Granny: React.FC<{t: number; x: number; y: number; h: number; bag?: number; walk?: number; flip?: boolean; glasses?: boolean; flat?: boolean; back?: boolean}> = ({t, x, y, h, bag = 0, walk = 0, flip, glasses = true, flat, back: rear}) => {
  const k = h / 600,
    sw = sn(t, 0.9) * 4 * walk,
    hx = mix(118, 104, bag),
    hy = mix(-228, -356, bag);
  return (
    <g transform={`translate(${x} ${y - Math.abs(sn(t, 0.9)) * 8 * walk}) scale(${flip ? -k : k} ${k}) rotate(${sw * 0.4})`} strokeLinejoin="round" strokeLinecap="round" fill={flat ? '#7a6cb0' : 'url(#gShade)'}>
      <path d="M-86 0Q-104 -160 -84 -262Q-92 -380 -58 -430Q-30 -456 0 -456Q34 -456 60 -428Q92 -376 84 -262Q108 -150 98 0Z" />
      <path d="M-34 -440H34V-478H-34Z" />
      <circle cy={-526} r={62} />
      <circle cx={-50} cy={-566} r={34} />
      <path d="M-60 -418Q-10 -330 72 -300L92 -150Q0 -260 -84 -300Z" fill="#fff" opacity={flat ? 0 : 0.16} />
      <path d={`M58 -406Q${mix(124, 150, bag)} ${mix(-330, -370, bag)} ${hx} ${hy}`} fill="none" stroke={flat ? '#7a6cb0' : '#6a5fa6'} strokeWidth={34} />
      {!flat && !rear && <path d="M-84 0Q-104 -160 -84 -262Q-92 -380 -58 -430" fill="none" stroke="#fff" strokeWidth={6} opacity=".55" />}
      {glasses && !rear && (
        <g fill="#fff" fillOpacity=".92" stroke={INKY} strokeWidth={5}>
          <circle cx={-14} cy={-528} r={19} />
          <circle cx={32} cy={-528} r={19} />
          <path d="M5 -530h8" />
          <path d={`M${-24 + ((t * 26) % 20)} -518l12 -20M${22 + ((t * 26) % 20)} -518l12 -20`} stroke="#9fd6f2" strokeWidth={5} />
        </g>
      )}
      <g transform={`translate(${hx} ${hy}) rotate(${sw + sn(t, 1.8) * 2})`} stroke={flat ? '#7a6cb0' : INKY} strokeWidth={6}>
        <path d="M-30 46Q-28 -4 0 -4Q28 -4 30 46" fill="none" strokeWidth={9} stroke={flat ? '#7a6cb0' : '#a81c44'} />
        <path d="M-56 44H56L66 122Q0 138 -66 122Z" fill={flat ? '#7a6cb0' : 'url(#gRasp)'} />
        {!flat && <rect x={-12} y={36} width={24} height={20} rx={6} fill="url(#gBrass)" strokeWidth={4} />}
        <circle cy={-2} r={17} fill={flat ? '#7a6cb0' : '#6a5fa6'} stroke="none" />
      </g>
    </g>
  );
};
/** a funnel with (or without) its paper. x, y = the end of the spout, w = width of its mouth */
export const Funnel: React.FC<{t: number; x: number; y: number; w: number; paper?: number; wet?: number; sand?: number}> = ({x, y, w, paper = 1, wet = 0, sand = 0}) => {
  const h = w * 0.62,
    s = w * 0.28,
    top = -h - s;
  return (
    <g transform={`translate(${x} ${y})`} {...lines} strokeWidth={5}>
      <ellipse cy={top} rx={w / 2} ry={w * 0.07} fill="#e7f5fc" stroke="#2c5f80" />
      {paper > 0 && (
        <g transform={`translate(0 ${(1 - paper) * -420})`}>
          <path d={`M${-w * 0.45} ${top - w * 0.07}Q${-w * 0.2} ${top - w * 0.15} 0 ${top - w * 0.1}T${w * 0.45} ${top - w * 0.07}L0 ${-s - 2}Z`} fill="#fffdf6" stroke="#a5937a" />
          {wet > 0 && <path d={`M${-w * 0.36} ${top + h * 0.12}H${w * 0.36}L0 ${-s - 4}Z`} fill="url(#gWater)" opacity={0.75 * wet} stroke="none" />}
          {sand > 0 && <path d={`M${-w * 0.17 * sand} ${-s - h * 0.42 * sand}Q0 ${-s - h * 0.5 * sand} ${w * 0.17 * sand} ${-s - h * 0.42 * sand}L0 ${-s - 4}Z`} fill="url(#gWetSand)" stroke="#a96a12" strokeWidth={3} />}
          <path d={`M${-w * 0.45} ${top - w * 0.07}L0 ${-s - 2}L${w * 0.1} ${top - w * 0.02}`} fill="none" stroke="#cbbda4" strokeWidth={3} />
        </g>
      )}
      <path d={`M${-w / 2} ${top}L${-w * 0.055} ${-s}V-4L${w * 0.055} -22V${-s}L${w / 2} ${top}A${w / 2} ${w * 0.07} 0 0 1 ${-w / 2} ${top}Z`} fill="#cfeaf7" fillOpacity=".42" stroke="#2c5f80" />
      <path d={`M${-w * 0.4} ${top + h * 0.12}L${-w * 0.14} ${-s - h * 0.2}`} stroke="#fff" strokeWidth={8} opacity=".9" />
    </g>
  );
};
/** a small gas ring with a low flame, y = the table */
export const Stove: React.FC<{t: number; x: number; y: number; w: number; on: number}> = ({t, x, y, w, on}) => (
  <g transform={`translate(${x} ${y})`} {...lines} strokeWidth={5}>
    <Shadow x={8} y={4} w={w * 0.58} h={14} />
    {on > 0 &&
      [...Array(9)].map((_, i) => {
        const X = (i - 4) * w * 0.075,
          H = w * 0.12 * on * (0.8 + 0.25 * sn(t, 0.23, i * 0.37));
        return (
          <g key={i} stroke="none">
            <path d={`M${X - w * 0.03} ${-w * 0.2}Q${X - w * 0.03} ${-w * 0.2 - H * 0.6} ${X} ${-w * 0.2 - H}Q${X + w * 0.03} ${-w * 0.2 - H * 0.6} ${X + w * 0.03} ${-w * 0.2}Z`} fill="#4aa8f0" />
            <path d={`M${X - w * 0.014} ${-w * 0.2}Q${X} ${-w * 0.2 - H * 0.8} ${X + w * 0.014} ${-w * 0.2}Z`} fill="#fff" />
          </g>
        );
      })}
    <path d={`M${-w * 0.47} ${-w * 0.33}H${-w * 0.41}V${-w * 0.12}H${w * 0.41}V${-w * 0.33}H${w * 0.47}V${-w * 0.08}H${-w * 0.47}Z`} fill="#5f6f86" />
    <rect x={-w * 0.33} y={-w * 0.205} width={w * 0.66} height={w * 0.075} rx={10} fill="url(#gSteel)" />
    <rect x={-w * 0.54} y={-w * 0.13} width={w * 1.08} height={w * 0.13} rx={14} fill="url(#gRasp)" />
    <circle cx={w * 0.36} cy={-w * 0.066} r={w * 0.036} fill="url(#gBrass)" />
    <path d={`M${-w * 0.48} ${-w * 0.095}H${-w * 0.1}`} stroke="#fff" strokeWidth={6} opacity=".55" />
  </g>
);
/** a wide steel pan, seen from the side with its water visible as if the wall were glass. y = its floor; handle to the left */
export const Pan: React.FC<{t: number; x: number; y: number; w: number; fill: number; salt?: number}> = ({t, x, y, w, fill, salt = 0}) => {
  const h = w * 0.26,
    ly = y - 10 - h * 0.8 * fill;
  return (
    <g {...lines} strokeWidth={6}>
      <path d={`M${x - w * 0.46} ${y - h * 0.7}L${x - w * 1.02} ${y - h * 1.05}`} stroke={INKY} strokeWidth={46} />
      <path d={`M${x - w * 0.46} ${y - h * 0.7}L${x - w * 1.02} ${y - h * 1.05}`} stroke="#8d5a34" strokeWidth={34} />
      <path d={`M${x - w * 0.6} ${y - h * 0.86}L${x - w * 0.98} ${y - h * 1.09}`} stroke="#c78b58" strokeWidth={9} />
      <path d={`M${x - w * 0.5} ${y - h}L${x - w * 0.46} ${y - 12}Q${x - w * 0.455} ${y} ${x - w * 0.43} ${y}H${x + w * 0.43}Q${x + w * 0.455} ${y} ${x + w * 0.46} ${y - 12}L${x + w * 0.5} ${y - h}Z`} fill="#e9f3fa" />
      {fill > 0.01 && (
        <g>
          <path d={`M${x - w * 0.47 - (w * 0.02 * (y - ly)) / h} ${ly}Q${x - w * 0.2} ${ly + sn(t, 1.1) * 5} ${x} ${ly}T${x + w * 0.47 + (w * 0.02 * (y - ly)) / h} ${ly}L${x + w * 0.455} ${y - 12}H${x - w * 0.455}Z`} fill="url(#gWater)" stroke="none" />
          <path d={`M${x - w * 0.47} ${ly}Q${x - w * 0.2} ${ly + sn(t, 1.1) * 5} ${x} ${ly}T${x + w * 0.47} ${ly}`} fill="none" stroke="#fff" strokeWidth={6} />
        </g>
      )}
      {salt > 0 && [...Array(24)].map((_, i) => <Grain key={i} t={t} kind="salt" x={x + (i - 11.5) * w * 0.034 + (rnd(i) - 0.5) * 12} y={y - 24 - rnd(i * 3) * 12} r={15 * salt} face={false} rot={rnd(i * 5) * 40 - 20} />)}
      <path d={`M${x - w * 0.5} ${y - h}L${x - w * 0.46} ${y - 12}Q${x - w * 0.455} ${y} ${x - w * 0.43} ${y}H${x + w * 0.43}Q${x + w * 0.455} ${y} ${x + w * 0.46} ${y - 12}L${x + w * 0.5} ${y - h}`} fill="none" strokeWidth={9} />
      <path d={`M${x - w * 0.4} ${y - h * 0.8}L${x - w * 0.385} ${y - h * 0.3}`} stroke="#fff" strokeWidth={12} opacity=".9" />
    </g>
  );
};
/* a grown-up hand and sleeve. It points down from its wrist at x, y; a turns it */
const Tube: React.FC<{d: string; w: number; c: string; o?: number}> = ({d, w, c, o = 8}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={INKY} strokeWidth={w + o * 2} />
    <path d={d} stroke={c} strokeWidth={w} />
  </g>
);
export const Hand: React.FC<{x: number; y: number; a?: number; s?: number; kind: 'pinch' | 'fist'; sleeve?: string; flip?: boolean; skin?: string}> = ({x, y, a = 0, s = 1, kind, sleeve, flip, skin = '#d08f60'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-40 -900L-36 20H36L44 -900Z" fill={skin} stroke={INKY} strokeWidth={9} strokeLinejoin="round" />
    {sleeve && (
      <g {...lines} strokeWidth={9}>
        <path d="M-78 -900L-64 -80H64L84 -900Z" fill={sleeve} />
        <rect x={-70} y={-112} width={140} height={44} rx={16} fill="#fff" />
        <path d="M-44 -170Q-50 -400 -56 -900" stroke="#fff" strokeWidth={12} opacity=".4" fill="none" />
      </g>
    )}
    {kind === 'pinch' ? (
      <g>
        <Tube d="M34 60Q74 96 60 142" w={28} c={skin} />
        <Tube d="M16 70Q56 116 40 168" w={29} c={skin} />
        <path d="M-40 4Q-58 60 -34 92Q0 116 34 92Q56 60 38 4Z" fill={skin} stroke={INKY} strokeWidth={9} strokeLinejoin="round" />
        <path d="M-33 -4H33V22H-33Z" fill={skin} />
        <Tube d="M2 82Q30 130 12 186" w={30} c={skin} />
        <Tube d="M-34 66Q-58 118 -14 180" w={31} c={skin} />
        <path d="M6 174q8 2 12 10M-20 170q-4 6 0 12" stroke="#fbd9bd" strokeWidth={7} strokeLinecap="round" fill="none" />
      </g>
    ) : (
      <g {...lines} strokeWidth={9}>
        <rect x={-54} y={-6} width={108} height={104} rx={36} fill={skin} />
        <path d="M-26 34V92M0 38V96M26 34V92" fill="none" strokeWidth={7} />
        <path d="M-33 -8H33V8H-33Z" fill={skin} stroke="none" />
        <Tube d="M-46 20Q-20 44 22 34" w={26} c={skin} />
      </g>
    )}
  </g>
);

/* ------------------------------------------------ the plan ------------------------------------------------ */
const NAME: Record<Kind, string> = {pin: 'pins', pea: 'chickpeas', salt: 'salt', sand: 'sand'};
export const Tick: React.FC<{x: number; y: number; s: number; p: number}> = ({x, y, s, p}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${mix(2, 1, cl(p)) * (p > 0 ? 1 : 0)})`} opacity={cl(p * 3)}>
      <circle r={s} fill="#2fa36b" stroke="#fff" strokeWidth={s * 0.16} />
      <path d={`M${-s * 0.42} ${s * 0.04}L${-s * 0.1} ${s * 0.36}L${s * 0.46} ${-s * 0.34}`} fill="none" stroke="#fff" strokeWidth={s * 0.24} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
/** a photo of a suspect. x, y = the pin that holds it */
export const Card: React.FC<{t: number; kind: Kind; x: number; y: number; s?: number; p?: number; out?: number; halo?: number; dot?: boolean; look?: number; feel?: Feel; empty?: boolean; a?: number}> = ({t, kind, x, y, s = 1, p = 1, out = 0, halo = 0, dot, look = 0, feel = 'calm', empty, a = 0}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y - (1 - p) * 260}) rotate(${a + (1 - p) * 24 + sn(t, 2.7, x / 400) * 1.2}) scale(${s})`} opacity={cl(p * 4)} {...lines} strokeWidth={4}>
      <rect x={-88} y={-16} width={176} height={232} rx={8} fill="#6b5a94" opacity=".25" stroke="none" transform="translate(8 12)" />
      <rect x={-88} y={-16} width={176} height={232} rx={8} fill="#fffdf6" />
      <rect x={-72} y={0} width={144} height={150} fill={{pin: '#ffd9e2', pea: '#d8effa', salt: '#ffe9ae', sand: '#d5f0e2'}[kind]} strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M-72 ${30 + i * 32}H72`} stroke="#fff" strokeWidth={3} />
      ))}
      {!empty &&
        (dot ? (
          <circle cy={104} r={4.6} fill="#c97c1a" strokeWidth={1.5} />
        ) : kind === 'pin' ? (
          <Pin t={t} x={0} y={148} h={136} seed={0} feel={feel} look={look} />
        ) : (
          <Grain t={t} kind={kind} x={0} y={92} r={kind === 'pea' ? 54 : 44} feel={feel} look={look} halo={halo} />
        ))}
      <Txt x={0} y={194} s={kind === 'pea' ? 27 : 33} c={INKY}>
        {NAME[kind]}
      </Txt>
      <circle cy={-12} r={12} fill="url(#gRaspR)" strokeWidth={3} />
      {out > 0 && (
        <g transform={`translate(0 84) rotate(-14) scale(${mix(2.4, 1, cl(out))})`} opacity={cl(out * 3)}>
          <rect x={-70} y={-34} width={140} height={68} rx={10} fill="#fff" fillOpacity=".88" stroke={RASP} strokeWidth={8} />
          <Txt x={0} y={18} s={50} c={RASP}>
            OUT
          </Txt>
        </g>
      )}
    </g>
  );
export const String: React.FC<{a: P; b: P; p?: number; sag?: number}> = ({a, b, p = 1, sag = 26}) =>
  p <= 0 ? null : (
    <g fill="none" strokeLinecap="round">
      <path d={`M${a}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag} ${b}`} stroke="#8c1537" strokeWidth={9} pathLength={1} strokeDasharray={`${p} 2`} />
      <path d={`M${a}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag} ${b}`} stroke="#ef4a74" strokeWidth={5} pathLength={1} strokeDasharray={`${p} 2`} />
    </g>
  );
const ORDER: Kind[] = ['pin', 'pea', 'sand', 'salt'];
/** the score: who is out so far. n = how many were out before; the next one is ticked at `hit` */
export const Score: React.FC<{t: number; a: number; b: number; n: number; hit: number; y?: number; x?: number}> = ({t, a, b, n, hit, y = 140, x = 960}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.22, b, ei));
  return (
    <g transform={`translate(${x} ${y - (1 - p) * 320})`} {...lines} strokeWidth={6}>
      <rect x={-318} y={-78} width={636} height={156} rx={78} fill="#6b5a94" opacity=".22" stroke="none" transform="translate(6 12)" />
      <rect x={-318} y={-78} width={636} height={156} rx={78} fill="#fffdf6" />
      {ORDER.map((k, i) => {
        const on = i < n ? 1 : i === n ? popIn(t, hit, 0.3) : 0,
          X = -225 + i * 150,
          jump = i === n ? hump(t, hit, hit + 0.4) * 22 : 0;
        return (
          <g key={k} transform={`translate(${X} ${-jump})`}>
            <circle r={56} fill={on > 0 ? '#c9f2dc' : '#e3eef5'} strokeWidth={4} />
            {k === 'pin' ? <Pin t={t} x={0} y={46} h={90} seed={0} feel={on > 0 ? 'joy' : 'calm'} /> : <Grain t={t} kind={k} x={0} y={2} r={34} feel={on > 0 ? 'joy' : k === 'pea' ? 'calm' : k === 'salt' ? 'pure' : 'sly'} />}
            <Tick x={42} y={40} s={27} p={on} />
          </g>
        );
      })}
    </g>
  );
};
/** the film's own cut: three slanted ribbons; the screen is covered at the moment `a` */
export const Swipe: React.FC<{t: number; a: number; c?: string; dir?: number}> = ({t, a, c = '#f2698f', dir = 1}) => {
  const d = (t - a) / 0.27;
  if (d <= -1 || d >= 1) return null;
  const X = d * 3000 * dir;
  return (
    <g transform={`translate(${960 + X} 540) scale(${dir} 1)`}>
      <polygon points="-1640,-560 1500,-560 1240,560 -1900,560" fill="#fff" />
      <polygon points="-1500,-560 1390,-560 1130,560 -1760,560" fill={MARI} />
      <polygon points="-1330,-560 1270,-560 1010,560 -1590,560" fill={c} />
      {[...Array(40)].map((_, i) => (
        <circle key={i} cx={-1290 + (i % 10) * 250 + (i >> 1) % 2 * 60 - Math.floor(i / 10) * 62} cy={-400 + Math.floor(i / 10) * 270} r={34} fill="#fff" opacity=".22" />
      ))}
      {/* the gang tiptoes across with the change */}
      {(['pea', 'salt', 'sand'] as const).map((k, i) => (
        <Grain key={k} t={t} kind={k} legs x={-620 + i * 460} y={260} r={150 - i * 12} seed={i} feel="sly" go={1} pace={1.2} arm="tip" look={0.9} rot={7} />
      ))}
    </g>
  );
};
/** which shot we are in, given the moments of the cuts */
export const shot = (t: number, cuts: number[]) => cuts.filter((c) => t >= c).length;
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#fff'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />
    </g>
  );
/** a wire net from the side: holes D wide. The far half goes behind whoever sits on it, the near half in front */
export const Net: React.FC<{y: number; D: number; x0: number; x1: number; near?: boolean; w?: number; x?: number}> = ({y, D, x0, x1, near, w = 22, x = 0}) => {
  const n = Math.ceil((x1 - x0) / D) + 1,
    deep = 74,
    rod = (d: string, k: number, i?: number) => (
      <g key={i} fill="none" strokeLinecap="round">
        <path d={d} stroke={INKY} strokeWidth={k + 9} />
        <path d={d} stroke="#a9bccb" strokeWidth={k} />
        <path d={d} stroke="#fff" strokeWidth={k * 0.3} transform="translate(-2 -4)" />
      </g>
    );
  return (
    <g>
      {!near && rod(`M${x0} ${y - deep}H${x1}`, w * 0.6)}
      {[...Array(n)].map((_, i) => {
        const X = x0 + i * D + x;
        return near ? null : rod(`M${960 + (X - 960) * 0.92} ${y - deep}L${X} ${y}`, w * 0.8, i);
      })}
      {near && [...Array(n)].map((_, i) => (
        <g key={i}>
          <circle cx={x0 + i * D + x} cy={y} r={w * 0.78} fill="url(#gSteelR)" stroke={INKY} strokeWidth={5} />
          <circle cx={x0 + i * D + x - w * 0.2} cy={y - w * 0.24} r={w * 0.2} fill="#fff" />
        </g>
      ))}
    </g>
  );
};
/** a puff of dust: small round clouds with a lilac shade */
export const Puff: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string; life?: number}> = ({t, a, x, y, r = 130, n = 11, c = '#ffffff', life = 0.75}) => {
  const p = (t - a) / life;
  if (p < 0 || p > 1) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = (Math.PI * 2 * i) / n + rnd(i),
          e = eo(p) * (0.7 + 0.5 * rnd(i * 3)),
          R = r * 0.24 * (1 - p) * (0.6 + 0.8 * rnd(i * 5)),
          X = x + Math.cos(g) * r * e,
          Y = y + Math.sin(g) * r * 0.55 * e;
        return (
          <g key={i}>
            <circle cx={X} cy={Y} r={R} fill="#cfc6ea" />
            <circle cx={X - R * 0.12} cy={Y - R * 0.16} r={R * 0.86} fill={c} />
          </g>
        );
      })}
    </g>
  );
};
/** hit lines round a blow */
export const Bang: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string}> = ({t, a, x, y, r = 120, c = MARI}) => {
  const p = (t - a) / 0.4;
  if (p < 0 || p > 1) return null;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round">
      {[...Array(11)].map((_, i) => {
        const g = (i / 11) * Math.PI * 2 + 0.2,
          q = eo(p),
          l = r * (0.7 + 0.5 * rnd(i));
        return <path key={i} d={`M${Math.cos(g) * l * q} ${Math.sin(g) * l * q}L${Math.cos(g) * l * mix(0.5, 1.3, q)} ${Math.sin(g) * l * mix(0.5, 1.3, q)}`} stroke={i % 2 ? c : '#fff'} strokeWidth={15 * (1 - p) + 1} />;
      })}
    </g>
  );
};
export const Glint: React.FC<{t: number; a: number; x: number; y: number; r?: number}> = ({t, a, x, y, r = 60}) => {
  const p = (t - a) / 0.6;
  return p < 0 || p > 1 ? null : (
    <g>
      <Glow x={x} y={y} r={r * 1.4} c="#ffffff" o={Math.sin(p * Math.PI)} />
      <path transform={`translate(${x} ${y}) rotate(${p * 60}) scale(${r * Math.sin(p * Math.PI)})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fff" stroke="#e6ad42" strokeWidth={0.05} />
    </g>
  );
};
export {eio, eo, ei};
