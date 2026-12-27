// The rooms of the hotel, with their guests. Everything that counts comes from sim.ts.
import React from 'react';
import {Pic, Place, cl, eio, mix, pr, rnd, sn, type P, type View} from '@kit';
import {Board, Chair, Door, Guest, LINE, GOLDY, CREAM, RUBY, Note, everyone, type GProps, type Map2, type Spot, type Where} from './cast';
import {count, type Clock} from './sim';

type Item = {y: number; el: any};
const paintOrder = (items: Item[]) => items.sort((a, b) => a.y - b.y).map((i) => i.el);

/* ---------------- both rooms at once: the cut-open hotel ---------------- */
const ROWS = [924, 953, 984, 1017, 1052];
export const lobbySpot = (i: number): P => {
  const r = i % 5,
    c = Math.floor(i / 5);
  return [150 + c * 22.4 + (r % 2) * 11 + (rnd(i * 3.3) - 0.5) * 9 - (r > 2 ? c * 1.2 : 0), ROWS[r] + (rnd(i * 5.1) - 0.5) * 12];
};
export const ballSpot = (i: number): P => {
  const r = i % 5,
    c = Math.floor(i / 5);
  return [1196 + c * 50 + (r % 2) * 25 + (rnd(i * 3.3) - 0.5) * 12, ROWS[r] + (rnd(i * 5.1) - 0.5) * 12];
};
export const tallAt = (y: number) => mix(88, 114, (y - 920) / 135);
/** a brass luggage trolley: it stands where the painting has an armchair, because this film has only one chair that matters */
const Trolley: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={LINE} strokeWidth={4} strokeLinejoin="round">
    <ellipse cy={4} rx={130} ry={14} fill="#5a4030" opacity={0.22} stroke="none" />
    <path d="M-112 -20V-250Q-112 -318 0 -318T112 -250V-20" fill="none" strokeWidth={17} />
    <path d="M-112 -20V-250Q-112 -318 0 -318T112 -250V-20" fill="none" stroke="#f0c14e" strokeWidth={9} />
    <circle cy={-322} r={11} fill="url(#vBrass)" />
    <rect x={-98} y={-104} width={186} height={80} rx={12} fill="#2f7fb8" />
    <path d="M-52 -104V-24M40 -104V-24" stroke="#fff6df" strokeWidth={10} />
    <rect x={-84} y={-176} width={152} height={72} rx={12} fill="#c9742c" />
    <path d="M-30 -176q22 -26 44 0" fill="none" strokeWidth={7} />
    <circle cx={-46} cy={-140} r={13} fill="#ffe08a" strokeWidth={2.5} />
    <rect x={-56} y={-226} width={104} height={50} rx={12} fill="#3f9c96" />
    <path d="M-56 -202H48" stroke="#ffe08a" strokeWidth={6} />
    <rect x={-126} y={-28} width={252} height={19} rx={9} fill="url(#hBrass)" />
    <circle cx={-92} cy={-2} r={13} fill="#4a3a34" />
    <circle cx={92} cy={-2} r={13} fill="#4a3a34" />
  </g>
);
/** where the doors stand. two = 0..1: the first door makes room; drop = 0..1: the second lands */
export const houseDoor = (two: number, drop: number) => (k: number): Spot =>
  k === 0 ? {x: mix(960, 896, two), y: mix(980, 934, two), s: mix(1.26, 0.86, two)} : {x: 1022, y: 1050 - 1100 * (1 - drop), s: 0.92};
