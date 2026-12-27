// Lines 0 to 6: the crash, the witnesses, the first two stories
import React from 'react';
import {Burst, Beams, Books, Crowd, CrayonCat, Desk, Flash, Ghost, HopI, Living, Mic, Notes, Petals, Poster, Quest, Rose, Shade, Side, Snap, Sweat, Tea, } from './props';
import {ACC, Bat, BigI, Cat, CatLeap, Chair, Clock, Cup, FL, FLOOR, Frame, Halo, Man, Marks, Notebook, INK, Page, Pencil, Plate, Pot, RED, RX, Shots, Table, Tassel, TrayV, Vase, World, accident, cam, inOut, jolt, popIn, spot, } from './cast';
import {L, LE, Layer, Motes, Pic, Place, Poof, Sparks, back, cl, eio, eo, kf, mix, pr, rnd, sn, wd} from '@kit';

type S = React.FC<{t: number}>;

/* 0 ------------------------------------------------ On Sunday, at four o'clock, somebody broke the most beautiful vase in the world. */
export const S0: S = ({t}) => {
  const four = wd(0, 'four'),
    who = wd(0, 'somebody'),
    nice = wd(0, 'beautiful'),
    boom = wd(0, 'world') + 0.1,
    u = t < four ? -1 : (t - four) * 1.95;
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[0, 900, 560, 1.06], [four, 860, 580, 1.14], [who, 700, 640, 1.3]]),
              A = accident(u);
            return (
              <g>
                <World id="salon" v={v}>
                  <Living t={t} u={u} rohan={false} ring={t > four && t < four + 0.7 ? 1 : 0} cat={u < ACC.wake} />
                  {/* too fast to understand: something blue, something red, something furry */}
                  {u > 0.05 && u < 1.1 && <path d={`M${mix(1900, 1010, cl((u - 0.05) / 0.35))} 600Q1500 520 1980 640V760Q1500 640 ${mix(1900, 1010, cl((u - 0.05) / 0.35))} 640Z`} fill="#4aa3e0" stroke={INK} strokeWidth={5} opacity={1 - cl((u - 0.7) / 0.4)} />}
                  {u > ACC.wake && (
                    <g opacity={1 - cl((u - 2.1) / 0.45)} fill="none" strokeLinecap="round">
                      {[-44, -30, -17, -5, 8, 21, 35, 47].map((o, i) => {
                        const q = cl((u - ACC.wake) / 0.85) * 1.25 - rnd(i) * 0.12;
                        return (
                          <path
                            key={o}
                            d={`M${948 + o} 930C${1130 + o} 890 ${1120 + o * 0.8} ${560 + o} 960 ${540 + o}C850 ${530 + o} 780 ${580 + o} 742 ${640 + o}`}
                            pathLength={1}
                            strokeDasharray={`${Math.max(0, Math.min(0.2 + rnd(i * 3) * 0.3, q))} 3`}
                            strokeDashoffset={-Math.max(0, q - 0.2 - rnd(i * 3) * 0.3)}
                            stroke={['#f09a45', '#ffc98a', '#d5762a', '#fffaf2'][i % 4]}
                            strokeWidth={13 + rnd(i * 7) * 12}
                          />
                        );
                      })}
                      {A.cat.st > 1 && <circle cx={A.cat.x - 40} cy={A.cat.y - 40} r={30} fill={RED} stroke={INK} strokeWidth={5} />}
                    </g>
                  )}
                </World>
                <Motes t={t} n={34} c="#ffe9a8" o={0.8} />
              </g>
            );
          },
        },
        {
          a: who,
          f: () => {
            const v = cam(t, [[who, 420, 520, 1.5], [boom, 380, 640, 1.62]]),
              q = cl((t - who) / (boom - who)),
              g = pr(t, nice - 0.2, nice + 0.5),
              x = 960 + sn(t, 5) * 20,
              y = 470 + q * q * 230;
            return (
              <g>
                <Place id="salon" v={v} d={1} op={1 - g} />
                {g > 0 && <Place id="salon_lit" v={v} d={1} op={g} />}
                <Beams t={t} x={x} y={y - 20} o={0.25 + g * 0.3} r={1250} c="#ffeb9a" />
                {/* she turns in the air like a dancer */}
                <g transform={`rotate(${mix(-24, 196, eio(q) * 0.55 + q * 0.45)} ${x} ${y})`}>
                  <Vase t={t} x={x} y={y + 305} s={1.95} />
                </g>
                <Sparks t={t} n={22} x={360} y={90} w={1200} h={860} r={34 * g + 6} c="#fffbe0" />
              </g>
            );
          },
        },
        {
          a: boom,
          f: () => {
            const q = t - boom,
              v = jolt(cam(t, [[boom, 330, 900, 2.3], [boom + 1.2, 350, 900, 2.5]]), t, boom, 30, 0.6);
            return (
              <g>
                <World id="salon" v={v}>
                  <Vase t={t} x={350} y={FL + 6} s={1.15} p={eo(cl(q / 0.3))} jump={(i) => [0, -Math.abs(Math.sin(q * 9 + i)) * 60 * Math.exp(-q * 3.4) * (0.5 + rnd(i)), Math.sin(q * 11 + i * 2) * 16 * Math.exp(-q * 2.2)]} lay={FLOOR} />
                </World>
                <Poof t={t} a={boom} x={1000} y={760} r={300} n={14} c="#fff3d9" />
                <Burst t={t} a={boom} x={960} y={700} r={520} c="#ffd84a" n={16} />
                <Flash t={t} a={boom} d={0.28} />
              </g>
            );
          },
        },
      ]}
    />
  );
};

