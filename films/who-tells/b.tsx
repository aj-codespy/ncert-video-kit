// Lines 7 to 13: point of view, the author, the narrator who knows too much
import React from 'react';
import {
  Beams, Burst, CrayonCat, CricketBall, Crowd, Cushion, Desk, Fan, Fly, Front, HopI, Jar, Key, Letters, Living, Lock, Paw, Petals, Pillow, Quest, RainCloud, Secret, Shoe, Snap, Sweat, Tea,
} from './props';
import {
  Cat, CatLeap, Clock, Cloud, Cup, Curtain, EDGE, FL, Frame, GOLD, Glass, INK, LILAC, Man, Marks, N, NAVY, Notebook, Page, Pencil, Plate, Pot, RED, RX, RohanBat, Shots, TAS, TY, Table, Tassel, TrayV, VS, Vase, World,
  accident, cam, inOut, jolt, popIn, spot, sunday, useUid,
} from './cast';
import {HandUp} from './a';
import {L, LE, Motes, Pic, Place, Poof, Sparks, back, cl, ei, eio, eo, kf, mix, pr, rnd, sn, wd} from '@kit';

type S = React.FC<{t: number}>;
const Half: React.FC<{k: 0 | 1; cx: number; children: any}> = ({k, cx, children}) => {
  const id = useUid('hf');
  return (
    <g>
      <clipPath id={id}>
        <rect x={k * 960} y={0} width={960} height={1080} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${k * 960 + 480 - cx} 0)`}>{children}</g>
      </g>
    </g>
  );
};
const Bar: React.FC = () => <path d="M960 -10V1090" stroke={INK} strokeWidth={30} />;
const Seam: React.FC = () => (
  <g>
    <Bar />
    <path d="M960 -10V1090" stroke="#fff" strokeWidth={16} />
  </g>
);

/* 7 ------------------------------------------------ Same room, same second, another story … point of view. */
export const S7: S = ({t}) => {
  const same = wd(7, 'Same'),
    sec = wd(7, 'second'),
    where = wd(7, 'Where'),
    stands = wd(7, 'stands'),
    know = wd(7, 'know'),
    feel = wd(7, 'feel'),
    that = wd(7, 'that'),
    pov = wd(7, 'point'),
    rohan = wd(7, 'Rohan'),
    crash = wd(7, 'crash'),
    cat = wd(7, 'cat'),
    club = wd(7, 'fan');
  const u = t < sec ? -1 : (t - sec) * 1.35,
    A = accident(u),
    c = A.cat,
    V = cam(0, [[0, 960, 540, 1.03]], 0);
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => (
            <g>
              <Half k={0} cx={1010}>
                <World id="salon" v={V}>
                  <Living t={t} u={u} clock={false} rohan={u > 2.2 ? 'shock' : 'happy'} ring={t > same && t < same + 0.6 ? 1 : 0} />
                </World>
              </Half>
              <Half k={1} cx={1010}>
                <World id="jungle" v={V}>
                  <path d={`M1030 -60Q1080 200 ${TAS[0] + 8} ${TAS[1] + 8}`} stroke={INK} strokeWidth={28} fill="none" />
                  <path d={`M1030 -60Q1080 200 ${TAS[0] + 8} ${TAS[1] + 8}`} stroke="#4c8f3f" strokeWidth={17} fill="none" />
                  {[0.3, 0.6].map((q, i) => (
                    <path key={q} transform={`translate(${1056 - i * 6} ${40 + q * 420}) rotate(${i ? 160 : 10})`} d="M0 0Q50 -44 96 0Q50 40 0 0Z" fill="#62bb46" stroke={INK} strokeWidth={6} />
                  ))}
                  {!A.gone && <Tassel t={t} x={TAS[0]} y={TAS[1]} s={1.15} a={A.swing} cord={12} face={u > 0.4 ? 'wow' : 'beast'} />}
                  <Table />
                  {c.st === 0 && <Cat t={t} x={948} y={FL + 6} s={0.95} paint mood={u > 0.6 ? 'wow' : 'hunt'} lx={0.3} ly={-0.9} />}
                  {c.st === 1 && <CatLeap t={t} x={c.x} y={c.y} a={50} s={0.95} paint />}
                  {c.st === 2 && <CatLeap t={t} x={c.x} y={c.y - 30} a={mix(26, -12, cl((u - 1.45) / 0.35))} s={0.95} paint bite />}
                  {c.st === 3 && <Cat t={t} x={c.x} y={c.y + 2} s={0.95} flip paint bite mood="proud" bow={0.5 + 0.5 * Math.sin((u - 1.8) * 6 - 1.5)} />}
                </World>
              </Half>
              <Seam />
              {[0, 1].map((k) => (
                <g key={k} transform={`translate(${480 + k * 960} ${mix(-160, 128, pr(t, same - 0.1, same + 0.35, back))})`}>
                  <Clock t={t} x={0} y={0} r={86} m={0} ring={t > same + 0.2 && t < same + 0.9 ? 1 : 0} />
                </g>
              ))}
              <Burst t={t} a={same + 0.25} x={480} y={128} r={150} c="#ffd84a" />
              <Burst t={t} a={same + 0.25} x={1440} y={128} r={150} c="#ffd84a" />
              <HalfFrames t={t} />
            </g>
          ),
        },
        {
          a: where - 0.12,
          k: 'up',
          f: () => {
            const v = cam(t, [[where - 0.2, 1420, 520, 1.75], [stands - 0.05, 1420, 520, 1.8], [stands + 0.5, 790, 800, 2.15], [know - 0.3, 790, 790, 2.1], [know + 0.25, 1180, 620, 1.42], [that, 1180, 610, 1.46]]),
              a = popIn(t, know - 0.05),
              b = popIn(t, know + 0.2),
              f = pr(t, feel - 0.25, feel + 0.2);
            return (
              <g>
                <World id="salon" v={v}>
                  <Living t={t} rohan={f > 0.5 ? 'worry' : 'happy'} rh={{lx: 0.9, ly: 0}} cat={false} />
                  <Pillow x={948} y={FL + 4} s={0.82} />
                  <Cat t={t} x={948} y={FL - 26} s={0.86} mood={f > 0.5 ? 'proud' : 'hunt'} lx={0.4} ly={-0.9} />
                  <Cloud t={t} x={1610} y={330} s={0.92 * b} fx={1400} fy={400}>
                    <rect x={-240} y={-130} width={480} height={260} fill="#efe6f2" />
                    <path d="M-170 -60H170M-170 60H170M-60 -60V60M70 -60V60" stroke="#cdbfd6" strokeWidth={5} />
                    <circle cx={6} cy={-18} r={8} fill="#8a93a8" stroke={INK} strokeWidth={4} />
                  </Cloud>
                  <Cloud t={t} x={760} y={500} s={0.92 * a} fx={910} fy={800} c="#fff0e4">
                    <Tassel t={t} x={0} y={-118} s={1.35} a={sn(t, 1.2) * 14} face="beast" cord={14} />
                  </Cloud>
                </World>
                <defs>
                  <linearGradient id="s7feel">
                    <stop offset=".3" stopColor="#ffc23a" />
                    <stop offset=".5" stopColor="#ffffff" stopOpacity="0" />
                    <stop offset=".72" stopColor="#2f86e0" />
                  </linearGradient>
                </defs>
                <rect width={1920} height={1080} fill="url(#s7feel)" opacity={0.34 * f} />
              </g>
            );
          },
        },
        {
          a: that - 0.05,
          k: 'iris',
          x: 960,
          y: 620,
          c: '#fffaf0',
          f: () => <Plan t={t} a={that} b={pov} />,
        },
        {
          a: rohan - 0.12,
          k: 'slide',
          f: () => {
            const s = t > crash ? Math.sin(t * 50) * 9 * Math.exp(-(t - crash) * 4) : 0,
              fan = popIn(t, club, 0.45);
            return (
              <g>
                <Half k={0} cx={960}>
                  <g transform={`translate(${s} ${s * 0.6})`}>
                    <Place id="salon_blur" v={cam(t, [[rohan, 960, 540, 1.3], [cat, 960, 540, 1.4]])} d={1} />
                    <Man t={t} id="point" x={1010} y={1250} k={0.92} mood={t > crash ? 'shock' : 'calm'} lx={-0.9} />
                    <Burst t={t} a={crash} x={560} y={480} r={360} c="#ffd84a" n={16} />
                    <Burst t={t} a={crash + 0.3} x={560} y={480} r={480} c="#fff" n={16} />
                  </g>
                </Half>
                <Half k={1} cx={960}>
                  <Place id="jungle" v={cam(t, [[rohan, 960, 620, 1.4], [L(8), 960, 620, 1.55]])} d={1} />
                  {[...Array(7)].map((_, i) => (
                    <g key={i} transform={`translate(${520 + (i % 4) * 290 - (i > 3 ? -150 : 0)} ${mix(900, i > 3 ? 470 : 330, popIn(t, club - 0.2 + i * 0.05, 0.5))}) scale(${2.5 * popIn(t, club - 0.2 + i * 0.05)})`}>
                      <Fan x={0} y={0} k="cat" i={i} up={6 + Math.abs(sn(t, 0.5, rnd(i))) * 10} />
                    </g>
                  ))}
                  <Cat t={t} x={930} y={1020} s={2.7} mood={t > club ? 'proud' : 'smug'} paint={false} lx={0.2} paw={t > cat ? pr(t, cat, cat + 0.4, back) * (0.9 + 0.1 * sn(t, 0.5)) : 0} />
                  <g transform={`translate(1240 860) rotate(${8 + sn(t, 1) * 3}) scale(${1.15 * fan})`}>
                    <rect x={-90} y={-110} width={180} height={220} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={7} />
                    <g transform="translate(0 -14)">
                      <Paw s={1.7} c={RED} />
                    </g>
                    <path d="M-50 78Q-10 58 0 78T54 74" stroke={NAVY} strokeWidth={7} fill="none" strokeLinecap="round" />
                  </g>
                </Half>
                {t > club - 0.2 && (
                  <Half k={1} cx={1440}>
                    <Petals t={t} a={club - 0.2} n={40} />
                  </Half>
                )}
                <Seam />
                <HalfFrames t={t} />
              </g>
            );
          },
        },
      ]}
    />
  );
};
const HalfFrames: React.FC<{t: number}> = ({t}) => (
  <g>
    {[0, 1].map((k) => (
      <g key={k} transform={`translate(${k * 968} 0) scale(.4958 1)`}>
        <Frame t={t} k={k ? 'cat' : 'rohan'} />
      </g>
    ))}
  </g>
);
/** the living room from above: two beams of sight, and what stands outside both */
const Plan: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const v = cam(t, [[a, 960, 540, 1.04], [a + 2, 960, 560, 1.14]]),
    g1 = pr(t, a + 0.15, a + 0.6, eo),
    g2 = pr(t, a + 0.35, a + 0.8, eo);
  return (
    <World id="pages" v={v}>
      <g transform="translate(960 560) rotate(-1.5) translate(-960 -560)" stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
        <rect x={262} y={214} width={1420} height={730} rx={16} fill={INK} opacity={0.18} stroke="none" />
        <rect x={250} y={196} width={1420} height={730} rx={16} fill="#fffaf0" />
        {[...Array(17)].map((_, i) => (
          <path key={i} d={`M${330 + i * 80} 236V886`} stroke="#d9e6ee" strokeWidth={3} />
        ))}
        {[...Array(8)].map((_, i) => (
          <path key={i} d={`M290 ${280 + i * 80}H1630`} stroke="#d9e6ee" strokeWidth={3} />
        ))}
        <path d="M330 860V290H1590V860" fill="none" strokeWidth={16} />
        <path d="M330 420V720" stroke="#8fd0f2" strokeWidth={14} />
        {/* what he sees, what the cat sees */}
        <path d={`M1240 620L${mix(1240, 1580, g1)} ${mix(620, 330, g1)}V${mix(620, 850, g1)}Z`} fill="#4aa3e0" opacity={0.5} stroke="none" />
        <path d={`M940 690L${mix(940, 850, g2)} ${mix(690, 308, g2)}H${mix(940, 1140, g2)}Z`} fill="#f4705c" opacity={0.5} stroke="none" />
        <path d="M940 306q20 34 40 0t40 0t40 0t40 0" fill="none" stroke={INK} strokeWidth={22} />
        <path d="M940 306q20 34 40 0t40 0t40 0t40 0" fill="none" stroke="#fff3d9" strokeWidth={11} />
        <circle cx={985} cy={372} r={20} fill={RED} />
        <rect x={410} y={470} width={400} height={150} rx={8} fill="#c98a55" />
        {[...Array(7)].map((_, i) => (
          <circle key={i} cx={760 - i * 44} cy={545} r={34} fill="none" stroke="#7a4524" strokeWidth={4} opacity={0.7} />
        ))}
        {/* the vase from above */}
        <g transform="translate(440 545)">
          <ellipse cx={-6} cy={-70} rx={16} ry={28} fill={GOLD} />
          <ellipse cx={-6} cy={70} rx={16} ry={28} fill={GOLD} />
          <circle r={62} fill="#ff8a2a" />
          <circle r={40} fill="#ff7fb4" />
          <circle r={24} fill="#7a2a4a" />
          <circle cx={34} cy={-32} r={15} fill="#4b8df5" />
          <circle cx={34} cy={32} r={15} fill="#4b8df5" />
        </g>
        {/* the cat from above */}
        <g transform="translate(930 740)">
          <path d="M30 40Q90 70 100 10" stroke={INK} strokeWidth={28} fill="none" />
          <path d="M30 40Q90 70 100 10" stroke="#f09a45" strokeWidth={17} fill="none" />
          <ellipse cy={26} rx={44} ry={58} fill="#f09a45" />
          <path d="M-34 -36L-32 -74L-10 -58H14L36 -74L38 -36Q30 -6 2 -6Q-28 -6 -34 -36Z" fill="#f09a45" />
          <path d="M-14 6H14M-18 24H18" stroke="#d5762a" strokeWidth={8} />
        </g>
        {/* the boy from above, his bat behind him */}
        <g transform="translate(1215 620)">
          <rect x={-190} y={-22} width={150} height={40} rx={12} fill="#f3d79a" transform="rotate(12)" />
          <ellipse rx={44} ry={78} fill="#4aa3e0" />
          <circle cx={8} r={38} fill="#231d1f" />
          <path d="M34 -14L52 0L34 14" fill="#e0a070" />
        </g>
      </g>
      <Plate t={t} a={b} x={960} y={905} s={100} c="#ffd84a">
        POINT OF VIEW
      </Plate>
    </World>
  );
};

/* 8 ------------------------------------------------ But who says "I" here? Not Mira. Mira is the author … An author can lend that "I" to anybody. */
export const S8: S = ({t}) => {
  const who = wd(8, 'who'),
    I = wd(8, 'I'),
    not = wd(8, 'Not'),
    m2 = wd(8, 'Mira', 2),
    author = wd(8, 'author'),
    makes = wd(8, 'makes'),
    words = wd(8, 'words'),
    cat = wd(8, 'cat'),
    nar = wd(8, 'narrator'),
    an = wd(8, 'An'),
    lend = wd(8, 'lend'),
    I2 = wd(8, 'I', 2),
    to = wd(8, 'to'),
    any = wd(8, 'anybody');
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(8) - 0.3, 1060, 620, 1.6], [who, 1060, 620, 1.5], [I + 0.4, 1040, 640, 1.26], [m2, 960, 600, 1.14], [makes, 960, 600, 1.2]]),
              low = pr(t, not + 0.1, m2 - 0.1, eio);
            return (
              <Desk
                t={t}
                v={v}
                on={
                  <g>
                    <Snap x={1130} y={640} k={0.4} a={-2 + sn(t, 4) * 0.6}>
                      <World id="jungle" v={cam(t, [[0, 960, 600, 1.1]])}>
                        <Cat t={t} x={960} y={990} s={2.6} paint mood={t > I + 0.3 ? 'wow' : 'smug'} lx={t > I ? 0.9 : -0.2} />
                      </World>
                      <Frame t={t} k="cat" />
                    </Snap>
                    <TrayV t={t} x={1610} y={990} s={0.56} />
                    {/* the sheet she hides behind */}
                    <g transform={`translate(${mix(470, 440, low)} ${mix(620, 1010, low)}) rotate(${mix(-3, -8, low)}) scale(1 ${mix(1, 0.24, low)})`}>
                      <Page x={0} y={0} w={620} h={700} n={22} />
                    </g>
                    {t > I - 0.45 && <HopI t={t} stops={[[I - 0.4, 1130, 760, 0.1], [I, 1430, 985, 1.05], [not + 0.2, 1430, 985, 1.05]]} up={230} spin={30} />}
                    <Burst t={t} a={I} x={1430} y={840} r={210} c="#ffd84a" />
                  </g>
                }
              >
                <Man t={t} id="write" x={500} y={1210} k={0.73} mood={t > author ? 'proud' : 'happy'} lx={t > m2 ? 0 : 0.7} hop={30 * inOut(t, author, author + 0.45, 0.2)}>
                  <Pencil x={470} y={350} a={24} s={1.5} l={330} />
                  <HandUp />
                </Man>
                <Plate t={t} a={author} x={1200} y={286} s={112} c="#ffd84a">
                  AUTHOR
                </Plate>
              </Desk>
            );
          },
        },
        {
          a: makes - 0.12,
          k: 'slide',
          f: () => {
            const v = cam(t, [[makes, 960, 560, 1.06], [cat, 1120, 620, 1.24], [nar + 0.4, 1320, 640, 1.36], [an, 1330, 640, 1.4]]),
              h = spot('write', 420, 1010, 0.64, 470, 350),
              coat = cl((t - makes - 0.5) / (words + 0.5 - makes));
            return (
              <World id="pages" v={v}>
                <Beams t={t} x={1330} y={760} r={560} o={0.55 * pr(t, words, cat)} />
                <Man t={t} id="write" x={420} y={1010} k={0.64} mood="happy" lx={0.8} talk={0}>
                  <Pencil x={470} y={350} a={24 + sn(t, 0.35) * 8} s={1.5} l={330} />
                  <HandUp />
                </Man>
                <Cat t={t} x={1330} y={985} s={1.9} mood={t > nar ? 'proud' : t > makes + 0.6 ? 'wow' : 'smug'} lx={-0.6} coat={coat} />
                {coat > 0 && coat < 1 && <Poof t={t} a={words + 0.2} x={1330} y={860} r={210} n={9} c="#fff" />}
                <Letters t={t} a={makes - 0.1} b={cat - 0.5} from={[h[0], h[1]]} to={[1330, 850]} n={34} />
                {t > cat && (
                  <g>
                    <HopI t={t} stops={[[cat, 1760, 1200, 0.3], [nar - 0.05, 1330, 866, 0.27]]} up={300} spin={200} />
                  </g>
                )}
                <Burst t={t} a={nar} x={1330} y={820} r={190} c="#ffd84a" />
                <TrayV t={t} x={800} y={985} s={0.5} />
                <Plate t={t} a={nar} x={1330} y={400} s={104} c="#ffd84a">
                  NARRATOR
                </Plate>
              </World>
            );
          },
        },
        {
          a: an,
          k: 'slide',
          f: () => {
            const v = cam(t, [[an, 700, 720, 1.36], [lend, 740, 720, 1.36], [I2 + 0.2, 960, 700, 1.28], [any + 0.5, 1240, 720, 1.4]]),
              near = (a: number, b: number) => popIn(t, a) * (t > b ? 1 - pr(t, b, b + 0.2) : 1);
            return (
              <World id="pages" v={v}>
                <Cat t={t} x={330} y={985} s={1.3} mood="sour" lx={0.9} coat={1} />
                <Pot t={t} x={740} y={985} s={1.45} awake={near(lend, 1e9)} talk={near(lend, I2)} lx={-0.6} a={near(lend, I2) * sn(t, 0.4) * 3} />
                <Shoe t={t} x={1090} y={985} s={1.15} awake={near(I2, 1e9)} talk={near(I2, to + 0.05)} lx={-0.6} />
                <RainCloud t={t} x={1390} y={820} s={1.15} awake={near(to + 0.1, 1e9)} talk={near(to + 0.1, any + 0.2)} lx={-0.6} />
                <TrayV t={t} x={1735} y={990} s={0.74} />
                <HopI t={t} d={0.3} up={210} stops={[[an - 0.4, 455, 1000, 0.62], [lend, 570, 1000, 0.62], [I2, 925, 1000, 0.62], [to + 0.12, 1245, 1000, 0.62], [any + 0.3, 1545, 1005, 0.62]]} spin={24} />
              </World>
            );
          },
        },
      ]}
    />
  );
};

/* 9 ------------------------------------------------ So why did the tassel move? … a narrator outside the story … third person. Close to one head. */
export const S9: S = ({t}) => {
  const tas = wd(9, 'tassel'),
    move = wd(9, 'move'),
    nei = wd(9, 'Neither'),
    mira = wd(9, 'Mira'),
    out = wd(9, 'outside'),
    no = wd(9, 'No'),
    I = wd(9, 'I'),
    he = wd(9, 'he'),
    she = wd(9, 'she'),
    they = wd(9, 'they'),
    third = wd(9, 'third'),
    it = wd(9, 'It'),
    close = wd(9, 'close'),
    hit = wd(9, 'hit'),
    six = wd(9, 'six'),
    hoped = wd(9, 'He', 2) - 0.1,
    crash = wd(9, 'crash'),
    nb = wd(9, 'neighbours');
  const no1 = t > nei ? Math.sin((t - nei) * 16) * 7 * Math.exp(-(t - nei) * 1.6) : 0;
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(9) - 0.3, 960, 500, 1.36], [move, 960, 540, 1.24], [mira, 960, 580, 1.12]]),
              sw = t > move - 0.1 ? Math.sin((t - move + 0.1) * 6) * 20 * Math.exp(-(t - move) * 0.5) : sn(t, 3) * 2;
            return (
              <Desk
                t={t}
                v={v}
                on={
                  <g>
                    <TrayV t={t} x={1500} y={985} s={0.62} />
                    <Clock t={t} x={1240} y={880} r={78} m={30} legs />
                    <Notebook x={860} y={960} s={0.8} n={3} m={3} />
                  </g>
                }
              >
                <path d="M560 330Q960 440 1420 330" fill="none" stroke={INK} strokeWidth={5} />
                <g transform={`rotate(${-3 + no1} 740 372)`}>
                  <Page x={740} y={520} w={270} h={300} n={0}>
                    <CrayonCat x={-10} y={76} s={0.82} />
                  </Page>
                  <rect x={730} y={354} width={20} height={42} rx={5} fill={GOLD} stroke={INK} strokeWidth={4} />
                </g>
                <g transform={`rotate(${3 - no1} 1230 372)`}>
                  <Page x={1230} y={520} w={270} h={300} n={0}>
                    <path d="M-60 -20Q-70 -96 0 -100Q74 -96 60 -20Q90 60 56 96L30 70L4 104L-24 72L-56 98Q-86 50 -60 -20ZM-34 -50l20 14M34 -50l-20 14M-34 0l12 14l12 -14l12 14l12 -14l12 14l10 -14" fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
                  </Page>
                  <rect x={1220} y={354} width={20} height={42} rx={5} fill={GOLD} stroke={INK} strokeWidth={4} />
                </g>
                <Quest x={1004} y={590} s={300} c="#c9b9d8" o={0} />
                <Tassel t={t} x={985} y={388} s={1.7} a={sw} cord={22} />
                <g opacity={pr(t, tas, move)}>
                  <Quest x={985} y={250} s={190 * popIn(t, tas)} a={sn(t, 2) * 6} />
                </g>
                <Man t={t} id="write" x={330} y={1200} k={0.72} mood="think" lx={0.8} ly={-0.7}>
                  <Pencil x={478} y={322} a={24} s={0.95} />
                  <HandUp />
                </Man>
              </Desk>
            );
          },
        },
        {
          a: mira - 0.1,
          k: 'slide',
          f: () => {
            const v = cam(t, [[mira, 960, 560, 1.05], [out, 900, 580, 1.14], [no, 1010, 560, 1.08], [third - 0.1, 960, 540, 1.03], [it, 960, 540, 1.05]]),
              X = 1230,
              Y = 985,
              q = pr(t, mira - 0.1, mira + 0.4, eo),
              jx = (x: number) => X + (x - 880) * 0.62,
              jy = (y: number) => Y - 24 + (y - 990) * 0.62;
            return (
              <World id="pages" v={v}>
                <TrayV t={t} x={150} y={1000} s={0.5} />
                <g transform={`translate(0 ${(1 - q) * -900})`}>
                  <Jar x={X} y={Y} w={1010} h={650} lift={26 * Math.max(0, sn(t, 2.2))}>
                    <g transform={`translate(${-880 * 0.62} ${-24 - 990 * 0.62}) scale(.62)`}>
                      <Pic id="salon" x={-96} y={-54} w={2112} />
                      <Living t={t} rohan="happy" marks={0} vase={{}} />
                      <Man t={t} id="write" x={600} y={1010} k={0.5} mood="happy" lx={0.7} />
                    </g>
                  </Jar>
                </g>
                <Man t={t} id="peer" x={330} y={1015} k={0.74} mood="happy" lx={0.7} ly={0.3}>
                  <Glass x={712} y={196} r={100} a={34} />
                </Man>
                {/* the word I is shown the door */}
                {t > mira + 0.3 && t < I + 0.75 && <HopI t={t} stops={[[mira + 0.75, 1330, 288, 0.5], [no, 1330, 288, 0.5], [I + 0.7, 2150, 700, 0.5]]} d={0.62} up={170} spin={150} />}
                <Plate t={t} a={he} b={third - 0.05} x={jx(1370)} y={jy(300)} s={62} c="#bfe1f7">
                  HE
                </Plate>
                <Plate t={t} a={she} b={third - 0.05} x={jx(600)} y={jy(250)} s={62} c="#fff0a0">
                  SHE
                </Plate>
                <Plate t={t} a={they} b={third - 0.05} x={X - 40} y={205} s={62}>
                  THEY
                </Plate>
                <Plate t={t} a={third} x={1230} y={142} s={96} c="#ffd84a">
                  THIRD PERSON
                </Plate>
              </World>
            );
          },
        },
        {
          a: it,
          k: 'iris',
          x: 1560,
          y: 760,
          c: '#8fd0f2',
          f: () => {
            const v = jolt(cam(t, [[it, 800, 560, 1.5], [close, 820, 560, 1.42], [hit, 900, 560, 1.3], [six, 1080, 470, 1.24], [hoped, 1120, 460, 1.26]]), t, hit + 0.05, 14, 0.35),
              lift = pr(t, hit - 0.75, hit - 0.3, eo),
              thr = pr(t, hit - 0.04, hit + 0.16, eo),
              b = (t - hit) / (six + 0.2 - hit),
              inn = cl((t - hit + 0.55) / 0.55),
              bx = b < 0 ? mix(1900, 800, inn) : mix(800, 1560, b),
              by = b < 0 ? 620 + Math.sin(inn * Math.PI) * 60 : 640 - Math.sin(Math.min(b, 1) * 2.1) * 420 + b * 60;
            return (
              <World id="stadium" v={v}>
                <Crowd t={t} k="boy" go={t > hit ? 1 : 0.2} />
                {/* even the umpire is Rohan */}
                <Man t={t} id="swear" x={1450} y={950} k={0.36} flip mood="proud" seed={0.9}>
                  <path d="M158 86Q170 -8 268 -8Q366 -8 384 86Z" fill="#fff" stroke={INK} strokeWidth={8} />
                  <ellipse cx={270} cy={90} rx={176} ry={26} fill="#fff" stroke={INK} strokeWidth={8} />
                </Man>
                {t > hit && (
                  <g stroke="#fff" strokeLinecap="round" fill="none">
                    {[...Array(9)].map((_, i) => {
                      const q = Math.min(b, 1) - 0.05 - i * 0.05;
                      return q < 0 ? null : <circle key={i} cx={mix(800, 1560, q)} cy={640 - Math.sin(q * 2.1) * 420 + q * 60} r={13 - i} fill="#fff" stroke="none" opacity={0.9 - i * 0.09} />;
                    })}
                  </g>
                )}
                {t > hit - 0.55 && b < 1.02 && <CricketBall x={bx} y={by} r={22} a={t * 900} />}
                <RohanBat t={t} x={700} y={1010} k={0.72} lift={lift} through={thr} mood={t > hit ? 'laugh' : 'happy'} lx={0.9} ly={t > hit ? -0.6 : 0} />
                <Burst t={t} a={hit} x={810} y={650} r={190} c="#ffd84a" />
                <Burst t={t} a={six + 0.15} x={1560} y={360} r={170} c="#fff" />
                {t > six && <Petals t={t} a={six} n={30} c={['#ffd84a', '#4aa3e0', '#fff', '#f4705c']} />}
                <Plate t={t} a={close} x={cl(v.cx, 700, 1100) + 280} y={v.cy - 268} s={84} c="#ffd84a">
                  LIMITED
                </Plate>
              </World>
            );
          },
        },
        {
          a: hoped,
          k: 'iris',
          x: 700,
          y: 420,
          c: '#fff',
          f: () => {
            const v = {cx: 1560 + sn(t, 7) * 8, cy: 545, z: 2.36},
              p = popIn(t, hoped + 0.2, 0.45),
              q = cl((t - crash) / 0.35);
            return (
              <g>
              <World id="salon" v={v}>
                <RohanBat t={t} x={RX + 20} through={1} mood={t > nb ? 'sly' : 'worry'} lx={0.95} ly={-0.1} />
                <Sweat t={t} x={1366} y={378} s={0.55} />
                <Cloud t={t} x={1700} y={500} s={1.02 * p} fx={1450} fy={440}>
                  <rect x={-240} y={-130} width={480} height={260} fill="#cdeaf7" />
                  <path d="M-240 74H240V130H-240Z" fill="#8cc873" />
                  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
                    <path d="M-84 84V-24H84V84Z" fill="#ffd9b0" />
                    <path d="M-104 -20L0 -96L104 -20Z" fill="#d8674f" />
                    <rect x={-58} y={2} width={50} height={46} fill="#fff" />
                    <rect x={20} y={14} width={42} height={70} fill="#6fb7e8" />
                  </g>
                  {t > crash - 0.05 && (
                    <g>
                      <path d="M-34 6L-40 22L-52 28M-40 22L-22 34L-26 46M-22 34L-10 26" stroke={INK} strokeWidth={4} fill="none" />
                      <g transform={`translate(${-34 - q * 60} ${24 - Math.sin(q * Math.PI) * 40 + q * 60}) rotate(${q * 220})`} stroke={INK} strokeWidth={4}>
                        <path d="M-13 14Q-22 -4 -8 -14V-24H8V-14Q22 -4 13 14Z" fill="#9ad0c0" />
                      </g>
                    </g>
                  )}
                  <Burst t={t} a={crash} x={-34} y={24} r={70} c="#ffd84a" n={9} />
                </Cloud>
              </World>
              <Plate t={t} a={0} x={1500} y={960} s={84} c="#ffd84a">
                LIMITED
              </Plate>
              </g>
            );
          },
        },
      ]}
    />
  );
};

/* 10 ------------------------------------------------ Or it can look into every head … omniscient. Bat, curtain, tassel, cat, table. */
const House: React.FC<{t: number; clouds: (i: number) => number; lock?: any; papa?: any}> = ({t, clouds, lock, papa}) => (
  <g>
    <g transform="translate(112 616) scale(.42)">
      <Living t={t} rohan="happy" />
    </g>
    <Man t={t} id="write" x={1300} y={556} k={0.27} mood="think" lx={0.6} sh={0.1}>
      <Pencil x={478} y={322} a={24} s={0.95} />
    </Man>
    <Man t={t} id="stern" x={1330} y={1040} k={0.27} mood="worry" lx={-0.6} ly={-0.5} sh={0.1} {...papa} />
    <Cloud t={t} x={1560} y={270} s={0.62 * clouds(0)} fx={1340} fy={270}>
      <Page x={0} y={4} w={150} h={170} n={0}>
        <circle r={24} fill={NAVY} />
      </Page>
    </Cloud>
    <Cloud t={t} x={800} y={716} s={0.55 * clouds(1)} fx={700} fy={786}>
      <path d="M-120 70Q-20 -110 90 -50" stroke="#fff" strokeWidth={10} strokeDasharray="4 20" strokeLinecap="round" fill="none" />
      <rect x={-240} y={60} width={480} height={80} fill="#8cc873" />
      <CricketBall x={64} y={-34} r={34} a={t * 200} />
    </Cloud>
    <Cloud t={t} x={512} y={852} s={0.4 * clouds(2)} fx={506} fy={962} c="#fff0e4">
      <Tassel t={t} x={0} y={-112} s={1.3} a={sn(t, 1.2) * 14} face="beast" cord={14} />
    </Cloud>
    <Cloud t={t} x={1580} y={760} s={0.62 * clouds(3)} fx={1375} fy={740} c={LILAC}>
      {lock || <Lock x={0} y={20} s={1.25} />}
    </Cloud>
    {/* nobody notices this one: a mirror with a vase in it */}
    <Cloud t={t} x={330} y={760} s={0.3 * clouds(4)} fx={262} fy={812}>
      <ellipse rx={82} ry={98} fill="#dff3ff" stroke={GOLD} strokeWidth={16} />
      <Vase t={t} x={0} y={70} s={0.42} />
    </Cloud>
  </g>
);
export const S10: S = ({t}) => {
  const every = wd(10, 'every'),
    all = wd(10, 'everything'),
    om = wd(10, 'omniscient'),
    bat = wd(10, 'bat'),
    touch = wd(10, 'brushed') + 0.12,
    c2 = wd(10, 'curtain', 2),
    shook = wd(10, 'shook'),
    t2 = wd(10, 'tassel', 2),
    woke = wd(10, 'woke'),
    cat2 = wd(10, 'cat', 2),
    hit = wd(10, 'hit'),
    table = wd(10, 'table');
  const dive = bat - 0.35;
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(10) - 0.3, 960, 640, 1.2], [every, 960, 600, 1.12], [all, 960, 570, 1.05], [om + 0.6, 960, 570, 1.05], [dive + 0.4, 500, 830, 2]]),
              op = pr(t, L(10) + 0.1, every + 0.05, eio);
            return (
              <g>
                <World id="dollhouse" v={v}>
                  <House t={t} clouds={(i) => popIn(t, every + 0.05 + i * 0.13 + (i === 4 ? 1.1 : 0), 0.45)} />
                  <Front open={op} />
                </World>
                <Plate t={t} a={om} b={dive + 0.25} x={650} y={140} s={98} c="#ffd84a">
                  OMNISCIENT
                </Plate>
              </g>
            );
          },
        },
        {
          a: dive,
          k: 'iris',
          x: 700,
          y: 640,
          c: '#fff6d0',
          f: () => {
            const u = kf(t, [[bat - 0.1, 0], [touch, 0.4], [c2, 0.5], [shook + 0.1, 0.66], [t2, 0.86], [woke + 0.15, 1.13], [cat2, 1.2], [cat2 + 0.26, 1.46], [hit + 0.12, 1.8], [table, 1.95], [LE(10), 2.24], [LE(10) + 1, 2.3]], (x) => x),
              A = accident(u),
              v = jolt(cam(t, [[bat - 0.2, 1240, 620, 1.7], [touch, 1160, 620, 1.9], [c2, 1060, 600, 2.1], [shook + 0.2, 1080, 600, 2.1], [t2 + 0.1, 1060, 620, 2], [woke, 890, 850, 2.3], [cat2, 880, 720, 1.5], [hit, 800, 650, 1.5], [table + 0.1, 600, 640, 1.5], [LE(10) + 0.3, 420, 660, 1.62]], 0.5), t, hit + 0.12, 14);
            return (
              <g>
                <World id="salon" v={v}>
                  <Living t={t} u={u} rohan={u > 0.5 ? 'shock' : 'happy'} catMood="wow" />
                  <Burst t={t} a={touch} x={1024} y={640} r={90} c="#fff" />
                  <Burst t={t} a={shook + 0.1} x={1000} y={650} r={100} c={RED} />
                  <Burst t={t} a={woke} x={900} y={900} r={110} c="#ffd84a" />
                  <Burst t={t} a={hit + 0.12} x={740} y={690} r={150} c="#ffd84a" />
                </World>
                <Motes t={t} n={24} o={0.6} />
                {A.vase.y > TY + 1 && <Sparks t={t} n={8} x={300} y={200} w={900} h={700} r={20} />}
              </g>
            );
          },
        },
      ]}
    />
  );
};

/* 11 ------------------------------------------------ But why did such a heavy vase fall? … round marks, like footprints. They walk to the edge. */
export const S11: S = ({t}) => {
  const heavy = wd(11, 'heavy'),
    fall = wd(11, 'fall'),
    mira = wd(11, 'Mira'),
    closer = wd(11, 'closer'),
    row = wd(11, 'row'),
    marks = wd(11, 'marks'),
    like = wd(11, 'like'),
    foot = wd(11, 'footprints'),
    they = wd(11, 'They'),
    edge = wd(11, 'edge');
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(11) - 0.3, 560, 600, 1.45], [heavy, 520, 590, 1.6], [mira, 500, 590, 1.72]]),
              push = pr(t, heavy - 0.4, heavy, eo),
              str = push * (t < fall + 0.2 ? 1 : 1 - pr(t, fall + 0.2, fall + 0.5)),
              x = mix(700, 482, push);
            return (
              <World id="salon" v={v}>
                <Living t={t} rohan={false} cat={false} vase={false} />
                <Vase t={t} x={EDGE + 40} y={TY} s={VS * 1.05} />
                {/* he pushes with all his strength, and she does not move */}
                <g transform={`translate(${sn(t, 0.09) * 3 * str} 0)`}>
                  <CatLeap t={t} x={x + 118} y={TY - 74} s={0.8} a={9 * str} st={0.45} mood={str > 0.5 ? 'sour' : 'wow'} />
                </g>
                {str > 0.4 && <Sweat t={t} x={x + 60} y={TY - 200} s={0.8} n={3} />}
                {str > 0.4 && (
                  <g stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.9}>
                    {[0, 1, 2].map((i) => (
                      <path key={i} d={`M${x + 250 + i * 26} ${TY - 20 - i * 34 + sn(t, 0.2, i * 0.3) * 6}h30`} />
                    ))}
                  </g>
                )}
              </World>
            );
          },
        },
        {
          a: mira - 0.05,
          k: 'slide',
          f: () => {
            const v = cam(t, [[mira, 760, 560, 1.2], [closer, 700, 580, 1.4], [row, 640, 610, 1.85], [marks, 560, 620, 1.95], [like, 560, 620, 1.9], [they, 600, 620, 1.8]], 0.6),
              g = kf(t, [[row - 0.2, 760], [marks + 0.45, 330], [like, 330]], eio),
              lit = (i: number) => cl((sunday(i) - g + 40) / 50) * (t > row - 0.2 ? 1 : 0),
              hop = (i: number) => {
                const q = (t - foot + 0.1 - i * 0.11) / 0.24;
                return q > 0 && q < 1 ? Math.sin(q * Math.PI) * 34 : 0;
              },
              bend = pr(t, mira, closer + 0.2) * 17;
            return (
              <World id="salon" v={v}>
                <Curtain t={t} gone />
                <Clock t={t} x={583} y={296} r={64} m={40} />
                <Man t={t} id="peer" x={g + 449} y={996} k={0.56} flip a={-bend} mood="think" lx={-0.6} ly={0.7} />
                <Table>
                  <Marks lit={lit} hop={hop} />
                </Table>
                <Glass x={g + 6} y={mix(560, 664, bend / 17)} r={74} a={-126} />
                <Sparks t={t} n={t > row ? 5 : 0} x={g - 60} y={TY - 80} w={130} h={100} r={16} />
              </World>
            );
          },
        },
        {
          a: they - 0.05,
          f: () => {
            const v = cam(t, [[they, 760, 600, 1.7], [edge - 0.1, 600, 600, 1.64], [LE(11) + 0.6, 610, 596, 1.72]], 0.5),
              k = cl((t - they) / (edge - they)) * (N + 0.4),
              px = kf(t, [[edge + 0.02, 1220], [edge + 0.26, 985], [edge + 0.38, 985], [edge + 0.56, 1240]], eio);
            return (
              <World id="salon" v={v}>
                <Living
                  t={t}
                  m={40}
                  rohan={false}
                  cat={false}
                  vase={false}
                  lit={(i) => cl(k - i)}
                  hop={(i) => (k - i > 0 && k - i < 1 ? Math.sin((k - i) * Math.PI) * 26 : 0)}
                  behind={<Man t={t} id="push" x={px + 60} y={860} k={0.42} mood="worry" lx={-0.8} sh={0} />}
                />
                {t > edge && <Burst t={t} a={edge} x={EDGE} y={TY} r={90} c="#ffd84a" />}
              </World>
            );
          },
        },
      ]}
    />
  );
};

/* 12 ------------------------------------------------ Who did that? … Mira writes one line about Papa. Papa stops breathing. She tears out the page. */
export const S12: S = ({t}) => {
  const that = wd(12, 'that'),
    om = wd(12, 'omniscient'),
    know = wd(12, 'know'),
    mira = wd(12, 'Mira'),
    one = wd(12, 'one'),
    papa = wd(12, 'Papa'),
    stops = wd(12, 'stops'),
    she = wd(12, 'She'),
    tears = wd(12, 'tears'),
    odd = wd(12, 'odd'),
    well = wd(12, 'well');
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const v = cam(t, [[L(12) - 0.3, 960, 600, 1.12], [that, 1200, 760, 1.4], [om + 0.2, 1480, 790, 1.95], [mira - 0.2, 1500, 780, 2.2]]),
              k = pr(t, om, know - 0.35, eo),
              turn = pr(t, know - 0.35, know - 0.05),
              crack = pr(t, know - 0.05, know + 0.2, eo) * (1 - pr(t, know + 0.42, know + 0.58, ei));
            return (
              <World id="dollhouse" v={v}>
                <House
                  t={t}
                  clouds={(i) => (i === 3 ? 1 : 0.85)}
                  papa={{mood: crack > 0.2 ? 'shock' : 'worry', lx: 0.8, ly: -0.6}}
                  lock={
                    <g>
                      {crack > 0 && (
                        <g>
                          <rect x={-240} y={-130} width={480} height={260} fill="#fff3b8" opacity={crack} />
                          <g transform="translate(-34 -112) scale(.17)">
                            <Secret o={crack} />
                          </g>
                        </g>
                      )}
                      <g opacity={1 - crack}>
                        <Lock x={0} y={20} s={1.25} open={turn} />
                      </g>
                    </g>
                  }
                />
                <g opacity={1 - crack}>
                  <Key x={mix(1900, 1578, k)} y={mix(560, 778, k)} a={mix(-200, 180, k) + turn * 0} s={0.42 * (t > know + 0.5 ? 0 : 1)} />
                </g>
              </World>
            );
          },
        },
        {
          a: mira - 0.12,
          k: 'iris',
          x: 760,
          y: 420,
          c: LILAC,
          f: () => {
            const v = cam(t, [[mira, 860, 620, 1.2], [one, 860, 660, 1.3], [papa, 980, 640, 1.24], [stops + 0.2, 1160, 600, 1.42], [she, 1170, 600, 1.55]]),
              red = pr(t, stops - 0.1, she, eio);
            return (
              <Desk
                t={t}
                v={v}
                on={
                  <g>
                    <TrayV t={t} x={330} y={985} s={0.6} />
                    <Notebook x={900} y={950} s={1.05} m={0} n={0.36 * cl((t - one) / 0.45)} />
                    {/* one short line; we only see that it is short */}
                    <Fly t={t} x={t < stops ? 1480 + sn(t, 1.3) * 90 : 1480 + sn(stops, 1.3) * 90} y={430 + sn(Math.min(t, stops), 0.9) * 60} s={1.5} still={t > stops} />
                  </g>
                }
              >
                <Man t={t < stops ? t : stops} id="stern" x={1200} y={1210} k={0.72} mood={t > stops ? 'shock' : 'calm'} lx={t > papa ? -0.6 : 0.2} ly={t > papa ? 0.9 : 0} red={red}>
                  {t > stops && <Sweat t={t} x={312} y={40} s={1.6} n={3} />}
                </Man>
                <Man t={t} id="write" x={560} y={1200} k={0.72} mood={t > papa ? 'sly' : 'happy'} lx={t > papa ? 0.95 : 0.6} ly={t > papa ? 0 : 0.8}>
                  <Pencil x={478} y={322} a={24 + (t > one && t < one + 0.5 ? sn(t, 0.2) * 9 : 0)} s={0.95} />
                  <HandUp />
                </Man>
              </Desk>
            );
          },
        },
        {
          a: she - 0.05,
          k: 'slide',
          f: () => {
            const v = cam(t, [[she, 900, 540, 1.16], [tears + 0.3, 900, 560, 1.26], [odd - 0.25, 860, 580, 1.2], [well, 520, 720, 1.7], [LE(12) + 0.8, 470, 760, 2.05]]),
              p = cl((t - tears - 0.05) / 0.9),
              rip = p > 0;
            return (
              <Desk
                t={t}
                v={v}
                on={
                  <g>
                    <TrayV t={t} x={410} y={985} s={0.72} />
                    <Clock t={t} x={690} y={888} r={66} m={45} legs ring={t > well && t < well + 0.5 ? 1 : 0} />
                    <Cat t={t} x={1330} y={972} s={1.1} mood={p >= 1 ? 'proud' : 'wow'} lx={-0.6} ly={-0.5} />
                    {p >= 1 && t < odd + 0.6 && (
                      <g transform={`translate(1322 ${862 + sn(t, 0.3) * 3})`}>
                        <HalfPage k={1} s={0.55 * (1 - 0.5 * cl((t - tears - 0.9) / 1.2))} />
                      </g>
                    )}
                  </g>
                }
              >
                <Man t={t} id="stern" x={1560} y={1210} k={0.68} mood={t > tears + 0.5 ? 'proud' : 'shock'} lx={-0.6} red={0.8 * (1 - pr(t, tears + 0.3, odd))} hop={t > tears + 0.5 ? Math.abs(sn(t, 0.7)) * 8 : 0} />
                <Man t={t} id="tear" x={900} y={1230} k={0.82} mood={rip ? 'worry' : 'think'} lx={rip ? 0.7 : 0} ly={rip ? 0 : 0.7} a={rip ? sn(t, 1.4) * 1 : Math.sin(t * 40) * 0.5}>
                  {[0, 1].map((k) => {
                    const d = k ? 1 : -1;
                    if (k && p >= 1) return null;
                    return (
                      <g key={k} transform={`translate(${200 + d * (p * (k ? 420 : 460))} ${300 - Math.sin(p * Math.PI) * 110 + p * p * (k ? 460 : 640)}) rotate(${d * p * (k ? 40 : 250)}) scale(${mix(1.3, k ? 0.7 : 1, p)})`}>
                        <HalfPage k={k} />
                      </g>
                    );
                  })}
                  <Fists />
                </Man>
              </Desk>
            );
          },
        },
      ]}
    />
  );
};
const HalfPage: React.FC<{k: number; s?: number}> = ({k, s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d={k ? 'M0 -124L10 -96L-8 -60L8 -24L-6 14L10 52L-4 88L0 124H92V-124Z' : 'M0 -124L10 -96L-8 -60L8 -24L-6 14L10 52L-4 88L0 124H-92V-124Z'} fill="#fffaf0" stroke={INK} strokeWidth={6} />
    <path d={k ? 'M16 -70L34 -76L48 -64' : 'M-72 -70L-56 -78L-40 -62L-24 -76L-12 -68'} stroke={NAVY} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
const Fists: React.FC = () => {
  const id = useUid('fi');
  return (
    <g>
      <clipPath id={id}>
        <path d="M126 307L167 288L178 295L190 299L193 320L194 338L192 357L179 363L178 380L162 400L150 420L82 419L132 373ZM274 307L233 288L222 295L210 299L207 320L206 338L208 357L221 363L222 380L238 400L250 420L318 419L268 373Z" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Pic id="tear" x={0} y={0} w={400} />
      </g>
    </g>
  );
};

/* 13 ------------------------------------------------ Ten to five. She needs somebody who was there … At last, she looks at me. */
export const S13: S = ({t}) => {
  const needs = wd(13, 'needs'),
    some = wd(13, 'somebody'),
    there = wd(13, 'there'),
    eyes = wd(13, 'eyes'),
    taste = wd(13, 'taste'),
    she = wd(13, 'She', 2),
    round = wd(13, 'round'),
    last = wd(13, 'last'),
    she3 = wd(13, 'she', 3),
    me = wd(13, 'me');
  return (
    <Shots
      t={t}
      list={[
        {
          a: 0,
          f: () => {
            const x = kf(t, [[needs, 300], [some + 0.3, 420], [there + 0.2, 420], [eyes - 0.1, 700], [taste - 0.7, 700], [taste - 0.05, 1120]]),
              v = cam(t, [[L(13) - 0.3, 640, 640, 1.36], [needs, 760, 600, 1.2], [there, 860, 600, 1.2], [eyes, 960, 640, 1.42], [taste - 0.6, 980, 640, 1.42], [taste, 1330, 640, 1.42]]);
            return (
              <Tea
                t={t}
                v={v}
                on={
                  <g>
                    <Clock t={t} x={470} y={880} r={92} m={50} legs ring={t < needs - 0.4 ? 1 : 0} />
                    <Pot t={t} x={1080} y={975} s={1.05} a={t > eyes && t < taste - 0.6 ? 5 : 0} />
                    <Cup x={1270} y={985} s={0.75} />
                    <Cushion x={1560} y={985} />
                    <TrayV t={t} x={730} y={1000} s={0.62} />
                  </g>
                }
              >
                <Man t={t} id="peer" x={x} y={1130} k={0.72} mood={t > eyes + 0.45 && t < taste - 0.4 ? 'sour' : 'think'} lx={0.8} ly={0.7} hop={Math.abs(Math.sin(x * 0.018)) * 14} a={(t > eyes - 0.1 && t < taste - 0.7) || t > taste - 0.05 ? 5 : 0} />
              </Tea>
            );
          },
        },
        {
          // now we are down on the table, between the cups, and somebody looks for us
          a: she - 0.08,
          k: 'up',
          f: () => {
            const v = cam(t, [[she, 960, 520, 1.16], [last, 960, 520, 1.2], [me, 960, 470, 1.3], [L(14), 960, 460, 1.36]], 0.6),
              turn = (a: number) => cl((t - a) / 0.3),
              front = t > last + 0.55,
              left = t > round + 0.1,
              near = pr(t, last + 0.7, me + 0.15, eio),
              k = mix(0.86, 3.05, near),
              sq = Math.min(1, Math.abs(turn(round - 0.05) * 2 - 1) + 0.12) * Math.min(1, Math.abs(turn(last + 0.4) * 2 - 1) + 0.12);
            return (
              <g>
                <Place id="verandah" v={v} d={1} op={1} />
                <g opacity={near}>
                  <Place id="verandah_blur" v={v} d={1} />
                </g>
                <g transform={`translate(960 0) scale(${sq} 1) translate(-960 0)`}>
                  {front ? (
                    <Man t={t} id="tear" x={960} y={k * 1069 + mix(371, 560, near)} k={k} mood={t > me - 0.05 ? 'happy' : 'think'} seed={0.35} shut={0} lx={0} ly={t > she3 ? 0.12 : 0.6} />
                  ) : left ? (
                    <Man t={t} id="read" x={990} y={1330} k={0.86} mood="think" lx={-0.9} ly={-0.2} />
                  ) : (
                    <Man t={t} id="write" x={930} y={1330} k={0.86} mood="think" lx={0.9} ly={-0.2} />
                  )}
                </g>
                {/* the table is as high as our chin */}
                <path d="M-20 1200V1000Q960 940 1940 1000V1200Z" transform={`translate(0 ${near * 100})`} fill="#fffaf2" stroke="#cbbfd0" strokeWidth={6} />
                <g transform={`translate(0 ${near * 210})`}>
                  <Cup x={250} y={1110} s={3.4} />
                  <g transform="translate(1700 1130) scale(-1 1)">
                    <Pot t={t} x={0} y={0} s={2.9} />
                  </g>
                  {[[720, 1046], [850, 1032], [800, 1016]].map(([x, y]) => (
                    <g key={x} stroke={INK} strokeWidth={6}>
                      <ellipse cx={x} cy={y + 9} rx={70} ry={20} fill="#c98f4e" />
                      <ellipse cx={x} cy={y} rx={70} ry={20} fill="#f0c583" />
                      <path d={`M${x - 30} ${y - 3}h2M${x} ${y + 6}h2M${x + 28} ${y - 4}h2`} strokeLinecap="round" strokeWidth={9} />
                    </g>
                  ))}
                </g>
              </g>
            );
          },
        },
      ]}
    />
  );
};
