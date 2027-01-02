// "Which Flower Comes Next in the Garland?" A goat eats flowers, and the pattern tells which one is gone.
import React from 'react';
import {L, LE, cl, ei, mix, pr, sn, wd, type Scene} from '@kit';
import {Act, Animal, Near, Petals, Puffs, Say, Stage, Thing, Who, ease, now, type Track} from '@class1';

const INK = '#5b2c17';
type Kind = 'M' | 'R' | 'J' | 'yellow' | 'pink' | 'white' | 'red' | 'blue';
const PLAIN: Record<string, [string, string]> = {yellow: ['#ffd633', '#e8862c'], pink: ['#ff9cc8', '#ffe27a'], white: ['#ffffff', '#ffc93a'], red: ['#f0503c', '#ffe27a'], blue: ['#5aa9f0', '#fff3b0']};
const ring = (n: number, f: (a: number) => React.ReactNode, a0 = 0) => [...Array(n)].map((_, i) => <g key={i} transform={`rotate(${a0 + (i * 360) / n})`}>{f(i)}</g>);

/** one flower, 100 wide, around 0,0. Every kind has its own shape as well as its own colour */
const Flower: React.FC<{k: Kind}> = ({k}) => {
  if (k === 'M')
    return (
      <g stroke="#b4500f" strokeWidth={2.5}>
        {ring(12, () => <circle cy={-36} r={13} fill="#ff8a1c" />)}
        {ring(10, () => <circle cy={-23} r={11} fill="#ffa12e" />, 15)}
        {ring(6, () => <circle cy={-10} r={9} fill="#ffbb45" />, 8)}
        <circle r={7} fill="#ffcf66" stroke="none" />
      </g>
    );
  if (k === 'R')
    return (
      <g stroke="#8e1230" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
        <path d="M-30 30Q-62 34 -58 8Q-36 6 -24 22ZM30 30Q62 34 58 8Q36 6 24 22Z" fill="#4f9a4a" stroke="#2f7040" />
        {ring(5, () => <path d="M-26 -14Q-30 -50 0 -50Q30 -50 26 -14Z" fill="#dc2440" />)}
        <circle r={29} fill="#ee3b53" />
        <path d="M-22 4Q-20 -22 4 -20Q22 -16 18 4Q12 20 -6 15Q-16 8 -8 -4Q2 -12 8 0Q8 8 0 6" fill="none" stroke="#a5152f" strokeWidth={5} />
      </g>
    );
  if (k === 'J')
    return (
      <g stroke="#8f9a78" strokeWidth={3} strokeLinejoin="round">
        {ring(5, () => <path d="M-7 -6Q-26 -30 0 -52Q26 -30 7 -6Z" fill="#fffef6" />)}
        <circle r={9} fill="#ffd94a" stroke="#c79a1e" />
      </g>
    );
  const [c, m] = PLAIN[k];
  return (
    <g stroke={INK} strokeWidth={2.5}>
      {ring(7, () => <ellipse cy={-29} rx={14} ry={19} fill={c} />)}
      <circle r={15} fill={m} />
    </g>
  );
};

