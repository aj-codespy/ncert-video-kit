// Dada's glasses are on his own head from the first picture on. Nobody says so before line 9; sharp eyes may.
import React from 'react';
import {L, LE, Pic, Spark, back, blink, cl, eio, hOf, kf, mix, pr, sn, wd, type Scene} from '@kit';
import {Act, Animal, CAST, Puffs, Say, Stage, Thing, Who, Word, high, now, tall, type Moves, type Track} from '@class1';

const H = 600, // a grown-up
  G = 960, // the floor of the living room
  INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
  MOUSE = 0.16 * H,
  HEN = 0.28 * H,
  GOAT = 0.5 * H,
  BIG = 1.5, // the elephant, next to the others
  ELE = 0.78 * H * BIG;
type Shots = [number, number, number, number][];

// ---- the glasses, and everybody who wears them
const Specs: React.FC<{s?: number; eyes?: number; t?: number}> = ({s = 1, eyes = 0, t = 0}) => (
  <g transform={`scale(${s})`} strokeLinecap="round">
    <path d="M-31 -2L-38 -7M31 -2L38 -7" stroke="#1f4fb8" strokeWidth={4.5} />
    {[-17, 17].map((x) => (
      <g key={x}>
        <circle cx={x} r={13.5} fill={eyes ? '#f7e27a' : '#d9f1ff'} fillOpacity={eyes ? 1 : 0.8} />
        {eyes > 0 && (blink(t, 0.4) > 0.5 ? (
          <g><circle cx={x} r={13} fill="#ef8b35" /><path d={`M${x - 9} 1Q${x} 7 ${x + 9} 1`} stroke={INK} strokeWidth={2.4} fill="none" /></g>
        ) : (
          <g><ellipse cx={x + sn(t, 5.3) * 1.6} cy={0.5} rx={6.8} ry={9} fill="#2a1710" /><circle cx={x + 3 + sn(t, 5.3) * 1.6} cy={-4} r={2.8} fill="#fff" /></g>
        ))}
        <circle cx={x} r={13.5} fill="none" stroke="#1f4fb8" strokeWidth={4.5} />
        <path d={`M${x - 8} -3Q${x - 6} -8 ${x - 1} -9`} stroke="#fff" strokeWidth={2.6} fill="none" opacity={0.9} />
      </g>
    ))}
    <path d="M-4 -2Q0 -6 4 -2" stroke="#1f4fb8" strokeWidth={4.5} fill="none" />
  </g>
);
const onHead = <g transform="translate(0 7) rotate(-3)"><Specs /></g>;
const Dada: React.FC<Omit<React.ComponentProps<typeof Who>, 'name'>> = (p) => <Who name="dada" hat={onHead} {...p} />;
/** the cat: our own, because it yawns and, later, wears glasses */
const Cat: React.FC<Moves & {id?: Track<string>; yawn?: number; specs?: number; shade?: number}> = ({id = 'cat_sit', yawn = 0, specs = 0, ...p}) => {
  const walks = now(id, p.t) === 'cat_walk',
    pic = walks ? 'cat_walk' : 'cat_sit',
    h = (walks ? 0.29 : 0.3) * H,
    w = h / hOf(pic, 1),
    k = w / (walks ? 963 : 728);
  return (
    <Act {...p} w={w * 0.8} h={h} gait={walks ? 'waddle' : 'run'}>
      <Pic id={pic} x={-w / 2} y={-h * 0.985} w={w} />
      <g transform={`translate(${-w / 2} ${-h * 0.985}) scale(${k})`}>
        {yawn > 0.02 && (
          <g strokeLinecap="round">
            {[[405, 190], [545, 185]].map(([x, y]) => (
              <g key={x}><ellipse cx={x} cy={y} rx={44} ry={40} fill="#f0913c" /><path d={`M${x - 34} ${y + 4}Q${x} ${y + 30} ${x + 34} ${y + 4}`} stroke="#5a1d12" strokeWidth={10} fill="none" /></g>
            ))}
            <ellipse cx={490} cy={246 + 52 * yawn} rx={30 + 26 * yawn} ry={Math.max(3, 62 * yawn)} fill="#7a1f2a" stroke="#5a1d12" strokeWidth={8} />
            <ellipse cx={490} cy={246 + 84 * yawn} rx={34 * yawn} ry={26 * yawn} fill="#f48a86" />
            <path d={`M${466} ${246 + 4 * yawn}l9 ${24 * yawn}l9 ${-24 * yawn}ZM${498} ${246 + 4 * yawn}l9 ${24 * yawn}l9 ${-24 * yawn}Z`} fill="#fff" />
          </g>
        )}
        {specs > 0 && <g transform={walks ? 'translate(758 282)' : 'translate(475 190) rotate(-2)'}><Specs s={(walks ? 3.6 : 4.1) * specs} eyes={1} t={p.t} /></g>}
      </g>
    </Act>
  );
};

