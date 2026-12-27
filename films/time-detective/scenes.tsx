// "Who Lost This Toy 4,000 Years Ago?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Motes, Pic, Place, Point, Poof, Pop, Rays, Recap, Roll, Sparks, Txt, back, cl, ei, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Book, Brush, Bubble, Butterfly, Carrot, Cart, Crate, Dee, Digger, Dome, EDGES, Fire, Grain, Grains, Hearth, INKY, Iris, Jar, Lens, Letter, Mango, Nani, OldCoin, Paint, Panel, Reach, Shade, Shards, Smoke, Sock, Squat, Squeak, Stand, Strata, ToyCar, Twine, adult, clothX, clothY, hand, kid, knob, lin, lim, on, pj, popIn} from './cast';

type T = {t: number};
const WIDE: View = {cx: 960, cy: 540, z: 1.02};
/** things drawn in the pixels of a painting, shown through the same camera */
const At: React.FC<{v: View; children: any}> = ({v, children}) => {
  const f = lim(v);
  return <g transform={`translate(960 540) scale(${f.z}) translate(${-f.cx} ${-f.cy})`}>{children}</g>;
};
/** a painted place with things standing in it */
const In: React.FC<{id: string; v: View; op?: number; children?: any}> = ({id, v, op, children}) => (
  <Place id={id} v={v} d={1} op={op}>
    {children}
  </Place>
);
/** a white card with a big number or a word on it */
const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; bg?: string; r?: number; w?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 72, c = '#22406a', bg = '#ffffff', r = 0, w, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, ei)),
    W = w ?? [...children].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.95 : /[iIl.,:!' ]/.test(ch) ? 0.36 : /[A-Z0-9]/.test(ch) ? 0.72 : 0.62), 0) * s + s * 1.1;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 3}) rotate(${r + sn(t, 4.3) * 0.5}) scale(${p})`}>
      <rect x={-W / 2 + 6} y={-s * 0.86 + 10} width={W} height={s * 1.72} rx={s * 0.42} fill="#5a3a6a" opacity=".18" />
      <rect x={-W / 2} y={-s * 0.86} width={W} height={s * 1.72} rx={s * 0.42} fill={bg} stroke={INKY} strokeWidth={6} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
const comma = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ',');
/** dust thrown up by a brush */
const Flick: React.FC<{t: number; x: number; y: number; s?: number; n?: number; dir?: number}> = ({t, x, y, s = 1, n = 9, dir = 1}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * 1.5 + rnd(i * 3.1)) % 1,
        r = rnd(i * 7 + Math.floor(t * 1.5 + rnd(i * 3.1)));
      return <circle key={i} cx={x + dir * (20 + q * (70 + 90 * r)) * s} cy={y - Math.sin(q * Math.PI) * (30 + 60 * r) * s} r={(4 + 6 * r) * s * (1 - q * 0.5)} fill={i % 2 ? '#fff0cf' : '#e9c890'} stroke={INKY} strokeWidth={1.6 * s} opacity={1 - q} />;
    })}
  </g>
);

/* 0  About four thousand years ago, a child lost a toy ... And yet, we are almost sure. How? */
const JARX = 905,
  JARY = 1012;
const S0: React.FC<T> = ({t}) => {
  const cut = wd(0, 'ago,') - 0.1,
    slip = wd(0, 'lost') - 0.1,
    toy = wd(0, 'toy.'),
    nobody = wd(0, 'Nobody'),
    dinner = wd(0, 'Nobody', 2) - 0.25,
    earth = wd(0, 'And') - 0.45,
    sure = wd(0, 'sure.'),
    how = wd(0, 'How?');
  // close to the ground: the small cart and two big feet
  const near = t < cut,
    va = fly(t, [[-0.4, 640, 790, 1.55], [cut + 0.2, 900, 800, 1.55]]),
    cx0 = -80 + (t + 0.2) * 420;
  // the whole yard
  const v = knock(fly(t, [[cut, 860, 760, 1.42], [slip, 900, 760, 1.36], [toy + 0.3, 1010, 740, 1.3], [nobody + 0.3, 960, 720, 1.24], [dinner, 760, 740, 1.3], [dinner + 0.9, 700, 740, 1.32], [earth, 900, 600, 1.05], [earth + 0.5, 960, 540, 1.02]]), t, earth + 0.2, 12);
  const walk = pr(t, cut, slip + 0.05, lin),
    kidX = kf(t, [[cut, 690], [slip, 960], [toy - 0.1, 1240], [nobody + 0.1, 1240], [nobody + 0.55, 1100], [nobody + 0.95, 1100], [nobody + 1.35, 660], [dinner, 640], [dinner + 0.75, 540]], lin),
    kidY = kf(t, [[cut, 985], [toy, 985], [dinner, 985], [dinner + 0.75, 872]], lin),
    kidS = kf(t, [[dinner, 1.12], [dinner + 0.75, 0.56]], lin),
    going = on(t, cut, toy - 0.1) || on(t, nobody + 0.1, nobody + 0.55) || on(t, nobody + 0.95, nobody + 1.35) || on(t, dinner, dinner + 0.75),
    left = on(t, nobody + 0.1, dinner + 0.8);
  const gone = pr(t, dinner + 0.7, dinner + 0.9, lin),
    bfx = kidX + 120 + (t > slip ? (t - slip) * 240 : 0),
    cartX = t < slip ? mix(498, 768, walk) : 768 + 62 * eo(cl((t - slip) / 0.9)),
    waveHop = on(t, nobody, dinner + 0.6) ? Math.abs(sn(t, 0.62)) * 46 : 0;
  const fall = (i: number) => {
    const a = earth + 0.1 + (7 - i) * 0.12,
      q = cl((t - a) / 0.3);
    return t < a ? null : (1 - ei(q)) * -760 - Math.sin(cl((t - a - 0.3) / 0.2) * Math.PI) * 9;
  };
  const paint = pr(t, earth + 1.25, earth + 1.55),
    [bx, by] = pj(v, cartX, JARY - 6),
    down = pr(t, earth, earth + 0.4),
    ve = fly(t, [[earth + 1.2, 960, 540, 1.02], [sure - 0.2, 940, 640, 1.12], [how + 0.1, 900, 840, 1.55], [how + 0.9, 900, 850, 1.58]]),
    [ex, ey] = pj(ve, 905, 936);
  const years = Math.round(4000 * pr(t, earth + 0.1, sure, lin));
  return (
    <g>
      <Paint />
      {near && (
        <g>
          <In id="village" v={va} />
          <Motes t={t} n={24} c="#fff3c8" o={0.8} />
          <rect y={905} width={1920} height={175} fill="#f6dcae" opacity=".55" />
          <Shade t={t} x={cx0 + 800} y={962} s={4.7} st={kid.walk(t * 1.25, 1)} thin={0.42} />
          <Twine a={knob(cx0, 968, 1.75)} b={[cx0 + 590, 330]} sag={34} w={8} />
          <Cart t={t} x={cx0} y={968} s={1.75} roll={cx0} feel="happy" lx={0.9} ly={-0.5} hop={Math.max(0, Math.sin(t * 9)) * 5} />
          <Squeak t={t} a={0.35} x={cx0 - 30} y={720} s={1.9} n={3} every={0.52} />
          {[0, 1, 2, 3, 4].map((i) => {
            const q = (t * 1.3 + i / 5) % 1;
            return <circle key={i} cx={cx0 - 200 - q * 160} cy={960 - q * 50} r={14 + q * 26} fill="#fff6e0" opacity={0.7 * (1 - q)} />;
          })}
        </g>
      )}
      {!near && paint < 1 && (
        <g>
          <In id="village" v={v}>
            <Smoke t={t} x={1500} y={390} s={1.1} />
            {/* the warm door, and somebody with dinner */}
            <g opacity={pr(t, dinner - 0.35, dinner - 0.1) * (1 - pr(t, earth - 0.05, earth + 0.2))}>
              <path d="M510 650L582 652V858L513 862Z" fill="#ffe6a0" />
              <Glow x={546} y={770} r={230} c="#ffd98a" o={0.8} />
              <clipPath id="door">
                <path d="M480 560H620V870H480Z" />
              </clipPath>
              <g clipPath="url(#door)">
                <Shade t={t} x={562} y={866} s={0.42} big hair="bun" st={adult.stand(t)} shade={0} o={1 - pr(t, dinner + 0.25, dinner + 0.5)} thin={1.6} />
              </g>
              <g transform={`translate(600 700) scale(${popIn(t, dinner - 0.1)})`}>
                <Bubble x={90} y={-70} w={170} h={110} tx={-14} ty={4}>
                  <path d="M-46 -8H46Q40 34 0 34Q-40 34 -46 -8Z" fill="#e08a5c" stroke={INKY} strokeWidth={5} />
                  <path d={`M-20 -18q-10 -12 0 -22M4 -18q-10 -12 0 -22M26 -18q-10 -12 0 -22`} stroke="#c9a68a" strokeWidth={5} fill="none" strokeLinecap="round" />
                </Bubble>
              </g>
            </g>
            <Cart t={t} x={cartX} y={JARY - 10} s={0.27} roll={cartX * 3.7} feel={t > dinner + 0.5 ? 'sad' : t > slip ? 'happy' : 'calm'} lx={left ? -0.8 : 0.8} hop={waveHop} />
            <Jar x={JARX} y={JARY} s={0.98} />
            {t < slip && <Twine a={knob(cartX, JARY - 10, 0.27)} b={[kidX - 72, 985 - 140]} sag={16} w={4} />}
            {gone < 1 && (
              <Shade
                t={t}
                x={kidX}
                y={kidY - (on(t, toy - 0.05, toy + 0.3) ? Math.sin(((t - toy + 0.05) / 0.35) * Math.PI) * 46 : 0)}
                s={kidS}
                flip={left && !on(t, nobody + 0.55, nobody + 0.95)}
                o={1 - gone}
                st={going ? kid.walk(t * 2.1, t < slip ? 1 : 0) : t < nobody ? kid.shrug(t) : kid.look(t, 1)}
                q={on(t, toy - 0.05, nobody) ? '!' : '?'}
              />
            )}
            {t > cut + 0.2 && t < nobody && <Butterfly t={t} x={bfx} y={680 + sn(t, 0.9) * 46 - Math.max(0, t - slip) * 110} s={0.95} />}
            <Sparks t={t} n={waveHop ? 6 : 0} x={cartX - 80} y={JARY - 130} w={110} h={90} r={16} />
            {on(t, nobody, dinner + 0.6) && <Squeak t={t} a={nobody + 0.1} x={cartX - 56} y={JARY - 74} s={0.85} n={4} every={0.42} />}
          </In>
          <Motes t={t} n={24} c="#fff3c8" o={0.7} />
        </g>
      )}
      {t > earth && (
        <g>
          <rect y={mix(1100, 940, down)} width={1920} height={260} fill="#fdeecb" stroke={INKY} strokeWidth={4} />
          <Strata t={t} m={1} vb={v} vl={t < earth + 1.2 ? WIDE : ve} fall={fall} />
          {paint > 0 && <In id="layers" v={ve} op={paint} />}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Poof key={i} t={t} a={earth + 0.38 + (7 - i) * 0.12} x={300 + rnd(i) * 1300} y={EDGES[i] + 20} r={150} n={9} c="#fff3d8" seed={i} />
          ))}
          {/* the toy, asleep in the lowest layer */}
          <Cart t={t} x={mix(bx, ex, pr(t, earth + 0.2, earth + 0.8))} y={mix(by, ey, pr(t, earth, earth + 0.5))} s={0.28 * (t < earth + 0.8 ? 1.05 : lim(ve).z * 1.05)} feel={t > how ? 'shy' : 'sleep'} shade={0} />
          {t < how - 0.1 &&
            t > earth + 0.9 &&
            [0, 1].map((i) => {
              const q = (t * 0.7 + i * 0.5) % 1;
              return (
                <Txt key={i} x={ex + 50 + q * 40} y={ey - 60 - q * 60} s={26 + q * 22} c="#6a5590" o={Math.sin(q * Math.PI)}>
                  z
                </Txt>
              );
            })}
        </g>
      )}
      {on(t, earth + 0.2, how - 0.05) && (
        <Card t={t} a={earth + 0.2} b={how - 0.05} x={960} y={330} s={96} w={860}>
          {`${comma(years)} years`}
        </Card>
      )}
      <Pop t={t} a={how} x={960} y={330} s={210} c={GOLD} r={-3}>
        HOW?
      </Pop>
    </g>
  );
};

/* 1  A history book? But for most of the human past, there were no books. So somebody has to dig. With a very small brush. */
const BOOKS = ['#e2705c', '#5fa8c8', '#f2b84a', '#8a78c4', '#77b05e', '#f0906a', '#4c8fa8'],
  OLDER = ['#b98a5e', '#a5714c', '#c9a36c', '#8f6a58'];
