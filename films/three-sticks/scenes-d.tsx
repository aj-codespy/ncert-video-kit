// Lines 15 to 19
import React from 'react';
import {Confetti, Drop, Glow, Layer, Pic, Place, Rain, Rays, Spark, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, sn, wd, type P, type View} from '@kit';
import {BX, Bank, Bar, Big, COB, Cloud, Dirt, Dog, DogFlat, DogFront, GY, INK, Kid, Loop, Meadow, NoDog, PY, Paint, Poles, RASP, Stick, Tent, U, angles, apex, popIn} from './cast';
import {A, Cuts, D, Field, Ink, Word, left} from './stage';
import {Count, Dig, Pencil, Pusher} from './scenes-c';

type S = React.FC<{t: number}>;
const DEG = Math.PI / 180,
  [apx, apy] = apex(3, 4, 6),
  [aL6, aR6] = angles(3, 4, 6),
  TA: P = [left(2), PY],
  TB: P = [BX, PY],
  TC: P = [TA[0] + apx * U, PY - apy * U];

/* ---------------------------------------------------------------- 15: one more dog of giant */
export const S15: S = ({t}) => {
  const w = (x: string, n?: number) => wd(15, x, n),
    d = kf(t, [[w('Dig') - 0.15, 1], [w('One'), 1.3], [w('of') - 0.1, 2]], (x) => x),
    s = kf(t, [[w('giant') - 0.05, 1], [w('slides'), 1.25], [w('hill') + 0.1, 2]]);
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="15"
        list={[
          {
            a: 0,
            el: () => {
              const v = fly(t, [[w('So') - 0.7, 960, 560, 1.12], [w('enough') + 0.6, 960, 560, 1.04]]),
                u = 150,
                x = 720,
                no = t > w('not') - 0.1;
              return (
                <Meadow t={t} v={v} blur>
                  <Kid t={t} id="show" x={330} y={1100} u={310} mood={no ? 'hmm' : 'talk'} lx={no ? 0 : 0.6} a={no ? sn(t, 0.7) * 2 : 0} />
                  <Bar x={x} y={440} n={7} u={u} c={RASP} h={110} num="7" p={pr(t, w('So') - 0.4, w('equal'), eo)} />
                  <Bar x={x} y={562} n={3} u={u} c={COB} h={110} num="3" p={pr(t, w('So') - 0.3, w('equal'), eo)} />
                  <Bar x={x + 3 * u} y={562} n={4} u={u} c={COB} h={110} num="4" p={pr(t, w('So') - 0.1, w('equal') + 0.2, eo)} />
                  <path d={`M${x} 360V650M${x + 7 * u} 360V650`} stroke="#e8600a" strokeWidth={7} strokeDasharray="15 11" />
                  <DogFront t={t} x={1250} y={1010} u={520} feel={no ? 'shy' : 'calm'} mud={1} lx={-0.8} ly={-0.4} eL={no ? -8 : 6} eR={no ? -8 : 6} />
                  <Word t={t} a={w('equal') - 0.05} b={w('not') - 0.08} x={1245} y={200} s={150} c="#e8600a">
                    equal
                  </Word>
                  <Word t={t} a={w('not') - 0.05} x={1200} y={200} s={150} c={RASP}>
                    not enough
                  </Word>
                </Meadow>
              );
            },
          },
          {
            a: w('The') - 0.1,
            x: 960,
            y: 400,
            c: '#d5d5ee',
            el: () => {
              const v = fly(t, [[w('The'), 960, 560, 1.06], [w('river'), 960, 640, 1.24]]),
                p = pr(t, w('has'), w('river') + 0.3, eio),
                k = mix(0.95, 1.5, p);
              return (
                <Place id="valley" v={v} d={1}>
                  <ellipse cx={mix(760, 1010, p)} cy={mix(740, 905, p)} rx={150 * k} ry={16 * k} fill="#1f4a6a" opacity=".22" />
                  <Cloud t={t} x={mix(760, 1010, p)} y={mix(740, 905, p) - 186 * k - Math.sin(p * Math.PI) * 30} s={k} legs={1} step={0.5 + p * 2} smile lx={0.6} ly={0.5} watch={0.3} />
                </Place>
              );
            },
          },
          {
            a: w('and') - 0.02,
            x: 960,
            y: 560,
            c: '#9cc6ff',
            el: () => {
              const hit = w('lands') + 0.1,
                v = knock(fly(t, [[w('and'), 960, 560, 1.05], [w('Veer') + 0.5, 960, 470, 1.24]]), t, hit, 9),
                f = pr(t, w('a') - 0.1, hit, (x) => x * x),
                sp = (t - hit) / 0.5,
                k = 880 * (2.9 / 1323),
                nx = 960 - 6 * k,
                ny = 2690 - (1307 - 6 - 181) * k;
              return (
                <Meadow t={t} v={v} blur>
                  <Kid t={t} id="shrug" x={960} y={2690} u={880} mood={t > hit ? 'shock' : 'hmm'} lx={t > hit ? 0 : 0.2} ly={t > hit ? 0.7 : -0.8} shade={false} />
                  {t < hit ? (
                    <g transform={`translate(${nx} ${mix(-60, ny - 14, f)}) scale(2)`}>
                      <Drop x={0} y={0} r={16} />
                    </g>
                  ) : (
                    sp < 1 &&
                    [-2, -1, 0, 1, 2].map((i) => <Drop key={i} x={nx + i * 60 * eo(cl(sp))} y={ny - 90 * Math.sin(cl(sp) * Math.PI) * (1.3 - Math.abs(i) * 0.3) + 60 * sp * sp} r={15 * (1 - cl(sp) * 0.6)} />)
                  )}
                  {t > hit && <ellipse cx={nx} cy={ny} rx={13} ry={8} fill="#8fd0ff" stroke="#3a86c8" strokeWidth={3} />}
                </Meadow>
              );
            },
          },
          {
            a: w('Dig') - 0.15,
            x: 500,
            y: 700,
            c: '#a86f45',
            el: () => (
              <g>
                <Dig t={t} z={fly(t, [[w('Dig') - 0.2, 800, 600, 1.25], [w('of'), 960, 600, 1.14]])} d={d} busy={1 - pr(t, w('of') - 0.1, w('of') + 0.1)} label={popIn(t, w('of') - 0.1)} />
                <Word t={t} a={w('Dig') - 0.05} b={w('dog')} x={620} y={190} s={210} c="#a8501c" r={-5}>
                  dig!
                </Word>
              </g>
            ),
          },
          {
            a: w('of') + 0.12,
            x: 700,
            y: 800,
            c: '#a86f45',
            el: () => (
              <g>
                <Field
                  t={t}
                  v={fly(t, [[w('of'), 830, 650, 1.14], [w('hill') + 0.2, 850, 650, 1.12], [w('six') + 0.6, 900, 640, 1.17]])}
                  s={s}
                  dug={2}
                  cut={1}
                  big={s < 2 ? 'wow' : 'calm'}
                  small={s < 2 ? 'keen' : 'joy'}
                  behind={
                    <>
                      <Kid t={t} id={s >= 2 ? 'show' : 'think'} x={1170} y={945} u={U} mood={s >= 2 ? 'joy' : 'smile'} lx={-0.4} ly={0.3} />
                      <Pusher t={t} s={s} on={s > 1 && s < 2 ? 1 : 0} mood={s >= 2 ? 'joy' : 'worry'} />
                    </>
                  }
                  front={
                    <>
                      <Count s={s} />
                      <Dog t={t} x={1150} y={1072} u={U * 1.1} feel="joy" mud={1} />
                    </>
                  }
                />
                <Word t={t} a={w('six') - 0.05} x={960} y={190} s={230} c={RASP}>
                  6!
                </Word>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* ---------------------------------------------------------------- 16: the curves cross */
const arc = (c: P, r: number, a0: number, a1: number) => {
  const p = (a: number) => `${c[0] + Math.cos(a * DEG) * r} ${c[1] - Math.sin(a * DEG) * r}`;
  return `M${p(a0)}A${r} ${r} 0 0 ${a1 > a0 ? 0 : 1} ${p(a1)}`;
};
export const S16: S = ({t}) => {
  const w = (x: string, n?: number) => wd(16, x, n),
    swL = kf(t, [[w('Each'), 0], [w('swings') - 0.05, 0], [w('and') - 0.05, 72]]),
    swR = kf(t, [[w('Each') + 0.2, 0], [w('swings') + 0.1, 0], [w('and'), 64]]),
    B: P = [A[0] + 6 * D, A[1]],
    C: P = [A[0] + apx * D, A[1] - apy * D],
    p1 = pr(t, w('draws') - 0.1, w('air') + 0.1, eio),
    p2 = pr(t, w('curve') - 0.2, w('cross') + 0.05, eio),
    // both pencils stop a little after the crossing
    q1 = mix(80, aL6 - 14, p1),
    q2 = mix(100, 180 - aR6 + 13, p2),
    x = popIn(t, w('cross'), 0.35),
    close = kf(t, [[w('tips') - 0.3, 26], [w('touch') + 0.02, 0]]),
    hit = t > w('touch') + 0.02,
    v2 = knock(fly(t, [[w('The', 3) - 0.3, 940, 740, 1.45], [w('touch') + 0.2, TC[0] + 60, 690, 1.62], [w('triangle') - 0.2, 930, 720, 1.4], [w('triangle') + 0.9, 930, 700, 1.3]]), t, w('touch') + 0.02, 12),
    ring = pr(t, w('touch') + 0.02, w('touch') + 1, eo);
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="16"
        list={[
          {
            a: 0,
            el: () => {
              const v = fly(t, [[w('seven') - 0.6, 900, 680, 1.22], [w('Each'), 880, 700, 1.26], [w('and'), 900, 680, 1.3]]),
                X = left(2),
                bars = 1 - pr(t, w('Each') + 0.1, w('Each') + 0.4),
                over = popIn(t, w('beats') - 0.05);
              return (
                <g>
                  <Field
                    t={t}
                    v={v}
                    s={2}
                    dug={2}
                    ink={bars > 0.5}
                    aL={swL}
                    aR={swR}
                    small="joy"
                    big="calm"
                    behind={<Kid t={t} id="sure" x={395} y={945} u={U} mood="smile" lx={0.7} ly={-0.3} />}
                    front={
                      <>
                        {bars > 0 && (
                          <g opacity={bars}>
                            {over > 0 && <rect x={X + 6 * U} y={562} width={U * cl(over) + 10} height={96} rx={14} fill="#ffd23a" />}
                            <Bar x={X} y={520} n={6} u={U} c={RASP} h={78} num="6" p={pr(t, w('seven') - 0.3, w('seven'), eo)} />
                            <Bar x={X} y={610} n={3} u={U} c={COB} h={78} num="3" p={pr(t, w('seven') - 0.3, w('seven'), eo)} />
                            <Bar x={X + 3 * U} y={610} n={4} u={U} c={COB} h={78} num="4" p={pr(t, w('seven') - 0.2, w('seven') + 0.1, eo)} />
                          </g>
                        )}
                        <DogFront t={t} x={1210} y={1070} u={U * 1.1} feel="joy" mud={1} eL={20} eR={20} />
                      </>
                    }
                  />
                  <Word t={t} a={w('beats') - 0.1} b={w('Each') + 0.1} x={960} y={150} s={150} c={COB}>
                    7 beats 6
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('and') + 0.02,
            x: 960,
            y: 540,
            c: '#ffffff',
            el: () => {
              const v = fly(t, [[w('draws'), 960, 580, 1.04], [w('cross'), 940, 560, 1.12], [w('tips'), C[0] + 60, 560, 1.4]]),
                e1: P = [A[0] + Math.cos(q1 * DEG) * 3 * D, A[1] - Math.sin(q1 * DEG) * 3 * D],
                e2: P = [B[0] + Math.cos(q2 * DEG) * 4 * D, B[1] - Math.sin(q2 * DEG) * 4 * D];
              return (
                <g>
                  <Place id="desk" v={v} d={1}>
                    <Ink a={A} b={B} w={30} c={RASP} />
                    <Ink a={A} b={x > 0 ? C : e1} w={20} c={COB} />
                    <Ink a={B} b={x > 0 ? C : e2} w={20} c={COB} />
                    <path d={arc(A, 3 * D, 80, q1)} stroke="#e8600a" strokeWidth={12} fill="none" strokeDasharray="26 16" />
                    <path d={arc(B, 4 * D, 100, q2)} stroke="#e8600a" strokeWidth={12} fill="none" strokeDasharray="26 16" />
                    {[A, B].map((q, i) => (
                      <circle key={i} cx={q[0]} cy={q[1]} r={24} fill="#ffd23a" stroke={INK} strokeWidth={6} />
                    ))}
                    <Big x={A[0] + 180} y={A[1] - 210} s={90} c={COB}>
                      3
                    </Big>
                    <Big x={B[0] - 250} y={B[1] - 215} s={90} c={COB}>
                      4
                    </Big>
                    <Big x={960} y={A[1] + 86} s={90} c={RASP}>
                      6
                    </Big>
                    {x > 0 && (
                      <g>
                        <Glow x={C[0]} y={C[1]} r={190} c="#ffe04a" o={0.9 * cl(x)} />
                        <circle cx={C[0]} cy={C[1]} r={28 * x} fill="#ffd23a" stroke={INK} strokeWidth={7} />
                      </g>
                    )}
                    {p1 < 1 && p1 > 0 && <Pencil x={e1[0]} y={e1[1]} a={30} s={0.9} />}
                    {p2 < 1 && p2 > 0 && <Pencil x={e2[0]} y={e2[1]} a={-24} s={0.9} />}
                  </Place>
                  <Word t={t} a={w('cross') - 0.05} b={w('The', 3) - 0.05} x={390} y={130} s={105} c="#e8600a">
                    they cross!
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('The', 3) - 0.3,
            x: 900,
            y: 500,
            c: '#ffe04a',
            el: () => (
              <g>
                <Meadow t={t} v={v2}>
                  <Field2 t={t} aL={aL6 + close} aR={aR6 + close} hit={hit} joy={t > w('triangle') - 0.25}>
                    {t > w('touch') && (
                      <g>
                        <circle cx={TC[0]} cy={TC[1]} r={20 + ring * 330} fill="none" stroke="#fff" strokeWidth={26 * (1 - ring) + 1} opacity={1 - ring} />
                        <circle cx={TC[0]} cy={TC[1]} r={10 + ring * 230} fill="none" stroke="#ffd23a" strokeWidth={22 * (1 - ring) + 1} opacity={1 - ring} />
                      </g>
                    )}
                  </Field2>
                </Meadow>
                <Confetti t={t} a={w('triangle') - 0.1} x={960} y={640} n={70} v={900} />
                <Word t={t} a={w('touch')} b={w('triangle') - 0.3} x={960} y={150} s={150} c="#e8600a">
                  touch
                </Word>
                <Word t={t} a={w('triangle') - 0.2} x={960} y={150} s={200} c={RASP}>
                  triangle!
                </Word>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};
/** the sticks standing in front of the bank, two dogs of the giant inside it */
const Field2: React.FC<{t: number; aL: number; aR: number; hit: boolean; joy: boolean; children?: any}> = ({t, aL, aR, hit, joy, children}) => (
  <g>
    <Kid t={t} id={joy ? 'cheer' : 'think'} x={1455} y={838} u={U} mood={joy ? 'joy' : 'calm'} lx={-0.6} up={joy ? Math.abs(sn(t, 1.1)) * 90 : 0} />
    <Kid t={t} id={joy ? 'shrug' : 'sure'} x={380} y={945} u={U} mood={joy ? 'joy' : 'calm'} lx={0.6} />
    {hit && <path d={`M${TA}L${TB}L${TC}Z`} fill="#fff3a8" opacity={0.55 + 0.15 * sn(t, 1.2)} />}
    <Rigged t={t} aL={aL} aR={aR} feel={hit ? 'joy' : 'keen'} />
    {hit && <Loop x={TC[0]} y={TC[1] - 6} u={U} p={popIn(t, wd(16, 'touch') + 0.25)} />}
    {children}
    <DogFront t={t} x={1270} y={1070} u={U * 1.1} feel="joy" mud={1} eL={30 + sn(t, 0.7) * 20} eR={30 + sn(t, 0.7) * 20} />
  </g>
);
const Rigged: React.FC<{t: number; aL: number; aR: number; feel: 'joy' | 'keen'}> = ({t, aL, aR, feel}) => (
  <g>
    <Stick t={t} x={left(2)} y={GY - 15.6} n={8} u={U} ang={0} kind="giant" feel={feel === 'joy' ? 'joy' : 'calm'} at={0.4} />
    <Stick t={t} x={BX} y={PY} n={4} u={U} ang={180 - aR} feel={feel} />
    <Stick t={t} x={left(2)} y={PY} n={3} u={U} ang={aL} feel={feel} />
    <Bank t={t} dug={2} giant={2} />
    <Loop x={left(2) + 6} y={PY} u={U} ends={[[left(2) - 26, GY + 14]]} />
    <Loop x={BX - 6} y={PY} u={U} ends={[[BX - 34, GY + 14]]} />
  </g>
);

/* ---------------------------------------------------------------- 17: cloth on, and Veer builds his own */
const P0 = 372; // the left end of Veer's nine
const Mirror: React.FC<{t: number; v: View; children: any}> = ({t, v, children}) => (
  <g>
    <g transform="translate(1920 0) scale(-1 1)">
      <Place id="meadow" v={{...v, cx: 1920 - v.cx, r: 0}} d={1} />
    </g>
    <Layer v={{...v, r: 0}} d={1}>
      <g transform={`translate(${360 + t * 7 - 1400} 190)`} fill="#fff" opacity=".8">
        <ellipse rx={150} ry={26} />
        <ellipse cx={-46} cy={-24} rx={62} ry={34} />
        <ellipse cx={36} cy={-34} rx={76} ry={44} />
      </g>
      {children}
    </Layer>
  </g>
);
/** a sheet with the palace that he has in mind */
const Plan: React.FC<{t: number; x: number; y: number; s: number}> = ({t, x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-4 + sn(t, 2.7) * 1.5})`} strokeLinejoin="round">
    <path d="M-110 160L-150 330M110 160L150 330M0 150V310" stroke={INK} strokeWidth={18} />
    <path d="M-110 160L-150 330M110 160L150 330M0 150V310" stroke="#d99a4c" strokeWidth={9} />
    <rect x={-180} y={-150} width={360} height={310} rx={10} fill="#fffdf4" stroke={INK} strokeWidth={7} />
    <g fill="#ffd9e6" stroke={RASP} strokeWidth={7}>
      <path d="M-150 120L-90 10L-30 120ZM30 120L90 10L150 120Z" />
      <path d="M-86 120L0 -90L86 120Z" fill="#ff9dbd" />
      <path d="M-20 120L0 60L20 120Z" fill="#fffdf4" />
      <path d="M0 -90V-128L40 -114L0 -100M-90 10V-22L-60 -12L-90 -2M90 10V-22L120 -12L90 -2" fill="#ffd23a" />
    </g>
  </g>
);
const Palace: React.FC<{t: number; n2: number; n5: number; n9: number; a2?: number; a5?: number; feel?: any; ink?: boolean}> = ({t, n2, n5, n9, a2 = 90, a5 = 90, feel = 'keen', ink}) => (
  <g>
    {n9 > 0 && (
      <g transform={`translate(0 ${(1 - n9) * -700})`}>
        <Stick t={t} x={P0} y={GY - 15.6} n={9} u={U} ang={0} kind="giant" feel="calm" line={ink ? RASP : null} at={0.5} />
      </g>
    )}
    {n5 > 0 && (
      <g transform={`translate(0 ${(1 - n5) * -800})`}>
        <Stick t={t} x={P0 + 9 * U} y={PY} n={5} u={U} ang={180 - a5} feel={feel} line={ink ? COB : null} />
        <Loop x={P0 + 9 * U - 6} y={PY} u={U} />
      </g>
    )}
    {n2 > 0 && (
      <g transform={`translate(0 ${(1 - n2) * -700})`}>
        <Stick t={t} x={P0} y={PY} n={2} u={U} ang={a2} feel={feel} line={ink ? COB : null} />
        <Loop x={P0 + 6} y={PY} u={U} />
      </g>
    )}
  </g>
);
/** the finished tent on the meadow */
const Camp: React.FC<{t: number; p?: number; peg?: number; children?: any}> = ({t, p = 1, peg = 1, children}) => (
  <g>
    {children}
    <Tent t={t} A={TA} B={TB} C={TC} u={U} p={p} />
    <Rigged t={t} aL={aL6} aR={aR6} feel="joy" />
    <Loop x={TC[0]} y={TC[1] - 6} u={U} />
    {[0, 1, 2, 3].map((i) => {
      const q = cl(peg * 4 - i);
      return q > 0 ? (
        <g key={i} transform={`translate(${TA[0] + 160 + i * 170} ${GY + 16 - Math.sin(q * Math.PI) * 120}) rotate(${(1 - q) * 300})`}>
          <rect x={-7} y={-26} width={14} height={40} rx={5} fill="#ffd23a" stroke={INK} strokeWidth={4} />
        </g>
      ) : null;
    })}
  </g>
);
export const S17: S = ({t}) => {
  const w = (x: string, n?: number) => wd(17, x, n),
    v = fly(t, [[w('Cloth') - 0.7, 930, 720, 1.35], [w('pegs'), 900, 760, 1.5], [w('tall'), 880, 700, 1.46], [w('But'), 900, 700, 1.36], [w('Veer') + 0.6, 900, 700, 1.46]]),
    gone = t > w('But') - 0.05,
    land = (a: number) => (t < a - 0.35 ? 0 : pr(t, a - 0.35, a + 0.02, ei)),
    vp = knock(knock(knock(fly(t, [[w('Building') - 0.3, 760, 700, 1.4], [w('own') + 0.2, 900, 680, 1.2], [w('Your'), 940, 690, 1.24]]), t, w('two') + 0.02, 9), t, w('five') + 0.02, 12), t, w('nine') + 0.02, 22);
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="17"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Meadow t={t} v={v}>
                  <Camp t={t} p={pr(t, w('Cloth') - 0.15, w('on') + 0.5, (x) => x)} peg={pr(t, w('pegs') - 0.1, w('in') + 0.4, (x) => x)}>
                    {!gone && <Kid t={t} id="sure" x={990} y={945} u={U} mood={t > w('not') - 0.1 ? 'worry' : 'smile'} lx={-0.3} ly={0.7} />}
                    {gone && <Kid t={t} id="think" x={1010} y={945} u={U} mood="hmm" lx={sn(t, 1.5)} ly={-0.1} />}
                  </Camp>
                  {!gone && <Kid t={t} id="kneel" x={335} y={GY + 30} u={U} mood="smile" ly={0.5} />}
                  <DogFront t={t} x={1390} y={1070} u={U * 1.1} feel={gone ? 'calm' : 'joy'} mud={1} lx={gone ? -sn(t, 1.5) : 0} />
                  {t > w('tall') - 0.15 && !gone && <path d={`M${TC[0] - 160} ${TC[1] - 16}H1190`} stroke="#fff" strokeWidth={8} strokeDasharray="20 13" />}
                </Meadow>
                <Word t={t} a={w('not')} b={w('But') - 0.05} x={960} y={150} s={140} c={RASP}>
                  not tall
                </Word>
                <Word t={t} a={w('where')} x={960} y={150} s={140} c="#e8600a">
                  where is Veer?
                </Word>
              </g>
            ),
          },
          {
            a: w('Building') - 0.1,
            x: 200,
            y: 600,
            c: '#ff9a2e',
            el: () => (
              <g>
                <Mirror t={t} v={vp}>
                  <Kid t={t} id="tie" x={t < w('two') - 0.3 ? 760 : 960} y={948} u={U} mood="joy" ly={0.3} />
                  <Plan t={t} x={1180} y={640} s={0.86} />
                  <Palace t={t} n2={land(w('two'))} n5={land(w('five'))} n9={land(w('nine'))} a2={90 + sn(t, 1.6) * 2} a5={90 + sn(t, 1.9) * 2} />
                </Mirror>
                {(
                  [
                    ['two', '2', 430, COB],
                    ['five', '5', 1560, COB],
                    ['nine', '9', 960, RASP],
                  ] as [string, string, number, string][]
                ).map(([q, n, x, c]) => (
                  <Word key={q} t={t} a={w(q) - 0.05} x={x} y={190} s={210} c={c}>
                    {n}
                  </Word>
                ))}
              </g>
            ),
          },
          {
            a: w('Your') - 0.15,
            x: 960,
            y: 540,
            el: () => {
              const vv = fly(t, [[w('Your'), 960, 560, 1.02], [w('meet') + 1.6, 960, 550, 1.12]]),
                tap = t > w('meet') ? Math.abs(sn(t, 0.5)) : 0;
              return (
                <g>
                  <Meadow t={t} v={vv} blur>
                    <Cloud t={t} x={1530} y={520} s={1.25} watch={0.75 + tap * 0.25} lx={0} ly={0.1} />
                    <Kid t={t} id="sit" x={520} y={1010} u={370} mood="smile" />
                    <DogFront t={t} x={1040} y={1010} u={720} feel="keen" mud={1} tilt={8} eL={12} eR={34} />
                  </Meadow>
                  <Word t={t} a={w('Your') - 0.05} b={w('Will') - 0.05} x={860} y={180} s={180} c="#e8600a">
                    your turn!
                  </Word>
                  {t > w('Will') - 0.05 && (
                    <g transform={`translate(860 180) scale(${popIn(t, w('Will') - 0.05)})`}>
                      {[
                        ['2', -330, COB],
                        ['5', -110, COB],
                        ['9', 110, RASP],
                        ['?', 330, '#e8600a'],
                      ].map(([q, x, c]) => (
                        <Big key={q} x={x as number} y={0} s={200} c={c as string}>
                          {q as string}
                        </Big>
                      ))}
                    </g>
                  )}
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ---------------------------------------------------------------- inside the tent */
const DU = 150,
  DA: P = [1410, 748],
  DB: P = [510, 748],
  DC: P = [1410 - apx * DU, 748 - apy * DU];
/** the opening is the 3-4-6 triangle seen from inside, so the side of 3 is on the right */
const Den: React.FC<{t: number; v: View; rain: number; children?: any}> = ({t, v, rain, children}) => (
  <Place id="den" v={v} d={1}>
    <clipPath id="door">
      <path d={`M${DA}L${DB}L${DC}Z`} />
    </clipPath>
    <g clipPath="url(#door)">
      <g transform="translate(960 640) scale(.62) translate(-960 -790)">
        <Pic id="meadow_blur" x={-96} y={-54} w={2112} />
        {/* the wet palace, far away: two short sticks that do not meet */}
        <g transform="translate(900 960) scale(.36)">
          <Stick t={t} x={0} y={0} n={9} u={U} ang={0} kind="giant" feel="calm" marks={0} />
          <Stick t={t} x={0} y={-26} n={2} u={U} ang={0} feel="worry" marks={0} />
          <Stick t={t} x={9 * U} y={-26} n={5} u={U} ang={180} feel="worry" marks={0} />
        </g>
      </g>
      {rain > 0 && <Rain t={t} n={70} x0={500} x1={1420} y0={440} y1={760} o={0.95 * rain} />}
    </g>
    <Stick t={t} x={DB[0]} y={DB[1]} n={6} u={DU} ang={0} kind="giant" feel={null} marks={1} />
    <Stick t={t} x={DB[0]} y={DB[1]} n={4} u={DU} ang={aR6} feel={null} />
    <Stick t={t} x={DA[0]} y={DA[1]} n={3} u={DU} ang={180 - aL6} feel={null} />
    <Loop x={DC[0]} y={DC[1] - 6} u={DU} />
    {/* the cushions stand in front of the opening */}
    <clipPath id="cush">
      <path d="M485 552L500 545L560 553L640 552L725 544L731 560L738 620L752 680L776 742L772 752L700 768L600 764L485 790Z" />
      <path d="M1262 543L1275 542L1340 560L1430 566L1519 560L1524 575L1500 650L1480 720L1456 799L1440 803L1330 775L1192 748L1190 738L1215 690L1240 610Z" />
    </clipPath>
    <g clipPath="url(#cush)">
      <Pic id="den" x={-96} y={-54} w={2112} />
    </g>
    {children}
  </Place>
);
const Cushion: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
    <ellipse cy={6} rx={190} ry={18} fill="#6b3d22" opacity=".25" stroke="none" />
    <path d="M-176 -20Q-206 -76 -160 -86Q0 -104 160 -86Q206 -76 176 -20Q196 14 150 10Q0 -4 -150 10Q-196 14 -176 -20Z" fill="#ffcf4a" />
    <path d="M-120 -62Q0 -78 120 -62M-120 -26Q0 -42 120 -26" stroke="#e8890a" fill="none" />
  </g>
);

/* ---------------------------------------------------------------- 18: never, and here comes the rain */
export const S18: S = ({t}) => {
  const w = (x: string, n?: number) => wd(18, x, n),
    slide = pr(t, w('five') - 0.05, w('make') + 0.1, eo),
    fall = pr(t, w('so'), w('never') - 0.05, eio),
    tapOn = popIn(t, w('Here') + 0.1, 0.3),
    pour = pr(t, w('comes') + 0.05, w('the') + 0.1),
    dive = w('rain') + 0.02;
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="18"
        list={[
          {
            a: 0,
            el: () => {
              const v = fly(t, [[w('Two') - 0.6, 960, 690, 1.24], [w('nine'), 960, 680, 1.28], [w('never'), 900, 740, 1.42], [w('will') + 0.6, 860, 760, 1.5]]);
              return (
                <g>
                  <Mirror t={t} v={v}>
                    <Kid t={t} id={fall > 0.8 ? 'shrug' : 'sure'} x={1010} y={950} u={U} mood={fall > 0.8 ? 'worry' : 'smile'} lx={-0.5} ly={0.6} />
                    <Palace t={t} n2={1} n5={1} n9={1} ink a2={90 * (1 - fall)} a5={90 * (1 - fall)} feel={fall > 0.8 ? 'worry' : 'keen'} />
                    <g opacity={1 - pr(t, w('they'), w('never'))}>
                      <Bar x={P0} y={440} n={9} u={U} c={RASP} h={78} num="9" p={pr(t, w('nine') - 0.1, w('nine') + 0.3, eo)} />
                      <Bar x={P0} y={534} n={2} u={U} c={COB} h={78} num="2" p={pr(t, w('Two') - 0.2, w('Two') + 0.1, eo)} />
                      <Bar x={mix(P0 + 4 * U, P0 + 2 * U, slide)} y={534} n={5} u={U} c={COB} h={78} num="5" p={pr(t, w('five') - 0.2, w('five') + 0.1, eo)} />
                      {t > w('longer') - 0.1 && <path d={`M${P0 + 7 * U} 395V590M${P0 + 9 * U} 395V590`} stroke="#e8600a" strokeWidth={6} strokeDasharray="13 9" />}
                    </g>
                    {fall >= 1 && [0, 1].map((i) => <NoDog key={i} x={P0 + (2 + i) * U} y={GY - 30} u={U} o={popIn(t, w('never') + i * 0.16)} />)}
                  </Mirror>
                  <Word t={t} a={w('seven') - 0.05} b={w('and', 2)} x={960} y={150} s={140} c={COB}>
                    2 + 5 = 7
                  </Word>
                  <Word t={t} a={w('never') - 0.05} x={960} y={150} s={180} c={RASP}>
                    never
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('Ira') - 0.15,
            x: 960,
            y: 640,
            c: '#ff9dbd',
            el: () => {
              const v = fly(t, [[w('Ira'), 760, 720, 1.4], [w('up') + 0.2, 800, 720, 1.32], [w('room') + 0.6, 920, 700, 1.1]]),
                m = pr(t, w('just') + 0.05, w('room') + 0.1, eio);
              return (
                <Den t={t} v={v} rain={0}>
                  <Cushion x={mix(840, 1010, m)} y={1036} s={1.02} a={Math.sin(m * Math.PI) * -7} />
                  <Kid t={t} id="sit" x={560} y={1052} u={290} mood={t > w('just') ? 'smile' : 'calm'} lx={t > w('She') ? 0.7 : 0.2} ly={t > w('She') ? 0.4 : -0.1} />
                  <DogFront t={t} x={mix(840, 1010, m)} y={988} u={430} mud={1} feel={m > 0 && m < 1 ? 'wow' : 'calm'} lx={-0.3} ly={-0.2} eL={m > 0 && m < 1 ? 40 : 0} eR={m > 0 && m < 1 ? 40 : 0} />
                </Den>
              );
            },
          },
          {
            a: w('Here') - 0.1,
            x: 960,
            y: 300,
            c: '#9cc6ff',
            el: () => (
              <g>
                <Meadow t={t} v={fly(t, [[w('Here'), 900, 600, 1.08], [w('rain') + 0.3, 900, 620, 1.12]])}>
                  <Camp t={t} />
                  <Kid t={t} id="carry" x={mix(100, 420, pr(t, w('comes'), w('rain') + 0.2, (x) => x))} y={1040} u={U * 1.05} mood="shock" />
                  <Rain t={t} n={110} x0={380} x1={1500} y0={430} y1={1060} o={0.95 * pour} />
                  <Cloud t={t} x={940} y={330} s={1.55} tap={tapOn} smile watch={1} lx={0.5} ly={0.5} />
                </Meadow>
              </g>
            ),
          },
          {
            a: dive,
            el: () => {
              const q = pr(t, dive, dive + 0.4, back);
              return (
                <Den t={t} v={fly(t, [[dive, 940, 690, 1.12], [dive + 1, 950, 690, 1.08]])} rain={1}>
                  <Cushion x={1010} y={1036} s={1.02} />
                  <Kid t={t} id="sit" x={560} y={1052} u={290} mood="smile" lx={0.8} />
                  <DogFront t={t} x={1010} y={988} u={430} mud={1} feel="wow" lx={1} ly={-0.3} eL={40} eR={50} />
                  <Kid t={t} id="squeeze" x={mix(2100, 1420, q)} y={1054} u={290} mood="joy" a={(1 - q) * 14} />
                </Den>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ---------------------------------------------------------------- 19: the rule once more, and the poles */
const EX: [number, number, number, string, string][] = [
  [3, 4, 8, 'gap', '#e8600a'],
  [3, 4, 7, 'line', '#e8600a'],
  [3, 4, 6, 'triangle!', '#1f8f45'],
];
/** what to remember: the same two short sticks, over 8, 7 and 6 */
const Remember: React.FC<{t: number; a: number}> = ({t, a}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.5, back),
    u = 76;
  return (
    <g>
      <rect width={1920} height={1080} fill="#fff3dc" opacity={0.6 * cl(p)} />
      <g transform={`translate(960 540) scale(${0.7 + 0.3 * p}) translate(-960 -540)`} opacity={cl(p * 2)}>
        <rect x={150} y={70} width={1620} height={930} rx={50} fill="#fffaf0" stroke={RASP} strokeWidth={14} />
        <Big x={960} y={168} s={66} c={INK}>
          the two shorter must beat the longest
        </Big>
        {EX.map(([l, r, b, word, c], i) => {
          const q = popIn(t, a + 0.2 + i * 0.55, 0.4),
            swing = 1 - pr(t, a + 0.45 + i * 0.55, a + 1.15 + i * 0.55, eio),
            y = [390, 610, 880][i],
            x = 212,
            [f, g] = b < 7 ? angles(l, r, b) : [0, 0],
            up = 30 * swing;
          return q > 0 ? (
            <g key={i} transform={`translate(${(1 - cl(q)) * -80} 0)`} opacity={cl(q * 2)}>
              <Stick t={t} x={x} y={y + 13} n={b} u={u} ang={0} kind="giant" feel={null} line={RASP} />
              <Stick t={t} x={x + b * u} y={y} n={r} u={u} ang={180 - g - up} feel={null} line={COB} />
              <Stick t={t} x={x} y={y} n={l} u={u} ang={f + up} feel={null} line={COB} />
              <Loop x={x} y={y} u={u} />
              <Loop x={x + b * u} y={y} u={u} />
              {b === 8 && swing <= 0 && <DogFlat t={t} x={x + 3 * u} y={y + 8} u={u} feel="calm" mud={1} />}
              <Big x={950} y={y - 14} s={66} c={COB}>
                3 + 4
              </Big>
              <Big x={1140} y={y - 14} s={42} c={INK}>
                {b === 8 ? 'loses to' : b === 7 ? 'equals' : 'beats'}
              </Big>
              <Big x={1284} y={y - 14} s={84} c={RASP}>
                {String(b)}
              </Big>
              <g transform={`translate(1535 ${y - 14}) scale(${popIn(t, a + 1.1 + i * 0.55)})`}>
                <Big x={0} y={0} s={68} c={c}>
                  {word}
                </Big>
              </g>
            </g>
          ) : null;
        })}
      </g>
    </g>
  );
};
export const S19: S = ({t}) => {
  const w = (x: string, n?: number) => wd(19, x, n),
    found = pr(t, w('found') - 0.1, w('found') + 0.35, eo),
    end = w('poles') + 0.75,
    card = end + 2.3,
    b0 = 435,
    bu = 150;
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="19"
        list={[
          {
            a: 0,
            el: () => {
              const v = fly(t, [[w('So') - 0.7, 950, 690, 1.08], [w('sticks'), 950, 620, 1.05], [w('beat'), 960, 560, 1.03], [w('longest') + 0.8, 960, 560, 1.06]]),
                out = popIn(t, w('beat') - 0.05);
              return (
                <Den t={t} v={v} rain={1}>
                  <Cushion x={1010} y={1036} s={1.02} />
                  <Kid t={t} id="sit" x={560} y={1052} u={290} mood={t > w('beat') ? 'joy' : 'talk'} lx={0.5} ly={-0.2} />
                  {t < w('three') && <DogFront t={t} x={1010} y={988} u={430} mud={1} feel="calm" lx={sn(t, 2.2) * 0.7} />}
                  <Kid t={t} id="squeeze" x={1420} y={1054} u={290} mood={t < w('two') ? 'worry' : 'smile'} lx={-0.4} ly={-0.2} />
                  {/* he has something to fetch */}
                  {t >= w('three') && t < w('together') && <Dog t={t} x={mix(1010, 2250, pr(t, w('three'), w('ones'), (x) => x * x))} y={1050} u={430} go={1} pace={2.4} feel="keen" mud={1} />}
                  {out > 0 && <rect x={b0 + 6 * bu} y={250} width={bu * cl(out) + 14} height={118} rx={16} fill="#ffd23a" />}
                  <Bar x={b0} y={200} n={6} u={bu} c={RASP} h={90} num="6" p={pr(t, w('two') - 0.2, w('two') + 0.2, eo)} />
                  <Bar x={b0} y={308} n={3} u={bu} c={COB} h={90} num="3" p={pr(t, w('shorter') - 0.1, w('shorter') + 0.2, eo)} />
                  <Bar x={mix(b0 + 3.7 * bu, b0 + 3 * bu, pr(t, w('together') - 0.1, w('together') + 0.3, eo))} y={308} n={4} u={bu} c={COB} h={90} num="4" p={pr(t, w('ones') - 0.1, w('ones') + 0.2, eo)} />
                  <Word t={t} a={w('not') - 0.05} b={w('two') - 0.2} x={960} y={230} s={130} c={RASP}>
                    not any 3 sticks
                  </Word>
                </Den>
              );
            },
          },
          {
            a: w('And') - 0.1,
            x: 960,
            y: 600,
            c: '#a86f45',
            el: () => {
              const out = pr(t, w('here') - 0.2, w('is') + 0.25, back),
                v = fly(t, [[w('And'), 960, 640, 1.2], [w('muddy'), 960, 620, 1.3], [w('proud') + 0.5, 960, 600, 1.42]]);
              return (
                <g>
                  <Place id="burrow" v={v} d={1}>
                    <Rays x={960} y={640} n={16} r={1500} c="#fff6d8" o={0.45 * pr(t, w('very'), w('proud'))} a={t * 10} />
                    <ellipse cx={960} cy={940} rx={560} ry={150} fill="#8d5836" stroke="#6b3d22" strokeWidth={8} />
                    <clipPath id="hole">
                      <path d="M-100 -100H2020V940H1520A560 150 0 0 1 400 940H-100Z" />
                    </clipPath>
                    <g clipPath="url(#hole)">
                      <DogFront t={t} x={960} y={mix(1560, 1050, out)} u={900} mud={1} feel={t > w('very') - 0.1 ? 'smug' : 'keen'} eL={kf(t, [[w('here'), 60], [w('dog') + 0.3, 4], [w('very'), 4], [w('proud'), 26]])} eR={kf(t, [[w('here'), 60], [w('dog') + 0.3, 4], [w('very'), 4], [w('proud'), 26]])} tilt={sn(t, 2) * 3} />
                    </g>
                    {t < w('dog') + 0.5 && <Dirt t={t} x={760} y={900} n={18} v={900} s={1.5} />}
                    {t < w('dog') + 0.5 && <Dirt t={t + 9} x={1160} y={900} n={18} v={900} s={1.5} dir={1} />}
                  </Place>
                  <Word t={t} a={w('muddy') - 0.05} b={w('very')} x={960} y={150} s={150} c="#a8501c">
                    muddy
                  </Word>
                  <Word t={t} a={w('very') - 0.05} x={960} y={150} s={150} c={RASP}>
                    very proud
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('At') - 0.1,
            x: 960,
            y: 560,
            c: '#a86f45',
            el: () => (
              <g>
                <Dig t={t} z={fly(t, [[w('At'), 700, 600, 1.2], [w('tunnel'), 1000, 610, 1.24], [w('poles') + 0.6, 1140, 620, 1.42]])} d={kf(t, [[w('tunnel') - 0.2, 2], [w('found') - 0.15, 2.2]])} busy={t > w('tunnel') - 0.2 && t < w('found') - 0.1 ? 1 : 0} feel={found > 0 ? 'joy' : 'keen'} ear={found > 0 ? 55 + sn(t, 0.5) * 16 : undefined} />
                {found > 0 && (
                  <g>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Spark key={i} x={1050 + i * 130} y={380 + (i % 2) * 330} r={60 * Math.abs(sn(t, 1.1, i * 0.21))} c="#fff" />
                    ))}
                  </g>
                )}
                <Word t={t} a={w('tent') - 0.05} x={960} y={170} s={180} c={RASP}>
                  tent poles!
                </Word>
              </g>
            ),
          },
          {
            a: end,
            x: 960,
            y: 700,
            c: '#ff9dbd',
            el: () => {
              const v = fly(t, [[end, 960, 700, 1.1], [end + 2.4, 960, 720, 1.24]]),
                see = t > end + 0.9;
              return (
                <Den t={t} v={v} rain={1}>
                  <Glow x={960} y={900} r={520} c="#fff3c4" o={0.7} />
                  <Kid t={t} id="sit" x={520} y={1040} u={290} mood={see ? 'joy' : 'smile'} lx={0.8} ly={0.5} />
                  <Kid t={t} id="squeeze" x={1430} y={1044} u={290} mood={see ? 'shock' : 'smile'} lx={-0.8} ly={0.5} />
                  <Cushion x={970} y={1000} s={1.05} />
                  <DogFront t={t} x={970} y={950} u={520} mud={1} feel="smug" eL={22 + sn(t, 0.8) * 6} eR={22 + sn(t, 0.8) * 6} />
                  <Poles t={t} x={970} y={1024} u={330 * popIn(t, end + 0.35)} a={-2} shine={1} />
                </Den>
              );
            },
          },
        ]}
      />
      <Remember t={t} a={card} />
    </g>
  );
};