export type HouseProps = {
  t: number; v: View; C: Clock; two?: number; drop?: number; show?: (w: Where) => Partial<GProps> | null; hats?: number | ((w: Where) => number); board?: Partial<React.ComponentProps<typeof Board>> | null;
  boy?: {y: number; el: any}[]; chairX?: number; soft?: number; chairProps?: any; street?: P; soup?: P; children?: any; under?: any; pace?: number; feelB?: GProps['feel']; veil?: number;
};
export const House: React.FC<HouseProps> = ({t, v, C, two = 0, drop = two, show, hats = 0, board = {}, boy = [], chairX, soft, chairProps = {}, street = [-60, 1040], soup = [2060, 1000], children, under, pace, feelB = 'joy', veil = 0}) => {
  const door = houseDoor(two, drop),
    M: Map2 = {L: lobbySpot, B: ballSpot, door: houseDoor(two, 1), side: true, street, soup},
    m = C.m(t),
    all = everyone(t, C, M, pace),
    items: Item[] = [...boy, {y: 1034, el: <Trolley key="trolley" x={22} y={1040} />}],
    idle: Item[] = [];
  const extra = (w: Where): Partial<GProps> => {
    const h = w.hat && hats ? (typeof hats === 'function' ? hats(w) : hats) : 0;
    return {hat: h, wet: w.bus && m < 74, ...(show ? show(w) : {})};
  };
  for (const w of all) {
    if (w.phase === 'door') continue;
    const e = show ? show(w) : {};
    if (e === null) continue;
    (veil > 0 && !w.walk ? idle : items).push({
      y: w.y,
      el: <Guest key={w.id} t={t} x={w.x} y={w.y} h={tallAt(w.y)} id={w.id} walk={w.walk} dir={w.dir} dance={w.phase === 'B' && !w.walk ? 1 : 0} feel={w.phase === 'B' && !w.walk ? feelB : w.bus && m < 72 ? 'wet' : 'calm'} look={w.dir || (w.phase === 'L' ? 0.7 : -0.4)} {...extra(w)} />,
    });
  }
  for (const k of two > 0 ? [0, 1] : [0]) {
    const D = door(k);
    if (D.y < 100) continue;
    items.push({y: k ? D.y + 2 : D.y, el: <Door key={'d' + k} t={t} at={D} m={m + (k ? 0.03 : 0)} side gh={tallAt(D.y) * 0.98} riders={all.filter((w) => w.phase === 'door' && w.door === k)} guest={extra} />});
  }
  if (chairX !== undefined) items.push({y: 1066, el: <Chair key="chair" t={t} x={chairX} y={1072} gh={232} soft={soft} {...chairProps} />});
  return (
    <Place id="cutaway" v={v} d={1}>
      {under}
      {veil > 0 && paintOrder(idle)}
      {veil > 0 && <rect x={-100} y={-60} width={2120} height={1200} fill="#fff6e8" opacity={0.62 * veil} />}
      {paintOrder(items)}
      {board && <Board t={t} x={960} y={272} s={0.9} value={(q) => count(C.m(q))} {...board} />}
      {children}
    </Place>
  );
};
export const HOUSE = (z = 1.135, cx = 960, cy = 640): [number, number, number] => [cx, cy, z];

/* ---------------- the lobby, seen from the street side ---------------- */
const STAIRS: P[] = [[255, 985], [335, 958], [165, 948], [250, 915], [120, 902], [205, 872], [95, 850], [170, 824], [75, 798], [150, 774], [60, 748], [135, 724], [100, 676], [175, 640]];
const RAIL: P[] = [[1524, 392], [1580, 390], [1646, 366], [1706, 334], [1766, 302], [1828, 268], [1884, 238], [1552, 396]];
const SEAT = (i: number): {p: P; h: number; rail?: boolean} => {
  if (i < 14) return {p: STAIRS[i], h: mix(150, 205, (STAIRS[i][1] - 640) / 345)};
  if (i < 22) return {p: RAIL[i - 14], h: 132, rail: true};
  const j = i - 22;
  if (j < 90) {
    const r = j % 5,
      c = Math.floor(j / 5),
      left = c < 7,
      x = left ? 412 + c * 48 : 1212 + (c - 7) * 46;
    const y = [914, 938, 966, 998, 1034][r];
    return {p: [x + (r % 2) * 22 + (rnd(j * 2.1) - 0.5) * 16, y + (rnd(j * 4.7) - 0.5) * 10], h: mix(196, 240, (y - 914) / 120)};
  }
  const c = j - 90;
  return {p: [(c < 10 ? 60 + c * 62 : 1270 + (c - 10) * 66) + (rnd(c * 6.1) - 0.5) * 20, 1100 + (c % 2) * 18], h: 262};
};
export const lobbyDoor = (two: number, drop: number) => (k: number): Spot =>
  k === 0 ? {x: mix(960, 860, two), y: 926, s: mix(1.32, 0.94, two)} : {x: 1060, y: 926 - 1000 * (1 - drop), s: 0.94};
