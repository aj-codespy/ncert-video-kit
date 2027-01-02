// "Who Tore the Map of the World?"  One scene per line of script.txt.
import React from 'react';
import {mixc, Spark, Confetti, Cross, Glow, L, LE, Layer, Motes, Place, Pop, Rays, Recap, Shimmer, Sparks, Streaks, Inset, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, Wide, fontFamily, type Scene, type View} from '@kit';
import {
  Balance,
  Bubbles,
  Cake,
  Card,
  COBALT,
  Computer,
  CORAL,
  Dada,
  DEEP_SA,
  Elephant,
  Feather,
  Flakes,
  Foot,
  Frame,
  Globe,
  GOLD,
  Hand,
  INK,
  inFrame,
  Kid,
  Loops,
  MapSet,
  Meso,
  mixPose,
  NAMES,
  NAVY,
  Note,
  Orb,
  PANG,
  Paint,
  Paper,
  Piece,
  Sal,
  Scissors,
  Seam,
  SHAPE,
  Sofa,
  Soup,
  TODAY,
  lin,
  popIn,
  fade,
  type Name,
  type Pose,
} from './cast';

type T = {t: number};
const smooth = (x: number) => x * x * (3 - 2 * x);

/** warm sea light over a painting: lifts the shade without hiding anything */
const Sun: React.FC<{o?: number; x?: number; y?: number}> = ({o = 1, x = 1500, y = 200}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={o}>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#5a4a30" opacity={0.36} />
    <Glow x={x} y={y} r={1300} c="#fff0c8" o={0.32} />
  </g>
);

/* ======================= the library ======================= */
/* positions are those of work/check/place_library.jpg */
const LEDGE = 684; // top of the cabinets under the left bookshelves
const TROPHY: [number, number, number, number][] = [
  [150, 112, 92, 1],
  [300, 96, 120, 2],
  [452, 120, 96, 3],
  [604, 104, 108, 4],
];
const EMPTY_AT = 742; // where the world map's frame will hang
/** the trophy shelf: Tanvi's finished jigsaws; empty = the frame kept for the world map */
const Trophies: React.FC<{t: number; shine?: number; empty?: number}> = ({t, shine = 0, empty = 0}) => (
  <g>
    {TROPHY.map(([x, w, h, s], i) => (
      <Frame key={i} x={x} y={LEDGE} w={w} h={h} seed={s} shine={cl(shine * 3 - i * 0.5) * (1 - cl(shine * 3 - i * 0.5 - 1))} />
    ))}
    {empty > 0 && (
      <g opacity={empty}>
        <Frame x={EMPTY_AT} y={LEDGE} w={96} h={110} empty={1} shine={0.3 + 0.3 * sn(t, 2)} />
      </g>
    )}
  </g>
);
/** a teak side table by the window, with the birthday cake on it */
const SideTable: React.FC<{t: number; x?: number; lit?: number; glow?: number}> = ({t, x = 380, lit = 1, glow = 0}) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={x} cy={918} rx={120} ry={16} fill="#5a2a14" opacity={0.25} stroke="none" />
    <path d={`M${x - 70} 916L${x - 60} 790H${x + 60}L${x + 70} 916`} fill="none" stroke="#6a3a1a" strokeWidth={14} />
    <ellipse cx={x} cy={790} rx={110} ry={18} fill="url(#teak)" />
    {glow > 0 && (
      <g opacity={glow} stroke="none">
        {[0, 1, 2, 3, 4].map((i) => (
          <Spark key={i} x={x + Math.cos(t * 2 + i * 1.3) * 110} y={700 + Math.sin(t * 2 + i * 1.3) * 40} r={16 + 6 * sn(t, 0.7, i * 0.2)} c="#fff6c0" />
        ))}
      </g>
    )}
    <Cake t={t} x={x} y={784} s={0.55} lit={lit} />
  </g>
);
/** a piece lying flat on the library rug, seen from the side */
const Flat: React.FC<{n: Name; x: number; y: number; r: number; s: number; uid: string}> = ({n, x, y, r, s, uid}) => (
  <g transform={`translate(${x} ${y}) scale(1 0.32)`}>
    <Piece n={n} x={0} y={0} r={r} s={s} uid={uid} />
  </g>
);
/** where each piece came to rest on the library rug after the tearing */
const REST: Record<Name, [number, number, number]> = {
  northAmerica: [905, 985, -20],
  eurasia: [1405, 1030, 12],
  southAmerica: [1010, 1050, 30],
  africa: [1185, 1000, -8],
  india: [1560, 990, 40],
  madagascar: [1300, 960, -30],
  australia: [1650, 1050, 25],
  antarctica: [790, 1045, -15],
};
const MS = 0.19; // how big the map is on its easel
const EASEL: [number, number] = [1185, 640];
/* ocean paper shards: a 6 x 3 grid of shared, jittered corners */
const SH_W = 2500 * MS,
  SH_H = 1150 * MS;
const corner = (i: number, j: number): [number, number] => [
  -SH_W / 2 + (SH_W * i) / 6 + (i % 6 ? (rnd(i * 7 + j) - 0.5) * 34 : 0),
  -SH_H / 2 + (SH_H * j) / 3 + (j % 3 ? (rnd(i * 3 + j * 11) - 0.5) * 26 : 0),
];

/* ======================= 0 ======================= */
/* Tanvi has never met a jigsaw she could not finish ... two hundred million years ago. */
const S0: React.FC<T> = ({t}) => {
  const fin = wd(0, 'finish'),
    bday = wd(0, 'birthday'),
    gf = wd(0, 'grandfather'),
    tear = wd(0, 'tears') + 0.1,
    put = wd(0, 'put'),
    two = wd(0, 'two');
  const v0 = fly(t, [
    [0, 700, 600, 1.3],
    [0.9, 880, 600, 1.12],
    [fin - 0.2, 560, 600, 1.42],
    [fin + 0.6, 600, 600, 1.4],
    [bday, 1060, 600, 1.22],
    [gf + 0.3, 1290, 640, 1.3],
    [tear, 1260, 650, 1.36],
    [tear + 0.8, 1220, 680, 1.12],
    [put - 0.05, 1180, 700, 1.1],
    [put + 0.05, 690, 610, 1.42],
    [LE(0) + 0.5, 710, 600, 1.5],
  ]);
  const v = knock(v0, t, tear, 22, 0.6);
  const hop = t > fin - 0.1 && t < fin + 0.9 ? Math.sin(((t - fin + 0.1) / 1) * Math.PI) * 60 : t < 0.9 ? Math.sin((t / 0.9) * Math.PI) * 80 : 0;
  const cheer = t < put - 0.5;
  const shine = Math.max(pr(t, 0.15, 1.6, lin) * (1 - pr(t, 1.6, 1.9)), pr(t, fin - 0.3, fin + 1.4, lin));
  const e = pr(t, tear, tear + 1.7, lin);
  const shake = t > gf && t < tear ? sn(t, 0.09) * 3 * pr(t, gf, tear) : 0;
  return (
    <g>
      <Paint />
      <Place id="library" v={v} d={1}>
        <Trophies t={t} shine={shine} />
        {/* the last piece of her newest jigsaw drops in: click, flash */}
        {t < 2.2 && (
          <g>
            {t < 0.55 && (
              <g transform={`translate(${604 + 14} ${mix(300, LEDGE - 52, ei(pr(t, 0, 0.5)))}) rotate(${mix(-60, 0, pr(t, 0, 0.5))}) scale(${mix(6, 0.62, ei(pr(t, 0, 0.5)))})`}>
                <path d="M-20 -20h12a8 8 0 1 1 16 0h12v12a8 8 0 1 1 0 16v12h-40z" fill="#ff7f6e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
              </g>
            )}
            {t > 0.5 && (
              <g opacity={1 - pr(t, 0.6, 1.6)}>
                <Glow x={604} y={LEDGE - 52} r={mix(60, 260, pr(t, 0.5, 1.1, eo))} c="#fff3a0" o={0.9} />
                <circle cx={604} cy={LEDGE - 52} r={mix(40, 220, pr(t, 0.5, 1.2, eo))} fill="none" stroke="#fff6c0" strokeWidth={10} />
                {[...Array(8)].map((_, i) => {
                  const g = (i / 8) * Math.PI * 2 + 0.3,
                    d = mix(30, 200, pr(t, 0.5, 1.3, eo));
                  return <Spark key={i} x={604 + Math.cos(g) * d} y={LEDGE - 52 + Math.sin(g) * d} r={22} c="#fff3a0" />;
                })}
              </g>
            )}
          </g>
        )}
        <SideTable t={t} lit={pr(t, bday - 0.2, bday + 0.3)} glow={fade(t, bday - 0.2, bday + 1.4) * 0.6} />
        {/* the easel */}
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <path d={`M${EASEL[0] - 140} 960L${EASEL[0] - 30} 500M${EASEL[0] + 140} 960L${EASEL[0] + 30} 500M${EASEL[0]} 940L${EASEL[0]} 520`} stroke="#6a3a1a" strokeWidth={16} strokeLinecap="round" />
          <rect x={EASEL[0] - 260} y={EASEL[1] + SH_H / 2 + 4} width={520} height={20} rx={6} fill="url(#teak)" />
        </g>
        {/* the map, whole, then torn */}
        <g transform={`translate(${EASEL[0] + shake} ${EASEL[1]})`}>
          {t < tear ? (
            <g>
              <rect x={-SH_W / 2 - 10} y={-SH_H / 2 - 10} width={SH_W + 20} height={SH_H + 20} fill="#fffaf0" stroke={INK} strokeWidth={4} />
              <rect x={-SH_W / 2} y={-SH_H / 2} width={SH_W} height={SH_H} fill="url(#sea)" />
              {[...Array(9)].map((_, i) => (
                <path key={i} d={`M${-SH_W / 2 + (i * SH_W) / 9} ${-SH_H / 2}V${SH_H / 2}`} stroke="#ffffff" strokeWidth={1.2} opacity={0.35} />
              ))}
              {[...Array(4)].map((_, i) => (
                <path key={i} d={`M${-SH_W / 2} ${-SH_H / 2 + (i * SH_H) / 4}H${SH_W / 2}`} stroke="#ffffff" strokeWidth={1.2} opacity={0.35} />
              ))}
              <clipPath id="mapclip">
                <rect x={-SH_W / 2} y={-SH_H / 2} width={SH_W} height={SH_H} />
              </clipPath>
              <g clipPath="url(#mapclip)">
                <MapSet poses={TODAY} x={0} y={-30} s={MS} uid="m0" shadow={0} />
              </g>
              {t > tear - 0.35 && <path d="M-60 -110L-40 -60L-70 -20L-30 20L-60 60L-40 110" stroke="#fffaf0" strokeWidth={6} fill="none" opacity={pr(t, tear - 0.35, tear)} />}
            </g>
          ) : (
            <g>
              {[...Array(18)].map((_, k) => {
                const i = k % 6,
                  j = Math.floor(k / 6);
                const pts = [corner(i, j), corner(i + 1, j), corner(i + 1, j + 1), corner(i, j + 1)];
                const cx = (pts[0][0] + pts[2][0]) / 2,
                  cy = (pts[0][1] + pts[2][1]) / 2;
                const d = t - tear,
                  vx = cx * 2.2 + (rnd(k * 5) - 0.5) * 300,
                  vy = -260 - rnd(k * 9) * 200;
                const X = vx * d,
                  Y = vy * d + 520 * d * d;
                return (
                  <g key={k} opacity={cl(1.5 - d)} transform={`translate(${X} ${Y}) rotate(${d * (rnd(k) - 0.5) * 600} ${cx} ${cy})`}>
                    <path d={`M${pts.map((p) => p.join(' ')).join('L')}Z`} fill="url(#sea)" stroke="#fffaf0" strokeWidth={4} strokeLinejoin="round" />
                  </g>
                );
              })}
              {/* the ragged strip left on the easel's ledge */}
              <path
                d={`M${-SH_W / 2 - 10} ${SH_H / 2 + 6}V${SH_H / 2 - 22}${[...Array(12)].map((_, k) => `L${-SH_W / 2 + ((k + 1) * (SH_W + 20)) / 12 - 10} ${SH_H / 2 - 22 - rnd(k * 13) * 26}`).join('')}V${SH_H / 2 + 6}Z`}
                fill="url(#sea)"
                stroke="#fffaf0"
                strokeWidth={4}
                strokeLinejoin="round"
                opacity={pr(t, tear + 0.3, tear + 0.6)}
              />
            </g>
          )}
        </g>
        {/* pieces falling onto the rug, then lying there */}
        {t >= tear &&
          NAMES.map((n, i) => {
            const [, tx, ty] = TODAY[n];
            const x0 = EASEL[0] + tx * MS,
              y0 = EASEL[1] - 30 * MS + ty * MS,
              [x1, y1, r1] = REST[n];
            const q = pr(t, tear + i * 0.06, tear + 1.3 + rnd(i) * 0.5 + i * 0.06, lin);
            const X = mix(x0, x1, q) + Math.sin(q * Math.PI * 3 + i) * 50 * (1 - q),
              Y = y0 + (y1 - y0) * Math.pow(q, 1.5) - Math.sin(q * Math.PI) * 60,
              sy = q >= 1 ? 0.32 : mix(1, 0.32, q) * (0.55 + 0.45 * Math.abs(Math.cos(q * 7 + i)));
            return (
              <g key={n} transform={`translate(${X} ${Y}) scale(1 ${sy})`}>
                <Piece n={n} x={0} y={0} r={mix(0, r1, q) + (1 - q) * sn(t, 0.6, i * 0.2) * 30} s={MS * mix(1, 1.25, q)} uid={'f' + i} lift={1 - q} />
              </g>
            );
          })}
        <Foot x={880} y={1040} w={150} />
        <Kid t={t} id={cheer ? 'tanvi_cheer' : 'tanvi_think'} x={880} y={1040 - hop} gh={570} mood={cheer ? (t > fin - 0.1 ? 'laugh' : 'happy') : t > two ? 'sly' : 'calm'} lx={cheer ? 0 : 0.5} seed={0.2} />
        <Foot x={1530} y={1040} w={230} />
        <Dada t={t} id="chair" x={1540} y={1040} gh={570} lx={t > gf ? -0.9 : -0.3} ly={0.2} />
      </Place>
      <Sun />
      <Motes t={t} n={34} o={0.55} />
      {/* scraps of ocean paper in front of the camera */}
      {t > tear &&
        [...Array(7)].map((_, i) => {
          const d = t - tear - 0.2 - i * 0.12;
          if (d < 0 || d > 2.4) return null;
          const X = 300 + rnd(i * 3) * 1400 + Math.sin(d * 3 + i) * 80,
            Y = -120 + d * (480 + rnd(i) * 200);
          return (
            <g key={i} transform={`translate(${X} ${Y}) rotate(${d * 200 * (rnd(i * 7) - 0.5) + i * 40}) scale(${1.4 + rnd(i * 2)} ${0.5 + 0.5 * Math.abs(Math.cos(d * 5 + i))})`}>
              <path d="M-40 -30L36 -36L44 20L-6 34L-44 18Z" fill="url(#sea)" stroke="#fffaf0" strokeWidth={4} />
            </g>
          );
        })}
      <Pop t={t} a={two} x={1180} y={200} s={86} c={GOLD} r={-3}>
        200 million years ago
      </Pop>
    </g>
  );
};

