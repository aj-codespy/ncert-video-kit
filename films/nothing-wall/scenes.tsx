// "How Do You Build a Wall Out of Nothing?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Layer, Motes, Pic, Place, Poof, Pop, Rays, Recap, Spark, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Actor, BackRow, Bubble, Bus, Car, Clock, Curtain, Dots, FLOOR, Flat, GH, GripHand, Guest, GuestBack, Hall, HangFist, INKY, K, KNOB, KnobHand, Mic, Opera, Popcorn, Pots, Prop, PullBoy, RED, Rabbit, RowTwo, Seat, Snail, Stage, Thought,
  Toc, Truck, VHand, WALL, WallBoy, type Base, type Feel, type Look, type Touch,
} from './cast';

type T = {t: number};
const lin = (x: number) => x;
/** up and down again, once, in d seconds */
const bump = (t: number, a: number, d = 0.6) => Math.sin(Math.PI * cl((t - a) / d));
/** one slow nod */
const nodAt = (t: number, a: number) => 10 * bump(t, a, 0.75);
const HUSH = {gl: [-20, 54, 40] as [number, number, number], gr: [20, 54, -40] as [number, number, number]};

/* ------------------------------------------------------------------ the boy at the wall ------------------------------------------------------------------ */
/** heights of the two palms above the floor, the same in every scene: the wall has the same two handprints all evening */
const HIGH = 1010,
  LOW = 800;
/** where the shoulder is, and where it is when he stands straight, both in his own pixels from the wall */
const SHOULDER: Record<Base, number> = {one: 17, near: 50, far: -85},
  STRAIGHT: Record<Base, number> = {one: -400, near: -290, far: -395};
/** s = how far the shoulder is from the wall. His feet stand still: he leans, the palms stay. */
const Wall: React.FC<Look & {base: Base; s?: number; s0?: number; up?: Touch; low?: Touch; side?: 1 | -1; wall?: number; o?: number; gh?: number; floor?: number}> = ({base, s, s0, up, low, ...p}) => {
  const home = s0 ?? STRAIGHT[base],
    now = s ?? home;
  return <WallBoy base={base} bx={home - SHOULDER[base]} lean={(Math.atan((now - home) / 950) * 180) / Math.PI} rear={up} near={low} {...p} />;
};
/** a palm on the wall; on = 1 is flat */
const palm = (y: number, on = 1, rest?: number): Touch => (rest === undefined ? {y, on} : {y, on, x0: -(rest + 74), y0: 300, r0: 150});
/** far while he is away from the wall, near when he is close to it: one movement of the shoulder, two drawings */
const pump = (s: number): Base => (s < -335 ? 'far' : 'near');
/** he walks: two drawings, a stride and a step with the feet together. x is where he is, n counts the steps */
const Walk: React.FC<Look & {id: 'walk' | 'itch' | 'queen'; x: number; n: number; y?: number; flip?: boolean; gh?: number}> = ({id, x, n, y = FLOOR, flip, gh = GH, ...look}) =>
  id !== 'walk' || Math.floor(n) % 2 === 0 ? (
    <Actor id={id} x={x} y={y - Math.abs(Math.sin(Math.PI * n)) * 12} gh={gh} flip={flip} a={Math.sin(Math.PI * n) * 1.6} {...look} />
  ) : (
    <WallBoy base="one" bx={0} wall={x} side={flip ? -1 : 1} floor={y - 7} gh={gh} {...look} />
  );
/** the dotted line, shot through: it falls like a cut string */
const Falling: React.FC<T & {a: number}> = ({t, a}) => {
  const d = t - a;
  if (d < 0 || d > 1.1) return null;
  return (
    <g stroke="#1c7f8c" strokeWidth={6} strokeLinecap="round" opacity={cl((1.1 - d) * 3)}>
      {[...Array(44)].map((_, i) => {
        const y0 = 118 + i * 19.4,
          y = Math.min(FLOOR + 6 + rnd(i) * 14, y0 + 1500 * d * d * (0.7 + 0.5 * rnd(i * 3)));
        return <path key={i} d={`M${WALL + Math.sin(i * 0.9 + d * 9) * 70 * d + (rnd(i * 7) - 0.5) * 150 * d * d} ${y}v3`} />;
      })}
    </g>
  );
};
/** the narrator's place on the stage */
const MX = 300,
  MY = 1000;

/* ================================================================== 0 ================================================================== */
const S0: React.FC<T> = ({t}) => {
  const hush = wd(0, 'silence'),
    me = wd(0, 'narrator'),
    hard = wd(0, 'hard'),
    q = Math.min(t, hush + 0.1),
    A = t < 3.12;
  const v = A ? fly(t, [[0, 1010, 560, 1.14], [3.2, 930, 500, 1.32]], 0) : fly(t, [[3.1, 560, 600, 1.5], [5.2, 600, 590, 1.42], [6.3, 940, 545, 1.08]], 0.4);
  const push = -398 + (sn(q, 0.7) * 7 + sn(q, 1.9) * 22) * (1 - pr(q, hush - 0.2, hush + 0.1));
  const spill = [[620, 610], [760, 470], [520, 420], [900, 640], [680, 300], [1040, 500], [860, 330], [1180, 660], [1010, 300], [1320, 520], [1190, 380], [1450, 660], [1360, 300], [560, 760], [820, 800], [1090, 830]];
  return (
    <g>
      <Stage t={t} v={v} dust={false}>
        <Wall t={q} base="far" s={push} up={palm(HIGH)} low={palm(LOW)} mood={q < hush - 0.1 ? 'strain' : 'calm'} lx={0.6} />
        {!A && (
          <g>
            {spill.map(([x, y], i) => {
              const a = hard - 0.45 + i * 0.07,
                k = t < a ? 0 : pr(t, a, a + 0.4, back);
              return <Bubble key={i} x={mix(MX + 60, x, eo(cl((t - a) / 0.5)))} y={mix(700, y, eo(cl((t - a) / 0.5))) + sn(t, 2, i * 0.3) * 6} s={0.75 + rnd(i) * 0.4} k={k} flip={i % 3 === 0} lines={0} />;
            })}
            <Curtain t={t} p={pr(t, hard + 0.32, hard + 0.95, eio)} x0={-60} x1={1980} y0={-40} y1={FLOOR + 20} />
            <Mic t={t} x={MX + 170} y={MY - (1 - pr(t, me - 0.55, me - 0.1, ei)) * 900 - bump(t, me - 0.08, 0.3) * 46} s={1.12} feel={t > hard - 0.3 ? 'shock' : 'proud'} bend={46 * bump(t, me + 0.05, 0.75)} lx={0.5} {...(t > hard - 0.1 ? HUSH : {})} />
          </g>
        )}
      </Stage>
      <Motes t={q} n={34} c="#ffffff" o={0.9} r={4} />
    </g>
  );
};

/* ================================================================== 1 ================================================================== */
const Bulbs: React.FC<T & {on: number; out?: number}> = ({t, on, out = -1}) => (
  <g>
    {[[469, 748], [823, 1096], [1186, 1452]].flatMap(([x0, x1], m) =>
      [...Array(8)].flatMap((_, i) =>
        [x0, x1].map((x, j) => {
          const n = m * 16 + i * 2 + j;
          return n === out ? <circle key={n} cx={x} cy={336 + i * 71.5} r={15} fill="#8d7f70" stroke="#5f3a1e" strokeWidth={3} /> : on > 0 ? <Glow key={n} x={x} y={336 + i * 71.5} r={54 * on * (1 + 0.12 * sn(t, 0.6, n * 0.13))} c="#fff1b0" /> : null;
        }),
      ),
    )}
  </g>
);
const S1: React.FC<T> = ({t}) => {
  const four = wd(1, 'four'),
    prince = wd(1, 'prince'),
    c1 = wd(1, 'The') - 0.1,
    stuck = wd(1, 'stuck'),
    traffic = wd(1, 'traffic'),
    c2 = wd(1, 'So') - 0.12,
    now = wd(1, 'now');
  if (t < c1) {
    const v = fly(t, [[6.5, 1230, 600, 1.28], [9.3, 1190, 560, 1.24], [prince, 1240, 520, 1.36], [c1, 1262, 470, 1.55]], 0.6);
    return (
      <Place id="wings" v={v} d={1}>
        <Actor t={t} id="stand" x={1492} y={1000} gh={700} mood={t > prince ? 'proud' : 'worry'} lx={t > prince ? 0 : kf(t, [[7.4, 0.9], [8.4, 0.9], [8.7, -0.7], [9.2, -0.7], [9.5, -0.9]])} skew={sn(t, 0.11) * (t > prince - 0.2 ? 0.7 : 0.35)} sy={t > prince ? 1 + 0.02 * pr(t, prince, prince + 0.3, back) : 0.985} />
        <Clock x={1010} y={430} r={118} min={4} k={t < four ? 0 : pr(t, four, four + 0.4, back)} a={sn(t, 0.5) * 7} />
      </Place>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 520, 540, 1.6], [c1 + 1.2, 560, 560, 1.5], [stuck, 760, 570, 1.24], [traffic + 0.7, 960, 594, 1.07]], 0.5),
      x = kf(t, [[c1, 480], [stuck + 0.1, 640]], eo),
      jolt = bump(t, stuck, 0.35) * 14;
    return (
      <Place id="street" v={v} d={1}>
        <Truck t={t} x={x + jolt} y={962} s={0.8} go={(x + jolt) * 2} />
        <Bus t={t} x={1500 + 6 * bump(t, stuck + 0.2, 0.3)} y={958} s={0.76} />
        <Car t={t} x={mix(-260, 262, pr(t, stuck - 0.5, stuck + 0.7, eo))} y={1052} s={0.86} c="#e8694f" i={1} go={t < stuck + 0.7 ? t * 300 : 0} />
        <Car t={t} x={mix(560, 1010, pr(t, stuck - 0.7, stuck + 0.5, eo))} y={1052} s={0.86} c="#5aa9d6" i={4} go={t < stuck + 0.5 ? t * 300 : 0} />
        {[[430, 860], [1180, 860], [1770, 640]].map(([hx, hy], i) => {
          const a = traffic + i * 0.23,
            p = (t - a) / 0.5;
          return p < 0 || p > 1 ? null : (
            <g key={i} transform={`translate(${hx} ${hy})`} fill="none" stroke={RED} strokeWidth={9 * (1 - p)} strokeLinecap="round">
              {[1, 2, 3].map((k) => (
                <path key={k} d={`M${k * 20 * (0.6 + p)} ${-k * 18}q${k * 9} ${k * 18} 0 ${k * 36}`} />
              ))}
            </g>
          );
        })}
        <Snail t={t} x={kf(t, [[stuck, 330], [c2 + 0.3, 1700]], lin)} y={1086} s={0.74} />
      </Place>
    );
  }
  const v = fly(t, [[c2, 960, 560, 1.18], [21, 960, 600, 1.34]], 0.5),
    sh = pr(t, now, now + 0.25, back);
  return (
    <Place id="wings" v={v} d={1}>
      <Actor t={t} id="stand" x={1130} y={1010} gh={700} mood={t > now ? 'sad' : 'worry'} lx={t < now ? -0.8 : 0} sy={1 + 0.03 * bump(t, now, 0.4)} />
      <Mic t={t} x={760} y={1020} s={1.3} feel="worry" lx={t < now ? 0.8 : 0} gl={[-104 - 24 * sh, 74 - 92 * sh, -14 - 40 * sh]} gr={[104 + 24 * sh, 74 - 92 * sh, 14 + 40 * sh]} drop={-8 * sh} />
    </Place>
  );
};

/* ================================================================== 2 ================================================================== */
const S2: React.FC<T> = ({t}) => {
  const shirt = wd(2, 'shirt'),
    trousers = wd(2, 'trousers'),
    hands = wd(2, 'hands'),
    face = wd(2, 'face'),
    c1 = wd(2, 'teacher') - 0.12,
    mime = wd(2, 'Mime');
  if (t < c1) {
    const v = fly(t, [[20.6, 960, 600, 1.3], [shirt, 960, 560, 1.6], [trousers - 0.15, 960, 560, 1.6], [trousers + 0.45, 960, 800, 1.6], [hands - 0.4, 960, 760, 1.5], [hands + 0.1, 960, 560, 1.12], [face - 0.35, 960, 560, 1.14], [face, 960, 350, 1.6]], 0.3),
      f: Feel = t < face - 0.02 ? 'happy' : t < face + 0.28 ? 'shock' : t < face + 0.54 ? 'laugh' : 'strain';
    return (
      <Place id="wings" v={v} d={1}>
        {t < hands - 0.12 ? <Actor t={t} id="stand" x={960} y={1010} gh={730} mood="calm" ly={t > shirt - 0.2 && t < trousers + 0.6 ? 0.8 : 0} /> : <Actor t={t} id="big" x={960} y={1010} gh={730} mood={f} sy={1 + 0.05 * bump(t, hands - 0.12, 0.3)} wide={f === 'shock' ? 1.15 : 1} />}
        {[shirt, trousers, hands].map((a, i) => (
          <Spark key={i} x={[1050, 1020, 1238][i]} y={[560, 800, 330][i]} r={70 * bump(t, a, 0.5)} c="#ffffff" />
        ))}
      </Place>
    );
  }
  const no = wd(2, 'while') + 0.5,
    glance = wd(2, 'for'),
    v = fly(t, [[c1, 760, 566, 1.4], [no, 740, 590, 1.18], [mime - 0.1, 860, 560, 1.12], [mime + 0.5, 930, 540, 1.06]], 0.6);
  return (
    <Place id="wings" v={v} d={1}>
      <Bulbs t={t} on={t < mime ? 0 : pr(t, mime, mime + 0.25, back) * (0.8 + 0.2 * sn(t, 0.5))} out={t > glance && t < mime ? 13 : -1} />
      {t > glance && t < glance + 0.4 && <Spark x={748} y={765} r={60 * bump(t, glance, 0.4)} c="#fff6d0" />}
      <Clock x={575} y={196} r={86} min={3.4} a={t > no && t < mime ? sn(t, 0.16) * 9 : sn(t, 1) * 2} />
      <Actor t={t} id="teacher" x={800} y={1012} gh={810} a={mix(0, -2.4, pr(t, c1 + 0.3, c1 + 1.1)) + mix(0, 2.4, pr(t, mime - 0.3, mime, back))} />
      <Actor t={t} id="stand" x={1190} y={1012} gh={690} mood={t > mime ? 'shock' : t > no ? 'worry' : 'happy'} lx={t > no - 0.4 && t < mime - 0.3 ? 0.8 : -0.9} ly={t > no - 0.4 && t < mime - 0.3 ? -0.8 : 0} sy={1 + 0.04 * bump(t, mime, 0.3)} />
      <Pots t={t} x={mix(236, 120, pr(t, no, no + 0.5))} y={738} s={0.92} hope={1 - pr(t, no - 0.1, no + 0.2)} />
      <Pop t={t} a={mime} x={1330} y={172} s={176} c={GOLD}>
        Mime
      </Pop>
    </Place>
  );
};