// ---- a garland on a thread between two points
type Rope = {a: [number, number]; b: [number, number]; sag: number; gap: number; size: number};
/** places along the thread, all the same distance apart */
const spots = ({a, b, sag, gap}: Rope, n: number, t = 0): [number, number][] => {
  const q = (u: number): [number, number] => [mix(a[0], b[0], u) + sn(t, 4.3) * 5 * 4 * u * (1 - u), mix(a[1], b[1], u) + sag * 4 * u * (1 - u)];
  const P = [...Array(81)].map((_, i) => q(i / 80)),
    len = [0];
  for (let i = 1; i < 81; i++) len.push(len[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const s0 = (len[80] - (n - 1) * gap) / 2;
  return [...Array(n)].map((_, k) => {
    const s = s0 + k * gap,
      i = Math.max(1, len.findIndex((x) => x >= s)),
      u = (s - len[i - 1]) / (len[i] - len[i - 1]);
    return [mix(P[i - 1][0], P[i][0], u), mix(P[i - 1][1], P[i][1], u)];
  });
};
const Garland: React.FC<{
  t: number;
  rope: Rope;
  k: Kind[];
  /** when flower i lands on the thread, and where it jumps from */
  at?: (number | undefined)[];
  from?: [number, number];
  /** an empty place: [which, from, until] */
  hole?: [number, number, number];
  /** what the empty place could be, half visible */
  ghost?: Track<Kind | ''>;
  lit?: [number, number][];
  /** the band round three flowers: [seconds, first flower]; -1 = none */
  band?: [number, number][];
  bad?: boolean;
}> = ({t, rope, k, at = [], from = [860, 960], hole, ghost = '', lit = [], band, bad}) => {
  const P = spots(rope, k.length, t),
    {a, b, sag, size} = rope,
    empty = hole && t >= hole[1] && t < hole[2],
    g = ghost && now(ghost, t),
    f = band ? now(band, t) : -1,
    first = band?.find((x) => x[1] >= 0)?.[0] ?? 0;
  return (
    <g>
      {band && f >= 0 && (() => {
        const q = ease(band.filter((x) => x[1] >= 0), t, 0.35),
          at2 = (u: number) => [0, 1].map((d) => mix(P[Math.floor(u)][d], P[Math.min(k.length - 1, Math.floor(u) + 1)][d], u % 1)),
          pts = [0, 0.5, 1, 1.5, 2].map((d) => at2(Math.min(k.length - 1, q + d)).join(' ')),
          o = pr(t, first, first + 0.25);
        return (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} transform={bad ? `translate(${sn(t, 0.16) * 5} 0)` : undefined}>
            <path d={'M' + pts.join('L')} stroke={bad ? '#8c8fa3' : '#fff'} strokeWidth={size * 1.5 + 12} />
            <path d={'M' + pts.join('L')} stroke={bad ? '#d9dbe6' : '#ffe14d'} strokeWidth={size * 1.5} />
          </g>
        );
      })()}
      <path d={`M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2 + sn(t, 4.3) * 10} ${(a[1] + b[1]) / 2 + sag * 2} ${b[0]} ${b[1]}`} fill="none" stroke="#fff6df" strokeWidth={8} />
      <path d={`M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2 + sn(t, 4.3) * 10} ${(a[1] + b[1]) / 2 + sag * 2} ${b[0]} ${b[1]}`} fill="none" stroke="#a8763e" strokeWidth={3.5} />
      {[a, b].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={8} fill="#c98a2e" stroke={INK} strokeWidth={3} />)}
      {P.map(([x, y], i) => {
        if (empty && hole![0] === i)
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r={size * 0.5 + 3 * sn(t, 0.9)} fill="#fff" fillOpacity={g ? 0.6 : 0.45} stroke="#fff" strokeWidth={9} />
              <circle r={size * 0.5 + 3 * sn(t, 0.9)} fill="none" stroke="#d9482f" strokeWidth={4.5} strokeDasharray="11 9" strokeDashoffset={-t * 16} />
              {g && <g opacity={0.72} transform={`scale(${(size / 100) * (1 + 0.05 * sn(t, 0.7))})`}><Flower k={g} /></g>}
            </g>
          );
        const land = hole && hole[0] === i && t >= hole[2] ? hole[2] : at[i];
        if (land !== undefined && t < land - 0.42) return null;
        const q = land === undefined ? 1 : pr(t, land - 0.42, land, (v) => v),
          X = mix(from[0], x, q),
          Y = mix(from[1], y, q) - Math.sin(q * Math.PI) * 190,
          near = lit.reduce((m, [s, j]) => (j === i && t > s - 0.08 && t < s + 0.5 ? Math.sin(cl((t - s + 0.08) / 0.58) * Math.PI) : m), 0),
          thud = land !== undefined && t > land ? 0.25 * Math.exp(-7 * (t - land)) * Math.cos((t - land) * 19) : 0;
        return (
          <g key={i} transform={`translate(${X} ${Y - near * 14}) rotate(${i * 31 + (1 - q) * 300 + sn(t, 3.7, i * 0.13) * 4}) scale(${(size / 100) * (1 + near * 0.38 + thud)})`}>
            {near > 0 && <circle r={62} fill="#fff8c9" opacity={near * 0.85} />}
            <Flower k={k[i]} />
          </g>
        );
      })}
    </g>
  );
};

const MMR: Kind[] = ['M', 'M', 'R', 'M', 'M', 'R', 'M', 'M', 'R'];
const RRJ: Kind[] = ['R', 'R', 'J', 'R', 'R', 'J', 'R', 'R', 'J'];
const ANY: Kind[] = ['yellow', 'pink', 'white', 'red', 'blue', 'pink', 'red'];
const LEFT: Rope = {a: [532, 612], b: [1128, 590], sag: 150, gap: 72, size: 76}; // swing to pillar
const RIGHT: Rope = {a: [1192, 560], b: [1712, 560], sag: 165, gap: 68, size: 72}; // across the big arch
const WIDE: Rope = {...RIGHT, gap: 82, size: 80};
const TOP: Rope = {a: [1184, 322], b: [1722, 322], sag: 112, gap: 64, size: 68};

