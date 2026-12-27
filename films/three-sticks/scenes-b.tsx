// Lines 5 to 9
import React from 'react';
import {Glow, Layer, Place, Roll, Spark, back, cl, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P} from '@kit';
import {BX, Bar, Big, Biscuit, COB, Cloud, Dog, DogFlat, DogFront, DogTop, GW, GY, INK, Kid, Leaves, Loop, Meadow, PY, Paint, RASP, Span, Stick, U, popIn} from './cast';
import {Cuts, Field, Ink, Word, along, left} from './stage';

type S = React.FC<{t: number}>;

/* ---------------------------------------------------------------- 5: another way round, and always a gap */
export const S5: S = ({t}) => {
  const w = (x: string, n?: number) => wd(5, x, n),
    x0 = 700,
    B3 = x0 + 3 * U,
    lean = kf(t, [[w('puts') - 0.4, 90], [w('bottom'), 91], [w('talks'), 88], [w('But'), 91]]),
    v = fly(t, [[w('So') - 0.7, 880, 820, 1.5], [w('bottom'), 880, 800, 1.42], [w('instead') + 0.4, 960, 560, 1.03], [w('firmly') + 0.6, 1010, 440, 1.22]]),
    yawn = pr(t, w('firmly'), w('firmly') + 0.3) * (1 - pr(t, w('firmly') + 0.8, w('firmly') + 1.1)),
    tries: [number, string, number][] = [
      [w('But') + 0.25, '3', 3],
      [w('gap'), '4', 4],
      [w('never'), '8', 8],
    ];
  let k = 0;
  tries.forEach(([a], i) => {
    if (t >= a) k = i;
  });
  const [ta, , base] = tries[k],
    swing = pr(t, ta, ta + 0.5, eio),
    X0 = 250,
    Y = 610,
    // left end of the base; the two other sticks swing down to the left when the base is short
    b0 = base === 8 ? X0 : X0 + (8 - base) * U,
    ends: [number, number, number, number] = base === 3 ? [4, 8, 180, 180] : base === 4 ? [3, 8, 180, 180] : [3, 4, 0, 180],
    gx0 = base === 8 ? X0 + 3 * U : b0 - 5 * U + (base === 4 ? U : 0),
    lie = popIn(t, w('dog', 2) + 0.15, 0.3);
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="5"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Meadow
                  t={t}
                  v={v}
                  bank={
                    <g>
                      <Stick t={t} x={x0} y={GY - 11} n={3} u={U} ang={0} feel="joy" at={0.5} />
                      <Stick t={t} x={x0} y={GY - 26} n={4} u={U} ang={lean + 3 + sn(t, 1.3) * 1.5} feel="keen" up />
                      <Stick t={t} x={B3} y={GY - 26} n={8} u={U} ang={lean + sn(t, 1.7) * 0.6} kind="giant" feel={yawn > 0.2 ? 'yawn' : 'calm'} up at={0.55} />
                      <Loop x={x0} y={GY - 24} u={U} ends={[[x0 - 34, GY + 14]]} />
                      <Loop x={B3} y={GY - 24} u={U} ends={[[B3 + 34, GY + 14]]} />
                      {t < w('and') ? (
                        <Kid t={t} id="push" x={B3 + 175} y={GY - 4} u={U} flip mood="worry" a={sn(t, 0.5) * 1.5} ly={-0.4} />
                      ) : (
                        <Kid t={t} id="sure" x={B3 + 260} y={GY + 4} u={U * 1.05} mood="talk" lx={-0.8} ly={-0.9} a={sn(t, 0.7) * 2.5} />
                      )}
                      <Kid t={t} id="think" x={430} y={GY - 10} u={U} mood="hmm" lx={0.4} ly={-0.5} />
                      <DogFront t={t} x={1500} y={GY + 20} u={U * 1.15} feel="calm" lx={-0.9} ly={-0.9} tilt={-9} />
                    </g>
                  }
                />
                <Word t={t} a={w('firmly')} x={1490} y={250} s={110} c="#e8600a" r={-3}>
                  meet. now.
                </Word>
              </g>
            ),
          },
          {
            a: w('But'),
            x: 960,
            y: 200,
            c: '#8cba48',
            el: () => {
              const va = fly(t, [[w('But'), 900, 560, 1.1], [w('one', 2), 860, 580, 1.2]]),
                // a short base with both others leaning left, or the long base with both leaning in
                L0: P = [b0, Y],
                R0: P = [b0 + base * U, Y],
                a1 = base === 8 ? (1 - swing) * 70 : 180 - (1 - swing) * 70,
                a2 = base === 8 ? 180 - (1 - swing) * 70 : 180 - (1 - swing) * 40,
                g = pr(t, ta + 0.45, ta + 0.75, back);
              return (
                <g>
                  <Place id="above" v={va} d={1}>
                    {swing >= 1 && <Glow x={gx0 + U / 2} y={Y} r={170} c="#fff" o={0.9 * cl(g)} />}
                    {/* lying side by side, so that all three can be seen: the ends are still exactly above one another */}
                    <Stick t={t} x={L0[0]} y={L0[1] + 34} n={base} u={U} ang={0} kind={base === 8 ? 'giant' : 'short'} feel="calm" at={0.5} />
                    <Stick t={t} x={R0[0]} y={R0[1] - (base === 8 ? 0 : 6)} n={ends[1]} u={U} ang={a2} kind={base === 8 ? 'short' : 'giant'} feel="worry" />
                    <Stick t={t} x={L0[0]} y={L0[1] - (base === 8 ? 0 : 34)} n={ends[0]} u={U} ang={a1} feel="worry" />
                    <Loop x={L0[0]} y={L0[1] + 2} u={U} />
                    <Loop x={R0[0]} y={R0[1] + 6} u={U} />
                    <Span x0={gx0} x1={gx0 + U} y={Y - 62} c="#e8600a" p={swing >= 1 ? g : 0} label="1 dog" s={54} />
                  </Place>
                  <Word t={t} a={w('always')} x={900} y={170} s={120} c="#e8600a">
                    always a gap
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('one', 2) - 0.1,
            x: 760,
            y: 620,
            el: () => {
              const vv = fly(t, [[w('one', 2), 960, 620, 1.12], [w('checks'), 960, 640, 1.2], [w('checks') + 1.3, 960, 650, 1.34]]),
                u = 560,
                gx = 680,
                y = 900,
                walk = pr(t, w('one', 2) - 0.2, w('dog', 2) - 0.1, (q) => q),
                down = t > w('dog', 2) + 0.1;
              return (
                <g>
                  <Meadow t={t} v={vv} blur>
                    <Stick t={t} x={gx - 3 * u} y={y - 40} n={3} u={u} ang={0} feel={down ? 'joy' : 'worry'} at={0.88} />
                    <Stick t={t} x={gx + u + 4 * u} y={y - 40} n={4} u={u} ang={180} feel={down ? 'joy' : 'worry'} at={0.93} />
                    <Stick t={t} x={gx - 3 * u} y={y + 75} n={8} u={u} ang={0} kind="giant" feel="sleep" at={0.47} />
                    {down ? (
                      <DogFlat t={t} x={gx} y={y + 8} u={u} feel={t > w('checks') + 0.55 ? 'sleep' : 'smug'} k={1 + (1 - lie) * -0.12} />
                    ) : (
                      <Dog t={t} x={mix(250, 960, walk)} y={mix(y - 84, y + 8, pr(walk, 0.55, 0.75))} u={u} go={walk < 1 ? 1 : 0} pace={2} feel="calm" lx={0.8} ly={0.5} shade={false} />
                    )}
                    {down && <Span x0={gx} x1={gx + u} y={y - 175} c="#e8600a" p={popIn(t, w('checks'))} label="1 dog" s={110} />}
                    {[gx, gx + u].map((q, i) => (
                      <Spark key={i} x={q} y={y - 40} r={90 * Math.sin(cl((t - w('checks')) / 0.6) * Math.PI)} c="#fff" />
                    ))}
                  </Meadow>
                  {t > w('checks') + 0.6 &&
                    [0, 1, 2].map((i) => {
                      const q = ((t - w('checks')) * 0.7 + i * 0.33) % 1;
                      return (
                        <Big key={i} x={1330 + q * 130} y={690 - q * 260} s={40 + q * 46} c="#6a4fc0" o={Math.sin(q * 3.14)}>
                          z
                        </Big>
                      );
                    })}
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ---------------------------------------------------------------- 6: Veer fetches a longer one, and a cloud looks at its watch */
export const S6: S = ({t}) => {
  const w = (x: string, n?: number) => wd(6, x, n),
    go = pr(t, w('longer') - 0.1, w('off') + 0.3, (q) => q * q),
    v = fly(t, [[w('We') - 0.7, 760, 760, 1.42], [w('off'), 640, 760, 1.42]]),
    X = 700 + (t - w('off')) * 330;
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="6"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Field
                  t={t}
                  v={v}
                  small="worry"
                  behind={
                    <>
                      <Kid t={t} id="think" x={870} y={945} u={U} mood="hmm" flip lx={-0.5} ly={go > 0.1 ? 0 : 0.6} />
                      {t < w('longer') - 0.1 ? (
                        <Kid t={t} id="sure" x={560} y={952} u={U} mood="talk" lx={0.5} />
                      ) : (
                        <Kid t={t} id="carry" x={mix(560, -120, go)} y={952 - Math.abs(sn(t, 0.7)) * 9} u={U} flip mood="smile" a={sn(t, 0.7) * 1.5} />
                      )}
                    </>
                  }
                  front={<DogFlat t={t} x={left() + 3 * U} y={GY - GW + 3} u={U} feel="sleep" />}
                />
                <Word t={t} a={w('longer')} b={w('Veer')} x={1060} y={200} s={130} c={COB}>
                  longer stick
                </Word>
              </g>
            ),
          },
          {
            a: w('off') - 0.05,
            x: 200,
            y: 600,
            c: '#6fae3c',
            el: () => {
              const vf = fly(t, [[w('off'), 960, 600, 1.12], [w('Ira'), 960, 480, 1.05]]);
              return (
                <g>
                  <Roll id="forest" x={3000 - X} v={vf} d={1} />
                  <Layer v={vf} d={1}>
                    {[0, 1, 2].map((i) => (
                      <Stick key={i} t={t} x={-150 + i * 560 + (X - 700)} y={1005 + (i % 2) * 26} n={2.4 + i * 0.5} u={190} ang={[4, -3, 5][i]} marks={0} feel={i === 1 ? 'keen' : 'joy'} />
                    ))}
                    <Kid t={t} id="carry" x={1060} y={1000 - Math.abs(sn(t, 0.7)) * 14} u={285} flip mood="shock" lx={-0.6} ly={-0.9} a={2 + sn(t, 0.7) * 1.5} />
                  </Layer>
                </g>
              );
            },
          },
          {
            a: w('Ira') - 0.1,
            x: 960,
            y: 540,
            c: '#69b8ea',
            el: () => {
              const vv = fly(t, [[w('Ira'), 960, 560, 1.05], [w('sure') + 0.5, 900, 520, 1.16]]),
                p = popIn(t, w('is') - 0.05, 0.35);
              return (
                <Meadow t={t} v={vv} blur>
                  <Kid t={t} id="think" x={620} y={1330} u={400} mood="hmm" lx={kf(t, [[w('Ira'), 0.8], [w('sure'), 0.8], [w('sure') + 0.4, -0.2]])} ly={-0.4} a={sn(t, 2.4) * 1.4} />
                  {[0, 1, 2].map((i) => (
                    <circle key={i} cx={850 + i * 62} cy={560 - i * 58} r={(14 + i * 9) * cl(p * 3 - i)} fill="#fff" stroke={INK} strokeWidth={5} />
                  ))}
                  <g transform={`translate(1330 330) scale(${p})`}>
                    <path d="M-330 40C-400 -90 -290 -190 -180 -170C-110 -270 60 -260 110 -190C250 -240 370 -140 330 -20C400 90 280 190 160 160C60 230 -100 220 -150 160C-270 200 -380 130 -330 40Z" fill="#fff" stroke={INK} strokeWidth={7} />
                    <Stick t={t} x={-250} y={90} n={8} u={62} ang={0} kind="giant" feel={null} />
                    <Stick t={t} x={-250} y={78} n={3} u={62} ang={44 + sn(t, 1.4) * 6} feel="worry" />
                    <Stick t={t} x={246} y={78} n={4} u={62} ang={136 - sn(t, 1.4) * 6} feel="worry" />
                    <Big x={0} y={-90} s={150} c={RASP}>
                      ?
                    </Big>
                  </g>
                </Meadow>
              );
            },
          },
          {
            a: w('Behind') - 0.05,
            x: 960,
            y: 320,
            c: '#d5d5ee',
            el: () => {
              const vv = fly(t, [[w('Behind'), 960, 540, 1.03], [w('small'), 720, 400, 1.6], [w('looks'), 690, 350, 2.2], [w('watch') + 0.9, 690, 340, 2.45]]),
                up = kf(t, [[w('the') - 0.1, 0], [w('hills') + 0.3, 0.42], [w('small') - 0.1, 0.42], [w('grey') + 0.3, 1]]),
                nod = t > w('watch') + 0.1 ? Math.abs(sn(t, 0.7)) * 0.5 : 0;
              return (
                <g>
                  <Place id="valley" v={vv} d={1}>
                    <clipPath id="hills">
                      <path d="M0 -60H1920V440L1100 462L980 474L860 470L760 460L640 458L520 446L400 430L0 436Z" />
                    </clipPath>
                    <g clipPath="url(#hills)">
                      <Cloud t={t} x={680} y={mix(520, 344, up)} s={0.66} watch={pr(t, w('looks') - 0.1, w('its'), back)} lx={t > w('looks') ? 1 : sn(t, 1.6)} ly={t > w('looks') ? 0.2 + nod : 0.2} smile={t > w('watch') + 0.1} />
                    </g>
                  </Place>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ---------------------------------------------------------------- 7: the direct way */
const DOG: P = [300, 300],
  TREE: P = [1290, 470],
  BASKET: P = [560, 760];
const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const paws = (a: P, b: P, p: number, n: number, key: string) =>
  [...Array(n)].map((_, i) => {
    const q = (i + 0.5) / n,
      e = along(a, b, q),
      an = Math.atan2(b[1] - a[1], b[0] - a[0]),
      s = i % 2 ? 1 : -1;
    return q < p ? (
      <g key={key + i} transform={`translate(${e[0] - Math.sin(an) * 8 * s} ${e[1] + Math.cos(an) * 8 * s}) rotate(${(an * 180) / Math.PI + 90})`} fill="#fff">
        <ellipse cy={5} rx={9} ry={8} />
        {[-1, 0, 1].map((d) => (
          <circle key={d} cx={d * 8} cy={-7 + Math.abs(d) * 3} r={4} />
        ))}
      </g>
    ) : null;
  });
const Ant: React.FC<{t: number; x: number; y: number; s: number; i: number; flip?: boolean}> = ({t, x, y, s, i, flip}) => (
  <g transform={`translate(${x} ${y - Math.abs(sn(t, 0.5, i * 0.13)) * 5 * s}) scale(${flip ? -s : s} ${s})`} stroke="#3a1c14" strokeWidth={2.5} strokeLinecap="round">
    {[-10, 0, 10].map((q, k) => (
      <path key={q} d={`M${q} 0l${-4 + Math.sin(t * 16 + k) * 3} 14`} fill="none" />
    ))}
    <ellipse cx={-14} rx={11} ry={8} fill="#8a3a22" />
    <circle cx={2} cy={-1} r={6} fill="#8a3a22" />
    <circle cx={15} cy={-4} r={9} fill="#a8492c" />
    <path d="M18 -12q4 -10 10 -10M12 -12q0 -10 5 -13" fill="none" />
    <circle cx={18} cy={-6} r={3.4} fill="#fff" strokeWidth={1.2} />
    <ellipse cx={20} cy={1} rx={2.4} ry={1 + Math.abs(sn(t, 0.9, i * 0.2)) * 3} fill="#fff" stroke="none" />
  </g>
);
export const S7: S = ({t}) => {
  const w = (x: string, n?: number) => wd(7, x, n),
    round = dist(DOG, BASKET) + dist(BASKET, TREE),
    direct = dist(DOG, TREE),
    pc = pr(t, w('go') - 0.1, w('basket') + 0.45, eio) * round,
    d1 = dist(DOG, BASKET),
    p1 = cl(pc / d1),
    p2 = cl((pc - d1) / (round - d1)),
    run = pr(t, w('direct') - 0.15, w('is', 2) + 0.15, eio),
    an = (Math.atan2(TREE[1] - DOG[1], TREE[0] - DOG[0]) * 180) / Math.PI,
    look = kf(t, [[w('go'), 70], [w('why') - 0.2, 70], [w('would'), an]]),
    at = along(DOG, TREE, mix(0, 0.9, run)),
    bs = 1150 / round;
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="7"
        list={[
          {
            a: 0,
            el: () => {
              const v = fly(t, [[w('Under') - 0.6, 700, 700, 1.3], [w('one'), 660, 830, 1.9], [w('biscuit') + 0.9, 650, 840, 2.15]]);
              return (
                <g>
                  <Meadow t={t} v={v}>
                    <path d="M560 300L520 960H800L700 300Z" fill="#fff6c4" opacity={0.42 + 0.08 * sn(t, 2.2)} />
                    <Glow x={660} y={930} r={190} c="#fff3b0" o={0.9} />
                    <ellipse cx={660} cy={958} rx={84} ry={13} fill="#2c4a2a" opacity=".28" />
                    <Biscuit x={660} y={925 + sn(t, 2.4) * 4} r={62} a={-10} />
                    {[0, 1, 2].map((i) => (
                      <Spark key={i} x={600 + i * 62} y={870 + sn(t, 2, i * 0.4) * 12} r={24 * Math.abs(sn(t, 1.4, i * 0.3))} c="#fff" />
                    ))}
                    {[...Array(9)].map((_, i) => (
                      <Ant key={i} t={t} i={i} x={505 + (i % 5) * 26 - (i > 4 ? -10 : 0)} y={968 + (i > 4 ? 26 : 0)} s={0.8} />
                    ))}
                    {[...Array(6)].map((_, i) => (
                      <Ant key={i} t={t} i={i + 9} x={790 + (i % 4) * 28} y={966 + (i > 3 ? 26 : 0)} s={0.8} flip />
                    ))}
                  </Meadow>
                  <Word t={t} a={w('last')} x={960} y={170} s={140} c="#b8620c">
                    last biscuit
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('dog') - 0.2,
            x: 960,
            y: 540,
            c: '#8cba48',
            el: () => {
              const v = fly(t, [[w('dog'), 900, 540, 1.04], [w('basket'), 860, 560, 1.1], [w('direct'), 880, 480, 1.06], [w('always'), 960, 500, 1.12]]),
                e1 = along(DOG, BASKET, p1),
                e2 = along(BASKET, TREE, p2);
              return (
                <g>
                  <Place id="above" v={v} d={1}>
                    {p1 > 0 && (
                      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
                        {[
                          ['#fff', 50],
                          [COB, 38],
                        ].map(([c, q]) => (
                          <path key={c} d={`M${DOG[0]} ${DOG[1]}L${e1[0]} ${e1[1]}${p2 > 0 ? `L${e2[0]} ${e2[1]}` : ''}`} stroke={c as string} strokeWidth={q as number} />
                        ))}
                      </g>
                    )}
                    {paws(DOG, BASKET, p1, 7, 'a')}
                    {paws(BASKET, TREE, p2, 12, 'b')}
                    {run > 0 && (
                      <g strokeLinecap="round">
                        <path d={`M${DOG[0]} ${DOG[1]}L${at[0]} ${at[1]}`} stroke="#fff" strokeWidth={50} />
                        <path d={`M${DOG[0]} ${DOG[1]}L${at[0]} ${at[1]}`} stroke={RASP} strokeWidth={38} />
                      </g>
                    )}
                    <Glow x={TREE[0]} y={TREE[1]} r={120} c="#fff3b0" o={0.8} />
                    <Biscuit x={TREE[0]} y={TREE[1]} r={run > 0.93 ? 0.01 : 54} a={t * 20} />
                    <DogTop t={t} x={at[0]} y={at[1]} a={run > 0 ? an : look} u={230} go={run > 0 && run < 1 ? 1 : 0} />
                    {t > w('basket') && t < w('direct') + 0.3 && [0, 1, 2, 3].map((i) => <Ant key={i} t={t} i={i} x={BASKET[0] + 60 + ((t - w('basket')) * 60 + i * 36)} y={BASKET[1] - 60 - ((t - w('basket')) * 60 + i * 36) * 0.4 + 40} s={0.8} />)}
                  </Place>
                  <Word t={t} a={w('round')} b={w('why')} x={1050} y={900} s={120} c={COB}>
                    way round
                  </Word>
                  <Word t={t} a={w('why')} b={w('direct') - 0.1} x={660} y={170} s={130} c="#e8600a">
                    but why?
                  </Word>
                  <Word t={t} a={w('direct')} x={820} y={190} s={130} c={RASP}>
                    direct way
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('always') - 0.1,
            x: 1200,
            y: 480,
            c: RASP,
            el: () => {
              const v = fly(t, [[w('always'), 960, 560, 1.03], [w('way', 2) + 0.7, 980, 560, 1.08]]),
                a = w('always');
              return (
                <Meadow t={t} v={v} blur>
                  <Bar ticks={false} x={640} y={400} n={(direct * bs) / 100} u={100} c={RASP} h={110} p={pr(t, a, a + 0.35, eo)} />
                  <Bar ticks={false} x={640} y={580} n={(round * bs) / 100} u={100} c={COB} h={110} p={pr(t, a + 0.1, a + 0.6, eo)} />
                  <Big x={640 + (direct * bs) / 2} y={400} s={74} c={RASP} o={cl((t - a - 0.2) * 6)}>
                    direct way
                  </Big>
                  <Big x={640 + (round * bs) / 2} y={580} s={74} c={COB} o={cl((t - a - 0.35) * 6)}>
                    way round
                  </Big>
                  <Kid t={t} id="show" x={330} y={1080} u={320} mood="talk" lx={0.5} ly={-0.3} />
                  <DogFront t={t} x={1250} y={1010} u={560} feel="joy" eL={14} eR={14} />
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <path key={i} d="M-7 -4L2 -7L8 1L0 7Z" transform={`translate(${1250 + (rnd(i) - 0.5) * 230} ${800 + rnd(i * 3) * 190}) rotate(${i * 50})`} fill="#e0a04c" />
                  ))}
                  <Word t={t} a={w('shortest')} x={1180} y={200} s={150} c={RASP}>
                    shortest!
                  </Word>
                </Meadow>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ---------------------------------------------------------------- 8: any triangle */
export const S8: S = ({t}) => {
  const w = (x: string, n?: number) => wd(8, x, n),
    rise = pr(t, w('look') - 0.1, w('any'), eio),
    T: P[] = [
      [kf(t, [[w('any'), 760], [w('triangle') + 0.3, 700], [w('between'), 790], [w('other'), 720], [w('together'), 700], [w('two', 3), 640], [w('longer') + 0.4, 700], [w('Always'), 700], [w('Always') + 0.6, 700]]), 760],
      [kf(t, [[w('any'), 1500], [w('triangle') + 0.3, 1560], [w('between'), 1480], [w('other'), 1580], [w('together'), 1560], [w('two', 3), 1620], [w('longer') + 0.4, 1560], [w('Always') + 0.6, 1600]]), 760],
      [
        kf(t, [[w('any'), 1100], [w('triangle') + 0.3, 960], [w('direct'), 1400], [w('between'), 1200], [w('corners') + 0.3, 1060], [w('other'), 1330], [w('way', 2), 1000], [w('together'), 1130], [w('two', 3), 1300], [w('longer') + 0.4, 1130], [w('Always') + 0.6, 1180]]),
        kf(t, [[w('any'), 330], [w('triangle') + 0.3, 420], [w('direct'), 520], [w('between'), 330], [w('other'), 420], [w('together'), 420], [w('two', 3), 640], [w('must'), 700], [w('longer') + 0.4, 480], [w('Always') - 0.1, 520], [w('Always') + 0.5, 590]]),
      ],
    ],
    // which side is the direct way just now
    hot = t < w('Each') - 0.1 ? -1 : t < w('direct') ? 1 : t < w('between') ? 2 : 0,
    both = t > w('other') - 0.05,
    sides: [P, P][] = [
      [T[0], T[1]],
      [T[1], T[2]],
      [T[2], T[0]],
    ],
    len = sides.map(([a, b]) => dist(a, b)),
    k = 0.92,
    bars = pr(t, w('So') - 0.1, w('So') + 0.4, eo),
    M: P[] = [DOG, BASKET, TREE];
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="8"
        list={[
          {
            a: 0,
            el: () => {
              const v = fly(t, [[w('Now') - 0.6, 900, 520, 1.12], [w('any'), 850, 520, 1.3]]);
              return (
                <Place id="above" v={v} d={1}>
                  <path d={`M${M[0]}L${M[1]}L${M[2]}Z`} transform={`translate(${rise * 30} ${rise * 46})`} fill="none" stroke="#2c4a2a" strokeWidth={34} strokeLinejoin="round" opacity={0.25 * rise} />
                  <g transform={`translate(${-rise * 14} ${-rise * 40})`}>
                    <path d={`M${M[0]}L${M[1]}L${M[2]}Z`} fill="#fff" fillOpacity={0.45 * rise} stroke="#fff" strokeWidth={52} strokeLinejoin="round" />
                    <path d={`M${M[0]}L${M[1]}L${M[2]}`} fill="none" stroke={COB} strokeWidth={38} strokeLinejoin="round" strokeLinecap="round" />
                    <path d={`M${M[0]}L${M[2]}`} stroke={RASP} strokeWidth={38} strokeLinecap="round" />
                    {M.map(([x, y], i) => (
                      <circle key={i} cx={x} cy={y} r={34 * popIn(t, w('Now') + i * 0.12)} fill="#ffd23a" stroke={INK} strokeWidth={6} />
                    ))}
                  </g>
                  <DogFront t={t} x={1080} y={900} u={360} feel="joy" lx={-0.6} ly={-0.8} eL={10} eR={10} />
                </Place>
              );
            },
          },
          {
            a: w('any') - 0.05,
            x: 900,
            y: 500,
            c: '#ffffff',
            el: () => {
              const v = fly(t, [[w('any'), 960, 540, 1.04], [w('other'), 960, 540, 1.1], [w('Always') + 0.8, 960, 560, 1.05]]);
              return (
                <g>
                  <Place id="peaks" v={v} d={0.8} />
                  <path d={`M${T[0]}L${T[1]}L${T[2]}Z`} fill="#fff" fillOpacity=".72" stroke="#fff" strokeWidth={44} strokeLinejoin="round" />
                  {sides.map(([a, b], i) => (
                    <Ink key={i} a={a} b={b} w={26} c={hot < 0 ? '#e8890a' : i === hot ? RASP : both || t > w('Each') ? COB : '#8892b0'} />
                  ))}
                  {T.map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r={26} fill="#ffd23a" stroke={INK} strokeWidth={6} />
                  ))}
                  {hot >= 0 &&
                    t < w('So') &&
                    (() => {
                      // a small dog runs along the direct way
                      const [a, b] = sides[hot],
                        q = (t * 0.9) % 1,
                        e = along(a, b, 0.12 + q * 0.7);
                      return <DogTop t={t} x={e[0]} y={e[1]} a={(Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI} u={130} go={1} />;
                    })()}
                  <Kid t={t} id="show" x={300} y={1110} u={300} mood={t > w('longer') ? 'joy' : 'talk'} lx={0.6} ly={-0.2} />
                  <Word t={t} a={w('any')} b={w('Each') - 0.1} x={1130} y={170} s={140} c="#e8600a">
                    any triangle
                  </Word>
                  <Word t={t} a={w('direct')} b={w('other') - 0.1} x={1130} y={170} s={130} c={RASP}>
                    direct way
                  </Word>
                  <Word t={t} a={w('other')} b={w('So') - 0.05} x={1130} y={170} s={130} c={COB}>
                    way round
                  </Word>
                  {bars > 0 && (
                    <g>
                      <rect x={530} y={836} width={1340} height={206} rx={30} fill="#fff" opacity={0.9 * bars} />
                      <Bar ticks={false} x={570} y={890} n={(len[0] * k) / 100} u={100} c={RASP} p={bars} h={54} />
                      <Bar ticks={false} x={570} y={984} n={((len[1] + len[2]) * k) / 100} u={100} c={COB} p={bars} h={54} />
                      <rect x={570 + len[2] * k - 3} y={957} width={6} height={54} fill="#fff" opacity={bars} />
                      {/* the cobalt bar holds in its stomach, but it cannot do it */}
                      {t > w('must') && (
                        <g transform={`translate(${570 + len[2] * k * 0.5} 978)`}>
                          {[-1, 1].map((d) => (
                            <g key={d}>
                              <circle cx={d * 20} r={17} fill="#fff" stroke={INK} strokeWidth={4} />
                              <circle cx={d * 20 + 5} cy={2} r={8} fill={INK} />
                            </g>
                          ))}
                          <path d="M-9 25h18" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
                        </g>
                      )}
                      <path d={`M${570 + len[0] * k} 850V1030`} stroke={RASP} strokeWidth={5} strokeDasharray="12 10" opacity={bars} />
                    </g>
                  )}
                  <Word t={t} a={w('longer') - 0.05} b={w('Always') - 0.05} x={1130} y={170} s={150} c={COB}>
                    longer!
                  </Word>
                  <Word t={t} a={w('Always')} x={1130} y={170} s={170} c={COB}>
                    always
                  </Word>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ---------------------------------------------------------------- 9: with these sticks: nonsense */
export const S9: S = ({t}) => {
  const w = (x: string, n?: number) => wd(9, x, n),
    x0 = left(),
    n8 = pr(t, w('direct'), w('eight') + 0.15, eio) * 8,
    p3 = pr(t, w('three') - 0.15, w('three') + 0.2, eo),
    p4 = pr(t, w('four') - 0.1, w('four') + 0.3, eo),
    v = fly(t, [[w('But') - 0.6, 900, 720, 1.3], [w('direct'), 830, 720, 1.38], [w('dogs') + 0.3, 830, 700, 1.42], [w('seven') + 0.6, 830, 690, 1.46]]),
    try2 = kf(t, [[w('A') - 0.1, 0], [w('round', 2), 44], [w('that'), 40], [w('is', 3), 47], [w('Nonsense') - 0.1, 47], [w('Nonsense') + 0.35, 0]]),
    v2 = knock(fly(t, [[w('A') - 0.2, 830, 740, 1.34], [w('Nonsense'), 830, 740, 1.42]]), t, w('Nonsense') + 0.35, 18);
  const no = t > w('Nonsense') + 0.05;
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="9"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Field
                  t={t}
                  v={v}
                  ink={t > w('direct')}
                  small="calm"
                  behind={<Kid t={t} id="think" x={222} y={950} u={U} mood="hmm" lx={0.5} ly={0.1} />}
                  front={
                    <>
                      <DogFront t={t} x={620} y={1064} u={U * 1.1} feel="calm" ly={-0.7} />
                      <Bar x={x0} y={690} n={8} u={U} c={RASP} h={66} p={n8 / 8} />
                      <Bar x={x0} y={790} n={3} u={U} c={COB} h={66} p={p3} />
                      <Bar x={x0 + 3 * U} y={790} n={4} u={U} c={COB} h={66} p={p4} />
                      {n8 > 0.3 && (
                        <Big x={x0 + 4 * U} y={690} s={64} c={RASP}>
                          {String(Math.max(1, Math.floor(n8 + 0.02)))}
                        </Big>
                      )}
                      <Big x={x0 + 1.5 * U} y={790} s={60} c={COB} o={p3}>
                        3
                      </Big>
                      <Big x={x0 + 5 * U} y={790} s={60} c={COB} o={p4}>
                        4
                      </Big>
                      {t > w('seven') && (
                        <g>
                          <path d={`M${x0 + 7 * U} 645V835M${x0 + 8 * U} 645V835`} stroke="#e8600a" strokeWidth={5} strokeDasharray="12 9" />
                          <DogFlat t={t} x={x0 + 7 * U} y={816} u={U} feel="shy" />
                        </g>
                      )}
                    </>
                  }
                />
                <Word t={t} a={w('direct')} b={w('The', 2)} x={960} y={160} s={130} c={RASP}>
                  direct: 8
                </Word>
                <Word t={t} a={w('three')} x={960} y={160} s={130} c={COB}>
                  round: 3 + 4 = 7
                </Word>
              </g>
            ),
          },
          {
            a: w('A') - 0.12,
            el: () => (
              <g>
                <Field
                  t={t}
                  v={v2}
                  ink
                  small={no ? 'worry' : 'wow'}
                  big={no ? 'one' : 'calm'}
                  aL={try2 + sn(t, 0.3) * cl(try2 / 20) * 1.6}
                  aR={try2 * 0.72 + sn(t, 0.27) * cl(try2 / 20) * 1.6}
                  behind={<Kid t={t} id={no ? 'gasp' : 'think'} x={735} y={945} u={U} mood={no ? 'shock' : 'hmm'} lx={0.3} ly={0.2} />}
                  front={
                    <g opacity={cl(try2 / 20)}>
                      <path d={`M${x0} ${PY}Q${x0 + 3.6 * U} ${PY - 3.6 * U} ${BX} ${PY}`} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="16 14" />
                    </g>
                  }
                />
                <Word t={t} a={w('shorter')} b={w('Nonsense') - 0.05} x={960} y={160} s={130} c={COB}>
                  shorter?
                </Word>
                <Word t={t} a={w('Nonsense')} x={960} y={170} s={180} c={RASP} r={-3}>
                  nonsense!
                </Word>
              </g>
            ),
          },
          {
            a: w('Even') - 0.05,
            x: 960,
            y: 620,
            c: '#ff8fb4',
            el: () => {
              const vv = fly(t, [[w('Even'), 960, 520, 1.08], [w('embarrassed') + 0.8, 960, 470, 1.3]]),
                e = popIn(t, w('embarrassed') - 0.25, 0.45);
              return (
                <Meadow t={t} v={vv} blur>
                  <DogFront t={t} x={960} y={1130} u={1330} feel="shy" lx={kf(t, [[w('dog'), 0], [w('is', 4), -1], [w('embarrassed'), -0.9]])} ly={kf(t, [[w('dog'), -0.2], [w('embarrassed'), 0.8]])} eL={-4 * e} eR={-74 * e} tilt={-7 * e} />
                </Meadow>
              );
            },
          },
        ]}
      />
      {t < w('Even') - 0.1 && <Leaves t={t} v={v} side="r" />}
    </g>
  );
};
