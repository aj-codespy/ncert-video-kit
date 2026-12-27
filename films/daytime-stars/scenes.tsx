// "Where Do the Stars Go at Lunchtime?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Cross, GOLD, L, LE, Motes, Place, Point, Poof, Pop, Rays, Recap, Roll, Spark, Tag, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Beam, Birds, Bubble, Cat, Clock, Dot, Field, Galaxy, Glassful, Hat, HOME, Hunter, INKY, Iris, Ladle, Lawn, MilkyBand, Paint, Petals, Plate, Ridge, Shade, Shake, Space, StarKid, Sun, Terrace, Torch, Tower, WalkBoy, Who, World, at, glass, hop, lin, pin, popIn, squash} from './cast';

type T = {t: number};
const GH = 640; // how tall the mother stands in the terrace and lawn scenes

/* the kitchen counter in front hides everybody's legs */
const Kitchen: React.FC<{t: number; v: View; out?: any; children: any; front?: any}> = ({t, v, out, children, front}) => (
  <Place id="kitchen" v={v} d={1}>
    <clipPath id="cWin">
      <rect x={412} y={186} width={1092} height={470} />
    </clipPath>
    <g clipPath="url(#cWin)">
      <Clouds t={t} y={300} n={3} c="#ffffff" o={0.55} v={18} s={0.5} />
      {out}
    </g>
    <clipPath id="cIsl">
      <rect x={-200} y={-200} width={2320} height={1190} />
    </clipPath>
    <g clipPath="url(#cIsl)">{children}</g>
    {front}
  </Place>
);

/* 0  It is lunchtime ... thousands of stars above you, right now. The loser of this bet washes the dishes. */
const S0: React.FC<T> = ({t}) => {
  const she = wd(0, 'mother') - 0.1,
    many = wd(0, 'thousands'),
    now = wd(0, 'right'),
    bet = wd(0, 'loser') - 0.25,
    wash = wd(0, 'washes') - 0.12,
    last = wd(0, 'dishes') + 0.05;
  const v = fly(t, [[0, 900, 640, 1.3], [1.7, 960, 560, 1.08], [she, 960, 560, 1.06], [many + 0.1, 1010, 400, 1.3], [bet, 1040, 380, 1.38]]);
  const bx = 800,
    by = 1030,
    hand = at('scoff', bx, by, GH, 505, 262),
    mouth = at('scoff', bx, by, GH, 188, 206);
  const per = 1.25,
    n = Math.floor(t / per),
    q = (t - n * per) / per,
    f = cl(q / 0.62),
    missed = t > many - 0.35,
    g0 = many - 0.35;
  const gx = missed ? (t < g0 + 0.75 ? mix(hand[0], mouth[0] + 6, (t - g0) / 0.75) : mouth[0] + 6 - (t - g0 - 0.75) * 260) : mix(hand[0], mouth[0], f),
    gy = missed
      ? t < g0 + 0.75
        ? mix(hand[1], mouth[1] - 100, (t - g0) / 0.75) - Math.sin(((t - g0) / 0.75) * Math.PI) * 260
        : mouth[1] - 100 - 240 * (t - g0 - 0.75) + 900 * (t - g0 - 0.75) ** 2
      : mix(hand[1], mouth[1], f) - Math.sin(f * Math.PI) * 250;
  const chew = !missed && f >= 1,
    looks: P = missed && t < g0 + 1.3 ? [0.2, -1] : t > many ? [0.5, -0.9] : chew ? [0.4, 0] : [0.5, -0.8];
  const p = pr(t, bet, bet + 0.6, ei),
    kv = knock(fly(t, [[bet, 960, 560, 1.14], [wash, 960, 580, 1.06], [LE(0) + 0.6, 1060, 640, 1.22]]), t, last + 0.42, 9);
  const gone = pr(t, wash - 0.05, wash + 0.3, ei),
    sh = pr(t, bet + 0.15, bet + 0.62, back);
  const kb: P = [980, 1262],
    khand = at('scoff', kb[0], kb[1], 800, 500, 262),
    TX = 1345,
    NP = 15,
    topY = 850 - 92 * 0.11 - NP * 92 * 0.155,
    fl = pr(t, last, last + 0.42, lin);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Terrace t={t} v={v} stars={kf(t, [[many - 0.1, 0.05], [many + 0.5, 1], [now + 0.2, 0.9], [now + 0.9, 0.3]])}>
          <Shade id={t > she ? 'sure' : 'calm'} x={1130} y={1012} gh={GH} />
          <Shade id="scoff" x={bx} y={by} gh={GH} />
          <Cat t={t} x={1515} y={722} s={0.95} lx={-0.7} ly={-1} tip={-9} mood={t > many ? 'wide' : 'calm'} />
          <Who t={t} id={t > she ? 'sure' : 'calm'} x={1130} y={1012 - hop(t, she, 34, 0.32)} gh={GH} sq={squash(t, she + 0.3)} mood={t > many ? 'happy2' : 'sly'} lx={t > many ? 0.4 : -0.8} ly={t > many ? -0.7 : 0} arm={t > she ? sn(t, 0.7) * 5 * cl(1 - (t - many) * 0.4) - (t > many ? 6 : 0) : 0} />
          <Who t={t} id="scoff" x={bx} y={by} gh={GH} sq={squash(t, g0 + 0.75, 0.08)} mood={missed && t < g0 + 1.6 && t > g0 + 0.7 ? 'shock' : chew ? 'happy2' : 'calm'} lx={looks[0]} ly={looks[1]} arm={!missed ? -14 * Math.exp(-((q - 0.03) ** 2) / 0.006) : 4 * sn(t, 2)} a={sn(t, 2.4) * 0.8} />
          {gy < 1015 && !chew && (
            <g stroke={INKY} strokeWidth={3}>
              <circle cx={gx} cy={gy} r={13} fill="#8d5cf0" />
              <circle cx={gx - 4} cy={gy - 5} r={3.4} fill="#fff" stroke="none" />
            </g>
          )}
          <Petals t={t} n={9} />
        </Terrace>
      )}
      <Pop t={t} a={many} b={bet + 0.05} x={1090} y={170} s={104} c="#ffffff" edge="#2f55c8">
        thousands of stars!
      </Pop>
      <Pop t={t} a={now} b={bet + 0.05} x={1090} y={300} s={76} c={GOLD} edge="#2f55c8">
        right now?
      </Pop>
      <Iris id="i0" x={960} y={560} p={p}>
        <Kitchen t={t} v={kv} out={<Birds t={t} x={300} y={330} n={3} s={0.6} />} front={null}>
          <Who t={t} id="calm" x={600} y={1300} gh={800} mood="sly" lx={0.9} o={gone} />
          <Tower t={t} x={TX} y={850} n={NP} w={92} when={(i) => wash + 0.12 + i * 0.05} sway={0.6 + 1.6 * squash(t, last + 0.42, 1)} mess />
          <Tower t={t} x={770} y={846} n={9} w={78} when={(i) => wash + 0.2 + i * 0.07} sway={0.4} mess />
          <Who t={t} id="scoff" x={kb[0]} y={kb[1]} gh={800} o={gone} mood={t > last + 0.4 ? 'laugh' : 'sly'} lx={0.9} ly={-0.2} arm={t > last - 0.3 ? 20 * pr(t, last - 0.1, last + 0.12) - 16 * pr(t, last - 0.4, last - 0.1) : sn(t, 1) * 4} />
          {t > wash && <Plate x={mix(khand[0], TX, fl)} y={mix(khand[1] - 16, topY, fl) - Math.sin(fl * Math.PI) * 150} w={92} a={fl < 1 ? sn(t, 1.4) * 4 + fl * 360 : squash(t, last + 0.42, 14)} />}
        </Kitchen>
        {gone < 1 && (
          <g opacity={1 - gone * gone}>
            <circle cx={960} cy={560} r={560} fill="url(#qHalo)" opacity={0.75 * sh} />
            <Shake t={t} x={960} y={600 + Math.sin(cl((t - bet - 0.55) / 0.75) * Math.PI * 5) * 46} s={1.02} gap={(1 - sh) * 900 + gone * 1100} />
          </g>
        )}
        <Pop t={t} a={bet + 0.55} b={wash + 0.1} x={960} y={230} s={130} c={GOLD} edge="#7a2f8a">
          IT IS A BET
        </Pop>
      </Iris>
    </g>
  );
};

/* a big blue curtain that sweeps across: p 0 to 1 */
const Drape: React.FC<{p: number}> = ({p}) => {
  if (p <= 0 || p >= 1) return null;
  const x = mix(2000, -3500, p);
  return (
    <g transform={`translate(${x} 0)`} stroke={INKY} strokeWidth={6}>
      {[...Array(18)].map((_, i) => (
        <path key={i} d={`M${i * 190} -20H${i * 190 + 200}Q${i * 190 + 150 + sn(p * 3, 1, i) * 40} 560 ${i * 190 + 200 - (0.5 - p) * 90} 1100H${i * 190 - (0.5 - p) * 90}Q${i * 190 - 50 + sn(p * 3, 1, i) * 40} 560 ${i * 190} -20Z`} fill="url(#qFold)" />
      ))}
    </g>
  );
};
const Moon: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 50})`} strokeLinejoin="round">
    <path d="M0 -900V-52" stroke="#a5762c" strokeWidth={5} />
    <path d="M20 -50A52 52 0 1 0 44 32A44 44 0 0 1 20 -50Z" fill="#fff3c4" stroke={INKY} strokeWidth={5} />
    <path d="M-26 -6q6 6 12 0M-24 18Q-14 26 -4 18" stroke={INKY} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);
/* the stage: things in the wings stand behind the painted curtains */
const Stage: React.FC<{t: number; v: View; children: any; back?: any}> = ({t, v, children, back: b}) => (
  <Place id="nightless" v={v} d={1}>
    <clipPath id="cSta">
      <path d="M252 -60H1668L1662 1000L1700 1200H200L262 1000Z" />
    </clipPath>
    <g clipPath="url(#cSta)">
      {b}
      <Motes t={t} n={20} c="#ffffff" o={0.8} r={4} />
      {children}
    </g>
  </Place>
);

/* 1  Easy. Everybody knows stars come out at night. So where do they go all day? Do they switch off? */
const S1: React.FC<T> = ({t}) => {
  const open = wd(1, 'stars') - 0.3,
    come = wd(1, 'come') - 0.35,
    night = wd(1, 'night'),
    so = wd(1, 'So') - 0.1,
    mid = so + 0.36,
    pull = wd(1, 'switch'),
    off = pr(t, wd(1, 'off'), wd(1, 'off') + 0.16);
  const v = fly(t, [[L(1) - 0.4, 960, 520, 1.03], [open, 1000, 470, 1.12]]),
    p = pr(t, open, open + 0.6, ei),
    v2 = fly(t, [[open, 960, 620, 1.2], [come + 0.9, 960, 570, 1.08], [so, 960, 560, 1.05]]),
    v3 = knock(fly(t, [[mid, 930, 640, 1.24], [pull - 0.3, 820, 640, 1.3], [pull + 0.3, 700, 620, 1.42], [LE(1) + 0.6, 760, 640, 1.34]]), t, wd(1, 'off'), 8);
  const crew = [0, 1, 2, 3, 4].map((i) => {
    const side = i % 2 ? 1 : -1,
      x1 = 960 + [0, 230, -230, 450, -450][i] * 0.95,
      a = come + [0, 0.12, 0.05, 0.3, 0.24][i],
      k = pr(t, a, a + 0.62, eo),
      x = mix(side > 0 ? 1830 : 90, x1, k);
    return {x, y: 985 + (i % 2) * 22, go: k < 0.97 ? 1 : 0, r: [92, 80, 80, 72, 72][i], hue: [0, 1, 2, 4, 5][i], land: a + 0.6};
  });
  const bow = Math.sin(pr(t, night + 0.05, night + 0.6) * Math.PI);
  const grab = pr(t, pull - 0.15, pull + 0.12, eo),
    tug = pr(t, wd(1, 'off') - 0.08, wd(1, 'off') + 0.06) * (1 - pr(t, wd(1, 'off') + 0.2, wd(1, 'off') + 0.7, back));
  const kid = {off};
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Terrace t={t} v={v} blur stars={0}>
          <Petals t={t} n={12} />
          <Who t={t} id="calm" x={560} y={1110} gh={660} mood="sly" lx={0.9} />
          <Who t={t} id="scoff" x={950} y={1120 - hop(t, wd(1, 'Easy'), 50, 0.34)} gh={705} mood={t > wd(1, 'Everybody') ? 'sly' : 'laugh'} lx={0.2} ly={-0.1} arm={sn(t, 0.62) * 15} a={sn(t, 1.24) * 2.4} sq={squash(t, wd(1, 'Easy') + 0.32)} />
        </Terrace>
      )}
      <Pop t={t} a={wd(1, 'Easy')} b={open + 0.1} x={1420} y={300} s={170} c={GOLD} r={-6}>
        EASY!
      </Pop>
      <Iris id="i1" x={960} y={430} p={p}>
        {t < mid && (
          <Stage
            t={t}
            v={v2}
            back={
              <g>
                <rect x={200} y={-60} width={1520} height={970} fill="url(#qNight)" opacity={0.62 * pr(t, night - 0.35, night + 0.2)} />
                <Moon x={1230} y={mix(-160, 330, pr(t, night - 0.35, night + 0.1, back))} r={88} />
              </g>
            }
          >
            {crew.map((c, i) => (
              <StarKid key={i} t={t} x={c.x} y={c.y} r={c.r} hue={c.hue} seed={i} go={c.go} kit={i === 1 ? 'bow' : i === 4 ? 'cap' : undefined} mood={c.go ? 'happy2' : 'laugh'} arms={c.go ? [-20, -20] : bow > 0.02 ? [-60, 10] : [58 + 8 * sn(t, 0.5, i * 0.2), 58 + 8 * sn(t, 0.5, i * 0.2)]} a={bow * (i % 2 ? 16 : -16)} glow={0.5 * pr(t, night - 0.3, night)} up={hop(t, c.land, 26, 0.3)} />
            ))}
          </Stage>
        )}
        {t < so + 0.2 && (
          <Pop t={t} a={come + 0.35} b={so + 0.2} x={790} y={200} s={104} c="#ffffff" edge="#4a3ac0">
            his theory
          </Pop>
        )}
        {t >= mid && (
          <Stage t={t} v={v3} back={<rect x={200} y={-60} width={1520} height={1300} fill="#8f8cf0" opacity={0.34 * off} />}>
            {/* the sign on the painted hook */}
            <g transform={`translate(558 330) rotate(${sn(t, 2.4) * 5})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
              <path d="M0 0L-80 62M0 0L80 62" fill="none" stroke="#a5762c" />
              <rect x={-128} y={60} width={256} height={96} rx={16} fill="#fff7e2" />
              <g stroke="none">
                <Txt x={0} y={126} s={52} c="#e0562f">
                  DAY OFF
                </Txt>
              </g>
            </g>
            {/* deckchair and its owner */}
            <g transform="translate(1290 985)" stroke={INKY} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
              <path d="M-118 -6L92 -150M92 -6L-60 -92" fill="none" stroke="#c98a3a" strokeWidth={14} />
              <path d="M-104 -34Q-40 -10 10 -52Q50 -92 108 -168L132 -152Q90 -60 30 -22Q-40 16 -112 -14Z" fill="#ff8a7a" />
              <path d="M-60 -22L-52 -6M-8 -42L10 -16M48 -88L70 -66M90 -140L114 -124" stroke="#fff" strokeWidth={9} />
            </g>
            <StarKid t={t} x={1300} y={968} r={74} hue={1} kit="shades" mood="calm" sit a={-28} arms={[-50, -40]} seed={11} {...kid} />
            {/* the tea table */}
            <g transform="translate(930 1000)" stroke={INKY} strokeWidth={6} strokeLinejoin="round">
              <path d="M-14 -84V0H14V-84" fill="#c98a3a" />
              <ellipse cy={-88} rx={120} ry={24} fill="#fff7e2" />
              <path d="M-30 -96Q-34 -140 0 -140Q34 -140 30 -96Z" fill="#7a5cff" />
              <path d="M30 -124Q56 -128 58 -146M-31 -128Q-56 -128 -50 -108Q-44 -98 -30 -104" fill="none" />
              <circle cy={-146} r={8} fill="#ffc93a" />
            </g>
            <StarKid t={t} x={760} y={1006} r={78} hue={2} kit="cup" mood="happy2" lx={0.7} arms={[-40, 30 + 14 * sn(t, 1.7)]} seed={12} {...kid} />
            <StarKid t={t} x={1110} y={1006} r={70} hue={5} kit="cup" mood="laugh" lx={-0.7} arms={[-30, 26 + 14 * sn(t, 1.9, 0.4)]} seed={13} {...kid} />
            {/* the painted rope is the light switch */}
            <g transform="translate(446 1000)" stroke={INKY} strokeWidth={6} strokeLinejoin="round">
              <path d="M-52 -104L-70 0H-50L-30 -104M52 -104L70 0H50L30 -104" fill="#c98a3a" />
              <rect x={-74} y={-126} width={148} height={26} rx={10} fill="#ffb14a" />
            </g>
            <StarKid t={t} x={mix(330, 448, pr(t, pull - 0.95, pull - 0.35))} y={1000 - 124 * pr(t, pull - 0.95, pull - 0.4) - hop(t, pull - 0.95, 70, 0.55)} up={grab * 62 * (1 - pr(t, wd(1, 'off') + 0.12, wd(1, 'off') + 0.35)) - tug * 14} r={92} hue={0} mood={off > 0.5 ? 'calm' : 'sly'} lx={-0.6} ly={-0.6} arms={[mix(-20, 72, grab), -30]} go={0} seed={14} off={pr(t, wd(1, 'off') + 0.5, wd(1, 'off') + 0.7)} />
          </Stage>
        )}
        <Drape p={pr(t, so, so + 0.72, lin)} />
        <Pop t={t} a={wd(1, 'off')} x={1230} y={250} s={120} c="#ffffff" edge="#4a3ac0" r={-3}>
          click!
        </Pop>
      </Iris>
    </g>
  );
};