// ---- the goat: the painted one, with eyelids, a full cheek, a beard that gives it away, and (once) a voice
const GOAT = 380;
type GoatP = Omit<React.ComponentProps<typeof Act>, 'children' | 'w' | 'h'> & {eyes?: Track<'open' | 'half' | 'shut'>; chew?: [number, number][]; full?: boolean; beard?: string[]; talk?: [number, number][]; lips?: string};
const Goat: React.FC<GoatP> = ({eyes = 'open', chew = [], full, beard = [], talk = [], lips, ...p}) => {
  const t = p.t,
    e = now(eyes, t),
    on = chew.some(([a, b]) => t > a && t < b),
    c = on ? sn(t, 0.42) : 0,
    says = talk.find(([a, b]) => t >= a && t <= b),
    open = says ? 0.35 + 0.65 * Math.abs(sn(t, 0.52)) : 0;
  return (
    <Act {...p} w={290} h={GOAT} gait="waddle">
      <Animal t={t} id="goat" x={0} y={0} shade={0} />
      {(full || on) && (
        <g transform={`translate(${94 + c * 2} ${-217 + c * 4}) scale(${1 + c * 0.07})`}>
          <ellipse rx={35} ry={30} fill="#fdf6ea" />
          <path d="M-27 19Q0 40 28 17Q38 2 32 -12" fill="none" stroke="#a88a78" strokeWidth={3.5} strokeLinecap="round" />
          <ellipse cx={4} cy={4} rx={15} ry={10} fill="#f7a29a" opacity={0.5} />
        </g>
      )}
      {e !== 'open' &&
        [[68, -260, 17, 21], [136, -262, 8, 15]].map(([x, y, rx, ry], i) => (
          <g key={i}>
            <path d={e === 'half' ? `M${x - rx} ${y}A${rx} ${ry} 0 0 1 ${x + rx} ${y}Z` : `M${x - rx} ${y}A${rx} ${ry} 0 1 1 ${x + rx} ${y}A${rx} ${ry} 0 1 1 ${x - rx} ${y}Z`} fill="#f6ecdd" />
            <path d={e === 'half' ? `M${x - rx} ${y}H${x + rx}` : `M${x - rx * 0.9} ${y + 4}Q${x} ${y - ry * 0.75} ${x + rx * 0.9} ${y + 4}`} fill="none" stroke="#4a2a20" strokeWidth={5} strokeLinecap="round" />
          </g>
        ))}
      {open > 0 && (
        <g transform="translate(126 -192) rotate(-14)">
          <ellipse rx={19} ry={4 + 13 * open} fill="#6d1f2c" stroke="#5b3a30" strokeWidth={3.5} />
          <ellipse cy={6 * open} rx={10} ry={5 * open} fill="#f27d76" />
        </g>
      )}
      {lips && <g transform={`translate(139 -190) rotate(${24 + sn(t, 0.52) * 9})`}><Leaf c={lips} s={0.62} /></g>}
      {beard.map((col, i) => <g key={i} transform={`translate(${[106, 120, 110, 126][i]} ${[-176, -164, -156, -178][i]}) rotate(${i * 70 + 20})`}><Leaf c={col} s={0.5} /></g>)}
    </Act>
  );
};
/** a single petal */
const Leaf: React.FC<{c: string; s?: number}> = ({c, s = 1}) => <path transform={`scale(${s})`} d="M-22 0Q-14 -22 6 -18Q26 -10 24 2Q10 20 -10 14Q-20 10 -22 0Z" fill={c} stroke={c === '#fffef6' ? '#8f9a78' : INK} strokeWidth={4} />;
/** ... that sails down from x, y to the floor */
const Fall: React.FC<{t: number; a: number; x: number; y: number; to: number; c: string; d?: number; s?: number}> = ({t, a, x, y, to, c, d = 2, s = 1}) => {
  if (t < a) return null;
  const q = cl((t - a) / d);
  return <g transform={`translate(${x + Math.sin(q * 9) * 46 * (1 - q * 0.6)} ${mix(y, to, q * (0.55 + 0.45 * q))}) rotate(${Math.sin(q * 9) * 50}) scale(${s})`}><Leaf c={c} /></g>;
};
const [RED, ORANGE, BLUE, WHITE] = ['#dc2440', '#ff8a1c', '#5aa9f0', '#fffef6'];

const Basket: React.FC<{t: number; x: number; y?: number; k: Kind[]}> = ({t, x, y = 1010, k}) => (
  <g>
    <Thing t={t} id="basket" x={x} y={y} w={250} />
    {[[-70, -112], [-22, -122], [28, -120], [74, -110], [-46, -96], [4, -98], [50, -94]].map(([dx, dy], i) => (
      <g key={i} transform={`translate(${x + dx} ${y + dy}) rotate(${i * 50}) scale(0.62)`}><Flower k={k[i % k.length]} /></g>
    ))}
  </g>
);
type P = {t: number};
type Shots = [number, number, number, number][];
const Ver: React.FC<P & {shots: Shots; knocks?: number[]; children: React.ReactNode}> = ({t, shots, knocks, children}) => (
  <Stage t={t} place="veranda" shots={shots} knocks={knocks} front={<Near t={t} side="left" />}>{children}</Stage>
);
const DadiSits: React.FC<Partial<React.ComponentProps<typeof Who>> & P> = (p) => <Who name="dadi" pose="sit" x={462} y={952} shade={0.5} {...p} />;

