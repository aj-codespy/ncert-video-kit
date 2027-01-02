// "How Did a Pinch of Salt Shake an Empire?"  One scene per line of script.txt.
import React from 'react';
import {Coin, GOLD, fontFamily, Glow, INDIA, L, LE, Layer, Motes, Pic, Place, Point, Poof, Pop, Rays, Recap, Shimmer, Spark, Sparks, Tag, Txt, back, cl, ei, eio, eo, fly, held, kf, knock, mapXY, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Balance,
  Cube,
  Bars,
  Branch,
  Cellar,
  Cuffs,
  Curtain,
  Dot,
  Fire,
  GoldBar,
  Heap,
  INK,
  Leaves,
  Letter,
  MarbleHand,
  Paint,
  Pan,
  Paper,
  Person,
  Plate,
  Pot,
  RoadCrowd,
  Rope,
  SafeInside,
  Scroll,
  Seal,
  Shaker,
  SilverBox,
  Stamp,
  Statue,
  Steam,
  Stick,
  Strider,
  Train,
  atPx,
  lin,
  popIn,
} from './cast';

type T = {t: number};
const P0 = (v: View, x: number, y: number) => proj(v, x, y);

/* a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#fff2c8'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 6} />}
    </g>
  );
/* warm light that keeps the evening rooms bright */
const Warm: React.FC<{o?: number; c?: string}> = ({o = 0.16, c = '#ffe2b0'}) => <rect width={1920} height={1080} fill={c} opacity={o} style={{mixBlendMode: 'screen'}} />;
/* a sun-shaft of light from the upper side */
const Shafts: React.FC<{t: number; x: number; o?: number; c?: string; n?: number; dir?: number}> = ({t, x, o = 0.12, c = '#fff1c8', n = 3, dir = 1}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {[...Array(n)].map((_, i) => {
      const X = x + i * 260 * dir + sn(t, 8, i * 0.3) * 40;
      return <polygon key={i} points={`${X},-40 ${X + 140 * dir},-40 ${X + 520 * dir},1120 ${X + 220 * dir},1120`} fill={c} opacity={o * (0.7 + 0.3 * sn(t, 4, i * 0.37))} />;
    })}
  </g>
);

/* ======================= 0  It is only a pinch of salt ... lock up salt? ======================= */
const N0 = {x: 400, y: 1010, s: 0.527};
const S0: React.FC<T> = ({t}) => {
  const pinch = wd(0, 'pinch'),
    safe = wd(0, 'safe'),
    silver = wd(0, 'silver'),
    gold = wd(0, 'gold'),
    lock = wd(0, 'lock'),
    salt2 = wd(0, 'salt', 2);
  const v = fly(t, [
    [0, 560, 470, 1.58],
    [2.7, 545, 470, 1.6],
    [4.4, 760, 520, 1.16],
    [6.4, 750, 510, 1.18],
  ]);
  const [bx, by] = atPx('naina_box', N0.x, N0.y, N0.s, 205, 452);
  const iris = pr(t, safe + 0.75, safe + 1.4, eio),
    [ix, iy] = P0(v, 30, 470);
  const cv = fly(t, [
    [safe + 0.75, 960, 560, 1.12],
    [silver + 0.6, 1000, 560, 1.06],
    [lock - 0.3, 1060, 560, 1.12],
    [LE(0) + 0.8, 1080, 560, 1.32],
  ]);
  const land = pr(t, silver - 0.2, silver + 0.45, eo),
    door = pr(t, lock - 0.25, lock + 0.2, ei) * 0.8,
    sulk = t > gold + 0.45 ? 1 : 0;
  const lid = t < pinch ? 0 : pr(t, pinch, pinch + 0.6, back);
  return (
    <g>
      <Paint />
      {iris < 1 && (
        <g>
          <Place id="home" v={v} d={1}>
            <Glow x={448} y={638} r={260} c="#ffd27a" o={0.7 + 0.05 * sn(t, 2)} />
            <Glow x={1722} y={585} r={240} c="#ffd27a" o={0.65} />
            <Glow x={8} y={550} r={340} c="#fff0b8" o={pr(t, safe - 0.3, safe + 0.3)} />
            <Rays x={10} y={470} n={12} r={700} c="#fff3c4" o={0.35 * pr(t, safe - 0.3, safe + 0.4)} a={t * 4} />
            <GoldBar x={14} y={455} w={34} />
            <GoldBar x={14} y={505} w={34} />
            <Sparks t={t} n={4} x={-20} y={430} w={50} h={90} r={14} c="#fff6c0" />
          </Place>
          <Warm o={0.14} />
          <Layer v={v}>
            <clipPath id="tbl0">
              <rect x={-200} y={-400} width={2400} height={1293} />
            </clipPath>
            <g clipPath="url(#tbl0)">
              <Person t={t} id="naina_box" x={N0.x} y={N0.y} s={N0.s} mood={t > pinch + 0.6 && t < safe - 0.4 ? 'happy2' : t > lock - 1 ? 'sly' : 'calm'} lx={t > 3.6 ? -0.9 : 0} ly={t > 3.6 ? 0 : 0.9} seed={0.3} />
            </g>
            <SilverBox t={t} x={bx} y={by} w={60} lid={t < safe - 1 ? lid : lid * (1 - pr(t, safe - 1, safe - 0.4))} glow={lid * 0.8} />
            {t > pinch && t < safe && <Sparks t={t} n={6} x={bx - 50} y={by - 90} w={100} h={70} r={9} c="#ffffff" />}
          </Layer>
          <Motes t={t} n={34} c="#ffe8b0" o={0.55} r={3.4} />
        </g>
      )}
      <Iris id="i0" x={ix} y={iy} p={iris}>
        <g transform={`translate(960 540) scale(${cv.z}) translate(${-cv.cx} ${-cv.cy})`}>
          <SafeInside t={t} glint={t > gold - 0.1 ? 1 : 0.3} sulk={sulk} />
          <SilverBox t={t} x={1080} y={mix(-260, 692, land)} w={360} lid={0} glow={0.5 + 0.3 * land} lock={popIn(t, lock + 0.1)} a={(1 - land) * -8} />
          {land > 0.95 && t < silver + 0.8 && <Poof t={t} a={silver + 0.42} x={1080} y={700} r={160} c="#ffffff" />}
          {/* the steel door swings shut and stops: light leaks through */}
          {door > 0 && (
            <g transform={`translate(-120 0) scale(${door} 1)`} strokeLinejoin="round">
              <rect x={0} y={-200} width={1400} height={1500} fill="url(#pSteelWall)" stroke={INK} strokeWidth={8 / Math.max(door, 0.2)} />
              <rect x={60} y={-140} width={1280} height={1380} rx={30} fill="url(#pIron)" stroke="#5a6676" strokeWidth={6} opacity={0.55} />
              <rect x={1330} y={-200} width={70} height={1500} fill="#eef2f6" stroke={INK} strokeWidth={5} />
              {[...Array(6)].map((_, i) => (
                <circle key={i} cx={1365} cy={-60 + i * 230} r={16} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
              ))}
              <circle cx={1000} cy={520} r={130} fill="url(#pSilver)" stroke={INK} strokeWidth={6} />
              <g transform={`rotate(${t * 90} 1000 520)`}>
                {[...Array(12)].map((_, i) => (
                  <rect key={i} x={996} y={400} width={8} height={30} fill={INK} transform={`rotate(${i * 30} 1000 520)`} />
                ))}
              </g>
              <rect x={1180} y={420} width={60} height={200} rx={20} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
            </g>
          )}
          {door > 0.5 && <Glow x={1060} y={560} r={420} c="#fff6d8" o={0.6} />}
        </g>
        <Motes t={t} n={24} c="#ffffff" o={0.5} r={3} />
        <Pop t={t} a={salt2 - 0.05} x={1500} y={250} s={120} c={GOLD} r={-5}>
          salt?
        </Pop>
      </Iris>
    </g>
  );
};