/* 2  She switches on a torch, in the sunshine. You can hardly see it. Wait for tonight, she says. Same torch. */
const S2: React.FC<T> = ({t}) => {
  const on = wd(2, 'switches') + 0.25,
    big = wd(2, 'sunshine') - 0.35,
    hard = wd(2, 'You') - 0.05,
    shade = wd(2, 'hardly') + 0.05,
    wait = wd(2, 'Wait') - 0.15,
    same = wd(2, 'Same');
  const mx = 560,
    hand = at('beam', mx, 1010, GH, 672, 408),
    a = 6;
  const v1 = fly(t, [[L(2) - 0.4, 760, 640, 1.22], [on, 840, 640, 1.16], [big, 1040, 650, 1.1]]),
    vb = fly(t, [[big, 1100, 500, 1.1], [hard, 1160, 520, 1.2]]),
    v2 = fly(t, [[hard, 1500, 790, 1.42], [wait, 1500, 780, 1.55]]),
    v3 = fly(t, [[wait, 900, 640, 1.4], [same, 860, 600, 1.3], [LE(2) + 0.6, 800, 610, 1.48]]);
  const lens = glass(hand[0] + 34, hand[1] + 4, 0.62, a),
    lit = t > on ? 1 : 0,
    strain = t > big + 0.5;
  const cover = pr(t, shade, shade + 0.4, back),
    boyX = 1745;
  const spot = (o: number, r = 1) => (
    <g opacity={o}>
      <ellipse cx={1512} cy={836} rx={50 * r} ry={56 * r} fill="#fff3a0" opacity={0.6} />
      <ellipse cx={1512} cy={836} rx={33 * r} ry={39 * r} fill="#fffde8" />
    </g>
  );
  return (
    <g>
      <Paint />
      {t < big && (
        <Terrace t={t} v={v1} stars={0.1}>
          <Shade id="beam" x={mx} y={1010} gh={GH} />
          <Cat t={t} x={1380} y={1000} s={0.95} lx={lit ? 0.9 : -0.8} ly={-0.3} tip={6} mood={lit ? 'wide' : 'calm'} />
          <Beam id="n1" x={lens[0]} y={lens[1]} a={11} len={1510 - lens[0]} w0={22} w1={52} o={0.16 * lit} c="#fff6c0" />
          {spot(0.3 * lit)}
          <Torch t={t} x={hand[0] + 34} y={hand[1] + 4} s={0.62} a={a} on={lit} glow={0.35} mood={lit ? 'happy2' : 'calm'} />
          <Who t={t} id="beam" x={mx} y={1010} gh={GH} mood="happy2" lx={0.7} ly={0.3} a={sn(t, 3) * 0.5} sq={squash(t, on, 0.03)} />
          <Shade id="stride" x={boyX} y={1030} gh={GH} flip />
          <WalkBoy t={t} id="w2" x={mix(2100, boyX, pr(t, L(2) - 0.3, on + 0.5, eo))} y={1030} gh={GH} ph={mix(4, 0, pr(t, L(2) - 0.3, on + 0.5, eo))} flip mood="sly" lx={0.8} ly={0.3} />
          <Petals t={t} n={8} />
        </Terrace>
      )}
      {t >= big && t < hard && (
        <Terrace t={t} v={vb} blur birds={false}>
          <Petals t={t} n={8} />
          <Beam id="n2" x={1010} y={595} a={2} len={1250} w0={130} w1={330} o={0.3 + 0.06 * sn(t, 0.3)} c="#fff8d0" />
          <g transform={`translate(${strain ? Math.sin(t * 60) * 3 : 0} 0)`}>
            <Torch t={t} x={640} y={580} s={2.6} a={2} on={1} glow={0.5} mood={strain ? 'worry' : 'happy2'} lx={1} />
          </g>
          {[0, 1, 2].map((i) => {
            const q = (t * 1.3 + i * 0.33) % 1;
            return <path key={i} transform={`translate(${600 + i * 60 - q * 60} ${420 - Math.sin(q * 2.6) * 80 + q * 60}) scale(${1.5 * Math.sin(q * Math.PI)}) rotate(-20)`} d="M0-14C5-5 8 0 8 4A8 8 0 0 1-8 4C-8 0-5-5 0-14Z" fill="#8fdcff" stroke={INKY} strokeWidth={2} />;
          })}
        </Terrace>
      )}
      {t >= hard && t < wait && (
        <Terrace t={t} v={v2} birds={false}>
          <Cat t={t} x={1392} y={1000} s={0.95} lx={1} ly={-0.4} tip={8} mood="wide" paw={0.5 + 0.5 * sn(t, 0.55)} />
          <Beam id="n3" x={lens[0]} y={lens[1]} a={11} len={1510 - lens[0]} w0={22} w1={52} o={0.16} c="#fff6c0" />
          <clipPath id="cPil">
            <path d="M1460 728H1568V950H1460Z" />
          </clipPath>
          <g clipPath="url(#cPil)">
            <ellipse cx={1512} cy={836} rx={mix(10, 100, cover)} ry={mix(8, 96, cover)} fill="#7f80d0" opacity={0.8 * cl(cover)} style={{mixBlendMode: 'multiply'}} />
          </g>
          {spot(mix(0.3, 0.98, cover))}
          <Shade id="scoff" x={1705} y={1020} gh={GH} flip />
          <Who t={t} id="scoff" x={1705} y={1020} gh={GH} flip mood={cover > 0.5 ? 'shock' : 'worry'} lx={0.8} ly={0.8} arm={mix(-20, 12, cover)} a={-2} />
          <Plate x={1562} y={mix(520, 566, cover)} w={96} a={-5 + sn(t, 1.7) * 2} />
        </Terrace>
      )}
      {t >= hard && t < wait && (
        <Pop t={t} a={shade + 0.3} b={wait} x={620} y={300} s={92} c="#ffffff" edge="#2f55c8">
          there it is!
        </Pop>
      )}
      {t >= wait && (
        <Terrace t={t + pr(t, same - 1.4, LE(2) + 1, lin) * 60} v={v3} birds={false} stars={0.08}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#ffb27a" opacity={0.3 * pr(t, wait + 0.6, LE(2) + 0.6)} style={{mixBlendMode: 'multiply'}} />
          <Who t={t} id="calm" x={1270} y={1010} gh={GH} mood={t > same ? 'happy2' : 'sly'} lx={-0.9} ly={0.1} sq={squash(t, wait + 0.35, 0.05)} />
          <Who t={t} id="scoff" x={440} y={1035} gh={GH} mood="calm" lx={0.9} ly={0.1} arm={sn(t, 1.4) * 9} seed={0.17} />
          <Poof t={t} a={wait + 0.3} x={770} y={718} r={60} c="#fff" />
          <Clock t={t} x={766} y={832} r={54} h={1 + 5.4 * pr(t, wait + 0.5, LE(2) + 0.7, lin)} />
          <Torch t={t} x={770} y={mix(560, 684, pr(t, wait, wait + 0.32, (x) => x * x))} s={0.72} on={1} glow={0.6} feet mood={t > same ? 'laugh' : 'happy2'} lx={0.6} />
        </Terrace>
      )}
      <Pop t={t} a={same} x={1010} y={210} s={128} c={GOLD} edge="#7a2f8a" r={-3}>
        same torch
      </Pop>
      {t > wait && (
        <Tag t={t} a={same + 0.55} x={1010} y={335} s={48} c="#0f8f8a">
          still on
        </Tag>
      )}
    </g>
  );
};