const S0: React.FC<P> = ({t}) => {
  const M = [1, 2, 3, 4].map((n) => wd(0, 'marigold', n)), R = [1, 2].map((n) => wd(0, 'rose', n)), she = wd(0, 'She'), door = wd(0, 'door');
  const at = [M[0], M[1], R[0], M[2], M[3], R[1], she + 0.1, she + 0.35, she + 0.6];
  return (
    <Ver t={t} shots={[[0, 680, 650, 1.75], [M[2], 800, 680, 1.7], [R[1] + 0.3, 760, 620, 1.3], [door + 0.4, 800, 590, 1.2]]}>
      <Goat t={t} x={712} y={640} peek={[wd(0, 'making'), door + 0.35]} s={0.72} shade={0} />
      <DadiSits t={t} talk={[M[0], R[1] + 0.4]} mood={[[0, 'happy'], [she, 'proud']]} look={[[0, [780, 740]], [she, 'right']]} />
      <Who t={t} name="meenu" walk={[[she - 0.5, 1560], [she + 1, 1290]]} mood="happy" hop={door} />
      <Garland t={t} rope={LEFT} k={MMR} at={at} lit={at.slice(0, 6).map((x, i) => [x + 0.05, i])} from={[900, 900]} />
      <Basket t={t} x={900} k={['M', 'R', 'M']} />
    </Ver>
  );
};

const S1: React.FC<P> = ({t}) => {
  const stop = wd(1, 'stopped'), hole = wd(1, 'hole'), some = wd(1, 'Somebody'), fl = wd(1, 'flower');
  return (
    <Ver t={t} shots={[[L(1) - 1, 440, 430, 2], [stop + 0.3, 450, 430, 2], [hole, 905, 720, 2], [some - 0.2, 900, 720, 1.9], [some + 0.8, 1160, 640, 1.25], [LE(1) + 0.6, 1240, 640, 1.3]]}>
      <Goat t={t} walk={[[some - 0.2, 1440], [fl + 0.5, 1600]]} chew={[[0, 99]]} full shade={0.9} />
      <DadiSits t={t} mood={[[0, 'happy'], [stop, 'shock']]} look={[[0, 'right'], [stop, [905, 740]]]} shake={stop} />
      <Who t={t} name="meenu" x={690} mood={[[0, 'calm'], [stop, 'worry'], [some, 'wow']]} look={[[0, 'right'], [hole, [905, 740]]]} />
      <Garland t={t} rope={LEFT} k={MMR} hole={[5, 0, 99]} />
      <Fall t={t} a={hole - 0.3} x={925} y={760} to={990} c={RED} d={2.6} s={0.8} />
      <Basket t={t} x={1100} y={1035} k={['M', 'R', 'M']} />
    </Ver>
  );
};

const S2: React.FC<P> = ({t}) => {
  const ask = wd(2, 'asked'), goat = wd(2, 'goat', 2), no = wd(2, 'nothing'), full = wd(2, 'full');
  return (
    <Ver t={t} shots={[[L(2) - 1, 1080, 600, 1.3], [goat - 0.2, 1180, 590, 1.35], [no, 1560, 660, 1.8], [full - 0.3, 1570, 740, 2], [LE(2) + 0.6, 1580, 740, 2]]}>
      <Who t={t} name="dadi" x={940} pose={[[0, 'stand'], [ask, 'point'], [no, 'stand']]} mood={[[0, 'think'], [ask, 'calm'], [no, 'think']]} look={[[0, 'right'], [ask, [1400, 740]]]} talk={[ask, goat - 0.3]} />
      <Who t={t} name="meenu" x={690} pose="stand" mood="worry" look="right" />
      <Garland t={t} rope={LEFT} k={MMR} hole={[5, 0, 99]} />
      <Say t={t} at={[ask, goat + 0.2]} x={1215} y={300} to={[1030, 380]} w={130}><g transform="translate(-34 4) scale(1.05)"><Flower k="R" /></g><text x={52} y={34} fontSize={92} fontWeight={800} textAnchor="middle" fill={INK} fontFamily="inherit">?</text></Say>
      <Goat t={t} x={1390} full chew={[[0, ask + 0.1], [full + 0.25, 99]]} beard={[RED]} a={t > goat - 0.2 && t < full ? -5 : 0} eyes={[[0, 'open'], [goat, 'shut'], [no + 0.5, 'open']]} hop={no + 0.1} high={14} />
      {t > goat - 0.3 && <Puffs t={t} at={[goat - 0.2, no - 0.4]} x={1560} y={560} text="note" />}
      <Fall t={t} a={full + 0.1} x={1525} y={770} to={975} c={RED} d={1.5} s={0.5} />
    </Ver>
  );
};

