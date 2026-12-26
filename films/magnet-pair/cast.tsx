// The cast, props and sets of this film. The sailor and the places are painted (pictures.json); every magnet, needle, ship and animal is drawn here so it can act.
// One rule everywhere: a north end is red, a south end is blue.
import React from 'react';
import {Arc, Eye, GOLD, Glow, Pic, Txt, back, blink, cl, eo, eio, fontFamily, hOf, makePeople, mix, mixc, pr, rnd, sc, sn, type P, type Person} from '@kit';

export const INKY = '#14202b', // the dark outline of the painted pictures
  RED = '#e5432f',
  BLUE = '#2f7fd6';
export type Pole = 'N' | 'S';
const other = (p: Pole): Pole => (p === 'N' ? 'S' : 'N');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['mN', '#ff9a83', '#e5432f', '#8f1d17'],
        ['mS', '#8cc8ff', '#2f7fd6', '#153f80'],
        ['mNt', '#ffc0ae', '#ff8a72', '#f0644e'],
        ['mSt', '#bfe2ff', '#7dbcf5', '#4e97e0'],
        ['mIron', '#c9d2d8', '#86949e', '#48545e'],
        ['mIronT', '#eef3f5', '#c3ced5', '#9dabb4'],
        ['brass', '#ffe9a0', '#dca032', '#80500f'],
        ['wood', '#b57a45', '#83502a', '#472610'],
        ['hull', '#a9693a', '#6f3f1f', '#2d170c'],
        ['sail', '#fff3d8', '#e4cfa8', '#a98d68'],
        ['steelV', '#f2f7f9', '#a5b5be', '#64757f'],
      ] as string[][]
    ).map(([id, a, b, c]) => (
      <linearGradient key={id} id={id} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset=".42" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </linearGradient>
    ))}
    <radialGradient id="brassR" cx=".36" cy=".3" r=".9">
      <stop offset="0" stopColor="#fff0b4" />
      <stop offset=".45" stopColor="#dda335" />
      <stop offset="1" stopColor="#6f430c" />
    </radialGradient>
    <radialGradient id="dial" cx=".42" cy=".36" r=".85">
      <stop offset="0" stopColor="#fffaea" />
      <stop offset=".7" stopColor="#f3e2b8" />
      <stop offset="1" stopColor="#c9a566" />
    </radialGradient>
    <radialGradient id="ocean" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#5fd0e0" />
      <stop offset=".5" stopColor="#2590b8" />
      <stop offset="1" stopColor="#0e3f70" />
    </radialGradient>
    <radialGradient id="nightside" cx=".34" cy=".3" r=".86">
      <stop offset=".5" stopColor="#04102a" stopOpacity="0" />
      <stop offset="1" stopColor="#04102a" stopOpacity=".72" />
    </radialGradient>
    <linearGradient id="waveA" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#1f4c5b" />
      <stop offset=".16" stopColor="#0f2d3d" />
      <stop offset=".5" stopColor="#071b29" />
      <stop offset="1" stopColor="#030b13" />
    </linearGradient>
    <linearGradient id="dawnW" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#7fb5ae" />
      <stop offset=".12" stopColor="#3f8088" />
      <stop offset="1" stopColor="#123b4c" />
    </linearGradient>
    <linearGradient id="waveB" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#183e4c" />
      <stop offset=".2" stopColor="#0a2432" />
      <stop offset="1" stopColor="#05141f" />
    </linearGradient>
  </defs>
);

/* ---- the sailor ---- */
const skin = {skin: '#cb8b5a', brow: '#17283a', lips: '#7a2f2c'};
const PEOPLE = {
  steer: {face: [447, 176, 27], ...skin, size: 1.0},
  lost: {face: [356, 184, 33], ...skin, size: 1.05},
  compass: {face: [340, 180, 28], ...skin, size: 1.0},
  push: {face: [719, 174, 20], ...skin},
  snap: {face: [366, 178, 37], ...skin, size: 1.12},
  cheer: {face: [330, 344, 30], ...skin, size: 1.05, tilt: 5},
} satisfies Record<string, Person>;
type Pose = keyof typeof PEOPLE;
const people = makePeople(PEOPLE as Record<Pose, Person>, 'compass');
export const at = people.at;
export type Feel = 'calm' | 'happy' | 'happy2' | 'shock' | 'sly' | 'worry' | 'laugh';
type SailorProps = {t: number; id: Pose; x: number; y: number; gh: number; mood?: Feel; lx?: number; ly?: number; a?: number; flip?: boolean; shut?: number};
/** the sailor. x, y = between her feet; gh = how tall she stands */
export const Sailor: React.FC<SailorProps> = (p) => {
  if (p.id !== 'push') return <people.Kid {...p} />;
  // the pushing pose is a true side view, so she gets one eye and a side-on mouth
  const {t, x, y, gh, mood = 'calm', lx = 0.4, ly = 0, a = 0, flip} = p,
    W = 1 / sc('push', 1),
    H = hOf('push', 1) * W,
    k = gh / 1698,
    joy = mood === 'happy' || mood === 'laugh';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(${-W / 2} ${-H})`}>
      <Pic id="push" x={0} y={0} w={W} />
      <Eye x={738} y={176} r={mood === 'shock' ? 18 : 15} ry={mood === 'shock' ? 24 : 20} lx={lx} ly={ly} p={mood === 'shock' ? 0.4 : 0.62} skin={skin.skin} closed={joy ? 1 : blink(t, 0.5)} happy={joy} brow={[0.45, mood === 'sly' ? 16 : mood === 'worry' ? -14 : 4, 0]} bc={skin.brow} line={INKY} />
      <ellipse cx={722} cy={210} rx={12} ry={7} fill="#f0584a" opacity=".35" />
      {mood === 'shock' ? (
        <ellipse cx={756} cy={236} rx={8} ry={11} fill="#6b2230" />
      ) : mood === 'laugh' ? (
        <path d="M728 226Q748 236 768 228Q764 258 744 254Q730 248 728 226Z" fill="#6b2230" stroke={skin.lips} strokeWidth={3} />
      ) : (
        <path d={mood === 'worry' ? 'M734 242Q750 230 766 238' : 'M732 230Q750 246 768 232'} stroke={skin.lips} strokeWidth={5} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
/** her painted hands again, so that they close over something drawn on top of her */
const HANDS: Partial<Record<Pose, string>> = {
  snap: 'M230 537L232 515L237 492L260 488L275 472L292 457L307 453L330 453L341 465L357 471L364 485L363 510L356 530L346 552L330 561L297 561L260 552L231 547ZM522.5 537L520.5 515L515.5 492L492.5 488L477.5 472L460.5 457L445.5 453L422.5 453L411.5 465L395.5 471L388.5 485L389.5 510L396.5 530L406.5 552L422.5 561L455.5 561L492.5 552L521.5 547Z',
  steer: 'M596 516H728V636H596ZM790 398H912V520H790Z',
};
export const Hands: React.FC<{id: Pose; x: number; y: number; gh: number; a?: number}> = ({id, x, y, gh, a = 0}) => {
  const W = 1 / sc(id, 1),
    H = hOf(id, 1) * W,
    k = gh / 1698;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k}) translate(${-W / 2} ${-H})`}>
      <clipPath id={'hands' + id}>
        <path d={HANDS[id]} />
      </clipPath>
      <g clipPath={`url(#hands${id})`}>
        <Pic id={id} x={0} y={0} w={W} />
      </g>
    </g>
  );
};

/* ---- faces for the poles: each end of a magnet is somebody ---- */
export type Mood = 'calm' | 'smug' | 'angry' | 'love' | 'shock' | 'joy' | 'worry' | 'dizzy' | 'bored' | 'grit';
export const PFace: React.FC<{t: number; r: number; mood: Mood; c: string; lx?: number; ly?: number; seed?: number}> = ({t, r, mood, c, lx = 0, ly = 0, seed = 0}) => {
  const g = r * 0.4,
    er = r * (mood === 'shock' ? 0.36 : 0.31),
    ry = r * (mood === 'shock' ? 0.45 : 0.39),
    shut = mood === 'joy' ? 1 : blink(t, seed),
    ink = INKY,
    brow = {calm: null, smug: [0.3, -10], angry: [0.05, 26], love: [0.55, -10], shock: [0.6, -8], joy: null, worry: [0.35, -20], dizzy: null, bored: [0.05, 0], grit: [0.1, 20]}[mood] as number[] | null;
  return (
    <g>
      {[-1, 1].map((d) =>
        mood === 'dizzy' ? (
          <g key={d} transform={`translate(${d * g} ${-r * 0.12}) rotate(${t * 400 * d}) scale(${r / 40})`}>
            <circle r={13} fill="#fff3d6" stroke={ink} strokeWidth={2} />
            <path d="M0 0a3 3 0 0 1 5 2a6 6 0 0 1 -10 3a8 8 0 0 1 4 -13" stroke={ink} strokeWidth={2.6} fill="none" strokeLinecap="round" />
          </g>
        ) : mood === 'love' ? (
          <path key={d} transform={`translate(${d * g} ${-r * 0.1}) scale(${(r / 40) * (1 + 0.1 * sn(t, 0.5))})`} d="M0 12C-16 0 -13 -13 -5 -12Q-1 -12 0 -7Q1 -12 5 -12C13 -13 16 0 0 12Z" fill="#fff" stroke={ink} strokeWidth={2.4} strokeLinejoin="round" />
        ) : (
          <Eye
            key={d}
            x={d * g}
            y={-r * 0.12}
            r={er}
            ry={ry}
            lx={lx}
            ly={ly}
            p={mood === 'shock' ? 0.36 : 0.56}
            skin={c}
            closed={shut}
            happy={mood === 'joy'}
            lid={mood === 'smug' ? 0.34 : mood === 'bored' ? 0.5 : mood === 'angry' || mood === 'grit' ? 0.22 : 0}
            la={mood === 'angry' || mood === 'grit' ? -d * 18 : 0}
            brow={brow ? [brow[0], -brow[1] * d, 0] : null}
            bc={ink}
            line={ink}
          />
        ),
      )}
      {mood === 'shock' ? (
        <ellipse cy={r * 0.52} rx={r * 0.13} ry={r * 0.19} fill={ink} />
      ) : mood === 'joy' || mood === 'love' ? (
        <path d={`M${-r * 0.32} ${r * 0.3}Q0 ${r * 0.42} ${r * 0.32} ${r * 0.3}Q${r * 0.24} ${r * 0.76} 0 ${r * 0.76}Q${-r * 0.24} ${r * 0.76} ${-r * 0.32} ${r * 0.3}Z`} fill="#5a1024" stroke={ink} strokeWidth={r * 0.06} strokeLinejoin="round" />
      ) : mood === 'grit' || mood === 'angry' ? (
        <g>
          <rect x={-r * 0.34} y={r * 0.34} width={r * 0.68} height={r * 0.3} rx={r * 0.12} fill="#fff3d6" stroke={ink} strokeWidth={r * 0.06} />
          <path d={`M${-r * 0.32} ${r * 0.49}H${r * 0.32}M${-r * 0.12} ${r * 0.36}V${r * 0.62}M${r * 0.12} ${r * 0.36}V${r * 0.62}`} stroke={ink} strokeWidth={r * 0.04} />
        </g>
      ) : mood === 'dizzy' || mood === 'worry' ? (
        <path d={`M${-r * 0.28} ${r * 0.52}q${r * 0.14} ${-r * 0.16} ${r * 0.28} 0t${r * 0.28} 0`} stroke={ink} strokeWidth={r * 0.075} fill="none" strokeLinecap="round" />
      ) : mood === 'bored' ? (
        <path d={`M${-r * 0.2} ${r * 0.5}H${r * 0.2}`} stroke={ink} strokeWidth={r * 0.075} strokeLinecap="round" />
      ) : (
        <Arc x={mood === 'smug' ? r * 0.08 : 0} y={r * 0.42} w={r * 0.5} b={r * 0.2} s={r * 0.075} c={ink} />
      )}
    </g>
  );
};