/* 3  Stars shine with their own light, day and night. But one star fills our whole sky with light, and hides the rest. It is the Sun. */
const S3: React.FC<T> = ({t}) => {
  const own = wd(3, 'own'),
    night = wd(3, 'night') - 0.35,
    up = wd(3, 'But'),
    enter = wd(3, 'one') - 0.1,
    fills = wd(3, 'fills'),
    whole = wd(3, 'whole') - 0.25,
    hides = wd(3, 'hides'),
    it = wd(3, 'It') - 0.05;
  const v = knock(fly(t, [[L(3) - 0.4, 960, 620, 1.22], [own, 960, 560, 1.06], [enter, 960, 560, 1.03], [fills + 0.3, 1100, 560, 1.1]]), t, enter + 0.55, 18),
    drop = pr(t, night - 0.1, night + 0.35, back) * (1 - pr(t, up - 0.1, up + 0.3, ei)),
    sx = mix(2300, 1455, pr(t, enter, enter + 0.65, back)),
    flood = pr(t, fills - 0.05, whole + 0.1),
    p = pr(t, whole, whole + 0.55, ei);
  const crew = [350, 545, 745, 940, 1100];
  const v2 = fly(t, [[whole, 960, 520, 1.3], [whole + 1.1, 960, 540, 1.03], [it - 0.1, 960, 520, 1.03], [it + 0.6, 960, 480, 1.26], [LE(3) + 0.8, 960, 480, 1.3]]);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Stage
          t={t}
          v={v}
          back={
            drop > 0 && (
              <g transform={`translate(0 ${mix(-1080, 0, drop)})`}>
                <path d="M200 -60H1720V880Q1600 912 1480 884T1230 886T980 884T730 888T480 884T200 886Z" fill="url(#qNight)" stroke={INKY} strokeWidth={6} />
                <g transform="translate(0 20)">
                  <Field t={t} on={0.8} />
                </g>
                {[330, 640, 960, 1280, 1590].map((q) => (
                  <path key={q} d={`M${q} -60Q${q + 26} 400 ${q} 876`} stroke="#fff" strokeWidth={26} opacity=".08" fill="none" />
                ))}
              </g>
            )
          }
        >
          {crew.map((x, i) => (
            <StarKid key={i} t={t} x={x} y={990 + (i % 2) * 22} r={i === 4 ? 52 : 88 - (i % 2) * 8} hue={i} seed={i + 30} kit={i === 1 ? 'bow' : i === 3 ? 'shades' : undefined} glow={popIn(t, L(3) + 0.15 + i * 0.12) * (0.72 + 0.28 * Math.max(0, sn(t, 1.2, i * 0.2)))} mood={t > enter + 0.3 ? 'shock' : t > own ? 'laugh' : 'happy2'} lx={t > enter ? 0.9 : 0} arms={t > enter + 0.3 && i !== 4 ? [20, 70] : i === 4 && t > enter ? [-30, 60 + 24 * sn(t, 0.42)] : [30 + 12 * sn(t, 0.8, i * 0.2), 30 + 12 * sn(t, 0.8, i * 0.2)]} up={hop(t, enter + 0.5 + i * 0.03, 40, 0.34) + (t > own && t < enter ? Math.abs(sn(t, 0.9, i * 0.13)) * 10 : 0)} a={t > enter + 0.5 ? -7 * pr(t, enter + 0.5, fills + 0.3) : 0} />
          ))}
          {flood > 0 && (
            <g opacity={flood}>
              <rect x={-100} y={-60} width={2120} height={1200} fill="#fff7c8" opacity={0.9} />
              <circle cx={sx} cy={600} r={1500} fill="url(#qHalo)" />
              <StarKid t={t} x={1100} y={990} r={52} hue={4} arms={[-30, 60 + 24 * sn(t, 0.42)]} mood="happy2" seed={34} o={0.5} />
            </g>
          )}
          {t > enter && <Sun t={t} x={sx} y={600 - Math.abs(Math.sin((t - enter) * 7)) * 26 * (1 - pr(t, enter + 0.5, enter + 0.8))} r={250 + 60 * flood} mood={t > fills ? 'happy2' : 'calm'} lx={-0.7} arms={[-10, -20]} halo={0.6 + 0.4 * flood} />}
        </Stage>
      )}
      {t < enter && (
        <g>
          <Pop t={t} a={own} b={wd(3, 'day') - 0.05} x={960} y={190} s={104} c={GOLD} edge="#7a2f8a">
            their own light
          </Pop>
          <Pop t={t} a={wd(3, 'day')} b={night + 0.05} x={960} y={190} s={120} c="#ffffff" edge="#2f86d8">
            day
          </Pop>
          <Pop t={t} a={night + 0.15} b={up} x={960} y={190} s={120} c={GOLD} edge="#3a2f9a">
            night
          </Pop>
        </g>
      )}
      <Iris id="i3" x={1480} y={600} p={p} c="#ffffff">
        <Daylight t={t} v={v2} start={whole + 0.1} blue={pr(t, whole + 0.35, hides + 0.1)} hide={pr(t, hides - 0.1, hides + 0.7)} it={it} />
        <Point t={t} a={whole + 0.75} b={hides} x={pin(v2, AIR[1].x, AIR[1].y)[0]} y={pin(v2, AIR[1].x, AIR[1].y)[1]} dx={-235} dy={-20} s={44}>
          air
        </Point>
        <Pop t={t} a={wd(3, 'sky')} b={hides - 0.05} x={960} y={950} s={96} c="#ffffff" edge="#2f86d8">
          light everywhere
        </Pop>
        <Pop t={t} a={hides + 0.15} b={it} x={960} y={950} s={96} c="#ffffff" edge="#2f86d8">
          hidden, not gone
        </Pop>
        <Pop t={t} a={wd(3, 'Sun')} x={960} y={950} s={140} c={GOLD} edge="#a0461a">
          the Sun
        </Pop>
      </Iris>
    </g>
  );
};
/* light leaves the Sun, strikes the air and is thrown about in all directions, until the whole sky shines blue */
const AIR = [...Array(26)].map((_, i) => {
  const g = (i / 26) * Math.PI * 2 + rnd(i) * 0.2,
    r = 430 + rnd(i * 3) * 330;
  return {x: 960 + Math.cos(g) * r * 1.25, y: 470 + Math.sin(g) * r * 0.62, g};
});
const PEEK: [number, number, number, number][] = [[250, 300, 62, 1], [470, 720, 54, 4], [520, 190, 44, 2], [1420, 210, 56, 0], [1690, 420, 60, 5], [1500, 740, 50, 1], [240, 610, 40, 3]];
const Daylight: React.FC<{t: number; v: View; start: number; blue: number; hide: number; it: number}> = ({t, v, start, blue, hide, it}) => {
  const near = pr(t, it, it + 0.6);
  return (
    <Place id="glowhall" v={v} d={1}>
      <rect x={-100} y={-60} width={2120} height={1200} fill="#4aa8ff" opacity={0.92 * blue} style={{mixBlendMode: 'color'}} />
      <circle cx={960} cy={470} r={1300 * blue + 1} fill="url(#qHalo)" opacity={0.4} />
      {PEEK.map(([x, y, r, h], i) => (
        <StarKid key={i} t={t} x={x} y={y + sn(t, 2.6, i * 0.2) * 9} r={r} hue={h} seed={i + 50} legs={false} glow={0.7 * (1 - hide)} o={mix(1, 0.2, hide)} mood={hide > 0.4 ? 'worry' : 'happy2'} lx={x < 960 ? 0.7 : -0.7} arms={i === 6 ? [-20, 60 + 24 * sn(t, 0.42)] : [20 * sn(t, 1.2, i * 0.2), 20 * sn(t, 1.2, i * 0.2)]} />
      ))}
      {/* the air: small soft puffs */}
      {AIR.map((q, i) => (
        <g key={i} transform={`translate(${q.x} ${q.y + sn(t, 3, rnd(i)) * 6})`} opacity={0.9 - near * 0.5}>
          <circle r={17} fill="#fff" stroke="#7fb8ee" strokeWidth={4} />
          <circle cx={15} cy={5} r={12} fill="#fff" stroke="#7fb8ee" strokeWidth={4} />
          <circle cx={7} cy={2} r={14} fill="#fff" />
        </g>
      ))}
      {AIR.map((q, i) =>
        [0, 1, 2].map((k) => {
          const c = t - start - k * 0.5 - rnd(i * 5) * 0.4;
          if (c < 0) return null;
          const f = (c % 1.5) / 1.5,
            out = f < 0.42,
            u = out ? f / 0.42 : (f - 0.42) / 0.58,
            g2 = rnd(i * 9 + k * 4 + Math.floor(c / 1.5)) * Math.PI * 2,
            x = out ? mix(960, q.x, u) : q.x + Math.cos(g2) * 620 * u,
            y = out ? mix(470, q.y, u) : q.y + Math.sin(g2) * 430 * u,
            dx = out ? q.x - 960 : Math.cos(g2) * 620,
            dy = out ? q.y - 470 : Math.sin(g2) * 430,
            l = Math.hypot(dx, dy);
          return <path key={i + '_' + k} d={`M${x} ${y}l${(-dx / l) * 46} ${(-dy / l) * 46}`} stroke={out ? '#ffb81f' : '#2f9bff'} strokeWidth={out ? 11 : 9} strokeLinecap="round" opacity={(out ? 1 : 1 - u) * (1 - near * 0.75)} />;
        }),
      )}
      <Sun t={t} x={960} y={470} r={168} mood={t > it + 0.25 ? 'worry' : t > it ? 'shock' : 'happy2'} blush={near} arms={near > 0 ? [mix(-20, 38, near) + 4 * sn(t, 0.9) * near, mix(-20, 38, near) + 4 * sn(t, 0.9, 0.5) * near] : [-20, -20]} lx={near > 0 ? 0.5 * sn(t, 1.6) : 0} ly={near * 0.3} sq={squash(t, it, 0.05)} />
    </Place>
  );
};