const S3: React.FC<P> = ({t}) => {
  const gone = wd(3, 'gone'), sang = wd(3, 'sang'), gar = wd(3, 'garland'), m1 = wd(3, 'marigold'), m2 = wd(3, 'marigold', 2), r = wd(3, 'rose'), cheer = wd(3, 'gone', 2);
  return (
    <Ver t={t} shots={[[L(3) - 1, 900, 690, 1.9], [gone + 0.3, 890, 690, 1.8], [sang + 0.2, 720, 660, 1.5], [m1, 810, 670, 1.65], [r, 870, 690, 1.85], [cheer, 840, 650, 1.4]]}>
      <DadiSits t={t} mood={[[0, 'think'], [r, 'wow'], [cheer, 'happy']]} look={[[0, [900, 740]], [sang, [700, 700]]]} />
      <Who t={t} name="meenu" walk={[[gone + 0.1, 1240], [sang, 520], [m1 - 0.6, 520], [m1 - 0.1, 610], [m2 - 0.3, 610], [m2, 690], [r - 0.3, 690], [r, 765]]} flip={[[0, true], [sang, false]]} pose={[[0, 'stand'], [sang, 'point'], [cheer, 'laugh']]} mood={[[0, 'think'], [sang, 'happy'], [r, 'wow'], [cheer, 'laugh']]} talk={[sang, cheer + 0.3]} look={[[0, 'right'], [r, 'me']]} hop={[cheer]} />
      <Garland t={t} rope={LEFT} k={MMR} hole={[5, 0, 99]} ghost={[[0, ''], [r, 'R']]} lit={[[sang + 0.1, 0], [sang + 0.45, 1], [gar, 2], [m1, 3], [m2, 4]]} />
      <Puffs t={t} at={[sang, m1]} x={690} y={480} text="note" />
      {t < gone + 0.5 && <Puffs t={t} at={[L(3) - 0.2, gone - 0.3]} x={905} y={640} text="?" size={80} c="#e0553f" />}
      {t > r && <Petals t={t} a={r + 0.02} x={905} y={700} n={14} />}
    </Ver>
  );
};

const S4: React.FC<P> = ({t}) => {
  const pat = wd(4, 'pattern'), same = wd(4, 'same'), a1 = wd(4, 'again'), a2 = wd(4, 'again', 2), goat = wd(4, 'goat'), like = wd(4, 'like');
  return (
    <Ver t={t} shots={[[L(4) - 1, 800, 640, 1.35], [pat, 740, 660, 1.5], [same, 740, 680, 1.55], [a2 + 0.2, 890, 680, 1.55], [goat - 0.25, 980, 660, 1.5], [goat + 0.35, 1420, 700, 1.9], [LE(4) + 0.5, 1440, 700, 2]]}>
      <DadiSits t={t} mood={[[0, 'happy'], [same, 'calm'], [a2, 'proud']]} look={[[0, [900, 740]], [same, [700, 740]]]} talk={[[L(4), pat + 0.5], [same - 0.5, a2 + 0.4]]} />
      <Who t={t} name="meenu" x={835} mood={[[0, 'wow'], [a1, 'happy']]} look={[[0, 'down'], [a2, 'me']]} hop={[same, a1, a2]} />
      <Garland t={t} rope={LEFT} k={MMR} hole={[5, 0, L(4) + 0.5]} from={[900, 950]} ghost="R" band={[[0, -1], [pat - 0.1, 0], [a1 - 0.1, 3], [a2 - 0.1, 6]]} lit={[[same, 0], [same + 0.2, 1], [same + 0.4, 2], [a1 + 0.2, 3], [a1 + 0.3, 4], [a1 + 0.4, 5], [a2 + 0.2, 6], [a2 + 0.35, 7], [a2 + 0.5, 8]]} />
      <Goat t={t} x={1470} flip beard={[RED]} eyes={[[0, 'open'], [like - 0.3, 'half']]} shake={like - 0.2} full={t < goat + 0.4} chew={[[0, goat + 0.4]]} />
    </Ver>
  );
};