/* ================================================================== 3 ================================================================== */
const S3: React.FC<T> = ({t}) => {
  const words = wd(3, 'words'),
    things = wd(3, 'things'),
    india = wd(3, 'India'),
    called = wd(3, 'called'),
    name = wd(3, 'mukabhinaya'),
    c1 = wd(3, 'You') - 0.15,
    see = wd(3, 'see'),
    not = wd(3, 'not'),
    c2 = wd(3, 'So') - 0.15,
    wall = wd(3, 'palace'),
    none = wd(3, 'out');
  if (t < c1) {
    const up = (i: number) => (t < things + i * 0.09 ? 0 : (t - things - i * 0.09) ** 2 * 2600),
      v = fly(t, [[30, 960, 560, 1.12], [words, 900, 560, 1.2], [things + 0.8, 960, 520, 1.1], [name, 960, 440, 1.32]], 0.5),
      drop = pr(t, called - 0.5, called + 0.05, back);
    return (
      <Stage t={t} v={v}>
        <Prop kind="door" x={1330} y={905 - up(3)} s={1.15} rope={1} />
        <Prop kind="lamp" x={610} y={930 - up(1)} s={1.15} rope={1} />
        {t > called - 0.5 && (
          <g transform={`translate(960 ${mix(-420, 200, drop)}) rotate(${sn(t, 2.6) * 1.2 * drop}) scale(.86)`}>
            <path d="M-330 -110V-700M330 -110V-700" stroke="#c99a55" strokeWidth={10} />
            <rect x={-420} y={-124} width={840} height={248} rx={26} fill={RED} stroke={INKY} strokeWidth={8} />
            <rect x={-398} y={-102} width={796} height={204} rx={16} fill="none" stroke={GOLD} strokeWidth={7} />
            <Txt x={0} y={-12} s={86} c="#fff7e2" o={pr(t, name - 0.1, name + 0.15)}>
              मूकाभिनय
            </Txt>
            <Txt x={0} y={76} s={68} c={GOLD} o={pr(t, name - 0.1, name + 0.15)}>
              Mukaabhinaya
            </Txt>
          </g>
        )}
        <Actor t={t} id="stand" x={960} y={FLOOR} gh={t > india ? 640 : 700} mood={t > name - 0.2 ? 'proud' : t > things - 0.05 ? 'shock' : t > words ? 'worry' : 'happy'} lx={t < words ? -0.6 : 0.2} ly={t > things ? -0.9 : 0} />
        <Prop kind="chair" x={770} y={985 - up(0)} s={1.1} rope={1} />
        <Prop kind="sword" x={1150} y={985 - up(2)} s={1.25} rope={1} />
        <Mic t={t} x={MX + 60} y={MY} s={1} feel={t > words && t < words + 0.9 ? 'shock' : 'chat'} lx={0.6} ly={t > things ? -0.8 : 0} />
        {t < words + 0.05 && <Bubble x={MX + 120} y={560} s={1.25} k={pr(t, 30.5, 30.9, back) * (1 + 0.12 * pr(t, words - 0.25, words))} lines={0} />}
        <Poof t={t} a={words} x={MX + 230} y={440} r={190} c="#fffdf6" n={16} />
      </Stage>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 960, 540, 1.06], [c2, 960, 540, 1.16]], 0.6),
      r = pr(t, not - 0.15, not + 0.2, back);
    return (
      <Stage t={t} v={v} id="stage_blur">
        <Actor t={t} id="snip" x={820} y={1420} gh={1290} shadow={0} mood="focus" lx={0.9} ly={-0.5 + 0.15 * sn(t, 1.1)} a={sn(t, 3) * 0.7} />
        <g opacity={0.9}>
          {[0, 1, 2].map((i) => (
            <Spark key={i} x={1080 + [90, 130, 30][i]} y={260 + [-60, 60, -110][i]} r={26 * bump(t, see + i * 0.12, 0.5)} c="#ffffff" />
          ))}
        </g>
        <Mic t={t} x={1500} y={1130} s={1.75} feel={t > not ? 'worry' : 'chat'} lx={t > not ? 0 : -1} ly={t > not ? 0 : -0.7} bend={mix(0, -64, pr(t, see - 0.5, see + 0.2)) * (1 - r)} gl={[-104 - 24 * r, 74 - 92 * r, -14 - 40 * r]} gr={[104 + 24 * r, 74 - 92 * r, 14 + 40 * r]} />
      </Stage>
    );
  }
  const v = fly(t, [[c2, 960, 540, 1.08], [none, 960, 540, 1.1], [L(4) + 0.3, 1050, 480, 1.42]], 0),
    inn = pr(t, wall - 0.35, wall + 0.12, eo),
    out = pr(t, none, none + 0.55, ei),
    x = mix(2700, 1000, inn) - out * 1900;
  return (
    <Stage t={t} v={v}>
      <Flat x={x} y={916 - 8 * bump(t, wall + 0.1, 0.3)} w={1040} a={(1 - inn) * 5 + bump(t, wall + 0.08, 0.4) * -1.2} />
      <Poof t={t} a={wall + 0.1} x={1000} y={950} r={250} n={16} c="#ffffff" />
      <Actor t={t} id="stand" x={560} y={FLOOR + 14} gh={690} mood={t > none ? 'sad' : t > wall ? 'laugh' : 'calm'} lx={t > none + 0.5 ? 0.9 : kf(t, [[wall - 0.4, 1], [none, 1], [none + 0.4, -1]])} />
      <Mic t={t} x={MX} y={MY + 20} s={0.95} feel={t > none ? 'shock' : 'chat'} lx={0.8} />
    </Stage>
  );
};

/* ================================================================== 4 ================================================================== */
const S4: React.FC<T> = ({t}) => {
  const opens = wd(4, 'opens'),
    c1 = wd(4, 'First') - 0.1,
    holds = wd(4, 'holds'),
    snips = wd(4, 'snips'),
    c2 = snips - 0.55,
    c3 = wd(4, 'small') - 0.1,
    look = wd(4, 'Look'),
    rabbit = wd(4, 'rabbit');
  if (t < c1) {
    const v = fly(t, [[43.4, 960, 540, 1.06], [opens, 960, 500, 1.14], [c1, 960, 430, 1.6]], 0.5);
    return (
      <BackRow t={t} v={v}>
        <Actor t={t} id="stand" x={960} y={566} gh={152} mood="worry" />
        <Curtain t={t} p={1 - pr(t, opens - 0.1, opens + 0.75)} x0={668} x1={1252} y0={226} y1={574} n={7} />
      </BackRow>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 900, 480, 1.2], [holds, 860, 460, 1.22], [c2, 800, 400, 1.5]], 0.4),
      up = t > holds - 0.05;
    return (
      <Stage t={t} v={v}>
        {up ? <Actor t={t} id="rabbit" x={860} y={FLOOR} mood="happy" lx={t < holds + 0.7 ? -0.9 : 0.1} ly={t < holds + 0.7 ? -0.2 : 0} sy={1 + 0.05 * bump(t, holds - 0.05, 0.3)} /> : <Actor t={t} id="stand" x={860} y={FLOOR} mood="focus" lx={-0.5} ly={-1} />}
        <Mic t={t} x={MX + 30} y={MY} feel="chat" lx={1} ly={-0.3} />
      </Stage>
    );
  }
  if (t < c3) {
    const v = fly(t, [[c2, 960, 540, 1.1], [c3, 960, 540, 1.24]], 0.8),
      open = kf(t, [[c2, 0.95], [snips - 0.05, 0.95], [snips + 0.12, 0.02], [snips + 0.32, 0.95], [snips + 0.5, 0.02], [snips + 0.72, 0.95], [snips + 0.88, 0.02], [snips + 1.05, 0.9]]);
    return (
      <Stage t={t} v={v} id="stage_blur">
        <VHand t={t} x={900 + sn(t, 1.4) * 12} y={640} s={1.35} open={open} a={6} />
        {[0.12, 0.5, 0.88].map((d) => (
          <g key={d}>
            {[-34, 0, 34].map((g) => {
              const p = (t - snips - d) / 0.3;
              return p < 0 || p > 1 ? null : <path key={g} d={`M0 ${-70 - 60 * p}V${-120 - 90 * p}`} transform={`translate(950 250) rotate(${g})`} stroke="#ffffff" strokeWidth={14 * (1 - p)} strokeLinecap="round" />;
            })}
          </g>
        ))}
      </Stage>
    );
  }
  const v = fly(t, [[c3, 960, 560, 1.02], [look, 960, 600, 1.12], [55, 1000, 590, 1.05]], 0.7),
    ears = pr(t, rabbit - 0.15, rabbit + 0.25, back);
  return (
    <RowTwo
      t={t}
      v={v}
      q={{
        feel: t > rabbit + 0.2 ? 'smile' : t > look ? 'puzzled' : 'calm',
        mood: t > look ? (t > rabbit ? 'grin' : 'shock') : 'calm',
        hop: 46 * Math.abs(Math.sin(cl((t - look) / 1.1) * Math.PI * 2)),
        nod: (i) => (i === 0 ? 0 : nodAt(t, rabbit + 0.42 + (i % 5) * 0.05)),
        ly: -0.1,
        cly: -0.3,
      }}
      over={
        <Layer v={v}>
          <Thought t={t} id="th4" x={1290} y={236} w={620} k={ears} tx={1060} ty={560} pic="stage_blur" px={960} py={540} pz={0.62}>
            <VHand t={t} x={960 + sn(t, 1.24) * 50} y={650 - Math.abs(sn(t, 0.62)) * 80} s={1.05} open={0.5 + 0.2 * sn(t, 0.62)} ears={1} a={sn(t, 1.24) * 8} lx={sn(t, 1.24)} />
          </Thought>
        </Layer>
      }
    />
  );
};

/* ================================================================== 5 ================================================================== */
const Paper: React.FC<{x: number; y: number; fold: number; s?: number}> = ({x, y, fold, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <g key={d} transform={`rotate(${d * fold * 62})`}>
        <path d={d < 0 ? 'M0 0H-210V-150Q-105 -166 0 -150Z' : 'M0 0H210V-150Q105 -134 0 -150Z'} fill="#fffdf6" />
        <path d={`M${d * 30} -110H${d * 180}M${d * 30} -76H${d * 180}M${d * 30} -42H${d * 140}`} stroke="#cfd9de" strokeWidth={8} strokeLinecap="round" />
      </g>
    ))}
  </g>
);
const S5: React.FC<T> = ({t}) => {
  const turned = wd(5, 'turned'),
    sci = wd(5, 'scissors'),
    become = wd(5, 'become'),
    c1 = wd(5, 'object', 1) + 0.55,
    use = wd(5, 'Use'),
    c2 = wd(5, 'Show') - 0.12,
    fingers = wd(5, 'fingers'),
    it = wd(5, 'it');
  if (t < c1) {
    const v = fly(t, [[54.7, 960, 560, 1.3], [turned, 960, 540, 1.16], [sci, 960, 540, 1.08], [c1, 960, 540, 1.18]], 0.6),
      steel = pr(t, sci - 0.35, sci),
      shut = kf(t, [[sci + 0.1, 0], [sci + 0.4, 1], [sci + 0.62, 0.45], [sci + 0.85, 1], [become + 0.3, 1], [become + 0.8, 0.4]]),
      a = turned + 0.1,
      spin = sn(t, 0.34) * 14 * bump(t, a, sci - a);
    return (
      <Stage t={t} v={v} id="stage_blur">
        <g transform={`translate(${sn(t, 0.09) * 5 * pr(t, sci, sci + 0.1) * (1 - pr(t, become + 0.9, become + 1.3))} 0)`}>
          <VHand t={t} x={900} y={690 - (t < turned ? Math.abs(sn(t, 0.7)) * 50 : 0)} s={1.45} a={spin} open={t < sci ? 0.55 : mix(1, 0.12, shut)} ears={1 - steel} steel={steel} lx={t < sci ? sn(t, 1.4) : 0} />
        </g>
        <Poof t={t} a={sci - 0.32} x={900} y={450} r={330} n={16} c="#ffffff" />
        {t > sci - 0.1 && <Paper x={905} y={mix(-180, 330, pr(t, sci - 0.1, sci + 0.2, eo)) + 1600 * Math.max(0, t - become - 0.75) ** 2} fold={cl(shut * 0.9)} s={1.1} />}
        <Cross t={t} a={become} x={1420} y={330} s={150} />
      </Stage>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 700, 480, 1.28], [c2, 660, 460, 1.4]], 0.5);
    return (
      <Stage t={t} v={v}>
        <clipPath id="behind">
          <rect x={334} y={0} width={1600} height={1100} />
        </clipPath>
        <g clipPath="url(#behind)">
          <Actor t={t} id="teacher" x={mix(200, 446, pr(t, c1 - 0.1, c1 + 0.4, eo))} y={FLOOR + 4} gh={800} a={3 + sn(t, 0.62) * 2.2 * (1 - pr(t, use - 0.1, use + 0.2))} />
        </g>
        <Actor t={t} id="rabbit" x={1010} y={FLOOR} mood={t > use + 0.3 ? 'shock' : 'sad'} lx={-0.9} ly={t > use ? 0 : -0.2} />
        <Pop t={t} a={use} x={930} y={150} s={86} c={GOLD}>
          Use the object
        </Pop>
      </Stage>
    );
  }
  const v = fly(t, [[c2, 960, 540, 1.08], [66.8, 1000, 540, 1.22]], 0.6);
  return (
    <Stage t={t} v={v} id="stage_blur">
      <GripHand t={t} x={kf(t, [[c2, 760], [fingers, 960]], eo)} y={560 + sn(t, 1.7) * 6} s={1.3} a={-4} open={kf(t, [[fingers, 0.8], [fingers + 0.5, 0.3], [it, 0.7]]) + 0.06 * sn(t, 0.8)} glow={cl(pr(t, fingers - 0.1, fingers + 0.3) - pr(t, it + 0.15, it + 0.75))} />
    </Stage>
  );
};