// ---- props
const Can = (
  <g transform="rotate(24) translate(0 6)" {...K}>
    <path d="M34 -4L84 -34" strokeWidth={17} /><path d="M34 -4L84 -34" stroke="#ff8a5c" strokeWidth={9} />
    <ellipse cx={87} cy={-36} rx={8} ry={17} transform="rotate(-30 87 -36)" fill="#ffc23d" />
    <path d="M-30 -14H36L42 42H-36Z" fill="#ff8a5c" />
    <path d="M-26 -12Q2 -58 32 -12" fill="none" strokeWidth={9} stroke="#c95a33" />
  </g>
);
const Comb = ({t}: {t: number}) => (
  <g transform={`translate(${sn(t, 0.5) * 16} 24) rotate(${80 + sn(t, 0.5) * 8})`} {...K} strokeWidth={4}>
    <path d="M-14 -12H116V6H-14Z" fill="#ff7fa6" />
    {[...Array(11)].map((_, i) => <path key={i} d={`M${6 + i * 10} 6V26`} />)}
  </g>
);
const Sock = (
  <g transform="translate(-6 0)" {...K}>
    <path d="M-28 -58H22V4Q52 18 54 40Q50 58 24 56L-14 46Q-30 40 -28 20Z" fill="#ef5f5f" />
    <path d="M-28 -40H22M-28 -14H22M-27 12H24" stroke="#fff" strokeWidth={9} strokeLinecap="butt" />
    <path d="M-34 -62H28V-44H-34Z" fill="#ffd34d" />
  </g>
);
const Bricks = (
  <g {...K} strokeWidth={4}>
    {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={r + '-' + c} x={-90 + c * 60 - (r % 2) * 14} y={-62 + r * 31} width={58} height={29} rx={4} fill={['#e0785a', '#d5674a', '#ec8b6b'][(r + c) % 3]} />))}
  </g>
);
/** Kabir with hair that needs a cut: what Dada sees when he looks at a goat */
const Shaggy = ({t}: {t: number}) => (
  <svg x={-85} y={-88} width={170} height={170} viewBox={`-88 ${-tall('kabir', H) - 46} 176 176`} overflow="hidden">
    <Who t={t} name="kabir" x={0} y={0} h={H} shade={0} mood="happy" look="me" hat={<path d="M-66 62Q-84 10 -58 -14L-62 -34L-38 -24L-30 -46L-10 -28L4 -50L18 -28L40 -44L42 -22L66 -28L58 -6Q82 14 64 62L54 30L44 40L34 18L18 32L4 14L-14 32L-26 16L-40 40L-52 28Z" fill="#33211c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />} />
  </svg>
);
const LID = <g {...K}><path d="M-46 0Q-40 -32 0 -34Q40 -32 46 0Z" fill="#62c3cf" /><circle cy={-42} r={10} fill="#ffc23d" /></g>;
/** a cold, empty teapot. open = 0 to 1: we look inside */
const Teapot: React.FC<{t: number; open: number; lid: boolean; full: boolean}> = ({t, open, lid, full}) => (
  <g {...K}>
    <path d="M-76 -92Q-140 -98 -132 -48Q-124 -14 -66 -26" fill="none" strokeWidth={22} /><path d="M-76 -92Q-140 -98 -132 -48Q-124 -14 -66 -26" fill="none" stroke="#62c3cf" strokeWidth={12} />
    <path d="M66 -40Q108 -50 112 -112L142 -116Q140 -30 66 -8Z" fill="#62c3cf" />
    <path d="M-88 -62C-88 -106 -52 -124 0 -124C52 -124 88 -106 88 -62C88 -18 54 0 0 0C-54 0 -88 -18 -88 -62Z" fill="#4db4c2" />
    <ellipse cy={-122} rx={46} ry={9} fill="#2b6f7c" />
    {[-52, 52].map((x) => <g key={x} stroke="none" opacity={1 - open}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x + Math.cos((a * Math.PI) / 180) * 11} cy={-58 + Math.sin((a * Math.PI) / 180) * 11} r={8} fill="#fff" />)}<circle cx={x} cy={-58} r={6} fill="#ffc23d" /></g>)}
    {open > 0 && (
      <g opacity={open}>
        <ellipse cy={-60} rx={74} ry={50} fill="#2f6f86" stroke="#fff" strokeWidth={4} strokeDasharray="10 9" />
        {full && (
          <g strokeWidth={3.5} transform={`translate(0 -14) scale(1 ${1 + sn(t, 2.2) * 0.03})`}>
            <path d="M-40 -6Q-66 -10 -58 -34Q-52 -46 -40 -40" fill="none" stroke="#f09aa6" strokeWidth={6} />
            <path d="M-46 0Q-52 -52 0 -56Q46 -56 50 -22Q52 0 34 0Z" fill="#9a9aa3" />
            <circle cx={12} cy={-54} r={17} fill="#9a9aa3" /><circle cx={12} cy={-53} r={10} fill="#f7b3b8" stroke="none" />
            <path d="M20 -24q9 8 17 0" fill="none" /><circle cx={52} cy={-17} r={5.5} fill="#f27d86" />
            <path d="M42 -12l20 5M42 -9l17 10" strokeWidth={2} />
            <path d="M8 -2q10 -12 22 -2" fill="#c9c9d2" />
          </g>
        )}
      </g>
    )}
    {lid && <g transform="translate(0 -122)">{LID}</g>}
  </g>
);
/** the word for a place, on a card */
const Tag: React.FC<{t: number; text: string; x: number; y: number; at: [number, number]; size?: number; hop?: number[]}> = ({t, text, at, hop, size = 84, ...p}) => <Word t={t} text={text} tile="card" size={size} show={at} hop={hop} high={14} {...p} />;
/** how tall is it? a line that grows next to an animal */
const Bar: React.FC<{t: number; x: number; y: number; h: number; at: [number, number]; c: string}> = ({t, x, y, h, at, c}) => {
  if (t < at[0] || t > at[1]) return null;
  const q = h * pr(t, at[0], at[0] + 0.45, back) * cl((at[1] - t) / 0.15);
  return <g fill="none" strokeLinecap="round">{[['#fff', 17], [c, 9]].map(([s, w]) => <path key={s} d={`M${x - 15} ${y}H${x + 15}M${x} ${y}V${y - q}M${x - 15} ${y - q}H${x + 15}`} stroke={s as string} strokeWidth={w as number} />)}</g>;
};
/** jumps from place to place: [take-off, x, y] */
const leap = (t: number, stops: [number, number, number][], up = 120, d = 0.45) => {
  let [, x, y] = stops[0];
  stops.slice(1).forEach(([a, x1, y1], i) => {
    if (t < a) return;
    const q = cl((t - a) / d), [, x0, y0] = stops[i];
    x = mix(x0, x1, q);
    y = mix(y0, y1, q) - 4 * q * (1 - q) * up;
  });
  return {x, y};
};
/** where the hand of a person is */
const handOf = (name: 'tara' | 'dada', pose: string, x: number, y: number, flip = false): [number, number] => {
  const p = (CAST as any)[name], f = p.poses[pose], k = (p.tall * H) / p.px;
  return [x + (flip ? -1 : 1) * (f.hand[0] - f.foot[0]) * k, y - (f.foot[1] - f.hand[1]) * k];
};