/* 1 ------------------------------------------------ It was a gift from Aunt Leela, who is coming to tea at five. Papa has a rule … So who was it? */
export const S1: S = ({t}) => {
  const gift = wd(1, 'gift'),
    tea = wd(1, 'who'),
    five = wd(1, 'five'),
    papa = wd(1, 'Papa') - 0.15,
    rule = wd(1, 'rule'),
    any = wd(1, 'whoever'),
    broke = wd(1, 'broke'),
    her = wd(1, 'explain') + 0.25,
    who = wd(1, 'who', 2);
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(1) - 0.3, 900, 560, 1.14], [tea, 940, 590, 1.24]]),
              g = pr(t, gift - 0.1, gift + 0.35, back),
              x = mix(1500, 1240, pr(t, L(1) - 0.4, gift + 0.1, eo)),
              h = spot('present', x, 990, 0.56, 178, 470),
              lean = pr(t, gift + 0.15, gift + 0.5, back) * 9;
            return (
              <g>
                <World id="hall" v={v}>
                  <Beams t={t} x={h[0]} y={h[1] - 130} r={420} o={0.8 * g} />
                  <Man t={t} id="stern" x={410} y={968} k={0.53} mood="shock" lx={0.8} a={-lean} seed={0.2} />
                  <Man t={t} id="write" x={600} y={992} k={0.52} mood="shock" lx={1} a={-lean * 0.9} seed={1.1} />
                  <Man t={t} id="swear" x={770} y={1010} k={0.5} mood="shock" lx={0.9} a={-lean * 0.8} seed={1.7} />
                  <Man t={t} id="present" x={x} y={990} k={0.56} mood="proud" lx={-0.6}>
                    <g transform={`translate(178 468) scale(${mix(0.2, 1.05, g)})`}>
                      <Vase t={t} x={0} y={0} s={1} />
                    </g>
                  </Man>
                  <Sparks t={t} n={10} x={h[0] - 180} y={h[1] - 330} w={360} h={330} r={24} c="#fff6b8" />
                </World>
                {/* one year ago: a photograph */}
                <path d="M-20 -20H1940V1100H-20ZM78 70V936H1842V70Z" fill="#fffaf0" stroke={INK} strokeWidth={6} fillRule="evenodd" />
              </g>
            );
          },
        },
        {
          a: tea,
          k: 'slide',
          f: () => {
            const v = cam(t, [[tea, 960, 540, 1.04], [papa, 960, 520, 1.18]]),
              q = pr(t, five - 0.45, papa + 0.1, eo),
              m = kf(t, [[tea + 0.35, 5], [five - 0.1, 60]]);
            return (
              <World id="hall" v={v}>
                <g opacity={0.9 * q}>
                  <path d={`M870 868L1050 868L${mix(1050, 1290, q)} ${mix(868, 1100, q)}H${mix(870, 640, q)}Z`} fill="#5b2f86" opacity={0.35} />
                </g>
                <Shade x={960} y={866} s={0.3 + 0.72 * q} o={0.8 * q} />
                <Clock t={t} x={470} y={360} r={150} m={m} ring={t > five ? 1 : 0} />
                <Side x={1330} y={985} />
                <Pot t={t} x={1375} y={792} s={0.86} a={sn(t, 0.9) * 2} />
                <Cup x={1222} y={796} s={0.8} hop={Math.max(0, sn(t, 0.6)) * 9} />
              </World>
            );
          },
        },
        {
          a: papa,
          k: 'iris',
          x: 960,
          y: 560,
          c: '#cfc0ec',
          f: () => {
            // the pan along the suspects goes one step too far
            const v = cam(t, [[papa, 1460, 600, 1.4], [any - 0.1, 1500, 600, 1.46], [any + 0.45, 440, 600, 1.46], [broke + 0.42, 460, 600, 1.46], [broke + 0.95, 860, 660, 1.5], [her - 0.05, 880, 670, 1.54], [her + 0.5, 1500, 600, 1.46], [who - 0.1, 1500, 600, 1.46], [who + 0.55, 1030, 860, 2.3], [L(2), 1080, 870, 2.9]], 0.4),
              up = t > rule - 0.1 && t < rule + 0.5 ? Math.sin(((t - rule + 0.1) / 0.6) * Math.PI) : 0,
              guilt = t > her + 0.3;
            return (
              <Tea
                t={t}
                v={v}
                on={
                  <g>
                    <Cat t={t} x={800} y={962} s={0.86} mood={t > broke + 0.9 ? 'wow' : 'smug'} lx={t > broke + 1.05 ? 0.9 : -0.6} />
                    <TrayV t={t} x={1090} y={985} s={0.66} />
                    <Cup x={560} y={985} s={0.8} />
                    <Cup x={1720} y={985} s={0.8} />
                  </g>
                }
              >
                <Man t={t} id="swear" x={400} y={1090} k={0.66} mood={t > any + 0.6 ? 'sly' : 'happy'} lx={t > broke ? 0.9 : 0} />
                <g transform={`translate(0 ${-up * 16})`}>
                  <Man t={t} id="stern" x={1530} y={1110} k={0.66} mood={guilt ? 'worry' : 'stern'} lx={guilt ? (t > her + 0.9 ? -0.9 : 0.8) : 0} ly={guilt ? -0.5 : 0} talk={t < any ? 0.5 : 0}>
                    {guilt && <Sweat t={t} x={312} y={56} s={1.4} />}
                  </Man>
                </g>
                {t > rule && t < any && <Burst t={t} a={rule} x={1530 + (605 - 320) * 0.66} y={1110 - (1328 - 150) * 0.66} r={90} c="#ffd84a" n={9} />}
                {guilt && <Notes t={t} x={1590} y={440} s={1.1} />}
              </Tea>
            );
          },
        },
      ]}
    />
  );
};

