// "The Day Friction Quit". One scene per line of script.txt.
import React from 'react';
import timing from '@film/data/timing.json';
import {Confetti, Glow, L, LE, Layer, Motes, Place, Point, Poof, Pop, Rays, Spark, Sparks, Streaks, Clouds, Shimmer, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Badge, Ball, Bubble, Car, Clock, COBALT, CREAM, Crate, Flow, Force, Fric, INK, Jumper, Kid, MINT, NAVY, PEAKS, Paint, Plane, Print, Range, Shadow, Ship, Sneaker, SUN, TOMATO, Train, TowerHands, Yarn, at, popIn, prof, type FArms, type FMood, type Pose} from './cast';

type T = {t: number};
const lin = (x: number) => x;
const lines = timing.lines as {text: string}[];

/* ------------------------------------------------------------------ the bedroom, and what lives on its floor */
const LET = wd(0, 'let'); // the moment friction lets go of the world
/** after friction lets go, loose things drift at a steady speed (nothing stops them) */
const drift = (t: number, v: number, from = LET) => (t < from ? 0 : t < from + 0.8 ? (v * (t - from) ** 2) / 1.6 : v * (t - from - 0.4));

const Mat: React.FC<{x: number; y: number; w?: number; a?: number}> = ({x, y, w = 300, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    <ellipse cx={0} cy={6} rx={w * 0.56} ry={w * 0.1} fill="#3a1c10" opacity={0.18} />
    <path d={`M${-w * 0.46} ${-w * 0.08}L${w * 0.5} ${-w * 0.08}L${w * 0.56} ${w * 0.06}L${-w * 0.52} ${w * 0.06}Z`} fill="url(#fMint)" stroke={INK} strokeWidth={4} />
    <path d={`M${-w * 0.42} ${-w * 0.02}H${w * 0.48}`} stroke="#fff" strokeWidth={6} opacity={0.6} strokeDasharray="14 10" />
    {[...Array(14)].map((_, i) => (
      <path key={i} d={`M${-w * 0.5 + i * w * 0.075} ${w * 0.06}l-2 ${w * 0.04}`} stroke="#23977a" strokeWidth={4} strokeLinecap="round" />
    ))}
  </g>
);
const Slippers: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${i * 70 - 35} ${i * 10})`}>
        <ellipse cy={4} rx={44} ry={8} fill="#3a1c10" opacity={0.2} />
        <path d="M-44 0Q-46 -18 -20 -20H20Q46 -18 44 0Z" fill="url(#fTomato)" stroke={INK} strokeWidth={4} />
        <path d="M0 -20Q10 -34 30 -26Q40 -16 30 -8" fill="#fff4e2" stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);
const Pouf: React.FC<{x: number; y: number; a?: number}> = ({x, y, a = 0}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cy={4} rx={88} ry={14} fill="#3a1c10" opacity={0.22} />
    <g transform={`rotate(${a} 0 -50)`}>
      <path d="M-80 0Q-92 -50 -80 -96Q0 -114 80 -96Q92 -50 80 0Q0 14 -80 0Z" fill="url(#fCobalt)" stroke={NAVY} strokeWidth={5} />
      <ellipse cy={-98} rx={80} ry={18} fill="#6f9cff" stroke={NAVY} strokeWidth={5} />
      <path d="M-60 -80Q-70 -40 -58 -10" stroke="#9fc0ff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
      <circle cy={-98} r={8} fill={SUN} stroke={NAVY} strokeWidth={3} />
    </g>
  </g>
);
const Book: React.FC<{x: number; y: number; w?: number; a?: number; c?: string}> = ({x, y, w = 160, a = 0, c = 'fTomato'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    <ellipse cy={3} rx={w * 0.55} ry={w * 0.06} fill="#3a1c10" opacity={0.2} />
    <rect x={-w / 2} y={-w * 0.2} width={w} height={w * 0.2} rx={w * 0.02} fill={CREAM} stroke={INK} strokeWidth={4} />
    {[0.25, 0.5, 0.75].map((q) => (
      <path key={q} d={`M${-w / 2 + 6} ${-w * 0.2 * q}H${w / 2 - 6}`} stroke="#d8c8a8" strokeWidth={2} />
    ))}
    <rect x={-w / 2 - 4} y={-w * 0.26} width={w + 8} height={w * 0.07} rx={w * 0.02} fill={`url(#${c})`} stroke={INK} strokeWidth={4} />
  </g>
);
/** the room, with the clock and the things on the floor; `held` = 1 while friction holds them with his golden threads */
const ROOMTHINGS = (t: number) => ({
  mat: 560 + drift(t, 26),
  slip: 560 + drift(t, 30),
  pouf: 1480 + drift(t, 18),
  book: 1210 + drift(t, 38),
});
const Room: React.FC<{t: number; v: View; clock?: number; ring?: number; things?: boolean; children?: any; front?: any}> = ({t, v, clock = 480, ring = 0, things = true, children, front}) => {
  const P = ROOMTHINGS(t);
  return (
    <g>
      <Place id="bedroom" v={v} d={1}>
        <Clock t={t} x={300} y={200} r={64} min={clock} ring={ring} />
        <g style={{mixBlendMode: 'screen'}} opacity={0.5}>
          {[0, 1, 2].map((i) => (
            <polygon key={i} points={`${560 + i * 260 + sn(t, 9, i * 0.3) * 30},90 ${700 + i * 260 + sn(t, 9, i * 0.3) * 30},90 ${980 + i * 300},1080 ${720 + i * 300},1080`} fill="#fff2c0" opacity={0.16 + 0.05 * sn(t, 4, i * 0.3)} />
          ))}
        </g>
        {things && (
          <g>
            <Mat x={P.mat} y={1032} a={drift(t, 0.6)} />
            <Slippers x={P.slip} y={1022} a={drift(t, 0.9)} />
            <Pouf x={P.pouf} y={1046} a={sn(t, 2, 0.2) * drift(t, 0.04)} />
            <Book x={P.book} y={1050} a={drift(t, 1.4)} c="fCobalt" />
          </g>
        )}
        {children}
      </Place>
      <Motes t={t} n={34} c="#fff2c8" o={0.55} r={3.6} vx={10} vy={-8} />
      {front}
    </g>
  );
};
/** golden threads from friction's hands to everything in the room */
const Threads: React.FC<{t: number; from: [number, number]; to: [number, number][]; on: number; snap?: number}> = ({t, from, to, on, snap = -1}) =>
  on <= 0 ? null : (
    <g strokeLinecap="round" fill="none">
      {to.map(([x, y], i) => {
        const s = snap < 0 ? 0 : pr(t, snap + i * 0.06, snap + i * 0.06 + 0.35, eo),
          sag = 30 + s * 160,
          mx = (from[0] + x) / 2,
          my = Math.max(from[1], y) + sag * (1 - Math.abs(sn(t, 3, i * 0.2)) * 0.1);
        const d = s < 1 ? `M${from[0]} ${from[1]}Q${mx} ${my} ${mix(x, mx, s * 0.6)} ${mix(y, my, s * 0.6)}` : '';
        return (
          <g key={i} opacity={on * (1 - s)}>
            <path d={d} stroke="#c97a10" strokeWidth={6} />
            <path d={d} stroke="#ffe27a" strokeWidth={3} />
            {s === 0 && <Spark x={x} y={y} r={10 + 4 * sn(t, 0.7, i * 0.3)} c="#fff6c0" />}
          </g>
        );
      })}
    </g>
  );
/** a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffd23a'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />
    </g>
  );

/* 0  This morning, at eight o'clock exactly, friction quit ... friction simply let go. */
const FX = 1000,
  FY = 1036;
