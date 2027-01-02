// "Why Does an Exam Feel Like a Tiger?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, GOLD, fontFamily, Glow, held, L, LE, Layer, Motes, Place, Point, Poof, Pop, Recap, Roll, Sparks, Streaks, Tag, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, sweat, wd, type Scene, type View} from '@kit';
import {
  Badge, BellFace, BigEye, Book, Brain, Bubble, Calendar, Cell, ClockHands, CORAL, Desk, Drop, FlipCard, Gland, Glass, Glucose, Glycogen, GLY, Heart, INK, Jar, Kid, Kidney, NAVY, Nerve, Note, Paint, Pen, Pencil,
  Pulse, QMark, RoadSign, Sheet, SignStick, SIT, Tape, Tiffin, Tiger, Trophy, at, popIn, tigerAt, type Pose,
} from './cast';

type T = {t: number};
const lin = (x: number) => x;
const on = (t: number, a: number, b: number) => t >= a && t < b;

/* ---------- Tanvi at her exam desk ---------- */
const STOOL: Partial<Record<Pose, [number, number]>> = {tanvi_write: [155, 851], tanvi_panic: [420, 836], tanvi_fight: [630, 902]};
/** where to put a seated pose so that its stool centre is at sx */
const seatX = (pose: Pose, sx: number, gh: number, flip = false) => {
  const s = STOOL[pose] || [0, 0];
  return sx - (s[0] - s[1] / 2) * (gh / 1535) * (flip ? -1 : 1);
};
/** the desk that goes with a stool at sx on a floor at fy */
const deskOf = (sx: number, fy: number, gh: number) => {
  const k = gh / 1535;
  return {x: sx + 390 * k, y: fy - 735 * k, w: 640 * k, h: 735 * k, k};
};
const Seat: React.FC<{
  t: number;
  pose: Pose;
  sx: number;
  fy: number;
  gh: number;
  mood?: any;
  lx?: number;
  ly?: number;
  shut?: number;
  wob?: number;
  pencil?: number;
  paper?: boolean;
  glow?: number;
  heart?: number;
}> = ({t, pose, sx, fy, gh, mood = 'calm', lx = 0, ly = 0, shut = 0, wob = 0, pencil = 0, paper = true, glow = 0}) => {
  const flip = pose === 'tanvi_fight',
    X = seatX(pose, sx, gh, flip),
    d = deskOf(sx, fy, gh),
    [fx, fyy] = at('tanvi_fight', X, fy, gh, 95, 268, true);
  return (
    <g>
      {glow > 0 && <Glow x={sx + 100 * d.k} y={fy - 900 * d.k} r={900 * d.k} c="#ffe58a" o={glow} />}
      <Desk x={d.x} y={d.y} w={d.w} h={d.h} />
      {paper && <path d={`M${d.x + d.w * 0.12} ${d.y - 2}L${d.x + d.w * 0.2} ${d.y - d.w * 0.05}H${d.x + d.w * 0.62}L${d.x + d.w * 0.54} ${d.y - 2}Z`} fill="#fffdf5" stroke={INK} strokeWidth={3} />}
      <Glass t={t} x={d.x + d.w * 0.85} y={d.y - d.w * 0.03} s={d.k * 1.5} wob={wob} />
      {pose === 'tanvi_fight' && pencil > 0 && (
        <g transform={`translate(${fx} ${fyy}) scale(${pencil})`}>
          <Pencil x={-8} y={-280 * d.k} l={440 * d.k} a={92} />
          <Sparks t={t} n={4} x={-60 * d.k} y={-330 * d.k} w={120 * d.k} h={80 * d.k} r={22} />
        </g>
      )}
      <Kid t={t} id={pose} x={X} y={fy} gh={gh} mood={mood} lx={flip ? -lx : lx} ly={ly} shut={shut} flip={flip} />
    </g>
  );
};
const chestOf = (pose: Pose, sx: number, fy: number, gh: number) => {
  const flip = pose === 'tanvi_fight',
    X = seatX(pose, sx, gh, flip);
  const px: Partial<Record<Pose, [number, number]>> = {tanvi_write: [300, 560], tanvi_panic: [480, 560], tanvi_fight: [560, 560]};
  const p = px[pose] || [400, 560];
  return at(pose, X, fy, gh, p[0], p[1], flip);
};

/* ---------- the exam hall with its clock and sunlight ---------- */
const Shafts: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={o}>
    {[0, 1, 2, 3].map((i) => (
      <polygon
        key={i}
        points={`${40 + i * 190},${190 + i * 40} ${150 + i * 190},${170 + i * 40} ${1010 + i * 260},1110 ${700 + i * 260},1110`}
        fill="#fff1b8"
        opacity={0.13 + 0.04 * sn(t, 5 + i, i * 0.3)}
      />
    ))}
  </g>
);
const Hall: React.FC<{t: number; v: View; h?: number; m?: number; children?: any; d?: number}> = ({t, v, h = 9, m = 0, children, d = 1}) => (
  <g>
    <Place id="hall" v={v} d={d}>
      <ClockHands x={1462} y={432} r={40} h={h} m={m} t={t} />
      <Shafts t={t} />
      {children}
    </Place>
    <rect width={1920} height={1080} fill="#fff8ea" opacity={0.07} />
    <Motes t={t} n={34} c="#fff0c0" o={0.55} r={3.2} />
  </g>
);
/** the tiger's ally look: a determined glint */
const Twinkle: React.FC<{t: number; x: number; y: number; a: number; s?: number}> = ({t, x, y, a, s = 1}) =>
  t < a || t > a + 0.8 ? null : (
    <path transform={`translate(${x} ${y}) rotate(${(t - a) * 200}) scale(${Math.sin(((t - a) / 0.8) * Math.PI) * 40 * s})`} d="M0-1Q.15-.15 1 0Q.15.15 0 1Q-.15.15-1 0Q-.15-.15 0-1Z" fill="#fffbe0" />
  );
/** a flying sheet of paper */
const FlyPaper: React.FC<{t: number; a: number; x0: number; y0: number; vx: number; vy: number; seed: number; s?: number}> = ({t, a, x0, y0, vx, vy, seed, s = 1}) => {
  const d = t - a;
  if (d < 0 || d > 3) return null;
  const x = x0 + vx * d + sn(t, 0.9, seed) * 40,
    y = y0 + vy * d + 260 * d * d;
  return (
    <g transform={`translate(${x} ${y}) rotate(${d * 260 * (rnd(seed) - 0.5) + seed * 40}) scale(${s} ${s * Math.abs(Math.cos(d * 5 + seed))})`}>
      <rect x={-50} y={-65} width={100} height={130} rx={6} fill="#fffdf5" stroke={INK} strokeWidth={3} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={-34} y={-40 + i * 26} width={68 - i * 14} height={6} rx={3} fill="#c8d0dc" />
      ))}
    </g>
  );
};

/** the tip of a tiger's tail, curling out from under a sheet of paper */
const TailFlick: React.FC<{t: number; x: number; y: number; s: number}> = ({t, x, y, s}) => {
  if (s <= 0) return null;
  const w = sn(t, 0.7) * 26,
    d = `M0 0C10 -50 ${-40 + w} -90 ${-10 + w} -140C${20 + w} -180 ${70 + w * 1.4} -170 ${60 + w * 1.5} -120`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" fill="none">
      <path d={d} stroke={INK} strokeWidth={34} />
      <path d={d} stroke="#f28a2e" strokeWidth={24} />
      <path d={d} stroke="#2a1405" strokeWidth={24} strokeDasharray="10 26" strokeDashoffset={-14} strokeLinecap="butt" />
      <path d={d} stroke="#ffc98a" strokeWidth={6} opacity=".5" transform="translate(-5 -2)" />
    </g>
  );
};

/* 0  Tanvi's body has just seen a tiger ... Her body does not care. */
const S0: React.FC<T> = ({t}) => {
  const tg = wd(0, 'tiger'),
    nine = wd(0, 'nine'),
    chem = wd(0, 'chemistry'),
    q = wd(0, 'question'),
    three = wd(0, 'three'),
    care = wd(0, 'care');
  const cutB = tg + 0.95,
    cutC = chem - 0.15;
  /* A: writing calmly; the paper bursts open and a tiger leaps out */
  if (t < cutB) {
    const v = knock(fly(t, [[0, 1180, 540, 1.34], [tg - 0.1, 1220, 530, 1.4], [tg + 0.25, 1060, 560, 1.12], [cutB, 1000, 560, 1.08]]), t, tg, 18);
    const sx = 860,
      fy = 1060,
      gh = 940,
      d = deskOf(sx, fy, gh);
    const px = d.x + d.w * 0.42,
      py = d.y - 10;
    const rise = pr(t, tg - 0.12, tg + 0.12, back),
      fl = pr(t, tg + 0.02, tg + 0.85, lin),
      tx = mix(px + 40, 360, fl),
      ty = mix(py + 160, 1030, fl) - Math.sin(fl * Math.PI) * 610;
    const rattle = t > tg - 0.7 && t < tg ? sn(t, 0.06) * 5 : 0;
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} h={8} m={52 + pr(t, 0, cutB) * 6}>
          {fl > 0 && fl < 0.85 && <Tiger t={t} x={tx} y={ty} gh={gh * mix(0.35, 0.85, eo(fl))} pose="leap" lx={-0.8} a={mix(-18, 6, fl)} shadow={0} />}
          <Seat t={t} pose={t < tg + 0.05 ? 'tanvi_write' : 'tanvi_panic'} sx={sx} fy={fy} gh={gh} mood={t < tg + 0.05 ? (t > wd(0, 'seen') ? 'worry' : 'calm') : 'shock'} lx={t > tg ? -0.9 : t > wd(0, 'seen') ? 0.9 : 0.4} ly={t > tg ? -0.4 : 0.5} wob={t > tg - 0.7 ? 1 : 0} paper={rise <= 0} />
          {rise > 0 && (
            <g transform={`translate(${px} ${py}) scale(${rise} ${rise}) rotate(${rattle})`}>
              <Sheet x={0} y={-170} w={250} t={t} />
              <Glow x={0} y={-170} r={300} c="#fff3b0" o={1 - fl} />
            </g>
          )}
          {t < tg && t > wd(0, 'body') && (
            <TailFlick t={t} x={px + 70} y={py - 4} s={popIn(t, wd(0, 'body'), 0.4) * (1 - pr(t, tg - 0.15, tg))} />
          )}
          {t < tg && t > tg - 0.7 && (
            <g transform={`translate(${px} ${py - 6}) rotate(${rattle * 2})`}>
              <path d={`M${-d.w * 0.3} 0H${d.w * 0.2}`} stroke="#fffdf5" strokeWidth={10} />
            </g>
          )}
          {fl >= 0.85 && <Tiger t={t} x={tx} y={ty} gh={gh * mix(0.35, 0.85, eo(fl))} pose="leap" lx={-0.8} happy a={mix(-18, 6, fl)} shadow={0} />}
          <Poof t={t} a={tg} x={px} y={py - 160} r={150} c="#fff8e0" />
          <Poof t={t} a={tg + 0.85} x={360} y={1030} r={200} c="#ffe8c0" seed={3} />
        </Hall>
      </g>
    );
  }
  /* B: up to the clock: nine o'clock */
  if (t < cutC) {
    const v = knock(fly(t, [[cutB, 1300, 760, 1.25], [cutB + 0.45, 1380, 470, 1.55], [cutC, 1380, 450, 1.6]]), t, wd(0, 'oclock'), 8);
    const m = 52 + pr(t, cutB, nine + 0.1, eio) * 8;
    return (
      <g>
        <Paint />
        <Place id="hall" v={v} d={1}>
          <ClockHands x={1462} y={432} r={40} h={8} m={m} t={t} />
          <Shafts t={t} />
          <Glow x={1462} y={432} r={180} c="#fff3b0" o={pr(t, nine, nine + 0.3) * 0.8} />
          <Tiger t={t} x={1180} y={1000} gh={720} lx={0.9} ly={-0.9} seed={0.8} />
        </Place>
        <Motes t={t} n={34} c="#fff0c0" o={0.55} r={3.2} />
        <Pop t={t} a={nine + 0.1} x={1180} y={300} s={110} c={GOLD}>
          9:00
        </Pop>
      </g>
    );
  }
  /* C: the whole hall: a chemistry paper, and the tiger is question three */
  const v = fly(t, [[cutC, 920, 600, 1.04], [three, 900, 630, 1.1], [LE(0) + 0.8, 890, 640, 1.13]]);
  const sx = 1130,
    fy = 1010,
    gh = 640,
    d = deskOf(sx, fy, gh);
  const pop = popIn(t, chem, 0.45),
    sheetX = mix(d.x + d.w * 0.4, 1500, pop),
    sheetY = mix(d.y, 600, pop);
  const fl = pr(t, three, three + 0.45, eio),
    bx = mix(sheetX - 90, 560, fl),
    by = mix(sheetY + 10, 720, fl) - Math.sin(fl * Math.PI) * 160;
  const smug = pr(t, care - 0.4, care + 0.2);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        <Tiger t={t} x={540} y={1000} gh={700} lx={t > three ? 0.2 : 0.8} ly={t > three + 0.3 && t < care - 0.4 ? 0.9 : 0} happy={t > care - 0.3} a={-smug * 5} seed={0.4} />
        <Seat t={t} pose="tanvi_panic" sx={sx} fy={fy} gh={gh} mood="shock" lx={-0.9} wob={1} paper={pop <= 0} />
        {pop > 0 && (
          <g>
            <Sheet x={sheetX} y={sheetY} w={mix(120, 330, pop)} a={5 + sn(t, 3) * 1.5} t={t} />
            {t > q && t < three + 0.2 && <circle cx={sheetX - 110} cy={sheetY + 4} r={46 + sn(t, 0.3) * 4} fill="none" stroke={CORAL} strokeWidth={10} />}
          </g>
        )}
        {t > three && (
          <g transform={`translate(${bx} ${by}) rotate(${-10 + fl * 4}) scale(${0.8 + 0.5 * pr(t, three + 0.4, three + 0.6, back) - 0.3 * pr(t, three + 0.6, three + 0.9)})`}>
            <circle r={78} fill="#fffaf0" stroke={CORAL} strokeWidth={14} />
            <text textAnchor="middle" y={36} fontFamily={fontFamily} fontWeight={800} fontSize={100} fill={NAVY}>
              Q3
            </text>
          </g>
        )}
        <Twinkle t={t} x={600} y={820} a={care} s={1.4} />
      </Hall>
      <Tag t={t} a={chem + 0.2} b={q - 0.1} x={1560} y={150} s={52} c={NAVY}>
        chemistry exam
      </Tag>
    </g>
  );
};

