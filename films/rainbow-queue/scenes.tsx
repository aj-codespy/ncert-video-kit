// "Who Put the Colours in Order?" Seven colour drops, one umbrella, and a puddle.
import React from 'react';
import {L, LE, Rain, cl, fontFamily, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {Act, Animal, Cloud, Near, Petals, Say, Stage, Sun, Toon, Who, Word, now, wide, type Track, type WhoMood} from '@class1';

// the queue, first to last. Everything that has seven colours reads this list
const NAMES = ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Indigo', 'Violet'];
const C = ['#ef3e4e', '#ff8a2b', '#ffd52e', '#4fbe5c', '#38aef2', '#3b3fa8', '#b673ec'];
const INDIGO = 5,
  VIOLET = 6;
const H = 560, // a grown-up
  G = 980, // the ground
  INK = '#4a2717',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
type P = [number, number];
const step = (i: number): P => [480 + 120 * i, 200 + 120 * i]; // the cloud steps, from the sky down to the grass
const SKY_END = 62.05;

// ---- a colour drop with a face, two feet and two hands. x, y = between its feet
type DropProps = {t: number; i: number; x: number; y: number; s?: number; mood?: Track<WhoMood>; look?: any; talk?: any; up?: boolean | 'both'; a?: number; hop?: number | number[]; high?: number; dance?: [number, number]; shade?: number; shake?: number | number[]; run?: boolean};
const Drop: React.FC<DropProps> = ({t, i, x, y, s = 1, mood = 'happy', look, talk, up, a = 0, run, shade = 1, ...m}) => {
  const w = sn(t, 0.42, i * 0.2) * 9,
    leg = run ? sn(t, 0.3, i * 0.3) * 13 : 0,
    hand = (k: number, high: boolean) => <g key={k}>
      <path d={high ? `M${k * 44} -58Q${k * 66} -70 ${k * 68 + w} -104` : `M${k * 46} -50Q${k * 62} -42 ${k * 62} ${-26 + leg * k * 0.4}`} fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" />
      <path d={high ? `M${k * 44} -58Q${k * 66} -70 ${k * 68 + w} -104` : `M${k * 46} -50Q${k * 62} -42 ${k * 62} ${-26 + leg * k * 0.4}`} fill="none" stroke={C[i]} strokeWidth={8} strokeLinecap="round" />
    </g>;
  return (
    <Act t={t} x={x} y={y} s={s} a={a} w={110} h={138} shade={shade} {...m}>
      <ellipse cx={-22} cy={-5 - Math.max(0, leg)} rx={19} ry={10} fill={C[i]} {...K} />
      <ellipse cx={22} cy={-5 - Math.max(0, -leg)} rx={19} ry={10} fill={C[i]} {...K} />
      {hand(-1, up === 'both')}
      {hand(1, !!up)}
      <path d="M4 -142C12 -112 54 -92 54 -54A54 48 0 0 1 -54 -54C-54 -92 -10 -108 4 -142Z" fill={C[i]} {...K} />
      <path d="M-36 -66Q-34 -88 -18 -98" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.65} />
      <g transform="translate(0 -64)">
        <ellipse cy={5} rx={40} ry={29} fill="#fff" opacity={0.24} />
        <Toon t={t} w={78} mood={mood} look={look} talk={talk} seed={i * 0.37 + 0.2} />
      </g>
      {i === INDIGO && <path d="M0 -14L-20 -25V-3ZM0 -14L20 -25V-3Z" fill="#fff" {...K} strokeWidth={4} />}
    </Act>
  );
};

// ---- Meenu's umbrella: the seven stripes stand in the right order from the first picture on. 0,0 = her hand
const dome = 'M-180 -128C-172 -250 -90 -318 0 -322C90 -318 172 -250 180 -128Q150 -152 120 -128Q90 -152 60 -128Q30 -152 0 -128Q-30 -152 -60 -128Q-90 -152 -120 -128Q-150 -152 -180 -128Z';
const stripe = (i: number) => -302 + i * 25; // upper edge of a stripe at the rim
const Brolly: React.FC<{t: number; lit?: number[]; a?: number}> = ({t, lit, a = -13}) => (
  <g transform={`rotate(${a + sn(t, 2.7) * 1.5})`}>
    <path d="M0 -300V34Q0 54 -15 54Q-29 54 -28 38" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
    <path d="M0 -300V34" fill="none" stroke="#f4b63f" strokeWidth={5} />
    <clipPath id="dome"><path d={dome} /></clipPath>
    <g clipPath="url(#dome)">
      <rect x={-190} y={-330} width={380} height={220} fill={C[0]} />
      {C.map((c, i) => i > 0 && <path key={c} d={`M-200 ${stripe(i)}Q0 ${stripe(i) - 46} 200 ${stripe(i)}V-90H-200Z`} fill={c} />)}
      {lit?.map((q, i) => {
        const k = cl((t - q) / 0.12) * (1 - pr(t, q + 0.14, q + 0.4));
        const y = stripe(i);
        return k > 0 && <path key={i} d={`M-200 ${y}Q0 ${y - 46} 200 ${y}V${y + 25}Q0 ${y - 21} -200 ${y + 25}Z`} fill="#fff" opacity={k * 0.75} />;
      })}
      <path d="M-120 -140Q-116 -236 -40 -300" stroke="#fff" strokeWidth={13} opacity={0.35} fill="none" strokeLinecap="round" />
    </g>
    <path d={dome} fill="none" {...K} />
    <path d="M0 -322V-344" {...K} strokeWidth={10} />
  </g>
);