/* 2 ------------------------------------------------ Mira opens her notebook. One hour, one true story … three witnesses … She finds two. */
export const S2: S = ({t}) => {
  const open = wd(2, 'opens'),
    hour = wd(2, 'hour'),
    hard = wd(2, 'How'),
    three = wd(2, 'three'),
    wit = wd(2, 'witnesses'),
    finds = wd(2, 'finds'),
    two = wd(2, 'two');
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(2) - 0.3, 900, 640, 1.3], [open, 900, 640, 1.28], [hour + 0.4, 1000, 640, 1.18], [hard, 1000, 620, 1.14]]),
              o = pr(t, open, open + 0.6, back);
            return (
              <Desk
                t={t}
                v={v}
                on={
                  <g>
                    <TrayV t={t} x={330} y={980} s={0.62} />
                    <Notebook x={960} y={945} s={1.15} open={o} n={kf(t, [[wd(2, 'true'), 0], [hard - 0.1, 2.4]])} />
                    <Sparks t={t} n={o > 0.6 && t < open + 1.4 ? 9 : 0} x={700} y={740} w={520} h={200} r={22} />
                    <g transform={`translate(0 ${t > hour ? -Math.abs(Math.sin((t - hour) * 7)) * 34 * Math.exp(-(t - hour) * 1.6) : 0})`}>
                      <Clock t={t} x={1420} y={842} r={104} m={10} legs ring={t > hour && t < hour + 0.7 ? 1 : 0} />
                    </g>
                    <Burst t={t} a={hour} x={1420} y={830} r={170} c="#ffd84a" />
                  </g>
                }
              >
                <Man t={t} id="write" x={720} y={1200} k={0.72} mood={t > hour ? 'happy' : 'think'} lx={0.5} ly={0.8} talk={0}>
                  <Pencil x={478} y={322} a={24} s={0.95} />
                  <HandUp />
                </Man>
              </Desk>
            );
          },
        },
        {
          a: hard,
          k: 'up',
          f: () => {
            const v = cam(t, [[hard, 960, 560, 1.04], [three, 960, 590, 1.12], [two + 0.2, 1080, 640, 1.2], [two + 0.7, 1380, 640, 1.42]]),
              X = [450, 940, 1430],
              on = (i: number) => pr(t, three + i * 0.16, three + 0.3 + i * 0.16, eo);
            return (
              <World id="hall" v={v}>
                {X.map((x, i) => (
                  <path key={x} d={`M${x - 90} -60H${x + 90}L${x + 215} 985H${x - 215}Z`} fill="#fff6c0" opacity={0.55 * on(i)} />
                ))}
                {X.map((x, i) => (
                  <ellipse key={x} cx={x} cy={985} rx={215 * on(i)} ry={34 * on(i)} fill="#fff6c0" opacity={0.9} />
                ))}
                <Man t={t} id="swear" x={X[0] + 6} y={966} k={0.54} mood={t > wit ? 'happy' : 'calm'} lx={0.4} hop={40 * inOut(t, wit, wit + 0.5, 0.2)} />
                {X.map((x) => (
                  <Chair key={x} x={x} y={992} s={1.16} />
                ))}
                <Cat t={t} x={X[1]} y={832} s={0.94} mood={t > finds ? 'proud' : 'smug'} hop={30 * inOut(t, wit + 0.2, wit + 0.7, 0.2)} />
                {/* the third witness. She blinks once, and nobody sees it */}
                <TrayV t={t} x={X[2]} y={826} s={0.56} shut={Math.sin(cl((t - two - 0.72) / 0.2) * Math.PI)} />
                {[0, 1].map((i) => (
                  <g key={i} transform={`translate(${X[i]} 868) scale(${popIn(t, finds + i * 0.2)})`}>
                    <circle r={56} fill="#4bb56a" stroke={INK} strokeWidth={8} />
                    <path d="M-26 2L-6 24L30 -22" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                ))}
                <Man t={t} id="write" x={1700} y={1000} k={0.56} flip mood="think" lx={-0.8} ly={0.1} o={cl((t - finds + 0.3) * 6)}>
                  <Pencil x={478} y={322} a={24} s={0.95} />
                  <HandUp />
                </Man>
                {t > two && (
                  <g fill="none" strokeLinecap="round" opacity={0.95}>
                    {['M1352 612L1508 756', 'M1508 612L1352 756'].map((d, i) => {
                      const q = pr(t, two + i * 0.14, two + 0.16 + i * 0.14, eo);
                      return q <= 0 ? null : (
                        <g key={d}>
                          <path d={d} pathLength={1} strokeDasharray={`${q} 2`} stroke={INK} strokeWidth={24} />
                          <path d={d} pathLength={1} strokeDasharray={`${q} 2`} stroke={RED} strokeWidth={14} />
                        </g>
                      );
                    })}
                  </g>
                )}
              </World>
            );
          },
        },
      ]}
    />
  );
};
/** Mira's upper hand again, over the pencil it holds */
export const HandUp: React.FC = () => (
  <g>
    <clipPath id="handup">
      <path d="M470 268L574 262V300L520 330L470 352L430 330Z" />
    </clipPath>
    <g clipPath="url(#handup)">
      <Pic id="write" x={0} y={0} w={574} />
    </g>
  </g>
);

