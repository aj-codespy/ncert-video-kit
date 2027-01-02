// "Can One Coin Be Worth More Than Five Coins?" One toyshop counter, seven coins, and the smallest of them gets the parade.
import React from 'react';
import {L, LE, back, cl, fontFamily, mix, pr, sn, wd, type Scene} from '@kit';
import {Act, Animal, Petals, Puffs, Rupee, Stage, Thing, Who, ease, high, type Moves, type Track} from '@class1';

type Acts = Moves & {shade?: number};
const Coin = Rupee as React.FC<React.ComponentProps<typeof Rupee> & Acts>;
const INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
  H = 680, // a grown-up
  G = 960, // the floor
  TOP = 716, // where things stand on the counter
  C0 = 740, C1 = 1850, // the ends of the counter
  W = 116, // every coin of the film has this scale
  JOY = 640, MEENU = 365, SHOP = 1600,
  TEN = 840, // the place of Meenu's ten
  FIVE: [number, number][] = [[970, 2], [1070, 2], [1170, 2], [1270, 2], [1365, 1]], // Joy's five coins = 9
  GAP = 1462; // the place of the coin that is missing

// ---- props
const Num: React.FC<{x?: number; y?: number; size: number; c?: string; children: React.ReactNode}> = ({x = 0, y = 0, size, c = INK, children}) => (
  <text x={x} y={y + size * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={size} fill={c}>{children}</text>
);
const CounterBack: React.FC = () => <path d={`M${C0 + 12} 840H${C1 - 12}V${G - 2}H${C0 + 12}Z`} fill="#74463a" />;
/** a rug: it also hides the legs of the painted tables behind it */
const Rug: React.FC = () => (
  <g><path d="M60 922H1990L2060 1094H-10Z" fill="#4fa3a5" {...K} /><path d="M92 940H1960L2014 1074H36Z" fill="none" stroke="#fff3c4" strokeWidth={7} strokeDasharray="34 18" /></g>
);
const CounterFront: React.FC = () => (
  <g {...K}>
    <path d={`M${C0} 690H${C1}L${C1 + 26} 734H${C0 - 26}Z`} fill="#e9b777" />
    <rect x={C0 - 26} y={734} width={C1 - C0 + 52} height={22} rx={6} fill="#c98a4c" />
    <rect x={C0} y={756} width={C1 - C0} height={92} fill="#b8743d" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={C0 + 26 + i * 272} y={770} width={242} height={62} rx={9} fill="#cf8d50" strokeWidth={3} />)}
    {[C0, C1 - 34].map((x) => <rect key={x} x={x} y={848} width={34} height={G - 846} fill="#9c5f31" />)}
  </g>
);
const Kite: React.FC<Moves & {held?: boolean; tag?: number}> = ({held, tag, ...p}) => {
  const {t} = p, big = tag !== undefined ? 1 + 0.35 * Math.max(0, 1 - Math.abs(t - tag - 0.3) / 0.35) : 1;
  return (
    <Act {...p} w={200} h={230} shade={0} a={(p.a ?? 0) + sn(t, 3.4) * 4}>
      {!held && <path d="M0 -230V-700" stroke="#8a5a33" strokeWidth={4} />}
      <path d={`M0 0Q${22 + sn(t, 1.7) * 14} 28 0 52T${sn(t, 1.7, 0.3) * 18} 100`} fill="none" stroke={INK} strokeWidth={5} />
      {[28, 58, 88].map((y, i) => <path key={y} transform={`translate(${6 + sn(t, 1.7, i * 0.2) * 14} ${y}) rotate(${sn(t, 1.7, i * 0.2) * 20})`} d="M0 0L-20 -11V11ZM0 0L20 -11V11Z" fill={['#ffc23d', '#4fb4ea', '#7ac74f'][i]} {...K} strokeWidth={3} />)}
      <path d="M0 -230L98 -128L0 0L-98 -128Z" fill="#ef4444" {...K} />
      <path d="M0 -230L98 -128H0Z" fill="#ff7d6b" /><path d="M0 0L-98 -128H0Z" fill="#c93038" />
      <path d="M0 -230V0M-98 -128H98" stroke={INK} strokeWidth={4} /><path d="M0 -230L98 -128L0 0L-98 -128Z" fill="none" {...K} />
      {!held && <g transform={`translate(112 -50) rotate(${sn(t, 2.6) * 6}) scale(${big})`}><path d="M-14 -78L0 -34" stroke={INK} strokeWidth={3} /><path d="M-54 -18L-38 -38H56V32H-54Z" fill="#fffdf4" {...K} strokeWidth={4} /><Num x={2} y={-2} size={46}>₹20</Num></g>}
    </Act>
  );
};
/** the cap of a bottle, upside down: a crown for somebody small */
const Cap: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}><path d="M-30 6L-36 -24L-23 -15L-14 -34L0 -17L14 -34L23 -15L36 -24L30 6Z" fill="#ffc23d" {...K} strokeWidth={4} /><path d="M-29 -2H29" stroke="#ef4444" strokeWidth={6} /></g>
);
const Crown: React.FC<{t: number; a: number; slip?: number}> = ({t, a, slip}) => {
  const k = pr(t, a, a + 0.4, back), d = slip ? pr(t, slip, slip + 0.35) : 0;
  return k <= 0 ? null : <g transform={`translate(${d * 34} ${14 + d * 20 - (1 - k) * 90}) rotate(${d * 38}) scale(${Math.max(0.01, k)})`}><path d="M-62 4L-72 -66L-34 -32L0 -82L34 -32L72 -66L62 4Z" fill="#ffd23a" {...K} /><circle cy={-22} r={9} fill="#ef4444" /><circle cx={-36} cy={-16} r={6} fill="#4fb4ea" /><circle cx={36} cy={-16} r={6} fill="#4fb4ea" /></g>;
};
/** the one-rupee coin that nobody wants. roll = degrees, cap = the moment it gets its crown */
const One: React.FC<Acts & {mood?: Track<any>; roll?: number; cap?: number; w?: number; slip?: number; talk?: any}> = ({mood = 'happy', roll = 0, cap, w = W, slip, talk, ...p}) => {
  const r = w * 0.37, d = slip ? pr(p.t, slip, slip + 0.3) : 0;
  return (
    <Act {...p} w={r * 2} h={r * 2}>
      <g transform={`rotate(${roll} 0 ${-r})`}><Coin t={p.t} v={1} x={0} y={0} w={w} face={mood} talk={talk} shade={0} /></g>
      {cap !== undefined && p.t > cap && <g transform={`translate(${d * r * 0.1} ${-r * 1.92 + d * r * 0.62}) rotate(${d * 9})`}><Cap s={(w / 116) * pr(p.t, cap, cap + 0.35, back) * (1 + d * 0.3)} /></g>}
    </Act>
  );
};
/** a number that pops each time it changes */
const Total: React.FC<{t: number; n: [number, string][]; x: number; y: number; c?: string; size?: number; until?: number}> = ({t, n, x, y, c = '#ffd23a', size = 62, until = 999}) => {
  if (t < n[0][0] || t > until) return null;
  const a = [...n].reverse().find((q) => t >= q[0])!, k = mix(0.6, 1, pr(t, a[0], a[0] + 0.3, back)), w = size * (0.9 + a[1].length * 0.58);
  return <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-w / 2} y={-size * 0.68} width={w} height={size * 1.36} rx={size * 0.5} fill={c} {...K} /><Num size={size}>{a[1]}</Num></g>;
};
/** Joy's five coins on the counter */
const Five: React.FC<{t: number; hop?: (i: number) => number[]; dx?: number; fly?: number}> = ({t, hop, dx = 0, fly}) => (
  <g>{FIVE.map(([x, v], i) => {
    const a = fly === undefined ? 0 : fly + i * 0.24;
    return fly !== undefined && t < a ? null : <Coin key={i} t={t} v={v} w={W} y={TOP} {...(fly !== undefined ? {walk: [[a, JOY + 90, 790], [a + 0.5, x, TOP]] as [number, number, number][], hop: a, high: 150} : {x: x + dx, hop: hop?.(i)})} high={fly !== undefined ? 150 : 26} shade={0.8} />;
  })}</g>
);
const Ten: React.FC<Acts & {spin?: number | number[]}> = (p) => <Coin x={TEN} y={TOP} {...p} v={10} w={W} shade={p.shade ?? 0.8} />;
/** the ten from behind, so that nobody sees its number yet */
const Star: React.FC<{k?: number}> = ({k = 1}) => {
  const r = W * 0.47;
  return <g transform={`scale(${k} 1)`}><circle r={r} fill="#e5b13c" {...K} /><circle r={r * 0.76} fill="#dfe5ec" stroke={INK} strokeWidth={2.5} /><path d="M0 -28L8 -10L27 -9L12 4L17 23L0 12L-17 23L-12 4L-27 -9L-8 -10Z" fill="#aab4c0" stroke={INK} strokeWidth={2.5} /></g>;
};
const Mouse: React.FC<Acts> = (p) => <Animal {...p} id="mouse" h={560} />;
const Teddy: React.FC<Moves & {mood?: Track<any>; w?: number}> = ({mood = 'happy', w = 150, ...p}) => <Thing {...p} id="teddy" w={w} face={mood} faceAt={[0, 0.77, 0.42]} />;

