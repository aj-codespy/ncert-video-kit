// "Why won't the jelly set when pineapple is invited?" 22 lines, 22 scenes.
// Every moment is tied to a spoken word: wd(line, 'word').
import React from 'react';
import {Confetti, Cross, Glow, LE, Layer, Motes, Pic, Place, Point, Poof, Pop, Rays, Recap, Shimmer, Spark, Sparks, back, cl, ei, eio, eo, fly, knock, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {Actor, Agar, Bag, Book, CORAL, Cake, Clock, Cube, Dish, Drop1, Enzyme, Flake, Fruit, GOLD2, Ghost, Glass, Guest, INK, Jelly, Mini, Mould, Note, PINK, Packet, Pad, Paint, PartyHat, Pencil, Pineapple, Print, Room, SKIN, Shots, Slump, SpoonProp, TEAL, Thermo, Thought, Thread, Tin, Umbrella, Uncle, VIOLET, Wet, hand, lin, popIn, settle, step, wave, wpts, poly, type P2} from './cast';

type T = {t: number};
const W = wd;
const NAVY = '#2c4d86';

/** big words that keep their spaces */
const Big: React.FC<React.ComponentProps<typeof Pop>> = (p) => <Pop {...p}>{p.children.replace(/ /g, '\u00a0')}</Pop>;
/** jelly mix running along a path; p = how far */
const Stream: React.FC<{d: string; p: number; w?: number}> = ({d, p, w = 40}) =>
  p <= 0 ? null : (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} pathLength={1} strokeDasharray={`${p} 3`} stroke="#b46c10" strokeWidth={w + 10} />
      <path d={d} pathLength={1} strokeDasharray={`${p} 3`} stroke="#ffc93f" strokeWidth={w} />
      <path d={d} pathLength={1} strokeDasharray={`${p} 3`} stroke="#fff0ae" strokeWidth={w * 0.22} transform={`translate(${-w * 0.08} ${-w * 0.24})`} />
    </g>
  );
/** drops thrown from a point */
const Splash: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; g?: number; r?: number; dir?: number; seed?: number}> = ({t, a, x, y, n = 14, v = 620, g = 1500, r = 13, dir = 0, seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > 1.1) return null;
  return (
    <g fill="#ffc93f" stroke="#b46c10" strokeWidth={3.5}>
      {[...Array(n)].map((_, i) => {
        const an = -Math.PI / 2 + dir + (rnd(i + seed) - 0.5) * 1.9,
          s = v * (0.45 + 0.55 * rnd(i * 3 + seed));
        return <circle key={i} cx={x + Math.cos(an) * s * d} cy={y + Math.sin(an) * s * d + (g * d * d) / 2} r={r * (0.45 + 0.7 * rnd(i * 7 + seed)) * cl((1.1 - d) * 4)} />;
      })}
    </g>
  );
};

/* ================= 0 the jelly runs away ================= */
const S0: React.FC<T> = ({t}) => {
  // a magician's bob: down behind the table, and up with the mould
  const li = W(0, 'lifts'),
    up = pr(t, li, W(0, 'mould') + 0.35, eio),
    dip = pr(t, li - 0.42, li - 0.04, ei),
    foot = mix(2092, 1470, up),
    rim = hand('lift', 905, foot, 0.9, 281, 86)[1],
    run = pr(t, W(0, 'jelly') + 0.1, W(0, 'into') + 0.1, lin),
    into = pr(t, W(0, 'into'), W(0, 'handbag') - 0.15, lin),
    fill = pr(t, W(0, "somebody's"), W(0, 'handbag') + 0.4),
    shutB = pr(t, W(0, 'handbag') + 0.55, W(0, 'handbag') + 0.8),
    clap = W(0, 'clap'),
    fo = W(0, 'fountain');
  const road = 'M905 902Q800 930 700 936T545 962',
    leap = 'M545 962Q500 962 486 880Q470 800 432 806Q398 812 396 902';
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="0"
        list={[
          {
            at: 0,
            el: () => (
              <Room t={t} id="terrace" k="0a" v={knock(fly(t, [[0, 960, 560, 1.06], [2.2, 930, 560, 1.28], [3.6, 860, 560, 1.16], [5.4, 700, 620, 1.3], [7.2, 630, 660, 1.36]], 0.7), t, 1.95, 10)} behind={t < li ? <Actor t={t} id="plan" x={905} y={1440 + dip * 660} s={0.88} mood="sly" lx={2} /> : <Actor t={t} id="lift" x={905} y={foot} s={0.9} mood={t < li + 0.4 ? 'smile' : t < 3.2 ? 'shock' : 'worry'} lx={t > 3.2 ? -5 : 0} ly={t > 2.1 ? 6 : 2} hold={rim < 800 ? <Mould x={281} y={90} a={98} h={186} /> : null} />}>
                <Dish x={905} y={902} a={122} />
                <Stream d={road} p={run} w={46} />
                <Stream d={leap} p={into} w={30} />
                {t > li && <Slump t={t} x={905} y={900} a={80} h={156} r={-6} p={pr(t, li - 0.1, li + 0.42, lin) * (1 - 0.35 * pr(t, W(0, 'handbag'), W(0, 'handbag') + 0.8))} />}
                {rim >= 800 && <Mould x={905} y={Math.min(900, rim)} a={98 * 0.9} h={186 * 0.9} />}
                <Splash t={t} a={li + 0.3} x={905} y={850} v={430} />
                {[0, 1, 2].map((i) => (
                  <g key={i} transform={`translate(${655 - i * 78 + settle(t, W(0, 'Across') + i * 0.2, 9, 0.3)} ${902 + i * 9}) scale(.3)`}>
                    <Glass t={t} x={0} y={0} fill={0} />
                  </g>
                ))}
                <Bag t={t} x={398} y={1012 + settle(t, W(0, 'handbag'), 8, 0.3)} s={0.86} open={1 - shutB} full={fill * (1 - shutB)} a={settle(t, W(0, 'handbag') + 0.6, 6, 0.35)} />
                {t > W(0, 'handbag') + 0.75 && <circle cx={398 + sn(t, 0.7) * 8} cy={925 - (t - W(0, 'handbag') - 0.75) * 120} r={13} fill="#ffe795" stroke="#b46c10" strokeWidth={3} opacity={1 - pr(t, W(0, 'handbag') + 1.3, W(0, 'handbag') + 1.6)} />}
                <Guest t={t} x={1290} y={1000} n={1} s={0.95} a={-3} />
                <Guest t={t} x={1590} y={1010} n={0} s={1} a={3} />
              </Room>
            ),
          },
          {
            at: W(0, 'guests') - 0.25,
            cut: true,
            el: () => (
              <Room t={t} id="terrace" k="0b" v={fly(t, [[7.3, 900, 560, 1.12], [9, 930, 590, 1.2], [11.4, 900, 620, 1.32]], 0.8)} behind={<Actor t={t} id="shock" x={905} y={1420} s={0.88} mood={t < fo - 0.7 ? 'shock' : 'worry'} lx={sn(t, 1.7) * 6} ly={2} sq={settle(t, W(0, 'guests'), 0.03, 0.3)} />}>
                <Slump t={t} x={905} y={902} a={86} h={170} p={1} r={-6} />
                {/* the fountain: the stream jumps, and somebody is thirsty */}
                <Stream d="M905 902Q800 930 730 935Q640 940 610 800Q575 640 500 700Q470 730 470 830" p={pr(t, W(0, 'think') - 0.1, fo + 0.1, lin)} w={26} />
                <Splash t={t} a={fo + 0.05} x={470} y={800} v={300} n={9} />
                <g transform="translate(470 905) scale(.46)">
                  <path d="M-150 330L-6 6" stroke={INK} strokeWidth={104} strokeLinecap="round" />
                  <path d="M-150 330L-6 6" stroke="#79c3bd" strokeWidth={90} strokeLinecap="round" />
                  <Glass t={t} x={0} y={0} soup fill={pr(t, fo, fo + 0.7)} />
                  <path d="M-84 -60Q-92 -112 -52 -116H54Q74 -110 58 -92H8Q74 -84 56 -62H4Q66 -52 48 -32H-30Q-76 -26 -84 -60Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
                </g>
                {[
                  [190, 1010, 3],
                  [1160, 1015, 1],
                  [1420, 990, 5],
                  [1690, 1010, 4],
                ].map(([x, y, n], i) => (
                  <Guest key={i} t={t} x={x} y={y} n={n} s={0.95} clap={pr(t, clap - 0.25 + i * 0.07, clap + i * 0.07, eo)} />
                ))}
                <Confetti t={t} a={clap + 0.1} x={960} y={300} n={34} v={700} />
              </Room>
            ),
          },
        ]}
      />
    </g>
  );
};

/* ================= 1 the third flood, and Nani's present ================= */
const S1: React.FC<T> = ({t}) => {
  const x = mix(330, 1130, pr(t, 10.9, W(1, 'Sunday') + 0.6, lin)),
    th = pr(t, W(1, 'her', 2) - 0.35, W(1, 'grandmother') + 0.1, back),
    lit = pr(t, W(1, 'turns'), W(1, 'ninety') + 0.3),
    rise = popIn(t, W(1, 'pineapple') - 0.1, 0.7),
    bow = pr(t, W(1, 'up') + 0.1, W(1, 'up') + 0.45),
    fall = pr(t, W(1, 'up') + 0.55, W(1, 'up') + 0.95, ei);
  const v = fly(t, [[10.6, 800, 560, 1.12], [12.4, 960, 590, 1.18], [14.2, 1040, 610, 1.2]]);
  return (
    <g>
      <Paint />
      <Room
        t={t}
        id="kitchen"
        k="1a"
        v={v}
        behind={
          <g>
            {/* the month on the wall: three splashes, and a ring round Sunday */}
            <g transform={`translate(1090 330) rotate(${sn(t, 3.3) * 1.2 - 2}) scale(1.12)`}>
              <rect x={-150} y={-160} width={300} height={320} rx={14} fill="#fff" stroke={INK} strokeWidth={6} />
              <rect x={-150} y={-160} width={300} height={62} rx={14} fill={PINK} stroke={INK} strokeWidth={6} />
              {[...Array(20)].map((_, i) => (
                <rect key={i} x={-130 + (i % 5) * 54} y={-78 + Math.floor(i / 5) * 56} width={44} height={44} rx={7} fill="#e8eef6" />
              ))}
              {[3, 7, 14].map((d, i) => {
                const p = popIn(t, W(1, i === 0 ? 'It' : i === 1 ? 'is' : 'third') + i * 0.05);
                return (
                  <g key={d} transform={`translate(${-108 + (d % 5) * 54} ${-56 + Math.floor(d / 5) * 56}) scale(${p})`}>
                    <path d="M-30 -4Q-34 -26 -14 -22Q-6 -42 8 -24Q32 -30 28 -6Q42 10 20 16Q14 36 -4 22Q-28 32 -26 12Q-40 6 -30 -4Z" fill="#ffc93f" stroke="#b46c10" strokeWidth={4} />
                  </g>
                );
              })}
              <circle cx={108} cy={112} r={34 * popIn(t, W(1, 'Sunday') - 0.1)} fill="none" stroke="#e0364f" strokeWidth={9} />
            </g>
            <Actor t={t} id="stride" x={x} y={1455 - step(t)} s={0.86} mood={t < W(1, 'flood') ? 'worry' : 'stern'} lx={3} ly={6} a={sn(t, 0.84) * 1.2}>
              <Mould x={640} y={446} a={96} h={180} />
            </Actor>
          </g>
        }
      >
        {[430, 800, 1200].map((px, i) => {
          const a = W(1, 'It') - 0.25 + i * 0.32;
          return (
            <g key={i}>
              <Slump t={t} x={px} y={1012} a={62 * popIn(t, a)} h={60} p={1} />
              <g transform={`translate(${px + 118} ${1030}) scale(${popIn(t, a + 0.15)})`}>
                <Wet x={0} y={0} s={0.82} a={settle(t, a + 0.15, 9, 0.3)} />
              </g>
            </g>
          );
        })}
      </Room>
      {t > W(1, 'her', 2) - 0.4 && (
        <Thought t={t} x={960} y={530} w={960} h={530} p={th} id="t1" plain>
          <g transform="translate(-960 -540)">
            <Room
              t={t}
              id="party"
              k="1b"
              v={fly(t, [[14, 900, 640, 1.12], [16.6, 860, 650, 1.24], [18, 980, 650, 1.14], [21, 1000, 660, 1.2]])}
              behind={
                <g>
                <Rays x={1240} y={760} n={12} r={400} c="#fff3b0" o={0.55 * rise * (1 - fall)} a={t * 8} />
                <Actor t={t} id="spoon" x={900} y={1370} s={0.86} mood={t > W(1, 'jelly') ? 'joy' : 'smile'} lx={4} ly={2} hold={<SpoonProp a={sn(t, 1.9) * 5} />} />
                </g>
              }
            >
              <Cake t={t} x={590} y={962} s={0.9} lit={lit} />
              {rise > 0 && (
                <g transform={`translate(1240 ${950}) scale(${rise})`}>
                  <Dish x={0} y={2} a={170} />
                  <Jelly t={t} x={0} y={0} a={128} h={320 * (1 + 0.04 * settle(t, W(1, 'stands'), 1, 0.4))} wob={sn(t, 0.9) * 8 + bow * 60 * (1 - fall)} medal tilt={fall * 82} />
                </g>
              )}
              <Sparks t={t} n={14} x={960} y={420} w={460} h={300} seed={3} c="#fff3b0" />
            </Room>
          </g>
        </Thought>
      )}
      <Big t={t} a={W(1, 'ninety') - 0.05} b={W(1, 'Nani') + 0.5} x={1330} y={330} s={190} c="#ffd23a" edge={INK} r={6}>
        90
      </Big>
    </g>
  );
};

/* ================= 2 who was at every party? ================= */
const PartyShot: React.FC<{t: number; n: number}> = ({t, n}) => (
  <g>
    <clipPath id={'ps' + n}>
      <rect x={-116} y={-124} width={232} height={190} />
    </clipPath>
    <rect x={-132} y={-140} width={264} height={272} rx={6} fill="#fff" stroke={INK} strokeWidth={5} />
    <g clipPath={`url(#ps${n})`}>
      <g transform="translate(-126 -130) scale(.26)">
        <Pic id="terrace" x={-300 - n * 190} y={-150} w={1700} />
      </g>
      <rect x={-116} y={34} width={232} height={40} fill="#fdf8f2" />
      {n < 2 ? <Pineapple t={t} x={44} y={52} s={0.46} seed={n} /> : <Pineapple t={t} x={10} y={52} s={0.46} seed={n} a={-3} />}
      {n === 0 && <Fruit x={-46} y={56} kind="orange" s={0.82} />}
      {n === 1 && <Fruit x={-46} y={56} kind="berry" s={0.82} />}
      {n === 2 && (
        <g transform="translate(16 62)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
          {[-40, -14, 14, 40].map((a) => (
            <path key={a} d="M0 -58Q-15 -92 0 -112Q15 -92 0 -58Z" fill="#7cc46e" transform={`rotate(${a} 0 -50)`} />
          ))}
          <path d="M-52 -62H52L38 0H-38Z" fill="#7fb6dc" />
        </g>
      )}
    </g>
    <path d="M-60 100H60" stroke="#c9d3df" strokeWidth={9} strokeLinecap="round" />
  </g>
);
const S2: React.FC<T> = ({t}) => {
  const or = W(2, 'Oranges'),
    st = W(2, 'Strawberries'),
    pi = W(2, 'pineapple');
  const book = (late: boolean) => (
    <g>
      <Place id="kitchen_blur" v={fly(t, [[20, 960, 540, 1.1], [31, 1060, 560, 1.3]])} d={1} />
      <Layer v={late ? fly(t, [[29, 940, 560, 1.06], [31.2, 960, 560, 1.13]]) : fly(t, [[20.3, 860, 540, 1.02], [23, 900, 545, 1.06], [26, 1010, 560, 1.14]])}>
        <Book t={t} x={1210} y={560} a={3 + sn(t, 5) * 0.5} s={1.02}>
          <g transform={`translate(0 -222) scale(${late ? 1 : popIn(t, W(2, 'assistant') - 0.1)})`}>
            <Print x={0} y={18} s={56} c="#b9446a">
              WHO CAME?
            </Print>
          </g>
          {[0, 1, 2].map((n) => {
            const a = W(2, 'fruit') - 0.25 + n * 0.26,
              p = late ? 1 : pr(t, a, a + 0.3, eo);
            return p <= 0 ? null : (
              <g key={n} transform={`translate(${-280 + n * 280} ${-10 + (n % 2) * 30 - (1 - p) * 700}) rotate(${(n - 1) * -5 + (1 - p) * 40 + settle(t, a + 0.28, 5, 0.3)})`}>
                <PartyShot t={t} n={n} />
                {late &&
                  (() => {
                    const r = W(2, 'every', 2) - 0.3 + n * 0.24,
                      q = pr(t, r, r + 0.22, eo);
                    return q > 0 && <ellipse cx={n < 2 ? 46 : 14} cy={-24} rx={mix(170, 68, q)} ry={mix(210, 96, q)} fill="none" stroke="#e0364f" strokeWidth={12} opacity={q} transform={`rotate(${n * 14 - 12})`} />;
                  })()}
              </g>
            );
          })}
        </Book>
        <Actor t={t} id="list" x={late ? 400 : 440} y={1370} s={0.94} mood={late ? 'sly' : t > W(2, 'checks') ? 'stern' : 'calm'} flip lx={late ? 5 : 4} ly={t > W(2, 'checks') ? 5 : 0} hold={<Pencil t={t} busy={t > W(2, 'checks') ? 1 : 0.2} />}>
          <Pad t={t} />
        </Actor>
      </Layer>
    </g>
  );
  const hop = (a: number, x: number) => -Math.abs(Math.sin(((t - a) / 0.34) * Math.PI)) * 46 * cl(Math.abs(x - 760) / 60);
  const guest = (a: number, out: number) => mix(1700, 760, pr(t, a - 0.3, a + 0.35, eo)) - 1100 * pr(t, out, out + 0.55, ei);
  const xo = guest(or, W(2, 'once') + 0.35),
    xs = guest(st, W(2, 'once', 2) + 0.05),
    yy = (x: number) => 935 - (x - 760) * 0.1;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="2"
        list={[
          {at: 0, el: () => book(false)},
          {
            at: or - 0.35,
            x: 1240,
            y: 560,
            c: GOLD2,
            el: () => (
              <Room t={t} id="terrace" k="2b" v={fly(t, [[25, 860, 700, 1.45], [28, 830, 720, 1.52], [30, 850, 700, 1.6]])}>
                <g transform={`translate(${xo} ${yy(xo) + hop(or, xo)})`}>
                  <Fruit x={0} y={0} kind="orange" s={1.5} a={sn(t, 0.4) * 9} />
                </g>
                {t > or + 1 && (
                  <g transform={`translate(${xs} ${yy(xs) + hop(st, xs)})`}>
                    <Fruit x={0} y={0} kind="berry" s={1.55} a={sn(t, 0.4) * 9} />
                  </g>
                )}
                {(() => {
                  const x = mix(1700, 860, pr(t, W(2, 'Fresh') - 0.1, pi + 0.3, eo));
                  return <Pineapple t={t} x={x} y={yy(x) - Math.abs(Math.sin(((t - pi) / 0.3) * Math.PI)) * 30 * (1 - pr(t, pi, pi + 0.35))} s={1.12} a={settle(t, pi + 0.3, 7, 0.34)} />;
                })()}
                <Poof t={t} a={pi + 0.28} x={860} y={930} r={130} n={9} />
              </Room>
            ),
          },
          {at: W(2, 'came', 3) + 0.05, x: 960, y: 560, c: PINK, el: () => book(true)},
        ]}
      />
      <Big t={t} a={W(2, 'who')} b={W(2, 'Kabir') - 0.1} x={1290} y={520} s={200} c="#ffd23a" edge={INK} r={-5}>
        WHO?
      </Big>
    </g>
  );
};