/* ======================= the rug, from above ======================= */
const RUG: [number, number] = [960, 540]; // the middle of the rug, where Africa lies
/** pieces scattered where they fell */
const SCAT: Record<Name, Pose> = {
  northAmerica: [-20, -560, -250],
  eurasia: [15, 600, -280],
  southAmerica: [35, -470, 190],
  africa: [-8, 40, 40],
  india: [40, 560, 150],
  madagascar: [-30, 330, 300],
  australia: [25, 760, 330],
  antarctica: [-15, -150, 400],
};
const Rug: React.FC<{v: View; children?: any; d?: number}> = ({v, children, d = 1}) => (
  <Place id="rug" v={v} d={d}>
    {children}
  </Place>
);
/** a soft stripe of morning sun across the rug */
const SunStripe: React.FC<{t: number}> = ({t}) => (
  <path d={`M-200 ${-100 + sn(t, 9) * 10}L700 -100L2200 1300L1300 1300Z`} fill="#fff6c8" opacity={0.12} />
);

/* ======================= 1 ======================= */
/* Edges first, says Tanvi ... Clouds look like elephants too. */
const S1: React.FC<T> = ({t}) => {
  const first = wd(1, 'first'),
    braz = wd(1, 'Brazil'),
    dent = wd(1, 'dent'),
    cush = wd(1, 'cushion'),
    coin = wd(1, 'Coincidence'),
    clouds = wd(1, 'Clouds');
  const S = 0.62;
  const v = knock(
    fly(t, [
      [L(1) - 0.4, 960, 560, 1.0],
      [first + 0.4, 960, 540, 1.05],
      [braz, 900, 560, 1.18],
      [dent + 0.3, 860, 590, 1.55],
      [coin, 880, 590, 1.6],
    ]),
    t,
    dent + 0.08,
    14,
  );
  /* edges first: every piece but the two turns to the side */
  const sort = pr(t, first - 0.3, first + 0.9, eio);
  const poses: Partial<Record<Name, Pose>> = {};
  const SIDE: Partial<Record<Name, Pose>> = {
    northAmerica: [-6, -900, -470],
    eurasia: [4, 860, -480],
    india: [10, 1100, -80],
    madagascar: [-8, 1080, 160],
    australia: [6, 1060, 420],
    antarctica: [-4, -980, 380],
  };
  NAMES.forEach((n) => {
    if (n === 'africa') poses[n] = mixPose(SCAT.africa, [0, 0, 0], sort);
    else if (n === 'southAmerica') poses[n] = mixPose(mixPose(SCAT.southAmerica, [8, -420, 150], sort), PANG.southAmerica, pr(t, braz, dent + 0.08, eio));
    else poses[n] = mixPose(SCAT[n], SIDE[n] as Pose, sort);
  });
  const lift = pr(t, braz - 0.2, braz + 0.2) * (1 - pr(t, dent - 0.1, dent + 0.08));
  const [, sx, sy] = poses.southAmerica as Pose;
  const scene2 = t > coin - 0.1;
  const dv = fly(t, [
    [coin - 0.2, 1400, 600, 1.42],
    [clouds, 1300, 560, 1.36],
    [LE(1) + 0.5, 1280, 540, 1.3],
  ]);
  const ex = mix(860, 1078, pr(t, clouds - 0.9, clouds + 0.4)) + pr(t, clouds, LE(1) + 0.8, lin) * 8;
  return (
    <g>
      <Paint />
      {!scene2 && (
        <g>
          <Rug v={v}>
            <SunStripe t={t} />
            <MapSet poses={poses} x={RUG[0]} y={RUG[1]} s={S} lift={{southAmerica: lift}} uid="s1" glow={{southAmerica: fade(t, dent, dent + 1.2) * 0.9, africa: fade(t, dent, dent + 1.2) * 0.9}} />
            {/* Tanvi's hands: they sort, then push Brazil home */}
            <Hand x={mix(1500, 1240, pr(t, L(1), first)) - sort * 200} y={mix(1300, 760, pr(t, L(1), first)) + pr(t, first + 0.8, braz - 0.3) * 600} a={-30} s={0.9} press={sort} />
            <Hand
              x={RUG[0] + sx * S - 60 + (t < braz - 0.3 ? 400 * (1 - pr(t, first, braz - 0.3)) : 0)}
              y={RUG[1] + sy * S + 150 + (t > dent + 0.6 ? pr(t, dent + 0.6, dent + 1.4) * 700 : 0)}
              a={20}
              s={0.9}
              press={1 - lift}
              flip
            />
          </Rug>
          <Sun o={0.8} />
          <Motes t={t} n={22} o={0.4} />
          <Inset t={t} a={cush - 0.25} b={coin - 0.1} x={1500} y={330} r={220} id="sofa" bg="#ffeedd">
            <Sofa p={pr(t, cush - 0.1, wd(1, 'sofa') + 0.2, lin)} />
          </Inset>
          <Card t={t} a={first - 0.3} b={braz - 0.2} x={960} y={150} s={64} r={-2}>
            Edges first!
          </Card>
        </g>
      )}
      {scene2 && (
        <g>
          <Place id="library" v={dv} d={1}>
            <clipPath id="win">
              <rect x={978} y={180} width={218} height={540} />
            </clipPath>
            <g clipPath="url(#win)">
              <Elephant x={ex} y={400} s={0.7} o={1} />
            </g>
            <SideTable t={t} />
            {[...NAMES].map((n) => (
              <Flat key={n} n={n} x={REST[n][0] - 60} y={REST[n][1]} r={REST[n][2]} s={MS * 1.25} uid={'r1' + n} />
            ))}
            <Foot x={1530} y={1040} w={230} />
            <Dada t={t} id="chair" x={1540} y={1040} gh={570} lx={t > clouds ? 0.9 : -0.6} ly={t > clouds ? -0.6 : 0.2} />
          </Place>
          <Sun />
          <Card t={t} a={coin + 0.1} b={LE(1) + 1} x={1060} y={200} s={60} r={2}>
            Coincidence?
          </Card>
        </g>
      )}
    </g>
  );
};

