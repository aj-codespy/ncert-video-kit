// "Who Had a Bathroom 4,500 Years Ago?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Cross, GOLD, Glow, L, LE, Layer, Lit, Motes, Pic, Place, Point, Poof, Pop, Rain, Rays, Recap, Roll, Shimmer, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Basket, Beast, Birds, Boat, Brick, BrickWipe, Bus, CLAY, Chute, Clog, Cloud, Cutaway, DRAIN, Drop, FLOOR, Folk, Iris, Kid, Leaf, Mark, Near, Net, OUT, Paint, Pot, Pour, Relief, STREET, Shaft, Splash, Toy, WALL, WAY, Wave, along, at, lin, long, pin, poly, popIn, type Feel} from './cast';

type T = {t: number};
type P = [number, number];

/* the girl at the washing place: where she stands on the painting of the house, and the lip of her pot */
const GX = 1125,
  GY = 965,
  GH = 430,
  LIP = at('pour', GX, GY, GH, 684, 692);
/* two neighbours who look over the low wall of the courtyard */
const Peek: React.FC<{t: number; wow: number; up?: number}> = ({t, wow, up = 1}) => (
  <g>
    <clipPath id="lowwall">
      <path d="M1196 300H1500V700H1345Q1320 722 1296 722Q1272 722 1250 700H1196Z" />
    </clipPath>
    <g clipPath="url(#lowwall)">
      <Folk t={t} x={1262} y={mix(960, 868, up) - wow * 12 * Math.abs(sn(t, 0.7))} h={290} k={1} mood={wow ? 'laugh' : 'shock'} lx={-0.6} ly={0.5} hands={wow ? [[-70, -360], [70, -360]] : [[-52, -226], [52, -226]]} />
      <Folk t={t} x={1396} y={mix(990, 862, up) - wow * 14 * Math.abs(sn(t, 0.6, 0.3))} h={280} k={5} mood={wow ? 'laugh' : 'shock'} lx={-0.8} ly={0.5} hands={wow ? [[-66, -366], [66, -366]] : [[-50, -226], [50, -226]]} />
    </g>
  </g>
);

/* 0  Four and a half thousand years ago, a girl in the city of Mohenjo-daro did something remarkable. She had a bath. */
const S0: React.FC<T> = ({t}) => {
  const ago = wd(0, 'ago,'),
    city = wd(0, 'city'),
    rem = wd(0, 'something'),
    bath = wd(0, 'bath.'),
    own = wd(0, 'own'),
    had = wd(0, 'She');
  const v1 = fly(t, [[0, 1080, 640, 1.42], [ago, 960, 560, 1.12], [city, 960, 540, 1.04]]),
    k = pr(t, wd(0, 'Four'), ago + 0.2, eio),
    gx = mix(120, 1690, pr(t, city, rem + 0.75, lin)),
    v2 = fly(t, [[city, 640, 640, 1.35], [city + 0.6, 700, 720, 1.75], [rem + 0.6, 1420, 720, 1.95]]),
    ir = pr(t, rem + 0.35, rem + 0.95, ei),
    v3 = knock(fly(t, [[rem, 880, 700, 1.25], [had - 0.4, 1090, 800, 1.7], [bath, 1210, 830, 1.95], [bath + 0.35, 1180, 800, 1.6], [own + 0.25, 990, 600, 1.06], [own + 0.55, 990, 600, 1.06], [LE(0) + 0.35, LIP[0] + 20, LIP[1] + 40, 3.3]]), t, bath, 13),
    walk = pr(t, rem + 0.3, had - 0.12, lin),
    pours = t > had + 0.02,
    tilt = pr(t, had, had + 0.3, back);
  const flip = Math.max(0, Math.sin(pr(t, 1.1, 3.4, lin) * Math.PI * 4)) * 0.42;
  const [ix, iy] = pin(v2, 1755, 770);
  const loose = (i: number) => {
    const s = 0.25 + rnd(i) * 1.1,
      p = pr(t, s, s + 2.4, eio);
    return <Brick key={i} x={mix(rnd(i * 5) * 1900, 960 + (rnd(i * 7) - 0.5) * 1500, p) + Math.sin(t * 2 + i) * 8 * p} y={mix(880 + rnd(i * 3) * 190, 180 + rnd(i * 11) * 480, p)} w={92 + rnd(i * 9) * 70} a={rnd(i) * 30 - 15 + p * 330 * (rnd(i * 2) - 0.5)} seed={i} />;
  };
  return (
    <g>
      <Paint />
      {t < city + 1 && (
        <g>
          <Place id="ruins" v={v1} d={1} />
          <Lit id="ruins" v={v1} d={1} x={mix(1500, 200, k)} y={300} r={1700} on={k * 0.9} />
          <rect width={1920} height={1080} fill="#141b46" opacity={flip} />
          {t > 1 && <Glow x={kf(t, [[1.1, 2100], [2.2, -200], [2.21, 2100], [3.4, -200]], lin)} y={330 - 130 * Math.sin(((((t - 1.1) / 1.15) % 1) + 1) * Math.PI)} r={260} c="#fff1b0" o={0.95 - flip} />}
          <Layer v={v1}>{[...Array(26)].map((_, i) => loose(i))}</Layer>
          <Motes t={t} n={70} c="#ffe3b0" vx={-210 - 900 * k} vy={-30} o={0.8} r={4} />
          <Near t={t} v={v1} kind="grass" o={0.85} />
          <Pop t={t} a={0.35} b={city - 0.1} x={960} y={190} s={118} c={GOLD}>
            {`${(Math.round((k * 4500) / 50) * 50).toLocaleString('en-US')} years ago`}
          </Pop>
        </g>
      )}
      <BrickWipe t={t} a={ago - 0.35} b={city - 0.12} c={city} id="w0">
        <Place id="street" v={v2} d={1}>
          <Folk t={t} x={640} y={975} h={300} k={0} item="pot" mood={gx > 420 && gx < 900 ? 'shock' : 'happy2'} lx={cl((gx - 640) / 200, -1, 1)} lean={gx > 520 && gx < 1000 ? sn(t, 0.4) * 5 : 0} />
          <Folk t={t} x={1230} y={985} h={318} k={2} mood="happy" hands={[[-60, -150], [78, -330 + sn(t, 0.5) * 20]]} flip />
          <Kid t={t} id="run" x={gx} y={1000 - Math.abs(Math.sin(t * 9)) * 26} gh={272} mood="laugh" a={sn(t, 0.7) * 3} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Poof key={i} t={t} a={city + 0.35 + i * 0.36} x={mix(120, 1690, (0.35 + i * 0.36) / (rem + 0.75 - city)) - 60} y={1000} r={46} n={7} c="#f0d2a4" seed={i} />
          ))}
        </Place>
        <Motes t={t} n={24} o={0.5} />
        <Pop t={t} a={wd(0, 'Mohenjo-daro')} b={rem + 0.55} x={960} y={170} s={124}>
          Mohenjo-daro
        </Pop>
      </BrickWipe>
      <Iris id="i0" x={ix} y={iy} p={ir} c="#ffe2a8">
        <Place id="house" v={v3} d={1}>
          <Shaft x={mix(560, GX, walk)} y={-60} w0={70} w1={250} h={1150} o={0.6 * (1 - pr(t, had, had + 0.4))} />
          <Peek t={t} wow={t > bath ? 1 : 0} up={pr(t, wd(0, 'remarkable.') + 0.1, wd(0, 'remarkable.') + 0.6, back)} />
          {!pours ? (
            <Kid t={t} id="carry" x={mix(560, GX, walk)} y={GY - Math.abs(Math.sin(t * 8)) * 7} gh={GH} mood="happy2" a={Math.sin(t * 8) * 1.4} />
          ) : (
            <Kid t={t} id="pour" x={GX} y={GY} gh={GH} mood={t > bath ? 'laugh' : 'happy2'} lx={0.6} ly={0.8} a={(1 - tilt) * -9 + sn(t, 2.2) * 0.8} />
          )}
          <Pour t={t} x0={LIP[0]} y0={LIP[1]} x1={1300} y1={1005} p={pr(t, had + 0.18, bath - 0.05, ei)} off={pr(t, own + 0.1, own + 0.5, ei)} w={34} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Splash key={i} t={t} a={bath - 0.05 + i * 0.22} x={1300 + (rnd(i) - 0.5) * 30} y={1006} r={80 + (i ? 0 : 60)} n={12} seed={i * 9} />
          ))}
          {t > own + 0.3 && <Drop t={t} x={LIP[0] + 4} y={LIP[1] + 74 + pr(t, own + 0.4, LE(0) + 0.2, back) * 6} s={0.34 * popIn(t, own + 0.35)} hero dirt={1} feel={t > LE(0) - 0.1 ? 'shock' : 'worry'} ly={0.9} hands={[[-22, -214], [22, -214]]} shade={false} a={sn(t, 0.9) * 9} />}
        </Place>
        <rect width={1920} height={1080} fill="#2a1208" opacity={0.3 * pr(t, wd(0, 'remarkable.') - 0.3, wd(0, 'remarkable.')) * (1 - pr(t, bath - 0.3, bath))} />
        <Motes t={t} n={34} c="#fff0c0" o={0.6} />
        <Confetti t={t} a={bath} x={960} y={420} n={34} v={1000} life={1.5} />
        <Pop t={t} a={bath} b={own + 1.05} x={440} y={210} s={140} c={GOLD}>
          a bath!
        </Pop>
        <Pop t={t} a={wd(0, 'her')} b={own + 1.05} x={440} y={345} s={76}>
          in her own house
        </Pop>
      </Iris>
    </g>
  );
};

