// "Can a Letter Reach the Next Ocean?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Layer, Motes, Place, Point, Pop, Rays, Roll, Shimmer, Sparks, Tag, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Actor, Afloat, Alga, Bag, Berg, Bin, Bottle, Bubble, Card, Castle, Cloudy, DeepWord, Dip, EName, Earth, Fish, Fluke, GRING, Gull, Hand, INK, IceHat, Isle, LANDC, Lens, Letter, Paint, Penguin, Row, School, Sea, SeaWord, Signpost, Snow, Splash, Say, Stamp, Tagged, Trail, Turtle, Wavey, Whale, Where, flat, legAt, lin, popIn, spot, water, type BMood, type Earthy} from './cast';
import {SPARE, TILES, TILE_OF, TILE_R} from './land';

type T = {t: number};
/** how far the voyage has come, in pixels: the sea never stops and never turns round */
const go = (t: number) => t * 150;

/* a round window that opens on another place */
const Iris: React.FC<{id: string; x?: number; y?: number; p: number; children: any; c?: string}> = ({id, x = 960, y = 540, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2150} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 6} />
    </g>
  );
/* the open sea: painted sky, five rows of swell, and whatever floats between them */
const Ocean: React.FC<{t: number; v: View; X?: number; amp?: number; sky?: any; far?: any; children: any; id?: string; pd?: number; t0: number}> = ({t, v, X = go(t), amp = 1, sky, far, children, id = 'openwave', pd = 0.3, t0}) => (
  <g>
    <Roll id={id} x={12 + cl(t - t0, 0, 14) * 12} v={v} d={pd} />
    {sky}
    <Layer v={v}>
      <Shimmer t={t} y0={742} y1={776} n={26} c="#ffffff" o={0.7} />
      <Sea t={t} X={X} amp={amp} to={2} />
      {far}
      <Row i={3} t={t} X={X} amp={amp} />
      {children}
      <Row i={4} t={t} X={X} amp={amp} dy={34} />
    </Layer>
  </g>
);
/* the address, inside the bottle. Seen twice: lost, and arrived */
const Inside: React.FC<{t: number; v: View; mood: BMood; lx?: number; write: number; stamps: [number, string, number, number, number, string?, number?][]; one?: number; hop?: number; swing?: number; shed?: number}> = ({t, v, mood, lx = 0.7, write, stamps, one = 0, hop = 0, swing = 1, shed = 1e9}) => (
  <g transform={`rotate(${sn(t, 4.4) * 2.2 * swing} 960 540) scale(1.06) translate(-54 -30)`}>
    <Place id="glasshouse" v={v} d={0.8} />
    <Rays x={960} y={-200} n={16} c="#ffffff" o={0.16} a={sn(t, 11) * 6 + 90} />
    <Motes t={t} n={26} c="#ffffff" o={0.8} r={4} vy={-22} />
    <Layer v={v}>
      <ellipse cx={520} cy={992} rx={210} ry={26} fill="#2d8f9c" opacity=".3" />
      <path d={`M640 ${820 + sn(t, 2) * 5}Q730 ${900 + sn(t, 2) * 14} 826 ${640}`} stroke="#8a5a26" strokeWidth={15} fill="none" strokeLinecap="round" />
      <path d={`M640 ${820 + sn(t, 2) * 5}Q730 ${900 + sn(t, 2) * 14} 826 ${640}`} stroke="#ffd838" strokeWidth={8} fill="none" strokeLinecap="round" />
      <g transform={`translate(520 ${706 - hop}) rotate(${sn(t, 2.3) * 3}) scale(2.35)`}>
        <Letter t={t} mood={mood} lx={lx} ly={-0.1} />
      </g>
      <Tagged t={t} x={1230} y={600} s={1.34} a={-2}>
        <Hand x={8} y={2} s={90} show={write * 1.7}>
          To the next
        </Hand>
        <Hand x={-70} y={100} s={90} show={write * 1.7 - 0.8}>
          ocean
        </Hand>
        <g opacity={cl(write * 3 - 1.6)} fill="none" strokeLinecap="round" strokeWidth={8}>
          <path d={`M134 88q18 -30 36 0t36 0t36 0M146 114q18 -26 34 0t34 0`} stroke="#2bb3c4" />
          <circle cx={192} cy={36} r={13} fill="#ffc42e" stroke="#ffc42e" />
        </g>
        {one > 0 && (
          <g>
            <path d={`M92 -26Q160 -40 ${92 + 178 * cl(one * 2)} -20`} stroke="#ff6b4a" strokeWidth={13} fill="none" strokeLinecap="round" />
            <Hand x={186} y={-66} s={80} c="#ff6b4a" show={one * 2 - 1}>
              one
            </Hand>
          </g>
        )}
        {stamps.map(([a, w, x, y, r, c, s], i) => {
          // the old stamps let go and drop away
          const d = a > 0 ? 0 : Math.max(0, t - shed - i * 0.16);
          return d > 1.2 ? null : (
            <g key={x} transform={`translate(${d * (i ? 160 : -120)} ${d * d * 1100 - d * 160}) rotate(${d * (i ? 70 : -80)} ${x} ${y})`}>
              <Stamp t={t} a={a} x={x} y={y} r={r} c={c} s={s} o={a === 0 || w === 'NOT HERE' ? 0.35 : 0.94}>
                {w}
              </Stamp>
            </g>
          );
        })}
      </Tagged>
    </Layer>
  </g>
);

/* 0  This letter has been at sea for twenty years ... It still cannot find it. */
const S0: React.FC<T> = ({t}) => {
  const yr = wd(0, 'twenty'),
    dive = wd(0, 'addressed') - 0.35,
    X = go(t),
    bx = 960,
    s = 0.36,
    by = water(3, bx, t, X)[0];
  const v = fly(t, [[0, bx + 14, by - 34, 3.5], [1.5, bx + 10, by - 56, 3.1], [yr + 0.5, 960, 560, 1.04], [dive - 0.25, 960, 556, 1.02], [dive + 0.4, bx, by - 20, 9]], 0.6),
    [ix, iy] = proj(v, bx, by - 20),
    p = pr(t, dive + 0.05, dive + 0.6, ei);
  const n = Math.max(1, Math.min(20, Math.round(1 + 19 * pr(t, yr - 0.2, yr + 1.0, lin)))),
    land = pr(t, 0.7, 1.35, eo),
    pt = popIn(t, wd(0, 'sea') + 0.1, 0.3);
  const cv = fly(t, [[dive, 960, 560, 1.5], [dive + 0.9, 960, 560, 1.0], [wd(0, 'still') - 0.1, 1010, 560, 1.03], [LE(0) + 0.6, 1040, 560, 1.12]]),
    v2 = [wd(0, 'still'), wd(0, 'cannot'), wd(0, 'find')].reduce((q, a) => knock(q, t, a, 14, 0.3), cv);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Ocean
          t={t}
          v={v}
          X={X}
          t0={0}
          pd={0.16}
          sky={[0, 1, 2, 3].map((i) => {
            const q = (t - yr + 0.35) / 0.42 - i;
            return q < 0 || q > 1 ? null : (
              <g key={i}>
                <Glow x={mix(-100, 2020, q)} y={620 - Math.sin(q * Math.PI) * 470} r={330} c="#fff3b0" o={0.95} />
                <circle cx={mix(-100, 2020, q)} cy={620 - Math.sin(q * Math.PI) * 470} r={64} fill="#fff6c4" />
              </g>
            );
          })}
        >
          <Afloat
            t={t}
            X={X}
            x={bx}
            s={s}
            lean={9}
            dy={(1 - pr(t, 0, 0.5, back)) * 44}
            mood={t < 0.9 ? 'happy' : 'hope'}
            lx={t < 1 ? 0.7 : sn(t, 1.6) * 0.9}
            ly={t > 0.8 && t < 1.9 ? -0.8 : 0}
            top={<Gull t={t} x={mix(420, 0, land)} y={mix(-300, 4, land)} s={0.95} fly={1 - land} point={pt} look={land < 1 ? -1 : t < 1.75 ? -0.6 : sn(t, 0.9) > 0 ? 1 : -1} />}
          />
          <Splash t={t} a={0.02} x={bx} y={by} r={52} n={26} />
        </Ocean>
      )}
      {t > yr - 0.2 && t < dive + 0.1 && (
        <Pop t={t} a={yr - 0.2} b={dive + 0.05} x={960} y={250} s={150} c="#ffffff" edge="#0e5c78">
          {n + (n === 1 ? ' year' : ' years')}
        </Pop>
      )}
      <Iris id="i0" x={ix} y={iy} p={p}>
        <Inside
          t={t}
          v={v2}
          mood={t > wd(0, 'find') ? 'sad' : t > wd(0, 'still') ? 'wow' : 'hope'}
          write={pr(t, dive + 0.35, wd(0, 'ocean') + 0.3, lin)}
          stamps={[
            [wd(0, 'still'), 'NOT HERE', -176, -104, -7, '#e0483a', 0.8],
            [wd(0, 'cannot'), 'NOT HERE', 190, 106, 8, '#8a56c9', 0.8],
            [wd(0, 'find'), 'NOT HERE', 60, 34, -13, '#e0483a', 1.1],
          ]}
        />
      </Iris>
    </g>
  );
};

/* the wall map: one sheet of paper, five cards. Seen twice: with five names, and with one */
const MAP: Earthy = {x: 950, y: 402, r: 200, u: 1, fr: 184};
const CARDS: [string, number, number, number, string, number][] = [
  ['PACIFIC', 208, 8, 46, 'Pacific', 0],
  ['ATLANTIC', 321, 22, 25, 'Atlantic', 3],
  ['INDIAN', 79, -14, 27, 'Indian', -4],
  ['SOUTHERN', 168, -57, 23, 'Southern', 2],
  ['ARCTIC', 172, 83, 21, 'Arctic', -2],
];
const WallMap: React.FC<{t: number; open: number; children?: any; flash?: number}> = ({t, open, children, flash = 0}) => {
  const top = 132,
    H = 548,
    b = top + H * open;
  return (
    <g>
      <rect x={452} y={top + 12} width={1010} height={H * open} fill="#8a6a48" opacity=".22" />
      <clipPath id="unroll">
        <rect x={400} y={60} width={1120} height={b - 60} />
      </clipPath>
      <g clipPath="url(#unroll)">
        <rect x={440} y={top} width={1020} height={H} fill="#fffaf0" stroke="#c8a672" strokeWidth={4} />
        <Earth t={t} {...MAP} flatSea={mixc('#74d5de', '#9bfbf2', flash)} />
        {children}
      </g>
      {[top - 8, b].map((y, i) => (
        <g key={i} stroke="#6b3d14" strokeWidth={4}>
          <rect x={420} y={y - 12} width={1060} height={24} rx={12} fill="url(#gWood)" />
          <circle cx={416} cy={y} r={17} fill="#ffcf5a" />
          <circle cx={1484} cy={y} r={17} fill="#ffcf5a" />
        </g>
      ))}
    </g>
  );
};