/* ======================= 2 ======================= */
/* But does it fit where nobody looks? ... Even better. */
const S2: React.FC<T> = ({t}) => {
  const nobody = wd(2, 'nobody'),
    beach = wd(2, 'beach'),
    under = wd(2, 'under'),
    two = wd(2, 'two'),
    nine = wd(2, 'nineteen'),
    comp = wd(2, 'computer'),
    fitted = wd(2, 'fitted'),
    even = wd(2, 'Even');
  const S = 0.95;
  const v = fly(t, [
    [L(2) - 0.4, 860, 590, 1.6],
    [nobody, 820, 600, 1.5],
    [beach, 860, 560, 1.25],
    [under, 860, 560, 1.2],
  ]);
  const peel = pr(t, beach - 0.6, beach + 0.9, eio);
  const look = pr(t, nobody - 0.4, beach - 0.5, eio);
  /* the section: from beach down the slope */
  const sect = pr(t, under - 0.3, under + 0.5, eo) * (1 - pr(t, nine - 0.35, nine - 0.05));
  const lab = t > nine - 0.2;
  const cv = fly(t, [
    [nine - 0.3, 900, 640, 1.05],
    [comp, 1040, 620, 1.2],
    [fitted + 0.2, 1170, 630, 1.55],
    [LE(2) + 0.5, 1175, 625, 1.58],
  ]);
  const lock = pr(t, fitted - 0.4, even - 0.1, eio);
  const lens = [mix(720, 820, look), mix(700, 600, look)];
  return (
    <g>
      <Paint />
      {!lab && (
        <g>
          <Rug v={v}>
            <SunStripe t={t} />
            {/* the sea laid on the rug round the two pieces, peeled away like a sheet: under it, the hidden edges */}
            <clipPath id="sheet">
              <path d={`M-200 -200H2200V${1300 - peel * 1700}L-200 ${1500 - peel * 1900}Z`} />
            </clipPath>
            <g clipPath="url(#sheet)">
              <rect x={-200} y={-200} width={2400} height={1600} fill="url(#sea)" opacity={0.92} />
              <Shimmer t={t} y0={0} y1={1080} n={70} c="#e8fbff" o={0.55} />
            </g>
            <path d={`M-200 ${1500 - peel * 1900}L2200 ${1300 - peel * 1700}`} stroke="#ffffff" strokeWidth={14} opacity={peel > 0 && peel < 1 ? 0.8 : 0} />
            <g transform={`translate(${RUG[0]} ${RUG[1]})`}>
              <Piece n="africa" x={0} y={0} s={S} rim={peel * 13} uid="a2" />
              <Piece n="southAmerica" x={PANG.southAmerica[1] * S + mix(0, -16, peel)} y={PANG.southAmerica[2] * S + mix(0, 7, peel)} r={-24} s={S} rim={peel * 13} uid="b2" />
            </g>
          </Rug>
          <Sun o={0.8} />
          {/* a magnifying glass looks along the join */}
          {t < beach && (
            <g opacity={fade(t, nobody - 0.5, beach, 0.3)} transform={`translate(${lens[0]} ${lens[1]})`}>
              <path d="M90 90L200 200" stroke={INK} strokeWidth={40} strokeLinecap="round" />
              <path d="M90 90L200 200" stroke="#8a4f26" strokeWidth={26} strokeLinecap="round" />
              <circle r={130} fill="#e8fbff" opacity={0.25} stroke="url(#brass)" strokeWidth={22} />
              <circle r={130} fill="none" stroke={INK} strokeWidth={4} />
              <path d="M-80 -60Q-40 -100 10 -104" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
            </g>
          )}
          {/* the cut through the edge of a continent */}
          {sect > 0 && (
            <g opacity={cl(sect * 1.5)}>
              <rect width={1920} height={1080} fill="#fffaf0" opacity={0.55 * sect} />
              <g transform={`translate(960 ${mix(1200, 560, sect)}) scale(${mix(0.6, 1, sect)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                <rect x={-820} y={-300} width={1640} height={620} rx={26} fill="#bfe9ff" />
                <path d="M-820 -120H820V320H-820Z" fill="#3fa9e0" stroke="none" />
                <Shimmer t={t} y0={-110} y1={300} x0={-800} x1={800} n={30} c="#e8fbff" o={0.45} />
                {/* land, shelf, slope */}
                <path d="M-820 -140L-300 -130Q-240 -122 -200 -108L180 -80L420 250L820 300V320H-820Z" fill="#e2b06a" />
                <path d="M-820 -150L-300 -140Q-240 -132 -200 -118" fill="none" stroke="#f6dc9c" strokeWidth={14} />
                <path d="M-200 -110L180 -82L420 250" fill="none" stroke="#9ad7f0" strokeWidth={20} opacity={0.9} />
                <rect x={-820} y={-300} width={1640} height={620} rx={26} fill="none" />
                {/* the beach, with a palm */}
                <g transform="translate(-420 -140)">
                  <path d="M0 0Q-6 -60 10 -110" stroke="#8a4f26" strokeWidth={12} fill="none" />
                  <path d="M10 -110q-50 -10 -70 20M10 -110q50 -12 70 18M10 -110q-20 -40 -60 -40M10 -110q30 -40 66 -30" stroke="#3f9e3a" strokeWidth={14} fill="none" strokeLinecap="round" />
                </g>
                {/* the two kilometres */}
                {t > two - 0.2 && (
                  <g opacity={pr(t, two - 0.2, two + 0.2)}>
                    <path d="M560 -120V250" stroke={CORAL} strokeWidth={10} strokeDasharray="20 12" />
                    <path d="M540 -100l20 -26l20 26M540 230l20 26l20 -26" stroke={CORAL} strokeWidth={10} fill="none" strokeLinecap="round" />
                    <text x={600} y={80} fontFamily={fontFamily} fontWeight={800} fontSize={64} fill="#ffffff" stroke={NAVY} strokeWidth={10} paintOrder="stroke">
                      2 km
                    </text>
                  </g>
                )}
                <text x={-300} y={-180} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={NAVY} textAnchor="middle" stroke="none">
                  beach
                </text>
                <text x={250} y={140} fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#ffffff" textAnchor="middle" stroke={NAVY} strokeWidth={9} paintOrder="stroke" opacity={pr(t, under + 0.3, under + 0.8)}>
                  the real edge
                </text>
              </g>
              <Note x={1840} y={1030} o={sect}>
                not to scale
              </Note>
            </g>
          )}
        </g>
      )}
      {lab && (
        <g>
          <Place id="library" v={cv} d={1}>
            <SideTable t={t} />
            <Computer t={t} x={1080} y={990} s={0.8} on={pr(t, comp - 0.4, comp)}>
              <g transform={`translate(0 0) scale(0.22)`} stroke="#ffcf5a" strokeWidth={9} fill="none" strokeLinejoin="round">
                <g transform="translate(60 -10)">
                  <path d={SHAPE.africa} fill="#ffb02e" fillOpacity={0.15} strokeWidth={8} />
                  <path d={SHAPE.africa} stroke="#ffcf5a" strokeWidth={34} opacity={0.35} />
                </g>
                <g transform={`translate(${60 + mix(-380, DEEP_SA[1], lock)} ${-10 + mix(200, DEEP_SA[2], lock)}) rotate(${mix(10, DEEP_SA[0], lock)})`}>
                  <path d={SHAPE.southAmerica} fill="#ffb02e" fillOpacity={0.15} strokeWidth={8} />
                  <path d={SHAPE.southAmerica} stroke="#ffcf5a" strokeWidth={34} opacity={0.35} />
                </g>
              </g>
              {t > even - 0.15 && <Glow x={-20} y={0} r={140 * (1 - pr(t, even, even + 1.2))} c="#fff1a8" o={1} />}
            </Computer>
            <Foot x={740} y={1040} w={150} />
            <Kid t={t} id={t > even - 0.1 ? 'tanvi_cheer' : 'tanvi_think'} x={740} y={1040 - (t > even - 0.1 ? Math.abs(Math.sin(((t - even + 0.1) / 0.6) * Math.PI)) * 50 * (1 - pr(t, even + 1, even + 1.6)) : 0)} gh={570} mood={t > even - 0.1 ? 'laugh' : t > fitted ? 'sly' : 'calm'} lx={0.8} ly={0.1} seed={0.5} />
          </Place>
          <Sun />
          <Pop t={t} a={nine} b={fitted - 0.2} x={600} y={220} s={110} c={GOLD}>
            1964
          </Pop>
          <Card t={t} a={even} x={760} y={200} s={62} r={-3}>
            Even better!
          </Card>
          <Note x={1840} y={1040}>
            outlines simplified
          </Note>
        </g>
      )}
    </g>
  );
};

/* ======================= 3 ======================= */
/* But shapes can lie. Pictures cannot ... whose sentence carries on. */
/* the belt of old rock, drawn once in Africa's frame (map units) and clipped by each piece */
const BELT = 'M-190 120Q-150 40 -122 -20Q-100 -80 -70 -160';
const Belt: React.FC<{p: number; w?: number}> = ({p, w = 46}) => (
  <g>
    <path d={BELT} stroke="#8a2a4a" strokeWidth={w + 6} fill="none" strokeLinecap="butt" opacity={0.9} pathLength={1} strokeDasharray={`${p} 1`} />
    <path d={BELT} stroke="#e8789a" strokeWidth={w} fill="none" strokeLinecap="butt" pathLength={1} strokeDasharray={`${p} 1`} />
    {[...Array(14)].map((_, i) => {
      const q = i / 14;
      return q < p ? <path key={i} d={`M${-190 + q * 120 + Math.sin(q * 9) * 10} ${120 - q * 280}l10 -8l8 12z`} fill="#fff" opacity={0.85} /> : null;
    })}
  </g>
);
const S3: React.FC<T> = ({t}) => {
  const shapes = wd(3, 'shapes'),
    lie = wd(3, 'lie'),
    pics = wd(3, 'Pictures'),
    braz = wd(3, 'Brazil'),
    belt = wd(3, 'belt'),
    two = wd(3, 'two'),
    cross = wd(3, 'Cross'),
    same = wd(3, 'Same'),
    like = wd(3, 'Like'),
    sent = wd(3, 'sentence'),
    carry = wd(3, 'carries');
  const S = 0.95;
  /* Australia gets jammed into the dent, then thrown out */
  const jam = pr(t, shapes - 0.2, lie, back) * (1 - pr(t, pics, pics + 0.5, ei));
  const apart = 1 - pr(t, same + 0.7, like - 0.2, eio); // South America sits a little off while we cross the ocean
  const saPose: Pose = mixPose(PANG.southAmerica, [-18, -330, 150], t < pics ? 1 : apart);
  const v = fly(t, [
    [L(3) - 0.4, 900, 580, 1.15],
    [lie, 860, 600, 1.3],
    [braz, 640, 640, 1.5],
    [cross - 0.1, 660, 620, 1.5],
    [same, 900, 560, 1.5],
    [same + 1.4, 860, 580, 1.3],
    [like, 860, 580, 1.25],
  ]);
  const paper = pr(t, like - 0.3, like + 0.5, eo);
  const gap = mix(120, 0, pr(t, sent - 0.4, carry - 0.1, eio));
  const bp = pr(t, belt - 0.2, two + 0.8, lin),
    ap = pr(t, same - 0.3, same + 0.5, lin);
  return (
    <g>
      <Paint />
      <Rug v={v}>
        <SunStripe t={t} />
        <g transform={`translate(${RUG[0]} ${RUG[1]})`}>
          <Piece n="africa" x={0} y={0} s={S} uid="a3" glow={fade(t, same, same + 1.4) * 0.8}>
            <Belt p={ap} />
          </Piece>
          <Piece n="southAmerica" x={saPose[1] * S} y={saPose[2] * S} r={saPose[0]} s={S} uid="b3" lift={t < pics + 0.4 && t > shapes - 0.4 ? 0.6 : 0} glow={fade(t, belt, belt + 1.4) * 0.8}>
            <g transform={inFrame(PANG.southAmerica)}>
              <Belt p={bp} />
            </g>
          </Piece>
          {jam > 0.01 && <Piece n="australia" x={mix(520, -175, jam) * S} y={mix(420, 60, jam) * S} r={mix(30, 105, jam)} s={S * 0.95} uid="c3" lift={1 - jam} />}
        </g>
        {/* the ocean between them while they are apart */}
        {t > cross - 0.3 && t < like && (
          <g opacity={fade(t, cross - 0.3, like, 0.4) * 0.8}>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${640 + i * 40} ${520 + i * 70}q20 -14 40 0t40 0`} stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" transform={`translate(${sn(t, 1.4, i * 0.3) * 12} 0)`} />
            ))}
          </g>
        )}
        {jam > 0.3 && t < pics + 0.3 && <Cross t={t} a={lie} b={pics + 0.3} x={760} y={560} s={70} />}
      </Rug>
      <Sun o={0.8} />
      <Motes t={t} n={20} o={0.4} />
      <Card t={t} a={lie} b={pics + 0.6} x={960} y={150} s={58} r={-2}>
        shapes can lie
      </Card>
      <Pop t={t} a={two} b={cross} x={760} y={170} s={78} c="#ffd0e4" edge="#6a1a3a">
        2,000 million years old
      </Pop>
      <Card t={t} a={same} b={like} x={1240} y={170} s={64} r={2} c="#8a1a4a">
        Same rock, same age
      </Card>
      {paper > 0 && (
        <g opacity={cl(paper * 2)}>
          <Paper t={t} x={960} y={mix(1500, 560, paper)} s={1.05} gap={gap} a={-4} line={pr(t, carry - 0.2, carry + 0.3)} />
        </g>
      )}
    </g>
  );
};