const S0: React.FC<T> = ({t}) => {
  const eight = wd(0, 'exactly'),
    quit = wd(0, 'quit'),
    letter = wd(0, 'letter'),
    warn = wd(0, 'warning'),
    after = wd(0, 'After'),
    fr2 = wd(0, 'friction', 2);
  const v = fly(t, [
    [0, 300, 210, 3.4],
    [eight + 0.15, 300, 205, 3.6],
    [quit - 0.2, 900, 900, 2.4],
    [warn, 960, 930, 2.9],
    [after + 0.3, 1000, 820, 1.9],
    [fr2, 1000, 860, 2.2],
    [LET + 0.2, 980, 860, 2.0],
    [LE(0) + 1.2, 960, 640, 1.08],
  ]);
  const min = mix(477.5, 480, pr(t, 0.3, eight, (x) => x));
  const P = ROOMTHINGS(t);
  const hold: [number, number][] = [
    [832, 990],
    [P.mat + 120, 1028],
    [P.slip - 20, 1012],
    [1200, 862],
    [1305, 893],
    [P.book + 40, 1040],
    [P.pouf - 40, 1000],
    [1672, 975],
  ];
  const badgeOff = pr(t, quit, quit + 0.6, eio),
    laid = t > letter + 0.2;
  const mood: FMood = t < quit ? 'tired' : t < letter ? 'sigh' : t < after ? 'calm' : t < fr2 ? 'sad' : t < LET ? 'sigh' : 'sly';
  const arms: FArms = t < quit ? 'grip' : t < letter + 0.2 ? 'point' : t < warn + 0.6 ? 'shrug' : t < fr2 ? 'rest' : t < LET ? 'hold' : 'cross';
  const look = t > warn && t < warn + 0.8 ? sn(t, 0.4) : 0.2;
  const bubbles = [
    {a: wd(0, 'years'), x: 470, y: 330, s: 'So slow!', tl: 1},
    {a: wd(0, 'hearing'), x: 1450, y: 270, s: 'Stuck again!', tl: -1},
    {a: wd(0, 'slows'), x: 560, y: 140, s: 'Ugh, friction!', tl: 1},
    {a: wd(0, 'down'), x: 1360, y: 470, s: 'Why so rough?', tl: -1},
  ];
  return (
    <g>
      <Paint />
      <Room t={t} v={v} clock={min} ring={pr(t, eight, eight + 0.1) * (1 - pr(t, eight + 0.1, eight + 1.2))}>
        <Threads t={t} from={[FX, FY - 70]} to={hold} on={1} snap={LET} />
        {/* the badge, laid on the floor beside him */}
        {laid && (
          <g transform={`translate(${FX - 110} ${FY - 6}) scale(1 .45)`}>
            <Badge r={24 * popIn(t, letter + 0.2)} />
          </g>
        )}
        <Fric
          t={t}
          x={FX}
          y={FY}
          r={60}
          mood={mood}
          arms={arms}
          hooks={t < LET ? 1 : 1 - pr(t, LET, LET + 0.5)}
          look={look}
          badge={1 - badgeOff}
          a={t > after && t < fr2 ? -6 + sn(t, 1.4) * 2 : 0}
          hop={t > LET && t < LET + 0.4 ? Math.sin(((t - LET) / 0.4) * Math.PI) * 30 : 0}
        />
        {/* the badge in his hands */}
        {badgeOff > 0 && !laid && (
          <g transform={`translate(${mix(FX - 26, FX + 120, badgeOff)} ${mix(FY - 34, FY - 104, badgeOff)}) scale(${0.55})`}>
            <Badge r={30} shine={t > quit + 0.4 && t < quit + 1 ? Math.sin(((t - quit - 0.4) / 0.6) * Math.PI) : 0} />
          </g>
        )}
        {/* the snap: a ring of light when he lets go */}
        {t > LET && t < LET + 0.7 && <circle cx={FX} cy={FY - 50} r={40 + (t - LET) * 900} fill="none" stroke="#ffe27a" strokeWidth={14 * (1 - (t - LET) / 0.7)} />}
      </Room>
      {bubbles.map((b, i) => (
        <Bubble key={i} x={b.x + sn(t, 3, i * 0.3) * 6} y={b.y + sn(t, 2.5, i * 0.2) * 5} tail={b.tl} s={0.9 * popIn(t, b.a) * (1 - pr(t, fr2 - 0.2, fr2 + 0.15, ei))}>
          {b.s}
        </Bubble>
      ))}
      <Pop t={t} a={eight} b={quit - 0.3} x={470} y={830} s={110} c={SUN}>
        8:00
      </Pop>
    </g>
  );
};

/* 1  You found out first. You put your feet on the floor, and the floor was not interested. So what exactly had you lost? */
const S1: React.FC<T> = ({t}) => {
  const step = wd(1, 'floor'),
    nope = wd(1, 'not'),
    so = wd(1, 'So'),
    lost = wd(1, 'lost');
  const v = fly(t, [
    [L(1) - 0.4, 900, 640, 1.08],
    [wd(1, 'You', 2) - 0.2, 760, 760, 1.35],
    [step, 700, 880, 2.1],
    [nope + 0.3, 760, 860, 1.9],
    [so - 0.3, 900, 700, 1.2],
    [LE(1) + 0.6, 980, 680, 1.12],
  ]);
  // where the man is: walking in, then the step, then sliding off on nothing
  const walkX = mix(-120, 470, pr(t, L(1) - 0.3, step, (x) => x));
  const slideV = 150; // px a second once he is loose
  const mx = t < step ? walkX : walkX + slideV * (t - step) * pr(t, nope - 0.2, nope + 0.3);
  const matX = ROOMTHINGS(t).mat + (t > nope ? 1500 * pr(t, nope, nope + 0.9, eo) : 0);
  const pose: Pose = t < nope - 0.1 ? 'walk' : t < so - 0.2 ? 'slip' : 'run';
  const gh = 640,
    bob = pose === 'walk' ? Math.abs(Math.sin(t * 5.5)) * 12 : pose === 'run' ? Math.abs(Math.sin(t * 14)) * 10 : 0;
  const fall = pose === 'slip' ? -10 - 8 * pr(t, nope - 0.1, nope + 0.4, back) + sn(t, 0.5) * 3 : pose === 'run' ? 4 : 0;
  // the question mark the skid draws on the floor
  const q = pr(t, so - 0.2, lost + 0.3, lin);
  const QM = 'M-120 -60C-120 -170 120 -170 120 -60C120 20 0 10 0 90';
  return (
    <g>
      <Paint />
      <Room t={t} v={v} things={false}>
        <Mat x={matX} y={1032} a={drift(t, 0.6)} />
        <Slippers x={ROOMTHINGS(t).slip + (t > nope ? 600 * pr(t, nope, nope + 1.2, eo) : 0)} y={1022} a={drift(t, 0.9) + (t > nope ? 50 * pr(t, nope, nope + 1) : 0)} />
        <Pouf x={ROOMTHINGS(t).pouf} y={1046} />
        <Book x={ROOMTHINGS(t).book} y={1050} a={drift(t, 1.4)} c="fCobalt" />
        {/* the skid, drawn as a shining question mark lying on the floor */}
        {q > 0 && (
          <g transform="translate(1020 1010) scale(2.4 .5)" fill="none" strokeLinecap="round">
            <path d={QM} stroke="#fff" strokeWidth={40} opacity={0.7} pathLength={1} strokeDasharray={`${q} 1`} />
            <path d={QM} stroke="#7fd0ff" strokeWidth={16} pathLength={1} strokeDasharray={`${q} 1`} />
            {q > 0.95 && <ellipse cx={0} cy={170} rx={18} ry={18} fill="#bfe8ff" opacity={pr(t, lost, lost + 0.3)} />}
          </g>
        )}
        <Shadow x={mx} y={1036} w={260} />
        <Kid
          t={t}
          id={pose}
          x={pose === 'run' ? mix(860, 1180, pr(t, so - 0.2, LE(1) + 0.6, lin)) : mx}
          y={1036 - bob}
          gh={gh}
          a={fall}
          mood={pose === 'walk' ? 'happy2' : pose === 'slip' ? 'shock' : 'worry'}
          lx={0.6}
          ly={pose === 'run' ? 0.4 : 0}
        />
        {pose === 'run' && (
          <g opacity={0.6}>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${mix(860, 1180, pr(t, so - 0.2, LE(1) + 0.6, lin)) - 140 - i * 30} ${980 - i * 40}h-${60 + i * 20}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
            ))}
          </g>
        )}
        {/* friction on the pouf-side, watching, very relaxed */}
        <g transform={`translate(${FX - 110} ${FY - 6}) scale(1 .45)`}>
          <Badge r={24} />
        </g>
        <Fric t={t} x={ROOMTHINGS(t).pouf} y={952} r={40} mood={t > nope ? 'sly' : 'calm'} arms="cross" hooks={0} badge={0} look={t > so ? -0.4 : -0.9} />
        <Poof t={t} a={nope} x={mx + 120} y={1030} r={80} n={14} c="#fff4dc" />
      </Room>
      <Pop t={t} a={lost} x={1000} y={300} s={180} c={SUN}>
        ?
      </Pop>
    </g>
  );
};