// ---- places
const POT = {x: 1230, y: 850};
const Brolly = (
  <g transform={`translate(${POT.x} ${POT.y})`} {...K}>
    <ellipse cy={2} rx={70} ry={12} fill="#2b2352" opacity={0.18} stroke="none" />
    <g transform="translate(0 -62) scale(0.9)"><path d="M0 -236V20" fill="none" strokeWidth={9} /><path d="M-128 -116Q-120 -236 0 -240Q120 -236 128 -116Q106 -138 84 -116Q62 -138 42 -116Q20 -138 0 -116Q-20 -138 -42 -116Q-62 -138 -84 -116Q-106 -138 -128 -116Z" fill="#b68cf0" /><path d="M0 -240Q-46 -190 -42 -116Q-20 -138 0 -116Q20 -138 42 -116Q46 -190 0 -240Z" fill="#fff" opacity={0.4} /></g>
    <path d="M-54 -76H54L40 0H-40Z" fill="#e58a5b" /><rect x={-62} y={-90} width={124} height={22} rx={9} fill="#f2a477" />
  </g>
);
const Room: React.FC<{t: number; shots: Shots; knocks?: number[]; children?: React.ReactNode}> = ({t, shots, knocks, children}) => (
  <Stage t={t} place="living" h={H} floor={G} shots={shots} knocks={knocks}>{Brolly}{children}</Stage>
);
/** the sofa of the painting once more, so that somebody can come out from under it */
const W = (x: number, y: number) => `${960 + (x - 960) * 1.1} ${540 + (y - 540) * 1.1}`;
const SofaFront = () => (
  <g>
    <clipPath id="sofafront"><path d={`M${W(40, 740)}L${W(335, 740)}L${W(345, 800)}L${W(550, 712)}L${W(572, 655)}L${W(572, 778)}L${W(556, 800)}L${W(551, 828)}L${W(541, 826)}L${W(535, 803)}L${W(334, 938)}L${W(328, 992)}L${W(316, 990)}L${W(306, 936)}L${W(200, 932)}Z`} /></clipPath>
    <g clipPath="url(#sofafront)"><Pic id="living" x={-96} y={-54} w={2112} /></g>
  </g>
);
const Window: React.FC<{t: number; children?: React.ReactNode}> = ({t, children}) => (
  <g>
    <path d="M-200 -200H2200V1400H-200ZM290 80V900H1640V80Z" fillRule="evenodd" fill="#f4e3ba" />
    <g fill="none" stroke="#b9a98f" strokeWidth={34}><path d="M290 80H1640V900H290Z" /></g>
    <g fill="none" stroke="#fffaf0" strokeWidth={26}><path d="M290 80H1640V900H290ZM290 300H1640M740 300V900M1420 300V900" /></g>
    <rect x={230} y={896} width={1470} height={44} rx={10} fill="#fffaf0" stroke="#b9a98f" strokeWidth={5} />
    {[0, 1].map((i) => {
      const d = i ? -1 : 1, x = i ? 1740 : 190, s = sn(t, 4.3, i * 0.3) * 16;
      return <g key={i}><path d={`M${x} 20H${x + d * 190}Q${x + d * (150 + s)} 420 ${x + d * (210 + s)} 1100H${x - d * 10}Z`} fill="#ffcfa3" stroke="#d99a68" strokeWidth={4} />{[50, 100, 145].map((q) => <path key={q} d={`M${x + d * q} 20Q${x + d * (q - 14 + s * 0.6)} 480 ${x + d * (q + 12 + s)} 1100`} stroke="#eaa976" strokeWidth={5} fill="none" />)}</g>;
    })}
    {children}
  </g>
);

// 0: Dada was watering the umbrella. He had lost his glasses.
const S0: React.FC<{t: number}> = ({t}) => {
  const lost = wd(0, 'lost'), top = POT.y - 278;
  return (
    <Room t={t} shots={[[0, 1170, 600, 2.1], [1.5, 1160, 610, 1.9], [lost - 0.2, 980, 640, 1.38], [L(1), 950, 640, 1.42]]}>
      <Cat t={t} x={500} hop={lost + 0.2} high={30} />
      <Dada t={t} x={972} pose="shrug" look={[[0, 'right'], [lost - 0.3, 'left'], [lost + 0.6, 'me']]} hold={Can} a={sn(t, 2.2) * 1.2} />
      {[...Array(22)].map((_, i) => {
        const q = (t * 1.1 + i / 22) % 1, side = i % 2 ? 1 : -1, r = cl((q - 0.18) / 0.5), f = cl((q - 0.68) / 0.32), sp = 92 + (i % 5) * 7;
        const x = q < 0.18 ? mix(POT.x - 6, POT.x + side * 4, q / 0.18) : POT.x + side * (r * sp + f * 20),
          y = q < 0.18 ? mix(top - 40, top, q / 0.18) : top + 4 + r * r * 74 + f * f * 200;
        return <path key={i} transform={`translate(${x} ${y})`} d="M0 -11Q8 1 0 7Q-8 1 0 -11Z" fill="#4fb4ea" stroke="#fff" strokeWidth={1.5} opacity={1 - cl((q - 0.92) / 0.08)} />;
      })}
      <Who t={t} name="tara" walk={[[lost - 0.5, 340], [lost + 0.7, 700]]} mood={[[0, 'calm'], [lost + 0.7, 'wow']]} look={[[0, 'right'], [lost + 0.7, [1100, 560]]]} />
      <Say t={t} at={[lost + 0.1, L(1) + 0.1]} x={770} y={425} to={[925, 430]} think w={110}><g transform="translate(0 4)"><Specs s={1.5} /></g></Say>
    </Room>
  );
};

// 1: Only the cat knew where they were. But the cat just yawned.
const S1: React.FC<{t: number}> = ({t}) => {
  const cat = wd(1, 'cat'), where = wd(1, 'where'), but = wd(1, 'But'), y = wd(1, 'yawned');
  const yawn = pr(t, y - 0.5, y - 0.05) * (1 - pr(t, y + 0.55, y + 0.85));
  return (
    <Room t={t} shots={[[L(1) - 1, 700, 640, 1.5], [cat, 680, 640, 1.5], [where + 0.3, 660, 630, 1.55], [y - 0.3, 470, 680, 2.5], [L(2), 470, 680, 2.6]]}>
      <Cat t={t} x={430} y={775} yawn={yawn} hop={cat} high={24} shade={0.7} a={yawn * -5} />
      <Say t={t} at={[where - 0.3, but + 0.1]} x={560} y={430} to={[460, 620]} think w={130}><g transform="translate(0 4)"><Specs s={1.7} /></g></Say>
      <Dada t={t} walk={[[L(1) - 0.5, 1120], [where, 930]]} pose="shrug" look={[[0, 'left'], [where, 'up'], [but, 'left']]} />
      <Who t={t} name="tara" x={690} pose={[[0, 'stand'], [where, 'think']]} flip={[[0, true]]} mood={[[0, 'wow'], [where, 'think'], [y, 'cross']]} look={[[0, [930, 400]], [cat, [440, 640]]]} />
    </Room>
  );
};