const S5: React.FC<P> = ({t}) => {
  const hole = wd(5, 'hole'), m = wd(5, 'marigold'), some = wd(5, 'something'), r = wd(5, 'rose'), m2 = wd(5, 'marigold', 2), gone = wd(5, 'gone'), goat = wd(5, 'goat'), q = wd(5, 'quietly');
  return (
    <Ver t={t} shots={[[L(5) - 1, 560, 560, 1.5], [hole - 0.1, 620, 600, 1.75], [m, 680, 670, 1.8], [r + 0.3, 690, 670, 1.8], [gone, 720, 640, 1.55], [goat, 1000, 660, 1.5], [goat + 0.7, 1390, 690, 1.75], [LE(5) + 0.5, 1420, 700, 1.9]]}>
      <DadiSits t={t} mood={[[0, 'happy'], [hole - 0.2, 'shock'], [some, 'think'], [m2, 'wow'], [gone, 'cross']]} look={[[0, 'right'], [hole - 0.3, [630, 700]], [gone, 'right']]} shake={hole - 0.1} />
      <Who t={t} name="meenu" walk={[[L(5) + 0.2, 1000], [m - 0.35, 800]]} flip pose={[[0, 'stand'], [m - 0.3, 'point'], [gone, 'stand']]} mood={[[0, 'calm'], [hole, 'wow'], [m, 'happy'], [some, 'think'], [m2, 'laugh']]} talk={[m, gone + 0.3]} look={[[0, [640, 720]]]} hop={m2} />
      <Garland t={t} rope={LEFT} k={MMR} hole={[1, 0, goat - 0.15]} from={[900, 950]} ghost={[[0, ''], [m2, 'M']]} lit={[[m, 0], [r, 2]]} />
      {t > some - 0.1 && t < m2 && <Puffs t={t} at={[some - 0.1, r + 0.3]} x={628} y={630} text="?" size={80} c="#e0553f" />}
      <Goat t={t} x={1400} full chew={[[0, 99]]} beard={[RED, ORANGE]} eyes={[[0, 'open'], [q, 'shut']]} walk={[[goat + 0.5, 1400], [LE(5) + 0.9, 1490]]} />
      <Fall t={t} a={goat + 0.7} x={1540} y={770} to={975} c={ORANGE} d={1.9} s={0.5} />
    </Ver>
  );
};

const S6: React.FC<P> = ({t}) => {
  const own = wd(6, 'own'), c = ['yellow', 'pink', 'white', 'red', 'blue'].map((w) => wd(6, w)), any = wd(6, 'any'), she = wd(6, 'she'), pretty = wd(6, 'pretty');
  return (
    <Ver t={t} shots={[[L(6) - 1, 1260, 620, 1.25], [own, 1400, 640, 1.45], [c[0], 1420, 690, 1.65], [c[4], 1480, 690, 1.65], [she, 1440, 640, 1.4], [pretty + 0.5, 1360, 600, 1.25]]}>
      <Who t={t} name="dadi" x={1000} pose={[[0, 'stand'], [pretty - 0.5, 'laugh']]} mood={[[0, 'calm'], [pretty - 0.5, 'happy']]} look={[[0, 'right']]} />
      <Who t={t} name="meenu" walk={[[L(6) - 0.2, 1120], [own + 0.2, 1370], [c[1], 1370], [c[3], 1450], [any, 1450], [she + 0.2, 1400]]} flip={[[0, false], [pretty - 0.4, false]]} pose={[[0, 'stand'], [pretty + 0.3, 'laugh']]} mood={[[0, 'sly'], [c[0], 'happy'], [any, 'laugh'], [pretty - 0.4, 'proud']]} hop={[c[2], c[4], any + 0.2, pretty - 0.4]} look="down" />
      <Garland t={t} rope={LEFT} k={MMR} />
      <Garland t={t} rope={WIDE} k={ANY} at={[...c, any + 0.15, she]} from={[1290, 930]} lit={c.map((x, i) => [x + 0.05, i])} />
      <Basket t={t} x={1290} y={1030} k={ANY} />
      {t > pretty - 0.3 && <Petals t={t} a={pretty - 0.3} x={1450} y={560} n={24} />}
    </Ver>
  );
};