/* 2  Friction is a contact force ... And it always pushes against the motion. */
const CRW = 560;
const S2: React.FC<T> = ({t}) => {
  const contact = wd(2, 'contact'),
    turns = wd(2, 'turns'),
    slides = wd(2, 'slides'),
    tries = wd(2, 'tries'),
    always = wd(2, 'always'),
    against = wd(2, 'against');
  const swap = always - 0.35; // the camera whips round to the other side
  const right = t < swap;
  // the crate slides while pushed, stops while it only "tries", then slides back the other way
  const cx = right
    ? 1150 + 150 * pr(t, slides - 0.2, wd(2, 'another') + 0.3, eio) + (t > tries - 0.3 ? sn(t, 0.09) * 1.5 : 0)
    : 1300 - 260 * pr(t, swap + 0.4, LE(2) + 0.4, eio);
  const v = fly(t, [
    [L(2) - 0.4, 1420, 930, 2.3],
    [contact + 0.4, 1380, 950, 2.4],
    [turns - 0.1, 980, 740, 1.35],
    [tries, 1040, 760, 1.42],
    [swap, 1060, 740, 1.32],
    [swap + 0.35, 1180, 740, 1.32],
    [LE(2) + 0.6, 1120, 740, 1.38],
  ]);
  const gh = 620,
    k = gh / 1618;
  // the man: hands on the crate's side
  const mx = right ? cx - CRW / 2 - (848 - 454.5) * k : cx + CRW / 2 + (848 - 454.5) * k;
  const manOn = t > turns - 0.3;
  const moving = right ? t > slides - 0.2 && t < wd(2, 'another') + 0.3 : t > swap + 0.4;
  const strain = t > tries - 0.3 && right;
  const fl = 1036; // floor line
  const fr = right ? cx - CRW * 0.35 : cx + CRW * 0.35; // friction sits at the trailing edge
  const pf = pr(t, slides + 0.2, slides + 0.6, back);
  const fLen = strain ? 300 : 230;
  return (
    <g>
      <Paint />
      <Room t={t} v={knock(v, t, swap + 0.3, 6)} things={false}>
        <Pouf x={ROOMTHINGS(t).pouf + 200} y={1046} />
        <Shadow x={cx} y={fl} w={CRW * 1.1} o={0.32} />
        {/* the line where the two surfaces touch */}
        {t > contact - 0.1 && (
          <g>
            <rect x={cx - CRW / 2} y={fl - 6} width={CRW} height={12} rx={6} fill="#ffe27a" opacity={0.85 * pr(t, contact - 0.1, contact + 0.3)} />
            <Glow x={cx} y={fl} r={260} c="#ffe27a" o={0.6 * pr(t, contact - 0.1, contact + 0.3) * (1 - pr(t, turns, turns + 1))} />
          </g>
        )}
        <Crate x={cx} y={fl} w={CRW} mood={t < turns - 0.2 ? undefined : strain ? 'grit' : moving ? 'shock' : 'calm'} />
        {manOn && (
          <g>
            <Shadow x={mx + (right ? -60 : 60)} y={fl} w={240} />
            <Kid t={t} id="cling" x={mx + (right ? 1 : -1) * (strain ? sn(t, 0.12) * 3 : 0)} y={fl} gh={gh} flip={!right} mood={strain ? 'worry' : 'calm'} lx={right ? 0.6 : 0.6} o={pr(t, turns - 0.3, turns)} />
          </g>
        )}
        {/* friction himself at the trailing edge, hooks in the floor, pulling against the slide */}
        <Fric
          t={t}
          x={t < turns ? mix(1500, cx + CRW / 2 + 70, pr(t, L(2) - 0.3, contact, eo)) : fr + (right ? -70 : 70)}
          y={fl}
          r={t < turns ? 60 : 44}
          flip={!right}
          mood={t < contact ? 'calm' : strain ? 'grit' : t > turns ? 'grit' : 'calm'}
          arms={t < turns ? (t > contact ? 'point' : 'rest') : 'pushL'}
          hooks={t < turns ? 0.6 : 1}
          look={t < turns ? -0.8 : 0.6}
          badge={0}
          a={t > turns ? (right ? -10 : 10) : 0}
          sweat={strain}
        />
        {/* the arrows: motion one way, friction the other */}
        {manOn && (
          <g>
            <Force x={cx + (right ? -170 : 170)} y={fl - CRW * 0.82 - 90} l={right ? 340 : -340} c={MINT} label={strain ? 'PUSH' : 'MOTION'} p={pr(t, slides - 0.2, slides + 0.3, back)} />
            <Force x={cx + (right ? 120 : -120)} y={fl - 44} l={right ? -fLen : fLen} c={TOMATO} label="FRICTION" ly={-56} p={pf} />
          </g>
        )}
        {moving &&
          [0, 1, 2].map((i) => (
            <path key={i} d={`M${cx + (right ? -1 : 1) * (CRW / 2 + 30 + i * 40)} ${fl - 80 - i * 90}h${(right ? -1 : 1) * (70 + i * 20)}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
          ))}
      </Room>
      {t > swap && t < swap + 0.5 && <Streaks t={t} n={24} v={-5000} o={0.6 * Math.sin(((t - swap) / 0.5) * Math.PI)} />}
      <Pop t={t} a={contact} b={turns - 0.1} x={1060} y={210} s={100} c={SUN}>
        CONTACT FORCE
      </Pop>
      <Pop t={t} a={against} b={LE(2) + 1} x={960} y={1000} s={90} c={SUN}>
        against the motion
      </Pop>
    </g>
  );
};

/* 3  Zoom in on the smoothest table you own ... That grip is friction. */
const S3: React.FC<T> = ({t}) => {
  const zoom = wd(3, 'Zoom'),
    into = wd(3, 'It') - 0.25,
    peaks = wd(3, 'peaks'),
    valleys = wd(3, 'valleys'),
    book = wd(3, 'book'),
    lock = wd(3, 'lock'),
    grip = wd(3, 'grip'),
    fr = wd(3, 'friction');
  // the marble top of the little side table, and the camera diving into it
  const TX = 1235,
    TY = 733;
  const v = fly(t, [
    [L(3) - 0.4, 1060, 700, 1.15],
    [zoom + 0.3, 1150, 720, 1.6],
    [wd(3, 'table'), TX, TY, 4.5],
    [into, TX, TY + 6, 16],
  ]);
  const p = pr(t, into - 0.35, into + 0.5, ei);
  const [ix, iy] = proj(v, TX, TY + 4);
  const mag = t < wd(3, 'smoothest') ? 0 : t < wd(3, 'table') ? 10 : t < wd(3, 'you') ? 100 : 1000;
  // inside: the camera travels along the range
  const w = fly(t, [
    [into, 700, 700, 1.25],
    [peaks, 820, 760, 1.35],
    [valleys + 0.4, 1000, 760, 1.35],
    [book - 0.2, 1000, 620, 1.05],
    [lock + 0.3, 960, 640, 1.12],
    [grip, 960, 600, 1.0],
    [LE(3) + 0.6, 960, 590, 0.98],
  ]);
  const GY = 860, // the lower range
    GAP = 46;
  const down = pr(t, book - 0.1, lock, (x) => (x < 0.8 ? eio(x / 0.8) * 0.97 : 0.97 + 0.03 * eo((x - 0.8) / 0.2)));
  const uy = mix(GY - GAP - 1100, GY - GAP, down);
  const tug = t > lock ? Math.max(0, sn(t - lock, 0.5)) * 10 * (1 - pr(t, lock + 0.5, grip)) : 0;
  const peaksIn = PEAKS.filter((q) => q.peak && q.x > 120 && q.x < 1800);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Room t={t} v={v} things={false}>
          <ellipse cx={TX} cy={TY - 2} rx={70} ry={15} fill="url(#fMarble)" stroke="#8a7a9a" strokeWidth={2} />
          <path d={`M${TX - 50} ${TY - 8}q30 -6 60 2`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.9} />
          <path d={`M${TX - 30} ${TY + 2}q20 4 40 -4`} stroke="#c8c0d8" strokeWidth={1.2} fill="none" />
          <Spark x={TX + 30} y={TY - 8} r={8 + 4 * sn(t, 0.5)} />
        </Room>
      )}
      {mag > 0 && p < 1 && (
        <g transform={`translate(${ix} ${iy})`}>
          <circle r={150 + 30 * sn(t, 0.4)} fill="none" stroke="#fff" strokeWidth={8} opacity={0.6} />
          <Pop t={t} a={zoom} x={0} y={-230} s={90} c={SUN}>
            {`× ${mag}`}
          </Pop>
        </g>
      )}
      <Iris id="i3" x={ix} y={iy} p={p} c="#ffe3a0">
        <Place id="ridges" v={w} d={0.45} />
        <Motes t={t} n={40} c="#fff6d8" o={0.7} r={4} vx={16} vy={-6} />
        <Layer v={w}>
          <Range y={uy} up dx={tug} />
          <Range y={GY} />
          {/* friction in every gap */}
          {peaksIn.map((q, i) => {
            const on = popIn(t, lock + 0.1 + i * 0.05);
            return on > 0 ? <Fric key={i} t={t} x={q.x} y={GY - q.h + 2} r={17 * on} mood={i % 3 ? 'grit' : 'tired'} arms="up" hooks={0.6} badge={0} seed={i} /> : null;
          })}
        </Layer>
        <Point t={t} a={peaks} b={book - 0.3} x={proj(w, peaksIn[4].x, GY - peaksIn[4].h)[0]} y={proj(w, peaksIn[4].x, GY - peaksIn[4].h)[1] - 10} dy={-170} s={46}>
          peak
        </Point>
        <Point t={t} a={valleys} b={book - 0.3} x={proj(w, PEAKS[11].x, GY - PEAKS[11].h)[0]} y={proj(w, PEAKS[11].x, GY - PEAKS[11].h)[1]} dx={120} dy={-260} s={46}>
          valley
        </Point>
        <Pop t={t} a={wd(3, 'range')} b={peaks - 0.2} x={960} y={190} s={90} c={CREAM} edge="#7a4410">
          a mountain range
        </Pop>
        {/* what is happening, out here at normal size */}
        {t > book - 0.3 && t < grip && (
          <g transform={`translate(1560 250) scale(${popIn(t, book - 0.3) * (1 - pr(t, grip - 0.3, grip, ei))})`}>
            <circle r={170} fill="#fff8ec" stroke={INK} strokeWidth={8} />
            <clipPath id="bookin">
              <circle r={162} />
            </clipPath>
            <g clipPath="url(#bookin)">
              <rect x={-200} y={40} width={400} height={200} fill="url(#fMarble)" />
              <path d="M-200 40H200" stroke="#a8a0c0" strokeWidth={4} />
              <g transform={`translate(0 ${mix(-160, 40, pr(t, book - 0.1, lock, eio))})`}>
                <rect x={-110} y={-64} width={220} height={64} rx={8} fill="url(#fCobalt)" stroke={NAVY} strokeWidth={5} />
                <rect x={-100} y={-16} width={200} height={10} fill="#fff8ec" />
                <rect x={-80} y={-50} width={90} height={10} rx={5} fill={SUN} />
              </g>
              <circle cx={0} cy={40} r={30} fill="none" stroke={TOMATO} strokeWidth={6} />
            </g>
          </g>
        )}
        <Pop t={t} a={grip} x={960} y={1000} s={120} c={SUN} edge="#7a4410">
          GRIP
        </Pop>
        {t > fr - 0.2 && <Fric t={t} x={1580} y={1040} r={110 * popIn(t, fr - 0.2, 0.5)} mood="sly" arms="thumb" hooks={0.4} badge={0} look={-0.6} />}
      </Iris>
    </g>
  );
};

/* ------------------------------------------------------------------ the runaway ball */
/** a ball on marble: it is drawn twice, once as its own reflection */
const Shiny: React.FC<{t: number; x: number; y: number; r: number; roll: number; tired?: number; look?: number; o?: number}> = (p) => (
  <g>
    <g transform={`translate(0 ${2 * p.y}) scale(1 -1)`} opacity={0.22 * (p.o ?? 1)}>
      <Ball {...p} />
    </g>
    <Ball {...p} />
  </g>
);
const Grass: React.FC<{t: number; y: number; x0?: number; x1?: number; h?: number; bend?: (x: number) => number; seed?: number}> = ({t, y, x0 = -100, x1 = 2020, h = 70, bend, seed = 0}) => (
  <g strokeLinecap="round" fill="none">
    {[...Array(Math.ceil((x1 - x0) / 14))].map((_, i) => {
      const x = x0 + i * 14 + rnd(i + seed) * 10,
        hh = h * (0.6 + 0.6 * rnd(i * 3 + seed)),
        b = (bend ? bend(x) : 0) + sn(t, 2.4, rnd(i) + x / 900) * 8;
      return <path key={i} d={`M${x} ${y + 10}q${b * 0.3} ${-hh * 0.5} ${b} ${-hh}`} stroke={['#4f9a3a', '#6dbb46', '#8fd056', '#3f8a32'][i % 4]} strokeWidth={7} />;
    })}
  </g>
);

/* 4  Rougher surface, better grip ... Today, it has not stopped at all. */
const S4: React.FC<T> = ({t}) => {
  const rough = wd(4, 'Rougher'),
    kick1 = wd(4, 'thick'),
    stop1 = wd(4, 'stops'),
    mall = wd(4, 'and') - 0.2,
    kick2 = wd(4, 'polished'),
    today = wd(4, 'Today') - 0.2;
  const inPark = t < mall;
  const v = inPark
    ? fly(t, [
        [L(4) - 0.4, 1060, 900, 2.4],
        [rough + 1, 1000, 900, 2.2],
        [kick1 - 0.4, 900, 800, 1.45],
        [stop1 + 0.4, 1000, 800, 1.5],
      ])
    : t < today
      ? fly(t, [
          [mall, 760, 820, 1.45],
          [kick2 + 0.3, 800, 820, 1.42],
          [today, 1320, 800, 1.4],
        ])
      : fly(t, [
          [today, 960, 700, 1.05],
          [LE(4) + 0.6, 960, 760, 1.12],
        ]);
  const gh = 560,
    k = gh / 1618,
    toe = (624 - 355) * k;
  // the ball on grass: it soon stops
  const b1 = pr(t, kick1, stop1, (x) => 1 - (1 - x) * (1 - x)),
    x1 = 820 + 470 * b1;
  // the ball on marble: it rolls and rolls (the same speed all the way)
  const V = 560,
    x2 = 760 + (t > kick2 ? V * (t - kick2) : 0);
  // and today: it rolls away down the mall and does not stop
  const q = pr(t, today, LE(4) + 1, lin),
    x3 = mix(-80, 960, q * 1.1),
    y3 = mix(1050, 900, q),
    r3 = mix(56, 14, q);
  const kicked = (a: number) => (t > a - 0.25 && t < a + 0.25 ? -6 * Math.sin(((t - a + 0.25) / 0.5) * Math.PI) : 0);
  return (
    <g>
      <Paint />
      {inPark ? (
        <g>
          <Place id="park" v={v} d={1}>
            <Clouds t={t} y={110} n={4} c="#ffffff" o={0.5} v={20} />
            <Shadow x={820 - toe - 20} y={1050} w={240} />
            <Kid t={t} id={t < kick1 + 0.6 ? 'walk' : 'stand'} x={820 - toe - 20 + (t > kick1 - 0.25 ? 30 * pr(t, kick1 - 0.25, kick1 + 0.2) : 0)} y={1050} gh={gh} a={kicked(kick1)} mood={t > stop1 ? 'happy' : 'happy2'} lx={0.8} ly={0.3} />
            <Ball t={t} x={x1} y={1050} r={46} roll={470 * b1} look={1} tired={t > stop1 ? 0.3 : 0} />
            <Grass t={t} y={1052} h={62} bend={(x) => (Math.abs(x - x1) < 60 && t > kick1 && t < stop1 ? 26 : 0)} />
            {/* little friction workers in the grass, holding on */}
            {[0, 1, 2].map((i) => (
              <Fric key={i} t={t} x={1420 + i * 150} y={1058} r={20} mood={i === 1 ? 'grit' : 'happy'} arms="grip" hooks={1} badge={1} seed={i + 3} o={pr(t, rough - 0.2, rough + 0.2) * (1 - pr(t, mall - 0.4, mall))} />
            ))}
          </Place>
          <Pop t={t} a={rough} b={kick1 - 0.2} x={1340} y={240} s={96} c={SUN}>
            rough = grip
          </Pop>
        </g>
      ) : t < today ? (
        <g>
          <Place id="mall" v={v} d={1}>
            <Shimmer t={t} y0={980} y1={1080} n={40} c="#ffffff" o={0.5} />
            <Shadow x={760 - toe - 46} y={1050} w={240} o={0.2} />
            <g transform={`translate(0 2100) scale(1 -1)`} opacity={0.18}>
              <Kid t={t} id={t < kick2 + 0.6 ? 'walk' : 'stand'} x={760 - toe - 46 + (t > kick2 - 0.25 ? 30 * pr(t, kick2 - 0.25, kick2 + 0.2) : 0)} y={1050} gh={gh} />
            </g>
            <Kid t={t} id={t < kick2 + 0.6 ? 'walk' : 'stand'} x={760 - toe - 46 + (t > kick2 - 0.25 ? 30 * pr(t, kick2 - 0.25, kick2 + 0.2) : 0)} y={1050} gh={gh} a={kicked(kick2)} mood={t > kick2 + 1 ? 'shock' : 'happy2'} lx={0.8} ly={0.3} />
            <Shiny t={t} x={x2} y={1050} r={46} roll={x2 - 760} look={1} />
            {t > kick2 &&
              [0, 1, 2].map((i) => <path key={i} d={`M${x2 - 70 - i * 40} ${1004 - i * 18}h${-60 - i * 30}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8} />)}
          </Place>
          <Pop t={t} a={wd(4, 'rolls')} b={today} x={1280} y={200} s={96} c={SUN}>
            smooth = slide
          </Pop>
        </g>
      ) : (
        <g>
          <Place id="mall" v={v} d={1}>
            <Shimmer t={t} y0={980} y1={1080} n={40} c="#ffffff" o={0.5} />
            <Shiny t={t} x={x3} y={y3} r={r3} roll={(t - today) * V} look={1} />
            <Shadow x={1480} y={1070} w={300} o={0.2} />
            <Kid t={t} id="stand" x={1480} y={1070} gh={700} mood="shock" lx={-0.8} ly={0.4} />
            <Fric t={t} x={1700} y={1072} r={44} mood="sly" arms="cross" hooks={0} badge={0} look={-0.9} />
          </Place>
          <Motes t={t} n={24} c="#ffffff" o={0.5} r={3} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ the boulevard */
const Street: React.FC<{t: number; v: View; children?: any; blur?: boolean}> = ({t, v, children, blur}) => (
  <g>
    <Place id={blur ? 'street_blur' : 'street'} v={v} d={1}>
      <Clouds t={t} y={60} n={3} c="#ffffff" o={0.45} v={18} />
      {children}
    </Place>
    <Motes t={t} n={26} c="#fff6d0" o={0.5} r={3.4} />
    {/* leaves drifting off the trees */}
    {[...Array(9)].map((_, i) => {
      const W = 2300,
        X = ((((rnd(i) * W + t * 60) % W) + W) % W) - 180,
        y = 120 + rnd(i * 5) * 700 + sn(t, 2.2, rnd(i)) * 40;
      return <ellipse key={i} rx={12} ry={6} fill={i % 3 ? '#8fd056' : SUN} stroke="#3f7a2a" strokeWidth={1.5} transform={`translate(${X} ${y}) rotate(${t * 120 * (rnd(i * 4) - 0.3) + i * 40})`} />;
    })}
  </g>
);
/** the ball, far off down the road, still rolling */
const FarBall: React.FC<{t: number; a: number; b: number; y?: number; r?: number; x0?: number; x1?: number}> = ({t, a, b, y = 880, r = 20, x0 = -60, x1 = 1980}) =>
  t < a || t > b ? null : <Ball t={t} x={mix(x0, x1, (t - a) / (b - a))} y={y} r={r} roll={(t - a) * 500} look={1} />;

/* 5  Outside is worse. Wheels spin, and cars go nowhere ... gliding, very politely, into everybody else. */
const S5: React.FC<T> = ({t}) => {
  const wheels = wd(5, 'Wheels'),
    ones = wd(5, 'ones') - 0.3,
    bump = wd(5, 'stop'),
    and = wd(5, 'And') - 0.1,
    polite = wd(5, 'politely'),
    els = wd(5, 'else');
  const v = knock(
    fly(t, [
      [L(5) - 0.4, 960, 700, 1.08],
      [wheels - 0.2, 1000, 900, 1.6],
      [ones, 900, 880, 1.5],
      [bump + 0.2, 720, 880, 1.45],
      [and + 0.4, 900, 800, 1.12],
      [polite, 960, 820, 1.2],
      [LE(5) + 0.6, 1080, 820, 1.22],
    ]),
    t,
    bump,
    10,
  );
  const Y = 1040;
  // the tomato car spins its wheels on the spot, until the mint car bumps it on
  const tx = t < bump ? 1000 : 1000 + 430 * (t - bump),
    mx0 = 1000 - 470, // where the mint car's centre is at the bump
    mxCar = t < bump ? mx0 - 620 * (bump - t) : mx0 + 170 * (t - bump);
  const manBump = polite - 0.1,
    mRear = (tt: number) => mx0 + 170 * (tt - bump) - 230;
  const contact = mRear(manBump) - 100;
  const manX = t < manBump ? contact - 470 * (manBump - t) : contact + 170 * (t - manBump);
  const manOn = t > and - 0.3;
  const fx = t < els ? manX - 250 - 520 * (els - t) : manX - 250 + 170 * (t - els);
  return (
    <g>
      <Paint />
      <Street t={t} v={v}>
        <FarBall t={t} a={L(5) - 0.3} b={ones + 1} y={820} r={18} x0={300} x1={1700} />
        <Car t={t} x={tx} y={Y} w={460} c="fTomato" spin={t * 1400} mood={t < bump ? 'worry' : 'shock'} shake={t < bump ? 1 : 0} />
        {t < bump + 0.5 &&
          [-150, 150].map((wx) => (
            <circle key={wx} cx={tx + wx * (460 / 520)} cy={Y - 55} r={70} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="60 50" strokeDashoffset={-t * 1500} strokeLinecap="round" opacity={0.75} />
          ))}
        {/* exhaust puffs: the engine works, the tyres have nothing to push on */}
        {t < bump &&
          [0, 1, 2, 3].map((i) => {
            const q = (t * 1.6 + i * 0.25) % 1;
            return <circle key={i} cx={tx - 250 - q * 160} cy={Y - 50 - q * 60} r={14 + q * 30} fill="#eef2f8" opacity={0.7 * (1 - q)} />;
          })}
        {t < bump - 0.3 && <Fric t={t} x={tx + 10} y={Y - 196 + (t < bump ? Math.abs(sn(t, 0.07)) * 3 : 0)} r={38} mood="sly" arms="cross" hooks={0} badge={0} look={-0.6} a={-4} />}
        {t > bump - 0.3 && t < bump + 0.9 && <Fric t={t} x={tx + 10 - (t - bump + 0.3) * 300} y={Y - 196 - Math.sin(cl((t - bump + 0.3) / 1.2) * Math.PI) * 120 + cl((t - bump + 0.3) / 1.2) * 196} r={38} mood="shock" arms="up" hooks={0} badge={0} a={(t - bump) * 200} />}
        {t > ones - 0.2 && <Car t={t} x={mxCar} y={Y} w={460} c="fMint" spin={0} brake={1} mood={t < bump ? 'shock' : 'worry'} bow={t > bump && t < bump + 0.8 ? Math.sin(((t - bump) / 0.8) * Math.PI) : 0} />}
        {t > bump && t < bump + 0.6 && <Txt x={mx0 + 230} y={Y - 270 - (t - bump) * 80} s={84} c={TOMATO} o={1 - (t - bump) / 0.6}>boop</Txt>}
        {manOn && (
          <g>
            <Shadow x={manX} y={Y} w={230} />
            <Kid t={t} id={t < manBump ? 'glide' : 'sorry'} x={manX} y={Y} gh={600} a={t < manBump ? -3 + sn(t, 0.6) * 2 : 0} mood={t < manBump ? 'worry' : 'happy'} lx={0.5} />
          </g>
        )}
        {t > els - 1.2 && <Fric t={t} x={fx} y={Y} r={52} mood={t > els ? 'calm' : 'shock'} arms={t > els ? 'tip' : 'shrug'} hooks={0} badge={0} a={t > els ? 8 : -6} look={0.8} />}
      </Street>
      <Pop t={t} a={wd(5, 'nowhere')} b={ones} x={960} y={180} s={100} c={SUN}>
        nowhere
      </Pop>
    </g>
  );
};

/* 6  Shoelaces slide undone. Even your jumper is in trouble ... held by friction. Do not move. */
const S6: React.FC<T> = ({t}) => {
  const slide = wd(6, 'slide'),
    even = wd(6, 'Even') - 0.25,
    trouble = wd(6, 'trouble'),
    dive = wd(6, 'It') - 0.2,
    short = wd(6, 'short'),
    twisted = wd(6, 'twisted'),
    held = wd(6, 'held'),
    fr = wd(6, 'friction'),
    still = wd(6, 'Do') - 0.25;
  const shoe = t < even;
  const inWool = t > dive && t < still;
  const v = shoe
    ? fly(t, [
        [L(6) - 0.4, 900, 620, 1.12],
        [slide + 0.4, 860, 600, 1.2],
      ])
    : fly(t, [
        [even, 1100, 700, 1.15],
        [trouble, 1300, 640, 1.5],
        [dive, 1420, 620, 2.6],
        [still, 1240, 700, 1.55],
        [LE(6) + 1.2, 1240, 690, 1.65],
      ]);
  // the jumper unravels as the passing ball drags its thread
  const ballX = mix(1300, 2400, pr(t, trouble - 0.7, trouble + 1.4, lin)),
    unr = t < still ? 0.35 * pr(t, trouble - 0.4, dive, eio) : 0.35 + 0.15 * pr(t, still, LE(6) + 1);
  const w = fly(t, [
    [dive, 960, 560, 1.4],
    [twisted, 1000, 560, 1.2],
    [fr, 960, 560, 1.1],
    [still, 940, 560, 1.15],
  ]);
  const [ix, iy] = proj(v, 1500, 640);
  const p = shoe ? 0 : pr(t, dive - 0.3, dive + 0.3, ei) * (1 - pr(t, still - 0.25, still + 0.1, eo));
  const gh = 600,
    MX = 1080;
  const [hx, hy] = at('stand', MX, 1040, gh, 330, 120);
  return (
    <g>
      <Paint />
      {shoe ? (
        <g>
          <Street t={t} v={v} blur>
            <Shadow x={860} y={1000} w={760} o={0.25} />
            <Sneaker t={t} x={860} y={960} w={760} undo={pr(t, slide - 0.15, wd(6, 'undone') + 0.3, eio)} />
            <Fric t={t} x={1460} y={1010} r={90} mood={t > slide + 0.4 ? 'sly' : 'tired'} arms={t > slide + 0.4 ? 'shrug' : 'rest'} hooks={0} badge={0} look={-0.8} />
          </Street>
        </g>
      ) : (
        p < 1 && (
          <Street t={t} v={v}>
            {/* a clothes rail outside the shop */}
            <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
              <path d="M1290 1040V520H1710V1040" fill="none" stroke="#8a5a2a" strokeWidth={18} />
              <path d="M1290 1040V520H1710V1040" fill="none" stroke="url(#fGold)" strokeWidth={10} />
              <path d="M1250 1040h80M1670 1040h80" strokeWidth={10} />
            </g>
            <Jumper t={t} x={1500} y={612} w={300} unravel={unr} tx={t < still ? ballX : 2100} ty={t < still ? 1000 : 900} />
            {t < still + 0.1 && <Ball t={t} x={ballX} y={1040} r={44} roll={ballX * 2} look={1} />}
            <Shadow x={MX} y={1040} w={220} />
            <Kid t={t} id="stand" x={MX} y={1040} gh={gh} mood={t > trouble - 0.3 ? 'shock' : 'calm'} lx={t > still ? 0 : 0.8} ly={0.3} shut={0} />
            {t > still && [0, 1].map((i) => <g key={i}>{sweatDrop(t, hx + 60, hy - 30, 8, i)}</g>)}
            <Fric t={t} x={1500} y={524} r={36} mood={t > still ? 'shock' : 'tired'} arms={t > still ? 'up' : 'cross'} hooks={0.3} badge={0} look={-0.5} />
          </Street>
        )
      )}
      <Iris id="i6" x={ix} y={iy} p={p} c="#ffb347">
        <Place id="wool" v={w} d={0.5} />
        <Motes t={t} n={40} c="#fff3d0" o={0.7} r={4} vx={10} vy={-12} />
        <Layer v={w}>
          <Yarn t={t} x0={-200} x1={2100} y={330} r={50} seed={7} apart={pr(t, fr, still + 0.6) * 0.6} tw={0.8} />
          <Yarn t={t} x0={-200} x1={2100} y={600} r={mix(80, 60, pr(t, twisted, twisted + 1))} seed={1} apart={pr(t, fr, still + 0.6) * 0.9} tw={mix(0.5, 1.2, pr(t, twisted - 0.2, twisted + 0.8))} />
          {/* the friction that used to hold each fibre: gone */}
          {[0, 1, 2, 3, 4].map((i) => (
            <Fric key={i} t={t} x={300 + i * 330} y={640} r={26} mood="sigh" arms="grip" hooks={1} badge={0} seed={i} o={0.6 * pr(t, held - 0.2, held + 0.2) * (1 - pr(t, fr, fr + 0.4))} />
          ))}
        </Layer>
        <Pop t={t} a={short} b={twisted - 0.1} x={960} y={150} s={96} c={CREAM} edge="#8a3a12">
          short fibres
        </Pop>
        <Pop t={t} a={twisted} b={held - 0.1} x={960} y={150} s={96} c={CREAM} edge="#8a3a12">
          twisted
        </Pop>
        <Pop t={t} a={held} b={still} x={960} y={930} s={96} c={SUN} edge="#8a3a12">
          held by friction
        </Pop>
      </Iris>
    </g>
  );
};
const sweatDrop = (t: number, x: number, y: number, r: number, i: number) => {
  const q = (t * 0.9 + i * 0.5) % 1;
  return <path d={`M${x} ${y + q * 60}q${r} ${r * 1.6} 0 ${r * 2}q${-r} ${-r * 0.4} 0 ${-r * 2}Z`} fill="#9fe2ff" stroke="#2f6ea8" strokeWidth={2} opacity={q > 0.8 ? (1 - q) * 5 : 1} />;
};

/* 7  To be fair, friction is not always welcome. Air and water rub against things too ... shaped to slip through. */
const S7: React.FC<T> = ({t}) => {
  const fair = wd(7, 'fair'),
    welcome = wd(7, 'welcome'),
    air = wd(7, 'Air'),
    water = wd(7, 'water'),
    so = wd(7, 'So') - 0.2,
    planes = wd(7, 'planes'),
    ships = wd(7, 'ships'),
    trains = wd(7, 'trains'),
    shaped = wd(7, 'shaped');
  const v = fly(t, [
    [L(7) - 0.4, 900, 800, 1.42],
    [welcome, 930, 790, 1.4],
    [air - 0.2, 960, 640, 1.08],
    [so, 960, 620, 1.05],
    [trains, 1100, 560, 1.12],
    [LE(7) + 0.6, 1060, 600, 1.08],
  ]);
  // the brick plane: shudders on the runway, never lifts
  const bx = 1150 + sn(t, 0.13) * 4 + 60 * pr(t, L(7), so, lin),
    hopT = ((t - L(7)) % 1.6) / 1.6,
    by = 1010 - Math.abs(sn(t, 0.7)) * 10 - (hopT < 0.35 ? Math.sin((hopT / 0.35) * Math.PI) * 26 : 0),
    brickGone = pr(t, planes - 0.25, planes + 0.1);
  // the sleek plane: rolls, lifts, climbs away
  const sp = pr(t, planes, LE(7) + 0.8, (x) => x * x),
    px = mix(760, 2700, sp),
    py = 1010 - Math.max(0, sp - 0.25) * 900,
    pa = -Math.min(14, Math.max(0, sp - 0.2) * 60);
  const shipX = mix(1000, 2200, pr(t, ships - 0.4, LE(7) + 1, lin)),
    trainX = mix(620, 2300, pr(t, trains - 0.3, LE(7) + 0.8, (x) => x));
  return (
    <g>
      <Paint />
      <Place id="airfield" v={v} d={1}>
        <Clouds t={t} y={140} n={4} c="#ffffff" o={0.55} v={24} />
        <Shimmer t={t} y0={500} y1={790} x0={300} x1={1920} n={70} c="#ffffff" o={0.45} />
        {/* the fast train on the far bridge */}
        <clipPath id="bridge7">
          <rect x={780} y={300} width={1300} height={200} />
        </clipPath>
        <g clipPath="url(#bridge7)">{t > trains - 0.3 && <Train x={trainX} y={462} w={300} cars={3} />}</g>
        {/* the brick-shaped boat churns; the sleek ship slips along */}
        {t < ships - 0.3 ? (
          <g>
            <Flow t={t} x0={1050} x1={1920} ys={[700, 725, 750, 775]} cx={1450} cy={740} h={50} w={140} smooth={false} c="#e8f8ff" o={0.85} v={300} />
            <Ship t={t} x={1450 + sn(t, 0.2) * 3} y={758} w={240} brick />
          </g>
        ) : (
          <g>
            <Flow t={t} x0={shipX - 260} x1={shipX + 220} ys={[715, 740, 765]} cx={shipX + 50} cy={740} h={34} w={150} c="#e8f8ff" o={0.8} v={400} />
            <Ship t={t} x={shipX} y={758} w={260} />
          </g>
        )}
        <FarBall t={t} a={L(7) - 0.3} b={so + 1.5} y={840} r={18} x0={1900} x1={200} />
        <Poof t={t} a={planes - 0.25} x={bx} y={by - 80} r={200} n={14} c="#ffffff" />
        {brickGone < 1 && (
          <g opacity={1 - brickGone}>
            <Flow t={t} x0={500} x1={1920} ys={[880, 920, 960, 1000, 1040]} cx={bx + 280} cy={960} h={90} w={140} smooth={false} c="#ffffff" o={0.9} v={600} />
            <Plane t={t} x={bx} y={by - 70} w={420} a={hopT < 0.35 ? -Math.sin((hopT / 0.35) * Math.PI) * 4 : 0} brick mood="grit" />
            {/* a crowd of air, every bit of it rubbing */}
            {[0, 1, 2, 3, 4].map((i) => (
              <Fric key={i} t={t} x={bx + 300 + (i % 2) * 50} y={890 + i * 30} r={15} mood="grit" arms="pushL" hooks={0.4} badge={0} seed={i} o={pr(t, fair, fair + 0.5)} />
            ))}
          </g>
        )}
        {t > planes - 0.2 && (
          <g>
            <g transform={`translate(${px} ${py - 60}) rotate(${pa})`}>
              <Flow t={t} x0={-700} x1={600} ys={[-90, -50, 50, 90]} cx={40} cy={0} h={50} w={330} c="#ffffff" o={0.8} v={900} />
            </g>
            <Plane t={t} x={px} y={py - 60} w={460} a={pa} mood="happy" />
          </g>
        )}
        {/* friction on a runway light, being fair about it */}
        <Fric t={t} x={330} y={880} r={66} mood={t < welcome ? 'calm' : t < so ? 'sad' : 'happy'} arms={t < welcome ? 'shrug' : t < so ? 'rest' : 'thumb'} hooks={0.2} badge={0} look={0.8} />
      </Place>
      <Point t={t} a={air} b={so} x={1640} y={930} dx={80} dy={-170} s={46}>
        air
      </Point>
      <Point t={t} a={water} b={so} x={1450} y={700} dx={-60} dy={-200} s={46}>
        water
      </Point>
      <Pop t={t} a={shaped} x={960} y={1000} s={96} c={SUN}>
        shaped to slip through
      </Pop>
    </g>
  );
};

/* 8  But try walking without it ... The floor has been helping you along all your life. */
const S8: React.FC<T> = ({t}) => {
  const try_ = wd(8, 'try'),
    step = wd(8, 'With') - 0.15,
    foot = wd(8, 'foot'),
    pushes = wd(8, 'pushes'),
    fr = wd(8, 'friction'),
    fwd = wd(8, 'forwards'),
    floor = wd(8, 'The', 2) - 0.15;
  const shot = t < step ? 0 : t < floor ? 1 : 2;
  const v = shot === 0 ? fly(t, [[L(8) - 0.4, 960, 780, 1.3], [step, 960, 800, 1.42]]) : shot === 1 ? fly(t, [[step, 880, 660, 1.08], [fr, 940, 640, 1.18], [floor, 1000, 660, 1.2]]) : fly(t, [[floor, 960, 640, 1.06], [LE(8) + 0.6, 960, 660, 1.1]]);
  // the slow step: the sole pushes back on the ground, friction pushes the foot forward
  const roll = pr(t, pushes - 0.2, fwd, eio),
    ahead = pr(t, fwd - 0.2, floor, eio) * 260;
  const G = 900;
  return (
    <g>
      <Paint />
      {shot === 0 && (
        <Street t={t} v={v}>
          <FarBall t={t} a={L(8) - 0.3} b={step + 2} y={850} r={20} x0={1800} x1={300} />
          <Shadow x={960} y={1040} w={260} />
          <Kid t={t} id="run" x={960 + sn(t, 0.18) * 8} y={1040 - Math.abs(Math.sin(t * 15)) * 12} gh={620} mood="worry" lx={0.6} />
          {[0, 1, 2].map((i) => {
            const q = (t * 3 + i / 3) % 1;
            return <path key={i} d={`M${900 - q * 160} ${1030 - i * 6}h-40`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={1 - q} />;
          })}
          <Fric t={t} x={1260} y={1044} r={52} mood="sly" arms="cross" hooks={0} badge={0} look={-0.8} />
        </Street>
      )}
      {shot === 1 && (
        <Street t={t} v={v} blur>
          <rect x={-200} y={G} width={2400} height={300} fill="#e8d8c0" opacity={0.85} />
          <path d={`M-200 ${G}H2200`} stroke="#b89a78" strokeWidth={6} />
          {[...Array(12)].map((_, i) => (
            <path key={i} d={`M${i * 200 - 100} ${G + 20}l60 120`} stroke="#c9b08a" strokeWidth={4} opacity={0.6} />
          ))}
          <g transform={`translate(${ahead} 0)`}>
            <Shadow x={860} y={G + 6} w={720} o={0.25} />
            {/* the sole rolls up onto its toe as it pushes */}
            <g transform={`rotate(${-roll * 18} ${860 + 300} ${G})`}>
              <Sneaker t={t} x={860} y={G - 24} w={660} grip={t > fr ? 1 : 0} leg={roll * 34} />
            </g>
            {/* friction, squeezed between the sole and the ground, holding on */}
            <Fric t={t} x={1110} y={G + 2} r={42 * popIn(t, fr - 0.3)} mood="grit" arms="push" hooks={1} badge={0} look={0.9} />
          </g>
          <Force x={1000 + ahead} y={G + 70} l={-330} c={MINT} label="FOOT PUSHES BACK" ly={80} s={40} p={pr(t, pushes, pushes + 0.4, back)} />
          <Force x={1150 + ahead} y={G - 40} l={330} c={TOMATO} label="FRICTION" s={44} p={pr(t, wd(8, 'pushes', 2) - 0.1, wd(8, 'pushes', 2) + 0.3, back)} />
        </Street>
      )}
      {shot === 2 && <Walk t={t} a={floor} />}
    </g>
  );
};
/** the walk along the boulevard, with a lit footprint and a small friction under every step */
const Walk: React.FC<{t: number; a: number}> = ({t, a}) => {
  const sp = 300,
    d = (t - a) * sp,
    stride = 160,
    x0 = 420,
    MX = x0 + d;
  const v = fly(t, [[a, MX + 80, 660, 1.12]], 1);
  v.cx = MX + 120;
  const n = Math.floor(d / stride);
  return (
    <g>
      <Street t={t} v={v}>
        {[...Array(n + 1)].map((_, i) => {
          const x = x0 + 40 + i * stride,
            age = (d - i * stride) / sp;
          return (
            <g key={i}>
              <Print x={x} y={1046 + (i % 2) * 16} s={0.9} o={cl(1 - age / 4)} />
              <Fric t={t} x={x + 10} y={1052 + (i % 2) * 16} r={17 * popIn(t, a + (i * stride) / sp)} mood="happy" arms="wave" hooks={0.8} badge={0} seed={i} o={cl(1.5 - age / 3)} />
            </g>
          );
        })}
        <Shadow x={MX} y={1046} w={250} />
        <Kid t={t} id="walk" x={MX} y={1046 - Math.abs(Math.sin((d / stride) * Math.PI)) * 14} gh={640} mood="happy2" lx={0.7} />
      </Street>
      <Pop t={t} a={wd(8, 'helping')} x={1380} y={200} s={88} c={SUN}>
        helping you along
      </Pop>
    </g>
  );
};

/* 9  By noon, the whole city was apologising ... And one very tired ball rolled to a halt. */
const S9: React.FC<T> = ({t}) => {
  const noon = wd(9, 'noon'),
    city = wd(9, 'city'),
    and = wd(9, 'And') - 0.2,
    sulk = wd(9, 'sulk'),
    back_ = wd(9, 'back'),
    shoes = wd(9, 'Shoes') - 0.15,
    gripped = wd(9, 'gripped'),
    cars = wd(9, 'Cars'),
    stopped = wd(9, 'stopped'),
    one = wd(9, 'one') - 0.5,
    halt = wd(9, 'halt');
  const shot = t < and ? 0 : t < shoes ? 1 : 2;
  const v = knock(
    shot === 0
      ? fly(t, [[L(9) - 0.4, 960, 230, 3.4], [noon + 0.3, 960, 240, 3.2], [city + 0.4, 960, 700, 1.1], [and, 960, 720, 1.08]])
      : shot === 1
        ? fly(t, [[and, 1150, 900, 2.2], [sulk, 1150, 920, 2.4], [back_ - 0.2, 1150, 930, 2.5], [back_ + 0.2, 1080, 820, 1.6], [shoes, 1060, 800, 1.5]])
        : fly(t, [[shoes, 960, 760, 1.15], [stopped + 0.3, 960, 780, 1.18], [one + 0.4, 820, 860, 1.5], [halt, 780, 780, 1.4], [LE(9) + 0.8, 790, 770, 1.45]]),
    t,
    back_,
    22,
    0.6,
  );
  const min = shot === 0 ? mix(719, 720, pr(t, L(9), noon)) : 720;
  // everybody drifting and bowing until friction comes back
  const live = t < back_;
  const driftX = (base: number, sp: number) => base + sp * Math.min(t, back_) - sp * L(9);
  const manX = driftX(420, 70),
    car1 = driftX(1450, -60),
    car2 = driftX(260, 50);
  const manPose: Pose = t < shoes ? 'sorry' : 'stand';
  // the tired ball: rolls in slowly, stops at his foot
  const bq = pr(t, one, halt, (x) => 1 - (1 - x) * (1 - x)),
    ballX = mix(-120, manX + 120, bq);
  const f9: FMood = t < sulk ? 'sigh' : t < back_ - 0.3 ? 'grit' : t < back_ + 0.8 ? 'grit' : 'proud';
  return (
    <g>
      <Paint />
      <Place id="square" v={v} d={1}>
        <Clouds t={t} y={120} n={4} c="#ffffff" o={0.5} v={18} />
        <TowerHands x={960} y={226} r={46} min={min} />
        {t > noon && t < noon + 1.2 && <circle cx={960} cy={226} r={50 + (t - noon) * 160} fill="none" stroke="#fff6c0" strokeWidth={10 * (1 - (t - noon) / 1.2)} />}
        {/* the square's population */}
        <Car t={t} x={car1} y={1010} w={360} c="fCobalt" spin={0} flip mood={live ? 'worry' : 'happy'} bow={live ? 0.5 + 0.5 * sn(t, 2.2) : t < stopped + 0.6 ? Math.sin(((t - cars) / 1.2) * Math.PI) * cl((t - cars) * 3) : 0} />
        <Car t={t} x={car2} y={1030} w={360} c="fMint" spin={0} mood={live ? 'worry' : 'happy'} bow={live ? 0.5 + 0.5 * sn(t, 2.4, 0.3) : t < stopped + 0.6 ? Math.sin(((t - cars) / 1.2) * Math.PI) * cl((t - cars) * 3) : 0} />
        <Shadow x={manX} y={1046} w={230} />
        <Kid t={t} id={manPose} x={manX} y={1046 + (t > shoes && t < shoes + 0.3 ? -10 * Math.sin(((t - shoes) / 0.3) * Math.PI) : 0)} gh={600} mood={t < shoes ? 'happy' : t < one ? 'shock' : 'happy2'} lx={t > one ? -0.6 : 0.4} ly={t > one ? 0.6 : 0} />
        <Poof t={t} a={gripped - 0.2} x={manX} y={1046} r={110} c="#fff4dc" />
        {t > shoes && <Ball t={t} x={ballX} y={1050} r={44} roll={ballX} tired={cl(bq * 1.2)} look={1} />}
        {live && t < one && <Ball t={t} x={mix(1800, 200, pr(t, L(9) - 0.3, back_, lin))} y={960} r={26} roll={t * 500} look={-1} />}
        {/* friction, centre stage, coming back to work */}
        <Fric
          t={t}
          x={shot === 2 ? manX + 230 : 1150}
          y={1050}
          r={shot === 2 ? 50 : 90}
          mood={f9}
          arms={t < sulk ? 'rest' : t < back_ - 0.3 ? 'clasp' : t < back_ + 0.8 ? 'grip' : t > halt ? 'tip' : 'thumb'}
          hooks={t < back_ - 0.2 ? 0.2 : 1}
          hop={t > back_ - 0.5 && t < back_ ? Math.sin(((t - back_ + 0.5) / 0.5) * Math.PI) * 60 : 0}
          badge={0}
          look={shot === 2 ? -0.7 : 0.1}
          a={t > sulk && t < back_ - 0.3 ? sn(t, 0.25) * 4 : 0}
        />
        {t > back_ && t < back_ + 1.1 && (
          <g>
            <ellipse cx={1150} cy={1050} rx={(t - back_) * 1800} ry={(t - back_) * 260} fill="none" stroke="#ffe27a" strokeWidth={22 * (1 - (t - back_) / 1.1)} />
            <Poof t={t} a={back_} x={1150} y={1050} r={220} n={16} c="#fff0d0" />
          </g>
        )}
      </Place>
      <Pop t={t} a={noon - 0.1} b={city - 0.1} x={960} y={790} s={110} c={SUN}>
        12:00
      </Pop>
      <Pop t={t} a={back_} b={shoes} x={960} y={300} s={150} c={SUN} r={-3}>
        THUNK
      </Pop>
    </g>
  );
};

/* 10  Tomorrow morning, at eight o'clock exactly, put your feet on the floor ... Say thank you. */
const S10: React.FC<T> = ({t}) => {
  const exactly = wd(10, 'exactly'),
    put = wd(10, 'put') - 0.3,
    floor = wd(10, 'floor'),
    hold = wd(10, 'hold'),
    that = wd(10, 'That') - 0.2,
    work = wd(10, 'work'),
    thank = wd(10, 'thank'),
    end = LE(10) + 0.5;
  const v = fly(t, [
    [L(10) - 0.4, 300, 210, 3.4],
    [exactly + 0.2, 300, 205, 3.6],
    [put + 0.2, 640, 940, 2.4],
    [hold + 0.2, 660, 960, 2.7],
    [that + 0.3, 760, 900, 2.0],
    [thank, 760, 820, 1.6],
    [end + 1.4, 860, 640, 1.06],
    [end + 8, 900, 640, 1.1],
  ]);
  const min = mix(479.5, 480, pr(t, L(10), exactly, lin));
  const gh = 640,
    k = gh / 1618;
  const mx = 640 - (624 - 355) * k + 40 * pr(t, put, floor - 0.1, eio);
  const pose: Pose = t < floor + 0.7 ? 'walk' : t < thank - 0.4 ? 'stand' : t < end + 2.5 ? 'sorry' : 'stand';
  const footX = mx + (624 - 355) * k;
  const grip = pr(t, floor, hold + 0.2);
  const recap = end + 1;
  const rows = ['Friction is a contact force.', 'It pushes against the motion.', 'Rough surfaces grip more.', 'Without it we cannot walk.'];
  return (
    <g>
      <Paint />
      <Room t={t} v={v} clock={min} ring={pr(t, exactly, exactly + 0.1) * (1 - pr(t, exactly + 0.1, exactly + 1.2))} things={false}>
        <Mat x={600} y={1032} />
        <Slippers x={430} y={1020} a={-6} />
        <Pouf x={1480} y={1046} />
        {/* the ball, home and fast asleep */}
        <Ball t={t} x={1480} y={950} r={36} roll={0} tired={1} look={0} />
        {[0, 1].map((i) => {
          const q = (t * 0.45 + i * 0.5) % 1;
          return (
            <Txt key={i} x={1530 + q * 30} y={880 - q * 50} s={26 + q * 20} c={NAVY} o={Math.sin(q * Math.PI) * 0.8}>
              z
            </Txt>
          );
        })}
        <Shadow x={mx} y={1036} w={240} />
        <Kid t={t} id={pose} x={pose === 'walk' ? mx : footX - 20} y={1036} gh={gh} mood={pose === 'sorry' ? 'happy' : 'happy2'} lx={pose === 'walk' ? 0.4 : 0.6} ly={0.6} />
        {/* the tiny hands that hold the sole */}
        {grip > 0 &&
          [...Array(9)].map((_, i) => {
            const x = (pose === 'walk' ? footX - 70 : footX - 20 + (i < 5 ? -60 : 30)) + (i % 5) * 17;
            return <path key={i} d={`M${x} ${1040}q${4} ${-14 * grip} ${10} ${-12 * grip}`} stroke="#c8692c" strokeWidth={5} fill="none" strokeLinecap="round" />;
          })}
        {grip > 0 && <Spark x={footX - 20} y={1030} r={18 * Math.sin(Math.min(1, (t - floor) / 0.8) * Math.PI)} c="#fff6c0" />}
        <Threads t={t} from={[880, 980]} to={[[832, 990], [1305, 893], [1200, 862], [1672, 975], [1420, 1010], [700, 1030]]} on={pr(t, end, end + 1.5)} />
        <Fric
          t={t}
          x={880}
          y={1040}
          r={56}
          mood={t < that ? 'calm' : t < work ? 'proud' : t < thank ? 'happy' : t < end + 1 ? 'happy' : 'calm'}
          arms={t < floor ? 'grip' : t < that ? 'grip' : t < work - 0.2 ? 'hold' : t < thank ? 'thumb' : t < end + 1 ? 'tip' : 'grip'}
          hooks={1}
          badge={pr(t, work - 0.25, work + 0.1, back)}
          look={-0.6}
          a={t > that && t < that + 0.6 ? Math.sin(((t - that) / 0.6) * Math.PI * 2) * 6 : 0}
        />
        {t > work - 0.25 && t < work + 0.9 && <Spark x={848} y={1000} r={30 * Math.sin(((t - work + 0.25) / 1.15) * Math.PI)} c="#fffbe0" />}
      </Room>
      {/* what to remember, on a cream card, while the room stays alive */}
      {t > recap && (
        <g transform={`translate(${(1 - pr(t, recap, recap + 0.7, eo)) * 900} 0)`}>
          <rect x={1080} y={150} width={760} height={560} rx={36} fill="#3a1c10" opacity={0.18} transform="translate(10 14)" />
          <rect x={1080} y={150} width={760} height={560} rx={36} fill={CREAM} stroke={INK} strokeWidth={6} />
          <rect x={1080} y={150} width={760} height={110} rx={36} fill={TOMATO} stroke={INK} strokeWidth={6} />
          <rect x={1083} y={220} width={754} height={40} fill={TOMATO} />
          <Txt x={1460} y={226} s={64} c="#fff">
            REMEMBER
          </Txt>
          {rows.map((r, i) => {
            const q = pr(t, recap + 0.7 + i * 0.45, recap + 1.1 + i * 0.45, eo);
            return (
              <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
                <g transform={`translate(1140 ${340 + i * 96})`}>
                  <Badge r={22} />
                </g>
                <Txt x={1180} y={354 + i * 96} s={40} c={INK} anchor="start">
                  {r}
                </Txt>
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, from: [SUN, 1000, 900]},
  {C: S3, k: 'dis'},
  {C: S4, from: ['#8fd056', 960, 900]},
  {C: S5, from: [SUN, 960, 880]},
  {C: S6, k: 'zoom'},
  {C: S7, from: ['#9fd8ff', 960, 540]},
  {C: S8, from: [SUN, 960, 800]},
  {C: S9, from: ['#ffe27a', 960, 300]},
  {C: S10, k: 'dis'},
];