/* 1  It should be easy. The map shows five ... Is there a sign? */
const S1: React.FC<T> = ({t}) => {
  const mp = wd(1, 'map') - 0.1,
    so = wd(1, 'So'),
    dive = wd(1, 'Is') - 0.32,
    leg = 21.5 * pr(t, so + 0.1, dive + 0.05, (x) => x),
    [lo, la] = legAt(leg),
    [mx, my] = spot(MAP, lo, la);
  let v = fly(t, [[L(1) - 0.4, 720, 640, 1.42], [mp, 760, 600, 1.34], [mp + 0.9, 900, 520, 1.12], [wd(1, 'Pacific') - 0.2, 1010, 430, 1.64], [wd(1, 'Arctic') + 0.3, 1000, 420, 1.62], [so + 0.3, 900, 520, 1.16], [dive - 0.35, 930, 510, 1.2], [dive + 0.25, mx, my, 4.5]]);
  CARDS.forEach((c) => (v = knock(v, t, wd(1, c[4]), c[0] === 'PACIFIC' ? 12 : 6, 0.25)));
  const [ix, iy] = proj(v, mx, my),
    p = pr(t, dive - 0.05, dive + 0.45, ei),
    pac = t - wd(1, 'Pacific'),
    plan = pr(t, wd(1, 'be') - 0.1, wd(1, 'easy.') + 0.25),
    swing = pac > 0.25 ? 34 * Math.exp(-(pac - 0.25) * 1.1) * Math.sin((pac - 0.25) * 6.4) + 5 : 0;
  const sg = wd(1, 'sign') - 0.42,
    v2 = fly(t, [[dive, 980, 700, 1.7], [dive + 0.8, 980, 640, 1.12], [LE(1) + 1.2, 1020, 640, 1.2]]),
    rise = popIn(t, sg, 0.4) * (1 - pr(t, sg + 1.35, sg + 1.8, ei)),
    hop = Math.abs(sn(t, 0.84)) * 16;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Place id="maproom" v={v} d={1}>
          <WallMap t={t} open={0.03 + 0.97 * pr(t, mp, mp + 0.7, back)}>
            {t > so && <Trail e={MAP} leg={leg} w={4} />}
            {CARDS.map(([w, lon, lat, s, say, r], i) => {
              const [x, y] = spot(MAP, lon, lat);
              return (
                <Card key={w} t={t} a={wd(1, say)} x={x} y={y + (w === 'ARCTIC' ? 12 : 0)} s={s} r={r + (i ? 0 : swing)} c={['#ff6b4a', '#ffb52e', '#2fb3a4', '#8a7be0', '#ff8aa6'][i]}>
                  {w}
                </Card>
              );
            })}
            {t > so && la < 79 && <Bottle t={t} x={mx} y={my} s={(0.2 + 0.04 * popIn(t, so)) * cl((79 - la) / 9)} a={14 + sn(t, 0.9) * 10} mood="hope" lx={sn(t, 0.8)} sea={false} />}
          </WallMap>
          {t < mp + 0.3 && (
            <Say t={t} a={L(1) + 0.05} b={mp + 0.25} x={960} y={470} w={620} h={330} tx={-420} ty={150}>
              {[-152, 152].map((x, i) => (
                <g key={x} transform={`translate(${x} 72)`}>
                  <ellipse rx={106} ry={36} fill="url(#gOcean)" stroke={INK} strokeWidth={6} />
                  <path d={`M${-70 + sn(t, 1.2, i * 0.4) * 8} -4q18 -14 36 0t36 0t36 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
                </g>
              ))}
              <g stroke={INK} strokeWidth={5} strokeLinejoin="round" fill="#ffcf5a">
                <path d="M-34 88V-2L-20 -18L-6 -2V88ZM6 88V-2L20 -18L34 -2V88Z" />
                <path d="M-44 22H44V40H-44Z" fill="#ff6b4a" />
              </g>
              <Bottle t={t} x={mix(-152, 152, plan)} y={24 - Math.sin(plan * Math.PI) * 96} s={0.32} a={8 + plan * 360} mood="joy" sea={false} />
            </Say>
          )}
          <Actor t={t} id="shrug" x={262} y={990} k={0.52} feel={t < mp ? 'joy' : t < so ? 'smile' : t > wd(1, 'begin?') - 0.2 ? 'worry' : 'calm'} lx={0.9} ly={-0.6} up={t < mp || t > so ? hop : 0} a={sn(t, 1.68) * 2} />
          <Motes t={t} n={22} c="#fff3c4" o={0.6} r={3} />
        </Place>
      )}
      <Iris id="i1" x={ix} y={iy} p={p}>
        <Ocean
          t={t}
          t0={dive}
          v={v2}
          far={
            rise > 0 ? (
              <g>
                <Signpost t={t} x={1330} y={mix(1290, 870, rise)} s={1.05} turn={kf(t, [[sg + 0.55, 1], [sg + 0.72, 0.06], [sg + 0.9, -1], [sg + 1.05, -1], [sg + 1.2, 1]])} />
                <Splash t={t} a={sg} x={1330} y={850} r={130} />
              </g>
            ) : (
              <Splash t={t} a={sg} x={1330} y={850} r={130} />
            )
          }
        >
          <Afloat t={t} X={go(t)} x={690 + 50 * pr(t, sg, sg + 1.4)} s={1.05} lean={10 + 6 * pr(t, sg, sg + 0.4)} mood={t < sg + 0.3 ? 'hope' : t < sg + 0.8 ? 'joy' : t < sg + 1.3 ? 'wow' : 'sad'} lx={1} ly={t < sg + 1.4 ? -0.4 : 0.5} cork={t > sg && t < sg + 0.5 ? 18 : 0} />
        </Ocean>
      </Iris>
    </g>
  );
};

/* 2  You wrote it, when you were eight ... It set off across the Indian Ocean. */
const S2: React.FC<T> = ({t}) => {
  const c1 = wd(2, 'letter,') - 0.3,
    c2 = wd(2, 'and') + 0.05,
    grab = wd(2, 'wave') + 0.12,
    c3 = wd(2, 'you', 3) + 0.42,
    ix = wd(2, 'Indian');
  const shot = t < c1 ? 0 : t < c2 ? 1 : t < c3 ? 2 : 3;
  // A: writing on the sand
  const vA = fly(t, [[L(2) - 0.5, 760, 800, 1.5], [wd(2, 'eight.'), 800, 790, 1.42], [c1, 830, 800, 1.55]]),
    kick = sn(t, t > wd(2, 'wrote') ? 0.36 : 0.62);
  // B: the letter goes into the bottle
  const curl = pr(t, wd(2, 'letter,') - 0.05, wd(2, 'letter,') + 0.4),
    inn = pr(t, wd(2, 'bottle,') - 0.02, wd(2, 'bottle,') + 0.24, ei),
    land = wd(2, 'bottle,') + 0.24,
    vB = knock(fly(t, [[c1, 900, 560, 1.12], [c2, 1000, 600, 1.2]]), t, land, 12);
  // C: the wave
  const wx = kf(t, [[c2, 1750], [grab, 1010], [grab + 0.75, 1560], [grab + 0.95, 1500], [grab + 1.35, 1090], [grab + 1.5, 1090], [c3 + 0.4, 1900]]),
    wy = mix(1010, 930, cl((wx - 1000) / 800)),
    got = t > grab,
    got2 = t > grab + 1.42,
    vC = knock(fly(t, [[c2, 860, 700, 1.24], [grab, 900, 740, 1.3], [grab + 0.8, 1040, 720, 1.16], [grab + 1.4, 980, 740, 1.26], [c3 + 0.3, 1080, 700, 1.14]]), t, grab, 12);
  const lunge = pr(t, grab - 0.05, grab + 0.3, back);
  // D: goodbye
  const q = pr(t, c3, LE(2) + 0.9, lin),
    vD = fly(t, [[c3, 760, 700, 1.34], [ix + 0.4, 1000, 570, 1.08], [LE(2) + 0.9, 1100, 540, 1.1]]),
    j = Math.abs(sn(t, 1.0)) * 74,
    bX = mix(980, 1130, q),
    bY = mix(896, 806, q) + sn(t, 1.5) * 7;
  return (
    <g>
      <Paint />
      {shot === 0 && (
        <Place id="beach" v={vA} d={1}>
          <Shimmer t={t} y0={760} y1={880} x0={760} x1={1900} n={40} c="#ffffff" o={0.55} />
          <Castle x={1230} y={1005} s={0.86} up={popIn(t, wd(2, 'eight.') - 0.05)} />
          <g transform="translate(1030 1002) skewX(-34)" stroke="#8a5a26" strokeWidth={4}>
            <path d="M-96 -40H70V34H-96Z" fill="#fff8e6" strokeLinejoin="round" />
            {[0, 1, 2, 3].map((i) => {
              const w = cl(pr(t, L(2) - 0.3, c1, lin) * 4.4 - i);
              return w <= 0 ? null : <path key={i} d={`M-80 ${-24 + i * 15}${[...Array(Math.ceil(w * 9))].map(() => 'q4 -8 8 0t8 0').join('')}`} stroke="#2a7fa6" strokeWidth={3.4} fill="none" />;
            })}
          </g>
          <Actor t={t} id="write" x={840} y={1016} k={0.6} feel={t > wd(2, 'eight.') ? 'smile' : 'calm'} lx={0.7} ly={0.6} a={kick * 1.5} sy={1 + kick * 0.012} />
          {[0, 1, 2].map((i) => {
            const z = (t * 0.9 + i / 3) % 1;
            return <path key={i} d={`M${560 + i * 26} ${810 - z * 60}q-14 -10 -4 -24`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.sin(z * Math.PI)} />;
          })}
        </Place>
      )}
      {shot === 0 && (
        <g>
          <Tag t={t} a={L(2) - 0.1} b={wd(2, 'when') + 0.1} x={400} y={130} s={46} c="#ff6b4a">
            20 years ago
          </Tag>
          <Point t={t} a={wd(2, 'You')} x={proj(vA, 985, 770)[0]} y={proj(vA, 985, 770)[1]} dx={130} dy={-150} s={52}>
            you
          </Point>
        </g>
      )}
      {shot === 1 && (
        <g>
          <Place id="beach_blur" v={vB} d={0.6} />
          <Motes t={t} n={24} c="#fff6cf" o={0.7} />
          <Layer v={vB}>
            <ellipse cx={1080} cy={934} rx={210} ry={26} fill="#5a6fa0" opacity=".25" />
            <g transform="translate(1390 930) rotate(74) scale(1.5)" stroke="#6b3d14" strokeWidth={5} strokeLinejoin="round">
              <path d="M-21 0L-27 -56Q0 -65 27 -56L21 0Q0 8 -21 0Z" fill="url(#gCork)" />
              <ellipse cy={-56} rx={27} ry={7.5} fill="#f3cb92" />
            </g>
            {inn < 1 && (
              <g transform={`translate(${mix(mix(700, 760, curl), 1080, pr(t, wd(2, 'a', 2), wd(2, 'bottle,') - 0.04))} ${mix(mix(560, 540, curl), 330, pr(t, wd(2, 'a', 2), wd(2, 'bottle,') - 0.04, eo)) + inn * 330}) rotate(${mix(-6, 0, curl)}) scale(${1.9 * kf(inn, [[0, mix(1, 0.52, cl((pr(t, wd(2, 'a', 2), wd(2, 'bottle,') - 0.04) - 0.55) / 0.3))], [0.12, 0.52], [0.6, 0.52], [0.85, 1]])} 1.9)`}>
                {curl < 1 && (
                  <g opacity={cl((1 - curl) * 3)} transform={`scale(${mix(1, 0.3, curl)} 1)`} stroke="#8a5a26" strokeWidth={5} strokeLinejoin="round">
                    <path d="M-160 -118H160V126H-160Z" fill="#fff8e6" />
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <path key={i} d={`M-130 ${-84 + i * 32}${'q8 -14 16 0t16 0'.repeat(i === 5 ? 4 : 8)}`} stroke="#2a7fa6" strokeWidth={5} fill="none" />
                    ))}
                    <circle cx={98} cy={82} r={18} fill="#ffc42e" stroke="none" />
                  </g>
                )}
                {curl > 0.55 && (
                  <g opacity={cl((curl - 0.55) * 4)}>
                    <Letter t={t} mood={inn > 0 ? 'wow' : 'happy'} lx={0.8} />
                  </g>
                )}
              </g>
            )}
            <Bottle t={t} x={mix(2100, 1080, pr(t, c1 + 0.1, wd(2, 'glass'), eo))} y={676} s={1.9} a={(t > land ? sn(t - land, 0.5) * 7 * Math.exp((land - t) * 4) : 0) - 24 * (1 - pr(t, c1 + 0.1, wd(2, 'glass') + 0.1, back))} open sea={false} empty={inn < 1} mood={t > land + 0.2 ? 'joy' : 'wow'} sy={1 - 0.07 * (t > land ? Math.exp((land - t) * 9) : 0)} />
            <Sparks t={t} n={t > land ? 12 : 4} x={860} y={300} w={460} h={560} c="#ffffff" r={24} />
          </Layer>
        </g>
      )}
      {shot === 2 && (
        <Place id="beach" v={vC} d={1}>
          <Shimmer t={t} y0={760} y1={900} x0={800} x1={1900} n={40} c="#ffffff" o={0.55} />
          <Castle x={330} y={985} s={0.7} />
          {t < grab - 0.05 ? (
            <Actor t={t} id="write" x={620} y={1024} k={0.5} feel="wow" lx={1} ly={-0.4} />
          ) : (
            <Actor t={t} id="throw" x={mix(600, 690, lunge) + (t - grab) * 24} y={1030} k={0.5} feel={got2 ? 'wow' : 'worry'} lx={1} ly={0.2} a={mix(-10, 6, lunge) + sn(t, 0.6) * 1.5} up={Math.sin(cl((t - grab) / 0.35) * Math.PI) * 60 + (t > grab + 1.2 ? Math.abs(sn(t, 0.6)) * 26 : 0)} />
          )}
          {!got2 && (
            <g transform="translate(1010 1034) rotate(78) scale(.62)" stroke="#6b3d14" strokeWidth={6}>
              <path d="M-21 0L-27 -56Q0 -65 27 -56L21 0Q0 8 -21 0Z" fill="url(#gCork)" />
              <ellipse cy={-56} rx={27} ry={7.5} fill="#f3cb92" />
            </g>
          )}
          {!got && <Bottle t={t} x={930} y={960} s={0.56} a={12} open mood="happy" lx={-0.8} />}
          <g>
            {got && <Bottle t={t} x={wx - 64} y={wy - 120 + sn(t, 0.8) * 8} s={0.56} a={-24 + sn(t, 0.9) * 10} open={!got2} mood={t < grab + 0.9 ? 'wow' : 'joy'} lx={-0.8} />}
            <Wavey t={t} x={wx} y={wy + 24} s={0.95} mood={t > grab + 0.95 && t < grab + 1.6 ? 'polite' : 'sly'} lx={-0.8} grab={t > grab - 0.2 ? 1 : 0} />
          </g>
          <Splash t={t} a={grab} x={940} y={1020} r={110} />
          <Splash t={t} a={grab + 1.4} x={1020} y={1030} r={60} />
        </Place>
      )}
      {shot === 3 && (
        <g>
          <Place id="beach" v={vD} d={1}>
            <Shimmer t={t} y0={735} y1={900} x0={800} x1={1900} n={60} c="#ffffff" o={0.6} />
            <SeaWord t={t} x={1480} word="INDIAN" s={98} row={0} dy={-10} amp={1.6} rise={pr(t, ix - 0.25, ix + 0.8, lin)} />
            <SeaWord t={t} x={1480} word="OCEAN" s={70} row={1} dy={66} amp={1.4} rise={pr(t, ix + 0.15, ix + 1.1, lin)} />
            <Dip t={t} x={bX} y={bY} s={mix(0.5, 0.27, q)} mood="joy" lx={-0.9} cork={t < c3 + 0.9 ? Math.abs(sn(t, 0.9)) * 26 : 0} a={12} mirror={cl((q - 0.35) * 3)} />
            <Actor t={t} id="wave" x={430} y={1046} k={0.62} up={j} a={sn(t, 1.0) * 3} />
          </Place>
          <Where t={t} a={wd(2, 'across')} b={LE(2) + 0.65} leg={0.8} />
        </g>
      )}
    </g>
  );
};


/* 3  Far to the south is Antarctica ... the water became the Southern Ocean. No bump. */
const SEVEN: [string, number, number][] = [['antarctica', 112, -76], ['oceania', 134, -25], ['asia', 95, 48], ['africa', 20, 6], ['europe', 24, 53], ['southamerica', 300, -12], ['northamerica', 258, 48]];
const S3: React.FC<T> = ({t}) => {
  const kick = wd(3, 'huge') + 0.1,
    c1 = kick + 0.62,
    roll = wd(3, 'Most') - 0.05,
    c2 = wd(3, 'Somewhere') + 0.28,
    flip = wd(3, 'became') - 0.1,
    bump = wd(3, 'No') - 0.35;
  // A: the bay
  const sail = pr(t, L(3) - 0.4, kick, (x) => 1 - (1 - x) ** 1.5),
    fl = cl((t - kick) / 0.75),
    bx = mix(-60, 1130, sail) + fl * 1050,
    vA = knock(fly(t, [[L(3) - 0.4, 760, 640, 1.34], [wd(3, 'Antarctica,'), 900, 560, 1.1], [kick - 0.2, 1150, 680, 1.32], [c1, 1330, 420, 1.3]]), t, kick, 12);
  // B: the Earth, unrolled
  const u = pr(t, roll, roll + 0.6),
    spin = pr(t, roll - 0.45, roll),
    e: Earthy = {x: 960, y: mix(590, 590, u), r: 425, lon: mix(40 + (t - c1) * 26, 162, spin), lat: mix(-72, 0, spin), u, fr: 312},
    lit = (k: string) => {
      const i = SEVEN.findIndex(([n]) => n === (k === 'greenland' ? 'northamerica' : k));
      return popIn(t, roll + 0.42 + i * 0.12, 0.25);
    };
  return (
    <g>
      <Paint />
      {t < c1 && (
        <g>
          <Place id="icebay" v={vA} d={1}>
            <Shimmer t={t} y0={760} y1={1060} n={50} c="#ffffff" o={0.5} />
            {fl <= 0 ? (
              <Dip t={t} x={bx} y={930} s={0.92} mood={t > wd(3, 'Antarctica,') ? 'wow' : 'hope'} lx={0.9} ly={-0.3} a={10} />
            ) : (
              <Bottle t={t} x={bx} y={860 - Math.sin(fl * Math.PI * 0.62) * 560} s={0.92} a={10 + fl * 400} mood="wow" />
            )}
            {[0, 1, 2, 3].map((i) => (
              <Penguin key={i} t={t} x={1700 - i * 118 + (i === 3 ? mix(0, -40, pr(t, kick - 0.6, kick - 0.1)) : 0)} y={872 + (i % 2) * 18} s={i === 3 ? 1.18 : 0.98} seed={i} up={t > wd(3, 'Antarctica,') && i !== 3 ? Math.abs(sn(t, 0.9, i * 0.17)) * 34 : t > kick ? Math.abs(sn(t, 0.7, i * 0.2)) * 24 : 0} foot={i === 3 ? kf(t, [[kick - 0.35, 0], [kick - 0.08, -0.7], [kick + 0.03, 1.3], [kick + 0.4, 0]]) : 0} lx={t > kick ? 0.8 : -0.8} joy={t > kick} />
            ))}
            <Splash t={t} a={kick} x={1140} y={930} r={150} />
          </Place>
          <Snow t={t} n={46} o={0.9} />
          <Pop t={t} a={wd(3, 'Antarctica,')} b={kick - 0.05} x={860} y={230} s={128} c="#ffffff" edge="#0e5c78">
            ANTARCTICA
          </Pop>
        </g>
      )}
      {t >= c1 && t < c2 && (
        <g>
          <Place id="icebay" v={{cx: 960 + (t - c1) * 14, cy: 330, z: 1.5}} d={0.9} />
          <rect width={1920} height={1080} fill="#ffffff" opacity={0.18 + 0.3 * u} />
          <Rays x={960} y={560} c="#ffffff" o={0.3 * (1 - u)} a={t * 8} />
          <Snow t={t} n={36} o={1 - u} />
          <g transform={`translate(${960 * (1 - popIn(t, c1, 0.5))} ${560 * (1 - popIn(t, c1, 0.5))}) scale(${popIn(t, c1, 0.5)})`}>
            <Earth t={t} {...e} tint={lit}>
              {u <= 0 && <Trail e={e} leg={2.6} w={7} />}
            </Earth>
          </g>
          {SEVEN.map(([k, lon, lat], i) => {
            const [x, y] = spot(e, lon, lat),
              q = popIn(t, roll + 0.47 + i * 0.12, 0.3);
            return q <= 0 ? null : (
              <g key={k} transform={`translate(${x} ${y - 8 * Math.abs(sn(t, 1.2, i * 0.14))}) scale(${q * 1.05})`}>
                <circle r={40} fill="#fff" stroke={INK} strokeWidth={6} />
                <Txt x={0} y={18} s={52} c={INK}>
                  {i + 1}
                </Txt>
              </g>
            );
          })}
          <Pop t={t} a={c1 + 0.25} b={roll + 0.1} x={960} y={120} s={96} c="#ffffff" edge="#0e5c78">
            a continent
          </Pop>
          <Pop t={t} a={wd(3, 'seven.') - 0.05} b={c2} x={960} y={92} s={96} c="#ffffff" edge="#0e5c78">
            7 continents
          </Pop>
        </g>
      )}
      <Iris id="i3" x={960} y={620} p={pr(t, c2 - 0.35, c2 + 0.15, ei)}>
        <Ocean t={t} t0={c2 - 0.4} v={fly(t, [[c2 - 0.3, 1000, 650, 1.3], [flip, 960, 610, 1.04], [bump, 940, 620, 1.05], [bump + 0.5, 925, 650, 1.13], [LE(3) + 0.9, 920, 655, 1.17]])} far={<SeaWord t={t} X={go(t)} x={1235 - (t - c2) * 16} word="INDIAN" to="SOUTHERN" flip={pr(t, flip, flip + 0.8, lin)} s={146} />}>
          <Afloat
            t={t}
            X={go(t)}
            x={380}
            s={1.04}
            lean={t > bump && t < bump + 1.05 ? -4 : 12}
            still={t > bump && t < bump + 1.05 ? 0.8 : 0}
            mood={t < flip ? 'hope' : t < bump ? 'wow' : t < bump + 0.85 ? 'brace' : t < bump + 1.25 ? 'peek' : 'flat'}
            lx={t < bump ? 1 : t > bump + 1.25 ? -0.9 : 0.8}
            sy={t > bump && t < bump + 0.85 ? 0.9 : 1}
            sx={t > bump && t < bump + 0.85 ? 1.08 : 1}
          />
          {t > bump && t < bump + 0.9 && [0, 1, 2, 3].map((i) => <path key={i} d={`M${276 - i * 6} ${740 + i * 34}l-34 ${-14 + i * 8}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.9} />)}
        </Ocean>
        <Where t={t} a={c2 + 0.3} b={bump + 0.2} leg={2.9} />
      </Iris>
    </g>
  );
};

/* half above the water, half below: painted sky over a painted deep */
const Split: React.FC<{t: number; v: View; y?: number; children: any; top: any; under?: any}> = ({t, v, y = 330, children, top, under}) => {
  const surf = (x: number) => y + Math.sin(x / 210 - t * 1.7) * 13 + Math.sin(x / 97 - t * 2.3) * 5;
  const line = [...Array(80)].map((_, i) => `${-500 + i * 38} ${surf(-500 + i * 38).toFixed(1)}`).join('L');
  return (
    <g>
      <Place id="bigblue" v={v} d={0.35} />
      <rect width={1920} height={1080} fill="#d6fbff" opacity={0.2} />
      <Rays x={960} y={-300} n={18} c="#ffffff" o={0.12} a={90 + sn(t, 13) * 5} />
      <Motes t={t} n={34} c="#ffffff" o={0.7} r={5} vy={-26} />
      <Layer v={v}>
        {under}
        <clipPath id="air">
          <path d={`M-500 -900L${line}L2540 -900Z`} />
        </clipPath>
        <g clipPath="url(#air)">
          <g transform="translate(0 -404)">
            <Place id="openwave" v={{cx: 960 + sn(t, 40) * 30, cy: 540, z: 1.2}} d={1} />
          </g>
        </g>
        {top}
        <path d={`M${line}L2540 ${y + 40}${[...Array(80)].map((_, i) => `L${2502 - i * 38} ${(surf(2502 - i * 38) + 26 + 8 * Math.sin(i * 0.7 + t)).toFixed(1)}`).join('')}Z`} fill="#d9fff9" opacity={0.75} />
        <path d={`M${line}`} fill="none" stroke="#fff" strokeWidth={8} />
        {children}
      </Layer>
    </g>
  );
};

/* 4  Next, the Pacific ... The whale has just come from another ocean, and did not notice a border. */
const S4: React.FC<T> = ({t}) => {
  const big = wd(4, 'largest.') - 0.15,
    un = wd(4, 'All') - 0.1,
    c1 = wd(4, 'The', 4) - 0.05,
    rise = wd(4, 'whale') - 0.45,
    dir = wd(4, 'directions.') - 0.12,
    c2 = wd(4, 'The', 5) - 0.1,
    c3 = wd(4, 'did') - 0.3;
  const X = go(t),
    by = water(3, 960, t, X)[0];
  const vA = fly(t, [[L(4) - 0.4, 974, by - 30, 3.4], [wd(4, 'Pacific,') - 0.3, 970, by - 40, 3.1], [big, 960, 560, 1.04], [un, 960, 560, 1.02]], 0.5),
    ball = pr(t, big, un - 0.12),
    u = pr(t, un, un + 0.6),
    fr = 326,
    e: Earthy = {x: 960, y: mix(540, 530, u), r: 440, lon: mix(214, 162, pr(t, big, un)), lat: 0, u, fr},
    fly1 = (i: number) => pr(t, un + 0.65 + (i % 37) * 0.024, un + 1.25 + (i % 37) * 0.024),
    gone = pr(t, un + 0.6, un + 1.3);
  const hex = (r: number) => [...Array(6)].map((_, k) => `${(Math.sin((k * Math.PI) / 3) * r).toFixed(1)},${(Math.cos((k * Math.PI) / 3) * r).toFixed(1)}`).join(' ');
  const vC = knock(fly(t, [[c1, 720, 455, 1.3], [rise + 0.7, 930, 540, 1.02], [dir, 980, 520, 1.0], [c2, 1010, 520, 1.03]]), t, rise + 0.3, 14);
  const wy = kf(t, [[rise, 1500], [rise + 0.75, 700], [c2 + 1, 690]], eo),
    aim = kf(t, [[dir, 0], [dir + 0.16, -62], [dir + 0.38, -62], [dir + 0.54, 62], [dir + 0.76, 62], [dir + 0.92, 0]], back);
  const swim = pr(t, c2 - 0.3, c3 + 0.4, lin),
    ax = mix(1560, 330, swim);
  return (
    <g>
      <Paint />
      {t < c1 && (
        <g>
          <Place id="cloudsea" v={{cx: 960, cy: 480, z: 1.12 + (t - big) * 0.02}} d={0.8} />
          {ball > 0 && (
            <g>
              <rect width={1920} height={1080} fill="#ffffff" opacity={0.42 * u} />
              <Earth t={t} {...e} land={1 - gone * 0.72}>
                <EName e={e} lon={e.lon! + 22} lat={2} s={104} o={1 - u * 2}>
                  PACIFIC
                </EName>
              </Earth>
              {gone > 0 &&
                TILES.map(([k, x0, y0, x1, y1], i) => {
                  const p = fly1(i),
                    lift = Math.sin(p * Math.PI),
                    x = e.x + mix(x0, x1, p) * fr,
                    y = e.y + mix(y0, y1, p) * fr - lift * 70;
                  return <polygon key={i} points={hex(TILE_R * fr * 0.95 * mix(0.2, 1, cl(p * 3 + gone)) * (1 + lift * 0.25))} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(lift * 60).toFixed(1)})`} fill={TILE_OF[k] === 'antarctica' ? '#f4fbff' : LANDC[TILE_OF[k]]} stroke={INK} strokeWidth={3} strokeLinejoin="round" />;
                })}
              {t > wd(4, 'inside') &&
                SPARE.map(([x, y], i) => {
                  const p = popIn(t, wd(4, 'inside') + 0.15 + i * 0.02, 0.25);
                  return <polygon key={i} points={hex(TILE_R * fr * 0.9 * p * (1 + 0.06 * sn(t, 0.7, i * 0.1)))} transform={`translate(${e.x + x * fr} ${e.y + y * fr})`} fill="#e2fffb" stroke="#ffffff" strokeWidth={5} strokeLinejoin="round" />;
                })}
            </g>
          )}
          {ball < 1 && (
            <g>
              <clipPath id="toball">
                <circle cx={960} cy={540} r={mix(1180, 440, ball)} />
              </clipPath>
              <g clipPath="url(#toball)" opacity={cl((1 - ball) * 4)}>
                <Ocean t={t} t0={L(4) - 0.4} v={vA} X={X} pd={0.16} far={<SeaWord t={t} X={X} x={960} word="PACIFIC" s={230} row={1} dy={-10} rise={pr(t, wd(4, 'Pacific,') - 0.2, wd(4, 'Pacific,') + 0.8, lin)} />}>
                  <Afloat t={t} X={X} x={960} s={0.34} mood={t < wd(4, 'Pacific,') ? 'flat' : 'wow'} lx={sn(t, 1.5)} ly={-0.4} />
                </Ocean>
              </g>
              {ball > 0 && <circle cx={960} cy={540} r={mix(1180, 440, ball)} fill="none" stroke="#fff" strokeWidth={14} />}
            </g>
          )}
          {t > wd(4, 'fit') && (
            <Pop t={t} a={wd(4, 'inside')} b={c1 + 0.05} x={1010} y={985} s={62} c="#ffffff" edge="#0e5c78">
              all the land, and still some water
            </Pop>
          )}
        </g>
      )}
      {((t >= c1 && t < c2) || t >= c3) && (
        <g>
          {t < c2 ? (
            <Split
              t={t}
              v={vC}
              top={<Bottle t={t} x={560} y={300 + sn(t, 2.4) * 10} s={0.92} a={8 + sn(t, 2.9) * 5} mood={t < rise + 0.2 ? 'hope' : t < rise + 1 ? 'wow' : 'happy'} lx={t < rise ? 0.6 : t > dir ? sn(t, 0.6) : 0.7} ly={t < rise ? 0 : t > dir ? -0.4 : 0.9} />}
              under={
                <g>
                  {t > dir - 0.2 && <Fluke x={1560} y={mix(620, 262, popIn(t, dir - 0.2, 0.3))} s={0.86} a={aim} />}
                  <Whale t={t} x={760} y={wy} s={1.25} look={-0.9} ly={-0.9} up={t > dir - 0.2} aim={t > dir - 0.45 ? kf(t, [[dir - 0.45, 0], [dir - 0.2, -70]]) : undefined} />
                  {[...Array(14)].map((_, i) => {
                    const z = (t * 0.6 + rnd(i)) % 1;
                    return <Bubble key={i} x={520 + rnd(i * 3) * 1300} y={1080 - z * 740} r={8 + rnd(i * 7) * 16} o={Math.sin(z * Math.PI)} />;
                  })}
                </g>
              }
            >
              <Splash t={t} a={dir - 0.1} x={1560} y={330} r={170} n={24} />
            </Split>
          ) : (
            <Split t={t} v={fly(t, [[c3, 1040, 545, 1.07], [LE(4) + 0.8, 990, 548, 1.12]])} y={330} top={<Bottle t={t} x={430} y={302 + sn(t, 2.4) * 10} s={0.78} a={8 + sn(t, 2.9) * 5} mood={t > wd(4, 'border.') ? 'flat' : 'hope'} lx={0.8} ly={0.8} />} under={<Whale t={t} x={860} y={760} s={2.3} look={kf(t, [[c3 + 0.3, 0], [c3 + 0.42, -1], [c3 + 0.75, -1], [c3 + 0.9, 1], [c3 + 1.25, 1], [c3 + 1.4, 0]])} lid={kf(t, [[wd(4, 'border.'), 0.44], [wd(4, 'border.') + 0.2, 0.62]])} />}>
              {null}
            </Split>
          )}
          {t < c2 && (
            <g>
              <Layer v={vC}>
                {t > dir - 0.2 && (
                  <g>
                    <clipPath id="abv">
                      <rect x={1000} y={-600} width={1200} height={936} />
                    </clipPath>
                    <g clipPath="url(#abv)">
                      <Fluke x={1560} y={mix(620, 262, popIn(t, dir - 0.2, 0.3))} s={0.86} a={aim} />
                    </g>
                  </g>
                )}
              </Layer>
              <Say t={t} a={wd(4, 'asks') - 0.1} b={dir + 0.3} x={1040} y={150} w={470} h={124} tx={-290} ty={76}>
                <Txt x={0} y={20} s={56} c={INK}>
                  next ocean?
                </Txt>
              </Say>
            </g>
          )}
          {t >= c3 && (
            <Say t={t} a={wd(4, 'notice')} x={1330} y={262} w={590} h={148} tx={-230} ty={170}>
              <Txt x={0} y={24} s={66} c={INK}>
                what border?
              </Txt>
            </Say>
          )}
        </g>
      )}
      {t >= c2 && t < c3 && (
        <g>
          <Place id="bigblue" v={{cx: mix(1180, 760, swim), cy: 500, z: 1.3}} d={1} />
          <rect width={1920} height={1080} fill="#d6fbff" opacity={0.2} />
          <Rays x={960} y={-300} n={18} c="#ffffff" o={0.12} a={90 + sn(t, 13) * 5} />
          <DeepWord t={t} x={1500 + swim * 380} y={210} s={170}>
            INDIAN
          </DeepWord>
          <DeepWord t={t} x={330 + swim * 380} y={210} s={170}>
            PACIFIC
          </DeepWord>
          <Whale t={t} x={ax} y={600 + sn(t, 3.2) * 16} s={1.0} look={-0.2} swim={1.6} />
          {[...Array(5)].map((_, i) => (
            <Fish key={i} t={t} x={ax - 330 + i * 62 - (i % 2) * 24} y={690 + (i % 3) * 62} s={0.7} c={['#ff9a5c', '#ffd84a', '#ff8aa6'][i % 3]} seed={i} flip />
          ))}
          <Motes t={t} n={40} c="#ffffff" o={0.8} r={5} vx={120} vy={-10} />
        </g>
      )}
    </g>
  );
};

/* 5  North, through a narrow gap, is the Arctic ... land with water all around it. */
const AREAS: [string, number, number, number, number][] = [['PACIFIC', 910, 600, 140, 43], ['ATLANTIC', 1174, 638, 102, 30], ['INDIAN', 1391, 647, 93, 33], ['SOUTHERN', 1592, 689, 51, 34], ['ARCTIC', 1779, 697, 43, 34]];
const S5: React.FC<T> = ({t}) => {
  const sq = wd(5, 'narrow') - 0.15,
    out = wd(5, 'gap,') + 0.2,
    c1 = wd(5, 'Arctic,') - 0.22,
    hat = wd(5, 'hat'),
    c2 = wd(5, 'Then') - 0.1,
    ring0 = wd(5, 'water') - 0.35,
    ring1 = wd(5, 'it.') + 0.35;
  const bx = kf(t, [[L(5) - 0.4, 250], [sq, 800], [out - 0.05, 960], [out + 0.3, 1420], [c1 + 0.4, 1560]], (x) => x),
    tight = cl((t - sq) / 0.15) * (t < out ? 1 : 0),
    pop = pr(t, out, out + 0.5, back),
    vA = knock(fly(t, [[L(5) - 0.4, 640, 700, 1.25], [sq, 930, 740, 1.42], [out, 970, 740, 1.46], [c1 + 0.3, 1240, 660, 1.12]]), t, out, 16),
    wob = t > out ? sn(t - out, 0.5) * 3 * Math.exp((out - t) * 3) : tight * Math.sin(t * 60) * 0.5;
  const e: Earthy = {x: 440, y: 610, r: 300, lon: 190 + (t - c1) * 10, lat: 56},
    drop = pr(t, hat - 0.3, hat, ei),
    settle = t > hat ? Math.exp((hat - t) * 6) * Math.sin((t - hat) * 22) : 0;
  const k = 1640,
    tl = 0.52,
    gx = 965,
    gy = 838,
    up = popIn(t, wd(5, 'Greenland,') - 0.2, 0.5),
    rp = pr(t, ring0, ring1, (x) => x),
    ri = rp * 72,
    at = (q: number): [number, number] => {
      const i = Math.floor(q) % 72,
        a = GRING[i],
        b = GRING[i + 1],
        f = q - Math.floor(q);
      return [gx + mix(a[0], b[0], f) * k, gy + mix(a[1], b[1], f) * k * tl];
    },
    off = 38,
    [rx, ry] = at(ri + off),
    vC = fly(t, [[c2, 880, 700, 1.12], [wd(5, 'island:'), 965, 800, 1.34], [ring1, 965, 800, 1.4], [LE(5) + 0.8, 965, 790, 1.3]]);
  const ringPath = 'M' + [...Array(Math.max(2, Math.ceil(ri) + 1))].map((_, i) => at(Math.min(i, ri) + off).map((n) => n.toFixed(1)).join(' ')).join('L');
  const behind = ry < gy;
  const runner = (
    <g>
      <ellipse cx={rx} cy={ry + 2} rx={46} ry={11} fill="none" stroke="#fff" strokeWidth={7} opacity=".9" />
      <Bottle t={t} x={rx} y={ry - 24} s={0.42} a={10 + sn(t, 0.6) * 6} hat={1} mood={rp >= 1 ? 'joy' : 'happy'} lx={rp < 1 && !behind ? -0.8 : 0.8} />
    </g>
  );
  return (
    <g>
      <Paint />
      {t < c1 && (
        <g>
          <Place id="icebay" v={vA} d={1}>
            <Shimmer t={t} y0={760} y1={1060} n={50} c="#ffffff" o={0.5} />
            <Berg x={1250} y={846 - tight * 8} s={1.0} a={wob} />
            <Dip t={t} x={bx} y={914 - Math.sin(pop * Math.PI) * 60} s={0.8} mood={t < sq ? 'hope' : t < out ? 'brace' : 'joy'} lx={0.9} sx={mix(1, 0.7, tight)} sy={mix(1, 1.2, tight)} a={t < out ? 8 : 8 + (1 - pop) * 30} hat={popIn(t, out + 0.08, 0.3)} wake={t < sq || t > out ? 1 : 0.2} />
            <Berg x={600} y={1300 + tight * 12} s={0.98} flip a={-wob} />
            <Splash t={t} a={out} x={1010} y={920} r={150} n={24} />
            {t > out &&
              t < out + 0.9 &&
              [...Array(9)].map((_, i) => {
                const d = t - out;
                return <path key={i} d="M-12 -8L10 -12L14 8L-8 12Z" fill="#fff" stroke="#6fb2c8" strokeWidth={3} transform={`translate(${1010 + (rnd(i) - 0.4) * 700 * d} ${800 - rnd(i * 3) * 620 * d + 900 * d * d}) rotate(${d * 500 * rnd(i * 5)})`} />;
              })}
          </Place>
          <Snow t={t} n={40} o={0.9} />
          <Where t={t} a={L(5) + 0.1} b={c1 - 0.1} leg={10.7} x={1690} y={220} r={150} />
        </g>
      )}
      {t >= c1 && t < c2 && (
        <g>
          <Place id="cloudsea" v={fly(t, [[c1, 900, 470, 1.3], [c2, 1060, 450, 1.36]])} d={1} />
          <rect width={1920} height={1080} fill="#ffffff" opacity={0.2} />
          <Snow t={t} n={36} o={0.8} />
          <g transform={`translate(0 ${-settle * 10}) translate(440 610) scale(${popIn(t, c1 - 0.02, 0.45)}) translate(-440 -610)`}>
            <Earth t={t} {...e}>
              <path d={'M' + [...Array(40)].map((_, i) => spot(e, i * 9, 76).slice(0, 2).join(' ')).join('L') + 'Z'} fill="#ffffff" opacity=".9" />
              <Trail e={e} leg={12.4} w={6} />
              <EName e={e} lon={190} lat={83} s={66} o={1 - pr(t, hat - 0.2, hat)}>
                ARCTIC
              </EName>
            </Earth>
            {t > hat - 0.3 && <IceHat x={440 - 22} y={mix(-260, 398, drop) + settle * 14} s={1.3} a={-7 + settle * 5} />}
            {t > hat - 0.1 && (
              <g transform="translate(440 652)">
                {[-58, 58].map((d) => (
                  <path key={d} d={`M${d - 24} 0q24 -26 48 0`} stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" opacity={popIn(t, hat, 0.2)} />
                ))}
                <path d="M-34 44Q0 78 34 44" stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" opacity={popIn(t, hat, 0.2)} />
              </g>
            )}
          </g>
          {AREAS.map(([w, x, y, r, s], i) => {
            const p = popIn(t, wd(5, 'the', 2) - 0.25 + i * 0.09, 0.35),
              last = i === 4,
              j = last && t > wd(5, 'smallest,') ? Math.abs(sn(t, 0.8)) * 46 : 0;
            return p <= 0 ? null : (
              <g key={w} transform={`translate(${x} ${y - j + sn(t, 2.5, i * 0.2) * 5}) scale(${p})`}>
                <circle r={r} fill="url(#gOcean)" stroke={INK} strokeWidth={6} />
                <path d={`M${-r * 0.62} ${-r * 0.3}A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.1} ${-r * 0.68}`} stroke="#fff" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
                {i < 3 ? (
                  <Txt x={0} y={s * 0.36} s={s}>
                    {w}
                  </Txt>
                ) : (
                  <text textAnchor="middle" y={r + 52} fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#0e5c78">
                    {w}
                  </text>
                )}
                {last && <IceHat x={-3} y={-27} s={0.225 * popIn(t, hat, 0.3)} a={-6} />}
                {last && (
                  <g fill={INK}>
                    <circle cx={-10} cy={4} r={5} />
                    <circle cx={12} cy={4} r={5} />
                    <path d="M-8 15q9 8 18 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
                  </g>
                )}
              </g>
            );
          })}
        </g>
      )}
      {t >= c2 && (
        <g>
          <Place id="icebay" v={vC} d={1}>
            <Shimmer t={t} y0={720} y1={1060} n={60} c="#ffffff" o={0.55} />
            {rp > 0 && <path d={ringPath} fill="none" stroke="#1fd3cf" strokeWidth={34} strokeLinejoin="round" strokeLinecap="round" opacity={0.95} />}
            {rp > 0 && <path d={ringPath} fill="none" stroke="#e6fffb" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" strokeDasharray="34 26" strokeDashoffset={-t * 90} />}
            {rp >= 1 && <path d={ringPath} fill="none" stroke="#fff" strokeWidth={34 + 60 * pr(t, ring1, ring1 + 0.5)} opacity={0.7 * (1 - pr(t, ring1, ring1 + 0.5))} />}
            {behind && runner}
            <g transform={`translate(0 ${(1 - up) * 130})`} opacity={cl(up * 3)}>
              <Isle which="greenland" x={gx} y={gy} k={k * Math.max(0.2, up)} tilt={tl} h={58} />
            </g>
            <Splash t={t} a={wd(5, 'Greenland,') - 0.2} x={gx} y={gy + 120} r={190} n={26} />
            {!behind && runner}
          </Place>
          <Snow t={t} n={36} o={0.8} />
          <Pop t={t} a={wd(5, 'Greenland,')} b={wd(5, 'land')} x={960} y={150} s={118} c="#ffffff" edge="#0e5c78">
            GREENLAND
          </Pop>
          <Tag t={t} a={wd(5, 'largest') - 0.05} b={wd(5, 'land')} x={960} y={262} s={48} c="#ff6b4a">
            the largest island
          </Tag>
          <Pop t={t} a={wd(5, 'land')} x={960} y={150} s={88} c="#ffffff" edge="#0e5c78">
            island = water all around
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 6  Down the Atlantic float algae ... Even the rain on your school may have begun at sea. */
const S6: React.FC<T> = ({t}) => {
  const lens = wd(6, 'most') - 0.15,
    full = wd(6, 'tiny') - 0.1,
    c2 = wd(6, 'Even') - 0.12,
    half = wd(6, 'half');
  const vA = fly(t, [[L(6) - 0.4, 900, 210, 1.42], [wd(6, 'Atlantic') + 0.1, 900, 220, 1.4], [wd(6, 'algae,') + 0.2, 960, 590, 1.12], [full, 960, 600, 1.18]]),
    grow = pr(t, full, full + 0.75, ei),
    lr = popIn(t, lens, 0.4) * 190 + grow * 1500,
    lx = mix(1180, 960, grow),
    ly = mix(520, 540, grow);
  const jewel = (n: number, R: number) =>
    [...Array(n)].map((_, i) => (
      <Alga key={i} t={t} x={((((i % 9) * 245 + (Math.floor(i / 9) % 2) * 120 + rnd(i * 2.2) * 90 + t * 34) % 2205) + 2205) % 2205 - 140} y={120 + Math.floor(i / 9) * 270 + rnd(i * 5.1) * 90 + sn(t, 3 + rnd(i) * 2, rnd(i)) * 26} r={R * (0.6 + 0.9 * rnd(i * 7))} seed={i + 1} face={i % 7 === 3} />
    ));
  const dial = popIn(t, wd(6, 'makes') - 0.35, 0.45),
    fill = pr(t, wd(6, 'about') - 0.1, half + 0.45, eio);
  // rain
  const vC = fly(t, [[c2, 800, 640, 1.34], [wd(6, 'rain') + 0.1, 880, 480, 1.1], [wd(6, 'school'), 1060, 520, 1.16], [LE(6) + 0.8, 1130, 560, 1.24]]),
    form = pr(t, c2 + 0.15, wd(6, 'rain') + 0.25, back),
    cx = kf(t, [[c2 + 0.1, 560], [wd(6, 'rain') + 0.3, 640], [wd(6, 'school') + 0.05, 1400], [LE(6) + 1, 1420]]),
    cy = kf(t, [[c2 + 0.1, 760], [wd(6, 'rain') + 0.3, 360], [wd(6, 'school'), 330]]),
    wet = pr(t, wd(6, 'school') + 0.1, wd(6, 'school') + 0.4);
  return (
    <g>
      <Paint />
      {t < c2 && grow < 1 && (
        <g>
          <Place id="reef" v={vA} d={0.8} />
          <rect width={1920} height={1080} fill="#e2fffb" opacity={0.12} />
          <Rays x={960} y={-260} n={18} c="#ffffff" o={0.12} a={90 + sn(t, 12) * 5} />
          <Layer v={vA}>
            <DeepWord t={t} x={960 - (t - L(6)) * 26} y={300} s={190}>
              ATLANTIC
            </DeepWord>
            <Bottle t={t} x={560 + (t - L(6)) * 50} y={-6} s={0.56} a={14 + sn(t, 2.2) * 8} mood="wow" lx={0.5} ly={0.9} />
            {[...Array(6)].map((_, i) => (
              <Fish key={i} t={t} x={(((t - L(6)) * (150 + i * 22) + i * 330) % 2300) - 200} y={600 + (i % 3) * 110 + sn(t, 2, i * 0.2) * 16} s={0.9 - (i % 3) * 0.14} c={['#ff9a5c', '#ffd84a', '#ff8aa6'][i % 3]} seed={i} />
            ))}
          </Layer>
          <Motes t={t} n={110} c="#c9f26a" o={0.95} r={4.5} vx={40} vy={-6} />
          <Motes t={t} n={50} c="#5fd08a" o={0.95} r={6} vx={30} vy={6} seed={9} />
        </g>
      )}
      {t < c2 && t > lens && (
        <Lens id="lens" x={lx} y={ly} r={lr} handle={grow < 0.5}>
          <Place id="bigblue" v={{cx: 960 + (t - lens) * 12, cy: 420, z: 1.3}} d={1} />
          <rect width={1920} height={1080} fill="#e4ffe9" opacity={0.42} />
          <Rays x={960} y={-260} n={18} c="#ffffff" o={0.12} a={90 + sn(t, 12) * 5} />
          <g transform={grow >= 1 ? undefined : `translate(${lx} ${ly}) scale(${mix(0.62, 1, grow)}) translate(-960 -540)`}><g opacity={1 - 0.45 * dial}>{jewel(36, 70)}</g></g>
          {t > wd(6, 'Life') &&
            [...Array(26)].map((_, i) => {
              const z = (t * (0.32 + rnd(i) * 0.3) + rnd(i * 3)) % 1;
              return <Bubble key={i} x={rnd(i * 11) * 1920 + sn(t, 2, rnd(i)) * 20} y={1120 - z * 1240} r={10 + rnd(i * 7) * 24} o={Math.sin(z * Math.PI)} />;
            })}
        </Lens>
      )}
      {t < c2 && dial > 0 && (
        <g transform={`translate(960 580) scale(${dial * (1 + 0.012 * sn(t, 1.8))})`}>
          <circle r={352} fill="#ffffff" opacity=".45" />
          <clipPath id="dl">
            <circle r={300} />
          </clipPath>
          <circle r={300} fill="#f4fffc" />
          <g clipPath="url(#dl)">
            <rect x={0} y={-300} width={300} height={600} fill="#e9f3d2" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(${70 + (i % 2) * 100} ${230 - i * 104}) rotate(${sn(t, 3, i * 0.2) * 5 + 20})`} opacity=".85">
                <path d="M0 40Q-46 -6 0 -62Q46 -6 0 40Z" fill="#b8dc8a" stroke="#6b9c4a" strokeWidth={5} />
                <path d="M0 54V-40" stroke="#6b9c4a" strokeWidth={5} />
              </g>
            ))}
            <g transform={`translate(0 ${mix(620, 0, fill)})`}>
              <path d={`M-320 ${-300 + sn(t, 1.4) * 6}Q-240 ${-324} -160 -300T0 -300V320H-320Z`} fill="url(#gCurl)" />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Alga key={i} t={t} x={-70 - (i % 2) * 110} y={-210 + i * 84} r={40} seed={i * 3 + 4} face={i === 2 || i === 5} />
              ))}
            </g>
            <path d="M0 -300V300" stroke={INK} strokeWidth={9} />
          </g>
          <circle r={300} fill="none" stroke={INK} strokeWidth={13} />
          <path d="M-236 -112A262 262 0 0 1 -96 -244" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity=".9" />
          <Pop t={t} a={half} x={-560} y={0} s={118} c="#ffffff" edge="#0e7f88">
            half
          </Pop>
          <Tag t={t} a={half + 0.1} x={-150} y={372} s={42} c="#12829a">
            sea
          </Tag>
          <Tag t={t} a={half + 0.25} x={150} y={372} s={42} c="#5f9440">
            land
          </Tag>
        </g>
      )}
      {t < c2 && dial > 0 && (
        <Pop t={t} a={wd(6, 'oxygen') - 0.05} x={960} y={112} s={80} c="#ffffff" edge="#0e7f88">
          oxygen made on Earth
        </Pop>
      )}
      {t >= c2 && (
        <g>
          <Place id="cloudsea" v={vC} d={1}>
            <Shimmer t={t} y0={805} y1={960} x0={650} x1={1500} n={40} c="#ffffff" o={0.7} />
            {[...Array(12)].map((_, i) => {
              const z = ((t - c2) * 1.1 + i / 12) % 1;
              return t > wd(6, 'rain') + 0.5 ? null : <path key={i} d={`M${mix(420 + i * 44, cx, z * 0.8)} ${mix(900, cy + 60, z)}q18 -22 0 -44t0 -44`} stroke="#ffffff" strokeWidth={15 * (1 - z * 0.4)} fill="none" strokeLinecap="round" opacity={Math.sin(z * Math.PI) * 0.95} />;
            })}
            <path d="M1010 1140Q1060 950 1240 912Q1420 868 1620 900Q1840 930 2060 900V1140Z" fill="#a7d873" stroke={INK} strokeWidth={6} />
            <path d="M1064 1040Q1130 960 1260 936Q1420 900 1600 926" fill="none" stroke="#d8f2a4" strokeWidth={12} strokeLinecap="round" />
            {[1180, 1720, 1800].map((x, i) => (
              <g key={x} transform={`translate(${x} ${960 - i * 6}) rotate(${sn(t, 3, i * 0.3) * 2})`} stroke={INK} strokeWidth={5}>
                <path d="M-7 0L-4 -60H4L7 0Z" fill="#b97c3e" />
                <circle cy={-88} r={44} fill="#6cbf6a" />
                <circle cx={-14} cy={-100} r={15} fill="#a5e08d" stroke="none" />
              </g>
            ))}
            {wet > 0 && (
              <g stroke="#3aa9d6" strokeWidth={6} strokeLinecap="round">
                {[...Array(60)].map((_, i) => {
                  const z = (rnd(i * 3) + t * 1.5) % 1;
                  return <path key={i} d={`M${cx - 170 + rnd(i * 7) * 340} ${cy + 80 + z * 420}l-5 28`} opacity={wet * 0.9} />;
                })}
              </g>
            )}
            <School t={t} x={1430} y={924} s={0.92} umb={pr(t, wd(6, 'school') + 0.35, wd(6, 'school') + 1.1, lin)} />
            {form > 0 && <Cloudy t={t} x={cx} y={cy} s={form * 0.98} mood={wet > 0 ? 'happy' : form < 0.9 ? 'puff' : 'calm'} lx={0.8} ly={cx > 1000 ? 0.7 : 0} bag={popIn(t, wd(6, 'on', 2) - 0.1)} />}
          </Place>
        </g>
      )}
    </g>
  );
};