// 2: Tara looked in the teapot. Inside, a mouse was asleep. "Ah, my sock!" said Dada.
const S2: React.FC<{t: number}> = ({t}) => {
  const in_ = wd(2, 'in'), inside = wd(2, 'Inside'), ah = wd(2, 'Ah'), sock = wd(2, 'sock');
  const X = 960, top = G - 138, D = 1240, [hx, hy] = handOf('tara', 'reach', 790, G), [px, py] = handOf('dada', 'shrug', D, G, true);
  const up = pr(t, in_ + 0.05, in_ + 0.5), m = leap(t, [[0, X, top - 70], [ah - 0.15, px, py + 6]], 130, 0.5), out = t > ah - 0.15;
  return (
    <Room t={t} shots={[[L(2) - 1, 890, 720, 1.6], [in_, 900, 720, 1.7], [inside - 0.1, 985, 720, 2.5], [ah - 0.5, 985, 715, 2.6], [ah + 0.1, 1110, 620, 1.55], [L(3), 1120, 610, 1.6]]}>
      <Thing t={t} id="stool" x={X} />
      <Dada t={t} walk={[[ah - 0.65, 1800], [ah + 0.05, D]]} pose="shrug" flip={t > ah} look={[[0, 'left'], [ah, [px, py - 60]], [wd(2, 'said'), 'me']]} />
      <Act t={t} x={X} y={top} w={200} h={150} shade={0} hop={ah - 0.2} high={16} s={1.2}><Teapot t={t} open={pr(t, inside - 0.15, inside + 0.25) * (1 - pr(t, ah, ah + 0.3))} lid={up <= 0} full={!out} /></Act>
      {out && <Animal t={t} id="mouse" {...m} shade={0} s={pr(t, ah - 0.15, ah + 0.15) * 0.5 + 0.5} hop={sock} high={24} />}
      <Who t={t} name="tara" walk={[[L(2) - 0.5, 600], [in_ - 0.1, 790]]} pose={[[0, 'stand'], [in_, 'reach'], [ah, 'shock']]} mood={[[0, 'think'], [inside, 'wow'], [ah, 'laugh']]} look={[[0, 'right'], [inside, [X, top - 60]], [ah, [px, py]]]} />
      {up > 0 && t < ah && <g transform={`translate(${mix(X, hx, up)} ${mix(top - 146, hy + 6, up) - Math.sin(up * Math.PI) * 40}) rotate(${up * -14}) scale(1.2)`}>{LID}</g>}
      {t > ah && <g transform={`translate(${X} ${top - 146 - 400 * (1 - pr(t, ah, ah + 0.35, (x) => x * x))}) scale(1.2)`} opacity={cl((t - ah) * 20)}>{LID}</g>}
      <Puffs t={t} at={[inside + 0.3, ah - 1.1]} x={1030} y={690} size={46} />
      <Tag t={t} text="in" x={1180} y={690} at={[in_ + 0.1, ah - 0.3]} hop={[inside]} />
      <Say t={t} at={[sock - 0.1, L(3) + 0.1]} x={1510} y={440} to={[1300, 440]} think w={130}>{Sock}</Say>
    </Room>
  );
};

// 3: She looked on the cupboard. There sat a hen, bigger than the mouse. "My pillow!" said Dada.
const S3: React.FC<{t: number}> = ({t}) => {
  const on = wd(3, 'on'), hen = wd(3, 'There'), big = wd(3, 'bigger'), my = wd(3, 'My'), Y = 606, D = 1200;
  return (
    <Room t={t} shots={[[L(3) - 1, 760, 700, 1.5], [on, 800, 690, 1.55], [hen, 900, 590, 1.9], [big + 0.9, 900, 580, 2], [my - 0.2, 1060, 590, 1.5], [L(4), 1070, 590, 1.55]]} knocks={[hen + 0.35]}>
      <Animal t={t} id="hen" x={965} y={Y} flip show={hen - 0.1} hop={[big, my + 0.55]} high={34} shake={my + 0.3} shade={0.7} />
      <Animal t={t} id="mouse" {...leap(t, [[0, 560, G], [big - 0.55, 820, Y]], 190, 0.6)} hop={big + 0.5} high={24} shade={t > big ? 0.7 : 0} />
      <Bar t={t} x={755} y={Y} h={MOUSE} at={[big, my - 0.1]} c="#ef4f5f" />
      <Bar t={t} x={1075} y={Y} h={HEN} at={[big + 0.15, my - 0.1]} c="#2f8fd0" />
      <Who t={t} name="tara" x={660} y={940} pose={[[0, 'think'], [on, 'reach'], [my, 'stand']]} mood={[[0, 'think'], [hen, 'wow'], [my, 'laugh']]} look={[[0, 'up'], [hen, [960, 520]], [my, [D, 420]]]} />
      <Tag t={t} text="on" x={775} y={520} at={[on + 0.1, big - 0.5]} />
      <Dada t={t} walk={[[big + 0.2, 1850], [my - 0.1, D]]} pose="shrug" flip={t > my - 0.2} look={[[0, 'left'], [my, [980, 480]]]} a={t > my ? sn(t, 0.55) * 2 : 0} />
      <Say t={t} at={[wd(3, 'pillow') - 0.15, L(4) + 0.1]} x={1480} y={430} to={[1260, 440]} think w={150}><Thing t={t} id="pillow" x={0} y={32} w={160} shade={0} still /></Say>
    </Room>
  );
};

