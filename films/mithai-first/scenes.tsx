// The small sign ि always stands first. Here it learns to speak second.
import React from 'react';
import {Glow, L, LE, Sparks, back, cl, fontFamily, mix, mixc, pr, rnd, sn, wd, type Scene} from '@kit';
import {Act, Animal, Petals, Puffs, Say, Sign, Stage, Thing, Toon, Who, now, wide, type Moves, type Track, type WhoMood} from '@class1';
import {useLetters} from '../../src/class1/word';

type P = {t: number};
type Shots = [number, number, number, number][];
const H = 640, // a grown-up
  G = 1050, // the floor of the shop
  TOP = 640, // the glass counter
  S = 200, // the letters, and the small sign, are this big in the whole film
  INK = '#5b2c17',
  CORAL = '#ef4f5f',
  SELL = 1330, // where the sweet seller stands
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
  FONT = {fontFamily, fontWeight: 800, fontSize: S} as const;

// ---- a written word: the small sign stands exactly on its own place in it
const signMid = () => (wide('कि') - wide('क')) * 0.6 * S; // the middle of Sign, from its left edge
type Spot = {x: number; y: number; base: string; rest: string[]};
const BOARD: Spot = {x: 960, y: 262, base: 'म', rest: ['ठा', 'ई']};
const BOX: Spot = {x: 560, y: 588, base: 'त', rest: ['ल']};
const left = (w: Spot) => w.x - (wide(w.base + 'ि' + w.rest.join('')) * S) / 2;
const place = (w: Spot): [number, number] => [left(w) + signMid(), w.y];
/** lit = moments when a part speaks: 0 the letter after the sign, 1, 2 the others. open = the sign's place is still empty */
const Written: React.FC<{t: number; w: Spot; lit?: [number, number][]; open?: number; here?: Track<boolean>; kind?: number; children?: React.ReactNode}> = ({t, w, lit = [], open, here = false, kind = 0, children}) => {
  const X = left(w),
    dx = (wide(w.base + 'ि') - wide(w.base)) * S;
  let x = X + dx;
  const shy = open === undefined ? 0 : 1 - pr(t, open - 0.35, open, back);
  return (
    <g>
      {[w.base, ...w.rest].map((q, i) => {
        const at = x,
          W = wide(q) * S;
        x += W;
        const on = lit.find(([a, k]) => k === i && t > a && t < a + 0.55),
          d = on ? (t - on[0]) / 0.55 : 0,
          up = Math.sin(d * Math.PI) * 20;
        return (
          <g key={i} transform={`translate(${at - shy * dx * 0.7} ${w.y - up})`}>
            {on && <ellipse cx={W / 2} cy={-S * 0.36} rx={W * 0.66} ry={S * 0.62} fill="#ffe14d" opacity={0.75 * Math.sin(d * Math.PI)} />}
            <text {...FONT} fill={i === 0 && kind > 0 ? mixc(INK, on ? '#ff9d2e' : '#45c4ae', kind) : on ? '#ff7a00' : INK}>{q}</text>
            {i === 0 && children}
          </g>
        );
      })}
      {/* where the small sign has stood once, it stays painted */}
      {(open === undefined || t > open) && !now(here, t) && <PaintedSign x={X} y={w.y} base={w.base} />}
    </g>
  );
};
const PaintedSign: React.FC<{x: number; y: number; base: string}> = ({x, y}) => <Sign t={0} sign="ि" size={S} x={x + signMid()} y={y} c={CORAL} />;