/** the shop. under = in the gap under the counter, on = on top of it, behind = behind it */
const Shop: React.FC<{t: number; shots: [number, number, number, number][]; knocks?: number[]; kite?: any; man?: any; teddy?: Track<any>; under?: React.ReactNode; on?: React.ReactNode; children?: React.ReactNode}> = ({t, shots, knocks, kite, man, teddy, under, on, children}) => (
  <Stage t={t} place="toyshop" h={H} floor={G} shots={shots} knocks={knocks}>
    <Rug />
    {kite !== null && <Kite t={t} x={1130} y={385} {...kite} />}
    <Who t={t} name="shopkeeper" x={SHOP} y={G - 14} shade={0} mood="happy" {...man} />
    <CounterBack />{under}<CounterFront />
    <Teddy t={t} x={185} y={930} mood={teddy} />
    {on}{children}
  </Stage>
);

const S0: React.FC<{t: number}> = ({t}) => {
  const coin = wd(0, 'coin'), under = wd(0, 'counter'), leave = wd(0, 'Leave'), only = wd(0, 'only'), one = wd(0, 'one');
  const x = ease([[0, JOY + 70], [0.9, 1120]], t, under - 0.8);
  return (
    <Shop t={t} shots={[[0, 700, 740, 1.6], [coin, 800, 780, 1.6], [under, 1050, 840, 1.9], [leave - 0.15, 1050, 850, 1.95], [leave + 0.25, 640, 660, 1.75], [only, 660, 660, 1.8], [only + 0.45, 1090, 850, 2], [L(1), 1110, 860, 2.1]]} knocks={[0.72]}
      under={<One t={t} shade={0.3} x={x} y={G - 4} drop={0.7} roll={(x - 1120) * 1.35} mood={[[0, 'wow'], [under, 'calm'], [leave, 'wow'], [only, 'sad']]} hop={[leave + 0.2]} high={12} />}>
      <Who t={t} name="meenu" x={MEENU} pose={[[0, 'point'], [leave, 'stand']]} mood={[[0, 'wow'], [leave, 'worry']]} look={[x, 900]} />
      <Who t={t} name="joy" x={JOY} pose={[[0, 'think'], [leave, 'stand']]} mood={[[0, 'shock'], [leave, 'proud']]} look={[[0, [x, 900]], [leave, 'me']]} talk={[[leave, leave + 0.6], [only - 0.3, LE(0)]]} hop={[0.55]} high={40} />
    </Shop>
  );
};

