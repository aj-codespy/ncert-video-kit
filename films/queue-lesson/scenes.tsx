// "Who Taught You to Stand in a Queue?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Label, Layer, Lit, Motes, Pic, Place, Poof, Pop, Rays, Recap, Spark, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Above, Brow, Brush, C, CAKE, Cake, CakeTable, Chalk, Clock, Dog, FOUR, Frame, GUESTS, HighChair, KIDS, Linen, Mug, PLAY, Painted, Paper, Petals, Plate, QGH, QY, Queue, Ruler, Shot, Smudge, Swipe, Terrace, Toon, Top, Walk, Who, lin, qx, spot, type Feel} from './cast';

type T = {t: number};
const STRIDE = 205;
/** how far a walker has come; his steps are counted from it, so his feet never slide */
const steps = (x: number, x0 = 0) => Math.abs(x - x0) / STRIDE;
const going = (f: (t: number) => number, t: number) => cl(Math.abs(f(t + 0.05) - f(t - 0.05)) / 24);

/* where the frame hangs in the hall */
const FX = 1290,
  FY = 470,
  FW = 390,
  FH = 570;
const Hall: React.FC<{t: number; v: View; children?: any; lit?: number}> = ({t, v, children, lit = 0}) => (
  <g>
    <Place id="hall" v={v} d={1} />
    <Lit id="hall" v={v} d={1} x={960} y={480} r={1700} on={lit} />
    <Layer v={{...v, z: Math.max(1.02, v.z), r: 0}}>{children}</Layer>
    <Motes t={t} n={16} c="#ffe9a8" o={0.6} r={3} />
  </g>
);

/* 0  A man in a painted suit walks straight to the front ... Nobody smiles back. */
const walk0 = (t: number) => kf(t, [[-0.4, -260], [0.6, 60], [wd(0, 'front') + 0.35, 1690]], (x) => x);
const S0: React.FC<T> = ({t}) => {
  const front = wd(0, 'front'),
    smile = wd(0, 'smiles'),
    no = wd(0, 'nobody'),
    wrong = wd(0, 'wrong');
  const x = walk0(t),
    turned = pr(t, front + 0.55, front + 0.95),
    v = fly(t, [[0, 400, 770, 1.45], [1.5, 640, 720, 1.4], [front, 1420, 690, 1.35], [smile, 1480, 690, 1.5], [no - 0.25, 1450, 680, 1.55], [no + 0.45, 870, 640, 1.02], [wrong - 0.75, 890, 640, 1.04], [wrong + 0.1, 1560, 680, 1.75], [LE(0) + 0.8, 1590, 670, 1.9]]);
  const hop = t > no + 0.7 ? Math.abs(Math.sin(((t - no - 0.7) / 0.75) * Math.PI)) * 150 * cl((wrong + 0.4 - t) * 3) : 0;
  return (
    <Terrace t={t} v={v} n={8}>
      <Who t={t} id="oops" x={qx(5) + 96} y={QY - 16 - hop} gh={QGH} mood="shock" lx={1} sh={0} />
      <Queue
        t={t}
        face={(i) => (i > 3 ? pr(t, no - 0.1 + (8 - i) * 0.06, no + 0.2 + (8 - i) * 0.06) : 1)}
        mood={(i) => (t < no - 0.4 ? (x > qx(i) - 90 ? 'puzzled' : 'calm') : i % 3 === 1 ? 'frown' : 'flat')}
        lx={(i) => (t > no - 0.4 ? 1 : cl((x - qx(i)) / 160, -1, 1))}
      />
      <g transform={`translate(${x} 0) scale(${Math.max(0.06, Math.abs(1 - 2 * turned))} 1) translate(${-x} 0)`}>
        {turned < 0.5 ? (
          <Walk t={t} x={x} y={1062} gh={585} p={steps(x)} go={1 - pr(t, front + 0.3, front + 0.55)} mood="smile" lx={0.8} />
        ) : (
          <Who t={t} id="portrait" x={x} y={1062} gh={585} flip mood={t > wrong - 0.2 ? 'laugh' : 'beam'} lx={-0.8} />
        )}
      </g>
      {t > smile && t < no && <Sparks t={t} n={7} x={1540} y={450} w={330} h={260} c="#fff" r={24} />}
    </Terrace>
  );
};

/* 1  He is three days old. Tara painted him on Thursday ... A fine suit, and no past at all. */
const DAYS = ['SUN', 'SAT', 'FRI', 'THU'];
const Calendar: React.FC<{t: number; x: number; y: number; a: number}> = ({t, x, y, a}) => {
  const n = cl((t - a) / 0.42, 0, 3),
    k = Math.floor(n),
    q = n - k,
    leaf = (d: string, c: string) => (
      <g>
        <rect x={-120} y={-60} width={240} height={230} rx={10} fill="#fffdf6" stroke={C.ink} strokeWidth={5} />
        <Txt x={0} y={88} s={82} c={c}>
          {d}
        </Txt>
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 3.3) * 1.5})`}>
      <rect x={-118} y={-40} width={256} height={226} rx={10} fill="#27356e" opacity={0.2} />
      {leaf(DAYS[Math.min(3, k + 1)], k + 1 >= 3 ? C.coral : C.navy)}
      {k < 3 && <g transform={`translate(${-q * q * 260} ${-q * 90 + q * q * 420}) rotate(${-q * 60})`} opacity={1 - q ** 4}>{leaf(DAYS[k], C.navy)}</g>}
      <rect x={-128} y={-104} width={256} height={58} rx={10} fill={C.coral} stroke={C.ink} strokeWidth={5} />
      {[-70, 0, 70].map((q2) => (
        <rect key={q2} x={q2 - 6} y={-122} width={12} height={40} rx={6} fill="#e9edf5" stroke={C.ink} strokeWidth={4} />
      ))}
    </g>
  );
};
const S1: React.FC<T> = ({t}) => {
  const three = wd(1, 'three'),
    paint = wd(1, 'tara') + 0.1,
    bday = wd(1, 'birthday') - 0.1,
    fine = wd(1, 'fine'),
    past = wd(1, 'past');
  const v = fly(t, [[9.7, 850, 330, 1.95], [three - 0.3, 850, 330, 2.02], [three + 0.35, 930, 560, 1.12], [bday, 900, 540, 1.24]]),
    p = t < three ? 1 : t < paint - 0.1 ? 1 - pr(t, three, three + 1.25, lin) : pr(t, paint, bday - 0.3, lin),
    swing = t > paint ? Math.sin((t - paint) * 7) : 0;
  const h = fly(t, [[bday, FX - 40, 430, 1.75], [fine + 0.4, FX - 60, 440, 1.6], [fine + 1.2, 1000, 560, 1.12], [past + 1, 960, 560, 1.06]]),
    cur = 1 - pr(t, fine + 0.55, fine + 1.15),
    gx = kf(t, [[fine + 0.5, 180], [fine + 1.2, 640], [past, 640], [LE(1) + 0.6, 560]]),
    open = pr(t, past - 0.35, past + 0.25, eo);
  return (
    <g>
      <Shot t={t} b={bday}>
        <Place id="studio" v={v} d={1} />
        <Layer v={{...v, r: 0}}>
          <rect x={566} y={96} width={620} height={880} rx={6} fill="#27356e" opacity={0.16} />
          <rect x={550} y={80} width={620} height={880} rx={6} fill="#fffdf6" stroke={C.ink} strokeWidth={6} />
          <rect x={562} y={92} width={596} height={856} fill="none" stroke="#e8dcc2" strokeWidth={8} />
          <Pic id="portrait_sh" x={850 - 257 * 0.6} y={130} w={719 * 0.6} op={0.22} />
          <Painted p={p} n={7}>
            <Who t={t} id="portrait" x={850} y={930} gh={793} mood={t < three + 0.4 ? 'puzzled' : t > bday - 1 ? 'smile' : 'flat'} lx={sn(t, 2.2) * 0.8} ly={-0.3} live={0.3} />
          </Painted>
          <Calendar t={t} x={1370} y={300} a={three + 0.1} />
          <Shot t={t} a={three + 0.1}>
            <Who t={t} id="explain" x={330} y={1010} gh={810} mood={t > paint ? 'smile' : 'calm'} lx={0.8} ly={-0.2}>
              <Brush x={748} y={196 + swing * 26} r={-122 + swing * 12} s={1.25} c={C.cobalt} />
            </Who>
          </Shot>
          {t > paint && p < 1 && <Swipe d={`M${640 + swing * 60} ${240 + p * 560}q120 -40 260 10`} c={C.cobalt} w={46} p={cl((t * 1.6) % 1)} />}
        </Layer>
      </Shot>
      <Shot t={t} a={bday}>
        <Hall t={t} v={h}>
          <Frame t={t} x={FX} y={FY} w={FW} h={FH} cur={cur} mood={t < fine + 0.3 ? 'calm' : 'smile'} lx={sn(t, 1.9) * 0.7} />
          {t < fine + 1 && t > fine - 0.1 && <Sparks t={t} n={8} x={FX - 130} y={330} w={260} h={330} c="#ffffff" r={26} />}
          <Who t={t} id="explain" x={960} y={1030} gh={560} flip mood={t > fine + 0.4 ? 'worry' : 'proud'} lx={t > fine + 0.4 ? -0.9 : 0.6} />
          <Who t={t} id="grandmother" x={gx} y={1040 - Math.abs(Math.sin(gx / 46)) * 12} gh={545} flip mood="puzzled" lx={1} ly={-0.4} />
        </Hall>
        {open > 0 && (
          <g transform={`translate(${mix(2400, 1470, open)} 600) rotate(${-5 + sn(t, 3) * 1.2}) scale(0.9)`} stroke={C.ink} strokeWidth={6} strokeLinejoin="round">
            <rect x={-392} y={-240} width={800} height={520} rx={20} fill="#27356e" opacity={0.25} stroke="none" />
            <rect x={-400} y={-260} width={800} height={520} rx={20} fill={C.cobalt} />
            <rect x={-380} y={-242} width={376} height={484} rx={8} fill="#fffaf0" />
            <rect x={4} y={-242} width={376} height={484} rx={8} fill="#fffaf0" />
            <path d="M0 -242V242" strokeWidth={4} />
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M-340 ${-60 + i * 62}h296M44 ${-60 + i * 62}h296`} stroke="#ddd0b4" strokeWidth={4} strokeDasharray="14 10" />
            ))}
            <g stroke="none">
              <Txt x={-192} y={-140} s={68} c={C.cobalt}>
                MY PAST
              </Txt>
            </g>
            <g transform={`translate(${190 + sn(t, 1.3) * 60} ${-120 + sn(t, 0.9) * 26}) rotate(${sn(t, 0.7) * 24})`} strokeWidth={3}>
              <ellipse cx={-13} rx={16} ry={18 * Math.abs(Math.sin(t * 24)) + 4} fill="#d8c7a0" />
              <ellipse cx={13} rx={16} ry={18 * Math.abs(Math.sin(t * 24)) + 4} fill="#d8c7a0" />
              <ellipse rx={4} ry={13} fill="#8a744a" />
            </g>
          </g>
        )}
      </Shot>
    </g>
  );
};

/* 2  He smelled mango cake, and climbed out of his frame. The curtain opens at one. */
const Smell: React.FC<{t: number; d: string; p: number; w?: number}> = ({t, d, p, w = 34}) => (
  <g opacity={0.9} transform={`translate(0 ${sn(t, 1.7) * 9})`}>
    <Swipe d={d} c="#ffc93a" w={w} p={p} o={0.85} />
  </g>
);
const S2: React.FC<T> = ({t}) => {
  const smell = wd(2, 'smelled'),
    cake = wd(2, 'cake'),
    climb = wd(2, 'climbed'),
    opens = wd(2, 'opens'),
    one = wd(2, 'one'),
    time = wd(2, 'time') - 0.2;
  const v = fly(t, [[19.7, FX, 330, 2.1], [cake, FX - 20, 350, 2.2], [climb - 0.1, FX - 90, 420, 1.75], [climb + 0.9, 1130, 560, 1.18], [opens, 1080, 540, 1.1], [one + 0.2, 960, 540, 1.04], [time, 960, 540, 1.04]]),
    j = pr(t, climb, climb + 0.75, lin),
    out = t > climb,
    hx = mix(FX, 1010, j),
    hy = mix(FY + FH / 2 - 16, 1034, j * j) - Math.sin(j * Math.PI) * 40,
    gone = kf(t, [[opens - 0.1, 0], [time, 1]], (x) => x),
    gx = kf(t, [[opens - 0.4, -160], [time + 0.3, 760]], (x) => x);
  const w = fly(t, [[time, 1180, 700, 1.3], [wd(2, 'slice'), 1540, 690, 1.7], [LE(2) + 0.7, 1700, 660, 2.1]]),
    run = kf(t, [[time, 640], [LE(2) + 0.2, 1540]], (x) => x);
  return (
    <g>
      <Shot t={t} b={time}>
        <Hall t={t} v={v}>
          <Frame t={t} x={FX} y={FY} w={FW} h={FH} cur={t < climb ? 1 : 1 - pr(t, wd(2, 'curtain') - 0.1, wd(2, 'curtain') + 0.35) * (1 - pr(t, opens, opens + 0.35))} who={out ? 0 : 1} mood={t > smell + 0.2 ? 'bliss' : 'calm'} lx={-0.7} />
          <Smell t={t} d={`M${FX - 760} 610C${FX - 560} 470 ${FX - 520} 760 ${FX - 330} 560S${FX - 180} 300 ${FX - 46} ${FY - 226}`} p={t < climb + 0.3 ? pr(t, smell - 0.5, cake, lin) : 1 - pr(t, climb + 0.3, climb + 1)} />
          {out && (
            <Walk t={t} x={hx - pr(t, climb + 0.8, opens - 0.2, lin) * 130} y={hy} gh={FH * 0.97 + 20 * j} p={j < 1 ? 0 : steps(pr(t, climb + 0.8, opens - 0.2, lin) * 200) + 0} go={0.6} flip a={j < 1 ? -Math.sin(j * Math.PI) * 10 : 0} mood={t > opens - 0.3 ? 'flat' : 'smile'} lx={t > opens - 0.3 ? 0 : -0.8} sh={0.24 * j ** 6} />
          )}
          <Poof t={t} a={climb + 0.72} x={1010} y={1030} r={110} c="#dfe7f7" />
          {t > opens - 0.4 && <Who t={t} id="grandmother" x={gx - 60} y={1052 - Math.abs(Math.sin(gx / 46)) * 12} gh={555} flip mood="bliss" lx={-0.5} ly={-0.5} />}
          {t > one - 0.45 && (
            <g transform={`translate(690 300) scale(${pr(t, one - 0.45, one - 0.05, back) * (1 + gone * 0.04)})`}>
              <Clock x={0} y={0} r={165} h={11.5} one={1} t={t} />
            </g>
          )}
        </Hall>
      </Shot>
      <Shot t={t} a={time}>
        <Terrace t={t} v={w} n={8} table={false}>
          <Smell t={t} d={`M${CAKE - 20} 560C${CAKE - 160} 440 ${CAKE - 260} 640 ${CAKE - 420} 540S${CAKE - 700} 560 ${CAKE - 900} 500`} p={pr(t, time - 0.4, time + 0.5, lin)} w={26} />
          <Queue t={t} />
          <Walk t={t} x={run} y={1062} gh={585} p={steps(run)} mood="beam" lx={0.9} ly={-0.1} />
          {[0, 1, 2].map((i) => run > 760 + i * 200 && <Smudge key={i} x={740 + i * 200} y={1056 + (i % 2) * 14} s={0.42} />)}
          <Glow x={CAKE} y={610} r={300} c="#ffe48a" o={0.55 + 0.2 * sn(t, 0.9)} />
          <CakeTable t={t} x={CAKE} y={QY + 6} n={8} />
        </Terrace>
      </Shot>
    </g>
  );
};

