// "Can You Name Every Colour on Your Face?" Four faces in four colours, one गुझिया, and a fifth colour that nobody counted.
import React from 'react';
import {L, LE, cl, kf, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {Act, Animal, Change, Near, Petals, Puffs, Say, Stage, Thing, Toon, Who, Word, cutAt} from '@class1';

const H = 600, // a grown-up
  G = 940, // the grass
  INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
type C = 'red' | 'yellow' | 'green' | 'blue' | 'pink' | 'white';
// every colour as a ramp: dark, shade, full, light, and pure white only for the eyes
const RAMP: Record<C, string[]> = {
  red: ['#5a0d12', '#a81a20', '#e8322e', '#ff6a5c', '#ff9a8c', '#ffffff'],
  yellow: ['#6b4300', '#c98a00', '#f7b500', '#ffd02e', '#ffe372', '#ffffff'],
  green: ['#0b4220', '#16803a', '#2cab4a', '#5fd06f', '#98e6a0', '#ffffff'],
  blue: ['#0c2466', '#1b4fb4', '#2f78e6', '#62a3fa', '#9cc8ff', '#ffffff'],
  pink: ['#7c1747', '#d23a82', '#ff6fb0', '#ff94c6', '#ffbfdd', '#ffd9ea'],
  white: ['#4a3a40', '#a79fa6', '#dfd8e0', '#f3eff4', '#ffffff', '#ffffff'],
};
const FULL: Record<C, string> = {red: '#e8322e', yellow: '#f5b400', green: '#2aa547', blue: '#2f78e6', pink: '#ff5fa8', white: '#fff'};
const Defs = () => (
  <defs>
    {(Object.keys(RAMP) as C[]).map((c) => {
      const ch = (i: number) => RAMP[c].map((h) => (parseInt(h.slice(i, i + 2), 16) / 255).toFixed(3)).join(' ');
      return (
        <filter key={c} id={'dye-' + c} x="-12%" y="-12%" width="124%" height="124%" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={'.34 .48 .18 0 0 '.repeat(3) + '0 0 0 1 0'} />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={ch(1)} />
            <feFuncG type="table" tableValues={ch(3)} />
            <feFuncB type="table" tableValues={ch(5)} />
          </feComponentTransfer>
        </filter>
      );
    })}
    {(Object.keys(RAMP) as C[]).map((c) => <radialGradient key={c} id={'puff-' + c}><stop offset="0" stopColor={FULL[c]} /><stop offset=".45" stopColor={FULL[c]} stopOpacity={0.8} /><stop offset="1" stopColor={RAMP[c][3]} stopOpacity={0} /></radialGradient>)}
  </defs>
);
const Dye: React.FC<{c: C; children: React.ReactNode}> = ({c, children}) => <g filter={`url(#dye-${c})`}>{children}</g>;

// ---- our own things
const Gujiya: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} {...K} strokeWidth={4}>
    <path d="M-46 0Q-44 -46 0 -48Q44 -46 46 0Q0 12 -46 0Z" fill="#e9a94a" />
    {[...Array(9)].map((_, i) => {
      const a = Math.PI * (1 - (i + 0.5) / 9);
      return <circle key={i} cx={Math.cos(a) * 45} cy={-Math.sin(a) * 46 - 1} r={8} fill="#d98d2e" strokeWidth={3} />;
    })}
    <path d="M-40 -2Q-38 -38 0 -40Q38 -38 40 -2Q0 8 -40 -2Z" fill="#f2bd62" stroke="none" />
    <path d="M-22 -22Q-10 -32 6 -30" stroke="#fff" opacity={0.7} fill="none" />
  </g>
);
const Paw: React.FC<{x?: number; y?: number; a?: number; s?: number; flat?: number}> = ({x = 0, y = 0, a = 0, s = 1, flat = 0.6}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * flat}) rotate(${a})`} fill={FULL.pink} stroke="#c22e74" strokeWidth={2.5}>
    <ellipse cy={5} rx={13} ry={11} />
    {[-16, -6, 6, 16].map((q, i) => <ellipse key={i} cx={q} cy={i % 3 ? -15 : -7} rx={5.5} ry={7} />)}
  </g>
);
/** the plate around the hand. left = how much of the गुझिया is there */
const Plate: React.FC<{full?: boolean; w?: number}> = ({full = true, w = 1}) => (
  <g transform={`scale(${w})`}>
    <ellipse cy={4} rx={66} ry={17} fill="#b9c4d2" {...K} strokeWidth={4} />
    <ellipse cy={-1} rx={62} ry={14} fill="#eef3f8" />
    {full ? <g transform="translate(0 2)"><Gujiya s={0.95} /></g> : (
      <g>
        <Paw x={12} y={-1} s={0.85} flat={0.5} a={20} />
        {[[-38, -2, 5], [-26, 5, 4], [-14, -5, 3.5], [40, 3, 4], [-44, 4, 3]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#e0a040" stroke={INK} strokeWidth={1.5} />)}
      </g>
    )}
  </g>
);
const Heap: React.FC<{c: C; x: number; y?: number; s?: number; hollow?: boolean}> = ({c, x, y = G, s = 1, hollow}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={2} rx={130} ry={18} fill="#2b2352" opacity={0.18} />
    <path d={hollow ? 'M-120 0Q-112 -56 -84 -52Q-66 -14 -2 -14Q62 -14 82 -52Q112 -56 120 0Q0 20 -120 0Z' : 'M-120 0Q-88 -40 -50 -56Q0 -84 52 -56Q92 -38 120 0Q0 20 -120 0Z'} fill={FULL[c]} />
    <path d={hollow ? 'M-84 -52Q-66 -14 -2 -14Q62 -14 82 -52Q70 2 0 4Q-70 2 -84 -52Z' : 'M-70 -34Q-20 -66 30 -58Q-10 -40 -40 -14Z'} fill={hollow ? RAMP[c][1] : '#fff'} opacity={hollow ? 0.45 : 0.3} />
    {[...Array(12)].map((_, i) => <circle key={i} cx={(i / 11 - 0.5) * 300} cy={9 + rnd(i * 3) * 12} r={2 + rnd(i * 5) * 3} fill={FULL[c]} />)}
  </g>
);
const DYES: C[] = ['red', 'yellow', 'green', 'blue'];
/** a soft cloud of powder that bursts at a */
const Burst: React.FC<{t: number; a: number; x: number; y: number; c: C; r?: number}> = ({t, a, x, y, c, r = 150}) => {
  const q = (t - a) / 1.3;
  if (q < 0 || q > 1) return null;
  return (
    <g opacity={0.85 * (1 - q) ** 1.2}>
      {[...Array(11)].map((_, i) => {
        const an = i * 2.4, d = r * (0.25 + 0.75 * rnd(i * 7 + x)) * (1 - (1 - q) ** 3);
        return <circle key={i} cx={x + Math.cos(an) * d} cy={y + Math.sin(an) * d * 0.8 - q * 40} r={r * (0.38 + 0.3 * rnd(i)) * (0.5 + q)} fill={`url(#puff-${c})`} />;
      })}
    </g>
  );
};
const Pot: React.FC<{t: number; hit: number; nod: number}> = ({t, hit, nod}) => {
  const d = t - hit, w = d > 0 ? Math.sin(d * 13) * 11 * Math.exp(-d * 2.2) : 0, n = pr(t, nod, nod + 0.25) * (1 - pr(t, nod + 0.5, nod + 0.8)) * 16;
  return (
    <g transform={`rotate(${w})`} {...K}>
      <g transform={`rotate(${n + sn(t, 3) * 2} 0 -150)`}>
        <path d="M0 -140V-300M0 -200q40 -40 60 -12q-20 30 -60 22M0 -220q-40 -36 -58 -8q18 28 58 18" fill="#63b94f" stroke="#3f7d35" strokeWidth={8} />
        {[...Array(9)].map((_, i) => <ellipse key={i} transform={`translate(0 -330) rotate(${i * 40})`} cy={-52} rx={20} ry={28} fill="#fff" strokeWidth={4} />)}
        <circle cy={-330} r={42} fill="#ffd23a" strokeWidth={4} />
        <g stroke="none"><Toon t={t} x={0} y={-334} w={64} mood={d < 0 ? 'calm' : d < 1 ? 'shock' : 'happy'} look="right" /></g>
      </g>
      <path d="M-76 -132L-56 0H56L76 -132Z" fill="#d9783f" />
      <rect x={-88} y={-160} width={176} height={40} rx={10} fill="#e88c50" />
      <path d="M-60 -100L-48 -20" stroke="#fff" opacity={0.45} strokeWidth={8} />
    </g>
  );
};
/** the white (then pink) cat asleep on its heap, far behind */
const Sleeper: React.FC<{t: number; x?: number; gone?: boolean; zz?: [number, number]}> = ({t, x = 620, gone, zz}) => (
  <g>
    <Heap c="pink" x={x} y={800} s={0.95} hollow={gone} />
    {!gone && <Dye c="white"><Animal t={t} id="cat_sleep" x={x} y={752} s={0.95} shade={0} /></Dye>}
    {zz && <Puffs t={t} at={zz} x={x - 40} y={680} text="Z" size={44} />}
  </g>
);
const Label: React.FC<{t: number; at: [number, number]; x: number; y: number; c: C; text: string; size?: number}> = ({c, at, size = 84, ...p}) => <Word {...p} show={at} tile="card" size={size} c={FULL[c] === '#f5b400' ? '#d99600' : FULL[c]} />;
const Tara: React.FC<any> = ({plate = true, dab = true, plateO = 1, ...p}) => (
  <Who name="tara" hold={plate === null ? undefined : <g transform="translate(6 -6)" opacity={plateO}><Plate full={plate} /></g>} hat={dab ? <ellipse cx={-29} cy={90} rx={14} ry={10} transform="rotate(-14 -29 90)" fill="#f0453c" opacity={0.85} /> : undefined} {...p} />
);
const Garden: React.FC<any> = ({t, shots, children, ...p}) => (
  <g><Defs /><Stage t={t} place="garden" h={H} floor={G} shots={shots} {...p}>{children}</Stage></g>
);