// 4: She looked under the sofa. Out came a goat, bigger than the hen. "Kabir, you need a haircut," said Dada.
const S4: React.FC<{t: number}> = ({t}) => {
  const und = wd(4, 'under'), out = wd(4, 'Out'), goat = wd(4, 'goat'), big = wd(4, 'bigger'), kab = wd(4, 'Kabir'), need = wd(4, 'need'), D = 990;
  const q = pr(t, out, goat + 0.1), gx = mix(330, 745, q), gy = mix(925, G, q), sq = mix(0.42, 1, pr(t, goat - 0.25, goat + 0.25, back));
  const eye = pr(t, und, und + 0.25, back) * (1 - pr(t, out, out + 0.1));
  return (
    <Room t={t} knocks={[und + 0.4, out, goat]} shots={[[L(4) - 1, 640, 760, 1.6], [und, 520, 800, 1.9], [out, 540, 800, 1.95], [goat + 0.1, 650, 740, 1.55], [big + 0.6, 640, 740, 1.55], [kab + 0.5, 820, 620, 1.42], [L(5), 830, 620, 1.46]]}>
      <path d={`M${W(334, 936)}L${W(548, 792)}L${W(546, 826)}L${W(330, 986)}Z`} fill="#3a2545" opacity={0.6 * pr(t, und - 0.3, und) * (1 - pr(t, goat, goat + 0.4))} />
      {eye > 0 && <g transform={`translate(392 918) rotate(-32) scale(1 ${eye * (blink(t, 0.9) > 0.5 ? 0.15 : 1)})`}>{[-22, 22].map((x) => <g key={x}><circle cx={x} r={15} fill="#fff" stroke={INK} strokeWidth={3} /><rect x={x - 7 + sn(t, 1.3) * 4} y={-5} width={14} height={9} rx={4} fill="#2a1710" /></g>)}</g>}
      {q > 0 && <Act t={t} x={gx} y={gy} w={200} h={GOAT} shade={q} hop={[goat + 0.2, big + 0.1]} high={44} gait="slide"><g transform={`scale(${1 + (1 - sq) * 0.3} ${sq})`}><Pic id="goat" x={-GOAT / hOf('goat', 1) / 2} y={-GOAT * 0.985} w={GOAT / hOf('goat', 1)} /></g></Act>}
      {t < goat + 0.3 && <SofaFront />}
      <Who t={t} name="tara" walk={[[out, 720], [out + 0.5, 1045], [kab - 0.2, 1045], [kab + 0.6, 1210]]} pose={[[0, 'sit'], [out - 0.05, 'shock'], [big, 'stand'], [kab + 0.6, 'stand']]} flip={t > kab + 0.55 || (t > out + 0.42 && t < kab - 0.2)} mood={[[0, 'think'], [und + 0.4, 'wow'], [out, 'shock'], [big, 'happy'], [need, 'laugh']]} look={[[0, [392, 918]], [out, [700, 800]]]} />
      {t > goat && <Animal t={t} id="hen" x={540} y={G + 8} drop={big - 0.1} shade={0.7} />}
      {t > goat && <Animal t={t} id="mouse" x={410} y={G + 22} drop={big - 0.3} shade={0.7} />}
      <Bar t={t} x={462} y={G + 22} h={MOUSE} at={[big, kab + 0.6]} c="#ef4f5f" />
      <Bar t={t} x={622} y={G + 8} h={HEN} at={[big + 0.15, kab + 0.6]} c="#2f8fd0" />
      <Bar t={t} x={905} y={G} h={GOAT} at={[big + 0.3, kab + 0.5]} c="#4f9a3a" />
      <Tag t={t} text="under" x={735} y={645} size={70} at={[und + 0.1, out - 0.1]} />
      <Dada t={t} walk={[[kab - 0.6, 1750], [need - 0.3, D]]} pose="shrug" flip={t > need - 0.4} hold={<Comb t={t} />} look={[[0, 'left'], [need, [820, 660]]]} />
      <Say t={t} at={[need - 0.35, L(5) + 0.1]} x={690} y={400} to={[930, 420]} think w={170}><Shaggy t={t} /></Say>
    </Room>
  );
};

// the elephant on the road: [time, x, y, size]. It is the same elephant all the way.
const near = wd(6, 'near');
const ROAD: [number, number, number, number][] = [[L(6) - 0.1, 1075, 664, 0.085], [near - 0.6, 905, 742, 0.22], [near + 0.25, 1270, 880, 0.62], [near + 1.15, 1010, 1260, 1.85]];
const Coming: React.FC<{t: number}> = ({t}) => {
  const at = (i: 2 | 3) => kf(t, ROAD.map((r) => [r[0], r[i]] as [number, number]), (x) => x);
  const left = t > ROAD[1][0] && t < ROAD[2][0] ? false : true, go = t > ROAD[0][0] && t < ROAD[3][0];
  return <Animal t={t} id="elephant" x={kf(t, ROAD.map((r) => [r[0], r[1]] as [number, number]), (x) => x)} y={at(2)} s={at(3)} flip={[[0, true], [ROAD[1][0], false], [ROAD[2][0], true]]} a={go ? sn(t, 0.42) * 3 * (left ? 1 : -1) : 0} shade={0.8} />;
};
// 5: Tara looked far away, out of the window. Something grey looked smaller than the mouse!
const S5: React.FC<{t: number}> = ({t}) => {
  const far = wd(5, 'far'), cut = wd(5, 'out') - 0.1, some = wd(5, 'Something'), grey = wd(5, 'grey'), small = wd(5, 'smaller');
  if (t < cut)
    return (
      <Room t={t} shots={[[L(5) - 1, 1150, 620, 1.4], [far, 1400, 560, 1.5], [cut, 1500, 500, 1.8]]}>
        <Animal t={t} id="goat" x={720} />
        <Who t={t} name="tara" walk={[[L(5) - 0.5, 1000], [far, 1390]]} pose={[[0, 'stand'], [far, 'point']]} mood={[[0, 'think'], [far, 'wow']]} look={[1900, 420]} />
        <Animal t={t} id="mouse" walk={[[L(5) - 0.3, 860], [far + 0.3, 1230]]} />
      </Room>
    );
  return (
    <Stage t={t} place="hills" h={H} shots={[[cut, 960, 540, 1.03], [some, 980, 580, 1.12], [grey + 0.4, 1060, 730, 1.75], [small + 0.4, 1120, 775, 2.15], [L(6), 1120, 775, 2.2]]}>
      <Coming t={t} />
      {t > grey - 0.2 && t < small && <circle cx={1075} cy={646} r={44 + sn(t, 0.8) * 4} fill="none" stroke="#ef4f5f" strokeWidth={6} strokeDasharray="14 10" opacity={cl((small - t) * 5)} />}
      <Window t={t}>
        <Animal t={t} id="mouse" x={1215} y={908} peek={undefined} {...leap(t, [[0, 1215, 1150], [some - 0.2, 1215, 908]], 130)} hop={small} high={22} shade={0.6} />
        <Who t={t} name="tara" x={470} y={1190} pose="point" mood={[[0, 'wow'], [grey, 'think'], [small, 'wow']]} look={[1075, 660]} s={1.25} />
        <Bar t={t} x={1290} y={908} h={MOUSE} at={[small + 0.2, L(6) + 0.1]} c="#ef4f5f" />
        <Bar t={t} x={1112} y={664} h={0.78 * H * 0.085} at={[small - 0.1, L(6) + 0.1]} c="#2f8fd0" />
        <Tag t={t} text="far" x={1075} y={590} size={90} at={[cut + 0.35, small - 0.2]} />
      </Window>
    </Stage>
  );
};