// ---- a name card on a cloud step. Before `drop` it says "Red", then a raindrop falls in and turns into the mark, then the s hops in
type CardProps = {t: number; i: number; at: number; fly?: [number, number]; drop?: number; s?: number; place?: number};
const Card: React.FC<CardProps> = ({t, i, at, fly, drop = at, s: es = at, place = at}) => {
  if (t < at) return null;
  const S = 42,
    gap = S * 0.27,
    n = wide(NAMES[i]) * S,
    sw = wide('s') * S,
    w = n + gap + sw + S * 0.3 + wide('place') * S,
    [X, Y] = step(i),
    x0 = X - 80 - w - 22,
    k = pr(t, at, at + 0.35),
    e = fly ? 1 - pr(t, fly[0], fly[1]) : 0,
    fall = cl((t - drop + 0.55) / 0.55),
    one = {fontFamily, fontWeight: 800, fontSize: S, y: Y - 15},
    hop = (a: number) => (t > a && t < a + 0.4 ? Math.sin(((t - a) / 0.4) * Math.PI) * 22 : 0);
  return (
    <g transform={`translate(${X - 80 + e * 860} ${Y - 34 + e * 560 - Math.sin(e * Math.PI) * 120}) scale(${k * (1 + e * 0.35)}) rotate(${sn(t, 2.9, i * 0.3) * 1.2 + Math.sin(e * Math.PI) * 14}) translate(${-X + 80} ${-Y + 34})`}>
      <rect x={x0} y={Y - 64} width={w + 32} height={66} rx={12} fill={INK} />
      <rect x={x0} y={Y - 68} width={w + 32} height={64} rx={12} fill="#fffaf0" stroke={C[i]} strokeWidth={7} />
      <text {...one} x={x0 + 16} fill={i === 2 ? '#d99a00' : C[i]}>{NAMES[i]}</text>
      {t > drop - 0.55 && (t < drop
        ? <path transform={`translate(${x0 + 16 + n + gap / 2} ${Y - 42 - (1 - fall * fall) * 330})`} d="M0 -24C3 -12 11 -6 11 3A11 11 0 0 1 -11 3C-11 -6 -3 -12 0 -24Z" fill="#38aef2" stroke={INK} strokeWidth={3} />
        : <text {...one} x={x0 + 16 + n} y={Y - 15 + hop(drop) * 0.2} fill="#e0303f" style={{fontSize: S * 1.12}}>’</text>)}
      {t > es && <text {...one} x={x0 + 16 + n + gap} y={Y - 15 - hop(es)} fill="#e0303f">s</text>}
      {t > place && <text {...one} x={x0 + 16 + n + gap + sw + S * 0.3} fill={INK}>place</text>}
    </g>
  );
};
const Step: React.FC<{t: number; i: number; glow?: number; go?: number}> = ({t, i, glow = 0, go}) => {
  const [x, y] = step(i);
  return (
    <Act t={t} x={x} y={y + 26 + sn(t, 3.3, i * 0.2) * 2} w={150} h={50} shade={0} show={go ? [0, go] : undefined}>
      {glow > 0 && <ellipse cy={-20} rx={100} ry={44} fill="#fff6b0" opacity={glow} />}
      <path d="M-58 0Q-86 -2 -80 -24Q-72 -42 -48 -36Q-28 -52 0 -42Q30 -54 48 -36Q78 -42 80 -20Q82 0 56 0Z" fill="#fff" stroke="#9cc4de" strokeWidth={5} />
    </Act>
  );
};
/** where somebody is who leaps from one place to another at `a` */
const leap = (t: number, a: number, p: P, q: P, d = 0.55, high = 150): P => {
  const k = cl((t - a) / d);
  return [mix(p[0], q[0], k), mix(p[1], q[1], k) - 4 * k * (1 - k) * high];
};
const wet = (t: number) => mix(0.6, 0.2, cl((t - 20) / 12)) * (1 - pr(t, 69, 71));

/** the hills in the rain: everything that is the same in lines 0 to 8 */
type HillsProps = {t: number; shots: [number, number, number, number][]; mood?: Track<WhoMood>; steps?: boolean; knocks?: number[]; near?: boolean; top?: [number, number]; brown?: React.ReactNode; children?: React.ReactNode};
const Hills: React.FC<HillsProps> = ({t, shots, mood = 'worry', steps = true, knocks, near = true, top, brown, children}) => (
  <Stage t={t} place="hills" h={H} floor={G} shots={shots} knocks={knocks} air="none" front={near && <Near t={t} kind="grass" side="left" />}>
    <rect x={-100} y={-100} width={2200} height={1300} fill="#8fa6c4" opacity={0.16 * (1 - pr(t, 30, 36))} />
    {brown}
    {t < 29 && <Cloud t={t} x={1560 + sn(t, 9) * 20} y={300} w={330 - 60 * cl(t / 28)} c="#dfe8f2" mood={mood} rain={[-1, 27]} shake={[23.1, 23.9, 24.6]} />}
    {steps && NAMES.map((_, i) => <Step key={i} t={t} i={i} glow={!i && top && t > top[0] && t < top[1] ? 0.55 + 0.4 * sn(t, 0.7) : 0} />)}
    {t > 42 && <Puddle t={t} id="grow" x={PX} y={PY} rx={230 * mix(0.3, 1, cl((t - 42) / 18))} ry={42 * mix(0.3, 1, cl((t - 42) / 18))} k={0.15} on={0} />}
    {children}
    <Rain t={t} n={70} x0={-60} x1={2000} y0={-60} y1={1090} o={wet(t)} />
  </Stage>
);
const Meenu: React.FC<{t: number; x: number; lit?: number[]; flip?: Track<boolean>; mood?: Track<WhoMood>; look?: any; hop?: number | number[]; talk?: any; cat?: boolean}> = ({t, x, lit, flip = true, cat = true, ...p}) => (
  <g>
    {cat && <Animal t={t} id="cat_sit" x={x - 190} y={G - 6} flip />}
    <Who t={t} name="meenu" x={x} y={G} flip={flip} hold={<Brolly t={t} lit={lit} />} {...p} />
  </g>
);