const S0: React.FC<{t: number}> = ({t}) => {
  const guj = wd(0, 'गुझिया'), dadi = wd(0, 'दादी');
  return (
    <Garden t={t} shots={[[0, 760, 690, 1.35], [1, 780, 690, 1.45], [guj, 960, 690, 1.95], [dadi - 0.5, 950, 690, 1.9], [dadi + 0.1, 900, 560, 1.3], [L(1), 900, 560, 1.3]]} front={<Near t={t} kind="flowers" side="left" />}>
      <Heap c="red" x={1180} y={770} s={0.55} /><Heap c="blue" x={1330} y={790} s={0.55} /><Heap c="yellow" x={1035} y={785} s={0.55} /><Heap c="green" x={900} y={770} s={0.5} />
      <Heap c="pink" x={620} y={800} s={0.95} />
      <Burst t={t} a={0.1} x={1250} y={600} c="yellow" /><Burst t={t} a={0.7} x={1080} y={560} c="blue" /><Burst t={t} a={2.9} x={1300} y={600} c="green" />
      <Tara t={t} walk={[[-0.6, 330], [1.5, 800]]} pose="point" mood={[[0, 'think'], [guj, 'proud'], [dadi, 'happy']]} look={[[0, 'right'], [dadi, 'up']]} />
      <Dye c="white"><Animal t={t} id="cat_sit" walk={[[0.2, 1420], [1.5, 1180]]} hop={guj + 0.25} high={60} flip /></Dye>
      <Say t={t} at={[dadi - 0.1, LE(0) + 0.5]} x={1150} y={360} to={[860, 560]} think w={250}>
        <Who t={t} name="dadi" h={250} x={0} y={112} shade={0} mood="happy" />
      </Say>
    </Garden>
  );
};

const PEOPLE: {name: any; c: C; x: number; w: string; top: number}[] = [
  {name: 'dada', c: 'red', x: 760, w: 'लाल', top: 330},
  {name: 'kabir', c: 'yellow', x: 985, w: 'पीला', top: 500},
  {name: 'papa', c: 'green', x: 1200, w: 'हरा', top: 300},
  {name: 'dadi', c: 'blue', x: 1425, w: 'नीला', top: 355},
];
const S1: React.FC<{t: number}> = ({t}) => {
  const who = wd(1, 'कौन-सी'), holi = wd(1, 'होली'), four = wd(1, 'चार'), at = PEOPLE.map((p) => wd(1, p.w));
  return (
    <Garden t={t} shots={[[L(1) - 1, 520, 640, 1.45], [who, 560, 640, 1.5], [holi - 0.3, 860, 560, 1.12], [four, 900, 560, 1.1], [at[0], 900, 600, 1.16], [LE(1), 980, 600, 1.14]]}>
      <Heap c="pink" x={620} y={800} s={0.95} />
      <Dye c="white"><Animal t={t} id={[[0, 'cat_sit'], [at[3] + 0.3, 'cat_sleep']]} walk={[[holi, 960, 800], [four, 740, 800], [four + 0.1, 740, 800], [four + 0.8, 620, 750]]} s={0.95} shade={t > four ? 0 : 0.8} /></Dye>
      {[...Array(16)].map((_, i) => <Burst key={i} t={t} a={L(1) - 0.8 + i * 0.24} x={800 + rnd(i * 3) * 660} y={560 + rnd(i * 5) * 260} c={DYES[i % 4]} r={260} />)}
      {PEOPLE.map((p, i) => (
        <g key={i}>
          <Dye c={p.c}><Who t={t} name={p.name} x={p.x} show={at[i] - 0.25} hop={at[i]} high={45} pose={p.name === 'dadi' || p.name === 'papa' ? 'stand' : [[0, p.name === 'dada' ? 'shrug' : 'cheer'], [at[i] + 0.75, 'stand']]} mood={[[0, 'laugh'], [at[i] + 0.9, 'sly']]} look="left" /></Dye>
          <Burst t={t} a={at[i] - 0.25} x={p.x} y={700} c={p.c} r={190} />
          <Label t={t} at={[at[i] - 0.05, LE(1) + 1]} x={p.x} y={p.top - (i === 1 ? 50 : 35)} c={p.c} text={p.w} size={76} />
        </g>
      ))}
      <Tara t={t} x={460} pose={[[0, 'point'], [four, 'point']]} mood={[[0, 'think'], [who, 'worry'], [holi, 'wow'], [at[3], 'shock']]} look={[[0, 'left'], [who, 'right'], [who + 0.5, 'left'], [holi, 'right']]} flip={[[0, false], [5.6, true], [6.3, false]]} talk={[L(1), LE(1) - 4.2]} />
      <Petals t={t} a={holi} x={960} y={420} kind="paper" n={50} />
    </Garden>
  );
};