/* 3 ------------------------------------------------ Rohan goes first: "I was doing my homework. I heard a crash …" */
export const S3: S = ({t}) => {
  const me = wd(3, 'I') - 0.05,
    doing = wd(3, 'doing'),
    home = wd(3, 'homework'),
    heard = wd(3, 'heard'),
    crash = wd(3, 'crash'),
    turned = wd(3, 'turned'),
    cat = wd(3, 'cat'),
    table = wd(3, 'table'),
    did = wd(3, 'did');
  const halo = (hx: number, hy: number, s = 1) => {
    const f = t > crash ? cl((t - crash) / 0.5) : 0,
      b = pr(t, crash + 0.55, crash + 0.85, back);
    return <Halo x={hx + f * 60 * (1 - b)} y={hy + (f * f * 130 * (1 - b) + sn(t, 2) * 4) * s} a={-9 + f * 60 * (1 - b)} s={s * popIn(t, me)} />;
  };
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(3) - 0.3, 980, 540, 1.06], [doing, 960, 560, 1.22]]);
            return (
              <Tea
                t={t}
                v={v}
                blur
                on={
                  <g>
                    <TrayV t={t} x={420} y={1000} s={0.66} />
                    <Cat t={t} x={1440} y={975} s={0.95} mood="sour" lx={-0.9} />
                    <Cup x={1180} y={992} s={0.85} />
                  </g>
                }
              >
                <Man t={t} id="swear" x={940} y={1140} k={0.78} mood={t > me ? 'happy' : 'calm'} lx={t > me + 0.3 ? 0 : 0.7} talk={t > me ? 1 : 0}>
                  {halo(270, -18, 1.25)}
                </Man>
              </Tea>
            );
          },
        },
        {
          a: doing,
          k: 'iris',
          x: 960,
          y: 400,
          c: '#4aa3e0',
          f: () => {
            const v = jolt(cam(t, [[doing, 1420, 560, 1.6], [crash - 0.1, 1400, 560, 1.7], [turned - 0.05, 1400, 540, 1.7], [cat - 0.18, 1280, 540, 1.7], [cat + 0.16, 640, 560, 1.6], [table + 0.5, 700, 540, 1.75], [did, 700, 540, 1.8]], 0.4), t, crash, 22, 0.6),
              back2 = t > turned + 0.05,
              flick = t > home + 0.36 && t < heard - 0.02;
            return (
              <g>
                {flick ? (
                  // what he does not say
                  <g>
                    <Place id="stadium" v={cam(t, [[0, 960, 560, 1.2]])} d={1} />
                    <Man t={t} id="swing" x={900} y={1010} k={0.62} mood="happy" lx={0.8} behind={<Bat x={64} y={512} a={70} s={0.98} />} />
                    <rect width={1920} height={1080} fill="#fff" opacity={0.25} />
                  </g>
                ) : (
                  <World id="salon" v={v}>
                    <Living t={t} u={back2 ? 9 : -1} rohan={false} cat={back2} catMood="wow" vase={back2 ? {} : false} />
                    {t > turned ? (
                      <Man t={t} id="point" x={RX + 20} y={1000} k={0.56} mood="shock" lx={-0.8} talk={0}>
                        {halo(520, 0, 0.9)}
                      </Man>
                    ) : (
                      <g>
                        <Man t={t} id="swing" x={RX - 60} y={1000} k={0.56} mood={t > crash ? 'shock' : 'proud'} lx={t > crash ? -0.9 : 0.6} ly={0.4} hop={t > crash ? 60 * Math.sin(cl((t - crash) / 0.35) * Math.PI) : 0}>
                          {halo(240, 0, 0.9)}
                        </Man>
                      </g>
                    )}
                    <g opacity={1}>
                      <Books x={RX + 60} y={1010} n={9} s={t > turned ? 0.001 : 1.02} t={t} wob={t > crash ? 5 : 0.3} />
                      {t <= turned && <Page x={RX + 40} y={560} w={230} h={90} n={2} a={-5} />}
                    </g>
                  </World>
                )}
                <Burst t={t} a={crash} x={90} y={560} r={330} c="#ffd84a" n={18} />
                <Frame t={t} k="rohan" />
                <Poster t={t} x={1330} y={mix(-640, 560, pr(t, wd(3, 'The', 2) + 0.3, did + 0.05, back))} a={mix(-24, 7, pr(t, wd(3, 'The', 2) + 0.3, did + 0.2, back))} s={1.35} />
              </g>
            );
          },
        },
      ]}
    />
  );
};

