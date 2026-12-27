// "What Did the Cheap Mango Do Wrong?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, L, LE, Layer, Motes, Pic, Place, Poof, Rays, Recap, Roll, Sparks, Streaks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {
  Actor, Board, Bow, Calendar, Chair, Coin, CoinStack, Crate, Folk, Iris, INKY, Kilo, Leaf, MELON, Mango, Melon, Mini, Note, Paddle, Paint, Plan, Pole, PriceTag, Purse, Rs, Shade, Snail, Sun, Table, Tick, Truck, Watch, Wheel, Words, hand, lin, popIn, type Feel,
} from './cast';

type T = {t: number};
const on = (t: number, a: number, b = 1e9) => t >= a && t < b;
/** a hop: up and down once, starting at a */
const hop = (t: number, a: number, h = 40, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI) * h);
/** a wobble after something lands */
const wob = (t: number, a: number, size = 0.18, d = 0.7) => (t < a || t > a + d ? 0 : Math.cos((t - a) * 22) * (1 - (t - a) / d) ** 2 * size);

/** the fruit stall: `behind` stands behind the counter, everything else is in front of it */
const Stall: React.FC<{t: number; v: View; id: string; behind?: any; children?: any}> = ({t, v, id, behind, children}) => (
  <g>
    <Place id="stall" v={v} d={1}>
      <clipPath id={id}>
        <rect x={-200} y={-700} width={2320} height={1628} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{behind}</g>
      {children}
    </Place>
    <Motes t={t} n={18} c="#fff3b0" o={0.6} r={4} />
  </g>
);
/** a branch across the top, with leaves */
const Branch: React.FC<{t: number; x?: number}> = ({t, x = 0}) => (
  <g transform={`translate(${x} 0) rotate(${sn(t, 5) * 0.3})`} strokeLinejoin="round">
    <path d="M2200 -60Q1700 40 1300 92T560 150Q900 170 1310 128Q1820 76 2200 -34Z" fill="#a9713f" stroke="#5b3418" strokeWidth={7} />
    <path d="M1900 0Q1500 90 1200 108" fill="none" stroke="#d29a62" strokeWidth={9} strokeLinecap="round" />
    {[...Array(17)].map((_, i) => (
      <Leaf key={i} x={580 + i * 92} y={146 - i * 9 + (i % 3) * 8} a={(i % 2 ? 40 : 130) + sn(t, 3, rnd(i)) * 6 + rnd(i) * 30} s={1.15 + rnd(i * 3) * 0.6} />
    ))}
  </g>
);
const Cushion: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    {/* carried by three balloons on each side */}
    {[-1, 1].map((d) =>
      [0, 1, 2].map((i) => {
        const bx = d * (232 + i * 42) + sn(t, 2.2, i * 0.3) * 8,
          by = -330 + i * 66 + sn(t, 1.9, i * 0.4 + d) * 8;
        return (
          <g key={`${d}${i}`}>
            <path d={`M${d * 180} 30Q${d * 210} ${by / 2} ${bx} ${by + 52}`} stroke={INKY} strokeWidth={4} fill="none" />
            <ellipse cx={bx} cy={by} rx={40} ry={50} fill={['#ffd35c', '#ff9fb4', '#8cd3ee'][i]} stroke={INKY} strokeWidth={6} />
            <ellipse cx={bx - 13} cy={by - 18} rx={8} ry={14} fill="#fff" opacity=".75" />
          </g>
        );
      }),
    )}
    <path d="M-206 18Q-222 -14 -180 -18Q0 -44 180 -18Q222 -14 206 18Q222 62 178 62Q0 84 -178 62Q-222 62 -206 18Z" fill="url(#gVelvet)" stroke={INKY} strokeWidth={7} />
    <path d="M-150 2Q0 -22 150 2" stroke="#ffc4d6" strokeWidth={9} fill="none" strokeLinecap="round" />
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 196} 56l${d * 6} 34M${d * 196} 56l${d * 20} 26M${d * 196} 56l${d * -8} 30`} stroke="#e39a12" strokeWidth={7} strokeLinecap="round" />
    ))}
  </g>
);

/* 0  This mango costs two hundred. Its brother, from the very same tree, costs eighty. */
const S0: React.FC<T> = ({t}) => {
  const pick = wd(0, 'this'),
    bow = wd(0, 'mango'),
    two = wd(0, 'two') + 0.1,
    few = wd(0, 'few') - 0.15,
    bro = wd(0, 'brother') - 0.2,
    tree = wd(0, 'very'),
    fall = wd(0, 'costs', 2) - 0.45,
    land = fall + 0.42,
    eighty = wd(0, 'eighty'),
    dive = wd(0, 'What') + 0.05,
    inside = dive + 0.42;
  const X1 = 700,
    X2 = 1210,
    HY = 400,
    R = 132;
  let v = fly(t, [[0, 900, 400, 1.42], [1.5, 930, 410, 1.3], [bow, 800, 430, 1.32], [two + 0.3, 780, 440, 1.28], [few - 0.1, 760, 440, 1.36], [few + 0.6, 960, 500, 1.03], [bro + 0.3, 1160, 400, 1.5], [tree - 0.2, 1160, 400, 1.56], [tree + 0.6, 960, 480, 1.04], [fall, 1000, 520, 1.06], [land + 0.15, 1240, 690, 1.3], [dive - 0.05, 1290, 670, 1.42], [inside + 0.1, 1210, 600, 7]]);
  v = knock(knock(knock(v, t, two, 14), t, land, 20), t, eighty, 16);
  const rise = pr(t, pick - 0.55, pick, eo),
    away = pr(t, few - 0.1, few + 0.9, ei),
    ride: P = [X1 - 150 * pr(t, two - 0.6, two) - away * 1000, -away * 260 + sn(t, 2.4) * 6],
    ripe = pr(t, few + 0.2, bro),
    lit = pr(t, few, few + 0.8),
    drop = pr(t, fall, land, (x) => x * x),
    y2 = mix(HY, 640, drop) - hop(t, land + 0.02, 60, 0.42),
    swing = (i: number) => sn(t, 2.6, i * 0.3) * 5 + (t < 1.4 ? sn(t, 0.7, i * 0.5) * 5 * (1 - t / 1.4) : 0);
  const tagY = mix(-420, 470, pr(t, two - 0.35, two, ei)),
    tag8 = mix(-420, 640, pr(t, eighty - 0.32, eighty, ei));
  const mw = fly(t, [[inside, 960, 600, 1.35], [inside + 0.8, 960, 580, 1.12], [LE(0) + 0.8, 1000, 590, 1.2]]),
    tryOn = wd(0, 'did') + 0.35;
  return (
    <g>
      <Paint />
      {t < inside + 0.2 && (
        <g>
          <Place id="orchard" v={v} d={1}>
            {lit > 0 && <Pic id="orchard_lit" x={-96} y={-54} w={2112} op={lit * 0.75} />}
            {/* the weeks go by: the sun crosses the sky three times */}
            {[0, 1, 2].map((i) => {
              const q = pr(t, few + i * 0.36, few + 0.62 + i * 0.36, lin);
              return q > 0 && q < 1 ? <Sun key={i} t={t} x={mix(-160, 2080, q)} y={420 - Math.sin(q * Math.PI) * 300} r={78} mood="joy" /> : null;
            })}
          </Place>
          {on(t, pick - 0.2, few + 0.4) && (
            <Layer v={v}>
              <Rays x={X1} y={HY} c="#fff3b0" o={0.5 * pr(t, bow, bow + 0.4) * (1 - away)} a={t * 12} />
            </Layer>
          )}
          <Layer v={v}>
            <Branch t={t} />
            {[[950, 330, 66], [1450, 340, 72], [1650, 300, 64], [1010, 1000, 0]].map(([x, y, r], i) => (r ? <Mango key={i} t={t} x={x} y={y} r={r} hang arms={false} legs={false} mood={ripe > 0.9 ? 'happy' : 'hum'} green={0.85 * (1 - ripe)} a={swing(i + 4)} seed={i + 2} /> : null))}
            {/* the first brother */}
            {t < pick ? (
              <Mango t={t} x={X1} y={HY} r={R} hang legs mood={t > 1.4 ? 'happy' : 'joy'} lx={1} a={swing(0)} hands={[[-124, 40], [mix(118, 176, Math.abs(sn(t, 0.9))), -30]]} />
            ) : null}
            {rise > 0 && away < 1 && (
              <g transform={`translate(${ride[0]} ${ride[1]})`}>
                <Cushion t={t} x={0} y={mix(1250, 640, rise)} />
                {t >= pick && (
                  <g>
                    <Mango t={t} x={0} y={HY + hop(t, pick, -30, 0.3)} r={R} mood={t > bow ? 'proud' : 'shock'} lx={t > two ? 0.9 : 0} bow={popIn(t, bow)} sq={wob(t, pick + 0.1, 0.12)} hands={t > bow + 0.1 ? [[-112, 60], [126, -6]] : undefined} />
                    {t > two - 0.35 && (
                      <g transform={`translate(320 ${tagY})`}>
                        <path d={`M0 -160V-1400`} stroke={INKY} strokeWidth={6} />
                        <PriceTag t={t} x={0} y={0} s={1.02} v={200} mood="proud" lx={-0.8} legs="hang" a={sn(t, 1.7) * 4 + wob(t, two, 14)} sq={wob(t, two, 0.14)} />
                      </g>
                    )}
                  </g>
                )}
              </g>
            )}
            {t >= pick && t < pick + 1.2 && <Poof t={t} a={pick} x={X1} y={190} r={90} n={9} c="#d8f0a8" />}
            {on(t, bow, few) && <Sparks t={t} n={9} x={X1 - 230} y={200} w={460} h={330} r={22} c="#fff" />}
            {/* where he used to hang */}
            {on(t, tree - 0.1, land) && (
              <g opacity={pr(t, tree - 0.1, tree + 0.2) * (1 - pr(t, fall, land))}>
                <ellipse cx={X1} cy={HY} rx={120} ry={142} fill="#fff" fillOpacity=".35" stroke="#fff" strokeWidth={9} strokeDasharray="26 18" strokeDashoffset={-t * 40} />
              </g>
            )}
            {/* the second brother */}
            {drop < 1 && <Mango t={t} x={X2} y={y2} r={R} hang={drop <= 0} mood={drop > 0 ? 'shock' : t < 1.4 ? 'joy' : t < pick + 0.4 ? 'happy' : t < few ? 'love' : 'happy'} lx={t < few ? -1 : 0} ly={drop > 0 ? 1 : 0} a={drop > 0 ? 0 : swing(1)} suit={popIn(t, bro)} hands={drop > 0 ? [[-130, -70], [130, -70]] : t < 1.4 ? [[-150, 0], [120, 30]] : undefined} />}
            {t > few + 0.5 && (
              <g transform={`translate(0 ${(1 - pr(t, tree, tree + 0.45, eo)) * 420})`}>
                {drop >= 1 && <Mango t={t} x={X2} y={y2} r={R} legs={false} mood={t > dive - 0.3 ? 'worry' : t > eighty ? 'shock' : 'happy'} lx={t > eighty ? 0.9 : 0} sq={wob(t, land, 0.22)} suit={1} hands={[[-118, 20], [124, 10]]} />}
                <Crate t={t} x={X2} y={1010} w={520} heap={9} faces />
              </g>
            )}
            {t > land && t < land + 1 && [0, 1, 2, 3, 4].map((i) => {
              const q = (t - land) / 0.9;
              return q < 1 ? <Mini key={i} x={X2 + (i - 2) * 150 * (0.6 + q)} y={760 - Math.sin(q * Math.PI) * (190 + i * 20) + q * 230} r={44} a={q * 300} face /> : null;
            })}
            <Poof t={t} a={land} x={X2} y={980} r={260} n={14} c="#f3ffd6" />
            {t > eighty - 0.32 && (
              <g transform={`translate(${X2 + 350} ${tag8})`}>
                <PriceTag t={t} x={0} y={0} s={1.02} v={80} mood={t > eighty + 0.3 ? 'worry' : 'happy'} lx={-0.8} legs="stand" sq={wob(t, eighty, 0.16)} />
              </g>
            )}
          </Layer>
          {on(t, few, bro + 0.2) && <Calendar t={t} x={380} y={330} s={1.2 * popIn(t, few) * (1 - pr(t, bro, bro + 0.2))} n={kf(t, [[few + 0.25, 0], [bro - 0.1, 2.98]], lin)} />}
        </g>
      )}
      <Iris id="i0" x={960} y={540} p={pr(t, dive + 0.12, inside + 0.1, ei)}>
        <Place id="mangoworld" v={mw} d={1}>
          {/* a drop of juice for a mirror */}
          <g transform={`translate(1290 560) scale(${1 + sn(t, 1.6) * 0.012} ${1 - sn(t, 1.6) * 0.012})`}>
            <clipPath id="mir">
              <path d="M0 -400C70 -290 250 -140 250 70A250 250 0 0 1 -250 70C-250 -140 -70 -290 0 -400Z" />
            </clipPath>
            <path d="M0 -400C70 -290 250 -140 250 70A250 250 0 0 1 -250 70C-250 -140 -70 -290 0 -400Z" fill="#fff6c4" stroke="#b9640f" strokeWidth={9} />
            <g clipPath="url(#mir)">
              <circle cx={0} cy={60} r={250} fill="#ffe07a" />
              <g transform="scale(-1 1)" opacity=".92">
                <Mango t={t} x={0} y={70} r={118} mood={t > tryOn + 0.25 ? 'worry' : 'happy'} lx={0.7} bow={popIn(t, tryOn)} suit={0} />
              </g>
              <path d="M-170 -60Q-190 60 -120 170" stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" opacity=".7" />
            </g>
            <path d="M0 -400C70 -290 250 -140 250 70A250 250 0 0 1 -250 70C-250 -140 -70 -290 0 -400Z" fill="none" stroke="#b9640f" strokeWidth={9} />
          </g>
          <Mango t={t} x={720} y={740} r={128} mood={t > tryOn + 0.25 ? 'worry' : 'happy'} lx={0.9} shadow bow={popIn(t, tryOn)} a={3} hands={t > tryOn ? [[-124, 40], [124, 40]] : [[-60, 90], [70, 90]]} sq={wob(t, tryOn, 0.1)} />
          <PriceTag t={t} x={400} y={764} s={0.9} v={80} mood="polite" lx={0.8} />
        </Place>
        <Motes t={t} n={34} c="#fffbe0" o={0.9} r={6} />
      </Iris>
    </g>
  );
};

/* 1  A girl with one hundred rupees and a good plan ... and her plan sits down. */
const S1: React.FC<T> = ({t}) => {
  const a = L(1) - 0.32,
    stop = wd(1, 'girl'),
    note = wd(1, 'one') + 0.1,
    plan = wd(1, 'plan') - 0.05,
    kilo = wd(1, 'one', 2),
    walk = wd(1, 'She') - 0.2,
    read = wd(1, 'reads') - 0.05,
    sign = wd(1, 'sign'),
    slump = wd(1, 'sits'),
    down = wd(1, 'down');
  if (t < walk) {
    const v = fly(t, [[a, 720, 620, 1.3], [stop + 0.2, 900, 590, 1.3], [note + 0.4, 960, 560, 1.42], [plan - 0.3, 980, 560, 1.4], [plan + 0.4, 1130, 580, 1.14], [walk, 1160, 580, 1.24]]),
      gx = 830,
      gy = 1000,
      k = 0.62,
      [hx, hy] = hand('offer', gx, gy, k, 75, 352, true),
      q = pr(t, note - 0.5, note, ei),
      jump = hop(t, kilo + 0.55, 70, 0.45) + hop(t, plan, 30, 0.3);
    return (
      <g>
        <Paint />
        <Place id="balcony" v={v} d={1}>
          <Shade x={t < stop ? mix(120, gx, pr(t, a - 0.3, stop, lin)) : gx} y={gy - 2} w={170} />
          {t < stop ? (
            <Actor t={t} id="walk" x={mix(120, gx, pr(t, a - 0.3, stop, lin))} y={gy} k={k} stride={(t - a) * 1.9} mood="happy" lx={0.5} />
          ) : (
            <Actor t={t} id="offer" flip x={gx} y={gy - jump} k={k} mood={t > plan ? 'laugh' : t > note ? 'happy' : 'calm'} lx={0.9} ly={t > note - 0.5 && t < note + 0.2 ? -0.8 : 0.1} sq={wob(t, stop, 0.05)} />
          )}
          {q > 0 && <Note t={t} x={mix(hx + 420, hx + 12, q)} y={mix(hy - 640, hy - 66, q) - jump + sn(t, 1.3) * 5} v={100} s={1.05} a={(1 - q) * 70 + sn(t, 1.7) * 6} />}
          {on(t, note, note + 0.9) && <Sparks t={t} n={8} x={hx - 120} y={hy - 170} w={260} h={190} r={22} c="#fff" />}
          {t > plan - 0.1 && (
            <g>
              <Shade x={1370} y={1000} w={150 * popIn(t, plan)} />
              <Plan t={t} x={1370} y={1000 - hop(t, kilo + 0.55, 90, 0.45) - (1 - popIn(t, plan)) * 300} s={1.5 * popIn(t, plan)} mood={t > kilo ? 'joy' : 'happy'} lx={-0.8} />
            </g>
          )}
          <Snail t={t} x={1500 - (t - a) * 9} y={988} s={0.5} flip />
        </Place>
        <Board t={t} a={kilo + 0.1} b={walk - 0.1} x={1330} y={140} s={66}>
          the plan: 1 kilo
        </Board>
        <Motes t={t} n={16} c="#fff" o={0.5} />
      </g>
    );
  }
  if (t < read) {
    const q = pr(t, walk - 0.2, read + 0.3, lin),
      x = mix(520, 1480, q),
      v = fly(t, [[walk, 640, 660, 1.42], [read, 1130, 640, 1.3]], 0.6);
    return (
      <g>
        <Paint />
        <Place id="market" v={v} d={1}>
          {[[8, 1360], [4, 1700], [3, 2080]].map(([i, x0]) => (
            <Folk key={i} t={t} i={i} x={x0 - q * 900} y={940} h={500} go={1} lx={-0.6} basket mood="happy" />
          ))}
          <Shade x={x} y={1030} w={160} />
          <Actor t={t} id="walk" x={x} y={1032} k={0.52} stride={(t - walk) * 2.1} mood="happy" lx={0.5} />
          <Shade x={x - 400} y={1036} w={130} />
          <Plan t={t} x={x - 400} y={1036} s={1.15} go={1} mood="joy" lx={0.8} />
        </Place>
      </g>
    );
  }
  const tagY = mix(-400, 440, pr(t, sign - 0.4, sign, ei)),
    sag = pr(t, slump, down + 0.1, back),
    seen = t > sign;
  const v = knock(knock(fly(t, [[read, 960, 560, 1.06], [sign, 900, 500, 1.14], [sign + 0.65, 880, 500, 1.18], [slump - 0.25, 1240, 640, 1.18], [down, 1290, 600, 1.24], [LE(1) + 0.8, 1300, 600, 1.29]]), t, sign, 18), t, down, 10);
  return (
    <g>
      <Paint />
      <Stall
        t={t}
        v={v}
        id="c1"
        behind={<Actor t={t} id="sellopen" x={770} y={1140} k={0.66} mood="happy" lx={-0.6} />}
      >
        <Crate t={t} x={1060} y={1000} w={310} heap={9} />
        <g transform={`translate(1060 ${tagY})`}>
          <path d="M0 -160V-1400" stroke={INKY} strokeWidth={6} />
          <PriceTag t={t} x={0} y={0} s={1.25} v={200} mood="proud" lx={-0.6} ly={0.4} legs="hang" a={sn(t, 1.9) * 3 + wob(t, sign, 12)} sq={wob(t, sign, 0.12)} />
        </g>
        {/* the plan loses heart */}
        <g>
          <rect x={1300} y={852} width={270} height={140} rx={10} fill="url(#gWood)" stroke={INKY} strokeWidth={6} />
          <path d="M1300 898H1570M1300 944H1570M1344 852V992M1526 852V992" stroke={INKY} strokeWidth={4} opacity=".4" />
          <Plan t={t} x={1435} y={mix(860, 886, sag)} s={1.2} mood={t > slump ? 'sad' : seen ? 'shock' : 'joy'} lx={-0.8} ly={seen && t < slump ? -0.6 : 0.4} sag={cl(sag)} cup={popIn(t, down + 0.25)} />
        </g>
        {/* she turns to us */}
        <Actor t={t} id="shock" x={350} y={1700 - pr(t, read, read + 0.3, eo) * 170 + hop(t, sign + 0.05, -40, 0.3)} k={0.98} mood={seen ? 'shock' : 'happy'} lx={0.85} ly={-0.5} a={seen ? -3 : 0} />
      </Stall>
    </g>
  );
};

/* 2  The seller must be picking any number he likes, she thinks. */
const Picker: React.FC<T> = ({t}) => {
  const spin = wd(2, 'picking') - 0.2,
    stop = wd(2, 'likes') + 0.05,
    full = 360 * 5 - 36 * MELON,
    a = 40 * cl(t - L(2), 0, 1) * 0 + full * pr(t, spin, stop, eo),
    v = knock(fly(t, [[L(2) - 0.4, 760, 520, 1.3], [spin, 900, 540, 1.12], [spin + 0.4, 960, 540, 1.04], [stop, 1160, 500, 1.28], [stop + 1.5, 1180, 480, 1.36]]), t, stop, 10);
  return (
    <Stall
      t={t}
      v={v}
      id="c2"
      behind={
        <g>
          <Wheel t={t} x={1210} y={548} r={272} a={a} />
          <Actor t={t} id={t > stop + 0.1 ? 'sellpanic' : 'sellopen'} x={640} y={1140 - hop(t, spin, 30, 0.3)} k={0.7} a={on(t, spin - 0.1, spin + 0.4) ? 5 : 0} mood={t > stop + 0.1 ? 'shock' : t > spin ? 'laugh' : 'sly'} lx={0.9} />
        </g>
      }
    >
      <Crate t={t} x={640} y={1000} w={300} heap={9} />
      {on(t, spin, stop) && <Sparks t={t} n={12} x={930} y={250} w={560} h={560} r={24} c="#fff" />}
      <Confetti t={t} a={stop} x={1210} y={260} n={30} v={700} life={1.6} />
    </Stall>
  );
};
const S2: React.FC<T> = ({t}) => {
  const she = wd(2, 'she') - 0.2,
    pop = wd(2, 'So') - 0.05,
    watch = wd(2, 'watch'),
    q = pr(t, she, she + 0.55),
    v = fly(t, [[she, 960, 560, 1.02], [pop, 960, 580, 1.08], [LE(2) + 0.6, 900, 600, 1.24]]),
    up = pr(t, she + 0.25, she + 0.65, back),
    tagX = mix(1980, 1080, pr(t, pop + 0.1, wd(2, 'try') + 0.5, lin)) - Math.max(0, t - wd(2, 'try') - 0.5) * 300,
    look = t < pop ? 0.8 : cl((tagX - 800) / 500, -1, 1),
    s = mix(1, 0.4, q),
    cx = mix(960, 1420, q),
    cy = mix(540, 300, q),
    gone = pr(t, pop, pop + 0.15);
  return (
    <g>
      <Paint />
      {q > 0 && (
        <g>
          <Place id="market_blur" v={v} d={0.6} />
          <Layer v={v}>
            {t > pop && (
              <g>
                {/* the price, on tiptoe, on its way to work */}
                <PriceTag t={t} x={tagX} y={520 - Math.abs(sn(t, 0.7)) * 22} s={0.95} v={200} mood="hum" lx={-0.7} go={0.7} a={sn(t, 0.7) * 4} />
              </g>
            )}
            {/* the girl, well hidden */}
            <g transform={`translate(0 ${(1 - up) * 420})`}>
              <Actor t={t} id="wait" x={800} y={1610} k={1.36} mood={t > watch ? 'shock' : 'sly'} lx={look} ly={-0.1} />
              <Leaf x={790} y={410} a={-70 + sn(t, 1.9) * 6} s={1.6} />
              <Leaf x={806} y={412} a={-20 + sn(t, 1.7) * 6} s={1.5} />
            </g>
            <Table x={960} y={985} w={2300} h={300} c="#ff9fb4" />
            <Melon t={t} x={300} y={846} r={150} a={-8} face={false} />
            <Melon t={t} x={1700} y={842} r={156} a={10} face={false} />
            <Melon t={t} x={1370} y={856} r={150} a={sn(t, 2.6) * 3} mood={t > watch ? 'shock' : 'proud'} lx={t < pop ? -0.9 : look} ly={-0.3} />
            <Melon t={t} x={640} y={868} r={146} a={4} face={false} />
            <Melon t={t} x={1000} y={872} r={150} a={-4} face={false} />
            <Melon t={t} x={470} y={940} r={120} a={14} face={false} />
          </Layer>
          {[0, 1, 2].map((i) => {
            const p = pr(t, she + 0.3 + i * 0.05, she + 0.55 + i * 0.05, back) * (1 - gone);
            return p > 0 ? <circle key={i} cx={960 + i * 62} cy={470 - i * 44} r={(13 + i * 9) * p} fill="#fff" stroke={INKY} strokeWidth={6} /> : null;
          })}
        </g>
      )}
      {/* everything about the wheel was only her idea */}
      {gone < 1 &&
        (q <= 0 ? (
          <Picker t={t} />
        ) : (
          <g transform={`translate(${cx} ${cy}) scale(${s * (1 + gone * 0.25)}) translate(-960 -540)`} opacity={1 - gone}>
            <clipPath id="think">
              <rect x={mix(-40, 0, q)} y={mix(-40, 0, q)} width={mix(2000, 1920, q)} height={mix(1160, 1080, q)} rx={mix(0, 420, q)} />
            </clipPath>
            <rect x={-26 * q} y={-26 * q} width={1920 + 52 * q} height={1080 + 52 * q} rx={440 * q} fill="#fff" stroke={INKY} strokeWidth={16 * q} />
            <g clipPath="url(#think)">
              <Picker t={t} />
            </g>
          </g>
        ))}
      <Poof t={t} a={pop} x={1420} y={300} r={330} n={16} c="#ffffff" />
      {on(t, L(2) - 0.4, she + 0.1) && (
        <g fill="#fff" stroke="none" opacity={1 - q}>
          {[...Array(26)].map((_, i) => {
            const g = (i / 26) * Math.PI * 2;
            return <circle key={i} cx={960 + Math.cos(g) * 1080} cy={540 + Math.sin(g) * 660} r={150 + sn(t, 2.4, i * 0.17) * 14} opacity=".92" />;
          })}
        </g>
      )}
    </g>
  );
};

/* 3  At four hundred, they smell the melons. At twenty, everything is gone, and he has lost money. */
const S3: React.FC<T> = ({t}) => {
  const four = wd(3, 'four'),
    top = wd(3, 'hundred') + 0.15,
    smile = wd(3, 'smile') - 0.1,
    go = wd(3, 'go') - 0.35,
    sniff = wd(3, 'to') - 0.05,
    drop = wd(3, 'At', 2) - 0.15,
    low = wd(3, 'twenty') + 0.1,
    rush = low + 0.25,
    gone = wd(3, 'gone'),
    mins = wd(3, 'minutes'),
    lost = wd(3, 'lost');
  if (t < sniff) {
    const val = kf(t, [[four - 0.25, 200], [top, 400]]),
      PK = 1.42,
      PY = 925,
      y = PY - val * PK,
      s = mix(0.86, 1.12, (val - 200) / 200);
    const v = knock(fly(t, [[L(3) - 0.4, 900, 640, 1.1], [four, 880, 560, 1.18], [top, 880, 420, 1.32], [smile - 0.3, 900, 440, 1.26], [smile + 0.2, 940, 590, 1.1], [sniff, 1040, 590, 1.13]]), t, top, 14);
    const crowd = [0, 1, 2, 3, 8, 9];
    return (
      <g>
        <Paint />
        <Stall
          t={t}
          v={v}
          id="c3"
          behind={
            <g>
              <Actor t={t} id="sellopen" x={1210} y={1130} k={0.68} mood={t > go ? 'worry' : 'happy'} lx={t > go ? 0.9 : -0.4} ly={t < smile ? -0.2 : 0.2} />
              <Pole x={740} y={PY} k={PK} />
              <PriceTag t={t} x={606} y={y + 16} s={s} v={val} mood={t > top ? (t > go ? 'shock' : 'proud') : 'joy'} ly={0.6} lx={t > go ? 0.9 : 0} legs="cling" a={-6 + (t < top ? sn(t, 0.36) * 7 : 0)} hands={[[-140, t < top ? sn(t, 0.36) * 40 : -120], [126, -40 + (t < top ? sn(t, 0.36, 0.5) * 60 : 0)]]} />
            </g>
          }
        >
          <Crate t={t} x={1210} y={985} w={330} heap={12} />
          {crowd.map((i, n) => {
            const turn = smile - 0.25 + n * 0.06,
              flip = cl(1 - Math.abs(t - turn) / 0.1),
              leave = pr(t, go + n * 0.03, go + 0.9 + n * 0.03, ei);
            return (
              <g key={i} transform={`translate(${190 + n * 312 + leave * 1500} 0) scale(${1 - flip * 0.9} 1)`}>
                <Folk t={t} i={i} x={0} y={1690 - hop(t, turn, 26, 0.3)} h={940} legs={false} back={t < turn} mood="polite" lx={t > go ? 1 : 0} go={leave > 0 ? 0.6 : 0} tilt={t > smile + 0.2 && t < go ? 5 * Math.sin((t - smile) * 5 + n) : 0} shadow={false} ly={-0.4} />
              </g>
            );
          })}
        </Stall>
      </g>
    );
  }
  if (t < drop) {
    const v = fly(t, [[sniff, 960, 600, 1.0], [drop, 960, 640, 1.22]]),
      lean = pr(t, sniff, sniff + 0.45, back),
      breath = Math.max(0, sn(t, 0.9));
    return (
      <g>
        <Paint />
        <Place id="stall" v={{...v, cx: 420, z: v.z * 1.28}} d={1} />
        <Layer v={v}>
          {[...Array(5)].map((_, i) => {
            const q = (t * 0.7 + i * 0.2) % 1,
              d = i % 2 ? 1 : -1;
            return <path key={i} d={`M${960 + d * (150 + q * 170)} ${560 - q * 130}q${d * 26} -26 ${d * 52} 0t${d * 52} 0`} fill="none" stroke="#c9f58c" strokeWidth={15} strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />;
          })}
          {[[0, 330, -1], [9, 1590, 1], [3, 560, -1], [8, 1360, 1]].map(([i, x, d], n) => (
            <Folk key={i} t={t} i={i} x={x + d * (1 - lean) * 500} y={1420 + (n < 2 ? 0 : -70)} h={960} legs={false} a={-d * (13 + breath * 3) * lean} mood="hum" lx={-d * 0.9} hands={[[-140, -380], [140, -380]]} shadow={false} />
          ))}
          <Table x={960} y={900} w={2300} h={400} c="#8cd3ee" />
          <Melon t={t} x={960} y={690} r={200 + breath * 8} mood="love" a={sn(t, 1.8) * 5} />
        </Layer>
        <Sparks t={t} n={8} x={700} y={420} w={520} h={300} r={20} c="#fff" />
      </g>
    );
  }
  const val = kf(t, [[drop, 400], [low, 20]], (x) => x * x),
    PK = 1.5,
    left = Math.round(30 * (1 - pr(t, rush, gone + 0.05, lin))),
    whirl = pr(t, rush - 0.2, rush + 0.15) * (1 - pr(t, gone, gone + 0.45, ei)),
    out = pr(t, gone, gone + 0.6, ei),
    v = knock(knock(fly(t, [[drop, 1330, 330, 1.35], [low, 1330, 620, 1.35], [low + 0.35, 960, 560, 1.04], [gone + 0.1, 960, 560, 1.06], [mins + 0.35, 900, 540, 1.1], [lost - 0.1, 980, 545, 1.2], [LE(3) + 0.7, 990, 550, 1.27]]), t, low, 24), t, gone, 10);
  const ring = [...Array(10)].map((_, i) => {
    const g = (i / 10) * Math.PI * 2 + (t - rush) * 7.4,
      r = 1 + out * 1.8 + (1 - pr(t, rush - 0.2, rush + 0.2, eo)) * 1.6;
    return {i, x: 960 + Math.cos(g) * 640 * r, y: 930 + Math.sin(g) * 100, d: Math.sin(g), c: Math.cos(g)};
  });
  const runner = (q: (typeof ring)[number]) => (
    <g key={q.i} opacity={cl(whirl * 4)}>
      <Folk t={t} i={q.i} x={q.x} y={q.y} h={430 + q.d * 60} go={1} pace={4} back={q.d > 0} mood="joy" basket a={(q.d > 0 ? -1 : 1) * 9} hands={[[-150, -640], [140, -430]]} />
    </g>
  );
  return (
    <g>
      <Paint />
      <Place id="arcade" v={v} d={1}>
        <Poof t={t} a={low} x={1440} y={1000} r={170} n={12} c="#fff" />
        {whirl > 0 && ring.filter((q) => q.d <= 0).map(runner)}
        <Actor t={t} id={t > gone - 0.05 ? 'sellpanic' : 'sellopen'} x={960} y={915} k={0.64} mood={t > gone - 0.05 ? (t > lost ? 'worry' : 'shock') : 'laugh'} lx={t < gone ? sn(t, 0.5) : 0} ly={t > lost - 0.2 ? 0.9 : 0.3} sq={wob(t, gone, 0.05)} />
        <Table x={960} y={736} w={760} h={214} />
        {[...Array(left)].map((_, i) => {
          const r = i < 13 ? 0 : i < 23 ? 1 : 2,
            k = i - [0, 13, 23][r],
            n = [13, 10, 7][r];
          return <Mini key={i} x={960 + (k - (n - 1) / 2) * 50} y={692 - r * 40} r={33} a={(rnd(i) - 0.5) * 50} />;
        })}
        {whirl > 0 &&
          [...Array(9)].map((_, i) => {
            const q = (t * 2.4 + i / 9) % 1,
              d = i % 2 ? 1 : -1;
            return left > 0 ? <Mini key={i} x={960 + d * (60 + q * 560)} y={660 - Math.sin(q * Math.PI) * 280 + q * 120} r={32} a={q * 500} /> : null;
          })}
        {t > gone && <Leaf x={920 + sn(t, 1.2) * 60 * (1 - pr(t, gone, gone + 1.1))} y={mix(380, 690, pr(t, gone, gone + 1.1, lin))} a={sn(t, 1.1) * 40 * (1 - pr(t, gone, gone + 1.1)) - 6} s={1.1} />}
        {whirl > 0 && ring.filter((q) => q.d > 0).map(runner)}
        {whirl > 0 && [0, 1, 2, 3].map((i) => <ellipse key={i} cx={960} cy={900 - i * 90} rx={560 + i * 60} ry={90 + i * 8} fill="none" stroke="#fff" strokeWidth={13} strokeDasharray="190 420" strokeDashoffset={-t * 2600 + i * 200} opacity={0.75 * whirl} strokeLinecap="round" />)}
        <Pole x={1530} y={1000} k={PK} />
        <PriceTag t={t} x={1440} y={Math.min(1000 - val * PK, 1000 - 172)} s={0.8} v={val} mood={t < low ? 'shock' : 'worry'} ly={t < low ? 1 : 0} lx={-0.6} legs={t < low ? 'cling' : 'stand'} hands={t < low ? [[-130, -170], [110, -110]] : undefined} sq={wob(t, low, 0.3)} />
        {t > lost - 0.5 && <Purse t={t} x={1160} y={632} s={0.72 * popIn(t, lost - 0.5)} open={pr(t, lost - 0.05, lost + 0.25, back)} moth={pr(t, lost + 0.1, lost + 0.6, back)} />}
      </Place>
      {on(t, rush, lost - 0.35) && (
        <g>
          <Watch x={380} y={330} s={1.15} m={4 * pr(t, rush, mins, lin)} p={popIn(t, rush) * (1 - pr(t, lost - 0.55, lost - 0.35))} />
          <Board t={t} a={wd(3, 'four', 2) - 0.05} b={lost - 0.35} x={380} y={600} s={64}>
            4 minutes
          </Board>
        </g>
      )}
    </g>
  );
};

/* 4  A price needs two people to say yes, the buyer and the seller. */
const S4: React.FC<T> = ({t}) => {
  const two = wd(4, 'two'),
    yes = wd(4, 'yes'),
    buy = wd(4, 'buyer') + 0.05,
    sell = wd(4, 'seller') + 0.05,
    cut = wd(4, 'Sometimes') - 0.1,
    up = wd(4, 'up'),
    dn = wd(4, 'down'),
    both = wd(4, 'both'),
    smile = wd(4, 'smile') - 0.1;
  if (t < cut) {
    const gx = 560,
      gy = 1096,
      gk = 0.64,
      sx = 1400,
      sy = 1112,
      sk = 0.7,
      j1 = hop(t, two, 26, 0.3) + hop(t, buy, 40, 0.35),
      j2 = hop(t, two + 0.25, 26, 0.3) + hop(t, sell, 40, 0.35),
      [hx, hy] = hand('offer', gx, gy - j1, gk, 70, 355, true),
      [mx, my] = hand('selloffer', sx, sy - j2, sk, 70, 365),
      v = fly(t, [[L(4) - 0.4, 970, 500, 1.5], [wd(4, 'needs'), 970, 520, 1.36], [two + 0.1, 960, 560, 1.06], [yes, 960, 550, 1.07], [buy, 925, 540, 1.09], [sell, 995, 540, 1.09], [sell + 0.4, 960, 560, 1.06]]),
      TS = 1.05,
      TX = 975,
      TY = 500 + sn(t, 1.8) * 5,
      look = t < two ? sn(t, 1.1) : t < buy - 0.2 ? sn(t, 0.9) : t < sell - 0.2 ? -1 : t < sell + 0.3 ? 1 : 0,
      give = pr(t, sell + 0.2, sell + 0.65);
    return (
      <g>
        <Paint />
        <Stall
          t={t}
          v={v}
          id="c4"
          behind={
            <g>
              <Actor t={t} id="offer" flip x={gx} y={gy - j1} k={gk} mood={t > buy ? 'laugh' : t > yes ? 'happy' : 'calm'} lx={0.9} ly={0} />
              <Actor t={t} id="selloffer" x={sx} y={sy - j2} k={sk} mood={t > sell ? 'laugh' : t > yes ? 'happy' : 'calm'} lx={-0.9} />
              <PriceTag t={t} x={TX} y={TY} s={TS} v={null} mood={t > sell ? 'joy' : t > yes ? 'happy' : 'worry'} lx={look} legs="hang" a={sn(t, 1.8) * 3} hands={[[(hx - TX) / TS, (hy - 22 - TY) / TS], [(mx - TX) / TS, (my - 22 - TY) / TS]]} />
            </g>
          }
        >
          <Crate t={t} x={mix(1290, 660, give)} y={1012} w={310} heap={12} faces />
          {on(t, sell + 0.2, sell + 0.7) && <Streaks t={t} n={5} y0={880} y1={990} o={0.6} />}
          <Tick t={t} x={250} y={400} s={popIn(t, two)} on={t > buy ? popIn(t, buy) : 0} name="BUYER" />
          <Tick t={t} x={1715} y={400} s={popIn(t, two + 0.25)} on={t > sell ? popIn(t, sell) : 0} name="SELLER" />
          <Sparks t={t} n={t > sell ? 14 : 0} x={600} y={250} w={760} h={420} r={24} c="#fff" />
        </Stall>
      </g>
    );
  }
  // the price as a table-tennis ball
  const hits: [number, number][] = [[cut - 0.2, 1], [cut + 0.4, -1], [wd(4, 'bargain') + 0.1, 1], [up + 0.05, -1], [dn + 0.05, 1], [wd(4, 'until') - 0.1, -1], [both + 0.15, 0]];
  let i = 0;
  while (i < hits.length - 1 && t >= hits[i + 1][0]) i++;
  const done = i === hits.length - 1,
    a0 = hits[i],
    a1 = hits[i + 1] ?? [a0[0] + 1, 0],
    q = done ? 1 : cl((t - a0[0]) / (a1[0] - a0[0])),
    px = done ? 960 : 960 + mix(a0[1], a1[1], q) * 330,
    high = i === 3 ? 260 : i === 4 ? 60 : 130,
    py = done ? 545 - Math.abs(sn(t, 1.4)) * 14 : 470 - Math.sin(q * Math.PI) * high + (i === 4 ? Math.sin(q * Math.PI) * 130 : 0),
    dir = done ? 0 : a1[1] > a0[1] ? 1 : -1,
    gx = 330,
    gy = 1010,
    gk = 0.6,
    sx = 1600,
    sy = 1024,
    sk = 0.64,
    swing = (side: number) => hits.reduce((s, [h, w]) => (w === side ? s + Math.max(0, 1 - Math.abs(t - h) / 0.16) : s), 0),
    [hx, hy] = hand('offer', gx, gy, gk, 95, 365, true),
    [mx, my] = hand('selloffer', sx, sy, sk, 105, 375),
    v = fly(t, [[cut, 960, 560, 1.03], [up - 0.2, 960, 540, 1.05], [up + 0.35, 960, 500, 1.09], [dn + 0.4, 960, 510, 1.1], [both, 960, 530, 1.05], [smile + 0.2, 960, 505, 1.12], [LE(4) + 0.9, 960, 495, 1.15]]);
  return (
    <g>
      <Paint />
      <Place id="market" v={v} d={1}>
        {[[0, 640], [9, 800], [5, 960], [2, 1120], [6, 1280]].map(([f, x], n) => (
          <Folk key={f} t={t} i={f} x={x} y={930} h={450} lx={cl((px - x) / 220, -1, 1)} ly={-0.5} tilt={cl((px - x) / 330, -1, 1) * 9} mood={done ? 'joy' : i === 3 ? 'shock' : 'happy'} up={done ? hop(t, smile + n * 0.05, 50, 0.4) : 0} />
        ))}
        <Shade x={gx} y={gy - 2} w={170} />
        <Shade x={sx} y={sy - 2} w={180} />
        <Actor t={t} id="offer" flip x={gx} y={gy - hop(t, smile, 60, 0.45)} k={gk} mood={done ? 'laugh' : 'happy'} lx={0.9} ly={(py - 440) / 300} a={swing(-1) * 5} />
        <Actor t={t} id="selloffer" x={sx} y={sy - hop(t, smile + 0.1, 24, 0.4)} k={sk} mood={done ? 'laugh' : 'happy'} lx={-0.9} ly={(py - 440) / 300} a={-swing(1) * 5} />
        <Paddle x={hx} y={hy - 4 - hop(t, smile, 60, 0.45)} a={24 + swing(-1) * 34} s={1.05} c="#57b7e8" />
        <Paddle x={mx} y={my - 4 - hop(t, smile + 0.1, 24, 0.4)} a={-24 - swing(1) * 34} s={1.05} />
        {/* the table */}
        <g stroke={INKY} strokeWidth={7} strokeLinejoin="round">
          <Shade x={960} y={1010} w={440} />
          <path d="M640 812L610 1010M1280 812L1310 1010" strokeWidth={22} strokeLinecap="round" />
          <path d="M640 812L610 1008M1280 812L1310 1008" strokeWidth={10} stroke="#fff" strokeLinecap="round" />
          <path d="M590 770H1330L1370 822H550Z" fill="#6fd0b0" />
          <path d="M572 796H1348" stroke="#fff" strokeWidth={6} />
          <path d="M550 822H1370V846H550Z" fill="#3aa58a" />
          <path d="M950 700H970V820H950Z" fill="#fff" fillOpacity=".85" strokeWidth={5} />
        </g>
        {!done && [1, 2, 3].map((k) => <circle key={k} cx={px - dir * k * 62} cy={py + 10} r={40 - k * 9} fill="#fff" opacity={0.5 - k * 0.11} />)}
        <PriceTag t={t} x={px} y={py} s={done ? 1.02 : 0.86} v={null} mood={done ? 'joy' : i === 3 ? 'shock' : i === 4 ? 'worry' : 'joy'} lx={dir} legs={done ? 'stand' : 'hang'} a={done ? 0 : dir * (q - 0.5) * 44} sq={done ? wob(t, a0[0], 0.12) : wob(t, a0[0], 0.14, 0.3)} hands={done ? [[-150, -70], [150, -70]] : undefined} />
        <Tick t={t} x={330} y={110} s={0.78} on={t > smile ? popIn(t, smile) : 0} name="BUYER" />
        <Tick t={t} x={1590} y={90} s={0.78} on={t > smile + 0.12 ? popIn(t, smile + 0.12) : 0} name="SELLER" />
        <Confetti t={t} a={smile + 0.1} x={960} y={400} n={60} v={1200} life={2} />
      </Place>
      <Board t={t} a={up - 0.05} b={dn - 0.08} x={960} y={920} s={74} c="#f0683c">
        up a bit
      </Board>
      <Board t={t} a={dn} b={both - 0.1} x={960} y={920} s={74} c="#3aa653">
        down a bit
      </Board>
    </g>
  );
};

/* 5  Then why is it so high today? Count. It is musical chairs. */
const RICH = [0, 4, 8],
  SEAT: Record<number, number> = {0: 700, 4: 960, 8: 1220},
  PURSE = [10, 4, 6, 3, 10, 2, 5, 6, 10, 4];
const S5: React.FC<T> = ({t}) => {
  const high = wd(5, 'high'),
    count = wd(5, 'Count') - 0.12,
    want = wd(5, 'want'),
    few = wd(5, 'only') - 0.15,
    boxes = wd(5, 'boxes'),
    game = wd(5, 'It', 2) - 0.1,
    chairs = wd(5, 'chairs'),
    stop = wd(5, 'ones') - 0.1,
    pay = wd(5, 'pay') - 0.15,
    sit = wd(5, 'sit') - 0.05;
  if (t < count) {
    const PK = 1.9,
      PY = 925,
      v = fly(t, [[L(5) - 0.4, 820, 470, 1.55], [wd(5, 'is'), 830, 480, 1.5], [high + 0.1, 960, 600, 1.04], [count, 960, 610, 1.08]]);
    return (
      <g>
        <Paint />
        <Stall
          t={t}
          v={v}
          id="c5"
          behind={
            <g>
              <Actor t={t} id="sellopen" x={1230} y={1130} k={0.66} mood="happy" lx={-0.5} />
              <Pole x={860} y={PY} k={PK} top={300} marks={[0, 100, 200, 300]} />
              <PriceTag t={t} x={740} y={PY - 200 * PK} s={1} v={200} mood="proud" lx={sn(t, 2)} ly={0.5} legs="cling" a={sn(t, 1.7) * 2} hands={[[-140, 10], [128, -60]]} />
            </g>
          }
        >
          {[[7, 170], [2, 480], [4, 1430], [6, 1740]].map(([f, x], n) => (
            <Folk key={f} t={t} i={f} x={x} y={1560} h={820} legs={false} back shadow={false} tilt={sn(t, 1.7, n * 0.3) * 4} />
          ))}
          <Actor t={t} id="shock" x={960} y={1530 - pr(t, high - 0.3, high + 0.1, back) * 60} k={0.76} mood={t > high ? 'shock' : 'worry'} lx={-0.4} ly={-0.8} />
        </Stall>
      </g>
    );
  }
  if (t < few) {
    const v = fly(t, [[count, 480, 700, 1.7], [count + 0.9, 1330, 660, 1.4], [wd(5, 'people') + 0.3, 960, 590, 1.03], [few, 960, 580, 1.07]]);
    return (
      <g>
        <Paint />
        <Place id="market" v={v} d={1}>
          {[...Array(10)].map((_, i) => {
            const a = count + 0.1 + i * 0.125,
              x = 150 + i * 180,
              p = popIn(t, a, 0.28),
              m = popIn(t, want + 0.1 + i * 0.03);
            return (
              <g key={i}>
                <Folk t={t} i={i} x={x} y={1000 + (i % 2) * 34} h={470} up={hop(t, a, 60, 0.32) + hop(t, want + 0.25 + i * 0.03, 34, 0.3)} mood={t > a ? 'joy' : 'happy'} hands={t > want + 0.1 ? [[-150, -760], [150, -760]] : undefined} />
                {p > 0 && (
                  <g transform={`translate(${x} ${(i === 5 ? 560 : 440) + (i % 2) * 30}) scale(${p})`}>
                    <circle r={43} fill="#e2487c" stroke={INKY} strokeWidth={6} />
                    <Words x={0} y={0} s={46} c="#fff">
                      {String(i + 1)}
                    </Words>
                  </g>
                )}
                {m > 0 && <Mini x={x} y={(i === 5 ? 475 : 355) + (i % 2) * 30 + sn(t, 1.2, i * 0.2) * 6} r={36 * m} a={sn(t, 1.4, i * 0.3) * 14} />}
              </g>
            );
          })}
        </Place>
        <Board t={t} a={wd(5, 'people') + 0.2} b={few - 0.05} x={960} y={150} s={84}>
          10 people
        </Board>
      </g>
    );
  }
  if (t < game) {
    const X = (t - few) * 420,
      v = fly(t, [[few, 1100, 700, 1.35], [boxes, 860, 660, 1.22], [game, 960, 620, 1.06]]);
    return (
      <g>
        <Paint />
        <Roll id="road" x={X + 200} v={v} d={1} />
        <Layer v={v}>
          <Truck t={t} x={920} y={1006} s={1.05} load="three" roll={(t - few) * 420} driver="hum" />
          <Snail t={t} x={mix(100, 1900, pr(t, few - 0.2, game + 0.6, lin))} y={1066} s={1.05} />
          {[0, 1, 2].map((i) => {
            const p = popIn(t, boxes - 0.35 + i * 0.17) * (1 - pr(t, boxes + 0.5, boxes + 0.7));
            return p > 0 ? (
              <g key={i} transform={`translate(${563 + i * 194} ${560 - hop(t, boxes - 0.35 + i * 0.17, 30, 0.3)}) scale(${p})`}>
                <circle r={48} fill="#e2487c" stroke={INKY} strokeWidth={6} />
                <Words x={0} y={0} s={52} c="#fff">
                  {String(i + 1)}
                </Words>
              </g>
            ) : null;
          })}
        </Layer>
        <Board t={t} a={boxes} b={game - 0.05} x={960} y={170} s={84}>
          only 3 boxes
        </Board>
      </g>
    );
  }
  // musical chairs
  const spin = (Math.min(t, stop) - game) * 1.55,
    line = pr(t, stop + 0.05, pay, eo),
    v = knock(fly(t, [[game, 960, 760, 1.45], [chairs + 0.2, 960, 620, 1.04], [stop, 960, 640, 1.1], [pay + 0.3, 960, 560, 1.04], [sit, 970, 610, 1.1], [LE(5) + 0.7, 1000, 612, 1.14]]), t, sit + 0.2, 10);
  const who = [...Array(10)].map((_, i) => {
    const g = (i / 10) * Math.PI * 2 + spin,
      lx0 = 165 + i * 177,
      rich = RICH.includes(i),
      stack = PURSE[i] * pr(t, pay + i * 0.02, pay + 0.5 + i * 0.02, lin),
      s = rich ? pr(t, sit - 0.25, sit + 0.2) : 0,
      air = i === 1 ? pr(t, sit + 0.3, sit + 0.75) : 0;
    let x = mix(960 + Math.cos(g) * 660, lx0, line),
      y = mix(880 + Math.sin(g) * 120, 812, line),
      up = stack * 27 * 0.42 * (1 - s);
    if (rich) {
      x = mix(x, SEAT[i], s);
      y = mix(y, 962, s);
      up += Math.sin(s * Math.PI) * 170;
    }
    if (i === 1) {
      x = mix(x, 1500, air);
      y = mix(y, 968, air);
      up = up * (1 - air) + Math.sin(air * Math.PI) * 60;
    }
    return {i, x, y, up, s: rich ? s : air, d: Math.sin(g), rich, stack, lx0};
  });
  const seats = Object.values(SEAT);
  const person = (w: (typeof who)[number]) => (
    <g key={w.i}>
      <Folk
        t={t}
        i={w.i}
        x={w.x}
        y={w.y}
        up={w.up}
        h={mix(400 + (t < stop + 0.2 ? w.d * 50 * (1 - line) : 0), 400, line)}
        go={t < stop ? 0.9 : 0}
        pace={2.1}
        back={t < stop && w.d > 0.3}
        sit={w.s}
        lx={t < stop ? (w.d > 0 ? -0.8 : 0.8) : w.s > 0 ? 0 : cl((960 - w.x) / 300, -1, 1)}
        ly={t > sit && !w.s ? 0.7 : 0}
        mood={w.i === 1 && w.s > 0.5 ? 'proud' : w.rich && t > sit ? 'joy' : t > sit ? 'sad' : t > pay ? 'worry' : t > stop ? 'shock' : 'joy'}
        hands={w.s > 0.5 ? [[-70, -470], [70, -470]] : undefined}
      />
      {w.rich && w.s > 0.5 && <Mini x={w.x} y={w.y - w.up - 400 * 0.27} r={40 * popIn(t, sit + 0.2)} face />}
    </g>
  );
  return (
    <g>
      <Paint />
      <Place id="party" v={v} d={1}>
        {/* the price beats time on the bandstand */}
        <PriceTag t={t} x={1690} y={262} s={0.62} v={200} mood={t > stop ? 'proud' : 'joy'} lx={-0.8} hands={t < stop ? [[-150, -60 + sn(t, 0.52) * 90], [150, -60 - sn(t, 0.52) * 90]] : [[-170, -120], [170, -120]]} a={t < stop ? sn(t, 1.04) * 7 : 0} />
        {t < stop &&
          [...Array(7)].map((_, i) => {
            const q = (t * 0.42 + i / 7) % 1;
            return (
              <g key={i} transform={`translate(${1560 - q * 1250} ${430 - Math.sin(q * 7 + i) * 60}) rotate(${sn(t, 1, i * 0.2) * 14}) scale(${Math.sin(q * Math.PI) * 1.2})`} stroke={INKY} strokeWidth={6} fill={['#e2487c', '#57b7e8', '#8a6fd0'][i % 3]} strokeLinejoin="round">
                <path d="M16 0V-86L70 -100V-16" fill="none" strokeWidth={13} />
                <ellipse cx={0} cy={2} rx={21} ry={16} transform="rotate(-18)" />
                <ellipse cx={54} cy={-14} rx={21} ry={16} transform="rotate(-18 54 -14)" />
              </g>
            );
          })}
        {t > pay && who.filter((w) => w.i !== 1 || w.s < 0.3).map((w) => <CoinStack key={w.i} x={w.lx0} y={816} n={w.stack} r={27} />)}
        {who.filter((w) => w.d <= 0.05 || t > stop).filter((w) => w.s < 0.02).sort((a, b) => a.y - b.y).map(person)}
        {seats.map((x, n) => (
          <Chair key={x} x={x} y={t < stop ? 900 : mix(900, 966, line)} h={212} face mango={!(t > sit + 0.1)} sq={wob(t, sit + 0.2, 0.08) + (t < game + 0.8 ? wob(t, game + 0.1 + n * 0.12, 0.12) : 0)} />
        ))}
        {who.filter((w) => w.d > 0.05 && t <= stop).sort((a, b) => a.y - b.y).map(person)}
        {who.filter((w) => w.s >= 0.02).map(person)}
        {/* he is sitting on nothing, very elegantly */}
        {t > sit + 0.8 && (
          <g opacity={0.7 * pr(t, sit + 0.8, sit + 1.0)} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-t * 30}>
            <path d="M1450 868H1550M1456 868V964M1544 868V964" />
          </g>
        )}
        <Confetti t={t} a={sit + 0.2} x={960} y={700} n={40} v={900} life={1.8} />
      </Place>
      <Board t={t} a={chairs - 0.1} b={stop} x={620} y={140} s={72}>
        10 people
      </Board>
      <Board t={t} a={chairs + 0.12} b={stop} x={1220} y={140} s={72} c="#2f7fd0">
        3 chairs
      </Board>
    </g>
  );
};

/* 6  Demand and supply: a living chart. */
const Lift: React.FC<{x: number; w: number; y: number; h: number; c: string}> = ({x, w, y, h, c}) => (
  <g stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <Shade x={x} y={y} w={w * 0.56} />
    <rect x={x - w / 2} y={y - h} width={w} height={Math.max(h, 6)} rx={14} fill="#fff" />
    {[...Array(Math.floor(w / 78))].map((_, i) => {
      const X = x - w / 2 + 44 + i * 78;
      return h > 70 ? <path key={i} d={`M${X} ${y - 12}V${y - h + 52}`} stroke={c} strokeWidth={22} opacity=".35" strokeLinecap="round" /> : null;
    })}
    <rect x={x - w / 2 - 18} y={y - h - 14} width={w + 36} height={36} rx={16} fill={c} />
    {[...Array(Math.floor(w / 62))].map((_, i) => (
      <circle key={i} cx={x - w / 2 + 14 + i * 62} cy={y - h + 26} r={12} fill={i % 2 ? '#fff' : '#ffd35c'} strokeWidth={4} />
    ))}
  </g>
);
const S6: React.FC<T> = ({t}) => {
  const want = wd(6, 'want'),
    pay = wd(6, 'pay'),
    dem = wd(6, 'demand'),
    sel = wd(6, 'sellers') - 0.25,
    bring = wd(6, 'bring') - 0.1,
    sup = wd(6, 'supply'),
    big = wd(6, 'Big'),
    small = wd(6, 'small'),
    fly2 = wd(6, 'high') - 0.25;
  if (t < fly2) {
    const Y = 936,
      H1 = kf(t, [[L(6), 34], [want, 60], [dem - 0.2, 90], [dem + 0.25, 190], [big - 0.1, 190], [big + 0.4, 330]], back),
      H2 = kf(t, [[small - 0.05, 110], [small + 0.3, 34]], back),
      price = kf(t, [[dem - 0.2, 0], [dem + 0.4, 0.3], [sup, 0.3], [big, 0.3], [big + 0.5, 0.65], [small, 0.65], [small + 0.45, 1]]),
      PTop = 500,
      v = knock(knock(fly(t, [[L(6) - 0.4, 560, 700, 1.4], [pay, 540, 660, 1.42], [dem + 0.3, 600, 600, 1.18], [sel, 1400, 610, 1.2], [sup, 1400, 620, 1.22], [big - 0.35, 960, 570, 1.03], [fly2, 960, 555, 1.03]]), t, big + 0.2, 12), t, small + 0.2, 10);
    return (
      <g>
        <Paint />
        <Place id="party" v={v} d={1}>
          {/* the price climbs between them */}
          <g strokeLinejoin="round">
            <Shade x={960} y={Y + 4} w={60} />
            <rect x={943} y={Y - PTop - 170} width={34} height={PTop + 170} rx={14} fill="#fff" stroke={INKY} strokeWidth={6} />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={946} y={Y - 80 - i * 130} width={28} height={65} fill="#ffd35c" />
            ))}
            <path d={`M960 ${Y - PTop - 250}l46 66h-92z`} fill="#e2487c" stroke={INKY} strokeWidth={6} />
          </g>
          <PriceTag t={t} x={960} y={Y - 165 - price * 400} s={0.76} v={null} mood={price > 0.8 ? 'joy' : 'happy'} lx={t < sel ? -0.8 : t < big ? 0.8 : -0.4} legs="cling" hands={[[-132, -20 + sn(t, 0.5) * 30 * (price < 1 ? 1 : 0)], [132, -20 - sn(t, 0.5) * 30 * (price < 1 ? 1 : 0)]]} />
          <Lift x={480} w={760} y={Y} h={H1} c="#ff9fb4" />
          {[1, 0].map((row) =>
            [0, 1, 2, 3, 4].map((k) => {
              const i = row * 5 + k,
                x = 180 + k * 150 + (row ? 40 : 0),
                y = Y - H1 - (row ? 26 : -8),
                m = popIn(t, want - 0.1 + i * 0.03) * (1 - pr(t, pay - 0.2, pay)),
                c = popIn(t, pay + i * 0.03);
              return (
                <g key={i}>
                  <Folk t={t} i={i} x={x} y={y} h={300} mood={t > dem ? 'joy' : 'happy'} shadow={false} up={hop(t, dem + i * 0.03, 40, 0.35) + hop(t, big + i * 0.03, 40, 0.35)} hands={t > want - 0.1 ? [[-140, -430], [150, -760]] : undefined} />
                  {m > 0 && <Mini x={x + 46} y={y - 262} r={26 * m} a={sn(t, 1.2, i * 0.2) * 14} />}
                  {c > 0 && <Coin x={x + 46} y={y - 250 - hop(t, dem + i * 0.03, 40, 0.35)} r={23 * c} sx={Math.cos((t + i * 0.3) * 3)} />}
                </g>
              );
            }),
          )}
          <Lift x={1450} w={560} y={Y} h={H2} c="#8cd3ee" />
          {t > sel - 0.2 && (
            <g>
              <Actor t={t} id="sellopen" x={1450} y={Y - H2 - 6 - (1 - pr(t, sel - 0.2, sel + 0.2, back)) * -900} k={0.4} mood={t > small ? 'worry' : 'happy'} lx={t > big ? -0.9 : 0} />
              {[0, 1, 2].map((n) => {
                const a = bring + n * 0.24,
                  p = pr(t, a - 0.3, a, ei);
                return t > a - 0.3 ? <Chair key={n} x={1280 + n * 170} y={Y - H2 + 2 - (1 - p) * 640} h={170} face sq={wob(t, a, 0.2)} a={(1 - p) * 40} /> : null;
              })}
            </g>
          )}
          {[0, 1, 2].map((n) => (
            <Poof key={n} t={t} a={bring + n * 0.24} x={1280 + n * 170} y={Y - H2} r={90} n={8} c="#fff" />
          ))}
          {[[dem - 0.05, sel - 0.1], [big - 0.3, fly2 + 1]].map(([a, b]) => (
            <Board key={a} t={t} a={a} b={b} x={480} y={1000} s={74}>
              DEMAND
            </Board>
          ))}
          <Board t={t} a={sup - 0.05} x={1450} y={1000} s={74} c="#2f7fd0">
            SUPPLY
          </Board>
        </Place>
      </g>
    );
  }
  // high price: he goes up with it
  const rise = pr(t, fly2 + 0.05, LE(6) + 0.9, (x) => x * x * (3 - 2 * x)),
    sy = mix(1012, 846, rise) + sn(t, 1.9) * 8,
    sx = 960 + sn(t, 3.1) * 26,
    a = sn(t, 2.3) * 5,
    k = 0.4,
    v = fly(t, [[fly2, 960, 600, 1.14], [fly2 + 0.6, 960, 540, 1.02], [LE(6) + 0.9, 960, 535, 1.02]]),
    [lx, ly] = hand('sellopen', sx, sy, k, 70, 570),
    [rx, ry] = hand('sellopen', sx, sy, k, 970, 570),
    TY = sy - 668,
    q = ((t - fly2) * 1.15) % 1,
    dy = mix(ry, 600, q * q);
  return (
    <g>
      <Paint />
      <Place id="market" v={v} d={1}>
        {[[3, 330], [7, 560], [5, 1390], [0, 1600]].map(([f, x], n) => (
          <Folk key={f} t={t} i={f} x={x} y={1010 + (n % 2) * 26} h={470} mood={n === 2 ? 'joy' : 'shock'} ly={-1} lx={cl((960 - x) / 300, -1, 1)} hands={n === 2 ? [[-120, -900], [120, -900]] : undefined} />
        ))}
        <Shade x={sx} y={1014} w={150 * (1 - rise * 0.5)} o={0.2} />
        <path d={`M${lx} ${ly}Q${sx - 150} ${TY + 260} ${sx - 60} ${TY + 120}M${rx} ${ry}Q${sx + 150} ${TY + 260} ${sx + 60} ${TY + 120}`} fill="none" stroke={INKY} strokeWidth={6} />
        <g transform={`rotate(${a} ${sx} ${TY})`}>
          <PriceTag t={t} x={sx} y={TY} s={0.86} v={200} mood="joy" legs="none" ly={0.7} hands={[[-150, -90], [150, -90]]} />
        </g>
        <Actor t={t} id="sellopen" x={sx} y={sy} k={k} mood={rise > 0.15 ? 'shock' : 'happy'} ly={rise > 0.15 ? 0.9 : 0} lx={0.6} a={a * 0.5} />
        {/* and still he serves */}
        <Mini x={mix(rx, 1400, q)} y={dy} r={38} a={q * 200} />
      </Place>
      <Board t={t} a={wd(6, 'price') - 0.1} x={420} y={170} s={84} c="#f0683c">
        high price
      </Board>
    </g>
  );
};

/* the balcony, where she waits (scenes 7 and 8) */
const Waiting: React.FC<{t: number; v: View}> = ({t, v}) => {
  const home = wd(7, 'goes') - 0.1,
    sat = wd(7, 'waits') - 0.1,
    fast = L(8) - 0.3,
    grow = pr(t, fast, wd(8, 'summer') + 0.3),
    X = 960;
  return (
    <g>
      <Place id="balcony" v={v} d={1}>
        {t > fast - 0.2 &&
          [0, 1, 2].map((i) => {
            const q = pr(t, fast + i * 0.4, fast + 0.75 + i * 0.4, lin);
            return q > 0 && q < 1 ? <Sun key={i} t={t} x={mix(640, 2060, q)} y={470 - Math.sin(q * Math.PI) * 330} r={74} mood="joy" lx={-0.5} ly={0.6} /> : null;
          })}
        {/* a plant that has all the time in the world */}
        <g transform="translate(1180 1000)" strokeLinejoin="round">
          <path d={`M0 -70Q${-20 + sn(t, 3) * 6} ${-120 - grow * 190} ${sn(t, 3) * 10} ${-130 - grow * 330}`} fill="none" stroke="#3f8d3c" strokeWidth={13} strokeLinecap="round" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <Leaf x={-6} y={-110 - i * 70 * grow} a={-10 + sn(t, 2.6, i * 0.2) * 5} s={(0.5 + grow * 0.7) * (i * 0.25 < grow + 0.1 ? 1 : 0)} />
              <Leaf x={-6} y={-130 - i * 70 * grow} a={200 + sn(t, 2.8, i * 0.2) * 5} s={(0.5 + grow * 0.7) * (i * 0.25 < grow + 0.1 ? 1 : 0)} />
            </g>
          ))}
          <path d="M-62 -78H62L46 0H-46Z" fill="#f28b66" stroke={INKY} strokeWidth={6} />
          <rect x={-70} y={-96} width={140} height={30} rx={8} fill="#ffa684" stroke={INKY} strokeWidth={6} />
        </g>
        <Shade x={t < sat ? mix(1980, X, pr(t, home, sat, lin)) : X} y={1000} w={210} />
        <Poof t={t} a={sat} x={X} y={1000} r={150} n={10} c="#fff" />
        {t < sat ? (
          <g>
            <Actor t={t} id="walk" flip x={mix(1980, X, pr(t, home, sat, lin))} y={1000} k={0.58} stride={(t - home) * 2} mood="happy" lx={-0.5} />
            <Plan t={t} x={mix(1500, 560, pr(t, home, sat + 0.1, lin))} y={1010} s={1.05} go={1} mood="happy" lx={-0.8} />
          </g>
        ) : (
          <g>
            <Actor t={t} id="wait" x={X} y={1016} k={0.68} mood={t > fast + 0.3 ? 'happy' : 'calm'} lx={sn(t, 1.9) * 0.8} ly={t > fast ? -0.5 : 0} sq={wob(t, sat, 0.09)} a={sn(t, 2.2) * 1.4} />
            <Plan t={t} x={560} y={1000 - 40} s={1.05} sag={pr(t, sat + 0.1, sat + 0.4, back)} mood={t > fast ? 'hum' : 'happy'} lx={0.8} cup={1} />
          </g>
        )}
        <Snail t={t} x={mix(1560, 60, pr(t, home, wd(8, 'sun') + 0.6, (x) => 0.12 * x + 0.88 * x * x))} y={1058} s={0.95} flip />
      </Place>
      {t > fast && <Calendar t={t} x={1500} y={300} s={1.25 * popIn(t, fast)} n={kf(t, [[fast + 0.15, 0], [wd(8, 'summer') + 0.1, 3.9]], lin)} />}
    </g>
  );
};

/* 7  The girl cannot pay more. She goes home, and waits. */
const S7: React.FC<T> = ({t}) => {
  const more = wd(7, 'more'),
    so = wd(7, 'So') - 0.1,
    clever = wd(7, 'clever') - 0.05,
    home = wd(7, 'goes') - 0.12;
  if (t < so) {
    const K = 2.45,
      Y = 985,
      can = wd(7, 'cannot'),
      n = 10 * pr(t, L(7) - 0.35, can + 0.1, lin),
      v = fly(t, [[L(7) - 0.4, 900, 700, 1.25], [can, 1000, 640, 1.16], [more, 1060, 560, 1.12], [so, 1080, 540, 1.2]]);
    return (
      <g>
        <Paint />
        <Place id="market" v={v} d={1}>
          <Pole x={1340} y={Y} k={K} top={270} marks={[0, 100, 200]} />
          <PriceTag t={t} x={1220} y={Y - 200 * K} s={0.98} v={200} mood={t > more ? 'sad' : 'proud'} lx={-0.8} ly={0.8} legs="cling" hands={[[-140, t > more ? 80 : 20], [116, -70]]} />
          {/* ten coins of ten: one hundred */}
          <CoinStack x={1010} y={Y} n={n} r={(100 * K) / 10 / 0.42} />
          {t > can && (
            <g>
              <path d={`M1080 ${Y - 100 * K - 12}H1318`} stroke="#fff" strokeWidth={9} strokeDasharray="20 14" strokeDashoffset={-t * 40} strokeLinecap="round" />
              <Rs x={1010} y={Y - 100 * K - 64 - hop(t, can, 24, 0.3)} s={64 * popIn(t, can)} v={100} c="#8a4d06" edge="#fff" />
              {/* what is missing */}
              <g opacity={popIn(t, more - 0.3) > 0 ? 1 : 0}>
                <path d={`M1010 ${Y - 100 * K - 116}V${Y - 200 * K + 30}`} stroke="#e2487c" strokeWidth={13} strokeLinecap="round" />
                <path d={`M980 ${Y - 200 * K + 62}l30 -36 30 36`} fill="none" stroke="#e2487c" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          )}
          <Shade x={620} y={1000} w={170} />
          <Actor t={t} id={t > more - 0.15 ? 'shock' : 'offer'} flip={t <= more - 0.15} x={620} y={1002} k={0.62} mood="worry" lx={0.9} ly={-0.5} sq={wob(t, more - 0.15, 0.05)} />
        </Place>
      </g>
    );
  }
  if (t < home) {
    const v = fly(t, [[so, 860, 560, 1.02], [clever, 960, 540, 1.1], [home, 980, 540, 1.16]]),
      beat = t < clever ? Math.sin(t * 46) : 0;
    return (
      <g>
        <Paint />
        <Place id="market_blur" v={v} d={0.6} />
        {t > clever && <Rays x={660} y={420} c="#fff" o={0.5} a={t * 16} />}
        <Layer v={v}>
          <Actor t={t} id="offer" flip x={640} y={1830} k={1.32} mood={t > clever ? 'sly' : 'calm'} lx={t > clever ? 0.9 : sn(t, 0.9)} ly={t > clever ? 0 : -0.6} a={sn(t, 1.9) * 1} />
          {/* a drum roll from the plan */}
          <Plan t={t} x={1390} y={840} s={1.5} mood={t > clever ? 'joy' : 'happy'} lx={-0.8} ly={0.5} sag={0} />
          <g transform="translate(1390 900)" stroke={INKY} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
            <path d="M-190 -60V110A190 46 0 0 0 190 110V-60Z" fill="url(#gVelvet)" />
            <path d="M-190 -40L-120 130L-50 0L20 156L90 0L150 134L190 -30" fill="none" stroke="#fff" strokeWidth={8} />
            <ellipse cy={-60} rx={190} ry={46} fill="url(#gCream)" />
            {[-1, 1].map((d) => (
              <g key={d}>
                <path d={`M${d * 250} ${-210 + beat * d * 8}L${d * 70} ${-82 + beat * d * 26}`} strokeWidth={17} />
                <path d={`M${d * 250} ${-210 + beat * d * 8}L${d * 70} ${-82 + beat * d * 26}`} stroke="#f2cf97" strokeWidth={8} />
                <circle cx={d * 70} cy={-82 + beat * d * 26} r={14} fill="#f2cf97" strokeWidth={5} />
              </g>
            ))}
          </g>
        </Layer>
        <Confetti t={t} a={clever} x={1340} y={700} n={34} v={900} life={1.4} />
      </g>
    );
  }
  return (
    <g>
      <Paint />
      <Waiting t={t} v={waitV(t)} />
    </g>
  );
};
const waitV = (t: number) => {
  const home = wd(7, 'goes') - 0.12,
    sat = wd(7, 'waits');
  return fly(t, [[home, 1160, 600, 1.12], [sat, 960, 640, 1.3], [sat + 0.6, 960, 650, 1.34], [L(8) + 0.1, 1000, 570, 1.06], [wd(8, 'sun'), 1000, 560, 1.04]]);
};

/** how high the rolling branch is above x, so that stalks reach it */
const twigY = (x: number, X: number) => {
  const ys = [0, 1, 2]
    .map((k) => x - (((((k * 1500 - X * 1.25) % 4500) + 4500) % 4500) - 1500))
    .filter((u) => u >= 560 && u <= 2200)
    .map((u) => (u < 1310 ? 150 - ((u - 560) / 750) * 22 : 128 - ((u - 1310) / 890) ** 1.25 * 175));
  return ys.length ? Math.max(...ys) : 200;
};
/* 8  The summer sun is busy ... Now there are more chairs than people. */
const TRUCKS = ['#7fd0de', '#ff9fb4', '#a8d86a', '#ffd35c', '#c9b6f3', '#ff9d7a'];
const S8: React.FC<T> = ({t}) => {
  const sun = wd(8, 'summer') + 0.02,
    farm = wd(8, 'On') - 0.05,
    ripe = wd(8, 'ripen'),
    road = wd(8, 'and') - 0.42,
    now = wd(8, 'Now') - 0.12;
  if (t < sun)
    return (
      <g>
        <Paint />
        <Waiting t={t} v={waitV(t)} />
      </g>
    );
  if (t < farm) {
    const q = pr(t, sun + 0.1, farm + 0.1, lin),
      sx = mix(180, 1620, q),
      v = fly(t, [[sun, 700, 460, 1.16], [farm, 1160, 460, 1.16]]);
    return (
      <g>
        <Paint />
        <Place id="orchard" v={v} d={1}>
          <clipPath id="sw">
            <rect x={-100} y={-60} width={sx + 200} height={1200} />
          </clipPath>
          <g clipPath="url(#sw)">
            <Pic id="orchard_lit" x={-96} y={-54} w={2112} />
          </g>
          <Rays x={sx} y={300} c="#fff3b0" o={0.35} a={t * 14} />
          <Sun t={t} x={sx} y={290 - Math.abs(sn(t, 0.7)) * 26} r={128} mood="joy" brush lx={0.6} ly={0.7} a={6} />
          {[...Array(8)].map((_, i) => {
            const x = 150 + i * 235,
              g = pr(sx, x - 130, x + 10, lin);
            return <Mango key={i} t={t} x={x} y={730 + (i % 2) * 90} r={92} shadow legs mood={g > 0.8 ? 'joy' : 'hum'} green={1 - g} seed={i} sq={g > 0.5 && g < 1 ? 0.08 : 0} hands={g > 0.8 ? [[-140, -60], [140, -60]] : undefined} />;
          })}
        </Place>
      </g>
    );
  }
  if (t < road) {
    const X = kf(t, [[farm, 0], [wd(8, 'mangoes') + 0.1, 3700], [road, 3900]], (x) => 1 - (1 - x) ** 2),
      speed = 1 - pr(t, farm + 0.6, wd(8, 'mangoes')),
      v = knock(fly(t, [[farm, 960, 520, 1.02], [ripe - 0.1, 960, 500, 1.06], [road, 960, 480, 1.16]]), t, ripe, 10),
      gold = pr(t, ripe - 0.05, ripe + 0.25);
    return (
      <g>
        <Paint />
        <Roll id="orchard" x={X} v={v} d={1} />
        {gold > 0 && (
          <g opacity={gold}>
            <Roll id="orchard_lit" x={X} v={v} d={1} />
          </g>
        )}
        <Layer v={v}>
          {[...Array(3)].map((_, k) => (
            <Branch key={k} t={t} x={((((k * 1500 - X * 1.25) % 4500) + 4500) % 4500) - 1500} />
          ))}
          {[...Array(24)].map((_, i) => {
            const x = ((((i * 205 - X * 1.25) % 4920) + 4920) % 4920) - 400;
            if (x > 2150) return null;
            const p = popIn(t, ripe - 0.05 + rnd(i) * 0.12);
            const y = 370 + (i % 3) * 86,
              r = 96 + (i % 2) * 8 + Math.max(0, p) * 12,
              tilt = sn(t, 1.9, rnd(i)) * 6 - speed * 14,
              top = twigY(x, X);
            return (
              <g key={i}>
                {/* the long stalk that ties him to the branch */}
                <path d={`M${x + Math.sin((tilt * Math.PI) / 180) * r * 1.84} ${y - Math.cos((tilt * Math.PI) / 180) * r * 1.84}Q${x + 10} ${(top + y - r * 1.84) / 2} ${x + 4} ${top}`} stroke="#6b8f35" strokeWidth={9} fill="none" strokeLinecap="round" />
                <Mango t={t} x={x} y={y} r={r} hang arms={gold > 0.5} legs={false} mood={gold > 0.5 ? 'joy' : 'hum'} green={0.95 * (1 - gold)} seed={i * 0.7} a={tilt} sq={wob(t, ripe + rnd(i) * 0.12, 0.16)} hands={[[-134, -70], [134, -70]]} />
              </g>
            );
          })}
        </Layer>
        {speed > 0.05 && <Streaks t={t} n={20} v={4200} c="#fff" o={0.6 * speed} h={11} />}
        {gold > 0 && <Sparks t={t} n={20} x={100} y={120} w={1700} h={640} r={28} c="#fff" />}
      </g>
    );
  }
  if (t < now) {
    const X = (t - road) * 760,
      v = fly(t, [[road, 700, 640, 1.5], [wd(8, 'truck') + 0.2, 720, 640, 1.42], [wd(8, 'truck', 2) + 0.3, 960, 640, 1.04], [now, 1000, 620, 1.08]]);
    return (
      <g>
        <Paint />
        <Roll id="road" x={X + 100} v={v} d={1} />
        <Layer v={v}>
          {[...Array(6)].map((_, i) => {
            const x = 860 + (i - 2) * 640 + Math.sin(t * 1.9 + i) * 12 + (t - road) * 60 - 60;
            return (
              <Truck key={i} t={t} x={x} y={1010} s={0.7} c={TRUCKS[i]} roll={X / 1.1} seed={i} driver="joy">
                {i === 2 ? (
                  <g strokeWidth={0}>
                    <Mango t={t} x={-150} y={-490} r={92} mood="joy" legs={false} suit={1} hands={[[-150, -110 + sn(t, 0.5) * 30], [122, 30]]} lx={0.6} />
                  </g>
                ) : null}
              </Truck>
            );
          })}
        </Layer>
        <Motes t={t} n={26} c="#fff1cf" o={0.8} r={7} vx={-300} vy={-20} />
      </g>
    );
  }
  // chairs rain down: four rows of ten
  const chairs = wd(8, 'chairs'),
    people = wd(8, 'people'),
    tap = wd(8, 'than') - 0.05,
    v = knock(fly(t, [[now, 960, 560, 1.03], [chairs, 960, 600, 1.05], [people - 0.1, 960, 580, 1.02], [LE(8) + 0.7, 960, 610, 1.08]]), t, now + 0.6, 12);
  const rows = [[742, 134, 158], [812, 152, 166], [892, 172, 174], [984, 196, 182]];
  return (
    <g>
      <Paint />
      <Place id="party" v={v} d={1}>
        {[0, 2, 3, 4, 5, 6, 7, 8, 9].map((i, n) => (
          <Folk key={i} t={t} i={i} x={280 + n * 170} y={694} h={300} mood={t > now + 0.7 ? 'joy' : 'shock'} ly={t > now + 0.9 ? 0.6 : -1} lx={sn(t, 1.6, n * 0.2) * 0.8} up={hop(t, chairs + n * 0.05, 34, 0.35)} hands={t > now + 0.7 ? [[-150, -760], [150, -760]] : undefined} />
        ))}
        {rows.map(([y, h, gap], r) =>
          [...Array(10)].map((_, c) => {
            if (r === 3 && c === 4) return null;
            const a = now + 0.12 + r * 0.17 + rnd(r * 10 + c) * 0.3,
              p = pr(t, a - 0.32, a, ei);
            return t > a - 0.32 ? <Chair key={`${r}${c}`} x={960 + (c - 4.5) * gap} y={y - (1 - p) * 900} h={h} face={(r * 3 + c) % 2 === 0} sq={wob(t, a, 0.2)} a={(1 - p) * (rnd(c) - 0.5) * 60} /> : null;
          }),
        )}
        {/* the man from before: still elegant. The fortieth chair is for him */}
        {(() => {
          const [y, h, gap] = rows[3],
            x = 960 - 0.5 * gap,
            q = pr(t, tap - 0.35, tap),
            under = pr(t, tap + 0.2, tap + 0.5);
          return (
            <g>
              {t > tap - 0.35 && <Chair x={mix(mix(2100, x + 84, q), x, under)} y={y + 8} h={h} mango={under < 0.3} face a={on(t, tap, tap + 0.2) ? -14 : 0} />}
              <Folk t={t} i={1} x={x} y={y + 12} h={370} sit={1} mood={t > tap ? (t > tap + 0.45 ? 'joy' : 'shock') : 'proud'} lx={t > tap && t < tap + 0.45 ? 1 : 0} up={hop(t, tap + 0.2, 40, 0.3)} hands={[[-66, -470], [66, -470]]} />
              {under > 0.3 && <Mini x={x} y={y - 92 - hop(t, tap + 0.2, 40, 0.3)} r={38} face />}
            </g>
          );
        })()}
        <PriceTag t={t} x={1690} y={262 + sn(t, 1.4) * 5} s={0.6} v={200} mood="worry" lx={-0.8} ly={0.6} />
      </Place>
      <Board t={t} a={chairs - 0.1} x={620} y={120} s={76} c="#2f7fd0">
        40 chairs
      </Board>
      <Board t={t} a={people - 0.1} x={1200} y={120} s={76}>
        10 people
      </Board>
    </g>
  );
};

/* 9  If one seller asks too much, you just walk to the next stall ... Eighty. */
const Booth: React.FC<{t: number; x: number; y: number; v: number; heap?: number; who: 'seller' | number; mood?: any; pose?: 'sellopen' | 'sellpanic'; lx?: number; c?: string; s?: number; tagMood?: Feel; turn?: number}> = ({t, x, y, v, heap = 1, who, mood = 'happy', pose = 'sellopen', lx = 0, c = '#ffd35c', s = 1, tagMood = 'happy', turn = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {who === 'seller' ? <Actor t={t} id={pose} x={-70} y={0} k={0.52} mood={mood} lx={lx} /> : <Folk t={t} i={who} x={-70} y={0} h={640} apron mood={mood} lx={lx} hands={[[-230, -500], [230, -500]]} />}
    <Table x={0} y={-150} w={620} h={170} c={c} />
    {[...Array(Math.round(24 * heap))].map((_, i) => {
      const r = i < 11 ? 0 : i < 19 ? 1 : 2,
        k = i - [0, 11, 19][r],
        n = [11, 8, 5][r];
      return <Mini key={i} x={-90 + (k - (n - 1) / 2) * 38} y={-190 - r * 32} r={26} a={(rnd(i) - 0.5) * 50} />;
    })}
    <g transform={`translate(215 -300) scale(${Math.cos(turn * Math.PI) * 0.62 || 0.01} .62)`}>
      <PriceTag t={t} x={0} y={0} v={v} mood={tagMood} lx={-0.5} />
    </g>
  </g>
);
const S9: React.FC<T> = ({t}) => {
  const much = wd(9, 'much'),
    walk = wd(9, 'you') - 0.08,
    next = wd(9, 'next'),
    up = wd(9, 'Supply') - 0.12,
    down = wd(9, 'price') - 0.05,
    eighty = wd(9, 'Eighty');
  if (t < walk) {
    const v = fly(t, [[L(9) - 0.4, 800, 560, 1.22], [much, 830, 555, 1.17], [walk, 920, 550, 1.08]]);
    return (
      <g>
        <Paint />
        <Place id="arcade" v={v} d={1}>
          <Booth t={t} x={820} y={860} s={1.15} v={200} who="seller" mood={t > much ? 'worry' : 'happy'} pose={t > much + 0.1 ? 'sellpanic' : 'sellopen'} lx={0.8} tagMood={t > much ? 'worry' : 'proud'} />
          {[[0, 0], [7, 0.32], [2, 0.62], [5, 0.92], [9, 1.2]].map(([f, d]) => {
            const x = mix(-160, 2200, (t - (L(9) - 0.5) - d * 1.1) / 2.1);
            return x > -200 && x < 2200 ? <Folk key={f} t={t} i={f} x={x} y={1150} h={530} go={1} pace={2.4} lx={x < 760 ? 0.2 : 1} mood={x < 640 ? 'happy' : 'polite'} basket /> : null;
          })}
        </Place>
      </g>
    );
  }
  if (t < up) {
    const q = pr(t, walk, up, (x) => 0.25 * x + 0.75 * eio(x)),
      X = q * 1250,
      v = fly(t, [[walk, 960, 600, 1.1], [next, 960, 610, 1.16], [up, 960, 600, 1.12]]),
      there = t > next + 0.25;
    return (
      <g>
        <Paint />
        <Place id="arcade" v={{...v, cx: 700 + q * 520, z: 1.3}} d={1} />
        <Layer v={v}>
          <Booth t={t} x={330 - X} y={880} s={1.1} v={200} who="seller" pose="sellpanic" mood="worry" lx={0.9} tagMood="shock" />
          <Booth t={t} x={2430 - X} y={880} s={1.1} v={150} who={7} c="#8cd3ee" mood="joy" lx={-0.8} tagMood="joy" />
          {[[3, -330], [8, -560]].map(([f, d]) => (
            <Folk key={f} t={t} i={f} x={760 + d + q * 40} y={1020} h={540} go={there ? 0.2 : 1} lx={1} mood="happy" basket />
          ))}
          <Shade x={820} y={1054} w={170} />
          <Actor t={t} id="walk" x={820} y={1056} k={0.6} stride={(t - walk) * 1.9} mood="happy" lx={0.6} />
        </Layer>
      </g>
    );
  }
  const PK = 2.0,
    PY = 950,
    val = kf(t, [[down, 200], [down + 0.45, 160], [down + 0.62, 160], [wd(9, 'down'), 120], [wd(9, 'down') + 0.35, 120], [eighty - 0.02, 80]]),
    more = pr(t, up, down, lin),
    turned = pr(t, wd(9, 'comes'), wd(9, 'down') + 0.2),
    v = knock(fly(t, [[up, 960, 560, 1.02], [down, 960, 520, 1.04], [wd(9, 'down') + 0.3, 960, 570, 1.08], [eighty, 960, 590, 1.18], [LE(9) + 0.8, 960, 600, 1.22]]), t, eighty, 26);
  return (
    <g>
      <Paint />
      <Place id="arcade" v={v} d={1}>
        <Booth t={t} x={262} y={860} s={1} v={turned > 0.5 ? val : 200} who="seller" pose={turned > 0.5 ? 'sellopen' : 'sellpanic'} mood={turned > 0.5 ? 'happy' : 'worry'} heap={0.5 + 0.5 * more} lx={0.7} tagMood={turned > 0.5 ? 'polite' : 'worry'} turn={turned > 0.5 ? 1 - turned : turned} />
        <Booth t={t} x={1540} y={860} s={1} v={Math.min(150, val)} who={7} c="#8cd3ee" mood="joy" heap={0.5 + 0.5 * more} lx={-0.7} tagMood="happy" />
        {/* supply is up: crate upon crate */}
        {[...Array(10)].map((_, i) => {
          const a = up + 0.1 + i * 0.12,
            p = pr(t, a - 0.28, a, ei),
            side = i % 2 ? 1 : -1,
            lvl = Math.floor(i / 2);
          return t > a - 0.28 ? <Crate key={i} t={t} x={960 + side * (300 + (lvl % 2) * 14)} y={PY + 20 - lvl * 82 - (1 - p) * 900} w={200} heap={lvl === 4 ? 12 : 5} faces /> : null;
        })}
        <Poof t={t} a={eighty} x={900} y={PY} r={200} n={12} c="#fff" />
        <Pole x={1010} y={PY} k={PK} top={270} marks={[0, 80, 200]} />
        <PriceTag t={t} x={900} y={Math.min(PY - val * PK, PY - 150)} s={0.9} v={val} mood={t > eighty ? 'joy' : t > down ? 'shock' : 'happy'} ly={t < eighty ? 0.8 : 0} lx={0.2} legs="cling" hands={[[-140, t > eighty ? -90 : -40], [118, -60]]} sq={wob(t, eighty, 0.2)} />
        {t > eighty - 0.25 && <Actor t={t} id="cheer" x={640} y={1010 - Math.abs(Math.sin((t - eighty) * 6)) * 80} k={0.44} mood="laugh" />}
        <Confetti t={t} a={eighty} x={960} y={620} n={60} v={1300} life={2.4} />
      </Place>
      <Board t={t} a={wd(9, 'up') - 0.15} b={down} x={960} y={120} s={76} c="#2f7fd0">
        supply is up
      </Board>
      <Board t={t} a={down + 0.1} b={eighty - 0.1} x={960} y={120} s={76} c="#3aa653">
        price comes down
      </Board>
    </g>
  );
};

/* 10  He did nothing wrong. He only arrived with the whole family. */
const S10: React.FC<T> = ({t}) => {
  const kilo = wd(10, 'kilo'),
    twenty = wd(10, 'twenty'),
    and = wd(10, 'And', 2) - 0.12,
    he = wd(10, 'He') - 0.15,
    sweet = wd(10, 'sweet'),
    noth = wd(10, 'nothing'),
    only = wd(10, 'only') - 0.32,
    fam = wd(10, 'family') + 0.25,
    end = LE(10) + 2.1;
  if (t < and) {
    const gx = 560,
      gy = 1096,
      gk = 0.64,
      sx = 1400,
      sy = 1112,
      sk = 0.7,
      [hx, hy] = hand('offer', gx, gy, gk, 70, 355, true),
      [mx, my] = hand('selloffer', sx, sy, sk, 70, 365),
      give = pr(t, L(10) - 0.15, L(10) + 0.3),
      bag = pr(t, kilo - 0.35, kilo + 0.15),
      backN = pr(t, twenty - 0.05, twenty + 0.45),
      v = fly(t, [[L(10) - 0.4, 960, 560, 1.1], [kilo, 900, 560, 1.2], [twenty + 0.4, 920, 540, 1.16], [and, 900, 540, 1.24]]);
    return (
      <g>
        <Paint />
        <Stall
          t={t}
          v={v}
          id="c10"
          behind={
            <g>
              <Actor t={t} id="offer" flip x={gx} y={gy - hop(t, kilo + 0.1, 40, 0.35)} k={gk} mood={t > kilo ? 'laugh' : 'happy'} lx={0.9} ly={t > kilo ? 0.5 : 0} />
              <Actor t={t} id="selloffer" x={sx} y={sy} k={sk} mood={t > kilo ? 'laugh' : 'happy'} lx={-0.9} ly={0.2} />
            </g>
          }
        >
          <PriceTag t={t} x={1010} y={775} s={0.78} v={80} mood="joy" lx={sn(t, 1.4)} />
          <Crate t={t} x={1330} y={1012} w={290} heap={12} faces />
          <Kilo x={mix(mx + 20, 720, bag)} y={mix(my - 10, 985, bag) - Math.sin(bag * Math.PI) * 130} s={mix(0.8, 1.15, bag)} a={(1 - bag) * 10} />
          {give < 1 && <Note t={t} x={mix(hx, mx, give)} y={mix(hy, my, give) - 60 - Math.sin(give * Math.PI) * 170} v={100} s={1} a={give * 340} />}
          {backN > 0 && <Note t={t} x={mix(mx, hx + 10, backN)} y={mix(my, hy, backN) - 62 - Math.sin(backN * Math.PI) * 170} v={20} s={1.12} a={(1 - backN) * -340 + sn(t, 1.7) * 5} />}
          {t > twenty + 0.4 && <Sparks t={t} n={8} x={hx - 130} y={hy - 180} w={270} h={200} r={22} c="#fff" />}
        </Stall>
        <Board t={t} a={twenty} b={and - 0.02} x={960} y={150} s={84} c="#3aa653">
          100 − 80 = 20
        </Board>
      </g>
    );
  }
  if (t < he) {
    const v = fly(t, [[and, 900, 640, 1.2], [wd(10, 'mango'), 940, 690, 1.42], [he, 950, 700, 1.52]]);
    return (
      <g>
        <Paint />
        <Stall t={t} v={v} id="c11" behind={<Actor t={t} id="wait" x={760} y={1196} k={0.92} mood={t > wd(10, 'mango') ? 'happy' : 'calm'} lx={0.8} ly={0.7} a={sn(t, 2.4) * 1.5} />}>
          <Mango t={t} x={1130} y={810} r={112} shadow mood="worry" lx={-0.9} ly={-0.2} suit={1} hands={[[-60, 84], [122, 50]]} a={sn(t, 0.32) * 1.2} />
          <PriceTag t={t} x={1390} y={828} s={0.74} v={80} mood="sad" lx={-0.9} />
        </Stall>
      </g>
    );
  }
  if (t < only) {
    const open = pr(t, he + 0.25, he + 0.65),
      fill = pr(t, wd(10, 'just') - 0.1, sweet + 0.2),
      v = fly(t, [[he, 960, 600, 1.16], [sweet, 960, 590, 1.06], [noth - 0.2, 960, 600, 1.08], [only, 1130, 610, 1.24]]),
      gift = pr(t, noth - 0.35, noth + 0.1),
      free = t > noth;
    const half = (x: number) => (
      <g transform={`translate(${x} 640)`}>
        <g opacity={open}>
          <circle r={300} fill="#fff7c0" opacity={0.35 + 0.1 * sn(t, 1.4)} />
          <circle r={230} fill="#fffbe0" opacity={0.5} />
        </g>
      </g>
    );
    const jar = (x: number) => (
      <g transform={`translate(${x} 900)`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
        <Shade x={0} y={0} w={64} />
        <path d="M-50 -196H50V-14Q50 0 36 0H-36Q-50 0 -50 -14Z" fill="#fff" fillOpacity=".8" />
        <rect x={-44} y={-6 - 150 * fill} width={88} height={150 * fill} rx={8} fill="#ffae1f" stroke="none" />
        <ellipse cy={-6 - 150 * fill} rx={44} ry={9} fill="#ffd35c" stroke="none" />
        <path d="M-50 -196H50V-14Q50 0 36 0H-36Q-50 0 -50 -14Z" fill="none" />
        <rect x={-58} y={-214} width={116} height={24} rx={8} fill="#8cd3ee" />
        <path d="M-30 -170V-40" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity=".9" />
      </g>
    );
    return (
      <g>
        <Paint />
        <Place id="mangoworld" v={v} d={1}>
          <Rays x={960} y={420} c="#fff" o={0.3 + (free ? 0.25 : 0)} a={t * 8} />
          {half(660)}
          {half(1260)}
          {jar(400)}
          {jar(1520)}
          <path d={`M470 744H1450`} stroke="#fff" strokeWidth={8} strokeDasharray="22 16" strokeDashoffset={-t * 40} opacity={fill > 0.95 && !free ? 0.9 : 0} />
          <Mango t={t} x={660} y={640} r={158} shadow mood={free ? 'joy' : 'happy'} lx={0.8} bow={gift < 0.05 ? 1 : 0} hands={gift > 0 ? [[-124, 30], [gift < 1 ? 170 : 140, gift < 1 ? 0 : -70]] : undefined} sq={wob(t, sweet, 0.06)} />
          <Mango t={t} x={1260} y={640 - hop(t, noth + 0.05, 70, 0.4)} r={158} shadow mood={free ? 'joy' : t > sweet ? 'happy' : 'worry'} lx={-0.8} bow={gift >= 1 ? 1 : 0} suit={0} hands={free ? [[-140, -80], [140, -80]] : undefined} sq={wob(t, sweet, 0.06) + wob(t, noth + 0.45, 0.1)} />
          {gift > 0 && gift < 1 && (
            <g transform={`translate(${mix(662, 1262, gift)} ${770 - Math.sin(gift * Math.PI) * 320}) rotate(${gift * 360})`}>
              <Bow s={1.58} />
            </g>
          )}
          <Confetti t={t} a={noth + 0.1} x={1260} y={560} n={50} v={1100} life={2} />
        </Place>
        <Motes t={t} n={30} c="#fffbe0" o={0.9} r={6} />
        <Board t={t} a={sweet - 0.1} b={noth - 0.35} x={960} y={150} s={88} c="#f0683c">
          just as sweet
        </Board>
        <Board t={t} a={noth} b={only} x={960} y={125} s={88} c="#3aa653">
          not guilty!
        </Board>
      </g>
    );
  }
  // the family photograph: his relations and the brother himself
  const flash = t > fam ? cl(1 - (t - fam) / 0.45) : 0,
    snap = t > fam,
    join = popIn(t, wd(10, 'whole') - 0.45),
    v = fly(t, [[only, 960, 800, 2.1], [wd(10, 'arrived'), 960, 790, 1.9], [wd(10, 'whole') + 0.1, 960, 600, 1.03], [fam, 960, 590, 1.05], [end + 5, 960, 580, 1.09]]),
    REL = [[640, 27, 74], [686, 25, 78], [736, 25, 80], [792, 23, 84], [852, 21, 90], [922, 0, 0]];
  let left = 121;
  return (
    <g>
      <Paint />
      <Place id="orchard" v={v} d={1}>
        <Pic id="orchard_lit" x={-96} y={-54} w={2112} op={0.6} />
        <Rays x={960} y={420} c="#fff3b0" o={0.3} a={t * 6} />
        {join > 0 && (
          <g>
            <Actor t={t} id="cheer" x={960} y={640 - Math.abs(Math.sin((t - only) * 4.2)) * (snap ? 26 : 90)} k={0.42 * join} mood="laugh" />
            <Actor t={t} id="sellopen" x={1330} y={700} k={0.42 * join} mood="laugh" lx={-0.6} />
            <Truck t={t} x={330} y={690} s={0.5 * join} c="#ff9fb4" seed={3} roll={0} driver="joy" />
          </g>
        )}
        {REL.map(([y, n, gap], r) => {
          const c = Math.min(n, left);
          left -= c;
          return [...Array(c)].map((_, i) => {
            const a = wd(10, 'arrived') - 0.2 + Math.abs(i - (c - 1) / 2) * 0.03 + (4 - r) * 0.05,
              p = popIn(t, a, 0.35);
            return p > 0 ? <Mini key={`${r}${i}`} x={960 + (i - (c - 1) / 2) * gap + (r % 2) * 20} y={y + 20 - hop(t, fam - 0.5 + rnd(i * 7 + r) * 0.3, 26, 0.3) + sn(t, 1.4, rnd(i + r * 30)) * 3} r={(38 + r * 4) * p} a={(rnd(i * 3 + r) - 0.5) * 24} face /> : null;
          });
        })}
        <Mango t={t} x={960} y={880} r={98} shadow mood={t > wd(10, 'whole') ? 'joy' : 'happy'} suit={1} hands={[[-140, -70 + sn(t, 0.5) * 20], [122, 50]]} sq={wob(t, only, 0.08)} />
        {t > wd(10, 'whole') - 0.2 && (
          <g>
            <Mango t={t} x={720} y={888} r={98 * popIn(t, wd(10, 'whole') - 0.2)} shadow mood="joy" bow={1} lx={0.8} hands={[[-130, 40], [150, -10]]} />
            <PriceTag t={t} x={1210} y={884} s={0.62 * popIn(t, wd(10, 'whole') - 0.1)} v={80} mood="joy" lx={-0.8} />
          </g>
        )}
      </Place>
      {snap && (
        <g>
          <path d="M-20 -20H1940V1100H-20ZM70 50V985H1850V50Z" fill="#fff" fillRule="evenodd" opacity={pr(t, fam, fam + 0.15)} />
          <path d="M70 50H1850V985H70Z" fill="none" stroke="#d5dfec" strokeWidth={5} />
          <g opacity={1 - pr(t, end - 0.2, end + 0.1)}>
            <Words x={960} y={1034} s={52} c="#e2487c">
              the whole family
            </Words>
          </g>
        </g>
      )}
      {flash > 0 && <rect width={1920} height={1080} fill="#fff" opacity={flash} />}
      <Confetti t={t} a={fam + 0.1} x={960} y={360} n={70} v={1500} life={2.6} />
      <Recap
        t={t}
        a={end}
        rows={['A price needs two yeses: buyer and seller.', 'Demand: what buyers want and can pay for.', 'Supply: what sellers bring to sell.', 'Big demand, small supply: the price goes up.', 'Big supply: the price comes down.']}
      />
      {t > end + 0.4 && (
        <g opacity={pr(t, end + 0.4, end + 0.9)}>
          <Words x={960} y={1012} s={34} c="#17364a" edge="#ffffff">
            Prices in this story are examples. Real ones change by place and year.
          </Words>
          <Mango t={t} x={150} y={800} r={92} shadow bow={1} mood="joy" lx={0.7} hands={[[-120, 50], [140, -70 + sn(t, 0.7) * 16]]} />
          <Mango t={t} x={1772} y={800} r={92} shadow mood="joy" lx={-0.7} hands={[[-140, -70 + sn(t, 0.7) * 16], [120, 50]]} />
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffe07a', 720, 700]},
  {C: S2, from: ['#ffffff', 1330, 560]},
  {C: S3, from: ['#ff9fb4', 960, 560]},
  {C: S4, from: ['#ffd35c', 1100, 560]},
  {C: S5, k: 'zoom'},
  {C: S6, from: ['#ff9fb4', 960, 700]},
  {C: S7, from: ['#ffd35c', 960, 300]},
  {C: S8, k: 'cut'},
  {C: S9, from: ['#ffe07a', 960, 760]},
  {C: S10, k: 'zoom'},
];
