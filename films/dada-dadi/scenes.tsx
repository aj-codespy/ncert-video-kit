// How one small hat (the curl of ी) sends दादा's stick to दादी and दादी's laddoos to दादा.
import React, {useId} from 'react';
import {L, LE, cl, eio, fontFamily, mix, pr, sn, wd, type Scene} from '@kit';
import {Act, Animal, Near, Petals, Puffs, Say, Sign, Stage, Thing, Who, Word, high, wide} from '@class1';
import {useLetters} from '../../src/class1/word';

const H = 620, // a grown-up
  G = 960, // floor of the veranda
  INK = '#5b2c17',
  RED = '#e8394a', // the hat: always this red, on heads and on slips
  BLUE = '#2487cf', // the straight line of दादा
  K = {stroke: INK, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

// ---- our own props
/** the cap, bottom middle at 0,0 */
const Topi: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} {...K}>
    <path d="M-50 0Q-46 -44 -8 -50Q34 -54 50 0Q0 -14 -50 0Z" fill={RED} />
    <path d="M-50 0Q0 -14 50 0L47 -14Q0 -29 -47 -14Z" fill="#ffc23d" />
  </g>
);
/** दादा, and the hat that makes it दादी; straight = its last line in blue. Middle of the line of letters at 0,0 */
const Name: React.FC<{z: number; hat?: number; dx?: number; dy?: number; straight?: boolean}> = ({z, hat = 0, dx = 0, dy = 0, straight}) => {
  useLetters();
  const id = 'n' + useId().replace(/\W/g, ''),
    w = wide('दादा') * z,
    text = {x: -w / 2, y: 0, fontFamily, fontWeight: 800, fontSize: z} as const,
    cut = (k: string, off: string) => (
      <mask id={id + k} maskUnits="userSpaceOnUse" x={-400} y={-400} width={800} height={800}>
        <rect x={-400} y={-400} width={800} height={800} fill="#fff" />
        <text {...text} fill="#000" stroke="#000" strokeWidth={2}>{off}</text>
      </mask>
    );
  return (
    <g>
      <text {...text} fill="#4a2717">दादा</text>
      {straight && <g>{cut('a', 'दाद')}<text {...text} fill={BLUE} mask={`url(#${id}a)`}>दादा</text></g>}
      {hat > 0 && <g transform={`translate(${dx * z} ${dy * z})`} opacity={hat}>{cut('h', 'दादा')}<text {...text} fill={RED} mask={`url(#${id}h)`}>दादी</text></g>}
    </g>
  );
};
/** a paper slip on a thread. x, y = the knot; hat = 0 to 1, dx dy = where the hat is (in letters) while it is not in its place */
const Slip: React.FC<{t: number; x: number; y: number; s?: number; a?: number; name?: string; hat?: number; dx?: number; dy?: number; wipe?: number; thread?: number; straight?: boolean}> = ({t, x, y, s = 1, a = 0, name = 'दादा', hat = 0, dx = 0, dy = 0, wipe = 1, thread = 14, straight}) => {
  useLetters();
  const id = 's' + useId().replace(/\W/g, ''),
    Z = 98,
    w = wide(name) * Z,
    W = Math.max(190, w + 56),
    text = {fontFamily, fontWeight: 800, fontSize: Z} as const;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.7, x / 900) * 1.5}) scale(${s})`}>
      <path d={`M0 0L-16 ${thread + 12}M0 0L16 ${thread + 12}`} stroke="#b5522f" strokeWidth={4} fill="none" />
      <g transform={`translate(0 ${thread})`}>
        <rect x={-W / 2 + 3} y={7} width={W} height={150} rx={14} fill={INK} opacity={0.35} />
        <rect x={-W / 2} y={0} width={W} height={150} rx={14} fill="#fffaf0" {...K} />
        <circle cy={13} r={6} fill="#e9d3ae" stroke={INK} strokeWidth={2.5} />
        <clipPath id={id + 'c'}><rect x={-W / 2} y={-60} width={Math.max(0.1, W * wipe)} height={240} /></clipPath>
        <g clipPath={wipe < 1 ? `url(#${id}c)` : undefined}>{name === 'दादा' ? <g transform="translate(0 115)"><Name z={Z} hat={hat} dx={dx} dy={dy} straight={straight} /></g> : <text x={-w / 2} y={115} {...text} fill="#4a2717">{name}</text>}</g>
      </g>
    </g>
  );
};
const STICK = 300;
/** the walking stick, its foot at 0,0 */
const Stick: React.FC = () => (
  <g fill="none" strokeLinecap="round">
    <path d={`M0 0V${-STICK + 34}Q0 ${-STICK} -34 ${-STICK}Q-66 ${-STICK} -66 ${-STICK + 34}`} stroke={INK} strokeWidth={19} />
    <path d={`M0 0V${-STICK + 34}Q0 ${-STICK} -34 ${-STICK}Q-66 ${-STICK} -66 ${-STICK + 34}`} stroke="#c07a3a" strokeWidth={11} />
    <path d="M0 -10V0" stroke="#4a2717" strokeWidth={17} />
    <path d={`M-7 ${-STICK + 62}H7`} stroke="#ffc23d" strokeWidth={12} strokeLinecap="butt" />
  </g>
);
/** held at the lower end, hook up */
const HeldStick: React.FC<{t: number; a?: number; slip?: boolean}> = ({t, a = 0, slip = true}) => (
  <g>
    <g transform={`rotate(${a}) translate(0 90)`}><Stick /></g>
    {slip && <Slip t={t} x={0} y={-4} s={0.62} hat={1} />}
  </g>
);
const Brush: React.FC = () => (
  <g transform="rotate(14)" {...K}>
    <path d="M-6 46L-5 -34H5L6 46Z" fill="#ffc23d" />
    <path d="M-7 -34H7V-48H-7Z" fill="#c9d3dc" />
    <path d="M-8 -48Q-12 -70 2 -84Q12 -68 8 -48Z" fill={RED} />
  </g>
);
const PILE: [number, number][] = [[0, -12], [-54, -12], [54, -12], [-27, -54], [27, -54], [0, -96]];
/** n laddoos on a plate, bottom middle at 0,0 */
const Plate: React.FC<{t: number; n: number; s?: number}> = ({t, n, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-112 -20Q-70 0 -40 0H40Q70 0 112 -20Z" fill="#dfe7ee" {...K} />
    <ellipse cy={-20} rx={112} ry={15} fill="#f7fafc" {...K} />
    {PILE.slice(0, n).map(([x, y], i) => <Thing key={i} t={t} id="laddoo" x={x} y={y} w={58} shade={0} still />)}
  </g>
);
const TOP = G - high('stool', 180); // top of the little table
const Table: React.FC<{t: number; x: number; n: number; hop?: number}> = ({t, x, n, hop}) => (
  <g>
    <Thing t={t} id="stool" x={x} w={180} still />
    <Act t={t} x={x} y={TOP + 4} w={200} h={130} hop={hop} high={22} shade={0}><Plate t={t} n={n} /></Act>
  </g>
);
/** a laddoo that flies from one point into a mouth */
const Flying: React.FC<{t: number; a: number; d?: number; from: [number, number]; to: [number, number]; up?: number}> = ({t, a, d = 0.55, from, to, up = 110}) => {
  const q = (t - a) / d;
  if (q < 0 || q > 1) return null;
  return <Thing t={t} id="laddoo" x={mix(from[0], to[0], q)} y={mix(from[1], to[1], q) - 4 * q * (1 - q) * up + 20} w={mix(58, 34, q)} a={q * 300} shade={0} still />;
};
/** what sits on Dada's head and face: the cap, a mouth that opens (0 to 1) and full cheeks (0 to 1) */
const dadaHead = (t: number, {cap = true, sit = false, open = 0, full = 0, lift = 0}: {cap?: boolean; sit?: boolean; open?: number; full?: number; lift?: number} = {}) => (
  <g>
    {open > 0.02 && <g transform="translate(0 99)"><ellipse rx={12 + 7 * open} ry={2 + 17 * open} cy={10 * open} fill="#6d1f2c" stroke="#8a3430" strokeWidth={3} /><ellipse rx={9 * open} ry={5 * open} cy={20 * open} fill="#f27d76" /></g>}
    {full > 0.02 && [-1, 1].map((d) => <ellipse key={d} cx={d * 25} cy={87} rx={14 * full} ry={(16 + sn(t, 0.5, d * 0.25) * 4) * full} fill="#d98a63" stroke="#a65a36" strokeWidth={1.5} />)}
    {cap && <g transform={`translate(${sit ? -19 : 0} ${(sit ? 25 : 19) - lift})`}><Topi s={sit ? 1.07 : 1} /></g>}
  </g>
);
const DADA_Y = 960 - 586, // where the caps sit
  DADI_Y = 960 - 545,
  MOUTH = DADA_Y + 104;
const Grin: React.FC<{k: number}> = ({k}) => (k < 0.02 ? null : (
  <g transform={`translate(0 71) scale(${k} ${0.4 + 0.6 * k})`}>
    <path d="M-20 -3Q0 4 20 -3Q17 16 0 17Q-17 16 -20 -3Z" fill="#6d1f2c" stroke="#8a3430" strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M-16.500 -1Q0 5 16.500 -1L14 6Q0 11 -14 6Z" fill="#fff" />
  </g>
));
const inkNose = <circle cx={3} cy={77} r={5} fill={RED} />;

// ---- the veranda
const Room: React.FC<{t: number; shots: [number, number, number, number][]; knocks?: number[]; line?: boolean; children?: React.ReactNode}> = ({t, shots, knocks, line, children}) => (
  <Stage t={t} place="veranda" h={H} floor={G} shots={shots} knocks={knocks}>
    {line && <path d="M1178 468Q1440 506 1700 462" stroke="#b5522f" strokeWidth={6} fill="none" />}
    {children}
  </Stage>
);
const A = 1310, B = 1560, LY = 484, TX = 1545; // the two slips on the thread
const SX = 560, SY = 935; // the stick next to the swing
const Crow: React.FC<{t: number; x?: number; y?: number; hop?: number | number[]; a?: number; flip?: any; id?: string}> = ({t, x = 745, y = 648, ...p}) => <Animal t={t} id="crow" x={x} y={y} high={24} shade={0} {...p} />;
const Sleeper: React.FC<{t: number; lift?: number}> = ({t, lift = 0}) => (
  <g>
    <Who t={t} name="dada" pose="sit" flip x={345} y={868} mood="proud" shade={0.5} look="down" a={sn(t, 3.4) * 1.2} hat={dadaHead(t, {lift, sit: true})} />
    <Puffs t={t} at={[L(0), L(3) + 2]} x={330} y={440} text="Z" size={44} />
  </g>
);
const Leaning: React.FC<{t: number; hop?: number}> = ({t, hop}) => <Act t={t} x={SX} y={SY} w={60} h={STICK} a={5} hop={hop} high={26}><Stick /></Act>;
const KNOT: [number, number] = [SX + 20, SY - 226];

const S0: React.FC<{t: number}> = ({t}) => {
  const hat = wd(0, 'टोपी'), kab = wd(0, 'कबीर') - 0.12, two = wd(0, 'दो'), slips = wd(0, 'पर्चियाँ'), write = wd(0, 'लिख');
  if (t < kab) {
    // the line that gets a hat: it lives on the little table, among the laddoos
    const fall = pr(t, hat - 0.45, hat, (x) => x * x), bow = sn(cl((t - hat - 0.25) / 0.7), 2) * 16;
    return (
      <Room t={t} shots={[[0, 1440, 690, 1.7], [hat, 1440, 650, 2], [kab, 1440, 650, 2.05]]} knocks={[hat]}>
        <Table t={t} x={1560} n={5} />
        <Thing t={t} id="stool" x={1340} w={210} still />
        <g transform={`rotate(${bow} 1340 ${G - high('stool', 210)})`}>
          <Sign t={t} sign="ा" size={230} c="#ffb52e" x={1340} y={G - high('stool', 210) + 6} drop={0.4} shake={wd(0, 'गड़बड़')} face={[[0, 'calm'], [wd(0, 'छोटी-सी'), 'wow'], [hat, 'proud']]} />
          {t > hat - 0.45 && <g transform={`translate(1340 ${mix(200, G - high('stool', 210) - 139, fall)}) rotate(${(1 - fall) * 30})`}><Topi s={1.15} /></g>}
        </g>
        <Crow t={t} x={1800} y={722} flip hop={hat + 0.1} />
      </Room>
    );
  }
  const wipe = (a: number) => pr(t, a, a + 0.55);
  return (
    <Room t={t} line shots={[[kab, 1330, 680, 1.45], [slips, 1400, 650, 1.5], [L(1), 1420, 650, 1.55]]}>
      <Table t={t} x={TX} n={5} />
      {t > two - 0.1 && <Act t={t} x={A} y={LY + 70} show={two - 0.1} shade={0}><Slip t={t} x={0} y={-70} wipe={wipe(slips + 0.1)} /></Act>}
      {t > slips - 0.1 && <Act t={t} x={B} y={LY + 70} show={slips - 0.1} shade={0}><Slip t={t} x={0} y={-70} wipe={wipe(write + 0.45)} /></Act>}
      <Who t={t} name="kabir" walk={[[kab, 960], [two - 0.1, 1190], [write + 0.05, 1190], [write + 0.4, 1430]]} pose="reach" mood="happy" look="up" hold={<Brush />} />
    </Room>
  );
};

const S1: React.FC<{t: number}> = ({t}) => {
  const stick = wd(1, 'छड़ी'), go = wd(1, 'लिए') + 0.05, dadi = wd(1, 'दादी'), lad = wd(1, 'लड्डुओं');
  return (
    <Room t={t} line shots={[[L(1) - 1, 560, 600, 1.45], [go, 600, 600, 1.5], [dadi, 1440, 650, 1.45], [L(2), 1460, 650, 1.5]]}>
      <Sleeper t={t} />
      <Leaning t={t} hop={stick} />
      <Crow t={t} hop={stick + 0.25} flip={t < go} />
      <Slip t={t} x={A} y={LY} />
      <Slip t={t} x={B} y={LY} />
      <Table t={t} x={TX} n={t > lad ? 6 : 5} hop={lad} />
      {t > lad - 0.5 && t <= lad && <Thing t={t} id="laddoo" x={TX} y={TOP - 92} w={58} drop={lad} shade={0} still />}
      <Who t={t} name="dadi" x={1765} flip hop={lad + 0.1} high={26} mood={[[0, 'calm'], [dadi, 'happy'], [lad + 0.3, 'proud']]} look={[TX, 800]} />
      <Who t={t} name="kabir" walk={[[L(1) - 0.3, 1040], [L(1) + 0.3, 900], [go, 900], [dadi, 1090]]} pose={[[0, 'stand'], [dadi, 'stand'], [lad, 'think']]} mood={[[0, 'happy'], [lad, 'think']]} look={[[0, 'left'], [dadi, 'right']]} hat={inkNose} />
    </Room>
  );
};

const S2: React.FC<{t: number}> = ({t}) => {
  const think = wd(2, 'सोचा'), cap = wd(2, 'टोपी'), name = wd(2, 'उनके'), sign = wd(2, 'मात्रा'), hat = wd(2, 'पहना') + 0.15;
  const fly = pr(t, hat - 0.4, hat), lift = Math.abs(sn(cl((t - cap) / 0.9), 1)) * 6;
  return (
    <Room t={t} line shots={[[L(2) - 1, 1000, 690, 1.5], [think + 0.1, 980, 690, 1.55], [cap - 0.1, 470, 545, 1.8], [name - 0.4, 480, 545, 1.85], [name + 0.3, 1160, 600, 1.45], [hat, 1290, 580, 1.7], [L(3), 1290, 590, 1.8]]} knocks={[hat]}>
      <Sleeper t={t} lift={lift} />
      <Leaning t={t} />
      <Crow t={t} hop={[cap, hat + 0.2]} />
      <Slip t={t} x={A} y={LY} hat={t > hat - 0.4 ? cl((t - hat + 0.4) / 0.1) : 0} dx={(1 - fly) * -0.5} dy={(1 - fly) * 0.8 - Math.sin(fly * Math.PI) * 0.7} a={t > sign ? sn(t, 0.5) * 5 * cl(1 - (t - sign) / 0.7) : 0} />
      <Slip t={t} x={B} y={LY} />
      <Table t={t} x={TX} n={6} />
      <Who t={t} name="kabir" walk={[[name, 1000], [hat - 1.3, 1000], [hat - 0.6, 1190], [hat, 1190], [hat + 0.22, 1070]]} flip={[[0, true], [name + 0.3, false], [hat + 0.1, true], [hat + 0.23, false]]} pose={[[0, 'think'], [name + 0.2, 'stand'], [hat - 0.6, 'reach'], [hat, 'stand'], [hat + 0.34, 'point']]} mood={[[0, 'think'], [cap - 0.6, 'wow'], [name, 'sly'], [hat + 0.3, 'proud']]} look={[[0, [345, 500]], [hat - 0.6, 'up']]} hold={t > name + 0.2 && t < hat + 0.05 ? <Brush /> : ''} hat={inkNose} />
      <Say t={t} at={[name - 0.1, hat - 1.15]} x={975} y={392} to={[1010, 560]} think w={180}>
        <g transform="translate(0 66)">
          <rect x={-9} y={-96} width={18} height={104} rx={5} fill="#4a2717" />
          <rect x={-46} y={-100} width={92} height={15} rx={5} fill="#4a2717" />
          <g transform={`translate(0 ${-98 - 34 * (1 - pr(t, name + 0.4, sign))})`}><Topi s={0.9} /></g>
        </g>
      </Say>
    </Room>
  );
};

/** the slip on the stick, which comes close to be read (q = 0 to 1) */
const BIG: [number, number, number] = [1090, 190, 2.9];
const Close: React.FC<{t: number; q: number; straight?: boolean; a?: number; hat?: number; dy?: number; from?: [number, number]; to?: [number, number, number]}> = ({t, q, a = 0, hat = 1, dy = 0, from = KNOT, to = BIG, straight}) => {
  const e = eio(q);
  return <Slip t={t} x={mix(from[0], to[0], e)} y={mix(from[1], to[1], e)} s={mix(1, to[2], e)} a={a} hat={hat} dy={dy} straight={straight} />;
};

const S3: React.FC<{t: number}> = ({t}) => {
  const tie = wd(3, 'बाँध'), you = wd(3, 'अब'), ask = wd(3, 'दादा'), or = wd(3, 'या'), q = cl((t - you) / 0.6);
  const swing = t > you ? sn(t - you, 1.5) * 9 * Math.exp(-0.9 * (t - you)) : t > tie ? sn(t - tie, 0.5) * 8 * Math.exp(-3 * (t - tie)) : 0;
  const tip = t > ask ? (Math.floor((t - ask) / 0.9) % 2 ? 14 : -10) : 0;
  return (
    <Room t={t} line shots={[[L(3) - 1, 900, 680, 1.4], [tie, 740, 625, 1.45], [you, 780, 625, 1.4], [you + 0.7, 1060, 540, 1.16], [L(4), 1080, 530, 1.26]]}>
      <Sleeper t={t} />
      <Leaning t={t} hop={tie - 0.1} />
      <Crow t={t} x={695} hop={[ask, or, LE(3) + 0.8]} a={tip} />
      <Slip t={t} x={B} y={LY} />
      <Table t={t} x={TX} n={6} />
      <Who t={t} name="kabir" walk={[[L(3) - 0.3, 1130], [tie - 0.35, 740], [you, 740], [you + 1, 1690]]} flip={[[0, false], [you + 1.02, true]]} pose={[[0, 'stand'], [tie - 0.3, 'reach'], [you - 0.1, 'stand'], [you + 1.02, 'point']]} mood={[[0, 'proud'], [tie, 'happy'], [you + 0.8, 'sly']]} look={[[0, 'left'], [you + 0.9, [1090, 450]], [or, 'me'], [LE(3) + 0.9, [1090, 450]]]} hat={inkNose} />
      {t < tie - 0.05 ? <Slip t={t} x={mix(1060, KNOT[0], pr(t, L(3) - 0.3, tie - 0.35))} y={mix(700, KNOT[1], pr(t, L(3), tie - 0.1))} hat={1} s={0.9} /> : <Close t={t} q={q} a={swing} dy={-Math.abs(sn(cl((t - LE(3) - 1) / 0.6), 1)) * 0.06} />}
      <Puffs t={t} at={[LE(3), L(4) - 0.3]} x={1690} y={500} text="?" size={70} />
    </Room>
  );
};

const S4: React.FC<{t: number}> = ({t}) => {
  const yes = wd(4, 'दादी'), hat = wd(4, 'टोपी'), ee = wd(4, 'ई'), say = wd(4, 'दादी', 2) - 0.05, grin = wd(4, 'मुस्कुराता'), q = 1 - cl((t - say + 0.35) / 0.5);
  const up = Math.abs(sn(cl((t - hat) / 1), 1)) * 0.3 + Math.abs(sn(cl((t - ee) / 0.5), 1)) * 0.16;
  return (
    <Room t={t} shots={[[L(4) - 1, 1060, 540, 1.16], [hat, 1060, 500, 1.24], [ee + 0.3, 1080, 480, 1.34], [say + 0.15, 830, 530, 1.75], [grin, 800, 520, 1.85], [L(5), 800, 520, 1.95]]}>
      <Sleeper t={t} />
      <Leaning t={t} />
      <Table t={t} x={TX} n={6} />
      <Who t={t} name="dadi" walk={[[L(4) - 0.35, 300], [yes, 640]]} pose={[[0, 'point'], [say - 0.2, 'stand']]} mood={[[0, 'wow'], [yes, 'happy'], [hat, 'wow'], [say, 'calm'], [grin, 'proud']]} look={[[0, [1090, 450]], [say - 0.2, 'me']]} talk={[say, grin - 0.3]} hat={<Grin k={pr(t, grin - 0.15, grin + 0.25)} />} />
      <Who t={t} name="kabir" walk={[[say - 0.5, 1690], [say + 0.3, 1060]]} flip pose={[[0, 'point'], [say, 'stand']]} mood={[[0, 'happy'], [yes, 'wow'], [say, 'calm'], [grin, 'happy']]} look={[[0, [1090, 450]], [say, 'right']]} talk={[say + 0.3, grin - 0.3]} hat={inkNose} />
      <Close t={t} q={q} dy={-up} a={t > yes ? sn(t - yes, 0.5) * 3 * Math.exp(-3 * (t - yes)) : 0} />
      <Say t={t} at={[say + 0.2, L(5)]} x={880} y={345} to={[695, 455]}>
        <g transform="translate(0 36)"><Name z={104} hat={1} dy={-Math.abs(sn(cl((t - grin) / 0.8), 1)) * 0.25} /></g>
      </Say>
    </Room>
  );
};

/** Papa in a frame; the lines to his father and his mother grow on the words */
const Frame: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-92} y={-112} width={184} height={224} rx={12} fill="#c9802f" {...K} />
    <rect x={-74} y={-94} width={148} height={188} rx={6} fill="#cfeaf7" {...K} strokeWidth={3} />
    <svg x={-72} y={-92} width={144} height={184} viewBox="-72 -92 144 184" overflow="hidden">
      <Who t={t} name="papa" h={640} x={0} y={578} mood="happy" look="me" shade={0} />
    </svg>
  </g>
);
const S5: React.FC<{t: number}> = ({t}) => {
  const me = wd(5, 'दादी'), oh = wd(5, 'चौंके'), papa = wd(5, 'पापा', 1), is = wd(5, 'पापा', 2), dadi = wd(5, 'दादी', 2), and = wd(5, 'और'), mum = wd(5, 'पापा', 3), take = wd(5, 'मम्मी');
  const FX = 960, line = (x1: number, x2: number, a: number) => <path d={`M${x1} 520Q${x1} 330 ${x2} 330`} stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${pr(t, a, a + 0.5)} 2`} opacity={t > a ? 1 : 0} />;
  return (
    <Room t={t} shots={[[L(5) - 1, 700, 600, 1.7], [oh, 720, 560, 1.65], [papa - 0.1, 900, 560, 1.35], [dadi, 960, 560, 1.35], [L(6), 980, 560, 1.42]]} knocks={[oh]}>
      <Crow t={t} x={1800} y={722} flip hop={[oh, take + 0.2]} />
      <g>{t > papa - 0.5 && <Act t={t} x={FX} y={440} drop={papa - 0.05} shade={0}><Frame t={t} x={0} y={-112} /></Act>}</g>
      {line(660, FX - 96, papa + 0.15)}
      {line(1260, FX + 96, mum + 0.1)}
      <Word t={t} text="पापा" tile="card" x={FX} y={535} size={52} show={papa + 0.1} shade={0} />
      <Who t={t} name="dada" x={660} y={G} hop={oh} high={56} pose={[[0, 'stand'], [me - 0.2, 'shrug'], [is + 0.2, 'stand']]} mood={[[0, 'sleepy'], [me, 'think'], [oh - 0.15, 'shock'], [is + 0.2, 'proud'], [dadi, 'calm']]} look={[[0, [800, 760]], [oh, 'me'], [dadi, [1260, 480]], [take, [1180, 600]]]} talk={[[L(5), me + 0.4], [oh + 0.4, is + 0.6]]} hat={dadaHead(t, {lift: t > oh && t < oh + 0.5 ? Math.sin(((t - oh) / 0.5) * Math.PI) * 46 : 0})} />
      {t < take - 0.1 && <g><Act t={t} x={845} y={SY + 15} w={60} h={STICK} a={3} hop={me}><Stick /></Act><Slip t={t} x={858} y={SY - 210} hat={1} a={sn(t, 0.7) * 6 * cl(1 - (t - me) / 1.2) * cl((t - me) * 4)} /></g>}
      <Who t={t} name="dadi" walk={[[dadi - 0.5, 1780], [and, 1260]]} flip pose={[[0, 'stand'], [take - 0.15, 'point']]} mood={[[0, 'happy'], [take, 'laugh']]} look={[[0, [660, 480]], [take, [1000, 600]]]} talk={[[and, take + 0.4]]} hop={take + 0.1} high={20} hold={t > take - 0.1 ? <HeldStick t={t} a={18 + sn(t, 0.8) * 8} /> : ''} />
      <Word t={t} text="दादा" tile="card" x={470} y={640} size={74} show={is + 0.25} hot={['ा', 1]} hotC={BLUE} shade={0} />
      <Word t={t} text="दादी" tile="card" x={1430} y={640} size={74} show={take + 0.25} hot={['ी', 1]} hotC={RED} shade={0} />
    </Room>
  );
};

const PX = 1420; // the table with the laddoos from now on
const S6: React.FC<{t: number}> = ({t}) => {
  const up = wd(6, 'सीधी'), aa = wd(6, 'आ'), sign = wd(6, 'मात्रा'), say = wd(6, 'दादा'), opens = wd(6, 'मुँह'), say2 = wd(6, 'दादा', 2), wideO = wd(6, 'खुला'), lad = wd(6, 'लड्डू', 1), inn = wd(6, 'अंदर') + 0.1, gone = wd(6, 'गया');
  const q = cl((t - L(6) - 0.25) / 0.5) * (1 - cl((t - say + 0.3) / 0.45)), from: [number, number] = [PX, TOP + 22], a = lad - 0.05;
  const open = t < opens ? (t > say && t < say + 0.9 ? 0.35 + 0.3 * Math.abs(sn(t, 0.6)) : 0) : t < say2 - 0.1 ? pr(t, opens, opens + 0.35) : Math.max(pr(t, say2 - 0.1, say2 + 0.1, (x) => 1 - x), pr(t, wideO - 0.25, wideO + 0.1)) * (1 - pr(t, inn, inn + 0.12)), full = pr(t, inn, inn + 0.2);
  return (
    <Room t={t} shots={[[L(6) - 1, 1290, 720, 1.5], [L(6) + 0.3, 1280, 700, 1.5], [up, 1210, 550, 1.34], [sign, 1220, 550, 1.4], [say, 1100, 540, 1.65], [opens + 0.3, 1060, 515, 1.95], [say2, 1190, 560, 1.6], [inn, 1050, 530, 1.9], [L(7), 1020, 520, 2.05]]} knocks={[inn]}>
      <Crow t={t} x={1800} y={722} flip hop={[sign, inn + 0.1]} />
      <Table t={t} x={PX} n={t > a ? 5 : 6} hop={L(6) + 0.1} />
      <Who t={t} name="dada" walk={[[L(6) - 0.6, 780], [L(6) + 0.5, 980]]} mood={[[0, 'calm'], [up, 'wow'], [say, 'happy'], [say2, 'calm'], [lad, 'wow'], [inn + 0.1, 'proud']]} look={[[0, [PX, 800]], [up, [1375, 400]], [say, 'me'], [say2, [PX, 800]], [gone, 'me']]} hop={inn + 0.2} high={26} hat={dadaHead(t, {open, full, lift: pr(t, opens, opens + 0.3) * (1 - pr(t, say2, say2 + 0.2)) * 9})} />
      <Close t={t} q={q} hat={0} from={from} to={[1375, 225, 2.4]} straight={t > up} a={t > aa ? sn(t - aa, 0.4) * 2.5 * Math.exp(-3 * (t - aa)) : 0} />
      <Say t={t} at={[say - 0.02, say2 - 0.15]} x={1215} y={330} to={[1025, 470]}>
        <g transform="translate(0 30)"><Name z={104} straight /></g>
      </Say>
      <Flying t={t} a={a} d={inn - a} from={[PX, TOP - 120]} to={[982, MOUTH]} up={60} />
    </Room>
  );
};

const S7: React.FC<{t: number}> = ({t}) => {
  const stick = wd(7, 'छड़ी'), kite = wd(7, 'पतंग'), down = wd(7, 'उतारी'), goat = wd(7, 'बकरी'), dance = wd(7, 'नाचना'), F = 930;
  const q = cl((t - down) / 0.9), turned = t > goat - 0.25, a = turned ? 14 + sn(t, 0.5) * 16 : mix(12, 24, pr(t, stick - 0.1, kite)) - 14 * Math.sin(cl((t - down + 0.15) / 0.5) * Math.PI);
  return (
    <Stage t={t} place="garden" h={H} floor={F} shots={[[L(7) - 1, 1130, 560, 1.3], [kite, 1180, 480, 1.5], [down + 0.3, 1120, 560, 1.4], [goat, 900, 600, 1.35], [L(8), 880, 580, 1.42]]} front={<Near t={t} kind="flowers" side="left" />}>
      <Animal t={t} id="goat" walk={[[down + 0.1, 330], [goat + 0.2, 720]]} dance={[dance - 0.1, L(8) + 0.5]} hop={[dance + 0.9, dance + 1.5]} high={50} />
      {t < down + 0.05 && <path d="M1290 250Q1270 210 1300 150" stroke="#b5522f" strokeWidth={4} fill="none" />}
      <g transform={`translate(${mix(1290, 1390, q) + sn(t, 0.9) * 26 * (q > 0 && q < 1 ? 1 : 0)} ${mix(376, F - 16, q * q)}) rotate(${q ? mix(12, 62, q) : 12 + sn(t, 1.1) * 3})`}><Thing t={t} id="kite" x={0} y={30} w={130} shade={0} still /></g>
      <Who t={t} name="dadi" walk={[[L(7) - 0.5, 860], [stick - 0.1, 1080]]} pose="point" flip={[[0, false], [goat - 0.25, true]]} mood={[[0, 'happy'], [kite - 0.2, 'wow'], [down, 'laugh'], [goat, 'happy'], [dance, 'laugh']]} look={turned ? [720, 760] : [1290, 320]} hop={[down - 0.1, dance + 0.6]} high={34} hold={<HeldStick t={t} a={a} />} />
      <Puffs t={t} at={[dance - 0.1, L(8) + 0.4]} x={700} y={560} text="note" size={60} />
      {t > goat && (
        <Act t={t} x={mix(1500, 380, cl((t - goat) / 2.7))} y={370 + sn(t, 0.55) * 20} shade={0} flip>
          <Animal t={t} id="crow" x={0} y={0} shade={0} a={-12} />
          <Thing t={t} id="laddoo" x={60} y={-72} w={50} shade={0} still />
        </Act>
      )}
    </Stage>
  );
};

/** grandmother with the stick on the left, grandfather with the plate on his palm on the right */
const DX = 560, EX = 1290;
const S8: React.FC<{t: number}> = ({t}) => {
  const see = wd(8, 'ग़लती'), stop = wd(8, 'रुकिए'), hat = wd(8, 'टोपी'), here = wd(8, 'इधर'), there = wd(8, 'उधर') + 0.25, q = pr(t, here, there);
  return (
    <Room t={t} shots={[[L(8) - 1, 930, 620, 1.2], [see - 0.1, 930, 690, 1.5], [stop, 930, 640, 1.4], [hat, 930, 520, 1.2], [L(9), 930, 510, 1.24]]} knocks={[see]}>
      <Crow t={t} x={1800} y={722} flip hop={see} />
      <Who t={t} name="dadi" x={DX} pose="point" mood={[[0, 'laugh'], [stop, 'wow'], [there, 'worry']]} look={[[0, 'right'], [hat, [930, 300]]]} hold={<HeldStick t={t} a={-6 + sn(t, 1.6) * 5} />} />
      <Who t={t} name="dada" x={EX} pose="shrug" mood={[[0, 'happy'], [stop, 'wow'], [there, 'worry']]} look={[[0, [1460, 480]], [stop, [960, 640]], [hat, [930, 300]]]} hat={dadaHead(t)} hold={<g transform="translate(6 4)"><Plate t={t} n={4} s={0.9} /><Slip t={t} x={0} y={-4} s={0.8} /></g>} />
      <Who t={t} name="kabir" walk={[[L(8) - 0.4, 1180], [see - 0.1, 930]]} pose={[[0, 'stand'], [stop, 'point'], [hat, 'stand']]} mood={[[0, 'happy'], [see, 'shock'], [stop, 'worry'], [hat, 'think'], [there, 'happy']]} flip={[[0, false], [see + 0.35, true], [see + 0.75, false]]} look={[[0, 'right'], [hat, 'up']]} hop={see} talk={[stop, LE(8)]} hold={t > stop - 0.1 ? <Brush /> : ''} hat={inkNose} />
      <Say t={t} at={[hat - 0.35, L(9) + 0.05]} x={930} y={322} to={[930, 560]} think w={330}>
        <g transform="translate(0 -58) scale(.74)">
          <Slip t={t} x={125} y={0} thread={0} />
          <Slip t={t} x={-125} y={0} hat={1} dx={(q * 250) / 98} dy={-Math.sin(q * Math.PI) * 0.9} thread={0} />
        </g>
      </Say>
    </Room>
  );
};

const S9: React.FC<{t: number}> = ({t}) => {
  const no = wd(9, 'नहीं'), both = wd(9, 'दोनों'), sweet = wd(9, 'मीठी'), leave = wd(9, 'मत'), child = wd(9, 'बेटा'), eat = sweet - 0.05, inn = eat + 0.5;
  const y0 = G - (1317 - 330) * 0.455; // his palm
  return (
    <Room t={t} shots={[[L(9) - 1, 930, 510, 1.24], [no, 930, 600, 1.3], [both + 0.4, 930, 610, 1.38], [sweet, 1180, 560, 1.5], [leave, 960, 620, 1.35], [L(10), 930, 620, 1.42]]} knocks={[no]}>
      <Crow t={t} x={1800} y={722} flip hop={no} />
      <Who t={t} name="dadi" walk={[[L(9), DX], [no, 640]]} pose="point" mood={[[0, 'shock'], [no, 'cross'], [both + 0.5, 'sly'], [sweet, 'happy']]} look={[930, 660]} hop={no - 0.05} high={36} talk={[[L(9), both], [sweet - 0.3, LE(9)]]} hold={<HeldStick t={t} a={t > leave && t < child + 0.4 ? mix(-6, 16, Math.sin(cl((t - leave) / 0.9) * Math.PI)) : -6} />} />
      <Who t={t} name="dada" x={EX} pose="shrug" mood={[[0, 'shock'], [no, 'cross'], [both + 0.5, 'sly'], [sweet, 'happy'], [inn, 'proud']]} look={[[0, [930, 660]], [sweet - 0.3, [1380, 480]], [leave, [930, 660]]]} hop={no - 0.05} high={36} talk={[L(9), both]} hat={dadaHead(t, {open: pr(t, eat, eat + 0.25) * (1 - pr(t, inn, inn + 0.1)), full: pr(t, inn, inn + 0.15)})} hold={<g transform="translate(6 4)"><Plate t={t} n={t > eat ? 3 : 4} s={0.9} /><Slip t={t} x={0} y={-4} s={0.8} /></g>} />
      <Flying t={t} a={eat} d={0.5} from={[EX + 160, y0 - 78]} to={[EX - 8, MOUTH - 10]} up={70} />
      <Who t={t} name="kabir" x={930} hop={no} high={50} shake={no + 0.3} flip={t > leave && t < child + 0.3} mood={[[0, 'happy'], [no, 'shock'], [both + 0.6, 'worry'], [sweet + 0.4, 'think'], [child, 'happy']]} look={[[0, 'left'], [sweet - 0.2, 'right'], [child, 'me']]} hold={t < leave + 0.15 ? <Brush /> : ''} hat={inkNose} />
      {t > leave + 0.15 && t < leave + 1 && (() => {
        const k = (t - leave - 0.15) / 0.85;
        return <g transform={`translate(${mix(880, 470, k)} ${mix(810, 900, k) - 4 * k * (1 - k) * 600}) rotate(${-k * 460})`}><Brush /></g>;
      })()}
      <Say t={t} at={[no - 0.05, sweet - 0.3]} x={930} y={318} to={[EX - 55, 440]} text="नहीं!" size={96} />
      <Say t={t} at={[no - 0.05, sweet - 0.3]} x={930} y={318} to={[715, 440]} text="नहीं!" size={96} />
    </Room>
  );
};

const S10: React.FC<{t: number}> = ({t}) => {
  const off = wd(10, 'टोपी') - 0.1, on = wd(10, 'पहन') + 0.1, slip = wd(10, 'पर्ची'), hat = wd(10, 'टोपी', 2), her = wd(10, 'दादी', 2), E = LE(10);
  const M = 800, N = 1080, q = pr(t, off, on), beat = Math.abs(sn(cl((t - hat) / 0.9), 1)) * 0.28;
  const e1 = E + 0.35, e2 = E + 0.85, put = E + 2.15, crow = E + 3.1, n = 3 - (t > e1 ? 1 : 0) - (t > e2 ? 1 : 0);
  const close = cl((t - slip + 0.1) / 0.5) * (1 - cl((t - E - 0.1) / 0.4));
  return (
    <Room t={t} shots={[[L(10) - 1, 940, 600, 1.45], [off, 940, 540, 1.6], [on, 900, 540, 1.6], [slip + 0.3, 760, 540, 1.38], [E, 760, 530, 1.44], [E + 0.9, 1120, 640, 1.42], [put, 1280, 660, 1.5], [E + 5, 1300, 680, 1.6]]}>
      <Table t={t} x={PX} n={n} hop={put + 0.05} />
      <Who t={t} name="dada" x={N} pose={[[0, 'stand'], [on, 'shrug'], [hat, 'stand']]} mood={[[0, 'calm'], [off, 'shock'], [on, 'wow'], [hat, 'calm'], [e1, 'wow'], [e1 + 0.45, 'proud']]} look={[[0, 'left'], [off, 'up'], [on, [M, 430]], [E, [PX, 800]]]} hat={dadaHead(t, {cap: t < off, open: pr(t, e1, e1 + 0.2) * (1 - pr(t, e1 + 0.45, e1 + 0.55)), full: pr(t, e1 + 0.45, e1 + 0.6)})} />
      <Who t={t} name="dadi" x={M} flip={false} pose={[[0, 'point'], [on - 0.05, 'stand'], [her, 'laugh'], [E, 'stand']]} mood={[[0, 'sly'], [on, 'proud'], [slip, 'happy'], [her, 'laugh'], [E, 'happy'], [e2, 'wow'], [e2 + 0.55, 'proud']]} look={[[0, [N, 400]], [slip, [480, 500]], [E, [PX, 800]]]} talk={[slip, her]} hop={her} high={30} hat={t > on ? <g transform={`translate(${t > her && t < E ? -14 : 0} ${21 - beat * 36})`}><Topi s={1} /></g> : undefined} />
      {t >= off && t <= on && <g transform={`translate(${mix(N, M, q)} ${mix(DADA_Y + 19, DADI_Y + 20, q) - Math.sin(q * Math.PI) * 130}) rotate(${-360 * q})`}><Topi /></g>}
      <Petals t={t} a={on} x={M} y={420} n={20} />
      <Act t={t} x={600} y={G - 12} w={60} h={STICK} a={-3}><Stick /></Act>
      {t < slip - 0.1 || close <= 0 ? null : <Close t={t} q={close} dy={-beat} from={[590, 720]} to={[440, 290, 2]} />}
      {close <= 0 && <Slip t={t} x={590} y={G - 240} hat={1} />}
      <Slip t={t} x={PX} y={TOP + 22} s={0.8} />
      <Flying t={t} a={e1} d={0.5} from={[PX, TOP - 50]} to={[N, MOUTH - 10]} />
      <Flying t={t} a={e2} d={0.6} from={[PX, TOP - 50]} to={[M + 2, DADI_Y + 75]} up={190} />
      {t > E + 1 && <Who t={t} name="kabir" walk={[[E + 1.1, 1900], [put - 0.25, 1590]]} flip pose={[[0, 'stand'], [put - 0.2, 'point'], [put + 0.5, 'stand']]} mood={[[0, 'sly'], [put + 0.3, 'proud'], [crow + 0.2, 'wow'], [crow + 1, 'sly']]} look={[[0, 'left'], [crow, [1250, 760]]]} hat={inkNose} />}
      {t > put - 0.2 && <Act t={t} x={PX} y={TOP - 60} show={put - 0.2} shade={0}><path d="M0 4V-60" stroke="#c07a3a" strokeWidth={6} strokeLinecap="round" /><Slip t={t} x={0} y={-134} s={0.5} name="कबीर" thread={6} /></Act>}
      {t > crow - 0.5 && (
        <g>
          <Animal t={t} id="crow" x={1205} y={G} drop={crow} flip={[[0, false], [crow + 1.25, true]]} />
          <Slip t={t} x={t > crow + 1.25 ? 1148 : 1258} y={G - 118 + pr(t, crow + 0.8, crow + 1.2) * 20 + (t < crow ? -1100 * (1 - ((t - crow + 0.5) / 0.5) ** 2) : 0)} s={0.5} name="कौआ" a={pr(t, crow + 0.8, crow + 1.2) * 20} thread={6} />
        </g>
      )}
    </Room>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, k: 'cut'},
  {C: S4, k: 'cut'},
  {C: S5, from: ['#ffc23d', 800, 500]},
  {C: S6, k: 'zoom'},
  {C: S7, from: ['#68c466', 960, 560]},
  {C: S8, from: ['#ffc23d', 960, 560]},
  {C: S9, k: 'cut'},
  {C: S10, k: 'cut'},
];
