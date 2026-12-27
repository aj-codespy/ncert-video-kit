// "Who Is Hiding in This Sentence?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Motes, Pic, Rays, Shimmer, Sparks, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {ATE, Arm, BY, Balloon, Bang, Block, Bunting, CAKE, Cake, Candle, Cat, Curtain, Dust, EATEN, Fork, Gap, INK, Lantern, Leaves, Mango, Pen, Plate, Pn, SOMEBODY, Sentence, Set, Shaft, Sign, Smoke, Step, TableTop, Tick, Twinkle, WAS, bw, hand, land, lay, layC, part, popIn, talk, type Part} from './cast';

type T = {t: number};
/** which shot is on: the number of the last cut that has passed */
const shot = (t: number, cuts: number[]) => cuts.reduce((n, c, i) => (t >= c ? i + 1 : n), 0);

/* ------------------------------------------------ the dining room: people stand behind the table, things stand on it ------------------------------------------------ */
const Dining: React.FC<{v: View; blur?: boolean; back?: any; children?: any}> = ({v, blur, back: b, children}) => (
  <Set id="dining" v={v} blur={blur}>
    {!blur && <Bunting t={v.cx / 90} x0={556} x1={1640} y={176} n={15} sag={34} s={0.9} />}
    {b}
    <TableTop blur={blur} />
    {children}
  </Set>
);
/** Nani's height in the dining room, and where the feet are */
const DH = 770,
  DY = 1016;
const TW: Part = part('THE WINDOW', 'thing'),
  OPENED = part('OPENED', 'verb'),
  ACAT = part('A CAT', 'thing'),
  SEEN = part('SEEN', 'verb');

/* 0  The cake was eaten. It is a perfectly good sentence. It is also a very good hiding place. Who is hiding in it? */
const S0: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(0, x, n),
    s = 96,
    ps = [CAKE, WAS, EATEN],
    at = [w('cake') + 0.05, w('was') + 0.1, w('eaten') + 0.12],
    l = lay(ps, s, 240),
    y = 968;
  const near = shot(t, [w('good', 2) - 1.25]) === 1;
  if (near) {
    const S = 134,
      c = lay([CAKE, WAS, EATEN], S, -436),
      Y = 1000,
      hx = c.end + 18 + 150,
      v = fly(t, [[w('good', 2) - 1.3, 968, 760, 1.42], [w('hiding') - 0.1, 1312, 760, 1.42], [w('who') - 0.3, 1306, 770, 1.42], [w('hiding', 2) + 0.3, 1300, 770, 1.44], [L(1) + 0.5, 1300, 770, 1.45]]),
      out = pr(t, w('who') - 0.1, w('who') + 0.35, back),
      duck = pr(t, w('hiding', 2) + 0.12, w('hiding', 2) + 0.42, ei),
      peek = cl(pr(t, w('place') + 0.1, w('place') + 0.5, back) * 0.5 + out * 0.5) * (1 - duck),
      off = pr(t, w('hiding', 2) + 0.35, w('hiding', 2) + 0.6);
    return (
      <Dining v={v} blur>
        <Gap t={t} x={hx} y={Y} w={290} s={S} mark="" o={pr(t, w('hiding') - 0.3, w('hiding') + 0.1)} pulse={1} />
        {peek > 0.02 && (
          <Block t={t} w="?" k="doer" x={c.c[2] + 120 + out * (1 - duck) * 196} y={Y - 8 - peek * 2 * 62 * (1 - out)} s={S * 0.98} step={out > 0.02 && out < 0.98 ? t * 4 : undefined} mood={out > 0.5 ? 'shock' : 'sly'} lx={t < w('who') ? 0.8 : sn(t, 0.7)} ly={0.1} a={out > 0.5 ? 4 : 8} />
        )}
        {[CAKE, WAS, EATEN].map((p, i) => (
          <Block key={i} t={t} w={p.w} k={p.k} x={c.c[i] - (i < 2 ? 130 * pr(t, w('good', 2) - 0.4, w('hiding') - 0.1) : 0)} y={Y} s={S} seed={i} mood={off > 0.5 ? 'worry' : peek > 0.1 && i === 2 ? 'worry' : 'calm'} lx={off > 0.5 ? -0.9 : 0.85} ly={off > 0.5 ? -0.8 : -0.1} />
        ))}
        {peek > 0.3 && duck < 0.1 && out < 0.5 && (
          <g fill="#ff9d90" stroke={INK} strokeWidth={5}>
            {[0, 1, 2].map((i) => (
              <rect key={i} x={c.c[2] + 180 + i * 24} y={Y - S * 1.72 - 34} width={22} height={34} rx={11} />
            ))}
          </g>
        )}
        <Motes t={t} n={10} c="#fff6d8" o={0.5} r={4} />
      </Dining>
    );
  }
  const v = knock(knock(knock(fly(t, [[0, 560, 860, 1.62], [at[0] - 0.05, 600, 840, 1.5], [at[2] + 0.1, 900, 740, 1.27], [5, 930, 700, 1.2]]), t, at[0], 13), t, at[1], 8), t, at[2], 11);
  return (
    <Dining v={v}>
      {[[1500, 420, '#ffd044', 0], [1580, 340, '#f0a5b4', 0.4], [1430, 330, '#7ad2f3', 0.7]].map(([x, yy, c, q]) => (
        <Balloon key={x as number} t={t} x={x as number} y={(yy as number) + 20} r={58} c={c as string} seed={q as number} lean={0.12 * sn(t, 2.6, q as number) + 0.3 * Math.exp(-3 * Math.max(0, t - at[2])) * (t > at[2] ? 1 : 0)} />
      ))}
      <Plate t={t} x={l.c[0]} y={y - 6} s={1.62} a={t < at[0] ? sn(t, 0.55) * 1.6 * Math.exp(-t) : 5 * Math.exp(-6 * (t - at[0])) * Math.sin((t - at[0]) * 26)} hop={t < at[0] ? cl((t - 0.05) / 0.5) : cl((t - at[0]) / 0.6)} />
      <Sentence
        t={t}
        ps={ps}
        s={s}
        x0={240}
        y={y}
        at={at}
        dot={at[2] + 0.35}
        each={(i) => ({
          shine: cl((t - w('good') - i * 0.1) / 0.5),
          mood: t > w('good') && t < w('good') + 1.1 ? 'happy' : 'calm',
          lx: t < 2.6 ? 0 : 0.5,
          a: t > w('good') && t < w('good') + 0.6 ? -2 * Math.sin((t - w('good')) * 14) : 0,
        })}
      />
      {ps.map((p, i) => (
        <Dust key={i} t={t} a={at[i]} x={l.c[i]} y={y} w={bw(p.w, s)} />
      ))}
      <Tick t={t} a={w('good') + 0.1} x={l.end + 130} y={y - 92} s={84} />
    </Dining>
  );
};

/* 1  Sunday, four o'clock, a white house by a lake ... three grandchildren with very clean hands. */
const HouseBush: React.FC = () => (
  <g>
    <clipPath id="bush">
      <path d="M1030 800V712Q1036 680 1062 668Q1080 644 1118 643Q1160 646 1178 672Q1200 694 1196 730L1190 800Z" />
    </clipPath>
    <g clipPath="url(#bush)">
      <Pic id="house" x={-96} y={-54} w={2112} />
    </g>
  </g>
);
const GhostCake: React.FC<{t: number; x: number; y: number; o: number}> = ({t, x, y, o}) => (
  <g transform={`translate(${x} ${y})`} opacity={o} fill="#fff" fillOpacity={0.5} stroke="#d59a3c" strokeWidth={6} strokeDasharray="20 13" strokeDashoffset={-t * 30} strokeLinejoin="round">
    <path d="M-150 0V-96Q0 -128 150 -96V0Q0 28 -150 0Z" />
    <path d="M-98 -106V-186Q0 -210 98 -186V-106Q0 -126 -98 -106Z" />
  </g>
);
const S1: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(1, x, n),
    n = shot(t, [w('cake') - 0.45, w('now') - 0.05, w('three') - 0.2, w('very') - 0.1]);
  if (n === 0) {
    const v = fly(t, [[L(1) - 0.4, 1420, 600, 1.42], [w('white'), 900, 560, 1.12], [w('cake'), 760, 560, 1.06]]),
      up = pr(t, w('house') + 0.1, w('house') + 0.45, back) - pr(t, w('lake') + 0.25, w('lake') + 0.5, ei);
    return (
      <g>
        <Set id="house" v={v}>
          <Shimmer t={t} y0={690} y1={800} x0={1250} x1={1900} n={20} />
          <Bunting t={t} x0={262} x1={744} y={428} y1={510} n={11} sag={26} s={0.72} />
          {[[770, 470, '#7ad2f3', 0], [716, 440, '#fffaf0', 0.3], [812, 520, '#ffd044', 0.6]].map(([x, y, c, q]) => (
            <Balloon key={x as number} t={t} x={x as number} y={(y as number) + 100} r={33} c={c as string} seed={q as number} lean={0.15 + 0.1 * sn(t, 3)} />
          ))}
          {up > 0.02 && <Block t={t} w="?" k="doer" x={1118} y={820 - up * 92} s={62} legs={false} mood="sly" lx={-0.9} ly={0.1} />}
          <HouseBush />
          <Leaves t={t} n={7} x0={-100} x1={2020} y0={250} y1={820} v={170} />
        </Set>
      </g>
    );
  }
  const px = 900,
    py = 952,
    v =
      n === 1
        ? fly(t, [[w('cake') - 0.5, 900, 760, 1.28], [w('now'), 900, 800, 1.5]])
        : n === 2
          ? fly(t, [[w('now') - 0.1, 900, 830, 1.5], [w('crumbs') + 0.8, 940, 840, 1.5]])
          : n === 3
            ? fly(t, [[w('three') - 0.2, 940, 640, 1.12], [w('very'), 960, 640, 1.2]])
            : fly(t, [[w('very') - 0.1, 1090, 606, 1.18], [L(2) + 0.6, 1130, 610, 1.24]]);
  const lit = t < w('birthday') + 0.4,
    fall = pr(t, w('now') - 0.05, w('now') + 0.35, ei),
    kid = (i: number) => (1 - pr(t, w('three') + [0, 0.42, 0.75][i], w('three') + [0.45, 0.85, 1.15][i], back)) * 620,
    show = n === 4,
    look = (n === 4 ? -0.1 : 0) + 0;
  return (
    <Dining
      v={v}
      back={
        n > 2 && (
          <g>
            <Pn t={t} id="boyprim" x={620} y={DY + kid(0)} gh={DH} mood="prim" lx={0.6} ly={-0.5} seed={0.2} />
            <Pn t={t} id="girlsorry" x={920} y={DY + kid(1)} gh={DH} mood="guilty" lx={-0.3 + look} ly={0.6} seed={0.8} />
            <Pn t={t} id="tinyclean" x={1210} y={DY + kid(2)} gh={DH} mood={show ? 'smile' : 'calm'} lx={0} ly={0} seed={1.4} a={show ? sn(t, 1.2) * 1.4 : 0} />
          </g>
        )
      }
    >
      <g transform={n < 3 ? `translate(${px} ${py + 16}) scale(1.34) translate(${-px} ${-py})` : undefined}>
      {n < 3 && <GhostCake t={t} x={px} y={py - 16} o={cl(pr(t, w('cake') - 0.2, w('cake') + 0.2) - pr(t, w('now'), w('now') + 0.4)) * 0.95} />}
      <Plate t={t} x={n > 2 ? 700 : px} y={n > 2 ? 966 : py} s={n > 2 ? 0.9 : 1.15} forks={3} hop={n === 2 ? cl((t - w('crumbs')) / 0.6) : 0} a={n === 2 ? sn(t, 0.4) * 2 * cl(1 - (t - w('plate')) * 1.6) * (t > w('plate') ? 1 : 0) : 0} />
      {n < 3 &&
        ['7', '0'].map((c, i) => {
          const a = popIn(t, w("nani's") + 0.2 + i * 0.22);
          return a > 0 ? (
            <Candle key={c} t={t} n={c} s={118 * Math.min(1, a)} x={px + (i ? 46 : -46) + fall * (i ? 60 : -190)} y={mix(py - 206 - (1 - Math.min(1, a)) * 60, py + (i ? 74 : 34), fall)} a={fall * (i ? 82 : -84)} lit={lit} smoke={lit ? undefined : cl(1.3 - (t - w('now')) * 0.5)} />
          ) : null;
        })}
      {n === 2 && <Twinkle t={t} a={w('plate')} x={px + 150} y={py - 26} r={40} />}
      </g>
      {n > 2 && <Cat t={t} x={1500} y={962} s={1.12} lx={-0.6} mood={show && t > w('clean') ? 'proud' : 'calm'} paw={show ? pr(t, w('clean') + 0.1, w('clean') + 0.45, back) : 0} />}
      {n > 2 && ['boyprim', 'girlsorry', 'tinyclean'].map((k, i) => <Dust key={k} t={t} a={w('three') + [0.2, 0.62, 0.95][i]} x={[620, 920, 1210][i]} y={900} w={90} />)}
      {show &&
        [[58, 250], [478, 250]].map(([hx, hy], i) => {
          const [x, y] = hand('tinyclean', 1210, DY, DH, hx, hy);
          return <Twinkle key={i} t={t} a={w('clean') - 0.1 + i * 0.35} x={x} y={y - 6} r={46} d={0.9} />;
        })}
    </Dining>
  );
};