/* 4 ------------------------------------------------ The one who tells a story is the narrator … first person. We only get his eyes. */
export const S4: S = ({t}) => {
  const tells = wd(4, 'tells'),
    nar = wd(4, 'narrator'),
    rohan = wd(4, 'Rohan'),
    own = wd(4, 'own'),
    I = wd(4, 'I'),
    first = wd(4, 'first'),
    we = wd(4, 'We'),
    eyes = wd(4, 'eyes'),
    wall = wd(4, 'wall');
  const inPic = (z: number, here: boolean) => (
    <g>
      <World id="salon" v={cam(t, [[0, 700, 540, z]])}>
        <Living t={t} u={9} rohan={false} catMood="wow" />
        {here && <Man t={t} id="point" x={RX + 20} y={1000} k={0.56} mood="shock" lx={-0.8} />}
      </World>
      <Frame t={t} k="rohan" />
    </g>
  );
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(4) - 0.3, 960, 560, 1.02], [rohan, 960, 560, 1.06], [own + 0.3, 1160, 460, 1.3]]),
              p = pr(t, L(4) - 0.35, tells + 0.1, eo),
              into = pr(t, own - 0.25, own + 0.3, eio),
              x = mix(480, 1487, into),
              k = mix(0.66, 0.29, into);
            return (
              <World id="pages" v={v}>
                <Snap x={mix(960, 1270, p)} y={mix(540, 430, p)} k={mix(1.02, 0.5, p)} a={mix(0, 3, p) + sn(t, 5) * 0.6}>
                  {inPic(1.03, into < 0.02)}
                </Snap>
                <TrayV t={t} x={1640} y={985} s={0.6} />
                <Man t={t} id="swear" x={x} y={mix(1010, 672, into) - Math.sin(into * Math.PI) * 170} k={k} mood="happy" talk={t > tells && t < own ? 0.8 : 0} lx={0.1} sh={into ? 0 : 0.2} o={p} />
                {into < 0.05 && <Mic x={650} y={1020} h={560} s={cl(p)} />}
                <Plate t={t} a={nar} b={own - 0.1} x={1270} y={840} s={104} c="#ffd84a">
                  NARRATOR
                </Plate>
              </World>
            );
          },
        },
        {
          a: own + 0.3,
          k: 'iris',
          x: 1000,
          y: 480,
          c: '#4aa3e0',
          f: () => {
            const v = cam(t, [[own, 1000, 560, 1.04], [I, 1000, 560, 1.12], [we, 1040, 540, 1.2]]),
              g = pr(t, I - 0.1, I + 0.4, back);
            return (
              <g>
                <Place id="salon_blur" v={v} d={1} />
                <Layer v={v}>
                  <BigI x={820} y={985} s={2.35 * g} a={sn(t, 3) * 0.8} />
                  <Man t={t} id="swear" x={1190} y={1000} k={0.6} mood={t > I + 0.3 ? 'proud' : 'happy'} talk={t < I + 0.3 ? 0.8 : 0} lx={-0.6} a={-4 * g} />
                  <Burst t={t} a={I} x={820} y={620} r={330} c="#ffd84a" />
                </Layer>
                <Frame t={t} k="rohan" />
                <Plate t={t} a={first} x={960} y={150} s={104} c="#ffd84a">
                  FIRST PERSON
                </Plate>
              </g>
            );
          },
        },
        {
          a: we + 0.05,
          k: 'iris',
          x: 1010,
          y: 420,
          c: '#1f1a1d',
          f: () => {
            // from inside his head: he looks at the wall, and everything happens behind him
            const lid = Math.max(1 - pr(t, eyes - 0.35, eyes, eo), Math.sin(cl((t - eyes - 0.62) / 0.2) * Math.PI)),
              x = kf(t, [[we, 1450], [eyes - 0.2, 1450], [eyes + 0.1, 1330], [eyes + 0.75, 1330], [eyes + 1, 1450], [wall - 0.35, 1430], [wall + 0.02, 430]]),
              v = {cx: cl(x, 560, 1450), cy: x > 900 ? 420 : 250, z: 2.3},
              r = 330 * (1 - 0.94 * lid);
            return (
              <g>
                <Place id="salon" v={v} d={1} />
                <Layer v={v}>
                  <g transform="translate(430 250)">
                    <ellipse cx={5} cy={9} rx={9} ry={5} fill="#5a4580" opacity={0.4} />
                    <circle r={7} fill="#8a93a8" stroke={INK} strokeWidth={2.5} />
                  </g>
                </Layer>
                {/* shadows of everything that he misses */}
                {t > wall - 0.2 && (
                  <g opacity={0.3} transform={`translate(${mix(1900, 200, cl((t - wall + 0.15) / 0.7))} 640) scale(1.7)`} fill="#5a4580">
                    <path d="M-120 0Q-60 -60 60 -40Q110 -30 170 -70Q120 20 60 24Q-40 40 -120 0Z" />
                    <path d="M-150 -40L-160 -80L-130 -62H-108L-84 -82L-90 -38Q-80 -8 -110 0Q-160 4 -150 -40Z" />
                  </g>
                )}
                <path d={`M-20 -20H1940V1100H-20ZM150 540A375 ${r} 0 1 0 900 540A375 ${r} 0 1 0 150 540ZM1020 540A375 ${r} 0 1 0 1770 540A375 ${r} 0 1 0 1020 540Z`} fill="#dc9a68" fillRule="evenodd" stroke={INK} strokeWidth={16} />
                {[525, 1395].map((c) => (
                  <path key={c} d={`M${c - 330} ${540 - r - 60}Q${c} ${540 - r - 150} ${c + 330} ${540 - r - 60}`} stroke="#1f1a1d" strokeWidth={54} strokeLinecap="round" fill="none" />
                ))}
                <path d="M-20 -20H1940V60L1700 150L1560 60L1360 170L1180 60L960 150L760 50L560 170L380 60L200 150L-20 60Z" fill="#1f1a1d" />
                <Frame t={t} k="rohan" />
              </g>
            );
          },
        },
      ]}
    />
  );
};