/* 4  Yes, the Sun is a star. It is not the biggest, only the closest to us. And you must never look straight at it. */
const S4: React.FC<T> = ({t}) => {
  const pinT = wd(4, 'star') - 0.12,
    road = wd(4, 'It') - 0.05,
    big = wd(4, 'biggest') - 0.45,
    only = wd(4, 'only') + 0.1,
    close = wd(4, 'closest'),
    home = wd(4, 'And') - 0.05,
    never = wd(4, 'never'),
    land = never + 0.42;
  const v = knock(fly(t, [[L(4) - 0.4, 960, 480, 1.3], [pinT, 990, 510, 1.42], [road, 990, 500, 1.36]]), t, pinT, 8),
    back1 = pr(t, L(4) - 0.3, L(4) + 0.5);
  const jump = pr(t, pinT - 0.75, pinT, eo),
    badge = popIn(t, pinT, 0.25),
    fall = pr(t, pinT + 0.35, road, ei);
  const p = pr(t, road, road + 0.5, ei),
    v2 = knock(knock(fly(t, [[road, 900, 660, 1.2], [big + 0.4, 960, 560, 1.03], [only, 960, 560, 1.03], [close + 0.2, 720, 680, 1.36], [home + 0.6, 720, 690, 1.42]]), t, big + 0.45, 16), t, big + 0.8, 8),
    here = pr(t, big, big + 0.5, back) * (1 - pr(t, only, only + 0.75, ei)),
    gr = mix(16, 560, here),
    gx = mix(1330, 1420, here),
    gy = mix(652, 480, here);
  const p2 = pr(t, home, home + 0.5, ei),
    v3 = knock(fly(t, [[home, 940, 590, 1.12], [never, 980, 560, 1.05], [land, 980, 560, 1.05], [LE(4) + 0.8, 990, 550, 1.09]]), t, land, 10);
  const sx = 640,
    bx = 1060,
    finger = at('sure', sx, 1010, GH, 624, 178),
    head = at('scoff', bx, 1030, GH, 187, 128),
    f = pr(t, never - 0.05, land, lin),
    on = t >= land,
    hx = mix(finger[0], head[0], f),
    hy = mix(finger[1] - 14, head[1], f) - Math.sin(f * Math.PI) * 200,
    cloud = pr(t, wd(4, 'look'), wd(4, 'straight') + 0.35);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Place id="glowhall" v={v} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#4aa8ff" opacity={0.92 * (1 - back1)} style={{mixBlendMode: 'color'}} />
          <Rays x={960} y={470} c="#fff6c0" o={0.5} a={t * 7} />
          <Motes t={t} n={26} c="#ffffff" o={0.9} r={5} />
          <Confetti t={t} a={pinT + 0.05} x={990} y={560} n={40} v={900} />
          <Sun t={t} x={960} y={470} r={168} mood={t > pinT ? 'happy2' : 'calm'} blush={mix(1, 0.3, back1)} arms={[mix(38, -16, back1), mix(38, t > pinT ? 40 : -16, back1)]} lx={t < pinT + 0.6 ? 0.3 : 0} ly={t > pinT - 0.6 ? 0.8 : 0.2} badge={badge} sq={squash(t, pinT, 0.07)} />
          <g>
            <StarKid t={t} x={mix(1480, 1130, jump) + fall * 220} y={mix(1010, 790, jump) - Math.sin(jump * Math.PI) * 130 + fall * 330} r={76} hue={1} mood={t > pinT ? 'laugh' : 'happy2'} lx={-0.8} arms={[jump > 0.5 ? 46 : 10, -20]} seed={61} a={-8 + fall * 30} glow={0.6} />
            {t < pinT && (
              <g transform={`translate(${mix(1480, 1130, jump) - 62} ${mix(1010, 790, jump) - Math.sin(jump * Math.PI) * 130 - 158}) rotate(-20)`}>
                <rect x={-60} y={-30} width={120} height={60} rx={12} fill="#fff" stroke={INKY} strokeWidth={6} />
                <Txt x={0} y={14} s={36} c={INKY}>
                  STAR
                </Txt>
              </g>
            )}
          </g>
        </Place>
      )}
      <Pop t={t} a={wd(4, 'star')} b={road + 0.1} x={560} y={930} s={150} c={GOLD} edge="#a0461a">
        a star!
      </Pop>
      <Iris id="i4a" x={960} y={560} p={p} c="#ffffff">
        <Place id="longroad" v={v2} d={1}>
          <Clouds t={t} y={210} n={3} c="#ffffff" o={0.7} v={20} s={0.8} />
          {/* another star, far bigger, that comes close for a moment and goes back to where it belongs */}
          <g>
            <circle cx={gx} cy={gy} r={gr * 1.7} fill="url(#qWhite)" opacity={0.9} />
            <g transform={`translate(${gx} ${gy}) scale(${gr / 100}) rotate(${(1 - here) * 60})`}>
              {[...Array(20)].map((_, i) => (
                <path key={i} transform={`rotate(${i * 18 + t * 4})`} d={`M-14 -94Q-10 -${112 + (i % 2) * 8} 0 -${122 + (i % 2) * 8 + sn(t, 1.6, i * 0.3) * 3}Q10 -${112 + (i % 2) * 8} 14 -94Z`} fill={i % 2 ? '#cfe6ff' : '#8fc0ff'} stroke="#5b86d8" strokeWidth={2.4} />
              ))}
              <circle r={100} fill="#a9d4ff" stroke="#5b86d8" strokeWidth={3} />
              <circle r={100} fill="url(#qShade)" />
              <ellipse cx={-44} cy={-54} rx={20} ry={10} fill="#fff" opacity=".8" transform="rotate(-38 -44 -54)" />
              {[-1, 1].map((d) => (
                <ellipse key={d} cx={-22 + d * 48} cy={26} rx={13} ry={8} fill="#ff9fc8" opacity=".55" />
              ))}
              {gr > 60 && <Face1 t={t} />}
            </g>
          </g>
          <World x={430} y={870} r={74} c="#5bb6f2" c2="#8fd3ff" sun={-20} kind="earth" id="e4" />
          <g>
            <ellipse cx={760} cy={972} rx={170} ry={18} fill="#8d7cc8" opacity={0.35} />
            <Sun t={t} x={760 - 40 * pr(t, close - 0.3, close + 0.2)} y={780} r={172} badge={1} mood={here > 0.4 ? 'shock' : t > close ? 'happy2' : 'calm'} lx={here > 0.3 ? 0.9 : t > close - 0.2 ? -0.8 : 0.3} ly={here > 0.3 ? -0.8 : t > close - 0.2 ? 0.2 : 0} arms={[t > close - 0.2 ? -14 + 7 * sn(t, 0.7) : -30, -30]} a={t > close - 0.2 ? -7 : 0} halo={0.7} />
          </g>
          <Poof t={t} a={big + 0.45} x={1420} y={1040} r={150} c="#ffffff" n={16} />
        </Place>
        <Pop t={t} a={big + 0.45} b={only + 0.25} x={600} y={210} s={120} c="#ffffff" edge="#4a6ad8">
          bigger!
        </Pop>
        <Pop t={t} a={close} b={home + 0.05} x={960} y={190} s={112} c={GOLD} edge="#a0461a">
          just the closest
        </Pop>
        <Tag t={t} a={road + 0.6} b={home + 0.1} x={1720} y={1000} s={28} c="#6a5aa8">
          not to scale
        </Tag>
      </Iris>
      <Iris id="i4b" x={800} y={600} p={p2} c="#ffffff">
        <Terrace
          t={t}
          v={v3}
          birds={false}
          clouds={0.4}
          sky={
            <g>
              <Sun t={t} x={1560} y={190} r={92} mood={t > land ? 'worry' : 'calm'} blush={cl(cloud)} badge={1} lx={-0.7} ly={0.6} />
              <g transform={`translate(${mix(2150, 1560, cloud)} ${205 + sn(t, 2.8) * 4}) scale(1.25)`} fill="#fff" stroke="#8fb8e8" strokeWidth={5}>
                <path d="M-150 40Q-190 -10 -130 -40Q-120 -100 -50 -86Q0 -130 56 -84Q120 -96 128 -36Q180 -10 146 40Q0 64 -150 40Z" />
                <path d="M-70 10q14 -14 28 0M34 10q14 -14 28 0M-14 26q12 10 24 0" fill="none" stroke={INKY} />
              </g>
            </g>
          }
        >
          <Shade id="sure" x={sx} y={1010} gh={GH} kx={0.62} ky={0.24} o={0.42} />
          <Shade id="scoff" x={bx} y={1030} gh={GH} kx={0.62} ky={0.24} o={0.42} />
          <Cat t={t} x={850} y={1040} s={0.8} lx={on ? 0.8 : 0.3} ly={0.9} tip={6} />
          <Who t={t} id="sure" x={sx} y={1010} gh={GH} mood={on ? 'happy2' : 'calm'} lx={0.8} ly={on ? 0.9 : 0} arm={f > 0 && f < 1 ? 16 : on ? 4 * sn(t, 0.8) : 0} />
          <Who t={t} id="scoff" x={bx} y={1030} gh={GH} mood={on ? 'happy2' : 'calm'} lx={-0.5} ly={0.9} arm={on ? 6 * sn(t, 1.1) : 0} sq={squash(t, land, 0.12)} />
          <Hat x={hx} y={hy - 4} s={mix(0.5, 0.54, f)} a={on ? sn(t, 1.9) * 2 + squash(t, land, 24) : t < never - 0.05 ? sn(t, 0.5) * 8 : f * 360} />
          <Petals t={t} n={7} />
        </Terrace>
        <Pop t={t} a={never} x={860} y={120} s={118} c="#ff5a4a" edge="#ffffff">
          never look
        </Pop>
        <Pop t={t} a={wd(4, 'straight')} x={860} y={232} s={78} c="#ff5a4a" edge="#ffffff">
          straight at the Sun
        </Pop>
      </Iris>
    </g>
  );
};
const Face1: React.FC<{t: number}> = ({t}) => (
  <g transform="translate(-22 10)" stroke="#33407e" strokeLinecap="round" fill="none" strokeWidth={4}>
    {[-1, 1].map((d) => (
      <g key={d}>
        <ellipse cx={d * 26} cy={-14} rx={8} ry={11} fill="#fff" />
        <circle cx={d * 26 - 3} cy={-10 + sn(t, 2)} r={4} fill="#33407e" />
      </g>
    ))}
    <path d="M-18 20Q0 34 18 20" />
  </g>
);