/* ======================= 1  Her great-grandmother made it, in 1930 ... sent to jail. ======================= */
const K1 = {x: 270, y: 548, s: 0.34};
const S1: React.FC<T> = ({t}) => {
  const y30 = wd(1, '1930'),
    name = wd(1, 'Kamala'),
    eleven = wd(1, 'eleven'),
    pinch = wd(1, 'pinch'),
    salt = wd(1, 'salt'),
    jail = wd(1, 'jail');
  const v0 = fly(t, [
    [L(1) - 0.5, 980, 560, 1.03],
    [y30 + 1, 1060, 470, 1.4],
    [name - 0.1, 640, 380, 1.38],
    [eleven + 0.5, 620, 390, 1.4],
    [pinch, 700, 410, 1.24],
    [LE(1) + 0.8, 720, 420, 1.28],
  ]);
  const v = knock(v0, t, jail + 0.05, 18);
  const ko = pr(t, name - 0.3, name + 0.3),
    run = Math.abs(Math.sin(t * 7)) * 8,
    down = pr(t, jail - 0.25, jail + 0.05, ei),
    scroll = pr(t, salt - 0.2, salt + 0.6, eo),
    [fx, fy] = atPx('kamala_run', K1.x, K1.y, K1.s, 868, 365);
  const [tx, ty] = P0(v, 270, 610);
  return (
    <g>
      <Paint />
      <Place id="saltland" v={v} d={1}>
        {[...Array(14)].map((_, i) => (
          <Spark key={i} x={[230, 380, 520, 600, 860, 1010, 1180, 1300, 1420, 1560, 1700, 300, 760, 1240][i]} y={[200, 420, 330, 640, 430, 300, 260, 500, 180, 340, 620, 700, 820, 760][i]} r={16 + 14 * Math.abs(sn(t, 1.6 + rnd(i), rnd(i * 3)))} c="#ffffff" />
        ))}
        <Glow x={1000} y={250} r={700} c="#fff4e6" o={0.5} />
      </Place>
      <Layer v={v}>
        {/* Kamala, inside the big crystal */}
        <g opacity={ko}>
          <Glow x={K1.x} y={K1.y - 200} r={330} c="#fff3e8" o={0.7} />
          <Person t={t} id="kamala_run" x={K1.x + sn(t, 3) * 4} y={K1.y - run} s={K1.s} mood={t > jail ? 'shock' : 'happy2'} lx={0.6} seed={0.7} />
          <polygon points="100,90 260,60 446,90 446,250 100,320" fill="#ffffff" opacity={0.16} />
          <polygon points="100,420 446,330 446,560 100,560" fill="#e6f4ff" opacity={0.14} />
          <path d="M120 110L240 90" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
          {t > pinch && <Glow x={fx} y={fy} r={60} c="#ffffff" o={pr(t, pinch, pinch + 0.3) * (0.7 + 0.3 * sn(t, 0.6))} />}
          {t > pinch && <Spark x={fx + 4} y={fy - 10} r={18 * pr(t, pinch, pinch + 0.3, back)} c="#ffffff" />}
        </g>
        {ko > 0 && t < name + 0.6 && <Sparks t={t} n={12} x={80} y={80} w={380} h={480} r={20} c="#ffffff" />}
        {/* the law falls in front of the crystal */}
        {scroll > 0 && <Scroll t={t} x={860} y={mix(-500, 170, scroll)} w={300} open={pr(t, salt + 0.3, salt + 0.9, eo)} />}
        <Bars x={272} y={40} w={430} h={560} down={down} />
        {down >= 1 && <Poof t={t} a={jail + 0.05} x={272} y={630} r={150} n={9} c="#f4f8ff" />}
      </Layer>
      <Motes t={t} n={40} c="#ffffff" o={0.7} r={3.6} vx={-20} vy={-6} />
      {/* crystals fly past: we are diving into one grain */}
      {t < name + 0.5 &&
        [...Array(9)].map((_, i) => {
          const q = ((t - L(1) + 0.4) * 0.38 + rnd(i * 3)) % 1,
            k = 0.2 + q * q * 3.2,
            ang = rnd(i * 7) * Math.PI * 2;
          return <Cube key={i} x={960 + Math.cos(ang) * (120 + q * 1100)} y={480 + Math.sin(ang) * (80 + q * 650)} r={34 * k} a={rnd(i) * 60 + t * 30 * (rnd(i * 2) - 0.5)} o={Math.min(1, q * 4) * (1 - pr(t, name - 0.2, name + 0.5))} />;
        })}
      <Pop t={t} a={y30 - 0.05} b={name - 0.4} x={960} y={250} s={170} c="#ffffff" edge="#2f6f9e">
        1930
      </Pop>
      <Tag t={t} a={eleven - 0.1} b={jail - 0.5} x={tx} y={ty} s={38} c="#c2185b">
        Kamala, 11
      </Tag>
    </g>
  );
};

/* ======================= 2  Because under British rule, salt belonged to the government ... every grain. ======================= */
const FENCE: [number, number][] = [
  [1585, 800],
  [1690, 835],
  [1800, 848],
  [1910, 830],
];
const CRUST: [number, number, number][] = [
  [620, 880, 70],
  [770, 935, 95],
  [1080, 900, 60],
  [1480, 965, 110],
  [320, 1020, 80],
  [1240, 1015, 70],
  [930, 1050, 60],
];
const S2: React.FC<T> = ({t}) => {
  const brit = wd(2, 'British'),
    gov = wd(2, 'government'),
    sea = wd(2, 'sea'),
    dry = wd(2, 'dry'),
    sand = wd(2, 'sand'),
    made = wd(2, 'made'),
    law = wd(2, 'law'),
    buy = wd(2, 'buy'),
    tax = wd(2, 'tax'),
    grain = wd(2, 'grain');
  const v0 = fly(t, [
    [L(2) - 0.5, 1320, 600, 1.48],
    [gov, 1350, 625, 1.52],
    [gov + 0.9, 1340, 620, 1.5],
    [sea + 0.4, 960, 560, 1.04],
    [sand + 0.2, 990, 580, 1.06],
    [made, 1080, 700, 1.3],
    [law + 0.4, 1100, 705, 1.33],
    [buy, 980, 640, 1.3],
    [LE(2) + 0.8, 990, 650, 1.36],
  ]);
  const v = knock(knock(v0, t, gov + 0.02, 16), t, buy + 0.05, 10);
  const sy = kf(t, [
    [gov - 1.1, -420],
    [gov, 670],
    [gov + 0.25, 670],
    [gov + 1.0, -300],
  ]);
  const kx = mix(-260, 1180, pr(t, sea - 0.4, sand - 0.1, (x) => x)) + 260 * pr(t, buy - 0.9, buy - 0.1),
    running = (t > sea - 0.4 && t < sand - 0.1) || (t > buy - 0.9 && t < buy - 0.1),
    crust = pr(t, dry - 0.3, sand + 0.2),
    bal = pr(t, buy - 0.6, buy, back),
    nCoins = t < buy ? 0 : Math.min(15, Math.floor((t - buy) / 0.2) + 1),
    tilt = Math.min(22, nCoins * 2.4) * bal,
    scroll = pr(t, made - 0.1, made + 0.5, eo) * (1 - pr(t, buy - 0.7, buy - 0.3));
  return (
    <g>
      <Paint />
      <Place id="shore" v={v} d={1}>
        <Glow x={1480} y={330} r={600} c="#fff4d0" o={0.5 + 0.3 * crust} />
        <Shimmer t={t} y0={520} y1={760} x0={0} x1={1300} n={60} c="#ffffff" o={0.45} />
        {CRUST.map(([x, y, r], i) => {
          const g = cl(crust * 1.4 - i * 0.06);
          return g > 0 ? (
            <g key={i} opacity={0.75}>
              {[...Array(7)].map((_, j) => (
                <ellipse key={j} cx={x + (rnd(i * 9 + j) - 0.5) * r * 1.6} cy={y + (rnd(i * 5 + j * 3) - 0.5) * r * 0.35} rx={r * (0.25 + 0.3 * rnd(j + i)) * g} ry={r * 0.08 * g} fill={j % 2 ? '#ffffff' : '#eef8ff'} />
              ))}
              <Spark x={x} y={y - 4} r={10 * g * Math.abs(sn(t, 1.3, i * 0.2))} c="#ffffff" />
            </g>
          ) : null;
        })}
        {t > gov && <Seal x={1765} y={712} r={46} label="GOVT" c="#2c3a5c" o={0.85} />}
        <Rope t={t} pts={FENCE} up={FENCE.map((_, i) => popIn(t, brit + i * 0.2))} />
        <Heap x={1385} y={612} w={90} t={t} seed={2} />
      </Place>
      <Layer v={v}>
        <Stamp x={1765} y={sy} s={0.9} />
        {t > gov - 0.05 && t < gov + 0.9 && <Poof t={t} a={gov} x={1765} y={720} r={110} n={9} c="#fff8ec" />}
        {t > sea - 0.4 && (
          <Person t={t} id="kamala_run" x={kx} y={990 - (running ? Math.abs(Math.sin(t * 8)) * 16 : 0)} s={0.32} a={running ? -3 : sn(t, 2) * 1.2} mood={t > law ? 'shock' : t > made ? 'worry' : 'happy2'} lx={0.8} seed={0.7} />
        )}
        {t > made - 0.2 && t < buy - 0.3 && (
          <g opacity={1 - pr(t, buy - 0.7, buy - 0.3)}>
            <Pot x={1345} y={1012} w={70} />
            <Steam t={t} x={1345} y={952} n={3} h={160} w={22} o={0.8 * (1 - pr(t, law, law + 0.3))} />
            <g transform={`translate(1345 966) scale(${popIn(t, law + 0.05)})`}>
              <circle r={44} fill="#e5484d" stroke="#ffffff" strokeWidth={6} />
              <path d="M-18 -18L18 18M18 -18L-18 18" stroke="#fff" strokeWidth={11} strokeLinecap="round" />
            </g>
          </g>
        )}
        {scroll > 0 && <Scroll t={t} x={1460} y={mix(-600, 470, scroll)} w={260} open={pr(t, made + 0.4, law, eo)} />}
        {/* the merchant's balance: a pinch on one side, the tax on the other */}
        {bal > 0 && (
          <g transform={`translate(0 ${(1 - bal) * -900})`}>
            <Balance
              x={700}
              y={420}
              s={0.95}
              tilt={tilt}
              left={<Heap x={0} y={-6} w={70} t={t} seed={5} />}
              right={
                <g>
                  {[...Array(nCoins)].map((_, i) => {
                    const a = buy + i * 0.2,
                      q = pr(t, a, a + 0.18, ei);
                    return <Coin key={i} x={(rnd(i) - 0.5) * 60} y={mix(-700, -10 - i * 11, q)} r={36} a={(rnd(i * 3) - 0.5) * 20} />;
                  })}
                </g>
              }
            />
          </g>
        )}
      </Layer>
      <Motes t={t} n={30} c="#fff3e0" o={0.5} r={3} vx={10} vy={-4} />
      {t > tax - 0.1 && (() => {
        const g = (tilt * Math.PI) / 180,
          [px, py] = P0(v, 700 + Math.cos(g) * 285, 420 + Math.sin(g) * 285 + 120);
        return (
          <Point t={t} a={tax - 0.1} b={LE(2) + 1} x={px + 60} y={py} dx={230} dy={-90} s={46}>
            tax
          </Point>
        );
      })()}
      {t > grain && (() => {
        const g = (tilt * Math.PI) / 180,
          [px, py] = P0(v, 700 - Math.cos(g) * 285, 420 - Math.sin(g) * 285);
        return (
          <Pop t={t} a={grain} x={px} y={py - 70} s={44} c="#ffffff" edge="#2c3a5c">
            1 pinch
          </Pop>
        );
      })()}
    </g>
  );
};

/* ======================= 3  Mahatma Gandhi wanted something ... people laughed. ======================= */
const CITIES: [number, number][] = [
  [72.6, 23.0],
  [77.2, 28.6],
  [88.4, 22.6],
  [80.3, 13.1],
  [72.9, 19.1],
  [76.9, 8.5],
  [74.8, 34.1],
  [91.7, 26.1],
  [85.1, 25.6],
  [78.5, 17.4],
  [75.8, 26.9],
  [81.6, 21.3],
];
const IX = 1000 - 420 * 0.62,
  IY = 175 - 55 * 0.62,
  IK = 0.62;
