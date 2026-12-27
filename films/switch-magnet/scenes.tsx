// "How Does a Giant Magnet Let Go?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Cross, GOLD, Glow, L, LE, Motes, Pic, Place, Point, Poof, Pop, Rays, Recap, Sparks, Streaks, Tag, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Bang, Barrier, Belt, BigCrane, Bird, Boy, CELL, Car, Cell, Clip, Coil, Compass, Crowd, Cushion, EMag, FIELD, Field, Giant, Hand, INKY, LineField, MiniCompass, Nail, Paint, Photo, ROOF, SWITCH, Shade, Shoe, Stuff, Sun, Switch, Thought, Tiny, ToyCrane, Window, Wire, WireGuy, hook, hop, knob, popIn, ring, type ClipFeel, type Pose} from './cast';

type T = {t: number};
const lin = (x: number) => x;
const WHITE = {c: '#fff', edge: INKY};

/* a round window that opens (or shuts) on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#fff'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2150} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={Math.min(30 * (1 - p) + 8, p * 900)} />}
    </g>
  );

/* ---- the sets: everything in them is pinned to the painting ---- */
const Yard: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <Place id="yard" v={v} d={1}>
    <Clouds t={t} y={200} n={4} v={26} c="#ffffff" o={0.7} s={0.8} />
    {[0, 1, 2].map((i) => (
      <Bird key={i} t={t + i * 0.3} x={((t * 70 + i * 90) % 2300) - 150} y={150 + i * 34 + sn(t, 3, i * 0.2) * 20} s={0.8} />
    ))}
    <Belt t={t} />
    {children}
  </Place>
);
const Room: React.FC<{t: number; v: View; id: string; children?: any}> = ({t, v, id, children}) => (
  <g>
    <Place id="room" v={v} d={1}>
      <Window t={t} id={'win' + id} rects={[[684, 98, 262, 314], [968, 98, 268, 314], [682, 452, 556, 120]]} />
      <Sun t={t} x={760} />
      {children}
    </Place>
    <Motes t={t} n={24} c="#fff3c4" o={0.8} r={3.6} />
  </g>
);
const Fair: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="fair" v={v} d={1}>
      <Sun t={t} x={700} w={170} />
      {[0, 1, 2, 3, 4].map((i) => {
        const y = 760 - ((t * 46 + i * 230) % 1000);
        return (
          <g key={i} transform={`translate(${[300, 640, 1290, 1560, 1010][i] + sn(t, 4, i * 0.2) * 16} ${y})`} stroke={INKY} strokeWidth={3.500} opacity={cl((y + 160) / 120)}>
            <path d={`M0 34Q${sn(t, 1.7, i * 0.3) * 9} 62 0 96`} fill="none" strokeWidth={2.500} />
            <ellipse rx={25} ry={31} fill={['url(#mRed)', 'url(#mYel)', 'url(#mBlue)', 'url(#mLilac)', 'url(#mRed)'][i]} />
            <ellipse cx={-9} cy={-12} rx={5} ry={8} fill="#fff" stroke="none" opacity=".75" />
          </g>
        );
      })}
      {children}
    </Place>
    <Motes t={t} n={26} c="#fff3c4" o={0.85} r={3.6} />
  </g>
);

const DESK = 922; // where the table begins, in the room and at the fair
/** the boy behind the table with his finger on the knob of a switch */
const Presser: React.FC<{t: number; x: number; y: number; s: number; closed: number; mood: any; gh?: number; lx?: number; ly?: number; pop?: number}> = ({t, x, y, s, closed, mood, gh = 690, lx = 0.6, ly = 0.3, pop}) => {
  const k = gh / 1291,
    [kx, ky] = knob(x, y, s, closed);
  return <Boy t={t} id="press" x={kx - (553 - 361) * k} y={ky + 4 + (1234 - 685) * k} gh={gh} mood={mood} lx={lx} ly={ly} cut={DESK} pop={pop} />;
};
const at0 = (x: number, y: number, s: number, p: P): P => [x + p[0] * s, y + p[1] * s];

/* 0  In a scrapyard, a crane can pick up a car with a magnet ... How do you make it let go? */
const S0: React.FC<T> = ({t}) => {
  const clang = wd(0, 'pick'),
    up = wd(0, 'up'),
    hard = wd(0, 'Here') - 0.2,
    how = wd(0, 'How'),
    go = wd(0, 'go');
  const shake = t > how - 0.1 && t < go - 0.05 ? cl((t - how + 0.1) * 3) * cl((go - 0.05 - t) * 6) : 0;
  const my = kf(t, [[0, 330], [clang - 0.5, 600], [clang, 640], [up, 652], [up + 1.6, 330], [wd(0, 'easy'), 320], [hard + 0.5, 350]]) + shake * Math.sin(t * 34) * 20,
    sw = sn(t, 3.1) * (t < clang ? 3.5 : 2.6) * cl(1.2 - shake) + shake * Math.sin(t * 21) * 9 + (t > clang ? 5 * (ring(t, clang, 0.5, 3) - 0) : 0),
    fly0 = pr(t, clang - 0.16, clang, ei),
    ground = 962,
    held = my + ROOF * 0.95 + 4,
    g = (sw * Math.PI) / 180,
    cx = 950 - Math.sin(g) * (420 + ROOF * 0.95) * (t > clang ? 1 : 0),
    cy = t < clang ? mix(ground, held, fly0) : my - 420 + Math.cos(g) * (420 + ROOF * 0.95) + 4;
  let v = fly(t, [[0, 950, 300, 1.5], [0.7, 950, 380, 1.5], [clang - 0.4, 950, 700, 1.42], [clang, 950, 700, 1.46], [up + 0.2, 950, 680, 1.4], [wd(0, 'That') - 0.1, 930, 460, 1.42], [wd(0, 'part'), 930, 440, 1.52], [hard, 930, 450, 1.5], [hard + 0.7, 1000, 540, 1.02], [how, 1010, 540, 1.06], [go + 0.1, 1060, 540, 1.12], [LE(0) + 0.8, 1100, 540, 1.16]]);
  v = knock(knock(v, t, clang, 30, 0.6), t, go, 6);
  const peek = popIn(t, hard + 0.7, 0.5);
  return (
    <g>
      <Paint />
      <Yard t={t} v={v}>
        {/* he looks out from behind the pressed blocks */}
        <clipPath id="peek">
          <rect x={1160} y={0} width={560} height={606} />
        </clipPath>
        <g clipPath="url(#peek)">{peek > 0 && <Boy t={t} id="shock" x={1450} y={mix(1300, 955, peek)} gh={640} mood={t > go - 0.1 ? 'shock' : 'happy2'} lx={-0.9} ly={-0.1} pop={go} />}</g>
        <BigCrane t={t} x={290} y={968} tip={[950, 50 + shake * Math.sin(t * 50) * 6]} shake={shake} mood={t > go ? 'worry' : shake ? 'worry' : t > hard ? 'calm' : 'happy2'} lx={0.8} ly={t > up ? -0.6 : 0.4} />
        <Shade x={950} y={966} w={mix(300, 210, pr(t, up, up + 1.6))} o={0.24} />
        <g transform={`translate(950 ${my - 420}) rotate(${sw}) translate(-950 ${-(my - 420)})`}>
          <Giant t={t} x={950} y={my} top={-80} on={t > clang - 0.3 ? 1 : 0} />
        </g>
        <Car
          t={t}
          x={cx}
          y={cy}
          s={0.95}
          a={t < clang ? fly0 * -4 : sw}
          feel={t < clang - 0.55 ? 'nap' : t < up + 0.9 ? 'shock' : t < hard ? 'joy' : t < go - 0.1 ? (shake ? 'shock' : 'calm') : 'bored'}
          lx={t > go - 0.1 ? -0.9 : t > hard ? 0.7 : 0}
          ly={t < clang ? -0.9 : t > go - 0.1 ? 0.2 : 0.3}
          watch={popIn(t, go - 0.02, 0.4)}
          shade={t < clang ? 1 - fly0 : 0}
        />
        <Bang t={t} a={clang} x={950} y={654} r={330} n={16} />
        <Poof t={t} a={clang - 0.1} x={950} y={975} r={130} n={12} c="#f2ead8" />
        {t < clang - 0.5 &&
          [0, 1, 2].map((i) => {
            const q = (t * 0.6 + i / 3) % 1;
            return (
              <g key={i} opacity={Math.sin(q * Math.PI)}>
                {['#fff', INKY].map((c, k) => (
                  <path key={c} d={`M${1060 + q * 90} ${690 - q * 110}h${22 + q * 18}l${-22 - q * 18} ${26 + q * 20}h${22 + q * 18}`} fill="none" stroke={c} strokeWidth={k ? 7 : 19} strokeLinejoin="round" strokeLinecap="round" />
                ))}
              </g>
            );
          })}
      </Yard>
      {t > wd(0, 'That') - 0.2 && t < hard + 0.3 && <Streaks t={t} n={9} v={900} c="#fff" o={0.6 * cl((t - wd(0, 'That')) * 3) * cl((hard + 0.3 - t) * 4)} y0={80} y1={900} h={9} />}
      <Pop t={t} a={clang} b={clang + 0.8} x={470} y={250} s={150} c={GOLD} edge={INKY} r={-6}>
        CLANG!
      </Pop>
      <Pop t={t} a={go - 0.1} x={1500} y={880} s={150} c={GOLD} edge={INKY} r={-3}>
        let go?
      </Pop>
    </g>
  );
};