/** the four in a row, as in line 1 */
const Row: React.FC<{t: number; mood: any; hop?: number; look?: any; only?: string[]; cheer?: number}> = ({t, mood, hop, look = 'left', only, cheer = 1e9}) => (
  <g>
    {PEOPLE.filter((p) => !only || only.includes(p.name)).map((p, i) => (
      <Dye key={p.name} c={p.c}>
        <Who t={t} name={p.name} x={p.x} mood={mood} look={look} hop={hop && hop + i * 0.07} high={60} pose={[[0, 'stand'], [cheer + i * 0.07, {dada: 'shrug', dadi: 'laugh', papa: 'stand'}[p.name as string] ?? 'cheer']]} />
      </Dye>
    ))}
  </g>
);

const S2: React.FC<{t: number}> = ({t}) => {
  const ask = wd(2, 'पूछकर'), put = wd(2, 'लगाया'), eyes = wd(2, 'आँखें'), back = wd(2, 'तारा') - 0.25, four = wd(2, 'चारों'), me = wd(2, 'मैं');
  const swap = <Change t={t} at={back} kind="paper" />;
  if (t < back)
    return (
      <g>
        <Garden t={t} shots={[[L(2) - 1, 880, 720, 1.6], [put - 0.2, 890, 700, 1.8], [eyes + 0.2, 930, 680, 2], [back, 930, 680, 1.95]]} air="petals">
          <Heap c="red" x={1260} y={930} s={0.8} />
          <Tara t={t} x={960} plate={null} dab={t > put + 0.15} mood={[[0, 'calm'], [ask, 'happy'], [put - 0.1, 'proud'], [back - 0.5, 'laugh']]} look="left" />
          <Who t={t} name="kabir" s={0.93} walk={[[ask + 0.4, 690], [put - 0.3, 791]]} pose={[[0, 'stand'], [put - 0.3, 'point'], [eyes + 0.5, 'stand']]} mood="happy" look="right" talk={[ask - 0.3, ask + 0.5]} hold={<circle r={10} fill={FULL.red} opacity={0.9} />} />
          <Burst t={t} a={put + 0.1} x={930} y={662} c="red" r={30} />
          <Say t={t} at={[L(2) - 0.1, put - 0.1]} x={740} y={490} to={[720, 600]} text="लगाऊँ?" size={44} />
          <Say t={t} at={[ask + 0.25, put + 0.2]} x={1090} y={490} to={[1000, 590]} text="हाँ!" size={44} />
        </Garden>
        {swap}
      </g>
    );
  return (
    <g>
      <Garden t={t} shots={[[back, 560, 680, 1.5], [four - 0.6, 620, 660, 1.45], [four, 900, 560, 1.14], [LE(2) + 1, 930, 550, 1.16]]}>
        <Sleeper t={t} zz={[back, L(3)]} />
        <Row t={t} mood={[[0, 'calm'], [four, 'sly'], [me, 'laugh']]} look={[[0, 'left'], [four, [560, 760]]]} hop={me} cheer={me - 0.35} />
        <Tara t={t} x={460} pose="point" talk={[wd(2, 'दादी'), four - 0.1]} mood={[[0, 'think'], [four, 'calm'], [me + 0.2, 'shock']]} look="right" />
        {PEOPLE.map((p, i) => <Say key={i} t={t} at={[me + i * 0.08, L(3) + 0.1]} x={p.x} y={[200, 335, 190, 225][i]} to={[p.x, [300, 430, 290, 325][i]]} text="मैं!" size={46} />)}
      </Garden>
      {swap}
    </g>
  );
};

