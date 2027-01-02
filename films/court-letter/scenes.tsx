// "Who Do You Complain To About the Government?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, INDIA, mapXY, Pic, L, LE, Layer, Motes, Place, Point, Poof, Pop, Rays, Recap, Roll, Shimmer, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, held, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Glow, Bird, Book, CalPage, Calendar, Cup, Door, Files, Folk, GATE, GateLeaves, Gear, Halftone, Her, INK, NAVY, Paint, Paper, Pillar, Quill, ReadChair, Scales, Scroll, WriteDesk, at, fmt, monthOf, popIn} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* sunlight through a window: soft shafts that breathe */
const Shafts: React.FC<{t: number; x: number; y: number; a?: number; n?: number; len?: number; o?: number; w?: number}> = ({t, x, y, a = 38, n = 5, len = 1400, o = 0.35, w = 70}) => (
  <g style={{mixBlendMode: 'screen'}} transform={`translate(${x} ${y}) rotate(${a})`}>
    {[...Array(n)].map((_, i) => (
      <path key={i} d={`M${i * w * 1.7 - 40} 0L${i * w * 1.7 + w - 40} 0L${i * w * 1.7 + w * 2.2} ${len}L${i * w * 1.7 - w * 0.4} ${len}Z`} fill="#fff1c0" opacity={o * (0.55 + 0.45 * sn(t, 3.7 + i, i * 0.3))} />
    ))}
  </g>
);
/* a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffd98a'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />}
    </g>
  );

/* ---------- the study: where it began ---------- */
const HX = 430,
  HY = 1062,
  HG = 820; // the lawyer reading by the window: feet, height
const PHOTO = (gh = HG): [number, number, number, number] => {
  const [x0, y0] = at('read', HX, HY, gh, 452, 470),
    [x1, y1] = at('read', HX, HY, gh, 560, 548);
  return [x0, y0, x1 - x0, y1 - y0];
};
const Study: React.FC<{t: number; v: View; children?: any; sun?: number}> = ({t, v, children, sun = 0}) => (
  <g>
    <Place id="study" v={v} d={0.6}>
      {/* the map over the fireplace was never checked: a painting of the tree hangs over it */}
      <g transform="translate(1702 430)" stroke={INK} strokeWidth={6}>
        <rect x={-96} y={-120} width={192} height={236} fill="#8a5a32" />
        <rect x={-80} y={-104} width={160} height={204} fill="#bfe3f0" />
        <path d="M-80 60Q-20 20 40 50T80 40V100H-80Z" fill="#8cc06a" strokeWidth={3} />
        <circle cx={10} cy={-20} r={44} fill="#6fae58" strokeWidth={3} />
        <rect x={4} y={10} width={12} height={60} fill="#7a4a28" strokeWidth={3} />
        <circle cx={-50} cy={-70} r={16} fill="#ffe27a" strokeWidth={3} />
      </g>
      <Shafts t={t} x={160} y={120} a={-28} n={4} len={1200} o={0.32} w={90} />
      <Shafts t={t} x={800} y={200} a={-22} n={3} len={1000} o={0.24} w={60} />
      {/* the patch of sun that crosses the big table */}
      <path d={`M${900 + sun * 500} 950L${1240 + sun * 500} 950L${1300 + sun * 500} 1080L${930 + sun * 500} 1080Z`} fill="#fff4c8" opacity={0.35} style={{mixBlendMode: 'screen'}} />
      {/* leaves outside the window sway */}
      <g opacity={0.55}>
        {[...Array(9)].map((_, i) => (
          <ellipse key={i} cx={90 + rnd(i) * 260 + sn(t, 3 + rnd(i), i * 0.2) * 10} cy={240 + rnd(i * 3) * 420} rx={26} ry={14} fill="#bfe68a" transform={`rotate(${sn(t, 2.4, i * 0.3) * 20} ${90 + rnd(i) * 260} ${240 + rnd(i * 3) * 420})`} />
        ))}
      </g>
    </Place>
    <Motes t={t} n={30} c="#fff2c4" o={0.55} r={3.4} />
    {children}
  </g>
);

/* 0  This should not have been possible. One morning in 1979, a lawyer opened her newspaper, and read about people who had been forgotten. */
const S0: React.FC<T> = ({t}) => {
  const lift = wd(0, 'lawyer') - 0.05,
    land = wd(0, 'newspaper') + 0.25,
    rd = wd(0, 'read'),
    dive = wd(0, 'forgotten') - 0.25;
  const [px, py, pw, ph] = PHOTO(),
    cx = px + pw / 2,
    cy = py + ph / 2;
  const v = fly(t, [
    [0, 330, 420, 1.42],
    [wd(0, 'possible'), 420, 470, 1.38],
    [wd(0, 'One'), 900, 700, 1.3],
    [wd(0, '1979') + 0.2, 1240, 870, 1.55],
    [lift, 1250, 870, 1.6],
    [land, 560, 700, 1.3],
    [rd, 540, 680, 1.4],
    [dive, cx - 20, cy, 3.2],
    [dive + 1.15, cx, cy, 34],
  ]);
  // the big table belongs to the painting, which moves less than the lawyer: things on it follow the painting
  const h = held(v, 0.6),
    onTable = (x: number, y: number): [number, number] => {
      const [sx, sy] = proj(h, x, y);
      return [v.cx + (sx - 960) / v.z, v.cy + (sy - 540) / v.z];
    };
  const [tx, ty] = onTable(1310, 985),
    [ux, uy] = onTable(1530, 975);
  const fq = pr(t, lift, land, eio),
    nx = mix(tx, cx + 40, fq),
    ny = mix(ty, cy - 20, fq) - Math.sin(fq * Math.PI) * 260,
    nf = pr(t, lift, lift + 0.35);
  return (
    <g>
      <Paint />
      <Study t={t} v={v} sun={pr(t, 0, LE(0) + 1, lin)}>
        <Layer v={v}>
          <ReadChair x={HX} y={HY} gh={HG} />
          <Her t={t} id="read" x={HX} y={HY} gh={HG} mood={t > rd ? 'worry' : 'calm'} lx={0.5} ly={t > land ? 0.7 : 0.2} />
          {/* the photograph on her page that the story dives into */}
          <g opacity={pr(t, land - 0.1, land + 0.3)}>
            <g transform={`rotate(9 ${cx} ${cy})`}>
              <Halftone x={px} y={py} w={pw} h={ph} n={40} />
            </g>
          </g>
          <Cup t={t} x={ux} y={uy} s={(0.9 * h.z) / v.z} />
          {fq < 0.98 && <Paper t={t} x={nx} y={ny} w={mix(330, 150, fq)} fold={1 - nf} sy={mix(0.45, 1, nf)} a={mix(-8, 14, fq) + Math.sin(fq * Math.PI) * 20} o={1 - pr(t, land - 0.15, land)} />}
        </Layer>
      </Study>
      <Pop t={t} a={wd(0, '1979')} b={lift + 0.2} x={1220} y={300} s={150} c={GOLD} r={-3}>
        1979
      </Pop>
    </g>
  );
};

/* ---------- the prison yard (gate) ---------- */
const SITTERS: [number, number, number][] = [
  [170, 0, 0], [300, 2, 1], [440, 1, 2], [590, 3, 3],
  [1330, 5, 4], [1470, 6, 5], [1610, 7, 6], [1760, 4, 7],
];
const Yard: React.FC<{t: number; v: View; grey?: number; children?: any; sun?: number; open?: number}> = ({t, v, grey = 0, children, sun = 0, open = 0}) => (
  <g>
    <Place id="gate" v={v} d={0.8}>
      <GateLeaves t={t} open={open} />
      {/* morning light over the wall */}
      <Shafts t={t} x={250 + sun * 300} y={-60} a={-14 + sun * 20} n={5} len={1200} o={0.18} w={110} />
      {children}
    </Place>
    {grey > 0 && <rect x={-50} y={-50} width={2020} height={1180} fill="#8a8a8a" opacity={grey} style={{mixBlendMode: 'saturation'}} />}
    <Motes t={t} n={26} c="#fff0c8" o={0.5} />
  </g>
);
const Sitters: React.FC<{t: number; col?: number; mood?: 'wait' | 'up' | 'joy' | 'calm'; skip?: number; sun?: number}> = ({t, col = 0, mood = 'wait', skip = -1, sun = 0.5}) => (
  <g>
    {SITTERS.map(([x, k, s], i) =>
      i === skip ? null : (
        <g key={i}>
          <ellipse cx={x + mix(-60, 60, sun)} cy={902} rx={70 + Math.abs(sun - 0.5) * 60} ry={10} fill="#5a3a20" opacity={0.18} />
          <Folk t={t} x={x} y={900} h={190} k={k} sit col={col} mood={mood} seed={s} />
        </g>
      ),
    )}
  </g>
);

/* 1  In the jails of Bihar ... longer than the longest punishment they could ever have been given. */
const S1: React.FC<T> = ({t}) => {
  const a = L(1) - 0.32,
    never = wd(1, 'never'),
    wait = wd(1, 'still') - 0.2,
    long = wd(1, 'longer'),
    lp = wd(1, 'longest');
  const v = fly(t, [
    [a, 960, 560, 2.6],
    [a + 1.1, 960, 600, 1.12],
    [never, 980, 620, 1.06],
    [wait - 0.3, 900, 640, 1.1],
    [wait + 0.6, 460, 700, 1.9],
    [long - 0.3, 470, 720, 1.85],
    [lp, 520, 560, 1.4],
    [LE(1) + 0.8, 540, 520, 1.3],
  ]);
  const ht = 1 - pr(t, a + 0.25, a + 1.2, eio);
  const months = pr(t, wait, LE(1) + 0.5, (x) => x * (0.6 + 0.4 * x)) * 80,
    sun = (months / 6) % 1;
  const pile = pr(t, long - 0.6, LE(1) + 0.4, lin) * 520 + pr(t, wait, long - 0.6, lin) * 70;
  const line = 760 - 300;
  return (
    <g>
      <Paint />
      <Yard t={t} v={v} grey={0.55 * (1 - pr(t, a + 0.8, a + 1.8))} sun={sun}>
        {/* the calendar on the wall and the pile of months below it */}
        <Calendar t={t} x={460} y={520} w={150} n={months} y0={1973} />
        <g>
          <path d={`M290 ${line}H700`} stroke="#d9402f" strokeWidth={8} strokeDasharray="26 14" opacity={popIn(t, lp - 0.3)} />
          {[...Array(Math.floor(pile / 9))].map((_, i) => (
            <g key={i} transform={`translate(${380 + (rnd(i) - 0.5) * 26} ${892 - i * 9}) rotate(${(rnd(i * 3) - 0.5) * 16}) scale(0.5 0.12)`}>
              <CalPage i={i} w={150} />
            </g>
          ))}
        </g>
        <Point t={t} a={lp - 0.2} x={680} y={line} dx={200} dy={-120} s={36} c="#ffd9cf">
          longest sentence
        </Point>
        <Sitters t={t} col={0.3} mood={t > wait ? 'wait' : 'calm'} sun={sun} />
        {SITTERS.map(([x], i) => (
          <g key={i} transform={`translate(${x} ${690 + sn(t, 2.2, i * 0.2) * 6}) scale(${popIn(t, never + i * 0.09) * (1 - pr(t, wait - 0.2, wait))})`}>
            <circle r={34} fill="#fffaf0" stroke={INK} strokeWidth={5} />
            <Txt x={0} y={17} s={48} c={NAVY}>
              ?
            </Txt>
          </g>
        ))}
      </Yard>
      <g opacity={ht} transform={`translate(960 540) scale(${mix(1, 0.45, 1 - ht)}) translate(-960 -540)`}>
        <Halftone x={-40} y={-40} w={2000} h={1160} n={46} />
      </g>
      <Pop t={t} a={never} b={wait - 0.1} x={960} y={160} s={92}>
        no trial
      </Pop>
      <Pop t={t} a={wd(1, 'trial') - 0.15} b={lp - 0.3} x={1300} y={150} s={84}>
        waiting for a trial
      </Pop>
    </g>
  );
};