/* ---- a bar magnet seen from the front. The pole on its left is `left`; both ends have a face ---- */
export type Grow = {end: 'L' | 'R'; p: number}; // a cut face where the missing pole appears; p = 0 none, 1 half of the piece
export type MagProps = {
  t: number; x: number; y: number; w?: number; h?: number; a?: number; left?: Pole; nm?: Mood; sm?: Mood; lx?: number; ly?: number; grow?: Grow; upright?: boolean; seed?: number; faces?: boolean; letters?: boolean; sx?: number; sy?: number; shine?: number; out?: number; children?: any; // out = how far along its half a face sits (0 middle, 1 end)
};
export const Mag: React.FC<MagProps> = ({
  t, x, y, w = 460, h = 118, a = 0, left = 'N', nm = 'calm', sm = 'calm', lx = 0, ly = 0, grow, upright, seed = 0, faces = true, letters = true, sx = 1, sy = 1, shine = 0, out, children,
}) => {
  if (w <= 1 || sx <= 0) return null;
  // the pole that was already there keeps its colour; the new one sweeps in from the cut
  const cut = grow ? (grow.end === 'L' ? -w / 2 + (w / 2) * grow.p : w / 2 - (w / 2) * grow.p) : 0,
    d = Math.min(h * 0.2, 26),
    rad = Math.min(h * 0.09, w * 0.1),
    ink = Math.max(2.2, h * 0.045),
    P0 = left,
    P1 = other(left),
    part = (pole: Pole, x0: number, x1: number, k: number) => {
      const W = x1 - x0;
      if (W < 1) return null;
      return (
        <g key={k}>
          <rect x={x0} y={-h / 2} width={W} height={h} fill={`url(#m${pole})`} />
          <path d={`M${x0} ${-h / 2}l${d} ${-d}h${W}l${-d} ${d}Z`} fill={`url(#m${pole}t)`} />
          <rect x={x0 + 3} y={-h * 0.4} width={Math.max(0, W - 6)} height={h * 0.09} rx={h * 0.04} fill="#fff" opacity=".4" />
        </g>
      );
    },
    face = (pole: Pole, x0: number, x1: number, side: number, pop: number) => {
      const W = x1 - x0,
        big = W > h * 1.3,
        r = Math.min(h * 0.47, W * (letters && Math.abs(x1 - x0) > h * 1.3 ? 0.31 : 0.42)),
        fx = out !== undefined ? mix(side < 0 ? x1 : x0, side < 0 ? x0 : x1, out) : (x0 + x1) / 2 - (big && letters ? side * Math.min(h * 0.33, W * 0.23) : 0),
        lt = side < 0 ? x0 + h * 0.42 : x1 - h * 0.42;
      return (
        <g key={pole + side}>
          {faces && r > 5 && (
            <g transform={`translate(${fx} ${h * 0.02}) rotate(${upright ? -a : 0}) scale(${pop})`}>
              <PFace t={t} r={r} mood={pole === 'N' ? nm : sm} c={pole === 'N' ? '#e5503c' : '#3b87dc'} lx={lx} ly={ly} seed={seed + side} />
            </g>
          )}
          {letters && big && (
            <text transform={`translate(${lt} ${h * 0.02}) rotate(${upright ? -a : 0}) scale(${pop})`} y={h * 0.2} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={h * 0.56} fill="#fff" stroke={INKY} strokeWidth={h * 0.05} paintOrder="stroke">
              {pole}
            </text>
          )}
        </g>
      );
    },
    endPole: Pole = grow ? (grow.end === 'L' ? (grow.p > 0.02 ? P0 : P1) : grow.p > 0.02 ? P1 : P0) : P1,
    rightPole = grow && grow.end === 'L' ? P1 : endPole;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${sx} ${sy})`} strokeLinejoin="round">
      {shine > 0 && <rect x={-w / 2 - 16} y={-h / 2 - 16 - d} width={w + 32 + d} height={h + 32 + d} rx={24} fill={GOLD} opacity={0.55 * shine} />}
      {part(P0, -w / 2, cut, 0)}
      {part(P1, cut, w / 2, 1)}
      <path d={`M${w / 2} ${-h / 2}l${d} ${-d}v${h}l${-d} ${d}Z`} fill={rightPole === 'N' ? '#8f1d17' : '#143b78'} />
      <path d={`M${-w / 2} ${-h / 2}l${d} ${-d}h${w}v${h}l${-d} ${d}H${-w / 2 + rad}Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - rad}Z`} fill="none" stroke={INKY} strokeWidth={ink} />
      <path d={`M${-w / 2} ${-h / 2}H${w / 2}V${h / 2}M${w / 2} ${-h / 2}l${d} ${-d}`} fill="none" stroke={INKY} strokeWidth={ink * 0.6} opacity=".7" />
      {cut > -w / 2 + 2 && cut < w / 2 - 2 && <path d={`M${cut} ${h / 2}V${-h / 2}l${d} ${-d}`} fill="none" stroke={INKY} strokeWidth={ink * 0.6} opacity=".7" />}
      {(!grow || grow.end === 'R' || grow.p > 0.5) && face(P0, -w / 2, cut, -1, grow?.end === 'L' ? cl((grow.p - 0.5) * 2) : 1)}
      {(!grow || grow.end === 'L' || grow.p > 0.5) && face(P1, cut, w / 2, 1, grow?.end === 'R' ? cl((grow.p - 0.5) * 2) : 1)}
      {children}
    </g>
  );
};
/** two legs in boots under something. x, y = the ground; h = where the hips are */
export const Legs: React.FC<{t: number; x: number; y: number; h: number; gap?: number; go?: number; pace?: number; c?: string; w?: number; k?: number; dir?: number}> = ({t, x, y, h, gap = 60, go = 0, pace = 2.4, c = '#ffffff', w = 9, dir = 1, k = 1}) => {
  const ph = t * pace * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${k * dir} ${k})`} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => {
        const q = ph + (d > 0 ? Math.PI : 0),
          fx = d * gap * 0.5 + Math.sin(q) * 34 * go,
          fy = -Math.max(0, Math.cos(q)) * 26 * go;
        return (
          <g key={d}>
            <path d={`M${d * gap * 0.5} ${-h}Q${(d * gap * 0.5 + fx) / 2 + 14 * go} ${-h / 2 + fy / 2} ${fx} ${fy - 10}`} stroke={INKY} strokeWidth={w} fill="none" />
            <path d={`M${fx - 12} ${fy}Q${fx - 13} ${fy - 20} ${fx + 4} ${fy - 20}Q${fx + 27} ${fy - 16} ${fx + 27} ${fy}Z`} fill={c} stroke={INKY} strokeWidth={4} />
          </g>
        );
      })}
    </g>
  );
};
/** an arm with a white glove from a to b, bending by `bend` */
export const Arm: React.FC<{a: P; b: P; bend?: number; w?: number; r?: number; c?: string}> = ({a, b, bend = 30, w = 9, r = 15, c = '#fff'}) => {
  const mx = (a[0] + b[0]) / 2,
    my = (a[1] + b[1]) / 2,
    L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return (
    <g strokeLinecap="round">
      <path d={`M${a[0]} ${a[1]}Q${mx - ((b[1] - a[1]) / L) * bend} ${my + ((b[0] - a[0]) / L) * bend} ${b[0]} ${b[1]}`} stroke={INKY} strokeWidth={w} fill="none" />
      <circle cx={b[0]} cy={b[1]} r={r} fill={c} stroke={INKY} strokeWidth={4} />
    </g>
  );
};