/* ================================================================== 6 ================================================================== */
const S6: React.FC<T> = ({t}) => {
  const thumb = wd(6, 'Thumb'),
    handles = wd(6, 'handles'),
    open = wd(6, 'Open'),
    close = wd(6, 'Close'),
    c1 = open - 0.42,
    c2 = wd(6, 'The', 1) - 0.12,
    drops = wd(6, 'drops'),
    no = wd(6, 'no'),
    c3 = wd(6, 'Three') - 0.12,
    heard = wd(6, 'heard'),
    land = wd(6, 'land');
  const BX = 800;
  if (t < c1) {
    const v = fly(t, [[66.4, 940, 500, 1.18], [thumb, 880, 430, 1.35], [handles, 860, 410, 1.6]], 0.4),
      down = pr(t, thumb - 0.35, thumb);
    return (
      <Stage t={t} v={v}>
        <Actor t={t} id="snip" x={BX} y={FLOOR} mood="focus" lx={mix(0.7, 0.5, down)} ly={mix(-1, 0.9, down)} sy={1 - 0.008 * bump(t, thumb, 0.3)} />
        <Mic t={t} x={MX + 40} y={MY} feel="hush" lx={1} ly={-0.2} mute={false} />
      </Stage>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 960, 540, 1.1], [c2, 1000, 540, 1.24]], 0.5),
      p = (t - close - 0.12) / 0.32;
    return (
      <Stage t={t} v={v} id="stage_blur">
        <GripHand t={t} x={940} y={560} s={1.32} a={-4} open={kf(t, [[c1, 0.15], [open, 0.15], [open + 0.22, 1], [close, 1], [close + 0.13, 0]])} glow={0} />
        {p > 0 && p < 1 && [-50, -25, 0, 25, 50].map((g) => <path key={g} d={`M${120 + 60 * p} 0H${190 + 110 * p}`} transform={`translate(1300 540) rotate(${g})`} stroke="#ffffff" strokeWidth={15 * (1 - p)} strokeLinecap="round" />)}
      </Stage>
    );
  }
  if (t < c3) {
    const hit = drops + 0.42,
      v = knock(fly(t, [[c2, 860, 370, 1.5], [drops - 0.06, 860, 370, 1.5], [hit, 900, 768, 1.5], [no, 900, 768, 1.5], [c3, 1090, 768, 1.5]], 0), t, hit, 12),
      s = pr(t, hit + 0.25, hit + 0.55);
    return (
      <Stage t={t} v={v}>
        <Actor t={t} id="snip" x={BX} y={FLOOR} mood={t > hit ? 'happy' : 'focus'} lx={0.5} ly={mix(-1, 1, pr(t, drops - 0.05, hit))} />
        <Poof t={t} a={hit} x={968} y={FLOOR + 14} r={230} n={18} c="#ffffff" />
        {[0, 1, 2].map((i) => {
          const p = (t - hit) / 0.5;
          return p < 0 || p > 1 ? null : <ellipse key={i} cx={968} cy={FLOOR + 14} rx={(60 + i * 50) * (0.5 + p)} ry={(14 + i * 9) * (0.5 + p)} fill="none" stroke="#fff" strokeWidth={7 * (1 - p)} />;
        })}
        {/* somebody has to make sure */}
        <Mic t={t} x={1310} y={1010} s={0.86} feel={t > no + 0.35 ? 'shock' : 'chat'} o={s} bend={-150 * pr(t, hit + 0.4, no + 0.1)} drop={90 * pr(t, hit + 0.4, no + 0.1)} lx={-1} ly={0.8} gl={[-60, 116, -30]} gr={[70, 104, 20]} />
      </Stage>
    );
  }
  const v = knock(fly(t, [[c3, 960, 700, 1.3], [land, 960, 680, 1.36], [76.9, 960, 640, 1.2]], 0.6), t, land + 0.03, 20),
    duck = pr(t, land - 0.02, land + 0.12, eo) - pr(t, land + 0.34, land + 0.75, back);
  return (
    <Hall
      t={t}
      v={v}
      f={(r, x) => ({
        feel: t > land - 0.02 ? (t > land + 0.7 ? 'smile' : 'duck') : t > heard - 0.2 ? 'puzzled' : 'calm',
        duck,
        lean: 7 * pr(t, heard - 0.3, heard + 0.1) * (1 - pr(t, land - 0.1, land)),
        lx: 0,
        ly: t > heard ? 0.9 : 0.2,
        feet: r === 5 && x === 460 ? 44 * pr(t, heard, heard + 0.3, back) * (1 - pr(t, land + 0.6, land + 0.9)) : 0,
        up: r === 5 && x === 460 ? 0.05 : 0,
      })}
    />
  );
};

/* ================================================================== 7: the wall ================================================================== */
const S7: React.FC<T> = ({t}) => {
  const now = wd(7, 'Now'),
    lays = wd(7, 'lays'),
    flat = wd(7, 'flat'),
    then = wd(7, 'Then'),
    other = wd(7, 'other'),
    c1 = wd(7, 'Every') - 0.15,
    line = wd(7, 'line'),
    c2 = wd(7, 'moves') - 0.22,
    not = wd(7, 'not'),
    curtain = wd(7, 'curtain');
  if (t < c1) {
    const v = fly(t, [[76.2, 960, 540, 1.08], [now + 0.5, 960, 530, 1.1], [flat, 900, 440, 1.36], [c1, 890, 430, 1.44]], 0),
      on1 = pr(t, lays, flat + 0.06, eio),
      on2 = pr(t, then, other + 0.12, eio),
      two = t >= then,
      s = kf(t, [[flat + 0.25, -400], [then, -392], [other + 0.1, -392], [c1, -376]]);
    return (
      <Stage t={t} v={v}>
        {two ? (
          <Wall t={t} base="far" s={s} up={palm(HIGH)} low={palm(LOW, on2, s)} mood="focus" lx={0.8} ly={t < other ? 0.7 : 0.2} />
        ) : (
          <Wall t={t} base="one" s={s} up={palm(HIGH, on1, -400)} mood={t > flat + 0.1 ? 'calm' : 'focus'} lx={0.9} ly={-0.35} />
        )}
        <Toc t={t} a={flat + 0.04} x={WALL} y={FLOOR - (HIGH + 60) * K} />
        <Toc t={t} a={other + 0.1} x={WALL} y={FLOOR - (LOW + 60) * K} />
        <Mic t={t} x={MX + 30} y={MY} feel="chat" lx={1} ly={-0.2} />
      </Stage>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 990, 400, 1.5], [line, 1000, 400, 1.56], [c2, 1000, 420, 1.42]], 0),
      s = kf(t, [[c1, -400], [c1 + 0.95, -262], [c1 + 1.9, -430], [line + 0.35, -258], [line + 1.35, -426], [c2 + 0.2, -350]], (x) => x * x * (3 - 2 * x)),
      base = pump(s);
    return (
      <Stage t={t} v={v} dust={false}>
        <Dots t={t} a={line - 0.05} b={line + 1.6} />
        <Wall t={t} base={base} s={s} up={palm(HIGH)} low={palm(LOW)} mood={base === 'near' ? 'focus' : 'calm'} lx={0.8} />
        <Pop t={t} a={line} b={c2} x={1310} y={330} s={78} c={GOLD}>
          same line
        </Pop>
      </Stage>
    );
  }
  // the same picture, gone wrong
  const v = fly(t, [[c2, 960, 480, 1.2], [curtain, 960, 520, 1.12], [90.8, 960, 540, 1.08]], 0),
    fall = pr(t, curtain - 0.42, curtain - 0.02, ei),
    wrap = pr(t, curtain + 0.05, curtain + 0.42, eio),
    sway = (sn(t, 0.86) * 118 + sn(t, 0.47) * 34) * (1 - wrap),
    s = -350 + sway * 0.6,
    base = pump(s),
    w = mix(170, 330, wrap),
    cx = mix(WALL + 40 + sway * K, WALL - 200, wrap),
    bot = mix(FLOOR - 8, FLOOR - 46, wrap);
  return (
    <g>
      <Stage t={t} v={v} dust={false}>
        <Wall t={t} base={base} s={s} up={{y: HIGH + sn(t, 0.7) * 26, on: 1, dx: sway}} low={{y: LOW - sn(t, 0.6) * 30, on: 1, dx: sway * 0.8 - 26}} mood={t > curtain - 0.1 ? 'shock' : 'worry'} lx={0.8} />
        {fall > 0 && (
          <g transform={`translate(0 ${(1 - fall) * -960})`}>
            <rect x={cx - w / 2 - 50} y={96} width={w + 100} height={20} rx={10} fill={GOLD} stroke={INKY} strokeWidth={5} />
            {[...Array(7)].map((_, i) => {
              const q = w / 7,
                x = cx - w / 2 + i * q,
                k = sn(t, 0.86, i * 0.05) * 16 + (wrap > 0 ? sn(t, 0.3, i * 0.2) * 7 : 0);
              return <path key={i} d={`M${x} 112H${x + q + 1}Q${x + q + 1 + k * 1.6} 560 ${x + q + 1 + k} ${bot}Q${x + q / 2 + k} ${bot + 12} ${x + k} ${bot}Q${x + k * 1.6} 560 ${x} 112Z`} fill={i % 2 ? '#d8493a' : '#ee6650'} stroke="#7d1f1c" strokeWidth={4} strokeLinejoin="round" />;
            })}
          </g>
        )}
      </Stage>
      {/* an old film: this one is not the good one */}
      <rect width={1920} height={1080} fill="#e9c98c" opacity={0.3} style={{mixBlendMode: 'multiply'}} />
      <g fill="#fff7e2" opacity={0.95}>
        <rect width={96} height={1080} fill="#3a2a22" />
        <rect x={1824} width={96} height={1080} fill="#3a2a22" />
        {[...Array(9)].flatMap((_, i) => [24, 1848].map((x) => <rect key={x + i} x={x} y={((i * 130 + t * 420) % 1170) - 90} width={48} height={66} rx={10} />))}
      </g>
      <Cross t={t} a={not} x={1500} y={280} s={120} />
    </g>
  );
};