/* 1  Because a magnet does not let go ... It is a hand that can never open. */
const S1: React.FC<T> = ({t}) => {
  const slip = wd(1, 'go'),
    held = wd(1, 'held'),
    hnd = wd(1, 'It') - 0.25,
    snap = wd(1, 'open') + 0.05;
  const HX = 1572,
    HY = 716,
    pull = t < slip ? cl((t - L(1) + 0.25) * 2) * (0.75 + 0.25 * Math.sin(t * 13)) : 0,
    tug = t > hnd && t < snap ? pr(t, hnd + 0.2, hnd + 0.75, eio) * (0.94 + 0.06 * Math.sin(t * 19)) : t >= snap ? ring(t, snap, 0.3, 7) * 0.5 : 0;
  const v = knock(knock(fly(t, [[L(1) - 0.4, 1180, 600, 1.12], [slip - 0.2, 1300, 640, 1.34], [slip + 0.6, 1290, 640, 1.3], [held, 1380, 600, 1.42], [wd(1, 'years') + 0.4, 1400, 610, 1.52], [hnd + 0.3, 1360, 640, 1.42], [snap - 0.1, 1370, 650, 1.52], [snap + 0.35, 1280, 620, 1.2], [LE(1) + 0.6, 1270, 610, 1.24]]), t, slip, 12), t, snap, 16);
  const years = pr(t, held, hnd, lin),
    flick = t > held && t < hnd ? 0.5 + 0.5 * Math.sin((t - held) * 13) : 0;
  const pose: Pose = t < slip ? 'shake' : t < hnd ? 'think' : t < snap ? 'shake' : 'shock';
  const flung = pr(t, snap, snap + 0.35, eo);
  const vine = (q: number): P => [1296 - Math.sin(q * 9) * 16, 190 + q * 660];
  return (
    <g>
      <Paint />
      <Place id="kitchen" v={v} d={1}>
        <Window t={t} id="kwin" rects={[[672, 112, 118, 122], [802, 112, 160, 122], [976, 112, 116, 122], [672, 246, 118, 122], [802, 246, 160, 122], [976, 246, 116, 122]]} />
        <Sun t={t} x={640} w={130} />
        {/* the years go by: a plant climbs down the side of the fridge */}
        <g>
          <path d="M1262 172L1272 118H1348L1358 172Z" fill="url(#mWhite)" stroke={INKY} strokeWidth={4.500} strokeLinejoin="round" transform="translate(48 0)" />
          {[...Array(26)].map((_, i) => {
            const q = i / 26,
              k = cl((mix(0.12, 1.05, years) - q) * 9);
            if (k <= 0) return null;
            const [x, y] = i < 6 ? ([1340 + (i - 3) * 13, 118 - (i % 2) * 22] as P) : vine((i - 6) / 20);
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 40 : 140) + sn(t, 2.3, i * 0.1) * 8}) scale(${k})`}>
                <path d="M0 0Q22 -20 46 0Q22 20 0 0Z" fill={i % 3 ? '#7cc77a' : '#a5db8b'} stroke="#2f6b52" strokeWidth={3.500} />
                <path d="M6 0H34" stroke="#2f6b52" strokeWidth={2.500} />
              </g>
            );
          })}
        </g>
        {/* a calendar loses its pages */}
        <g transform="translate(1540 330)" stroke={INKY} strokeWidth={4.500} strokeLinejoin="round">
          <rect x={-74} y={-92} width={148} height={150} rx={9} fill="#fff" />
          <path d="M-74 -56V-83Q-74 -92 -65 -92H65Q74 -92 74 -83V-56Z" fill="url(#mRed)" />
          {[...Array(15)].map((_, i) => (
            <rect key={i} x={-58 + (i % 5) * 25} y={-42 + Math.floor(i / 5) * 30} width={16} height={18} rx={4} fill={i === Math.floor(t * 9) % 15 && t > held && t < hnd ? '#ff6f61' : '#d7e3f3'} stroke="none" />
          ))}
          {t > held - 0.1 &&
            [...Array(13)].map((_, i) => {
              const q = (t - held - i * 0.17) / 1.25;
              if (q < 0 || q > 1) return null;
              return (
                <g key={i} transform={`translate(${-q * (260 + rnd(i) * 460)} ${-q * 240 + q * q * (520 + rnd(i * 3) * 300)}) rotate(${-q * 300 * (0.5 + rnd(i * 5))}) scale(${1 - q * 0.25} ${Math.abs(Math.cos(q * 8 + i)) * 0.7 + 0.3})`} opacity={cl((1 - q) * 4)}>
                  <rect x={-66} y={-54} width={132} height={104} rx={6} fill="#fff" />
                  <path d="M-46 -30H46M-46 -4H46M-46 22H20" stroke="#a9bbd6" strokeWidth={7} strokeLinecap="round" />
                </g>
              );
            })}
        </g>
        <Shade x={pose === 'think' ? 1130 : 1290} y={1046} w={130} />
        <Photo t={t} x={HX - 2 - pull * 5} y={690} a={pull * 9} curl={pull * -5} />
        <Hand t={t} x={HX} y={HY} s={0.9} a={pull * 3 + sn(t, 3.3) * 0.8} tug={tug} mood={t > snap ? 'laugh' : 'sly'} lx={-0.8} ly={0.1} />
        {pose === 'shake' ? (
          <Boy t={t} id="shake" x={1362 - pull * 14 - tug * 12} y={t < slip ? 1046 : 1030} gh={640} a={-pull * 5 - tug * 7} mood={t < slip ? 'worry' : 'worry'} lx={0.9} ly={-0.1} />
        ) : pose === 'think' ? (
          <Boy t={t} id="think" x={mix(1320, 1130, pr(t, slip, slip + 0.45, eo))} y={1046 - hop(t, slip, 0.4) * 46} gh={640} mood={t < slip + 0.7 ? 'shock' : 'calm'} lx={0.9} ly={t > held ? -0.3 : 0.2} pop={slip + 0.4} />
        ) : (
          <Boy t={t} id="shock" x={mix(1290, 1040, flung)} y={1046 - hop(t, snap, 0.45) * 90} gh={640} a={-10 * ring(t, snap + 0.1, 1.2, 3) * (t > snap + 0.1 ? 1 : 0)} mood="shock" lx={0.9} pop={snap + 0.42} />
        )}
        <Bang t={t} a={snap} x={1450} y={660} r={150} />
        <Poof t={t} a={snap + 0.4} x={1040} y={1040} r={120} n={8} c="#fff" />
        <Bang t={t} a={slip} x={1450} y={740} r={110} c="#fff" />
        {t > held && t < hnd + 0.2 && <Sparks t={t} n={7} x={1430} y={480} w={280} h={440} r={20} c="#fff" />}
      </Place>
      <rect width={1920} height={1080} fill={flick > 0.5 ? '#fff0b8' : '#a9c4ff'} opacity={0.3 * Math.abs(flick - 0.5) * 2 * cl((hnd - t) * 5) * cl((t - held) * 4)} />
      <Motes t={t} n={24} c="#fff" o={0.8} r={3.6} />
      <Point t={t} a={wd(1, 'never') - 0.1} b={LE(1) + 0.5} x={proj(v, HX + 40, 560)[0]} y={proj(v, HX, 500)[1]} dx={250} dy={-50} s={62} c="#ffe1da">
        Never!
      </Point>
    </g>
  );
};

/* the desk at its best: things that fall over. from = the moment, dir = which way */
const Topple: React.FC<{t: number; a: number; id: any; x: number; y: number; s?: number; dir?: number; half?: number}> = ({t, a, id, x, y, s = 1, dir = 1, half = 34}) => {
  const p = t < a ? 0 : pr(t, a, a + 0.34, ei),
    b = t > a + 0.34 ? Math.abs(Math.sin(((t - a - 0.34) / 0.22) * Math.PI)) * 13 * Math.exp(-(t - a - 0.34) * 6) : 0,
    pre = t > a - 0.7 && t < a ? Math.sin(t * 45) * 5 : 0;
  return (
    <g>
      <Shade x={x + dir * p * 70 * s} y={y + 2} w={mix(50, 90, p) * s} />
      <g transform={`translate(${x + dir * half * s * (1 - 0)} ${y}) rotate(${dir * (p * 90 - b) + pre}) translate(${-dir * half * s} ${-p * 4})`}>
        <Stuff id={id} x={0} y={0} s={s} />
      </g>
    </g>
  );
};

/* 2  The science fair is tomorrow, and this boy has built a crane ... It stays. */
const CX = 900,
  CY = 1002; // where the crane stands on his desk
const S2: React.FC<T> = ({t}) => {
  const and = wd(2, 'and') - 0.15,
    stop = wd(2, 'crane') + 0.2,
    up = wd(2, 'Up') + 0.05,
    shk = wd(2, 'shakes') - 0.1,
    ask = wd(2, 'asks') - 0.2,
    stay = wd(2, 'stays') - 0.55;
  const dream = 1 - pr(t, and, and + 0.5, eio);
  const cx = mix(120, CX, pr(t, and - 0.2, stop, eo)),
    shaking = t > shk && t < ask - 0.1 ? Math.min(cl((t - shk) * 6), cl((ask - 0.1 - t) * 5)) : 0,
    len = kf(t, [[stop, 40], [up - 0.22, 118], [up, 118], [up + 0.25, 118], [up + 1, 34]]),
    swing = shaking * Math.sin(t * 17) * 13 + sn(t, 2.2) * 1.6 + (t > up ? 5 * ring(t, up, 0.7, 2.4) : 0) + (t > ask ? 6 * ring(t, ask - 0.1, 0.9, 2.6) : 0),
    ss = 0.92,
    feet = hook(cx, CY, 1, 1, len + 156 * ss, swing),
    CS = 0.42,
    fly1 = pr(t, up - 0.12, up, ei),
    hung = hook(cx, CY, 1, 1, len + 156 * ss + ROOF * CS, swing),
    car: P = t < up ? [CX + 330, mix(1012, hung[1], fly1)] : hung;
  let v = fly(t, [[L(2) - 0.4, 900, 560, 1.06], [and, 900, 560, 1.12], [and + 0.5, 700, 600, 1.12], [stop, 860, 640, 1.12], [up - 0.2, 1080, 740, 1.5], [up + 0.6, 1080, 720, 1.5], [shk, 1000, 690, 1.24], [ask - 0.1, 1010, 690, 1.28], [ask + 0.5, 1090, 720, 1.42], [stay, 1110, 730, 1.46], [LE(2) + 0.6, 1130, 740, 1.56]]);
  v = knock(knock(v, t, up, 12), t, shk, 13, 1.0);
  const walking = t < stop,
    step = Math.abs(Math.sin(t * 7)) * 12,
    [fx, fy] = proj(v, 640, 400);
  const pose: Pose = walking ? 'walk' : t < shk ? 'press' : t < ask ? 'shake' : 'plead';
  return (
    <g>
      <Paint />
      <Room t={t} v={v} id="2">
        {/* behind the crane */}
        {pose === 'walk' && <Boy t={t} id="walk" x={cx - 329} y={1226 - step} gh={690} a={sn(t, 0.9) * 1.2} mood="happy2" cut={DESK} />}
        {pose === 'plead' && <Boy t={t} id="plead" x={968 + sn(t, 2.4) * 5} y={1240 - Math.abs(sn(t, 0.9)) * 9 * (t < stay ? 1 : 0)} gh={690} a={kf(t, [[ask, 0], [ask + 0.5, 4], [stay, 3]])} mood="worry" lx={0.9} ly={0.4} cut={DESK} pop={ask} />}
        <Topple t={t} a={shk + 0.25} id="pencils" x={330} y={985} dir={1} half={32} />
        <Topple t={t} a={shk + 0.45} id="rocket" x={1450} y={1040} s={1.05} dir={1} half={40} />
        <Topple t={t} a={shk + 0.62} id="cup" x={1700} y={1034} dir={1} half={32} />
        <Topple t={t} a={shk + 0.35} id="duck" x={520} y={1042} s={0.8} dir={1} half={40} />
        <ToyCrane t={t} x={cx + shaking * Math.sin(t * 40) * 6} y={CY} len={len} swing={swing} roll={(cx - CX) * 2.3} mood={t < up ? 'happy2' : shaking ? 'shock' : t > stay ? 'worry' : 'calm'} lx={0.8} ly={t > up ? -0.1 : 0.5} a={shaking * Math.sin(t * 23) * 2} />
        <Shade x={CX + 330} y={1014} w={mix(110, 76, t > up ? 1 : 0)} />
        <Car t={t} x={car[0]} y={car[1]} s={CS} toy a={t < up ? 0 : swing} feel={t < up - 0.1 ? 'calm' : t < up + 0.7 ? 'shock' : shaking ? 'joy' : t > stay ? 'proud' : 'calm'} lx={-0.8} ly={t < up ? -0.6 : 0} />
        <Shoe t={t} x={feet[0]} y={feet[1]} s={ss * (1 - pr(t, stay - 0.02, stay + 0.12))} a={swing} mood={t > stay ? 'laugh' : 'sly'} lx={-0.7} />
        {pose === 'press' && <Boy t={t} id="press" x={CX - 270} y={1236} gh={690} mood={t > up ? 'laugh' : 'happy2'} lx={0.9} ly={0.1} cut={DESK} pop={stop} />}
        {pose === 'shake' && <Boy t={t} id="shake" x={CX - 180 + Math.sin(t * 40) * 6} y={1180} gh={690} a={Math.sin(t * 23) * 2.5} mood="worry" lx={0.9} ly={-0.2} cut={DESK} />}
        <Hand t={t} x={car[0]} y={car[1] - ROOF * CS + 46} s={0.95 * popIn(t, stay)} a={swing} mood="sly" lx={-0.8} />
        <Bang t={t} a={stay + 0.08} x={car[0]} y={car[1] - ROOF * CS - 60} r={150} c="#fff" />
        <Bang t={t} a={up} x={hung[0]} y={hung[1] - ROOF * CS} r={120} />
        {t > shk && t < ask + 0.3 && [0, 1, 2].map((i) => <Bang key={i} t={t} a={shk + 0.3 + i * 0.28} x={[370, 1520, 1750][i]} y={1010} r={70} c="#fff" />)}
      </Room>
      {/* a daydream of tomorrow, which shrinks into his head */}
      {dream > 0.001 && (
        <Iris id="dream" x={mix(proj(v, cx - 300, 560)[0], fx, dream)} y={mix(proj(v, cx - 300, 560)[1], fy, dream)} p={dream}>
          <Fair t={t} v={fly(t, [[L(2) - 0.4, 960, 560, 1.32], [and + 0.4, 960, 600, 1.08]])}>
            <Boy t={t} id="cheer" x={760} y={1120 - Math.abs(sn(t, 1.1)) * 90} gh={690} mood="laugh" cut={DESK} />
            <ToyCrane t={t} x={1050} y={1012} s={0.94} len={60} swing={sn(t, 1.6) * 7} mood="happy2" />
            <Shoe t={t} x={hook(1050, 1012, 0.94, 1, 60 + 130, sn(t, 1.6) * 7)[0]} y={hook(1050, 1012, 0.94, 1, 60 + 130, sn(t, 1.6) * 7)[1]} s={0.8} a={sn(t, 1.6) * 7} mood="happy" />
            <Confetti t={t} a={L(2) - 0.1} x={960} y={330} n={70} v={1500} life={3.5} />
          </Fair>
          {[...Array(30)].map((_, i) => {
            const g = (i / 30) * Math.PI * 2;
            return <circle key={i} cx={960 + Math.cos(g) * 1090} cy={540 + Math.sin(g) * 660} r={150 + 14 * sn(t, 2.6, i * 0.13)} fill="#fff" opacity=".94" />;
          })}
        </Iris>
      )}
    </g>
  );
};

/* 3  So he does not need a stronger magnet. He needs one with an off switch. And it is hiding in a plain piece of wire. */
const S3: React.FC<T> = ({t}) => {
  const big = wd(3, 'stronger') - 0.1,
    no = wd(3, 'magnet') + 0.35,
    think = wd(3, 'he', 2) - 0.1,
    off = wd(3, 'switch') + 0.05,
    pan = wd(3, 'And') + 0.4,
    wake = wd(3, 'hiding') - 0.05,
    me = wd(3, 'wire') - 0.1;
  const X = 860,
    len = 46,
    sag = pr(t, big + 0.1, big + 0.45, back) * 7,
    tilt = t > no ? 5 + 3 * ring(t, no, 0.8, 2.5) : sag * 0.3,
    swing = sn(t, 1.9) * 3 + (t > big ? 7 * ring(t, big + 0.1, 0.6, 2.4) : 0);
  // the magnet's feet, with the crane leaning and its arm bending
  const spin = (p: P, c: P, d: number): P => {
    const g = (d * Math.PI) / 180;
    return [c[0] + (p[0] - c[0]) * Math.cos(g) - (p[1] - c[1]) * Math.sin(g), c[1] + (p[0] - c[0]) * Math.sin(g) + (p[1] - c[1]) * Math.cos(g)];
  };
  const S = 1.55,
    lean = (p: P): P => spin(spin(p, [X - 70, CY - 392], sag), [X, CY], tilt),
    f = lean(hook(X, CY, 1, 1, len + 156 * S, swing)),
    ang = sag + tilt + swing;
  const things: {id: any; x: number; y: number; dx: number; dy: number; r: number; s: number; d: number}[] = [
    {id: 'spoon', x: 1010, y: 1030, dx: -120, dy: 6, r: 62, s: 0.9, d: 0.12},
    {id: 'scissors', x: 1420, y: 1010, dx: 128, dy: -30, r: -70, s: 0.9, d: 0.05},
    {id: 'lamp', x: 1580, y: 990, dx: 150, dy: 96, r: -48, s: 0.95, d: 0.24},
  ];
  let v = fly(t, [[L(3) - 0.4, 1080, 690, 1.3], [big - 0.1, 1140, 700, 1.36], [no, 1120, 680, 1.24], [think, 960, 580, 1.12], [think + 0.5, 940, 556, 1.13], [pan - 0.1, 930, 550, 1.18], [pan + 0.6, 620, 600, 1.55], [me - 0.4, 610, 600, 1.6], [me, 600, 600, 1.6], [LE(3) + 0.6, 660, 640, 1.5]]);
  v = knock(knock(v, t, big + 0.05, 22, 0.6), t, off, 9);
  const pose: Pose = t < no - 0.05 ? 'shake' : t < think ? 'shock' : t < me ? 'think' : 'shock';
  const jump = pr(t, me + 0.42, me + 1.1, lin),
    gx = mix(462, 700, jump),
    gy = mix(590, 900, jump * jump) - Math.sin(jump * Math.PI) * 150;
  return (
    <g>
      <Paint />
      <Room t={t} v={v} id="3">
        {pose !== 'shake' && <Boy t={t} id={pose} x={t > pan ? 830 : pose === 'shock' ? 540 : 690} y={1226 - hop(t, no - 0.05, 0.4) * 40} gh={690} mood={pose === 'shock' ? 'shock' : t > think && t < off ? 'calm' : 'happy2'} lx={t > pan ? -1 : 0.9} ly={t > pan ? 0 : -0.3} cut={DESK} pop={pose === 'shock' ? (t > me ? me : no - 0.05) : think} />}
        <g opacity={1 - pr(t, think - 0.05, think + 0.2)}>
          <g transform={`rotate(${tilt} ${X} ${CY})`}>
            <ToyCrane t={t} x={X} y={CY} len={len} swing={swing} bend={sag} mood={t > big ? 'shock' : 'worry'} lx={0.8} />
          </g>
          {things.map((q) => {
            const p = pr(t, big - 0.18 + q.d, big + 0.06 + q.d, ei),
              g = (ang * Math.PI) / 180,
              tx = f[0] + q.dx * Math.cos(g) - q.dy * Math.sin(g),
              ty = f[1] + q.dx * Math.sin(g) + q.dy * Math.cos(g),
              rattle = t > big - 0.6 && p === 0 ? Math.sin(t * 48) * 4 : 0;
            return (
              <g key={q.id}>
                <Shade x={q.x} y={q.y + 3} w={52 * (1 - p)} />
                <Stuff id={q.id} x={mix(q.x, tx, p)} y={mix(q.y, ty, p)} s={q.s} a={p * (q.r + ang) + rattle} />
                <Bang t={t} a={big + 0.06 + q.d} x={tx} y={ty} r={90} c={q.d > 0.1 ? '#fff' : GOLD} />
              </g>
            );
          })}
          {(() => {
            const g = (ang * Math.PI) / 180,
              h = ROOF * 0.42;
            return <Car t={t} x={f[0] - Math.sin(g) * h} y={f[1] + Math.cos(g) * h} s={0.42} toy a={ang} feel={t > big ? 'shock' : 'bored'} lx={0.5} />;
          })()}
          <Shoe t={t} x={f[0]} y={f[1]} s={S} a={ang} mood={t > big + 0.3 ? 'laugh' : 'sly'} lx={-0.6} />
        </g>
        {pose === 'shake' && <Boy t={t} id="shake" x={X - 180 + Math.sin(t * 34) * 4} y={1180} gh={690} a={Math.sin(t * 21) * 2} mood="worry" lx={0.9} ly={0} cut={DESK} />}
        <Cross t={t} a={no - 0.15} b={think + 0.05} x={f[0]} y={f[1] - 110} s={120} />
        {/* the thought: the same crane, and a magnet with a switch */}
        <Thought t={t} a={think + 0.1} b={pan + 0.25} x={1240} y={370} s={1.12} tx={-430} ty={250}>
          {(() => {
            const c = 1 - pr(t, off - 0.05, off + 0.08),
              fall = t < off + 0.05 ? 0 : Math.min(1, ((t - off - 0.05) / 0.3) ** 2),
              b = t > off + 0.35 ? Math.abs(Math.sin(((t - off - 0.35) / 0.24) * Math.PI)) * 22 * Math.exp(-(t - off - 0.35) * 5) : 0;
            return (
              <g>
                <Shoe t={t} x={120} y={-20} s={0.8} mood={c < 0.5 ? 'happy' : 'sly'} />
                <path d="M120 -146V-190" stroke={INKY} strokeWidth={5} />
                <Car t={t} x={120} y={mix(-20 + ROOF * 0.36, 128, fall) - b} s={0.36} toy feel={c < 0.5 ? 'joy' : 'calm'} shade={fall} />
                <Switch t={t} x={-116} y={92} s={1.12} closed={c} />
              </g>
            );
          })()}
        </Thought>
        {/* the wire on the wall wakes up: who, me? */}
        <Glow x={462} y={590} r={230} c="#fff2b0" o={pr(t, pan + 0.2, wake) * (1 - jump)} />
        {t > pan - 0.2 && (
          <WireGuy
            t={t}
            x={gx}
            y={gy}
            s={1.0 + 0.28 * popIn(t, wake) + jump * 0.2}
            a={jump * 380 + sn(t, 1.6) * 3}
            awake={pr(t, wake, wake + 0.2)}
            look={kf(t, [[wake + 0.3, 0], [wake + 0.5, 1], [wake + 0.9, 1], [wake + 1.1, -1], [me - 0.1, -1], [me + 0.05, 0.9]])}
            wow={pr(t, me, me + 0.15)}
          />
        )}
      </Room>
      <Pop t={t} a={off} b={pan + 0.1} x={proj(v, 1060, 610)[0]} y={proj(v, 1060, 672)[1]} s={92} c="#ff6f61" edge="#ffffff">
        OFF
      </Pop>
      <Point t={t} a={me} b={me + 0.42} x={proj(v, 520, 545)[0]} y={proj(v, 500, 540)[1]} dx={170} dy={-150} s={62} c="#fff">
        Me?
      </Point>
    </g>
  );
};

/* 4  Join the wire to a small battery, and electric current runs through it ... it swings back. */
const SW4: [number, number, number] = [1190, 985, 1],
  CE4: [number, number, number] = [1530, 990, 0.92];
const S4: React.FC<T> = ({t}) => {
  const join = wd(4, 'Join'),
    bat = wd(4, 'battery'),
    shut = wd(4, 'electric') + 0.2,
    dive = shut + 0.12,
    run = wd(4, 'runs'),
    out = wd(4, 'compass') - 0.12,
    comp = wd(4, 'needle') - 0.25,
    sw = wd(4, 'swings') - 0.05,
    off = wd(4, 'off') + 0.05,
    dz = wd(4, 'swings', 2) + 0.35;
  const closed = pr(t, shut - 0.08, shut + 0.04, ei) * (1 - pr(t, off - 0.02, off + 0.12)),
    on = t > shut && t < off ? 1 : 0;
  const sl = at0(...SW4, SWITCH.left),
    sr = at0(...SW4, SWITCH.right),
    cp = at0(...CE4, CELL.plus),
    cm = at0(...CE4, CELL.minus);
  const main = `M${cp}Q${cp[0] + 90} ${cp[1]} ${cp[0] + 84} 1012Q${cp[0] + 70} 1050 ${cp[0] - 40} 1050H470Q392 1050 392 960V836Q392 812 420 812H1016Q1054 812 1062 ${mix(812, sl[1], 0.5)}Q1070 ${sl[1]} ${sl}`,
    link = `M${sr}Q${mix(sr[0], cm[0], 0.5)} ${sr[1] + 34} ${cm}`;
  const g1 = pr(t, join - 0.1, bat - 0.05, eio),
    roll = pr(t, join - 0.1, bat - 0.3, eio);
  // the needle: along the wire when there is no current, turned across it when there is
  const nd = t < sw ? 4 * sn(t, 1.4) * cl(sw - t) : t < off ? 68 * (1 - ring(t, sw, 0.75, 2.1)) : 68 * (t < off ? 1 : 1) * ring(t, off, 0.62, 1.15);
  const cin = pr(t, comp - 0.35, comp, eo),
    p = pr(t, dive, dive + 0.4, ei) * (1 - pr(t, out, out + 0.4, eo));
  let v = fly(t, [[L(4) - 0.4, 900, 700, 1.24], [bat - 0.2, 1080, 760, 1.24], [bat + 0.4, 1240, 800, 1.5], [shut, 1240, 800, 1.55], [dive + 0.4, 1000, 790, 1.6], [out, 800, 800, 1.6], [comp + 0.2, 800, 800, 1.5], [sw + 0.7, 790, 810, 1.58], [off - 0.1, 990, 790, 1.24], [off + 0.6, 980, 790, 1.24], [LE(4) + 0.6, 820, 800, 1.56]]);
  v = knock(knock(v, t, shut, 10), t, off, 8);
  const [ix, iy] = proj(v, 700, 812);
  const x = t < run ? 0 : (t - run) * 330;
  return (
    <g>
      <Paint />
      <Room t={t} v={v} id="4">
        <Presser t={t} x={SW4[0]} y={SW4[1]} s={SW4[2]} closed={closed} mood={on ? 'laugh' : t > off ? 'shock' : 'happy2'} lx={t > comp ? -0.9 : 0.5} ly={0.5} />
        {/* two cotton reels hold the wire above the table */}
        {[452, 992].map((q, i) => (
          <g key={q} transform={`translate(${q} 972) scale(1 ${popIn(t, join - 0.2 + i * 0.12)})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
            <Shade x={0} y={2} w={52} />
            <rect x={-30} y={-18} width={60} height={18} rx={6} fill="#ffe3c0" />
            <rect x={-20} y={-130} width={40} height={114} fill={i ? 'url(#mLilac)' : 'url(#mYel)'} />
            {[0, 1, 2, 3, 4].map((k) => (
              <path key={k} d={`M-20 ${-36 - k * 20}L20 ${-42 - k * 20}`} strokeWidth={2.500} opacity=".4" />
            ))}
            <rect x={-30} y={-148} width={60} height={18} rx={6} fill="#ffe3c0" />
          </g>
        ))}
        <Compass t={t} x={mix(-160, 722, cin)} y={962 - hop(t, comp - 0.05, 0.25) * 26} s={1.12} needle={-nd} dizzy={pr(t, dz, dz + 0.2)} mood={t > sw && t < off + 0.8 ? 'wow' : 'calm'} lx={sn(t, 1.1) * 0.8} />
        <Cell t={t} x={CE4[0]} y={CE4[1] - hop(t, bat, 0.4) * 34} s={CE4[2]} on={on} mood={on ? 'laugh' : t > off ? 'worry' : 'happy2'} lx={-0.8} />
        <Switch t={t} x={SW4[0]} y={SW4[1]} s={SW4[2]} closed={closed} />
        <Wire t={t} d={link} grow={pr(t, bat - 0.1, bat + 0.25)} on={on} w={12} />
        <Wire t={t} d={main} grow={g1} on={on} w={12} />
        {/* the presser's finger stays in front of the switch */}
        {roll < 1 && <WireGuy t={t} x={mix(1640, 470, roll)} y={mix(930, 960, roll)} s={mix(1.2, 0.5, roll)} a={-roll * 900} awake={1} look={-0.6} wow={0} />}
        <Bang t={t} a={shut} x={knob(...SW4, 1)[0] - 50} y={knob(...SW4, 1)[1] + 30} r={110} />
        <Bang t={t} a={bat + 0.2} x={cm[0]} y={cm[1]} r={70} c="#fff" />
        <Bang t={t} a={off} x={knob(...SW4, 0)[0]} y={knob(...SW4, 0)[1] + 20} r={90} c="#fff" />
        {/* the pull round the wire, only while the current flows */}
        {t > sw - 0.1 &&
          [560, 884].map((q, i) => {
            const k = pr(t, sw - 0.1 + i * 0.12, sw + 0.3 + i * 0.12, back) * (1 - pr(t, off, off + 0.2));
            return k <= 0.02 ? null : (
              <g key={q} fill="none" strokeLinecap="round">
                {[46, 80].map((e) => (
                  <g key={e}>
                    <ellipse cx={q} cy={812} rx={e * 0.24 * k} ry={e * k} stroke="#fff" strokeWidth={11} opacity=".9" />
                    <ellipse cx={q} cy={812} rx={e * 0.24 * k} ry={e * k} stroke={FIELD} strokeWidth={6} strokeDasharray="20 12" strokeDashoffset={-t * 90} />
                  </g>
                ))}
              </g>
            );
          })}
      </Room>
      <Tag t={t} a={bat + 0.15} b={shut + 0.1} x={proj(v, 1540, 1075)[0]} y={Math.min(1000, proj(v, 1540, 865)[1])} c="#ffffff" fg={INKY} s={44}>
        small battery
      </Tag>
      <Iris id="i4" x={ix} y={iy} p={p} c="#ff8b3d">
        <Place id="wireworld" v={fly(t, [[dive, 960, 700, 1.5], [run + 0.2, 960, 600, 1.12], [out + 0.4, 1040, 600, 1.2]])} d={1} />
        <Motes t={t} n={34} c="#fff" o={0.9} r={4} vx={t > run ? 160 : 14} vy={-6} />
        {t > run && <Streaks t={-t} n={14} v={1100} c="#fff" o={0.55} y0={250} y1={800} h={9} />}
        <Crowd t={t} x={x} go={t > run ? 1 : 0} feel={t > run ? 'joy' : 'wait'} />
        <Pop t={t} a={wd(4, 'current') + 0.05} b={out - 0.02} x={960} y={410} s={134} {...WHITE} c="#2f8fe8" edge="#ffffff">
          electric current
        </Pop>
      </Iris>
    </g>
  );
};

