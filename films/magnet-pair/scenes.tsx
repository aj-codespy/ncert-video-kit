// "Why Can't You Snap Off a North Pole?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Layer, Lit, Motes, Pic, Place, Pop, Rain, Rays, Recap, Shimmer, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Bar3, BarShadow, Bear, Board, Rose, Bowl, Cat, Chart, Compass, Crumb, Dream, Dust, Earth, EarthLines, Filings, Gull, Hands, Horse, INKY, Iris, Legs, Loops, Mag, Needle, PFace, Paint, Sailor, Ship, Wave, Wheel, at, flat, polesOf, popIn, settle, spot, waveY, type MagProps, type Mood} from './cast';

type T = {t: number};
const lin = (x: number) => x,
  smooth = (x: number) => x * x * (3 - 2 * x);
/** keeps the camera inside the painting, so that a painted floor and the things standing on it move as one */
const hold = (v: View): View => {
  const z = Math.max(1.03, v.z);
  return {z, r: 0, cx: 960 + cl(v.cx - 960, -(1050 - 960 / z), 1050 - 960 / z), cy: 540 + cl(v.cy - 540, -(588 - 540 / z), 588 - 540 / z)};
};
/** a fall from above that lands at moment a, and the squash when it does */
const land = (t: number, a: number, from = 900, d = 0.4) => ({y: -from * (1 - pr(t, a - d, a, ei)), sy: t < a ? 1.06 : 1 - 0.22 * Math.max(0, 1 - (t - a) / 0.22) * Math.cos((t - a) * 14)});
const bolt = (t: number, a: number) => (t < a || t > a + 0.55 ? 0 : (t - a < 0.09 ? 1 : t - a < 0.16 ? 0.25 : 0.85 * (1 - (t - a - 0.16) / 0.39)));

/* ---- the night deck ---- */
const Deck: React.FC<T & {v: View; storm?: number; warm?: number; children?: any}> = ({t, v, storm = 1, warm = 0.6, children}) => (
  <g>
    <Place id="deck" v={v} d={1}>
      <rect x={-300} y={-300} width={2600} height={1700} fill="#0c1a30" opacity={0.5 * storm} style={{mixBlendMode: 'multiply'}} />
      <g opacity={0.5 * storm}>
        <Shimmer t={t} y0={590} y1={680} x0={330} x1={900} n={26} c="#9cc6d0" />
      </g>
      {[[453, 285, 150], [1657, 265, 170], [1130, 400, 80], [1584, 392, 80]].map(([x, y, r], i) => (
        <Glow key={i} x={x} y={y} r={r * (1 + 0.08 * sn(t, 0.7, i * 0.3))} c="#ffc65a" o={0.75} />
      ))}
    </Place>
    <Lit id="deck" v={v} d={1} x={960} y={500} r={1500} on={warm} />
    {children}
    <Rain t={t} n={Math.round(110 * storm)} o={0.36 * storm} />
  </g>
);
/* ---- the great compass, close enough to read its face ---- */
const BIG = {x: 960, y: 590, r: 420};
const BigCompass: React.FC<T & {v: View; a: number; mood: Mood; glow?: number; lx?: number; ly?: number}> = ({t, v, a, mood, glow = 0, lx, ly}) => (
  <g>
    <Place id="deck" v={{...v, cx: 1130 + (v.cx - 960) * 0.3, cy: 700, z: v.z * 2.3}} d={1} />
    <rect width={1920} height={1080} fill="#06101c" opacity={0.42} />
    <Glow x={960} y={560} r={980} c="#ffb84a" o={0.28 + glow * 0.3} />
    <Layer v={v}>
      <Compass t={t} x={BIG.x} y={BIG.y} r={BIG.r} a={a} mood={mood} glow={glow * 0.5} lx={lx} ly={ly} />
      {[...Array(9)].map((_, i) => {
        const q = (t * 0.7 + rnd(i)) % 1,
          g = rnd(i * 3 + Math.floor(t * 0.7 + rnd(i))) * 6.28,
          r = 90 + rnd(i * 7 + Math.floor(t * 0.7 + rnd(i))) * 270;
        return <ellipse key={i} cx={BIG.x + Math.cos(g) * r} cy={BIG.y + Math.sin(g) * r} rx={6 + 34 * q} ry={5 + 26 * q} fill="none" stroke="#fff" strokeWidth={5 * (1 - q)} opacity={0.6 * (1 - q)} />;
      })}
    </Layer>
    <Rain t={t} n={70} o={0.32} />
  </g>
);
const NEEDLE0 = (t: number) => {
  const a = wd(0, 'needle') - 0.5;
  return settle(t - a, 2.2, 2.1, 0.5, 0.8) * 57.3 + sn(t, 1.9) * 2.4;
};

/* 0  Somewhere on a black sea, under a black sky, a sailor is completely lost ... how does it know the way? */
const S0: React.FC<T> = ({t}) => {
  const deck = wd(0, 'a', 3) - 0.12,
    lost = wd(0, 'completely') + 0.12,
    glass = wd(0, 'No') - 0.12,
    land0 = wd(0, 'land') - 0.05,
    one = wd(0, 'One') - 0.1,
    dive = wd(0, 'needle') - 0.42,
    q = wd(0, 'how');
  const flash = bolt(t, wd(0, 'black') - 0.05) + bolt(t, wd(0, 'black', 2) + 0.1) + bolt(t, wd(0, 'lost') + 0.1) + bolt(t, wd(0, 'stars') + 0.1);
  if (t < deck) {
    const v = fly(t, [[L(0) - 0.5, 900, 520, 1.42], [wd(0, 'black'), 960, 550, 1.24], [deck + 0.2, 1010, 500, 1.02]]),
      sx = 700 + t * 78,
      sy = 760 + waveY(t, sx, 1, 74),
      slope = ((waveY(t, sx + 130, 1, 74) - waveY(t, sx - 130, 1, 74)) / 260) * 46;
    return (
      <g>
        <Paint />
        <Place id="storm" v={v} d={0.45} />
        <rect width={1920} height={1080} fill="#0c1a30" opacity={0.62} style={{mixBlendMode: 'multiply'}} />
        <rect width={1920} height={1080} fill="#dff3ff" opacity={flash * 0.5} style={{mixBlendMode: 'screen'}} />
        {flash > 0.2 && <path d="M1390 -20L1330 170L1400 180L1300 400L1360 410L1250 620" stroke="#fff" strokeWidth={9} fill="none" strokeLinejoin="round" opacity={flash} />}
        <Layer v={v}>
          <Wave t={t} y={720} k={3} amp={46} c="url(#waveB)" o={0.95} />
          <Ship t={t} x={sx} y={sy} s={0.98} a={slope} gull="worry" wind={1.4} />
          <Wave t={t} y={776} k={1} amp={74} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const p = (t * 1.1 + i / 7) % 1;
            return <circle key={i} cx={sx + 250 + p * 150 + i * 9} cy={sy - 20 - Math.sin(p * 3.1) * (90 + i * 16)} r={(15 - i) * (1 - p) + 2} fill="#f4e6dc" opacity={0.85 * (1 - p)} />;
          })}
        </Layer>
        <Layer v={v} d={1.35}>
          <Wave t={t * 1.1} y={985} k={5} amp={56} c="url(#waveB)" />
        </Layer>
        <Rain t={t} n={130} o={0.5} />
      </g>
    );
  }
  if (t < glass) {
    const v = knock(hold(fly(t, [[deck, 900, 560, 1.12], [lost, 860, 540, 1.24], [glass, 900, 480, 1.45]])), t, lost + 0.75, 10),
      gh = 860,
      X = 720,
      Y = 1042,
      k = gh / 1698,
      [wx, wy] = at('steer', X, Y, gh, 800, 560),
      isLost = t > lost,
      m = pr(t, deck + 0.35, lost + 0.72, lin),
      hit = t > lost + 0.72;
    return (
      <g>
        <Paint />
        <g transform={`rotate(${sn(t, 3.4) * 2.2} 960 1500) scale(1.06) translate(-54 -40)`}>
          <Deck t={t} v={v}>
            <rect width={1920} height={1080} fill="#dff3ff" opacity={flash * 0.35} style={{mixBlendMode: 'screen'}} />
            <Layer v={v}>
              <ellipse cx={X + 40} cy={Y - 4} rx={230} ry={20} fill="#05080e" opacity=".5" />
              <g>
                {isLost && <Wheel x={wx + 60} y={wy} r={165 * k} a={t * 260} sx={0.75} post={6.9} />}
                <Sailor t={t} id={isLost ? 'lost' : 'steer'} x={X} y={Y} gh={gh} a={sn(t, 3.4, 0.1) * -2} mood={isLost ? 'worry' : 'shock'} lx={isLost ? sn(t, 1.3) : 0.8} ly={-0.1} />
                {!isLost && (
                  <g>
                    <Wheel x={wx} y={wy} r={165 * k} a={sn(t, 1.4) * 40} sx={0.75} post={6.9} />
                    <Hands id="steer" x={X} y={Y} gh={gh} a={sn(t, 3.4, 0.1) * -2} />
                  </g>
                )}
              </g>
              <Gull t={t} x={1230} y={808} s={1.15} mood={hit ? 'shock' : m > 0.3 ? 'shock' : 'worry'} lx={-0.9} a={hit ? sn(t, 0.4) * 5 : 0} wings={hit ? 1 : 0} flip />
              {/* the chart gets away, and finds the gull */}
              {t > deck + 0.35 && <Chart t={t} x={hit ? 1178 : mix(560, 1178, m)} y={hit ? 706 : mix(700, 706, m) - Math.sin(m * Math.PI) * 330} a={hit ? 8 + sn(t, 0.5) * 6 : m * 380} s={1.05} />}
            </Layer>
          </Deck>
        </g>
      </g>
    );
  }
  if (t < one) {
    // through the spyglass: cloud, cloud, an empty horizon ... and a gull
    const up = pr(t, land0 - 0.75, land0 - 0.05, eio),
      px = 1250 + (t - glass) * 90,
      py = mix(250, 610, up),
      cx = 960 + sn(t, 2.1) * 16,
      cy = 540 + sn(t, 1.7) * 12,
      R = 455 * popIn(t, glass, 0.3),
      peek = pr(t, land0 + 0.2, land0 + 0.42, back);
    return (
      <g>
        <Paint />
        <Pic id="storm_blur" x={-300} y={-200} w={2520} />
        <rect width={1920} height={1080} fill="#050b14" opacity=".72" />
        <clipPath id="lens">
          <circle cx={cx} cy={cy} r={R} />
        </clipPath>
        <g clipPath="url(#lens)">
          <Pic id="storm" x={cx - px * 1.9} y={cy - py * 1.9} w={2112 * 1.9} />
          <rect width={1920} height={1080} fill="#0c1a30" opacity={0.72} style={{mixBlendMode: 'multiply'}} />
          <rect width={1920} height={1080} fill="#dff3ff" opacity={flash * 0.55} style={{mixBlendMode: 'screen'}} />
          <g transform={`translate(0 ${(1 - up) * 900})`}>
            <Wave t={t} y={830} k={2} amp={26} />
          </g>
          {peek > 0 && <Gull t={t} x={mix(1500, 985, peek)} y={1090} s={4.3} mood="shock" lx={0.1} />}
          <Rain t={t} n={60} o={0.4} />
          <circle cx={cx} cy={cy} r={R - 10} fill="none" stroke="#02060c" strokeWidth={90} opacity=".35" />
        </g>
        <circle cx={cx} cy={cy} r={R + 14} fill="none" stroke={INKY} strokeWidth={56} />
        <circle cx={cx} cy={cy} r={R + 14} fill="none" stroke="#dca032" strokeWidth={42} />
        <circle cx={cx} cy={cy} r={R + 20} fill="none" stroke="#ffe9a0" strokeWidth={8} opacity=".8" />
        <Pop t={t} a={wd(0, 'stars') - 0.1} b={land0 - 0.45} x={960} y={930} s={92}>
          no stars
        </Pop>
        <Pop t={t} a={land0} b={one} x={960} y={930} s={92}>
          no land
        </Pop>
      </g>
    );
  }
  const gh = 1500,
    X = 760,
    Y = 1760,
    [hx, hy] = at('compass', X, Y, gh, 647, 465);
  const v = hold(fly(t, [[one, 820, 500, 1.1], [dive - 0.1, 920, 560, 1.3], [dive + 0.45, hx, hy, 7]])),
    p = pr(t, dive + 0.05, dive + 0.5, ei),
    bv = fly(t, [[dive, 960, 590, 0.7], [dive + 0.8, 960, 560, 1], [q, 960, 540, 1.06], [LE(0) + 0.6, 960, 500, 1.22]]);
  const [ix, iy] = proj(v, hx, hy),
    N = NEEDLE0(t),
    calm = t > wd(0, 'save');
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Deck t={t} v={v} warm={0.8}>
          <Layer v={v}>
            <Sailor t={t} id="compass" x={X} y={Y} gh={gh} mood="worry" lx={0.6} ly={0.9} a={sn(t, 3) * 0.6} />
            <Glow x={hx} y={hy} r={230 + 20 * sn(t, 0.9)} c="#ffd76a" o={0.75} />
          </Layer>
        </Deck>
      )}
      <Iris id="i0" x={ix} y={iy} p={p}>
        <BigCompass t={t} v={bv} a={N} mood={t > q ? 'smug' : calm ? 'joy' : 'dizzy'} glow={pr(t, wd(0, 'save'), wd(0, 'save') + 0.4)} lx={0} ly={0} />
        {[[430, 330, 170, -14], [1500, 300, 190, 12], [1560, 800, 140, 20]].map(([x, y, s, r], i) => (
          <Pop key={i} t={t} a={q + i * 0.32} x={x} y={y} s={s} c={GOLD} r={r}>
            ?
          </Pop>
        ))}
      </Iris>
    </g>
  );
};