/** Dadi's shawl over the head and the mouth; it slides down at a */
const Shawl: React.FC<{t: number; a: number}> = ({t, a}) => {
  const d = pr(t, a - 0.05, a + 0.4);
  return (
    <g fill="#c9c2d6" {...K} strokeWidth={4}>
      <path d="M-58 150Q-74 40 -44 -2Q0 -40 44 -2Q74 40 58 150L40 142Q52 60 34 30Q0 4 -34 30Q-52 60 -40 142Z" />
      <g transform={`translate(0 ${d * 120}) rotate(${d * 8})`} opacity={1 - pr(t, a + 1.2, a + 1.6)}>
        <path d="M-50 82Q0 98 50 82L56 150Q0 186 -56 150Z" />
        <path d="M-30 108Q0 120 32 106M-34 132Q0 146 36 130" fill="none" strokeWidth={3} />
      </g>
    </g>
  );
};
/** the white moustache: nobody can dye that */
const Tache = () => <path d="M0 0Q-9 -9 -22 -4Q-33 0 -38 10Q-20 15 0 7Q20 15 38 10Q33 0 22 -4Q9 -9 0 0Z" transform="translate(0 95)" fill="#fff" stroke="#3a0a0d" strokeWidth={3} strokeLinejoin="round" />;
const S3: React.FC<{t: number}> = ({t}) => {
  const near = wd(3, 'आया'), says = wd(3, 'बेटी'), hush = wd(3, 'हूँ') + 0.3, mus = wd(3, 'मूँछें'), dada = wd(3, 'दादा'),
    steps = [L(3) - 0.2, L(3) + 0.4, L(3) + 1]; // he comes on tiptoe
  return (
    <Garden t={t} shots={[[L(3) - 1, 800, 620, 1.25], [near, 630, 600, 1.48], [hush, 640, 590, 1.52], [mus - 0.5, 690, 520, 1.9], [mus + 0.7, 690, 510, 2], [dada - 0.1, 620, 640, 1.5], [L(4), 640, 640, 1.45]]}>
      <Sleeper t={t} x={930} zz={[L(3), L(4)]} />
      <Row t={t} mood={[[0, 'sly'], [mus, 'laugh']]} only={['papa', 'dadi']} />
      <Dye c="yellow"><Who t={t} name="kabir" x={1040} mood={[[0, 'sly'], [mus, 'laugh']]} look="left" hop={mus + 0.3} /></Dye>
      <Dye c="red">
        <Who t={t} name="dada" x={kf(t, steps.flatMap((a, i): [number, number][] => [[a, 880 - i * 63.3], [a + 0.5, 880 - (i + 1) * 63.3]]))} pose={[[0, 'stand'], [dada, 'shrug']]} mood={[[0, 'sly'], [mus, 'shock'], [dada + 0.1, 'laugh']]} look={[[0, 'left'], [mus + 0.5, 'me'], [dada, 'left']]} talk={[says, hush]} hat={<g>{t > mus - 0.1 && <Tache />}<Shawl t={t} a={mus} /></g>} hop={[...steps, mus + 0.05]} high={24} />
      </Dye>
      <Tara t={t} x={460} pose="point" mood={[[0, 'calm'], [says, 'think'], [mus + 0.2, 'wow'], [dada, 'laugh']]} look={[690, 450]} talk={[dada - 0.8, LE(3)]} hop={dada} high={40} />
      <Label t={t} at={[wd(3, 'लाल'), says + 0.3]} x={470} y={470} c="red" text="लाल" size={72} />
      <Say t={t} at={[wd(3, 'मैं'), hush + 0.15]} x={960} y={400} to={[745, 470]} text="मैं ही दादी हूँ।" size={42} />
      <Burst t={t} a={mus} x={690} y={500} c="red" r={90} />
      <Puffs t={t} at={[mus + 0.3, mus + 0.5]} x={790} y={430} text="!" size={70} c={FULL.red} />
    </Garden>
  );
};

const S4: React.FC<{t: number}> = ({t}) => {
  const frog = wd(4, 'मेंढक'), jump = wd(4, 'कूदा'), sun = wd(4, 'इतवार'), him = wd(4, 'कबीर'), think = wd(4, 'दादी');
  const leaps = [L(4) + 0.1, frog - 0.1, frog + 0.55, jump - 0.12], xs = [1400, 1230, 1060, 890, 720];
  const x = leaps.reduce((v, a, i) => (t >= a ? mix(xs[i], xs[i + 1], cl((t - a) / 0.52)) : v), xs[0]);
  return (
    <Garden t={t} knocks={[jump + 0.4]} shots={[[L(4) - 1, 1100, 640, 1.35], [frog, 960, 640, 1.4], [jump + 0.4, 700, 640, 1.45], [think + 0.3, 720, 480, 1.22], [him - 0.3, 740, 480, 1.26], [him + 0.35, 640, 660, 1.55], [L(5), 640, 660, 1.5]]}>
      <Sleeper t={t} x={930} zz={[L(4), L(5)]} />
      <Dye c="green"><Who t={t} name="papa" x={1230} mood="laugh" look="left" /></Dye>
      <Dye c="blue"><Who t={t} name="dadi" x={1440} mood={[[0, 'laugh'], [think, 'calm'], [sun, 'sly']]} look="left" /></Dye>
      <Dye c="red"><Who t={t} name="dada" x={290} mood="happy" look="right" /></Dye>
      <Tara t={t} x={460} pose="point" mood={[[0, 'wow'], [think, 'think'], [him, 'laugh']]} look={[[0, 'right'], [think, 'up'], [him, 'right']]} talk={[him - 0.7, LE(4)]} />
      <Dye c="yellow">
        <Who t={t} name="kabir" x={x} flip hop={[...leaps, him]} high={150} pose={[[0, 'sit'], [him, 'cheer'], [him + 0.72, 'stand']]} mood={[[0, 'laugh'], [jump + 0.5, 'proud'], [think + 0.8, 'sly'], [him, 'laugh']]} look="left" />
      </Dye>
      {leaps.map((a, i) => <Burst key={i} t={t} a={a + 0.5} x={xs[i + 1]} y={920} c="yellow" r={80} />)}
      <Label t={t} at={[wd(4, 'पीला'), frog + 0.5]} x={930} y={500} c="yellow" text="पीला" size={72} />
      <Say t={t} at={[think, him - 0.25]} x={800} y={290} to={[500, 560]} think w={300}>
        <g transform="translate(-95 60)"><rect x={-62} y={-84} width={124} height={112} rx={10} fill="#fff" {...K} strokeWidth={4} /><rect x={-62} y={-84} width={124} height={30} rx={10} fill="#ef5f5f" {...K} strokeWidth={4} /></g>
        <Word t={t} text="इतवार" x={-95} y={72} size={42} c="#4a2717" show={sun - 0.9} />
        <Who t={t} name="dadi" h={260} x={80} y={120} mood="calm" look="me" hop={[0.2, 0.85, 1.5].map((q) => think + q)} high={40} shade={0.6} />
      </Say>
    </Garden>
  );
};

const S5: React.FC<{t: number}> = ({t}) => {
  const bump = wd(5, 'टकराया') - 0.05, pot2 = wd(5, 'गमले', 2), sorry = wd(5, 'माफ़'), papa = wd(5, 'पापा'), nod = wd(5, 'कीजिए') + 0.2;
  return (
    <Garden t={t} knocks={[bump]} shots={[[L(5) - 1, 1020, 620, 1.3], [bump - 0.2, 900, 640, 1.45], [pot2, 850, 640, 1.6], [nod + 0.4, 850, 640, 1.65], [papa, 720, 620, 1.35], [L(6), 720, 620, 1.3]]}>
      <Sleeper t={t} x={1150} gone />
      <Dye c="blue"><Who t={t} name="dadi" x={1450} mood={[[0, 'calm'], [bump, 'shock'], [sorry, 'laugh']]} look="left" /></Dye>
      <Dye c="yellow"><Who t={t} name="kabir" x={300} mood={[[0, 'happy'], [bump, 'wow'], [sorry, 'laugh']]} look="right" /></Dye>
      <Dye c="green">
        <Who t={t} name="papa" walk={[[L(5) - 0.5, 1340], [bump, 975]]} flip a={-10 * pr(t, pot2 - 0.2, pot2 + 0.3) * (1 - pr(t, papa - 0.2, papa + 0.1))} pose={[[0, 'stand'], [bump, 'shock'], [pot2 - 0.2, 'stand'], [papa, 'cheer'], [papa + 0.72, 'stand']]} mood={[[0, 'proud'], [bump, 'shock'], [pot2, 'worry'], [papa, 'laugh']]} look={[[0, 'left'], [pot2, [790, 620]]]} talk={[sorry, nod + 0.3]} />
      </Dye>
      <g transform={`translate(780 ${G})`}><ellipse cy={2} rx={90} ry={14} fill="#2b2352" opacity={0.25} /><Pot t={t} hit={bump} nod={nod} /></g>
      <Tara t={t} x={470} pose="point" mood={[[0, 'think'], [bump, 'shock'], [sorry, 'sly'], [papa, 'laugh']]} look="right" talk={[papa - 0.7, LE(5)]} hop={papa} high={40} />
      <Burst t={t} a={bump} x={870} y={760} c="green" r={130} />
      <Label t={t} at={[wd(5, 'हरा'), bump]} x={780} y={515} c="green" text="हरा" size={72} />
      <Say t={t} at={[sorry - 0.1, papa - 0.1]} x={1130} y={400} to={[935, 440]} text="माफ़ कीजिए।" size={42} />
    </Garden>
  );
};