/* a heavy padlock with a paper tag */
const Lock: React.FC<{t: number; x: number; y: number; s?: number; shut?: number; tag?: number}> = ({t, x, y, s = 1, shut = 1, tag = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d={`M-40 ${-20 - (1 - shut) * 40}V${-60 - (1 - shut) * 40}A40 40 0 0 1 40 ${-60 - (1 - shut) * 40}V-20`} fill="none" stroke="#8a8f98" strokeWidth={18} />
    <path d={`M-40 ${-20 - (1 - shut) * 40}V${-60 - (1 - shut) * 40}A40 40 0 0 1 40 ${-60 - (1 - shut) * 40}V-20`} fill="none" stroke="#d6dbe2" strokeWidth={8} />
    <rect x={-62} y={-30} width={124} height={100} rx={16} fill="url(#pBrass)" />
    <circle cx={0} cy={12} r={12} fill={INK} />
    <rect x={-4} y={14} width={8} height={26} fill={INK} />
    {tag > 0 && (
      <g transform={`translate(50 40) rotate(${16 + sn(t, 1.8) * 6}) scale(${tag})`}>
        <path d="M0 0L30 30" stroke="#8a5a32" strokeWidth={4} />
        <rect x={14} y={26} width={270} height={70} rx={10} fill="#fffaf0" />
        <circle cx={34} cy={61} r={7} fill="none" strokeWidth={4} />
        <text x={160} y={74} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={38} fill={NAVY} stroke="none" textLength={220} lengthAdjust="spacingAndGlyphs">
          GOVERNMENT
        </text>
      </g>
    )}
  </g>
);
/* a paper plane; stamp 0..1 shows the red RETURNED stamp on it */
const Plane: React.FC<{x: number; y: number; s?: number; a?: number; stamp?: number}> = ({x, y, s = 1, a = 0, stamp = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M70 0L-60 -40L-30 0Z" fill="#fffaf0" />
    <path d="M70 0L-30 0L-60 34Z" fill="#e8e0cc" />
    <path d="M70 0L-44 10L-30 0Z" fill="#d4cab2" />
    {stamp > 0 && (
      <g transform={`rotate(-12) scale(${stamp})`}>
        <rect x={-58} y={-30} width={110} height={30} rx={4} fill="none" stroke="#d9402f" strokeWidth={4} />
        <text x={-3} y={-8} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={19} fill="#d9402f" stroke="none">
          RETURNED
        </text>
      </g>
    )}
  </g>
);

/* 2  They were poor. They had no lawyer. And the one keeping them there was the government. So who do you complain to, when your complaint is about the government? */
const S2: React.FC<T> = ({t}) => {
  const poor = wd(2, 'poor'),
    law = wd(2, 'lawyer'),
    keep = wd(2, 'keeping'),
    gov = wd(2, 'government'),
    so = wd(2, 'So'),
    q = wd(2, 'government', 2);
  const shut = pr(t, keep - 0.1, keep + 0.25, ei);
  let v = fly(t, [
    [L(2) - 0.4, 300, 800, 2.1],
    [law, 360, 790, 2.05],
    [keep - 0.35, 420, 760, 1.8],
    [keep + 0.2, 960, 700, 1.55],
    [gov + 0.3, 1000, 700, 1.45],
    [so + 0.4, 820, 640, 1.18],
    [q - 0.4, 900, 600, 1.12],
    [LE(2) + 0.6, 960, 560, 1.06],
  ]);
  v = knock(v, t, keep + 0.25, 16);
  // the letter: three tries, two come back
  const tries = [so + 0.2, wd(2, 'complain'), wd(2, 'complaint')],
    fly1 = (a: number, i: number) => {
      const p = pr(t, a, a + 0.75, (x) => x),
        back2 = pr(t, a + 0.75, a + 1.2, eo);
      const x = mix(330, 950, p) - (i < 2 ? back2 * 380 : 0),
        y = mix(790, 720, p) - Math.sin(p * Math.PI) * 220 + back2 * 50;
      return {x, y, on: t > a && (i === 2 ? t < q - 0.15 : t < a + 1.25), stamp: t > a + 0.75 ? popIn(t, a + 0.75, 0.2) : 0, a: p < 1 ? -10 + p * 20 : 180 - 20};
    };
  const qq = popIn(t, q - 0.15, 0.5);
  return (
    <g>
      <Paint />
      <Yard t={t} v={v} sun={0.4}>
        <Sitters t={t} col={0.3} mood={t > q ? 'up' : 'wait'} skip={1} />
        {/* the old man, his one coin, and the space where a lawyer would stand */}
        <Folk t={t} x={300} y={900} h={190} k={2} sit col={0.3} mood={t > so ? 'up' : 'wait'} seed={1} />
        <g transform="translate(300 912)" stroke={INK} strokeWidth={4} opacity={popIn(t, poor - 0.2)}>
          <path d="M-28 -6Q0 22 28 -6Z" fill="#b8bcc4" />
          <ellipse cx={0} cy={-6} rx={28} ry={7} fill="#8a8f98" />
          <circle cx={6} cy={-9} r={5} fill="url(#pBrass)" strokeWidth={2} />
          <Glow x={6} y={-9} r={18} c="#fff3b0" o={0.6 + 0.3 * sn(t, 0.8)} />
        </g>
        <g opacity={pr(t, law - 0.3, law) * (1 - pr(t, keep - 0.4, keep - 0.1))}>
          <g style={{filter: 'brightness(0) invert(1)'}} opacity={0.55}>
            <Her t={t} id="stand" x={420} y={905} gh={300} shadow={0} />
          </g>
          <Cross t={t} a={law + 0.25} x={420} y={760} s={46} />
        </g>
        <path d={`M${GATE.x0 - 10} 720H${GATE.x1 + 10}`} stroke="#4a4048" strokeWidth={16} strokeLinecap="round" opacity={shut} />
        <Lock t={t} x={960} y={mix(560, 730, shut)} s={0.75} shut={shut} tag={popIn(t, gov - 0.15)} />
        {tries.map((a, i) => {
          const f = fly1(a, i);
          return f.on ? <Plane key={i} x={f.x} y={f.y} s={1.7} a={f.a} stamp={i < 2 ? f.stamp : 0} /> : null;
        })}
        {tries.map((a, i) => (i < 2 ? <Poof key={i} t={t} a={a + 0.75} x={950} y={720} r={70} n={8} c="#fff3d6" /> : null))}
        {/* the third letter turns into a question */}
        {qq > 0 && (
          <g transform={`translate(960 ${400 + sn(t, 2.4) * 10}) scale(${qq}) rotate(${sn(t, 3.1) * 4})`}>
            <text textAnchor="middle" y={110} fontFamily={fontFamily} fontWeight={800} fontSize={330} fill="#fffaf0" stroke={INK} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">
              ?
            </text>
          </g>
        )}
        <Poof t={t} a={q - 0.15} x={950} y={500} r={160} n={12} c="#fffaf0" />
      </Yard>
    </g>
  );
};

/* ---------- the three pillars ---------- */
const PX = [520, 960, 1400],
  PY = 1010,
  PH = 720;
/* 3  In India, power is split into three ... That is the judiciary. The courts. */
const S3: React.FC<T> = ({t}) => {
  const sp = wd(3, 'split'),
    th = wd(3, 'three'),
    mk = wd(3, 'makes'),
    leg = wd(3, 'legislature'),
    car = wd(3, 'carries'),
    ex = wd(3, 'executive'),
    lis = wd(3, 'listens'),
    both = wd(3, 'both'),
    sides = wd(3, 'sides'),
    dec = wd(3, 'decides'),
    jud = wd(3, 'judiciary'),
    crt = wd(3, 'courts');
  const rise = PX.map((_, i) => pr(t, th - 0.2 + i * 0.28, th + 0.55 + i * 0.28, eo));
  let v = fly(t, [
    [L(3) - 0.4, 960, 700, 1.25],
    [sp, 960, 600, 1.1],
    [th + 1.2, 960, 560, 1.0],
    [mk - 0.2, 960, 560, 1.02],
    [mk + 0.6, 600, 640, 1.5],
    [leg + 0.5, 640, 650, 1.45],
    [car + 0.1, 1020, 680, 1.5],
    [ex + 0.5, 1060, 700, 1.45],
    [lis + 0.1, 1380, 700, 1.45],
    [dec + 0.4, 1400, 720, 1.5],
    [jud + 0.2, 1360, 660, 1.35],
    [crt + 0.3, 960, 540, 1.02],
    [LE(3) + 0.8, 960, 540, 1.04],
  ]);
  rise.forEach((_, i) => (v = knock(v, t, th + 0.4 + i * 0.28, 12, 0.35)));
  const orb = 1 - pr(t, sp, sp + 0.5),
    tilt = kf(t, [[lis, 0], [both, -14], [sides, 14], [dec - 0.1, -6], [dec + 0.5, 0]]),
    spin = Math.max(0, t - car) * 120,
    scroll = pr(t, mk + 0.2, leg, eo),
    belt = pr(t, car, ex + 0.3, eio);
  return (
    <g>
      <Paint />
      <Place id="pillars" v={v} d={0.6} />
      <Motes t={t} n={30} c="#fff6d0" o={0.5} />
      <Layer v={v}>
        {orb > 0 && (
          <g transform={`translate(960 ${520 + sn(t, 2) * 10}) scale(${0.6 + 0.4 * orb + popIn(t, L(3) - 0.3) * 0.0})`} opacity={orb}>
            <Rays x={0} y={0} c="#fff1a8" o={0.4} a={t * 20} r={360} />
            <Glow x={0} y={0} r={300} c="#ffe48a" o={0.9} />
            <circle r={110} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
            <Txt x={0} y={17} s={48} c="#5a3a00">
              POWER
            </Txt>
          </g>
        )}
        {t > sp &&
          t < th + 0.8 &&
          PX.map((x, i) => {
            const p = pr(t, sp, th - 0.1 + i * 0.28, eio);
            return <circle key={i} cx={mix(960, x, p)} cy={mix(520, PY - 40, p) - Math.sin(p * Math.PI) * 160} r={50 * (1 - p * 0.4)} fill="url(#pBrass)" stroke={INK} strokeWidth={5} opacity={1 - pr(t, th + 0.4 + i * 0.28, th + 0.8 + i * 0.28)} />;
          })}
        {PX.map((x, i) => (
          <g key={i}>
            <ellipse cx={x} cy={PY + 6} rx={170} ry={22} fill="#5a4a30" opacity={0.2 * rise[i]} />
            <Poof t={t} a={th + 0.35 + i * 0.28} x={x} y={PY} r={190} n={12} c="#f6ecd8" />
          </g>
        ))}
        <Pillar t={t} x={PX[0]} y={PY} h={PH} rise={rise[0]} sym="pen" lit={pr(t, leg - 0.3, leg)} label="LAWS" />
        <Pillar t={t} x={PX[1]} y={PY} h={PH} rise={rise[1]} sym="gear" lit={pr(t, ex - 0.3, ex)} label="ACTION" spin={spin} />
        <Pillar t={t} x={PX[2]} y={PY} h={PH} rise={rise[2]} sym="scales" lit={pr(t, jud - 0.3, jud)} label="JUSTICE" tilt={tilt} />
        {/* the law is written, then carried out */}
        {t > mk && (
          <g>
            <Scroll t={t} x={mix(PX[0] + 150, PX[1] + 160, belt)} y={mix(700, 640, belt) - Math.sin(belt * Math.PI) * 120} w={110 * scroll + 1} a={sn(t, 2) * 4} />
            {t < car && (
              <g transform={`translate(${PX[0] + 170 + sn(t, 0.35) * 26} ${640 + Math.abs(sn(t, 0.35)) * 10})`}>
                <Quill s={1.1} a={30} />
              </g>
            )}
          </g>
        )}
        {t > car && belt > 0.95 && (
          <g>
            {[0, 1, 2].map((i) => (
              <Folk key={i} t={t} x={PX[1] + 150 + ((t - ex) * 120 + i * 90) % 330} y={PY} h={150} k={i + 3} walk={1} col={1} seed={i} />
            ))}
          </g>
        )}
        {/* two sides speak; the judiciary listens, and decides */}
        {t > lis - 0.3 && (
          <g>
            <g opacity={popIn(t, lis - 0.3)}>
              <Scales t={t} x={PX[2]} y={PY + 10} s={0.95} tilt={tilt} glow={pr(t, dec, dec + 0.4) * 0.7} />
            </g>
            <Folk t={t} x={PX[2] - 210} y={PY} h={190} k={0} col={1} mood="calm" wave={pr(t, both - 0.2, both) * (1 - pr(t, sides - 0.2, sides))} seed={2} o={popIn(t, lis - 0.3)} />
            <Folk t={t} x={PX[2] + 210} y={PY} h={190} k={6} col={1} mood="calm" flip wave={pr(t, sides - 0.2, sides) * (1 - pr(t, dec - 0.2, dec))} seed={4} o={popIn(t, lis - 0.1)} />
          </g>
        )}
      </Layer>
      <Pop t={t} a={leg} b={car - 0.1} x={proj(v, PX[0], 200)[0]} y={Math.max(130, proj(v, PX[0], 230)[1])} s={90} c={GOLD}>
        legislature
      </Pop>
      <Pop t={t} a={ex} b={lis - 0.1} x={proj(v, PX[1], 200)[0]} y={Math.max(130, proj(v, PX[1], 230)[1])} s={90} c={GOLD}>
        executive
      </Pop>
      <Pop t={t} a={jud} b={crt + 0.2} x={proj(v, PX[2], 200)[0]} y={Math.max(130, proj(v, PX[2], 230)[1])} s={90} c={GOLD}>
        judiciary
      </Pop>
      <Pop t={t} a={crt + 0.2} x={960} y={150} s={110} c="#ffffff">
        the courts
      </Pop>
    </g>
  );
};

/* 4  The courts stand apart on purpose. A referee cannot also play for one of the teams. So a judge does not take orders from a minister. That is what independent means. */
const BENCH = 628; // top of the judges' bench in the courtroom painting
const S4: React.FC<T> = ({t}) => {
  const apart = wd(4, 'apart'),
    ref = wd(4, 'referee') - 0.3,
    teams = wd(4, 'teams'),
    judge = wd(4, 'judge') - 0.35,
    ord = wd(4, 'orders'),
    mini = wd(4, 'minister'),
    ind = wd(4, 'independent');
  const inCourt = t > judge;
  const gap = pr(t, apart - 0.2, wd(4, 'purpose'), eio);
  const v1 = knock(
    fly(t, [
      [L(4) - 0.4, 960, 600, 1.05],
      [apart, 1100, 640, 1.1],
      [ref - 0.4, 1120, 700, 1.15],
      [ref + 0.3, 520, 960, 1.75],
      [teams, 560, 960, 1.8],
      [judge, 560, 960, 1.85],
    ]),
    t, teams + 0.1, 10);
  const v2 = fly(t, [
    [judge, 960, 640, 2.0],
    [ord, 980, 650, 1.9],
    [mini + 0.3, 1040, 660, 1.75],
    [ind - 0.2, 960, 620, 1.5],
    [LE(4) + 0.7, 960, 600, 1.35],
  ]);
  // football on the lawn
  const kick = pr(t, ref + 0.6, ref + 1.4, eio),
    bx = mix(380, 720, kick),
    by = 1010 - Math.sin(kick * Math.PI) * 90,
    card = popIn(t, teams - 0.05),
    whistle = t > ref + 0.4 && t < ref + 1.0;
  // the minister's note
  const note = pr(t, ord - 0.2, mini, eio),
    bounce = pr(t, mini, mini + 0.8, (x) => x),
    nx = note < 1 || bounce === 0 ? mix(1260, 1020, note) : 1020 + bounce * 260,
    ny = note < 1 || bounce === 0 ? 560 - Math.sin(note * Math.PI) * 60 : 560 - Math.sin(bounce * Math.PI) * 120 + bounce * bounce * 300;
  return (
    <g>
      <Paint />
      {!inCourt ? (
        <g>
          <Place id="pillars" v={v1} d={0.6} />
          <Motes t={t} n={24} c="#fff6d0" o={0.5} />
          <Layer v={v1}>
            <Pillar t={t} x={PX[0]} y={PY} h={PH} sym="pen" label="LAWS" />
            <Pillar t={t} x={PX[1]} y={PY} h={PH} sym="gear" label="ACTION" spin={t * 40} />
            {gap > 0 && (
              <g style={{mixBlendMode: 'screen'}} opacity={gap * (1 - pr(t, ref, ref + 0.5))}>
                <rect x={PX[1] + 100} y={260} width={170 * gap + 150} height={760} fill="#fff6c8" opacity={0.6} />
              </g>
            )}
            <Pillar t={t} x={PX[2] + gap * 170} y={PY} h={PH} sym="scales" label="JUSTICE" tilt={sn(t, 3) * 3} lit={gap * 0.6} />
            {/* a small match on the lawn */}
            {[[300, 0, 3], [440, 1, 3], [640, 2, 7], [760, 3, 7]].map(([x, s, k], i) => (
              <Folk key={i} t={t} x={x + sn(t, 1.4, i * 0.3) * 14} y={1040} h={130} k={k} walk={0.7} col={1} shirt={i < 2 ? '#e2483d' : '#3f8fd8'} seed={s} flip={i >= 2} mood={t > teams && i >= 2 ? 'joy' : 'calm'} wave={i === 2 ? card : 0} />
            ))}
            <Folk t={t} x={560} y={1050} h={140} k={5} col={1} shirt="#e2483d" seed={9} mood={t > teams ? 'wait' : 'calm'} wave={whistle ? 0.6 : 0} />
            <Point t={t} a={ref} b={teams + 0.1} x={560} y={880} dx={-120} dy={-110} s={36}>
              referee
            </Point>
            <g transform="translate(560 900)" opacity={whistle ? 1 : 0}>
              <path d="M10 0l30 -14M10 10l34 4M6 -14l14 -30" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
            </g>
            <g transform={`translate(${bx} ${by}) rotate(${kick * 500})`}>
              <circle r={16} fill="#fffaf0" stroke={INK} strokeWidth={4} />
              <path d="M-6 -6l12 0l4 10l-10 6l-10 -6z" fill={INK} />
            </g>
            {/* the red card: for the referee */}
            {card > 0 && (
              <g transform={`translate(668 ${880 - card * 30}) rotate(${-10 + sn(t, 0.6) * 4}) scale(${card})`}>
                <rect x={-24} y={-36} width={48} height={66} rx={6} fill="url(#pRed)" stroke={INK} strokeWidth={4} />
              </g>
            )}
          </Layer>
          <Pop t={t} a={teams + 0.1} x={proj(v1, 560, 820)[0]} y={proj(v1, 560, 800)[1]} s={64} c="#ffd9cf" r={-4}>
            whose side are you on?
          </Pop>
        </g>
      ) : (
        <g>
          <Place id="courtroom" v={v2} d={0.75}>
            <clipPath id="c4bench">
              <rect x={600} y={300} width={720} height={BENCH - 300} />
            </clipPath>
            <g clipPath="url(#c4bench)">
              <Folk t={t} x={960} y={BENCH + 40} h={150} k={3} coat col={1} sit seed={3} mood={t > mini ? 'calm' : 'calm'} />
            </g>
            <Scales t={t} x={1110} y={BENCH} s={0.32} tilt={sn(t, 2.6) * 2} glow={pr(t, ind - 0.2, ind + 0.4) * 0.8} />
            {/* the minister walks up with an order */}
            <Folk t={t} x={mix(1460, 1260, pr(t, judge, ord, eo))} y={880} h={260} k={5} col={1} shirt="#f6ead2" vest="#6a8a9a" walk={t < ord ? 1 : 0} flip seed={6} mood={t > mini + 0.4 ? 'wait' : 'calm'} />
            {t < mini + 0.9 && (
              <g transform={`translate(${nx} ${ny}) rotate(${bounce * 300})`}>
                <rect x={-30} y={-22} width={60} height={44} rx={4} fill="#fffaf0" stroke={INK} strokeWidth={4} />
                <path d="M-18 -8H18M-18 4H10" stroke="#b89a6a" strokeWidth={4} />
              </g>
            )}
            {/* an invisible wall the order bounces off */}
            <g opacity={Math.max(0, 1 - Math.abs(t - mini - 0.05) / 0.5)}>
              <rect x={1000} y={400} width={16} height={232} rx={6} fill="#cfefff" stroke="#ffffff" strokeWidth={3} opacity={0.8} />
              <path d={`M1004 ${430 + ((t * 120) % 180)}l8 -30`} stroke="#fff" strokeWidth={4} />
            </g>
            <Poof t={t} a={mini} x={1030} y={560} r={60} n={8} c="#e8fbff" />
          </Place>
          <Motes t={t} n={34} c="#fff3c8" o={0.6} />
          <Pop t={t} a={ind} x={960} y={170} s={120} c={GOLD}>
            independent
          </Pop>
        </g>
      )}
    </g>
  );
};

/* ---------- the staircase of courts ---------- */
const STEP: [number, number][] = [
  [880, 930], // district court: the foot of the stairs
  [1230, 560], // high court: the middle
  [1600, 250], // supreme court: the top
];
const Sign: React.FC<{t: number; x: number; y: number; p: number; text: string; c?: string; s?: number}> = ({t, x, y, p, text, c = '#fffaf0', s = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p * s}) rotate(${sn(t, 2.7, x) * 1.5})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <rect x={-6} y={-10} width={12} height={110} fill="url(#pBrass)" />
      <rect x={-text.length * 15 - 20} y={-70} width={text.length * 30 + 40} height={66} rx={12} fill={c} />
      <text x={0} y={-25} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={38} fill={NAVY} stroke="none">
        {text}
      </text>
    </g>
  );
/* 5  Think of the courts as a staircase ... Lost on one step? You can often climb to the next. */
const S5: React.FC<T> = ({t}) => {
  const st = wd(5, 'staircase'),
    dis = wd(5, 'District'),
    home = wd(5, 'home'),
    hi = wd(5, 'High'),
    top = wd(5, 'top'),
    sup = wd(5, 'Supreme'),
    nd = wd(5, 'New'),
    lost = wd(5, 'Lost'),
    climb = wd(5, 'climb');
  let v = fly(t, [
    [L(5) - 0.4, 900, 900, 1.6],
    [st + 0.3, 1150, 620, 1.0],
    [dis - 0.2, 1100, 640, 1.04],
    [dis + 0.4, 820, 820, 1.7],
    [hi - 0.3, 880, 800, 1.65],
    [hi + 0.4, 1220, 520, 1.7],
    [top - 0.3, 1260, 500, 1.6],
    [sup, 1560, 300, 1.75],
    [nd + 0.8, 1560, 300, 1.8],
    [lost - 0.2, 1100, 700, 1.25],
    [lost + 0.4, 900, 820, 1.75],
    [climb + 0.9, 1180, 600, 1.6],
    [LE(5) + 0.6, 1200, 580, 1.55],
  ]);
  const wave = (i: number) => Math.max(0, 1 - Math.abs(t - st - 0.1 - i * 0.07) / 0.3);
  const hop = pr(t, climb - 0.2, climb + 1.1, lin),
    fx = mix(STEP[0][0] + 300, STEP[1][0] + 200, hop),
    fy = mix(STEP[0][1], STEP[1][1], hop) - Math.abs(Math.sin(hop * Math.PI * 6)) * 30;
  const orb = pr(t, nd - 0.2, nd + 0.4, eo) * (1 - pr(t, lost - 0.4, lost));
  return (
    <g>
      <Paint />
      <Place id="staircase" v={v} d={0.7}>
        {/* the steps light up in a wave */}
        <g style={{mixBlendMode: 'screen'}}>
          {[...Array(22)].map((_, i) => {
            const q = i / 21,
              x0 = mix(560, 1290, q),
              y0 = mix(935, 245, q),
              w = mix(640, 470, q);
            return <path key={i} d={`M${x0} ${y0}l${w} 0l-10 14l${-w} 0z`} fill="#fff3b0" opacity={wave(i) * 0.9} />;
          })}
        </g>
        <Glow x={STEP[2][0]} y={STEP[2][1] - 60} r={260} c="#fff1a8" o={pr(t, sup - 0.2, sup + 0.4) * 0.8} />
        {/* a little house near the bottom */}
        <g transform={`translate(560 940) scale(${popIn(t, home - 0.2)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <rect x={-60} y={-90} width={120} height={90} fill="#f6d7a6" />
          <path d="M-76 -86L0 -150L76 -86Z" fill="url(#pRed)" />
          <rect x={-18} y={-54} width={36} height={54} fill="#9a5526" />
          <rect x={26} y={-70} width={24} height={24} fill="#bfe3f0" />
        </g>
        <Sign t={t} x={STEP[0][0]} y={STEP[0][1] - 40} p={popIn(t, dis)} text="DISTRICT COURT" />
        <Sign t={t} x={STEP[1][0]} y={STEP[1][1] - 40} p={popIn(t, hi)} text="HIGH COURT" />
        <Sign t={t} x={STEP[2][0]} y={STEP[2][1] - 40} p={popIn(t, sup)} text="SUPREME COURT" c="#ffe48a" />
        {/* lost on one step: climb to the next */}
        {t > lost - 0.4 && (
          <g>
            <Folk t={t} x={fx} y={fy} h={150} k={3} col={1} walk={hop > 0 && hop < 1 ? 1 : 0} mood={t < climb - 0.2 ? 'wait' : 'joy'} seed={5} o={popIn(t, lost - 0.4)} />
            <g transform={`translate(${fx + 50} ${fy - 150}) rotate(${sn(t, 1.2) * 8})`} opacity={1 - pr(t, climb - 0.3, climb)}>
              <rect x={-26} y={-18} width={52} height={36} rx={4} fill="#fffaf0" stroke={INK} strokeWidth={4} />
              <path d="M-14 -4H14M-14 6H6" stroke="#b89a6a" strokeWidth={4} />
            </g>
            <Cross t={t} a={wd(5, 'step') - 0.1} b={climb - 0.2} x={fx + 50} y={fy - 150} s={36} />
          </g>
        )}
      </Place>
      <Motes t={t} n={28} c="#fff6d0" o={0.5} />
      {/* a round window on the real building in New Delhi */}
      {orb > 0 && (
        <g>
          <clipPath id="c5orb">
            <circle cx={1560} cy={560} r={210 * orb} />
          </clipPath>
          <g clipPath="url(#c5orb)">
            <g transform="translate(1560 560) scale(0.33) translate(-960 -480)">
              <Place id="court" v={{cx: 960, cy: 480, z: 1.05 + (t - nd) * 0.03}} d={1} />
            </g>
          </g>
          <circle cx={1560} cy={560} r={210 * orb} fill="none" stroke="#ffe48a" strokeWidth={14} />
          <circle cx={1560} cy={560} r={210 * orb} fill="none" stroke={INK} strokeWidth={4} />
          <Pop t={t} a={nd + 0.2} b={lost - 0.4} x={1560} y={830} s={60} c="#ffffff">
            New Delhi
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 6  But what stands above every judge, every minister, and every law? One book. The Constitution. If a new law breaks its promises, the courts can cancel the law. */
const S6: React.FC<T> = ({t}) => {
  const j = wd(6, 'judge'),
    m = wd(6, 'minister'),
    lw = wd(6, 'law'),
    book = wd(6, 'book'),
    con = wd(6, 'Constitution'),
    nl = wd(6, 'new'),
    br = wd(6, 'breaks'),
    crt = wd(6, 'courts'),
    can = wd(6, 'cancel');
  let v = fly(t, [
    [L(6) - 0.4, 960, 900, 1.5],
    [j, 960, 820, 1.4],
    [lw + 0.2, 960, 560, 1.15],
    [book - 0.2, 960, 300, 1.2],
    [con + 0.4, 960, 160, 1.3],
    [nl, 960, 180, 1.25],
    [can + 0.6, 960, 200, 1.3],
    [LE(6) + 0.6, 960, 210, 1.28],
  ]);
  v = knock(v, t, can + 0.15, 18);
  const by = mix(-500, 70, pr(t, book - 0.5, book + 0.4, eo)) + sn(t, 3) * 8,
    open = pr(t, con - 0.1, con + 0.6, eio),
    sp = pr(t, nl - 0.3, br + 0.3, eo),
    torn = pr(t, can + 0.1, can + 1.2, eo);
  return (
    <g>
      <Paint />
      <Place id="court" v={v} d={0.55}>
        <Glow x={960} y={by} r={700} c="#fff4c0" o={pr(t, book - 0.4, book + 0.3) * 0.7} />
      </Place>
      <Motes t={t} n={24} c="#ffffff" o={0.5} />
      <Layer v={v}>
        {/* small, far below: a judge, a minister, a law */}
        <Folk t={t} x={760} y={1000} h={150} k={3} coat col={1} seed={2} o={popIn(t, j - 0.2)} mood="up" />
        <Folk t={t} x={1160} y={1000} h={150} k={5} shirt="#f6ead2" vest="#6a8a9a" col={1} seed={4} o={popIn(t, m - 0.2)} mood="up" flip />
        <g opacity={popIn(t, lw - 0.2)}>
          <Scroll t={t} x={960} y={930} w={70} />
        </g>
        <Rays x={960} y={by} c="#fff1a8" o={0.35 * pr(t, book - 0.3, book + 0.5)} a={t * 8} r={900} />
        <Book t={t} x={960} y={by} w={560} open={open} glow={0.6} />
        {/* the promises written in it glow */}
        {open > 0.8 &&
          [0, 1, 2].map((i) => (
            <g key={i} opacity={pr(t, con + 0.4 + i * 0.2, con + 0.7 + i * 0.2)}>
              <circle cx={1010} cy={by - 70 + i * 50} r={10} fill={GOLD} stroke={INK} strokeWidth={3} />
            </g>
          ))}
        {t > nl - 0.3 && (
          <g>
            <Scroll t={t} x={mix(560, 700, sp)} y={mix(700, 290, sp) + sn(t, 1.7) * 8} w={180} torn={torn} bad={pr(t, br, br + 0.5)} a={sn(t, 2.3) * 6} />
            <Poof t={t} a={can + 0.1} x={700} y={290} r={190} n={14} c="#fff6dc" />
          </g>
        )}
        {t > crt - 0.3 && (
          <g transform={`translate(${mix(1500, 1300, pr(t, crt - 0.3, crt + 0.3, eo))} 520) rotate(${kf(t, [[crt, 0], [can - 0.1, -8], [can + 0.2, 10], [can + 0.8, 0]])})`}>
            <Scales t={t} x={0} y={0} s={0.9} tilt={kf(t, [[crt, 0], [can, -16], [can + 0.6, 0]])} glow={0.7} />
          </g>
        )}
      </Layer>
      <Pop t={t} a={br} b={can} x={proj(v, 700, 90)[0]} y={proj(v, 700, 90)[1]} s={70} c="#ff9a80">
        breaks a promise
      </Pop>
      <Pop t={t} a={can + 0.1} x={proj(v, 700, 90)[0]} y={proj(v, 700, 90)[1]} s={110} c={GOLD} r={-5}>
        cancelled
      </Pop>
    </g>
  );
};

/* 7  Some of those promises are made to you by name ... you may go straight to the top of the stairs. */
const RIGHTS: [string, string][] = [
  ['Equality', '#ffd23a'],
  ['Freedom', '#7fd8f0'],
  ['Life and liberty', '#ff9ab0'],
];
const CROWD7: [number, number, number][] = [[560, 0, 1], [660, 4, 2], [760, 6, 3], [860, 3, 4], [960, 1, 5], [1060, 7, 6], [1160, 5, 7], [1260, 2, 8]];
const S7: React.FC<T> = ({t}) => {
  const nm = wd(7, 'name'),
    eq = wd(7, 'Equality'),
    fr = wd(7, 'Freedom'),
    li = wd(7, 'Life'),
    fu = wd(7, 'fundamental'),
    tk = wd(7, 'taken'),
    go = wd(7, 'straight') - 0.2,
    tp = wd(7, 'stairs');
  const hero = 3; // the one whose right is taken
  const ride = pr(t, go, tp + 0.2, eio),
    [hx0, hy0] = [CROWD7[hero][0], 1010],
    [hx1, hy1] = [STEP[2][0] - 165, STEP[2][1] + 200], // just below the sign, so that its words stay readable
    hx = mix(hx0, hx1, ride),
    hy = mix(hy0, hy1, ride) - Math.sin(ride * Math.PI) * 80;
  let v = fly(t, [
    [L(7) - 0.4, 1500, 300, 1.6],
    [nm, 1300, 500, 1.3],
    [eq - 0.3, 960, 760, 1.25],
    [li + 0.6, 960, 780, 1.3],
    [fu, 960, 720, 1.15],
    [tk - 0.2, 900, 820, 1.5],
    [go + 0.1, 880, 820, 1.5],
    [tp + 0.2, 1500, 330, 1.55],
    [LE(7) + 0.6, 1520, 320, 1.6],
  ]);
  const ribbon = pr(t, go - 0.5, go + 0.2, eo);
  return (
    <g>
      <Paint />
      <Place id="staircase" v={v} d={0.7}>
        <Glow x={STEP[2][0]} y={STEP[2][1] - 60} r={300} c="#fff1a8" o={0.75} />
        <Sign t={t} x={STEP[2][0]} y={STEP[2][1] - 40} p={1} text="SUPREME COURT" c="#ffe48a" />
        {/* the promises fly down from the top */}
        {RIGHTS.map(([w, c], i) => {
          const a = [eq, fr, li][i] - 0.5,
            p = pr(t, a, a + 0.7, eo),
            x = mix(STEP[2][0], 600 + i * 360, p),
            y = mix(STEP[2][1], 600 + (i % 2) * 90, p) + sn(t, 2.2, i * 0.3) * 8;
          if (t < a || t > go + 0.4) return null;
          return (
            <g key={i} opacity={1 - pr(t, go - 0.3, go + 0.4)} transform={`translate(${x} ${y}) rotate(${sn(t, 2.6, i * 0.2) * 4}) scale(${0.4 + 0.6 * p})`}>
              <Glow x={0} y={0} r={200} c={c} o={0.5} />
              <rect x={-w.length * 15 - 24} y={-38} width={w.length * 30 + 48} height={76} rx={38} fill="#fffaf0" stroke={INK} strokeWidth={5} />
              <rect x={-w.length * 15 - 24} y={-38} width={30} height={76} rx={15} fill={c} stroke={INK} strokeWidth={5} />
              <text x={10} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>
                {w}
              </text>
            </g>
          );
        })}
        {/* a golden way straight up */}
        {ribbon > 0 && (
          <path d={`M${hx0} ${hy0 - 20}Q${(hx0 + hx1) / 2 - 100} ${(hy0 + hy1) / 2 - 220} ${hx1} ${hy1 - 20}`} stroke={GOLD} strokeWidth={26} fill="none" strokeLinecap="round" strokeDasharray={`${ribbon * 1800} 2000`} opacity={0.9} />
        )}
        {CROWD7.map(([x, k, s], i) => {
          const glow = Math.max(pr(t, eq + 0.2, eq + 0.5), 0) * (i % 3 === 0 ? 1 : 0) + pr(t, fr + 0.2, fr + 0.5) * (i % 3 === 1 ? 1 : 0) + pr(t, li + 0.2, li + 0.5) * (i % 3 === 2 ? 1 : 0);
          const me = i === hero;
          return (
            <g key={i}>
              {glow > 0 && <Glow x={me ? hx : x} y={(me ? hy : 1010) - 100} r={110} c={RIGHTS[i % 3][1]} o={glow * 0.55} />}
              <Folk t={t} x={me ? hx : x} y={me ? hy : 1010} h={190} k={k} col={1} seed={s} mood={me && t > tk && t < go ? 'wait' : t > fu ? 'joy' : 'calm'} wave={me && ride > 0 ? 1 - ride * 0.3 : 0} flip={i > 4} />
            </g>
          );
        })}
        {/* one promise is snatched away */}
        {t > tk - 0.2 && t < go + 0.8 && (
          <g transform={`translate(${hx0 + pr(t, tk, tk + 0.8) * 300} ${760 - pr(t, tk, tk + 0.8) * 300}) rotate(${pr(t, tk, tk + 0.8) * 200})`} opacity={1 - pr(t, go, go + 0.8)}>
            <rect x={-50} y={-20} width={100} height={40} rx={20} fill="#fffaf0" stroke={INK} strokeWidth={4} />
            <rect x={-50} y={-20} width={20} height={40} rx={10} fill="#7fd8f0" stroke={INK} strokeWidth={4} />
          </g>
        )}
      </Place>
      <Motes t={t} n={30} c="#fff6d0" o={0.5} />
      <Pop t={t} a={fu} b={tk - 0.1} x={960} y={170} s={110} c={GOLD}>
        fundamental rights
      </Pop>
      <Pop t={t} a={go + 0.2} x={545} y={110} s={96} c={GOLD}>
        straight to the top
      </Pop>
    </g>
  );
};


/* the court's front wall with its tall door, standing before the domed building */
const Front: React.FC<{t: number; v: View; open?: number; knock?: number; children?: any; back2?: any}> = ({t, v, open = 0, knock = 0, children, back2}) => (
  <g>
    <Place id="court" v={v} d={0.4} />
    <Motes t={t} n={24} c="#fff6d0" o={0.5} />
    <Layer v={v}>
      {back2}
      <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
        <rect x={-400} y={430} width={2720} height={700} fill="#f3e2c4" />
        {[...Array(9)].map((_, i) => (
          <path key={i} d={`M-400 ${500 + i * 62}H2320`} stroke="#dcc39c" strokeWidth={3} />
        ))}
        {[...Array(80)].map((_, i) => (
          <path key={'v' + i} d={`M${-400 + i * 36 + (Math.floor(i / 8) % 2) * 0} ${500 + (i % 9) * 62}v62`} stroke="#dcc39c" strokeWidth={3} />
        ))}
        <path d="M-400 430H2320V560Q960 520 -400 600Z" fill="#fff6e4" opacity={0.5} stroke="none" />
        <rect x={-400} y={400} width={2720} height={44} fill="#e9d4b2" />
        {[-200, 140, 480, 1440, 1780, 2120].map((x) => (
          <g key={x}>
            <rect x={x - 46} y={444} width={92} height={640} fill="url(#pStone)" />
            <rect x={x - 60} y={444} width={120} height={30} fill="#e9d4b2" />
          </g>
        ))}
        <rect x={-400} y={1030} width={2720} height={100} fill="#d8b48a" />
      </g>
      <Door t={t} x={960} y={1032} w={460} h={560} open={open} knock={knock} inside={<Pic id="courtroom" x={960 - 560} y={1032 - 560 - 60} w={1120} />} />
      {children}
    </Layer>
  </g>
);

/* 8  But the people in those jails could not climb anything. So the lawyer climbed for them ... people she had only ever read about. */
const S8: React.FC<T> = ({t}) => {
  const cl8 = wd(8, 'climb'),
    law = wd(8, 'lawyer') - 0.45,
    kap = wd(8, 'Kapila'),
    nob = wd(8, 'Nobody') - 0.35,
    she = wd(8, 'She') - 0.25,
    rd = wd(8, 'read');
  const shot = t < law ? 0 : t < nob ? 1 : t < she ? 2 : 3;
  const v0 = fly(t, [[L(8) - 0.4, 820, 820, 1.7], [cl8, 860, 700, 1.45], [law, 900, 640, 1.35]]);
  const v1 = fly(t, [[law, 1460, 720, 1.2], [kap - 0.3, 1440, 700, 1.35], [nob, 1430, 690, 1.42]]);
  const v2 = fly(t, [[nob, 700, 720, 1.15], [she, 1000, 730, 1.2]]);
  const v3 = fly(t, [[she, 960, 700, 1.3], [rd - 0.4, 960, 520, 1.12], [LE(8) + 0.6, 960, 480, 1.08]]);
  const steps = pr(t, L(8) + 0.1, cl8 - 0.2, eo) * (1 - pr(t, wd(8, 'anything'), wd(8, 'anything') + 0.6));
  const wx = mix(380, 1220, pr(t, nob, she + 0.3, lin));
  return (
    <g>
      <Paint />
      {shot === 0 && (
        <Yard t={t} v={v0} sun={0.6}>
          <Sitters t={t} col={0.3} mood="up" skip={2} />
          {/* golden steps appear on the wall, but begin far above their heads */}
          <g opacity={steps}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i} transform={`translate(${520 + i * 46} ${560 - i * 62})`}>
                <Glow x={40} y={10} r={70} c="#fff1a8" o={0.5} />
                <rect x={0} y={0} width={110} height={22} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} />
              </g>
            ))}
          </g>
          <Folk t={t} x={460} y={900} h={200} k={1} col={0.3} mood="up" wave={0.5 + 0.5 * Math.abs(sn(t, 0.9))} seed={3} />
          <path d="M460 650V600" stroke="#fff" strokeWidth={0} />
        </Yard>
      )}
      {shot === 1 && (
        <Study t={t} v={v1}>
          <Layer v={v1}>
            <WriteDesk x={1460} y={1180} gh={1160} w={2.2} />
            <Her t={t} id="write" x={1460} y={1180} gh={1160} mood="calm" lx={-0.1} ly={0.9} />
            {/* the paper people from the newspaper, waiting on her desk */}
            {[0, 1, 2].map((i) => (
              <Folk key={i} t={t} x={1110 + i * 52} y={1072} h={90} k={i * 2} col={0.3} mood="up" seed={i} />
            ))}
            <g transform="translate(1800 1060) rotate(6)">
              <Halftone x={-70} y={-110} w={140} h={100} n={22} />
            </g>
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={1640 + i * 4} y={1066 - i * 8} width={120} height={8} fill="#fffaf0" stroke={INK} strokeWidth={2} opacity={pr(t, law + 0.6 + i * 0.6, law + 0.8 + i * 0.6)} />
            ))}
          </Layer>
          {t > kap - 0.2 && (
            <g transform={`translate(${mix(-400, 0, pr(t, kap - 0.2, kap + 0.3, eo))} 0)`}>
              <rect x={110} y={840} width={640} height={130} rx={18} fill="#fffaf0" stroke={INK} strokeWidth={5} opacity={0.95} />
              <rect x={110} y={840} width={18} height={130} rx={8} fill={GOLD} stroke={INK} strokeWidth={4} />
              <text x={160} y={900} fontFamily={fontFamily} fontWeight={800} fontSize={54} fill={NAVY}>
                Kapila Hingorani
              </text>
              <text x={162} y={946} fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#9a6a2a">
                lawyer, Supreme Court
              </text>
            </g>
          )}
        </Study>
      )}
      {shot === 2 && (
        <g>
          <Place id="court" v={v2} d={0.45} />
          <Motes t={t} n={24} c="#fff6d0" o={0.5} />
          <Layer v={v2}>
            <Her t={t} id="walk" x={wx} y={1070} gh={700} mood="calm" lx={0.6} />
            {/* the people she carries, riding on her file */}
            {(() => {
              const [fx, fy] = at('walk', wx, 1070, 700, 210, 660);
              return (
                <g>
                  {[0, 1].map((i) => (
                    <Folk key={i} t={t} x={fx + 10 + i * 40} y={fy - 60} h={70} k={i * 3} col={0.3} mood="joy" seed={i} />
                  ))}
                  <g transform={`translate(${fx - 10} ${fy + 40}) rotate(${sn(t, 0.6) * 14})`}>
                    <path d="M0 0L0 40" stroke={INK} strokeWidth={3} />
                    <rect x={-50} y={40} width={100} height={44} rx={8} fill="#fffaf0" stroke={INK} strokeWidth={4} />
                    <Txt x={0} y={72} s={26} c={NAVY}>
                      FEE: 0
                    </Txt>
                  </g>
                </g>
              );
            })()}
          </Layer>
        </g>
      )}
      {shot === 3 && (
        <g>
          <Place id="court" v={v3} d={0.5} />
          <Motes t={t} n={24} c="#fff6d0" o={0.5} />
          <Layer v={v3}>
            <Her t={t} id="back" x={880} y={1180} gh={860} />
          </Layer>
        </g>
      )}
    </g>
  );
};

/* 9  Until then, the rule was simple ... They did not say it. They listened. */
const JUDGES: [number, number][] = [[830, 2], [960, 3], [1110, 1]];
const S9: React.FC<T> = ({t}) => {
  const rule = wd(9, 'rule'),
    own = wd(9, 'own'),
    jg = wd(9, 'judges'),
    said = wd(9, 'said'),
    dn = wd(9, 'did'),
    lis = wd(9, 'listened');
  let v = fly(t, [
    [L(9) - 0.4, 960, 700, 1.15],
    [rule, 950, 720, 1.2],
    [own + 0.3, 930, 742, 1.32],
    [jg, 960, 620, 1.35],
    [said + 0.4, 820, 700, 1.4],
    [dn + 0.3, 860, 680, 1.3],
    [lis, 960, 620, 1.55],
    [LE(9) + 0.6, 960, 610, 1.7],
  ]);
  const stamp = pr(t, said - 0.4, said + 0.6, eo) * (1 - pr(t, dn, dn + 0.5)),
    rope = pr(t, dn + 0.2, dn + 0.7, ei),
    lean = pr(t, lis - 0.3, lis + 0.4, eo);
  return (
    <g>
      <Paint />
      <Place id="courtroom" v={v} d={0.7}>
        <Shafts t={t} x={100} y={0} a={-30} n={4} len={1300} o={0.22} w={80} />
        <Shafts t={t} x={1700} y={40} a={30} n={3} len={1200} o={0.18} w={70} />
        <clipPath id="c9bench">
          <rect x={600} y={300} width={720} height={BENCH - 300} />
        </clipPath>
        <g clipPath="url(#c9bench)">
          {JUDGES.map(([x, k], i) => (
            <g key={i} transform={i === 1 ? `rotate(${lean * 8} ${x} ${BENCH}) translate(0 ${-lean * 6})` : undefined}>
              <Folk t={t} x={x} y={BENCH + 36} h={120} k={k} coat col={0.85} sit seed={i} mood={t > lis ? 'calm' : 'calm'} />
            </g>
          ))}
        </g>
        <Scales t={t} x={1150} y={BENCH} s={0.28} tilt={t > lis ? sn(t, 1.5) * 3 * (1 - pr(t, lis, lis + 1.5)) : 0} glow={lean * 0.6} />
        {/* the old rule, roped across the way */}
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          {[790, 1130].map((x) => (
            <g key={x}>
              <rect x={x - 10} y={800} width={20} height={110} rx={6} fill="url(#pBrass)" />
              <circle cx={x} cy={796} r={16} fill="url(#pBrass)" />
            </g>
          ))}
          <path d={`M790 806Q960 ${880 + rope * 120} 1130 ${806 + rope * 100}`} stroke="#c4402f" strokeWidth={12} fill="none" />
          <g transform={`translate(960 ${866 + rope * 140}) rotate(${rope * 30 + sn(t, 2.2) * 2})`} opacity={1 - rope * 0.6}>
            <rect x={-150} y={-30} width={300} height={66} rx={10} fill="#fffaf0" />
            <text x={0} y={12} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={27} fill="#c4402f" stroke="none">
              OWN CASE ONLY
            </text>
          </g>
        </g>
      </Place>
      <Motes t={t} n={40} c="#fff3c8" o={0.6} r={3.4} />
      <Layer v={v}>
        <Her t={t} id="speak" x={560} y={1090} gh={760} flip mood={t > lis ? 'happy2' : t > said ? 'calm' : 'calm'} talk={t > own && t < lis ? 0.7 : 0} lx={0.6} ly={-0.2} />
        {stamp > 0 && (
          <g transform={`translate(1290 ${mix(-100, 560, stamp)}) rotate(${-8 + sn(t, 1.3) * 3})`} opacity={cl(stamp * 2)}>
            <rect x={-30} y={-150} width={60} height={110} rx={12} fill="url(#pWood)" stroke={INK} strokeWidth={5} />
            <rect x={-140} y={-44} width={280} height={40} rx={8} fill="#6b3d1e" stroke={INK} strokeWidth={5} />
            <rect x={-170} y={-4} width={340} height={88} rx={6} fill="#fffaf0" stroke="#d9402f" strokeWidth={7} />
            <text x={0} y={35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#d9402f">
              NOT YOUR
            </text>
            <text x={0} y={70} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#d9402f">
              BUSINESS
            </text>
          </g>
        )}
        {t > dn && t < dn + 1.4 && <Sparks t={t} n={16} x={1110} y={420} w={360} h={220} r={22} c="#ffe48a" />}
        <Poof t={t} a={dn + 0.1} x={1290} y={560} r={150} n={12} c="#fff3c8" />
      </Layer>
      <Pop t={t} a={lis + 0.1} x={960} y={150} s={110} c={GOLD}>
        they listened
      </Pop>
    </g>
  );
};

/* 10  And the court ordered that those prisoners be set free ... walked out through the gate. */
const TOWNS: [number, number][] = [[77.2, 28.6], [72.8, 19], [88.4, 22.6], [80.3, 13.1], [85.1, 25.6], [77.6, 13], [78.5, 17.4], [75.8, 26.9], [80.9, 26.8], [77.4, 23.3], [91.7, 26.1], [72.6, 23], [79.1, 21.1], [85.8, 20.3], [76.8, 30.7], [76.9, 8.9], [74.8, 34.1], [83.3, 17.7]];
const ROAD: [number, number][] = [[250, 905], [560, 900], [860, 860], [1080, 790], [1260, 720], [1420, 672]];
const roadAt = (q: number): [number, number] => {
  const f = cl(q) * (ROAD.length - 1),
    i = Math.min(ROAD.length - 2, Math.floor(f)),
    u = f - i;
  return [mix(ROAD[i][0], ROAD[i + 1][0], u), mix(ROAD[i][1], ROAD[i + 1][1], u)];
};
const S10: React.FC<T> = ({t}) => {
  const ord = wd(10, 'ordered'),
    free = wd(10, 'free'),
    th = wd(10, 'Then'),
    whole = wd(10, 'whole'),
    fo = wd(10, 'forty'),
    ppl = wd(10, 'people'),
    walk = wd(10, 'walked');
  const shot = t < free - 0.45 ? 0 : t < th - 0.1 ? 1 : 2;
  const v0 = fly(t, [[L(10) - 0.4, 1150, 640, 1.35], [ord + 0.3, 1180, 660, 1.5], [free - 0.45, 1050, 620, 1.6]]);
  const v1 = knock(fly(t, [[free - 0.45, 960, 640, 1.2], [th, 960, 620, 1.05]]), t, free, 10);
  const v2 = fly(t, [[th - 0.1, 960, 200, 1.0], [whole + 0.6, 960, 230, 1.02], [fo - 0.4, 900, 560, 1.06], [walk, 820, 700, 1.15], [LE(10) + 0.6, 760, 720, 1.2]]);
  const sc = pr(t, ord - 0.1, free - 0.45, ei),
    open = pr(t, free - 0.25, free + 0.6, eio),
    count = pr(t, fo - 0.2, ppl + 0.3, (x) => 1 - Math.pow(1 - x, 2.2)) * 40000;
  return (
    <g>
      <Paint />
      {shot === 0 && (
        <g>
          <Place id="courtroom" v={v0} d={0.7}>
            <Shafts t={t} x={1700} y={40} a={30} n={3} len={1200} o={0.2} w={70} />
          </Place>
          <Motes t={t} n={34} c="#fff3c8" o={0.6} />
          <Layer v={v0}>
            <Her t={t} id="listen" x={1420} y={1110} gh={800} mood="calm" lx={-0.4} ly={0.7} />
            {/* the order flies from the bench, straight at us */}
            <g transform={`translate(${mix(960, 1000, sc)} ${mix(600, 560, sc)}) scale(${mix(0.3, 7, sc * sc)}) rotate(${sn(t, 1.5) * 4})`}>
              <rect x={-80} y={-50} width={160} height={100} fill="url(#pScroll)" stroke={INK} strokeWidth={3} />
              {[0, 1, 2].map((i) => (
                <path key={i} d={`M-60 ${-26 + i * 18}H${i === 2 ? 10 : 60}`} stroke="#b89a6a" strokeWidth={3} />
              ))}
              <circle cx={44} cy={28} r={16} fill="url(#pRed)" stroke={INK} strokeWidth={2} />
              <Txt x={-14} y={36} s={16} c={NAVY}>
                SET FREE
              </Txt>
            </g>
          </Layer>
        </g>
      )}
      {shot === 1 && (
        <Yard t={t} v={v1} open={open} sun={0.5}>
          {SITTERS.map(([x, k, s], i) => {
            const go = pr(t, free + 0.1 + i * 0.05, th, lin);
            const tx = mix(x, 960, go);
            return <Folk key={i} t={t} x={tx} y={900 - go * 20} h={200} k={k} col={mix(0.3, 1, go)} walk={go > 0 ? 1 : 0} mood="joy" seed={s} flip={x > 960} />;
          })}
          <Poof t={t} a={free + 0.2} x={960} y={890} r={170} n={12} c="#f3dfb8" />
        </Yard>
      )}
      {shot === 2 && (
        <g>
          <Place id="openroad" v={v2} d={0.5}>
            {/* the whole country, drawn in light across the morning sky */}
            <g transform={`translate(${1150 - 414 * 0.42} ${110}) scale(0.42)`} opacity={pr(t, th, th + 0.6) * (1 - pr(t, fo, fo + 1.0) * 0.55)}>
              <path d={INDIA} fill="#fff6d8" fillOpacity={0.35} stroke="#e8a830" strokeWidth={5} strokeLinejoin="round" />
              {TOWNS.map(([lo, la], i) => {
                const [x, y] = mapXY(lo, la);
                const p = popIn(t, whole - 0.5 + i * 0.07);
                return (
                  <g key={i} transform={`translate(${x} ${y}) scale(${p})`}>
                    <Glow x={0} y={0} r={36} c="#fff1a8" o={0.9} />
                    <circle r={9} fill={GOLD} stroke={INK} strokeWidth={3} />
                  </g>
                );
              })}
            </g>
          </Place>
          <Motes t={t} n={24} c="#fff6d0" o={0.5} />
          <Layer v={{...v2, z: 1 + (v2.z - 1) * 0.5, cx: 960 + (v2.cx - 960) * 0.5, cy: 540 + (v2.cy - 540) * 0.5}}>
            {/* the walk out: everyone in colour now, all the way to the village */}
            {[...Array(36)].map((_, i) => {
              const q = (t - th + 0.4) * 0.13 - i * 0.026;
              if (q < 0 || q > 1) return null;
              const [x, y] = roadAt(q),
                h = mix(210, 60, q);
              return <Folk key={i} t={t} x={x + (i % 3 - 1) * h * 0.3} y={y + (i % 3 - 1) * 6} h={h} k={i} col={1} walk={1} mood={i % 4 === 0 ? 'joy' : 'calm'} seed={i} />;
            })}
          </Layer>
          {t > fo - 0.25 && (
            <g transform={`translate(1460 ${200 + sn(t, 3) * 5}) scale(${popIn(t, fo - 0.25)})`}>
              <rect x={-250} y={-110} width={500} height={190} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={6} opacity={0.94} />
              <Txt x={0} y={-56} s={40} c="#9a6a2a">
                nearly
              </Txt>
              <Txt x={0} y={48} s={110} c={NAVY}>
                {fmt(Math.round(count / 100) * 100)}
              </Txt>
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* 11  That was the first public interest litigation. A PIL. It means you may knock on the court's door for people who cannot knock for themselves. */
const S11: React.FC<T> = ({t}) => {
  const pu = wd(11, 'public'),
    it = wd(11, 'interest'),
    li = wd(11, 'litigation'),
    pil = wd(11, 'PIL'),
    mn = wd(11, 'means') - 0.4,
    k1 = wd(11, 'knock'),
    cn = wd(11, 'cannot'),
    k2 = wd(11, 'knock', 2);
  const shot = t < mn ? 0 : 1;
  const v0 = fly(t, [[L(11) - 0.4, 760, 760, 1.3], [li, 900, 640, 1.18], [pil + 0.4, 960, 600, 1.12], [mn, 980, 620, 1.15]]);
  const v1 = knock(knock(fly(t, [[mn, 960, 700, 1.0], [k1, 900, 760, 1.12], [cn, 1100, 800, 1.06], [k2, 900, 760, 1.14], [LE(11) + 0.6, 900, 740, 1.18]]), t, k1 + 0.1, 8), t, k2 + 0.1, 8);
  const col = pr(t, pil - 0.1, pil + 0.5, eio);
  const W: [string, string, number][] = [['P', 'UBLIC', pu], ['I', 'NTEREST', it], ['L', 'ITIGATION', li]];
  const knockAt = (a: number) => [0, 0.28, 0.56].reduce((s, d) => s + Math.max(0, 1 - Math.abs(t - a - d) / 0.12), 0);
  return (
    <g>
      <Paint />
      {shot === 0 ? (
        <g>
          <Place id="court" v={v0} d={0.5} />
          <Motes t={t} n={26} c="#fff6d0" o={0.5} />
          <Layer v={v0}>
            <Her t={t} id="walk" x={mix(300, 760, pr(t, L(11) - 0.3, mn, lin))} y={1120} gh={600} mood="happy2" lx={0.7} ly={-0.3} />
          </Layer>
          {W.map(([a, rest, at0], i) => {
            const p = popIn(t, at0 - 0.05, 0.4),
              y0 = 130 + i * 110,
              x0 = 960,
              wl = (rest.length + 1) * 52,
              ix = mix(x0 - wl / 2 + 30, 960 + (i - 1) * 190, col),
              iy = mix(y0, 200, col);
            if (p <= 0) return null;
            return (
              <g key={i}>
                <g opacity={1 - col} transform={`translate(${x0 - wl / 2 + 64} ${y0}) scale(${p * (1 - col)} ${p})`}>
                  <text x={0} y={30} fontFamily={fontFamily} fontWeight={800} fontSize={88} fill="#ffffff" stroke={NAVY} strokeWidth={20} paintOrder="stroke" strokeLinejoin="round">
                    {rest}
                  </text>
                </g>
                <g transform={`translate(${ix} ${iy}) scale(${p * mix(1, 2.2, col)})`}>
                  <text x={0} y={32} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={88} fill={GOLD} stroke={NAVY} strokeWidth={20} paintOrder="stroke" strokeLinejoin="round">
                    {a}
                  </text>
                </g>
              </g>
            );
          })}
          {col > 0.9 && <Confetti t={t} a={pil + 0.4} x={960} y={200} n={40} v={900} life={2} />}
        </g>
      ) : (
        <Front t={t} v={v1} knock={Math.min(1, knockAt(k1) + knockAt(k2))}>
          {[k1, k2].map((a, j) =>
            [0, 0.28, 0.56].map((d, i) => {
              const q = (t - a - d) / 0.7;
              return q > 0 && q < 1 ? <circle key={j + '' + i} cx={960 + 70} cy={752} r={40 + q * 180} fill="none" stroke="#fff3c8" strokeWidth={10 * (1 - q)} opacity={1 - q} /> : null;
            }),
          )}
          {/* the people she knocks for, behind her */}
          {[[1240, 1], [1350, 4], [1460, 2], [1570, 6], [1680, 0], [1180, 7]].map(([x, k], i) => (
            <Folk key={i} t={t} x={x} y={1110} h={k === 4 || k === 7 ? 190 : 250} k={k} col={1} mood={t > cn && t < k2 ? 'up' : t > k2 ? 'joy' : 'calm'} seed={i} wave={t > cn && t < k2 && i % 2 ? 0.8 : 0} />
          ))}
          <Her t={t} id="back" x={780} y={1180} gh={820} />
        </Front>
      )}
      <Pop t={t} a={k1} b={cn - 0.1} x={1460} y={260} s={90} c="#ffffff" r={-6}>
        knock knock
      </Pop>
    </g>
  );
};

/* 12  And who knocks? People worried about a dirty river. About the Taj Mahal, turning yellow in bad air. About women, who wanted to be safe at work. */
const WATER = 'M440 600L1940 515L1940 1100L1060 1100L760 900L520 760Z';
const S12: React.FC<T> = ({t}) => {
  const wh = wd(12, 'who'),
    dr = wd(12, 'dirty'),
    rv = wd(12, 'river'),
    tj = wd(12, 'Taj') - 0.4,
    ye = wd(12, 'yellow'),
    air = wd(12, 'air'),
    wo = wd(12, 'women') - 0.3,
    safe = wd(12, 'safe');
  const shot = t < wo ? 0 : 1;
  const v0 = fly(t, [[L(12) - 0.4, 700, 700, 1.4], [dr, 820, 760, 1.35], [rv + 0.6, 1000, 700, 1.15], [tj, 1150, 600, 1.1], [ye, 1640, 380, 1.55], [air + 0.6, 1600, 400, 1.45], [wo, 1500, 420, 1.35]]);
  const v1 = fly(t, [[wo, 900, 820, 1.3], [safe, 1000, 700, 1.2], [LE(12) + 0.6, 1020, 680, 1.22]]);
  const sweep = mix(300, 2100, pr(t, rv + 0.1, rv + 1.6, eio)),
    smog = 1 - pr(t, air + 0.2, air + 1.2, eio);
  return (
    <g>
      <Paint />
      {shot === 0 ? (
        <g>
          <Place id="riverside" v={v0} d={0.7}>
            <clipPath id="c12w">
              <rect x={sweep} y={0} width={2400} height={1200} />
            </clipPath>
            <g clipPath="url(#c12w)">
              <path d={WATER} fill="#8a6a3a" opacity={0.55} />
              {[...Array(9)].map((_, i) => (
                <g key={i} transform={`translate(${700 + rnd(i) * 1100 + sn(t, 6, i * 0.1) * 30} ${640 + rnd(i * 3) * 380}) rotate(${sn(t, 3, i * 0.2) * 20})`}>
                  {i % 2 ? <rect x={-20} y={-8} width={40} height={16} rx={6} fill="#9fb8a0" stroke={INK} strokeWidth={3} /> : <path d="M-18 6Q-20 -14 0 -12Q20 -14 18 6Z" fill="#d8d0c0" stroke={INK} strokeWidth={3} />}
                </g>
              ))}
            </g>
            <Shimmer t={t} y0={560} y1={1080} x0={Math.min(sweep, 1900)} x1={1920} n={30} c="#ffffff" o={0} />
            {sweep < 2000 && sweep > 300 && <path d={`M${sweep} 520L${sweep - 30} 1100`} stroke="#ffffff" strokeWidth={24} opacity={0.6} />}
            {/* clean water sparkles behind the sweep */}
            <clipPath id="c12c">
              <rect x={0} y={0} width={sweep} height={1200} />
            </clipPath>
            <g clipPath="url(#c12c)">
              <Shimmer t={t} y0={560} y1={1060} x0={500} x1={1920} n={50} c="#ffffff" o={0.6} />
              {t > rv + 0.8 && [0, 1].map((i) => {
                const q = ((t - rv - 0.8 - i * 0.6) % 1.6) / 1.0;
                return q > 0 && q < 1 ? (
                  <g key={i} transform={`translate(${900 + i * 360 + q * 120} ${800 - Math.sin(q * Math.PI) * 120}) rotate(${q * 120 - 60})`}>
                    <path d="M-24 0Q0 -16 24 0Q0 16 -24 0ZM24 0L38 -12V12Z" fill="#7fc8e8" stroke={INK} strokeWidth={3} />
                  </g>
                ) : null;
              })}
            </g>
            {/* bad air, and the marble turned yellow */}
            <radialGradient id="g12y">
              <stop offset="0.35" stopColor="#e0b040" />
              <stop offset="1" stopColor="#e0b040" stopOpacity={0} />
            </radialGradient>
            <ellipse cx={1790} cy={330} rx={230} ry={170} fill="url(#g12y)" opacity={0.6 * smog} style={{mixBlendMode: 'multiply'}} />
            {[...Array(14)].map((_, i) => (
              <ellipse key={i} cx={1500 + rnd(i) * 500 + sn(t, 5, i * 0.1) * 30 + (1 - smog) * (500 + rnd(i * 7) * 300)} cy={200 + rnd(i * 3) * 200} rx={60 + rnd(i * 5) * 60} ry={26 + rnd(i * 2) * 20} fill="#c8b48c" opacity={0.28 * smog} />
            ))}
            {smog < 1 && <Glow x={1790} y={280} r={240} c="#ffffff" o={(1 - smog) * 0.6} />}
            {/* people on the ghat who worried, and knocked */}
            {[[230, 0], [330, 6], [130, 3]].map(([x, k], i) => (
              <Folk key={i} t={t} x={x} y={640 + i * 6} h={150} k={k} col={1} mood={t > rv + 0.8 ? 'joy' : 'wait'} seed={i} flip />
            ))}
          </Place>
          <Motes t={t} n={24} c="#fff6d0" o={0.5} />
          <Point t={t} a={tj + 0.4} b={wo - 0.1} x={proj(held(v0, 0.7), 1790, 240)[0]} y={proj(held(v0, 0.7), 1790, 240)[1]} dx={-280} dy={-60} s={40}>
            Taj Mahal
          </Point>
        </g>
      ) : (
        <g>
          <Place id="staircase" v={v1} d={0.7}>
            <Sign t={t} x={STEP[1][0]} y={STEP[1][1] - 40} p={popIn(t, wo + 0.2)} text="OFFICE" c="#bfe8f5" />
          </Place>
          <Motes t={t} n={26} c="#fff6d0" o={0.5} />
          <Layer v={v1}>
            {[1, 4, 6].map((k, i) => {
              const q = pr(t, wo + i * 0.25, LE(12) + 1, lin) * 0.5;
              const x = mix(700 + i * 120, 1150, q),
                y = mix(1000, 600, q);
              return (
                <g key={i}>
                  <Folk t={t} x={x} y={y} h={mix(220, 150, q)} k={k} col={1} walk={1} mood={t > safe ? 'joy' : 'calm'} seed={i} />
                </g>
              );
            })}
            {/* a shield of light over the way to work */}
            <g opacity={pr(t, safe - 0.3, safe + 0.3)}>
              <path d="M640 1010Q640 520 1000 520Q1360 520 1360 760" fill="#dff6ff" opacity={0.25} />
              <path d="M640 1010Q640 520 1000 520Q1360 520 1360 760" stroke="#ffffff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.9} />
              <Sparks t={t} n={10} x={700} y={500} w={600} h={300} r={18} c="#dff6ff" />
            </g>
          </Layer>
        </g>
      )}
    </g>
  );
};

/* 13  It is not magic. The courts are slow, and millions of cases are still waiting. But the door is there. And it does not ask how important you are. */
const S13: React.FC<T> = ({t}) => {
  const mg = wd(13, 'magic'),
    sl = wd(13, 'slow'),
    mi = wd(13, 'millions'),
    bt = wd(13, 'But') - 0.3,
    dr = wd(13, 'door'),
    imp = wd(13, 'important');
  const shot = t < bt ? 0 : 1;
  const v0 = fly(t, [[L(13) - 0.4, 960, 660, 1.3], [sl, 980, 680, 1.25], [mi + 0.3, 960, 520, 1.1], [bt, 960, 460, 1.06]]);
  const v1 = fly(t, [[bt, 960, 780, 1.25], [dr + 0.4, 960, 760, 1.1], [imp, 1000, 760, 1.12], [LE(13) + 0.6, 980, 740, 1.15]]);
  const grow = pr(t, sl - 0.3, bt, (x) => 1 - Math.pow(1 - x, 2)) * 22;
  const open = pr(t, dr - 0.2, dr + 0.6, eio);
  return (
    <g>
      <Paint />
      {shot === 0 ? (
        <g>
          <Place id="courtroom" v={v0} d={0.7}>
            <Files x={700} y={880} n={grow + 4} w={150} seed={1} />
            <Files x={1230} y={880} n={grow * 0.9 + 3} w={150} seed={2} />
            <Files x={420} y={1000} n={grow * 0.7 + 2} w={170} seed={3} />
            <Files x={1500} y={1000} n={grow * 0.8 + 2} w={170} seed={4} />
            <Calendar t={t} x={1500} y={330} w={110} n={(t - L(13)) * 2.2} y0={2024} />
          </Place>
          <Motes t={t} n={34} c="#fff3c8" o={0.6} />
          <Layer v={v0}>
            {/* a puff of magic that comes to nothing */}
            {t < sl && <Sparks t={t} n={14} x={760} y={420} w={400} h={260} r={24} c="#ffd0f0" />}
            <Poof t={t} a={mg + 0.1} x={960} y={560} r={150} n={12} c="#e9e2f2" />
            <Her t={t} id="listen" x={1640} y={1130} gh={760} mood="calm" lx={-0.5} ly={0.6} />
          </Layer>
          <Pop t={t} a={mi} x={960} y={150} s={96} c="#ffffff">
            millions waiting
          </Pop>
        </g>
      ) : (
        <Front t={t} v={v1} open={open}>
          {/* everyone goes through the same door, the same size */}
          {[0, 2, 4, 5, 3, 7, 1].map((k, i) => {
            const a = dr + 0.3 + i * 0.5,
              q = pr(t, a, a + 2.0, lin);
            if (t < a - 0.6) return null;
            const x = mix(1500 - i * 40, 960, q),
              y = mix(1150, 1020, q);
            return <Folk key={i} t={t} x={x} y={y} h={mix(230, 150, q) * (k === 4 || k === 7 ? 0.9 : 1)} k={k} col={1} walk={q < 1 ? 1 : 0} mood="joy" seed={i} o={1 - pr(t, a + 1.7, a + 2.0)} flip />;
          })}
          {/* a child gives the door its first push */}
          <Folk t={t} x={mix(1240, 1080, pr(t, bt, dr, eo))} y={1040} h={150} k={7} col={1} walk={t < dr ? 1 : 0} mood="joy" seed={9} wave={pr(t, dr - 0.3, dr)} flip o={1 - pr(t, dr + 0.8, dr + 1.2)} />
        </Front>
      )}
    </g>
  );
};

/* 14  It all began on an ordinary morning, with a newspaper. Somebody read about strangers, and decided that it was her business. */
const S14: React.FC<T> = ({t}) => {
  const np = wd(14, 'newspaper'),
    rd = wd(14, 'read'),
    st = wd(14, 'strangers'),
    dec = wd(14, 'decided'),
    bus = wd(14, 'business');
  const up = t > dec - 0.1;
  const v = fly(t, [
    [L(14) - 0.4, 1300, 700, 1.02],
    [np, 1000, 720, 1.06],
    [rd, 640, 700, 1.3],
    [dec - 0.2, 560, 560, 1.35],
    [bus, 540, 540, 1.3],
    [bus + 1.2, 440, 500, 1.25],
    [LE(14) + 4, 300, 420, 1.35],
  ]);
  const fold = pr(t, bus + 0.1, bus + 0.8, eio),
    flyq = pr(t, bus + 0.8, bus + 4.5, (x) => x),
    bx = mix(660, 120, flyq) + Math.sin(flyq * 9) * 30,
    by = mix(960, 260, flyq) - Math.sin(flyq * Math.PI) * 200;
  return (
    <g>
      <Paint />
      <Study t={t} v={v} sun={0.6 + pr(t, L(14), 179, lin) * 0.4}>
        <Layer v={v}>
          <ReadChair x={HX} y={HY} gh={HG} />
          {up && <Paper t={t} x={660} y={1000} w={200} fold={fold} sy={0.55} a={-6} o={1 - pr(t, bus + 0.7, bus + 0.85)} />}
          {up ? (
            <Her t={t} id="stand" x={HX + 60} y={HY + 6} gh={HG * 1.06} mood="happy2" lx={0.3} ly={-0.1} a={-(1 - pr(t, dec - 0.1, dec + 0.4, back)) * 3} />
          ) : (
            <Her t={t} id="read" x={HX} y={HY} gh={HG} mood={t > st ? 'worry' : 'calm'} lx={0.5} ly={0.7} />
          )}
          {/* the strangers from the page, out in the morning air */}
          {t > rd && (
            <g>
              {[0, 1, 2, 3].map((i) => {
                const q = pr(t, rd + i * 0.15, rd + 1.2 + i * 0.15, eo);
                return <Folk key={i} t={t} x={720 + i * 70} y={mix(880, 800 - (i % 2) * 30, q)} h={90 * q} k={i * 2 + 1} col={t > dec ? pr(t, dec, dec + 0.6) : 0.25} mood={t > dec ? 'joy' : 'wait'} seed={i} />;
              })}
            </g>
          )}
          {flyq > 0 && <Bird x={bx} y={by} s={1.3 - flyq * 0.4} flap={t * 14} a={-20} />}
          <Poof t={t} a={bus + 0.75} x={660} y={990} r={90} n={10} c="#fffaf0" />
        </Layer>
      </Study>
      <Recap
        t={t}
        a={LE(14) + 2.6}
        rows={[
          'Legislature makes laws, executive carries them out.',
          'The judiciary decides, and takes no orders.',
          'Courts can cancel a law that breaks the Constitution.',
          'Fundamental rights: you may go to the Supreme Court.',
          'A PIL: going to court for people who cannot.',
        ]}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#ffe48a', 960, 450]},
  {C: S4, k: 'dis'},
  {C: S5, from: ['#fff6d0', 1400, 500]},
  {C: S6, k: 'zoom'},
  {C: S7, from: ['#ffe48a', 960, 300]},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#fff3c8', 960, 600]},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#ffffff', 960, 500]},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#fff6d0', 960, 500]},
  {C: S14, k: 'dis'},
];