/* the hall inside a magnet. Its painted floor starts at y = 958 */
const Hall: React.FC<T & {v: View; dim?: number; children?: any}> = ({t, v, dim = 0, children}) => (
  <g>
    <Place id="metal" v={v} d={1}>
      <g opacity={0.35 + 0.2 * sn(t, 3)}>
        <Glow x={960} y={850} r={520} c="#8fe6f0" o={0.7} />
      </g>
      {[...Array(8)].map((_, i) => {
        const q = (t * 0.35 + i / 8) % 1,
          e = q * q;
        return <rect key={i} x={960 - 40 - 1100 * e} y={mix(935, 1090, e)} width={80 + 2200 * e} height={2 + 8 * e} fill="#8fe6f0" opacity={0.22 * Math.sin(q * Math.PI)} />;
      })}
    </Place>
    {dim > 0 && <rect width={1920} height={1080} fill="#06121f" opacity={dim} />}
    <Motes t={t} n={34} c="#a8ecf5" o={0.55} r={3.6} vy={-22} />
    {children}
  </g>
);

/* 1  That needle is a magnet. Every magnet has two special ends, called poles: a north pole, and a south pole. */
const S1: React.FC<T> = ({t}) => {
  const isM = wd(1, 'magnet') - 0.1,
    hall = isM + 0.45,
    every = wd(1, 'Every'),
    ends = wd(1, 'ends') - 0.15,
    n = wd(1, 'north') - 0.1,
    s = wd(1, 'south') - 0.12;
  const p = pr(t, isM - 0.02, hall + 0.05, ei),
    v1 = fly(t, [[L(1) - 0.4, 960, 500, 1.24], [isM - 0.35, 960, 520, 1.3], [hall + 0.1, 962, BIG.y - BIG.r * 0.24, 15]]);
  const F = 1012,
    a1 = land(t, every + 0.12),
    a2 = land(t, wd(1, 'magnet', 2) + 0.05),
    a3 = land(t, wd(1, 'has') + 0.12);
  let v = fly(t, [[isM, 960, 700, 1.9], [every + 0.1, 960, 640, 1.12], [ends - 0.35, 960, 640, 1.08], [ends + 0.25, 960, 760, 1.42], [n - 0.35, 960, 750, 1.45], [n + 0.15, 740, 800, 2.15], [s - 0.32, 725, 800, 2.25], [s + 0.12, 1190, 800, 2.15], [LE(1) + 0.6, 1200, 800, 2.3]]);
  v = hold(knock(knock(knock(v, t, every + 0.12, 18), t, wd(1, 'magnet', 2) + 0.05, 14), t, wd(1, 'has') + 0.12, 12));
  const ring = (x: number, a: number, c: string) =>
    [0, 1, 2].map((i) => {
      const q = (t - a) * 0.9 - i * 0.33;
      if (t < a || q < 0) return null;
      const u = q % 1;
      return <circle key={i} cx={x} cy={820} r={90 + 170 * u} fill="none" stroke={c} strokeWidth={14 * (1 - u)} opacity={1 - u} />;
    });
  return (
    <g>
      <Paint />
      {p < 1 && <BigCompass t={t} v={v1} a={NEEDLE0(t) + (t > wd(1, 'needle') ? sn(t, 0.32) * 7 * cl(1.6 - (t - wd(1, 'needle'))) : 0)} mood={t > wd(1, 'needle') ? 'joy' : 'smug'} glow={1} />}
      <Iris id="i1" x={960} y={540} p={p} c="#e5432f">
        <Hall t={t} v={v}>
          <Layer v={v}>
            <Loops t={t} x={972} y={814} w={620} p={pr(t, ends, ends + 1.1)} o={0.9} id="s1" s={5} />
            <ellipse cx={330} cy={F} rx={200} ry={16} fill="#02070d" opacity={0.55 * cl(1 + a2.y / 500)} />
            <Horse t={t} x={330} y={F + a2.y} s={1.05} sy={a2.sy} sx={2 - a2.sy} nm="smug" sm="calm" lx={t > ends ? 0.9 : 0} />
            <ellipse cx={1600} cy={F} rx={90} ry={14} fill="#02070d" opacity={0.55 * cl(1 + a3.y / 500)} />
            <g transform={`translate(1600 ${F + a3.y}) scale(${2 - a3.sy} ${a3.sy})`}>
              <Needle t={t} x={0} y={-215} l={215} w={92} a={sn(t, 1.4) * 5} mood="joy" lx={-0.8} />
            </g>
            {ring(700, ends, '#ff8a72')}
            {ring(1240, ends + 0.12, '#7db9ff')}
            <ellipse cx={972} cy={F} rx={330} ry={18} fill="#02070d" opacity={0.6 * cl(1 + a1.y / 500)} />
            <g transform={`translate(0 ${a1.y})`}>
              <Legs t={t} x={970} y={F} h={112} gap={250} />
              <Mag t={t} x={960} y={814 + (1 - a1.sy) * 90} w={620} h={176} sx={2 - a1.sy} sy={a1.sy} nm={t > n ? 'smug' : t > ends ? 'joy' : 'calm'} sm={t > s ? 'joy' : t > n ? 'bored' : t > ends ? 'joy' : 'calm'} lx={t > s ? 0.3 : t > n ? -0.4 : 0} />
            </g>
          </Layer>
          <Dust t={t} a={every + 0.12} x={proj(v, 960, F)[0]} y={proj(v, 960, F)[1]} r={300} c="#bfeaf2" />
          <Dust t={t} a={wd(1, 'magnet', 2) + 0.05} x={proj(v, 330, F)[0]} y={proj(v, 330, F)[1]} r={200} c="#bfeaf2" />
          <Dust t={t} a={wd(1, 'has') + 0.12} x={proj(v, 1600, F)[0]} y={proj(v, 1600, F)[1]} r={150} c="#bfeaf2" />
          <Pop t={t} a={wd(1, 'poles') - 0.1} b={n - 0.1} x={960} y={190} s={130} c={GOLD}>
            two poles
          </Pop>
          <Pop t={t} a={n + 0.1} b={s - 0.1} x={960} y={170} s={120} c="#ff9a83">
            north pole
          </Pop>
          <Pop t={t} a={s + 0.1} x={960} y={170} s={120} c="#9fd0ff">
            south pole
          </Pop>
        </Hall>
      </Iris>
    </g>
  );
};

/* a magnet on legs */
const Runner: React.FC<MagProps & {go?: number; pace?: number; dir?: number; F: number}> = ({go = 0, pace = 3, dir = 1, F, ...m}) => {
  const h = m.h || 150,
    hop = go * Math.abs(Math.sin(m.t * pace * Math.PI * 2)) * 14;
  return (
    <g>
      <ellipse cx={m.x + 8} cy={F} rx={(m.w || 430) * 0.46} ry={15} fill="#02070d" opacity=".55" />
      <Legs t={m.t} x={m.x} y={F} h={F - m.y - h * 0.4 + hop} gap={(m.w || 430) * 0.42 * Math.max(0.3, m.sx ?? 1)} go={go} pace={pace} dir={dir} />
      <Mag {...m} h={h} y={m.y - hop} />
    </g>
  );
};
/* 2  And poles have strong opinions ... Unlike poles attract. Like poles repel. */
const S2: React.FC<T> = ({t}) => {
  const strong = wd(2, 'strong') - 0.1,
    m1 = wd(2, 'North') - 0.1,
    rush = wd(2, 'rush') - 0.15,
    clang = wd(2, 'together') + 0.02,
    m2 = wd(2, 'North', 2) - 0.12,
    shove = wd(2, 'shove') - 0.02,
    big = wd(2, 'Unlike') - 0.1,
    att = wd(2, 'attract') - 0.02,
    like = wd(2, 'Like') - 0.12,
    rep = wd(2, 'repel') - 0.05;
  const F = 1010,
    y = 836,
    W = 430;
  if (t < big) {
    const flip = pr(t, m2 + 0.05, m2 + 0.45),
      trem = t > wd(2, 'north', 3) && t < shove ? Math.sin(t * 70) * 3 : 0,
      ax = kf(t, [[strong, 960], [m1 - 0.6, 960], [m1, 520]], eio),
      bx = kf(t, [[m1 - 0.75, 2300], [m1, 1420]], eo);
    let x1 = mix(ax, 742, pr(t, rush, clang, ei)),
      x2 = mix(bx, 1178 + 20, pr(t, rush, clang, ei));
    if (t > m2) {
      x1 = kf(t, [[m2, 742], [m2 + 0.4, 600], [shove - 0.05, 672]], eio) + trem;
      x2 = kf(t, [[m2, 1198], [m2 + 0.4, 1330], [shove - 0.05, 1258]], eio) - trem;
    }
    if (t > shove) {
      const k = 1 - Math.exp(-(t - shove) * 5);
      x1 = 672 - 372 * k;
      x2 = 1258 + 372 * k;
    }
    let v = fly(t, [[L(2) - 0.4, 960, 800, 2.0], [strong, 940, 800, 1.8], [m1 - 0.6, 960, 760, 1.5], [m1 + 0.1, 960, 700, 1.1], [rush, 960, 720, 1.18], [clang + 0.05, 970, 780, 1.6], [m2, 970, 780, 1.62], [m2 + 0.45, 960, 740, 1.36], [shove, 960, 760, 1.5], [shove + 0.4, 960, 660, 1.03], [big + 0.4, 960, 650, 1.05]]);
    v = hold(knock(knock(v, t, clang, 34, 0.6), t, shove, 30, 0.6));
    const puff = t > strong && t < m1 - 0.5 ? Math.abs(sn(t, 0.5)) : 0,
      nm: Mood = t > shove + 0.35 ? 'dizzy' : t > shove ? 'shock' : t > m2 + 0.3 ? 'grit' : t > clang ? 'joy' : t > m1 ? 'love' : t > strong ? 'angry' : 'smug',
      sm: Mood = t > shove ? 'shock' : t > m2 + 0.3 ? 'worry' : t > clang ? 'joy' : t > m1 - 0.3 ? 'calm' : t > strong ? 'angry' : 'smug',
      left2 = flip < 0.5 ? 'S' : 'N',
      ps = [...polesOf(x1, y, W, 0, 'S'), ...polesOf(x2, y, W, 0, left2)];
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} dim={0.16}>
          <Layer v={v}>
            <Filings t={t} ps={t > m1 - 0.7 ? ps : ps.slice(0, 2)} x0={60} x1={1900} y0={350} y1={940} step={66} reach={300} o={0.85} />
            <Runner t={t} x={x2} y={y} F={F} w={W} left={left2} sx={Math.max(0.06, Math.abs(Math.cos(flip * Math.PI)))} nm={t < m2 + 0.25 ? (t > clang ? 'joy' : 'calm') : nm} sm={t > m2 + 0.25 ? sm : t > clang ? 'joy' : t > m1 ? 'love' : 'calm'} lx={-0.9} go={(t > rush && t < clang) || (t > m1 - 0.7 && t < m1) ? 1 : 0} pace={4} dir={-1} a={t > shove && t < shove + 0.5 ? 9 : 0} seed={5} />
            <Runner t={t} x={x1} y={y} F={F} w={W} left="S" nm={nm} sm={sm} lx={t > m1 - 0.6 ? 0.9 : t > strong ? sn(t, 1) : 0} go={(t > rush && t < clang) || (t > m1 - 0.6 && t < m1) ? 1 : 0} pace={4} sy={1 + 0.07 * puff} a={t > shove && t < shove + 0.5 ? -9 : 0} seed={1} />
            {t > strong && t < m1 - 0.55 &&
              [0, 1, 2, 3].map((i) => {
                const q = ((t - strong) * 1.5 + i * 0.25) % 1,
                  d = i % 2 ? 1 : -1;
                return <Txt key={i} x={960 + d * (120 + 60 * q + i * 20)} y={730 - 120 * q} s={64} c={d > 0 ? '#ff9a83' : '#9fd0ff'} o={Math.sin(q * Math.PI)}>!</Txt>;
              })}
            {t > shove - 0.75 && t < shove && [-1, 1].map((d) => [0, 1, 2].map((i) => <path key={d + '' + i} d={`M${962 + d * (12 + i * 11)} ${y - 60 + i * 8}q${d * 22} ${60 - i * 8} 0 ${120 - i * 16}`} stroke="#ffd9cf" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9 - i * 0.25} />))}
            {t > shove && t < shove + 0.9 && [0, 1, 2, 3, 4].map((i) => [-1, 1].map((d) => <Dust key={i + '' + d} t={t} a={shove + 0.03 + i * 0.07} x={(d < 0 ? 640 : 1290) + d * i * 90} y={F - 6} r={110} c="#c9eef5" seed={i} />))}
            {t > clang - 0.02 && t < clang + 0.7 && <Sparks t={t} n={12} x={860} y={680} w={220} h={280} r={34} />}
            <Confetti t={t} a={clang} x={970} y={800} n={18} v={900} life={0.8} />
          </Layer>
          {t > clang && t < clang + 0.3 && <Rays x={proj(v, 970, y)[0]} y={proj(v, 970, y)[1]} c="#fff3c8" o={0.42 * (1 - (t - clang) / 0.3)} />}
          <Pop t={t} a={clang} b={m2} x={960} y={190} s={170} c={GOLD} r={-5}>
            CLANG!
          </Pop>
          <Pop t={t} a={shove} b={big} x={960} y={300} s={150} c="#ff9a83" r={4}>
            NO WAY!
          </Pop>
        </Hall>
      </g>
    );
  }
  // face to face, close up: watch the iron filings join up, then turn away
  const W2 = 900,
    H2 = 300,
    fl = pr(t, like, like + 0.4),
    shut = pr(t, att - 0.28, att, ei) * (1 - pr(t, like, like + 0.4)),
    push = pr(t, rep - 0.12, rep + 0.25, eo),
    gap = mix(330, 0, shut) + 330 * push + (t > like + 0.4 && t < rep ? sn(t, 0.09) * 5 : 0),
    xa = 960 - gap / 2 - W2 / 2,
    xb = 960 + gap / 2 + W2 / 2,
    lp = fl < 0.5 ? 'S' : 'N';
  const v = knock(knock(fly(t, [[big, 960, 540, 1.12], [att, 960, 540, 1.2], [like, 960, 540, 1.1], [LE(2) + 0.6, 960, 540, 1.02]]), t, att, 30, 0.5), t, rep, 26, 0.5);
  return (
    <g>
      <Paint />
      <Hall t={t} v={hold({...v, z: v.z * 1.25, cy: 620})} dim={0.52}>
        <Layer v={v}>
          <Filings t={t} ps={[{x: xa + W2 / 2 - 20, y: 560, q: 1}, {x: xa - W2 / 2, y: 560, q: -1}, {x: xb - W2 / 2 + 20, y: 560, q: lp === 'S' ? -1 : 1}, {x: xb + W2 / 2, y: 560, q: lp === 'S' ? 1 : -1}]} x0={-60} x1={1980} y0={20} y1={1080} step={62} reach={420} len={42} />
          <Mag t={t} x={xb} y={560} w={W2} h={H2} left={lp} sx={Math.max(0.05, Math.abs(Math.cos(fl * Math.PI)))} sm={t > like + 0.2 ? 'worry' : t > att ? 'joy' : 'love'} nm={t > rep ? 'grit' : t > like ? 'angry' : 'bored'} lx={-0.8} seed={5} />
          <Mag t={t} x={xa} y={560} w={W2} h={H2} left="S" nm={t > rep ? 'grit' : t > like + 0.2 ? 'angry' : t > att ? 'joy' : 'love'} sm="calm" lx={0.8} seed={1} />
          {t > att && t < att + 0.6 && <Sparks t={t} n={14} x={830} y={330} w={260} h={460} r={46} />}
        </Layer>
      </Hall>
      <Pop t={t} a={wd(2, 'poles', 2) - 0.1} b={like} x={960} y={150} s={104} c={GOLD}>
        unlike poles attract
      </Pop>
      <Pop t={t} a={wd(2, 'poles', 3) - 0.1} x={960} y={150} s={104} c="#ff9a83">
        like poles repel
      </Pop>
    </g>
  );
};

