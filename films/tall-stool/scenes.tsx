// "Who Is Taller if One of Them Stands on a Stool?" The model film of the Class 1 kit: copy its shape, not its jokes.
import React from 'react';
import {L, LE, cl, pr, sn, wd, type Scene} from '@kit';
import {Act, Animal, Change, HeightLine, Near, Petals, Puffs, Say, Stage, Thing, Who, cutAt, ease, high, tall} from '@class1';

// one size for the whole film: a grown-up is 560 high, the ground is at 940
const H = 560,
  G = 940,
  K = 780, // where Kabir stands
  T = 1080, // where Tara stands
  KS = 0.95, // Kabir is a finger smaller
  TARA = tall('tara', H),
  KABIR = tall('kabir', H) * KS;

// ---- our own props: a swing that really swings, and a shoe from the side
const Swing: React.FC<{t: number; wide?: number; children?: React.ReactNode}> = ({t, wide = 5, children}) => (
  <g transform={`rotate(${sn(t, 3.1) * wide} 1470 120)`} stroke="#5b2c17" strokeWidth={5} strokeLinejoin="round">
    <path d="M1395 120V776M1545 120V776" stroke="#9a6a3c" strokeWidth={11} />
    <rect x={1372} y={770} width={196} height={24} rx={9} fill="#ffc23d" />
    <g stroke="none">{children}</g>
  </g>
);
const Shoe: React.FC<{l: number; c: string; d: string}> = ({l, c, d}) => (
  <g transform={`translate(${-l / 2} 0)`} stroke="#5b2c17" strokeWidth={7} strokeLinejoin="round">
    <path d="M26 -140V-200H108V-140Z" fill="#c98455" />
    <rect x={18} y={-176} width={98} height={44} rx={14} fill="#fff" />
    <path d={`M4 -150H128Q140 -96 ${l * 0.62} -86Q${l} -74 ${l} -22H0Z`} fill={c} />
    <rect x={-4} y={-28} width={l + 10} height={32} rx={15} fill="#fff" />
    <path d={`M${l * 0.34} -98l34 26M${l * 0.44} -92l34 24`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
    <path d="M14 -128H112" stroke={d} strokeWidth={12} />
  </g>
);

// ---- the two towers: [thing, width, the moment it is added]
type Pile = [string, number, number][];
const add = (line: number, word: string) => wd(line, word) + 0.1;
const kabirs: Pile = [['stool', 160, -9], ['bucket', 100, add(3, 'bucket')], ['drum', 126, add(3, 'drum')], ['box', 140, L(4) + 0.5], ['gift', 104, L(4) + 1.5]];
const taras: Pile = [['books', 250, wd(2, 'Now') - 0.2], ['pillow', 190, add(3, 'pillow')], ['pot', 160, add(3, 'pot')], ['books', 160, L(4) + 1.0], ['basket', 130, L(4) + 2.0]];
const up = (p: Pile, t: number) => p.reduce((h, [id, w, a]) => h + high(id, w) * pr(t, a - 0.18, a + 0.12), 0);
const tower = (p: Pile, t: number, x: number) => {
  let y = G;
  return p.map(([id, w, a], i) => {
    const at = y;
    y -= high(id, w);
    return t < a - 0.1 ? null : <Thing key={i} t={t} id={id} w={w} x={x + (i ? sn(i, 3.3) * 9 : 0)} y={at} show={a < 0 ? undefined : a - 0.1} shade={i ? 0 : 1} still />;
  });
};
const hops = (p: Pile) => p.slice(1).map((q) => q[2] - 0.25);
const sway = (t: number, n: number) => sn(t, 2.3) * n;

/** the garden with its swing; everything else goes inside */
const Garden: React.FC<{t: number; shots: [number, number, number, number][]; knocks?: number[]; rider?: React.ReactNode; wide?: number; children?: React.ReactNode}> = ({t, shots, knocks, rider, wide, children}) => (
  <Stage t={t} place="garden" h={H} floor={G} shots={shots} knocks={knocks} front={<Near t={t} kind="flowers" side="left" />}>
    <Swing t={t} wide={wide}>{rider}</Swing>
    {children}
  </Stage>
);

const S0: React.FC<{t: number}> = ({t}) => {
  const me = wd(0, 'taller'), no = wd(0, 'No'), last = wd(0, 'swings');
  return (
    <Garden t={t} shots={[[0, 820, 620, 1.5], [no, 1000, 620, 1.5], [last - 0.3, 1120, 600, 1.25], [L(1), 1180, 580, 1.3]]} wide={t > last ? 9 : 4}>
      <Who t={t} name="kabir" s={KS} x={K} pose={[[0, 'reach'], [no + 0.6, 'stand']]} mood={[[0, 'proud'], [no, 'cross'], [last, 'wow']]} hop={[me, me + 0.55]} talk={[0.5, me + 0.5]} look={[[0, 'right'], [last, 'right']]} />
      <Who t={t} name="tara" x={T} pose={[[0, 'stand'], [no, 'reach'], [last, 'point']]} flip={[[0, true], [last, false]]} mood={[[0, 'cross'], [no, 'proud'], [last, 'wow']]} hop={[no + 0.4, no + 1]} talk={[no, no + 1.3]} />
      <Animal t={t} id={[[0, 'cat_sit'], [last, 'cat_walk'], [last + 0.8, 'cat_sit']]} x={560} hop={last} />
    </Garden>
  );
};

const S1: React.FC<{t: number}> = ({t}) => {
  const high1 = wd(1, 'tall'), down = wd(1, 'look'), stool = wd(1, 'stool');
  return (
    <Garden t={t} shots={[[L(1) - 1, 930, 440, 1.6], [high1, 930, 430, 1.66], [down, 910, 440, 1.66], [down + 0.8, 800, 860, 2], [stool + 0.2, 820, 800, 1.7]]}>
      {tower(kabirs, t, K)}
      <Who t={t} name="kabir" s={KS} x={K + 20} y={G - up(kabirs, t)} flip shade={0.4} mood={[[0, 'proud'], [down, 'sly'], [stool, 'worry']]} look={[[0, 'up'], [stool, 'me']]} shake={stool} />
      <Who t={t} name="tara" x={T - 60} mood={[[0, 'calm'], [high1, 'wow'], [stool - 0.2, 'shock']]} flip={[[0, false], [high1, true]]} look={[[0, 'up'], [down, 'down']]} />
      <HeightLine t={t} h={[[0, TARA], [high1 - 0.2, high('stool', 160) + KABIR]]} x={930} w={620} show={[L(1) + 0.9, down + 0.2]} />
      {t > down && t < stool + 0.9 && <Puffs t={t} at={[down + 0.1, stool - 0.2]} x={700} y={560} text="note" />}
      <Animal t={t} id={[[0, 'cat_sit'], [down, 'cat_walk']]} walk={[[down, 480], [down + 1, 610]]} />
    </Garden>
  );
};

const S2: React.FC<{t: number}> = ({t}) => {
  const back = wd(2, 'comes'), now = wd(2, 'Now'), books = wd(2, 'books');
  const run = <Change t={t} at={back - 0.1} kind="leaves" />;
  if (t < back - 0.1)
    return (
      <g>
        <Stage t={t} place="living" h={H} shots={[[L(2) - 1, 700, 600, 1.3], [back, 1150, 620, 1.35]]}>
          <Who t={t} name="tara" walk={[[L(2) - 0.4, 420], [L(2) + 0.9, 1240]]} pose="reach" mood={[[0, 'think'], [L(2) + 0.9, 'sly']]} />
          <Animal t={t} id="cat_sit" walk={[[L(2), 300], [L(2) + 1.3, 1020]]} />
        </Stage>
        {run}
      </g>
    );
  return (
    <g>
        <Garden t={t} shots={[[back, 1000, 640, 1.3], [now - 0.4, 960, 640, 1.4], [now + 0.4, 960, 560, 1.4]]} knocks={[now + 0.2]}>
          {tower(kabirs, t, K)}
          <Who t={t} name="kabir" s={KS} x={K} y={G - up(kabirs, t)} shade={0.4} mood={[[0, 'proud'], [books, 'worry'], [now, 'shock']]} look="right" />
          {tower(taras, t, T)}
          <Who t={t} name="tara" walk={[[back - 0.1, 1600, G], [books, T, G], [now - 0.3, T, G]]} y={G - up(taras, t)} {...(t > now - 0.3 ? {walk: undefined, x: T} : {})} flip={t > now - 0.3} hop={now - 0.45} pose={[[0, 'stand'], [now + 0.3, 'cheer'], [now + 0.9, 'stand']]} mood={[[0, 'sly'], [now, 'laugh'], [now + 0.9, 'proud']]} hold={t < now - 0.3 ? 'books' : ''} holdW={130} shade={0.4} />
          <HeightLine t={t} h={high('books', 250) + TARA} x={930} w={640} show={now + 0.3} />
          <Animal t={t} id="cat_sit" x={560} hop={now + 0.25} />
        </Garden>
        {run}
    </g>
  );
};

/** both on their towers, for lines 3 to 5 */
const Both: React.FC<{t: number; kMood: any; tMood: any; look?: any}> = ({t, kMood, tMood, look}) => {
  const k = up(kabirs, t), q = up(taras, t), wob = cl((t - L(4)) / 2) * 3;
  return (
    <g>
        <g transform={`rotate(${sway(t, wob)} ${K} ${G})`}>
          {tower(kabirs, t, K)}
          <Who t={t} name="kabir" s={KS} x={K} y={G - k} hop={hops(kabirs)} high={70} shade={0} mood={kMood} look={look ?? 'right'} />
        </g>
        <g transform={`rotate(${sway(t + 0.8, wob)} ${T} ${G})`}>
          {tower(taras, t, T)}
          <Who t={t} name="tara" x={T} y={G - q} flip hop={hops(taras)} high={70} shade={0} mood={tMood} look={look ?? 'right'} />
        </g>
    </g>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const [a, b, c, d] = [add(3, 'bucket'), add(3, 'pillow'), add(3, 'drum'), add(3, 'pot')];
  return (
    <Garden t={t} shots={[[L(3) - 1, 930, 640, 1.35], [b, 940, 600, 1.3], [d, 940, 500, 1.2], [L(4), 940, 480, 1.2]]} knocks={[a, b, c, d].map((x) => x + 0.22)}>
      <Both t={t} kMood={[[0, 'sly'], [a, 'laugh'], [b, 'worry'], [c, 'proud'], [d, 'shock']]} tMood={[[0, 'proud'], [a, 'wow'], [b, 'laugh'], [c, 'cross'], [d, 'laugh']]} />
      <Animal t={t} id={[[0, 'cat_sit'], [c, 'cat_shock'], [c + 1, 'cat_sit']]} x={560} hop={[a + 0.25, c + 0.25]} flip={false} />
    </Garden>
  );
};

const S4: React.FC<{t: number}> = ({t}) => {
  const only = wd(4, 'only'), tree = wd(4, 'tree', 2);
  return (
    <Garden t={t} shots={[[L(4) - 1, 940, 480, 1.2], [only - 0.4, 960, 420, 1.15], [only + 0.8, 1180, 300, 1.55], [tree, 1260, 290, 1.6], [LE(4), 1200, 300, 1.45]]} knocks={[L(4) + 0.75, L(4) + 1.25, L(4) + 1.75, L(4) + 2.25]}>
      <Both t={t} kMood={[[0, 'proud'], [only, 'wow'], [tree, 'worry']]} tMood={[[0, 'laugh'], [only, 'wow'], [tree, 'think']]} look={t > only ? 'up' : 'right'} />
      <Animal t={t} id="crow" x={1330} y={232} flip s={1.1} peek={undefined} drop={only + 0.3} hop={tree + 0.4} high={26} shade={0} />
      <Animal t={t} id="cat_sit" x={560} />
    </Garden>
  );
};

/** the jump down is hidden by a throw of the camera: the same line stands last in scene 5 and in scene 6 */
const Whip: React.FC<{t: number}> = ({t}) => <Change t={t} at={cutAt(6)} kind="whip" />;

const S5: React.FC<{t: number}> = ({t}) => {
  const says = wd(5, 'That'), drum = wd(5, 'drum'), but = wd(5, 'But'), child = wd(5, 'child');
  return (
    <g>
      <Garden t={t} shots={[[L(5) - 1, 620, 680, 1.5], [says, 620, 660, 1.5], [drum - 0.5, 720, 560, 1.35], [but, 740, 560, 1.15], [child, 860, 480, 1.12]]}>
        <Both t={t} kMood={[[0, 'proud'], [but, 'think']]} tMood={[[0, 'proud'], [but, 'think']]} look={t > says ? 'down' : 'left'} />
        <Who t={t} name="dada" walk={[[L(5) - 0.5, 250], [L(5) + 0.9, 500]]} pose={[[0, 'stand'], [but, 'shrug']]} look={[[0, 'up'], [drum, [K, 620]], [but, 'up']]} talk={[[says, drum + 0.3], [but, child + 0.4]]} />
        <Say t={t} at={[child - 0.2, LE(5) + 0.3]} x={930} y={160} to={[800, 200]} think text="?" size={90} />
      </Garden>
      <Whip t={t} />
    </g>
  );
};

/** both on the grass. line = the height of the dashed line, kx = Kabir's place */
const Ground2: React.FC<{t: number; kMood: any; tMood: any; kPose?: any; tPose?: any; from?: number}> = ({t, kMood, tMood, kPose = 'stand', tPose = 'stand', from}) => (
  <g>
    <g transform="translate(-560 0)">{tower(kabirs, t, K)}</g>
    <Who t={t} name="kabir" s={KS} x={K + 90} drop={from} mood={kMood} pose={kPose} look={from ? undefined : 'right'} />
    <Who t={t} name="tara" x={T - 30} drop={from && from + 0.35} mood={tMood} pose={tPose} look={from ? undefined : 'left'} flip={false} />
  </g>
);

const S6: React.FC<{t: number}> = ({t}) => {
  const land = L(6) + 0.75, same = wd(6, 'same'), look = wd(6, 'look');
  return (
    <g>
      <Garden t={t} shots={[[L(6) - 1, 860, 560, 1.15], [land, 860, 620, 1.25], [look, 960, 640, 1.55], [L(7), 960, 620, 1.75]]} knocks={[land, land + 0.35]}>
        <Ground2 t={t} from={land} kMood={[[0, 'laugh'], [same, 'calm'], [look, 'think']]} tMood={[[0, 'laugh'], [same, 'calm'], [look, 'happy']]} />
        <Who t={t} name="dada" x={560} pose={[[0, 'stand'], [look, 'shrug']]} look={[[0, 'right'], [look, 'me']]} talk={[L(6), LE(6)]} />
        {t > same && <path d={`M700 ${G + 6}H1250`} stroke="#fff" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${pr(t, same, same + 0.6)} 2`} />}
        <HeightLine t={t} h={TARA + 44 + sn(t, 1.1) * 7} x={965} w={470} show={look} />
        <Puffs t={t} at={[look + 1.2, L(7) - 0.9]} x={1225} y={520} text="?" size={70} />
      </Garden>
      <Whip t={t} />
    </g>
  );
};

const S7: React.FC<{t: number}> = ({t}) => {
  const tara = wd(7, 'Tara'), finger = wd(7, 'finger'), but = wd(7, 'But'), heels = wd(7, 'Heels'), yes = wd(7, 'Yes');
  if (t > heels - 0.25) {
    const k = ease([[0, 0], [yes, 1]], t, 0.5);
    return (
      <Stage t={t} place="garden" h={H} floor={G} shots={[[heels - 1, 960, 800, 1.3], [LE(7), 1000, 800, 1.42]]}>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#eaf7d8" opacity={0.55} />
        <path d="M600 430V1010" stroke="#ef4f5f" strokeWidth={10} strokeDasharray="26 16" strokeDashoffset={-t * 24} />
        <Act t={t} x={840 + (1 - pr(t, heels, heels + 0.4)) * 190} y={720} w={470} h={150}><Shoe l={480} c="#4fb4ea" d="#2f6fa3" /></Act>
        <Act t={t} x={876 + (1 - pr(t, heels + 0.2, heels + 0.6)) * 330} y={930} w={560} h={150} hop={yes}><Shoe l={552} c="#ff7d6b" d="#b8433a" /></Act>
        <rect x={1080} y={690} width={72 * k} height={250} rx={12} fill="#ffd23a" opacity={0.75} />
        <Animal t={t} id="cat_walk" walk={[[heels, 1700, 980], [LE(7) + 0.4, 1290, 980]]} />
      </Stage>
    );
  }
  return (
    <Garden t={t} shots={[[L(7) - 1, 960, 620, 1.75], [finger - 0.2, 985, 600, 2], [finger + 0.5, 985, 600, 2], [but, 930, 700, 1.6], [but + 1.2, 900, 840, 1.7]]}>
      <Ground2 t={t} kMood={[[0, 'worry'], [finger, 'sad'], [but, 'sly']]} tMood={[[0, 'wow'], [tara, 'laugh'], [but, 'calm']]} kPose={[[0, 'stand'], [but, 'point']]} />
      <HeightLine t={t} h={[[0, TARA + 44], [tara - 0.1, TARA]]} x={965} w={470} show={[0, but]} />
      <HeightLine t={t} h={KABIR} x={900} w={300} c="#2f8fd0" show={[finger - 0.5, but]} />
    </Garden>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const rule = wd(8, 'rule'), wait = wd(8, 'wait'), who = wd(8, 'Who');
  return (
    <Garden t={t} shots={[[L(8) - 1, 900, 640, 1.5], [rule, 1120, 640, 1.5], [wait, 1160, 640, 1.6], [who + 0.4, 1120, 600, 1.9], [LE(8), 1120, 600, 2]]}>
      <Who t={t} name="tara" walk={[[L(8) - 0.3, 840], [wait - 0.2, 1160]]} pose={[[0, 'stand'], [who, 'think']]} mood={[[0, 'proud'], [wait, 'wow'], [who, 'think']]} hat={<path d="M-46 4L-54 -50L-24 -24L0 -62L24 -24L54 -50L46 4Z" fill="#ffd23a" stroke="#5b2c17" strokeWidth={5} strokeLinejoin="round" />} look={[[0, 'right'], [wait, 'right']]} />
      <Who t={t} name="kabir" s={KS} walk={[[L(8), 660], [wait, 930]]} mood={[[0, 'sad'], [wait, 'think'], [who, 'sly']]} look="right" />
      <Petals t={t} a={L(8) + 0.2} x={1000} y={700} n={30} />
    </Garden>
  );
};

const S9: React.FC<{t: number}> = ({t}) => {
  const on = wd(9, 'already'), please = wd(9, 'higher'), end = LE(9) + 0.5;
  return (
    <Garden
      t={t}
      wide={t > please ? 13 : 9}
      shots={[[L(9) - 1, 1420, 640, 1.5], [on, 1380, 620, 1.35], [end, 1240, 600, 1.25], [end + 1.5, 420, 600, 1.35], [end + 2.4, 380, 360, 2], [end + 5, 370, 340, 2.1]]}
      rider={<Who t={t} name="dada" pose="sit" x={1385} y={938} shade={0} look={[[0, 'me'], [please, 'left']]} talk={[please - 0.5, LE(9)]} />}
    >
      <g transform="translate(-380 0)">{tower(kabirs, t, K)}</g>
      <Animal t={t} id="cat_sit" x={400} y={G - up(kabirs, t) + 20} hop={end + 2.9} high={40} shade={0} />
      <Who t={t} name="tara" x={1140} pose={[[0, 'shock'], [on + 0.6, 'stand'], [please, 'reach']]} mood={[[0, 'shock'], [on + 0.6, 'laugh']]} hop={L(9) + 0.1} />
      <Who t={t} name="kabir" s={KS} x={940} pose={[[0, 'stand'], [on, 'cheer'], [please, 'point']]} mood={[[0, 'shock'], [on, 'laugh']]} />
      <Petals t={t} a={on} x={1420} y={560} />
    </Garden>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#ffc23d', 1040, 640]},
  {C: S3, k: 'cut'},
  {C: S4, k: 'cut'},
  {C: S5, k: 'zoom', from: ['#ffc23d', 620, 640]},
  {C: S6, k: 'cut'},
  {C: S7, k: 'cut'},
  {C: S8, from: ['#4fb4ea', 840, 640]},
  {C: S9, from: ['#ff7d6b', 1400, 600]},
];