/* 2  "What happened here?" asks Nani ... "The cake was eaten," he says. "The window was opened. A cat was seen." */
const S2: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(2, x, n),
    n = shot(t, [w('asks') + 0.55, w('cake') - 0.42, w('window') - 0.4, w('cat') - 0.5]);
  const cough = t > w('throat') - 0.35 && t < w('throat') + 0.35 ? Math.sin((t - w('throat')) * 40) * 3 : 0,
    v =
      n === 0
        ? fly(t, [[L(2) - 0.4, 760, 610, 1.16], [w('asks') + 0.6, 850, 610, 1.24]])
        : n === 1
          ? knock(fly(t, [[w('oldest') - 0.6, 960, 550, 1.36], [w('cake') - 0.4, 960, 500, 1.5]]), t, w('throat'), 6)
          : n === 2
            ? fly(t, [[w('cake') - 0.4, 960, 640, 1.18], [w('window') - 0.4, 960, 640, 1.1]])
            : n === 3
              ? fly(t, [[w('window') - 0.4, 1000, 640, 1.13], [w('cat') - 0.4, 980, 640, 1.08]])
              : fly(t, [[w('cat') - 0.5, 900, 630, 1.12], [w('seen') + 0.2, 870, 622, 1.16], [L(3) + 0.5, 850, 616, 1.2]]);
  const row = [CAKE, WAS, EATEN],
    rw = [TW, WAS, OPENED],
    rc = [ACAT, WAS, SEEN],
    open = pr(t, w('opened') - 0.1, w('opened') + 0.5, back);
  const naniX = mix(200, 480, pr(t, L(2) - 0.6, w('here'), eo));
  return (
    <Dining
      v={v}
      back={
        n === 0 ? (
          <g>
            <Pn t={t} id="naniask" x={naniX} y={DY} gh={DH} walk={t < w('here') - 0.3 ? t * 3 : undefined} mood={t > w('asks') ? 'stern' : 'calm'} lx={0.8} ly={0.25} say={talk(t, w('what'), w('here') + 0.45)} seed={0.5} />
            <Pn t={t} id="boyprim" x={870} y={DY} gh={DH} mood="prim" lx={-0.3} ly={-0.7} seed={0.2} />
            <Pn t={t} id="girlsorry" x={1100} y={DY} gh={DH} mood="worry" lx={-0.9} seed={0.8} />
            <Pn t={t} id="tinyclean" x={1370} y={DY} gh={DH} mood="calm" lx={-0.9} ly={-0.3} seed={1.4} />
          </g>
        ) : n === 1 ? (
          <g>
            <Pn t={t} id="girlsorry" x={1240} y={DY} gh={DH} mood="guilty" lx={-0.9} seed={0.8} />
            <Pn t={t} id="boyprim" x={940} y={DY - Math.abs(cough)} gh={DH} a={cough * 0.7} puff={t > w('clears') ? pr(t, w('throat') + 0.35, w('good')) : 0} mood={t > w('clears') && t < w('good') - 0.2 ? 'stern' : 'prim'} shut={t > w('good') ? 1 : 0} ly={-0.6} seed={0.2} say={cough ? 0.6 : 0} />
          </g>
        ) : (
          <g>
            {n < 4 && <Pn t={t} id={n === 3 ? 'boypoint' : 'boyprim'} x={n === 3 ? 1080 : 960} y={DY} gh={DH} mood={n === 3 ? 'calm' : 'prim'} lx={n === 3 ? 0.9 : 0.1} ly={-0.1} say={talk(t, w('cake') - 0.2, w('eaten') + 0.4) + talk(t, w('window') - 0.2, w('opened') + 0.4)} seed={0.2} />}
            {n < 4 && <Pn t={t} id="girlsorry" x={n === 3 ? 700 : 1330} y={DY} gh={DH} mood="worry" lx={n === 3 ? 0.9 : -0.9} seed={0.8} />}
            {n === 2 && <Pn t={t} id="naniask" x={560} y={DY} gh={DH} mood="stern" lx={0.7} ly={0.6} seed={0.5} />}
            {n === 4 && <Pn t={t} id="boyprim" x={620} y={DY} gh={DH} mood="prim" lx={0.8} ly={0.4} say={talk(t, w('cat') - 0.2, w('seen') + 0.3)} seed={0.2} />}
            {n === 4 && <Pn t={t} id="girlsorry" x={940} y={DY} gh={DH} mood="worry" lx={-0.6} ly={0.8} seed={0.8} />}
          </g>
        )
      }
    >
      {n < 2 && <Plate t={t} x={900} y={960} s={0.95} forks={3} />}
      {n === 1 && (
        <g>
          <Sign t={t} a={w('clears') + 0.05} b={w('good') - 0.25} x={690} y={318} s={62} r={-4}>
            Ahem.
          </Sign>
          {[[560, 520, '#7ad2f3', 0], [470, 570, '#ffd044', 0.5], [620, 600, '#f0a5b4', 0.8]].map(([x, y, c, q]) => (
            <Balloon key={x as number} t={t} x={x as number} y={y as number} r={52} c={c as string} seed={q as number} lean={-0.9 * (t > w('throat') ? Math.exp(-2.2 * (t - w('throat'))) * Math.cos((t - w('throat')) * 6) : 0)} />
          ))}
          <Rosette t={t} a={w('english') - 0.1} at={hand('boyprim', 940, DY, DH, 330, 420)} />
        </g>
      )}
      {n === 2 && <Sentence t={t} ps={row} s={98} cx={950} y={972} at={[w('cake') + 0.05, w('was') + 0.1, w('eaten') + 0.12]} from="left" each={(i) => ({mood: 'prim', lx: 0.3 * (i - 1)})} />}
      {n === 3 && (
        <g>
          <Sentence t={t} ps={rw} s={92} from="below" cx={970} y={976} at={[w('window') + 0.05, w('was', 2) + 0.08, w('opened') + 0.1]} each={() => ({mood: 'prim', lx: 0.8, ly: -0.6})} />
          {open > 0 && <Leaves t={t} n={12} x0={900} x1={1960} y0={250} y1={760} v={420} seed={4} />}
        </g>
      )}
      {n === 4 && (
        <g>
          <Shaft x={300} y={972} w={300} o={pr(t, w('seen') - 0.12, w('seen') + 0.05) * 0.95} from={120} top={-60} />
          <Cat t={t} x={300} y={964} s={1.15} mood={t > w('seen') - 0.05 ? 'wow' : 'calm'} lx={t > w('seen') ? 0 : 0.8} />
          <Bang t={t} a={w('seen')} x={300} y={850} r={120} c="#fff" />
          <Sentence t={t} ps={rc} s={100} from="below" x0={430} y={972} at={[w('cat') + 0.05, w('was', 3) + 0.08, w('seen') + 0.05]} each={(i) => ({mood: 'prim', lx: i === 0 ? -0.9 : 0.2})} />
        </g>
      )}
    </Dining>
  );
};
const Rosette: React.FC<{t: number; a: number; at: [number, number]}> = ({t, a, at}) => {
  const p = popIn(t, a, 0.45);
  return p <= 0 ? null : (
    <g transform={`translate(${at[0]} ${at[1]}) scale(${p * 1.05}) rotate(${sn(t, 1.5) * 4})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <path d="M-14 14L-22 62L-6 50L2 66L6 14ZM4 14L10 64L22 50L34 58L18 12Z" fill="#f0635a" />
      <path d={[...Array(12)].map((_, i) => `${i ? 'L' : 'M'}${Math.cos((i * Math.PI) / 6) * (i % 2 ? 30 : 38)} ${Math.sin((i * Math.PI) / 6) * (i % 2 ? 30 : 38)}`).join('') + 'Z'} fill="#ffd23a" />
      <circle r={22} fill="#fffaf0" />
      <text y={11} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill={INK} stroke="none">
        A
      </text>
    </g>
  );
};

/* 3  Nani taught English for forty years. She does not look at the window ... She looks at the grammar. */
const Books: React.FC<{t: number; x: number; y: number; n: number; a: number; d: number}> = ({t, x, y, n, a, d}) => (
  <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
    {[...Array(n)].map((_, i) => {
      const [up, sq] = land(t, a + i * d, 700);
      if (up > 5000) return null;
      const c = ['#8fc4e8', '#f7c9c4', '#cfe3b0', '#ffe39a', '#d9c6ea'][i % 5],
        X = x + (rnd(i * 5) - 0.5) * 34,
        Y = y - i * 36 - up;
      return (
        <g key={i} transform={`translate(${X} ${Y}) rotate(${(rnd(i * 3) - 0.5) * 2.4}) scale(${1 + sq * 0.3} ${1 - sq})`}>
          <rect x={-128} y={-33} width={256} height={33} rx={5} fill={c} />
          <path d="M-124 -8H122M-124 -15H122" stroke="#fffdf6" strokeWidth={5} />
          <rect x={-100} y={-31} width={84} height={13} rx={3} fill="#fffdf6" strokeWidth={2.4} />
          <path d="M70 -20l7 7l14 -15" fill="none" stroke="#e23f3f" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);
const S3: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(3, x, n),
    n = shot(t, [w('years') + 0.75, w('looks') - 0.3]);
  if (n === 0) {
    const v = fly(t, [[L(3) - 0.4, 600, 640, 1.18], [w('years') + 0.8, 690, 610, 1.24]]),
      tk = (i: number) => w('taught') + i * 0.5;
    return (
      <Set id="study" v={v}>
        <Pn t={t} id="nanilook" x={790} y={1046} gh={830} mood="calm" lx={-0.5} ly={0.8} flip seed={0.5} shadow />
        <Books t={t} x={500} y={792} n={11} a={L(3) - 0.5} d={0.17} />
        <g>
          <Books t={t} x={170} y={776} n={8} a={L(3) - 0.35} d={0.2} />
          <Tick t={t} a={tk(0)} x={240} y={810} s={26} />
          <Tick t={t} a={tk(1)} x={320} y={808} s={26} />
          <Tick t={t} a={tk(2)} x={372} y={800} s={20} />
        </g>
        <Pen x={318 + sn(t, 0.5) * 22 + (t - L(3)) * 14} y={806 - Math.abs(sn(t, 1)) * 14} s={0.95} a={24 + sn(t, 0.5) * 6} />
        <Sign t={t} a={w('forty')} x={1168} y={700} s={86} c="#fffaf0" fg="#c8423c" r={-2}>
          40 years
        </Sign>
      </Set>
    );
  }
  if (n === 1) {
    const go = pr(t, w('look') - 0.7, w('looks') - 0.2, (x) => x),
      nx = mix(330, 1560, go),
      v = fly(t, [[w('look') - 0.8, 620, 660, 1.3], [w('cat'), 1080, 660, 1.3], [w('looks'), 1240, 660, 1.3]]);
    return (
      <Dining v={v} back={<Pn t={t} id="nanilook" x={nx} y={DY} gh={DH} walk={t * 2.3} mood="prim" shut={0.25} lx={0.9} ly={-0.1} seed={0.5} />}>
        <Block t={t} w="THE WINDOW" k="thing" x={760} y={982} s={86} mood="worry" lx={cl((nx - 760) / 200, -1, 1)} ly={-0.8} arms={[null, [4.05, -1.9 + 0.35 * Math.sin(t * 13)]]} />
        <Cat t={t} x={1440} y={976} s={1.25} mood={t > w('cat') - 0.1 ? 'wow' : 'calm'} lx={cl((nx - 1440) / 150, -1, 1)} ly={-0.6} paw={t > w('cat') ? pr(t, w('cat'), w('cat') + 0.3) : 0} />
      </Dining>
    );
  }
  const lean = pr(t, w('looks') - 0.3, w('grammar') + 0.1),
    v = fly(t, [[w('looks') - 0.35, 1010, 700, 1.28], [L(4) + 0.4, 960, 690, 1.52]]),
    s = 128,
    ex = 1130;
  return (
    <Dining v={v} blur back={<Pn t={t} id="nanilook" x={mix(560, 640, lean)} y={DY + 110 + lean * 60} gh={DH} a={lean * 5} mood="stern" lx={0.9} ly={0.5} seed={0.5} />}>
      <Block t={t} w="EATEN" k="verb" x={ex + 16 * lean} y={986} s={s} a={lean * 3 + (t > w('grammar') ? Math.sin(t * 44) * 0.5 : 0)} mood={t > w('grammar') - 0.2 ? 'worry' : 'calm'} lx={-0.9} ly={-0.6} />
      {[0, 1, 2].map((i) => {
        const p = ((t - w('looks')) * 0.9 + i * 0.37) % 1;
        return t > w('looks') + 0.3 ? <path key={i} transform={`translate(${ex + [-150, 170, 80][i]} ${760 + p * 90}) scale(${1.5 - p * 0.4})`} d="M0 -14Q11 2 0 9Q-11 2 0 -14Z" fill="#a9defa" stroke={INK} strokeWidth={2.6} opacity={Math.sin(p * Math.PI)} /> : null;
      })}
    </Dining>
  );
};

/* 4  In the active voice, the subject does the action. Somebody ate the cake. The doer stands right at the front, in full light, still holding the fork. */
const FY = 1004, // the front of the stage floor
  ST = 100; // the top of the subject's step above the floor
const S4: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(4, x, n),
    s = 104,
    ps = [SOMEBODY, ATE, CAKE],
    l = layC(ps, s, 960),
    at = [w('somebody') + 0.12, w('ate') + 0.08, w('cake') + 0.1],
    n = shot(t, [w('doer') - 0.12]),
    v = n
      ? fly(t, [[w('doer') - 0.2, 604, 720, 1.44], [w('light'), 604, 740, 1.5], [L(5) + 0.4, 600, 740, 1.55]])
      : knock(knock(fly(t, [[L(4) - 0.4, 960, 560, 1.08], [w('somebody') - 0.4, 960, 620, 1.1], [w('doer'), 960, 660, 1.18]]), t, at[0], 12), t, at[2], 12),
    roll = mix(-900, 0, pr(t, w('subject') - 0.45, w('subject') + 0.1, eo)),
    poke = t > at[2] + 0.1 && t < at[2] + 0.75 ? Math.sin((t - at[2] - 0.1) * 9.5) : 0,
    lit = pr(t, w('light') - 0.15, w('light') + 0.15);
  return (
    <Set id="stage" v={v}>
      <Shaft x={l.c[0]} y={FY - ST + 4} w={700} o={n ? 0.35 + 0.6 * lit : pr(t, at[0], at[0] + 0.3) * 0.5} from={-120} top={-60} />
      {!n && (
        <Sign t={t} a={w('active') - 0.05} x={960} y={330} s={96} c="#fffaf0">
          ACTIVE VOICE
        </Sign>
      )}
      <Step t={t} x={l.c[0] + roll} y={FY + 8} w={bw('SOMEBODY', s) + 20} on={pr(t, w('subject'), w('subject') + 0.2) * (n ? 0.6 : 1)} />
      <Sentence
        t={t}
        ps={ps}
        s={s}
        y={FY}
        at={at}
        dot={at[2] + 0.35}
        each={(i) =>
          i === 0
            ? {y: FY - ST - land(t, at[0])[0], mood: lit > 0.5 ? 'happy' : n ? 'smile' : 'brave', lx: poke > 0 ? 0.9 : 0.1, arms: [[-3.25, -1.3], n ? [3.4 + 0.12 * sn(t, 1.2) * lit, -2.4 + 0.12 * sn(t, 0.6)] : [3.5 + poke * 0.9, -1.75 + poke * 0.2]], fork: 1}
            : i === 1
              ? {a: poke * 5, mood: n ? 'calm' : 'brave', lx: n ? -0.9 : 0.6}
              : {mood: t > at[2] + 0.2 && !n ? 'shock' : 'calm', lx: -0.9, x: l.c[2] + poke * 12 + (n ? 260 : 0)}
        }
      />
      {ps.map((p, i) => (
        <Dust key={i} t={t} a={at[i]} x={l.c[i]} y={i ? FY : FY - ST} w={bw(p.w, s)} />
      ))}
      {n > 0 && (
        <g>
          <Sign t={t} a={w('doer')} x={l.c[0] - 40} y={620} s={66} c="#f0635a" fg="#fff">
            THE DOER
          </Sign>
          <Twinkle t={t} a={w('fork') - 0.1} x={l.c[0] + 366} y={FY - ST - 340} r={54} d={0.7} />
          <Sparks t={t} n={9} x={300} y={520} w={560} h={360} r={13} c="#fff2b0" />
        </g>
      )}
    </Set>
  );
};

/* 5  But in the passive voice, the sentence turns around ... Or the doer can simply climb out of the sentence, and run. */
const S5: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(5, x, n),
    n = shot(t, [w('doer') - 0.35, w('doer', 2) - 0.3, w('run') - 0.75]);
  if (n === 0) {
    const s = 104,
      a = layC([SOMEBODY, ATE, CAKE], s, 960),
      b = lay([CAKE, WAS, EATEN], s, a.c[0] - bw('THE CAKE', s) / 2),
      v = fly(t, [[L(5) - 0.4, 960, 600, 1.08], [w('turns'), 960, 640, 1.16], [w('front'), 920, 660, 1.19], [w('subject'), 905, 670, 1.23], [w('doer'), 905, 670, 1.25]]),
      // everything walks round half a circle: the ones at the back of the circle are farther away
      p = pr(t, w('turns') - 0.1, w('cake') + 0.35),
      th = p * Math.PI,
      far = Math.sin(th),
      someX = mix(a.c[0], 1500, (1 - Math.cos(th)) / 2),
      cakeX = mix(a.c[2], a.c[0], (1 - Math.cos(th)) / 2),
      hop = pr(t, w('front') - 0.35, w('front') + 0.05, eio),
      swap = w('around') + 0.35,
      leave = pr(t, w('front') - 0.5, w('front') + 0.55),
      cakeOn = hop * ST,
      moving = p > 0.01 && p < 0.99;
    const who = <Block t={t} w="SOMEBODY" k="doer" x={someX + leave * 700} y={mix(FY - ST, FY, cl(p * 2.4)) - far * 74} s={s * (1 - far * 0.2)} step={moving || (leave > 0 && leave < 1) ? t * 3.4 : undefined} mood={p > 0.4 ? 'worry' : 'calm'} lx={p > 0.5 ? -0.9 : 0.4} arms={[null, [3.35, -1.4]]} fork={1} />;
    return (
      <Set id="stage" v={v}>
        <Shaft x={a.c[0]} y={FY - ST + 4} w={690} o={0.35 + 0.5 * pr(t, w('becomes'), w('subject') + 0.1)} from={-120} top={-60} />
        <Sign t={t} a={w('passive') - 0.1} x={960} y={330} s={96}>
          PASSIVE VOICE
        </Sign>
        <Step t={t} x={a.c[0]} y={FY + 8} w={bw('SOMEBODY', s) + 20} on={pr(t, w('subject') - 0.05, w('subject') + 0.15) * (1 - pr(t, w('subject') + 1.2, w('subject') + 1.6) * 0.4)} />
        {far > 0.05 || p > 0.5 ? who : null}
        {t < swap && <Block t={t} w="ATE" k="verb" x={a.c[1]} y={FY} s={s} a={sn(t, 0.3) * 5 * cl(p * 4)} sq={pr(t, swap - 0.2, swap) * 0.3} mood={p > 0 ? 'worry' : 'calm'} />}
        {t >= swap && (
          <g>
            <Block t={t} w="WAS" k="be" x={b.c[1]} y={FY} s={s} sq={0.35 * Math.exp(-7 * (t - swap)) * Math.cos((t - swap) * 19)} lx={-0.4} />
            <Block t={t} w="EATEN" k="verb" x={b.c[2]} y={FY} s={s} sq={0.35 * Math.exp(-7 * (t - swap - 0.05)) * Math.cos((t - swap - 0.05) * 19)} lx={-0.4} />
            {p > 0.98 && t > w('front') && <circle cx={b.end + 26} cy={FY - 16} r={12 * popIn(t, w('front') + 0.1)} fill={INK} />}
          </g>
        )}
        {!(far > 0.05 || p > 0.5) ? who : null}
        <Block t={t} w="THE CAKE" k="thing" x={cakeX} y={FY + far * 34 - cakeOn - Math.sin(cl(hop) * Math.PI) * 60} s={s * (1 + far * 0.1)} step={moving ? t * 3.4 : undefined} mood={t > w('becomes') ? 'happy' : 'calm'} lx={-0.7} />
        <Dust t={t} a={swap - 0.02} x={b.c[1]} y={FY} w={320} />
        <Dust t={t} a={swap + 0.03} x={b.c[2]} y={FY} w={380} />
        <Bang t={t} a={swap - 0.02} x={(b.c[1] + b.c[2]) / 2} y={FY - 110} r={250} n={14} c="#fff" />
        <Twinkle t={t} a={w('subject')} x={a.c[0] - 230} y={FY - 40} r={48} />
        <Twinkle t={t} a={w('subject') + 0.15} x={a.c[0] + 232} y={FY - 52} r={48} />
      </Set>
    );
  }
  if (n === 1) {
    const s = 75,
      row = [CAKE, WAS, EATEN, BY, SOMEBODY],
      l = layC(row, s, 960),
      go = pr(t, w('doer') - 0.25, w('back') + 0.35),
      by = pr(t, w('behind') - 0.3, w('by') + 0.05, eo),
      v = fly(t, [[w('doer') - 0.4, 960, 640, 1.05], [w('doer', 2), 965, 650, 1.08]]);
    return (
      <Set id="stage" v={v}>
        <Shaft x={l.c[0]} y={FY - ST + 4} w={560} o={0.8} from={-120} top={-60} />
        <Step t={t} x={l.c[0]} y={FY + 8} w={bw('THE CAKE', s) + 24} on={0.7} />
        <Block t={t} w="SOMEBODY" k="doer" x={mix(620, l.c[4], go)} y={mix(FY - 95, FY, pr(t, w('back'), w('back') + 0.4))} s={s} step={go < 0.99 ? t * 3.2 : undefined} mood={t > w('by') ? 'sad' : 'worry'} lx={go < 0.98 ? 0.8 : -0.8} arms={[null, [3.35, -1.2]]} fork={1} />
        {t > w('behind') - 0.3 && <Block t={t} w="BY" k="by" x={mix(2300, l.c[3], by)} y={FY} s={s} step={by < 0.98 ? t * 2 : undefined} />}
        {[CAKE, WAS, EATEN].map((p, i) => (
          <Block key={i} t={t} w={p.w} k={p.k} x={l.c[i]} y={i ? FY : FY - ST} s={s} seed={i} mood={i === 0 ? 'smile' : 'calm'} lx={cl((mix(620, l.c[4], go) - l.c[i]) / 300, -1, 1)} />
        ))}
        {t > w('by') && <circle cx={l.end + 20} cy={FY - 12} r={10 * popIn(t, w('by') + 0.1)} fill={INK} />}
      </Set>
    );
  }
  if (n === 2) {
    const s = 101,
      l = lay([WAS, EATEN, BY, SOMEBODY], s, 548 - bw('WAS', 101) - 16),
      up = pr(t, w('climb') - 0.15, w('climb') + 0.3, eio),
      jump = pr(t, w('out') + 0.02, w('out') + 0.62, (x) => x),
      gone = pr(t, w('out') + 0.5, w('sentence', 2) + 0.35, ei),
      v = fly(t, [[w('doer', 2) - 0.3, 1180, 760, 1.38], [w('run') - 0.6, 1172, 760, 1.41]]);
    return (
      <Set id="stage" v={v} blur>
        <Gap t={t} x={l.c[3] - 60} y={FY} w={300} s={s} o={pr(t, w('out') + 0.4, w('out') + 0.7)} />
        <Block t={t} w="SOMEBODY" k="doer" x={l.c[3] + jump * 900} y={FY - up * 150 - Math.sin(jump * Math.PI) * 210 + jump * 60} s={s} a={-up * 5 + jump * 16} mood={up > 0.3 ? 'sly' : 'sad'} lx={up > 0.3 ? 0.9 : sn(t, 0.9)} arms={[[-3.3, up > 0 ? -2.2 : -0.9], [3.35, -1.6]]} fork={1} step={jump > 0 ? t * 5 : undefined} />
        <Block t={t} w="BY" k="by" x={l.c[2] + gone * 1300} y={FY} s={s} a={gone > 0 ? 6 : 0} step={gone > 0 ? t * 5 : undefined} />
        <Block t={t} w="EATEN" k="verb" x={l.c[1]} y={FY} s={s} mood={jump > 0 ? 'shock' : 'calm'} lx={0.9} ly={-up * 0.6} />
        <Dust t={t} a={w('climb')} x={l.c[3]} y={FY} w={400} />
      </Set>
    );
  }
  const q = pr(t, w('run') - 0.75, L(6) + 0.5, (x) => x),
    x = mix(520, 1720, q),
    y = mix(985, 862, pr(t, w('run') - 0.2, w('run') + 0.9)),
    v = fly(t, [[w('run') - 0.8, 760, 660, 1.3], [L(6) + 0.5, 1360, 640, 1.3]]),
    drop = pr(t, w('run') + 0.05, w('run') + 0.5, ei);
  return (
    <Set id="house" v={v}>
      <Shimmer t={t} y0={690} y1={800} x0={1250} x1={1900} n={20} />
      <Bunting t={t} x0={262} x1={744} y={428} y1={510} n={11} sag={26} s={0.72} />
      <Block t={t} w="SOMEBODY" k="doer" x={x} y={y - Math.abs(Math.sin(t * 13)) * 16} s={mix(92, 70, q)} step={t * 5.4} a={7} mood="worry" lx={-0.9} arms={[[-3.6, -1.7 + 0.4 * Math.sin(t * 17)], [3.5, -1.3 - 0.4 * Math.sin(t * 17)]]} fork={drop > 0 ? undefined : 1} />
      {drop > 0 && <Fork x={1090} y={mix(800, 965, drop)} s={80} a={mix(20, 96, drop)} />}
      {[0, 1, 2].map((i) => {
        const p = (t * 2.2 + i / 3) % 1;
        return <circle key={i} cx={x - 260 - p * 120} cy={y - 14 - p * 34} r={10 + p * 18} fill="#fff" opacity={0.75 * (1 - p)} />;
      })}
    </Set>
  );
};

/* 6  Look again. The cake was eaten. The window was opened. A cat was seen. Three verbs, and not one person ... */
const TIER = [446, 684, 922];
/** three cream shelves on the stage, one sentence on each */
const Tiers: React.FC = () => (
  <g stroke={INK} strokeWidth={4.5} strokeLinejoin="round">
    {[206, 1714].map((x) => (
      <g key={x}>
        <rect x={x - 13} y={250} width={26} height={780} fill="#e6cf98" />
        <circle cx={x} cy={240} r={20} fill="#ffd23a" />
      </g>
    ))}
    {TIER.map((y) => (
      <g key={y}>
        <path d={`M170 ${y - 26}H1750L1764 ${y}H156Z`} fill="#fffdf4" />
        <rect x={156} y={y} width={1608} height={26} rx={5} fill="#f3e4c6" />
      </g>
    ))}
  </g>
);
const S6: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(6, x, n),
    n = shot(t, [w('person') + 0.75]);
  if (n === 0) {
    const s = 84,
      rows = [[CAKE, WAS, EATEN], [TW, WAS, OPENED], [ACAT, WAS, SEEN]],
      at = [[w('cake'), w('was'), w('eaten')], [w('window'), w('was', 2), w('opened')], [w('cat'), w('was', 3), w('seen')]],
      v = fly(t, [[L(6) - 0.4, 940, 440, 1.2], [w('eaten') + 0.35, 940, 440, 1.21], [w('window') - 0.05, 960, 560, 1.17], [w('opened') + 0.4, 960, 580, 1.17], [w('cat'), 940, 660, 1.2], [w('seen') + 0.3, 930, 660, 1.2], [w('verbs'), 960, 590, 1.06], [w('person') + 1, 960, 590, 1.09]]);
    return (
      <Set id="stage" v={v}>
        <Tiers />
        {rows.map((r, i) => {
          const l = lay(r, s, 226),
            vb = w('three') + i * 0.16,
            up = t > vb && t < vb + 0.5 ? Math.sin(((t - vb) / 0.5) * Math.PI) : 0,
            o = pr(t, w('person') - 0.55 + i * 0.13, w('person') - 0.3 + i * 0.13);
          return (
            <g key={i}>
              <Gap t={t} x={l.end + 16 + 90} y={TIER[i] - 14} w={176} s={s} o={o} pulse={t > w('person') ? 1.4 : 0} />
              <Sentence t={t} ps={r} s={s} x0={226} y={TIER[i] - 12} from="pop" at={at[i].map((a) => a + 0.08)} each={(j) => (j === 2 ? {y: TIER[i] - 12 - up * 34, mood: up > 0 ? 'happy' : o > 0.5 ? 'worry' : 'calm', lx: o > 0.5 ? 0.9 : 0, shine: cl((t - vb) / 0.6)} : {lx: o > 0.5 ? 0.9 : 0})} />
              <Dust t={t} a={at[i][0] + 0.08} x={l.c[0]} y={TIER[i] - 12} w={bw(r[0].w, s)} />
            </g>
          );
        })}
        <Cat t={t} x={1500} y={TIER[2] - 12} s={0.95} lx={-0.8} mood={t > w('person') ? 'shut' : 'calm'} />
      </Set>
    );
  }
  const v = fly(t, [[w('person') + 0.7, 860, 610, 1.08], [w('says'), 920, 625, 1.13], [L(7) + 0.4, 925, 625, 1.17]]),
    s = 58,
    r = [part('THE TEA', 'thing'), part('IS', 'be'), part('POURED', 'verb')],
    l = lay(r, s, 922),
    a1 = w('house') - 0.2,
    a2 = w('full') - 0.05,
    pour = cl((t - a2) / 0.4) * (1 - pr(t, w('doing') + 0.2, w('doing') + 0.6)),
    q = pr(t, w('nobody') - 0.1, w('nobody') + 0.2);
  return (
    <Set id="study" v={v}>
      <Glow x={86} y={575} r={230} c="#ffe59a" o={t > w('full') ? 0.8 + 0.15 * sn(t, 0.4) : 0} />
      <Pn t={t} id="naniask" x={745} y={1042} gh={800} mood={t > w('nobody') ? 'prim' : 'calm'} lx={t > w('nobody') ? 0.9 : sn(t, 2.6)} ly={0.35} say={talk(t, w('house') - 0.3, w('actions') + 0.3) + talk(t, w('nobody') - 0.2, w('doing') + 0.5)} seed={0.5} shadow />
      {/* the pages turn, the pen writes, the tea is poured: and nobody is there */}
      {[0, 1].map((i) => {
        const p = ((t - a1) * 0.9 + i * 0.5) % 1;
        return t > a1 ? <path key={i} d={`M290 818Q${mix(330, 250, p)} ${800 - Math.sin(p * Math.PI) * 60} ${mix(372, 200, p)} ${806 - Math.sin(p * Math.PI) * 74}L${mix(382, 186, p)} ${818 - Math.sin(p * Math.PI) * 60}Q${mix(330, 250, p)} ${812 - Math.sin(p * Math.PI) * 48} 290 822Z`} fill="#fffdf6" stroke={INK} strokeWidth={3} strokeLinejoin="round" /> : null;
      })}
      <Pen x={446 + sn(t, 0.8) * 26} y={836 - Math.abs(sn(t, 1.6)) * 8} s={0.8} a={26 + sn(t, 0.8) * 8} />
      <path d={`M400 838${[...Array(9)].map((_, i) => `q5 ${i % 2 ? 8 : -8} 10 0`).join('')}`} stroke="#e23f3f" strokeWidth={4} fill="none" pathLength={1} strokeDasharray={`${pr(t, a1, a1 + 2.4, (x) => x)} 2`} />
      <Teapot t={t} x={1536} y={690 + sn(t, 1.4) * 6} a={-28 * cl(pour * 2)} />
      <Cup x={1432} y={842} steam={t} />
      {pour > 0.05 && <path d={`M1444 ${712}Q1432 ${752} 1432 ${mix(730, 804, pour)}`} stroke="#c98a45" strokeWidth={9} fill="none" strokeLinecap="round" />}
      <Gap t={t} x={l.end + 78} y={1024} w={122} s={s} o={q} pulse={1.4} />
      <Sentence t={t} ps={r} s={s} x0={922} y={1024} at={[a2, a2 + 0.2, a2 + 0.4]} each={() => ({lx: q > 0.5 ? 0.9 : 0.5, ly: q > 0.5 ? 0 : -0.7})} />
    </Set>
  );
};
const Teapot: React.FC<{t: number; x: number; y: number; a: number}> = ({x, y, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M54 -20Q104 -34 94 10Q86 34 52 26" fill="none" strokeWidth={17} strokeLinecap="round" />
    <path d="M54 -20Q104 -34 94 10Q86 34 52 26" fill="none" stroke="#fffaf0" strokeWidth={9} strokeLinecap="round" />
    <path d="M-50 14Q-84 6 -98 -34L-84 -40Q-72 -14 -46 -14Z" fill="#fffaf0" />
    <path d="M-58 0Q-58 -44 0 -46Q58 -44 58 0Q56 44 0 46Q-56 44 -58 0Z" fill="#fffaf0" />
    <path d="M-30 -42Q0 -62 30 -42Q0 -32 -30 -42Z" fill="#8fc4e8" />
    <circle cy={-60} r={8} fill="#8fc4e8" />
    <path d="M-55 6Q0 26 55 6" stroke="#8fc4e8" strokeWidth={8} fill="none" />
  </g>
);
const Cup: React.FC<{x: number; y: number; steam: number}> = ({x, y, steam}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={3.6} strokeLinejoin="round">
    <ellipse cy={2} rx={48} ry={9} fill="#fffaf0" />
    <path d="M28 -30Q52 -30 46 -12Q40 -2 24 -6" fill="none" strokeWidth={6} />
    <path d="M-32 -38H32Q32 0 0 0Q-32 0 -32 -38Z" fill="#fffaf0" />
    <ellipse cy={-38} rx={32} ry={7} fill="#c98a45" />
    <Smoke t={steam} x={0} y={-46} s={60} o={0.9} />
  </g>
);

/* 7  So how is it built? Take a form of be, and add the past participle ... "Will be eaten," says the smallest one, looking at a mango. */
const KH = 720; // Nani's height in the kitchen
const Stool: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={6} cy={2} rx={100} ry={11} fill="#5b4a55" opacity={0.25} stroke="none" />
    <path d={`M-62 ${-h + 14}L-78 0H-62L-46 ${-h + 14}ZM62 ${-h + 14}L78 0H62L46 ${-h + 14}Z`} fill="#c98a55" />
    <path d={`M-66 ${-h * 0.42}H66`} stroke={INK} strokeWidth={13} />
    <path d={`M-66 ${-h * 0.42}H66`} stroke="#b9774a" strokeWidth={6} />
    <rect x={-80} y={-h - 8} width={160} height={24} rx={10} fill="#d9a06c" />
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(7, x, n),
    n = shot(t, [w('will') - 0.55]);
  if (n === 0) {
    const s = 128,
      Y = 868,
      forms: [number, string, number, string][] = [
        [w('is', 2) - 0.08, 'IS', 3, 'today'],
        [w('was') - 0.08, 'WAS', 9, 'yesterday'],
        [w('has') - 0.08, 'HAS BEEN', 13, 'already'],
      ],
      k = shot(t, forms.map((f) => f[0])),
      be = k ? forms[k - 1][1] : 'BE',
      since = k ? t - forms[k - 1][0] : 9,
      dock = pr(t, w('is', 2) - 0.5, w('is', 2) - 0.12),
      ex = mix(1250, 1236, dock),
      left = ex - bw('EATEN', s) / 2,
      bx = mix(560, left - 20 - bw(be, s) / 2, dock),
      hang = pr(t, w('past') - 0.55, w('participle') + 0.02, (x) => x * x),
      when = w('when'),
      prev = k > 1 ? forms[k - 2][2] : 0,
      h = k ? mix(prev, forms[k - 1][2], pr(t, forms[k - 1][0], forms[k - 1][0] + 0.5, eo)) + (t > w('tells') ? pr(t, w('tells') - 0.1, when + 0.7) * 12 : 0) : 0,
      sleep = t > w('stays') - 0.15,
      v = knock(fly(t, [[L(7) - 0.4, 960, 600, 1.08], [w('be'), 760, 640, 1.2], [w('participle') + 0.1, 960, 630, 1.14], [w('is', 2), 960, 640, 1.18], [w('tells') - 0.3, 940, 640, 1.18], [when, 880, 630, 1.22], [w('eaten', 4), 920, 640, 1.2], [w('will') - 0.4, 950, 650, 1.25]]), t, w('participle') + 0.02, 14);
    return (
      <Set id="workshop" v={v}>
        {t > w('take') - 0.4 && (
          <Block t={t} w={be} k="be" x={mix(-700, bx, pr(t, w('form') - 0.9, w('be') + 0.1, eo))} y={Y} s={s} step={t < w('be') ? t * 3 : undefined} clock={h} sq={0.3 * Math.exp(-8 * since) * Math.cos(since * 20)} />
        )}
        {t > w('past') - 0.6 && (
          <g>
            {hang < 1 && (
              <g stroke={INK} strokeWidth={6} fill="none">
                <path d={`M${ex} -80V${mix(-300, Y, hang) - s * 1.72 - 70}`} />
                <path d={`M${ex - 150} ${mix(-300, Y, hang) - s * 1.72}L${ex} ${mix(-300, Y, hang) - s * 1.72 - 74}L${ex + 150} ${mix(-300, Y, hang) - s * 1.72}`} />
              </g>
            )}
            <Block t={t} w="EATEN" k="verb" x={ex} y={mix(-300, Y, hang)} s={s} sq={hang >= 1 ? land(t, w('participle') + 0.02)[1] : 0} mood={sleep ? 'serene' : 'calm'} a={sleep ? sn(t, 2.4) * 1.2 : 0} lx={-0.6} />
            <Dust t={t} a={w('participle') + 0.02} x={ex} y={Y} w={480} />
          </g>
        )}
        <Sign t={t} a={w('form') - 0.05} b={w('is', 2) - 0.4} x={560} y={470} s={62} c="#7ad2f3" fg="#0f3a55">
          FORM OF BE
        </Sign>
        <Sign t={t} a={w('past')} b={w('tells') - 0.3} x={1236} y={mix(470, 372, dock)} s={54} c="#3f6bd4" fg="#fff">
          PAST PARTICIPLE
        </Sign>
        {t > w('add') && dock < 0.5 && (
          <g transform={`translate(840 ${Y - 120}) scale(${popIn(t, w('add'))})`}>
            <path d="M-46 0H46M0 -46V46" stroke={INK} strokeWidth={34} strokeLinecap="round" />
            <path d="M-46 0H46M0 -46V46" stroke="#fffaf0" strokeWidth={22} strokeLinecap="round" />
          </g>
        )}
        {k > 0 && (
          <Sign key={k} t={t} a={forms[k - 1][0] + 0.1} b={k < 3 ? forms[k][0] : w('eaten', 4) + 0.2} x={bx} y={470} s={62} c="#fffaf0">
            {forms[k - 1][3]}
          </Sign>
        )}
        {sleep &&
          [0, 1, 2].map((i) => {
            const p = ((t - w('stays')) * 0.6 + i / 3) % 1;
            return (
              <text key={i} x={1330 + p * 80 + sn(t, 1.3, i) * 8} y={620 - p * 130} fontFamily={fontFamily} fontWeight={800} fontSize={44 + p * 34} fill="#3f6bd4" stroke="#fff" strokeWidth={9} paintOrder="stroke" opacity={Math.sin(p * Math.PI)}>
                z
              </text>
            );
          })}
      </Set>
    );
  }
  const s = 58,
    r = [part('WILL BE', 'be'), EATEN],
    fear = pr(t, w('looking') - 0.1, w('looking') + 0.35, back) + pr(t, w('mango'), w('mango') + 0.3, back),
    v = fly(t, [[w('will') - 0.6, 830, 660, 1.36], [w('smallest'), 800, 650, 1.46], [L(8) + 0.4, 700, 640, 1.58]]);
  return (
    <Set id="kitchen" v={v}>
      <Stool x={432} y={1064} h={134} />
      <Pn t={t} id="tinyreach" x={430} y={930} gh={KH} mood={t > w('looking') ? 'sly' : 'happy'} lx={0.9} ly={0} say={talk(t, w('will') - 0.2, w('eaten', 5) + 0.45)} seed={1.4} />
      <Mango t={t} x={632 + fear * 30} y={640 - Math.abs(Math.sin(cl(fear % 1) * Math.PI)) * 14} s={0.72} mood={t > w('will') ? 'wow' : 'calm'} lx={-0.9} a={fear * 4} />
      <Sentence t={t} ps={r} s={s} x0={762} y={642} at={[w('will') + 0.05, w('eaten', 5) + 0.05]} each={(i) => ({mood: i ? 'brave' : 'calm', lx: -0.9, clock: undefined})} />
      <Leaves t={t} n={4} x0={200} x1={1100} y0={100} y1={420} v={90} seed={9} />
    </Set>
  );
};


/* 8  The second grandchild has a try. "Mistakes were made" ... "Beautiful," she says. "Whole governments have used that one." */
const VH = 720, // Nani's height on the veranda
  MM = [part('MISTAKES', 'thing'), part('WERE', 'be'), part('MADE', 'verb')];
const Lectern: React.FC<{t: number; x: number; y: number; s: number; seed: number; go: number}> = ({t, x, y, s, seed, go}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={8} cy={2} rx={130} ry={14} fill="#5b4a55" opacity={0.25} stroke="none" />
    <path d="M-96 0L-80 -270H80L96 0Z" fill="#d9a06c" />
    <path d="M-66 -34L-56 -236H56L66 -34Z" fill="#e8bd8c" strokeWidth={3.5} />
    <path d="M-112 -262L-92 -322H92L112 -262Z" fill="#f3e4c6" />
    <g transform={`translate(0 -300) rotate(${sn(t, 1.9, seed) * 5 * go})`}>
      <path d="M-46 14L-38 -20H38L46 14Z" fill="#fff" strokeWidth={3.5} />
      <path d="M-28 -8H28M-31 3H22" strokeWidth={3} stroke="#9b8a80" />
    </g>
    <path d={`M54 -318Q${70 + go * 8 * sn(t, 1.1, seed)} -368 44 -392`} fill="none" strokeWidth={6} />
    <ellipse cx={40} cy={-398} rx={13} ry={19} fill="#7a6a62" transform="rotate(-30 40 -398)" />
  </g>
);
const S8: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(8, x, n),
    n = shot(t, [w('nani') - 0.25, w('whole') - 0.3]);
  if (n === 0) {
    const s = 102,
      l = layC(MM, s, 900),
      sad = pr(t, w('sadly') - 0.4, w('sadly') + 0.1),
      v = fly(t, [[L(8) - 0.4, 990, 610, 1.2], [w('mistakes') - 0.5, 985, 630, 1.17], [w('nani'), 980, 640, 1.13]]);
    return (
      <Set id="veranda" v={v}>
        <Shimmer t={t} y0={570} y1={780} x0={650} x1={1260} n={26} />
        <Leaves t={t} n={6} x0={-60} x1={1980} y0={200} y1={820} v={130} seed={3} />
        <Pn t={t} id="girlsorry" x={900} y={972} gh={VH} mood={sad > 0.4 ? 'sad' : 'guilty'} lx={sad > 0.4 ? 0 : 0.2} ly={sad * 0.7} say={talk(t, w('mistakes') - 0.1, w('made') + 0.4)} a={sad * 2} seed={0.8} shadow />
        <Sentence t={t} ps={MM} s={s} from="below" cx={900} y={1046} at={[w('mistakes') + 0.08, w('were') + 0.08, w('made') + 0.1]} each={(i) => ({mood: sad > 0.3 ? 'sad' : 'prim', ly: sad, a: sad * [-2.5, 0, 2.5][i]})} />
        {MM.map((p, i) => (
          <Dust key={i} t={t} a={[w('mistakes'), w('were'), w('made')][i] + 0.08} x={l.c[i]} y={1046} w={bw(p.w, s)} />
        ))}
        <Cat t={t} x={1650} y={1030} s={1.3} mood={t > w('made') + 0.3 ? 'shut' : 'calm'} lx={-0.8} violin={t > w('made') + 0.3 ? t : undefined} />
        {t > w('made') + 0.5 &&
          [0, 1, 2].map((i) => {
            const p = ((t - w('made')) * 0.6 + i / 3) % 1;
            return (
              <g key={i} transform={`translate(${1640 - p * 90 + sn(t, 1.4, i / 3) * 16} ${810 - p * 200})`} opacity={Math.sin(p * Math.PI)} stroke={INK} strokeWidth={6} strokeLinecap="round">
                <path d="M10 0V-46Q26 -40 28 -24" fill="none" />
                <ellipse rx={12} ry={9} fill={INK} transform="rotate(-20)" />
              </g>
            );
          })}
      </Set>
    );
  }
  if (n === 1) {
    const v = fly(t, [[w('nani') - 0.3, 900, 560, 1.12], [w('eyes'), 860, 500, 1.28], [w('whole'), 900, 500, 1.36]]),
      st = popIn(t, w('beautiful') + 0.05, 0.25);
    return (
      <Set id="veranda" v={v} blur>
        <Pn t={t} id="naniask" x={730} y={1190} gh={1040} mood={t > w('closes') + 0.2 ? 'serene' : 'calm'} lx={0.6} say={talk(t, w('beautiful') - 0.05, w('beautiful') + 0.7)} a={t > w('eyes') ? sn(t, 2.6) * 1.2 : 0} seed={0.5} />
        {st > 0 && (
          <g transform={`translate(1290 440) scale(${mix(2.2, 1, st)}) rotate(-12)`} opacity={cl(st * 2)} fill="none" stroke="#e23f3f">
            <circle r={150} fill="#fffaf0" fillOpacity={0.9} strokeWidth={14} />
            <circle r={126} strokeWidth={5} />
            <text y={29} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={82} fill="#e23f3f" stroke="none">
              10/10
            </text>
          </g>
        )}
        <Bang t={t} a={w('beautiful') + 0.15} x={1290} y={440} r={190} n={14} c="#fff" />
        <Sparks t={t} n={8} x={960} y={220} w={660} h={460} r={16} c="#fff" />
      </Set>
    );
  }
  const s = 106,
    v = fly(t, [[w('whole') - 0.4, 820, 640, 1.22], [w('used'), 1000, 640, 1.16], [L(9) + 0.4, 960, 630, 1.08]]);
  return (
    <Set id="stage" v={v}>
      {[330, 645, 960, 1275, 1590].map((x, i) => {
        const a = w('whole') + 0.1 + i * 0.17;
        return (
          <g key={x}>
            <Shaft x={x} y={900} w={250} o={0.55 * pr(t, a, a + 0.15)} from={0} top={-60} />
            <Gap t={t} x={x - 14} y={590} w={170} s={100} mark="?" o={pr(t, a + 0.1, a + 0.4)} pulse={1} />
            <Lectern t={t} x={x} y={908} s={0.92} seed={i * 0.3} go={1} />
          </g>
        );
      })}
      <Sentence t={t} ps={MM} s={s} cx={960} y={1056} at={[0, 1, 2].map((i) => w('governments') - 0.1 + i * 0.16)} from="left" each={() => ({mood: 'prim', lx: sn(t, 2.2)})} />
    </Set>
  );
};

/* 9  So is the passive bad? Not at all. My bag was stolen ... The road was repaired ... The thief was arrested: well, not by the dentist. */
const ROAD = [part('THE ROAD', 'thing'), WAS, part('REPAIRED', 'verb')];
const Bag: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-34 -78Q-34 -142 0 -142Q34 -142 34 -78" fill="none" strokeWidth={13} />
    <path d="M-34 -78Q-34 -142 0 -142Q34 -142 34 -78" fill="none" stroke="#b9774a" strokeWidth={5} />
    <path d="M-66 0L-56 -86H56L66 0Q0 10 -66 0Z" fill="#ffd044" />
    <path d="M-57 -86H57L46 -44Q0 -26 -46 -44Z" fill="#f5b92a" />
    <circle cy={-38} r={8} fill="#fffaf0" />
  </g>
);
const Roller: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={2} rx={210} ry={14} fill="#5b4a55" opacity={0.25} stroke="none" />
    <path d="M-160 -62H60V-124H-40L-60 -150H-160Z" fill="#8fc4e8" />
    <Block t={t} w="?" k="doer" x={-104} y={-138} s={74} legs={false} hat="hard" lx={0.9} mood="smile" />
    <path d="M-176 -62H70V-100H-176Z" fill="#7fb4d8" />
    <path d="M40 -92L126 -64" strokeWidth={16} />
    {[[-112, -44, 44], [128, -60, 60]].map(([cx, cy, r]) => (
      <g key={cx} transform={`translate(${cx} ${cy}) rotate(${(x / r) * 57})`}>
        <circle r={r} fill="#cbb9a8" />
        <circle r={r * 0.34} fill="#fffaf0" />
        <path d={`M0 ${-r * 0.8}V${-r * 0.4}M0 ${r * 0.8}V${r * 0.4}M${-r * 0.8} 0H${-r * 0.4}M${r * 0.8} 0H${r * 0.4}`} />
      </g>
    ))}
  </g>
);
const S9: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(9, x, n),
    n = shot(t, [w('bag') - 0.55, w('road') - 0.5, w('thief') - 0.34]),
    Y = 984;
  if (n === 0) {
    const joy = pr(t, w('not') - 0.05, w('not') + 0.15),
      s = 106,
      v = fly(t, [[L(9) - 0.4, 960, 640, 1.08], [w('not'), 960, 660, 1.2], [w('bag'), 960, 650, 1.14]]);
    return (
      <Set id="town" v={v}>
        <Sentence t={t} ps={[CAKE, WAS, EATEN]} s={s} cx={960} y={Y} each={(i) => ({y: Y - joy * Math.abs(Math.sin((t - w('not') - i * 0.12) * 7.5)) * 90 * cl(1.25 - (t - w('not')) * 0.6), mood: joy > 0.5 ? 'happy' : 'sad', ly: 0.6, a: joy > 0.5 ? 0 : [-3, 0, 3][i]})} />
        <Confetti t={t} a={w('not')} x={960} y={560} n={70} v={1300} life={2.2} />
        <Leaves t={t} n={6} x0={-60} x1={1980} y0={300} y1={860} v={160} seed={6} />
      </Set>
    );
  }
  if (n === 1) {
    const s = 100,
      ps = [part('MY BAG', 'thing'), WAS, part('STOLEN', 'verb')],
      l = lay(ps, s, 276),
      grab = w('stolen') + 0.12,
      run = pr(t, grab, grab + 1.5, (x) => x),
      come = pr(t, w('bag') - 0.5, grab, (x) => x),
      tx = t < grab ? mix(-260, 120, come) : mix(120, 2300, run),
      v = fly(t, [[w('bag') - 0.6, 820, 660, 1.24], [w('stolen') + 0.2, 900, 660, 1.16], [w('road') - 0.3, 980, 650, 1.16]]);
    return (
      <Set id="town" v={v}>
        {t < grab && <Bag x={190} y={836} s={0.95} />}
        <Block t={t} w="?" k="doer" x={tx} y={t < grab ? 946 : 940} s={104} step={t * 5} hat="mask" mood="sly" lx={0.8} a={t < grab ? 3 : 9} />
        {t >= grab && <Bag x={tx + 92} y={846 + sn(t, 0.3) * 8} s={0.95} a={-16 + sn(t, 0.3) * 6} />}
        <Sentence t={t} ps={ps} s={s} x0={276} y={Y + 14} at={[w('bag') + 0.05, w('was') + 0.08, w('stolen') + 0.08]} each={(i) => ({mood: t > grab ? 'shock' : 'calm', lx: cl((tx - l.c[i]) / 250, -1, 1), ly: -0.3})} />
        <Gap t={t} x={l.end + 16 + 110} y={Y + 14} w={210} s={s} o={pr(t, w('know') - 0.3, w('know'))} pulse={1.3} />
      </Set>
    );
  }
  if (n === 2) {
    const s = 96,
      l = layC(ROAD, s, 960),
      rx = mix(-320, 2300, pr(t, w('road') - 0.35, w('repaired') + 1.7, (x) => x)),
      v = fly(t, [[w('road') - 0.6, 940, 650, 1.14], [w('matter'), 960, 650, 1.18], [w('thief'), 960, 650, 1.14]]);
    return (
      <Set id="town" v={v}>
        <Sentence t={t} ps={ROAD} s={s} cx={960} y={Y - 50} at={[w('road') + 0.05, w('was', 2) + 0.08, w('repaired') + 0.08]} each={(i) => ({mood: t > w('matter') ? 'happy' : 'calm', lx: cl((rx - l.c[i]) / 300, -1, 1), ly: 0.6})} />
        {/* the crack in the road closes where the roller has passed */}
        <clipPath id="crk">
          <rect x={rx + 60} y={1000} width={3000} height={200} />
        </clipPath>
        <g clipPath="url(#crk)">
          <path d="M120 1078L300 1062L420 1090L640 1064L820 1092L1010 1062L1240 1090L1440 1064L1650 1088L1830 1066L1650 1100L1440 1078L1240 1104L1010 1076L820 1106L640 1078L420 1104L300 1076Z" fill="#6d5a4f" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
        <g transform={`translate(${rx} 1098) scale(.74)`}>
          <Roller t={t} x={0} y={0} />
        </g>
        <Twinkle t={t} a={w('repaired') + 0.7} x={760} y={1080} r={40} />
        <Twinkle t={t} a={w('repaired') + 1} x={1180} y={1080} r={40} />
      </Set>
    );
  }
  const s = 88,
    ps = [part('THE THIEF', 'thing'), WAS, part('ARRESTED', 'verb')],
    l = lay(ps, s, 140),
    got = w('arrested') + 0.1,
    den = kf(t, [[w('well') - 0.2, 2150], [w('not', 3) - 0.05, 1500], [w('dentist') + 0.15, 1500], [L(10) + 0.6, 2250]]),
    v = knock(fly(t, [[w('thief') - 0.6, 900, 650, 1.16], [w('arrested') + 0.3, 930, 650, 1.12], [w('well'), 960, 650, 1.08], [L(10) + 0.5, 965, 650, 1.08]]), t, got, 9);
  return (
    <Set id="town" v={v}>
      <Sentence
        t={t}
        ps={ps}
        s={s}
        x0={140}
        y={Y + 6}
        at={[w('thief') + 0.05, w('was', 3) + 0.08, got]}
        each={(i) => (i ? {lx: t > w('well') ? 0.9 : -0.6} : {hat: 'mask', mood: t > got ? 'sad' : 'sly', lx: t > got ? 0 : 0.8, ly: t > got ? 0.7 : 0})}
      />
      {/* no doer is named, and everybody can guess: the police cap comes and goes by itself */}
      <Block t={t} w="?" k="doer" x={mix(2300, l.end + 76, pr(t, w('arrested') - 0.3, got + 0.25, eo))} y={Y + 6} s={s} hat="police" mood="stern" lx={t > w('well') ? 0.9 : -0.8} arms={[null, t > w('not', 3) - 0.1 ? [1.5, -1.5] : null]} />
      {t > w('well') - 0.3 && <Block t={t} w="?" k="doer" x={den + 120} y={Y + 6} s={s} hat="dentist" mood={t > w('dentist') ? 'sad' : 'happy'} lx={-0.9} step={den < 1502 && t < w('dentist') + 0.15 ? undefined : t * 4} />}
      <Tooth t={t} x={den + 214} y={Y - 88} on={t > w('well')} />
    </Set>
  );
};
const Tooth: React.FC<{t: number; x: number; y: number; on: boolean}> = ({t, x, y, on}) =>
  !on ? null : (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 1.1) * 8 + 10})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <rect x={-7} y={-20} width={14} height={92} rx={6} fill="#8fc4e8" />
      <rect x={-16} y={-46} width={32} height={34} rx={8} fill="#fff" />
      <path d="M-8 -42V-18M0 -42V-18M8 -42V-18" stroke="#8fc4e8" strokeWidth={3} />
    </g>
  );

/* 10  When the doer is unknown, or not important, or easy to guess, the passive is the right tool. It puts the light on the thing that matters. */
const S10: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(10, x, n),
    n = shot(t, [w('puts') - 0.3]);
  if (n === 0) {
    const Y = 872,
      s = 128,
      who: [number, number, 'mask' | 'hard' | 'police', string, number][] = [
        [470, w('unknown'), 'mask', 'UNKNOWN', 60],
        [960, w('important') - 0.25, 'hard', 'NOT IMPORTANT', 46],
        [1450, w('easy'), 'police', 'EASY TO GUESS', 46],
      ],
      down = pr(t, w('passive') - 0.4, w('right') + 0.05, eo),
      v = fly(t, [[L(10) - 0.4, 700, 640, 1.28], [w('unknown'), 760, 640, 1.24], [w('easy'), 960, 640, 1.13], [w('passive'), 960, 610, 1.12], [w('puts'), 960, 580, 1.22]]);
    return (
      <Set id="workshop" v={v}>
        {who.map(([x, a, hat, txt, fs], i) => {
          const [up, sq] = land(t, (i ? a : w('doer')) - 0.05, 700);
          return up > 5000 ? null : (
            <g key={i}>
              <Block t={t} w="?" k="doer" x={x} y={Y - up} s={s} sq={sq} hat={hat} mood={['sly', 'smile', 'stern'][i] as any} lx={down > 0.2 ? cl((960 - x) / 300, -1, 1) : 0} ly={down > 0.2 ? -0.8 : 0} />
              <Sign t={t} a={a} b={w('passive') - 0.25} x={x} y={470} s={fs} c="#fffaf0">
                {txt}
              </Sign>
              <Dust t={t} a={(i ? a : w('doer')) - 0.05} x={x} y={Y} w={150} />
            </g>
          );
        })}
        {down > 0 && <Lantern t={t} x={960} y={mix(-260, 356, down)} s={1} on={pr(t, w('right'), w('tool') + 0.1)} a={sn(t, 2.2) * 4 * (1 - pr(t, w('right'), w('tool')) * 0.6)} />}
      </Set>
    );
  }
  const s = 98,
    l = layC(ROAD, s, 960),
    go = pr(t, w('light') - 0.1, w('thing') - 0.05),
    X = mix(960, l.c[0], go),
    lx = mix(1290, 640, go),
    v = fly(t, [[w('puts') - 0.4, 1000, 640, 1.08], [w('thing'), 940, 650, 1.14], [L(11) + 0.4, 930, 655, 1.15]]);
  return (
    <Set id="town" v={v}>
      <Shaft x={X} y={mix(622, 990, go)} w={mix(440, 620, go)} o={0.95} from={lx - X} top={420} />
      {[850, 960, 1070].map((x, i) => (
        <Block key={x} t={t} w="?" k="doer" x={x} y={616} s={66} hat={(['mask', 'hard', 'police'] as const)[i]} mood={go > 0.6 ? 'serene' : 'shock'} lx={-0.8} o={mix(1, 0.75, go)} />
      ))}
      <Sentence t={t} ps={ROAD} s={s} cx={960} y={990} each={(i) => ({mood: i === 0 && go > 0.8 ? 'happy' : 'calm', lx: i ? -0.8 : 0.3, ly: -0.5, shine: i === 0 ? cl((t - w('thing') + 0.1) / 0.6) : undefined})} />
      <Twinkle t={t} a={w('matters') - 0.1} x={l.c[0] - 296} y={824} r={46} />
      <Twinkle t={t} a={w('matters') + 0.1} x={l.c[0] + 150} y={812} r={46} />
      <Lantern t={t} x={lx} y={368 - 150 * Math.sin(go * Math.PI)} s={0.8} a={mix(-8, 6, go) + sn(t, 2) * 2} />
    </Set>
  );
};

/* 11  But when the doer is the one thing that everybody wants to know ... It is a curtain. So Nani pulls it open, with two small words. "By whom?" */
const S11: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(11, x, n),
    n = shot(t, [w('pulls') - 0.75, w('by') - 0.5]),
    drop = pr(t, w('curtain') - 0.6, w('curtain') + 0.05, ei);
  if (n === 0) {
    const s = 94,
      ps = [CAKE, WAS, EATEN],
      l = lay(ps, s, 280),
      gx = l.end + 16 + 118,
      ask = pr(t, w('everybody') - 0.2, w('everybody') + 0.2),
      v = knock(fly(t, [[L(11) - 0.4, 990, 660, 1.2], [w('one'), 985, 660, 1.19], [w('everybody'), 960, 620, 1.12], [w('tool'), 960, 620, 1.12], [w('curtain'), 960, 600, 1.05]]), t, w('curtain') + 0.05, 15);
    return (
      <Set id="stage" v={v}>
        {ask > 0 && (
          <g>
            <Pn t={t} id="naniask" x={530} y={mix(1500, 985, ask)} gh={760} mood="stern" lx={0.9} ly={0.6} seed={0.5} />
            <Pn t={t} id="boyprim" x={880} y={mix(1500, 985, ask)} gh={760} mood="prim" lx={-0.5} ly={-0.8} seed={0.2} />
            <Pn t={t} id="girlsorry" x={1110} y={mix(1500, 985, ask)} gh={760} mood="guilty" lx={-0.8} ly={-0.2} seed={0.8} />
            <Pn t={t} id="tinyclean" x={1420} y={mix(1500, 1000, ask)} gh={760} mood="worry" lx={-0.8} ly={0.4} seed={1.4} />
          </g>
        )}
        <Step t={t} x={l.c[0]} y={FY + 8} w={bw('THE CAKE', s) + 20} on={0.4} />
        <Gap t={t} x={gx} y={FY} w={220} s={s} pulse={2 + ask * 2} />
        {[CAKE, WAS, EATEN].map((p, i) => (
          <Block key={i} t={t} w={p.w} k={p.k} x={l.c[i]} y={i ? FY : FY - ST} s={s} mood={ask > 0.5 ? 'worry' : 'calm'} lx={0.8} ly={0.2} seed={i} />
        ))}
        <Curtain t={t} down={drop} x0={-120} x1={2040} y0={-120} y1={1010} arch={false} />
        {drop >= 1 &&
          [-1, 1].map((d) => (
            <path key={d} d="M-26 0V-14Q-22 -38 0 -36Q42 -30 48 0Z" fill="#ad3634" stroke={INK} strokeWidth={5} strokeLinejoin="round" transform={`translate(${gx + d * 34} 1040) rotate(${d > 0 ? sn(t, 0.5) * 6 : 0})`} />
          ))}
      </Set>
    );
  }
  if (n === 1) {
    const open = pr(t, w('open') - 0.1, w('open') + 0.9),
      tug = pr(t, w('pulls') - 0.1, w('open')) * 46,
      X = 560,
      Y = 1040 + tug * 0.3,
      gh = 830,
      [ax, ay] = hand('nanipull', X, Y, gh, 633, 60),
      [bx, by] = hand('nanipull', X, Y, gh, 590, 445),
      v = fly(t, [[w('pulls') - 0.8, 900, 600, 1.1], [w('open'), 920, 600, 1.14], [w('by'), 1000, 610, 1.24]]);
    return (
      <Set id="stage" v={v}>
        <Rays x={1180} y={560} n={16} r={1300} c="#fff6bf" o={0.55 * open} a={t * 5} />
        <Glow x={1180} y={560} r={620} c="#fffbe0" o={0.8 * open} />
        <Curtain t={t} down={1} open={open} x0={-120} x1={2040} y0={-120} y1={1010} arch={false} />
        <g fill="none" strokeLinecap="round">
          <path d={`M${ax + 34} -120L${ax} ${ay}L${bx} ${by}Q${bx - 10} ${by + 90} ${bx + 6 + sn(t, 1.1) * 8} ${by + 170}`} stroke={INK} strokeWidth={17} />
          <path d={`M${ax + 34} -120L${ax} ${ay}L${bx} ${by}Q${bx - 10} ${by + 90} ${bx + 6 + sn(t, 1.1) * 8} ${by + 170}`} stroke="#ffd96a" strokeWidth={9} />
          <path transform={`translate(${bx + 6 + sn(t, 1.1) * 8} ${by + 166})`} d="M-15 0H15L22 58H-22Z" fill="#ffd96a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>
        <Pn t={t} id="nanipull" x={X} y={Y} gh={gh} mood={t > w('open') ? 'smile' : 'stern'} lx={0.8} ly={-0.2} seed={0.5} a={-tug * 0.05} shadow />
        {/* the fists again, over the cord */}
        <Fists x={ax} y={ay} x2={bx} y2={by} k={gh / 1236} />
        {/* two small words come out from behind the curtain */}
        <Sentence t={t} ps={[BY, part('WHOM?', 'doer')]} s={86} x0={1010} y={990} at={[w('two') + 0.05, w('small') + 0.1]} each={() => ({mood: 'smile', lx: -0.8})} />
      </Set>
    );
  }
  const s = 212,
    ps = [BY, part('WHOM?', 'doer')],
    at = [w('by') + 0.02, w('whom') + 0.14],
    l = layC(ps, s, 960),
    v = knock(knock(fly(t, [[w('by') - 0.6, 960, 660, 1.05], [L(12) + 0.4, 960, 670, 1.16]]), t, at[0], 16), t, at[1], 24);
  return (
    <Set id="stage" v={v} blur>
      <Rays x={960} y={700} n={18} r={1500} c="#fff6bf" o={0.6} a={t * 5} />
      <Curtain t={t} down={1} open={0.93} x0={-120} x1={2040} y0={-120} y1={1010} arch={false} />
      <Sentence t={t} ps={ps} s={s} cx={960} y={990} at={at} each={(i) => (i ? {mood: 'brave', lx: 0} : {})} />
      {ps.map((p, i) => (
        <Dust key={i} t={t} a={at[i]} x={l.c[i]} y={990} w={bw(p.w, s)} />
      ))}
    </Set>
  );
};
/** small knuckles drawn over the cord, so that the cord is inside the fists */
const Fists: React.FC<{x: number; y: number; x2: number; y2: number; k: number}> = ({x, y, x2, y2, k}) => (
  <g fill="#d2935f" stroke={INK} strokeWidth={3}>
    {[[x, y], [x2, y2]].map(([X, Y]) => [0, 1, 2, 3].map((i) => <rect key={`${X}${i}`} x={X - 15 * k * 1.5} y={Y - 34 * k + i * 16 * k} width={42 * k} height={17 * k} rx={8 * k} />))}
  </g>
);

/* 12  Silence. The cat leaves the room. "It was eaten by someone" ... Give me a name, or give me nothing. */
const S12: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(12, x, n),
    n = shot(t, [w('it') - 0.5, w('nani') - 0.3, w('by', 2) - 0.45]),
    s = 100,
    Y = 1046;
  if (n === 0) {
    const c = pr(t, w('cat') - 0.1, w('it') - 0.2, (x) => x),
      v = fly(t, [[L(12) - 0.4, 960, 600, 1.12], [w('it'), 1000, 610, 1.18]], 0.4);
    return (
      <Set id="veranda" v={v}>
        <Shimmer t={t} y0={570} y1={780} x0={650} x1={1260} n={18} />
        <Pn t={t} id="naniask" x={420} y={1000} gh={VH} mood="stern" lx={0.9} seed={0.5} shadow />
        <Pn t={t} id="boyprim" x={860} y={1000} gh={VH} mood="prim" lx={sn(t, 3) * 0.7} ly={-0.8} seed={0.2} shadow />
        <Pn t={t} id="girlsorry" x={1130} y={1000} gh={VH} mood="guilty" lx={-0.6} ly={0.8} seed={0.8} shadow />
        <Pn t={t} id="tinyclean" x={1400} y={1000} gh={VH} mood="worry" lx={c > 0.3 ? 0.8 : -0.8} ly={0.5} seed={1.4} shadow />
        {t < w('cat') - 0.1 ? <Cat t={t} x={700} y={1048} s={1.2} lx={0.9 * sn(t, 1.2)} /> : <Cat t={t} x={mix(700, 2150, c)} y={1048} s={1.2} pose="walk" step={t * 4.6} mood="shut" />}
      </Set>
    );
  }
  const ps = [part('IT', 'thing'), WAS, EATEN, BY, part('SOMEONE', 'doer')],
    l = layC(ps, s, 960);
  if (n === 2) {
    const sh = Math.sin((t - w('shakes')) * 9) * cl((t - w('shakes') + 0.2) * 3) * cl((w('by', 2) - t) * 2),
      v = fly(t, [[w('nani') - 0.4, 960, 560, 1.2], [w('by', 2), 940, 530, 1.32]]);
    return (
      <Set id="veranda" v={v} blur>
        <g transform={`translate(${sh * 5} 0)`}>
          <Pn t={t} id="naniask" x={880} y={1170} gh={1000} mood="stern" lx={-sh * 0.9} shut={0.9} seed={0.5} a={sh * 1.3} />
        </g>
        {[-1, 1].map((d) => (
          <path key={d} d={`M${878 + d * 150} 190Q${878 + d * 186} 270 ${878 + d * 150} 350M${878 + d * 190} 215Q${878 + d * 216} 270 ${878 + d * 190} 325`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={cl(d * sh * 1.6)} />
        ))}
      </Set>
    );
  }
  if (n === 1) {
    const at = [w('it') + 0.06, w('was') + 0.06, w('eaten') + 0.08, w('by') + 0.08, w('someone') + 0.1],
      v = fly(t, [[w('it') - 0.6, 960, 620, 1.12], [w('nani'), 960, 650, 1.08]]);
    return (
      <Set id="veranda" v={v}>
        <Shimmer t={t} y0={570} y1={780} x0={650} x1={1260} n={26} />
        <Pn t={t} id="boyprim" x={740} y={985} gh={VH} mood="prim" lx={0.5} ly={-0.4} say={talk(t, w('it') - 0.1, w('someone') + 0.5)} seed={0.2} shadow />
        <Pn t={t} id="girlsorry" x={1080} y={985} gh={VH} mood="worry" lx={0.8} ly={0.7} seed={0.8} shadow />
        <Pn t={t} id="tinyclean" x={1330} y={985} gh={VH} mood="shock" lx={-0.6} ly={0.6} seed={1.4} shadow />
        <Sentence t={t} ps={ps} s={s} from="below" cx={960} y={Y} at={at} dot={at[4] + 0.3} each={(i) => (i === 4 ? {ghost: true, mood: 'sly', hat: 'bowler', lx: sn(t, 1.4)} : {lx: 0.6})} />
      </Set>
    );
  }
  const off = pr(t, w('leave') - 0.05, w('out') + 0.75, ei),
    nm = pr(t, w('name') - 0.35, w('name'), eo) * (1 - pr(t, w('nothing', 2) - 0.25, w('nothing', 2) + 0.05, ei)),
    dot = pr(t, w('nothing', 2) - 0.05, w('nothing', 2) + 0.2, back),
    grey = pr(t, w('new') - 0.3, w('new')),
    v = fly(t, [[w('by', 2) - 0.5, 962, 660, 1.07], [w('new'), 968, 660, 1.1], [w('name'), 962, 660, 1.08], [L(13) + 0.5, 958, 650, 1.1]]),
    tip = off > 0 ? 0 : Math.max(0, Math.sin(cl((t - w('new') - 0.2) / 0.7) * Math.PI));
  return (
    <Set id="veranda" v={v}>
      <Shimmer t={t} y0={570} y1={780} x0={650} x1={1260} n={26} />
      <Leaves t={t} n={5} x0={-60} x1={1980} y0={200} y1={820} v={130} seed={8} />
      <Pn t={t} id="naniask" x={520} y={985} gh={VH} mood="stern" lx={0.9} ly={0.4} say={talk(t, w('by', 2) - 0.2, w('out') + 0.3) + talk(t, w('name') - 0.4, w('nothing', 2) + 0.4)} seed={0.5} shadow />
      <Pn t={t} id="boyprim" x={930} y={985} gh={VH} mood={off > 0 ? 'worry' : 'prim'} lx={0.7} ly={0.6} seed={0.2} shadow />
      {ps.slice(0, 3).map((p, i) => (
        <Block key={i} t={t} w={p.w} k={p.k} x={l.c[i]} y={Y} s={s} seed={i} lx={0.8} mood={dot > 0.5 ? 'smile' : 'calm'} />
      ))}
      {off < 1 && <Block t={t} w="BY" k="by" x={l.c[3] + off * 1500} y={Y} s={s} step={off > 0 ? t * 5 : undefined} o={1 - grey * 0.25} />}
      {off < 1 && <Block t={t} w="SOMEONE" k="doer" ghost x={l.c[4] + off * 1500} y={Y - tip * 26} s={s} step={off > 0 ? t * 5 : undefined} mood={grey > 0.5 ? 'sad' : 'sly'} hat="bowler" lx={off > 0 ? 0.9 : -0.6} o={1 - grey * 0.2} />}
      {nm > 0 && (
        <g>
          <Block t={t} w="BY" k="by" x={l.c[3]} y={Y - (1 - nm) * 700} s={s} />
          <Gap t={t} x={l.c[4]} y={Y - (1 - nm) * 700} w={bw('SOMEONE', s)} s={s} mark="A NAME" pulse={1} />
        </g>
      )}
      {dot > 0 && <circle cx={l.c[2] + bw('EATEN', s) / 2 + 48} cy={Y - 24} r={24 * dot} fill={INK} />}
      <Bang t={t} a={w('nothing', 2)} x={l.c[2] + bw('EATEN', s) / 2 + 48} y={Y - 24} r={80} c="#fff" />
    </Set>
  );
};

/* 13  "By him," says the second. "By her," says the first. The smallest one looks at them both. There is chocolate behind her ear. */
const S13: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(13, x, n),
    n = shot(t, [w('smallest') - 0.3, w('chocolate') - 0.35]);
  const X0 = 960,
    TY = 1000;
  if (n === 0) {
    const s = 88,
      him = [BY, part('HIM', 'doer')],
      her = [BY, part('HER', 'doer')],
      a = lay(him, s, 440),
      b = lay(her, s, 1094),
      fly1 = pr(t, w('by') - 0.15, w('him') + 0.4, (x) => x),
      fly2 = pr(t, w('by', 2) - 0.15, w('her') + 0.4, (x) => x),
      arc = (p: number) => Math.pow(Math.sin(p * Math.PI), 0.55) * 560,
      v = fly(t, [[L(13) - 0.4, 1010, 620, 1.1], [w('second'), 980, 630, 1.07], [w('first'), 940, 630, 1.07]]);
    return (
      <Set id="veranda" v={v}>
        <Shimmer t={t} y0={570} y1={780} x0={650} x1={1260} n={26} />
        <Pn t={t} id="boypoint" x={330} y={990} gh={VH} mood={t > w('her') - 0.2 ? 'stern' : 'shock'} lx={0.9} say={talk(t, w('by', 2) - 0.1, w('her') + 0.4)} seed={0.2} shadow />
        <Pn t={t} id="girlpoint" x={1600} y={990} gh={VH} mood={t > w('by', 2) ? 'shock' : 'stern'} lx={-0.9} say={talk(t, w('by') - 0.1, w('him') + 0.4)} seed={0.8} shadow />
        <Pn t={t} id="tinyclean" x={X0} y={TY} gh={VH} mood="worry" lx={t > w('by', 2) ? -0.9 : 0.9} ly={-0.4} seed={1.4} shadow />
        {fly1 > 0 && him.map((p, i) => <Block key={i} t={t} w={p.w} k={p.k} x={mix(1420, a.c[i], fly1)} y={1046 - arc(fly1)} s={s * mix(0.5, 1, fly1)} a={(1 - fly1) * 200} sq={fly1 >= 1 ? land(t, w('him') + 0.4)[1] : 0} mood="brave" lx={-0.9} />)}
        {fly2 > 0 && her.map((p, i) => <Block key={i} t={t} w={p.w} k={p.k} x={mix(560, b.c[i], fly2)} y={1046 - arc(fly2)} s={s * mix(0.5, 1, fly2)} a={(fly2 - 1) * 200} sq={fly2 >= 1 ? land(t, w('her') + 0.4)[1] : 0} mood="brave" lx={0.9} />)}
        <Dust t={t} a={w('him') + 0.4} x={(a.c[0] + a.c[1]) / 2} y={1046} w={380} />
        <Dust t={t} a={w('her') + 0.4} x={(b.c[0] + b.c[1]) / 2} y={1046} w={380} />
      </Set>
    );
  }
  const look = kf(t, [[w('smallest') + 0.2, 0], [w('looks'), -1], [w('looks') + 0.45, -1], [w('both') - 0.05, 1], [w('both') + 0.5, 1], [w('both') + 0.75, 0]]),
    [ex, ey] = hand('tinyclean', X0, 1180, 1500, 172, 178),
    v = n === 1 ? fly(t, [[w('smallest') - 0.4, 960, 560, 1.1], [w('chocolate') - 0.3, 960, 560, 1.2]]) : fly(t, [[w('chocolate') - 0.4, 900, 520, 1.5], [w('behind') + 0.2, ex + 70, ey + 40, 2.5], [L(14) + 0.5, ex + 56, ey + 30, 2.8]], 0.4);
  return (
    <Set id="veranda" v={v} blur>
      <Pn t={t} id="tinyclean" x={X0} y={1180} gh={1500} mood={n === 2 ? 'guilty' : 'calm'} lx={n === 2 ? -0.8 : look} ly={n === 2 ? 0.2 : 0} seed={1.4} />
      {n === 2 && (
        <g>
          <circle cx={ex + 4} cy={ey} r={mix(58, 32, pr(t, w('behind') - 0.2, w('ear')))} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="15 9" strokeDashoffset={-t * 40} opacity={pr(t, w('behind') - 0.2, w('behind'))} />
          <Twinkle t={t} a={w('ear') - 0.1} x={ex - 30} y={ey - 32} r={18} />
        </g>
      )}
    </Set>
  );
};

/* 14  She takes a deep breath. "I ate the cake," she says. "I opened the window. I blamed the cat." ... courage to stand in front of a verb. */
const I = part('I', 'doer');
const S14: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(14, x, n),
    n = shot(t, [w('i') - 0.32, w('takes', 2) - 0.45]);
  if (n === 0) {
    const puff = pr(t, w('deep') - 0.4, w('breath') + 0.2),
      v = fly(t, [[L(14) - 0.4, 960, 600, 1.1], [w('i'), 960, 580, 1.26]]);
    return (
      <Set id="veranda" v={v} blur>
        <Pn t={t} id="tinybrave" x={960} y={1190} gh={1440} mood="brave" shut={puff > 0.2 && puff < 0.96 ? 1 : 0} puff={puff} lx={0.3} seed={1.4} />
        <Leaves t={t} n={10} x0={300} x1={1700} y0={300} y1={800} v={mix(120, 520, puff)} seed={5} />
      </Set>
    );
  }
  if (n === 1) {
    const s = 84,
      rows = [[I, ATE, CAKE], [I, OPENED, TW], [I, part('BLAMED', 'verb'), part('THE CAT', 'thing')]],
      at = [[w('i'), w('ate'), w('cake')], [w('i', 2), w('opened'), w('window')], [w('i', 3), w('blamed'), w('cat')]],
      v = fly(t, [[w('i') - 0.4, 960, 540, 1.14], [w('cake') + 0.6, 960, 560, 1.12], [w('three'), 960, 590, 1.06], [w('active') + 0.5, 960, 590, 1.08]]);
    return (
      <Set id="stage" v={v}>
        <Tiers />
        {rows.map((r, i) => (
          <g key={i}>
            <Sentence t={t} ps={r} s={s} x0={226} y={TIER[i] - 12} from="pop" at={at[i].map((a) => a + 0.08)} each={(j) => (j === 0 ? {mood: 'brave', lx: 0.6, y: TIER[i] - 12 - (t > w('three') + i * 0.18 ? Math.abs(Math.sin(cl((t - w('three') - i * 0.18) / 0.5) * Math.PI)) * 34 : 0)} : {lx: -0.7})} />
            <Tick t={t} a={w('sentences') + i * 0.2} x={226 + lay(r, s, 0).w + 74} y={TIER[i] - 84} s={56} />
          </g>
        ))}
        <Sign t={t} a={w('sentences') - 0.1} x={1380} y={222} s={82}>
          ACTIVE
        </Sign>
        <Pn t={t} id="tinybrave" x={1570} y={1056} gh={800} mood={t > w('three') ? 'smile' : 'brave'} lx={-0.7} ly={-0.2} say={talk(t, w('i') - 0.1, w('cake') + 0.4) + talk(t, w('i', 2) - 0.1, w('window') + 0.4) + talk(t, w('i', 3) - 0.1, w('cat') + 0.4)} seed={1.4} shadow />
        {t > w('cat') - 0.1 && <Cat t={t} x={mix(1900, 1330, pr(t, w('cat') - 0.1, w('three') + 0.2, eo))} y={TIER[2] - 12} s={0.95} flip pose={t < w('three') + 0.1 ? 'walk' : 'sit'} step={t * 4} lx={-0.6} mood={t > w('three') + 0.1 ? 'proud' : 'calm'} />}
      </Set>
    );
  }
  const s = 250,
    bow = pr(t, w('verb') - 0.05, w('verb') + 0.5),
    v = fly(t, [[w('takes', 2) - 0.5, 960, 640, 1.08], [w('verb'), 960, 660, 1.16], [L(15) + 0.4, 960, 660, 1.2]]);
  return (
    <Set id="stage" v={v} blur>
      <Shaft x={560} y={1040} w={520} o={0.3 + 0.6 * pr(t, w('stand') - 0.1, w('front'))} from={-140} top={-60} />
      <g transform={`rotate(${-bow * 9} ${1290 - 300} 1036)`}>
        <Block t={t} w="ATE" k="verb" x={1290} y={1036} s={s} mood={bow > 0.3 ? 'serene' : 'stern'} lx={-0.9} ly={0.7} a={bow > 0 ? 0 : -2 + sn(t, 1.8) * 1} />
      </g>
      <Pn t={t} id="tinybrave" x={mix(420, 590, pr(t, w('takes', 2) - 0.5, w('courage')))} y={1044} gh={930} mood={bow > 0.4 ? 'smile' : 'brave'} lx={0.9} ly={-0.5} seed={1.4} walk={t < w('courage') ? t * 3 : undefined} shadow />
      <Twinkle t={t} a={w('front')} x={470} y={640} r={46} />
    </Set>
  );
};

/* 15  It is very quiet. Then the other two step forward. "We ate the cake," they say. Nani wipes her eyes ... */
const S15: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(15, x, n),
    n = shot(t, [w('nani') - 0.35]),
    WE = part('WE', 'doer');
  if (n === 0) {
    const s = 124,
      ps = [WE, ATE, CAKE],
      l = layC(ps, s, 960),
      at = [w('we') + 0.06, w('ate') + 0.08, w('cake') + 0.1],
      st = pr(t, w('step') - 0.35, w('forward') + 0.15),
      join = pr(t, w('forward') + 0.05, at[0], ei),
      v = knock(fly(t, [[L(15) - 0.4, 960, 640, 1.22], [w('other'), 960, 640, 1.2], [w('forward'), 960, 620, 1.12], [w('nani'), 960, 640, 1.14]]), t, at[0], 14);
    return (
      <Set id="veranda" v={v}>
        <Shimmer t={t} y0={570} y1={780} x0={650} x1={1260} n={26} />
        <Pn t={t} id="boyprim" x={mix(500, 690, st)} y={mix(925, 985, st)} gh={mix(640, VH, st)} walk={st > 0 && st < 1 ? t * 3 : undefined} mood={t > w('we') ? 'smile' : st > 0.4 ? 'brave' : 'guilty'} lx={0.5} ly={st > 0.4 ? 0 : 0.7} say={talk(t, w('we') - 0.1, w('cake') + 0.4)} seed={0.2} shadow />
        <Pn t={t} id="girlsorry" x={mix(1420, 1220, st)} y={mix(925, 985, st)} gh={mix(640, VH, st)} walk={st > 0 && st < 1 ? t * 3 + 0.5 : undefined} mood={t > w('we') ? 'smile' : st > 0.4 ? 'brave' : 'guilty'} lx={-0.5} ly={st > 0.4 ? 0 : 0.7} say={talk(t, w('we') - 0.1, w('cake') + 0.4)} seed={0.8} shadow />
        <Pn t={t} id="tinybrave" x={960} y={985} gh={VH} mood={t > w('we') ? 'happy' : st > 0.3 ? 'shock' : 'brave'} lx={st > 0.3 ? sn(t, 1) : 0.2} ly={-0.4} seed={1.4} shadow />
        {/* three small words become one */}
        {t < at[0] && (
          <g>
            <Block t={t} w="I" k="doer" x={mix(960 + 186, l.c[0], join)} y={1036} s={92} mood="brave" lx={join > 0 ? -0.9 : 0} o={1} />
            {st > 0 && <Block t={t} w="I" k="doer" x={mix(mix(500, 560, st), l.c[0], join)} y={mix(1300, 1046, st)} s={92} step={t * 4} mood="brave" lx={0.5} />}
            {st > 0 && <Block t={t} w="I" k="doer" x={mix(mix(1500, 1380, st), l.c[0], join)} y={mix(1300, 1046, st)} s={92} step={t * 4} mood="brave" lx={-0.5} />}
          </g>
        )}
        <Sentence t={t} ps={ps} s={s} from="below" cx={960} y={1050} at={at} dot={at[2] + 0.4} each={(i) => (i === 0 ? {y: 1050, sq: 0.3 * Math.exp(-7 * Math.max(0, t - at[0])) * Math.cos((t - at[0]) * 19), o: t < at[0] ? 0 : 1, mood: 'happy'} : {lx: i === 2 ? -0.8 : 0.4, mood: i === 2 ? 'shock' : 'calm'})} />
        <Bang t={t} a={at[0]} x={l.c[0]} y={940} r={190} n={14} c="#fff" />
        {[0, 1, 2].map((i) => {
          const a = w('cake') + 0.45 + i * 0.16,
            [up] = land(t, a, 700);
          return up > 5000 ? null : <Fork key={i} x={l.c[2] - 262 + i * 66 + (i > 1 ? 400 : 0)} y={1050 - s * 1.72 - 58 - up} s={92} a={180 + [-9, 6, 9][i]} />;
        })}
      </Set>
    );
  }
  const s = 190,
    tear = ((t - w('wipes')) * 0.55) % 1,
    v = fly(t, [[w('nani') - 0.4, 800, 540, 1.16], [w('best'), 940, 560, 1.14], [L(16) + 0.4, 980, 570, 1.22]]);
  return (
    <Set id="veranda" v={v} blur>
      <Pn t={t} id="naniwipe" x={650} y={1190} gh={1030} mood={t > w('best') - 0.2 ? 'smile' : 'serene'} shut={t > w('best') - 0.2 ? 0 : 1} lx={0.8} ly={0.3} say={talk(t, w('best') - 0.2, w('day') + 0.4)} a={sn(t, 2.8) * 0.8} seed={0.5} />
      {t > w('wipes') && t < w('best') && (
        <path transform={`translate(${hand('naniwipe', 650, 1190, 1030, 282, 178)[0]} ${hand('naniwipe', 650, 1190, 1030, 282, 178)[1] + tear * 60}) scale(1.5)`} d="M0 -12Q9 2 0 8Q-9 2 0 -12Z" fill="#a9defa" stroke={INK} strokeWidth={2.4} opacity={Math.sin(tear * Math.PI)} />
      )}
      {t > w('best') - 0.7 && (
        <g>
          <Glow x={1270} y={760} r={420} c="#fff6bf" o={pr(t, w('pronoun') - 0.2, w('pronoun') + 0.2)} />
          <Block t={t} w="WE" k="doer" x={mix(2000, 1270, pr(t, w('best') - 0.7, w('best') + 0.1, eo))} y={980} s={s} step={t < w('best') + 0.05 ? t * 3.5 : undefined} mood={t > w('pronoun') ? 'happy' : 'smile'} lx={-0.6} />
          <Circle t={t} a={w('pronoun') - 0.1} x={1270} y={808} />
          <Tick t={t} a={w('day') - 0.1} x={1560} y={560} s={92} />
        </g>
      )}
    </Set>
  );
};
/** the teacher's red ring */
const Circle: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => {
  const p = pr(t, a, a + 0.7);
  return p <= 0 ? null : <path d={`M${x + 250} ${y - 140}C${x + 90} ${y - 250} ${x - 330} ${y - 220} ${x - 330} ${y - 10}C${x - 320} ${y + 210} ${x + 330} ${y + 220} ${x + 335} ${y - 10}C${x + 330} ${y - 190} ${x + 60} ${y - 230} ${x - 60} ${y - 205}`} fill="none" stroke="#e23f3f" strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 2`} />;
};

/* 16  Then she opens a cupboard, and takes out a second cake. "The first one was baked by your grandfather." ... */
const Jar: React.FC<{x: number; y: number; txt: string; full: number; c: string; s?: number}> = ({x, y, txt, full, c, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round">
    <path d="M-58 -10V-118Q-58 -136 -40 -136H40Q58 -136 58 -118V-10Q58 0 46 0H-46Q-58 0 -58 -10Z" fill="#bfe3ee" />
    {full > 0 && <path d={`M-54 -6V${-8 - 116 * full}Q-20 ${-22 - 116 * full} 10 ${-12 - 116 * full}T54 ${-10 - 116 * full}V-6Q54 -3 46 -3H-46Q-54 -3 -54 -6Z`} fill={c} strokeWidth={2.4} />}
    <rect x={-50} y={-160} width={100} height={28} rx={8} fill="#c98a55" />
    <path d="M-44 -122V-70" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
    <rect x={-74} y={-88} width={148} height={54} rx={9} fill="#fffaf0" />
    <text y={-46} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={43} fill={INK} stroke="none" textLength={txt.length > 4 ? 134 : 104} lengthAdjust="spacingAndGlyphs">
      {txt}
    </text>
  </g>
);
const Grandpa: React.FC<{t: number; x: number; y: number; gh: number; mood: any; a?: number; lx?: number; say?: number; jars?: boolean}> = ({t, x, y, gh, mood, a = 0, lx = 0, say = 0, jars = true}) => {
  const [lx0, ly0] = hand('grandpa', x, y, gh, 100, 566),
    [rx0] = hand('grandpa', x, y, gh, 760, 566),
    k = gh / 1236;
  return (
    <g transform={`rotate(${a} ${x} ${y})`}>
      <Pn t={t} id="grandpa" x={x} y={y} gh={gh} mood={mood} lx={lx} say={say} seed={0.6} shadow />
      {jars && (
        <g>
          <path d={`M${lx0 - 50 * k} ${ly0 - 22 * k}H${rx0 + 50 * k}L${rx0 + 20 * k} ${ly0 + 8 * k}H${lx0 - 20 * k}Z`} fill="#e6b84a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <Jar x={x - 124 * k} y={ly0 - 22 * k} txt="SUGAR" full={0.96} c="#ffffff" s={k * 1.32} />
          <Jar x={x + 124 * k} y={ly0 - 22 * k} txt="SALT" full={0.04} c="#ffffff" s={k * 1.32} />
        </g>
      )}
    </g>
  );
};
const S16: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(16, x, n),
    n = shot(t, [w('first') - 0.45, w('suddenly') - 0.35, w('why') - 0.2]);
  if (n === 0) {
    const open = pr(t, w('opens') + 0.1, w('cupboard') + 0.45),
      tug = pr(t, w('opens') - 0.3, w('cupboard')) * 26,
      X = 1105,
      Y = 1066 + tug * 0.3,
      [ax, ay] = hand('nanipull', X, Y, KH, 633, 60),
      [bx, by] = hand('nanipull', X, Y, KH, 590, 445),
      out = pr(t, w('takes') - 0.1, w('second') + 0.1),
      v = fly(t, [[L(16) - 0.4, 1240, 620, 1.2], [w('cupboard'), 1330, 580, 1.4], [w('first'), 1360, 570, 1.52]]);
    return (
      <Set id="kitchen" v={v}>
        <Glow x={1580} y={530} r={330} c="#fff2b0" o={0.9 * open} />
        <Cake t={t} x={1580} y={634 + out * 14} s={mix(0.5, 0.62, out)} />
        <Curtain t={t} down={1} open={open * 0.98} x0={1250} x1={1912} y0={414} y1={622} arch={false} />
        <path d="M1246 410H1920" stroke={INK} strokeWidth={13} />
        <path d="M1246 410H1920" stroke="#ffd96a" strokeWidth={7} />
        <g fill="none" strokeLinecap="round">
          <path d={`M1262 410Q${ax + 30} 380 ${ax} ${ay}L${bx} ${by}Q${bx - 8} ${by + 60} ${bx + sn(t, 1.1) * 7} ${by + 120}`} stroke={INK} strokeWidth={13} />
          <path d={`M1262 410Q${ax + 30} 380 ${ax} ${ay}L${bx} ${by}Q${bx - 8} ${by + 60} ${bx + sn(t, 1.1) * 7} ${by + 120}`} stroke="#ffd96a" strokeWidth={7} />
        </g>
        <Pn t={t} id="nanipull" x={X} y={Y} gh={KH} mood={t > w('takes') ? 'smile' : 'calm'} lx={0.9} ly={0.2} seed={0.5} />
        <Fists x={ax} y={ay} x2={bx} y2={by} k={KH / 1236} />
        <Cat t={t} x={868} y={640} s={0.9} lx={0.9} mood={open > 0.3 ? 'wow' : 'calm'} />
        <Sparks t={t} n={12} x={1300} y={430} w={560} h={190} r={16} c="#fff" />
        <Twinkle t={t} a={w('cake')} x={1700} y={470} r={46} />
      </Set>
    );
  }
  if (n === 1) {
    const s = 72,
      ps = [part('THE FIRST\nONE', 'thing'), WAS, part('BAKED', 'verb'), BY, part('YOUR\nGRANDFATHER', 'doer')],
      l = layC(ps, s, 960),
      at = [w('first') + 0.1, w('was') + 0.06, w('baked') + 0.08, w('by') + 0.06, w('grandfather') + 0.1],
      gp = pr(t, w('your') - 0.35, w('grandfather') + 0.05, eo),
      v = fly(t, [[w('first') - 0.5, 900, 640, 1.06], [w('grandfather'), 980, 640, 1.09], [w('suddenly'), 980, 640, 1.12]]);
    return (
      <Set id="kitchen" v={v}>
        <Cake t={t} x={322} y={644} s={0.7} />
        <Pn t={t} id="naniask" x={650} y={1064} gh={KH} mood="calm" lx={0.8} say={talk(t, w('first') - 0.3, w('grandfather') + 0.6)} seed={0.5} />
        {gp > 0 && <Grandpa t={t} x={mix(2300, 1420, gp)} y={1064} gh={KH} mood={t > w('grandfather') + 0.3 ? 'smile' : 'calm'} lx={-0.7} jars={false} />}
        <Sentence t={t} ps={ps} s={s} from="below" cx={960} y={1072} at={at} each={(i) => ({lx: i < 4 ? 0.7 : 0, mood: i === 4 ? 'smile' : 'calm'})} />
      </Set>
    );
  }
  if (n === 2) {
    const got = (i: number) => t > w('everybody') + 0.1 + i * 0.22,
      sour = t > w('understands') + 0.1,
      v = fly(t, [[w('suddenly') - 0.4, 960, 600, 1.12], [w('why'), 960, 590, 1.24]]);
    const m = (i: number): any => (sour ? 'sour' : got(i) ? 'shock' : 'calm');
    return (
      <Dining
        v={v}
        back={
          <g>
            <Pn t={t} id="boyprim" x={690} y={DY} gh={DH} mood={m(0)} lx={0} ly={sour ? -0.5 : 0} seed={0.2} a={sour ? sn(t, 0.35) * 0.8 : 0} />
            <Pn t={t} id="girlsorry" x={980} y={DY} gh={DH} mood={m(1)} lx={0} ly={0} seed={0.8} />
            <Pn t={t} id="tinyclean" x={1260} y={DY} gh={DH} mood={m(2)} lx={0} ly={0} seed={1.4} />
          </g>
        }
      >
        <Plate t={t} x={760} y={960} s={0.95} forks={3} />
        <Cat t={t} x={1450} y={962} s={1.12} mood="shut" />
      </Dining>
    );
  }
  const v = fly(t, [[w('why') - 0.3, 860, 540, 1.2], [w('tasted'), 850, 520, 1.3], [L(17) + 0.4, 850, 520, 1.36]]),
    bow = pr(t, w('that') + 0.2, w('that') + 0.7);
  return (
    <Set id="kitchen" v={v}>
      <Grandpa t={t} x={850} y={1090} gh={860} mood={bow > 0.3 ? 'happy' : 'guilty'} lx={0.7 * sn(t, 1.6)} />
      <Twinkle t={t} a={w('tasted')} x={hand('grandpa', 850, 1090, 860, 330, 330)[0]} y={hand('grandpa', 850, 1090, 860, 330, 330)[1]} r={40} />
      <Bang t={t} a={w('that')} x={936} y={520} r={92} c="#e23f3f" />
    </Set>
  );
};

/* 17  So when you read that something was taken, or changed, or decided ... And ask, by whom? As for the second cake, it was eaten. By everybody. */
const S17: React.FC<T> = ({t}) => {
  const w = (x: string, n = 1) => wd(17, x, n),
    n = shot(t, [w('look') - 0.4, w('as') - 0.12, LE(17) + 1.15]);
  const verbs: [number, string][] = [
      [w('taken'), 'TAKEN'],
      [w('changed'), 'CHANGED'],
      [w('decided'), 'DECIDED'],
    ],
    k = Math.max(1, shot(t, verbs.map((q) => q[0] - 0.05))),
    vb = verbs[k - 1][1];
  if (n < 2) {
    const s = 94,
      ps = [part('SOMETHING', 'thing'), WAS, part(vb, 'verb')],
      l = lay(ps, s, 190),
      Y = 990,
      gx = l.end + 16 + 112,
      since = t - verbs[k - 1][0] + 0.05,
      flip = 0.3 * Math.exp(-8 * since) * Math.cos(since * 20);
    if (n === 0) {
      const v = fly(t, [[L(17) - 0.4, 700, 620, 1.2], [w('taken'), 930, 640, 1.12], [w('matters'), 960, 650, 1.1], [w('look'), 990, 650, 1.14]]);
      // three things happen, and each time all we see is an arm from outside the picture
      const take = pr(t, w('taken') - 0.55, w('taken') + 0.02, eo) - pr(t, w('taken') + 0.1, w('taken') + 0.7, ei),
        pot = t < w('taken') + 0.1 ? 0 : pr(t, w('taken') + 0.1, w('taken') + 0.7, ei),
        paint = pr(t, w('changed') - 0.5, w('changed') + 0.02, eo) - pr(t, w('changed') + 0.25, w('changed') + 0.8, ei),
        stampp = pr(t, w('decided') - 0.45, w('decided') + 0.02, eo) - pr(t, w('decided') + 0.2, w('decided') + 0.8, ei),
        red = t > w('changed');
      return (
        <Set id="town" v={v}>
          {/* a plant on the wall */}
          <g transform={`translate(860 ${612 - pot * 900})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round">
            <path d="M0 -58Q-70 -90 -62 -150Q-14 -136 0 -70Q10 -150 60 -164Q74 -100 0 -58Z" fill="#8cc466" />
            <path d="M-40 -62H40L30 0H-30Z" fill="#d98a5c" />
            <rect x={-46} y={-76} width={92} height={20} rx={5} fill="#e39d70" />
          </g>
          {take > 0 && <Arm from={[900, -120]} to={[860, mix(-200, 510, take)]} />}
          {/* a sign on the wall */}
          <g transform="translate(1160 540)" stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M-12 74H12V-20H-12Z" fill="#c98a55" />
            <g transform={red ? 'scale(-1 1)' : undefined}>
              <path d="M-120 -92H70L128 -46L70 0H-120Z" fill={red ? '#c9a6e0' : '#8cc466'} />
              <path d="M-84 -46H40M10 -72L44 -46L10 -20" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
            </g>
          </g>
          {paint > 0 && <Arm from={[1500, -140]} to={[mix(1500, 1250, paint), mix(-200, 430, paint)]} />}
          {/* a paper */}
          <g transform="translate(1440 560) rotate(3)" stroke={INK} strokeWidth={4.5} strokeLinejoin="round">
            <rect x={-74} y={-190} width={148} height={190} rx={6} fill="#fffdf6" />
            <path d="M-50 -160H50M-50 -134H50M-50 -108H20" stroke="#b7aaa0" strokeWidth={7} strokeLinecap="round" />
            {t > w('decided') && <circle cx={14} cy={-52} r={34} fill="none" stroke="#e23f3f" strokeWidth={9} />}
            {t > w('decided') && <path d="M0 -54l10 12l20 -22" fill="none" stroke="#e23f3f" strokeWidth={9} strokeLinecap="round" />}
          </g>
          {stampp > 0 && <Arm from={[1760, -140]} to={[mix(1760, 1470, stampp), mix(-200, 470, stampp)]} />}
          <Sentence t={t} ps={ps} s={s} x0={190} y={Y} at={[w('something') + 0.05, w('was') + 0.08, w('taken') + 0.05]} each={(i) => (i === 2 && k > 1 ? {sq: flip} : {lx: 0.6, ly: -0.5})} />
          <Gap t={t} x={gx} y={Y} w={208} s={s} o={pr(t, w('matters') - 0.4, w('matters'))} pulse={t > w('who') - 0.1 ? 2 : 0.6} />
        </Set>
      );
    }
    if (t < w('ask') - 0.35) {
      // the light looks along the sentence, word by word, until it finds the empty place
      const S = 88,
        m = lay(ps, S, 190),
        g = m.end + 14 + 104,
        find = kf(t, [[w('look') - 0.2, m.c[0]], [w('look') + 0.35, m.c[1]], [w('empty') - 0.5, m.c[2]], [w('empty') - 0.05, g]]);
      return (
        <Set id="town" v={fly(t, [[w('look') - 0.5, 960, 650, 1.08], [w('ask'), 975, 660, 1.12]])}>
          <Shaft x={find} y={Y} w={find > g - 40 ? 330 : 430} o={0.95} from={(960 - find) * 0.4} top={-60} />
          <Sentence t={t} ps={ps} s={S} x0={190} y={Y} each={(i) => ({lx: cl((find - m.c[i]) / 200, -1, 1), ly: -0.2, mood: t > w('empty') ? 'worry' : 'calm'})} />
          <Gap t={t} x={g} y={Y} w={194} s={S} pulse={t > w('empty') ? 2.6 : 0.5} />
        </Set>
      );
    }
    const at = [w('by') + 0.02, w('whom') + 0.06],
      bw2 = [BY, part('WHOM?', 'doer')],
      vx = 640 + bw(vb, s) / 2,
      q = lay(bw2, s, 640 + bw(vb, s) + 16),
      put = t > at[0] - 0.05,
      v = knock(knock(fly(t, [[w('ask') - 0.4, 1130, 740, 1.4], [w('by') - 0.1, 1182, 740, 1.4], [w('as'), 1182, 740, 1.46]]), t, at[0], 12), t, at[1], 16);
    return (
      <Set id="town" v={v}>
        <Shaft x={put ? (q.c[0] + q.c[1]) / 2 : 640 + bw(vb, s) + 120} y={Y} w={put ? 640 : 330} o={pr(t, w('empty') - 0.2, w('empty') + 0.1) * 0.95} from={-120} top={-60} />
        <Block t={t} w={vb} k="verb" x={vx} y={Y} s={s} lx={0.9} mood={put ? 'smile' : 'calm'} />
        {!put && <Gap t={t} x={640 + bw(vb, s) + 120} y={Y} w={208} s={s} pulse={2.4} />}
        <Sentence t={t} ps={bw2} s={s} x0={640 + bw(vb, s) + 16} y={Y} at={at} each={(i) => (i ? {mood: 'brave', lx: 0} : {})} />
        <Dust t={t} a={at[0]} x={q.c[0]} y={Y} w={180} />
        <Dust t={t} a={at[1]} x={q.c[1]} y={Y} w={400} />
      </Set>
    );
  }
  if (n === 2) {
    const s = 90,
      ps = [part('IT', 'thing'), WAS, EATEN, BY, part('EVERYBODY', 'doer')],
      l = layC(ps, s, 960),
      at = [w('it', 3) + 0.03, w('was', 2) + 0.05, w('eaten') + 0.06, w('by', 2) + 0.05, w('everybody') + 0.1],
      eat = 1 - pr(t, w('eaten') + 0.1, LE(17) + 0.25, (x) => x),
      joy = t > w('everybody'),
      G = 660,
      v = fly(t, [[w('as') - 0.4, 960, 610, 1.18], [w('cake') + 0.2, 960, 620, 1.14], [w('everybody') + 0.3, 960, 630, 1.1], [LE(17) + 1.6, 960, 630, 1.12]]),
      fk = (i: number) => {
        const p = (t * 1.1 + i / 5) % 1;
        return Math.sin(p * Math.PI);
      };
    return (
      <Set id="house" v={v}>
        <Shimmer t={t} y0={690} y1={800} x0={1250} x1={1900} n={20} />
        <Bunting t={t} x0={744} x1={1880} y={300} y1={260} n={15} sag={60} />
        <Balloon t={t} x={1700} y={420} r={48} c="#ffd044" seed={0.2} />
        <Balloon t={t} x={1790} y={470} r={48} c="#7ad2f3" seed={0.6} />
        <Pn t={t} id="naniask" x={440} y={925} gh={G} mood={joy ? 'happy' : 'smile'} lx={0.8} seed={0.5} shadow />
        <Pn t={t} id="boyprim" x={700} y={915} gh={G} mood={joy ? 'laugh' : 'smile'} lx={0.6} seed={0.2} shadow />
        <Pn t={t} id="girlsorry" x={1200} y={915} gh={G} mood={joy ? 'happy' : 'smile'} lx={-0.6} seed={0.8} shadow />
        <Pn t={t} id="tinyclean" x={1370} y={930} gh={G} mood={joy ? 'laugh' : 'happy'} lx={-0.6} seed={1.4} shadow />
        <Grandpa t={t} x={1610} y={925} gh={G} mood={joy ? 'happy' : 'smile'} lx={-0.8} jars={false} />
        {/* the garden table */}
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <ellipse cx={950} cy={968} rx={210} ry={18} fill="#5b4a55" opacity={0.25} stroke="none" />
          <path d="M934 760V960H966V760Z" fill="#fff" />
          <path d="M860 966Q950 930 1040 966" fill="none" strokeWidth={12} />
          <path d="M720 742V800Q760 822 800 800Q840 822 880 800Q920 822 960 800Q1000 822 1040 800Q1080 822 1120 800Q1160 822 1180 800V742Z" fill="#fff" />
          <ellipse cx={950} cy={742} rx={230} ry={30} fill="#fffdf9" />
        </g>
        <Cake t={t} x={950} y={746} s={0.95} left={eat} lit={eat > 0.98} />
        {eat < 0.99 &&
          eat > 0.02 &&
          [[-1, 40, 0], [-1, 120, 1], [1, 185, 2], [-1, 195, 3]].map(([d, h, i]) => (
            <Fork key={i} x={950 + d * mix(330, 150, fk(i))} y={746 - h} s={92} a={d * mix(-52, -96, fk(i))} />
          ))}
        <Cat t={t} x={1130} y={746} s={0.86} icing={eat < 0.8} mood={eat < 0.8 ? 'proud' : 'calm'} lx={-0.9} />
        <Sentence t={t} ps={ps} s={s} from="below" cx={960} y={1056} at={at} dot={at[4] + 0.3} each={(i) => ({mood: i === 4 ? 'laugh' : 'smile', lx: 0})} />
        <Dust t={t} a={at[4]} x={l.c[4]} y={1056} w={560} />
        <Confetti t={t} a={at[4]} x={960} y={420} n={90} v={1500} life={3.2} />
        <Curtain t={t} down={pr(t, LE(17) + 0.55, LE(17) + 1.12, ei)} x0={-120} x1={2040} y0={-120} y1={1010} arch={false} />
      </Set>
    );
  }
  /* the curtain opens for the last time: the whole lesson on three shelves */
  const a0 = LE(17) + 1.1,
    s = 74,
    open = pr(t, a0 + 0.25, a0 + 1.25),
    rows: [Part[], string, number][] = [
      [[SOMEBODY, ATE, CAKE], 'doer in front', 50],
      [[CAKE, WAS, EATEN], 'be + past participle', 48],
      [[BY, part('WHOM?', 'doer')], 'when it matters who did it', 54],
    ],
    sneak = pr(t, a0 + 3.4, a0 + 6.4, (x) => x),
    v = fly(t, [[a0 - 0.1, 960, 590, 1.05], [a0 + 6, 960, 590, 1.1]]);
  return (
    <Set id="stage" v={v}>
      <Tiers />
      {rows.map(([r, txt, fs], i) => {
        const a = a0 + 1 + i * 0.7,
          W = lay(r, s, 0).w,
          tx = 226 + W + 30,
          tw0 = 1716 - tx;
        return (
          <g key={i}>
            <Sentence t={t} ps={r} s={s} x0={226} y={TIER[i] - 12} each={(j) => ({s: s * popIn(t, a + j * 0.14), mood: t > a + 1.2 ? 'smile' : 'calm', lx: sneak > 0 ? cl((mix(-120, 1420, sneak) - 226 - j * 330) / 300, -1, 1) : 0, ly: sneak > 0 ? 0.7 : 0})} />
            <Sign t={t} a={a + 0.5} x={i === 0 ? tx + tw0 / 2 : tx + (i === 1 ? 290 : 440)} y={TIER[i] - 78} s={fs}>
              {txt}
            </Sign>
          </g>
        );
      })}
      <Cat t={t} x={1600} y={1064} s={1.05} icing mood={sneak > 0.75 ? 'wow' : 'proud'} lx={-0.8} />
      {sneak > 0 && <Block t={t} w="?" k="doer" x={mix(-120, 1420, sneak)} y={1066} s={62} step={sneak < 1 ? t * 3.6 : undefined} mood={sneak > 0.97 ? 'shock' : 'sly'} lx={sneak > 0.97 ? 0 : 0.8} arms={[null, [1.15, -1.5]]} fork={1} />}
      <Curtain t={t} down={1} open={open} x0={-120} x1={2040} y0={-120} y1={1010} arch={false} />
    </Set>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, from: ['#ffd044', 480, 520]},
  {C: S3, k: 'dis'},
  {C: S4, from: ['#ffd23a', 960, 900]},
  {C: S5, k: 'dis'},
  {C: S6, k: 'dis'},
  {C: S7, from: ['#7ad2f3', 400, 700]},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#ffe996', 960, 600]},
  {C: S10, from: ['#f0635a', 700, 600]},
  {C: S11, k: 'dis'},
  {C: S12, k: 'cut'},
  {C: S13, k: 'dis'},
  {C: S14, k: 'dis'},
  {C: S15, k: 'dis'},
  {C: S16, from: ['#fff0ae', 1270, 700]},
  {C: S17, k: 'dis'},
];