/* 5  How close? A hundred and fifty million kilometres. Shrink that to one step. The next nearest star is then 160 km away. */
const S5: React.FC<T> = ({t}) => {
  const run = wd(5, 'A') - 0.1,
    shr = wd(5, 'Shrink') + 0.1,
    step = wd(5, 'one') - 0.1,
    go = wd(5, 'The') + 0.1,
    stop = wd(5, 'sixty') + 0.25;
  const k = pr(t, run, shr - 0.45, lin),
    s = 1 - 0.83 * pr(t, shr, step + 0.05),
    CX = 830,
    CY = 1046,
    at2 = (x: number, y: number): P => [CX + (x - CX) * s, CY + (y - CY) * s];
  const v = fly(t, [[L(5) - 0.4, 520, 700, 1.4], [run + 0.5, 960, 560, 1.05], [shr, 960, 560, 1.03], [step, 960, 660, 1.26], [go, 960, 670, 1.32]]);
  const boyX = mix(470, 1390, k),
    moving = t > run && t < shr - 0.45,
    sp: P = at2(270, mix(690, 960, 1 - (s - 0.17) / 0.83)),
    ep: P = at2(1560, mix(880, 985, 1 - (s - 0.17) / 0.83));
  const reach = mix(sp[0] + (boyX + 60 - 270) * s, ep[0], pr(k, 0.9, 1));
  /* the Sun, the Earth and the distance between them */
  const Apart = (
    <g>
          <g strokeLinecap="round">
            <path d={`M${sp[0]} ${at2(0, 1000)[1]}H${reach}`} stroke={INKY} strokeWidth={26 * Math.max(s, 0.5)} />
            <path d={`M${sp[0]} ${at2(0, 1000)[1]}H${reach}`} stroke={GOLD} strokeWidth={15 * Math.max(s, 0.5)} />
            {s > 0.9 && <path d={`M${sp[0]} 1000H${reach}`} stroke="#fff" strokeWidth={5} strokeDasharray="2 40" strokeDashoffset={-t * 90} />}
          </g>
          <Sun t={t} x={sp[0]} y={sp[1]} r={176 * s} badge={1} arms={[-30, 6 + 5 * sn(t, 1.1)]} mood={t > shr && t < step ? 'shock' : 'happy2'} lx={0.8} halo={0.75} />
          <World x={ep[0]} y={ep[1]} r={76 * s} c="#5bb6f2" c2="#8fd3ff" sun={186} kind="earth" id="e5" />
    </g>
  );
  const p = pr(t, go, go + 0.5, ei);
  const w = pr(t, go + 0.1, stop, (x) => mix(x, x * x * (3 - 2 * x), 0.5)),
    km = Math.round(w * 160),
    roll = w * 9200,
    done = t > stop,
    vr = fly(t, [[go, 900, 640, 1.3], [go + 0.9, 960, 580, 1.08], [stop - 0.1, 960, 580, 1.08], [stop + 0.5, 1040, 660, 1.24], [LE(5) + 1.2, 1040, 660, 1.28]]),
    X = (x: number) => x - roll,
    end = 1330 + 9200;
  const day = Math.sin(w * Math.PI * 6);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Place id="longroad" v={v} d={1}>
          <Clouds t={t} y={200} n={3} c="#ffffff" o={0.7} v={22} s={0.8} />
          <Birds t={t} x={900} y={360} n={3} s={0.7} c="#8d7cc8" />
          {s >= 0.5 && Apart}
          {t < shr + 0.1 ? (
            <WalkBoy t={t} id="w5" x={boyX} y={1010} gh={620} ph={moving ? (t - run) * 5.6 : 0} mood="laugh" lx={0.9} a={moving ? 5 : 0} />
          ) : (
            <WalkBoy t={t} id="w5" x={mix(1390, 820, pr(t, shr + 0.1, step - 0.12))} y={1022} gh={620} ph={mix(-3, 0, pr(t, shr + 0.1, step + 0.12))} flip={false} mood={t > step ? 'laugh' : 'happy2'} lx={0.4} ly={0.9} />
          )}
          {s < 0.5 && Apart}
        </Place>
      )}
      {t < shr + 0.2 && (
        <Pop t={t} a={run + 0.05} b={shr + 0.15} x={960} y={200} s={118} c="#ffffff" edge="#4a3ac0">
          {`${(Math.round(k * 150) * 1000000).toLocaleString('en-US')} km`}
        </Pop>
      )}
      <Pop t={t} a={step + 0.15} b={go + 0.25} x={1400} y={330} s={140} c={GOLD} edge="#7a2f8a">
        one step
      </Pop>
      <Tag t={t} a={L(5) + 0.7} b={go} x={1720} y={84} s={28} c="#6a5aa8">
        not to scale
      </Tag>
      {t > step && t < go + 0.3 && (
        <g>
          <Point t={t} a={step + 0.25} b={go + 0.3} x={pin(v, sp[0], sp[1])[0] - 50} y={pin(v, sp[0], sp[1])[1] - 36} dx={-200} dy={-114} s={48} c="#ffe48a">
            Sun
          </Point>
          <Point t={t} a={step + 0.4} b={go + 0.3} x={pin(v, ep[0], ep[1])[0] + 28} y={pin(v, ep[0], ep[1])[1] - 22} dx={242} dy={-104} s={48} c="#cfeaff">
            Earth
          </Point>
        </g>
      )}
      <Iris id="i5" x={920} y={700} p={p} c="#ffffff">
        <Roll id="longroad" x={roll * 0.5} v={vr} d={1} />
        <rect width={1920} height={1080} fill={day > 0 ? '#ffd0a0' : '#a9a4ff'} opacity={Math.abs(day) * 0.42} style={{mixBlendMode: 'multiply'}} />
        <g transform={`translate(960 540) scale(${vr.z}) translate(${-vr.cx} ${-vr.cy})`}>
          {/* what he passes on the way */}
          {[...Array(7)].map((_, i) => {
            const x = X(1900 + i * 1330);
            if (x < -500 || x > 2500) return null;
            return i % 3 === 0 ? (
              <g key={i} transform={`translate(${x} 912)`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
                {[0, 1, 2].map((j) => (
                  <g key={j} transform={`translate(${j * 170} 0)`}>
                    <rect x={-70} y={-150 - j * 24} width={140} height={150 + j * 24} fill={['#fff4e0', '#ffd9c8', '#e4dcff'][j]} />
                    <path d={`M34 ${-147 - j * 24}H67V-3H34Z`} fill="#6a5ac8" opacity=".18" stroke="none" />
                    <path d={`M-90 ${-146 - j * 24}L0 ${-226 - j * 24}L90 ${-146 - j * 24}Z`} fill={['#ff8a6a', '#7a5cff', '#ffb53a'][j]} />
                    <rect x={-20} y={-64} width={40} height={64} rx={18} fill="#8a5a38" />
                    <rect x={-46} y={-126 - j * 20} width={30} height={34} fill="#bfe6ff" />
                    <rect x={16} y={-126 - j * 20} width={30} height={34} fill="#bfe6ff" />
                  </g>
                ))}
              </g>
            ) : i % 3 === 1 ? (
              <g key={i} transform={`translate(${x} 912)`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
                <path d="M-14 0V-130H14V0Z" fill="#a4714a" />
                <path d="M0 -330Q-120 -300 -104 -200Q-150 -130 -60 -110H64Q150 -130 104 -204Q116 -300 0 -330Z" fill="#a9e0a0" />
                <path d="M-6 -314Q-94 -290 -84 -214Q-124 -160 -66 -134Q-50 -200 -6 -210Q-30 -270 -6 -314Z" fill="#d6f5b8" stroke="none" />
                <path d="M96 -196Q128 -138 66 -122Q20 -118 0 -122Q70 -140 96 -196Z" fill="#5fb58a" stroke="none" opacity=".6" />
              </g>
            ) : (
              <g key={i} transform={`translate(${x} 925) scale(1.2)`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
                {/* a cow that turns to look */}
                <path d="M-90 -40V0M-60 -40V0M40 -40V0M68 -40V0" stroke={INKY} strokeWidth={17} />
                <rect x={-104} y={-116} width={190} height={84} rx={36} fill="#fff" />
                <path d="M-60 -116Q-40 -70 -10 -84Q10 -104 0 -116ZM40 -34Q30 -64 62 -70Q86 -60 82 -40Z" fill="#8d5a3c" stroke="none" />
                <path d={`M-104 -90Q-134 -70 -124 ${-34 + sn(t, 0.7) * 10}`} fill="none" />
                <g transform={`translate(96 -124) rotate(${sn(t, 1.3) * 6})`}>
                  <path d="M-34 -22L-52 -34M34 -22L52 -34" strokeWidth={9} />
                  <path d="M-30 -30Q0 -44 30 -30L24 20Q0 40 -24 20Z" fill="#fff" />
                  <ellipse cy={16} rx={22} ry={14} fill="#ffb3b3" />
                  <circle cx={-12} cy={-12} r={5} fill={INKY} />
                  <circle cx={12} cy={-12} r={5} fill={INKY} />
                </g>
              </g>
            );
          })}
          {[40, 80, 120].map((m) => {
            const x = X(1330 + (m / 160) * 9200);
            return x < -200 || x > 2300 ? null : (
              <g key={m} transform={`translate(${x} 948)`} stroke={INKY} strokeWidth={6}>
                <path d="M-62 0V-92Q-62 -150 0 -150Q62 -150 62 -92V0Z" fill="#fffaf0" />
                <path d="M-62 -92Q-62 -150 0 -150Q62 -150 62 -92Z" fill={GOLD} />
                <g stroke="none">
                  <Txt x={0} y={-30} s={52} c={INKY}>
                    {m}
                  </Txt>
                </g>
              </g>
            );
          })}
          {X(end) < 2400 && (
            <g transform={`translate(${X(end)} 948)`}>
              <g stroke={INKY} strokeWidth={6}>
                <ellipse cy={2} rx={110} ry={12} fill="#8d7cc8" opacity={0.35} stroke="none" />
                <path d="M-92 0V-126Q-92 -196 0 -196Q92 -196 92 -126V0Z" fill="#fffaf0" />
                <path d="M-92 -120Q-92 -196 0 -196Q92 -196 92 -120Z" fill={GOLD} />
                <g stroke="none">
                  <Txt x={0} y={-44} s={74} c={INKY}>
                    160
                  </Txt>
                </g>
              </g>
              <StarKid t={t} x={0} y={-190} r={78} hue={1} sit kit="watch" mood={done ? 'sly' : 'calm'} lx={-0.9} ly={done ? 0.4 : 0} arms={[-20, 40 + 8 * sn(t, 0.6)]} seed={71} glow={0.9} />
            </g>
          )}
          <WalkBoy t={t} id="w6" x={mix(760, 900, pr(t, stop - 0.2, stop + 0.3))} y={1012} gh={600} ph={done ? 0 : (t - go) * 6} mood={done ? 'worry' : w > 0.6 ? 'worry' : 'happy2'} lx={0.8} ly={done ? -0.6 : 0} a={done ? 7 : 5} dust={cl(w * 1.3 - 0.25)}>
            <g transform="translate(104 752)" stroke={INKY} strokeWidth={9} strokeLinejoin="round">
              <path d="M-34 34V8H34V34" fill="none" strokeWidth={13} />
              <rect x={-106} y={32} width={212} height={150} rx={22} fill="#ff8a5c" />
              <path d="M-62 32V182M62 32V182" strokeWidth={8} />
              <rect x={-20} y={84} width={62} height={40} rx={8} fill="#fff" transform="rotate(-12)" />
            </g>
          </WalkBoy>
          {!done && [0, 1, 2, 3].map((i) => <Poof key={i} t={t} a={go + 0.3 + i * 0.75} x={690 - i * 20} y={1000} r={80} c="#ffe9c8" seed={i} />)}
        </g>
        <Pop t={t} a={go + 0.3} x={1250} y={180} s={done ? 150 : 124} c={done ? GOLD : '#ffffff'} edge={done ? '#7a2f8a' : '#4a3ac0'}>
          {`${km} km`}
        </Pop>
        {t > go && (
          <Tag t={t} a={stop + 0.25} x={1250} y={312} s={46} c="#5b6ee8">
            to the next star
          </Tag>
        )}
      </Iris>
    </g>
  );
};

/* 6  Evening. One bright dot appears. There, you say, it has only just arrived. She smiles. That is Venus, a planet. It goes round the Sun, and only reflects its light. */
export const VX = 1290,
  VY = 505;
const Pillar: React.FC<{t: number; beam: number; id: string; mood?: any; glow?: number}> = ({t, beam, id, mood = 'happy2', glow = 0.7}) => {
  // the same torch, on the wall of the lawn: its light grows only because everything round it gets darker
  const [gx, gy] = glass(508, 733, 0.72, 9);
  return (
    <g>
      <g style={{mixBlendMode: 'screen'}}>
        <Beam id={id} x={gx} y={gy} a={14} len={1080} w0={30} w1={150} o={beam} c="#ffe88a" />
        <ellipse cx={1330} cy={985} rx={600} ry={108} fill="url(#qHalo)" opacity={beam} />
        <ellipse cx={1330} cy={985} rx={380} ry={66} fill="url(#qHalo)" opacity={beam} />
      </g>
      <Torch t={t} x={508} y={733} s={0.72} a={0} feet on={1} glow={glow} mood={mood} />
    </g>
  );
};
const S6: React.FC<T> = ({t}) => {
  const dot = wd(6, 'dot') - 0.5,
    there = wd(6, 'There') - 0.1,
    she = wd(6, 'She') - 0.1,
    dive = wd(6, 'That') - 0.15,
    planet = wd(6, 'planet'),
    round = wd(6, 'goes'),
    refl = wd(6, 'reflects') - 0.35;
  const v = fly(t, [[L(6) - 0.4, 1000, 580, 1.06], [dot, 1040, 560, 1.12], [there, 980, 620, 1.12], [she, 980, 640, 1.2], [dive - 0.25, 1040, 610, 1.22], [dive + 0.45, VX, VY, 1.6]]);
  const dance = t > wd(6, 'just') - 0.3 && t < she + 0.15,
    beat = (t - there) / 0.42,
    bn = Math.floor(beat),
    jump = dance ? Math.abs(Math.sin(beat * Math.PI)) * 52 : 0,
    boyA = pr(t, there - 0.45, there + 0.15, eo),
    froze = pr(t, she + 0.15, she + 0.5);
  const p = pr(t, dive + 0.2, dive + 0.8, ei),
    [ix, iy] = pin(v, VX, VY);
  const v2 = fly(t, [[dive, 1330, 430, 1.6], [planet, 1330, 430, 1.5], [round + 0.5, 960, 440, 1.32], [refl, 960, 440, 1.32], [LE(6) + 0.8, 940, 460, 1.42]]);
  const SX = 960,
    SY = 420,
    orb = (q: number, r: number): P => [SX + Math.cos(q) * r, SY + Math.sin(q) * r * 0.42];
  const g = 0.12 + 0.95 * pr(t, round, refl + 0.2) + 0.05 * Math.max(0, t - refl),
    ge = 2.32 + 0.03 * (t - round),
    [px, py] = orb(g, 420),
    [ex, ey] = orb(ge, 640),
    vr = mix(150, 52, pr(t, round - 0.35, round + 0.5)),
    sunA = (Math.atan2(SY - py, SX - px) * 180) / Math.PI,
    show = pr(t, round - 0.3, round + 0.6),
    ray = pr(t, refl, refl + 0.4, lin),
    ray2 = pr(t, refl + 0.42, refl + 0.85, lin);
  const arrow = (a: P, b: P, q: number, c: string, w: number) =>
    q <= 0 ? null : (
      <g strokeLinecap="round" fill="none">
        <path d={`M${a}L${mix(a[0], b[0], q)} ${mix(a[1], b[1], q)}`} stroke={c} strokeWidth={w * 2.4} opacity=".35" />
        <path d={`M${a}L${mix(a[0], b[0], q)} ${mix(a[1], b[1], q)}`} stroke={c} strokeWidth={w} />
        <path d={`M${a}L${mix(a[0], b[0], q)} ${mix(a[1], b[1], q)}`} stroke="#fff" strokeWidth={w * 0.5} strokeDasharray="4 34" strokeDashoffset={-t * 260} />
      </g>
    );
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Lawn
          t={t}
          v={v}
          dark={0.12 + 0.12 * pr(t, L(6), dive)}
          sky={
            <g>
              <Clouds t={t} y={230} n={3} c="#ffd9e6" o={0.55} v={14} s={0.7} />
              <Dot t={t} x={VX} y={VY} r={13} on={pr(t, dot, dot + 0.9)} c="#fffdf0" steady />
              <Birds t={t} x={300} y={400} n={7} s={0.8} v={90} c="#5b4a9a" />
            </g>
          }
        >
          <Pillar t={t} beam={0.3} id="b6" />
          <Motes t={t} n={24} c="#fff3b0" o={0.8} r={4} />
          <Confetti t={t} a={wd(6, 'just')} x={1130} y={640} n={46} v={760} />
          <Cat t={t} x={700} y={985} s={0.85} lx={0.8} ly={-0.7} tip={8} mood={dance ? 'wide' : 'calm'} />
          <Who t={t} id="calm" x={890} y={1000} gh={GH} mood={t > she ? 'happy2' : 'sly'} lx={t > she ? 0.8 : 0.7} ly={t < there ? -0.5 : 0} a={sn(t, 3) * 0.6} />
          {t < there - 0.05 ? (
            <WalkBoy t={t} id="w6b" x={mix(-120, 1130, pr(t, L(6) - 0.2, there, lin))} y={1012} gh={GH} ph={(t - L(6)) * 5} mood="shock" lx={0.9} ly={-0.6} a={4} />
          ) : (
            <Who t={t} id="scoff" x={1130 + (dance ? sn(t, 0.84) * 24 : 0)} y={1012 - jump} gh={GH} flip={dance && bn % 2 === 1} mood={dance ? 'laugh' : froze > 0 ? 'worry' : 'happy2'} lx={froze > 0 ? -0.8 : 0.7} ly={froze > 0 ? 0 : -0.6} a={dance ? sn(t, 0.84) * 9 : froze > 0 ? 9 * (1 - pr(t, she + 0.8, she + 1.2)) : 0} arm={dance ? sn(t, 0.42) * 18 : froze * -10} sq={squash(t, there, 0.08) * boyA} />
          )}
          {froze > 0 && (
            <rect x={-12} y={-8} width={24} height={16} rx={3} fill="#ff5d9e" transform={`translate(${1090 + sn(t, 1.2) * 26 * (1 - pr(t, she + 0.3, she + 0.8))} ${mix(330, 497, pr(t, she, she + 0.8, lin))}) rotate(${sn(t, 1) * 20})`} />
          )}
        </Lawn>
      )}
      <Pop t={t} a={wd(6, 'has')} b={she + 0.05} x={1290} y={170} s={96} c={GOLD} edge="#7a2f8a" r={3}>
        it just arrived!
      </Pop>
      <Iris id="i6" x={ix} y={iy} p={p} c="#fff3c8">
        <Space t={t} v={{...v2, cx: 985 + (v2.cx - 960) * 0.06, cy: 400, z: Math.max(1.36, v2.z)}} d={1}>
          <g transform={`translate(960 540) scale(${v2.z}) translate(${-v2.cx} ${-v2.cy})`}>
            <g fill="none" strokeLinecap="round" opacity={show}>
              <ellipse cx={SX} cy={SY} rx={420} ry={420 * 0.42} stroke="#fff3b0" strokeWidth={6} strokeDasharray="2 18" strokeDashoffset={-t * 26} />
              <ellipse cx={SX} cy={SY} rx={640} ry={640 * 0.42} stroke="#a9dcff" strokeWidth={5} strokeDasharray="2 18" strokeDashoffset={-t * 16} />
            </g>
            <Sun t={t} x={SX} y={SY} r={106} badge={1} mood="happy2" lx={(px - SX) / 420} ly={(py - SY) / 300} />
            {arrow([SX + (px - SX) * 0.34, SY + (py - SY) * 0.34], [px, py], ray, '#ffd23a', 13)}
            {arrow([px, py], [ex, ey], ray2, '#fff0b8', 10)}
            <circle cx={px} cy={py} r={vr * 1.9} fill="url(#qHalo)" opacity={0.55 + 0.4 * ray} />
            <World x={px} y={py} r={vr} c="#ffeab8" c2="#f2c078" sun={sunA} kind="cloud" id="v6" />
            <g opacity={show}>
              <World x={ex} y={ey} r={46} c="#5bb6f2" c2="#8fd3ff" sun={(Math.atan2(SY - ey, SX - ex) * 180) / Math.PI} kind="earth" id="e6" />
              <Who t={t} id="scoff" x={ex - 4} y={ey - 40} gh={86} mood="happy2" shade={0} arm={sn(t, 0.6) * 14} />
            </g>
          </g>
        </Space>
        <Pop t={t} a={wd(6, 'Venus') - 0.05} b={round - 0.1} x={960} y={190} s={160} c="#ffffff" edge="#c0562a">
          Venus
        </Pop>
        <Pop t={t} a={planet} b={round - 0.1} x={960} y={930} s={110} c={GOLD} edge="#4a3ac0">
          a planet
        </Pop>
        <Pop t={t} a={wd(6, 'round')} b={refl - 0.02} x={960} y={150} s={92} c="#ffffff" edge="#4a3ac0">
          goes round the Sun
        </Pop>
        <Pop t={t} a={refl + 0.3} x={960} y={150} s={100} c={GOLD} edge="#4a3ac0">
          reflects sunlight
        </Pop>
        <Tag t={t} a={dive + 0.9} x={1700} y={1000} s={28} c="#5b4ac8">
          not to scale
        </Tag>
      </Iris>
    </g>
  );
};

