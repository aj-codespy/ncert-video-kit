// "What Bounced Back From the Gold?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Cross, GOLD, Glow, L, LE, Layer, Motes, Place, Point, Poof, Pop, Rays, Recap, Roll, Spark, Sparks, Streaks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Alpha, Balance, Beams, Cannon, Card, Chalk, ChalkTxt, CHALK, Deerstalker, Door, Electron, Foil, GoldBar, Gun, INK, JobSheet, Kid, Lens, Man, Microscope, Paint, Pepper, Plus, Pudding,
  Screen, Set, Shadow, Shell, Spoon, Tissue, at, cannonMouth, eyepiece, leaf, lin, muzzle, pans, popIn, scr, type AMood, type Who,
} from './cast';

type T = {t: number};
type Pt = [number, number];
/** where to stand someone so that a pixel of their picture (an eye, a hand) lands on a point */
const stand = (id: Who, px: number, py: number, tx: number, ty: number, gh: number, flip = false): Pt => {
  const [ax, ay] = at(id, 0, 0, gh, px, py, flip);
  return [tx - ax, ty - ay];
};
const EYE = {marsden_peer: [556, 150] as Pt};

/** a stream of alpha particles: one is born every `every` seconds from a to b, and goes where path(age, i) says (null = gone) */
const Stream: React.FC<{t: number; a: number; b: number; every: number; path: (age: number, i: number) => [number, number, number, number] | null; r?: number; mood?: (i: number, age: number) => AMood; seed?: number}> = ({
  t, a, b, every, path, r = 26, mood, seed = 0,
}) => {
  const out: any[] = [];
  const n = Math.floor((Math.min(t, b) - a) / every);
  for (let i = Math.max(0, n - 40); i <= n; i++) {
    const age = t - (a + i * every);
    if (age < 0) continue;
    const p = path(age, i);
    if (!p) continue;
    out.push(<Alpha key={i} t={t} x={p[0]} y={p[1]} vx={p[2]} vy={p[3]} r={r} seed={i + seed} mood={mood ? mood(i, age) : 'cocky'} />);
  }
  return <g>{out}</g>;
};
/** straight along a line from p0 at speed v, gone after `len` px */
const straight = (p0: Pt, v: number, len: number, dy = 0) => (age: number): [number, number, number, number] | null => {
  const d = age * v;
  return d > len ? null : [p0[0] + d, p0[1] + dy * d, v, dy * v];
};
/** where a point pinned to a painted place (Place / Set, depth d) lands on screen: the same clamp as the kit's Place */
const pproj = (v: View, x: number, y: number, d = 1): Pt => {
  const z = Math.max(1.02, 1 + (v.z - 1) * d),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z,
    cx = 960 + cl((v.cx - 960) * d, -X, X),
    cy = 540 + cl((v.cy - 540) * d, -Y, Y);
  return [960 + (x - cx) * z, 540 + (y - cy) * z];
};
/** a flash that fades: 1 at moment a, 0 after d seconds */
const flash = (t: number, a: number, d = 0.5) => (t < a || t > a + d ? 0 : 1 - (t - a) / d);

/* a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffd23a'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />}
    </g>
  );

/* a round wall clock whose hands can spin back in time */
const Clock: React.FC<{t: number; x: number; y: number; r: number; spin: number}> = ({t, x, y, r, spin}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
    <circle r={r + 10} fill="url(#pBrass)" />
    <circle r={r} fill="#fffaf0" />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-2.5} y={-r + 6} width={5} height={i % 3 ? 8 : 16} fill={INK} stroke="none" transform={`rotate(${i * 30})`} />
    ))}
    <path d={`M0 0L0 ${-r * 0.5}`} strokeWidth={7} strokeLinecap="round" transform={`rotate(${300 - spin * 360 * 3 + t * 0.5})`} />
    <path d={`M0 0L0 ${-r * 0.78}`} strokeWidth={4} strokeLinecap="round" transform={`rotate(${60 - spin * 360 * 24 + t * 6})`} />
    <circle r={6} fill="#c23d34" />
  </g>
);

/* a wooden mallet */
const Mallet: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={-14} y={-20} width={28} height={330} rx={12} fill="url(#pWood)" />
    <rect x={-80} y={-110} width={160} height={96} rx={20} fill="url(#pBrass)" />
    <rect x={-80} y={-110} width={30} height={96} rx={10} fill="#fff0b0" opacity={0.5} stroke="none" />
  </g>
);