/* 5 ------------------------------------------------ So he did not see it fall. He guessed. And he has left something out … a cricket bat. */
export const S5: S = ({t}) => {
  const see = wd(5, 'see'),
    guess = wd(5, 'guessed'),
    and = wd(5, 'And'),
    left = wd(5, 'left'),
    home = wd(5, 'homework'),
    looks = wd(5, 'looks'),
    much = wd(5, 'much'),
    bat = wd(5, 'cricket');
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(5) - 0.3, 900, 560, 1.06], [see, 760, 600, 1.2], [and, 820, 600, 1.24]]),
              p = pr(t, see - 0.15, see + 0.25, back),
              g = cl((t - guess + 0.35) / 1.1);
            return (
              <g>
                <Place id="salon_blur" v={v} d={1} />
                <Layer v={v}>
                  <Table>
                    <Marks />
                  </Table>
                  {p > 0 && (
                    <g>
                      <Ghost t={t} x={332} y={690} a={-8} s={0.8 * p} o={0.35} />
                      <Ghost t={t} x={280} y={790} a={-42} s={0.8 * p} o={0.6} />
                      <Ghost t={t} x={262} y={905} a={-80} s={0.8 * p} />
                      <Quest x={420} y={330 + sn(t, 1.6) * 8} s={250 * p} a={sn(t, 2) * 6} />
                    </g>
                  )}
                  <CrayonCat x={700} y={650} s={1.05} p={g} />
                  <Man t={t} id="point" x={1200} y={1000} k={0.6} mood={t > guess ? 'sly' : 'worry'} lx={-0.9} ly={0.2}>
                    <Pencil x={14} y={214 + sn(t, 0.22) * (g > 0 && g < 1 ? 16 : 0)} a={118} s={0.9} l={90} />
                  </Man>
                </Layer>
              </g>
            );
          },
        },
        {
          a: and,
          k: 'slide',
          f: () => {
            // she goes round him; he turns; she goes round again
            const v = cam(t, [[and, 960, 540, 1.06], [left, 960, 540, 1.16], [looks, 960, 540, 1.22], [bat - 0.1, 900, 580, 1.36], [bat + 0.4, 800, 580, 1.56], [LE(5) + 0.4, 790, 585, 1.64]], 0.5),
              flip = t > home + 0.42,
              turn = t > home + 0.42 ? Math.abs(Math.cos(cl((t - home - 0.42) / 0.26) * Math.PI)) : 1,
              mx = kf(t, [[and - 0.2, 420], [left, 560], [left + 0.35, 560], [home + 0.3, 1400], [looks, 1400], [much + 0.25, 440]]),
              right = t > left + 0.75 && t < looks + 0.35,
              shy = t > bat;
            return (
              <Tea
                t={t}
                v={v}
                on={
                  <g>
                    <TrayV t={t} x={1500} y={985} s={0.66} />
                    <Cup x={330} y={990} s={0.85} />
                  </g>
                }
              >
                <Man t={t} id="peer" x={mx} y={1100} k={0.66} flip={right} mood={shy ? 'sly' : 'think'} lx={right ? -0.8 : 0.8} ly={0.3} hop={Math.abs(Math.sin(mx * 0.02)) * 14} seed={1.4} />
                <g transform={`translate(1000 0) scale(${Math.max(0.12, turn)} 1) translate(-1000 0)`}>
                  <Man
                    t={t}
                    id="swear"
                    x={1000}
                    y={1090}
                    k={0.68}
                    flip={flip}
                    mood={shy ? 'worry' : t > home + 0.4 ? 'sly' : 'happy'}
                    lx={shy ? -0.9 : right ? 0.9 : -0.9}
                    behind={
                      <g>
                        <Bat x={428} y={420} a={-46} s={0.95} thread t={t} />
                        <path d="M646 642L652 700" stroke={INK} strokeWidth={6} />
                        <g transform={`rotate(${sn(t, 1.3) * 10} 652 700)`}>
                          <Page x={652} y={764} w={120} h={140} n={4} a={6} />
                        </g>
                      </g>
                    }
                  >
                    {shy && <Sweat t={t} x={270} y={70} s={1.3} />}
                  </Man>
                </g>
                <Burst t={t} a={bat} x={735} y={760} r={190} c="#ffd84a" />
              </Tea>
            );
          },
        },
      ]}
    />
  );
};