/* 1  And then the dirty water went away. Where did it go? Follow that water ... */
const RUN: P[] = [[1330, 1012], [1392, 1046], [1428, FLOOR], [1845, FLOOR]];
// where the rest of the water lands in the basin: the first to leave is nearest the way out
const SPOT: P[] = [[1392, 1036], [1450, 1024], [1266, 1034], [1416, 994], [1476, 988], [1246, 996], [1284, 970], [1372, 964], [1440, 960]];
const S1: React.FC<T> = ({t}) => {
  const land = wd(1, 'And') + 0.12,
    dirty = wd(1, 'dirty'),
    away = wd(1, 'away.'),
    where = wd(1, 'Where'),
    fol = wd(1, 'Follow') - 0.1,
    find = wd(1, 'find'),
    best = wd(1, 'cleverest'),
    up = LE(1) - 0.32;
  const run = pr(t, fol + 0.55, best + 0.05, (x) => mix(x, eio(x), 0.6)),
    [hx, hy] = along(RUN, run),
    fall = pr(t, L(1) - 0.34, land, ei),
    jump = pr(t, up, up + 0.55, ei);
  const v = knock(fly(t, [[L(1) - 0.5, 1310, 900, 2.7], [land, 1335, 950, 2.9], [away, 1370, 975, 3.3], [where, 1335, 950, 3.3], [fol, 1345, 945, 3.0], [fol + 1.2, 1560, 940, 1.9], [best, 1810, 965, 2.6], [wd(1, 'whole'), 1835, 975, 3.0], [up + 0.6, 1800, 760, 1.5]]), t, land, 13);
  const feel: Feel = t < land + 0.25 ? 'shock' : t < dirty + 0.8 ? 'worry' : t < fol ? 'calm' : t < best ? 'joy' : t < up - 0.15 ? 'shock' : 'joy';
  return (
    <g>
      <Paint />
      <Cutaway t={t} v={v} flow={0}>
        {/* what the water leaves behind on the floor */}
        {t > land + 0.32 && <path d={`M${RUN.map((q) => q.join(' ')).join('L')}L${WALL + 60} ${FLOOR}`} fill="none" stroke="#6fc3dc" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${pr(t, land + 0.3, away + 0.8)} 1.5`} opacity=".9" />}
        <Peek t={t} wow={0} />
        <Kid t={t} id="pour" x={GX} y={GY} gh={GH} mood={t > where && t < fol ? 'shock' : 'happy2'} lx={t < fol ? 0.8 : 1} ly={0.7} a={sn(t, 2.2) * 0.8} />
        {/* the rest of the bath water slides off */}
        {[8, 7, 6, 5, 4, 3, 2, 1, 0].map((i) => {
          const a0 = land + 0.1 + i * 0.17,
            q = pr(t, a0 + 0.4, a0 + 1.9, (x) => Math.pow(x, 1.6)),
            [x, y] = along([SPOT[i], [1392, 1046], [1428, FLOOR], [WALL + 60, FLOOR]], q),
            hop = pr(t, a0 - 0.3, a0, ei);
          return x > WALL - 8 ? null : <Drop key={i} t={t} x={x} y={mix(y - 260, y, hop)} s={(0.24 + rnd(i * 5) * 0.08) * popIn(t, a0 - 0.3, 0.2)} tint={1 + (i % 3)} hat={[1, 0, 4, 0, 2, 6, 0, 5, 3][i]} seed={i + 2} feel={q > 0.25 ? 'joy' : 'calm'} pose={q > 0.2 ? 'up' : 'down'} sit={q > 0.2} a={q > 0.2 ? -14 : 0} lx={1} />;
        })}
        <rect x={WALL} y={FLOOR - 118} width={140} height={118} fill="#2a1208" />
        <Glow x={WALL + 90} y={FLOOR - 50} r={170 + 14 * sn(t, 0.9)} c="#ffd86a" o={pr(t, best - 0.2, best + 0.3) * 0.95} />
        <Splash t={t} a={land} x={1330} y={1012} r={92} n={18} />
        <Drop
          t={t}
          x={mix(1300, hx, t > land ? 1 : fall)}
          y={mix(800, hy, fall) - jump * 1300 - (t > land && t < land + 0.5 ? Math.sin(((t - land) / 0.5) * Math.PI) * 34 : 0)}
          s={0.46}
          hero
          dirt={1}
          feel={feel}
          pose={t < land ? 'up' : t < dirty + 0.9 && t > dirty ? 'hips' : t > where - 0.1 && t < fol ? 'shrug' : t >= fol && run < 0.04 ? 'come' : t > best && t < up ? 'brow' : jump > 0 ? 'up' : 'down'}
          go={run > 0.02 && run < 0.98 ? 1 : 0}
          pace={3}
          wind={run > 0.02 && run < 0.98 ? 1 : 0}
          lx={t < dirty ? 0 : t < where ? -0.6 : t < fol ? sn(t, 0.9) : 1}
          ly={t > dirty && t < dirty + 0.9 ? 1 : t > up - 0.3 ? -1 : 0}
          lean={run > 0.02 && run < 0.98 ? -0.7 : 0}
          a={run > 0.02 && run < 0.98 ? 9 : t > best && t < up - 0.2 ? 12 : 0}
          sq={kf(t, [[land - 0.02, -0.12], [land + 0.02, 0.62], [land + 0.24, -0.16], [land + 0.42, 0], [up - 0.25, 0], [up - 0.04, 0.42], [up + 0.06, -0.3], [up + 0.5, -0.1]], lin)}
        />
        {t > fol + 0.6 && t < best && [0, 1, 2, 3, 4].map((i) => <Splash key={i} t={t} a={fol + 0.8 + i * 0.28} x={along(RUN, 0.12 + i * 0.17)[0]} y={FLOOR - 2} r={34} n={6} seed={i} />)}
        <Poof t={t} a={up} x={1845} y={FLOOR} r={90} n={9} c="#dff6ff" />
      </Cutaway>
      <Motes t={t} n={26} c="#fff0c0" o={0.5} />
      <Pop t={t} a={where} b={fol - 0.05} x={960} y={170} s={124} c={GOLD}>
        where did it go?
      </Pop>
      <Pop t={t} a={fol + 0.05} b={find} x={960} y={170} s={116}>
        follow that water!
      </Pop>
    </g>
  );
};

/* 2  First, look down from above. Straight, wide streets. Neat corners ... Somebody planned it. */
const iso = (u: number, w: number): P => [980 + (u - w) * 88, 330 + (u + w) * 42];
const PLAN: P[] = [1, 3, 5.1, 7.1].flatMap((u) => [1.1, 4, 6.9].map((w) => [u, w] as P)).sort((a, b) => a[0] + a[1] - b[0] - b[1]);
const S2: React.FC<T> = ({t}) => {
  const st = wd(2, 'Straight,'),
    wide = wd(2, 'wide'),
    neat = wd(2, 'Neat'),
    tr = wd(2, 'This') - 0.12,
    fall0 = wd(2, 'did') - 0.35,
    plan = wd(2, 'Somebody');
  const v = fly(t, [[L(2) - 0.4, 960, 760, 3.4], [L(2) + 1.3, 960, 560, 1.12], [st, 1000, 560, 1.16], [neat - 0.3, 1000, 560, 1.22], [neat + 0.25, 964, 640, 2.7], [tr + 0.3, 964, 640, 2.9]]);
  const up = pr(t, L(2) - 0.35, L(2) + 0.85, eo),
    hx = kf(t, [[L(2) + 0.9, 960], [st - 0.45, 1010], [st + 0.25, 1610], [neat - 0.1, 1640], [neat + 0.5, 1560]]) + sn(t, 3.4) * 26,
    hy = mix(1500, 790, up) + kf(t, [[L(2) + 0.9, 0], [st - 0.45, 40], [st + 0.25, -200], [neat, -160], [neat + 0.5, 30]]);
  const ir = pr(t, tr, tr + 0.5, ei),
    v2 = knock(fly(t, [[tr, 960, 590, 1.08], [plan - 0.1, 960, 580, 1.06], [plan + 0.8, 960, 560, 1.02], [LE(2) + 0.6, 960, 560, 1.05]]), t, plan + 0.1, 9);
  return (
    <g>
      <Paint />
      <Place id="aerial" v={v} d={1}>
        <Net t={t} c={GOLD} band={34} p={(i) => pr(t, [st, st + 0.22, wide + 0.1, wide + 0.3][i], [st, st + 0.22, wide + 0.1, wide + 0.3][i] + 0.75)} />
        {[0, 1, 2, 3].map((i) => {
          // the four corners of the crossing at 960, 634, drawn lying on the ground
          const a = i < 2 ? 1 : -1,
            b = i % 2 ? 1 : -1,
            U: P = [0.83, -0.56],
            W: P = [0.95, 0.3],
            c: P = [960 + (U[0] * a + W[0] * b) * 34, 636 + (U[1] * a + W[1] * b) * 34],
            p = popIn(t, neat + 0.12 + i * 0.12),
            z = 46 * p;
          return p <= 0 ? null : (
            <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round">
              {['#0b1f33', '#ffffff'].map((col, j) => (
                <path key={j} d={`M${c[0] + U[0] * a * z} ${c[1] + U[1] * a * z}L${c[0]} ${c[1]}L${c[0] + W[0] * b * z} ${c[1] + W[1] * b * z}`} stroke={col} strokeWidth={j ? 7 : 15} />
              ))}
            </g>
          );
        })}
      </Place>
      <Birds t={t} x={200} y={260} n={6} vx={70} />
      <g transform={`translate(0 ${mix(-900, 2100, pr(t, L(2) - 0.35, L(2) + 1.0, lin))})`}>
        <Clouds t={t} y={300} n={5} c="#ffffff" o={0.85} s={1.7} />
        <Clouds t={t} y={-200} n={4} c="#ffffff" o={0.7} s={2.3} seed={5} />
      </g>
      {t < tr + 0.6 && <Chute t={t} x={hx} y={hy} s={mix(1.3, 1.05, pr(t, st - 0.45, st + 0.25)) * (1 - 0.1 * pr(t, neat, neat + 0.5))} open={pr(t, L(2) + 0.45, L(2) + 0.95, back)} feel={t < L(2) + 0.6 ? 'shock' : t < st ? 'joy' : t < neat ? 'proud' : 'joy'} lx={t > st ? -0.7 : 0} a={kf(t, [[st - 0.45, 0], [st - 0.1, 14], [st + 0.35, 0]])} />}
      <Pop t={t} a={st} b={neat - 0.15} x={640} y={140} s={88} c={GOLD}>
        straight, wide streets
      </Pop>
      <Pop t={t} a={neat} b={tr + 0.2} x={960} y={150} s={110}>
        neat corners
      </Pop>
      <Iris id="i2" x={960} y={560} p={ir} c="#f7d6a4">
        <Place id="house" v={{...v2, cx: 700}} d={1.2} />
        <rect width={1920} height={1080} fill="#40200f" opacity=".38" />
        <Rays x={960} y={200} c="#ffe48a" o={0.1} a={t * 5} />
        <Layer v={v2}>
          {/* a tray of sand, the city as a toy */}
          <g stroke={CLAY} strokeLinejoin="round">
            <path d={poly([iso(-0.5, 8.6), iso(8.6, 8.6), iso(8.6, -0.5), [iso(8.6, -0.5)[0], iso(8.6, -0.5)[1] + 56], [iso(8.6, 8.6)[0], iso(8.6, 8.6)[1] + 56], [iso(-0.5, 8.6)[0], iso(-0.5, 8.6)[1] + 56]])} fill="#8a5a2c" strokeWidth={8} />
            <path d={poly([iso(-0.5, -0.5), iso(8.6, -0.5), iso(8.6, 8.6), iso(-0.5, 8.6)])} fill="#b98544" strokeWidth={8} />
            <path d={poly([iso(0, 0), iso(8.1, 0), iso(8.1, 8.1), iso(0, 8.1)])} fill="#f3d596" strokeWidth={5} />
            {[...Array(60)].map((_, i) => {
              const [x, y] = iso(rnd(i) * 8, rnd(i * 3.7) * 8);
              return <ellipse key={i} cx={x} cy={y} rx={4 + rnd(i) * 9} ry={3} fill="#cfa45c" stroke="none" opacity=".7" />;
            })}
            {/* stretched cords */}
            {[2.05, 4.05, 6.1].map((u, i) => {
              const p = pr(t, plan - 0.05 + i * 0.08, plan + 0.28 + i * 0.08, eo),
                A = iso(u, -0.2),
                B = iso(u, 8.3);
              return p <= 0 ? null : (
                <g key={u}>
                  <path d={`M${A.join(' ')}L${mix(A[0], B[0], p)} ${mix(A[1], B[1], p)}`} stroke="#e0563a" strokeWidth={9} />
                  <circle cx={A[0]} cy={A[1]} r={11} fill={GOLD} strokeWidth={5} />
                  <circle cx={mix(A[0], B[0], p)} cy={mix(A[1], B[1], p)} r={11} fill={GOLD} strokeWidth={5} />
                </g>
              );
            })}
            {[2.55, 5.45].map((w, i) => {
              const p = pr(t, plan + 0.1 + i * 0.08, plan + 0.42 + i * 0.08, eo),
                A = iso(-0.2, w),
                B = iso(8.3, w);
              return p <= 0 ? null : (
                <g key={w}>
                  <path d={`M${A.join(' ')}L${mix(A[0], B[0], p)} ${mix(A[1], B[1], p)}`} stroke="#e0563a" strokeWidth={9} />
                  <circle cx={A[0]} cy={A[1]} r={11} fill={GOLD} strokeWidth={5} />
                  <circle cx={mix(A[0], B[0], p)} cy={mix(A[1], B[1], p)} r={11} fill={GOLD} strokeWidth={5} />
                </g>
              );
            })}
          </g>
          {PLAN.map(([u, w], i) => {
            const f = fall0 + rnd(i * 3) * 0.75,
              d = pr(t, f, f + 0.32, ei),
              g = plan + 0.12 + i * 0.04,
              q = pr(t, g, g + 0.34, eio),
              m = iso(2 + rnd(i * 7 + 1) * 4.2, 2 + rnd(i * 11 + 2) * 4.2),
              e = iso(u, w),
              wob = d >= 1 && q === 0 ? Math.exp(-(t - f - 0.32) * 7) * Math.sin((t - f) * 34) * 14 : 0;
            return d <= 0 ? null : (
              <g key={i}>
                {q > 0 && q < 1 && <ellipse cx={mix(m[0], e[0], q)} cy={mix(m[1], e[1], q)} rx={60} ry={24} fill="#7a4a1c" opacity=".3" />}
                <Toy x={mix(m[0], e[0], q)} y={mix(m[1] - 900 * (1 - d), e[1], q) - Math.sin(q * Math.PI) * 130} a={(rnd(i * 5) - 0.5) * 130 * (1 - q) + wob} s={1.02} h={58 + rnd(i) * 34} />
                <Poof t={t} a={f + 0.3} x={m[0]} y={m[1]} r={90} n={6} c="#f7e2b6" seed={i} />
                <Poof t={t} a={g + 0.32} x={e[0]} y={e[1]} r={70} n={6} c="#fff3d0" seed={i} />
              </g>
            );
          })}
          {t > plan - 0.1 && <path d={`M326 ${560 + sn(t, 0.5) * 4}Q360 700 ${iso(2.05, 8.3).join(' ')}`} stroke="#e0563a" strokeWidth={8} fill="none" strokeLinecap="round" />}
          <Folk t={t} x={230} y={1010} h={600} k={2} mood={t > plan ? 'happy2' : 'worry'} lx={0.8} ly={0.4} hands={t > plan - 0.15 ? [[64, -300], [96, -214 + sn(t, 0.5) * 4]] : [[-34, -372], [34, -372]]} />
          <Drop t={t} x={1700} y={1000} s={1.25} hero dirt={1} feel={t > plan + 0.15 ? 'joy' : 'shock'} pose={t > plan + 0.15 ? 'up' : 'shrug'} lx={-1} ly={0.3} />
        </Layer>
        <Cross t={t} a={wd(2, 'happen.') - 0.2} b={plan - 0.1} x={960} y={600} s={150} />
        <Pop t={t} a={wd(2, 'planned') - 0.05} x={430} y={170} s={140} c={GOLD}>
          planned!
        </Pop>
      </Iris>
    </g>
  );
};

/* 3  It has an upper town, on high ground. And a lower town ... The houses are built of bricks, all made to the same shape. */
const FORT_FRONT: P[] = [[-100, 540], [120, 632], [330, 565], [560, 500], [618, 492], [820, 376]];
const FORT_TOP: P[] = [[806, 330], [770, 330], [758, 234], [700, 244], [526, 208], [520, 178], [456, 178], [452, 200], [306, 168], [306, 140], [248, 140], [246, 158], [198, 152], [74, 176], [70, 236], [-100, 236]];
const ROOFS: [number, number, number][] = [[1000, 484, 0], [796, 396, 1], [1180, 556, 2], [1318, 462, 5], [1232, 372, 3], [1048, 350, 4], [1260, 716, 1], [1424, 642, 0], [1090, 652, 4], [1568, 520, 2], [1580, 694, 3], [840, 796, 5], [600, 540, 0], [716, 628, 4], [1330, 836, 2], [1720, 578, 1], [1640, 640, 5], [1080, 430, 1], [520, 690, 3]];
const S3: React.FC<T> = ({t}) => {
  const upper = wd(3, 'upper'),
    high = wd(3, 'high'),
    lower = wd(3, 'lower'),
    most = wd(3, 'most'),
    hs = wd(3, 'The') - 0.15,
    br = wd(3, 'built') - 0.35,
    all = wd(3, 'all'),
    same = wd(3, 'same');
  const lift = pr(t, high - 0.05, high + 0.55, back) * 54,
    v = knock(fly(t, [[L(3) - 0.4, 980, 560, 1.08], [upper - 0.1, 420, 380, 1.75], [high, 400, 370, 1.9], [lower - 0.45, 420, 380, 1.8], [lower + 0.35, 1130, 620, 1.55], [most, 1140, 600, 1.65], [hs + 0.4, 1200, 590, 1.95]]), t, high + 0.1, 12, 0.7);
  const ir = pr(t, hs, hs + 0.5, ei),
    v2 = fly(t, [[hs, 960, 700, 1.5], [br + 0.5, 960, 640, 1.12], [all, 900, 640, 1.18], [same - 0.1, 960, 620, 1.1], [LE(3) + 0.7, 1000, 600, 1.16]]),
    [ix, iy] = pin(v, 1180, 600);
  const BW = 220,
    BH = BW / 4,
    cells = [...Array(30)].map((_, i) => ({r: Math.floor(i / 5), c: i % 5, i})),
    when = (i: number) => br + (i / 30) * (same - 0.05 - br),
    bx = (r: number, c: number) => 830 + c * BW + (r % 2 ? BW / 2 : 0) - 60,
    odd = all - 0.55,
    kick = wd(3, 'made') + 0.22,
    oq = pr(t, kick, kick + 0.7, lin);
  const flash = (r: number, c: number) => Math.max(0, 1 - Math.abs(t - same - 0.12 - (r + c) * 0.055) / 0.2);
  const hop = pr(t, kick - 0.28, kick, back) * (1 - pr(t, kick, kick + 0.3));
  return (
    <g>
      <Paint />
      <Place id="aerial" v={v} d={1}>
        {lift > 0 && (
          <g>
            <clipPath id="fort">
              <path d={poly([...FORT_FRONT, ...FORT_TOP])} />
            </clipPath>
            <path d={poly([...FORT_FRONT, ...FORT_FRONT.slice().reverse().map(([x, y]) => [x, y - lift] as P)])} fill="url(#wallS)" stroke={CLAY} strokeWidth={4} strokeLinejoin="round" />
            <g transform={`translate(0 ${-lift})`}>
              <g clipPath="url(#fort)">
                <Pic id="aerial" x={-96} y={-54} w={2112} />
              </g>
              <path d={poly([...FORT_FRONT, ...FORT_TOP])} fill="none" stroke="#fff1c0" strokeWidth={6} strokeLinejoin="round" opacity={0.85 * (1 - pr(t, high + 0.5, high + 1.4))} />
            </g>
            {FORT_FRONT.map(([x, y], i) => (
              <Poof key={i} t={t} a={high + 0.05 + i * 0.05} x={x} y={y} r={80} n={7} c="#f7e2b6" seed={i} />
            ))}
          </g>
        )}
        {ROOFS.map(([x, y, k], i) => {
          const p = popIn(t, most - 0.1 + i * 0.055, 0.3);
          return p <= 0 ? null : <Folk key={i} t={t} x={x} y={y - Math.abs(sn(t, 0.8, rnd(i))) * 10} h={76 * p} k={k} seed={i} mood="laugh" hands={[[-74, -346], [74, -346 + sn(t, 0.5, rnd(i)) * 24]]} />;
        })}
      </Place>
      <Birds t={t - 27} x={300} y={150} n={5} vx={90} s={0.9} />
      <Chute t={t} x={kf(t, [[L(3) - 0.4, 1500], [upper, 1420], [high, 1330], [lower + 0.2, 420], [hs, 380]]) + sn(t, 3.1) * 20} y={kf(t, [[L(3) - 0.4, 620], [upper, 780], [high, 760], [lower + 0.3, 820], [hs + 0.5, 980]])} s={0.9} open={1} feel={t > high && t < high + 0.7 ? 'shock' : 'joy'} lx={t < lower ? -1 : 1} />
      <Pop t={t} a={upper} b={lower - 0.35} x={1130} y={170} s={112} c={GOLD}>
        upper town
      </Pop>
      <Pop t={t} a={lower} b={hs + 0.2} x={960} y={160} s={112}>
        lower town
      </Pop>
      <Iris id="i3" x={ix} y={iy} p={ir} c="#f7d6a4">
        <Place id="street" v={v2} d={1}>
          <ellipse cx={1210} cy={1008} rx={680} ry={24} fill="#2a1208" opacity=".35" />
          {cells.map(({r, c, i}) => {
            const a = when(i),
              p = pr(t, a - 0.26, a, ei),
              y1 = 975 - r * BH;
            return p <= 0 ? null : <Brick key={i} x={bx(r, c)} y={mix(y1 - 760, y1, p) - Math.max(0, Math.sin(((t - a) / 0.14) * Math.PI)) * (t > a && t < a + 0.14 ? 8 : 0)} w={BW} seed={i} hot={flash(r, c)} a={(1 - p) * (rnd(i) - 0.5) * 60} />;
          })}
          {cells.map(({r, c, i}) => (
            <Poof key={i} t={t} a={when(i)} x={bx(r, c)} y={975 - r * BH + 26} r={62} n={5} c="#f7e2b6" seed={i} />
          ))}
          {/* the odd one out */}
          {t > odd - 0.4 && oq < 1 && (
            <g transform={`translate(${mix(540, -420, oq)} ${mix(mix(300, 958, pr(t, odd - 0.35, odd, ei)), 330, Math.sin(oq * Math.PI * 0.62)) - Math.abs(Math.sin((t - odd) * 9)) * 26 * Math.exp(-Math.max(0, t - odd) * 5)}) rotate(${oq * -900 + sn(t, 0.8) * 5})`} stroke={CLAY} strokeWidth={6}>
              <path d="M-74 -8Q-84 -58 -30 -56Q20 -74 60 -46Q92 -20 70 18Q50 48 0 40Q-62 50 -74 -8Z" fill="url(#pBrick)" />
              <circle cx={-22} cy={-16} r={9} fill="#fff" strokeWidth={4} />
              <circle cx={18} cy={-16} r={9} fill="#fff" strokeWidth={4} />
              <circle cx={-24} cy={-15} r={3.5} fill={CLAY} stroke="none" />
              <circle cx={16} cy={-15} r={3.5} fill={CLAY} stroke="none" />
              <path d={t > all ? 'M-14 14Q0 4 14 14' : 'M-14 8Q0 20 14 8'} fill="none" strokeLinecap="round" />
            </g>
          )}
          <Drop t={t} x={330 + hop * 90} y={1000} s={1.15} hero dirt={1} feel={t < odd ? 'proud' : t < kick - 0.2 ? 'sly' : t < kick + 0.5 ? 'strain' : 'joy'} lx={t < odd ? 0.9 : 0.6} ly={t < odd ? -0.4 : 0.4} pose={t > same ? 'up' : t < odd ? 'point' : 'hips'} a={hop * -16} />
          {/* the measuring frame */}
          {t > br && (
            <g transform={`translate(${kf(t, [[br, 520], [odd + 0.1, 520], [odd + 0.3, 566], [kick - 0.1, 566], [kick + 0.2, 520], [same - 0.15, 520], [same + 0.1, bx(5, 0)]])} ${kf(t, [[br, 860], [odd + 0.1, 720], [odd + 0.3, 950], [kick - 0.1, 950], [kick + 0.2, 760], [same - 0.15, 760], [same + 0.1, 975 - 5 * BH]])}) scale(${popIn(t, br)}) rotate(${sn(t, 1.6) * 2})`}>
              <rect x={-BW / 2 - 9} y={-BH / 2 - 9} width={BW + 18} height={BH + 18} rx={5} fill="none" stroke="#0b1f33" strokeWidth={22} />
              <rect x={-BW / 2 - 9} y={-BH / 2 - 9} width={BW + 18} height={BH + 18} rx={5} fill="none" stroke={t > odd + 0.3 && t < kick ? '#ff6a50' : '#ffd23a'} strokeWidth={11} />
            </g>
          )}
        </Place>
        <Motes t={t} n={26} o={0.5} />
        <Cross t={t} a={all + 0.02} b={kick + 0.1} x={pin(v2, 560, 780)[0]} y={pin(v2, 560, 780)[1]} s={62} />
        <Pop t={t} a={same - 0.05} x={960} y={160} s={124} c={GOLD}>
          all the same shape
        </Pop>
      </Iris>
    </g>
  );
};

/* the tunnel as the drop sees it; x = how far we have ridden */
const tunnel = (t: number, stops: [number, number, number, number][]): View => {
  const v = fly(t, stops),
    Y = 588 - 540 / Math.max(1.02, v.z);
  return {...v, cx: 960, r: 0, cy: 540 + cl(v.cy - 540, -Y, Y)};
};
const Outlet: React.FC<{t: number; x: number; y?: number; run?: number}> = ({t, x, y = 868, run = 1}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    {/* the house this pipe belongs to */}
    <g transform="translate(0 -190)">
      <path d="M-74 -46H74V56H-74Z" fill="#f7e2b6" stroke={CLAY} strokeWidth={6} />
      <path d="M-36 40V-8H-46L0 -34L46 -8H36V40Z" fill="#cf7746" stroke={CLAY} strokeWidth={5} />
      <path d="M-11 40V10H11V40" fill="#5a2a15" stroke={CLAY} strokeWidth={4} />
    </g>
    <circle r={54} fill="#8a4a2a" stroke={CLAY} strokeWidth={8} />
    <circle r={40} fill="#e08a5c" stroke={CLAY} strokeWidth={5} />
    <circle r={31} fill="#2a1208" />
    {run > 0 && (
      <g>
        <path d={`M-24 14Q-20 60 -${27 + sn(t, 0.5) * 3} 108H${27 + sn(t, 0.5, 0.4) * 3}Q20 60 24 14Z`} fill="#6cc4de" opacity=".92" />
        <path d="M-8 20V100M10 20V100" stroke="#eafcff" strokeWidth={5} strokeDasharray="26 18" strokeDashoffset={-t * 300} />
      </g>
    )}
  </g>
);

/* 4  Now, the bath water. Across the floor, out through the wall, into a drain below the street. House after house ... All joined up. */
const S4: React.FC<T> = ({t}) => {
  const land = wd(4, 'the') + 0.02,
    runs = wd(4, 'runs'),
    thr = wd(4, 'through'),
    into = wd(4, 'into'),
    drain = wd(4, 'drain'),
    h1 = wd(4, 'House'),
    s1 = wd(4, 'Street', 2),
    all = wd(4, 'All');
  const TOT = long(WAY),
    f1 = (WALL - 1420) / TOT,
    f2 = (OUT - 1420) / TOT,
    q = kf(t, [[runs, 0], [thr, f1 * 0.98], [into - 0.05, f2 + 0.01], [drain, 1]], (x) => mix(x, eio(x), 0.35)),
    [wx, wy, wa] = along(WAY, q),
    inD = t > drain,
    x = inD ? 2290 + (t - drain) * 430 : wx,
    y = inD ? DRAIN + 4 : wy;
  const dx = mix(1420, 1420, 1);
  const v = knock(
    fly(t, [[L(4) - 0.4, 1500, 700, 1.15], [land, 1440, 860, 1.7], [runs, 1480, 900, 1.75], [thr, 1860, 960, 1.6], [into, 2070, 1080, 1.5], [drain, 2320, 1270, 1.32], [wd(4, 'below') + 0.2, 2760, 1130, 0.98], [wd(4, 'street.') + 0.1, 3060, 1180, 1.02], [h1 - 0.05, 3380, DRAIN - 60, 3.4]]),
    t, drain, 12);
  const dive = pr(t, h1 - 0.5, h1 - 0.02, ei),
    scroll = (t - h1) * 560,
    net = pr(t, s1 - 0.3, s1 + 0.2, ei);
  const vt = tunnel(t, [[h1 - 0.5, 960, 640, 1.5], [h1 + 0.1, 960, 610, 1.18], [s1, 960, 590, 1.1]]);
  const HX = 640,
    WL = 985;
  const slot = [[330, 1010, 0.86], [980, 1000, 0.9], [170, 1050, 1.0], [1260, 1020, 0.92], [1530, 1050, 1.0], [480, 1075, 0.95]];
  const vn = fly(t, [[s1 - 0.3, 700, 760, 2.4], [wd(4, 'street.', 3), 860, 680, 1.55], [all, 980, 560, 1.1], [LE(4) + 0.7, 980, 540, 1.04]]);
  return (
    <g>
      <Paint />
      {dive < 1 && (
        <g>
          <Cutaway t={t} v={v} flow={q > 0 ? Math.min(1, q + 0.04) : 0}>
            {!inD && t < land && <Chute t={t} x={dx + (1 - pr(t, L(4) - 0.4, land, lin)) * 160} y={mix(560, FLOOR, pr(t, L(4) - 0.4, land, lin))} s={0.52} open={1} feel="joy" />}
            <Poof t={t} a={land} x={dx} y={FLOOR} r={70} n={8} c="#dff6ff" />
            {inD && <Leaf x={x + 6} y={y + 6 + sn(t, 0.9) * 3} s={0.62} a={sn(t, 0.9, 0.2) * 3} />}
            {t >= land && (
              <Drop t={t} x={x} y={y - (inD ? 4 : 4)} s={0.52} hero dirt={1} feel={t < runs ? 'proud' : t > into && !inD ? 'shock' : 'joy'} pose={q > 0.02 && !inD ? 'up' : inD ? 'out' : 'point'} sit={q > 0.02 && !inD} a={q > 0.02 && !inD ? cl(wa, 0, 50) - 10 : sn(t, 0.9) * 3} wind={q > 0.02 ? 1 : 0} lean={q > 0.02 ? -0.8 : 0} lx={1} go={0} shade={!inD} />
            )}
            <Splash t={t} a={drain} x={2300} y={DRAIN} r={120} n={18} />
            {t > runs && t < into && [0, 1, 2, 3, 4].map((i) => <Splash key={i} t={t} a={runs + 0.12 + i * 0.28} x={1470 + i * 90} y={FLOOR} r={36} n={6} seed={i} />)}
          </Cutaway>
          <Point t={t} a={wd(4, 'floor,') - 0.1} b={thr + 0.05} x={960 + (x - v.cx) * v.z} y={540 + (FLOOR + 26 - v.cy) * v.z} dy={150} s={50}>
            across the floor
          </Point>
          <Pop t={t} a={thr} b={into} x={960} y={160} s={104}>
            through the wall
          </Pop>
          <Pop t={t} a={drain} b={h1 - 0.15} x={960} y={1005} s={92} c={GOLD}>
            below the street
          </Pop>
        </g>
      )}
      <Iris id="i4" x={960} y={600} p={dive}>
        <Roll id="tunnel" x={scroll} v={vt} d={1} />
        <Layer v={vt}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const X = 900 + i * 300 - scroll;
            return X < -200 || X > 2200 ? null : <Outlet key={i} t={t} x={X} />;
          })}
          <Wave t={t} y={WL - 6} h={200} v={-260} amp={8} o={0.55} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            // friends come out of the pipes one after another and join the ride
            const X = 900 + i * 300,
              a0 = h1 + 0.02 + i * 0.24,
              p = pr(t, a0, a0 + 0.5, lin),
              [sx, sy, ss] = slot[i],
              ox = X - scroll,
              gx = mix(ox, sx, p),
              gy = mix(880, sy, p) - Math.sin(p * Math.PI) * 190 + sn(t, 0.9, i * 0.3) * 6;
            return p <= 0 ? null : (
              <g key={i}>
                {p >= 1 && <Leaf x={gx} y={gy + 6} s={0.86 * ss} a={sn(t, 0.9, i * 0.3) * 4} />}
                <Drop t={t} x={gx} y={gy} s={ss * mix(0.45, 1, p)} tint={1 + (i % 3)} hat={[2, 4, 1, 5, 3, 6][i]} seed={i + 11} feel="joy" pose={p < 1 ? 'up' : i % 2 ? 'wave' : 'out'} lx={i % 2 ? -0.8 : 0.8} shade={false} />
                <Splash t={t} a={a0 + 0.5} x={sx} y={sy} r={110} n={12} seed={i} />
              </g>
            );
          })}
          <Leaf x={HX} y={1012 + sn(t, 0.9) * 6} s={1.15} a={sn(t, 0.9, 0.2) * 3} />
          <Drop t={t} x={HX - 4} y={1006 + sn(t, 0.9) * 6} s={1.25} hero dirt={1} feel="joy" pose={t > wd(4, 'house.', 2) ? 'up' : 'out'} wind={1} lean={-0.7} lx={sn(t, 1.4)} shade={false} />
          <Wave t={t} y={WL + 52} h={200} v={-420} amp={9} len={170} o={0.6} ph={2} />
        </Layer>
        <Motes t={t} n={30} c="#ffe7b0" vx={-160} o={0.6} />
        <Pop t={t} a={h1 + 0.05} b={s1 - 0.15} x={960} y={160} s={110} c={GOLD}>
          house after house
        </Pop>
      </Iris>
      <Iris id="i4b" x={960} y={560} p={net}>
        <Place id="aerial" v={vn} d={1}>
          <rect x={-96} y={-54} width={2112} height={1188} fill="#0a1c38" opacity={0.34} />
          <Net t={t} hot={Math.max(0, 1 - Math.abs(t - wd(4, 'joined') - 0.1) / 0.35)} twig={(i) => pr(t, s1 + 0.75 + i * 0.04, s1 + 1 + i * 0.04)} p={(i) => pr(t, s1 + [0.1, 0.75, 0.35, 0.6][i], s1 + [0.1, 0.75, 0.35, 0.6][i] + 0.6)} />
          {(['A', 'B', 'C', 'D'] as const).map((k, j) =>
            [0, 1, 2, 3, 4].map((i) => {
              const u = (t * 0.17 + i / 5 + j * 0.09) % 1,
                [px, py] = along(STREET[k], u),
                o = pr(t, s1 + [0.7, 1.3, 0.95, 1.2][j], s1 + [0.9, 1.5, 1.15, 1.4][j]) * Math.min(1, u * 12, (1 - u) * 12);
              return <Drop key={k + i} t={t} x={px} y={py + 10} s={0.27 * o} hero={k === 'A' && i === 2} tint={k === 'A' && i === 2 ? 0 : 1 + ((i + j) % 3)} hat={k === 'A' && i === 2 ? 0 : (i * 2 + j) % 7} seed={i + j * 7} feel="joy" pose="up" shade={false} />;
            }),
          )}
        </Place>
        <Pop t={t} a={all} x={960} y={160} s={140} c={GOLD}>
          all joined up
        </Pop>
      </Iris>
    </g>
  );
};
/* the hole above the drain, through which the neighbours look in */
const HOLE: P = [1385, 60];

/* 5  And one family cannot do that alone ... everybody joins in, and somebody keeps them clean. A promise between neighbours. */
const S5: React.FC<T> = ({t}) => {
  const one = wd(5, 'one'),
    alone = wd(5, 'alone.'),
    work = wd(5, 'work'),
    every = wd(5, 'everybody'),
    joins = wd(5, 'joins'),
    keeps = wd(5, 'keeps'),
    clean = wd(5, 'clean.') - 0.1,
    A = wd(5, 'A') - 0.2,
    prom = wd(5, 'promise'),
    btw = wd(5, 'between'),
    nb = wd(5, 'neighbours.');
  const open = pr(t, work - 0.5, work + 0.1),
    gone = pr(t, clean, clean + 0.5, ei),
    strain = t > one && t < alone ? 1 : t > joins && t < clean ? 1 : 0,
    slip = pr(t, alone - 0.2, alone + 0.25, eo);
  const v = knock(
    tunnel(t, [[L(5) - 0.4, 960, 640, 1.12], [one + 0.3, 960, 700, 1.3], [alone, 960, 690, 1.3], [work, 960, 488, 1.05], [every - 0.2, 960, 488, 1.05], [joins + 0.1, 960, 560, 1.06], [keeps, 960, 600, 1.12], [clean + 0.1, 960, 640, 1.2], [A + 0.5, 960, 640, 1.12]]),
    t, clean, 22, 0.6);
  // the water piles up behind the clog and then rushes through
  const high = kf(t, [[L(5), 950], [every, 872], [clean, 850], [clean + 0.7, 968]]),
    push = Math.sin(t * 15) * 7 * strain,
    rush = pr(t, clean, A + 0.35, (x) => Math.pow(x, 1.5)) * 1500;
  const pals: [number, number, number, number, number][] = [
    [930, 988, 0.98, 2, 1],
    [735, 1000, 0.92, 4, 2],
    [560, 1010, 1.0, 1, 3],
    [380, 1000, 0.95, 5, 1],
    [205, 1014, 1.02, 3, 2],
  ];
  const ir = pr(t, A, A + 0.5, ei),
    v2 = fly(t, [[A, 330, 860, 2.2], [prom - 0.1, 620, 800, 1.55], [btw, 960, 740, 1.32], [nb, 960, 690, 1.12], [LE(5) + 0.7, 960, 690, 1.16]]);
  const crew: [number, number, number][] = [[600, 0, 268], [790, 1, 284], [980, 3, 262], [1170, 2, 288], [1360, 5, 266], [1550, 4, 280]];
  const joinT = (i: number) => prom - 0.1 + i * 0.16;
  return (
    <g>
      <Paint />
      <Roll id="tunnel" x={96} v={v} d={1} />
      <Shaft x={960 + (HOLE[0] - 960) * v.z} y={0} w0={130} w1={330} h={1000} o={open * 0.85} />
      <Layer v={v}>
        {/* the neighbours look in from above */}
        {open > 0 && (
          <g>
            <clipPath id="hole">
              <path d="M1268 -80H1500L1482 66H1284Z" />
            </clipPath>
            <g clipPath="url(#hole)">
              {[[1322, 0, -0.5], [1388, 1, 0], [1452, 4, 0.3]].map(([x, k, l], i) => (
                <Folk key={i} t={t} x={x} y={mix(520, 274, popIn(t, work - 0.45 + i * 0.14))} h={300} k={k} mood={t > clean ? 'laugh' : t < work + 0.3 ? 'shock' : 'happy2'} lx={l} ly={0.9} hands={[[-40, -230], [40, -230]]} />
              ))}
            </g>
          </g>
        )}
        <Wave t={t} y={high} h={mix(1036 - high, 300, gone)} x1={gone > 0 ? 2200 : 1400} v={t > clean ? -900 : -120} amp={t > clean ? 18 : 7} o={0.8} />
        {/* the others, first idle, then all pushing in a row */}
        {pals.map(([x, y, s, hat, tint], i) => {
          const j = joins - 0.35 + i * 0.13,
            q = pr(t, j, j + 0.45, eio),
            on = t > j + 0.3 && t < clean,
            X = mix(x - 170 + sn(t, 3, i * 0.2) * 16, x, q) + (on ? push : 0) + rush * (0.78 - i * 0.07);
          return X > 2150 ? null : (
            <g key={i}>
              {t > clean + 0.1 && <Leaf x={X} y={y + 4} s={s * 0.9} a={sn(t, 0.7, i * 0.3) * 6} />}
              <Drop t={t} x={X} y={mix(high + 78, y, Math.max(q, gone)) + sn(t, 1.5, i * 0.2) * 7 * (1 - q)} s={s * 1.05} tint={tint} hat={hat} seed={i + 21} feel={t > clean ? 'joy' : on ? 'strain' : t < alone ? 'worry' : t < every ? 'worry' : 'calm'} pose={t > clean ? 'up' : on ? 'push' : t < every ? 'shrug' : 'down'} lean={on ? -0.6 : 0} a={on ? 12 : 0} lx={1} go={q > 0 && q < 1 ? 1 : 0} shade={false} />
            </g>
          );
        })}
        {/* the clog */}
        {gone < 1 && <Clog t={t} x={1390 + push * 0.5} y={1040} s={1.12 * (1 - gone * 0.4)} mood={t > keeps ? 'shock' : t > every ? 'worry' : 'smug'} shake={t > keeps ? 1 : strain * 0.35} />}
        {gone > 0 &&
          [...Array(20)].map((_, i) => {
            const d = t - clean,
              g = -Math.PI * (0.08 + 0.7 * rnd(i * 3)),
              V = 700 + rnd(i) * 900;
            const px = 1390 + Math.cos(g) * V * d * 0.8,
              py = 900 + Math.sin(g) * V * d + 1500 * d * d;
            return d > 1.4 || py > 1200 ? null : (
              <g key={i} transform={`translate(${px} ${py}) rotate(${i * 50 + d * 400})`} stroke="#23140a" strokeWidth={5} strokeLinejoin="round">
                {i % 3 === 0 ? <path d="M-40 0H40" strokeWidth={16} strokeLinecap="round" stroke="#7a5228" /> : i % 3 === 1 ? <path d="M-30 -18Q0 -36 28 -14Q38 14 6 26Q-30 26 -30 -18Z" fill="#7b5231" /> : <path d="M-26 0q24 -30 60 -10q-18 30 -60 10Z" fill="#7cae4c" />}
              </g>
            );
          })}
        {/* baskets on ropes, lowered by the neighbours */}
        {[0, 1].map((i) => {
          const p = pr(t, every - 0.1 + i * 0.25, joins + 0.15 + i * 0.2, eio) * (1 - pr(t, clean + 0.5 + i * 0.15, clean + 1.1 + i * 0.15, ei)),
            bx = HOLE[0] - 55 + i * 118 + sn(t, 1.7, i * 0.3) * 9,
            by = mix(-120, 640 + i * 40, p) - Math.abs(sn(t, 0.8, i * 0.4)) * 26 * p;
          return p <= 0.01 ? null : (
            <g key={i}>
              <path d={`M${HOLE[0] - 30 + i * 60} -90Q${bx} ${by * 0.4} ${bx} ${by - 130}M${bx} ${by - 130}L${bx - 60} ${by - 54}M${bx} ${by - 130}L${bx + 60} ${by - 54}`} stroke="#3f2708" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M${HOLE[0] - 30 + i * 60} -90Q${bx} ${by * 0.4} ${bx} ${by - 130}M${bx} ${by - 130}L${bx - 60} ${by - 54}M${bx} ${by - 130}L${bx + 60} ${by - 54}`} stroke="#d9b16a" strokeWidth={5} fill="none" strokeLinecap="round" />
              <Basket x={bx} y={by} s={0.95} full={t > keeps - 0.3 + i * 0.2} />
            </g>
          );
        })}
        {/* the hero is always the first to push */}
        {rush > 0 && <Leaf x={1120 + rush * 0.86} y={1018} s={1.15} a={sn(t, 0.6) * 5} />}
        <Drop
          t={t}
          x={(t < one ? mix(700, 1118, pr(t, L(5) - 0.2, one, eo)) : 1118 - slip * 120 + pr(t, every, joins) * 120) + push + rush * 0.86}
          y={1012 + (gone > 0 ? sn(t, 0.6) * 8 : 0)}
          s={1.28}
          hero
          dirt={1}
          feel={t > clean ? 'joy' : t < one ? 'shock' : t < alone - 0.15 ? 'strain' : t < work - 0.2 ? 'worry' : t < joins ? 'joy' : 'strain'}
          pose={t > clean ? 'up' : t < one ? 'out' : t < alone - 0.15 ? 'push' : t < work - 0.2 ? 'shrug' : t < joins ? 'come' : 'push'}
          lx={t > alone && t < work - 0.3 ? 0 : t > every && t < joins ? -1 : 1}
          ly={t > work - 0.3 && t < every ? -1 : 0}
          lean={strain ? -0.7 : rush ? -0.8 : 0}
          a={strain ? 15 : 0}
          wind={rush ? 1 : 0}
          go={strain ? 0.7 : 0}
          pace={3.4}
          shade={false}
        />
        {t > alone - 0.1 && t < work && [0, 1].map((i) => <path key={i} d={`M${1070 + i * 34} ${800 + ((t * 90 + i * 40) % 70)}q12 18 0 24q-12 -6 0 -24`} fill="#dff6ff" stroke="#0f3350" strokeWidth={4} />)}
        <Wave t={t} y={mix(1010, 1006, gone)} h={260} v={t > clean ? -1100 : -160} amp={t > clean ? 20 : 8} len={180} o={0.62} ph={2} />
        {t > clean && [0, 1, 2, 3].map((i) => <Splash key={i} t={t} a={clean + i * 0.16} x={1380 + i * 90} y={1000} r={210} n={16} seed={i * 5} />)}
        {t > clean && <Sparks t={t} n={16} x={300} y={300} w={1300} h={600} r={26} />}
      </Layer>
      <Pop t={t} a={wd(5, 'cannot')} b={work - 0.45} x={620} y={190} s={104} c="#ffb49c">
        not alone!
      </Pop>
      <Pop t={t} a={every} b={keeps} x={730} y={190} s={98} c={GOLD}>
        everybody joins in
      </Pop>
      <Pop t={t} a={clean} b={A + 0.1} x={600} y={190} s={150}>
        clean!
      </Pop>
      <Iris id="i5" x={420} y={760} p={ir}>
        <Place id="street" v={v2} d={1}>
          {/* the drain runs along everybody's door */}
          <Wave t={t} y={1040} h={26} x0={-96} x1={2016} v={320} amp={3} len={120} o={0.95} />
          {crew.map(([x, k, h], i) => {
            // both hands of a pair meet at the same place in the street
            const f = h / 400,
              up = (j: number) => popIn(t, joinT(j) - 0.1, 0.3),
              l = i ? up(i - 1) : 0,
              q = i < 5 ? up(i) : t > nb ? 1 : 0;
            return <Folk key={i} t={t} x={x} y={982 - Math.abs(sn(t, 0.75)) * 8 * (t > nb ? 1 : 0.3)} h={h} k={k} seed={i} mood={t > nb ? 'laugh' : 'happy2'} lx={i < 3 ? 0.8 : -0.8} hands={[[mix(-62, -95 / f, l), mix(-150, -136 / f, l)], i < 5 ? [mix(62, 95 / f, q), mix(-150, -136 / f, q)] : [mix(62, 92, q), mix(-150, -350 + sn(t, 0.5) * 16, q)]]} />;
          })}
          <Kid t={t} id="point" x={385} y={992} gh={240} mood={t > nb ? 'laugh' : 'happy2'} lx={0.7} a={sn(t, 1.5) * 1.5} />
          {/* drops wave from the drain as they pass the doors */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const X = ((i * 262 + t * 95) % 2100) - 90;
            return <Drop key={i} t={t} x={X} y={1064 + sn(t, 1.1, i * 0.2) * 4} s={i === 3 ? 0.42 : 0.34} hero={i === 3} dirt={i === 3 ? 0.7 : 0} tint={i === 3 ? 0 : 1 + (i % 3)} hat={i === 3 ? 0 : (i * 2 + 1) % 7} seed={i} feel="joy" pose={i % 2 ? 'wave' : 'up'} shade={false} />;
          })}
          <Wave t={t} y={1056} h={34} x0={-96} x1={2016} v={420} amp={3} len={90} o={0.7} ph={2} />
          <rect x={-96} y={1072} width={2112} height={70} fill="url(#wallS)" stroke={CLAY} strokeWidth={4} />
        </Place>
        <Sparks t={t} n={t > btw ? 12 : 0} x={300} y={380} w={1320} h={150} r={22} />
        <Pop t={t} a={prom} x={960} y={160} s={124} c={GOLD}>
          a promise
        </Pop>
        <Pop t={t} a={btw} x={960} y={300} s={76}>
          between neighbours
        </Pop>
      </Iris>
    </g>
  );
};