/* ---- a bar hanging on a thread, seen from a little above: a real solid that can turn all the way round ---- */
/** where a point of the table lands: X to the right, Y towards us, Z up; `el` = how far above the table the eye is (radians) */
export const flat = (X: number, Y: number, Z = 0, el = 0.6): P => [X, Y * Math.sin(el) - Z * Math.cos(el)];
export const Bar3: React.FC<{t: number; x: number; y: number; L?: number; W?: number; H?: number; th: number; el?: number; iron?: boolean; nm?: Mood; sm?: Mood; lx?: number; ly?: number; hook?: number; shine?: number}> = ({
  t, x, y, L = 420, W = 84, H = 92, th, el = 0.6, iron, nm = 'calm', sm = 'calm', lx = 0, ly = 0, hook, shine = 0,
}) => {
  const c = Math.cos(th),
    s = Math.sin(th),
    se = Math.sin(el),
    ce = Math.cos(el);
  // a face of the solid is flat, so a matrix lays any drawing on it. n = the way it faces (on the table)
  const side = (nx: number, ny: number, off: number, len: number, kids: any, key: string) => {
    if (ny <= 0.02) return null;
    const rx = ny,
      ry = -nx; // rightwards along the face, as we look at it
    return (
      <g key={key} transform={`matrix(${rx} ${ry * se} 0 ${ce} ${nx * off} ${ny * off * se})`}>
        <rect x={-len / 2} y={-H / 2} width={len} height={H} fill="#333" />
        {kids}
        <rect x={-len / 2} y={-H / 2} width={len} height={H} fill="#050a18" opacity={0.34 * (1 - ny)} />
        <rect x={-len / 2} y={-H / 2} width={len} height={H} fill="none" stroke={INKY} strokeWidth={5} strokeLinejoin="round" />
      </g>
    );
  };
  const half = (pole: Pole, dir: number) => (
    <g>
      <rect x={dir < 0 ? -L / 2 : 0} y={-H / 2} width={L / 2} height={H} fill={`url(#m${pole})`} />
      <g transform={`translate(${dir * L * 0.17} 2)`}>
        <PFace t={t} r={Math.min(H * 0.46, L * 0.13)} mood={pole === 'N' ? nm : sm} c={pole === 'N' ? '#e5503c' : '#3b87dc'} lx={lx} ly={ly} seed={dir} />
      </g>
      <text x={dir * L * 0.4} y={H * 0.2} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={H * 0.56} fill="#fff" stroke={INKY} strokeWidth={H * 0.05} paintOrder="stroke">
        {pole}
      </text>
    </g>
  );
  const long = (
    <g>
      {iron ? (
        <g>
          <rect x={-L / 2} y={-H / 2} width={L} height={H} fill="url(#mIron)" />
          <rect x={-L / 2 + 14} y={-H * 0.38} width={L - 28} height={H * 0.1} rx={4} fill="#fff" opacity=".45" />
          {[-0.4, 0.36, 0.42, -0.33].map((q, i) => (
            <ellipse key={i} cx={q * L} cy={(i % 2 ? 0.24 : -0.05) * H} rx={13} ry={6} fill="#b0603a" opacity=".55" />
          ))}
          <g transform="translate(0 2)">
            <PFace t={t} r={H * 0.46} mood={nm} c="#97a5af" lx={lx} ly={ly} />
          </g>
        </g>
      ) : null}
    </g>
  );
  const endCap = (p: Pole) => <rect x={-W / 2} y={-H / 2} width={W} height={H} fill={iron ? 'url(#mIron)' : `url(#m${p})`} />;
  const topY = -(H / 2) * ce;
  return (
    <g>
      {hook !== undefined && (
        <g>
          <path d={`M${x} ${hook}L${x} ${y + topY - 34}`} stroke={INKY} strokeWidth={7} />
          <path d={`M${x} ${hook}L${x} ${y + topY - 34}`} stroke="#f6e7c4" strokeWidth={3.6} strokeDasharray="9 3" />
        </g>
      )}
      <g transform={`translate(${x} ${y})`}>
        {shine > 0 && <Glow x={0} y={0} r={L * 0.75} c="#ffd76a" o={shine * 0.8} />}
        {/* long sides: +u is the N end */}
        {side(-s, c, W / 2, L, iron ? long : [<g key="n">{half('N', 1)}</g>, <g key="s">{half('S', -1)}</g>], 'a')}
        {side(s, -c, W / 2, L, iron ? long : [<g key="n">{half('N', -1)}</g>, <g key="s">{half('S', 1)}</g>], 'b')}
        {side(c, s, L / 2, W, endCap('N'), 'c')}
        {side(-c, -s, L / 2, W, endCap('S'), 'd')}
        <g transform={`matrix(${c} ${s * se} ${-s} ${c * se} 0 ${topY})`} strokeLinejoin="round">
          <rect x={0} y={-W / 2} width={L / 2} height={W} fill={iron ? '#c3ced5' : '#ff8f78'} />
          <rect x={-L / 2} y={-W / 2} width={L / 2} height={W} fill={iron ? '#c3ced5' : '#86c2f8'} />
          <rect x={-L / 2 + 10} y={-W / 2 + 8} width={L - 20} height={W * 0.16} rx={6} fill="#fff" opacity=".4" />
          <rect x={-L / 2} y={-W / 2} width={L} height={W} fill="none" stroke={INKY} strokeWidth={5} />
          {hook !== undefined && <rect x={-9} y={-W / 2 - 2} width={18} height={W + 4} fill="#f6e7c4" stroke={INKY} strokeWidth={3} />}
        </g>
        {hook !== undefined && (
          <path d={`M${(s * W) / 2} ${topY - (c * se * W) / 2}L0 ${topY - 40}L${(-s * W) / 2} ${topY + (c * se * W) / 2}`} stroke={INKY} strokeWidth={5} fill="none" strokeLinejoin="round" />
        )}
      </g>
    </g>
  );
};
/** the shadow of that bar on the table below */
export const BarShadow: React.FC<{x: number; y: number; L?: number; W?: number; th: number; el?: number; o?: number}> = ({x, y, L = 420, W = 84, th, el = 0.6, o = 0.4}) => (
  <g transform={`matrix(${Math.cos(th)} ${Math.sin(th) * Math.sin(el)} ${-Math.sin(th)} ${Math.cos(th) * Math.sin(el)} ${x} ${y})`} opacity={o}>
    <rect x={-L / 2} y={-W / 2} width={L} height={W} rx={22} fill="#1a0a02" />
  </g>
);
/** a spin that slows, overshoots, wobbles and settles at 0. d = seconds since the push */
export const settle = (d: number, turns: number, T: number, amp = 0.42, per = 0.95) => {
  if (d <= 0) return 0;
  const p = cl(d / T),
    w = Math.max(0, d - T * 0.62);
  return -Math.PI * 2 * turns * (1 - p) ** 2.6 + (w > 0 ? amp * Math.sin((w / per) * Math.PI * 2) * Math.exp(-w * 1.7) * cl(w * 3) : 0);
};

/* ---- the push and pull around magnets, made visible: iron filings ---- */
export type Charge = {x: number; y: number; q: number};
export const field = (ps: Charge[], x: number, y: number): [number, number, number] => {
  let fx = 0,
    fy = 0,
    v = 0;
  for (const p of ps) {
    const dx = x - p.x,
      dy = y - p.y,
      r2 = dx * dx + dy * dy + 900,
      r = Math.sqrt(r2);
    fx += (p.q * dx) / (r2 * r);
    fy += (p.q * dy) / (r2 * r);
    v += p.q / r;
  }
  return [fx, fy, v];
};
/** the two poles of a flat magnet, for `field` */
export const polesOf = (x: number, y: number, w: number, a = 0, left: Pole = 'N'): Charge[] => {
  const c = Math.cos((a * Math.PI) / 180) * w * 0.44,
    s = Math.sin((a * Math.PI) / 180) * w * 0.44,
    q = left === 'N' ? 1 : -1;
  return [
    {x: x - c, y: y - s, q},
    {x: x + c, y: y + s, q: -q},
  ];
};
export const Filings: React.FC<{t: number; ps: Charge[]; x0: number; y0: number; x1: number; y1: number; step?: number; o?: number; reach?: number; len?: number}> = ({t, ps, x0, y0, x1, y1, step = 58, o = 1, reach = 330, len = 34}) => {
  const out: any[] = [];
  let i = 0;
  for (let y = y0; y <= y1; y += step)
    for (let x = x0; x <= x1; x += step) {
      i++;
      const X = x + (rnd(i) - 0.5) * step * 0.8,
        Y = y + (rnd(i * 3.7) - 0.5) * step * 0.8,
        [fx, fy, v] = field(ps, X, Y),
        m = Math.hypot(fx, fy) * reach * reach,
        k = cl(m) ** 0.6;
      if (k < 0.12) continue;
      const g = (Math.atan2(fy, fx) * 180) / Math.PI + sn(t, 0.9, rnd(i * 9)) * 5 * (1.2 - k);
      out.push(<path key={i} d={`M${-len * (0.3 + 0.35 * k)} 0H${len * (0.3 + 0.35 * k)}`} transform={`translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${g.toFixed(1)})`} stroke={mixc('#7db9ff', '#ff7d66', 0.5 + Math.tanh(v * 260) * 0.5)} strokeWidth={5 * (0.6 + 0.6 * k)} opacity={(k * 0.95).toFixed(2)} />);
    }
  return (
    <g strokeLinecap="round" opacity={o}>
      {out}
    </g>
  );
};
/** field lines round one bar magnet: out of N, round, into S. Shapes are worked out once */
const LOOPS = (() => {
  const all: P[][] = [];
  for (const g of [52, 78, 106, 134]) {
    let x = -1 + 0.12 * Math.cos((g * Math.PI) / 180) * -1,
      y = -0.12 * Math.sin((g * Math.PI) / 180);
    const line: P[] = [];
    for (let i = 0; i < 700; i++) {
      line.push([x, y]);
      const f = (px: number, py: number) => {
        const a = Math.hypot(px + 1, py) ** 3,
          b = Math.hypot(px - 1, py) ** 3,
          u = (px + 1) / a - (px - 1) / b,
          w = py / a - py / b,
          m = Math.hypot(u, w) || 1;
        return [u / m, w / m];
      };
      const [u, w] = f(x, y),
        [u2, w2] = f(x + u * 0.012, y + w * 0.012);
      x += u2 * 0.024;
      y += w2 * 0.024;
      if (Math.hypot(x - 1, y) < 0.12) break;
    }
    all.push(line);
  }
  return all;
})();
/** w = length of the magnet; the N end is on the left unless flip */
export const Loops: React.FC<{t: number; x: number; y: number; w: number; a?: number; p?: number; o?: number; flip?: boolean; id: string; s?: number}> = ({t, x, y, w, a = 0, p = 1, o = 1, flip, id, s = 5}) => {
  if (p <= 0 || o <= 0) return null;
  const k = w * 0.44;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + (flip ? 180 : 0)})`} opacity={o} fill="none" strokeLinecap="round">
      <defs>
        <linearGradient id={'lp' + id} gradientUnits="userSpaceOnUse" x1={-k} x2={k} y1={0} y2={0}>
          <stop offset="0" stopColor="#ff6a52" />
          <stop offset=".5" stopColor="#d9b7ff" />
          <stop offset="1" stopColor="#5aaeff" />
        </linearGradient>
      </defs>
      {[1, -1].map((m) =>
        LOOPS.map((L, i) => {
          const n = Math.max(2, Math.round(L.length * p)),
            pts = L.slice(0, n).filter((_, j) => j % 5 === 0 || j === n - 1);
          return (
            <g key={m + '_' + i}>
              <path d={'M' + pts.map(([X, Y]) => `${(X * k).toFixed(1)},${(Y * k * m).toFixed(1)}`).join('L')} stroke={`url(#lp${id})`} strokeWidth={s} opacity=".85" />
              {[0, 0.5].map((f) => {
                const j = Math.floor(((t * 0.16 + f + i * 0.13) % 1) * (n - 3)),
                  A = L[j],
                  B = L[Math.min(L.length - 1, j + 2)];
                if (!A || !B) return null;
                return <path key={f} d="M-9 -9L6 0L-9 9" stroke="#fff" strokeWidth={s * 0.9} transform={`translate(${A[0] * k} ${A[1] * k * m}) rotate(${(Math.atan2((B[1] - A[1]) * m, B[0] - A[0]) * 180) / Math.PI})`} />;
              })}
            </g>
          );
        }),
      )}
    </g>
  );
};