/* a thought bubble */
const Think: React.FC<{t: number; x: number; y: number; s: number; tail: Pt; children?: any}> = ({t, x, y, s, tail, children}) =>
  s <= 0 ? null : (
    <g>
      {[0.25, 0.5, 0.72].map((q, i) => (
        <circle key={i} cx={mix(tail[0], x, q)} cy={mix(tail[1], y, q) + sn(t, 1.6, i * 0.2) * 5} r={(10 + i * 9) * s} fill="#fffaf0" stroke={INK} strokeWidth={5} />
      ))}
      <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 4) * 1.5})`}>
        <path d="M-230 40A90 90 0 0 1 -190 -110A110 110 0 0 1 -40 -175A120 120 0 0 1 150 -150A105 105 0 0 1 245 -15A95 95 0 0 1 185 140A120 120 0 0 1 15 180A120 120 0 0 1 -150 155A90 90 0 0 1 -230 40Z" fill="#fffaf0" stroke={INK} strokeWidth={7} />
        {children}
      </g>
    </g>
  );

/* the bench of the experiment, as painted in `bench`, with the apparatus big on the near table */
const GUN: Pt = [300, 960],
  GS = 1.05,
  MZ = muzzle(GUN[0], GUN[1], GS),
  FS = 1.1,
  FOIL: Pt = [1060, MZ[1] + 230 * FS],
  LF = leaf(FOIL[0], FOIL[1], FS),
  SCR: Pt = [1500, MZ[1] + 220 * FS],
  SC = scr(SCR[0], SCR[1], FS);

/* 0  It was a very boring job ... check that nothing interesting happened. */
const S0: React.FC<T> = ({t}) => {
  const bore = wd(0, 'boring'),
    ago = wd(0, 'hundred'),
    name = wd(0, 'Ernest'),
    told = wd(0, 'told'),
    fire = wd(0, 'fire'),
    gold = wd(0, 'gold'),
    cut = wd(0, 'and') + 0.05,
    check = wd(0, 'check'),
    noth = wd(0, 'nothing');
  if (t < cut) {
    const v = fly(t, [[0, 960, 560, 1.08], [ago - 0.3, 980, 420, 1.3], [ago + 1, 980, 400, 1.32], [name - 0.2, 1200, 600, 1.35], [told + 0.2, 1240, 600, 1.5], [fire, 1000, 640, 1.42], [gold, 860, 680, 1.55], [cut, 860, 690, 1.6]]);
    const yawn = pr(t, bore - 0.2, bore + 0.2) * (1 - pr(t, bore + 1.1, bore + 1.4));
    const sheet = pr(t, told - 0.1, told + 0.5, back);
    const [mx, my] = muzzle(600, 775, 0.5);
    return (
      <g>
        <Paint />
        <Set id="lab" v={v}>
          <Beams t={t} x={150} y={20} a={-28} n={4} len={1300} o={0.2} w={70} />
          <Clock t={t} x={980} y={140} r={58} spin={pr(t, ago - 0.5, ago + 0.7)} />
          <Gun t={t} x={600} y={775} s={0.5} fire={flash(t, fire, 0.4)} kick={flash(t, fire, 0.3)} />
          <Foil t={t} x={900} y={775} s={0.54} glint={flash(t, gold - 0.1, 0.8)} />
          <Screen t={t} x={1080} y={775} s={0.5} />
          {t > fire && t < fire + 0.9 && <Alpha t={t} x={mx + (t - fire) * 560} y={my} r={14} vx={560} />}
          <Man t={t} id="marsden_stand" x={1360} y={1075} gh={700} mood={yawn > 0.3 ? 'shock' : t > told ? 'worry' : 'calm'} shut={yawn > 0.3 ? 1 : 0.45} lx={t > told ? -0.8 : -0.4} ly={t > told ? 0.4 : 0.3} a={sn(t, 3.2) * 1.2} />
          {yawn > 0.5 && <text x={1450} y={520 - (t - bore) * 40} fontFamily="Montserrat" fontWeight={800} fontSize={54} fill="#7a96b8" opacity={yawn}>z</text>}
        </Set>
        <Motes t={t} n={30} c="#fff2c4" o={0.6} r={3.5} />
        <Pop t={t} a={ago} b={name - 0.3} x={960} y={330} s={110} c={GOLD}>
          1909
        </Pop>
        <Point t={t} a={name} b={told - 0.2} x={1080} y={520} dx={-360} dy={-150} s={46}>
          Ernest Marsden, 20
        </Point>
        {sheet > 0 && <JobSheet t={t} x={330} y={mix(-400, 400, sheet)} s={0.72} a={-6 + (1 - sheet) * 30} />}
      </g>
    );
  }
  const v = fly(t, [[cut, 420, 800, 1.3], [check, 760, 800, 1.22], [noth, 1150, 800, 1.3], [LE(0) + 0.8, 1300, 800, 1.42]]);
  const [mx2, my2] = stand('marsden_peer', ...EYE.marsden_peer, SC[0] + 120, SC[1] - 10, 760, true);
  const yawn = pr(t, noth, noth + 0.3) * (1 - pr(t, noth + 1.2, noth + 1.5));
  return (
    <g>
      <Paint />
      <Set id="bench" v={v}>
        <Beams t={t} x={60} y={-40} a={-32} n={5} len={1500} o={0.18} w={80} />
        <Gun t={t} x={GUN[0]} y={GUN[1]} s={GS} fire={0.6 + 0.4 * Math.abs(sn(t, 0.8))} />
        <Stream t={t} a={cut - 1.5} b={1e9} every={0.55} path={straight(MZ, 900, SC[0] - MZ[0])} r={26} />
        <Foil t={t} x={FOIL[0]} y={FOIL[1]} s={FS} glint={0.5 + 0.5 * sn(t, 1.4)} />
        <Screen t={t} x={SCR[0]} y={SCR[1]} s={FS} flash={[0, 1, 2, 3].map((i) => flash(t, cut - 1.5 + ((SC[0] - MZ[0]) / 900) + (Math.floor((t - cut + 1.5 - (SC[0] - MZ[0]) / 900) / 0.55) - i) * 0.55, 0.5))} />
        <Man t={t} id="marsden_peer" x={mx2} y={my2} gh={760} flip mood={yawn > 0.3 ? 'shock' : 'calm'} shut={yawn > 0.3 ? 1 : 0.5} shadow={false} />
      </Set>
      <Motes t={t} n={26} c="#fff2c4" o={0.55} r={3.5} />
      <g transform={`translate(1640 300) scale(${popIn(t, cut, 0.4) * 0.6}) rotate(5)`}>
        <JobSheet t={t} x={0} y={0} tick={pr(t, check, check + 0.4)} />
      </g>
    </g>
  );
};

/* 1  The bullets were alpha particles ... Everybody already knew what an atom was like. */
const S1: React.FC<T> = ({t}) => {
  const alp = wd(1, 'alpha'),
    small = wd(1, 'small'),
    fast = wd(1, 'fast'),
    pos = wd(1, 'positively'),
    gold = wd(1, 'gold'),
    beat = [wd(1, 'gold') + 0.1, wd(1, 'beaten'), wd(1, 'thin')],
    dive = wd(1, 'only') - 0.2,
    atoms = wd(1, 'atoms'),
    what = wd(1, 'What') - 0.3,
    wrong = wd(1, 'wrong'),
    knew = wd(1, 'knew');
  /* A: the particles racing through a bright sky */
  if (t < gold - 0.45) {
    const v = fly(t, [[L(1) - 0.4, 960, 540, 1.5], [alp, 960, 540, 1.3], [small - 0.1, 960, 540, 1.25], [small + 0.5, 960, 540, 1.04], [fast, 960, 540, 1.04], [pos, 960, 560, 1.4], [gold, 900, 560, 1.5]]);
    const zoom = mix(1, 0.32, pr(t, small - 0.1, small + 0.5)) * mix(1, 3.1, pr(t, fast + 0.5, pos + 0.1, eo));
    const speed = t < fast ? 900 : 3200;
    const glow = pr(t, pos, pos + 0.4);
    return (
      <g>
        <Paint />
        <Roll id="void" x={t * 260 + (t > fast ? (t - fast) * 900 : 0)} v={v} d={0.3} />
        <Clouds t={t * 6} y={250} n={5} c="#ffffff" o={0.5} v={-40} s={1.3} />
        <Streaks t={t} n={t > fast ? 30 : 14} v={speed} c="#fff" o={0.55} />
        <Layer v={v}>
          <g opacity={1 - pr(t, alp, small)}>
            <Gun t={t} x={-560 - (t - L(1)) * 300} y={980} s={3.2} fire={1} />
          </g>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 960 + (i - 2) * 190 * zoom + sn(t, 1.3, i * 0.2) * 14,
              y = 540 + (i % 2 ? -50 : 40) * zoom + sn(t, 0.9, i * 0.3) * 10;
            return (
              <g key={i}>
                {glow > 0 && <Glow x={x} y={y + 18 * zoom} r={90 * zoom * glow} c="#fff3a0" o={glow} />}
                <Alpha t={t} x={x} y={y} r={58 * zoom} vx={speed} seed={i} mood={t > fast && t < pos ? 'joy' : 'cocky'} />
              </g>
            );
          })}
          {glow > 0 && [0, 1, 2, 3, 4].map((i) => <Plus key={i} x={960 + (i - 2) * 190 * zoom} y={540 + (i % 2 ? -50 : 40) * zoom - 120 * zoom - 30 * pr(t, pos + i * 0.08, pos + 0.5 + i * 0.08, back)} s={24 * pr(t, pos + i * 0.08, pos + 0.4 + i * 0.08, back)} />)}
        </Layer>
        <Motes t={t} n={30} c="#fff" o={0.6} r={4} vx={-200} />
        <Pop t={t} a={alp} b={small - 0.15} x={960} y={250} s={100} c="#ff8a6a">
          alpha particles
        </Pop>
        <Pop t={t} a={small} b={fast - 0.15} x={960} y={880} s={60} c="#fff">
          not to scale
        </Pop>
        <Pop t={t} a={pos + 0.1} b={gold - 0.5} x={960} y={880} s={96} c="#ff8a6a">
          positive
        </Pop>
      </g>
    );
  }
  /* B: gold hammered thin, then a dive into its edge */
  if (t < what) {
    const v = knock(knock(knock(fly(t, [[gold - 0.45, 960, 760, 1.25], [beat[2] + 0.3, 1000, 800, 1.4], [dive + 0.5, 1180, 860, 1.6]]), t, beat[0], 14), t, beat[1], 16), t, beat[2], 18);
    const thick = [1, 0.55, 0.25, 0.08][beat.filter((b) => t > b).length],
      sw = beat.map((b) => Math.max(0, 1 - Math.abs(t - b + 0.12) / 0.16));
    const up = Math.max(...beat.map((b) => (t < b ? pr(t, b - 0.42, b - 0.14) : 0)));
    const swing = t < beat[2] + 0.25 ? -70 + 60 * up - 0 * Math.max(...sw) : -20 - 60 * pr(t, beat[2] + 0.2, beat[2] + 0.6);
    const go = pr(t, dive, dive + 0.55, ei);
    const w = mix(380, 620, 1 - thick);
    const gv = fly(t, [[dive + 0.3, 960, 540, 1.6], [atoms, 960, 560, 1.25], [what, 900, 540, 1.1]]);
    return (
      <g>
        <Paint />
        {go < 1 && (
          <Set id="bench" v={v}>
            <Beams t={t} x={60} y={-40} a={-32} n={5} len={1500} o={0.18} w={80} />
            <ellipse cx={960} cy={1004} rx={w * 0.62} ry={26} fill="#6a4a3a" opacity={0.25} />
            <path d={`M${960 - w / 2} 1000L${960 - w / 2 + 60} ${940 - 120 * thick}H${960 + w / 2 + 60}L${960 + w / 2} 1000Z`} fill="url(#pLeaf)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M${960 - w / 2} 1000V${1000 - 120 * thick}L${960 - w / 2 + 60} ${940 - 120 * thick}`} fill="none" stroke={INK} strokeWidth={4} />
            <rect x={960 - w / 2} y={1000 - 120 * thick} width={w} height={120 * thick} fill="#d99a1a" stroke={INK} strokeWidth={4} />
            <path d={`M${960 - w / 2 + 70} ${948 - 120 * thick}H${960 + w / 4}`} stroke="#fff8d0" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
            {beat.map((b, i) => (
              <g key={i}>
                <Poof t={t} a={b} x={960} y={990} r={160} n={10} c="#fff3c0" seed={i} />
                <Confetti t={t} a={b} x={960} y={980} n={10} v={600} life={0.7} seed={i} />
              </g>
            ))}
            {t < dive && <Mallet x={1240} y={960 - 120 * thick} a={swing} s={1} />}
          </Set>
        )}
        <Iris id="i1" x={pproj(v, 960 + w / 2, 1000 - 60 * thick)[0]} y={pproj(v, 960 + w / 2, 1000 - 60 * thick)[1]} p={go}>
          <Place id="goldwall" v={gv} d={0.8} />
          <Motes t={t} n={40} c="#fff6c8" o={0.7} r={4} />
        </Iris>
        <Pop t={t} a={beat[2]} b={dive} x={960} y={250} s={110} c={GOLD}>
          so thin!
        </Pop>
        <Point t={t} a={atoms} x={pproj(gv, 960, 470, 0.8)[0]} y={pproj(gv, 960, 470, 0.8)[1]} dx={420} dy={-200} s={50}>
          one atom
        </Point>
      </g>
    );
  }
  /* C: the particles face the wall of gold, and know exactly what an atom is */
  const v = fly(t, [[what, 900, 540, 1.1], [wrong, 960, 560, 1.18], [knew, 900, 520, 1.12], [LE(1) + 0.6, 880, 500, 1.16]]);
  const arrive = (i: number) => pr(t, what + i * 0.12, what + 0.9 + i * 0.12, eo);
  const bub = pr(t, knew - 0.3, knew + 0.2, back);
  return (
    <g>
      <Paint />
      <Place id="goldwall" v={v} d={0.8} />
      <Motes t={t} n={40} c="#fff6c8" o={0.7} r={4} />
      <Layer v={v}>
        {[0, 1, 2].map((i) => {
          const x = mix(-200, 420 + i * 150, arrive(i)) + sn(t, 1.4, i * 0.3) * 8,
            y = 760 + (i - 1) * 70 + sn(t, 1.1, i * 0.2) * 12;
          const shrug = i === 1 ? Math.max(0, Math.sin(cl((t - wrong + 0.3) / 0.8) * Math.PI)) : 0;
          return (
            <g key={i} transform={`rotate(${shrug * 12} ${x} ${y})`}>
              <Alpha t={t} x={x} y={y - shrug * 30} r={52 - i * 5} vx={arrive(i) < 1 ? 1600 : 0} lx={1} seed={i} mood={t > knew && i === 1 ? 'joy' : 'cocky'} />
            </g>
          );
        })}
      </Layer>
      <Think t={t} x={1080} y={360} s={bub * 0.95} tail={proj(v, 600, 700)}>
        <Pudding t={t} x={0} y={85} r={95} steam={1} />
      </Think>
      <Pop t={t} a={wrong - 0.4} b={knew - 0.3} x={1250} y={250} s={120} c={GOLD} r={-4}>
        ?
      </Pop>
      <Pop t={t} a={what + 0.6} x={1660} y={1000} s={40} c="#fff">
        not to scale
      </Pop>
    </g>
  );
};