/* the water of the great reservoir, traced from the painting */
const POOL: P[] = [[152, 743], [235, 690], [290, 688], [336, 655], [336, 628], [430, 570], [492, 555], [492, 540], [560, 488], [765, 488], [768, 498], [830, 498], [832, 488], [1085, 488], [1090, 498], [1148, 498], [1150, 488], [1352, 488], [1425, 540], [1425, 556], [1482, 570], [1585, 635], [1585, 655], [1630, 688], [1690, 690], [1778, 740], [1680, 745], [1672, 770], [1685, 833], [1490, 833], [1450, 794], [1312, 794], [1312, 908], [606, 908], [606, 794], [468, 794], [428, 835], [242, 835], [246, 760], [240, 743]];
const LEFT = 152,
  RIGHT = 1778; // both ends of the water on the painting: this is the 73 metres
const M = (RIGHT - LEFT) / 73; // pixels for one metre
/* wells on the map of the city */
const WELLS: P[] = [...Array(44)].map((_, i) => [120 + ((i * 397) % 1700), 380 + ((i * 211 + (i % 5) * 37) % 640)] as P).sort((a, b) => a[1] - b[1]);
const Well: React.FC<{t: number; x: number; y: number; s: number}> = ({x, y, s, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={CLAY} strokeWidth={4} strokeLinejoin="round">
    <path d="M-40 -22V6Q0 34 40 6V-22Z" fill="url(#wallS)" />
    <ellipse cy={-22} rx={40} ry={17} fill="#f2b68a" />
    <ellipse cy={-21} rx={27} ry={11} fill="#2f9cc4" />
    <ellipse cx={sn(t, 1.4, x * 0.01) * 6} cy={-20} rx={12} ry={3.5} fill="#dff6ff" stroke="none" />
  </g>
);

/* 6  Clean water had a plan too. Hundreds of brick wells ... giant reservoirs ... seventy-three metres long. */
const S6: React.FC<T> = ({t}) => {
  const cw = wd(6, 'Clean'),
    too = wd(6, 'too.'),
    moh = wd(6, 'In') - 0.1,
    hun = wd(6, 'hundreds'),
    dry = wd(6, 'dry') - 0.15,
    ppl = wd(6, 'people'),
    giant = wd(6, 'giant'),
    store = wd(6, 'store'),
    big = wd(6, 'largest') - 0.1,
    metres = wd(6, 'metres');
  const v1 = fly(t, [[L(6) - 0.4, 700, 760, 1.7], [cw + 0.3, 680, 770, 2.1], [too, 660, 760, 2.3], [moh + 0.5, 640, 800, 2.8]]),
    rise = pr(t, L(6) - 0.2, cw + 0.55, eo),
    py = mix(1040, 800, rise) + sn(t, 1.6) * 5;
  const i1 = pr(t, moh, moh + 0.5, ei),
    v2 = fly(t, [[moh, 1000, 640, 1.5], [hun, 960, 560, 1.06], [dry - 0.5, 960, 560, 1.12], [dry + 0.1, 980, 640, 5]]),
    ring = pr(t, dry - 0.45, dry + 0.4, lin),
    i2 = pr(t, dry + 0.02, dry + 0.5, ei),
    fillUp = pr(t, wd(6, 'reservoirs') - 0.1, big, eio),
    rain = pr(t, giant - 0.2, giant + 0.3) * (1 - pr(t, big - 0.2, big + 0.3));
  const v3 = knock(fly(t, [[dry, 960, 700, 1.5], [ppl, 960, 660, 1.35], [giant, 960, 560, 1.08], [store, 960, 640, 1.2], [big + 0.2, 960, 590, 1.03], [LE(6) + 0.7, 960, 600, 1.04]]), t, metres + 0.02, 10);
  const bus = (i: number) => big + 0.3 + i * 0.2;
  return (
    <g>
      <Paint />
      {i1 < 1 && (
        <g>
          <Place id="house" v={v1} d={1}>
            <Folk t={t} x={856} y={975} h={410} k={0} mood="happy2" lx={-0.9} ly={0.6} flip hands={[[120, -300 + sn(t, 0.7) * 24 * (1 - rise)], [148, -262 - sn(t, 0.7) * 24 * (1 - rise)]]} />
            <path d={`M716 ${690 + sn(t, 0.7) * 14 * (1 - rise)}Q640 660 632 ${py - 112}`} stroke="#3f2708" strokeWidth={11} fill="none" strokeLinecap="round" />
            <path d={`M716 ${690 + sn(t, 0.7) * 14 * (1 - rise)}Q640 660 632 ${py - 112}`} stroke="#d9b16a" strokeWidth={5} fill="none" strokeLinecap="round" />
            <clipPath id="wellin">
              <path d="M300 200H1000V872H742A112 27 0 0 1 518 872H300Z" />
            </clipPath>
            <g clipPath="url(#wellin)">
              <Drop t={t} x={632} y={py - 38} s={0.6} tint={4} hat={1} seed={4} feel={t > cw + 0.5 ? 'joy' : 'proud'} pose={t > cw + 0.5 ? 'wave' : 'down'} lx={-0.7} shade={false} legs={false} />
              <Pot x={632} y={py} s={1.15} a={sn(t, 1.4) * 3} />
              <path d={`M${632 - 38} ${py - 112}Q632 ${py - 160} ${632 + 38} ${py - 112}`} stroke="#3f2708" strokeWidth={6} fill="none" opacity={0} />
            </g>
            <Sparks t={t} n={rise > 0.6 ? 9 : 0} x={550} y={600} w={170} h={170} r={15} />
            {/* the hero compares himself with well water */}
            <Drop t={t} x={446} y={862} s={0.62} hero dirt={1} feel={t < cw + 0.5 ? 'calm' : t < too - 0.1 ? 'shock' : 'worry'} pose={t < cw + 0.5 ? 'down' : t < too - 0.1 ? 'shrug' : 'hips'} lx={t < too - 0.1 ? 1 : 0} ly={t < too - 0.1 ? -0.2 : 1} />
          </Place>
          <Motes t={t} n={26} o={0.5} />
          <Pop t={t} a={cw} b={moh + 0.1} x={520} y={150} s={112} c="#bdf3ff">
            clean water
          </Pop>
        </g>
      )}
      <Iris id="i6" x={960} y={620} p={i1}>
        <Place id="aerial" v={v2} d={1}>
          <rect x={-96} y={-54} width={2112} height={1188} fill="#0a1c38" opacity={0.2} />
          {WELLS.map(([x, y], i) => {
            const a = hun - 0.35 + rnd(i * 7) * 1.05,
              p = popIn(t, a, 0.3);
            return p <= 0 ? null : (
              <g key={i}>
                <Well t={t} x={x} y={y - Math.sin(cl((t - a) / 0.3) * Math.PI) * 26} s={p * mix(0.62, 1.05, y / 1080)} />
                <Splash t={t} a={a + 0.12} x={x} y={y - 24} r={36} n={6} seed={i} />
              </g>
            );
          })}
        </Place>
        <Pop t={t} a={wd(6, 'Mohenjo-daro,')} b={hun - 0.1} x={960} y={160} s={116}>
          Mohenjo-daro
        </Pop>
        <Pop t={t} a={hun} b={dry - 0.3} x={960} y={160} s={116} c={GOLD}>
          hundreds of wells
        </Pop>
        {/* down one of them */}
        {ring > 0 && ring < 1 && (
          <g opacity={cl(ring * 5)}>
            <rect width={1920} height={1080} fill="#7a3a1c" />
            {[...Array(9)].map((_, i) => {
              const q = i / 9 + ring * 0.9,
                R = 60 + Math.pow(q, 2.6) * 900;
              return (
                <g key={i} opacity={cl(q * 1.6)}>
                  <circle cx={960} cy={560} r={R + Math.max(20, R * 0.4)} fill="none" stroke={CLAY} strokeWidth={R * 0.44} />
                  <circle cx={960} cy={560} r={R + Math.max(20, R * 0.4)} fill="none" stroke={i % 2 ? '#c56f41' : '#dd9460'} strokeWidth={R * 0.38} strokeDasharray={`${R * 0.5} ${R * 0.045}`} transform={`rotate(${i * 21 + ring * 30} 960 560)`} />
                </g>
              );
            })}
            <circle cx={960} cy={560} r={90 + ring * 40} fill="#7fd6ee" />
          </g>
        )}
      </Iris>
      <Iris id="i6b" x={960} y={560} p={i2}>
        <Place id="reservoir" v={v3} d={1}>
          {fillUp < 1 && (
            <g>
              <defs>
                <mask id="bed" maskUnits="userSpaceOnUse" x={0} y={400} width={1920} height={600}>
                  <path d={poly(POOL)} fill="#fff" />
                  <ellipse cx={960} cy={700} rx={mix(130, 1180, fillUp)} ry={mix(20, 420, fillUp)} fill="#000" />
                </mask>
                <linearGradient id="mud" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#a4683c" />
                  <stop offset=".35" stopColor="#d9a566" />
                  <stop offset="1" stopColor="#c08a50" />
                </linearGradient>
              </defs>
              <g mask="url(#bed)">
                <rect x={100} y={470} width={1720} height={460} fill="url(#mud)" />
                {[...Array(13)].map((_, i) => {
                  const yy = 505 + i * i * 2.6;
                  return <path key={i} d={'M100 ' + yy + [...Array(24)].map((_, k) => `L${175 + k * 72} ${yy + (rnd(i * 31 + k) - 0.5) * (8 + i * 2.4)}`).join('')} stroke="#7a4a24" strokeWidth={1.5 + i * 0.26} fill="none" opacity=".75" />;
                })}
                {[...Array(120)].map((_, i) => {
                  const r = Math.floor(rnd(i) * 12),
                    yy = 505 + r * r * 2.6,
                    y2 = 505 + (r + 1) * (r + 1) * 2.6,
                    xx = 130 + rnd(i * 3) * 1660;
                  return <path key={i} d={`M${xx} ${yy}L${xx + (xx - 960) * 0.02 * (r + 1) * 0.6 + (rnd(i * 5) - 0.5) * 14} ${y2}`} stroke="#7a4a24" strokeWidth={1.5 + r * 0.26} opacity=".75" />;
                })}
                <path d={poly(POOL)} fill="none" stroke="#5a3016" strokeWidth={34} opacity=".35" />
              </g>
              <clipPath id="poolrim">
                <path d={poly(POOL)} />
              </clipPath>
              <g clipPath="url(#poolrim)" fill="none" stroke="#e8fbff">
                <ellipse cx={960} cy={700} rx={mix(130, 1180, fillUp)} ry={mix(20, 420, fillUp)} strokeWidth={6} opacity=".8" />
                <ellipse cx={960} cy={700} rx={mix(130, 1180, fillUp) * 0.8} ry={mix(20, 420, fillUp) * 0.8} strokeWidth={3} opacity=".5" />
              </g>
            </g>
          )}
          <g opacity={fillUp}>
            <clipPath id="pool">
              <path d={poly(POOL)} />
            </clipPath>
            <g clipPath="url(#pool)">
              <Shimmer t={t} y0={500} y1={900} x0={200} x1={1720} n={50} c="#e8fbff" o={0.6} />
            </g>
          </g>
          {/* rain drops with faces jump in */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const a = giant + 0.45 + i * 0.27,
              p = pr(t, a - 0.55, a, ei),
              x = [700, 1180, 900, 540, 1330, 1010, 800][i],
              y = [640, 660, 730, 700, 720, 590, 800][i];
            return (
              <g key={i}>
                {p > 0 && p < 1 && <Drop t={t} x={x} y={mix(-160, y, p)} s={0.62} tint={[4, 3, 4, 1, 4, 3, 4][i]} hat={[0, 6, 1, 0, 4, 0, 6][i]} seed={i + 40} feel="joy" pose="up" sit a={(1 - p) * 40 * (i % 2 ? 1 : -1)} shade={false} />}
                <Splash t={t} a={a} x={x} y={y} r={90} n={12} seed={i} />
              </g>
            );
          })}
          {/* the ruler: seven buses in a row are as long as the water */}
          {t > big && (
            <g>
              <rect x={LEFT} y={752} width={(RIGHT - LEFT) * pr(t, big, big + 0.6)} height={40} fill="#fff4d4" stroke="#0b1f33" strokeWidth={6} />
              {[...Array(74)].map((_, i) => (pr(t, big, big + 0.6) * 73 < i ? null : <rect key={i} x={LEFT + i * M - 1.5} y={752} width={i % 10 ? 2 : 5} height={i % 10 ? 12 : 26} fill="#0b1f33" />))}
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const a = bus(i),
                  p = pr(t, a - 0.28, a, ei),
                  w = (RIGHT - LEFT) / 7;
                return p <= 0 ? null : (
                  <g key={i}>
                    <Bus t={t} x={LEFT + w * (i + 0.5)} y={mix(-60, 750, p) + (p >= 1 ? sn(t, 1.4, i * 0.13) * 3 : 0)} w={w - 4} seed={i} a={(1 - p) * -14} />
                    <Splash t={t} a={a} x={LEFT + w * (i + 0.5)} y={742} r={84} n={9} seed={i} />
                  </g>
                );
              })}
            </g>
          )}
          <Drop
            t={t}
            x={kf(t, [[ppl + 0.2, 960], [big, 960]])}
            y={1010}
            s={1.0}
            hero
            dirt={0.8 * (1 - fillUp) + 0.2}
            feel={t < giant - 0.1 ? 'worry' : t < big ? 'joy' : t < metres ? 'shock' : 'joy'}
            pose={t < giant - 0.1 ? 'brow' : t < metres ? (t < big ? 'up' : 'out') : 'up'}
            lx={t < big ? 0 : cl((t - big) * 1.2 - 1, -1, 1)}
            ly={t < giant ? -0.9 : -0.6}
            hat={0}
          />
        </Place>
        <Glow x={1500} y={130} r={420} c="#fff0a8" o={0.75 * (1 - pr(t, ppl, giant))} />
        <g transform={`translate(0 ${mix(-360, 0, pr(t, ppl - 0.2, giant, eo)) - 420 * pr(t, big, big + 0.6)})`}>
          <Cloud t={t} x={420 + sn(t, 5) * 20} y={150} s={1.35} feel="happy" />
          <Cloud t={t} x={960 + sn(t, 6) * 20} y={110} s={1.6} feel="happy" />
          <Cloud t={t} x={1500 + sn(t, 5.5) * 20} y={150} s={1.4} feel="happy" />
        </g>
        {rain > 0 && <Rain t={t} n={130} o={0.6 * rain} y0={160} />}
        <rect width={1920} height={1080} fill="#1c3a5c" opacity={0.2 * rain} />
        <Pop t={t} a={wd(6, 'Dholavira,')} b={ppl + 0.05} x={960} y={170} s={128}>
          Dholavira
        </Pop>
        <Pop t={t} a={wd(6, 'seventy-three') + 0.1} x={960} y={165} s={128} c={GOLD}>
          73 metres = 7 buses
        </Pop>
      </Iris>
    </g>
  );
};