/* ---- the workshop. The bench begins at y = 905; whatever is behind it is cut off there ---- */
const Shop: React.FC<T & {v: View; back?: any; children?: any; dim?: number}> = ({t, v, back, children, dim = 0}) => (
  <g>
    <Place id="workshop" v={v} d={1}>
      {[[390, 150, 330], [1580, 140, 330], [630, 400, 170], [1287, 400, 170]].map(([x, y, r], i) => (
        <Glow key={i} x={x} y={y} r={r * (1 + 0.05 * sn(t, 0.8 + i * 0.13, i * 0.3))} c="#ffc65a" o={0.55} />
      ))}
    </Place>
    <Layer v={v}>
      <defs>
        <clipPath id="bench">
          <rect x={-200} y={-900} width={2400} height={1807} />
        </clipPath>
      </defs>
      <g clipPath="url(#bench)">{back}</g>
    </Layer>
    {dim > 0 && <rect width={1920} height={1080} fill="#140a06" opacity={dim} />}
    <Motes t={t} n={34} c="#ffe2a6" o={0.55} r={3.4} />
    {children}
  </g>
);
const SX = 900,
  SY = 1335,
  SG = 1250;
const [FX, FY] = [SX + ((298 + 459) / 2 - 376) * (SG / 1698), SY - (1702 - 512) * (SG / 1698)]; // between her fists
/* what she hopes for: one lonely pole on holiday */
const Holiday: React.FC<T & {pole: 'N' | 'S'}> = ({t, pole}) => (
  <g>
    <rect x={-400} y={-300} width={800} height={600} fill={pole === 'N' ? '#ffe2b0' : '#c4ecf5'} />
    <circle cx={pole === 'N' ? 130 : -130} cy={-60} r={62} fill={pole === 'N' ? '#ffb347' : '#fff6c8'} />
    <Rays x={pole === 'N' ? 130 : -130} y={-60} r={420} c="#fff3c8" o={0.6} a={t * 9} n={11} />
    <path d={`M-400 70Q-200 ${54 + 8 * sn(t, 1.7)} 0 70T400 70V400H-400Z`} fill={pole === 'N' ? '#4fb8c9' : '#5aa9dd'} />
    <path d="M-250 170Q-170 92 0 88Q170 92 250 170Z" fill={pole === 'N' ? '#f4d48a' : '#f5fbff'} stroke={INKY} strokeWidth={5} />
    {pole === 'N' ? (
      <g stroke={INKY} strokeWidth={5} strokeLinejoin="round">
        <path d="M-168 116Q-176 10 -140 -66L-122 -60Q-150 20 -140 118Z" fill="#a9693a" />
        {[-150, -100, -40, 20, 70].map((g, i) => (
          <path key={i} d="M0 0Q40 -34 96 0Q48 -12 0 0Z" fill="#5fae5a" transform={`translate(-130 -62) rotate(${g + 5 * sn(t, 2, i * 0.2)})`} />
        ))}
      </g>
    ) : (
      <g stroke={INKY} strokeWidth={5} strokeLinejoin="round">
        <path d="M150 120L190 20L214 60L238 34L262 124Z" fill="#e9f6fc" />
      </g>
    )}
    <g transform={`translate(6 ${52 + 5 * sn(t, 1.5)}) rotate(-7)`}>
      <Mag t={t} x={0} y={0} w={230} h={96} left="N" letters={false} faces={false} grow={{end: pole === 'N' ? 'R' : 'L', p: 0}} />
      <text x={pole === 'N' ? -78 : 78} y={20} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={54} fill="#fff" stroke={INKY} strokeWidth={5} paintOrder="stroke">
        {pole}
      </text>
      <g transform={`translate(${pole === 'N' ? 30 : -30} 0)`} stroke={INKY} strokeLinejoin="round">
        <path d="M-46 -20H46L40 8Q24 18 8 4L0 -8L-8 4Q-24 18 -40 8Z" fill="#17283a" strokeWidth={4} />
        <path d="M-32 -12L-18 4M14 -12L28 4" stroke="#7fc9ea" strokeWidth={5} />
        <path d="M-20 24Q0 40 22 22" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    </g>
  </g>
);

/* 3  So let us be clever ... One piece should be all north. The other piece should be all south. */
const S3: React.FC<T> = ({t}) => {
  const clever = wd(3, 'clever'),
    take = wd(3, 'Take') - 0.1,
    got = wd(3, 'bar') + 0.05,
    snap = wd(3, 'snap') - 0.15,
    half = wd(3, 'half'),
    one = wd(3, 'One') - 0.1,
    oth = wd(3, 'other') - 0.25;
  const rise = pr(t, L(3) - 0.05, L(3) + 0.55, back),
    strain = pr(t, snap, half + 0.1) * (1 - 0.75 * pr(t, one - 0.1, one + 0.3)),
    sh = Math.sin(t * 60) * 3.2 * strain,
    drop = pr(t, take, got, ei);
  const v = hold(knock(fly(t, [[L(3) - 0.4, 880, 558, 1.03], [take - 0.15, 930, 550, 1.05], [got + 0.2, 910, 500, 1.3], [snap, 905, 470, 1.5], [half + 0.1, FX, FY - 30, 2.25], [one + 0.45, 640, 400, 1.42], [oth - 0.15, 640, 400, 1.46], [oth + 0.45, 1230, 400, 1.42], [wd(3, 'all', 2), 1230, 400, 1.44], [wd(3, 'south') + 0.05, 930, 480, 1.05], [LE(3) + 0.5, 930, 480, 1.1]]), t, got, 14));
  const body = {x: SX, y: SY + (1 - rise) * 760, gh: SG, a: sh * 0.12 + sn(t, 2.7) * 0.5};
  const gm: Mood = t > snap && t < one ? 'shock' : 'calm';
  return (
    <g>
      <Paint />
      <Shop
        t={t}
        v={v}
        back={
          <g>
            <Sailor t={t} id="snap" {...body} mood={t < take ? 'sly' : t > snap && t < one ? 'worry' : t > one ? 'happy2' : 'sly'} lx={t > oth ? 0.8 : t > one ? -0.8 : t < take ? -0.7 : 0} ly={t > one ? -0.4 : 0.8} />
          </g>
        }
      >
        <Layer v={v}>
          {/* the magnet has a bad feeling about this, and tries to tiptoe away */}
          {t < take && (
            <Runner t={t} F={1040} x={mix(330, 700, pr(t, L(3) - 0.3, clever + 0.3, lin))} y={905 - (t > clever + 0.3 ? 8 * Math.abs(sn(t, 0.16)) : 0)} w={560} h={92} out={0.6} go={t < clever + 0.3 ? 0.8 : 0} pace={2.6} nm={t > clever + 0.25 ? 'shock' : 'worry'} sm={t > clever + 0.25 ? 'shock' : 'smug'} lx={t > clever + 0.25 ? 0.6 : 0.9} ly={t > clever + 0.25 ? -0.9 : 0} />
          )}
          {/* an idea */}
          {t > clever - 0.12 && t < take + 0.35 && (
            <g transform={`translate(${SX + 178} ${150}) scale(${popIn(t, clever - 0.12, 0.35) * (1 - pr(t, take + 0.1, take + 0.35))})`} strokeLinejoin="round">
              <Glow x={0} y={0} r={190} c="#ffe27a" o={0.95} />
              <path d="M-26 62V40Q-62 14 -62 -22A62 62 0 0 1 62 -22Q62 14 26 40V62Z" fill="#fff0a0" stroke={INKY} strokeWidth={7} />
              <path d="M-14 40L-20 -8L0 8L20 -8L14 40" fill="none" stroke="#e08a10" strokeWidth={6} />
              <path d="M-26 62H26V84Q0 100 -26 84Z" fill="#a9b6be" stroke={INKY} strokeWidth={7} />
            </g>
          )}
          {t > take && (
            <g transform={`rotate(${sh * 0.25} ${FX} ${FY})`}>
              <Mag t={t} x={mix(700, FX - 12, drop)} y={mix(905, FY + 6, drop) - Math.sin(drop * Math.PI) * 180 + sh} w={mix(560, 690, drop)} h={96} out={0.6} a={Math.sin(drop * Math.PI) * -26} nm={t > snap ? (t > one ? 'worry' : 'shock') : t > got ? 'worry' : 'shock'} sm={t > snap ? (t > one ? 'worry' : 'shock') : t > got ? 'worry' : 'shock'} lx={t > snap ? sn(t, 0.7) : 0} ly={t > got && t < snap ? -0.8 : 0} />
              {drop >= 1 && <Hands id="snap" {...body} />}
              {strain > 0.3 && t < one && [0, 1, 2, 3, 4, 5].map((i) => {
                const g = -Math.PI * (0.18 + (i / 5) * 0.64);
                return <path key={i} d={`M${FX + Math.cos(g) * 96} ${FY + Math.sin(g) * 96}L${FX + Math.cos(g) * (130 + 24 * Math.abs(sn(t, 0.3, i * 0.2)))} ${FY + Math.sin(g) * (130 + 24 * Math.abs(sn(t, 0.3, i * 0.2)))}`} stroke="#fff3c8" strokeWidth={9} strokeLinecap="round" />;
              })}
            </g>
          )}
          <ellipse cx={1330} cy={1000} rx={90} ry={10} fill="#1a0a02" opacity=".45" />
          <Gull t={t} x={1330} y={1000 - (t > got && t < got + 0.4 ? Math.sin(((t - got) / 0.4) * Math.PI) * 60 : 0)} s={1.45} mood={gm} flip goggles lx={0.8} ly={-0.6} />
          <Dream t={t} id="dn" x={330} y={272} w={520} h={350} p={popIn(t, one + 0.25, 0.5)} tx={SX - 120} ty={270}>
            <Holiday t={t} pole="N" />
          </Dream>
          <Dream t={t} id="ds" x={1490} y={272} w={520} h={350} p={popIn(t, oth, 0.5)} tx={SX + 130} ty={270}>
            <Holiday t={t} pole="S" />
          </Dream>
        </Layer>
        <Pop t={t} a={wd(3, 'all') - 0.05} x={proj(v, 330, 530)[0]} y={proj(v, 330, 530)[1]} s={74} c="#ff9a83">
          all north?
        </Pop>
        <Pop t={t} a={wd(3, 'all', 2) - 0.05} x={proj(v, 1490, 530)[0]} y={proj(v, 1490, 530)[1]} s={74} c="#9fd0ff">
          all south?
        </Pop>
      </Shop>
    </g>
  );
};