const S1: React.FC<{t: number}> = ({t}) => {
  const five = wd(1, 'five'), king = wd(1, 'king'), me = wd(1, 'Meenu'), one = wd(1, 'one'), hide = wd(1, 'hides');
  return (
    <Shop t={t} shots={[[L(1) - 1, 900, 640, 1.5], [five + 0.3, 1010, 660, 1.6], [king - 0.9, 720, 610, 1.8], [king + 0.4, 690, 600, 1.9], [me, 460, 640, 1.8], [hide + 0.4, 440, 670, 2]]} teddy={[[0, 'happy'], [hide, 'sly']]}
      man={{mood: [[0, 'happy'], [king, 'laugh']], look: [JOY, 600]}}
      on={<Five t={t} fly={five - 0.75} />}>
      {t > hide + 0.1 && <g transform={`translate(${mix(MEENU + 40, MEENU - 62, pr(t, hide + 0.1, hide + 0.5))} ${820 + sn(t, 1.3) * 5})`}><Star /></g>}
      <Who t={t} name="meenu" x={MEENU} pose={[[0, 'stand'], [hide, 'laugh']]} mood={[[0, 'wow'], [one, 'worry'], [hide + 0.6, 'sly']]} look={[[0, 'right'], [one, 'up'], [hide, 'me']]} hold={t < hide + 0.1 ? <g transform="scale(0.8)"><Star /></g> : ''} />
      <Who t={t} name="joy" x={JOY} pose={[[0, 'stand'], [king - 0.5, 'cheer'], [me, 'stand']]} mood={[[0, 'happy'], [king - 1, 'proud'], [king, 'laugh'], [me, 'proud']]} look={[[0, 'right'], [king, 'me']]} hat={<Crown t={t} a={king - 0.45} />} />
    </Shop>
  );
};