/* the queue from above, with the cake at its end */
const AY = 560;
const TopCake: React.FC<{t: number; x: number; y: number; n: number}> = ({t, x, y, n}) => (
  <g transform={`translate(${x} ${y})`} stroke={C.ink} strokeWidth={4} strokeLinejoin="round">
    <circle cx={14} cy={18} r={188} fill="#27356e" opacity={0.2} stroke="none" />
    <circle r={184} fill="#fffdf6" />
    <circle r={168} fill="none" stroke={C.coral} strokeWidth={9} />
    <circle r={136} fill="#dfe8f6" />
    {[...Array(n)].map((_, i) => {
      const a = Math.PI * 0.86 + (i * Math.PI) / 4,
        b = a + Math.PI / 4,
        m = (a + b) / 2,
        at = (g: number, r: number) => `${Math.cos(g) * r} ${Math.sin(g) * r}`;
      return (
        <g key={i}>
          <path d={`M0 0L${at(a, 112)}A112 112 0 0 1 ${at(b, 112)}Z`} fill="#fff3cf" />
          <path d={`M${at(a + 0.12, 88)}A88 88 0 0 1 ${at(b - 0.12, 88)}`} stroke="#ffb52e" strokeWidth={15} fill="none" strokeLinecap="round" />
          {[0.2, 0.5, 0.8].map((q) => (
            <circle key={q} cx={Math.cos(mix(a, b, q)) * 104} cy={Math.sin(mix(a, b, q)) * 104} r={10} fill="#ffffff" strokeWidth={3} />
          ))}
          <circle cx={Math.cos(m) * 56} cy={Math.sin(m) * 56} r={11} fill={i % 2 ? '#7fc4f4' : '#f58c74'} strokeWidth={3} />
          <circle cx={Math.cos(m) * 56} cy={Math.sin(m) * 56} r={7 + sn(t, 0.6, i * 0.2)} fill="#ffe24a" stroke="none" />
        </g>
      );
    })}
  </g>
);
const TopQueue: React.FC<{t: number; dx?: (i: number) => number; chalk?: boolean; n?: number}> = ({t, dx = () => 0, chalk, n = 8}) => (
  <g>
    {[...Array(9)].map((_, i) => (
      <Top key={i} t={t} i={i} x={qx(i) + dx(i)} y={AY} r={sn(t, 3.1, i * 0.23) * 4} chalk={chalk} />
    ))}
    <TopCake t={t} x={CAKE + 10} y={AY} n={n} />
  </g>
);
/* something that is not there: it pops up in dashes and is gone again */
const Ghost: React.FC<{t: number; a: number; b: number; x: number; y: number; children: any}> = ({t, a, b, x, y, children}) => {
  const p = pr(t, a - 0.12, a + 0.22, back) * (1 - pr(t, b - 0.2, b, ei));
  return t < a - 0.12 || t > b ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`} fill="none" strokeLinejoin="round" strokeLinecap="round">
      <g stroke="#ffffff" strokeWidth={19} opacity={0.95} fill="rgba(255,255,255,.5)">
        {children}
      </g>
      <g stroke={C.cobalt} strokeWidth={8} strokeDasharray="22 16" strokeDashoffset={-t * 60}>
        {children}
      </g>
    </g>
  );
};

/* 3  There is a queue, whispers Tara ... No rope, no sign, no guard. So how does everybody else know? */
const S3: React.FC<T> = ({t}) => {
  const q = wd(3, 'queue'),
    how = wd(3, 'how') - 0.15,
    rope = wd(3, 'rope'),
    sign = wd(3, 'sign'),
    guard = wd(3, 'guard'),
    so = wd(3, 'so') - 0.1;
  const v = fly(t, [[28.5, 300, 660, 1.75], [q - 0.25, 320, 660, 1.82], [q + 0.6, 1180, 620, 1.12], [how - 0.25, 1240, 620, 1.12], [how + 0.4, 330, 650, 1.7], [rope - 0.45, 340, 650, 1.74], [rope, 980, 640, 1.05], [so, 1040, 640, 1.08]]);
  const v2 = fly(t, [[so, 1200, AY, 1.5], [so + 1.4, 1010, 540, 0.96], [LE(3) + 1, 1010, 540, 0.93]]);
  const hop = (i: number) => {
    const d = t - q - 0.05 - i * 0.07;
    return d > 0 && d < 0.4 ? Math.sin((d / 0.4) * Math.PI) * 26 : 0;
  };
  const near = t > rope - 0.6;
  return (
    <g>
      <Shot t={t} b={so}>
        <Terrace t={t} v={v} n={7}>
          <Queue t={t} hop={hop} face={() => 0} lx={() => 0.8} />
          <Who t={t} id="note" x={near ? 200 : 170} y={1080} gh={600} mood={t > how ? 'puzzled' : 'calm'} lx={t > q && t < how ? 1 : 0.8} ly={t > rope ? -0.2 : 0.1} talk={t > how && t < rope - 0.7} />
          <Who t={t} id="oops" x={500} y={1086} gh={600} mood={t > how ? 'worry' : 'shock'} lx={t > q && t < how ? 1 : -0.9} talk={t < how - 0.6} />
          <Ghost t={t} a={rope} b={sign - 0.05} x={960} y={1050}>
            {[-560, -190, 190, 560].map((x) => (
              <path key={x} d={`M${x - 44} 0H${x + 44}M${x} 0V-250M${x - 20} -270a20 20 0 1 0 40 0a20 20 0 1 0 -40 0`} />
            ))}
            <path d="M-560 -236Q-375 -120 -190 -236Q0 -120 190 -236Q375 -120 560 -236" />
          </Ghost>
          <Ghost t={t} a={sign} b={guard - 0.05} x={960} y={1050}>
            <path d="M0 0V-330M-60 0H60M-250 -620H250V-330H-250Z" />
            <path d="M-150 -475H110M50 -540L125 -475L50 -410" />
          </Ghost>
          <Ghost t={t} a={guard} b={so + 0.1} x={960} y={1050}>
            <path d="M-70 0V-300H70V0M0 -20V-280M-70 -300L-130 -540Q0 -620 130 -540L70 -300M-130 -540L-40 -420H130M130 -540L40 -400H-130" />
            <path d="M-72 -648a72 80 0 1 0 144 0a72 80 0 1 0 -144 0M-66 -664H66M-54 -664q24 44 48 0M6 -664q24 44 48 0" />
          </Ghost>
        </Terrace>
      </Shot>
      <Shot t={t} a={so}>
        <Above t={t} v={v2}>
          <TopQueue t={t} n={7} />
          <Top t={t} i={9} x={1720 + sn(t, 1.1) * 8} y={AY + 236 + sn(t, 0.8) * 8} r={-52 + sn(t, 1.3) * 12} />
          <Top t={t} i={10} x={1300} y={AY + 270} r={-20 + sn(t, 2) * 6} />
          {[...Array(8)].map((_, i) => {
            const p = pr(t, wd(3, 'everybody') + i * 0.06, wd(3, 'everybody') + 0.3 + i * 0.06, back);
            return p <= 0 ? null : <path key={i} d={`M${qx(i) + 62} ${AY - 130}h${62 * p}M${qx(i) + 62} ${AY - 146}v32M${qx(i) + 62 + 62 * p} ${AY - 146}v32`} stroke={C.cobalt} strokeWidth={9} strokeLinecap="round" />;
          })}
        </Above>
      </Shot>
    </g>
  );
};

/* 4  They share a norm: a rule for behaving that nobody has to write down ... until somebody breaks it. */
const S4: React.FC<T> = ({t}) => {
  const nm = wd(4, 'norm'),
    nob = wd(4, 'nobody') - 0.15,
    you = wd(4, 'you') - 0.15,
    brk = wd(4, 'breaks');
  const v = fly(t, [[38.3, 1010, 540, 0.95], [nm + 1.4, 960, 500, 0.99], [nob, 960, 490, 1.03]]),
    p = pr(t, nm - 0.35, nm + 1.3, lin);
  const w = fly(t, [[nob, 700, 610, 1.55], [you, 760, 600, 1.68]]);
  const foot = pr(t, brk - 0.5, brk),
    pluck = t < brk ? 0 : 30 * Math.exp(-(t - brk) * 2.4),
    f = knock(fly(t, [[you, 780, 700, 1.35], [brk - 0.4, 400, 710, 1.45], [LE(4) + 1, 310, 700, 1.36]]), t, brk, 12),
    dogx = kf(t, [[you + 0.2, -560], [brk - 0.7, -84]], (x) => x);
  return (
    <g>
      <Shot t={t} b={nob}>
        <Above t={t} v={v}>
          <Chalk t={t} y={AY} p={p} x0={20} x1={1700} dots={[...Array(9)].map((_, i) => qx(i))} w={16} />
          <TopQueue t={t} n={7} />
          <Top t={t} i={9} x={1690} y={AY + 230} r={-60 + sn(t, 1.6) * 20} />
          <Top t={t} i={10} x={1240} y={AY + 262} r={-86 + sn(t, 2) * 5} />
        </Above>
        <Pop t={t} a={nm} b={nob} x={960} y={215} s={170} c={GOLD} r={-2}>
          NORM
        </Pop>
      </Shot>
      <Shot t={t} a={nob} b={you}>
        <Terrace t={t} v={w} n={7}>
          <Queue t={t} lx={() => 0.8} />
          <Who t={t} id="note" x={560} y={1090} gh={640} mood="puzzled" lx={0.4} ly={0.9} />
          <Who t={t} id="explain" x={960} y={1096} gh={640} mood="smile" lx={-0.8} />
          <Paper x={756} y={610} w={210} h={300 * pr(t, wd(4, 'write') - 0.35, wd(4, 'write') + 0.35, back)} rules={0} t={t} r={-3} />
        </Terrace>
      </Shot>
      <Shot t={t} a={you}>
        <Terrace t={t} v={f} n={7}>
          <Chalk t={t} y={1010} p={1} x0={-200} x1={1700} dots={[...Array(10)].map((_, i) => qx(i - 1))} f={0.32} w={10} pluck={pluck} o={0.35 + 0.65 * (t < brk ? 0 : 1)} />
          <Queue t={t} hop={(i) => (pluck * Math.abs(Math.sin(t * 20 + i))) * 0.5} mood={() => (t > brk ? 'shock' : 'calm')} lx={() => 0.8} />
          <Dog t={t} x={dogx} y={1012 - (dogx < -84 ? Math.abs(Math.sin(t * 13)) * 12 : pluck * 0.6)} s={1.1} up={t > brk ? 6 : 0} mood={t > brk ? 'shock' : 'calm'} />
          <Walk t={t} x={mix(560, 390, foot)} y={1066 - Math.sin(foot * Math.PI) * 30} gh={600} p={0} go={foot < 1 ? 1 : 0.4} flip mood="smile" lx={-0.6} />
        </Terrace>
      </Shot>
    </g>
  );
};

/* 5  Aunt coughs. Uncle lifts one eyebrow. That is a sanction ... This one is all eyebrow. */
const Puffs: React.FC<{t: number; a: number; x: number; y: number; d?: number; s?: number}> = ({t, a, x, y, d = 1, s = 1}) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const p = (t - a - i * 0.07) / 0.75;
      return p < 0 || p > 1 ? null : <circle key={i} cx={x + d * s * (30 + eo(p) * (190 + i * 40))} cy={y + s * (i - 1.5) * 34 * p} r={s * (12 + 26 * p)} fill="#ffffff" stroke={C.cobalt} strokeWidth={4 * s} opacity={1 - p} />;
    })}
  </g>
);
const S5: React.FC<T> = ({t}) => {
  const co = wd(5, 'coughs'),
    un = wd(5, 'uncle') - 0.12,
    eye = wd(5, 'eyebrow'),
    san = wd(5, 'sanction'),
    pun = wd(5, 'punishment'),
    rew = wd(5, 'reward'),
    last = wd(5, 'this') - 0.1;
  const v = fly(t, [[47.1, 900, 560, 1.06], [un, 990, 560, 1.16]]),
    w = fly(t, [[un, 610, 520, 1.3], [san - 0.2, 660, 500, 1.1], [san + 0.5, 960, 540, 1.02], [last, 960, 540, 1.04], [last + 0.7, 700, 420, 1.45], [LE(5) + 0.8, 690, 370, 1.5]], 0.6);
  const bend = t < co ? 0 : Math.sin((t - co) * 14) * Math.exp(-(t - co) * 2.2) + 0.9 * pr(t, co, co + 0.15) * (1 - pr(t, co + 0.35, co + 0.9)),
    up = pr(t, eye - 0.5, san - 0.1) * (1 - pr(t, rew - 0.1, rew + 0.5)) + pr(t, last + 0.3, last + 1.2),
    sad = pr(t, pun - 0.1, pun + 0.35, back) * (1 - pr(t, rew, rew + 0.4)),
    nod = t > rew + 0.45 && t < last ? Math.sin(cl((t - rew - 0.45) / 0.9) * Math.PI * 2) ** 2 : 0,
    glad = t > rew + 0.25;
  return (
    <g>
      <Shot t={t} b={un}>
        <Place id="terrace_blur" v={v} d={0.6} />
        <Petals t={t} />
        <Layer v={v}>
          <Who t={t} id="aunt" x={640} y={1660 - (t > co && t < co + 0.3 ? 14 : 0)} gh={1500} mood={t > co - 0.1 && t < co + 0.4 ? 'bliss' : 'frown'} lx={1} a={t > co ? 5 * Math.exp(-(t - co) * 4) : 0} sh={0} />
          <Cake t={t} x={1440} y={760} r={330} n={6} bend={bend} />
          <Puffs t={t} a={co} x={760} y={470} s={1.5} />
        </Layer>
      </Shot>
      <Shot t={t} a={un}>
        <Place id="terrace_blur" v={{...w, cx: 1920 - w.cx}} d={0.5} />
        <Petals t={t} seed={5} />
        <Layer v={{...w, r: 0}}>
          <Who t={t} id="uncle" x={640} y={1700 + nod * 22} gh={1500} mood={glad && t < last ? 'smile' : 'strict'} lx={t > san ? 1 : 0.4} lift={up * 14} a={nod * 2} sh={0} />
          <Shot t={t} a={up > 0.05 ? eye - 0.45 : 999}>
            <Brow t={t} x={mix(612, 690, up)} y={mix(292, 118, up)} s={mix(0.2, 1.15, up)} r={-6 * up} />
          </Shot>
          <Shot t={t} a={san - 0.1}>
            <g transform={`translate(${mix(700, 0, pr(t, san - 0.1, san + 0.5, eo)) + (glad ? 46 * pr(t, rew, rew + 0.4) : 0)} 0)`}>
              <Who t={t} id="ask" x={1470} y={1500} gh={1190} mood={sad > 0.3 ? 'worry' : glad ? 'beam' : 'puzzled'} lx={-0.9} ly={-0.4} sy={1 - sad * 0.14} sx={1 + sad * 0.05} sh={0} />
            </g>
          </Shot>
          {glad && t < last && <Sparks t={t} n={7} x={880} y={260} w={360} h={360} c="#ffe48a" r={30} />}
        </Layer>
        <Pop t={t} a={san} b={pun - 0.1} x={1370} y={150} s={118} c={GOLD}>
          SANCTION
        </Pop>
        <Pop t={t} a={pun} b={rew - 0.15} x={1390} y={150} s={96} c="#ffb3a6">
          PUNISHMENT
        </Pop>
        <Pop t={t} a={rew} b={last} x={1330} y={150} s={118} c="#b9f2c8">
          REWARD
        </Pop>
      </Shot>
    </g>
  );
};

/* 6  So he starts a list. Rule one: stand behind the last person ... Rule two: not that close. */
const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; n: number; children: string; w?: number}> = ({t, a, b = 1e9, x, y, n, children, w = 640}) => {
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.2, b, ei));
  return t < a || t > b ? null : (
    <g transform={`translate(${x} ${y}) rotate(${-2 + sn(t, 3.4)}) scale(${p})`}>
      <rect x={-w / 2 + 12} y={-68} width={w} height={150} rx={14} fill="#27356e" opacity={0.22} />
      <rect x={-w / 2} y={-80} width={w} height={150} rx={14} fill={C.paper} stroke={C.ink} strokeWidth={5} />
      <path d={`M${-w / 2 + 130} -80V70`} stroke={C.coral} strokeWidth={5} />
      <Txt x={-w / 2 + 66} y={26} s={88} c={C.cobalt}>
        {n}
      </Txt>
      <Txt x={65} y={18} s={58} c={C.navy}>
        {children}
      </Txt>
    </g>
  );
};
const S6: React.FC<T> = ({t}) => {
  const list = wd(6, 'list'),
    beh = wd(6, 'behind') - 0.2,
    does = wd(6, 'does'),
    label = wd(6, 'label'),
    two = wd(6, 'two') - 0.25,
    close = wd(6, 'close');
  const v = fly(t, [[57.5, -180, 640, 1.5], [beh, -170, 650, 1.58], [beh + 0.6, -40, 640, 1.35], [does + 0.2, -10, 600, 1.7], [label - 0.3, 20, 570, 2.6], [two, 20, 570, 2.75], [two + 0.4, -60, 640, 1.45], [LE(6) + 0.8, -100, 640, 1.38]]);
  const x = kf(t, [[beh, -330], [does - 0.1, -2], [close - 0.05, -2], [close + 0.35, -190]], (q) => q),
    hop = t > close - 0.05 ? Math.sin(cl((t - close + 0.05) / 0.4) * Math.PI) * 60 : 0,
    lab = pr(t, label - 0.25, label + 0.15, back) * (1 - pr(t, two, two + 0.2, ei));
  return (
    <g>
      <Terrace t={t} v={v} n={6}>
        <Chalk t={t} y={1010} p={1} x0={-420} x1={1700} dots={[...Array(12)].map((_, i) => qx(i - 1 - (i > 10 ? 11.6 : 0)))} f={0.32} w={8} o={0.5} />
        <Queue t={t} mood={(i) => (i ? 'calm' : t > does ? (t > close + 0.4 ? 'flat' : 'shock') : 'flat')} lx={(i) => (i ? 0.7 : t > does + 0.2 && t < close + 0.5 ? -1 : 0.7)} print={t > does + 0.5} lean={8 * pr(t, two + 0.2, close) * (1 - pr(t, close + 0.2, close + 0.6))} />
        <g>
          <Who t={t} id="note" x={x} y={1040 - hop - (going((q) => kf(q, [[beh, -330], [does - 0.1, -2]], (z) => z), t) > 0.1 ? Math.abs(Math.sin(t * 11)) * 12 : 0)} gh={590} mood={t > close ? 'smile' : t > does ? 'puzzled' : 'proud'} lx={0.8} ly={t < beh ? 0.9 : 0} />
        </g>
      </Terrace>
      <Card t={t} a={list} b={wd(6, 'rule') - 0.1} x={1290} y={140} n={1} w={620}>
        {'. . .'}
      </Card>
      <Card t={t} a={wd(6, 'rule') - 0.1} b={does} x={1290} y={140} n={1} w={620}>
        BEHIND
      </Card>
      {lab > 0 && <path d={`M1130 420L${mix(1130, 1330, cl(lab))} 660`} stroke={C.ink} strokeWidth={8} strokeLinecap="round" strokeDasharray="4 18" />}
      {lab > 0 && (
        <g transform={`translate(1590 780) scale(${lab}) rotate(${4 + sn(t, 2.6) * 2})`} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
          <rect x={-278} y={-206} width={584} height={440} rx={22} fill="#27356e" opacity={0.22} stroke="none" />
          <rect x={-290} y={-220} width={580} height={440} rx={22} fill="#ffffff" />
          <path d="M-268 -198H268V198H-268Z" fill="none" stroke="#c9d2e8" strokeWidth={5} strokeDasharray="16 12" />
          <g transform="translate(-140 -14)">
            <path d="M-90 60Q-80 -40 20 -46H70L92 60Z" fill="#a9d2f5" />
            <path d="M-40 -46Q-30 -92 30 -90Q74 -88 68 -46" fill="none" strokeWidth={16} />
            <circle cx={24} cy={12} r={9} fill={C.ink} />
          </g>
          <g transform="translate(140 -6)">
            <path d="M-94 -36H94L76 62H-76Z" fill="#dfe8f6" />
            <path d="M-86 -10q22 -22 43 0t43 0t43 0t43 0" fill="none" />
            <path d="M-84 -76L84 88M84 -76L-84 88" stroke={C.coral} strokeWidth={15} />
          </g>
          <g stroke="none">
            <Txt x={0} y={168} s={62} c={C.navy}>
              PURE LINEN
            </Txt>
          </g>
        </g>
      )}
      <Card t={t} a={two} x={1240} y={130} n={2} w={900}>
        NOT THAT CLOSE
      </Card>
    </g>
  );
};

/* 7  By noon he has sixty rules, and no cake ... I don't, says Tara. You are born with it. */
const S7: React.FC<T> = ({t}) => {
  const noon = wd(7, 'noon'),
    sixty = wd(7, 'sixty'),
    cake = wd(7, 'cake'),
    how = wd(7, 'how') - 0.15,
    born = wd(7, 'born');
  const v = fly(t, [[67.7, 40, 560, 1.4], [noon + 0.4, 60, 580, 1.4], [cake - 0.2, 1500, 700, 1.15], [how, 1690, 690, 1.6]]),
    roll = pr(t, noon + 0.1, cake + 0.1, lin),
    h = mix(12, 11.5, 1 - pr(t, 67.7, noon + 0.1));
  const w = fly(t, [[how, 900, 640, 1.3], [wd(7, 'i') - 0.1, 860, 620, 1.5], [born - 0.3, 860, 610, 1.55], [LE(7) + 0.8, 760, 600, 1.75]]),
    gx = kf(t, [[wd(7, 'i') - 0.5, 1700], [LE(7) + 0.5, 250]], (q) => q),
    still = gx < 1500 && gx > 500;
  const [px, py] = spot('ask', 1120, 1080, 650, 70, 750);
  const wave = t > born - 0.4 ? Math.sin((t - born) * 9) * 3 * cl((LE(7) + 0.6 - t) * 2) : 0;
  return (
    <g>
      <Shot t={t} b={how}>
        <Terrace t={t} v={v} n={4}>
          <Queue t={t} print lx={(i) => (i ? 0.7 : -0.6)} mood={(i) => (i ? 'calm' : 'flat')} />
          <Who t={t} id="note" x={-190} y={1040} gh={590} mood="proud" lx={0.5} ly={0.9} />
          <g>
            <path d={`M-30 690Q-6 900 40 1046H${40 + 1560 * roll}V1076H20Q-62 900 -92 706Z`} fill={C.paper} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
            {[...Array(44)].map((_, i) => 60 + i * 35 < 20 + 1560 * roll && <path key={i} d={`M${62 + i * 35} 1054h${14 + 10 * rnd(i)}M${62 + i * 35} 1066h${10 + 12 * rnd(i * 3)}`} stroke={C.navy} strokeWidth={4} strokeLinecap="round" />)}
            <ellipse cx={44 + 1560 * roll} cy={1052} rx={22} ry={30} fill="#eadfc4" stroke={C.ink} strokeWidth={4} />
            <path d={`M${44 + 1560 * roll} 1052m-9 0a9 12 0 1 1 9 10`} stroke={C.ink} strokeWidth={3.4} fill="none" />
          </g>
        </Terrace>
        {t < sixty && (
          <g transform={`scale(${1})`}>
            <Clock x={1440} y={196} r={124 * pr(t, 67.8, 68.2, back)} h={h} one={1} t={t} />
          </g>
        )}
        <Pop t={t} a={sixty} b={cake - 0.25} x={960} y={150} s={130} c={GOLD}>
          60 RULES
        </Pop>
        <Pop t={t} a={cake - 0.1} b={how} x={620} y={160} s={130} c="#ffb3a6">
          0 CAKE
        </Pop>
      </Shot>
      <Shot t={t} a={how}>
        <Terrace t={t} v={w} n={4}>
          <Queue t={t} print />
          <Who t={t} id="grandmother" x={gx} y={1024 - Math.abs(Math.sin(gx / 46)) * 10} gh={560} mood="bliss" lx={-1} ly={-0.6} />
          <Who t={t} id="ask" x={1120} y={1080} gh={650} mood={still ? 'flat' : 'puzzled'} lx={still ? 0 : -0.9} live={still ? 0 : 1} talk={t < wd(7, 'he', 2) - 0.1} />
          <Paper x={px + 6} y={py - 4} w={120} h={1100 - py} rules={20} t={still ? 0 : t} from={41} />
          <Who t={t} id="explain" x={620} y={1086} gh={650} mood={t > born - 0.5 ? 'proud' : 'smile'} lx={0.9} a={wave} talk={(t > wd(7, 'i') && t < wd(7, 'says')) || (t > wd(7, 'you', 2) - 0.05 && t < LE(7))} />
        </Terrace>
        <Pop t={t} a={born} x={1180} y={150} s={110} c="#ffffff">
          BORN WITH IT?
        </Pop>
      </Shot>
    </g>
  );
};

/* 8  Really? Baby Kabir ... eating a flower, and wearing the butter. He should be the politest person here. */
const Bloom: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={C.ink} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 0Q30 60 90 74" stroke={C.ink} strokeWidth={15} fill="none" />
    <path d="M0 0Q30 60 90 74" stroke="#5cab4e" strokeWidth={8} fill="none" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d="M0 0Q-34 -34 -14 -62Q0 -72 14 -62Q34 -34 0 0Z" transform={`rotate(${i * 72})`} fill={i % 2 ? '#ff7d6c' : C.coral} />
    ))}
    <circle r={13} fill="#ffd65a" />
  </g>
);
/** the butter dish, upside down; drawn in Kabir's own pixels */
const Butter: React.FC<{t: number; drop: number}> = ({t, drop}) => (
  <g transform={`translate(262 ${54 - (1 - drop) * 520}) rotate(${-9 + sn(t, 1.9) * 2.4 + (1 - drop) * 70})`} stroke={C.ink} strokeWidth={5} strokeLinejoin="round">
    <path d="M-104 -8Q-112 26 -90 30Q-86 66 -72 32Q-40 40 -20 34Q-14 84 6 36Q50 42 70 30Q80 58 92 28Q112 22 104 -8Z" fill="#ffe27a" />
    <path d="M-128 -2Q0 26 128 -2L116 -24H-116Z" fill="#ffffff" />
    <path d="M-92 -22L-80 -98Q0 -116 80 -98L92 -22Q0 -8 -92 -22Z" fill="#ffffff" />
    <path d="M-84 -52Q0 -36 84 -52" stroke={C.cobalt} strokeWidth={9} fill="none" />
    <path d="M-62 -88Q-68 -60 -70 -40" stroke="#cfdcf2" strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);
const Baby: React.FC<{t: number; x: number; y: number; gh: number; mood: Feel; lx?: number; ly?: number; butter?: number; chair?: boolean; flower?: boolean; a?: number; children?: any}> = ({t, x, y, gh, mood, lx, ly, butter, chair, flower, a, children}) => (
  <Who t={t} id="kabir" x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} a={a} sh={chair ? 0 : 0.24} live={2} back={chair ? <HighChair part="back" /> : null}>
    {flower && <Bloom x={276} y={212} s={0.68} r={24 + sn(t, 0.5) * 7} />}
    {chair && <HighChair part="front" />}
    {butter !== undefined && butter > 0 && <Butter t={t} drop={butter} />}
    {children}
  </Who>
);
const S8: React.FC<T> = ({t}) => {
  const baby = wd(8, 'baby'),
    eat = wd(8, 'eating'),
    fl = wd(8, 'flower'),
    wear = wd(8, 'wearing'),
    pol = wd(8, 'politest');
  const v = knock(fly(t, [[77.6, 960, 400, 1.05], [baby, 960, 400, 1.75], [fl + 0.3, 960, 410, 1.95], [wear, 960, 380, 1.6], [wear + 0.8, 960, 520, 1.06], [LE(8) + 0.6, 970, 500, 1.12]]), t, wear + 0.42, 9),
    drop = pr(t, wear - 0.05, wear + 0.42, (x) => x * x),
    med = pr(t, pol - 0.5, pol + 0.2, back),
    lift = 24 * pr(t, pol - 0.6, pol - 0.1) * (1 - pr(t, pol + 0.7, pol + 1));
  const bite = t > pol + 0.35;
  return (
    <g>
      <Place id="lunch" v={v} d={1} />
      <Layer v={{...v, z: Math.max(1.02, v.z), r: 0}}>
        <Who t={t} id="aunt" x={400} y={1086} gh={860} mood="smile" lx={0.9} ly={-0.3} />
        <Who t={t} id="uncle" x={1560} y={1092} gh={860} flip mood={t > pol + 0.75 ? 'smile' : 'strict'} lx={-1} ly={-0.4} lift={lift} liftK={1 + lift * 0.03}>
          <Smudge x={150} y={262} s={0.55} />
        </Who>
        <Baby t={t} x={960} y={650} gh={1080} chair mood={t < eat - 0.1 ? 'beam' : bite ? 'beam' : t > wear + 0.35 && t < wear + 0.9 ? 'shock' : 'chew'} lx={t > pol - 0.4 ? 0.9 : sn(t, 2.4) * 0.5} ly={t > pol - 0.4 && !bite ? -0.8 : 0.1} flower={t > eat - 0.25 && t < pol + 0.2} butter={drop} />
        {med > 0 && (
          <g>
            {[C.ink, C.coral].map((c, i) => (
              <path key={c} d={`M1128 ${mix(-900, 210, med)}L${1096 + sn(t, 1.4) * 6} ${mix(-740, 392, med)}M1128 ${mix(-900, 210, med)}L${1160 + sn(t, 1.4) * 6} ${mix(-740, 392, med)}`} stroke={c} strokeWidth={i ? 21 : 30} strokeLinecap="round" />
            ))}
            <g transform={`translate(${1128 + sn(t, 1.4) * 6} ${mix(-680, 446, med)}) rotate(${sn(t, 1.1) * 5})`}>
              <circle r={68} fill={C.gold} stroke={C.ink} strokeWidth={5} />
              <circle r={52} fill="#ffdf86" stroke="#b77a14" strokeWidth={4} />
              <path d="M-26 -4Q0 32 26 -4M-18 -20v2M18 -20v2" stroke="#8a5a0c" strokeWidth={9} strokeLinecap="round" fill="none" />
            </g>
          </g>
        )}
      </Layer>
      <Pop t={t} a={pol - 0.05} x={420} y={150} s={92} c={GOLD} r={-3}>
        MOST POLITE
      </Pop>
    </g>
  );
};

/* 9  We are born hungry, and loud. The rest comes slowly, stroke by stroke. That is socialisation ... */
const Word: React.FC<{t: number; a: number; b?: number; x: number; y: number; w: number; h?: number; c: string; s?: number; r?: number; children: string}> = ({t, a, b = 1e9, x, y, w, h = 104, c, s = 58, r = -2, children}) => {
  const p = pr(t, a - 0.15, a + 0.3, lin),
    out = pr(t, b - 0.25, b, ei);
  return p <= 0 || out >= 1 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1 - out * 0.6})`} opacity={1 - out}>
      <Swipe d={`M${-w / 2} 8Q${-w / 6} -14 ${w / 6} 6T${w / 2} -4`} c={c} w={h} p={p} seed={w} />
      <g opacity={cl((t - a) * 5)}>
        <text textAnchor="middle" y={s * 0.36} fontFamily="Montserrat, sans-serif" fontWeight={800} fontSize={s} fill="#ffffff" stroke={mixc(c, '#1a1030', 0.72)} strokeWidth={s * 0.17} paintOrder="stroke" strokeLinejoin="round">
          {children}
        </text>
      </g>
    </g>
  );
};
const S9: React.FC<T> = ({t}) => {
  const hun = wd(9, 'hungry'),
    loud = wd(9, 'loud'),
    slow = wd(9, 'slowly'),
    soc = wd(9, 'socialisation'),
    help = wd(9, 'helpless'),
    here = wd(9, 'here');
  const v = fly(t, [[86.5, 700, 600, 1.4], [loud, 700, 600, 1.5], [slow, 700, 590, 1.35], [soc - 0.2, 940, 560, 1.03], [LE(9) + 0.8, 980, 550, 1.05]]),
    p = pr(t, slow - 0.2, soc - 0.1, lin),
    kid = pr(t, help + 0.1, help + 0.7, lin),
    big = pr(t, wd(9, 'learns') - 0.05, wd(9, 'learns') + 0.55, lin),
    man = pr(t, here - 0.35, here + 0.15, eo);
  const wah = t < slow;
  const bx = mix(700, 330, pr(t, soc - 1.3, soc - 0.1));
  return (
    <g>
      <Linen />
      <Place id="canvas" v={v} d={1} op={0.13} />
      <Painted p={p} n={9}>
        <Place id="canvas" v={v} d={1} />
      </Painted>
      <Layer v={{...v, r: 0}}>
        {wah &&
          [0, 1, 2].map((i) => {
            const q = ((t * 0.9 + i / 3) % 1 + 1) % 1;
            return t > loud - 0.3 && <circle key={i} cx={700} cy={560} r={160 + q * 420} fill="none" stroke={C.gold} strokeWidth={16 * (1 - q)} opacity={1 - q} />;
          })}
        <Baby t={t} x={bx} y={930} gh={wah ? 1000 : mix(1000, 760, pr(t, soc - 1.3, soc - 0.1))} mood={wah && t > hun - 0.1 ? 'cry' : t < hun ? 'worry' : 'puzzled'} lx={wah ? 0 : 0.8} ly={-0.2} butter={1} a={wah && t > hun ? sn(t, 0.34) * 2.4 : 0} />
        {t > wd(9, 'stroke') - 0.2 && t < soc && <Swipe d={`M${bx - 260} 470Q${bx - 60} 400 ${bx + 240} 480`} c={C.blue} w={64} p={pr(t, wd(9, 'stroke') - 0.1, wd(9, 'stroke') + 0.5) } o={1 - pr(t, soc - 0.5, soc)} />}
        {t > wd(9, 'stroke') - 0.2 && (
          <g transform={`translate(${bx} 930) scale(${(wah ? 1000 : mix(1000, 760, pr(t, soc - 1.3, soc - 0.1))) / 1322}) translate(-264 -595)`}>
            <Butter t={t} drop={1} />
          </g>
        )}
        {kid > 0 && (
          <g>
            <Who t={t} id="small" x={790} y={985} gh={760} mood="smile" lx={0.7} sh={0.24 * kid} live={kid} />
            <Cover x={800} y={740} w={420} h={600} p={kid} c={[C.coral, C.yellow]} />
          </g>
        )}
        {big > 0 && (
          <g>
            <Who t={t} id="explain" x={1230} y={1010} gh={760} mood="smile" lx={0.6} sh={0.24 * big} />
            <Cover x={1240} y={660} w={460} h={780} p={big} c={[C.blue, C.violet, C.yellow]} />
          </g>
        )}
        {man > 0 && (
          <g opacity={cl(man * 3)}>
            <Who t={t} id="portrait" x={mix(1900, 1650, man)} y={1020} gh={760} flip mood="puzzled" lx={-1} />
          </g>
        )}
      </Layer>
      <Word t={t} a={hun} b={slow} x={1490} y={320} w={520} c="#f08a3c" s={76} h={130}>
        HUNGRY
      </Word>
      <Word t={t} a={loud} b={slow + 0.1} x={1530} y={530} w={440} c={C.gold} s={76} h={130} r={3}>
        LOUD
      </Word>
      <Pop t={t} a={soc} x={960} y={150} s={124} c={GOLD}>
        SOCIALISATION
      </Pop>
    </g>
  );
};
/** strokes that cover a figure and lift off again: it was not there before, and now it is */
const Cover: React.FC<{x: number; y: number; w: number; h: number; p: number; c: string[]}> = ({x, y, w, h, p, c}) => {
  const n = 6;
  return p >= 1 ? null : (
    <g>
      {[...Array(n)].map((_, i) => {
        const q = cl(p * 1.7 - i * 0.12),
          Y = y - h / 2 + ((i + 0.5) * h) / n,
          d = i % 2 ? `M${x + w / 2} ${Y}Q${x} ${Y + 40} ${x - w / 2} ${Y - 10}` : `M${x - w / 2} ${Y}Q${x} ${Y - 40} ${x + w / 2} ${Y + 10}`;
        return (
          <g key={i} fill="none" strokeLinecap="round" opacity={q >= 0.98 ? 0 : 1} strokeDasharray={`${1 - q} 3`} strokeDashoffset={-q}>
            <path d={d} pathLength={1} stroke={c[i % c.length]} strokeWidth={(h / n) * 1.35} />
            {[-0.42, -0.2, 0.05, 0.28, 0.46].map((k, e) => (
              <path key={k} d={d} pathLength={1} transform={`translate(0 ${(k * h) / n})`} stroke={e % 2 ? mixc(c[i % c.length], '#ffffff', 0.4) : mixc(c[i % c.length], '#2a1748', 0.16)} strokeWidth={8 + 5 * rnd(i + e)} opacity={0.8} />
            ))}
          </g>
        );
      })}
    </g>
  );
};