/* 4  Snap. And you are holding two complete magnets. Each half has its own north, and its own south. */
const S4: React.FC<T> = ({t}) => {
  const a = wd(4, 'Snap') - 0.06,
    two = wd(4, 'two'),
    comp = wd(4, 'complete') - 0.1,
    done = wd(4, 'magnets') + 0.1,
    each = wd(4, 'Each') - 0.15,
    n = wd(4, 'north') - 0.08,
    s = wd(4, 'south') - 0.08;
  const F = 1046,
    H = 128,
    W = 372,
    PX = [500, 1340],
    cy = F - 76 - H / 2;
  const sh = t < a ? Math.sin(t * 70) * 5 : 0;
  const fl = (i: number) => pr(t, a, two - 0.1 + i * 0.12, lin);
  const pos = (i: number) => {
    const q = fl(i),
      x0 = FX + (i ? 1 : -1) * 172;
    return {x: mix(x0, PX[i], eo(q) * 0.5 + q * 0.5), y: mix(FY + 6, cy, q * q) - Math.sin(q * Math.PI) * 210, a: q * 360 * (i ? 1 : -1), w: mix(345, W, q), h: mix(96, H, q)};
  };
  const v = hold(knock(knock(knock(fly(t, [[L(4) - 0.4, FX, FY, 2.3], [a - 0.05, FX, FY, 2.6], [a + 0.3, 930, 560, 1.03], [two, 930, 700, 1.1], [comp, 880, 820, 1.28], [done + 0.2, 930, 800, 1.22], [each + 0.1, 930, 800, 1.24], [each + 0.6, 540, 880, 1.95], [n + 0.3, 560, 880, 2.0], [n + 0.85, 1300, 880, 1.95], [s + 0.05, 1310, 880, 2.0], [LE(4) + 0.5, 1310, 880, 2.05]]), t, a, 46, 0.7), t, two - 0.1, 14, 0.3), t, two + 0.02, 14, 0.3));
  const gr = pr(t, comp, done, eio),
    cutGlow = t > two && t < done ? Math.sin(cl((t - two) / (done - two)) * Math.PI) : 0;
  return (
    <g>
      <Paint />
      <Shop
        t={t}
        v={v}
        back={t > done + 0.45 ? (
          // she ducks down for a closer look
          <Sailor t={t} id="snap" x={920} y={mix(2350, 1880, pr(t, done + 0.5, done + 0.95, back))} gh={SG} mood={t > s ? 'happy2' : t > each ? 'happy2' : 'shock'} lx={t > n + 0.5 ? 0.9 : t > each ? -0.9 : sn(t, 1)} ly={0.7} />
        ) : <Sailor t={t} id={t < a ? 'snap' : 'cheer'} x={t < a ? SX : SX - 20} y={t < a ? SY : SY + 140 - 80 * Math.sin(cl((t - a) / 0.5) * Math.PI) + 1100 * pr(t, done + 0.1, done + 0.5, ei)} gh={SG} a={sh * 0.12} mood={t < a ? 'worry' : t < done ? 'shock' : 'happy2'} lx={t < a ? 0 : sn(t, 1.6)} ly={0.9} />}
      >
        <Layer v={v}>
          <Board x0={190} x1={1650} />
          {t < a ? (
            <g>
              <Mag t={t} x={FX - 12} y={FY + 6 + sh} w={690} h={96} out={0.6} nm="shock" sm="shock" lx={sn(t, 0.4)} />
              <path d={`M${FX - 6} ${FY - 44 + sh}l-12 24l18 20l-14 22l10 22`} stroke={INKY} strokeWidth={6} fill="none" strokeDasharray="120" strokeDashoffset={120 * (1 - pr(t, L(4) - 0.3, a))} />
              <Hands id="snap" x={SX} y={SY} gh={SG} a={sh * 0.12} />
            </g>
          ) : (
            <g>
              {[0, 1].map((i) => {
                const q = fl(i),
                  p = pos(i),
                  up = q >= 1,
                  hop = up ? Math.max(0, Math.sin(cl((t - comp) / 0.3) * Math.PI)) * 26 : 0,
                  N: Mood = i === 0 ? (t < two ? 'joy' : t < comp ? 'smug' : t < done + 0.35 ? 'shock' : t > each ? 'joy' : 'bored') : 'joy',
                  S: Mood = i === 1 ? (t < two ? 'joy' : t < comp ? 'smug' : t < done + 0.35 ? 'shock' : t > each ? 'joy' : 'bored') : 'joy',
                  look = i === 0 ? 0.9 : -0.9;
                return (
                  <g key={i}>
                    <ellipse cx={PX[i] + 10} cy={F} rx={W * 0.5 * q} ry={13} fill="#1a0a02" opacity={0.5 * q} />
                    <Loops t={t} x={p.x + 8} y={p.y} w={W} p={pr(t, each, each + 0.9)} id={'h' + i} s={4.5} o={0.9} />
                    {up && <Legs t={t} x={p.x} y={F} h={90} gap={W * 0.5} />}
                    {up && t > n - 0.02 && [0, 1].map((k) => {
                      const u = (t - n) * 1.1 - k * 0.4;
                      return u > 0 && t < s - 0.1 ? <circle key={k} cx={p.x - W * 0.42} cy={p.y} r={70 + 110 * (u % 1)} fill="none" stroke="#ff8a72" strokeWidth={12 * (1 - (u % 1))} opacity={1 - (u % 1)} /> : null;
                    })}
                    {up && t > s && [0, 1].map((k) => {
                      const u = (t - s) * 1.1 - k * 0.4;
                      return u > 0 ? <circle key={k} cx={p.x + W * 0.42} cy={p.y} r={70 + 110 * (u % 1)} fill="none" stroke="#7db9ff" strokeWidth={12 * (1 - (u % 1))} opacity={1 - (u % 1)} /> : null;
                    })}
                    <Mag t={t} x={p.x} y={p.y - hop} w={p.w} h={p.h} a={up ? 0 : p.a} upright grow={{end: i ? 'L' : 'R', p: gr}} nm={N} sm={S} lx={t > two && t < done + 0.9 ? look : 0} letters={gr <= 0.01 || gr > 0.9} seed={i * 3} shine={cutGlow * 0.25} />
                    <Dust t={t} a={two - 0.1 + i * 0.12} x={PX[i]} y={F} r={190} c="#e8d3ae" seed={i} />
                    {cutGlow > 0 && <Sparks t={t} n={9} x={p.x + (i ? -W / 2 - 50 : W / 2 - 50) + (i ? 1 : -1) * gr * W * 0.4} y={p.y - 110} w={100} h={200} r={26} c={i ? '#ffb3a3' : '#b9dcff'} />}
                  </g>
                );
              })}
              <Confetti t={t} a={a} x={FX} y={FY} n={26} v={1500} life={1} />
            </g>
          )}
        </Layer>
        {t > a && t < a + 0.4 && <Rays x={proj(v, FX, FY)[0]} y={proj(v, FX, FY)[1]} c="#fff3c8" o={1 - (t - a) / 0.4} n={18} />}
        {t > a && t < a + 0.12 && <rect width={1920} height={1080} fill="#fff" opacity={0.8 * (1 - (t - a) / 0.12)} />}
        <Pop t={t} a={a} b={two - 0.1} x={960} y={170} s={210} c={GOLD} r={-6}>
          SNAP!
        </Pop>
        <Pop t={t} a={wd(4, 'magnets') - 0.1} b={each} x={960} y={150} s={110} c={GOLD}>
          two whole magnets!
        </Pop>
      </Shop>
    </g>
  );
};