/* ================================================================== 8 ================================================================== */
/** things he might build, only their edges */
const Built: React.FC<T & {a: number; b: number}> = ({t, a, b}) => {
  const d = [
    'M1190 968V880H1260V800H1330V720H1400V640H1470V968Z',
    'M640 968V760M520 760H760M560 968L580 760M720 968L700 760M590 760V660H690V760M610 660Q640 610 670 660',
    'M770 520Q800 380 940 360Q1010 380 1030 470M860 470q0 -40 40 -40q40 0 40 40q0 40 -40 40q-40 0 -40 -40',
  ];
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      {d.slice(0, 2).map((p, i) => {
        const k = pr(t, a + i * 0.45, a + i * 0.45 + 0.4, back),
          f = Math.max(0, t - b - i * 0.08),
          y = 1500 * f * f;
        return k <= 0 || y > 700 ? null : (
          <g key={i} transform={`translate(${i ? -230 : -500} ${y + (1 - k) * 60})`} opacity={cl(k)}>
            <path d={p} stroke="#fff" strokeWidth={15} opacity={0.8} />
            <path d={p} stroke="#1c7f8c" strokeWidth={6} strokeDasharray="2 15" />
          </g>
        );
      })}
    </g>
  );
};
const S8: React.FC<T> = ({t}) => {
  const itches = wd(8, 'itches'),
    scratches = wd(8, 'scratches'),
    c1 = scratches - 0.18,
    walks = wd(8, 'walks'),
    c2 = wd(8, 'Row') - 0.12,
    gasps = wd(8, 'gasps'),
    c3 = wd(8, 'In') - 0.12,
    build = wd(8, 'build'),
    but = wd(8, 'But'),
    remember = wd(8, 'remember'),
    where = wd(8, 'where'),
    put = wd(8, 'put');
  const X0 = 866;
  if (t < c1) {
    const v = fly(t, [[90, 950, 440, 1.45], [itches, 960, 400, 1.6]], 0),
      q = pr(t, itches - 0.35, itches),
      s = -304 + sn(t, 2.2) * 6 + sn(t, 0.13) * 5 * q;
    return (
      <Stage t={t} v={v}>
        <Wall t={t} base="near" s={s} up={palm(HIGH)} low={palm(LOW - 60)} mood={q > 0.5 ? 'itch' : 'focus'} lx={mix(0.7, 0.95, q)} ly={mix(0, 0.75, q)} />
        {q > 0 && (
          <g transform={`translate(${WALL + (s + 178) * K} 396)`} stroke="#e5484d" strokeLinecap="round" fill="none" opacity={q}>
            <circle cx={-7} cy={0} r={9 + 2 * sn(t, 0.26)} fill="#ff6a5e" stroke="none" opacity={0.6} />
            {[0, 1, 2].map((i) => (
              <path key={i} transform={`rotate(${46 + i * 44}) translate(0 ${-13 - sn(t, 0.2, i * 0.3) * 3})`} d="M0 0l3 -7l-6 -5l5 -8" strokeWidth={4.5} strokeLinejoin="round" />
            ))}
          </g>
        )}
      </Stage>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 930, 520, 1.2], [walks, 930, 520, 1.18], [c2, 1080, 530, 1.14]], 0),
      n = Math.max(0, (t - walks) / 0.31),
      x = kf(t, [[walks, X0], [c2 - 0.02, 1312]], lin),
      hit = wd(8, 'through') + 0.05;
    return (
      <Stage t={t} v={v}>
        {t < hit && <Dots t={t} a={hit - 0.42} b={hit + 1} />}
        <Falling t={t} a={hit} />
        <Walk t={t} id="itch" x={x} n={n} mood={t < walks - 0.15 ? 'grin' : 'happy'} lx={0.6} ly={-0.4} />
        <Mic t={t} x={MX + 60} y={MY} feel={t > hit - 0.2 ? 'shock' : 'chat'} lx={1} {...(t > hit ? {gl: [-66, 20, 20] as any, gr: [66, 20, -20] as any} : {})} />
      </Stage>
    );
  }
  if (t < c3) {
    const v = fly(t, [[c2, 960, 580, 1.02], [gasps, 960, 570, 1.12], [c3, 960, 570, 1.16]], 0.5);
    return (
      <RowTwo
        t={t}
        v={v}
        q={{feel: t > gasps - 0.12 ? 'shock' : 'smile', mood: t > gasps - 0.12 ? 'shock' : 'happy', lean: -5 * pr(t, gasps - 0.1, gasps + 0.15, back), hop: 24 * pr(t, gasps - 0.1, gasps + 0.1, eo), ly: 0}}
        over={
          <Layer v={v}>
            <Popcorn t={t} a={gasps - 0.05} x={1090} y={640} n={30} />
            <g transform={`translate(1130 ${742 - 24 * pr(t, gasps - 0.1, gasps + 0.1, eo)}) rotate(${-8 + 10 * bump(t, gasps - 0.1, 0.4)})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
              <path d="M-62 -70L-46 84H46L62 -70Z" fill="#fffdf6" />
              {[-1, 0, 1].map((i) => (
                <path key={i} d={`M${i * 38 - 9} -70L${i * 29 - 7} 84H${i * 29 + 9}L${i * 38 + 11} -70Z`} fill={RED} stroke="none" />
              ))}
              <path d="M-62 -70L-46 84H46L62 -70Z" fill="none" />
            </g>
          </Layer>
        }
      />
    );
  }
  const v = fly(t, [[c3, 1010, 540, 1.14], [but, 1010, 520, 1.2], [remember, 1120, 440, 1.42], [104, 1130, 420, 1.55]], 0),
    turn = pr(t, remember, remember + 0.3);
  return (
    <Stage t={t} v={v}>
      <Built t={t} a={build - 0.15} b={but} />
      <Dots t={t} a={where} b={put + 1.05} />
      <g transform={`translate(${sn(t, 0.12) * 1.6 * (t > but ? 1 : 0)} 0)`}>
        <Actor t={t} id="stand" x={1318} y={FLOOR} sy={1 + 0.025 * bump(t, but, 0.3)} mood={t > remember ? 'worry' : t > but ? 'shock' : 'proud'} lx={t < but ? kf(t, [[c3, 0.2], [build, -0.9], [but, -0.6]]) : mix(0.3, -1, turn)} seed={0.1} />
      </g>
      {t > put && [0, 1].map((i) => <path key={i} d="M0 -16Q13 6 0 12Q-13 6 0 -16Z" transform={`translate(${1246 - i * 30 - 30 * ((t * 0.9 + i * 0.5) % 1)} ${270 + i * 34 + ((t * 0.9 + i * 0.5) % 1) * 50})`} fill="#7fd0ee" stroke={INKY} strokeWidth={3} />)}
    </Stage>
  );
};

/* ================================================================== 9 ================================================================== */
const S9: React.FC<T> = ({t}) => {
  const away = wd(9, 'away'),
    would = wd(9, 'would'),
    turns = wd(9, 'turns'),
    looks = wd(9, 'looks'),
    c1 = wd(9, 'finds') - 0.12,
    handle = wd(9, 'handle'),
    c2 = wd(9, 'opens') - 0.25,
    door = wd(9, 'door', 2),
    goes = wd(9, 'goes'),
    inn = wd(9, 'in'),
    wipes = wd(9, 'wipes'),
    feet = wd(9, 'feet'),
    c3 = wd(9, 'Row') - 0.15,
    nods = wd(9, 'nods');
  if (t < c1) {
    const v = fly(t, [[103.3, 1130, 420, 1.5], [away, 1160, 500, 1.24], [turns, 1160, 500, 1.24], [c1, 1130, 480, 1.36]], 0),
      ph = t < turns ? 0 : t < looks - 0.35 ? 1 : 2,
      hop = would - 0.55;
    return (
      <Stage t={t} v={v}>
        <Mic t={t} x={mix(1950, 1560, pr(t, hop - 0.5, hop + 0.2, eo)) + 10 * Math.max(0, t - would - 0.6) * 9} y={MY - 40 * Math.abs(Math.sin(Math.PI * 2 * cl((t - hop + 0.5) / 0.7)))} s={0.96} feel={t < turns ? 'sly' : 'shock'} lx={t < turns ? 0.8 : -1} hat={1} gr={t < turns ? [92, 6, 60] : undefined} kind={t < turns ? 'point' : 'open'} />
        {ph === 0 && <Actor t={t} id="stand" x={1318} y={FLOOR} mood="worry" lx={kf(t, [[away - 0.5, -1], [away - 0.2, 1]])} />}
        {ph === 1 && <Walk t={t} id="walk" x={mix(1324, 1304, pr(t, turns, looks - 0.35, lin))} n={(t - turns) / 0.24} flip mood="focus" lx={0.8} />}
        {ph === 2 && <Wall t={t} base="one" side={-1} s={-420} s0={-420} mood="focus" lx={0.95} ly={kf(t, [[looks, -0.6], [looks + 0.5, 0.3]])} />}
      </Stage>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 1070, 560, 1.22], [c2, 1066, 590, 1.38]], 0);
    return (
      <Stage t={t} v={v} id="stage_blur">
        <KnobHand x={WALL} y={KNOB} s={0.98} reach={mix(330, 0, pr(t, c1, handle - 0.05, eio))} grip={pr(t, handle - 0.2, handle + 0.08)} turn={-46 * pr(t, handle + 0.18, handle + 0.5, eio)} />
      </Stage>
    );
  }
  if (t < c3) {
    const v = fly(t, [[c2, 1100, 520, 1.22], [door, 1060, 530, 1.18], [inn, 960, 540, 1.14], [c3, 900, 600, 1.3]], 0),
      open = pr(t, wd(9, 'opens'), door + 0.35, eio),
      step = goes - 0.05,
      shutA = inn + 0.12,
      shutB = wipes - 0.05,
      y = (FLOOR - KNOB) / K;
    const wipe = t > wipes - 0.05;
    return (
      <Stage t={t} v={v}>
        <Mic t={t} x={1516 + (t > feet - 0.4 ? sn(t, 0.26) * 16 : 0)} y={MY} s={0.96} feel={t > feet - 0.4 ? 'proud' : 'chat'} lx={-1} hat={1} a={t > feet - 0.4 ? sn(t, 0.26) * 5 : 0} />
        {t > feet - 0.4 && <Poof t={t} a={feet - 0.2} x={1516} y={MY + 2} r={110} n={9} c="#ffffff" />}
        {t < step && <Wall t={t} base="one" side={-1} s={mix(-316, -346, open)} s0={-316} up={{y, on: 1, fist: true, dx: -150 * open}} mood="focus" lx={0.9} ly={0.5} />}
        {t >= step && t < shutA && <Walk t={t} id="walk" x={kf(t, [[step, 1250], [shutA, 884]], lin)} n={(t - step) / 0.2} flip mood="calm" lx={0.4} />}
        {t >= shutA && !wipe && <Wall t={t} base="one" s={mix(-262, -316, pr(t, shutA, shutB - 0.12, eio))} s0={-300} up={{y, on: 1, fist: true, dx: 46 * (1 - pr(t, shutA, shutB - 0.12, eio))}} mood="calm" lx={0.7} ly={0.6} />}
        {wipe && (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <Poof key={i} t={t} a={wipes + 0.1 + i * 0.24} x={840 + (i % 2 ? 46 : -46)} y={FLOOR} r={90} n={7} c="#ffffff" />
            ))}
            <Actor t={t} id="stand" x={840 + sn(t, 0.32) * 13} y={FLOOR} a={sn(t, 0.32) * -1.6} mood="calm" ly={0.95} shut={0.2} />
          </g>
        )}
        <Toc t={t} a={shutB - 0.1} x={WALL} y={KNOB} side={-1} />
      </Stage>
    );
  }
  const v = fly(t, [[c3, 960, 580, 1.04], [nods + 1, 960, 610, 1.16]], 0.4);
  return <RowTwo t={t} v={v} q={{feel: 'calm', mood: t > nods + 0.4 ? 'happy' : 'focus', nod: (i) => nodAt(t, i ? nods + 0.32 + (i % 5) * 0.03 : nods - 0.2) * 1.3, ly: 0.1}} />;
};

/* ================================================================== 10 ================================================================== */
const HX = 716, // where the handle of the case is before he has moved it
  HY = 616;
const Feather: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 -44V-8" stroke="#a9742c" />
    <rect x={-58} y={-8} width={116} height={82} rx={10} fill="#fff7e2" />
    <circle cy={6} r={6} fill="#a9742c" />
    <path d="M-34 60Q-22 18 34 14Q32 50 -20 54Z" fill="#7fc4e8" />
    <path d="M-40 66Q-10 40 22 24" fill="none" />
  </g>
);
/** the treasure case. It stands beside him, and the handle is at the end he pulls */
const Trunk: React.FC<{x: number; o: number}> = ({x, o}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${HY})`} opacity={o} strokeLinejoin="round" strokeLinecap="round" fill="none">
      {([['#ffffff', 18], ['#1c7f8c', 7]] as [string, number][]).map(([c, w], i) => (
        <g key={i} stroke={c} strokeWidth={w}>
          <path d="M-44 104L-6 40Q0 14 4 -4M-44 190L18 60Q24 30 4 -4" />
          <rect x={-350} y={66} width={306} height={FLOOR - HY - 54} rx={24} fill={i ? '#dff7fb' : 'none'} fillOpacity={0.6} />
          <path d={`M-290 66V${FLOOR - HY + 12}M-104 66V${FLOOR - HY + 12}`} />
        </g>
      ))}
      <g transform="translate(-190 268)" stroke="#1c7f8c" strokeWidth={5} fill="#ffe08a">
        <circle cx={-42} cy={34} r={30} />
        <circle cx={36} cy={38} r={27} />
        <circle cx={-4} cy={6} r={31} />
        <path d="M-56 -22L-64 -76L-36 -48L-10 -86L14 -48L44 -76L36 -22Z" fill="#ffd23a" />
      </g>
    </g>
  );
/** the boy, the handle and what hangs on it. dx = how far the case has come */
const Haul: React.FC<T & {dx: number; a: number; mood?: Feel; blush?: number; glow?: number}> = ({t, dx, a, mood = 'strain', blush = 0, glow = 0}) => (
  <g>
    <Trunk x={HX + dx} o={glow} />
    {glow > 0 && <g opacity={glow}><Feather x={HX + dx - 250} y={HY + 112} a={sn(t, 1.3) * 6} s={0.85} /></g>}
    <PullBoy t={t} hx={HX + dx} hy={HY} a={a} flip mood={mood} blush={blush} lx={0.6} ly={0.8} />
  </g>
);
const S10: React.FC<T> = ({t}) => {
  const treasure = wd(10, 'treasure'),
    c1 = wd(10, 'empty') - 0.25,
    swings = wd(10, 'swings'),
    full = wd(10, 'full'),
    down = wd(10, 'down'),
    c2 = wd(10, 'So') - 0.12,
    bends = wd(10, 'bends'),
    leans = wd(10, 'leans'),
    pulls = wd(10, 'pulls'),
    red = wd(10, 'red'),
    size = wd(10, 'size'),
    weight = wd(10, 'weight'),
    ouch = wd(10, 'back', 2);
  if (t < c1) {
    const v = fly(t, [[116.3, 960, 540, 1.1], [c1, 860, 620, 1.36]], 0.3);
    return (
      <Stage t={t} v={v}>
        <Glow x={HX} y={890} r={230 * pr(t, treasure - 0.3, treasure)} c="#ffe08a" o={0.8} />
        {[0, 1, 2, 3].map((i) => (
          <Spark key={i} x={HX + [-80, 40, 90, -20][i]} y={820 + [0, -70, 60, 90][i]} r={52 * Math.abs(sn(t, 1.1, i * 0.27)) * pr(t, treasure - 0.2, treasure + 0.1)} c="#fff3b0" />
        ))}
        <Actor t={t} id="stand" x={1000} y={FLOOR} flip mood={t > treasure ? 'grin' : 'happy'} lx={0.9} ly={0.9} sy={1 + 0.03 * bump(t, treasure, 0.35)} />
        <Mic t={t} x={MX} y={MY} feel="joy" lx={0.8} />
      </Stage>
    );
  }
  if (t < c2) {
    const v = knock(fly(t, [[c1, 960, 540, 1.1], [full, 960, 540, 1.14], [c2, 960, 580, 1.24]], 0.4), t, down, 16),
      h = pr(t, full + 0.1, down, ei),
      sw = Math.sin((t - swings) * 5.2) * 11 * (1 - pr(t, full - 0.3, full + 0.1));
    return (
      <Stage t={t} v={v} id="stage_blur">
        <g transform={`translate(${h * sn(t, 0.1) * 3} ${h * sn(t, 0.13) * 2})`}>
          <HangFist x={960} y={mix(500, 640, h)} s={1.25} a={sw} stretch={0} />
        </g>
        {h < 0.2 && t > swings - 0.1 && t < full && [-1, 1].map((d) => <path key={d} d={`M${960 + d * 260} 470Q${960 + d * 290} 560 ${960 + d * 250} 640`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={cl((d * sw) / 8)} />)}
        <Pop t={t} a={wd(10, 'empty')} b={full - 0.1} x={1540} y={300} s={104} c="#ffffff">
          empty
        </Pop>
        <Pop t={t} a={full} x={1450} y={mix(300, 760, pr(t, down - 0.15, down + 0.15, ei))} s={150} c={GOLD}>
          full
        </Pop>
      </Stage>
    );
  }
  const jerk = 46 * pr(t, red + 0.05, red + 0.2, eo) + 40 * pr(t, weight + 0.35, weight + 0.5, eo),
    v = knock(fly(t, [[c2, 850, 640, 1.34], [leans, 850, 600, 1.26], [red, 840, 560, 1.42], [size, 760, 640, 1.3], [ouch - 0.2, 700, 580, 1.2], [132.3, 660, 570, 1.24]], 0), t, red + 0.18, 12),
    hold = cl((t - pulls) / 0.3),
    a = kf(t, [[bends, -5], [leans, -3], [leans + 0.5, 5], [pulls, 4], [pulls + 0.5, 9], [red, 10], [red + 0.35, 6], [weight, 8], [weight + 0.5, 7]]) + hold * sn(t, 0.14) * 0.5,
    glow = cl(pr(t, size - 0.1, size + 0.15) - pr(t, weight + 1, weight + 1.4)),
    sag = pr(t, bends, pulls);
  return (
    <Stage t={t} v={v}>
      {/* the floor feels it, too */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${HX + jerk - 260 - i * 30} ${978 + i * 22}Q${HX + jerk} ${978 + i * 22 + 26 * sag * (1 - i * 0.25)} ${HX + jerk + 260 + i * 30} ${978 + i * 22}`} stroke="#7a4b22" strokeWidth={5} fill="none" opacity={0.65 * sag} strokeLinecap="round" />
      ))}
      <ellipse cx={HX + jerk} cy={986} rx={190} ry={14} fill="#5a2f12" opacity={0.2 * sag} />
      {t < bends - 0.05 ? <Wall t={t} base="one" side={-1} wall={HX} s={-330} s0={-330} mood="focus" lx={0.7} ly={1} /> : <Haul t={t} dx={jerk} a={a} mood={t < pulls - 0.1 ? 'focus' : 'strain'} blush={cl((t - pulls) / (red - pulls)) * 1.35} glow={glow} />}
      <Poof t={t} a={red + 0.18} x={HX + 70} y={972} r={150} n={11} c="#ffffff" />
      <Poof t={t} a={weight + 0.48} x={HX + 110} y={972} r={150} n={11} c="#ffffff" />
      {t > red - 0.4 && t < ouch && [0, 1].map((i) => <path key={i} d="M0 -14Q12 6 0 11Q-12 6 0 -14Z" transform={`translate(${1005 + jerk + i * 34 + 30 * ((t * 1.3 + i * 0.5) % 1)} ${330 + ((t * 1.3 + i * 0.5) % 1) * 60})`} fill="#7fd0ee" stroke={INKY} strokeWidth={3} />)}
      <Pop t={t} a={size} b={ouch - 0.25} x={440} y={420} s={92} c="#ffffff">
        size
      </Pop>
      <Pop t={t} a={weight} b={ouch - 0.2} x={440} y={536} s={104} c={GOLD}>
        weight
      </Pop>
      <Mic t={t} x={mix(MX + 20, 170, pr(t, size - 0.9, size - 0.2, eio))} y={MY} s={1} feel={t > ouch - 0.25 ? 'pain' : 'worry'} lx={t > ouch ? 0 : 1} bend={t > ouch - 0.25 ? 84 * pr(t, ouch - 0.2, ouch + 0.1, back) : hold * 14} red={0.6 * pr(t, ouch, ouch + 0.4)} {...(t > ouch - 0.2 ? {gl: [-74, 150, 60] as any} : {})} />
    </Stage>
  );
};

/* ================================================================== 11 ================================================================== */
/** the man in the last row, and what he thinks of the view */
const LastMan: React.FC<T & {jump?: number; shake?: number}> = ({t, jump = 0, shake = 0}) => (
  <g transform={`translate(0 ${-jump * 150})`}>
    <GuestBack t={t} i={0} x={1390} y={880} s={1.25} a={sn(t, 0.5) * 9 * shake + (jump > 0 ? -4 : 0)} />
    <g transform={`translate(${1560 + sn(t, 0.16) * 14 * shake} ${800 - jump * 120}) rotate(${sn(t, 0.16) * 16 * shake})`}>
      <path d="M-14 260L4 60" stroke={INKY} strokeWidth={74} strokeLinecap="round" />
      <path d="M-14 260L4 60" stroke="#2f4a7a" strokeWidth={62} strokeLinecap="round" />
      <Opera x={6} y={-22} s={1.35} />
      <path d="M-30 26C-40 -14 -22 -34 6 -32C36 -32 50 -10 40 24C32 52 -20 54 -30 26Z" fill="#d99a68" stroke={INKY} strokeWidth={6} />
      <path d="M-24 -6Q6 -20 40 -6M-26 12Q6 0 42 12" stroke={INKY} strokeWidth={4} fill="none" />
    </g>
  </g>
);
const S11: React.FC<T> = ({t}) => {
  const cannot = wd(11, 'cannot'),
    c1 = wd(11, 'So') - 0.12,
    bigger = wd(11, 'everything'),
    huge = wd(11, 'Huge'),
    eyes = wd(11, 'eyes'),
    name = wd(11, 'exaggeration'),
    c2 = wd(11, 'At') - 0.12,
    much = wd(11, 'much'),
    c3 = wd(11, 'On') - 0.12,
    right = wd(11, 'right');
  if (t < c1) {
    const v = fly(t, [[132, 960, 560, 1.06], [c1, 990, 550, 1.14]], 0.6);
    return (
      <BackRow t={t} v={v} front={<LastMan t={t} shake={pr(t, cannot - 0.2, cannot)} />}>
        <Actor t={t} id="stand" x={960} y={566} gh={152} mood="sad" />
      </BackRow>
    );
  }
  if (t < c2) {
    const z = pr(t, huge - 0.1, eyes, eio) - pr(t, name - 0.55, name - 0.05, eio),
      v = fly(t, [[c1, 960, 500, 1.24], [bigger, 960, 540, 1.06], [name, 960, 540, 1.06], [c2, 960, 540, 1.1]], 0),
      big = t > bigger - 0.05,
      g = GH * (1 + 0.9 * z);
    return (
      <Stage t={t} v={v}>
        {t > bigger - 0.05 && t < bigger + 0.7 && <Rays x={960} y={420} c="#ffffff" o={0.5 * bump(t, bigger - 0.05, 0.75)} a={t * 14} />}
        {big ? (
          <Actor t={t} id="big" x={960} y={mix(FLOOR, 1560, z)} gh={g * (0.9 + 0.1 * pr(t, bigger - 0.05, bigger + 0.35, back))} mood="shock" wide={1 + 0.75 * z} lx={sn(t, 1.3) * 0.2} seed={0.9} />
        ) : (
          <Actor t={t} id="stand" x={960} y={FLOOR} mood="sad" />
        )}
        <Pop t={t} a={name - 0.1} b={c2 + 0.1} x={960} y={860} s={132} c={GOLD}>
          exaggeration
        </Pop>
      </Stage>
    );
  }
  if (t < c3) {
    const v = fly(t, [[c2, 960, 560, 1.08], [much, 800, 590, 1.3]], 0.4),
      j = t < much - 0.55 ? 0 : t - much + 0.55,
      slice = (i: number): [number, number, number] => [508 + i * 24 + (i - 1.6) * 90 * j, 858 - (980 + i * 90) * j + 1150 * j * j, (i - 1.5) * 170 * j];
    return (
      <Place id="breakfast" v={v} d={1}>
        <clipPath id="table">
          <rect x={0} y={-300} width={1920} height={1180} />
        </clipPath>
        <g clipPath="url(#table)">
          <Actor t={t} id="big" x={728} y={1330 - 26 * bump(t, c2 + 0.1, 0.3)} gh={980} shadow={0} mood="shock" wide={1.25} seed={0.9} />
        </g>
        {j > 0 &&
          [0, 1, 2, 3].map((i) => {
            const [x, y, a] = slice(i);
            return y > 870 ? null : (
              <g key={i} transform={`translate(${x} ${y}) rotate(${a})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
                <path d="M-46 48V-20Q-66 -52 -28 -56H28Q66 -52 46 -20V48Z" fill="#c98a45" />
                <path d="M-34 38V-18Q-48 -42 -22 -44H22Q48 -42 34 -18V38Z" fill="#f6dba6" stroke="none" />
              </g>
            );
          })}
        <Cross t={t} a={much} x={1240} y={330} s={110} />
      </Place>
    );
  }
  const v = fly(t, [[c3, 960, 460, 1.3], [right, 970, 500, 1.18], [145.5, 960, 520, 1.12]], 0.5),
    j = bump(t, right - 0.05, 0.6) + 0.6 * bump(t, right + 0.55, 0.45);
  return (
    <BackRow t={t} v={v} front={<LastMan t={t} jump={j} />}>
      <Actor t={t} id="big" x={960} y={566} gh={158 * (1 + 0.12 * bump(t, right - 0.15, 0.4))} mood="shock" wide={1.35} seed={0.9} />
    </BackRow>
  );
};