const S3: React.FC<T> = ({t}) => {
  const whole = wd(3, 'whole'),
    tog = wd(3, 'together'),
    land = wd(3, 'Land'),
    elec = wd(3, 'Elections'),
    fac = wd(3, 'Factories'),
    chose = wd(3, 'chose'),
    salt = wd(3, 'salt'),
    laughed = wd(3, 'laughed');
  const drops = [land, elec, fac];
  let v = fly(t, [
    [L(3) - 0.5, 960, 600, 1.04],
    [tog + 0.6, 1000, 610, 1.18],
    [land - 0.4, 960, 580, 1.03],
    [chose, 960, 590, 1.04],
    [salt + 0.3, 1090, 690, 1.28],
    [LE(3) + 0.8, 1060, 680, 1.24],
  ]);
  drops.forEach((d) => (v = knock(v, t, d, 14)));
  const S = [
    {k: 'land' as const, x: 330, y: 1010, s: 1.0},
    {k: 'vote' as const, x: 1600, y: 1010, s: 1.0},
    {k: 'mill' as const, x: 690, y: 1070, s: 0.92},
  ];
  const shx = mix(-160, 1190, pr(t, chose - 0.9, salt + 0.2, lin)),
    walking = t > chose - 0.9 && t < salt + 0.2;
  return (
    <g>
      <Paint />
      <Place id="ashram" v={v} d={1}>
        <Glow x={1500} y={260} r={700} c="#fff0e0" o={0.55} />
      </Place>
      <Shafts t={t} x={1150} o={0.1} dir={-1} />
      <Layer v={v}>
        {/* the whole country, tied together: a map of lights in the dawn sky */}
        {t > L(3) + 0.3 && t < land && (
          <g opacity={pr(t, L(3) + 0.3, whole - 0.3) * (1 - pr(t, land - 0.7, land - 0.2))}>
            <g transform={`translate(${IX} ${IY}) scale(${IK})`}>
              <path d={INDIA} fill="#fff6e6" fillOpacity={0.4} stroke="#ffffff" strokeWidth={3 / IK} strokeLinejoin="round" />
            </g>
            {CITIES.map(([lon, lat], i) => {
              const [mx0, my0] = mapXY(lon, lat),
                X = IX + mx0 * IK,
                Y = IY + my0 * IK,
                th = pr(t, tog - 0.5 + i * 0.05, tog + 0.4 + i * 0.05),
                [cx, cy] = [IX + 331 * IK, IY + 360 * IK];
              return (
                <g key={i}>
                  {th > 0 && <path d={`M${X} ${Y}Q${(X + cx) / 2} ${(Y + cy) / 2 - 30} ${mix(X, cx, th)} ${mix(Y, cy, th)}`} stroke={['#ffb020', '#e05a7a', '#3aa9b4', '#ffffff'][i % 4]} strokeWidth={5} fill="none" strokeLinecap="round" />}
                  <circle cx={X} cy={Y} r={9 * popIn(t, whole - 0.3 + i * 0.06)} fill="#fff6c0" stroke={INK} strokeWidth={2.5} />
                </g>
              );
            })}
            <Glow x={IX + 331 * IK} y={IY + 360 * IK} r={130} c="#ffe9a0" o={pr(t, tog + 0.2, tog + 0.7)} />
          </g>
        )}
        <Person t={t} id="walker_back" x={1000} y={930} s={0.28} a={sn(t, 4) * 0.6} />
        {S.map((q, i) => {
          const d = drops[i],
            y = q.y - (1 - pr(t, d - 0.45, d, ei)) * 1300;
          return t > d - 0.45 ? (
            <g key={q.k}>
              <Statue t={t} kind={q.k} x={q.x} y={y} s={q.s} laugh={pr(t, laughed - 0.2, laughed + 0.2)} seed={i} />
              <Poof t={t} a={d} x={q.x} y={q.y} r={190} c="#f6e8d6" />
            </g>
          ) : null;
        })}
        {t > chose - 0.9 && <Glow x={shx} y={960} r={220} c="#fff6d8" o={pr(t, salt - 0.2, salt + 0.2)} />}
        {t > chose - 0.9 && <Shaker t={t} x={shx} y={1045} s={0.8} walk={walking ? 1 : 0} mood={t > laughed ? 'worry' : t > salt ? 'proud' : 'calm'} />}
        {t > laughed &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const q = (t - laughed + i * 0.25) % 1.5,
              X = [330, 690, 1600][i % 3] + (i > 2 ? 90 : -90);
            return (
              <text key={i} x={X + q * 30} y={560 - q * 160 - (i % 3 === 1 ? -40 : 60)} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill="#fff6e6" stroke="#6b4a2a" strokeWidth={10} paintOrder="stroke" opacity={Math.sin((q / 1.5) * Math.PI)}>
                HA
              </text>
            );
          })}
      </Layer>
      <Motes t={t} n={30} c="#fff2d8" o={0.6} r={3.4} />
    </g>
  );
};