const Tail = () => (
  <g fill={RAMP.pink[2]} stroke="#a82c68" strokeWidth={5} strokeLinejoin="round">
    <path d="M30 24Q-70 30 -84 -50Q-90 -120 -50 -128Q-22 -128 -34 -84Q-40 -24 40 -24Z" />
    <path d="M-82 -84Q-80 -126 -50 -128Q-22 -128 -34 -84Q-58 -98 -82 -84Z" fill={RAMP.pink[4]} />
  </g>
);
/** our crow: the painted one sits on its own twig, this one can flap */
const Fly: React.FC<{t: number; a: number}> = ({t, a}) => {
  const q = cl((t - a) / 1.5), f = Math.sin(t * 26) * 44;
  if (q <= 0 || q >= 1) return null;
  return (
    <g transform={`translate(${mix(1290, 640, q)} ${mix(330, 120, Math.sin(q * 1.57))}) rotate(${sn(t, 0.5) * 6}) scale(-1 1)`} fill="#2c2b4a" stroke="#14132a" strokeWidth={4} strokeLinejoin="round">
      <path d="M-42 6L-104 26L-96 4L-108 -12L-40 -12Z" />
      <path d={`M-20 -6Q-40 ${-50 - f} -66 ${-70 - f * 1.5}Q0 ${-60 - f} 24 -6Z`} fill="#3c3b62" />
      <ellipse rx={54} ry={24} /><circle cx={56} cy={-14} r={22} />
      <path d="M74 -22L112 -10L74 -4Z" fill="#6b6a86" /><circle cx={62} cy={-20} r={7} fill="#fff" stroke="none" /><circle cx={64} cy={-20} r={3.5} fill="#000" stroke="none" />
      <path d={`M-16 2Q-10 ${40 + f * 0.7} -40 ${58 + f}Q20 40 26 4Z`} />
    </g>
  );
};
const S6: React.FC<{t: number}> = ({t}) => {
  const ha = wd(6, 'हँसा'), ha2 = wd(6, 'हँसा', 2), crow = wd(6, 'कौआ'), off = wd(6, 'उड़'), dadi = wd(6, 'दादी'), pass = wd(6, 'ऐसी'), grab = dadi + 0.35;
  const arm = pr(t, grab - 0.35, grab) * (1 - pr(t, grab + 0.08, grab + 0.45));
  return (
    <Garden t={t} knocks={[ha2, ha2 + 0.45]} shots={[[L(6) - 1, 1000, 590, 1.35], [ha, 980, 590, 1.42], [ha2 + 0.3, 1000, 560, 1.35], [crow - 0.2, 1120, 430, 1.5], [off + 0.5, 1000, 430, 1.35], [pass + 0.5, 760, 640, 1.5], [L(7), 740, 650, 1.5]]}>
      <Dye c="yellow"><Who t={t} name="kabir" x={310} mood="laugh" look="right" /></Dye>
      <Dye c="red"><Who t={t} name="dada" x={1400} mood={[[0, 'happy'], [off, 'wow']]} look={[[0, 'left'], [crow, 'up']]} flip /></Dye>
      <Dye c="green"><Who t={t} name="papa" x={1190} mood={[[0, 'happy'], [off, 'shock']]} look={[[0, 'left'], [crow, 'up']]} /></Dye>
      {t < off && <Animal t={t} id="crow" x={1290} y={345} flip s={0.95} shade={0} shake={[ha2, crow]} />}
      <Fly t={t} a={off} />
      <Dye c="blue">
        <Who t={t} name="dadi" x={kf(t, [[pass, 930], [pass + 0.7, 860]])} pose={[[0, 'stand'], [ha, 'laugh']]} flip={[[0, false], [pass, true]]} mood={[[0, 'sly'], [ha, 'laugh']]} shake={[ha, ha + 0.5, ha2, ha2 + 0.5, pass + 0.2]} talk={[[ha, ha + 0.6], [ha2, off], [pass, dadi]]} />
      </Dye>
      <Petals t={t} a={ha2} x={1300} y={330} n={26} />
      <Tara t={t} x={510} pose="point" mood={[[0, 'think'], [ha, 'happy'], [off, 'wow'], [pass, 'laugh']]} look={[[0, 'right'], [off, 'up'], [pass, 'right']]} plate={t < grab} talk={[pass, LE(6)]} />
      {t > pass && <g transform={`translate(${mix(330, 640, pr(t, pass, grab - 0.3))} 1060) rotate(${sn(t, 0.7) * 10})`}><Tail /></g>}
      {arm > 0 && <g transform={`translate(690 ${mix(1040, 745, arm)})`}>{t >= grab && <g transform="translate(0 -14)"><Gujiya s={0.95} /></g>}<path d="M-17 0V330H17V0Q17 -18 0 -18Q-17 -18 -17 0Z" fill={RAMP.pink[2]} stroke="#a82c68" strokeWidth={5} /><ellipse cy={-6} rx={25} ry={19} fill={RAMP.pink[4]} stroke="#a82c68" strokeWidth={5} /><path d="M-8 -12v10M8 -12v10" stroke="#a82c68" strokeWidth={3} /></g>}
      <Label t={t} at={[wd(6, 'नीला'), ha + 0.6]} x={690} y={500} c="blue" text="नीला" size={72} />
      <Puffs t={t} at={[ha, crow - 1]} x={1000} y={430} text="हा" size={56} c={FULL.blue} />
    </Garden>
  );
};