/* ---- the needle, and the compass it lives in (seen from above) ---- */
export const Needle: React.FC<{t: number; x?: number; y?: number; l: number; a?: number; w?: number; mood?: Mood; lx?: number; ly?: number; face?: boolean; sx?: number; sy?: number}> = ({t, x = 0, y = 0, l, a = 0, w = l * 0.2, mood = 'calm', lx = 0, ly = 0, face = true, sx = 1, sy = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${sx} ${sy}) rotate(${a})`} strokeLinejoin="round">
    <path d={`M0 ${-l}L${w / 2} 0H${-w / 2}Z`} fill={RED} />
    <path d={`M0 ${-l}L${w / 2} 0H0Z`} fill="#a8261c" />
    <path d={`M0 ${l}L${w / 2} 0H${-w / 2}Z`} fill={BLUE} />
    <path d={`M0 ${l}L${w / 2} 0H0Z`} fill="#1b559f" />
    <path d={`M0 ${-l}L${w / 2} 0L0 ${l}L${-w / 2} 0Z`} fill="none" stroke={INKY} strokeWidth={Math.max(1.5, l * 0.02)} />
    <g transform={`rotate(${-a})`}>
      <circle r={w * 0.52} fill="url(#brassR)" stroke={INKY} strokeWidth={Math.max(1.5, l * 0.02)} />
      {face && <PFace t={t} r={w * 0.52} mood={mood} c="#e0ab42" lx={lx} ly={ly} seed={2} />}
    </g>
  </g>
);
export const Dial: React.FC<{r: number; o?: number}> = ({r, o = 1}) => (
  <g opacity={o}>
    <circle r={r} fill="url(#dial)" stroke={INKY} strokeWidth={r * 0.015} />
    <circle r={r * 0.93} fill="none" stroke="#7a5320" strokeWidth={r * 0.01} />
    {[...Array(72)].map((_, i) => (
      <rect key={i} x={-r * 0.006} y={-r * 0.93} width={r * 0.012} height={r * (i % 6 ? 0.05 : 0.1)} fill="#4a3014" transform={`rotate(${i * 5})`} />
    ))}
    {[45, 135, 225, 315].map((g) => (
      <path key={g} d={`M0 ${-r * 0.46}L${r * 0.07} ${-r * 0.07}H${-r * 0.07}Z`} fill="#c9a566" stroke="#7a5320" strokeWidth={r * 0.008} transform={`rotate(${g})`} />
    ))}
    {[0, 90, 180, 270].map((g) => (
      <g key={g} transform={`rotate(${g})`}>
        <path d={`M0 ${-r * 0.55}L${r * 0.09} ${-r * 0.09}H0Z`} fill="#8d6a35" />
        <path d={`M0 ${-r * 0.55}L${-r * 0.09} ${-r * 0.09}H0Z`} fill="#e4c98d" />
      </g>
    ))}
    {['N', 'E', 'S', 'W'].map((q, i) => (
      <Txt key={q} x={Math.sin((i * Math.PI) / 2) * r * 0.71} y={-Math.cos((i * Math.PI) / 2) * r * 0.71 + r * 0.065} s={r * 0.19} c="#3a2410">
        {q}
      </Txt>
    ))}
  </g>
);
export const Compass: React.FC<{t: number; x: number; y: number; r: number; a: number; dial?: number; mood?: Mood; lx?: number; ly?: number; glow?: number; face?: boolean; needle?: boolean; glass?: number; dialo?: number; ring?: boolean}> = ({
  t, x, y, r, a, dial = 0, mood = 'calm', lx, ly, glow = 0, face = true, needle = true, glass = 1, dialo = 1, ring = true,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={r * 0.06} cy={r * 0.14} rx={r * 1.16} ry={r * 1.12} fill="#02060c" opacity=".45" />
    {ring && (
      <g transform={`translate(0 ${-r * 1.2})`}>
        <circle r={r * 0.15} fill="none" stroke={INKY} strokeWidth={r * 0.1} />
        <circle r={r * 0.15} fill="none" stroke="#dca032" strokeWidth={r * 0.055} />
      </g>
    )}
    <circle r={r * 1.12} fill="url(#brassR)" stroke={INKY} strokeWidth={r * 0.03} />
    <circle r={r * 1.0} fill="#5a390d" stroke={INKY} strokeWidth={r * 0.015} />
    {[...Array(12)].map((_, i) => (
      <circle key={i} cx={Math.cos((i * Math.PI) / 6 + 0.26) * r * 1.06} cy={Math.sin((i * Math.PI) / 6 + 0.26) * r * 1.06} r={r * 0.018} fill="#7a4d10" />
    ))}
    <g transform={`rotate(${dial})`}>
      <Dial r={r * 0.96} o={dialo} />
    </g>
    {glow > 0 && <Glow x={0} y={0} r={r * 1.1} c="#ffd76a" o={glow * (0.8 + 0.15 * sn(t, 1.1))} />}
    {needle && (
      <g>
        <g transform={`translate(${r * 0.025} ${r * 0.05})`} opacity=".28">
          <path d={`M0 ${-r * 0.56}L${r * 0.075} 0L0 ${r * 0.56}L${-r * 0.075} 0Z`} transform={`rotate(${a})`} fill="#1a0a02" />
        </g>
        <Needle t={t} l={r * 0.56} w={r * 0.25} a={a} mood={mood} lx={lx} ly={ly} face={face} />
      </g>
    )}
    <g opacity={glass}>
      <path d={`M${-r * 0.8} ${-r * 0.2}A${r * 0.84} ${r * 0.84} 0 0 1 ${r * 0.1} ${-r * 0.82}A${r * 1.1} ${r * 1.1} 0 0 0 ${-r * 0.8} ${-r * 0.2}Z`} fill="#fff" opacity=".5" />
      <path d={`M${r * 0.5} ${r * 0.66}A${r * 0.84} ${r * 0.84} 0 0 0 ${r * 0.78} ${r * 0.3}`} stroke="#fff" strokeWidth={r * 0.03} strokeLinecap="round" fill="none" opacity=".4" />
    </g>
  </g>
);

/* ---- the Earth: rough coastlines [longitude, latitude], turned into a globe ---- */
const LAND: [string, number[]][] = [
  ['#79b85c', [-9, 43, -9, 37, -5, 36, 0, 39, 3, 42, 8, 44, 12, 42, 16, 38, 18, 40, 13, 45, 19, 42, 22, 37, 24, 40, 27, 41, 33, 42, 41, 41, 36, 37, 27, 37, 30, 36, 36, 36, 35, 32, 34, 28, 39, 21, 43, 13, 52, 17, 59, 22, 56, 25, 51, 25, 48, 30, 52, 27, 57, 26, 62, 25, 67, 25, 70, 23, 69, 21, 71, 21, 73, 20, 73, 16, 75, 12, 77, 8, 80, 11, 80, 15, 83, 18, 87, 21, 91, 22, 94, 18, 95, 16, 98, 16, 99, 10, 101, 6, 104, 1, 103, 5, 100, 10, 101, 13, 105, 9, 109, 12, 108, 17, 106, 20, 110, 21, 116, 23, 121, 28, 121, 32, 119, 36, 122, 37, 121, 40, 126, 38, 126, 34, 129, 36, 129, 41, 135, 44, 141, 52, 137, 54, 143, 59, 155, 59, 156, 52, 162, 56, 164, 61, 178, 63, 180, 68, 170, 70, 150, 71, 130, 71, 110, 75, 95, 76, 80, 72, 68, 68, 55, 68, 44, 67, 40, 65, 33, 67, 41, 67, 30, 70, 20, 69, 12, 64, 6, 61, 6, 58, 11, 59, 13, 56, 17, 59, 18, 62, 24, 65, 22, 60, 28, 60, 21, 56, 18, 54.5, 12, 54, 8, 55, 8, 53.5, 3, 51, -1, 49, -4, 48, -1, 45, -2, 43.5]],
  ['#8fbf5a', [-6, 35, 3, 37, 10, 37, 11, 33, 20, 31, 24, 32, 32, 31, 35, 27, 38, 18, 43, 11, 51, 12, 47, 4, 41, -2, 39, -7, 40, -15, 35, -20, 35, -24, 32, -28, 27, -33.5, 19, -34.5, 15, -27, 12, -17, 13, -9, 9, -1, 9, 4, 4, 6, -4, 5, -9, 5, -13, 8, -17, 14, -17, 21, -13, 27, -9, 31]],
  ['#79b85c', [49, -12, 50, -16, 47, -25, 44, -24, 44, -17]],
  ['#79b85c', [80, 9.5, 82, 7, 80.5, 6]],
  ['#c9a45c', [114, -22, 122, -18, 126, -14, 130, -12, 136, -12, 136, -16, 140, -17, 142, -11, 146, -19, 153, -26, 151, -34, 147, -38, 140, -38, 135, -34, 130, -31.5, 123, -34, 115, -34]],
  ['#6fae55', [109, 1, 114, 5, 118, 6, 118, 1, 115, -4, 110, -3]],
  ['#6fae55', [95, 5, 100, 2, 106, -5, 102, -4, 97, 1]],
  ['#6fae55', [106, -6, 114, -7.5, 114, -8.5, 107, -7.5]],
  ['#6fae55', [131, -1, 141, -3, 150, -10, 143, -8.5, 138, -8]],
  ['#79b85c', [130, 32, 135, 34, 140, 36, 142, 43, 145, 43, 141, 45, 139, 38, 132, 35]],
  ['#79b85c', [-5, 50, 1, 51, 0, 53, -2, 57, -5, 58, -4, 54]],
  ['#eef6fa', [-45, 60, -22, 70, -20, 80, -40, 83, -65, 80, -55, 70]],
];
const PATCH: [string, number[]][] = [
  ['#dcb869', [-14, 27, -5, 33, 10, 33, 30, 30, 34, 23, 32, 16, 10, 14, -14, 16]],
  ['#dcb869', [37, 27, 46, 29, 55, 22, 45, 15]],
  ['#c9b070', [52, 34, 62, 40, 70, 42, 62, 30]],
  ['#c9b070', [95, 43, 110, 44, 105, 39, 92, 38]],
  ['#f4f9fc', [74, 35, 82, 30.5, 90, 28.5, 97, 29.5, 94, 33, 82, 36]],
  ['#a9cf9c', [60, 60, 100, 62, 140, 62, 130, 68, 100, 71, 70, 66]],
];
const onGlobe = (lon: number, lat: number, lon0: number, lat0: number): [number, number, boolean] => {
  const R = Math.PI / 180,
    l = (lon - lon0) * R,
    p = lat * R,
    q = lat0 * R,
    x = Math.cos(p) * Math.sin(l),
    y = Math.cos(q) * Math.sin(p) - Math.sin(q) * Math.cos(p) * Math.cos(l),
    z = Math.sin(q) * Math.sin(p) + Math.cos(q) * Math.cos(p) * Math.cos(l);
  if (z >= 0) return [x, -y, true];
  const m = Math.hypot(x, y) || 1;
  return [x / m, -y / m, false];
};
const outline = (a: number[], lon0: number, lat0: number, r: number) => {
  const P: P[] = [];
  let seen = false;
  for (let i = 0; i < a.length; i += 2) {
    const [x, y, ok] = onGlobe(a[i], a[i + 1], lon0, lat0);
    seen = seen || ok;
    P.push([x * r, y * r]);
  }
  if (!seen) return null;
  // round every corner a little
  const n = P.length,
    f = (q: P, w: P) => `${(q[0] + (w[0] - q[0]) * 0.3).toFixed(1)} ${(q[1] + (w[1] - q[1]) * 0.3).toFixed(1)}`;
  return P.map((q, i) => `${i ? 'L' : 'M'}${f(q, P[(i + n - 1) % n])}Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${f(q, P[(i + 1) % n])}`).join('') + 'Z';
};
const cap = (lat: number) => [...Array(24)].flatMap((_, i) => [i * 15, lat + 3 * Math.sin(i * 2.3)]);
const NCAP = cap(80),
  SCAP = cap(-70);
/** where a town is on that globe, on the screen */
export const spot = (lon: number, lat: number, x: number, y: number, r: number, lon0: number, lat0: number): P => {
  const [a, b] = onGlobe(lon, lat, lon0, lat0);
  return [x + a * r, y + b * r];
};
export const Earth: React.FC<{t: number; x: number; y: number; r: number; lon0?: number; lat0?: number; face?: number; mood?: Mood; lx?: number; ly?: number; glow?: number; awake?: number}> = ({
  t, x, y, r, lon0 = 78, lat0 = 18, face = 1, mood = 'calm', lx = 0, ly = 0, glow = 1, awake = 1,
}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <defs>
      <clipPath id="globe">
        <circle r={r} />
      </clipPath>
      <radialGradient id="air">
        <stop offset=".78" stopColor="#7fe3ff" stopOpacity=".85" />
        <stop offset=".88" stopColor="#4bbbe8" stopOpacity=".28" />
        <stop offset="1" stopColor="#4bbbe8" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle r={r * 1.26} fill="url(#air)" opacity={glow} />
    <circle r={r} fill="url(#ocean)" />
    <g clipPath="url(#globe)">
      {LAND.map(([c, a], i) => {
        const d = outline(a, lon0, lat0, r);
        return d && <path key={i} d={d} fill={c} stroke="#2f6b3c" strokeWidth={r * 0.012} />;
      })}
      {PATCH.map(([c, a], i) => {
        const d = outline(a, lon0, lat0, r);
        return d && <path key={i} d={d} fill={c} stroke={c} strokeWidth={r * 0.02} opacity=".85" />;
      })}
      {[NCAP, SCAP].map((a, i) => {
        const d = outline(a, lon0, lat0, r);
        return d && <path key={i} d={d} fill="#f4fbff" stroke="#c3dfee" strokeWidth={r * 0.01} />;
      })}
      {[...Array(16)].map((_, i) => {
        const lon = lon0 - 80 + ((rnd(i * 3) * 160 + t * (1.6 + rnd(i))) % 160),
          lat = -52 + rnd(i * 7) * 112,
          [cx, cy, ok] = onGlobe(lon, lat, lon0, lat0),
          f = Math.sqrt(Math.max(0, 1 - cx * cx - cy * cy));
        if (!ok) return null;
        return (
          <g key={i} transform={`translate(${cx * r} ${cy * r}) scale(${(0.3 + 0.7 * f) * r} ${r})`} fill="#fff" opacity={0.62 * f}>
            <ellipse rx={0.12 + 0.06 * rnd(i)} ry={0.018} />
            <ellipse cx={0.04} cy={-0.018} rx={0.06} ry={0.02} />
            <ellipse cx={-0.05} cy={0.018} rx={0.07} ry={0.014} />
          </g>
        );
      })}
      <circle r={r} fill="url(#nightside)" />
    </g>
    <circle r={r} fill="none" stroke="#08243f" strokeWidth={r * 0.016} />
    <path d={`M${-r * 0.86} ${-r * 0.3}A${r * 0.92} ${r * 0.92} 0 0 1 ${-r * 0.2} ${-r * 0.89}`} stroke="#fff" strokeWidth={r * 0.03} strokeLinecap="round" fill="none" opacity=".4" />
    {face > 0 && (
      <g opacity={face}>
        {[-1, 1].map((d) => (
          <g key={d}>
            {mood === 'joy' && <path d={`M${d * r * 0.36 - r * 0.13} ${r * 0.06}Q${d * r * 0.36} ${-r * 0.14} ${d * r * 0.36 + r * 0.13} ${r * 0.06}`} stroke={INKY} strokeWidth={r * 0.034} fill="none" strokeLinecap="round" />}
            <ellipse cx={d * r * 0.52} cy={r * 0.27} rx={r * 0.09} ry={r * 0.05} fill="#ff8f7a" opacity=".5" />
            {mood !== 'joy' && <g>
            <ellipse cx={d * r * 0.36} cy={r * 0.02} rx={r * 0.158} ry={r * 0.198 * Math.max(0.2, awake)} fill={INKY} />
            <Eye x={d * r * 0.36} y={r * 0.02} r={r * 0.145} ry={r * 0.185} lx={lx} ly={ly} p={mood === 'shock' ? 0.4 : 0.58} skin="#3aa0c4" closed={Math.max(1 - awake, blink(t, 0.3))} lid={mood === 'smug' ? 0.3 : 0} brow={[0.35, mood === 'smug' ? d * -8 : d * 6, 0]} bc="#0d3a5c" line={INKY} />
            </g>}
          </g>
        ))}
        {mood === 'joy' ? (
          <path d={`M${-r * 0.2} ${r * 0.36}Q0 ${r * 0.44} ${r * 0.2} ${r * 0.36}Q${r * 0.16} ${r * 0.62} 0 ${r * 0.62}Q${-r * 0.16} ${r * 0.62} ${-r * 0.2} ${r * 0.36}Z`} fill="#5a1024" stroke={INKY} strokeWidth={r * 0.018} />
        ) : (
          <Arc x={0} y={r * 0.42} w={r * 0.36} b={r * 0.12} s={r * 0.034} c={INKY} />
        )}
      </g>
    )}
  </g>
);
/** the Earth's field lines. They are gold: only magnets are red and blue. They run from the far south, over the equator, to the far north */
const TILT = 9;
export const EarthLines: React.FC<{t: number; x: number; y: number; r: number; p: number; front: boolean; needles?: boolean; o?: number; big?: number}> = ({t, x, y, r, p, front, needles = false, o = 1, big = 1}) => {
  if (p <= 0) return null;
  const out: any[] = [];
  [1.45, 2.05, 3.0, 4.6].forEach((L, li) =>
    [...Array(8)].forEach((_, i) => {
      const phi = (i / 8) * Math.PI * 2 + t * 0.12 + li * 0.35,
        near = Math.sin(phi) > 0;
      if (near !== front) return;
      const cx = Math.cos(phi),
        th0 = Math.asin(Math.sqrt(1 / L)),
        pt = (u: number): P => {
          const th = mix(Math.PI - th0, th0, u),
            q = L * Math.sin(th) ** 2 * big ** (li * 0.1);
          // seen from a little above the equator, near lines sag towards us
          return [r * q * Math.sin(th) * cx, -r * (q * Math.cos(th)) + r * q * Math.sin(th) * Math.sin(phi) * 0.24];
        },
        n = 40,
        end = cl(p * 1.25 - li * 0.08),
        pts = [...Array(n + 1)].map((_, j) => pt((j / n) * end)),
        dim = 0.35 + 0.65 * Math.abs(cx);
      out.push(
        <g key={li + '_' + i} opacity={(front ? 1 : 0.55) * dim}>
          <path d={'M' + pts.map((q) => q.map((v) => v.toFixed(1)).join(',')).join('L')} stroke="#ffcf5a" strokeWidth={r * 0.05} opacity=".22" />
          <path d={'M' + pts.map((q) => q.map((v) => v.toFixed(1)).join(',')).join('L')} stroke="#ffe59a" strokeWidth={r * 0.014} />
          {[0, 0.34, 0.67].map((f, k) => {
            const u = (t * 0.13 + f + i * 0.17) % 1;
            if (u > end - 0.03 || u < 0.02) return null;
            const [ax, ay] = pt(u),
              [bx, by] = pt(u + 0.01),
              g = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
            return needles && k === 1 && Math.abs(cx) > 0.55 && li < 3 ? (
              <Needle key={k} t={t} x={ax} y={ay} l={r * 0.1} w={r * 0.05} a={g + 90} face={false} />
            ) : (
              <path key={k} d={`M${-r * 0.03} ${-r * 0.03}L${r * 0.02} 0L${-r * 0.03} ${r * 0.03}`} stroke="#fff" strokeWidth={r * 0.016} transform={`translate(${ax} ${ay}) rotate(${g})`} />
            );
          })}
        </g>,
      );
    }),
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${TILT})`} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
      {out}
    </g>
  );
};