/* 1  Her heart is pounding ... So what is going on? */
const S1: React.FC<T> = ({t}) => {
  const heart = wd(1, 'heart'),
    pound = wd(1, 'pounding'),
    palms = wd(1, 'palms'),
    wet = wd(1, 'wet'),
    every = wd(1, 'every'),
    up = wd(1, 'up'),
    better = wd(1, 'better'),
    so = wd(1, 'so'),
    going = wd(1, 'going');
  const cutB = every - 0.1,
    cutC = so - 0.1;
  /* A: close on her face: heart and palms */
  if (t < cutB) {
    const v = knock(fly(t, [[L(1) - 0.4, 960, 535, 1.15], [pound, 960, 515, 1.22], [LE(1), 960, 510, 1.25]]), t, pound, 10);
    const gh = 1500,
      X = 960,
      fy = 1560,
      beat = t > heart ? 2.6 : 1.3,
      [hx, hy] = at('tanvi_panic', X, fy, gh, 470, 640),
      hands: [number, number][] = [at('tanvi_panic', X, fy, gh, 250, 150), at('tanvi_panic', X, fy, gh, 590, 150)];
    const shake = t > pound ? Math.exp(-((t * beat) % 1) * 8) * 6 : 0;
    return (
      <g>
        <Paint />
        <Place id="hall" v={{cx: 760, cy: 470, z: 1.3}} d={1}>
          <ClockHands x={1462} y={432} r={40} h={9} m={0} t={t} />
          <Shafts t={t} />
        </Place>
        <rect width={1920} height={1080} fill="#fff6e0" opacity={0.22} />
        <Motes t={t} n={30} c="#fff0c0" o={0.6} r={4} />
        <Layer v={v}>
          <g transform={`translate(${shake} 0)`}>
            <Kid t={t} id="tanvi_panic" x={X} y={fy} gh={gh} mood={t > wet ? 'worry' : 'shock'} lx={0} ly={0.2} />
            <circle cx={hx} cy={hy} r={130} fill="#fff4e6" opacity={0.55 * popIn(t, heart - 0.2)} stroke="#fff" strokeWidth={6} />
            <Heart t={t} x={hx} y={hy} r={95 * popIn(t, heart - 0.2)} rate={beat} mood="shock" />
            <Pulse t={t} x={hx} y={hy} r={170} rate={beat} o={pr(t, pound - 0.3, pound)} />
            {t > palms && hands.map(([x, y], j) => [0, 1, 2, 3].map((i) => sweat(t, x + (i - 1.5) * 34 + (j ? 30 : -30), y + 60 + (i % 2) * 30, t > wet ? 16 : 11, i + j * 4)))}
          </g>
        </Layer>
        <Pop t={t} a={pound} b={cutB} x={1460} y={330} s={88} c="#ff8a7a" r={6}>
          thud thud
        </Pop>
      </g>
    );
  }
  /* B: her hand, close: every hair stands up and leans over for a better look */
  if (t < cutC) {
    const v = fly(t, [[cutB, 1180, 440, 1.0], [up, 1140, 440, 1.08], [cutC, 1120, 440, 1.12]]);
    const gh = 1650,
      X = 960,
      fy = 1880;
    const [ax, ay] = at('tanvi_panic', X, fy, gh, 592, 268),
      [bx, by] = at('tanvi_panic', X, fy, gh, 586, 150);
    const lean = pr(t, better - 0.15, better + 0.35, back),
      peek = pr(t, better - 0.6, better + 0.2, eo);
    return (
      <g>
        <Paint />
        <Place id="hall" v={{cx: 640, cy: 420, z: 1.45}} d={1}>
          <Shafts t={t} />
        </Place>
        <rect width={1920} height={1080} fill="#fff6e0" opacity={0.25} />
        <Motes t={t} n={30} c="#fff0c0" o={0.6} r={4} />
        <Layer v={v}>
          <Kid t={t} id="tanvi_panic" x={X} y={fy} gh={gh} mood="worry" lx={0.8} ly={0} />
          {[...Array(8)].map((_, i) => {
            const q = i / 7,
              x = mix(ax, bx, q),
              y = mix(ay, by, q),
              a = t < every + i * 0.25 ? 0 : pr(t, every + i * 0.25, every + i * 0.25 + 0.3, back),
              ang = mix(25, 75, lean) + sn(t, 0.9, i * 0.13) * 4,
              l = 70 + (i % 3) * 12,
              tipX = x + Math.sin((ang * Math.PI) / 180) * l * a,
              tipY = y - Math.cos((ang * Math.PI) / 180) * l * a;
            return a <= 0 ? null : (
              <g key={i}>
                <path d={`M${x} ${y}Q${x + 4} ${y - l * 0.5 * a} ${tipX} ${tipY}`} stroke="#fff6e0" strokeWidth={11} fill="none" strokeLinecap="round" />
                <path d={`M${x} ${y}Q${x + 4} ${y - l * 0.5 * a} ${tipX} ${tipY}`} stroke="#1d1820" strokeWidth={5} fill="none" strokeLinecap="round" />
                {lean > 0.3 && i % 2 === 0 && (
                  <g transform={`translate(${tipX} ${tipY}) scale(${lean * 1.3})`}>
                    <circle r={9} fill="#fff" stroke="#1d1820" strokeWidth={2.5} />
                    <circle cx={4} cy={0} r={4.5} fill="#1d1820" />
                  </g>
                )}
              </g>
            );
          })}
        </Layer>
        <g transform={`translate(${mix(2500, 1840, peek)} 700) rotate(${-14 + sn(t, 2) * 2})`}>
          <Tiger t={t} x={0} y={600} gh={1300} lx={-1} ly={0.1} shadow={0} seed={0.2} />
        </g>
        <Pop t={t} a={every + 0.3} b={better - 0.2} x={1450} y={150} s={84} c="#fffaf0" edge={NAVY}>
          boing boing
        </Pop>
      </g>
    );
  }
  /* C: the whole picture: a girl, a desk, and a very polite tiger */
  const v = fly(t, [[cutC, 1060, 620, 1.3], [LE(1) + 0.6, 1020, 600, 1.2]]);
  const sx = 900,
    fy = 1030,
    gh = 760;
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        <Tiger t={t} x={1560} y={1000} gh={760} lx={-0.7} ly={0.3} seed={0.6} />
        <Seat t={t} pose="tanvi_panic" sx={sx} fy={fy} gh={gh} mood="worry" lx={0.6} ly={-0.3} wob={1} />
        <QMark t={t} x={sx + 210} y={330} s={popIn(t, going - 0.25, 0.4) * 1.2} />
      </Hall>
    </g>
  );
};