/* 7  It gets darker. Look at the torch. Now look up. No star moves in. They fade in, already in place. Seven make a giant ladle: Saptarishi, or the Big Dipper. */
const LX = 960,
  LY = 255,
  LU = 35;
const BOY = {x: 805, y: 1052, gh: 480},
  MUM = {x: 1180, y: 1046, gh: 480};
const Rug: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
    <path d="M-250 -34H190L270 26H-210Z" fill="#fff2e0" />
    <path d="M-180 -34L-130 26M-80 -34L-20 26M20 -34L90 26M120 -34L200 26" stroke="#ff9a8a" strokeWidth={15} />
    <path d="M-234 -14H214M-222 8H244" stroke="#7a5cff" strokeWidth={7} opacity=".6" />
    <path d="M-250 -34H190L270 26H-210Z" fill="none" />
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const cut = wd(7, 'Look') - 0.08,
    now = wd(7, 'Now') - 0.12,
    no = wd(7, 'No') - 0.35,
    fade = wd(7, 'fade') - 0.15,
    seven = wd(7, 'Seven') - 0.05,
    lad = wd(7, 'giant') + 0.05,
    name = wd(7, 'Saptarishi'),
    pour = wd(7, 'Big') - 0.15;
  const dk = pr(t, L(7) - 0.2, cut + 0.2, lin),
    v = fly(t, [[L(7) - 0.4, 960, 600, 1.12], [cut, 900, 620, 1.2]]),
    split = pr(t, cut, cut + 0.32, eo),
    v0 = fly(t, [[cut, 1130, 640, 1.42], [now, 1130, 645, 1.56]]),
    v1 = fly(t, [[cut, 580, 640, 1.42], [now, 580, 645, 1.56]]),
    p = pr(t, now, now + 0.6, eio),
    vr = fly(t, [[now, 960, 760, 1.35], [no + 0.2, 960, 560, 1.04], [fade, 960, 540, 1.04], [seven, 960, 470, 1.1], [lad + 0.5, 960, 440, 1.13], [name + 0.3, 960, 540, 1.04], [LE(7) + 0.7, 930, 560, 1.07]]);
  const seen = pr(t, fade, fade + 1.3),
    lit = (i: number) => 0.13 * pr(t, now, now + 0.6) + seen * 0.45 + 0.42 * pr(t, seven + i * 0.11, seven + i * 0.11 + 0.2, back),
    walk = kf(t, [[no, 2150], [no + 0.75, 1660], [no + 1.05, 1660], [fade + 0.35, 2200]], lin),
    caught = t > no + 0.75,
    st = pr(t, pour, pour + 0.45, ei),
    tilt = 5 * pr(t, pour - 0.4, pour);
  const dub: P = [LX - 11.37 * LU, LY + 3.3 * LU],
    gl: P = [dub[0] + 6, 1012];
  return (
    <g>
      <Paint />
      {t < cut + 0.4 && (
        <Lawn t={t} v={v} dark={0.24 + 0.5 * dk} sky={<Dot t={t} x={VX} y={VY} r={13} on={1} c="#fffdf0" steady />}>
          <Pillar t={t} beam={0.3 + 0.6 * dk} id="b7" mood="laugh" glow={0.7 + 0.3 * dk} />
          <Cat t={t} x={700} y={985} s={0.85} lx={0.9} ly={0.4} tip={8} mood="wide" />
          <Who t={t} id="calm" x={890} y={1000} gh={GH} mood="happy2" lx={-0.8} ly={0.2} />
          <Who t={t} id="scoff" x={1130} y={1012} gh={GH} mood={dk > 0.7 ? 'shock' : 'worry'} lx={-0.8} ly={0.3} arm={sn(t, 1.6) * 5} />
          <Motes t={t} n={26} c="#fff3b0" o={0.9} r={4.4} />
        </Lawn>
      )}
      {t >= cut && p < 1 && (
        <g transform={`translate(0 ${1080 * p})`}>
          <clipPath id="cR7">
            <path d={`M${mix(2100, 1010, split)} -20H2000V1100H${mix(1960, 870, split)}Z`} />
          </clipPath>
          <clipPath id="cL7">
            <path d={`M${mix(-120, 1010, split)} -20H-60V1100H${mix(-260, 870, split)}Z`} />
          </clipPath>
          <g clipPath="url(#cL7)">
            <Terrace t={t} v={v0} birds={false}>
              <Beam id="n7" x={870} y={686} a={5} len={620} w0={26} w1={90} o={0.17} c="#fff6c0" />
              <Torch t={t} x={770} y={684} s={0.72} on={1} glow={0.4} feet mood="worry" />
            </Terrace>
          </g>
          <g clipPath="url(#cR7)">
            <g transform="translate(400 0)">
              <Lawn t={t} v={v1} dark={0.95}>
                <Pillar t={t} beam={1} id="b7b" mood="laugh" glow={1} />
              </Lawn>
            </g>
            <Motes t={t} n={22} c="#fff3b0" o={0.9} r={4.4} />
          </g>
          <path d={`M${mix(2100, 1010, split)} -20L${mix(1960, 870, split)} 1100`} stroke="#fff" strokeWidth={14} />
          <Pop t={t} a={cut + 0.15} b={now + 0.05} x={450} y={210} s={110} c="#ffffff" edge="#2f86d8">
            noon
          </Pop>
          <Pop t={t} a={cut + 0.3} b={now + 0.05} x={1450} y={210} s={110} c={GOLD} edge="#3a2f9a">
            now
          </Pop>
        </g>
      )}
      {p > 0 && (
        <g>
          {/* looking up: the sky comes down from above */}
          <g transform={`translate(0 ${-1080 * (1 - p)})`}>
          <Ridge
            t={t}
            v={vr}
            stars={0.12 + 0.88 * seen}
            sky={
              <g>
                {/* where they already are, before they can be seen */}
                <g fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="4 7" opacity={0.75 * pr(t, no, no + 0.4) * (1 - pr(t, fade + 0.5, fade + 1.3))}>
                  {[[14.3, 0.48], [8.03, 2.95], [3.84, 1.69], [-1.47, 0.56], [-11.37, 3.3], [-11.24, -2.12], [-3.42, -3.54]].map(([a, b], i) => (
                    <circle key={i} cx={LX + a * LU} cy={LY + b * LU} r={21 + sn(t, 1.5, i * 0.2) * 2} />
                  ))}
                </g>
                <Ladle t={t} x={LX} y={LY} u={LU} on={lit} line={7.2 * pr(t, seven + 0.4, lad + 0.45, lin)} body={pr(t, lad, lad + 0.6)} />
              </g>
            }
          >
            <Motes t={t} n={20} c="#fff3b0" o={0.8} r={4} />
            {st > 0 && (
              <g strokeLinecap="round" fill="none">
                <path d={`M${dub[0]} ${dub[1]}Q${dub[0] + 10} ${dub[1] + 40} ${gl[0]} ${mix(dub[1], gl[1] - 24, st)}`} stroke="#ffe27a" strokeWidth={24} opacity=".5" />
                <path d={`M${dub[0]} ${dub[1]}Q${dub[0] + 10} ${dub[1] + 40} ${gl[0]} ${mix(dub[1], gl[1] - 24, st)}`} stroke="#fffbe0" strokeWidth={11} strokeDasharray="22 9" strokeDashoffset={-t * 420} />
                {[...Array(12)].map((_, i) => {
                  const q = (t * 1.3 + i / 12) % 1;
                  return q > st ? null : <Spark key={i} x={mix(dub[0], gl[0], q) + sn(t, 0.7, i * 0.3) * 20} y={mix(dub[1], gl[1] - 30, q)} r={14} c="#fff" />;
                })}
              </g>
            )}
            <Glassful t={t} x={gl[0]} y={gl[1]} s={1.15} fill={pr(t, pour + 0.4, LE(7) + 0.3, lin)} />
            <Rug x={MUM.x} y={MUM.y - 2} />
            <Who t={t} id="sit" {...MUM} mood="happy2" lx={0.3} ly={-0.9} shade={0} />
            <Who t={t} id="wonder" {...BOY} arm={mix(12, 0, pr(t, fade, fade + 0.9, back)) + sn(t, 2.6) * 3 - tilt} a={sn(t, 3.3) * 0.8} sq={squash(t, seven, 0.03)} />
            {t > no && t < fade + 0.4 && (
              <StarKid t={t} x={walk} y={1010} r={74} hue={0} kit="case" go={t < no + 0.75 || t > no + 1.1 ? 1 : 0} mood={caught ? 'shock' : 'sly'} lx={caught ? -0.2 : -0.8} arms={[-30, -40]} up={hop(t, no + 0.78, 34, 0.3)} seed={81} />
            )}
          </Ridge>
          </g>
          <Cross t={t} a={no + 0.8} b={fade + 0.1} x={1650} y={640} s={66} />
          <Pop t={t} a={wd(7, 'already') - 0.05} b={seven - 0.05} x={960} y={520} s={104} c="#ffffff" edge="#4a3ac0">
            already there
          </Pop>
          <Pop t={t} a={name} x={1130} y={500} s={124} c={GOLD} edge="#4a2f9a">
            Saptarishi
          </Pop>
          <Pop t={t} a={wd(7, 'Big')} x={1230} y={622} s={70} c="#ffffff" edge="#4a2f9a">
            the Big Dipper
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 8  But where is Orion, the hunter? He is a constellation, a pattern of stars. In May, he is up at lunchtime. He strides across the blue sky, and nobody sees him. */
/* under the hill: where Orion sleeps while it is evening in May */
const Under: React.FC<{t: number; children: any}> = ({t, children}) => (
  <g>
    <defs>
      <radialGradient id="gBur">
        <stop offset="0" stopColor="#8a80f0" />
        <stop offset="1" stopColor="#5a4cc4" />
      </radialGradient>
      <linearGradient id="gUnd" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#d9bdf2" />
        <stop offset=".4" stopColor="#b99be8" />
        <stop offset="1" stopColor="#8f86ea" />
      </linearGradient>
    </defs>
    <path d="M-200 0Q200 -34 700 -14T1500 -8T2200 -20V1500H-200Z" fill="url(#gUnd)" />
    <path d="M-200 0Q200 -34 700 -14T1500 -8T2200 -20V40Q1700 66 1300 40T500 46T-200 56Z" fill="#8d6fc4" />
    {[...Array(60)].map((_, i) => (
      <path key={i} d={`M${-60 + i * 35} ${rnd(i) * 10 - 10}q${6 + rnd(i * 3) * 10} -${20 + rnd(i * 5) * 34} ${16 + sn(t, 2.4, rnd(i)) * 8} -${30 + rnd(i * 5) * 40}`} stroke="#c9b4ee" strokeWidth={6} fill="none" strokeLinecap="round" />
    ))}
    <path d="M-200 250Q300 190 800 262T1700 236T2200 270V340Q1700 300 1200 336T300 300T-200 350Z" fill="#fff" opacity=".13" />
    <path d="M-200 900Q300 850 900 906T2200 880V1500H-200Z" fill="#6f6ae0" opacity=".45" />
    {[...Array(26)].map((_, i) => {
      const x = rnd(i * 3.1) * 2000 - 30,
        y = 110 + rnd(i * 5.7) * 900,
        r = 14 + rnd(i * 2.3) * 34;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rnd(i) * 180})`} opacity={0.75}>
          <path d={`M${-r} 0Q${-r * 0.9} ${-r * 0.8} 0 ${-r * 0.7}Q${r} ${-r * 0.7} ${r} 0Q${r * 0.8} ${r * 0.7} 0 ${r * 0.65}Q${-r} ${r * 0.6} ${-r} 0Z`} fill={['#e7d6ff', '#a58ae0', '#ffc9dc'][i % 3]} stroke="#6a54b4" strokeWidth={4} />
        </g>
      );
    })}
    {[[220, 60], [1660, 50], [1120, 40]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y}q${20 + sn(t, 4, i) * 4} 90 -20 170M${x + 4} ${y + 70}q50 30 60 90M${x - 4} ${y + 90}q-50 20 -70 80`} stroke="#8d5f9e" strokeWidth={11} fill="none" strokeLinecap="round" />
    ))}
    {/* a worm in a nightcap */}
    <g transform="translate(1790 210)" stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-150 30Q-110 ${-30 + sn(t, 2) * 8} -70 20T0 ${16 + sn(t, 2, 0.3) * 6}`} stroke={INKY} strokeWidth={46} fill="none" />
      <path d={`M-150 30Q-110 ${-30 + sn(t, 2) * 8} -70 20T0 ${16 + sn(t, 2, 0.3) * 6}`} stroke="#ff9fb4" strokeWidth={36} fill="none" />
      <path d="M-14 0Q-6 -52 34 -40Q62 -30 52 0Q34 -18 20 -4Z" fill="#7a5cff" />
      <circle cx={52} cy={4} r={7} fill="#fff" />
      <path d="M-2 16q6 6 12 0M4 28q4 4 8 0" fill="none" strokeWidth={4} />
    </g>
    {children}
  </g>
);
const S8: React.FC<T> = ({t}) => {
  const down = wd(8, 'Orion') - 0.35,
    con = wd(8, 'constellation'),
    pat = wd(8, 'pattern') - 0.1,
    may = wd(8, 'In') - 0.15,
    lunch = wd(8, 'lunchtime') - 0.1,
    str = wd(8, 'strides'),
    blue = wd(8, 'blue') + 0.05,
    nob = wd(8, 'nobody');
  const dn = pr(t, down, down + 0.85),
    v = fly(t, [[L(8) - 0.4, 930, 560, 1.07], [down, 960, 600, 1.1]]),
    z2 = kf(t, [[down + 0.8, 1], [con + 0.3, 1.16], [may, 1.24]]),
    turn = kf(t, [[con - 0.5, -96], [con + 0.35, -62]]),
    ring = t > may - 0.55;
  const p = pr(t, may, may + 0.55, ei),
    vt = fly(t, [[may, 1020, 560, 1.12], [lunch, 1080, 500, 1.06], [str, 1100, 480, 1.1], [nob, 1160, 470, 1.12], [LE(8) + 0.7, 1300, 450, 1.3]]);
  const dim = pr(t, lunch, lunch + 0.35) * (1 - pr(t, blue, blue + 0.55)),
    drift = 16 * cl(t - lunch, 0, 6),
    hxy: P = [1240 + drift, 330],
    shy = pr(t, nob + 0.5, nob + 1);
  const per = 1.25,
    q = (((t - may) % per) + per) % per / per,
    f = cl(q / 0.62),
    bx = 640,
    hand = at('scoff', bx, 1030, GH, 505, 262),
    mouth = at('scoff', bx, 1030, GH, 188, 206),
    g: P = [mix(hand[0], mouth[0], f), mix(hand[1], mouth[1], f) - Math.sin(f * Math.PI) * 180];
  const look = sn(t, 1.3) > 0 ? 1 : -1;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <g transform={`translate(0 ${-1010 * dn})`}>
            <Ridge t={t} v={v} stars={1} sky={<Ladle t={t} x={LX} y={LY} u={LU} on={() => 1} line={7.2} body={0.35 * (1 - dn)} />}>
              <Motes t={t} n={20} c="#fff3b0" o={0.8} r={4} />
              <Glassful t={t} x={LX - 11.37 * LU + 6} y={1012} s={1.15} fill={1} />
              <Rug x={MUM.x} y={MUM.y - 2} />
              <Who t={t} id="sit" {...MUM} mood={t > down - 0.3 ? 'laugh' : 'happy2'} lx={-0.6} ly={0.2} shade={0} />
              <Who t={t} id="wonder" {...BOY} arm={5 + sn(t, 0.9) * 9} a={sn(t, 1.3) * 5} flip={look < 0} />
            </Ridge>
          </g>
          {dn > 0 && (
            <g transform={`translate(0 ${1080 - 1010 * dn})`}>
              <Under t={t}>
                <g transform={`translate(960 520) scale(${z2}) translate(-960 -520)`}>
                  <path d="M250 560Q240 300 560 262T1180 236Q1640 250 1650 560T1330 862T640 866Q260 850 250 560Z" fill="#8f78dc" />
                  <path d="M275 565Q270 330 575 290T1180 264Q1610 280 1622 560T1320 834T650 838Q284 820 275 565Z" fill="url(#gBur)" />
                  {[...Array(34)].map((_, i) => (
                    <circle key={i} cx={360 + rnd(i * 2.7) * 1180} cy={320 + rnd(i * 4.3) * 460} r={2 + rnd(i) * 3} fill="#fff" opacity={0.5 + 0.4 * sn(t, 1.6, rnd(i))} />
                  ))}
                  <Hunter t={t} x={mix(1130, 960, pr(t, con - 0.5, con + 0.35))} y={600} u={21.5} a={turn + sn(t, 3) * 1.2} asleep={ring && t > may - 0.35 ? 0 : 1} mood={ring ? 'shock' : 'calm'} body={mix(1, 0.75, pr(t, con, con + 0.5)) + 0.2 * pr(t, may - 0.4, may)} stars={0.35 + 0.65 * pr(t, con - 0.1, con + 0.3)} line={8.5 * pr(t, pat, pat + 0.85, lin)} wave={ring ? sn(t, 0.3) * 12 : 20} />
                  {t < con &&
                    [0, 1, 2].map((i) => {
                      const k = (t * 0.55 + i / 3) % 1;
                      return (
                        <Txt key={i} x={690 - k * 60} y={440 - k * 190} s={50 + k * 60} c="#ffffff" o={Math.sin(k * Math.PI)}>
                          z
                        </Txt>
                      );
                    })}
                  {/* his alarm clock */}
                  <g transform={`translate(1390 745) rotate(${ring ? Math.sin(t * 70) * 7 : 0})`}>
                    <path d="M-42 44L-60 74M42 44L60 74" stroke={INKY} strokeWidth={14} strokeLinecap="round" />
                    <circle cx={-44} cy={-64} r={24} fill={GOLD} stroke={INKY} strokeWidth={5} />
                    <circle cx={44} cy={-64} r={24} fill={GOLD} stroke={INKY} strokeWidth={5} />
                    <Clock t={t} x={0} y={0} r={58} h={13} ring="#ff8a7a" />
                    {ring && [-1, 1].map((d) => <path key={d} d={`M${d * 88} -90q${d * 26} -14 ${d * 30} -44M${d * 98} -50q${d * 36} -6 ${d * 52} -34`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />)}
                  </g>
                </g>
              </Under>
            </g>
          )}
        </g>
      )}
      <Pop t={t} a={L(8) + 0.1} b={down + 0.2} x={960} y={420} s={120} c="#ffffff" edge="#4a3ac0">
        Orion?
      </Pop>
      <Pop t={t} a={con} b={may + 0.1} x={960} y={150} s={128} c={GOLD} edge="#4a2f9a">
        constellation
      </Pop>
      <Pop t={t} a={pat + 0.1} b={may + 0.1} x={960} y={272} s={76} c="#ffffff" edge="#4a2f9a">
        a pattern of stars
      </Pop>
      <Iris id="i8" x={960} y={600} p={p} c="#ffffff">
        <Terrace
          t={t}
          v={vt}
          dim={dim}
          stars={0.1 + 0.9 * dim}
          clouds={0.55}
          sky={<Hunter t={t} x={hxy[0]} y={hxy[1]} u={17.5} stars={mix(0.3, 1, dim) * pr(t, may, lunch)} line={dim > 0.05 ? 8.5 * dim : 0} body={mix(0.42 * pr(t, blue, blue + 0.4), 0.95, dim)} wave={t > str - 0.3 ? 14 + sn(t, t > nob ? 0.42 : 0.7) * 20 * (1 - shy * 0.2) : 0} mood={t > nob ? 'worry' : 'happy2'} lx={-0.4} ly={0.8} bow={0} />}
        >
          <Shade id="calm" x={930} y={1012} gh={GH} />
          <Shade id="scoff" x={bx} y={1030} gh={GH} />
          <Cat t={t} x={1515} y={722} s={1.05} lx={-0.5} ly={t > lunch + 0.1 ? -1 : 0.4} tip={t > lunch ? -10 : 0} mood={t > lunch ? 'wide' : 'calm'} paw={t > nob + 0.35 ? popIn(t, nob + 0.35) : 0} flip />
          <Who t={t} id="calm" x={930} y={1012} gh={GH} mood="laugh" lx={-0.8} ly={0} a={sn(t, 1.7)} />
          <Who t={t} id="scoff" x={bx} y={1030} gh={GH} mood={f >= 1 ? 'happy2' : 'calm'} lx={0.4} ly={f >= 1 ? 0 : -0.8} arm={-14 * Math.exp(-((q - 0.03) ** 2) / 0.006)} />
          {f < 1 && <circle cx={g[0]} cy={g[1]} r={13} fill="#8d5cf0" stroke={INKY} strokeWidth={3} />}
          <Petals t={t} n={8} />
        </Terrace>
        <Pop t={t} a={lunch + 0.1} b={blue} x={430} y={170} s={104} c={GOLD} edge="#4a2f9a">
          lunchtime!
        </Pop>
        <Pop t={t} a={nob + 0.15} x={1580} y={190} s={92} c="#ffffff" edge="#2f55c8" r={5}>
          hello?
        </Pop>
      </Iris>
    </g>
  );
};

/* 9  Long after bedtime, a pale band rises. It is the Milky Way, our galaxy, with billions of stars. The Sun is one of them, planets and all. */
const S9: React.FC<T> = ({t}) => {
  const band = wd(9, 'pale') - 0.25,
    milky = wd(9, 'Milky'),
    fly1 = wd(9, 'our') - 0.3,
    one = wd(9, 'Sun') - 0.25,
    inn = wd(9, 'them') - 0.1;
  const v = fly(t, [[L(9) - 0.4, 820, 720, 1.4], [L(9) + 1.2, 860, 640, 1.16], [band + 1.4, 980, 520, 1.04], [fly1, 1000, 500, 1.06], [fly1 + 0.6, 1060, 380, 1.6]]),
    up = pr(t, band, milky + 0.2),
    p = pr(t, fly1 + 0.15, fly1 + 0.75);
  const gz = kf(t, [[fly1, 2.1], [fly1 + 1.6, 1.0], [one + 0.2, 1.04], [inn, 1.2], [inn + 0.6, 4.2]]),
    turn = 30 + (t - fly1) * 3.2,
    fl = 0.46,
    a = (turn * Math.PI) / 180,
    gs = 0.92,
    r12 = (-12 * Math.PI) / 180,
    hx = (HOME[0] * Math.cos(a) - HOME[1] * Math.sin(a)) * gs,
    hy = (HOME[0] * Math.sin(a) + HOME[1] * Math.cos(a)) * gs * fl,
    off: P = [hx * Math.cos(r12) - hy * Math.sin(r12), hx * Math.sin(r12) + hy * Math.cos(r12)],
    aim = pr(t, one, inn + 0.3),
    gx = 960 - off[0] * gz * aim,
    gy = 500 - off[1] * gz * aim,
    dot: P = [gx + off[0] * gz, gy + off[1] * gz];
  const q = pr(t, inn + 0.15, inn + 0.7, ei),
    pl = wd(9, 'planets') - 0.45,
    vs = fly(t, [[inn, 960, 470, 1.6], [inn + 1, 960, 470, 1.06], [LE(9) + 0.8, 960, 480, 1.1]]);
  const PL: [string, number, number, string, string, number, any, boolean][] = [
    ['me', 180, 15, '#c9c0cf', '#fff', 3.3, undefined, false],
    ['ve', 265, 24, '#ffeab8', '#f2c078', 2.15, 'cloud', false],
    ['ea', 380, 38, '#5bb6f2', '#8fd3ff', 0.34, 'earth', false],
    ['ma', 470, 21, '#ff8f6a', '#c65a3c', 3.6, undefined, false],
    ['ju', 590, 68, '#ffd9ae', '#e39a6a', 4.95, 'band', false],
    ['sa', 705, 52, '#ffe6b0', '#e8bd78', 2.45, 'band', true],
    ['ur', 800, 36, '#a8efe8', '#7fd6d6', 1.05, undefined, false],
    ['ne', 880, 35, '#7a9cff', '#5b78e8', 3.5, 'cloud', false],
  ];
  const spot = (r: number, g: number): P => {
    const G = g + (t - pl) * (26 / r);
    return [960 + Math.cos(G) * r, 470 + Math.sin(G) * r * 0.44];
  };
  const E = spot(380, 0.34);
  const near = pr(t, L(9) + 0.05, band, lin);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Ridge
          t={t}
          v={v}
          stars={1}
          sky={
            <g transform={`translate(${mix(1420, 1120, up)} ${mix(1330, 395, up)}) rotate(${mix(-8, -29, up)})`}>
              <MilkyBand t={t} o={cl(up * 2)} />
            </g>
          }
        >
          <Motes t={t} n={26} c="#fff3b0" o={0.9} r={4.4} />
          <Rug x={760} y={1024} />
          <g transform="translate(470 968)">
            <path d="M-30 38L-44 60M30 38L44 60" stroke={INKY} strokeWidth={10} strokeLinecap="round" />
            <Clock t={t} x={0} y={0} r={46} h={mix(8.5, 13.5, near)} />
          </g>
          <Cat t={t} x={1290} y={1046} s={0.8} lx={-0.2} ly={-1} tip={-8} mood="wide" flip />
          <Who t={t} id="sit" x={760} y={1026} gh={540} mood={t > band ? 'happy2' : 'calm'} lx={0.4} ly={-0.9} shut={t < band ? 0.45 : 0} shade={0} />
          <Who t={t} id="wonder" x={1080} y={1050} gh={540} arm={mix(7, -8, pr(t, band, band + 1.3, back)) + sn(t, 2.3) * 3} a={sn(t, 3.1)} />
        </Ridge>
      )}
      <Pop t={t} a={L(9) + 0.25} b={band} x={1180} y={220} s={96} c="#ffffff" edge="#4a3ac0">
        way past bedtime
      </Pop>
      <Pop t={t} a={milky - 0.05} b={fly1 + 0.3} x={960} y={190} s={140} c={GOLD} edge="#4a2f9a">
        the Milky Way
      </Pop>
      {p > 0 && (
        <g opacity={p}>
          <Space t={t} v={{cx: 985, cy: 400, z: 1.36 + 0.02 * (t - fly1)}}>
            <Galaxy t={t} x={gx} y={gy} s={gs * gz} turn={turn} flat={fl} />
            {t > one && (
              <g>
                <circle cx={dot[0]} cy={dot[1]} r={70 + 26 * sn(t, 0.7)} fill="url(#qHalo)" />
                <circle cx={dot[0]} cy={dot[1]} r={13 + 3 * sn(t, 0.7)} fill={GOLD} stroke="#fff" strokeWidth={4} />
              </g>
            )}
          </Space>
          <Pop t={t} a={wd(9, 'galaxy') - 0.05} b={one} x={960} y={150} s={128} c={GOLD} edge="#4a2f9a">
            our galaxy
          </Pop>
          <Pop t={t} a={wd(9, 'billions')} b={one} x={960} y={950} s={96} c="#ffffff" edge="#4a2f9a">
            billions of stars
          </Pop>
          <Point t={t} a={one + 0.1} b={inn + 0.3} x={dot[0]} y={dot[1]} dx={250} dy={-190} s={56} c="#ffe48a">
            our Sun
          </Point>
          <Iris id="i9" x={dot[0]} y={dot[1]} p={q}>
            <Space t={t} v={{cx: 985, cy: 400, z: 1.42}}>
              <g transform={`translate(960 540) scale(${vs.z}) translate(${-vs.cx} ${-vs.cy})`}>
                <g fill="none" stroke="#dcd8ff" strokeWidth={4} strokeDasharray="2 14" strokeLinecap="round">
                  {PL.map(([id, r]) => (
                    <ellipse key={id} cx={960} cy={470} rx={r} ry={r * 0.44} opacity={0.85} />
                  ))}
                </g>
                {PL.map(([id, r, s, c, c2, g0, kind, ring], i) => {
                  const [x, y] = spot(r, g0);
                  return y < 470 ? <World key={id} id={'p' + id} x={x} y={y} r={s * popIn(t, pl + i * 0.05)} c={c} c2={c2} sun={(Math.atan2(470 - y, 960 - x) * 180) / Math.PI} kind={kind} ring={ring} /> : null;
                })}
                <Sun t={t} x={960} y={470} r={74} badge={1} mood="happy2" lx={0.4} ly={0.4} halo={0.9} />
                {PL.map(([id, r, s, c, c2, g0, kind, ring], i) => {
                  const [x, y] = spot(r, g0);
                  return y >= 470 ? <World key={id} id={'p' + id} x={x} y={y} r={s * popIn(t, pl + i * 0.05)} c={c} c2={c2} sun={(Math.atan2(470 - y, 960 - x) * 180) / Math.PI} kind={kind} ring={ring} /> : null;
                })}
                {t > pl + 0.3 && <Who t={t} id="scoff" x={E[0]} y={E[1] - 34} gh={165 * popIn(t, pl + 0.3)} mood="laugh" shade={0} arm={sn(t, 0.5) * 18} />}
              </g>
            </Space>
            <Point t={t} a={wd(9, 'and') + 0.05} x={960 + (E[0] - 960) * vs.z + 44} y={540 + (E[1] - vs.cy) * vs.z} dx={250} dy={130} s={54} c="#cfeaff">
              we are here
            </Point>
            <Tag t={t} a={inn + 0.8} x={1700} y={1000} s={28} c="#5b4ac8">
              not to scale
            </Tag>
          </Iris>
        </g>
      )}
    </g>
  );
};

/* 10  So you wash the dishes. Fair is fair. The stars never left. One of them was just standing too close. */
const S10: React.FC<T> = ({t}) => {
  const more = wd(10, 'Fair') + 0.1,
    sky = wd(10, 'stars') - 0.25,
    back2 = wd(10, 'One') - 0.2,
    close = wd(10, 'close'),
    pull = close + 0.55,
    peek = pull + 0.75,
    rec = LE(10) + 1.75;
  const v = knock(fly(t, [[L(10) - 0.4, 900, 560, 1.3], [L(10) + 1, 940, 560, 1.1], [more, 860, 580, 1.14], [sky, 860, 570, 1.18]]), t, more + 0.2, 9),
    v3 = knock(fly(t, [[back2, 960, 560, 1.05], [close, 960, 500, 1.2], [pull, 960, 520, 1.12], [rec, 960, 540, 1.04]]), t, close, 12),
    vt = fly(t, [[sky, 1000, 520, 1.2], [back2 + 0.4, 1040, 440, 1.08]]);
  const p1 = pr(t, sky, sky + 0.42, ei),
    p2 = pr(t, back2, back2 + 0.42, ei),
    clear = pr(t, sky + 0.35, sky + 0.7) * (1 - pr(t, back2 - 0.05, back2 + 0.4));
  const BX = 850,
    BYY = 1240,
    scrub = sn(t, 0.55),
    inC = t >= back2,
    h = at('wash', BX, BYY, 800, 455, 548);
  const grow = kf(t, [[L(10), 46], [sky, 78], [back2, 120], [close - 0.05, 268], [close + 0.1, 262]]),
    hid = pr(t, pull, pull + 0.55),
    pk = pr(t, peek, peek + 0.35, back),
    sx = kf(t, [[L(10), 1130], [close, 1070], [pull + 0.1, 1070], [peek - 0.05, 760]]),
    glare = inC ? pr(t, back2 + 0.3, close) * (1 - 0.6 * hid) : 0;
  const edge = mix(1420, 960, hid);
  const kitchen = (vv: View) => (
    <Kitchen
      t={t}
      v={vv}
      out={
        <g>
          <circle cx={sx} cy={400} r={grow * 4.4} fill="url(#qHalo)" />
          <Sun t={t} x={sx - pk * 110} y={mix(330, 420, cl((grow - 46) / 200))} r={grow * (1 - 0.32 * hid)} badge={1} mood={t > close + 0.1 && t < peek ? 'worry' : 'happy2'} blush={cl((t - close) * 3)} lx={-0.3} ly={0.5} sq={squash(t, close, 0.13)} arms={t > back2 ? [26 + 6 * sn(t, 0.8), t > peek ? 30 + 20 * sn(t, 0.5) : 26] : null} halo={0.8} />
        </g>
      }
      front={
        <g opacity={1 - pr(t, rec - 0.1, rec + 0.15)}>
          <Cat t={t} x={1500} y={1064} s={1.05} lx={-0.6} ly={-0.4 + 0.4 * sn(t, 2)} tip={-7} mood="wide" flip paw={0.5 + 0.5 * sn(t, 1.1)} />
        </g>
      }
    >
      {glare > 0 && <polygon points={`420,190 ${edge},190 ${mix(1700, 1180, hid)},1100 200,1100`} fill="#fff3b0" opacity={0.42 * glare} style={{mixBlendMode: 'screen'}} />}
      <g stroke={INKY} strokeWidth={5}>
          <path d="M392 176H1524" stroke="#a5762c" strokeWidth={14} strokeLinecap="round" />
          {[...Array(9)].map((_, i) => {
            const a = edge + ((1522 - edge) * i) / 9,
              b = edge + ((1522 - edge) * (i + 1)) / 9;
            return <path key={i} d={`M${a} 176H${b}Q${b + 7} 420 ${b} 668H${a}Q${a + 7} 420 ${a} 176Z`} fill="url(#qFold)" strokeWidth={3} />;
          })}
        </g>
      <Tower t={t} x={430} y={852} n={20} w={92} sway={0.5 + 1.6 * squash(t, more + 0.2, 1)} mess />
      <Tower t={t} x={430} y={852 - 20 * 92 * 0.155} n={t > more - 0.1 ? 3 : 0} w={92} when={(i) => more + 0.2 + i * 0.13} sway={0.5} mess />
      <Tower t={t} x={1290} y={852} n={4} w={84} sway={0.2} />
      {t < pull ? (
        <Who t={t} id="calm" x={inC ? 1605 : 1500} y={1280} gh={800} mood={t > more ? 'laugh' : 'sly'} lx={-0.9} ly={0.2} a={sn(t, 2.6) * 0.8} flip={false} />
      ) : (
        <Who t={t} id="beam" x={edge + 190} y={1212} gh={800} flip mood={t > peek ? 'worry' : 'happy2'} lx={0.8} ly={0} a={hid > 0 && hid < 1 ? -4 : 0} />
      )}
      <Who t={t} id="wash" x={BX} y={BYY} gh={800} mood={glare > 0.5 ? 'worry' : t > more && !inC ? 'worry' : 'calm'} lx={0.5} ly={0.9} arm={scrub * 4} shut={glare > 0.5 && t < pull + 0.5 ? 1 : t > peek + 0.1 ? 1 : 0} a={glare > 0.5 && t < pull + 0.4 ? -3 : scrub * 0.6} />
      <g transform={`rotate(${scrub * 4} ${h[0]} ${h[1]})`}>
        <Plate x={h[0] + 78} y={h[1] - 6} w={104} a={-52} />
        {[...Array(8)].map((_, i) => (
          <circle key={i} cx={h[0] + 26 + rnd(i) * 110} cy={h[1] + 34 - rnd(i * 3) * 46} r={12 + rnd(i * 5) * 15 + 3 * sn(t, 0.8, i * 0.2)} fill="#fff" stroke="#b9d8f5" strokeWidth={3} />
        ))}
      </g>
      {[...Array(11)].map((_, i) => {
        const k = (t * (0.16 + 0.07 * rnd(i)) + rnd(i * 3)) % 1;
        return <Bubble key={i} t={t} x={h[0] + 60 + (rnd(i * 7) - 0.4) * 640 * k + sn(t, 2.2, rnd(i)) * 24} y={h[1] - k * 760} r={(18 + rnd(i * 5) * 30) * cl(k * 5) * cl((1 - k) * 8)} seed={i} />;
      })}
    </Kitchen>
  );
  const D = t - rec;
  return (
    <g>
      <Paint />
      {p1 < 1 && kitchen(v)}
      <Pop t={t} a={more - 0.05} b={sky + 0.05} x={420} y={1000} s={92} c={GOLD} edge="#7a2f8a">
        fair is fair
      </Pop>
      {p1 > 0 && p2 < 1 && (
        <Iris id="i10" x={1130} y={420} p={p1} c="#ffffff">
          <Terrace t={t} v={vt} dim={clear} stars={0.12 + 0.88 * clear} birds={clear < 0.3}>
            <Cat t={t} x={1515} y={722} s={1.05} lx={-0.5} ly={-1} tip={-10} mood="wide" flip />
            <Petals t={t} n={8} />
          </Terrace>
          <Pop t={t} a={wd(10, 'never') - 0.05} b={back2 + 0.1} x={1010} y={330} s={140} c="#ffffff" edge="#4a2f9a">
            never left
          </Pop>
        </Iris>
      )}
      {p2 > 0 && (
        <Iris id="i10b" x={960} y={420} p={p2} c="#ffffff">
          {kitchen(v3)}
        </Iris>
      )}
      <Pop t={t} a={wd(10, 'too')} b={pull + 0.1} x={350} y={1005} s={100} c={GOLD} edge="#a0461a">
        too close!
      </Pop>
      <Recap t={t} a={rec} rows={['Stars shine all day. Daylight hides them.', 'The Sun is a star, the closest one to us.', 'Planets like Venus only reflect sunlight.', 'A constellation is a pattern of stars.', 'The Milky Way is our galaxy.']} />
      {D > 0 && (
        <g>
          <Sun t={t} x={1500} y={mix(330, 62, pr(D, 2.6, 3.1, back))} r={D > 2.6 ? 92 : 0.01} badge={0} mood="happy2" lx={-0.5} ly={0.7} arms={[-24, 34 + 22 * sn(t, 0.55)]} halo={D > 2.6 ? 0.7 : 0} />
          <g opacity={pr(D, 0.1, 0.5)}>
            <path d="M1180 132H1640Q1668 132 1668 160V258H1180Z" fill={GOLD} />
            <Txt x={960} y={222} s={72} c="#3a2400">
              REMEMBER
            </Txt>
          </g>
          <Cat t={t} x={430} y={138} s={0.62} lx={0.9} ly={-0.3} tip={6} paw={D > 3 ? 0.5 + 0.5 * sn(t, 0.7) : 0} />
          {D > 0.6 && <Torch t={t} x={1520} y={mix(1200, 884, pr(D, 0.6, 1.1, back))} s={0.72} feet on={D < 5.6 ? 1 : 0} glow={0.7} mood={D > 5.6 ? 'happy' : 'happy2'} lx={-0.5} />}
          {[...Array(9)].map((_, i) => {
            const k = (t * (0.13 + 0.05 * rnd(i)) + rnd(i * 3)) % 1;
            return <Bubble key={i} t={t} x={i % 2 ? 60 + rnd(i) * 150 : 1720 + rnd(i) * 150} y={1150 - k * 1250} r={24 + rnd(i * 5) * 32} seed={i} />;
          })}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd23a', 960, 430]},
  {C: S2, from: ['#ffe48a', 700, 560]},
  {C: S3, from: ['#fff0a8', 910, 600]},
  {C: S4, k: 'cut'},
  {C: S5, from: ['#ffd23a', 1500, 300]},
  {C: S6, from: ['#ffc8a8', 1100, 620]},
  {C: S7, from: ['#ffe48a', 620, 660]},
  {C: S8, k: 'cut'},
  {C: S9, from: ['#b9a4ff', 1330, 400]},
  {C: S10, from: ['#ffd23a', 960, 430]},
];
