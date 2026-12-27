// Lines 0 to 6: the splash, the Nod, the recipe, and the plus sign that spoils it.
import React from 'react';
import {Confetti, GOLD, Glow, L, LE, Poof, Pop, Rays, Sparks, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd} from '@kit';
import {Act, Card, Clock, Feather, Fly, Glass, Grip, INK, Jug, Letter, MANGO, NAVY, Paint, Party35, Pickle, Pot, Pour, RED, Ratio, Sign, Spoon, Steam, at, juice, lin, popIn} from './cast';
import {Air, BehindIsland, Dive, HIT, Lens, Sea, Set, Shots, Wave} from './shots';
type T = {t: number};

/* 0  One sip of mango cooler, and the postman is in the swimming pool ... How can a plus sign do that? */
const T0 = wd(0, 'pool') + 0.05 - HIT; // the moment his feet leave the ground
export const S0: React.FC<T> = ({t}) => {
  const heat = pr(t, wd(0, 'mango'), wd(0, 'and') - 0.05, lin),
    cup = (
      <g>
        <Glass t={t} x={50} y={492} s={1.15} hot={3} plain level={mix(0.95, 0.6, heat)} />
        <Grip id="postask" box={[0, 394, 110, 60]} />
      </g>
    ),
    plus = wd(0, 'plus'),
    caught = t > plus - 0.05,
    sneak = kf(t, [[wd(0, 'Somebody') - 0.2, 2150], [plus - 0.1, 1330]], lin);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s0"
        list={[
          {
            a: 0,
            C: () => {
              const v = fly(t, [[0, 960, 470, 1.12], [1.6, 990, 400, 1.36], [2.4, 1010, 380, 1.42]]);
              return (
                <Set id="lawn_blur" v={v}>
                  <Act t={t} id="postask" x={1060 + (heat > 0.6 ? sn(t, 0.09) * 5 : 0)} y={1560} gh={1300} hot={heat} mood={heat > 0.55 ? 'shock' : t > 1.1 ? 'happy' : 'calm'} lx={-0.5} ly={heat > 0.5 ? -0.3 : 0.3}>
                    {cup}
                    {heat > 0.5 && <Steam t={t} x={486} y={165} d={1} s={2.2} o={cl((heat - 0.5) * 4)} />}
                    {heat > 0.5 && <Steam t={t + 0.3} x={340} y={165} d={-1} s={2.2} o={cl((heat - 0.5) * 4)} />}
                  </Act>
                </Set>
              );
            },
          },
          {
            a: wd(0, 'and') + 0.05,
            how: 'whip',
            C: () => {
              const x = kf(t, [[2.3, 100], [T0 + 0.05, 2150]], lin),
                v = fly(t, [[2.4, 700, 620, 1.35], [T0, 1240, 620, 1.35]]);
              return (
                <Set id="lawn" v={v}>
                  <Party35 t={t} x0={300} x1={1880} y={900} s={0.86} wow />
                  {[0, 1, 2, 3, 4].map((i) => <Poof key={i} t={t} a={2.5 + i * 0.16} x={100 + i * 340} y={1016} r={70} seed={i} c="#fff" />)}
                  <Act t={t} id="postrun" x={x} y={1030 - Math.abs(Math.sin(t * 13)) * 34} gh={640} hot={1} mood="shock" lx={0.6} a={4} shadow>
                    <Steam t={t} x={500} y={230} d={-1} s={1.6} />
                  </Act>
                  <Letter x={x - 330} y={620 + sn(t, 0.6) * 30} s={0.7} a={t * 200} />
                </Set>
              );
            },
          },
          {
            a: T0 - 0.02,
            how: 'cut',
            C: () => <Dive t={t} u={t - T0} v={knock(fly(t, [[T0, 560, 500, 1.02], [T0 + HIT * 0.6, 850, 520, 1.03], [T0 + HIT, 1040, 640, 1.18], [T0 + HIT + 1.2, 1060, 690, 1.4], [6.6, 1080, 700, 1.52]]), t, T0 + HIT, 26)} />,
          },
          {
            a: wd(0, 'Nobody') - 0.1,
            x: 700,
            y: 620,
            c: '#ffd23a',
            C: () => {
              const v = fly(t, [[6.4, 760, 600, 1.12], [7.6, 700, 600, 1.35], [8.6, 760, 600, 1.2], [plus, 1040, 610, 1.34], [wd(0, 'How'), 1120, 640, 1.45], [13.4, 1130, 640, 1.56]]),
                lx = kf(t, [[6.5, 1100], [7.2, 640], [7.9, 760], [8.6, 300]]);
              return (
                <Set id="kitchen_blur" v={v}>
                  <Glow x={700} y={760} r={420} c="#ffffff" o={0.7} />
                  {caught && <Glow x={1330} y={820} r={430} c="#fffbe0" o={popIn(t, plus - 0.05)} />}
                  {caught && <Rays x={1330} y={820} c="#ffffff" o={0.3} a={t * 6} r={700} />}
                  <Glass t={t} x={700} y={980} s={4.2} hot={3} feel={t < plus ? 'scared' : 'calm'} look={t > plus - 0.6 ? 1.3 : -0.6} seed={3} />
                  <Pop t={t} a={wd(0, 'strange')} b={wd(0, 'Somebody') + 0.1} x={720} y={330} s={84} c="#fff">
                    nothing strange
                  </Pop>
                  {t < 9.1 && (
                    <Lens id="l0" x={lx} y={650 + sn(t, 1.3) * 20} r={150}>
                      <rect x={-200} y={-200} width={400} height={400} fill={lx > 560 && lx < 840 ? juice(3) : '#d9f3f0'} />
                      {[...Array(9)].map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 260} cy={(((rnd(i * 3) * 300 - t * 60) % 300) + 300) % 300 - 150} r={8 + rnd(i * 5) * 13} fill="#fff" opacity=".5" />)}
                    </Lens>
                  )}
                  <Sign t={t} x={sneak} y={980} s={1.45 * (caught ? 1 + 0.12 * Math.sin(cl((t - plus) / 0.4) * Math.PI) : 1)} go={caught ? 0 : 1} mood={t > wd(0, 'How') ? 'sly' : caught ? 'shock' : 'sly'} lx={caught ? -0.5 : -1} shrug={popIn(t, wd(0, 'How'))} />
                  <Pop t={t} a={wd(0, 'plus')} b={LE(0) + 1.2} x={1335} y={440} s={112} c={GOLD}>
                    a plus sign?
                  </Pop>
                </Set>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* 1  Go back three hours. It is Grandmother's birthday ... Last time, it was a pickle. */
export const Nodder: React.FC<{t: number; x: number; y: number; gh: number; nod: number; mood?: any; glass?: boolean; hot?: number; ly?: number; lx?: number; level?: number}> = ({t, x, y, gh, nod, mood = 'calm', glass = true, hot = 1, ly = 0, lx = 0, level = 0.9}) => (
  <Act t={t} id="gransip" x={x} y={y} gh={gh} nod={nod} mood={mood} lx={lx} ly={ly} shut={nod > 0.35 ? 1 : 0} seed={2}>
    {glass && <Glass t={t} x={118} y={296} s={1.12} hot={hot} plain level={level} />}
    {glass && <Grip id="gransip" box={[70, 226, 95, 70]} />}
  </Act>
);
export const S1: React.FC<T> = ({t}) => {
  const back0 = L(1) - 0.35,
    u = kf(t, [[back0, 2.6], [wd(1, 'hours') - 0.1, -0.1]], lin),
    nodT = wd(1, 'nods'),
    nod = pr(t, nodT, nodT + 0.35) * (1 - pr(t, nodT + 0.75, nodT + 1.1)),
    jar = wd(1, 'Last') - 0.15,
    bow = pr(t, wd(1, 'pickle'), wd(1, 'pickle') + 0.3) * (1 - pr(t, wd(1, 'pickle') + 0.7, wd(1, 'pickle') + 1));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s1"
        list={[
          {
            a: 0,
            C: () => (
              <g>
                <Dive t={t} u={u} v={fly(t, [[back0, 1060, 640, 1.3], [15, 800, 560, 1.1]])} />
                <g transform={`translate(1440 330) scale(${popIn(t, wd(1, 'back') - 0.1)})`}>
                  <Clock t={t} x={0} y={0} r={200} h={kf(t, [[wd(1, 'back'), 5], [wd(1, 'hours') + 0.25, 2]], eio)} />
                </g>
                <Pop t={t} a={wd(1, 'three')} b={wd(1, 'It')} x={1440} y={640} s={104} c={GOLD}>
                  3 hours back
                </Pop>
              </g>
            ),
          },
          {
            a: wd(1, 'It') - 0.35,
            x: 1440,
            y: 330,
            c: '#ffd23a',
            C: () => {
              const v = fly(t, [[15.3, 960, 540, 1.04], [wd(1, 'girl'), 940, 580, 1.2], [wd(1, 'the') + 0.1, 940, 600, 1.38], [19.8, 940, 590, 1.46]]),
                gx = kf(t, [[wd(1, 'birthday'), -250], [wd(1, 'girl') + 0.15, 760]], eo);
              return (
                <g>
                  <Set id="kitchen" v={v}>
                    <path d={`M330 146Q990 ${146 + 270} 1650 146`} fill="none" stroke={INK} strokeWidth={5} />
                    <g stroke={INK} strokeWidth={3}>
                      {[...Array(13)].map((_, i) => {
                        const q = i / 12,
                          p = popIn(t, wd(1, 'It') - 0.25 + i * 0.05);
                        return <path key={i} transform={`translate(${340 + q * 1300} ${150 + Math.sin(q * Math.PI) * 130}) rotate(${sn(t, 2.2, i * 0.1) * 8}) scale(${p})`} d="M-40 0H40L0 74Z" fill={['#ef6f8f', '#ffc21f', '#3fb3c8', '#fff'][i % 4]} strokeLinejoin="round" />;
                      })}
                    </g>
                    <BehindIsland>
                      <Act t={t} id="girlproud" x={gx} y={1240 - Math.abs(Math.sin(t * 9)) * (t < wd(1, 'girl') + 0.1 ? 26 : 0)} gh={900} mood={t > wd(1, 'wants') ? 'happy2' : 'calm'} lx={t > wd(1, 'wants') ? 0.7 : 0} ly={t > wd(1, 'wants') ? -0.7 : 0} a={kf(t, [[wd(1, 'birthday'), -7], [wd(1, 'girl') + 0.3, 0]])} />
                    </BehindIsland>
                    {/* the birthday cake: her small surprise, and an ordinary sort of present next to the Nod */}
                    <g transform={`translate(1200 960) scale(${popIn(t, wd(1, 'It') - 0.2) * 1.3})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
                      <ellipse rx={150} ry={20} fill="#fff" />
                      <path d="M-116 -8V-92H116V-8Q0 26 -116 -8Z" fill="#ffd9e0" />
                      <path d="M-116 -92Q-116 -62 -92 -62T-64 -58T-34 -56T0 -54T34 -56T64 -58T92 -62T116 -92Z" fill="#fff" />
                      <ellipse cy={-92} rx={116} ry={20} fill="#fff" />
                      {[-66, -22, 22, 66].map((q, i) => (
                        <g key={q}>
                          <rect x={q - 6} y={-150} width={12} height={58} rx={4} fill={['#3fb3c8', '#ef6f8f', '#ffc21f', '#9a7bd0'][i]} strokeWidth={3} />
                          <path d={`M${q} -154Q${q - 12} -170 ${q + sn(t, 0.5, i * 0.2) * 4} -188Q${q + 12} -170 ${q} -154Z`} fill="#ffb52e" strokeWidth={2.6} />
                        </g>
                      ))}
                    </g>
                    <Air t={t} />
                  </Set>
                </g>
              );
            },
          },
          {
            a: wd(1, 'the') - 0.1,
            x: 760,
            y: 300,
            c: '#ffd23a',
            C: () => {
              const v = fly(t, [[19.3, 960, 560, 1.06], [nodT, 960, 460, 1.3], [nodT + 1, 960, 460, 1.36], [23.3, 960, 500, 1.2]]),
                yr = Math.min(10, Math.floor(1 + 9.99 * pr(t, wd(1, 'once'), wd(1, 'years') + 0.2, lin)));
              return (
                <g>
                  <Set id="lawn_blur" v={v}>
                    <Rays x={960} y={420} c="#fff6c0" o={0.32} a={t * 5} />
                    <Glow x={960} y={420} r={640} c="#fff3b0" o={0.8} />
                    <Nodder t={t} x={960} y={1420} gh={1230} nod={nod} />
                    <Sparks t={t} n={18} x={560} y={80} w={800} h={700} c="#fff" r={26} />
                  </Set>
                  <Pop t={t} a={wd(1, 'Nod') - 0.15} b={wd(1, 'once') - 0.1} x={420} y={260} s={150} c={GOLD} r={-5}>
                    the Nod
                  </Pop>
                  {t > wd(1, 'once') - 0.1 && (
                    <g transform={`translate(1560 400) scale(${popIn(t, wd(1, 'once') - 0.1)}) rotate(${sn(t, 1.7) * 2})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
                      <rect x={-150} y={-150} width={300} height={320} rx={22} fill="#fffdf6" />
                      <path d="M-150 -78V-128Q-150 -150 -128 -150H128Q150 -150 150 -128V-78Z" fill="#e9465f" />
                      <path d="M-80 -176V-124M80 -176V-124" strokeWidth={14} strokeLinecap="round" />
                      <text x={0} y={76} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={170} fill={NAVY} stroke="none">{yr}</text>
                      <text x={0} y={140} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={52} fill={NAVY} stroke="none">{yr === 1 ? 'year' : 'years'}</text>
                    </g>
                  )}
                </g>
              );
            },
          },
          {
            a: jar,
            how: 'whip',
            C: () => (
              <g>
                <Set id="lawn" v={fly(t, [[jar, 1240, 560, 1.3], [LE(1) + 0.7, 1160, 600, 1.5]])}>
                  <Rays x={1150} y={500} c="#fffbe0" o={0.3} a={t * 7} />
                  <Glow x={1150} y={600} r={460} c="#fffbe0" o={0.75} />
                  <Pickle t={t} x={1150} y={1000} s={1.15} bow={bow} />
                  <Sparks t={t} n={12} x={900} y={300} w={500} h={450} c="#fff" r={24} />
                  <Confetti t={t} a={wd(1, 'pickle') + 0.1} x={1150} y={400} n={40} v={700} />
                </Set>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 2  Two spoons of chilli masala and seven glasses of juice. Sweet first, then a small tickle. */
export const S2: React.FC<T> = ({t}) => {
  const sp = [wd(2, 'two'), wd(2, 'spoons')],
    ju = wd(2, 'seven'),
    gl = (i: number) => ju - 0.1 + i * 0.17,
    inn = (a: number) => pr(t, a + 0.35, a + 0.85, lin),
    level = cl([...Array(7)].reduce((n, _, i) => n + inn(gl(i)) / 7, 0)),
    sea = wd(2, 'Sweet') - 0.3,
    ton = wd(2, 'then') - 0.05,
    tick = wd(2, 'tickle');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s2"
        list={[
          {
            a: 0,
            C: () => {
              const v = fly(t, [[25.4, 960, 520, 1.05], [27.6, 980, 600, 1.16], [ju - 0.2, 960, 650, 1.3], [sea, 960, 660, 1.4]]);
              return (
                <g>
                <Set id="kitchen" v={v}>
                  <BehindIsland>
                    <Act t={t} id="girlpour" x={500} y={1235} gh={900} mood={t > ju ? 'happy2' : 'calm'} lx={0.7} ly={0.5} a={sn(t, 2.6) * 1} />
                  </BehindIsland>
                  <Jug t={t} x={960} y={1010} s={1.18} level={level} hot={1} mood={level > 0.95 ? 'laugh' : 'happy2'} a={sp.some((a) => t > a + 0.8 && t < a + 1) ? 2 : 0} />
                  {/* the masala waits at the bottom of the jug until the juice arrives */}
                  {sp.map((a, i) => {
                    const k = pr(t, a + 0.75, a + 1.05, eo) * cl(1 - level * 5);
                    return k <= 0 ? null : <ellipse key={i} cx={935 + i * 50} cy={996 - i * 5} rx={66 * k} ry={17 * k} fill="#e5341f" stroke={INK} strokeWidth={4} />;
                  })}
                  {sp.map((a, i) => {
                    const p = pr(t, a + 0.25, a + 0.8, lin),
                      x0 = 640 + i * 110;
                    return p < 1 ? <Spoon key={i} t={t} x={mix(x0, 955, p)} y={mix(1010, 760, p) - Math.sin(p * Math.PI) * 330} s={1.55 * popIn(t, 25.9 + i * 0.12) * (p > 0.85 ? (1 - p) / 0.15 : 1)} a={p * 200} feel={p > 0 ? 'joy' : 'calm'} limbs seed={i} look={1} /> : null;
                  })}
                  {[...Array(7)].map((_, i) => {
                    const a = gl(i),
                      p = pr(t, a + 0.1, a + 0.55, eio),
                      full = 1 - inn(a),
                      x0 = 1190 + (i % 4) * 118 + (i > 3 ? 58 : 0),
                      y0 = i > 3 ? 960 : 1035;
                    return (
                      <g key={i}>
                        <Pour t={t} from={[1070, 560]} to={[985, 740]} w={20} c={juice(1)} o={p >= 1 && full > 0.05 && full < 1 ? 1 : 0} />
                        <Glass t={t} x={mix(x0, 1080 + i * 6, Math.sin(p * Math.PI * (full > 0 ? 0.5 : 1)) * (full > 0 ? 1 : 0)) } y={mix(y0, 660, full > 0 ? p : 0)} s={1.05 * popIn(t, 26 + i * 0.09)} a={full > 0 ? -p * 78 : 0} level={Math.max(0.02, full)} feel={full > 0.5 ? 'calm' : 'joy'} limbs seed={i} look={-1} plain={p > 0.4 && full > 0} />
                      </g>
                    );
                  })}
                  <Air t={t} />
                </Set>
                <Card t={t} a={wd(2, 'mango') - 0.2} b={sp[0] - 0.1} x={1010} y={150} s={86} r={-2} parts={[['mango cooler']]} />
                <Card t={t} a={sp[1] - 0.05} x={880} y={150} s={92} r={-2} parts={[['2 ', 's'], ['spoons', 'n']]} />
                <Card t={t} a={ju + 0.1} x={1480} y={150} s={92} r={2} parts={[['7 ', 'g'], ['glasses', 'n']]} />
                </g>
              );
            },
          },
          {
            a: sea,
            x: 960,
            y: 760,
            c: MANGO,
            C: () => {
              const v = fly(t, [[sea, 960, 700, 1.5], [sea + 1.5, 960, 600, 1.08]]);
              return (
                <Sea t={t} v={v}>
                  <Glow x={960} y={600} r={520} c="#fff3b0" o={0.7} />
                  {[...Array(7)].map((_, i) => <Glass key={i} t={t} x={345 + i * 205} y={890 + sn(t, 2.4, i * 0.17) * 12 + (i % 2) * 24} s={1.5} feel="joy" a={sn(t, 3, i * 0.2) * 7} seed={i} />)}
                  {[0, 1].map((i) => <Spoon key={i} t={t} x={857 + i * 206} y={1035 + sn(t, 2, i * 0.3) * 10} s={1.6} feel="calm" goggles a={(i ? 1 : -1) * 16 + sn(t, 2.2, i) * 8} seed={i} look={i ? -1 : 1} />)}
                  <Wave t={t} y={950} o={0.8} />
                </Sea>
              );
            },
          },
          {
            a: ton,
            how: 'whip',
            C: () => {
              const wob = t > tick ? sn(t, 0.22) * 9 * Math.exp(-(t - tick) * 1.1) : 0,
                v = fly(t, [[ton, 900, 560, 1.06], [tick, 1000, 640, 1.32], [LE(2) + 0.7, 1010, 650, 1.42]]);
              return (
                <g>
                <Set id="tongue" v={{...v, cy: v.cy + wob}}>
                  <Glow x={1010} y={830} r={300} c="#fff0d0" o={0.5} />
                  <g transform={`translate(1010 ${930 + wob})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                    <ellipse cy={6} rx={190} ry={20} fill="#c2455d" opacity=".25" stroke="none" />
                    <path d={`M-170 0Q-168 ${-130 + wob} 0 ${-134 + wob}Q168 ${-130 + wob} 170 0Q0 26 -170 0Z`} fill="#ff9d95" />
                    <path d="M-120 -60Q-96 -100 -50 -108" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity=".7" />
                    <g transform={`translate(0 ${-52 + wob * 0.6})`} strokeWidth={6} fill="none" strokeLinecap="round">
                      <path d="M-46 -8q12 -14 24 0M22 -8q12 -14 24 0" />
                      {t > tick ? <path d="M-24 14Q0 46 24 14Z" fill="#8a2434" /> : <path d="M-14 18Q0 26 14 18" />}
                    </g>
                  </g>
                  <Feather t={t} x={kf(t, [[ton, 1700], [tick - 0.2, 1110]], eo) + sn(t, 0.34) * 34 * cl((t - tick + 0.3) * 3)} y={800 + Math.abs(sn(t, 0.34, 0.25)) * 14} s={1.25} a={34 + sn(t, 0.34) * 9} />
                </Set>
                  <Pop t={t} a={tick} x={560} y={240} s={130} c="#fff" edge="#c2455d" r={-5}>
                    tickle
                  </Pop>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* 3  One jug is seven glasses, and it is perfect. But thirty-five guests are coming, so this jug has to grow up. */
export const S3: React.FC<T> = ({t}) => {
  const ok = wd(3, 'perfect'),
    crowd = wd(3, 'But') - 0.15,
    grow = wd(3, 'so') - 0.1,
    puff = kf(t, [[grow + 0.3, 0], [wd(3, 'grow'), 1], [wd(3, 'up') + 0.15, 1.15], [wd(3, 'up') + 0.4, 0]], eio);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s3"
        list={[
          {
            a: 0,
            C: () => (
              <Set id="pantry" v={fly(t, [[37, 960, 600, 1.06], [ok, 900, 760, 1.4], [crowd + 0.4, 900, 760, 1.5]])}>
                <Glow x={620} y={820} r={330} c="#fff" o={0.75} />
                <Jug t={t} x={620} y={990} s={1.05} mood={t > ok ? 'laugh' : 'happy2'} lx={0.8} a={sn(t, 1.4) * 2} />
                {[...Array(7)].map((_, i) => (
                  <Glass key={i} t={t} x={860 + i * 110} y={1000} s={1.12 * popIn(t, wd(3, 'seven') - 0.3 + i * 0.09)} feel={t > ok ? 'joy' : 'calm'} hop={t > ok ? Math.abs(sn(t, 0.8, i * 0.07)) * 24 : 0} seed={i} look={-1} />
                ))}
                <Card t={t} a={wd(3, 'is')} b={crowd + 0.6} x={1190} y={770} s={74} parts={[['1 jug = '], ['7 ', 'g'], ['glasses', 'n']]} />
              </Set>
            ),
          },
          {
            a: crowd,
            how: 'whip',
            C: () => (
              <g>
                <Set id="lawn" v={fly(t, [[crowd, 1200, 640, 1.35], [wd(3, 'guests') + 0.3, 960, 600, 1.05], [grow + 0.4, 960, 600, 1.02]])}>
                  <Party35 t={t} y={1010} joy={0.5 + 0.5 * cl(t - 41)} show={(i) => popIn(t, crowd + 0.05 + (i % 12) * 0.045 + Math.floor(i / 12) * 0.07)} />
                </Set>
                <Pop t={t} a={wd(3, 'thirty-five')} b={grow + 0.5} x={960} y={250} s={150} c={GOLD}>
                  35 guests
                </Pop>
              </g>
            ),
          },
          {
            a: grow,
            x: 960,
            y: 700,
            c: MANGO,
            C: () => (
              <Set id="kitchen" v={fly(t, [[grow, 960, 600, 1.2], [wd(3, 'up'), 940, 620, 1.08], [LE(3) + 0.8, 960, 660, 1.3]])}>
                <BehindIsland>
                  <Act t={t} id="girlproud" x={1380} y={1240 + puff * 10} gh={900} mood={t > wd(3, 'up') + 0.35 ? 'worry' : 'happy2'} lx={-0.8} ly={0.1} />
                </BehindIsland>
                {/* a height chart for jugs */}
                <g transform="translate(560 1000)" stroke={INK} strokeWidth={5}>
                  <rect x={-46} y={-760} width={92} height={760} rx={10} fill="#fffdf2" />
                  {[...Array(15)].map((_, i) => <path key={i} d={`M-46 ${-40 - i * 50}h${i % 5 === 4 ? 52 : 28}`} strokeWidth={4} />)}
                  <path d={`M-70 ${-330 * (1 + puff * 0.95)}H190`} stroke={RED} strokeWidth={9} strokeLinecap="round" />
                </g>
                <Jug t={t} x={800} y={1000} s={1.05} sx={1 - puff * 0.12 + (t > wd(3, 'up') + 0.4 ? 0.1 * Math.exp(-(t - 45) * 3) * sn(t, 0.3) : 0)} sy={1 + puff * 0.95} mood={t > wd(3, 'up') + 0.4 ? 'worry' : puff > 0.05 ? 'shock' : 'calm'} shut={puff > 0.2 && t < wd(3, 'up') + 0.1 ? 1 : 0} />
                {t > wd(3, 'up') + 0.15 && [-1, 1].map((d) => <Poof key={d} t={t} a={wd(3, 'up') + 0.15} x={800 + d * 120} y={560} r={150} c="#fff" seed={d + 4} />)}
              </Set>
            ),
          },
        ]}
      />
    </g>
  );
};

/* the thirty-five glasses on the three shelves (12, 12, 11) and the thirty spoons on the counter (15, 15); used again in line 9 */
export const shelfGlass = (i: number): [number, number] => (i < 11 ? [352 + i * 88, 246] : i < 23 ? [352 + (i - 11) * 88, 430] : [352 + (i - 23) * 88, 616]);
export const benchSpoon = (i: number): [number, number] => [342 + (i % 15) * 76 + (i > 14 ? 30 : 0), i > 14 ? 1030 : 940];

/* 4  Seven must become thirty-five, so I add twenty-eight glasses ... and twenty-eight spoons too. */
export const S4: React.FC<T> = ({t}) => {
  const shelf = wd(4, 'Seven') - 0.3,
    g28 = wd(4, 'twenty-eight') - 0.1,
    s28 = wd(4, 'twenty-eight', 2) - 0.1,
    what = wd(4, 'What') - 0.25,
    ng = t > g28 + 0.95 ? '35' : '?',
    ns = t > s28 + 0.95 ? '30' : '?';
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s4"
        list={[
          {
            a: 0,
            C: () => (
              <Set id="kitchen" v={fly(t, [[45, 900, 520, 1.2], [shelf + 0.4, 980, 480, 1.45]])}>
                <BehindIsland>
                  <Act t={t} id="girlproud" x={860} y={1240} gh={960} mood={t > wd(4, 'thinks') ? 'happy2' : 'calm'} lx={t > wd(4, 'she') ? 0.9 : 0} ly={-0.1} />
                </BehindIsland>
                <Sign t={t} x={1210 + sn(t, 1.4) * 10} y={popIn(t, L(4) - 0.1) * -330 + 900} s={0.95} mood="sly" lx={-1} shrug={0.6} />
                <Pop t={t} a={wd(4, 'Easy')} b={shelf + 0.4} x={1230} y={240} s={110} c="#fff" edge="#0b7f99">
                  Easy!
                </Pop>
              </Set>
            ),
          },
          {
            a: shelf,
            how: 'whip',
            C: () => (
              <g>
                <Set id="pantry" v={knock(fly(t, [[shelf, 720, 420, 1.35], [wd(4, 'thirty-five'), 985, 556, 1.05], [s28 - 0.5, 985, 560, 1.04], [s28 + 0.9, 975, 562, 1.05], [what + 0.4, 975, 562, 1.07]]), t, s28 + 0.3, 14, 0.9)}>
                  {[...Array(28)].map((_, i) => {
                    const [x, y] = shelfGlass(i + 7),
                      p = popIn(t, wd(4, 'thirty-five') - 0.25 + i * 0.022, 0.25);
                    return p <= 0 || t > g28 + (i / 28) * 0.95 + 0.1 ? null : <path key={i} transform={`translate(${x} ${y}) scale(${0.86 * p})`} d="M-34 -100L-27 -4H27L34 -100Z" fill="#fff" fillOpacity=".5" stroke="#b98a3c" strokeWidth={4} strokeDasharray="10 8" strokeLinejoin="round" />;
                  })}
                  {[...Array(35)].map((_, i) => {
                    const [x, y] = shelfGlass(i),
                      a = i < 7 ? shelf - 0.2 : g28 + ((i - 7) / 28) * 0.95,
                      p = popIn(t, a, 0.28);
                    return <Glass key={i} t={t} x={x} y={y - (1 - p) * 120} s={0.86 * Math.min(p, 1.1)} feel={i < 7 || t > g28 + 1.2 ? 'joy' : 'calm'} seed={i} />;
                  })}
                  {[...Array(30)].map((_, i) => {
                    const [x, y] = benchSpoon(i),
                      a = i < 2 ? shelf - 0.2 : s28 + ((i - 2) / 28) * 0.95,
                      p = pr(t, a, a + 0.26, ei);
                    return t < a ? null : <Spoon key={i} t={t} x={x} y={mix(y - 700, y, p)} s={0.8} feel={t > s28 + 0.8 ? 'grin' : i < 2 ? 'calm' : 'joy'} seed={i} />;
                  })}
                  <Sign t={t} x={1680} y={1030} s={0.95} mood="sly" lx={-0.8} shrug={Math.max(pr(t, g28, g28 + 0.2) - pr(t, g28 + 0.6, g28 + 0.9), pr(t, s28, s28 + 0.2) - pr(t, s28 + 0.6, s28 + 0.9))} hop={(t > g28 && t < g28 + 0.4) || (t > s28 && t < s28 + 0.4) ? 40 : 0} />
                </Set>
                <Card t={t} a={shelf + 0.2} x={1640} y={200} s={70} parts={t > g28 ? [['7'], [' + 28', 'p'], [' = '], [ng, 'g']] : [['7 ', 'g'], ['glasses']]} />
                <Card t={t} a={wd(4, 'And')} x={1640} y={640} s={70} parts={t > s28 ? [['2'], [' + 28', 'p'], [' = '], [ns, 's']] : [['2 ', 's'], ['spoons']]} />
              </g>
            ),
          },
          {
            a: what,
            how: 'iris',
            x: 1560,
            y: 800,
            c: '#16b1c6',
            C: () => (
              <Set id="kitchen_blur" v={fly(t, [[what, 960, 560, 1.12], [LE(4) + 0.6, 930, 580, 1.36]])}>
                <Glow x={900} y={640} r={520} c="#fff" o={0.6} />
                <Sign t={t} x={900} y={1010} s={2.5} mood="sly" lx={sn(t, 1.6) * 0.8} file />
                {[...Array(7)].map((_, i) => <Spoon key={i} t={t} x={1290 + i * 74} y={1000 + (i % 2) * 40} s={1.35} feel="grin" seed={i} look={-1} />)}
              </Set>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 5  Thirty spoons of masala, in thirty-five glasses. The mango cooler is now red ... A fly comes to look. */
export const S5: React.FC<T> = ({t}) => {
  const red = wd(5, 'red'),
    hot = mix(1, 3, pr(t, wd(5, 'cooler'), red + 0.25)),
    sea = wd(5, 'and') + 0.1,
    fl = wd(5, 'A', 2) - 0.12,
    land = wd(5, 'comes') + 0.25,
    look = wd(5, 'look'),
    off = wd(5, 'appointment') + 0.1;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s5"
        list={[
          {
            a: 0,
            C: () => {
              const v = fly(t, [[54.7, 960, 560, 1.03], [57.5, 960, 620, 1.12], [red, 960, 640, 1.34]]),
                k = pr(t, wd(5, 'Thirty') - 0.2, wd(5, 'glasses') + 0.5, lin);
              return (
                <g>
                  <Set id="kitchen" v={v}>
                    <BehindIsland>
                      <Act t={t} id="girlpour" x={420} y={1235} gh={900} mood={hot > 1.5 ? 'shock' : 'happy2'} lx={0.8} ly={0.4} />
                    </BehindIsland>
                    <Pot t={t} x={1020} y={1035} s={1.12} hot={hot} level={mix(0.2, 1, k)} boil={cl((hot - 1.6) / 1.4)} mood={hot > 2.2 ? 'shock' : hot > 1.3 ? 'worry' : 'happy2'} ly={-0.4} />
                    {/* a stream of spoons and a stream of glasses, thirty and thirty-five in all */}
                    {[...Array(30)].map((_, i) => {
                      const a = wd(5, 'Thirty') - 0.25 + i * 0.075,
                        p = pr(t, a, a + 0.6, lin);
                      return p <= 0 || p >= 1 ? null : <Spoon key={i} t={t} x={mix(560, 940, p)} y={mix(620, 690, p) - Math.sin(p * Math.PI) * 330} s={1.05} a={p * 300} feel="joy" seed={i} />;
                    })}
                    {[...Array(35)].map((_, i) => {
                      const a = wd(5, 'thirty-five') - 0.45 + i * 0.066,
                        p = pr(t, a, a + 0.6, lin);
                      return p <= 0 || p >= 1 ? null : <Glass key={i} t={t} x={mix(1800, 1100, p)} y={mix(500, 690, p) - Math.sin(p * Math.PI) * 330} s={1.05} a={-p * 260} plain seed={i} />;
                    })}
                  </Set>
                  <Ratio t={t} a={wd(5, 'Thirty') + 0.1} b={sea + 0.4} x={980} y={215} s={120} l={30} g={35} bad={hot > 2} />
                </g>
              );
            },
          },
          {
            a: sea,
            x: 980,
            y: 640,
            c: RED,
            C: () => (
              <Sea t={t} v={knock(fly(t, [[sea, 960, 660, 1.5], [sea + 1, 960, 600, 1.05]]), t, wd(5, 'angry'), 18, 0.8)} hot={3}>
                {[...Array(35)].map((_, i) => {
                  const r = Math.floor(i / 12),
                    n = i % 12;
                  return <Glass key={i} t={t} x={[330, 270, 250][r] + n * [115, 126, 140][r]} y={[850, 915, 1005][r] + sn(t, 1.4, i * 0.13) * 9} s={[0.98, 1.14, 1.32][r]} hot={3} feel="scared" seed={i} />;
                })}
                {[...Array(30)].map((_, i) => {
                  const r = Math.floor(i / 10),
                    n = i % 10;
                  return <Spoon key={i} t={t} x={[380, 330, 320][r] + n * [128, 140, 150][r]} y={[884, 962, 1056][r] - Math.abs(sn(t, 0.7, i * 0.21)) * 46} s={[1.1, 1.28, 1.5][r]} feel="angry" limbs scarf seed={i} />;
                })}
                <Wave t={t} y={1046} hot={3} o={0.75} />
              </Sea>
            ),
          },
          {
            a: fl,
            how: 'whip',
            C: () => {
              const x = t < off ? kf(t, [[fl, 1700], [land, 800]], eio) : mix(800, -400, pr(t, off, off + 0.6, ei)),
                y = t < off ? kf(t, [[fl, 120], [land - 0.3, 560], [land, 640]]) : mix(640, 40, pr(t, off, off + 0.6, ei));
              return (
                <Set id="kitchen_blur" v={fly(t, [[fl, 1000, 540, 1.1], [land, 860, 580, 1.36], [off, 840, 580, 1.46], [LE(5) + 0.7, 900, 560, 1.25]])}>
                  <BehindIsland>
                    <Act t={t} id="girlpanic" x={1480} y={1240} gh={960} mood="shock" lx={-0.8} ly={0.5} a={sn(t, 0.5) * 1.2} />
                  </BehindIsland>
                  <Pot t={t} x={900} y={1190} s={1.55} hot={3} boil={0.7} mood="sour" lx={-0.4} ly={-0.9} />
                  <Fly t={t} x={x} y={y + (t < land || t > off ? sn(t, 0.5) * 16 : 0)} s={1.7} flap={t < land || t > off - 0.1} watch={pr(t, look + 0.1, look + 0.5) * (1 - pr(t, off - 0.2, off))} flip={t > off} />
                </Set>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* the uncle's garden chair, in the picture's own pixels */
export const Chair: React.FC = () => (
  <g stroke={INK} strokeWidth={6} strokeLinejoin="round" fill="#fff">
    <path d="M556 720L590 330Q600 306 630 312L640 330L612 730Z" />
    <path d="M572 420H634M566 520H630M562 610H622" strokeWidth={5} />
    <path d="M300 742L286 1196H318L342 742ZM586 742L604 1196H636L624 742Z" />
    <path d="M268 716H636Q650 740 632 768H276Q256 742 268 716Z" fill="#e9f4fa" />
  </g>
);

/* 6  Two early guests get one tiny sip each. The uncle ... sits down, very quietly. The postman, you have met. */
export const S6: React.FC<T> = ({t}) => {
  const sip = wd(6, 'sip'),
    un = wd(6, 'The') - 0.15,
    sit = wd(6, 'sits') + 0.15,
    pm = wd(6, 'The', 2) - 0.15,
    run = wd(6, 'postman') + 0.55,
    met = wd(6, 'met'),
    hot = pr(t, wd(6, 'nothing'), wd(6, 'quietly'), lin);
  const tiny = (x: number, y: number, k: number) => <Glass t={t} x={x} y={y} s={0.5 * k} hot={3} plain level={0.6} />;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s6"
        list={[
          {
            a: 0,
            C: () => {
              const v = fly(t, [[65.6, 1000, 600, 1.06], [sip, 1140, 600, 1.26], [un + 0.4, 1150, 590, 1.32]]),
                g = pr(t, wd(6, 'get') - 0.2, wd(6, 'tiny'));
              const [hx, hy] = at('girlserve', 830, 1040, 640, 130, 500, true);
              return (
                <Set id="lawn" v={v}>
                  <Act t={t} id="girlserve" x={830} y={1040} gh={640} flip mood="happy2" lx={-0.6} shadow />
                  <g transform={`translate(${hx} ${hy - 4})`} stroke={INK} strokeWidth={4}>
                    <ellipse rx={92} ry={13} fill="url(#qSteel)" />
                  </g>
                  {g < 1 && tiny(mix(hx - 30, 1175, g), hy - 6 - Math.sin(g * Math.PI) * 60, 1)}
                  {g < 1 && tiny(mix(hx + 34, 1390, g), hy - 6 - Math.sin(g * Math.PI) * 90, 1)}
                  <Act t={t} id="unclesit" x={1560} y={1010} gh={640} mood="calm" lx={-0.6} shadow behind={<Chair />} />
                  <Act t={t} id="postask" x={1330} y={1040} gh={640} mood={t > sip ? 'happy2' : 'calm'} lx={-0.6} shadow>
                    {g >= 1 && (
                      <g>
                        <Glass t={t} x={50} y={480} s={0.75} hot={3} plain level={t > sip ? 0.3 : 0.7} />
                        <Grip id="postask" box={[0, 396, 110, 60]} />
                      </g>
                    )}
                  </Act>
                  <Pop t={t} a={wd(6, 'one')} b={un + 0.4} x={960} y={250} s={100} c="#fff">
                    one tiny sip
                  </Pop>
                </Set>
              );
            },
          },
          {
            a: un,
            how: 'whip',
            C: () => {
              const drop = pr(t, sit, sit + 0.35, ei),
                v = fly(t, [[un, 960, 290, 1.86], [sit - 0.05, 980, 288, 1.88], [sit + 0.45, 1000, 600, 1.14], [pm + 0.4, 990, 560, 1.3]]);
              return (
                <g>
                <Set id="lawn_blur" v={knock(v, t, sit + 0.35, 12)}>
                  <g transform={`translate(1000 1010)`}>
                    <g transform="scale(.693) translate(-327 -1207)">
                      <Chair />
                    </g>
                  </g>
                  <Act t={t} id="unclesit" x={1000 + (hot > 0.5 && drop === 0 ? sn(t, 0.1) * 3 : 0)} y={mix(893, 1010, drop)} gh={840} mood={hot > 0.7 ? 'worry' : hot > 0.3 ? 'shock' : 'happy2'} hot={hot} lx={hot > 0.3 ? 0 : -0.5} shut={t > wd(6, 'very') && t < wd(6, 'quietly') + 0.4 ? 1 : 0} sy={1 - 0.05 * Math.sin(pr(t, sit + 0.3, sit + 0.75, lin) * Math.PI)}>
                    <Steam t={t} x={530} y={150} d={1} s={2.6} o={cl((hot - 0.45) * 3)} />
                  </Act>
                </Set>
                  <Card t={t} a={un + 0.35} b={wd(6, 'sits')} x={400} y={330} s={84} r={-3} parts={[['"Not spicy!"']]} />
                </g>
              );
            },
          },
          {
            a: pm,
            how: 'whip',
            C: () => {
              const h = pr(t, pm + 0.25, run, lin);
              return (
                <Set id="lawn" v={fly(t, [[pm, 1180, 500, 1.4], [run, 1200, 500, 1.5], [met, 1300, 560, 1.3]])}>
                  {t < run ? (
                    <Act t={t} id="postask" x={1210 + (h > 0.5 ? sn(t, 0.08) * 4 : 0)} y={1130} gh={900} hot={h} mood={h > 0.6 ? 'shock' : 'happy2'} lx={-0.4} shadow>
                      <Glass t={t} x={50} y={480} s={0.75} hot={3} plain level={0.3} />
                      <Grip id="postask" box={[0, 396, 110, 60]} />
                      <Steam t={t} x={486} y={165} d={1} s={2.4} o={h} />
                    </Act>
                  ) : (
                    <g>
                      {[0, 1, 2].map((i) => <Poof key={i} t={t} a={run + i * 0.1} x={1150 + i * 260} y={1050} r={90} c="#fff" seed={i} />)}
                      <Act t={t} id="postrun" x={1210 + (t - run) * 1900} y={1060 - Math.abs(Math.sin(t * 13)) * 36} gh={800} hot={1} mood="shock" lx={0.6} />
                    </g>
                  )}
                </Set>
              );
            },
          },
          {
            a: met - 0.42,
            how: 'cut',
            C: () => <Dive t={t} u={t - (met + 0.12 - HIT)} x={820} v={knock(fly(t, [[met - 0.45, 560, 500, 1.04], [met - 0.15, 720, 560, 1.12], [met + 0.15, 820, 740, 1.45], [LE(6) + 0.7, 820, 700, 1.4]]), t, met + 0.12, 26)} />,
          },
        ]}
      />
    </g>
  );
};