/* 10  So who painted Tara? Her family held the first brush. Say thank you. Wait for your turn. */
const Teddy: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" fill="#c98a4e">
    <ellipse cx={-24} cy={62} rx={17} ry={22} />
    <ellipse cx={24} cy={62} rx={17} ry={22} />
    <ellipse cx={-38} cy={16} rx={13} ry={24} transform="rotate(28 -38 16)" />
    <ellipse cx={38} cy={16} rx={13} ry={24} transform="rotate(-28 38 16)" />
    <ellipse cy={28} rx={34} ry={40} />
    <ellipse cy={34} rx={20} ry={24} fill="#efc793" strokeWidth={3} />
    <circle cx={-27} cy={-58} r={14} />
    <circle cx={27} cy={-58} r={14} />
    <circle cy={-34} r={36} />
    <ellipse cy={-24} rx={17} ry={13} fill="#efc793" strokeWidth={3} />
    <circle cx={-13} cy={-42} r={4} fill={C.ink} />
    <circle cx={13} cy={-42} r={4} fill={C.ink} />
    <ellipse cy={-29} rx={6} ry={4} fill={C.ink} />
    <path d="M-22 0L0 8L22 0L20 16L0 8L-20 16Z" fill={C.blue} strokeWidth={3} />
  </g>
);
const Tin: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={C.ink} strokeWidth={5} strokeLinejoin="round">
    {[-44, -8, 30].map((q, i) => (
      <g key={i}>
        <circle cx={q} cy={-62} r={26} fill="#d99b52" />
        <circle cx={q - 7} cy={-68} r={4} fill="#5c3318" stroke="none" />
        <circle cx={q + 8} cy={-74} r={4} fill="#5c3318" stroke="none" />
      </g>
    ))}
    <path d="M-80 -56V34Q0 62 80 34V-56Q0 -34 -80 -56Z" fill={C.blue} />
    <path d="M-80 -20Q0 6 80 -20V6Q0 32 -80 6Z" fill="#fffaf0" />
    <path d="M-66 -46V28" stroke="#a8dcff" strokeWidth={8} />
  </g>
);
const S10: React.FC<T> = ({t}) => {
  const pa = wd(10, 'painted'),
    fam = wd(10, 'family') - 0.35,
    th = wd(10, 'thank'),
    turn = wd(10, 'turn'),
    prim = wd(10, 'primary'),
    rem = wd(10, 'remember');
  const v = fly(t, [[97, 860, 520, 1.2], [pa, 860, 520, 1.25], [fam, 1000, 530, 1.1]]),
    n = Math.round(58 * pr(t, pa - 0.1, fam - 0.1, lin));
  const w = fly(t, [[fam, 760, 560, 1.12], [th, 720, 620, 1.3], [turn - 0.3, 760, 620, 1.3], [turn + 0.3, 1130, 600, 1.2], [prim - 0.1, 1000, 550, 1.03], [rem - 0.5, 900, 580, 1.1], [rem + 0.2, 830, 640, 1.5], [LE(10) + 0.7, 830, 640, 1.6]]);
  const give = pr(t, th - 0.4, th + 0.1),
    x = mix(660, 800, pr(t, turn - 0.35, turn + 0.15)),
    sink = pr(t, rem - 0.4, rem + 0.5, ei),
    [gx, gy] = spot('grandmother', 1560, 1050, 700, 44, 40);
  const K = 640 / 1322;
  return (
    <g>
      <Shot t={t} b={fam}>
        <Place id="studio" v={v} d={1} />
        <Layer v={{...v, r: 0}}>
          <rect x={600 + n * 7} y={130 - n * 0.9} width={560} height={860} rx={8} fill="#27356e" opacity={0.18} />
          {[...Array(n)].map((_, k) => {
            const i = n - k;
            return <rect key={i} x={580 + i * 7} y={110 - i * 0.9} width={540} height={850} rx={6} fill={[C.coral, C.coral, C.yellow, C.blue, C.yellow, C.violet, C.blue, '#fff7e6'][Math.floor(rnd(i * 3.7) * 8)]} stroke={C.ink} strokeWidth={1.6} />;
          })}
          <path d={`M580 112L${580 + n * 7} ${110 - n * 0.9}H${1120 + n * 7}L1120 112Z`} fill="#efe2c8" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
          <rect x={580} y={110} width={540} height={850} rx={6} fill="#fffaf0" stroke={C.ink} strokeWidth={6} />
          <g>
            <Swipe d="M640 260Q850 200 1060 280" c="#ffe1a6" w={150} p={1} o={0.7} />
            <Swipe d="M1060 480Q850 420 640 500" c="#ffd3ca" w={150} p={1} o={0.7} />
            <Swipe d="M640 720Q850 660 1060 740" c="#cfe9fb" w={150} p={1} o={0.7} />
          </g>
          <Who t={t} id="explain" x={840} y={930} gh={800} mood={t > pa + 0.5 ? 'shock' : 'puzzled'} lx={t > pa + 0.2 ? 1 : 0} />
        </Layer>
      </Shot>
      <Shot t={t} a={fam}>
        <Place id="home" v={w} d={1} />
        <Layer v={{...w, z: Math.max(1.02, w.z), r: 0}}>
          <g opacity={1 - pr(t, rem + 0.2, rem + 0.5)} transform={`translate(${mix(0, 800, sink)} ${mix(0, 860, sink)}) scale(${1 - sink * 0.94})`}>
            <Word t={t} a={th - 0.1} x={760} y={300} w={460} c={C.coral}>
              THANK YOU
            </Word>
            <Word t={t} a={turn - 0.1} x={800} y={430} w={420} c={C.coral} r={2}>
              YOUR TURN
            </Word>
          </g>
          <Swipe d={`M${gx} ${gy}Q1130 40 900 210T640 180`} c={C.coral} w={46} p={pr(t, fam + 0.25, th - 0.4, lin)} o={1 - pr(t, th - 0.45, th - 0.15)} />
          <Who t={t} id="aunt" x={360} y={1050} gh={700} mood="smile" lx={0.9} ly={0.5} />
          <Who t={t} id="grandmother" x={1560} y={1050} gh={700} mood="smile" lx={-0.9} ly={0.3} back={<Brush x={18} y={-74} r={150} s={1.3} c={C.coral} />}>
            <Tin x={300} y={560} s={1.7} />
          </Who>
          <Who t={t} id="uncle" x={1160} y={1046} gh={700} mood={t > turn ? 'smile' : 'calm'} lx={1} ly={0.4} />
          <Who t={t} id="small" x={x} y={1060 - (t > turn - 0.35 && t < turn + 0.15 ? Math.abs(Math.sin((t - turn) * 12)) * 14 : 0)} gh={700} mood={t > rem ? 'puzzled' : t > th - 0.2 ? 'beam' : 'smile'} lx={t > rem ? sn(t, 1.4) : t > turn - 0.3 ? 0.9 : -0.9} ly={t > rem ? 0.6 : -0.2} />
          <Teddy x={mix(510, x - 118, give)} y={mix(800, 912, give) - Math.sin(give * Math.PI) * 60} s={0.9} r={sn(t, 1.7) * 6} />
          {t > rem - 0.1 && [...Array(9)].map((_, i) => <Spark key={i} x={x + (rnd(i) - 0.5) * 190} y={880 + (rnd(i * 3) - 0.5) * 210} r={26 * Math.max(0, Math.sin(cl((t - rem - rnd(i * 7) * 0.7) / 0.8) * Math.PI))} c={i % 2 ? C.coral : '#ffd0c6'} />)}
        </Layer>
        <Pop t={t} a={prim} b={rem - 0.45} x={1440} y={120} s={112} c="#ffb3a6">
          PRIMARY
        </Pop>
      </Shot>
    </g>
  );
};

