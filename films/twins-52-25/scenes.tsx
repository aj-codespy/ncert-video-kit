// "Why Is 52 Not the Same as 25?" Ten laddoos = one box; the slip is ONE drawing that is turned by half a turn.
import React from 'react';
import {L, LE, Poof, back, cl, fontFamily, mix, pr, sn, wd, type Scene} from '@kit';
import {Act, Animal, Petals, Puffs, Say, Stage, Thing, Toon, Who, ease} from '@class1';

const INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

// ---- digits of straight strokes: a 5 and a 2 look the same upside down
const DIG: Record<string, string> = {'0': 'M0 0H1V2H0Z', '1': 'M.9 0V2', '2': 'M0 0H1V1H0V2H1', '5': 'M1 0H0V1H1V2H0'};
/** a number, x = its middle, y = its bottom, h = its height; hot = which digit glows; show = pops in */
const Num: React.FC<{t: number; n: string; x: number; y: number; h: number; c?: string; show?: number; hop?: number[]}> = ({t, n, x, y, h, c = '#2c4a8a', show = -9, hop = []}) => {
  const k = pr(t, show, show + 0.35, back);
  return t < show ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {n.split('').map((d, i) => {
        const q = (t - (hop[i] ?? -9)) / 0.45,
          up = q > 0 && q < 1 ? 4 * q * (1 - q) * h * 0.25 : 0;
        return (
          <g key={i} transform={`translate(${(i - (n.length - 1) / 2) * h * 0.72 - h * 0.21} ${-h * 0.92 - up}) scale(${h * 0.42})`} fill="none" strokeLinejoin="round" strokeLinecap="round">
            <path d={DIG[d]} stroke="#fff" strokeWidth={0.56} />
            <path d={DIG[d]} stroke={c} strokeWidth={0.3} />
          </g>
        );
      })}
    </g>
  );
};

/** the order slip, drawn the right way up (laddoo on top, 25 under it), middle at 0,0. turn = 180 is how it hangs in the shop */
const Slip: React.FC<{t: number; turn?: number; s?: number; hop?: number[]}> = ({t, turn = 180, s = 1, hop = []}) => (
  <g transform={`rotate(${turn}) scale(${s})`}>
    <path d="M-88 -118H88V104l-22 14l-22 -14l-22 14l-22 -14l-22 14l-22 -14l-22 14l-22 -14Z" fill="#fffaf0" {...K} />
    <path d="M-70 4H70" stroke="#f0a9a0" strokeWidth={4} strokeDasharray="10 8" />
    <circle cx={0} cy={-104} r={7} fill="#c9b48d" />
    <Thing t={t} id="laddoo" x={0} y={-6} w={88} shade={0} still />
    <Toon t={t} x={0} y={-58} w={62} mood="happy" look="me" />
    <Num t={t} n="25" x={0} y={98} h={84} hop={hop} />
  </g>
);

// ---- a box of ten: two rows of five. x = its middle, y = its bottom
const cell = (w: number, i: number) => [(-2 + (i % 5)) * w * 0.185, -w * 0.03 - (1 - Math.floor(i / 5)) * w * 0.185] as const;
const BH = 0.44;
const Box: React.FC<{t: number; x: number; y: number; w?: number; n?: number; at?: (i: number) => number; hop?: number | number[]; show?: number; c?: string; s?: number}> = ({t, x, y, w = 190, n = 10, at, hop, show, c = '#ff8a73', s}) => (
  <Act t={t} x={x} y={y} w={w} h={w * BH} hop={hop} high={w * 0.2} show={show} shade={0} s={s}>
    <rect x={-w / 2} y={-w * BH} width={w} height={w * BH} rx={w * 0.05} fill={c} {...K} />
    <rect x={-w * 0.465} y={-w * BH + w * 0.03} width={w * 0.93} height={w * 0.38} rx={w * 0.03} fill="#fff3dc" />
    {[...Array(n)].map((_, i) => {
      const [dx, dy] = cell(w, i);
      return at && t < at(i) ? null : <Thing key={i} t={t} id="laddoo" x={dx} y={dy} w={w * 0.175} shade={0} still />;
    })}
  </Act>
);
/** a laddoo that flies in a bow from a to b, and stays there */
const Fly: React.FC<{t: number; a: number; d?: number; from: readonly [number, number]; to: readonly [number, number]; w: number; h?: number; stay?: boolean; size?: number; children?: React.ReactNode}> = ({t, a, d = 0.5, from, to, w, h = 130, stay = true, children}) => {
  const q = cl((t - a) / d);
  if (t < a || (!stay && q >= 1)) return null;
  return (
    <g transform={`translate(${mix(from[0], to[0], q)} ${mix(from[1], to[1], q) - 4 * q * (1 - q) * h})`}>
      {children ?? <Thing t={t} id="laddoo" x={0} y={0} w={w} shade={0} still />}
    </g>
  );
};