/* 7  They traded far across the sea. Beads, bangles, seals with animals. And their writing, which nobody can read to this day. */
const S7: React.FC<T> = ({t}) => {
  const far = wd(7, 'far'),
    sea = wd(7, 'sea.'),
    they = wd(7, 'They', 2) - 0.12,
    beads = wd(7, 'beads,') - 0.15,
    bang = wd(7, 'bangles,') - 0.1,
    seal = wd(7, 'seals') - 0.05,
    ani = wd(7, 'animals') - 0.05,
    left = wd(7, 'And', 3) - 0.1,
    wr = wd(7, 'writing,') - 0.45,
    nob = wd(7, 'nobody'),
    read = wd(7, 'read'),
    day = wd(7, 'day.');
  const v1 = fly(t, [[L(7) - 0.4, 900, 640, 1.12], [far, 1300, 560, 1.4], [sea, 1560, 470, 1.75], [they + 0.5, 1620, 460, 1.85]]),
    sail = pr(t, L(7) - 0.4, they + 0.6, lin);
  const i1 = pr(t, they, they + 0.5, ei),
    v2 = knock(fly(t, [[they, 720, 640, 1.25], [beads + 0.3, 700, 650, 1.4], [bang + 0.2, 800, 650, 1.32], [seal, 1010, 660, 1.4], [ani + 0.3, 960, 640, 1.16], [left + 0.4, 960, 640, 1.2]]), t, seal, 22, 0.5);
  const i2 = pr(t, left, left + 0.5, ei),
    v3 = fly(t, [[left, 1400, 420, 1.7], [left + 0.25, 1390, 425, 1.66], [wr + 0.1, 960, 560, 1.07], [nob, 960, 560, 1.1], [day, 960, 555, 1.04], [LE(7) + 0.7, 960, 555, 1.07]]);
  const ty = 905; // the top of the workbench
  const stamp = kf(t, [[seal - 0.6, -420], [seal - 0.35, -250], [seal, 0], [seal + 0.25, 0], [seal + 0.6, -520]], ei);
  const out = pr(t, ani, ani + 0.55, eo),
    walk = pr(t, ani + 0.45, left + 0.3, lin);
  return (
    <g>
      <Paint />
      {i1 < 1 && (
        <g>
          <Place id="port" v={v1} d={0.7} />
          <Birds t={t - 74} x={900} y={230} n={5} vx={60} />
          <Wave t={t} y={mix(870, 720, sail)} h={600} v={-130} amp={8} len={330} fill="url(#pSea)" o={0.55} />
          <Boat t={t} x={mix(330, 1080, sail)} y={mix(960, 890, sail) + sn(t, 2.2) * 10} s={1.28} a={-2}>
            <Drop t={t} x={262} y={-116} s={0.72} hero dirt={0.3} feel="joy" pose={t > sea - 0.3 ? 'wave' : 'brow'} lx={1} wind={1} lean={-0.4} />
            <Folk t={t} x={-236} y={-62} h={230} k={1} mood="happy2" lx={0.8} hands={[[30, -196], [70, -168]]} />
            <path d="M-226 -196L-330 60" stroke="#3f2708" strokeWidth={15} strokeLinecap="round" />
            <path d="M-226 -196L-330 60" stroke="#b98544" strokeWidth={7} strokeLinecap="round" />
          </Boat>
          <Wave t={t} y={930} h={400} v={-220} amp={13} len={380} fill="url(#pSea)" o={0.72} ph={1} />
          {/* the sea is full of relatives */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const p = popIn(t, far + 0.35 + i * 0.13, 0.35);
            return p <= 0 ? null : <Drop key={i} t={t} x={150 + i * 285 - (t - far) * 60} y={1105 - p * 34 + sn(t, 1.2, i * 0.21) * 14 + (i % 2) * 24} s={0.8} tint={1 + (i % 3)} hat={0} seed={i + 60} feel="joy" pose={i % 2 ? 'wave' : 'up'} shade={false} legs={false} />;
          })}
          <Wave t={t} y={1024} h={300} v={-330} amp={15} len={330} fill="url(#pSea)" o={0.85} ph={3} />
          <Pop t={t} a={wd(7, 'across')} b={they + 0.1} x={960} y={150} s={112} c={GOLD}>
            across the sea
          </Pop>
        </g>
      )}
      <Iris id="i7" x={960} y={600} p={i1} c="#f7d6a4">
        <Place id="port" v={{...v2, cx: v2.cx - 420}} d={1.15} />
        <rect width={1920} height={1080} fill="#3a1a08" opacity={0.18} />
        <Layer v={v2}>
          {/* the workbench */}
          <rect x={-300} y={ty} width={2600} height={56} fill="#c08a4c" stroke={CLAY} strokeWidth={7} />
          <rect x={-300} y={ty + 5} width={2600} height={12} fill="#f0c98a" opacity=".8" />
          <rect x={-300} y={ty + 56} width={2600} height={420} fill="#7a4d24" stroke={CLAY} strokeWidth={7} />
          {[...Array(9)].map((_, i) => (
            <path key={i} d={`M${-200 + i * 290} ${ty + 60}V1400M${-60 + i * 290} ${ty + 110}q50 22 110 0`} stroke="#4f2f13" strokeWidth={5} fill="none" />
          ))}
          {/* beads roll in and thread themselves */}
          <path d={`M${330} ${ty - 150}Q${540} ${ty - 10 + sn(t, 2) * 5} 750 ${ty - 150}`} stroke="#fff1d0" strokeWidth={6} fill="none" opacity={popIn(t, beads - 0.1)} />
          <g stroke={CLAY} strokeWidth={6} opacity={popIn(t, beads - 0.1)}>
            {[330, 750].map((x) => (
              <g key={x}>
                <rect x={x - 9} y={ty - 160} width={18} height={160} fill="#9a6a34" />
                <circle cx={x} cy={ty - 164} r={15} fill="url(#pClay)" />
              </g>
            ))}
          </g>
          {[...Array(11)].map((_, i) => {
            const a = beads + i * 0.07,
              p = pr(t, a, a + 0.42, eio),
              u = 0.09 + i * 0.082,
              X = mix(330, 750, u),
              Y = ty - 150 + 140 * 2 * u * (1 - u) * (1 + sn(t, 2) * 0.03);
            return p <= 0 ? null : (
              <g key={i} transform={`translate(${mix(-200, X, p)} ${mix(ty - 24, Y, p) - Math.sin(p * Math.PI) * 170}) rotate(${(1 - p) * -700})`} stroke={CLAY} strokeWidth={4}>
                <ellipse rx={i % 2 ? 19 : 23} ry={i % 2 ? 19 : 14} fill={['#d8452a', '#f3e3bd', '#2f9a95', '#e8892f'][i % 4]} />
                <ellipse cx={-5} cy={-6} rx={6} ry={4} fill="#fff" opacity=".7" stroke="none" />
              </g>
            );
          })}
          {/* a bangle is a fine hoop for a drop */}
          {[0, 1, 2].map((i) => {
            const p = pr(t, bang + i * 0.13, bang + 0.5 + i * 0.13, eo);
            return p <= 0 || (i === 1 && t > bang + 0.55) ? null : (
              <g key={i} transform={`translate(${mix(2100, [990, 1070, 1150][i] - 60, p)} ${ty - 56}) rotate(${(1 - p) * 600})`} fill="none">
                <circle r={50} stroke={CLAY} strokeWidth={24} />
                <circle r={50} stroke="#fff6e4" strokeWidth={15} />
                <path d="M-36 -34A50 50 0 0 1 10 -49" stroke="#d9c7a0" strokeWidth={5} />
              </g>
            );
          })}
          {/* the seal comes down on a lump of clay */}
          <g transform={`translate(1330 ${ty})`} stroke={CLAY} strokeWidth={7} strokeLinejoin="round">
            <path d={`M${-190 - (t > seal ? 14 : 0)} 0Q${-210 - (t > seal ? 10 : 0)} ${t > seal ? -60 : -92} -150 ${t > seal ? -74 : -110}H150Q${210 + (t > seal ? 10 : 0)} ${t > seal ? -60 : -92} ${190 + (t > seal ? 14 : 0)} 0Z`} fill="#c98a5a" />
            <path d="M-150 -30Q0 -8 150 -34" stroke="#9c5f36" fill="none" strokeWidth={5} />
          </g>
          {t > seal - 0.6 && t < ani + 0.5 && (
            <g transform={`translate(1330 ${ty - 74 + stamp}) rotate(${stamp < -5 ? sn(t, 0.8) * 4 : 0})`} stroke={CLAY} strokeWidth={7} strokeLinejoin="round">
              <path d="M-46 -238Q-52 -300 0 -304Q52 -300 46 -238Z" fill="url(#pStone)" />
              <rect x={-130} y={-240} width={260} height={240} rx={14} fill="url(#pStone)" />
              <Relief t={t} kind="bull" x={-22} y={-26} s={0.62} />
              {[0, 1, 2, 3].map((i) => (
                <Mark key={i} i={i + 2} x={-84 + i * 56} y={-200} s={0.66} />
              ))}
            </g>
          )}
          <Poof t={t} a={seal} x={1330} y={ty - 20} r={170} n={14} c="#f3d3a4" />
          {/* the animals step out of the clay and go for a walk */}
          {out > 0 && <Beast t={t} x={mix(1330, 1330 - walk * 250, walk > 0 ? 1 : 0)} y={mix(ty - 40, ty + 2, out) - Math.sin(out * Math.PI) * 130} s={1.05 * out} kind="bull" flip go={walk > 0 && walk < 1 ? 1 : 0} feel="joy" lick={kf(t, [[left - 0.4, 0], [left - 0.15, 1], [left + 0.1, 0.3]])} />}
          {t > ani + 0.3 && <Beast t={t} x={1690 - walk * 80} y={ty + 2 - Math.sin(popIn(t, ani + 0.3, 0.4) * Math.PI) * 90} s={0.95 * popIn(t, ani + 0.3, 0.4)} kind="horn" flip go={1} />}
          {t < they + 9 && (
            <g>
              <Drop t={t} x={kf(t, [[they, 180], [beads + 0.6, 180], [bang, 900], [ani + 0.4, 900], [left - 0.2, 740]])} y={ty + 2 - Math.sin(pr(t, beads + 0.6, bang, lin) * Math.PI) * 190} s={0.98} hero dirt={0.3} feel={t < bang + 0.5 ? 'joy' : t > left - 0.3 ? 'shock' : t > seal && t < ani + 0.3 ? 'shock' : 'joy'} pose={t > bang + 0.4 && t < seal ? 'up' : t > seal ? 'out' : 'point'} lx={0.9} a={t > bang + 0.5 && t < seal ? sn(t, 0.5) * 10 : 0} />
              {t > bang + 0.55 && t < ani + 0.6 && (
                <g transform={`translate(${900 + sn(t, 0.5) * 20} ${ty - 78}) rotate(${sn(t, 0.5, 0.25) * 12})`} fill="none">
                  <path d="M-92 0A92 26 0 0 0 92 0" stroke={CLAY} strokeWidth={24} />
                  <path d="M-92 0A92 26 0 0 0 92 0" stroke="#fff6e4" strokeWidth={15} />
                </g>
              )}
            </g>
          )}
        </Layer>
        <Motes t={t} n={24} o={0.5} />
        <Pop t={t} a={beads + 0.1} b={bang - 0.05} x={960} y={160} s={116} c="#ffb49c">
          beads
        </Pop>
        <Pop t={t} a={bang + 0.05} b={seal - 0.25} x={960} y={160} s={116}>
          bangles
        </Pop>
        <Pop t={t} a={seal} b={left + 0.15} x={960} y={160} s={124} c={GOLD}>
          seals
        </Pop>
      </Iris>
      <Iris id="i7b" x={1330} y={560} p={i2} c="#f7d6a4">
        <Place id="house" v={{...v3, cx: v3.cx + 160}} d={1.15} />
        <rect width={1920} height={1080} fill="#3a1a08" opacity={0.3} />
        <Rays x={760} y={520} c="#ffe48a" o={0.12} a={t * 5} />
        <Layer v={v3}>
          <ellipse cx={740} cy={1010} rx={560} ry={26} fill="#1c0d05" opacity=".4" />
          <g transform={`translate(740 560) rotate(${sn(t, 5) * 0.8}) scale(${mix(0.7, 1, pr(t, left, left + 0.6, back))})`} stroke={CLAY} strokeWidth={9} strokeLinejoin="round">
            <path d="M-500 -330L-474 -372H526L500 -330V440L526 398V-372" fill="#a47c48" />
            <rect x={-500} y={-330} width={1000} height={770} rx={26} fill="url(#pStone)" />
            <rect x={-468} y={-298} width={936} height={706} rx={16} fill="none" stroke="#b58f58" strokeWidth={5} />
            <g transform={`translate(${sn(t, 3) * 4} 0)`}>
              <Relief t={t} kind="horn" x={-46} y={378} s={1.42} look={t > nob ? 1 : 0} />
            </g>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Mark key={i} i={i} x={-375 + i * 150} y={-170 - Math.abs(Math.sin(pr(t, nob + i * 0.17, nob + 0.4 + i * 0.17, lin) * Math.PI)) * 46 + (t > nob + 1.6 ? sn(t, 1.3, i * 0.15) * 10 : 0)} s={1.75} p={pr(t, wr + i * 0.12, wr + 0.4 + i * 0.12)} q={pr(t, nob + i * 0.17, nob + 0.4 + i * 0.17)} />
            ))}
          </g>
          <Kid t={t} id="seal" x={1560} y={1020} gh={820} mood={t > nob ? 'happy' : 'happy2'} lx={-0.8} ly={0.3} a={sn(t, 2.6) * 0.8} />
          {/* the hero tries to read it: this way up, that way up, and gives up */}
          <Drop t={t} x={kf(t, [[wr - 0.2, 60], [wr + 0.5, 330], [nob, 420], [read, 900], [day - 0.2, 980]])} y={1016} s={1.12} hero dirt={0.3} feel={t < nob ? 'proud' : t < read + 0.2 ? 'worry' : t < day - 0.1 ? 'shock' : 'worry'} pose={t < nob ? 'hips' : t > day - 0.2 ? 'shrug' : t < read + 0.2 ? 'brow' : 'up'} go={t < read ? 0.8 : 0} lx={0.6} ly={-1} a={kf(t, [[nob, 0], [nob + 0.4, -24], [read, 24], [read + 0.4, 0]])} />
          {t > nob + 0.9 &&
            [0, 1, 2, 3, 4].map((i) => {
              const p = ((t - nob) * 0.42 + i / 5) % 1;
              return (
                <Txt key={i} x={260 + i * 250 + sn(t, 2, i * 0.3) * 24} y={960 - p * 760} s={56 + i * 9} c={i % 2 ? '#ffd23a' : '#fff6dd'} o={Math.sin(p * Math.PI) * 0.85}>
                  ?
                </Txt>
              );
            })}
        </Layer>
        <Motes t={t} n={30} c="#ffe7b0" o={0.6} />
        <Pop t={t} a={nob - 0.05} x={740} y={98} s={96} c={GOLD}>
          nobody can read it!
        </Pop>
      </Iris>
    </g>
  );
};