/* ======================= 4  But who does not eat salt? ... everybody could taste. ======================= */
const RING = 12;
const STEPS: [number, number, number][] = [
  [200, 985, 1],
  [430, 1010, 0],
  [640, 960, 2],
  [880, 1020, 5],
  [1110, 970, 3],
  [1350, 1015, 4],
  [1580, 975, 1],
  [1790, 1010, 0],
];
const S4: React.FC<T> = ({t}) => {
  const rich = wd(4, 'Rich'),
    poor = wd(4, 'poor'),
    harder = wd(4, 'harder'),
    sun = wd(4, 'sun'),
    needed = wd(4, 'needed'),
    one = wd(4, 'one'),
    unfair = wd(4, 'unfair'),
    every = wd(4, 'everybody'),
    taste = wd(4, 'taste');
  const ringOn = t < harder - 0.4,
    streetOn = t > harder - 0.6 && t < one - 0.2,
    endOn = t > one - 0.4;
  const v = fly(t, [
    [L(4) - 0.5, 960, 560, 1.05],
    [harder - 0.5, 960, 600, 1.1],
    [harder, 900, 520, 1.12],
    [needed + 0.5, 880, 560, 1.18],
    [one - 0.2, 720, 700, 1.24],
    [taste - 1.2, 1220, 700, 1.24],
    [LE(4) + 0.8, 1200, 690, 1.2],
  ]);
  const ang = kf(t, [
    [L(4), -120],
    [rich, 90],
    [poor, -120 + 0],
    [harder - 0.4, -420],
  ]);
  const plates = [...Array(RING)].map((_, i) => {
    const g = ((ang + i * 30) * Math.PI) / 180;
    return {i, x: 960 + Math.cos(g) * 590, y: 885 + Math.sin(g) * 128, k: 0.72 + 0.36 * (Math.sin(g) + 1) / 2, front: Math.sin(g)};
  });
  plates.sort((a, b) => a.y - b.y);
  const heat = pr(t, harder, sun + 0.3),
    mx = 900 + (t - harder) * 6,
    myk = pr(t, harder - 0.6, one, lin);
  return (
    <g>
      <Paint />
      <Place id="village" v={v} d={1}>
        <Glow x={1080} y={220} r={560 + heat * 200} c={heat > 0.3 && streetOn ? '#fff0a0' : '#fff6e0'} o={0.6} />
      </Place>
      <Shafts t={t} x={1350} o={0.12} dir={1} />
      {ringOn && (
        <Layer v={v}>
          <ellipse cx={960} cy={930} rx={700} ry={175} fill="#3a2418" opacity={0.2} />
          <ellipse cx={960} cy={905} rx={690} ry={165} fill="url(#pWood)" stroke={INK} strokeWidth={6} />
          <ellipse cx={960} cy={890} rx={670} ry={152} fill="#e8b878" stroke={INK} strokeWidth={4} />
          <ellipse cx={960} cy={890} rx={560} ry={120} fill="none" stroke="#c88a4a" strokeWidth={4} strokeDasharray="30 20" strokeDashoffset={-ang * 6} />
          {plates.map(({i, x, y, k, front}) => (
            <g key={i}>
              {front > 0.97 && <Glow x={x} y={y - 30} r={140} c="#fff6d0" o={0.9} />}
              <Plate kind={i % 6} x={x} y={y} w={190 * k} />
              {front > 0.6 && <Spark x={x + 10} y={y - 30 * k} r={14 * Math.abs(sn(t, 0.7, i * 0.2))} c="#ffffff" />}
            </g>
          ))}
          {/* the pinch falls from the shaker into whatever passes under it */}
          <Shaker t={t} x={960 + sn(t, 0.25) * 10} y={560} s={1.5} tip={165} legs={false} mood="calm" />
          {[...Array(14)].map((_, i) => {
            const q = (t * 1.6 + i / 14) % 1;
            return <rect key={i} x={960 + (rnd(i) - 0.5) * 30 + sn(t, 0.25) * 10} y={730 + q * 270} width={9} height={9} fill="#ffffff" stroke="#9cb8cc" strokeWidth={1.5} transform={`rotate(${q * 200} ${960} ${730 + q * 270})`} opacity={1 - q * 0.4} />;
          })}
        </Layer>
      )}
      {streetOn && (
        <Layer v={v}>
          {/* the sun works harder, and so does he */}
          <g transform={`translate(1330 ${250 - heat * 30})`}>
            <Rays x={0} y={0} n={16} r={260 + heat * 160} c="#ffe36a" o={0.5 + heat * 0.3} a={t * 12} />
            <circle r={110} fill={heat > 0.5 ? '#ffc23a' : '#ffe36a'} stroke="#e08a1a" strokeWidth={6} />
            {[-1, 1].map((d) => (
              <path key={d} d={`M${d * 36 - 14} -10q14 ${heat > 0.5 ? -12 : 10} 28 0`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
            ))}
            <path d={heat > 0.5 ? 'M-26 34q26 -12 52 0' : 'M-26 28q26 22 52 0'} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>
          <Strider t={t} id="marcher_a" x={mx} y={mix(1250, 900, myk)} s={mix(0.6, 0.36, myk)} pace={1.4} seed={3} />
          {t > sun &&
            [...Array(10)].map((_, i) => {
              const q = ((t - sun) * 0.9 + i / 10) % 1,
                hx = mx + (rnd(i) - 0.5) * 120,
                hy = mix(1250, 900, myk) - mix(0.6, 0.36, myk) * 1150;
              return (
                <g key={i} opacity={Math.sin(q * Math.PI)}>
                  <path transform={`translate(${hx + (rnd(i * 2) - 0.5) * 300 * q} ${hy - 80 * q + 160 * q * q}) scale(${20})`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#bfe6ff" stroke="#5a8aaa" strokeWidth={0.12} />
                  {q > 0.4 && <rect x={hx + (rnd(i * 2) - 0.5) * 300 * q - 9} y={hy - 80 * q + 160 * q * q - 50} width={18} height={18} fill="#ffffff" stroke="#9cb8cc" strokeWidth={2} transform={`rotate(${q * 90} ${hx + (rnd(i * 2) - 0.5) * 300 * q} ${hy - 80 * q + 160 * q * q - 41})`} />}
                </g>
              );
            })}
        </Layer>
      )}
      {endOn && (
        <Layer v={v}>
          {STEPS.map(([x, y, k], i) => {
            const a = unfair - 0.2 + i * 0.16;
            return (
              <g key={i}>
                <Glow x={x} y={y - 30} r={120} c="#fff6d0" o={pr(t, every, every + 0.4) * 0.9} />
                <Plate kind={k} x={x} y={y} w={200} />
                <Spark x={x} y={y - 40} r={14 * Math.abs(sn(t, 0.8, i * 0.3))} c="#ffffff" />
                {t > a && <Seal x={x + 20} y={y - 120 - 30 * (1 - popIn(t, a))} r={44} label="TAX" c="#c2185b" o={cl(popIn(t, a))} a={-12 + i * 3} />}
              </g>
            );
          })}
          <Shaker t={t} x={mix(560, 1240, pr(t, one - 0.3, taste - 0.4))} y={1060} s={0.8} walk={t < taste - 0.4 ? 1 : 0} mood={t > taste ? 'wink' : 'calm'} />
        </Layer>
      )}
      <Motes t={t} n={30} c="#fff2d0" o={0.6} r={3.4} />
    </g>
  );
};

/* ======================= 5  First, he wrote to the Viceroy ... began to walk. ======================= */
const MANSION_CURTAIN = (t: number) => <Curtain t={t} x0={700} x1={1215} y0={150} y1={826} />;
const S5: React.FC<T> = ({t}) => {
  const vic = wd(5, 'Viceroy'),
    pol = wd(5, 'politely'),
    not = wd(5, 'not'),
    march = wd(5, 'March'),
    old = wd(5, 'old'),
    picked = wd(5, 'picked'),
    began = wd(5, 'began');
  const v = fly(t, [
    [L(5) - 0.5, 860, 650, 1.22],
    [pol, 940, 690, 1.32],
    [not - 0.4, 960, 700, 1.3],
    [not + 0.5, 960, 560, 1.05],
    [LE(5) + 1, 960, 560, 1.05],
  ]);
  const lx = kf(t, [
    [L(5) - 0.3, -300],
    [vic, 960],
    [not, 960],
    [not + 0.55, -500],
  ]);
  const open = pr(t, pol - 0.2, pol + 0.4, back) * (1 - pr(t, not - 0.5, not - 0.1)),
    cold = pr(t, not - 0.3, not + 0.6),
    sw = pr(t, march - 0.6, march, eio);
  // the ashram
  const av = fly(t, [
    [march - 0.6, 430, 640, 1.42],
    [picked + 0.2, 430, 600, 1.42],
    [began - 0.4, 820, 600, 1.12],
    [LE(5) + 1, 900, 600, 1.08],
  ]);
  const st = pr(t, picked, picked + 0.5, ei),
    wk = pr(t, began - 0.2, LE(5) + 1.0, lin),
    wx = mix(560, 1080, wk),
    wy = mix(1030, 700, wk),
    ws = mix(0.4, 0.17, wk);
  return (
    <g>
      <Paint />
      {sw < 1 && (
        <g transform={`translate(${sw * 1920} 0)`}>
          <Place id="mansion" v={v} d={1}>
            {MANSION_CURTAIN(t)}
            <Glow x={930} y={520} r={240} c="#ffe08a" o={0.5 * (1 - cold)} />
          </Place>
          <Warm o={0.1 * (1 - cold)} />
          <rect width={1920} height={1080} fill="#d8ecff" opacity={0.22 * cold} style={{mixBlendMode: 'screen'}} />
          <Layer v={v}>
            <Letter x={lx} y={925} s={0.85} a={sn(t, 3) * 2 + (t > not ? -8 : 0)} open={open} />
          </Layer>
          <Motes t={t} n={26} c={cold > 0.5 ? '#e8f4ff' : '#fff0d0'} o={0.5} r={3} />
        </g>
      )}
      {sw > 0 && (
        <g transform={`translate(${(sw - 1) * 1920} 0)`}>
          <Place id="ashram" v={av} d={1}>
            <Glow x={1500} y={260} r={700} c="#fff0e0" o={0.55} />
          </Place>
          <Shafts t={t} x={1150} o={0.1} dir={-1} />
          <Layer v={av}>
            {/* the bamboo stick waits by the door; then it is lifted */}
            <Stick x={mix(372, 400, st)} y={mix(860, -60, st)} l={380} a={mix(-6, 0, st)} />
            {t > began - 0.3 && (
              <g>
                {[...Array(10)].map((_, i) => {
                  const q = i / 10;
                  return q < wk - 0.04 ? <ellipse key={i} cx={mix(560, 1080, q) + (i % 2 ? 12 : -12) * mix(1, 0.4, q)} cy={mix(1030, 700, q)} rx={14 * mix(1, 0.4, q)} ry={6 * mix(1, 0.4, q)} fill="#b58a5a" opacity={0.6} /> : null;
                })}
                <Strider t={t} id="walker_back" x={wx} y={wy} s={ws} pace={1.5} go={pr(t, began - 0.2, began + 0.2)} seed={1} o={pr(t, began - 0.3, began)} />
              </g>
            )}
          </Layer>
          <Motes t={t} n={26} c="#fff2d8" o={0.55} r={3.2} />
          <Pop t={t} a={march - 0.05} b={began - 0.2} x={1380} y={230} s={110} c="#ffffff" edge="#b0402a">
            March 1930
          </Pop>
        </g>
      )}
      {sw > 0 && sw < 1 && <rect x={sw * 1920 - 30} y={0} width={60} height={1080} fill="#fff6e0" opacity={0.8} />}
      {t < old && null}
    </g>
  );
};

/* ======================= 6  Seventy-eight people walked with him ... twenty-four days. ======================= */
const ROUTE: [number, number][] = [
  [72.58, 23.06],
  [72.62, 22.9],
  [72.86, 22.69],
  [72.95, 22.56],
  [72.9, 22.4],
  [72.88, 22.15],
  [72.98, 21.75],
  [72.95, 21.45],
  [72.83, 21.17],
  [72.92, 20.95],
  [72.8, 20.89],
];
const MAP = {x: 470, y: 150, k: 7.2, lon0: 68.0, lat0: 24.8};
const mxy = (lon: number, lat: number): [number, number] => {
  const [a, b] = mapXY(lon, lat),
    [a0, b0] = mapXY(MAP.lon0, MAP.lat0);
  return [MAP.x + (a - a0) * MAP.k, MAP.y + (b - b0) * MAP.k];
};
const routeAt = (u: number): [number, number] => {
  const pts = ROUTE.map(([a, b]) => mxy(a, b)),
    seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])),
    tot = seg.reduce((a, b) => a + b, 0);
  let d = cl(u) * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) return [mix(pts[i][0], pts[i + 1][0], d / seg[i]), mix(pts[i][1], pts[i + 1][1], d / seg[i])];
    d -= seg[i];
  }
  return pts[pts.length - 1];
};
const S6: React.FC<T> = ({t}) => {
  const n78 = wd(6, 'Seventyeight'),
    from = wd(6, 'From'),
    sab = wd(6, 'Sabarmati'),
    dandi = wd(6, 'Dandi'),
    miles = wd(6, 'miles'),
    ten = wd(6, 'Ten'),
    days = wd(6, 'days');
  const v = fly(t, [
    [L(6) - 0.5, 960, 640, 1.12],
    [from, 1000, 600, 1.2],
    [LE(6) + 1, 1000, 590, 1.22],
  ]);
  const sheet = pr(t, from - 0.5, from + 0.2, eo),
    r0 = sab + 0.3,
    r1 = days + 0.3,
    u = pr(t, r0, r1, lin),
    day = Math.min(24, Math.floor(u * 24 + (u > 0 ? 1 : 0))),
    [hx, hy] = routeAt(u);
  const crowd = (i: number) => popIn(t, n78 - 0.4 + i * 0.03);
  const route = [...Array(61)].map((_, i) => routeAt((i / 60) * u).join(',')).join(' ');
  const [sx, sy] = mxy(72.58, 23.06),
    [dx, dy] = mxy(72.8, 20.89);
  return (
    <g>
      <Paint />
      <Place id="ashram" v={v} d={1}>
        <Glow x={1500} y={260} r={700} c="#fff0e0" o={0.55} />
      </Place>
      <Layer v={v}>
        <RoadCrowd t={t} n={34} near={[930, 1180]} far={[1130, 660]} s0={0.42} spread={260} show={crowd} move={(t - L(6)) * 0.012} />
        <Strider t={t} id="walker_back" x={1330} y={770} s={0.15} pace={1.6} seed={1} />
      </Layer>
      <Pop t={t} a={n78 - 0.05} b={from - 0.3} x={1420} y={260} s={170} c="#ffffff" edge="#b0402a">
        78
      </Pop>
      {/* the map: true outline, true towns */}
      {sheet > 0 && (
        <g transform={`translate(0 ${(1 - sheet) * 1100}) rotate(${(1 - sheet) * 6} 960 540) translate(1080 560) scale(${1 + 0.07 * pr(t, from, LE(6) + 1, lin)}) translate(-1080 -560)`}>
          <rect x={360} y={70} width={1200} height={960} rx={18} fill="#3a2418" opacity={0.25} transform="translate(16 20)" />
          <rect x={360} y={70} width={1200} height={960} rx={18} fill="url(#pSea)" stroke={INK} strokeWidth={8} />
          <clipPath id="mapclip">
            <rect x={368} y={78} width={1184} height={944} rx={14} />
          </clipPath>
          <g clipPath="url(#mapclip)">
            <Shimmer t={t} y0={90} y1={1010} x0={370} x1={1000} n={40} c="#ffffff" o={0.35} />
            <g transform={`translate(${MAP.x - mapXY(MAP.lon0, MAP.lat0)[0] * MAP.k} ${MAP.y - mapXY(MAP.lon0, MAP.lat0)[1] * MAP.k}) scale(${MAP.k})`}>
              <path d={INDIA} fill="#f6e3b8" stroke={INK} strokeWidth={2.4 / MAP.k * 2} strokeLinejoin="round" />
            </g>
            <polyline points={route} fill="none" stroke="#ffffff" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
            <polyline points={route} fill="none" stroke="#d2462a" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 18" />
            {[...Array(day)].map((_, i) => {
              const [x, y] = routeAt((i + 1) / 24);
              return <circle key={i} cx={x} cy={y} r={9 * popIn(t, r0 + ((i + 1) / 24) * (r1 - r0) - 0.25)} fill="#ffd23a" stroke={INK} strokeWidth={3} />;
            })}
            {u > 0 && (
              <g transform={`translate(${hx} ${hy - 6 - Math.abs(sn(t, 0.4)) * 6})`}>
                <circle r={26} fill="#ffffff" opacity={0.5} />
                <Dot x={0} y={18} s={1.6} c="#ffffff" />
              </g>
            )}
          </g>
          <circle cx={sx} cy={sy} r={14} fill="#ffffff" stroke={INK} strokeWidth={5} />
          <circle cx={dx} cy={dy} r={14} fill="#ffffff" stroke={INK} strokeWidth={5} />
          <Point t={t} a={sab - 0.1} x={sx} y={sy} dx={-290} dy={-40} s={40}>
            Sabarmati
          </Point>
          <Point t={t} a={dandi - 0.1} x={dx} y={dy} dx={-280} dy={60} s={40}>
            Dandi
          </Point>
          <Txt x={560} y={900} s={34} c="#2a6f86">
            Arabian Sea
          </Txt>
          <Txt x={1340} y={150} s={30} c="#8a6a3a">
            Gujarat
          </Txt>
          <Pop t={t} a={miles - 0.15} x={1340} y={420} s={64} c="#ffffff" edge="#b0402a">
            240 miles
          </Pop>
          <Pop t={t} a={ten - 0.05} x={1340} y={540} s={50} c="#ffffff" edge="#2a6f86">
            10 a day
          </Pop>
          {u > 0 && (
            <g transform={`translate(1340 880) scale(${popIn(t, r0)})`}>
              <rect x={-150} y={-60} width={300} height={120} rx={60} fill="#fffaf0" stroke={INK} strokeWidth={6} />
              <Txt x={0} y={20} s={54} c={day >= 24 ? '#d2462a' : '#17364a'}>
                {`day ${day}`}
              </Txt>
            </g>
          )}
        </g>
      )}
      <Motes t={t} n={22} c="#fff2d8" o={0.5} r={3} />
    </g>
  );
};