const S2: React.FC<{t: number}> = ({t}) => {
  const kite = wd(2, 'kite'), cost = wd(2, 'costs'), tw = wd(2, 'twenty'), joy = wd(2, 'Joy'), n = ['two', 'four', 'six', 'eight', 'nine'].map((w) => wd(2, w)), coins = wd(2, 'coins'), worth = wd(2, 'worth'), nine = wd(2, 'nine', 2);
  return (
    <Shop t={t} shots={[[L(2) - 1, 780, 560, 1.4], [kite, 1060, 370, 1.7], [tw + 0.3, 1170, 360, 2], [joy - 0.2, 1160, 380, 2], [n[0] - 0.1, 1090, 690, 1.6], [n[4], 1150, 690, 1.68], [LE(2), 1160, 680, 1.72]]} kite={{tag: tw, hop: kite, high: 20}}
      man={{pose: 'stand', look: [[0, [1130, 300]], [joy, [1200, 700]]]}}
      under={<g><Mouse t={t} shade={0} walk={[[n[0] - 0.6, 1640], [n[1], 1255], [n[2], 1255]]} y={G - 4} flip hop={[coins]} high={16} /><One t={t} shade={0} x={1150} y={G - 4} mood={[[0, 'sad'], [n[1], 'wow'], [n[3], 'happy']]} cap={n[3]} /><g opacity={t > n[1] + 0.1 && t < n[3] ? 1 : 0}><Thing t={t} id="hanky" w={44} x={1198 + sn(t, 0.35) * 12} y={930} c="#fff" shade={0} /></g></g>}
      on={<g>
        <Five t={t} hop={(i) => [n[i] - 0.2, coins - 0.3 + i * 0.06]} />
        {FIVE.map(([x], i) => <Total key={i} t={t} n={[[n[i], String([2, 4, 6, 8, 9][i])]]} x={x} y={570} until={coins - 0.1} size={54} c={i === 4 ? '#ffd23a' : '#fff6d8'} />)}
        {t > coins - 0.1 && <path d={`M930 606V588H${mix(940, 1402, pr(t, coins - 0.1, coins + 0.3))}V606`} fill="none" {...K} />}
        <Total t={t} n={[[coins, '5 coins'], [nine, '₹9']]} x={1166} y={540} />
      </g>}>
      <Who t={t} name="meenu" x={MEENU} pose={[[0, 'point'], [joy, 'laugh']]} mood={[[0, 'wow'], [joy, 'worry']]} look={[[0, [1130, 300]], [joy, 'right']]} />
      <Who t={t} name="joy" x={JOY} pose={[[0, 'stand'], [n[0], 'think'], [coins, 'stand']]} mood={[[0, 'wow'], [n[0], 'think'], [coins, 'proud']]} look={[[0, [1130, 300]], [joy, [1160, 690]]]} talk={[n[0], LE(2)]} hat={<Crown t={t} a={0} />} />
    </Shop>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const opens = wd(3, 'opens'), hand = wd(3, 'hand'), coin = wd(3, 'coin'), ten = wd(3, 'ten'), turns = wd(3, 'turns'), still = wd(3, 'still'), sp = ten - 0.3;
  const k = Math.cos(cl((t - sp) / 0.6) * Math.PI * 2), swap = sp + 0.45;
  return (
    <Shop t={t} shots={[[L(3) - 1, 450, 640, 1.8], [hand, 470, 640, 1.9], [coin, 800, 680, 1.8], [ten + 0.1, 880, 680, 1.9], [turns - 0.5, 1040, 660, 1.5], [turns + 0.3, 780, 650, 1.85], [LE(3), 770, 650, 1.95]]} knocks={[coin + 0.1]} teddy={[[0, 'happy'], [ten, 'wow']]}
      man={{mood: [[0, 'happy'], [ten, 'laugh']], look: [TEN, 690]}}
      on={<g>
        <Five t={t} hop={(i) => [ten + 0.35 + i * 0.05]} />
        {t > hand + 0.5 && (t < swap ? <Act t={t} w={W} h={W} walk={[[coin - 0.5, MEENU + 90, 640], [coin, TEN, TOP]]} hop={coin - 0.5} high={150} shade={0.8}><g transform={`translate(0 ${-W * 0.47})`}><Star k={t > sp ? Math.max(0.08, Math.abs(k)) : 1} /></g></Act> : <Ten t={t} spin={[sp, turns + 0.1, turns + 0.75]} hop={[still]} high={40} />)}
        <Total t={t} n={[[ten + 0.1, '₹10']]} x={TEN} y={532} />
        <Total t={t} n={[[ten + 0.35, '₹9']]} x={1166} y={532} c="#fff6d8" />
      </g>}>
      <Who t={t} name="meenu" x={MEENU} pose={[[0, 'laugh'], [opens, 'stand'], [turns, 'laugh']]} mood={[[0, 'worry'], [opens, 'happy'], [ten, 'proud'], [turns, 'laugh']]} look="right" hold={t > opens + 0.1 && t <= hand + 0.5 ? <g transform="scale(0.85)"><Star /></g> : ''} />
      <Who t={t} name="joy" x={JOY} pose={[[0, 'stand'], [turns + 0.1, 'think']]} mood={[[0, 'proud'], [coin, 'think'], [ten, 'shock'], [turns, 'think'], [still, 'shock']]} look={[[0, 'left'], [coin - 0.4, [TEN, 690]]]} flip={[[0, true], [coin - 0.3, false]]} hop={[ten + 0.1]} high={40} hat={<Crown t={t} a={0} slip={still} />} />
    </Shop>
  );
};

/** the shopkeeper's small stage. open = track of 0 (shut) and 1 (open) */
const Show: React.FC<{t: number; open: number; drop?: number; children?: React.ReactNode}> = ({t, open, drop, children}) => (
  <Act t={t} x={SHOP} y={TOP + 4} w={440} h={310} drop={drop}>
    <rect x={-205} y={-300} width={410} height={296} fill="#3d2b63" {...K} />
    <path d="M-60 -296L-170 -6H170L60 -296Z" fill="#fff3c4" opacity={0.22} />
    {children}
    {[-1, 1].map((d) => {
      const w = mix(206, 34, open);
      return <g key={d} transform={`scale(${d} 1)`}><rect x={205 - w} y={-300} width={w} height={292} fill="#e0454f" {...K} strokeWidth={4} />{[0.25, 0.5, 0.75].map((q) => <path key={q} d={`M${205 - w * q} -296V-10`} stroke="#a92b3c" strokeWidth={5} />)}</g>;
    })}
    <path d="M-222 -312H222V-268Q185 -236 148 -268Q111 -236 74 -268Q37 -236 0 -268Q-37 -236 -74 -268Q-111 -236 -148 -268Q-185 -236 -222 -268Z" fill="#ffc23d" {...K} />
    <rect x={-222} y={-22} width={444} height={24} rx={7} fill="#c98a4c" {...K} />
  </Act>
);

const S4: React.FC<{t: number}> = ({t}) => {
  const share = wd(4, 'share'), but = wd(4, 'But'), no = wd(4, 'no'), says = wd(4, 'says', 2), tw = wd(4, 'Twenty', 2), up = wd(4, 'up');
  const say1 = wd(4, 'says', 1);
  return (
    <Shop t={t} shots={[[L(4) - 1, 620, 650, 1.6], [share, 700, 660, 1.6], [but, 1000, 680, 1.55], [says, 1120, 680, 1.65], [tw - 0.1, 1440, 520, 1.7], [up, 1460, 540, 1.55], [L(5), 1500, 560, 1.75]]} knocks={[up]}
      teddy={[[0, 'happy'], [no, 'sad'], [tw, 'wow']]}
      man={{mood: [[0, 'happy'], [no, 'sly'], [tw, 'proud'], [up, 'laugh']], talk: [tw, LE(4)], look: [[0, [JOY, 600]], [tw, 'me']], hop: [up - 0.5], high: 30}}
      on={<g>
        <Five t={t} dx={ease([[0, 0], [share, -22]], t)} hop={(i) => [share + i * 0.07, no + 0.2 + i * 0.22]} />
        <Ten t={t} x={ease([[0, TEN], [share, TEN + 12]], t)} hop={[share, no]} high={46} />
        <Puffs t={t} at={[says, tw + 0.3]} x={1270} y={560} text="?" size={96} />
        <Show t={t} open={0} drop={up} />
      </g>}>
      <Who t={t} name="meenu" x={MEENU} pose={[[0, 'stand'], [no, 'laugh'], [tw, 'stand']]} mood={[[0, 'happy'], [no, 'worry'], [tw, 'wow']]} talk={[[L(4), say1]]} look="right" hop={[share]} high={40} />
      <Who t={t} name="joy" x={JOY} pose={[[0, 'stand'], [share, 'cheer'], [but, 'think'], [tw, 'stand']]} mood={[[0, 'think'], [share, 'laugh'], [but, 'think'], [says, 'sad'], [tw, 'wow']]} look={[[0, 'left'], [but, [1100, 690]], [tw, [SHOP, 400]]]} />
    </Shop>
  );
};

const S5: React.FC<{t: number}> = ({t}) => {
  const a = L(5), b = wd(5, 'Ten'), b2 = wd(5, 'ten', 2), c = wd(5, 'Or'), c1 = wd(5, 'ten', 3), c2 = wd(5, 'five'), c3 = wd(5, 'five', 2), all = wd(5, 'Twenty', 2);
  const open = ease([[0, 0], [a - 0.35, 1], [b - 0.2, 0], [b, 1], [c - 0.2, 0], [c, 1], [all - 0.2, 0], [all, 1]], t, 0.2);
  const act = t < b ? 0 : t < c ? 1 : t < all ? 2 : 3;
  const coin = (v: number, x: number, at: number, y = -24, w = 150, high = 30) => <Coin key={`${x}${y}`} t={t} v={v} x={x} y={y} w={v === 5 ? w * 1.1 : w} hop={at} high={high} shade={0} />;
  return (
    <Shop t={t} shots={[[L(5) - 1, 1500, 560, 1.75], [a + 0.3, 1560, 540, 2.15], [all - 0.3, 1565, 545, 2.2], [all + 0.4, 1570, 555, 2.35], [L(6), 1570, 555, 2.3]]} kite={null}
      man={{mood: 'proud', talk: [a, LE(5)], look: [[0, 'down'], [all, 'me']], hop: [b - 0.3, c - 0.2, all - 0.2], high: 20}}
      on={<g>
        <Five t={t} dx={-22} />
        <Show t={t} open={open}>
          {act === 0 && coin(20, 0, a, -24, 190)}
          {act === 1 && [coin(10, -78, b), coin(10, 78, b2)]}
          {act === 2 && <g clipPath="url(#stage5)"><clipPath id="stage5"><rect x={-203} y={-300} width={406} height={300} /></clipPath>{[coin(10, -112, c1, -24, 130), coin(5, 6, c2, -24, 130), <g key="late" transform={`translate(${(1 - pr(t, c3 - 0.45, c3)) * 170} 0)`}>{coin(5, 112, c3, -24, 130)}</g>]}</g>}
          {act === 3 && [[20], [10, 10], [10, 5, 5]].map((row, j) => <g key={j}>{row.map((v, i) => coin(v, -128 + i * 76, all + 0.1 + j * 0.3, -178 + j * 75, 74, 8))}<Num x={84} y={-210 + j * 75} size={44} c="#fff">=</Num><Num x={138} y={-210 + j * 75} size={50} c="#ffd23a">20</Num></g>)}
        </Show>
        <Total t={t} n={[[a, '₹20'], [b2, '₹20'], [c3, '₹20']]} x={SHOP} y={TOP - 282} until={all - 0.1} size={46} c="#fffdf4" />
      </g>}
    />
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const ten = wd(6, 'ten'), nine = wd(6, 'nine'), n19 = wd(6, 'nineteen'), kite = wd(6, 'kite'), tw = wd(6, 'twenty'), how = wd(6, 'How'), miss = wd(6, 'missing');
  const jump = [0, 1, 2, 3, 4].map((i) => miss + 0.25 + i * 0.62);
  return (
    <Shop t={t} shots={[[L(6) - 1, 1060, 680, 1.55], [n19, 1110, 690, 1.65], [kite - 0.2, 1130, 640, 1.6], [tw, 1170, 370, 2], [how - 0.1, 1170, 380, 2], [miss - 0.1, 1140, 760, 1.5], [L(7), 1250, 790, 1.72]]} kite={{tag: tw}}
      man={{x: SHOP + 72, mood: [[0, 'happy'], [how, 'think']], look: [GAP, 690]}}
      under={<g><Mouse t={t} shade={0} x={1650} y={G - 4} flip hop={jump.slice(1)} high={14} /><One t={t} shade={0} x={GAP + 60} y={G - 4} mood={[[0, 'happy'], [miss, 'laugh']]} cap={0} hop={jump} high={22} /></g>}
      on={<g>
        <Ten t={t} x={TEN + 12} hop={ten - 0.1} high={26} />
        <Five t={t} dx={-10} hop={() => [nine - 0.15]} />
        <Total t={t} n={[[ten, '₹10']]} x={TEN + 12} y={538} until={n19 - 0.05} />
        <Total t={t} n={[[nine, '₹9']]} x={1158} y={538} until={n19 - 0.05} />
        {t > n19 - 0.05 && <path d="M792 600V582H1400V600" fill="none" {...K} />}
        <Total t={t} n={[[n19, '₹19']]} x={1096} y={530} size={72} />
        {t > how && <g transform={`translate(${GAP} ${TOP - 44}) scale(${1 + 0.07 * sn(t, 0.9)})`}><circle r={44} fill="#fff6d8" opacity={0.85} /><circle r={44} fill="none" stroke="#ef4444" strokeWidth={7} strokeDasharray="17 11" strokeDashoffset={t * 22} /><Num size={58} c="#ef4444">?</Num></g>}
      </g>}>
      <Who t={t} name="meenu" x={MEENU} pose={[[0, 'stand'], [how, 'point']]} mood={[[0, 'happy'], [how, 'think']]} look={[GAP, 680]} />
      <Who t={t} name="joy" x={JOY} pose={[[0, 'stand'], [how, 'think']]} mood={[[0, 'happy'], [tw, 'worry'], [how, 'think']]} look={[[0, [1160, 690]], [kite, [1130, 300]], [how, [GAP, 680]]]} />
    </Shop>
  );
};

const S7: React.FC<{t: number}> = ({t}) => {
  const one = L(7), only = wd(7, 'Only'), one2 = wd(7, 'one', 2), joy = wd(7, 'Joy'), slow = wd(7, 'slowly'), c = wd(7, 'counter');
  const down: [number, number] = [GAP - 300, ease([[0, 640], [joy + 0.2, 930]], t, 1.5)];
  return (
    <Shop t={t} shots={[[L(7) - 1, 1180, 770, 1.6], [one + 0.3, 1330, 720, 1.8], [only, 1200, 700, 1.5], [joy, 640, 620, 1.9], [slow + 0.3, 650, 630, 2], [c + 0.1, 1330, 850, 1.9], [L(8), 1370, 860, 2]]}
      teddy={[[0, 'think'], [one2, 'wow']]} man={{x: SHOP + 72, mood: [[0, 'think'], [one2, 'shock']], look: down, a: ease([[0, 0], [joy, -4]], t, 1.5)}}
      under={<g><Mouse t={t} shade={0} x={1650} y={G - 4} flip hop={[c + 0.35]} high={14} /><One t={t} shade={0} x={GAP + 60} y={G - 4} mood={[[0, 'happy'], [c - 0.2, 'wow'], [c + 0.5, 'laugh']]} cap={0} hop={[c + 0.3]} high={22} /></g>}
      on={<g>
        <Ten t={t} x={TEN + 12} /><Five t={t} dx={-10} />
        <g transform={`translate(${GAP} ${TOP - 44}) scale(${1 + 0.05 * sn(t, 0.9)})`}><circle r={44} fill="#fff6d8" opacity={0.85} /><circle r={44} fill="none" stroke="#ef4444" strokeWidth={7} strokeDasharray="17 11" strokeDashoffset={t * 22} /></g>
        <Total t={t} n={[[one + 0.05, '₹1']]} x={GAP} y={TOP - 44} size={42} c="#fff6d8" />
      </g>}>
      <Who t={t} name="meenu" x={MEENU} pose="stand" mood={[[0, 'happy'], [one2, 'wow']]} look={down} />
      <Who t={t} name="joy" x={JOY} pose={[[0, 'think'], [joy, 'stand']]} mood={[[0, 'think'], [one2, 'worry'], [joy, 'shock']]} look={down} a={ease([[0, 0], [joy + 0.3, 7]], t, 1.5)} />
    </Shop>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const comes = wd(8, 'comes'), coin = wd(8, 'coin'), dusty = wd(8, 'dusty'), small = wd(8, 'small'), nine = wd(8, 'nineteen'), tw = wd(8, 'twenty'), kite = wd(8, 'kite'), th = wd(8, 'theirs'), up = tw - 0.65;
  const out = t > comes + 0.55, kx = ease([[0, 1130], [kite - 0.2, 490]], t, 1), ky = ease([[0, 385], [kite - 0.2, 470]], t, 1);
  const one = <One t={t} shade={0.5} x={ease([[0, GAP + 60], [comes - 0.1, GAP + 10], [comes + 0.52, GAP - 110], [up, GAP]], t, 0.52)} y={ease([[0, G - 4], [comes + 0.52, 1005], [up, TOP]], t, 0.52)} hop={[up]} high={130} shake={dusty} mood={[[0, 'happy'], [dusty, 'proud'], [tw, 'laugh']]} cap={0} flip={false} />;
  return (
    <Shop t={t} shots={[[L(8) - 1, 1380, 860, 1.9], [coin, 1350, 880, 2], [small + 0.3, 1340, 880, 2.1], [up, 1240, 770, 1.6], [tw + 0.3, 1130, 690, 1.6], [kite, 900, 600, 1.35], [th, 640, 590, 1.5], [L(9), 620, 590, 1.55]]} knocks={[tw - 0.1]} kite={null}
      teddy={[[0, 'wow'], [tw, 'laugh']]} man={{x: SHOP + 72, mood: [[0, 'wow'], [tw, 'laugh']], look: [[0, [GAP, 960]], [tw, [JOY, 500]]], dance: [tw, 99]}}
      under={<g><Mouse t={t} shade={0} x={1650} y={G - 4} flip hop={[small, tw]} high={14} />{!out && one}</g>}
      on={<g>
        <Ten t={t} x={TEN + 12} hop={[nine, tw]} high={22} /><Five t={t} dx={-10} hop={(i) => [nine + 0.02, tw + 0.05 + i * 0.05]} />
        {t < up + 0.3 && <circle cx={GAP} cy={TOP - 44} r={44} fill="none" stroke="#ef4444" strokeWidth={7} strokeDasharray="17 11" strokeDashoffset={t * 22} />}
        {t > nine - 0.2 && <path d={`M792 600V582H${mix(1400, 1508, pr(t, tw - 0.1, tw + 0.2))}V600`} fill="none" {...K} />}
        <Total t={t} n={[[nine - 0.2, '₹19'], [tw, '₹20']]} x={1130} y={530} size={72} />
        {out && one}
        {[0, 1, 2, 3, 4].map((i) => { const q = cl((t - dusty - i * 0.05) / 0.9); return q > 0 && q < 1 ? <circle key={i} cx={GAP - 110 + (i - 2) * 30 * (0.6 + q * 1.5)} cy={980 - q * (60 + (i % 2) * 36)} r={10 + q * 20} fill="#cbb9a2" opacity={0.75 * (1 - q)} /> : null; })}
      </g>}>
      <Who t={t} name="meenu" x={MEENU} pose={[[0, 'stand'], [tw, 'laugh'], [kite + 0.5, 'stand']]} mood={[[0, 'wow'], [tw, 'laugh']]} look={[[0, [GAP, 950]], [kite, [kx, ky - 100]]]} hop={[tw, th]} high={60} />
      <Who t={t} name="joy" x={JOY} pose={[[0, 'stand'], [tw, 'cheer']]} mood={[[0, 'wow'], [tw, 'laugh']]} look={[[0, [GAP, 950]], [kite, [kx, ky - 100]]]} />
      <Kite t={t} x={kx} y={ky} held={t > kite - 0.2} a={ease([[0, 0], [kite, 10]], t)} />
      <Petals t={t} a={tw} x={1130} y={560} kind="paper" n={26} />
    </Shop>
  );
};

const Trumpet: React.FC<{t: number; on: number}> = ({t, on}) => (
  <g transform={`rotate(${-12 + sn(t, 0.5) * (t > on ? 7 : 0)})`}><path d="M0 -6H62Q88 -10 100 -34V34Q88 10 62 6H0Z" fill="#ffd23a" {...K} strokeWidth={4} /><path d="M20 6V24H48V6" fill="none" {...K} strokeWidth={4} /></g>
);
const S9: React.FC<{t: number}> = ({t}) => {
  const dr = wd(9, 'Drums'), tr = wd(9, 'Trumpets'), make = wd(9, 'Make'), king = wd(9, 'King'), worth = wd(9, 'worth'), one = wd(9, 'one', 2), a = L(9) - 0.2, b = LE(9) + 0.6;
  const go = (x: number): Pick<Moves, 'walk'> => ({walk: [[a, x], [b, x + 190]]}), x = ease([[a, 0], [a + 0.01, 190]], t, b - a), bang = Math.abs(sn(t, 0.66)), car = high('toy_car', 200);
  const beat = [...Array(16)].map((_, i) => dr + i * 0.66);
  return (
    <Stage t={t} place="toyshop" h={H} floor={G} air="party" shots={[[L(9) - 1, 1100, 620, 1.2], [dr + 0.2, 1330, 620, 1.7], [tr - 0.2, 1400, 620, 1.6], [tr + 0.4, 1560, 630, 1.9], [make, 1300, 620, 1.35], [king, 1080 + 60, 600, 1.8], [one, 1190, 590, 2.15], [L(10), 1200, 590, 2.1]]}>
      <Rug />
      <Who t={t} name="shopkeeper" x={SHOP + 110} y={G - 14} shade={0} mood="laugh" look={[1200, 640]} dance={[0, 99]} />
      <CounterBack /><CounterFront />
      <Teddy t={t} x={185} y={930} mood="laugh" />
      <g>{[10, 2, 2, 2, 2, 1].map((v, i) => <Coin key={i} t={t} v={v} w={W} x={806 + i * 98 - (i ? 6 : 0)} y={TOP - 16} shade={0.5} hop={[king + i * 0.08, one + i * 0.06]} high={34} />)}</g>
      <Act t={t} {...go(1020)} y={TOP + 12} w={200} h={car}>
        <g transform="scale(-1 1)"><Thing t={t} id="toy_car" x={0} y={0} w={200} shade={0} still /></g>
        <One t={t} x={0} y={-car * 0.94} mood={[[0, 'proud'], [king, 'laugh'], [worth, 'proud']]} cap={0} w={150} shade={0} hop={[king]} high={20} />
      </Act>
      <Act t={t} {...go(1275)} y={TOP + 12} w={150} h={190} hop={beat} high={10}>
        <Thing t={t} id="teddy" x={-20} y={0} w={130} face="laugh" faceAt={[0, 0.77, 0.42]} shade={0} />
        <g transform="translate(66 0)"><Thing t={t} id="drum" x={0} y={0} w={86} shade={0} still /><path d={`M-62 -62L${-8} ${-76 - bang * 30}`} stroke="#8a5a33" strokeWidth={8} strokeLinecap="round" /><circle cx={-6} cy={-76 - bang * 30} r={10} fill="#ef4444" {...K} strokeWidth={3} /></g>
      </Act>
      <Act t={t} {...go(1480)} y={TOP + 12} w={80} h={90} hop={beat} high={12}>
        <Animal t={t} id="mouse" x={0} y={0} h={600} shade={0} /><g transform="translate(14 -42)"><Trumpet t={t} on={tr} /></g>
      </Act>
      {t > tr && <Puffs t={t} at={[tr, LE(9)]} x={1620 + x} y={630} text="note" size={50} />}
      <Who t={t} name="meenu" x={MEENU} pose="stand" mood="laugh" hop={beat} high={34} look={[1100 + x, 640]} />
      <Who t={t} name="joy" x={JOY - 34} pose="cheer" mood="laugh" look={[1100 + x, 640]} />
      <Kite t={t} x={490} y={470} held a={10} />
      <Total t={t} n={[[one - 0.1, '₹1']]} x={1020 + x - 118} y={490} size={54} />
    </Stage>
  );
};

const S10: React.FC<{t: number}> = ({t}) => {
  const box = wd(10, 'box'), ten = wd(10, 'ten'), moves = wd(10, 'moves'), after = wd(10, 'After'), your = wd(10, 'Your'), sit = LE(10) + 0.15, slip = sit + 1.5, F = 850, drop = box - 0.1;
  const bow = (i: number) => [drop + 0.15 + i * 0.07, sit + 0.55 + i * 0.07];
  const small = (v: number, x: number, i: number) => <Coin key={i} t={t} v={v} w={200} x={x} y={F} hop={bow(i)} high={34} a={ease([[0, 0], [sit + 0.4, x < 960 ? 7 : -7]], t)} />;
  return (
    <Stage t={t} place="toyshop" h={H} air="none" shots={[[L(10) - 1, 985, 600, 1.05], [ten - 0.1, 985, 640, 1.1], [moves + 0.3, 1000, 640, 1.35], [after, 1040, 650, 1.45], [sit, 900, 650, 1.35], [sit + 1, 960, 620, 1.3], [slip + 0.3, 1000, 590, 1.36], [84, 1000, 590, 1.42]]} knocks={[drop]}>
      <Mouse t={t} shade={0} x={1210} y={356} peek={[slip + 0.5, 99]} s={1.9} />
      <path d="M20 350H1900V1100H20Z" fill="#8f5631" {...K} /><path d="M70 392H1850V900H70Z" fill="#d9788c" {...K} />
      <path d="M70 392H1850L1800 440H120Z" fill="#b65a72" /><path d="M120 440H1800V790H120Z" fill="#ef9aa9" />
      {[...Array(11)].map((_, i) => <path key={i} d={`M${200 + i * 152} 440V790`} stroke="#e38697" strokeWidth={6} />)}
      <path d="M70 900L120 790H1800L1850 900Z" fill="#f7b9c0" />
      <g {...K}><path d="M812 866Q800 800 850 808H1070Q1120 800 1108 866Q960 892 812 866Z" fill="#ffc23d" /><path d="M836 838Q960 858 1084 838" fill="none" stroke="#d98a1e" /><circle cx={818} cy={864} r={11} fill="#ef4444" /><circle cx={1102} cy={864} r={11} fill="#ef4444" /></g>
      {small(2, 250, 0)}{small(2, 432, 1)}{small(2, 1390, 2)}{small(2, 1566, 3)}{small(1, 1728, 4)}
      <Coin t={t} v={10} w={220} walk={[[moves - 0.1, 960, 818], [moves + 0.55, 1222, F]]} hop={[ten, moves - 0.1]} high={50} face={[[0, 'calm'], [drop, 'wow'], [moves, 'happy'], [after, 'proud'], [your, 'happy']]} talk={[after, LE(10)]} flip={false} a={ease([[0, 0], [after, -13]], t)} />
      <One t={t} w={230} y={F} {...(t < sit - 0.1 ? {x: 660, drop} : {walk: [[sit, 660, F], [sit + 0.52, 960, 818]] as [number, number, number][], hop: [sit, slip + 1.3], high: 130})} mood={[[0, 'wow'], [after, 'happy'], [sit + 0.4, 'proud'], [slip, 'shock'], [slip + 1.3, 'laugh']]} cap={0} slip={slip} flip={false} />
      <path d="M20 900H1900V1100H20Z" fill="#b8743d" {...K} /><rect x={830} y={948} width={260} height={40} rx={20} fill="#ffd76a" {...K} />
      <Petals t={t} a={sit + 0.55} x={960} y={620} n={20} kind="paper" />
    </Stage>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#ef4444', 960, 540]},
  {C: S3, k: 'cut'},
  {C: S4, k: 'cut'},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#ffc23d', 960, 540]},
  {C: S7, k: 'cut'},
  {C: S8, k: 'cut'},
  {C: S9, from: ['#ffc23d', 960, 540]},
  {C: S10, from: ['#8f5631', 960, 540]},
];
