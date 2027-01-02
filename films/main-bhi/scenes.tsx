// "मैं भी!" Everybody fits on the mat as long as nobody forgets the little word. The mat is alive from the first picture; nobody notices until the end.
import React, {useId} from 'react';
import {L, LE, back, cl, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {Act, Animal, Change, Near, Petals, Say, Stage, Thing, Toon, Who, Word, cutAt, ease, type Moves, type Track, type WhoMood} from '@class1';

// one size for the garden: a grown-up would be 560 high
const H = 560,
  INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
  COW = 0.82 * H,
  ELE = 0.78 * H,
  MX = 945, // the middle of the mat
  MF = 968; // its front edge
type T = {t: number};

// ---- the mat: red, cream, blue and yellow bands with a fringe at both ends
const BANDS = ['#ef6a5a', '#fff1cf', '#3f9fb0', '#fff1cf', '#ffc23d', '#fff1cf', '#ef6a5a', '#fff1cf', '#3f9fb0', '#ef6a5a', '#3f9fb0', '#fff1cf', '#ef6a5a', '#fff1cf', '#ffc23d', '#fff1cf', '#3f9fb0', '#fff1cf', '#ef6a5a'];
const N = BANDS.length;
type P = [number, number];
const poly = (p: P[]) => 'M' + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z';

/** lying on the grass. open = how far it is rolled out (from the left), lift = how high its left end rises, wig = how much the fringe wiggles */
const Mat: React.FC<T & {x?: number; w?: number; d?: number; yf?: number; open?: number; lift?: number; wig?: number; crumple?: number}> = ({t, x = MX, w = 940, d = 128, yf = MF, open = 1, lift = 0, wig = 0.3, crumple = 0}) => {
  const at = (u: number, v: number): P => [
    x + (u - 0.5) * w * (1 - 0.13 * v) + lift * 30 * Math.max(0, 1 - u / 0.16),
    yf - v * d - lift * 74 * Math.max(0, 1 - u / 0.2) ** 2 - crumple * Math.max(0, Math.sin(u * 21 + v * 2)) * 17,
  ];
  const us = [...Array(N * 2 + 1)].map((_, i) => Math.min(open, i / (N * 2)));
  const edge = (v: number): P[] => us.map((u) => at(u, v));
  const fringe = (u: number, s: number) =>
    [...Array(11)].map((_, i) => {
      const [a, b] = at(u, i / 10);
      return <path key={i} d={`M${a} ${b}q${s * 13} ${3 + sn(t, 0.5, i * 0.19) * 7 * wig} ${s * 27} ${6 + sn(t, 0.5, i * 0.19 + 0.2) * 13 * wig}`} stroke={i % 2 ? '#ffe3a0' : '#f6c766'} strokeWidth={6} fill="none" strokeLinecap="round" />;
    });
  if (open < 0.02) return null;
  const end = at(open, 0),
    far = at(open, 1),
    r = 12 + 34 * Math.sqrt(1 - open);
  return (
    <g>
      <path d={poly([[x - w / 2 - 12, yf + 9], ...[0, 0.5, 1].map((u): P => [x + (u * open - 0.5) * w + 8, yf + 11]), [end[0] + 10, far[1]], [x - w / 2 + 60, yf - d]])} fill="#24411f" opacity={0.2} />
      {fringe(0, -1)}
      {open > 0.99 && fringe(1, 1)}
      {BANDS.map((c, i) => {
        if (i / N >= open) return null;
        const q = [i / N, (i + 0.5) / N, (i + 1) / N].map((u) => Math.min(open, u));
        return <path key={i} d={poly([...q.map((u) => at(u, 0)), ...q.reverse().map((u) => at(u, 1))])} fill={c} />;
      })}
      {BANDS.map((c, i) => c === '#fff1cf' && (i + 1) / N < open && [0.25, 0.5, 0.75].map((v) => {
        const [a, b] = at((i + 0.5) / N, v);
        return <path key={i + '_' + v} d={`M${a - 11} ${b}l11 -7l11 7l-11 7Z`} fill={BANDS[(i + 1) % N]} />;
      }))}
      <path d={poly([...edge(0), ...edge(1).reverse()])} fill="none" {...K} />
      {open > 0.01 && open < 0.99 && (
        <g>
          <path d={`M${end[0]} ${end[1] - r}L${far[0]} ${far[1] - r}`} stroke={INK} strokeWidth={r * 2 + 9} strokeLinecap="round" />
          <path d={`M${end[0]} ${end[1] - r}L${far[0]} ${far[1] - r}`} stroke="#ef6a5a" strokeWidth={r * 2} strokeLinecap="round" />
          <circle cx={end[0]} cy={end[1] - r} r={r} fill="#fff1cf" {...K} />
          <path d={`M${end[0] + r * 0.6} ${end[1] - r}A${r * 0.6} ${r * 0.6} 0 1 1 ${end[0]} ${end[1] - r * 1.5}A${r * 0.35} ${r * 0.35} 0 1 1 ${end[0] - r * 0.2} ${end[1] - r * 0.8}`} fill="none" stroke="#ef6a5a" strokeWidth={5} />
        </g>
      )}
    </g>
  );
};
/** rolled up and standing: it only moves when nobody looks. Around 0,0 */
const Roll: React.FC<{k?: number}> = ({k = 1}) => (
  <g transform={`scale(${k})`} {...K}>
    <path d="M-38 -290V-12Q0 12 38 -12V-290Z" fill="#ef6a5a" />
    <path d="M-16 -282V2H-2V-280ZM10 -280V2H20V-282Z" fill="#fff1cf" stroke="none" />
    {[...Array(14)].map((_, i) => <path key={i} d={`M38 ${-280 + i * 20}l17 7`} stroke="#f6c766" strokeWidth={6} />)}
    <ellipse cy={-290} rx={38} ry={15} fill="#fff1cf" />
    <path d="M20 -290Q12 -299 -4 -298Q-22 -296 -20 -288Q-16 -281 0 -283Q10 -286 2 -290" fill="none" stroke="#ef6a5a" />
    <path d="M-40 -170Q0 -156 40 -170M-40 -84Q0 -70 40 -84" stroke="#3f9fb0" strokeWidth={11} fill="none" />
  </g>
);
/** the mat on its own two corners. Around 0,0 = between its feet. go = steps, wave = its free corner, sit = its lower half hangs down */
const MatUp: React.FC<T & {h?: number; go?: number; wave?: number; mood?: Track<WhoMood>; eyes?: number; talk?: [number, number]}> = ({t, h = 240, go = 0, wave = 0, mood = 'happy', eyes = 1, talk}) => {
  const w = h * 0.66,
    s = Math.sin(go * Math.PI);
  const at = (u: number, v: number): P => [
    (u - 0.5) * w * (1 + 0.05 * Math.sin(v * 9 + t * 3)) + Math.sin(v * 3 + t * 2.2) * 5 + wave * u ** 4 * v ** 4 * 44 - (1 - v) ** 3 * s * 12,
    -v * h - (1 - v) ** 2 * Math.max(0, u < 0.5 ? s : -s) * 24 * Math.abs(u - 0.5) * 2 - Math.sin(u * Math.PI) * (1 - v) ** 4 * h * 0.1 - wave * u ** 4 * v ** 4 * (48 + 26 * sn(t, 0.42)) + Math.sin(u * Math.PI) * v ** 6 * 9,
  ];
  const row = [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1],
    C = BANDS.slice(0, 11);
  return (
    <g>
      {[0, 1].map((v) => [...Array(9)].map((_, i) => {
        const [a, b] = at(i / 8, v);
        return <path key={v + '_' + i} d={`M${a} ${b}q${sn(t, 0.7, i * 0.2) * 5} ${v ? -11 : 6} ${sn(t, 0.7, i * 0.2 + 0.1) * 9} ${v ? -22 : 11}`} stroke={i % 2 ? '#ffe3a0' : '#f6c766'} strokeWidth={6} fill="none" strokeLinecap="round" />;
      }))}
      {C.map((c, i) => <path key={i} d={poly([...row.map((u) => at(u, i / C.length)), ...[...row].reverse().map((u) => at(u, (i + 1) / C.length))])} fill={c} stroke={c} strokeWidth={1} />)}
      <path d={poly([...row.map((u) => at(u, 0)), ...C.map((_, i) => at(1, (i + 1) / C.length)), ...[...row].reverse().map((u) => at(u, 1)), ...C.map((_, i) => at(0, 1 - i / C.length))])} fill="none" {...K} />
      {eyes > 0 && (
        <g transform={`translate(${at(0.5, 0.64)[0]} ${at(0.5, 0.64)[1]}) scale(1 ${Math.max(0.01, eyes)})`}>
          <ellipse rx={w * 0.42} ry={h * 0.21} fill="#fff6e0" {...K} />
          <Toon t={t} x={0} y={-4} w={w * 0.66} mood={mood} talk={talk} />
        </g>
      )}
    </g>
  );
};

// ---- the samosa, and the same samosa packed for a journey
const Samosa: React.FC<{w: number}> = ({w}) => (
  <g transform={`scale(${w / 100})`} {...K}>
    <path d="M-50 -6Q-46 -18 -6 -84Q0 -92 7 -84Q44 -20 50 -6Q48 4 0 4Q-48 4 -50 -6Z" fill="#eda63e" />
    <path d="M-44 -10Q0 -20 45 -9M-40 -16l8 12M-20 -19l6 14M0 -20l3 15M20 -19l0 14M38 -15l-4 12" fill="none" strokeWidth={3.5} opacity={0.6} />
    <path d="M-10 -66Q-20 -46 -26 -36" stroke="#ffe0a0" strokeWidth={7} fill="none" />
  </g>
);
const Bundle: React.FC<{k: number}> = ({k}) => (
  <g transform={`scale(${k})`} {...K}>
    <path d="M-6 -24L72 -98" stroke={INK} strokeWidth={12} />
    <path d="M-6 -24L72 -98" stroke="#c9802f" strokeWidth={7} />
    <path d="M40 -78Q34 -28 74 -26Q114 -30 104 -80Q88 -98 72 -96Q52 -96 40 -78Z" fill="#4fb4ea" />
    <path d="M72 -96l-16 -16M72 -96l18 -14" strokeWidth={12} stroke="#4fb4ea" />
    {[[58, -62], [84, -68], [72, -44]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={5} fill="#fff" stroke="none" />)}
  </g>
);
/** the mouse with its samosa in its arms, or with its bundle on its shoulder */
const Mouse: React.FC<Moves & {has?: Track<string>; h?: number; shade?: number}> = ({has = '', h = H, shade = 0.9, ...p}) => {
  const M = 0.16 * 1.45 * h,
    got = Array.isArray(has) ? has.reduce((r, [a, x]) => (p.t >= a ? x : r), '') : has,
    since = Array.isArray(has) ? has.reduce((r, [a]) => (p.t >= a ? a : r), -9) : -9,
    k = Math.max(0.01, pr(p.t, since, since + 0.3, back));
  return (
    <Act {...p} w={M * 0.8} h={M} gait="run" shade={shade}>
      {got === 'bundle' && <g transform={`translate(${M * 0.1} ${-M * 0.26}) scale(${k})`}><Bundle k={M / 150} /></g>}
      <Animal t={p.t} id="mouse" x={0} y={0} h={h * 1.45} shade={0} />
      {got === 'samosa' && (
        <g transform={`translate(${M * 0.02} ${-M * 0.08}) scale(${k})`}>
          <Samosa w={M * 0.6} />
          <ellipse cx={M * 0.14} cy={-M * 0.25} rx={M * 0.075} ry={M * 0.05} fill="#f7b3b0" stroke={INK} strokeWidth={4} transform={`rotate(-20 ${M * 0.14} ${-M * 0.25})`} />
        </g>
      )}
    </Act>
  );
};

/** a cow or an elephant lying down: the painted animal without its legs, and folded feet in front */
const Lying: React.FC<Moves & {id: 'cow' | 'elephant'; children?: React.ReactNode}> = ({id, children, ...p}) => {
  const key = 'ly' + useId().replace(/\W/g, ''),
    cow = id === 'cow',
    h = cow ? COW : ELE,
    w = h * (cow ? 1021 / 816 : 1034 / 795),
    cut = h * (cow ? 0.27 : 0.2);
  const foot = (x: number, l: number) => (
    <g key={x} {...K} stroke={cow ? INK : '#3d3f63'}>
      <path d={`M${x - 4} -34Q${x + 4} -62 ${x + 34} -52Q${x + 60} -40 ${x + l} -34Q${x + l + 20} -30 ${x + l + 18} -12Q${x + l + 14} 3 ${x + l} 3H${x + 16}Q${x - 12} 0 ${x - 4} -34Z`} fill={cow ? '#fdf3e4' : '#a3aed0'} />
      {cow ? <path d={`M${x + l - 4} -33Q${x + l + 26} -30 ${x + l + 23} -6Q${x + l + 20} 4 ${x + l - 2} 3Q${x + l - 10} -14 ${x + l - 4} -33Z`} fill="#7c5340" /> : [0, 1, 2].map((i) => <path key={i} d={`M${x + l + 9 - i * 15} -1q-2 -13 -10 -1Z`} fill="#fdf0dc" strokeWidth={3} />)}
    </g>
  );
  return (
    <Act {...p} w={w} h={h - cut} gait="waddle">
      <clipPath id={key}><path d={`M${-w} ${-h * 1.3}H${w}V-22Q${w * 0.2} 2 ${-w * 0.36} -2Q${-w * 0.5} -6 ${-w} -60Z`} /></clipPath>
      <g clipPath={`url(#${key})`}><Animal t={p.t} id={id} x={0} y={cut} shade={0} /></g>
      <path d={`M${-w * (cow ? 0.4 : 0.32)} -7Q${-w * 0.05} 1 ${w * 0.27} -5`} fill="none" stroke={cow ? INK : '#3d3f63'} strokeWidth={4} strokeLinecap="round" />
      {foot(-w * 0.38, 86)}
      {foot(w * (cow ? 0.06 : 0.08), cow ? 104 : 96)}
      {children}
    </Act>
  );
};

/** the top of the left horn of the cow, standing (or lying) at x, y */
const horn = (x: number, y: number, lies = false): P => [x + (0.67 - 0.5) * COW * 1.25, y - COW * 0.95 + (lies ? COW * 0.27 : 0)];

/** a tree that is far too thin to hide behind */
const ThinTree: React.FC<T & {x: number; y: number; shake: number}> = ({t, x, y, shake}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3.3) * 0.8 + Math.sin(t * 40) * shake})`} {...K}>
    <path d="M-15 0Q-8 -240 -11 -500H11Q8 -240 17 0Z" fill="#a9713d" />
    <path d="M-2 -300Q-40 -350 -66 -366M3 -360Q40 -400 60 -410" fill="none" stroke="#a9713d" strokeWidth={13} />
    {[[-70, -400, 62], [66, -440, 66], [-22, -500, 84], [44, -540, 66], [-50, -560, 56]].map(([a, b, r], i) => <circle key={i} cx={a + sn(t, 2.7, i * 0.2) * 4} cy={b} r={r} fill="#7cc054" strokeWidth={10} />)}
    {[[-70, -400, 62], [66, -440, 66], [-22, -500, 84], [44, -540, 66], [-50, -560, 56]].map(([a, b, r], i) => <circle key={i} cx={a + sn(t, 2.7, i * 0.2) * 4} cy={b} r={r - 1} fill={['#74ba4f', '#7cc054', '#7cc054', '#8acb60', '#84c75b'][i]} stroke="none" />)}
    <path d="M-60 -540q20 -24 44 -22M30 -470q22 -18 40 -14M-76 -410q16 -16 32 -14" fill="none" stroke="#c6ec92" strokeWidth={8} />
  </g>
);

const Garden: React.FC<T & {shots: [number, number, number, number][]; knocks?: number[]; h?: number; near?: boolean; children: React.ReactNode}> = ({t, shots, knocks, h = H, near = true, children}) => (
  <Stage t={t} place="garden" h={h} floor={950} shots={shots} knocks={knocks} front={near ? <Near t={t} kind="flowers" side="left" /> : undefined}>{children}</Stage>
);
/** once up, and down again: what the left end of the mat does when it would like to say something */
const bump = (t: number, a: number, l = 1) => Math.sin(cl((t - a) / l) * Math.PI);
const Me: React.FC<T & {line: number; x: number; y: number; to: P; text?: string}> = ({t, line, x, y, to, text = 'मैं भी!'}) => <Say t={t} at={[wd(line, 'मैं') - 0.05, wd(line, 'भी') + 1]} x={x} y={y} to={to} text={text} size={56} />;

// ---- the veranda: a basket that talks
const BX = 1060,
  BY = 960 - 165;
const Basket: React.FC<T & {lid: number; out: number; children?: React.ReactNode}> = ({t, lid, out, children}) => {
  const w = 330,
    h = (w * 650) / 915;
  return (
    <g>
      <Thing t={t} id="stool" x={BX} w={210} c="#8fcfe8" still />
      <Act t={t} x={BX} y={BY} w={w} h={h} shade={0} shake={[wd(0, 'मैं'), wd(0, 'भी')]}>
        <Thing t={t} id="basket" x={0} y={0} w={w} shade={0} still />
      </Act>
      <clipPath id="bin"><path d={`M${BX - w} 0H${BX + w}V${BY - h * 0.3}H${BX - w}Z`} /></clipPath>
      <g clipPath="url(#bin)">{children}</g>
      <clipPath id="bfront"><path d={`M${BX - w} ${BY + 20}V${BY - h * 0.68}H${BX - w * 0.44}A${w * 0.44} ${h * 0.25} 0 0 0 ${BX + w * 0.44} ${BY - h * 0.68}H${BX + w}V${BY + 20}Z`} /></clipPath>
      <g clipPath="url(#bfront)">
        <Act t={t} x={BX} y={BY} w={w} h={h} shade={0} shake={[wd(0, 'मैं'), wd(0, 'भी')]}>
          <Thing t={t} id="basket" x={0} y={0} w={w} shade={0} still />
        </Act>
      </g>
      {out < 1 && (
        <g transform={`translate(${BX + out * 330} ${BY - h * 0.7 - lid * 46 - Math.sin(out * Math.PI * 0.8) * 190 + out * out * 190}) rotate(${sn(t, 0.33) * lid * 6 + out * 200})`} {...K} opacity={cl((1 - out) * 5)}>
          <ellipse rx={w * 0.5} ry={h * 0.29} fill="#d9973f" />
          <ellipse cy={-9} rx={w * 0.49} ry={h * 0.27} fill="#efbe63" />
          <ellipse cy={-11} rx={w * 0.34} ry={h * 0.18} fill="none" stroke="#c98832" />
          <ellipse cy={-12} rx={w * 0.19} ry={h * 0.1} fill="none" stroke="#c98832" />
          <circle cy={-26} r={17} fill="#ef6a5a" />
        </g>
      )}
    </g>
  );
};
const S0: React.FC<T> = ({t}) => {
  const me = wd(0, 'मैं'), too = wd(0, 'भी'), oh = wd(0, 'अरे'), since = wd(0, 'कब'), inside = wd(0, 'अंदर'), mouse = wd(0, 'चूहा'), sam = wd(0, 'समोसे'), hug = wd(0, 'लिपटा');
  return (
    <Stage t={t} place="veranda" shots={[[0, 850, 620, 1.2], [me, 940, 640, 1.3], [oh, 900, 620, 1.3], [inside - 0.2, 980, 640, 1.45], [mouse, 1060, 600, 1.75], [hug, 1065, 590, 2], [L(1), 1065, 600, 1.9]]}>
      <Act t={t} x={1370} y={950} w={90} h={300} hop={[me + 0.2, sam]} high={16}><Roll k={1.05} /></Act>
      <Basket t={t} lid={bump(t, me, 0.32) + bump(t, too, 0.4) + 0.5 * bump(t, since, 0.3)} out={pr(t, inside, inside + 0.8)}>
        {t > inside && <Mouse t={t} x={BX} y={mix(BY + 40, BY - 60, pr(t, mouse - 0.25, mouse + 0.15, back))} h={740} has="samosa" shade={0} hop={sam} high={22} />}
      </Basket>
      <Who t={t} name="tara" walk={[[0, 380], [1.5, 690]]} pose={[[0, 'stand'], [me, 'shock'], [since, 'think'], [inside - 0.3, 'reach'], [inside + 0.7, 'stand']]} mood={[[0, 'happy'], [me, 'shock'], [since, 'think'], [inside, 'wow'], [sam, 'laugh']]} look={[[0, 'right'], [me, [BX, 640]]]} hop={me + 0.1} high={50} />
      <Me t={t} line={0} x={1190} y={400} to={[BX + 20, 610]} />
      <Say t={t} at={[since, inside - 0.1]} x={500} y={440} to={[650, 510]} think text="?" size={90} />
    </Stage>
  );
};

const S1: React.FC<T> = ({t}) => {
  const ok = wd(1, 'तुम'), tara = wd(1, 'तारा'), mat = wd(1, 'चटाई'), lay = wd(1, 'बिछाई'), how = wd(1, 'कितनी'), big = wd(1, 'बड़ी'), swap = tara - 0.15;
  const leaves = <Change t={t} at={swap} kind="leaves" />;
  if (t < swap)
    return (
      <g>
        <Stage t={t} place="veranda" shots={[[L(1) - 1, 940, 620, 1.35], [swap + 0.4, 900, 600, 1.45]]}>
          <Act t={t} x={1370} y={950} w={90} h={300} hop={wd(1, 'चलो')} high={22}><Roll k={1.05} /></Act>
          <Basket t={t} lid={0} out={1}><Mouse t={t} x={BX} y={BY - 60} h={740} has="samosa" shade={0} hop={[ok + 0.2, ok + 0.8]} high={34} /></Basket>
          <Who t={t} name="tara" x={690} pose={[[0, 'stand'], [ok, 'point']]} mood={[[0, 'laugh'], [ok, 'happy']]} look={[BX, 640]} talk={[L(1), swap]} />
          <Say t={t} at={[ok - 0.1, swap - 0.05]} x={800} y={330} to={[692, 480]} text="तुम भी चलो!" size={54} />
        </Stage>
        {leaves}
      </g>
    );
  const open = pr(t, mat, lay + 0.55);
  return (
    <g>
      <Garden t={t} shots={[[swap, 560, 720, 1.5], [mat, 640, 740, 1.5], [lay + 0.5, 945, 700, 1.25], [how, 945, 720, 1.25], [big, 945, 800, 1.65], [LE(1) + 0.4, 945, 700, 1.2]]}>
        <Mat t={t} open={open} wig={0.3 + bump(t, how, 1.4)} lift={bump(t, big + 0.2, 1.2) * 0.8} />
        <Who t={t} name="tara" x={370} y={930} pose={[[0, 'stand'], [mat - 0.15, 'reach'], [lay + 0.5, 'cheer'], [big, 'stand']]} mood={[[0, 'happy'], [lay + 0.5, 'laugh'], [big, 'proud']]} look={[900, 900]} hold={t < mat - 0.1 ? <g transform="rotate(64) translate(0 110)"><Roll k={0.72} /></g> : undefined} />
        <Mouse t={t} walk={[[swap, 330, 1000], [mat, 410, 1010], [lay + 0.3, 420, 1010], [how + 0.3, 945, 920]]} has="samosa" hop={[big, big + 0.5]} high={40} />
      </Garden>
      {leaves}
    </g>
  );
};

const S2: React.FC<T> = ({t}) => {
  const came = wd(2, 'आया'), so = wd(2, 'वह'), glad = wd(2, 'ख़ुश'), two = wd(2, 'दो'), sat = wd(2, 'बैठा');
  return (
    <Garden t={t} shots={[[L(2) - 1, 860, 720, 1.25], [came, 760, 740, 1.35], [so, 820, 760, 1.5], [glad, 800, 780, 1.65], [L(3), 840, 760, 1.5]]} knocks={[so + 0.5, sat + 0.35]}>
      <Mat t={t} lift={bump(t, wd(2, 'भी') + 0.1, 0.9)} wig={0.4} />
      <Who t={t} name="tara" x={1150} y={935} pose="sit" mood={[[0, 'happy'], [came, 'wow'], [so, 'laugh'], [two, 'wow'], [sat, 'laugh']]} look={[[0, 'left'], [L(3) - 0.4, 'me']]} />
      <Mouse t={t} x={945} y={925} has="samosa" hop={[so + 0.5, sat + 0.35]} high={110} />
      <Animal t={t} id={[[0, 'dog_sit'], [glad, 'dog_sit'], [two - 0.1, 'dog_tilt'], [sat - 0.1, 'dog_sit']]} walk={[[L(2) - 0.5, -40, 990], [came + 0.45, 690, 940]]} flip={[[0, false], [two - 0.1, true], [two + 0.35, false]]} hop={[so, glad + 0.1, sat - 0.15]} high={70} />
      <Me t={t} line={2} x={560} y={570} to={[700, 790]} />
    </Garden>
  );
};

const CX = 690,
  CY = 926; // where the cow lies
const S3: React.FC<T> = ({t}) => {
  const came = wd(3, 'आई'), small = wd(3, 'छोटी'), m = wd(3, 'चूहा'), on = wd(3, 'सींग'), [hx, hy] = horn(CX, CY, true);
  const lies = t > small - 0.05;
  const up = pr(t, on - 0.2, on + 0.4);
  return (
    <Garden t={t} shots={[[L(3) - 1, 800, 720, 1.25], [came, 760, 700, 1.3], [small, 860, 720, 1.3], [m, 900, 760, 1.55], [on + 0.4, 800, 640, 1.6], [LE(3) + 0.4, 800, 620, 1.75]]} knocks={[small + 0.1]}>
      <Mat t={t} lift={bump(t, wd(3, 'भी') + 0.1, 0.9)} wig={0.4} />
      {lies ? <Lying t={t} id="cow" x={CX} y={CY} /> : <Animal t={t} id="cow" walk={[[L(3) - 0.5, -260, 920], [came + 0.3, CX, CY]]} />}
      <Who t={t} name="tara" walk={[[came - 0.65, 1150, 935], [came - 0.05, 1310, 935]]} {...(t < came - 0.65 || t > came - 0.05 ? {walk: undefined, x: t < came - 0.3 ? 1150 : 1310, y: 935} : {})} pose="sit" mood={[[0, 'happy'], [came, 'wow'], [small, 'worry'], [on, 'laugh']]} look={[[0, 'left'], [on, [hx, hy]]]} />
      <Animal t={t} id="dog_sit" walk={[[came - 0.7, 690, 950], [came, 1080, 955]]} hop={small + 0.1} high={36} />
      {t < on - 0.2 ? <Mouse t={t} walk={[[came - 0.5, 945, 925], [came - 0.1, 1190, 960], [m, 1190, 962], [on - 0.2, 890, 975]]} has="samosa" shake={small + 0.3} /> : <Mouse t={t} x={mix(890, hx, up)} y={mix(975, hy, up) - Math.sin(up * Math.PI) * 130} flip={up < 1} has="samosa" shade={0} hop={wd(3, 'बैठा') + 0.3} high={16} />}
      <Me t={t} line={3} x={1100} y={430} to={[925, 590]} />
    </Garden>
  );
};

const TX = 1450; // the thin tree
/** everybody as they sit before the elephant comes */
const Sitting: React.FC<T & {eyes: P; tara?: React.ReactNode}> = ({t, eyes, tara}) => {
  const [hx, hy] = horn(CX, CY, true);
  return (
    <g>
      <Lying t={t} id="cow" x={CX} y={CY} />
      <Mouse t={t} x={hx} y={hy} has="samosa" shade={0} />
      {tara ?? <Who t={t} name="tara" x={1310} y={935} pose="sit" mood={[[0, 'happy'], [wd(4, 'पीछे'), 'think'], [wd(4, 'यानी'), 'laugh']]} look={eyes} />}
      <Animal t={t} id="dog_sit" x={1080} y={955} />
    </g>
  );
};
const S4: React.FC<T> = ({t}) => {
  const hid = wd(4, 'छिपा'), i = wd(4, 'यानी'), shy = wd(4, 'शरमाकर'), me = wd(4, 'मैं');
  return (
    <Garden t={t} shots={[[L(4) - 1, 1480, 560, 1.5], [wd(4, 'पेड़'), TX + 30, 470, 2], [hid, TX + 30, 640, 2], [i, TX + 20, 640, 1.9], [i + 0.6, 1340, 640, 1.35], [shy, 1380, 660, 1.5], [LE(4) + 0.3, 1330, 660, 1.4]]}>
      <Mat t={t} lift={bump(t, me + 0.2, 1)} wig={0.4} />
      <Sitting t={t} eyes={[TX, 700]} />
      <Animal t={t} id={[[0, 'elephant'], [shy, 'elephant_sad']]} x={TX + 60 + 34 * pr(t, shy, shy + 0.5)} y={905} flip hop={[hid + 0.05, wd(4, 'छिपा', 2)]} high={14} />
      <ThinTree t={t} x={TX} y={925} shake={0.8 * (bump(t, hid, 0.7) + bump(t, wd(4, 'छिपा', 2), 0.7))} />
      <Me t={t} line={4} x={1290} y={360} to={[1430, 600]} text="मैं भी?" />
    </Garden>
  );
};

const S5: React.FC<T> = ({t}) => {
  const yes = wd(5, 'हाँ'), sits = wd(5, 'बैठेगा'), all = wd(5, 'सब'), up = wd(5, 'उठ'), m = wd(5, 'चूहे'), tie = wd(5, 'बाँध'), [hx, hy] = horn(CX, CY, true);
  const fall = pr(t, up, up + 0.5);
  return (
    <Garden t={t} shots={[[L(5) - 1, 1330, 660, 1.4], [yes, 1330, 640, 1.45], [all - 0.1, 1240, 650, 1.35], [all - 0.1, 880, 690, 1.3], [m - 0.1, 880, 720, 1.4], [m + 0.1, 905, 880, 1.9], [LE(5) + 0.4, 905, 890, 2]]} knocks={[up + 0.1]}>
      <Mat t={t} wig={0.3} />
      <Animal t={t} id="elephant_sad" x={TX + 94} y={905} flip />
      <ThinTree t={t} x={TX} y={925} shake={0} />
      {t < all ? <Lying t={t} id="cow" x={CX} y={CY} /> : <Animal t={t} id="cow" x={CX} y={CY} hop={all + 0.02} high={40} />}
      <Who t={t} name="tara" x={1230} y={915} pose={[[0, 'stand'], [yes - 0.1, 'point']]} mood={[[0, 'happy'], [all + 0.2, 'wow']]} look={[[0, [TX, 640]], [all + 0.2, 'left']]} talk={[[L(5), L(5) + 0.6], [yes, sits + 0.45]]} />
      <Animal t={t} id={[[0, 'dog_sit'], [up, 'dog_tilt']]} x={1080} y={955} hop={up} high={50} flip={[[0, false], [up, true]]} />
      {t < up ? <Mouse t={t} x={hx} y={hy} has="samosa" shade={0} /> : <Mouse t={t} x={mix(hx, 890, fall)} y={mix(hy, 966, fall) - Math.sin(fall * Math.PI) * 90} has={[[0, 'samosa'], [tie, 'bundle']]} hop={[tie, LE(5) + 0.1]} high={30} />}
      <Say t={t} at={[wd(5, 'हाथी') - 0.1, all - 0.1]} x={1080} y={370} to={[1230, 600]} text="हाथी बैठेगा।" size={56} />
    </Garden>
  );
};

/** the sentence with the hole: stays in one place from line 6 into line 7 */
const Sentence: React.FC<T> = ({t}) => {
  const gap = wd(6, 'तारा'), in2 = wd(7, 'भी'), ask = wd(6, 'शब्द', 2);
  const q = Math.abs(sn(t, 0.9));
  return (
    <g>
      <Word t={t} text="हाथी भी बैठेगा।" x={960} y={236} size={132} tile="card" show={gap - 0.1} gap arrive={[[in2 + 0.12, 'भी']]} start={[960, 900]} hot={[[0, -1], [in2 + 0.1, 'भी']]} jump={[[wd(7, 'भी', 2), 'भी'], [wd(7, 'भी', 3), 'भी']]} />
      {t > ask + 0.2 && t < in2 - 0.5 && <text x={914} y={152 - q * 12} fontSize={92} fontWeight={800} textAnchor="middle" fill="#ef4f5f" stroke="#fff" strokeWidth={12} paintOrder="stroke" fontFamily="sans-serif">?</text>}
    </g>
  );
};
const DOG: P = [290, 985],
  MOU: P = [430, 1035],
  COWS: P = [520, 840];
const S6: React.FC<T> = ({t}) => {
  const only = wd(6, 'सिर्फ़'), sits = wd(6, 'बैठेगा'), forgot = wd(6, 'भूल'), you = wd(6, 'तुम'), word = wd(6, 'शब्द', 2);
  return (
    <g>
      <Garden t={t} near={false} shots={[[L(6) - 1, 900, 680, 1.2], [only, 960, 680, 1.25], [sits + 0.5, 930, 590, 1.15], [you, 930, 570, 1.12], [L(7), 920, 590, 1.16]]} knocks={[sits + 0.15]}>
        <Animal t={t} id="cow" x={COWS[0]} y={COWS[1]} flip={[[0, true], [you, false]]} />
        <Mat t={t} wig={0.3} lift={bump(t, word + 0.9, 1)} />
        {t < sits ? <Animal t={t} id="elephant" walk={[[L(6) - 0.4, 1480, 905], [sits - 0.05, 985, 935]]} /> : <Animal t={t} id="elephant_sad" x={985} y={940} shake={undefined} />}
        <Animal t={t} id={[[0, 'dog_tilt'], [sits + 0.3, 'dog_sad'], [you, 'dog_tilt']]} x={DOG[0]} y={DOG[1]} flip={[[0, true], [sits + 0.2, false]]} />
        <Mouse t={t} walk={[[L(6) - 0.5, 800, 1000], [only, MOU[0], MOU[1]]]} has="bundle" flip={[[0, true], [you, false]]} hop={word + 0.6} high={20} />
        <Who t={t} name="tara" x={1430} y={940} pose={[[0, 'stand'], [forgot - 0.3, 'think'], [you, 'stand']]} mood={[[0, 'happy'], [sits, 'wow'], [forgot, 'think'], [word, 'worry']]} look={[[0, 'left'], [forgot, 'up'], [you, 'me']]} talk={[you, word + 0.3]} />
      </Garden>
      <Sentence t={t} />
    </g>
  );
};
const S7: React.FC<T> = ({t}) => {
  const too = wd(7, 'भी'), says = wd(7, 'हाथी'), means = wd(7, 'हाथी', 2), rest = wd(7, 'बाक़ी'), all = wd(7, 'सब'), end = wd(7, 'भी', 3);
  return (
    <g>
      <Garden t={t} near={false} shots={[[L(7) - 1, 920, 590, 1.16], [too, 940, 570, 1.12], [says, 1010, 590, 1.18], [means, 940, 590, 1.16], [rest, 860, 590, 1.18], [L(8), 850, 600, 1.22]]} knocks={[too + 0.15]}>
        <Animal t={t} id="cow" x={COWS[0]} y={COWS[1]} hop={[all, all + 0.55]} high={60} />
        <Mat t={t} wig={1} lift={bump(t, end, 0.9)} />
        <Animal t={t} id={[[0, 'elephant_sad'], [means, 'elephant']]} x={985} y={940} hop={means} high={40} />
        <Animal t={t} id={[[0, 'dog_tilt'], [rest, 'dog_sit']]} x={DOG[0]} y={DOG[1]} hop={[too + 0.2, rest, rest + 0.55]} high={70} />
        <Mouse t={t} x={MOU[0]} y={MOU[1]} has="bundle" hop={[too + 0.3, rest + 0.2, rest + 0.75]} high={80} />
        <Who t={t} name="tara" x={1430} y={940} pose={[[0, 'reach'], [says - 0.2, 'point'], [rest, 'cheer']]} mood={[[0, 'wow'], [says, 'happy'], [rest, 'laugh']]} flip={[[0, true]]} talk={[[L(7), too + 0.3], [says, means - 0.2]]} look={[[0, 'left']]} />
        <Petals t={t} a={too + 0.15} x={900} y={420} n={34} />
      </Garden>
      <Sentence t={t} />
    </g>
  );
};

const S8: React.FC<T> = ({t}) => {
  const again = wd(8, 'वापस'), sit = wd(8, 'बैठ'), done = wd(8, 'गए'), where = wd(8, 'चटाई'), no = wd(8, 'नहीं'), low = wd(8, 'नीचे'), sigh = wd(8, 'साँस'), [hx, hy] = horn(660, 962, true);
  const up = ease([[0, 0], [low + 0.5, 0.35], [sigh, 1], [sigh + 0.75, 0]], t, 0.6) * 30;
  const blow = cl((t - sigh - 0.25) / 1.1);
  return (
    <Garden t={t} near={false} shots={[[L(8) - 1, 930, 660, 1.2], [done, 930, 680, 1.25], [where, 930, 780, 1.45], [no + 0.3, 1060, 800, 1.5], [low, 860, 860, 1.7], [sigh, 850, 880, 1.9], [LE(8) + 0.4, 880, 720, 1.35]]} knocks={[again + 0.3, sit + 0.3, done + 0.3]}>
      <Mat t={t} w={mix(900, 640, pr(t, L(8) - 0.3, sit))} d={mix(110, 44, pr(t, L(8) - 0.3, sit))} yf={958 - up * 0.3} wig={0.3 + up / 14} />
      <g transform={`translate(752 ${966 - up * 0.3}) rotate(${4 + sn(t, 0.4) * up * 0.35})`}>
        {[...Array(7)].map((_, i) => <path key={i} d={`M${-51 + i * 17} 34q${sn(t, 0.3, i * 0.2) * up * 0.3} 10 ${sn(t, 0.3, i * 0.2) * up * 0.5} 24`} stroke={i % 2 ? '#ffe3a0' : '#f6c766'} strokeWidth={6} fill="none" strokeLinecap="round" />)}
        <path d="M-46 -14H46L53 16H-53Z" fill="#fff1cf" {...K} />
        <path d="M-53 15H53L57 34H-57Z" fill="#ef6a5a" {...K} />
        <path d="M-26 2l9 -6l9 6l-9 6ZM8 2l9 -6l9 6l-9 6Z" fill="#3f9fb0" />
      </g>
      <g transform={`translate(0 ${-up})`}>
        <Lying t={t} id="elephant" x={1150} y={966} hop={t < done ? again : []} high={50} />
        <Lying t={t} id="cow" x={660} y={962} hop={again - 0.1} high={110} />
        <Mouse t={t} x={hx} y={hy} has="samosa" shade={0} drop={done} />
        <Who t={t} name="tara" x={925} y={986} pose="sit" mood={[[0, 'laugh'], [where, 'think'], [no, 'worry'], [low, 'wow'], [sigh, 'shock']]} look={[[0, 'me'], [where, 'left'], [no - 0.2, 'right'], [low, 'down']]} hop={sit - 0.1} high={70} />
        <Animal t={t} id={[[0, 'dog_sit'], [low, 'dog_tilt']]} x={1270} y={998} hop={done - 0.1} high={80} flip={[[0, false], [low, true]]} />
      </g>
      {blow > 0 && blow < 1 && [0, 1, 2].map((i) => <path key={i} d={`M${690 - blow * (90 + i * 26)} ${1022 - i * 20 - blow * 20}q-34 -16 -48 4q-4 18 14 16`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(blow * Math.PI)} />)}
    </Garden>
  );
};

// ---- the walk: five friends, and one that nobody called
const S9: React.FC<T> = ({t}) => {
  const V = 150,
    h = 430,
    call = (['तारा', 'चूहा', 'पिल्ला', 'गाय', 'हाथी'] as const).map((w) => wd(9, w)),
    X = (off: number, q = t) => 1300 + off + V * (q - call[0]),
    off = [0, -165, -330, -625, -1050],
    go = (i: number): [number, number, number][] => [[L(9) - 1, X(off[i], L(9) - 1), 1000], [L(10) + 1, X(off[i], L(10) + 1), 1000]],
    tops = [0.7, 0.25, 0.36, 0.86, 0.82].map((k) => 1000 - k * h - 16);
  const cam = call.map((c, i): [number, number, number, number] => [c + 0.15, X(off[i], c) + (i > 2 ? 40 : 10), [780, 860, 850, 780, 770][i], [1.6, 1.9, 1.8, 1.55, 1.5][i]]);
  return (
    <Garden t={t} h={h} near={false} shots={[[L(9) - 1, 800, 760, 1.35], [call[0] - 0.5, 900, 760, 1.35], ...cam, [call[4] + 0.7, 820, 780, 1.5], [L(10) - 0.1, 480, 800, 1.7]]}>
      <Mat t={t} x={440} w={640} d={92} yf={930} crumple={1} wig={0.4} lift={bump(t, call[4] + 0.75, 1.1) * 0.9} />
      <Animal t={t} id="elephant" walk={go(4)} hop={call[4]} high={44} />
      <Animal t={t} id="cow" walk={go(3)} hop={call[3]} high={50} />
      <Animal t={t} id="dog_sit" walk={go(2)} hop={call[2]} high={60} />
      <Mouse t={t} walk={go(1)} h={h} hop={call[1]} high={60} />
      <Who t={t} name="tara" walk={go(0)} mood="happy" hop={call[0]} high={40} hold="basket" holdW={120} />
      {call.map((c, i) => <Word key={i} t={t} text="भी" tile="card" size={62} x={X(off[i]) + (i === 2 ? 55 : 0)} y={tops[i]} show={[wd(9, 'भी', i + 1) - 0.12, wd(9, 'भी', i + 1) + 0.72]} hot={0} />)}
    </Garden>
  );
};

const S10: React.FC<T> = ({t}) => {
  const h = 380,
    back1 = wd(10, 'पीछे'), voice = wd(10, 'आवाज़'), bask = wd(10, 'टोकरी'), empty = wd(10, 'ख़ाली'), mat = wd(10, 'चटाई'), me = wd(10, 'मैं'), end = LE(10) + 0.35,
    run = end + 0.25, jump = run + 1.1, on = jump + 0.6;
  const EX = 630, EY = 680, back0: P = [EX - 0.24 * h * 0.78 * 1.3, EY - 0.6 * 0.78 * h];
  const walk = pr(t, run, jump), fly = pr(t, jump, on), tip = pr(t, empty - 0.1, empty + 0.35, back);
  const mx = mix(mix(330, 395, walk), back0[0], fly), my = mix(692, back0[1] + 14, fly) - Math.sin(fly * Math.PI) * 120;
  const rug = <MatUp t={t} h={205} go={t > run && t < jump ? (t - run) * 5 : 0} wave={t > me - 0.3 && t < run ? 1 : t > on + 1 ? 1 : 0} mood={[[0, 'worry'], [me, 'happy'], [run, 'wow'], [on, 'proud'], [on + 1, 'laugh']]} eyes={pr(t, mat + 0.35, mat + 0.65, back)} talk={[me, LE(10) + 0.1]} />;
  const turn: [number, boolean][] = [[0, false], [voice, true]];
  return (
    <Stage t={t} place="pond" h={h} floor={680} shots={[[L(10) - 1, 900, 530, 1.4], [voice, 880, 530, 1.45], [bask - 0.1, 960, 540, 1.5], [bask + 0.35, 1080, 560, 2], [mat - 0.15, 1080, 560, 2], [mat + 0.35, 560, 550, 1.9], [end, 560, 540, 1.9], [on, 680, 480, 1.5], [on + 1.3, 840, 470, 1.36], [LE(10) + 5, 840, 460, 1.5]]} knocks={[on]}>
      {t < on && <g><ellipse cx={mx} cy={mix(692, 692, fly)} rx={70 * (1 - fly)} ry={9} fill="#24411f" opacity={0.22} /></g>}
      <Animal t={t} id="cow" x={890} y={648} flip={turn} hop={[voice + 0.05, on + 0.2]} high={24} />
      {t < on ? <Animal t={t} id="elephant" walk={[[L(10) - 0.6, EX - 90, EY], [back1 + 0.2, EX, EY]]} flip={[[0, false], [voice, true], [run, false]]} hop={voice + 0.1} high={20} /> : (
        <Act t={t} x={EX} y={EY} w={380} h={290} hop={on + 0.05} high={18} dance={[on + 0.9, LE(10) + 9]}>
          <Animal t={t} id="elephant" x={0} y={0} shade={0} />
          <g transform={`translate(${back0[0] - EX} ${back0[1] - EY + 14})`}>{rug}</g>
        </Act>
      )}
      {t < on && t > mat - 0.6 && <g transform={`translate(${mx} ${my}) rotate(${fly * 360} 0 -100)`}>{rug}</g>}
      <Who t={t} name="tara" walk={[[L(10) - 0.6, 1290, 684], [back1 + 0.1, 1340, 684]]} pose={[[0, 'stand'], [mat, 'shock'], [on, 'cheer']]} flip={turn} mood={[[0, 'happy'], [voice, 'wow'], [bask, 'think'], [mat + 0.3, 'shock'], [on, 'laugh']]} look={[[0, 'right'], [voice, 'right'], [bask, [1120, 640]], [mat, 'right']]} />
      <Animal t={t} id={[[0, 'dog_sit'], [voice, 'dog_tilt'], [on, 'dog_sit']]} x={1020} y={650} flip={turn} hop={[voice + 0.1, on + 0.2, on + 0.9]} high={26} />
      <g transform={`translate(1112 ${652 - Math.sin(tip * Math.PI) * 30}) rotate(${-180 * tip} 0 -38)`}><Thing t={t} id="basket" x={0} y={0} w={108} shade={0} still /></g>
      {t < empty - 0.1 && t > bask - 0.2 ? <clipPath id="inb"><path d="M1000 400H1230V596H1000Z" /></clipPath> : null}
      <g clipPath={t < empty - 0.1 && t > bask + 0.1 ? 'url(#inb)' : undefined}>
        <Mouse t={t} h={h} x={t > bask + 0.1 && t < empty - 0.1 ? 1112 : 1180} y={t > bask + 0.1 && t < empty - 0.1 ? 628 : 652} flip={turn} hop={[bask - 0.2, empty + 0.05, on + 0.3, on + 1]} high={50} shade={0} />
      </g>
      <Say t={t} at={[me - 0.05, LE(10) + 0.9]} x={600} y={360} to={[400, 520]} text="मैं भी!" size={52} />
      <Petals t={t} a={on} x={back0[0]} y={420} n={30} />
    </Stage>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, k: 'cut'},
  {C: S4, k: 'cut'},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#ffc23d', 900, 700]},
  {C: S7, k: 'cut'},
  {C: S8, k: 'zoom', from: ['#4fb4ea', 930, 700]},
  {C: S9, from: ['#ff7d6b', 800, 640]},
  {C: S10, from: ['#68c466', 900, 620]},
];
