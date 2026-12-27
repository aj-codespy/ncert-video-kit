// Lines 14 to 20: the vase speaks for herself
import React from 'react';
import {Beams, Book, Burst, Desk, Door, Glue, HopI, Mask, Pops, Snap, Sweat, Tea, Tripod} from './props';
import {
  Bag, Bat, BigI, Cat, CatNap, Chair, Clock, Cloud, Cup, Curtain, Dots, FL, Frame, GOLD, Halo, Heart, INK, Man, N, NAVY, Notebook, Pencil, Plate, RED, STEP, Scrawl, Shots, TY, Table, TrayV, VS, Vase, World,
  cam, inOut, jolt, popIn, spot, sunday, useUid,
} from './cast';
import {HandUp, S1, S2} from './a';
import {S12, S8} from './b';
import {L, LE, Layer, Motes, Pic, Place, Recap, Sparks, back, cl, ei, eio, eo, kf, mix, pr, rnd, sn, wd} from '@kit';

type S = React.FC<{t: number}>;

/* 14 ------------------------------------------------ Yes, me. The pieces on the tray. I am the vase. I have been telling you this from the start. */
export const S14: S = ({t}) => {
  const yes = wd(14, 'Yes'),
    me = wd(14, 'me'),
    pieces = wd(14, 'pieces'),
    tray = wd(14, 'tray'),
    I = wd(14, 'I'),
    vase = wd(14, 'vase'),
    tell = wd(14, 'telling'),
    did = wd(14, 'Did'),
    ask = wd(14, 'ask'),
    talking = wd(14, 'talking');
  const wake = pr(t, me - 0.1, me + 0.25, back),
    shut = Math.max(1 - pr(t, yes + 0.12, yes + 0.3), Math.sin(cl((t - yes - 0.42) / 0.18) * Math.PI)),
    first = t < yes ? 0 : shut;
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(14) - 0.3, 960, 640, 1.16], [me, 960, 640, 1.3], [tray + 0.2, 960, 640, 1.24], [vase, 960, 590, 1.06], [tell, 960, 580, 1.1]]),
              whole = 1 - pr(t, I + 0.05, vase + 0.05, back),
              shuffle = t > pieces - 0.05 && t < I + 0.1 ? 1 : 0,
              q = t - pieces,
              turned = 180 * (1 - pr(t, vase + 0.25, vase + 0.5, back));
            return (
              <Tea
                t={t}
                v={v}
                blur
                on={
                  <g>
                    <Beams t={t} x={960} y={700} r={900} o={0.6 * pr(t, I, vase)} />
                    <TrayV
                      t={t}
                      x={960}
                      y={940}
                      s={1.62}
                      p={Math.max(0, whole)}
                      wake={wake}
                      shut={first}
                      smile={mix(0.4, 1, wake)}
                      talk={t > me + 0.35 && t < tell ? 0.8 : 0}
                      ly={-0.1}
                      jump={
                        t < vase + 0.55
                          ? (i) => [
                              shuffle * Math.sin(q * 9 + i * 1.7) * 12,
                              -shuffle * Math.abs(Math.sin(q * 8 + i * 0.9)) * 26,
                              shuffle * Math.sin(q * 10 + i) * 8 + (i === 0 && whole < 0.5 ? turned : 0),
                            ]
                          : undefined
                      }
                    />
                    <Sparks t={t} n={t > I ? 14 : 0} x={560} y={330} w={800} h={560} r={26} />
                  </g>
                }
              />
            );
          },
        },
        {
          a: tell - 0.1,
          k: 'slide',
          f: () => {
            // the same frames as before, and this time we know where to look
            const shots: [S, number, number, number, number, number][] = [
              [S1, wd(1, 'who', 2) + 0.4, 500, 300, 0.4, 130],
              [S2, wd(2, 'two') + 0.45, 1420, 300, 0.4, 150],
              [S8, wd(8, 'anybody') + 0.6, 500, 780, 0.4, 150],
              [S12, wd(12, 'well') + 0.5, 1420, 780, 0.4, 170],
            ];
            const at = [
              [566, 385], [1517, 412], [800, 905], [1350, 925],
            ];
            return (
              <g>
                <Place id="pages" v={cam(t, [[tell, 960, 540, 1.05], [did, 960, 540, 1.16]])} d={1} />
                {shots.map(([C, at0, x, y, k], i) => {
                  const p = popIn(t, tell - 0.05 + i * 0.17, 0.4);
                  return p <= 0 ? null : (
                    <g key={i}>
                      <Snap x={x} y={y} k={k * p} a={[-2, 2, 1.5, -1.5][i]}>
                        <C t={at0} />
                      </Snap>
                    </g>
                  );
                })}
                {at.map(([x, y], i) => {
                  const q = pr(t, tell + 0.5 + i * 0.14, tell + 0.78 + i * 0.14, eo);
                  return q <= 0 ? null : (
                    <g key={i} transform={`translate(${x} ${y}) rotate(-8)`} fill="none" strokeLinecap="round">
                      <ellipse rx={124} ry={82} pathLength={1} strokeDasharray={`${q} 2`} stroke="#fff" strokeWidth={22} />
                      <ellipse rx={124} ry={82} pathLength={1} strokeDasharray={`${q} 2`} stroke={RED} strokeWidth={13} />
                    </g>
                  );
                })}
              </g>
            );
          },
        },
        {
          a: did - 0.08,
          k: 'iris',
          x: 960,
          y: 640,
          c: '#ffe08a',
          f: () => {
            const v = cam(t, [[did, 960, 620, 1.24], [talking + 0.8, 1010, 620, 1.36]]);
            return (
              <Tea
                t={t}
                v={v}
                on={
                  <g>
                    <TrayV t={t} x={1120} y={960} s={1.28} p={0} wake={1} smile={1} lx={t > ask + 0.4 ? -0.9 : 0} ly={-0.1} talk={t < talking + 0.4 ? 0.8 : 0} brow={t > talking ? 0.7 : 0} />
                    <HopI t={t} stops={[[did - 0.2, 60, 985, 1.2], [ask + 0.35, 690, 985, 1.2]]} d={0.7} up={60} spin={-300} />
                    <Burst t={t} a={ask + 0.38} x={690} y={800} r={230} c="#ffd84a" />
                    <Cup x={360} y={990} s={0.85} />
                  </g>
                }
              />
            );
          },
        },
      ]}
    />
  );
};