/* ======================= 7  Why walk? There were trains ... where he was. ======================= */
const SIDE: [number, number, number, string][] = [
  // x, y, scale, who: villagers along the street, seen from behind
  [300, 1060, 0.36, 'marcher_b'],
  [470, 1000, 0.3, 'marcher_a'],
  [600, 930, 0.24, 'marcher_b'],
  [1420, 1040, 0.34, 'marcher_a'],
  [1280, 960, 0.27, 'marcher_b'],
  [1160, 900, 0.22, 'marcher_a'],
  [700, 880, 0.2, 'marcher_a'],
  [1080, 860, 0.18, 'marcher_b'],
  [170, 1110, 0.42, 'marcher_a'],
  [1600, 1100, 0.4, 'marcher_b'],
  [780, 830, 0.16, 'marcher_b'],
  [1010, 820, 0.15, 'marcher_a'],
];
const HEADS = ['DAY 9', 'DAY 14', 'DAY 19', 'DAY 23'];
const S7: React.FC<T> = ({t}) => {
  const trains = wd(7, 'trains'),
    arr = wd(7, 'arrives'),
    walk = wd(7, 'walk', 2),
    eve = wd(7, 'evening'),
    ano = wd(7, 'another'),
    thou = wd(7, 'thousands'),
    news = wd(7, 'newspapers');
  const v = fly(t, [
    [L(7) - 0.5, 960, 640, 1.08],
    [arr + 0.4, 960, 640, 1.1],
    [walk, 900, 680, 1.2],
    [thou, 920, 700, 1.16],
    [news, 940, 640, 1.1],
    [LE(7) + 1, 960, 520, 1.12],
  ]);
  const tx = mix(-1800, 3600, pr(t, trains - 0.5, trains + 1.4, lin)),
    flip = t > ano ? -1 : 1,
    evening = pr(t, eve - 0.3, eve + 0.6),
    crowdN = t < walk - 0.4 ? 0 : 6 + Math.floor(pr(t, thou - 0.3, thou + 1.2) * 6),
    goal = pr(t, walk - 0.4, LE(7) + 1, lin);
  return (
    <g>
      <Paint />
      <g transform={flip < 0 ? 'translate(1920 0) scale(-1 1)' : undefined}>
        <Place id="village" v={v} d={1}>
          <Glow x={900} y={380} r={600} c="#fff3d6" o={0.6} />
        </Place>
      </g>
      <rect width={1920} height={1080} fill="#ff9a50" opacity={0.12 * evening} style={{mixBlendMode: 'multiply'}} />
      <Glow x={960} y={300} r={900} c="#ffd7a0" o={0.35 * evening} />
      {t > ano - 0.15 && t < ano + 0.25 && <rect width={1920} height={1080} fill="#fff8ec" opacity={1 - Math.abs(t - ano - 0.05) * 5} />}
      <Layer v={v}>
        {/* the march goes down the street; the villagers stand and watch */}
        {t > walk - 0.4 && (
          <g>
            <RoadCrowd t={t} n={14} near={[960, 1060]} far={[900, 700]} s0={0.22} spread={70} move={goal * 0.3} />
            <Strider t={t} id="walker_back" x={mix(832, 858, goal)} y={mix(860, 760, goal)} s={mix(0.13, 0.09, goal)} pace={1.7} seed={1} />
          </g>
        )}
        {SIDE.slice(0, crowdN)
          .map((q, i) => ({q, i}))
          .sort((a, b) => a.q[1] - b.q[1])
          .map(({q: [x, y, s, who], i}) => (
            <Person key={i} t={t} id={who as any} x={x} y={y} s={s * popIn(t, walk - 0.4 + (i < 6 ? i * 0.1 : thou - walk + 0.1 + (i - 6) * 0.15))} a={sn(t, 3 + rnd(i), rnd(i)) * 1.2} flip={x > 960} />
          ))}
        {/* the train only arrives */}
        {t > trains - 0.6 && t < trains + 1.6 && (
          <g>
            <rect x={-200} y={1052} width={2400} height={12} fill="#8a7a6a" stroke={INK} strokeWidth={3} />
            {[...Array(30)].map((_, i) => (
              <rect key={i} x={-200 + i * 90} y={1062} width={50} height={14} fill="#8a5428" />
            ))}
            <Train t={t} x={tx} y={1058} s={1.05} />
          </g>
        )}
      </Layer>
      {t > trains - 0.4 && t < trains + 1.5 &&
        [...Array(10)].map((_, i) => {
          const q = (t * 2.4 + rnd(i)) % 1;
          return <rect key={i} x={2000 - q * 2600} y={780 + rnd(i * 5) * 260} width={260} height={6} rx={3} fill="#ffffff" opacity={0.6 * Math.sin(q * Math.PI)} />;
        })}
      {t > news - 0.3 &&
        HEADS.map((h, i) => {
          const a = news - 0.2 + i * 0.3,
            q = pr(t, a, a + 2.6, lin);
          return t > a ? <Paper key={h} t={t + i * 0.3} x={mix(500 + i * 300, 300 + i * 420, q)} y={mix(960, 200 + (i % 2) * 140, Math.sqrt(q))} s={mix(0.4, 1.1, Math.sqrt(q))} a={sn(t, 2, i * 0.2) * 10} flap={1 - q * 0.6} head={h} /> : null;
        })}
      <Motes t={t} n={30} c="#fff2d0" o={0.55} r={3.2} />
    </g>
  );
};