// ---- the small sign itself
type MatraProps = Moves & {mood?: Track<WhoMood>; look?: any; talk?: any; hush?: [number, number]; shoes?: boolean; turned?: boolean; on?: [number, number][]};
const Matra: React.FC<MatraProps> = ({mood = 'happy', look, talk, hush, shoes = true, turned, on = [], ...m}) => {
  const {t} = m,
    h = hush ? pr(t, hush[0], hush[0] + 0.25, back) * (1 - pr(t, hush[1] - 0.2, hush[1])) : 0,
    glow = on.reduce((g, [a, b]) => g + cl((t - a) / 0.12) * cl((b - t) / 0.2), 0),
    hand = (d: number) => {
      const x = mix(d * 62, d * 17, h),
        y = mix(-52 + sn(t, 1.3, d * 0.2) * 7, -72, h);
      return (
        <g key={d}>
          <path d={`M${d * 12} -74Q${d * 62} ${mix(-84, -40, h)} ${x} ${y}`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
          <circle cx={x} cy={y} r={15} fill="#ffd7a8" {...K} strokeWidth={4} />
        </g>
      );
    };
  return (
    <g>
      <Act {...m} w={90} h={S * 1.05} gait="waddle" shade={0}>{glow > 0 && <ellipse cx={10} cy={-S * 0.42} rx={S * 0.42} ry={S * 0.66} fill="#ffe14d" opacity={0.75 * glow} />}</Act>
      <Sign {...m} sign="ि" size={S} c={CORAL} />
      <Act {...m} w={90} h={S * 1.05} gait="waddle" shade={0}>
        {shoes && [-1, 1].map((d) => <path key={d} d={`M${d * 15 - 17} 4q0 -20 18 -20q18 2 20 20Z`} fill="#ffc23d" {...K} strokeWidth={4} />)}
        {h > 0 && [-1, 1].map((d) => <circle key={d} cx={d * 30} cy={-80} r={17 * h} fill="#ff9d9d" stroke={INK} strokeWidth={3} />)}
        <Toon t={t} x={0} y={-112} w={98} mood={mood} look={look} talk={talk} seed={0.7} />
        {(shoes || h > 0 ? [-1, 1] : [turned ? 1 : -1]).map(hand)}
      </Act>
    </g>
  );
};

// ---- things of the shop
const Plank: React.FC<{t: number; party?: number}> = ({t, party = 1e9}) => (
  <g {...K}>
    <path d="M690 -20V60M1230 -20V60" stroke="#a9762c" strokeWidth={10} strokeDasharray="16 8" strokeLinecap="butt" />
    <rect x={610} y={48} width={700} height={258} rx={34} fill="#b5702f" />
    <rect x={630} y={66} width={660} height={222} rx={24} fill="#fff6df" />
    {[...Array(22)].map((_, i) => {
      const q = (i < 9 ? [640 + i * 80, 57] : i < 11 ? [1300, 57 + (i - 8) * 80] : i < 20 ? [1280 - (i - 11) * 80, 297] : [620, 297 - (i - 19) * 80]) as [number, number],
        b = t > party && Math.floor(t * 5 + i) % 2 === 0;
      return <circle key={i} cx={q[0]} cy={q[1]} r={b ? 12 : 8} fill={b ? '#fff27a' : '#ffc23d'} strokeWidth={3} />;
    })}
  </g>
);
const Carton: React.FC = () => (
  <g {...K}>
    {[-120, -40, 40, 120].map((d, i) => <g key={d} stroke="none"><Thing t={0} id="laddoo" x={BOX.x + d} y={430 + (i % 2) * 6} w={88} shade={0} still /></g>)}
    <rect x={348} y={392} width={424} height={TOP - 392 + 6} rx={14} fill="#38a89d" />
    <rect x={370} y={412} width={380} height={TOP - 412 - 14} rx={12} fill="#fff6df" />
  </g>
);
const Plate: React.FC<{children?: React.ReactNode; w?: number}> = ({children, w = 190}) => (
  <g>
    <ellipse cy={-9} rx={w / 2} ry={17} fill="#dfe7ee" {...K} />
    <ellipse cy={-13} rx={w * 0.36} ry={9} fill="#f6fafc" />
    {children}
  </g>
);
/** the outline of a curved, slightly knobbly pod; w = half its thickness */
const podLine = (w: number) => {
  const side = (d: number) =>
    [...Array(49)].map((_, i) => {
      const u = i / 48,
        q = (u - 0.5) * 1.15,
        r = 140 + d * w * Math.min(1, Math.sin(Math.PI * mix(0.04, 0.96, u)) * 2.2) * (0.9 + 0.13 * Math.cos(u * Math.PI * 12 + Math.PI));
      return `${(Math.sin(q) * r).toFixed(1)} ${(140 - Math.cos(q) * r).toFixed(1)}`;
    });
  return `M${side(1).join('L')}L${side(-1).reverse().join('L')}Z`;
};
const onPod = (u: number, off = 0): [number, number] => [Math.sin((u - 0.5) * 1.15) * (140 + off), 140 - Math.cos((u - 0.5) * 1.15) * (140 + off)];
/** one tamarind pod: slim, curved, with bumps. open = the shell is cracked and the shiny seeds show */
const Pod: React.FC<{x: number; y: number; a: number; open?: boolean}> = ({x, y, a, open}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M${onPod(1).join(' ')}q14 6 18 20`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <path d={podLine(14)} fill="#c98a4e" {...K} strokeWidth={4.5} />
    {open ? (
      <g>
        <path d={podLine(9)} fill="#7a3a1e" stroke="#e8bd84" strokeWidth={3} />
        {[0.2, 0.35, 0.5, 0.65, 0.8].map((u) => {
          const [cx, cy] = onPod(u);
          return <g key={u}><ellipse cx={cx} cy={cy} rx={8} ry={5.5} fill="#25100a" /><ellipse cx={cx - 3} cy={cy - 2.5} rx={2.8} ry={1.8} fill="#fff" /></g>;
        })}
      </g>
    ) : (
      <g fill="none" strokeLinecap="round">
        {[1, 2, 3, 4, 5].map((i) => { const A = onPod(i / 6, 8), B = onPod(i / 6, -7); return <path key={i} d={`M${A.join(' ')}L${B.join(' ')}`} stroke="#94572a" strokeWidth={3} opacity={0.8} />; })}
        {[0, 1, 2, 3, 4, 5].map((i) => { const A = onPod((i + 0.3) / 6, 6), B = onPod((i + 0.65) / 6, 6); return <path key={i} d={`M${A.join(' ')}L${B.join(' ')}`} stroke="#e6b47a" strokeWidth={4} />; })}
      </g>
    )}
  </g>
);
const Feather: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d="M0 0V-88" stroke="#3f8f3a" strokeWidth={5} strokeLinecap="round" />
    {[...Array(7)].flatMap((_, i) => [-1, 1].map((d) => <ellipse key={`${i}${d}`} transform={`translate(${d * 13} ${-16 - i * 11}) rotate(${d * -18})`} rx={13} ry={5} fill="#6cc258" stroke="#3f8f3a" strokeWidth={2} />))}
  </g>
);
/** a big plate of tamarind, seen a little from above, with its name on a card */
const ImliPlate: React.FC = () => (
  <g>
    <ellipse cy={-46} rx={165} ry={56} fill="#dfe7ee" {...K} />
    <ellipse cy={-50} rx={140} ry={42} fill="#f8fbfd" />
    <Feather x={-112} y={-50} a={-42} />
    <Feather x={118} y={-56} a={40} />
    <Pod x={-92} y={-66} a={-38} />
    <Pod x={-38} y={-66} a={-38} />
    <Pod x={16} y={-66} a={-38} />
    <Pod x={76} y={-66} a={-38} open />
    <rect x={-62} y={2} width={124} height={56} rx={10} fill="#fff6df" {...K} />
    <text y={42} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={38} fill={INK}>इमली</text>
  </g>
);
const Barfi: React.FC = () => (
  <g {...K}>
    <path d="M-44 -24L0 -46L44 -24V-4L0 20L-44 -4Z" fill="#f3e3c0" />
    <path d="M-44 -24L0 -46L44 -24L0 -2Z" fill="#e9f0f5" />
    <path d="M0 -2V20" />
    <path d="M-10 -26l12 -5M6 -20l10 -4" stroke="#62b257" strokeWidth={6} />
  </g>
);
const Peda: React.FC = () => (
  <g {...K}>
    <ellipse cy={-12} rx={40} ry={24} fill="#d99b52" />
    <ellipse cy={-22} rx={38} ry={19} fill="#f0bf78" />
    <ellipse cy={-23} rx={11} ry={6} fill="#62b257" strokeWidth={3} />
  </g>
);
const Biscuit: React.FC = () => (
  <g {...K} fill="#e0a255">
    <path d="M-30 -24Q-46 -36 -50 -20Q-62 -8 -46 0Q-40 12 -28 -2H28Q40 12 46 0Q62 -8 50 -20Q46 -36 30 -24Z" />
  </g>
);

/** the shop: seller behind, board above, box on the counter; everything else goes inside */
type ShopProps = {t: number; shots: Shots; lit?: [number, number][]; lit2?: [number, number][]; here?: Track<boolean>; there?: Track<boolean>; open?: number; party?: number; letter?: React.ReactNode; kind?: number; boxAt?: number; knocks?: number[]; dusk?: number; seller?: any; box?: boolean; children?: React.ReactNode};
const Shop: React.FC<ShopProps> = ({t, shots, lit, lit2, here, there, open, party, letter, kind, knocks, dusk, seller, box = true, boxAt = -9, children}) => {
  useLetters();
  return (
    <Stage t={t} place="sweetshop" h={H} shots={shots} knocks={knocks} dusk={dusk} behind={<Who t={t} name="shopkeeper" x={SELL} y={975} {...seller} />}>
      {dusk && [310, 1625].map((x) => <Glow key={x} x={x} y={250} r={330 + sn(t, 2.7) * 12} c="#ffcf6b" o={0.75} />)}
      <Plank t={t} party={party} />
      <Written t={t} w={BOARD} lit={lit} here={here} open={open} kind={kind}>{letter}</Written>
      {box && t > boxAt - 0.4 && (
        <g transform={`translate(0 ${-(1 - pr(t, boxAt - 0.4, boxAt, (x) => x * x)) * 700})`}>
          <Carton />
          <Written t={t} w={BOX} lit={lit2} here={there} />
        </g>
      )}
      {children}
    </Stage>
  );
};
/** a leap from one place to another, landing at b */
const leap = (b: number, from: [number, number], to: [number, number], d = 0.55) => ({walk: [[b - d, ...from], [b, ...to]] as [number, number, number][], hop: b - 0.53});

const S0: React.FC<P> = ({t}) => {
  useLetters();
  const me = wd(0, 'मैं'), board = wd(0, 'बोर्ड'), stand = wd(0, 'खड़ी'), q = place(BOARD), up = board + 0.25;
  const go: [number, number, number][] = [[0, 1800, G], [0.5, 1560, G + 8], [1.05, 1270, G + 8], [1.75, 960, G + 8], [me, 480, G], [up - 0.6, 480, G], [up, ...q]];
  return (
    <Shop t={t} box={false} open={up} here={[[0, false], [up, true]]} shots={[[0, 1180, 760, 1.5], [1.1, 1080, 760, 1.5], [me, 760, 770, 1.55], [3.6, 740, 760, 1.6], [board - 0.3, 760, 480, 1.3], [stand, 930, 250, 1.75], [L(1), 940, 260, 1.8]]} seller={{mood: [[0, 'calm'], [up, 'wow']], look: [[0, 'left'], [up, 'up']]}}>
      <Who t={t} name="dada" x={800} flip mood={[[0, 'calm'], [1.7, 'shock'], [me, 'wow']]} look={[[0, 'right'], [1.6, 'down'], [me, [480, 950]]]} hop={1.72} high={40} />
      <Who t={t} name="meenu" x={1090} flip mood={[[0, 'happy'], [1.1, 'wow'], [me, 'laugh']]} look={[[0, 'right'], [1.1, 'down'], [me, 'right']]} hop={1.15} high={50} />
      <Animal t={t} id={[[0, 'dog_sit'], [0.7, 'dog_tilt'], [3.4, 'dog_sit']]} x={1400} flip hop={0.72} high={40} />
      <Matra t={t} walk={go} hop={[me + 0.15, up - 0.56, stand + 0.1]} high={t > stand ? 30 : undefined} mood={[[0, 'cross'], [me, 'proud'], [3.4, 'happy'], [up - 0.5, 'wow'], [stand, 'proud']]} talk={[0.5, 3]} shoes={t < up} />
    </Shop>
  );
};

const S1: React.FC<P> = ({t}) => {
  useLetters();
  const first = wd(1, 'बोली'), before = wd(1, 'पहले'), a = wd(1, 'इमठाई', 1), b = wd(1, 'इमठाई', 2), [x, y] = place(BOARD);
  const say = (s: number): [number, number][] => [[s + 0.2, 0], [s + 0.4, 1], [s + 0.55, 2]];
  return (
    <Shop t={t} box={false} here lit={[...say(a), ...say(b)]} shots={[[L(1) - 1, 940, 260, 1.8], [first, 800, 220, 2], [before + 0.3, 900, 240, 1.8], [a, 960, 300, 1.42], [b, 1020, 350, 1.4], [LE(1) + 0.3, 1150, 360, 1.5]]} seller={{mood: [[0, 'happy'], [a, 'wow'], [b, 'think']], look: 'up', hop: a + 0.1, high: 30}}>
      <Matra t={t} x={x} y={y} hop={[first, a - 0.05, b - 0.05]} high={34} on={[[a, a + 0.35], [b, b + 0.35]]} mood={[[0, 'proud'], [first, 'laugh'], [before, 'proud'], [a, 'laugh']]} talk={[[first, first + 0.5], [a, a + 0.7], [b, b + 0.7]]} shoes={false} />
      <Puffs t={t} at={[first, before + 0.4]} x={x - 60} y={110} text="!" size={60} />
      <Say t={t} at={[a, b - 0.12]} x={960} y={430} to={[770, 280]} text="इमठाई!" size={78} />
      <Say t={t} at={[b, LE(1) + 0.5]} x={960} y={440} to={[770, 280]} text="ताज़ी इमठाई!" size={70} />
      <Animal t={t} id={[[0, 'cat_sit'], [a, 'cat_shock'], [a + 0.9, 'cat_sit']]} x={1560} y={TOP} shade={0.5} hop={a} high={50} />
    </Shop>
  );
};

/** the moustache of Dada curls up: drawn over his face, in the pixels of the world */
const Curl: React.FC<{k: number; d: number}> = ({k, d}) => (
  <g transform={`scale(${d} 1)`}>
    <path d="M4 2Q20 6 30 -2Q42 -14 33 -24Q24 -30 19 -21Q18 -14 25 -14" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" strokeDasharray={`${k} 2`} pathLength={1} />
    <path d="M4 2Q20 6 30 -2Q42 -14 33 -24Q24 -30 19 -21Q18 -14 25 -14" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeDasharray={`${k} 2`} pathLength={1} />
  </g>
);
const S2: React.FC<P> = ({t}) => {
  useLetters();
  const ask = wd(2, 'इमठाई'), hears = wd(2, 'सुना'), imli = wd(2, 'इमली'), bite = wd(2, 'दादा', 2), mus = wd(2, 'मूँछें'), sour = wd(2, 'खट्टी'), [x, y] = place(BOARD);
  const k = pr(t, mus, mus + 0.7, back);
  return (
    <Shop t={t} box={false} here shots={[[L(2) - 1, 900, 600, 1.3], [ask, 900, 560, 1.4], [hears - 0.2, 1160, 430, 1.5], [imli + 0.2, 1120, 470, 1.5], [bite, 900, 560, 1.7], [mus, 850, 530, 2], [LE(2) + 0.5, 850, 530, 2]]} seller={{mood: [[0, 'happy'], [hears, 'think'], [imli, 'laugh']], look: [[0, 'left'], [imli, 'left']], talk: [imli, imli + 0.6], hop: imli, high: 30}}>
      <Matra t={t} x={x} y={y} mood={[[0, 'proud'], [sour, 'worry']]} shoes={false} />
      <Act t={t} x={1132} y={TOP + 12} w={330} h={170} drop={imli + 0.35} shade={0.4}><ImliPlate /></Act>
      <Who t={t} name="dada" walk={[[L(2) - 0.5, 500], [L(2) + 0.5, 860]]} mood={[[0, 'happy'], [imli + 0.4, 'wow'], [bite + 0.1, 'think'], [mus - 0.1, 'shock'], [sour, 'worry']]} look={[[0, 'right'], [bite, 'me']]} talk={[ask - 0.3, ask + 0.7]} shake={[sour, sour + 0.7]} />
      {t > mus && <g transform={`translate(${860 + (t > sour && t < sour + 1.5 ? Math.sin(t * 62) * 3 : 0)} 558)`}>{[-1, 1].map((d) => <Curl key={d} k={k} d={d} />)}</g>}
      <Say t={t} at={[ask, hears - 0.1]} x={1060} y={400} to={[900, 560]} text="इमठाई?" size={62} />
      <Say t={t} at={[imli, bite]} x={1090} y={325} to={[1290, 400]} think text="इमली!" size={62} />
      <Who t={t} name="meenu" x={480} mood={[[0, 'calm'], [bite, 'think'], [mus, 'laugh']]} look="right" />
    </Shop>
  );
};

const S3: React.FC<P> = ({t}) => {
  useLetters();
  const til = wd(3, 'तिल'), land = wd(3, 'कूदी') + 0.1, meenu = wd(3, 'मीनू'), ital = wd(3, 'इतल'), A = place(BOARD), B = place(BOX), off = land - 0.75;
  return (
    <Shop t={t} boxAt={til} here={[[0, true], [off, false]]} there={[[0, false], [land, true]]} lit2={[[ital + 0.2, 0], [ital + 0.4, 1]]} knocks={[til, land]} shots={[[L(3) - 1, 860, 300, 1.4], [til, 700, 420, 1.5], [land, 600, 470, 1.75], [meenu, 560, 610, 1.4], [ital, 590, 600, 1.5], [LE(3) + 0.3, 640, 590, 1.5]]} seller={{mood: [[0, 'calm'], [land, 'wow'], [ital, 'think']], look: 'left'}}>
      <Matra t={t} turned={t > off} walk={[[off, ...A], [land, ...B]]} flip={false} hop={[land - 0.56, ital - 0.05]} high={t > ital - 0.3 ? 30 : 150} on={[[ital, ital + 0.35]]} mood={[[0, 'sly'], [off, 'laugh'], [land, 'proud'], [ital, 'laugh']]} talk={[ital, ital + 0.6]} shoes={t > off && t < land} />
      <Who t={t} name="meenu" walk={[[meenu - 0.7, 120], [meenu, 330]]} pose={[[0, 'stand'], [ital - 0.2, 'point']]} mood={[[0, 'happy'], [ital, 'wow']]} look={[620, 560]} talk={[meenu, LE(3)]} />
      <Say t={t} at={[ital, LE(3) + 0.5]} x={640} y={300} to={[520, 430]} text="इतल!" size={76} />
      <Animal t={t} id="mouse" x={835} y={TOP} s={0.8} peek={[land + 0.3, 99]} shade={0} />
    </Shop>
  );
};

// ---- the mountain: seven rows, 28 laddoos
const W = 96,
  PILE = [7, 6, 5, 4, 3, 2, 1].flatMap((n, r) => [...Array(n)].map((_, i) => ({x: 1000 + (i - (n - 1) / 2) * 94, y: TOP + 4 - r * 78, r}))),
  grown = () => wd(4, 'लड्डुओं') - 0.25;
const S4: React.FC<P> = ({t}) => {
  useLetters();
  const many = L(4), asks = wd(4, 'पूछा'), from = grown(), hill = wd(4, 'पहाड़'), B = place(BOX);
  return (
    <Shop t={t} there shots={[[L(4) - 1, 1160, 430, 1.5], [asks, 1180, 430, 1.5], [from, 980, 560, 1.3], [hill + 0.3, 960, 470, 1.2], [LE(4) + 0.3, 900, 440, 1.25]]} seller={{x: mix(SELL, 1480, pr(t, from - 0.5, from)), mood: [[0, 'shock'], [asks, 'think'], [from, 'proud'], [hill, 'laugh']], look: [[0, 'left'], [hill, 'up']], talk: [many, many + 0.9], hop: [many, hill, hill + 0.6], high: 34}}>
      <Matra t={t} x={B[0]} y={B[1]} mood={[[0, 'happy'], [from, 'wow'], [hill + 0.3, 'shock']]} look={[[0, 'right'], [hill, 'up']]} shoes={false} />
      <Say t={t} at={[many, from + 0.1]} x={1090} y={300} to={[1270, 430]} text={'इतने लड्\u200cडू?'} size={66} />
      {PILE.map((p, i) => <Thing key={i} t={t} id="laddoo" x={p.x} y={p.y} w={W} drop={from + 0.3 + i * 0.062} shade={0} />)}
      <Who t={t} name="meenu" x={330} mood={[[0, 'happy'], [from + 0.3, 'wow'], [hill + 0.4, 'shock']]} look={[[0, 'right'], [from + 0.4, [1000, 600]], [hill, [1000, 80]]]} />
      <Animal t={t} id={[[0, 'dog_sit'], [from + 0.4, 'dog_tilt'], [hill + 0.6, 'dog_sit']]} x={1560} flip hop={hill + 0.6} />
    </Shop>
  );
};

/** a laddoo that leaves the pile at a, hits the floor and rolls out to the right */
const Runaway: React.FC<{t: number; a: number; x: number; y: number; i: number; floor: number}> = ({t, a, x, y, i, floor}) => {
  const d = Math.max(0, t - a),
    v = 430 + rnd(i * 3.7) * 330,
    g = 2600,
    fall = Math.sqrt((2 * Math.max(1, floor - y)) / g),
    hop = 0.42,
    e = d - fall,
    lift = d < fall ? floor - y - (g * d * d) / 2 : e < hop ? 4 * (e / hop) * (1 - e / hop) * 90 : e < hop * 1.7 ? 4 * ((e - hop) / (hop * 0.7)) * (1 - (e - hop) / (hop * 0.7)) * 26 : 0,
    X = x + v * d;
  return X > 2150 ? null : <Thing t={0} id="laddoo" x={X} y={floor} w={W} s={1} a={0} shade={0} still {...({} as any)} key={i} {...roll(X, floor - lift, ((X - x) / (W / 2)) * 57.3)} />;
};
/** turned round its own middle, not round its foot */
const roll = (x: number, y: number, a: number, w = W) => {
  const r = (a * Math.PI) / 180;
  return {a, x: x - Math.sin(r) * (w / 2), y: y - w / 2 + Math.cos(r) * (w / 2)};
};
const S5: React.FC<P> = ({t}) => {
  useLetters();
  const one = wd(5, 'लुढ़का'), all = wd(5, 'सारे') + 0.1, pup = wd(5, 'पिल्ला'), cut = wd(5, 'सबसे') - 0.05, B = place(BOX);
  if (t > cut)
    return (
      <Stage t={t} place="market" h={H} shots={[[cut - 1, 900, 640, 1.25], [pup, 980, 700, 1.4], [L(6), 1000, 700, 1.6]]}>
        {[...Array(13)].map((_, i) => {
          const X = 1330 - i * 190 - rnd(i) * 70 + (t - cut) * (560 + rnd(i * 2) * 240);
          const y = 905 + (i % 3) * 58;
          return X > 2050 ? null : (
            <g key={i}>
              <ellipse cx={X} cy={y - 2} rx={42} ry={9} fill="#2b2352" opacity={0.26} />
              <Thing t={0} id="laddoo" w={W} shade={0} still {...roll(X, y - Math.abs(sn(t, 1.1, rnd(i))) * 20, (X / (W / 2)) * 57.3)} />
            </g>
          );
        })}
        <Animal t={t} id={[[0, 'dog_run'], [pup + 0.15, 'dog_sit']]} walk={[[cut - 0.3, 120, 1010], [pup + 0.15, 1000, 1010]]} hop={[cut + 0.35, pup + 0.45]} s={1.2} />
        {t > pup + 0.5 && <Puffs t={t} at={[pup + 0.5, L(6)]} x={1120} y={740} text="heart" size={60} />}
      </Stage>
    );
  const gone = (i: number) => (i === 6 ? one : all + PILE[i].r * -0.05 + 0.3 + rnd(i * 5) * 0.25);
  return (
    <Shop t={t} there shots={[[L(5) - 1, 960, 440, 1.25], [one - 0.2, 1160, 640, 1.5], [one + 0.5, 1300, 720, 1.4], [all, 1060, 560, 1.15], [cut, 1160, 600, 1.15]]} knocks={[all + 0.35, all + 0.6]} seller={{x: 1480, mood: [[0, 'proud'], [one, 'wow'], [all, 'shock']], look: [[0, 'left'], [one, 'down']]}}>
      <Matra t={t} x={B[0]} y={B[1]} mood={[[0, 'worry'], [all, 'shock']]} look="right" shake={[all, all + 0.6]} shoes={false} />
      <Who t={t} name="meenu" x={330} mood={[[0, 'shock'], [all, 'laugh']]} look="right" hop={all + 0.5} />
      {PILE.map((p, i) => <Runaway key={i} t={t} a={gone(i)} x={p.x} y={p.y} i={i} floor={1046 + (i % 3) * 8} />)}
      <Animal t={t} id={[[0, 'dog_tilt'], [all + 0.2, 'dog_run']]} x={1620} flip={[[0, true], [all + 0.2, false]]} hop={[one + 0.6, all + 0.3]} />
    </Shop>
  );
};

/** the patient letter म gets a face and arms, in its own pixels */
const Kind: React.FC<{t: number; mood?: Track<WhoMood>; talk?: any; self?: [number, number]; k?: number}> = ({t, mood = 'happy', talk, self, k = 1}) => {
  const w = wide('म') * S,
    h = self ? pr(t, self[0], self[0] + 0.3, back) * (1 - pr(t, self[1], self[1] + 0.3)) : 0,
    hx = mix(-34, w * 0.5, h),
    hy = mix(-30, -22, h) + sn(t, 0.9) * 4;
  return (
    <g opacity={k}>
      <path d={`M${w * 0.16} -36Q${mix(-8, w * 0.1, h)} ${mix(4, 22, h)} ${hx} ${hy}`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={15} fill="#ffd7a8" {...K} strokeWidth={4} />
      <Toon t={t} x={w * 0.52} y={-92} w={116} mood={mood} look="left" talk={talk} seed={0.2} />
    </g>
  );
};
const S6: React.FC<P> = ({t}) => {
  useLetters();
  const tab = L(6), letter = wd(6, 'अक्षर'), you = wd(6, 'तुम'), stay = wd(6, 'रहो'), me = wd(6, 'पहले'), [x, y] = place(BOARD);
  return (
    <Shop t={t} here shots={[[tab - 1, 960, 460, 1.3], [tab + 0.5, 940, 360, 1.5], [letter, 860, 220, 1.95], [me, 850, 220, 2], [LE(6) + 0.4, 850, 220, 2]]} letter={t > letter - 0.3 && <Kind t={t} k={pr(t, letter - 0.3, letter)} mood={[[0, 'happy'], [you, 'happy'], [me, 'proud'], [LE(6), 'happy']]} talk={[[you, stay + 0.3], [me - 0.1, LE(6)]]} self={[me, LE(6) + 0.3]} />} lit={[[letter, 0]]} kind={pr(t, letter - 0.3, letter)} seller={{mood: 'worry', look: [[0, 'down'], [letter, 'up']]}}>
      <Matra t={t} x={x} y={y} mood={[[0, 'sad'], [you, 'worry'], [stay, 'happy'], [me + 0.2, 'think'], [LE(6) - 0.2, 'happy']]} look={[[0, 'down'], [you, 'right']]} shake={tab + 0.3} hop={stay + 0.1} high={24} shoes={false} />
      <Who t={t} name="dada" x={860} mood="sad" look="right" />
      <Animal t={t} id="cat_sit" x={1560} y={TOP} shade={0.5} />
    </Shop>
  );
};

const S7: React.FC<P> = ({t}) => {
  useLetters();
  const shut = wd(7, 'दबा') - 0.1, one = wd(7, 'बोला'), two = wd(7, 'मात्रा', 2), now1 = wd(7, 'अब'), q = LE(7) + 0.25, [x, y] = place(BOARD);
  return (
    <Shop t={t} here lit={[[one, 0], [q, 0], [q + 0.9, 1], [q + 1.35, 2]]} shots={[[L(7) - 1, 850, 220, 2], [shut, 830, 215, 2], [one, 880, 220, 1.95], [two, 850, 220, 1.95], [now1 + 0.5, 960, 400, 1.36], [L(8), 960, 390, 1.42]]} kind={1 - pr(t, now1 - 0.1, now1 + 0.3)} letter={<Kind t={t} k={1 - pr(t, now1 - 0.1, now1 + 0.3)} mood="happy" talk={[one, one + 0.4]} />} seller={{mood: 'think', look: 'up'}}>
      <Matra t={t} x={x} y={y} hush={[shut, two]} mood={[[0, 'think'], [shut, 'wow'], [two, 'laugh'], [now1, 'happy']]} talk={[two, two + 0.5]} on={[[two, two + 0.45], [q + 0.45, q + 0.95]]} hop={[two, q + 0.45]} high={28} shoes={false} />
      <Who t={t} name="dada" x={860} mood="think" look={[960, 200]} />
      <Who t={t} name="meenu" x={330} mood={[[0, 'think'], [q + 1, 'happy']]} look={[960, 200]} />
    </Shop>
  );
};

const S8: React.FC<P> = ({t}) => {
  useLetters();
  const sweet = wd(8, 'मिठाई'), box = wd(8, 'डिब्बे'), til = wd(8, 'तिल'), land = til - 0.1, meenu = wd(8, 'मीनू'), one = wd(8, 'एक'), A = place(BOARD), B = place(BOX), off = land - 0.7;
  const fall = pr(t, one - 0.45, one, (x) => x * x);
  return (
    <Shop t={t} party={sweet} here={[[0, true], [off, false]]} there={[[0, false], [land, true]]} lit={[[sweet, 0], [sweet + 0.35, 1], [sweet + 0.5, 2]]} lit2={[[til, 0], [til + 0.35, 1]]} shots={[[L(8) - 1, 960, 390, 1.42], [sweet, 960, 360, 1.4], [box, 820, 400, 1.4], [land, 620, 480, 1.75], [meenu - 0.2, 560, 560, 1.5], [one, 420, 740, 1.6], [LE(8) + 0.3, 420, 740, 1.7]]} seller={{mood: [[0, 'happy'], [sweet, 'laugh']], hop: sweet, high: 40, look: 'left'}}>
      <Petals t={t} a={sweet} x={960} y={330} n={40} kind="paper" />
      <Matra t={t} turned={t > off} walk={[[off, ...A], [land, ...B]]} flip={false} hop={[sweet + 0.1, land - 0.56, til + 0.2]} high={t > off - 0.1 && t < land + 0.1 ? 150 : 28} on={[[sweet + 0.18, sweet + 0.5], [til + 0.18, til + 0.5]]} mood={[[0, 'happy'], [sweet, 'laugh'], [land, 'proud'], [meenu, 'happy']]} shoes={t > off && t < land} />
      <Say t={t} at={[sweet, box - 0.05]} x={1075} y={425} to={[930, 290]} text="मिठाई!" size={84} />
      <Say t={t} at={[til, meenu]} x={700} y={300} to={[580, 430]} text="तिल!" size={76} />
      <Who t={t} name="meenu" x={330} mood={[[0, 'happy'], [meenu, 'wow'], [one, 'laugh']]} look={[[0, 'right'], [meenu, 'up'], [one, 'right']]} hold={[[0, ''], [one, 'laddoo']]} holdW={96} hop={one + 0.4} high={50} />
      {t > one - 0.45 && t < one && <Thing t={t} id="laddoo" x={mix(470, 428, fall)} y={mix(400, 760, fall) - Math.sin(fall * Math.PI) * 40} w={96} shade={0} still />}
      <Who t={t} name="dada" x={860} mood={[[0, 'think'], [sweet, 'laugh'], [meenu, 'happy']]} look={[[0, 'up'], [box, 'left']]} />
      <Animal t={t} id="dog_sit" x={690} flip hop={one + 0.5} />
    </Shop>
  );
};

/** the three sweets on the tray; each one flies away over the small sign's head */
const Fly: React.FC<{t: number; a: number; from: [number, number]; to: [number, number]; children: React.ReactNode}> = ({t, a, from, to, children}) => {
  const q = pr(t, a, a + 0.6);
  return t > a + 0.95 ? null : <g transform={`translate(${mix(from[0], to[0], q)} ${mix(from[1], to[1], q) - Math.sin(q * Math.PI) * 130}) rotate(${Math.sin(q * Math.PI) * 24}) scale(${1 - pr(t, a + 0.55, a + 0.95)})`}>{children}</g>;
};
const S9: React.FC<P> = ({t}) => {
  useLetters();
  const first = wd(9, 'सबसे'), hush = wd(9, 'चुप'), b = wd(9, 'बर्फ़ी'), p = wd(9, 'पेड़ा'), w = wd(9, 'भौं'), X = 520;
  return (
    <Shop t={t} box={false} dusk={0.45} shots={[[L(9) - 1, 1000, 620, 1.2], [L(9) + 1, 940, 640, 1.3], [first + 0.2, 640, 780, 1.7], [hush + 0.3, 660, 740, 1.6], [b, 720, 640, 1.45], [p, 880, 680, 1.45], [w, 1120, 740, 1.5], [LE(9) + 0.3, 1000, 740, 1.4]]} seller={{x: 1080, mood: 'happy', look: 'left', talk: [[b + 0.5, b + 0.8]]}}>
      <Act t={t} x={X} y={TOP + 6} w={330} h={70} shade={0.5}><Plate w={330} /></Act>
      <Who t={t} name="dada" x={800} flip mood={[[0, 'happy'], [b + 0.6, 'laugh']]} look={[[0, 'right'], [b, [X, 600]]]} talk={[b, b + 0.5]} />
      <Who t={t} name="meenu" x={1080} flip mood={[[0, 'happy'], [p + 0.4, 'laugh']]} look={[[0, 'right'], [p, [X, 600]]]} talk={[p, p + 0.4]} />
      <Animal t={t} id={[[0, 'dog_sit'], [w, 'dog_tilt'], [w + 0.5, 'dog_sit']]} x={1390} flip hop={[w, w + 1]} high={50} />
      <Matra t={t} walk={[[L(9) - 0.3, 760], [L(9) + 0.8, X]].map(([a, x]) => [a, x, G] as [number, number, number])} hush={[hush - 0.15, LE(9) + 2]} mood={[[0, 'happy'], [first, 'proud'], [hush - 0.1, 'wow'], [w, 'worry']]} look={[[0, 'up'], [b + 0.3, 'right'], [p - 0.1, 'up'], [p + 0.3, 'right'], [w, 'up']]} hop={first + 0.2} high={40} />
      <Fly t={t} a={b + 0.25} from={[X - 95, TOP - 12]} to={[800, 556]}><Barfi /></Fly>
      <Fly t={t} a={p + 0.15} from={[X, TOP - 12]} to={[1080, 742]}><Peda /></Fly>
      <Fly t={t} a={w + 0.3} from={[X + 95, TOP - 12]} to={[1330, 900]}><Biscuit /></Fly>
      <Say t={t} at={[b, b + 0.85]} x={980} y={390} to={[850, 540]} text="बर्फ़ी!" size={60} />
      <Say t={t} at={[p, p + 0.75]} x={1270} y={600} to={[1120, 735]} text="पेड़ा!" size={60} />
      <Say t={t} at={[w, LE(9) + 0.1]} x={1230} y={700} to={[1340, 840]} text="भौं!" size={60} />
    </Shop>
  );
};

/** the jalebi as a wheel: x, y = where it touches the ground */
const Wheel: React.FC<{t: number; x: number; y: number; w: number; a?: number}> = ({x, y, w, a = 0}) => (
  <g>
    <ellipse cx={x} cy={y} rx={w * 0.34} ry={w * 0.05} fill="#2b2352" opacity={0.28} />
    <g transform={`translate(${x} ${y - w * 0.43}) rotate(${a}) translate(0 ${w * 0.43})`}><Thing t={0} id="jalebi" x={0} y={0} w={w} shade={0} still /></g>
  </g>
);
const Arch: React.FC<{t: number; front?: boolean}> = ({front}) => (
  <g {...K}>
    {front ? <rect x={1420} y={560} width={44} height={430} rx={8} fill="#d8783f" /> : <rect x={1180} y={540} width={40} height={400} rx={8} fill="#b55f2f" />}
    {front && <path d="M1160 560Q1322 360 1484 560L1462 590Q1322 430 1182 570Z" fill="#ffc23d" />}
    {front && [1214, 1268, 1322, 1376, 1430].map((x, i) => <circle key={x} cx={x} cy={[512, 480, 468, 480, 512][i]} r={13} fill={['#ff7d6b', '#fff', '#68c466', '#fff', '#ff7d6b'][i]} strokeWidth={3} />)}
  </g>
);
const S10: React.FC<P> = ({t}) => {
  useLetters();
  const me = wd(10, 'मैं'), ask = wd(10, 'अब'), one = wd(10, 'एक'), jal = wd(10, 'जलेबी'), big = wd(10, 'बड़ी'), home = LE(10) + 0.45;
  if (t > home) {
    // the sign walks ahead, stops at the gate, lets the jalebi through and then goes in
    const at = home + 1.5, go = home + 1.65, J = mix(mix(330, 850, pr(t, home - 0.3, at)), 1625, pr(t, go, go + 1.35));
    return (
      <Stage t={t} place="market" h={H} dusk={0.5} shots={[[home - 1, 760, 700, 1.3], [at, 1080, 700, 1.3], [go + 1.2, 1300, 720, 1.4], [go + 3, 1330, 740, 1.5]]}>
        <Glow x={310} y={560} r={330} c="#ffcf6b" o={0.6} /><Glow x={1560} y={560} r={360} c="#ffcf6b" o={0.6} />
        <Sparks t={t} n={12} x={620} y={60} w={640} h={260} r={13} />
        <Arch t={t} />
        <Wheel t={t} x={J} y={975} w={330} a={((J - 330) / 142) * 57.3} />
        <Arch t={t} front />
        <Matra t={t} walk={[[home - 0.3, 640, 1010], [at - 0.2, 1100, 1010], [go + 1.35, 1100, 1010], [go + 2, 1325, 1000]]} hop={go + 2.1} high={50} mood={[[0, 'laugh'], [at, 'happy'], [go + 2, 'laugh']]} look={[[0, 'left'], [at, 'left'], [go + 0.4, 'right'], [go + 1.9, 'me']]} />
      </Stage>
    );
  }
  const down = pr(t, L(10) - 0.2, L(10) + 1.1) * 380 - pr(t, me + 0.2, me + 0.9, back) * 330 + pr(t, home - 0.5, home - 0.02, (x) => x * x) * 1060,
    hopUp = jal + 0.95;
  return (
    <g>
      <Shop t={t} box={false} dusk={0.45} shots={[[L(10) - 1, 900, 640, 1.2], [ask, 640, 800, 1.5], [one - 0.2, 760, 680, 1.35], [jal, 740, 640, 1.4], [hopUp, 720, 540, 1.6], [home, 720, 530, 1.7]]} seller={{x: 1060, mood: [[0, 'sleepy'], [me, 'wow'], [one, 'sly'], [jal, 'laugh']], look: [[0, 'down'], [me, 'left']], hop: jal, high: 30}}>
        <Act t={t} x={760} y={TOP + 6} w={430} h={70} shade={0.5}><Plate w={430} /></Act>
        <g transform={`translate(760 ${TOP - 8})`}>
          {t > jal - 0.12 && <Act t={t} x={0} y={0} w={360} h={310} hop={[jal + 0.1, big]} high={34} shade={0}><Wheel t={t} x={0} y={0} w={360} a={sn(t, 1.6) * 5} /></Act>}
        </g>
        {/* the cloth that hid it */}
        {t < jal + 0.6 && t > me - 0.2 && (
          <g transform={`translate(${760 + pr(t, jal - 0.15, jal + 0.45) * 500} ${TOP - 4 - pr(t, jal - 0.15, jal + 0.45) * 420}) rotate(${pr(t, jal - 0.15, jal + 0.45) * 50})`} {...K}>
            <path d={`M-200 0Q-190 -170 -96 -262Q0 ${-330 + sn(t, 1.2) * 5} 100 -258Q190 -170 200 0Q160 -20 130 0Q90 -20 60 0Q20 -20 -10 0Q-50 -20 -80 0Q-120 -20 -140 0Q-170 -18 -200 0Z`} fill="#8fd3f0" />
            <path d="M-120 -40Q-110 -160 -60 -220M70 -40Q80 -150 40 -230" fill="none" stroke="#5aa9cf" />
          </g>
        )}
        <Sparks t={t} n={t > jal + 0.2 ? 9 : 0} x={540} y={270} w={440} h={330} r={20} />
        <Matra t={t} walk={[[hopUp - 0.6, 430, G], [hopUp, 490, TOP + 4]]} shoes hush={[L(10) - 3, ask - 0.1]} hop={[me, jal + 0.02, hopUp - 0.56, big + 0.1, big + 0.7]} high={60} mood={[[0, 'worry'], [ask, 'think'], [one, 'worry'], [jal + 0.1, 'shock'], [big, 'laugh']]} look={[[0, 'up'], [one, 'right'], [jal, 'right']]} talk={[ask, me + 0.5]} />
        <Say t={t} at={[ask, one - 0.15]} x={640} y={830} to={[470, 930]} text="अब मैं?" size={60} />
      </Shop>
      <g {...K} strokeWidth={6}>
        {[...Array(18)].map((_, i) => <rect key={i} x={-20} y={down - (i + 1) * 64} width={1960} height={66} fill={i % 2 ? '#7f93a8' : '#93a7bb'} />)}
        <rect x={-20} y={down - 8} width={1960} height={24} rx={8} fill="#ffc23d" />
      </g>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#ffc23d', 900, 560]},
  {C: S3, from: ['#38a89d', 760, 420]},
  {C: S4, k: 'cut'},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#4fb4ea', 960, 400]},
  {C: S7, k: 'cut'},
  {C: S8, k: 'cut'},
  {C: S9, from: ['#b68cf0', 900, 640]},
  {C: S10, k: 'dis'},
];