/* ================================================================== 12 ================================================================== */
/** stone that grows out of a hand: blocks along the line, on the far side of it */
const Stones: React.FC<T & {a: number}> = ({t, a}) => (
  <g stroke="#b9a68c" strokeWidth={4} strokeLinejoin="round">
    {[...Array(15)].flatMap((_, r) => {
      const y = FLOOR - 4 - (r + 1) * 58,
        far = Math.abs(y + 29 - (FLOOR - HIGH * K)) / 58;
      return [0, 1, 2].map((c) => {
        const q = a + far * 0.045 + c * 0.13,
          k = t < q ? 0 : pr(t, q, q + 0.28, back),
          w = c === 0 ? (r % 2 ? 96 : 62) : 96,
          x = WALL + 3 + (c === 0 ? 0 : (r % 2 ? 96 : 62) + (c - 1) * 96);
        if (k <= 0 || (c === 2 && r % 2)) return null;
        return (
          <g key={`${r}_${c}`} transform={`translate(${x} ${y + 29}) scale(${k} ${k}) translate(0 -29)`}>
            <rect width={w} height={58} rx={7} fill={['#fff8ea', '#f6ead6', '#fdf1de', '#efe2cc'][(r * 3 + c) % 4]} />
            <path d={`M10 12H${w * 0.6}`} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
          </g>
        );
      });
    })}
  </g>
);
const DREAM_DY = -72; // the painting moves up a little, so that its floor meets the stage floor under his feet
/** a small palace of somebody else's */
const Mini: React.FC<{kind: number}> = ({kind}) => (
  <g stroke={INKY} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-700} y={-500} width={1400} height={760} fill={['#cfeefc', '#ffe3c2', '#d9f2d0', '#ffd9e2'][kind]} stroke="none" />
    <rect x={-700} y={200} width={1400} height={400} fill={['#ffffff', '#f2c98a', '#8ccf7a', '#ffffff'][kind]} stroke="none" />
    {kind === 0 && (
      <g fill="#a9dcf5">
        <path d="M-220 220V-20L-160 -150L-100 -20V220ZM100 220V-20L160 -150L220 -20V220Z" />
        <path d="M-120 220V-80L0 -300L120 -80V220Z" fill="#c9ecfb" />
        <path d="M-40 220V100Q0 40 40 100V220Z" fill="#5aa9d6" />
        <path d="M0 -270L-50 -90M160 -120L130 -20" stroke="#fff" />
      </g>
    )}
    {kind === 1 && (
      <g fill="#f3a53a">
        <path d="M-230 220V20H230V220Z" fill="#f7c873" />
        <path d="M-200 20C-250 -80 -150 -120 -140 -180C-130 -120 -30 -80 -80 20ZM80 20C30 -80 130 -120 140 -180C150 -120 250 -80 200 20Z" />
        <path d="M-90 20C-170 -130 -20 -190 0 -300C20 -190 170 -130 90 20Z" fill="#e8694f" />
        <path d="M-45 220V120Q0 40 45 120V220Z" fill="#9c4a2a" />
      </g>
    )}
    {kind === 2 && (
      <g>
        <path d="M-34 240Q-20 60 -60 -20H60Q20 60 40 240Z" fill="#9a6538" />
        <path d="M-190 -20C-300 -60 -240 -200 -130 -180C-120 -300 110 -310 130 -190C250 -200 290 -60 190 -20Z" fill="#4fa858" />
        <path d="M-110 0V-120L-50 -190L10 -120V0Z" fill="#f7d9a0" />
        <path d="M10 0V-90L70 -150L130 -90V0Z" fill="#e8694f" />
        <path d="M-66 0V-60H-34V0ZM56 -10V-56H84V-10Z" fill="#7a4b22" />
      </g>
    )}
    {kind === 3 && (
      <g>
        <path d="M-210 220V0H210V220Z" fill="#fff2f6" />
        <circle cx={-150} cy={-50} r={62} fill="#f3a53a" />
        <circle cx={150} cy={-50} r={62} fill="#f3a53a" />
        <path d="M-90 0Q-90 -170 0 -170Q90 -170 90 0Z" fill="#f28fb0" />
        <circle cy={-196} r={34} fill={RED} />
        <path d="M-40 220V130Q0 70 40 130V220Z" fill="#8a4a2a" />
        {[-150, -90, 90, 150].map((x) => (
          <path key={x} d={`M${x} 60V150`} stroke="#f28fb0" strokeWidth={18} />
        ))}
      </g>
    )}
  </g>
);
const Bubbles12: React.FC<T & {a: number; end: number}> = ({t, a, end}) => (
  <g>
    {[[196, 250, 330, 0, 190, 430], [560, 150, 330, 1, 520, 420], [1390, 170, 330, 2, 1390, 430], [1740, 270, 330, 3, 1700, 430]].map(([x, y, w, kind, tx, ty], i) => {
      const k = t < a + 0.12 * i ? 0 : pr(t, a + 0.12 * i, a + 0.12 * i + 0.4, back) * (t < end + i * 0.05 ? 1 : 0);
      return (
        <g key={i}>
          <Thought t={t} id={`mini${i}`} x={x} y={y} w={w} k={k} tx={tx} ty={ty} pic="stage_blur" px={0} py={0} pz={0.44}>
            <Mini kind={kind} />
          </Thought>
          <Poof t={t} a={end + i * 0.05} x={x} y={y} r={130} c="#ffffff" />
        </g>
      );
    })}
  </g>
);
/** what the child sees: the pearl palace, with a rabbit on the highest tower */
const HerPalace: React.FC<T & {id: string; x: number; y: number; w: number; k: number; tx: number; ty: number}> = ({t, id, x, y, w, k, tx, ty}) => (
  <Thought t={t} id={id} x={x} y={y} w={w} k={k} tx={tx} ty={ty} pic="dream" px={1010} py={130} pz={w / 1000}>
    <Rabbit t={t} x={1078} y={20} s={0.72} hop={0.6} />
    <Glow x={635} y={68} r={110} c="#ffffff" o={0.6} />
  </Thought>
);
const S12: React.FC<T> = ({t}) => {
  const flat = wd(12, 'flat'),
    stone = wd(12, 'stone'),
    towers = wd(12, 'towers'),
    moon = wd(12, 'moon'),
    c1 = wd(12, 'Mime') - 0.1,
    idea = wd(12, 'imagination'),
    without = wd(12, 'Without'),
    c2 = wd(12, 'yours', 2) + 0.42,
    pat = wd(12, 'patting');
  const m1 = wd(12, 'He') - 0.12,
    m2 = wd(12, 'gives') - 0.22,
    alone = wd(12, 'alone');
  if (t > m1 && t < m2) {
    // somebody in row two has a stone in her hands
    const v = fly(t, [[m1, 960, 580, 1.04], [alone, 1000, 620, 1.24], [m2, 1010, 625, 1.3]], 0.4),
      k = t < alone - 0.12 ? 0 : pr(t, alone - 0.12, alone + 0.28, back);
    return (
      <RowTwo
        t={t}
        v={v}
        q={{feel: t > alone ? 'smile' : 'puzzled', mood: t > alone ? 'happy' : 'focus', lean: 0, clx: 0.8, cly: t > alone ? 0.1 : -0.2, lx: 0, ly: 0.1}}
        over={
          <Layer v={v}>
            {k > 0 && (
              <g transform={`translate(1150 ${606 + sn(t, 1.6) * 7}) rotate(${sn(t, 2.1) * 4}) scale(${k})`}>
                <Glow x={0} y={0} r={190} c="#fff3bf" o={0.9} />
                <rect x={-66} y={-42} width={132} height={84} rx={12} fill="#fffaf0" stroke={INKY} strokeWidth={7} />
                <path d="M-46 -22H26" stroke="#e8d9bd" strokeWidth={9} strokeLinecap="round" />
                <Spark x={78} y={-58} r={36 + 10 * sn(t, 0.7)} c="#ffffff" />
              </g>
            )}
          </Layer>
        }
      />
    );
  }
  if (t < c1) {
    const v = fly(t, [[145, 960, 540, 1.1], [149.2, 930, 520, 1.18], [flat, 1000, 420, 1.58], [stone - 0.2, 1000, 420, 1.6], [towers, 980, 500, 1.2], [moon, 950, 540, 1.062], [c1, 950, 540, 1.062]], 0),
      hand = wd(12, 'gives'),
      s = kf(t, [[145, -300], [146.4, -262], [148.2, -300], [hand, -262], [stone, -262], [moon, -300]]),
      grow = pr(t, towers - 0.3, moon + 0.1, eio) * 1500;
    return (
      <g>
        <Stage t={t} v={v} dust={false}>
          {grow > 0 && (
            <g>
              <clipPath id="spread">
                <circle cx={WALL} cy={FLOOR - HIGH * K} r={grow} />
              </clipPath>
              <g clipPath="url(#spread)">
                <Pic id="dream" x={-96} y={-54 + DREAM_DY} w={2112} />
                <Glow x={635} y={68 + DREAM_DY + 24} r={150 * pr(t, moon - 0.1, moon + 0.3, back)} c="#ffffff" o={0.9} />
              </g>
              {grow < 1490 && <circle cx={WALL} cy={FLOOR - HIGH * K} r={grow} fill="none" stroke="#fff" strokeWidth={14} opacity={0.8} />}
            </g>
          )}
          <Stones t={t} a={stone - 0.12} />
          <Wall t={t} base="near" s={s} up={palm(HIGH)} low={palm(LOW - 60)} mood={t > towers ? 'happy' : 'focus'} lx={t > towers ? 0.4 : 0.8} ly={t > towers ? -0.8 : 0} />
          {t < m1 && <Mic t={t} x={MX + 40} y={MY} s={1} feel={t > wd(12, 'strange') - 0.1 ? 'sly' : 'chat'} lx={t > wd(12, 'strange') ? 0 : 0.9} bend={24 * pr(t, wd(12, 'strange') - 0.2, wd(12, 'strange') + 0.2)} />}
          {t > flat && t < stone + 0.3 && <Glow x={WALL} y={FLOOR - (HIGH + 50) * K} r={110 * bump(t, flat, stone + 0.3 - flat)} c="#fff0b0" o={0.8} />}
        </Stage>
        <Motes t={t} n={t > towers ? 46 : 20} c="#ffffff" o={0.8} r={t > towers ? 4 : 3} />
      </g>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 960, 540, 1.0], [without, 960, 530, 1.05]], 0.5),
      gone = t > without + 0.12;
    return (
      <RowTwo
        t={t}
        v={v}
        q={{feel: gone ? 'puzzled' : 'joy', mood: gone ? 'sad' : 'happy', cly: gone ? 0 : -0.9, clx: gone ? 0.3 : -0.1, lx: 0, ly: -0.8}}
        over={
          <Layer v={v}>
            <Bubbles12 t={t} a={idea - 0.35} end={without + 0.05} />
            <HerPalace t={t} id="hers" x={960} y={214} w={560} k={gone ? 0 : pr(t, idea - 0.1, idea + 0.35, back)} tx={850} ty={560} />
            <Poof t={t} a={without + 0.12} x={960} y={220} r={230} n={16} c="#ffffff" />
          </Layer>
        }
      />
    );
  }
  const v = fly(t, [[c2, 930, 560, 1.14], [162, 930, 540, 1.36]], 0.4),
    p = (t - pat + 0.9) / 0.52,
    d1 = Math.abs(Math.sin(Math.PI * p)),
    d2 = Math.abs(Math.cos(Math.PI * p));
  return (
    <Place id="breakfast" v={v} d={1}>
      <clipPath id="table2">
        <rect x={0} y={-300} width={1920} height={1180} />
      </clipPath>
      <g clipPath="url(#table2)">
        <Wall t={t} base="near" s={-322 + sn(t, 1.04) * 10} wall={960} floor={1330} gh={980} up={{y: HIGH, on: d1, x0: 48, y0: HIGH - 20}} low={{y: LOW, on: d2, x0: 56, y0: LOW - 20}} mood="focus" lx={0.8} />
      </g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Toc key={i} t={t} a={pat - 0.9 + 0.26 + i * 0.26} x={962} y={1330 - ((i % 2 ? LOW : HIGH) + 60) * (980 / 1267)} />
      ))}
    </Place>
  );
};