export type LobbyProps = {
  t: number; v: View; C: Clock; two?: number; drop?: number; hats?: number; show?: (w: Where) => Partial<GProps> | null; board?: Partial<React.ComponentProps<typeof Board>> | null; stuff?: Item[]; children?: any; behind?: any; street?: P; pace?: number; blur?: boolean; crowd?: boolean; words?: string[]; rush?: number; still?: number; feelL?: GProps['feel'];
};
export const Lobby: React.FC<LobbyProps> = ({t, v, C, two = 0, drop = two, hats = 0, show, board = {}, stuff = [], children, behind, street = [900, 1190], pace, blur, crowd = true, words, still, feelL = 'calm'}) => {
  const door = lobbyDoor(two, drop),
    M: Map2 = {L: (i) => SEAT(i).p, door: lobbyDoor(two, 1), side: false, street},
    m = C.m(t),
    all = crowd ? everyone(t, C, M, pace) : [],
    items: Item[] = [...stuff],
    rail: any[] = [];
  const extra = (w: Where): Partial<GProps> => ({hat: w.hat ? hats : 0, wet: w.bus && m < 74, ...(show ? show(w) : {})});
  for (const w of all) {
    if (w.phase !== 'L') continue;
    const e = show ? show(w) : {};
    if (e === null) continue;
    // nobody walks through the air between the floor and the gallery or the stairs
    const air = w.walk > 0 ? Math.max(cl((w.x - 1070) / 50) * cl((912 - w.y) / 16) * cl((w.y - 392) / 24), cl((w.x - 285) / 40) * cl((850 - w.x) / 40) * cl((900 - w.y) / 20)) : 0;
    if (air > 0.95) continue;
    const up = w.x > 1500 && w.y < 420,
      onStairs = w.x < 400 && w.y < 990,
      h = up ? 132 : onStairs ? mix(150, 205, (w.y - 640) / 345) : mix(190, 262, (w.y - 905) / 200);
    const el = <Guest key={w.id} t={t} x={w.x} y={w.y} h={h} id={w.id} walk={w.walk} dir={w.dir} feel={w.bus && m < 72 ? 'wet' : feelL} look={w.dir || (w.x < 900 ? 0.8 : -0.8)} o={1 - air} {...extra(w)} />;
    if (up) rail.push(el);
    else items.push({y: w.y, el});
  }
  const wide = mix(1.32 * 200 + 40, 424, two),
    top = mix(926 - 1.32 * 300 - 4, 926 - 0.94 * 300 - 26, two);
  for (const k of two > 0 ? [0, 1] : [0]) {
    const D = door(k);
    if (D.y < 100) continue;
    items.push({y: D.y - 2, el: <Door key={'d' + k} t={t} at={D} m={m + (k ? 0.03 : 0)} side={false} gh={190} riders={all.filter((w) => w.phase === 'door' && w.door === k)} guest={extra} words={words} still={still} />});
  }
  return (
    <Place id={blur ? 'lobby_blur' : 'lobby'} v={v} d={1}>
      {/* the way through to the ballroom */}
      <g>
        <clipPath id="way">
          <path d={`M${960 - wide / 2} 902V${top + 30}Q${960 - wide / 2} ${top} ${960 - wide / 2 + 30} ${top}H${960 + wide / 2 - 30}Q${960 + wide / 2} ${top} ${960 + wide / 2} ${top + 30}V902Z`} />
        </clipPath>
        <rect x={960 - wide / 2 - 16} y={top - 16} width={wide + 32} height={902 - top + 18} rx={34} fill="url(#hBrass)" stroke={LINE} strokeWidth={3} />
        <g clipPath="url(#way)">
          <Pic id="ballroom" x={960 - 560} y={top - 110} w={1120} />
          <rect x={700} y={top} width={520} height={520} fill="#fff4ee" opacity={0.3} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Guest key={i} t={t} x={790 + i * 85} y={888 - (i % 2) * 14} h={124} id={121 + i * 5} dance={1} feel="joy" o={0.75} />
          ))}
        </g>
      </g>
      <clipPath id="railclip">
        <path d="M1400 0H1960V146L1604 338H1400Z" />
      </clipPath>
      <g clipPath="url(#railclip)">{rail}</g>
      {behind}
      {board && <Board t={t} x={960} y={mix(364, 440, two)} s={0.72} chains={150} value={(q) => count(C.m(q))} {...board} />}
      {paintOrder(items)}
      {children}
    </Place>
  );
};