/* ======================= 8  In one of those villages, Kamala climbed a tree ... in a hurry. ======================= */
const K8 = {x: 520, y: 760, s: 0.4};
const LEAF8: [number, number, number][] = [...Array(26)].map((_, i) => {
  const right = i < 16;
  return right
    ? [575 + rnd(i * 3) * 120, 500 + rnd(i * 5) * 110, 30 + rnd(i * 7) * 16]
    : [-60 + rnd(i * 3) * 380, 420 + rnd(i * 5) * 70, 26 + rnd(i * 7) * 12];
}) as [number, number, number][];
const S8: React.FC<T> = ({t}) => {
  const climbed = wd(8, 'climbed'),
    tree = wd(8, 'tree'),
    expecting = wd(8, 'expecting'),
    giant = wd(8, 'giant'),
    what = wd(8, 'what'),
    saw = wd(8, 'saw'),
    hurry = wd(8, 'hurry');
  const v = fly(t, [
    [L(8) - 0.5, 960, 640, 1.12],
    [climbed, 900, 630, 1.14],
    [tree + 0.4, 690, 470, 1.42],
    [expecting + 0.3, 720, 470, 1.4],
    [what + 0.3, 900, 620, 1.12],
    [LE(8) + 1, 920, 630, 1.14],
  ]);
  const bub = pr(t, expecting - 0.2, expecting + 0.3, back) * (1 - pr(t, what - 0.1, what + 0.25)),
    walk = pr(t, what - 0.4, LE(8) + 1, lin),
    [kx, ky] = P0(v, 610, 330),
    mood = t > hurry - 0.2 ? 'happy' : t > saw - 0.1 ? 'shock' : t > expecting ? 'happy2' : 'calm';
  return (
    <g>
      <Paint />
      <Place id="village" v={v} d={1}>
        <Glow x={900} y={380} r={600} c="#fff3d6" o={0.6} />
      </Place>
      <Shafts t={t} x={1250} o={0.12} />
      <Layer v={v}>
        {t > what - 0.5 && (
          <g opacity={pr(t, what - 0.5, what)}>
            <RoadCrowd t={t} n={10} near={[1010, 1140]} far={[930, 740]} s0={0.3} spread={90} move={walk * 0.25} />
            <Strider t={t} id="walker_back" x={mix(1150, 1070, walk)} y={mix(960, 770, walk)} s={mix(0.2, 0.11, walk)} pace={2.6} seed={1} />
          </g>
        )}
        <Branch t={t} x0={-200} y0={470} x1={340} y1={546} w={86} />
        <Person t={t} id="kamala_tree" x={K8.x} y={K8.y + sn(t, 3.4) * 3} s={K8.s} mood={mood as any} lx={t > expecting && t < what ? 0.8 : 0.2} ly={t > hurry - 0.1 ? 1 : 0} seed={0.6} />
        <Leaves t={t} pts={LEAF8} />
        {t > climbed - 0.1 &&
          [...Array(5)].map((_, i) => {
            const q = pr(t, climbed + i * 0.15, climbed + 2.4 + i * 0.15, lin);
            return q > 0 && q < 1 ? <Leaves key={i} t={t} pts={[[560 + i * 40 + sn(t, 0.8, i) * 30, 560 + q * 500, 26]]} /> : null;
          })}
      </Layer>
      {/* what she imagined */}
      {bub > 0 && (
        <g>
          {[
            [kx + 90, ky - 40, 16],
            [kx + 150, ky - 80, 24],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r * bub} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          ))}
          <g transform={`translate(1270 450) scale(${bub})`}>
            <clipPath id="bub8">
              <circle r={290} />
            </clipPath>
            <circle r={306} fill="#fffaf0" stroke={INK} strokeWidth={8} />
            <g clipPath="url(#bub8)">
              <Pic id="village" x={-560} y={-330} w={1120} />
              <Rays x={0} y={-230} n={16} r={600} c="#fff3c0" o={0.6} a={t * 6} />
              <Glow x={0} y={-230} r={320} c="#fff6d8" o={0.8} />
              <Person t={t} id="walker_back" x={0} y={290 + 10 * sn(t, 1.4)} s={0.42 * pr(t, expecting - 0.1, giant + 0.1, back)} />
              <rect x={-300} y={-300} width={600} height={600} fill="#fff1d8" opacity={0.15} />
            </g>
          </g>
        </g>
      )}
      <Motes t={t} n={30} c="#fff2d0" o={0.55} r={3.2} />
    </g>
  );
};

/* ======================= 9  Then, on the sixth of April, he reached the sea ... the whole crime. ======================= */
const WATCH: [number, number, number, string][] = [
  [420, 900, 0.26, 'marcher_a'],
  [560, 840, 0.22, 'marcher_b'],
  [290, 980, 0.3, 'marcher_a'],
  [1150, 900, 0.26, 'marcher_b'],
  [1310, 960, 0.3, 'marcher_a'],
  [1040, 830, 0.21, 'marcher_a'],
  [180, 1040, 0.34, 'marcher_b'],
  [1460, 1030, 0.34, 'marcher_a'],
];
const S9: React.FC<T> = ({t}) => {
  const sixth = wd(9, 'sixth'),
    reached = wd(9, 'reached'),
    there = wd(9, 'there'),
    made = wd(9, 'made'),
    little = wd(9, 'little'),
    crime = wd(9, 'crime');
  const v = fly(t, [
    [L(9) - 0.5, 820, 640, 1.12],
    [reached + 0.5, 760, 620, 1.2],
    [there + 0.3, 900, 760, 1.48],
    [little + 0.4, 905, 765, 1.5],
    [crime - 0.4, 960, 560, 1.04],
    [LE(9) + 1, 960, 560, 1.06],
  ]);
  const w = pr(t, L(9) - 0.3, reached + 0.3, lin),
    dry = pr(t, made - 0.4, little + 0.3, lin),
    still = t > there ? 1 : 0;
  return (
    <g>
      <Paint />
      <Place id="shore" v={v} d={1}>
        <Glow x={1480} y={330} r={650} c="#fff4d0" o={0.65} />
        <Shimmer t={t * (1 - still * 0.6)} y0={520} y1={820} x0={0} x1={1300} n={70} c="#ffffff" o={0.5} />
      </Place>
      <Layer v={v}>
        {WATCH.map(([x, y, s, who], i) => (
          <Person key={i} t={t} id={who as any} x={x} y={y} s={s} a={sn(t, 3 + rnd(i), rnd(i)) * (1 - still * 0.7)} flip={x > 900} />
        ))}
        <Strider t={t} id="walker_back" x={mix(900, 820, w)} y={mix(1060, 880, w)} s={mix(0.34, 0.26, w)} pace={1.5} go={1 - pr(t, reached - 0.1, reached + 0.4)} seed={1} />
        <g opacity={pr(t, there - 0.4, there)}>
          <Fire t={t} x={905} y={950} s={0.85} />
          <Pan t={t} x={905} y={905} w={230} dry={dry} />
          <Steam t={t} x={905} y={870} n={5} h={260} w={30} o={0.85 * (1 - dry * 0.6)} />
        </g>
      </Layer>
      <Motes t={t} n={30} c="#fff3e0" o={0.5} r={3} />
      <Pop t={t} a={sixth - 0.05} b={there - 0.3} x={1400} y={200} s={100} c="#ffffff" edge="#b0402a">
        6 April 1930
      </Pop>
      {t > crime - 0.3 && (
        <Point t={t} a={crime - 0.3} x={P0(v, 905, 880)[0]} y={P0(v, 905, 880)[1]} dx={260} dy={-160} s={46}>
          the crime
        </Point>
      )}
    </g>
  );
};

/* ======================= 10  And a mighty empire did not know what to do ... pay the price. ======================= */
const Dish: React.FC<{t: number; x: number; y: number; w?: number}> = ({t, x, y, w = 90}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cy={6} rx={w * 0.6} ry={w * 0.12} fill="#3a2418" opacity={0.3} />
    <path d={`M${-w / 2} 0Q0 ${w * 0.3} ${w / 2} 0Z`} fill="url(#pSilver)" stroke={INK} strokeWidth={3} />
    <ellipse rx={w / 2} ry={w * 0.12} fill="url(#pSilverTop)" stroke={INK} strokeWidth={3} />
    <Heap x={0} y={2} w={w * 0.5} t={t} seed={7} />
    <Glow x={0} y={-10} r={w * 0.9} c="#ffffff" o={0.5 + 0.2 * sn(t, 1.1)} />
  </g>
);
const Medal: React.FC<{t: number; a: number; x: number; y: number; kind: number; label: string}> = ({t, a, x, y, kind, label}) => {
  if (t < a) return null;
  const k = pr(t, a, a + 0.4, back);
  return (
    <g transform={`translate(${x} ${y + sn(t, 3, kind * 0.3) * 6}) scale(${k * 0.92})`} strokeLinejoin="round">
      <path d="M0 -150V-120" stroke={INK} strokeWidth={5} />
      {[...Array(18)].map((_, i) => (
        <circle key={i} cx={Math.cos((i / 18) * Math.PI * 2) * 112} cy={Math.sin((i / 18) * Math.PI * 2) * 112} r={20} fill={i % 2 ? '#ffb020' : '#ff8a10'} stroke="#b0500a" strokeWidth={3} />
      ))}
      <circle r={96} fill="#fffaf0" stroke={INK} strokeWidth={5} />
      {kind === 0 && (
        <g>
          <Rays x={0} y={0} n={12} r={80} c="#ffc23a" o={0.9} a={t * 20} />
          <circle r={36} fill="#ffd23a" stroke={INK} strokeWidth={4} />
        </g>
      )}
      {kind === 1 && <path d="M-34 50V-10Q-40 -40 -26 -40Q-16 -40 -16 -16V-56Q-16 -70 -4 -70Q8 -70 8 -56V-24V-62Q8 -76 20 -76Q32 -76 32 -62V-20Q38 -40 48 -36Q58 -32 52 -10L36 50Z" fill="#e0a070" stroke={INK} strokeWidth={4} transform="scale(0.95)" />}
      {kind === 2 && <Cuffs x={0} y={0} s={0.28} />}
      <g transform="translate(0 150)">
        <rect x={-label.length * 15 - 24} y={-32} width={label.length * 30 + 48} height={64} rx={32} fill="#17364a" />
        <Txt x={0} y={13} s={36}>
          {label}
        </Txt>
      </g>
    </g>
  );
};
const S10: React.FC<T> = ({t}) => {
  const mighty = wd(10, 'mighty'),
    know = wd(10, 'know'),
    arrest = wd(10, 'Arrest'),
    salt = wd(10, 'salt'),
    ridic = wd(10, 'ridiculous'),
    leave = wd(10, 'Leave'),
    fin = wd(10, 'finished'),
    civil = wd(10, 'civil'),
    brk = wd(10, 'break'),
    openly = wd(10, 'openly'),
    viol = wd(10, 'violence'),
    price = wd(10, 'price');
  const office = t < civil - 0.5;
  let v = fly(t, [
    [L(10) - 0.5, 960, 600, 1.08],
    [know, 960, 640, 1.14],
    [arrest, 960, 700, 1.3],
    [ridic + 0.3, 960, 730, 1.38],
    [leave, 980, 650, 1.14],
    [fin + 0.6, 1060, 640, 1.18],
  ]);
  v = knock(v, t, mighty + 0.9, 10);
  v = knock(v, t, ridic, 14);
  const hy = kf(t, [
      [L(10) - 0.4, -700],
      [mighty + 0.9, 700],
      [leave - 0.2, 720],
      [fin + 0.3, 80],
    ]),
    hx = 960 + (t > know - 0.5 && t < leave ? sn(t, 1.6) * 50 : 0),
    grip = t > know - 0.5 && t < arrest ? 0.5 + 0.5 * sn(t, 0.9) : 0.2;
  const cuffY = kf(t, [
      [arrest - 0.1, 600],
      [salt, 880],
      [ridic - 0.1, 880],
      [ridic + 0.2, 930],
    ]),
    cuffOpen = t < salt ? 1 : 0,
    cuffA = t > ridic - 0.1 ? -14 * pr(t, ridic - 0.1, ridic + 0.2, back) : 0;
  // the shore: what civil disobedience is
  const sv = fly(t, [
    [civil - 0.5, 900, 700, 1.22],
    [openly, 960, 640, 1.1],
    [LE(10) + 1, 980, 620, 1.08],
  ]);
  return (
    <g>
      <Paint />
      {office ? (
        <g>
          <Place id="mansion" v={v} d={1}>
            {MANSION_CURTAIN(t)}
          </Place>
          <rect width={1920} height={1080} fill="#d8ecff" opacity={0.16} style={{mixBlendMode: 'screen'}} />
          <Layer v={v}>
            <Dish t={t} x={960} y={935} />
            {t > arrest - 0.1 && t < fin && <Cuffs x={960 + (t > ridic ? 60 : 0)} y={cuffY} s={0.75} open={cuffOpen} a={cuffA} />}
            {t > fin - 1.6 && <Scroll t={t} x={1420} y={560} w={230} open={pr(t, fin - 1.6, fin - 0.9, eo)} torn={pr(t, fin - 0.1, fin + 0.7, eo)} />}
            <MarbleHand t={t} x={hx} y={hy} s={0.78} grip={grip} />
          </Layer>
          <Motes t={t} n={24} c="#eef6ff" o={0.5} r={3} />
          {t > arrest && t < ridic + 0.9 && (
            <Point t={t} a={salt + 0.1} b={ridic + 0.9} x={P0(v, 960, 925)[0]} y={P0(v, 960, 925)[1]} dx={-300} dy={-90} s={44}>
              for this?
            </Point>
          )}
        </g>
      ) : (
        <g>
          <Place id="shore" v={sv} d={1}>
            <Glow x={1480} y={330} r={650} c="#fff4d0" o={0.65 + 0.3 * pr(t, openly - 0.2, openly + 0.4)} />
            <Shimmer t={t} y0={520} y1={820} x0={0} x1={1300} n={70} c="#ffffff" o={0.5} />
          </Place>
          <Rays x={1480} y={330} n={14} r={1600} c="#fff3c4" o={0.25 * pr(t, openly - 0.2, openly + 0.4)} a={t * 3} />
          <Layer v={sv}>
            {WATCH.map(([x, y, s, who], i) => (
              <Person key={i} t={t} id={who as any} x={x} y={y} s={s} a={sn(t, 3 + rnd(i), rnd(i))} flip={x > 900} />
            ))}
            <Person t={t} id="walker_back" x={820} y={880} s={0.26} a={sn(t, 4) * 0.5} />
            <Fire t={t} x={905} y={950} s={0.85} />
            <Pan t={t} x={905} y={905} w={230} dry={1} />
            <Steam t={t} x={905} y={870} n={4} h={220} w={26} o={0.5} />
            {t > brk - 0.1 && t < brk + 1.2 && <Sparks t={t} n={10} x={760} y={700} w={300} h={200} r={22} c="#ffffff" />}
          </Layer>
          <Pop t={t} a={civil - 0.1} x={960} y={82} s={84} c="#ffffff" edge="#7d1630">
            civil disobedience
          </Pop>
          <Medal t={t} a={openly - 0.1} x={480} y={264} kind={0} label="OPENLY" />
          <Medal t={t} a={viol - 0.15} x={960} y={264} kind={1} label="NO VIOLENCE" />
          <Medal t={t} a={price - 0.25} x={1440} y={264} kind={2} label="PAY THE PRICE" />
          <Motes t={t} n={30} c="#fff3e0" o={0.5} r={3} />
        </g>
      )}
    </g>
  );
};