// 0. late for work: a knot of drops comes down the road, and the sky above is empty
const S0: React.FC<{t: number}> = ({t}) => {
  const rain = wd(0, 'rain'), still = wd(0, 'still'), order = [6, 3, 0, 4, 1, 2, 5];
  return (
    <Hills t={t} steps={false} near={false} mood={[[0, 'happy'], [still, 'worry']]} shots={[[0, 400, 800, 1.75], [1.9, 620, 800, 1.65], [rain, 900, 640, 1.15], [still, 1060, 560, 1.06], [L(1), 1060, 540, 1.1]]}>
      <Meenu t={t} x={1420} mood={[[0, 'happy'], [2, 'wow'], [still, 'worry']]} look={[[0, [600, 900]], [still, 'up']]} />
      {[...order].reverse().map((i) => {
        const n = order.indexOf(i), e = pr(t, 0, 4.3, (x) => 1 - (1 - x) ** 1.6), last = i === INDIGO;
        const x = (last ? 30 : 750 - n * 92) - 480 * (1 - e) + 330 * e + (last ? 160 * e : 0) + sn(t, 0.7, n * 0.3) * 14 * (1 - e);
        return <Drop key={i} t={t} i={i} x={x} y={G - 8 - (n % 2) * 26} run={t < 4.2} hop={t < 4.3 ? [0.4 + (n % 3) * 0.5, 1.7 + (n % 4) * 0.5, 3 + (n % 3) * 0.3] : []} high={46} a={t < 4.2 ? 7 + sn(t, 0.6, n * 0.4) * 7 : 0}
          mood={last ? 'calm' : [[0, 'cross'], [1.9, 'shock'], [still, 'worry']]} look={[[0, last ? 'right' : 'left'], [1.9, 'right'], [still, 'up']]} talk={i === 3 ? [0.5, 1.5] : undefined} up={i === 3 && t < 2} />;
      })}
    </Hills>
  );
};

// where they wait on the grass
const crowd = (i: number): P => [[250, 360, 470, 580, 690, 905, 800][i], G - (i % 2 ? 4 : 30)];

// 1. two on the top step, and Indigo says hello
const S1: React.FC<{t: number}> = ({t}) => {
  const me = wd(1, 'Me'), no = wd(1, 'No'), I = wd(1, 'I'), nobody = wd(1, 'Nobody'), [X, Y] = step(0);
  return (
    <Hills t={t} top={[wd(1, 'stand'), me]} shots={[[L(1) - 1, 900, 600, 1.04], [L(1) + 0.5, 880, 600, 1.05], [me - 0.1, 560, 330, 1.6], [no + 0.9, 500, 260, 1.8], [I - 0.25, 500, 260, 1.8], [I - 0.25, 850, 800, 1.7], [nobody, 830, 790, 1.8], [LE(1), 700, 640, 1.25]]} knocks={[me + 0.3, no + 0.3]}>
      <Meenu t={t} x={1420} mood="think" look={[[0, step(0)]]} />
      {[1, 2, 3, 4].map((i) => <Drop key={i} t={t} i={i} x={crowd(i)[0]} y={crowd(i)[1]} hop={[L(1) + 0.3 + i * 0.3, me + i * 0.2, no + i * 0.25, nobody + 0.15 * i]} high={50} up="both" mood={[[0, 'happy'], [me, 'cross'], [I, 'wow']]} look={[[0, 'left'], [I, 'up']]} />)}
      {(() => { const [x, y] = leap(t, me - 0.25, crowd(0), [X, Y]), q = pr(t, no + 0.15, no + 0.35); return <Drop t={t} i={0} x={x - 42 * q} y={y} a={-16 * q + sn(t, 0.5) * 4 * q} shade={0} mood={[[0, 'sly'], [me, 'proud'], [no + 0.2, 'shock'], [no + 0.9, 'cross']]} look="right" talk={[me, me + 0.5]} up="both" />; })()}
      {(() => { const [x, y] = leap(t, no - 0.25, crowd(6), [X + 46, Y]), q = pr(t, no + 0.2, no + 0.4); return <Drop t={t} i={6} x={x} y={y} a={12 * q - sn(t, 0.5) * 4 * q} shade={0} mood={[[0, 'cross'], [no + 0.2, 'sly']]} look="left" talk={[no, no + 0.6]} up="both" />; })()}
      <Drop t={t} i={INDIGO} x={crowd(5)[0]} y={G} s={1.12} up={t > I - 0.2 && t < nobody} mood={[[0, 'calm'], [I, 'happy'], [nobody + 0.3, 'calm']]} look={[[0, 'me'], [nobody + 0.3, 'left'], [nobody + 0.8, 'me']]} talk={[I, I + 0.8]} hop={I - 0.3} high={40} />
    </Hills>
  );
};