/* 15 ------------------------------------------------ Papa loves me. Every Sunday … he tiptoes in, and moves me a little nearer to the edge. For the light. */
export const S15: S = ({t}) => {
  const saw = wd(15, 'saw'),
    papa = wd(15, 'Papa'),
    loves = wd(15, 'loves'),
    every = wd(15, 'Every'),
    he = wd(15, 'he'),
    tip = wd(15, 'tiptoes'),
    moves = wd(15, 'moves'),
    little = wd(15, 'little'),
    edge = wd(15, 'edge'),
    forL = wd(15, 'For'),
    light = wd(15, 'light');
  // nine Sundays: the first one slowly, the others in a hurry
  const step = kf(t, [[moves - 0.05, 0], [moves + 0.55, 1], [little + 0.15, 1], [edge + 0.25, N - 1]], (x) => x),
    whole = Math.floor(step + 1e-6),
    n = whole + pr(step - whole, 0.1, 0.8, eio),
    vx = sunday(0) - n * STEP,
    px = kf(t, [[he - 0.1, 1700], [moves - 0.15, sunday(0) + 125 + 244]], (x) => x),
    walk = t < moves - 0.15,
    X = walk ? px : vx + 125 + 244 + (n > 0 && step - whole > 0.8 ? 6 : 0),
    hop = walk && t > he - 0.1 ? Math.abs(Math.sin((t - he) * 9)) * 20 : 0;
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(15) - 0.3, 760, 540, 1.9], [saw, 740, 560, 1.7], [loves + 0.4, 800, 560, 1.36], [every, 900, 560, 1.12], [tip, 960, 560, 1.08], [moves, 800, 580, 1.44], [edge, 560, 580, 1.52], [forL, 520, 560, 1.5], [LE(15) + 0.8, 500, 560, 1.62]], 0.5),
              happy = t > light - 0.15,
              love = popIn(t, papa) * (1 - pr(t, every - 0.1, every + 0.15)),
              look = t > forL ? (sn(t, 1.5) > 0 ? 0.9 : 0.1) : 0;
            return (
              <g>
                <World id="salon_lit" v={v}>
                  <Beams t={t} x={40} y={360} r={1300} o={0.34 + 0.3 * pr(t, forL, light)} n={16} />
                  <Curtain t={t} />
                  <Clock t={t} x={583} y={296} r={64} m={120 + 20} />
                  {/* he comes with one finger ready */}
                  {t > he - 0.15 && (
                    <g>
                      <path d={`M${X - 150} ${FL + 8}L${X - 420} ${FL + 30}H${X + 120}L${X + 90} ${FL + 8}Z`} fill="#5a4580" opacity={0.2} />
                      <Man t={t} id="push" x={X} y={988} k={0.56} mood={t > edge + 0.3 ? 'sly' : walk ? 'worry' : 'happy'} lx={t > forL ? -0.9 : walk && sn(t, 1.4) > 0.3 ? 0.9 : -0.9} ly={t > forL ? look : 0.2} hop={hop} a={walk ? sn(t, 0.7) * 2 : -2} />
                    </g>
                  )}
                  <CatNap t={t} x={948} y={FL + 26} s={0.82} />
                  <Table>
                    <SunMarks n={n} />
                    <Vase t={t} x={vx} y={TY} s={VS} wake={1} seams={false} lx={t < papa ? 0 : happy ? 0 : t > he ? 0.9 : 0.3} ly={0} shut={happy ? pr(t, light - 0.15, light + 0.15) : 0} smile={1} talk={happy ? 0.3 : 0.7} />
                  </Table>
                  {love > 0 && (
                    <Cloud t={t} x={1090} y={330} s={1.35 * love} fx={820} fy={470} c="#fff4f6">
                      <Man t={t} id="stern" x={0} y={590} k={0.56} mood="happy" sh={0} />
                      <Heart x={-104} y={-34 + sn(t, 1.3) * 6} s={0.62} a={-14} />
                      <Heart x={104} y={-40 + sn(t, 1.6) * 6} s={0.74} a={12} />
                      <Heart x={92} y={52 + sn(t, 1.9) * 6} s={0.5} a={-6} />
                    </Cloud>
                  )}
                  {t > loves && t < every + 0.6 && [...Array(6)].map((_, i) => {
                    const p = (t * 0.55 + i / 6) % 1;
                    return <Heart key={i} x={vx - 130 + i * 52 + sn(p, 0.7, i) * 16} y={420 - p * 260} s={0.4 + 0.2 * rnd(i)} o={Math.sin(p * Math.PI)} />;
                  })}
                  {t > forL - 0.1 && (
                    <g stroke={INK} strokeWidth={4} fill="none" opacity={pr(t, forL, light)}>
                      {/* he measures the drop */}
                      <path d={`M${238} ${TY + 20}V${FL}`} stroke={RED} strokeWidth={6} strokeDasharray="14 12" />
                      <path d={`M222 ${TY + 20}H254M222 ${FL}H254`} stroke={RED} strokeWidth={6} />
                    </g>
                  )}
                </World>
                {/* another Sunday, and another */}
                {t > moves - 0.2 && t < forL + 0.1 && <SunLeaf t={t} n={whole} o={inOut(t, moves - 0.2, forL + 0.05)} />}
                {t > every && t < he && <Zzz t={t} />}
                <Motes t={t} n={30} c="#fff0b0" o={0.8} />
                <Frame t={t} k="vase" />
              </g>
            );
          },
        },
      ]}
    />
  );
};
const SunMarks: React.FC<{n: number}> = ({n}) => (
  <g fill="none">
    {[...Array(Math.floor(n + 0.02) + 1)].map((_, i) => (
      <g key={i} transform={`translate(${sunday(i)} ${TY - 2})`}>
        <ellipse rx={33} ry={9.5} stroke="#fff1d8" strokeWidth={5} opacity={0.75} />
        <ellipse rx={33} ry={9.5} stroke="#8a5530" strokeWidth={2.6} />
      </g>
    ))}
  </g>
);
/** a leaf of the calendar for every Sunday: only a sun on it */
const SunLeaf: React.FC<{t: number; n: number; o: number}> = ({n, o}) => (
  <g transform={`translate(290 330) scale(${o})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    {[2, 1, 0].map((k) => (
      <g key={k} transform={`translate(${k * 9} ${k * 9}) rotate(${k ? 0 : (n % 2 ? 3 : -3)})`}>
        <rect x={-130} y={-140} width={260} height={290} rx={14} fill="#fffaf0" />
        <path d="M-130 -76V-126Q-130 -140 -116 -140H116Q130 -140 130 -126V-76Z" fill={RED} />
      </g>
    ))}
    <g transform={`translate(0 40) rotate(${n * 12})`}>
      {[...Array(10)].map((_, i) => (
        <path key={i} d="M-9 -58L0 -84L9 -58Z" fill={GOLD} strokeWidth={4} transform={`rotate(${i * 36})`} />
      ))}
      <circle r={48} fill="#ffd84a" />
    </g>
    <path d="M-70 -160V-120M70 -160V-120" strokeWidth={16} strokeLinecap="round" />
  </g>
);
const Zzz: React.FC<{t: number}> = ({t}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.6 + i / 3) % 1;
      return <path key={i} transform={`translate(${1010 + p * 120} ${760 - p * 220}) scale(${0.5 + p * 0.8})`} d="M-26 -26H26L-26 26H26" stroke="#5b5bd6" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(p * Math.PI)} />;
    })}
  </g>
);

/* 16 ------------------------------------------------ You are smiling. Why? … unreliable narrators. I have never met one. */
export const S16: S = ({t}) => {
  const smiling = wd(16, 'smiling'),
    why = wd(16, 'Why'),
    some = wd(16, 'Some'),
    lie = wd(16, 'lie'),
    leave = wd(16, 'leave'),
    mis = wd(16, 'misunderstand'),
    they = wd(16, 'They'),
    un = wd(16, 'unreliable'),
    I = wd(16, 'I'),
    never = wd(16, 'never'),
    met = wd(16, 'met'),
    one = wd(16, 'one');
  const X = [330, 760, 1190];
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(16) - 0.3, 960, 600, 1.1], [smiling, 960, 580, 1.2], [some, 960, 570, 1.3]]),
              turn = t > why + 0.12 && t < why + 0.6,
              sq = Math.min(1, Math.abs(cl((t - why) / 0.24) * 2 - 1) + 0.1) * Math.min(1, Math.abs(cl((t - why - 0.5) / 0.24) * 2 - 1) + 0.1);
            return (
              <Tea
                t={t}
                v={v}
                blur
                on={
                  <g>
                    <g transform={`translate(960 0) scale(${sq} 1) translate(-960 0)`}>
                      <TrayV t={t} x={960} y={950} s={1.75} p={0} wake={1} smile={t > smiling + 0.2 ? 0.05 : 0.6} lx={turn ? (sn(t, 0.4) > 0 ? 0.9 : -0.9) : 0} ly={turn ? -0.5 : -0.1} brow={t > smiling ? -0.9 : 0} talk={turn ? 0 : 0.7} />
                    </g>
                  </g>
                }
              />
            );
          },
        },
        {
          a: some - 0.1,
          k: 'up',
          f: () => {
            const v = cam(t, [[some, 800, 580, 1.1], [they, 860, 580, 1.1], [un + 0.4, 960, 570, 1.03], [LE(16) + 0.8, 960, 580, 1.08]]),
              T = [lie, leave, mis],
              drop = pr(t, un - 0.35, un + 0.05, ei),
              g = (i: number) => X[i] + [40, -40, 170][i] * pr(t, un - 0.3, un + 0.1),
              nose = kf(t, [[lie + 0.15, 0], [lie + 0.75, 1]]),
              hx = kf(t, [[I - 0.25, -260], [I + 0.45, 480], [never + 0.12, 790], [met + 0.12, 790], [one + 0.35, 1140], [one + 0.9, 1700]], (x) => x),
              hopping = !(t > never + 0.12 && t < met + 0.12),
              hy = hopping ? Math.abs(Math.sin((t - I) * 7.5)) * 110 : 0,
              fl = t > un + 0.55 ? cl((t - un - 0.55) / 0.35) : 0;
            return (
              <g>
                <World id="pages" v={v}>
                  <Tripod t={t} x={1800} y={1000} s={1.1} flash={fl > 0 && fl < 1 ? fl : 0} />
                  {X.map((x, i) => (
                    <g key={x} transform={`translate(0 ${drop * 1100})`}>
                      <Door x={x} y={960} w={340} h={600} open={pr(t, T[i] - 0.15, T[i] + 0.25, back)} c={['#6fb7e8', '#ffb35c', '#ff9d84'][i]} />
                    </g>
                  ))}
                  {/* one who lies */}
                  {t > lie - 0.05 && (
                    <g transform={`translate(${g(0)} ${950 - inOut(t, lie, lie + 0.4, 0.2) * 30}) rotate(${sn(t, 1.7) * 2})`}>
                      <Bat x={0} y={-424 * 1.12} s={1.12} />
                      <Dots t={t} x={0} y={-190} s={1.2} talk={t < leave ? 0.8 : 0} lx={-0.6} />
                      <path d={`M10 -186Q${40 + nose * 60} -200 ${30 + nose * 150} -${190 + sn(t, 0.8) * 3}Q${40 + nose * 60} -166 10 -164Z`} fill="#f3b27a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                      <Halo x={0} y={-506 + sn(t, 2) * 4} s={0.9} a={-9} />
                    </g>
                  )}
                  {/* one who leaves things out */}
                  {t > leave - 0.05 && (
                    <g transform={`translate(${g(1)} ${950 - inOut(t, leave, leave + 0.4, 0.2) * 30}) rotate(${sn(t, 1.9, 0.3) * 2})`}>
                      <HoleyPage t={t} talk={t > leave && t < mis ? 0.8 : 0} />
                    </g>
                  )}
                  {/* one who misunderstands */}
                  {t > mis - 0.05 && <Cat t={t} x={g(2)} y={952 - inOut(t, mis, mis + 0.4, 0.2) * 30} s={1.65} mood="proud" medal bow={t < they + 0.3 ? 0.5 + 0.5 * Math.sin((t - mis) * 5 - 1.4) : 0} />}
                  {/* the free place */}
                  {t > un + 0.1 && (
                    <g opacity={pr(t, un + 0.1, un + 0.4)}>
                      <ellipse cx={985} cy={955} rx={130} ry={24} fill="#fff6c0" stroke={RED} strokeWidth={7} strokeDasharray="24 18" />
                    </g>
                  )}
                  {t > I - 0.3 && <Vase t={t} x={hx} y={985 - hy} s={0.98} a={hopping ? Math.sin((t - I) * 15) * 5 : 0} wake={1} smile={0.8} lx={hopping ? 0.8 : 0.9} ly={hopping ? 0 : 0.7} talk={0.6} seams={false} brow={hopping ? 0 : 0.6} />}
                </World>
                {fl > 0 && fl < 1 && <rect width={1920} height={1080} fill="#fff" opacity={0.7 * (1 - fl)} />}
                <Plate t={t} a={un} x={960} y={150} s={96} c="#ffd84a">
                  UNRELIABLE NARRATORS
                </Plate>
              </g>
            );
          },
        },
      ]}
    />
  );
};
const HoleyPage: React.FC<{t: number; talk: number}> = ({t, talk}) => (
  <g strokeLinejoin="round">
    <path d="M-60 -20V0M60 -20V0" stroke={INK} strokeWidth={16} strokeLinecap="round" />
    <path fillRule="evenodd" d="M-140 -430H104L146 -388V-22H-140ZM-84 -150Q-96 -240 -10 -232Q84 -246 78 -160Q92 -84 2 -86Q-80 -78 -84 -150Z" fill="#fffaf0" stroke={INK} strokeWidth={8} />
    <path d="M104 -430V-388H146Z" fill="#e4dbc8" stroke={INK} strokeWidth={6} />
    <Dots t={t} x={0} y={-346} s={1.3} talk={talk} lx={0.8} />
    <path d="M-110 -272q14 -12 26 0t26 0t26 0t26 0t26 0t26 0t26 0M-112 -56q14 -12 26 0t26 0t26 0t26 0t26 0" fill="none" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/* 17 ------------------------------------------------ Five o'clock. Mira reads my story aloud. Aunt Leela laughs. Papa does not … "So. Explain." */
export const S17: S = ({t}) => {
  const five = wd(17, 'Five'),
    mira = wd(17, 'Mira'),
    reads = wd(17, 'reads'),
    aunt = wd(17, 'Aunt'),
    laughs = wd(17, 'laughs'),
    papa = wd(17, 'Papa'),
    not = wd(17, 'not'),
    she = wd(17, 'She'),
    good = wd(17, 'good'),
    reader = wd(17, 'reader'),
    she2 = wd(17, 'She', 2),
    turns = wd(17, 'turns'),
    so = wd(17, 'So'),
    ex = wd(17, 'Explain');
  const read = (lines: number) => (
    <g>
      <g transform="translate(70 196) rotate(-12)">
        <path d="M-150 -86L-6 -66L138 -96V72L-6 104L-150 84Z" fill={RED} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M-140 -96L-6 -76L128 -106V60L-6 92L-140 72Z" fill="#fffaf0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-6 -76V92" stroke={INK} strokeWidth={5} />
        <g transform="translate(-124 -66)">
          <Scrawl w={104} n={lines} gap={24} sw={5} />
        </g>
        <g transform="translate(12 -52) skewY(-8)">
          <Scrawl w={104} n={lines} gap={24} seed={5} sw={5} />
        </g>
      </g>
      <Grip />
    </g>
  );
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(17) - 0.3, 960, 560, 1.06], [mira, 960, 560, 1.24]]),
              p = pr(t, five - 0.35, mira - 0.1, eo),
              step = Math.abs(Math.sin((t - five) * 8)) * 10 * (1 - p),
              k = mix(0.36, 0.6, p);
            return (
              <World id="hall" v={v}>
                <path d={`M900 880L1040 880L${mix(1040, 1240, p)} 1100H${mix(900, 560, p)}Z`} fill="#5b2f86" opacity={0.35} />
                <Man t={t} id="present" x={mix(960, 990, p)} y={mix(890, 1000, p) - step} k={k} mood="happy" lx={-0.2}>
                  <g transform="translate(236 520) rotate(2)">
                    <Bag x={0} y={330} s={1.02} />
                  </g>
                  <Wrist />
                </Man>
                <Clock t={t} x={470} y={360} r={130} m={60} ring={1} />
              </World>
            );
          },
        },
        {
          a: mira - 0.05,
          k: 'slide',
          f: () => {
            const v = cam(t, [[mira, 700, 600, 1.36], [aunt - 0.1, 740, 600, 1.4], [laughs - 0.05, 1220, 590, 1.36], [papa, 1240, 590, 1.42]]),
              ha = t > laughs - 0.05,
              j = ha ? Math.abs(Math.sin((t - laughs) * 11)) : 0;
            return (
              <Tea
                t={t}
                v={v}
                on={
                  <g>
                    <Cat t={t} x={300} y={960} s={0.9} mood="wow" lx={0.9} ly={-0.4} />
                    <TrayV t={t} x={990} y={985} s={0.84} p={0} wake={1} smile={1} lx={ha ? 0.8 : -0.8} ly={-0.3} />
                    <Pops t={t} x={460} y={985} s={1} />
                    <Cup x={1250} y={985} s={0.85} hop={j * 34} />
                    <Cup x={1560} y={990} s={0.85} hop={j * 26} c="#ffe6ee" />
                  </g>
                }
              >
                <Man t={t} id="read" x={730} y={1130} k={0.68} mood="happy" lx={-0.7} talk={t > reads - 0.2 && !ha ? 1 : 0.3} a={sn(t, 1.6) * 1.6}>
                  {read(kf(t, [[mira, 5], [papa, 5]]))}
                </Man>
                <Man t={t} id="laugh" x={1390} y={1130} k={0.68} mood={ha ? 'laugh' : 'happy'} lx={-0.9} a={ha ? -4 + j * 3 : 0} hop={ha ? j * 12 : 0} />
              </Tea>
            );
          },
        },
        {
          a: papa - 0.05,
          f: () => {
            const v = cam(t, [[papa, 960, 560, 1.1], [she, 960, 540, 1.26]]);
            return (
              <Tea t={t} v={v} on={<Cup x={620} y={985} s={0.95} />}>
                <g transform="translate(960 0)">
                  <Man t={t} id="stern" x={0} y={1290} k={0.86} mood={t > not ? 'worry' : 'calm'} lx={t > not + 0.2 ? -0.9 : 0.5} ly={0} red={0.7 * pr(t, papa, not + 0.3)}>
                    <Sweat t={t} x={312} y={44} s={1.9} n={3} />
                  </Man>
                </g>
              </Tea>
            );
          },
        },
        {
          a: she - 0.05,
          k: 'slide',
          f: () => {
            // she reads what is not written
            const v = cam(t, [[she, 1000, 490, 1.08], [she2, 1000, 480, 1.2]]),
              n = pr(t, good - 0.1, reader + 0.5);
            return (
              <g>
                <Place id="verandah_blur" v={v} d={1} />
                <Layer v={v}>
                  <Man t={t} id="present" x={1130} y={1560} k={1.12} mood={t > good ? 'sly' : 'think'} lx={mix(-0.9, 0.2, cl((t - she) % 0.62 / 0.55))} ly={0.45} sh={0}>
                    <g transform="translate(176 452) rotate(-6)">
                      <Notebook x={0} y={0} s={0.62} n={6} m={6} />
                    </g>
                    <Wrist />
                  </Man>
                </Layer>
                {/* and in her head the marks stand in a row */}
                <Cloud t={t} x={560} y={400} s={1.75 * popIn(t, good - 0.1, 0.4)} fx={900} fy={330}>
                  <path d="M-104 6H230V60H-104Z" fill="#c98a55" stroke={INK} strokeWidth={5} />
                  <path d="M-84 60V130M200 60V130" stroke="#f0b429" strokeWidth={12} />
                  {[...Array(6)].map((_, i) => (
                    <ellipse key={i} cx={124 - i * 38} cy={26} rx={15} ry={8} fill="none" stroke={cl((t - good - 0.1 - i * 0.09) * 9) > 0.5 ? RED : '#8a5530'} strokeWidth={6} />
                  ))}
                  <path d={`M${84 - 190 * n} -36l34 -22v14h44v16h-44v14z`} fill={RED} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                </Cloud>
              </g>
            );
          },
        },
        {
          a: she2 - 0.05,
          f: () => {
            const v = cam(t, [[she2, 1080, 580, 1.26], [turns + 0.3, 960, 590, 1.16], [so - 0.1, 900, 590, 1.2], [ex, 720, 600, 1.34], [LE(17) + 0.7, 700, 600, 1.4]]),
              all = pr(t, turns - 0.1, turns + 0.5),
              look = mix(0.7, -0.95, all);
            return (
              <Tea
                t={t}
                v={v}
                on={
                  <g>
                    <TrayV t={t} x={1010} y={985} s={0.8} p={0} wake={1} smile={0.5} lx={look} ly={-0.4} />
                    <Cat t={t} x={760} y={970} s={0.8} mood={t > so ? 'wow' : 'smug'} lx={look} ly={-0.6} />
                    <Pops t={t} x={890} y={992} s={0.7} />
                    <Cup x={1500} y={990} s={0.8} />
                  </g>
                }
              >
                <Man t={t} id="swear" x={1060} y={1080} k={0.56} mood={t > so ? 'shock' : 'calm'} lx={look} />
                <Man t={t} id="stern" x={560} y={1120} k={0.68} mood={t > ex ? 'shock' : 'worry'} lx={t > ex + 0.05 ? 0.9 : 0.6} red={0.6}>
                  <Sweat t={t} x={312} y={44} s={1.5} n={3} />
                </Man>
                <Man t={t} id="present" x={1420} y={1120} k={0.68} mood={t > so ? 'sly' : 'happy'} lx={look} talk={(t > so - 0.05 && t < so + 0.35) || (t > ex - 0.05 && t < ex + 0.5) ? 1 : 0} />
              </Tea>
            );
          },
        },
      ]}
    />
  );
};
/** Mira's raised hand, over the edge of the book it holds */
const Grip: React.FC = () => {
  const id = useUid('gr');
  return (
    <g>
      <clipPath id={id}>
        <path d="M0 236L60 226L120 250L140 360H20L0 300Z" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Pic id="read" x={0} y={0} w={782} />
      </g>
    </g>
  );
};
/** Aunt Leela's forearms, over the handle of her bag */
const Wrist: React.FC = () => {
  const id = useUid('wr');
  return (
    <g>
      <clipPath id={id}>
        <path d="M0 400H420V600H0Z" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Pic id="present" x={0} y={0} w={714} />
      </g>
    </g>
  );
};

/* 18 ------------------------------------------------ "Luckily, I bought two." Out comes my twin brother. Papa is so happy that he has to sit down. */
export const S18: S = ({t}) => {
  const opens = wd(18, 'opens'),
    lucky = wd(18, 'Luckily'),
    two = wd(18, 'two'),
    out = wd(18, 'Out'),
    twin = wd(18, 'twin'),
    papa = wd(18, 'Papa'),
    happy = wd(18, 'happy'),
    has = wd(18, 'has'),
    sit = wd(18, 'sit');
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(18) - 0.3, 1080, 620, 1.2], [opens, 1080, 640, 1.34], [two, 1080, 620, 1.42]]),
              o = pr(t, opens, opens + 0.4, back),
              h1 = pr(t, lucky, lucky + 0.45, back),
              h2 = pr(t, two - 0.1, two + 0.3, back);
            return (
              <Tea
                t={t}
                v={v}
                on={
                  <g>
                    <Beams t={t} x={1080} y={760} r={620} o={0.7 * h1} />
                    <Bag x={1080} y={1000} s={1.35} open={o}>
                      {/* first one gold ear, then the other */}
                      <g>
                        <clipPath id="s18bag">
                          <rect x={-300} y={-900} width={600} height={730} />
                        </clipPath>
                        <g clipPath="url(#s18bag)">
                          <Vase t={t} x={0} y={mix(190, mix(20, -50, h2), h1)} s={0.86} a={mix(24, 0, h2)} wake={0} />
                        </g>
                      </g>
                    </Bag>
                    <TrayV t={t} x={540} y={985} s={1} p={0} wake={1} smile={h1 > 0.2 ? 1 : 0.4} lx={0.95} ly={-0.1} brow={h1 > 0.2 ? 0.8 : 0} />
                    <Sparks t={t} n={h1 > 0.5 ? 12 : 0} x={800} y={480} w={560} h={340} r={26} />
                  </g>
                }
              >
                <Man t={t} id="laugh" x={1500} y={1130} k={0.7} flip mood={t > two ? 'laugh' : 'sly'} lx={-0.8} ly={0.4} talk={t > lucky && t < two + 0.4 ? 0.9 : 0} />
              </Tea>
            );
          },
        },
        {
          a: out - 0.05,
          k: 'iris',
          x: 1080,
          y: 600,
          c: '#ffe08a',
          f: () => {
            const v = cam(t, [[out, 1100, 520, 1.3], [twin, 1000, 540, 1.16], [papa, 960, 560, 1.12]]),
              up = pr(t, out, twin, back),
              h = spot('present', 1330, 1000, 0.62, 178, 470),
              joy = t > twin ? Math.abs(Math.sin((t - twin) * 8)) * 70 * cl((papa + 0.4 - t) * 3) : 0;
            return (
              <World id="hall" v={v}>
                <Beams t={t} x={h[0]} y={h[1] - 160} r={900} o={0.85} />
                <Man t={t} id="present" x={1330} y={1000} k={0.62} mood="proud" lx={-0.5}>
                  <g transform={`translate(178 ${mix(640, 468, up)}) scale(${mix(0.5, 1.2, up)})`}>
                    <Vase t={t} x={0} y={0} wake={0.001} smile={0.7} />
                  </g>
                </Man>
                <ellipse cx={600} cy={990} rx={210} ry={26} fill="#5a4580" opacity={0.2} />
                <TrayV t={t} x={600} y={972 - joy} s={0.95} p={0} wake={1} smile={1} lx={0.9} ly={-0.6} jump={t > twin + 0.35 ? (i) => (i === 3 ? [-cl((t - twin - 0.35) / 0.4) * 70, cl((t - twin - 0.35) / 0.4) ** 2 * 180, -cl((t - twin - 0.35) / 0.4) * 70] : [0, 0, 0]) : undefined} />
                <Sparks t={t} n={18} x={h[0] - 330} y={h[1] - 460} w={660} h={480} r={32} c="#fffbe0" />
              </World>
            );
          },
        },
        {
          a: papa - 0.1,
          k: 'slide',
          f: () => {
            const down = t > has + 0.02,
              land = pr(t, has + 0.02, sit + 0.02, ei),
              v = jolt(cam(t, [[papa, 900, 400, 1.75], [happy, 900, 410, 1.85], [has, 900, 560, 1.15], [LE(18) + 0.6, 940, 560, 1.1]], 0.5), t, sit, 12, 0.35),
              cx = mix(-200, 800, pr(t, has - 0.25, sit - 0.05, eo)),
              grin = t > happy;
            return (
              <World id="hall" v={v}>
                <Man t={t} id="present" x={1500} y={1000} k={0.6} mood={t > sit - 0.1 ? 'happy' : 'sly'} lx={-0.8} shut={0}>
                  <g transform="translate(178 468) scale(1.2)">
                    <Vase t={t} x={0} y={0} />
                  </g>
                </Man>
                {down && <Chair x={Math.min(cx, 800)} y={996} s={1.36} />}
                {down ? (
                  <Man t={t} id="sit" x={990} y={mix(930, 996, land)} k={0.56} mood="worry" lx={0.6} a={mix(-10, 0, land)} sq={Math.sin(cl((t - sit) / 0.3) * Math.PI)}>
                    <Sweat t={t} x={260} y={30} s={1.4} />
                  </Man>
                ) : (
                  <Man t={t} id="stern" x={900} y={1000} k={0.58} mood={grin ? 'happy' : 'shock'} lx={grin ? 0 : 0.9} shut={0} a={grin ? sn(t, 0.18) * 0.5 : 0}>
                    <Sweat t={t} x={312} y={44} s={1.3} n={3} />
                  </Man>
                )}
                {cx > -150 && (
                  <g>
                    <Man t={t} id="swing" x={Math.min(cx, 800) - 215} y={1010} k={0.52} flip={false} mood="happy" lx={0.9} />
                  </g>
                )}
                <Burst t={t} a={sit} x={800} y={860} r={230} c="#ffd84a" />
              </World>
            );
          },
        },
      ]}
    />
  );
};

/* 19 ------------------------------------------------ "I" is not always the author, or always right … Ask: who is telling me this? And what did they miss? */
export const S19: S = ({t}) => {
  const story = wd(19, 'story'),
    I = wd(19, 'I'),
    not = wd(19, 'not'),
    author = wd(19, 'author'),
    right = wd(19, 'right'),
    sudha = wd(19, 'Sudha'),
    book = wd(19, 'book'),
    I2 = wd(19, 'I', 2),
    too = wd(19, 'too'),
    ask = wd(19, 'Ask'),
    who = wd(19, 'who'),
    telling = wd(19, 'telling'),
    this_ = wd(19, 'this'),
    and = wd(19, 'And'),
    miss = wd(19, 'miss');
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(19) - 0.3, 960, 570, 1.16], [I, 960, 570, 1.08], [author, 690, 560, 1.4], [author + 0.35, 700, 560, 1.4], [right, 960, 580, 1.16], [sudha, 960, 580, 1.2]]),
              out = pr(t, author - 0.1, author + 0.35, eio),
              tilt = -8 * pr(t, right - 0.4, right - 0.12, back) + 4 * pr(t, right + 0.1, right + 0.25);
            return (
              <World id="pages" v={v}>
                <Beams t={t} x={960} y={600} r={560} o={0.45} />
                {/* the queue for the word I */}
                <Man t={t} id="write" x={mix(620, 420, out)} y={1000} k={0.6} mood={out > 0.5 ? 'proud' : 'happy'} lx={0.7} hop={Math.sin(out * Math.PI) * 50}>
                  {out > 0.4 && <Pencil x={478} y={322} a={24} s={1.2} l={230} />}
                  {out > 0.4 && <HandUp />}
                </Man>
                <Man t={t} id="swear" x={1240} y={1000} k={0.52} mood={t > right - 0.3 ? 'worry' : 'happy'} lx={-0.8} hop={inOut(t, story, story + 0.4, 0.2) * 30} />
                <Cat t={t} x={1420} y={990} s={1.15} mood="smug" lx={-0.9} hop={inOut(t, story + 0.2, story + 0.6, 0.2) * 30} />
                <Vase t={t} x={1640} y={990} s={0.98} wake={1} smile={0.9} lx={-0.9} seams talk={0.5} />
                <g transform={`rotate(${tilt} 775 985)`}>
                  <HopI t={t} stops={[[L(19) - 0.4, 940, 985, 1.5], [I, 940, 985, 1.7]]} up={150} spin={8} />
                </g>
                {/* a folded paper under the leg that is not quite right */}
                {t > right - 0.05 && (
                  <g transform={`translate(${mix(1330, 1070, pr(t, right - 0.05, right + 0.15, eo))} 992)`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                    <path d="M-60 0L46 -26L60 0Z" fill="#fffaf0" />
                    <path d="M-30 -7L50 -16" stroke="#c9bda4" />
                  </g>
                )}
                {t > not && t < author + 0.5 && <Burst t={t} a={author} x={430} y={420} r={200} c="#ffd84a" />}
              </World>
            );
          },
        },
        {
          a: sudha - 0.08,
          k: 'slide',
          f: () => {
            const v = cam(t, [[sudha, 960, 600, 1.12], [book, 960, 640, 1.34], [too, 960, 600, 1.22], [ask, 960, 600, 1.26]]);
            return (
              <Desk
                t={t}
                v={v}
                on={
                  <g>
                    <Beams t={t} x={960} y={660} r={760} o={0.5} />
                    <Book x={960} y={712} s={0.92} a={-2 + sn(t, 5) * 0.4} />
                    <Notebook x={420} y={965} s={0.62} n={3} m={3} />
                    <Pencil x={610} y={985} a={78} s={0.9} />
                    <Vase t={t} x={1500} y={985} s={0.92} wake={1} smile={0.7} lx={-0.9} ly={-0.2} seams />
                    <HopI t={t} stops={[[sudha, 1980, 700, 0.6], [I2, 1210, 985, 0.75], [too + 0.12, 965, 436, 0.62]]} d={0.5} up={230} spin={40} />
                    <Burst t={t} a={too + 0.12} x={965} y={360} r={190} c="#ffd84a" />
                  </g>
                }
              />
            );
          },
        },
        {
          a: ask - 0.12,
          k: 'iris',
          x: 960,
          y: 380,
          c: '#ffd84a',
          f: () => {
            const v = cam(t, [[ask, 960, 540, 1.12], [telling, 960, 540, 1.24], [this_, 960, 540, 1.2], [and + 0.1, 1080, 560, 1.12], [miss, 1500, 640, 1.42], [LE(19) + 0.6, 1520, 650, 1.52]]),
              low = pr(t, who + 0.05, who + 0.45, eio),
              low2 = pr(t, telling + 0.2, this_, eio),
              open = pr(t, miss - 0.35, miss + 0.05, back);
            return (
              <World id="hall" v={v}>
                {/* who is behind the word I? one mask, and then another */}
                <BigI x={900} y={1000} s={2.2} a={sn(t, 3)} />
                <g opacity={1}>
                  <g transform={`translate(0 ${low2 * 30})`}>
                    {low2 > 0.02 && <Vase t={t} x={900} y={600} s={0.95 * cl(low2 * 1.4)} wake={1} smile={1} talk={0} seams />}
                  </g>
                  <Mask t={t} x={mix(900, 610, low2)} y={mix(430, 700, low2)} a={mix(0, -38, low2)} s={1.12} k="boy" />
                  <Mask t={t} x={mix(900, 1190, low)} y={mix(430, 720, low)} a={mix(0, 38, low)} s={1.12} k="cat" />
                </g>
                {/* and what is behind the door? */}
                <Door x={1560} y={1000} w={430} h={640} open={open} c="#cfc0ec">
                  <Chair x={-88} y={-10} s={0.98} />
                  <Man t={t} id="sit" x={48} y={-8} k={0.4} mood={t > miss + 0.2 ? 'shock' : 'worry'} lx={t > miss + 0.1 ? -0.9 : 0.4} sh={0} />
                  <Glue x={156} y={-14} s={0.9} />
                </Door>
              </World>
            );
          },
        },
      ]}
    />
  );
};

/* 20 ------------------------------------------------ I am glued, and lovelier than ever. It is Sunday again. Here comes Papa … to give us both more light. */
export const S20: S = ({t}) => {
  const glued = wd(20, 'glued'),
    lovely = wd(20, 'lovelier'),
    sun = wd(20, 'Sunday'),
    here = wd(20, 'Here'),
    papa = wd(20, 'Papa'),
    tip = wd(20, 'tiptoe'),
    give = wd(20, 'give'),
    both = wd(20, 'both'),
    light = wd(20, 'light'),
    end = LE(20) + 1.35;
  const push = pr(t, give - 0.05, light, eio) * STEP,
    x1 = 516 - push,
    x2 = 742 - push,
    px = kf(t, [[here - 0.1, 1720], [tip + 0.5, 742 + 125 + 244]], (x) => x),
    walk = t < tip + 0.5,
    X = walk ? px : x2 + 125 + 244,
    sleepy = pr(t, light - 0.2, light + 0.2),
    look = t > papa ? 0.9 : 0;
  const v = cam(t, [[L(20) - 0.3, 520, 540, 1.9], [lovely, 540, 540, 1.75], [sun, 760, 560, 1.3], [here, 960, 560, 1.06], [tip, 940, 560, 1.12], [both, 760, 570, 1.42], [light, 740, 560, 1.36], [light + 1.2, 960, 560, 1.06], [end + 2, 960, 560, 1.03]], 0.5);
  return (
    <g>
      <World id="salon_lit" v={v}>
        <Beams t={t} x={40} y={360} r={1300} o={0.34 + 0.25 * sleepy} n={16} />
        <Curtain
          t={t}
          swing={t > light + 0.7 ? Math.sin((t - light - 0.7) * 6) * 16 * Math.exp(-(t - light - 0.7) * 0.5) : 0}
          behind={
            // somebody sees all of it, and is writing it down
            t > both - 0.2 && (
              <Man t={t} id="write" x={mix(1130, 862, pr(t, both - 0.1, light + 0.2, eo))} y={880} k={0.4} mood="sly" lx={-0.9} sh={0}>
                <Pencil x={478} y={322} a={24 + sn(t, 0.3) * 8} s={0.95} />
                <HandUp />
              </Man>
            )
          }
        />
        <Clock t={t} x={583} y={296} r={64} m={120 + 20} ring={t > sun && t < sun + 0.5 ? 1 : 0} />
        {t > here - 0.15 && (
          <g>
            <path d={`M${X - 150} ${FL + 8}L${X - 460} ${FL + 34}H${X + 120}L${X + 90} ${FL + 8}Z`} fill="#5a4580" opacity={0.24} />
            <Man t={t} id="push" x={X} y={988} k={0.56} mood={walk ? 'worry' : t > light ? 'proud' : 'sly'} lx={walk && sn(t, 1.4) > 0.3 ? 0.9 : -0.9} ly={0.2} hop={walk ? Math.abs(Math.sin((t - here) * 9)) * 20 : 0} a={walk ? sn(t, 0.7) * 2 : -2} />
          </g>
        )}
        <CatNap t={t} x={948} y={FL + 26} s={0.82} up={pr(t, light + 0.75, light + 1)} />
        <Table>
          <g fill="none">
            {[516, 742].flatMap((x, k) => [0, 1].map((i) => (i && push < 10 ? null : (
              <g key={k + '-' + i} transform={`translate(${x - i * STEP} ${TY - 2})`} opacity={i ? cl((push - 10) / 20) : 1}>
                <ellipse rx={33} ry={9.5} stroke="#fff1d8" strokeWidth={5} opacity={0.75} />
                <ellipse rx={33} ry={9.5} stroke="#8a5530" strokeWidth={2.6} />
              </g>
            ))))}
          </g>
          <Vase t={t} x={x2} y={TY} s={VS} wake={1} smile={0.8} lx={t > papa ? 0.9 : -0.6} shut={sleepy} />
          <Vase t={t} x={x1} y={TY} s={VS} seams wake={1} smile={1} lx={look} shut={sleepy} brow={t < lovely + 0.6 && t > lovely ? 0.8 : 0} talk={t < light + 0.3 ? 0.7 : 0} a={t > lovely && t < sun ? sn(t - lovely, 1.2) * 3 : 0} />
        </Table>
        {t > glued - 0.1 && t < sun && <Sparks t={t} n={12} x={360} y={360} w={320} h={320} r={24} c="#fffbe0" />}
      </World>
      <Motes t={t} n={30} c="#fff0b0" o={0.8} />
      <Frame t={t} k="vase" />
      <Recap t={t} a={end} rows={['NARRATOR: WHO TELLS THE STORY', 'FIRST PERSON: INSIDE, SAYS "I"', 'THIRD PERSON: LIMITED OR OMNISCIENT', 'AUTHOR: NOT ALWAYS THE "I"', 'ASK: WHAT DID THEY MISS?']} />
      {t > end && (
        <g transform={`translate(0 ${(1 - pr(t, end + 0.2, end + 0.7, back)) * 420})`}>
          <Vase t={t} x={140} y={1068} s={1.05} seams wake={1} smile={1} lx={0.8} ly={-0.3} />
          <Vase t={t} x={1780} y={1068} s={1.05} wake={1} smile={0.8} lx={-0.8} ly={-0.3} />
        </g>
      )}
    </g>
  );
};