/* 11  Then came secondary socialisation, at school and beyond ... just a queue, every morning. */
const Badge: React.FC<{t: number; a: number; x: number; y: number; k: number}> = ({t, a, x, y, k}) => {
  const p = pr(t, a, a + 0.35, back);
  return t < a ? null : (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${sn(t, 2.7, k * 0.3) * 3})`} stroke={C.ink} strokeWidth={6} strokeLinejoin="round">
      <circle cx={6} cy={9} r={112} fill="#27356e" opacity={0.2} stroke="none" />
      <circle r={110} fill="#fffaf0" />
      <circle r={96} fill="none" stroke={C.yellow} strokeWidth={9} />
      {k === 0 && (
        <g>
          <rect x={-64} y={-44} width={128} height={78} rx={14} fill={C.coral} />
          <path d="M-52 -30h28v28h-28ZM-12 -30h28v28h-28ZM28 -30h24v28h-24Z" fill="#d7efff" strokeWidth={4} />
          <circle cx={-34} cy={36} r={14} fill="#3a3f55" />
          <circle cx={34} cy={36} r={14} fill="#3a3f55" />
        </g>
      )}
      {k === 1 && (
        <g>
          <path d="M0 -34Q-34 -56 -68 -38V38Q-34 22 0 42Q34 22 68 38V-38Q34 -56 0 -34Z" fill="#ffffff" />
          <path d="M0 -34V42M-54 -20q22 -8 40 2M-54 2q22 -8 40 2M14 -18q22 -10 40 -2M14 4q22 -10 40 -2" fill="none" strokeWidth={5} />
        </g>
      )}
      {k === 2 && (
        <g>
          <path d="M-24 -34V-54H24V-34" fill="none" strokeWidth={10} />
          <rect x={-66} y={-34} width={132} height={82} rx={10} fill="#a5673a" />
          <path d="M-66 0H66" />
          <rect x={-12} y={-10} width={24} height={22} rx={4} fill={C.gold} />
        </g>
      )}
    </g>
  );
};
const Bag: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={C.ink} strokeWidth={5} strokeLinejoin="round">
    <ellipse rx={84} ry={14} fill="#27356e" opacity={0.24} stroke="none" />
    <path d="M-24 -158Q0 -190 24 -158" fill="none" strokeWidth={10} />
    <path d="M-66 -6Q-78 -150 -34 -160H34Q78 -150 66 -6Q0 8 -66 -6Z" fill={C.coral} />
    <path d="M-50 -14V-70H50V-14Q0 -4 -50 -14Z" fill="#ff8d7b" />
    <path d="M-58 -112Q0 -92 58 -112" fill="none" />
    <circle cx={0} cy={-70} r={8} fill={C.gold} />
  </g>
);
const S11: React.FC<T> = ({t}) => {
  const sec = wd(11, 'secondary'),
    bey = wd(11, 'beyond'),
    nob = wd(11, 'nobody') - 0.15,
    just = wd(11, 'there') - 0.2,
    mor = wd(11, 'morning');
  const v = fly(t, [[107.6, 760, 480, 1.35], [sec, 780, 490, 1.25], [bey - 0.3, 860, 520, 1.05], [nob, 1000, 520, 1.1], [nob + 0.5, 760, 520, 1.15], [just, 800, 520, 1.15], [just + 0.6, 960, 600, 1.12], [LE(11) + 0.8, 990, 590, 1.18]]),
    ring = Math.exp(-(Math.max(0, t - 108)) * 0.5) * Math.sin(t * 15) * 26,
    day = cl((t - (mor - 0.75)) / 0.42, 0, 3.999),
    dq = day % 1,
    lineUp = pr(t, just, just + 0.7, eo);
  const row = [
    {k: 0, x: 420},
    {k: 2, x: 690},
    {k: -1, x: 960},
    {k: 3, x: 1262},
    {k: 1, x: 1530},
  ];
  return (
    <g>
      <Place id="school" v={v} d={1} />
      <Layer v={{...v, z: Math.max(1.02, v.z), r: 0}}>
        <Swipe d="M-60 820C300 560 420 260 760 300S1240 560 1500 330S1900 120 2040 60" c={C.yellow} w={92} p={pr(t, sec - 0.2, nob - 0.3, lin)} o={1 - pr(t, nob, nob + 0.4)} />
        <Shot t={t} b={nob + 0.4}>
          <g opacity={1 - pr(t, nob - 0.3, nob - 0.05)}>
            <Badge t={t} a={bey - 0.15} x={1130} y={430} k={0} />
            <Badge t={t} a={bey + 0.15} x={1420} y={390} k={1} />
            <Badge t={t} a={bey + 0.45} x={1690} y={240} k={2} />
          </g>
        </Shot>
        <Shot t={t} b={just + 0.1}>
          <Who t={t} id="small" x={mix(230, 470, pr(t, 107.6, 109.4, lin))} y={1010 - Math.abs(Math.sin(t * 8)) * (t < 109.4 ? 14 : 0)} gh={700} mood={t > nob ? 'puzzled' : 'beam'} lx={0.8} ly={-0.4}>
            <g transform="translate(130 420) rotate(8) scale(1.2)">
              <Bag x={0} y={90} s={0.9} />
            </g>
          </Who>
        </Shot>
        <Shot t={t} b={nob}>
          <g transform={`translate(640 84) rotate(${ring}) scale(0.9)`} stroke={C.ink} strokeWidth={6} strokeLinejoin="round">
            <path d="M0 -40V0" strokeWidth={14} />
            <path d="M-82 122Q-62 92 -58 40Q-50 -8 0 -10Q50 -8 58 40Q62 92 82 122Z" fill={C.gold} />
            <path d="M-34 88Q-32 30 -10 16" stroke="#fff0b8" strokeWidth={12} fill="none" strokeLinecap="round" />
            <circle cy={134} r={18} fill="#a86f13" />
          </g>
        </Shot>
        {t > nob - 0.05 && t < just + 0.4 && (
          <g transform={`translate(1080 ${mix(-700, 500, pr(t, nob - 0.05, nob + 0.45, back)) - 1300 * pr(t, just - 0.05, just + 0.35, ei)}) rotate(${sn(t, 3) * 0.8})`} stroke={C.ink} strokeWidth={7} strokeLinejoin="round">
            <rect x={-346} y={-286} width={720} height={600} rx={16} fill="#27356e" opacity={0.22} stroke="none" />
            <rect x={-360} y={-300} width={720} height={600} rx={16} fill="#2f6f5b" />
            <rect x={-360} y={-300} width={720} height={600} rx={16} fill="none" stroke="#b77a3c" strokeWidth={22} />
            {['MATHS', 'ART', 'SPORT', 'QUEUES'].map((w2, i) => {
              const q = i < 3 ? 1 : pr(t, wd(11, 'queues') - 0.1, wd(11, 'queues') + 0.25);
              return q <= 0 ? null : (
                <g key={w2} transform={`translate(0 ${-196 + i * 132})`} stroke="none">
                  <Txt x={-300} y={24} s={72} anchor="start" c={i === 3 ? '#ffd23a' : '#ffffff'} o={q}>
                    {w2}
                  </Txt>
                  {i < 3 ? <path d="M190 0l28 30l56 -66" stroke="#b9f2c8" strokeWidth={15} fill="none" strokeLinecap="round" /> : <Cross t={t} a={wd(11, 'queues') + 0.15} x={236} y={-2} s={40} />}
                </g>
              );
            })}
          </g>
        )}
        {t > just && (
          <g transform={`translate(${(1 - lineUp) * -1700} 0)`}>
            {row.map((r, i) =>
              r.k < 0 ? (
                <Who key={i} t={t} id="small" x={r.x} y={1030} gh={760} mood="calm" lx={0.8} />
              ) : (
                <Toon key={i} t={t} l={KIDS[r.k]} x={r.x} y={1030 - (lineUp < 1 ? Math.abs(Math.sin(t * 11 + i)) * 16 : 0)} gh={760} face={1} turn={0.7} lx={0.8} mood={i % 2 ? 'smile' : 'calm'} seed={i} armR={-4} armL={i === 4 ? 6 : 4} />
              ),
            )}
            <Bag x={272} y={1034} s={1.0} />
          </g>
        )}
      </Layer>
      {t > mor - 0.8 && (
        <g>
          <g transform={`translate(${mix(250, 1700, dq)} ${420 - Math.sin(dq * Math.PI) * 150})`}>
            <Glow x={0} y={0} r={240} c="#ffe48a" o={0.8} />
            <circle r={66} fill="#ffd23a" stroke="#f39a1e" strokeWidth={8} />
          </g>
          <Pop t={t} a={mor - 0.75} x={960} y={115} s={100} c={GOLD}>
            {['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY'][Math.floor(day)]}
          </Pop>
        </g>
      )}
      <Pop t={t} a={sec} b={nob} x={1330} y={130} s={112} c="#ffe28a">
        SECONDARY
      </Pop>
    </g>
  );
};

/* 12  Friends help to paint. In a peer group ... But push in at the slide, and you slide alone. */
const Slide: React.FC<{part: 'back' | 'front'}> = ({part}) =>
  part === 'back' ? (
    <g stroke={C.ink} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={1330} cy={990} rx={420} ry={26} fill="#27356e" opacity={0.2} stroke="none" />
      <path d="M1130 610V984M1080 610L1010 984" stroke={C.ink} strokeWidth={24} />
      <path d="M1130 610V984M1080 610L1010 984" stroke="#7a55b8" strokeWidth={14} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path d={`M${1072 - i * 17} ${690 + i * 78}H1130`} strokeWidth={24} />
          <path d={`M${1072 - i * 17} ${690 + i * 78}H1130`} stroke="#ffd65a" strokeWidth={14} />
        </g>
      ))}
      <path d="M1068 604H1210V630H1068Z" fill="#7a55b8" />
      <path d="M1076 604V500Q1140 460 1200 520V604" fill="none" strokeWidth={22} />
      <path d="M1076 604V500Q1140 460 1200 520V604" fill="none" stroke="#7a55b8" strokeWidth={12} />
      <path d="M1200 612C1340 640 1420 900 1700 930V968C1400 950 1310 690 1200 650Z" fill="#ff8d7b" />
    </g>
  ) : (
    <g stroke={C.ink} strokeWidth={6} strokeLinejoin="round">
      <path d="M1200 628C1340 660 1410 920 1700 950V990C1390 975 1300 700 1200 670Z" fill={C.coral} />
      <path d="M1216 652C1330 690 1410 940 1690 966" fill="none" stroke="#ffb3a6" strokeWidth={7} />
    </g>
  );
const S12: React.FC<T> = ({t}) => {
  const fr = wd(12, 'friends'),
    peer = wd(12, 'peer'),
    send = wd(12, 'send'),
    room = wd(12, 'room'),
    push = wd(12, 'push'),
    slide = wd(12, 'slide'),
    alone = wd(12, 'alone');
  const v = fly(t, [[115.8, 760, 640, 1.35], [peer, 780, 620, 1.2], [push - 0.4, 760, 640, 1.28], [push + 0.4, 960, 640, 1.18], [slide + 0.5, 1330, 700, 1.4], [alone - 0.2, 1330, 700, 1.4], [alone + 0.5, 980, 560, 1.02]]);
  const run = pr(t, push - 0.45, push + 0.25, lin),
    climb = pr(t, push + 0.25, slide, lin),
    go = pr(t, slide + 0.1, slide + 0.85, (x) => x * x * (3 - 2 * x)),
    leave = pr(t, slide + 0.1, alone, lin),
    q = go;
  // along the chute: the same curve as its drawing
  const bz = (a: number, b: number, c: number, d: number) => (1 - q) ** 3 * a + 3 * (1 - q) ** 2 * q * b + 3 * (1 - q) * q * q * c + q ** 3 * d;
  const sx2 = bz(1180, 1320, 1400, 1640),
    sy2 = bz(622, 640, 900, 940),
    ang = 20 * Math.sin(q * Math.PI);
  const X = [180, 400, 640, 880],
    who = [2, 0, -1, 3];
  const away = (i: number) => ({x: mix(X[i], [330, 660, 520, 800][i], leave), y: mix(1000, 850, leave), g: mix(700, 330, leave)});
  const kid = (i: number) => {
    const w = away(i),
      moving = leave > 0 && leave < 1,
      y = w.y - (moving ? Math.abs(Math.sin(t * 13 + i)) * 12 : 0) - (t > fr && t < peer ? Math.abs(Math.sin((t - fr) * 6 - i)) * 16 : 0);
    if (who[i] < 0) return <Who key={i} t={t} id="small" x={w.x} y={y} gh={w.g} flip={leave > 0 && leave < 1} mood={t > push && leave <= 0 ? 'shock' : leave >= 1 ? 'smile' : t > push ? 'frown' : 'beam'} lx={leave >= 1 ? 0.6 : 0.9} />;
    return i === 1 && t > push - 0.45 ? null : <Toon key={i} t={t} l={PLAY[who[i]]} x={w.x} y={y} gh={w.g} face={leave > 0 && leave < 1 ? 0 : 1} turn={0.7} lx={0.8} mood={t > push && leave <= 0 ? 'shock' : leave >= 1 ? 'beam' : 'smile'} seed={i} step={moving ? t * 3 : undefined} armR={-6} />;
  };
  const rogue = {
    x: run < 1 ? mix(400, 1030, run) : climb < 1 ? mix(1030, 1130, climb) : sx2,
    y: run < 1 ? 1016 - Math.abs(Math.sin(t * 14)) * 16 : climb < 1 ? mix(990, 612, climb) : sy2,
  };
  return (
    <g>
      <Place id="playground" v={v} d={1} />
      <Layer v={{...v, z: Math.max(1.02, v.z), r: 0}}>
        <Swipe d="M-60 360C300 200 520 470 900 330S1500 180 1990 340" c={C.blue} w={84} p={pr(t, fr - 0.1, peer, lin)} o={1 - pr(t, push - 0.8, push - 0.4)} />
        <Slide part="back" />
        {t > slide + 0.3 && t < alone + 2 && (
          <g transform={`translate(560 ${880 - Math.abs(sn(t, 1.5)) * 170})`}>
            <circle r={26} fill={C.yellow} stroke={C.ink} strokeWidth={4} />
            <path d="M-24 -6Q0 10 24 -6" stroke={C.ink} strokeWidth={3} fill="none" />
          </g>
        )}
        {climb >= 1 && <Toon t={t} l={PLAY[0]} x={rogue.x} y={rogue.y} gh={620} sit a={ang} face={1} turn={0.6} mood={t > alone - 0.1 ? 'worry' : q > 0.95 ? 'puzzled' : 'beam'} lx={t > alone - 0.4 ? -1 : 0.8} sh={0} armL={16} armR={-30} />}
        <Slide part="front" />
        {[0, 1, 2, 3].map(kid)}
        {t > push - 0.45 && climb < 1 && <Toon t={t} l={PLAY[0]} x={rogue.x} y={rogue.y} gh={680} face={climb > 0 ? 0 : 1} turn={0.7} mood="proud" lx={0.9} step={t * 4} armL={climb > 0 ? 150 : 34} armR={climb > 0 ? -150 : -40} sh={climb > 0 ? 0 : 0.24} front />}
        <Ghost t={t} a={send} b={push - 0.45} x={1320} y={850}>
          <path d="M-130 0V-420H130V0ZM-96 -30V-386H96V-30Z" />
          <path d="M56 -200a12 12 0 1 0 24 0a12 12 0 1 0 -24 0M-60 -300H60" />
        </Ghost>
        <Cross t={t} a={room} b={push - 0.45} x={1320} y={640} s={92} />
      </Layer>
      <Pop t={t} a={peer} b={push - 0.4} x={760} y={130} s={118} c="#bfe6ff">
        PEER GROUP
      </Pop>
      <Pop t={t} a={alone} x={1340} y={330} s={104} c="#bfe6ff">
        ALONE
      </Pop>
    </g>
  );
};

/* 13  And the mass media. Tara knows exactly how to enter a royal ball ... She has seen the film. */
const Gown: React.FC<{t: number; c: string; rings?: boolean}> = ({t, c, rings}) => {
  const d = mixc(c, '#2a1748', 0.28),
    l = mixc(c, '#ffffff', 0.35);
  return (
    <g stroke={C.ink} strokeWidth={6} strokeLinejoin="round">
      <path d={`M178 452Q258 484 338 452C372 560 ${470 + sn(t, 1.7) * 10} 760 ${560 + sn(t, 2.1) * 12} 962Q430 1010 258 984Q90 1010 ${-60 + sn(t, 2.1) * 12} 962C40 760 142 560 178 452Z`} fill={c} />
      <path d={`M206 476Q150 720 60 970M258 482Q250 740 262 980M306 476Q370 720 456 974`} stroke={d} strokeWidth={14} fill="none" />
      <path d={`M232 480Q200 720 160 976M284 480Q312 720 356 978`} stroke={l} strokeWidth={9} fill="none" />
      <path d="M170 446Q258 486 346 446L340 476Q258 512 176 476Z" fill={rings ? C.coral : C.gold} />
      {rings
        ? [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-30 + i * 146} cy={966 + (i % 2) * 14} r={15} fill="none" stroke="#a9802c" strokeWidth={8} />)
        : [0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} stroke="none">
              <Spark x={30 + i * 90} y={900 - (i % 3) * 110} r={24 + 8 * sn(t, 1.1, i * 0.2)} c="#ffffff" />
            </g>
          ))}
      <path d="M176 34L160 -52L212 -14L256 -76L300 -14L352 -52L336 34Q256 8 176 34Z" fill={rings ? '#fffaf0' : C.gold} />
      {!rings && <circle cx={256} cy={-16} r={11} fill={C.coral} strokeWidth={4} />}
      {rings && <path d="M190 14Q256 -8 322 14" stroke={C.violet} strokeWidth={8} fill="none" strokeDasharray="14 10" />}
    </g>
  );
};
const S13: React.FC<T> = ({t}) => {
  const media = wd(13, 'media'),
    enter = wd(13, 'enter') - 0.25,
    ball = wd(13, 'ball'),
    never = wd(13, 'never') - 0.1,
    film = wd(13, 'film');
  const v = fly(t, [[124.8, 860, 560, 1.12], [media + 0.6, 860, 540, 1.2], [enter - 0.5, 930, 500, 1.35], [enter + 0.15, 950, 476, 3]]);
  const w = fly(t, [[enter, 960, 540, 1.3], [enter + 0.8, 960, 560, 1.06], [never, 900, 600, 1.35]]);
  const u = fly(t, [[never, 900, 600, 1.35], [never + 0.7, 860, 580, 1.12], [LE(13) + 0.7, 760, 600, 1.3]]);
  const dip = (a: number) => Math.sin(cl((t - a) / 0.9) * Math.PI);
  const step = pr(t, enter, ball, lin);
  const Screen = (
    <g>
      <rect x={626} y={238} width={672} height={472} rx={18} fill="#27356e" opacity={0.25} />
      <rect x={612} y={222} width={676} height={476} rx={18} fill="#262338" stroke={C.ink} strokeWidth={6} />
      <clipPath id="scr">
        <rect x={632} y={242} width={636} height={436} rx={6} />
      </clipPath>
      <g clipPath="url(#scr)">
        <Pic id="hall_lit" x={550} y={225} w={800} />
        <Who t={t} id="small" x={950 + sn(t, 3) * 30} y={650} gh={400} mood="proud" lx={0.4} sh={0.2}>
          <Gown t={t} c={C.violet} />
        </Who>
        <path d={`M632 242H${742 + sn(t, 3) * 6}Q720 460 ${700} 678H632Z`} fill={C.violet} stroke={C.ink} strokeWidth={4} />
        <path d={`M1268 242H${1158 + sn(t, 3) * 6}Q1180 460 1200 678H1268Z`} fill={C.violet} stroke={C.ink} strokeWidth={4} />
      </g>
      <path d="M660 256L760 256L690 420L660 420Z" fill="#ffffff" opacity={0.16} />
    </g>
  );
  return (
    <g>
      <Shot t={t} b={enter + 0.15}>
        <Place id="home" v={v} d={1} />
        <Layer v={{...v, z: Math.max(1.02, v.z), r: 0}}>
          {Screen}
          <g opacity={(0.3 + 0.08 * sn(t, 0.43) + 0.05 * sn(t, 0.17)) * pr(t, media - 0.2, media + 0.3)}>
            <path d="M640 690L200 1080H1500L1262 690Z" fill={C.violet} opacity={0.55} />
            <Glow x={950} y={470} r={720} c="#b98be8" o={0.7} />
          </g>
          <Who t={t} id="small" x={430} y={1050} gh={720} mood={t > media ? 'shock' : 'smile'} lx={0.9} ly={-0.4} />
          <Swipe d="M560 760Q800 690 1000 760T1420 730" c={C.violet} w={58} p={pr(t, media - 0.15, media + 0.7, lin)} o={1 - pr(t, enter - 0.5, enter - 0.2)} />
        </Layer>
      </Shot>
      <Shot t={t} a={enter + 0.15} b={never}>
        <Place id="hall_lit" v={w} d={1} />
        <Layer v={{...w, z: Math.max(1.02, w.z), r: 0}}>
          <path d="M800 1130L900 930H1020L1120 1130Z" fill="#c9a4f2" stroke={C.ink} strokeWidth={5} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Toon key={i} t={t} l={{...GUESTS[i], kind: GUESTS[i].kind === 'shorts' ? 'trousers' : GUESTS[i].kind, top: ['#f3b6c8', '#a9c9f5', '#fbe3a8', '#b7e3cf', '#c8b6f0'][i], low: GUESTS[i].kind === 'dress' ? ['#f3b6c8', '', '#fbe3a8'][i] : '#3b4675', hat: undefined}} x={[330, 540, 1370, 1560, 1740][i]} y={[1010, 980, 980, 1006, 1040][i]} gh={560} face={1} turn={i < 2 ? 0.7 : -0.7} lx={i < 2 ? 1 : -1} mood="beam" seed={i} a={(i < 2 ? 7 : -7) * dip(ball - 0.1)} />
          ))}
          <Who t={t} id="small" x={960} y={mix(960, 1040, step) + dip(ball + 0.1) * 30} gh={mix(500, 760, step)} mood="proud" lx={sn(t, 2)} ly={-0.2} sy={1 - dip(ball + 0.1) * 0.1} sh={0}>
            <Gown t={t} c={C.violet} />
          </Who>
          <Sparks t={t} n={14} x={500} y={200} w={920} h={600} c="#ffffff" r={26} />
        </Layer>
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${d < 0 ? 0 : 1920} 0) scale(${d < 0 ? 1 : -1} 1)`}>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M-20 -20H${mix(700, 250, pr(t, enter + 0.1, enter + 0.9)) - i * 62}Q${mix(560, 200, pr(t, enter + 0.1, enter + 0.9)) - i * 62} 560 ${mix(620, 170, pr(t, enter + 0.1, enter + 0.9)) - i * 52} 1100H-20Z`} fill={[C.violet, mixc(C.violet, '#ffffff', 0.16), mixc(C.violet, '#2a1748', 0.14)][i]} stroke={C.ink} strokeWidth={5} />
            ))}
          </g>
        ))}
      </Shot>
      <Shot t={t} a={never}>
        <Place id="home" v={u} d={1} />
        <Layer v={{...u, z: Math.max(1.02, u.z), r: 0}}>
          {Screen}
          <Who t={t} id="small" x={820} y={1050 + dip(film - 0.15) * 34} gh={760} flip mood={t > film - 0.2 ? 'bliss' : t < never + 0.9 ? 'shock' : 'proud'} lx={-0.8} sy={1 - dip(film - 0.15) * 0.1} a={dip(film - 0.15) * -5}>
            <Gown t={t} c="#e9b957" rings />
          </Who>
        </Layer>
      </Shot>
      <Pop t={t} a={media} b={enter} x={960} y={96} s={112} c="#dcc2ff">
        MASS MEDIA
      </Pop>
      <Pop t={t} a={wd(13, 'royal')} b={never} x={960} y={150} s={112} c="#ffffff">
        ROYAL BALL
      </Pop>
      <Pop t={t} a={never + 0.1} x={1390} y={930} s={112} c="#dcc2ff">
        NEVER BEEN
      </Pop>
    </g>
  );
};

/* 14  But she was never just a wall to paint. Some of it she copied, some she painted over. You hold a brush too. */
const S14: React.FC<T> = ({t}) => {
  const wall = wd(14, 'wall'),
    cop = wd(14, 'copied'),
    pain = wd(14, 'painted') - 0.1,
    over = wd(14, 'over'),
    you = wd(14, 'you') - 0.12,
    hold = wd(14, 'hold');
  const v = fly(t, [[133.6, 860, 580, 1.15], [wall, 840, 580, 1.25], [cop - 0.4, 900, 560, 1.12], [pain, 960, 540, 1.04], [you, 960, 540, 1.08]]),
    w = fly(t, [[you, 960, 540, 1.04], [LE(14) + 1, 960, 540, 1.16]]);
  const grow = pr(t, over - 0.05, over + 0.7, lin),
    brick = pr(t, wall - 0.6, wall - 0.05, back) * (1 - pr(t, wall + 0.65, wall + 1, ei)),
    cp = pr(t, cop - 0.15, cop + 0.75, lin),
    ov = pr(t, pain, over + 0.35, lin);
  const four: [number, number, string, number][] = [[420, 330, C.coral, 0], [1310, 300, C.yellow, 1], [1330, 640, C.blue, 2], [1300, 860, C.violet, 3]];
  const wob = (i: number) => sn(t, 0.7, i * 0.27) * 30;
  const [hx, hy] = [860 + (610 - 260) * 0.56, 1020 - (974 - 222) * 0.56];
  return (
    <g>
      <Shot t={t} b={you}>
        <Place id="canvas" v={v} d={1} />
        <Layer v={{...v, r: 0}}>
          {four.map(([x, y, c, i]) => {
            const p = pr(t, 133.7 + i * 0.3, 134.8 + i * 0.3, lin);
            return <Swipe key={i} d={i ? `M${x + 300} ${y}Q${x + 60} ${y - 40} ${x - 130} ${y + 10}` : `M${x - 300} ${y}Q${x - 60} ${y - 40} ${x + 150} ${y + 10}`} c={c} w={80} p={p} seed={i} />;
          })}
          {t < cop &&
            four.map(([x, y, c, i]) => {
              const p = pr(t, 133.7 + i * 0.3, 134.8 + i * 0.3, lin),
                away = pr(t, cop - 0.5, cop, ei);
              return <Brush key={i} x={(i ? mix(x + 300, x - 130, p) : mix(x - 300, x + 150, p)) + wob(i) * (p > 0.99 ? 1 : 0) + (i ? 1 : -1) * away * 1200} y={y + 6} r={i ? 58 : -58} s={1.5} c={c} />;
            })}
          <Shot t={t} b={over + 0.35}>
            <Who t={t} id="small" x={860} y={1020} gh={740} mood={t < wall + 0.6 ? 'flat' : t > cop - 0.3 ? 'beam' : 'proud'} lx={t > cop - 0.3 ? 0.9 : 0} ly={t > cop - 0.3 ? -0.3 : 0} live={t < wall + 0.6 ? 0 : 1}>
              {t > cop - 0.35 && <Brush x={672} y={176 + sn(t, 0.5) * 10} r={-114} s={1.1} c={t > pain ? C.yellow : C.coral} />}
            </Who>
          </Shot>
          {brick > 0 && (
            <g transform={`translate(860 1036) scale(1 ${brick})`} stroke={C.ink} strokeWidth={4}>
              {[...Array(5)].map((_, ro) =>
                [...Array(5)].map((_, co) => <rect key={ro + '-' + co} x={-260 + co * 112 - (ro % 2) * 42} y={-(ro + 1) * 66} width={106} height={60} rx={5} fill={mixc('#e58a66', '#c9684a', rnd(ro * 7 + co))} />),
              )}
            </g>
          )}
          {cp > 0 && <Swipe d={`M${hx + 40} ${hy - 330}Q${hx + 260} ${hy - 380} ${hx + 420} ${hy - 320}`} c={C.coral} w={74} p={cp} seed={9} />}
          {ov > 0 && <Swipe d="M1640 850Q1360 800 1130 880" c={C.yellow} w={112} p={ov} seed={4} />}
          {ov > 0.02 && ov < 1 && <Brush x={mix(1640, 1130, ov)} y={856} r={40} s={1.6} c={C.yellow} />}
          {grow > 0 && (
            <g>
              {grow > 0.4 && (
                <Who t={t} id="explain" x={860} y={1030} gh={760} mood="beam" lx={0.2}>
                  <Brush x={748} y={196} r={-122} s={1.25} c={C.yellow} />
                </Who>
              )}
              <Cover x={870} y={690} w={360} h={760} p={cl(grow * 1.9 - 0.9)} c={FOUR} />
            </g>
          )}
        </Layer>
        <Word t={t} a={cop} b={you} x={290} y={570} w={420} c={C.coral}>
          COPIED
        </Word>
        <Word t={t} a={over - 0.2} b={you} x={350} y={730} w={560} c={C.yellow} r={2}>
          PAINTED OVER
        </Word>
      </Shot>
      <Shot t={t} a={you}>
        <Place id="studio" v={w} d={1} />
        <Layer v={{...w, r: 0}}>
          {FOUR.map((c, i) => (
            <Swipe key={c} d={`M${380 + i * 30} ${300 + i * 130}Q960 ${200 + i * 130} ${1500 - i * 30} ${310 + i * 130}`} c={c} w={74} p={pr(t, you + i * 0.12, you + 0.6 + i * 0.12, lin)} seed={i} />
          ))}
          <Who t={t} id="explain" x={760} y={1150} gh={980} mood="smile" lx={0} />
        </Layer>
        <g transform={`translate(${mix(1100, 1290, pr(t, hold - 0.3, hold + 0.3, back))} ${mix(420, 560, pr(t, hold - 0.3, hold + 0.3, back)) + sn(t, 2.2) * 12}) scale(${mix(0.5, 3.4, pr(t, hold - 0.3, hold + 0.3, back))}) rotate(${sn(t, 2.9) * 3})`}>
          <Brush x={-66} y={-98} r={146} c={C.gold} />
        </g>
        <Pop t={t} a={hold} x={960} y={120} s={130} c={GOLD}>
          YOU TOO
        </Pop>
      </Shot>
    </g>
  );
};

/* 15  The painted man watches, and copies. Soon he queues beautifully, and he is unbearable ... */
const S15: React.FC<T> = ({t}) => {
  const wat = wd(15, 'watches'),
    cop = wd(15, 'copies'),
    soon = wd(15, 'soon') - 0.1,
    bea = wd(15, 'beautifully'),
    unb = wd(15, 'unbearable') - 0.15,
    str = wd(15, 'strict'),
    man = wd(15, 'who') - 0.05,
    rule = wd(15, 'rule');
  const v = fly(t, [[142.8, 30, 640, 1.65], [cop, 40, 650, 1.75], [soon, 40, 660, 1.6], [bea, 575, 640, 1.05], [unb, 590, 640, 1.07]]),
    w = fly(t, [[unb, 900, 640, 1.45], [str, 960, 640, 1.6], [str + 0.4, 300, 700, 1.5], [man, 240, 700, 1.55]]),
    h = fly(t, [[man, 800, 600, 1.3], [LE(15) + 0.8, 860, 560, 1.55]]);
  const lean = (q: number) => (q < cop - 0.1 ? 0 : sn(q - cop + 0.1, 1.1) * 5 * cl((soon + 0.3 - q) * 2)),
    c1 = rule - 0.55,
    fix = pr(t, c1 + 0.15, c1 + 0.6, back),
    dogx = mix(-76, -262, pr(t, str + 0.55, str + 0.95));
  return (
    <g>
      <Shot t={t} b={unb}>
        <Terrace t={t} v={v} n={4}>
          <Chalk t={t} y={1010} p={pr(t, bea - 0.6, bea + 0.2, lin)} x0={-200} x1={1700} dots={[...Array(10)].map((_, i) => qx(i - 1))} f={0.32} w={10} />
          <Queue t={t} print lean={lean(t)} mood={(i) => (i ? 'calm' : t > cop + 0.5 && t < soon ? 'puzzled' : 'flat')} lx={(i) => (i ? 0.7 : t > cop + 0.3 && t < soon ? -1 : 0.7)} />
          <Who t={t} id={t < soon ? 'note' : 'portrait'} x={-86} y={1026} gh={575} flip={t >= soon} a={t < soon ? lean(t - 0.35) : 0} mood={t < cop ? 'puzzled' : 'proud'} lx={t < cop ? sn(t, 0.9) : 0.7} ly={t < cop ? 0.2 : 0} />
          {t > bea - 0.05 && <Sparks t={t} n={9} x={-230} y={450} w={330} h={420} c="#fff6d0" r={26} />}
        </Terrace>
        <Pop t={t} a={bea} b={unb} x={960} y={150} s={118} c={GOLD}>
          PERFECT
        </Pop>
      </Shot>
      <Shot t={t} a={unb} b={man}>
        <Terrace t={t} v={w} n={4}>
          <Chalk t={t} y={1010} p={1} x0={-420} x1={1700} dots={[...Array(11)].map((_, i) => qx(i - 2))} f={0.32} w={9} o={0.6} />
          <Queue t={t} print mood={(i) => (t > unb + 0.4 && i > 2 && i < 8 ? 'frown' : i ? 'flat' : t > str + 0.4 ? 'smile' : 'flat')} face={(i) => (i > 3 ? pr(t, unb + 0.3, unb + 0.6) : 1)} lx={(i) => (t < str + 0.4 ? cl((948 - qx(i)) / 200, -1, 1) : i ? -0.6 : -0.9)} />
          <Shot t={t} b={str + 0.4}>
            <Who t={t} id="strict" x={mix(880, 948, pr(t, unb - 0.1, unb + 0.6))} y={1076} gh={600} mood="strict" lx={-0.6} ly={0.2} lift={10} />
            <g transform={`translate(${mix(880, 948, pr(t, unb - 0.1, unb + 0.6))} 415)`} stroke={C.cobalt} strokeWidth={8} strokeLinecap="round">
              <path d="M-86 0H86M-86 -20V20M86 -20V20" />
            </g>
          </Shot>
          <Dog t={t} x={dogx} y={1012 - Math.sin(cl((t - str - 0.55) / 0.4) * Math.PI) * 46} s={1.1} mood={t > str + 0.4 ? 'shock' : 'calm'} up={t > str + 0.4 ? 8 : 0} />
          <Shot t={t} a={str + 0.4}>
            <Who t={t} id="strict" x={290} y={1080} gh={610} mood="strict" lx={-1} ly={0.8} lift={12} />
          </Shot>
        </Terrace>
        <Pop t={t} a={str} b={man} x={1440} y={140} s={108} c="#ffb3a6">
          SO STRICT
        </Pop>
      </Shot>
      <Shot t={t} a={man}>
        <Hall t={t} v={h}>
          <Frame t={t} x={FX} y={FY} w={FW} h={FH} cur={0} />
          <g transform="translate(560 1000)" stroke={C.ink} strokeWidth={5} strokeLinejoin="round">
            <ellipse rx={110} ry={16} fill="#27356e" opacity={0.22} stroke="none" />
            <path d="M-74 0L-62 -250H62L74 0Z" fill="#ffffff" />
            <path d="M20 -250L62 -250L74 0H30Z" fill="#c9d2ea" stroke="none" />
            <path d="M-84 -250H84V-278H-84Z" fill="#ffffff" />
            <g transform={`translate(0 -278) rotate(${mix(19, 0, fix)} 40 0)`}>
              <path d="M-6 -170Q-60 -240 -30 -300M4 -170Q10 -260 40 -310M8 -170Q60 -210 86 -250" stroke="#5cab4e" strokeWidth={9} fill="none" />
              <circle cx={-32} cy={-306} r={30} fill={C.coral} />
              <circle cx={42} cy={-318} r={34} fill="#ffd65a" />
              <circle cx={90} cy={-256} r={28} fill="#c9a4f2" />
              <path d="M-34 0Q-92 -70 -40 -140Q-30 -156 -38 -174H38Q30 -156 40 -140Q92 -70 34 0Z" fill={C.blue} />
              <path d="M-66 -78Q0 -50 66 -78" stroke="#fffaf0" strokeWidth={12} fill="none" />
            </g>
          </g>
          <Who t={t} id="strict" x={900} y={1040} gh={610} mood={t > c1 && t < c1 + 0.4 ? 'bliss' : fix > 0.9 ? 'proud' : 'strict'} lx={-1} lift={t > c1 + 0.6 ? 14 : 6} a={t > c1 ? -5 * Math.exp(-(t - c1) * 4) : 0} />
          <Puffs t={t} a={c1} x={820} y={530} d={-1} />
        </Hall>
      </Shot>
    </g>
  );
};

/* 16  Two old friends have finished lunch ... Who is being rude? To be safe, he coughs at both. */
/** the long table; people stand behind it, plates lie on it */
const Table: React.FC<{t: number; v: View; behind: any; children?: any; id?: string}> = ({t, v, behind, children, id = 'lunch'}) => (
  <g>
    <Place id={id} v={v} d={1} />
    <Layer v={{...v, z: Math.max(1.02, v.z), r: 0}}>{behind}</Layer>
    <Place id={id} v={v} d={1} op={0}>
      <clipPath id="tbl">
        <path d="M150 750H1770L1850 832L1900 1140H10L76 832Z" />
      </clipPath>
      <g clipPath="url(#tbl)">
        <Pic id={id} x={-96} y={-54} w={2112} />
      </g>
    </Place>
    <Layer v={{...v, z: Math.max(1.02, v.z), r: 0}}>{children}</Layer>
    <Motes t={t} n={14} c="#ffe9a8" o={0.6} r={3} />
  </g>
);
const LADY = 640,
  GENT = 1290,
  SITY = 1210,
  SITH = 900;
const Glass: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={C.ink} strokeWidth={4} strokeLinejoin="round">
    <ellipse rx={36} ry={9} fill="#27356e" opacity={0.18} stroke="none" />
    <path d="M-27 -92L-22 0Q0 7 22 0L27 -92Q0 -84 -27 -92Z" fill="#eaf6ff" opacity={0.92} />
    <path d="M-25 -52L-22 0Q0 7 22 0L25 -52Q0 -44 -25 -52Z" fill="#ffc96b" stroke="none" />
    <ellipse cy={-92} rx={27} ry={7} fill="#ffffff" />
  </g>
);
const S16: React.FC<T> = ({t}) => {
  const em = wd(16, 'empty'),
    hers = wd(16, 'hers') - 0.1,
    bite = wd(16, 'bite'),
    who = wd(16, 'who') - 0.1,
    rude = wd(16, 'rude'),
    c1 = wd(16, 'coughs'),
    c2 = wd(16, 'both');
  const v = fly(t, [[153.5, 960, 560, 1.03], [wd(16, 'his') - 0.2, 960, 560, 1.06], [em, 1350, 640, 1.5], [hers, 1350, 640, 1.54], [bite - 0.5, 580, 640, 1.5], [who, 580, 640, 1.54], [who + 0.6, 960, 540, 1.04], [c1, 960, 520, 1.14], [LE(16) + 1.2, 960, 520, 1.2]]),
    up = pr(t, who + 0.1, who + 0.7, back),
    left = t < c2 - 0.2;
  const laugh = t < em - 0.8;
  const quiet = t > c1 + 0.1;
  return (
    <g>
      <Table
        t={t}
        v={v}
        behind={
          <g>
            {t > who && <Who t={t} id="strict" x={965} y={mix(2100, 1190, up)} gh={940} flip={!left} mood={quiet ? 'bliss' : 'strict'} lx={left ? -1 : 1} ly={0.4} lift={10} sh={0} a={(t > c1 ? -4 * Math.exp(-(t - c1) * 5) : 0) + (t > c2 ? 4 * Math.exp(-(t - c2) * 5) : 0)} />}
            {t > who && <Puffs t={t} a={c1} x={880} y={430} d={-1} s={1.2} />}
            {t > who && <Puffs t={t} a={c2} x={1050} y={430} d={1} s={1.2} />}
            <Who t={t} id="bite" x={LADY} y={SITY - (laugh ? Math.abs(sn(t, 0.7)) * 7 : 0)} gh={SITH} mood={laugh ? 'laugh' : quiet ? 'puzzled' : 'smile'} lx={quiet ? 1 : 0.7} ly={t > hers && t < who ? 0.7 : 0} sh={0} />
            <Who t={t} id="empty" x={GENT} y={SITY - (laugh ? Math.abs(sn(t, 0.7, 0.3)) * 7 : 0)} gh={SITH} mood={laugh ? 'laugh' : quiet ? 'puzzled' : 'smile'} lx={quiet ? -1 : -0.7} ly={t > em - 0.8 && t < hers ? 0.7 : 0} sh={0} />
          </g>
        }
      >
        <Glass x={500} y={806} />
        <Glass x={1440} y={806} />
        <Plate x={680} y={830} r={132} bite={1} shine={t > bite - 0.1 && t < who ? 0.6 : 0} />
        <Plate x={1250} y={830} r={132} shine={t > em - 0.1 && t < hers ? 1 : 0} />
      </Table>
      {t < em - 0.7 && <Clock x={960} y={210} r={120} h={12.75} one={1} t={t} />}
      <Word t={t} a={rude - 0.35} b={c1 - 0.15} x={400} y={190} w={560} c={C.cobalt}>
        61. LEAVE SOME
      </Word>
      <Word t={t} a={rude} b={c1 - 0.15} x={1540} y={190} w={500} c={C.cobalt} r={2}>
        62. FINISH
      </Word>
      <Pop t={t} a={rude + 0.1} b={c1 - 0.15} x={960} y={120} s={150} c="#ffb3a6">
        ?
      </Pop>
    </g>
  );
};

/* 17  Neither is rude. In Japan ... I am happily full. In China ... you gave me plenty. */
/** a plate that is turned towards us; at the end one stroke of paint on it becomes a smile */
const Talking: React.FC<{t: number; x: number; turn: number; smile: number; bite?: number; shine?: number}> = ({x, turn, smile, bite = 0, shine}) => {
  const f = mix(0.3, 0.82, turn),
    r = mix(132, 176, turn),
    y = mix(830, 806, turn);
  return (
    <g>
      <ellipse cx={x} cy={854 + 60 * turn} rx={r * 0.9} ry={18} fill="#27356e" opacity={0.18} />
      <Plate x={x} y={y} r={r} f={f} bite={bite} shine={shine} />
      <Swipe d={`M${x - r * 0.46} ${y + r * f * 0.24}Q${x} ${y + r * f * 0.88} ${x + r * 0.46} ${y + r * f * 0.24}`} c={C.cobalt} w={24} p={smile} />
    </g>
  );
};
const S17: React.FC<T> = ({t}) => {
  const jp = wd(17, 'japan'),
    em = wd(17, 'empty'),
    full = wd(17, 'full'),
    ch = wd(17, 'china'),
    little = wd(17, 'little'),
    gave = wd(17, 'gave'),
    pl = wd(17, 'plenty');
  const v = fly(t, [[164.6, 965, 560, 1.04], [jp - 0.6, 965, 560, 1.08], [jp + 0.3, 1350, 630, 1.45], [ch - 0.35, 1345, 630, 1.55], [ch + 0.5, 580, 630, 1.45], [pl - 0.1, 585, 630, 1.55], [pl + 0.65, 965, 570, 1.1], [LE(17) + 0.8, 965, 570, 1.12]], 0.6);
  const end = t > pl + 0.55;
  return (
    <g>
      <Table
        t={t}
        v={v}
        id="lunch_blur"
        behind={
          <g>
            <Who t={t} id="bite" x={LADY} y={SITY} gh={SITH} mood={end ? 'puzzled' : t > little ? 'smile' : 'calm'} lx={end ? 1 : t > ch && t < pl ? 0.1 : 0.7} ly={end ? 0.7 : 0} sh={0} />
            <Who t={t} id="empty" x={GENT} y={SITY} gh={SITH} mood={end ? 'puzzled' : t > em ? 'smile' : 'calm'} lx={end ? -1 : t > jp && t < ch ? -0.1 : -0.7} ly={end ? 0.7 : 0} sh={0} />
          </g>
        }
      >
        <Talking t={t} x={690} turn={pr(t, little - 0.7, little)} smile={pr(t, gave - 0.15, pl + 0.3)} bite={1} />
        <Talking t={t} x={1240} turn={pr(t, em - 0.6, em + 0.1)} smile={pr(t, full - 0.55, full - 0.1)} />
      </Table>
      <Pop t={t} a={jp} b={em - 0.15} x={1480} y={130} s={92} c="#ffffff">
        IN JAPAN
      </Pop>
      <Pop t={t} a={em + 1.2} b={ch - 0.35} x={1470} y={130} s={92} c={GOLD}>
        HAPPILY FULL
      </Pop>
      <Pop t={t} a={ch} b={wd(17, 'traditionally') - 0.15} x={440} y={130} s={92} c="#ffffff">
        IN CHINA
      </Pop>
      <Pop t={t} a={gave - 0.35} x={420} y={130} s={92} c={GOLD}>
        GAVE PLENTY
      </Pop>
    </g>
  );
};

/* 18  Two opposite habits, one thank you. So culture is learned, and it can change ... finish your plate. */
const S18: React.FC<T> = ({t}) => {
  const opp = wd(18, 'opposite'),
    th = wd(18, 'thank'),
    cul = wd(18, 'culture'),
    lea = wd(18, 'learned'),
    chg = wd(18, 'change'),
    inc = wd(18, 'in') - 0.15,
    camp = wd(18, 'campaigns'),
    fin = wd(18, 'finish');
  const v = fly(t, [[177.5, 960, 540, 1.06], [th, 960, 540, 1.14], [cul, 960, 540, 1.05], [inc, 960, 540, 1.12]]),
    w = fly(t, [[inc, 860, 600, 1.2], [camp, 930, 610, 1.1], [fin - 0.2, 850, 590, 1.2], [LE(18) + 0.7, 835, 588, 1.24]]);
  const meet = pr(t, opp, th - 0.05),
    gone = pr(t, cul - 0.25, cul + 0.1),
    bend = pr(t, chg - 0.35, chg + 0.25, back);
  const smile = (x: number, y: number, k: number, r: number) => (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
      <Swipe d="M-190 -40Q0 130 190 -40" c={C.cobalt} w={62} p={1} />
    </g>
  );
  const eaten = (i: number) => (t > camp - 0.1 + i * 0.22 ? 0 : 1);
  return (
    <g>
      <Shot t={t} b={inc}>
        <Place id="canvas_lit" v={v} d={1} />
        <Layer v={{...v, r: 0}}>
          <g opacity={1 - gone}>
            {smile(mix(370, 960, meet), mix(470, 380, meet), mix(1, 1.5, meet), mix(0, 360, meet))}
            {smile(mix(1550, 960, meet), mix(470, 380, meet), mix(1, 1.5, meet), mix(0, -360, meet))}
            <Shot t={t} b={th}>
              <g opacity={1 - meet}>
                <Plate x={370} y={760} r={150} f={0.42} bite={1} />
                <Plate x={1550} y={760} r={150} f={0.42} />
              </g>
            </Shot>
          </g>
          {t > cul - 0.35 &&
            FOUR.map((c, i) => {
              const y = 390 + i * 142,
                a = Math.sin(t * 0.9 + i) * 34;
              return <Swipe key={c} d={`M-40 ${y}C420 ${y - 170 * (1 - 2 * bend) + a} 720 ${y + 200 * (1 - 2 * bend) - a} 1000 ${y + bend * (i % 2 ? -90 : 90)}S1560 ${y - 190 * (1 - 2 * bend) + a} 1960 ${y + 20}`} c={c} w={92} p={pr(t, cul - 0.3 + i * 0.1, lea + 0.2 + i * 0.1, lin)} seed={i} />;
            })}
          <Who t={t} id="ask" x={960} y={1050} gh={480} flip={false} mood={t > lea ? 'smile' : t > th ? 'shock' : 'puzzled'} lx={-0.8} ly={-0.9} />
        </Layer>
        <Pop t={t} a={th} b={cul - 0.15} x={960} y={170} s={150} c="#ffffff" edge={C.deep}>
          THANK YOU
        </Pop>
        <Pop t={t} a={lea} b={chg - 0.1} x={960} y={150} s={118} c={GOLD}>
          CULTURE IS LEARNED
        </Pop>
        <Pop t={t} a={chg} b={inc} x={960} y={150} s={118} c={GOLD}>
          IT CAN CHANGE
        </Pop>
      </Shot>
      <Shot t={t} a={inc}>
        <Table
          t={t}
          v={w}
          behind={
            <g>
              <Who t={t} id="bite" x={LADY} y={SITY} gh={SITH} mood={t > fin + 0.35 ? 'laugh' : t > fin - 0.3 ? 'chew' : 'smile'} lx={t > camp && t < fin - 0.4 ? 1 : 0.2} ly={0.5} sh={0} />
              <Who t={t} id="empty" x={GENT} y={SITY} gh={SITH} mood={t > fin + 0.3 ? 'beam' : 'smile'} lx={-0.8} ly={0.3} sh={0} />
            </g>
          }
        >
          <Plate x={280} y={806} r={104} bite={eaten(0)} shine={1 - eaten(0)} />
          <Plate x={960} y={806} r={104} bite={eaten(1)} shine={1 - eaten(1)} />
          <Plate x={1510} y={806} r={104} bite={eaten(2)} shine={1 - eaten(2)} />
          <Plate x={1240} y={836} r={122} />
          <Plate x={660} y={836} r={132} bite={t < fin + 0.05 ? 1 : 0} shine={t < fin + 0.05 ? 0 : 1} />
          {t > fin - 0.3 && t < fin + 0.3 && <Sparks t={t * 3} n={5} x={580} y={730} w={170} h={90} c="#ffe48a" r={24} />}
        </Table>
        <Word t={t} a={camp} x={960} y={130} w={860} c="#7d4a86" s={74} h={128} r={-1}>
          FINISH YOUR PLATE
        </Word>
      </Shot>
    </g>
  );
};

/* 19  He had judged them both by his own little list. That is ethnocentrism. But no culture is the ruler ... */
const RULERS: {c: string; kind: 'line' | 'brow' | 'dot' | 'wave' | 'star'; n: number}[] = [
  {c: '#ffd0c6', kind: 'dot', n: 10},
  {c: '#ffe28a', kind: 'line', n: 7},
  {c: '#c6e6fb', kind: 'wave', n: 13},
  {c: '#e2cffa', kind: 'star', n: 8},
  {c: '#cdeed2', kind: 'line', n: 19},
];
const S19: React.FC<T> = ({t}) => {
  const jud = wd(19, 'judged'),
    li = wd(19, 'list'),
    eth = wd(19, 'ethnocentrism'),
    but = wd(19, 'but') - 0.15,
    rul = wd(19, 'ruler'),
    oth = wd(19, 'others');
  const v = fly(t, [[186.5, 960, 570, 1.15], [li, 960, 590, 1.22], [eth - 0.2, 960, 540, 1.05], [but, 960, 560, 1.12]]),
    w = fly(t, [[but, 960, 540, 1.3], [rul, 960, 540, 1.03], [oth - 0.1, 960, 550, 1.05], [LE(19) + 0.8, 940, 578, 1.1]]);
  const stiff = pr(t, li, li + 0.4),
    tilt = t < eth - 0.3 ? 0 : kf(t, [[eth - 0.3, 0], [eth + 0.15, -52], [eth + 0.7, -52], [eth + 1.1, 52], [but + 0.4, 52]]),
    give = pr(t, oth - 0.25, oth + 0.35);
  const ph = 300 * pr(t, jud - 0.4, jud + 0.3);
  return (
    <g>
      <Shot t={t} b={but}>
        <Table
          t={t}
          v={v}
          behind={
            <g>
              <Who t={t} id="strict" x={965} y={1190} gh={940} mood={t > eth + 0.3 ? 'worry' : 'strict'} lx={tilt < -10 ? -1 : tilt > 10 ? 1 : 0} ly={0.8} lift={8} sh={0} />
              <Who t={t} id="bite" x={LADY - 60} y={SITY} gh={SITH} mood="calm" lx={1} ly={0.3} sh={0} />
              <Who t={t} id="empty" x={GENT + 60} y={SITY} gh={SITH} mood="calm" lx={-1} ly={0.3} sh={0} />
            </g>
          }
        >
          <Plate x={620} y={836} r={132} bite={1} />
          <Plate x={1310} y={836} r={132} />
          {stiff < 1 && <Paper x={960} y={764} w={210} h={ph} rules={9} t={stiff > 0 ? 0 : t} from={61} />}
          {stiff > 0 && (
            <g transform={`rotate(${tilt + sn(t, 0.3) * 3 * (1 - stiff)} 960 946) `} opacity={stiff}>
              <Ruler x={960} y={946} l={370} w={mix(200, 92, stiff)} n={10} />
            </g>
          )}
          <Poof t={t} a={li + 0.05} x={960} y={850} r={150} c="#f3c873" />
          <Cross t={t} a={eth + 0.25} x={620} y={945} s={52} />
          <Cross t={t} a={eth + 1.15} x={1310} y={945} s={52} />
        </Table>
        <Pop t={t} a={eth} b={but} x={960} y={120} s={118} c="#ffb3a6">
          ETHNOCENTRISM
        </Pop>
      </Shot>
      <Shot t={t} a={but}>
        <Place id="canvas" v={w} d={1} />
        <Layer v={{...w, r: 0}}>
          {[...Array(11)].map((_, i) => {
            const k = RULERS[(i * 3 + 1) % 5],
              p = pr(t, but + 0.15 + i * 0.07, but + 0.55 + i * 0.07, back);
            return p <= 0 ? null : <Ruler key={i} x={130 + i * 166} y={790 + (i % 2) * 26} l={390 * p} w={74} r={sn(t, 3.7, i * 0.21) * 1.6} c={k.c} n={k.n} kind={k.kind} />;
          })}
          <Who t={t} id="uncle" x={330} y={1046} gh={560} mood="proud" lx={0.6}>
            <Smudge x={150} y={262} s={0.55} />
            <Ruler x={412} y={900} l={820} w={130} r={6} c="#ffe9c4" kind="brow" n={9} />
          </Who>
          <Who t={t} id="ask" x={1010} y={1050} gh={590} flip mood={t > rul + 0.3 ? 'beam' : 'puzzled'} lx={0.7} ly={give > 0.5 ? 0.2 : -0.5} />
          <Who t={t} id="explain" x={1560} y={1050} gh={590} flip mood="smile" lx={-0.8} ly={0.4} />
          <Ruler x={mix(1158, 1350, give)} y={mix(850, 1010, give) - Math.sin(give * Math.PI) * 90} l={330} w={56} n={10} r={mix(24, 8, give) + (give >= 1 ? sn(t, 0.8) * 9 : 0)} />
          <g transform="translate(1350 1042)" stroke={C.ink} strokeWidth={5} strokeLinejoin="round">
            <ellipse cy={-2} rx={86} ry={14} fill="#27356e" opacity={0.24} stroke="none" />
            <path d="M-64 -104L-54 0Q0 16 54 0L64 -104Q0 -88 -64 -104Z" fill="#dfe6f5" />
            <path d="M-60 -60L-54 0Q0 16 54 0L60 -60Q0 -44 -60 -60Z" fill={C.coral} stroke="none" />
            <path d="M-64 -104Q0 -88 64 -104" fill="none" stroke={C.cobalt} strokeWidth={12} />
          </g>
        </Layer>
        <Pop t={t} a={rul} x={960} y={140} s={112} c={GOLD}>
          NO MASTER RULER
        </Pop>
      </Shot>
    </g>
  );
};

/* 20  Two minutes to one. He walks straight to the front of the queue. This time he stops, and asks ... */
const S20: React.FC<T> = ({t}) => {
  const he = wd(20, 'he') - 0.15,
    front = wd(20, 'front'),
    stops = wd(20, 'stops'),
    asks = wd(20, 'asks'),
    late = wd(20, 'late'),
    may = wd(20, 'may');
  const wx = (q: number) => kf(q, [[he - 0.4, -160], [front - 0.1, 900], [stops, 1690]], (z) => z),
    x = wx(t),
    u = fly(t, [[195.1, 1480, 450, 1.32], [he, 1560, 470, 1.42]]),
    v = fly(t, [[he, 300, 830, 2], [he + 0.8, 620, 720, 1.5], [stops, 1430, 690, 1.35], [asks, 1440, 670, 1.5], [late, 1430, 660, 1.55], [may - 0.3, 1430, 660, 1.6], [may + 0.5, 962, 640, 1.02], [LE(20) + 1, 962, 640, 1.02]]),
    turned = pr(t, stops + 0.25, stops + 0.6),
    hush = t > may + 0.4;
  return (
    <g>
      <Shot t={t} b={he}>
        <Terrace t={t} v={u} n={1}>
          <Queue t={t} print from={5} />
          <Glow x={CAKE} y={600} r={260} c="#ffe48a" o={0.4 + 0.2 * sn(t, 0.8)} />
        </Terrace>
        <Clock x={560} y={272} r={190 * (1 + 0.02 * Math.max(0, sn(t, 1)))} h={12 + 58 / 60} one={1} t={t} />
      </Shot>
      <Shot t={t} a={he}>
        <Terrace t={t} v={v} n={1}>
          <Queue t={t} print dx={(i) => -11 * i} face={(i) => (i > 3 ? pr(t, asks - 0.2 + (8 - i) * 0.07, asks + 0.1 + (8 - i) * 0.07) : 1)} mood={() => (t > asks ? 'puzzled' : 'calm')} lx={(i) => (t > asks ? 1 : cl((x - qx(i) + 11 * i) / 160, -1, 1))} lift={hush ? 5 * Math.max(0, sn(t, 0.5)) : 0} />
          <g transform={`translate(${x} 0) scale(${Math.max(0.06, Math.abs(1 - 2 * turned))} 1) translate(${-x} 0)`}>
            {turned < 0.5 ? (
              <Walk t={t} x={x} y={1062} gh={585} p={steps(x, -160)} go={1 - pr(t, stops - 0.05, stops + 0.15)} mood="smile" lx={0.8} />
            ) : (
              <Who t={t} id="ask" x={x + 16} y={1062} gh={585} mood={hush ? 'worry' : t > late - 0.2 ? 'worry' : 'smile'} lx={-0.9} ly={hush ? 0 : -0.2} talk={(t > wd(20, 'i') && t < LE(20)) || false} a={t > may - 0.1 ? -2 * pr(t, may - 0.1, may + 0.3) : 0} />
            )}
          </g>
          {t > stops + 0.6 &&
            [0, 1, 2].map((i) => {
              const q = ((t * 0.7 + i / 3) % 1 + 1) % 1,
                [a, b] = spot('ask', x + 16, 1062, 585, 130, 700);
              return <path key={i} d={`M${a + i * 11} ${b + q * q * 180}q-7 14 0 20q7 -6 0 -20Z`} fill={C.cobalt} stroke={C.deep} strokeWidth={2} opacity={1 - q ** 4} />;
            })}
          {t > stops + 0.8 && <Smudge x={x - 110} y={1058} s={0.4 + 0.3 * pr(t, stops + 0.8, LE(20))} />}
        </Terrace>
        <Pop t={t} a={may} b={LE(20) + 0.15} x={820} y={150} s={118} c="#ffffff">
          MAY I?
        </Pop>
      </Shot>
    </g>
  );
};

/* 21  Uncle's eyebrow goes up, and stays up. Then the whole queue steps back. People made this rule ... */
const S21: React.FC<T> = ({t}) => {
  const up = wd(21, 'up'),
    then = wd(21, 'then') - 0.15,
    st = wd(21, 'steps'),
    made = wd(21, 'made'),
    so = wd(21, 'so') - 0.12,
    room = wd(21, 'room');
  const v = fly(t, [[206, 660, 420, 1.35], [up, 660, 380, 1.5], [then, 660, 350, 1.62]], 0.6),
    p = pr(t, up - 0.6, up + 0.9);
  const a = fly(t, [[then, 900, 560, 0.94], [st + 0.6, 850, 560, 0.9], [made, 850, 560, 0.9], [so, 1080, 560, 1.12]]),
    back1 = pr(t, st - 0.05, st + 0.6, eio),
    dx = () => -186 * back1;
  const w = fly(t, [[so, 260, 640, 1.6], [room - 0.35, 420, 640, 1.45], [room + 0.35, 1120, 640, 1.06], [LE(21) + 0.8, 1200, 640, 1.12]]),
    pl = pr(t, room - 0.1, room + 0.35, back);
  const [px, py] = spot('ask', 1690, 1062, 585, 70, 735);
  return (
    <g>
      <Shot t={t} b={then}>
        <Place id="terrace_blur" v={v} d={0.5} />
        <Petals t={t} seed={3} />
        <Layer v={{...v, r: 0}}>
          <Who t={t} id="uncle" x={660} y={1760} gh={1560} mood={t > up + 0.9 ? 'calm' : 'strict'} lx={1} lift={p * 14} sh={0}>
            <Smudge x={150} y={262} s={0.55} />
          </Who>
          {p > 0.05 && <Brow t={t} x={mix(632, 720, p)} y={mix(298, -250, p)} s={mix(0.22, 1.7, p)} r={-6 * p} />}
        </Layer>
      </Shot>
      <Shot t={t} a={then} b={so}>
        <Above t={t} v={a}>
          <g>
            <Chalk t={t} y={AY} p={1} x0={-240} x1={mix(1700, 1700 - 186, back1)} dots={[...Array(9)].map((_, i) => qx(i) + dx())} w={16} />
            <Chalk t={t} y={AY} p={pr(t, made - 0.1, made + 0.5, lin)} x0={1520} x1={1700} dots={[qx(8)]} w={16} c={C.coral} />
          </g>
          <TopQueue t={t} dx={dx} n={1} chalk={t > made - 0.15} />
          <Top t={t} i={9} x={mix(1720, qx(8), pr(t, made + 0.1, made + 0.7))} y={mix(AY + 230, AY, pr(t, made + 0.1, made + 0.7))} r={mix(-120, 0, pr(t, made + 0.1, made + 0.7))} step={t * 4} />
          <g transform={`translate(${-76 + dx() + 20} ${AY})`} stroke={C.ink} strokeWidth={4}>
            <ellipse rx={44} ry={22} fill="#fff3dc" />
            <ellipse cx={-14} rx={18} ry={20} fill="#c98a4e" stroke="none" />
            <circle cx={44} r={19} fill="#fff3dc" />
            <ellipse cx={38} cy={-17} rx={12} ry={7} fill="#8f5a30" />
            <ellipse cx={38} cy={17} rx={12} ry={7} fill="#8f5a30" />
            <circle cx={62} r={5} fill={C.ink} />
          </g>
        </Above>
      </Shot>
      <Shot t={t} a={so}>
        <Terrace t={t} v={w} n={t > room - 0.1 ? 0 : 1}>
          <Queue t={t} print dx={() => -120} face={() => 1} mood={(i) => (i === 1 || i === 7 ? 'beam' : i === 0 ? 'proud' : 'smile')} lx={() => 0.9} />
          <Who t={t} id="ask" x={1690} y={1062} gh={585} mood="beam" lx={-0.8} />
          {pl > 0 && <Plate x={mix(CAKE, px + 8, pl)} y={mix(560, py - 14, pl) - Math.sin(cl(pl) * Math.PI) * 60} r={62} f={0.3} bite={2.1} cakeBite />}
          {t > room && <Sparks t={t} n={9} x={1420} y={560} w={300} h={260} c="#fff6d0" r={24} />}
        </Terrace>
        <Pop t={t} a={room} x={960} y={150} s={118} c={GOLD}>
          MAKE ROOM
        </Pop>
      </Shot>
    </g>
  );
};

/* 22  One o'clock. What a well brought up man, says Grandmother. It took a whole roomful of people ... */
const S22: React.FC<T> = ({t}) => {
  const clock = wd(22, 'one'),
    what = wd(22, 'what'),
    gran = wd(22, 'grandmother'),
    it = wd(22, 'it') - 0.1,
    roomful = wd(22, 'roomful'),
    why = wd(22, 'why') - 0.12,
    cake = wd(22, 'cake');
  const run = pr(t, 214.9, clock + 0.35, lin),
    j = pr(t, clock + 0.35, clock + 0.75, lin),
    inn = j >= 1,
    cur = t < clock + 0.75 ? 0.75 : t < what - 0.1 ? 1 - 1 * pr(t, clock + 0.75, clock + 0.95) : pr(t, what - 0.05, what + 0.6),
    x = mix(2040, 1560, run),
    swing = t > clock + 0.7 ? Math.sin((t - clock - 0.7) * 7) * 5 * Math.exp(-(t - clock - 0.7) * 1.3) : 0;
  const v = fly(t, [[214.8, 1240, 560, 1.15], [what, 1180, 540, 1.2], [gran, 1180, 530, 1.3], [it, 900, 560, 1.06], [roomful, 700, 600, 1.12], [why - 0.2, 760, 590, 1.1], [cake, FX + 30, 330, 2.5], [LE(22) + 0.8, FX + 40, 330, 2.7]]);
  const cord = pr(t, what - 0.1, what + 0.5);
  return (
    <Hall t={t} v={v}>
      <Frame t={t} x={FX} y={FY} w={FW} h={FH} cur={cur} who={inn ? 1 : 0} r={swing} plate mood={t > cake - 0.1 ? 'worry' : t > why ? 'flat' : t > what + 0.4 ? 'proud' : 'flat'} lx={t > cake ? -0.9 : t > why ? 0.8 : 0} ly={t > cake ? 0.5 : 0} />
      {!inn && (
        <Walk t={t} x={mix(x, FX + 30, j)} y={mix(1040, FY + FH / 2 - 16, j) - Math.sin(j * Math.PI) * 130} gh={575} p={steps(x, 2040) * 1.2} flip a={-10 * Math.sin(j * Math.PI)} mood="shock" lx={-0.8} sh={0.24 * (1 - j) ** 6}>
          <Plate x={560} y={690} r={84} bite={1.2} cakeBite />
        </Walk>
      )}
      {t > gran - 1.8 &&
        (
          [
            ['bite', 90],
            ['empty', 262],
            ['aunt', 420],
            ['uncle', 566],
          ] as ['bite' | 'empty' | 'aunt' | 'uncle', number][]
        ).map(([id, gx], i) => {
          const p = pr(t, it - 0.5 + i * 0.1, it + 0.3 + i * 0.1, eo);
          return p <= 0 ? null : (
            <Who key={id} t={t} id={id} x={mix(gx - 900, gx, p)} y={1000 + (i % 2) * 14 - (p < 1 ? Math.abs(Math.sin(t * 12 + i)) * 10 : 0)} gh={500} flip={id === 'empty'} mood={t > cake - 0.4 ? 'laugh' : i % 2 ? 'smile' : 'calm'} lx={0.9} ly={-0.2}>
              {id === 'uncle' && <Smudge x={150} y={262} s={0.55} />}
              {id === 'aunt' && <Smudge x={96} y={330} s={0.5} r={30} />}
              {id === 'bite' && <Smudge x={90} y={560} s={0.5} r={70} />}
              {id === 'empty' && <Smudge x={560} y={330} s={0.5} r={50} />}
            </Who>
          );
        })}
      <path d={`M${FX - FW / 2 - 78} 130Q${FX - FW / 2 - 90 + sn(t, 2) * 4} 320 ${1015 - 4} ${524 + cord * 26}`} stroke={C.ink} strokeWidth={10} fill="none" />
      <path d={`M${FX - FW / 2 - 78} 130Q${FX - FW / 2 - 90 + sn(t, 2) * 4} 320 ${1015 - 4} ${524 + cord * 26}`} stroke={C.gold} strokeWidth={5} fill="none" />
      <g transform={`translate(1011 ${544 + cord * 26})`} stroke={C.ink} strokeWidth={3}>
        <path d="M-9 0L-13 40Q0 46 13 40L9 0Z" fill={C.coral} />
        <circle r={12} fill={C.gold} />
      </g>
      <Who t={t} id="grandmother" x={896} y={1044 + cord * 10} gh={545} flip mood={t > what + 0.3 ? (t > why ? 'puzzled' : 'beam') : 'smile'} lx={0.9} ly={-0.5} talk={(t > what && t < gran - 0.4) || (t > why && t < LE(22))} />
      <Who t={t} id="explain" x={726} y={1056} gh={545} mood={t > why ? 'shock' : 'smile'} lx={t > why ? 1 : 0.4} ly={t > why ? -0.4 : 0} talk={t > it && t < wd(22, 'says', 2) - 0.1} />
      {t < what + 0.1 && <Clock x={840} y={360} r={150 * pr(t, clock - 0.25, clock + 0.1, back) * (1 - pr(t, what - 0.15, what + 0.1, ei))} h={13} one={1} t={t} />}
    </Hall>
  );
};

/* 23  So who taught you to stand in a queue? Nobody you can point to. But there is a little paint on you ... */
/** a brush held at x, y */
const Held: React.FC<{x: number; y: number; r: number; s: number; c: string}> = ({x, y, r, s, c}) => <Brush x={x - 190 * s * Math.sin((r * Math.PI) / 180)} y={y + 190 * s * Math.cos((r * Math.PI) / 180)} r={r} s={s} c={c} />;
const S23: React.FC<T> = ({t}) => {
  const c1 = wd(23, 'taught') - 0.05,
    c2 = wd(23, 'stand') - 0.05,
    c3 = wd(23, 'queue') - 0.05,
    nob = wd(23, 'nobody') - 0.12,
    but = wd(23, 'but') - 0.12,
    paint = wd(23, 'paint'),
    all = wd(23, 'everyone'),
    rec = LE(23) + 0.35,
    last = 240.35;
  const k = t < c1 ? 0 : t < c2 ? 1 : t < c3 ? 2 : 3,
    at = [224, c1, c2, c3][k],
    q = pr(t, at, at + 0.55, lin);
  const m = fly(t, [[224, 960, 560, 1.06], [nob, 960, 560, 1.24]]);
  const pal = [C.cobalt, C.coral, C.yellow, C.blue][k];
  const w = fly(t, [[nob, 640, 640, 1.25], [but - 0.45, 1060, 635, 1.04], [but + 0.5, 1060, 635, 1.04]]),
    z = fly(t, [[but, 960, 540, 1.04], [rec + 1, 960, 540, 1.12]]);
  const words: [string, string, number, number][] = [
    ['FAMILY', C.coral, 406, all - 0.75],
    ['SCHOOL', C.yellow, 524, all - 0.4],
    ['FRIENDS', C.blue, 642, all - 0.05],
    ['MEDIA', C.violet, 760, all + 0.3],
  ];
  const fin = fly(t, [[last, FX, 440, 1.75], [242, FX, 440, 1.62]]);
  return (
    <g>
      <Shot t={t} b={nob}>
        <Place id={['studio', 'home', 'school', 'playground'][k]} v={m} d={1} />
        <Layer v={{...m, r: 0}}>
          {k === 0 && <Who t={t} id="stroll" x={440} y={1040} gh={800} mood="smile" lx={0.9} ly={-0.1}><Brush x={600} y={690} r={-150} s={1.2} c={C.cobalt} /></Who>}
          {k === 1 && (
            <g>
              <Who t={t} id="uncle" x={360} y={1040} gh={780} mood="smile" lx={0.9} />
              <Who t={t} id="grandmother" x={1520} y={1040} gh={780} mood="smile" lx={-0.9}>
                <Brush x={18} y={-74} r={150} s={1.3} c={C.coral} />
              </Who>
            </g>
          )}
          {k === 2 && KIDS.slice(0, 3).map((l, i) => <Toon key={i} t={t} l={l} x={[250, 470, 1480][i]} y={1040} gh={760} face={1} turn={i < 2 ? 0.7 : -0.7} lx={i < 2 ? 0.9 : -0.9} mood="beam" seed={i} front armR={i === 1 ? -72 : -5} armL={i === 2 ? 72 : 5} hand={i === 1 ? <Brush x={0} y={196} r={4} s={1.1} c={C.yellow} /> : undefined} />)}
          {k === 3 && PLAY.slice(0, 3).map((l, i) => <Toon key={i} t={t} l={l} x={[430, 1420, 1650][i]} y={1040} gh={760} face={1} turn={i < 1 ? 0.7 : -0.7} lx={i < 1 ? 0.9 : -0.9} mood="laugh" seed={i} front armR={i === 0 ? -72 : -5} armL={i === 1 ? 72 : 5} hand={i === 0 ? <Brush x={0} y={196} r={4} s={1.1} c={C.blue} /> : undefined} />)}
          <Who t={t} id="explain" x={960} y={1044 - Math.abs(Math.sin(t * 7)) * 10} gh={800} mood={q > 0.6 ? 'beam' : 'smile'} lx={k === 1 ? 0.7 : -0.7}>
            <Brush x={748} y={196 + sn(t, 0.6) * 14} r={-122} s={1.25} c={pal} />
            {FOUR.map((_, i) => i <= k && <Swipe key={i} d={`M${206 + i * 6} ${620 + i * 88}q90 -26 ${190 + i * 24} 6`} c={[C.cobalt, C.coral, '#ffd98a', C.blue][i]} w={38} p={i < k ? 1 : q} o={0.92} seed={i} />)}
          </Who>
          <Swipe d={k % 2 ? 'M1900 300Q1300 160 1080 420' : 'M20 300Q560 160 800 420'} c={pal} w={70} p={q} o={1 - pr(t, at + 0.55, at + 0.8)} />
        </Layer>
      </Shot>
      <Shot t={t} a={nob} b={but}>
        <Terrace t={t} v={w} n={0}>
          <Queue t={t} print face={() => 1} mood={(i) => (['calm', 'puzzled', 'smile', 'calm', 'smile', 'puzzled', 'calm', 'smile', 'calm'] as Feel[])[i]} lx={(i) => (i % 2 ? -1 : 1) * (0.7 + 0.3 * sn(t, 1.3, i * 0.2))} />
          {[...Array(9)].map((_, i) => (
            <Held key={i} x={qx(i) + [-23, -12, 8, 8, 55, 70, 66, 58, 70][i]} y={[697, 740, 725, 740, 800, 791, 795, 834, 810][i]} r={164 + (i % 3) * 14 + sn(t, 1.7, i * 0.2) * 4} s={0.62} c={[C.coral, C.coral, C.blue, C.blue, C.yellow, C.yellow, C.violet, C.blue, C.violet][i]} />
          ))}
          <Baby t={t} x={1766} y={1040} gh={560} mood="beam" butter={1} lx={-0.8} ly={-0.4} />
        </Terrace>
        <Pop t={t} a={wd(23, 'nobody')} x={960} y={140} s={118} c="#ffffff">
          NOT ME!
        </Pop>
      </Shot>
      <Shot t={t} a={but} b={last}>
        <Place id="canvas_lit" v={z} d={1} />
        <Layer v={{...z, r: 0}}>
          <rect x={560} y={196} width={860} height={680} fill="#27356e" opacity={0.18} />
          <rect x={550} y={180} width={820} height={680} fill="#fffaf0" />
          <g opacity={0.9}>
            <path d="M960 330a92 104 0 1 1 -1 0ZM690 860Q700 620 880 590Q960 640 1040 590Q1220 620 1230 860Z" fill={mixc('#e6dcc4', '#d5c7a4', 0.4)} />
          </g>
          {words.map(([w2, c, y, a], i) => (
            <Word key={w2} t={t} a={a} x={960 + (i % 2 ? 40 : -40)} y={y - 20} w={620} c={c} s={78} h={122} r={i % 2 ? 2 : -2}>
              {w2}
            </Word>
          ))}
          <Txt x={960} y={312} s={112} c={C.cobalt} o={pr(t, wd(23, 'you', 3) - 0.1, wd(23, 'you', 3) + 0.2)}>
            YOU
          </Txt>
          {t > paint - 0.2 && <Smudge x={1262} y={288} s={1.15 * pr(t, paint - 0.15, paint + 0.15, back)} />}
          <g fill="none" strokeLinejoin="round">
            <rect x={530} y={160} width={860} height={720} stroke={C.ink} strokeWidth={62} />
            <rect x={530} y={160} width={860} height={720} stroke={C.gold} strokeWidth={52} />
            <rect x={518} y={148} width={884} height={744} stroke="#ffdf86" strokeWidth={10} />
            <rect x={549} y={179} width={822} height={682} stroke="#a86f13" strokeWidth={8} />
          </g>
          {[
            [250, C.coral, -28],
            [1660, C.yellow, 24],
            [330, C.blue, -64],
            [1610, C.violet, 58],
          ].map(([bx, c, ro], i) => (
            <Brush key={i} x={mix(Number(bx), 960 + (i % 2 ? 240 : -240), pr(t, words[i][3] - 0.3, words[i][3] + 0.1) * (1 - pr(t, words[i][3] + 0.3, words[i][3] + 0.7)))} y={mix(i < 2 ? 560 : 900, words[i][2], pr(t, words[i][3] - 0.3, words[i][3] + 0.1) * (1 - pr(t, words[i][3] + 0.3, words[i][3] + 0.7)))} r={Number(ro) + sn(t, 1.9, i * 0.3) * 4} s={1.4} c={String(c)} />
          ))}
        </Layer>
        <Recap t={t} a={rec} rows={['NORM: an unwritten rule', 'SANCTION: keeps us to it, punishment or reward', 'SOCIALISATION: how we learn the norms', 'FAMILY, SCHOOL, PEERS, MEDIA: who teach us', 'NO CULTURE is the ruler for the others']} />
      </Shot>
      <Shot t={t} a={last}>
        <Hall t={t} v={fin}>
          <Frame t={t} x={FX} y={FY} w={FW} h={FH} cur={1} plate mood="proud" lx={0} back={pr(t, last + 0.35, last + 0.85)} />
        </Hall>
      </Shot>
    </g>
  );
};

const BUILT = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23];
const WIPE: [string, number, number][] = [
  [C.cobalt, 960, 540],
  [C.cobalt, 1560, 420],
  [C.coral, 1300, 440],
  [C.yellow, 400, 600],
  [C.cobalt, 960, 540],
  [C.coral, 800, 900],
  [C.cobalt, 960, 300],
  [C.yellow, 900, 500],
  [C.violet, 820, 420],
  [C.coral, 1100, 420],
  [C.coral, 1230, 500],
  [C.yellow, 760, 760],
  [C.blue, 1000, 660],
  [C.violet, 1640, 760],
  [C.coral, 600, 700],
  [C.cobalt, 1240, 560],
  [C.cobalt, 960, 500],
  [C.cobalt, 960, 420],
  [C.cobalt, 960, 560],
  [C.cobalt, 960, 700],
  [C.coral, 1200, 760],
  [C.cobalt, 500, 300],
  [C.coral, 1500, 600],
  [C.gold, 1200, 400],
];
/** line 4 goes on in the shot from above that line 3 ends with */
export const SCENES: Scene[] = BUILT.map((S, i) => (i === 4 ? {C: S, k: 'cut'} : {C: S, from: WIPE[i]}));
