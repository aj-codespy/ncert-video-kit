// "How Many Ways Can Seven Relatives Sit without a Fight?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Motes, Pic, Point, Poof, Rays, Recap, Shimmer, Sparks, Txt, back, cl, ei, eio, eo, kf, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {ALL, Bag, Behind, Big, Block, Boat, Bow, CH, COL, CW, Card, Chair, Crab, DARK, EVERY, FLOOR, Fig, GAPD, Hat, Hut, INK, Label, LunchBox, Mini, NAVY, Paint, Peg, PegChair, Pencil, Photo, SIX, Shots, Sit, Sun, TEAMS, Tripod, WX, WY, Warm, World, X7, X8, cam, dayX, hop, lin, popIn, spot, sunUp, type Mood, type PMood, type Pose, type Who} from './cast';

type T = {t: number};
const ORDER: Pose[] = ['dev', 'granny', 'kabir', 'rhea', 'grandpa', 'anu', 'leela'];
const RED = '#c92a52',
  ORANGE = '#d2570c',
  GREEN = '#12805c';
/** 1 while somebody speaks */
const talk = (t: number, a: number, b: number) => cl((t - a) * 8) * cl((b - t) * 8);
/** a peg doll or a card on its way from one place to another */
const arc = (t: number, a: number, d: number, x0: number, x1: number, h: number): [number, number] => {
  const p = pr(t, a, a + d, eio);
  return [mix(x0, x1, p), Math.sin(p * Math.PI) * h];
};
const Flash: React.FC<{t: number; a: number}> = ({t, a}) => (t < a || t > a + 0.32 ? null : <rect width={1920} height={1080} fill="#fff" opacity={0.85 * (1 - (t - a) / 0.32)} />);
/** four white corners of a camera picture */
const Finder: React.FC<{x: number; y: number; w: number; h: number; p: number; c?: string}> = ({x, y, w, h, p, c = '#fff'}) => {
  if (p <= 0) return null;
  const k = 1 + (1 - p) * 0.25,
    W = (w / 2) * k,
    H = (h / 2) * k;
  const d = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => `M${a * W} ${b * (H - 74)}V${b * H}H${a * (W - 74)}`).join('');
  return (
    <g transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={cl(p * 2)}>
      <path d={d} stroke={INK} strokeWidth={20} />
      <path d={d} stroke={c} strokeWidth={12} />
    </g>
  );
};

/* ---------- the terrace ---------- */
const Terrace: React.FC<{t: number; v: View; min: number; sunX?: number; soft?: boolean; children?: any; under?: any}> = ({t, v, min, sunX = 1075, soft, children, under}) => (
  <g>
    <World id={soft ? 'terrace_blur' : 'terrace'} v={v}>
      <Sun t={t} x={sunX} y={540 - sunUp(min)} min={soft ? undefined : min} />
      <Shimmer t={t} y0={556} y1={690} x0={330} x1={1700} n={26} o={0.5} />
      {children}
    </World>
    <Warm q={(min - 20) / 40} />
    {under}
  </g>
);
/** jumping over the back of a chair and landing on it */
const over = (t: number, a: number) => {
  const p = (t - a) / 0.62;
  if (p <= 0) return {front: false, up: -Math.max(0, 1 + p * 3) * 0, sy: 1};
  if (p < 0.45) return {front: false, up: 230 * Math.sin((p / 0.45) * (Math.PI / 2)), sy: 1.03};
  if (p < 1) return {front: true, up: 326 * Math.cos(((p - 0.45) / 0.55) * (Math.PI / 2)), sy: 1.03};
  const q = t - a - 0.62;
  return {front: true, up: 0, sy: 1 - 0.07 * Math.exp(-q * 8) * Math.cos(q * 26)};
};
type Of<V> = (id: Pose, i: number) => V;
const Row: React.FC<{
  t: number;
  ids?: Pose[];
  x?: (i: number) => number;
  chairs?: number[];
  a?: Of<number>;
  s?: number;
  y?: number;
  mood?: Of<Mood>;
  lx?: Of<number>;
  ly?: Of<number>;
  say?: Of<number>;
  up?: Of<number>;
  duck?: Of<number>;
  tilt?: Of<number>;
  chairUp?: (i: number) => number;
  lit?: (i: number) => number;
  yawn?: (i: number) => number;
  mid?: any;
}> = ({t, ids = ORDER, x = (i) => X7[i], chairs = X7, a = () => 1e9, s = 1, y = FLOOR, mood = () => 'calm', lx = () => 0, ly = () => 0, say = () => 0, up = () => 0, duck = () => 0, tilt = () => 0, chairUp = () => 0, lit = () => 0, yawn = () => 0, mid}) => {
  const P = ids.map((id, i) => ({id, i, o: over(t, a(id, i)), f: {t, id, x: x(i), y, s, mood: mood(id, i), lx: lx(id, i), ly: ly(id, i), say: say(id, i), a: tilt(id, i)}}));
  return (
    <g>
      {P.filter((p) => !p.o.front).map(({id, i, o, f}) => (
        <Behind key={id} {...f} up={(o.up + up(id, i)) * s} duck={duck(id, i) * s} />
      ))}
      {mid}
      {chairs.map((c, i) => (
        <Chair key={i} t={t} x={c} y={y - chairUp(i)} s={s} lit={lit(i)} yawn={yawn(i)} />
      ))}
      {P.filter((p) => p.o.front).map(({id, i, o, f}) => (
        <Sit key={id} {...f} up={(o.up + up(id, i)) * s} sy={o.sy} chair={false} />
      ))}
    </g>
  );
};