const Shelf: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  // x = how far we have walked into the past; the shelf runs on to the left
  const items: any[] = [];
  const first = Math.floor((x - 200) / 46),
    row = y > 500 ? 1 : 0;
  for (let i = first; i < first + 52; i++) {
    const X = 1920 - (i * 46 - x),
      age = i * 46,
      r = rnd(i * 3.3 + row * 17);
    if (age < 0) continue;
    if (age < 2500) {
      const old = age > 1250 ? 1 : 0,
        h = 150 + r * 80,
        lean = r > 0.86 ? -9 : 0;
      items.push(
        <g key={i} transform={`translate(${X} ${y}) rotate(${lean})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
          <rect x={-22} y={-h} width={42} height={h} rx={5} fill={old ? OLDER[i % 4] : BOOKS[(i + row * 3) % 7]} />
          <path d={`M-22 ${-h + 26}H20M-22 ${-h + 38}H20M-22 -26H20`} stroke="#fff3d0" strokeWidth={4} opacity=".8" />
        </g>,
      );
    } else if (age < 3500 && i % 3 === 0) {
      items.push(
        <g key={i} transform={`translate(${X} ${y})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
          {row ? (
            <g>
              <path d="M-54 0L-48 -92Q0 -102 50 -92L56 0Z" fill="#e0a070" />
              <path d="M-34 -74l12 8M-12 -76l10 10M12 -76l12 8M-36 -50l12 6M-10 -50l12 8M14 -52l12 8M-34 -26l12 6M-8 -26l12 6M16 -28l12 8" strokeWidth={5} opacity=".6" />
            </g>
          ) : (
            [[-34, -22], [34, -22], [0, -62]].map(([a, b], k) => (
              <g key={k}>
                <circle cx={a} cy={b} r={24} fill="#fdf0cf" />
                <path d={`M${a - 9} ${b}a9 9 0 1 1 9 9a14 14 0 0 1 -14 -14`} fill="none" strokeWidth={3} />
              </g>
            ))
          )}
        </g>,
      );
    }
  }
  return (
    <g>
      {items}
      {/* nothing at all: a web, a spider, one ball of dust */}
      {[4300, 5600, 6900, 8200, 9500].map((q, k) => {
        const X = 1920 - (q + row * 520 - x);
        if (X < -200 || X > 2200) return null;
        return k % 2 === row ? (
          <g key={q} transform={`translate(${X} ${y - 252})`} stroke="#b9a7a0" strokeWidth={4} fill="none">
            <path d="M0 0L120 100M0 0L150 40M0 0L46 140M96 80Q74 96 34 104M66 54Q52 70 22 70M116 32Q120 62 96 80" />
            <path d={`M130 0V${96 + sn(t, 1.7) * 26}`} strokeWidth={3} />
            <g transform={`translate(130 ${112 + sn(t, 1.7) * 26})`} stroke={INKY}>
              <path d="M-26 -14L-12 0M26 -14L12 0M-28 8L-12 6M28 8L12 6" strokeWidth={4} />
              <circle r={17} fill="#a493c8" strokeWidth={4} />
              <circle cx={-6} cy={-2} r={5} fill="#fff" strokeWidth={2} />
              <circle cx={7} cy={-2} r={5} fill="#fff" strokeWidth={2} />
            </g>
          </g>
        ) : (
          <g key={q} transform={`translate(${X + sn(t, 3) * 60} ${y - 26}) rotate(${sn(t, 3) * 120})`}>
            <circle r={26} fill="#eee6f2" stroke="#b9a9c8" strokeWidth={4} />
            <path d="M-12 -8q10 -12 20 0M-14 6q14 12 26 -2" stroke="#b9a9c8" strokeWidth={3.6} fill="none" />
          </g>
        );
      })}
      <rect x={-20} y={y} width={1960} height={30} fill="url(#lWood)" stroke={INKY} strokeWidth={5} />
    </g>
  );
};
const S1: React.FC<T> = ({t}) => {
  const drop = L(1) - 0.1,
    open = wd(1, 'book?') + 0.1,
    but = wd(1, 'But') - 0.25,
    none = wd(1, 'no') - 0.1,
    out = wd(1, 'So') - 0.2,
    dig = wd(1, 'dig.'),
    brush = wd(1, 'very') - 0.15;
  const land = pr(t, drop, drop + 0.28, ei),
    v = knock(fly(t, [[drop - 0.3, 960, 620, 1.12], [open, 940, 660, 1.2], [but, 930, 700, 1.4]]), t, drop + 0.28, 26);
  const w1 = pr(t, but, but + 0.45),
    walked = kf(t, [[but, 0], [but + 0.5, 700], [none - 0.6, 5000], [none + 0.1, 5750], [out + 0.5, 5900]], (x) => x * x * (3 - 2 * x) * 0.5 + x * 0.5),
    walking = 1 - pr(t, none - 0.1, none + 0.15);
  const w2 = pr(t, out, out + 0.5),
    dx = kf(t, [[out + 0.1, 300], [dig + 0.35, 1130]], lin),
    stop = t > dig + 0.4,
    vd = fly(t, [[out, 760, 500, 1.26], [dig - 0.2, 900, 500, 1.2], [brush, 1080, 620, 1.36], [brush + 0.55, 1200, 740, 1.56], [LE(1) + 0.6, 1130, 720, 1.44]]),
    sad = pr(t, brush + 0.45, brush + 0.9);
  const [hx, hy] = hand('found', 1130, 1160, 800, 520, 392);
  return (
    <g>
      <Paint />
      {w1 < 1 && (
        <In id="archive" v={v}>
          <clipPath id="tb">
            <rect x={-100} y={-100} width={2200} height={1072} />
          </clipPath>
          <g clipPath="url(#tb)">
            <Dee t={t} id={t > open ? 'think' : 'compare'} since={open} x={1330} y={1330} gh={960} mood={t > open + 0.5 ? 'sly' : 'shock'} lx={-0.9} ly={0.5} shade={0} />
          </g>
          <Poof t={t} a={drop + 0.27} x={820} y={1040} r={330} n={16} c="#fff6e0" />
          <Book t={t} x={820} y={1050 - (1 - land) * 1000} s={1.02} open={pr(t, open, open + 0.4)} />
        </In>
      )}
      {w1 > 0 && w2 < 1 && (
        <Iris id="i1a" x={820} y={680} p={w1} c="#ffe9b8">
          {/* the library ends; before it there is only open country */}
          {walked < 4300 && <Roll id="archive" x={-walked * 0.32} v={{cx: 960, cy: 520, z: 1.1}} d={1} />}
          {walked < 4300 && <rect width={1920} height={1080} fill="#fff7e6" opacity=".3" />}
          {walked > 3100 && <Roll id="timeroad" x={-walked * 0.2} v={{cx: 960, cy: 500, z: 1.14}} d={1} op={cl((walked - 3100) / 1100)} />}
          <Shelf t={t} x={walked} y={330} />
          <Shelf t={t} x={walked} y={680} />
          {[
            [2650, 'first writing'],
            [7180, 'no books'],
          ].map(([q, s], i) => {
            const X = 1920 - ((q as number) - walked);
            return X < -300 || X > 2300 ? null : (
              <g key={i} transform={`translate(${X + (i ? 0 : -150)} ${i ? 430 : 150})`}>
                <path d={i ? 'M-110 -72V-34M110 -72V-34' : 'M-110 40V180M110 40V180'} stroke={INKY} strokeWidth={i ? 5 : 9} />
                <rect x={-190} y={-40} width={380} height={92} rx={16} fill={i ? '#fff' : '#ffe9a8'} stroke={INKY} strokeWidth={6} />
                <Txt x={0} y={24} s={46} c="#3a2a4a">
                  {s}
                </Txt>
              </g>
            );
          })}
          {[...Array(9)].map((_, i) => (
            <ellipse key={i} cx={((((i * 260 + walked * 1.0) % 2340) + 2340) % 2340) - 200} cy={1030 + (i % 3) * 18} rx={26 + (i % 4) * 8} ry={8} fill="#e2c491" opacity=".8" />
          ))}
          <Dee t={t} id={walking > 0.2 ? 'walk' : 'think'} since={none + 0.05} x={1120} y={1050} gh={690} flip={walking > 0.2} go={walking} mood={walking > 0.2 ? 'calm' : 'worry'} lx={walking > 0.2 ? 0 : sn(t, 1.1)} ly={-0.4} />
          {walking > 0.5 &&
            t > but + 0.4 &&
            [...Array(7)].map((_, i) => {
              const q = (t * 1.5 + rnd(i * 3)) % 1;
              return <rect key={i} x={-300 + q * 2500} y={180 + rnd(i * 7) * 620} width={240} height={7} rx={3} fill="#fff" opacity={0.7 * Math.sin(q * Math.PI)} />;
            })}
        </Iris>
      )}
      {w2 > 0 && (
        <Iris id="i1b" x={1120} y={600} p={w2}>
          <In id="dig" v={vd}>
            <Digger t={t} x={700} y={790} s={0.82} sad={sad} lx={cl((dx - 700) / 300, -1, 1)} />
            {!stop && <Dee t={t} id="walk" x={dx} y={1160} gh={800} go={1} mood="happy2" shade={0} />}
            {stop && (
              <Dee t={t} id="found" x={1130} y={1160} gh={800} shade={0} since={dig + 0.4} mood={t > brush + 0.4 ? 'happy2' : 'calm'} lx={0.4} ly={0.6}>
                <Glow x={525} y={330} r={210} c="#ffe08a" o={pr(t, brush, brush + 0.3) * 0.9} />
                <Brush x={525} y={372 - pr(t, brush, brush + 0.4, back) * 40} s={1.25 * popIn(t, dig + 0.65)} a={74 + sn(t, 1.6) * 8} />
              </Dee>
            )}
            <Sparks t={t} n={stop && t > brush ? 6 : 0} x={hx - 90} y={hy - 90} w={180} h={110} r={20} />
          </In>
          <Motes t={t} n={26} c="#fff6d8" o={0.8} />
          <Pop t={t} a={dig} b={brush - 0.05} x={1440} y={230} s={150} c={GOLD} r={-3}>
            DIG!
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 2  She is an archaeologist. She studies the past through things people left behind. She digs slowly, because the ground is like that chair in your bedroom. */
const S2: React.FC<T> = ({t}) => {
  const word = wd(2, 'archaeologist.') - 0.1,
    past = wd(2, 'studies') - 0.15,
    left = wd(2, 'left') - 0.1,
    back2 = wd(2, 'behind.'),
    digs = wd(2, 'She', 3) - 0.3,
    ground = wd(2, 'ground') - 0.2,
    like = wd(2, 'like') - 0.15,
    chair = wd(2, 'chair'),
    bed = wd(2, 'bedroom.') - 0.35;
  const br = Math.sin(t * 11),
    v1 = fly(t, [[L(2) - 0.4, 860, 800, 1.6], [word, 880, 740, 1.36], [past, 930, 700, 1.16]]);
  // things people left behind
  const w1 = pr(t, past, past + 0.5),
    toDig = pr(t, back2 - 0.15, back2 + 0.45),
    v2 = fly(t, [[past, 900, 770, 1.34], [left, 960, 780, 1.4], [back2 + 0.4, 960, 830, 1.5], [digs + 0.4, 960, 840, 1.55]]),
    go = pr(t, left, back2 + 0.35, ei),
    show = (i: number) => popIn(t, past + 0.1 + i * 0.14),
    who = (i: number) => pr(t, past + 0.05 + i * 0.14, past + 0.35 + i * 0.14);
  const hopUp = (i: number) => Math.sin(cl((t - wd(2, 'things') - i * 0.1) / 0.36) * Math.PI) * 46;
  // slowly
  const w2 = pr(t, digs, digs + 0.45),
    v3 = fly(t, [[digs, 900, 470, 1.06], [ground, 900, 520, 1.16]]),
    day = (t - digs) * 0.95;
  // the ground becomes the chair
  const w3 = pr(t, ground, ground + 0.45),
    m = 1 - pr(t, like, chair + 0.25, lin),
    vb = fly(t, [[ground, 1452, 610, 1.4], [chair, 1452, 610, 1.4], [L(3) - 0.32, 1330, 640, 1.42]]);
  return (
    <g>
      <Paint />
      {w1 < 1 && (
        <In id="dig" v={v1}>
          <Digger t={t} x={330} y={700} s={0.42} sad={1} lx={0.9} />
          <Dee t={t} id="brush" x={800} y={925} gh={640} a={br * 0.7} mood="calm">
            <Brush x={600} y={762} s={1.15} a={-32 + br * 16} />
          </Dee>
          <Flick t={t} x={930} y={908} s={0.9} />
          <Sparks t={t} n={5} x={930} y={820} w={150} h={90} r={16} />
        </In>
      )}
      <Pop t={t} a={word} b={past + 0.1} x={960} y={118} s={124} c={GOLD}>
        archaeologist
      </Pop>
      {w1 > 0 && w2 < 1 && (
        <Iris id="i2a" x={1090} y={800} p={w1} c="#ffe9b8">
          <In id="village" v={v2}>
            <Smoke t={t} x={1500} y={390} />
          </In>
          {toDig > 0 && <In id="dig" v={v2} op={toDig} />}
          <At v={v2}>
            {/* the people go, the things stay */}
<Shade t={t} x={500 - go * 300} y={985} s={0.92} big hair="bun" flip={go > 0} o={who(0) * (1 - go)} st={go > 0 ? adult.walk(t * 1.2) : adult.stand(t)} />
            <Shade t={t} x={900} y={985} s={1.15} o={who(1) * (1 - go)} st={kid.joy(t, Math.abs(sn(t, 0.7)) * 16 * (1 - go))} />
            <Shade t={t} x={1500 + go * 300} y={985} s={0.92} big o={who(2) * (1 - go)} st={go > 0 ? adult.walk(t * 1.2 + 0.3) : adult.stand(t)} />
            <Shards x={mix(680, 700, toDig)} y={mix(970, 880, toDig) - hopUp(0)} s={mix(1, 0.75, toDig) * show(0)} join={1 - toDig} />
            <Cart t={t} x={mix(1075, 950, toDig)} y={mix(985, 925, toDig) - hopUp(1)} s={mix(0.4, 0.32, toDig) * show(1)} feel={go > 0.3 ? 'sad' : 'happy'} dust={toDig} a={toDig * 5} />
            <Grains x={mix(1310, 1220, toDig)} y={mix(970, 880, toDig) - hopUp(2)} s={mix(0.9, 0.7, toDig) * show(2)} seed={3} />
          </At>
          <Motes t={t} n={24} c="#fff6d8" o={0.8} />
          <Pop t={t} a={wd(2, 'left')} b={digs + 0.2} x={960} y={180} s={100}>
            left behind
          </Pop>
        </Iris>
      )}
      {w2 > 0 && w3 < 1 && (
        <Iris id="i2b" x={960} y={800} p={w2}>
          <In id="dig" v={v3} />
          {/* the sun hurries over the sky; she does not */}
          {[0, 1].map((i) => {
            const q = day - i;
            return q < 0 || q > 1.05 ? null : (
              <g key={i} transform={`translate(${mix(-80, 2000, q)} ${330 - Math.sin(q * Math.PI) * 230})`}>
                <Glow x={0} y={0} r={260} c="#fff0a0" o={0.9} />
                <circle r={62} fill="#ffd84a" stroke={INKY} strokeWidth={5} />
              </g>
            );
          })}
          <Dee t={t} id="brush" x={690} y={1130} gh={1130} a={Math.sin(t * 6) * 0.6} mood="calm" shade={0}>
            <Brush x={600} y={762} s={1.15} a={-32 + Math.sin(t * 6) * 13} />
          </Dee>
          <Flick t={t * 0.6} x={940} y={1010} s={1.1} n={4} />
          <Pop t={t} a={wd(2, 'slowly,')} b={ground + 0.1} x={1420} y={470} s={100}>
            slowly...
          </Pop>
        </Iris>
      )}
      {w3 > 0 && (
        <Iris id="i2c" x={950} y={930} p={w3} c="#ffe9b8">
          <In id="bedroom" v={vb}>
            <Sock x={1216} y={984} s={0.9} a={sn(t, 0.28) * 5 * (t > bed ? 1 : 0)} />
          </In>
          {t > bed && (
            <At v={vb}>
              <Dee t={t} id="brush" x={mix(420, 1010, pr(t, bed, bed + 0.4, back))} y={1040} gh={760} mood="happy2" a={br * 0.7}>
                <Brush x={600} y={762} s={1.15} a={-46 + br * 14} />
              </Dee>
              <Flick t={t} x={1200} y={990} s={0.8} n={6} />
            </At>
          )}
          {m > 0.62 && (
            <g opacity={cl((m - 0.62) * 8)}>
              <In id="layers" v={WIDE} />
            </g>
          )}
          <Strata t={t} m={m} vb={vb} vl={WIDE} o={m > 0.98 ? 0 : 1} />
        </Iris>
      )}
    </g>
  );
};

/* 3  Today's shirt is on top. Last week's is underneath. At the bottom is something you forgot you owned. The deeper you go, the older it gets. */
const S3: React.FC<T> = ({t}) => {
  const top = wd(3, "Today's") - 0.1,
    week = wd(3, 'Last'),
    under = wd(3, 'underneath.') - 0.3,
    bottom = wd(3, 'bottom') - 0.2,
    some = wd(3, 'something') + 0.1,
    deep = wd(3, 'deeper') - 0.25,
    go = wd(3, 'go,'),
    older = wd(3, 'older');
  const vb = knock(fly(t, [[L(3) - 0.32, 1330, 640, 1.42], [top + 0.5, 1330, 470, 1.55], [week, 1330, 500, 1.55], [under + 0.3, 1330, 560, 1.4], [bottom, 1310, 625, 1.42], [some + 0.5, 1290, 625, 1.44], [deep, 1330, 620, 1.42]]), t, some, 12);
  const gap = 16 * pr(t, week, under + 0.2, back) * (1 - pr(t, deep - 0.4, deep)),
    jig = (i: number) => (i === 0 ? Math.max(0, Math.sin(cl((t - top - 0.1) / 0.5) * Math.PI)) * 60 + Math.max(0, Math.sin(cl((t - wd(3, 'top.')) / 0.4) * Math.PI)) * 34 : i === 2 ? Math.max(0, Math.sin(cl((t - under) / 0.4) * Math.PI)) * 14 : 0),
    m = pr(t, deep, go + 0.1, lin),
    paint = pr(t, go - 0.05, go + 0.25),
    pop = popIn(t, some, 0.45) * (1 - pr(t, deep - 0.1, deep + 0.2)),
    wow = t > some && t < deep + 0.2;
  const vl = fly(t, [[deep, 960, 540, 1.02], [go, 960, 540, 1.02], [older, 960, 620, 1.2], [LE(3) + 0.7, 960, 800, 1.5]]);
  // she rides down past the layers on a plank
  const ry = kf(t, [[go - 0.2, -140], [go + 0.3, 270], [LE(3) + 0.1, 800], [LE(3) + 0.7, 845]], (x) => x),
    age = kf(ry + 30, [[120, 0], [235, 100], [355, 500], [625, 2000], [860, 4000]], lin);
  const lab = (i: number): P => pj(vb, clothX(i) + 172, clothY(i, gap) + 30);
  return (
    <g>
      <Paint />
      {m < 1 && (
        <In id="bedroom" v={vb}>
          <Sock x={1216} y={984} s={0.9} />
          <Dee
            t={t}
            id={wow ? 'compare' : t > bottom ? 'think' : 'point'}
            since={t > some ? some : t > bottom ? bottom : -9}
            x={wow ? 850 : t > bottom ? 960 : 930}
            y={t > bottom ? 1080 : 1075}
            gh={810}
            mood={wow ? 'shock' : t > bottom ? 'calm' : 'happy2'}
            talk={t < bottom ? 0.7 : 0}
            lx={0.8}
            ly={wow ? 0.2 : t > bottom ? 0.4 : -0.1}
          />
        </In>
      )}
      <Strata t={t} m={m} vb={vb} vl={WIDE} gap={gap} jig={jig} behind={<Carrot t={t} x={pj(vb, 1330 - pop * 26, 0)[0]} y={pj(vb, 0, 770)[1]} s={1.16 * lim(vb).z} k={pop} a={-66} feel="happy" />} />
      {wow && <Sparks t={t} n={7} x={pj(vb, 1050, 0)[0]} y={pj(vb, 0, 610)[1]} w={360} h={260} r={24} />}
      <Point t={t} a={top + 0.35} b={bottom - 0.1} x={lab(0)[0]} y={lab(0)[1]} dx={175} dy={-20} s={46}>
        today
      </Point>
      <Point t={t} a={week + 0.3} b={bottom - 0.05} x={lab(2)[0]} y={lab(2)[1]} dx={205} dy={4} s={46}>
        last week
      </Point>
      <Point t={t} a={bottom + 0.1} b={some + 0.1} x={lab(7)[0]} y={lab(7)[1]} dx={150} dy={10} s={56} c="#ffe08a">
        ???
      </Point>
      <Pop t={t} a={some + 0.25} b={deep - 0.05} x={1500} y={985} s={84} c={GOLD}>
        the school play!
      </Pop>
      {paint > 0 && (
        <g>
          <In id="layers" v={vl} op={paint}>
            {[
              [235, '100 years', 100],
              [355, '500 years', 500],
              [625, '2,000 years', 2000],
              [895, '4,000 years', 4000],
            ].map(([y, s, n], i) => {
              const k = popIn(t, go + 0.35 + i * 0.42);
              return (
                <g key={i} transform={`translate(${i % 2 ? 520 : 1400} ${y}) scale(${k})`}>
                  <rect x={-150} y={-36} width={300} height={72} rx={18} fill="#fff" stroke={INKY} strokeWidth={5} />
                  <Txt x={0} y={15} s={42} c={(n as number) === 4000 ? '#d9481c' : '#3a2a4a'}>
                    {s as string}
                  </Txt>
                </g>
              );
            })}
          </In>
          <At v={vl}>
            <g transform={`rotate(${sn(t, 1.9) * 2} 960 -300)`}>
              <path d={`M905 -300V${ry}M1035 -300V${ry}`} stroke={INKY} strokeWidth={9} />
              <path d={`M905 -300V${ry}M1035 -300V${ry}`} stroke="#f0d6a0" strokeWidth={5} />
              <rect x={862} y={ry - 6} width={210} height={20} rx={7} fill="url(#lWood)" stroke={INKY} strokeWidth={5} />
              <Dee t={t} id="listen" x={988} y={ry + 98} gh={330} mood={age > 1500 ? 'shock' : 'happy2'} lx={0.4} ly={0.7} shade={0} />
            </g>
          </At>
          <g opacity={paint}>
            <Txt x={1700} y={1040} s={34} c="#5a3a4a">
              not to scale
            </Txt>
            <Card t={t} a={go} x={960} y={972} s={64} w={640} c="#d9481c">
              {`${comma(age)} years old`}
            </Card>
          </g>
        </g>
      )}
    </g>
  );
};

/* the trench: a square, stepped cut down to the oldest layer, in the pixels of the painting "layers" */
const FLOOR = 905;
const CUT = `M360 118V292H470V556H560V${FLOOR}H1360V556H1450V292H1560V118Z`;
const Trench: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="cutL" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#7a4a6a" stopOpacity=".3" />
        <stop offset=".12" stopColor="#7a4a6a" stopOpacity="0" />
        <stop offset=".9" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#fff" stopOpacity=".5" />
      </linearGradient>
    </defs>
    <path d={CUT} fill="#fff8ea" opacity=".56" />
    <path d={CUT} fill="url(#cutL)" />
    <path d={`M360 118V292H470V556H560V${FLOOR}H1360V556H1450V292H1560V118`} fill="none" stroke={INKY} strokeWidth={5} strokeLinejoin="round" />
    {/* string lines and a ladder */}
    {[330, 1590].map((x) => (
      <rect key={x} x={x - 7} y={62} width={14} height={66} rx={4} fill="url(#lWood)" stroke={INKY} strokeWidth={4} />
    ))}
    <path d={`M330 74Q960 ${92 + sn(t, 3) * 3} 1590 74`} stroke={INKY} strokeWidth={6} fill="none" />
    <path d={`M330 74Q960 ${92 + sn(t, 3) * 3} 1590 74`} stroke="#fff" strokeWidth={3} fill="none" />
    <g stroke={INKY} strokeWidth={5} strokeLinejoin="round">
      <path d={`M1300 ${FLOOR}L1330 520M1350 ${FLOOR}L1380 520`} strokeWidth={15} />
      <path d={`M1300 ${FLOOR}L1330 520M1350 ${FLOOR}L1380 520`} stroke="#e0ad72" strokeWidth={7} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${1304 + i * 4.6} ${FLOOR - 40 - i * 60}h50`} strokeWidth={9} />
      ))}
    </g>
  </g>
);

/* 4  Deep in this pile, there it is. A tiny clay cart, with wheels. It cannot speak. So she looks at what lies beside it. */
const S4: React.FC<T> = ({t}) => {
  const there = wd(4, 'there') - 0.1,
    near = wd(4, 'A') - 0.2,
    clay = wd(4, 'clay'),
    wheels = wd(4, 'with') - 0.15,
    speak = wd(4, 'It', 2) - 0.25,
    no = wd(4, 'speak.') + 0.15,
    look = wd(4, 'So') - 0.15,
    beside = wd(4, 'lies') - 0.35;
  const br = Math.sin(t * 11),
    v1 = fly(t, [[L(4) - 0.4, 960, 560, 1.08], [there - 0.2, 960, 760, 1.42], [near, 980, 790, 1.6]]);
  const w2 = pr(t, near, near + 0.4),
    v2 = knock(fly(t, [[near, 900, 800, 1.6], [speak, 1000, 800, 1.5]]), t, wheels + 0.9, 7),
    body = popIn(t, near + 0.35, 0.5),
    wh = (i: number) => popIn(t, wheels + i * 0.24, 0.3),
    mound = 1 - pr(t, wheels - 0.2, wheels + 0.5);
  const w3 = pr(t, speak, speak + 0.45),
    v3 = fly(t, [[speak, 900, 690, 1.26], [no, 940, 690, 1.38], [look + 0.4, 960, 690, 1.44]]),
    trying = on(t, speak + 0.3, no + 0.1);
  const w4 = pr(t, look, look + 0.45),
    v4 = fly(t, [[look, 900, 800, 1.6], [beside, 960, 780, 1.45], [beside + 0.7, 960, 760, 1.42], [LE(4) + 0.7, 960, 770, 1.5]]),
    seen = (i: number) => popIn(t, beside + i * 0.24, 0.4),
    gx = t < beside ? 0.3 : sn(t - beside, 1.5) * 0.9;
  return (
    <g>
      <Paint />
      {w2 < 1 && (
        <In id="layers" v={v1}>
          <Digger t={t} x={1690} y={116} s={0.21} sad={1} flip lx={-0.8} />
          <Trench t={t} />
          <Dee t={t} id="brush" x={880} y={FLOOR} gh={330} a={br * 0.7} mood={t > there ? 'shock' : 'calm'}>
            <Brush x={600} y={762} s={1.2} a={-32 + br * 16} />
          </Dee>
          <Flick t={t} x={962} y={FLOOR - 14} s={0.5} />
          {/* something round under the brush */}
          <g transform={`translate(1010 ${FLOOR + 4}) scale(${popIn(t, there, 0.45)})`}>
            <Glow x={0} y={-6} r={110} c="#fff0a0" o={0.9} />
            <path d="M-34 0Q-30 -26 0 -28Q32 -26 36 0Z" fill="url(#cClay)" stroke={INKY} strokeWidth={4} />
          </g>
          <Sparks t={t} n={t > there ? 6 : 0} x={960} y={FLOOR - 90} w={110} h={90} r={13} />
        </In>
      )}
      <Pop t={t} a={there} b={near + 0.1} x={960} y={210} s={120} c={GOLD}>
        there it is!
      </Pop>
      {w2 > 0 && w3 < 1 && (
        <Iris id="i4a" x={1040} y={720} p={w2} c="#fff0a0">
          <In id="layers" v={v2}>
            <path d={CUT} fill="#fff8ea" opacity=".45" />
          </In>
          <Rays x={960} y={660} c="#fff6d0" o={0.5 * pr(t, clay, clay + 0.5)} a={t * 7} />
          <rect x={-20} y={812} width={1960} height={300} fill="#c9b1c6" />
          <path d="M-20 812Q300 800 620 814T1240 808T1960 814" stroke={INKY} strokeWidth={6} fill="none" />
          {[...Array(12)].map((_, i) => (
            <ellipse key={i} cx={rnd(i) * 1920} cy={850 + rnd(i * 3) * 200} rx={16 + rnd(i * 5) * 26} ry={9 + rnd(i * 7) * 8} fill={i % 2 ? '#dccbdc' : '#b59ab4'} stroke={INKY} strokeWidth={3} opacity=".75" />
          ))}
          <Cart t={t} x={1010} y={842 + mound * 60} s={1.62} show={[body, wh(0), wh(1), wh(2), wh(3)]} dust={1 - pr(t, clay, wheels)} feel={t < clay ? 'sleep' : t < wheels + 1 ? 'shy' : 'happy'} lx={-0.5} a={Math.sin(cl((t - wheels - 0.9) / 0.4) * Math.PI) * 5} hop={Math.sin(cl((t - wheels - 0.95) / 0.35) * Math.PI) * 34} />
          <g transform={`translate(1010 836) scale(${mix(0.4, 1, mound)} ${mound})`}>
            <path d="M-330 30Q-250 -86 -120 -74Q0 -110 140 -76Q270 -84 340 30Q0 60 -330 30Z" fill="#c9b1c6" />
            <path d="M-330 30Q-250 -86 -120 -74Q0 -110 140 -76Q270 -84 340 30" fill="none" stroke={INKY} strokeWidth={6} strokeLinecap="round" />
          </g>
          {[0, 1, 2, 3].map((i) => (
            <Poof key={i} t={t} a={wheels + i * 0.24} x={[860, 1140, 960, 1230][i]} y={800} r={110} n={8} c="#fff3e0" seed={i} />
          ))}
          <Poof t={t} a={near + 0.35} x={1010} y={700} r={190} n={14} c="#fff3e0" />
          <Dee t={t} id="brush" x={440 + Math.sin(t * 5.5) * 16} y={846} gh={1010} a={br * 0.7} mood="happy2">
            <Brush x={600} y={762} s={1.15} a={-40 + br * 18} />
          </Dee>
          <Flick t={t} x={700} y={800} s={1.2} />
        </Iris>
      )}
      {w3 > 0 && w4 < 1 && (
        <Iris id="i4b" x={1010} y={640} p={w3}>
          <In id="dig" v={v3}>
            <Crate x={640} y={1046} w={250} h={196} />
            <Crate x={1090} y={1046} w={290} h={190} />
            <Crate x={1094} y={852} w={250} h={150} />
            <Dee t={t} id="listen" x={744} y={1046} gh={760} since={speak} mood={t > no + 0.1 ? 'worry' : 'calm'} lx={0.8} ly={0.1} a={3 + sn(t, 2)} shade={0} />
            <Cart t={t} x={1094} y={694} s={0.72} feel={trying ? 'try' : t > no ? 'sad' : 'calm'} lx={-0.8} a={trying ? sn(t, 0.13) * 1.6 : 0} flip={false} />
            <Bubble x={1190} y={410} w={230} h={130} tx={1120} ty={545} k={popIn(t, speak + 0.35) * (1 - pr(t, no + 0.05, no + 0.2))}>
              {[-52, 0, 52].map((q, i) => (
                <circle key={q} cx={q} cy={sn(t, 0.7, i * 0.2) * 9} r={15} fill="#e08a5c" stroke={INKY} strokeWidth={4} />
              ))}
            </Bubble>
            <Poof t={t} a={no + 0.12} x={1190} y={410} r={150} n={10} c="#ffffff" />
          </In>
          <Motes t={t} n={24} c="#fff6d8" o={0.8} />
        </Iris>
      )}
      {w4 > 0 && (
        <Iris id="i4c" x={1100} y={640} p={w4}>
          <In id="layers" v={v4}>
            <Trench t={t} />
            {[655, 1095, 1240].map((x, i) => (
              <g key={x}>
                <Glow x={x} y={FLOOR - 20} r={130 * seen(i)} c="#fff0a0" o={0.85} />
                <g transform={`translate(0 ${-Math.sin(cl((t - beside - i * 0.24) / 0.4) * Math.PI) * 20})`}>
                  {i === 0 ? <Shards x={x} y={FLOOR - 34} s={0.62 * seen(0)} /> : i === 1 ? <Hearth t={t} x={x} y={FLOOR - 6} s={0.62 * seen(1)} /> : <Grains x={x} y={FLOOR - 6} s={0.6 * seen(2)} />}
                </g>
              </g>
            ))}
            <Dee t={t} id="found" x={870} y={FLOOR} gh={450} since={look} mood={t > beside + 0.2 ? 'shock' : 'calm'} lx={gx} ly={0.4}>
              <Cart t={t} x={530} y={402} s={0.62} shade={0} feel={t > beside ? 'happy' : 'calm'} lx={gx} />
            </Dee>
            <Sparks t={t} n={t > beside + 0.3 ? 9 : 0} x={640} y={FLOOR - 120} w={680} h={110} r={13} />
          </In>
        </Iris>
      )}
    </g>
  );
};

/** a look through time: a round window on the village, centred on one spot of the painting */
const Peek: React.FC<{id: string; x: number; y: number; r: number; tx: number; ty: number; z: number; children?: any}> = ({id, x, y, r, tx, ty, z, children}) =>
  r <= 1 ? null : (
    <g>
      <circle cx={x} cy={y} r={r + 26} fill="#fff6c8" opacity=".55" />
      <clipPath id={id}>
        <circle cx={x} cy={y} r={r} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${x} ${y}) scale(${z}) translate(${-tx} ${-ty})`}>
          <Pic id="village" x={-96} y={-54} w={2112} />
          {children}
        </g>
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={INKY} strokeWidth={17} />
      <circle cx={x} cy={y} r={r} fill="none" stroke="#fff" strokeWidth={9} />
    </g>
  );

/* 5  Broken pots. A fireplace. Burnt grain. So this was a home. And nobody rides in a cart as big as a mango. Probably a toy. */
const S5: React.FC<T> = ({t}) => {
  const pots = wd(5, 'pots.') - 0.1,
    fire = wd(5, 'fireplace.') - 0.1,
    grain = wd(5, 'Burnt') - 0.05,
    home = wd(5, 'So') - 0.1,
    nobody = wd(5, 'nobody') - 0.2,
    sit = wd(5, 'rides') + 0.05,
    size = wd(5, 'as') - 0.15,
    mango = wd(5, 'mango.'),
    prob = wd(5, 'Probably') - 0.3;
  const v1 = fly(t, [[L(5) - 0.4, 800, 800, 1.42], [fire - 0.5, 800, 790, 1.42], [fire + 0.1, 1040, 790, 1.42], [grain - 0.4, 1050, 790, 1.42], [grain + 0.2, 1130, 780, 1.36], [home + 0.5, 1130, 780, 1.4]]),
    hopAt = (a: number) => Math.sin(cl((t - a) / 0.36) * Math.PI) * 40,
    win = (a: number) => popIn(t, a + 0.1, 0.45),
    P1 = pj(v1, 700, 905),
    P2 = pj(v1, 1105, 930),
    P3 = pj(v1, 1436, 890);
  const w2 = pr(t, home, home + 0.55),
    v2 = fly(t, [[home, 1480, 790, 1.55], [home + 0.9, 1120, 660, 1.14], [nobody + 0.05, 1020, 700, 1.2], [sit - 0.1, 900, 790, 1.46], [size, 890, 790, 1.52]]),
    ax = kf(t, [[nobody, 1330], [sit, 880]], lin),
    k = pr(t, sit, sit + 0.45, back),
    wob = t > sit + 0.4 ? sn(t, 0.5) * 3 : 0;
  const w3 = pr(t, size, size + 0.35),
    v3 = knock(fly(t, [[size, 700, 860, 1.55], [prob, 760, 860, 1.5]]), t, mango, 10),
    mx = mix(2150, 1330, eo(cl((t - size - 0.15) / (mango - size + 0.05))));
  const w4 = pr(t, prob, prob + 0.45);
  return (
    <g>
      <Paint />
      {w2 < 1 && (
        <g>
          <In id="dig" v={v1}>
            <Shards x={700} y={885 - hopAt(pots)} s={0.92} join={pr(t, pots + 0.15, pots + 0.7, back)} />
            <Hearth t={t} x={1165} y={905 - hopAt(fire) * 0.6} s={0.78} fire={popIn(t, fire + 0.15, 0.5) * 0.62} />
            <Grains x={1370} y={880 - hopAt(grain)} s={0.82} />
            <Cart t={t} x={890} y={950} s={0.34} feel={t > pots ? 'happy' : 'calm'} lx={cl((t - fire) / 1.5, -1, 1)} ly={-0.4} />
          </In>
          {/* behind every find: the day it was used */}
          <Peek id="pk1" x={P1[0]} y={P1[1] - 400} r={200 * win(pots)} tx={1235} ty={760} z={1.35}>
            <Shade t={t} x={1130} y={925} s={0.6} big hair="bun" st={adult.stand(t)} thin={1.2} />
            <Jar x={1240} y={912} s={0.85} a={sn(t, 1.4) * 2} />
          </Peek>
          <Peek id="pk2" x={P2[0]} y={P2[1] - 440} r={200 * win(fire)} tx={1505} ty={770} z={1.45}>
            <Fire t={t} x={1508} y={828} s={0.44} />
            <Smoke t={t} x={1500} y={600} s={0.8} />
          </Peek>
          <Peek id="pk3" x={P3[0]} y={P3[1] - 400} r={200 * win(grain)} tx={800} ty={680} z={1.7}>
            {[...Array(9)].map((_, i) => (
              <g key={i} transform={`translate(${690 + i * 28} ${786 + rnd(i * 3) * 34}) rotate(${sn(t, 1.6, i * 0.12) * 7})`}>
                <path d="M0 0V-86" stroke="#c98a1e" strokeWidth={6} />
                <path d="M0 -128C13 -112 13 -90 0 -76C-13 -90 -13 -112 0 -128Z" fill="#ffd04a" stroke={INKY} strokeWidth={3} />
              </g>
            ))}
            <g stroke={INKY} strokeWidth={4} strokeLinejoin="round">
              <path d="M738 748Q800 690 862 748Z" fill="#ffd77a" />
              <path d="M730 746H870L850 812H750Z" fill="#c98f52" />
              <path d="M740 768H862M746 790H854" strokeWidth={3} opacity=".6" />
            </g>
          </Peek>
        </g>
      )}
      {w2 > 0 && w3 < 1 && (
        <Iris id="i5a" x={P3[0] * 0.5 + 480} y={P2[1] - 440} p={w2} c="#fff6c8">
          <In id="village" v={v2}>
            <Fire t={t} x={1508} y={828} s={0.44} />
            <Smoke t={t} x={1500} y={390} s={1.1} />
            <Shade t={t} x={640} y={985} s={1.05} st={t > sit + 0.3 ? kid.joy(t, Math.abs(sn(t, 0.5)) * 22) : kid.look(t, 1)} q={t > sit + 0.3 ? '!' : '?'} />
            {t < sit ? <Shade t={t} x={ax} y={1000} s={1.02} big hair="bun" flip={t > nobody} st={t > nobody ? adult.walk(t * 1.6) : adult.stand(t)} /> : <g transform={`rotate(${wob} 880 1000)`}><Squat t={t} x={880} y={1000} s={1.02} k={k} /></g>}
            <Cart t={t} x={880} y={1004} s={0.2} feel={t > sit + 0.2 ? 'shock' : 'calm'} a={t > sit + 0.3 ? sn(t, 0.2) * 3 : 0} />
            {t > sit + 0.4 && <Squeak t={t} a={sit + 0.4} x={820} y={960} s={0.9} n={3} every={0.3} />}
          </In>
          <Motes t={t} n={24} c="#fff6d8" o={0.8} />
          <Pop t={t} a={wd(5, 'home.') - 0.1} b={nobody + 0.35} x={960} y={160} s={126} c={GOLD}>
            a home!
          </Pop>
        </Iris>
      )}
      {w3 > 0 && w4 < 1 && (
        <Iris id="i5b" x={960} y={760} p={w3}>
          <In id="village" v={v3} />
          <rect y={860} width={1920} height={230} fill="#f8e2b8" opacity=".55" />
          <Cart t={t} x={600} y={930} s={1.62} feel={t > mango ? 'proud' : 'calm'} lx={0.9} hop={Math.sin(cl((t - mango - 0.05) / 0.3) * Math.PI) * 26} />
          <Poof t={t} a={mango - 0.1} x={1330} y={930} r={200} n={12} c="#fff6e0" />
          <g transform={`translate(${mx} 926) rotate(${(mx - 1330) * 0.24} 0 -150)`}>
            <Mango x={0} y={0} s={1.95} />
          </g>
          <g transform={`translate(1030 610) scale(${popIn(t, mango)})`} stroke={INKY} strokeWidth={8}>
            <rect x={-52} y={-38} width={104} height={28} rx={14} fill="#fff" />
            <rect x={-52} y={10} width={104} height={28} rx={14} fill="#fff" />
          </g>
        </Iris>
      )}
      {w4 > 0 && (
        <Iris id="i5c" x={600} y={760} p={w4}>
          <In id="dig_blur" v={fly(t, [[prob, 940, 560, 1.12], [LE(5) + 1, 980, 540, 1.04]])} />
          <Motes t={t} n={30} c="#ffffff" o={0.8} />
          <Glow x={640} y={650} r={520} c="#fff6d0" o={0.7} />
          <Dee t={t} id="think" x={1390} y={1220} gh={1060} since={prob + 0.1} mood={t > wd(5, 'toy.') ? 'happy2' : 'calm'} lx={-0.9} ly={0.45} a={sn(t, 3) * 1} shade={0} />
          <Crate x={640} y={1110} w={760} h={260} />
          <Cart t={t} x={640} y={842} s={1.32} feel={t > wd(5, 'toy.') ? 'shy' : 'calm'} lx={0.8} a={Math.sin(cl((t - wd(5, 'toy.')) / 0.5) * Math.PI * 2) * 3} />
          <Card t={t} a={wd(5, 'Probably')} x={640} y={250} s={92} c="#d9481c" r={-2}>
            probably a toy
          </Card>
          <g transform={`translate(925 540) rotate(${sn(t, 1.4) * 12}) scale(${popIn(t, wd(5, 'toy.') + 0.2)})`}>
            <text textAnchor="middle" y={50} fontFamily={fontFamily} fontWeight={800} fontSize={150} fill="#8d7fd0" stroke="#fff" strokeWidth={26} strokeLinejoin="round" paintOrder="stroke">
              ?
            </text>
          </g>
        </Iris>
      )}
    </g>
  );
};

/* 6  But when? A laboratory can tell the age of the burnt grain. About two thousand BCE. Find that on a timeline. */
const LBX = 830,
  LBY = 1270,
  LGH = 900;
const S6: React.FC<T> = ({t}) => {
  const when = wd(6, 'when?'),
    hop = wd(6, 'laboratory') - 0.1,
    land = hop + 0.75,
    about = wd(6, 'About') - 0.15,
    two = wd(6, 'two'),
    find = wd(6, 'Find') - 0.1,
    line = wd(6, 'timeline.');
  const [px, py] = hand('compare', LBX, LBY, LGH, 768, 388),
    [cx, cy] = hand('compare', LBX, LBY, LGH, 82, 388);
  const q = cl((t - hop) / 0.75),
    gx = mix(px, 1788, q),
    gy = mix(py - 34, 484, q) - Math.sin(q * Math.PI) * 190;
  const v = knock(fly(t, [[L(6) - 0.4, 860, 560, 1.34], [hop, 880, 560, 1.4], [land - 0.05, 1370, 600, 1.5], [about, 1370, 600, 1.54]]), t, land, 12),
    w2 = pr(t, about, about + 0.45),
    v2 = knock(fly(t, [[about, 1060, 620, 1.3], [two + 0.4, 960, 580, 1.12], [find, 960, 600, 1.1], [line, 960, 700, 1.2]]), t, two + 0.05, 10);
  const busy = on(t, land, about + 0.4),
    [mx, my] = pj(v, 1788, 484),
    [sx, sy] = pj(v, 1868, 500),
    years = 4000 * pr(t, land + 0.2, about - 0.3, (x) => x);
  const tape = pr(t, find, find + 0.6),
    road = pr(t, wd(6, 'on') + 0.1, line + 0.15),
    [, ty] = pj(v2, 0, 966),
    y0 = mix(ty - 34, -10, road),
    y1 = mix(ty + 34, 1090, road),
    jump = Math.abs(Math.sin(cl((t - two) / 1.5) * Math.PI * 3)) * 46;
  const table = (
    <clipPath id="lt">
      <rect x={-100} y={-200} width={2200} height={968} />
    </clipPath>
  );
  return (
    <g>
      <Paint />
      {w2 < 1 && (
        <g>
          <In id="lab" v={v}>
            {table}
            <g clipPath="url(#lt)">
              <Dee t={t} id="compare" x={LBX} y={LBY} gh={LGH} mood={t > hop ? 'shock' : t > when ? 'worry' : 'calm'} lx={t > hop ? 0.9 : sn(t, 1.2) * 0.8} ly={t > hop ? -0.2 : 0.5} shade={0} />
            </g>
            <Cart t={t} x={cx} y={cy + 10} s={0.36} shade={0} feel={t > hop ? 'shock' : 'calm'} lx={0.8} hop={Math.sin(cl((t - when) / 0.3) * Math.PI) * 14} />
            {busy && <Glow x={1788} y={484} r={150 + 20 * sn(t, 0.3)} c="#c8ff9a" o={0.8} />}
            <Grain t={t} x={gx} y={gy} r={mix(40, 30, q)} a={q > 0 && q < 1 ? q * 360 : busy ? sn(t, 0.5) * 18 : sn(t, 1.3) * 5} feel={q > 0 && q < 1 ? 'shock' : busy ? 'shy' : t > when ? 'shy' : 'calm'} lx={-0.4} />
            {busy && (
              <g>
                <rect x={1736} y={mix(446, 520, Math.abs(sn(t, 0.8)))} width={106} height={8} rx={4} fill="#eaffc8" opacity=".95" />
                <path d="M1742 512L1836 450" stroke="#fff" strokeWidth={8} opacity=".5" />
                {[0, 1, 2, 3, 4].map((i) => (
                  <circle key={i} cx={1846 + i * 11} cy={548} r={5} fill={(t * 7) % 5 > i ? '#7ddc5a' : '#ffb04a'} stroke={INKY} strokeWidth={1.5} />
                ))}
                <Smoke t={t * 2} x={1800} y={436} s={0.6} n={4} />
              </g>
            )}
          </In>
          <Pop t={t} a={when} b={hop + 0.1} x={1350} y={230} s={170} c={GOLD} r={4}>
            when?
          </Pop>
          <Poof t={t} a={land} x={mx} y={my} r={190} n={12} c="#ffffff" />
          {t > land + 0.15 && (
            <g transform={`translate(${mx - 560} ${my - 130}) scale(${popIn(t, land + 0.15)})`}>
              <Bubble x={0} y={0} w={620} h={330} tx={510} ty={120}>
                <Txt x={0} y={-52} s={48} c="#3a2a4a">
                  {t > about - 0.35 ? 'the grain is about' : 'measuring the grain'}
                </Txt>
                <Txt x={0} y={58} s={92} c="#d9481c">
                  {`${comma(years)}`}
                </Txt>
                <Txt x={0} y={112} s={42} c="#3a2a4a">
                  {t > about - 0.35 ? 'years old' : 'years'}
                </Txt>
              </Bubble>
            </g>
          )}
        </g>
      )}
      {w2 > 0 && (
        <Iris id="i6a" x={mx - 300} y={my + 160} p={w2} c="#eaffc8">
          {road < 1 && (
            <In id="lab" v={v2}>
              {table}
              <g clipPath="url(#lt)">
                <Dee t={t} id={t > two - 0.05 ? 'cheer' : 'compare'} since={two - 0.05} x={800} y={t > two - 0.05 ? 1300 - jump : LBY} gh={LGH} mood={t > two - 0.05 ? 'laugh' : 'calm'} lx={0.5} shade={0} />
              </g>
              <Cart t={t} x={430} y={946} s={0.74} feel="happy" lx={0.7} hop={Math.abs(Math.sin(cl((t - two - 0.1) / 1.5) * Math.PI * 3)) * 40} />
              <rect x={1330} y={764} width={440} height={52} rx={14} fill="#fff" stroke={INKY} strokeWidth={4} />
              <Txt x={1550} y={800} s={30} c="#3a2a4a">
                grain drawn much bigger
              </Txt>
              <Grain t={t} x={1130} y={858} r={92} shade={1} feel={t > two ? 'shy' : 'shock'} hush={pr(t, two + 0.35, two + 0.7, back)} a={t > two ? sn(t, 0.9) * 4 : 0} />
            </In>
          )}
          <Confetti t={t} a={two + 0.02} x={960} y={420} n={46} v={1300} life={2} />
          <Card t={t} a={two - 0.05} b={wd(6, 'on') + 0.2} x={960} y={160} s={118} c="#d9481c">
            about 2000 BCE
          </Card>
          <Bubble x={1560} y={560} w={270} h={150} tx={1330} ty={740} k={popIn(t, two + 0.75) * (1 - pr(t, find - 0.1, find + 0.1))}>
            <Txt x={0} y={22} s={66} c="#3a2a4a">
              shh!
            </Txt>
          </Bubble>
          {/* the strip of paper from the machine stretches out and becomes a road */}
          {tape > 0 && (
            <g>
              <clipPath id="roadc">
                <rect x={mix(1180, -20, tape)} y={y0} width={Math.max(1, 1960 * tape)} height={Math.max(1, y1 - y0)} />
              </clipPath>
              <g clipPath="url(#roadc)">
                {road > 0 && <In id="timeroad" v={fly(t, [[find, 1100, 600, 1.1], [LE(6) + 0.4, 1160, 600, 1.16]])} />}
                <rect y={ty - 40} width={1920} height={80} fill="url(#lPaper)" opacity={1 - road} />
                <g opacity={1 - road} transform={`translate(0 ${mix(ty, 1000, road)})`}>
                  {[...Array(41)].map((_, i) => (
                    <rect key={i} x={i * 48 - 3} y={i % 5 ? -4 : -22} width={6} height={i % 5 ? 26 : 44} rx={3} fill={INKY} opacity=".7" />
                  ))}
                </g>
                {road > 0.2 && (
                  <g>
                    <Dee t={t} id="walk" x={mix(520, 1000, pr(t, line - 0.5, LE(6) + 0.7, lin))} y={1030} gh={650} go={1} mood="happy2" />
                    <Cart t={t} x={mix(170, 650, pr(t, line - 0.5, LE(6) + 0.7, lin))} y={1036} s={0.62} roll={t * 260} feel="happy" lx={0.9} />
                  </g>
                )}
              </g>
              <path d={`M${mix(1180, -20, tape)} ${y0}H${mix(1180, 1940, tape)}M${mix(1180, -20, tape)} ${y1}H${mix(1180, 1940, tape)}`} stroke={INKY} strokeWidth={7} />
            </g>
          )}
        </Iris>
      )}
    </g>
  );
};

/* 7  On the timeline, you live here, in the Common Era ... They count backwards. The bigger the number, the older the cart. */
/** a place on the road, in years from the start of the Common Era. There is no year zero: 1 CE begins at 0, and 1 BCE stands right before it */
const axis = (year: number) => (year > 0 ? year - 1 : year);
const NOW = 2026;
const Milestone: React.FC<{x: number; k?: number; o?: number; big: string; small?: string; c?: string; w?: number}> = ({x, k = 1, o = 1, big, small, c = '#2a6f86', w = 170}) => (
  <g transform={`translate(${x} 985) scale(${k})`} opacity={cl(o)} strokeLinejoin="round">
    <ellipse rx={w * 0.62} ry={12} fill="#5a3350" opacity=".22" />
    <path d={`M${-w / 2} 0V${-150}Q${-w / 2} ${-206} 0 -206Q${w / 2} -206 ${w / 2} -150V0Z`} fill="url(#lWhite)" stroke={INKY} strokeWidth={6} />
    <path d={`M${-w / 2 + 14} -20V-146Q${-w / 2 + 16} -180 ${-w * 0.2} -188`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
    <Txt x={0} y={small ? -92 : -80} s={Math.min(62, (w * 1.38) / Math.max(2.4, big.length))} c={c}>
      {big}
    </Txt>
    {small && (
      <Txt x={0} y={-42} s={36} c="#3a2a4a">
        {small}
      </Txt>
    )}
  </g>
);
const CE = '#1f7f94',
  BCE = '#c2491f';
/** all the posts that are on the screen. c = the year in the middle, S = pixels for one year: the same scale everywhere */
const Posts: React.FC<{c: number; S: number; hush?: number}> = ({c, S, hush = 0}) => {
  const out: any[] = [],
    X = (y: number) => 960 + (axis(y) - c) * S,
    steps = [1, 10, 100, 500];
  const gapAt = Math.max(0, 96 - S / 2); // two posts one year apart cannot stand inside each other
  for (const s of [1, -1]) out.push(<Milestone key={'one' + s} x={X(s) + s * gapAt} big="1" small={s > 0 ? 'CE' : 'BCE'} c={s > 0 ? CE : BCE} o={1 - hush} />);
  steps.forEach((step, k) => {
    const o = cl((step * S - 170) / 70);
    if (o <= 0) return;
    const lo = Math.floor((c - 1150 / S) / step) - 1,
      hi = Math.ceil((c + 1150 / S) / step) + 1;
    for (let i = lo; i <= hi; i++) {
      const y = i * step;
      if (y === 0 || Math.abs(y) === 1 || y === 2000 || y > NOW) continue;
      if (steps[k + 1] && y % steps[k + 1] === 0 && steps[k + 1] * S > 170) continue;
      if (Math.abs(axis(y)) * S < 190) continue;
      out.push(<Milestone key={y} x={X(y)} big={String(Math.abs(y))} small={y > 0 ? 'CE' : 'BCE'} c={y > 0 ? CE : BCE} o={o * (1 - hush)} w={Math.abs(y) > 999 ? 200 : 170} />);
    }
  });
  return <g>{out}</g>;
};
const S7: React.FC<T> = ({t}) => {
  const you = wd(7, 'you') - 0.05,
    era = wd(7, 'Common') - 0.15,
    before = wd(7, 'Before') - 0.1,
    bce = wd(7, 'BCE') - 0.1,
    count = wd(7, 'They') - 0.1,
    bigger = wd(7, 'bigger') - 0.35,
    arrive = wd(7, 'older') - 0.45,
    wide = wd(7, 'cart.') - 0.35;
  const c = kf(t, [[L(7) - 0.4, 1720], [era, 1740], [before, 620], [before + 1.05, -0.5], [count, -0.5], [bigger - 0.1, -4.2], [bigger + 0.5, -260], [arrive, -1890], [wide, -1890], [wide + 0.7, 8]]),
    S = Math.exp(kf(t, [[before - 0.2, Math.log(1.15)], [before + 1.0, Math.log(285)], [bigger - 0.2, Math.log(285)], [bigger + 0.55, Math.log(1.15)], [wide, Math.log(1.15)], [wide + 0.7, Math.log(0.41)]])),
    X = (y: number) => 960 + (axis(y) - c) * S,
    edge = (X(-1) + X(1)) / 2;
  const pan = kf(t, [[L(7) - 0.3, 1160], [you, 1500], [before, 1150], [count, 960], [bigger, 900], [arrive, 420], [wide, 420], [wide + 0.7, 960]]),
    vp: View = {cx: pan, cy: kf(t, [[L(7) - 0.3, 600], [you, 640]]), z: kf(t, [[L(7) - 0.3, 1.16], [you, 1.22], [wide, 1.22], [wide + 0.7, 1.04]])};
  const ground = kf(t, [[era, 0], [before, 1500], [before + 1.05, 2700], [count, 2700], [bigger, 3500], [arrive, 5600], [wide + 0.7, 5700]]),
    arr = pr(t, L(7) - 0.32, you - 0.2),
    walking = on(t, era, before + 0.95) || on(t, count, arrive - 0.1),
    stone = on(t, before + 0.95, count),
    lift = popIn(t, bce + 0.1, 0.4) * (1 - pr(t, count - 0.25, count)),
    cartX = X(-2000);

  return (
    <g>
      <Paint />
      <In id="timeroad" v={vp} />
      <Motes t={t} n={24} c="#ffffff" o={0.8} />
      {/* two halves of the road, to scale */}
      <g opacity={arr}>
        <rect x={Math.min(1940, Math.max(-20, edge))} y={985} width={Math.max(0, 1940 - Math.max(-20, edge))} height={34} fill="#8fd8dc" stroke={INKY} strokeWidth={4} />
        <rect x={-20} y={985} width={Math.max(0, Math.min(1960, edge + 20))} height={34} fill="#ffc27a" stroke={INKY} strokeWidth={4} />
        {[...Array(26)].map((_, i) => {
          const x = ((((i * 80 + ground) % 2080) + 2080) % 2080) - 80;
          return <path key={i} d={`M${x + 12} 992l-14 10l14 10`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={t > before ? 0.95 : 0} />;
        })}
        {[...Array(16)].map((_, i) => (
          <ellipse key={i} cx={((((i * 151 + ground) % 2300) + 2300) % 2300) - 180} cy={1040 + (i % 3) * 14} rx={16 + (i % 4) * 7} ry={6} fill="#e2c9a0" />
        ))}
      </g>
      {stone && <Dee t={t} id="brush" flip since={before + 0.95} x={1130} y={978} gh={720} mood={lift > 0.5 ? 'shock' : 'calm'} a={2 * lift} shade={0} />}
      <g opacity={arr}>
      <Posts c={c} S={S} hush={pr(t, wide + 0.05, wide + 0.4)} />
      </g>
      {t < era && <Cart t={t} x={kf(t, [[L(7) - 0.32, 560], [you + 0.3, -420]], (x) => x * x)} y={1036} s={0.62} roll={-t * 500} feel="happy" lx={-0.9} />}
      {t > wide && <Dee t={t} id="cheer" flip since={wide} x={mix(1450, 545, pr(t, wide, wide + 0.55))} y={mix(1050, 930, pr(t, wide, wide + 0.4)) - Math.abs(sn(t, 0.9)) * 26} gh={mix(700, 490, pr(t, wide, wide + 0.55))} mood="laugh" shade={0} />}
      {t > wide + 0.2 && (
        <g opacity={pr(t, wide + 0.3, wide + 0.6)}>
          {[-1500, -1000, -500, 500, 1000, 1500].map((y) => (
            <Milestone key={y} x={X(y)} k={0.72} big={String(Math.abs(y))} small={y > 0 ? 'CE' : 'BCE'} c={y > 0 ? CE : BCE} />
          ))}
          <Milestone x={X(-1) - 62} k={0.66} big="1" small="BCE" c={BCE} />
          <Milestone x={X(1) + 62} k={0.66} big="1" small="CE" c={CE} />
        </g>
      )}
      <Confetti t={t} a={wd(7, 'here,')} x={X(NOW)} y={560} n={34} v={900} life={2} />
      {/* you, today */}
      {X(NOW) < 2200 && (
        <g transform={`translate(${X(NOW)} 985) scale(${t > wide ? mix(1, 0.8, pr(t, wide, wide + 0.6)) : popIn(t, you - 0.1, 0.45)})`} strokeLinejoin="round">
          <ellipse rx={90} ry={13} fill="#5a3350" opacity=".22" />
          <rect x={-11} y={-340} width={22} height={340} rx={7} fill="url(#lWood)" stroke={INKY} strokeWidth={5} />
          <g transform={`translate(0 -360) rotate(${sn(t, 1.1) * 3})`}>
            <rect x={-165} y={-78} width={330} height={156} rx={26} fill={GOLD} stroke={INKY} strokeWidth={7} />
            <Txt x={0} y={12} s={92} c="#22406a">
              YOU
            </Txt>
            <Txt x={0} y={56} s={34} c="#22406a">
              today
            </Txt>
          </g>
        </g>
      )}
      {/* the cart at 2000 BCE */}
      {cartX > -400 && cartX < 2300 && (
        <g>
          <Cart t={t} x={cartX + (t > wide ? 0 : 250 * (1 - pr(t, wide, wide + 0.6)))} y={mix(1050, 812, pr(t, wide, wide + 0.6))} s={mix(0.86, 0.56, pr(t, wide, wide + 0.6))} feel={t > arrive ? 'happy' : 'calm'} lx={0.8} hop={Math.abs(Math.sin(cl((t - arrive - 0.1) / 1) * Math.PI * 2)) * 60} />
          {t > wide + 0.2 && <Milestone x={cartX} k={0.86} big="2000" small="BCE" c={BCE} w={200} o={pr(t, wide + 0.2, wide + 0.5)} />}
        </g>
      )}
      {/* no year zero, not even under a stone */}
      {t > before + 0.6 && t < bigger && (
        <g transform={`translate(${X(-1) + (X(1) - X(-1)) / 2} 1040) scale(${0.82 * (1 - pr(t, count + 0.1, count + 0.4))})`}>
          <ellipse rx={92} ry={18} fill="#a8866a" opacity={0.7 * lift} />
          <g transform={`rotate(${-46 * lift} -70 0)`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
            <path d="M-88 0Q-84 -66 -20 -74Q58 -78 86 -30Q94 0 80 4H-80Z" fill="url(#cStone)" />
            <path d="M-54 -36Q-30 -56 6 -56" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
          {t > bce + 0.15 && <Butterfly t={t} x={20 - (t - bce) * 60 + sn(t, 0.8) * 20} y={-20 - (t - bce - 0.15) * 330} s={1.1 * popIn(t, bce + 0.15)} />}
        </g>
      )}
      {/* she walks the whole way */}
      {t < era ? (
        <Dee t={t} id={t > you - 0.2 ? 'point' : 'walk'} since={you - 0.2} x={kf(t, [[L(7) - 0.32, 910], [you - 0.2, 860]], lin)} y={mix(1030, 1050, arr)} gh={mix(650, 700, arr)} go={t > you - 0.2 ? 0 : 1} mood="happy2" lx={t > you + 0.5 ? 0 : 0.8} talk={0.4} />
      ) : walking ? (
        <Dee t={t} id="walk" flip x={kf(t, [[era, 860], [before, 1130], [before + 1, 1130], [count, 1130], [bigger, 1180]])} y={1050} gh={700} go={1} mood={t > count ? 'happy2' : 'calm'} />
      ) : stone ? null : (
        t < wide && <Dee t={t} id="point" flip since={arrive - 0.1} x={1450} y={1050} gh={700} mood="happy2" lx={0.8} />
      )}
      <Card t={t} a={era} b={before + 0.1} x={960} y={190} s={100} c={CE}>
        Common Era = CE
      </Card>
      <Card t={t} a={bce + 0.45} b={count + 0.05} x={960} y={190} s={92} c={BCE}>
        no year zero!
      </Card>
      <Card t={t} a={count + 0.1} b={bigger + 0.1} x={960} y={190} s={92} c={BCE}>
        BCE counts backwards
      </Card>
      {t > bigger + 0.15 && t < wide && (
        <Card t={t} a={bigger + 0.15} b={wide} x={960} y={190} s={128} c={BCE} w={860}>
          {`${Math.max(2, Math.min(2000, Math.round((-c + 110) / 10) * 10))} BCE`}
        </Card>
      )}
      {t > wide + 0.25 && (
        <g opacity={pr(t, wide + 0.25, wide + 0.55)}>
          <path d={`M${X(-2000)} 420V385H${X(NOW)}V420`} stroke={INKY} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <Card t={t} a={wide + 0.25} x={960} y={300} s={96} c="#d9481c">
            about 4,000 years
          </Card>
        </g>
      )}
    </g>
  );
};

/** a green tick that pops up */
const Tick: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => (
  <g transform={`translate(${x} ${y}) scale(${popIn(t, a)})`}>
    <circle r={38} fill="#3fae5a" stroke={INKY} strokeWidth={6} />
    <path d="M-17 1L-4 15L19 -13" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/* 8  The cart and the grain are sources of history. So are coins, letters, paintings ... One source can be wrong. So she checks many. */
const S8: React.FC<T> = ({t}) => {
  const word = wd(8, 'sources') - 0.1,
    so = wd(8, 'So') - 0.15,
    coin = wd(8, 'coins,') - 0.15,
    letter = wd(8, 'letters,') - 0.15,
    paint = wd(8, 'paintings,') - 0.15,
    nani = wd(8, "grandparents'") - 0.35,
    one = wd(8, 'One') - 0.2,
    source = wd(8, 'source'),
    wrong = wd(8, 'wrong.'),
    checks = wd(8, 'So', 2) - 0.2;
  const v1 = fly(t, [[L(8) - 0.4, 400, 780, 1.55], [word, 560, 740, 1.42], [so, 600, 730, 1.4], [coin + 0.2, 880, 730, 1.36], [letter + 0.2, 1120, 730, 1.34], [paint + 0.15, 1320, 720, 1.3], [paint + 0.7, 1000, 640, 1.08]]),
    drop = (a: number, h = 620) => {
      const q = cl((t - a) / 0.32);
      return -(1 - q * q) * h - Math.abs(Math.sin(cl((t - a - 0.32) / 0.3) * Math.PI)) * 40;
    },
    TOP = 828;
  const w2 = pr(t, nani, nani + 0.45),
    v2 = fly(t, [[nani, 900, 640, 1.24], [one, 980, 640, 1.16]]);
  const w3 = pr(t, one, one + 0.4),
    rollX = kf(t, [[one, 60], [source + 0.05, 640]], eo),
    v3 = knock(fly(t, [[one, 860, 760, 1.4], [wrong + 0.3, 900, 740, 1.5]]), t, wrong, 12),
    oops = t > wrong;
  const w4 = pr(t, checks, checks + 0.45),
    v4 = fly(t, [[checks, 760, 660, 1.36], [LE(8) + 0.7, 800, 660, 1.26]]),
    stops = [330, 620, 930, 1210],
    tk = (i: number) => checks + 0.3 + i * 0.4,
    lx = kf(t, [[checks, 120], ...stops.flatMap((x, i) => [[tk(i), x], [tk(i) + 0.14, x]] as [number, number][])]),
    items = (
      <g>
        <OldCoin t={t} x={330} y={870} r={62} feel="sad" shade={1} />
        <Shards x={620} y={930} s={0.82} />
        <Letter t={t} x={930} y={936} s={0.68} />
        <Grain t={t} x={1210} y={862} r={70} shade={1} feel="happy" />
      </g>
    );
  return (
    <g>
      <Paint />
      {w2 < 1 && (
        <In id="museum" v={v1}>
          <clipPath id="m8">
            <rect x={-100} y={-100} width={2200} height={990} />
          </clipPath>
          <g clipPath="url(#m8)">
            <Dee t={t} id={t > so ? 'listen' : 'point'} since={so} x={t > so ? 1120 : 960} y={t > so ? 1200 : 1330} gh={t > so ? 760 : 860} flip mood="happy2" talk={t < so ? 0.6 : 0} lx={0.7} shade={0} />
          </g>
          <Stand x={330} y={1000} w={250} />
          <Stand x={650} y={1000} w={210} />
          <Cart t={t} x={330} y={TOP} s={0.72} feel="proud" lx={0.5} hop={Math.sin(cl((t - wd(8, 'cart')) / 0.35) * Math.PI) * 34} />
          <Grain t={t} x={650} y={TOP - 88} r={86} shade={1} feel={t > word ? 'shy' : 'happy'} lx={-0.4} a={Math.sin(cl((t - wd(8, 'grain')) / 0.5) * Math.PI * 2) * 12} />
          <Dome x={330} y={TOP} w={262} h={mix(900, 214, pr(t, word, word + 0.35, ei))} o={pr(t, word, word + 0.2)} />
          <Dome x={650} y={TOP} w={206} h={mix(900, 236, pr(t, word + 0.12, word + 0.47, ei))} o={pr(t, word + 0.12, word + 0.3)} />
          <Sparks t={t} n={t > word + 0.3 && t < so + 0.6 ? 9 : 0} x={210} y={570} w={560} h={240} r={20} />
          {[
            [coin, 960],
            [letter, 1270],
            [paint, 1590],
          ].map(([a, x], i) => (
            <g key={i}>
              <Stand x={x} y={1000} w={i === 2 ? 270 : 220} k={popIn(t, a - 0.25)} />
              {t > a && (
                <g transform={`translate(0 ${drop(a)})`}>
                  {i === 0 ? <OldCoin t={t} x={x} y={TOP - 84} r={84} feel="proud" lx={-0.6} a={(1 - cl((t - a) / 0.32)) * 300} /> : i === 1 ? <Letter t={t} x={x} y={TOP} s={0.92} /> : <Panel t={t} x={x} y={TOP} s={0.86} />}
                </g>
              )}
              <Poof t={t} a={a + 0.3} x={x} y={TOP} r={105} n={8} c="#ffffff" seed={i} />
            </g>
          ))}
        </In>
      )}
      <Pop t={t} a={word} b={so + 0.3} x={800} y={150} s={104} c={GOLD}>
        sources of history
      </Pop>
      {w2 > 0 && w3 < 1 && (
        <Iris id="i8a" x={600} y={620} p={w2} c="#e6dcff">
          <In id="archive" v={v2}>
            <clipPath id="t8">
              <rect x={-100} y={-100} width={2200} height={1076} />
            </clipPath>
            <g clipPath="url(#t8)">
              <Nani t={t} x={560} y={990} s={1.42} />
              <Dee t={t} id="listen" x={1390} y={1290} gh={960} flip mood="happy2" lx={0.8} ly={0.1} a={sn(t, 2.4) * 1.5} shade={0} />
            </g>
          </In>
          {/* her story, a ribbon of small pictures */}
          {(() => {
            const n = pr(t, nani + 0.2, nani + 0.9),
              y = (q: number) => 330 + Math.sin(q * 5 + t * 2.4) * 54;
            let d = '';
            for (let i = 0; i <= 24; i++) d += `${i ? 'L' : 'M'}${790 + (i / 24) * 410 * n} ${y(0.24 + (i / 24) * 0.76 * n)}`;
            return (
              <g>
                {n > 0.1 && (
                  <g>
                    <path d={d} stroke={INKY} strokeWidth={42} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    <path d={d} stroke="#ffe08a" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                )}
                {[12, 18, 25].map((r, i) => (
                  <circle key={r} cx={690 + i * 36} cy={590 - i * 70 + sn(t, 1.2, i * 0.2) * 5} r={r * popIn(t, nani + 0.1 + i * 0.09)} fill="#ffe08a" stroke={INKY} strokeWidth={5} />
                ))}
                {[0.24, 0.5, 0.76, 1].map((q, i) => (
                  <g key={i} transform={`translate(${660 + q * 540} ${y(q)}) scale(${popIn(t, nani + 0.3 + i * 0.17)}) rotate(${sn(t, 2.2, i * 0.3) * 6})`}>
                    <circle r={82} fill={['#dff3ff', '#fff1cf', '#e8f7d8', '#ffe3d2'][i]} stroke={INKY} strokeWidth={8} />
                    {i === 0 ? <ToyBoat t={t} /> : i === 1 ? <Mango x={-4} y={48} s={0.5} /> : i === 2 ? <Jar x={0} y={56} s={0.5} /> : <Cart t={t} x={-6} y={38} s={0.44} feel="happy" shade={0} />}
                  </g>
                ))}
              </g>
            );
          })()}
        </Iris>
      )}
      {w3 > 0 && w4 < 1 && (
        <Iris id="i8b" x={960} y={760} p={w3}>
          <In id="museum" v={v3}>
            <Cart t={t} x={1190} y={1000} s={1.24} feel={oops ? 'proud' : 'shock'} lx={-0.8} a={Math.sin(cl((t - wrong) / 0.5) * Math.PI * 2) * 4} />
            <OldCoin t={t} x={rollX} y={880} r={120} a={(rollX - 640) * 0.48} feel={oops ? 'sad' : 'proud'} wheel={oops ? 0 : 1} arms={t > source && !oops ? 1 : 0} lx={oops ? -0.6 : 0.7} />
          </In>
          <Bubble x={690} y={290} w={760} h={230} tx={640} ty={560} k={popIn(t, source - 0.05)}>
            <Txt x={0} y={26} s={78} c="#3a2a4a">
              I was a wheel!
            </Txt>
          </Bubble>
          <Cross t={t} a={wrong} x={1075} y={200} s={80} />
        </Iris>
      )}
      {w4 > 0 && (
        <Iris id="i8c" x={700} y={700} p={w4}>
          <In id="lab" v={v4}>
            <clipPath id="l8">
              <rect x={-100} y={-200} width={2200} height={968} />
            </clipPath>
            <g clipPath="url(#l8)">
              <Dee t={t} id="compare" x={790} y={1270} gh={900} mood={t > tk(3) ? 'happy2' : 'calm'} lx={cl((lx - 790) / 380, -1, 1)} ly={0.6} shade={0} />
            </g>
            {items}
            <Lens id="ls8" x={lx} y={850} r={132}>
              <g transform={`scale(1.75) translate(${-lx} -868)`}>{items}</g>
            </Lens>
            {stops.map((x, i) => (
              <Tick key={x} t={t} a={tk(i) + 0.12} x={x + 60} y={756} />
            ))}
          </In>
        </Iris>
      )}
    </g>
  );
};
/** a small boat for a story */
const ToyBoat: React.FC<T> = ({t}) => (
  <g stroke={INKY} strokeWidth={5} strokeLinejoin="round" transform={`rotate(${sn(t, 1.4) * 6})`}>
    <path d="M0 14V-54L40 4H0" fill="#fff" />
    <path d="M-50 12H52Q40 44 20 44H-20Q-42 44 -50 12Z" fill="#e08a5c" />
    <path d="M-62 48q14 -12 28 0q14 -12 28 0q14 -12 28 0q14 -12 28 0" stroke="#3f9ac0" fill="none" strokeWidth={7} />
  </g>
);

/* 9  Still, the sources of history always leave gaps. We will never know the child's name. But a fire, a dinner, and someone small who liked wheels ... */
const BW = 1180,
  BH = 664,
  BX = 150,
  BY = 290,
  NX = 6,
  NY = 4;
/** the outline of one jigsaw piece; its neighbours have the same knobs */
const piece = (i: number, j: number) => {
  const w = BW / NX,
    h = BH / NY,
    side = (a: P, b: P, s: number) => {
      const [dx, dy] = [b[0] - a[0], b[1] - a[1]],
        at = (u: number, k: number) => `${a[0] + dx * u - dy * k * s} ${a[1] + dy * u + dx * k * s}`;
      return s ? `L${at(0.4, 0)}C${at(0.42, 0.06)} ${at(0.3, 0.2)} ${at(0.5, 0.2)}C${at(0.7, 0.2)} ${at(0.58, 0.06)} ${at(0.6, 0)}L${at(1, 0)}` : `L${at(1, 0)}`;
    };
  const hz = (a: number, b: number) => (b <= 0 || b >= NY ? 0 : rnd(a * 3.1 + b * 7.7) > 0.5 ? 1 : -1),
    vt = (a: number, b: number) => (a <= 0 || a >= NX ? 0 : rnd(a * 5.3 + b * 2.9 + 40) > 0.5 ? 1 : -1);
  const p: P[] = [[i * w, j * h], [(i + 1) * w, j * h], [(i + 1) * w, (j + 1) * h], [i * w, (j + 1) * h]];
  return `M${p[0].join(' ')}${side(p[0], p[1], hz(i, j))}${side(p[1], p[2], vt(i + 1, j))}${side(p[2], p[3], -hz(i, j + 1))}${side(p[3], p[0], -vt(i, j))}Z`;
};
const HOLES = ['2,2', '4,1', '0,1', '5,3'];
const Puzzle: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => (
  <g transform={`translate(${BX} ${BY})`}>
    <rect x={-34} y={-34} width={BW + 68} height={BH + 68} rx={22} fill="url(#lWood)" stroke={INKY} strokeWidth={7} />
    <rect x={-6} y={-6} width={BW + 12} height={BH + 12} rx={8} fill="#fff6e2" stroke={INKY} strokeWidth={5} />
    {[...Array(NX * NY)].map((_, n) => {
      const i = n % NX,
        j = Math.floor(n / NX);
      if (HOLES.includes(`${i},${j}`)) return <path key={n} d={piece(i, j)} fill={i === 2 ? '#ddd2f4' : '#eee4d2'} stroke="#b9a68a" strokeWidth={4} strokeDasharray="14 10" />;
      const st = a + rnd(n * 3.7) * (b - a - 0.5),
        q = eo(cl((t - st) / 0.5)),
        w = BW / NX,
        h = BH / NY,
        [cx, cy] = [(i + 0.5) * w, (j + 0.5) * h];
      if (t < st) return null;
      return (
        <g key={n} transform={`translate(${(1 - q) * (rnd(n) * 1500 - 500)} ${(1 - q) * (700 + rnd(n * 5) * 300) - Math.sin(q * Math.PI) * 130}) rotate(${(1 - q) * (rnd(n * 9) * 260 - 130)} ${cx} ${cy})`}>
          <clipPath id={'jg' + n}>
            <path d={piece(i, j)} />
          </clipPath>
          <g clipPath={`url(#jg${n})`}>
            <Pic id="village" x={0} y={0} w={BW} />
            <Shade t={0} x={(2.5 * BW) / NX} y={BH - 16} s={0.86} st={kid.sit(0)} q="" />
          </g>
          <path d={piece(i, j)} fill="none" stroke={INKY} strokeWidth={3.4} />
        </g>
      );
    })}
  </g>
);
const S9: React.FC<T> = ({t}) => {
  const from = L(9) - 0.2,
    gaps = wd(9, 'gaps.') - 0.1,
    never = wd(9, 'We') - 0.25,
    name = wd(9, 'name.') - 0.15,
    but = wd(9, 'But') - 0.15,
    fire = wd(9, 'fire,') - 0.15,
    dinner = wd(9, 'dinner,') - 0.2,
    small = wd(9, 'someone') - 0.3,
    wheels = wd(9, 'wheels.') - 0.1;
  const hx = BX + (2.5 * BW) / NX,
    hy = BY + (2.5 * BH) / NY,
    v = fly(t, [[L(9) - 0.4, 900, 600, 1.02], [gaps, 900, 600, 1.08], [never, 860, 610, 1.1], [name, hx + 170, hy, 1.6]]),
    [sx, sy] = pj(v, hx, hy),
    w2 = pr(t, but, but + 0.5);
  const kx = kf(t, [[small, 560], [LE(9) + 0.7, 1130]], lin),
    v2 = fly(t, [[but, 1420, 760, 1.5], [dinner - 0.1, 1380, 780, 1.52], [small + 0.5, 760, 800, 1.5], [LE(9) + 0.7, 960, 800, 1.42]]),
    warm = (a: number) => popIn(t, a, 0.5);
  return (
    <g>
      <Paint />
      {w2 < 1 && (
        <g>
          <In id="archive" v={v}>
            <Puzzle t={t} a={from} b={gaps} />
            <clipPath id="t9">
              <rect x={-100} y={-100} width={2200} height={1072} />
            </clipPath>
            <g clipPath="url(#t9)">
              <Dee t={t} id="think" x={1590} y={1500} gh={1080} mood={t > never ? 'worry' : 'calm'} lx={-0.8} ly={0.2} flip={false} a={sn(t, 3) * 1} shade={0} />
            </g>
            {t > gaps &&
              HOLES.map((h, i) => {
                const [a, b] = h.split(',').map(Number),
                  k = popIn(t, gaps + i * 0.1);
                return i === 0 && t > never ? null : (
                  <g key={h} transform={`translate(${BX + ((a + 0.5) * BW) / NX} ${BY + ((b + 0.5) * BH) / NY + 34}) scale(${k * (1 + 0.07 * sn(t, 0.9, i * 0.2))})`}>
                    <Txt x={0} y={0} s={100} c="#8d7fd0">
                      ?
                    </Txt>
                  </g>
                );
              })}
          </In>
          {t > never + 0.2 && (
            <g transform={`translate(${sx + 470} ${sy - 60}) rotate(${-3 + sn(t, 2.4) * 1.5}) scale(${popIn(t, never + 0.5, 0.45)})`}>
              <rect x={-292} y={-122} width={600} height={260} rx={20} fill="#5a3a6a" opacity=".2" />
              <rect x={-300} y={-134} width={600} height={260} rx={20} fill="#fffaf0" stroke={INKY} strokeWidth={7} />
              <Txt x={-120} y={-18} s={76} c="#3a2a4a">
                name:
              </Txt>
              <path d="M-250 66H250" stroke="#8d7fd0" strokeWidth={8} strokeDasharray="30 18" strokeLinecap="round" />
              <Txt x={120} y={44} s={130} c="#8d7fd0" o={pr(t, name - 0.1, name + 0.15)}>
                ?
              </Txt>
            </g>
          )}
          {t > never + 0.3 && (
            <Txt x={sx} y={sy + 50} s={150 * (1 + 0.05 * sn(t, 0.9))} c="#8d7fd0">
              ?
            </Txt>
          )}
        </g>
      )}
      {w2 > 0 && (
        <Iris id="i9a" x={sx} y={sy} p={w2} c="#ffe08a">
          <In id="village" v={v2}>
            <rect x={-200} y={-200} width={2400} height={1500} fill="#ffb45a" opacity=".16" />
            <Glow x={1508} y={780} r={Math.max(0, warm(fire)) * (330 + 20 * sn(t, 0.4))} c="#ffd070" o={0.85} />
            <Fire t={t} x={1508} y={828} s={0.47 * warm(fire)} />
            <Smoke t={t} x={1500} y={390} s={1.1} o={warm(fire)} />
            {/* dinner on a mat, and somebody who made it */}
            <Shade t={t} x={1290} y={962} s={0.96} big hair="bun" st={{...adult.stand(t), chest: [16, -380], head: [26, -458 + sn(t, 1.6) * 3], elbow: [1, 1], hands: [[-62, -252], [128 + sn(t, 1.1) * 14, -262 + sn(t, 1.1, 0.25) * 12]]}} />
            <g transform={`translate(1465 1012) scale(${warm(dinner)})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
              <path d="M-190 0Q0 -44 190 0Q0 40 -190 0Z" fill="#e0a050" />
              <path d="M-140 -2Q0 -30 140 -2" stroke="#fff0c8" strokeDasharray="16 10" fill="none" />
              {[-92, 6, 100].map((x, i) => (
                <g key={x} transform={`translate(${x} ${i === 1 ? 4 : -4})`}>
                  <path d="M-44 -34H44Q40 6 0 6Q-40 6 -44 -34Z" fill="url(#cPot)" />
                  <ellipse cy={-34} rx={44} ry={10} fill={['#ffe08a', '#f6b05a', '#fff4d8'][i]} />
                  <path d={`M-14 ${-52 + sn(t, 1.2, i * 0.3) * 4}q-9 -14 0 -26M12 ${-52 - sn(t, 1.2, i * 0.3) * 4}q-9 -14 0 -26`} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" />
                </g>
              ))}
            </g>
            {t > small - 0.4 && (
              <g>
                <Twine a={knob(kx - 200, 992, 0.42)} b={[kx - 74, 985 - 142]} sag={18} w={4.500} />
                <Cart t={t} x={kx - 200} y={992} s={0.42} roll={(kx - 200) * 2.4} feel="happy" lx={0.8} ly={-0.4} hop={Math.abs(Math.sin(t * 8)) * 3} />
                <Shade t={t} x={kx} y={985} s={1.16} st={kid.walk(t * 1.7, 1)} />
                <Squeak t={t} a={wheels} x={kx - 214} y={890} s={1.1} n={3} every={0.36} />
              </g>
            )}
          </In>
          <Motes t={t} n={34} c="#fff0b8" o={0.9} />
        </Iris>
      )}
    </g>
  );
};

/* 10  So, that toy you lost under the bed? Leave it there. In four thousand years, it is going to make an archaeologist very happy. */
const S10: React.FC<T> = ({t}) => {
  const toy = wd(10, 'toy') - 0.1,
    under = wd(10, 'lost') - 0.05,
    bed = wd(10, 'bed?') - 0.15,
    leave = wd(10, 'Leave') - 0.05,
    earth = wd(10, 'In') - 0.15,
    years = wd(10, 'years,'),
    going = wd(10, 'it', 2) - 0.2,
    happy = wd(10, 'very') - 0.05,
    recap = LE(10) + 1.9;
  const v1 = fly(t, [[L(10) - 0.4, 820, 560, 1.12], [toy, 720, 640, 1.2], [under + 0.3, 560, 860, 1.6]]),
    w2 = pr(t, under, under + 0.5),
    v2 = fly(t, [[under, 1330, 880, 1.6], [earth + 0.4, 1400, 900, 1.6]]),
    hand1 = kf(t, [[bed - 0.25, -200], [bed + 0.4, 700], [leave, 740], [leave + 0.15, 700], [leave + 0.7, -500]]),
    carX = 1080,
    carS = 1.75;
  const v3 = fly(t, [[earth, 960, 540, 1.02], [years, 960, 620, 1.12], [going + 0.4, 960, 760, 1.3]]),
    down = pr(t, earth, earth + 0.35),
    fall = (i: number) => {
      const a = earth + 0.1 + (7 - i) * 0.13,
        q = cl((t - a) / 0.3);
      return t < a ? null : (1 - ei(q)) * -760 - Math.sin(cl((t - a - 0.3) / 0.2) * Math.PI) * 9;
    },
    paint = pr(t, earth + 1.35, earth + 1.6),
    [ex, ey] = pj(v3, 960, 938),
    cs = mix(carS, 0.34 * lim(v3).z, pr(t, earth + 0.1, earth + 0.75));
  const w4 = pr(t, going, going + 0.5),
    v4 = knock(fly(t, [[going, 960, 800, 1.55], [happy, 960, 700, 1.3], [LE(10) + 0.9, 960, 640, 1.1], [recap, 960, 640, 1.12]]), t, happy + 0.05, 10),
    joy = t > happy,
    hop = joy ? Math.abs(sn(t, 0.9)) * 60 : 0;
  const w5 = pr(t, recap - 0.1, recap + 0.4),
    go = (t - recap) * 235;
  return (
    <g>
      <Paint />
      {w2 < 1 && (
        <In id="bedroom" v={v1}>
          <ToyCar t={t} x={560} y={1074} s={0.36} feel={t > toy + 0.3 ? 'shy' : 'sleep'} dust={1} lx={sn(t, 1)} />
          <Sparks t={t} n={t > toy ? 6 : 0} x={420} y={985} w={280} h={70} r={18} />
        </In>
      )}
      {w2 > 0 && t < earth + 0.5 && (
        <Iris id="i10a" x={560} y={900} p={w2} c="#ffe08a">
          {/* under the bed, looking out into the room */}
          <In id="bedroom" v={v2} />
          <path d="M0 640Q960 600 1920 640V1080H0Z" fill="#e6b884" />
          <path d="M0 640Q960 600 1920 640" stroke={INKY} strokeWidth={5} fill="none" />
          <path d="M0 760Q960 716 1920 760M0 920Q960 870 1920 920M330 630L120 1080M900 616L860 1080M1460 624L1640 1080" stroke="#b98452" strokeWidth={5} fill="none" opacity=".7" />
          <path d="M0 700Q960 660 1920 700V1080H0Z" fill="#7a4a6a" opacity=".12" />
          <g stroke={INKY} strokeWidth={6} strokeLinejoin="round">
            <path d="M-20 100H236L222 700Q100 720 -20 700Z" fill="#c78d52" />
            <path d="M196 100L186 704M60 160q12 200 0 480M120 180q-14 180 0 420" strokeWidth={5} fill="none" opacity=".45" />
            <rect x={-20} y={-20} width={1960} height={150} fill="#b98455" />
            {[...Array(8)].map((_, i) => (
              <rect key={i} x={i * 250 - 40} y={-20} width={150} height={122} rx={6} fill="#d9a56e" strokeWidth={5} />
            ))}
            <path d={`M-20 120H1940V${190 + sn(t, 3) * 5}${[...Array(12)].map((_, i) => `Q${1860 - i * 164} ${270 + sn(t, 2.6, i * 0.2) * 9} ${1776 - i * 164} 190`).join('')}V120Z`} fill="#f2b84a" />
          </g>
          {[
            [250, 960, 1.2],
            [640, 760, 0.7],
            [1640, 800, 0.9],
            [1500, 1010, 1.4],
          ].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x + sn(t, 3.3, i * 0.3) * 26} ${y}) scale(${s}) rotate(${sn(t, 3.3, i * 0.3) * 40})`}>
              <circle r={34} fill="#f3ecf6" stroke="#b9a9c8" strokeWidth={5} />
              <path d="M-18 -10q14 -16 28 0M-20 8q18 16 36 -2M-34 -14l-14 -8M30 -18l14 -10M-26 26l-10 12" stroke="#b9a9c8" strokeWidth={4.600} fill="none" strokeLinecap="round" />
            </g>
          ))}
          {t < earth && <ToyCar t={t} x={carX} y={930} s={carS} dust={1} feel={t < bed ? 'sleep' : t < leave ? 'shock' : 'happy'} lx={-0.8} hop={Math.sin(cl((t - bed) / 0.35) * Math.PI) * 46 + Math.abs(Math.sin(cl((t - leave - 0.35) / 0.6) * Math.PI * 2)) * 36} />}
          <Reach x={hand1} y={800} s={0.95} a={4 + (t > leave ? 0 : sn(t, 0.4) * 3)} grab={pr(t, bed + 0.3, leave)} />
          <Motes t={t} n={40} c="#ffffff" o={0.9} />
          <Pop t={t} a={leave} b={earth + 0.1} x={1010} y={430} s={150} c={GOLD}>
            leave it!
          </Pop>
        </Iris>
      )}
      {t > earth && w4 < 1 && (
        <g>
          <rect y={mix(1100, 940, down)} width={1920} height={260} fill="#fdeecb" stroke={INKY} strokeWidth={4} />
          <Strata t={t} m={1} vb={v2} vl={t < earth + 1.35 ? WIDE : v3} fall={fall} />
          {paint > 0 && <In id="layers" v={v3} op={paint} />}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Poof key={i} t={t} a={earth + 0.38 + (7 - i) * 0.13} x={300 + rnd(i) * 1300} y={EDGES[i] + 20} r={150} n={9} c="#fff3d8" seed={i} />
          ))}
          <ToyCar t={t} x={mix(carX, ex, pr(t, earth + 0.1, earth + 0.75))} y={mix(930, ey, pr(t, earth + 0.1, earth + 0.6))} s={cs} feel={t < earth + 0.4 ? 'shock' : 'sleep'} dust={1} shade={0} />
          <Card t={t} a={earth + 0.15} b={going + 0.3} x={960} y={330} s={96} w={1000}>
            {`+ ${comma(4000 * pr(t, earth + 0.2, years, lin))} years`}
          </Card>
        </g>
      )}
      {w4 > 0 && w5 < 1 && (
        <Iris id="i10b" x={960} y={840} p={w4} c="#fff0a0">
          <In id="museum" v={v4}>
            <clipPath id="m10">
              <rect x={-100} y={-300} width={2200} height={1190} />
            </clipPath>
            <g clipPath="url(#m10)">
              <Rays x={960} y={690} c="#fff6d0" o={0.4} a={t * 6} />
              <Dee t={t} id={joy ? 'cheer' : 'compare'} since={joy ? happy : going} x={joy ? 1350 : 1410} y={1440 - hop} gh={joy ? 1010 : 1000} mood={joy ? 'laugh' : 'shock'} lx={-0.9} ly={0.4} flip={false} shade={0} />
            </g>
            <Stand x={960} y={1010} w={430} h={170} label="probably a toy" />
            <ToyCar t={t} x={960} y={818} s={1.02} feel={joy ? 'happy' : 'shy'} lx={joy ? 0 : 0.7} hop={joy ? Math.abs(sn(t, 0.9, 0.25)) * 40 : 0} shade={0} />
            <Dome x={960} y={818} w={400} h={290} />
            <Stand x={520} y={1010} w={270} h={130} />
            <Cart t={t} x={520} y={858} s={0.74} feel="happy" lx={0.8} hop={joy ? Math.abs(sn(t, 0.9, 0.5)) * 36 : 0} />
          </In>
          <Confetti t={t} a={happy + 0.05} x={960} y={420} n={90} v={1500} life={3.2} />
        </Iris>
      )}
      {w5 > 0 && (
        <g>
          <In id="dig_blur" v={fly(t, [[recap - 0.2, 860, 560, 1.16], [recap + 8, 1060, 520, 1.06]])} op={w5} />
          <Recap t={t} a={recap} rows={['Archaeologists study things people left behind.', 'Deeper layers are usually older.', 'BCE years count backwards. There is no year 0.', 'Objects, texts and stories: sources of history.', 'Check many sources. Some gaps always stay.']} />
          <Cart t={t} x={-160 + go} y={1062} s={0.62} roll={go * 1.6} feel="happy" lx={0.8} hop={Math.abs(Math.sin(t * 7)) * 6} />
          <ToyCar t={t} x={-420 + go} y={1062} s={0.62} roll={go * 1.6} feel="happy" lx={0.8} hop={Math.abs(Math.sin(t * 7 + 1)) * 6} />
          <Squeak t={t} a={recap + 1.4} x={-190 + go} y={950} s={0.9} n={6} every={0.9} />
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffc92e', 820, 640]},
  {C: S2, from: ['#8fd0e8', 900, 700]},
  {C: S3, k: 'cut'},
  {C: S4, from: ['#c9b1c6', 960, 700]},
  {C: S5, from: ['#ffe08a', 700, 760]},
  {C: S6, from: ['#bfe8c0', 860, 560]},
  {C: S7, k: 'cut'},
  {C: S8, from: ['#ffc27a', 300, 840]},
  {C: S9, from: ['#b7a8ea', 800, 640]},
  {C: S10, from: ['#ffc92e', 900, 760]},
];