/* ================================================================== 13 ================================================================== */
/** a costume nobody has drawn on him: we only see its edge */
const Edge: React.FC<{d: string; k: number}> = ({d, k}) =>
  k <= 0 ? null : (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={cl(k)}>
      <path d={d} stroke="#fff" strokeWidth={12} opacity={0.85} />
      <path d={d} stroke="#1c7f8c" strokeWidth={5.5} strokeDasharray="1 11" />
    </g>
  );
const S13: React.FC<T> = ({t}) => {
  const plain = wd(13, 'plain'),
    help = wd(13, 'help'),
    black = wd(13, 'black'),
    prince = wd(13, 'prince'),
    guard = wd(13, 'guard'),
    queen = wd(13, 'queen'),
    old = wd(13, 'then', 2),
    c1 = wd(13, 'His', 2) - 0.12,
    body = wd(13, 'body'),
    lang = wd(13, 'language');
  const G = 520;
  if (t < c1) {
    const v = fly(t, [[161.6, 960, 560, 1.1], [black, 960, 560, 1.16], [prince - 0.1, 690, 560, 1.5], [guard - 0.35, 690, 560, 1.5], [guard, 960, 560, 1.5], [old - 0.35, 960, 560, 1.5], [old + 0.15, 1252, 560, 1.5], [c1, 1230, 560, 1.44]], 0),
      mirror = (i: number, x0: number, x1: number, a: number, who: any) => (
        <g key={i}>
          <clipPath id={`mir${i}`}>
            <rect x={x0} y={292} width={x1 - x0} height={543} />
          </clipPath>
          <g clipPath={`url(#mir${i})`}>
            {t < a ? <Actor t={t} id="stand" x={(x0 + x1) / 2} y={816} gh={G - 20} mood={t > help + i * 0.12 ? 'proud' : t > plain ? 'worry' : 'calm'} lx={t < plain || t > help + i * 0.12 ? 0 : [0.9, i === 1 && t > plain + 0.45 ? 0.9 : -0.9, -0.9][i]} ly={t > plain && t < help ? 0.5 : 0} sy={1 + 0.035 * bump(t, help + i * 0.12, 0.35)} seed={0.4 + i * 0.7} /> : who}
            <path d={`M${x0} 500L${x0 + 150} 292H${x0 + 205}L${x0} 580Z`} fill="#fff" opacity={0.16} />
            {t > a && <rect x={x0} y={292} width={x1 - x0} height={543} fill="#fff" opacity={0.85 * (1 - pr(t, a, a + 0.3))} />}
          </g>
          <Poof t={t} a={a} x={(x0 + x1) / 2} y={560} r={150} n={10} c="#ffffff" />
        </g>
      );
    return (
      <Place id="wings" v={v} d={1}>
        <Bulbs t={t} on={0.55} />
        {mirror(
          0, 497, 719, prince - 0.1,
          <g>
            <Actor t={t} id="stand" x={608} y={816} gh={G} mood="proud" lx={kf(t, [[prince, 0], [prince + 0.3, 0.8]])} />
            <Edge k={pr(t, prince, prince + 0.3)} d="M578 322L572 278L596 298L608 268L620 298L644 278L638 322Z" />
          </g>,
        )}
        {mirror(
          1, 850, 1070, guard - 0.1,
          <g>
            <Walk t={t} id="walk" x={950} n={(t - guard) / 0.32} y={816} gh={G} mood="focus" lx={0.9} />
            <Edge k={pr(t, guard, guard + 0.3)} d="M1046 816V320L1036 344L1046 304L1056 344L1046 320" />
          </g>,
        )}
        {mirror(
          2, 1202, 1422, old - 0.05,
          <g>
            <Actor t={t} id="queen" x={1296 + sn(t, 1.7) * 3} y={816} gh={G - 14} mood="proud" lx={0.5} ly={-0.4} a={sn(t, 1.7) * 1.1} />
            <Edge k={pr(t, queen - 0.2, queen + 0.1)} d={`M${1296 + 34} 552V812`} />
            <Edge k={pr(t, queen - 0.2, queen + 0.1)} d="M1300 366L1278 330L1308 338L1316 308L1334 336L1360 326L1346 362" />
          </g>,
        )}
        <Mic t={t} x={mix(1640, 2000, pr(t, prince - 0.6, prince - 0.05, ei))} y={1016} s={1.25} feel={t > help ? 'proud' : 'chat'} lx={-0.9} ly={-0.1} />
      </Place>
    );
  }
  const v = fly(t, [[c1, 760, 560, 1.16], [lang, 960, 550, 1.1], [172, 1080, 540, 1.16]], 0),
    a1 = lang,
    a2 = wd(13, 'changing') + 0.05,
    x = kf(t, [[c1, 620], [a2, 1120], [a2 + 0.3, 1160]], lin),
    n = (t - c1) / 0.27;
  return (
    <Stage t={t} v={v}>
      {t < a1 && <Walk t={t} id="walk" x={x} n={n} mood="focus" lx={0.9} />}
      {t >= a1 && t < a2 && <Walk t={t} id="queen" x={x} n={n} mood="proud" lx={0.5} />}
      {t >= a2 && <Actor t={t} id="stand" x={kf(t, [[a2, x], [a2 + 1, x]])} y={FLOOR} mood="proud" lx={t > a2 + 0.3 ? 0 : 0.7} sy={1 + 0.05 * bump(t, a2, 0.3)} />}
      <Poof t={t} a={a1} x={x} y={600} r={260} n={14} c="#ffffff" />
      <Poof t={t} a={a2} x={kf(t, [[a2, x], [a2 + 1, x]])} y={600} r={260} n={14} c="#ffffff" />
      <Mic t={t} x={MX} y={MY} lx={0.9} />
      <Pop t={t} a={body} x={760} y={186} s={104} c={GOLD}>
        body language
      </Pop>
    </Stage>
  );
};