/** a sandstone slab with an ochre rock painting: a person running from a tiger, the oldest version of this story */
const CavePanel: React.FC<{t: number; x: number; y: number; s: number; run: number}> = ({t, x, y, s, run}) => {
  if (s <= 0) return null;
  const leg = Math.sin(t * 14) * 16,
    ox = run * 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-2)`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-120 -130L0 -230L120 -126" stroke="#8a5a2a" strokeWidth={5} fill="none" />
      <circle cx={0} cy={-230} r={9} fill="url(#pGold)" stroke={INK} strokeWidth={3} />
      <path d="M-190 -110Q-200 -130 -170 -134L160 -128Q196 -126 192 -96L186 104Q184 128 156 130L-164 126Q-194 124 -192 96Z" fill="url(#pWoodTop)" stroke={INK} strokeWidth={6} />
      <path d="M-170 -100L170 -96L164 104L-166 100Z" fill="#f6d9a8" opacity=".75" />
      <path d="M-150 -70q40 -16 70 4M90 80q30 10 60 -6" stroke="#e8b878" strokeWidth={5} fill="none" opacity=".7" />
      <g stroke="#a8401c" strokeWidth={9} fill="none">
        {/* the runner */}
        <g transform={`translate(${-60 - ox} 10) scale(-1 1)`}>
          <circle cx={0} cy={-58} r={13} fill="#a8401c" />
          <path d="M0 -44L-6 4" />
          <path d={`M-6 4L${-26 - leg} 46M-6 4L${16 + leg} 44`} />
          <path d="M-2 -32L-34 -14M-2 -32L28 -46" />
        </g>
        {/* the tiger, a few strokes */}
        <g transform={`translate(${86 - ox * 0.6} 22)`}>
          <path d="M-70 -10Q-10 -34 46 -14" strokeWidth={14} />
          <circle cx={-78} cy={-22} r={16} fill="#a8401c" />
          <path d="M-90 -34l-4 -16 12 8M-68 -36l6 -14 4 14" fill="#a8401c" strokeWidth={5} />
          <path d={`M-58 -6L${-74 + leg} 34M-30 -14L${-24 - leg} 32M20 -14L${12 + leg} 32M40 -14L${48 - leg} 32`} />
          <path d="M46 -14Q80 -40 74 -70" />
          {[-40, -14, 12].map((k) => (
            <path key={k} d={`M${k} -32l6 18`} stroke="#f6d9a8" strokeWidth={5} />
          ))}
        </g>
      </g>
    </g>
  );
};

/* 2  Tanvi draws the obvious conclusion ... extremely well. */
const S2: React.FC<T> = ({t}) => {
  const draws = wd(2, 'draws'),
    me = wd(2, 'me'),
    everyone = wd(2, 'everyone'),
    calm = wd(2, 'calm'),
    boy = wd(2, 'boy'),
    pens = wd(2, 'pens'),
    pencil = wd(2, 'pencil'),
    calm2 = wd(2, 'calm', 2),
    but = wd(2, 'but'),
    nothing = wd(2, 'nothing'),
    old = wd(2, 'old'),
    well = wd(2, 'well');
  const cutB = everyone - 0.1,
    cutC = but - 0.15;
  /* A: she literally draws a conclusion on her rough sheet */
  if (t < cutB) {
    const v = fly(t, [[L(2) - 0.4, 1100, 600, 1.15], [me, 1180, 580, 1.28], [cutB, 1200, 570, 1.3]]);
    const sc = pr(t, draws, me, lin);
    const sx = 620,
      fy = 1040,
      gh = 820;
    const pt = [1240 + Math.sin(t * 22) * 30 * (sc < 1 ? 1 : 0), 700 + Math.cos(t * 17) * 40 * (sc < 1 ? 1 : 0) + (sc > 0.6 ? 40 : 0)];
    return (
      <g>
        <Paint />
        <Hall t={t} v={v}>
          <Seat t={t} pose="tanvi_write" sx={sx} fy={fy} gh={gh} mood={t > me - 0.3 ? 'worry' : 'calm'} lx={0.6} ly={0.4} wob={1} />
          <Sheet x={1330} y={560} w={430} a={4} t={t} scribble={sc} />
          <Pencil x={pt[0]} y={pt[1]} l={240} a={-55} />
          {t > me && (
            <g transform={`translate(1420 470) scale(${popIn(t, me) * 0.9}) rotate(-8)`}>
              <rect x={-150} y={-46} width={300} height={92} rx={16} fill="#fff" stroke="#d2382f" strokeWidth={8} />
              <text textAnchor="middle" y={22} fontFamily={fontFamily} fontWeight={800} fontSize={62} fill="#d2382f">
                BROKEN?
              </text>
            </g>
          )}
        </Hall>
      </g>
    );
  }
  /* B: a track along the other desks: still water everywhere, three pens, no pencil */
  if (t < cutC) {
    const x = kf(t, [[cutB, 0], [calm + 0.5, 950], [boy, 1450], [pens, 1800], [cutC, 1880]]);
    const v = fly(t, [[cutB, 960, 640, 1.22], [cutC, 960, 640, 1.22]], 0.4);
    const desks = [0, 1, 2, 3];
    return (
      <g>
        <Paint />
        <Roll id="hall" x={x * 0.4} v={v} d={0.5} />
        <g transform={`translate(960 540) scale(${held(v, 0.5).z}) translate(-960 ${-held(v, 0.5).cy})`}>
          <ClockHands x={1558 - x * 0.4} y={432} r={40} h={9} m={0} t={t} />
        </g>
        <Motes t={t} n={30} c="#fff0c0" o={0.55} r={3.2} />
        <Layer v={v}>
          {desks.map((i) => {
            const X = 420 + i * 760 - x,
              boyDesk = i === 3;
            if (X < -700 || X > 2300) return null;
            return (
              <g key={i}>
                <Desk x={X - 300} y={720} w={600} h={330} />
                <path d={`M${X - 230} 718L${X - 180} 690H${X + 80}L${X + 30} 718Z`} fill="#fffdf5" stroke={INK} strokeWidth={3} />
                <Glass t={t} x={X + 180} y={716} s={1.25} wob={0} zen />
                {!boyDesk && <Pencil x={X - 150} y={700} l={170} a={-8} />}
                {boyDesk && (
                  <g>
                    {[0, 1, 2].map((j) => (
                      <g key={j} transform={`translate(0 ${-popIn(t, pens - 0.35 + j * 0.12) * 0})`} opacity={popIn(t, boy - 0.2 + j * 0.15)}>
                        <Pen x={X - 220 + j * 20} y={680 - j * 30} l={230} a={-6 + j * 3} c={['#2f6fd6', '#d2382f', '#1f9a6a'][j]} />
                      </g>
                    ))}
                    {t > pencil - 0.1 && (
                      <g opacity={popIn(t, pencil - 0.1)}>
                        <path d={`M${X - 240} 600H${X + 10}`} stroke="#9aa6b6" strokeWidth={22} strokeDasharray="14 12" strokeLinecap="round" />
                        <path d={`M${X - 160} 540L${X - 60} 660M${X - 60} 540L${X - 160} 660`} stroke="#d2382f" strokeWidth={18} strokeLinecap="round" />
                      </g>
                    )}
                  </g>
                )}
                <g transform={`translate(${X + 180} 470) scale(${popIn(t, (boyDesk ? calm2 : calm) - 0.4 + (boyDesk ? 0 : i * 0.12))})`}>
                  <circle r={46} fill="#3fae6a" stroke="#fff" strokeWidth={8} />
                  <path d="M-20 0L-6 14L20 -14" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
            );
          })}
        </Layer>
        <Tag t={t} a={boy + 0.1} b={cutC} x={1500} y={170} s={52} c={NAVY}>
          3 pens, 0 pencils
        </Tag>
      </g>
    );
  }
  /* C: nothing is wrong: the tiger nods; a gold rosette for a very old job */
  const v = fly(t, [[cutC, 780, 640, 1.32], [old, 840, 600, 1.22], [LE(2) + 0.6, 860, 600, 1.2]]);
  const sx = 860,
    fy = 1040,
    gh = 800,
    nod = Math.max(0, Math.sin(cl((t - old + 0.2) / 1.2) * Math.PI * 2)) * 8,
    [cx, cy] = chestOf('tanvi_panic', sx, fy, gh);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        <Tiger t={t} x={430} y={1000} gh={820} lx={0.8} ly={0.3 + nod / 20} a={nod} seed={0.1} happy={t > well} />
        <Seat t={t} pose="tanvi_panic" sx={sx} fy={fy} gh={gh} mood={t > well ? 'happy2' : 'worry'} lx={-0.7} ly={0.2} wob={1} />
        <g transform={`translate(${cx + 50} ${cy + 40}) scale(${popIn(t, well - 0.2, 0.45) * 1.2}) rotate(${sn(t, 2) * 5})`} stroke={INK} strokeWidth={4}>
          <path d="M-22 20L-34 80L-10 66L0 90L10 20Z" fill={CORAL} />
          <path d="M22 20L34 80L10 66L0 90L-10 20Z" fill="#d2382f" />
          {[...Array(12)].map((_, i) => (
            <circle key={i} cx={Math.cos((i / 12) * 6.28) * 34} cy={Math.sin((i / 12) * 6.28) * 34} r={14} fill="url(#pGold)" />
          ))}
          <circle r={34} fill="url(#pGold)" />
          <path transform="scale(18)" d="M0-1L.3-.3 1-.3.45.15.6.9 0 .45-.6.9-.45.15-1-.3-.3-.3Z" fill="#fff6c0" strokeWidth={0.15} />
        </g>
        <Sparks t={t} n={t > well ? 8 : 0} x={cx - 200} y={cy - 200} w={300} h={260} />
        <CavePanel t={t} x={1310} y={390} s={popIn(t, old - 0.25, 0.5)} run={pr(t, old, LE(2) + 0.6, lin)} />
      </Hall>
      <Pop t={t} a={nothing} b={old - 0.2} x={540} y={100} s={84} c="#7ee08f" edge={NAVY}>
        nothing wrong
      </Pop>
    </g>
  );
};

/* 3  On top of each kidney ... calls them catecholamines. */
const S3: React.FC<T> = ({t}) => {
  const kid = wd(3, 'kidney'),
    gland = wd(3, 'gland'),
    cap = wd(3, 'cap'),
    adr = wd(3, 'adrenal'),
    middle = wd(3, 'middle'),
    med = wd(3, 'medulla'),
    keeps = wd(3, 'keeps'),
    a1 = wd(3, 'adrenaline'),
    a2 = wd(3, 'noradrenaline'),
    book = wd(3, 'book'),
    cat = wd(3, 'catecholamines');
  const cutB = middle - 0.4;
  if (t < cutB) {
    const v = fly(t, [[L(3) - 0.4, 960, 620, 1.35], [kid, 960, 600, 1.2], [cap, 960, 560, 1.12], [cutB, 960, 520, 1.2]]);
    const rise = pr(t, kid - 0.9, kid + 0.3, back),
      c = pr(t, gland - 0.1, cap, eio);
    return (
      <g>
        <Paint />
        <Place id="body" v={v} d={1}>
          <Glow x={960} y={600} r={700} c="#fff0d0" o={0.6} />
          {[-1, 1].map((d) => (
            <Kidney key={d} t={t} x={960 + d * 270} y={mix(1300, 690, rise)} s={1.35} flip={d > 0} cap={c} mood={c >= 1 ? 'happy' : 'calm'} seed={d} />
          ))}
          <Poof t={t} a={cap} x={690} y={470} r={90} c="#fff3c0" />
          <Poof t={t} a={cap} x={1230} y={470} r={90} c="#fff3c0" seed={2} />
        </Place>
        <Motes t={t} n={40} c="#ffe0d0" o={0.7} r={4} vy={-20} />
        <Point t={t} a={adr} x={640} y={420} dx={-60} dy={-170} s={46}>
          adrenal gland
        </Point>
        <Point t={t} a={adr + 0.25} x={1300} y={420} dx={60} dy={-170} s={46}>
          adrenal gland
        </Point>
        <Note x={1850} y={1030}>
          not to scale
        </Note>
      </g>
    );
  }
  /* B: inside one gland: a pale outer layer and a glowing middle that keeps two hormones */
  const v = fly(t, [[cutB, 960, 560, 1.0], [med, 960, 600, 1.08], [a2, 960, 640, 1.1], [book, 960, 600, 1.0], [LE(3) + 0.6, 960, 580, 0.96]]);
  const op = pr(t, middle, med, back),
    j1 = popIn(t, a1 - 0.25, 0.5),
    j2 = popIn(t, a2 - 0.25, 0.5),
    bk = popIn(t, book - 0.2, 0.5);
  return (
    <g>
      <Paint />
      <Place id="body" v={{cx: 960, cy: 560, z: 1.25 + 0.05 * pr(t, cutB, LE(3))}} d={1} />
      <rect width={1920} height={1080} fill="#fff4ea" opacity={0.18} />
      <Motes t={t} n={40} c="#ffe0d0" o={0.7} r={4} vy={-20} />
      <Layer v={v}>
        <Kidney t={t} x={930} y={880} s={2.4} cap={0} mood={op > 0.5 ? 'happy' : 'calm'} />
        <Glow x={960} y={430} r={560} c="#ffe08a" o={op * 0.9} />
        <g transform={`translate(960 ${560})`}>
          <Gland open={op} s={3.0} t={t} />
        </g>
        {t > keeps - 0.2 && (
          <g opacity={pr(t, keeps - 0.2, keeps + 0.2)}>
            {[...Array(10)].map((_, i) => (
              <Drop key={i} t={t} x={960 + Math.cos(t * 0.8 + i) * 100} y={480 + Math.sin(t * 1.1 + i * 2) * 30} r={22} seed={i} mood="sleep" />
            ))}
          </g>
        )}
        {j1 > 0 && <Jar t={t} x={mix(960, 620, j1)} y={960} s={0.95 * j1} label="adrenaline" />}
        {j2 > 0 && <Jar t={t} x={mix(960, 1300, j2)} y={960} s={0.95 * j2} label="noradrenaline" />}
      </Layer>
      <Point t={t} a={med} b={book - 0.2} x={1060} y={405} dx={400} dy={-155} s={50}>
        adrenal medulla
      </Point>
      {bk > 0 && (
        <g>
          <Book x={300} y={mix(1300, 640, bk)} s={0.95} a={-8 + sn(t, 2.5) * 3} />
        </g>
      )}
      <Pop t={t} a={cat} x={1060} y={180} s={96} c={GOLD} edge={NAVY}>
        catecholamines
      </Pop>
      <Note x={1850} y={1040}>
        not to scale
      </Note>
    </g>
  );
};

/* 4  A signal arrives along the nerves ... hormones of fight or flight. */
const NERVE: [number, number][] = [[-200, 260], [300, 330], [620, 250], [980, 330], [1220, 400]];
const S4: React.FC<T> = ({t}) => {
  const sig = wd(4, 'signal'),
    nerves = wd(4, 'nerves'),
    out = wd(4, 'out'),
    pour = wd(4, 'pour'),
    blood = wd(4, 'blood'),
    fast = wd(4, 'fast'),
    stress = wd(4, 'stress'),
    emer = wd(4, 'emergency'),
    em2 = wd(4, 'emergency', 2),
    horm = wd(4, 'hormones'),
    fight = wd(4, 'fight'),
    flight = wd(4, 'flight');
  const cutB = wd(4, 'they', 2) - 0.1,
    cutC = wd(4, 'so') - 0.1;
  const flow = (t - L(4)) * 260;
  const Stream: React.FC<{y: number; h: number; speed: number}> = ({y, h, speed}) => (
    <g>
      <path d={`M-300 ${y}Q960 ${y - 40} 2300 ${y}V${y + h}Q960 ${y + h + 30} -300 ${y + h}Z`} fill="url(#pBlood)" stroke={INK} strokeWidth={8} />
      <path d={`M-300 ${y + 16}Q960 ${y - 24} 2300 ${y + 16}`} stroke="#ffb0a0" strokeWidth={10} fill="none" opacity=".6" />
      {[...Array(14)].map((_, i) => {
        const x = ((rnd(i) * 2600 + (t - L(4)) * speed * (0.8 + 0.4 * rnd(i * 2))) % 2600) - 300;
        return <Cell key={i} x={x} y={y + 30 + rnd(i * 3) * (h - 60)} r={30 + rnd(i * 5) * 14} a={t * 40 * (rnd(i) - 0.5) + i * 30} />;
      })}
    </g>
  );
  /* A: the spark runs along the nerve, and the jars tip into the blood */
  if (t < cutB) {
    const v = fly(t, [[L(4) - 0.4, 760, 480, 1.08], [nerves, 1120, 540, 1.1], [pour, 1100, 640, 1.06], [cutB, 1060, 660, 1.04]]);
    const p = pr(t, sig, nerves, (x) => x * x),
      tip = pr(t, out - 0.1, pour, back) * 70,
      hit = nerves;
    return (
      <g>
        <Paint />
        <Place id="body" v={knock(v, t, hit, 10)} d={1}>
          <Glow x={1350} y={560} r={500} c="#ffe08a" o={0.5 + 0.4 * pr(t, hit, hit + 0.2)} />
        </Place>
        <Motes t={t} n={40} c="#ffe0d0" o={0.7} r={4} vy={-20} />
        <Layer v={knock(v, t, hit, 10)}>
          <Stream y={880} h={230} speed={260} />
          <Nerve t={t} pts={NERVE} p={p} />
          <g transform="translate(1320 520)">
            <Gland open={1} s={2.1} t={t} />
          </g>
          <Glow x={1290} y={480} r={260} c="#fff27a" o={(1 - pr(t, hit, hit + 0.6)) * (t > hit ? 1 : 0)} />
          <Jar t={t} x={1120} y={830} s={0.82} label="adrenaline" tip={-tip} fill={1 - pr(t, pour, blood + 0.4) * 0.7} />
          <Jar t={t} x={1520} y={830} s={0.82} label="noradrenaline" tip={tip} fill={1 - pr(t, pour, blood + 0.4) * 0.7} />
          {t > pour - 0.1 &&
            [...Array(26)].map((_, i) => {
              const d = t - pour - (i % 13) * 0.07,
                side = i < 13 ? -1 : 1;
              if (d < 0) return null;
              const x0 = side < 0 ? 1030 : 1610,
                fx = x0 + side * 40 + d * (side * 60 - 140) - Math.max(0, d - 0.6) * 520,
                fy = Math.min(960 + rnd(i) * 80, 640 + d * 300 + 500 * d * d);
              return <Drop key={i} t={t} x={fx} y={fy} r={24} seed={i} a={side * 10} />;
            })}
        </Layer>
        <Point t={t} a={sig + 0.1} b={pour} x={300} y={330} dx={0} dy={-150} s={46}>
          nerve
        </Point>
        <Point t={t} a={blood} x={400} y={940} dx={-40} dy={-200} s={46}>
          blood
        </Point>
      </g>
    );
  }
  /* B: riding the stream: they come fast, past stress and emergency */
  if (t < cutC) {
    const x = (t - cutB) * 1500;
    const v = fly(t, [[cutB, 960, 560, 1.06], [cutC, 960, 600, 1.12]]);
    return (
      <g>
        <Paint />
        <Roll id="body" x={x * 0.5} v={v} d={0.6} />
        <Motes t={t} n={40} c="#ffe0d0" o={0.7} r={4} vx={-300} vy={0} />
        <Layer v={v}>
          <Stream y={700} h={340} speed={1400} />
          {[...Array(9)].map((_, i) => (
            <Drop key={i} t={t} x={260 + i * 170 + sn(t, 1.1, i * 0.2) * 30} y={820 + (i % 3) * 70 + sn(t, 0.7, i * 0.3) * 20} r={36} seed={i} a={-14} />
          ))}
          <Streaks t={t} n={20} v={2600} c="#ffe6d0" o={0.55} y0={720} y1={1020} h={7} />
          {[
            [stress, 'STRESS', '#7c5cd6'],
            [emer, 'EMERGENCY', '#d2382f'],
          ].map(([w, s, c], i) => {
            const d = t - (w as number) + 0.9;
            if (d < 0 || d > 2.4) return null;
            return <RoadSign key={i} t={t} x={2200 - d * 1150} y={720} s={0.9} text={s as string} c={c as string} />;
          })}
        </Layer>
        <Pop t={t} a={fast} b={stress - 0.3} x={500} y={170} s={100} c="#fffaf0" edge={CORAL}>
          FAST
        </Pop>
      </g>
    );
  }
  /* C: emergency hormones get their sirens; a fork: FIGHT or FLIGHT */
  const v = fly(t, [[cutC, 900, 640, 1.25], [horm, 960, 600, 1.12], [fight - 0.3, 960, 560, 1.0], [LE(4) + 0.6, 960, 560, 0.97]]);
  const siren = pr(t, em2 - 0.2, em2 + 0.3, back),
    split = pr(t, fight - 0.1, flight + 0.6, eio);
  return (
    <g>
      <Paint />
      <Place id="body" v={{cx: 900, cy: 560, z: 1.2}} d={1}>
        <Glow x={960} y={500} r={600} c={siren > 0 ? '#ff9a8a' : '#ffe0c0'} o={0.4 + 0.25 * Math.max(0, Math.sin(t * 9)) * siren} />
      </Place>
      <Motes t={t} n={40} c="#ffe0d0" o={0.7} r={4} vy={-20} />
      <Layer v={v}>
        <path d="M-300 800Q600 780 900 820Q1100 780 1500 620Q1800 520 2300 500V700Q1700 720 1400 860Q1700 1000 2300 1040V1300H-300Z" fill="url(#pBlood)" stroke={INK} strokeWidth={8} />
        {[...Array(8)].map((_, i) => {
          const up = i % 2 === 0,
            bx = 300 + i * 120 + (t - cutC) * 45,
            k = split,
            x = mix(bx, 1500 + i * 60, k),
            y = mix(900 + (i % 3) * 40, up ? 640 - i * 10 : 940 + i * 8, k);
          return <Drop key={i} t={t} x={x} y={y - Math.abs(Math.sin(t * 6 + i * 0.8)) * 18 * (1 - k)} r={60} seed={i} siren={siren} a={k * (up ? -18 : 10) + Math.sin(t * 6 + i * 0.8) * 6 * (1 - k)} />;
        })}
        <RoadSign t={t} x={1440} y={700} s={0.8 * popIn(t, fight - 0.15)} text="FIGHT" c="#d2382f" />
        <RoadSign t={t} x={1700} y={1000} s={0.8 * popIn(t, flight - 0.15)} text="FLIGHT" c="#2f6fd6" />
      </Layer>
      <Pop t={t} a={horm - 0.3} b={fight - 0.2} x={960} y={230} s={104} c="#fffaf0" edge="#d2382f">
        emergency hormones
      </Pop>
    </g>
  );
};

/* 5  Now every change makes sense ... they achieve very little. */
const S5: React.FC<T> = ({t}) => {
  const heart = wd(5, 'heart'),
    faster = wd(5, 'faster'),
    harder = wd(5, 'harder'),
    breath = wd(5, 'breathing'),
    pupils = wd(5, 'pupils'),
    wide = wd(5, 'wide'),
    raised = wd(5, 'raised'),
    cat = wd(5, 'cat'),
    bigger = wd(5, 'bigger'),
    tanvi = wd(5, 'tanvi'),
    little = wd(5, 'little');
  const cutB = pupils - 0.35,
    cutC = raised - 0.4,
    cutD = tanvi - 0.25;
  /* A: in the forest she meets her tiger: heart and breath speed up */
  if (t < cutB) {
    const v = fly(t, [[L(5) - 0.4, 1000, 600, 1.18], [heart, 900, 620, 1.25], [breath, 840, 580, 1.3], [cutB, 820, 560, 1.34]]);
    const X = 760,
      fy = 1030,
      gh = 720,
      [hx, hy] = at('tanvi_think', X, fy, gh, 270, 600),
      [mx, my] = at('tanvi_think', X, fy, gh, 200, 290),
      rate = t < heart ? 1.2 : t < faster ? 1.8 : 2.8,
      big = 1 + 0.35 * pr(t, harder - 0.2, harder + 0.3, back);
    return (
      <g>
        <Paint />
        <Place id="jungle" v={v} d={1}>
          <Tiger t={t} x={1280} y={1010} gh={720} lx={-0.8} seed={0.5} />
          <Kid t={t} id="tanvi_think" x={X} y={fy} gh={gh} mood="worry" lx={0.9} ly={0} />
          <Heart t={t} x={hx} y={hy} r={36 * big * popIn(t, heart - 0.2)} rate={rate} mood="shock" />
          <Pulse t={t} x={hx} y={hy} r={80 * big} rate={rate} o={pr(t, heart, heart + 0.3)} />
          {t > breath &&
            [0, 1, 2, 3, 4, 5].map((i) => {
              const q = ((t - breath) * 1.6 + i / 6) % 1;
              return <circle key={i} cx={mx + 30 + q * 160} cy={my + 10 - q * 40 + sn(t, 0.5, i) * 8} r={10 + q * 26} fill="#ffffff" opacity={0.75 * (1 - q)} />;
            })}
        </Place>
        <Motes t={t} n={30} c="#fff3c0" o={0.6} r={3.5} />
        <Pop t={t} a={faster} b={breath - 0.1} x={1420} y={130} s={86} c="#ff8a7a" edge={NAVY}>
          faster, harder
        </Pop>
        <Pop t={t} a={breath + 0.4} b={cutB} x={1420} y={130} s={86} c="#bfe9ff" edge={NAVY}>
          in out in out
        </Pop>
      </g>
    );
  }
  /* B: one eye, very close: the pupil opens wide */
  if (t < cutC) {
    const op = pr(t, wide - 0.35, wide + 0.15, back);
    return (
      <g>
        <Paint />
        <Place id="jungle" v={{cx: 1300, cy: 520, z: 1.5}} d={1} />
        <rect width={1920} height={1080} fill="#fff8e8" opacity={0.3} />
        <Motes t={t} n={30} c="#fff3c0" o={0.6} r={3.5} />
        <g transform={`translate(960 560) scale(${1 + pr(t, cutB, cutC) * 0.08})`}>
          <BigEye t={t} x={0} y={0} r={250} open={op} lx={0.1} />
        </g>
        <Pop t={t} a={wide} x={960} y={950} s={90} c="#fffaf0" edge={NAVY}>
          more light in
        </Pop>
      </g>
    );
  }
  /* C: the raised hairs have a plan: the cat looks bigger */
  if (t < cutD) {
    const v = fly(t, [[cutC, 1200, 640, 1.3], [cat, 1150, 620, 1.2], [bigger, 1100, 560, 1.06], [cutD, 1100, 560, 1.04]]);
    const pf = 0.12 * pr(t, raised, raised + 0.6) * (1 + 0.3 * sn(t, 0.25)) + 0.88 * pr(t, bigger - 0.6, bigger + 0.1, back);
    return (
      <g>
        <Paint />
        <Place id="jungle" v={knock(v, t, bigger, 12)} d={1}>
          <Tiger t={t} x={1350} y={1020} gh={720} puff={pf} lx={-0.4} ly={-0.2} seed={0.5} wide={pf} />
          <Kid t={t} id="tanvi_think" x={680} y={1040} gh={640} mood={pf > 0.5 ? 'shock' : 'calm'} lx={0.9} />
        </Place>
        <Motes t={t} n={30} c="#fff3c0" o={0.6} r={3.5} />
        <Pop t={t} a={bigger} b={cutD} x={1300} y={150} s={110} c={GOLD} edge={NAVY}>
          BIGGER!
        </Pop>
      </g>
    );
  }
  /* D: and on Tanvi... a ruler says almost nothing has changed */
  const v = fly(t, [[cutD, 700, 560, 1.12], [LE(5) + 0.6, 720, 580, 1.2]]);
  const X = 720,
    fy = 1800,
    gh = 1500,
    [ax, ay] = at('tanvi_think', X, fy, gh, 142, 356),
    [bx, by] = at('tanvi_think', X, fy, gh, 127, 446);
  return (
    <g>
      <Paint />
      <Place id="jungle" v={{cx: 600, cy: 560, z: 1.4}} d={1} />
      <rect width={1920} height={1080} fill="#fff8e8" opacity={0.18} />
      <Motes t={t} n={30} c="#fff3c0" o={0.6} r={3.5} />
      <Layer v={v}>
        <Kid t={t} id="tanvi_think" x={X} y={fy} gh={gh} mood={t > little - 0.4 ? 'sly' : 'calm'} lx={-0.6} ly={0.7} />
        {[...Array(9)].map((_, i) => {
          const q = i / 8,
            a = popIn(t, tanvi + i * 0.08, 0.25);
          const x = mix(ax, bx, q) - 3,
            y = mix(ay, by, q);
          return <path key={i} d={`M${x} ${y}l${-15 * a} ${-6 * a}`} stroke="#1d1820" strokeWidth={3.5} strokeLinecap="round" />;
        })}
        <g opacity={popIn(t, wd(5, 'achieve') - 0.2)}>
          <Tape x={bx - 330} y={(ay + by) / 2} l={280} />
        </g>
      </Layer>
      <Pop t={t} a={wd(5, 'very') - 0.1} x={1450} y={300} s={100} c="#fffaf0" edge={NAVY}>
        +0.0 cm
      </Pop>
    </g>
  );
};

/* 6  Then comes the fuel ... packing a lunch for a sprint. */
const S6: React.FC<T> = ({t}) => {
  const fuel = wd(6, 'fuel'),
    gly = wd(6, 'glycogen'),
    broken = wd(6, 'broken'),
    gluc = wd(6, 'glucose'),
    floods = wd(6, 'floods'),
    fats = wd(6, 'fats'),
    prot = wd(6, 'proteins'),
    br2 = wd(6, 'broken', 2),
    packing = wd(6, 'packing'),
    lunch = wd(6, 'lunch'),
    sprint = wd(6, 'sprint');
  const cutB = fats - 0.15,
    cutC = packing - 0.5;
  /* A: a long chain of stored glycogen snaps into glucose, which floods the lanes */
  if (t < cutB) {
    const v = knock(fly(t, [[L(6) - 0.4, 960, 600, 1.0], [gly, 960, 640, 1.12], [broken, 960, 680, 1.18], [floods, 900, 720, 1.1], [cutB, 860, 720, 1.08]]), t, broken, 14);
    const brk = pr(t, broken - 0.05, broken + 0.3, eo),
      fl = pr(t, floods - 0.3, floods + 1.2, eio);
    const fly2 = (i: number): [number, number] => {
      const [gx, gy] = GLY[i],
        lane = i % 4,
        tx = 150 + rnd(i * 7) * 1500 + (t - floods) * 160,
        ty = 900 + lane * 48;
      const p = cl(fl * 1.3 - rnd(i) * 0.3);
      return [mix(gx + (rnd(i) - 0.5) * 40 * brk, (tx - 560) / 1.05, p), mix(gy + (rnd(i * 3) - 0.5) * 40 * brk, (ty - 780) / 1.05, p) - Math.sin(p * Math.PI) * 160];
    };
    return (
      <g>
        <Paint />
        <Place id="track" v={v} d={1}>
          <path d={`M-200 1080L-200 ${1000 - fl * 120}Q400 ${960 - fl * 150} 1100 ${1000 - fl * 100}L2200 1080Z`} fill="#e8434a" opacity={0.72 * fl} stroke={INK} strokeWidth={6} />
          <Glycogen t={t} x={560} y={780} s={1.05} brk={brk} fly={fly2} />
        </Place>
        <Motes t={t} n={24} c="#ffffff" o={0.5} r={3} />
        <Point t={t} a={gly} b={broken} x={760} y={720} dx={-60} dy={-200} s={48}>
          glycogen
        </Point>
        <Point t={t} a={gluc} b={cutB} x={1200} y={760} dx={60} dy={-220} s={48}>
          glucose
        </Point>
        <Poof t={t} a={broken} x={960} y={760} r={170} c="#fff3d0" n={9} />
      </g>
    );
  }
  /* B: fats and proteins come apart too */
  if (t < cutC) {
    const v = fly(t, [[cutB, 1300, 560, 1.2], [cutC, 1380, 560, 1.28]]);
    const b1 = pr(t, fats + 0.3, fats + 0.7, eo),
      b2 = pr(t, br2 - 0.1, br2 + 0.3, eo);
    return (
      <g>
        <Paint />
        <Place id="track" v={v} d={1}>
          <g transform="translate(1080 780)">
            {[...Array(9)].map((_, i) => {
              const a = (i / 9) * 6.28,
                r = 40 + b1 * 220 * (0.6 + rnd(i));
              return (
                <g key={i} transform={`translate(${Math.cos(a) * r * (i ? 1 : 0)} ${Math.sin(a) * r * 0.5 * (i ? 1 : 0) - b1 * 60 * Math.sin(b1 * Math.PI)})`}>
                  <ellipse rx={44} ry={36} fill="#ffe27a" stroke={INK} strokeWidth={5} />
                  <ellipse cx={-14} cy={-12} rx={12} ry={7} fill="#fff" opacity=".7" />
                </g>
              );
            })}
          </g>
          <g transform="translate(1600 760)">
            {[...Array(8)].map((_, i) => {
              const x = (i - 3.5) * 70,
                y = Math.sin(i * 1.2) * 40;
              return (
                <g key={i}>
                  {i > 0 && b2 < 0.1 && <path d={`M${(i - 4.5) * 70} ${Math.sin((i - 1) * 1.2) * 40}L${x} ${y}`} stroke={INK} strokeWidth={10} />}
                  <circle cx={x + (rnd(i) - 0.5) * 300 * b2} cy={y + (rnd(i * 2) - 0.5) * 240 * b2 - b2 * 40} r={30} fill={['#7c5cd6', '#2f9aa0', '#f2668b', '#5b6fd6'][i % 4]} stroke={INK} strokeWidth={5} />
                </g>
              );
            })}
          </g>
        </Place>
        <Motes t={t} n={24} c="#ffffff" o={0.5} r={3} />
        <Tag t={t} a={fats} x={1000} y={540} s={50} c="#c8901a">
          fats
        </Tag>
        <Tag t={t} a={prot} x={1560} y={540} s={50} c="#7c5cd6">
          proteins
        </Tag>
      </g>
    );
  }
  /* C: the body packs a lunch: a steel tiffin, then off it goes */
  const v = knock(fly(t, [[cutC, 860, 760, 1.5], [lunch, 880, 740, 1.45], [sprint, 1000, 700, 1.2], [LE(6) + 0.6, 1300, 660, 1.1]]), t, lunch + 0.1, 8);
  const open = 1 - pr(t, lunch - 0.05, lunch + 0.15, back),
    full = pr(t, packing, lunch, lin),
    go = pr(t, sprint, sprint + 1.3, ei);
  return (
    <g>
      <Paint />
      <Place id="track" v={v} d={1}>
        <g transform={`translate(${880 + go * 1100} 1000)`}>
          <path d="M-170 10L-150 -14H170L150 10Z" fill="#ffffff" opacity=".9" />
          <Tiffin t={t} x={0} y={0} s={1.0} open={t < lunch ? 1 : open} full={full} />
        </g>
        {t < lunch &&
          [...Array(5)].map((_, i) => {
            const d = t - packing - i * 0.12;
            if (d < 0 || d > 0.6) return null;
            const p = d / 0.6;
            return <Glucose key={i} t={t} x={mix(560 + i * 70, 860 + i * 20, p)} y={mix(1000, 760, p) - Math.sin(p * Math.PI) * 220} r={26} a={p * 200} seed={i} />;
          })}
        {go > 0 && <Poof t={t} a={sprint} x={880} y={1000} r={160} c="#ffd8c0" />}
      </Place>
      {go > 0 && <Streaks t={t} n={14} v={3200} c="#fff" o={0.6 * go} y0={700} y1={1000} h={8} />}
      <Pop t={t} a={sprint} x={960} y={200} s={110} c={GOLD} edge={NAVY}>
        GO!
      </Pop>
    </g>
  );
};

/* 7  And here is the surprise ... wrong kind of question. */
const S7: React.FC<T> = ({t}) => {
  const sur = wd(7, 'surprise'),
    not = wd(7, 'not'),
    most = wd(7, 'most'),
    room = wd(7, 'room'),
    heart = wd(7, 'heart'),
    air = wd(7, 'air'),
    eyes = wd(7, 'eyes'),
    sugar = wd(7, 'sugar'),
    prep2 = wd(7, 'prepared', 2),
    wrong = wd(7, 'wrong'),
    qn = wd(7, 'question');
  const cutB = not - 0.6,
    cutC = wd(7, 'strong') - 0.15;
  const sx = 860,
    fy = 1040,
    gh = 760,
    d = deskOf(sx, fy, gh);
  /* A: low and close: she is not falling apart */
  if (t < cutB) {
    const v = fly(t, [[L(7) - 0.4, 980, 640, 1.42], [sur, 960, 620, 1.38], [cutB, 940, 610, 1.34]]);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v}>
          <Seat t={t} pose="tanvi_panic" sx={sx} fy={fy} gh={gh} mood="worry" lx={0.6} ly={-0.4} wob={1} />
        </Hall>
        <Pop t={t} a={sur - 0.1} x={1450} y={170} s={110} c={GOLD} edge={NAVY}>
          surprise!
        </Pop>
      </g>
    );
  }
  /* B and C: the camera cranes up; she glows; a trophy rises; four badges */
  const v = t < cutC ? fly(t, [[cutB, 940, 700, 1.3], [most, 920, 620, 1.12], [cutC, 900, 560, 1.04]]) : fly(t, [[cutC, 920, 600, 1.06], [prep2 - 0.2, 940, 620, 1.1], [qn, 1000, 640, 1.16], [LE(7) + 0.6, 1020, 650, 1.18]]);
  const tro = pr(t, most - 0.1, room, back),
    shoe = pr(t, wrong - 0.2, wrong + 0.35, eio),
    pose: Pose = t > prep2 ? 'tanvi_fight' : t > not ? 'tanvi_write' : 'tanvi_panic',
    [cx, cy] = chestOf('tanvi_write', sx, fy, gh);
  const B: [number, 'heart' | 'lungs' | 'eye' | 'sugar', number, number][] = [
    [heart, 'heart', 440, 500],
    [air, 'lungs', 600, 280],
    [eyes, 'eye', 1180, 280],
    [sugar, 'sugar', 1340, 500],
  ];
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        <Glow x={cx} y={cy - 80} r={520} c="#ffe58a" o={pr(t, not, not + 0.6) * 0.9} />
        <Seat t={t} pose={pose} sx={sx} fy={fy} gh={gh} mood={t > qn ? 'shock' : t > not ? 'happy2' : 'calm'} lx={t > qn ? 0.9 : 0.3} ly={pose === 'tanvi_write' ? 0.4 : -0.2} wob={pose === 'tanvi_panic' ? 1 : 0} pencil={0} />
        {tro > 0 && (
          <g>
            <Glow x={d.x + d.w + 150} y={fy - 260} r={360} c="#fff3b0" o={tro} />
            <Trophy t={t} x={d.x + d.w + 160} y={fy} s={0.9 * tro} shoe={shoe} />
          </g>
        )}
        {t > cutC &&
          B.map(([a, k, x, y], i) => {
            const s = popIn(t, a - 0.15, 0.4) * (1 - pr(t, prep2 - 0.3, prep2 + 0.1, ei));
            return s <= 0 ? null : (
              <g key={i}>
                <path d={`M${mix(x, cx, 0.5)} ${mix(y, cy - 60, 0.5)}L${x} ${y}`} stroke="#fff3b0" strokeWidth={8} strokeDasharray="6 16" strokeLinecap="round" opacity={s * 0.9} />
                <g transform={`translate(${x} ${y}) scale(${s})`}>
                  <Badge t={t} x={0} y={0} r={92} kind={k} />
                </g>
              </g>
            );
          })}
        {t > qn - 0.3 && (
          <g transform={`translate(${d.x + d.w * 0.78} ${d.y - 240}) scale(${popIn(t, qn - 0.3)})`}>
            <Sheet x={0} y={0} w={200} a={-4} t={t} />
          </g>
        )}
      </Hall>
      <Pop t={t} a={most} b={cutC} x={1380} y={150} s={84} c={GOLD} edge={NAVY}>
        most prepared
      </Pop>
      <Pop t={t} a={wrong + 0.1} x={1560} y={760} s={70} c="#fffaf0" edge={CORAL}>
        wrong race
      </Pop>
    </g>
  );
};

/* 8  Why can the body not tell a paper from a tiger ... matters a great deal. */
const S8: React.FC<T> = ({t}) => {
  const paper = wd(8, 'paper'),
    tiger = wd(8, 'tiger'),
    alarm = wd(8, 'alarm'),
    old = wd(8, 'old'),
    never = wd(8, 'never'),
    read = wd(8, 'read'),
    does = wd(8, 'does'),
    matters = wd(8, 'matters'),
    deal = wd(8, 'deal');
  const cutB = alarm - 0.6,
    cutC = does - 0.3;
  const Plinth: React.FC<{x: number; y: number; w: number; label: string}> = ({x, y, w, label}) => (
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <ellipse cx={x} cy={y + 4} rx={w * 0.65} ry={18} fill="#5a2c0a" opacity=".2" stroke="none" />
      <rect x={x - w / 2} y={y - 200} width={w} height={200} fill="#f3e6cc" />
      <rect x={x - w / 2 - 16} y={y - 222} width={w + 32} height={30} fill="#fff6e2" />
      <rect x={x - w / 2} y={y - 200} width={w * 0.18} height={200} fill="#e2d0ae" />
      <rect x={x - 90} y={y - 140} width={180} height={64} rx={8} fill="#c8902e" />
      <text x={x} y={y - 94} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#fffaf0" stroke="none">
        {label}
      </text>
    </g>
  );
  /* A: two exhibits side by side; to the body they look the same */
  if (t < cutB) {
    const v = fly(t, [[L(8) - 0.4, 820, 600, 1.15], [paper, 760, 620, 1.2], [tiger, 980, 620, 1.2], [cutB, 1040, 600, 1.16]]);
    const s1 = pr(t, paper - 0.2, paper + 0.3),
      s2 = pr(t, tiger - 0.2, tiger + 0.3);
    return (
      <g>
        <Paint />
        <Place id="museum" v={v} d={1}>
          <Plinth x={640} y={1000} w={300} label="PAPER" />
          <Plinth x={1250} y={1000} w={420} label="TIGER" />
          <g transform={`translate(640 ${620 + sn(t, 2.5) * 8}) rotate(${sn(t, 3.1) * 3})`}>
            <Sheet x={0} y={0} w={240} t={t} />
          </g>
          <Tiger t={t} x={1250} y={780} gh={520} lx={-0.6} ly={0.2} seed={0.9} />
          <g style={{mixBlendMode: 'screen'}}>
            <polygon points={`560,-60 720,-60 820,800 460,800`} fill="#fff3c0" opacity={0.35 * s1} />
            <polygon points={`1150,-60 1350,-60 1520,800 980,800`} fill="#fff3c0" opacity={0.35 * s2} />
          </g>
          {[
            [640, 390, paper],
            [1250, 330, tiger],
          ].map(([x, y, a], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${popIn(t, (a as number) + 0.1)}) rotate(${sn(t, 0.25) * 6})`}>
              <circle r={62} fill="#d2382f" stroke="#fffaf0" strokeWidth={8} />
              <text textAnchor="middle" y={34} fontFamily={fontFamily} fontWeight={800} fontSize={96} fill="#fffaf0">
                !
              </text>
            </g>
          ))}
        </Place>
        <Motes t={t} n={30} c="#fff3c0" o={0.6} r={3.5} />
        <Pop t={t} a={tiger + 0.3} x={950} y={105} s={80} c="#fffaf0" edge={NAVY}>
          same alarm
        </Pop>
      </g>
    );
  }
  /* B: the alarm itself: an ancient bell that cannot read */
  if (t < cutC) {
    const v = fly(t, [[cutB, 1000, 600, 1.2], [alarm, 1300, 560, 1.35], [never, 1330, 580, 1.45], [cutC, 1330, 580, 1.5]]);
    const ring = t > read ? Math.sin((t - read) * 30) * 8 * Math.exp(-(t - read) * 2) : 0;
    const bk = popIn(t, never - 0.2, 0.5);
    return (
      <g>
        <Paint />
        <Place id="museum" v={knock(v, t, read, 10)} d={1}>
          <g transform={`rotate(${ring} 1838 430)`}>
            <BellFace t={t} x={1800} y={590} s={1.1} mood={t > read ? 'alarm' : t > never + 0.4 ? 'puzzled' : t > alarm ? 'calm' : 'sleep'} />
          </g>
          {t < alarm + 0.6 && t > alarm - 0.6 && <Poof t={t} a={alarm} x={1800} y={500} r={170} c="#efe2c8" />}
          {bk > 0 && (
            <g transform={`translate(1530 ${mix(1100, 640, bk)}) rotate(${12 + sn(t, 2) * 4})`}>
              <Book x={0} y={0} s={0.8} />
            </g>
          )}
          {t > read &&
            [0, 1, 2].map((i) => {
              const q = ((t - read) * 1.5 + i / 3) % 1;
              return <path key={i} d={`M${1660 - q * 160} ${470 - q * 60}q${-30 - q * 40} ${90 + q * 30} 0 ${180 + q * 60}`} stroke="#ffd23a" strokeWidth={12 * (1 - q)} fill="none" strokeLinecap="round" />;
            })}
          <g transform={`translate(1380 860) scale(${popIn(t, old - 0.1)}) rotate(-3)`} stroke={INK} strokeWidth={4}>
            <rect x={-140} y={-50} width={280} height={100} rx={10} fill="#fffaf0" />
            <text textAnchor="middle" y={-6} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY} stroke="none">
              ALARM
            </text>
            <text textAnchor="middle" y={36} fontFamily={fontFamily} fontWeight={700} fontSize={30} fill="#8a6a3a" stroke="none">
              very, very old
            </text>
          </g>
        </Place>
        <Motes t={t} n={30} c="#fff3c0" o={0.6} r={3.5} />
      </g>
    );
  }
  /* C: it asks one thing, and stamps the paper: YES */
  const v = knock(fly(t, [[cutC, 1175, 600, 1.15], [matters, 1175, 620, 1.18], [LE(8) + 0.6, 1175, 620, 1.2]]), t, matters, 16);
  const st = pr(t, matters - 0.1, matters + 0.1, ei),
    ring = t > matters ? Math.sin((t - matters) * 34) * 10 * Math.exp(-(t - matters) * 1.6) : 0;
  return (
    <g>
      <Paint />
      <Place id="museum" v={v} d={1}>
        <g transform={`rotate(${ring} 1838 430)`}>
          <BellFace t={t} x={1800} y={590} s={1.1} mood={t > matters ? 'alarm' : 'puzzled'} />
        </g>
        <g transform={`translate(1050 ${mix(1300, 640, pr(t, cutC, cutC + 0.6, eo))}) rotate(${-4 + sn(t, 3) * 1.5})`}>
          <Sheet x={0} y={0} w={480} t={t} stamp={st} />
        </g>
        {t > matters &&
          [0, 1, 2].map((i) => {
            const q = ((t - matters) * 1.6 + i / 3) % 1;
            return <path key={i} d={`M${1660 - q * 160} ${470 - q * 60}q${-30 - q * 40} ${90 + q * 30} 0 ${180 + q * 60}`} stroke="#ffd23a" strokeWidth={12 * (1 - q)} fill="none" strokeLinecap="round" />;
          })}
      </Place>
      <Motes t={t} n={30} c="#fff3c0" o={0.6} r={3.5} />
      <Bubble t={t} a={does} b={matters + 0.2} x={1420} y={260} s={64} tail={[90, 120]}>
        matter?
      </Bubble>
      <Pop t={t} a={deal - 0.2} x={1380} y={980} s={90} c={GOLD} edge={NAVY}>
        a great deal
      </Pop>
    </g>
  );
};