/* 7  There is also plastic ... Out here, there is no such place as away. */
const S7: React.FC<T> = ({t}) => {
  const see = wd(7, 'plastic.'),
    c1 = wd(7, 'A') - 0.12,
    c2 = wd(7, 'Out') + 0.38,
    lid = wd(7, 'no') - 0.1,
    fall = wd(7, 'place') - 0.05,
    thru = fall + 0.75;
  const vA = fly(t, [[L(7) - 0.4, 1080, 600, 1.42], [see, 1010, 590, 1.3], [c1, 960, 600, 1.36]]),
    q = pr(t, L(7) - 0.3, c1 + 0.2, lin),
    pan = (t - c1) * 640; // the camera follows the bag; the names go by, the water stays
  const vC = fly(t, [[c2, 760, 560, 1.3], [lid, 1010, 600, 1.12], [thru, 1040, 640, 1.2], [LE(7) + 0.9, 1090, 660, 1.14]]),
    bx = kf(t, [[c2 - 0.2, 420], [fall - 0.35, 1040], [fall, 1120], [thru, 1120], [LE(7) + 1.2, 1560]]),
    by = kf(t, [[c2 - 0.2, 430], [fall - 0.35, 330], [fall, 360], [thru, 960], [LE(7) + 1.2, 800]], (x) => x * x * (3 - 2 * x)),
    inBin = t > fall - 0.05 && t < thru + 0.3;
  return (
    <g>
      <Paint />
      {t < c1 && (
        <g>
          <Place id="reef" v={vA} d={1}>
            {[...Array(7)].map((_, i) => (
              <Fish key={i} t={t} x={720 + i * 112 + mix(0, 60, cl((see - t) * -1 + 1))} y={430 + (i % 3) * 96} s={0.8} c={['#ff9a5c', '#ffd84a', '#ff8aa6'][i % 3]} seed={i} still={t > see - 0.1 ? 1 : 0} flip={t > see - 0.05} />
            ))}
            <Turtle t={t} x={mix(420, 900, q)} y={mix(800, 760, q) - Math.sin(q * Math.PI) * 30 + 40} s={0.92} a={kf(t, [[see, 0], [see + 0.6, -12]])} look={0.9} wow={t > see - 0.1 ? 1 : 0} />
            <Bag t={t} x={mix(1560, 1190, q)} y={mix(330, 620, q)} s={1.0} a={-8} />
          </Place>
          <rect width={1920} height={1080} fill="#e6f1f4" opacity={0.34 * pr(t, see - 0.2, see + 0.4)} />
          <Motes t={t} n={24} c="#ffffff" o={0.6} r={4} vy={-10} />
          <Pop t={t} a={see - 0.05} b={c1 + 0.05} x={960} y={180} s={110} c="#ffffff" edge="#0e5c78">
            plastic
          </Pop>
        </g>
      )}
      {t >= c1 && t < c2 && (
        <g>
          <Place id="bigblue" v={{cx: mix(720, 1200, (t - c1) / (c2 - c1)), cy: 500, z: 1.32}} d={1} />
          <rect width={1920} height={1080} fill="#d6fbff" opacity={0.24} />
          <Rays x={960} y={-300} n={18} c="#ffffff" o={0.12} a={90 + sn(t, 13) * 5} />
          <DeepWord t={t} x={1060 - pan * 0.62} y={250} s={180}>
            ATLANTIC
          </DeepWord>
          <DeepWord t={t} x={2350 - pan * 0.62} y={250} s={180}>
            INDIAN
          </DeepWord>
          {[...Array(5)].map((_, i) => (
            <Fish key={i} t={t} x={2300 + i * 210 - pan * (0.8 + (i % 2) * 0.2)} y={830 + (i % 3) * 70} s={0.75} c={['#ff9a5c', '#ffd84a', '#ff8aa6'][i % 3]} seed={i} flip />
          ))}
          <Bag t={t} x={940 + sn(t, 3.4) * 40} y={620 + sn(t, 2.5) * 34} s={1.7} />
          <Motes t={t} n={60} c="#ffffff" o={0.8} r={5} vx={-420} vy={-6} />
          <Where t={t} a={c1 + 0.15} b={c2} leg={mix(20.6, 23.4, (t - c1) / (c2 - c1))} x={220} y={860} />
        </g>
      )}
      {t >= c2 && (
        <g>
          <Place id="bigblue" v={vC} d={1}>
            <rect x={-200} y={-200} width={2400} height={1500} fill="#d6fbff" opacity={0.22} />
            <Rays x={960} y={-300} n={18} c="#ffffff" o={0.12} a={90 + sn(t, 13) * 5} />
            <ellipse cx={1120} cy={1010} rx={210} ry={26} fill="#2d7f9c" opacity=".3" />
            <Bin x={1120} y={740} s={1.0} lid={popIn(t, lid, 0.4)} part="back" />
            {inBin && <Bag t={t} x={bx} y={by} s={0.95} />}
            <Bin x={1120} y={740} s={1.0} lid={popIn(t, lid, 0.4)} part="front" />
            {!inBin && <Bag t={t} x={bx} y={by} s={0.95} />}
            {t > thru - 0.1 && t < thru + 0.9 && [...Array(8)].map((_, i) => <Bubble key={i} x={1040 + i * 24} y={960 - (t - thru + 0.1) * (120 + rnd(i) * 160)} r={9 + rnd(i * 3) * 12} o={cl(thru + 0.9 - t)} />)}
            <Turtle t={t} x={560 + sn(t, 4) * 14} y={800 + sn(t, 3) * 12} s={0.95} look={t < fall ? 0.6 : 1} wow={t > thru - 0.1 ? 1 : 0} />
          </Place>
          <Motes t={t} n={30} c="#ffffff" o={0.7} r={5} vx={30} vy={-8} />
        </g>
      )}
    </g>
  );
};