/* ================================================================== 14 ================================================================== */
const S14: React.FC<T> = ({t}) => {
  const visitors = wd(14, 'visitors'),
    japan = wd(14, 'Japan'),
    brazil = wd(14, 'Brazil'),
    word = wd(14, 'word'),
    laughing = wd(14, 'laughing'),
    hold = wd(14, 'hold'),
    c1 = wd(14, 'A', 2) - 0.12,
    heavy = wd(14, 'heavy', 2),
    c2 = wd(14, 'in', 2) - 0.12,
    every = wd(14, 'every');
  if (t < c1) {
    const v = fly(t, [[171.7, 960, 560, 1.02], [visitors, 960, 540, 1.1], [japan + 0.1, 880, 470, 1.38], [brazil - 0.1, 880, 470, 1.38], [brazil + 0.25, 1040, 430, 1.38], [word, 960, 520, 1.1], [laughing, 960, 520, 1.14], [c1, 960, 560, 1.22]], 0.5),
      ha = pr(t, laughing - 0.1, laughing + 0.2),
      slide = 150 * pr(t, hold - 0.3, c1 + 0.2, eio);
    return (
      <g>
        <Place id="hall" v={{...v, z: 1.42}} d={1} />
        <rect width={1920} height={1080} fill="#fff6e2" opacity={0.3} />
        <Layer v={v} d={0.8}>
          {[...Array(8)].map((_, j) => (
            <g key={j}>
              <Guest t={t} i={(j * 3 + 1) % 8} x={60 + j * 262} y={446 + (j % 2) * 10} s={0.82} seed={j * 0.21} feel={ha > 0.5 ? 'joy' : 'smile'} lx={(960 - (60 + j * 262)) / 900} ly={0.4} />
              <Seat x={60 + j * 262} y={580} s={0.86} />
            </g>
          ))}
          <rect x={-400} y={850} width={2800} height={500} fill="#caa170" />
        </Layer>
        <Layer v={v}>
          {[-60, 280, 620, 960, 1300, 1640, 1980].map((x, j) => (
            <Seat key={j} x={x} y={640} s={1.12} />
          ))}
          {[[0, 210], [3, 520], [6, 1420], [5, 1730]].map(([i, x], j) => (
            <Guest key={j} t={t} i={i} x={x} y={600 + 10 * Math.abs(sn(t, 0.3, j * 0.2)) * ha} s={1.24} seed={j * 0.4} feel={ha > 0.5 ? 'joy' : 'smile'} lx={(960 - x) / 500} ly={0} />
          ))}
          <g transform={`translate(0 ${mix(700, 0, pr(t, visitors - 0.9, visitors - 0.2, back)) + slide + ha * Math.abs(sn(t, 0.26)) * 14})`}>
            <Actor t={t} id="pair" x={960} y={1330} gh={1090} shadow={0} a={sn(t, 0.52) * 1.6 * ha + (t > japan && t < word ? kf(t, [[japan, -2.5], [brazil - 0.1, -2.5], [brazil + 0.2, 2.5], [word, 0]]) : 0)} />
          </g>
          {/* a word, looking for somebody who knows it */}
          <Bubble x={kf(t, [[word - 0.7, 560], [laughing, 1560]], lin)} y={196 - 14 * Math.abs(sn(t, 0.9))} s={0.72} k={pr(t, word - 0.8, word - 0.4, back) * (1 - pr(t, laughing - 0.15, laughing + 0.05))} lines={0} />
          {/* the edge of the stage */}
          <rect x={-400} y={968} width={2800} height={400} fill="#c98f52" stroke="#6b3f1e" strokeWidth={8} />
          <rect x={-400} y={968} width={2800} height={34} fill="#e5b273" stroke="#6b3f1e" strokeWidth={6} />
          {[...Array(9)].map((_, i) => (
            <g key={i}>
              <circle cx={120 + i * 210} cy={958} r={24} fill="#fff6cf" stroke="#6b3f1e" strokeWidth={6} />
              <Glow x={120 + i * 210} y={950} r={110} c="#fff0b8" o={0.6} />
            </g>
          ))}
        </Layer>
      </g>
    );
  }
  if (t < c2) {
    const v = knock(fly(t, [[c1, 850, 580, 1.2], [c2, 860, 560, 1.36]], 0), t, heavy, 14),
      dx = 86 + 74 * pr(t, heavy - 0.05, heavy + 0.12, eo);
    return (
      <Stage t={t} v={v}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${HX + dx - 260 - i * 30} ${978 + i * 22}Q${HX + dx} ${1004 + i * 16} ${HX + dx + 260 + i * 30} ${978 + i * 22}`} stroke="#7a4b22" strokeWidth={5} fill="none" opacity={0.65} strokeLinecap="round" />
        ))}
        <Haul t={t} dx={dx} a={8 + sn(t, 0.14) * 0.6 - 3 * bump(t, heavy, 0.5)} blush={1} glow={pr(t, wd(14, 'suitcase') - 0.1, wd(14, 'suitcase') + 0.2)} />
        <Poof t={t} a={heavy + 0.08} x={HX + dx + 40} y={972} r={170} n={12} c="#ffffff" />
        <Mic t={t} x={200} y={MY} feel="worry" bend={20} lx={1} />
      </Stage>
    );
  }
  const v = fly(t, [[c2, 960, 700, 1.28], [186, 960, 690, 1.4]], 0.5),
    k = pr(t, every - 0.15, every + 0.35, back) * (0.85 + 0.15 * sn(t, 0.9));
  return <Hall t={t} v={v} f={(r) => ({feel: t > every ? 'joy' : 'smile', lean: 17 * k, duck: 0.35 * k + (r === 5 ? 0.2 * k : 0), ly: 0.3})} />;
};

/* ================================================================== 15 and 16: one shot ================================================================== */
const SILENCE = LE(15),
  AFTER = L(16);
/** the camera of both scenes, so that the cut between them cannot be seen */
const lastView = (t: number): View => fly(t, [[185.6, 1090, 540, 1.1], [wd(15, 'looks'), 1070, 530, 1.14], [wd(15, 'one') + 0.6, 1040, 500, 1.24], [AFTER + 0.4, 1030, 470, 1.42], [wd(16, 'no'), 1000, 480, 1.36], [wd(16, 'wall') + 0.4, 960, 520, 1.16], [206, 960, 530, 1.12]], 0);
const Warm: React.FC<T> = ({t}) => (
  <g>
    <Glow x={1330} y={330} r={560 + 18 * sn(t, 4)} c="#ffe6a0" o={0.75} />
    <Rays x={1500} y={-60} n={11} r={2600} c="#fff3c4" o={0.22} a={sn(t, 14) * 5} />
  </g>
);
const MICX = 500;
const S15: React.FC<T> = ({t}) => {
  const free = wd(15, 'free'),
    looks = wd(15, 'looks'),
    puts = wd(15, 'puts'),
    hand = wd(15, 'hand'),
    quiet = wd(15, 'quiet'),
    v = lastView(t),
    turn = t > looks - 0.12,
    calm = t > quiet;
  // in the silence he breathes, and comes a little nearer to his own hand
  const s = kf(t, [[hand + 0.2, -400], [quiet, -392], [AFTER - 0.7, -350]]) + sn(t, 3.2) * 4 * pr(t, hand, hand + 0.6),
    shut = calm ? kf(t, [[SILENCE + 1.1, 0], [SILENCE + 1.6, 1], [SILENCE + 2.7, 1], [SILENCE + 3.2, 0]]) : 0;
  return (
    <Stage t={t} v={v}>
      <Warm t={t} />
      {!turn ? (
        <Actor t={t} id={t < free - 0.12 ? 'stand' : 'big'} x={1330} y={FLOOR - 26 * bump(t, free - 0.1, 0.45)} mood={t < free - 0.12 ? 'calm' : 'laugh'} />
      ) : (
        <Wall t={t} base="one" side={-1} s={s} up={palm(HIGH, pr(t, puts, hand + 0.12, eio), -400)} mood="calm" lx={0.9} ly={-0.3} shut={shut} seed={1.6} />
      )}
      {t < hand + 0.6 && <Toc t={t} a={hand + 0.1} x={WALL} y={FLOOR - (HIGH + 60) * K} side={-1} />}
      <Mic t={t} x={MICX} y={MY} s={0.94} feel={t > quiet - 0.1 ? 'hush' : 'chat'} lx={t > quiet + 1.6 && t < quiet + 2.4 ? 0 : 0.9} ly={-0.1} {...(t > quiet - 0.05 ? HUSH : {})} red={pr(t, quiet + 0.8, AFTER, lin)} a={t > quiet + 2 ? sn(t, 0.18) * 1.2 : 0} mute={t > quiet - 0.05} />
    </Stage>
  );
};
/** every touch of the film, once more */
const Ghosts: React.FC<{k: number}> = ({k}) => (
  <g opacity={k}>
    {(
      [
        ['far', -430, 1],
        ['near', -290, 1],
        ] as [Base, number, 1 | -1][]
    ).map(([b, s, side], i) => (
      <Wall key={i} t={1} base={b} s={s} s0={s} side={side} up={palm(HIGH)} low={palm(LOW)} mood="calm" lx={0.8} o={0.26} />
    ))}
  </g>
);
const S16: React.FC<T> = ({t}) => {
  const see = wd(16, 'see'),
    no = wd(16, 'no'),
    hand = wd(16, 'hand'),
    stop = wd(16, 'stop'),
    v = lastView(t),
    off = pr(t, see, see + 0.6, eio),
    fall = pr(t, no + 0.35, no + 0.95, ei),
    s = kf(t, [[AFTER - 0.7, -350], [see + 0.2, -350], [see + 0.9, -400]]) + sn(t, 3.2) * 4,
    ghosts = cl(pr(t, hand - 0.1, hand + 0.25) - pr(t, stop + 0.3, stop + 0.75)),
    print = pr(t, see + 0.1, see + 0.3) * (1 - pr(t, see + 0.6, no + 0.5)),
    lean = MICX + (WALL - 96 - MICX) * pr(t, see + 0.4, no, eio);
  return (
    <Stage t={t} v={v}>
      <Warm t={t} />
      {ghosts > 0 && <Ghosts k={ghosts} />}
      <Dots t={t} a={hand - 0.05} b={stop + 0.75} />
      <g>
        <Wall t={t} base="one" side={-1} s={s} up={palm(HIGH, Math.max(1 - off, pr(t, hand - 0.3, hand + 0.12, eio)), -400)} mood={t > no ? 'happy' : 'calm'} lx={t > no + 0.3 ? 0.3 : 0.9} ly={t > no + 0.3 ? 0.4 : -0.3} seed={1.6} />
      </g>
      {/* the print of his hand stays in the air for a moment */}
      <g opacity={print}>
        <Glow x={WALL} y={FLOOR - (HIGH + 50) * K} r={90} c="#fff6c8" />
        <path d={`M${WALL} ${FLOOR - (HIGH + 120) * K}V${FLOOR - (HIGH - 6) * K}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
      </g>
      {/* he leans on the wall. There was no wall. */}
      <g transform={`rotate(${mix(0, 9, pr(t, see + 0.9, no + 0.1)) + fall * 79} ${lean + 60 * fall} ${MY})`}>
        <Mic t={t} x={lean} y={MY - 26 * Math.abs(Math.sin(Math.PI * 3 * pr(t, see + 0.4, no, lin))) * (1 - fall)} s={0.94} feel={t > no + 0.95 ? 'pain' : t > no + 0.35 ? 'shock' : 'joy'} red={1 - pr(t, 198.8, see + 0.6)} {...(t < see - 0.1 ? HUSH : {})} />
      </g>
      <Poof t={t} a={no + 0.93} x={lean + 330} y={MY - 10} r={200} n={14} c="#ffffff" />
    </Stage>
  );
};

/* ================================================================== 17 ================================================================== */
const Legs: React.FC<T & {x: number; y: number; n: number; c: string; seed: number}> = ({t, x, y, n, c, seed}) => (
  <g stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    {[0, 1].map((k) => {
      const q = Math.sin(Math.PI * (n + k + seed)),
        lift = Math.max(0, Math.cos(Math.PI * (n + k + seed))) * 22;
      return (
        <g key={k}>
          <path d={`M${x - 26} ${y - 190}H${x + 26}L${x + q * 46 + 22} ${y - 26 - lift}H${x + q * 46 - 20}Z`} fill={c} />
          <path d={`M${x + q * 46 + 22} ${y - 26 - lift}V${y - lift}H${x + q * 46 - 52}Q${x + q * 46 - 50} ${y - 22 - lift} ${x + q * 46 - 20} ${y - 26 - lift}Z`} fill="#3a2a2a" />
        </g>
      );
    })}
  </g>
);
const S17: React.FC<T> = ({t}) => {
  const bang = wd(17, 'bang'),
    c1 = wd(17, 'truck') - 0.32,
    here = wd(17, 'here'),
    c2 = wd(17, 'Four') - 0.12,
    palace = wd(17, 'palace'),
    c3 = wd(17, 'Row') - 0.12,
    other = wd(17, 'other'),
    better = wd(17, 'better');
  if (t < c1) {
    const o = pr(t, bang - 0.04, bang + 0.22, back),
      v = knock(fly(t, [[205.1, 960, 600, 1.12], [bang, 960, 570, 1.3], [c1, 960, 555, 1.42]], 0.3), t, bang + 0.1, 20);
    return (
      <Hall
        t={t}
        v={v}
        f={() => ({feel: t > bang ? 'shock' : 'smile', lx: 0, ly: t > bang ? -0.9 : 0.2, duck: 0.35 * bump(t, bang, 0.5)})}
      >
        {o > 0 && (
          <g>
            <clipPath id="day">
              <rect x={842} y={412} width={240} height={284} />
            </clipPath>
            <g clipPath="url(#day)">
              <Pic id="street" x={620} y={360} w={690} />
              <rect x={842} y={412} width={240} height={284} fill="#fffbe6" opacity={0.35} />
            </g>
            {[-1, 1].map((d) => {
              const hx = 962 + d * 120,
                w = 118 * Math.cos((o * 74 * Math.PI) / 180),
                sk = 26 * o;
              return (
                <g key={d} stroke="#5f3a1e" strokeWidth={5} strokeLinejoin="round">
                  <path d={`M${hx} 412L${hx - d * w} ${412 - sk}V${696 + sk}L${hx} 696Z`} fill="#b8763f" />
                  <path d={`M${hx - d * w * 0.2} ${434 - sk * 0.2}L${hx - d * w * 0.8} ${434 - sk * 0.8}V${574 + sk * 0.1}L${hx - d * w * 0.2} 574Z`} fill="#cf8f55" />
                  <circle cx={hx - d * w * 0.88} cy={580} r={8} fill={GOLD} />
                </g>
              );
            })}
            <Rays x={962} y={540} n={14} r={1300} c="#fff6cf" o={0.5 * (1 - 0.5 * pr(t, bang + 0.3, bang + 1.2))} a={t * 5} />
            <Glow x={962} y={550} r={420} c="#fffbe0" o={0.8} />
            <Poof t={t} a={bang} x={962} y={690} r={360} n={18} c="#fff6e0" />
          </g>
        )}
      </Hall>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 900, 590, 1.1], [c2, 1010, 590, 1.12]], 0.3),
      x = kf(t, [[c1, 420], [here, 900], [c2 + 0.2, 1500]], lin);
    return (
      <Place id="street" v={v} d={1}>
        <g transform={`rotate(${-1.5 + sn(t, 0.3)} ${x} 960)`}>
          <Truck t={t} x={x} y={966} s={0.92} go={x * 2.2} mood="joy" />
        </g>
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={x - 620 - i * 70 - ((t * 300) % 70)} cy={930 - i * 16} r={26 + i * 12} fill="#fff" opacity={0.75 - i * 0.16} />
        ))}
      </Place>
    );
  }
  if (t < c3) {
    const p = pr(t, c2, palace - 0.1, lin),
      down = pr(t, palace - 0.08, palace + 0.08, ei),
      v = knock(fly(t, [[c2, 1060, 540, 1.08], [palace, 960, 540, 1.1], [c3, 960, 550, 1.16]], 0), t, palace + 0.06, 24),
      n = p * 9,
      x = mix(2150, 1130, p),
      y = mix(836 - Math.abs(Math.sin(Math.PI * n)) * 9, 966, down),
      yy = 984;
    return (
      <Stage t={t} v={v}>
        {down < 0.5 && [-420, -160, 140, 410].map((dx, i) => <Legs key={i} t={t} x={x + dx} y={yy} n={n} c={['#2f4a7a', '#8a5a2c', '#2a8a84', '#7a3a4a'][i]} seed={i * 0.5} />)}
        <Flat x={x} y={y} w={1090} a={sn(t, 0.6) * 0.8 * (1 - down) + 2.6 * down} />
        <Poof t={t} a={palace + 0.05} x={1130} y={1000} r={330} n={20} c="#ffffff" />
        <Actor t={t} id="stand" x={mix(700, 456, pr(t, c2 + 0.5, palace - 0.5))} y={FLOOR + 14} gh={660} mood={t > palace ? 'shock' : 'worry'} lx={0.95} ly={-0.2} />
      </Stage>
    );
  }
  const v = fly(t, [[c3, 960, 600, 1.02], [213.6, 940, 620, 1.2], [other, 960, 560, 1.04], [216.6, 960, 545, 1.02]], 0.4);
  return (
    <RowTwo
      t={t}
      v={v}
      snail={pr(t, c3 + 0.3, c3 + 1.6)}
      q={{
        feel: t > better ? 'joy' : t > other ? 'puzzled' : 'calm',
        mood: t > better - 0.05 ? 'grin' : t > other ? 'happy' : 'focus',
        clx: t > other ? -0.1 : 0.5,
        cly: t > other ? -0.8 : -0.2,
        lx: t > other - 0.1 && t < better ? 0 : 0.2,
        ly: 0,
        nod: (i) => (i === 0 ? (t < other ? kf(t, [[c3, 0], [212.4, 0], [212.9, 9], [213.6, 9], [213.9, 0]]) : nodAt(t, better)) : nodAt(t, better + 0.4 + (i % 5) * 0.04)),
      }}
      over={
        <Layer v={v}>
          <HerPalace t={t} id="hers2" x={960} y={236} w={600} k={t < other - 0.15 ? 0 : pr(t, other - 0.15, other + 0.3, back)} tx={850} ty={560} />
        </Layer>
      }
    />
  );
};