const S7: React.FC<P> = ({t}) => {
  const took = wd(7, 'took'), one = wd(7, 'one'), fl = wd(7, 'flower'), no = wd(7, 'Nobody'), which = wd(7, 'which'), pr1 = wd(7, 'Pretty'), not = wd(7, 'not'), pat = wd(7, 'pattern'), goat = wd(7, 'goat', 2), best = wd(7, 'best');
  const [hx, hy] = spots(WIDE, 7, t)[4],
    bite = pr(t, one, one + 0.3, ei);
  return (
    <Ver t={t} shots={[[L(7) - 1, 1420, 640, 1.4], [took, 1500, 700, 1.7], [fl, 1510, 710, 1.75], [no + 0.2, 1330, 600, 1.25], [pr1, 1330, 600, 1.3], [not, 1400, 640, 1.45], [pat + 0.2, 1400, 640, 1.45], [goat + 0.4, 1540, 720, 1.8], [LE(7) + 0.5, 1560, 730, 2]]}>
      <Who t={t} name="dadi" x={1000} pose={[[0, 'stand'], [not - 0.2, 'point'], [goat, 'stand']]} flip={[[0, true], [fl + 0.3, false]]} mood={[[0, 'happy'], [no, 'wow'], [which, 'think'], [pr1, 'calm']]} talk={[[pr1, pat + 0.3]]} look={[[0, 'left'], [fl + 0.3, [1500, 720]]]} />
      <Who t={t} name="meenu" x={1400} flip={[[0, true], [fl + 0.3, false]]} mood={[[0, 'proud'], [fl + 0.3, 'shock'], [which, 'think'], [pat, 'wow']]} look={[[0, 'left'], [fl + 0.3, [1500, 720]], [which, 'me']]} shake={fl + 0.4} />
      <Garland t={t} rope={LEFT} k={MMR} />
      <Garland t={t} rope={WIDE} k={ANY} hole={[4, one, 99]} bad band={[[0, -1], [not - 0.1, 0], [not + 0.3, 2], [pat + 0.1, 4], [pat + 0.75, -1]]} ghost={[[0, ''], ...(['yellow', 'pink', 'white', 'red', 'blue', 'pink', 'yellow', 'white', ''] as const).map((k, i) => [no + i * 0.26, k] as [number, Kind | ''])]} />
      <Goat t={t} walk={[[L(7) - 0.6, 1830], [took, hx + 148], [fl + 0.3, hx + 148], [fl + 1.2, 1730]]} y={1010} flip={[[0, true]]} hop={one - 0.25} high={84} full={t > one + 0.2} chew={[[one + 0.3, 99]]} beard={t > fl + 0.5 ? [RED, ORANGE, BLUE] : [RED, ORANGE]} eyes={[[0, 'open'], [one + 0.1, 'shut'], [fl, 'open'], [goat + 0.6, 'shut']]} dance={[goat + 0.5, LE(7) + 1]} />
      {t >= one && bite < 1 && <g transform={`translate(${mix(hx, hx + 18, bite)} ${mix(hy, 745, bite)}) scale(${0.8 * (1 - bite * 0.6)})`}><Flower k="blue" /></g>}
      {t > which && t < not && <Puffs t={t} at={[which, pr1]} x={1420} y={440} text="?" size={80} />}
      {t > goat && <Puffs t={t} at={[goat + 0.5, best + 0.2]} x={1640} y={630} text="heart" />}
      <Basket t={t} x={1150} y={1040} k={ANY} />
    </Ver>
  );
};

const S8: React.FC<P> = ({t}) => {
  const began = wd(8, 'began'), r1 = wd(8, 'Rose'), j1 = wd(8, 'jasmine'), r3 = wd(8, 'rose', 3), r4 = wd(8, 'rose', 4), j2 = wd(8, 'jasmine', 2), that = wd(8, 'That'), pat = wd(8, 'pattern'), goat = wd(8, 'goat'), sigh = wd(8, 'sighed');
  const at = [r1, r1 + 0.35, j1 + 0.35, r3, r4, j2, that - 0.1, that + 0.1, that + 0.3];
  return (
    <Ver t={t} shots={[[L(8) - 1, 1300, 620, 1.3], [began, 1400, 660, 1.5], [r1, 1400, 690, 1.7], [j2, 1470, 690, 1.7], [that, 1420, 670, 1.5], [goat - 0.3, 1440, 670, 1.5], [goat + 0.3, 1630, 790, 1.8], [LE(8) + 0.5, 1630, 800, 1.9]]}>
      <Who t={t} name="dadi" x={1000} pose={[[0, 'stand'], [that, 'laugh']]} mood={[[0, 'calm'], [that, 'happy']]} look="right" />
      <Who t={t} name="meenu" walk={[[L(8) - 0.3, 1180], [began, 1400]]} pose={[[0, 'stand'], [r1 - 0.2, 'point'], [that, 'stand']]} mood={[[0, 'think'], [r1, 'happy'], [pat, 'laugh']]} look={[[0, 'down'], [that, 'me']]} talk={[r1, j2 + 0.4]} hop={pat} />
      <Garland t={t} rope={LEFT} k={MMR} />
      <Garland t={t} rope={RIGHT} k={RRJ} at={at} from={[1230, 940]} lit={at.slice(0, 6).map((x, i) => [x + 0.05, i])} band={[[0, -1], [pat - 0.25, 0], [pat + 0.05, 3], [pat + 0.35, 6]]} />
      <Basket t={t} x={1230} y={1035} k={['R', 'J', 'R']} />
      <Goat t={t} x={1745} y={1035} flip beard={[RED, ORANGE, BLUE]} eyes={[[0, 'open'], [goat - 0.2, 'half']]} a={6 * pr(t, goat, sigh)} />
      {t > sigh && [0, 1, 2].map((i) => {
        const q = cl((t - sigh - i * 0.12) / 0.9);
        return q > 0 && q < 1 ? <circle key={i} cx={1590 - 90 * q - i * 16} cy={850 + i * 9 - 24 * q} r={12 + 22 * q} fill="#fff" stroke="#c9d6e2" strokeWidth={3} opacity={1 - q} /> : null;
      })}
    </Ver>
  );
};