/* ---- the sea, in rolling layers ---- */
export const waveY = (t: number, x: number, k: number, amp: number) =>
  Math.sin(x / 210 + t * 1.15 + k * 2.1) * amp + Math.sin(x / 97 - t * 1.7 + k) * amp * 0.28 + Math.sin(x / 480 + t * 0.6 + k * 4) * amp * 0.7;
export const Wave: React.FC<{t: number; y: number; k: number; amp?: number; x0?: number; x1?: number; c?: string; foam?: string; o?: number}> = ({t, y, k, amp = 40, x0 = -500, x1 = 2420, c = 'url(#waveA)', foam = '#e9d9cf', o = 1}) => {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 26) pts.push(`${x} ${(y + waveY(t, x, k, amp)).toFixed(1)}`);
  return (
    <g opacity={o}>
      <path d={`M${pts.join('L')}L${x1} ${y + 900}L${x0} ${y + 900}Z`} fill={c} />
      <path d={`M${pts.join('L')}`} fill="none" stroke={foam} strokeWidth={7} strokeLinecap="round" opacity=".75" />
      <path d={`M${pts.join('L')}`} fill="none" stroke="#7fc9bd" strokeWidth={12} opacity=".35" transform="translate(0 15)" />
      {[...Array(Math.round((x1 - x0) / 90))].map((_, i) => {
        const x = x0 + i * 90 + rnd(i + k) * 60,
          Y = y + waveY(t, x, k, amp),
          s = 40 + rnd(i * 3 + k) * 90,
          dy = 40 + rnd(i * 5 + k) * 200;
        return <path key={i} d={`M${x} ${Y + dy}q${s / 2} ${-14 + 8 * sn(t, 2, rnd(i))} ${s} 0`} stroke="#8fd0c8" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.3 * (1 - dy / 300)} />;
      })}
    </g>
  );
};
/* the ship from the side, sailing to the right. x, y = the middle of the waterline */
export const Ship: React.FC<{flip?: boolean; t: number; x: number; y: number; s?: number; a?: number; crew?: Feel; wind?: number; night?: boolean; gull?: Mood}> = ({t, x, y, s = 1, a = 0, crew = 'worry', wind = 1, night = true, gull, flip}) => {
  const b = 14 + 10 * wind + 5 * sn(t, 0.9);
  const sail = (X: number, Y: number, w: number, h: number, k: number) => (
    <g key={k}>
      <path d={`M${X} ${Y}Q${X + w * 0.5 + b} ${Y + h * 0.1} ${X + w * 0.9} ${Y + 4}Q${X + w + b * 1.4} ${Y + h * 0.55} ${X + w * 0.96} ${Y + h}Q${X + w * 0.5 + b} ${Y + h * 0.86} ${X - w * 0.08} ${Y + h}Q${X + b * 1.2} ${Y + h * 0.5} ${X} ${Y}Z`} fill="url(#sail)" stroke={INKY} strokeWidth={5} />
      <path d={`M${X + w * 0.3 + b * 0.4} ${Y + 8}Q${X + w * 0.36 + b * 1.4} ${Y + h * 0.5} ${X + w * 0.28 + b * 0.4} ${Y + h * 0.93}M${X + w * 0.62 + b * 0.4} ${Y + 8}Q${X + w * 0.68 + b * 1.4} ${Y + h * 0.5} ${X + w * 0.62 + b * 0.4} ${Y + h * 0.93}`} stroke="#8f7350" strokeWidth={3} fill="none" opacity=".6" />
      <rect x={X - 16} y={Y - 9} width={w + 24} height={11} rx={5} fill="#5b341a" stroke={INKY} strokeWidth={3} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
      {/* masts */}
      {[-110, 70].map((m, i) => (
        <rect key={m} x={m - 7} y={i ? -430 : -380} width={14} height={400} fill="url(#wood)" stroke={INKY} strokeWidth={4} />
      ))}
      <path d="M250 -96L72 -420L-112 -372L-262 -120M72 -420L-40 -90M-112 -372L60 -90" stroke="#2c1c12" strokeWidth={3} fill="none" opacity=".8" />
      <path d="M210 -92L330 -150" stroke={INKY} strokeWidth={15} strokeLinecap="round" />
      <path d="M210 -92L330 -150" stroke="#83502a" strokeWidth={8} strokeLinecap="round" />
      <path d={`M322 -148L84 -392Q${176 + b} -250 214 -106Z`} fill="url(#sail)" stroke={INKY} strokeWidth={5} />
      {sail(-190, -350, 150, 120, 1)}
      {sail(-206, -222, 184, 130, 2)}
      {sail(-16, -396, 150, 128, 3)}
      {sail(-32, -260, 190, 156, 4)}
      <path d={`M70 -430q${-30} ${-8 + 6 * sn(t, 0.5)} -54 ${4 + 5 * sn(t, 0.5, 0.2)}q26 12 54 18Z`} fill={GOLD} stroke={INKY} strokeWidth={4} />
      {/* the sailor, very small, at the wheel */}
      <g transform="translate(-216 -128)">
        <path d="M-15 40Q-18 4 0 2Q18 4 15 40Z" fill={GOLD} stroke={INKY} strokeWidth={4} />
        <path d="M8 16L34 10" stroke={GOLD} strokeWidth={9} strokeLinecap="round" />
        <circle cy={-10} r={15} fill="#cb8b5a" stroke={INKY} strokeWidth={4} />
        <path d="M-15 -8Q-18 -27 0 -27Q18 -27 14 -14Q2 -20 -6 -12Q-10 6 -20 10Q-14 0 -15 -8Z" fill="#17283a" />
        <circle cx={7} cy={-9} r={2.4} fill={INKY} />
        <path d={crew === 'worry' ? 'M4 -1q4 -4 8 0' : 'M3 -4q5 6 9 0'} stroke={INKY} strokeWidth={2.4} fill="none" />
        <circle cx={44} cy={8} r={17} fill="none" stroke="#83502a" strokeWidth={6} />
      </g>
      {/* hull */}
      <path d="M-300 -140Q-296 -84 -240 -86L200 -84Q250 -86 268 -112Q262 -10 170 44H-196Q-284 20 -300 -140Z" fill="url(#hull)" stroke={INKY} strokeWidth={6} />
      <path d="M-292 -100Q-284 -62 -232 -62H214Q244 -64 258 -80" stroke={GOLD} strokeWidth={7} fill="none" opacity=".85" />
      <path d="M-282 -60Q-270 -36 -220 -34H224M-262 -18Q-240 -6 -200 -6H206" stroke={INKY} strokeWidth={3} fill="none" opacity=".5" />
      {[-150, -60, 30, 120].map((q) => (
        <g key={q}>
          <circle cx={q} cy={-34} r={14} fill={night ? '#ffd76a' : '#24465a'} stroke={INKY} strokeWidth={5} />
          {night && <Glow x={q} y={-34} r={40} c="#ffc65a" o={0.6} />}
        </g>
      ))}
      {night && (
        <g>
          <path d="M-262 -96Q-330 -150 -312 -200Q-300 -226 -285 -206V-186" stroke={INKY} strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d="M-262 -96Q-330 -150 -312 -200Q-300 -226 -285 -206V-186" stroke="#c98f3a" strokeWidth={6} fill="none" strokeLinecap="round" />
          <Glow x={-286} y={-170} r={190} c="#ffc65a" o={0.75 + 0.1 * sn(t, 0.7)} />
          <rect x={-296} y={-186} width={22} height={34} rx={5} fill="#fff0a8" stroke={INKY} strokeWidth={4} />
        </g>
      )}
      {gull && <Gull t={t} x={70} y={-436} s={0.42} mood={gull} />}
    </g>
  );
};
/* ---- the gull who came along ---- */
export const Gull: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; fly?: number; flip?: boolean; a?: number; lx?: number; ly?: number; goggles?: boolean; wings?: number}> = ({t, x, y, s = 1, mood = 'calm', fly = 0, flip, a = 0, lx = 0.5, ly = 0, goggles, wings = 0}) => {
  const f = fly ? Math.sin(t * 11) : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" stroke={INKY} strokeWidth={5}>
      {!fly && (
        <g fill="none" stroke="#e58a1c" strokeWidth={7} strokeLinecap="round">
          <path d="M-14 -22V-2M-14 -2h14M-14 -2h-10M14 -22V-2M14 -2h14M14 -2h-10" />
        </g>
      )}
      <path d={`M-56 -52L-104 ${-46 + 4 * sn(t, 1.1)}L-60 -30Z`} fill="#3c4a56" />
      <path d="M-66 -50Q-54 -88 -8 -90Q12 -136 44 -132Q78 -128 74 -92Q70 -56 48 -34Q14 -10 -30 -20Q-60 -28 -66 -50Z" fill="#f7fafc" />
      <path d="M-46 -30Q0 -14 44 -40Q20 -16 -10 -16Q-34 -18 -46 -30Z" fill="#bccbd6" stroke="none" />
      <path d="M70 -104Q104 -102 112 -88Q98 -80 72 -84Z" fill="#f2a01e" />
      {mood === 'shock' && <path d="M72 -86Q96 -78 98 -66Q82 -68 70 -78Z" fill="#d9820f" />}
      <g transform="translate(48 -102)">
        <Eye x={0} y={0} r={mood === 'shock' ? 14 : 11} ry={mood === 'shock' ? 17 : 13} lx={lx} ly={ly} p={mood === 'shock' ? 0.36 : 0.6} skin="#f7fafc" closed={mood === 'joy' ? 1 : blink(t, 0.9)} happy={mood === 'joy'} lid={mood === 'bored' ? 0.5 : 0} w="#fff" line={INKY} />
        {mood !== 'joy' && <ellipse rx={mood === 'shock' ? 14 : 11} ry={mood === 'shock' ? 17 : 13} fill="none" strokeWidth={3.4} />}
        {goggles && <circle r={19} fill="#7fe3ff" fillOpacity=".3" stroke="#dca032" strokeWidth={7} />}
      </g>
      {goggles && <path d="M28 -104L4 -98" stroke="#5b341a" strokeWidth={7} />}
      {/* a yellow sou'wester, like hers */}
      <path d="M14 -126Q22 -160 50 -158Q78 -154 78 -122Q46 -136 2 -116Q2 -124 14 -126Z" fill={GOLD} />
      <g transform={`translate(-14 -66) rotate(${fly ? -20 + f * 38 : wings ? -60 * wings + sn(t, 0.3) * 16 : sn(t, 2.2) * 2})`}>
        <path d={fly ? 'M18 -6Q-10 -84 -110 -112Q-74 -34 -20 14Z' : 'M22 -10Q-10 -26 -60 0Q-80 14 -92 26Q-30 40 14 18Q30 6 22 -10Z'} fill="#c5d2dc" />
        <path d={fly ? 'M-70 -92L-110 -112L-86 -66Z' : 'M-62 6L-92 26L-56 28Z'} fill="#3c4a56" />
      </g>
    </g>
  );
};
/* the ship's wheel, face on to her hands. a = how far it is turned */
export const Wheel: React.FC<{x: number; y: number; r: number; a: number; sx?: number; post?: number}> = ({x, y, r, a, sx = 0.42, post = 2.6}) => (
  <g strokeLinejoin="round" stroke={INKY}>
    <path d={`M${x - r * 0.16} ${y}L${x - r * 0.3} ${y + r * post}H${x + r * 0.3}L${x + r * 0.16} ${y}Z`} fill="url(#wood)" strokeWidth={6} />
    <g transform={`translate(${x} ${y}) scale(${sx} 1) rotate(${a})`}>
      {[...Array(8)].map((_, i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          <rect x={-r * 0.045} y={-r * 1.28} width={r * 0.09} height={r * 1.28} rx={r * 0.04} fill="#a06a38" strokeWidth={4} />
          <rect x={-r * 0.07} y={-r * 1.32} width={r * 0.14} height={r * 0.28} rx={r * 0.07} fill="#c08a50" strokeWidth={4} />
        </g>
      ))}
      <circle r={r * 0.88} fill="none" strokeWidth={r * 0.2} />
      <circle r={r * 0.88} fill="none" stroke="#8a5229" strokeWidth={r * 0.14} />
      <circle r={r * 0.88} fill="none" stroke="#c99054" strokeWidth={r * 0.03} />
      <circle r={r * 0.2} fill="url(#brassR)" strokeWidth={5} />
    </g>
  </g>
);