/* 9  So Tanvi fights the feeling ... The tiger does not sit. */
const S9: React.FC<T> = ({t}) => {
  const calm = wd(9, 'calm'),
    calm2 = wd(9, 'calm', 2),
    works = wd(9, 'works'),
    telling = wd(9, 'telling'),
    sit = wd(9, 'sit'),
    tiger2 = wd(9, 'tiger', 2),
    not = wd(9, 'not'),
    sit2 = wd(9, 'sit', 2);
  const cutB = works - 0.3,
    cutC = tiger2 - 0.35;
  /* A: eyes shut, "calm down"; with each one the tiger behind her grows */
  if (t < cutB) {
    const v = fly(t, [[L(9) - 0.4, 860, 560, 1.16], [calm2, 900, 540, 1.24], [cutB, 920, 540, 1.27]]);
    const g = 700 * (1 + 0.18 * popIn(t, calm + 0.3) + 0.22 * popIn(t, calm2 + 0.3));
    return (
      <g>
        <Paint />
        <Hall t={t} v={v}>
          <Tiger t={t} x={1440} y={1010} gh={g} lx={-0.6} ly={0.3} seed={0.7} />
          <Seat t={t} pose="tanvi_panic" sx={620} fy={1040} gh={800} mood="worry" shut={t > calm - 0.2 ? 1 : 0} wob={1} />
          <Bubble t={t} a={calm} b={calm2 - 0.1} x={960} y={330} s={56} tail={[-230, 100]}>
            calm down
          </Bubble>
          <Bubble t={t} a={calm2} b={cutB} x={990} y={320} s={64} tail={[-260, 110]}>
            CALM DOWN!
          </Bubble>
        </Hall>
      </g>
    );
  }
  /* B: a sign that says SIT; the tiger reads it with interest */
  if (t < cutC) {
    const v = fly(t, [[cutB, 1160, 640, 1.3], [sit, 1100, 620, 1.22], [cutC, 1080, 620, 1.2]]);
    const s = pr(t, telling - 0.2, sit, back);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v}>
          <Tiger t={t} x={1180} y={1000} gh={820} lx={-0.4} ly={0.7 * s} a={-8 * s + sn(t, 1.5) * 2 * s} seed={0.7} />
          <SignStick t={t} x={640} y={mix(1300, 640, s)} s={1.1} text="SIT" a={-6} />
        </Hall>
      </g>
    );
  }
  /* C: it does not sit. It bounces over the desks; papers fly */
  const v = fly(t, [[cutC, 960, 600, 1.08], [LE(9) + 0.6, 960, 600, 1.02]]);
  const q = pr(t, cutC, LE(9) + 0.7, lin),
    hop = Math.abs(Math.sin(q * Math.PI * 3)),
    tx = mix(1700, 300, q);
  return (
    <g>
      <Paint />
      <Hall t={t} v={knock(v, t, not, 8)}>
        <SignStick t={t} x={1500} y={760} s={0.9} text="SIT" a={20} />
        <Tiger t={t} x={tx} y={1010 - hop * 380} gh={760} pose="leap" happy a={mix(-12, 12, hop)} shadow={0} seed={0.2} />
        <ellipse cx={tx} cy={1012} rx={260 * (1 - hop * 0.5)} ry={26} fill="#5a2c0a" opacity={0.2} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <FlyPaper key={i} t={t} a={cutC + 0.3 + (i % 3) * 0.33} x0={mix(1700, 300, (0.3 + (i % 3) * 0.33) / 1.6) + i * 20} y0={900} vx={(rnd(i) - 0.5) * 600} vy={-700 - rnd(i * 2) * 300} seed={i} />
        ))}
      </Hall>
      <Pop t={t} a={sit2 - 0.1} x={960} y={170} s={110} c={GOLD} edge={NAVY}>
        nope
      </Pop>
    </g>
  );
};