const TRAIL = [...Array(11)].map((_, i) => ({x: 690 + i * 82, y: 985 + (i % 2 ? 16 : -6) - i * 2}));
const S7: React.FC<{t: number}> = ({t}) => {
  const give = wd(7, 'आगे'), gone = wd(7, 'ग़ायब'), pink = wd(7, 'गुलाबी'), paws = wd(7, 'पंजों');
  const down: any = [[0, 'right'], [gone, [690, 760]], [pink, 'down']];
  return (
    <Garden t={t} shots={[[L(7) - 1, 700, 620, 1.55], [give, 700, 610, 1.65], [gone - 0.35, 710, 620, 1.75], [gone, 720, 620, 1.8], [pink - 0.1, 720, 620, 1.8], [pink + 0.5, 820, 720, 1.35], [LE(7), 1080, 720, 1.35]]}>
      <Dye c="yellow"><Who t={t} name="kabir" x={330} mood={[[0, 'happy'], [gone, 'shock'], [pink, 'wow']]} look={down} /></Dye>
      <Dye c="blue"><Who t={t} name="dadi" x={850} flip pose={[[0, 'point'], [gone, 'stand']]} mood={[[0, 'happy'], [gone, 'shock'], [pink, 'think']]} look={[[0, 'right'], [gone, [690, 760]], [pink, 'down']]} /></Dye>
      <Dye c="green"><Who t={t} name="papa" x={1080} mood={[[0, 'happy'], [gone + 0.3, 'shock'], [paws, 'think']]} look={[[0, 'left'], [pink, 'down']]} pose={[[0, 'stand'], [gone + 0.2, 'shock'], [pink, 'stand']]} /></Dye>
      <Dye c="red"><Who t={t} name="dada" x={1320} flip mood={[[0, 'happy'], [gone + 0.3, 'wow'], [paws, 'think']]} look={[[0, 'right'], [pink, 'down']]} /></Dye>
      <Tara t={t} x={510} plate={false} pose="point" mood={[[0, 'proud'], [gone - 0.1, 'shock'], [pink, 'wow']]} look={down} hop={gone + 0.1} high={26} />
      {TRAIL.map((p, i) => {
        const a = pink + i * 0.15;
        return t < a ? null : <Paw key={i} x={p.x} y={p.y} a={84} s={1.35 * pr(t, a, a + 0.18)} flat={0.62} />;
      })}
      <Puffs t={t} at={[gone, gone + 0.3]} x={700} y={640} text="?" size={64} c={FULL.pink} />
    </Garden>
  );
};

/** a bush with somebody in it */
const Bush: React.FC<{t: number; up: number; rustle: number; tail: number; wh: number}> = ({t, up, rustle, tail, wh}) => {
  const Q = (a: number, d = 0.35) => pr(t, a, a + d), u = Q(up) * 62, r = sn(t, 0.3) * 1.6 * (0.3 + rustle), T = Q(tail), W = Q(wh);
  return (
    <g>
      <ellipse cy={4} rx={230} ry={24} fill="#2b2352" opacity={0.2} />
      <g fill={RAMP.pink[2]} {...K} stroke="#a82c68">
        {[-120, -48, 48, 120].map((x, i) => {
          const h = Q(up + i * 0.13, 0.25) * 74, l = Math.max(0, sn(t, 0.7, i * 0.5)) * 10 * rustle;
          return h > 1 && <g key={i} transform={`translate(${x} ${-l})`}><rect x={-20} y={-h} width={40} height={h} rx={14} /><ellipse cx={6} cy={-10} rx={32} ry={17} fill={RAMP.pink[4]} /><path d="M2 -14v10M16 -14v10" strokeWidth={3} /></g>;
        })}
        {T > 0 && <g transform={`translate(-190 ${-120 - u * 0.5}) rotate(${sn(t, 0.9) * 12}) scale(${T})`}><Tail /></g>}
      </g>
      <g transform={`translate(0 ${-u}) rotate(${r})`} {...K} stroke="#2c6a38">
        <path d="M-210 0Q-262 -60 -208 -112Q-212 -190 -132 -196Q-96 -268 -12 -250Q66 -280 112 -208Q198 -204 204 -124Q262 -70 208 0Q0 26 -210 0Z" fill="#4fa64a" />
        <path d="M-150 -60Q-170 -130 -96 -140Q-80 -196 -10 -186Q54 -206 84 -148Q150 -140 146 -70" fill="#6cc05c" stroke="none" />
        {[[-130, -60], [-60, -120], [30, -150], [110, -90], [-20, -50], [150, -140], [-150, -150]].map(([x, y], i) => <path key={i} d={`M${x - 16} ${y}q16 -18 32 0`} fill="none" strokeWidth={4} opacity={0.6} />)}
        {W > 0 && <g transform={`translate(120 -96) scale(${W})`} stroke="#fff" strokeWidth={7} fill="none">
          {[-1, 1].map((d) => [-0.34, 0, 0.34].map((a) => <path key={d + '' + a} d={`M${d * 26} ${a * 40}Q${d * 80} ${a * 110 - 8} ${d * 128} ${a * 170 + sn(t, 0.5, a) * 6}`} />))}
          <path d="M-14 -12H14L0 6Z" fill={FULL.pink} stroke="#a82c68" strokeWidth={4} />
        </g>}
      </g>
    </g>
  );
};
const S8: React.FC<{t: number}> = ({t}) => {
  const whose = wd(8, 'किसका'), feet = wd(8, 'चार'), tail = wd(8, 'पूँछ') - 0.1, mus = wd(8, 'मूँछें'), end = LE(8);
  const walk = pr(t, end + 0.5, L(9) - 0.25) * 90;
  return (
    <Garden t={t} shots={[[L(8) - 1, 860, 680, 1.3], [whose, 1020, 700, 1.42], [feet + 0.1, 1060, 720, 1.45], [tail - 0.1, 1000, 700, 1.4], [mus, 1060, 690, 1.42], [end + 0.3, 840, 620, 1.2], [L(9), 860, 620, 1.22]]}>
      {TRAIL.map((_, i) => <Paw key={i} x={330 + i * 62} y={990 + (i % 2 ? 14 : -6)} a={84} s={1.2} />)}
      <g transform={`translate(${1180 + walk} ${G + 20})`}><Bush t={t} up={feet} rustle={t > mus + 0.5 ? 1 : cl(1 - (t % 1.3) * 2)} tail={tail} wh={mus - 0.05} /></g>
      <Dye c="green"><Who t={t} name="papa" x={270} mood={[[0, 'think'], [feet, 'shock'], [mus + 0.5, 'think']]} look="right" /></Dye>
      <Dye c="blue"><Who t={t} name="dadi" x={440} mood={[[0, 'think'], [feet, 'wow'], [mus + 0.5, 'sly']]} look="right" /></Dye>
      <Dye c="yellow"><Who t={t} name="kabir" x={580} mood={[[0, 'think'], [feet, 'wow'], [mus + 0.5, 'think']]} look="right" flip={[[0, false], [mus + 0.4, true]]} /></Dye>
      <Dye c="red"><Who t={t} name="dada" x={775} pose={[[0, 'stand'], [mus + 0.5, 'shrug']]} mood={[[0, 'think'], [mus + 0.3, 'shock'], [end + 1, 'worry']]} look={[[0, 'right'], [mus + 0.3, 'me']]} /></Dye>
      <Tara t={t} x={690} y={985} plate={null} pose={[[0, 'think'], [feet, 'shock'], [tail, 'think']]} mood={[[0, 'think'], [feet, 'wow'], [mus + 0.4, 'sly']]} look={[[0, 'right'], [mus + 0.4, [800, 470]], [end + 1, 'right']]} />
      <Label t={t} at={[wd(8, 'गुलाबी'), feet - 0.1]} x={1180} y={610} c="pink" text="गुलाबी" size={80} />
      <Puffs t={t} at={[end, L(9) - 1.2]} x={1180} y={600} text="?" size={100} c={FULL.pink} />
      <Change t={t} at={cutAt(9)} kind="leaves" />
    </Garden>
  );
};