// 6: Then it came near. It was an elephant, bigger than the sofa! "Who built a wall here?" said Dada.
const S6: React.FC<{t: number}> = ({t}) => {
  const cut = wd(6, 'bigger') - 0.25, who = wd(6, 'Who'), wall = wd(6, 'wall'), D = 1000;
  if (t < cut)
    return (
      <Stage t={t} place="hills" h={H} knocks={[near - 0.1, near + 0.3, near + 0.7, near + 1.15]} shots={[[L(6) - 1, 1120, 775, 2.15], [near - 0.6, 1060, 740, 1.6], [near + 0.4, 1000, 600, 1.15], [cut, 960, 560, 1.06]]}>
        <Coming t={t} />
        <Window t={t}>
          <Animal t={t} id="mouse" x={1215} y={908} hop={[near, near + 0.6, near + 1.2]} high={60} shade={0.6} />
          <Who t={t} name="tara" x={470} y={1190} s={1.25} pose={[[0, 'point'], [near + 0.5, 'shock']]} mood={[[0, 'wow'], [near + 0.5, 'shock']]} look={[[0, 'right'], [near + 0.5, [800, 500]]]} />
          <Tag t={t} text="near" x={1080} y={330} size={120} at={[near, cut]} hop={[near + 0.6]} />
        </Window>
      </Stage>
    );
  const knock = [who, who + 0.5, wall, wall + 0.45];
  return (
    <Room t={t} knocks={[cut + 0.5]} shots={[[cut, 930, 590, 1.05], [who - 0.3, 940, 600, 1.1], [who + 0.5, 1060, 570, 1.5], [L(7), 1070, 560, 1.55]]}>
      <Animal t={t} id="elephant" s={BIG} walk={[[cut - 0.2, 1180, G + 15], [cut + 0.6, 1370, G + 15]]} hop={wall + 0.5} high={12} />
      <Animal t={t} id="hen" x={440} y={775} shade={0.6} hop={cut + 0.5} high={40} />
      <Animal t={t} id="mouse" x={320} y={790} shade={0.6} hop={cut + 0.6} high={40} />
      <Bar t={t} x={560} y={G - 60} h={300} at={[cut + 0.25, who]} c="#ef4f5f" />
      <Bar t={t} x={902} y={G + 15} h={ELE * 0.95} at={[cut + 0.5, who]} c="#2f8fd0" />
      <Animal t={t} id="goat" x={215} y={G + 70} hop={cut + 0.55} high={40} />
      <Dada t={t} walk={[[who - 0.75, 690], [who - 0.05, D]]} pose={[[0, 'stand'], [who - 0.1, 'shrug']]} look={[[0, 'right'], [who, 'up'], [wall + 0.6, 'me']]} x={D} a={Math.max(0, ...knock.map((k) => 5 * (1 - Math.abs(t - k) / 0.14)))} />
      <Who t={t} name="tara" x={790} y={G - 20} mood={[[0, 'wow'], [who, 'laugh']]} look={[[0, 'right'], [who, [D, 400]]]} />
      <Say t={t} at={[wall - 0.2, L(7) + 0.1]} x={740} y={400} to={[950, 420]} think w={150}><g transform="scale(0.8)">{Bricks}</g></Say>
    </Room>
  );
};

// 7: Tara asked the cat. "In something? Under something? On something?" At "on", up went its tail.
const S7: React.FC<{t: number}> = ({t}) => {
  const i = wd(7, 'In'), u = wd(7, 'Under'), o = wd(7, 'On'), on = wd(7, 'on', 2), up = wd(7, 'up');
  const B = 640, S = 850, X = 1060, m = leap(t, [[0, 520, G], [i - 0.1, B, G - 128], [u - 0.15, S, G], [o - 0.15, X, G - high('box') * 0.91]], 190, 0.42);
  const mouse = <Animal t={t} id="mouse" {...m} s={0.9} shade={0} hop={[on]} high={30} />;
  const inBucket = t > i + 0.1 && t < u + 0.05;
  return (
    <Room t={t} shots={[[L(7) - 1, 900, 700, 1.4], [i, 850, 760, 1.5], [o, 900, 760, 1.5], [on + 0.3, 1060, 770, 1.55], [up + 0.1, 1270, 790, 1.82], [L(8), 1280, 790, 1.86]]}>
      <Animal t={t} id="elephant" s={BIG} x={1720} y={G - 20} flip />
      {inBucket && mouse}
      <Thing t={t} id="bucket" x={B} hop={i + 0.25} high={14} />
      {!inBucket && t < o - 0.1 && t > u && mouse}
      <Thing t={t} id="stool" x={S} />
      <Thing t={t} id="box" x={X} hop={o + 0.25} high={12} />
      {((t <= i + 0.1) || t >= o - 0.1 || (t >= u + 0.05 && t <= u)) && mouse}
      <Tag t={t} text="in" x={B} y={1052} size={56} at={[i, L(8) + 1]} />
      <Tag t={t} text="under" x={S} y={1052} size={56} at={[u, L(8) + 1]} />
      <Tag t={t} text="on" x={X} y={1052} size={56} at={[o, L(8) + 1]} hop={[on, on + 0.55]} />
      <Who t={t} name="tara" x={450} pose={[[0, 'stand'], [i - 0.2, 'point']]} mood={[[0, 'sly'], [i, 'happy'], [on, 'think'], [up, 'wow']]} look={[[0, [1330, 850]], [i, [B, 800]], [u, [S, 860]], [o, [X, 760]], [o + 0.7, [1330, 800]]]} talk={[[i, i + 0.7], [u, u + 0.8], [o, o + 0.8]]} />
      <Cat t={t} id={[[0, 'cat_sit'], [up, 'cat_walk']]} x={1330} flip hop={[up]} high={46} />
      <Puffs t={t} at={[up + 0.15, up + 0.2]} x={1300} y={770} text="!" size={80} c="#ef4f5f" />
    </Room>
  );
};