/* 5  So a wire with current acts like a magnet. The space where you find that effect is called a magnetic field. No current, no field. */
const S5: React.FC<T> = ({t}) => {
  const acts = wd(5, 'acts') - 0.1,
    space = wd(5, 'The') - 0.05,
    find = wd(5, 'where'),
    name = wd(5, 'magnetic'),
    none = wd(5, 'No') - 0.3,
    dead = wd(5, 'current', 2),
    back1 = wd(5, 'no', 2) - 0.35,
    fold = wd(5, 'no', 2) + 0.05;
  const turn = pr(t, space, space + 1.5),
    gone = pr(t, fold, fold + 0.35, ei),
    opening = (i: number) => {
      const a = acts + Math.abs(i - 2) * 0.16;
      return (t < a ? 0 : pr(t, a, a + 0.6, back)) * (1 - gone);
    };
  const C: P = [mix(960, 720, turn), mix(520, 560, turn)];
  const v = knock(fly(t, [[L(5) - 0.4, 960, 540, 1.3], [acts, 960, 540, 1.12], [space, 960, 540, 1.08], [space + 1.6, 940, 550, 1.12], [name, 950, 555, 1.12], [none, 950, 560, 1.16], [back1, 800, 570, 1.12], [LE(5) + 0.6, 760, 590, 1.18]]), t, fold + 0.3, 10);
  const [ix, iy] = proj(v, ...C),
    p = pr(t, none, none + 0.34, ei) * (1 - pr(t, back1, back1 + 0.34, eo));
  const live = t < fold ? 1 : 0;
  const th = -0.5 - (t - find) * 0.42, // the swimmer drifts round with the field
    R2 = 190 * 0.95,
    plop = t < fold ? 0 : Math.min(1, ((t - fold) / 0.42) ** 2),
    sx = C[0] + Math.cos(th) * R2,
    sy0 = C[1] + Math.sin(th) * R2,
    sy = mix(sy0, 985, plop) + (plop >= 1 ? 10 + sn(t, 0.9) * 7 : 0);
  return (
    <g>
      <Paint />
      <Place id="airworld" v={v} d={0.6} />
      <Clouds t={t} y={250} n={4} v={30} c="#ffffff" o={0.6} />
      <Motes t={t} n={40} c="#ffffff" o={0.95} r={4.6} />
      <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
        <Rays x={C[0]} y={C[1]} c="#fff" o={0.35} a={t * 5} />
        {/* an ordinary magnet watches, a little jealous */}
        {t < space + 0.9 && (
          <g transform={`translate(${mix(1560, 2300, pr(t, space + 0.1, space + 0.9, ei))} ${mix(1300, 905, popIn(t, L(5) + 0.1, 0.5)) - hop(t, acts + 0.3, 0.5) * 60})`}>
            <Shoe t={t} x={0} y={0} s={1.3} a={sn(t, 2) * 3} mood={t > acts + 0.2 ? 'shock' : 'sly'} lx={-0.8} ly={-0.7} />
          </g>
        )}
        <LineField t={t} cx={C[0]} cy={C[1]} turn={turn} on={live} open={opening} />
        {[...Array(7)].map((_, i) => {
          const g = (i / 7) * Math.PI * 2 + 0.35,
            r = 190 * (i % 2 ? 1.96 : 1.34),
            a = find + i * 0.08;
          // with current every needle lies along the circle; without, they all point north again
          const tan = (g * 180) / Math.PI - 90,
            north = -90,
            d = ((tan - north + 540) % 360) - 180,
            k = t < fold ? 1 - ring(t, a + 0.15, 0.7, 2.6) : ring(t, fold, 0.7, 2.2);
          return <MiniCompass key={i} t={t} x={C[0] + Math.cos(g) * r} y={C[1] + Math.sin(g) * r * 0.98} s={popIn(t, a) * 1.02} needle={north + d * k} />;
        })}
        {t > find + 0.3 && (
          <g>
            {plop >= 1 &&
              [0, 1].map((i) => {
                const q = ((t - fold - 0.42) * 0.9 + i * 0.4) % 1.2;
                return <ellipse key={i} cx={sx} cy={1004} rx={40 + q * 130} ry={(40 + q * 130) * 0.2} fill="none" stroke="#fff" strokeWidth={7 * (1.2 - q)} />;
              })}
            <Clip t={t} x={sx} y={sy} s={0.95 * popIn(t, find + 0.3)} a={t < fold ? sn(t, 1.7) * 9 : plop < 1 ? plop * 30 : sn(t, 1.2) * 7} c={3} swim feel={t < fold ? 'joy' : 'shock'} arms={t < fold ? 0.6 + 0.4 * sn(t, 1.1) : 1} />
            {t > fold + 0.42 && t < fold + 1 &&
              [...Array(9)].map((_, i) => {
                const q = (t - fold - 0.42) / 0.58,
                  g = -Math.PI * (0.15 + (0.7 * i) / 8);
                return <ellipse key={i} cx={sx + Math.cos(g) * 150 * q} cy={992 + Math.sin(g) * 170 * q + 190 * q * q} rx={9} ry={13} fill="#7fd0f7" stroke={INKY} strokeWidth={3} opacity={1 - q} />;
              })}
          </g>
        )}
      </g>
      <Pop t={t} a={name - 0.05} b={none + 0.1} x={1500} y={620} s={88} c={FIELD} edge="#ffffff" r={-3}>
        magnetic field
      </Pop>
      <Iris id="i5" x={ix} y={iy} p={p} c="#ff8b3d">
        <Place id="wireworld" v={knock(fly(t, [[none, 960, 620, 1.36], [dead, 960, 640, 1.42], [back1 + 0.4, 960, 620, 1.3]]), t, dead, 22, 0.4)} d={1} />
        {t < dead + 0.05 && <Streaks t={-t} n={14} v={1100} c="#fff" o={0.55} y0={250} y1={800} h={9} />}
        <Motes t={t} n={24} c="#fff" o={0.9} r={4} />
        <Crowd t={t} x={330 * Math.min(t, dead) + (t > dead ? 22 * (1 - ring(t, dead, 0.3, 8)) : 0)} go={t < dead ? 1 : 0} feel={t < dead ? 'joy' : 'stop'} />
        <Pop t={t} a={dead} b={back1 + 0.2} x={960} y={400} s={150} c="#ff6f61" edge="#ffffff">
          STOP
        </Pop>
      </Iris>
    </g>
  );
};