/* ---------- the gallery ---------- */
const Fallen: React.FC<{t: number; x?: number; y?: number; s?: number; a?: number; glow?: number}> = ({t, x = 1660, y = 1046, s = 0.36, a = 7, glow = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s}) translate(${-12 * CW} ${-60 * CH})`}>
    <rect x={20} y={20} width={24 * CW} height={60 * CH + 6} rx={6} fill="#6a5868" opacity={0.25} />
    <Block i={3} tint={0.5} glow={glow} />
    <Bow t={t} x={12 * CW} y={-6} s={1.5} />
  </g>
);

/* ---------- huts, sand ---------- */
const HUTS: Who[] = ['dev', 'rhea', 'granny', 'leela', 'kabir', 'grandpa', 'anu'];
const hutX = (i: number) => 222 + i * 246;
const Written: React.FC<{x: number; y: number; s: number; o?: number; children: string}> = ({x, y, s, o = 1, children}) => (
  <g opacity={o}>
    <Txt x={x + 4} y={y + 5} s={s} c="#fff6e0">
      {children}
    </Txt>
    <Txt x={x} y={y} s={s} c="#a56f35">
      {children}
    </Txt>
  </g>
);
/** a photograph with seven coloured people on it, light enough to be shown fifty times */
const Strip: React.FC<{x: number; y: number; s?: number; a?: number; p: number[]}> = ({x, y, s = 1, a = 0, p}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <rect x={-66} y={-36} width={140} height={84} rx={5} fill="#6a5868" opacity={0.22} />
      <rect x={-70} y={-42} width={140} height={84} rx={5} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <rect x={-63} y={-35} width={126} height={64} fill="#c9eafa" />
      <rect x={-63} y={8} width={126} height={21} fill="#f6e3bf" />
      {p.map((w, i) => (
        <g key={i} transform={`translate(${-51 + i * 17} ${ALL[w] === 'anu' ? 6 : 0})`}>
          <path d="M-7 26L-5 -2H5L7 26Z" fill={COL[ALL[w]]} stroke={INK} strokeWidth={1.4} transform={ALL[w] === 'anu' ? 'translate(0 5) scale(1 .7)' : undefined} />
          <circle cy={-9} r={7.4} fill="#eebf82" stroke={INK} strokeWidth={1.4} />
          <path d="M-7.4 -9Q-8 -18 0 -18Q8 -18 7.4 -9Q0 -14 -7.4 -9Z" fill={w < 2 ? '#d9d8d6' : '#2b2523'} stroke={INK} strokeWidth={1} />
        </g>
      ))}
    </g>
  );

/* 0  Seven chairs. Seven relatives. And nobody is sitting down. Why not? */
const S0: React.FC<T> = ({t}) => {
  const rel = wd(0, 'relatives') - 0.35,
    no = wd(0, 'nobody'),
    why = wd(0, 'Why') - 0.1;
  const land = (i: number) => 0.02 + i * 0.13;
  const v = cam(t, [[0, 660, 800, 1.6], [0.95, 1240, 790, 1.5], [rel + 0.5, 960, 560, 1.05], [why - 0.3, 960, 570, 1.08], [why + 0.5, 960, 690, 1.58], [LE(0) + 0.6, 960, 680, 1.6]], [[land(6) + 0.1, 9], [why + 0.55, 6]]);
  const climb = pr(t, why, why + 0.6, eio);
  return (
    <g>
      <Paint />
      <Terrace t={t} v={v} min={20}>
        <Row
          t={t}
          duck={(_, i) => 320 * (1 - popIn(t, rel + i * 0.09, 0.45))}
          up={(_, i) => (t > no ? Math.abs(sn(t, 0.9, i * 0.17)) * 10 : 0)}
          mood={(id, i) => (t > why ? (id === 'rhea' ? 'shock' : 'worry') : t > no ? (i % 2 ? 'proud' : 'worry') : 'smile')}
          lx={(_, i) => (t > why ? cl((3 - i) * 0.6, -1, 1) : t > no ? (i % 2 ? -1 : 1) : 0)}
          ly={() => (t > why ? 0.7 : 0)}
          chairUp={(i) => 900 * (1 - pr(t, land(i) - 0.18, land(i) + 0.1, ei))}
        />
        {X7.map((x, i) => (
          <Poof key={i} t={t} a={land(i) + 0.08} x={x} y={FLOOR - 6} r={44} n={6} c="#fff6e4" seed={i} />
        ))}
        {t > 1 && <Crab t={t} x={mix(560, 960, pr(t, 1.6, why, lin))} y={mix(1022, FLOOR - 190, climb)} up={Math.sin(climb * Math.PI) * 130} s={1.05} go={t < why ? 1 : 0} mood={climb >= 1 ? 'joy' : 'calm'} claw={climb} />}
      </Terrace>
    </g>
  );
};

/* 1  Twenty past five. One family photograph by the sea ... "Sit anywhere," she says. */
const MIXED = [6, 3, 5, 0, 2, 4, 1];
const S1: React.FC<T> = ({t}) => {
  const past = wd(1, 'past'),
    b = wd(1, 'Tara') - 0.2,
    ph = wd(1, 'photograph'),
    six = wd(1, 'six.'),
    c = wd(1, 'Sit') - 0.25,
    any = wd(1, 'anywhere'),
    never = wd(1, 'Never');
  const min = mix(16, 20, pr(t, past - 0.1, past + 0.25, back));
  const home = 20.5,
    v2 = cam(t, [[b, 1010, 560, 1.16], [ph, 1000, 550, 1.06], [c, 1030, 540, 1.12]]),
    v3 = cam(t, [[c, 960, 540, 1.06], [any + 0.8, 960, 560, 1.1], [LE(1) + 0.5, 950, 560, 1.06]]);
  const p1 = (i: number) => pr(t, any + i * 0.03, any + 0.7 + i * 0.03),
    p2 = (i: number) => pr(t, any + 0.95 + i * 0.03, any + 1.65 + i * 0.03);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="1"
        list={[
          {
            a: 0,
            C: () => {
              const v = cam(t, [[L(1) - 0.3, 1200, 470, 1.35], [b, 1250, 430, 1.55]]);
              return (
                <World id="shore" v={v}>
                  <Shimmer t={t} y0={575} y1={900} x0={200} x1={1500} n={40} />
                  <Sun t={t} x={1290} y={340} r={118} min={min} />
                  <Big t={t} a={past} x={960} y={350} s={110} c={ORANGE}>
                    5:20
                  </Big>
                </World>
              );
            },
          },
          {
            a: b,
            k: 'slide',
            C: () => (
              <Terrace t={t} v={v2} min={home} sunX={960}>
                <Row t={t} s={0.6} y={918} x={(i) => 760 + i * 146} chairs={X7.map((_, i) => 760 + i * 146)} mood={(_, i) => (i % 3 ? 'calm' : 'sly')} lx={(_, i) => [-0.8, 1, -1, 0.8, 1, -0.9, 0.9][i]} up={(_, i) => sn(t, 1.9, i * 0.23) * 6} />
                <Bag t={t} x={1722} y={934} s={0.62} />
                <Finder x={1198} y={700} w={1060} h={560} p={popIn(t, ph, 0.4)} />
                {t > six - 0.5 && (
                  <g opacity={pr(t, six - 0.5, six - 0.1)}>
                    <path d={`M960 ${540 - sunUp(home) + 56}V478`} stroke={ORANGE} strokeWidth={7} strokeDasharray="4 17" strokeLinecap="round" />
                    <circle cx={960} cy={494} r={44} fill="#ffe27a" opacity={0.75} stroke={ORANGE} strokeWidth={6} strokeDasharray="13 9" />
                  </g>
                )}
                <Big t={t} a={six} x={820} y={490} s={56} c={ORANGE}>
                  6:00
                </Big>
                <Fig t={t} id="shoot" x={370} y={1290} k={0.8} mood={t > wd(1, 'goes') ? 'worry' : 'smile'} lx={0.8} ly={t > six ? -0.6 : 0.1} a={sn(t, 3.6) * 0.8} />
              </Terrace>
            ),
          },
          {
            a: c,
            C: () => (
              <Terrace t={t} v={v3} min={20.8}>
                <Row
                  t={t}
                  s={0.82}
                  y={966}
                  chairs={X7.map((_, i) => 560 + i * 188)}
                  x={(i) => 560 + 188 * mix(mix(i, MIXED[i], p1(i)), i, p2(i))}
                  up={(_, i) => (Math.sin(p1(i) * Math.PI) + Math.sin(p2(i) * Math.PI)) * (i % 2 ? 70 : -40) + (t > never ? Math.abs(sn(t, 0.7, i * 0.3)) * 14 : 0)}
                  mood={(_, i) => (t > never ? (['cross', 'worry', 'laugh', 'shock', 'proud', 'joy', 'cross'] as Mood[])[i] : t > any ? 'joy' : 'smile')}
                  lx={(_, i) => (t > never ? (i % 2 ? -1 : 1) : -0.5)}
                  say={(_, i) => (t > never ? Math.max(0, sn(t, 1.1, i * 0.29)) : 0)}
                  tilt={(_, i) => (t > never ? sn(t, 0.8, i * 0.21) * 3 : 0)}
                />
                <Bag t={t} x={1596} y={1002} s={0.75} />
                <Fig t={t} id="tell" x={mix(200, 280, popIn(t, c, 0.5))} y={1340} k={0.76} mood={t > never ? 'worry' : 'smile'} say={talk(t, wd(1, 'Sit'), any + 0.65)} lx={0.7} a={t > never ? -3 * pr(t, never, never + 0.5) : 0} />
              </Terrace>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 2  Grandfather was an engineer. "One photograph of every possible order." */
const Tools: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => {
  const p = pr(t, a, a + 0.7, back);
  if (t < a) return null;
  let d = 'M0 0',
    px = 0,
    py = 0;
  const pts: [number, number][] = [[0, 0]];
  for (let i = 0; i < 6; i++) {
    const g = ((-90 + (i % 2 ? 1 : -1) * mix(84, 24, p)) * Math.PI) / 180;
    px += Math.cos(g) * 74;
    py += Math.sin(g) * 74;
    pts.push([px, py]);
    d += `L${px} ${py}`;
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(24)`} strokeLinejoin="round" strokeLinecap="round">
      <path d={d} fill="none" stroke={INK} strokeWidth={22} />
      <path d={d} fill="none" stroke="#ffd35c" strokeWidth={15} />
      {pts.map(([a1, b1], i) => (
        <circle key={i} cx={a1} cy={b1} r={6} fill="#fff" stroke={INK} strokeWidth={3} />
      ))}
      {[-1, 0, 1].map((k) => (
        <Pencil key={k} x={118 + k * 34 * p} y={20 - 70 * p} a={k * 14 * p + sn(t, 2, k * 0.2) * 2} l={90} />
      ))}
    </g>
  );
};
const S2: React.FC<T> = ({t}) => {
  const eng = wd(2, 'engineer') - 0.25,
    b = wd(2, 'photograph') - 0.35,
    ord = wd(2, 'order'),
    c = wd(2, 'Then') - 0.2;
  const v = cam(t, [[L(2) - 0.3, 960, 560, 1.05], [eng + 0.2, 970, 560, 1.08], [b, 1000, 480, 1.3]]),
    g = cam(t, [[b, 640, 440, 1.42], [ord - 0.3, 860, 520, 1.12], [c, 960, 560, 1.05]]),
    e = cam(t, [[c, 960, 560, 1.1], [LE(2) + 0.6, 1000, 520, 1.3]]);
  const step = pr(t, L(2) - 0.25, L(2) + 0.35, back),
    [px, py] = spot('plan', 1010, 1066, 0.7, 372, 410);
  const o1: Who[] = ['dev', 'granny', 'kabir', 'rhea', 'grandpa', 'anu', 'leela'];
  const q = pr(t, ord, ord + 0.5);
  const lev = popIn(t, eng + 0.25, 0.5);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="2"
        list={[
          {
            a: 0,
            C: () => (
              <World id="sunroom" v={v}>
                <Shimmer t={t} y0={560} y1={760} x0={590} x1={1330} n={16} o={0.5} />
                <Tools t={t} a={eng} x={px + 72} y={py - 30} />
                <Fig t={t} id="plan" x={1010} y={1066 + (1 - step) * 700} k={0.7} mood="proud" lx={-0.5} />
                <g transform={`translate(${mix(px, 700, lev)} ${mix(py, 560, lev) + sn(t, 2.6) * 6}) scale(${lev})`} stroke={INK} strokeWidth={4}>
                  <rect x={-150} y={-24} width={300} height={48} rx={9} fill="#ff8f36" />
                  <rect x={-46} y={-15} width={92} height={30} rx={15} fill="#d6f58a" />
                  <ellipse cx={sn(t, 1.1) * 26 * Math.exp(-(t - eng) * 1.5)} rx={13} ry={8} fill="#fff" strokeWidth={2.4} />
                  <path d="M-17 -15V15M17 -15V15" strokeWidth={3} />
                </g>
              </World>
            ),
          },
          {
            a: b,
            k: 'photo',
            C: () => (
              <World id="gallery" v={g}>
                <Motes t={t} n={16} c="#fff" o={0.6} r={3} />
                <g>
                  <Photo t={t} x={mix(700, 300, pr(t, b, b + 0.55, eo))} y={mix(1100, 400, pr(t, b, b + 0.55, back))} s={0.82} order={o1} />
                  <Photo t={t} x={720} y={400} s={0.82 * popIn(t, wd(2, 'every'))} order={['granny', 'dev', 'kabir', 'rhea', 'grandpa', 'anu', 'leela']} hit={t < ord - 0.1 ? ['granny', 'dev'] : []} />
                  <Photo t={t} x={1140} y={400} s={0.82 * popIn(t, wd(2, 'possible'))} order={['granny', 'dev', 'kabir', 'rhea', 'grandpa', 'leela', 'anu']} hit={t < ord + 0.2 ? ['leela', 'anu'] : []} />
                  <Photo t={t} x={1560} y={400} s={0.82 * popIn(t, ord)} order={q < 0.5 ? ['granny', 'dev', 'kabir', 'rhea', 'grandpa', 'leela', 'anu'] : ['anu', 'dev', 'kabir', 'rhea', 'grandpa', 'leela', 'granny']} hit={['granny', 'anu']} />
                  {[0, 1, 2, 3].map((i) => (
                    <rect key={i} x={106 + i * 420} y={560} width={388} height={150} rx={8} fill="none" stroke="#9db2c0" strokeWidth={4} strokeDasharray="14 12" opacity={popIn(t, ord + 0.2 + i * 0.08)} />
                  ))}
                </g>
                <Fig t={t} id="plan" x={1330} y={1430} k={0.62} mood="proud" say={talk(t, wd(2, 'One'), ord + 0.4)} lx={-0.8} ly={-0.6} />
              </World>
            ),
          },
          {
            a: c,
            k: 'slide',
            C: () => (
              <Terrace t={t} v={e} min={23} sunX={1290}>
                <Row t={t} s={0.55} y={900} x={(i) => 860 + i * 134} chairs={X7.map((_, i) => 860 + i * 134)} mood={() => 'proud'} lx={() => -0.7} />
                <Fig t={t} id="shoot" x={560} y={1240} k={0.82} mood={t > wd(2, 'choose') ? 'worry' : 'calm'} lx={t > wd(2, 'choose') ? 0.95 : 0.6} ly={t > wd(2, 'choose') ? -0.8 : 0.2} />
              </Terrace>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 3  "Seven times seven is forty-nine. One a minute. We must hurry." Is he right? */
const S3: React.FC<T> = ({t}) => {
  const s = [wd(3, 'Seven'), wd(3, 'seven', 2)],
    s3 = wd(3, 'Seven', 3),
    b = wd(3, 'forty-nine') - 0.42,
    c = wd(3, 'One') - 0.05,
    d = wd(3, 'He') - 0.15,
    ask = wd(3, 'Is', 2);
  const v = cam(t, [[L(3) - 0.3, 900, 470, 1.3], [b, 840, 450, 1.5]]),
    g = cam(t, [[b, 700, 600, 1.4], [c, 960, 590, 1.08]]),
    k = cam(t, [[c, 880, 640, 1.15], [d, 860, 580, 1.4]]),
    w = cam(t, [[d, 900, 470, 1.2], [ask, 920, 440, 1.42], [LE(3) + 1.3, 920, 440, 1.5]]);
  const run = 20 + 49 * pr(t, wd(3, 'minute') - 0.2, wd(3, 'hurry') + 0.35, eio),
    P = (m: number, r: number): [number, number] => [870 + Math.sin((m * Math.PI) / 30) * r, 610 - Math.cos((m * Math.PI) / 30) * r],
    sweep = (a: number, z: number) => {
      const [x0, y0] = P(a, 236),
        [x1, y1] = P(z, 236);
      return `M${x0} ${y0}A236 236 0 ${z - a > 30 ? 1 : 0} 1 ${x1} ${y1}`;
    };
  const [hx, hy] = P(run, 216);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="3"
        list={[
          {
            a: 0,
            C: () => (
              <World id="sunroom" v={v}>
                <Shimmer t={t} y0={560} y1={760} x0={590} x1={1330} n={16} o={0.5} />
                <Fig t={t} id="plan" x={1120} y={1250} k={0.86} mood="proud" say={talk(t, L(3), b)} lx={-0.6} ly={-0.2} />
                {[0, 1].map((i) => (
                  <g key={i}>
                    {ALL.map((w1, j) =>
                      i ? (
                        <PegChair key={w1} x={430 + j * 76} y={690 - hop(t, s[1] + j * 0.05, 26, 0.3)} s={0.9 * popIn(t, s[1] + j * 0.05)} />
                      ) : (
                        <Peg key={w1} t={t} id={w1} x={430 + j * 76} y={540} s={0.98 * popIn(t, s[0] + j * 0.05)} mood="smile" />
                      ),
                    )}
                  </g>
                ))}
                <Big t={t} a={s3 - 0.05} x={650} y={330} s={150} c={RED}>
                  7 × 7
                </Big>
              </World>
            ),
          },
          {
            a: b,
            k: 'photo',
            C: () => (
              <World id="gallery" v={g}>
                {[...Array(49)].map((_, i) => {
                  const r = Math.floor(i / 7),
                    q = i % 7;
                  return <Strip key={i} x={250 + q * 152} y={328 + r * 98} s={1 * popIn(t, b + 0.12 + i * 0.011, 0.3)} a={i === 32 ? 7 * (1 - pr(t, c - 0.45, c - 0.2, back)) : 0} p={EVERY[(i * 103) % 5040]} />;
                })}
                <Big t={t} a={wd(3, 'forty-nine')} x={1510} y={420} s={190} c={RED}>
                  49
                </Big>
                <Fig t={t} id="plan" x={1520} y={1310} k={0.6} mood="joy" lx={-0.8} />
              </World>
            ),
          },
          {
            a: c,
            k: 'slide',
            C: () => (
              <World id="sand" v={k}>
                <circle cx={873} cy={614} r={300} fill="none" stroke="#fff6e0" strokeWidth={12} />
                <circle cx={870} cy={610} r={300} fill="#f9e6c0" fillOpacity={0.6} stroke="#b9853f" strokeWidth={10} />
                {[...Array(60)].map((_, i) => {
                  const [x0, y0] = P(i, 286),
                    [x1, y1] = P(i, i % 5 ? 268 : 250),
                    on = i >= 20 ? i <= run : i + 60 <= run;
                  return <path key={i} d={`M${x0} ${y0}L${x1} ${y1}`} stroke={on ? RED : '#b9853f'} strokeWidth={i % 5 ? 7 : 11} strokeLinecap="round" />;
                })}
                <path d={sweep(20, Math.min(run, 60) + 0.01)} fill="none" stroke="#ff9f3e" strokeWidth={22} strokeLinecap="round" />
                {run > 60 && <path d={sweep(60, run)} fill="none" stroke={RED} strokeWidth={22} strokeLinecap="round" />}
                <path d={`M870 610L${hx} ${hy}`} stroke={INK} strokeWidth={24} strokeLinecap="round" />
                <path d={`M870 610L${hx} ${hy}`} stroke="#c98a4a" strokeWidth={15} strokeLinecap="round" />
                <circle cx={870} cy={610} r={22} fill="#fff6e0" stroke={INK} strokeWidth={6} />
                <Sun t={t} x={870} y={236} r={54} />
                <Label x={1010} y={246} s={38} c={ORANGE} p={popIn(t, c + 0.3)}>
                  6:00
                </Label>
                <Label x={1262} y={800} s={40} p={popIn(t, c + 0.15)}>
                  5:20
                </Label>
                <Label x={1330} y={370} s={44} c={RED} p={popIn(t, wd(3, 'hurry') + 0.2)}>
                  too late!
                </Label>
                <Crab t={t} x={mix(300, 480, pr(t, c, d, lin))} y={940} go={1} look={0.7} />
              </World>
            ),
          },
          {
            a: d,
            C: () => (
              <World id="sunroom" v={w}>
                <Shimmer t={t} y0={560} y1={760} x0={590} x1={1330} n={16} o={0.5} />
                <Fig t={t} id="plan" x={1090} y={1270} k={0.88} mood="proud" lx={t > ask ? 0.2 : -0.5} a={-1.5 * pr(t, d, d + 0.6)} />
                <Big t={t} a={d} x={585} y={420} s={90} c={RED} r={-3}>
                  7 × 7 = 49
                </Big>
                <Big t={t} a={ask + 0.1} x={600} y={600} s={200} c={ORANGE} r={6}>
                  ?
                </Big>
              </World>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 4  Look at the first chair. Seven people could take it ... six again. */
const six0 = (id: Pose) => (['dev', 'kabir', 'rhea', 'grandpa', 'anu', 'leela'] as Pose[]).indexOf(id);
const S4: React.FC<T> = ({t}) => {
  const fi = wd(4, 'first'),
    se = wd(4, 'Seven'),
    gr = wd(4, 'Grandmother') - 0.1,
    n = wd(4, 'Now') - 0.1,
    b = wd(4, 'second') - 0.75,
    c = wd(4, 'If') - 0.15,
    ka = wd(4, 'Kabir'),
    last = wd(4, 'six', 2),
    ag = wd(4, 'again');
  const v = cam(t, [[L(4) - 0.3, 760, 640, 1.35], [fi + 0.2, 520, 620, 1.5], [se - 0.1, 760, 560, 1.12], [gr, 700, 570, 1.2], [n, 720, 560, 1.18], [b, 760, 570, 1.25]]),
    h = cam(t, [[b, 714, 760, 1.45], [c - 0.1, 740, 740, 1.55], [c + 0.6, 1180, 740, 1.55], [ag - 0.1, 1180, 740, 1.5], [LE(4) + 0.5, 960, 640, 1.06]]);
  const out = t > gr;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="4"
        list={[
          {
            a: 0,
            C: () => (
              <Terrace t={t} v={v} min={26}>
                <Row
                  t={t}
                  ids={['granny', 'dev', 'kabir', 'rhea', 'grandpa', 'anu', 'leela']}
                  a={(id) => (id === 'granny' ? gr : 1e9)}
                  mood={(id) => (id === 'granny' && out ? 'joy' : t > se && !out ? 'hope' : 'calm')}
                  lx={(_, i) => (i ? (t > n ? cl(1 - i, -1, 0) : -1) : 0)}
                  ly={() => (out ? 0.3 : 0.5)}
                  up={(_, i) => hop(t, se + i * 0.07, 60, 0.4) + (i ? hop(t, n + 0.2 + i * 0.06, 46, 0.4) : 0)}
                  tilt={(_, i) => (i && t > se ? -4 * pr(t, se, se + 0.4) : 0)}
                  chairUp={(i) => (i === 0 ? hop(t, fi, 50, 0.4) : i === 1 ? hop(t, n, 40, 0.4) : 0)}
                  lit={(i) => (i === 0 ? pr(t, fi - 0.1, fi + 0.4) * (1 - pr(t, n, n + 0.3)) : i === 1 ? pr(t, n, n + 0.3) : 0)}
                />
                <Big t={t} a={se} b={gr + 0.3} x={270} y={712} s={150} c={RED}>
                  7
                </Big>
                <Big t={t} a={wd(4, 'six')} x={500} y={712} s={150} c={RED}>
                  6
                </Big>
              </Terrace>
            ),
          },
          {
            a: b,
            k: 'slide',
            C: () => (
              <World id="prom" v={h}>
                {HUTS.map((w, i) => (
                  <Hut
                    key={w}
                    t={t}
                    id={w}
                    x={hutX(i) + (t > ag ? Math.sin(t * 50 + i) * 3 * Math.exp(-(t - ag) * 4) : 0)}
                    y={965}
                    s={0.84}
                    open={w === 'granny' ? pr(t, b + 0.1, b + 0.75, eio) * (1 - pr(t, c, c + 0.5)) : w === 'kabir' ? pr(t, ka + 0.2, ka + 0.85, eio) : 0}
                    lit={w === 'granny' ? 1 - pr(t, c, c + 0.4) : w === 'kabir' ? pr(t, c + 0.2, c + 0.6) : 0}
                  />
                ))}
                {(['granny', 'kabir'] as Who[]).map((w, j) => {
                  const p = j ? popIn(t, ka) : popIn(t, b + 0.05);
                  return (
                    <g key={w}>
                      <PegChair x={hutX(2 + j * 2) - 122} y={1002} s={1.15 * p} />
                      <Peg t={t} id={w} x={hutX(2 + j * 2) - 122} y={952} s={1.05 * p} mood="joy" />
                    </g>
                  );
                })}
                <Big t={t} a={wd(4, 'second') - 0.1} b={c + 0.1} x={hutX(2)} y={522} s={150} c={RED}>
                  6
                </Big>
                <Big t={t} a={last} x={hutX(4)} y={522} s={150} c={RED}>
                  6
                </Big>
              </World>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 5  You do not add. You multiply. Seven times six: forty-two ways already. */
const S5: React.FC<T> = ({t}) => {
  const add = wd(5, 'add'),
    b = wd(5, 'multiply') - 0.3,
    s7 = wd(5, 'Seven') - 0.05,
    f = wd(5, 'forty-two'),
    c = wd(5, 'and') - 0.1,
    d = wd(5, 'One') - 0.2,
    e = wd(5, 'That') - 0.1,
    pri = wd(5, 'fundamental') - 0.1;
  const wave = kf(t, [[L(5) - 0.3, 60], [add - 0.5, 90], [add + 0.25, 900], [b + 0.8, 200]]);
  const v = cam(t, [[L(5) - 0.3, 880, 560, 1.4], [b, 880, 540, 1.15]]),
    h = cam(t, [[b, 960, 760, 1.5], [s7, 960, 640, 1.1], [f, 960, 600, 1.05], [c, 960, 620, 1.12]]),
    w = cam(t, [[c, 620, 620, 1.3], [d, 1040, 610, 1.22]]),
    s = cam(t, [[d, 880, 780, 1.55], [wd(5, 'another') + 0.2, 950, 570, 1.05], [e, 955, 565, 1.07]]),
    z = cam(t, [[e, 960, 540, 1.05], [LE(5) + 0.6, 960, 520, 1.12]]);
  const ends = popIn(t, wd(5, 'another'), 0.4);
  const roll = pr(t, pri - 0.15, pri + 0.6, eio);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="5"
        list={[
          {
            a: 0,
            C: () => (
              <World id="sand" v={v}>
                <Written x={880} y={700} s={250} o={1 - pr(t, add - 0.1, add + 0.15)}>
                  7 + 6
                </Written>
                <path d={`M-100 -100H2020V${wave - 40}${[...Array(12)].map((_, i) => `q${-44} ${30 + 16 * sn(t, 2, i * 0.3)} -88 ${sn(t, 3, i * 0.2) * 8}t-88 0`).join('')}Z`} fill="#8fdbe8" opacity={0.72} stroke="#fff" strokeWidth={26} strokeLinejoin="round" />
                {[0, 1, 2, 3].map((i) => (
                  <path key={i} d={`M${-60 + i * 90} ${wave - 150 - i * 170}q90 ${20 + sn(t, 2, i * 0.2) * 14} 180 0t180 0t180 0t180 0t180 0t180 0t180 0t180 0t180 0`} fill="none" stroke="#fff" strokeWidth={9 - i} opacity={0.6} strokeLinecap="round" />
                ))}
                <Crab t={t} x={1390} y={990} s={1.2} look={-1} mood={t > add ? 'wow' : 'calm'} up={hop(t, add, 60, 0.4)} />
              </World>
            ),
          },
          {
            a: b,
            k: 'slide',
            C: () => (
              <World id="prom" v={h}>
                {HUTS.map((q, i) => (
                  <Hut key={q} t={t} id={q} x={hutX(i)} y={965 - hop(t, f + i * 0.07, 34, 0.35)} s={0.84} open={pr(t, b + 0.15 + i * 0.05, b + 0.75 + i * 0.05, eio)} lit={t > f ? 0.9 * Math.sin(cl((t - f - i * 0.07) / 0.7) * Math.PI) : 0} />
                ))}
                <Big t={t} a={s7} x={760} y={330} s={190} c={RED}>
                  7 × 6
                </Big>
                <Big t={t} a={f} x={1330} y={330} s={190} c={RED}>
                  = 42
                </Big>
              </World>
            ),
          },
          {
            a: c,
            C: () => (
              <Terrace t={t} v={w} min={28}>
                {X7.map((x, i) => (
                  <Chair key={i} t={t} x={x} y={FLOOR - (i > 1 ? hop(t, wd(5, 'five') + i * 0.07, 34, 0.35) : 0)} yawn={i > 1 ? popIn(t, wd(5, 'chairs') + i * 0.05, 0.6) : 0} />
                ))}
                <Sit t={t} id="granny" x={X7[0]} y={FLOOR} chair={false} mood="smile" lx={0.7} />
                <Sit t={t} id="kabir" x={X7[1]} y={FLOOR} chair={false} mood="joy" />
                <Crab t={t} x={mix(700, 1500, pr(t, c, d, lin))} y={1034} go={1} look={0.8} claw={0.5} mood="joy" />
              </Terrace>
            ),
          },
          {
            a: d,
            k: 'slide',
            C: () => (
              <World id="sand" v={s}>
                {ALL.map((q, i) => {
                  const x = 295 + i * 195,
                    p = pr(t, wd(5, 'choice') - 0.15 + i * 0.03, wd(5, 'choice') + 0.3 + i * 0.03),
                    r = pr(t, wd(5, 'another') - 0.3 + i * 0.03, wd(5, 'another') + 0.15 + i * 0.03);
                  return (
                    <g key={q} strokeLinecap="round">
                      <path d={`M880 960L${mix(880, x, p)} ${mix(960, 640, p)}`} stroke={INK} strokeWidth={15} />
                      <path d={`M880 960L${mix(880, x, p)} ${mix(960, 640, p)}`} stroke={COL[q]} strokeWidth={9} />
                      {ALL.filter((o) => o !== q).map((o, j) => {
                        const X = x - 78 + j * 31.2;
                        return r <= 0 ? null : (
                          <g key={o}>
                            <path d={`M${x} 640L${mix(x, X, r)} ${mix(640, 356, r)}`} stroke={DARK[o]} strokeWidth={5} />
                            <circle cx={X} cy={350} r={13.5 * ends * (1 + 0.35 * Math.sin(cl((t - wd(5, 'multiply', 2) - (i * 6 + j) * 0.012) / 0.35) * Math.PI))} fill={COL[o]} stroke={INK} strokeWidth={3} />
                          </g>
                        );
                      })}
                      <Peg t={t} id={q} x={x} y={690} s={0.92 * p} mood="smile" />
                    </g>
                  );
                })}
                <circle cx={880} cy={960} r={20} fill="#fff" stroke={INK} strokeWidth={6} />
                <Big t={t} a={wd(5, 'choice') + 0.2} x={1680} y={650} s={110}>
                  7
                </Big>
                <Big t={t} a={wd(5, 'another') + 0.1} x={1680} y={356} s={110}>
                  × 6
                </Big>
                <Big t={t} a={wd(5, 'multiply', 2) + 0.05} x={1650} y={900} s={110} c={RED}>
                  = 42
                </Big>
              </World>
            ),
          },
          {
            a: e,
            C: () => (
              <Terrace t={t} v={z} min={29} soft>
                <g transform="translate(1130 90)">
                  <path d={`M-560 0H560V${mix(40, 660, roll)}Q0 ${mix(50, 690, roll)} -560 ${mix(40, 660, roll)}Z`} fill="#fffdf6" stroke={INK} strokeWidth={5} />
                  <clipPath id="towel">
                    <rect x={-560} width={1120} height={mix(40, 664, roll)} />
                  </clipPath>
                  <g clipPath="url(#towel)">
                    {ALL.map((q, i) => (
                      <rect key={q} x={-557 + i * 159.2} y={4} width={159.2} height={40} fill={COL[q]} />
                    ))}
                    {ALL.map((q, i) => (
                      <rect key={q} x={-557 + i * 159.2} y={600} width={159.2} height={52} fill={COL[q]} />
                    ))}
                    <Txt x={0} y={210} s={112} c={RED}>
                      FUNDAMENTAL
                    </Txt>
                    <Txt x={0} y={370} s={112} c={NAVY}>
                      PRINCIPLE
                    </Txt>
                    <Txt x={0} y={530} s={112} c={ORANGE}>
                      OF COUNTING
                    </Txt>
                  </g>
                  <rect x={-590} y={-24} width={1180} height={34} rx={17} fill="#e0b070" stroke={INK} strokeWidth={5} />
                  <ellipse cy={mix(40, 664, roll)} rx={572} ry={18 * (1 - roll) + 4} fill="#fff" stroke={INK} strokeWidth={4} />
                </g>
                <Fig t={t} id="tell" x={330} y={1330} k={0.8} mood="joy" />
              </Terrace>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 6  Keep multiplying: five, four, three, two ... seven factorial. */
const LINEUP: Who[] = ['granny', 'kabir', 'leela', 'grandpa', 'rhea', 'dev', 'anu'];
const S6: React.FC<T> = ({t}) => {
  const at = [0, 0, wd(6, 'five'), wd(6, 'four'), wd(6, 'three'), wd(6, 'two'), wd(6, 'whoever') + 0.1],
    las = wd(6, 'last'),
    c = wd(6, 'We') - 0.2,
    fold = wd(6, 'exclamation') - 0.45,
    mark = wd(6, 'exclamation') + 0.1,
    fac = wd(6, 'factorial') - 0.35;
  const px = (i: number) => 400 + i * 187;
  const v = cam(t, [[L(6) - 0.3, 760, 700, 1.4], [at[2], 900, 680, 1.25], [at[5], 1000, 640, 1.16], [las, 1160, 610, 1.16], [c, 1200, 610, 1.2]]),
    h = cam(t, [[c, 900, 420, 1.1], [mark, 960, 430, 1.05], [LE(6) + 0.6, 960, 450, 1.12]], [[mark + 0.3, 12]]);
  const f = pr(t, fold, mark + 0.05, eio),
    kick = pr(t, fac, fac + 0.3, ei),
    drop = pr(t, mark, mark + 0.35, back);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="6"
        list={[
          {
            a: 0,
            C: () => (
              <World id="tabletop" v={v}>
                <clipPath id="beh6">
                  <rect width={1920} height={510} />
                </clipPath>
                {t > las - 0.6 && (
                  <g clipPath="url(#beh6)">
                    <Fig t={t} id="anu" x={1420} y={731 + 400 * (1 - popIn(t, las - 0.5, 0.5))} k={0.55} mood={t > at[6] ? 'joy' : 'hope'} lx={kf(t, [[las - 0.2, 0], [las, -1], [las + 0.5, -1], [las + 0.75, 1], [at[6] - 0.1, 1], [at[6] + 0.2, 0]])} ly={t > at[6] ? 0.5 : 0.3} />
                  </g>
                )}
                {LINEUP.map((w, i) => (
                  <PegChair key={w} x={px(i)} y={870} s={1.55} />
                ))}
                {LINEUP.map((w, i) => {
                  const home = i < 2 ? 0 : i - 2,
                    [x, up] = i < 2 ? [px(i), 0] : arc(t, at[i] - 0.1, 0.45, 740 + home * 187 * 0.86, px(i), 190),
                    done = i < 2 || t > at[i] + 0.3,
                    p = i < 2 ? 1 : pr(t, at[i] - 0.1, at[i] + 0.35);
                  return <Peg key={w} t={t} id={w} x={x} y={mix(640, 806, p) - up} s={mix(1.15, 1.45, p)} mood={done ? 'smile' : 'calm'} look={done ? 0 : -1} a={i === 6 && done ? 16 * Math.sin(cl((t - at[6] - 0.4) / 0.7) * Math.PI) : 0} />;
                })}
                {[7, 6, 5, 4, 3, 2, 1].map((n, i) => (
                  <g key={n}>
                    <Big t={t} a={i < 2 ? 0 : at[i] + 0.02} x={px(i)} y={944} s={92} c={i < 2 ? NAVY : RED}>
                      {String(n)}
                    </Big>
                    {i > 0 && (i < 2 || t > at[i]) && (
                      <Txt x={px(i) - 94} y={962} s={54} c={NAVY}>
                        ×
                      </Txt>
                    )}
                  </g>
                ))}
              </World>
            ),
          },
          {
            a: c,
            k: 'slide',
            C: () => (
              <World id="prom" v={h}>
                {HUTS.map((q, i) => (
                  <Hut key={q} t={t} id={q} x={hutX(i)} y={965} s={0.84} open={0} />
                ))}
                {f < 1 &&
                  [7, 6, 5, 4, 3, 2, 1].map((n, i) => (
                    <g key={n} transform={`translate(${mix(330 + i * 210, 880, f)} ${330 - Math.sin(f * Math.PI) * 60}) rotate(${Math.sin(f * Math.PI) * (i - 3) * 12})`}>
                      <rect x={-78} y={-112} width={156} height={224} rx={20} fill="#fffdf6" stroke={INK} strokeWidth={5} />
                      <Txt x={0} y={52} s={146} c={i ? NAVY : RED}>
                        {String(n)}
                      </Txt>
                      {i > 0 && f < 0.1 && (
                        <Txt x={-105} y={22} s={60} c={NAVY}>
                          ×
                        </Txt>
                      )}
                    </g>
                  ))}
                {f >= 1 && (
                  <g>
                    <Txt x={840} y={536} s={440 * (1 + 0.12 * Math.exp(-(t - mark) * 6))} c={RED}>
                      7
                    </Txt>
                    <g transform={`translate(1050 ${mix(-300, 76, drop)})`}>
                      <path d="M-34 150H34L20 372H-20Z" fill={RED} />
                      <g transform={`translate(${kick * 330 * (1 - pr(t, fac + 0.3, fac + 0.62, eio))} ${428 - Math.sin(kick * (1 - pr(t, fac + 0.3, fac + 0.62)) * Math.PI) * 60})`}>
                        <circle r={34} fill={RED} />
                        <circle cx={-10} cy={-11} r={9} fill="#fff" opacity={0.7} />
                      </g>
                    </g>
                    <Crab t={t} x={mix(1500, 1160, pr(t, mark + 0.3, fac, lin))} y={546} s={1.15} go={t < fac ? 1 : 0} look={-1} claw={kick} mood={t > fac ? 'joy' : 'calm'} />
                    <Label x={960} y={140} s={62} p={popIn(t, fac + 0.05)}>
                      7! = 7 × 6 × 5 × 4 × 3 × 2 × 1
                    </Label>
                  </g>
                )}
              </World>
            ),
          },
        ]}
      />
    </g>
  );
};


/* 7  Five thousand and forty. Three and a half days. Without lunch. */
const DAYLIST: (0 | 1 | 2 | 3)[] = [0, 1, 3, 2]; // as they hang: a day, a day, the disasters, half a day
const S7: React.FC<T> = ({t}) => {
  const fair = wd(7, 'fair') - 0.1,
    b = wd(7, 'five') - 0.2,
    full = wd(7, 'forty') + 0.15,
    mi = wd(7, 'minute'),
    c = wd(7, 'Without') - 0.15,
    lu = wd(7, 'lunch');
  const v = cam(t, [[L(7) - 0.3, 900, 560, 1.1], [b, 900, 560, 1.2]], [[fair, 22]]),
    g = cam(t, [[b, 470, 470, 1.6], [b + 0.45, 520, 470, 1.55], [full, 960, 600, 1], [c, 960, 610, 1.01]]),
    w = cam(t, [[c, 900, 470, 1.18], [LE(7) + 0.8, 960, 455, 1.3]]);
  const cols = 84 * pr(t, b + 0.1, full, (x) => x * x),
    drop = pr(t, fair - 0.35, fair, ei);
  const lab = [mi, mi + 0.35, wd(7, 'three'), wd(7, 'half')];
  const bite = t > lu + 0.35;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="7"
        list={[
          {
            a: 0,
            C: () => (
              <World id="sunroom" v={v}>
                <Shimmer t={t} y0={560} y1={760} x0={590} x1={1330} n={16} o={0.5} />
                <Fig t={t} id="plan" x={1290} y={1060 - hop(t, fair, 60, 0.4)} k={0.7} mood={t > fair ? 'shock' : 'proud'} lx={-0.8} ly={t > fair ? 0.2 : -0.6} />
                <Txt x={620} y={950} s={420} c={RED}>
                  7
                </Txt>
                <g transform={`translate(820 ${mix(-900, 0, drop)})`}>
                  <path d="M-34 640H34L20 850H-20Z" fill={RED} />
                  <circle cy={914} r={34} fill={RED} />
                  <circle cx={-10} cy={903} r={9} fill="#fff" opacity={0.7} />
                </g>
                <Poof t={t} a={fair} x={820} y={950} r={90} n={12} c="#fff6e4" />
              </World>
            ),
          },
          {
            a: b,
            k: 'photo',
            C: () => (
              <World id="gallery" v={g}>
                {DAYLIST.map((k, j) => (
                  <g key={k} transform={`translate(${dayX(j)} ${WY})`}>
                    <Block i={k} cols={Math.floor(cols - j * 24)} glow={t > lab[j] ? 0.9 * (1 - 0.5 * pr(t, lab[j] + 0.3, lab[j] + 1)) : 0} />
                  </g>
                ))}
                <rect x={WX - 4} y={WY - 4} width={7 * CW + 4} height={7 * CH + 5} fill="none" stroke={RED} strokeWidth={6} rx={4} />
                <Label x={WX + 210} y={WY + 40} s={44} c={RED} p={1 - pr(t, full, full + 0.2)}>
                  49
                </Label>
                <Big t={t} a={full - 0.35} x={960} y={196} s={118} c={RED}>
                  7! = 5040
                </Big>
                {['1 day', '2 days', '3 days', '\u00bd'].map((q, j) => (
                  <Label key={q} x={dayX(j) + (j < 3 ? 12 : 6) * CW} y={640} s={74} p={popIn(t, lab[j])}>
                    {q}
                  </Label>
                ))}
              </World>
            ),
          },
          {
            a: c,
            C: () => (
              <World id="sunroom" v={w}>
                <Shimmer t={t} y0={560} y1={760} x0={590} x1={1330} n={16} o={0.5} />
                <Fig t={t} id="plan" x={1060} y={1250} k={0.86} mood={t > lu ? 'worry' : 'shock'} lx={t > lu - 0.1 ? 0 : 0.2} ly={t > lu - 0.1 ? 0.9 : 0} />
                <g transform={`translate(1072 ${566 - hop(t, lu - 0.1, 30, 0.35)}) scale(${1.3 * popIn(t, lu - 0.15)})`} opacity={1 - pr(t, lu + 0.75, lu + 1)} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeDasharray="13 9">
                  <path d={bite ? 'M-84 0L-6 -92Q0 -66 22 -66Q26 -44 50 -40Q52 -18 84 0Z' : 'M-84 0L0 -100L84 0Z'} fill="#fffdf6" />
                  <path d={bite ? 'M-64 -24H56' : 'M-64 -24H64'} stroke={GREEN} strokeWidth={10} />
                </g>
              </World>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 8  If two people swap, it is a new photograph ... a permutation. */
const S8: React.FC<T> = ({t}) => {
  const di = wd(8, 'different'),
    yes = wd(8, 'Yes'),
    b = wd(8, 'If') - 0.15,
    sw = wd(8, 'swap') - 0.1,
    nw = wd(8, 'new') + 0.1,
    c = wd(8, 'arrangement') - 0.3,
    od = wd(8, 'order'),
    pe = wd(8, 'permutation') - 0.15;
  const g = cam(t, [[L(8) - 0.3, 960, 620, 1.12], [yes, 960, 610, 1.15], [b, 960, 610, 1.18]]),
    v = cam(t, [[b, 960, 560, 1.3], [sw, 960, 560, 1.34], [nw, 960, 520, 1.25], [c, 960, 520, 1.28]]),
    w = cam(t, [[c, 960, 540, 1.16], [od, 960, 540, 1.05], [LE(8) + 0.8, 960, 540, 1.09]]);
  const tilt = pr(t, di - 0.1, di + 0.4, back);
  const [rx, ru] = arc(t, sw, 0.7, 730, 1190, 250),
    [ax, au] = arc(t, sw, 0.7, 1190, 730, 60);
  const A: Who[] = ['granny', 'rhea', 'dev', 'kabir', 'grandpa', 'anu', 'leela'],
    B: Who[] = ['granny', 'anu', 'dev', 'kabir', 'grandpa', 'rhea', 'leela'];
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="8"
        list={[
          {
            a: 0,
            C: () => (
              <World id="gallery_blur" v={g}>
                <Photo t={t} x={590} y={620} s={1.55 + 0.05 * tilt} a={5 * tilt} order={A} hit={t > yes ? ['rhea', 'anu'] : []} mood={t > di ? 'shock' : 'smile'} />
                <Photo t={t} x={1330} y={620} s={1.55 + 0.05 * tilt} a={-5 * tilt} order={B} hit={t > yes ? ['rhea', 'anu'] : []} mood={t > di ? 'shock' : 'smile'} />
              </World>
            ),
          },
          {
            a: b,
            k: 'iris',
            at: [960, 600],
            C: () => (
              <Terrace t={t} v={v} min={31} sunX={960}>
                {[730, 960, 1190].map((x) => (
                  <Chair key={x} t={t} x={x} y={FLOOR} />
                ))}
                <Sit t={t} id="anu" x={ax} y={FLOOR} up={au} chair={false} mood={t > sw ? 'joy' : 'smile'} lx={-0.5} />
                <Sit t={t} id="kabir" x={960} y={FLOOR} chair={false} mood="joy" />
                <Sit t={t} id="rhea" x={rx} y={FLOOR} up={ru} chair={false} mood={t > sw && t < sw + 0.7 ? 'shock' : 'smile'} lx={0.5} />
                <Photo t={t} x={640} y={330} s={1.05} a={-4} order={['rhea', 'kabir', 'anu']} />
                <Photo t={t} x={1280} y={mix(-200, 330, pr(t, nw, nw + 0.45, back))} s={1.05} a={4} order={['anu', 'kabir', 'rhea']} glow={popIn(t, nw + 0.2)} />
              </Terrace>
            ),
          },
          {
            a: c,
            C: () => (
              <Terrace t={t} v={w} min={32} sunX={1750}>
                <Row t={t} ids={['granny', 'anu', 'dev', 'kabir', 'grandpa', 'rhea', 'leela']} a={() => 0} mood={(id) => (id === 'kabir' ? 'joy' : 'smile')} lit={(i) => Math.sin(cl((t - od - i * 0.1) / 0.6) * Math.PI)} up={(_, i) => hop(t, od + i * 0.1, 40, 0.35)} />
                <Big t={t} a={od} x={960} y={300} s={72} c={ORANGE}>
                  order matters
                </Big>
                <Big t={t} a={pe} x={960} y={165} s={140} c={RED}>
                  PERMUTATION
                </Big>
              </Terrace>
            ),
          },
        ]}
      />
      <Flash t={t} a={nw - 0.1} />
    </g>
  );
};

/* 9  Dev and Leela never sit together. Eleven years ago ... */
const S9: React.FC<T> = ({t}) => {
  const fe = wd(9, 'fewer'),
    dv = wd(9, 'Dev'),
    le = wd(9, 'Leela'),
    tg = wd(9, 'together'),
    b = wd(9, 'Eleven') - 0.15,
    bo = wd(9, 'borrowed'),
    lu = wd(9, 'lunch'),
    c = wd(9, 'They');
  const v = cam(t, [[L(9) - 0.3, 940, 440, 1.5], [dv - 0.5, 950, 470, 1.42], [dv + 0.1, 960, 560, 1.05], [tg - 0.2, 960, 560, 1.07], [b, 1240, 600, 1.45]]),
    s = cam(t, [[b, 960, 780, 1.4], [c - 0.3, 960, 750, 1.42], [c + 0.4, 960, 680, 1.22], [LE(9) + 0.7, 960, 675, 1.18]]);
  const tear = pr(t, c, c + 0.7, eio),
    [bx, bu] = arc(t, bo, lu + 0.2 - bo, 800, 1110, 0),
    walk = t > bo && t < lu + 0.2 ? Math.abs(Math.sin(t * 12)) * 18 : 0;
  const dollD = 690 - tear * 150,
    dollL = 1230 + tear * 150;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="9"
        list={[
          {
            a: 0,
            C: () => (
              <Terrace t={t} v={v} min={35} sunX={1230}>
                {X7.map((_, i) => (
                  <Chair key={i} t={t} x={510 + i * 150} y={900} s={0.62} />
                ))}
                <Fig t={t} id="devsulk" x={230} y={1012} k={0.52} mood="cross" lx={-0.6} a={t > tg ? -2 : 0} />
                <Fig t={t} id="leelasulk" x={1690} y={1012} k={0.52} mood="cross" lx={0.6} a={t > tg ? 2 : 0} />
                <Fig t={t} id="plan" x={960} y={1030 - hop(t, fe, 26, 0.35)} k={0.58} mood="hope" say={talk(t, L(9), fe + 0.4) + talk(t, dv, tg + 0.5)} lx={t > dv ? (t > le ? 0.9 : -0.9) : -0.3} />
                <Bag t={t} x={1505} y={1022} s={0.85} a={t > tg ? 3 * Math.sin((t - tg) * 14) * Math.exp(-(t - tg) * 3) : 0} />
                <Label x={230} y={262} s={46} c={DARK.dev} p={popIn(t, dv)}>
                  Dev
                </Label>
                <Label x={1690} y={284} s={46} c={DARK.leela} p={popIn(t, le)}>
                  Leela
                </Label>
              </Terrace>
            ),
          },
          {
            a: b,
            k: 'iris',
            at: [960, 640],
            C: () => (
              <World id="shore" v={s}>
                <rect x={-96} y={-54} width={2112} height={1188} fill="#fff0f4" opacity={0.28} />
                <Shimmer t={t} y0={580} y1={900} x0={200} x1={1700} n={30} />
                {[-1, 1].map((d) => (
                  <g key={d} transform={`translate(${960 + d * tear * 150} 0) rotate(${d * tear * 2} 0 980)`}>
                    <path d={`M0 922L14 948L-10 976L14 1004L0 1034L${d * 520} 1034L${d * 440} 922Z`} fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
                    {[0, 1, 2].map((i) => (
                      <path key={i} d={`M${d * (70 + i * 140)} 924L${d * (80 + i * 166)} 1032`} stroke={d < 0 ? '#9cc3ee' : '#f6a8bc'} strokeWidth={30} opacity={0.75} />
                    ))}
                  </g>
                ))}
                <Peg t={t} id="dev" x={dollD} y={1002} s={2.4} mood={t > c ? 'cross' : t > bo ? 'shock' : 'smile'} look={t > c ? -1 : 1} a={t > c ? -4 * tear : 0} />
                <Peg t={t} id="leela" x={dollL} y={1002} s={2.4} mood={t > c ? 'cross' : 'smile'} look={t > c ? 1 : -1} a={t > c ? 4 * tear : 0} />
                <LunchBox t={t} x={bx + tear * 150} y={1010 - bu - walk} s={0.92} a={t > bo && t < lu + 0.2 ? Math.sin(t * 12) * 6 : 0} shine={0.8} />
                <Big t={t} a={b + 0.15} b={c - 0.05} x={960} y={600} s={76} c={ORANGE}>
                  11 years ago
                </Big>
                {[...Array(11)].map((_, i) => {
                  const p = popIn(t, c + i * 0.1, 0.25),
                    g = ((i - 5) / 5) * 0.95;
                  return p <= 0 ? null : (
                    <g key={i} transform={`translate(${960 + Math.sin(g) * 760} ${860 - Math.cos(g) * 440}) scale(${p})`}>
                      <circle r={30} fill="url(#qSun)" stroke="#e79a20" strokeWidth={3} />
                      <Txt x={0} y={11} s={30} c={NAVY}>
                        {String(i + 1)}
                      </Txt>
                    </g>
                  );
                })}
              </World>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 10  It is easier to count the disasters ... first you tie them together. */
const TRY: Who[][] = [
  ['dev', 'granny', 'kabir', 'rhea', 'grandpa', 'anu', 'leela'],
  ['granny', 'dev', 'kabir', 'rhea', 'leela', 'anu', 'grandpa'],
  ['leela', 'kabir', 'granny', 'dev', 'rhea', 'anu', 'grandpa'],
  ['kabir', 'leela', 'granny', 'anu', 'rhea', 'dev', 'grandpa'],
  ['kabir', 'granny', 'dev', 'leela', 'anu', 'rhea', 'grandpa'],
];
const S10: React.FC<T> = ({t}) => {
  const or = wd(10, 'orders'),
    ap = wd(10, 'apart'),
    ea = wd(10, 'easier'),
    di = wd(10, 'disasters') - 0.1,
    kp = wd(10, 'keep', 2),
    fi = wd(10, 'first'),
    tie = wd(10, 'tie'),
    to = wd(10, 'together');
  const step = [or - 0.4, or + 0.35, ap - 0.1, di - 0.35];
  const v = cam(t, [[L(10) - 0.3, 960, 560, 1.04], [ap, 960, 580, 1.12], [ea, 960, 560, 1.08], [di + 0.2, 960, 570, 1.12], [kp, 940, 565, 1.12], [tie - 0.3, 930, 560, 1.13], [LE(10) + 0.8, 920, 560, 1.15]], [[to, 8]]);
  const px = (i: number) => 400 + i * 187;
  const near = pr(t, tie - 0.05, tie + 0.3, back),
    lean = popIn(t, di + 0.15, 0.4),
    bw = popIn(t, to - 0.15, 0.4);
  const [hx, hy] = spot('tell', 1050, 890, 0.6, 640, 262);
  const wind = pr(t, tie, to, eio);
  return (
    <g>
      <Paint />
      <World id="tabletop" v={v}>
        <clipPath id="beh10">
          <rect y={-60} width={1920} height={570} />
        </clipPath>
        <g clipPath="url(#beh10)">
          <Fig t={t} id="tell" x={1050} y={890} k={0.6} mood={t > fi ? 'sly' : t > ea ? 'smile' : 'worry'} lx={t < ea ? sn(t, 1.1) : -0.4} ly={0.7} />
        </g>
        <Bow t={t} x={mix(hx, 867, near)} y={mix(hy - 20, 740, near) - Math.sin(near * Math.PI) * 60} s={mix(0.8, 1.3, bw)} p={popIn(t, fi) * (1 - pr(t, tie + 0.05, tie + 0.2))} />
        {ALL.map((w) => {
          let x = px(TRY[0].indexOf(w)),
            up = 0;
          step.forEach((s, k) => {
            const p = pr(t, s, s + 0.45);
            x = mix(x, px(TRY[k + 1].indexOf(w)), p);
            up += Math.sin(p * Math.PI) * (40 + 70 * rnd(k * 7 + w.length));
          });
          const pair = w === 'dev' || w === 'leela',
            i = TRY[4].indexOf(w);
          x += w === 'dev' ? near * 46 : w === 'leela' ? -near * 46 : 0;
          return <Peg key={w} t={t} id={w} x={x} y={860 - up} s={1.6} a={pair ? 0 : lean * (i < 2 ? -13 : 13)} mood={pair ? (t > di - 0.4 ? 'cross' : 'calm') : t > di ? 'shock' : t > tie ? 'smile' : 'calm'} look={pair ? (w === 'dev' ? -1 : 1) : t > di ? (i < 2 ? 1 : -1) : 0} />;
        })}
        {t > tie && (
          <g strokeLinecap="round" fill="none">
            {[0, 1, 2].map((k) => {
              const q = cl(wind * 3 - k);
              return q <= 0 ? null : (
                <g key={k}>
                  <path d={`M790 ${796 + k * 15}Q867 ${814 + k * 15} ${mix(790, 944, q)} ${796 + k * 15}`} stroke={INK} strokeWidth={17} />
                  <path d={`M790 ${796 + k * 15}Q867 ${814 + k * 15} ${mix(790, 944, q)} ${796 + k * 15}`} stroke={k % 2 ? '#4f88d0' : '#ea5279'} strokeWidth={11} />
                </g>
              );
            })}
          </g>
        )}
        <Bow t={t} x={867} y={818} s={0.8} p={bw} />
        <Big t={t} a={step[0]} b={step[1]} x={520} y={300} s={130}>
          1
        </Big>
        <Big t={t} a={step[1]} b={step[2]} x={520} y={300} s={130}>
          2
        </Big>
        <Big t={t} a={step[2]} b={ea} x={560} y={300} s={140} c={ORANGE}>
          3 ... ?
        </Big>
      </World>
    </g>
  );
};

/* 11  Six things in a row: six factorial, 720. Inside the ribbon: times two. */
const S11: React.FC<T> = ({t}) => {
  const an = wd(11, 'angry'),
    b = wd(11, 'Six') - 0.2,
    fa = wd(11, 'factorial') - 0.35,
    sh = wd(11, 'seven', 2) - 0.1,
    c = wd(11, 'But') - 0.1,
    lf = wd(11, 'left'),
    she = wd(11, 'she') - 0.1,
    tm = wd(11, 'Times') - 0.1;
  const v = cam(t, [[L(11) - 0.3, 960, 530, 1.28], [an, 960, 540, 1.15], [b, 960, 540, 1.19]], [[an, 8]]),
    s = cam(t, [[b, 880, 640, 1.25], [fa, 880, 610, 1.1], [c, 880, 600, 1.16]]),
    w = cam(t, [[c, 960, 690, 1.2], [lf, 960, 700, 1.4], [tm - 0.1, 960, 690, 1.38], [tm + 0.3, 960, 600, 1.12]]);
  const huff = Math.sin(cl((t - an) / 0.5) * Math.PI);
  // six things: the pair takes two seats
  const steps = [wd(11, 'things'), wd(11, 'row'), wd(11, 'six', 2), wd(11, 'factorial') + 0.3];
  const at = [2, 0, 4, 1, 3]; // the place of the pair after each step
  const five: Who[] = ['granny', 'kabir', 'grandpa', 'rhea', 'anu'];
  const slot = (place: number, pair: number) => 300 + place * 200 + (place === pair ? 60 : place > pair ? 120 : 0);
  const where = (who: number, k: number) => {
    const p = at[k];
    return who < 0 ? slot(p, p) : slot(who < p ? who : who + 1, p);
  };
  const xOf = (who: number) => steps.reduce((x, s1, k) => mix(x, where(who, k + 1), pr(t, s1, s1 + 0.4)), where(who, 0));
  const hopAll = (seed: number) => steps.reduce((u, s1, k) => u + hop(t, s1, 40 + 50 * rnd(seed + k), 0.4), 0);
  const spin = pr(t, she - 0.15, she + 0.45),
    cs = Math.cos(spin * Math.PI),
    dizzy = t > she + 0.4 && t < tm + 0.1;
  const dd = Math.exp(-Math.max(0, t - an) * 2);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="11"
        list={[
          {
            a: 0,
            C: () => (
              <Terrace t={t} v={v} min={36} soft>
                <Fig t={t} id="leelasulk" x={1098 + huff * 10} y={1130} k={0.72} mood="cross" lx={0.7} a={huff * 4 + sn(t, 0.3) * 0.5 * dd} />
                <Fig t={t} id="devsulk" x={820 - huff * 10} y={1130} k={0.72} mood="cross" lx={-0.7} a={-huff * 4 - sn(t, 0.3) * 0.5 * dd} />
                <g fill="none" strokeLinecap="butt">
                  <path d="M742 752Q960 800 1166 752" stroke={INK} strokeWidth={58} />
                  <path d="M745 753Q850 775 962 776" stroke="#4f88d0" strokeWidth={48} />
                  <path d="M960 776Q1070 775 1163 753" stroke="#ea5279" strokeWidth={48} />
                </g>
                <Bow t={t} x={960} y={764} s={1.9} />
                {[-1, 1].map((d) =>
                  [0, 1, 2].map((i) => {
                    const p = cl((t - an - i * 0.09) / 0.6);
                    return p <= 0 || p >= 1 ? null : <circle key={d + '' + i} cx={960 + d * (290 + p * 130)} cy={290 - i * 26 - p * 30} r={26 * (0.4 + p)} fill="#fff" opacity={1 - p} />;
                  }),
                )}
              </Terrace>
            ),
          },
          {
            a: b,
            k: 'slide',
            C: () => (
              <World id="sand" v={s}>
                {five.map((q, i) => (
                  <g key={q}>
                    <Peg t={t} id={q} x={xOf(i)} y={760 - hopAll(i * 3)} s={1.7} mood="smile" />
                  </g>
                ))}
                <g transform={`translate(${xOf(-1)} ${760 - hopAll(31)})`}>
                  <rect x={-112} y={-196} width={224} height={214} rx={44} fill="#fff8e6" opacity={0.85} stroke={RED} strokeWidth={6} strokeDasharray="18 12" />
                  <Peg t={t} id="dev" x={-46} y={0} s={1.6} mood="cross" look={-1} />
                  <Peg t={t} id="leela" x={46} y={0} s={1.6} mood="cross" look={1} />
                  <Bow t={t} x={0} y={-40} s={0.85} />
                </g>
                {[1, 2, 3, 4, 5, 6].map((n, i) => {
                  const pair = steps.reduce((x, s1, k) => (t > s1 + 0.2 ? at[k + 1] : x), at[0]);
                  return (
                    <Txt key={n} x={slot(i, pair)} y={866} s={70 * popIn(t, b + 0.15 + i * 0.09) + 0.01} c={i === pair ? RED : NAVY}>
                      {String(n)}
                    </Txt>
                  );
                })}
                <Big t={t} a={fa} x={t < sh ? 880 : 880} y={440} s={150} c={RED} b={sh}>
                  6!
                </Big>
                <Big t={t} a={sh} x={880} y={440} s={150} c={RED}>
                  6! = 720
                </Big>
              </World>
            ),
          },
          {
            a: c,
            C: () => (
              <World id="tabletop" v={w}>
                {(cs > 0 ? ['leela', 'dev'] : ['dev', 'leela']).map((q) => {
                  const d = q === 'dev' ? -1 : 1;
                  return <Peg key={q} t={t} id={q as Who} x={960 + d * cs * 128} y={900 + d * Math.sin(spin * Math.PI) * 26} s={2.7} mood={dizzy ? 'dizzy' : 'cross'} look={d * cs} a={dizzy ? -d * cs * 7 : 0} />;
                })}
                <path d="M800 842Q960 876 1120 842" fill="none" stroke={INK} strokeWidth={40} />
                <path d="M803 842Q960 875 1117 842" fill="none" stroke="#f6b9c8" strokeWidth={31} />
                <g transform={`translate(960 852) scale(${cs >= 0 ? 1 : -1} 1)`}>
                  <Bow t={t} x={0} y={0} s={1.25} />
                </g>
                <g opacity={1 - pr(t, tm - 0.05, tm + 0.1)}>
                  <Label x={t < she + 0.1 ? 640 : 640} y={760} s={56} c={DARK.dev} p={popIn(t, lf - 0.1) * (1 - pr(t, she, she + 0.15))}>
                    he
                  </Label>
                  <Label x={640} y={760} s={56} c={DARK.leela} p={popIn(t, she + 0.25)}>
                    she
                  </Label>
                </g>
                <Big t={t} a={tm} x={960} y={330} s={170} c={RED}>
                  720 × 2
                </Big>
              </World>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 12  1440 disasters. Take them away: 3600 peaceful photographs ... exactly one day. */
const S12: React.FC<T> = ({t}) => {
  const n1 = wd(12, 'thousand') - 0.2,
    di = wd(12, 'disasters'),
    tk = wd(12, 'Take'),
    aw = wd(12, 'away') + 0.05,
    th = wd(12, 'thousand', 2) - 0.1,
    pc = wd(12, 'peaceful'),
    two = wd(12, 'Two'),
    b = wd(12, 'Eleven') - 0.2,
    one = wd(12, 'one', 2) - 0.1;
  const g = cam(t, [[L(12) - 0.3, 1200, 620, 1.3], [n1 + 0.4, 1330, 620, 1.4], [tk, 960, 600, 1.01], [LE(12), 960, 600, 1]], [[aw + 0.95, 14]]),
    v = cam(t, [[b, 960, 560, 1.06], [one, 960, 540, 1.16], [LE(12) + 1.3, 960, 560, 1.15]]);
  const fall = pr(t, aw, aw + 0.95, ei),
    close = pr(t, th, th + 0.6, eio),
    p3 = {x: mix(dayX(2) + 12 * CW, 1660, eo(cl((t - aw) / 0.95))), y: mix(WY + 60 * CH, 1046, fall), s: mix(1, 0.36, fall)};
  const lab = [two, two + 0.25, wd(12, 'half')];
  const [hx, hy] = spot('tell', 860, 1080, 0.64, 640, 262),
    leaf = pr(t, one - 0.9, one + 0.2, lin);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="12"
        list={[
          {
            a: 0,
            C: () => (
              <World id="gallery" v={g}>
                {([0, 1, 2] as const).map((k) => (
                  <g key={k} transform={`translate(${k === 2 ? mix(dayX(3), dayX(2), close) : dayX(k)} ${WY})`}>
                    <Block i={k} glow={t > pc ? 0.85 * (1 - 0.4 * pr(t, pc + 0.5, pc + 1.2)) : 0} />
                  </g>
                ))}
                {t < aw + 0.95 ? (
                  <g transform={`translate(${p3.x} ${p3.y}) rotate(${mix(0, 7, fall) + Math.sin(fall * Math.PI) * 10}) scale(${p3.s}) translate(${-12 * CW} ${-60 * CH})`}>
                    <Block i={3} tint={0.5 * pr(t, n1, n1 + 0.4)} glow={t < tk ? pr(t, n1, n1 + 0.3) * 0.6 : 0} />
                    <Bow t={t} x={12 * CW} y={-6} s={1.5} p={popIn(t, n1 + 0.2)} />
                  </g>
                ) : (
                  <Fallen t={t} />
                )}
                <Poof t={t} a={aw + 0.95} x={1660} y={1046} r={110} n={14} c="#fff" />
                <Label x={dayX(2) + 12 * CW} y={640} s={100} c={RED} p={popIn(t, wd(12, 'forty') - 0.2) * (1 - pr(t, aw, aw + 0.2))}>
                  1440
                </Label>
                <Big t={t} a={tk - 0.1} x={640} y={196} s={100}>
                  5040 − 1440
                </Big>
                <Big t={t} a={th + 0.1} x={1340} y={196} s={108} c={GREEN}>
                  = 3600
                </Big>
                {['1 day', '2 days', '\u00bd'].map((q, j) => (
                  <Label key={q} x={dayX(j) + (j < 2 ? 12 : 6) * CW} y={640} s={74} p={popIn(t, lab[j])}>
                    {q}
                  </Label>
                ))}
              </World>
            ),
          },
          {
            a: b,
            k: 'photo',
            C: () => (
              <Terrace t={t} v={v} min={38} sunX={1380}>
                {X7.map((_, i) => (
                  <Chair key={i} t={t} x={510 + i * 150} y={900} s={0.62} />
                ))}
                <Fig t={t} id="devsulk" x={330} y={1012} k={0.52} mood="cross" lx={-0.7} />
                <Fig t={t} id="leelasulk" x={1600} y={1012} k={0.52} mood="cross" lx={0.7} />
                <Bag t={t} x={1430} y={1022} s={0.8} />
                <Fig t={t} id="tell" x={860} y={1080} k={0.64} mood={t > one + 0.4 ? 'worry' : t > one ? 'shock' : 'calm'} lx={t > one + 0.5 ? 0 : 0.8} ly={t > one - 0.8 && t < one ? -0.8 : 0.2} />
                {t > one - 0.9 && (
                  <g transform={`translate(${hx + (1 - leaf) * 150 * Math.sin(leaf * 11)} ${mix(-150, hy - 84, leaf)}) rotate(${(1 - leaf) * 26 * Math.cos(leaf * 11)})`}>
                    <rect x={-78} y={-88} width={156} height={172} rx={12} fill="#fff" stroke={INK} strokeWidth={5} />
                    <path d="M-78 -44V-76Q-78 -88 -66 -88H66Q78 -88 78 -76V-44Z" fill={RED} stroke={INK} strokeWidth={5} />
                    <Txt x={0} y={42} s={92} c={NAVY}>
                      1
                    </Txt>
                    <Txt x={0} y={74} s={30} c={NAVY}>
                      DAY
                    </Txt>
                  </g>
                )}
              </Terrace>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 13  We only need one. Somebody has to pick. */
const S13: React.FC<T> = ({t}) => {
  const one = wd(13, 'one'),
    b = wd(13, 'pick') - 0.35,
    se = wd(13, 'Seven') - 0.1,
    pk = wd(13, 'picking') - 0.1,
    c = wd(13, 'The') - 0.1,
    he = wd(13, 'hear') - 0.15;
  const v = cam(t, [[L(13) - 0.3, 960, 560, 1.12], [one, 930, 540, 1.2], [b, 960, 540, 1.1]]),
    w = cam(t, [[b, 960, 560, 1.05], [pk, 960, 520, 1.12], [c, 960, 510, 1.18]]),
    s = cam(t, [[c, 860, 640, 1.2], [he + 0.4, 860, 660, 1.5]]);
  const [hx, hy] = spot('tell', 480, 1230, 0.76, 640, 262),
    turn = mix(-1, 1, pr(t, he, he + 0.18, eio));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="13"
        list={[
          {
            a: 0,
            C: () => (
              <Terrace t={t} v={v} min={40} sunX={1090}>
                <Row t={t} s={0.6} y={910} x={(i) => 830 + i * 140} chairs={X7.map((_, i) => 830 + i * 140)} mood={(_, i) => (t > one ? (i % 2 ? 'hope' : 'sly') : 'calm')} lx={() => -0.8} />
                <Fig t={t} id="tell" x={480} y={1230} k={0.76} mood="smile" say={talk(t, L(13), one + 0.4) + talk(t, wd(13, 'Somebody'), wd(13, 'pick') + 0.4)} lx={0.7} />
                <Photo t={t} x={hx + 40} y={hy - 108 - hop(t, one, 40, 0.4)} s={0.86 * popIn(t, one - 0.15)} order={TRY[2]} glow={popIn(t, one)} />
              </Terrace>
            ),
          },
          {
            a: b,
            C: () => (
              <Terrace t={t} v={w} min={41} sunX={1520}>
                <Row
                  t={t}
                  mood={(_, i) => (t > pk ? (['cross', 'laugh', 'shock', 'cross', 'proud', 'joy', 'cross'] as Mood[])[i] : t > se ? 'joy' : 'hope')}
                  lx={(_, i) => (i % 2 ? -1 : 1)}
                  ly={() => -0.5}
                  say={(_, i) => (t > pk ? Math.max(0, sn(t, 0.9, i * 0.31)) : 0)}
                  up={(_, i) => (t > se ? Math.abs(sn(t, 0.8, i * 0.23)) * 26 : 0)}
                  tilt={(_, i) => (t > pk ? sn(t, 0.7, i * 0.4) * 4 : 0)}
                />
                {X7.map((x, i) => {
                  const p = popIn(t, se + i * 0.07);
                  return <Photo key={i} t={t} x={x + (t > pk ? sn(t, 0.62, i * 0.5) * 26 : 0)} y={mix(360, 316 + (i % 2) * 34, p) - (t > se ? Math.abs(sn(t, 0.8, i * 0.23)) * 26 : 0)} s={0.56 * p} a={(i - 3) * 2 + (t > pk ? sn(t, 0.62, i * 0.5 + 0.2) * 9 : 0)} order={TRY[i % 4]} />;
                })}
              </Terrace>
            ),
          },
          {
            a: c,
            k: 'slide',
            C: () => (
              <World id="shore" v={s}>
                <Shimmer t={t} y0={580} y1={900} x0={200} x1={1500} n={36} />
                <Sun t={t} x={1290} y={564 - sunUp(41)} r={52} min={41} />
                <Boat t={t} x={840} y={740} s={0.95} turn={turn} crab />
                {[0, 1, 2].map((i) => {
                  const p = (t * 0.9 + i / 3) % 1;
                  return <path key={i} d={`M${1420 - p * 260} ${600 - p * 40}q-40 70 0 ${140 + p * 80}`} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={Math.sin(p * Math.PI) * (t > c ? 0.95 : 0)} />;
                })}
              </World>
            ),
          },
        ]}
      />
      <Warm q={0.4} />
    </g>
  );
};

/* 14  Three people pick. A card for every possible team: 210. */
const PICKED: Who[] = ['kabir', 'anu', 'granny'];
const S14: React.FC<T> = ({t}) => {
  const th = wd(14, 'Three'),
    q = wd(14, 'which') - 0.05,
    b = wd(14, 'Grandfather') - 0.2,
    wr = wd(14, 'writes'),
    c = wd(14, 'team') + 0.55,
    n = [wd(14, 'first'), wd(14, 'second'), wd(14, 'third')],
    num = [wd(14, 'Seven') + 0.1, wd(14, 'six') - 0.05, wd(14, 'five') - 0.05],
    ten = wd(14, 'ten') - 0.1;
  const v = cam(t, [[L(14) - 0.3, 960, 540, 1.05], [q, 960, 550, 1.07], [b, 960, 555, 1.05]]),
    s = cam(t, [[b, 860, 520, 1.1], [c, 830, 510, 1.18]]),
    w = cam(t, [[c, 960, 680, 1.22], [n[2], 960, 670, 1.18], [ten, 960, 640, 1.1], [LE(14) + 0.8, 960, 640, 1.06]]);
  const spots = [0, 1, 2].map((k) => (t < q ? 3 + 3 * Math.sin(t * 2.1 + k * 2.1) : mix(3 + 3 * Math.sin(q * 2.1 + k * 2.1), [1, 3, 5][k], pr(t, q, q + 0.5))));
  const cx = (i: number) => 560 + i * 188;
  const [px, py] = spot('plan', 1180, 1230, 0.84, 300, 545);
  const spill = t > ten;
  const seven: Who[] = ['dev', 'kabir', 'grandpa', 'anu', 'leela', 'granny', 'rhea'];
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="14"
        list={[
          {
            a: 0,
            C: () => (
              <Terrace t={t} v={v} min={44} sunX={1124}>
                {t > th &&
                  spots.map((k, i) => (
                    <g key={i} opacity={popIn(t, th + i * 0.12)}>
                      <ellipse cx={cx(k)} cy={600} rx={165} ry={210} fill="url(#qHalo)" />
                      <ellipse cx={cx(k)} cy={600} rx={150} ry={190} fill="url(#qHalo)" />
                    </g>
                  ))}
                <Row
                  t={t}
                  s={0.82}
                  y={966}
                  x={cx}
                  chairs={X7.map((_, i) => cx(i))}
                  mood={(_, i) => (spots.some((k) => Math.abs(k - i) < 0.6) ? 'joy' : 'hope')}
                  up={(_, i) => 60 * Math.max(0, 1 - Math.min(...spots.map((k) => Math.abs(k - i))))}
                  tilt={(_, i) => {
                    const near = spots.reduce((m, k) => (Math.abs(k - i) < Math.abs(m - i) ? k : m), 9);
                    return cl(near - i, -1, 1) * 9;
                  }}
                  lx={(_, i) => cl(spots.reduce((m, k) => (Math.abs(k - i) < Math.abs(m - i) ? k : m), 9) - i, -1, 1)}
                />
                <Fig t={t} id="tell" x={280} y={1340} k={0.76} mood={t > q ? 'hope' : 'smile'} say={talk(t, th, wd(14, 'pick') + 0.4)} lx={0.7} />
                <Big t={t} a={th} x={1124} y={230} s={150} c={RED}>
                  {t > q + 0.1 ? '3 ?' : '3'}
                </Big>
              </Terrace>
            ),
          },
          {
            a: b,
            k: 'slide',
            C: () => (
              <World id="sunroom" v={s}>
                <Shimmer t={t} y0={560} y1={760} x0={590} x1={1330} n={16} o={0.5} />
                <Fig t={t} id="plan" x={1180} y={1230} k={0.84} mood="proud" lx={-0.5} ly={0.6} a={sn(t, 0.5) * 0.7} />
                {[...Array(12)].map((_, i) => {
                  const a = wr + i * 0.15,
                    p = cl((t - a) / 0.5);
                  if (t < a) return null;
                  return <Card key={i} t={t} x={mix(px, 610, p) + (i % 3) * 7 * p} y={mix(py - 40, 870 - i * 15, p) - Math.sin(p * Math.PI) * 260} s={0.95} a={mix(-60, ((i * 37) % 13) - 6, p)} ids={SIX(TEAMS[(i * 11) % 35])[i % 6]} />;
                })}
                <Pencil x={px - 24 + sn(t, 0.21) * 7} y={py + 6 + sn(t, 0.17) * 4} a={24 + sn(t, 0.21) * 8} l={34} s={1.4} />
              </World>
            ),
          },
          {
            a: c,
            k: 'iris',
            at: [760, 760],
            C: () => (
              <World id="tabletop" v={w}>
                {!spill && (
                  <g>
                    <Card t={t} x={960} y={790} s={1.9} ids={PICKED.map((p, i) => (t > n[i] + 0.35 ? p : null))} />
                    {seven.map((p, i) => {
                      const k = PICKED.indexOf(p),
                        a = k < 0 ? 1e9 : n[k],
                        m = pr(t, a, a + 0.36),
                        slotX = 960 + (-62 + k * 61) * 1.9;
                      if (m >= 1) return null;
                      return <Peg key={p} t={t} id={p} x={mix(480 + i * 160, slotX, m)} y={mix(625, 890, m) - Math.sin(m * Math.PI) * 80 - hop(t, num.find((z, j) => t >= z && (j === 2 || t < num[j + 1])) ?? 1e9, 26, 0.3)} s={mix(1.05, 1.75, m)} mood={k >= 0 && t > a - 0.3 ? 'joy' : 'smile'} />;
                    })}
                  </g>
                )}
                {spill &&
                  [...Array(210)].map((_, i) => {
                    const a = ten + rnd(i * 11) * 0.4,
                      p = eo(cl((t - a) / 0.5)),
                      q1 = i % 30,
                      r1 = Math.floor(i / 30);
                    return <Mini key={i} x={mix(960, 366 + q1 * 41 + (rnd(i) - 0.5) * 12, p)} y={mix(790, 566 + r1 * 66 + (rnd(i * 3) - 0.5) * 18, p) - Math.sin(p * Math.PI) * 160 * rnd(i * 13)} s={0.92} a={(rnd(i * 7) - 0.5) * 50 * p} ids={SIX(TEAMS[Math.floor(i / 6)])[i % 6]} />;
                  })}
                {[7, 6, 5].map((k, i) => (
                  <g key={k}>
                    <Big t={t} a={num[i]} x={540 + i * 220} y={360} s={150} c={RED}>
                      {String(k)}
                    </Big>
                    {i > 0 && t > num[i] && (
                      <Txt x={430 + i * 220} y={384} s={80} c={NAVY}>
                        ×
                      </Txt>
                    )}
                  </g>
                ))}
                <Big t={t} a={ten - 0.1} x={1370} y={360} s={150} c={RED}>
                  = 210
                </Big>
              </World>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 15  On three chairs, a new order is a new photograph. In a team, it is the same team. */
const S15: React.FC<T> = ({t}) => {
  const A = [L(15), wd(15, 'Anu'), wd(15, 'Grandmother')],
    B = [wd(15, 'Anu', 2), wd(15, 'Grandmother', 2), wd(15, 'Kabir', 2)],
    wait = wd(15, 'Wait') - 0.05,
    b = wd(15, 'On') + 0.25,
    od = wd(15, 'new') - 0.1,
    nw = wd(15, 'new', 2) - 0.05,
    c = wd(15, 'In') - 0.05,
    o2 = wd(15, 'new', 3) - 0.1,
    sa = wd(15, 'same') - 0.1;
  const v = cam(t, [[L(15) - 0.3, 600, 760, 1.55], [A[2] + 0.4, 640, 750, 1.5], [B[0] + 0.3, 800, 720, 1.35], [B[2] + 0.2, 820, 700, 1.3], [wait, 900, 540, 1.06], [b, 910, 540, 1.1]]),
    w = cam(t, [[b, 1040, 580, 1.1], [c, 1000, 560, 1.04]]),
    s = cam(t, [[c, 960, 560, 1.04], [LE(15) + 0.8, 960, 540, 1.16]]);
  const m = pr(t, od, od + 0.65),
    q = pr(t, o2, o2 + 0.7);
  const seat = (from: number, to: number) => mix(from, to, m);
  const lift = Math.sin(m * Math.PI);
  const team: {id: Pose; from: number; to: number; y: number; k: number}[] = [
    {id: 'kabir', from: 0, to: 2, y: 1390, k: 0.8},
    {id: 'granny', from: 2, to: 1, y: 1390, k: 0.8},
    {id: 'anu', from: 1, to: 0, y: 1230, k: 0.8},
  ];
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="15"
        list={[
          {
            a: 0,
            C: () => (
              <World id="tabletop" v={v}>
                <clipPath id="beh15">
                  <path d="M0 -60H1920V510H1182V760H0Z" />
                </clipPath>
                <Card t={t} x={560} y={770} s={1.55} a={-4} ids={(['kabir', 'anu', 'granny'] as Who[]).map((k, i) => (t > A[i] - 0.05 ? k : null))} glow={t > wait ? 0.6 : 0} />
                <Card t={t} x={1000} y={760 - hop(t, wait, 30, 0.4)} s={1.55 * popIn(t, B[0] - 0.3)} a={4} ids={(['anu', 'granny', 'kabir'] as Who[]).map((k, i) => (t > B[i] - 0.05 ? k : null))} glow={t > wait ? 0.6 : 0} />
                {t > wait - 0.5 && (
                  <g clipPath="url(#beh15)">
                    <Fig t={t} id="reach" x={1200} y={mix(1500, 1180, popIn(t, wait - 0.45, 0.45))} k={0.75} mood="shock" lx={-0.8} ly={0.8} />
                  </g>
                )}
                <Big t={t} a={wait + 0.05} x={780} y={440} s={150} c={ORANGE}>
                  = ?
                </Big>
              </World>
            ),
          },
          {
            a: b,
            C: () => (
              <Terrace t={t} v={w} min={46} sunX={700}>
                <path d="M-60 130Q560 250 2000 60" fill="none" stroke={INK} strokeWidth={5} />
                <Photo t={t} x={380} y={300} s={1.3} a={-3} order={['kabir', 'anu', 'granny']} />
                <Photo t={t} x={800} y={mix(-200, 306, pr(t, nw, nw + 0.4, back))} s={1.3} a={3} order={['anu', 'granny', 'kabir']} glow={popIn(t, nw + 0.2)} />
                {[380, 800].map((x, i) => (
                  <rect key={x} x={x - 9} y={158 + i * 6} width={18} height={52} rx={6} fill={ORANGE} stroke={INK} strokeWidth={4} opacity={i && t < nw + 0.35 ? 0 : 1} />
                ))}
                {[1150, 1380, 1610].map((x) => (
                  <Chair key={x} t={t} x={x} y={FLOOR} />
                ))}
                <Sit t={t} id="granny" x={seat(1610, 1380)} y={FLOOR} up={lift * 60} chair={false} mood="smile" lx={-0.4} />
                <Sit t={t} id="anu" x={seat(1380, 1150)} y={FLOOR} up={lift * 130} chair={false} mood="joy" />
                <Sit t={t} id="kabir" x={seat(1150, 1610)} y={FLOOR} up={lift * 270} chair={false} mood="joy" />
              </Terrace>
            ),
          },
          {
            a: c,
            k: 'slide',
            C: () => (
              <World id="sunroom_blur" v={s}>
                <Rays x={960} y={560} n={16} r={1300} c="#ffffff" o={0.35} a={t * 6} />
                <g fill="none" transform={`rotate(${t * 16} 960 600)`}>
                  <circle cx={960} cy={600} r={440} stroke="#fff" strokeWidth={44} />
                  {(['kabir', 'anu', 'granny'] as Who[]).map((k, i) => (
                    <circle key={k} cx={960} cy={600} r={440} stroke={COL[k]} strokeWidth={26} strokeDasharray="860 1905" strokeDashoffset={-i * 921.5} strokeLinecap="round" />
                  ))}
                </g>
                {team.map(({id, from, to, y, k}, i) => (
                  <Fig key={id} t={t} id={id} x={650 + mix(from, to, q) * 310} y={y - Math.sin(q * Math.PI) * (i - 1) * 60 - hop(t, sa, 40, 0.4)} k={k} mood={id === 'granny' ? 'smile' : 'joy'} a={(mix(from, to, q) - 1) * -5} />
                ))}
                <Label x={960} y={205} s={76} c={RED} p={popIn(t, sa)}>
                  same team
                </Label>
              </World>
            ),
          },
        ]}
      />
      <Flash t={t} a={nw - 0.1} />
    </g>
  );
};

/* 16  Six orders for every team. Divide by six: thirty-five. */
const CLX = (i: number) => 960 + (Math.floor(i / 5) - 3) * 172,
  CLY = (i: number) => 584 + (i % 5) * 92;
const S16: React.FC<T> = ({t}) => {
  const b = wd(16, 'he') - 0.1,
    c = wd(16, 'written') + 0.1,
    ev = wd(16, 'every'),
    sx = wd(16, 'six', 2),
    dv = wd(16, 'Divide'),
    be = wd(16, 'become') - 0.2,
    tf = wd(16, 'thirty-five');
  const v = cam(t, [[L(16) - 0.3, 960, 700, 1.3], [wd(16, 'orders') - 0.2, 960, 640, 1.12], [b, 960, 630, 1.16]]),
    s = cam(t, [[b, 900, 440, 1.45], [c, 900, 440, 1.52]]),
    w = cam(t, [[c, 760, 740, 1.55], [sx, 960, 720, 1.42], [dv, 960, 690, 1.32], [LE(16) + 0.7, 960, 680, 1.28]]);
  const six = SIX(['kabir', 'anu', 'granny']);
  const [px, py] = spot('plan', 1010, 1230, 0.84, 45, 185);
  const wave = Math.sin(cl((t - ev) / 0.9) * Math.PI);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="16"
        list={[
          {
            a: 0,
            C: () => (
              <World id="tabletop" v={v}>
                {six.map((ids, i) => {
                  const a = L(16) + 0.1 + i * 0.27,
                    p = i === 0 ? 1 : pr(t, a, a + 0.4, back),
                    x = 600 + (i % 3) * 360,
                    y = 650 + Math.floor(i / 3) * 210;
                  return i > 0 && t < a ? null : <Card key={i} t={t} x={mix(600, x, p)} y={mix(650, y, p)} s={1.35} a={(i % 3) * 2 - 2} ids={ids} />;
                })}
                <Big t={t} a={wd(16, 'three', 2) - 0.05} x={780} y={330} s={170} c={RED}>
                  3!
                </Big>
                <Big t={t} a={wd(16, 'six') - 0.05} x={1130} y={330} s={170} c={RED}>
                  = 6
                </Big>
              </World>
            ),
          },
          {
            a: b,
            C: () => (
              <World id="sunroom" v={s}>
                <Shimmer t={t} y0={560} y1={760} x0={590} x1={1330} n={16} o={0.5} />
                <Fig t={t} id="plan" x={1010} y={1230} k={0.84} mood={t > b + 0.5 ? 'worry' : 'shock'} lx={-1} ly={0.1} />
                <Pencil x={px - 6} y={py + 6} a={180} l={8} s={1.7} />
              </World>
            ),
          },
          {
            a: c,
            k: 'slide',
            C: () => (
              <World id="tabletop" v={w}>
                {TEAMS.map((team, i) => {
                  const a = dv + 0.1 + (i % 5) * 0.05 + Math.floor(i / 5) * 0.06,
                    p = pr(t, a, a + 0.45, eio),
                    glow = Math.max(0, 1 - Math.abs((t - ev) * 9 - i * 0.28) / 1.6) + (t > sx && t < dv ? 0.55 + 0.45 * sn(t, 0.8) : 0);
                  return (
                    <g key={i}>
                      {glow > 0.02 && p < 1 && <rect x={CLX(i) - 82} y={CLY(i) - 20} width={164} height={40} rx={10} fill="#ffb52e" opacity={cl(glow) * (1 - p)} />}
                      {SIX(team).map((ids, j) => (p >= 1 && j ? null : <Mini key={j} x={CLX(i) + (j - 2.5) * 26.6 * (1 - p)} y={CLY(i)} s={mix(0.56, 1.9, pr(t, a + 0.3, a + 0.65, back))} ids={p > 0.9 ? team : ids} />))}
                    </g>
                  );
                })}
                <Big t={t} a={wd(16, 'six', 2) - 0.1} b={dv - 0.05} x={960} y={420} s={110} c={ORANGE}>
                  × 6 each
                </Big>
                <Big t={t} a={dv} x={780} y={420} s={110}>
                  210 ÷ 6
                </Big>
                <Big t={t} a={be + 0.3} x={1240} y={420} s={118} c={RED}>
                  = 35
                </Big>
                {t > be && (
                  <Crab t={t} x={mix(1800, 1600, pr(t, be, tf, lin))} y={1010} s={0.95} go={t < tf ? 1 : 0} look={-1} mood="joy" claw={0.4}>
                    <path d="M-44 -78Q0 -92 44 -78L0 -132Z" fill="#fffdf6" stroke={INK} strokeWidth={3.4} />
                    <path d="M-16 -88V-108M0 -90V-122M16 -88V-108" stroke={RED} strokeWidth={7} />
                  </Crab>
                )}
              </World>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 17  A row is a permutation. A team is a combination. Let two people swap. */
const RING: [number, number][] = [[0, -92], [-128, 78], [128, 78]];
const Ring: React.FC<{t: number; x: number; y: number; s?: number; ids: Who[]; p?: number; mood?: PMood; lean?: number; k?: number}> = ({t, x, y, s = 1, ids, p = 0, mood = 'smile', lean = 0, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={5} cy={6} rx={270} ry={238} fill="none" stroke="#fff6e0" strokeWidth={18} />
    <ellipse rx={270} ry={238} fill="#fffaf0" fillOpacity={0.6} stroke={ORANGE} strokeWidth={14} strokeDasharray={`${1640 * k} 1640`} />
    {[0, 1, 2].map((slot) => {
      // p counts swaps: 0 to 1 moves the first and the last one into each other's place
      const f = p % 1,
        done = Math.floor(p) % 2,
        from = done ? 2 - slot : slot,
        to = done ? slot : 2 - slot,
        m = slot === 1 ? 0 : f,
        X = mix(RING[from][0], RING[to][0], m),
        Y = mix(RING[from][1], RING[to][1], m);
      return {slot, X: X + (slot === 1 ? 0 : (slot ? 60 : -60) * Math.sin(m * Math.PI)), Y};
    })
      .sort((a, b) => a.Y - b.Y)
      .map(({slot, X, Y}) => (
        <Peg key={slot} t={t} id={ids[slot]} x={X} y={Y + 70} s={1.55 * (1 + lean * 0.12)} mood={mood} />
      ))}
  </g>
);
const S17: React.FC<T> = ({t}) => {
  const no = wd(17, 'not'),
    co = wd(17, 'combination') - 0.1,
    b = wd(17, 'A', 3) - 0.1,
    pe = wd(17, 'permutation') - 0.1,
    te = wd(17, 'team'),
    c2 = wd(17, 'combination', 2) - 0.1,
    c = wd(17, 'Not', 2) - 0.2,
    sw = wd(17, 'swap') - 0.05,
    ch = wd(17, 'changed'),
    ans = ch + 0.45;
  const v = cam(t, [[L(17) - 0.3, 880, 640, 1.4], [no, 880, 610, 1.15], [b, 880, 590, 1.18]]),
    w = cam(t, [[b, 700, 660, 1.35], [te - 0.35, 740, 650, 1.32], [te + 0.25, 1010, 650, 1.1], [c, 1010, 645, 1.08]]),
    s = cam(t, [[c, 960, 560, 1.05], [sw, 960, 560, 1.07], [LE(17) + 1.3, 960, 560, 1.06]]);
  const p = pr(t, wd(17, 'order') - 0.1, wd(17, 'order') + 0.5) + pr(t, no, no + 0.6),
    f = pr(t, sw, sw + 0.65),
    lean = pr(t, ch, ch + 0.4, back);
  const ids: Who[] = ['kabir', 'anu', 'granny'];
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="17"
        list={[
          {
            a: 0,
            C: () => (
              <World id="sand" v={v}>
                <Ring t={t} x={880} y={700} s={1.05} ids={ids} p={p} k={pr(t, L(17) - 0.3, L(17) + 0.7)} />
                <Label x={880} y={388} s={52} c={NAVY} p={popIn(t, no) * (1 - pr(t, co - 0.1, co))}>
                  order does not matter
                </Label>
                <Big t={t} a={co} x={880} y={372} s={130} c={ORANGE}>
                  COMBINATION
                </Big>
              </World>
            ),
          },
          {
            a: b,
            k: 'slide',
            C: () => (
              <World id="tabletop" v={w}>
                {HUTS.map((q, i) => (
                  <g key={q}>
                    <PegChair x={330 + i * 118} y={860 - hop(t, wd(17, 'row') + i * 0.05, 40, 0.3)} s={1.05} />
                    <Peg t={t} id={q} x={330 + i * 118} y={814 - hop(t, wd(17, 'row') + i * 0.05, 40, 0.3)} s={1.12} mood="smile" />
                  </g>
                ))}
                <Big t={t} a={pe} x={664} y={575} s={84} c={RED}>
                  PERMUTATION
                </Big>
                <Ring t={t} x={1400} y={790} s={0.76} ids={ids} k={pr(t, te - 0.2, te + 0.4)} />
                <Big t={t} a={c2} x={1400} y={540} s={84} c={ORANGE}>
                  COMBINATION
                </Big>
              </World>
            ),
          },
          {
            a: c,
            C: () => (
              <World id="sunroom" v={s}>
                <Shimmer t={t} y0={560} y1={760} x0={590} x1={1330} n={16} o={0.5} />
                <Fig t={t} id="tell" x={985} y={1250} k={0.72} mood={t > ch ? 'hope' : 'smile'} lx={t > sw ? (sn(t, 1.6) > 0 ? 0.9 : -0.9) : 0.3} />
                {[0, 1].map((side) => {
                  const p1 = popIn(t, c + 0.05 + side * 0.12, 0.45);
                  return (
                    <g key={side} transform={`translate(${side ? 1486 : 440} 600) scale(${p1})`}>
                      <rect x={-318} y={-262} width={650} height={540} rx={34} fill="#6a5868" opacity={0.22} />
                      <rect x={-325} y={-270} width={650} height={540} rx={34} fill={side ? '#ffe9cf' : '#d9effa'} stroke="#fff" strokeWidth={14} />
                      <rect x={-332} y={-277} width={664} height={554} rx={40} fill="none" stroke={INK} strokeWidth={4} />
                      <Txt x={0} y={-196} s={56} c={side ? ORANGE : RED}>
                        {side ? 'TEAM' : 'ROW'}
                      </Txt>
                      {side ? (
                        <Ring t={t} x={0} y={6} s={0.7} ids={ids} p={Math.min(f, 0.9999) + (f >= 1 ? 0.0001 : 0)} mood={t > ch ? 'calm' : 'smile'} lean={lean} />
                      ) : (
                        <g>
                          {[-190, 0, 190].map((x) => (
                            <PegChair key={x} x={x} y={150} s={1.6} />
                          ))}
                          <Peg t={t} id="granny" x={mix(190, -190, f)} y={86 - Math.sin(f * Math.PI) * 30} s={1.55 * (1 + lean * 0.12)} mood={t > ch ? 'calm' : 'smile'} />
                          <Peg t={t} id="anu" x={0} y={86} s={1.55 * (1 + lean * 0.12)} mood={t > ch ? 'calm' : 'smile'} />
                          <Peg t={t} id="kabir" x={mix(-190, 190, f)} y={86 - Math.sin(f * Math.PI) * 130} s={1.55 * (1 + lean * 0.12)} mood={t > ch ? 'calm' : 'smile'} />
                        </g>
                      )}
                      <Label x={0} y={226} s={43} c={side ? ORANGE : RED} p={popIn(t, ans + side * 0.3)}>
                        {side ? 'no: same team' : 'yes: new photograph'}
                      </Label>
                    </g>
                  );
                })}
              </World>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 18  Thirty-five cards in a hat. Only five have both Dev and Leela. One in seven. */
const FIVE = TEAMS.slice(30);
const DRAWN: Who[] = ['dev', 'leela', 'anu'];
const S18: React.FC<T> = ({t}) => {
  const hat = wd(18, 'hat'),
    fv = wd(18, 'five') - 0.1,
    b = wd(18, 'Tara') - 0.15,
    pu = wd(18, 'pulls'),
    out = wd(18, 'out') - 0.3,
    c = wd(18, 'Dev', 2) - 0.1,
    le = wd(18, 'Leela', 2) - 0.1,
    an = wd(18, 'Anu') - 0.15,
    d = wd(18, 'What') - 0.1,
    chn = wd(18, 'chances'),
    on = wd(18, 'One', 2) - 0.05,
    sv = wd(18, 'seven') - 0.05,
    e = wd(18, 'Better') - 0.15,
    lk = wd(18, 'look');
  const v = cam(t, [[L(18) - 0.3, 960, 640, 1.08], [hat, 960, 700, 1.3], [fv + 0.5, 960, 620, 1.08], [b, 960, 600, 1.12]]),
    w = cam(t, [[b, 1000, 520, 1.08], [out + 0.4, 960, 480, 1.2], [c, 940, 480, 1.25]]),
    g = cam(t, [[d, 960, 700, 1.4], [on, 960, 690, 1.25], [e, 960, 690, 1.22]]),
    z = cam(t, [[e, 980, 540, 1.05], [lk - 0.2, 980, 550, 1.1], [lk + 0.4, 1040, 530, 1.4], [LE(18) + 1, 1045, 530, 1.45]]);
  const rise = pr(t, out, out + 0.45, back),
    dip = pr(t, b, pu, eio);
  const RX = 1149,
    RY = mix(1000, 1155, dip) - rise * 150,
    [hx, hy] = spot('reach', RX, RY, 0.75, 70, 590);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="18"
        list={[
          {
            a: 0,
            C: () => (
              <World id="tabletop" v={v}>
                <Hat x={960} y={880} s={1.05} part="back" />
                {FIVE.map((ids, i) => {
                  const p = pr(t, fv + i * 0.08, fv + 0.45 + i * 0.08, back);
                  return t < fv + i * 0.08 ? null : <Card key={i} t={t} x={960 + (i - 2) * 285 * p} y={mix(760, 400 + Math.abs(i - 2) * 34, p)} s={mix(0.5, 1.15, p)} a={(i - 2) * 7 * p} ids={ids} glow={popIn(t, fv + 0.5)} />;
                })}
                {TEAMS.map((ids, i) => {
                  const a = L(18) - 0.25 + i * 0.045,
                    p = cl((t - a) / 0.55);
                  return p >= 1 ? null : <Mini key={i} x={mix(i % 7 < 4 ? 330 + (i % 7) * 100 : 1290 + ((i % 7) - 4) * 100, 960 + (rnd(i) - 0.5) * 130, eio(p))} y={mix(570 + Math.floor(i / 7) * 84, 735, p * p) - Math.sin(p * Math.PI) * 320} s={1.7} a={p * 300 * (rnd(i * 5) - 0.5)} ids={ids} />;
                })}
                <Hat x={960} y={880 + 8 * Math.abs(sn(t, 0.32)) * (t < hat + 0.4 ? 1 : 0)} s={1.05} part="front" />
                <Label x={960} y={850} s={70} c={RED} p={popIn(t, wd(18, 'Thirty-five') + 0.1) * (1 - pr(t, fv - 0.1, fv + 0.1))}>
                  35
                </Label>
                <Label x={960} y={850} s={70} c={RED} p={popIn(t, fv + 0.1)}>
                  5
                </Label>
              </World>
            ),
          },
          {
            a: b,
            C: () => (
              <World id="tabletop" v={w}>
                <Hat x={960} y={800} s={1.05} part="back" />
                <clipPath id="beh18">
                  <path d={`M0 -60H1920V510H1131V740H0Z`} />
                </clipPath>
                {t > out - 0.1 && <Card t={t} x={hx - 10} y={hy + 74} s={1.2} a={-5} ids={DRAWN} fold={1} />}
                <g clipPath="url(#beh18)">
                  <Fig t={t} id="reach" x={RX} y={RY} k={0.75} mood={t > out + 0.4 ? 'hope' : 'sly'} lx={t > out + 0.2 ? -0.6 : 0.6} ly={t > out + 0.2 ? 0.6 : -0.9} />
                </g>
                {t < out && <Hat x={960 + (t > pu ? sn(t, 0.24) * 8 : 0)} y={800} s={1.05} part="front" />}
                {t >= out && <Hat x={960} y={800} s={1.05} part="front" />}
              </World>
            ),
          },
          {
            a: c,
            C: () => {
              const v1 = cam(t, [[c, 960, 540, 1.05], [d, 960, 540, 1.12]]);
              const bang = popIn(t, le, 0.3);
              return (
                <g>
                  <World id="terrace_blur" v={v1}>
                    <Fig t={t} id="devsulk" x={mix(960, 560, bang)} y={1330} k={0.86} mood="shock" lx={t > an ? 0.9 : 0} ly={t > an ? 0.6 : 0} a={-2} />
                  </World>
                  {t > le - 0.02 && (
                    <g transform={`translate(${(1 - bang) * 900} 0)`}>
                      <clipPath id="half18">
                        <path d="M1010 0H1960V1080H900Z" />
                      </clipPath>
                      <g clipPath="url(#half18)">
                        <World id="sunroom_blur" v={v1}>
                          <Fig t={t} id="leelasulk" x={1390} y={1330} k={0.86} mood="shock" lx={t > an ? -0.9 : 0} ly={t > an ? 0.6 : 0} a={2} />
                        </World>
                      </g>
                      <path d="M1010 0L900 1080" stroke="#fff" strokeWidth={20} />
                    </g>
                  )}
                  {t > an && <Fig t={t} id="anu" x={960} y={mix(1900, 1440, popIn(t, an))} k={0.86} mood="laugh" a={sn(t, 0.6) * 3} />}
                </g>
              );
            },
          },
          {
            a: d,
            k: 'photo',
            C: () => (
              <World id="tabletop" v={g}>
                {TEAMS.map((ids, i) => {
                  const lit = i >= 30 ? popIn(t, on + (i - 30) * 0.05) : 0;
                  return <Mini key={i} x={CLX(i)} y={CLY(i) - hop(t, i >= 30 ? on + (i - 30) * 0.05 : 1e9, 16, 0.3)} s={1.9 * popIn(t, d + (i % 5) * 0.03 + Math.floor(i / 5) * 0.03) * (1 + lit * 0.12)} ids={ids} glow={lit} />;
                })}
                <Big t={t} a={chn - 0.1} b={sv - 0.02} x={960} y={420} s={110}>
                  5 of 35
                </Big>
                <Big t={t} a={sv} x={960} y={420} s={130} c={RED}>
                  1 in 7
                </Big>
              </World>
            ),
          },
          {
            a: e,
            C: () => (
              <Terrace t={t} v={z} min={50} soft>
                <Fig t={t} id="reach" x={1200} y={1230} k={0.8} mood="sly" lx={t > lk ? 0.7 : -0.6} ly={t > lk ? -0.8 : 0.4} />
                <Card t={t} x={850} y={770} s={1.8} a={-4 + sn(t, 2.2)} ids={DRAWN} fold={1.5} />
                {t > lk && (
                  <g transform="translate(1012 652)" stroke={ORANGE} strokeWidth={9} strokeLinecap="round">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <path key={i} d="M0 -34V-62" transform={`rotate(${-50 + i * 40}) scale(${popIn(t, lk + i * 0.04)})`} />
                    ))}
                  </g>
                )}
              </Terrace>
            ),
          },
        ]}
      />
    </g>
  );
};

/* the door of the boathouse: two halves; up = how far the upper half is open (0 shut) */
const DoorHalf: React.FC<{y: number; h: number; open: number}> = ({y, h, open}) => (
  <g transform={`translate(1164 ${y}) scale(${1 - open * 0.9} 1) skewY(${-open * 9})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-411} width={411} height={h} fill="#39a5b8" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path key={i} d={`M${-411 + i * 68.5} 0V${h}`} strokeWidth={2.4} stroke="#1f7f92" />
    ))}
    <rect x={-411} width={411} height={26} fill="#57c0d0" />
    <rect x={-411} y={h - 26} width={411} height={26} fill="#57c0d0" />
    <path d={`M-396 ${h - 30}L-14 30`} stroke="#1f7f92" strokeWidth={26} opacity={0.35} />
    <circle cx={-382} cy={h / 2} r={11} fill="#ffe08a" />
  </g>
);
/* 19  The door closes. It is quiet, which is worse. Then Uncle Dev comes out with his lunch box. */
const S19: React.FC<T> = ({t}) => {
  const into = wd(19, 'three'),
    cls = wd(19, 'door') + 0.05,
    b = wd(19, 'It') - 0.1,
    qu = wd(19, 'quiet'),
    c = wd(19, 'Then') - 0.15,
    co = wd(19, 'comes') - 0.3,
    lu = wd(19, 'lunch') - 0.2,
    em = wd(19, 'empty') - 0.25;
  const v = cam(
    t,
    [[L(19) - 0.3, 960, 600, 1.06], [cls, 960, 600, 1.16], [b, 930, 620, 1.25], [qu, 850, 640, 1.38], [c, 850, 640, 1.42], [co, 960, 600, 1.35], [em, 960, 590, 1.5], [LE(19) + 0.8, 960, 580, 1.56]],
    [[cls + 0.35, 9], [em, 4]],
  );
  const open = t < cls ? 1 : t < c + 0.2 ? 1 - pr(t, cls, cls + 0.35, ei) : pr(t, c + 0.2, c + 0.7, back),
    lid = pr(t, em, em + 0.4, back),
    pop = (a: number) => 1 - popIn(t, a, 0.45),
    after = t > c;
  const min = after ? 54 : t > b ? 51 + 3 * pr(t, b + 0.2, c - 0.2, lin) : 51;
  const box = pr(t, lu, lu + 0.45, back);
  return (
    <g>
      <Paint />
      <World id="boathouse" v={v}>
        <Sun t={t} x={545} y={356} r={50} min={min} />
        <clipPath id="doorway">
          <rect x={753} y={340} width={411} height={502} />
        </clipPath>
        <g clipPath="url(#doorway)">
          {after && <ellipse cx={960} cy={560} rx={330} ry={300} fill="url(#qHalo)" />}
          {t > em && <Rays x={950} y={530} n={12} r={420} c="#fff3b0" o={0.7 * pr(t, em, em + 0.4)} a={t * 12} />}
          <Fig t={t} id="leela" x={1088} y={842 + 520 * pop(into + 0.2)} k={0.34} mood={after ? 'smile' : 'cross'} lx={after ? -0.6 : 0.9} ly={after ? 0.5 : 0} />
          <Fig t={t} id="dev" x={mix(836, 926, pr(t, co, co + 0.5))} y={842 + 520 * pop(into)} k={mix(0.34, 0.36, pr(t, co, co + 0.5))} mood={after ? 'smile' : 'cross'} lx={after ? (t > em ? 0.2 : 0) : -0.9} ly={t > em ? 0.8 : 0} />
          <Fig t={t} id="anu" x={after ? 800 : 962} y={782 + 420 * pop(into + 0.4) - Math.abs(sn(t, 1.6)) * 6} k={0.34} mood={after ? 'laugh' : 'hope'} lx={after ? 0.8 : sn(t, 1.2)} />
        </g>
        <DoorHalf y={592} h={250} open={0} />
        {open < 0.99 || t > cls ? <DoorHalf y={340} h={250} open={cl(open)} /> : <DoorHalf y={340} h={250} open={1} />}
        {box > 0 && (
          <g transform={`translate(0 ${(1 - box) * 120})`} opacity={cl(box * 3)}>
            <LunchBox t={t} x={950} y={602} s={0.78} lid={lid} sweets shine={t < em ? 0.9 : 0} />
          </g>
        )}
        {t > em && <Sparks t={t} n={14} x={780} y={400} w={340} h={200} c="#fff" r={12} />}
        <Bag t={t} x={1250} y={926} s={0.72} flat={after ? 1 : 0} />
        {t > b && <Crab t={t} x={mix(520, 716, pr(t, b, qu, lin))} y={930} s={1} go={t < qu ? 1 : 0} look={1} a={t > qu ? 12 : 0} mood={after ? 'joy' : 'wow'} claw={t > qu && !after ? 1 : 0.2} />}
      </World>
      <Warm q={0.62} />
    </g>
  );
};

/* 20  "We two sit together." A disaster! But Tara has already counted those: 1440. */
const S20: React.FC<T> = ({t}) => {
  const tg = wd(20, 'together'),
    b = wd(20, 'Together', 2) - 0.1,
    di = wd(20, 'disaster') - 0.1,
    c = wd(20, 'But') - 0.15,
    cn = wd(20, 'counted') - 0.35,
    num = wd(20, 'one') + 0.1;
  const v = cam(t, [[L(20) - 0.3, 960, 560, 1.4], [tg, 960, 530, 1.55], [b, 960, 530, 1.58]]),
    w = cam(t, [[b, 960, 560, 1.05], [di, 960, 540, 1.08], [c, 960, 540, 1.16]], [[di, 16]]),
    g = cam(t, [[c, 1240, 640, 1.3], [cn + 0.2, 960, 610, 1.01], [LE(20) + 0.7, 960, 605, 1]], [[cn + 1, 12]]);
  const nod = Math.sin(cl((t - tg) / 0.5) * Math.PI) * 14;
  const up = pr(t, cn, cn + 0.35, eio),
    fly = pr(t, cn + 0.3, cn + 1, eio);
  const five: [Pose, number, number][] = [['granny', 330, 1240], ['kabir', 640, 1300], ['rhea', 950, 1270], ['grandpa', 1270, 1300], ['anu', 1580, 1130]];
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="20"
        list={[
          {
            a: 0,
            C: () => (
              <World id="boathouse" v={v}>
                <clipPath id="doorway2">
                  <rect x={753} y={300} width={411} height={542} />
                </clipPath>
                <g clipPath="url(#doorway2)">
                  <ellipse cx={960} cy={560} rx={330} ry={300} fill="url(#qHalo)" />
                  <Fig t={t} id="dev" x={878} y={842 + nod} k={0.36} mood="smile" lx={0.6} a={1.5} />
                  <Fig t={t} id="leela" x={1036} y={842 + nod} k={0.36} mood="smile" say={talk(t, L(20), tg + 0.55)} lx={-0.2} a={-1.5} />
                </g>
                <DoorHalf y={592} h={250} open={0} />
                <DoorHalf y={340} h={250} open={1} />
                <LunchBox t={t} x={960} y={600} s={0.7} shine={0.8} />
                <Bag t={t} x={1250} y={926} s={0.72} flat={1} />
              </World>
            ),
          },
          {
            a: b,
            C: () => (
              <Terrace t={t} v={w} min={54} soft>
                {five.map(([id, x, y], i) => (
                  <Fig key={id} t={t} id={id} x={x} y={y + 30 * pr(t, di, di + 0.2, back)} k={0.72} mood={t > di ? 'shock' : 'worry'} lx={cl((2 - i) * 0.4, -1, 1)} a={t > di ? (i - 2) * 1.5 : 0} />
                ))}
                {[0, 1].map((k) => (
                  <Pencil key={k} x={1425 + (k ? 1 : -1) * cl((t - di) * 3) * 46} y={600 + (k ? -40 : 0) + cl(t - di, 0, 2) ** 2 * 900} a={18 + (k ? 1 : -1) * cl((t - di) * 2) * 60} l={k ? 10 : 18} s={2} />
                ))}
              </Terrace>
            ),
          },
          {
            a: c,
            k: 'slide',
            C: () => (
              <World id="gallery" v={g}>
                {([0, 1, 2] as const).map((k) => (
                  <g key={k} transform={`translate(${dayX(k) - hop(t, cn + 0.3 + k * 0.05, 16, 0.4)} ${WY})`}>
                    <Block i={k} />
                  </g>
                ))}
                <Fallen t={t} x={mix(1660, 1384 + 12 * CW, fly)} y={mix(1046 - hop(t, cn, 60, 0.35), WY + 60 * CH, fly) - Math.sin(fly * Math.PI) * 60} s={mix(0.36, 1, fly)} a={mix(7 * (1 - up), 0, fly)} glow={popIn(t, cn + 1)} />
                <Fig t={t} id="tell" x={1010} y={1330} k={0.56} mood={t > cn + 0.9 ? 'joy' : 'smile'} lx={0.8} ly={t > cn ? -0.3 : 0.4} />
                <Label x={1384 + 12 * CW} y={640} s={100} c={RED} p={popIn(t, num)}>
                  1440
                </Label>
                <Confetti t={t} a={num + 0.1} x={1630} y={500} n={40} />
              </World>
            ),
          },
        ]}
      />
      <Warm q={0.2} />
    </g>
  );
};

/* 21  Five to six. They run, they sit, and everybody is smiling. */
const LAST7: Pose[] = ['granny', 'rhea', 'dev', 'leela', 'anu', 'kabir', 'grandpa'];
const S21: React.FC<T> = ({t}) => {
  const b = wd(21, 'Any') - 0.1,
    ru = wd(21, 'run') - 0.25,
    si = wd(21, 'sit') - 0.35,
    c = wd(21, 'smiling') - 0.1,
    ts = wd(21, 'Tara'),
    n = [ts + 0.05, wd(21, 'to', 2), wd(21, 'three') + 0.05];
  const v = cam(t, [[b, 960, 560, 1.05], [ru, 960, 560, 1.07], [si + 0.4, 960, 560, 1.12], [c, 960, 570, 1.2]], [[si + 0.7, 12]]),
    w = cam(t, [[c, 1040, 560, 1.12], [LE(21) + 1.2, 1080, 580, 1.2]]);
  const run = pr(t, ru, si + 0.25, eio),
    lap = (i: number) => {
      // everybody runs along the backs of the chairs and ends at the right one
      const from = ORDER.indexOf(LAST7[i]);
      return mix(X7[from], X7[i], run) + Math.sin(run * Math.PI) * (i % 2 ? 300 : -300);
    };
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="21"
        list={[
          {
            a: 0,
            C: () => (
              <World id="shore" v={cam(t, [[L(21) - 0.3, 1230, 520, 1.35], [b, 1250, 500, 1.55]])}>
                <Shimmer t={t} y0={575} y1={900} x0={200} x1={1500} n={40} />
                <Sun t={t} x={1290} y={444} r={104} min={55} />
                <Big t={t} a={L(21) + 0.05} x={970} y={440} s={110} c={ORANGE}>
                  5:55
                </Big>
              </World>
            ),
          },
          {
            a: b,
            k: 'slide',
            C: () => (
              <Terrace t={t} v={v} min={56}>
                <Row
                  t={t}
                  ids={LAST7}
                  x={lap}
                  a={(_, i) => si + ((i * 3) % 7) * 0.05}
                  up={(_, i) => (t > ru && t < si ? Math.abs(Math.sin(t * 13 + i)) * 46 : 0) * (1 - pr(t, si - 0.15, si))}
                  tilt={(_, i) => Math.sin(run * Math.PI) * (i % 2 ? 9 : -9)}
                  mood={(id) => (t > c - 0.2 || id === 'kabir' ? 'joy' : t > si + 0.6 ? 'smile' : t > ru ? 'shock' : 'hope')}
                  lx={(_, i) => (run > 0.02 && run < 0.98 ? (i % 2 ? 0.9 : -0.9) : 0)}
                  chairUp={(i) => hop(t, si + 0.66 + ((i * 3) % 7) * 0.05, 14, 0.2)}
                />
                {t > ru && t < si + 0.5 && <Crab t={t} x={mix(1700, 300, pr(t, ru, si + 0.5, lin))} y={1040} go={1} look={-1} mood="wow" claw={1} />}
              </Terrace>
            ),
          },
          {
            a: c,
            C: () => {
              const gold = t > c + 0.15 ? '#ffd23a' : '#fff';
              return (
                <Terrace t={t} v={w} min={57} sunX={1500}>
                  <Row t={t} ids={LAST7} s={0.66} y={950} x={(i) => 760 + i * 152} chairs={X7.map((_, i) => 760 + i * 152)} a={() => 0} mood={(id) => (id === 'dev' || id === 'leela' ? 'smile' : 'joy')} />
                  <Finder x={1216} y={760} w={1110} h={520} p={popIn(t, c, 0.4)} c={gold} />
                  {n.map((a, i) => (
                    <Big key={i} t={t} a={a} b={i < 2 ? n[i + 1] : 1e9} x={1216} y={300} s={200} c={[NAVY, ORANGE, RED][i]}>
                      {String(i + 1)}
                    </Big>
                  ))}
                  <Fig t={t} id="shoot" x={390} y={1270} k={0.78} mood="smile" lx={0.8} ly={0.1} />
                </Terrace>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* 22  "Where is Tara's chair?" Eight people. This time nobody counts. Everybody just moves up. */
const LAST8: Pose[] = ['granny', 'rhea', 'dev', 'leela', 'tarasit', 'anu', 'kabir', 'grandpa'];
const EIGHT: Who[] = ['granny', 'rhea', 'dev', 'leela', 'tara', 'anu', 'kabir', 'grandpa'];
const Final: React.FC<{t: number; v: View; min: number; mv: number}> = ({t, v, min, mv}) => {
  const p = pr(t, mv - 0.1, mv + 0.35, back),
    land = mv + 0.05,
    k = mix(1, 0.89, p);
  const spotOf = (i: number) => (i < 4 ? mix(X7[i], X8[i], p) : i === 4 ? X8[4] : mix(X7[i - 1], X8[i], p));
  const ch = popIn(t, mv + 0.05, 0.35);
  return (
    <Terrace t={t} v={v} min={min} sunX={835}>
      <Row t={t} ids={LAST8.filter((q) => q !== 'tarasit')} s={k} x={(i) => spotOf(i < 4 ? i : i + 1)} chairs={[0, 1, 2, 3, 5, 6, 7].map(spotOf)} a={() => 0} up={(_, i) => hop(t, mv - 0.1 + i * 0.02, 34, 0.4)} mood={(id) => (t > mv ? 'joy' : id === 'granny' ? 'smile' : 'hope')} />
      <Chair t={t} x={X8[4]} y={FLOOR - hop(t, mv + 0.05, 90, 0.35)} s={0.89 * ch} />
      {t > land + 0.2 && <Sit t={t} id="tarasit" x={X8[4]} y={FLOOR} s={0.89} up={560 * (1 - pr(t, land + 0.2, land + 0.65, ei))} chair={false} mood="joy" />}
      <Poof t={t} a={land + 0.65} x={X8[4]} y={FLOOR - 10} r={70} n={10} c="#fff6e4" />
    </Terrace>
  );
};
const S22: React.FC<T> = ({t}) => {
  const wa = wd(22, 'Wait'),
    wh = wd(22, 'Where') - 0.1,
    chair = wd(22, 'chair') - 0.15,
    b = wd(22, 'Eight') - 0.15,
    fo = wd(22, 'forty') - 0.1,
    no = wd(22, 'nobody') - 0.1,
    c = wd(22, 'Everybody') - 0.15,
    mv = wd(22, 'moves'),
    d = LE(22) + 0.35,
    click = d + 0.75,
    e = click + 0.15,
    rec = e + 1.7;
  const v = cam(t, [[L(22) - 0.3, 420, 640, 1.35], [wa + 0.3, 330, 640, 1.55], [wh, 340, 640, 1.55], [chair, 1075, 640, 1.45], [b, 1075, 640, 1.5]]),
    s = cam(t, [[b, 880, 650, 1.2], [fo, 880, 620, 1.1], [c, 880, 620, 1.13]]),
    w = cam(t, [[c, 960, 570, 1.12], [mv + 0.5, 960, 560, 1.05], [d, 960, 560, 1.08]]),
    z = cam(t, [[d, 960, 600, 1.05], [click, 1000, 590, 1.13]]),
    g = cam(t, [[e, 960, 600, 1.4], [e + 1, 960, 590, 1.06], [246, 960, 590, 1.1]]);
  const jump = pr(t, d - 0.1, click - 0.3, lin);
  const walk = pr(t, no + 0.25, c + 0.3, ei),
    hang = pr(t, e - 0.05, e + 0.5, back);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="22"
        list={[
          {
            a: 0,
            C: () => (
              <Terrace t={t} v={v} min={58} sunX={845}>
                <Row t={t} ids={LAST7} a={() => 0} mood={(id) => (id === 'granny' ? (t > chair ? 'hope' : 'smile') : t > wa ? 'shock' : 'joy')} say={(id) => (id === 'granny' ? talk(t, wa, wa + 0.45) + talk(t, wh, chair + 0.6) : 0)} lx={(id, i) => (id === 'granny' ? 0.6 : t > chair ? cl((3.5 - i) * 0.7, -1, 1) : t > wa ? -0.8 : 0)} />
                <g transform={`translate(1075 1010) scale(${popIn(t, chair)})`} opacity={0.98}>
                  <path d="M-88 0L-82 -150H-108V-300Q-108 -384 0 -384Q108 -384 108 -300V-150H82L88 0" fill="#fff" fillOpacity={0.72} stroke={RED} strokeWidth={9} strokeDasharray="22 14" strokeLinejoin="round" />
                  <Txt x={0} y={-190} s={170} c={RED}>
                    ?
                  </Txt>
                </g>
              </Terrace>
            ),
          },
          {
            a: b,
            k: 'slide',
            C: () => (
              <World id="sand" v={s}>
                {EIGHT.map((q, i) => {
                  const p = pr(t, b + 0.25, b + 0.7, back),
                    old = i < 4 ? 340 + i * 180 : 340 + (i - 1) * 180,
                    x = mix(old, 295 + i * 167, p),
                    u = q === 'tara' ? 1 - pr(t, b + 0.45, b + 0.9, ei) : 0;
                  return (
                    <g key={q}>
                      <PegChair x={x} y={910} s={1.45 * (q === 'tara' ? p : 1)} />
                      <Peg t={t} id={q} x={x} y={850 - u * 700 - hop(t, no + i * 0.04, 26, 0.3)} s={1.42} mood={q === 'tara' ? 'joy' : 'smile'} />
                    </g>
                  );
                })}
                <Big t={t} a={wd(22, 'row') - 0.1} b={no - 0.05} x={880} y={350} s={110}>
                  8 × 5040
                </Big>
                <g transform={`translate(${880 + walk * 1500} ${505 - Math.abs(Math.sin(walk * 22)) * 34}) rotate(${t > no ? Math.sin(cl((t - no) / 0.35) * Math.PI) * -7 + walk * 14 : 0})`}>
                  <Big t={t} a={fo} x={0} y={0} s={150} c={RED}>
                    8! = 40,320
                  </Big>
                  {t > no + 0.1 && (
                    <g stroke={INK} strokeWidth={12} strokeLinecap="round" fill="none">
                      <path d={`M-70 76L${-70 + Math.sin(t * 20) * 26} 128h18M70 76L${70 - Math.sin(t * 20) * 26} 128h18`} />
                    </g>
                  )}
                </g>
              </World>
            ),
          },
          {a: c, C: () => <Final t={t} v={w} min={59} mv={mv} />},
          {
            a: d,
            C: () => (
              <Terrace t={t} v={z} min={59.4} soft>
                <Row t={t} ids={LAST8} s={0.52} y={880} x={(i) => 250 + i * 119} chairs={X8.map((_, i) => 250 + i * 119)} a={() => 0} mood={() => 'joy'} />
                <Tripod t={t} x={1420} y={1290} s={1.75} lamp={sn(t, 0.3) > 0 ? 1 : 0} />
                <Crab t={t} x={mix(1880, 1460, jump)} y={mix(900, 604, jump) - Math.sin(jump * Math.PI) * 170} s={2.1} go={t < click - 0.25 ? 1 : 0} up={hop(t, click - 0.22, 60, 0.25)} look={-1} mood="joy" claw={t > click - 0.25 ? 1 : 0.2} />
              </Terrace>
            ),
          },
          {
            a: e,
            C: () => (
              <World id="gallery" v={g}>
                <Motes t={t} n={18} c="#fff" o={0.7} r={3} />
                <g transform={`translate(960 ${mix(-500, 645, hang)}) rotate(${sn(t, 3.4) * 0.8 * Math.exp(-(t - e) * 0.8)}) scale(0.62)`}>
                  <rect x={-1000} y={-560} width={2050} height={1200} rx={16} fill="#6a5868" opacity={0.25} />
                  <rect x={-1020} y={-590} width={2040} height={1200} rx={16} fill="#fff" stroke={INK} strokeWidth={6} />
                  <clipPath id="lastpic">
                    <rect x={-960} y={-540} width={1920} height={1080} />
                  </clipPath>
                  <g clipPath="url(#lastpic)">
                    <g transform="translate(-960 -540)">
                      <Final t={d + 0.7} v={{cx: 960, cy: 540, z: 1.04}} min={59.9} mv={mv} />
                      <g transform="translate(1840 130) rotate(200) scale(3.4)" opacity={0.95}>
                        <path d="M6 -12Q-4 -40 18 -46L16 -30L30 -42Q40 -20 18 -8Z" fill="url(#qCrab)" stroke="#7d2415" strokeWidth={3} strokeLinejoin="round" />
                        <path d="M10 -10Q6 10 -10 40" stroke="#c9472e" strokeWidth={12} fill="none" />
                      </g>
                    </g>
                  </g>
                </g>
              </World>
            ),
          },
        ]}
      />
      <Flash t={t} a={click} />
      <Recap
        t={t}
        a={rec}
        rows={['One choice after another: multiply', '7 people in a row: 7! = 5040 orders', 'Row: order matters = permutation', 'Team: order does not matter = combination', 'Team of 3: divide by 3!, because 3! = 6']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd23a', 1290, 340]},
  {C: S2, from: ['#ecd9ae', 960, 600]},
  {C: S3, from: ['#ffffff', 700, 400]},
  {C: S4, from: ['#ffe08a', 420, 700]},
  {C: S5, from: ['#f6e3bf', 960, 540]},
  {C: S6, from: ['#fcd548', 900, 640]},
  {C: S7, from: ['#d83c63', 700, 700]},
  {C: S8, from: ['#ffffff', 960, 600]},
  {C: S9, from: ['#ecd9ae', 960, 500]},
  {C: S10, from: ['#f6e3bf', 960, 640]},
  {C: S11, from: ['#ea5279', 960, 640]},
  {C: S12, from: ['#ffffff', 1300, 600]},
  {C: S13, from: ['#ffd23a', 1000, 300]},
  {C: S14, from: ['#ffe08a', 1100, 560]},
  {C: S15, from: ['#fffdf6', 640, 700]},
  {C: S16, from: ['#f78f36', 960, 640]},
  {C: S17, from: ['#ff9f3e', 880, 640]},
  {C: S18, from: ['#f6dc9c', 960, 700]},
  {C: S19, from: ['#57c0d0', 960, 590]},
  {C: S20, from: ['#ffc65a', 960, 560]},
  {C: S21, from: ['#ffd23a', 1290, 440]},
  {C: S22, k: 'zoom'},
];