// 2. splash: the sky turns to dal
/** a splash of paint: a blob with fingers, about 100 in radius */
const BLOT = (() => {
  const q = [...Array(18)].map((_, i) => { const a = (i / 18) * Math.PI * 2, r = i % 2 ? 62 : 96 + rnd(i * 9) * 45; return [Math.cos(a) * r, Math.sin(a) * r]; });
  return q.map(([x, y], i) => { const [u, v] = q[(i + 1) % 18]; return `${i ? '' : `M${(x + q[17][0]) / 2} ${(y + q[17][1]) / 2}`}Q${x} ${y} ${(x + u) / 2} ${(y + v) / 2}`; }).join('') + 'Z';
})();
const Splat: React.FC<{t: number; a: number; brown: number; end: number}> = ({t, a, brown, end}) => {
  const q = pr(t, a, a + 0.5), b = pr(t, brown - 0.5, brown + 0.3), o = 1 - pr(t, end - 2, end);
  if (q <= 0 || o <= 0) return null;
  return (
    <g opacity={o} mask="url(#skyonly)">
      <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0.42" stopColor="#fff" /><stop offset="0.52" stopColor="#000" /></linearGradient>
      <mask id="skyonly" maskUnits="userSpaceOnUse" x={-100} y={-100} width={2200} height={1300}><rect x={-100} y={-100} width={2200} height={1300} fill="url(#fade)" /></mask>
      {[...Array(28)].map((_, i) => {
        const an = i * 2.4, d = Math.sqrt(i / 28) * (260 + 900 * b) * q;
        return <path key={i} transform={`translate(${960 + Math.cos(an) * d + sn(t, 4, i * 0.1) * 10} ${240 + Math.sin(an) * d * 0.5}) rotate(${i * 50}) scale(${((55 + rnd(i) * 60) * q + 190 * b) / 100})`} d={BLOT} fill={b < 1 && b < rnd(i * 5) * 0.9 + 0.05 ? C[i % 7] : ['#a8672a', '#b57433', '#9c5d24'][i % 3]} opacity={0.93} />;
      })}
      {[...Array(9)].map((_, i) => <ellipse key={i} cx={150 + i * 210 + sn(t, 6, i * 0.2) * 40} cy={110 + rnd(i * 3) * 240} rx={90} ry={12} fill="#d39a4f" opacity={0.55 * b} />)}
    </g>
  );
};
const S2: React.FC<{t: number}> = ({t}) => {
  const jump = wd(2, 'jumped'), hit = jump + 0.62, brown = wd(2, 'brown'), dal = wd(2, 'dal'), papa = wd(2, 'Papa\'s');
  return (
    <Hills t={t} mood={[[0, 'happy'], [jump, 'wow'], [brown - 0.3, 'shock']]} knocks={[hit]} brown={<Splat t={t} a={hit} brown={brown} end={99} />}
      shots={[[L(2) - 1, 560, 760, 1.4], [jump - 0.1, 620, 740, 1.4], [hit, 900, 480, 1.1], [brown, 960, 500, 1.06], [papa - 0.5, 1280, 620, 1.35], [dal, 1380, 660, 1.42], [L(3), 1380, 660, 1.46]]}>
      <Who t={t} name="papa" walk={[[brown + 0.3, 2100], [papa, 1680], [99, 1680]]} y={G - 4} pose="carry" flip mood={[[0, 'happy'], [papa + 0.2, 'wow'], [dal + 0.2, 'proud']]} look={[[0, 'left'], [papa, 'up'], [dal + 0.2, 'me']]} hold={<Bowl t={t} />} />
      <Meenu t={t} x={1300} mood={[[0, 'think'], [jump, 'wow'], [brown, 'shock'], [papa + 0.1, 'think']]} look={[[0, [700, 900]], [jump, 'up'], [papa + 0.2, [1560, 740]]]} flip={[[0, true], [papa, false]]} />
      {NAMES.map((_, i) => {
        const a = jump + (i % 3) * 0.05, up = leap(t, a, crowd(i), [960 + (i - 3) * 20, 260], 0.55, 60), k = hit + 0.5 + i * 0.09, down = leap(t, k, [960, 260], [220 + i * 120, G - (i % 2) * 24], 0.6, 90);
        if (t > hit && t < k) return null;
        const [x, y] = t < hit ? up : down;
        return <Drop key={i} t={t} i={i} x={x} y={y} shade={t > a && t < k + 0.6 ? 0 : 1} a={t < a ? 0 : t < k ? (i - 3) * 8 : (1 - pr(t, k + 0.5, k + 0.9)) * 200} up="both" hop={[L(2) + i * 0.06]} high={40} mood={[[0, 'laugh'], [hit, 'shock'], [brown + 0.5, i === INDIGO ? 'calm' : 'worry']]} look={[[0, 'up'], [hit, 'up']]} />;
      })}
    </Hills>
  );
};
const Bowl: React.FC<{t: number}> = ({t}) => (
  <g transform="translate(-14 14)">
    {[0, 1, 2].map((i) => <path key={i} d={`M${-24 + i * 24} ${-74 - 5 * sn(t, 1.4, i * 0.3)}q10 -14 0 -28t0 -28`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.7} strokeLinecap="round" />)}
    <path d="M-66 -52Q-60 10 0 10Q60 10 66 -52Z" fill="#dfe6ee" {...K} />
    <ellipse cy={-52} rx={66} ry={17} fill="#a8672a" {...K} />
    <ellipse cx={-14} cy={-54} rx={24} ry={5} fill="#d39a4f" />
  </g>
);