/* the river of the dry land, traced from the painting: its two banks when it is full, and what is left of it */
const BANK: [P, P, P, P][] = [
  // full left, full right, thin left, thin right
  [[955, 548], [1000, 556], [972, 560], [988, 563]],
  [[790, 568], [950, 588], [850, 578], [876, 586]],
  [[636, 600], [1010, 612], [690, 600], [752, 608]],
  [[700, 668], [1210, 664], [810, 634], [870, 640]],
  [[836, 732], [1470, 702], [990, 668], [1060, 674]],
  [[500, 806], [1500, 800], [1120, 702], [1190, 712]],
  [[330, 872], [1404, 852], [1150, 734], [1206, 742]],
  [[180, 1000], [1640, 962], [1130, 758], [1170, 764]],
  [[-96, 1150], [2016, 1150], [1090, 778], [1120, 782]],
];
const soft = (p: P[]) => p.slice(1, -1).map((q, i) => `Q${q[0]} ${q[1]} ${i === p.length - 3 ? p[p.length - 1].join(' ') : `${(q[0] + p[i + 2][0]) / 2} ${(q[1] + p[i + 2][1]) / 2}`}`).join('');
const River: React.FC<{t: number; q: number}> = ({t, q}) => {
  const tip = (k: number) => ([0.12, 0.34, 0.7][k - BANK.length + 3] || 0) * pr(q, 0, 0.16), // the end of the shrinking water is a tongue, not a cut
    l = BANK.map(([a, b, c, d], k) => [mix(mix(a[0], c[0], q), mix((a[0] + b[0]) / 2, (c[0] + d[0]) / 2, q), tip(k)), mix(a[1], c[1], q)] as P),
    r = BANK.map(([a, b, c, d], k) => [mix(mix(b[0], d[0], q), mix((a[0] + b[0]) / 2, (c[0] + d[0]) / 2, q), tip(k)), mix(b[1], d[1], q)] as P),
    shape = (L: P[], R: P[]) => {
      const back = [...R].reverse();
      return `M${L[0].join(' ')}${soft([...L, ...back])}Z`; // one line round both banks, so that the end is round
    },
    full = shape(BANK.map((b) => b[0]), BANK.map((b) => b[1])),
    now = shape(l, r);
  return (
    <g>
      <defs>
        <linearGradient id="river" x1="0" x2="0" y1="545" y2="1100" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#d9ddc8" />
          <stop offset=".22" stopColor="#8fc3c6" />
          <stop offset="1" stopColor="#3c8aa3" />
        </linearGradient>
        <clipPath id="riverin">
          <path d={now} />
        </clipPath>
      </defs>
      <path d={full} fill="#6b3f1e" opacity={0.36 * (1 - q)} />
      <path d={now} fill="url(#river)" stroke="#6b4526" strokeWidth={mix(9, 4, q)} strokeLinejoin="round" />
      {/* ripples run down the river, flat as water lies: small far away, long near us */}
      <g clipPath="url(#riverin)" strokeLinecap="round" fill="none">
        {[...Array(70)].map((_, i) => {
          const p = (rnd(i) + t * mix(0.07, 0.03, q)) % 1,
            y = 552 + p * p * 560,
            w = 10 + p * 90;
          return <path key={i} d={`M${mix(480, 1560, rnd(i * 7))} ${y}q${w / 2} ${-3 - p * 7} ${w} 0`} stroke={i % 3 ? '#e9fbff' : '#2c718c'} strokeWidth={1.5 + p * 4} opacity={0.75 * Math.sin(p * Math.PI)} />;
        })}
      </g>
    </g>
  );
};