/* 10  Then she tells herself the opposite ... they did it again. */
const Board: React.FC<{t: number; x: number; y: number; bars: [number, number][]; titles: string[]; legend?: number; crowd?: number; told?: number}> = ({t, x, y, bars, titles, legend = 0, crowd = 0, told = 0}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={0} cy={430} rx={560} ry={26} fill="#5a2c0a" opacity=".2" stroke="none" />
    <path d="M-420 430L-360 -260M420 430L360 -260" stroke="#8a4a1a" strokeWidth={22} strokeLinecap="round" />
    <rect x={-500} y={-300} width={1000} height={600} rx={20} fill="url(#pWood)" />
    <rect x={-470} y={-270} width={940} height={540} rx={10} fill="#fffaf0" />
    <path d="M-440 200H440" stroke={NAVY} strokeWidth={6} />
    <rect x={-470} y={204} width={940} height={66} fill="#fffaf0" stroke="none" />
    {titles.map((s, i) => (
      <text key={i} x={-230 + i * 460} y={-200} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={NAVY} stroke="none">
        {s}
      </text>
    ))}
    {bars.map(([g, k], i) => {
      const cx = -230 + Math.floor(i / 2) * 460 + (i % 2 ? 80 : -80),
        h = g * k;
      return (
        <g key={i}>
          <rect x={cx - 60} y={200 - h} width={120} height={h} rx={8} fill={i % 2 ? 'url(#pGold)' : '#b8c2d0'} />
          {crowd > 0 &&
            (i < 2 || k > 0.01) &&
            [-1, 0, 1].map((j) => (
              <g key={j} transform={`translate(${cx + j * 42} ${200 - h - 60 - (j === 0 ? 26 : 0) - Math.abs(sn(t, 0.9, i * 0.31 + j * 0.17)) * 10 * (h < 5 ? 1 : 0)}) scale(${crowd * 1.75})`} stroke={INK} strokeWidth={3}>
                <rect x={-17} y={-22} width={34} height={44} rx={4} fill={i % 2 && told > 0.5 ? '#fff3c0' : '#eef1f5'} />
                <circle cx={-6} cy={-4} r={2.6} fill={INK} stroke="none" />
                <circle cx={6} cy={-4} r={2.6} fill={INK} stroke="none" />
                <path d={i % 2 && told > 0.5 ? 'M-7 6Q0 13 7 6' : 'M-6 8H6'} fill="none" strokeLinecap="round" />
              </g>
            ))}
          
        </g>
      );
    })}
    {legend > 0 && (
      <g opacity={legend} stroke="none">
        <rect x={-300} y={222} width={44} height={36} rx={6} fill="#b8c2d0" stroke={INK} strokeWidth={4} />
        <text x={-244} y={254} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>
          not told
        </text>
        <rect x={60} y={222} width={44} height={36} rx={6} fill="url(#pGold)" stroke={INK} strokeWidth={4} />
        <text x={116} y={254} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>
          told: it helps
        </text>
      </g>
    )}
  </g>
);
/** the library painting is a little dark: skylight and a warm haze */
const LibLight: React.FC<T> = ({t}) => (
  <g>
    <rect width={1920} height={1080} fill="#fff4dc" opacity={0.2} />
    <g style={{mixBlendMode: 'screen'}}>
      <polygon points="700,-40 1220,-40 1480,1100 460,1100" fill="#fff0c0" opacity={0.16 + 0.03 * sn(t, 6)} />
    </g>
  </g>
);
const S10: React.FC<T> = ({t}) => {
  const opp = wd(10, 'opposite'),
    fear = wd(10, 'fear'),
    fuel = wd(10, 'fuel'),
    study = wd(10, 'study'),
    practice = wd(10, 'practice'),
    told = wd(10, 'told'),
    scored = wd(10, 'scored'),
    maths = wd(10, 'maths'),
    months = wd(10, 'months'),
    later = wd(10, 'later'),
    exam2 = wd(10, 'exam', 2),
    again = wd(10, 'again');
  const cutB = study - 0.6,
    cutC = months - 0.2;
  /* A: fear flips over: fuel */
  if (t < cutB) {
    const v = fly(t, [[L(10) - 0.4, 1000, 600, 1.12], [fuel, 1080, 600, 1.2], [cutB, 1100, 600, 1.22]]);
    const flipped = t > opp;
    return (
      <g>
        <Paint />
        <Place id="library" v={v} d={1} />
        <LibLight t={t} />
        <Layer v={v}>
          <Glow x={1360} y={480} r={520} c="#ffd080" o={pr(t, fuel, fuel + 0.5) * 0.9} />
          <Kid t={t} id="tanvi_think" x={760} y={1040} gh={760} mood={t > fuel ? 'happy2' : t > fear ? 'sly' : 'calm'} lx={flipped ? 0.8 : -0.6} flip={flipped} />
          <FlipCard t={t} f={fuel} x={1360} y={480} a="FEAR" b="FUEL" s={popIn(t, fear - 0.6, 0.4)} />
          <Sparks t={t} n={t > fuel ? 7 : 0} x={1060} y={300} w={600} h={360} />
          {t < fear && (
            <g transform={`translate(1360 ${480 + sn(t, 2.5) * 6}) rotate(${pr(t, opp - 0.2, opp + 0.4, back) * 180})`} opacity={1 - pr(t, fear - 0.7, fear - 0.4)}>
              <Bubble t={t} a={L(10) - 0.2} b={fear} x={0} y={0} s={70} tail={[-140, 90]}>
                calm down
              </Bubble>
            </g>
          )}
        </Layer>
        <Motes t={t} n={34} c="#ffe2a6" o={0.55} r={3.4} />
      </g>
    );
  }
  /* B and C: a real study, drawn as a chart: practice test, then the real exam months later */
  const v = t < cutC ? fly(t, [[cutB, 820, 560, 1.1], [scored, 900, 580, 1.18], [cutC, 920, 580, 1.18]]) : fly(t, [[cutC, 1100, 560, 1.16], [exam2, 1180, 580, 1.2], [LE(10) + 0.6, 1200, 580, 1.2]]);
  const b1 = pr(t, scored - 0.3, wd(10, 'higher') + 0.2, back),
    b2 = pr(t, exam2, again + 0.1, back),
    stack = popIn(t, practice - 0.2, 0.45);
  return (
    <g>
      <Paint />
      <Place id="library" v={v} d={1} />
      <LibLight t={t} />
      <Layer v={v}>
        <Board
          t={t}
          x={1020}
          y={560}
          titles={['PRACTICE TEST', b2 > 0 ? 'REAL EXAM' : '']}
          legend={pr(t, wd(10, 'some') - 0.2, told + 0.2)}
          crowd={popIn(t, wd(10, 'students') - 0.1, 0.4)}
          told={pr(t, told, told + 0.3)}
          bars={[
            [150, b1],
            [240, b1],
            [150, b2],
            [240, b2],
          ]}
        />
        {stack > 0 &&
          [0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${470 - i * 10} ${980 - i * 18}) scale(${stack}) rotate(${-8 + i * 6})`}>
              <Sheet x={0} y={0} w={130} t={t} title="TEST" />
            </g>
          ))}
        {t < cutC && <Kid t={t} id="tanvi_think" x={260} y={1050} gh={700} mood={t > scored ? 'happy2' : 'calm'} lx={0.9} ly={-0.2} />}
        <Calendar t={t} x={1700} y={830} s={0.8 * popIn(t, months - 0.2)} text={t > later ? 'MONTH 3' : 'MONTH 1'} flip={pr(t, months, later)} />
      </Layer>
      <Motes t={t} n={34} c="#ffe2a6" o={0.55} r={3.4} />
      <Tag t={t} a={study} b={practice - 0.1} x={960} y={110} s={52} c={NAVY}>
        a real study, 2010
      </Tag>
      <Bubble t={t} a={told} b={scored} x={1330} y={150} s={50} tail={[-100, 70]}>
        a racing heart helps
      </Bubble>
      <Tag t={t} a={maths} b={cutC + 0.3} x={1250} y={180} s={50} c="#c8901a">
        higher in maths
      </Tag>
      <Note x={1880} y={1050}>
        not the real scores
      </Note>
    </g>
  );
};

/* 11  So Tanvi chooses fight ... paying attention. */
const Q3 = ['Which', 'gas', 'is', 'NOT', 'a', 'noble', 'gas?'];
const S11: React.FC<T> = ({t}) => {
  const chooses = wd(11, 'chooses'),
    fight = wd(11, 'fight'),
    pencil = wd(11, 'pencil'),
    find = wd(11, 'find'),
    word = wd(11, 'word'),
    missed = wd(11, 'missed'),
    fuel = wd(11, 'fuel'),
    brain = wd(11, 'brain'),
    att = wd(11, 'attention');
  const cutB = wd(11, 'her') - 0.15,
    cutC = wd(11, 'all') - 0.2;
  const sx = 720,
    fy = 1040,
    gh = 820;
  /* A: low and side-on: the pencil, raised like a sword; the tiger as her ally */
  if (t < cutB) {
    const v = fly(t, [[L(11) - 0.4, 830, 760, 1.4], [fight, 885, 640, 1.22], [cutB, 900, 600, 1.16]]);
    const pose: Pose = t > chooses + 0.2 ? 'tanvi_fight' : 'tanvi_panic';
    return (
      <g>
        <Paint />
        <Hall t={t} v={v}>
          <Glow x={900} y={400} r={700} c="#ffe08a" o={pr(t, fight, fight + 0.4) * 0.8} />
          <Tiger t={t} x={330} y={1000} gh={820} lx={0.9} ly={-0.3} seed={0.4} />
          <Seat t={t} pose={pose} sx={sx} fy={fy} gh={gh} mood={pose === 'tanvi_fight' ? 'sly' : 'worry'} lx={0.9} ly={-0.3} pencil={popIn(t, pencil - 0.15)} />
          <Twinkle t={t} x={400} y={560} a={fight} s={1.2} />
        </Hall>
        <Pop t={t} a={fight - 0.05} x={1340} y={220} s={120} c={GOLD} edge={NAVY}>
          FIGHT
        </Pop>
      </g>
    );
  }
  /* B: the paper, close: her wide-awake eyes find the word she missed */
  if (t < cutC) {
    const v = fly(t, [[cutB, 960, 560, 1.0], [word, 980, 520, 1.12], [missed, 960, 520, 1.18], [cutC, 960, 520, 1.2]]);
    const scan = pr(t, find, word, eio),
      g = pr(t, word - 0.1, missed + 0.1, eio);
    return (
      <g>
        <Paint />
        <Place id="hall" v={{cx: 960, cy: 620, z: 1.45}} d={1}>
          <ClockHands x={1462} y={432} r={40} h={9} m={0} t={t} />
          <Shafts t={t} />
        </Place>
        <rect width={1920} height={1080} fill="#fff6e0" opacity={0.3} />
        <Motes t={t} n={30} c="#fff0c0" o={0.6} r={4} />
        <Layer v={v}>
          <g transform="translate(960 700) rotate(-3)">
            <Sheet x={0} y={0} w={1000} t={t} q3={Q3} hi={3} glow={g} />
          </g>
          <g transform={`translate(${mix(520, 1130, scan)} ${600 + sn(t, 0.4) * 6}) rotate(-10) scale(${1 - pr(t, missed - 0.35, missed - 0.05, ei)})`}>
            <circle r={110} fill="#bfe9ff" fillOpacity=".25" stroke={NAVY} strokeWidth={16} />
            <path d="M78 78L170 170" stroke={NAVY} strokeWidth={34} strokeLinecap="round" />
            <path d="M-50 -60A80 80 0 0 1 20 -90" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />
          </g>
        </Layer>
        <Sparks t={t} n={t > missed ? 8 : 0} x={900} y={420} w={500} h={200} c="#fff3b0" />
      </g>
    );
  }
  /* C: all that fuel reaches a brain that is paying attention */
  const v = fly(t, [[cutC, 820, 520, 1.25], [brain, 800, 500, 1.2], [LE(11) + 0.6, 790, 490, 1.18]]);
  const [cx, cy] = chestOf('tanvi_fight', sx, fy, gh),
    bx = cx - 80,
    by = 200,
    lit = pr(t, brain - 0.2, brain + 0.2);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        <Tiger t={t} x={330} y={1000} gh={820} lx={0.9} ly={-0.8} seed={0.4} happy={t > att} />
        <Seat t={t} pose="tanvi_fight" sx={sx} fy={fy} gh={gh} mood="sly" lx={0.9} ly={-0.3} pencil={1} />
        {t > fuel - 0.2 &&
          [...Array(12)].map((_, i) => {
            const q = ((t - fuel) * 0.9 + i / 12) % 1;
            if (t - fuel + 0.2 < i * 0.05) return null;
            return <Drop key={i} t={t} x={(1 - q) * (1 - q) * cx + 2 * q * (1 - q) * (cx - 380) + q * q * bx + Math.sin(q * 6 + i) * 14} y={(1 - q) * (1 - q) * cy + 2 * q * (1 - q) * ((cy + by) / 2) + q * q * (by + 60)} r={22} seed={i} />;
          })}
        <Brain t={t} x={bx} y={by + 20} s={0.8 * popIn(t, fuel - 0.3)} on={lit} />
      </Hall>
      <Pop t={t} a={att - 0.1} x={1320} y={200} s={92} c={GOLD} edge={NAVY}>
        lights on
      </Pop>
    </g>
  );
};

/* 12  One honest thing ... tell an adult you trust. */
const S12: React.FC<T> = ({t}) => {
  const tiger = wd(12, 'tiger'),
    leave = wd(12, 'leave'),
    adr = wd(12, 'adrenaline'),
    minutes = wd(12, 'minutes'),
    cleared = wd(12, 'cleared'),
    alarm = wd(12, 'alarm'),
    every = wd(12, 'every'),
    weeks = wd(12, 'weeks'),
    diff = wd(12, 'different'),
    tell = wd(12, 'tell'),
    trust = wd(12, 'trust');
  const cutB = adr - 0.3,
    cutC = alarm - 0.4,
    cutD = diff - 0.3;
  /* A: a tiger is meant to leave: it bounds off through the arches */
  if (t < cutB) {
    const v = fly(t, [[L(12) - 0.4, 900, 620, 1.1], [leave, 1000, 600, 1.08], [cutB, 1060, 590, 1.08]]);
    const q = pr(t, leave - 0.5, cutB + 0.6, lin),
      hop = Math.abs(Math.sin(q * Math.PI * 4)) * (q > 0 ? 1 : 0),
      sc = mix(1, 0.45, q);
    return (
      <g>
        <Paint />
        <Place id="corridor" v={v} d={1}>
          {q <= 0 ? (
            <Tiger t={t} x={1040} y={1000} gh={700} lx={-0.6} seed={0.3} />
          ) : (
            <Tiger t={t} x={mix(1040, 1500, q)} y={mix(1000, 820, q) - hop * 120 * sc} gh={700 * sc} pose="leap" flip happy shadow={0} />
          )}
          <Kid t={t} id="tanvi_smile" x={480} y={1040} gh={780} mood="happy2" lx={0.8} />
        </Place>
        <Motes t={t} n={30} c="#fff3c0" o={0.5} r={3.4} />
      </g>
    );
  }
  /* B: adrenaline works for minutes, then it is cleared away */
  if (t < cutC) {
    const v = fly(t, [[cutB, 760, 560, 1.18], [cleared, 720, 560, 1.22], [cutC, 700, 560, 1.24]]);
    const m = pr(t, minutes - 0.4, cleared + 0.4, eio) * 25,
      gone = pr(t, cleared, cleared + 0.8, eio);
    return (
      <g>
        <Paint />
        <Place id="corridor" v={v} d={1}>
          <Kid t={t} id="tanvi_think" x={520} y={1040} gh={760} mood="calm" lx={0.8} ly={-0.4} />
          {[...Array(12)].map((_, i) => {
            const s = 1 - cl(gone * 1.6 - rnd(i) * 0.6);
            return s <= 0 ? null : <Drop key={i} t={t} x={300 + rnd(i) * 600 + sn(t, 3 + i, i * 0.1) * 30} y={300 + rnd(i * 3) * 450 + sn(t, 2.4, i * 0.3) * 20} r={26 * s} seed={i} mood={t > minutes ? 'sleep' : 'go'} />;
          })}
          {[...Array(12)].map((_, i) => (
            <Poof key={i} t={t} a={cleared + rnd(i) * 0.5} x={300 + rnd(i) * 600} y={300 + rnd(i * 3) * 450} r={40} n={6} c="#fff3e0" seed={i} />
          ))}
          <g transform={`translate(1150 400) scale(${popIn(t, adr)})`}>
            <ClockHands x={0} y={0} r={170} h={10} m={m} t={t} />
            <path d={`M0 0L0 -150A150 150 0 ${m > 30 ? 1 : 0} 1 ${Math.sin((m / 60) * 6.283) * 150} ${-Math.cos((m / 60) * 6.283) * 150}Z`} fill="#ffcf5a" opacity=".45" />
          </g>
        </Place>
        <Motes t={t} n={30} c="#fff3c0" o={0.5} r={3.4} />
        <Tag t={t} a={minutes} x={1150} y={660} s={52} c={NAVY}>
          minutes
        </Tag>
      </g>
    );
  }
  /* C: an alarm that rings every day for weeks */
  if (t < cutD) {
    const v = fly(t, [[cutC, 960, 560, 1.15], [cutD, 960, 560, 1.2]]);
    const rows = 4,
      cols = 7;
    return (
      <g>
        <Paint />
        <Place id="corridor" v={{cx: 700, cy: 560, z: 1.3}} d={1} />
        <rect width={1920} height={1080} fill="#fff8ee" opacity={0.25} />
        <Motes t={t} n={30} c="#fff3c0" o={0.5} r={3.4} />
        <Layer v={v}>
          <g transform="translate(960 560)" stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <rect x={-560} y={-380} width={1120} height={760} rx={30} fill="#fffaf0" />
            <rect x={-560} y={-380} width={1120} height={120} rx={30} fill="#7c5cd6" />
            <rect x={-560} y={-300} width={1120} height={40} fill="#7c5cd6" stroke="none" />
            <path d="M-560 -260H560" />
            <text x={0} y={-298} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill="#fff" stroke="none">
              4 WEEKS
            </text>
            {[...Array(rows * cols)].map((_, i) => {
              const r = Math.floor(i / cols),
                c = i % cols,
                x = -480 + c * 160,
                y = -200 + r * 140,
                s = popIn(t, every - 0.2 + i * ((weeks - every + 0.6) / (rows * cols)), 0.25),
                sh = t > every + i * 0.05 ? Math.sin(t * 40 + i) * 6 : 0;
              return (
                <g key={i}>
                  <rect x={x - 70} y={y - 10} width={140} height={128} rx={12} fill="#f1ead9" strokeWidth={3} />
                  <g transform={`translate(${x} ${y + 60}) rotate(${sh}) scale(${s})`}>
                    <path d="M-30 20Q-30 -36 0 -36Q30 -36 30 20H38V30H-38V20Z" fill="url(#pGold)" strokeWidth={4} />
                    <circle cy={36} r={8} fill="#c8902e" strokeWidth={3} />
                  </g>
                </g>
              );
            })}
          </g>
        </Layer>
      </g>
    );
  }
  /* D: down the corridor, a warm open door: tell an adult you trust */
  const v = fly(t, [[cutD, 760, 600, 1.1], [tell, 520, 600, 1.3], [LE(12) + 0.6, 440, 600, 1.42]]);
  const door = pr(t, tell - 0.3, trust, eio),
    walk = pr(t, cutD + 0.3, LE(12) + 0.6, lin);
  return (
    <g>
      <Paint />
      <Place id="corridor" v={v} d={1}>
        <g style={{mixBlendMode: 'screen'}}>
          <Glow x={333} y={600} r={260 + door * 160} c="#ffd27a" o={0.5 + door * 0.5} />
          <polygon points={`250,690 420,690 ${560 + door * 200},1100 ${120 - door * 200},1100`} fill="#fff1c0" opacity={door * 0.5} />
        </g>
        <Heart t={t} x={333} y={520} r={44 * door} rate={1} mood="happy" />
        <Kid t={t} id="tanvi_think" x={900 - walk * 70} y={1050} gh={720} mood={t > tell ? 'happy2' : 'calm'} lx={-0.8} ly={0.1 * walk} />
      </Place>
      <Motes t={t} n={30} c="#fff3c0" o={0.5} r={3.4} />
      <Tag t={t} a={tell} x={800} y={900} s={54} c={NAVY}>
        an adult you trust
      </Tag>
    </g>
  );
};

/* 13  At twelve, the bell rings ... borrow a pencil. */
const S13: React.FC<T> = ({t}) => {
  const bell = wd(13, 'bell'),
    hands = wd(13, 'hands'),
    steady = wd(13, 'steady'),
    heart = wd(13, 'heart'),
    slow = wd(13, 'slow'),
    boy = wd(13, 'boy'),
    pens = wd(13, 'pens'),
    borrow = wd(13, 'borrow'),
    pencil = wd(13, 'pencil');
  const cutB = hands - 0.4;
  /* A: the clock tower strikes twelve; birds lift off the gulmohar */
  if (t < cutB) {
    const v = fly(t, [[L(13) - 0.4, 700, 300, 1.55], [bell, 760, 320, 1.5], [cutB, 800, 360, 1.4]]);
    return (
      <g>
        <Paint />
        <Place id="lawn" v={knock(v, t, bell, 6)} d={1}>
          <ClockHands x={765} y={195} r={27} h={12} m={0} t={t} />
          {t > bell &&
            [0, 1, 2].map((i) => {
              const q = ((t - bell) * 0.9 + i / 3) % 1;
              return <circle key={i} cx={765} cy={195} r={40 + q * 420} fill="none" stroke="#fffaf0" strokeWidth={10 * (1 - q)} opacity={1 - q} />;
            })}
          {[...Array(7)].map((_, i) => {
            const d = t - bell - i * 0.1;
            if (d < 0) return null;
            const x = 1350 + i * 40 + d * (180 + i * 30),
              y = 380 - d * (160 + i * 20),
              f = Math.sin(t * 18 + i) * 14;
            return <path key={i} d={`M${x - 22} ${y + f}Q${x - 10} ${y - 6} ${x} ${y}Q${x + 10} ${y - 6} ${x + 22} ${y + f}`} stroke="#3a3a4a" strokeWidth={5} fill="none" strokeLinecap="round" />;
          })}
        </Place>
        <Motes t={t} n={26} c="#ffffff" o={0.5} r={3} />
        <Pop t={t} a={wd(13, 'twelve')} x={1280} y={170} s={110} c={GOLD} edge={NAVY}>
          12:00
        </Pop>
      </g>
    );
  }
  /* B and C: out on the lawn; steady hands, a slow heart; three pens and a request */
  const v = fly(t, [[cutB, 1000, 600, 1.08], [heart, 820, 560, 1.32], [boy, 1000, 640, 1.2], [LE(13) + 0.6, 1040, 640, 1.22]]);
  const X = 760,
    fy = 1040,
    gh = 820,
    [hx, hy] = at('tanvi_smile', X, fy, gh, 400, 600),
    pin = pr(t, boy - 0.2, pens + 0.2, back),
    give = pr(t, pencil, pencil + 0.6, eio);
  return (
    <g>
      <Paint />
      <Place id="lawn" v={v} d={1}>
        <ClockHands x={765} y={195} r={27} h={12} m={2} t={t} />
        {t < boy && <Tiger t={t} x={mix(1300, 1760, pr(t, cutB, boy, lin))} y={760 - Math.abs(Math.sin((t - cutB) * 3)) * 40} gh={200} pose="leap" flip happy shadow={0} />}
        {[...Array(10)].map((_, i) => {
          const q = ((t - cutB) * 0.12 + rnd(i)) % 1;
          return <ellipse key={i} cx={300 + rnd(i * 3) * 1400 + sn(t, 2 + rnd(i), i * 0.2) * 40} cy={-40 + q * 1150} rx={11} ry={7} fill="#f0532e" opacity={0.85} transform={`rotate(${t * 90 + i * 40} ${300 + rnd(i * 3) * 1400} ${-40 + q * 1150})`} />;
        })}
        <Kid t={t} id="tanvi_smile" x={X} y={fy} gh={gh} mood={t > borrow ? 'laugh' : 'happy2'} lx={t > boy ? 0.9 : 0} />
        <Heart t={t} x={hx} y={hy} r={34 * popIn(t, heart - 0.2)} rate={t > slow ? 0.9 : 1.4} mood="happy" />
        <g transform={`translate(${mix(2200, 1430, pin)} ${640 + sn(t, 1.3) * 6}) rotate(-20)`}>
          {[0, 1, 2].map((j) => (
            <Pen key={j} x={50 + j * 8} y={j * 26 - 30} l={260} a={180 + (j - 1) * 8} c={['#2f6fd6', '#d2382f', '#1f9a6a'][j]} />
          ))}
          <path d="M120 -60Q220 -40 300 -80L320 40Q220 60 130 40Z" fill="url(#pNavy)" stroke={INK} strokeWidth={5} />
          <path d="M100 -64L132 -70L140 46L104 44Z" fill="#fffaf0" stroke={INK} strokeWidth={4} />
          <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
            <rect x={-10} y={-52} width={116} height={92} rx={34} fill="#c98a5a" />
            <path d="M8 -20H40M4 4H38M10 26H40" stroke="#8a5530" strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d="M30 -52Q0 -62 -14 -40Q-6 -26 20 -30Z" fill="#d89a68" />
          </g>
        </g>
        {give > 0 && <Pencil x={mix(hx + 80, 1380, give)} y={mix(hy - 60, 640, give) - Math.sin(give * Math.PI) * 160} l={200} a={give * 360} />}
      </Place>
      <Motes t={t} n={26} c="#ffffff" o={0.5} r={3} />
      <Bubble t={t} a={borrow - 0.2} b={LE(13) + 1} x={1440} y={420} s={54} tail={[40, 110]}>
        pencil, please?
      </Bubble>
      <Tag t={t} a={steady} b={heart} x={420} y={180} s={52} c="#3fae6a">
        steady
      </Tag>
    </g>
  );
};

/* 14  Next week is physics ... The tiger is here. */
const S14: React.FC<T> = ({t}) => {
  const week = wd(14, 'week'),
    phys = wd(14, 'physics'),
    nine = wd(14, 'nine'),
    turns = wd(14, 'turns'),
    heart = wd(14, 'heart'),
    pound = wd(14, 'pound'),
    smiles = wd(14, 'smiles'),
    good = wd(14, 'good'),
    tiger = wd(14, 'tiger'),
    here = wd(14, 'here');
  const cutB = turns - 0.6,
    cutC = smiles - 0.45;
  /* A: a week later: the calendar, the clock at nine */
  if (t < cutB) {
    const v = fly(t, [[L(14) - 0.4, 1250, 520, 1.3], [nine, 1380, 460, 1.48], [cutB, 1380, 450, 1.52]]);
    return (
      <g>
        <Paint />
        <Place id="hall" v={v} d={1}>
          <ClockHands x={1462} y={432} r={40} h={8} m={50 + pr(t, L(14), nine + 0.1, eio) * 10} t={t} />
          <Shafts t={t} />
          <Calendar t={t} x={1000} y={560} s={0.95 * popIn(t, week - 0.3)} text={t > phys ? 'PHYSICS' : 'MON'} flip={pr(t, week, phys)} top="#2f6fd6" />
        </Place>
        <Motes t={t} n={34} c="#fff0c0" o={0.55} r={3.2} />
        <Pop t={t} a={week - 0.1} b={cutB} x={1000} y={170} s={90} c="#fffaf0" edge={NAVY}>
          next week
        </Pop>
      </g>
    );
  }
  /* B: she turns over the paper; her heart begins to pound */
  if (t < cutC) {
    const v = knock(fly(t, [[cutB, 960, 560, 1.06], [pound, 960, 560, 1.14], [cutC, 960, 560, 1.16]]), t, pound, 8);
    const f = pr(t, turns, wd(14, 'paper'), eio),
      sx = Math.abs(Math.cos(f * Math.PI));
    return (
      <g>
        <Paint />
        <Place id="hall" v={{cx: 960, cy: 640, z: 1.42}} d={1}>
          <ClockHands x={1462} y={432} r={40} h={9} m={1} t={t} />
          <Shafts t={t} />
        </Place>
        <rect width={1920} height={1080} fill="#fff6e0" opacity={0.28} />
        <Motes t={t} n={30} c="#fff0c0" o={0.6} r={4} />
        <Layer v={v}>
          <g transform={`translate(860 600) rotate(-4) scale(${sx + 0.001} 1)`}>
            {f < 0.5 ? (
              <g>
                <rect x={-340} y={-440} width={680} height={884} rx={14} fill="#f6f0e2" stroke={INK} strokeWidth={6} />
                <path d="M-300 -400L300 400M300 -400L-300 400" stroke="#e6dcc6" strokeWidth={8} />
              </g>
            ) : (
              <Sheet x={0} y={0} w={680} t={t} title="PHYSICS" />
            )}
          </g>
          <Heart t={t} x={1460} y={600} r={130 * popIn(t, heart - 0.2)} rate={t > pound ? 2.6 : 1.6} mood="shock" />
          <Pulse t={t} x={1460} y={600} r={240} rate={2.6} o={pr(t, pound - 0.3, pound)} />
        </Layer>
      </g>
    );
  }
  /* C: she smiles. Good. The tiger is here. */
  const v = fly(t, [[cutC, 1060, 600, 1.3], [good, 980, 600, 1.2], [here, 940, 600, 1.12], [here + 4, 960, 590, 1.08], [here + 8, 960, 580, 1.06]]);
  const sx = 860,
    fy = 1040,
    gh = 820,
    d = deskOf(sx, fy, gh);
  const lp = pr(t, tiger - 0.35, here + 0.05, lin),
    landed = t > here + 0.05;
  return (
    <g>
      <Paint />
      <Hall t={t} v={knock(v, t, here + 0.05, 10)} h={9} m={2 + (t - smiles) / 60}>
        <Glow x={900} y={560} r={800} c="#ffe8a0" o={0.5} />
        {landed && <Tiger t={t} x={1520} y={1010} gh={820} lx={-0.8} happy={t > here + 0.9 && t < here + 2.4} seed={0.6} />}
        <Kid t={t} id="tanvi_smile" x={sx + 40} y={fy} gh={gh} mood={t > good ? 'laugh' : 'happy2'} lx={t > tiger ? 0.9 : 0} />
        <Desk x={sx - 330} y={fy - 300} w={760} h={300} panel />
        <g transform={`translate(${sx + 10} ${fy - 312}) rotate(-3)`}>
          <path d="M-200 0L-150 -24H150L100 0Z" fill="#fffdf5" stroke={INK} strokeWidth={3} />
        </g>
        {lp > 0 && !landed && <Tiger t={t} x={mix(2400, 1520, lp)} y={1010 - Math.sin(lp * Math.PI) * 380} gh={820} pose="leap" happy shadow={0} />}
        <Poof t={t} a={here + 0.05} x={1520} y={1010} r={180} c="#fff1d0" n={9} />
        <Twinkle t={t} x={1520} y={700} a={here + 1.2} s={1.3} />
      </Hall>
      <Confetti t={t} a={here + 0.1} x={1100} y={420} n={70} v={1300} life={3.4} />
      <Pop t={t} a={good} b={here + 2.6} x={560} y={200} s={110} c={GOLD} edge={NAVY}>
        good.
      </Pop>
      <Recap
        t={t}
        a={LE(14) + 2.6}
        rows={['Adrenal medulla: adrenaline, noradrenaline', 'Emergency hormones: fight or flight', 'Faster heart and breath, wide pupils', 'Glycogen broken down: more blood glucose', 'That alarm can become fuel']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#ff9a6a', 960, 540]},
  {C: S4, k: 'dis'},
  {C: S5, from: ['#ffe9a8', 960, 540]},
  {C: S6, from: ['#ffffff', 960, 600]},
  {C: S7, from: ['#ffd23a', 960, 600]},
  {C: S8, k: 'zoom'},
  {C: S9, from: ['#fff3c0', 1800, 600]},
  {C: S10, from: ['#ff8a1a', 960, 540]},
  {C: S11, k: 'dis'},
  {C: S12, from: ['#fff3c0', 960, 540]},
  {C: S13, k: 'dis'},
  {C: S14, k: 'dis'},
];