// 3. the loud way: everybody on a wrong step
const S3: React.FC<{t: number}> = ({t}) => {
  const all = wd(3, 'shouted'), calm = wd(3, 'Still'), bow = wd(3, 'politely'), seat = [3, 0, 5, 1, 4, 9, 2];
  return (
    <Hills t={t} mood={[[0, 'shock'], [calm, 'think']]} knocks={[all + 0.1]} brown={<Splat t={t} a={10} brown={12} end={calm + 1.5} />}
      shots={[[L(3) - 1, 620, 330, 1.75], [all - 0.2, 620, 340, 1.75], [all + 0.8, 860, 560, 1.02], [calm - 0.25, 860, 560, 1.02], [calm - 0.25, 600, 830, 1.7], [bow + 0.6, 560, 830, 1.9]]}>
      <Meenu t={t} x={1420} mood="worry" look={[[0, step(1)]]} />
      {NAMES.map((_, i) => {
        if (i === INDIGO) return null;
        const a = L(3) - 0.5 + seat[i] * 0.13, [x, y] = leap(t, i === 1 ? L(3) - 0.7 : a + 0.6, [220 + i * 120, G], step(seat[i]), 0.5);
        return (
          <g key={i}>
            <Drop t={t} i={i} x={x} y={y} shade={0} up="both" hop={[all + 0.1 + i * 0.07, all + 0.8 + i * 0.07, all + 1.5 + i * 0.05]} high={30} mood={i === 1 ? 'laugh' : 'cross'} look={i % 2 ? 'left' : 'right'} talk={i === 1 ? [L(3), all + 1.1] : [all, calm]} />
            {[0, 1, 2].map((k) => { const q = ((t * 1.6 + k / 3 + i * 0.2) % 1); return (i === 1 ? t > L(3) : t > all) && t < calm && <path key={k} d={`M${x + 74 + q * 50} ${y - 100 - q * 16}q${18 + q * 12} ${30 + q * 12} 0 ${60 + q * 30}`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={1 - q} />; })}
          </g>
        );
      })}
      <Drop t={t} i={INDIGO} x={560} y={G} s={1.15} up={t > calm - 0.2 && t < bow - 0.1} a={14 * pr(t, bow, bow + 0.3) * (1 - pr(t, bow + 0.55, bow + 0.9))} mood={[[0, 'calm'], [bow, 'proud'], [bow + 0.8, 'calm']]} look={[[0, 'up'], [calm, 'me']]} talk={[calm, calm + 1]} />
    </Hills>
  );
};

// 4. the answer was over her head all the time
const S4: React.FC<{t: number}> = ({t}) => {
  const up = wd(4, 'looked'), seven = wd(4, 'Seven'), on = wd(4, 'on'), end = wd(4, 'umbrella'), X = 1130;
  const lit = NAMES.map((_, i) => seven + 0.1 + i * 0.27);
  return (
    <Hills t={t} shots={[[L(4) - 1, 1040, 760, 1.5], [up, 1050, 740, 1.6], [seven - 0.1, 1075, 560, 2], [on, 1075, 560, 2], [end + 0.2, 880, 690, 1.38], [L(5), 880, 680, 1.38]]}>
      <Meenu t={t} x={X} lit={lit} mood={[[0, 'think'], [up, 'think'], [up + 0.4, 'wow'], [end, 'laugh']]} look={[[0, 'left'], [up, 'up'], [end + 0.2, [600, 900]]]} hop={end} />
      {NAMES.map((_, i) => {
        const p: P = [285 + i * 89, G - (i % 2) * 30], k = pr(t, on - 0.7 + i * 0.05, on + 0.1 + i * 0.05);
        return <Drop key={i} t={t} i={i} x={p[0] - 620 * (1 - k)} y={p[1]} run={k < 1} mood="wow" look="up" hop={end + 0.2 + i * 0.05} high={36} />;
      })}
    </Hills>
  );
};

// ---- lines 5 to 8: the cards fill the steps. When each card and each colour arrives
const CARD = [wd(5, 'card'), ...[1, 2, 3, 4].map((i) => wd(6, NAMES[i] + '\'s')), wd(8, 'Indigo\'s'), wd(6, 'Violet\'s')].map((x, i) => (i ? x - 0.25 : x));
const SIT = CARD.map((x, i) => (i ? x + 0.3 : wd(5, 'Now') - 0.2));
const Queue: React.FC<{t: number; mood?: (i: number) => Track<WhoMood>; look?: (i: number) => any; talk?: any; bow?: number; hide?: boolean}> = ({t, mood, look, talk, bow = 1e9, hide}) => {
  const gap = wd(7, 'gap'), [gx, gy] = step(INDIGO), b = pr(t, bow, bow + 0.3) * (1 - pr(t, bow + 0.7, bow + 1));
  return (
    <g>
      {t > gap - 0.4 && t < CARD[5] && (
        <g opacity={pr(t, gap - 0.4, gap)}>
          <rect x={gx - 400} y={gy - 68} width={320} height={64} rx={12} fill="#fffaf0" fillOpacity={0.85} stroke={C[4]} strokeWidth={6} strokeDasharray="18 12" strokeDashoffset={-t * 24} />
          <text x={gx - 240} y={gy - 16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={60 + 5 * sn(t, 0.9)} fill={INK}>?</text>
          <path transform={`translate(${gx} ${gy})`} d="M4 -142C12 -112 54 -92 54 -54A54 48 0 0 1 -54 -54C-54 -92 -10 -108 4 -142Z" fill="#fff" fillOpacity={0.4} stroke="#fff" strokeWidth={7} strokeDasharray="18 12" strokeDashoffset={t * 24} />
        </g>
      )}
      {NAMES.map((_, i) => <Card key={i} t={t} i={i} at={CARD[i]} {...(i ? {} : {fly: [wd(5, 'for'), wd(5, 'top') + 0.3] as [number, number], drop: wd(5, 'drop') + 0.15, s: wd(5, 's'), place: wd(5, 'place')})} />)}
      {NAMES.map((_, i) => {
        if (i === INDIGO && hide) return null;
        const a = SIT[i] - 0.3, [x, y] = leap(t, a, crowd(i), step(i), 0.55, 120), on = t > a + 0.5;
        return <Drop key={i} t={t} i={i} x={x} y={y} shade={t < a ? 1 : 0} a={on && i !== INDIGO ? b * (i < INDIGO ? 16 : -16) : 0} up={!on && t > a ? 'both' : false} talk={i === INDIGO ? talk : undefined}
          mood={mood?.(i) ?? [[0, 'happy'], [a, 'wow'], [a + 0.55, 'proud']]} look={look?.(i)} hop={on ? a + 0.6 : undefined} high={18} />;
      })}
    </g>
  );
};

// 5. one tiny drop, one little s
const S5: React.FC<{t: number}> = ({t}) => {
  const now5 = wd(5, 'Now'), [X, Y] = step(0), fly = wd(5, 'top');
  return (
    <Hills t={t} shots={[[L(5) - 1, 1260, 720, 1.3], [CARD[0] + 0.2, 1240, 700, 1.4], [fly + 0.6, 400, 210, 1.9], [now5 - 0.4, 400, 210, 1.95], [now5 + 0.5, 440, 220, 1.75], [LE(5) + 0.3, 460, 240, 1.7]]} knocks={[wd(5, 'drop') + 0.15]}>
      <Meenu t={t} x={1500} mood="happy" look={[[0, step(0)]]} />
      <Queue t={t} look={(i) => (i ? 'up' : [[0, 'up'], [now5 + 0.4, 'me']])} />
      {t > now5 + 0.35 && [0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${X} ${Y - 70}) rotate(${-60 + i * 40})`} d={`M0 ${-96 - 12 * sn(t, 0.8, i * 0.2)}v-22`} stroke="#ffd52e" strokeWidth={10} strokeLinecap="round" />)}
    </Hills>
  );
};

// 6. down the stairs, one name at a time. The mouse wants a place as well
const S6: React.FC<{t: number}> = ({t}) => {
  const w = [1, 2, 3, 4].map((i) => wd(6, NAMES[i] + '\'s')), v = wd(6, 'Violet\'s'), bottom = wd(6, 'bottom');
  return (
    <Hills t={t} shots={[[L(6) - 1, 480, 300, 1.5], [w[0], 500, 320, 1.55], [w[1], 590, 430, 1.55], [w[2], 700, 540, 1.55], [w[3], 820, 640, 1.5], [bottom, 1120, 760, 1.45], [v + 0.3, 1130, 760, 1.5], [L(7), 1120, 740, 1.5]]}>
      <Meenu t={t} x={1620} cat={false} mood="laugh" look={[[0, step(3)], [bottom, step(6)]]} />
      <Queue t={t} hide look={(i) => (t > SIT[i] ? 'me' : 'up')} />
      <Mouse t={t} at={bottom - 0.2} />
    </Hills>
  );
};
const Mouse: React.FC<{t: number; at: number}> = ({t, at}) => (
  <g>
    <Animal t={t} id="mouse" x={1350} y={G + 20} peek={[at, 999]} />
    {t > at + 0.3 && (
      <Act t={t} x={1436} y={G + 24} w={120} h={110} shade={0} show={at + 0.3}>
        <path d="M0 0V-46" {...K} strokeWidth={9} />
        <rect x={-52} y={-108} width={104} height={64} rx={8} fill="#fffaf0" {...K} strokeWidth={4} />
        <text textAnchor="middle" y={-80} fontFamily={fontFamily} fontWeight={800} fontSize={23} fill="#6b6f7a">Mouse’s</text>
        <text textAnchor="middle" y={-56} fontFamily={fontFamily} fontWeight={800} fontSize={23} fill="#6b6f7a">place</text>
      </Act>
    )}
  </g>
);

// 7. the gap: two seconds for the child, while somebody waves behind everybody's back
const S7: React.FC<{t: number}> = ({t}) => {
  const gap = wd(7, 'gap'), whose = wd(7, 'Whose'), end = LE(7);
  return (
    <Hills t={t} shots={[[L(7) - 1, 1060, 680, 1.35], [gap, 1030, 760, 1.75], [whose, 1030, 760, 1.7], [end, 980, 720, 1.3], [L(8), 980, 720, 1.36]]}>
      <Meenu t={t} x={1590} cat={false} mood={[[0, 'think'], [whose, 'think'], [end, 'happy']]} look={[[0, step(5)], [whose, 'me']]} talk={[whose, end]} />
      <Queue t={t} hide mood={(i) => [[0, 'proud'], [gap, i > 2 ? 'wow' : 'think'], [whose, 'think']]} look={(i) => (i > 4 ? 'left' : i > 2 ? 'down' : 'up')} />
      <Drop t={t} i={INDIGO} x={660} y={G - 4} s={1.05} up="both" mood={[[0, 'calm'], [end, 'happy']]} look="me" hop={[whose + 0.3, end + 0.2, end + 0.9, end + 1.6]} high={54} />
      <Mouse t={t} at={-9} />
    </Hills>
  );
};

// 8. Indigo's place
const S8: React.FC<{t: number}> = ({t}) => {
  const all = wd(8, 'Everybody'), sorry = wd(8, 'sorry'), I = wd(8, 'I'), [X, Y] = step(INDIGO);
  return (
    <Hills t={t} shots={[[L(8) - 1, 980, 740, 1.4], [CARD[5] + 0.4, 950, 740, 1.75], [all, 950, 720, 1.6], [all + 0.1, 830, 560, 1.06], [I - 0.2, 830, 560, 1.06], [I - 0.2, 1060, 720, 2], [LE(8), 1050, 715, 2.1]]}>
      <Meenu t={t} x={1590} cat={false} mood={[[0, 'laugh'], [all, 'happy']]} look={[[0, step(5)]]} hop={CARD[5] + 0.5} />
      <Petals t={t} a={CARD[5] + 0.3} x={X} y={Y - 80} n={26} kind="paper" />
      <Queue t={t} bow={sorry - 0.1} talk={[I, I + 1]} mood={(i) => (i === INDIGO ? [[0, 'happy'], [all, 'calm'], [I + 1.1, 'proud'], [I + 1.7, 'calm']] : [[0, 'wow'], [all, 'sad'], [I, 'worry'], [I + 1.1, 'happy']])} look={(i) => (i === INDIGO ? 'me' : i < INDIGO ? 'down' : 'left')} />
      <Mouse t={t} at={-9} />
    </Hills>
  );
};

// ---- the rainbow: red outside, violet inside, and a column of faces at the top. It is the queue
const BX = 860,
  BY = 870,
  B = 52,
  R0 = 690;
/** the faces sit left and right of the top in turn, so that they have room */
const seat9 = (i: number) => { const a = (i % 2 ? 1 : -1) * (58 / (R0 - i * B)), r = R0 - i * B + 7; return `translate(${BX + Math.sin(a) * r} ${BY - Math.cos(a) * r}) rotate(${(a * 180) / Math.PI})`; };
const say9 = NAMES.map((n) => wd(9, n));
const mid = (i: number) => BY - R0 + i * B; // height of band i over the middle
const Bow: React.FC<{t: number; bright: number; mood?: (i: number) => Track<WhoMood>; look?: (i: number) => any; talk?: any}> = ({t, bright, mood, look}) => (
  <g>
    <linearGradient id="foot" gradientUnits="userSpaceOnUse" x1="0" y1={BY - 190} x2="0" y2={BY}><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
    <mask id="feet" maskUnits="userSpaceOnUse" x={-100} y={-100} width={2200} height={1300}><rect x={-100} y={-100} width={2200} height={1300} fill="url(#foot)" /></mask>
    {C.map((c, i) => {
      const r = R0 - i * B, a = say9[i] - 0.1, q = pr(t, a, a + 1, (x) => x), an = Math.PI * (1 - q);
      return q > 0 && (
        <g key={i}>
          <path d={`M${BX - r} ${BY}A${r} ${r} 0 0 1 ${BX + r} ${BY}`} fill="none" stroke={c} strokeWidth={B + 1} opacity={mix(0.5, 0.94, bright)} pathLength={1} strokeDasharray={`${q} 2`} mask="url(#feet)" />
          {q < 1 && <Drop t={t} i={i} x={BX + Math.cos(an) * r} y={BY - Math.sin(an) * r + 40} s={0.72} shade={0} a={90 - (an * 180) / Math.PI} mood="laugh" up="both" run />}
        </g>
      );
    })}
    {C.map((_, i) => t > say9[i] + 1 && (
      <g key={i} transform={`${seat9(i)} scale(${pr(t, say9[i] + 1, say9[i] + 1.3)})`}>
        <ellipse cy={6} rx={44} ry={24} fill="#fff" opacity={0.26} />
        <Toon t={t} w={78} mood={mood?.(i) ?? 'happy'} look={look?.(i) ?? 'me'} seed={i * 0.37 + 0.2} />
      </g>
    ))}
  </g>
);
/** the puddle shows the same rainbow with everything turned over: violet on top, red at the bottom */
const Puddle: React.FC<{t: number; x: number; y: number; rx: number; ry: number; k: number; hit?: number; id: string; mood?: (i: number) => Track<WhoMood>; on?: number}> = ({t, x, y, rx, ry, k, hit = 1e9, id, mood, on = 1}) => {
  const shake = (t > hit ? Math.exp(-1.6 * (t - hit)) : 0) * 9 + 1;
  return (
    <g>
      <ellipse cx={x} cy={y + 5} rx={rx + 16} ry={ry + 12} fill="#8d7a52" opacity={0.75} />
      <clipPath id={id}><ellipse cx={x} cy={y} rx={rx} ry={ry} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x - rx} y={y - ry} width={rx * 2} height={ry * 2} fill="#a9dcf7" />
        {[-0.6, 0.55].map((q, i) => <ellipse key={i} cx={x + q * rx + sn(t, 9, i * 0.4) * 14} cy={y + (i ? 0.45 : -0.45) * ry} rx={rx * 0.24} ry={ry * 0.13} fill="#fff" opacity={0.7} />)}
        <g opacity={on} transform={`translate(${x + sn(t, 0.55) * shake} ${y}) scale(${k} ${-k}) translate(${-BX} ${-(mid(0) + mid(6)) / 2})`}>
          {C.map((c, i) => <circle key={c} cx={BX} cy={BY} r={R0 - i * B} fill="none" stroke={c} strokeWidth={B + 1} />)}
          {mood && C.map((_, i) => (
            <g key={i} transform={`${seat9(i)}`}>
              <ellipse cy={6} rx={44} ry={24} fill="#fff" opacity={0.26} />
              <Toon t={t} w={78} mood={mood(i)} look="me" seed={i * 0.37 + 0.2} />
            </g>
          ))}
        </g>
        <path d={`M${x - rx * 0.7} ${y - ry * 0.62}q${rx * 0.12} ${-ry * 0.16} ${rx * 0.3} ${-ry * 0.2}`} stroke="#fff" strokeWidth={Math.max(4, ry * 0.045)} fill="none" strokeLinecap="round" opacity={0.7} />
        {[0, 1, 2].map((i) => { const q = (t - hit - i * 0.28) / 1.5; return q > 0 && q < 1 && <ellipse key={i} cx={x} cy={y} rx={rx * q} ry={ry * q} fill="none" stroke="#fff" strokeWidth={7} opacity={1 - q} />; })}
      </g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke="#5f93b3" strokeWidth={6} />
    </g>
  );
};
const PX = 900,
  PY = 1000;
/** the hills with the finished rainbow, for lines 9 and 10 */
const After: React.FC<{t: number; shots: [number, number, number, number][]; bright: number; bow: Omit<React.ComponentProps<typeof Bow>, 't' | 'bright'>; children?: React.ReactNode}> = ({t, shots, bright, bow, children}) => (
  <Stage t={t} place="hills" h={H} floor={G} shots={shots} air={bright > 0.9 ? 'sun' : 'none'} front={<Near t={t} kind="grass" side="left" />}>
    <rect x={-100} y={-100} width={2200} height={1300} fill="#fff2c4" opacity={0.14 * bright} />
    <Bow t={t} bright={bright} {...bow} />
    <Puddle t={t} id="small" x={PX} y={PY} rx={230} ry={42} k={0.15} on={cl((t - say9[6] - 0.9) / 0.5)} />
    <Meenu t={t} x={1690} mood={[[0, 'wow'], [L(10), 'happy'], [wd(10, 'told'), 'sly']]} look={[[0, [BX, 300]], [wd(10, 'told'), 'me']]} hop={wd(9, 'there')} />
    {t > wd(9, 'Sun') && <Shades x={1500} flip />}
    <Animal t={t} id="mouse" x={500} y={G + 20} />
    {children}
    <Rain t={t} n={60} x0={-60} x1={2000} y0={-60} y1={1090} o={wet(t)} />
  </Stage>
);
/** sunglasses for a sitting cat at x */
const Shades: React.FC<{x: number; flip?: boolean; y?: number; s?: number}> = ({x, flip, y = G - 6, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke="#1d1b2e" strokeWidth={5} strokeLinejoin="round">
    <path d="M-10 -134L57 -139" />
    <path d="M-9 -134H24Q24 -112 8 -112Q-8 -112 -9 -134Z" fill="#2c2a48" /><path d="M26 -136L56 -138Q56 -116 42 -115Q27 -115 26 -136Z" fill="#2c2a48" />
    <path d="M-2 -128l8 8M34 -130l8 8" stroke="#fff" strokeWidth={3.5} />
  </g>
);

// 9. every name paints its own stripe; then the Sun comes out behind Meenu, and the rainbow shines
const S9: React.FC<{t: number}> = ({t}) => {
  const out = wd(9, 'Out') - 0.15, sun = wd(9, 'Sun'), there = wd(9, 'there') - 0.1, n = say9.filter((a) => t > a - 0.05).length - 1;
  if (t > out && t < there)
    return (
      <Stage t={t} place="farm_field" h={700} floor={1000} air="sun" shots={[[out, 1000, 560, 1.15], [there, 1000, 520, 1.3]]}>
        <clipPath id="far"><rect x={-100} y={-400} width={2200} height={872} /></clipPath>
        <g clipPath="url(#far)"><Sun t={t} x={1390} y={mix(690, 400, pr(t, out, sun + 0.1))} w={230} mood={[[0, 'happy'], [sun, 'laugh']]} /></g>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#ffe9a0" opacity={0.3 * pr(t, out + 0.3, sun + 0.3)} />
        <Who t={t} name="meenu" x={1060} flip mood={[[0, 'think'], [sun, 'wow']]} look="up" hold={<Brolly t={t} />} />
        <Animal t={t} id="cat_sit" x={800} hop={sun} high={30} />
        {t > sun + 0.02 && <Shades x={800} y={1000 - Math.max(0, 4 * cl((t - sun) / 0.52) * (1 - cl((t - sun) / 0.52)) * 30)} s={1.25} />}
      </Stage>
    );
  return (
    <After t={t} bright={pr(t, there - 0.1, there + 0.4)} bow={{mood: () => (t > there ? 'laugh' : 'happy'), look: () => 'me'}}
      shots={t < out ? [[L(9) - 1, 860, 600, 1.14], [say9[0] + 0.3, 940, 550, 1.05], [out, 960, 540, 1.04]] : [[there, 960, 540, 1.1], [L(10), 960, 540, 1.03]]}>
      {t < say9[0] + 1.5 && NAMES.map((_, i) => <Step key={i} t={t} i={i} go={SKY_END + 0.3 + i * 0.12} />)}
      {t < out && n >= 0 && <Word t={t} text={say9.map((a, i) => [Math.max(0, a - 0.05), NAMES[i].toLowerCase()] as [number, string])} x={BX} y={850} size={118} c={n === 2 ? '#e9a800' : C[n]} />}
    </After>
  );
};

// 10. last, until you look into a puddle
const S10: React.FC<{t: number}> = ({t}) => {
  const sad = wd(10, 'Only'), then = wd(10, 'Then'), puddle = wd(10, 'puddle'), first = wd(10, 'first'), nobody = wd(10, 'Nobody'), red = wd(10, 'Red'), end = red + 0.8;
  const close = puddle - 0.35, back = nobody - 0.25;
  const violet: [number, WhoMood][] = [[0, 'sad'], [then, 'sad'], [puddle + 0.3, 'wow'], [first, 'laugh']];
  if (t > close && t < back)
    return (
      <Stage t={t} place="hills" h={H} floor={G} air="none" shots={[[close, 1010, 800, 1.75], [first, 1010, 740, 1.95], [back, 1010, 735, 2]]}>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#86c455" />
        {[...Array(150)].map((_, i) => { const x = 440 + rnd(i) * 1140, y = 470 + rnd(i * 3.3) * 640, k = sn(t, 2.6, i * 0.13) * 3; return i % 6 ? <path key={i} d={`M${x - 9} ${y}q${-3 + k} -14 ${-8 + k} -22M${x} ${y}q${k} -18 ${k} -30M${x + 9} ${y}q${3 + k} -14 ${9 + k} -20`} stroke={i % 2 ? '#5fa63c' : '#a5dc6c'} strokeWidth={5} fill="none" strokeLinecap="round" /> : <g key={i}><circle cx={x} cy={y} r={9} fill={['#fff', '#ffd52e', '#ff9ec2'][(i / 6) % 3]} /><circle cx={x} cy={y} r={3.5} fill="#f4a62a" /></g>; })}
        <Puddle t={t} id="big" x={1010} y={790} rx={470} ry={250} k={0.98} hit={puddle + 0.05} mood={(i) => (i === VIOLET ? violet : i === 0 ? 'proud' : [[0, 'happy'], [first, 'wow']])} />
        <Animal t={t} id="mouse" x={592} y={985} s={1.1} hop={first} />
        {t < puddle + 0.06 && <path transform={`translate(1010 ${790 - (puddle + 0.05 - t) * 1500})`} d="M0 -30C4 -15 13 -8 13 3A13 13 0 0 1 -13 3C-13 -8 -4 -15 0 -30Z" fill="#dff3ff" stroke="#5f93b3" strokeWidth={4} />}
        {t > first && [0, 1, 2, 3, 4, 5].map((i) => { const k = (t - first + i * 0.17) % 1; return <path key={i} transform={`translate(${1010 + (i % 2 ? 1 : -1) * (70 + i * 16)} ${622 - (i % 3) * 20}) scale(${Math.sin(k * Math.PI)})`} d="M0 -18L5 -5L18 0L5 5L0 18L-5 5L-18 0L-5 -5Z" fill="#fff" />; })}
      </Stage>
    );
  const after = t >= back;
  return (
    <After t={t} bright={1}
      bow={{
        mood: (i) => (i === VIOLET ? (after ? [[0, 'laugh'], [end, 'sly'], [end + 2, 'laugh']] : 'sad') : i === 0 ? 'proud' : after ? [[0, 'happy'], [red, 'sly']] : 'happy'),
        look: (i) => (i === VIOLET ? (after ? [[0, 'down'], [red, 'up'], [end, 'me']] : [[0, 'me'], [then, 'down']]) : i && after ? [[0, 'down'], [red, 'up'], [end + 0.3, 'me']] : 'me'),
      }}
      shots={after ? [[back, 860, 300, 1.95], [red + 0.3, 860, 300, 2], [end + 0.8, 860, 350, 1.9], [end + 2.6, 960, 540, 1.04], [90, 960, 540, 1.04]] : [[L(10) - 1, 860, 500, 1.1], [sad + 0.5, 860, 470, 1.9], [then, 860, 490, 2], [close - 0.3, 890, 860, 1.9]]}>
      {!after && [0, 1].map((i) => { const q = (t - sad - 0.9 - i * 0.9) / 0.8; return q > 0 && q < 1 && <path key={i} transform={`translate(${BX - 36} ${mid(6) + 12 + q * q * 260}) scale(0.5)`} d="M0 -24C3 -12 11 -6 11 3A11 11 0 0 1 -11 3C-11 -6 -3 -12 0 -24Z" fill="#8fdcff" stroke={INK} strokeWidth={4} />; })}
    </After>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, k: 'cut'},
  {C: S4, from: [C[6], 1040, 620]},
  {C: S5, from: [C[0], 960, 640]},
  {C: S6, k: 'cut'},
  {C: S7, k: 'cut'},
  {C: S8, k: 'cut'},
  {C: S9, from: [C[5], 960, 540]},
  {C: S10, k: 'cut'},
];