/* ---------------- the ballroom ---------------- */
export const FLOOR = (i: number): P => {
  const r = i % 5,
    c = Math.floor(i / 5);
  return [330 + c * 128 + (r % 2) * 62 + (rnd(i * 3.7) - 0.5) * 36, [868, 902, 942, 990, 1046][r] + (rnd(i * 2.9) - 0.5) * 14];
};
export const floorTall = (y: number) => mix(172, 262, (y - 865) / 185);
export const Dancers: React.FC<{t: number; n: number; from?: number; show?: (i: number) => Partial<GProps> | null; feel?: GProps['feel']; items?: Item[]}> = ({t, n, from = 0, show, feel = 'joy', items = []}) => {
  const it: Item[] = [...items];
  for (let i = from; i < n; i++) {
    const [x, y] = FLOOR(i),
      e = show ? show(i) : {};
    if (e === null) continue;
    const Y = e.y ?? y;
    it.push({y: Y, el: <Guest key={i} t={t} x={x} y={y} h={floorTall(Y)} id={i * 3 + 1} dance={1} feel={feel} {...e} />});
  }
  return <g>{paintOrder(it)}</g>;
};
/** three musicians and their only song */
export const Band: React.FC<{t: number; x: number; y: number; h?: number; play?: number; feel?: GProps['feel']; tune?: number}> = ({t, x, y, h = 250, play = 1, feel = 'joy', tune = 1}) => {
  const k = h / 100,
    b = sn(t, 0.98) * play,
    st = {stroke: LINE, strokeWidth: 2.2, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <g>
      <g transform={`translate(${x} ${y})`}>
        <ellipse cy={6} rx={2.35 * h * 0.75} ry={0.16 * h} fill={RUBY} opacity={0.9} stroke={GOLDY} strokeWidth={6} />
      </g>
      {/* double bass */}
      <Guest t={t} x={x - 1.02 * h} y={y - 12} h={h} id={20} feel={feel} dance={0.18 * play} />
      <g transform={`translate(${x - 0.74 * h} ${y + 4}) scale(${k}) rotate(${6 + b * 3})`}>
        <path d="M0 -4Q-20 -6 -17 -24Q-15 -34 -11 -36Q-15 -42 -13 -52Q-10 -60 0 -60Q10 -60 13 -52Q15 -42 11 -36Q15 -34 17 -24Q20 -6 0 -4Z" fill="#c9742c" {...st} />
        <path d="M-9 -28q-3 4 0 9M9 -28q3 4 0 9" stroke={LINE} strokeWidth={1.8} fill="none" />
        <rect x={-2.4} y={-96} width={4.8} height={52} fill="#3a2620" {...st} strokeWidth={1.4} />
        <path d={`M-1 -92L${-1 + b * 0.6} -14M1 -92L${1 - b * 0.6} -14`} stroke="#f7efdc" strokeWidth={0.8} />
        <circle cy={-98} r={4} fill="#3a2620" />
      </g>
      {/* drum */}
      <Guest t={t} x={x + 0.02 * h} y={y - 20} h={h} id={33} feel={feel} arms={0.25 + 0.22 * Math.abs(b)} />
      <g transform={`translate(${x + 0.02 * h} ${y + 6}) scale(${k})`}>
        <circle cy={-22} r={21} fill="#d8404c" {...st} />
        <circle cy={-22} r={16.5 + Math.abs(b) * 0.8} fill={CREAM} {...st} strokeWidth={1.4} />
        <ellipse cx={26} cy={-52} rx={12} ry={2.6} fill="#ffe08a" {...st} strokeWidth={1.4} transform={`rotate(${b * 8} 26 -52)`} />
        <path d="M26 -51V0" stroke={LINE} strokeWidth={2} />
      </g>
      {/* trumpet */}
      <Guest t={t} x={x + 1.02 * h} y={y - 8} h={h} id={47} feel="calm" dir={1} dance={0.14 * play} />
      <g transform={`translate(${x + 1.02 * h} ${y - 8 - 70 * k}) scale(${k}) rotate(${-10 + b * 5})`}>
        <path d="M2 0H30M10 0Q10 8 16 8H24Q29 8 29 0" stroke={LINE} strokeWidth={6} fill="none" />
        <path d="M2 0H30M10 0Q10 8 16 8H24Q29 8 29 0" stroke="#f0b83e" strokeWidth={3.4} fill="none" />
        <path d="M29 -2Q40 -4 44 -12V12Q40 4 29 2Z" fill="#f0b83e" {...st} />
        <circle cx={6} cy={2} r={3.6} fill="#d99a62" {...st} strokeWidth={1.3} />
      </g>
      {tune > 0 &&
        [0, 1, 2, 3].map((i) => {
          const q = ((t / 1.96) + i / 4) % 1;
          return <Note key={i} x={x + 1.35 * h + q * 430} y={y - 0.95 * h - [0, 40, 80, 30][i] - Math.sin(q * 3.1) * 40} s={1.15 * Math.sin(q * Math.PI) * tune} c={[RUBY, '#2f7fb8', '#e2952c', '#3f9c96'][i]} a={sn(t, 1.2, i * 0.3) * 12} />;
        })}
    </g>
  );
};
export const Ballroom: React.FC<{v: View; children?: any}> = ({v, children}) => (
  <Place id="ballroom" v={v} d={1}>
    {children}
  </Place>
);