/* 8  Then, around 1900 BCE, the cities began to empty. The rains had probably grown weaker, a great river was drying up. People moved to small villages. */
const S8: React.FC<T> = ({t}) => {
  const a0 = L(8) - 0.4,
    began = wd(8, 'began'),
    empty = wd(8, 'empty'),
    rains = wd(8, 'The', 2) - 0.12,
    prob = wd(8, 'probably'),
    weak = wd(8, 'weaker'),
    great = wd(8, 'great'),
    dryw = wd(8, 'drying'),
    up = wd(8, 'up'),
    ppl = wd(8, 'People') - 0.1,
    small = wd(8, 'small'),
    vil = wd(8, 'villages');
  const v1 = fly(t, [[a0, 1180, 640, 1.2], [wd(8, 'BCE'), 1020, 660, 1.32], [began, 760, 730, 1.5], [empty, 640, 790, 1.75], [rains + 0.5, 620, 800, 1.85]]),
    i1 = pr(t, rains, rains + 0.5, ei),
    v2 = fly(t, [[rains, 820, 420, 1.35], [prob, 860, 520, 1.12], [great, 960, 600, 1.06], [dryw, 1010, 720, 1.45], [up + 0.2, 1040, 730, 1.6], [ppl + 0.7, 1500, 520, 2.15], [LE(8) + 0.7, 1590, 520, 2.4]]),
    q = kf(t, [[prob, 0], [weak + 0.2, 0.42], [great, 0.5], [up + 0.15, 1]]),
    wring = pr(t, weak - 0.25, weak, eio) * (1 - pr(t, dryw + 0.2, dryw + 0.5));
  // where the leaf boat lies: on the river, and then on dry mud
  const by = mix(905, 806, pr(t, prob, up, eio)),
    bx = mix(820, 1050, pr(t, prob, up, eio)),
    land = Math.exp(-Math.max(0, t - up) * 6) * (t > up ? Math.abs(Math.sin((t - up) * 16)) * 16 : 0);
  const leave: [number, number, number, 'pot' | 'bundle' | 'basket'][] = [[560, 5, 262, 'basket'], [800, 0, 270, 'pot'], [980, 1, 288, 'bundle'], [1440, 4, 284, 'bundle'], [1620, 3, 258, 'basket'], [1780, 2, 290, 'bundle']];
  const go = Math.max(0, t - a0) * 250;
  const roll = (t - empty + 0.55) * 640;
  return (
    <g>
      <Paint />
      {i1 < 1 && (
        <g>
          <Place id="street" v={v1} d={1}>
            <rect x={-96} y={-54} width={2112} height={1188} fill="#4a2f55" opacity={0.26} />
            {leave.map(([x, k, h, item], i) => (
              <Folk key={i} t={t} x={x + go} y={984 + (i % 2) * 14} h={h} k={k} seed={i} item={item} go={1} pace={1.35} lx={0.9} mood="happy" />
            ))}
            <g transform={`translate(${1210 + go} 1000)`}>
              <Beast t={t} x={0} y={0} s={0.86} kind="bull" go={1} feel="calm" />
              <g transform={`translate(-34 ${-152 - Math.abs(Math.sin(t * 8.5)) * 4})`} stroke={CLAY} strokeWidth={5} strokeLinejoin="round">
                <path d="M-62 6Q-70 -58 -8 -62Q62 -60 60 8Q0 26 -62 6Z" fill="#fbe9c8" />
                <path d="M-62 -22Q0 0 60 -22M-6 -62Q14 -20 -4 18" stroke="#d8492f" fill="none" />
                <path d="M-30 -58Q-34 -96 6 -98Q44 -92 40 -56Z" fill="url(#pStraw)" />
              </g>
            </g>
            {/* the hero waves goodbye, and then the street is his alone: his, and a ball of dry grass */}
            <Drop t={t} x={430} y={1012} s={0.86} hero dirt={0.2} feel={t < began + 0.1 ? 'calm' : t < empty - 0.1 ? 'worry' : 'shock'} pose={t < began + 0.2 ? 'wave' : t < empty - 0.1 ? 'brow' : 'shrug'} lx={t < empty - 0.2 ? 1 : cl((roll - 330) / 200, -1, 1)} ly={t < empty - 0.2 ? -0.2 : 0.5} />
            {roll > -200 && (
              <g transform={`translate(${roll} ${986 - Math.abs(Math.sin(roll / 120)) * 34}) rotate(${roll * 0.8})`} fill="none" stroke="#8a6426" strokeWidth={5} strokeLinecap="round">
                <circle r={44} stroke="#5f4418" />
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <ellipse key={i} rx={46} ry={14 + i * 5} transform={`rotate(${i * 31})`} stroke={i % 2 ? '#a9803a' : '#7a5a22'} />
                ))}
              </g>
            )}
          </Place>
          <Motes t={t} n={60} c="#f3d3a4" vx={420} vy={-14} o={0.55 + 0.3 * pr(t, began, empty)} r={4} />
          <Pop t={t} a={wd(8, 'around')} b={empty} x={960} y={165} s={118} c={GOLD}>
            around 1900 BCE
          </Pop>
        </g>
      )}
      <Iris id="i8" x={960} y={560} p={i1} c="#f7d6a4">
        <Place id="dry" v={v2} d={1}>
          <River t={t} q={q} />
          {/* a cloud wrings itself out, for two small drops */}
          <Cloud t={t} x={740 + sn(t, 6) * 14} y={315} s={1.5} full={t < weak - 0.1 ? 1 : 0.2} feel={wring > 0.4 ? 'strain' : t < prob ? 'happy' : 'worry'} />
          {[...Array(44)].map((_, i) => {
            const p = (t * 1.7 + rnd(i)) % 1,
              k = prob - 0.2 + (i / 44) * 0.9,
              left = 1 - pr(t, k, k + 0.25);
            return <path key={i} d={`M${520 + rnd(i * 3) * 440} ${385 + p * 330}l-5 46`} stroke={i % 2 ? '#4aa9cf' : '#dff6ff'} strokeWidth={7} strokeLinecap="round" opacity={left * Math.min(1, Math.sin(p * Math.PI) * 2)} />;
          })}
          {[0, 1].map((i) => {
            const a = weak + 0.05 + i * 0.42,
              p = pr(t, a, a + 0.6, ei);
            return (
              <g key={i}>
                {p > 0 && p < 1 && <Drop t={t} x={800 + i * 80} y={mix(450, 660, p)} s={0.4} tint={4} seed={i + 3} feel="shock" pose="up" sit shade={false} />}
                <Splash t={t} a={a + 0.6} x={800 + i * 80} y={660} r={44} n={7} seed={i} />
              </g>
            );
          })}
          {/* the hero's leaf boat runs out of river */}
          {t < ppl + 0.9 && (
            <g>
              <Leaf x={bx} y={by - land} s={0.66} a={sn(t, 1.3) * 3 * (1 - q) + (t > up ? -4 : 0)} />
              <Drop t={t} x={bx - 4} y={by - 4 - land} s={0.72} hero dirt={0.1} feel={t < prob ? 'joy' : t < up ? 'worry' : 'shock'} pose={t < prob ? 'wave' : t < dryw ? 'brow' : t < up + 0.1 ? 'out' : 'shrug'} lx={t < great ? -0.8 : 0} ly={t < great ? -0.9 : 0.9} shade={false} />
              <Poof t={t} a={up + 0.02} x={bx} y={by} r={90} n={9} c="#e6c08c" />
            </g>
          )}
          {/* the village: people arrive, and the first fire is burning */}
          {t > ppl - 0.2 && (
            <g>
              <Glow x={1668} y={520} r={70} c="#ffd27a" o={0.5 + sn(t, 0.8) * 0.12} />
              <Glow x={1456} y={507} r={34} c="#ffd27a" o={0.7 + sn(t, 0.7) * 0.12} />
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const p = (t * 0.45 + i / 6) % 1;
                return <circle key={i} cx={1765 + p * 46 + sn(t, 2, i * 0.2) * 5} cy={436 - p * 130} r={7 + p * 17} fill="#fff3dc" opacity={0.42 * Math.sin(p * Math.PI)} />;
              })}
              <Folk t={t} x={1730} y={566} h={96} k={3} mood="laugh" lx={-0.9} hands={[[-90, -350 + sn(t, 0.5) * 24], [62, -150]]} />
              <Beast t={t} x={1560} y={572} s={0.3} kind="bull" feel="joy" />
              {([[1500, 1, 104], [1400, 0, 100], [1310, 4, 104]] as const).map(([x, k, h], i) => {
                const X = x + Math.max(0, t - ppl) * 46 - 40;
                return (
                  <g key={i}>
                    {i === 1 && <Drop t={t} x={X} y={574 - h * 1.13} s={0.21} tint={2} hat={1} seed={5} feel="joy" pose="wave" lx={0.6} shade={false} legs={false} />}
                    <Folk t={t} x={X} y={576 + i * 3} h={h} k={k} seed={i} item={i === 1 ? 'pot' : 'bundle'} go={1} pace={1.5} lx={0.8} mood="happy2" />
                  </g>
                );
              })}
              {/* wait for me! */}
              {t > ppl + 0.9 && <Drop t={t} x={1175 + (t - ppl - 0.9) * 95} y={586} s={0.24} hero dirt={0.1} feel="shock" pose="up" go={1} pace={3} lx={1} lean={-0.4} wind={0.8} />}
            </g>
          )}
        </Place>
        <Motes t={t} n={46} c="#ffe7c0" vx={-150} o={0.6} />
        <Pop t={t} a={weak - 0.1} b={great + 0.05} x={1400} y={170} s={108} c="#bdf3ff">
          less rain
        </Pop>
        <Pop t={t} a={dryw - 0.1} b={ppl + 0.25} x={960} y={165} s={112} c="#ffb49c">
          a river dries up
        </Pop>
        <Pop t={t} a={small} x={960} y={165} s={112} c={GOLD}>
          small villages
        </Pop>
        <rect width={1920} height={1080} fill="#ffb35c" opacity={0.1 * pr(t, ppl, vil)} />
      </Iris>
    </g>
  );
};