/** the tin: its lid opens at a */
const Tin: React.FC<{t: number; a: number}> = ({t, a}) => {
  const q = pr(t, a, a + 0.35);
  return (
    <g {...K}>
      <g transform={`translate(-100 -84) rotate(${-112 * q})`}><path d="M0 0V-26Q0 -34 10 -34H190Q200 -34 200 -26V0Z" fill="#ff8a5c" /><circle cx={100} cy={-42} r={10} fill="#ffd23a" /></g>
      {q > 0.3 && [-58, -2, 56, -30, 30].map((x, i) => <g key={i} transform={`translate(${x} ${-74 - (i > 2 ? 34 : 0) * q})`}><Gujiya s={0.68} /></g>)}
      <path d="M-100 -84H100V-10Q100 0 90 0H-90Q-100 0 -100 -10Z" fill="#f26d4f" />
      <path d="M-100 -58H100M-100 -24H100" stroke="#ffd23a" strokeWidth={7} />
    </g>
  );
};
const S9: React.FC<{t: number}> = ({t}) => {
  const he = wd(9, 'वह'), nap = wd(9, 'सो'), dadi = wd(9, 'दादी'), open = wd(9, 'खोला') - 0.35, hush = wd(9, 'चुपके');
  const end = <Change t={t} at={cutAt(9)} kind="leaves" />;
  if (t < he - 0.1)
    return (
      <g>
        <Garden t={t} shots={[[L(9) - 1, 960, 680, 1.45], [he, 950, 690, 1.5]]}>
          <g transform={`translate(1240 ${G + 20})`}><Bush t={t} up={1e9} rustle={1} tail={1e9} wh={1e9} /></g>
          <Dye c="red"><Who t={t} name="dada" x={780} mood="laugh" look="right" /></Dye>
          <Tara t={t} x={590} plate={null} pose="cheer" mood="laugh" />
          <Dye c="pink"><Animal t={t} id={[[0, 'cat_walk'], [L(9) + 0.2, 'cat_sit']]} x={kf(t, [[L(9) - 0.3, 1150], [L(9) + 0.2, 990]])} y={985} hop={L(9) - 0.3} high={130} s={1.35} flip /></Dye>
          <circle cx={963} cy={817} r={6} fill="#e0a040" stroke={INK} strokeWidth={2} opacity={t > L(9) + 0.58 ? 1 : 0} />
          <Burst t={t} a={L(9) + 0.2} x={990} y={950} c="pink" r={120} />
          <Petals t={t} a={L(9)} x={1100} y={760} n={24} />
        </Garden>
        {end}
      </g>
    );
  if (t < dadi - 0.15) {
    const p = pr(t, nap - 0.3, nap + 0.7);
    return (
      <Garden t={t} shots={[[he - 0.2, 900, 740, 1.6], [nap + 0.6, 900, 760, 1.95]]}>
        <Heap c="pink" x={900} y={930} s={1.9} />
        <Dye c="white"><Animal t={t} id="cat_sleep" x={900} y={830} s={1.9} shade={0} drop={he + 0.15} /></Dye>
        {p > 0 && <g opacity={p}><Dye c="pink"><Animal t={t} id="cat_sleep" x={900} y={830} s={1.9} shade={0} /></Dye></g>}
        <Burst t={t} a={he + 0.15} x={900} y={850} c="pink" r={250} /><Burst t={t} a={nap - 0.3} x={900} y={760} c="pink" r={170} />
        <Puffs t={t} at={[he + 0.7, dadi]} x={800} y={640} text="Z" />
      </Garden>
    );
  }
  return (
    <Garden t={t} shots={[[dadi - 0.2, 860, 620, 1.35], [open - 0.3, 900, 650, 1.6], [open + 0.6, 960, 660, 1.6], [L(10), 970, 660, 1.65]]}>
      <Dye c="green"><Who t={t} name="papa" x={1500} y={850} s={0.8} mood="wow" look="right" /></Dye>
      <Tara t={t} x={1340} y={850} s={0.8} plate={null} pose="point" mood="wow" look="right" />
      <Dye c="blue"><Who t={t} name="dadi" walk={[[dadi - 0.3, 560], [hush + 0.2, 770]]} flip={[[0, false], [hush + 0.3, true], [hush + 0.75, false]]} pose={[[0, 'stand'], [open + 0.3, 'point']]} mood={[[0, 'sly'], [open + 0.2, 'laugh']]} look={[[0, 'right'], [open - 0.2, [990, 760]]]} /></Dye>
      {t > open + 0.35 && <g transform="translate(905 574)"><Gujiya s={0.68 * pr(t, open + 0.35, open + 0.6)} /></g>}
      <Thing t={t} id="stool" x={1000} w={170} />
      <g transform={`translate(1000 ${G - 132}) scale(-1 1)`}><Tin t={t} a={open} /></g>
      <Dye c="pink"><Animal t={t} id="cat_sit" walk={[[open, 1680, 985], [open + 0.75, 1230, 985]]} /></Dye>
      <Petals t={t} a={open + 0.1} x={1000} y={720} n={18} />
    </Garden>
  );
};