/* 8  Round the tip of Africa ... Somebody picks up the bottle. It is you, twenty years older. */
const S8: React.FC<T> = ({t}) => {
  const c1 = wd(8, 'the', 2) - 0.2,
    flip = wd(8, 'called') - 0.05,
    nod = wd(8, 'again.') - 0.1,
    c2 = wd(8, 'one') - 0.25,
    thud = wd(8, 'sand.') + 0.08,
    pick = wd(8, 'picks') - 0.62,
    lift = wd(8, 'the', 3),
    c3 = wd(8, 'you,') + 0.24,
    grow = wd(8, 'twenty') + 0.12;
  // A: from the air
  const p = pr(t, L(8) - 0.4, c1 + 0.3, (x) => mix(x, x * x * (3 - 2 * x), 0.6)),
    AX = 980,
    AY = 830,
    way = (q: number): [number, number] => {
      const g = mix(Math.PI * 1.02, -0.1, q);
      return [AX + 60 + Math.cos(g) * 470, AY + 10 + Math.sin(g) * 190];
    },
    [ax, ay] = way(p),
    vA = fly(t, [[L(8) - 0.4, 820, 720, 1.46], [wd(8, 'Africa,'), 1000, 800, 1.36], [c1 + 0.2, 1120, 780, 1.44]]);
  // C: the beach
  const K = 0.52,
    wxA = mix(-330, 880, pr(t, c2 - 0.5, pick - 0.12, (x) => 1 - (1 - x) ** 1.35)),
    walk = t < pick - 0.12 ? 1 : 0,
    PX = 905,
    PY = 1016,
    bs = 0.6,
    bxC = kf(t, [[c2, 1900], [thud, 1062]], (x) => 1 - (1 - x) ** 2),
    up = pr(t, lift - 0.1, lift + 0.25, back) * 44,
    sneak = kf(t, [[thud, 1230], [thud + 0.6, 1700], [pick, 1560], [lift - 0.12, 1180], [lift + 0.2, 1180], [c3 + 0.5, 1400]]),
    vC = knock(fly(t, [[c2 - 0.3, 1180, 720, 1.2], [thud, 1080, 760, 1.26], [pick, 960, 740, 1.24], [c3 + 0.2, 960, 720, 1.4]]), t, thud, 14);
  // D: eight and twenty-eight
  const g = pr(t, grow, wd(8, 'older.') + 0.1, lin),
    age = Math.round(mix(8, 28, g)),
    vD = fly(t, [[c3, 700, 640, 1.34], [grow, 760, 620, 1.2], [LE(8) + 0.8, 860, 610, 1.1]]);
  const kid = 1 - pr(g, 0.45, 0.58, lin),
    wom = pr(g, 0.42, 0.56, lin);
  return (
    <g>
      <Paint />
      {t < c1 + 0.3 && (
        <Place id="cloudsea" v={vA} d={1}>
          <rect x={-300} y={492} width={2600} height={800} fill="url(#gAir)" />
          <Shimmer t={t} y0={540} y1={1060} x0={200} x1={1750} n={90} c="#ffffff" o={0.6} />
          <Isle which="africa" x={AX} y={AY} k={560} tilt={0.56} h={50} />
          {[...Array(Math.max(1, Math.floor(p * 26)))].map((_, i) => {
            const [dx, dy] = way(i / 26);
            return <circle key={i} cx={dx} cy={dy + 16} r={9} fill="#ff6b4a" stroke="#fff" strokeWidth={4} />;
          })}
          <ellipse cx={ax} cy={ay + 12} rx={42} ry={10} fill="none" stroke="#fff" strokeWidth={6} />
          <Bottle t={t} x={ax} y={ay - 26} s={0.44} a={12 + sn(t, 0.8) * 7} mood="hope" lx={0.9} />
          {[[250, 1010, 1.1, 0], [1660, 1030, 1.2, 3], [720, 1160, 0.9, 5], [1330, 1170, 0.8, 7]].map(([x, y, s, i]) => (
            <g key={i} transform={`translate(${x + (t - L(8)) * (30 + i * 5)} ${y}) scale(${s})`} fill="url(#gCloud)" opacity=".96">
              <ellipse rx={260} ry={46} />
              <circle cx={-110} cy={-30} r={70} />
              <circle cx={-10} cy={-62} r={92} />
              <circle cx={104} cy={-30} r={74} />
            </g>
          ))}
        </Place>
      )}
      <Iris id="i8" x={1230} y={600} p={pr(t, c1 - 0.05, c1 + 0.3, ei)}>
        {t < c2 && (
          <Ocean t={t} t0={c1} v={fly(t, [[c1, 1180, 680, 1.34], [flip, 960, 620, 1.04], [c2, 1060, 640, 1.14]])} far={<SeaWord t={t} X={go(t)} x={610} word="ATLANTIC" to="INDIAN" flip={pr(t, flip, flip + 0.75, lin)} s={150} />}>
            <g transform={`translate(${700} ${water(2, 700, t, go(t))[0] - 66}) rotate(${sn(t, 2.7) * 3})`}>
              <Gull t={t} x={0} y={-6 + Math.abs(t > nod ? sn(t - nod, 1.0) : 0) * -14} s={1.25} look={1} point={popIn(t, nod + 0.1, 0.25)} />
            </g>
            <Afloat t={t} X={go(t)} x={1400} s={1.12} lean={12 - 18 * Math.sin(cl((t - nod) / 0.7) * Math.PI)} mood={t < flip ? 'hope' : t < nod ? 'flat' : 'happy'} lx={-0.9} cork={Math.sin(cl((t - nod) / 0.7) * Math.PI) * 46} />
          </Ocean>
        )}
      </Iris>
      {t >= c2 && t < c3 && (
        <Place id="beach" v={vC} d={1}>
          <Shimmer t={t} y0={735} y1={900} x0={800} x1={1900} n={60} c="#ffffff" o={0.6} />
          {t < thud && <Wavey t={t} x={bxC + 120} y={1036} s={0.8} mood="polite" lx={-0.8} />}
          {t < pick - 0.12 ? (
            <Actor t={t} id="stroll" x={wxA} y={PY} k={K} feel={t > thud ? 'wow' : 'smile'} lx={0.9} ly={t > thud ? 0.6 : 0} up={Math.abs(Math.sin(t * 6.2)) * 12 * walk} a={Math.sin(t * 6.2) * 1.6 * walk} />
          ) : (
            <Actor t={t} id="pick" x={PX} y={PY} k={K} feel={t > lift ? 'joy' : 'smile'} lx={0.9} ly={0.5} sy={mix(1.06, 1, pr(t, pick - 0.12, pick + 0.15, back))} up={up * 0.25} />
          )}
          <Bottle t={t} x={mix(bxC, 1062, cl((t - thud) * 5))} y={968 - (t < thud ? 60 * (1 - pr(t, c2, thud, ei)) : up)} s={bs} a={t < thud ? 30 : 16 + sn(t - thud, 0.35) * 14 * Math.exp((thud - t) * 6) - up * 0.3} mood={t < thud ? 'happy' : t < pick ? 'wow' : 'joy'} lx={-0.8} ly={-0.6} />
          {t > thud && <Wavey t={t} x={sneak + 160} y={1046} s={0.8} mood={t > lift + 0.1 ? 'sad' : 'sly'} lx={-0.8} grab={t > lift - 0.3 && t < lift + 0.3 ? 1 : 0} />}
          {t > thud && t < thud + 0.8 && [...Array(12)].map((_, i) => <circle key={i} cx={1062 + (rnd(i) - 0.5) * 520 * (t - thud)} cy={1030 - rnd(i * 3) * 330 * (t - thud) + 520 * (t - thud) ** 2} r={5 + rnd(i * 5) * 6} fill="#f1d199" stroke="#b98748" strokeWidth={2.5} />)}
        </Place>
      )}
      {t >= c3 && (
        <g>
          <Place id="beach" v={vD} d={1}>
            <Shimmer t={t} y0={735} y1={900} x0={800} x1={1900} n={60} c="#ffffff" o={0.6} />
            <Glow x={700} y={780} r={420 * Math.sin(cl(g) * Math.PI) + 1} c="#fff3b0" o={0.95} />
            {g > 0 && <Actor t={t} id="throw" x={mix(700, 400, pr(g, 0.5, 0.9))} y={1016} k={0.54} feel="joy" lx={1} o={t < grow ? 1 : Math.max(kid, 0.4 * pr(g, 0.55, 0.9))} />}
            {g <= 0 && <Actor t={t} id="throw" x={700} y={1016} k={0.54} feel="joy" lx={1} up={Math.abs(sn(t, 0.9)) * 26} />}
            <Actor t={t} id="stroll" x={mix(700, 780, pr(g, 0.5, 0.9))} y={1016} k={0.54 * mix(0.78, 1, pr(g, 0.4, 0.75, back))} feel={g >= 1 ? 'joy' : 'smile'} lx={1} ly={0.2} o={wom} />
            <Bottle t={t} x={1130} y={946 - Math.abs(sn(t, 0.9)) * 12} s={0.62} a={6 + sn(t, 1.8) * 6} mood="joy" lx={-0.8} />
            <Sparks t={t} n={g > 0 && g < 1 ? 26 : 8} x={480} y={330} w={460} h={640} c="#ffffff" r={30} />
          </Place>
          {t > grow - 0.1 && (
            <g transform={`translate(1330 300) scale(${popIn(t, grow - 0.1)}) rotate(${sn(t, 3) * 2})`}>
              <circle r={150} fill="#ffd838" stroke={INK} strokeWidth={9} />
              <circle r={122} fill="#fffaf0" stroke={INK} strokeWidth={5} />
              <Txt x={0} y={26} s={128} c={INK}>
                {age}
              </Txt>
              <Txt x={0} y={74} s={36} c="#ff6b4a">
                years old
              </Txt>
            </g>
          )}
          {g >= 0.95 && (
            <Point t={t} a={grow + 1.0} x={proj(vD, 790, 300)[0]} y={proj(vD, 790, 300)[1]} dx={-190} dy={-60} s={52}>
              you
            </Point>
          )}
        </g>
      )}
    </g>
  );
};

