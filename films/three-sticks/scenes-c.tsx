// Lines 10 to 14
import React from 'react';
import {Cross, Glow, Place, Poof, Rays, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, sn, wd, type P} from '@kit';
import {BX, Bar, Big, COB, Dirt, Dog, DogFlat, DogFront, GY, Hamper, INK, Kid, Meadow, NoDog, PY, Paint, Poles, RASP, Span, Stick, U, apex, popIn, tip} from './cast';
import {A, Cuts, D, Field, Ink, Word, left} from './stage';
import {Carrier} from './scenes-a';

type S = React.FC<{t: number}>;
const B: P = [A[0] + 6 * D, A[1]],
  [cx6, cy6] = apex(3, 4, 6),
  C: P = [A[0] + cx6 * D, A[1] - cy6 * D],
  DEG = 180 / Math.PI;

/* ---------------------------------------------------------------- 10: the rule */
export const Pencil: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 35, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 0L-17 -46H17Z" fill="#f6d5a4" />
    <path d="M0 0L-6 -16H6Z" fill={INK} />
    <rect x={-17} y={-260} width={34} height={214} fill="#ffc531" />
    <path d="M-6 -46V-260M6 -46V-260" strokeWidth={2.5} />
    <rect x={-17} y={-282} width={34} height={24} fill="#c5ccd9" />
    <rect x={-17} y={-312} width={34} height={32} rx={9} fill="#ff8fb4" />
  </g>
);
/** a pair of scales: the raspberry side alone against the two cobalt ones */
const Scales: React.FC<{t: number; x: number; y: number; s: number; one: number; two: [number, number]; q: number; tick: number}> = ({t, x, y, s, one, two, q, tick}) => {
  const a = q * 15 + sn(t, 1.9, one * 0.2) * 1.2,
    r = 250,
    ex = Math.cos(a / DEG) * r,
    ey = Math.sin(a / DEG) * r;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={410} rx={190} ry={20} fill="#2c4a2a" opacity=".25" />
      <path d="M-120 410Q-110 370 -20 360V0H20V360Q110 370 120 410Z" fill="#ffcf4a" stroke={INK} strokeWidth={7} />
      <path d={`M${-ex} ${-ey}L${ex} ${ey}`} stroke={INK} strokeWidth={32} />
      <path d={`M${-ex} ${-ey}L${ex} ${ey}`} stroke="#ffcf4a" strokeWidth={18} />
      <circle r={24} fill="#fff" stroke={INK} strokeWidth={7} />
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * ex} ${d * ey})`}>
          <path d="M0 0L-104 150M0 0L104 150" stroke={INK} strokeWidth={5} />
          {d < 0 ? (
            <g>
              <rect x={-54} y={52} width={108} height={98} rx={16} fill={RASP} stroke={INK} strokeWidth={6} />
              <Big x={0} y={102} s={78} c={RASP}>
                {String(one)}
              </Big>
            </g>
          ) : (
            two.map((n, i) => (
              <g key={i} transform={`translate(${i ? 48 : -48} 0)`}>
                <rect x={-44} y={64} width={88} height={86} rx={14} fill={COB} stroke={INK} strokeWidth={6} />
                <Big x={0} y={108} s={64} c={COB}>
                  {String(n)}
                </Big>
              </g>
            ))
          )}
          <path d="M-122 150H122Q104 204 0 206Q-104 204 -122 150Z" fill="#fff4d0" stroke={INK} strokeWidth={7} />
        </g>
      ))}
      {tick > 0 && (
        <g transform={`translate(0 ${-120}) scale(${tick})`}>
          <circle r={66} fill="#2fa84f" stroke="#fff" strokeWidth={12} />
          <path d="M-30 2L-8 26L32 -24" stroke="#fff" strokeWidth={17} fill="none" />
        </g>
      )}
    </g>
  );
};
export const S10: S = ({t}) => {
  const w = (x: string, n?: number) => wd(10, x, n),
    d0 = w('here') - 0.3,
    dr = (a: number) => cl((t - d0 - a) / 0.42),
    p = [dr(0), dr(0.42), dr(0.84)],
    q = pr(t, w('added') - 0.1, w('together') + 0.45, eio),
    a1 = Math.atan2(A[1] - C[1], C[0] - A[0]) * DEG * (1 - q),
    a2 = Math.atan2(C[1] - B[1], B[0] - C[0]) * DEG * (1 - q),
    yb = A[1] + 92 * q,
    s1: P = [A[0], yb],
    e1 = tip(s1[0], s1[1], 3, D, a1),
    s2: P = q > 0 ? [mix(C[0], A[0] + 3 * D, q), mix(C[1], yb, q)] : C,
    e2 = tip(s2[0], s2[1], 4, D, a2),
    over = popIn(t, w('longer') - 0.05, 0.35),
    pen: P = p[2] >= 1 ? [1700, 420] : p[1] >= 1 ? [mix(C[0], B[0], p[2]), mix(C[1], B[1], p[2])] : p[0] >= 1 ? [mix(A[0], C[0], p[1]), mix(A[1], C[1], p[1])] : [mix(B[0], A[0], p[0]), A[1]],
    two = t > w('two');
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="10"
        list={[
          {
            a: 0,
            el: () => {
              const v = fly(t, [[w('So') - 0.7, 900, 640, 1.3], [w('rule'), 960, 580, 1.08], [w('added'), 960, 600, 1.1], [w('longest'), 1010, 620, 1.14]]);
              return (
                <g>
                  <Place id="desk" v={v} d={1}>
                    {q <= 0.02 && p[2] >= 1 && <path d={`M${A}L${B}L${C}Z`} fill="#ffe9a8" opacity=".75" />}
                    {q >= 1 && <rect x={B[0]} y={yb - 40} width={D * cl(over) + 14} height={80} rx={14} fill="#ffd23a" />}
                    <Ink flat={q > 0} a={B} b={A} p={p[0]} c={t > w('longest') - 0.05 || q > 0 ? RASP : INK} w={t > w('longest') - 0.05 && t < w('longest') + 0.5 ? 40 : 30} />
                    {p[1] > 0 && <Ink flat={q > 0} a={s1} b={q > 0 ? e1 : C} p={p[1]} c={two ? COB : INK} w={two ? 30 : 22} />}
                    {p[2] > 0 && <Ink flat={q > 0} a={s2} b={q > 0 ? e2 : B} p={p[2]} c={two ? COB : INK} w={two ? 30 : 22} />}
                    {q >= 1 && (
                      <g>
                        <circle cx={A[0] + 3 * D} cy={yb} r={12} fill="#ffd23a" stroke={INK} strokeWidth={4} />
                        <path d={`M${B[0]} ${A[1] - 60}V${yb + 60}`} stroke={INK} strokeWidth={5} strokeDasharray="14 11" />
                      </g>
                    )}
                    {p[2] < 1 && <Pencil x={pen[0]} y={pen[1]} a={28 + sn(t, 0.25) * 5} />}
                    {p[2] >= 1 && <Pencil x={1690} y={330} a={64} s={0.9} />}
                    <DogFront t={t} x={1660} y={740} u={360} feel={q > 0.5 ? 'keen' : 'calm'} lx={-0.8} ly={0.4} eL={q * 16} eR={q * 16} />
                  </Place>
                  <Word t={t} a={w('rule')} b={w('two') - 0.1} x={960} y={200} s={150} c="#e8600a">
                    the rule
                  </Word>
                  <Word t={t} a={w('two') + 0.05} b={w('must')} x={960} y={200} s={130} c={COB}>
                    two shorter sides
                  </Word>
                  <Word t={t} a={w('longer') - 0.05} x={760} y={200} s={130} c={COB}>
                    longer than
                  </Word>
                  <Word t={t} a={w('longest') - 0.05} x={760} y={360} s={120} c={RASP}>
                    longest side
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('That') - 0.08,
            x: 960,
            y: 560,
            c: '#ffb98a',
            el: () => {
              const v = fly(t, [[w('That'), 960, 560, 1.03], [w('inequality') + 0.8, 960, 560, 1.1]]),
                X = mix(-1050, 0, pr(t, w('That') - 0.1, w('triangle') + 0.35, eo)),
                go = 1 - pr(t, w('triangle') - 0.1, w('triangle') + 0.35),
                roll = X * 0.55,
                p2 = popIn(t, w('inequality') - 0.1, 0.4);
              return (
                <Place id="peaks" v={v} d={1}>
                  <g transform={`translate(${X} 0)`}>
                    <path d="M1330 850Q1450 870 1530 760" stroke={INK} strokeWidth={13} fill="none" />
                    <path d="M1330 850Q1450 870 1530 760" stroke="#f6e3b4" strokeWidth={7} fill="none" />
                    <Dog t={t} x={1590} y={990} u={430} go={go} feel={go > 0.05 ? 'keen' : 'joy'} />
                    <g stroke={INK} strokeWidth={8} strokeLinejoin="round">
                      <rect x={450} y={790} width={900} height={84} rx={14} fill="url(#gStick)" />
                      <path d="M620 790V640M1190 790V640" strokeWidth={26} />
                      {[640, 1160].map((q0) => (
                        <g key={q0} transform={`translate(${q0} 910) rotate(${roll})`}>
                          <circle r={82} fill="#c98d50" />
                          <circle r={56} fill="#ffe2b0" />
                          <path d="M-56 0H56M0 -56V56" />
                          <circle r={14} fill={RASP} />
                        </g>
                      ))}
                      <rect x={330} y={240} width={1140} height={430} rx={34} fill="#fffaf0" strokeWidth={10} />
                    </g>
                    <Big x={900} y={360} s={150} c={RASP}>
                      TRIANGLE
                    </Big>
                    <g transform={`translate(900 540) scale(${p2})`}>
                      <Big x={0} y={0} s={140} c={COB}>
                        INEQUALITY
                      </Big>
                    </g>
                  </g>
                  <Kid t={t} id="show" x={205} y={1050} u={270} mood="joy" lx={0.6} ly={-0.2} />
                </Place>
              );
            },
          },
          {
            a: w('Check') - 0.1,
            x: 960,
            y: 560,
            c: '#ffcf4a',
            el: () => {
              const v = fly(t, [[w('Check'), 960, 560, 1.04], [w('longest', 2), 960, 540, 1.08], [w('all') + 0.6, 960, 560, 1.03]]),
                m = popIn(t, w('longest', 2), 0.45),
                o = popIn(t, w('have'), 0.45);
              return (
                <Place id="peaks" v={v} d={1}>
                  <Scales t={t} x={288} y={704} s={0.6} one={3} two={[4, 6]} q={o} tick={popIn(t, w('checked') + 0.1)} />
                  <Scales t={t} x={1632} y={704} s={0.6} one={4} two={[3, 6]} q={o} tick={popIn(t, w('them') + 0.05)} />
                  <Scales t={t} x={960} y={490} s={1.18} one={6} two={[3, 4]} q={m} tick={popIn(t, w('longest', 2) + 0.35)} />
                  <Word t={t} a={w('longest', 2)} x={960} y={150} s={120} c={RASP}>
                    check the longest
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

/* ---------------------------------------------------------------- 11: ten dogs */
export const S11: S = ({t}) => {
  const w = (x: string, n?: number) => wd(11, x, n),
    vx = kf(t, [[w('Back') - 0.5, -1330], [w('Veer'), -420], [w('delighted') + 0.1, 40]], eio),
    here = t > w('delighted') + 0.1,
    ang = kf(t, [[w('But') - 0.3, 62], [w('three') - 0.1, 62], [w('still') + 0.1, 0]]),
    G0 = left(0, 10) + 3 * U,
    slot = kf(t, [[w('they'), -1.35], [w('only') + 0.15, 0], [w('have'), 0], [w('have') + 0.3, 1], [w('one') + 0.15, 1], [w('one') + 0.5, 2]]),
    lying = t > w('only') + 0.1;
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="11"
        list={[
          {
            a: 0,
            el: () => {
              const v = fly(t, [[w('Back') - 0.6, 760, 720, 1.32], [w('delighted'), 740, 700, 1.24], [w('But'), 760, 700, 1.3]]);
              return (
                <g>
                  <Field
                    t={t}
                    v={v}
                    small={t > w('delighted') ? 'wow' : 'keen'}
                    big={t > w('delighted') ? 'one' : 'sleep'}
                                        front={
                      <>
                        <Carrier t={here ? w('delighted') + 0.1 : t} x={vx + 60} y={1046} u={U} n={10} ang={0} back={0.055} mood={here ? 'joy' : 'smile'} />
                        <Kid t={t} id={t > w('Veer') + 0.2 ? 'gasp' : 'think'} x={1190} y={1052} u={U} mood={t > w('Veer') + 0.2 ? 'shock' : 'hmm'} lx={-0.8} ly={-0.1} flip={t <= w('Veer') + 0.2} />
                        <DogFront t={t} x={1390} y={1066} u={U * 1.1} feel="wow" lx={-1} ly={-0.6} eL={popIn(t, w('Veer')) * 40} eR={popIn(t, w('Veer')) * 40} />
                      </>
                    }
                  />
                  <Word t={t} a={w('ten')} x={960} y={200} s={190} c="#e8600a">
                    10 dogs!
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('But') - 0.1,
            x: 960,
            y: 800,
            c: '#c98d50',
            el: () => {
              const v = fly(t, [[w('But'), 715, 720, 1.3], [w('seven'), 715, 700, 1.32]]);
              return (
                <g>
                  <Field
                    t={t}
                    v={v}
                    n={10}
                    aL={ang + sn(t, 0.5) * cl(ang / 30) * 2}
                    aR={ang * 0.9 - sn(t, 0.5) * cl(ang / 30) * 2}
                    small={ang > 5 ? 'keen' : 'worry'}
                    big="calm"
                    ink={t > w('three')}
                    behind={
                      <>
                        <Kid t={t} id="show" x={300} y={945} u={U} mood="talk" lx={0.4} ly={0.2} />
                        <Kid t={t} id="shrug" x={960} y={950} u={U} mood="worry" lx={-0.5} ly={0.4} />
                      </>
                    }
                  />
                  <Word t={t} a={w('three') - 0.05} x={960} y={170} s={150} c={COB}>
                    3 + 4 = 7
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('Now') + 0.45,
            el: () => {
              const v = fly(t, [[w('Now') + 0.3, 650, 800, 1.7], [w('three', 2), 620, 815, 1.95], [w('one') + 0.7, 625, 815, 2.05]]);
              return (
                <Field
                  t={t}
                  v={v}
                  n={10}
                  small={lying ? 'wow' : 'worry'}
                  big="calm"
                  behind={
                    <>
                      <Kid t={t} id="show" x={300} y={945} u={U} mood="hmm" lx={0.5} ly={0.6} />
                      <Kid t={t} id="shrug" x={930} y={950} u={U} mood="worry" lx={-0.6} ly={0.7} />
                    </>
                  }
                  front={
                    <>
                      <Span x0={G0} x1={G0 + 3 * U} y={PY - 88} c="#e8600a" p={pr(t, w('gap') - 0.05, w('three', 2) + 0.1, back)} label="3 dogs" s={56} />
                      {t > w('three', 2) && [0, 1, 2].map((i) => (Math.abs(slot - i) > 0.5 ? <NoDog key={i} x={G0 + i * U} y={GY - 30} u={U} o={popIn(t, w('three', 2) + i * 0.12) * (0.75 + 0.25 * sn(t, 0.8, i * 0.3))} /> : null))}
                      {t > w('they') - 0.1 && (lying ? <DogFlat t={t} x={G0 + slot * U} y={GY - 28} u={U} feel="shy" k={1 - Math.abs(Math.sin(slot * Math.PI)) * 0.12} /> : <Dog t={t} x={G0 + (slot + 0.5) * U} y={GY - 28 - U * 0.17 * cl(-slot * 3)} u={U} go={1} feel="keen" shade={false} />)}
                    </>
                  }
                />
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ---------------------------------------------------------------- 12: the only idea he has ever had */
export const S12: S = ({t}) => {
  const w = (x: string, n?: number) => wd(12, x, n),
    off = pr(t, w('longer') - 0.1, w('stick') + 0.5, ei),
    v = knock(
      fly(t, [[w('They') - 0.6, 760, 720, 1.36], [w('shorter') - 0.2, 800, 740, 1.42], [w('giant') + 0.2, 900, 800, 1.72], [w('saw'), 860, 770, 1.6]]),
      t,
      w('They', 2),
      10,
    ),
    back8 = pr(t, w('stick'), w('They', 2) + 0.1, eo),
    saw = popIn(t, w('nobody') - 0.05) * (t > w('saw') + 0.35 ? 0 : 1),
    N = 9,
    M = 6;
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="12"
        list={[
          {
            a: 0,
            el: () => (
              <g>
                <Field
                  t={t}
                  v={v}
                  rig={false}
                  behind={
                    <>
                      <Kid t={t} id="think" x={720} y={940} u={U} mood={saw > 0 ? 'hmm' : 'calm'} lx={0.5} ly={saw > 0 ? 0 : 0.5} />
                      <Kid t={t} id="sure" x={470} y={945} u={U} mood="worry" lx={0.6} ly={0.6} />
                      <g opacity={cl(back8 * 4)} transform={`translate(0 ${(1 - back8) * -160})`}>
                        <Stick t={t} x={left()} y={GY - 16} n={8} u={U} ang={0} kind="giant" feel={t > w('saw') - 0.1 ? 'wow' : t > w('giant') - 0.15 ? 'one' : 'sleep'} />
                      </g>
                    </>
                  }
                  front={
                    <>
                      {off < 1 && (
                        <g transform={`translate(0 ${off * 330}) scale(1 ${1 + off * 0.5})`}>
                          <Stick t={t} x={30} y={(GY - 16) / (1 + off * 0.5)} n={10} u={U} ang={-off * 5} kind="giant" feel="wow" />
                        </g>
                      )}
                      <DogFront t={t} x={1210} y={1062} u={U * 1.1} feel={t > w('nobody') ? 'keen' : 'calm'} lx={-0.8} ly={-0.3} />
                      {saw > 0 && (
                        <g transform={`translate(${960 + sn(t, 0.6) * 26} 810) rotate(${-12 + sn(t, 1.7) * 2}) scale(${saw})`} fill="#fff" fillOpacity=".55" stroke={INK} strokeWidth={6} strokeDasharray="17 11" strokeLinejoin="round">
                          <path d="M-190 -34L120 -62V40L104 52L88 38L72 52L56 38L40 52L24 38L8 52L-8 38L-24 50L-40 34L-56 46L-72 30L-88 42L-104 26L-120 38L-136 22L-152 32L-190 10Z" />
                          <path d="M120 -66Q214 -80 226 -10Q214 62 120 46ZM156 -30Q190 -34 194 -8Q190 22 156 18Z" fillRule="evenodd" />
                        </g>
                      )}
                      <Poof t={t} a={w('saw') + 0.32} x={960} y={810} r={26} />
                    </>
                  }
                />
                {t > w('longer') - 0.1 && <Cross t={t} a={w('longer')} b={w('They', 2)} x={960} y={300} s={90} />}
                <Word t={t} a={w('longer')} b={w('They', 2)} x={960} y={150} s={130} c={COB}>
                  longer stick
                </Word>
                <Word t={t} a={w('shorter') - 0.05} b={w('nobody')} x={960} y={150} s={140} c={RASP}>
                  shorter giant
                </Word>
                <Word t={t} a={w('saw') - 0.05} x={960} y={150} s={140} c={RASP}>
                  no saw
                </Word>
              </g>
            ),
          },
          {
            a: w('But') - 0.08,
            x: 960,
            y: 640,
            el: () => {
              const vv = fly(t, [[w('But'), 960, 560, 1.05], [w('idea') + 0.6, 960, 440, 1.45]]),
                e = popIn(t, w('dog') - 0.05, 0.5),
                on = popIn(t, w('idea') - 0.1, 0.35);
              return (
                <Meadow t={t} v={vv} blur>
                  <Glow x={960} y={250} r={560} c="#fff3a0" o={0.95 * cl(on)} />
                  {on > 0 && <Rays x={960} y={280} n={16} r={1600} c="#fffbe0" o={0.5 * cl(on)} a={t * 16} />}
                  <DogFront t={t} x={960} y={1150} u={1150} feel={on > 0 ? 'wow' : 'calm'} eL={e * 24} eR={e * 98} lx={on > 0 ? 0.1 : sn(t, 1.5) * 0.7} ly={on > 0 ? -0.7 : -0.2} tilt={-6 * e} />
                  <g transform={`translate(960 200) scale(${on * 1.35})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
                    <path d="M-34 60Q-36 26 -58 2A74 74 0 1 1 58 2Q36 26 34 60Z" fill="#ffe34d" />
                    <path d="M-16 56L-20 4L0 22L20 4L16 56" fill="none" stroke="#e8890a" />
                    <rect x={-34} y={60} width={68} height={42} rx={12} fill="#c5ccd9" />
                    <path d="M-32 80H32" />
                  </g>
                </Meadow>
              );
            },
          },
          {
            a: w('It') - 0.12,
            x: 960,
            y: 460,
            c: '#e6ae7c',
            el: () => {
              const z = Math.exp(kf(t, [[w('It'), Math.log(3.2)], [w('only'), Math.log(3)], [w('ever'), Math.log(1.0)], [w('had') + 0.6, Math.log(0.86)]])),
                cw = 250,
                ch = 196;
              return (
                <g>
                  <Place id="burrow" v={fly(t, [[w('It'), 960, 560, 1.4], [w('had'), 960, 540, 1.04]])} d={1} />
                  <defs>
                    <g id="onlyidea">
                      <rect x={-108} y={-80} width={216} height={160} rx={8} fill="#e8b34a" stroke={INK} strokeWidth={4} />
                      <rect x={-92} y={-64} width={184} height={128} fill="#bfe6f5" stroke={INK} strokeWidth={3} />
                      <path d="M-92 24Q0 10 92 24V64H-92Z" fill="#a3c34c" />
                      <path d="M28 34q26 -30 56 0z" fill="#8a5530" />
                      <g transform="translate(-12 38)">
                        <Dirt t={t} x={26} y={-6} n={9} v={150} s={0.32} />
                        <Dog t={t} x={0} y={0} u={150} dig={1} nod={0.7} feel="joy" shade={false} />
                      </g>
                    </g>
                  </defs>
                  <g transform={`translate(960 540) scale(${z})`}>
                    {[...Array(N * M)].map((_, i) => {
                      const c = (i % N) - 4,
                        r = Math.floor(i / N) - 2,
                        X = c * cw,
                        Y = r * ch;
                      return Math.abs(X) < 960 / z + 130 && Math.abs(Y) < 540 / z + 110 ? <use key={i} href="#onlyidea" x={X} y={Y} /> : null;
                    })}
                  </g>
                  <Word t={t} a={w('idea', 2)} x={960} y={540} s={170} c="#a8501c">
                    his only idea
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

/* ---------------------------------------------------------------- 13: one dog of the giant disappears */
export const UB = 430; // one dog in the close-up under the ground
/** the hill from the side, close: a tunnel `d` dogs long, and the poles always 2.2 dogs in */
export const Dig: React.FC<{t: number; z: any; d: number; busy: number; ear?: number; feel?: any; label?: number; hard?: number}> = ({t, z, d, busy, ear, feel = 'joy', label = 0, hard = 0}) => {
  const x0 = 262,
    y = 742,
    h = 236,
    X = x0 + d * UB;
  return (
    <Place id="burrow" v={z} d={1}>
      <clipPath id="under">
        <path d="M-20 1140V790L60 762L100 728L200 664L300 604L380 566L440 526L500 476L600 402L800 330L1940 200V1140Z" />
      </clipPath>
      <g clipPath="url(#under)">
        <path d={`M-40 ${y - h}H${X - 80}Q${X} ${y - h} ${X} ${y - h / 2}Q${X} ${y} ${X - 80} ${y}H-40Z`} fill="#8d5836" stroke="#6b3d22" strokeWidth={8} />
        <path d={`M-40 ${y - 14}H${X - 70}`} stroke="#a86f45" strokeWidth={22} strokeLinecap="round" />
      </g>
      <Glow x={x0 + 2.85 * UB} y={y - 100} r={300} c="#fff3c4" o={0.6} />
      <Poles t={t} x={x0 + 2.87 * UB} y={y - 78} u={UB} a={-3} shine={1} />
      <Dog t={t} x={X - 0.45 * UB} y={y - 6} u={UB} dig={busy} nod={mix(0.2, 0.5, busy)} feel={feel} ear={ear} mud={1} lx={0.8} ly={hard ? 0.4 : 0.2} />
      {busy > 0.3 && <Dirt t={t} x={X - 40} y={y - 40} n={30} v={820} s={1.2} />}
      {label > 0 && <Span x0={x0 + (d > 1.5 ? UB : 0)} x1={X} y={y + 34} c="#e8600a" p={label} label="1 dog" s={74} below />}
    </Place>
  );
};
/** Veer pushes the hamper, and the hamper pushes the giant */
export const Pusher: React.FC<{t: number; s: number; on: number; mood?: any}> = ({t, s, on, mood = 'worry'}) => (
  <g>
    <Kid t={t} id="push" x={left(s) - U - 128} y={GY + 6} u={U} mood={mood} a={on * (3 + sn(t, 0.23) * 1.4)} lx={0.2} />
    <Hamper x={left(s) - 2} y={GY + 8} u={U} />
  </g>
);
/** how much is outside, how much is in the hill */
export const Count: React.FC<{s: number; p?: number; y?: number}> = ({s, p = 1, y = PY - 92}) => {
  const n = 8 - s,
    whole = Math.abs(n - Math.round(n)) < 0.03;
  return (
    <g>
      <Span x0={left(s)} x1={BX} y={y} c={RASP} p={p} label={String(Math.round(n))} s={whole ? 112 : 92} />
      {s > 0.35 && <Span x0={BX} x1={BX + s * U} y={GY + 26} c="#8a5530" p={cl(p)} label={whole ? `${Math.round(s)} in the hill` : ' '} s={40} below />}
    </g>
  );
};
export const S13: S = ({t}) => {
  const w = (x: string, n?: number) => wd(13, x, n),
    d = kf(t, [[w('digs') - 0.2, 0.12], [w('digs'), 0.12], [w('bank') + 0.1, 1]], (x) => x),
    s = kf(t, [[w('one') - 0.1, 0], [w('one') + 0.35, 0.35], [w('giant') - 0.1, 0.4], [w('disappears') + 0.35, 1]]),
    eq = pr(t, w('Exactly') - 0.1, w('equal') + 0.15, back),
    up = pr(t, w('Exactly'), w('equal') + 0.1, eo);
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="13"
        list={[
          {
            a: 0,
            el: () => {
              const z = fly(t, [[w('He') - 0.6, 760, 560, 1.3], [w('straight'), 860, 580, 1.12], [w('bank') + 0.6, 960, 580, 1.05]]);
              return <Dig t={t} z={z} d={d} busy={1 - pr(t, w('bank') + 0.1, w('bank') + 0.35)} label={popIn(t, w('bank') + 0.1)} />;
            },
          },
          {
            a: w('They') - 0.05,
            x: 700,
            y: 700,
            c: '#a86f45',
            el: () => {
              const v = fly(t, [[w('They'), 800, 650, 1.14], [w('disappears'), 800, 650, 1.1], [w('equal'), 800, 630, 1.1], [w('enough') + 0.6, 810, 625, 1.13]]);
              return (
                <g>
                  <Field
                    t={t}
                    v={v}
                    s={s}
                    dug={1}
                    cut={1}
                    ink={t > w('Three') - 0.1}
                    small={t > w('equal') ? 'joy' : 'keen'}
                    big={s > 0.05 && s < 1 ? 'wow' : 'calm'}
                    behind={
                      <>
                        <Kid t={t} id={up > 0 ? 'cheer' : 'think'} x={t < w('Three') - 0.1 ? 1010 : 1490} y={t < w('Three') - 0.1 ? 945 : 815} u={U} up={up * 235 + sn(t, 1.2) * 5 * up} mood={up > 0 ? 'joy' : 'smile'} ly={0.3} />
                        <Pusher t={t} s={s} on={s > 0 && s < 1 ? 1 : 0} mood={s >= 1 ? 'joy' : 'worry'} />
                      </>
                    }
                    front={
                      <>
                        {t < w('Three') - 0.1 && <Count s={s} p={popIn(t, w('push'), 0.4)} />}
                        {t >= w('Three') - 0.1 && (
                          <g>
                            <Bar x={left(1)} y={mix(470, 497, eq)} n={7} u={U} c={RASP} h={74} num="7" p={pr(t, w('Three') - 0.1, w('Three') + 0.3, eo)} />
                            <Bar x={left(1)} y={mix(616, 579, eq)} n={3} u={U} c={COB} h={74} num="3" p={pr(t, w('Three'), w('Three') + 0.3, eo)} />
                            <Bar x={left(1) + 3 * U} y={mix(616, 579, eq)} n={4} u={U} c={COB} h={74} num="4" p={pr(t, w('four'), w('four') + 0.3, eo)} />
                            {eq > 0.5 && <path d={`M${left(1)} 434V644M${BX} 434V644`} stroke="#e8600a" strokeWidth={6} strokeDasharray="13 9" />}
                          </g>
                        )}
                        <Dog t={t} x={1110} y={1072} u={U * 1.1} flip feel={up > 0 ? 'wow' : 'smug'} mud={1} lx={0.6} ly={up > 0 ? -0.9 : 0} />
                      </>
                    }
                  />
                  <Word t={t} a={w('seven') - 0.05} b={w('Three')} x={960} y={170} s={150} c={RASP}>
                    7 left
                  </Word>
                  <Word t={t} a={w('Exactly') + 0.05} b={w('Is') - 0.05} x={700} y={190} s={150} c="#e8600a">
                    equal!
                  </Word>
                  <Word t={t} a={w('Is')} x={700} y={190} s={150} c="#e8600a">
                    enough?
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

/* ---------------------------------------------------------------- 14: flat */
export const S14: S = ({t}) => {
  const w = (x: string, n?: number) => wd(14, x, n),
    ang = kf(t, [[w('The') - 0.4, 52], [w('sticks'), 52], [w('in'), 38], [w('lower') - 0.1, 38], [w('and'), 22], [w('lower', 2) - 0.1, 22], [w('until') - 0.2, 9], [w('meet') + 0.05, 0]]),
    mx = left(1) + 3 * U,
    met = t > w('meet') + 0.05,
    fall = pr(t, w('That') - 0.1, w('not') + 0.25, eo),
    L = left(1);
  return (
    <g>
      <Paint />
      <Cuts
        t={t}
        id="14"
        list={[
          {
            a: 0,
            el: () => {
              const v = fly(t, [[w('The') - 0.4, 880, 740, 1.4], [w('lower'), 850, 780, 1.55], [w('meet'), mx + 20, 805, 1.86], [w('grass') + 0.4, mx + 20, 800, 1.8]]);
              return (
                <g>
                  <Field
                    t={t}
                    v={v}
                    s={1}
                    dug={1}
                    aL={ang}
                    aR={ang}
                    small={met ? 'joy' : 'keen'}
                    big={met ? 'one' : 'sleep'}
                    behind={
                      <>
                        <Kid t={t} id="gasp" x={745} y={945} u={U} mood={met ? 'hmm' : 'joy'} lx={0.6} ly={0.6} />
                        <Kid t={t} id="sure" x={885} y={950} u={U} mood={met ? 'worry' : 'joy'} lx={-0.6} ly={0.7} />
                      </>
                    }
                    front={
                      met ? (
                        <g>
                          <Glow x={mx} y={PY} r={90} c="#fff" o={1 - pr(t, w('meet'), w('flat') + 0.4)} />
                          <path d="M0 14C-44 -18 -22 -48 0 -24C22 -48 44 -18 0 14Z" transform={`translate(${mx} ${PY - 56 - pr(t, w('meet'), w('grass') + 0.8, eo) * 60}) scale(${popIn(t, w('meet') + 0.05)})`} fill="#ff4f7d" stroke="#fff" strokeWidth={5} opacity={1 - pr(t, w('grass'), w('grass') + 0.6)} />
                        </g>
                      ) : null
                    }
                  />
                  <Word t={t} a={w('flat') - 0.05} x={1370} y={190} s={150} c="#e8600a">
                    flat
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('That') - 0.12,
            el: () => {
              const v = fly(t, [[w('That'), 820, 740, 1.42], [w('triangle') + 0.8, 800, 760, 1.52]]),
                Y = mix(560, PY - 14, fall),
                sag = (1 - fall) * 90;
              return (
                <g>
                  <Field
                    t={t}
                    v={v}
                    s={1}
                    dug={1}
                    small="worry"
                    behind={
                      <>
                        <Kid t={t} id="kneel" x={320} y={955} u={U} mood="hmm" ly={0.5} />
                        <Kid t={t} id="shrug" x={1010} y={950} u={U} mood="worry" lx={-0.4} ly={0.6} />
                      </>
                    }
                    front={
                      <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
                        <path
                          d={`M${L - 26} ${mix(Y - 30, GY + 20, fall)}C${L + 60} ${Y - sag * 0.5 - 4} ${L + 200} ${Y - sag + sn(t, 0.9) * 9 * (1 - fall)} ${mx - 60} ${Y - sag * 0.7}S${BX - 120} ${Y - sag * 0.6} ${BX - 4} ${mix(Y - 20, GY + 18, fall)}C${BX - 140} ${mix(Y + 70, GY + 34, fall)} ${L + 140} ${mix(Y + 60, GY + 36, fall)} ${L - 26} ${mix(Y - 30, GY + 20, fall)}Z`}
                          fill="url(#gCloth)"
                        />
                        {[0.15, 0.32, 0.5, 0.68, 0.85].map((q) => (
                          <path key={q} d={`M${mix(L, BX, q)} ${mix(Y + 6, PY, fall)}q14 24 4 ${mix(20, 36, fall)}`} stroke="#a3164b" opacity=".5" fill="none" />
                        ))}
                        <DogFront t={t} x={1250} y={1066} u={U * 1.1} feel="shy" lx={-0.9} mud={0.7} eR={-64} />
                      </g>
                    }
                  />
                  <Word t={t} a={w('not') - 0.05} x={960} y={165} s={130} c={RASP}>
                    not a triangle
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('That', 2) - 0.1,
            x: 960,
            y: 640,
            c: '#ffffff',
            el: () => {
              const v = fly(t, [[w('That', 2), 960, 560, 1.06], [w('It'), 960, 560, 1.14]]),
                x0 = 960 - 3.5 * 160,
                p = pr(t, w('is', 2) - 0.1, w('line') + 0.1, eio),
                y = 560;
              return (
                <g>
                  <Place id="desk" v={v} d={1}>
                    <Ink a={[x0, y + 17]} b={[x0 + 7 * 160, y + 17]} p={p} c={RASP} w={24} />
                    <Ink a={[x0, y - 17]} b={[x0 + 3 * 160, y - 17]} p={p} c={COB} w={24} />
                    <Ink a={[x0 + 7 * 160, y - 17]} b={[x0 + 3 * 160, y - 17]} p={p} c={COB} w={24} />
                    {[0, 3, 7].map((q, i) => (
                      <circle key={q} cx={x0 + q * 160} cy={y} r={34 * popIn(t, w('That', 2) + i * 0.12)} fill="#ffd23a" stroke={INK} strokeWidth={7} />
                    ))}
                    <Big x={x0 + 1.5 * 160} y={y - 88} s={100} c={COB} o={p}>
                      3
                    </Big>
                    <Big x={x0 + 5 * 160} y={y - 88} s={100} c={COB} o={p}>
                      4
                    </Big>
                    <Big x={960} y={y + 100} s={100} c={RASP} o={p}>
                      7
                    </Big>
                    {p < 1 && <Pencil x={x0 + p * 7 * 160} y={y} a={26 + sn(t, 0.2) * 6} />}
                    {p >= 1 && <Pencil x={1560} y={880} a={74} />}
                  </Place>
                  <Word t={t} a={w('line') - 0.1} x={960} y={220} s={170} c="#e8600a">
                    a line
                  </Word>
                </g>
              );
            },
          },
          {
            a: w('It') - 0.05,
            x: 960,
            y: 800,
            c: '#ffd98a',
            el: () => {
              const v = fly(t, [[w('It'), 960, 600, 1.04], [w('pancake') + 0.8, 960, 610, 1.15]]),
                slide = pr(t, w('lovely') - 0.2, w('pancake') - 0.1, eo),
                X = mix(-420, 940, slide),
                h = 116,
                nap = t > w('pancake') + 0.25;
              return (
                <g>
                  <Meadow t={t} v={v} blur>
                    <Kid t={t} id="gasp" x={330} y={880} u={240} mood="hmm" lx={0.6} ly={0.6} />
                    <Kid t={t} id="shrug" x={1590} y={890} u={240} mood="smile" lx={-0.6} ly={0.6} />
                    <ellipse cx={960} cy={962} rx={760} ry={34} fill="#2c4a2a" opacity=".25" />
                    <path d={`M230 950Q560 ${790 - h * 0.2} 960 ${800 - h * 0.25}Q1360 ${790 - h * 0.2} 1690 950Z`} fill="url(#gClothIn)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                    <g transform={`translate(${X} 912) rotate(${(1 - slide) * -26})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
                      <path d="M-250 0Q-250 -48 0 -50Q250 -48 250 0Q250 44 0 46Q-250 44 -250 0Z" fill="#e8a64f" />
                      <path d="M-236 -10Q-230 -46 0 -46Q230 -46 236 -10Q180 16 0 14Q-180 16 -236 -10Z" fill="#ffd98a" stroke="none" />
                      <path d="M-40 -48L30 -56L44 -30L-26 -22Z" fill="#fff3a8" strokeWidth={4} transform="translate(120 4)" />
                      {nap ? (
                        <g>
                          <path d="M-110 -14Q-60 -44 0 -26Q60 -44 110 -14Q92 20 44 14Q16 6 0 -4Q-16 6 -44 14Q-92 20 -110 -14Z" fill="#6a4fc0" />
                          <path d="M-72 -8q18 12 36 0M36 -8q18 12 36 0" stroke="#fff" fill="none" strokeWidth={5} strokeLinecap="round" />
                        </g>
                      ) : (
                        [-1, 1].map((d) => (
                          <g key={d}>
                            <circle cx={d * 46} cy={-10} r={19} fill="#fff" />
                            <circle cx={d * 46 + 6} cy={-10} r={9} fill={INK} stroke="none" />
                          </g>
                        ))
                      )}
                      <path d="M-26 22Q0 40 26 22" fill="none" strokeLinecap="round" />
                    </g>
                    <path d={`M230 950Q560 ${772 - h * 0.2} 960 ${778 - h * 0.25}Q1360 ${772 - h * 0.2} 1690 950Q1420 ${850 - h * 0.2} 960 ${842 - h * 0.25}Q500 ${850 - h * 0.2} 230 950Z`} fill="url(#gCloth)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                  </Meadow>
                  {nap &&
                    [0, 1, 2].map((i) => {
                      const q = ((t - w('pancake')) * 0.6 + i * 0.33) % 1;
                      return (
                        <Big key={i} x={1080 + q * 120} y={720 - q * 260} s={46 + q * 44} c="#6a4fc0" o={Math.sin(q * 3.14)}>
                          z
                        </Big>
                      );
                    })}
                  <Word t={t} a={w('pancake') - 0.1} x={960} y={190} s={160} c="#b8620c">
                    pancake tent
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