/* a note of a song that nobody remembers; q > 0.5: it has turned into a question mark */
const Note: React.FC<{x: number; y: number; s: number; o: number; a: number; two?: boolean; q: number}> = ({x, y, s, o, a, two, q}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * Math.max(0.04, Math.abs(Math.cos(q * Math.PI)))} ${s})`} opacity={o}>
      {q > 0.5 ? (
        <Txt x={0} y={24} s={96} c="#fff6dd">
          ?
        </Txt>
      ) : (
        <g stroke={CLAY} strokeWidth={5} fill="#ffe9a8" strokeLinejoin="round">
          <path d={two ? 'M-20 26V-44L44 -56V14H34V-34L-10 -26V26Z' : 'M8 26V-50Q14 -26 40 -20Q44 -2 34 8Q36 -8 18 -12V26Z'} />
          <ellipse cx={two ? -28 : 0} cy={28} rx={19} ry={14} transform={`rotate(-18 ${two ? -28 : 0} 28)`} />
          {two && <ellipse cx={27} cy={16} rx={19} ry={14} transform="rotate(-18 27 16)" />}
        </g>
      )}
    </g>
  );

/* the old drain among the ruins */
const DUCT = 'M262 925Q262 1030 380 1040L1240 1052';

/* 9  So we do not know their songs, or the name of that girl. But we know that she had clean water, and good neighbours. And that is what makes a city. */
const S9: React.FC<T> = ({t}) => {
  const a0 = L(9) - 0.4,
    not = wd(9, 'not'),
    songs = wd(9, 'songs'),
    name = wd(9, 'name'),
    girl = wd(9, 'girl'),
    but = wd(9, 'But'),
    clean = wd(9, 'clean'),
    good = wd(9, 'good'),
    nb = wd(9, 'neighbours.'),
    that = wd(9, 'that', 3),
    makes = wd(9, 'makes'),
    city = wd(9, 'city.'),
    card = LE(9) + 1.15;
  const v1 = fly(t, [[a0, 1420, 560, 1.12], [songs, 1240, 640, 1.42], [girl + 0.2, 1220, 660, 1.62], [but + 0.1, 900, 760, 1.5], [clean, 500, 850, 2.2], [good - 0.1, 560, 840, 1.9], [nb, 760, 780, 1.42], [makes, 800, 760, 1.4]]),
    ghost = pr(t, a0 + 0.2, not, eo) * (1 - pr(t, girl + 0.15, but + 0.25, eio)),
    v2 = fly(t, [[that, 960, 740, 1.75], [city, 960, 680, 1.3], [card, 960, 620, 1.08], [card + 6, 960, 600, 1.04]]);
  const out = pr(t, clean - 0.18, clean + 0.32, lin),
    hx = mix(262, 520, out),
    hy = mix(918, 1040, out) - Math.sin(out * Math.PI) * 74;
  const pal = (i: number) => good - 0.3 + i * 0.2;
  const folk: [number, number, number][] = [[640, 1, 250], [790, 0, 236], [935, 2, 254], [1080, 3, 228], [1225, 5, 234]];
  const host: [number, number, number, number][] = [[330, 3, 262, 0], [520, 1, 288, 1], [710, 5, 268, 0], [1210, 0, 270, 1], [1400, 2, 292, 0], [1590, 4, 284, 1]];
  return (
    <g>
      <Paint />
      {t < makes + 1 && (
        <g>
          <Place id="ruins" v={v1} d={1}>
            {/* she sings, but the song does not reach us */}
            <g opacity={0.62 * ghost}>
              <Glow x={1240} y={760} r={260} c="#fff0b8" o={0.6} />
              <Kid t={t} id="carry" x={mix(1200, 1290, pr(t, a0, but, lin))} y={930 - Math.abs(sn(t, 0.8)) * 7} gh={330} mood={sn(t, 0.55) > 0 ? 'laugh' : 'happy2'} lx={-0.4} a={sn(t, 1.4) * 4} />
              <Folk t={t} x={1020} y={912} h={286} k={1} mood="laugh" lx={0.8} hands={[[-20 - Math.abs(sn(t, 0.35)) * 40, -230], [20 + Math.abs(sn(t, 0.35)) * 40, -230]]} />
              <Folk t={t} x={1465} y={912} h={270} k={0} mood="laugh" lx={-0.8} hands={[[-90, -340 + sn(t, 0.7) * 24], [90, -340 - sn(t, 0.7) * 24]]} />
            </g>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const a = a0 + 0.35 + i * 0.27,
                p = (t - a) / 2.4;
              return p <= 0 || p >= 1 ? null : <Note key={i} x={1245 + (i % 2 ? 1 : -1) * (70 + (60 + rnd(i * 3) * 190) * p) + sn(t, 1.4, i * 0.2) * 20} y={690 - p * 330} s={0.75 + rnd(i) * 0.4} a={sn(t, 1.2, i * 0.3) * 14} two={i % 2 === 0} q={pr(t, songs + i * 0.07, songs + 0.35 + i * 0.07)} o={Math.min(1, p * 6, (1 - p) * 4) * (1 - pr(t, girl + 0.2, but + 0.2))} />;
            })}
            <Sparks t={t} n={t > girl && t < but + 0.5 ? 14 : 0} x={1090} y={620} w={320} h={300} r={16} />
            {/* the drain is still there, and still knows its work */}
            <g strokeLinejoin="round">
              <path d="M196 1030V884A66 66 0 0 1 328 884V1030Z" fill="#8f4322" stroke={CLAY} strokeWidth={6} />
              {[...Array(9)].map((_, i) => {
                const g = Math.PI * (1 + i / 8);
                return <path key={i} d={`M${262 + Math.cos(g) * 46} ${886 + Math.sin(g) * 46}L${262 + Math.cos(g) * 76} ${886 + Math.sin(g) * 76}`} stroke="#f2b68a" strokeWidth={17} />;
              })}
              <path d="M218 1010V888A44 44 0 0 1 306 888V1010Z" fill="#2c1409" stroke={CLAY} strokeWidth={5} />
              <g fill="none" strokeLinecap="butt">
                {([[118, CLAY, ''], [106, '#a4512c', ''], [106, '#dd9460', '46 5'], [66, CLAY, ''], [56, '#4a2413', '']] as const).map(([w, c, d], i) => (
                  <path key={i} d={DUCT} stroke={c} strokeWidth={w} strokeDasharray={d || undefined} />
                ))}
                {t > but && (
                  <g>
                    <path d={DUCT} stroke="#3aa6cf" strokeWidth={50} pathLength={1} strokeDasharray={`${pr(t, but + 0.45, clean + 0.1, lin)} 1.2`} />
                    <path d={DUCT} stroke="#9fe2f5" strokeWidth={26} pathLength={1} strokeDasharray={`${pr(t, but + 0.45, clean + 0.1, lin)} 1.2`} />
                    {[-13, 2, 15].map((d, i) => (
                      <path key={d} d={DUCT} transform={`translate(${-d * 0.8} ${d})`} stroke={i === 1 ? '#2c86ad' : '#f2fdff'} strokeWidth={3.5} strokeDasharray={`${18 + i * 14} ${64 + i * 40}`} strokeDashoffset={-t * (240 + i * 45) + i * 40} strokeLinecap="round" opacity={0.85 * pr(t, clean, clean + 0.2)} />
                    ))}
                  </g>
                )}
              </g>
              <rect x={221} y={880} width={82} height={46} fill="#2c1409" />
              {/* where the old brickwork has broken off, the water makes a small pool */}
              <ellipse cx={1290} cy={1062} rx={150} ry={34} fill="#6b4526" opacity=".45" />
              <ellipse cx={1290} cy={1060} rx={132 * pr(t, clean, good, eo)} ry={27 * pr(t, clean, good, eo)} fill="#5fbbd6" stroke="#eafcff" strokeWidth={4} />
              <Brick x={1262} y={1012} w={112} a={14} seed={3} />
              <Brick x={1366} y={1040} w={104} a={-22} seed={8} />
              <Brick x={1300} y={1098} w={118} a={6} seed={5} />
              {[...Array(14)].map((_, i) => (
                <path key={i} d={`M${1196 + i * 20} 1150Q${1200 + i * 20} ${1060 - rnd(i) * 20} ${1206 + i * 20 + sn(t, 2.2, i * 0.07) * 9 + (rnd(i * 3) - 0.5) * 26} ${1036 - rnd(i * 5) * 34}Q${1212 + i * 20} 1070 ${1210 + i * 20} 1150Z`} fill={i % 2 ? '#a98a3a' : '#7c6a2a'} />
              ))}
            </g>
            {/* golden memories of the neighbours */}
            {folk.map(([x, k, h], i) => {
              const p = pr(t, nb - 0.35 + i * 0.12, nb + 0.1 + i * 0.12, eo);
              return p <= 0 ? null : (
                <g key={i} opacity={0.78 * p}>
                  <Glow x={x} y={850} r={150} c="#ffe08a" o={0.5} />
                  <Folk t={t} x={x} y={968 - Math.abs(sn(t, 0.8, i * 0.2)) * 8} h={h} k={k} mood="laugh" lx={-0.6} ly={0.5} hands={i % 2 ? [[-62, -150], [92, -346 + sn(t, 0.5) * 22]] : [[-92, -346 + sn(t, 0.5) * 22], [62, -150]]} />
                </g>
              );
            })}
            {[0, 1, 2, 3, 4].map((i) => {
              const p = pr(t, pal(i), pal(i) + 0.45, lin);
              return p <= 0 ? null : <Drop key={i} t={t} x={mix(262, 640 + i * 104, p)} y={mix(930, 1048, p) - Math.sin(p * Math.PI) * (110 + i * 14)} s={mix(0.25, 0.5, p)} tint={1 + (i % 3)} hat={[2, 4, 1, 5, 3][i]} seed={i + 11} feel="joy" pose={i % 2 ? 'wave' : 'up'} a={(1 - p) * -40} />;
            })}
            <Splash t={t} a={clean + 0.3} x={520} y={1040} r={80} n={12} seed={4} />
            {t > clean - 0.18 && <Drop t={t} x={hx} y={hy} s={mix(0.25, 0.66, out)} hero dirt={0} feel="joy" pose={out < 1 || t > good ? 'up' : 'hips'} lx={0.5} a={(1 - out) * -50} />}
            <Sparks t={t} n={t > clean + 0.25 ? 9 : 0} x={440} y={820} w={170} h={170} r={17} />
          </Place>
          <Motes t={t} n={50} c="#ffe3b0" vx={-120} o={0.7} />
          <Pop t={t} a={not} b={name - 0.1} x={960} y={150} s={112} c="#fff6dd">
            their songs?
          </Pop>
          <Pop t={t} a={name} b={but} x={960} y={150} s={112} c="#fff6dd">
            her name?
          </Pop>
          <Pop t={t} a={clean} b={that - 0.1} x={960} y={150} s={116} c="#bdf3ff">
            clean water
          </Pop>
          <Pop t={t} a={nb - 0.1} b={that - 0.05} x={960} y={280} s={96} c={GOLD}>
            good neighbours
          </Pop>
        </g>
      )}
      {t > that - 0.4 && (
        <BrickWipe t={t} a={that - 0.35} b={makes - 0.05} c={makes} id="w9">
          <Place id="street" v={v2} d={1}>
            <rect x={-96} y={-54} width={2112} height={1188} fill="#ffb84a" opacity={0.16} />
            <Wave t={t} y={1040} h={26} x0={-96} x1={2016} v={320} amp={3} len={120} o={0.95} />
            {host.map(([x, k, h, w], i) => (
              <Folk key={i} t={t} x={x} y={982 - Math.abs(sn(t, 0.8, i * 0.17)) * 12} h={h} k={k} seed={i} mood="laugh" lx={x < 900 ? 0.7 : -0.7} hands={w ? [[-62, -150], [94, -346 + sn(t, 0.5, i * 0.2) * 22]] : [[-94, -346 + sn(t, 0.5, i * 0.2) * 22], [62, -150]]} />
            ))}
            <Kid t={t} id="wave" x={960} y={992} gh={300} mood="laugh" a={sn(t, 0.9) * 2.4} />
            <Drop t={t} x={1090} y={1006} s={0.62} hero dirt={0} feel="joy" pose="wave" lx={-0.3} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const X = ((i * 262 + t * 95) % 2100) - 90;
              return <Drop key={i} t={t} x={X} y={1066 + sn(t, 1.1, i * 0.2) * 4} s={0.36} tint={1 + (i % 3)} hat={(i * 2 + 1) % 7} seed={i} feel="joy" pose={i % 2 ? 'wave' : 'up'} shade={false} />;
            })}
            <Wave t={t} y={1058} h={34} x0={-96} x1={2016} v={420} amp={3} len={90} o={0.7} ph={2} />
          </Place>
          <Confetti t={t} a={city} x={960} y={420} n={80} v={1500} life={2.4} />
          <Pop t={t} a={city - 0.05} b={card} x={960} y={175} s={170} c={GOLD}>
            a city
          </Pop>
        </BrickWipe>
      )}
      <Recap
        t={t}
        a={card}
        rows={['Harappan cities were planned: straight, wide streets.', 'House drains joined bigger drains below the street.', 'Drains work only when neighbours work together.', 'Wells and reservoirs kept clean water ready.', 'Nobody can read their writing yet.']}
      />
      {/* the drops sit on the card and walk along below it */}
      {t > card && (
        <g opacity={pr(t, card + 0.2, card + 0.5)}>
          <Drop t={t} x={1500} y={140 - 400 * (1 - pr(t, card + 0.3, card + 0.8, back))} s={0.62} hero feel="joy" pose="wave" lx={-0.6} ly={0.5} sit shade={false} />
          <Drop t={t} x={420} y={140 - 400 * (1 - pr(t, card + 0.5, card + 1, back))} s={0.56} tint={2} hat={1} seed={5} feel="joy" pose="up" lx={0.6} sit shade={false} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Drop key={i} t={t} x={-120 - i * 190 + (t - card) * 330} y={1058} s={0.42} tint={1 + (i % 3)} hat={[2, 4, 6, 1, 5, 3][i]} seed={i + 30} feel={i % 2 ? 'joy' : 'calm'} go={1} lx={1} shade={false} />
          ))}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#dff3fb', 960, 300]},
  {C: S3, k: 'dis'},
  {C: S4, from: ['#f7d6a4', 960, 520]},
  {C: S5, from: ['#8fdcf0', 960, 600]},
  {C: S6, from: ['#8fdcf0', 960, 640]},
  {C: S7, from: ['#ffd23a', 960, 720]},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#ffc98a', 1500, 520]},
];