/* a coil lying on its side: 0,0 = its middle, axis to the right */
const LyingCoil: React.FC<{t: number; n: number; r: number; p: number; w: number; on: number; children?: any}> = ({t, n, r, p, w, on, children}) => (
  <g transform={`rotate(-90) translate(0 ${(-n * p) / 2})`}>
    <Coil t={t} n={n} r={r} p={p} w={w} on={on}>
      <g transform={`translate(0 ${(n * p) / 2}) rotate(90)`}>{children}</g>
    </Coil>
  </g>
);
/* violet streams that run down the tunnel */
const VP: P = [640, 640];
const Stream: React.FC<{t: number; k: number; n?: number; vp?: P}> = ({t, k, n = 9, vp = VP}) => (
  <g fill="none" strokeLinecap="round" opacity={cl(k)}>
    {[...Array(n)].map((_, i) => {
      const g = (i / n) * Math.PI * 2 + 0.3,
        far: P = [vp[0] + Math.cos(g) * 26, vp[1] + Math.sin(g) * 22],
        near: P = [960 + Math.cos(g) * 1200, 560 + Math.sin(g) * 700],
        d = `M${near}Q${mix(far[0], near[0], 0.25)} ${mix(far[1], near[1], 0.42)} ${far}`;
      return (
        <g key={i}>
          <path d={d} stroke="#fff" strokeWidth={12 + 12 * k} opacity=".55" />
          <path d={d} stroke={FIELD} strokeWidth={5 + 7 * k} strokeDasharray="46 30" strokeDashoffset={-t * (160 + 260 * k)} opacity=".85" />
        </g>
      );
    })}
  </g>
);
/* hoops of the coil flying past us */
const Hoops: React.FC<{t: number; speed: number; vp?: P; w?: number}> = ({t, speed, vp = VP, w = 30}) => (
  <g fill="none">
    {[0, 1, 2, 3, 4].map((i) => {
      const q = (((t * speed + i / 5) % 1) + 1) % 1,
        z = q ** 3,
        r = mix(30, 1500, z),
        cx = mix(vp[0], 960, Math.min(1, z * 2.4)),
        cy = mix(vp[1], 540, Math.min(1, z * 2.4));
      return (
        <g key={i} opacity={cl(q * 5) * cl((1 - q) * 6)}>
          <circle cx={cx} cy={cy} r={r} stroke={INKY} strokeWidth={w * z * 5 + 8} />
          <circle cx={cx} cy={cy} r={r} stroke="#ff8b3d" strokeWidth={w * z * 5 + 3} />
          <circle cx={cx} cy={cy} r={r} stroke="#fff7c2" strokeWidth={w * z * 2 + 1} strokeDasharray={`0.1 ${20 + r * 0.24}`} strokeDashoffset={-t * 260} strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

/* 6  But one wire is weak. So he winds it round and round, into a coil. More turns, more pull. */
const S6: React.FC<T> = ({t}) => {
  const wind = wd(6, 'So') - 0.12,
    into = wd(6, 'into') - 0.05,
    more = wd(6, 'More') - 0.2,
    turns = wd(6, 'turns'),
    pullT = wd(6, 'more', 2);
  const tug = Math.max(0, Math.sin((t - L(6)) * 4.2)),
    n = pr(t, wind + 0.15, into + 0.1, lin) * 7,
    BX = 700,
    FY = 1226,
    k = 690 / 1291,
    hx = BX + (510 - 279) * k,
    hy = FY - (1272 - 490) * k;
  const va = fly(t, [[L(6) - 0.4, 1000, 640, 1.18], [wind, 1080, 700, 1.42]]),
    vb = fly(t, [[wind, 840, 720, 1.3], [into - 0.2, 960, 780, 1.58], [into + 0.3, 1000, 790, 1.6]]),
    vc = fly(t, [[into, 900, 560, 1.05], [more + 0.3, 780, 610, 1.5]]);
  const vd = knock(fly(t, [[more, 900, 740, 1.5], [turns + 0.6, 960, 740, 1.3], [pullT, 990, 740, 1.3], [LE(6) + 0.6, 980, 740, 1.36]]), t, pullT + 0.42, 14);
  const [cx, cy] = proj(vb, hx + 150, hy),
    pc = pr(t, into, into + 0.4, ei) * (1 - pr(t, more, more + 0.38, eo));
  const N = mix(3, 11, pr(t, more + 0.25, pullT, eio)),
    K = pr(t, more + 0.25, pullT + 0.2),
    slip = pr(t, pullT + 0.12, pullT + 0.42, ei),
    COX = 760,
    COY = 868;
  return (
    <g>
      <Paint />
      {t < wind + 0.5 && (
        <g>
          <Place id="airworld" v={va} d={0.7} />
          <Motes t={t} n={34} c="#fff" o={0.95} r={4.4} />
          <g transform={`translate(960 540) scale(${va.z}) translate(${-va.cx} ${-va.cy})`}>
            <LineField t={t} cx={900} cy={470} turn={0} on={1} n={3} R={120} w={24} open={() => 0.9 + 0.12 * sn(t, 1.1)} />
            {/* one weak ring tugs at a clip, which is not impressed */}
            <path d={`M1010 ${600}Q${1120 + tug * 10} ${660 + sn(t, 0.5) * 10} ${1248 - tug * 12} ${800}`} stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" />
            <path d={`M1010 ${600}Q${1120 + tug * 10} ${660 + sn(t, 0.5) * 10} ${1248 - tug * 12} ${800}`} stroke={FIELD} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="22 14" strokeDashoffset={t * 60} />
            <Shade x={1300} y={968} w={110} />
            <Clip t={t} x={1300 - tug * 9} y={852} s={2.1} a={-tug * 5} c={0} feel="yawn" arms={0.2} />
            {[0, 1, 2].map((i) => {
              const q = (t * 0.55 + i / 3) % 1;
              return <path key={i} d={`M${1390 + q * 80} ${770 - q * 130}h${20 + q * 18}l${-20 - q * 18} ${24 + q * 20}h${20 + q * 18}`} fill="none" stroke={INKY} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />;
            })}
          </g>
        </g>
      )}
      <Iris id="i6a" x={960} y={560} p={t < into + 0.45 ? pr(t, wind, wind + 0.42, ei) : 0} c="#ffd23a">
        <Room t={t} v={vb} id="6a">
          {/* the spool he takes it from */}
          <Shade x={1500} y={1012} w={90} />
          <path d={`M${hx + 40 + n * 26} ${hy + 34}Q${1290} ${900 + sn(t, 0.4) * 22} 1470 940`} stroke={INKY} strokeWidth={16} fill="none" />
          <path d={`M${hx + 40 + n * 26} ${hy + 34}Q${1290} ${900 + sn(t, 0.4) * 22} 1470 940`} stroke="#ff8b3d" strokeWidth={10} fill="none" />
          <g transform={`translate(1510 942) rotate(${t * -420})`}>
            <circle r={74} fill="url(#mYel)" stroke={INKY} strokeWidth={5} />
            {[62, 50, 38].map((r) => (
              <circle key={r} r={r} fill="none" stroke="#ff8b3d" strokeWidth={9} />
            ))}
            <circle r={24} fill="#fff" stroke={INKY} strokeWidth={5} />
            <path d="M0 -16V16M-16 0H16" stroke={INKY} strokeWidth={5} />
          </g>
          {/* a cardboard tube, so that the coil stays hollow */}
          <g transform={`translate(${hx + 150} ${hy + Math.sin(t * 15) * 2}) rotate(${-4 + Math.sin(t * 15) * 1.5})`}>
            <g transform={`rotate(-90) translate(0 -96)`}>
              <Coil t={t} n={n} r={35} p={27} w={14}>
                <g transform="translate(0 96) rotate(90)">
                  <rect x={-166} y={-23} width={330} height={46} fill="#ffe8cc" stroke={INKY} strokeWidth={5} />
                  <ellipse cx={164} rx={10} ry={23} fill="#d9a87a" stroke={INKY} strokeWidth={5} />
                  <rect x={-150} y={-15} width={300} height={7} fill="#fff" opacity=".7" />
                </g>
              </Coil>
            </g>
          </g>
          <Boy t={t} id="wind" x={BX + Math.sin(t * 15) * 5} y={FY + Math.cos(t * 15) * 5} gh={690} a={Math.sin(t * 15) * 1.2} mood="happy2" lx={0.9} ly={0.8} cut={DESK} />
          {[0, 1].map((i) => (
            <path key={i} d={`M${hx + 26} ${hy - 86}a62 34 0 1 1 50 40`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 15 + i * 2)} transform={`rotate(${Math.sin(t * 15) * 10 + i * 9} ${hx + 60} ${hy - 60})`} />
          ))}
        </Room>
      </Iris>
      {t > more - 0.1 && (
        <Room t={t} v={vd} id="6b">
          <Boy t={t} id="wind" x={430} y={1220 + Math.cos(t * 17) * 6} gh={690} a={Math.sin(t * 17) * 1.6} mood="laugh" lx={0.9} ly={0.6} cut={DESK} />
          {/* what they hold on to */}
          <Shade x={1530} y={1000} w={90} />
          <g transform={`translate(1530 998) rotate(${-K * 5 + sn(t, 0.2) * K * 1.5})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
            <rect x={-17} y={-290} width={34} height={280} rx={8} fill="#ffd9a8" />
            <path d="M-6 -276V-30" stroke="#fff" strokeWidth={6} opacity=".7" />
            <path d="M-66 -8Q-66 -34 0 -34T66 -8Z" fill="url(#mLilac)" />
          </g>
          <g transform={`translate(${COX} ${COY})`}>
            <Shade x={0} y={136} w={N * 14 + 90} />
            <g stroke={INKY} strokeWidth={5} strokeLinejoin="round">
              {[-1, 1].map((d) => (
                <path key={d} d={`M${d * (N * 13 + 20) - 26} 134L${d * (N * 13 + 20)} 26L${d * (N * 13 + 20) + 26} 134Z`} fill="url(#mWhite)" />
              ))}
            </g>
            <g transform="rotate(-90)">
              <Field t={t} h={N * 13} k={0.25 + 0.75 * K} n={3} w={8} r0={34} />
            </g>
            <LyingCoil t={t} n={N} r={66} p={26} w={14} on={1} />
          </g>
          {/* its two ends go to one small cell: a closed loop */}
          {(() => {
            const a = COX - N * 13,
              b = COX + N * 13,
              m = at0(COX, 1046, 0.72, CELL.minus),
              q = at0(COX, 1046, 0.72, CELL.plus);
            return (
              <g>
                <Wire t={t} d={`M${a} ${COY - 66}C${a - 90} ${COY - 72} ${a - 110} ${m[1]} ${m}`} w={11} on={1} />
                <Wire t={t} d={`M${b} ${COY - 66}C${b + 90} ${COY - 72} ${b + 110} ${q[1]} ${q}`} w={11} on={1} />
                <Cell t={t} x={COX} y={1046} s={0.72} on={1} mood="laugh" lx={0.6} />
              </g>
            );
          })()}
          {/* a rope of paper clips, streaming towards the coil like flags in a wind */}
          {[0, 1, 2, 3].map((i) => {
            const last = i === 3,
              lean = K,
              ax = 1500 - i * 82 * lean - (1 - lean) * i * 74,
              ay = mix(958, 770 + i * 12 + sn(t, 0.5, i * 0.2) * 12, lean),
              tx = COX + N * 13 + 40,
              px = last ? mix(ax, tx, slip) : ax,
              py = last ? mix(ay, COY - 6, slip) : ay,
              f: ClipFeel = last && slip > 0 ? 'shock' : lean > 0.25 ? 'strain' : 'calm';
            return <Clip key={i} t={t} x={px} y={py} s={0.98} a={mix(0, 90, lean) + (last ? slip * 270 : 0) + sn(t, 0.45, i * 0.2) * 5 * lean} c={i} feel={f} arms={lean} lx={-0.8} seed={i} />;
          })}
          <Bang t={t} a={pullT + 0.42} x={COX + N * 13 + 40} y={COY} r={130} />
        </Room>
      )}
      <Iris id="i6b" x={t < more ? cx : 960} y={t < more ? cy : 560} p={pc} c="#ff8b3d">
        <Place id="coilworld" v={vc} d={1} />
        <Stream t={t} k={pr(t, into + 0.2, more) * 0.7} />
        <Hoops t={t} speed={0.9} />
        <Motes t={t} n={30} c="#fff" o={0.95} r={4.4} />
        <Pop t={t} a={wd(6, 'coil') - 0.08} b={more + 0.2} x={960} y={520} s={210} c="#ff7a2a" edge="#ffffff">
          coil
        </Pop>
      </Iris>
    </g>
  );
};

/* the nail, as big as a train: 0,0 = its tip, pointing right */
const NailTrain: React.FC<{t: number; x: number; y: number; s?: number; mood: any; glow?: number}> = ({t, x, y, s = 1, mood, glow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round">
    {glow > 0 && <g transform="translate(-600 0) scale(1 .4)" stroke="none"><Glow x={0} y={0} r={1250} c="#b48cff" o={0.95 * glow} /></g>}
    <path d="M0 0L-210 -92H-1560V92H-210Z" fill="url(#mSteel)" />
    <path d="M-1500 -62H-230" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity=".95" />
    <rect x={-1640} y={-220} width={90} height={440} rx={34} fill="url(#mSteel)" />
    {[-1500, -1470, -1440].map((q) => (
      <path key={q} d={`M${q} -92V92`} strokeWidth={5} opacity=".45" />
    ))}
    {glow > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${-1400 + i * 420 + ((t * 420) % 420)} 0h-90m60 -34l34 34l-34 34`} stroke={FIELD} strokeWidth={18} fill="none" strokeLinecap="round" opacity={glow * 0.8} />)}
    <g transform="translate(-352 4)" stroke="none">
      <g stroke={INKY}>
        {[-52, 52].map((d) => (
          <g key={d}>
            <ellipse cx={d} cy={-14} rx={37} ry={mood === 'happy' ? 34 : 42} fill="#fff" strokeWidth={6} />
            {mood === 'happy' ? <path d={`M${d - 20} -6q20 -28 40 0`} fill="none" strokeWidth={9} strokeLinecap="round" /> : <circle cx={d + 11} cy={-10} r={18} fill={INKY} stroke="none" />}
          </g>
        ))}
        <path d={mood === 'happy' ? 'M-34 38Q0 86 34 38Z' : 'M-20 46q20 14 40 0'} fill={mood === 'happy' ? '#8c2f4a' : 'none'} strokeWidth={7} strokeLinecap="round" />
      </g>
    </g>
  </g>
);
/* the coil around it, just as big. cx = its middle */
const HugeCoil: React.FC<{t: number; cx: number; cy: number; on: number; children: any}> = ({t, cx, cy, on, children}) => (
  <g transform={`translate(${cx} ${cy})`}>
    <LyingCoil t={t} n={5} r={330} p={230} w={42} on={on}>
      <g transform={`translate(${-cx} ${-cy})`}>{children}</g>
    </LyingCoil>
  </g>
);

/* the inside of the iron. line(x) = how far the tiny magnets at x have turned into line, 0..1 */
const Iron: React.FC<{t: number; v: View; line: (x: number, i: number) => number; late?: number; loose?: number}> = ({t, v, line, late = 1, loose = 0}) => (
  <g>
    <Place id="ironworld" v={v} d={0.7} />
    <Motes t={t} n={26} c="#fff" o={0.95} r={4} />
    <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
      {[...Array(9)].flatMap((_, r) =>
        [...Array(17)].map((_, c) => {
          const i = r * 17 + c,
            depth = r / 8,
            gap = mix(104, 150, depth),
            x = 960 + (c - 8 + (r % 2 ? 0.5 : 0)) * gap,
            y = 210 + r * 92 + depth * 40,
            wild = rnd(i * 3.7 + 1) * 360 + sn(t, 3 + rnd(i) * 2, rnd(i * 2)) * 26,
            k = line(x, i),
            // turn the short way round, and overshoot a little
            d = ((0 - wild + 540) % 360) - 180,
            star = r === 5 && c === 10,
            kk = star ? k * late : k,
            hp = Math.max(0, Math.sin(cl(kk) * Math.PI)) * 14;
          return <Tiny key={i} t={t} x={x} y={y - hp + (kk > 0.98 ? sn(t, 0.9, x / 900) * 3 : 0)} s={mix(0.5, 0.86, depth) * (star ? 1.45 : 1)} a={wild + d * kk + loose} face={star ? (late > 0.9 ? 'joy' : k > 0.5 ? 'late' : 'late') : r % 3 === 1 && c % 4 === 2 ? (kk > 0.9 ? 'joy' : 'calm') : undefined} />;
        }),
      )}
    </g>
  </g>
);

/* 7  Then he slides an iron core into the coil. It is only a nail. But the core becomes a magnet too, and the pull grows much stronger. */
const S7: React.FC<T> = ({t}) => {
  const slide = wd(7, 'slides'),
    core = wd(7, 'iron') - 0.05,
    into = wd(7, 'coil'),
    only = wd(7, 'It') - 0.15,
    but = wd(7, 'But') - 0.12,
    bec = wd(7, 'becomes'),
    too = wd(7, 'too') + 0.15,
    and = wd(7, 'and') - 0.12,
    str = wd(7, 'much');
  const tip = kf(t, [[L(7) - 0.4, -250], [slide - 0.1, 60], [into + 0.1, 1420]], eio) + (t > into + 0.1 ? 26 * Math.sin((t - into - 0.1) * 26) * Math.exp(-(t - into - 0.1) * 7) : 0);
  const v1 = knock(fly(t, [[L(7) - 0.4, 780, 600, 1.2], [slide + 0.4, 860, 580, 1.04], [into, 1020, 580, 1.08], [only + 0.3, 1040, 580, 1.14]]), t, into + 0.1, 24, 0.5);
  const pr2 = t < but + 0.45 ? pr(t, only, only + 0.36, ei) : 0,
    p3 = t < and + 0.5 ? pr(t, but, but + 0.4, ei) : 0,
    p4 = pr(t, and, and + 0.4, ei);
  const v2 = fly(t, [[only, 900, 760, 1.3], [but, 900, 800, 1.6]]),
    v3 = knock(fly(t, [[but, 1100, 620, 1.36], [bec + 0.2, 960, 560, 1.06], [too, 1100, 640, 1.3], [and + 0.5, 1130, 650, 1.36]]), t, bec + 0.1, 8),
    v4 = knock(knock(fly(t, [[and, 1020, 580, 1.26], [str, 980, 570, 1.06], [LE(7) + 0.6, 960, 560, 1.12]]), t, and + 0.2, 14), t, str, 26, 0.7);
  const nailIn = pr(t, only + 0.15, only + 0.75, eio);
  const K = 0.45 * pr(t, and, and + 0.5) + 0.55 * pr(t, str - 0.05, str + 0.4, back);
  return (
    <g>
      <Paint />
      {pr2 < 1 && (
        <g>
          <Place id="coilworld" v={v1} d={0.75} />
          <Motes t={t} n={30} c="#fff" o={0.95} r={4.4} />
          <g transform={`translate(960 540) scale(${v1.z}) translate(${-v1.cx} ${-v1.cy})`}>
            <Shade x={tip - 760} y={1010} w={820} />
            <HugeCoil t={t} cx={760} cy={600} on={0}>
              <NailTrain t={t} x={tip} y={600} mood={t > into ? 'happy' : 'calm'} />
            </HugeCoil>
            <Shade x={1660} y={1022} w={120} />
            <Boy t={t} id={t > into - 0.1 ? 'cheer' : 'wind'} x={1660 + (t < into ? 0 : 20)} y={1022 - (t > into - 0.1 ? 40 + Math.abs(sn(t, 1.1)) * 50 : Math.abs(sn(t, 0.7)) * 10)} gh={600} flip a={t < into ? sn(t, 0.7) * 3 : 0} mood={t > into - 0.1 ? 'laugh' : 'happy2'} lx={-0.9} />
            {t > slide && t < into + 0.3 && [0, 1, 2, 3].map((i) => <rect key={i} x={tip - 1700 - ((t * 700 + i * 180) % 500)} y={440 + i * 100} width={220} height={10} rx={5} fill="#fff" opacity=".85" />)}
            {[0, 1, 2].map((i) => (
              <Poof key={i} t={t} a={into + 0.02 + i * 0.05} x={1300 - i * 380} y={1000} r={110} n={8} c="#fff" />
            ))}
          </g>
          <Pop t={t} a={core} b={only + 0.1} x={760} y={150} s={140} c="#ffffff" edge={INKY}>
            iron core
          </Pop>
        </g>
      )}
      {pr2 > 0 && p3 < 1 && (
        <Iris id="i7a" x={960} y={600} p={pr2} c="#ffd23a">
          <Room t={t} v={v2} id="7">
            <Boy t={t} id="think" x={1260} y={1226} gh={690} mood="calm" lx={-0.9} ly={0.7} cut={DESK} />
            <Shade x={880} y={1006} w={170} />
            <g transform="translate(880 930)">
              <LyingCoil t={t} n={7} r={52} p={26} w={14} on={0}>
                <g transform={`translate(${mix(-560, -140, nailIn)} 0) rotate(90)`}>
                  <Nail l={330} w={42} hw={104} />
                </g>
              </LyingCoil>
              <path d="M-92 50V74M92 50V74" stroke={INKY} strokeWidth={9} />
            </g>
            <Bang t={t} a={only + 0.72} x={760} y={920} r={90} c="#fff" />
          </Room>
        </Iris>
      )}
      {p3 > 0 && p4 < 1 && (
        <Iris id="i7b" x={960} y={620} p={p3} c="#c9b4ff">
          <Iron t={t} v={v3} line={(x) => pr(t, bec + (x / 1920) * 0.75, bec + (x / 1920) * 0.75 + 0.36, back)} late={pr(t, too + 0.1, too + 0.4, back)} />
          <Point t={t} a={bec + 0.75} b={too + 0.3} x={proj(v3, 1330, 640)[0]} y={proj(v3, 1310, 640)[1]} dx={150} dy={-190} s={56} c="#fff">
            Oops!
          </Point>
        </Iris>
      )}
      {p4 > 0 && (
        <Iris id="i7c" x={960} y={600} p={p4} c="#ffd23a">
          <Place id="coilworld" v={v4} d={0.75} />
          <g opacity={pr(t, str - 0.2, str + 0.3)}>
            <Place id="coilworld_lit" v={v4} d={0.75} />
          </g>
          <Rays x={960} y={600} c="#fff" o={0.5 * K} a={t * 9} />
          <Stream t={t} k={K} n={12} />
          <g transform={`translate(960 540) scale(${v4.z}) translate(${-v4.cx} ${-v4.cy})`}>
            <Shade x={660} y={1010} w={820} />
            <HugeCoil t={t} cx={760} cy={600} on={1}>
              <NailTrain t={t} x={1420} y={600} mood="happy" glow={K} />
            </HugeCoil>
            {/* clips arrive from everywhere */}
            {[...Array(16)].map((_, i) => {
              const a = and + 0.25 + i * 0.105,
                q = pr(t, a, a + 0.42, ei),
                g = (i * 2.4) % (Math.PI * 2),
                from: P = [1420 + Math.cos(g) * 1300, 600 + Math.sin(g) * 900],
                u = (i * 0.618) % 1,
                e: P = [1400 - u * 190, 600 + (i % 2 ? 1 : -1) * (24 + u * 82)];
              return q <= 0 ? null : <Clip key={i} t={t} x={mix(from[0], e[0], q)} y={mix(from[1], e[1], q)} s={1.15} a={q < 1 ? q * 500 + i * 40 : (i % 2 ? 160 : 20) + (rnd(i) - 0.5) * 60 + sn(t, 0.4, i * 0.1) * 3} c={i} feel={q < 1 ? 'shock' : 'joy'} arms={q < 1 ? 1 : 0.3} seed={i} />;
            })}
            <Bang t={t} a={str} x={1400} y={600} r={420} n={18} c="#ffd23a" />
            <Boy t={t} id="shock" x={1740 - 26 * K} y={1022 - hop(t, str, 0.4) * 50} gh={600} a={-7 * K + sn(t, 0.3) * K} mood="shock" lx={-0.9} pop={str + 0.4} />
          </g>
          <Motes t={t} n={34} c="#fff" o={0.95} r={5} vx={120} />
        </Iris>
      )}
    </g>
  );
};

/* ---- paper clips that leap to an electromagnet and rain down again ---- */
type Flip = [number, boolean]; // a moment, and whether the current goes on (true) or off
const SPOT: P[] = [[0, 46], [-44, 30], [46, 32], [-22, 118], [26, 120], [-78, 84], [82, 86], [-54, 172], [4, 196], [58, 170]];
const clipAt = (t: number, i: number, flips: Flip[], head: P, floor: number, spread = 62): {x: number; y: number; a: number; air: boolean; held: boolean} => {
  const rest: P = [head[0] + (i - 4.5) * spread + (rnd(i * 3) - 0.5) * 20, floor - (i % 3) * 13],
    spot: P = [head[0] + SPOT[i][0], head[1] + SPOT[i][1]],
    ra = (rnd(i * 7) - 0.5) * 14,
    sa = SPOT[i][0] * 0.42;
  let s = {x: rest[0], y: rest[1], a: ra, air: false, held: false};
  for (const [a0, on] of flips) {
    // the last one to let go is a little sleepy
    const a = a0 + (on ? (i % 5) * 0.035 + SPOT[i][1] * 0.0006 : i * 0.012);
    if (t < a) break;
    if (on) {
      const q = pr(t, a, a + 0.2, ei);
      s = {x: mix(s.x, spot[0], q), y: mix(s.y, spot[1], q), a: mix(s.a, sa, q) + Math.sin(q * Math.PI) * 60 * (i % 2 ? 1 : -1), air: q < 1, held: q >= 1};
    } else {
      const d = t - a,
        T1 = 0.34,
        h = rest[1] - s.y;
      if (d < T1) s = {x: mix(s.x, rest[0], (d / T1) * 0.8), y: s.y + h * (d / T1) ** 2, a: mix(s.a, ra + (i % 2 ? 70 : -70), d / T1), air: true, held: false};
      else {
        const e = d - T1,
          b = Math.abs(Math.sin((e / 0.22) * Math.PI)) * 46 * Math.exp(-e * 5.5);
        s = {x: mix(s.x, rest[0], Math.min(1, 0.8 + e)), y: rest[1] - b, a: mix(ra + (i % 2 ? 70 : -70), ra, Math.min(1, e / 0.3)), air: b > 6, held: false};
      }
    }
  }
  return s;
};
/* battery, switch and crane on a table, joined in one loop */
const Rig: React.FC<{t: number; sw: [number, number, number]; ce: [number, number, number]; cx: number; cy: number; closed: number; on: number}> = ({t, sw, ce, cx, cy, closed, on}) => {
  const sl = at0(...sw, SWITCH.left),
    sr = at0(...sw, SWITCH.right),
    cp = at0(...ce, CELL.plus),
    cm = at0(...ce, CELL.minus);
  return (
    <g>
      {/* from the switch round the back to the crane, from the crane to the battery */}
      <Wire t={t} d={`M${sl}Q${sl[0] - 60} ${sl[1] + 4} ${sl[0] - 46} ${sl[1] + 60}Q${sl[0] - 30} 1050 ${sl[0] + 70} 1052H${cx - 60}Q${cx - 20} 1052 ${cx - 30} ${cy - 44}`} on={on} w={8} />
      <Wire t={t} d={`M${sr}Q${mix(sr[0], cm[0], 0.5)} ${sr[1] + 26} ${cm}`} on={on} w={8} />
      <Wire t={t} d={`M${cp}Q${cp[0] + 40} ${cp[1]} ${mix(cp[0], cx - 100, 0.6)} ${cy - 20}T${cx - 100} ${cy - 46}`} on={on} w={8} />
      <Cell t={t} x={ce[0]} y={ce[1]} s={ce[2]} on={on} mood={on ? 'laugh' : 'calm'} lx={0.7} />
      <Switch t={t} x={sw[0]} y={sw[1]} s={sw[2]} closed={closed} />
    </g>
  );
};

/* 8  Now it is an electromagnet. Switch on. The paper clips jump up. Switch off. They fall ... happy to drop something. */
const SW8: [number, number, number] = [430, 978, 0.92],
  CE8: [number, number, number] = [690, 984, 0.74];
const S8: React.FC<T> = ({t}) => {
  const name = wd(8, 'electromagnet') - 0.05,
    on1 = wd(8, 'on') + 0.05,
    jump = wd(8, 'jump'),
    off1 = wd(8, 'off') + 0.1,
    nob = wd(8, 'Nobody'),
    drop = wd(8, 'drop') + 0.05;
  const X = 1010;
  const flips: Flip[] = [[on1, true], [off1, false], [nob, true], [nob + 0.52, false], [nob + 0.94, true], [nob + 1.42, false], [nob + 1.62, true], [drop, false]];
  let closed = 0;
  flips.forEach(([a, on]) => (closed = on ? Math.max(closed, pr(t, a - 0.08, a + 0.02, ei)) : t > a - 0.02 ? 1 - pr(t, a - 0.02, a + 0.1) : closed));
  let on = 0;
  flips.forEach(([a, k]) => {
    if (t >= a) on = k ? 1 : 0;
  });
  // he first holds it too high; the clips only stretch. Then he lowers it, and they leap
  const s = 0.86,
    len = kf(t, [[on1 + 0.3, 22], [jump - 0.02, 112], [off1 - 0.6, 112], [off1 - 0.15, 66], [nob - 0.3, 88]]),
    swing = sn(t, 2.6) * 2 + (t > jump ? 4 * ring(t, jump, 0.6, 2.6) : 0),
    head = hook(X, CY, 1, 1, len + 206 * s, swing);
  const real: Flip[] = [[jump, true], ...flips.slice(1)];
  let v = fly(t, [[L(8) - 0.4, 1270, 700, 1.6], [name, 1230, 700, 1.52], [name + 1.0, 1060, 650, 1.12], [on1, 960, 660, 1.1], [on1 + 0.6, 1100, 720, 1.24], [jump, 1230, 760, 1.5], [off1, 1230, 770, 1.52], [off1 + 0.8, 1180, 760, 1.4], [nob, 1010, 700, 1.16], [drop - 0.2, 980, 700, 1.12], [drop + 0.4, 900, 640, 1.18], [LE(8) + 0.7, 880, 620, 1.24]]);
  flips.forEach(([a, k], i) => (v = knock(v, t, k ? (i ? a : jump) + 0.2 : a + 0.34, 9, 0.3)));
  const cheer = t > drop + 0.12,
    hats = wd(8, 'Now') + 0.35;
  return (
    <g>
      <Paint />
      <Room t={t} v={v} id="8">
        {!cheer && t > name + 0.3 && <Presser t={t} x={SW8[0]} y={SW8[1]} s={SW8[2]} closed={closed} mood={on ? 'laugh' : 'happy2'} lx={0.9} ly={0.1} />}
        {!cheer && t <= name + 0.3 && <Boy t={t} id="think" x={420} y={1226} gh={690} mood="happy2" lx={0.9} cut={DESK} />}
        {cheer && <Boy t={t} id="cheer" x={470} y={1090 - Math.abs(Math.sin(((t - drop) / 0.52) * Math.PI)) * 80} gh={690} mood="laugh" a={sn(t, 1.04) * 4} cut={DESK} />}
        <ToyCrane t={t} x={X} y={CY} len={len} swing={swing} em on={on} mood={on ? 'laugh' : cheer ? 'laugh' : 'happy2'} lx={0.8} ly={0.1} />
        <Rig t={t} sw={SW8} ce={CE8} cx={X} cy={CY} closed={closed} on={on} />
        <Glow x={head[0]} y={head[1]} r={260} c="#fff2b0" o={0.8 * pr(t, name, name + 0.3) * (1 - pr(t, on1 - 0.4, on1))} />
        <EMag t={t} x={head[0]} y={head[1]} s={s} a={swing} on={on} />
        <g transform={`translate(${head[0]} ${head[1] - 88}) scale(.72)`}>
          <Field t={t} h={92} k={on ? 0.75 : 0} n={2} o={0.75} />
        </g>
        {[...Array(10)].map((_, i) => {
          const c = clipAt(t, i, real, head, 1000),
            early = t > on1 && t < jump ? cl((t - on1) * 2) : 0;
          return (
            <g key={i}>
              <Shade x={c.x} y={1036 - (i % 3) * 12} w={c.held ? 20 : 30} />
              <Clip t={t} x={c.x} y={c.y - early * 8} s={0.74 * (1 + early * 0.1 * Math.abs(sn(t, 0.3, i * 0.1)))} a={c.a + early * (head[0] - c.x) * 0.06} c={i} hat={t > hats + i * 0.05} feel={c.air ? 'shock' : c.held ? 'joy' : early ? 'shock' : cheer ? 'joy' : 'calm'} arms={c.air || c.held || early || cheer ? 1 : 0.1} lx={0} seed={i} />
            </g>
          );
        })}
        {real.map(([a, k], i) => (k ? <Bang key={i} t={t} a={a + 0.2} x={head[0]} y={head[1] + 20} r={120} /> : [-1, 0, 1].map((d) => <Poof key={`${i}_${d}`} t={t} a={a + 0.33} x={head[0] + d * 180} y={1032} r={42} n={6} c="#fff6e2" />)))}
        {flips.map(([a], i) => (
          <Bang key={'s' + i} t={t} a={a} x={knob(...SW8, 1)[0] - 40} y={knob(...SW8, 1)[1] + 30} r={76} c="#fff" />
        ))}
      </Room>
      <Pop t={t} a={name} b={on1 - 0.15} x={1290} y={128} s={124} c={GOLD} edge={INKY}>
        electromagnet
      </Pop>
      <Tag t={t} a={on1 + 0.1} b={jump + 0.5} x={Math.max(470, proj(v, 640, 0)[0])} y={Math.min(1010, proj(v, 0, 1066)[1])} c="#ffffff" fg={INKY} s={40}>
        one small cell, a few seconds
      </Tag>
      {flips.map(([a, k], i) => {
        const b = flips[i + 1]?.[0] ?? a + 1.4;
        return (
          <Pop key={i} t={t} a={a} b={Math.min(b - 0.02, (i === 0 ? jump : a) + 1.0)} x={i === flips.length - 1 ? 1500 : 330} y={i === flips.length - 1 ? 150 : 200} s={150} c={k ? '#1fb47a' : '#ff6f61'} edge="#ffffff" r={-4}>
            {k ? 'ON' : 'OFF'}
          </Pop>
        );
      })}
      {cheer && <Confetti t={t} a={drop + 0.1} x={960} y={300} n={60} v={1500} life={2.6} />}
    </g>
  );
};

/* 9  The scrapyard crane has a giant electromagnet. Current on, up goes the car. Current off, the hand opens. */
const S9: React.FC<T> = ({t}) => {
  const cut = wd(9, 'has') - 0.05,
    same = wd(9, 'giant') + 0.35,
    on = wd(9, 'Current') + 0.05,
    lift = wd(9, 'up') - 0.1,
    off = wd(9, 'off') + 0.12,
    hnd = wd(9, 'the', 3) - 0.12,
    open = wd(9, 'opens') - 0.12,
    land = open + 0.42;
  const lit = t > on && t < off ? 1 : 0;
  const GY = 966,
    s = 0.95,
    roof = ROOF * s;
  const my = kf(t, [[L(9), 470], [on - 0.6, 480], [lift - 0.06, 650], [lift + 0.12, 650], [lift + 1.25, 400], [open + 0.1, 410], [LE(9) + 0.4, 330]]);
  const jump = pr(t, lift - 0.14, lift, ei),
    fall = t < open + 0.1 ? 0 : Math.min(1, ((t - open - 0.1) / (land - open - 0.1)) ** 2),
    top = GY - 34 - 112, // the top of the cushion
    sq = t < land ? 0 : Math.max(0, ring(t, land, 0.5, 3.2)),
    held = my + roof + 4,
    cy = t < lift ? mix(GY, held, jump) : fall >= 1 ? top + 34 * sq + 6 : mix(held, top + 6, fall),
    bow = t > land + 0.3 ? 9 * Math.sin(cl((t - land - 0.3) / 0.75) * Math.PI) : 0,
    sw = t > lift && fall === 0 ? 3 * ring(t, lift, 0.9, 1.6) * cl((t - lift) * 4) : 0;
  const cush = pr(t, lift + 0.75, lift + 1.45, eo),
    cux = mix(2150, 950, cush);
  let v = fly(t, [[L(9) - 0.4, 1000, 540, 1.05], [cut - 0.3, 1000, 540, 1.08], [cut + 0.4, 960, 470, 1.56], [same + 0.5, 1000, 460, 1.5], [on - 0.35, 1030, 500, 1.4], [lift, 1010, 640, 1.26], [lift + 1.0, 1000, 540, 1.1], [off, 1040, 520, 1.18], [hnd + 0.2, 1030, 570, 1.12], [land, 1050, 580, 1.13], [LE(9) + 0.7, 1070, 610, 1.17]]);
  v = knock(knock(v, t, lift, 24, 0.5), t, land, 22, 0.5);
  const pI = pr(t, off, off + 0.28, ei) * (1 - pr(t, hnd - 0.08, hnd + 0.22, eo)),
    [ix, iy] = proj(v, 950, my - 50),
    inset = popIn(t, same, 0.4) * (1 - pr(t, on - 0.1, on + 0.1));
  const handO = popIn(t, hnd, 0.3) * (1 - pr(t, land + 0.35, land + 0.7));
  return (
    <g>
      <Paint />
      <Yard t={t} v={v}>
        <BigCrane t={t} x={290} y={968} tip={[950, 50]} mood={t > land ? 'laugh' : 'happy2'} lx={0.9} ly={t > lift ? -0.3 : 0} />
        <Shade x={950} y={968} w={mix(300, 220, t > lift ? 1 : 0)} />
        {t > lift + 0.7 && <Cushion x={cux} y={GY + 6} w={560} h={112} squash={sq} wheels roll={(cux - 950) * -2} />}
        <g transform={`translate(950 ${my - 420}) rotate(${sw}) translate(-950 ${-(my - 420)})`}>
          <Giant t={t} x={950} y={my} top={-80} on={lit} cut={pr(t, cut, cut + 0.5, back)} />
          {fall === 0 && t > lift && <Car t={t} x={950} y={held} s={s} feel={t < lift + 0.6 ? 'shock' : 'joy'} />}
        </g>
        {(fall > 0 || t <= lift) && <Car t={t} x={950} y={cy} s={s} a={t > land ? bow : fall * 3} feel={t < on ? 'calm' : t <= lift ? 'shock' : t < land + 0.2 ? 'shock' : bow > 1 ? 'joy' : 'proud'} lx={t < on ? -0.2 : 0} ly={-0.8} shade={t <= lift ? 1 - jump : 0} />}
        <g transform={`translate(950 ${my + 128})`}>
          <Hand t={t} x={0} y={0} s={1.75 * handO} open={pr(t, open - 0.05, open + 0.22, back)} blue mood={t > open ? 'laugh' : 'calm'} lx={0} ly={0.6} />
        </g>
        <Bang t={t} a={lift} x={950} y={my + 6} r={320} n={16} />
        {t >= land && [0, 1, 2, 3, 4, 5].map((i) => <Poof key={i} t={t} a={land + 0.02} x={620 + i * 132} y={985} r={74} n={7} c="#f4ecda" seed={i} />)}
        {/* he waits behind the line, well away from the load */}
        <Shade x={mix(1755, 1715, pr(t, lift - 0.1, lift + 0.35))} y={988} w={110} />
        <Boy t={t} id={t < on ? 'think' : t > land ? 'cheer' : 'plead'} x={mix(1755, 1715, pr(t, lift - 0.1, lift + 0.35))} y={988 - (t > land ? 26 + hop(t, land + 0.05, 0.6) * 90 : 0)} gh={600} flip={t >= on} mood={t > land ? 'laugh' : t < on ? 'happy2' : t > lift && t < off ? 'happy2' : 'worry'} lx={-0.9} ly={t < on || t > lift ? -0.5 : 0} pop={t < land ? on : undefined} />
        <Barrier x={1705} y={1030} w={340} />
      </Yard>
      {/* his little one works in the same way */}
      {inset > 0 && (
        <g transform={`translate(1600 420) scale(${inset}) rotate(${sn(t, 3) * 1})`}>
          <circle r={222} fill={INKY} />
          <circle r={214} fill="#fff" />
          <clipPath id="ins9">
            <circle r={198} />
          </clipPath>
          <g clipPath="url(#ins9)">
            <g transform="translate(-960 -760) ">
              <Pic id="room" x={-96} y={-54} w={2112} />
            </g>
            <circle r={200} fill="#fff" opacity=".35" />
            <EMag t={t} x={0} y={150} s={1.32} a={sn(t, 2.2) * 3} on={0} />
          </g>
          <path d="M-342 -26H-262M-342 14H-262" stroke="#fff" strokeWidth={42} strokeLinecap="round" />
          <path d="M-342 -26H-262M-342 14H-262" stroke={INKY} strokeWidth={22} strokeLinecap="round" />
        </g>
      )}
      <Iris id="i9" x={ix} y={iy} p={pI} c="#c9b4ff">
        <Iron t={t} v={fly(t, [[off, 960, 600, 1.12], [hnd + 0.3, 1000, 620, 1.3]])} line={(_, i) => 1 - pr(t, off + 0.2 + rnd(i) * 0.12, off + 0.5 + rnd(i) * 0.14, eo)} />
      </Iris>
      <Pop t={t} a={on} b={off - 0.05} x={330} y={200} s={150} c="#1fb47a" edge="#ffffff" r={-4}>
        ON
      </Pop>
      <Pop t={t} a={off} x={330} y={200} s={150} c="#ff6f61" edge="#ffffff" r={-4}>
        OFF
      </Pop>
    </g>
  );
};

/* 10  At the fair, his little crane lifts the steel car, and puts it down, gently ... The clever one knows when to let go. */
const SWA: [number, number, number] = [420, 980, 0.92],
  CEA: [number, number, number] = [640, 1040, 0.66];
const S10: React.FC<T> = ({t}) => {
  const press = wd(10, 'crane') + 0.1,
    lift = wd(10, 'lifts'),
    puts = wd(10, 'puts') - 0.1,
    soft = wd(10, 'gently') + 0.1,
    claps = wd(10, 'claps') - 0.25,
    any = wd(10, 'Any') - 0.3,
    clever = wd(10, 'the', 3) - 0.3,
    again = wd(10, 'clever') + 0.25,
    let2 = wd(10, 'let') + 0.05,
    card = LE(10) + 1.7;
  const on = (t > press && t < soft) || (t > again && t < let2) ? 1 : 0,
    closed = Math.max(pr(t, press - 0.08, press + 0.03, ei) * (1 - pr(t, soft - 0.02, soft + 0.12)), pr(t, again - 0.08, again + 0.03, ei) * (1 - pr(t, let2 - 0.02, let2 + 0.12)));
  const enter = pr(t, L(10) - 0.35, press - 0.45, eo),
    roll = pr(t, lift + 0.7, puts + 0.15, eio),
    cx = mix(mix(-330, 860, enter), 1170, roll),
    s = 0.86,
    CS = 0.42,
    FL = 990,
    ctop = FL - 62, // the cushion on the table
    base = CY - 10;
  const down = pr(t, puts, soft - 0.12, eio);
  // how far the string is let out so that the head of the nail meets the roof of the car
  const lenFor = (carY: number) => carY - ROOF * CS - (base - 452) - 206 * s;
  const first = t < any + 0.4; // the first half, until the kitchen has covered the fair
  const len = first ? kf(t, [[press - 0.3, 26], [lift - 0.06, lenFor(FL)], [lift + 0.05, lenFor(FL)], [lift + 0.75, 40], [puts, 40], [soft - 0.12, lenFor(ctop)], [soft + 0.3, lenFor(ctop)], [soft + 0.9, 30]]) : kf(t, [[clever, 30], [again, lenFor(ctop)], [again + 0.15, lenFor(ctop)], [again + 0.75, 62], [let2 - 0.45, 62], [let2 - 0.08, lenFor(ctop) - 10], [let2 + 0.2, lenFor(ctop) - 10], [let2 + 0.8, 30]]);
  const swing = sn(t, 2.4) * 1.4 + (roll > 0 && roll < 1 ? Math.sin(roll * Math.PI * 2) * 9 : 0) + (t > lift ? 3 * ring(t, lift, 0.7, 2.4) * (t < puts ? 1 : 0) : 0),
    head = hook(cx, base, 1, 1, len + 206 * s, on ? swing * (1 - down * (first ? 1 : 0)) : swing),
    hung = hook(cx, base, 1, 1, len + 206 * s + ROOF * CS, on ? swing * (1 - down * (first ? 1 : 0)) : swing);
  const held = on && (first ? t > lift : true),
    drop2 = t > let2 ? Math.min(1, ((t - let2) / 0.12) ** 2) : 0,
    sq = first ? (t > soft ? 0.35 * Math.max(0, ring(t, soft, 0.5, 3)) : 0) : t > let2 + 0.12 ? 0.6 * Math.max(0, ring(t, let2 + 0.12, 0.45, 3.4)) : 0;
  const car: P = held ? hung : first && t <= lift ? [1190, FL] : [1500, ctop + 4 + sq * 16 - (1 - drop2) * (first ? 0 : t > let2 ? 10 : 0)];
  let v = first
    ? fly(t, [[L(10) - 0.4, 820, 600, 1.08], [press - 0.4, 760, 650, 1.12], [press, 780, 690, 1.24], [lift, 1080, 760, 1.42], [lift + 0.7, 1140, 730, 1.36], [puts, 1360, 740, 1.4], [soft, 1400, 760, 1.56], [soft + 0.4, 1390, 760, 1.56], [claps, 1000, 640, 1.1], [any + 0.4, 960, 600, 1.04]])
    : fly(t, [[clever, 1300, 660, 1.24], [let2 - 0.2, 1330, 720, 1.42], [let2 + 0.3, 1330, 720, 1.44], [LE(10) + 0.2, 1000, 620, 1.12], [card + 0.5, 960, 560, 1.04]]);
  v = knock(knock(knock(v, t, lift, 9), t, soft, 3), t, let2 + 0.12, 8);
  const pk = pr(t, any, any + 0.4, ei) * (1 - pr(t, clever, clever + 0.4, eo));
  const vk = fly(t, [[any, 1300, 640, 1.2], [wd(10, 'hold'), 1420, 680, 1.5], [clever + 0.4, 1420, 680, 1.58]]);
  const strain = t > wd(10, 'hold') - 0.1 ? Math.sin(t * 30) * 1.6 : 0;
  const cheerful = (t > claps && first) || t > let2 + 0.35;
  const pose: Pose = t < press - 0.45 ? 'walk' : cheerful ? 'cheer' : 'press';
  const end = pr(t, LE(10) + 1.1, LE(10) + 1.6);
  return (
    <g>
      <Paint />
      {end < 1 && (
        <Fair t={t} v={v}>
          {pose === 'walk' && <Boy t={t} id="walk" x={cx - 330} y={1226 - Math.abs(Math.sin(t * 7)) * 12} gh={690} a={sn(t, 0.9) * 1.2} mood="happy2" cut={DESK} />}
          {pose === 'press' && <Presser t={t} x={SWA[0]} y={SWA[1]} s={SWA[2]} closed={closed} mood={on ? 'happy2' : t > soft ? 'laugh' : 'happy2'} lx={0.9} ly={0.1} pop={press - 0.45} />}
          {pose === 'cheer' && <Boy t={t} id="cheer" x={470} y={1090 - Math.abs(Math.sin(t * 5.6)) * 84} gh={690} mood="laugh" a={sn(t, 1.1) * 4} cut={DESK} />}
          {/* the cushion where the car will rest */}
          <Cushion x={1512} y={FL + 6} w={244} h={70} squash={sq} />
          <ToyCrane t={t} x={cx} y={base} len={len} swing={swing * (on && first ? 1 - down : 1)} em on={on} roll={(cx - 860) * 2.3} mood={cheerful ? 'laugh' : on ? 'happy2' : 'calm'} lx={0.8} ly={0.1} />
          {t > press - 0.7 && <g opacity={pr(t, press - 0.7, press - 0.45)}><Rig t={t} sw={SWA} ce={CEA} cx={cx} cy={base} closed={closed} on={on} /></g>}
          <Shade x={car[0]} y={held ? (car[0] > 1360 ? ctop + 8 : FL + 4) : car[1] + 4} w={held ? 70 : 104} />
          <Car t={t} x={car[0]} y={car[1]} s={CS} toy a={held ? swing * (first ? 1 - down : 1) : 0} feel={cheerful ? 'joy' : t < lift && first ? 'calm' : held ? (first ? 'joy' : 'calm') : 'proud'} lx={0.4} ly={held ? 0.4 : -0.5} />
          <EMag t={t} x={head[0]} y={head[1]} s={s} a={held ? swing * (first ? 1 - down : 1) : swing} on={on} />
          {/* the hand that can open */}
          {!first && <Hand t={t} x={car[0]} y={(held ? car[1] : ctop) - ROOF * CS + 46} s={1.05 * popIn(t, again, 0.35) * (1 - pr(t, let2 + 0.8, let2 + 1.05))} open={pr(t, let2 - 0.06, let2 + 0.24, back)} blue mood={t > let2 ? 'laugh' : 'calm'} ly={0.6} />}
          <Bang t={t} a={lift} x={1190} y={FL - ROOF * CS} r={110} />
          <Poof t={t} a={first ? soft - 0.1 : let2 + 0.12} x={1500} y={ctop + 10} r={first ? 60 : 84} n={9} c="#fff" />
          {/* the audience */}
          {[...Array(9)].map((_, i) => {
            const clapping = cheerful,
              sway = sn(t, 1.4, i * 0.17),
              bx = 850 + i * 112;
            return <Clip key={i} t={t} x={bx} y={1036 - (clapping ? Math.abs(sn(t, 0.62, i * 0.11)) * 22 : 0)} s={0.62} a={sway * 5} c={i} feel={clapping ? 'joy' : held ? 'shock' : 'calm'} clap={clapping ? Math.abs(Math.sin(t * 13 + i)) : undefined} arms={clapping ? 1 : held ? 0.8 : 0.1} lx={cl((car[0] - bx) / 260, -1, 1)} hat={i % 4 === 1} seed={i} />;
          })}
          {t > claps && first && <Confetti t={t} a={claps + 0.1} x={960} y={260} n={80} v={1700} life={2.6} />}
          {t > let2 && <Confetti t={t} a={let2 + 0.4} x={960} y={260} n={90} v={1800} life={3} seed={7} />}
          {t > let2 && [0, 1].map((i) => <Confetti key={i} t={t} a={let2 + 0.7 + i * 0.2} x={i ? 1700 : 220} y={700} n={36} v={1500} life={2.4} seed={i * 20} />)}
        </Fair>
      )}
      {pk > 0 && (
        <Iris id="i10" x={960} y={560} p={pk} c="#ffd23a">
          <Place id="kitchen" v={vk} d={1}>
            <Window t={t} id="kwin2" rects={[[672, 112, 118, 122], [802, 112, 160, 122], [976, 112, 116, 122], [672, 246, 118, 122], [802, 246, 160, 122], [976, 246, 116, 122]]} />
            <Sun t={t} x={640} w={130} />
            <g>
              <path d="M1262 172L1272 118H1348L1358 172Z" fill="url(#mWhite)" stroke={INKY} strokeWidth={4.500} strokeLinejoin="round" transform="translate(48 0)" />
              {[...Array(26)].map((_, i) => {
                const q = (i - 6) / 20,
                  [x, y] = i < 6 ? ([1340 + (i - 3) * 13, 118 - (i % 2) * 22] as P) : ([1296 - Math.sin(q * 9) * 16, 190 + q * 660] as P);
                return (
                  <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 40 : 140) + sn(t, 2.3, i * 0.1) * 8})`}>
                    <path d="M0 0Q22 -20 46 0Q22 20 0 0Z" fill={i % 3 ? '#7cc77a' : '#a5db8b'} stroke="#2f6b52" strokeWidth={3.500} />
                    <path d="M6 0H34" stroke="#2f6b52" strokeWidth={2.500} />
                  </g>
                );
              })}
            </g>
            <Photo t={t} x={1570} y={690} a={strain * 0.6} />
            <Hand t={t} x={1572} y={716} s={0.9} a={strain * 0.5} mood={t > wd(10, 'hold') ? 'worry' : 'sly'} lx={-0.6} />
            {t > wd(10, 'hold') &&
              [0, 1, 2].map((i) => {
                const q = (t * 1.1 + i / 3) % 1,
                  d = i - 1;
                return <path key={i} transform={`translate(${1572 + d * 96 + d * q * 40} ${520 - Math.sin(q * Math.PI) * 60 + q * 50}) rotate(${d * 40}) scale(${1.2 * Math.sin(q * Math.PI)})`} d="M0 -14Q12 4 0 10Q-12 4 0 -14Z" fill="#7fd0f7" stroke={INKY} strokeWidth={3} />;
              })}
          </Place>
          <Motes t={t} n={24} c="#fff" o={0.8} r={3.6} />
        </Iris>
      )}
      {end > 0 && (
        <g opacity={end}>
          <Place id="yard_blur" v={fly(t, [[card - 1, 900, 560, 1.1], [card + 7, 1040, 520, 1.24]])} d={1} />
          <Clouds t={t} y={150} n={4} v={40} c="#ffffff" o={0.7} />
          {(() => {
            const h = 330 + 120 * sn(t, 5.2, 0.1);
            return (
              <g transform={`rotate(${sn(t, 3.2) * 2} 960 -300)`}>
                <Giant t={t} x={960} y={h} top={-80} on={1} />
                <Car t={t} x={960} y={h + ROOF * 0.95 + 4} s={0.95} feel="joy" />
              </g>
            );
          })()}
        </g>
      )}
      <Recap
        t={t}
        a={card}
        rows={[
          'A wire with electric current acts like a magnet.',
          'The space around it is its magnetic field.',
          'A coil with more turns pulls harder.',
          'An iron core makes the pull much stronger.',
          'Electromagnet: switch it off, and it lets go.',
        ]}
      />
      {t > card + 0.4 && (
        <g>
          <Car t={t} x={mix(380, 1540, pr(t, card + 0.6, card + 5.6, eio))} y={134 - hop(t, card + 0.4, 0.4) * 40} s={0.34 * popIn(t, card + 0.4)} toy feel="joy" />
          {[0, 1, 2].map((i) => (
            <Clip key={i} t={t} x={1500 + i * 62} y={912 - Math.abs(sn(t, 0.7, i * 0.2)) * 16} s={0.7 * popIn(t, card + 2.6 + i * 0.12)} c={i + 1} hat={i === 1} feel="joy" clap={Math.abs(Math.sin(t * 11 + i))} seed={i} />
          ))}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffe07a', 1200, 560]},
  {C: S2, from: ['#ffd23a', 960, 520]},
  {C: S3, k: 'cut'},
  {C: S4, from: ['#ff8b3d', 900, 760]},
  {C: S5, k: 'zoom'},
  {C: S6, from: ['#c9b4ff', 960, 560]},
  {C: S7, from: ['#ff8b3d', 960, 600]},
  {C: S8, from: ['#ffd23a', 960, 600]},
  {C: S9, from: ['#5cb8f5', 960, 480]},
  {C: S10, from: ['#ffd23a', 700, 600]},
];
