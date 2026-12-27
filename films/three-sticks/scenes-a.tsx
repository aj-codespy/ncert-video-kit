// Lines 0 to 4
import React from 'react';
import {Glow, Layer, Place, Rays, Roll, Spark, back, blink, cl, ei, eio, eo, fly, knock, kf, mix, pr, rnd, sn, wd, type P} from '@kit';
import {BX, Big, Biscuit, COB, Clock, Cloth, Cloud, Dirt, Dog, DogFlat, DogFront, Fist, Flower, GY, INK, Kid, Leaves, Meadow, PY, Paint, Poles, RASP, Span, Stick, U, hand, popIn} from './cast';
import {Cuts, Field, Word, left} from './stage';

type S = React.FC<{t: number}>;

/* ---------------------------------------------------------------- 0: the dog has buried the poles */
const Treasure: React.FC<{t: number}> = ({t}) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {/* a sock */}
    <g transform={`translate(560 430) rotate(${-16 + sn(t, 3) * 3})`}>
      <path d="M-34 -90H34V10Q36 30 62 40Q104 56 96 86Q88 108 50 104Q-34 98 -36 40Z" fill="#fffdf4" />
      <path d="M-34 -90H34V-60H-34Z" fill={RASP} />
      <path d="M-35 -36H34M-35 -10H34" stroke="#3aa6d8" strokeWidth={13} />
    </g>
    {/* a tennis ball */}
    <g transform="translate(1530 420)">
      <circle r={58} fill="#d9ec45" />
      <path d="M-46 -34Q-6 0 -44 38M46 -34Q6 0 44 38" stroke="#fff" strokeWidth={9} fill="none" />
    </g>
    {/* one of Veer's shoes */}
    <g transform={`translate(1500 850) rotate(${12 + sn(t, 3.4) * 2})`}>
      <path d="M-110 -58Q-90 -70 -50 -62Q-30 -30 20 -20Q90 -10 104 24V40H-112Z" fill="#fff" />
      <path d="M-114 36H106V58H-114Z" fill="#cfd8ea" />
      <path d="M-44 -46l26 -14M-20 -30l26 -14M4 -20l24 -14" stroke="#4a6fd0" strokeWidth={9} strokeLinecap="round" />
    </g>
    {/* a spoon that nobody has missed yet */}
    <g transform="translate(620 850) rotate(-24)">
      <rect x={-20} y={-10} width={150} height={20} rx={10} fill="#dfe5f0" />
      <ellipse cx={-50} rx={46} ry={32} fill="#eef2fb" />
    </g>
  </g>
);
export const S0: S = ({t}) => {
  const w = (x: string, n?: number) => wd(0, x, n),
    dig = 1 - pr(t, w('tent') - 0.1, w('tent') + 0.2),
    v0 = fly(t, [[0, 960, 860, 1.55], [w('tent'), 1010, 900, 2.0]]),
    vb = fly(t, [[w('tent'), 960, 420, 1.45], [w('All'), 1000, 640, 1.2], [w('He'), 1010, 650, 1.3]]),
    look = kf(t, [[w('He'), 0], [w('will') + 0.1, 0], [w('will') + 0.4, -1], [w('say'), -1], [w('where'), 1]]),
    vw = fly(t, [[w('hour') - 0.4, 960, 560, 1.05], [w('hour') + 1.2, 900, 480, 1.35]]),
    vr = fly(t, [[w('rain') - 0.2, 860, 720, 1.5], [w('now') + 1, 900, 660, 1.18]]),
    fall = pr(t, w('rain') - 0.1, w('rain') + 1.0, eo);
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="0"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Meadow t={t} v={v0}>
                  <Dirt t={t} x={1090} y={940} n={34} v={760} s={1.15} />
                  <ellipse cx={1240} cy={972} rx={150} ry={30} fill="#7d4a2c" />
                  <path d="M1180 964q70 -90 170 0z" fill="#a86f45" stroke="#7d4a2c" strokeWidth={4} />
                  <Dog t={t} x={960} y={965} u={480} dig={dig} nod={0.75} feel="joy" lx={0.6} ly={0.5} />
                  <Dirt t={t + 3} x={1190} y={960} n={12} v={760} s={1.15} />
                </Meadow>
                <Layer v={v0} d={1.4}>
                  <Dirt t={t + 5} x={1200} y={1020} n={16} v={1100} s={2.1} />
                </Layer>
                <Word t={t} a={w('buried')} b={w('tent') + 0.3} x={560} y={210} s={170} c="#a8501c" r={-5}>
                  buried!
                </Word>
              </g>
            ),
          },
          {
            a: w('tent'),
            x: 1180,
            y: 900,
            c: '#a86f45',
            el: () => (
              <g>
                <Place id="burrow" v={vb} d={1}>
                  <Glow x={1050} y={640} r={420} c="#fff3c4" o={0.65} />
                  <Rays x={1050} y={640} n={14} r={1700} c="#fff6d8" o={0.35} a={t * 8} />
                  <Treasure t={t} />
                  <Poles t={t} x={1050} y={650} u={560 * popIn(t, w('poles') - 0.35, 0.5)} a={-9 + sn(t, 3.2) * 2} shine={1} />
                </Place>
                <Word t={t} a={w('tent') + 0.25} b={w('All')} x={960} y={170} s={150} c={RASP}>
                  tent poles
                </Word>
                <Word t={t} a={w('All')} b={w('He')} x={960} y={170} s={130} c={RASP}>
                  all of them
                </Word>
              </g>
            ),
          },
          {
            a: w('He'),
            x: 960,
            y: 560,
            el: () => {
              const v = fly(t, [[w('He'), 960, 600, 1.05], [w('hour'), 960, 560, 1.2]]);
              return (
                <g>
                  <Meadow t={t} v={v} blur>
                    <Kid t={t} id="gasp" x={400} y={1230} u={330} mood="hmm" lx={0.9} ly={0.3} />
                    <Kid t={t} id="shrug" x={1540} y={1330} u={330} mood="hmm" lx={-0.9} ly={0.3} />
                    <g transform="translate(960 1010)">
                      <path d="M-330 60Q-240 -40 0 -44Q240 -40 330 60Z" fill="#a86f45" stroke="#7d4a2c" strokeWidth={6} />
                      <Flower t={t} x={-215} y={-6} s={1.5} bend={-24} />
                      <Flower t={t} x={235} y={0} s={1.2} c="#ffd23a" bend={20} />
                    </g>
                    <DogFront t={t} x={960} y={985} u={900} feel="calm" lx={look} ly={-0.35} tilt={look * 7} eL={cl(look) * 14} eR={cl(-look) * 14} />
                  </Meadow>
                  {[0, 1, 2].map((i) => {
                    const q = (t * 0.8 + i * 0.33) % 1;
                    return (
                      <g key={i} transform={`translate(${960 + look * (190 + q * 160)} ${545 - q * 240}) scale(1.1)`} fill="#6a4fc0" opacity={Math.abs(look) * Math.sin(q * 3.14)}>
                        <ellipse cx={-10} cy={20} rx={14} ry={10} transform="rotate(-20 -10 20)" />
                        <path d="M1 18V-34Q24 -26 20 2Q14 -14 7 -14V18Z" />
                      </g>
                    );
                  })}
                </g>
              );
            },
          },
          {
            a: w('in'),
            x: 960,
            y: 300,
            c: '#9cc6ff',
            el: () => (
              <g>
                <Place id="valley" v={vw} d={1}>
                  <Cloud t={t} x={mix(330, 420, pr(t, w('in'), w('rain')))} y={356} s={0.3} watch={1} />
                </Place>
                <Clock x={1330} y={520} r={250} min={mix(0, 3, pr(t, w('in'), w('rain')))} p={popIn(t, w('in') + 0.1)} />
                <Word t={t} a={w('one')} x={1330} y={900} s={130} c={COB}>
                  1 hour
                </Word>
              </g>
            ),
          },
          {
            a: w('rain') - 0.15,
            x: 960,
            y: 900,
            c: RASP,
            el: () => (
              <g>
                <Meadow t={t} v={vr}>
                  <Kid t={t} id="gasp" x={560} y={960} u={190} mood="shock" lx={0.6} ly={0.4} />
                  <Kid t={t} id="shrug" x={1290} y={970} u={190} mood="worry" lx={-0.6} ly={0.4} />
                  <Cloth t={t} x={930} y={985} w={mix(420, 560, fall)} h={mix(420, 26, fall)} />
                  <Flower t={t} x={1545} y={985} s={1} bend={-30} />
                  <DogFront t={t} x={1610} y={992} u={260} feel="calm" lx={0.8} ly={-0.6} tilt={6} />
                </Meadow>
                <Word t={t} a={w('What')} x={930} y={210} s={150} c={RASP}>
                  what now?
                </Word>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* ---------------------------------------------------------------- 1: any three sticks? */
/** three sticks that leap together into a triangle: q = 0 apart, 1 together */
const Tri: React.FC<{t: number; x: number; y: number; s: number; l: number; r: number; b: number; q: number; a?: number; feel?: 'joy' | 'keen'}> = ({t, x, y, s, l, r, b, q, a = 0, feel = 'joy'}) => {
  const ax = (l * l + b * b - r * r) / (2 * b),
    ay = Math.sqrt(l * l - ax * ax),
    aL = (Math.atan2(ay, ax) * 180) / Math.PI,
    aR = (Math.atan2(ay, b - ax) * 180) / Math.PI,
    o = 1 - q;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={cl(q * 5)}>
      <Glow x={0} y={(-ay * 100) / 2} r={b * 90 * q} c="#fff7c4" o={0.6 * q} />
      <g transform={`translate(${(-b * 100) / 2} 0)`}>
        <Stick t={t} x={0} y={o * 260} n={b} u={100} ang={o * 30} feel={feel} marks={0} />
        <Stick t={t} x={-o * 330} y={-o * 120} n={l} u={100} ang={aL + o * 130} feel={feel} marks={0} />
        <Stick t={t} x={b * 100 + o * 330} y={-o * 160} n={r} u={100} ang={180 - aR - o * 150} feel={feel} marks={0} />
      </g>
    </g>
  );
};
export const S1: S = ({t}) => {
  const w = (x: string, n?: number) => wd(1, x, n),
    off = pr(t, w('but'), w('but') + 0.5, ei),
    up = pr(t, w('triangle') - 0.15, w('triangle') + 0.45, back) * (1 - pr(t, w('up') + 0.1, w('up') + 0.55, ei)),
    va = fly(t, [[w('Ira') - 0.5, 900, 760, 1.75], [w('but'), 900, 760, 1.6], [w('triangle'), 1010, 740, 1.42], [w('Easy'), 1010, 740, 1.55]]),
    big = 520,
    T0: P = [1100, 985];
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="1"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Meadow t={t} v={va}>
                      <Glow x={T0[0]} y={T0[1] - 150} r={420 * up} c="#fff3a8" o={0.8 * up} />
                      {up > 0.5 && <Rays x={T0[0]} y={T0[1] - 160} n={12} r={1500} c="#fff" o={0.4 * up} a={t * 14} />}
                  <Kid t={t} id="think" x={840 - off * 60} y={970} u={185} mood={up > 0.5 ? 'joy' : 'hmm'} lx={0.6} shut={off < 0.4 ? 1 : 0} />
                  {off < 1 && (
                    <g transform={`translate(${840 + off * 330} ${975 + off * 10}) rotate(${sn(t, 1.3) * 3 * (1 - off)}) scale(${1 + off * 0.6} ${1 - off * 0.9})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                      <path d={`M-130 -30Q-150 -200 -118 -330Q-90 -462 0 -468Q90 -462 118 -330Q150 -200 132 -30Q${100 + sn(t, 0.9) * 8} -62 66 -30Q${34 + sn(t, 0.8) * 8} -62 0 -30Q${-34 + sn(t, 0.9) * 8} -62 -66 -30Q-100 -62 -130 -30Z`} fill="url(#gCloth)" />
                      <path d="M-70 -120Q-84 -240 -66 -330M74 -110Q90 -230 70 -320" stroke="#a3164b" fill="none" opacity=".5" />
                      {[-1, 1].map((d) => (
                        <ellipse key={d} cx={d * 38 + 8} cy={-374} rx={17} ry={blink(t, 0.3) > 0.6 ? 3 : 22} fill="#a3164b" stroke="none" />
                      ))}
                      <path d="M-14 -318q22 20 44 0" stroke="#a3164b" strokeWidth={9} fill="none" strokeLinecap="round" />
                    </g>
                  )}
                  {off >= 1 && (
                    <g>
                      <Cloth t={t} x={T0[0]} y={T0[1]} w={mix(430, big, up)} h={mix(24, 330, up)} tri={cl(up)} />
                    </g>
                  )}
                  <DogFront t={t} x={mix(1230, 1450, off)} y={990} u={260} feel="wow" lx={-1} ly={-0.3} eL={off < 0.5 ? 60 + sn(t, 0.6) * 8 : 30 * up} eR={off < 0.5 ? 60 + sn(t, 0.6) * 8 : 30 * up} />
                </Meadow>
                <Word t={t} a={w('triangle')} b={w('Easy')} x={1230} y={170} s={130} c={RASP}>
                  triangle
                </Word>
              </g>
            ),
          },
          {
            a: w('Easy') - 0.12,
            x: 700,
            y: 560,
            c: '#ff9a2e',
            el: () => {
              const v = fly(t, [[w('Easy'), 960, 560, 1.03], [w('Any'), 900, 520, 1.16]]),
                k = popIn(t, w('Easy') - 0.12, 0.5);
              return (
                <g>
                  <Meadow t={t} v={v} blur>
                    <Kid t={t} id="think" x={1500} y={1180} u={300} mood="hmm" flip lx={-0.3} />
                    <Kid t={t} id="sure" x={mix(120, 700, eo(cl(k)))} y={1300} u={395} mood={t > w('says') ? 'proud' : 'talk'} lx={0.4} a={sn(t, 2.6) * 1.2} />
                  </Meadow>
                  <Word t={t} a={w('Easy')} b={w('Any')} x={1180} y={200} s={190} c="#e8600a" r={-4}>
                    easy!
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('Any'),
            x: 700,
            y: 300,
            c: '#fff3a8',
            el: () => {
              const v = fly(t, [[w('Any'), 960, 600, 1.35], [w('triangle'), 960, 540, 1.06], [w('He', 2), 960, 560, 1.15]]),
                set: [number, number, number, number, number, number, number][] = [
                  [330, 480, 0.95, 3, 4, 5, w('three')],
                  [1590, 480, 0.95, 4, 4, 4, w('sticks')],
                  [300, 850, 0.8, 5, 4, 3, w('triangle', 1)],
                  [1620, 860, 0.8, 3, 3, 4, w('triangle', 1) + 0.2],
                ];
              return (
                <g>
                  <Place id="peaks" v={v} d={0.8}>
                    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                      <g key={i} transform={`translate(${((i * 330 + t * 120) % 2300) - 200} ${640 + (i % 2) * 40 - Math.abs(sn(t, 0.7, i * 0.2)) * 40})`}>
                        <Tri t={t} x={0} y={0} s={0.34} l={3 + (i % 3)} r={4} b={3 + (i % 2)} q={1} />
                      </g>
                    ))}
                  </Place>
                  <Layer v={v} d={1}>
                    {set.map(([x, y, s, l, r, b, a], i) => (
                      <Tri key={i} t={t} x={x} y={y - Math.abs(sn(t, 1.1, i * 0.21)) * 26} s={s} l={l} r={r} b={b} q={t < a - 0.25 ? 0 : pr(t, a - 0.25, a + 0.3, back)} a={sn(t, 1.9, i * 0.3) * 6} />
                    ))}
                    <Kid t={t} id="sure" x={960} y={1220} u={235} mood={t > w('He') ? 'proud' : 'talk'} ly={-0.4} shut={pr(t, w('very'), w('sure')) * 0.5} />
                  </Layer>
                  <Word t={t} a={w('Any')} b={w('He')} x={960} y={130} s={120} c="#e8600a">
                    any 3 sticks
                  </Word>
                  <Word t={t} a={w('very')} x={960} y={130} s={120} c="#e8600a">
                    very sure
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('He', 2),
            el: () => {
              const v = knock(fly(t, [[w('He', 2), 960, 700, 1.5], [w('is', 2) + 1, 1040, 720, 1.4]]), t, w('is', 2) + 0.25, 14),
                f = pr(t, w('usually') + 0.05, w('is', 2) + 0.25, ei);
              return (
                <g>
                  <Meadow t={t} v={v}>
                    <g transform={`translate(1290 985) skewX(${-f * 30}) scale(1 ${1 - f * 0.88})`}>
                      <Tri t={t} x={0} y={-8} s={1} l={3} r={3} b={4} q={1} feel="keen" />
                    </g>
                    {f >= 1 && [0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={1300 + i * 120} cy={980 - pr(t, w('is', 2) + 0.25, w('is', 2) + 1) * 40} rx={50} ry={34} fill="#efe6b8" opacity={0.7 * (1 - pr(t, w('is', 2) + 0.25, w('is', 2) + 1))} />)}
                    <Kid t={t} id="sure" x={760} y={975} u={200} mood="proud" />
                    <Dog t={t} x={1090} y={992} u={270} feel={f > 0.9 ? 'wow' : 'calm'} ear={f > 0.9 ? 40 : 0} />
                  </Meadow>
                  <Word t={t} a={w('usually')} x={1330} y={170} s={140} c="#e8600a">
                    usually...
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

/* ---------------------------------------------------------------- 2: how long are they? */
/** he walks and carries a stick in his fist, n dogs long */
export const Carrier: React.FC<{t: number; x: number; y: number; u: number; n: number; ang?: number; back?: number; flip?: boolean; mood?: any; lx?: number; ly?: number; kind?: 'short' | 'giant'}> = ({t, x, y, u, n, ang = 0, back: bk = 0.35, flip, mood = 'smile', lx = 0, ly = 0, kind = 'short'}) => {
  const st = Math.abs(sn(t, 0.92)) * u * 0.06,
    Y = y - st,
    a = sn(t, 0.92) * 1.5,
    h = hand('carry', x, Y, u, 564, 262, flip),
    dir = flip ? 180 - ang : ang,
    r = (dir * Math.PI) / 180;
  return (
    <g>
      <ellipse cx={x} cy={y - 2} rx={u * 0.7} ry={u * 0.08} fill="#2c4a2a" opacity=".26" />
      <Kid t={t} id="carry" x={x} y={Y} u={u} flip={flip} mood={mood} lx={lx} ly={ly} shade={false} a={a * 0.4} />
      <Stick t={t} x={h[0] - Math.cos(r) * n * bk * u} y={h[1] + Math.sin(r) * n * bk * u} n={n} u={u} ang={dir} kind={kind} feel={kind === 'giant' ? 'calm' : 'joy'} />
      <Fist id="carry" x={x} y={Y} u={u} px={564} py={262} r={50} flip={flip} a={a * 0.4} />
    </g>
  );
};
const Snack: React.FC<{i: number; x: number; y: number; a: number; s?: number}> = ({i, x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {i === 0 && (
      <g>
        <path d="M-64 -20Q0 60 74 -34Q60 74 -20 62Q-66 40 -64 -20Z" fill="#ffd93a" />
        <path d="M70 -34l12 -16" strokeWidth={12} />
      </g>
    )}
    {i === 1 && (
      <g>
        <path d="M-54 -70H54L48 66H-48Z" fill="#ff7a3c" />
        <path d="M-54 -70l12 12 12 -12 12 12 12 -12 12 12 12 -12 12 12 12 -12 12 12 12 -12" fill="none" />
        <circle r={30} cy={4} fill="#ffe08a" />
      </g>
    )}
    {i === 2 && (
      <g>
        <path d="M-66 50H66L0 -62Z" fill="#fff3d6" />
        <path d="M-52 26H52" stroke="#6fae3c" strokeWidth={15} />
        <path d="M-40 6H40" stroke="#f0584a" strokeWidth={10} />
      </g>
    )}
    {i === 3 && (
      <g>
        <circle r={50} fill="#f0483c" />
        <path d="M0 -46Q4 -70 18 -78" strokeWidth={8} fill="none" />
        <path d="M12 -64Q40 -84 56 -62Q34 -48 12 -64Z" fill="#6fae3c" />
      </g>
    )}
    {/* a chess knight */}
    {i === 4 && <path d="M-44 66H46V44H34Q42 -6 18 -44L22 -74L-4 -58Q-46 -42 -56 -4L-42 10L-14 -2Q-34 22 -30 44H-44Z" fill="#fff" />}
    {/* a small trumpet */}
    {i === 5 && (
      <g fill="#ffcc33">
        <path d="M-100 -12H40Q80 -16 104 -50V46Q80 12 40 10H-100Z" />
        <rect x={-112} y={-20} width={18} height={36} rx={6} />
        {[-40, -12, 16].map((q) => (
          <rect key={q} x={q} y={-44} width={14} height={34} rx={4} />
        ))}
        <rect x={-50} y={10} width={86} height={30} rx={14} fill="none" strokeWidth={9} />
      </g>
    )}
  </g>
);
export const S2: S = ({t}) => {
  const w = (x: string, n?: number) => wd(2, x, n),
    a0 = w('forest') - 0.6,
    X = (t - a0) * 420,
    n = t < w('plenty') - 0.1 ? 3 : t < w('sticks') ? 4 : 5,
    v = fly(t, [[a0, 960, 640, 1.25], [w('how'), 960, 540, 1.06], [w('Nobody'), 960, 560, 1.12]]),
    tip = w('Nobody') + 0.15,
    U2 = 1000;
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="2"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Roll id="forest" x={X} v={v} d={1} />
                <Layer v={v} d={1}>
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const px = 1500 + i * 620 - X;
                    return px > -700 && px < 2300 ? <Stick key={i} t={t} x={px} y={1010 + (i % 2) * 24} n={1.4 + rnd(i) * 1.6} u={170} ang={-6 + rnd(i * 3) * 12} marks={0} feel="calm" /> : null;
                  })}
                  <Carrier t={t} x={800} y={1010} u={240} n={n} ang={mix(12, 0, pr(t, w('how') - 0.2, w('long')))} back={0.42} mood="smile" lx={0.6} ly={-0.3} />
                  <Dog t={t} x={360} y={1030} u={240} go={1} pace={1.5} feel="joy" />
                </Layer>
                {t > w('how') - 0.1 && (
                  <Layer v={v} d={1}>
                    <Span x0={mix(1008, 408, pr(t, w('how'), w('long')))} x1={mix(1008, 1608, pr(t, w('how'), w('long')))} y={390} c={RASP} p={1} label="?" s={150} />
                  </Layer>
                )}
              </g>
            ),
          },
          {
            a: w('Nobody') - 0.1,
            x: 1400,
            y: 500,
            c: '#ffd23a',
            el: () => {
              const vv = fly(t, [[w('Nobody'), 960, 640, 1.12], [w('did'), 960, 660, 1.2]]),
                sh = Math.sin(t * 26) * 9 * (1 - pr(t, w('did') - 0.3, w('did')));
              return (
                <g>
                  <Place id="forest" v={vv} d={1}>
                    <Kid t={t} id="shrug" x={1500} y={1010} u={215} mood="worry" lx={-0.7} ly={0.4} />
                    <g transform={`translate(760 370) rotate(${168 + sh})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
                      <path d="M-130 -150Q-170 40 -150 170Q0 200 150 170Q170 40 130 -150Q0 -190 -130 -150Z" fill="#3f9ad6" />
                      <path d="M-96 30H96V150H-96Z" fill="#69b8ea" />
                      <path d="M-90 -160Q0 -260 90 -160" fill="none" strokeWidth={18} stroke="#23507a" />
                      <path d="M-140 -110Q0 -70 140 -110" fill="none" stroke="#ffd23a" strokeWidth={12} />
                      <rect x={-22} y={64} width={44} height={16} rx={6} fill="#ffd23a" />
                    </g>
                    {[0, 1, 2, 3, 4, 5].map((i) => {
                      const a = tip + i * 0.17,
                        q = cl((t - a) / 0.62),
                        b = t > a + 0.62 ? Math.abs(Math.sin((t - a - 0.62) * 9)) * 40 * Math.exp(-(t - a - 0.62) * 4) : 0;
                      return t < a ? null : <Snack key={i} i={i} x={mix(760, 300 + i * 176, q)} y={mix(520, 960 + (i % 2) * 26, q * q) - b} a={mix(200, (i % 3) * 14 - 12, q)} s={1.12} />;
                    })}
                  </Place>
                  <Word t={t} a={w('measuring')} b={w('dog') - 0.1} x={900} y={660} s={105} c={COB}>
                    no measuring tape
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('dog') - 0.15,
            x: 960,
            y: 700,
            el: () => {
              const vv = fly(t, [[w('dog'), 960, 560, 1.03], [w('From'), 960, 520, 1.14]]);
              return (
                <Place id="forest" v={vv} d={1}>
                  {[0, 1, 2, 3].map((i) => (
                    <Snack key={i} i={i} x={330 + i * 420 + (i > 1 ? 60 : -40)} y={960} a={i * 20 - 20} s={1.7} />
                  ))}
                  <DogFront t={t} x={960} y={1010} u={1000} feel="wow" eL={popIn(t, w('dog')) * 62} eR={popIn(t, w('dog')) * 62} tilt={sn(t, 1.4) * 5} />
                </Place>
              );
            },
          },
          {
            a: w('From'),
            el: () => {
              const vv = fly(t, [[w('From'), 960, 560, 1.04], [w('long') + 0.8, 960, 560, 1.1]]),
                x0 = 460,
                y0 = 760,
                p = kf(t, [[w('nose'), 0], [w('to'), 0], [w('tail') + 0.2, 1]]),
                breathe = 1 - 0.03 * Math.sin(cl((t - w('he')) / 0.9) * Math.PI) * 0,
                snap = popIn(t, w('exactly'), 0.25);
              return (
                <Place id="forest" v={vv} d={1}>
                  <ellipse cx={960} cy={790} rx={720} ry={70} fill="#f3dfae" opacity=".55" />
                  <g transform={`scale(1 ${1})`}>
                    <DogFlat t={t} x={x0} y={y0} u={U2} k={breathe} feel={t > w('exactly') ? 'smug' : 'calm'} ear={sn(t, 2) * 3} />
                  </g>
                  {[x0 + U2, x0].map((q, i) => {
                    const o = cl((t - (i ? w('tail') : w('nose'))) * 6);
                    return <path key={i} d={`M${q} ${y0 - 330}V${y0 + 130}`} stroke={RASP} strokeWidth={9} strokeDasharray="22 16" strokeLinecap="round" opacity={o} />;
                  })}
                  <path d={`M${x0 + U2} ${y0 + 100}H${x0 + U2 - U2 * p}`} stroke="#fff" strokeWidth={34} strokeLinecap="round" opacity={cl(p * 9)} />
                  <path d={`M${x0 + U2} ${y0 + 100}H${x0 + U2 - U2 * p}`} stroke={RASP} strokeWidth={18} strokeLinecap="round" opacity={cl(p * 9)} />
                  {snap > 0 && [0, 1, 2, 3, 4, 5].map((i) => <Spark key={i} x={x0 + (i % 2) * U2 + (rnd(i) - 0.5) * 120} y={y0 - 120 - rnd(i * 3) * 200} r={40 * Math.sin(cl((t - w('exactly')) / 0.7) * 3.14)} c="#fff" />)}
                  <Word t={t} a={w('one')} x={960} y={270} s={210} c={RASP}>
                    1 dog
                  </Word>
                </Place>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ---------------------------------------------------------------- 3: three, four, eight, fifteen */
/** he measures like a caterpillar: stamp k (0, 1, 2 ...) from time a, one every d seconds */
const stamp = (t: number, a: number, d: number, n: number) => {
  const q = cl((t - a) / d, 0, n - 0.001),
    k = Math.floor(q),
    f = q - k,
    go = f > 0.55 && k < n - 1 ? eio((f - 0.55) / 0.45) : 0;
  return {k, pos: k + go, hop: Math.sin(go * Math.PI), sq: 1 - Math.sin(go * Math.PI) * 0.22, n: t < a ? 0 : t >= a + d * (n - 0.45) ? n : k + (f > 0.1 ? 1 : 0)};
};
const Measured: React.FC<{t: number; x: number; y: number; n: number; u: number; a: number; d: number; kind?: 'short' | 'giant'}> = ({t, x, y, n, u, a, d, kind = 'short'}) => {
  const m = stamp(t, a, d, n),
    w = u * (kind === 'giant' ? 0.24 : 0.17);
  return (
    <g>
      <ellipse cx={x + (n * u) / 2} cy={y + w / 2} rx={(n * u) / 2 + 20} ry={u * 0.07} fill="#2c4a2a" opacity=".25" />
      <Stick t={t} x={x} y={y} n={n} u={u} ang={0} kind={kind} feel={kind === 'giant' ? 'sleep' : 'joy'} marks={m.n / n} at={kind === 'giant' ? 0.075 : 0.13} />
      <DogFlat t={t} x={x + m.pos * u + (u * (1 - m.sq)) / 2} y={y - w / 2 - m.hop * u * 0.12} u={u} k={m.sq} feel="keen" ear={-m.hop * 50} />
      {[...Array(m.n)].map((_, i) => {
        const p = popIn(t, a + d * (i + 0.1), 0.25);
        return (
          <g key={i} transform={`translate(${x + (i + 0.5) * u} ${y + u * 0.42}) scale(${p})`}>
            <Big x={0} y={0} s={u * 0.36} c={RASP}>
              {String(i + 1)}
            </Big>
          </g>
        );
      })}
    </g>
  );
};
/** the cloth the biscuits lie on */
const Runner: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <g>
    <ellipse cx={x + w / 2} cy={y + h + 4} rx={w / 2} ry={h * 0.12} fill="#2c4a2a" opacity=".25" />
    <rect x={x} y={y} width={w} height={h} rx={h * 0.14} fill="#fff8ea" stroke={INK} strokeWidth={6} />
    {[0.06, 0.87].map((q) => (
      <rect key={q} x={x + 8} y={y + h * q} width={w - 16} height={h * 0.07} fill="#ff8fb4" />
    ))}
  </g>
);
export const S3: S = ({t}) => {
  const w = (x: string, n?: number) => wd(3, x, n),
    u = 300,
    g0 = w('third') - 0.1,
    gd = (w('dogs', 2) + 0.35 - g0) / 8,
    gx = kf(t, [[g0, 700], [g0 + gd * 7.4, 2250]], (x) => x),
    vg = fly(t, [[g0 - 0.3, 960, 620, 1.12], [w('eight'), 960, 600, 1.02], [w('That'), 960, 600, 1.02]], 1);
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="3"
        list={[
          {
            a: 0,
            el: () => {
              const v = fly(t, [[w('first') - 0.6, 900, 700, 1.2], [w('dogs') + 0.6, 960, 640, 1.1]]);
              return (
                <Meadow t={t} v={v} blur>
                  <Kid t={t} id="kneel" x={400} y={930} u={270} mood="smile" lx={0.3} ly={0.5} />
                  <Measured t={t} x={600} y={910} n={3} u={u} a={w('first') + 0.1} d={(w('dogs') - w('first')) / 2.7} />
                </Meadow>
              );
            },
          },
          {
            a: w('The', 2) - 0.05,
            x: 1500,
            y: 800,
            el: () => {
              const v = fly(t, [[w('second') - 0.3, 1000, 700, 1.15], [w('third'), 960, 640, 1.06]]);
              return (
                <Meadow t={t} v={v} blur>
                  <Kid t={t} id="tie" x={1700} y={930} u={270} mood={t > w('four') + 0.2 ? 'joy' : 'talk'} ly={0.4} />
                  <Measured t={t} x={210} y={910} n={4} u={u} a={w('second') - 0.1} d={(w('four') + 0.35 - w('second')) / 4} />
                </Meadow>
              );
            },
          },
          {
            a: w('The', 3) - 0.05,
            x: 300,
            y: 800,
            c: '#c98d50',
            el: () => (
              <g>
                <Roll id="meadow_blur" x={(gx - 700) * 0.6 + 1200} v={vg} d={1} />
                <Layer v={{...vg, cx: vg.cx + gx - 960 + 160}} d={1}>
                  <Measured t={t} x={500} y={910} n={8} u={u} a={g0} d={gd} kind="giant" />
                </Layer>
                {t > w('eight') - 0.1 && (
                  <Word t={t} a={w('eight') - 0.05} x={960} y={230} s={210} c={RASP}>
                    8 dogs!
                  </Word>
                )}
              </g>
            ),
          },
          {
            a: w('That'),
            x: 960,
            y: 700,
            el: () => {
              const v = fly(t, [[w('That'), 960, 600, 1.12], [w('biscuits'), 960, 560, 1.03]]),
                s = 108,
                x0 = 204,
                gap = [0, 40, 80];
              return (
                <g>
                  <Meadow t={t} v={v} blur>
                    <DogFront t={t} x={mix(560, 560, 0)} y={870} u={760} feel={t > w('expects') ? 'keen' : 'calm'} ly={0.9} lx={kf(t, [[w('fifteen'), -1], [w('work'), 1], [w('he'), 0]])} eL={20 + sn(t, 0.8) * 6} eR={20 + sn(t, 0.8) * 6} />
                    <Kid t={t} id="gasp" x={1290} y={870} u={240} mood="shock" ly={0.6} />
                    <Kid t={t} id="shrug" x={1640} y={880} u={240} mood="worry" ly={0.6} />
                    <Runner x={80} y={880} w={1760} h={128} />
                    {[...Array(15)].map((_, i) => {
                      const gr = i < 3 ? 0 : i < 7 ? 1 : 2,
                        a = w('That') + 0.12 + i * 0.075,
                        p = popIn(t, a, 0.3);
                      return p > 0 ? <Biscuit key={i} x={x0 + i * s - 20 + gap[gr] * 0.6} y={944 - (i === 14 ? 54 : 0)} r={43 * p} a={-24 + (i === 14 ? 50 : 0)} /> : null;
                    })}
                  </Meadow>
                  <g transform="translate(920 150)">
                    {['3', '+', '4', '+', '8', '=', '15'].map((q, i) => {
                      const p = popIn(t, w('fifteen') + i * 0.13 - 0.05, 0.3);
                      return (
                        <g key={i} transform={`translate(${[-560, -430, -300, -170, -40, 110, 340][i]} 0) scale(${p})`}>
                          <Big x={0} y={0} s={i === 6 ? 210 : 140} c={i === 6 ? RASP : i % 2 ? INK : '#c06a1c'}>
                            {q}
                          </Big>
                        </g>
                      );
                    })}
                  </g>
                </g>
              );
            },
          },
          {
            a: w('fifteen', 2) - 0.05,
            el: () => {
              const a = w('fifteen', 2),
                v = fly(t, [[a, 960, 560, 1.03], [w('biscuits') + 0.8, 930, 570, 1.1]]),
                q = pr(t, a + 0.25, w('biscuits') + 0.35, eio);
              return (
                <g>
                  <Meadow t={t} v={v} blur>
                    <Runner x={-200} y={760} w={1500} h={230} />
                    {[11, 12, 13, 14].map((k, i) => (
                      <Biscuit key={k} x={210 + i * 260 + (k === 14 ? mix(150, 0, q) : 0)} y={875 + (k === 14 ? mix(-60, 0, q) : 0)} r={100} a={-24 + (k === 14 ? mix(70, 0, q) : 0)} />
                    ))}
                    <Dog t={t} x={mix(1615, 1465, q)} y={990} u={860} flip feel={q > 0.95 ? 'joy' : 'keen'} nod={0.62} go={q > 0 && q < 1 ? 0.7 : 0} lx={0.8} ly={0.6} />
                  </Meadow>
                  {[11, 12, 13, 14].map((k, i) => (
                    <Word key={k} t={t} a={a + i * 0.12} x={190 + i * 270} y={k === 14 ? 560 : 620} s={k === 14 ? 170 : 90} c={k === 14 ? RASP : '#c06a1c'}>
                      {String(k + 1)}
                    </Word>
                  ))}
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ---------------------------------------------------------------- 4: they do not meet */
export const S4: S = ({t}) => {
  const w = (x: string, n?: number) => wd(4, x, n),
    drop = pr(t, w('lays'), w('giant') + 0.05, ei),
    lift = (1 - drop) * 760,
    tieL = popIn(t, w('ties') + 0.1, 0.3),
    tieR = popIn(t, w('each'), 0.3),
    ang = kf(t, [[w('Now') - 0.3, 0], [w('they') + 0.3, 84], [w('lean') - 0.15, 84], [w('lean') + 0.55, 48], [w('lie') - 0.05, 48], [w('down') + 0.25, 0]]),
    wob = sn(t, 0.5) * 2.4 * cl(ang / 20),
    strain = t > w('still') ? Math.abs(sn(t, 0.21)) * 1.1 : 0,
    short = cl((t - w('ties') + 0.35) * 5),
    v = knock(
      fly(t, [
        [w('Veer') - 0.7, 900, 700, 1.25],
        [w('giant'), 880, 740, 1.3],
        [w('ties'), 700, 800, 1.5],
        [w('each'), 1050, 800, 1.5],
        [w('they'), 810, 720, 1.34],
        [w('down'), 810, 780, 1.45],
        [w('still') + 0.2, 745, 820, 1.9],
        [w('met') + 0.9, 745, 815, 2.05],
      ]),
      t,
      w('giant') + 0.05,
      26,
    ),
    tieX = kf(t, [[w('ties'), left() + 175], [w('each') - 0.45, left() + 175], [w('each') - 0.1, BX - 175]]),
    tied = t > w('ties') - 0.35 && t < w('Now') + 0.1;
  return (
    <g>
      <Paint />
      <Field
        t={t}
        v={v}
        lift={lift}
        big={t < w('ties') ? 'wow' : 'sleep'}
        small={t > w('still') ? 'worry' : t > w('lie') ? 'keen' : 'joy'}
        aL={ang + wob + strain}
        aR={ang - wob + strain}
        short={short}
        loops={tieL}
        loopR={tieR}
        behind={
          <>
            {!tied && t < w('Now') && <Kid t={t} id="push" x={330} y={968} u={U} mood="smile" flip={false} />}
            {tied && <Kid t={t} id="tie" x={tieX} y={962} u={U} mood="smile" ly={0.4} flip={t > w('each') - 0.45} />}
            {t >= w('Now') + 0.1 && <Kid t={t} id={t > w('still') ? 'shrug' : 'sure'} x={920} y={950} u={U} mood={t > w('still') ? 'worry' : 'smile'} lx={-0.8} ly={0.7} />}
            <Kid t={t} id="think" x={560} y={945} u={U} mood="hmm" ly={0.6} lx={0.3} />
          </>
        }
        front={
          <>
            {drop >= 1 &&
              t < w('giant') + 1.2 &&
              [...Array(16)].map((_, i) => {
                const q = pr(t, w('giant') + 0.05, w('giant') + 1.1, eo);
                return <ellipse key={i} cx={290 + i * 70 + (rnd(i) - 0.5) * 90} cy={GY + 6 - q * (40 + rnd(i * 3) * 70)} rx={34 + q * 40} ry={22 + q * 30} fill="#f3ecc0" opacity={0.75 * (1 - q)} />;
              })}
            <DogFront t={t} x={1210} y={1062} u={U * 1.05} feel={t > w('still') ? 'shy' : 'keen'} lx={-0.9} ly={-0.2} eL={drop < 1 ? 50 : 10} eR={drop < 1 ? 50 : 10} />
            {t > w('still') && (
              <g>
                <Glow x={745} y={PY} r={150} c="#fff" o={0.8 * pr(t, w('still'), w('not'))} />
                <Span x0={left() + 3 * U} x1={left() + 4 * U} y={PY - 42} c="#e8600a" p={pr(t, w('still') + 0.1, w('not') + 0.2, back)} label="gap" s={38} />
              </g>
            )}
          </>
        }
      />
      <Word t={t} a={w('lean') - 0.15} b={w('They', 3)} x={560} y={125} s={110} c={COB}>
        they lean
      </Word>
      <Word t={t} a={w('lie') - 0.1} b={w('They', 4)} x={560} y={125} s={110} c={COB}>
        they lie down
      </Word>
      <Leaves t={t} v={v} side="l" />
    </g>
  );
};