/* ---- ways of cutting between places ---- */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string; r?: number}> = ({id, x, y, p, children, c = '#ffd23a', r = 2100}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * r} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * r} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />}
    </g>
  );
/** a thought: a wobbly cloud with a dashed edge, so it is clearly only an idea. (tx, ty) = whose head it comes from */
export const Dream: React.FC<{t: number; id: string; x: number; y: number; w: number; h: number; p: number; tx: number; ty: number; children: any}> = ({t, id, x, y, w, h, p, tx, ty, children}) => {
  if (p <= 0) return null;
  const n = 11,
    pts = [...Array(n)].map((_, i) => {
      const g = (i / n) * Math.PI * 2;
      return [Math.cos(g) * w * 0.5, Math.sin(g) * h * 0.5] as P;
    }),
    d = pts.reduce((s, q, i) => {
      const z = pts[(i + 1) % n];
      return s + `A${w * 0.17 + sn(t, 3, i * 0.2) * 4} ${h * 0.21} 0 0 1 ${z[0].toFixed(1)} ${z[1].toFixed(1)}`;
    }, `M${pts[0][0]} ${pts[0][1]}`);
  return (
    <g>
      {[0.3, 0.55, 0.78].map((q, i) => (
        <circle key={i} cx={mix(tx, x, q * 0.62)} cy={mix(ty, y, q * 0.62) + sn(t, 1.8, i * 0.3) * 5} r={(11 + i * 9) * cl(p)} fill="#fffaf0" stroke={INKY} strokeWidth={5} />
      ))}
      <g transform={`translate(${x} ${y + sn(t, 3.2) * 6}) scale(${p})`}>
        <path d={d} fill="#fffaf0" stroke={INKY} strokeWidth={9} strokeLinejoin="round" />
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
        <g clipPath={`url(#${id})`}>{children}</g>
        <path d={d} fill="none" stroke={INKY} strokeWidth={9} strokeLinejoin="round" strokeDasharray="34 20" />
      </g>
    </g>
  );
};