/* 6 ------------------------------------------------ But the cat will not talk, so Mira writes for him. "I am a hunter …" */
const Vines: React.FC<{t: number; x: number; swing: number}> = ({t, x, swing}) => (
  <g stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none">
    <path d={`M${x} -80Q${x + 40 + swing} 100 ${x + swing * 0.6} 250`} strokeWidth={34} />
    <path d={`M${x} -80Q${x + 40 + swing} 100 ${x + swing * 0.6} 250`} stroke="#4c8f3f" strokeWidth={22} />
    {[0.2, 0.45, 0.7].map((q, i) => (
      <path key={q} transform={`translate(${x + 24 + swing * q} ${-40 + q * 330}) rotate(${i % 2 ? 150 : 20})`} d="M0 0Q50 -44 96 0Q50 40 0 0Z" fill="#62bb46" />
    ))}
  </g>
);
export const S6: S = ({t}) => {
  const talk = wd(6, 'talk'),
    mira = wd(6, 'Mira'),
    writes = wd(6, 'writes'),
    I = wd(6, 'I'),
    hunter = wd(6, 'hunter'),
    A = wd(6, 'A'),
    beast = wd(6, 'beast'),
    pre = wd(6, 'pretending'),
    tassel = wd(6, 'tassel'),
    moved = wd(6, 'moved'),
    caught = wd(6, 'caught'),
    app = wd(6, 'applause'),
    crash = wd(6, 'crash');
  const swing = t > moved - 0.1 ? Math.sin((t - moved + 0.1) * 7) * 26 * Math.exp(-(t - moved) * 0.4) : sn(t, 3) * 2;
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(6) - 0.3, 1000, 640, 1.34], [mira, 980, 640, 1.28], [I, 900, 640, 1.2]]),
              pull = pr(t, mira + 0.1, writes + 0.1, eio);
            return (
              <Desk
                t={t}
                v={v}
                on={
                  <g>
                    <TrayV t={t} x={1590} y={985} s={0.62} />
                    <Notebook x={mix(1080, 860, pull)} y={948} s={0.95} n={kf(t, [[writes, 0], [I + 0.3, 3]])} m={3} />
                    <Cat t={t} x={1180 + pull * 50} y={962 + Math.sin(cl((t - mira - 0.1) / 0.5) * Math.PI) * -30} s={1.25} back={t < writes + 0.2} mood="sour" lx={-0.8} a={Math.sin(cl((t - mira - 0.1) / 0.6) * Math.PI) * -9} />
                    {t > writes - 0.1 && <HopI t={t} stops={[[writes, 640, 700, 0.1], [writes + 0.65, 560, 985, 0.72], [I + 5, 560, 985, 0.72]]} up={260} spin={-200} />}
                  </g>
                }
              >
                <Man t={t} id="write" x={640} y={1210} k={0.72} mood={t > writes ? 'happy' : t > talk ? 'worry' : 'think'} lx={0.9} ly={0.4}>
                  <Pencil x={478} y={322} a={24} s={0.95} />
                  <HandUp />
                </Man>
              </Desk>
            );
          },
        },
        {
          a: I - 0.12,
          k: 'iris',
          x: 560,
          y: 800,
          c: '#ff9d84',
          f: () => {
            const v = cam(t, [[I - 0.1, 700, 640, 1.2], [hunter + 0.3, 700, 640, 1.42], [A, 760, 620, 1.36], [beast + 0.1, 1060, 520, 1.4], [pre, 1080, 500, 1.5], [tassel + 0.3, 1100, 480, 1.56], [moved, 1040, 540, 1.34], [caught, 1000, 540, 1.1]], 0.6),
              part = pr(t, I + 0.05, hunter, back);
            return (
              <g>
                <World id="jungle" v={v}>
                  <Beams t={t} x={990} y={330} r={900} o={0.3} n={9} />
                  <Vines t={t} x={1250} swing={swing} />
                  <Tassel t={t} x={1250 + swing * 0.6} y={236} s={mix(2.3, 2.1, pr(t, pre, pre + 0.3))} a={-swing * 0.8} face={t > moved ? 'wow' : t > pre ? 'shy' : 'beast'} cord={26} />
                  {t > beast - 0.1 && t < pre && <Burst t={t} a={beast - 0.05} x={1250} y={420} r={250} c={RED} n={14} />}
                  <Cat t={t} x={660} y={960} s={1.75} mood={t > moved ? 'wow' : 'hunt'} paint lx={t > A ? 0.9 : 0} ly={t > A ? -0.6 : 0} a={t > moved + 0.3 ? sn(t, 0.16) * 2 : 0} />
                </World>
                {/* the leaves part */}
                {[-1, 1].map((d) => (
                  <g key={d} transform={`translate(${960 + d * (240 + part * 520)} 1120) rotate(${d * (10 + part * 26) + sn(t, 3) * 1.5})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
                    {[-34, -8, 20].map((a, i) => (
                      <g key={a} transform={`rotate(${a})`}>
                        <path d="M0 0Q-150 -330 0 -900Q150 -330 0 0Z" fill={['#3f9a4a', '#62bb46', '#4fae52'][i]} />
                        <path d="M0 -40V-800" stroke="#2a6e36" fill="none" />
                      </g>
                    ))}
                  </g>
                ))}
                <Frame t={t} k="cat" />
              </g>
            );
          },
        },
        {
          a: caught - 0.12,
          f: () => {
            const q = cl((t - caught + 0.12) / (app - caught + 0.06)),
              v = cam(t, [[caught - 0.2, 1040, 540, 1.1], [app, 960, 520, 1.2]]),
              x = mix(480, 1500, q),
              bite = q > 0.48;
            return (
              <g>
                <World id="jungle" v={v}>
                  <Vines t={t} x={1010} swing={swing + (bite ? 40 : 0)} />
                  {!bite && <Tassel t={t} x={1010 + swing * 0.6} y={236} s={1.9} a={-swing} face="wow" cord={26} />}
                  <g stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.75}>
                    {[...Array(9)].map((_, i) => (
                      <path key={i} d={`M${x - 330 - rnd(i) * 200} ${mix(760, 420, Math.sin(q * Math.PI)) + (i - 4) * 38}h${-170 - rnd(i * 3) * 200}`} />
                    ))}
                  </g>
                  <CatLeap t={t} x={x} y={820 - Math.sin(q * Math.PI) * 400} a={mix(-30, 26, q)} s={1.7} flip bite={bite} paint mood="hunt" />
                </World>
                <Frame t={t} k="cat" />
              </g>
            );
          },
        },
        {
          a: app - 0.06,
          k: 'iris',
          x: 1300,
          y: 700,
          c: '#ffe08a',
          f: () => {
            const v = jolt(cam(t, [[app, 960, 640, 1.12], [LE(6) + 0.3, 960, 640, 1.3]]), t, crash, 16),
              f = cl((t - crash + 0.35) / 0.75);
            return (
              <g>
                <World id="stadium" v={v}>
                  <Crowd t={t} k="cat" />
                  {/* far away, and not worth a look */}
                  <g opacity={0.85} transform={`translate(${1560 - f * 30} ${360 + f * f * 420}) rotate(${-f * 130})`}>
                    <Vase t={t} x={0} y={60} s={0.42} />
                  </g>
                  <Beams t={t} x={960} y={720} r={620} o={0.5} />
                  <g stroke={INK} strokeWidth={8} strokeLinejoin="round">
                    <path d="M690 890V990Q960 1040 1230 990V890Z" fill="#d9971c" />
                    <ellipse cx={960} cy={890} rx={270} ry={38} fill="#ffd84a" />
                    <path d="M930 948L960 926L990 948L980 984H940Z" fill="#fff6d0" strokeWidth={5} />
                  </g>
                  <Cat t={t} x={960} y={900} s={1.5} mood="proud" bite bow={0.5 + 0.5 * Math.sin((t - app) * 5 - 1.4)} />
                  {[...Array(7)].map((_, i) => {
                    const p = cl((t - app - 0.1 - i * 0.2) / 0.6);
                    return p <= 0 ? null : <Rose key={i} x={mix(i % 2 ? 1900 : 20, 700 + i * 88, p)} y={mix(560, 925 + (i % 3) * 14, p) - Math.sin(p * Math.PI) * 320} a={p * 500 + i * 30} s={1.1} />;
                  })}
                </World>
                <Petals t={t} a={app} n={40} />
                <Frame t={t} k="cat" />
              </g>
            );
          },
        },
      ]}
    />
  );
};