/* 9  You open it, and you laugh ... So the letter has come to the right address. */
const RECAP: [string, string, string][] = [['Five names,', 'one ocean', '#ff6b4a'], ['Continent:', 'a huge stretch of land', '#ffb52e'], ['Island: land with', 'water all around it', '#2fb3a4'], ['Plastic at sea never', 'really goes “away”', '#8a7be0']];
const S9: React.FC<T> = ({t}) => {
  const open = wd(9, 'open') + 0.02,
    got = open + 0.42,
    ha = wd(9, 'laugh.') - 0.05,
    c1 = wd(9, 'There') - 0.15,
    off = wd(9, 'no') - 0.05,
    one = wd(9, 'one.') - 0.02,
    c2 = wd(9, 'So') - 0.25,
    yes = wd(9, 'right') + 0.02,
    c3 = LE(9) + 0.75;
  const vA = knock(fly(t, [[L(9) - 0.4, 1120, 600, 1.22], [open, 1100, 590, 1.28], [got + 0.2, 960, 560, 1.06], [c1, 930, 550, 1.12]]), t, open, 10),
    sheet = pr(t, open, got);
  let vB = fly(t, [[c1, 900, 480, 1.1], [off + 0.6, 960, 430, 1.4], [one, 955, 420, 1.46], [c2, 955, 415, 1.56]]);
  vB = knock(vB, t, one, 16);
  const vC = knock(fly(t, [[c2, 1100, 580, 1.18], [yes - 0.2, 1010, 560, 1.02], [c3, 1000, 560, 1.06]]), t, yes, 20),
    vD = fly(t, [[c3 - 0.1, 1060, 640, 1.34], [c3 + 1.2, 960, 548, 1.05], [118, 960, 540, 1.09]], 0.7);
  const e: Earthy = {x: 676, y: 452, r: 152, lon: 80 + (t - c3) * 24, lat: 6},
    leg = 26 * pr(t, c3 + 0.4, c3 + 5.4, lin),
    peek = pr(t, c3 + 3.2, c3 + 4.2, back);
  return (
    <g>
      <Paint />
      {t < c1 && (
        <g>
          <Place id="beach_blur" v={vA} d={0.7} />
          <Motes t={t} n={30} c="#fff6cf" o={0.8} />
          <Layer v={vA}>
            {t > got - 0.12 && t < ha && <Actor t={t} id="read" x={mix(160, 720, pr(t, got - 0.12, got + 0.2, back))} y={1424} k={0.84} feel={t > got + 0.35 ? 'smile' : 'wow'} lx={0.7} ly={0.6} shade={false} />}
            {t >= ha && <Actor t={t} id="laugh" x={730} y={1424 - Math.abs(sn(t - ha, 0.7)) * 20} k={0.84} a={sn(t - ha, 0.7) * 2.4} sy={mix(1.05, 1, pr(t, ha, ha + 0.2, back))} shade={false} />}
            <ellipse cx={1330} cy={1006} rx={200} ry={24} fill="#5a6fa0" opacity=".25" />
            <Bottle t={t} x={1330} y={790} s={1.6} a={t > open ? sn(t - open, 0.5) * 6 * Math.exp((open - t) * 3) : Math.sin(t * 50) * 1.4} open={t > open} empty={t > open} sea={false} mood="joy" lx={-0.8} />
            {t > open && t < open + 1.1 && (
              <g transform={`translate(${1330 + (t - open) * 420} ${440 - Math.sin(cl((t - open) / 1.1) * Math.PI) * 300 + (t - open) * 420}) rotate(${(t - open) * 620}) scale(1.6)`} stroke="#6b3d14" strokeWidth={5} strokeLinejoin="round">
                <path d="M-21 28L-27 -28Q0 -37 27 -28L21 28Q0 36 -21 28Z" fill="url(#gCork)" />
                <ellipse cy={-28} rx={27} ry={7.5} fill="#f3cb92" />
              </g>
            )}
            {t > open && t < got + 0.04 && (
              <g transform={`translate(${mix(1330, 1010, sheet)} ${mix(520, 740, sheet) - Math.sin(sheet * Math.PI) * 330}) rotate(${sheet * -340}) scale(${1.5 * (1 - sheet * 0.35)})`}>
                <Letter t={t} mood="joy" />
              </g>
            )}
            {t > ha && <Sparks t={t} n={16} x={360} y={120} w={820} h={620} c="#fff6c4" r={30} />}
          </Layer>
        </g>
      )}
      {t >= c1 && t < c2 && (
        <Place id="maproom" v={vB} d={1}>
          <WallMap t={t} open={1} flash={cl((t - off) * 1.4) * (0.75 + 0.25 * sn(t, 1.1))}>
            {t > off + 0.2 && <Trail e={MAP} leg={26 * pr(t, off + 0.2, one, lin)} w={3.6} c="#ffffff" />}
            {CARDS.map(([w, lon, lat, s, , r], i) => {
              const [x, y] = spot(MAP, lon, lat),
                d = Math.max(0, t - off - i * 0.13);
              return d > 1.5 ? null : (
                <g key={w} transform={`translate(${Math.sin(d * 5 + i) * 60 * d} ${d * d * 520 - d * 90}) rotate(${d * (i % 2 ? 60 : -50)} ${x} ${y})`} opacity={cl((1.5 - d) * 3)}>
                  <Card t={t} a={0} x={x} y={y + (w === 'ARCTIC' ? 12 : 0)} s={s} r={r + (i ? 0 : 5)} c={['#ff6b4a', '#ffb52e', '#2fb3a4', '#8a7be0', '#ff8aa6'][i]}>
                    {w}
                  </Card>
                </g>
              );
            })}
            <Card t={t} a={one} x={985} y={372} s={92} r={-2}>
              OCEAN
            </Card>
          </WallMap>
          <Actor t={t} id="read" x={250} y={990} k={0.52} feel={t > one ? 'joy' : 'smile'} lx={1} ly={-0.5} up={t > one ? Math.abs(sn(t - one, 0.8)) * 16 : 0} />
        </Place>
      )}
      {t >= c2 && t < c3 + 0.5 && (
        <g>
          <Inside
            t={t}
            v={vC}
            swing={0.4}
            mood={t < wd(9, 'come') ? 'hope' : t < yes ? 'wow' : 'joy'}
            lx={0.8}
            write={1}
            one={pr(t, wd(9, 'letter') + 0.1, wd(9, 'to') + 0.2, lin)}
            shed={wd(9, 'letter') - 0.25}
            hop={t > yes ? Math.abs(sn(t - yes, 0.8)) * 70 : 0}
            stamps={[
              [0, 'NOT HERE', -176, -104, -7, '#e0483a', 0.8],
              [0, 'NOT HERE', 190, 106, 8, '#8a56c9', 0.8],
              [yes, 'RIGHT ADDRESS', 96, 158, -6, '#1f9d55', 0.86],
            ]}
          />
          <Confetti t={t} a={yes} x={1200} y={560} n={90} v={1500} />
        </g>
      )}
      <Iris id="i9" x={960} y={560} p={pr(t, c3 - 0.1, c3 + 0.4, ei)}>
        <Place id="maproom" v={vD} d={1}>
          <rect x={478} y={104} width={960} height={640} rx={26} fill="#8a6a48" opacity=".22" transform="translate(8 14)" />
          <rect x={478} y={104} width={960} height={640} rx={26} fill="#fffaf0" stroke="#c8a672" strokeWidth={8} />
          <rect x={496} y={122} width={924} height={604} rx={16} fill="#e2f8f8" />
          <Txt x={958} y={222} s={76} c="#12657f">
            One connected ocean
          </Txt>
          <Earth t={t} {...e} halo={false}>
            <Trail e={e} leg={leg} w={4.5} />
          </Earth>
          {t > c3 + 0.5 && leg < 26 && (() => {
            const [lo, la] = legAt(leg),
              [x, y, z] = spot(e, lo, la);
            return z > 0 ? <Bottle t={t} x={x} y={y} s={0.17} a={14} mood="happy" sea={false} /> : null;
          })()}
          {RECAP.map(([r1, r2, c], i) => {
            const p = pr(t, c3 + 0.9 + i * 0.75, c3 + 1.3 + i * 0.75, eo);
            return (
              <g key={r1} opacity={p} transform={`translate(${(1 - p) * 40} ${322 + i * 98})`}>
                <circle cx={886} r={25} fill={c} stroke={INK} strokeWidth={5} />
                <path d="M875 0l8 10l15 -19" stroke="#fff" strokeWidth={6.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <Txt x={930} y={-6} s={35} c="#d9482b" anchor="start">
                  {r1}
                </Txt>
                <Txt x={930} y={33} s={35} c="#174a60" anchor="start">
                  {r2}
                </Txt>
              </g>
            );
          })}
          <Txt x={676} y={662} s={30} c="#12657f">
            one loop, no borders
          </Txt>
          {/* the wave has followed her home, and would like to come in */}
          <Wavey t={t} x={mix(2130, 1612, peek)} y={1020} s={0.44} mood="polite" lx={-1} />
          {/* the little table, with the bottle that has come home */}
          <g stroke="#7a4c20" strokeWidth={6} strokeLinejoin="round">
            <ellipse cx={1612} cy={1046} rx={190} ry={20} fill="#5a4a7a" opacity=".2" stroke="none" />
            <path d="M1498 900L1474 1044M1726 900L1750 1044" stroke="#7a4c20" strokeWidth={26} strokeLinecap="round" />
            <path d="M1498 900L1474 1044M1726 900L1750 1044" stroke="#e0ab68" strokeWidth={14} strokeLinecap="round" />
            <ellipse cx={1612} cy={896} rx={180} ry={30} fill="url(#gWood)" />
          </g>
          <Bottle t={t} x={1612} y={776} s={0.92} open empty flower={popIn(t, c3 + 0.35, 0.6)} />
          <Actor t={t} id={t < c3 + 5.4 ? 'laugh' : 'read'} x={236} y={1010} k={0.5} feel="joy" lx={1} a={t < c3 + 5.4 ? sn(t, 1.4) * 1.6 : 0} up={t < c3 + 2 ? Math.abs(sn(t, 0.8)) * 14 : 0} />
          <Motes t={t} n={24} c="#fff3c4" o={0.7} r={3} />
        </Place>
      </Iris>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#fff3d6', 640, 560]},
  {C: S2, from: ['#ffd838', 960, 700]},
  {C: S3, from: ['#ffffff', 1240, 760]},
  {C: S4, from: ['#8ff0e2', 760, 640]},
  {C: S5, from: ['#ffffff', 960, 640]},
  {C: S6, from: ['#7deadb', 960, 760]},
  {C: S7, from: ['#ffffff', 1400, 520]},
  {C: S8, from: ['#ffffff', 1200, 760]},
  {C: S9, from: ['#ffd838', 1130, 600]},
];