/* ======================= 4 ======================= */
/* Then the gold. Ghana's beaches glitter ... Crumbs here, cake over there. */
const RIVER: [number, number][] = [
  [705, 518],
  [600, 548],
  [560, 570],
  [630, 595],
  [780, 630],
  [930, 668],
  [1080, 720],
];
const along = (q: number): [number, number] => {
  const f = cl(q) * (RIVER.length - 1),
    i = Math.min(RIVER.length - 2, Math.floor(f)),
    k = f - i;
  return [mix(RIVER[i][0], RIVER[i + 1][0], k), mix(RIVER[i][1], RIVER[i + 1][1], k)];
};
/** gold veins in a broken rock face, glowing (Brazil) */
const Veins: React.FC<{t: number; x: number; y: number; on: number}> = ({t, x, y, on}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={10} cy={136} rx={300} ry={22} fill="#7a5a2a" opacity={0.3} stroke="none" />
    <path d="M-260 120L-230 -60L-120 -150L40 -170L180 -110L260 30L240 130Z" fill="#b8865a" />
    <path d="M-230 -60L-120 -150L40 -170L180 -110L150 -60L0 -100L-120 -80Z" fill="#d6a878" stroke="none" />
    <path d="M-250 60L-60 40L100 70L250 50M-240 -10L-80 -30L60 -10L230 -40" stroke="#9a6a40" strokeWidth={3} fill="none" opacity={0.7} />
    <path d="M-200 60L-150 -40M-60 100L-20 -60M80 110L120 -40" stroke="#8a5a34" strokeWidth={4} fill="none" />
    <path d="M-300 128Q-120 108 0 116Q140 106 300 132Q140 150 0 146Q-160 150 -300 128Z" fill="#e8cf96" stroke="none" />
    {[[-250, 120, 22], [228, 126, 18], [-200, 132, 12], [180, 134, 14]].map(([sx, sy, sr], i) => (
      <ellipse key={i} cx={sx} cy={sy} rx={sr} ry={sr * 0.7} fill="#b8865a" strokeWidth={3} />
    ))}
    <path d="M180 -110L260 30L240 130L200 -40Z" fill="#8a5a34" opacity={0.35} stroke="none" />
    {[
      'M-240 40L-170 10L-120 30L-40 -20L30 0L110 -50L230 -10',
      'M-200 100L-120 70L-60 90L20 50L120 70L220 60',
      'M-150 -80L-80 -60L0 -110L80 -90',
    ].map((d, i) => (
      <g key={i}>
        <path d={d} stroke="#ffe066" strokeWidth={18 * on} fill="none" opacity={0.45 * on} strokeLinecap="round" />
        <path d={d} stroke="#ffd23a" strokeWidth={8} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${on} 1`} />
      </g>
    ))}
    {on > 0.5 && (
      <g stroke="none">
        <Sparks t={t} n={10} x={-240} y={-140} w={480} h={240} r={18} c="#fff6c0" />
      </g>
    )}
  </g>
);
const S4: React.FC<T> = ({t}) => {
  const glit = wd(4, 'glitter'),
    washed = wd(4, 'washed'),
    placer = wd(4, 'placer'),
    but = wd(4, 'But'),
    no = wd(4, 'no'),
    gold2 = wd(4, 'gold', 2),
    veins = wd(4, 'veins'),
    crumbs = wd(4, 'Crumbs'),
    cake = wd(4, 'cake');
  const whip = gold2 - 0.35,
    bra = t > whip + 0.25;
  const v = fly(t, [
    [L(4) - 0.4, 720, 430, 1.35],
    [glit - 0.2, 760, 560, 1.22],
    [washed, 760, 700, 1.3],
    [placer, 700, 780, 1.38],
    [but, 640, 700, 1.25],
    [no - 0.4, 600, 420, 1.42],
    [whip, 620, 430, 1.45],
  ]);
  const bv = fly(t, [
    [whip, 1100, 460, 1.3],
    [veins, 1260, 470, 1.5],
    [crumbs, 1220, 520, 1.3],
    [LE(4) + 0.6, 1200, 520, 1.25],
  ]);
  const zip = pr(t, whip - 0.15, whip + 0.4, eio);
  return (
    <g>
      <Paint />
      {!bra && (
        <g transform={`translate(${zip * 900} 0)`}>
          <Place id="coast" v={v} d={1}>
            {/* gold grains washing down the river */}
            {[...Array(26)].map((_, i) => {
              const q = ((t - L(4)) * 0.09 + rnd(i)) % 1,
                [gx, gy] = along(q);
              return (
                <g key={i} opacity={pr(t, washed - 0.4, washed + 0.2)}>
                  <circle cx={gx + (rnd(i * 3) - 0.5) * 16} cy={gy + (rnd(i * 5) - 0.5) * 8} r={5 + rnd(i * 7) * 4} fill="#ffd23a" stroke="#a8701a" strokeWidth={1.5} />
                  {i % 3 === 0 && <Spark x={gx + (rnd(i * 3) - 0.5) * 16} y={gy + (rnd(i * 5) - 0.5) * 8} r={12 + 6 * sn(t, 0.5, i * 0.1)} c="#fff6c0" />}
                </g>
              );
            })}
            {/* gold in the sand: it glitters on its word */}
            <g opacity={0.35 + 0.65 * pr(t, glit - 0.3, glit + 0.3)}>
              {[...Array(60)].map((_, i) => (
                <circle key={i} cx={80 + rnd(i * 17) * 1400} cy={780 + rnd(i * 29) * 280} r={3 + rnd(i * 5) * 4} fill="#ffd23a" stroke="#b07a10" strokeWidth={1} />
              ))}
              <Sparks t={t} n={40} x={0} y={760} w={1500} h={300} r={26} c="#fff3a0" />
              <Sparks t={t + 0.4} n={18} x={500} y={650} w={900} h={120} r={16} c="#ffe066" seed={4} />
            </g>
            {/* a magnifying glass searches the hills */}
            {t > but - 0.2 && (
              <g opacity={fade(t, but - 0.2, whip, 0.3)} transform={`translate(${mix(380, 760, pr(t, but, no, eio))} ${380 + sn(t, 1.3) * 20})`}>
                <path d="M70 70L160 160" stroke={INK} strokeWidth={34} strokeLinecap="round" />
                <path d="M70 70L160 160" stroke="#8a4f26" strokeWidth={22} strokeLinecap="round" />
                <circle r={100} fill="#e8fbff" opacity={0.3} stroke="url(#brass)" strokeWidth={18} />
                <circle r={100} fill="none" stroke={INK} strokeWidth={4} />
              </g>
            )}
          </Place>
          <Sun o={0.6} />
          <Card t={t} a={L(4) + 0.4} b={placer - 0.1} x={420} y={150} s={56} r={-2}>
            Ghana
          </Card>
          <Card t={t} a={placer} b={but} x={1240} y={240} s={64} c="#8a5a00" bg="#fff6d0">
            placer deposits
          </Card>
          <Cross t={t} a={no} b={whip} x={900} y={420} s={90} />
          <Card t={t} a={no + 0.2} b={whip} x={1260} y={190} s={54} r={2}>
            no source rock
          </Card>
        </g>
      )}
      {(bra || zip > 0) && t > whip - 0.15 && (
        <g transform={`translate(${(zip - 1) * 900} 0)`}>
          <g transform="translate(1920 0) scale(-1 1)">
            <Place id="coast" v={{...bv, cx: 1920 - bv.cx}} d={1}>
              <g transform="translate(660 560) scale(0.8)">
                <Veins t={t} x={0} y={0} on={pr(t, veins - 0.3, veins + 0.6)} />
              </g>
            </Place>
          </g>
          <Sun o={0.6} />
          <Card t={t} a={whip + 0.3} b={crumbs - 0.1} x={1500} y={150} s={56} r={2}>
            Brazil
          </Card>
          <Inset t={t} a={crumbs - 0.1} x={400} y={340} r={185} id="crumbs" bg="#fff1dc">
            <g stroke={INK} strokeWidth={4} transform="scale(0.8)">
              <ellipse cx={0} cy={70} rx={190} ry={50} fill="#ffffff" />
              <ellipse cx={0} cy={66} rx={150} ry={34} fill="none" stroke="#e0d8c8" />
              {[...Array(8)].map((_, i) => (
                <path key={i} d="M-10 -8L10 -10L14 6L-2 12L-14 4Z" fill={i % 3 ? '#ffc2d3' : '#fff4f8'} transform={`translate(${(rnd(i * 3) - 0.5) * 240} ${60 + (rnd(i * 5) - 0.5) * 50}) rotate(${i * 40}) scale(${(1 + rnd(i) * 0.9) * popIn(t, crumbs + i * 0.06)})`} />
              ))}
            </g>
          </Inset>
          <Card t={t} a={crumbs} x={400} y={600} s={52}>
            Ghana: crumbs
          </Card>
          <Card t={t} a={cake} x={1520} y={600} s={52}>
            Brazil: cake
          </Card>
          <Inset t={t} a={cake - 0.15} x={1520} y={340} r={185} id="cakes" bg="#fff1dc">
            <Cake t={t} x={0} y={90} s={0.85 * popIn(t, cake - 0.1)} lit={0} bite={1} />
          </Inset>
        </g>
      )}
      {zip > 0 && zip < 1 && <Streaks t={t} n={30} v={4000} o={0.6 * Math.sin(zip * Math.PI)} />}
    </g>
  );
};

/* ======================= 5 ======================= */
/* Then a witness. Mesosaurus ... Mesosaurus did not do oceans. */
const Bones: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke="#6a5a40" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-240 10Q-100 -20 40 -10Q100 -6 140 -6" fill="none" stroke="#fff6e0" strokeWidth={14} />
    <path d="M-240 10Q-100 -20 40 -10Q100 -6 140 -6" fill="none" />
    {[...Array(12)].map((_, i) => (
      <path key={i} d={`M${-120 + i * 16} ${-14 + Math.abs(i - 6) * 0.4}q6 18 0 30`} fill="none" stroke="#fff6e0" strokeWidth={7} />
    ))}
    <path d="M130 -16Q160 -24 190 -10L260 -6L190 2Q160 8 130 4Z" fill="#fff6e0" />
    <circle cx={160} cy={-10} r={6} fill="#6a5a40" stroke="none" />
    {[-60, 60].map((lx) => (
      <path key={lx} d={`M${lx} -6l-14 30l-12 4M${lx} -6l14 30l12 4`} fill="none" stroke="#fff6e0" strokeWidth={7} />
    ))}
  </g>
);
const S5: React.FC<T> = ({t}) => {
  const meso = wd(5, 'Mesosaurus'),
    shore = wd(5, 'shore'),
    bones = wd(5, 'bones'),
    two = wd(5, 'two'),
    sa = wd(5, 'South'),
    br = wd(5, 'Brazil'),
    four = wd(5, 'Four'),
    meso2 = wd(5, 'Mesosaurus', 2),
    not = wd(5, 'not'),
    oce = wd(5, 'oceans');
  const mx = mix(-150, 1250, pr(t, L(5) - 0.3, bones, lin));
  const mapOn = pr(t, bones + 0.4, bones + 1.0) * (1 - pr(t, meso2 - 0.35, meso2 - 0.05));
  const end = t > meso2 - 0.3;
  const v0 = fly(t, [
    [L(5) - 0.4, 640, 720, 1.42],
    [bones, 640, 760, 1.5],
    [meso2 - 0.3, 640, 720, 1.3],
  ]);
  const v = {...v0, cx: v0.cx + cl(mx + 60, 500, 1500) - 640};
  const ev = fly(t, [
    [meso2 - 0.3, 1250, 640, 1.25],
    [not, 1300, 620, 1.4],
    [LE(5) + 0.6, 1180, 660, 1.3],
  ]);
  const turn = t > not + 0.1;
  const ex = turn ? mix(1150, 760, pr(t, not + 0.1, LE(5) + 0.8, lin)) : mix(980, 1150, pr(t, meso2 - 0.3, not, eo));
  const S = 0.85;
  return (
    <g>
      <Paint />
      <defs>
        <linearGradient id="shallow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fe0e8" stopOpacity="0" />
          <stop offset=".3" stopColor="#9fe0e8" stopOpacity=".38" />
          <stop offset="1" stopColor="#9fe0e8" stopOpacity=".38" />
        </linearGradient>
      </defs>
      {!end && (
        <g>
          <Place id="lagoon" v={v} d={1}>
            <Meso t={t} x={mx} y={880} s={1.1} paddle={t < bones ? 1 : 0.2} o={1 - pr(t, bones - 0.2, bones + 0.4)} mood={t > meso ? 'happy' : 'calm'} />
            <Bones x={1250} y={895} s={1.1} o={pr(t, bones - 0.2, bones + 0.4)} />
            {/* the water over its belly */}
            <rect x={-100} y={862} width={2120} height={300} fill="url(#shallow)" />
            <Shimmer t={t} y0={880} y1={1080} n={50} c="#ffffff" o={0.55} />
            {[...Array(6)].map((_, i) => {
              const d = ((t * 0.8 + i / 6) % 1) * 1;
              return <ellipse key={i} cx={mx - 260 - d * 180} cy={895} rx={40 + d * 90} ry={8 + d * 10} fill="none" stroke="#ffffff" strokeWidth={4} opacity={(1 - d) * 0.7 * (t < bones ? 1 : 0)} />;
            })}
          </Place>
          <Sun o={0.2} />
          <Card t={t} a={meso} b={bones} x={mx > 900 ? 700 : 1200} y={180} s={60} c="#17564a" bg="#e8fff6">
            Mesosaurus
          </Card>
          {mapOn > 0 && (
            <g opacity={mapOn}>
              <rect width={1920} height={1080} fill="#fffaf0" opacity={0.25} />
              <g transform={`translate(1050 ${mix(620, 560, mapOn)}) rotate(-2)`}>
                <rect x={-760} y={-400} width={1520} height={820} rx={20} fill="#3fa9e0" stroke="#fffaf0" strokeWidth={14} />
                <Shimmer t={t} y0={-380} y1={400} x0={-740} x1={740} n={30} c="#e8fbff" o={0.4} />
                <MapSet poses={{southAmerica: TODAY.southAmerica, africa: TODAY.africa, madagascar: TODAY.madagascar}} x={180} y={-60} s={S} uid="m5" />
                {[
                  [180 - 391 * S, -60 + 158 * S, sa - 0.4],
                  [180 + 11 * S, -60 + 199 * S, sa],
                ].map(([px, py, a], i) => (
                  <g key={i} transform={`translate(${px} ${py})`}>
                    <g transform={`scale(${popIn(t, i ? sa + 0.2 : br)})`}>
                      <Bones x={0} y={-60} s={0.32} />
                      <path d="M0 0L-16 -34A18 18 0 1 1 16 -34Z" fill={CORAL} stroke={INK} strokeWidth={4} transform="translate(0 6)" />
                    </g>
                  </g>
                ))}
                {t > four - 0.2 && (
                  <g>
                    <path
                      d={`M${180 - 391 * S} ${-60 + 158 * S + 30}L${mix(180 - 391 * S, 180 + 11 * S, pr(t, four - 0.2, four + 1.2, eio))} ${-60 + mix(158, 199, pr(t, four - 0.2, four + 1.2, eio)) * S + 30}`}
                      stroke="#ffd23a"
                      strokeWidth={18}
                      strokeLinecap="round"
                    />
                    <path
                      d={`M${180 - 391 * S} ${-60 + 158 * S + 30}L${mix(180 - 391 * S, 180 + 11 * S, pr(t, four - 0.2, four + 1.2, eio))} ${-60 + mix(158, 199, pr(t, four - 0.2, four + 1.2, eio)) * S + 30}`}
                      stroke={INK}
                      strokeWidth={4}
                      strokeDasharray="4 16"
                    />
                  </g>
                )}
              </g>
              <Pop t={t} a={four + 0.2} x={1040} y={1000} s={84} c={GOLD}>
                4,800 km apart
              </Pop>
              <Note x={1830} y={960} o={mapOn}>
                not to scale
              </Note>
            </g>
          )}
        </g>
      )}
      {end && (
        <g>
          <Place id="lagoon" v={ev} d={1}>
            {/* the open sea beyond the sandbars: breakers rolling on the horizon */}
            {[0, 1, 2].map((i) => {
              const h = 150 + 30 * sn(t, 1.6, i * 0.4),
                X = 1000 + i * 210 + sn(t, 2.2, i * 0.3) * 14;
              return (
                <g key={i} transform={`translate(${X} ${548 + (i % 2) * 8}) scale(${0.36 - i * 0.03})`} stroke="#1a6aa8" strokeWidth={8} strokeLinejoin="round">
                  <path d={`M-360 40Q-200 30 -80 ${-h * 0.6}Q0 ${-h} 80 ${-h * 0.9}Q150 ${-h * 0.8} 150 ${-h * 0.5}Q110 ${-h * 0.62} 80 ${-h * 0.4}Q60 ${-h * 0.1} 120 40Z`} fill="url(#sea)" />
                  <path d={`M-300 30Q-180 20 -100 ${-h * 0.4}`} fill="none" stroke="#c8f4ff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
                  <path d={`M-200 34Q-120 28 -60 ${-h * 0.2}`} fill="none" stroke="#c8f4ff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
                  <path d={`M-80 ${-h * 0.6}Q0 ${-h} 80 ${-h * 0.9}Q150 ${-h * 0.8} 150 ${-h * 0.5}Q110 ${-h * 0.62} 80 ${-h * 0.4}`} fill="none" stroke="#ffffff" strokeWidth={16} strokeLinecap="round" />
                  {[...Array(5)].map((_, k) => (
                    <circle key={k} cx={120 + k * 14} cy={-h * 0.5 + 20 + k * 12 + ((t * 60 + k * 17) % 30)} r={9} fill="#ffffff" stroke="none" />
                  ))}
                  <path d={`M-400 40Q-300 ${10 + 8 * sn(t, 1.1, i * 0.2)} -200 34Q-100 ${8 + 8 * sn(t, 1.3, i * 0.3)} 0 32Q100 ${6 + 8 * sn(t, 1.2, i * 0.4)} 200 36Q260 46 200 60H-400Q-460 50 -400 40Z`} fill="#ffffff" stroke="none" opacity={0.95} />
                </g>
              );
            })}
            <Meso t={t} x={ex} y={860} s={1.1} flip={turn} paddle={turn ? 1.8 : 0.6} mood={t > meso2 + 0.4 ? 'shock' : 'calm'} look={1} />
            <rect x={-100} y={842} width={2120} height={300} fill="url(#shallow)" />
            <Shimmer t={t} y0={860} y1={1080} n={50} c="#ffffff" o={0.55} />
          </Place>
          <Sun o={0.2} />
          <Card t={t} a={oce} x={760} y={200} s={60} r={-3} c="#17564a" bg="#e8fff6">
            No oceans, thanks
          </Card>
        </g>
      )}
    </g>
  );
};

/* ======================= 6 ======================= */
/* Then ice, where there should be none ... Gondwana, land of the Gonds. */
const MARKS: [Name, number, number][] = [
  ['southAmerica', 20, 20],
  ['southAmerica', 57, 192],
  ['africa', 20, 120],
  ['madagascar', 0, 0],
  ['antarctica', 0, 0],
  ['australia', 0, 0],
];
const Flake: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) =>
  r <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${r})`}>
      <circle r={30} fill="#ffffff" stroke={NAVY} strokeWidth={4} />
      {[0, 60, 120].map((a) => (
        <path key={a} d="M0 -20V20M-6 -14L0 -8L6 -14M-6 14L0 8L6 14" stroke="#3aa0d8" strokeWidth={4} fill="none" strokeLinecap="round" transform={`rotate(${a})`} />
      ))}
    </g>
  );
const S6: React.FC<T> = ({t}) => {
  const ice = wd(6, 'ice'),
    hot = wd(6, 'Hot'),
    till = wd(6, 'tillite'),
    rubble = wd(6, 'rubble'),
    glac = wd(6, 'glaciers'),
    twins = wd(6, 'twins'),
    six = wd(6, 'six'),
    region = wd(6, 'region'),
    gond = wd(6, 'Gondwana'),
    land = wd(6, 'land');
  const v = fly(t, [
    [L(6) - 0.4, 960, 330, 1.35],
    [hot, 1000, 320, 1.4],
    [till - 0.3, 760, 650, 1.32],
    [rubble, 800, 640, 1.15],
    [twins, 820, 620, 1.1],
  ]);
  const g = pr(t, rubble - 0.6, glac + 0.4, eio),
    melt = pr(t, glac + 0.3, twins, lin);
  const mapOn = pr(t, twins - 0.3, twins + 0.3);
  const S = 0.85;
  const sal = pr(t, region, gond + 0.6, lin);
  const kids: Partial<Record<Name, any>> = {india: <g>{[...Array(9)].map((_, i) => <Sal key={i} t={t} x={-40 + (i % 3) * 30 + (rnd(i) - 0.5) * 10} y={-6 + Math.floor(i / 3) * 26} s={0.42 * pr(sal, i / 12, i / 12 + 0.3, back)} seed={i} />)}</g>};
  return (
    <g>
      <Paint />
      <Place id="cliff" v={v} d={1}>
        {/* heat shimmer over the rock */}
        {[...Array(6)].map((_, i) => (
          <path key={i} d={`M${200 + i * 260} ${300 + sn(t, 1.2, i * 0.2) * 10}q40 -30 0 -60t0 -60`} stroke="#fff3c0" strokeWidth={6} fill="none" opacity={0.5 * (1 - g)} />
        ))}
        {/* the old glacier sliding over, leaving its rubble */}
        {g > 0 && (
          <g opacity={(1 - melt) * 0.92} transform={`translate(${mix(-1500, 0, g)} 0)`}>
            <path d="M-400 420Q300 380 900 470Q1120 520 1160 640Q1180 800 1040 880Q600 930 -400 920Z" fill="url(#ice)" stroke="#5aa8d8" strokeWidth={6} />
            <path d="M100 500l60 120M380 480l40 140M700 520l30 110M900 560l-20 100" stroke="#8ac8ee" strokeWidth={6} fill="none" strokeLinecap="round" />
            {/* rubble carried in the ice: boulders of every size */}
            {[...Array(22)].map((_, i) => {
              const bx = 140 + rnd(i * 7) * 960,
                by = 780 + rnd(i * 11) * 110,
                br = 14 + rnd(i * 3) * 30;
              return (
                <g key={i} transform={`translate(${bx} ${by}) rotate(${rnd(i * 5) * 90})`}>
                  <path d={`M${-br} 0Q${-br} ${-br * 0.8} 0 ${-br * 0.75}Q${br} ${-br * 0.7} ${br} 0Q${br * 0.9} ${br * 0.6} 0 ${br * 0.6}Q${-br * 0.9} ${br * 0.6} ${-br} 0Z`} fill={['#b8a088', '#a08a74', '#c8b49a', '#8e7a66'][i % 4]} stroke={INK} strokeWidth={3} />
                  <path d={`M${-br * 0.6} ${-br * 0.3}Q${-br * 0.2} ${-br * 0.6} ${br * 0.3} ${-br * 0.5}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.5} />
                </g>
              );
            })}
          </g>
        )}
      </Place>
      <Sun o={0.55} />
      {/* the hot Sun of central India, sweating */}
      <g opacity={1 - pr(t, till - 0.3, till + 0.3)}>
        <Orb t={t} x={1680} y={170} r={90} sun strain={t > hot ? 1 : 0} />
      </g>
      <Card t={t} a={ice} b={hot} x={760} y={170} s={60} r={-3} c="#1a5a8a" bg="#eaf8ff">
        Ice? Here?
      </Card>
      <Card t={t} a={till} b={twins - 0.3} x={1260} y={200} s={70} c="#6a3a1a">
        tillite
      </Card>
      <Card t={t} a={glac - 0.1} b={twins - 0.3} x={1260} y={330} s={46} c="#1a5a8a" bg="#eaf8ff">
        rock dropped by ice
      </Card>
      {mapOn > 0 && (
        <g opacity={mapOn}>
          <rect width={1920} height={1080} fill="#f4fbff" opacity={0.35} />
          <g transform={`translate(${mix(860, 960 - (PANG.india[1] * S) * 2.1, pr(t, region - 0.3, gond + 0.3, eio))} ${mix(mix(640, 560, mapOn), 560 - (PANG.india[2] * S) * 2.1, pr(t, region - 0.3, gond + 0.3, eio))}) scale(${mix(0.9, 1.25, mapOn) * mix(1, 1.7, pr(t, region - 0.3, gond + 0.3, eio))})`}>
            <ellipse cx={68} cy={98} rx={430} ry={370} fill="url(#sea)" stroke="#fffaf0" strokeWidth={14} />
            <MapSet
              poses={{southAmerica: PANG.southAmerica, africa: PANG.africa, madagascar: PANG.madagascar, india: PANG.india, antarctica: PANG.antarctica, australia: PANG.australia}}
              x={0}
              y={0}
              s={S}
              uid="g6"
              kids={kids}
              glow={{india: fade(t, twins - 0.2, six) * 0.9}}
            />
            {MARKS.map(([n, lx, ly], i) => {
              const [r, px, py] = PANG[n],
                a = (r * Math.PI) / 180;
              const X = (px + lx * Math.cos(a) - ly * Math.sin(a)) * S,
                Y = (py + lx * Math.sin(a) + ly * Math.cos(a)) * S;
              return <Flake key={i} x={X} y={Y} r={0.8 * popIn(t, six - 0.1 + i * 0.16)} />;
            })}
            <Flake x={(PANG.india[1] + 10) * S} y={(PANG.india[2] - 30) * S} r={0.95 * popIn(t, twins - 0.3)} />
          </g>
          <Pop t={t} a={six} b={gond - 0.1} x={960} y={130} s={78} c="#ffffff" edge={NAVY}>
            six southern lands
          </Pop>
          <Pop t={t} a={gond} x={960} y={130} s={100} c={GOLD}>
            GONDWANA
          </Pop>
          <Card t={t} a={land} x={1340} y={960} s={50} c="#2f5a1a" bg="#f0ffe0">
            land of the Gonds
          </Card>
          <Note x={1860} y={1050}>
            simplified
          </Note>
        </g>
      )}
    </g>
  );
};

/* ======================= 7 ======================= */
/* Click. One continent, Pangaea ... Done, says Tanvi. Cake? */
const S7: React.FC<T> = ({t}) => {
  const click = wd(7, 'Click'),
    pang = wd(7, 'Pangaea'),
    ocean = wd(7, 'ocean'),
    panth = wd(7, 'Panthalassa'),
    done = wd(7, 'Done'),
    cake = wd(7, 'Cake');
  const drop = pr(t, L(7) - 0.4, click + 0.02, ei);
  const v = knock(
    fly(t, [
      [L(7) - 0.4, 960, 560, 1.3],
      [click + 0.2, 960, 560, 1.25],
      [pang, 960, 540, 1.06],
      [done, 960, 540, 1.02],
    ]),
    t,
    click + 0.02,
    18,
  );
  const S = 0.52;
  const ring = pr(t, ocean - 0.3, ocean + 0.9, eo);
  const lib = t > done - 0.15;
  const lv = fly(t, [
    [done - 0.2, 620, 640, 1.38],
    [LE(7) + 0.6, 560, 660, 1.42],
  ]);
  const jump = Math.abs(Math.sin(((t - done) / 0.6) * Math.PI)) * 70;
  const CX = 1000,
    CY = 590;
  return (
    <g>
      <Paint />
      {!lib && (
        <g>
          <Rug v={v}>
            <SunStripe t={t} />
            {ring > 0 && (
              <g>
                <ellipse cx={CX - 40} cy={CY - 40} rx={560 * ring + 40} ry={400 * ring + 30} fill="url(#sea)" stroke="#fffaf0" strokeWidth={14} opacity={0.95} />
                <clipPath id="panth">
                  <ellipse cx={CX - 40} cy={CY - 40} rx={560 * ring + 40} ry={400 * ring + 30} />
                </clipPath>
                <g clipPath="url(#panth)">
                  <Shimmer t={t} y0={0} y1={1080} n={60} c="#ffffff" o={0.5} />
                </g>
              </g>
            )}
            <MapSet
              poses={PANG}
              x={CX}
              y={CY}
              s={S}
              uid="p7"
              lift={{northAmerica: 1 - drop, eurasia: 1 - drop}}
              glow={Object.fromEntries(NAMES.map((n) => [n, fade(t, click, click + 0.8) * 0.9]))}
            />
          </Rug>
          <Sun o={0.6} />
          <Confetti t={t} a={click} x={960} y={540} n={40} v={900} life={1.6} />
          <Pop t={t} a={pang} b={done} x={960} y={110} s={96} c={GOLD}>
            PANGAEA
          </Pop>
          <Card t={t} a={pang + 0.4} b={ocean} x={960} y={220} s={44}>
            all the Earth
          </Card>
          <Pop t={t} a={panth} b={done} x={960} y={1000} s={84} c="#bfefff" edge={NAVY}>
            PANTHALASSA
          </Pop>
          <Card t={t} a={panth + 0.5} b={done} x={960} y={900} s={44} c="#1a5a8a" bg="#eaf8ff">
            all the water
          </Card>
          <Note x={1850} y={1030} anchor="end">
            simplified
          </Note>
        </g>
      )}
      {lib && (
        <g>
          <Place id="library" v={lv} d={1}>
            <Trophies t={t} />
            <SideTable t={t} glow={fade(t, cake - 0.2, LE(7) + 2) * 0.7} />
            {NAMES.map((n) => (
              <Flat key={n} n={n} x={REST[n][0] - 60} y={REST[n][1]} r={REST[n][2]} s={MS * 1.25} uid={'r7' + n} />
            ))}
            <Foot x={700} y={1045} w={150 - jump * 0.6} />
            <Kid t={t} id="tanvi_cheer" x={700} y={1045 - jump} gh={570} mood={t > cake - 0.2 ? 'happy2' : 'laugh'} lx={t > cake - 0.2 ? -0.9 : 0} seed={0.7} />
          </Place>
          <Sun />
          <Confetti t={t} a={done} x={700} y={420} n={70} v={1300} life={2.6} />
          <Card t={t} a={cake} x={330} y={480} s={64} r={-4} c="#a02a5a" bg="#fff0f6">
            Cake?
          </Card>
        </g>
      )}
    </g>
  );
};

/* ======================= the lecture hall, 1912 ======================= */
const LAMPS: [number, number][] = [
  [360, 752],
  [834, 722],
  [1125, 722],
  [1600, 760],
];
const SCONCES: [number, number][] = [
  [230, 262],
  [689, 304],
  [1278, 304],
  [1735, 262],
];
/** chalk on the blackboard: Pangaea in outline, drawn as far as `p` */
const Chalk: React.FC<{p: number; x: number; y: number; s: number; cut?: number; c?: string; w?: number}> = ({p, x, y, s, cut = 0, c = '#f4f4ee', w = 5}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth={w / s} strokeLinejoin="round" opacity={0.92}>
    {NAMES.map((n, i) => {
      const [r, px, py] = PANG[n];
      return <path key={n} d={SHAPE[n]} transform={`translate(${px} ${py}) rotate(${r})`} pathLength={1} strokeDasharray={`${cl(p * 1.6 - i * 0.08)} 1`} />;
    })}
    {cut > 0 && <path d="M-170 -260L-140 -100L-150 40L-120 180L-130 330" stroke="#ffe08a" strokeWidth={8 / s} strokeDasharray={`${18 / s} ${14 / s}`} pathLength={1} opacity={cut} />}
  </g>
);
/** the hall: its brass lamps can go out, one by one */
const Hall: React.FC<{t: number; v: View; lamps?: number; children?: any}> = ({t, v, lamps = 4, children}) => (
  <g>
    <Place id="hall" v={v} d={1}>
      {[...LAMPS, ...SCONCES].map(([x, y], i) => {
        const on = cl(lamps - (i % 4)) ;
        return <Glow key={i} x={x} y={y + (i < 4 ? 12 : 0)} r={i < 4 ? 120 : 90} c="#ffe9a8" o={on * (0.75 + 0.1 * sn(t, 1.7, i * 0.2))} />;
      })}
      {children}
    </Place>
    <rect width={1920} height={1080} fill="#7a90c0" opacity={(1 - cl(lamps / 4)) * 0.16} />
    <Sun o={0.55} x={1700} y={300} />
  </g>
);

/* ======================= 8 ======================= */
/* Not yet, says Dadaji ... And almost nobody believed him. Why? */
const S8: React.FC<T> = ({t}) => {
  const notyet = wd(8, 'Not'),
    weather = wd(8, 'weather'),
    nine = wd(8, 'nineteen'),
    alfred = wd(8, 'Alfred'),
    cont = wd(8, 'continental'),
    torn = wd(8, 'torn'),
    almost = wd(8, 'almost'),
    believed = wd(8, 'believed'),
    why = wd(8, 'Why');
  const hall = t > nine - 0.15;
  const dv = fly(t, [
    [L(8) - 0.4, 1420, 520, 1.45],
    [weather, 1400, 520, 1.5],
    [nine, 1380, 520, 1.55],
  ]);
  const hv = fly(t, [
    [nine - 0.2, 980, 560, 1.06],
    [alfred, 900, 560, 1.12],
    [cont, 900, 480, 1.2],
    [torn + 0.2, 980, 500, 1.15],
    [almost, 960, 560, 1.04],
    [why - 0.05, 960, 560, 1.06],
    [why + 0.05, 700, 470, 1.5],
    [LE(8) + 0.5, 700, 470, 1.52],
  ]);
  const lamps = 4 - pr(t, almost - 0.1, believed + 0.6, lin) * 4;
  const sepia = 1 - pr(t, nine - 0.15, nine + 0.6);
  return (
    <g>
      <Paint />
      {!hall && (
        <g>
          <Place id="library" v={dv} d={1}>
            <Foot x={1450} y={1045} w={170} />
            <Dada t={t} id="stand" x={1450} y={1045} gh={570} lx={t > weather ? 0.7 : -0.4} ly={t > weather ? -0.5 : 0} />
            {/* weather all round his head: a weather man */}
            {t > weather - 0.2 &&
              [0, 1, 2].map((i) => {
                const g = (t - weather) * 1.6 + (i * Math.PI * 2) / 3,
                  k = popIn(t, weather - 0.2 + i * 0.1);
                const X = 1450 + Math.cos(g) * 230,
                  Y = 430 + Math.sin(g) * 60;
                return (
                  <g key={i} transform={`translate(${X} ${Y}) scale(${k * 0.55})`}>
                    {i === 0 && <Orb t={t} x={0} y={0} r={50} sun />}
                    {i > 0 && (
                      <g stroke={INK} strokeWidth={4}>
                        {i === 2 && <path d="M-30 40l-10 26M0 40l-10 26M30 40l-10 26" stroke="#3aa0d8" strokeWidth={9} strokeLinecap="round" />}
                        <path d="M-70 30Q-90 0 -60 -12Q-56 -50 -16 -46Q10 -76 44 -50Q84 -54 80 -16Q100 10 70 30Z" fill={i === 2 ? '#d8e6f4' : '#ffffff'} />
                      </g>
                    )}
                  </g>
                );
              })}
          </Place>
          <Sun />
          <Card t={t} a={notyet} b={weather + 0.2} x={960} y={200} s={64} r={-2}>
            Not yet.
          </Card>
          <Card t={t} a={weather + 0.3} b={nine} x={940} y={200} s={60} r={2} c="#1a5a8a" bg="#eaf8ff">
            a weather man
          </Card>
        </g>
      )}
      {hall && (
        <g>
          <Hall t={t} v={hv} lamps={lamps}>
            <Chalk p={pr(t, nine, cont, lin)} x={1000} y={300} s={0.17} />
            <text x={1105} y={400} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#f4f4ee" opacity={pr(t, nine, nine + 0.5)}>
              1912
            </text>
            {t > torn - 0.3 && (
              <g opacity={pr(t, torn - 0.3, torn + 0.2)}>
                <Paper t={t} x={1470} y={mix(300, 520, pr(t, torn - 0.3, torn + 0.6, eo))} s={0.32} gap={14} a={8 + sn(t, 2.4) * 3} line={1} />
              </g>
            )}
            <Foot x={t < almost + 0.3 ? 640 : 680} y={1068} w={170} />
            {t < almost + 0.3 ? (
              <Kid t={t} id="wegener_point" x={600} y={1068} gh={560} mood="happy" lx={0.8} ly={-0.4} />
            ) : (
              <Kid t={t} id="wegener_plead" x={680} y={1068} gh={560} mood="worry" seed={0.4} lx={t > why ? 0 : 0.6} />
            )}
          </Hall>
          <Card t={t} a={alfred} b={cont} x={600} y={160} s={56} c="#5a3a1a">
            Alfred Wegener
          </Card>
          <Pop t={t} a={cont} b={almost} x={960} y={1000} s={86} c={GOLD}>
            continental drift
          </Pop>
          <g opacity={1 - sepia * 0}>
            <rect width={1920} height={1080} fill="#e8c890" opacity={sepia * 0.5} />
          </g>
        </g>
      )}
    </g>
  );
};

/* ======================= 9 ======================= */
/* Because a puzzle does not cut itself ... Far too weak to move a continent. */
const S9: React.FC<T> = ({t}) => {
  const cut = wd(9, 'cut'),
    sc = wd(9, 'scissors'),
    weg = wd(9, 'Wegener'),
    spin = wd(9, 'spin'),
    pull = wd(9, 'pull'),
    moon = wd(9, 'Moon'),
    sun = wd(9, 'Sun'),
    others = wd(9, 'Others'),
    sums = wd(9, 'sums'),
    far = wd(9, 'Far');
  const board = t < weg - 0.1;
  const bv = fly(t, [
    [L(9) - 0.4, 990, 300, 1.55],
    [sc, 960, 300, 1.5],
    [weg, 980, 320, 1.45],
  ]);
  const sv = fly(t, [
    [weg - 0.2, 1000, 640, 1.3],
    [pull, 1040, 560, 1.22],
    [others, 1000, 560, 1.12],
    [far, 1040, 620, 1.22],
    [LE(9) + 0.5, 1040, 630, 1.25],
  ]);
  const snip = t > sc - 0.2 ? 0.5 + 0.5 * Math.abs(Math.sin((t - sc) * 9)) * (1 - pr(t, sc + 0.8, sc + 1.0)) : 0.7;
  const tug = pr(t, pull - 0.1, pull + 0.4) * (1 - pr(t, others - 0.2, others + 0.2));
  const bal = t > others - 0.2;
  const nudge = sn(t, 0.25) * 3 * pr(t, spin, spin + 0.4);
  return (
    <g>
      <Paint />
      {board && (
        <g>
          <Hall t={t} v={bv} lamps={0}>
            <Chalk p={1} x={1000} y={300} s={0.17} cut={pr(t, cut - 0.2, cut + 0.4)} />
          </Hall>
          {t > sc - 0.35 && (
            <g transform={`translate(${mix(1700, 1180, pr(t, sc - 0.35, sc + 0.2, eo))} ${380 + sn(t, 1.2) * 10})`}>
              <Scissors x={0} y={0} s={1.7} open={snip} a={-160 + sn(t, 2) * 4} />
              <text x={130} y={-165} fontFamily={fontFamily} fontWeight={800} fontSize={150} fill={CORAL} stroke="#ffffff" strokeWidth={14} paintOrder="stroke" transform={`rotate(${sn(t, 1.4) * 8} 170 -170)`}>
                ?
              </text>
            </g>
          )}
          <Card t={t} a={wd(9, 'puzzle') - 0.1} b={sc - 0.4} x={960} y={1000} s={56}>
            Who cut it?
          </Card>
        </g>
      )}
      {!board && (
        <g>
          <Hall t={t} v={sv} lamps={0}>
            {/* the chalk sums */}
            {t > sums - 0.3 &&
              [...Array(5)].map((_, i) => (
                <path
                  key={i}
                  d={`M${790} ${170 + i * 48}q20 -18 40 0t40 0t40 0M${960} ${168 + i * 48}h40M${1030} ${170 + i * 48}q14 -14 28 0t28 0`}
                  stroke="#f4f4ee"
                  strokeWidth={5}
                  fill="none"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={`${pr(t, sums - 0.3 + i * 0.15, sums + 0.1 + i * 0.15, lin)} 1`}
                />
              ))}
            {/* the desk on the stage */}
            <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
              <rect x={760} y={900} width={600} height={34} rx={8} fill="url(#teak)" />
              <path d="M790 934V1070M1330 934V1070" stroke="#6a3a1a" strokeWidth={18} />
            </g>
            {!bal && (
              <g>
                <Globe t={t} x={900} y={720} r={110} spin={(t - weg) * 0.35} />
                {t > spin - 0.1 && (
                  <g opacity={fade(t, spin - 0.1, pull, 0.3)} transform={`translate(${985 + nudge} 690)`}>
                    <path d="M0 0h40" stroke={CORAL} strokeWidth={10} strokeLinecap="round" />
                    <path d="M34 -14l18 14l-18 14" stroke={CORAL} strokeWidth={10} fill="none" strokeLinecap="round" />
                  </g>
                )}
                {/* a continent on the desk, tugged by the Moon and the Sun */}
                <Piece n="africa" x={1200 + tug * 3 * sn(t, 0.2)} y={860} s={0.22} r={-4} uid="t9" />
                {tug > 0 && (
                  <g opacity={tug}>
                    <path d={`M1180 830Q1100 600 ${1060} ${330}`} stroke="#fffaf0" strokeWidth={4} fill="none" />
                    <path d={`M1220 830Q1300 600 ${1400} ${330}`} stroke="#fffaf0" strokeWidth={4} fill="none" />
                    <g transform={`scale(${popIn(t, moon - 0.2)})`} style={{transformOrigin: '1060px 300px'}}>
                      <Orb t={t} x={1060} y={300} r={70} strain={1} />
                    </g>
                    <g transform={`scale(${popIn(t, sun - 0.2)})`} style={{transformOrigin: '1400px 300px'}}>
                      <Orb t={t} x={1400} y={300} r={80} sun strain={1} />
                    </g>
                  </g>
                )}
              </g>
            )}
            {bal && (
              <g opacity={pr(t, others - 0.2, others + 0.2)}>
                <Balance
                  x={1060}
                  y={380}
                  s={0.95}
                  tip={0.9 + sn(t, 0.7) * 0.02}
                  left={
                    <g>
                      <Feather x={-30} y={-40} a={-20} s={0.9} />
                      <Feather x={30} y={-36} a={25} s={0.8} c="#fff3c8" />
                    </g>
                  }
                  right={
                    <g transform="translate(0 -60)">
                      <Piece n="africa" x={0} y={0} s={0.3} uid="w9" shadow={0} />
                    </g>
                  }
                />
              </g>
            )}
            <Foot x={470} y={1068} w={150} />
            {!bal ? (
              <Kid t={t} id="wegener_point" x={440} y={1068} gh={560} mood="happy" lx={0.8} ly={-0.3} />
            ) : (
              <Kid t={t} id="wegener_plead" x={470} y={1068} gh={560} mood="worry" lx={0.7} seed={0.3} />
            )}
          </Hall>
          <Card t={t} a={spin} b={pull - 0.1} x={1300} y={170} s={50}>
            the spin of the Earth
          </Card>
          <Card t={t} a={far} x={1460} y={940} s={62} c="#a02a1a" bg="#fff0ea" r={-3}>
            far too weak
          </Card>
        </g>
      )}
    </g>
  );
};

/* ======================= 10 ======================= */
/* In nineteen thirty, Wegener went far out on the Greenland ice ... He never learned that he was right. */
const S10: React.FC<T> = ({t}) => {
  const green = wd(10, 'Greenland'),
    come = wd(10, 'come'),
    right = wd(10, 'right');
  const v = fly(
    t,
    [
      [L(10) - 0.4, 640, 600, 1.1],
      [come, 1060, 600, 1.12],
      [LE(10) + 0.6, 1300, 620, 1.45],
    ],
    0.4,
  );
  return (
    <g>
      <Paint />
      <Place id="ice" v={v} d={1}>
        {/* a line of footprints to the flag, filling with snow */}
        {[...Array(14)].map((_, i) => (
          <ellipse key={i} cx={560 + i * 56 + (i % 2) * 10} cy={900 - i * 14 + (i % 2) * 8} rx={9} ry={5} fill="#a8c8e0" opacity={0.6 * (1 - pr(t, L(10) + i * 0.4, L(10) + 6 + i * 0.4))} />
        ))}
        <Glow x={490} y={400} r={260} c="#fff6d8" o={0.5 + 0.05 * sn(t, 4)} />
        {t > right - 0.4 && (
          <g opacity={pr(t, right - 0.4, right + 1.2) * 0.75}>
            <Glow x={1250} y={400} r={220} c="#fff6d8" o={0.6} />
            <Chalk p={pr(t, right - 0.4, LE(10) + 1.2, lin)} x={1250} y={400} s={0.2} c="#e9a83a" w={4} />
          </g>
        )}
      </Place>
      <Flakes t={t} n={70} v={36} o={0.9} r={4} />
      <Flakes t={t} n={14} v={70} o={0.7} r={9} seed={5} />
      <Card t={t} a={green - 0.2} b={come} x={380} y={150} s={50} c="#1a4a7a" bg="#f4faff">
        Greenland, 1930
      </Card>
    </g>
  );
};

/* ======================= 11 ======================= */
/* But the scissors were under the sea ... Convection currents. */
const RIDGE = 'M-330 -480L-300 -330L-290 -200L-270 -80L-245 20L-240 140L-220 280L-200 420';
const Ship: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.2) * 4}) rotate(${sn(t, 3.1) * 1.5})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-240 0L240 0L190 70H-200Z" fill="#ffffff" />
    <path d="M-200 50H190" stroke={CORAL} strokeWidth={14} />
    <rect x={-80} y={-70} width={170} height={70} fill="#eef4fa" />
    <rect x={-40} y={-120} width={80} height={50} fill="#ffffff" />
    <path d="M0 -120V-180" strokeWidth={6} />
  </g>
);
const S11: React.FC<T> = ({t}) => {
  const under = wd(11, 'under'),
    ships = wd(11, 'Ships'),
    found = wd(11, 'found'),
    mtn = wd(11, 'mountains'),
    middle = wd(11, 'middle'),
    below = wd(11, 'Below'),
    rises = wd(11, 'rises'),
    soup = wd(11, 'soup'),
    conv = wd(11, 'Convection');
  const sink = mix(1250, 0, pr(t, under - 0.3, found, eio));
  const cut = pr(t, below - 0.4, rises + 0.2, eio) * 560;
  const v = fly(t, [
    [L(11) - 0.4, 960, 540, 1.06],
    [found, 960, 520, 1.04],
    [mtn + 0.6, 960, 480, 1.12],
    [below, 960, 520, 1.06],
  ]);
  const turn = (t - below) * 0.16;
  return (
    <g>
      <Paint />
      <g transform={`translate(0 ${sink - cut})`}>
        {/* the upper ocean and the ship above it */}
        <defs>
          <linearGradient id="upper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c8f0ff" />
            <stop offset=".25" stopColor="#7fd3f0" />
            <stop offset="1" stopColor="#2f8cbf" />
          </linearGradient>
        </defs>
        <rect x={-100} y={-1500} width={2120} height={1560} fill="url(#upper)" />
        <rect x={-100} y={-1500} width={2120} height={330} fill="#e8f8ff" />
        <path d={`M-100 -1170${[...Array(12)].map((_, i) => `q90 ${-18 + 6 * sn(t, 1.4, i * 0.1)} 180 0`).join('')}V-1140H-100Z`} fill="#bfeaff" />
        <Ship t={t} x={mix(700, 1100, pr(t, L(11), found, lin))} y={-1180} />
        {/* a shoal of small fish */}
        {[...Array(14)].map((_, i) => {
          const fx = ((t - L(11)) * 120 + rnd(i) * 600 + i * 40) % 2400 - 200,
            fy = -700 + rnd(i * 3) * 300 + sn(t, 2, i * 0.1) * 12;
          return (
            <g key={i} transform={`translate(${fx} ${fy}) scale(${0.8 + rnd(i * 5) * 0.6})`} stroke={INK} strokeWidth={3}>
              <path d="M-30 0Q0 -18 26 0Q0 18 -30 0ZM-30 0L-44 -12V12Z" fill={i % 3 ? '#ffd23a' : '#ff8f7a'} />
              <circle cx={14} cy={-3} r={3} fill={INK} stroke="none" />
            </g>
          );
        })}
        {[0, 1, 2, 3].map((i) => {
          const d = ((t - ships + i * 0.5) % 2) / 2;
          return t > ships - 0.4 ? (
            <path key={i} d={`M${mix(700, 1100, pr(t, L(11), found, lin)) - 260 * d - 40} ${-1110 + d * 1150}Q${mix(700, 1100, pr(t, L(11), found, lin))} ${-1050 + d * 1190} ${mix(700, 1100, pr(t, L(11), found, lin)) + 260 * d + 40} ${-1110 + d * 1150}`} stroke="#ffffff" strokeWidth={10} fill="none" opacity={(1 - d) * 0.8} />
          ) : null;
        })}
        <defs>
          <linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".9" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[...Array(6)].map((_, i) => (
          <path key={i} d={`M${200 + i * 300} -1300L${100 + i * 300} 200L${300 + i * 300} 200Z`} fill="url(#shaft)" opacity={0.14 + 0.05 * sn(t, 3, i * 0.2)} />
        ))}
        <Place id="seabed" v={v} d={1} />
        <defs>
          <linearGradient id="seam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2f8cbf" />
            <stop offset=".4" stopColor="#2f8cbf" />
            <stop offset="1" stopColor="#2f8cbf" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x={-100} y={-80} width={2120} height={420} fill="url(#seam)" />
        {/* under the floor: the mantle, turning */}
        <g>
          <rect x={-100} y={1060} width={2120} height={80} fill="url(#crust)" stroke={INK} strokeWidth={5} />
          <rect x={-100} y={1140} width={2120} height={600} fill="url(#magma)" />
          <Loops x={960} y={1400} w={1800} h={460} turn={turn} />
          <path d={`M900 1400Q${940 + sn(t, 1.3) * 20} 1200 950 1040Q${960 - sn(t, 1.3) * 20} 1200 1000 1400Z`} fill="#fff1a8" opacity={0.7} />
          <Glow x={950} y={1150} r={260} c="#fff1a8" o={0.6 + 0.2 * sn(t, 1)} />
        </g>
      </g>
      <Bubbles t={t} n={26} />
      {t > middle - 0.4 && t < below && (
        <g opacity={fade(t, middle - 0.4, below, 0.3)}>
          <Inset t={t} a={middle - 0.4} b={below} x={1600} y={300} r={220} id="atl" bg="#3fa9e0">
            <g transform="translate(60 40) scale(0.36)">
              <MapSet poses={{northAmerica: TODAY.northAmerica, eurasia: TODAY.eurasia, southAmerica: TODAY.southAmerica, africa: TODAY.africa}} x={0} y={0} s={1} uid="i11" shadow={0} />
              <path d={RIDGE} stroke="#ffb04a" strokeWidth={18} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray={`${pr(t, middle - 0.3, middle + 0.8, lin)} 1`} />
            </g>
          </Inset>
        </g>
      )}
      <Card t={t} a={mtn} b={below} x={720} y={170} s={52} c="#1a4a7a" bg="#eaf8ff">
        mountains under the sea
      </Card>
      <Inset t={t} a={soup - 0.2} x={1580} y={260} r={200} id="soup" bg="#fff1dc">
        <g transform="scale(0.7)">
          <Soup t={t} />
        </g>
      </Inset>
      <Pop t={t} a={conv} x={760} y={170} s={84} c="#fff1a8" edge="#7a2a10">
        convection currents
      </Pop>
      {cut > 100 && (
        <Note x={1860} y={1050}>
          not to scale
        </Note>
      )}
    </g>
  );
};

/* ======================= 12 ======================= */
/* At that ridge, new sea floor wells up ... for over a hundred million years. */
const S12: React.FC<T> = ({t}) => {
  const ridge = wd(12, 'ridge'),
    wells = wd(12, 'wells'),
    push = wd(12, 'pushes'),
    spread = wd(12, 'spreading'),
    so = wd(12, 'So'),
    torn = wd(12, 'torn'),
    pulled = wd(12, 'pulled'),
    few = wd(12, 'few'),
    hund = wd(12, 'hundred'),
    yrs = wd(12, 'years');
  const map = t > so - 0.1;
  const v = fly(t, [
    [L(12) - 0.4, 980, 820, 1.55],
    [wells, 960, 800, 1.5],
    [push, 960, 720, 1.25],
    [spread, 960, 620, 1.08],
  ]);
  const flow = (t - L(12)) * 70; // how far the floor has moved, in pixels
  const mv = fly(t, [
    [so - 0.2, 900, 560, 1.15],
    [pulled, 860, 560, 1.06],
    [LE(12) + 0.5, 820, 560, 1.02],
  ]);
  const apart = pr(t, pulled - 0.2, yrs + 0.2, (x) => x);
  const S = 0.8;
  const sa = mixPose(PANG.southAmerica, TODAY.southAmerica, apart);
  const myr = Math.round(apart * 130);
  return (
    <g>
      <Paint />
      {!map && (
        <g>
          <Place id="seabed" v={v} d={1} />
          {/* a slice through the floor: two belts moving away from the crack */}
          <g transform="translate(0 0)">
            <rect x={-100} y={880} width={2120} height={300} fill="url(#magma)" />
            <Loops x={960} y={1060} w={1800} h={300} turn={(t - L(12)) * 0.22} o={0.7} />
            {[-1, 1].map((side) => (
              <g key={side}>
                {[...Array(16)].map((_, k) => {
                  const x0 = ((flow + k * 90) % 1440) * 1,
                    X = 960 + side * (x0 + 20);
                  const hot = cl(1 - x0 / 260);
                  return <rect key={k} x={side > 0 ? X : X - 90} y={840} width={90} height={60} fill={mixc(k % 2 ? '#7fb8d0' : '#b8e0ee', '#ffb04a', hot)} stroke={INK} strokeWidth={3} />;
                })}
                <g transform={`translate(${960 + side * 380} 800)`} opacity={pr(t, push - 0.2, push + 0.3)}>
                  <path d={`M${-side * 60} 0h${side * 120}`} stroke="#ffffff" strokeWidth={16} strokeLinecap="round" />
                  <path d={`M${side * 40} -26l${side * 30} 26l${-side * 30} 26`} stroke="#ffffff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
            ))}
            <path d={`M930 900Q960 ${820 - 20 * sn(t, 0.8)} 990 900Z`} fill="#ffd06a" stroke={INK} strokeWidth={4} />
            <Glow x={960} y={860} r={150} c="#fff1a8" o={0.7 + 0.2 * sn(t, 0.6)} />
          </g>
          <Bubbles t={t} n={20} x0={800} x1={1120} />
          <Card t={t} a={wells} b={spread - 0.3} x={960} y={170} s={56} c="#7a2a10" bg="#fff4e0">
            new sea floor
          </Card>
          <Pop t={t} a={spread - 0.2} x={960} y={170} s={88} c="#bfefff" edge={NAVY}>
            sea floor spreading
          </Pop>
        </g>
      )}
      {map && (
        <g>
          <Rug v={mv}>
            <SunStripe t={t} />
            {/* the young Atlantic between them */}
            <g transform={`translate(${RUG[0]} ${RUG[1]})`}>
              <ellipse cx={(-150 + (sa[1] - PANG.southAmerica[1]) * 0.5) * S} cy={70 * S} rx={((PANG.southAmerica[1] - sa[1]) * 0.55 + 20) * S} ry={250 * S} fill="url(#sea)" stroke="#fffaf0" strokeWidth={8} opacity={0.95} />
              <Piece n="africa" x={0} y={0} s={S} uid="a12" />
              <path d={RIDGE} transform={`translate(${100 * (1 - apart) * S} 0) scale(${S})`} stroke="#ffb04a" strokeWidth={8} fill="none" strokeDasharray="14 10" opacity={pr(t, pulled, pulled + 0.6)} />
              <Piece n="southAmerica" x={sa[1] * S} y={sa[2] * S} r={sa[0]} s={S} uid="b12" />
            </g>
          </Rug>
          <Sun o={0.7} />
          <Card t={t} a={torn - 0.1} b={pulled} x={960} y={160} s={58}>
            not torn in one day
          </Card>
          <Card t={t} a={few} x={1460} y={950} s={54} c="#1a4a7a" bg="#eaf8ff">
            a few cm a year
          </Card>
          {t > pulled - 0.2 && (
            <Pop t={t} a={pulled - 0.2} x={960} y={160} s={80} c={GOLD}>
              {`${myr} million years`}
            </Pop>
          )}
          <Note x={1860} y={60}>
            simplified
          </Note>
        </g>
      )}
    </g>
  );
};

/* ======================= 13 ======================= */
/* Wegener had the right picture and the wrong engine ... Under this rug. */
const Gift: React.FC<{x: number; y: number; w: number; h: number; c: string; label: string; s?: number; lid?: number}> = ({x, y, w, h, c, label, s = 46, lid = 0}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={6} rx={w * 0.6} ry={18} fill="#3a1206" opacity={0.25} stroke="none" />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill={c} />
    <rect x={w * 0.22} y={-h + 3} width={w * 0.28 - 3} height={h - 6} rx={8} fill="#0a1a3a" opacity={0.18} stroke="none" />
    <rect x={-w / 2 + 3} y={-h + 3} width={w - 6} height={h * 0.14} rx={8} fill="#ffffff" opacity={0.18} stroke="none" />
    <rect x={-18} y={-h} width={36} height={h} fill={GOLD} />
    <rect x={-w / 2 + 14} y={-h * 0.62} width={w - 28} height={s * 1.5} rx={10} fill="#fffaf0" />
    <text y={-h * 0.62 + s * 1.08} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={NAVY} stroke="none">
      {label}
    </text>
    <g transform={`translate(0 ${-h - lid * 120}) rotate(${lid * 5})`}>
      <rect x={-w / 2 - 10} y={-34} width={w + 20} height={34} rx={8} fill={c} />
      <rect x={-18} y={-34} width={36} height={34} fill={GOLD} />
      <path d="M0 -34q-60 -60 -70 -10q20 20 70 10q60 -60 70 -10q-20 20 -70 10" fill={GOLD} />
    </g>
  </g>
);
const S13: React.FC<T> = ({t}) => {
  const right = wd(13, 'right'),
    wrong = wd(13, 'wrong'),
    today = wd(13, 'Today'),
    inside = wd(13, 'inside'),
    plate = wd(13, 'plate'),
    eng = wd(13, 'engine', 2),
    still = wd(13, 'still'),
    house = wd(13, 'house'),
    rug = wd(13, 'rug');
  const v = fly(t, [
    [L(13) - 0.4, 1060, 600, 1.12],
    [wrong, 1060, 580, 1.18],
    [today, 1000, 600, 1.1],
  ]);
  const dive = pr(t, eng - 0.3, still + 0.3, eio) * (1 - pr(t, wd(13, 'Under', 2) - 0.2, rug + 0.1, eio));
  const dy = dive * 1250;
  const gifts = t > today - 0.2 && t < eng - 0.2;
  const into = pr(t, inside - 0.2, inside + 0.6, ei);
  return (
    <g>
      <Paint />
      <g transform={`translate(0 ${-dy})`}>
        <Place id="library" v={v} d={1}>
          <Trophies t={t} />
          <SideTable t={t} />
          <g transform={`translate(${RUG[0] - 60} 990) scale(1 0.32)`}>
            <MapSet poses={PANG} x={0} y={0} s={0.42} uid="l13" />
          </g>
          <Foot x={640} y={1050} w={150} />
          <Kid t={t} id="tanvi_think" x={640} y={1050} gh={570} mood={t > plate ? 'happy' : t > wrong ? 'sly' : 'calm'} lx={0.8} ly={-0.2} seed={0.6} />
          <Foot x={1400} y={1045} w={170} />
          <Dada t={t} id="stand" x={1400} y={1045} gh={570} lx={-0.6} ly={0.3} />
        </Place>
        <Sun />
        {/* below the floor */}
        <rect x={-100} y={1080} width={2120} height={80} fill="url(#teak)" stroke={INK} strokeWidth={5} />
        {['#c99a6a', '#b07a4e', '#d0a878', '#9a6a44'].map((c, i) => (
          <path key={i} d={`M-100 ${1140 + i * 120}${[...Array(8)].map((_, k) => `q130 ${(k % 2 ? 1 : -1) * 14} 260 0`).join('')}V${1290 + i * 120}H-100Z`} fill={c} stroke={INK} strokeWidth={3} />
        ))}
        <rect x={-100} y={1600} width={2120} height={900} fill="url(#magma)" />
        <Loops x={960} y={1950} w={1900} h={620} turn={(t - L(13)) * 0.2} n={3} />
        <Glow x={960} y={1700} r={500} c="#fff1a8" o={0.4} />
      </g>
      {dive > 0.6 && (
        <Note x={1860} y={1050}>
          not to scale
        </Note>
      )}
      {dive > 0.5 && (
        <Card t={t} a={still - 0.2} b={wd(13, 'Under', 2)} x={960} y={160} s={60} c="#7a2a10" bg="#fff4e0">
          still running
        </Card>
      )}
      {/* the right picture, the wrong engine */}
      {t < today && (
        <g opacity={1 - pr(t, today - 0.35, today)}>
          <g transform={`translate(740 250) scale(${0.8 * popIn(t, right - 0.2)}) rotate(-3)`}>
            <rect x={-200} y={-150} width={400} height={300} rx={20} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
            <rect x={-170} y={-120} width={340} height={200} rx={10} fill="#3fa9e0" />
            <MapSet poses={PANG} x={-10} y={-30} s={0.16} uid="k13" shadow={0} />
            <circle cx={170} cy={120} r={44} fill="#4fbf5a" stroke={NAVY} strokeWidth={5} />
            <path d="M150 120l14 16l26 -30" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />
          </g>
          <g transform={`translate(1130 250) scale(${0.8 * popIn(t, wrong - 0.2)}) rotate(3)`}>
            <rect x={-200} y={-150} width={400} height={300} rx={20} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
            <Orb t={t} x={-80} y={-10} r={70} strain={1} />
            <Orb t={t} x={90} y={-10} r={70} sun strain={1} />
          </g>
          <Cross t={t} a={wrong + 0.2} x={1260} y={340} s={44} />
          <Card t={t} a={right} x={740} y={430} s={42}>
            right picture
          </Card>
          <Card t={t} a={wrong} x={1130} y={430} s={42} c="#a02a1a" bg="#fff0ea">
            wrong engine
          </Card>
        </g>
      )}
      {gifts && (
        <g>
          <rect width={1920} height={1080} fill="#fffaf0" opacity={0.4 * fade(t, today - 0.2, eng - 0.2)} />
          <Gift x={960} y={1000} w={600} h={330} c={COBALT} label="plate tectonics" s={50} lid={pr(t, today, inside - 0.4) * (1 - pr(t, inside + 0.5, plate))} />
          {into < 1 && <Gift x={960} y={mix(420 + sn(t, 1.4) * 8, 820, into)} w={340} h={180} c={CORAL} label="continental drift" s={30} />}
          <Pop t={t} a={plate} x={960} y={200} s={90} c={GOLD}>
            plate tectonics
          </Pop>
        </g>
      )}
    </g>
  );
};

/* ======================= 14 ======================= */
/* Tanvi finishes the map. Then she slides Brazil away ... Since your last birthday, she says. */
const S14: React.FC<T> = ({t}) => {
  const fin = wd(14, 'finishes'),
    slides = wd(14, 'slides'),
    fing = wd(14, 'fingers'),
    dad = wd(14, 'Dadaji'),
    brow = wd(14, 'eyebrow'),
    since = wd(14, 'Since'),
    bday = wd(14, 'birthday');
  const top = t < dad - 0.1;
  const dadShot = !top && t < since - 0.15;
  const S = 0.9;
  const place = pr(t, fin - 0.3, fin + 0.4, eio);
  const gap = pr(t, slides, fing + 0.2, eio) * 34;
  const sa: Pose = [PANG.southAmerica[0], PANG.southAmerica[1] - gap / S, PANG.southAmerica[2] + (gap * 0.3) / S];
  const v = fly(t, [
    [L(14) - 0.4, 980, 560, 1.05],
    [fin + 0.4, 960, 560, 1.12],
    [slides, 860, 600, 1.45],
    [fing + 0.5, 820, 610, 1.6],
  ]);
  const poses = {...PANG, southAmerica: sa, madagascar: mixPose([20, 520, 300], PANG.madagascar, place)};
  const [, hx, hy] = sa;
  const dv = fly(t, [
    [dad - 0.2, 1400, 470, 1.55],
    [brow, 1400, 460, 1.6],
  ]);
  const ev = fly(t, [
    [since - 0.2, 760, 600, 1.35],
    [LE(14) + 2, 640, 600, 1.2],
    [LE(14) + 7, 600, 600, 1.12],
  ]);
  return (
    <g>
      <Paint />
      {top && (
        <g>
          <Rug v={v}>
            <SunStripe t={t} />
            <MapSet poses={poses} x={RUG[0]} y={RUG[1]} s={S} uid="z14" lift={{madagascar: 1 - place}} />
            <Hand x={RUG[0] + (PANG.madagascar[1] + 20) * S + mix(400, 0, place)} y={RUG[1] + PANG.madagascar[2] * S + 60 + mix(300, 0, place) + pr(t, fin + 0.6, slides - 0.2) * 900} a={-20} s={0.8} press={place} />
            {t > slides - 0.5 && <Hand x={RUG[0] + hx * S + 10} y={RUG[1] + hy * S + 40 + mix(500, 0, pr(t, slides - 0.5, slides))} a={20} s={0.8} point={1} flip />}
          </Rug>
          <Sun o={0.6} />
          <Card t={t} a={fing} x={980} y={180} s={58} r={-2}>
            two fingers: about 3 cm
          </Card>
        </g>
      )}
      {dadShot && (
        <g>
          <Place id="library" v={dv} d={1}>
            <Foot x={1450} y={1045} w={170} />
            <Dada t={t} id="stand" x={1450} y={1045} gh={570} lx={-0.6} ly={0.8} a={pr(t, brow - 0.2, brow + 0.2, back) * 2} />
            {t > brow - 0.1 && (
              <g opacity={fade(t, brow - 0.1, since, 0.2)} stroke={INK} strokeWidth={6} strokeLinecap="round">
                <path d="M1508 430l24 -20M1514 456l32 -6M1496 410l8 -28" />
              </g>
            )}
          </Place>
          <Sun />
        </g>
      )}
      {!top && !dadShot && (
        <g>
          <Place id="library" v={ev} d={1}>
            <Trophies t={t} empty={1} />
            <SideTable t={t} />
            <g transform={`translate(${RUG[0] + 80} 1000) scale(1 0.32)`}>
              <MapSet poses={{...PANG, southAmerica: [PANG.southAmerica[0], PANG.southAmerica[1] - 40, PANG.southAmerica[2] + 12]}} x={0} y={0} s={0.42} uid="e14" />
            </g>
            <Foot x={900} y={1045} w={150} />
            <Kid t={t} id="tanvi_think" x={900} y={1045} gh={570} mood={t > bday - 0.4 ? 'sly' : 'happy'} lx={0.6} seed={0.9} />
          </Place>
          <Sun />
          <Motes t={t} n={40} o={0.6} />
          <Recap
            t={t}
            a={LE(14) + 1.5}
            rows={[
              'Coasts, rocks, gold, fossils, tillite all match.',
              'Once one landmass, Pangaea; one ocean, Panthalassa.',
              'Wegener, 1912: continental drift, but no force.',
              'Convection currents in the mantle are the engine.',
              'Sea floor spreading: the Atlantic still widens.',
            ]}
          />
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'zoom', from: ['#ffffff', 1420, 930]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#ff7fb0', 760, 560]},
  {C: S4, from: ['#ffd23a', 960, 700]},
  {C: S5, from: ['#5cc2ab', 960, 800]},
  {C: S6, from: ['#bfe9ff', 960, 600]},
  {C: S7, k: 'zoom'},
  {C: S8, k: 'dis'},
  {C: S9, k: 'cut'},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#3fa9e0', 960, 300]},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#ffb04a', 960, 900]},
  {C: S14, k: 'zoom'},
];
