import React, {useContext} from 'react';
import {L, LE, Pic, Txt, back, cl, kf, mix, pr, sn, wd, type Scene} from '@kit';
import {ANIMALS, Animal, Falling, Ground, Near, Petals, Puffs, Say, Stage, Thing, now, type Moves, type Track} from '@class1';
import {move} from '../../src/class1/move';
import {World} from '../../src/class1/pics';

type P = [number, number];
const H = 560, // a grown-up: the elephant is 437 high, the monkey 213
  G = 870, // where everybody stands in the forest
  R = 890, // where the mangoes lie
  W = 92, // one mango
  INK = '#5b2c17',
  EH = 450, // Elephant's heap
  MH = 1020, // Monkey's heap, and the middle of his row
  ROW = [720, 870, 1020, 1170, 1320];
const HEAP: P[] = [[-90, 0], [0, 0], [90, 0], [-46, -64], [46, -64]];
const heap = (x: number, n = 5): P[] => HEAP.slice(0, n).map(([a, b]) => [x + a, R + b]);
const row = (...i: number[]): P[] => i.map((k) => [ROW[k], R]);

// ---- numbers drawn with a twig: every stroke is a list of points, so the twig always knows where its end is
const arc = (x: number, y: number, r: number, a: number, b: number): P[] => [...Array(25)].map((_, i) => [x + r * Math.cos(((a + ((b - a) * i) / 24) * Math.PI) / 180), y + r * Math.sin(((a + ((b - a) * i) / 24) * Math.PI) / 180)]);
const DIGIT: Record<string, P[][]> = {
  '1': [[[-26, -36], [6, -66], [6, 66]]],
  '4': [[[12, -66], [-46, 22], [48, 22]], [[20, -18], [20, 66]]],
  '5': [[[38, -66], [-28, -66], [-35, -10], ...arc(0, 22, 44, -132, 140)]],
  '7': [[[-42, -66], [42, -66], [-12, 66]]],
  '9': [[...arc(0, -26, 40, -10, -370), [30, 66]]],
};
type Mark = {d: string; a: number; b: number; rub?: number};
const SX = 1.2, SY = 0.86; // the sand lies flat, so everything on it is a little squashed
const drawn = (m: Mark, t: number): {path: string; pen: P} => {
  const S = DIGIT[m.d], len = (p: P, q: P) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const all = S.reduce((s, k) => s + k.slice(1).reduce((u, q, i) => u + len(k[i], q), 0), 0);
  let left = all * (m.a < 0 ? 1 : cl((t - m.a) / (m.b - m.a))), path = '', pen = S[0][0];
  for (const k of S) {
    if (left <= 0 && path) break;
    path += `M${k[0]}`;
    pen = k[0];
    for (let i = 1; i < k.length && left > 0; i++) {
      const l = len(k[i - 1], k[i]), q = Math.min(1, left / l);
      pen = [mix(k[i - 1][0], k[i][0], q), mix(k[i - 1][1], k[i][1], q)];
      path += `L${pen}`;
      left -= l;
    }
  }
  return {path, pen};
};
/** a patch of sand with the number that is on it now */
const Sand: React.FC<{t: number; x: number; y?: number; marks: Mark[]}> = ({t, x, y = 990, marks}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-168 4Q-170 -66 -60 -76Q60 -90 142 -58Q190 -30 164 22Q130 78 10 78Q-150 80 -168 4Z" fill="#c99a5c" />
    <path d="M-158 -2Q-158 -64 -56 -72Q60 -84 134 -54Q176 -30 152 16Q122 66 10 67Q-142 68 -158 -2Z" fill="#f3d9a4" />
    <g fill="#d9b377">{[-130, -104, 96, 122, -84, 78, 110].map((a, i) => <circle key={i} cx={a} cy={[-20, 24, -40, 4, 44, 44, -14][i]} r={4} />)}</g>
    {marks.map((m, i) => {
      if (t < m.a || (m.rub !== undefined && t > m.rub + 0.55)) return null;
      const d = drawn(m, t).path, o = m.rub === undefined ? 1 : 1 - pr(t, m.rub, m.rub + 0.5);
      return (
        <g key={i} transform={`scale(${SX} ${SY})`} opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} transform="translate(3 5)" stroke="#fff3d0" strokeWidth={21} />
          <path d={d} stroke="#94561f" strokeWidth={17} />
        </g>
      );
    })}
    {marks.map((m, i) => m.rub !== undefined && t > m.rub && t < m.rub + 0.9 && [0, 1, 2, 3, 4].map((k) => <circle key={i + '-' + k} cx={(k - 2) * 52 * (1 + t - m.rub!)} cy={-10 - (t - m.rub!) * 60 - (k % 2) * 16} r={16 + 26 * (t - m.rub!)} fill="#f3dcae" opacity={0.75 * (1 - (t - m.rub!) / 0.9)} />))}
  </g>
);
type Aim = [number, number, number][];
/** where the end of a twig is: on its way between the stops, rubbing, or drawing */
const end = (t: number, aim: Aim, x = 0, y = 990, marks: Mark[] = []): P => {
  for (const m of marks) {
    if (m.a > 0 && t >= m.a && t <= m.b) return ((q) => [x + q[0] * SX, y + q[1] * SY] as P)(drawn(m, t).pen);
    if (m.rub !== undefined && t > m.rub && t < m.rub + 0.5) return [x + Math.sin((t - m.rub) * 26) * 62, y - 6];
  }
  let i = 0;
  while (i < aim.length - 1 && t >= aim[i + 1][0]) i++;
  const [a, ax, ay] = aim[i], n = aim[i + 1];
  if (!n || t < a) return [ax, ay];
  const q = pr(t, Math.max(a, n[0] - 0.42), n[0]);
  return [mix(ax, n[1], q), mix(ay, n[2], q) - Math.sin(q * Math.PI) * 54];
};
const Twig: React.FC<{a: P; b: P}> = ({a, b}) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  return (
    <g strokeLinecap="round" fill="none">
      <path d={`M${a}L${b}`} stroke={INK} strokeWidth={17} />
      <path d={`M${a}L${b}`} stroke="#b9773a" strokeWidth={9} />
      <g transform={`translate(${mx} ${my}) rotate(${(Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI})`}><path d="M0 -4Q-10 -42 -44 -40Q-44 -8 0 -4Z" fill="#6bbf55" stroke={INK} strokeWidth={4} /></g>
    </g>
  );
};
/** an animal with something in its trunk or hand: [across, up] in parts of its height */
const Holder: React.FC<Moves & {id: Track<string>; at: P; twig?: P; children?: React.ReactNode; h?: number}> = ({at, twig, children, h = H, ...p}) => {
  const {floor} = useContext(World), w = p.walk, moving = !!w && w.some((a, i) => w[i + 1] && p.t >= a[0] && p.t < w[i + 1][0] && Math.hypot(w[i + 1][1] - a[1], (w[i + 1][2] ?? 0) - (a[2] ?? 0)) > 4);
  let id = now(p.id, p.t);
  if (moving && id.startsWith('monkey')) id = 'monkey_jump';
  const A = ANIMALS[id], hh = A.tall * h, m = move({...p, y: p.y ?? floor}, hh, hh, A.gait, p.id),
    r = (m.rot * Math.PI) / 180, X = at[0] * hh * m.face * m.sx, Y = -at[1] * hh * m.sy;
  const tip: P = [m.x + X * Math.cos(r) - Y * Math.sin(r), m.y - m.lift + X * Math.sin(r) + Y * Math.cos(r)];
  return (
    <g>
      <Animal {...p} id={p.id} h={h} />
      {twig && <Twig a={tip} b={twig} />}
      {children && <g transform={`translate(${tip[0]} ${tip[1]})`}>{children}</g>}
    </g>
  );
};
const TRUNK: P = [0.6, 0.83], PAW: P = [0.1, 0.1], HAND: P = [0.58, 0.62];
const Elephant: React.FC<Moves & {twig?: P; id?: Track<string>; h?: number}> = (p) => <Holder {...p} id={p.id ?? 'elephant'} at={TRUNK} />;
/** the goat, which can have a leaf in its mouth */
const Goat: React.FC<{t: number; x: number; y: number; a?: number; s?: number; leaf?: boolean; hop?: number | number[]; wig?: number}> = ({t, x, y, a = 0, s = 1, leaf, hop, wig = 0}) => {
  const m = move({t, x, y, hop, high: 40, a}, 280, 280, 'step');
  return (
    <g>
      <Ground x={x} y={y} w={230 * s} />
      <g transform={`translate(${m.x} ${m.y - m.lift}) rotate(${m.rot}) scale(${s * m.sx} ${s * m.sy})`}>
        {leaf && <g transform={`translate(101 -157) rotate(${18 + wig})`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M-8 0L14 -3" strokeWidth={9} /><path d="M10 -3Q30 -34 74 -14Q54 22 10 -3Z" fill="#4fae4a" /><path d="M14 -3L60 -10" strokeWidth={2.5} /></g>}
        <Animal t={t} id="goat" x={0} y={0} shade={0} />
      </g>
    </g>
  );
};

// ---- mangoes that can be counted: they hop when they are touched, and a number comes up
const Num: React.FC<{t: number; x: number; y: number; n: number | string; a: number; s?: number}> = ({t, x, y, n, a, s = 1}) =>
  t < a ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.max(0.01, pr(t, a, a + 0.3, back)) * s})`}>
      <circle r={38} fill="#fff" stroke={INK} strokeWidth={5} />
      <Txt x={0} y={20} s={56} c="#e8443f">{n}</Txt>
    </g>
  );
const Mangos: React.FC<{t: number; at: P[]; count?: number[]; first?: number; w?: number; hop?: (number | undefined)[]}> = ({t, at, count = [], first = 1, w = W, hop = []}) => (
  <g>
    {at.map(([x, y], i) => <Thing key={i} t={t} id="mango" x={x} y={y} w={w} still hop={count[i] ?? hop[i]} high={34} shade={y < R - 30 && at.length > 3 && y !== at[0][1] ? 0 : 0.9} />)}
    {at.map(([x, y], i) => count[i] !== undefined && <Num key={'n' + i} t={t} x={x} y={y - w * 1.55} n={first + i} a={count[i]} />)}
  </g>
);

/** the forest: Elephant's sand left, Monkey's sand right, and far at the back somebody white who is always eating */
const Wood: React.FC<{t: number; shots: [number, number, number, number][]; his: Mark[]; hers?: Mark[]; left?: number; knocks?: number[]; up?: number; children?: React.ReactNode; top?: React.ReactNode}> = ({t, shots, his, hers = [{d: '5', a: -1, b: 0}], left = 5, knocks, up, children, top}) => (
  <Stage t={t} place="forest" h={H} floor={G} shots={shots} knocks={knocks} front={<Near t={t} kind="grass" side="right" />}>
    <Goat t={t} x={1085} y={668} s={0.3} a={up && t > up ? 0 : 7 + 7 * sn(t, 1.3)} hop={up} />
    <Sand t={t} x={EH} marks={hers} />
    <Sand t={t} x={MH} marks={his} />
    {children}
    <Mangos t={t} at={heap(EH, left)} />
    {top}
  </Stage>
);
const FIVE: Mark = {d: '5', a: -1, b: 0};

const S0: React.FC<{t: number}> = ({t}) => {
  const her = wd(0, 'Elephant'), too = wd(0, 'five', 2), no = wd(0, 'Monkey', 2), not = wd(0, 'not');
  const his: Mark[] = [{d: '5', a: wd(0, 'five'), b: wd(0, 'five') + 0.6}], hers: Mark[] = [{d: '5', a: too, b: too + 0.6}];
  return (
    <Wood t={t} his={his} hers={hers} shots={[[0, 1090, 850, 1.75], [her - 0.5, 1080, 850, 1.75], [her + 0.5, 470, 790, 1.45], [no - 0.3, 490, 790, 1.45], [no + 0.5, 770, 770, 1.25], [L(1), 860, 770, 1.35]]}
      top={<g><Mangos t={t} at={heap(MH)} hop={[, , , , 0.7]} /></g>}>
      <Holder t={t} id={[[0, 'monkey_sit'], [no, 'monkey_think']]} x={1235} y={G} at={PAW} hop={[0.55, not]} flip={[[0, false], [no, true], [not + 0.7, false]]} twig={t < no - 0.1 ? end(t, [[0, 1180, 930], [1.1, 995, 930], [2.3, 1180, 940]], MH, 990, his) : undefined} />
      <Holder t={t} id="elephant" x={250} at={TRUNK} hop={her + 0.1} high={26} twig={end(t, [[0, 640, 900], [too - 0.1, 545, 935], [too + 1.1, 655, 900]], EH, 990, hers)} />
    </Wood>
  );
};

const S1: React.FC<{t: number}> = ({t}) => {
  const more = wd(1, 'more'), go = wd(1, 'pushes'), wide = wd(1, 'wide'), r = wd(1, 'row');
  const H0 = heap(MH), q = [[go + 1.15, go + 1.95], [go + 1.0, go + 1.6], [0, 0], [go + 0.35, go + 0.85], [go + 0.1, go + 0.85]].map(([a, b]) => pr(t, a, b));
  // the two on top come down first, then the row is pulled out
  const at = H0.map(([x, y], i) => (i === 2 ? [mix(x, ROW[3], pr(t, go + 0.3, go + 0.75)), R] : i === 3 ? [mix(x, ROW[2], pr(t, go + 0.5, go + 0.9)), mix(y, R, pr(t, go + 0.5, go + 0.9))] : i === 4 ? [mix(x, ROW[4], q[4]), mix(y, R, pr(t, go, go + 0.3))] : [mix(x, ROW[i], q[i]), R]) as P);
  const k = pr(t, wide - 0.1, wide + 0.5);
  return (
    <Wood t={t} his={[FIVE]} shots={[[L(1) - 1, 1180, 760, 1.6], [go - 0.2, 1120, 760, 1.55], [wide, 980, 790, 1.2], [L(2), 1000, 800, 1.3]]} top={<Mangos t={t} at={at} hop={[, , r, , r + 0.15]} />}>
      <Elephant t={t} x={250} />
      <Animal t={t} id={[[0, 'monkey_think'], [go - 0.2, 'monkey_sit']]} walk={[[go - 0.1, 1235], [go + 0.15, 1090], [go + 0.9, 1400], [go + 1.9, 790], [r - 0.1, 1245]]} hop={[more, r]} />
      <Say t={t} at={[more - 0.1, go - 0.1]} x={1010} y={560} to={[1180, 690]} think><g transform="translate(0 46)">{HEAP.concat([[-46, -64], [0, -128]]).map(([a, b], i) => <Thing key={i} t={t} id="mango" x={a * 0.62} y={b * 0.62 + 10} w={58} still shade={0} />)}</g></Say>
      {k > 0 && <g stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none"><path d={`M${1020 - 330 * k} 770H${1020 + 330 * k}`} strokeDasharray="4 22" /><path d={`M${1050 - 330 * k} 745l-34 25l34 25M${990 + 330 * k} 745l34 25l-34 25`} /></g>}
    </Wood>
  );
};

const S2: React.FC<{t: number}> = ({t}) => {
  const see = wd(2, 'Look'), seven = wd(2, 'seven'), dr = wd(2, 'draws'), big = wd(2, 'seven', 2);
  const his: Mark[] = [{...FIVE, rub: dr - 0.6}, {d: '7', a: dr + 0.15, b: big + 0.35}];
  return (
    <Wood t={t} his={his} up={seven} shots={[[L(2) - 1, 1000, 800, 1.3], [see + 0.4, 1060, 740, 1.3], [dr - 0.5, 1060, 830, 1.5], [big + 0.4, 1040, 860, 1.7]]} top={<Mangos t={t} at={row(0, 1, 2, 3, 4)} hop={[0, 1, 2, 3, 4].map((i) => see + i * 0.13)} />}>
      <Elephant t={t} x={250} />
      <Holder t={t} id="monkey_sit" at={PAW} walk={[[dr - 1.1, 1245], [dr - 0.8, 1180]]} y={G - 6} hop={[see, seven]} twig={t > dr - 0.75 ? end(t, [[0, 1110, 950], [big + 0.9, 1130, 930]], MH, 990, his) : undefined} />
      <Say t={t} at={[seven - 0.1, dr - 0.7]} x={1060} y={560} to={[1215, 720]} text="7!" size={92} />
    </Wood>
  );
};

const ONE2FIVE = ['One', 'two', 'three', 'four', 'five'];
const S3: React.FC<{t: number}> = ({t}) => {
  const c = ONE2FIVE.map((w) => wd(3, w)), rub = wd(3, 'rubs'), dr = wd(3, 'draws');
  const his: Mark[] = [{d: '7', a: -1, b: 0, rub}, {d: '5', a: dr, b: dr + 0.85}];
  const aim: Aim = [[0, 640, 850], ...c.map((a, i) => [a, ROW[i] - 6, R - 76] as [number, number, number]), [rub, MH, 980], [dr, MH + 44, 930], [LE(3) + 0.6, MH + 190, 900]];
  return (
    <Wood t={t} his={his} shots={[[L(3) - 1, 760, 740, 1.3], [c[0], 900, 760, 1.3], [c[4], 1080, 770, 1.3], [rub, 1020, 850, 1.6], [LE(3), 1010, 860, 1.7]]} top={<Mangos t={t} at={row(0, 1, 2, 3, 4)} count={c} />}>
      <Animal t={t} id={[[0, 'monkey_sit'], [rub, 'monkey_think']]} x={1440} hop={[c[1], c[3], rub + 0.1]} flip />
      <Elephant t={t} walk={[[L(3) - 0.2, 250], [c[0], 455], [c[4], 830], [rub + 0.1, 850]]} twig={end(t, aim, MH, 990, his)} />
    </Wood>
  );
};

/** a fish that watches: its eye follows the mango */
const Fish: React.FC<{t: number; x: number; y: number; a: number; look: P}> = ({t, x, y, a, look}) => {
  const k = pr(t, a, a + 0.5, back), d = Math.atan2(look[1] - y, look[0] - x);
  return k <= 0 ? null : (
    <g transform={`translate(${x} ${y + 70 - 70 * k + sn(t, 1.7) * 4})`}>
      <clipPath id="fishy"><rect x={-90} y={-140} width={180} height={148} /></clipPath>
      <g clipPath="url(#fishy)" stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <path d="M-52 60Q-62 -66 0 -78Q62 -66 52 60Z" fill="#ff9a4d" /><path d="M-18 -74Q0 -112 20 -74" fill="#ffc23d" />
        {[-22, 22].map((e) => <g key={e}><circle cx={e} cy={-36} r={17} fill="#fff" /><circle cx={e + Math.cos(d) * 8} cy={-36 + Math.sin(d) * 8} r={7} fill={INK} stroke="none" /></g>)}
        <circle cy={-6} r={7} fill="#a2433a" stroke="none" />
      </g>
      <ellipse cy={8} rx={82} ry={11} fill="none" stroke="#fff" strokeWidth={5} opacity={0.8} />
    </g>
  );
};
const JET: P = [1400, 706], TOP: P = [1400, 700];

const S4: React.FC<{t: number}> = ({t}) => {
  const one = wd(4, 'One'), past = wd(4, 'past'), two = wd(4, 'One', 2), hill = wd(4, 'hill'), nine = wd(4, 'Nine');
  if (t >= one - 0.25 && t < two - 0.15) {
    const d = past + 0.75, arcs: [number, number, number][] = [[one - 0.3, 260, 690], [past - 0.35, 560, 690], [past - 0.05, 790, 520], [past + 0.25, 1010, 450], [past + 0.5, 1200, 520], [d, 1350, 690]];
    const fx = cl((t - past + 0.35) / 1.1);
    return (
      <Stage t={t} place="pond" h={H} shots={[[one - 0.3, 620, 560, 1.5], [past - 0.2, 760, 560, 1.4], [d, 1240, 620, 1.5], [two, 1270, 640, 1.6]]} knocks={[d]}>
        <Fish t={t} x={1090} y={830} a={past} look={[mix(560, 1400, fx), 560]} />
        {t < d + 0.05 ? (
          <Holder t={t} id="monkey_jump" walk={arcs} at={HAND} shade={0}><Thing t={t} id="mango" x={0} y={34} w={W} shade={0} still /></Holder>
        ) : (
          <g><Animal t={t} id="monkey_sit" x={1290} y={704} hop={d + 0.1} high={30} /><Thing t={t} id="mango" x={JET[0]} y={JET[1]} w={W} still hop={d - 0.5} high={2} /></g>
        )}
      </Stage>
    );
  }
  if (t >= two - 0.15 && t < nine - 0.3)
    return (
      <Stage t={t} place="hills" h={H} floor={TOP[1]} shots={[[two - 0.2, 980, 760, 1.5], [hill, 1330, 620, 1.7], [nine, 1350, 610, 1.75]]}>
        {t < hill + 0.1 ? (
          <Holder t={t} id="monkey_jump" walk={[[two - 0.3, 760, 900], [two + 0.35, 1010, 800], [hill + 0.1, 1320, 702]]} at={HAND}><Thing t={t} id="mango" x={0} y={34} w={W} shade={0} still /></Holder>
        ) : (
          <g><Animal t={t} id="monkey_sit" x={1290} y={702} hop={hill + 0.15} high={60} /><Thing t={t} id="mango" x={TOP[0]} y={TOP[1]} w={W} still /></g>
        )}
      </Stage>
    );
  const his: Mark[] = [{...FIVE, rub: nine - 0.25}, {d: '9', a: nine + 0.25, b: nine + 1.05}];
  const late = t > two;
  return (
    <Wood t={t} his={his} shots={late ? [[nine - 0.4, 1040, 840, 1.55], [L(5), 1040, 830, 1.45]] : [[L(4) - 1, 1080, 760, 1.4], [one, 1200, 740, 1.5]]} top={<Mangos t={t} at={late ? row(1, 2, 3) : row(0, 1, 2, 3)} />}>
      <Elephant t={t} x={250} />
      {late ? (
        <Holder t={t} id="monkey_sit" at={PAW} x={1180} y={G - 6} hop={nine + 1.1} twig={end(t, [[0, 1100, 950], [nine + 1.4, 1130, 930]], MH, 990, his)} />
      ) : (
        <Holder t={t} id="monkey_jump" walk={[[L(4) - 0.5, 1310], [L(4) + 0.55, 1310], [one - 0.1, 1640]]} hop={L(4)} at={HAND}><Thing t={t} id="mango" x={0} y={34} w={W} shade={0} still /></Holder>
      )}
    </Wood>
  );
};

// ---- the whole long row on one page: forest, pond and hill side by side. Mangoes are the same size everywhere
const PAGE: P[] = [[130, 905], [335, 905], [540, 905], [980, 918], [1625, 918]];
const Page: React.FC<{t: number; a: number; b: number; his: Mark[]; sit?: Moves; children?: React.ReactNode; count?: number[]}> = ({t, a, b, his, sit, children, count}) => {
  const p = pr(t, a, a + 0.5), q = pr(t, b, b + 0.5), z = 1 + 0.02 * pr(t, a, a + 6), pan = 406 * (1 - p);
  return (
    <World.Provider value={{h: H, floor: G}}>
      <g transform={`translate(960 600) scale(${z}) translate(-960 -600)`}>
        <rect x={-60} y={-60} width={2040} height={1200} fill="#fff" />
        <g>
          <g transform={`translate(${pan - 790} -130) scale(1.2)`}><Pic id="forest" x={-60} y={-20} w={2040} /></g>
          <Falling t={t} n={9} />
          <Sand t={t} x={335 + pan} y={1000} marks={his} />
        </g>
        <g transform={`translate(${(1 - p) * 1320} 0)`}>
          <rect x={634} y={-60} width={20} height={1200} fill="#fff" />
          <clipPath id="pg2"><rect x={646} y={-60} width={1020} height={1200} /></clipPath>
          <g clipPath="url(#pg2)">
            <g transform={`translate(${980 - JET[0] * 1.32} ${912 - JET[1] * 1.32}) scale(1.32)`}><Pic id="pond" x={0} y={0} w={1920} /></g>
            <Fish t={t} x={790} y={1040} a={a + 0.3} look={PAGE[3]} />
          </g>
        </g>
        <g transform={`translate(${(1 - q) * 700} 0)`}>
          <rect x={1274} y={-60} width={20} height={1200} fill="#fff" />
          <clipPath id="pg3"><rect x={1286} y={-60} width={700} height={1200} /></clipPath>
          <g clipPath="url(#pg3)"><g transform={`translate(${1625 - TOP[0] * 1.32} ${912 - TOP[1] * 1.32}) scale(1.32)`}><Pic id="hills" x={0} y={0} w={1920} /></g></g>
        </g>
        {children}
        {PAGE.map(([x, y], i) => (i === 3 ? p : i === 4 ? q : 1) > 0.98 || i < 3 ? <g key={i}><Thing t={t} id="mango" x={x + (i < 3 ? pan : 0)} y={y} w={120} still hop={count ? undefined : i < 3 ? a + 0.2 + i * 0.12 : i === 3 ? a + 0.55 : b + 0.55} high={40} />{count && <Num t={t} x={x} y={y - 180} n={i + 1} a={count[i]} s={1.25} />}</g> : null)}
      </g>
    </World.Provider>
  );
};

const S5: React.FC<{t: number}> = ({t}) => {
  const looks = wd(5, 'looks'), lot = wd(5, 'lot'), nine = wd(5, 'nine');
  return (
    <Page t={t} a={looks} b={looks + 0.2} his={[{d: '9', a: -1, b: 0}]}>
      {t > looks + 0.7 && <Animal t={t} id="monkey_sit" x={1805} y={920} h={700} hop={[lot, nine + 1.2]} high={60} />}
      <g transform={`translate(960 ${270 + sn(t, 2.2) * 8}) rotate(${sn(t, 1.7) * 3}) scale(${Math.max(0.001, pr(t, nine, nine + 0.4, back))})`}>
        <circle r={150} fill="#ffd23a" stroke={INK} strokeWidth={9} />
        <Txt x={0} y={62} s={176} c={INK}>9?</Txt>
      </g>
    </Page>
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const one = wd(6, 'One'), two = wd(6, 'two'), three = wd(6, 'three'), four = wd(6, 'four'), phew = wd(6, 'phew') - 0.2, five = wd(6, 'five') + 0.38, still = wd(6, 'Still'), they = wd(6, 'They');
  const c1 = four - 0.16, c2 = phew - 0.05;
  if (t < c1) {
    const w: Moves['walk'] = [[L(6) - 0.4, 120], [one, 600], [three, 830]];
    return (
      <Wood t={t} his={[{d: '9', a: -1, b: 0}]} shots={[[L(6) - 1, 620, 720, 1.2], [one - 0.2, 960, 750, 1.35], [c1, 1080, 760, 1.4]]} top={<Mangos t={t} at={row(1, 2, 3)} count={[one, two, three]} />}>
        <Elephant t={t} walk={w} twig={end(t, [[0, 640, 850], [one - 0.5, 760, 800], [one, ROW[1], R - 76], [two, ROW[2], R - 76], [three, ROW[3], R - 76]])} />
      </Wood>
    );
  }
  if (t < c2) // she walks straight through the water
    return (
      <Stage t={t} place="pond" h={H} shots={[[c1 - 0.1, 1120, 640, 1.45], [c2, 1230, 640, 1.5]]}>
        <clipPath id="wade"><rect x={0} y={0} width={1920} height={812} /></clipPath>
        <g clipPath="url(#wade)"><Elephant t={t} walk={[[c1 - 0.5, 900], [c2 + 0.3, 1130]]} y={930} shade={0} twig={end(t, [[0, 1330, 560], [four + 0.05, JET[0] - 10, JET[1] - 78]])} /></g>
        {[0, 1].map((i) => <ellipse key={i} cx={kf(t, [[c1 - 0.5, 900], [c2 + 0.3, 1130]])} cy={812} rx={240 + 50 * i + 14 * sn(t, 0.8, i * 0.4)} ry={15 + 7 * i} fill="none" stroke="#fff" strokeWidth={6} opacity={0.8 - 0.35 * i} />)}
        <Mangos t={t} at={[JET]} count={[four + 0.05]} first={4} />
      </Stage>
    );
  if (t < they - 0.12)
    return (
      <Stage t={t} place="hills" h={H} floor={712} shots={[[c2 - 0.1, 1180, 620, 1.5], [five, 1230, 600, 1.6], [they, 1250, 600, 1.7]]} knocks={[five - 0.35]}>
        <Animal t={t} id={[[0, 'monkey_sit'], [still, 'monkey_think']]} x={1545} y={715} flip hop={still} high={40} />
        {t < five - 0.35 ? <Elephant t={t} walk={[[c2 - 0.3, 1000], [five - 0.35, 1130]]} twig={end(t, [[0, 1330, 520], [five, TOP[0] - 10, TOP[1] - 78]])} /> : <Holder t={t} id="elephant_sad" x={1130} at={[0.47, 0.38]} twig={end(t, [[0, 1340, 560], [five, TOP[0] - 20, TOP[1] - 72]])} />}
        <Puffs t={t} at={[phew, still - 0.2]} x={980} y={430} text="!" />
        <Mangos t={t} at={[TOP]} count={[five]} first={5} />
        <Say t={t} at={[still, they - 0.1]} x={1455} y={400} to={[1225, 560]} text="Still 5." size={66} />
      </Stage>
    );
  const his: Mark[] = [{d: '9', a: -1, b: 0, rub: they}, {d: '5', a: they + 0.5, b: they + 1.2}];
  return (
    <Page t={t} a={-9} b={-9} his={his} count={[-9, -9, -9, -9, -9]}>
      <g fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeDasharray="3 27">
        {[3, 4].map((i) => { const k = pr(t, they + 0.1, they + 0.8), [x, y] = PAGE[i]; return <path key={i} d={[...Array(41)].map((_, j) => { const q = (j / 40) * k; return `${j ? 'L' : 'M'}${mix(335, x, q)} ${mix(700, y - 260, q) - Math.sin(q * Math.PI) * (i === 3 ? 260 : 420)}`; }).join('')} />; })}
      </g>
    </Page>
  );
};

// ---- the goat's meadow, at the other end of the world
const GX = 430, GY = 900, MX = 640;
const Meadow: React.FC<{t: number; shots: [number, number, number, number][]; marks?: Mark[]; knocks?: number[]; children?: React.ReactNode}> = ({t, shots, marks = [], knocks, children}) => (
  <Stage t={t} place="hills" h={H} floor={GY} shots={shots} knocks={knocks}>
    <Sand t={t} x={MX + 110} y={990} marks={marks} />
    {children}
  </Stage>
);

const S7: React.FC<{t: number}> = ({t}) => {
  const puts = wd(7, 'puts'), away = wd(7, 'away'), next = wd(7, 'next'), goat = wd(7, 'goat'), even = wd(7, 'wider');
  if (t < puts - 0.15)
    return (
      <Stage t={t} place="hills" h={H} floor={TOP[1]} shots={[[L(7) - 1, 1300, 600, 1.7], [even, 1320, 590, 1.6], [puts, 1180, 620, 1.35]]}>
        <Elephant t={t} x={1000} y={712} />
        {t < even + 0.6 && <Thing t={t} id="mango" x={TOP[0]} y={TOP[1]} w={W} still />}
        {t < even + 0.6 ? <Animal t={t} id={[[0, 'monkey_think'], [L(7), 'monkey_sit']]} x={1290} y={702} hop={[L(7), even]} high={70} /> : (
          <Holder t={t} id="monkey_jump" walk={[[even + 0.6, 1290, 702], [puts + 0.1, 640, 930]]} at={HAND}><Thing t={t} id="mango" x={0} y={34} w={W} shade={0} still /></Holder>
        )}
      </Stage>
    );
  return (
    <Meadow t={t} shots={[[puts - 0.2, 980, 700, 1.25], [away, 800, 740, 1.35], [next, 620, 760, 1.5], [goat, 560, 770, 1.65], [L(8), 550, 770, 1.7]]}>
      <Animal t={t} id="elephant" x={1352} y={690} s={0.22} flip />
      <Goat t={t} x={GX} y={GY} a={2 * sn(t, 1.9)} hop={goat} />
      {t < next - 0.05 ? (
        <Holder t={t} id="monkey_jump" walk={[[puts - 0.2, 1480], [next - 0.05, MX + 130]]} at={HAND}><Thing t={t} id="mango" x={0} y={34} w={W} shade={0} still /></Holder>
      ) : (
        <g><Thing t={t} id="mango" x={MX} y={GY + 6} w={W} still hop={next - 0.5} high={2} /><Animal t={t} id="monkey_sit" x={MX + 190} hop={next + 0.1} high={30} /></g>
      )}
    </Meadow>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const thank = wd(8, 'thank'), you = wd(8, 'you'), very = wd(8, 'very'), last = wd(8, 'goat', 2);
  const bow = 17 * pr(t, thank - 0.3, thank + 0.05) * (1 - pr(t, you + 0.1, you + 0.5)) + 9 * pr(t, very, very + 0.3) * (1 - pr(t, last - 0.1, last + 0.3)),
    k = pr(t, thank, thank + 0.4), gone = t > thank + 0.4, chew = gone && t < last ? 2.2 * Math.sin(t * 17) : 0;
  return (
    <Meadow t={t} shots={[[L(8) - 1, 550, 770, 1.7], [you, 540, 760, 1.85], [last, 520, 760, 1.95], [L(9), 560, 760, 1.7]]}>
      <Animal t={t} id="elephant" x={1352} y={690} s={0.22} flip />
      <Animal t={t} id="monkey_sit" walk={[[L(8) - 0.1, MX + 190], [you, 1150]]} />
      <Goat t={t} x={GX} y={GY} a={bow + chew} leaf={gone} wig={chew * 6} />
      {!gone && <g transform={`translate(${mix(MX, 583, k)} ${mix(GY + 6, 776, k)}) scale(${1 - 0.72 * pr(t, thank + 0.22, thank + 0.4)})`}><Thing t={t} id="mango" x={0} y={0} w={W} still shade={k ? 0 : 1} /></g>}
      <Puffs t={t} at={[you + 0.3, last]} x={600} y={640} text="heart" size={34} />
    </Meadow>
  );
};

const S9: React.FC<{t: number}> = ({t}) => {
  const [one, two, three, four] = ONE2FIVE.slice(0, 4).map((w) => wd(9, w)), goat = wd(9, 'goat') + 0.08, it = wd(9, 'changed'), yes = wd(9, 'Yes'), got = wd(9, 'got'), small = wd(9, 'smaller');
  const c1 = four - 0.2, c2 = goat - 0.16;
  if (t < c1)
    return (
      <Wood t={t} his={[FIVE]} shots={[[L(9) - 1, 640, 720, 1.25], [one - 0.2, 940, 750, 1.35], [c1, 1080, 760, 1.45]]} top={<Mangos t={t} at={row(1, 2, 3)} count={[one, two, three]} />}>
        <Elephant t={t} walk={[[L(9) - 0.5, 250], [one, 600], [three, 830]]} twig={end(t, [[0, 640, 850], [one - 0.5, 760, 800], [one, ROW[1], R - 76], [two, ROW[2], R - 76], [three, ROW[3], R - 76]])} />
      </Wood>
    );
  if (t < c2)
    return (
      <Stage t={t} place="pond" h={H} shots={[[c1 - 0.1, 1140, 640, 1.5], [c2, 1230, 640, 1.55]]}>
        <clipPath id="wade2"><rect x={0} y={0} width={1920} height={812} /></clipPath>
        <g clipPath="url(#wade2)"><Elephant t={t} walk={[[c1 - 0.5, 940], [c2 + 0.3, 1130]]} y={930} shade={0} twig={end(t, [[0, 1330, 560], [four, JET[0] - 10, JET[1] - 78]])} /></g>
        <ellipse cx={kf(t, [[c1 - 0.5, 940], [c2 + 0.3, 1130]])} cy={812} rx={250 + 14 * sn(t, 0.8)} ry={16} fill="none" stroke="#fff" strokeWidth={6} opacity={0.8} />
        <Mangos t={t} at={[JET]} count={[four]} first={4} />
      </Stage>
    );
  const marks: Mark[] = [{d: '4', a: yes + 0.5, b: got + 0.1}];
  return (
    <Meadow t={t} marks={marks} knocks={[it + 0.45]} shots={[[c2 - 0.1, 620, 720, 1.7], [it - 0.1, 660, 720, 1.5], [it + 0.6, 840, 720, 1.3], [yes, 860, 740, 1.3], [small, 860, 790, 1.42], [L(10), 860, 790, 1.45]]}>
      <Animal t={t} id={[[0, 'monkey_sit'], [small, 'monkey_think']]} walk={[[it - 0.3, 1900], [it + 0.45, 1300]]} dance={[it + 0.5, yes - 0.1]} hop={[it + 0.6, it + 1.15, small]} high={90} />
      <Goat t={t} x={GX} y={GY} a={-3 * pr(t, goat, goat + 0.2)} leaf wig={6 * sn(t, 0.9)} />
      <Holder t={t} id="elephant" x={900} y={GY - 14} flip at={TRUNK} hop={yes} high={20} twig={end(t, [[0, 560, 560], [goat, GX + 62, 634], [it + 0.6, 660, 800], [yes + 0.45, MX + 124, 930], [small + 0.3, 690, 880]], MX + 110, 990, marks)} />
      {t > goat && t < it + 0.3 && <Puffs t={t} at={[goat, it + 0.2]} x={GX + 50} y={560} text="?" size={60} />}
    </Meadow>
  );
};

const S10: React.FC<{t: number}> = ({t}) => {
  const rolls = wd(10, 'rolls'), hers = wd(10, 'hers'), five = wd(10, 'five'), four = wd(10, 'four'), and = wd(10, 'And', 2), has = wd(10, 'has', 3), one = wd(10, 'one', 2), not = wd(10, 'cannot'), see = wd(10, 'see');
  if (t < and - 0.1) {
    const his: Mark[] = [{d: '4', a: -1, b: 0, rub: five - 0.65}, {d: '5', a: five, b: five + 0.7}], her: Mark[] = [{...FIVE, rub: four - 0.65}, {d: '4', a: four, b: four + 0.6}];
    const k = pr(t, rolls, hers + 0.25), x = mix(EH + 130, MH + 46, k), y = mix(R, R - 64, pr(t, hers, hers + 0.25)) - Math.sin(pr(t, hers, hers + 0.25) * Math.PI) * 50, on = t > rolls;
    return (
      <Wood t={t} his={his} hers={her} left={on ? 4 : 5} shots={[[L(10) - 1, 640, 790, 1.4], [rolls + 0.1, 680, 790, 1.4], [hers + 0.2, 1000, 800, 1.5], [five + 0.5, 1020, 830, 1.55], [four - 0.3, 600, 830, 1.45], [and, 700, 810, 1.3]]}
        top={<g>
          <Mangos t={t} at={heap(MH, 4)} />
          {on && (k < 1 ? <g transform={`translate(${x} ${y - 42}) rotate(${k * 720})`}><Thing t={t} id="mango" x={0} y={42} w={W} shade={0} still /></g> : <Thing t={t} id="mango" x={MH + 46} y={R - 64} w={W} shade={0} still />)}
          <Petals t={t} a={hers + 0.25} x={MH} y={720} n={26} />
        </g>}>
        <Holder t={t} id={[[0, 'monkey_think'], [hers, 'monkey_sit']]} x={1230} y={G} at={PAW} hop={[hers + 0.3, five + 0.95]} twig={t > five - 0.75 && t < five + 0.9 ? end(t, [[0, 1150, 950]], MH, 990, his) : undefined} />
        <Holder t={t} id="elephant" x={250} at={TRUNK} hop={rolls - 0.35} high={24} twig={end(t, [[0, 600, 820], [rolls, EH + 60, R - 90], [rolls + 0.35, EH + 190, R - 30], [four - 0.7, EH + 40, 960], [four + 0.9, 655, 900]], EH, 990, her)} />
      </Wood>
    );
  }
  const marks: Mark[] = [{d: '1', a: has + 0.1, b: one + 0.35}], fade = pr(t, one - 0.1, one + 0.2) * (1 - pr(t, not - 0.1, see + 0.1)), end1 = LE(10);
  return (
    <Meadow t={t} marks={marks} shots={[[and - 0.1, 640, 790, 1.5], [one + 0.4, 600, 800, 1.6], [not, 520, 790, 1.85], [end1, 540, 790, 1.8], [end1 + 1.3, 700, 790, 1.5], [end1 + 4.5, 690, 790, 1.55]]}>
      <Goat t={t} x={GX} y={GY} a={1.5 * sn(t, 2.3) + (t > end1 && t < end1 + 1.3 ? 1.8 * Math.sin(t * 15) : 0)} leaf wig={7 * sn(t, 1.1)} hop={[end1 + 1.5, end1 + 2.9]} />
      <g transform={`translate(${GX - 16} ${GY - 118}) scale(0.9)`} opacity={fade} fill="#ffc23d" fillOpacity={0.35} stroke="#ef8a2b" strokeWidth={5} strokeDasharray="12 9"><path d="M-46 12Q-50 30 -24 32Q34 34 46 -8Q48 -38 14 -38Q-26 -36 -46 12Z" /></g>
      {t < one + 0.9 && <Twig a={[MX + 420 + 300 * pr(t, one + 0.45, one + 0.9), 700]} b={((p) => [p[0] + 300 * pr(t, one + 0.45, one + 0.9), p[1] - 60 * pr(t, one + 0.45, one + 0.6)] as P)(end(Math.min(t, one + 0.35), [[0, MX + 90, 950]], MX + 110, 990, marks))} />}
      <Animal t={t} id="monkey_think" walk={[[end1 + 0.5, 1420], [end1 + 1.3, 1000]]} hop={end1 + 3} high={30} />
      <Puffs t={t} at={[end1 + 1.5, end1 + 3.6]} x={GX + 130} y={650} text="note" size={40} />
    </Meadow>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, k: 'cut'},
  {C: S4, k: 'cut'},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#ffc23d', 300, 640]},
  {C: S7, k: 'zoom', from: ['#4fb4ea', 1650, 700]},
  {C: S8, k: 'cut'},
  {C: S9, from: ['#68c466', 620, 560]},
  {C: S10, from: ['#ffc23d', 960, 640]},
];