/** a tall mirror on its foot; what is in it stands at 0,0 */
const Mirror: React.FC<{x: number; y: number; id: string; s?: number; t: number; children: React.ReactNode}> = ({x, y, id, s = 1, t, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={2} rx={130} ry={16} fill="#2b2352" opacity={0.2} />
    <path d="M-90 0L-60 -60H60L90 0Z" fill="#c9802f" {...K} />
    <rect x={-142} y={-440} width={284} height={400} rx={142} fill="#e2a548" {...K} />
    <clipPath id={id}><rect x={-118} y={-416} width={236} height={352} rx={118} /></clipPath>
    <g clipPath={`url(#${id})`}>
      <rect x={-118} y={-416} width={236} height={352} fill="#d5eef8" />
      <path d="M-118 -120H118V-60H-118Z" fill="#e9d6b8" />
      <g transform="translate(0 -84)">{children}</g>
      <path d={`M${-150 + sn(t, 5) * 20} -60L${0 + sn(t, 5) * 20} -430h46L-90 -60Z`} fill="#fff" opacity={0.35} />
    </g>
    <rect x={-118} y={-416} width={236} height={352} rx={118} fill="none" {...K} strokeWidth={4} />
  </g>
);
const CLEAN = [
  {name: 'dada', c: 'red', x: 640}, {name: 'kabir', c: 'yellow', x: 850}, {name: 'papa', c: 'green', x: 1060}, {name: 'dadi', c: 'blue', x: 1290},
] as {name: any; c: C; x: number}[];
/** the cat and its picture in the mirror turn together */
const Vain: React.FC<{t: number; id: string; x: number; y: number; turns: any; hop?: number | number[]; dir?: any}> = ({t, id, x, y, turns, hop}) => (
  <g>
    <Mirror t={t} x={x} y={y - 20} id={id} s={1.15}>
      <Dye c="pink"><Animal t={t} id="cat_sit" x={0} y={0} s={1.15} flip={turns} hop={hop} high={26} shade={0} /></Dye>
    </Mirror>
  </g>
);
const S10: React.FC<{t: number}> = ({t}) => {
  const wash = wd(10, 'रंग'), done = wd(10, 'लिया') + 0.2, cat = wd(10, 'बस') - 0.15, no = wd(10, 'नहीं'), week = wd(10, 'पूरे') - 0.15, rahi = wd(10, 'रही') - 0.1, every = wd(10, 'हर') - 0.15, stop = wd(10, 'रुकी');
  if (t < week) {
    const y = mix(300, 985, pr(t, wash, done));
    return (
      <g>
        <Defs />
        <Stage t={t} place="veranda" h={H} dusk={0.35} shots={[[L(10) - 1, 960, 600, 1.15], [done, 980, 620, 1.3], [cat, 960, 640, 1.3], [no, 970, 660, 1.4], [week, 1000, 660, 1.42]]}>
          {CLEAN.map((p, i) => <Who key={i} t={t} name={p.name} x={p.x} mood={[[0, 'proud'], [done, 'happy'], [cat + 0.3, 'wow'], [no + 0.3, 'laugh']]} look={[[0, 'me'], [cat, 'down']]} />)}
          {t < done && (
            <g>
              <clipPath id="washed"><rect x={0} y={y} width={1920} height={1000} /></clipPath>
              <g clipPath="url(#washed)">{CLEAN.map((p, i) => <Dye key={i} c={p.c}><Who t={t} name={p.name} x={p.x} mood="proud" look="me" /></Dye>)}</g>
              {t > wash && CLEAN.map((p, i) => <g key={i}>{[...Array(9)].map((_, k) => <ellipse key={k} cx={p.x - 110 + k * 27} cy={y - 10 + sn(t, 0.4, k * 0.3) * 14} rx={17} ry={12} fill="#fff" stroke="#9fd6f2" strokeWidth={3} opacity={0.9} />)}</g>)}
            </g>
          )}
          {CLEAN.map((p, i) => [0, 1, 2].map((k) => {
            const q = (t * 0.9 + rnd(i * 4 + k)) % 1;
            return t > done - 0.3 && <path key={i + '-' + k} transform={`translate(${p.x - 60 + k * 58} ${mix(560, 940, q * q)})`} d="M0 -14Q10 2 0 6Q-10 2 0 -14Z" fill="#7cc8f0" opacity={0.9 * (1 - q)} />;
          }))}
          <Tara t={t} x={470} plate={null} dab={t < wash + 0.6} mood={[[0, 'happy'], [no, 'laugh']]} look={[[0, 'right'], [cat, 'down']]} pose={[[0, 'stand'], [no, 'point']]} />
          <Thing t={t} id="bucket" x={1010} y={1000} w={150} />
          <Dye c="pink"><Animal t={t} id="cat_walk" walk={[[cat - 0.5, 640, 1010], [no - 0.05, 870, 1010], [no + 0.05, 870, 1010], [no + 0.6, 1150, 1010], [week + 0.5, 1330, 1010]]} hop={no + 0.05} high={190} s={1.1} /></Dye>
        </Stage>
      </g>
    );
  }
  if (t < every) {
    const two = t >= rahi;
    return (
      <g>
        <Defs />
        <Stage t={t} place={two ? 'kitchen' : 'bedroom'} h={H} shots={two ? [[rahi, 900, 700, 1.5], [every, 920, 700, 1.65]] : [[week, 900, 760, 1.45], [rahi, 940, 760, 1.6]]}>
          {two ? (
            <g>
              <Thing t={t} id="pot" x={1020} y={890} w={280} />
              <g opacity={0.8} transform="translate(1020 868) scale(1.25 .8)"><Dye c="pink"><Animal t={t} id="cat_sit" x={0} y={0} s={0.72} flip shade={0} /></Dye></g>
              <Dye c="pink"><Animal t={t} id="cat_sit" walk={[[rahi - 0.4, 500, 900], [rahi + 0.35, 770, 900]]} s={1.15} /></Dye>
            </g>
          ) : (
            <g>
              <Vain t={t} id="m1" x={1070} y={985} turns={[[0, true]]} />
              <Dye c="pink"><Animal t={t} id="cat_sit" walk={[[week - 0.3, 560, 1000], [week + 0.45, 830, 1000]]} s={1.3} hop={week + 0.6} high={30} /></Dye>
            </g>
          )}
        </Stage>
      </g>
    );
  }
  const side = stop + 1.2, back = stop + 2.3, turns = [[0, true], [side, false], [back, true]] as [number, boolean][];
  return (
    <g>
      <Defs />
      <Stage t={t} place="living" h={H} shots={[[every, 900, 680, 1.25], [stop, 960, 720, 1.5], [side, 960, 740, 1.6], [back + 1.2, 980, 750, 1.85]]}>
        <Vain t={t} id="m2" x={1120} y={955} turns={turns} hop={[back + 0.9]} />
        <Dye c="pink"><Animal t={t} id="cat_sit" walk={[[every - 0.2, 420, 975], [stop - 0.1, 850, 975]]} s={1.35} flip={turns.map(([a, v]) => [a, !v] as [number, boolean])} hop={[back + 0.9]} high={30} /></Dye>
        <Puffs t={t} at={[back + 0.4, back + 2]} x={790} y={690} text="heart" size={60} />
      </Stage>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: [FULL.yellow, 900, 640]},
  {C: S3, k: 'cut'},
  {C: S4, from: [FULL.yellow, 1200, 700]},
  {C: S5, from: [FULL.green, 1100, 600]},
  {C: S6, from: [FULL.blue, 960, 600]},
  {C: S7, k: 'cut'},
  {C: S8, k: 'cut'},
  {C: S9, k: 'cut'},
  {C: S10, k: 'dis'},
];