/* ---- the harbour cat, who has seen a fish in a bowl ---- */
export const Cat: React.FC<{t: number; x: number; y: number; s?: number; paw?: P; lick?: number; lx?: number; ly?: number; flip?: boolean; mood?: 'keen' | 'cross'}> = ({t, x, y, s = 1, paw, lick = 0, lx = 0, ly = 0, flip, mood = 'keen'}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke="#2a1a18" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M-64 -20Q${-150 + 20 * sn(t, 1.6)} -30 ${-140 + 26 * sn(t, 1.6)} ${-120 + 10 * sn(t, 1.1)}`} stroke="#2a1a18" strokeWidth={34} fill="none" />
    <path d={`M-64 -20Q${-150 + 20 * sn(t, 1.6)} -30 ${-140 + 26 * sn(t, 1.6)} ${-120 + 10 * sn(t, 1.1)}`} stroke="#7d6a78" strokeWidth={22} fill="none" />
    <path d="M-78 0Q-92 -120 -30 -160Q20 -176 56 -120Q74 -60 62 0Z" fill="#7d6a78" />
    <path d="M-2 0Q-14 -96 28 -128Q58 -80 50 0Z" fill="#f3e6da" stroke="none" />
    <path d="M-62 -92l30 8M-72 -60l32 4M-76 -28l32 0" stroke="#594857" strokeWidth={9} />
    <g transform={`translate(26 -178) rotate(${sn(t, 2.3) * 4})`}>
      <path d="M-70 -28L-66 -96L-22 -64H26L66 -98L74 -28Q74 46 0 46Q-72 46 -70 -28Z" fill="#7d6a78" />
      <path d="M-56 -50L-55 -78L-36 -62ZM60 -50L56 -80L38 -62Z" fill="#e8a59a" stroke="none" />
      <path d="M-8 -64v24M8 -64v20M-22 -60v14" stroke="#594857" strokeWidth={8} />
      <path d="M-36 14Q0 -10 38 14Q36 42 0 42Q-36 42 -36 14Z" fill="#f3e6da" stroke="none" />
      {[-30, 32].map((d) => (
        <g key={d}>
          <ellipse cx={d} cy={-14} rx={21} ry={mood === 'cross' ? 13 : 23} fill="#d8f58a" strokeWidth={5} />
          <ellipse cx={d + lx * 8} cy={-14 + ly * 8} rx={mood === 'cross' ? 4 : 11} ry={mood === 'cross' ? 11 : 16} fill="#1a1420" stroke="none" />
          <circle cx={d + lx * 8 + 4} cy={-20 + ly * 8} r={4} fill="#fff" stroke="none" />
        </g>
      ))}
      <path d="M-7 12H9L1 21Z" fill="#e0726a" strokeWidth={4} />
      <path d="M1 21Q-6 33 -17 28M1 21Q8 33 19 28" strokeWidth={5} fill="none" />
      {lick > 0 && <path d={`M4 30q${10 * lick} ${26 * lick} ${22 * lick} ${2 * lick}Z`} fill="#ff7d8a" strokeWidth={4} />}
      <path d="M-44 14l-44 -6M-44 24l-42 8M48 14l44 -6M48 24l42 8" strokeWidth={3.4} />
    </g>
    {paw ? (
      <g>
        <path d={`M44 -84Q${(44 + paw[0]) / 2} ${-110} ${paw[0]} ${paw[1]}`} strokeWidth={42} fill="none" />
        <path d={`M44 -84Q${(44 + paw[0]) / 2} ${-110} ${paw[0]} ${paw[1]}`} stroke="#7d6a78" strokeWidth={30} fill="none" />
        <circle cx={paw[0]} cy={paw[1]} r={22} fill="#f3e6da" />
      </g>
    ) : (
      <ellipse cx={34} cy={-6} rx={28} ry={15} fill="#f3e6da" />
    )}
    <ellipse cx={-14} cy={-5} rx={28} ry={14} fill="#f3e6da" />
  </g>
);
/* ---- the matsya-yantra: an iron fish that is a magnet. Seen from above; its head is the red, north end ---- */
export const FishNeedle: React.FC<{t: number; l: number; mood?: Mood}> = ({t, l, mood = 'smug'}) => (
  <g strokeLinejoin="round" stroke={INKY} strokeWidth={l * 0.03}>
    <defs>
      <linearGradient id="fishy" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#ff8a72" />
        <stop offset=".44" stopColor={RED} />
        <stop offset=".56" stopColor={BLUE} />
        <stop offset="1" stopColor="#1b559f" />
      </linearGradient>
    </defs>
    <path d={`M0 ${l * 0.62}Q${-l * 0.12 + sn(t, 0.8) * l * 0.05} ${l * 0.86} ${-l * 0.3} ${l * 1.04}Q0 ${l * 0.9} ${l * 0.3} ${l * 1.04}Q${l * 0.12 + sn(t, 0.8) * l * 0.05} ${l * 0.86} 0 ${l * 0.62}Z`} fill="#2f7fd6" />
    <path d={`M${-l * 0.28} ${-l * 0.1}Q${-l * 0.56} ${l * 0.1} ${-l * 0.5} ${l * 0.3}Q${-l * 0.34} ${l * 0.24} ${-l * 0.24} ${l * 0.18}ZM${l * 0.28} ${-l * 0.1}Q${l * 0.56} ${l * 0.1} ${l * 0.5} ${l * 0.3}Q${l * 0.34} ${l * 0.24} ${l * 0.24} ${l * 0.18}Z`} fill="#dca032" />
    <path d={`M0 ${-l}Q${l * 0.36} ${-l * 0.62} ${l * 0.32} ${-l * 0.08}Q${l * 0.24} ${l * 0.44} 0 ${l * 0.76}Q${-l * 0.24} ${l * 0.44} ${-l * 0.32} ${-l * 0.08}Q${-l * 0.36} ${-l * 0.62} 0 ${-l}Z`} fill="url(#fishy)" />
    {[0.08, 0.24, 0.4].map((q, i) => (
      <path key={i} d={`M${-l * (0.22 - i * 0.05)} ${l * q}q${l * (0.11 - i * 0.025)} ${l * 0.09} ${l * (0.22 - i * 0.05)} 0q${l * (0.11 - i * 0.025)} ${l * 0.09} ${l * (0.22 - i * 0.05)} 0`} fill="none" stroke="#fff" strokeWidth={l * 0.022} opacity=".6" />
    ))}
    <g transform={`translate(0 ${-l * 0.42})`} stroke="none">
      <PFace t={t} r={l * 0.3} mood={mood} c="#ea5a44" seed={4} />
    </g>
  </g>
);
/** the brass bowl of water it floats in. a = which way the fish points (0 = away from us, to the north) */
export const Bowl: React.FC<{t: number; x: number; y: number; r: number; a: number; mood?: Mood; drop?: number; ripple?: number; fish?: boolean}> = ({t, x, y, r, a, mood, drop = 0, ripple = 0, fish = true}) => {
  const f = 0.5;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cy={r * 0.78} rx={r * 0.9} ry={r * 0.16} fill="#0c0a14" opacity=".45" />
      <path d={`M${-r * 1.08} 0Q${-r} ${r * 0.72} ${-r * 0.4} ${r * 0.8}H${r * 0.4}Q${r} ${r * 0.72} ${r * 1.08} 0Z`} fill="url(#brass)" stroke={INKY} strokeWidth={7} />
      <path d={`M${-r * 0.96} ${r * 0.3}Q0 ${r * 0.86} ${r * 0.96} ${r * 0.3}`} stroke="#7a4d10" strokeWidth={6} fill="none" />
      {[...Array(9)].map((_, i) => {
        const g = ((i + 0.5) / 9) * Math.PI;
        return <circle key={i} cx={-Math.cos(g) * r * 0.86} cy={Math.sin(g) * r * 0.42 + r * 0.14} r={r * 0.035} fill="#fff0b4" stroke="#7a4d10" strokeWidth={3} />;
      })}
      <ellipse rx={r * 1.1} ry={r * 1.1 * f} fill="url(#brassR)" stroke={INKY} strokeWidth={7} />
      <ellipse cy={r * 0.03} rx={r * 0.98} ry={r * 0.98 * f} fill="#14586e" stroke={INKY} strokeWidth={5} />
      <ellipse cx={-r * 0.1} cy={-r * 0.02} rx={r * 0.8} ry={r * 0.74 * f} fill="#2f93a6" opacity=".65" />
      {[0, 1, 2].map((i) => {
        const q = (t * 0.4 + i / 3) % 1;
        return <ellipse key={i} cy={r * 0.03} rx={r * (0.4 + 0.54 * q)} ry={r * (0.4 + 0.54 * q) * f} fill="none" stroke="#bdf0f2" strokeWidth={4} opacity={(0.35 + 0.65 * ripple) * (1 - q)} />;
      })}
      <g display={fish ? undefined : 'none'} transform={`translate(${r * 0.03} ${r * 0.09 * (1 + drop * 3)}) scale(1 ${f})`} opacity=".3">
        <ellipse rx={r * 0.3} ry={r * 0.56} fill="#02202c" transform={`rotate(${a})`} />
      </g>
      <g display={fish ? undefined : 'none'} transform={`translate(${sn(t, 3.1) * r * 0.015} ${sn(t, 2.1) * r * 0.012 - drop * r * 3}) scale(1 ${mix(f * 1.24, 0.95, cl(drop))}) rotate(${a})`}>
        <FishNeedle t={t} l={r * 0.6} mood={mood} />
      </g>
      <path d={`M${-r * 0.8} ${-r * 0.1}A${r * 0.9} ${r * 0.86 * f} 0 0 1 ${-r * 0.2} ${-r * 0.4}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity=".55" />
    </g>
  );
};
/* a polar bear, who follows red ends */
export const Bear: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'curious' | 'joy'; lx?: number; ly?: number; wave?: number}> = ({t, x, y, s = 1, mood = 'curious', lx = 0, ly = 0, wave = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#22384a" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={130} ry={16} fill="#1a3a58" opacity=".35" stroke="none" />
    <path d="M-104 0Q-130 -150 -50 -190H50Q130 -150 104 0Z" fill="#f2f6f8" />
    <path d="M-60 0Q-70 -96 0 -110Q70 -96 60 0Z" fill="#fff" stroke="none" />
    <path d="M-98 -110q34 26 76 22" strokeWidth={5} fill="none" opacity=".4" />
    <g transform={`translate(96 -130) rotate(${-wave * (120 + 18 * sn(t, 0.5))})`}>
      <path d="M-22 -8Q-30 74 6 86Q38 78 24 -6Z" fill="#f2f6f8" />
    </g>
    <path d="M-104 -132Q-132 -60 -100 -46Q-74 -46 -70 -120Z" fill="#f2f6f8" />
    <g transform={`translate(0 -232) rotate(${sn(t, 2.6) * 4})`}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <circle cx={d * 62} cy={-58} r={25} fill="#f2f6f8" />
          <circle cx={d * 62} cy={-56} r={12} fill="#c3a7a8" stroke="none" />
        </g>
      ))}
      <path d="M-84 -6Q-84 -82 0 -82Q84 -82 84 -6Q84 62 0 62Q-84 62 -84 -6Z" fill="#fbfdfe" />
      <ellipse cy={24} rx={40} ry={30} fill="#dfe9ee" stroke="none" />
      <path d="M-15 6H15Q13 22 0 23Q-13 22 -15 6Z" fill="#22384a" strokeWidth={3} />
      {mood === 'joy' ? <path d="M-20 32Q0 40 20 32Q15 54 0 54Q-15 54 -20 32Z" fill="#7a2030" strokeWidth={4} /> : <path d="M0 23V33M-14 36Q0 44 14 36" strokeWidth={5} fill="none" />}
      <Eye x={-36} y={-14} r={13} ry={16} lx={lx} ly={ly} p={0.72} skin="#fbfdfe" closed={mood === 'joy' ? 1 : blink(t, 0.7)} happy={mood === 'joy'} line="#22384a" />
      <Eye x={36} y={-14} r={13} ry={16} lx={lx} ly={ly} p={0.72} skin="#fbfdfe" closed={mood === 'joy' ? 1 : blink(t, 0.7)} happy={mood === 'joy'} line="#22384a" />
    </g>
    <path d="M-72 -176Q0 -140 72 -176L78 -150Q0 -112 -78 -150Z" fill={GOLD} strokeWidth={5} />
    <path d={`M44 -146L${66 + 5 * sn(t, 1.1)} -84L${32 + 5 * sn(t, 1.1)} -78L24 -136Z`} fill={GOLD} strokeWidth={5} />
    <ellipse cx={-52} cy={-4} rx={40} ry={18} fill="#f2f6f8" />
    <ellipse cx={52} cy={-4} rx={40} ry={18} fill="#f2f6f8" />
  </g>
);