/* ======================= 11  Then everybody did it ... a hundred thousand people were arrested. ======================= */
const SMOKE: [number, number][] = [
  [640, 215],
  [720, 260],
  [770, 300],
  [840, 330],
  [860, 400],
  [880, 470],
  [900, 540],
  [870, 610],
  [840, 680],
  [800, 760],
  [760, 840],
  [700, 910],
  [650, 980],
  [990, 420],
  [1040, 560],
  [1000, 700],
  [940, 820],
  [880, 950],
  [1120, 640],
  [1180, 520],
  [1080, 880],
  [1220, 760],
  [600, 1050],
  [1260, 420],
];
const S11: React.FC<T> = ({t}) => {
  const every = wd(11, 'everybody'),
    coast = wd(11, 'coast'),
    pots = wd(11, 'pots'),
    women = wd(11, 'Women'),
    first = wd(11, 'first'),
    about = wd(11, 'About'),
    arrested = wd(11, 'arrested');
  const shore = t > women - 0.3 && t < about - 0.3;
  const v = fly(t, [
    [L(11) - 0.5, 1000, 560, 1.04],
    [coast, 900, 600, 1.18],
    [pots + 0.6, 820, 560, 1.3],
    [about - 0.3, 960, 560, 1.06],
    [LE(11) + 1, 960, 550, 1.03],
  ]);
  const sv = fly(t, [
    [women - 0.3, 860, 720, 1.24],
    [about, 900, 680, 1.2],
  ]);
  const n = Math.round(pr(t, about, arrested + 0.2, lin) * 100000);
  return (
    <g>
      <Paint />
      {!shore ? (
        <g>
          <Place id="coast" v={v} d={1}>
            {SMOKE.map(([x, y], i) => {
              const a = every - 0.2 + i * 0.16,
                k = pr(t, a, a + 0.8);
              if (k <= 0) return null;
              return (
                <g key={i}>
                  <Glow x={x} y={y} r={30} c="#ffb04a" o={0.9} />
                  <path d={`M${x} ${y}q${14 + sn(t, 2, i * 0.2) * 10} ${-35 * k} ${2} ${-70 * k}t${8 * k} ${-70 * k}t${6 * k} ${-50 * k}`} stroke="#ffffff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.35} />
                  <path d={`M${x} ${y}q${14 + sn(t, 2, i * 0.2) * 10} ${-35 * k} ${2} ${-70 * k}t${8 * k} ${-70 * k}`} stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
                </g>
              );
            })}
            <Shimmer t={t} y0={100} y1={1000} x0={0} x1={600} n={60} c="#ffffff" o={0.45} />
          </Place>
          <Motes t={t} n={24} c="#ffffff" o={0.4} r={3} />
          {t > about - 0.2 && (
            <g transform={`translate(1380 250) scale(${popIn(t, about - 0.2)})`}>
              <rect x={-330} y={-90} width={660} height={180} rx={90} fill="#fffaf0" stroke={INK} strokeWidth={7} />
              <Cuffs x={-230} y={0} s={0.3} />
              <Txt x={70} y={30} s={92} c="#7d1630">
                {n.toLocaleString('en-US')}
              </Txt>
            </g>
          )}
        </g>
      ) : (
        <g>
          <Place id="shore" v={sv} d={1}>
            <Glow x={1480} y={330} r={650} c="#fff4d0" o={0.6} />
            <Shimmer t={t} y0={520} y1={820} x0={0} x1={1300} n={70} c="#ffffff" o={0.5} />
          </Place>
          <Layer v={sv}>
            <RoadCrowd t={t} n={22} near={[900, 1250]} far={[640, 700]} s0={0.5} spread={340} id={(i) => (i % 4 === 3 ? 'marcher_a' : 'marcher_b')} move={(t - women) * 0.03} />
          </Layer>
          <Motes t={t} n={24} c="#fff3e0" o={0.5} r={3} />
          <Pop t={t} a={first - 0.2} b={about - 0.4} x={1420} y={220} s={80} c="#ffffff" edge="#c2185b">
            first time
          </Pop>
        </g>
      )}
    </g>
  );
};

/* ======================= 12  The British did not leave that year ... while you obey it. ======================= */
const S12: React.FC<T> = ({t}) => {
  const stayed = wd(12, 'stayed'),
    tax = wd(12, 'tax'),
    freedom = wd(12, 'Freedom'),
    years = wd(12, 'years'),
    changed = wd(12, 'changed'),
    found = wd(12, 'found'),
    works = wd(12, 'works'),
    obey = wd(12, 'obey');
  // held: the salt, the coin and the calendar stay on the painted desk
  const v = held(fly(t, [
    [L(12) - 0.5, 760, 600, 1.06],
    [tax, 900, 700, 1.2],
    [freedom - 0.2, 1200, 760, 1.3],
    [years + 0.3, 1200, 760, 1.3],
    [changed - 0.2, 960, 560, 1.18],
    [obey, 960, 600, 1.28],
    [LE(12) + 1, 960, 600, 1.2],
  ]));
  const year = Math.round(mix(1930, 1947, pr(t, freedom, years + 0.1, lin))),
    crack = pr(t, changed - 0.3, works, lin),
    lift = pr(t, obey, obey + 0.9, eio),
    coin = pr(t, tax - 0.4, tax, ei);
  return (
    <g>
      <Paint />
      <Place id="mansion" v={v} d={1}>
        {MANSION_CURTAIN(t)}
      </Place>
      <rect width={1920} height={1080} fill="#d8ecff" opacity={0.14 * (1 - lift)} style={{mixBlendMode: 'screen'}} />
      <Layer v={v}>
        <Dish t={t} x={960} y={935} />
        {coin > 0 && <Coin x={1010} y={mix(400, 935, coin)} r={34} a={-10} />}
        {t > tax && <Seal x={1075} y={918} r={26} label="TAX" c="#c2185b" o={cl(popIn(t, tax))} />}
        {/* the desk calendar */}
        <g transform="translate(1300 930)" strokeLinejoin="round">
          <path d="M-120 0L-100 -200H100L120 0Z" fill="url(#pWood)" stroke={INK} strokeWidth={5} />
          <rect x={-90} y={-190} width={180} height={150} rx={8} fill="url(#pPaper)" stroke={INK} strokeWidth={4} />
          <rect x={-90} y={-190} width={180} height={36} rx={8} fill="#c2185b" stroke={INK} strokeWidth={4} />
          <Txt x={0} y={-75} s={60} c={year >= 1947 ? '#c2185b' : '#17364a'}>
            {String(year)}
          </Txt>
          {t > freedom && t < years + 0.2 && <rect x={-90} y={-150 + ((t * 9) % 1) * 100} width={180} height={8} fill="#ffffff" opacity={0.7} />}
        </g>
        <MarbleHand t={t} x={960} y={720 - lift * 900} s={0.78} grip={0.15 - lift * 0.1} crack={crack} />
        {crack > 0.95 && <Glow x={960} y={400} r={400} c="#ffe9a0" o={0.5 + 0.3 * lift} />}
      </Layer>
      {lift > 0 && <Rays x={P0(v, 960, 930)[0]} y={P0(v, 960, 930)[1]} n={16} r={1800} c="#fff1c0" o={0.4 * lift} a={t * 5} />}
      <Motes t={t} n={24} c="#fff6e0" o={0.5} r={3} />
      {t > found && (
        <Pop t={t} a={found} x={470} y={170} s={70} c="#ffffff" edge="#7d1630">
          unfair law
        </Pop>
      )}
      {t < stayed && null}
    </g>
  );
};