// ---- the shop: counter, slip on its stand, the door on the right, the stool with the plate
const TOP = 630; // the counter top
const BX = [[860, TOP], [1060, TOP], [860, TOP - 84], [1060, TOP - 84], [860, TOP - 168]] as const;
const LX = (i: number) => 1184 + i * 36;
const PLATE = [1654, 962] as const;
const onPlate = (i: number) => [PLATE[0] - 30 + i * 30, PLATE[1]] as const;
const Wall: React.FC = () => (
  <g>
    <path d="M1700 -120H2200V1010H1700Z" fill="#f3e0b8" />
    <path d="M1700 -120V1010" stroke="#b98a4a" strokeWidth={6} />
    <path d="M1700 985H2200V1012H1700Z" fill="#8a5630" />
    <path d="M1728 300Q1728 232 1830 190Q1932 232 1932 300V1010H1728Z" fill="#b98a4a" stroke={INK} strokeWidth={5} />
    <path d="M1744 308Q1744 250 1830 214Q1916 250 1916 308V1010H1744Z" fill="#4a2c20" />
  </g>
);
const Leaf: React.FC = () => (
  <g {...K}>
    <path d="M1766 312Q1766 262 1840 226Q1916 258 1916 312V1012H1766Z" fill="#3d9a8b" />
    <path d="M1784 330Q1790 290 1840 262Q1892 288 1898 330V560H1784ZM1784 640H1898V980H1784Z" fill="#56b5a4" strokeWidth={3} />
    <rect x={1790} y={580} width={102} height={34} rx={8} fill="#f0c04a" strokeWidth={4} />
    <path d="M1804 597H1878" strokeWidth={9} />
    <circle cx={1780} cy={700} r={9} fill="#f0c04a" strokeWidth={4} />
  </g>
);
const Shop: React.FC<{t: number; shots: [number, number, number, number][]; knocks?: number[]; behind?: React.ReactNode; plate?: number; slip?: boolean; hop?: number[]; door?: React.ReactNode; children?: React.ReactNode}> = ({t, shots, knocks, behind, plate = 0, slip = true, hop, door, children}) => (
  <Stage t={t} place="sweetshop" shots={shots} knocks={knocks} behind={behind}>
    <Wall />
    {door}
    <Leaf />
    <Thing t={t} id="stool" x={PLATE[0]} y={1052} w={104} />
    <Thing t={t} id="plate" x={PLATE[0]} y={970} w={128} shade={0} still />
    {[...Array(plate)].map((_, i) => <Thing key={i} t={t} id="laddoo" x={onPlate(i)[0]} y={onPlate(i)[1]} w={36} shade={0} still />)}
    <g {...K}>
      <path d="M1370 632Q1420 600 1470 632Z" fill="#c9802f" />
      <path d="M1420 614V596" strokeWidth={10} stroke="#e0a63a" />
    </g>
    {slip && <g transform={`translate(1420 490) rotate(${sn(t, 3.7) * 1.6 + 9 * Math.exp(-t * 1.6) * Math.cos(t * 8)} 0 120)`}><Slip t={t} hop={hop} /></g>}
    {children}
  </Stage>
);
const Loose: React.FC<{t: number; n: number; from?: number; hop?: (i: number) => number}> = ({t, n, from = 0, hop}) => (
  <g>{[...Array(n)].map((_, i) => (i < from ? null : <Thing key={i} t={t} id="laddoo" x={LX(i)} y={TOP + 2} w={36} shade={0} hop={hop?.(i)} high={34} />))}</g>
);
const Boxes: React.FC<{t: number; n: number; hop?: (i: number) => number}> = ({t, n, hop}) => <g>{BX.slice(0, n).map(([x, y], i) => <Box key={i} t={t} x={x} y={y} hop={hop?.(i)} />)}</g>;

const S0: React.FC<{t: number}> = ({t}) => {
  const five = wd(0, 'five'), two = wd(0, 'two'), sings = wd(0, 'sings'), ft = wd(0, 'Fifty-two'), party = wd(0, 'party');
  return (
    <Shop t={t} shots={[[0, 1420, 480, 2], [sings - 0.25, 1420, 490, 2], [ft - 0.3, 1290, 540, 1.3], [LE(0), 1180, 520, 1.35]]} hop={[two, five, ft]}
      behind={<Who t={t} name="baker" x={1000} y={1050} mood={[[0, 'happy'], [ft, 'proud'], [party, 'laugh']]} talk={[[0.4, 2.2], [ft, LE(0)]]} dance={[sings - 0.6, LE(0) + 0.6]} />}
      door={<Who t={t} name="dada" walk={[[-0.3, 1765, 1016], [1.5, 1860, 1012], [1.6, 1860, 1012], [3, 2300, 1012]]} />}>
      <Puffs t={t} at={[sings - 0.5, party]} x={1130} y={330} text="note" size={60} />
      <Petals t={t} a={party} x={1000} y={360} kind="paper" />
    </Shop>
  );
};

const S1: React.FC<{t: number}> = ({t}) => {
  const fast = wd(1, 'packs') - 0.1, two = wd(1, 'Two'), five = wd(1, 'five'), there = wd(1, 'There');
  const at = (i: number) => (i < 10 ? fast + i * 0.1 : i < 20 ? two + 0.1 + (i - 10) * 0.085 : five - 0.15 + (i - 20) * 0.13);
  const to = (i: number): [number, number] => (i < 20 ? [BX[Math.floor(i / 10)][0] + cell(190, i % 10)[0], TOP + cell(190, i % 10)[1]] : [LX(i - 20), TOP + 2]);
  return (
    <Shop t={t} shots={[[L(1) - 1, 1040, 540, 1.5], [two, 1020, 560, 1.75], [five, 1130, 560, 1.75], [there, 1040, 600, 1.2], [LE(1) + 0.5, 1040, 600, 1.12]]}
      behind={<Who t={t} name="baker" x={1000} y={1050} mood={[[0, 'think'], [two, 'happy'], [there, 'proud']]} look={[[0, 'down'], [there, 'me']]} talk={[there, LE(1)]} hop={there} high={40} shake={[fast, fast + 0.8, two + 0.5]} />}>
      <Box t={t} x={BX[0][0]} y={TOP} at={(i) => at(i) + 0.44} />
      <Box t={t} x={BX[1][0]} y={TOP} at={(i) => at(i + 10) + 0.44} />
      {[...Array(25)].map((_, i) => <Fly key={i} t={t} a={at(i)} d={0.45} from={[i % 2 ? 1262 : 742, 480]} to={to(i)} w={i < 20 ? 33 : 36} stay={i >= 20} h={110} />)}
      <Who t={t} name="joy" walk={[[five, 120], [there + 0.2, 560]]} mood="wow" look={[960, 560]} />
      <Who t={t} name="meenu" walk={[[five - 0.3, 2100], [there, 1530]]} mood="happy" look={[1000, 560]} flip />
    </Shop>
  );
};