// 8 and 9: everybody looks at Dada's head
const D8 = 860, TOP = G - tall('dada', H) + 12;
const Crowd: React.FC<{t: number; shots: Shots; up: number; dada?: any; circle?: number}> = ({t, shots, up, dada, circle}) => {
  const a = 10 * pr(t, up - 0.1, up + 0.3, back), goatY = G + 10;
  return (
    <Room t={t} shots={shots} knocks={circle ? [circle] : undefined}>
      <Animal t={t} id="elephant" s={BIG} x={1420} y={G + 10} flip a={a * 0.3} />
      <Animal t={t} id="hen" x={372} y={goatY - 172} a={-a} shade={0} hop={up} high={30} />
      <Animal t={t} id="mouse" x={322} y={goatY - 172 - HEN * 0.56} a={-a} shade={0} hop={up + 0.12} high={40} s={0.9} />
      <Animal t={t} id="goat" x={390} y={goatY} a={-a * 0.6} />
      <Dada t={t} x={D8} pose="shrug" {...dada} />
      <Who t={t} name="tara" x={630} pose={[[0, 'think'], [up, 'reach']]} mood={[[0, 'think'], [up, 'wow'], [circle ?? 999, 'laugh']]} look={[[0, 'right'], [up, [D8, 385]]]} />
      <Cat t={t} id="cat_walk" x={1080} y={G + 30} flip a={a} />
      {circle !== undefined && t > circle && <g transform={`translate(${D8 - 8} ${TOP + 8})`}><ellipse rx={62} ry={36} fill="none" stroke="#ef4f5f" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${pr(t, circle, circle + 0.35)} 2`} transform="rotate(-6)" /></g>}
    </Room>
  );
};
// 8: On what? Everybody looked up. Can you see the glasses?
const S8: React.FC<{t: number}> = ({t}) => {
  const up = wd(8, 'looked'), can = wd(8, 'Can'), glint = LE(8) + 0.7, g = Math.max(0, 1 - Math.abs(t - glint) / 0.3) + Math.max(0, 1 - Math.abs(t - glint - 1) / 0.3);
  return (
    <g>
      <Crowd t={t} up={up} shots={[[L(8) - 1, 1130, 800, 2], [L(8) + 0.5, 1110, 800, 1.95], [up + 0.3, 900, 620, 1.16], [can + 0.3, 890, 600, 1.2], [L(9), 870, 500, 1.62]]} dada={{look: [[0, 'left'], [up, 'right'], [can, 'me'], [can + 1, 'left'], [LE(8) + 0.6, 'right'], [LE(8) + 1.5, 'me']]}} />
      {g > 0 && <Spark x={960 + 10} y={540 - 190 + (L(9) - t) * 16} r={34 * g} />}
    </g>
  );
};
/** a photo of this morning. It is always there, on his head */
const Photo: React.FC<{t: number; at: number; x: number; y: number; a: number; c: string; children: React.ReactNode}> = ({t, at, x, y, a, c, children}) => {
  const q = pr(t, at, at + 0.4, back), r = pr(t, at + 0.25, at + 0.55);
  return q <= 0 ? null : (
    <g transform={`translate(${x} ${mix(1500, y, q)}) rotate(${a + (1 - q) * 20 + sn(t, 3, x) * 0.6})`}>
      <rect x={-252} y={-242} width={504} height={484} rx={14} fill="#2b2352" opacity={0.2} transform="translate(10 14)" />
      <rect x={-252} y={-242} width={504} height={484} rx={14} fill="#fff" />
      <svg x={-224} y={-214} width={448} height={380} viewBox="-190 -650 448 380" overflow="hidden">
        <rect x={-190} y={-650} width={448} height={380} fill={c} />
        {children}
        <ellipse cx={-10} cy={-567} rx={62} ry={34} fill="none" stroke="#ef4f5f" strokeWidth={8} pathLength={1} strokeDasharray={`${r} 2`} strokeLinecap="round" />
      </svg>
    </g>
  );
};
// 9: They were on Dada's own head! They had been there since breakfast.
const S9: React.FC<{t: number}> = ({t}) => {
  const head = wd(9, 'head'), they = wd(9, 'They', 2), since = wd(9, 'since');
  const P = {t, x: 0, y: 0, h: H, shade: 0, pose: 'shrug'} as const;
  return (
    <g>
      <Crowd t={t} up={0} circle={head} shots={[[L(9) - 1, 870, 500, 1.62], [L(9) + 0.3, 865, 450, 2.4], [they, 860, 440, 2.6], [L(10), 860, 440, 2.65]]} dada={{look: [[0, 'me'], [head + 0.1, 'up']]}} />
      <Spark x={1015} y={330} r={46 * Math.max(0, Math.sin(cl((t - head) / 0.8) * Math.PI))} />
      <rect width={1920} height={1080} fill="#fff3d6" opacity={0.55 * pr(t, they - 0.1, they + 0.3)} />
      <Photo t={t} at={they - 0.05} x={350} y={540} a={-6} c="#ffe3a8">
        <circle cx={190} cy={-600} r={44} fill="#ffc23d" />
        <Dada {...P} look="right" hold={<Thing t={0} id="cup" x={0} y={14} w={84} shade={0} still />} />
        <path d="M-190 -330H270V-200H-190Z" fill="#d99b4e" stroke={INK} strokeWidth={5} /><g transform="translate(40 -322)"><Thing t={0} id="plate" x={0} y={0} w={170} shade={0} still /><path d="M-34 -18V-62Q-44 -84 -16 -84H20Q46 -84 36 -62V-18Z" fill="#e9a75c" {...K} /></g>
      </Photo>
      <Photo t={t} at={they + 0.6} x={960} y={560} a={2} c="#cdeaf7">
        <g transform="translate(-1020 -1020)">{Brolly}</g><Dada {...P} look="right" hold={Can} />
      </Photo>
      <Photo t={t} at={since + 0.1} x={1570} y={540} a={6} c="#d8f0c4">
        <Dada {...P} look="right" hold={<Animal t={t} id="mouse" x={0} y={8} h={H} shade={0} />} />
      </Photo>
    </g>
  );
};

/** Dada bends: his upper half turns round his waist (a = degrees) */
const Bent: React.FC<{t: number; x: number; a: number; specs: boolean}> = ({t, x, a, specs}) => {
  const k = (0.97 * H) / 1321, X = (v: number) => x + (v - 368) * k, Y = (v: number) => G + (v - 1313) * k;
  const who = (shade: number) => <Who t={t} name="dada" x={x} pose="walk" look={[[0, 'right'], [wd(10, 'bent'), 'down']]} shade={shade} hat={specs ? onHead : undefined} />;
  return (
    <g>
      <clipPath id="legs"><path d={`M${X(118)} ${Y(690)}H${X(480)}V${Y(860)}H${X(900)}V${Y(1420)}H${X(-200)}V${Y(860)}H${X(118)}Z`} /></clipPath>
      <clipPath id="chest"><path d={`M${X(-300)} ${Y(-200)}H${X(900)}V${Y(850)}H${X(482)}V${Y(758)}H${X(112)}V${Y(850)}H${X(-300)}Z`} /></clipPath>
      <g clipPath="url(#legs)">{who(1)}</g>
      {a > 2 && <path d={`M${X(132)} ${Y(762)}L${X(150)} ${Y(684)}L${X(300)} ${Y(676)}L${X(330)} ${Y(762)}Z`} fill="#f5e7bd" />}
      <g transform={`rotate(${a} ${X(290)} ${Y(735)})`}><g clipPath="url(#chest)">{who(0)}</g></g>
    </g>
  );
};
const Book: React.FC<{t: number; turn: number}> = ({t, turn}) => {
  const q = pr(t, turn, turn + 0.6);
  return (
    <g {...K} strokeWidth={4}>
      <path d="M-82 -70L0 -58L82 -70V2L0 14L-82 2Z" fill="#ef5f5f" />
      <path d="M-74 -76Q-36 -84 0 -64V6Q-36 -12 -74 -4ZM74 -76Q36 -84 0 -64V6Q36 -12 74 -4Z" fill="#fff8e6" />
      {q > 0 && q < 1 && <path d={`M0 -64Q${mix(36, -36, q)} ${-84 - 30 * Math.sin(q * Math.PI)} ${mix(74, -74, q)} -76V-4Q${mix(36, -36, q)} -12 0 6Z`} fill="#fff" />}
    </g>
  );
};
// 10: Dada bent down, and off slid the glasses. "Good cat," he told a cushion. The cat was far away by then, looking very clever.
const S10: React.FC<{t: number}> = ({t}) => {
  const bent = wd(10, 'bent'), off = wd(10, 'off'), good = wd(10, 'Good'), cut = wd(10, 'The', 2) - 0.12, sit = wd(10, 'looking') - 0.15, X = 690, C = X + 335;
  if (t < cut) {
    const down = 55 * pr(t, bent - 0.05, bent + 0.75), pat = t > good ? 4 * sn(t, 0.5) : 0, land = off + 0.55, fly = cl((t - off) / 0.55);
    return (
      <Room t={t} shots={[[L(10) - 1, 830, 640, 1.5], [bent, 840, 640, 1.5], [off, 890, 690, 1.7], [land + 0.5, 890, 700, 1.75], [good + 0.3, 890, 680, 1.6], [cut, 920, 680, 1.55]]}>
        <Animal t={t} id="elephant" s={BIG} x={1560} y={G - 30} flip />
        <Who t={t} name="tara" x={470} y={G - 10} pose={[[0, 'stand'], [land, 'shock'], [good, 'stand']]} mood={[[0, 'happy'], [off, 'wow'], [good, 'laugh']]} look={[[0, 'right'], [off, [C, 820]], [good + 0.5, 'me']]} />
        <Thing t={t} id="stool" x={X + 105} y={G + 6} w={130} />
        <Thing t={t} id="pillow" x={X + 105} y={G + 6 - high('stool', 130) * 0.92} w={170} c="#ff8a6b" shade={0} s={1} />
        <Bent t={t} x={X} a={down + pat} specs={t < off} />
        <Cat t={t} id={[[0, 'cat_sit'], [good + 0.35, 'cat_walk']]} walk={[[good + 0.4, C], [cut + 0.3, 1660]]} y={G + 20} specs={t > land ? 1 : 0} hop={land - 0.12} high={18} />
        {t >= off && t <= land && <g transform={`translate(${mix(X + 238, C + 24, fly)} ${mix(566, 842, fly * fly) - 50 * Math.sin(fly * Math.PI)}) rotate(${52 + fly * 308})`}><Specs /></g>}
        <Say t={t} at={[good + 0.2, cut + 0.1]} x={1135} y={478} to={[965, 575]} think w={100}><Pic id="cat_sit" x={-46} y={-52} w={92} /></Say>
      </Room>
    );
  }
  const far = t < sit, turn = LE(10) + (t > LE(10) + 2.8 ? 3.6 : 1.3), dad = LE(10) + 0.6;
  return (
    <Stage t={t} place="hills" h={H} shots={[[cut, 1030, 740, 1.5], [sit, 1000, 730, 1.8], [sit, 1290, 850, 2.1], [LE(10) + 0.3, 1290, 850, 2.2], [dad + 1, 1190, 800, 1.55], [LE(10) + 6, 1180, 800, 1.5]]}>
      {far ? (
        <Cat t={t} id="cat_walk" walk={[[cut - 0.5, 1260, 850], [sit + 0.1, 925, 748]]} s={mix(0.62, 0.34, pr(t, cut - 0.5, sit, (x) => x))} specs={1} />
      ) : (
        <g>
          <Dada t={t} s={0.42} hat={undefined} walk={[[dad - 1, 560, 905], [dad + 0.6, 1000, 868]]} pose="shrug" hold={Can} look="right" />
          {t > dad + 0.7 && [...Array(9)].map((_, i) => { const q = (t * 1.5 + i / 9) % 1; return <path key={i} transform={`translate(${1106 + (i % 3) * 5 + q * 6} ${mix(676, 806, q * q)})`} d="M0 -8Q6 1 0 5Q-6 1 0 -8Z" fill="#4fb4ea" stroke="#fff" strokeWidth={1} />; })}
          <Cat t={t} x={1330} y={975} s={1.45} specs={1.35} hop={sit + 0.1} high={20} />
          <g transform={`translate(1352 ${mix(1340, 968, pr(t, LE(10) - 0.1, LE(10) + 0.4, back)) + sn(t, 3.1) * 2})`}><Book t={t} turn={turn} /></g>
        </g>
      )}
    </Stage>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#4fb4ea', 960, 560]},
  {C: S3, from: ['#ffc23d', 960, 560]},
  {C: S4, from: ['#ff7d6b', 760, 640]},
  {C: S5, k: 'cut'},
  {C: S6, k: 'cut'},
  {C: S7, from: ['#68c466', 960, 600]},
  {C: S8, k: 'cut'},
  {C: S9, k: 'cut'},
  {C: S10, from: ['#ffc23d', 960, 500]},
];