/* 2  A famous scientist had explained it ... like plums. */
const PUD: Pt = [960, 805];
const S2: React.FC<T> = ({t}) => {
  const tom = wd(2, 'Thomson'),
    pud = wd(2, 'pudding'),
    soft = wd(2, 'soft'),
    ball = wd(2, 'ball'),
    pos = wd(2, 'positive'),
    neg = wd(2, 'negative'),
    el = wd(2, 'electrons'),
    plums = wd(2, 'plums');
  const v = fly(t, [[L(2) - 0.4, 960, 600, 1.1], [tom, 990, 680, 1.45], [pud, 960, 700, 1.6], [ball, 960, 560, 1.3], [pos + 0.4, 900, 520, 1.38], [el, 1020, 520, 1.42], [plums, 980, 540, 1.32], [LE(2) + 0.6, 960, 540, 1.36]]);
  const atom = pr(t, ball - 0.2, ball + 0.6),
    r = mix(120, 230, pr(t, ball - 0.2, ball + 0.8, back)),
    y = mix(PUD[1], 760, atom),
    wob = Math.max(flash(t, pud, 0.8), flash(t, soft, 1.0)),
    elec = pr(t, el - 0.3, el + 0.3);
  return (
    <g>
      <Paint />
      <Set id="tea" v={v}>
        <Beams t={t} x={700} y={-20} a={18} n={5} len={1200} o={0.16} w={80} />
        <Pudding t={t} x={PUD[0]} y={y} r={r} atom={atom} elec={elec} wob={wob} plate={1} mood={t > plums ? 'joy' : 'calm'} />
        <g transform={`translate(1215 805) scale(${popIn(t, tom - 0.2)}) rotate(4)`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M-110 0L-90 -70H90L110 0Z" fill="url(#pPaper)" />
          <text y={-26} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#3c5a78" stroke="none">
            J. J. Thomson
          </text>
        </g>
      </Set>
      <Motes t={t} n={30} c="#fff8e0" o={0.55} r={3.4} />
      <Pop t={t} a={pos} b={neg - 0.15} x={480} y={320} s={92} c="#ff8a6a">
        + positive
      </Pop>
      <Pop t={t} a={neg} x={1440} y={320} s={92} c="#58b8f2">
        − electrons
      </Pop>
      <Pop t={t} a={plums} x={480} y={320} s={82} c="#c27ad0" r={-3}>
        plums!
      </Pop>
    </g>
  );
};

/* 3  Now, fire a bullet at a pudding ... as if somebody had left a door open. */
const S3: React.FC<T> = ({t}) => {
  const fire = wd(3, 'fire'),
    bul = wd(3, 'bullet'),
    thr = wd(3, 'through'),
    most = wd(3, 'most') - 0.25,
    sol = wd(3, 'straight', 2) + 0.4,
    some = wd(3, 'somebody'),
    door = wd(3, 'door');
  if (t < most) {
    const v = knock(fly(t, [[L(3) - 0.4, 960, 560, 1.3], [fire, 820, 620, 1.3], [bul, 860, 600, 1.25], [thr, 1080, 580, 1.25], [most, 1000, 560, 1.22]]), t, bul, 10);
    const slide = pr(t, L(3), fire, eo);
    const [mx, my] = muzzle(mix(-300, 330, slide), 830, 0.9);
    const SP = 620;
    const shot = (a: number, dy: number, i: number) => {
      const d = (t - a) * SP;
      return t < a || d > 1600 ? null : <Alpha key={i} t={t} x={mx + d} y={my + dy} r={30} vx={SP} seed={i} mood={d > 220 && d < 700 ? 'joy' : 'cocky'} />;
    };
    const inside = [bul - 0.1, thr - 0.4, thr + 0.2].some((a) => (t - a) * SP > 220 && (t - a) * SP < 700);
    return (
      <g>
        <Paint />
        <Set id="tea" v={v}>
          <Beams t={t} x={700} y={-20} a={18} n={5} len={1200} o={0.16} w={80} />
          <Pudding t={t} x={PUD[0]} y={760} r={230 - 0 * sn(t, 2)} atom={1} wob={inside ? 0.3 : 0} plate={1} mood={inside ? 'shock' : 'calm'} />
          <Gun t={t} x={mix(-300, 330, slide)} y={830} s={0.9} fire={Math.max(flash(t, bul - 0.1, 0.5), flash(t, thr - 0.4, 0.5), flash(t, thr + 0.2, 0.5))} kick={Math.max(flash(t, bul - 0.1, 0.3), flash(t, thr - 0.4, 0.3), flash(t, thr + 0.2, 0.3))} />
          {shot(bul - 0.1, -10, 1)}
          {shot(thr - 0.4, 40, 2)}
          {shot(thr + 0.2, -50, 3)}
        </Set>
        <Motes t={t} n={30} c="#fff8e0" o={0.55} r={3.4} />
        <Pop t={t} a={thr} b={most} x={960} y={220} s={104} c={GOLD}>
          straight through
        </Pop>
      </g>
    );
  }
  if (t < sol) {
    const v = fly(t, [[most, 700, 740, 1.2], [sol, 1000, 740, 1.22]]);
    const ticks = [0, 1, 2, 3].map((i) => {
      const k = Math.floor((t - most + 1.2 - (SC[0] - MZ[0]) / 1100) / 0.3) - i;
      return flash(t, most - 1.2 + (SC[0] - MZ[0]) / 1100 + k * 0.3, 0.3);
    });
    return (
      <g>
        <Paint />
        <Set id="bench" v={v}>
          <Beams t={t} x={60} y={-40} a={-32} n={5} len={1500} o={0.18} w={80} />
          <Gun t={t} x={GUN[0]} y={GUN[1]} s={GS} fire={0.7 + 0.3 * Math.abs(sn(t, 0.3))} kick={Math.abs(sn(t, 0.3)) * 0.3} />
          <Stream t={t} a={most - 1.2} b={1e9} every={0.3} path={(age, i) => straight(MZ, 1100, SC[0] - MZ[0], (rnd(i) - 0.5) * 0.04)(age)} r={22} />
          <Foil t={t} x={FOIL[0]} y={FOIL[1]} s={FS} glint={0.5 + 0.5 * sn(t, 1.4)} />
          <Screen t={t} x={SCR[0]} y={SCR[1]} s={FS} flash={ticks} />
        </Set>
        <Point t={t} a={most + 0.2} x={pproj(v, LF[0] - 20, LF[1] - 60)[0]} y={pproj(v, LF[0] - 20, LF[1] - 60)[1]} dx={-160} dy={-220} s={46}>
          gold foil
        </Point>
        <Point t={t} a={most + 0.6} x={pproj(v, SC[0], SC[1] - 60)[0]} y={pproj(v, SC[0], SC[1] - 60)[1]} dx={60} dy={-230} s={46}>
          screen
        </Point>
      </g>
    );
  }
  const v = fly(t, [[sol, 960, 600, 1.6], [some, 960, 560, 1.3], [door + 0.3, 960, 540, 1.18], [LE(3) + 0.6, 960, 520, 1.12]]);
  const open = pr(t, sol + 0.2, sol + 0.7, back);
  return (
    <g>
      <Paint />
      <Place id="goldwall" v={v} d={0.8} />
      <Layer v={v}>
        <Door x={960} y={760} w={190} h={300} open={open} />
        <Stream t={t} a={sol + 0.4} b={1e9} every={0.24} path={(age, i) => {
          const d = age * 900;
          if (d > 1200) return null;
          const k = cl(d / 800);
          return [-150 + d * 1.2, mix(820 + (rnd(i) - 0.5) * 120, 640, k * k) + sn(age, 0.4, i * 0.3) * 8, 1100, 0];
        }} r={34} mood={() => 'joy'} />
      </Layer>
      <Motes t={t} n={40} c="#fff6c8" o={0.7} r={4} />
      <Pop t={t} a={sol - 0.1} b={some - 0.1} x={960} y={200} s={100} c="#fff">
        solid gold?
      </Pop>
      <Pop t={t} a={door} x={960} y={200} s={110} c={GOLD} r={-3}>
        an open door!
      </Pop>
    </g>
  );
};

/* 4  Then Marsden looked where nobody expected ... A few of the bullets were coming back. */
const S4: React.FC<T> = ({t}) => {
  const look = wd(4, 'looked'),
    front = wd(4, 'front'),
    gun = wd(4, 'gun'),
    there = wd(4, 'there') - 0.3,
    fl1 = wd(4, 'flash'),
    fl2 = wd(4, 'another'),
    few = wd(4, 'few') - 0.3,
    back_ = wd(4, 'back');
  const MIC0: Pt = [1640, 1000],
    MIC1: Pt = [720, 1050];
  const slide = pr(t, front - 0.3, front + 0.6, eio);
  const mic: Pt = [mix(MIC0[0], MIC1[0], slide), mix(MIC0[1], MIC1[1], slide) - Math.sin(slide * Math.PI) * 120];
  /* A + B: the apparatus, and the microscope carried round to the wrong side */
  if (t < there) {
    const v = fly(t, [[L(4) - 0.4, 1300, 760, 1.25], [look + 0.3, 1200, 740, 1.2], [front - 0.3, 1200, 740, 1.15], [front + 0.6, 800, 760, 1.2], [gun, 620, 760, 1.25], [there, 720, 760, 1.4]]);
    const [px, py] = stand('marsden_point', 120, 190, 1500, 520, 900);
    return (
      <g>
        <Paint />
        <Set id="bench" v={v}>
          <Beams t={t} x={60} y={-40} a={-32} n={5} len={1500} o={0.18} w={80} />
          <Gun t={t} x={GUN[0]} y={GUN[1]} s={GS} fire={0.7} />
          <Stream t={t} a={L(4) - 2} b={1e9} every={0.35} path={straight(MZ, 1100, SC[0] - MZ[0])} r={22} />
          <Foil t={t} x={FOIL[0]} y={FOIL[1]} s={FS} glint={0.4 + 0.4 * sn(t, 1.4)} />
          <Screen t={t} x={SCR[0]} y={SCR[1]} s={FS} flash={[flash(t, Math.floor(t / 0.35) * 0.35, 0.3)]} />
          <Microscope x={mic[0]} y={mic[1]} s={0.85} flip />
          {t > look - 0.2 && t < front + 0.4 && (
            <g opacity={pr(t, look - 0.2, look + 0.1) * (1 - pr(t, front + 0.1, front + 0.4))}>
              <Man t={t} id="marsden_point" x={px} y={py + 300 * (1 - pr(t, look - 0.2, look + 0.3, back))} gh={900} mood="shock" lx={-0.8} shadow={false} />
            </g>
          )}
          {t > front && (
            <path d={`M${LF[0] - 40} ${LF[1]}Q${(LF[0] + MIC1[0]) / 2} ${LF[1] - 200} ${MIC1[0] + 60} ${MIC1[1] - 300}`} stroke="#fff" strokeWidth={10} strokeDasharray="10 22" fill="none" strokeLinecap="round" opacity={0.9 * pr(t, front, front + 0.5)} />
          )}
        </Set>
        <Pop t={t} a={front} b={gun - 0.5} x={960} y={200} s={90} c={GOLD}>
          in front of the foil
        </Pop>
        <Pop t={t} a={gun - 0.4} b={there} x={960} y={200} s={90} c="#ff8a6a">
          the gun side!
        </Pop>
      </g>
    );
  }
  /* C: his eye at the eyepiece; two tiny flashes */
  if (t < few) {
    const v = fly(t, [[there, 760, 640, 1.45], [fl1, 780, 620, 1.55], [few, 800, 620, 1.6]]);
    const [ex, ey] = eyepiece(MIC1[0], MIC1[1], 0.85, true);
    const gh = 1100,
      [mx, my] = stand('marsden_peer', ...EYE.marsden_peer, ex - 6, ey - 4, gh);
    const f1 = flash(t, fl1, 1.1),
      f2 = flash(t, fl2, 1.1),
      dim = pr(t, there + 0.3, there + 0.7) * (1 - pr(t, fl2 + 0.6, fl2 + 1.0));
    return (
      <g>
        <Paint />
        <Set id="bench" v={v}>
          <Gun t={t} x={GUN[0]} y={GUN[1]} s={GS} fire={0.7} />
          <Foil t={t} x={FOIL[0]} y={FOIL[1]} s={FS} />
          <Man t={t} id="marsden_peer" x={mx} y={my} gh={gh} shadow={false} mood={f1 + f2 > 0.2 ? 'shock' : 'calm'} lx={0.3} />
          <Microscope x={MIC1[0]} y={MIC1[1]} s={0.85} flip glow={Math.max(f1, f2)} />
        </Set>
        <rect width={1920} height={1080} fill="#2a3a6a" opacity={0.25 * dim} />
        <g transform={`translate(1420 400) scale(${popIn(t, there + 0.2, 0.4)})`}>
          <circle r={250} fill="#fff" stroke={INK} strokeWidth={8} />
          <circle r={232} fill="#1c3354" />
          {[...Array(30)].map((_, i) => (
            <circle key={i} cx={(rnd(i) - 0.5) * 400} cy={(rnd(i * 3) - 0.5) * 400} r={2 + rnd(i * 5) * 2} fill="#7fa6d0" opacity={0.4} />
          ))}
          <Glow x={-30} y={20} r={140 * f1} c="#9dffc8" o={f1} />
          <Spark x={-30} y={20} r={60 * f1} c="#ffffff" />
          <Glow x={60} y={-70} r={140 * f2} c="#9dffc8" o={f2} />
          <Spark x={60} y={-70} r={60 * f2} c="#ffffff" />
          <circle r={232} fill="none" stroke="#3c5a78" strokeWidth={10} />
        </g>
        <Pop t={t} a={fl1} b={fl2 - 0.1} x={1420} y={760} s={80} c="#9dffc8">
          flash!
        </Pop>
        <Pop t={t} a={fl2} b={few} x={1420} y={760} s={80} c="#9dffc8">
          another!
        </Pop>
      </g>
    );
  }
  /* D: a few come back, and so does he */
  const v = knock(fly(t, [[few, 800, 700, 1.15], [back_, 760, 700, 1.1], [LE(4) + 0.6, 740, 680, 1.12]]), t, few + 0.35, 22, 0.6);
  const jump = pr(t, few + 0.2, few + 0.6, eo),
    [jx, jy] = [600 - jump * 160, 1180 - Math.sin(jump * Math.PI) * 120];
  return (
    <g>
      <Paint />
      <Set id="bench" v={v}>
        <Beams t={t} x={60} y={-40} a={-32} n={5} len={1500} o={0.18} w={80} />
        <Gun t={t} x={GUN[0]} y={GUN[1]} s={GS} fire={0.8} />
        <Stream t={t} a={few - 2} b={1e9} every={0.3} path={(age, i) => {
          const d = age * 1100,
            L0 = LF[0] - MZ[0];
          if (i % 3) return d > SC[0] - MZ[0] ? null : [MZ[0] + d, MZ[1], 1100, 0];
          if (d < L0) return [MZ[0] + d, MZ[1], 1100, 0];
          const b2 = d - L0;
          return b2 > L0 + 200 ? null : [LF[0] - b2, MZ[1] - b2 * 0.25 * (i % 2 ? 1 : -0.6), -1100, 0];
        }} r={24} mood={(i, age) => (i % 3 === 0 && age * 1100 > LF[0] - MZ[0] ? 'shock' : 'cocky')} />
        <Foil t={t} x={FOIL[0]} y={FOIL[1]} s={FS} glint={0.6} />
        <Screen t={t} x={SCR[0]} y={SCR[1]} s={FS} />
        <Microscope x={MIC1[0] + 40} y={MIC1[1] - 60} s={0.85} flip />
        <Kid t={t} id="marsden_jump" x={jx} y={jy} gh={1000} mood="shock" lx={0.8} a={-6 * jump} />
      </Set>
      <Pop t={t} a={back_ - 0.2} x={1120} y={230} s={120} c="#ff8a6a" r={-4}>
        coming back!
      </Pop>
    </g>
  );
};

/* the study, as painted: blackboard x 1192-1762, y 150-622; floor about y 1050; armchair seat about (790, 850) */
const BOARD = {x0: 1192, x1: 1762, y0: 150, y1: 622};

/* 5  His professor was Ernest Rutherford ... So what is hiding inside the gold? */
const S5: React.FC<T> = ({t}) => {
  const prof = wd(5, 'Rutherford'),
    said = wd(5, 'He') - 0.2,
    fired = wd(5, 'fired'),
    shell = wd(5, 'shell'),
    paper = wd(5, 'paper'),
    came = wd(5, 'came'),
    hit = wd(5, 'hit'),
    so = wd(5, 'So') - 0.35,
    hide = wd(5, 'hiding');
  if (t < said) {
    const v = fly(t, [[L(5) - 0.4, 560, 560, 1.2], [prof - 0.3, 900, 600, 1.25], [said, 960, 620, 1.3]]);
    const run = pr(t, L(5) - 0.3, L(5) + 0.9, eo);
    return (
      <g>
        <Paint />
        <Set id="study" v={v}>
          <Beams t={t} x={120} y={-60} a={-24} n={5} len={1500} o={0.2} w={90} />
          <Man t={t} id="ruth_stand" x={1060} y={1060} gh={920} mood={t > prof ? 'happy' : 'calm'} lx={-0.6} ly={0.2} a={sn(t, 3) * 0.8} />
          <Man t={t} id="marsden_jump" x={mix(-300, 480, run)} y={1060 - Math.sin(run * Math.PI) * 120} gh={860} mood="happy2" lx={0.8} a={-8 * (1 - run)} />
        </Set>
        <Motes t={t} n={30} c="#fff2c4" o={0.55} r={3.5} />
        <Point t={t} a={prof - 0.2} x={1060} y={330} dx={300} dy={-150} s={46}>
          Ernest Rutherford
        </Point>
      </g>
    );
  }
  const CAN: Pt = [700, 1055],
    [cx, cy] = cannonMouth(CAN[0], CAN[1], 1.1),
    TIS: Pt = [1420, 1050],
    HIT: Pt = [TIS[0] + 50, TIS[1] - 300],
    RU: Pt = [330, 1065],
    HEAD: Pt = at('ruth_stand', RU[0], RU[1], 820, 350, 150);
  if (t < so) {
    const go = pr(t, shell, paper - 0.05, lin),
      ret = pr(t, paper, hit, (x) => x * x * (3 - 2 * x)),
      bonk = t > hit;
    let sp: Pt, ang: number;
    if (t < paper) {
      sp = [mix(cx, HIT[0], go), mix(cy, HIT[1], go) - Math.sin(go * Math.PI) * 60];
      ang = -6;
    } else if (!bonk) {
      sp = [mix(HIT[0], HEAD[0] + 60, ret), mix(HIT[1], HEAD[1], ret) - Math.sin(ret * Math.PI) * 120];
      ang = 180 - ret * 30;
    } else {
      const d = t - hit;
      sp = [HEAD[0] + 60 + d * 260, Math.min(1035, HEAD[1] + d * d * 2400 - d * 300)];
      ang = 150 + d * 500;
    }
    const v = knock(knock(fly(t, [[said, 800, 560, 1.06], [fired, 760, 600, 1.1], [shell + 0.3, 980, 600, 1.12], [paper, 1150, 620, 1.18], [came + 0.2, 900, 580, 1.1], [hit, 600, 520, 1.3], [so, 560, 520, 1.36]]), t, shell, 16), t, hit, 26, 0.6);
    const tisHit = t > paper ? Math.exp(-(t - paper) * 2.2) : 0;
    return (
      <g>
        <Paint />
        <Set id="study" v={v}>
          <Beams t={t} x={120} y={-60} a={-24} n={5} len={1500} o={0.2} w={90} />
          <Kid t={t} id={bonk ? 'ruth_shock' : 'ruth_stand'} x={RU[0]} y={RU[1]} gh={820} mood={bonk ? 'shock' : t > paper ? 'shock' : 'happy'} lx={t < paper ? 0.9 : 0.6} ly={0.1} a={bonk ? sn(t, 0.25) * 3 : 0} />
          <Shadow x={RU[0]} y={RU[1]} w={380} />
          <Tissue t={t} x={TIS[0]} y={TIS[1]} s={1.1} hit={tisHit * 3} />
          <g transform={`translate(${CAN[0]} ${CAN[1]}) scale(${popIn(t, fired - 0.1, 0.4)}) translate(${-CAN[0]} ${-CAN[1]})`}>
            <Cannon t={t} x={CAN[0]} y={CAN[1]} s={1.1} kick={flash(t, shell, 0.5)} />
          </g>
          <Poof t={t} a={fired - 0.1} x={CAN[0]} y={CAN[1] - 40} r={170} n={10} c="#fff3d8" />
          <Poof t={t} a={shell} x={cx + 30} y={cy} r={140} n={10} c="#fff" />
          {t > shell && <Shell x={sp[0]} y={sp[1]} s={1.1} a={ang} />}
          {t > paper && t < paper + 0.8 && <Sparks t={t} n={8} x={HIT[0] - 80} y={HIT[1] - 80} w={160} h={160} r={28} />}
          {bonk &&
            [0, 1, 2, 3].map((i) => {
              const g = t * 5 + (i * Math.PI) / 2;
              return <Spark key={i} x={HEAD[0] + Math.cos(g) * 130} y={HEAD[1] - 150 + Math.sin(g) * 34} r={26} c="#ffd23a" />;
            })}
        </Set>
        <Motes t={t} n={26} c="#fff2c4" o={0.55} r={3.5} />
        <Pop t={t} a={paper - 0.05} b={paper + 0.9} x={1300} y={200} s={120} c="#fff" r={4}>
          BOING!
        </Pop>
        <Pop t={t} a={hit} x={700} y={190} s={120} c="#ff8a6a" r={-4}>
          BONK!
        </Pop>
      </g>
    );
  }
  const v = fly(t, [[so, 1400, 430, 1.35], [hide, 1460, 410, 1.55], [LE(5) + 0.6, 1470, 400, 1.6]]);
  const q = pr(t, hide - 0.2, hide + 0.7);
  return (
    <g>
      <Paint />
      <Set id="study" v={v}>
        <Chalk d="M1250 470h90v-70h-90z" p={pr(t, so, so + 0.5)} c="#f6d36a" />
        <Chalk d="M1340 435h40" p={pr(t, so + 0.3, so + 0.6)} c="#f6d36a" />
        <Chalk d="M1470 230V590" p={pr(t, so + 0.4, so + 0.9)} w={14} c="#ffd23a" />
        <ChalkTxt x={1470} y={210} s={34} o={pr(t, so + 0.6, so + 1)}>gold</ChalkTxt>
        <Chalk d="M1390 435H1455" p={pr(t, so + 0.8, so + 1.2)} dash="8 14" />
        <Chalk d="M1455 435Q1420 470 1395 520" p={pr(t, so + 1.1, so + 1.5)} dash="8 14" c="#ff9a80" />
        <ChalkTxt x={1610} y={500} s={300 * q} c="#ffd23a" o={q} a={sn(t, 2) * 3}>?</ChalkTxt>
        <Kid t={t} id="ruth_think" x={1880} y={1075} gh={920} mood="calm" lx={-0.8} ly={-0.2} />
      </Set>
      <Motes t={t} n={24} c="#fff2c4" o={0.5} r={3.5} />
    </g>
  );
};

/* 6  Think like a detective. Clue one ... Most of it must be empty. */
const COL = [0, 1, 2, 3, 4, 5].map((i) => 230 + i * 66);
const S6: React.FC<T> = ({t}) => {
  const det = wd(6, 'detective'),
    clue = wd(6, 'Clue'),
    al = wd(6, 'Almost') - 0.3,
    thr = wd(6, 'through'),
    sol = wd(6, 'solid'),
    ball = wd(6, 'ball'),
    most = wd(6, 'Most'),
    emp = wd(6, 'empty');
  const hatP = pr(t, det - 0.5, det, ei),
    RU: Pt = [900, 1062];
  const v = t < al
    ? fly(t, [[L(6) - 0.4, 960, 560, 1.15], [det, 1000, 480, 1.3], [clue, 1150, 440, 1.3]])
    : fly(t, [[al, 1430, 410, 1.5], [thr, 1470, 400, 1.42], [sol, 1500, 400, 1.58], [most, 1480, 400, 1.45], [emp, 1480, 400, 1.55], [LE(6) + 0.6, 1470, 410, 1.6]]);
  const think = t > sol - 0.3,
    id: Who = think ? 'ruth_think' : 'ruth_stand',
    hx = think ? 318 : 350,
    hy = think ? 40 : 52,
    RX = think ? 1110 : RU[0],
    [hatx, haty] = at(id, RX, RU[1], 900, hx, hy, think);
  const hollow = pr(t, emp - 0.3, emp + 0.5);
  return (
    <g>
      <Paint />
      <Set id="study" v={v}>
        <Beams t={t} x={120} y={-60} a={-24} n={5} len={1500} o={0.2} w={90} />
        <Card t={t} x={1320} y={230} s={0.62} n={1} p={popIn(t, clue)} />
        {COL.map((y, i) => (
          <g key={i} opacity={pr(t, al + i * 0.08, al + 0.3 + i * 0.08)}>
            <circle cx={1480} cy={y} r={29} fill={CHALK} opacity={0.75 * (1 - hollow)} />
            <circle cx={1480} cy={y} r={29} fill="none" stroke={CHALK} strokeWidth={6} strokeDasharray={hollow > 0.5 ? '7 9' : undefined} opacity={0.9} />
            {hollow > 0 && <circle cx={1480} cy={y} r={4 * hollow} fill="#ffd23a" />}
          </g>
        ))}
        {[...Array(9)].map((_, i) => {
          const y = 205 + i * 46;
          return <Chalk key={i} d={`M1240 ${y}H1740`} p={pr(t, al + 0.4 + i * 0.16, al + 1.1 + i * 0.16)} dash="10 14" w={7} c={i % 2 ? CHALK : '#ffb8a0'} />;
        })}
        {[...Array(9)].map((_, i) => {
          const a = al + 0.4 + i * 0.16,
            d = (t - a) * 700;
          return d > 0 && d < 520 ? <Alpha key={i} t={t} x={1240 + d} y={205 + i * 46} r={13} vx={700} seed={i} /> : null;
        })}
        <ChalkTxt x={1660} y={600} s={40} o={pr(t, emp, emp + 0.4)} c="#ffd23a">mostly empty</ChalkTxt>
        <Kid t={t} id={id} x={RX} y={RU[1]} gh={900} flip={think} mood={think ? 'calm' : t > det ? 'happy' : 'calm'} lx={think ? 0.8 : 0.5} ly={-0.2} />
        <Deerstalker x={hatx} y={haty - (1 - hatP) * 700} s={0.62} a={think ? 8 : -3} flip={think} />
        {!think && <Shadow x={RU[0]} y={RU[1]} w={380} />}
      </Set>
      <Motes t={t} n={24} c="#fff2c4" o={0.5} r={3.5} />
      <Pop t={t} a={sol} b={most - 0.15} x={960} y={190} s={96} c="#ff8a6a">
        not a solid ball
      </Pop>
      {t > sol + 0.2 && t < most && <Cross t={t} a={sol + 0.2} x={pproj(v, 1480, 395)[0]} y={pproj(v, 1480, 395)[1]} s={70} />}
    </g>
  );
};

/* 7  Clue two. Some of them swerve ... packed together in one place. */
const S7: React.FC<T> = ({t}) => {
  const clue = wd(7, 'Clue'),
    sw = wd(7, 'swerve'),
    pos = wd(7, 'positive') - 0.4,
    push = wd(7, 'pushes'),
    away = wd(7, 'away'),
    so = wd(7, 'So') - 0.3,
    packed = wd(7, 'packed'),
    one = wd(7, 'one');
  if (t < pos) {
    const v = fly(t, [[L(7) - 0.4, 900, 540, 1.1], [sw, 1000, 480, 1.2], [pos, 1060, 440, 1.3]]);
    const swerve = (age: number, i: number): [number, number, number, number] | null => {
      const x = -100 + age * 900;
      if (x > 2100) return null;
      const y0 = [260, 380, 500, 690, 820][i % 5];
      if (i % 5 !== 2) return [x, y0, 900, 0];
      const k = cl((x - 700) / 420);
      return [x, y0 - Math.pow(k, 1.6) * 480, 900, -k * 900];
    };
    return (
      <g>
        <Paint />
        <Roll id="void" x={t * 40} v={v} d={0.3} />
        <Layer v={v}>
          <g opacity={0.5 + 0.2 * sn(t, 0.8)}>
            <circle cx={960} cy={560} r={70 + 6 * sn(t, 0.6)} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="6 12" />
          </g>
          <path d="M-100 500H700Q900 500 1050 330T1400 -20" stroke="#ff8a6a" strokeWidth={8} strokeDasharray="6 18" fill="none" strokeLinecap="round" opacity={0.7 * pr(t, sw - 0.3, sw + 0.3)} />
          <Stream t={t} a={L(7) - 2.3} b={1e9} every={0.3} path={swerve} r={40} mood={(i, age) => (i % 5 === 2 && age * 900 > 760 ? 'shock' : 'cocky')} />
        </Layer>
        <Motes t={t} n={40} c="#fff" o={0.6} r={4} vx={-30} />
        <Card t={t} x={300} y={190} s={0.8} n={2} p={popIn(t, clue)} />
        <Pop t={t} a={sw} x={1340} y={190} s={110} c="#ff8a6a" r={-6}>
          swerve!
        </Pop>
      </g>
    );
  }
  if (t < so) {
    const v = knock(fly(t, [[pos, 960, 560, 1.4], [push, 960, 560, 1.5], [away, 960, 540, 1.1], [so, 960, 540, 1.05]]), t, push, 20);
    const near = pr(t, pos, push - 0.1, eio),
      fly2 = t > push ? 420 * (1 - Math.exp(-(t - push) * 2.5)) : 0,
      lx = mix(560, 860, near) - fly2,
      rx = mix(1360, 1060, near) + fly2;
    return (
      <g>
        <Paint />
        <Roll id="void" x={t * 40 + 400} v={v} d={0.3} />
        <Layer v={v}>
          <Alpha t={t} x={lx} y={560 + sn(t, 1, 0) * 8} r={110} vx={t > push && t < push + 0.8 ? -1400 : 0} lx={1} mood={t > push ? 'grit' : 'cocky'} />
          <g transform={`translate(${rx} 0) scale(-1 1) translate(${-rx} 0)`}>
            <Alpha t={t} x={rx} y={560 + sn(t, 1, 0.5) * 8} r={110} vx={t > push && t < push + 0.8 ? -1400 : 0} lx={1} mood={t > push ? 'grit' : 'cocky'} seed={3} />
          </g>
          <Plus x={lx} y={380} s={34 * popIn(t, wd(7, 'positive', 2))} />
          <Plus x={rx} y={380} s={34 * popIn(t, wd(7, 'positive', 3))} />
          <Poof t={t} a={push} x={960} y={560} r={200} n={12} c="#fff" />
          {t > push && t < away + 0.6 && (
            <g opacity={1 - pr(t, away, away + 0.6)}>
              <path d={`M900 760H${900 - 260 * pr(t, push, push + 0.4, back)}`} stroke="#ff8a6a" strokeWidth={22} strokeLinecap="round" />
              <path d={`M1020 760H${1020 + 260 * pr(t, push, push + 0.4, back)}`} stroke="#ff8a6a" strokeWidth={22} strokeLinecap="round" />
            </g>
          )}
        </Layer>
        <Motes t={t} n={40} c="#fff" o={0.6} r={4} vx={-30} />
        <Pop t={t} a={push} x={960} y={190} s={100} c="#ff8a6a">
          + pushes + away
        </Pop>
      </g>
    );
  }
  const v = fly(t, [[so, 960, 560, 1.0], [packed, 960, 540, 1.15], [one, 960, 520, 1.4], [LE(7) + 0.6, 960, 520, 1.5]]);
  const pack = pr(t, packed - 0.5, one + 0.2, eio);
  return (
    <g>
      <Paint />
      <Roll id="void" x={t * 40 + 800} v={v} d={0.3} />
      <Layer v={v}>
        <g transform={`scale(${popIn(t, so, 0.5)})`} style={{transformOrigin: '960px 540px'}}>
          <Pudding t={t} x={960} y={860} r={320} atom={1} plate={0} pack={pack} mood={pack > 0.3 ? 'shock' : 'calm'} />
        </g>
        {pack > 0.8 && <Rays x={960} y={540} c="#ffe48a" o={0.25 * pr(pack, 0.8, 1)} a={t * 8} />}
      </Layer>
      <Motes t={t} n={40} c="#fff" o={0.6} r={4} vx={-30} />
      <Pop t={t} a={one} x={960} y={190} s={110} c={GOLD}>
        all in one place
      </Pop>
    </g>
  );
};

/* 8  Clue three. Only very few come straight back ... nearly every bullet misses it. */
const S8: React.FC<T> = ({t}) => {
  const clue = wd(8, 'Clue'),
    only = wd(8, 'Only'),
    bk = wd(8, 'back'),
    so = wd(8, 'So') - 0.3,
    heavy = wd(8, 'heavy'),
    very = wd(8, 'very', 2) - 0.6,
    small = wd(8, 'small'),
    bec = wd(8, 'because'),
    miss = wd(8, 'misses');
  if (t < so) {
    const v = knock(fly(t, [[L(8) - 0.4, 1100, 560, 1.15], [only, 1050, 560, 1.18], [bk, 900, 580, 1.25], [so, 880, 580, 1.3]]), t, bk, 18);
    const RU: Pt = [640, 1062],
      hand = at('ruth_throw', RU[0], RU[1], 900, 55, 55),
      DOT: Pt = [1480, 400],
      go = pr(t, only, only + 0.55, lin),
      ret = pr(t, only + 0.55, bk + 0.1, lin),
      duck = t > bk - 0.25;
    const ball: Pt = t < only ? hand : go < 1 ? [mix(hand[0], DOT[0], go), mix(hand[1], DOT[1], go) - Math.sin(go * Math.PI) * 200] : [mix(DOT[0], hand[0] - 300, ret), mix(DOT[1], hand[1] - 40, ret)];
    return (
      <g>
        <Paint />
        <Set id="study" v={v}>
          <Beams t={t} x={120} y={-60} a={-24} n={5} len={1500} o={0.2} w={90} />
          <Card t={t} x={1320} y={230} s={0.62} n={3} p={popIn(t, clue)} />
          <Chalk d="M1480 260A140 140 0 1 1 1479.9 260" p={pr(t, clue, clue + 0.6)} dash="9 13" />
          <circle cx={DOT[0]} cy={DOT[1]} r={9} fill="#ffd23a" opacity={pr(t, clue + 0.4, clue + 0.6)} />
          <Glow x={DOT[0]} y={DOT[1]} r={60 * flash(t, only + 0.55, 0.6)} c="#fff3a0" />
          {t < only ? null : <Kid t={t} id={duck ? 'ruth_shock' : 'ruth_throw'} x={RU[0] + (duck ? -60 : 0)} y={RU[1] + (duck ? 30 : 0)} gh={duck ? 860 : 900} mood={duck ? 'shock' : 'happy'} lx={0.8} />}
          {t < only && <Kid t={t} id="ruth_throw" x={RU[0]} y={RU[1]} gh={900} mood="calm" lx={0.8} ly={-0.1} />}
          <Shadow x={RU[0]} y={RU[1]} w={420} />
          {t > only - 0.02 && ret < 1 && (
            <g>
              <circle cx={ball[0]} cy={ball[1]} r={26} fill="#fffaf0" stroke={INK} strokeWidth={5} />
              <path d={`M${ball[0] - 18} ${ball[1] - 10}q18 12 36 0`} stroke="#c23d34" strokeWidth={3} fill="none" />
            </g>
          )}
        </Set>
        <Motes t={t} n={24} c="#fff2c4" o={0.5} r={3.5} />
        <Pop t={t} a={bk - 0.1} x={1250} y={200} s={110} c="#ff8a6a" r={-4}>
          straight back!
        </Pop>
      </g>
    );
  }
  if (t < very) {
    const v = knock(fly(t, [[so, 960, 600, 1.45], [heavy, 960, 600, 1.6], [very, 960, 590, 1.6]]), t, heavy, 20);
    const tip = kf(t, [[so + 0.3, 0], [heavy - 0.05, -0.3], [heavy + 0.1, 1.1], [heavy + 0.5, 0.9]]);
    const [pl, pr2] = pans(960, 785, 1.0, tip);
    return (
      <g>
        <Paint />
        <Set id="lab" v={v}>
          <Beams t={t} x={150} y={20} a={-28} n={4} len={1300} o={0.2} w={70} />
          <Balance x={960} y={785} s={1.0} tip={tip}>
            <Pepper t={t} x={pl[0]} y={pl[1] + 10} r={20} face glow={0.8} mood={tip > 0.5 ? 'smug' : 'smug'} />
            {[...Array(6)].map((_, i) => (
              <Electron key={i} t={t} x={pr2[0] - 50 + (i % 3) * 50} y={pr2[1] - 8 - Math.floor(i / 3) * 40} r={22} seed={i} mood={tip > 0.5 ? 'shock' : 'calm'} />
            ))}
          </Balance>
        </Set>
        <Motes t={t} n={24} c="#fff2c4" o={0.5} r={3.5} />
        <Pop t={t} a={heavy} x={960} y={200} s={120} c={GOLD}>
          heavy
        </Pop>
      </g>
    );
  }
  const v = bec > t ? fly(t, [[very, 960, 540, 1.6], [small + 0.2, 960, 540, 1.5]]) : fly(t, [[bec, 960, 540, 1.5], [bec + 1.2, 960, 540, 0.62], [LE(8) + 0.6, 960, 540, 0.56]]);
  const dot = mix(36, 5, pr(t, very + 0.3, small + 0.3, eio));
  const ATOMS: Pt[] = [];
  for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) ATOMS.push([960 + i * 620, 540 + j * 620]);
  return (
    <g>
      <Paint />
      <Roll id="void" x={t * 40} v={v} d={0.3} />
      <Layer v={v}>
        {ATOMS.map(([x, y], i) => (
          <g key={i} opacity={i === 7 ? 1 : pr(t, bec, bec + 0.8)}>
            <circle cx={x} cy={y} r={290} fill="#fff" fillOpacity={0.18} stroke="#8a7ab8" strokeWidth={5} strokeDasharray="14 14" />
            <Glow x={x} y={y} r={dot * 5} c="#ffd56a" />
            <circle cx={x} cy={y} r={i === 7 ? dot : 5} fill="url(#pGold)" stroke={INK} strokeWidth={2} />
          </g>
        ))}
        <Stream t={t} a={bec - 0.3} b={1e9} every={0.12} path={(age, i) => {
          const y = -400 + rnd(i * 3.7) * 1880,
            x = -1200 + age * 2600;
          if (Math.abs(y - 540) < 90) return null;
          return x > 3200 ? null : [x, y, 2600, 0];
        }} r={44} />
        {(() => {
          const a0 = bec + 0.4,
            d = (t - a0) * 1800,
            hit = 960 - 60;
          if (t < a0) return null;
          const x = -1200 + d,
            back_ = x > hit,
            X = back_ ? hit - (x - hit) : x;
          return X < -1300 ? null : (
            <g>
              <Alpha t={t} x={X} y={540} r={60} vx={back_ ? -1800 : 1800} mood={back_ ? 'shock' : 'cocky'} />
              {back_ && x - hit < 500 && <Glow x={960} y={540} r={120} c="#fff3a0" o={1 - (x - hit) / 500} />}
            </g>
          );
        })()}
      </Layer>
      {t < bec + 0.4 && (
        <g opacity={1 - pr(t, bec, bec + 0.4)}>
          <Lens id="l8" x={proj(v, 960, 540)[0] + sn(t, 2) * 10} y={proj(v, 960, 540)[1] + sn(t, 2.6) * 8} r={170} a={40}>
            <Glow x={proj(v, 960, 540)[0]} y={proj(v, 960, 540)[1]} r={dot * 9} c="#ffd56a" />
          </Lens>
          <g transform={`translate(${proj(v, 960, 540)[0]} ${proj(v, 960, 540)[1]})`}>
            <Pepper t={t} x={0} y={0} r={dot * 2.2} face={dot > 14} glow={0} />
          </g>
        </g>
      )}
      <Pop t={t} a={very + 0.3} b={bec} x={960} y={190} s={100} c={GOLD}>
        very, very small
      </Pop>
      <Pop t={t} a={miss} x={960} y={190} s={96} c="#fff">
        almost all miss
      </Pop>
    </g>
  );
};

/* 9  How small? Blow up one atom ... Nearly all the weight of the atom is in that peppercorn. */
const S9: React.FC<T> = ({t}) => {
  const blow = wd(9, 'Blow'),
    grd = wd(9, 'ground'),
    now = wd(9, 'Now') - 0.2,
    pep = wd(9, 'peppercorn'),
    pitch = wd(9, 'pitch'),
    nuc = wd(9, 'nucleus'),
    wt = wd(9, 'weight');
  if (t < pitch) {
    const grow = pr(t, blow, grd + 0.1, ei),
      R = mix(90, 1400, grow);
    const v = fly(t, [[L(9) - 0.4, 960, 600, 1.3], [grd, 960, 640, 1.2], [now, 960, 560, 1.0], [pep, 960, 640, 1.25], [pitch, 960, 700, 1.5]]);
    const st = pr(t, grd - 0.6, grd + 0.3);
    const drop = pr(t, pep - 0.6, pep + 0.1, ei),
      [px, py] = [960, mix(-200, 735, drop)];
    return (
      <g>
        <Paint />
        {st < 1 && <Roll id="void" x={t * 40} v={v} d={0.3} />}
        {st > 0 && (
          <g opacity={st}>
            <Set id="stadium" v={v}>
              <ellipse cx={960} cy={800} rx={mix(1300, 860, st)} ry={mix(1000, 205, st)} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="22 18" opacity={0.8} />
              {t > pep - 0.6 && (
                <g>
                  {drop >= 1 && <Glow x={960} y={735} r={90 + 10 * sn(t, 1)} c="#fff3a0" />}
                  <Pepper t={t} x={px} y={py} r={5} face={false} glow={drop >= 1 ? 0.6 : 0} />
                  <Poof t={t} a={pep + 0.1} x={960} y={738} r={40} n={8} c="#fff" />
                </g>
              )}
            </Set>
          </g>
        )}
        {st < 1 && (
          <g opacity={1 - st}>
            <Layer v={v}>
              <clipPath id="grow9">
                <circle cx={960} cy={600} r={R} />
              </clipPath>
              <g clipPath="url(#grow9)" opacity={pr(t, blow, blow + 0.6)}>
                <g transform={`translate(960 600) scale(${Math.max(0.12, R / 500)}) translate(-960 -${540 + 60 * 0})`}>
                  <Set id="stadium" v={{cx: 960, cy: 540, z: 1}} />
                </g>
              </g>
              <circle cx={960} cy={600} r={R} fill="none" stroke="#8a7ab8" strokeWidth={6} strokeDasharray="16 14" />
              <Glow x={960} y={600} r={30 * (1 - grow)} c="#ffd56a" />
              <circle cx={960} cy={600} r={6 * (1 - grow)} fill="url(#pGold)" />
            </Layer>
          </g>
        )}
        <Motes t={t} n={26} c="#fff" o={0.55} r={3.5} />
        <Pop t={t} a={grd} b={pep - 0.6} x={960} y={190} s={96} c="#fff">
          atom = cricket ground
        </Pop>
        {t > pep && t < pitch && (
          <Point t={t} a={pep + 0.1} b={pitch} x={pproj(v, 960, 730)[0]} y={pproj(v, 960, 730)[1]} dx={260} dy={-200} s={48}>
            a peppercorn
          </Point>
        )}
      </g>
    );
  }
  const v = knock(fly(t, [[pitch, 960, 700, 1.2], [nuc, 980, 720, 1.38], [wt, 960, 740, 1.5], [LE(9) + 0.6, 980, 740, 1.56]]), t, wt, 22, 0.6);
  const sink = pr(t, wt, wt + 0.4, back);
  const [mx, my] = stand('marsden_point', 40, 180, 990, 820, 1040);
  return (
    <g>
      <Paint />
      <Set id="pitch" v={v}>
        <Glow x={900} y={850} r={220 + 20 * sn(t, 1.3)} c="#fff3a0" />
        <ellipse cx={900} cy={872} rx={46 + 40 * sink} ry={9 + 6 * sink} fill="#7a5a3a" opacity={0.45} />
        <Pepper t={t} x={900} y={840 + sink * 10} r={32} glow={1} mood={t > wt ? 'shock' : 'smug'} />
        {t > wt && <Poof t={t} a={wt} x={900} y={868} r={150} n={12} c="#e8d8b8" />}
        {t > wt && <Confetti t={t} a={wt} x={900} y={860} n={14} v={500} life={0.8} />}
        <Man t={t} id="marsden_point" x={mx} y={my} gh={1040} mood={t > wt ? 'shock' : 'happy2'} lx={-0.8} ly={0.4} />
      </Set>
      <Point t={t} a={nuc} x={pproj(v, 900, 800)[0]} y={pproj(v, 900, 800)[1]} dx={-260} dy={-260} s={56}>
        the nucleus
      </Point>
      <Pop t={t} a={wt} x={720} y={200} s={84} c={GOLD}>
        almost all the weight
      </Pop>
    </g>
  );
};

/* the stadium as painted: the pitch is at (960, 735); orbits near the stands */
const ORB = {cx: 960, cy: 770, rx: 830, ry: 250};
const orbPt = (a: number, k = 1): Pt => [ORB.cx + Math.cos(a) * ORB.rx * k, ORB.cy + Math.sin(a) * ORB.ry * k];

/* 10  And the electrons? ... Everything in between is nothing. Not air. Nothing. */
const S10: React.FC<T> = ({t}) => {
  const el = wd(10, 'electrons'),
    put = wd(10, 'put'),
    stands = wd(10, 'stands'),
    race = wd(10, 'racing'),
    plan = wd(10, 'planets'),
    ev = wd(10, 'Everything') - 0.2,
    noth = wd(10, 'nothing'),
    air = wd(10, 'air'),
    noth2 = wd(10, 'nothing', 2);
  const v = fly(t, [[L(10) - 0.4, 960, 600, 1.12], [put, 900, 620, 1.1], [race, 960, 580, 1.05], [plan, 1000, 600, 1.12], [ev, 960, 600, 1.1], [noth, 960, 640, 1.2], [LE(10) + 0.6, 960, 640, 1.25]]);
  const gone = pr(t, ev, noth, eio),
    suck = pr(t, air - 0.1, air + 0.9, ei);
  const RU: Pt = [330, 1210],
    hand = at('ruth_throw', RU[0], RU[1], 980, 55, 55);
  const launch = [put, put + 0.35, put + 0.7];
  return (
    <g>
      <Paint />
      <Roll id="void" x={t * 30} v={v} d={0.3} />
      {gone < 1 && (
        <g opacity={1 - gone}>
          <Set id="stadium" v={v} />
        </g>
      )}
      <Layer v={v}>
        <g opacity={1 - suck}>
          <Clouds t={t} y={220} n={4} c="#ffffff" o={0.55 * pr(t, ev, noth)} v={20} s={1.2} />
        </g>
        <ellipse cx={ORB.cx} cy={ORB.cy} rx={ORB.rx} ry={ORB.ry} fill="none" stroke="#58b8f2" strokeWidth={5} strokeDasharray="14 16" opacity={0.75 * pr(t, race - 0.3, race + 0.3)} />
        <ellipse cx={ORB.cx} cy={ORB.cy} rx={ORB.rx * 0.82} ry={ORB.ry * 1.25} fill="none" stroke="#9a8ad8" strokeWidth={4} strokeDasharray="10 16" opacity={0.6 * pr(t, plan - 0.3, plan + 0.3)} transform={`rotate(-8 ${ORB.cx} ${ORB.cy})`} />
        <Pepper t={t} x={960} y={740} r={6 + 10 * gone} face={gone > 0.6} glow={0.8} />
        {launch.map((a, i) => {
          if (t < a) return null;
          const fl = pr(t, a, a + 0.9, eo),
            ang = t > a + 0.9 ? (t - a - 0.9) * (t > race ? 2.2 : 0.4) + [0.2, 2.3, 4.2][i] : [0.2, 2.3, 4.2][i],
            [ox, oy] = orbPt(ang),
            x = mix(hand[0], ox, fl),
            y = mix(hand[1], oy, fl) - Math.sin(fl * Math.PI) * 300;
          return (
            <g key={i}>
              {t > race && [1, 2, 3, 4].map((k) => {
                const [tx, ty] = orbPt(ang - k * 0.07);
                return <circle key={k} cx={tx} cy={ty} r={16 - k * 3} fill="#9fdcff" opacity={0.5 - k * 0.1} />;
              })}
              <Electron t={t} x={x} y={y} r={30} seed={i} mood={t > race ? 'joy' : 'calm'} />
            </g>
          );
        })}
      </Layer>
      <g opacity={1 - gone}>
        <Kid t={t} id="ruth_throw" x={RU[0]} y={RU[1] + 260 * pr(t, race, race + 0.8, ei)} gh={980} mood={t > put ? 'happy' : 'calm'} lx={0.8} ly={-0.3} />
      </g>
      <g opacity={1 - suck}>
        <Motes t={t} n={40} c="#fff" o={0.6 * pr(t, ev, noth)} r={5} />
      </g>
      {suck > 0 && suck < 1 && [...Array(16)].map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return <path key={i} d={`M${960 + Math.cos(a) * 200 * (1 + suck * 4)} ${540 + Math.sin(a) * 120 * (1 + suck * 4)}l${Math.cos(a) * 90} ${Math.sin(a) * 60}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={1 - suck} />;
      })}
      <Pop t={t} a={el} b={put - 0.1} x={960} y={190} s={100} c="#58b8f2">
        electrons?
      </Pop>
      <Pop t={t} a={plan} b={ev} x={960} y={190} s={100} c="#58b8f2">
        like planets
      </Pop>
      <Pop t={t} a={noth} b={air - 0.1} x={960} y={330} s={120} c="#fff" edge="#8a7ab8">
        nothing
      </Pop>
      <Pop t={t} a={air} b={noth2 - 0.1} x={960} y={330} s={110} c="#fff" edge="#8a7ab8">
        not even air
      </Pop>
      {t > noth2 && [0, 1, 2].map((k) => (
        <g key={k} opacity={(1 - k * 0.3) * pr(t, noth2 + k * 0.25, noth2 + k * 0.25 + 0.3)}>
          <Pop t={t} a={noth2 + k * 0.25} x={960 + k * 40} y={330 + k * 120} s={120 - k * 30} c="#fff" edge="#8a7ab8">
            nothing
          </Pop>
        </g>
      ))}
    </g>
  );
};

/* 11  So gold is mostly empty ... would fit inside a sugar cube. */
const CHAIR = 'M612 640Q600 600 650 598L860 590Q905 592 905 640L910 760Q960 760 970 800L968 900Q960 930 930 930L925 1030H895L890 950H700L690 1035H655L650 940Q610 930 610 900L605 800Q610 760 640 760Z';
const CROWD: [number, number, Who][] = [...Array(150)].map((_, i) => {
  const x = 40 + rnd(i * 1.7) * 1840,
    yy = x > 560 && x < 880 ? 520 + rnd(i * 2.9) * 110 : 330 + rnd(i * 2.9) * 300;
  const ids: Who[] = ['marsden_stand', 'marsden_point', 'marsden_jump', 'ruth_stand', 'ruth_shock', 'ruth_think', 'ruth_throw', 'marsden_stand'];
  return [x, yy, ids[i % 8]];
});
const S11: React.FC<T> = ({t}) => {
  const e1 = wd(11, 'empty'),
    ch = wd(11, 'Your') - 0.2,
    e2 = wd(11, 'empty', 2),
    you = wd(11, 'You') - 0.2,
    e3 = wd(11, 'empty', 3),
    sq = wd(11, 'Squeeze') - 0.3,
    every = wd(11, 'every'),
    tog = wd(11, 'together'),
    fit = wd(11, 'fit'),
    sug = wd(11, 'sugar');
  if (t < ch) {
    const v = fly(t, [[L(11) - 0.4, 960, 620, 1.4], [e1, 960, 600, 1.55], [ch, 960, 580, 1.6]]);
    const mist = pr(t, e1 - 0.2, e1 + 0.5);
    return (
      <g>
        <Paint />
        <Set id="lab" v={v}>
          <Beams t={t} x={150} y={20} a={-28} n={4} len={1300} o={0.22} w={70} />
          <GoldBar t={t} x={960} y={780} s={0.8} mist={mist} />
          {mist > 0 && <Sparks t={t} n={10} x={760} y={560} w={400} h={220} r={18} c="#fff6c0" />}
        </Set>
        <Motes t={t} n={24} c="#fff2c4" o={0.55} r={3.5} />
        <Pop t={t} a={e1} x={960} y={200} s={100} c={GOLD}>
          mostly empty
        </Pop>
      </g>
    );
  }
  if (t < sq) {
    const v = fly(t, [[ch, 800, 760, 1.5], [e2, 800, 760, 1.42], [you, 980, 640, 1.2], [e3, 1000, 600, 1.3], [sq, 1000, 600, 1.34]]);
    const fade = pr(t, e2 - 0.3, e2 + 0.4) * (t > you ? 0.6 : 1),
      ghost = pr(t, e3 - 0.3, e3 + 0.4);
    const [mx, my] = [1180, 1062];
    return (
      <g>
        <Paint />
        <Set id="study" v={v}>
          <Beams t={t} x={120} y={-60} a={-24} n={5} len={1500} o={0.2} w={90} />
          {fade > 0 && (
            <g>
              <path d={CHAIR} fill="#f4e6d0" opacity={0.78 * fade} />
              {[...Array(40)].map((_, i) => (
                <circle key={i} cx={620 + rnd(i * 3.3) * 340} cy={600 + rnd(i * 7.1) * 420} r={3 + 2 * rnd(i)} fill="#e88a7a" opacity={fade * (0.5 + 0.5 * Math.abs(sn(t, 1.5, i * 0.1)))} />
              ))}
            </g>
          )}
          {t > you - 0.3 && (
            <g opacity={pr(t, you - 0.3, you + 0.2) * (1 - 0.6 * ghost)}>
              <Man t={t} id="marsden_stand" x={mx} y={my} gh={880} mood={ghost > 0.3 ? 'shock' : 'calm'} lx={-0.2} ly={ghost > 0.3 ? 1 : 0} />
            </g>
          )}
          {ghost > 0 &&
            [...Array(50)].map((_, i) => (
              <circle key={i} cx={mx - 150 + rnd(i * 2.3) * 300} cy={my - 860 + rnd(i * 5.9) * 840} r={3 + 2 * rnd(i * 3)} fill="#58b8f2" opacity={ghost * (0.4 + 0.6 * Math.abs(sn(t, 1.2, i * 0.13)))} />
            ))}
        </Set>
        <Motes t={t} n={24} c="#fff2c4" o={0.5} r={3.5} />
        <Pop t={t} a={e2} b={you} x={800} y={190} s={96} c="#ff8a6a">
          your chair too
        </Pop>
        <Pop t={t} a={e3} x={760} y={190} s={110} c="#58b8f2">
          and you!
        </Pop>
      </g>
    );
  }
  const v = fly(t, [[sq, 960, 560, 1.05], [every + 0.3, 960, 580, 1.08], [tog, 960, 700, 1.45], [sug, 960, 720, 1.6], [LE(11) + 0.6, 960, 720, 1.6]]);
  const SP: Pt = [960, 760];
  return (
    <g>
      <Paint />
      <Set id="stadium" v={v}>
        {CROWD.map(([x, y, id], i) => {
          const a = every - 0.6 + rnd(i * 4.1) * 1.4,
            k = pr(t, a, a + 0.9, ei),
            X = mix(x, SP[0] - 6, k),
            Y = mix(y, SP[1] - 30, k) - Math.sin(k * Math.PI) * 140,
            gh = mix(62, 5, k);
          return k >= 1 ? null : <Kid key={i} t={t} id={id} x={X} y={Y} gh={gh} mood="happy" seed={i * 0.1} flip={i % 3 === 0} />;
        })}
        <g transform={`translate(${SP[0]} ${SP[1]}) scale(${popIn(t, sq + 0.4)})`}>
          <Glow x={0} y={-30} r={120} c="#fff6c8" />
          <Spoon t={t} x={0} y={-20} s={0.55} cube={pr(t, tog - 0.2, fit, back)} />
        </g>
      </Set>
      <Motes t={t} n={24} c="#fff" o={0.55} r={3.5} />
      <Pop t={t} a={every} b={tog - 0.1} x={960} y={190} s={92} c="#fff">
        8 billion people
      </Pop>
      <Pop t={t} a={sug} x={960} y={190} s={110} c={GOLD}>
        one sugar cube
      </Pop>
    </g>
  );
};

/* 12  Then why do you not fall through the chair? ... not so much sitting as hovering. */
const S12: React.FC<T> = ({t}) => {
  const fall = wd(12, 'fall'),
    bec = wd(12, 'Because') - 0.2,
    push = wd(12, 'push'),
    away = wd(12, 'away'),
    push2 = wd(12, 'push', 2),
    you = wd(12, 'you', 2) - 0.25,
    hov = wd(12, 'hovering');
  const SEAT: Pt = [800, 850],
    gh = 800,
    hover = t > you ? 14 + 6 * sn(t, 1.4) : 10;
  const sink = kf(t, [[L(12), -120], [fall - 0.2, -20], [fall + 0.3, 30], [bec, hover], [LE(12) + 2, hover]]);
  const [mx, my] = stand('marsden_peer', 120, 470, SEAT[0] - 40, SEAT[1] - sink, gh);
  const v = t < bec
    ? fly(t, [[L(12) - 0.4, 820, 700, 1.25], [fall, 800, 760, 1.4], [bec, 800, 780, 1.5]])
    : t < you
      ? fly(t, [[bec, 800, 800, 1.6], [push2, 800, 800, 1.55], [you, 800, 790, 1.5]])
      : fly(t, [[you, 820, 760, 1.5], [hov, 860, 700, 1.25], [LE(12) + 0.6, 870, 690, 1.2]]);
  const lens = t > bec && t < you + 0.3 ? popIn(t, bec, 0.5) * (1 - pr(t, you, you + 0.3)) : 0;
  const shove = Math.max(flash(t, push, 0.6), flash(t, wd(12, 'electrons', 2), 0.6), flash(t, push2, 0.6), t > push ? 0.35 + 0.25 * Math.abs(sn(t, 0.5)) : 0);
  return (
    <g>
      <Paint />
      <Set id="study" v={v}>
        <Beams t={t} x={120} y={-60} a={-24} n={5} len={1500} o={0.2} w={90} />
        <clipPath id="seat12">
          <rect x={-200} y={-200} width={2400} height={SEAT[1] + 198} />
        </clipPath>
        <g clipPath="url(#seat12)">
          <Kid t={t} id="marsden_peer" x={mx} y={my} gh={gh} mood={t < bec ? 'worry' : t > you ? 'happy2' : 'shock'} lx={0.8} ly={0.6} />
        </g>
        <path d={`M${SEAT[0] - 150} ${SEAT[1] + 2}Q${SEAT[0]} ${SEAT[1] + 16} ${SEAT[0] + 150} ${SEAT[1] + 2}`} stroke="#c8706a" strokeWidth={10} fill="none" opacity={0.7} strokeLinecap="round" />
        {t > fall - 0.2 && t < bec && <path d={`M${SEAT[0]} ${SEAT[1] - 40}V${SEAT[1] + 220}`} stroke="#ff8a6a" strokeWidth={10} strokeDasharray="12 16" strokeLinecap="round" markerEnd="" opacity={pr(t, fall - 0.2, fall + 0.2)} />}
        {t > fall - 0.2 && t < bec && <path d={`M${SEAT[0] - 30} ${SEAT[1] + 190}L${SEAT[0]} ${SEAT[1] + 230}L${SEAT[0] + 30} ${SEAT[1] + 190}`} stroke="#ff8a6a" strokeWidth={10} fill="none" strokeLinecap="round" opacity={pr(t, fall - 0.2, fall + 0.2)} />}
        {t > you && (
          <g>
            <path d={`M${SEAT[0] - 140} ${SEAT[1] - 2}H${SEAT[0] + 140}`} stroke="#d8f2ff" strokeWidth={6 + hover * 0.4} strokeLinecap="round" opacity={0.8 + 0.2 * sn(t, 0.5)} />
            <Glow x={SEAT[0]} y={SEAT[1] - 4} r={160} c="#bfe8ff" o={0.7} />
            <Sparks t={t} n={6} x={SEAT[0] - 140} y={SEAT[1] - 40} w={280} h={40} r={14} c="#ffffff" />
          </g>
        )}
      </Set>
      <Motes t={t} n={24} c="#fff2c4" o={0.5} r={3.5} />
      {lens > 0 && (
        <g transform={`translate(1460 560) scale(${lens * 0.82})`}>
          <Lens id="l12" x={0} y={0} r={330} a={130}>
            <rect x={-340} y={-340} width={680} height={330} fill="#8a5a3a" />
            {[...Array(16)].map((_, i) => (
              <path key={i} d={`M${-360 + i * 50} -340l120 330`} stroke="#6e4428" strokeWidth={10} />
            ))}
            <rect x={-340} y={10 + 0} width={680} height={340} fill="#f2a294" />
            {[...Array(14)].map((_, i) => (
              <circle key={i} cx={-320 + i * 50} cy={60 + (i % 2) * 40} r={14} fill="#f7c2b6" />
            ))}
            <rect x={-340} y={-12} width={680} height={24} fill="#fff8e0" opacity={0.85 + 0.15 * sn(t, 0.4)} />
            {[-2, -1, 0, 1, 2].map((k) => (
              <g key={k}>
                <Electron t={t} x={k * 120} y={-52 - shove * 14} r={34} mood={shove > 0.2 ? 'push' : 'calm'} seed={k} />
                <Electron t={t} x={k * 120 + 60} y={52 + shove * 14} r={34} mood={shove > 0.2 ? 'push' : 'calm'} seed={k + 5} />
              </g>
            ))}
            {shove > 0 && [-1, 1].map((d) => <path key={d} d={`M-260 ${d * 150}v${d * 70 * shove}M260 ${d * 150}v${d * 70 * shove}`} stroke="#ff8a6a" strokeWidth={16} strokeLinecap="round" />)}
          </Lens>
          <Txt2 x={-150} y={-250} s={34} c="#fff">trousers</Txt2>
          <Txt2 x={150} y={290} s={34} c="#fff">chair</Txt2>
        </g>
      )}
      <Pop t={t} a={fall} b={bec} x={1300} y={240} s={96} c="#ff8a6a">
        fall through?
      </Pop>
      <Pop t={t} a={push2} b={you} x={1320} y={950} s={96} c="#ff8a6a">
        just a push
      </Pop>
      <Pop t={t} a={hov} x={1180} y={200} s={120} c="#bfe8ff" edge="#3c5a78">
        hovering!
      </Pop>
    </g>
  );
};
/* a word on a dark rounded card */
const Txt2: React.FC<{x: number; y: number; s: number; c: string; children: string}> = ({x, y, s, c, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={(-children.length * s * 0.62) / 2 - 16} y={-s * 0.95} width={children.length * s * 0.62 + 32} height={s * 1.4} rx={s * 0.6} fill="#0b1f33" opacity={0.7} />
    <text textAnchor="middle" y={0} fontFamily="Montserrat" fontWeight={800} fontSize={s} fill={c}>
      {children}
    </text>
  </g>
);

/* 13  There was still one problem ... So a man called Niels Bohr had to write the next chapter. */
const S13: React.FC<T> = ({t}) => {
  const prob = wd(13, 'problem'),
    lose = wd(13, 'lose'),
    spi = wd(13, 'spiral'),
    col = wd(13, 'collapse'),
    they = wd(13, 'They'),
    not = wd(13, 'not'),
    so = wd(13, 'So') - 0.3,
    bohr = wd(13, 'Bohr'),
    next = wd(13, 'next');
  if (t < so) {
    const v = knock(fly(t, [[L(13) - 0.4, 960, 540, 1.2], [lose, 960, 540, 1.3], [spi, 960, 540, 1.45], [col, 960, 540, 1.2], [so, 960, 540, 1.1]]), t, col + 0.3, 30, 0.7);
    const R = 360,
      rr = R * (1 - pr(t, spi - 0.1, spi + 1.2, (x) => x)) * (t > not - 0.1 ? 0 : 1) + (t > not - 0.1 ? R * pr(t, not - 0.1, not + 0.4, back) : 0),
      ang = t * 3.2 + (t > spi ? (t - spi) * (t - spi) * 6 : 0),
      ex = 960 + Math.cos(ang) * rr * 1.4,
      ey = 540 + Math.sin(ang) * rr * 0.6;
    const crush = pr(t, col - 0.4, col + 0.4, ei) * (1 - pr(t, they, not + 0.2, back)),
      energy = 1 - pr(t, lose, spi + 1.0) * (t > not ? 0 : 1);
    return (
      <g>
        <Paint />
        <Roll id="void" x={t * 40} v={v} d={0.3} />
        {crush > 0.05 && [0, 1, 2].map((k) => <circle key={k} cx={960} cy={540} r={(1 - crush) * 900 + k * 120} fill="none" stroke="#ff8a6a" strokeWidth={10 - k * 3} opacity={crush * (0.6 - k * 0.15)} />)}
        <g transform={`translate(960 540) scale(${1 - crush * 0.8}) rotate(${crush * 60}) translate(-960 -540)`}>
          <Layer v={v}>
            <ellipse cx={960} cy={540} rx={R * 1.4} ry={R * 0.6} fill="none" stroke="#58b8f2" strokeWidth={5} strokeDasharray="14 14" opacity={t < spi ? 0.8 : 0.3} />
            {t > spi && t < not && (
              <path
                d={[...Array(60)].map((_, i) => {
                  const q = i / 59,
                    a = ang - q * 6,
                    r2 = Math.min(R, rr + q * R * 0.9);
                  return `${i ? 'L' : 'M'}${960 + Math.cos(a) * r2 * 1.4} ${540 + Math.sin(a) * r2 * 0.6}`;
                }).join('')}
                stroke="#9fdcff"
                strokeWidth={6}
                fill="none"
                strokeLinecap="round"
                opacity={0.7}
              />
            )}
            <Pepper t={t} x={960} y={540} r={34} glow={1} mood={rr < 120 && t < not ? 'shock' : 'smug'} />
            <Electron t={t} x={ex} y={ey} r={40} mood={t > not ? 'joy' : t > spi ? 'dizzy' : t > lose ? 'shock' : 'calm'} />
            {t > lose - 0.3 && t < not + 1.4 && (
              <g transform={`translate(${ex} ${ey + 76})`} opacity={pr(t, lose - 0.3, lose)}>
                <rect x={-60} y={-16} width={120} height={32} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={4} />
                <rect x={-54} y={-10} width={108 * energy} height={20} rx={6} fill={energy > 0.4 ? '#5ad07a' : '#e8473c'} />
              </g>
            )}
          </Layer>
        </g>
        <Motes t={t} n={30} c="#fff" o={0.55} r={4} />
        <Pop t={t} a={prob} b={lose - 0.1} x={960} y={120} s={100} c="#ff8a6a">
          one problem
        </Pop>
        <Pop t={t} a={lose} b={col - 0.1} x={960} y={120} s={96} c="#5ad07a">
          losing energy
        </Pop>
        <Pop t={t} a={col} b={so} x={960} y={120} s={120} c="#ff8a6a" r={-4}>
          collapse?
        </Pop>
        <Cross t={t} a={not} b={so} x={1370} y={170} s={66} />
      </g>
    );
  }
  const v = fly(t, [[so, 1300, 600, 1.15], [bohr, 1520, 640, 1.35], [next, 1560, 640, 1.45], [LE(13) + 0.6, 1580, 640, 1.5]]);
  const open = pr(t, bohr - 0.2, next + 0.4, eio) * 0.7;
  return (
    <g>
      <Paint />
      <Set id="lab" v={v}>
        <Beams t={t} x={150} y={20} a={-28} n={4} len={1300} o={0.2} w={70} />
        <Door x={1759} y={842} w={126} h={560} open={open} sign="NEXT CHAPTER" />
        <Glow x={1759} y={846} r={150 + 160 * open} c="#fff3b0" o={0.6 + open} />
        {open > 0 && <Rays x={1700} y={600} c="#fff3c0" o={0.3 * open} a={t * 4} n={10} r={900} />}
        <Man t={t} id="ruth_think" x={1330} y={1010} gh={780} flip mood={t > bohr ? 'happy' : 'calm'} lx={0.9} ly={-0.1} />
      </Set>
      <Motes t={t} n={24} c="#fff2c4" o={0.55} r={3.5} />
      <Pop t={t} a={bohr} x={560} y={300} s={100} c={GOLD}>
        Niels Bohr
      </Pop>
    </g>
  );
};

/* 14  But the great secret was out ... solid gold turned out to be almost nothing at all. */
const S14: React.FC<T> = ({t}) => {
  const out = wd(14, 'out'),
    stu = wd(14, 'student') - 0.25,
    noth = wd(14, 'nothing'),
    he = wd(14, 'He') - 0.15,
    sol = wd(14, 'solid') - 0.25,
    turn = wd(14, 'turned'),
    alm = wd(14, 'almost'),
    all = wd(14, 'all');
  if (t < stu) {
    const v = fly(t, [[L(14) - 0.4, 960, 560, 1.05], [out, 1000, 600, 1.15], [stu, 1020, 600, 1.2]]);
    const jump = Math.abs(Math.sin((t - out) * 3.2)) * 70 * cl(t - out + 1);
    return (
      <g>
        <Paint />
        <Set id="lab" v={v}>
          <Beams t={t} x={150} y={20} a={-28} n={4} len={1300} o={0.22} w={70} />
          <Gun t={t} x={600} y={775} s={0.5} fire={0.5} />
          <Foil t={t} x={900} y={775} s={0.54} glint={0.5 + 0.5 * sn(t, 1.2)} />
          <Screen t={t} x={1080} y={775} s={0.5} />
          <Man t={t} id="ruth_stand" x={1430} y={1075} gh={760} mood={t > out ? 'laugh' : 'happy'} lx={-0.6} />
          <Man t={t} id="marsden_jump" x={820} y={1080 - (t > out ? jump : 0)} gh={720} mood="laugh" lx={0.6} />
        </Set>
        <Confetti t={t} a={out} x={960} y={300} n={70} v={1500} life={3} />
        <Pop t={t} a={wd(14, 'secret')} x={960} y={160} s={110} c={GOLD}>
          the secret is out!
        </Pop>
      </g>
    );
  }
  if (t < sol) {
    const lookP = t > he;
    const v = fly(t, [[stu, 760, 700, 1.4], [he, 760, 680, 1.5], [sol, 780, 660, 1.6]]);
    const [ex, ey] = eyepiece(720, 1050, 0.85, true);
    const [mx, my] = stand('marsden_peer', ...EYE.marsden_peer, ex - 6, ey - 4, 1100);
    return (
      <g>
        <Paint />
        <Set id="bench" v={v}>
          <Beams t={t} x={60} y={-40} a={-32} n={5} len={1500} o={0.2} w={80} />
          <Gun t={t} x={GUN[0]} y={GUN[1]} s={GS} fire={0.7} />
          <Foil t={t} x={FOIL[0]} y={FOIL[1]} s={FS} glint={0.5} />
          {lookP && <Man t={t} id="marsden_peer" x={mx} y={my} gh={1100} shadow={false} mood="happy2" lx={0.3} />}
          <Microscope x={720} y={1050} s={0.85} flip glow={lookP ? 0.6 + 0.4 * Math.abs(sn(t, 0.6)) : 0} />
        </Set>
        <g transform={`translate(${lookP ? 1540 : 1240} ${lookP ? 330 : 560}) scale(${lookP ? 0.7 : 1}) rotate(${lookP ? 6 : -4})`}>
          <JobSheet t={t} x={0} y={0} cross={pr(t, noth, noth + 0.5)} />
        </g>
        <Pop t={t} a={he + 0.2} x={880} y={150} s={100} c={GOLD} r={-4}>
          he looked anyway
        </Pop>
      </g>
    );
  }
  const v = fly(t, [[sol, 1000, 640, 1.08], [turn, 1080, 620, 1.2], [alm, 1120, 600, 1.32], [all + 2, 1120, 600, 1.38], [194, 1100, 610, 1.3]]);
  const see = pr(t, turn - 0.2, alm + 0.2);
  const BIG = 3,
    LEAF: Pt = [1150, 640],
    FT: Pt = [LEAF[0], LEAF[1] + 230 * BIG];
  const nuclei: Pt[] = [];
  for (let i = -2; i <= 2; i++) for (let j = -3; j <= 3; j++) nuclei.push([LEAF[0] + i * 46 + (j % 2) * 23, LEAF[1] + j * 64 + i * 8]);
  const [mx, my] = stand('marsden_stand', 212, 158, LEAF[0] + 6, LEAF[1] - 10, 1250);
  return (
    <g>
      <Paint />
      <Set id="bench" v={v}>
        <Beams t={t} x={60} y={-40} a={-32} n={6} len={1600} o={0.26} w={90} />
        <Kid t={t} id="marsden_stand" x={mx} y={my} gh={1250} mood={t > alm ? 'happy2' : 'calm'} lx={0} ly={0} />
        <Gun t={t} x={GUN[0]} y={GUN[1]} s={GS} fire={0.5 + 0.3 * sn(t, 1)} />
        <Stream t={t} a={sol - 3} b={1e9} every={0.6} path={straight(MZ, 1000, 1700)} r={26} />
        <Foil t={t} x={FT[0]} y={FT[1]} s={BIG} see={see} glint={0.5 + 0.5 * sn(t, 1.5)} />
        {see > 0 && (
          <g opacity={see}>
            {nuclei.map(([x, y], i) => (
              <g key={i}>
                <Glow x={x} y={y} r={22 + 4 * sn(t, 1.4, i * 0.1)} c="#ffd56a" />
                <circle cx={x} cy={y} r={3.5} fill="#c27a0e" />
              </g>
            ))}
          </g>
        )}
      </Set>
      <Motes t={t} n={34} c="#fff2c4" o={0.6} r={3.5} />
      <Pop t={t} a={alm} b={LE(14) + 1.2} x={960} y={190} s={110} c={GOLD}>
        almost nothing at all
      </Pop>
      <Recap
        t={t}
        a={LE(14) + 1.4}
        rows={[
          'Most alpha particles went straight through.',
          'A few bounced back from something tiny.',
          'An atom is mostly empty space.',
          'Its positive charge and mass: the nucleus.',
          'Electrons move round it, far away.',
        ]}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'zoom'},
  {C: S2, from: ['#fff4cc', 1080, 400]},
  {C: S3, k: 'dis'},
  {C: S4, k: 'dis'},
  {C: S5, from: ['#ff8a6a', 1640, 520]},
  {C: S6, k: 'dis'},
  {C: S7, from: ['#fff6e8', 1480, 400]},
  {C: S8, from: ['#fff6e8', 960, 540]},
  {C: S9, k: 'zoom'},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#fff6c8', 960, 540]},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#bfe8ff', 960, 540]},
  {C: S14, from: ['#fff3b0', 1759, 560]},
];