/* ======================= 13  Kamala made hers at night, in the kitchen ... One pinch, she kept. ======================= */
const K13 = {x: 1150, y: 1030, s: 0.55};
const S13: React.FC<T> = ({t}) => {
  const night = wd(13, 'night'),
    kit = wd(13, 'kitchen'),
    most = wd(13, 'Most'),
    dal = wd(13, 'dal'),
    pinch = wd(13, 'pinch'),
    kept = wd(13, 'kept');
  const v = fly(t, [
    [L(13) - 0.5, 1000, 640, 1.1],
    [kit + 0.4, 1120, 700, 1.24],
    [most + 0.2, 900, 690, 1.18],
    [dal + 0.3, 800, 700, 1.2],
    [pinch - 0.3, 1000, 722, 1.28],
    [LE(13) + 1, 1000, 722, 1.32],
  ]);
  const [px, py] = [1318, 1026];
  const arc = pr(t, most - 0.2, dal, lin),
    pin = pr(t, pinch - 0.2, pinch + 0.5, eio),
    lid = t < pinch - 0.6 ? pr(t, most, most + 0.5, back) : t < kept ? 1 : 1 - pr(t, kept, kept + 0.3, eio);
  return (
    <g>
      <Paint />
      <Place id="kitchen" v={v} d={1}>
        <Glow x={180} y={720} r={420} c="#ffb04a" o={0.75 + 0.1 * sn(t, 0.4)} />
        <Glow x={370} y={220} r={260} c="#cfe2ff" o={0.5} />
        <Glow x={1855} y={470} r={200} c="#ffd27a" o={0.8} />
        <Steam t={t} x={180} y={680} n={4} h={260} w={30} o={0.6} />
      </Place>
      <Warm o={0.3} c="#ffe2b8" />
      <Layer v={v}>
        <Fire t={t} x={px} y={py + 4} s={0.95} />
        <Person t={t} id="kamala_stir" x={K13.x} y={K13.y} s={K13.s} a={sn(t, 1.3) * 1.4} mood={t > kit ? 'happy2' : 'calm'} ly={0.8} lx={0.3} seed={0.8} />
        {[-80, -20, 50].map((d, i) => (
          <path key={i} d={`M${px + d - 34} ${py + 14}Q${px + d - 30} ${py - 14} ${px + d} ${py - 16}Q${px + d + 32} ${py - 12} ${px + d + 34} ${py + 14}Z`} fill={['#a08468', '#8a7058', '#b09478'][i]} stroke={INK} strokeWidth={4} />
        ))}
        <Steam t={t} x={px} y={py - 150} n={4} h={240} w={30} o={0.75} />
        {/* most of it goes into the dal */}
        {arc > 0 &&
          arc < 1 &&
          [...Array(12)].map((_, i) => {
            const q = cl(arc * 1.3 - i * 0.025);
            const x = mix(px - 40, 200, q),
              y = mix(py - 170, 690, q) - Math.sin(q * Math.PI) * 300;
            return <Spark key={i} x={x} y={y} r={14} c="#ffffff" />;
          })}
        {t > dal && t < dal + 1 && <Poof t={t} a={dal} x={190} y={670} r={90} n={8} c="#fff6e6" />}
        <SilverBox t={t} x={960} y={1010} w={110} lid={lid} glow={0.4 + 0.4 * pin} />
        {pin > 0 && pin < 1 && <Spark x={mix(px - 30, 960, pin)} y={mix(py - 170, 950, pin) - Math.sin(pin * Math.PI) * 200} r={22} c="#ffffff" />}
      </Layer>
      <Motes t={t} n={24} c="#ffe2b0" o={0.55} r={3} />
      {t < night && null}
    </g>
  );
};

/* ======================= 14  Naina closes the silver box ... she thinks. ======================= */
const N14 = {x: 330, y: 1237, s: 0.5};
const S14: React.FC<T> = ({t}) => {
  const closes = wd(14, 'closes'),
    dinner = wd(14, 'dinner'),
    reaches = wd(14, 'reaches'),
    then = wd(14, 'then'),
    second = wd(14, 'second'),
    thinks = wd(14, 'thinks');
  const table = t > dinner - 0.4;
  const v = table
    ? fly(t, [
        [dinner - 0.4, 900, 640, 1.2],
        [reaches + 0.2, 800, 710, 1.4],
        [then, 770, 725, 1.45],
        [thinks + 0.3, 740, 735, 1.56],
        [LE(14) + 7, 745, 735, 1.58],
      ])
    : fly(t, [
        [L(14) - 0.5, 560, 470, 1.56],
        [dinner, 545, 480, 1.6],
      ]);
  const [bx, by] = atPx('naina_box', N0.x, N0.y, N0.s, 205, 452);
  const lid = 1 - pr(t, closes - 0.1, closes + 0.4, eio),
    reach = pr(t, reaches - 0.3, reaches + 0.4, eo),
    mem = pr(t, second - 0.6, second + 0.3) * (1 - pr(t, LE(14) + 2.5, LE(14) + 4)),
    [cx, cy] = [744, 922];
  return (
    <g>
      <Paint />
      <Place id="home" v={v} d={1}>
        <Glow x={448} y={638} r={260} c="#ffd27a" o={0.75 + 0.05 * sn(t, 2)} />
        <Glow x={1722} y={585} r={240} c="#ffd27a" o={0.7} />
        {/* the sea, remembered, in the window */}
        {mem > 0 && (
          <g opacity={mem * 0.75}>
            <clipPath id="win14">
              <path d="M863 350H927V421H863ZM941 350H1132V421H941ZM1146 350H1204V421H1146ZM863 433H927V630H863ZM941 433H1132V630H941ZM1146 433H1204V630H1146Z" />
            </clipPath>
            <g clipPath="url(#win14)">
              <Pic id="shore" x={780} y={345} w={520} />
            </g>
          </g>
        )}
      </Place>
      <Warm o={0.16} />
      <Layer v={v}>
        {!table ? (
          <g>
            <clipPath id="tbl14">
              <rect x={-200} y={-400} width={2400} height={1293} />
            </clipPath>
            <g clipPath="url(#tbl14)">
              <Person t={t} id="naina_box" x={N0.x} y={N0.y} s={N0.s} mood="happy2" ly={0.9} seed={0.3} />
            </g>
            <SilverBox t={t} x={bx} y={by} w={60} lid={lid} glow={0.3 + 0.5 * lid} />
          </g>
        ) : (
          <g>
            {/* she sits at the far side: the table hides her from the waist down */}
            <clipPath id="tbl14b">
              <rect x={-200} y={-400} width={2400} height={1293} />
            </clipPath>
            <g clipPath="url(#tbl14b)">
              <g strokeLinejoin="round" stroke={INK} strokeWidth={5}>
                <rect x={366} y={590} width={34} height={330} rx={8} fill="url(#pWood)" />
                <rect x={366} y={590} width={110} height={30} rx={10} fill="url(#pWood)" />
                <rect x={380} y={650} width={20} height={200} fill="#8a5428" stroke="none" />
              </g>
            </g>
            <clipPath id="arm14">
              <path d="M-200 -400H2400V914H492V893H-200Z" />
            </clipPath>
            <g clipPath="url(#arm14)">
              <Person t={t} id="naina_table" x={N14.x + 190 + reach * 6} y={N14.y - 50} s={N14.s} mood={t > thinks - 0.1 ? 'happy2' : 'calm'} lx={t > then ? 0.4 : 1} ly={t > then && t < thinks ? -0.4 : 0.3} seed={0.4} />
            </g>
            <Plate kind={0} x={1000} y={946} w={250} />
            <Plate kind={3} x={1230} y={926} w={110} />
            <Plate kind={5} x={1390} y={950} w={170} />
            <SilverBox t={t} x={838} y={938} w={56} glow={0.4 + 0.5 * mem} />
            {/* the salt: glass, and inside it, for a second, the crystals and the sea */}
            <Cellar t={t} x={cx} y={cy} s={0.5} glint={0.4 + 0.6 * mem} />
            {mem > 0 && (
              <g opacity={mem}>
                <clipPath id="cel14">
                  <path d={`M${cx - 17} ${cy - 2}Q${cx - 20} ${cy - 40} ${cx - 13} ${cy - 52}H${cx + 13}Q${cx + 20} ${cy - 40} ${cx + 17} ${cy - 2}Z`} />
                </clipPath>
                <g clipPath="url(#cel14)">
                  <Pic id="saltland" x={cx - 60} y={cy - 70} w={120} />
                  <rect x={cx - 25} y={cy - 22} width={50} height={22} fill="#7fd6dc" opacity={0.5} />
                </g>
                <Glow x={cx} y={cy - 35} r={110} c="#e8fbff" o={0.7} />
                <Sparks t={t} n={6} x={cx - 60} y={cy - 120} w={120} h={110} r={10} c="#ffffff" />
              </g>
            )}
          </g>
        )}
      </Layer>
      <Motes t={t} n={30} c="#ffe8b0" o={0.55} r={3.2} />
      <Recap
        t={t}
        a={LE(14) + 2.6}
        rows={['Salt was taxed; only the government could make it.', 'Gandhi chose salt: everybody needs it.', '1930: 240 miles on foot, Sabarmati to Dandi.', 'Civil disobedience: openly breaking an unfair law.', 'No violence, and ready to pay the price.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffffff', 1060, 560]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#ffe1c8', 960, 600]},
  {C: S4, k: 'zoom'},
  {C: S5, from: ['#fff2d0', 960, 900]},
  {C: S6, k: 'dis'},
  {C: S7, from: ['#ffffff', 1000, 640]},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#ffe9c8', 900, 800]},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#ffffff', 960, 500]},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#ffd9a8', 960, 540]},
  {C: S14, k: 'dis'},
];
