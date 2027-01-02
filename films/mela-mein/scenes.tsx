// मेला: Joy sees only knees, then everything, then loses Dada, and finds him by his knees.
import React from 'react';
import {L, LE, back, cl, mix, pr, sn, wd, type Scene} from '@kit';
import {Act, Animal, Change, Petals, Puffs, Say, Sign, Stage, Thing, Who, Word, cutAt} from '@class1';

const H = 620, // a grown-up at the fair
  G = 960,
  SEAT = G - 469, // Dada's shoulders
  INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
type Shots = [number, number, number, number][];

// ---- the fair: a wheel that turns, a gate, two stalls
const Wheel: React.FC<{t: number}> = ({t}) => (
  <g transform="translate(1352 366) scale(1.06)">
    <g transform={`rotate(${t * 11})`}>
      <circle r={332} fill="#fff3d6" {...K} />
      {[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 0L-80 -299A310 310 0 0 1 80 -299Z" fill={['#ffb3a1', '#fff3d6', '#ffdf8f', '#fff3d6', '#a9def0', '#fff3d6'][i % 6]} stroke="#fff" strokeWidth={6} />)}
      <circle r={200} fill="none" stroke="#fff" strokeWidth={9} />
      <circle r={312} fill="none" stroke="#ef6a5a" strokeWidth={14} />
    </g>
    <path d="M-14 0L-196 392H-160L0 40L160 392H196L14 0Z" fill="#e8604f" {...K} />
    <circle r={44} fill="#ffc23d" {...K} />
    <circle r={20} fill="#fff3d6" />
    {[...Array(12)].map((_, i) => {
      const a = ((i * 30 + 15 + t * 11) * Math.PI) / 180;
      return (
        <g key={i} transform={`translate(${Math.sin(a) * 312} ${-Math.cos(a) * 312}) rotate(${sn(t, 2.3, i * 0.2) * 7})`} {...K} strokeWidth={4}>
          <path d="M-26 8V46M26 8V46" />
          <path d="M-34 12Q0 -22 34 12Z" fill={['#ef4f5f', '#ffc23d', '#3fa9a0', '#9a6fd0'][i % 4]} />
          <path d="M-32 44H32L24 74H-24Z" fill={['#ff8a7a', '#ffd978', '#7fd0c8', '#c3a2ea'][i % 4]} />
        </g>
      );
    })}
  </g>
);
const Awning: React.FC<{w: number; c: string; y?: number}> = ({w, c, y = 300}) => (
  <g {...K}>
    {[...Array(8)].map((_, i) => {
      const a = -w / 2 + 24 + (i * (w - 48)) / 8, b = a + (w - 48) / 8, p = -w / 2 - 20 + (i * (w + 40)) / 8, q = p + (w + 40) / 8;
      return <path key={i} d={`M${a} ${y}H${b}L${q} ${y + 78}Q${(p + q) / 2} ${y + 118} ${p} ${y + 78}Z`} fill={i % 2 ? '#fff6e2' : c} />;
    })}
  </g>
);
/** a stall: who stands behind, what lies on the counter (top at 740), the board above */
const Stall: React.FC<{x: number; w: number; c: string; inside?: React.ReactNode; children?: React.ReactNode}> = ({x, w, c, inside, children}) => (
  <g>
    <g transform={`translate(${x} 0)`}>
      <rect x={-w / 2 + 12} y={350} width={w - 24} height={480} fill="#ffe9c2" />
      <path d={`M${-w / 2 + 12} 350H${w / 2 - 12}V470H${-w / 2 + 12}Z`} fill="#d99a5c" opacity={0.3} />
    </g>
    {inside}
    <g transform={`translate(${x} 0)`} {...K}>
      <path d={`M${-w / 2 + 8} 350V${G}M${w / 2 - 8} 350V${G}`} strokeWidth={22} />
      <path d={`M${-w / 2 + 8} 350V${G}M${w / 2 - 8} 350V${G}`} strokeWidth={12} stroke="#e9b25a" />
      <rect x={-w / 2} y={750} width={w} height={G - 750} fill="#fff6e2" />
      {[0, 2, 4, 6].map((i) => <rect key={i} x={-w / 2 + (i * w) / 8 + w / 16} y={750} width={w / 8} height={G - 750} fill={c} stroke="none" />)}
      <rect x={-w / 2} y={750} width={w} height={G - 750} fill="none" />
      <rect x={-w / 2 - 16} y={736} width={w + 32} height={24} rx={8} fill="#c9802f" />
      <Awning w={w} c={c} />
    </g>
    {children}
  </g>
);
const Seller: React.FC<any> = (p) => <Who name="shopkeeper" y={1006} x={370} shade={0} look={[620, 620]} {...p} />;
const JBOARD = {text: 'जलेबी', tile: 'card' as const, size: 122, x: 370, y: 300, tileC: '#ffe08a'};
const Jalebis: React.FC<{t: number; board?: any; seller?: any; out?: boolean}> = ({t, board, seller, out}) => (
  <Stall x={370} w={500} c="#ff9a4d" inside={out ? null : <Seller t={t} {...seller} />}>
    {[[190, 738], [262, 738], [226, 690]].map(([x, y], i) => <Thing key={i} t={t} id="jalebi" x={x} y={y} w={84} shade={0} />)}
    {[[330, 738], [384, 738], [357, 698]].map(([x, y], i) => <Thing key={i} t={t} id="laddoo" x={x} y={y} w={54} shade={0} />)}
    <Word t={t} {...JBOARD} {...board} />
  </Stall>
);
const Mooch: React.FC<{x: number; y: number; k?: number}> = ({x, y, k = 1}) => <path transform={`translate(${x} ${y}) scale(${k})`} d="M0 -8C-26 -34 -62 -12 -104 -30C-92 14 -30 30 0 10C30 30 92 14 104 -30C62 -12 26 -34 0 -8Z" fill="#fff" {...K} />;
const Toys: React.FC<{t: number; monkey?: number; hop?: number; board?: any}> = ({t, monkey, hop, board}) => {
  const p = monkey ? pr(t, monkey, monkey + 0.4, back) : 0,
    y = mix(990, 752, p);
  return (
    <Stall x={1640} w={460} c="#4fb4ea" inside={monkey ? (
      <g>
        <g transform={`rotate(${sn(t, 1.1) * 4 * p} 1640 ${y})`}>
          {p > 0.01 && <Animal t={t} id="monkey_sit" x={1640} y={y} s={1.25} shade={0} />}
          <g transform={`rotate(${sn(t, 0.55) * 5 * (1 - p)} 1640 608)`}><Mooch x={mix(1640, 1676, p)} y={mix(608, y - 180, p)} k={mix(0.95, 0.62, p)} /></g>
        </g>
        <g opacity={1 - pr(t, monkey + 0.3, monkey + 0.6)}><Thing t={t} id="kite" x={1640} y={604 - pr(t, monkey - 0.05, monkey + 0.5) * 330} w={150} shade={0} a={sn(t, 1.9) * 3} /></g>
      </g>
    ) : null}>
      <Thing t={t} id="teddy" x={1500} y={740} w={120} shade={0} hop={hop} />
      <Thing t={t} id="gift" x={mix(1640, 1735, monkey ? pr(t, monkey - 0.3, monkey + 0.02) : 0)} y={740} w={monkey ? 124 : 110} shade={0} hop={monkey && monkey - 0.3} high={70} />
      <Thing t={t} id="ball" x={1812} y={740} w={84} shade={0} hop={hop && hop + 0.2} />
      <Thing t={t} id="toy_car" x={monkey ? 1560 : 1725} y={740} w={120} s={monkey ? 0.01 : 1} shade={0} hop={hop && hop + 0.35} />
      <Thing t={t} id="kite" x={1800} y={610} w={100} shade={0} a={12 + sn(t, 2.2) * 6} />
      <Word t={t} text="खिलौने" tile="card" size={108} x={1640} y={300} tileC="#c9ecff" {...board} />
    </Stall>
  );
};
const Gate: React.FC<{t: number; board?: any}> = ({t, board}) => (
  <g>
    <g {...K}>
      <path d={`M606 ${G}V70M1000 ${G}V70`} strokeWidth={34} />
      <path d={`M606 ${G}V70M1000 ${G}V70`} strokeWidth={24} stroke="#ef6a5a" />
      <path d={`M606 ${G}V70M1000 ${G}V70`} strokeWidth={24} stroke="#fff3d6" strokeDasharray="34 46" strokeLinecap="butt" />
      <path d="M570 78Q803 -30 1036 78L1030 40Q803 -74 576 40Z" fill="#ffc23d" />
      <path d="M700 50V110M906 50V110" strokeWidth={7} />
    </g>
    <clipPath id="gate"><path d="M500 -200H1100V329H500Z" /></clipPath>
    <g clipPath="url(#gate)"><Word t={t} text="मेला" tile="card" size={150} x={803} y={320} tileC="#fff3c4" {...board} /></g>
  </g>
);
/** people strolling far behind */
const Back: React.FC<{t: number}> = ({t}) => (
  <g>
    <Who t={t} name="teacher" h={280} y={826} walk={[[0, 900], [22, 1290], [44, 900], [66, 1290], [88, 900]]} />
    <Who t={t} name="farmer" h={280} y={832} walk={[[0, 1290], [25, 910], [50, 1280], [75, 920], [90, 1150]]} />
  </g>
);
const Fair: React.FC<{t: number; shots: Shots; knocks?: number[]; h?: number; empty?: boolean; children?: React.ReactNode}> = ({t, children, h = H, empty, ...p}) => (
  <Stage t={t} place="fair" h={h} floor={G} {...p}>
    <Wheel t={t} />
    {!empty && <Back t={t} />}
    {children}
  </Stage>
);

// ---- the world as Joy sees it: legs, and above all knees
type Kind = 'dada' | 'jeans' | 'sari' | 'shorts' | 'salwar' | 'trousers';
const SKINS = '#d68e60';
const LOOK: Record<Kind, [string, string, string]> = {dada: ['#f4f4f2', '#cfd6e2', '#6a3f26'], jeans: ['#4f83c4', '#3a679f', '#ef5f5f'], sari: ['#b06fd0', '#8f50b0', '#d9a441'], shorts: ['#3fa9a0', '#2d8780', '#4c9ed9'], salwar: ['#ffb347', '#e08f24', '#c2506f'], trousers: ['#8a7460', '#6c5948', '#3a2b25']};
/** v > 0: walks right, < 0 left, 0: stands. bob: moments when the knees bend */
const Legs: React.FC<{t: number; kind: Kind; x: number; from?: number; v?: number; ph?: number; bob?: number[]; s?: number}> = ({t, kind, x, from = 0, v = 0, ph = 0, bob = [], s = 1}) => {
  const [c, dark, shoe] = LOOK[kind],
    A = 105, T = v ? (4 * A) / Math.abs(v) : 1, d = Math.sign(v) || 1,
    b = bob.reduce((q, a) => q + (t > a && t < a + 0.42 ? Math.sin(((t - a) / 0.42) * Math.PI) : 0), 0);
  const leg = (i: number) => {
    const p = (((t - from) / T + ph + i * 0.5) % 1 + 1) % 1,
      off = v ? (p < 0.5 ? A * (1 - 4 * p) : -A + 4 * A * (p - 0.5)) * d : 0,
      up = v && p >= 0.5 ? Math.sin((p - 0.5) * 2 * Math.PI) : 0,
      hx = (i ? 62 : -62) * (v ? 0.35 : 1),
      fx = hx + off, fy = -34 - up * 60,
      kx = (hx + fx) / 2 + d * (v ? 16 + 62 * up : 0) + (i ? 1 : -1) * b * 44, ky = -400 - up * 34 + b * 26,
      shin = kind === 'shorts' ? SKINS : c;
    return (
      <g key={i} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M${kx} ${ky}L${fx} ${fy - 20}`} stroke={INK} strokeWidth={kind === 'shorts' ? 76 : 92} />
        <path d={`M${kx} ${ky}L${fx} ${fy - 20}`} stroke={shin} strokeWidth={kind === 'shorts' ? 66 : 82} />
        <path d={`M${fx - d * 46} ${fy + 34}Q${fx - d * 52} ${fy - 30} ${fx} ${fy - 26}Q${fx + d * 30} ${fy - 8} ${fx + d * 78} ${fy + 2}Q${fx + d * 104} ${fy + 14} ${fx + d * 98} ${fy + 34}Z`} fill={shoe} stroke={INK} strokeWidth={6} />
        <path d={`M${hx} -900L${kx} ${ky}`} stroke={INK} strokeWidth={122} />
        <path d={`M${hx} -900L${kx} ${ky}`} stroke={c} strokeWidth={112} />
        {kind === 'shorts' && <path d={`M${kx - 58} ${ky - 62}H${kx + 58}`} stroke={dark} strokeWidth={14} />}
        <circle cx={kx} cy={ky} r={kind === 'shorts' ? 47 : 56} fill={kind === 'shorts' ? SKINS : c} stroke={INK} strokeWidth={kind === 'shorts' ? 5 : 0} />
        <path d={`M${kx - 30} ${ky + 22}Q${kx} ${ky + 44} ${kx + 30} ${ky + 22}M${kx - 24} ${ky - 26}Q${kx} ${ky - 42} ${kx + 24} ${ky - 26}`} stroke={kind === 'shorts' ? '#a65a36' : dark} strokeWidth={8} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x + v * (t - from)} ${G}) scale(${s})`}>
      <ellipse rx={170} ry={22} fill="#2b2352" opacity={0.16} />
      {leg(0)}
      {leg(1)}
      {kind === 'sari' && (
        <g {...K}>
          <path d={`M-120 -900L-${128 + sn(t, 1.1) * 8} -96Q0 -70 ${128 + sn(t, 1.3) * 8} -96L120 -900Z`} fill={c} />
          <path d={`M-${128 + sn(t, 1.1) * 8} -96Q0 -70 ${128 + sn(t, 1.3) * 8} -96L128 -136Q0 -110 -128 -136Z`} fill="#ffd25e" />
          {[-56, 56].map((k) => <path key={k} d={`M${k - 34} -372Q${k} ${-344 + b * 20} ${k + 34} -372M${k - 28} -424Q${k} -444 ${k + 28} -424`} stroke={dark} strokeWidth={8} fill="none" />)}
        </g>
      )}
      {kind === 'dada' && (
        <g {...K}>
          <path d={`M-136 -900L-150 ${-560 + b * 16}Q0 -528 150 ${-560 + b * 16}L136 -900Z`} fill="#f7e4bd" />
          <path d="M-140 -584Q0 -556 140 -584" stroke="#dcc08a" fill="none" />
        </g>
      )}
    </g>
  );
};

// ---- Joy sitting: on Dada's shoulders or on the stool. y = the seat, `on` = what he sits on (drawn between him and his legs)
const Sit: React.FC<{t: number; x: number; y: number; on?: React.ReactNode; wide?: number; a?: number; [k: string]: any}> = ({t, x, y, on, wide = 30, a = 0, ...who}) => (
  <g>
    <clipPath id="sit"><rect x={x - 400} y={y - 700} width={800} height={708} /></clipPath>
    <g transform={`rotate(${a} ${x} ${y})`}><g clipPath="url(#sit)"><Who t={t} name="joy" x={x} y={y + 112} shade={0} {...who} /></g></g>
    {on}
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${x + d * wide} ${y - 12}) rotate(${-d * 5 + sn(t, 1.3, d * 0.2) * 5})`} strokeLinecap="round" fill="none">
        <path d="M0 30V92" stroke="#4a2417" strokeWidth={33} />
        <path d="M0 30V92" stroke={SKINS} strokeWidth={26} />
        <path d="M-17 112Q-20 84 0 84Q20 84 17 112Q0 124 -17 112Z" fill="#7a4a2c" stroke="#4a2417" strokeWidth={4} />
        <path d="M-12 101H12" stroke="#a87750" strokeWidth={6} />
        <path d="M0 4V34" stroke="#4a2417" strokeWidth={50} strokeLinecap="butt" />
        <path d="M0 0V33" stroke="#d6ba91" strokeWidth={43} strokeLinecap="butt" />
        <circle r={21.5} fill="#d6ba91" />
      </g>
    ))}
  </g>
);
const Ring: React.FC<{t: number; a: number; b?: number; x: number; y: number; rx: number; ry: number}> = ({t, a, b = 1e9, x, y, rx, ry}) => (t < a || t > b ? null : (
  <g fill="none" strokeLinecap="round" opacity={pr(t, a, a + 0.25)}>
    <ellipse cx={x} cy={y} rx={rx * pr(t, a, a + 0.35, back)} ry={ry * pr(t, a, a + 0.35, back)} stroke="#fff" strokeWidth={17} />
    <ellipse cx={x} cy={y} rx={rx * pr(t, a, a + 0.35, back)} ry={ry * pr(t, a, a + 0.35, back)} stroke="#ef3f4f" strokeWidth={9} strokeDasharray="26 20" strokeDashoffset={-t * 50} />
  </g>
));
/** points at the sign from above, so that nothing lies on the letters */
const Arrow: React.FC<{t: number; a: number; b?: number; x: number; y: number}> = ({t, a, b, x, y}) => (
  <Act t={t} x={x} y={y - 8 - Math.abs(sn(t, 0.9)) * 14} w={50} h={80} shade={0} show={b ? [a, b] : a}>
    <path d="M0 0L-30 -34H-12V-78H12V-34H30Z" fill="#ef3f4f" stroke="#fff" strokeWidth={7} strokeLinejoin="round" paintOrder="stroke" />
  </Act>
);
const Mouse: React.FC<any> = (p) => <Animal id="mouse" shade={0} s={0.72} {...p} />;
const Whip: React.FC<{t: number; i: number}> = ({t, i}) => <Change t={t} at={cutAt(i)} kind="whip" />;

// ---------------------------------------------------------------- scenes
const S0: React.FC<{t: number}> = ({t}) => {
  const front = wd(0, 'आगे'), behind = wd(0, 'पीछे'), all = wd(0, 'चारों'), only = wd(0, 'बस'), end = wd(0, 'घुटने', 4);
  return (
    <Fair t={t} h={760} shots={[[0, 1000, 600, 1.75], [front, 960, 640, 1.7], [behind, 900, 640, 1.6], [all, 960, 620, 1.3], [only, 960, 620, 1.3], [L(1), 960, 650, 1.6]]}>
      <Legs t={t} kind="sari" x={330} v={120} s={0.92} ph={0.2} />
      <Legs t={t} kind="salwar" x={1560} v={-130} from={all - 1} s={0.92} />
      <Legs t={t} kind="jeans" x={1180} bob={[0.5, only, end]} />
      <Legs t={t} kind="trousers" x={430} v={260} from={behind - 1.1} s={0.96} />
      <Legs t={t} kind="dada" x={735} bob={[0.5, front + 0.35, only, end]} />
      <Who t={t} name="joy" h={760} x={960} mood={[[0, 'shock'], [front, 'worry'], [behind, 'shock'], [all, 'worry']]} flip={[[0, false], [behind, true], [all + 0.3, false], [only, true]]} look={[[0, 'right'], [all, 'right'], [end, 'me']]} hop={behind} high={50} />
      <Legs t={t} kind="shorts" x={1640} v={-330} from={front - 0.9} s={1.08} />
      <Legs t={t} kind="jeans" x={220} v={560} from={all - 0.5} s={1.1} />
    </Fair>
  );
};

const S1: React.FC<{t: number}> = ({t}) => {
  const but = wd(1, 'पर'), pocket = wd(1, 'जेब'), ask = wd(1, 'मेला', 2), these = wd(1, 'इन'), knee = wd(1, 'घुटनों'), gap = wd(1, 'पीछे'), q = pr(t, gap - 0.1, gap + 0.5) - pr(t, LE(1) - 0.1, LE(1) + 0.4);
  if (t < but - 0.1)
    return (
      <Fair t={t} shots={[[L(1) - 1, 940, 540, 1.1], [but, 960, 520, 1.03]]}>
        <Gate t={t} board={{hop: wd(1, 'मेला'), high: 24}} />
        <Who t={t} name="joy" pose="cheer" x={930} hop={[L(1) - 0.3, L(1) + 0.3, L(1) + 0.9]} high={215} mood="worry" />
        <Who t={t} name="singer" x={1180} mood="happy" />
        <Who t={t} name="mummy" x={640} flip mood="happy" look="right" />
        <Who t={t} name="papa" x={1010} mood="happy" look="left" />
        <Who t={t} name="dada" x={850} look="up" />
        <Who t={t} name="farmer" x={1420} mood="happy" />
        <Who t={t} name="meenu" x={480} mood="laugh" />
      </Fair>
    );
  return (
    <Fair t={t} h={760} shots={[[but - 0.1, 960, 620, 1.3], [wd(1, 'छोटा') + 0.3, 960, 660, 1.6], [pocket + 0.2, 930, 720, 2], [ask + 0.6, 940, 690, 1.9], [these - 0.2, 980, 660, 1.6], [gap + 0.3, 1110, 560, 1.22], [L(2), 1120, 560, 1.25]]}>
      <Legs t={t} kind="salwar" x={470 - q * 120} s={0.92} bob={[knee, knee + 0.45]} />
      <Legs t={t} kind="trousers" x={1210 - q * 30} s={0.95} bob={[knee, knee + 0.45]} />
      <Legs t={t} kind="jeans" x={1400 + q * 400} bob={[knee, knee + 0.45]} />
      <Legs t={t} kind="dada" x={720 - q * 40} bob={[but, knee, knee + 0.45]} />
      {q > 0.3 && <Petals t={t} a={gap + 0.1} x={1400} y={420} n={26} kind="paper" />}
      <Who t={t} name="joy" h={760} x={960} mood={[[0, 'sad'], [pocket, 'calm'], [ask, 'think'], [these, 'worry'], [gap, 'wow']]} look={[[0, 'up'], [pocket, [915, 800]], [these, 'me'], [gap, [1352, 360]]]} talk={[these, LE(1) - 0.9]} />
      <Mouse t={t} x={925} y={812} s={0.66} peek={[pocket, 99]} hop={[ask, ask + 0.6]} high={10} />
      <Legs t={t} kind="sari" x={1660} v={-430} from={but - 0.6} s={1.1} />
      <Say t={t} at={[ask - 0.1, these - 0.1]} x={770} y={650} to={[893, 772]} text="मेला?" size={54} />
    </Fair>
  );
};

/** Dada with Joy on his shoulders (or on the way up or down: p = 0 on the ground, 1 on top) */
const Ride: React.FC<{t: number; x: number; p?: number; ground?: number; joy?: any; dada?: any}> = ({t, x, p = 1, ground = 130, joy, dada}) => (
  <Sit t={t} x={mix(x - ground, x, p)} y={mix(G - 112, SEAT, p) - Math.sin(cl(p) * Math.PI) * 60} wide={mix(22, 56, cl(p))} {...joy} on={<Who t={t} name="dada" x={x} {...dada} />} />
);

const S2: React.FC<{t: number}> = ({t}) => {
  const up = wd(2, 'कंधों') - 0.15, wow = wd(2, 'वाह'), jh = wd(2, 'झूला'), kh = wd(2, 'रंग-बिरंगे') + 0.35, mi = wd(2, 'मिठाई');
  const p = pr(t, up, up + 0.75, back);
  return (
    <g>
      <Fair t={t} shots={[[L(2) - 1, 920, 720, 1.75], [up, 920, 700, 1.75], [up + 0.8, 980, 400, 1.7], [wow, 980, 400, 1.7], [wow + 0.7, 1000, 540, 1.06], [jh - 0.5, 1000, 540, 1.06], [jh, 1270, 380, 1.5], [jh + 0.5, 1270, 380, 1.55], [kh, 1560, 480, 1.5], [kh + 0.9, 1560, 480, 1.54], [mi - 0.1, 520, 480, 1.5], [L(3), 520, 480, 1.56]]}>
        <Jalebis t={t} seller={{mood: 'happy', look: 'right', hop: mi, high: 16}} />
        <Toys t={t} hop={kh} board={{hop: kh + 0.4, high: 30}} />
        <Word t={t} text="झूला" size={160} x={1284} y={470} show={[jh, kh - 0.1]} />
        <Word t={t} text="मिठाई" size={116} x={746} y={640} show={mi - 0.15} />
        {p < 0.02 ? (
          <g>
            <Who t={t} name="dada" x={1000} look={[850, 760]} />
            <Who t={t} name="joy" x={850} mood={[[0, 'sad'], [L(2) + 0.4, 'think']]} look="up" />
          </g>
        ) : (
          <Ride t={t} x={1000} ground={150} p={p} joy={{pose: [[0, 'stand'], [wow, 'cheer'], [wow + 1, 'stand']], mood: [[0, 'wow'], [wow, 'laugh'], [wow + 1, 'wow']], look: [[0, 'up'], [jh, 'right'], [mi - 0.6, 'left']]}} dada={{look: 'up', hop: wow + 0.1, high: 16}} />
        )}
        {p > 0.98 && t < 99 && <Mouse t={t} x={1000} y={212} show={up + 0.8} />}
        <Petals t={t} a={wow} x={1000} y={400} kind="paper" />
      </Fair>
      <Whip t={t} i={3} />
    </g>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const mela = wd(3, 'मेला'), sign = wd(3, 'ए'), says = wd(3, 'यह'), small = wd(3, 'छोटी'), top = wd(3, 'सबसे'), sits = wd(3, 'बैठती'), like = wd(3, 'बिलकुल'), you = wd(3, 'तुम्हारी');
  return (
    <g>
      <Fair t={t} shots={[[L(3) - 1, 803, 330, 1.75], [mela, 830, 300, 1.8], [says, 900, 350, 1.6], [sign + 0.3, 820, 280, 1.95], [small, 820, 280, 2], [top + 0.3, 850, 300, 1.85], [like, 940, 360, 1.5], [L(4), 950, 360, 1.55]]}>
        <Gate t={t} board={{hop: mela, high: 30, hot: [[0, -1], [sign, 'े']], jump: [[small, 'े'], [top, 'े'], [sits, 'े'], [you, 'े']]}} />
        <Ride t={t} x={1150} joy={{a: t > like ? Math.sin(cl((t - like) / 0.5) * Math.PI * 0.5) * -9 : 0, mood: [[0, 'wow'], [sign, 'think'], [like, 'happy'], [you, 'laugh']], look: [[0, [800, 220]], [like, 'me']], hop: you, high: 26}} dada={{look: [[0, [800, 220]], [like, 'up']], talk: [[says, sign + 1], [small, LE(3)]]}} />
        <Mouse t={t} x={mix(1150, 1108, pr(t, like, like + 0.5))} y={214} flip hop={[mela, you]} high={26} />
        <Arrow t={t} a={sign + 0.4} x={742} y={104} />
        <Ring t={t} a={like + 0.1} x={1136} y={300} rx={122} ry={136} />
      </Fair>
      <Whip t={t} i={4} />
    </g>
  );
};

const LETTER = [262, 372, 478]; // the three letters of the board जलेबी
const S4: React.FC<{t: number}> = ({t}) => {
  const find = wd(4, 'ढूँढो'), j = wd(4, 'जलेबी'), sits = wd(4, 'बैठी'), end = LE(4);
  return (
    <Fair t={t} shots={[[L(4) - 1, 620, 360, 1.5], [find, 620, 340, 1.5], [j, 540, 300, 1.75], [end, 520, 290, 1.8], [L(5), 510, 290, 1.9]]}>
      <Jalebis t={t} seller={{mood: 'think', look: 'up'}} board={{hop: j, high: 20}} />
      <Ride t={t} x={810} joy={{pose: [[0, 'stand'], [j, 'think']], mood: [[0, 'happy'], [j, 'think']], look: [[0, 'me'], [j, [370, 200]]]}} dada={{look: [[0, 'me'], [j, [370, 200]]]}} />
      <Mouse t={t} walk={[[find, 810, 214], [j, LETTER[2], 122], [sits, LETTER[2], 122], [sits + 0.7, LETTER[0], 122], [end + 1, LETTER[0], 122], [end + 1.7, LETTER[2], 122]]} s={0.8} hop={[j + 0.4, sits + 0.9]} high={20} />
      <Puffs t={t} at={[end, L(5) - 1]} x={600} y={200} text="?" size={80} c="#ef4f5f" />
    </Fair>
  );
};

const S5: React.FC<{t: number}> = ({t}) => {
  const mid = wd(5, 'बीच'), top = wd(5, 'ऊपर'), joy = wd(5, 'जॉय'), take = wd(5, 'लेने'), down = wd(5, 'उतरा'), turn = wd(5, 'पीछे') + 0.3, gone = wd(5, 'ग़ायब');
  const p = 1 - pr(t, joy, joy + 0.6);
  return (
    <g>
      <Fair t={t} empty shots={[[L(5) - 1, 510, 290, 1.9], [mid, 480, 280, 2], [top + 0.3, 490, 290, 1.95], [joy + 0.6, 640, 600, 1.35], [down, 640, 620, 1.4], [turn, 720, 640, 1.5], [L(6), 720, 640, 1.75]]}>
        <Jalebis t={t} seller={{mood: [[0, 'happy'], [turn, 'wow']], look: [[0, 'up'], [joy, [640, 640]]], talk: [take, down]}} board={{hot: [[0, -1], [L(5), 'े']], jump: [[mid, 'े'], [top, 'े']]}} />
        <Arrow t={t} a={mid} b={joy + 0.3} x={374} y={112} />
        {p > 0.01 ? (
          <Ride t={t} x={810} p={p} joy={{mood: 'laugh', look: 'left'}} dada={{look: [[0, [370, 200]], [joy, 'left']]}} />
        ) : (
          <g>
            <Who t={t} name="dada" walk={[[joy + 0.75, 810], [joy + 1, 810], [turn + 0.1, 1560]]} look="right" />
            <Who t={t} name="joy" walk={[[joy + 0.6, 680], [take + 0.2, 655]]} flip={[[0, true], [turn, false]]} mood={[[0, 'happy'], [turn, 'calm'], [gone - 0.2, 'shock']]} look={[[0, 'left'], [turn, 'right'], [gone, 'right']]} pose="stand" hold={[[0, ''], [down, 'jalebi']]} holdW={74} hop={gone} high={46} />
          </g>
        )}
        <Mouse t={t} walk={[[L(5), LETTER[2], 122], [mid, 312, 122]]} hop={[top]} s={0.8} high={30} />
        <Puffs t={t} at={[joy + 0.4, turn - 0.4]} x={1000} y={520} text="note" size={70} />
        <Ring t={t} a={turn + 0.2} x={850} y={700} rx={105} ry={250} />
        <Puffs t={t} at={[gone - 0.2, L(6)]} x={850} y={640} text="?" size={90} c="#ef4f5f" />
      </Fair>
    </g>
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const how = wd(6, 'कितने'), yrs = wd(6, 'सत्तर'), but = wd(6, 'पर'), alone = wd(6, 'अकेले'), shy = wd(6, 'घबरा');
  const bite = Math.floor(cl((t - L(6)) / 7) * 5) / 5; // the mouse eats while they talk
  return (
    <g>
      <Fair t={t} shots={[[L(6) - 1, 640, 640, 1.6], [how - 0.3, 600, 640, 1.65], [how + 0.3, 480, 600, 1.85], [yrs - 0.2, 480, 600, 1.85], [yrs + 0.5, 680, 560, 1.42], [alone, 700, 560, 1.45], [L(7), 620, 600, 1.7]]}>
        <Jalebis t={t} seller={{mood: [[0, 'worry'], [how, 'think'], [yrs + 0.4, 'wow'], [alone, 'happy']], look: [[0, [600, 620]]], talk: [how, yrs - 0.25]}} />
        <clipPath id="bite"><path d={`M400 600H${528 - bite * 84}q-14 20 0 40q-14 20 0 40q-14 20 0 40V760H400Z`} /></clipPath>
        <g clipPath="url(#bite)"><Thing t={t} id="jalebi" x={482} y={738} w={92} shade={0} still={true as any} /></g>
        <Mouse t={t} x={556 - bite * 62} y={738} flip s={0.72} hop={[0.2, 0.4, 0.6, 0.8].map((q) => L(6) + q * 7 - 0.3)} high={12} />
        <Who t={t} name="joy" x={660} flip pose={[[0, 'stand'], [how, 'think'], [yrs - 0.1, 'stand']]} mood={[[0, 'worry'], [how, 'think'], [yrs, 'calm'], [but, 'worry']]} look={[370, 520]} talk={[[L(6), wd(6, 'जॉय') - 0.1], [yrs, but - 0.1], [but, LE(6)]]} hold={[[0, 'jalebi']]} holdW={74} />
        <Say t={t} at={[yrs, L(7) - 0.5]} x={980} y={440} to={[730, 610]} w={230} size={56} think>
          <g transform="translate(0 112)"><Who t={t} name="dada" h={250} x={0} y={0} shade={0} pose={[[0, 'stand'], [alone, 'shrug']]} shake={[shy, shy + 0.5]} look={[[0, 'me'], [alone, 'left'], [shy, 'right']]} /></g>
        </Say>
      </Fair>
      <Whip t={t} i={7} />
    </g>
  );
};

const STOOL = 640; // its seat
const Stool: React.FC<{x: number}> = ({x}) => (
  <g transform={`translate(${x} ${G})`} {...K}>
    <ellipse rx={92} ry={13} fill="#2b2352" opacity={0.18} stroke="none" />
    <path d={`M-48 ${STOOL - G + 20}L-78 0H-56L-24 ${STOOL - G + 20}ZM48 ${STOOL - G + 20}L78 0H56L24 ${STOOL - G + 20}Z`} fill="#c9802f" />
    <path d="M-62 -92H62V-74H-64ZM-52 -190H52V-174H-54Z" fill="#dc9640" />
    <rect x={-72} y={STOOL - G} width={144} height={30} rx={14} fill="#f4b63f" />
  </g>
);
const S7: React.FC<{t: number}> = ({t}) => {
  const put = wd(7, 'ऊँचे'), sign = wd(7, 'ए'), top = wd(7, 'ऊपर'), toys = wd(7, 'खिलौनों'), mooch = wd(7, 'मूँछें'), but = wd(7, 'पर', 2), monkey = wd(7, 'बंदर');
  const p = pr(t, put, put + 0.8, back);
  const cut = toys + 0.35;
  return (
    <Fair t={t} shots={[[L(7) - 1, 640, 640, 1.45], [put, 660, 600, 1.45], [put + 0.9, 660, 500, 1.5], [sign + 0.3, 640, 420, 1.55], [top + 0.3, 620, 400, 1.6], [toys, 640, 420, 1.55], [cut, 1540, 560, 1.5], [mooch + 0.2, 1640, 620, 2], [but, 1640, 620, 2], [monkey + 0.4, 1620, 560, 1.75], [L(8), 1620, 560, 1.8]]}>
      <Jalebis t={t} out board={{hot: [[0, -1], [sign, 'े']], jump: [[top, 'े']]}} />
      <Toys t={t} monkey={monkey - 0.15} />
      <Seller t={t} x={560} y={G} shade={1} mood={[[0, 'happy'], [put, 'proud'], [put + 1, 'happy']]} look={[[0, 'right'], [put + 0.8, 'right']]} hop={put + 0.05} high={14} />
      {p < 0.02 && <Stool x={800} />}
      {p < 0.02 ? (
        <Who t={t} name="joy" x={700} flip mood="worry" look="up" />
      ) : (
        <Sit t={t} x={mix(700, 800, p)} y={mix(G - 112, STOOL, p) - Math.sin(cl(p) * Math.PI) * 90} on={<Stool x={800} />} wide={27} mood={[[0, 'wow'], [sign, 'proud'], [toys - 0.2, 'think']]} look={[[0, 'up'], [toys - 0.2, 'right']]} />
      )}
      <Sign t={t} sign="े" size={250} x={812} y={366} drop={sign + 0.4} hop={top} high={34} shade={0} />
      <Ring t={t} a={top} b={cut} x={800} y={440} rx={120} ry={215} />
      {t > monkey && <Puffs t={t} at={[monkey + 0.2, L(8)]} x={1760} y={470} text="note" />}
    </Fair>
  );
};

// ---- the children's train and its queue
const Train: React.FC<{t: number; go?: number; rider?: React.ReactNode; mouse?: React.ReactNode}> = ({t, rider, mouse}) => {
  const wheel = (x: number, r = 26) => <g key={x} transform={`translate(${x} ${G - r})`}><circle r={r} fill="#4a3a52" {...K} /><circle r={r * 0.45} fill="#ffc23d" stroke="none" /></g>;
  return (
    <g>
      <path d={`M1380 ${G + 2}H1990`} stroke="#8a7460" strokeWidth={12} />
      <g {...K}>
        <path d={`M1432 ${G}V560`} strokeWidth={20} stroke="#c9802f" />
      </g>
      <Word t={t} text="रेल" tile="card" size={100} x={1432} y={600} tileC="#ffd3cb" />
      {rider}
      <g {...K}>
        <path d="M1478 790H1638L1626 924H1490Z" fill="#4fb4ea" />
        <path d="M1470 776H1646V802H1470Z" fill="#fff3d6" />
        <path d="M1636 900H1690" strokeWidth={10} />
      </g>
      {mouse}
      <g {...K}>
        <rect x={1690} y={800} width={96} height={124} rx={10} fill="#ef6a5a" />
        <path d="M1700 800V700M1776 800V700" strokeWidth={9} />
        <path d="M1682 706Q1738 664 1794 706Z" fill="#ffc23d" />
        <rect x={1784} y={836} width={104} height={88} rx={30} fill="#68c466" />
        <path d="M1838 838V786H1822L1832 768H1874L1882 786H1866V838Z" fill="#ffc23d" />
      </g>
      {[1516, 1600, 1728, 1842].map((x) => wheel(x))}
      {[0, 1, 2].map((i) => {
        const q = (((t * 0.6 + i / 3) % 1) + 1) % 1;
        return <circle key={i} cx={1852 + q * 30} cy={750 - q * 170} r={12 + q * 34} fill="#fff" opacity={0.85 * (1 - q)} />;
      })}
    </g>
  );
};
const PLACE = {tara: 1225, kabir: 1060, dada: 850, meenu: 505, dog: 360, goat: 205, duck: 85};
/** everybody behind Dada */
const Tail: React.FC<{t: number; move?: (n: string) => any; wow?: number}> = ({t, move = () => ({}), wow = 1e9}) => (
  <g>
    <Animal t={t} id="duck" x={PLACE.duck} hop={[64, 66.2, 68.3, 74, 80]} {...move('duck')} />
    <Animal t={t} id="goat" x={PLACE.goat} s={0.9} {...move('goat')} />
    <Animal t={t} id="dog_sit" x={PLACE.dog} s={0.9} {...move('dog')} />
    <Who t={t} name="meenu" x={PLACE.meenu} pose={[[0, 'stand'], [wow, 'laugh']]} mood="happy" look={[[0, 'right']]} {...move('meenu')} />
  </g>
);

const S8: React.FC<{t: number}> = ({t}) => {
  const line = wd(8, 'लंबी'), train = wd(8, 'रेलगाड़ी'), small = wd(8, 'छोटे-छोटे'), two = wd(8, 'दो'), big = wd(8, 'बड़े'), knees = wd(8, 'घुटने');
  return (
    <Fair t={t} knocks={[knees]} shots={[[L(8) - 1, 400, 720, 1.5], [line, 440, 720, 1.5], [train, 1440, 720, 1.45], [small - 0.1, 1440, 720, 1.45], [two - 0.2, 800, 700, 1.35], [big, 850, 660, 1.5], [knees, 850, 600, 1.95], [L(9), 850, 590, 2]]}>
      <Train t={t} />
      <Who t={t} name="tara" x={PLACE.tara} mood={[[0, 'happy'], [two, 'think']]} hop={train} look="right" />
      <Who t={t} name="kabir" x={PLACE.kabir} mood={[[0, 'happy'], [two, 'wow']]} flip={[[0, false], [two, true]]} look={[[0, 'right'], [two, [850, 560]]]} />
      <Legs t={t} kind="dada" x={PLACE.dada} bob={[line + 0.9, two, big, knees, knees + 0.45]} s={0.9} />
      <Tail t={t} move={(n) => (n === 'meenu' ? {look: [[0, 'right'], [two, [850, 560]]], mood: [[0, 'happy'], [two, 'wow']]} : {})} />
      <Ring t={t} a={knees - 0.05} x={PLACE.dada} y={600} rx={190} ry={112} />
    </Fair>
  );
};

const S9: React.FC<{t: number}> = ({t}) => {
  const call = wd(9, 'जॉय'), hush = wd(9, 'धीरे'), two = wd(9, 'दो'), kids = wd(9, 'बच्चे'), turn = wd(9, 'मेरी'), end = LE(9) + 0.35;
  const step = (x: number, to: number, d = 0) => ({walk: [[end + 1.1 + d, x], [end + 1.6 + d, to]] as [number, number][]});
  return (
    <Fair t={t} shots={[[L(9) - 1, 760, 640, 1.35], [hush - 0.2, 800, 600, 1.5], [hush + 0.4, 790, 560, 1.85], [two - 0.2, 800, 570, 1.8], [two + 0.3, 1080, 640, 1.4], [turn - 0.2, 1080, 640, 1.4], [turn + 0.3, 860, 560, 1.75], [end, 900, 600, 1.5], [end + 0.5, 1380, 660, 1.4], [end + 1.5, 1300, 660, 1.35], [end + 2.4, 1020, 620, 1.45], [end + 4.5, 1020, 640, 1.6]]}>
      <Train
        t={t}
        rider={t > end + 0.95 ? <Who t={t} name="tara" x={1558} y={936} shade={0} pose="stand" mood="laugh" look={[[0, 'left']]} hop={[end + 1.3, end + 2.6]} high={24} /> : null}
        mouse={<Animal t={t} id="mouse" x={1738} y={806} s={0.95} flip shade={0} hop={[end, end + 0.4]} high={14} />}
      />
      {t <= end + 0.95 && <Who t={t} name="tara" walk={[[end, PLACE.tara], [end + 0.45, 1430], [end + 0.95, 1558, 936]]} hop={end + 0.45} high={150} flip={[[0, true], [end - 0.1, false]]} mood="happy" look={[[0, [850, 400]]]} />}
      <Who t={t} name="kabir" {...step(PLACE.kabir, PLACE.tara)} flip={[[0, true], [end, false]]} mood={[[0, 'laugh'], [two, 'proud'], [end, 'happy']]} hop={kids} high={40} look={[[0, [850, 400]], [end, 'right']]} />
      <Who t={t} name="dada" {...step(PLACE.dada, 1045, 0.15)} hop={[L(9) + 0.1, turn, end + 2.1, end + 2.65, end + 3.2, end + 3.75]} high={34} look={[[0, 'right'], [hush - 0.4, [690, 640]], [two, 'right'], [turn, 'me'], [end, 'right']]} talk={[[hush, hush + 0.8], [wd(9, 'बस'), LE(9)]]} mood={[[0, 'shock'], [hush, 'sly'], [turn, 'laugh'], [end, 'wow'], [end + 2, 'laugh']]} />
      <Tail t={t} wow={L(9) + 0.3} move={(n) => (n === 'dog' ? {hop: [L(9) + 0.3]} : {})} />
      <Who t={t} name="joy" walk={[[L(9) - 0.3, 330], [call, 690], [end + 1.4, 690], [end + 1.9, 880]]} pose={[[0, 'stand'], [call, 'cheer'], [hush - 0.1, 'stand']]} mood={[[0, 'laugh'], [hush, 'wow'], [two, 'think'], [turn, 'happy'], [end + 2, 'laugh']]} look={[[0, [850, 420]], [two, 'right'], [turn, [850, 420]], [end + 2, [1085, 420]]]} talk={[L(9), L(9) + 0.5]} hop={[end + 2.4, end + 2.95, end + 3.5]} high={34} />
      <Puffs t={t} at={[end, end + 0.9]} x={1850} y={690} text="note" size={70} />
    </Fair>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#ffc23d', 1100, 560]},
  {C: S3, k: 'cut'},
  {C: S4, k: 'cut'},
  {C: S5, k: 'cut'},
  {C: S6, k: 'cut'},
  {C: S7, k: 'cut'},
  {C: S8, from: ['#4fb4ea', 760, 620]},
  {C: S9, k: 'cut'},
];