/* 5  Snap them again. Four magnets ... You will never hold a single pole. They only come in pairs. */
const S5: React.FC<T> = ({t}) => {
  const s4 = wd(5, 'again') - 0.05,
    s8 = wd(5, 'Keep') + 0.02,
    down = wd(5, 'down') + 0.12,
    cr = wd(5, 'crumb'),
    never = wd(5, 'You') - 0.12,
    hold1 = wd(5, 'single') - 0.05,
    pairs = wd(5, 'They') - 0.12;
  if (t < down + 0.35) {
    // the pieces: 2, then 4, then 8. Together they are always as long as the magnet we began with
    const T0 = 1340,
      H = 176,
      F = 968,
      n = t < s4 ? 2 : t < s8 ? 4 : 8,
      born = n === 2 ? -9 : n === 4 ? s4 : s8,
      w = T0 / n,
      g = pr(t, born + 0.08, born + 0.42),
      spread = pr(t, born, born + 0.3, back),
      gapOf = (k: number) => (k === 2 ? 150 : k === 4 ? 96 : 54),
      place = (k: number, i: number) => 948 + (i - (k - 1) / 2) * (T0 / k + gapOf(k));
    const v = knock(knock(fly(t, [[L(5) - 0.4, 960, 640, 1.12], [s4, 960, 620, 1.05], [down - 0.25, 960, 640, 1.02], [down + 0.35, place(8, 5), 830, 9]]), t, s4, 30), t, s8, 30);
    return (
      <g>
        <Paint />
        <Shop t={t} v={hold({...v, z: v.z * 1.55, cx: 940 + (v.cx - 960) * 0.4, cy: 800})} dim={0.18} />
        <Layer v={v}>
          <Board x0={90} x1={1830} y={930} h={92} />
          {[...Array(n)].map((_, i) => {
            const x0 = n === 2 ? place(2, i) : place(n / 2, Math.floor(i / 2)) + (i % 2 ? 1 : -1) * (w / 2),
              x = n === 2 ? x0 : mix(x0, place(n, i), spread),
              hop = Math.sin(cl((t - born) / 0.34) * Math.PI) * (n === 2 ? 0 : 60) + (t < s4 && t > s4 - 0.35 ? Math.sin(t * 60) * 3 : 0),
              lg = 74;
            return (
              <g key={n + '_' + i}>
                <ellipse cx={x + 6} cy={F} rx={w * 0.48} ry={13} fill="#1a0a02" opacity=".5" />
                <Legs t={t} x={x} y={F - hop} h={lg + 12} gap={w * 0.46} k={1} w={8} />
                <Mag t={t} x={x} y={F - lg - H / 2 - hop} w={w} h={H} a={(i % 2 ? 1 : -1) * 6 * Math.sin(cl((t - born) / 0.34) * Math.PI)} grow={n === 2 || g >= 1 ? undefined : {end: i % 2 ? 'L' : 'R', p: g}} nm={t < born + 0.5 && n > 2 ? 'shock' : t > s4 - 0.4 && n === 2 ? 'worry' : 'joy'} sm={t < born + 0.5 && n > 2 ? 'shock' : t > s4 - 0.4 && n === 2 ? 'worry' : 'joy'} seed={i} />
              </g>
            );
          })}
          {[s4, s8].map((a, k) => [...Array(k ? 4 : 2)].map((_, i) => (
            <g key={k + '_' + i}>
              <Confetti t={t} a={a} x={place(k ? 4 : 2, i)} y={800} n={9} v={700} life={0.6} seed={i} />
              {t > a && t < a + 0.22 && <path d={`M${place(k ? 4 : 2, i) - 14} 660l26 60l-34 40l30 60l-22 60`} stroke="#fffbe0" strokeWidth={16} fill="none" strokeLinejoin="round" />}
            </g>
          )))}
        </Layer>
        {t < down && (
          <Pop key={n} t={t} a={n === 2 ? L(5) - 0.2 : born + 0.05} x={960} y={250} s={n === 2 ? 130 : 170} c={GOLD} r={-3}>
            {n === 2 ? '2 magnets' : n === 4 ? '4 magnets' : '8 magnets'}
          </Pop>
        )}
        {t > down && <rect width={1920} height={1080} fill="#fff3d8" opacity={pr(t, down + 0.1, down + 0.35)} />}
      </g>
    );
  }
  if (t < never) {
    // under the glass: even a crumb has two ends
    const v = fly(t, [[down, 960, 540, 1.3], [cr, 960, 540, 1.05], [never, 960, 560, 1.12]]),
      in1 = pr(t, down + 0.42, cr - 0.05, eo),
      gx = mix(2200, 960, in1),
      gy = mix(300, 500, in1),
      R = 350,
      cx = 960,
      cy = 520;
    return (
      <g>
        <Paint />
        <Shop t={t} v={hold({...v, z: v.z * 3.1, cx: 980, cy: 925})} dim={0.12} />
        <Layer v={v}>
          {[...Array(46)].map((_, i) => {
            const x = 960 + (rnd(i) - 0.5) * 1800,
              y = 660 + rnd(i * 3) * 420,
              s = 0.09 + 0.07 * rnd(i * 5),
              a = rnd(i * 7) * 360;
            return Math.hypot(x - cx, y - cy) < 60 ? null : (
              <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
                <ellipse cx={14} cy={40} rx={160} ry={80} fill="#1a0a02" opacity=".4" />
                <path d="M0 -92L-70 -104L-138 -62L-160 6L-122 74L-52 92L0 84Z" fill="#e5432f" stroke={INKY} strokeWidth={16} />
                <path d="M0 -92L58 -110L126 -70L164 -8L132 66L64 98L0 84Z" fill="#2f7fd6" stroke={INKY} strokeWidth={16} />
              </g>
            );
          })}
          <Crumb t={t} x={cx} y={cy} s={0.13} />
          <g transform={`translate(${gx} ${gy}) rotate(${(1 - in1) * 20})`}>
            <g transform="rotate(48)">
              <rect x={-34} y={R + 20} width={68} height={420} rx={30} fill="url(#wood)" stroke={INKY} strokeWidth={9} />
              <rect x={-40} y={R + 4} width={80} height={70} rx={12} fill="url(#brass)" stroke={INKY} strokeWidth={8} />
            </g>
            <clipPath id="glass">
              <circle r={R} />
            </clipPath>
            <g clipPath="url(#glass)">
              <circle r={R} fill="#d9a466" />
              {[...Array(9)].map((_, i) => (
                <path key={i} d={`M-400 ${-320 + i * 80 + (cy - gy)}Q0 ${-350 + i * 84 + 24 * rnd(i)} 400 ${-320 + i * 80}`} stroke="#a86f3a" strokeWidth={9} fill="none" opacity=".55" />
              ))}
              <ellipse cx={(cx - gx) * 1.4 + 20} cy={(cy - gy) * 1.4 + 130} rx={250} ry={48} fill="#3a1c08" opacity=".45" />
              <Crumb t={t} x={(cx - gx) * 1.4} y={(cy - gy) * 1.4 - Math.abs(sn(t, 0.8)) * 26} s={1.5} nm={t < cr + 0.2 ? 'shock' : 'joy'} sm={t < cr + 0.2 ? 'shock' : 'joy'} a={sn(t, 1.6) * 5} />
              <circle r={R} fill="#bfeaf5" opacity=".13" />
              <path d={`M${-R * 0.82} ${-R * 0.16}A${R * 0.84} ${R * 0.84} 0 0 1 ${R * 0.06} ${-R * 0.84}A${R * 1.2} ${R * 1.2} 0 0 0 ${-R * 0.82} ${-R * 0.16}Z`} fill="#fff" opacity=".5" />
            </g>
            <circle r={R + 12} fill="none" stroke={INKY} strokeWidth={52} />
            <circle r={R + 12} fill="none" stroke="#dca032" strokeWidth={36} />
            <circle r={R + 18} fill="none" stroke="#ffe9a0" strokeWidth={8} />
          </g>
        </Layer>
        <rect width={1920} height={1080} fill="#fff3d8" opacity={1 - pr(t, down + 0.35, down + 0.6)} />
      </g>
    );
  }
  if (t < pairs) {
    // each end tries to walk off alone
    const F = 1010,
      pull = pr(t, never, hold1 - 0.1, (x) => 1 - (1 - x) ** 2),
      snapB = t > hold1 ? Math.exp(-(t - hold1) * 5) * Math.cos((t - hold1) * 20) : 1,
      w = 520 + 760 * (t < hold1 ? pull : 1) * (t < hold1 ? 1 : snapB * 0.6 + (t < hold1 + 0.05 ? 0.4 : 0)),
      h = 190 * Math.sqrt(520 / Math.max(300, w)),
      v = hold(knock(fly(t, [[never, 960, 700, 1.3], [hold1, 960, 700, 1.05], [hold1 + 0.2, 960, 760, 1.45], [pairs + 0.3, 960, 760, 1.5]]), t, hold1 + 0.02, 30)),
      cy = F - 96 - h / 2;
    return (
      <g>
        <Paint />
        <g>
          <Shop t={t} v={hold({...v, z: v.z * 1.25})} dim={0.1} />
        </g>
        <Layer v={v}>
          <Board x0={130} x1={1790} y={958} h={94} />
          <ellipse cx={960} cy={F} rx={w * 0.47} ry={16} fill="#1a0a02" opacity=".5" />
          <Legs t={t} x={960 - w * 0.36} y={F} h={106} gap={60} go={t < hold1 ? 0.9 : 0} pace={3.4} dir={-1} />
          <Legs t={t} x={960 + w * 0.36} y={F} h={106} gap={60} go={t < hold1 ? 0.9 : 0} pace={3.4} />
          <Mag t={t} x={960} y={cy} w={w} h={h} nm={t < hold1 ? 'grit' : t < hold1 + 0.4 ? 'shock' : 'love'} sm={t < hold1 ? 'grit' : t < hold1 + 0.4 ? 'shock' : 'love'} lx={t < hold1 ? 0 : sn(t, 0.5)} />
          {t < hold1 && [-1, 1].map((d) => [0, 1, 2].map((i) => {
            const q = (t * 2 + i / 3) % 1;
            return <path key={d + '_' + i} d={`M${960 + d * (w / 2 - 20 + q * 80)} ${cy - 130 - i * 8 - q * 46}q8 16 0 22q-8 -6 0 -22`} fill="#bfe6ff" stroke={INKY} strokeWidth={2.5} opacity={1 - q} />;
          }))}
          <Dust t={t} a={hold1 + 0.06} x={960} y={F} r={230} c="#e8d3ae" />
          {t > hold1 && t < hold1 + 0.5 && <Sparks t={t} n={10} x={820} y={cy - 160} w={280} h={300} r={34} />}
        </Layer>
        <Pop t={t} a={hold1 + 0.02} b={pairs} x={960} y={190} s={150} c="#ff9a83" r={-4}>
          BOING!
        </Pop>
      </g>
    );
  }
  // a ball for magnets: nobody comes alone
  const beat = (t - pairs) / 0.6,
    v = hold(fly(t, [[pairs, 960, 760, 1.35], [wd(5, 'pairs'), 960, 660, 1.06], [LE(5) + 0.6, 960, 640, 1.03]]));
  const row = (n: number, F: number, w: number, gap: number, k: number) =>
    [...Array(n)].map((_, i) => {
      const a = pairs - 0.15 + Math.abs(i - (n - 1) / 2) * 0.09 + k * 0.08,
        x = 960 + (i - (n - 1) / 2) * gap + Math.sin(beat * Math.PI + k) * 34,
        d = land(t, a, 700, 0.3),
        hop = t > a + 0.2 ? Math.abs(Math.sin(beat * Math.PI + (i % 2) * 1.57)) * 34 : 0,
        turn = Math.cos(cl((beat - 1.1 - (i + k * 0.5) * 0.42) / 0.62) * Math.PI * 2);
      return (
        <g key={k + '_' + i}>
          <ellipse cx={x} cy={F} rx={w * 0.46} ry={12} fill="#02070d" opacity={0.5 * cl(1 + d.y / 500)} />
          <Legs t={t} x={x} y={F + d.y - hop} h={w * 0.32} gap={w * 0.4 * Math.max(0.3, Math.abs(turn))} w={8} />
          <Mag t={t} x={x} y={F - w * 0.27 - w * 0.2 + d.y - hop} w={w} h={w * 0.42} left={turn >= 0 ? 'N' : 'S'} sx={Math.max(0.06, Math.abs(turn))} a={Math.sin(beat * Math.PI + i) * 7} nm="joy" sm="joy" letters={false} seed={i} />
        </g>
      );
    });
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} dim={0.2}>
        {[-1, 0, 1].map((d) => (
          <polygon key={d} points={`${960 + d * 420 - 20},-40 ${960 + d * 420 + 20},-40 ${960 + d * 420 + 210 + sn(t, 2.2, d * 0.2) * 260},1080 ${960 + d * 420 - 210 + sn(t, 2.2, d * 0.2) * 260},1080`} fill={['#7db9ff', '#ffe9a0', '#ff9a83'][d + 1]} opacity={0.17} style={{mixBlendMode: 'screen'}} />
        ))}
        <Layer v={v}>
          {row(5, 948, 250, 350, 0)}
          {row(4, 1040, 330, 440, 1)}
        </Layer>
        <Confetti t={t} a={wd(5, 'pairs')} x={960} y={360} n={60} v={1500} life={3} />
        <Pop t={t} a={wd(5, 'come') - 0.1} x={960} y={220} s={140} c={GOLD}>
          always in pairs
        </Pop>
      </Hall>
    </g>
  );
};

/* 6  Now hang a magnet on a thread, and give it a spin ... A plain iron bar will stop anywhere. A magnet will not. */
const NORTH = -0.5, // which way north lies on the bench: to the right, and away from us
  EL = 0.36;