const S2: React.FC<{t: number}> = ({t}) => {
  const ten = wd(2, 'Ten'), tw = wd(2, 'twenty'), but = wd(2, 'But'), only = wd(2, 'only'), tf = wd(2, 'twenty-five');
  return (
    <Shop t={t} shots={[[L(2) - 1, 1180, 600, 1.35], [ten, 1060, 520, 1.6], [tw, 1120, 520, 1.6], [but, 1240, 530, 1.5], [LE(2), 1290, 520, 1.55]]} hop={[tf + 0.7, tf + 0.5]}
      behind={<Who t={t} name="baker" x={1000} y={1050} mood={[[0, 'proud'], [but, 'think'], [tf, 'worry']]} look={[[0, 'me'], [ten, 'down'], [but, [1530, 600]]]} />}>
      <Boxes t={t} n={2} hop={(i) => [ten, tw][i]} />
      <Loose t={t} n={5} hop={(i) => only + i * 0.11} />
      <Num t={t} n="10" x={BX[0][0]} y={500} h={92} c="#ef4f5f" show={t < tw ? ten : 99} />
      <Num t={t} n="20" x={BX[1][0]} y={500} h={92} c="#ef4f5f" show={t < only ? tw : 99} />
      <Num t={t} n="25" x={1170} y={505} h={130} c="#ef4f5f" show={tf} />
      <Who t={t} name="meenu" x={1535} pose={[[0, 'stand'], [ten - 0.4, 'point'], [but, 'stand']]} flip mood={[[0, 'happy'], [but, 'worry']]} look={[[0, [1000, 560]], [but, [1180, 430]]]} talk={[[ten, tw + 0.5], [but, LE(2)]]} />
      <Who t={t} name="joy" x={560} mood={[[0, 'wow'], [but, 'sad']]} look={[1000, 560]} pose={[[0, 'stand'], [but, 'think']]} />
    </Shop>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const sw = wd(3, 'five', 2), same = wd(3, 'Same'), joy = wd(3, "Joy's"), tum = wd(3, 'tummy'), not = wd(3, 'not');
  const q = pr(t, sw - 0.25, sw + 0.4), arc = Math.sin(q * Math.PI) * 120, j = sn(t, 1.3) * 8;
  return (
    <Shop t={t} knocks={[tum + 0.1]} shots={[[L(3) - 1, 1000, 440, 1.5], [same, 1000, 440, 1.62], [joy - 0.25, 1000, 440, 1.62], [joy - 0.25, 610, 760, 1.7], [not, 580, 800, 2], [LE(3) + 0.5, 580, 800, 2]]}
      behind={<Who t={t} name="baker" x={1000} y={1050} mood={[[0, 'happy'], [same, 'proud']]} look={[[0, 'left'], [sw, 'right'], [same, 'me']]} talk={[L(3), same + 0.6]} hop={same} high={40} />}>
      <Boxes t={t} n={2} />
      <Loose t={t} n={5} />
      <Num t={t} n="2" x={mix(745, 1275, q)} y={470 - arc + j} h={170} c="#ef4f5f" show={L(3) + 0.1} />
      <Num t={t} n="5" x={mix(1275, 745, q)} y={470 + arc * 0.7 - j} h={170} c="#2f8fd0" show={wd(3, 'five') - 0.1} />
      <Who t={t} name="joy" x={560} shake={[tum, not]} mood={[[0, 'think'], [tum, 'shock'], [not, 'worry']]} look={[[0, [1000, 400]], [tum, 'down']]} />
      <Who t={t} name="meenu" x={1535} flip mood={[[0, 'think'], [same, 'cross']]} look={[1000, 400]} />
      {t > tum && t < tum + 1.6 && [0, 1, 2].map((i) => { const u = ((t - tum) * 1.6 + i / 3) % 1; return <ellipse key={i} cx={560} cy={812} rx={22 + u * 36} ry={18 + u * 30} fill="none" stroke="#ef4f5f" strokeWidth={7 * (1 - u) + 1} opacity={1 - u} />; })}
      <Say t={t} at={[not - 0.1, LE(3) + 0.9]} x={830} y={745} to={[566, 812]} text="No." size={74} />
    </Shop>
  );
};

// ---- the two houses. Base at y 890; the tens' house has `fl` floors, the ones' house is next door
const BASE = 890, FH = 112, TX = 740, OX = 1110;
const boxIn = (i: number) => [TX, BASE - 8 - i * FH] as const;
const oneIn = (i: number) => [OX - 116 + i * 58, BASE - 12] as const;
const House: React.FC<{x: number; w: number; h: number; c: string; roof: string; name: string; draw: number; fill: number; sign: number}> = ({x, w, h, c, roof, name, draw, fill, sign}) => (
  <g transform={`translate(${x} ${BASE})`} strokeLinejoin="round">
    <g opacity={fill}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={c} />
      <path d={`M${-w / 2 - 26} ${-h}L0 ${-h - 104}L${w / 2 + 26} ${-h}Z`} fill={roof} />
      <rect x={-w / 2 + 16} y={-h + 8} width={w - 32} height={h - 8} fill="#fff6e0" />
    </g>
    <path d={`M${-w / 2} 0V${-h}H${-w / 2 - 26}L0 ${-h - 104}L${w / 2 + 26} ${-h}H${w / 2}V0Z`} fill="none" stroke={fill < 1 ? '#fff' : INK} strokeWidth={fill < 1 ? 16 : 6} pathLength={1} strokeDasharray={`${draw} 2`} />
    {sign > 0 && <text y={-h - 20} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={50} fill="#fff" transform={`translate(0 ${-h - 20}) scale(${Math.max(0.01, sign)}) translate(0 ${h + 20})`}>{name}</text>}
  </g>
);
const Homes: React.FC<{t: number; fl: number; draw?: [number, number, number]; signs?: [number, number]; lift?: number; children?: React.ReactNode}> = ({t, fl, draw = [-9, -8, -7], signs = [-9, -9], lift = 0, children}) => (
  <g>
    <g transform={`translate(${TX} ${BASE}) skewX(${lift}) translate(${-TX} ${-BASE})`}>
      <House x={TX} w={290} h={FH * fl + 10} c="#ff8a73" roof="#d9483b" name="tens" draw={pr(t, draw[0], draw[0] + 0.6)} fill={pr(t, draw[2], draw[2] + 0.4)} sign={pr(t, signs[0], signs[0] + 0.35, back)} />
      {t > draw[2] && [...Array(Math.ceil(fl) - 1)].map((_, i) => i + 1 < fl && <path key={i} d={`M${TX - 129} ${BASE - (i + 1) * FH}H${TX + 129}`} stroke="#d9a06a" strokeWidth={7} />)}
    </g>
    <House x={OX} w={350} h={130} c="#6fb7f2" roof="#2f7fc4" name="ones" draw={pr(t, draw[1], draw[1] + 0.6)} fill={pr(t, draw[2], draw[2] + 0.4)} sign={pr(t, signs[1], signs[1] + 0.35, back)} />
    {children}
  </g>
);
/** the sign on the grass in front of a house */
const Card: React.FC<{t: number; x: number; n: string; show: number; c: string}> = ({t, x, n, show, c}) => t < show ? null : (
  <Act t={t} x={x} y={1036} w={120} h={136} show={show}>
    <path d="M0 0V-30" stroke={INK} strokeWidth={14} />
    <rect x={-58} y={-138} width={116} height={116} rx={18} fill="#fffaf0" {...K} />
    <Num t={t} n={n} x={0} y={-36} h={90} c={c} />
  </Act>
);
const RED = '#e0483a', BLUE = '#2f7fc4';

const S4: React.FC<{t: number}> = ({t}) => {
  const dr = wd(4, 'draws'), ho = wd(4, 'houses'), tens = wd(4, 'Tens'), only = wd(4, 'Only'), box = wd(4, 'boxes'), pl = wd(4, 'please'), loose = wd(4, 'Loose'), next = wd(4, 'next');
  return (
    <Stage t={t} place={[[0, 'sweetshop'], [ho - 0.1, 'hills']]} floor={980} shots={[[L(4) - 1, 700, 660, 1.3], [dr, 760, 680, 1.3], [tens, 860, 640, 1.2], [only, 840, 700, 1.4], [pl, 840, 720, 1.5], [next, 1000, 680, 1.25], [LE(4) + 0.5, 960, 640, 1.12]]}>
      <Homes t={t} fl={2} draw={[dr - 0.1, dr + 0.4, ho]} signs={[tens, next]}>
        {[0, 1].map((i) => <Fly key={i} t={t} a={tens + 0.15 + i * 0.35} d={0.6} from={[150, 1200]} to={boxIn(i)} w={0} h={420}><Box t={t} x={0} y={0} w={230} hop={tens + 0.7 + i * 0.35} /></Fly>)}
        {[1, 2, 3, 4].map((i) => <Fly key={i} t={t} a={wd(4, 'ones') - 0.3 + i * 0.14} d={0.6} from={[1700, 1200]} to={oneIn(i)} w={56} h={380} />)}
      </Homes>
      {t < next
        ? <Thing t={t} id="laddoo" w={72} y={960} walk={[[only - 0.3, 1480], [box - 0.05, 930], [box, 930], [pl + 0.1, 1010]]} hop={[only - 0.1, only + 0.35, loose]} high={50} shake={box} face={[[0, 'happy'], [box, 'shock'], [pl, 'sad'], [loose, 'wow']] as any} show={only - 0.3} />
        : <Fly t={t} a={next} d={0.5} from={[1010, 960]} to={oneIn(0)} w={56} h={200}><Thing t={t} id="laddoo" x={0} y={0} w={mix(72, 56, pr(t, next, next + 0.5))} shade={0} face="laugh" still /></Fly>}
      <Who t={t} name="meenu" walk={[[L(4) - 0.5, 180], [dr - 0.1, 430]]} pose={[[0, 'point'], [tens, 'stand'], [only, 'point'], [loose, 'stand']]} hold={t < only ? <g transform="translate(44 -30) rotate(-118)"><Thing t={t} id="pencil" x={0} y={0} w={30} shade={0} still /></g> : ''} mood={[[0, 'sly'], [ho, 'proud'], [only, 'cross'], [loose, 'happy']]} look={[[0, [760, 760]], [tens, 'me'], [only, [950, 920]], [loose, [1110, 800]]]} talk={[tens, LE(4)]} />
      <Who t={t} name="joy" walk={[[ho, 1900], [tens + 0.4, 1510]]} flip mood={[[0, 'wow'], [box, 'laugh']]} look={[950, 880]} />
    </Stage>
  );
};

const S5: React.FC<{t: number}> = ({t}) => {
  const two = wd(5, 'two'), five = wd(5, 'five'), ones = wd(5, 'ones'), so = wd(5, 'So'), many = wd(5, 'many'), ft = wd(5, 'fifty-two'), end = LE(5);
  const blind = pr(t, so - 0.25, so + 0.25), peep = pr(t, end + 0.7, end + 1, back) * (1 - pr(t, end + 1.5, end + 1.8));
  return (
    <Stage t={t} place="hills" floor={980} shots={[[L(5) - 1, 940, 660, 1.15], [two, 820, 700, 1.35], [five, 1040, 700, 1.35], [so, 980, 680, 1.2], [ft, 1020, 690, 1.2], [end + 1.9, 1010, 700, 1.23]]}>
      <Homes t={t} fl={2}>
        {[0, 1].map((i) => <Box key={i} t={t} x={boxIn(i)[0]} y={boxIn(i)[1]} w={230} hop={two + i * 0.3} />)}
        {[0, 1, 2, 3, 4].map((i) => <Thing key={i} t={t} id="laddoo" x={oneIn(i)[0]} y={oneIn(i)[1]} w={56} shade={0} hop={five - 0.1 + i * 0.13} high={40} />)}
        {blind > 0 && ([[TX, 258, FH * 2, RED], [OX, 318, 120, BLUE]] as const).map(([x, w, h, c], k) => (
          <g key={k} transform={`translate(${x} ${BASE - h - 2})`}>
            <rect x={-w / 2} width={w} height={h * blind} fill="#fff3dc" stroke={INK} strokeWidth={4} />
            {[...Array(Math.floor(w / 64) + 1)].map((_, i) => <rect key={i} x={-w / 2 + i * 64} width={Math.min(32, w - i * 64)} height={h * blind} fill={c} opacity={0.28} />)}
            {blind > 0.9 && <text y={h * (k ? 0.82 : 0.7)} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={(k ? 104 : 150) * (1 + 0.06 * sn(t, 0.9, k * 0.3))} fill={c} stroke="#fff" strokeWidth={14} paintOrder="stroke">?</text>}
          </g>
        ))}
        {peep > 0.02 && <g transform={`translate(${OX + 175} ${BASE - 10})`}><clipPath id="peep"><rect x={0} y={-120} width={200} height={140} /></clipPath><g clipPath="url(#peep)"><Thing t={t} id="laddoo" x={-44 + 70 * peep} y={0} w={72} shade={0} face="sly" still /></g></g>}
      </Homes>
      <Card t={t} x={TX} n="2" c={RED} show={t < so ? two : 99} />
      <Card t={t} x={OX} n="5" c={BLUE} show={t < so ? five : 99} />
      <Who t={t} name="meenu" x={430} pose={[[0, 'point'], [so, 'stand']]} mood={[[0, 'happy'], [so, 'sly']]} look={[[0, [800, 800]], [so, 'me']]} talk={[L(5), LE(5)]} />
      <Who t={t} name="joy" x={1440} pose={[[0, 'stand'], [end + 0.4, 'think']]} mood={[[0, 'happy'], [so, 'think']]} look={[[0, [1110, 800]], [so, 'up']]} />
      {t > many && <Act t={t} x={1630} y={985} w={200} h={280} show={ft - 0.5}><g transform="translate(0 -150)"><Slip t={t} s={1.15} hop={[ft + 0.3, ft]} /></g></Act>}
    </Stage>
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const five = wd(6, 'Five'), two = wd(6, 'two'), oh = wd(6, 'Oh'), much = wd(6, 'much'), full = wd(6, 'fuller');
  const at = (i: number) => five + i * 0.26;
  const fl = Math.max(2, ease([[0, 2], [at(2) - 0.1, 3], [at(3) - 0.1, 4], [at(4) - 0.1, 5]], t, 0.22));
  return (
    <Stage t={t} place="hills" floor={980} knocks={[0, 1, 2, 3, 4].map((i) => at(i) + 0.5)} shots={[[L(6) - 1, 900, 660, 1.3], [five, 860, 640, 1.25], [at(4) + 0.4, 880, 560, 1.06], [two, 1000, 640, 1.2], [oh, 1160, 540, 1.1], [LE(6) + 0.4, 1040, 560, 1.06]]}>
      <Homes t={t} fl={fl} lift={t > oh ? sn(t, 0.7) * 1.6 : 0} />
      <g transform={`translate(${TX} ${BASE}) skewX(${t > oh ? sn(t, 0.7) * 1.6 : 0}) translate(${-TX} ${-BASE})`}>
        {[0, 1, 2, 3, 4].map((i) => <Fly key={i} t={t} a={at(i)} d={0.5} from={[200, 1150]} to={boxIn(i)} w={0} h={300 + i * 70}><Box t={t} x={0} y={0} w={230} hop={i < 4 ? at(i) + 0.45 : undefined} /></Fly>)}
      </g>
      {[0, 1].map((i) => <Fly key={i} t={t} a={two - 0.35 + i * 0.3} d={0.5} from={[1500, 1150]} to={[OX - 60 + i * 120, BASE - 12]} w={0} h={300}><Thing t={t} id="laddoo" x={0} y={0} w={66} shade={0} face="laugh" dance={[oh, LE(6) + 1]} hop={full} high={30} /></Fly>)}
      <Card t={t} x={TX} n="5" c={RED} show={at(4) + 0.3} />
      <Card t={t} x={OX} n="2" c={BLUE} show={two} />
      <Who t={t} name="meenu" x={420} pose={[[0, 'stand'], [two, 'point'], [oh, 'laugh']]} mood={[[0, 'happy'], [oh, 'laugh']]} look={[700, 500]} hop={five} />
      <Who t={t} name="baker" flip walk={[[wd(6, 'ones') - 0.5, 2150], [oh, 1560]]} mood={[[0, 'happy'], [oh, 'shock'], [much, 'worry']]} look={[[0, [740, 700]], [oh, [740, 300]], [full, 'me']]} talk={[[oh, oh + 0.4], [much - 0.1, LE(6)]]} />
    </Stage>
  );
};

const roll = (t: number, x: number, y: number, a: number, r = 46) => {
  const d = Math.sin((t - a) * 5) * 70;
  return <g transform={`translate(${x + d} ${y - r}) rotate(${(d / r) * 57})`}><Thing t={t} id="laddoo" x={0} y={r} w={r * 2} shade={0} still /></g>;
};
const S7: React.FC<{t: number}> = ({t}) => {
  const he = wd(7, 'rolls'), joy = wd(7, 'Joy'), pup = wd(7, 'puppy'), pr3 = wd(7, 'rolls', 3), over = wd(7, 'over'), three = wd(7, 'Three'), back3 = wd(7, 'Three', 2), go = wd(7, 'go');
  if (t > back3 - 0.25) {
    const arm = pr(t, go + 0.45, go + 0.75) * (1 - pr(t, go + 1.0, go + 1.35));
    const gone = t > go + 0.9;
    return (
      <Shop t={t} slip shots={[[back3 - 1, 1180, 620, 1.3], [back3, 1200, 620, 1.35], [go, 1420, 680, 1.45], [LE(7) + 1, 1520, 720, 1.6]]}
        behind={<Who t={t} name="baker" x={1000} y={1050} mood="sleepy" look="down" />}>
        <Boxes t={t} n={5} />
        <Loose t={t} n={2} />
        {[0, 1, 2].map((i) => (i === 0 && gone ? null : <Fly key={i} t={t} a={Math.max(-9, back3 + 0.05 + i * 0.25)} d={0.6} from={[LX(4 - i), TOP + 2]} to={onPlate(i === 0 ? 2 : i - 1)} w={36} h={150} />))}
        {[0, 1, 2].map((i) => t < back3 + 0.05 + i * 0.25 && <Thing key={i} t={t} id="laddoo" x={LX(4 - i)} y={TOP + 2} w={36} shade={0} still />)}
        {arm > 0.01 && (
          <g transform={`translate(${(1 - arm) * 130} 0)`}>
            <clipPath id="arm"><rect x={1500 - (1 - arm) * 130} y={700} width={268} height={400} /></clipPath>
            <g clipPath="url(#arm)" {...K} strokeWidth={4}>
              <path d="M1900 880L1722 922V960L1900 940Z" fill="#f8e6ab" />
              <path d="M1726 922Q1690 916 1676 940Q1676 966 1700 964L1726 960Z" fill="#cf8a5c" />
              {gone && <Thing t={t} id="laddoo" x={1684} y={966} w={36} shade={0} still />}
            </g>
          </g>
        )}
        <Who t={t} name="meenu" x={1535} s={0.98} flip mood="happy" look={[1050, 500]} />
      </Shop>
    );
  }
  const turn = 180 * pr(t, pr3 - 0.1, pr3 + 0.5) + 180 * pr(t, over + 0.15, over + 0.6);
  const seated = t > L(7);
  return (
    <Stage t={t} place="kitchen" knocks={[three + 0.1, three + 0.45, three + 0.8]} shots={[[L(7) - 1, 800, 560, 1.3], [he, 660, 620, 1.35], [joy, 1060, 660, 1.32], [pup - 0.1, 940, 700, 1.28], [over + 0.3, 950, 700, 1.3], [three, 900, 680, 1.15], [back3, 900, 680, 1.2]]}
      behind={<g>
        <Who t={t} name="baker" x={620} y={1150} mood={[[0, 'think'], [he, 'happy'], [pup, 'laugh'], [three, 'worry']]} look={[[0, 'down'], [pup, [960, 900]], [three, 'down']]} dance={[he, three]} />
        <Who t={t} name="joy" x={1260} y={1060} mood={[[0, 'happy'], [joy, 'think'], [pup, 'laugh'], [three, 'proud']]} look={[[0, 'left'], [joy, 'down'], [pup, [960, 900]]]} dance={[joy, three]} />
      </g>}>
      <path d="M-200 1034H2200V1400H-200Z" fill="#ecd3b2" />
      <path d="M-200 1034H2200" stroke="#8a5630" strokeWidth={12} />
      <path d="M-200 1096H2200M200 1034L120 1200M700 1034L670 1200M1200 1034L1230 1200M1700 1034L1790 1200" stroke="#d6b58c" strokeWidth={4} />
      <ellipse cx={620} cy={872} rx={210} ry={22} fill="#fff" opacity={0.9} />
      <ellipse cx={1260} cy={872} rx={190} ry={20} fill="#fff" opacity={0.9} />
      {t < three && seated && roll(t, 620, 876, he)}
      {t < three && t > joy - 0.3 && roll(t, 1260, 876, joy, 38)}
      {[0, 1, 2].map((i) => <Box key={i} t={t} x={460 + i * 440} y={925} w={330} show={three - 0.05 + i * 0.35} at={(j) => three + 0.1 + i * 0.35 + j * 0.03} c={['#ff8a73', '#ff8a73', '#ff8a73'][i]} />)}
      {t > joy && t < three + 0.5 && (
        <g transform={`translate(${mix(1900, 960, pr(t, joy + 0.5, pup - 0.1)) - 1500 * pr(t, over + 0.6, three + 0.4)} 0)`}>
          <ellipse cy={1096} rx={130} ry={14} fill="#2b2352" opacity={0.2} />
          <g transform={`rotate(${-turn + (turn > 170 && turn < 190 ? sn(t, 0.34) * 9 : 0)} 0 985)`}><Animal t={t} id="dog_run" flip x={0} y={1094} shade={0} /></g>
        </g>
      )}
    </Stage>
  );
};

/** the baker flat on the floor, in his own flour. up = he lifts his head a little */
const Flat: React.FC<{t: number; fall: number; up?: number}> = ({t, fall, up = 0}) => {
  const q = pr(t, fall, fall + 0.5, (x) => x * x);
  return (
    <g>
      <ellipse cx={780} cy={1012} rx={520} ry={62} fill="#fff" opacity={0.92} />
      <ellipse cx={640} cy={1030} rx={300} ry={44} fill="#fff" />
      <g transform={`translate(${470 - q * 60} ${1030 - q * 6}) scale(1 ${mix(1, 0.52, q)}) rotate(${90 * q - up * 12})`}>
        <Who t={t} name="baker" x={0} y={0} shade={q > 0.1 ? 0 : 1} talk={[L(8), L(8) + 0.8]} mood={[[-20, 'proud'], [fall - 0.5, 'worry'], [fall, 'shock'], [fall + 0.7, 'sleepy'], [L(9), 'shock'], [LE(9), 'sleepy']]} />
      </g>
      <Poof t={t} a={fall + 0.45} x={760} y={1000} r={60} n={16} c="#ffffff" />
      <Poof t={t} a={fall + 0.5} x={1000} y={1010} r={44} n={12} c="#ffffff" seed={3} />
    </g>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const ft = wd(8, 'Fifty-two'), lies = wd(8, 'lies'), me = wd(8, 'Meenu'), slip = wd(8, 'slip'), why = wd(8, 'Why'), head = wd(8, 'head');
  return (
    <Shop t={t} plate={t < me ? 2 : 1} knocks={[lies + 0.5]} shots={[[L(8) - 1, 1040, 520, 1.5], [ft + 0.6, 1040, 520, 1.45], [lies - 0.1, 880, 660, 1.12], [me - 0.2, 880, 660, 1.15], [me - 0.2, 1400, 620, 1.5], [slip, 1420, 560, 1.7], [why + 0.3, 1420, 520, 2], [LE(8), 1420, 530, 2]]}>
      <Boxes t={t} n={5} hop={(i) => ft - 0.15 + i * 0.07} />
      <Loose t={t} n={2} hop={(i) => ft + 0.3 + i * 0.1} />
      <Num t={t} n="52" x={1200} y={440} h={150} c="#ef4f5f" show={t < me - 0.2 ? ft : 99} />
      <Petals t={t} a={ft} x={1040} y={400} kind="paper" />
      <Flat t={t} fall={lies} />
      <Who t={t} name="joy" x={225} mood={[[0, 'laugh'], [lies, 'shock']]} look={[700, 980]} />
      <Who t={t} name="meenu" x={1560} flip a={-16 * pr(t, slip, slip + 0.5)} pose={[[0, 'stand']]} mood={[[0, 'laugh'], [me, 'happy'], [slip, 'think'], [why, 'wow']]} look={[1420, 440]} talk={[why, LE(8)]} />
      <Animal t={t} id={[[0, 'dog_sit'], [slip, 'dog_tilt']]} x={1290} y={1050} />
      {t > head - 0.3 && <Puffs t={t} at={[head - 0.2, head + 0.6]} x={1530} y={440} text="?" />}
    </Shop>
  );
};

/** Meenu with the slip in her hand; turn = the slip's angle */
const WithSlip: React.FC<{t: number; turn: number; s?: number} & any> = ({t, turn, s = 1.2, ...p}) => (
  <Who t={t} name="meenu" hold={<g transform="translate(92 -84)"><Slip t={t} turn={turn} s={s} /></g>} {...p} />
);
const S9: React.FC<{t: number}> = ({t}) => {
  const turns = wd(9, 'turns'), round = wd(9, 'round'), tf = wd(9, 'Twenty-five'), it = wd(9, 'It'), down = wd(9, 'down'), whole = wd(9, 'whole');
  const up = pr(t, down, down + 0.3) * (1 - pr(t, whole + 0.3, whole + 0.5));
  return (
    <Shop t={t} plate={1} slip={false} knocks={[whole + 0.5]} shots={[[L(9) - 1, 1430, 590, 1.9], [tf, 1420, 580, 2], [it - 0.2, 1420, 580, 2], [it - 0.2, 940, 640, 1.1], [LE(9) + 0.5, 920, 660, 1.16]]}>
      <Boxes t={t} n={5} />
      <Loose t={t} n={2} />
      <Flat t={t} fall={-5} up={up} />
      <Poof t={t} a={whole + 0.5} x={1060} y={1000} r={46} n={12} c="#ffffff" />
      <Who t={t} name="joy" x={225} mood="shock" look={[[0, 'right'], [down, [960, 520]]]} hop={it} high={50} />
      <WithSlip t={t} x={1345} turn={180 + 180 * pr(t, turns - 0.05, round + 0.35, back)} mood={[[0, 'think'], [tf, 'shock'], [it, 'wow']]} look={[[0, 'right'], [it, [960, 520]]]} talk={[tf, tf + 0.7]} />
      <Animal t={t} id="dog_tilt" x={1510} y={1055} flip />
    </Shop>
  );
};

// ---- the last picture: the door, close. Its moustache is drawn here
const Moustache: React.FC<{t: number; chew: boolean; crumbs: number}> = ({t, chew, crumbs}) => (
  <g transform={`translate(0 ${chew ? Math.abs(sn(t, 0.5)) * 9 : 0}) rotate(${chew ? sn(t, 0.5) * 4 : 0})`}>
    <path d="M0 -12C-26 -52 -96 -62 -150 -14C-172 6 -196 2 -204 -18C-214 24 -170 50 -124 40C-76 46 -28 40 0 14C28 40 76 46 124 40C170 50 214 24 204 -18C196 2 172 6 150 -14C96 -62 26 -52 0 -12Z" fill="#fff" stroke="#7a6a66" strokeWidth={6} strokeLinejoin="round" />
    <path d="M-28 -12Q-80 -24 -130 8M28 -12Q80 -24 130 8M-40 14Q-80 16 -110 22M40 14Q80 16 110 22" stroke="#cfc6c4" strokeWidth={5} fill="none" strokeLinecap="round" />
    {[[-120, 18], [-84, -14], [-52, 20], [-20, 2], [34, 18], [70, -12], [104, 20], [146, 10], [-154, 22]].map(([x, y], i) => i < crumbs && <circle key={i} cx={x} cy={y} r={9 + (i % 3) * 3} fill="#f0a52a" stroke="#b8701c" strokeWidth={3} />)}
  </g>
);
const S10: React.FC<{t: number}> = ({t}) => {
  const who = wd(10, 'who'), no = wd(10, 'Nobody'), word = wd(10, 'word'), the = wd(10, 'The'), mou = wd(10, 'moustache'), cr = wd(10, 'crumbs'), end = LE(10);
  if (t < the - 0.1)
    return (
      <Shop t={t} plate={0} slip={false} shots={[[L(10) - 1, 940, 660, 1.16], [who, 900, 680, 1.25], [no, 1180, 680, 1.25], [word, 1350, 700, 1.35], [the, 1560, 680, 1.6]]}>
        <Boxes t={t} n={5} />
        <Loose t={t} n={2} />
        <Flat t={t} fall={-5} />
        <WithSlip t={t} x={1345} s={1} turn={360} mood={[[0, 'think'], [no, 'sly']]} look={[[0, 'left'], [no - 0.2, 'down'], [word, 'right']]} />
        <Who t={t} name="joy" x={225} mood={[[0, 'worry'], [no, 'think']]} look={[[0, 'right'], [no, 'up']]} />
        {[[1640, 1066], [1690, 1060], [1728, 1036], [1716, 1066]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5 + (i % 2) * 2} fill="#f0a52a" stroke="#b8701c" strokeWidth={2} />)}
        <Animal t={t} id={[[0, 'dog_tilt'], [no, 'dog_sit']]} y={1064} walk={[[word - 0.2, 1530], [the + 0.2, 1620]]} flip={t < no} />
      </Shop>
    );
  const out = pr(t, mou - 0.1, mou + 0.25, back) * (1 - pr(t, end + 0.9, end + 1.15)),
    peek = end + 1.5;
  return (
    <Stage t={t} place="sweetshop" floor={1090} shots={[[the - 1, 960, 560, 1.05], [mou, 1010, 520, 1.3], [cr - 0.4, 1030, 500, 1.6], [end + 0.9, 1030, 500, 1.65], [peek, 900, 460, 1.25], [end + 4, 860, 440, 1.35]]}>
      <rect x={-200} y={-200} width={2400} height={1230} fill="#f3e0b8" />
      {[...Array(26)].map((_, i) => <path key={i} d={`M${-100 + i * 84} 60q42 -52 84 0q-42 44 -84 0Z`} fill="#e3bf77" stroke="#b98a4a" strokeWidth={3} />)}
      <path d="M-200 6H2200M-200 104H2200" stroke="#b98a4a" strokeWidth={9} />
      {[120, 420, 1480, 1780].map((x) => <path key={x} d={`M${x - 100} 860V330Q${x - 90} 250 ${x} 200Q${x + 90} 250 ${x + 100} 330V860Z`} fill="#f9ecd0" stroke="#d3ac68" strokeWidth={6} />)}
      <rect x={-200} y={1000} width={2400} height={300} fill="#e9d6b4" />
      <rect x={-200} y={968} width={2400} height={36} fill="#8a5630" />
      <path d="M668 1100V230Q690 130 960 40Q1290 130 1310 230V1100Z" fill="#b98a4a" stroke={INK} strokeWidth={7} />
      <path d="M700 1100V240Q720 150 960 76Q1260 150 1280 240V1100Z" fill="#4a2c20" />
      <Who t={t} name="dada" x={776} y={1330} h={1300} shade={0} peek={[peek, 999]} from="left" look={[[0, 'left'], [peek + 0.8, 'right'], [peek + 1.4, 'me']]} talk={[[peek + 0.5, peek + 1.1], [peek + 1.7, peek + 2.3]]}
        hat={<g fill="#f0a52a" stroke="#b8701c" strokeWidth={2}>{[[-40, 182], [-22, 170], [-4, 184], [16, 172], [36, 184]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5 + (i % 2) * 2} />)}</g>} />
      <g {...K} strokeWidth={7}>
        <path d="M800 1100V252Q820 170 1040 96Q1262 160 1280 252V1100Z" fill="#3d9a8b" />
        <path d="M850 400V290Q870 220 1040 166Q1212 216 1230 290V400ZM850 640H1230V1100H850Z" fill="#56b5a4" strokeWidth={4} />
        <circle cx={950} cy={320} r={30} fill="#f0c04a" /><circle cx={1130} cy={320} r={30} fill="#f0c04a" />
        <circle cx={950} cy={320} r={14} fill="#fbe08a" strokeWidth={3} /><circle cx={1130} cy={320} r={14} fill="#fbe08a" strokeWidth={3} />
        <rect x={880} y={462} width={320} height={96} rx={20} fill="#f0c04a" />
        <rect x={910} y={488} width={260} height={44} rx={14} fill="#3a1d16" strokeWidth={4} />
        <circle cx={832} cy={700} r={20} fill="#f0c04a" />
      </g>
      {out > 0.02 && <g transform={`translate(1040 512) scale(${out})`}><Moustache t={t} chew={t > mou + 0.6} crumbs={t > cr - 0.9 ? Math.ceil((t - cr + 0.9) * 9) : 0} /></g>}
      {[...Array(12)].map((_, i) => {
        const a = cr - 0.3 + i * 0.16, q = (t - a) / 0.8;
        return q > 0 && a < end + 0.9 && <circle key={i} cx={930 + ((i * 67) % 220)} cy={Math.min(1060 + (i % 3) * 8, 545 + q * q * 520)} r={6 + (i % 3) * 2} fill="#f0a52a" stroke="#b8701c" strokeWidth={2} />;
      })}
      <Thing t={t} id="stool" x={480} y={1060} w={230} />
      <Thing t={t} id="plate" x={480} y={885} w={250} shade={0} still />
      {[-50, -14, 30, 62].map((x, i) => <circle key={i} cx={480 + x} cy={866 + (i % 2) * 6} r={5 + (i % 2) * 2} fill="#f0a52a" stroke="#b8701c" strokeWidth={2} />)}
      <Animal t={t} id={[[0, 'dog_sit'], [mou, 'dog_tilt'], [cr, 'dog_sit']]} h={900} x={1480} y={1062} flip hop={mou + 0.1} high={50} />
    </Stage>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, k: 'zoom', from: ['#ffc23d', 960, 420]},
  {C: S4, from: ['#ff8a73', 700, 640]},
  {C: S5, k: 'cut'},
  {C: S6, k: 'cut'},
  {C: S7, from: ['#ffc23d', 620, 560]},
  {C: S8, k: 'cut'},
  {C: S9, k: 'zoom', from: ['#ffc23d', 960, 520]},
  {C: S10, k: 'cut'},
];