/** both garlands in the big arch, everybody in place: the last two lines */
const Arch: React.FC<P & {ghost?: Track<Kind | ''>; lit?: [number, number][]; children?: React.ReactNode; people: React.ReactNode}> = ({t, ghost, lit, people, children}) => (
  <g>
    {people}
    <Garland t={t} rope={TOP} k={MMR} />
    <Garland t={t} rope={RIGHT} k={RRJ} hole={[5, 0, 99]} ghost={ghost} lit={lit} />
    {children}
  </g>
);
const S9: React.FC<P> = ({t}) => {
  const both = wd(9, 'both'), up = wd(9, 'up'), more = wd(9, 'more'), hole = wd(9, 'hole'), R = [1, 2, 3, 4].map((n) => wd(9, 'rose', n)), j = wd(9, 'jasmine'), what = wd(9, 'What'), end = L(10);
  return (
    <Ver t={t} shots={[[L(9) - 1, 1180, 540, 1.1], [up, 1280, 530, 1.2], [hole, 1500, 670, 1.85], [R[0], 1400, 690, 1.75], [R[3], 1460, 690, 1.75], [what + 0.4, 1340, 620, 1.3], [end - 0.6, 1400, 640, 1.42]]}>
      <Arch
        t={t}
        lit={[[R[0], 0], [R[1], 1], [j + 0.1, 2], [R[2], 3], [R[3], 4]]}
        people={
          <g>
            <Who t={t} name="dadi" x={930} pose={[[0, 'laugh'], [more, 'stand']]} mood={[[0, 'happy'], [more, 'shock'], [what, 'think']]} look={[[0, [1450, 400]], [more, [1510, 720]], [what + 0.5, 'me']]} />
            <Who t={t} name="meenu" x={1100} pose={[[0, 'stand'], [more, 'point'], [what + 0.5, 'stand']]} mood={[[0, 'laugh'], [more, 'wow'], [what, 'think']]} look={[[0, 'up'], [more, [1510, 720]], [what + 0.5, 'me']]} hop={[both, up]} talk={[R[0], what + 0.6]} />
          </g>
        }
      >
        <Goat t={t} walk={[[what + 0.9, 2220], [end - 0.9, 1745]]} y={1035} flip full chew={[[0, 99]]} beard={[RED, ORANGE, BLUE]} eyes={[[0, 'open'], [end - 1.4, 'half']]} />
      </Arch>
      <Petals t={t} a={both} x={1450} y={330} n={30} />
      {t > what && <Puffs t={t} at={[what, end - 1.2]} x={1510} y={640} text="?" size={84} c="#e0553f" />}
    </Ver>
  );
};

const S10: React.FC<P> = ({t}) => {
  const j = wd(10, 'jasmine'), said = wd(10, 'said'), mouth = wd(10, 'mouth'), end = LE(10), still = end + 0.5;
  return (
    <Ver t={t} shots={[[L(10) - 1, 1400, 640, 1.42], [j - 0.1, 1500, 680, 1.7], [said, 1500, 680, 1.7], [mouth, 1600, 770, 1.95], [still, 1590, 750, 1.85], [still + 0.9, 1330, 620, 1.35], [still + 1.9, 1340, 620, 1.35], [still + 2.9, 1370, 676, 1.34], [86, 1375, 678, 1.34]]}>
      <Arch
        t={t}
        ghost={[[0, ''], [j + 0.1, 'J']]}
        people={
          <g>
            <Who t={t} name="dadi" x={930} mood={[[0, 'think'], [said, 'wow'], [still + 1.6, 'calm']]} look={[[0, 'me'], [j + 0.5, 'right']]} />
            <Who t={t} name="meenu" x={1100} mood={[[0, 'think'], [said, 'shock'], [still + 1.6, 'sly']]} look={[[0, 'me'], [j + 0.4, 'right']]} pose="stand" />
          </g>
        }
      >
        <Goat t={t} x={1745} y={1035} flip full={t < still} chew={[[said, still]]} talk={[[j, j + 0.75]]} beard={[RED, ORANGE, BLUE]} lips={t < still + 1.5 ? WHITE : undefined} eyes={[[0, 'half'], [j, 'open'], [mouth, 'shut'], [still, 'open']]} hop={still} high={12} />
        <Fall t={t} a={still + 1.5} x={1602} y={850} to={1052} c={WHITE} d={1.9} s={0.9} />
      </Arch>
    </Ver>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, k: 'cut'},
  {C: S4, k: 'cut'},
  {C: S5, from: ['#ffb43d', 620, 640]},
  {C: S6, from: ['#ff9cc8', 1330, 640]},
  {C: S7, k: 'cut'},
  {C: S8, from: ['#5aa9f0', 1330, 640]},
  {C: S9, from: ['#ffc23d', 1450, 420]},
  {C: S10, k: 'cut'},
];