/* ---------------- a change of shot that is itself a turning door ---------------- */
export type Shot = [number, () => any, ('door' | 'cut' | 'iris')?, P?];
export const Shots: React.FC<{t: number; s: Shot[]}> = ({t, s}) => {
  let i = 0;
  s.forEach((q, k) => {
    if (t >= q[0]) i = k;
  });
  const [a, draw, how = 'door', at = [960, 560]] = s[i],
    p = pr(t, a, a + 0.55, eio);
  if (!i || how === 'cut' || p >= 1) return <g>{draw()}</g>;
  const id = `shot${Math.round(a * 100)}`;
  if (how === 'iris')
    return (
      <g>
        {s[i - 1][1]()}
        <clipPath id={id}>
          <circle cx={at[0]} cy={at[1]} r={p * 2100} />
        </clipPath>
        <g clipPath={`url(#${id})`}>{draw()}</g>
        <circle cx={at[0]} cy={at[1]} r={p * 2100} fill="none" stroke={GOLDY} strokeWidth={30 * (1 - p) + 6} />
      </g>
    );
  const left = i % 2 === 0,
    x = left ? mix(-160, 2080, p) : mix(2080, -160, p),
    w = 60 + 250 * Math.sin(p * Math.PI);
  return (
    <g>
      {s[i - 1][1]()}
      <clipPath id={id}>
        <rect x={left ? -10 : x} y={-10} width={Math.max(0, left ? x + 10 : 1940 - x)} height={1100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{draw()}</g>
      <g transform={`translate(${x - w / 2} 0)`} stroke={LINE} strokeWidth={6}>
        <path d={`M0 -20H${w}V1100H0ZM${w * 0.16} 90H${w * 0.84}V640H${w * 0.16}ZM${w * 0.16} 760H${w * 0.84}V990H${w * 0.16}Z`} fillRule="evenodd" fill="url(#hBrass)" />
        <rect x={w * 0.16} y={90} width={w * 0.68} height={550} fill="#dff4fa" fillOpacity={0.6} />
        <rect x={w * 0.16} y={760} width={w * 0.68} height={230} fill="url(#vRuby)" />
        <path d={`M${w * 0.1} 700H${w * 0.9}`} stroke="#ffe9a0" strokeWidth={22} strokeLinecap="round" />
      </g>
    </g>
  );
};