/* a horseshoe magnet standing on its two ends. x, y = the ground between them */
export const Horse: React.FC<{t: number; x: number; y: number; s?: number; nm?: Mood; sm?: Mood; lx?: number; ly?: number; sx?: number; sy?: number}> = ({t, x, y, s = 1, nm = 'calm', sm = 'calm', lx = 0, ly = 0, sx = 1, sy = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy})`} strokeLinejoin="round">
    <path d="M-150 0V-190A150 150 0 0 1 0 -340L26 -366A176 176 0 0 0 -124 -190" fill="#ff8f78" stroke={INKY} strokeWidth={6} />
    <path d="M150 0L176 -26V-190A176 176 0 0 0 26 -366L0 -340A150 150 0 0 1 150 -190Z" fill="#143b78" stroke={INKY} strokeWidth={6} />
    <path d="M-60 0L-34 -26V-180L-60 -190Z" fill="#7a1712" stroke={INKY} strokeWidth={5} />
    <path d="M-150 0V-190A150 150 0 0 1 0 -340V-250A60 60 0 0 0 -60 -190V0Z" fill="url(#mN)" stroke={INKY} strokeWidth={6} />
    <path d="M150 0V-190A150 150 0 0 0 0 -340V-250A60 60 0 0 1 60 -190V0Z" fill="url(#mS)" stroke={INKY} strokeWidth={6} />
    <path d="M-132 -30V-190A132 132 0 0 1 -40 -312" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".45" />
    <g transform="translate(-86 -226) rotate(-14)">
      <PFace t={t} r={50} mood={nm} c="#e5503c" lx={lx} ly={ly} seed={1} />
    </g>
    <g transform="translate(86 -226) rotate(14)">
      <PFace t={t} r={50} mood={sm} c="#3b87dc" lx={lx} ly={ly} seed={2} />
    </g>
    {(['N', 'S'] as Pole[]).map((q, i) => (
      <text key={q} x={i ? 105 : -105} y={-44} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill="#fff" stroke={INKY} strokeWidth={6} paintOrder="stroke">
        {q}
      </text>
    ))}
  </g>
);
/* the sea chart that got away */
export const Chart: React.FC<{x: number; y: number; a?: number; s?: number; t: number}> = ({x, y, a = 0, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * (1 + 0.08 * sn(t, 0.3))})`} strokeLinejoin="round">
    <path d={`M-92 -62Q-46 ${-78 + 8 * sn(t, 0.4)} 0 -62T92 -62L88 60Q44 ${74 + 8 * sn(t, 0.4)} 0 60T-88 60Z`} fill="#f3e2b8" stroke={INKY} strokeWidth={5} />
    <path d="M-66 -34Q-40 -52 -22 -30Q-30 -8 -60 -10ZM30 6Q58 -6 66 22Q50 44 28 34Z" fill="#9cbf7a" stroke="#5a7a44" strokeWidth={3} />
    <path d="M-34 0Q0 30 34 14" stroke="#b0402c" strokeWidth={5} strokeDasharray="9 8" fill="none" />
    <path d="M44 -40l18 18M62 -40l-18 18" stroke="#b0402c" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** a soft burst of dust where something lands */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; seed?: number; d?: number}> = ({t, a, x, y, r = 120, c = '#dff1f5', seed = 0, d = 0.75}) => {
  const p = (t - a) / d;
  if (p <= 0 || p >= 1) return null;
  const e = eo(p);
  return (
    <g fill={c}>
      {[...Array(14)].map((_, i) => {
        const s = i % 2 ? 1 : -1,
          k = 0.35 + rnd(i + seed) * 0.9;
        return <ellipse key={i} cx={x + s * r * k * (0.35 + e)} cy={y - r * 0.5 * rnd(i * 3 + seed) * e} rx={r * (0.12 + 0.16 * rnd(i * 5 + seed)) * (0.6 + 0.7 * e)} ry={r * (0.09 + 0.12 * rnd(i * 7 + seed)) * (0.6 + 0.6 * e)} opacity={0.62 * (1 - p) ** 1.3} />;
      })}
    </g>
  );
};
/* a crumb of a magnet, much enlarged */
export const Crumb: React.FC<{t: number; x: number; y: number; s?: number; nm?: Mood; sm?: Mood; a?: number}> = ({t, x, y, s = 1, nm = 'joy', sm = 'joy', a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M0 -92L-70 -104L-138 -62L-160 6L-122 74L-52 92L0 84Z" fill="url(#mN)" />
    <path d="M0 -92L58 -110L126 -70L164 -8L132 66L64 98L0 84Z" fill="url(#mS)" />
    <path d="M-70 -104L-46 -58L-138 -62ZM-46 -58L0 -92V-50Z" fill="#fff" opacity=".28" />
    <path d="M58 -110L70 -62L126 -70ZM70 -62L0 -92V-50Z" fill="#fff" opacity=".28" />
    <path d="M0 -92L-70 -104L-138 -62L-160 6L-122 74L-52 92L0 84L64 98L132 66L164 -8L126 -70L58 -110ZM0 -92V84" fill="none" stroke={INKY} strokeWidth={8} />
    <g transform="translate(-76 6)">
      <PFace t={t} r={56} mood={nm} c="#e5503c" seed={1} />
    </g>
    <g transform="translate(76 6)">
      <PFace t={t} r={56} mood={sm} c="#3b87dc" seed={2} />
    </g>
  </g>
);

/** a clean board to stand things on, over the clutter of the bench. y = its back edge */
export const Board: React.FC<{x0?: number; x1?: number; y?: number; h?: number}> = ({x0 = 200, x1 = 1720, y = 968, h = 104}) => (
  <g strokeLinejoin="round">
    <path d={`M${x0 - 20} ${y + h + 34}L${x0 + 50} ${y + 14}H${x1 - 30}L${x1 + 50} ${y + h + 34}Z`} fill="#1a0a02" opacity=".45" />
    <path d={`M${x0} ${y + h}L${x0 + 60} ${y}H${x1 - 60}L${x1} ${y + h}Z`} fill="#e9cf9a" stroke={INKY} strokeWidth={5} />
    <path d={`M${x0} ${y + h}H${x1}V${y + h + 24}H${x0}Z`} fill="#a9793f" stroke={INKY} strokeWidth={5} />
    {[0.2, 0.42, 0.63, 0.84].map((q, i) => (
      <path key={i} d={`M${x0 + 60 * (1 - q) + 14} ${y + h * q}Q${(x0 + x1) / 2 + (i - 2) * 160} ${y + h * q + (i % 2 ? 9 : -7)} ${x1 - 60 * (1 - q) - 14} ${y + h * q}`} stroke="#c09a5c" strokeWidth={3} fill="none" opacity=".7" />
    ))}
  </g>
);
/** a round card on the bench showing which way is north. n = the direction of north on the table; marks = where a bar has stopped before */
export const Rose: React.FC<{x: number; y: number; r: number; el: number; n: number; lit?: number; marks?: number[]; o?: number}> = ({x, y, r, el, n, lit = 0, marks = [], o = 1}) => {
  const c = Math.cos(n),
    s = Math.sin(n),
    se = Math.sin(el);
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <ellipse cy={9} rx={r * 1.03} ry={r * 1.05 * se} fill="#1a0a02" opacity=".5" />
      <g transform={`matrix(1 0 0 ${se} 0 0)`}>
        <circle r={r} fill="#f6e7c4" stroke={INKY} strokeWidth={7} />
        <circle r={r * 0.88} fill="none" stroke="#b08a4e" strokeWidth={5} />
        {[...Array(24)].map((_, i) => (
          <rect key={i} x={-3} y={-r * 0.88} width={6} height={r * (i % 6 ? 0.07 : 0.13)} fill="#8a6a38" transform={`rotate(${(n * 180) / Math.PI + i * 15})`} />
        ))}
        {marks.map((m, i) => (
          <path key={i} d={`M${-Math.cos(m) * r * 0.84} ${-Math.sin(m) * r * 0.84}L${Math.cos(m) * r * 0.84} ${Math.sin(m) * r * 0.84}`} stroke="#6b7680" strokeWidth={15} strokeLinecap="round" strokeDasharray="2 30" opacity=".95" />
        ))}
        <path d={`M${-c * r * 0.8} ${-s * r * 0.8}L${c * r * 0.62} ${s * r * 0.62}`} stroke={mixc('#a98d5e', '#e08a10', lit)} strokeWidth={16 + 10 * lit} strokeLinecap="round" />
        <path d={`M${c * r * 0.86} ${s * r * 0.86}L${c * r * 0.56 - s * r * 0.14} ${s * r * 0.56 + c * r * 0.14}L${c * r * 0.56 + s * r * 0.14} ${s * r * 0.56 - c * r * 0.14}Z`} fill={mixc('#a98d5e', '#e08a10', lit)} stroke={INKY} strokeWidth={5} strokeLinejoin="round" />
      </g>
      {[1, -1].map((d) => (
        <g key={d} transform={`translate(${d * c * r * 1.24} ${d * s * r * 1.5 * se + (d > 0 ? -8 : 14)}) scale(${1 + 0.14 * lit})`}>
          <rect x={-62} y={-25} width={124} height={50} rx={12} fill="#fff7e2" stroke={INKY} strokeWidth={5} />
          <text y={12} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#3a2410">
            {d > 0 ? 'north' : 'south'}
          </text>
        </g>
      ))}
    </g>
  );
};