/** the iron bar's life: [when it is spun, turns, how long, where it happens to stop] */
const ironSpins = (): [number, number, number, number][] => [
  [wd(6, 'spin') + 0.1, 3, 2.5, 0.4],
  [wd(6, 'Spin', 2) + 0.3, 2, 1.0, 1.3],
  [wd(6, 'plain') - 0.05, 1, 0.62, -1.25 + Math.PI],
  [wd(6, 'will') - 0.2, 1, 0.62, 0.02],
  [wd(6, 'anywhere') - 0.05, 1, 0.6, 0.85],
];
const ironAt = (t: number) => {
  let th = -0.2;
  for (const [a, n, T, end] of ironSpins()) {
    if (t < a) break;
    const p = cl((t - a) / T);
    th = p >= 1 ? end : mix(th, end + Math.PI * 2 * n, 1 - (1 - p) ** 2.2);
  }
  return th;
};
const S6: React.FC<T> = ({t}) => {
  const hang = wd(6, 'hang') - 0.1,
    spin = wd(6, 'spin') + 0.1,
    set = wd(6, 'settles'),
    nth = wd(6, 'north') - 0.05,
    again = wd(6, 'Spin', 2) + 0.3,
    nth2 = wd(6, 'North', 2) + 0.02,
    iron = wd(6, 'plain') - 0.35,
    any = wd(6, 'anywhere'),
    mag = wd(6, 'magnet', 2) - 0.12,
    not = wd(6, 'not') - 0.05,
    F = 985,
    MX = 850,
    IX = 1500,
    MY = 470;
  const down = pr(t, hang - 0.3, hang + 0.75, back),
    y = MY - (1 - down) * 700,
    th = NORTH + (t < again ? settle(t - spin, 4, 2.9, 0.42, 0.9) + (t < spin ? 0.34 * Math.exp(-(t - hang) * 0.8) * Math.sin((t - hang) * 4.4) : 0) : t < mag ? settle(t - again, 2, 1.15, 0.3, 0.6) : settle(t - mag, 1, 0.9, 0.35, 0.5)),
    fast = (t > spin && t < set - 0.2) || (t > again && t < nth2) || (t > mag && t < not),
    rest = (t > nth && t < again) || (t > nth2 + 0.1 && t < mag) || t > not,
    lit = Math.max(pr(t, nth, nth + 0.2) * (1 - pr(t, again - 0.1, again)), pr(t, nth2, nth2 + 0.2) * (1 - pr(t, mag - 0.1, mag)), pr(t, not, not + 0.2)),
    ith = ironAt(t),
    marks = ironSpins().filter(([a, , T]) => t > a + T + 0.05).map((q) => q[3]);
  const v = hold(fly(t, [[L(6) - 0.4, 620, 520, 1.2], [spin - 0.5, 640, 520, 1.24], [spin + 0.4, 800, 560, 1.18], [spin + 1.2, 850, 640, 1.24], [set, 850, 645, 1.29], [nth, 850, 645, 1.3], [again - 0.5, 850, 645, 1.33], [again - 0.05, 960, 560, 1.06], [nth2 + 0.5, 950, 560, 1.1], [iron, 1010, 560, 1.12], [iron + 0.45, 1440, 610, 1.42], [any + 0.35, 1440, 615, 1.48], [mag + 0.1, 1100, 600, 1.12], [LE(6) + 0.6, 1100, 610, 1.18]]));
  const shove = (a: number) => Math.sin(cl((t - a + 0.28) / 0.6) * Math.PI) * 46 - Math.sin(cl((t - a + 0.95) / 0.7) * Math.PI) * 74,
    sx = kf(t, [[spin + 0.45, 222], [spin + 1.1, -330], [again - 0.75, -330], [again - 0.3, 222]]) + shove(spin) + shove(again) + shove(mag),
    ip = ironSpins(),
    kick = ip.reduce((s, [a], i) => (i > 1 ? s + Math.sin(cl((t - a + 0.12) / 0.3) * Math.PI) : s), 0);
  const magMood: [Mood, Mood] = fast ? ['dizzy', 'dizzy'] : t < spin - 0.2 ? ['calm', 'calm'] : rest ? ['smug', 'smug'] : ['worry', 'worry'];
  return (
    <g>
      <Paint />
      <Shop t={t} v={v} back={<Sailor t={t} id="push" x={sx} y={SY + 10} gh={SG} mood={t > iron && t < mag ? 'shock' : fast ? 'laugh' : rest ? 'happy2' : 'sly'} lx={0.6} ly={0.2} />}>
        <Layer v={v}>
          <Rose x={MX} y={F} r={222} el={EL} n={NORTH} lit={lit} />
          <Rose x={IX} y={F} r={222} el={EL} n={NORTH} marks={marks} />
          <BarShadow x={MX} y={F} L={350} W={66} th={th} el={EL} o={0.42 * down} />
          <BarShadow x={IX} y={F} L={350} W={66} th={ith} el={EL} o={0.42 * down} />
          {[MX, IX].map((x, i) => (
            <g key={i}>
              <path d={`M${x - 46} -70V-30Q${x - 46} 4 ${x} 4Q${x + 46} 4 ${x + 46} -30V-70`} fill="none" stroke={INKY} strokeWidth={20} />
              <path d={`M${x - 46} -70V-30Q${x - 46} 4 ${x} 4Q${x + 46} 4 ${x + 46} -30V-70`} fill="none" stroke="#dca032" strokeWidth={11} />
            </g>
          ))}
          <Bar3 t={t} x={IX} y={y} L={400} W={76} H={96} th={ith} el={EL} iron nm={t > iron && t < mag ? (kick > 0.1 ? 'shock' : 'bored') : 'bored'} hook={6} />
          <Bar3 t={t} x={MX} y={y} L={400} W={76} H={96} th={th} el={EL} nm={magMood[0]} sm={magMood[1]} hook={6} shine={lit * 0.6} />
          {fast && [0, 1, 2].map((i) => <ellipse key={i} cx={MX} cy={MY + 6} rx={238 + i * 16} ry={(238 + i * 16) * 0.36} fill="none" stroke="#fff3c8" strokeWidth={5} strokeDasharray="120 340" strokeDashoffset={-t * 1400 - i * 200} strokeLinecap="round" opacity={0.6 - i * 0.15} />)}
          {/* the gull does the iron bar */}
          <Gull t={t} x={1860 - kick * 150 + 14 * sn(t, 2.3)} y={640 - kick * 70 + 16 * sn(t, 1.1)} s={1.25} flip goggles fly={1} mood={kick > 0.2 ? 'joy' : t > iron ? 'worry' : 'calm'} lx={0.8} ly={-0.2} a={kick * 16} />
          {t > iron && t < mag && ip.slice(2).map(([a, , T], i) => {
            const q = t - a - T;
            return q > 0 && q < 0.5 ? (
              <Txt key={i} x={IX + [150, -170, 160][i]} y={MY - 90 - q * 70} s={110} c="#fff" o={cl(1.6 - q * 3)}>
                ?
              </Txt>
            ) : null;
          })}
          {lit > 0 && rest && <Sparks t={t} n={8} x={MX - 230} y={MY - 110} w={460} h={210} r={24} />}
        </Layer>
        <Pop t={t} a={nth} b={again - 0.15} x={960} y={118} s={100} c={GOLD}>
          north to south
        </Pop>
        <Pop t={t} a={nth2} b={iron} x={960} y={140} s={110} c={GOLD}>
          north to south, again!
        </Pop>
        <Pop t={t} a={any - 0.1} b={mag} x={960} y={140} s={110}>
          anywhere!
        </Pop>
        <Pop t={t} a={not} x={proj(v, MX, 0)[0]} y={150} s={86} c={GOLD}>
          always the same way
        </Pop>
      </Shop>
    </g>
  );
};

/* ---- leaving the Earth, or coming home to it: a place shrinks to the town it is in ---- */
const HOME: [number, number] = [77, 17];
const globe = (k: number, x: number, y: number, r: number, lon0: number, lat0: number) => {
  // k = 0 at the town's front door, 1 far away
  const R = Math.exp(mix(Math.log(9000), Math.log(r), k)),
    [sx, sy] = spot(HOME[0], HOME[1], 0, 0, R, lon0, lat0),
    [fx, fy] = spot(HOME[0], HOME[1], 0, 0, r, lon0, lat0),
    hx = mix(960, x + fx, smooth(k)),
    hy = mix(540, y + fy, smooth(k));
  return {R, x: hx - sx, y: hy - sy, hx, hy};
};
const Space: React.FC<T & {v: View}> = ({t, v}) => (
  <g>
    <Place id="space" v={v} d={0.5} />
    {[...Array(40)].map((_, i) => (
      <circle key={i} cx={rnd(i) * 1920} cy={rnd(i * 3) * 1080} r={1.5 + 2.6 * rnd(i * 5)} fill="#eaf8ff" opacity={0.3 + 0.6 * Math.abs(sn(t, 2 + rnd(i) * 2, rnd(i * 7)))} />
    ))}
  </g>
);
/** the honest small print under every picture of the Earth with needles in it */
const Scale: React.FC<{o: number; x?: number}> = ({o, x = 1735}) =>
  o > 0 ? (
    <Txt x={x} y={1042} s={38} c="#eafaff" o={o * 0.95}>
      not to scale
    </Txt>
  ) : null;