/* ================= 3 two glasses ================= */
const Jug: React.FC<{x: number; y: number; a: number; o: number}> = ({x, y, a, o}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} strokeLinejoin="round">
    <path d="M70 -150Q150 -140 130 -60Q118 -20 66 -30" fill="none" stroke="#6d8aa0" strokeWidth={20} />
    <path d="M-70 -120L-58 0H62L72 -120Z" fill="url(#pjJel)" />
    <path d="M-104 -206L-72 -170L-60 4H64L78 -200Z" fill="url(#pjGla)" stroke="#6d8aa0" strokeWidth={7} />
    <path d="M-52 -160L-42 -30" stroke="#fff" strokeWidth={10} opacity={0.8} strokeLinecap="round" />
  </g>
);
const S3: React.FC<T> = ({t}) => {
  const tw = W(3, 'two'),
    fr = W(3, 'fresh'),
    ho = W(3, 'hours'),
    wo = W(3, 'wobbles'),
    sp = W(3, 'splashes');
  const f1 = pr(t, tw - 0.2, tw + 0.6, lin),
    f2 = pr(t, W(3, 'the') - 0.1, W(3, 'jelly') + 0.1, lin),
    jx = mix(760, 1080, pr(t, tw + 0.6, W(3, 'the') - 0.1)),
    jug = pr(t, 31.2, 31.8, eo) * (1 - pr(t, W(3, 'jelly') + 0.3, W(3, 'jelly') + 0.6)),
    turn = pr(t, W(3, 'Four') - 0.1, W(3, 'one', 2) - 0.1, lin);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="3"
        list={[
          {
            at: 0,
            el: () => (
              <Room t={t} id="kitchen" k="3a" v={fly(t, [[30.5, 860, 600, 1.12], [33.9, 960, 620, 1.18], [34.8, 1010, 630, 1.28], [36.4, 1020, 630, 1.32]])} behind={<Actor t={t} id="offer" x={jug > 0 && t < fr ? jx + 296 : 1376} y={1440} s={0.88} mood={t > fr ? 'sly' : 'smile'} lx={-5} ly={6} />}>
                <Glass t={t} x={690} y={1018} s={0.94} fill={f1} />
                <Glass t={t} x={1010} y={1018} s={0.94} fill={f2} cubes={0} />
                {[0, 1, 2].map((i) => {
                  const a = fr - 0.1 + i * 0.16,
                    p = pr(t, a, a + 0.34, ei);
                  return p <= 0 ? null : <Cube key={i} x={mix(1130, 985 + i * 25, p)} y={mix(640, 975 - (i % 2) * 58, p) + (p >= 1 ? sn(t, 2, i * 0.3) * 4 : 0)} s={0.62} a={i * 50 + (1 - p) * 200} />;
                })}
                <Splash t={t} a={fr + 0.2} x={1010} y={830} v={330} n={8} r={9} />
                {jug > 0 && <Jug x={jx + 96} y={mix(560, 700, jug)} a={-34 * cl(jug * 1.4 - 0.4)} o={jug} />}
                {((t > tw - 0.2 && t < tw + 0.6) || (t > W(3, 'the') - 0.1 && t < W(3, 'jelly') + 0.1)) && <Stream d={`M${jx - 62} 640Q${jx - 74} 720 ${jx - 70} 1000`} p={1} w={14} />}
              </Room>
            ),
          },
          {
            at: W(3, 'Four') - 0.25,
            x: 1010,
            y: 760,
            c: '#cfe8f7',
            el: () => (
              <Place id="fridge" v={fly(t, [[35.6, 940, 660, 1.5], [37.6, 940, 690, 1.56]])} d={1}>
                <Glow x={940} y={560} r={420} c="#ffffff" o={0.5 + 0.35 * Math.sign(sn(t, 0.55))} />
                <Glass t={t} x={770} y={1000} s={1.12} />
                <Glass t={t} x={1110} y={1000} s={1.12} cubes={3} />
                <Clock x={940} y={500} r={112} h={12 + turn * 4} m={turn * 240} />
              </Place>
            ),
          },
          {
            at: W(3, 'one', 2) - 0.12,
            x: 940,
            y: 500,
            c: '#fff',
            el: () => (
              <Room
                t={t}
                id="kitchen"
                k="3c"
                v={knock(fly(t, [[37, 900, 610, 1.18], [38.3, 920, 610, 1.22], [40.6, 1060, 620, 1.24]], 0.6), t, sp, 14)}
                behind={
                  <Actor t={t} id="list" x={1330} y={1450} s={0.92} mood={t < wo ? 'calm' : t < sp ? 'joy' : t < sp + 0.7 ? 'shock' : 'worry'} lx={-4} ly={4} hold={<Pencil t={t} />}>
                    <Pad t={t} wet={t > sp + 0.3 ? 1 : 0} />
                    {t > sp + 0.16 && (
                      <g fill="#ffc93f" stroke="#b46c10" strokeWidth={4} transform={`translate(0 ${pr(t, sp + 0.3, sp + 1.8) * 9})`}>
                        <path d="M254 140Q262 118 284 126Q306 118 312 142Q328 158 308 172Q306 200 292 184Q272 198 266 178Q240 164 254 140Z" />
                        <path d="M196 60Q212 40 230 58Q246 66 230 78Q212 92 200 78Q186 70 196 60Z" />
                      </g>
                    )}
                  </Actor>
                }
              >
                <g transform={`translate(0 ${-Math.abs(settle(t, wo - 0.1, 30, 0.5, 2.4))}) rotate(${settle(t, wo - 0.05, 5, 0.34, 1.1)} 660 1016)`}>
                  <Glass t={t} x={660} y={1016} s={1.04} wob={settle(t, wo - 0.05, 2.6, 0.34, 1.1)} />
                </g>
                <g transform={`translate(0 ${-Math.abs(settle(t, sp - 0.1, 34, 0.5, 2.6))})`}>
                  <Glass t={t} x={980} y={1016} s={1.04} soup cubes={3} fill={1 - 0.22 * pr(t, sp, sp + 0.3)} wob={settle(t, sp - 0.05, 1.3, 0.4, 1.4)} />
                </g>
                <Splash t={t} a={sp} x={980} y={790} v={980} n={22} dir={0.35} r={16} />
                <Splash t={t} a={sp + 0.1} x={980} y={790} v={700} n={12} dir={-0.4} r={13} seed={9} />
              </Room>
            ),
          },
        ]}
      />
    </g>
  );
};