/* ================================================================== 18 ================================================================== */
const S18: React.FC<T> = ({t}) => {
  const silence = wd(18, 'silence'),
    nothing = wd(18, 'nothing'),
    c1 = wd(18, 'I') - 0.12,
    five = wd(18, 'five'),
    c2 = wd(18, 'And') - 0.12,
    guess = wd(18, 'guess'),
    us = wd(18, 'us'),
    clapped = wd(18, 'clapped'),
    recap = LE(18) + 1.75,
    click = recap + 5.6;
  if (t < c1) {
    const v = fly(t, [[216, 960, 540, 1.08], [silence, 940, 520, 1.16], [c1, 820, 440, 1.5]], 0.3);
    return (
      <Stage t={t} v={v}>
        <Flat x={1090} y={940} w={920} a={2.6} />
        <Actor t={t} id="stand" x={740} y={FLOOR + 16} mood={t > nothing - 0.1 ? 'proud' : 'calm'} shut={kf(t, [[silence, 0], [silence + 0.3, 1], [nothing - 0.3, 1], [nothing, 0]])} />
        <Mic t={t} x={MX} y={MY + 10} feel="calm" lx={0.9} />
      </Stage>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 960, 620, 1.2], [five, 960, 560, 1.08], [c2, 960, 550, 1.1]], 0.4),
      n = Math.round(kf(t, [[c1, 0], [five + 0.45, 555]], lin));
    const heap: [number, number][] = [];
    for (let r = 0; r < 5; r++) for (let i = 0; i < 9 - r; i++) heap.push([210 + r * 95 + i * 188 + (rnd(r * 9 + i) - 0.5) * 40, 1040 - r * 122 + (rnd(r + i * 5) - 0.5) * 24]);
    return (
      <Stage t={t} v={v}>
        <Mic t={t} x={960} y={MY - 190 - 50 * pr(t, c1, five)} s={1.25} feel={t > five + 0.4 ? 'worry' : 'proud'} lx={sn(t, 1.5) * 0.6} />
        {heap.map(([x, y], i) => {
          const a = c1 - 0.1 + (i / heap.length) * (five + 0.4 - c1);
          return t < a ? null : <Bubble key={i} x={x} y={mix(y - 420, y, pr(t, a, a + 0.28, ei))} s={0.92 + rnd(i) * 0.2} k={pr(t, a, a + 0.2, back)} flip={i % 2 === 0} />;
        })}
        <Pop t={t} a={five - 0.15} b={c2 + 0.1} x={960} y={150} s={130} c={GOLD}>
          {`${n} words`}
        </Pop>
      </Stage>
    );
  }
  if (t < recap + 0.5) {
    const v = fly(t, [[c2, 960, 420, 1.55], [us, 960, 430, 1.5], [clapped + 0.4, 960, 540, 1.1], [recap + 0.6, 960, 530, 1.16]], 0.4),
      up = pr(t, clapped - 0.15, clapped + 0.35, back),
      bow = t > guess - 0.1 ? 70 * Math.abs(Math.sin((t - guess + 0.1) * 2.6)) : 0;
    return (
      <g>
        <BackRow t={t} v={v} up={up} clap={up > 0.3 ? 1 : 0}>
          <Glow x={960} y={440} r={460} c="#fff6cf" o={0.9 * up} />
          <Actor t={t} id="teacher" x={858} y={562} gh={160} />
          <Actor t={t} id={t < clapped - 0.05 ? 'stand' : 'big'} x={960} y={572} gh={150} mood={t < clapped - 0.05 ? 'worry' : 'laugh'} />
          <Actor t={t} id="child" x={1052} y={580 - 10 * Math.abs(sn(t, 0.6)) * up} gh={150} flip mood="laugh" />
          <Actor t={t} id="pair" x={1140} y={562} gh={158} />
          <Mic t={t} x={776} y={584} s={0.34} feel="proud" bend={bow} />
        </BackRow>
        <Confetti t={t} a={clapped} x={960} y={330} n={80} v={1500} life={3.6} />
      </g>
    );
  }
  // the end: the card is the last wall of the evening
  const v = fly(t, [[recap, 960, 540, 1.08], [234, 960, 520, 1.14]], 0.4),
    off = t > click,
    CARD = 1670,
    g = 520,
    k = g / 1267,
    set = recap + 2.2;
  return (
    <g>
      <Stage t={t} v={v}>
        <Flat x={960} y={930} w={1060} a={2.6} />
      </Stage>
      <Recap t={t} a={recap} rows={['Use the object, do not become it', 'Fix its place', 'Show its size and weight', 'Make it big enough for the last row', 'Let the audience build the rest']} />
      <Wall t={t} base="one" side={-1} wall={CARD} floor={1010} gh={g} s={-330 + sn(t, 3) * 4} s0={-330} up={palm(HIGH, pr(t, set, set + 0.5, eio), -330)} mood="happy" lx={t > set + 1 ? kf(t, [[set + 1, 0.9], [set + 1.3, 0.2]]) : 0.9} />
      <Toc t={t} a={set + 0.48} x={CARD} y={1010 - (HIGH + 60) * k} side={-1} />
      <Mic t={t} x={128} y={1024 - 0} s={0.86} feel={off ? 'off' : t > click - 0.8 ? 'calm' : 'joy'} a={off ? 8 * pr(t, click, click + 0.4, back) : 0} bend={!off && t < recap + 3.4 ? 44 * Math.abs(Math.sin((t - recap) * 2.2)) : off ? 20 * pr(t, click, click + 0.5, back) : 0} gr={t > click - 0.7 ? [mix(100, 26, pr(t, click - 0.7, click - 0.1)), mix(66, 106, pr(t, click - 0.7, click - 0.1)), -20] : undefined} kind={t > click - 0.7 && !off ? 'point' : 'open'} mute />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#c93a2e', 960, 540]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#ffd84a', 960, 300]},
  {C: S4, k: 'zoom'},
  {C: S5, from: ['#fff1d6', 1290, 260]},
  {C: S6, k: 'dis'},
  {C: S7, from: ['#fbe9c8', 960, 540]},
  {C: S8, k: 'cut'},
  {C: S9, k: 'cut'},
  {C: S10, from: ['#ffe08a', 716, 880]},
  {C: S11, from: ['#c93a2e', 960, 400]},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#fff6cf', 960, 560]},
  {C: S14, from: ['#7fb8de', 1330, 540]},
  {C: S15, from: ['#ffe6a0', 1330, 420]},
  {C: S16, k: 'cut'},
  {C: S17, from: ['#fff6cf', 960, 560]},
  {C: S18, from: ['#bfe3f7', 960, 240]},
];