/* the gull has a bubble for this */
const SpaceGull: React.FC<T & {x: number; y: number; s?: number; a?: number; mood?: Mood}> = ({t, x, y, s = 1, a = 0, mood = 'shock'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <Gull t={t} x={-10} y={86} s={1} mood={mood} wings={0.4} lx={0.6} />
    <circle r={112} cy={8} fill="#bfeaf5" fillOpacity=".2" stroke="#eafaff" strokeWidth={6} />
    <path d="M-84 -26A90 90 0 0 1 -16 -80" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity=".8" />
  </g>
);

/* 7  Why? Because something enormous is pulling on it. The Earth itself behaves like a giant magnet. */
const S7: React.FC<T> = ({t}) => {
  const why = wd(7, 'Why'),
    go = wd(7, 'Because') - 0.1,
    out = wd(7, 'enormous') + 0.45,
    wake = wd(7, 'Earth') - 0.15,
    lines = wd(7, 'behaves') - 0.25,
    big = wd(7, 'giant') - 0.1;
  const k = pr(t, go, out + 0.5, (x) => 1 - (1 - x) ** 2.4),
    r = 300 * (1 - 0.08 * pr(t, lines, big, eio)),
    lon0 = mix(70, 84, pr(t, go, LE(7) + 1, lin)),
    g = globe(k, 960, 560, r, lon0, 14),
    shop = 1 - pr(t, go, go + 0.95, (x) => 1 - (1 - x) ** 3),
    v = hold(fly(t, [[L(7) - 0.4, 850, 480, 1.7], [why, 850, 470, 2.1], [go + 0.3, 850, 470, 1.5]])),
    v2 = fly(t, [[go, 960, 540, 1.3], [LE(7) + 0.6, 960, 540, 1]]),
    tug = Math.sin(t * 40) * 0.025 * cl((t - why + 0.2) * 3);
  return (
    <g>
      <Paint />
      {t > go && (
        <g>
          <Space t={t} v={v2} />
          <EarthLines t={t} x={g.x} y={g.y} r={g.R} p={pr(t, lines, lines + 1.6, eio)} front={false} needles />
          <Earth t={t} x={g.x} y={g.y} r={g.R} lon0={lon0} lat0={14} face={pr(t, out, out + 0.4)} awake={pr(t, wake, wake + 0.2, back)} mood={t > big ? 'joy' : t > wake + 0.9 ? 'smug' : 'calm'} lx={t < wake + 0.9 ? 0 : -0.6} ly={0} />
          <EarthLines t={t} x={g.x} y={g.y} r={g.R} p={pr(t, lines, lines + 1.6, eio)} front needles />
          {t > out && (
            <g>
              {[0, 1].map((i) => {
                const u = (t * 0.8 + i * 0.5) % 1;
                return <circle key={i} cx={g.hx} cy={g.hy} r={8 + 46 * u} fill="none" stroke="#fff3c8" strokeWidth={5 * (1 - u)} opacity={1 - u} />;
              })}
              {t > wd(7, 'pulling') - 0.1 && [0, 1, 2].map((i) => {
                const u = (t * 0.9 + i / 3) % 1,
                  [px, py] = spot(HOME[0], mix(24, 82, u), g.x, g.y, g.R, lon0, 14);
                return <path key={i} d="M-15 10L0 -9L15 10" stroke="#ffe59a" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${px} ${py}) rotate(4)`} opacity={Math.sin(u * Math.PI)} />;
              })}
              {t < wake && [0, 1, 2].map((i) => {
                const u = (t * 0.6 + i / 3) % 1;
                return <Txt key={i} x={g.x + g.R * 0.62 + u * 120} y={g.y - g.R * 0.7 - u * 130} s={34 + u * 46} o={Math.sin(u * Math.PI)}>z</Txt>;
              })}
              <Needle t={t} x={g.hx} y={g.hy} l={34} w={17} a={9 + sn(t, 0.7) * 6} face={false} />
            </g>
          )}
          <SpaceGull t={t} x={mix(1980, 1480, pr(t, wake - 0.3, big, lin))} y={300 + 40 * sn(t, 3)} s={0.95} a={-18 + (t - wake) * 14} mood={t > big ? 'joy' : 'shock'} />
        </g>
      )}
      {shop > 0.004 && (
        <g>
          <clipPath id="i7">
            <circle cx={g.hx} cy={g.hy} r={t < go ? 2200 : 1180 * shop} />
          </clipPath>
          <g clipPath="url(#i7)">
            <Shop t={t} v={v}>
              <Layer v={v}>
                <Rose x={850} y={985} r={222} el={EL} n={NORTH} lit={0.6} />
                <Bar3 t={t} x={850} y={470} L={400} W={76} H={96} th={NORTH + tug} el={EL} nm={t > why ? 'shock' : 'smug'} sm={t > why ? 'shock' : 'smug'} lx={0.9} hook={6} />
                {/* something is pulling on it */}
                {t > why - 0.05 && [0, 1, 2, 3].map((i) => {
                  const u = (t * 1.6 + i / 4) % 1,
                    [px, py] = flat(Math.cos(NORTH) * (230 + 200 * u), Math.sin(NORTH) * (230 + 200 * u), 0, EL);
                  return <path key={i} d="M-14 -22L12 0L-14 22" stroke="#ffe59a" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${850 + px} ${470 + py}) rotate(-11)`} opacity={Math.sin(u * Math.PI)} />;
                })}
              </Layer>
              <Pop t={t} a={why - 0.05} b={go + 0.3} x={960} y={190} s={210} c={GOLD}>
                Why?
              </Pop>
            </Shop>
          </g>
          {t > go && <circle cx={g.hx} cy={g.hy} r={1180 * shop} fill="none" stroke="#ffe59a" strokeWidth={12} />}
        </g>
      )}
      <Scale o={pr(t, out, out + 0.4)} />
      <Pop t={t} a={big} x={960} y={130} s={120} c={GOLD}>
        a giant magnet!
      </Pop>
    </g>
  );
};

/* 8  So the needle turns until it lines up with the Earth. The end that points north is the one we call its north pole. */
const S8: React.FC<T> = ({t}) => {
  const turn = wd(8, 'turns') - 0.15,
    lined = wd(8, 'lines') + 0.2,
    snow = wd(8, 'The', 3) - 0.12,
    pts = wd(8, 'points') - 0.1,
    call = wd(8, 'call') - 0.15,
    pole = wd(8, 'north', 2) - 0.08;
  if (t < snow) {
    const v = fly(t, [[L(8) - 0.4, 960, 540, 1.02], [turn, 880, 520, 1.12], [lined, 800, 500, 1.3], [snow, 780, 490, 1.42]]),
      // the Earth is carried over from the scene before, then makes room for the needle
      slide = pr(t, L(8) + 0.2, L(8) + 0.85, eio),
      EX = mix(960, 1340, slide),
      EY = mix(560, 575, slide),
      ER = mix(276, 300, slide),
      come = pr(t, L(8) + 0.22, L(8) + 0.72, back),
      nx = 672,
      ny = 480,
      a = 9 + (t < turn ? -128 + 10 * sn(t, 0.8) : settle(t - turn, 1.355, 1.7, 0.3, 0.6) * 57.3);
    return (
      <g>
        <Paint />
        <Space t={t} v={v} />
        <Layer v={v}>
          <EarthLines t={t} x={EX} y={EY} r={ER} p={1} front={false} needles />
          <Earth t={t} x={EX} y={EY} r={ER} lon0={84 + (t - L(8)) * 2} lat0={14} mood={t > lined || t < L(8) + 0.3 ? 'joy' : 'smug'} lx={-0.9} ly={-0.2} />
          <EarthLines t={t} x={EX} y={EY} r={ER} p={1} front needles />
          <g transform={`translate(${nx} ${ny}) scale(${come})`}>
            {/* the Earth's own direction here, and the needle feeling for it */}
            <g transform="rotate(9)">
              <path d="M0 340V-340" stroke="#ffe59a" strokeWidth={9} strokeDasharray="4 26" strokeLinecap="round" strokeDashoffset={t * 60} />
              <path d="M-26 -318L0 -352L26 -318" stroke="#ffe59a" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <Glow x={0} y={0} r={330} c="#ffd76a" o={0.25 + 0.6 * pr(t, lined, lined + 0.3)} />
            <Needle t={t} l={250} w={112} a={a} mood={t < turn ? 'worry' : t < lined ? 'dizzy' : 'joy'} lx={0.8} />
          </g>
          {t > lined && <Sparks t={t} n={10} x={nx - 150} y={ny - 270} w={300} h={520} r={30} />}
        </Layer>
        <Pop t={t} a={wd(8, 'lines') - 0.05} b={snow} x={1130} y={985} s={96} c={GOLD}>
          lined up!
        </Pop>
        <Scale o={1} x={200} />
      </g>
    );
  }
  // the north, where the red end points
  const v = hold(fly(t, [[snow, 960, 360, 1.5], [snow + 0.75, 960, 600, 1.1], [pts + 0.3, 960, 620, 1.16], [call - 0.1, 960, 640, 1.24], [call + 0.45, 960, 700, 1.75], [LE(8) + 0.7, 960, 700, 1.86]])),
    NX = 960,
    NY = 938,
    a = settle(t - snow - 0.1, 1, 1.0, 0.35, 0.6) * 57.3,
    glow = pr(t, pts, pts + 0.7),
    up = pr(t, pts + 0.1, pts + 0.55, back);
  return (
    <g>
      <Paint />
      <Place id="northland" v={v} d={1} />
      <Lit id="northland" v={v} d={1} x={960} y={180} r={1500} on={0.35 + 0.65 * glow} />
      <Layer v={v}>
        <g style={{mixBlendMode: 'screen'}}>
          {[...Array(13)].map((_, i) => {
            const x = 560 + i * 92 + 34 * sn(t, 5, i * 0.13),
              h = 190 + 110 * sn(t, 3.1, i * 0.21);
            return <path key={i} d={`M${x} ${60 + 26 * sn(t, 4, i * 0.1)}q${20 * sn(t, 2.7, i * 0.3)} ${h / 2} 0 ${h}`} stroke={['#5dffb0', '#8fffc8', '#a98bff'][i % 3]} strokeWidth={64} strokeLinecap="round" fill="none" opacity={(0.05 + 0.13 * glow) * (0.6 + 0.4 * sn(t, 2.2, i * 0.37))} />;
          })}
        </g>
        <Bear t={t} x={1330} y={1130 - 190 * up} s={0.92} mood={t > pole ? 'joy' : 'curious'} lx={t > pole ? 0 : -0.9} ly={t > pole ? 0 : 0.7} wave={pr(t, pole, pole + 0.3)} />
        <path d="M1080 1140Q1140 930 1330 950Q1560 930 1680 1140Z" fill="#dce9f2" stroke="#8fb0c8" strokeWidth={4} />
        <path d="M1130 1010Q1220 956 1330 964Q1450 960 1540 1000" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".9" />
        {/* footlights from the red tip away over the snow, to the north */}
        {[...Array(9)].map((_, i) => {
          const q = i / 8,
            y = mix(NY - 150, 640, 1 - (1 - q) ** 1.7),
            on = pr(t, pts + i * 0.07, pts + 0.25 + i * 0.07);
          return <ellipse key={i} cx={NX} cy={y} rx={mix(17, 4, q) * on} ry={mix(8, 2, q) * on} fill="#fff3c8" opacity={0.6 + 0.4 * sn(t * 1.4, 1, -q * 2)} />;
        })}
        <ellipse cx={NX} cy={NY + 18} rx={150} ry={44} fill="#27506e" opacity=".35" />
        <g transform={`translate(${NX} ${NY + 26}) scale(1 .42)`}>
          <circle r={210} fill="#d9e8f2" opacity=".55" />
          <circle r={210} fill="none" stroke="#8fb0c8" strokeWidth={6} strokeDasharray="6 24" strokeLinecap="round" />
          <path d="M0 -215L70 0L0 215L-70 0Z" transform={`rotate(${a})`} fill="#1d4766" opacity=".4" />
        </g>
        <g transform={`translate(${NX} ${NY - 34}) scale(1 .5)`}>
          <Needle t={t} l={235} w={112} a={a} face={false} />
        </g>
        <g transform={`translate(${NX} ${NY - 40})`}>
          <circle r={36} fill="url(#brassR)" stroke={INKY} strokeWidth={5} />
          <PFaceOn t={t} mood={t > pts ? 'joy' : 'dizzy'} />
        </g>
        {t > call && <ellipse cx={NX} cy={NY - 112} rx={62 + 10 * sn(t, 0.7)} ry={50 + 7 * sn(t, 0.7)} fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray="22 14" strokeDashoffset={-t * 40} />}
      </Layer>
      <Motes t={t} n={60} c="#ffffff" o={0.85} r={4.4} vx={-22} vy={46} />
      <Pop t={t} a={pts} b={call - 0.05} x={960} y={150} s={110} c="#c9ffe2">
        this way is north
      </Pop>
      <Pop t={t} a={call + 0.1} x={960} y={170} s={124} c="#ff9a83">
        its north pole
      </Pop>
    </g>
  );
};
const PFaceOn: React.FC<T & {mood: Mood}> = ({t, mood}) => <PFace t={t} r={36} mood={mood} c="#e0ab42" />;

/* 9  Put that needle in a small box, and you have a compass. Sailors in India once used one shaped like a fish, floating in a bowl. */
const S9: React.FC<T> = ({t}) => {
  const jump = wd(9, 'needle') - 0.05,
    inn = wd(9, 'small') + 0.12,
    box = wd(9, 'box') + 0.02,
    comp = wd(9, 'compass') - 0.3,
    port = wd(9, 'Sailors') - 0.12,
    used = wd(9, 'used') - 0.1,
    fish = wd(9, 'fish') - 0.12,
    flo = wd(9, 'floating') - 0.1,
    paw = wd(9, 'bowl') - 0.25;
  if (t < port) {
    const F = 1000,
      p = pr(t, jump, inn, lin),
      up = pr(t, comp - 0.1, comp + 0.4, back),
      BX = 1120,
      R = 185,
      fy = mix(0.42, 1, up),
      by = mix(F - 30, 635, up),
      br = mix(R, 300, up),
      bx = mix(BX, 960, up),
      nx = mix(560, BX, p),
      ny = mix(F - 250, F - 60, p) - Math.sin(p * Math.PI) * 420,
      shut = pr(t, box - 0.12, box + 0.02, ei);
    const v = hold(knock(knock(fly(t, [[L(9) - 0.4, 800, 700, 1.3], [jump, 800, 640, 1.2], [inn, 1000, 760, 1.35], [box, 1080, 800, 1.6], [comp, 1000, 640, 1.12], [comp + 0.4, 960, 560, 1.0], [port + 0.2, 960, 560, 1.05]]), t, inn, 12, 0.3), t, box, 14, 0.3));
    const na = t < inn ? 0 : settle(t - inn, 1.5, 1.7, 0.4, 0.7) * 57.3;
    return (
      <g>
        <Paint />
        <Shop t={t} v={v} dim={0.12 + 0.25 * up}>
          <Layer v={v}>
            <Board x0={330} x1={1590} y={940} h={104} />
            {/* the judge */}
            <Gull t={t} x={1450} y={1010} s={1.25} flip mood={t > inn ? 'joy' : 'calm'} lx={0.8} ly={-0.5} />
            {t > inn && (
              <g transform={`translate(1585 ${860 - 70 * popIn(t, inn + 0.05)}) rotate(${sn(t, 0.9) * 6}) scale(${popIn(t, inn + 0.05)})`}>
                <rect x={-7} y={30} width={14} height={120} fill="#83502a" stroke={INKY} strokeWidth={4} />
                <rect x={-78} y={-62} width={156} height={112} rx={16} fill="#fff7e2" stroke={INKY} strokeWidth={7} />
                <Txt x={0} y={28} s={88} c="#c93d33">
                  10
                </Txt>
              </g>
            )}
            {t < jump + 0.15 && <Legs t={t} x={560} y={F} h={70} gap={26} />}
            {p > 0 && up < 1 && <ellipse cx={bx} cy={F + 14} rx={R * 1.25} ry={R * 0.42} fill="#1a0a02" opacity={0.45 * (1 - up)} />}
            {p === 0 && <ellipse cx={BX} cy={F + 14} rx={R * 1.25} ry={R * 0.42} fill="#1a0a02" opacity={0.45} />}
            {up > 0 && <Rays x={bx} y={by} c="#ffe59a" o={0.4 * up} a={t * 8} />}
            <g transform={`translate(${bx} ${by}) scale(1 ${fy})`}>
              {/* the wall of the box, seen while it lies down */}
              <path d={`M${-br * 1.12} 0V${120 * (1 - up)}A${br * 1.12} ${br * 1.12} 0 0 0 ${br * 1.12} ${120 * (1 - up)}V0Z`} fill="#8a5a14" stroke={INKY} strokeWidth={7} />
              <Compass t={t} x={0} y={0} r={br} a={na} needle={t >= inn} mood={t > box + 0.3 ? 'joy' : 'dizzy'} glass={shut} glow={up * 0.6} ring={up > 0.05} />
            </g>
            {shut > 0 && shut < 1 && <ellipse cx={BX} cy={mix(F - 400, F - 30, shut)} rx={R} ry={R * 0.42} fill="#cfeef8" opacity={0.6} stroke="#fff" strokeWidth={7} />}
            {t < inn && <Needle t={t} x={nx} y={ny + (t < jump ? 14 * Math.max(0, 1 - (jump - t) / 0.2) : 0)} l={mix(180, 104, p)} w={mix(82, 48, p)} a={p * 720} sy={t < jump ? 1 - 0.08 * Math.max(0, 1 - (jump - t) / 0.2) : 1} mood={p > 0 ? 'joy' : 'smug'} lx={0.8} />}
            {t > box && t < box + 0.7 && <Sparks t={t} n={12} x={BX - 230} y={F - 160} w={460} h={230} r={34} />}
            <Dust t={t} a={inn} x={BX} y={F + 20} r={190} c="#e8d3ae" />
          </Layer>
          <Pop t={t} a={comp + 0.22} x={960} y={118} s={116} c={GOLD}>
            a compass!
          </Pop>
        </Shop>
      </g>
    );
  }
  const v = hold(fly(t, [[port - 0.1, 560, 470, 1.6], [used - 0.4, 780, 520, 1.36], [used + 0.5, 960, 600, 1.12], [fish, 960, 610, 1.1], [flo, 960, 680, 1.35], [paw, 960, 680, 1.36], [LE(9) + 0.6, 960, 680, 1.44]])),
    come = pr(t, used - 0.2, used + 0.45, back),
    BXX = 900,
    BY = 830 + (1 - come) * 700,
    fa = t < flo ? -140 : settle(t - flo + 0.1, 1.39, 1.7, 0.35, 0.8) * 57.3,
    tap = t > paw + 0.35 ? settle(t - paw - 0.35, 0, 0.01, 0.5, 0.5) * 57.3 : 0,
    cat = pr(t, flo + 0.05, flo + 0.5, back),
    reach = pr(t, paw, paw + 0.35, eio) * (1 - pr(t, paw + 0.5, paw + 0.75));
  return (
    <g>
      <Paint />
      <Place id="harbour" v={v} d={1}>
        <Glow x={60} y={600} r={330 + 14 * sn(t, 2)} c="#ffd76a" o={0.5} />
        <Shimmer t={t} y0={700} y1={1060} x0={0} x1={1080} n={70} c="#ffe2b0" o={0.55} />
        {[0, 1, 2].map((i) => (
          <Gull key={i} t={t + i * 0.37} x={200 + i * 170 + (t - port) * 45} y={330 + i * 44 + 24 * sn(t, 2.4, i * 0.3)} s={0.32 - i * 0.05} fly={1} />
        ))}
      </Place>
      <Motes t={t} n={24} c="#ffe2a6" o={0.6} r={3.4} />
      <Layer v={v}>
        <g transform={`translate(0 ${(1 - come) * 700})`}>
          <Board x0={240} x1={1680} y={900} h={130} />
          <rect x={300} y={1050} width={1320} height={160} fill="#6f431f" stroke={INKY} strokeWidth={5} />
        </g>
        {cat > 0 && <Cat t={t} x={1330} y={985 + (1 - cat) * 640} s={1.35} flip lx={0.9} ly={0.8} lick={t > flo + 0.6 && reach < 0.1 ? 0.6 + 0.4 * sn(t, 0.6) : 0} paw={reach > 0.02 ? [mix(60, 176, reach), mix(-30, -128, reach)] : undefined} mood="keen" />}
        <Bowl t={t} x={BXX} y={BY} r={250} a={fa + tap} fish={t > fish - 0.25} drop={1.5 * (1 - pr(t, fish - 0.25, fish + 0.12, ei))} mood={t > paw + 0.2 && t < paw + 0.8 ? 'shock' : t > flo + 0.9 ? 'smug' : t > fish + 0.1 ? 'dizzy' : 'joy'} ripple={cl(1 - (t - fish) * 0.4)} />
        {t > fish + 0.1 && t < fish + 0.8 && [...Array(12)].map((_, i) => {
          const q = (t - fish - 0.1) / 0.7,
            g = -Math.PI * (0.12 + (0.76 * i) / 11),
            s = 210 + 170 * rnd(i);
          return <path key={i} d="M0-14C5-5 8 0 8 5A8 8 0 0 1-8 5C-8 0-5-5 0-14Z" fill="#bdf0f2" stroke={INKY} strokeWidth={2} transform={`translate(${BXX + Math.cos(g) * s * q * 1.5} ${BY + Math.sin(g) * s * q * 1.7 + 420 * q * q}) scale(${1.9 - q})`} />;
        })}
        {/* north is away from us here: the sun is setting on the left, in the west */}
        {t > flo + 0.9 && (
          <g opacity={pr(t, flo + 0.9, flo + 1.2)}>
            {[0, 1, 2].map((i) => {
              const u = (t * 0.8 + i / 3) % 1;
              return <path key={i} d="M-24 14L0 -12L24 14" stroke="#fff3c8" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${BXX} ${BY - 170 - u * 110}) scale(${1 - 0.4 * u} ${0.8 - 0.3 * u})`} opacity={Math.sin(u * Math.PI)} />;
            })}
            <g transform={`translate(${BXX} ${BY - 330})`}>
              <rect x={-80} y={-30} width={160} height={60} rx={14} fill="#fff7e2" stroke={INKY} strokeWidth={6} />
              <Txt x={0} y={15} s={42} c="#3a2410">north</Txt>
            </g>
          </g>
        )}
      </Layer>
      <Pop t={t} a={fish + 0.25} b={flo + 0.7} x={960} y={150} s={110} c={GOLD}>
        a fish compass!
      </Pop>
    </g>
  );
};

/* 10  So on that black sea, she is not really following a needle. She is holding one very small magnet, while it answers a very, very big one. */
const S10: React.FC<T> = ({t}) => {
  const nota = wd(10, 'not'),
    holds = wd(10, 'holding') - 0.35,
    fly0 = wd(10, 'while') + 0.05,
    far = wd(10, 'answers') + 0.5,
    big = wd(10, 'big') - 0.1,
    dawn = LE(10) + 0.35,
    rec = LE(10) + 2.45;
  const gh = 1280,
    X = 700,
    Y = 1560,
    [hx, hy] = at('compass', X, Y, gh, 647, 465);
  const v = hold(fly(t, [[L(10) - 0.4, 980, 500, 1.08], [nota, 880, 500, 1.22], [wd(10, 'needle'), 900, 520, 1.36], [holds + 0.1, hx, hy, 6]])),
    p = pr(t, holds - 0.25, holds + 0.15, ei),
    bv = fly(t, [[holds - 0.2, 960, 590, 0.8], [holds + 0.5, 960, 560, 1.02], [wd(10, 'very'), 960, 560, 1.06], [wd(10, 'magnet'), 960, 460, 0.7], [fly0, 960, 460, 0.7], [fly0 + 0.6, 960, 560, 0.8]]),
    [ix, iy] = proj(v, hx, hy);
  const k = pr(t, fly0, far + 0.4, (x) => 1 - (1 - x) ** 2.4),
    lon0 = mix(76, 84, pr(t, fly0, dawn, lin)),
    r = 300,
    g = globe(k, 960, 575, r, lon0, 14),
    close = 1 - pr(t, fly0, fly0 + 0.95, (x) => 1 - (1 - x) ** 3),
    home = pr(t, dawn, dawn + 0.6, ei),
    N = 5 * sn(t, 1.9);
  const cv = fly(t, [[dawn, 760, 560, 1.5], [dawn + 1.4, 960, 540, 1.1], [rec + 1, 960, 540, 1.04]]),
    sx = mix(1500, 1050, pr(t, dawn, rec + 1.5, (x) => 1 - (1 - x) ** 1.6)),
    sy = 800 + waveY(t * 0.6, sx, 1, 12);
  return (
    <g>
      <Paint />
      {t < holds + 0.2 && (
        <g transform={`rotate(${sn(t, 3.8) * 1.4} 960 1500) scale(1.05) translate(-46 -36)`}>
          <Deck t={t} v={v} warm={0.75} storm={0.8}>
            <Layer v={v}>
              <Gull t={t} x={1250} y={806} s={1.2} flip mood={t > nota ? 'shock' : 'worry'} lx={0.9} />
              {/* what it looks like: somebody walking after a needle. That is not what is going on */}
              <Dream t={t} id="walk" x={1215} y={300} w={560} h={350} p={popIn(t, wd(10, 'sea') + 0.1, 0.45) * (1 - pr(t, holds - 0.35, holds - 0.1))} tx={X + 150} ty={330}>
                <g>
                  <rect x={-400} y={-300} width={800} height={600} fill="#cfe9ef" />
                  <circle cx={-150} cy={-70} r={46} fill="#fff6c8" />
                  <path d="M-400 88Q-200 60 0 84T400 78V400H-400Z" fill="#7fb98a" stroke={INKY} strokeWidth={5} />
                  {[0, 1, 2, 3, 4].map((i) => (
                    <ellipse key={i} cx={300 - ((t * 170 + i * 150) % 750)} cy={124 + (i % 2) * 16} rx={26} ry={6} fill="#4f8d60" />
                  ))}
                  <Legs t={t} x={96} y={108} h={46} gap={22} go={0.5} pace={2.2} w={7} k={0.9} />
                  <Needle t={t} x={96} y={-24} l={92} w={44} a={10 + 6 * sn(t, 0.45)} mood="smug" lx={0.8} />
                  <Sailor t={t} id="steer" x={-96} y={124 - 7 * Math.abs(sn(t, 0.45))} gh={236} mood="happy2" lx={0.9} a={4 * sn(t, 0.9)} />
                </g>
              </Dream>
              <Cross t={t} a={nota - 0.02} b={holds - 0.25} x={1430} y={430} s={62} />
              <Sailor t={t} id="compass" x={X} y={Y} gh={gh} mood={t > nota ? 'happy2' : 'calm'} lx={0.6} ly={0.9} a={sn(t, 3.8) * -1} />
              <Glow x={hx} y={hy} r={(150 + 90 * pr(t, nota, holds)) * (1 + 0.07 * sn(t, 0.9))} c="#ffd76a" o={0.85} />
              {[0, 1, 2].map((i) => {
                const u = (t * 0.6 + i / 3) % 1;
                return <circle key={i} cx={hx} cy={hy} r={30 + 190 * u} fill="none" stroke="#ffe59a" strokeWidth={6 * (1 - u)} opacity={(1 - u) * pr(t, nota, nota + 0.4)} />;
              })}
            </Layer>
          </Deck>
        </g>
      )}
      {t < holds && <rect width={1920} height={1080} fill="#dff3ff" opacity={0.4 * bolt(t, wd(10, 'black') + 0.05)} style={{mixBlendMode: 'screen'}} />}
      {p > 0 && t < fly0 && (
        <Iris id="i10" x={ix} y={iy} p={p}>
          <BigCompass t={t} v={bv} a={N} mood={t > wd(10, 'magnet') ? 'joy' : 'smug'} glow={1} />
        </Iris>
      )}
      {t >= fly0 && home < 1 && (
        <g>
          <Space t={t} v={fly(t, [[fly0, 960, 540, 1.25], [dawn + 0.6, 960, 540, 1]])} />
          <EarthLines t={t} x={g.x} y={g.y} r={g.R} p={pr(t, fly0 + 0.7, far + 0.9)} front={false} needles />
          <Earth t={t} x={g.x} y={g.y} r={g.R} lon0={lon0} lat0={14} face={pr(t, far - 0.2, far + 0.15)} mood={t > big ? 'joy' : 'smug'} />
          <EarthLines t={t} x={g.x} y={g.y} r={g.R} p={pr(t, fly0 + 0.7, far + 0.9)} front needles />
          {k > 0.6 && (
            <g>
              {[0, 1].map((i) => {
                const u = (t * 0.8 + i * 0.5) % 1;
                return <circle key={i} cx={g.hx} cy={g.hy} r={8 + 60 * u} fill="none" stroke="#fff3c8" strokeWidth={6 * (1 - u)} opacity={1 - u} />;
              })}
              <Needle t={t} x={g.hx} y={g.hy} l={38} w={19} a={9 + sn(t, 0.9) * 5} face={false} />
            </g>
          )}
          {close > 0.004 && (
            <g>
              <clipPath id="i10b">
                <circle cx={g.hx} cy={g.hy} r={1180 * close} />
              </clipPath>
              <g clipPath="url(#i10b)">
                <BigCompass t={t} v={bv} a={N} mood="joy" glow={1} />
              </g>
              <circle cx={g.hx} cy={g.hy} r={1180 * close} fill="none" stroke="#ffe59a" strokeWidth={12} />
            </g>
          )}
        </g>
      )}
      <Pop t={t} a={wd(10, 'small') - 0.1} b={fly0} x={960} y={112} s={92}>
        one very small magnet
      </Pop>
      {home < 1 && <Scale o={pr(t, far - 0.3, far) * (1 - pr(t, dawn - 0.2, dawn))} />}
      <Pop t={t} a={big} b={dawn + 0.1} x={960} y={130} s={128} c={GOLD}>
        one very big one
      </Pop>
      {home > 0 && (
        <Iris id="i10c" x={g.hx} y={g.hy} p={home}>
          <Place id="calm" v={cv} d={0.6} />
          <Rays x={proj(cv, 1330, 560)[0]} y={proj(cv, 1330, 560)[1]} c="#fff3c8" o={0.22} a={t * 4} />
          <Glow x={proj(cv, 700, 480)[0]} y={proj(cv, 700, 480)[1]} r={90 + 20 * sn(t, 1.2)} c="#fff0a8" o={0.9} />
          <Shimmer t={t} y0={690} y1={1040} n={80} c="#fff0c0" o={0.7} />
          <Layer v={cv}>
            <ellipse cx={sx} cy={sy + 62} rx={300} ry={26} fill="#0d3342" opacity=".45" />
            <Ship t={t} x={sx} y={sy} s={0.84} a={1.6 * sn(t, 2.8)} flip crew="happy" night={false} wind={0.7} />
            <Wave t={t * 0.55} y={842} k={1} amp={13} c="url(#dawnW)" foam="#ffeccb" o={0.92} />
            {[0, 1, 2].map((i) => (
              <Gull key={i} t={t + i * 0.4} x={sx - 420 - i * 110 - (t - dawn) * 22} y={470 + i * 70 + 22 * sn(t, 2.2, i * 0.3)} s={0.62 - i * 0.12} fly={1} flip mood="joy" />
            ))}
          </Layer>
          <Confetti t={t} a={dawn + 0.6} x={960} y={330} n={70} v={1500} life={3} />
        </Iris>
      )}
      <Pop t={t} a={dawn + 0.75} b={rec} x={960} y={170} s={150} c={GOLD}>
        home!
      </Pop>
      <Recap
        t={t}
        a={rec}
        rows={['Every magnet has a north pole and a south pole.', 'Unlike poles attract. Like poles repel.', 'Cut a magnet: the poles still come in pairs.', 'A hanging magnet settles north to south.', 'A compass answers the Earth, a giant magnet.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#ffb45a', 960, 560]},
  {C: S4, k: 'cut'},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#ffd23a', 960, 700]},
  {C: S7, k: 'cut'},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#e5432f', 960, 520]},
  {C: S10, from: ['#dca032', 900, 640]},
];