/* ================= 4 inside the good one: a net ================= */
const NETL: [number, number, number, number][] = [
  [90, 250, 1840, 330],
  [70, 520, 1850, 470],
  [90, 800, 1830, 760],
  [300, 60, 480, 1010],
  [700, 50, 640, 1030],
  [1060, 40, 1130, 1020],
  [1460, 60, 1420, 1010],
  [330, 990, 860, 60],
  [1180, 60, 1690, 960],
];
/** gelatin: from short coils to long threads (p) to a net (q) */
const netPts = (t: number, i: number, p: number, q: number) => {
  const [a, b, c, d] = NETL[i],
    mx = mix(960 + (rnd(i * 5) - 0.5) * 760, (a + c) / 2, q),
    my = mix(140 + i * 82, (b + d) / 2, q),
    g = mix((rnd(i * 13) - 0.5) * 0.24, Math.atan2(d - b, c - a), q),
    len = (Math.hypot(c - a, d - b) / 2) * mix(0.09, mix(0.62, 1, q), p);
  return wpts(t, mx - Math.cos(g) * len, my - Math.sin(g) * len, mx + Math.cos(g) * len, my + Math.sin(g) * len, mix(44, mix(26, 20, q), p), mix(2, 3, p), i, 44);
};
/** the threads, and a knot wherever two of them cross; k = size of knot n */
const Net: React.FC<{t: number; p: number; q: number; w?: number; k?: (n: number) => number}> = ({t, p, q, w = 20, k}) => {
  const L9 = NETL.map((_, i) => netPts(t, i, p, q));
  return (
    <g>
      {L9.map((l, i) => (
        <Thread key={i} d={poly(l)} w={w} />
      ))}
      {k &&
        [0, 1, 2].map((i) =>
          [3, 4, 5, 6, 7, 8].map((j) => {
            let best = 1e9,
              at: P2 = [0, 0];
            for (const a of L9[i])
              for (const b of L9[j]) {
                const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
                if (d < best) [best, at] = [d, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]];
              }
            return <circle key={i + '_' + j} cx={at[0]} cy={at[1]} r={w * 0.92 * k(i * 6 + j - 3)} fill="#ffb09f" stroke="#8f3a35" strokeWidth={w * 0.24} />;
          }),
        )}
    </g>
  );
};
const S4: React.FC<T> = ({t}) => {
  const ge = W(4, 'Gelatin'),
    th = W(4, 'long'),
    co = W(4, 'cool'),
    ne = W(4, 'net'),
    wa = W(4, 'jelly') - 0.1,
    wy = W(4, 'cannot');
  const p = pr(t, th - 0.1, th + 0.8, eo),
    q = pr(t, W(4, 'tangle') - 0.2, ne + 0.1);
  const dx = [[wy - 0.4, 960, 640], [wy + 0.1, 800, 560], [wy + 0.35, 900, 640], [wy + 0.65, 1080, 575], [wy + 0.9, 960, 650], [wy + 1.2, 930, 830], [wy + 1.5, 960, 640]],
    at = (k: 1 | 2) => {
      let i = 0;
      while (i < dx.length - 2 && t > dx[i + 1][0]) i++;
      return mix(dx[i][k], dx[i + 1][k], pr(t, dx[i][0], dx[i + 1][0]));
    };
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="4"
        list={[
          {
            at: 0,
            el: () => (
              <Place id="fridge" v={fly(t, [[40, 940, 640, 1.35], [41.4, 860, 760, 1.5], [42.3, 800, 800, 2.6]])} d={1}>
                <Glass t={t} x={800} y={1000} s={1.25} wob={settle(t, W(4, 'Look') - 0.1, 1.6, 0.4)} />
                <Spark x={860} y={760} r={34 * popIn(t, W(4, 'good'))} />
              </Place>
            ),
          },
          {
            at: W(4, 'one') + 0.25,
            x: 960,
            y: 560,
            c: GOLD2,
            el: () => {
              const v = fly(t, [[41.7, 960, 480, 1.02], [44.6, 960, 540, 1.1], [47.4, 960, 560, 1.18], [49, 960, 600, 1.3], [51.8, 960, 640, 1.42]]);
              return (
                <g>
                  <Place id="net" v={v} d={0.5} />
                  <Layer v={v}>
                    <Motes t={t} n={16} c="#fff6d0" o={0.7} r={7} vx={8} vy={-10} />
                    {t < th + 1.2 && (
                      <g opacity={1 - pr(t, th + 0.7, th + 1.1)}>
                        {[...Array(26)].map((_, i) => {
                          const a = ge - 0.1 + i * 0.045,
                            y = 235 + Math.max(0, t - a) * (520 + 200 * rnd(i));
                          return t < a ? null : <circle key={i} cx={960 + (rnd(i * 3) - 0.5) * 900 * cl((t - a) * 1.2)} cy={y} r={9} fill="#ffd9cd" stroke="#8f3a35" strokeWidth={3} />;
                        })}
                      </g>
                    )}
                    {t > ge && (
                      <g opacity={pr(t, ge + 0.1, ge + 0.5)}>
                        <Net t={t} p={p} q={q} k={q > 0.9 ? (n) => popIn(t, ne - 0.15 + n * 0.02, 0.3) : undefined} />
                      </g>
                    )}
                    {t > wa &&
                      ([[520, 380, 40], [880, 390, 44], [1270, 390, 42], [1570, 400, 36], [530, 660, 38], [800, 690, 32], [1270, 640, 44], [1560, 630, 40], [250, 660, 40], [230, 400, 34], [560, 900, 36], [880, 910, 38], [1270, 890, 38], [1590, 870, 34]] as const).map(([x, y, r], i) => {
                        const k = popIn(t, wa + i * 0.07);
                        return k > 0 && <Drop1 key={i} t={t} x={x} y={y} r={r * k} seed={i * 0.17} lx={i === 5 ? 6 : i === 6 ? -6 : sn(t, 3, i * 0.2) * 5} mood={i === 5 || i === 6 ? 'lost' : 'calm'} point={i === 5 && t > wy ? -1 : i === 6 && t > wy ? 1 : 0} />;
                      })}
                    {t > wa + 0.4 && <Drop1 t={t} x={at(1)} y={at(2)} r={50 * popIn(t, wa + 0.4)} mood={t > wy + 1.25 ? 'lost' : t > wy ? 'shock' : 'happy'} lx={sn(t, 0.9) * 7} />}
                    {/* the cool wave */}
                    {t > co - 0.3 && t < co + 1.2 && <rect x={mix(-900, 2300, pr(t, co - 0.3, co + 1.1, lin))} y={-300} width={420} height={1700} fill="#bfe4ff" opacity={0.42} transform="skewX(-12)" />}
                  </Layer>
                  <g transform={`translate(0 ${mix(-420, 0, pr(t, ge - 0.35, ge)) - 460 * pr(t, th, th + 0.5, ei)})`}>
                    <g transform={`translate(960 40) rotate(${180 + sn(t, 0.25) * 4})`}>
                      <Packet t={t} x={0} y={0} s={1.25} name="" c={CORAL} />
                    </g>
                    <Print x={954} y={186} s={34} c="#fff">
                      GELATIN
                    </Print>
                  </g>
                  <Big t={t} a={W(4, 'protein')} b={co - 0.2} x={960} y={1000} s={92} c="#fff" edge="#8f3a35">
                    PROTEIN
                  </Big>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ================= 5 a guest of its own ================= */
const S5: React.FC<T> = ({t}) => {
  const gu = W(5, 'guest'),
    br = W(5, 'bromelain'),
    fa = W(5, 'faster'),
    cu = W(5, 'cuts'),
    ru = W(5, 'rude');
  const down = pr(t, 51.4, gu + 0.1, eo),
    door = pr(t, gu + 0.1, gu + 0.5),
    out = pr(t, gu + 0.35, br + 0.1, eio);
  const chop = (n: number) => cu - 0.05 + n * 0.36;
  const beat = (() => {
    // blades: open, shut on every chop
    let o = 50;
    for (let i = 0; i < 9; i++) {
      const d = t - chop(i);
      if (d > -0.16 && d < 0.18) o = d < 0 ? mix(50, 3, (d + 0.16) / 0.16) : mix(3, 50, d / 0.18);
    }
    return o;
  })();
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="5"
        list={[
          {
            at: 0,
            el: () => {
              const v = fly(t, [[51.2, 960, 480, 1.05], [53, 960, 540, 1.16], [56, 1010, 560, 1.26]]);
              return (
                <g>
                  <Place id="net" v={v} d={0.5} />
                  <Layer v={v}>
                    <Net t={t} p={1} q={1} w={16} k={() => 1} />
                    {[[330, 660], [1610, 640], [240, 400], [1580, 400]].map(([x, y], i) => (
                      <Drop1 key={i} t={t} x={x} y={y} r={42} seed={i * 0.3} lx={x < 900 ? 7 : -7} mood={t > gu ? 'shock' : 'calm'} />
                    ))}
                    <g transform={`translate(820 ${mix(-500, 560, down)})`}>
                      <path d="M0 -190V-1200" stroke="#a8680f" strokeWidth={10} />
                      <g stroke="#a8680f" strokeWidth={7} strokeLinejoin="round">
                        <path d="M-190 -150L-130 -210H210L170 -150Z" fill="#fff0ae" />
                        <path d="M170 -150L210 -210V170L170 230Z" fill="#eda425" />
                        <rect x={-190} y={-150} width={360} height={380} fill="#ffd84d" />
                        <rect x={-120} y={-90} width={220} height={320} fill="#fff3c4" />
                        <rect x={-120} y={-90} width={110 * (1 - door)} height={320} fill="#f0b02e" />
                        <rect x={100 - 110 * (1 - door)} y={-90} width={110 * (1 - door)} height={320} fill="#f0b02e" />
                      </g>
                    </g>
                    {door > 0.3 && <Enzyme t={t} x={mix(812, 1240, out)} y={mix(650, 640, out) - Math.abs(Math.sin(out * Math.PI * 2)) * 26} s={mix(0.55, 1.15, out)} open={t > br + 0.3 ? 40 + sn(t, 0.9) * 14 : 24} glow={0} r={sn(t, 2.4) * 4} />}
                  </Layer>
                  <Big t={t} a={br} b={57} x={1330} y={180} s={104} c="#e9dcff" edge="#3a2270">
                    BROMELAIN
                  </Big>
                  <Big t={t} a={W(5, 'enzyme') - 0.05} b={57} x={1330} y={285} s={70} c="#ffd23a" edge={INK}>
                    AN ENZYME
                  </Big>
                </g>
              );
            },
          },
          {
            at: W(5, 'An', 2) - 0.15,
            x: 1300,
            y: 600,
            c: VIOLET,
            el: () => {
              const v = fly(t, [[55.8, 960, 540, 1.04], [59.8, 960, 560, 1.14]]),
                c = W(5, 'much') + 0.05,
                part = pr(t, c, fa + 0.5, eo),
                sn1 = pr(t, 56.2, 60, lin);
              return (
                <g>
                  <Place id="net" v={v} d={0.4} />
                  <Layer v={v}>
                    <rect x={940} y={-200} width={10} height={1500} fill="#fff" opacity={0.7} />
                    {/* alone: the same thread, the same bond, and time passes */}
                    <Thread d={wave(t, 190, 430, 850, 430, 16, 1.5, 0)} w={30} />
                    <circle cx={520} cy={430} r={44} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="14 12" />
                    <Clock x={250} y={240} r={80} h={3 + sn1 * 5} m={sn1 * 300} />
                    <g transform={`translate(${mix(210, 720, sn1)} 800)`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
                      <path d={`M-90 0Q-60 -26 0 -26Q60 -22 78 -66Q84 -92 108 -84Q126 -60 104 -16Q98 0 70 0Z`} fill="#b9d98a" />
                      <path d={`M92 -84L${84 + sn(t, 1.1) * 4} -122M108 -84L${122 + sn(t, 1.3) * 4} -118`} />
                      <circle cx={-4} cy={-62} r={54} fill="#f3a9b8" />
                      <path d="M-4 -62Q10 -80 22 -62Q26 -34 -6 -32Q-40 -36 -36 -68Q-28 -100 6 -98" fill="none" />
                      <circle cx={104} cy={-62} r={5} fill={INK} stroke="none" />
                    </g>
                    {/* with the enzyme */}
                    <Thread d={wave(t, 1080 - part * 80, 430 - part * 50, 1392 - part * 80, 430 + part * 26, 14, 0.8, 1)} w={30} />
                    <Thread d={wave(t, 1408 + part * 80, 430 + part * 26, 1740 + part * 80, 430 - part * 50, 14, 0.8, 2)} w={30} />
                    <Enzyme t={t} x={1400} y={mix(660, 516, pr(t, W(5, 'kind') - 0.2, W(5, 'reaction'), eo)) + part * 60} s={1.5} open={t < c - 0.14 ? 46 : t < c ? mix(46, 3, (t - c + 0.14) / 0.14) : mix(3, 40, pr(t, c + 0.1, c + 0.45))} glow={0.5} />
                    <Clock x={1690} y={240} r={80} h={3} m={part * 3} />
                    <Sparks t={t} n={t > c && t < c + 0.8 ? 9 : 0} x={1400} y={430} w={180} h={120} seed={4} />
                  </Layer>
                  <Big t={t} a={fa} b={W(5, 'This')} x={1420} y={905} s={104} c="#ffd23a" edge={INK} r={-3}>
                    MUCH FASTER
                  </Big>
                </g>
              );
            },
          },
          {
            at: W(5, 'This') - 0.2,
            x: 1400,
            y: 500,
            c: CORAL,
            el: () => {
              const v = knock(fly(t, [[59.6, 960, 540, 1.04], [61.6, 960, 540, 1.14], [64.6, 960, 580, 1.24]]), t, cu, 10),
                nap = pr(t, W(5, 'This') - 0.1, W(5, 'This') + 0.2) * (1 - pr(t, cu - 0.5, cu - 0.25));
              return (
                <g>
                  <Place id="sea" v={v} d={0.5} />
                  <Layer v={v}>
                    <Motes t={t} n={14} c="#ffffff" o={0.7} r={8} vx={6} vy={-16} />
                    {[...Array(8)].map((_, i) => {
                      const a = chop(i),
                        p = pr(t, a, a + 0.5, eo),
                        an = (i / 8) * Math.PI * 2 + 0.4,
                        x = 960 + Math.cos(an) * 520,
                        y = 610 + Math.sin(an) * 235,
                        sl = 0.5 + rnd(i) * 1.8,
                        dx = Math.cos(sl) * 200,
                        dy = Math.sin(sl) * 130,
                        ox = Math.cos(sl) * 46 * p + sn(t, 4, i * 0.2) * 14 * p,
                        oy = 40 * p + sn(t, 3.4, i * 0.3) * 12 * p;
                      return (
                        <g key={i}>
                          <Thread d={wave(t, x - dx - ox, y - dy + oy, x - 6 - ox, y - 4 + oy - 20 * p, 14, 1, i, 14)} w={22} />
                          <Thread d={wave(t, x + 6 + ox, y + 4 + oy, x + dx + ox, y + dy + oy - 26 * p, 14, 1, i + 0.5, 14)} w={22} />
                        </g>
                      );
                    })}
                    {(() => {
                      const k = Math.floor(cl((t - cu + 0.3) / 0.36, 0, 7)),
                        k0 = Math.max(0, k - 1),
                        f = eio(cl((t - cu + 0.3) / 0.36 - k)),
                        P = (i: number): P2 => [960 + Math.cos((i / 8) * Math.PI * 2 + 0.4) * 400, 580 + Math.sin((i / 8) * Math.PI * 2 + 0.4) * 230],
                        A = P(k0),
                        B = P(k),
                        go = t < cu - 0.3 ? 0 : 1,
                        end = pr(t, ru - 0.5, ru - 0.1);
                      const x = mix(mix(960, mix(A[0], B[0], f), go), 960, end),
                        y = mix(mix(560, mix(A[1], B[1], f), go), 590, end);
                      return (
                        <g>
                          <Enzyme t={t} x={x} y={y} s={1.12} open={t > ru - 0.4 ? 30 : t < cu - 0.3 ? 10 : beat} r={(1 - end) * go * sn(t, 1.4) * 14} glow={0.3} />
                          {nap > 0 && (
                            <g transform={`translate(${960 + sn(t, 0.5) * 22} ${430 + sn(t, 0.25) * 40}) rotate(${sn(t, 0.5) * 12})`} opacity={nap} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                              <path d="M-74 -52Q-20 -70 66 -54Q78 0 64 58Q0 44 -70 60Q-60 6 -74 -52Z" fill="#fff" />
                              <path d="M-54 -34Q0 -46 48 -36M-52 38Q0 28 46 38" stroke={PINK} strokeWidth={6} fill="none" />
                            </g>
                          )}
                        </g>
                      );
                    })()}
                    {[[430, 640], [620, 830], [1310, 830], [1510, 640], [330, 420], [1610, 420]].map(([x, y], i) => {
                      const k = popIn(t, W(5, 'Rather') + i * 0.06);
                      return k > 0 && <Drop1 key={i} t={t} x={x} y={y} r={58 * k} seed={i * 0.21} lx={x < 960 ? 8 : -8} ly={y > 700 ? -7 : 2} mood={i % 3 === 1 ? 'shock' : 'stern'} />;
                    })}
                  </Layer>
                  <Big t={t} a={W(5, 'proteins') - 0.1} b={W(5, 'Rather') + 0.1} x={960} y={150} s={92} c="#fff" edge="#8f3a35">
                    CUTS PROTEINS
                  </Big>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ================= 6 one long ribbon ================= */
const S6: React.FC<T> = ({t}) => {
  const cu = W(6, 'cut'),
    pr1 = W(6, 'protein'),
    ri = W(6, 'ribbon'),
    fo = W(6, 'folded'),
    sc = W(6, 'scissors'),
    po = W(6, 'pocket'),
    ac = W(6, 'active');
  // a first fold that goes wrong, and then the five folds
  const u = t < fo ? 1 - 0.2 * Math.sin(Math.PI * cl((t - ri - 0.02) / (fo - ri + 0.02))) : 1 - pr(t, fo, W(6, 'shape') + 0.35, lin),
    op = t < sc - 0.2 ? 34 : t < po - 0.4 ? 26 + 22 * Math.cos((t - sc) * 9) : 46;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="6"
        list={[
          {
            at: 0,
            el: () => {
              const v = fly(t, [[64, 960, 540, 1.04], [66.4, 960, 540, 1.2]]);
              return (
                <g>
                  <Place id="sea" v={v} d={0.5} />
                  <Layer v={v}>
                    <Motes t={t} n={14} c="#fff" o={0.7} r={8} vx={6} vy={-14} />
                    <Thread d={wave(t, 250, 380, 820, 420, 18, 1.4, 1)} w={26} />
                    <Thread d={wave(t, 1100, 430, 1680, 370, 18, 1.4, 2)} w={26} />
                    <Enzyme t={t} x={960} y={620} s={1.55} open={t < cu ? 44 + sn(t, 1.1) * 8 : 24 + 22 * Math.cos((t - cu) * 10)} r={sn(t, 3) * 4} />
                  </Layer>
                  <Big t={t} a={W(6, 'What')} b={W(6, 'This')} x={1330} y={640} s={260} c="#ffd23a" edge={INK} r={8}>
                    ?
                  </Big>
                </g>
              );
            },
          },
          {
            at: W(6, 'This') - 0.15,
            x: 960,
            y: 600,
            c: VIOLET,
            el: () => {
              const v = fly(t, [[65.9, 960, 540, 1.02], [69.4, 960, 560, 1.08], [71.6, 960, 560, 1.12], [po - 0.7, 960, 560, 1.14], [po + 0.2, 960, 545, 2.3], [77.6, 960, 545, 2.5]], 0.7);
              return (
                <g>
                  <Place id="sea" v={{...v, z: 1 + (v.z - 1) * 0.6}} d={0.6} />
                  <Layer v={v}>
                    <Motes t={t} n={12} c="#fff" o={0.6} r={8} vx={6} vy={-14} />
                    {t < sc && (
                      <g opacity={pr(t, pr1 - 0.4, pr1) * (1 - pr(t, fo, fo + 0.4))}>
                        <Thread d={wave(t, 420, 330, 1500, 330, 20, 2.2, 1)} w={24} />
                      </g>
                    )}
                    <Enzyme t={t} x={960} y={mix(630, 610, 1 - u)} s={mix(1.22, 1.34, 1 - u)} u={u} flat={1} open={op} glow={0.25 + 0.75 * pr(t, po - 0.1, po + 0.3)} />
                    {[0, 1, 2, 3, 4].map((i) => {
                      const a = mix(fo + 0.1, W(6, 'shape') + 0.2, i / 4);
                      return <Poof key={i} t={t} a={a} x={960 + [420, -420, 260, -260, 0][i]} y={630} r={70} n={7} />;
                    })}
                    {t > po - 0.1 && <ellipse cx={960} cy={540} rx={64 * popIn(t, po - 0.1)} ry={60 * popIn(t, po - 0.1)} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="12 10" transform={`rotate(${t * 20} 960 540)`} />}
                  </Layer>
                  <Big t={t} a={pr1 - 0.05} b={ri + 0.1} x={960} y={175} s={92} c="#fff" edge="#8f3a35">
                    PROTEIN
                  </Big>
                  <Big t={t} a={W(6, 'too')} b={ri + 0.1} x={960} y={840} s={92} c="#e9dcff" edge="#3a2270">
                    PROTEIN TOO
                  </Big>
                  <Point t={t} a={ac - 0.05} x={1030} y={505} dx={420} dy={-230} s={74} c="#5fe9d6">
                    ACTIVE SITE
                  </Point>
                  <Note t={t} a={W(6, 'long')} b={po - 0.2} x={1590} y={1010}>
                    CARTOON, NOT TO SCALE
                  </Note>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ================= 7 snip ================= */
const S7: React.FC<T> = ({t}) => {
  const fi = W(7, 'fits'),
    cl0 = W(7, 'closes'),
    sni = W(7, 'snip'),
    sh = W(7, 'short', 2),
    wa = W(7, 'walks');
  const y = mix(190, 625, pr(t, fi - 0.35, W(7, 'active') - 0.05)),
    hug = pr(t, cl0 - 0.1, W(7, 'around')),
    cut = pr(t, sni - 0.02, sni + 0.5, eo),
    open = t < sni - 0.1 ? mix(48, 31, hug) + (hug > 0.98 ? sn(t, 0.3) * 0.6 : 0) : t < sni ? mix(31, 2, (t - sni + 0.1) / 0.1) : mix(2, 48, pr(t, sni + 0.45, sni + 0.95));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="7"
        list={[
          {
            at: 0,
            el: () => {
              const v = knock(fly(t, [[76.6, 960, 480, 1.0], [78.6, 960, 560, 1.12], [81.4, 960, 600, 1.42], [82.4, 960, 580, 1.3], [84.4, 960, 560, 1.1]], 0.7), t, sni, 12);
              return (
                <g>
                  <Place id="sea" v={v} d={0.6} />
                  <Layer v={v}>
                    <Motes t={t} n={10} c="#fff" o={0.6} r={9} vx={5} vy={-14} />
                    <Enzyme t={t} x={960} y={770} s={2.5} open={open} glow={0.4 + 0.5 * hug} />
                    {t < sni ? (
                      <Thread d={wave(t, 150, y - 20, 1770, y - 10, mix(26, 10, hug), 2, 0, 40)} w={42} />
                    ) : (
                      <g>
                        <g transform={`translate(${-70 * cut} ${70 * cut + sn(t, 2.4) * 8}) rotate(${-9 * cut} 500 620)`}>
                          <Thread d={wave(t, 150, y - 20, 938, y, 14, 1, 0, 24)} w={42} />
                        </g>
                        <g transform={`translate(${70 * cut} ${60 * cut + sn(t, 2.1) * 8}) rotate(${9 * cut} 1420 620)`}>
                          <Thread d={wave(t, 982, y, 1770, y - 10, 14, 1, 1, 24)} w={42} />
                        </g>
                      </g>
                    )}
                    {t > cl0 - 0.1 &&
                      t < sni &&
                      [-1, 1].map((d) => (
                        <path key={d} d={`M${960 + d * (210 - 40 * hug)} 520l${-d * 60} 40m0 0l${d * 6} -30m${-d * 6} 30l${d * 34} 4`} stroke="#0b8f84" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.9 - hug * 0.5} />
                      ))}
                    <Sparks t={t} n={t > sni && t < sni + 0.7 ? 12 : 0} x={960} y={620} w={260} h={160} seed={8} />
                  </Layer>
                  <Big t={t} a={sni} b={sh - 0.4} x={420} y={250} s={150} c="#ffd23a" edge={INK} r={-8}>
                    SNIP!
                  </Big>
                </g>
              );
            },
          },
          {
            at: W(7, 'But') - 0.2,
            x: 960,
            y: 600,
            c: '#ffe3a0',
            el: () => {
              const v = fly(t, [[83.7, 960, 520, 1.05], [86.4, 960, 540, 1.14], [89.4, 1060, 600, 1.2]]);
              return (
                <g>
                  <Place id="sea" v={v} d={0.5} />
                  <Layer v={v}>
                    <Motes t={t} n={12} c="#fff" o={0.6} r={8} vx={8} vy={-10} />
                    {[...Array(15)].map((_, i) => {
                      const c = i % 5,
                        r = Math.floor(i / 5),
                        reach = Math.max(0, Math.sin((t - sh) * 4.2 + r)) * (t > sh && t < W(7, 'water') ? 1 : 0.15),
                        x = 300 + c * 330 + (r % 2) * 90,
                        y0 = 230 + r * 190 + pr(t, W(7, 'water'), wa + 0.6) * (60 + 40 * rnd(i)),
                        a = (rnd(i * 5) - 0.5) * 1.1,
                        l = 88 + reach * 34;
                      return <Thread key={i} d={wave(t, x - Math.cos(a) * l, y0 - Math.sin(a) * l, x + Math.cos(a) * l, y0 + Math.sin(a) * l, 15, 1, i, 14)} w={22} />;
                    })}
                    {/* the water leaves, with its luggage */}
                    {[...Array(9)].map((_, i) => {
                      const a = W(7, 'water') - 0.1,
                        go = pr(t, a, a + 0.5) * Math.max(0, t - a),
                        x = 1500 - i * 185 + go * 520;
                      return x > -120 && x < 2250 ? <Drop1 key={i} t={t} x={x} y={905 + (i % 2) * 26} r={62 + (i % 3) * 7} bag={t > a} walk={t > a ? 1 : 0} seed={i * 0.27} mood={t < a ? 'calm' : 'happy'} lx={t < a ? sn(t, 2.4, i * 0.3) * 7 : 6} ly={t < a ? -6 : 0} /> : null;
                    })}
                  </Layer>
                  <g transform={`translate(1560 ${mix(-260, 0, pr(t, W(7, 'simply') - 0.2, W(7, 'simply') + 0.2, eo))})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
                    <path d="M-110 -200V96M110 -200V96" strokeWidth={8} />
                    <rect x={-190} y={96} width={380} height={128} rx={18} fill="#3aa66b" />
                    <Print x={-48} y={186} s={74} c="#fff">
                      OUT
                    </Print>
                    <path d="M70 160H140M112 132L142 160L112 188" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" />
                  </g>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ================= 8 double the gelatin ================= */
const S8: React.FC<T> = ({t}) => {
  const dou = W(8, 'double'),
    ge = W(8, 'gelatin'),
    af = W(8, 'After'),
    be = W(8, 'used'),
    up = W(8, 'up'),
    bet = W(8, 'bet'),
    press = W(8, 'it') + 0.35;
  const wear = pr(t, W(8, 'cutting') - 0.1, up + 0.15, lin),
    white = pr(t, ge + 0.1, ge + 0.35);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="8"
        list={[
          {
            at: 0,
            el: () => (
              <Room
                t={t}
                id="kitchen"
                k="8a"
                v={knock(knock(fly(t, [[88.5, 900, 590, 1.12], [90.8, 860, 580, 1.22], [92.8, 960, 610, 1.16]]), t, dou + 0.08, 16), t, ge + 0.08, 20)}
                behind={
                  <g>
                    <Actor t={t} id="plan" x={840} y={1450} s={0.88} mood={t < W(8, 'plan') ? 'smile' : 'sly'} lx={-4} ly={t > ge ? 4 : -2} sq={settle(t, W(8, 'plan') - 0.1, 0.03, 0.3)} />
                    <Actor t={t} id="list" x={1450} y={1460} s={0.88} mood={t > ge ? 'worry' : 'calm'} lx={-5} ly={2} hold={<Pencil t={t} />}>
                      <Pad t={t} />
                      <g opacity={white} fill="#fff" stroke="#c7ccd6" strokeWidth={2}>
                        <circle cx={214} cy={169} r={24} />
                        <circle cx={282} cy={157} r={24} />
                        <path d="M186 60Q230 30 300 62Q270 78 240 70Q210 84 186 60Z" stroke="none" />
                      </g>
                    </Actor>
                  </g>
                }
              >
                <Poof t={t} a={dou + 0.05} x={560} y={1000} r={260} n={14} c="#ffffff" />
                <Poof t={t} a={ge + 0.05} x={1120} y={1000} r={340} n={18} c="#ffffff" />
                {[0, 1].map((i) => {
                  const a = i ? ge : dou,
                    p = pr(t, a - 0.24, a + 0.05, ei);
                  return p <= 0 ? null : <Packet key={i} t={t} x={560 + i * 560} y={mix(-200, 1026, p)} s={1.25 * (1 + settle(t, a + 0.05, 0.06, 0.24))} a={settle(t, a + 0.05, 5, 0.3)} name="GELATIN" c={CORAL} />;
                })}
              </Room>
            ),
          },
          {
            at: af - 0.25,
            x: 840,
            y: 330,
            c: '#fff',
            el: () => {
              const pop = popIn(t, af - 0.15, 0.5),
                sz = 1.5 * (1 - wear) ** 0.8;
              return (
                <g>
                  <Place id="kitchen_blur" v={fly(t, [[92.4, 960, 540, 1.1], [98, 1040, 560, 1.3]])} d={1} />
                  <Actor t={t} id={t > press ? 'shock' : 'plan'} x={t > press ? 330 : 370} y={t > press ? 1420 : 1480} s={0.98} flip={t <= press} mood={t > press ? 'shock' : t > bet - 0.4 ? 'ask' : 'sly'} lx={6} ly={-3} />
                  <Thought t={t} x={1230} y={400} w={590} h={330} p={pop} id="t8" from={[-660, 40]}>
                    <rect x={-800} y={-500} width={1600} height={1000} fill="#eaf4ff" />
                    {[...Array(6)].map((_, i) => {
                      const a = W(8, 'cutting') + i * 0.36,
                        p = pr(t, a, a + 0.5, eo),
                        side = i % 2 ? 1 : -1,
                        yy = -150 + i * 58;
                      return (
                        <g key={i} opacity={1 - pr(t, a + 0.7, a + 1.2)}>
                          <Thread d={wave(t, side * 30 - 250 + side * 60 * p, yy, side * 30 - 10 - 40 * p, yy + 30 * p, 12, 1, i, 12)} w={18} />
                          <Thread d={wave(t, side * 30 + 10 + 40 * p, yy + 30 * p, side * 30 + 250 + side * 60 * p, yy, 12, 1, i + 0.5, 12)} w={18} />
                        </g>
                      );
                    })}
                    {t < up + 0.15 && <Enzyme t={t} x={0} y={60 * (1 - wear)} s={Math.max(0.03, sz)} open={wear > 0 ? 26 + 22 * Math.cos((t - af) * 13) : 40} glow={0.2} o={0.92} />}
                    {[...Array(16)].map((_, i) => {
                      const a = W(8, 'cutting') + i * 0.13,
                        d = t - a;
                      return d > 0 && d < 1.2 ? <circle key={i} cx={(rnd(i) - 0.5) * 300 * (1 - wear * 0.5) + sn(t, 1.4, i * 0.2) * 14} cy={40 - d * 190} r={8 + 14 * rnd(i * 3)} fill="#fff" stroke="#9fc4e6" strokeWidth={4} opacity={(1.2 - d) * 0.9} /> : null;
                    })}
                    <Poof t={t} a={up + 0.12} x={0} y={0} r={120} n={10} c="#ffffff" />
                    <Big t={t} a={up + 0.45} x={0} y={0} s={320} c="#ffd23a" edge={INK} r={6}>
                      ?
                    </Big>
                  </Thought>
                  {[
                    ['YES', 1010, '#2fa56a'],
                    ['NO', 1450, '#e0564e'],
                  ].map(([w, x, c], i) => {
                    const p = popIn(t, bet - 0.1 + i * 0.16),
                      dn = i ? 0 : pr(t, press - 0.12, press) * (1 - pr(t, press + 0.15, press + 0.35)) * 20;
                    return (
                      <g key={i} transform={`translate(${x} 900) scale(${p})`} stroke={INK} strokeWidth={7}>
                        <rect x={-176} y={-60} width={352} height={150} rx={44} fill="#fff" />
                        <rect x={-150} y={-86 + dn} width={300} height={140} rx={40} fill={c as string} />
                        <Print x={0} y={10 + dn} s={86} c="#fff">
                          {w}
                        </Print>
                      </g>
                    );
                  })}
                  <Splash t={t} a={press} x={960} y={800} v={1150} n={24} dir={-0.7} r={19} />
                </g>
              );
            },
          },
        ]}
      />
      <Big t={t} a={dou + 0.1} b={af - 0.2} x={840} y={860} s={190} c="#ffd23a" edge={INK} r={-6}>
        ×2
      </Big>
    </g>
  );
};

/* ================= 9 not used up ================= */
/** threads that come one by one from above into the pocket and are cut; at = the moments of the cuts */
const Feed: React.FC<{t: number; at: number[]; x: number; y: number; s: number; num?: boolean; seed?: number; top?: number}> = ({t, at, x, y, s, num, seed = 0, top = 420}) => (
  <g>
    {at.map((a, i) => {
      const gap = Math.min(0.9, i ? (a - at[i - 1]) * 0.8 : 0.8),
        d = t - a;
      if (d < -gap || d > 1.5) return null;
      const py = y - 54 * s,
        yy = d < 0 ? mix(y - top * s, py, pr(d, -gap, -0.06)) : py,
        L0 = 230 * s,
        k = cl(d / 0.7),
        fall = d > 0 ? (num ? 900 : 380) * d * d : 0,
        o = 1 - pr(d, 1.1, 1.5);
      return (
        <g key={i} opacity={o}>
          <Thread d={d < 0 ? wave(t, x - L0, yy, x + L0, yy, 14, 1.5, i + seed) : wave(t, x - L0 - 130 * k, yy + fall, x - 12 - 90 * k, yy + fall * 1.15, 14, 1, i + seed, 14)} w={24} />
          {d >= 0 && <Thread d={wave(t, x + 12 + 90 * k, yy + fall * 1.15, x + L0 + 130 * k, yy + fall, 14, 1, i + seed, 14)} w={24} />}
          {num && (
            <g transform={`translate(${x - L0 - 34 - (d > 0 ? 130 * k : 0)} ${yy + fall})`}>
              <circle r={38} fill="#fff" stroke="#8f3a35" strokeWidth={6} />
              <Print x={0} y={17} s={48} c="#8f3a35">
                {i + 1}
              </Print>
            </g>
          )}
        </g>
      );
    })}
  </g>
);
/** blades that shut at every moment of `at` */
const bite = (t: number, at: number[], op = 46, q = 0.14) => {
  for (const a of at) {
    const d = t - a;
    if (d > -q && d < q * 2) return d < 0 ? mix(op, 3, (d + q) / q) : mix(3, op, d / (q * 2));
  }
  return op;
};
const S9: React.FC<T> = ({t}) => {
  const go = W(9, 'go'),
    ex = W(9, 'exactly'),
    nx = W(9, 'next'),
    not = W(9, 'not'),
    pri = W(9, 'price');
  const cuts = [W(9, 'let') - 0.25, nx + 0.1, nx + 0.52, nx + 0.94],
    gh = pr(t, ex - 0.1, W(9, 'as') + 0.1, eio);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="9"
        list={[
          {
            at: 0,
            el: () => {
              const v = fly(t, [[97.2, 960, 540, 1.04], [101, 960, 550, 1.2], [104.6, 960, 540, 1.08]]);
              return (
                <g>
                  <Place id="sea" v={v} d={0.5} />
                  <Layer v={v}>
                    <Motes t={t} n={12} c="#fff" o={0.6} r={8} vx={6} vy={-14} />
                    <Enzyme t={t} x={960} y={640} s={1.55} open={bite(t, cuts, 44)} glow={0.45} />
                    <Feed t={t} at={cuts} x={960} y={640} s={1.55} num />
                    {t > ex - 0.15 && t < nx && <Ghost t={t} x={mix(1500, 960, gh)} y={640} s={1.55} open={44} c={gh > 0.99 ? '#fff' : '#ffd23a'} o={1 - pr(t, nx - 0.35, nx - 0.05)} />}
                    <Sparks t={t} n={t > W(9, 'as') + 0.05 && t < nx - 0.1 ? 14 : 0} x={960} y={600} w={420} h={380} seed={2} />
                  </Layer>
                  <Cross t={t} a={W(9, "don't") - 0.1} b={go - 0.2} x={1500} y={330} s={110} />
                </g>
              );
            },
          },
          {
            at: W(9, 'An') - 0.15,
            x: 960,
            y: 640,
            c: VIOLET,
            el: () => {
              const v = fly(t, [[104, 960, 560, 1.02], [107.2, 960, 580, 1.16]]);
              return (
                <g>
                  <Place id="sea" v={v} d={0.5} />
                  <Layer v={v}>
                    <Rays x={960} y={470} n={14} r={620} c="#fff6d0" o={0.6} a={t * 7} />
                    {/* a mountain of short threads, and the same scissors on top */}
                    {[...Array(66)].map((_, i) => {
                      const row = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2),
                        col = i - (row * (row + 1)) / 2,
                        x = 960 + (col - row / 2) * 128 + (rnd(i) - 0.5) * 40,
                        y = 660 + row * 40 + (rnd(i * 3) - 0.5) * 16,
                        a = (rnd(i * 7) - 0.5) * 1.2,
                        dn = -700 * (1 - pr(t, W(9, 'An') - 0.2 + (10 - row) * 0.04, W(9, 'An') + 0.15 + (10 - row) * 0.05, ei));
                      return <Thread key={i} d={wave(0, x - Math.cos(a) * 56, y - Math.sin(a) * 40 + dn, x + Math.cos(a) * 56, y + Math.sin(a) * 40 + dn, 8, 1, i, 8)} w={19} />;
                    })}
                    <Enzyme t={t} x={960} y={520} s={1.05} open={30 + sn(t, 1.2) * 16} r={sn(t, 2.1) * 16} glow={0.6} />
                    <Sparks t={t} n={12} x={960} y={420} w={520} h={300} seed={5} />
                  </Layer>
                  <Big t={t} a={not - 0.05} x={960} y={950} s={120} c="#ffd23a" edge={INK} r={-2}>
                    NOT USED UP
                  </Big>
                </g>
              );
            },
          },
          {
            at: W(9, 'She') - 0.15,
            x: 960,
            y: 900,
            c: '#cfe8f7',
            el: () => (
              <Place id="fridge" v={fly(t, [[106.6, 930, 790, 1.7], [110.6, 960, 800, 1.84]])} d={1}>
                {[0, 1].map((i) => (
                  <g key={i}>
                    {[...Array(i + 1)].map((_, k) => (
                      <Packet key={k} t={t} x={(i ? 1020 : 690) + k * 66} y={925 + k * 10} s={0.72} a={k ? 4 : -3} name="GELATIN" c={CORAL} />
                    ))}
                    <Glass t={t} x={i ? 1180 : 780} y={1005} s={1.02} soup cubes={3} wob={settle(t, W(9, 'soup') - 0.1, 0.8, 0.5)} />
                    {[0, 1].map((k) => {
                      const a = k ? pri - 0.35 : W(9, 'same');
                      if (k && !i) return null;
                      const p = popIn(t, a);
                      return (
                        <g key={'p' + k} transform={`translate(${(i ? 1180 : 780) + k * 12} ${905 + k * 22}) rotate(${k ? -9 : 5}) scale(${p})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                          <path d="M-74 -34H48L82 0L48 34H-74Z" fill={k ? '#ffd23a' : '#fff'} />
                          <circle cx={56} cy={0} r={7} fill={INK} />
                          <Print x={-16} y={18} s={50} c="#d23b50">
                            {k ? '× 2' : '× 1'}
                          </Print>
                        </g>
                      );
                    })}
                  </g>
                ))}
              </Place>
            ),
          },
        ]}
      />
    </g>
  );
};

/* ================= 10 cold only slows it down ================= */
const S10: React.FC<T> = ({t}) => {
  const fr = W(10, 'freezes'),
    slo = W(10, 'slows'),
    wm = W(10, 'warm'),
    sni = W(10, 'snip'),
    so = W(10, 'soup');
  const cuts = [slo + 0.55, sni - 0.45, sni - 0.05, sni + 0.3, sni + 0.65, sni + 1.0, sni + 1.35],
    warm = pr(t, wm - 0.3, wm + 0.4),
    ice = pr(t, fr - 0.1, W(10, 'pineapple') + 0.3);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="10"
        list={[
          {
            at: 0,
            el: () => (
              <g>
                <Place id="fridge" v={fly(t, [[110, 900, 720, 1.44], [113, 960, 700, 1.52]])} d={1}>
                  <Actor t={t} id="stride" x={mix(330, 640, pr(t, 110, fr - 0.1, eo))} y={1530 - step(t) * (1 - pr(t, fr - 0.3, fr))} s={0.94} mood={t > fr ? 'sly' : 'stern'} lx={4} ly={3}>
                    <g transform="translate(646 440)" stroke={INK} strokeWidth={6} strokeLinejoin="round">
                      {[0, 1, 2].map((i) => (
                        <Cube key={i} x={-74 + i * 70} y={-72 - (i % 2) * 26} s={1.05} a={i * 40} />
                      ))}
                      <path d="M-130 -70H130L112 14H-112Z" fill="#a7d8f3" />
                      <path d="M-104 -54L-92 -4" stroke="#fff" strokeWidth={10} />
                    </g>
                  </Actor>
                </Place>
                {/* frost grows in from the edges */}
                <g opacity={ice}>
                  <path d={`M-20 -20H1940V1100H-20ZM${mix(-60, 190, ice)} 540Q${mix(-60, 230, ice)} ${mix(-60, 120, ice)} 960 ${mix(-60, 96, ice)}T${1920 - mix(-60, 190, ice)} 540Q${1920 - mix(-60, 230, ice)} ${1080 - mix(-60, 120, ice)} 960 ${1080 - mix(-60, 96, ice)}T${mix(-60, 190, ice)} 540Z`} fillRule="evenodd" fill="#eaf7ff" opacity={0.36} />
                  {[...Array(18)].map((_, i) => {
                    const g = (i / 18) * Math.PI * 2;
                    return <Flake key={i} x={960 + Math.cos(g) * 880} y={540 + Math.sin(g) * 470} r={(30 + 34 * rnd(i)) * ice} a={i * 33 + t * 6} />;
                  })}
                </g>
              </g>
            ),
          },
          {
            at: W(10, 'But') - 0.2,
            x: 1180,
            y: 560,
            c: '#e3f4ff',
            el: () => {
              const v = fly(t, [[112.4, 960, 540, 1.16], [115.4, 960, 540, 1.04], [118.4, 960, 540, 1.16]]);
              return (
                <g>
                  <Place id="sea" v={v} d={0.5} />
                  <rect width={1920} height={1080} fill="#c6e4ff" opacity={0.74 * (1 - warm)} />
                  <Glow x={960} y={300} r={900} c="#ffd56a" o={0.7 * warm} />
                  <Layer v={v}>
                    <Enzyme t={t} x={960} y={640} s={1.55} open={t < wm ? bite(t, cuts, 44, 0.9) : bite(t, cuts, 44, 0.12)} glow={0.45} />
                    <Feed t={t} at={cuts} x={960} y={640} s={1.55} />
                    {[...Array(16)].map((_, i) => (
                      <Flake key={i} x={(rnd(i) * 2100 + sn(t, 4, rnd(i * 3)) * 40) % 1920} y={(rnd(i * 5) * 1200 + t * 46) % 1200 - 60} r={14 + 20 * rnd(i * 7)} a={t * 20 + i * 40} o={1 - warm} />
                    ))}
                  </Layer>
                  <Thermo x={1660} y={860} s={1.5} p={mix(0.06, 0.5, warm)} />
                  <Big t={t} a={slo - 0.05} b={wm - 0.35} x={470} y={220} s={110} c="#fff" edge={NAVY}>
                    SLOW
                  </Big>
                </g>
              );
            },
          },
          {
            at: W(10, 'By') - 0.2,
            x: 960,
            y: 560,
            c: GOLD2,
            el: () => (
              <Room
                t={t}
                id="kitchen"
                k="10c"
                v={fly(t, [[117.8, 900, 580, 1.12], [121.6, 960, 610, 1.24]])}
                behind={
                  <g>
                    <Clock x={1060} y={310} r={92} h={11} m={pr(t, 118, W(10, 'midnight') + 0.1) * 60} />
                    <Actor t={t} id="shock" x={760} y={1420} s={0.86} mood={t < so - 0.4 ? 'worry' : 'shock'} lx={2} ly={6}>
                      <g stroke={INK} strokeWidth={6} strokeLinejoin="round" fill={PINK}>
                        <path d="M300 268L330 268L352 452L296 448Z" />
                        <path d="M296 426h56M299 440h54" stroke="#fff" strokeWidth={8} />
                        <path d="M196 236Q266 280 338 232Q352 262 338 290Q266 326 196 290Q184 262 196 236Z" />
                        <path d="M222 254L216 296M262 266V306M304 262L312 298" stroke="#fff" strokeWidth={9} />
                      </g>
                    </Actor>
                    <Actor t={t} id="list" x={1400} y={1450} s={0.86} mood={t > so ? 'sly' : 'calm'} lx={-4} ly={3} hold={<Pencil t={t} />}>
                      <Pad t={t} />
                    </Actor>
                  </g>
                }
              >
                <g transform={`translate(1020 1020) scale(${popIn(t, W(10, 'invented') - 0.1)})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
                  <ellipse cx={6} cy={2} rx={130} ry={16} fill="#6a4a5a" opacity={0.2} stroke="none" />
                  <path d="M-160 -110Q-150 0 -60 0H60Q150 0 160 -110Z" fill="#7fc3ea" />
                  <ellipse cx={0} cy={-110} rx={160} ry={34} fill="#fff" />
                  <ellipse cx={0} cy={-108} rx={138 + sn(t, 1.6) * 2} ry={25} fill="#ffc93f" stroke="#b46c10" />
                  <path d="M-30 -118Q-54 -168 -8 -176Q10 -146 -30 -118ZM-26 -118Q10 -160 44 -132Q26 -102 -26 -118Z" fill="#6dbb5b" />
                  <path d="M-126 -78Q-112 -34 -70 -20" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" />
                </g>
                <g transform={`translate(560 1024) scale(${popIn(t, so - 0.1)}) rotate(-4)`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
                  <path d="M-128 0L-104 -200H104L128 0Z" fill="#fffaf0" />
                  <Print x={0} y={-118} s={60} c="#b9446a">
                    SOUP
                  </Print>
                  <Print x={0} y={-62} s={34}>
                    OF THE DAY
                  </Print>
                </g>
              </Room>
            ),
          },
        ]}
      />
    </g>
  );
};

/* ================= 11 a tin ================= */
const S11: React.FC<T> = ({t}) => {
  const le = W(11, 'left'),
    na = W(11, "Nani's"),
    ti = W(11, 'tin'),
    not = W(11, 'not'),
    to = W(11, 'Today'),
    en = W(11, 'tin', 2);
  const grab = pr(t, ti - 0.1, ti + 0.45),
    [px, py] = hand('offer', 1350, 1450, 0.88, 140, 504);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="11"
        list={[
          {
            at: 0,
            el: () => (
              <Room t={t} id="party" k="11a" v={fly(t, [[121, 800, 580, 1.06], [124, 960, 640, 1.24], [127, 980, 680, 1.42]])}>
                {[520, 960, 1400].map((x, i) => {
                  const a = W(11, i ? 'one' : 'only') + (i ? 0.1 : 0),
                    p = i === 1 ? 0 : pr(t, a, a + 0.5, ei);
                  return p >= 1 ? null : <Pineapple key={x} t={t} x={x + (x < 960 ? -1 : 1) * 900 * p} y={968 - 160 * Math.sin(p * 3)} s={1.02} hat={i === 1} a={p * (i ? 200 : -200)} seed={i * 0.3} />;
                })}
                {[-1, 1].map((d) => (
                  <g key={d} transform={`translate(${960 + d * 235} ${990 + 200 * (1 - pr(t, le - 0.2, le + 0.15, eo))})`} opacity={pr(t, le - 0.2, le)} stroke={INK} strokeWidth={5}>
                    <rect x={-9} y={-190} width={18} height={190} fill="#f7c64a" />
                    <circle cy={-200} r={19} fill="#f7c64a" />
                    <ellipse cy={2} rx={42} ry={11} fill="#f7c64a" />
                  </g>
                ))}
                {t > le && <path d={`M725 805Q960 ${mix(805, 950, pr(t, le, le + 0.4, back))} 1195 805`} stroke={INK} strokeWidth={28} fill="none" />}
                {t > le && <path d={`M725 805Q960 ${mix(805, 950, pr(t, le, le + 0.4, back))} 1195 805`} stroke="#c93a58" strokeWidth={18} fill="none" />}
                <g transform={`translate(960 1012) scale(${popIn(t, na - 0.05)}) rotate(${settle(t, na, 5, 0.34)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                  <path d="M-150 0L-138 -78H138L150 0Z" fill="#fff" />
                  <Print x={0} y={-22} s={54} c="#b9446a">
                    NANI'S
                  </Print>
                </g>
                <Sparks t={t} n={10} x={960} y={740} w={420} h={360} seed={6} c="#fff3b0" />
              </Room>
            ),
          },
          {
            at: W(11, 'Behind') - 0.25,
            x: 960,
            y: 700,
            c: '#fffaf0',
            el: () => (
              <Room t={t} id="kitchen" k="11b" v={fly(t, [[126.4, 860, 640, 1.3], [128.4, 940, 620, 1.22], [130, 1010, 620, 1.26]])} behind={<g><Rays x={mix(880, px, grab)} y={mix(930, py - 70, grab)} n={12} r={380} c="#fff3b0" o={0.8 * pr(t, ti - 0.1, ti + 0.2)} a={t * 9} /><Actor t={t} id="offer" x={mix(1560, 1350, pr(t, 127, W(11, 'Kabir') + 0.2, eo))} y={1450} s={0.88} mood={t > ti ? 'joy' : 'ask'} lx={-6} ly={3} /></g>}>
                <Tin x={mix(870, px, grab)} y={mix(1000, py + 4, grab) - Math.sin(grab * Math.PI) * 90} s={0.95} dusty={1 - pr(t, ti + 0.2, ti + 0.5)} a={settle(t, ti + 0.4, 5, 0.3)} />
                <Packet t={t} x={700} y={1024} s={1.5} name="FLOUR" c="#7fb6dc" a={settle(t, W(11, 'finds'), 4, 0.3)} />
                <Poof t={t} a={ti - 0.1} x={870} y={900} r={230} n={14} c="#efe6da" />
              </Room>
            ),
          },
          {
            at: W(11, 'Chef') - 0.2,
            x: px,
            y: 640,
            c: '#7cc0e8',
            el: () => {
              const near = pr(t, W(11, 'does', 2) - 0.1, W(11, 'does', 2) + 0.4),
                shade = pr(t, W(11, 'she') - 0.15, W(11, 'she') + 0.15, eo);
              return (
                <Room
                  t={t}
                  id="kitchen"
                  k="11c"
                  v={fly(t, [[129.2, 960, 610, 1.14], [131.4, 920, 625, 1.2], [134.4, 940, 635, 1.24]])}
                  behind={
                    <Actor t={t} id="plan" x={820} y={1440} s={0.92} mood={t < to - 0.2 ? 'stern' : shade < 1 ? 'ask' : 'sly'} lx={t < to - 0.2 ? -7 : 8} ly={t < to - 0.2 ? -3 : 4} a={t > not - 0.2 && t < to - 0.3 ? sn(t, 0.42) * 2.6 : 0}>
                      {shade > 0 && (
                        <g transform={`translate(0 ${-170 * (1 - shade)}) rotate(2 283 206)`} opacity={shade}>
                          <path d="M224 192H346Q346 232 314 232Q292 232 288 206H280Q276 232 254 232Q226 232 224 192Z" fill="#26213a" stroke="#26213a" strokeWidth={6} strokeLinejoin="round" />
                          <path d="M238 202l12 14M302 202l12 14" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
                          <path d="M346 196L372 200" stroke="#26213a" strokeWidth={7} />
                        </g>
                      )}
                    </Actor>
                  }
                >
                  <g transform={`translate(${mix(1290, 1130, near)} 1024)`}>
                    <Tin x={0} y={0} s={1.35} open={pr(t, en - 0.05, en + 0.45, back)} a={settle(t, W(11, 'tins'), 3, 0.3)} />
                  </g>
                  <Splash t={t} a={en} x={1130} y={810} v={360} n={9} r={9} />
                </Room>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ================= 12 it stands ================= */
const Slab: React.FC<{x: number; y: number; s: number; tag: string; c: string}> = ({x, y, s, tag, c}) => (
  <g transform={`translate(${x} ${y})`}>
    <Cube x={0} y={0} s={s} />
    <g transform={`translate(0 ${s * 52})`}>
      <rect x={-tag.length * 19 - 26} y={-34} width={tag.length * 38 + 52} height={68} rx={34} fill={c} stroke={INK} strokeWidth={5} />
      <Print x={0} y={17} s={46} c="#fff">
        {tag}
      </Print>
    </g>
  </g>
);
const S12: React.FC<T> = ({t}) => {
  const st = W(12, 'stands'),
    wo = W(12, 'wobbles'),
    sa = W(12, 'same'),
    sc = W(12, 'scissors'),
    ti = W(12, 'tin');
  const up = pr(t, st - 0.65, st + 0.05, eio),
    foot = mix(2110, 1488, up),
    rim = hand('lift', 800, foot, 0.88, 281, 86)[1],
    w = settle(t, st + 0.02, 24, 0.44, 1.6) + settle(t, wo - 0.1, 46, 0.4, 1.3),
    all = settle(t, wo - 0.1, 1.2, 0.4, 1.3),
    shut = pr(t, wo + 0.1, 137.4);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="12"
        list={[
          {
            at: 0,
            el: () => (
              <Room
                t={t}
                id="kitchen"
                k="12a"
                v={{...fly(t, [[133.4, 900, 590, 1.12], [135.2, 900, 600, 1.18], [136.7, 900, 610, 1.24]]), r: all}}
                behind={
                  <g>
                    <Actor t={t} id="lift" x={800} y={foot} s={0.88} mood={t < st ? 'worry' : t < wo ? 'shock' : 'joy'} ly={6} a={all} hold={rim < 860 ? <Mould x={281} y={90} a={98} h={186} /> : null} />
                    <Actor t={t} id="list" x={1450} y={1460} s={0.88} mood={t < st + 0.3 ? 'worry' : t < wo ? 'shock' : 'smile'} lx={-7} ly={4} a={-all} hold={<Umbrella x={62} y={420} s={1.25} open={1 - shut * 0.92} a={-4} />} />
                  </g>
                }
              >
                <Dish x={800} y={1016} a={130} />
                <g transform={`translate(0 ${-Math.abs(all) * 10})`}>
                  <Jelly t={t} x={800} y={1014} a={82} h={158} wob={w} />
                </g>
                {rim >= 860 && <Mould x={800} y={Math.min(1012, rim)} a={98 * 0.88} h={186 * 0.88} />}
                <g transform={`rotate(${all * 5} 480 1020)`}>
                  <Tin x={480} y={1022} s={0.9} open={1} />
                </g>
                <Confetti t={t} a={st + 0.1} x={800} y={420} n={40} v={760} />
              </Room>
            ),
          },
          {
            at: sa - 0.3,
            x: 800,
            y: 760,
            c: GOLD2,
            el: () => {
              const dive = pr(t, sc - 0.35, ti + 0.1, ei),
                v = fly(t, [[136.6, 960, 540, 1.04], [139.6, 960, 540, 1.12], [sc - 0.3, 940, 540, 1.14], [ti + 0.3, 560, 392, 2.9]], 0.7);
              return (
                <g>
                  <Place id="net" v={{...v, z: 1 + (v.z - 1) * 0.35}} d={0.6} />
                  <Layer v={v}>
                    <Net t={t} p={1} q={1} w={13} k={() => 1} />
                    <Slab x={560} y={420 + sn(t, 3.1) * 8} s={4.1 * popIn(t, sa - 0.15)} tag="TIN" c="#4f8fc4" />
                    <Slab x={1360} y={420 + sn(t, 3.1, 0.4) * 8} s={4.1 * popIn(t, sa + 0.1)} tag="FRESH" c="#4f9a52" />
                    <g transform={`translate(960 420) scale(${popIn(t, W(12, 'fruit') - 0.05)})`} stroke={INK} strokeWidth={6}>
                      <rect x={-64} y={-38} width={128} height={26} rx={10} fill="#fff" />
                      <rect x={-64} y={12} width={128} height={26} rx={10} fill="#fff" />
                    </g>
                    {[560, 1360].map((x, i) => (
                      <Packet key={i} t={t} x={x} y={mix(1500, 940, pr(t, W(12, 'gelatin') - 0.3 + i * 0.1, W(12, 'gelatin') + 0.05 + i * 0.1, eo))} s={1.02} name="GELATIN" c={CORAL} />
                    ))}
                    {/* something rolls past inside the tinned cube, too quick to understand */}
                    {t > sc - 0.1 && (
                      <g>
                        <circle cx={545} cy={440} r={96 * popIn(t, sc - 0.1)} fill="#fff6cf" stroke="#fff" strokeWidth={12} />
                        <circle cx={545} cy={440} r={102 * popIn(t, sc - 0.1)} fill="none" stroke={INK} strokeWidth={4} />
                        <Enzyme t={t} x={mix(530, 560, pr(t, sc, 142.6, lin))} y={440} s={0.135} u={1} glow={0} o={pr(t, sc, sc + 0.3)} />
                      </g>
                    )}
                  </Layer>
                  {dive > 0 && (
                    <Big t={t} a={ti - 0.2} x={1500} y={300} s={300} c="#fff" edge={INK} r={8}>
                      ?
                    </Big>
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

/* ================= 13 heat ================= */
const S13: React.FC<T> = ({t}) => {
  const he = W(13, 'heated'),
    keep = W(13, 'keeps'),
    wa = W(13, 'warmth'),
    fa = W(13, 'faster'),
    sh = W(13, 'shakes'),
    op = W(13, 'open'),
    ri = W(13, 'ribbon'),
    n1 = W(13, 'shape'),
    n2 = W(13, 'active'),
    n3 = W(13, 'snip');
  const u = pr(t, W(13, 'folds'), ri + 0.2, lin),
    shake = pr(t, sh - 0.2, sh + 0.3) * (1 - 0.8 * pr(t, ri, ri + 1.4)),
    temp = t < sh ? mix(0.12, 0.52, pr(t, W(13, 'little') - 0.2, fa + 0.3)) : mix(0.52, 0.97, pr(t, W(13, 'much') - 0.3, op));
  // warm: the same bite, a little quicker
  const snipping = 26 + 22 * Math.cos((t * Math.PI * 2) / (t < fa ? 0.95 : 0.36)) * (t < sh ? 1 : 0.3);
  const steam = (n: number, o: number) => <Shimmer t={t} y0={250} y1={1000} x0={200} x1={1720} n={n} c="#fff3c0" o={o} />;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="13"
        list={[
          {
            at: 0,
            el: () => {
              const v = fly(t, [[142.2, 960, 560, 1.2], [144.4, 960, 540, 1.04], [147.4, 960, 560, 1.12]]),
                lid = pr(t, W(13, 'Tinned') - 0.1, W(13, 'pineapple') + 0.1, ei);
              return (
                <g>
                  <Place id="tinhall" v={v} d={0.6} />
                  <Glow x={960} y={1000} r={900} c="#ffb84a" o={0.75 * pr(t, W(13, 'Heat') - 0.1, he + 0.4)} />
                  <Layer v={v}>
                    {[...Array(4)].map((_, i) => (
                      <Cube key={i} x={330 + i * 420} y={860 + (i % 2) * 50 + sn(t, 3, i * 0.3) * 12} s={2.3} a={sn(t, 5, i * 0.2) * 7} />
                    ))}
                    {[...Array(7)].map((_, i) => (
                      <Enzyme key={i} t={t} x={300 + i * 220 + sn(t, 4.4, i * 0.21) * 22} y={(i % 2 ? 610 : 380) + sn(t, 3.7, i * 0.31) * 20} s={0.62} r={sn(t, 5, i * 0.17) * 14} open={30 + sn(t, 1.2, i * 0.3) * 16} glow={0.25} />
                    ))}
                    {steam(9, 0.6 * pr(t, W(13, 'Heat'), W(13, 'Heat') + 0.6))}
                    <Motes t={t} n={16} c="#fff2c4" o={0.8 * pr(t, W(13, 'Heat'), he)} r={10} vx={3} vy={-60} />
                  </Layer>
                  <g transform={`translate(960 ${mix(-420, -20, lid) + settle(t, W(13, 'pineapple') + 0.1, 12, 0.24)})`}>
                    <ellipse cx={0} cy={0} rx={1180} ry={130} fill="url(#pjSil)" stroke="#5a6b80" strokeWidth={9} />
                    <ellipse cx={0} cy={-6} rx={980} ry={88} fill="none" stroke="#8fa1b4" strokeWidth={8} />
                  </g>
                  <g transform={`translate(960 330) scale(${popIn(t, keep - 0.15)}) rotate(${settle(t, keep, 5, 0.34) - 4})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
                    <path d="M-330 -80H270L340 0L270 80H-330Z" fill="#fff" />
                    <circle cx={272} cy={0} r={13} fill={INK} />
                    <Print x={-40} y={28} s={80} c="#2f8f5a">
                      KEEPS WELL
                    </Print>
                  </g>
                </g>
              );
            },
          },
          {
            at: W(13, 'A') - 0.2,
            x: 960,
            y: 560,
            c: '#ffd27a',
            el: () => {
              const v = fly(t, [[147, 960, 540, 1.04], [149.6, 960, 540, 1.14], [152, 960, 560, 1.22], [154.6, 960, 540, 1.04], [158.2, 960, 560, 1.12]]),
                j = shake * 9;
              return (
                <g>
                  <Place id="tinhall" v={v} d={0.6} />
                  <Glow x={960} y={1050} r={1000} c="#ff9a3a" o={0.25 + 0.5 * temp} />
                  <Layer v={v}>
                    {steam(t < sh ? 6 : 12, 0.35 + 0.4 * temp)}
                    <Motes t={t} n={t < sh ? 12 : 22} c="#fff2c4" o={0.8} r={10} vx={3} vy={-60} />
                    <Enzyme t={t} x={mix(900, 850, u) + Math.sin(t * 61) * j} y={mix(610, 570, u) + Math.cos(t * 53) * j} s={mix(1.55, 1.1, pr(u, 0.2, 1))} u={u} open={snipping} r={Math.sin(t * 47) * shake * 2.2 * (1 - u)} glow={0.5} />
                    {[0, 1, 2, 3, 4].map((i) => {
                      const a = mix(W(13, 'folds') + 0.1, ri, i / 4);
                      return <Sparks key={i} t={t} n={t > a && t < a + 0.35 ? 6 : 0} x={900 + (i % 2 ? 150 : -150)} y={560} w={160} h={140} seed={i} c="#fff" />;
                    })}
                  </Layer>
                  <Thermo x={1690} y={860} s={1.6} p={temp} />
                  <Big t={t} a={fa - 0.1} b={W(13, 'too') - 0.2} x={400} y={230} s={104} c="#ffd23a" edge={INK} r={-4}>
                    FASTER
                  </Big>
                  {/* three things go out */}
                  {(
                    [
                      [n1, 480, 'SHAPE'],
                      [n2, 900, 'ACTIVE SITE'],
                      [n3, 1320, 'SNIP'],
                    ] as [number, number, string][]
                  ).map(([a, x, w], i) => {
                    const p = popIn(t, n1 - 0.55 + i * 0.08);
                    return p <= 0 ? null : (
                      <g key={i} transform={`translate(${x} 215) scale(${p})`}>
                        <circle r={92} fill={t > a ? '#e9e4ee' : '#fff'} stroke={INK} strokeWidth={7} />
                        <g opacity={t > a ? 0.35 : 1}>
                          {i === 0 && <Mini t={t} x={0} y={14} s={0.4} />}
                          {i === 1 && (
                            <g>
                              <circle r={48} fill="#bdf7ec" />
                              <path d="M-34 -36L-7 30M34 -36L7 30" stroke={VIOLET} strokeWidth={19} strokeLinecap="round" />
                              <circle cx={-20} cy={-4} r={8} fill={TEAL} />
                              <circle cx={20} cy={-4} r={8} fill={TEAL} />
                            </g>
                          )}
                          {i === 2 && (
                            <g>
                              <Thread d="M-66 14Q-40 -4 -14 6" w={18} />
                              <Thread d="M14 6Q40 -4 66 14" w={18} />
                              <path d="M0 -52V-26M-30 -46L-18 -24M30 -46L18 -24" stroke={INK} strokeWidth={8} strokeLinecap="round" />
                            </g>
                          )}
                        </g>
                        <Cross t={t} a={a} b={1e9} x={66} y={-62} s={40} />
                        <rect x={-w.length * 14 - 22} y={104} width={w.length * 28 + 44} height={52} rx={26} fill="#fff" stroke={INK} strokeWidth={4} />
                        <Print x={0} y={142} s={35}>
                          {w}
                        </Print>
                      </g>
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

/* ================= 14 denatured ================= */
const S14: React.FC<T> = ({t}) => {
  const de = W(14, 'denatured'),
    ki = W(14, 'killed'),
    al = W(14, 'alive'),
    wh = W(14, 'whole'),
    no = W(14, 'not', 2),
    sc = W(14, 'scissors');
  const v = fly(t, [[157.8, 960, 540, 1.12], [160, 960, 540, 1.04], [162.8, 960, 560, 1.1], [167.4, 960, 540, 1.02]]),
    tape = pr(t, wh - 0.1, W(14, 'ribbon') + 0.3),
    flat = pr(t, wh - 0.5, wh) * (1 - pr(t, no - 0.5, no - 0.1)),
    bag = popIn(t, ki - 0.2) * (1 - pr(t, al - 0.45, al - 0.15)),
    open = pr(t, W(14, 'it') - 0.1, W(14, 'it') + 0.2, back),
    gh = pr(t, wh + 0.1, wh + 0.5);
  return (
    <g>
      <Paint />
      <Place id="tinhall" v={v} d={0.6} />
      <Layer v={v}>
        <Motes t={t} n={12} c="#fff" o={0.6} r={7} vx={5} vy={-8} />
        {[0, 1, 2].map((i) => (
          <Cube key={i} x={[205, 385, 1715][i]} y={965 + sn(t, 4, i * 0.3) * 10} s={1.6} a={sn(t, 6, i * 0.2) * 8} />
        ))}
        {/* cool again, and still open. It tries once to be scissors, and only waves */}
        <Enzyme t={t} x={960} y={600} s={1.28} u={1} flat={flat} r={t > no && t < sc + 0.8 ? sn(t, 0.55) * 5 : 0} />
        {gh > 0 && (
          <g opacity={gh}>
            <Ghost t={t} x={960} y={330} s={0.92} open={38} c={INK} />
            <Cross t={t} a={sc - 0.1} x={1190} y={400} s={62} />
          </g>
        )}
        {tape > 0 && (
          <g opacity={1 - pr(t, no - 0.4, no - 0.1)}>
            <g transform="translate(160 672)" stroke={INK} strokeWidth={4}>
              <rect x={0} y={0} width={1600 * tape} height={54} fill="#ffd23a" />
              {[...Array(54)].map((_, i) => (i * 30 < 1600 * tape ? <path key={i} d={`M${i * 30} 54v${i % 5 ? -16 : -30}`} /> : null))}
              <g transform={`translate(${1600 * tape} 27) rotate(${tape * 700})`}>
                <circle r={48} fill="#e0564e" />
                <circle r={17} fill="#fff" />
                <path d="M0 -40V-24" strokeWidth={6} />
              </g>
            </g>
          </g>
        )}
        {bag > 0 && (
          <g transform={`translate(960 330) scale(${bag * 1.35})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <path d="M-46 -60V-96Q-46 -112 -30 -112H30Q46 -112 46 -96V-60" fill="none" strokeWidth={13} />
            <path d="M-120 -56H120L132 84Q0 100 -132 84Z" fill="#6d4a3a" />
            <g transform={`translate(0 -56) scale(1 ${mix(1, 0.25, open)})`}>
              <path d="M-124 0Q0 -26 124 0L112 44Q0 58 -112 44Z" fill="#8a6350" />
            </g>
            {open > 0.2 && <ellipse cx={0} cy={-52} rx={104} ry={17} fill="#38241c" />}
            <circle cx={0} cy={32} r={34} fill="#fff" />
            <path d="M0 14V50M-18 32H18" stroke="#e0564e" strokeWidth={13} />
            {open > 0.5 && (
              <g transform={`translate(${sn(t, 0.9) * 46} ${-120 - (t - W(14, 'it')) * 60})`} strokeWidth={3.5}>
                <path d="M0 0Q-30 -26 -24 2Q-20 14 0 4Q20 14 24 2Q30 -26 0 0Z" fill="#efe6da" />
              </g>
            )}
          </g>
        )}
      </Layer>
      <Big t={t} a={de - 0.05} b={wh - 0.25} x={960} y={860} s={136} c="#e9dcff" edge="#3a2270">
        DENATURED
      </Big>
      <Big t={t} a={de + 0.45} b={wh - 0.25} x={960} y={965} s={70} c="#fff" edge="#3a2270">
        = SHAPE LOST
      </Big>
      <Big t={t} a={al - 0.1} b={wh - 0.2} x={960} y={330} s={92} c="#fff" edge={INK}>
        NEVER ALIVE
      </Big>
      <Big t={t} a={W(14, 'still') - 0.1} b={no - 0.2} x={960} y={830} s={84} c="#fff" edge="#3a2270">
        SAME STRIP, SAME LENGTH
      </Big>
    </g>
  );
};

/* ================= 15 one small question ================= */
const S15: React.FC<T> = ({t}) => {
  const se = W(15, 'Seven'),
    sp = W(15, 'spoon'),
    as = W(15, 'asks'),
    ge = W(15, 'gelatin'),
    lo = W(15, 'looks'),
    an = W(15, 'Animal'),
    bo = W(15, 'bones'),
    ve = W(15, 'vegetarian'),
    dn = W(15, 'Down');
  const lean = pr(t, sp - 0.2, sp + 0.2) * (1 - pr(t, as, as + 0.4));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="15"
        list={[
          {
            at: 0,
            el: () => (
              <Room
                t={t}
                id="party"
                k="15a"
                v={fly(t, [[167, 960, 580, 1.06], [169.4, 960, 600, 1.16], [171, 900, 620, 1.34], [174.2, 880, 620, 1.4]])}
                behind={
                  <g>
                    <Clock x={1340} y={380} r={84} h={6 + pr(t, 167.2, se + 0.2)} m={0} />
                    <Actor t={t} id="spoon" x={940} y={1400} s={0.9} mood={t < sp ? 'smile' : t < as ? 'joy' : 'ask'} lx={t < as ? -5 : 7} ly={t < as ? 5 : 0} hold={<SpoonProp a={-4 + sn(t, 2) * 3} />} />
                  </g>
                }
              >
                <Dish x={650} y={962} a={150} />
                <Jelly t={t} x={650} y={958} a={106} h={204} wob={sn(t, 1.1) * 5 + settle(t, sp, 22, 0.42)} />
                {[
                  [330, 1020, 0, 14],
                  [1240, 1030, 2, -13],
                  [1530, 1010, 1, -15],
                ].map(([x, y, n, a], i) => (
                  <Guest key={i} t={t} x={x + Math.sign(a) * lean * 40} y={y} n={n} s={0.95} a={a * lean} />
                ))}
              </Room>
            ),
          },
          {
            at: W(15, 'Kabir') - 0.2,
            x: 960,
            y: 700,
            c: CORAL,
            el: () => {
              const v = fly(t, [[173.6, 960, 540, 1.0], [176.8, 1000, 550, 1.08]]),
                flip = pr(t, lo - 0.2, lo + 0.35);
              return (
                <g>
                  <Place id="party_blur" v={fly(t, [[173.6, 900, 540, 1.1], [177, 1000, 560, 1.22]])} d={1} />
                  <Layer v={v}>
                    <Book t={t} x={1240} y={560} s={0.98} a={2}>
                      <Print x={0} y={-226} s={54} c="#b9446a">
                        GELATIN: MADE FROM
                      </Print>
                      <g transform={`translate(-200 20) scale(${1.25 * popIn(t, an)})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
                        <path d="M-92 -100Q-60 -84 -40 -112Q0 -92 40 -112Q60 -84 92 -100Q104 -62 78 -40Q92 10 80 46Q108 70 92 104Q62 96 44 84Q0 104 -44 84Q-62 96 -92 104Q-108 70 -80 46Q-92 10 -78 -40Q-104 -62 -92 -100Z" fill="#d9a877" />
                        <path d="M-40 -46Q-14 -66 6 -40Q0 -14 -30 -18ZM14 18Q40 4 52 28Q40 54 16 44Z" fill="#fff4e4" strokeWidth={4} />
                      </g>
                      <g transform={`translate(200 20) rotate(-32) scale(${1.25 * popIn(t, bo - 0.15)})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
                        <path d="M-70 -20Q-104 -56 -120 -22Q-150 -10 -124 12Q-116 46 -82 20H70Q104 56 120 22Q150 10 124 -12Q116 -46 82 -20Z" fill="#fffdf6" />
                      </g>
                      <Print x={-200} y={232} s={48}>
                        {t > an + 0.2 ? 'SKIN' : ''}
                      </Print>
                      <Print x={200} y={232} s={48}>
                        {t > bo ? 'BONES' : ''}
                      </Print>
                      {flip < 1 && (
                        <g transform={`translate(0 -300) scale(1 ${Math.cos(flip * Math.PI * 0.5)})`}>
                          <rect x={-432} y={0} width={864} height={594} rx={16} fill="#fffdf6" stroke={INK} strokeWidth={5} />
                          <Print x={0} y={410} s={330} c="#b9446a">
                            ?
                          </Print>
                        </g>
                      )}
                    </Book>
                    <Actor t={t} id="list" x={400} y={1390} s={0.96} flip mood={t < an ? 'calm' : t < bo ? 'ask' : 'worry'} lx={6} ly={3} hold={<Pencil t={t} />}>
                      <Pad t={t} />
                    </Actor>
                  </Layer>
                </g>
              );
            },
          },
          {
            at: W(15, 'Nani', 2) - 0.2,
            x: 960,
            y: 560,
            c: PINK,
            el: () => {
              const p = pr(t, dn, W(15, 'spoon', 2) + 0.05),
                [hx, hy] = hand('spoon', 1000, 1400, 0.9, 74, 226);
              return (
                <Room
                  t={t}
                  id="party"
                  k="15c"
                  v={fly(t, [[176.4, 1000, 580, 1.24], [178.2, 980, 600, 1.2], [180.6, 960, 620, 1.24]])}
                  behind={
                    <g>
                      <Actor t={t} id="shock" x={1420} y={1400} s={0.82} mood={t < ve ? 'worry' : 'shock'} lx={-7} ly={3} />
                      <Actor t={t} id="spoon" x={1000} y={1400} s={0.9} mood={t < dn + 0.5 ? 'calm' : 'smile'} lx={-4} ly={t > dn - 0.2 ? 7 : 2} />
                    </g>
                  }
                >
                  <Dish x={610} y={962} a={150} />
                  <Jelly t={t} x={610} y={958} a={106} h={204} wob={sn(t, 1.1) * 5} />
                  <g transform={`translate(${mix(hx, 850, p)} ${mix(hy, 985, p)}) rotate(${mix(-4, 82, p)}) scale(.83)`} stroke="#5a6b80" strokeWidth={5}>
                    <rect x={-6} y={-92} width={12} height={176} rx={6} fill="url(#pjSil)" />
                    <ellipse cx={0} cy={-120} rx={27} ry={40} fill="url(#pjSil)" />
                    <path d="M-12 -138Q-14 -112 -4 -98" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
                  </g>
                </Room>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ================= 16 one hour, one pineapple, one packet ================= */
const S16: React.FC<T> = ({t}) => {
  const ho = W(16, 'hour'),
    fr = W(16, 'fresh'),
    fu = W(16, 'full'),
    pe = W(16, 'perfect'),
    ag = W(16, 'agar'),
    we = W(16, 'seaweed'),
    [px, py] = hand('offer', 1290, 1450, 0.9, 140, 504);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="16"
        list={[
          {
            at: 0,
            el: () => {
              const x = mix(150, 760, pr(t, 180.2, W(16, 'cake'), eo));
              return (
                <Room
                  t={t}
                  id="kitchen"
                  k="16a"
                  v={fly(t, [[180, 900, 580, 1.08], [182, 960, 590, 1.2], [184.6, 1080, 620, 1.36]])}
                  behind={
                    <g>
                      <Clock x={1130} y={290} r={110} h={7} m={pr(t, ho, 184.6, lin) * 14} />
                      <Actor t={t} id="stride" x={x} y={1455 - step(t, 0.3) * (1 - pr(t, 181.6, 182))} s={0.88} mood={t < fr ? 'worry' : 'stern'} lx={5} ly={3} />
                    </g>
                  }
                >
                  <Thought t={t} x={1500} y={330} w={190} h={150} p={popIn(t, W(16, 'cake') - 0.1)} id="t16" plain>
                    <rect x={-300} y={-300} width={600} height={600} fill="#fff6f8" />
                    <Cake t={t} x={0} y={112} s={0.74} />
                  </Thought>
                </Room>
              );
            },
          },
          {
            // the pineapple goes to work; its hat stays at the party
            at: W(16, "Nani's") - 0.3,
            x: 960,
            y: 700,
            c: '#c93a58',
            el: () => {
              const off = pr(t, fr + 0.05, W(16, 'full') - 0.1, ei),
                drop = pr(t, fr - 0.05, fr + 0.4, lin);
              return (
                <Room t={t} id="party" k="16b" v={fly(t, [[182.8, 960, 640, 1.3], [184.8, 960, 700, 1.5]])}>
                  <Pineapple t={t} x={960} y={968 - 900 * off} s={1.02} hat={false} a={settle(t, W(16, "Nani's"), 4, 0.3)} />
                  <PartyHat x={mix(966, 730, drop)} y={mix(664, 978, drop ** 2) - 120 * Math.sin(drop * Math.PI)} s={0.97} a={9 - 369 * drop} />
                  <g transform="translate(1210 1000)" stroke={INK} strokeWidth={5} strokeLinejoin="round">
                    <path d="M-130 0L-120 -70H120L130 0Z" fill="#fff" />
                    <Print x={0} y={-19} s={48} c="#b9446a">
                      NANI'S
                    </Print>
                  </g>
                </Room>
              );
            },
          },
          {
            at: fu - 0.25,
            x: 960,
            y: 420,
            c: GOLD2,
            el: () => {
              const v = fly(t, [[184, 960, 560, 1.3], [185.4, 960, 540, 1.06], [186.9, 960, 540, 1.1]]);
              return (
                <g>
                  <Place id="sea" v={v} d={0.5} />
                  <Layer v={v}>
                    <Rays x={960} y={520} n={16} r={1100} c="#fff6d0" o={0.5} a={t * 6} />
                    {[...Array(15)].map((_, i) => {
                      const r = Math.floor(i / 5),
                        c = i % 5,
                        a = fu - 0.35 + (Math.abs(c - 2) + r) * 0.07,
                        k = popIn(t, a),
                        att = pr(t, pe - 0.15, pe + 0.05, eo);
                      return k > 0 && <Enzyme key={i} t={t} x={300 + c * 330} y={330 + r * 285} s={0.64 * k} open={mix(38 + sn(t, 0.9, i * 0.2) * 14, 24, att)} r={(1 - att) * sn(t, 1.7, i * 0.3) * 14} glow={0.4} />;
                    })}
                    {[...Array(8)].map((_, i) => (
                      <Spark key={i} x={300 + ((i * 2) % 5) * 330 + 30} y={190 + (i % 3) * 285} r={46 * Math.max(0, Math.sin(cl((t - pe - i * 0.07) / 0.5) * Math.PI))} />
                    ))}
                  </Layer>
                </g>
              );
            },
          },
          {
            at: W(16, 'and') - 0.1,
            x: 960,
            y: 540,
            c: '#ff9dbd',
            el: () => {
              const g = pr(t, we - 0.15, we + 0.9, eo),
                set = popIn(t, W(16, 'sets') - 0.05);
              return (
                <Room
                  t={t}
                  id="kitchen"
                  k="16c"
                  v={fly(t, [[186, 960, 590, 1.14], [188.4, 960, 600, 1.24], [191.4, 900, 620, 1.24]])}
                  behind={
                    <g>
                      {/* a frond of seaweed grows out of the packet */}
                      <g transform={`translate(${px} ${py - 160})`} strokeLinecap="round" fill="none">
                        {[-46, -22, 0, 24, 48].map((a, i) => {
                          const h = (190 + 60 * rnd(i)) * g,
                            s2 = sn(t, 2.6, i * 0.2) * 16 * g,
                            d = `M0 0Q${a * 0.6 + s2} ${-h * 0.5} ${a * 3 * g + s2} ${-h}M${a * 0.7 + s2 * 0.6} ${-h * 0.45}q${-34 * g} ${-6 * g} ${-36 * g} ${-52 * g}M${a * 1.4 + s2 * 0.7} ${-h * 0.66}q${34 * g} ${-4 * g} ${36 * g} ${-48 * g}M${a * 2.2 + s2 * 0.8} ${-h * 0.8}q${-26 * g} ${-6 * g} ${-26 * g} ${-38 * g}`;
                          return (
                            <g key={i}>
                              <path d={d} stroke="#8d2a52" strokeWidth={24 * g} />
                              <path d={d} stroke="#ee6f98" strokeWidth={14 * g} />
                            </g>
                          );
                        })}
                      </g>
                      <Actor t={t} id="offer" x={1290} y={1450} s={0.9} mood={t > ag ? 'joy' : 'smile'} lx={-6} ly={4} />
                    </g>
                  }
                >
                  <Packet t={t} x={px} y={py + 6} s={0.86 * popIn(t, W(16, 'packet') - 0.15)} name="AGAR" c={PINK} a={settle(t, ag, 5, 0.3)} />
                  {set > 0 && (
                    <g transform={`translate(620 990) scale(${set})`}>
                      <Dish x={0} y={2} a={150} />
                      <Jelly t={t} x={0} y={0} a={104} h={200} cubes={0} wob={settle(t, W(16, 'sets') + 0.2, 6, 0.24, 3)} />
                      <Sparks t={t} n={8} x={0} y={-130} w={280} h={220} seed={3} />
                    </g>
                  )}
                </Room>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ================= 17 it does not fit ================= */
const Halves: React.FC<{k: string; x?: number; left: any; right: any}> = ({k, x = 960, left, right}) => (
  <g>
    <clipPath id={'hl' + k}>
      <rect x={-50} y={-50} width={x + 50} height={1200} />
    </clipPath>
    <clipPath id={'hr' + k}>
      <rect x={x} y={-50} width={2000} height={1200} />
    </clipPath>
    <g clipPath={`url(#hl${k})`}>{left}</g>
    <g clipPath={`url(#hr${k})`}>{right}</g>
    <rect x={x - 7} y={-50} width={14} height={1200} fill="#fff" />
  </g>
);
/** the ring chain comes to the pocket, touches it, and slides off; k = 0..1 is one try */
const tryY = (k: number, top: number, stop: number) => (k < 0.4 ? mix(top, stop, eio(k / 0.4)) : k < 0.62 ? stop - 16 * Math.abs(Math.sin(((k - 0.4) / 0.22) * Math.PI * 2)) : mix(stop, top, eio((k - 0.62) / 0.38)));
const S17: React.FC<T> = ({t}) => {
  const smi = W(17, 'smiling'),
    cu = W(17, 'cut'),
    pt = W(17, 'proteins'),
    aga = W(17, 'Agar'),
    ca = W(17, 'carbohydrate'),
    fit = W(17, 'fit');
  const cuts = [cu + 0.05, pt + 0.15, pt + 0.6, pt + 1.05, pt + 1.5, pt + 1.95, pt + 2.4, pt + 2.85, pt + 3.3];
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="17"
        list={[
          {
            at: 0,
            el: () => (
              <g>
                <Place id="kitchen_blur" v={fly(t, [[191, 900, 540, 1.1], [194, 1000, 560, 1.26]])} d={1} />
                <Layer v={fly(t, [[191, 960, 540, 1], [193.8, 930, 450, 1.24]])}>
                  <Rays x={920} y={470} n={14} r={700} c="#fff3b0" o={0.6 * pr(t, smi - 0.2, smi + 0.2)} a={t * 8} />
                  <Actor t={t} id="plan" x={920} y={1520} s={1.06} mood={t < W(17, 'Tara') - 0.2 ? 'calm' : t < smi ? 'smile' : 'joy'} lx={-3} ly={-2} />
                  <g transform={`translate(560 330) scale(${popIn(t, smi - 0.1)})`}>
                    <Spark x={0} y={0} r={64} />
                  </g>
                </Layer>
              </g>
            ),
          },
          {
            at: W(17, 'These') - 0.2,
            x: 700,
            y: 330,
            c: '#ffd9cd',
            el: () => {
              const v = fly(t, [[193.4, 960, 540, 1.03], [199, 960, 550, 1.1]]),
                split = mix(1990, 960, pr(t, aga - 0.25, aga + 0.25)),
                ex = mix(960, 480, pr(t, aga - 0.25, aga + 0.25));
              return (
                <g>
                  <Halves
                    k="17"
                    x={split}
                    left={
                      <g>
                        <Place id="sea" v={v} d={0.4} />
                        <Enzyme t={t} x={ex} y={660} s={1.25} open={bite(t, cuts, 44, 0.12)} glow={0.45} />
                        <Feed t={t} at={cuts} x={ex} y={660} s={1.25} top={310} />
                      </g>
                    }
                    right={
                      <g>
                        <Place id="reef" v={{...v, cx: v.cx - 300}} d={0.4} />
                        <Agar t={t} x0={1010} y0={330} x1={1900} y1={300} r={44} seed={1} />
                        <Agar t={t} x0={1010} y0={520} x1={1900} y1={560} r={44} seed={2} />
                        <Agar t={t} x0={1010} y0={740} x1={1900} y1={710} r={44} seed={3} />
                      </g>
                    }
                  />
                  <Big t={t} a={pt - 0.05} x={mix(960, 480, pr(t, aga - 0.25, aga + 0.25))} y={180} s={100} c="#fff" edge="#8f3a35">
                    PROTEIN
                  </Big>
                  <Big t={t} a={ca - 0.05} x={1440} y={180} s={86} c="#fff" edge="#8d2a52">
                    CARBOHYDRATE
                  </Big>
                </g>
              );
            },
          },
          {
            at: W(17, 'Its') - 0.15,
            x: 1440,
            y: 520,
            c: '#ffb1cb',
            el: () => {
              const v = fly(t, [[198.6, 960, 540, 1.02], [200, 960, 560, 1.16], [202, 960, 560, 1.22]]),
                k = cl((t - W(17, 'threads') + 0.1) / 2.6);
              return (
                <g>
                  <Place id="reef" v={v} d={0.5} />
                  <Layer v={v}>
                    <Motes t={t} n={12} c="#fff" o={0.7} r={8} vx={5} vy={-14} />
                    <Enzyme t={t} x={960} y={820} s={2.3} open={44 + (k > 0.36 && k < 0.64 ? sn(t, 0.36) * 5 : 0)} glow={0.6} />
                    <Agar t={t} x0={210} y0={tryY(k, 60, 548)} x1={1710} y1={tryY(k, 60, 548)} r={74} amp={6} seed={0} />
                    <Cross t={t} a={fit} b={1e9} x={1500} y={760} s={96} />
                  </Layer>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ================= 18 not one has a job ================= */
const S18: React.FC<T> = ({t}) => {
  const go = W(18, 'goes'),
    fr = W(18, 'fresh'),
    tr = W(18, 'try'),
    tr2 = W(18, 'try', 2),
    al = W(18, 'All'),
    shp = W(18, 'sharp'),
    job = W(18, 'job');
  const k1 = cl((t - tr + 0.2) / 2.0),
    k2 = cl((t - tr2 + 0.1) / 1.5);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="18"
        list={[
          {
            at: 0,
            el: () => {
              const tip = pr(t, go - 0.2, go + 0.2);
              return (
                <Room
                  t={t}
                  id="kitchen"
                  k="18a"
                  v={fly(t, [[201.4, 900, 590, 1.12], [204.2, 960, 640, 1.34]])}
                  behind={
                    <Actor t={t} id="stride" x={690} y={1430} s={0.9} mood="smile" lx={5} ly={7}>
                      <g transform={`translate(648 440) rotate(${tip * 38})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
                        {t < go + 0.6 && [0, 1, 2, 3].map((i) => <Cube key={i} x={-58 + i * 38} y={-92 - (i % 2) * 20} s={0.8} a={i * 40} />)}
                        <path d="M-108 -84H108Q100 0 40 6H-40Q-100 0 -108 -84Z" fill="#fff" />
                        <path d="M-84 -62Q-76 -20 -44 -10" stroke="#cfe0ee" strokeWidth={9} fill="none" strokeLinecap="round" />
                      </g>
                    </Actor>
                  }
                >
                  {/* off the heat: the pan stands on a wooden board */}
                  <rect x={870} y={1006} width={430} height={26} rx={12} fill="#c98f55" stroke={INK} strokeWidth={5} />
                  <g transform="translate(1085 1006)" stroke={INK} strokeWidth={6} strokeLinejoin="round">
                    <path d="M170 -104H330" strokeWidth={26} strokeLinecap="round" />
                    <path d="M170 -104H330" stroke="#5b6f8a" strokeWidth={15} strokeLinecap="round" />
                    <path d="M-176 -130L-160 -14Q-158 0 -140 0H140Q158 0 160 -14L176 -130Z" fill="url(#pjSil)" />
                    <ellipse cx={0} cy={-130} rx={178} ry={34} fill="#dfe9f2" />
                    <ellipse cx={0} cy={-126} rx={158} ry={26} fill="#ffe7a8" stroke="#d9a53a" strokeWidth={4} />
                  </g>
                  {[...Array(8)].map((_, i) => {
                    const a = go - 0.05 + i * 0.12,
                      p = pr(t, a, a + 0.42, ei);
                    return p <= 0 || p >= 1 ? null : <Cube key={i} x={mix(985, 1050 + (i % 4) * 26, p)} y={mix(700, 872, p)} s={0.72} a={i * 50 + p * 160} />;
                  })}
                  {t > fr && [0, 1, 2, 3].map((i) => <Cube key={i} x={990 + i * 64} y={874 + (i % 2) * 7 + sn(t, 1.8, i * 0.3) * 3} s={0.55} a={i * 40} />)}
                  <Splash t={t} a={go + 0.4} x={1085} y={866} v={260} n={8} r={8} />
                  <Thermo x={1200} y={884} s={0.92} p={0.48} txt="48 °C" />
                </Room>
              );
            },
          },
          {
            at: W(18, 'The', 2) - 0.2,
            x: 1085,
            y: 780,
            c: '#ffe7a8',
            el: () => {
              const v = fly(t, [[203.5, 960, 540, 1.04], [206, 900, 560, 1.12], [208, 1040, 560, 1.12]]);
              return (
                <g>
                  <Place id="reef" v={v} d={0.5} />
                  <Layer v={v}>
                    <Motes t={t} n={12} c="#fff" o={0.7} r={8} vx={5} vy={-14} />
                    <Enzyme t={t} x={560} y={760} s={1.4} open={42 + (k1 > 0.36 && k1 < 0.64 ? sn(t, 0.32) * 7 : 0)} glow={0.5} />
                    <Enzyme t={t} x={1400} y={760} s={1.4} open={42 + (k2 > 0.36 && k2 < 0.64 ? sn(t, 0.32) * 7 : 0)} glow={0.5} />
                    <Agar t={t} x0={170} y0={tryY(k1, 170, 597)} x1={900} y1={tryY(k1, 170, 597)} r={45} amp={6} seed={0} />
                    <Agar t={t} x0={1060} y0={tryY(k2, 170, 597)} x1={1790} y1={tryY(k2, 170, 597)} r={45} amp={6} seed={2} />
                    <Cross t={t} a={W(18, 'fit')} b={tr2 + 0.4} x={850} y={760} s={66} />
                    <Cross t={t} a={W(18, 'another') + 0.05} b={1e9} x={1690} y={760} s={66} />
                  </Layer>
                </g>
              );
            },
          },
          {
            // a plain cut: a circle opening here would seem to break a chain
            at: al - 0.2,
            cut: true,
            el: () => {
              const v = fly(t, [[207.6, 960, 540, 1.16], [209.6, 960, 540, 1.04], [212.8, 960, 560, 1.1]]),
                sit = pr(t, W(18, 'and') - 0.2, W(18, 'one') + 0.1);
              return (
                <g>
                  <Place id="reef" v={v} d={0.5} />
                  <Layer v={v}>
                    {/* a calm pink net that holds its water */}
                    <Agar t={t} x0={40} y0={170} x1={1880} y1={140} r={30} seed={1} />
                    <Agar t={t} x0={440} y0={40} x1={424} y1={960} r={30} seed={2} />
                    <Agar t={t} x0={968} y0={40} x1={952} y1={960} r={30} seed={3} />
                    <Agar t={t} x0={1480} y0={40} x1={1496} y1={960} r={30} seed={4} />
                    {[[640, 90], [1290, 80], [130, 330], [1800, 320]].map(([x, y], i) => (
                      <Drop1 key={i} t={t} x={x} y={y + 20} r={46} seed={i * 0.3} mood="happy" />
                    ))}
                    {[0, 1].map((r) => (
                      <g key={r} transform={`translate(0 ${(1 - sit) * 620})`} stroke={INK} strokeWidth={6}>
                        <rect x={190} y={520 + r * 300} width={1540} height={36} rx={14} fill="#c98f55" />
                        <path d={`M300 ${556 + r * 300}v70M1620 ${556 + r * 300}v70M960 ${556 + r * 300}v70`} strokeWidth={16} />
                      </g>
                    ))}
                    {[...Array(12)].map((_, i) => {
                      const r = Math.floor(i / 6),
                        c = i % 6,
                        x = 300 + c * 264,
                        y = mix(330 + r * 330 + sn(t, 2.4, i * 0.2) * 14, 405 + r * 300, sit),
                        k = popIn(t, al - 0.2 + i * 0.03),
                        file = i === 2 && t > job - 0.3;
                      return (
                        <g key={i}>
                          <Enzyme t={t} x={x} y={y} s={0.56 * k} open={mix(34 + sn(t, 1.1, i * 0.23) * 12, 20 + (sit === 1 ? Math.max(0, sn(t, 1.9, i * 0.37)) * 10 : 0), sit)} r={(1 - sit) * sn(t, 2, i * 0.3) * 10} glow={0.35} />
                          {sit > 0.6 && (
                            <g transform={`translate(${x + 78} ${y + 76}) rotate(${sn(t, 1.6, i * 0.2) * 5}) scale(${cl((sit - 0.6) * 3)})`} stroke={INK} strokeWidth={4}>
                              <rect x={-29} y={-24} width={58} height={48} rx={7} fill="#fff" />
                              <Print x={0} y={13} s={35} c="#b9446a">
                                {i + 1}
                              </Print>
                            </g>
                          )}
                          {file && (
                            <g transform={`translate(${x + sn(t, 0.34) * 22} ${y - 176}) rotate(-14)`} stroke={INK} strokeWidth={4}>
                              <rect x={-66} y={-10} width={110} height={20} rx={9} fill="#ffb1cb" />
                              <rect x={44} y={-7} width={40} height={14} rx={6} fill="#fff" />
                            </g>
                          )}
                        </g>
                      );
                    })}
                    {[...Array(12)].map((_, i) => (
                      <Spark key={i} x={300 + (i % 6) * 264 + 34} y={330 + Math.floor(i / 6) * 330 - 110} r={38 * Math.max(0, Math.sin(cl((t - shp + 0.1 - i * 0.03) / 0.45) * Math.PI))} />
                    ))}
                  </Layer>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ================= 19 two ways ================= */
const S19: React.FC<T> = ({t}) => {
  const tw = W(19, 'two'),
    je = W(19, 'jelly'),
    un = W(19, 'Unfold'),
    he = W(19, 'heat'),
    gi = W(19, 'give'),
    no = W(19, 'nothing'),
    fi = W(19, 'fits');
  const u = pr(t, W(19, 'enzyme') - 0.2, he + 0.3, lin),
    k = cl((t - gi + 0.1) / 2.4),
    nod = settle(t, je - 0.1, 26, 0.7, 1);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="19"
        list={[
          {
            at: 0,
            el: () => (
              <Room t={t} id="kitchen" k="19a" v={fly(t, [[212.2, 960, 640, 1.2], [215.8, 960, 700, 1.4]])}>
                {[0, 1].map((i) => {
                  const p = popIn(t, tw - 0.25 + i * 0.2);
                  return (
                    <g key={i}>
                      <g transform={`translate(${i ? 1230 : 690} 1006) scale(${p})`}>
                        <Dish x={0} y={2} a={168} />
                        <Jelly t={t} x={0} y={0} a={118} h={232} wob={(i ? -0.28 : 1) * nod + (i ? 0 : sn(t, 1.1) * 4)} />
                      </g>
                      {i ? <Packet t={t} x={1440} y={1016} s={0.86 * popIn(t, W(19, 'ways') + 0.1)} name="AGAR" c={PINK} /> : <Tin x={480} y={1016} s={1.05 * popIn(t, W(19, 'ways'))} open={1} />}
                      <g transform={`translate(${i ? 1230 : 690} 660) scale(${popIn(t, W(19, 'save') + i * 0.18)})`}>
                        <circle r={58} fill={i ? PINK : '#4f8fc4'} stroke="#fff" strokeWidth={9} />
                        <Print x={0} y={26} s={74} c="#fff">
                          {i + 1}
                        </Print>
                      </g>
                    </g>
                  );
                })}
              </Room>
            ),
          },
          {
            at: un - 0.2,
            x: 690,
            y: 620,
            c: '#ffd27a',
            el: () => {
              const sp = mix(1990, 960, pr(t, W(19, 'Or') - 0.2, W(19, 'Or') + 0.25)),
                ex = mix(960, 480, pr(t, W(19, 'Or') - 0.2, W(19, 'Or') + 0.25)),
                v = fly(t, [[215.3, 960, 540, 1.04], [220.6, 960, 550, 1.12]]);
              return (
                <g>
                  <Halves
                    k="19"
                    x={sp}
                    left={
                      <g>
                        <Place id="tinhall" v={v} d={0.5} />
                        <Glow x={ex} y={1050} r={900} c="#ff9a3a" o={0.65 * pr(t, un, he) * (1 - pr(t, W(19, 'Or'), gi + 0.4))} />
                        <Shimmer t={t} y0={300} y1={1000} x0={100} x1={sp - 60} n={9} c="#fff3c0" o={0.6 * (1 - pr(t, W(19, 'Or'), gi + 0.4))} />
                        <Enzyme t={t} x={ex + Math.sin(t * 57) * 6 * pr(t, un, un + 0.3) * (1 - u)} y={600} s={mix(1.4, mix(1.2, 0.88, pr(t, W(19, 'Or') - 0.2, W(19, 'Or') + 0.25)), u)} r={-43 * pr(t, W(19, 'Or') - 0.2, W(19, 'Or') + 0.25)} u={u} open={40} />
                      </g>
                    }
                    right={
                      <g>
                        <Place id="reef" v={v} d={0.5} />
                        <Enzyme t={t} x={1440} y={700} s={1.0} open={42 + (k > 0.36 && k < 0.64 ? sn(t, 0.32) * 6 : 0)} />
                        <Agar t={t} x0={1040} y0={tryY(k, 270, 583)} x1={1850} y1={tryY(k, 270, 583)} r={38} amp={6} seed={0} />
                      </g>
                    }
                  />
                  {[
                    ['1', '#4f8fc4', ex, un, 'UNFOLD IT'],
                    ['2', PINK, 1440, no, 'NOTHING FITS'],
                  ].map(([n, c, x, a, w], i) => (
                    <g key={i}>
                      <g transform={`translate(${x as number} 120) scale(${popIn(t, (a as number) - 0.1)})`}>
                        <circle r={56} fill={c as string} stroke="#fff" strokeWidth={9} />
                        <Print x={0} y={25} s={70} c="#fff">
                          {n}
                        </Print>
                      </g>
                      <Big t={t} a={i ? fi - 0.35 : he - 0.1} x={x as number} y={985} s={i ? 88 : 96} c="#fff" edge={i ? '#8d2a52' : '#2f5f8f'}>
                        {w as string}
                      </Big>
                    </g>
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

/* ================= 20 the jelly stands ================= */
const S20: React.FC<T> = ({t}) => {
  const li = W(20, 'lifts'),
    mo = W(20, 'mould'),
    bre = W(20, 'breathes'),
    st = W(20, 'stands'),
    pal = W(20, 'palace'),
    mv = W(20, 'moves'),
    hb = W(20, 'handbag'),
    ca = W(20, 'case');
  const up = pr(t, li - 0.1, mo + 0.35, eio),
    foot = mix(2060, 1420, up),
    rim = hand('lift', 960, foot, 0.88, 281, 86)[1],
    shut = pr(t, st + 0.3, st + 1.1);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="20"
        list={[
          {
            at: 0,
            el: () => (
              <Room
                t={t}
                id="party"
                k="20a"
                v={fly(t, [[219.8, 960, 570, 1.04], [222.6, 960, 580, 1.2], [bre, 960, 575, 1.22], [st - 0.1, 960, 575, 1.24]], t > bre ? 0.2 : 1)}
                behind={
                  <g>
                    <Clock x={700} y={275} r={84} h={7 + pr(t, 219.9, W(20, 'Eight') + 0.3)} m={0} />
                    {t < li - 0.1 ? <Actor t={t} id="plan" x={960} y={1400 + 640 * pr(t, li - 0.5, li - 0.12, ei)} s={0.86} mood="worry" lx={-3} ly={3} /> : <Actor t={t} id="lift" x={960} y={foot} s={0.88} mood={t < bre ? 'worry' : 'shock'} ly={7} hold={rim < 800 ? <Mould x={281} y={90} a={98} h={186} /> : null} />}
                    <Actor t={t} id="list" x={1530} y={1400} s={0.82} mood="worry" lx={-7} ly={4} hold={<Umbrella x={62} y={420} s={1.0} open={1} a={-4} />} />
                    <Actor t={t} id="spoon" x={500} y={1330} s={0.82} flip mood="calm" lx={7} ly={5} />
                  </g>
                }
              >
                <Dish x={960} y={968} a={132} />
                <Jelly t={t} x={960} y={964} a={82} h={158} wob={0} />
                {rim >= 800 && <Mould x={960} y={Math.min(962, rim)} a={98 * 0.88} h={186 * 0.88} />}
                <Guest t={t < bre ? t : bre} x={300} y={1040} n={0} s={0.9} />
                <Guest t={t < bre ? t : bre} x={1640} y={1040} n={2} s={0.9} />
              </Room>
            ),
          },
          {
            at: st - 0.2,
            x: 960,
            y: 760,
            c: '#fff3b0',
            el: () => (
              <Room t={t} id="party" k="20b" v={fly(t, [[224, 960, 740, 1.6], [225.4, 960, 730, 1.5], [227.2, 940, 740, 1.42]])} behind={<Rays x={930} y={780} n={16} r={620} c="#fff3b0" o={0.6} a={t * 7} />}>
                <Dish x={930} y={974} a={230} />
                <Jelly t={t} x={930} y={968} a={160} h={330} cubes={7} wob={settle(t, st, 5, 0.22, 3)} />
                <g transform="translate(1290 976)">
                  <Mould x={0} y={0} a={110} h={212} />
                  {/* the jelly looks at itself in the silver */}
                  <g transform="translate(-18 -10) scale(.34 .36)" opacity={0.55}>
                    <Jelly t={t} x={0} y={0} a={120} h={300} cubes={3} />
                  </g>
                </g>
                <Sparks t={t} n={12} x={930} y={720} w={460} h={340} seed={7} />
                <Confetti t={t} a={pal - 0.05} x={930} y={560} n={44} v={800} />
              </Room>
            ),
          },
          {
            at: W(20, 'Somebody') - 0.2,
            x: 960,
            y: 700,
            c: CORAL,
            el: () => {
              const s1 = pr(t, mv, hb + 0.1),
                s2 = pr(t, ca - 0.25, ca + 0.1),
                x = 760 - 190 * s1 - 60 * s2;
              return (
                <Room
                  t={t}
                  id="party"
                  k="20c"
                  v={fly(t, [[226.7, 880, 640, 1.34], [229, 820, 640, 1.42], [230.6, 860, 620, 1.3]])}
                  behind={<Actor t={t} id="delight" x={1130} y={1390} s={0.82} mood="joy" />}
                >
                  <Dish x={1130} y={972} a={150} />
                  <Jelly t={t} x={1130} y={968} a={100} h={204} />
                  <Bag t={t} x={x} y={1000} s={0.96} a={-4 * Math.sin(s1 * Math.PI) - 3 * Math.sin(s2 * Math.PI)} />
                  <g transform={`translate(${x - 108} 968)`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
                    <path d="M-330 190Q-190 120 -40 8" strokeWidth={92} fill="none" />
                    <path d="M-330 190Q-190 120 -40 8" stroke="#e98aa2" strokeWidth={80} fill="none" />
                    <path d="M-72 -16Q-30 -56 22 -48Q48 -44 40 -28L14 -20Q52 -22 48 -4L12 0Q46 4 38 22L4 20Q26 34 8 44Q-34 50 -52 30Z" fill={SKIN} />
                  </g>
                </Room>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* ================= 21 the only guest that stayed ================= */
const S21: React.FC<T> = ({t}) => {
  const ck = W(21, 'cake'),
    un = W(21, "Uncle's"),
    spe = W(21, 'speech'),
    en = W(21, 'end'),
    gu = W(21, 'guest'),
    run = W(21, 'run'),
    rec = LE(21) + 1.4;
  const roll = pr(t, un, spe + 0.6, lin),
    blow = pr(t, ck, ck + 0.35),
    eve = pr(t, spe - 0.4, gu);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        k="21"
        list={[
          {
            at: 0,
            el: () => (
              <Room
                t={t}
                id="party"
                k="21a"
                v={fly(t, [[230, 700, 640, 1.34], [232, 820, 630, 1.3], [234.4, 1130, 600, 1.2]])}
                behind={<Actor t={t} id="delight" x={760} y={1390} s={0.84} mood={t > ck - 0.2 && t < ck + 0.3 ? 'shock' : 'joy'} />}
              >
                <Cake t={t} x={470} y={985} s={0.95} lit={1 - blow} />
                {blow > 0 && <g opacity={0.45}>{[0, 1, 2, 3].map((i) => <Poof key={i} t={t} a={ck + 0.1 + i * 0.05} x={390 + i * 55} y={730} r={60} n={3} c="#ffffff" />)}</g>}
                <Dish x={960} y={970} a={140} />
                <Jelly t={t} x={960} y={966} a={96} h={190} />
                <g opacity={pr(t, un - 0.5, un)}>
                  <Uncle t={t} x={1450 + 300 * (1 - pr(t, un - 0.5, un + 0.1, eo))} y={760} s={1.02} roll={roll * 0.55} />
                </g>
              </Room>
            ),
          },
          {
            at: W(21, 'By') - 0.25,
            x: 1450,
            y: 700,
            c: '#d9e8fb',
            el: () => (
              <Room
                t={t}
                id="party"
                k="21b"
                v={fly(t, [[234.6, 960, 580, 1.06], [237, 960, 590, 1.12], [239.6, 940, 650, 1.36], [248.5, 940, 650, 1.5]])}
                behind={
                  <g>
                    <rect x={-200} y={-200} width={2400} height={1400} fill="#9fc4f2" opacity={0.3 * eve} />
                    {/* at last: Nani, a spoon, and a jelly that waits */}
                    <Actor t={t} id="spoon" x={1210} y={1400 + 640 * (1 - pr(t, W(21, 'away'), W(21, 'away') + 0.5, eo))} s={0.86} mood="joy" lx={-6} ly={5} hold={<SpoonProp a={-6 + sn(t, 1.3) * 5} />} />
                  </g>
                }
              >
                <Dish x={940} y={968} a={150} />
                <Jelly t={t} x={940} y={964} a={108} h={214} />
                {/* they tiptoe out, the handbag first */}
                <g transform={`translate(${620 - Math.max(0, t - gu + 1.6) * 330} ${1000 - step(t, 0.3)})`}>
                  <Bag t={t} x={0} y={0} s={0.8} a={sn(t, 0.6) * 5} />
                </g>
                {[
                  [420, 1],
                  [1310, 2],
                  [720, 4],
                  [1120, 0],
                ].map(([x, n], i) => {
                  const d = Math.max(0, t - gu + 1.4 - i * 0.42);
                  return <Guest key={i} t={t} x={x + (i % 2 ? 1 : -1) * d * 360} y={1050 - (d > 0 ? step(t + i * 0.1, 0.3) : 0)} n={n} s={0.95} a={d > 0 ? (i % 2 ? 6 : -6) : 0} />;
                })}
                <Uncle t={t} x={1600 + Math.max(0, t - run) * 620} y={800 - (t > run ? step(t, 0.3) : 0)} s={0.95} roll={0.6} />
                <Sparks t={t} n={t > run - 0.2 ? 12 : 0} x={940} y={800} w={380} h={260} seed={9} />
                <Spark x={1010} y={790} r={50 * popIn(t, W(21, 'away') - 0.05)} />
              </Room>
            ),
          },
        ]}
      />
      <Recap t={t} a={rec} rows={['ENZYME: SPEEDS UP ONE KIND OF REACTION', 'ACTIVE SITE: WHERE THE MOLECULE FITS', 'AN ENZYME IS NOT USED UP', 'HEAT: DENATURED, SHAPE LOST', 'NO FIT, NO REACTION']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffc93f', 480, 900]},
  {C: S2, from: [PINK, 960, 540]},
  {C: S3, from: ['#fffaf0', 1210, 560]},
  {C: S4, from: ['#ffe795', 700, 860]},
  {C: S5, from: ['#ffd84d', 960, 200]},
  {C: S6, from: ['#e9dcff', 960, 600]},
  {C: S7, k: 'zoom'},
  {C: S8, from: ['#ffffff', 1560, 200]},
  {C: S9, from: ['#2fa56a', 1010, 900]},
  {C: S10, from: ['#eaf7ff', 1180, 760]},
  {C: S11, from: [GOLD2, 1020, 960]},
  {C: S12, from: ['#7cc0e8', 1130, 900]},
  {C: S13, k: 'zoom'},
  {C: S14, k: 'dis'},
  {C: S15, from: [PINK, 960, 540]},
  {C: S16, from: ['#ffd23a', 700, 900]},
  {C: S17, from: ['#ff9dbd', 700, 560]},
  {C: S18, from: ['#fffaf0', 960, 540]},
  {C: S19, from: [GOLD2, 960, 540]},
  {C: S20, from: ['#b9cdf0', 960, 540]},
  {C: S21, from: ['#ffd23a', 560, 860]},
];
