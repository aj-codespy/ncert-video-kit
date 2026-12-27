// "Who Should Choose Dinner for Ninety Cousins?" One scene per line of script.txt. Things stand in the paintings, in the pixels of the paintings.
import React from 'react';
import {Confetti, Glow, LE, Motes, Place, Poof, Rays, Recap, Roll, Shimmer, Spark, Sparks, back, cl, ei, eio, eo, kf, knock, mix, mixc, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Actor, Arm, BUNTY, Back, COBALT, CORAL, CREAM, Crowd, Five, G, GOLD, HAND, Hand, K, LEELA, MAN, MUSTARD, NAVY, Ninety, PINK, PURPLE, Plate, Rich, Round, SEAT, SKIN, TABLE, TIA, cam, drop, during, hop, isRich, lerp, lin, popIn, spot, toward} from './cast';
import {BigBell, BookFlat, BookUp, Bowl, Bust, Cake, Chair, Clock, Cloche, Cloth, Crown, Curl, Defs, Dinner, DosaBoat, Flag, Food, Frame, Ladle, Leaf, Line, Menu, PeanutGuy, Pot, RingMan, Scales, Scoop, Shots, Slip, Suitcase, Tick, Ticket, Txt, Vase, Word, arc, type Dish} from './props';

type T = {t: number};
/** one full turn about the handle, never thinner than the rim of the bowl */
const spin = (q: number) => {
  const c = Math.cos(q * Math.PI * 2);
  return (c < 0 ? -1 : 1) * Math.max(0.16, Math.abs(c));
};
const ID: View = {cx: 960, cy: 540, z: 1.03};
/** a painting with things pinned to it */
const In: React.FC<{id: string; v?: View; children?: any; op?: number}> = ({id, v = ID, children, op}) => (
  <Place id={id} v={v} d={1} op={op}>
    {children}
  </Place>
);
/** the endless dining table: cx = how far along it we are */
const Long: React.FC<{x: number; y?: number; children?: any; behind?: any; z?: number}> = ({x, y = 790, children, behind}) => (
  <g>
    <Roll id="hall" x={x * 0.55} v={{cx: 960, cy: 540, z: 1.03}} d={1} />
    <g transform={`translate(${-x} 0)`}>{behind}</g>
    <Cloth y={y} x0={-200 - (x % 150)} x1={2150} h={420} />
    <g transform={`translate(${-x} 0)`}>{children}</g>
  </g>
);

/* 0  Bitter gourd ice cream. For ninety people. It is on the menu twice. Who chose this? */
const S0: React.FC<T> = ({t}) => {
  const up = wd(0, 'gourd') - 0.1,
    ninety = wd(0, 'For'),
    menu = wd(0, 'menu') - 0.1,
    twice = wd(0, 'twice'),
    who = wd(0, 'Who') - 0.2;
  const close = () => {
    const p = pr(t, up, up + 0.62, ei),
      k = 1 + 0.05 * pr(t, 0, ninety, lin);
    return (
      <g transform={`translate(960 600) scale(${k}) translate(-960 -600)`}>
        <Place id="hall_blur" v={{cx: 960, cy: 560, z: 1.12}} d={1} />
        <Cloth y={800} />
        <Glow x={960} y={480} r={760} c="#fff4c8" o={0.75 * p} />
        <Scoop t={t} x={960} y={560} s={1.95} f="proud" lx={t < ninety - 0.3 ? sn(t, 1.5) * 0.9 : 0} />
        <Curl t={t} x={640} y={760} h={260} o={0.8 * p} w={18} />
        <Curl t={t + 0.6} x={1290} y={760} h={260} o={0.8 * p} w={18} />
        <Cloche x={960 + p * 420} y={902 - p * 1250} s={3.85} a={p * 24 + (t < up ? Math.sin(t * 40) * 0.5 : 0)} />
        <Sparks t={t} n={7} x={500} y={160} w={900} h={500} r={26} />
      </g>
    );
  };
  const race = () => {
    const x = kf(t, [[ninety - 0.1, 0], [ninety + 0.35, 500], [menu + 0.1, 5400], [who + 0.5, 5900]], eio),
      seen = (X: number) => X - x > -400 && X - x < 2300;
    const items = [...Array(17)].map((_, i) => 420 + i * 430);
    return (
      <g>
        <Long
          x={x}
          behind={<Actor t={t} id="serve" x={x + mix(1250, 1500, pr(t, ninety, who, lin))} y={930 - Math.abs(sn(t, 0.7)) * 14} gh={790} feel="happy" lx={0.5} children={<><ellipse cx={632} cy={222} rx={150} ry={20} fill="url(#nSilver)" stroke={K} strokeWidth={6} /><Scoop t={t} x={632} y={92} s={0.72} /></>} />}
        >
          {items.map((X, i) => {
            if (!seen(X)) return null;
            const o = pr(-X, -x - 1500, -x - 1000, eo);
            return (
              <g key={i}>
                <Dinner x={X} y={920} s={1.15} />
                <Scoop t={t + i} x={X} y={800} s={0.66} lx={t > menu ? 0.4 : -0.5} ly={t > menu ? -0.8 : 0} f={t > menu ? 'happy' : 'proud'} />
                <Cloche x={X + o * 60} y={920 - o * 620} s={1.05} a={o * 26} o={1 - pr(o, 0.7, 1, lin)} />
              </g>
            );
          })}
          {[...Array(33)].map((_, i) => {
            const X = 300 + i * 235;
            return seen(X) ? <Back key={i} t={t} i={i} x={X} y={1235} s={1.1} look={X - x < 1300 ? (i % 2 ? 1 : -1) : 0} a={X - x < 1200 ? (i % 2 ? 5 : -5) : 0} /> : null;
          })}
        </Long>
        <Word t={t} a={wd(0, 'ninety') + 0.05} b={menu - 0.05} x={680} y={170} s={112} c="#d8f59a">
          FOR 90 PEOPLE
        </Word>
        <G x={620} y={mix(-420, 400, pr(t, menu, menu + 0.4, back))} a={sn(t, 2.2) * 2 - 4} s={1.32}>
          <Menu x={0} y={0}>
            <Food d="scoop" y={-48} s={1.15 + 0.12 * hop(t, menu + 0.35)} />
            <Food d="scoop" y={128} s={(1.15 + 0.25 * hop(t, twice)) * popIn(t, twice - 0.05, 0.25)} />
          </Menu>
        </G>
      </g>
    );
  };
  const ask = () => {
    const v = cam(t, [[who, 590, 520, 1.55], [who + 0.35, 620, 520, 1.6], [who + 0.95, 1330, 420, 1.75], [LE(0) + 1, 1300, 400, 2]]);
    return (
      <In id="hall" v={v}>
        <Chair x={1430} y={952} s={0.57} />
        <Actor t={t} id="reign" x={1430} y={950} gh={760} feel="bliss" behind={<Ladle x={50} y={215} t={t} who="leela" glow={0.9} />} />
        <Actor t={t} id="gasp" x={600} y={948} gh={760} feel="shock" lx={t > who + 0.3 ? 0.9 : 0} />
        <Cloth y={962} h={300} />
        <Scoop t={t} x={880} y={925} s={0.62} f="hurt" lx={-1} ly={-0.6} />
        <Scoop t={t} x={330} y={925} s={0.62} f="hurt" lx={1} ly={-0.6} />
        <Sparks t={t} n={6} x={1080} y={300} w={260} h={260} r={20} />
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="0" list={[{a: 0, r: close}, {a: ninety - 0.15, r: race, k: 'whip'}, {a: who, r: ask, x: 700, y: 480}]} />
    </g>
  );
};

/* 1  Ninety cousins, one palace by a lake, six dinners, and one golden ladle ... by six. */
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const CASE = ['#c96a4a', '#3aa89a', '#6f8bb0', '#a9b85a', '#79bde6', '#e0b25a'];
const S1: React.FC<T> = ({t}) => {
  const six = wd(1, 'six'),
    one = wd(1, 'one', 2) - 0.1,
    gold = wd(1, 'golden'),
    cho = wd(1, 'chooses'),
    eve = wd(1, 'everybody') - 0.2,
    kit = wd(1, 'kitchen') - 0.45,
    late = wd(1, 'six', 2);
  const terrace = () => {
    const v = cam(t, [[6.4, 700, 760, 1.5], [wd(1, 'one'), 800, 660, 1.3], [six - 0.2, 960, 540, 1.04], [one + 0.4, 960, 500, 1.08]]),
      go = pr(t, 6.2, wd(1, 'palace') + 0.5, eo);
    return (
      <In id="terrace" v={v}>
        <Shimmer t={t} y0={790} y1={1060} x0={1250} x1={1910} n={34} c="#fff" o={0.6} />
        {[...Array(12)].map((_, i) => {
          const X = 1235 - i * 118 - (1 - go) * 1700;
          return (
            <g key={i}>
              <Suitcase x={X} y={1000 - Math.abs(Math.sin(t * 9 + i)) * 7 * (1 - go)} c={CASE[i % 6]} s={0.92} a={(1 - go) * 9 * Math.sin(t * 8 + i)} />
              {i % 1 === 0 && t > wd(1, 'cousins') + 0.4 && <Arm x={X + 4} y={1260 - 60 * pr(t, wd(1, 'cousins') + 0.4 + i * 0.05, wd(1, 'cousins') + 0.8 + i * 0.05, back)} l={190} s={0.86} c={CASE[(i + 3) % 6]} fist />}
            </g>
          );
        })}
        {DAYS.map((d, i) => {
          const a = six - 0.25 + i * 0.09,
            p = pr(t, a, a + 0.45, back),
            ring = six + 0.15 + i * 0.13;
          if (t < a) return null;
          const X = 330 + i * 250;
          return (
            <g key={d}>
              <path d={`M${X} -60V${mix(-260, 100, p)}`} stroke={K} strokeWidth={7} />
              <BigBell t={t} x={X} y={mix(-260, 130, p)} s={0.98} swing={t > ring ? Math.sin((t - ring) * 11) * 17 * Math.exp(-(t - ring) * 1.6) : 0} />
              <Txt x={X} y={mix(-260, 130, p) + 84} s={36} c={NAVY}>{d}</Txt>
            </g>
          );
        })}
      </In>
    );
  };
  const dishes: Dish[] = ['dosa', 'gourd', 'pizza'];
  const kitchen = () => {
    const v = cam(t, [[one, 760, 440, 1.5], [gold + 0.4, 850, 400, 1.75], [wd(1, 'Whoever'), 930, 470, 1.35], [cho + 0.6, 1040, 560, 1.22]]);
    const s = 800 / 1335,
      hx = 700 + (470 - 290) * s,
      hy = 950 + (780 - 1316) * s,
      tilt = 34 * pr(t, cho - 0.25, cho + 0.12, back) - 34 * 0,
      g = (tilt * Math.PI) / 180,
      bx = hx + Math.sin(g) * 324 * s,
      by = hy - Math.cos(g) * 324 * s,
      hit = pr(t, cho, cho + 0.3, eo);
    return (
      <In id="kitchen" v={v}>
        <Rays x={hx} y={by} c="#fff3b0" o={0.4 * pr(t, gold - 0.2, gold + 0.3) * (1 - pr(t, cho - 0.4, cho))} a={t * 8} r={600} />
        <Actor t={t} id="judge" x={700} y={950} gh={800} feel={t > cho ? 'keen' : 'happy'} lx={t > gold ? 0.8 : 0} ly={t > gold ? 0.2 : 0} />
        <g transform={`rotate(${tilt} ${hx} ${hy})`}>
          <Ladle x={hx} y={hy - 324 * s} s={s} t={t} who={t < gold + 0.2 ? 'none' : 'judge'} turn={t > gold - 0.1 && t < gold + 0.7 ? spin((t - gold + 0.1) / 0.8) : 1} glow={0.6} />
        </g>
        <Hand x={hx + 2} y={hy + 20} s={0.62} a={6} fist skin="#da9b6a" />
        <Cloth y={962} h={260} x0={-100} />
        {dishes.map((d, i) => {
          const X = 1090 + i * 270,
            on = i === 0;
          return (
            <g key={d}>
              {on && <Glow x={X} y={930} r={230} c="#ffe48a" o={hit} />}
              <Dinner x={X} y={1010 - (on ? hop(t, cho + 0.1, 0.45) * 110 : 0)} s={0.98 + (on ? 0.12 * hit : -0.06 * hit)} d={d} ds={1.1} a={on ? sn(t, 0.3) * 4 * hop(t, cho + 0.1, 0.45) : 0} />
            </g>
          );
        })}
        {hit > 0 && [...Array(7)].map((_, i) => <Spark key={i} x={mix(bx, 1090, i / 6)} y={mix(by, 920, i / 6) - Math.sin((i / 6) * 3.14) * 70} r={22 * hop(t, cho - 0.05 + i * 0.05, 0.4)} c="#ffd23a" />)}
      </In>
    );
  };
  const above = () => {
    const v = cam(t, [[eve, 960, 540, 1.7], [eve + 0.8, 960, 540, 1.05], [kit + 0.5, 960, 540, 1.1]]);
    return (
      <In id="above" v={v}>
        {[...Array(9)].map((_, k) => <Round key={k} k={k} />)}
        <Ninety
          t={t}
          f={(i) => (t > eve + 0.25 + dist(SEAT(i)) * 0.0006 ? 'none' : 'oh')}
          look={(i, p) => toward(p, [960, 540])}
          food={(i) => {
            const a = eve + 0.25 + dist(SEAT(i)) * 0.0006;
            return t > a ? <Food d="dosa" s={0.44 * popIn(t, a, 0.3)} a={-12} /> : null;
          }}
        />
        <Ladle x={960} y={mix(250, 420, 1)} s={0.36} t={t} a={sn(t, 2) * 5} who="judge" />
      </In>
    );
  };
  const clock = () => {
    const v = cam(t, [[kit, 1080, 420, 1.35], [late - 0.2, 1080, 430, 1.42], [late + 0.4, 1060, 440, 1.5], [LE(1) + 1, 1060, 440, 1.6]]),
      h = kf(t, [[kit, 17.2], [late, 18]], (x) => x * x);
    return (
      <In id="kitchen" v={knock(v, t, late, 9)}>
        <Clock x={800} y={420} r={205} h={h} ring={t > late && t < late + 0.8 ? t : 0} />
        <Actor t={t} id="watch" x={1310} y={960} gh={840} feel={t > late ? 'open' : 'keen'} wide={0.7} lx={t < late - 0.4 ? -0.3 : -0.9} ly={t < late - 0.4 ? 0.9 : -0.1}>
          <circle cx={392} cy={520} r={26 + 60 * hop(t, late - 0.7, 0.5)} fill="none" stroke="#fff" strokeWidth={8} opacity={hop(t, late - 0.7, 0.5)} />
        </Actor>
        <Cloth y={975} h={220} x0={-100} />
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="1" list={[{a: 0, r: terrace}, {a: one, r: kitchen, x: 960, y: 200, c: GOLD}, {a: eve, r: above, k: 'up'}, {a: kit, r: clock, k: 'down'}]} />
    </g>
  );
};
const dist = (p: P) => Math.hypot(p[0] - 960, p[1] - 540);

/* 2  Tia is cousin number ninety, the youngest, always served last. She only wants one dosa ... */
const S2: React.FC<T> = ({t}) => {
  const num = wd(2, 'ninety'),
    last = wd(2, 'last'),
    dosa = wd(2, 'dosa') - 0.3,
    hard = wd(2, 'How') - 0.25;
  const TX = 5560;
  const table = () => {
    const x = kf(t, [[16.8, 0], [num - 0.1, 4560], [num + 0.5, 4620], [last, 4640], [dosa + 0.5, 4660]], eio),
      z = 1 + 0.34 * pr(t, num + 0.2, wd(2, 'youngest') + 0.6) + 0.1 * pr(t, last, dosa + 0.4),
      seen = (X: number) => X - x > -300 && X - x < 2250,
      pea = pr(t, last + 0.02, last + 0.34, (q) => q * q),
      spoon = pr(t, wd(2, 'always') - 0.2, wd(2, 'served')) * (1 - pr(t, last + 0.5, last + 0.95, ei));
    return (
      <g transform={`translate(960 640) scale(${z}) translate(-960 ${-640 - (z - 1) * 150})`}>
        <Long
          x={x}
          y={800}
          behind={<><Chair x={TX} y={1176} s={0.62} c="plain" /><Actor t={t} id="hope" x={TX} y={1172} gh={820} feel={t < num ? 'calm' : t < last - 0.3 ? 'happy' : t < last + 0.9 ? 'worry' : 'calm'} lx={t < num + 0.4 ? -0.8 : t < last - 0.3 ? 0 : 0.1} ly={t > last - 0.2 ? 0.9 : t > wd(2, 'served') - 0.2 ? -0.9 : 0} /></>}
        >
          {[...Array(14)].map((_, i) => {
            const n = 77 + i,
              X = TX - (90 - n) * 395;
            if (!seen(X)) return null;
            const me = n === 90;
            return (
              <g key={n}>
                <Dinner x={X} y={945} s={1.15} d={me ? undefined : (['noodles', 'pizza', 'curry', 'dosa'] as Dish[])[i % 4]} rim={me ? CORAL : undefined} ds={1.25}>
                  {me && pea > 0 && <Food d="pea" x={sn(t, 1.4) * 14 * pea} y={mix(-80, -20, pea) - 34 * hop(t, last + 0.34, 0.25)} s={0.8} />}
                </Dinner>
                <G x={X + 158} y={968} s={0.92 + (me ? 0.35 * popIn(t, num - 0.05) : 0)}>
                  <path d="M-6 0V-92H6V0Z" fill="url(#nWood)" stroke={K} strokeWidth={4} />
                  <path d="M-46 -150H46V-84H-46Z" fill={me ? CORAL : '#fff'} stroke={K} strokeWidth={5} strokeLinejoin="round" />
                  <Txt x={0} y={-101} s={48} c={me ? '#fff' : COBALT}>{n}</Txt>
                </G>
              </g>
            );
          })}
          {[...Array(20)].map((_, i) => {
            const X = 150 + i * 235;
            return seen(X) && X < TX - 620 ? <Back key={i} t={t} i={i + 3} x={X} y={1240} s={1.05} look={sn(t, 3, rnd(i))} /> : null;
          })}
          {spoon > 0 && (
            <G x={TX + 24 + (1 - spoon) * 560} y={868 - (1 - spoon) * 460} a={mix(10, -26, pr(t, last - 0.35, last))}>
              <g stroke={K} strokeWidth={5} strokeLinejoin="round">
                <path d="M40 -12L330 -150L342 -126L52 16Z" fill="url(#nSilver)" />
                <path d="M-66 -8Q-60 46 0 46Q60 46 66 -8Z" fill="url(#nSilver)" />
                <ellipse cy={-8} rx={66} ry={15} fill="#dfe8ee" />
                {t < last && <circle cy={-14} r={15} fill="#8cc63f" />}
              </g>
            </G>
          )}
        </Long>
      </g>
    );
  };
  const land = () => {
    const x = mix(520, 1120, pr(t, dosa, hard + 0.5, lin)),
      bob = sn(t, 1.7) * 10,
      v = cam(t, [[dosa, x, 620, 1.45], [dosa + 0.8, x, 600, 1.3], [hard + 0.4, x, 600, 1.12]]);
    return (
      <In id="dosaland" v={v}>
        <Shimmer t={t} y0={690} y1={880} n={36} c="#fff" o={0.8} />
        <Sparks t={t} n={8} x={200} y={80} w={1500} h={500} r={22} />
        <G x={x} y={0} a={sn(t, 1.7, 0.1) * 1.6}>
          <DosaBoat t={t} x={0} y={850 + bob} s={1} />
          <Actor t={t} id="hope" x={20} y={972 + bob} gh={940} shadow={false} feel={t > dosa + 0.6 ? 'grin' : 'happy'} lx={0.5} ly={-0.2} />
        </G>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - 330 - i * 46 - ((t * 60) % 46)} ${900 + bob + i * 8}q22 -14 44 0`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.9 - i * 0.2} />)}
        <path d="M-100 930Q500 900 960 912T2020 900V1200H-100Z" fill="#f6eedd" opacity=".55" />
      </In>
    );
  };
  const back2 = () => {
    const roll = pr(t, wd(2, 'can') - 0.1, LE(2) + 0.5, (q) => q * q);
    return (
      <g>
        <Place id="hall_blur" v={{cx: 960, cy: 600, z: 1.3 + 0.03 * (t - hard)}} d={1} />
        <Chair x={960} y={1660} s={1.15} c="plain" />
        <Actor t={t} id="hope" x={960} y={1660} gh={1560} feel={roll > 0.1 ? 'worry' : 'keen'} lx={roll * 0.9} ly={0.9} a={roll * 5} />
        <Cloth y={935} h={300} />
        <Dinner x={960} y={1010} s={2} rim={CORAL} />
        <Food d="pea" x={960 + roll * 620} y={990 - 12 * hop(t, hard + 0.45, 0.2) - 40 * hop(roll, 0.28, 0.2)} s={2} a={roll * 720} />
      </g>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="2" list={[{a: 0, r: table}, {a: dosa, r: land, x: 960, y: 800, c: '#ffd98a'}, {a: hard, r: back2, x: 960, y: 900}]} />
    </g>
  );
};

/* 3  Monday belongs to Leela, the eldest. The ladle was her father's ... a monarchy. */
const S3: React.FC<T> = ({t}) => {
  const fa = wd(3, 'father\'s'),
    mo = wd(3, 'mother\'s'),
    ruler = wd(3, 'ruler'),
    inh = wd(3, 'inherits'),
    mon = wd(3, 'monarchy');
  const v = cam(t, [[26, 1330, 560, 1.55], [wd(3, 'The') - 0.2, 1330, 520, 1.5], [fa, 860, 470, 1.45], [mo + 0.3, 560, 460, 1.45], [ruler - 0.2, 620, 470, 1.4], [inh + 0.9, 1130, 500, 1.18], [mon, 960, 540, 1.04], [LE(3) + 1, 980, 540, 1.08]]);
  const LX = 1360,
    LY = 990,
    H = 800,
    hand = spot('reign', LX, LY, H, HAND.staff),
    F1: P = [420, 380],
    F2: P = [840, 380];
  // the ladle goes from picture to picture, then into her hand
  const s0 = 0.22,
    a1 = inh - 0.1,
    a2 = inh + 0.45,
    s1 = H / 1335,
    end: P = [hand[0], hand[1] - 130 * s1];
  const j1 = arc(t, a1, 0.42, [F1[0] + 92, F1[1] - 50], [F2[0] + 92, F2[1] - 50], 110),
    j2 = arc(t, a2, 0.5, [F2[0] + 92, F2[1] - 50], end, 210);
  const inHand = t >= a2 + 0.5;
  const crown = drop(t, ruler - 0.1 + 1.6, 0.45),
    ck = t > ruler + 1.5;
  return (
    <g>
      <Defs />
      <In id="gallery" v={v}>
        <Motes t={t} n={24} c="#fff" o={0.8} r={4} />
        {t > fa - 0.4 && (
          <Frame id="f3b" x={F2[0]} y={F2[1]} w={250} h={320} a={Math.sin((t - fa + 0.4) * 6) * 9 * Math.exp(-(t - fa + 0.4) * 1.8)} s={popIn(t, fa - 0.4)} bg="#ece2f6">
            <G y={36} x={-22}><Bust who="father" t={t} /></G>
          </Frame>
        )}
        {t > mo - 0.4 && (
          <Frame id="f3a" x={F1[0]} y={F1[1]} w={250} h={320} a={Math.sin((t - mo + 0.4) * 6) * 9 * Math.exp(-(t - mo + 0.4) * 1.8)} s={popIn(t, mo - 0.4)} bg="#f7ecd6">
            <G y={36} x={-22}><Bust who="grandma" t={t} /></G>
          </Frame>
        )}
        {t > fa && t < mo && <Ladle x={F2[0] + 92} y={F2[1] - 50} s={s0 * popIn(t, fa)} t={t} glow={1} />}
        {t >= mo && t < a1 && <Ladle x={F1[0] + 92} y={F1[1] - 50} s={s0 * popIn(t, mo)} t={t} glow={1} />}
        {t > wd(3, 'power') - 0.1 && (
          <Frame id="f3c" x={1640} y={270} w={130} h={150} s={popIn(t, wd(3, 'power') - 0.1)} a={sn(t, 1.9) * 3} bg="#e2f1fa">
            <G y={6} s={0.52}><Bust who="baby" t={t} /></G>
          </Frame>
        )}
        <Chair x={LX} y={LY + 4} s={H / 1335} />
        <Actor t={t} id="reign" x={LX} y={LY} gh={H} feel={inHand ? 'grin' : t > fa - 0.4 && t < inh ? 'happy' : 'calm'} lx={t > fa - 0.3 && !inHand ? -0.9 : 0} ly={t > fa - 0.3 && !inHand ? -0.3 : ck && crown < 1 ? -0.8 : 0} behind={inHand ? <Ladle x={50} y={205} t={t} who="leela" glow={0.7 * (1 - pr(t, a2 + 0.5, a2 + 1.6))} /> : null}>
          {ck && <Crown x={371} y={mix(-700, 34, crown)} s={1.15} />}
        </Actor>
        {t >= a1 && t < a2 && <Ladle x={j1.p[0]} y={j1.p[1]} s={s0} a={j1.q * 360} t={t} glow={1} />}
        {t >= a2 && !inHand && <Ladle x={j2.p[0]} y={j2.p[1]} s={mix(s0, s1, j2.q)} a={j2.q * 360} t={t} glow={1} />}
        {t > a1 && <path d={`M${F1[0] + 92} ${F1[1] - 50}Q${(F1[0] + F2[0]) / 2 + 92} ${F1[1] - 420} ${F2[0] + 92} ${F2[1] - 50}Q${(F2[0] + end[0]) / 2} ${F2[1] - 440} ${end[0]} ${end[1]}`} pathLength={1} strokeDasharray=".018 .022" strokeDashoffset={-0} stroke="#e0a21e" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8 * pr(t, a2 + 0.3, a2 + 0.8)} />}
        {t < fa - 0.2 && <Leaf x={960} y={mix(-200, 400, pr(t, wd(3, 'Monday') - 0.2, wd(3, 'Monday') + 0.25, back))} s={1.15} a={sn(t, 2.6) * 2} sub="DAY 1" o={1 - pr(t, fa - 0.6, fa - 0.25)} c={PURPLE}>MONDAY</Leaf>}
      </In>
      <Word t={t} a={mon - 0.1} x={590} y={690} s={122} c="#fff" edge="#4f2a72">MONARCHY</Word>
    </g>
  );
};

/* 4  Leela asks for advice, and thanks everybody warmly. But she does not have to take it ... an absolute monarchy. */
const ADVICE: Dish[] = ['pizza', 'dosa', 'noodles', 'dosa', 'noodles', 'pizza'];
const S4: React.FC<T> = ({t}) => {
  const ad = wd(4, 'advice'),
    th = wd(4, 'thanks'),
    but = wd(4, 'But'),
    ador = wd(4, 'adores'),
    one = wd(4, 'One'),
    abs = wd(4, 'absolute');
  const v = cam(t, [[35.6, 960, 540, 1.04], [ad, 960, 520, 1.12], [th + 0.8, 960, 480, 1.3], [but, 1160, 540, 1.3], [but + 0.9, 1220, 580, 1.42], [ador - 0.25, 1000, 620, 1.15], [wd(4, 'gourd') + 0.3, 960, 630, 1.14], [one, 960, 500, 1.2], [abs, 960, 440, 1.16], [LE(4) + 1, 960, 450, 1.22]]);
  const LX = 960,
    LY = 950,
    H = 760,
    VX = 1330,
    VY = 942;
  const jobs: [string, string][] = [['MAKES THE RULES', '#3aa89a'], ['CARRIES THEM OUT', '#c96a4a'], ['JUDGES TOO', COBALT]];
  const bow = Math.sin(cl((t - th) / 1.4) * Math.PI) * 5;
  return (
    <g>
      <Defs />
      <In id="hall" v={v}>
        <Chair x={LX} y={LY + 4} s={H / 1335} />
        <Actor t={t} id="reign" x={LX} y={LY} gh={H} a={bow * 0.5} feel={t > one ? 'calm' : t > ador - 0.2 ? 'bliss' : t > th - 0.1 && t < but ? 'grin' : 'happy'} lx={t < but ? sn(t, 2.4) * 0.9 : t < ador ? 0.9 : 0} ly={t < but ? -0.4 : t < ador ? 0.6 : 0.6} behind={<Ladle x={50} y={205} t={t} who="leela" />}>
          <Crown x={371} y={34 - 26 * hop(t, abs, 0.4)} s={1.15 + 0.12 * hop(t, abs, 0.5)} />
        </Actor>
        <G x={VX} y={VY}>
          {[...Array(14)].map((_, i) => {
            const a = ad - 0.3 + i * 0.13,
              q = arc(t, a, 0.85, [-1250 + (i % 7) * 330, 260], [(i - 6.5) * 21, -270 - Math.sin((i / 13) * Math.PI) * 130], 330),
              land = pr(t, a + 0.6, a + 0.85);
            return t < a ? null : (
              <g key={i}>
                {land > 0 && <path d={`M${(i - 6.5) * 4} -140L${q.p[0]} ${q.p[1] + 40}`} stroke="#5c9a4a" strokeWidth={7} opacity={land} />}
                <Slip x={q.p[0]} y={q.p[1]} s={mix(0.9, 0.58, q.q)} a={mix(i * 50, (i - 6.5) * 9, q.q) + sn(t, 0.3, i * 0.3) * 12 * (1 - q.q)} d={ADVICE[i % 6]} />
              </g>
            );
          })}
          <Vase x={0} y={0} s={1.05} />
          {t > but && <Sparks t={t} n={5} x={-150} y={-440} w={300} h={260} r={18} />}
        </G>
        <Actor t={t} id="gasp" x={360} y={950} gh={760} feel={t > wd(4, 'bitter') ? 'shock' : t > but ? 'worry' : 'happy'} lx={0.9} ly={t > ador ? 0.7 : 0} />
        <Cloth y={962} h={300} />
        {(['soup', 'curry', 'crisps', 'scoop'] as Dish[]).map((d, i) => {
          const X = 560 + i * 265,
            on = pr(t, but + 0.8 + i * 0.05, but + 1.3 + i * 0.05, back),
            a = ador - 0.15 + i * 0.26 + (i === 3 ? 0.12 : 0),
            p = pr(t, a, a + 0.4, eo),
            peek = i === 3 ? hop(t, a - 0.4, 0.3) * 0.12 : 0;
          return on <= 0 ? null : (
            <g key={d} opacity={cl(on)}>
              <Dinner x={X} y={1022} s={0.98} d={d} ds={1.05} />
              <Cloche x={X + p * 30} y={1022 - (p + peek) * 330} s={0.7} a={(p + peek) * 24} o={1 - pr(t, a + 0.35, a + 0.75)} />
              {d !== 'scoop' && d !== 'crisps' && <Curl t={t + i} x={X} y={960} h={70} w={8} o={0.7 * p * (1 - pr(t, one - 0.6, one - 0.1))} />}
            </g>
          );
        })}
        {jobs.map(([s, c], i) => {
          const a = one - 0.1 + i * 0.42,
            f = abs - 0.35 + i * 0.1,
            g = pr(t, f, f + 0.35, ei),
            X = [540, 1380, 960][i],
            Y = [330, 330, 150][i];
          return t < a || g >= 1 ? null : (
            <G key={s} x={mix(X, 960, g)} y={mix(Y, 285, g)} s={popIn(t, a) * (1 - g * 0.8)} a={sn(t, 2.2, i * 0.3) * 2}>
              <rect x={-s.length * 15 - 34} y={-40} width={s.length * 30 + 68} height={80} rx={22} fill={c} stroke={K} strokeWidth={6} />
              <Txt x={0} y={14} s={40}>{s}</Txt>
            </G>
          );
        })}
        {t > abs && <Confetti t={t} a={abs} x={960} y={300} n={0} />}
      </In>
      {t < but - 0.2 && <g><Crowd t={t} y={1250 + 260 * pr(t, but - 0.8, but - 0.2, ei)} s={1.05} n={7} rows={1} up={(i) => during(t, ad - 0.6 + (i % 5) * 0.12, th + 0.6, 0.3)} /></g>}
      <Word t={t} a={abs - 0.05} y={120} s={104} c="#fff" edge="#4f2a72">ABSOLUTE MONARCHY</Word>
    </g>
  );
};

/* 5  On Tuesday, Leela takes a nap, and Cousin Bunty takes the ladle ... a dictatorship. */
const S5: React.FC<T> = ({t}) => {
  const nap = wd(5, 'nap'),
    bun = wd(5, 'Bunty'),
    tk = wd(5, 'ladle'),
    rule = wd(5, 'palace') - 0.1,
    sits = wd(5, 'sits') + 0.12,
    no = wd(5, 'no') - 0.2,
    dic = wd(5, 'dictatorship');
  const terrace = () => {
    const v = cam(t, [[46.9, 700, 560, 1.12], [nap, 480, 700, 1.5], [bun, 560, 700, 1.45], [tk, 560, 690, 1.55], [rule + 0.5, 760, 690, 1.35]]);
    const LX = 200,
      LY = 1030,
      H = 660,
      s = H / 1335,
      inn = pr(t, bun - 0.75, bun + 0.35, eo),
      out = pr(t, tk + 0.3, rule + 0.5, ei),
      SX = mix(1500, 560, inn) + out * 900,
      flip = t < tk + 0.28,
      step = Math.abs(sn(t, 0.62)) * 12 * (inn < 1 || out > 0 ? 1 : 0),
      hs = spot('sneak', SX, 1000 - step, 700, HAND.fistB, flip),
      hl = spot('reign', LX, LY, H, HAND.staff),
      g = pr(t, tk - 0.15, tk + 0.25),
      gone = t > tk - 0.15,
      lp = lerp([hl[0], hl[1] - 130 * s], [hs[0], hs[1] - 210 * s], g);
    return (
      <In id="terrace" v={v}>
        <Shimmer t={t} y0={790} y1={1060} x0={1250} x1={1910} n={34} c="#fff" o={0.6} />
        {!gone && <Ladle x={hl[0]} y={hl[1] - 130 * s} s={s} t={t} who="leela" />}
        {t > tk - 0.1 && (
          <G x={hl[0]} y={hl[1] - 150 * popIn(t, tk - 0.1, 0.3)} s={0.62}>
            <path d="M-8 -40V470H8V-40Z" fill="url(#nWood)" stroke={K} strokeWidth={5} />
            <path d="M-26 40Q-34 -120 0 -200Q34 -120 26 40Q0 60 -26 40Z" fill="#3aa89a" stroke={K} strokeWidth={6} />
            <path d="M-10 44Q-14 -100 0 -196Q14 -100 10 44" fill="none" stroke={K} strokeWidth={4} />
          </G>
        )}
        <Actor t={t} id="reign" x={LX} y={LY} gh={H} a={3 + sn(t, 3.4) * 1.2} feel={t > tk + 0.1 ? 'bliss' : t > nap - 0.5 ? 'calm' : 'happy'} shut={t > nap - 0.5 ? 1 : pr(t, nap - 1.2, nap - 0.5)}>
          <Crown x={371 + 22 * pr(t, nap, nap + 0.4)} y={34 + 38 * pr(t, nap, nap + 0.4, back)} s={1.15} a={16 * pr(t, nap, nap + 0.4, back)} />
        </Actor>
        {t > nap && [0, 1, 2].map((i) => {
          const p = ((t - nap) * 0.5 + i / 3) % 1;
          return <Txt key={i} x={290 + p * 120 + sn(t, 1.6, i) * 10} y={400 - p * 220} s={34 + p * 50} c={NAVY} o={Math.sin(p * Math.PI)}>Z</Txt>;
        })}
        {t > bun - 0.8 && (
          <>
            {gone && <Ladle x={lp[0]} y={lp[1]} s={s} a={mix(0, flip ? 10 : 8, g)} t={t} who={g > 0.6 ? 'bunty' : 'leela'} glow={0.5 * hop(t, tk - 0.1, 0.9)} />}
            <Actor t={t} id="sneak" x={SX} y={1000 - step} gh={700} flip={flip} feel={out > 0 ? 'grin' : 'sly'} lx={flip ? -0.8 : 0.6} />
          </>
        )}
        <Leaf x={960} y={mix(-200, 250, pr(t, wd(5, 'On') - 0.1, wd(5, 'On') + 0.35, back)) - 1100 * pr(t, nap - 1.3, nap - 0.9, ei)} s={1.1} a={sn(t, 2.6) * 2} sub="DAY 2" c={MUSTARD}>TUESDAY</Leaf>
      </In>
    );
  };
  const hall = () => {
    const v = knock(cam(t, [[rule, 960, 560, 1.25], [sits - 0.2, 960, 560, 1.12], [sits + 0.5, 960, 600, 1.35], [no, 960, 600, 1.3], [no + 0.8, 960, 560, 1.1], [LE(5) + 1, 960, 520, 1.16]]), t, sits + 0.08, 22),
      H = 780,
      s = H / 1335,
      BY = 960,
      flat = pr(t, sits - 0.25, sits - 0.02, ei),
      dn = drop(t, sits - 0.2, 0.42),
      land = t > sits + 0.08,
      sq = hop(t, sits + 0.08, 0.4);
    const signs: [string, number, number, string][] = [['STOP', 330, 905, '#d8323c'], ['ASK', 590, 930, COBALT], ['WAIT', 1390, 925, '#e08a2c'], ['NO', 1630, 900, '#3aa845']];
    return (
      <In id="bookhall" v={v}>
        <Glow x={960} y={265} r={520} c="#fff6d0" o={0.7} />
        <Rays x={960} y={265} c="#ffffff" o={0.28} a={t * 3} r={1200} n={10} />
        <Motes t={t} n={26} c="#fff" o={0.9} />
        {signs.map(([w, X, Y, c], i) => {
          const a = no - 0.35 + i * 0.1,
            f = wd(5, 'stop') - 0.1 + [0, 0.3, 0.45, 0.12][i],
            q = pr(t, f, f + 0.35, (z) => z * z * z);
          return t < a ? null : (
            <G key={w} x={X} y={Y} a={(i < 2 ? -86 : 86) * q} s={popIn(t, a) * 1.1} o={1 - pr(t, f + 0.35, f + 0.65)}>
              <path d="M-9 0V-240H9V0Z" fill="url(#nWood)" stroke={K} strokeWidth={5} />
              <rect x={-96} y={-330} width={192} height={108} rx={18} fill={c} stroke={K} strokeWidth={6} />
              <Txt x={0} y={-256} s={54}>{w}</Txt>
            </G>
          );
        })}
        {flat < 1 && <BookUp t={t} x={960} y={930} s={1.02 * (1 - flat * 0.1)} a={flat * 14} open={0} />}
        {flat >= 1 && <BookFlat t={t} x={960} y={BY} w={760} h={415 * s} sq={sq} say={land ? 1 : 0} fx={-240} />}
        {t > sits - 0.2 && (
          <Actor t={t} id="boss" x={950} y={mix(-60, 966, dn) + sq * 24} gh={H} shadow={false} feel={t < no ? 'grin' : t < dic ? 'sly' : 'calm'} lx={t > no && t < dic ? sn(t, 1.5) * 0.9 : 0} sq={sq} behind={<Ladle x={455} y={60} t={t} a={9} who="bunty" />} />
        )}
        <g opacity={0.8}><Poof t={t} a={sits + 0.08} x={560} y={950} r={230} n={12} c="#fffaf0" /><Poof t={t} a={sits + 0.08} x={1360} y={950} r={230} n={12} c="#fffaf0" seed={4} /></g>
        {t > dic && <Sparks t={t} n={4} x={1080} y={200} w={200} h={200} />}
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="5" list={[{a: 0, r: terrace}, {a: rule - 0.1, r: hall, c: '#e2504c'}]} />
      <Word t={t} a={dic - 0.1} y={120} s={118} c="#ffd76a" edge="#5a3206">DICTATORSHIP</Word>
    </g>
  );
};

/* 6  Dinner is dry toast, with cake for Bunty. Complaints are closed. But on Wednesday, five rich cousins buy the ladle ... */
const S6: React.FC<T> = ({t}) => {
  const dry = wd(6, 'dry'),
    cake = wd(6, 'cake'),
    comp = wd(6, 'Complaints') - 0.15,
    shut = wd(6, 'closed'),
    but = wd(6, 'But') - 0.1,
    five = wd(6, 'five'),
    buy = wd(6, 'buy') - 0.2,
    sec = wd(6, 'second');
  const hall = () => {
    const v = cam(t, [[59.2, 800, 600, 1.12], [cake, 960, 600, 1.08], [cake + 0.6, 1240, 560, 1.35], [comp, 1200, 580, 1.35], [comp + 0.45, 640, 760, 1.75], [but + 0.5, 640, 770, 1.9]]),
      BX = 1440,
      H = 740,
      s = H / 1335,
      roll = pr(t, cake - 0.35, cake + 0.5, eo),
      cl2 = pr(t, shut - 0.05, shut + 0.2, ei);
    return (
      <In id="hall" v={v}>
        <BookFlat t={t} x={BX} y={946} w={700} h={415 * s} say={1} fx={-220} />
        <Actor t={t} id="boss" x={BX - 10} y={950} gh={H} shadow={false} feel={roll > 0.5 ? 'grin' : 'calm'} lx={roll > 0.1 ? -0.9 : 0} ly={0.2} behind={<Ladle x={455} y={60} t={t} a={9} who="bunty" />} />
        <Cloth y={962} h={300} />
        {[...Array(5)].map((_, i) => {
          const a = dry - 0.45 + i * 0.16,
            q = cl((t - a) / 0.34),
            X = 170 + i * 235;
          return (
            <g key={i}>
              <Dinner x={X} y={1020} s={0.95} rim={i === 2 ? CORAL : undefined} />
              {t > a && <Food d="toast" x={X} y={mix(-160, 966, q * q) - 26 * hop(t, a + 0.34, 0.2)} s={1.05} a={(1 - q) * 200 + (i % 2 ? 5 : -6)} />}
            </g>
          );
        })}
        <Cake x={mix(-420, 1150, roll)} y={1020} s={0.86} t={t} a={sn(t, 0.5) * 3 * (1 - roll)} />
        {t > comp && (
          <G x={640} y={mix(-300, 1036, drop(t, comp, 0.4))} s={0.86}>
            <g stroke={K} strokeWidth={6} strokeLinejoin="round">
              <path d="M-170 0V-220H170V0Z" fill="#eef3f8" />
              <path d="M-182 -214H182V-262Q182 -276 168 -276H-168Q-182 -276 -182 -262Z" fill={COBALT} />
              <Txt x={0} y={-228} s={38}>COMPLAINTS</Txt>
              <ellipse cy={-120} rx={96} ry={34} fill="#17305f" />
              <path d={`M-100 ${-122}Q0 ${mix(-196, -34, cl2)} 100 -122Q100 -190 0 -190Q-100 -190 -100 -122Z`} fill="#c9d6e4" />
              {cl2 > 0.9 && <path d="M-60 -90l-10 18M-20 -80l-3 20M22 -80l3 20M62 -90l10 18" fill="none" strokeLinecap="round" />}
              <G y={-30} s={popIn(t, shut + 0.1)}>
                <rect x={-88} y={-24} width={176} height={48} rx={10} fill="#d8323c" />
                <Txt x={0} y={13} s={34}>CLOSED</Txt>
              </G>
            </g>
          </G>
        )}
        {t > comp + 0.2 && <Slip x={640 + 250 * pr(t, shut, shut + 0.6, eo)} y={kf(t, [[comp + 0.2, 480], [shut - 0.08, 800], [shut + 0.3, 720], [shut + 0.7, 960]])} s={0.72} a={90 * pr(t, shut, shut + 0.6)} d="dosa" />}
      </In>
    );
  };
  const balcony = () => {
    const v = cam(t, [[but, 960, 640, 1.2], [five, 960, 600, 1.12], [buy + 0.4, 960, 600, 1.22]]);
    return (
      <In id="balcony" v={v}>
        <Glow x={960} y={600} r={800} c="#fff4c8" o={0.7 * pr(t, five - 0.2, five + 0.3)} />
        <Rays x={960} y={760} c="#ffffff" o={0.35 * pr(t, five - 0.2, five + 0.3)} a={t * 5} r={1200} />
        <Leaf x={960} y={mix(-260, 330, pr(t, wd(6, 'on') - 0.1, wd(6, 'on') + 0.3, back)) - 700 * pr(t, five - 0.25, five + 0.15, ei)} s={1.25} sub="DAY 3" c={PINK}>WEDNESDAY</Leaf>
        {[0, 1, 2, 3, 4].map((i) => (
          <Rich key={i} t={t} i={i} x={960 + (i - 2) * 290} y={mix(1300, 640, pr(t, five - 0.15 + Math.abs(i - 2) * 0.05, five + 0.4 + Math.abs(i - 2) * 0.05, back))} s={1.36} look={t > wd(6, 'cousins') ? 1 : -1} a={sn(t, 2.4) * 1.5} />
        ))}
        <Sparks t={t} n={8} x={250} y={420} w={1400} h={300} r={24} />
      </In>
    );
  };
  const deal = () => {
    const v = cam(t, [[buy, 960, 560, 1.06], [sec, 960, 580, 1.12], [LE(6) + 1, 940, 580, 1.2]]),
      p = pr(t, sec - 0.15, sec + 0.65);
    return (
      <In id="kitchen" v={v}>
        <Actor t={t} id="watch" x={930} y={960} gh={800} feel={p > 0.4 ? 'shock' : 'keen'} lx={t < sec ? sn(t, 0.9) : mix(0.9, -0.9, p)} ly={0.2} />
        <Ladle x={mix(490, 1216, p)} y={mix(262, 330, p)} s={0.72} a={mix(3, 0, p) + hop(p, 0, 1) * 9} t={t} who={p > 0.7 ? 'five' : 'bunty'} />
        <Actor t={t} id="sneak" x={330} y={960} gh={820} feel={p > 0.6 ? 'grin' : 'sly'} lx={0.9} ly={p > 0.8 ? 0.9 : 0.2} />
        <Five t={t} x={1580} y={600} s={1.02} gap={150} look={-1} card={1 - 0.35 * hop(t, buy + 0.3, 1.2)} />
        <G x={1218} y={800 + 60 * (1 - pr(t, sec + 0.35, sec + 0.6))} s={0.62} a={-70} o={pr(t, sec + 0.35, sec + 0.45)}><Hand fist x={0} y={30} s={1} /></G>
        <Cloth y={962} h={260} x0={-100} />
        <Cake x={mix(1130, 640, p)} y={1030} s={0.82} t={t} a={hop(p, 0, 1) * -4} />
        {p > 0.95 && <Sparks t={t} n={4} x={500} y={560} w={280} h={300} r={20} />}
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="6" list={[{a: 0, r: hall}, {a: but, r: balcony, k: 'up'}, {a: buy, r: deal, k: 'down'}]} />
    </g>
  );
};

/* 7  Now a few powerful people decide for everybody: an oligarchy ... The other eighty-five get the smell. */
/** where the 85 stand while the five are up on their balcony, in rings round the middle */
const RING85: P[] = (() => {
  const out: P[] = [];
  for (const [n, rx, ry] of [[22, 500, 252], [28, 640, 330], [35, 780, 408]] as [number, number, number][]) for (let k = 0; k < n; k++) out.push([960 + Math.cos(((k + (n % 2) / 2) / n) * Math.PI * 2) * rx, 462 + Math.sin(((k + (n % 2) / 2) / n) * Math.PI * 2) * ry]);
  return out;
})();
const S7: React.FC<T> = ({t}) => {
  const few = wd(7, 'few'),
    dec = wd(7, 'decide'),
    ev = wd(7, 'everybody') - 0.25,
    oli = wd(7, 'oligarchy'),
    the5 = wd(7, 'The') - 0.15,
    tru = wd(7, 'truffles'),
    fair = wd(7, 'fairly'),
    oth = wd(7, 'other') - 0.3,
    n85 = wd(7, 'eighty-five'),
    sm = wd(7, 'smell');
  const grip = () => {
    const v = cam(t, [[68.4, 960, 640, 1.5], [dec, 960, 600, 1.2], [ev + 0.5, 960, 560, 1.06]]);
    return (
      <In id="balcony" v={v}>
        <Rays x={960} y={420} c="#fff3b0" o={0.5} a={t * 6} r={1300} />
        {[300, 540, 780, 1180, 1430].map((X, i) => <Rich key={i} t={t} i={i} x={X} y={560 + sn(t, 2.8) * 3} s={1.12} card={mix(-0.6, 1, pr(t, dec - 0.1, dec + 0.25, back))} hands={false} look={cl((960 - X) / 300, -1, 1)} />)}
        <Ladle x={980} y={mix(520, 260, pr(t, few - 0.5, few + 0.2, back))} s={1} t={t} who="five" glow={0.8} />
        {[...Array(10)].map((_, i) => {
          const a = few - 0.35 + i * 0.05,
            p = pr(t, a, a + 0.35, back),
            d = i % 2 ? 1 : -1,
            H: P = [980 + d * 34, 560 + i * 44 + 200 * (1 - p)],
            S: P = [980 + d * (300 + (9 - i) * 46), 1230],
            l = Math.hypot(H[0] - S[0], H[1] - S[1]);
          return <Arm key={i} x={S[0]} y={S[1]} l={l} a={(Math.atan2(H[0] - S[0], S[1] - H[1]) * 180) / Math.PI} c={i % 4 > 1 ? '#ff9cc2' : PINK} skin={['#d99762', '#c98650', '#e2a878', '#b87645', '#d08d58'][i >> 1]} fist flip={d > 0} />;
        })}
      </In>
    );
  };
  const above = () => {
    const v = cam(t, [[ev, 960, 540, 2.6], [ev + 0.9, 960, 540, 1.03], [the5 + 0.4, 960, 540, 1.07]]);
    return (
      <In id="above" v={v}>
        <ellipse cx={968} cy={492} rx={196} ry={186} fill="#6b5238" opacity={0.3} />
        <circle cx={960} cy={460} r={186} fill="#fff" stroke={K} strokeWidth={6} />
        <circle cx={960} cy={460} r={162} fill="#ffeef5" stroke={PINK} strokeWidth={10} />
        {[...Array(26)].map((_, i) => <circle key={i} cx={960 + Math.cos((i / 26) * 6.283) * 174} cy={460 + Math.sin((i / 26) * 6.283) * 174} r={9} fill="#fffaf0" stroke={K} strokeWidth={3} />)}
        <Ninety
          t={t}
          r={33}
          pos={(i) => {
            if (isRich(i)) {
              const g = ((i - 60) / 5) * Math.PI * 2 - Math.PI / 2 + t * 0.25;
              return [960 + Math.cos(g) * 108, 460 + Math.sin(g) * 108];
            }
            return RING85[i < 60 ? i : i - 5];
          }}
          f={(i) => (isRich(i) ? 'happy' : 'oh')}
          look={(i, p) => (isRich(i) ? [0, 0] : toward(p, [960, 460]))}
        />
        <G x={960} y={460} a={sn(t, 4) * 12}><Ladle x={0} y={-52} s={0.16} t={t} who="none" glow={1} /></G>
      </In>
    );
  };
  const truffles = () => {
    const v = cam(t, [[the5, 960, 640, 1.32], [tru + 0.4, 960, 640, 1.18], [fair, 960, 680, 1.35], [oth + 0.4, 960, 660, 1.42]]),
      bow = hop(t, wd(7, 'share') - 0.1, 1.2) * 9;
    return (
      <In id="hall" v={v}>
        <Five t={t} x={960} y={640} s={1.04} card={1 - 0.62 * pr(t, tru, tru + 0.4)} look={sn(t, 2.2)} hands={false} />
        <Actor t={t} id="serve" x={1690} y={950} gh={760} flip feel="calm" a={-bow} lx={-0.4} />
        <Cloth y={962} h={300} />
        {[0, 1, 2, 3, 4].map((i) => {
          const X = 960 + (i - 2) * 214,
            a = tru - 0.05 + i * 0.05,
            p = pr(t, a, a + 0.5, eo),
            b = fair - 0.5 + i * 0.24,
            d = cl((t - b) / 0.28);
          return (
            <g key={i}>
              <Dinner x={X} y={1026} s={0.86} rim={PINK} />
              {t > b && <ellipse cx={X - 4 + 26} cy={mix(880, 1014, d * d)} rx={26} ry={10} fill="#8a6350" stroke={K} strokeWidth={4} />}
              <Food d="truffle" x={X - 26} y={1000} s={0.72} />
              <Cloche x={X} y={1026 - p * 420} s={0.58} glass o={1 - pr(t, a + 0.05, a + 0.25)} />
              {t > b + 0.3 && <G x={X + 34} y={942} s={popIn(t, b + 0.3)}><rect x={-44} y={-26} width={88} height={52} rx={26} fill="#fff" stroke={K} strokeWidth={4} /><Txt x={0} y={13} s={36} c={NAVY}>1 g</Txt></G>}
            </g>
          );
        })}
      </In>
    );
  };
  const smell = () => {
    const v = cam(t, [[oth, 960, 540, 1.1], [sm, 960, 560, 1.05], [LE(7) + 1, 960, 580, 1.12]]),
      p = (t - oth) / 2.6,
      X = mix(-200, 1700, p) + sn(t, 1.7) * 60,
      lean = sn(t, 1.9, 0.1);
    const pts = [...Array(30)].map((_, k) => {
      const q = k / 29;
      return [X - q * 1150, 420 + Math.sin(q * 9 - t * 3.4) * 62 * (0.3 + q) + sn(t, 2.3) * 24];
    });
    const d = 'M' + pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L');
    return (
      <In id="hall" v={v}>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} stroke="#ffd2e4" strokeWidth={74} opacity={0.55} />
          <path d={d} stroke={PINK} strokeWidth={30} opacity={0.75} />
          <path d={d} stroke="#fff" strokeWidth={8} opacity={0.8} strokeDasharray="60 50" strokeDashoffset={-t * 120} />
        </g>
        <path d={`M${X} ${pts[0][1]}q70 -6 84 -66q4 -58 -48 -58q-44 6 -36 44q10 26 34 14`} stroke={PINK} strokeWidth={24} opacity={0.75} fill="none" strokeLinecap="round" />
        <Crowd t={t} y={1130} s={1.05} n={8} look={(x) => cl((X - x) / 260, -1, 1)} lean={lean * 1.6} up={(i) => ([2, 23, 26].includes(i) ? pr(t, n85 - 0.4, n85 + 0.1, back) : 0)} what={(i) => <Food d="toast" s={1.05} a={sn(t, 0.7, i) * 14} />} />
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="7" list={[{a: 0, r: grip}, {a: ev, r: above, k: 'cut'}, {a: the5, r: truffles, c: PINK, y: 540}, {a: oth, r: smell, k: 'whip'}]} />
      <Word t={t} a={oli - 0.1} b={the5} y={988} s={118} c="#fff" edge="#b0316c">OLIGARCHY</Word>
      <Word t={t} a={n85 - 0.05} y={150} s={150} c="#fff">85</Word>
    </g>
  );
};

/* the wall of rulers: crown, folded arms, sunglasses, reading desk, and the place that is empty until line 22 */
const WALL: number[] = [350, 655, 960, 1265, 1570];
const Holder: React.FC<{k: number; t: number; read?: number}> = ({k, t, read = 0}) => {
  const st = {stroke: K, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  if (k === 0)
    return (
      <g>
        <path d="M-90 170Q-86 76 0 70Q86 76 90 170Z" fill="url(#nPurple)" {...st} />
        <path d="M-90 170Q-86 76 0 70Q86 76 90 170" fill="none" stroke="#e9dcf4" strokeWidth={8} opacity={0.6} transform="translate(0 16)" />
        <Crown y={44} s={1.05} />
      </g>
    );
  if (k === 1)
    return (
      <g {...st}>
        <path d="M-104 170Q-112 10 -56 -14H56Q112 10 104 170Z" fill={MUSTARD} />
        <path d="M-26 -14L0 60L26 -14Z" fill="#fff" />
        <path d="M-106 70Q-60 40 40 62L52 92Q-40 100 -100 104Z" fill="#e8b545" />
        <path d="M106 72Q60 110 -46 96L-50 66Q30 70 100 40Z" fill="#cf9422" />
        <path d="M-50 66Q-72 58 -78 76Q-72 98 -46 96Z" fill={SKIN} />
        <path d="M-98 142H98V170H-98Z" fill="url(#nRed)" />
      </g>
    );
  if (k === 2)
    return (
      <g>
        {[-1, 0, 1, -0.5, 0.5].map((q, i) => (
          <g key={q} transform={`translate(${q * 74} ${i > 2 ? 84 : 26}) scale(.8)`} {...st}>
            <path d="M-40 -14H40" strokeWidth={6} />
            <path d="M-38 -14H-4V2Q-6 18 -21 18Q-38 16 -38 -14ZM38 -14H4V2Q6 18 21 18Q38 16 38 -14Z" fill="#231a38" />
            <path d="M-31 -6l10 -4M12 -6l10 -4" stroke="#fff" strokeWidth={4} />
          </g>
        ))}
        <path d="M-104 170V132H104V170Z" fill={PINK} {...st} />
      </g>
    );
  if (k === 3)
    return (
      <g {...st}>
        <path d="M-120 -190L-20 -190L60 170H-120Z" fill="#fff8dc" stroke="none" opacity={0.7} />
        <path d="M56 170V20Q56 0 74 0H96V170M60 96H112V170" fill="#b98a5c" />
        <path d="M-44 170L-36 60H-6L2 170Z" fill="url(#nWood)" />
        <path d="M-86 66L-74 32H34L44 66Z" fill="url(#nWood)" />
        <path d="M-78 34Q-50 10 -21 28Q10 10 38 34L30 46Q6 30 -21 44Q-46 30 -72 46Z" fill="#fff" />
        {read > 0 && <path d="M-60 34q18 -8 30 0M-12 34q18 -8 30 0" fill="none" stroke="#9aa6b8" strokeWidth={3} opacity={read} />}
      </g>
    );
  return (
    <g>
      {[...Array(9)].map((_, i) => {
        const g = -Math.PI + ((i + 0.5) / 9) * Math.PI;
        return <G key={i} x={Math.cos(g) * 34} y={150 + Math.sin(g) * 20} a={(g * 180) / Math.PI + 90}><Arm x={0} y={0} l={104} s={0.62} c={['#3aa89a', '#79bde6', '#a9b85a', '#c96a4a', CORAL, '#6f8bb0', '#8fcdb0', MUSTARD, '#8a50b2'][i]} skin={['#d99762', '#c98650', '#e2a878'][i % 3]} /></G>;
      })}
    </g>
  );
};
const BGS = ['#efe4f8', '#fbeccb', '#fde3ee', '#fffbee', '#e3f1fb'];

/* 8  There is one more kind: theocracy ... But Tia has noticed something. Three days, three menus, and nobody asked ... */
const S8: React.FC<T> = ({t}) => {
  const th = wd(8, 'theocracy'),
    but = wd(8, 'But'),
    men = wd(8, 'menus'),
    nob = wd(8, 'nobody') - 0.3,
    ppl = wd(8, 'people');
  const wall = () => {
    const v = cam(t, [[79, 960, 500, 1.1], [th - 0.2, 1265, 400, 1.75], [wd(8, 'religion') + 0.3, 1265, 420, 1.95], [but + 0.7, 960, 540, 1.05], [men + 0.6, 900, 540, 1.12]], 0.6),
      walk = pr(t, but - 0.3, but + 1.1, eo),
      on = (k: number) => (k === 3 ? pr(t, th - 0.4, th + 0.4) * (1 - 0.5 * pr(t, but, but + 0.5)) : pr(t, wd(8, 'Three') - 0.1 + k * 0.32, wd(8, 'Three') + 0.2 + k * 0.32));
    return (
      <In id="gallery" v={v}>
        <Motes t={t} n={22} c="#fff" o={0.8} />
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            {k === 3 && <Glow x={WALL[k]} y={360} r={420} c="#fff6cf" o={0.8 * on(3)} />}
            <Frame id={'f8' + k} x={WALL[k]} y={360} w={224} h={300} lit={0.25 + 0.75 * on(k)} bg={BGS[k]} a={k < 3 ? sn(t, 0.5) * 4 * hop(t, wd(8, 'Three') - 0.1 + k * 0.32, 0.6) : 0}>
              <G y={-16} s={0.94}><Holder k={k} t={t} read={pr(t, wd(8, 'rules'), wd(8, 'rules') + 0.6)} /></G>
            </Frame>
            {k < 3 && t > men - 0.2 && (
              <G x={WALL[k]} y={640} s={popIn(t, men - 0.15 + k * 0.14) * 0.95}>
                <Slip x={0} y={0} s={1.05} d={(['scoop', 'toast', 'truffle'] as Dish[])[k]} a={sn(t, 2, k * 0.3) * 3} />
              </G>
            )}
          </g>
        ))}
        <g opacity={pr(t, but, but + 0.5)}>
          <circle cx={WALL[4]} cy={176} r={8} fill="#fff" stroke={K} strokeWidth={4} />
          <rect x={WALL[4] - 122} y={200} width={244} height={320} rx={8} fill="none" stroke="#a294bd" strokeWidth={5} strokeDasharray="14 14" opacity={0.7} />
        </g>
        {t > but - 0.35 && <Actor t={t} id="idea" x={mix(2150, 1440, walk)} y={1030 - Math.abs(Math.sin(t * 9)) * 12 * (1 - walk)} gh={650} flip feel={t > wd(8, 'noticed') ? 'keen' : 'calm'} lx={-0.8} ly={-0.3} />}
      </In>
    );
  };
  const ninety = () => {
    const v = cam(t, [[nob, 960, 540, 1.5], [nob + 0.7, 960, 520, 1.05], [LE(8) + 1, 960, 510, 1.1]]);
    return (
      <In id="gallery" v={v}>
        {[...Array(90)].map((_, i) => {
          const X = 262 + (i % 15) * 100,
            Y = 126 + Math.floor(i / 15) * 103,
            a = ppl - 0.2 + ((i * 37) % 90) * 0.008,
            p = popIn(t, a, 0.3);
          return (
            <g key={i}>
              <rect x={X - 44} y={Y - 44} width={88} height={88} rx={7} fill="url(#nWood)" stroke={K} strokeWidth={4} />
              <rect x={X - 35} y={Y - 35} width={70} height={70} fill="#fffaf0" stroke={K} strokeWidth={3} />
              {p > 0 && <Plate t={t} i={i} x={X} y={Y + 2} r={29 * p} f={i === TIA ? 'sad' : i % 4 ? 'ok' : 'oh'} lx={0} ly={0} />}
              {i === 40 && t > ppl + 0.4 && <Hand x={X + 38} y={Y + 24} s={0.5 * popIn(t, ppl + 0.4)} a={18 + sn(t, 0.45) * 22} />}
            </g>
          );
        })}
        <Actor t={t} id="idea" x={960} y={1150} gh={640} feel={t > ppl ? 'happy' : 'worry'} lx={t > ppl ? 0.3 : 0} ly={-0.9} />
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="8" list={[{a: 0, r: wall}, {a: nob, r: ninety, k: 'down', d: 0.6}]} />
      <Word t={t} a={th + 0.05} b={but - 0.1} y={960} s={116} c="#fff" edge="#5a4c86">THEOCRACY</Word>
    </g>
  );
};

/* 9  So on Thursday, all ninety take hold of the ladle together ... That is democracy. */
const PHYL = (i: number, t: number, r0 = 230): P => {
  const r = Math.sqrt(r0 * r0 + ((i + 0.5) / 90) * (470 * 470 - r0 * r0)),
    g = i * 2.39996 + t * 0.22;
  return [960 + Math.cos(g) * r * 1.55, 545 + Math.sin(g) * r * 0.98];
};
const S9: React.FC<T> = ({t}) => {
  const all = wd(9, 'all'),
    hold = wd(9, 'take') - 0.1,
    now = wd(9, 'Now') - 0.25,
    ppl = wd(9, 'people'),
    dem = wd(9, 'democracy');
  const above = () => {
    const v = cam(t, [[92.2, 960, 540, 1.04], [all, 960, 540, 1.06], [hold + 0.5, 960, 540, 1.6]]),
      ORDER = (i: number) => (i * 29) % 90;
    return (
      <In id="above" v={v}>
        {[...Array(9)].map((_, k) => <G key={k} o={1 - pr(t, all - 0.1, all + 0.5)}><Round k={k} /></G>)}
        <Glow x={960} y={540} r={420} c="#ffe48a" o={0.8 * pr(t, all - 0.3, all + 0.3)} />
        <Ladle x={960} y={420} s={0.36} t={t} who="none" a={sn(t, 2) * 5} />
        <Ninety
          t={t}
          r={32}
          pos={(i) => {
            const p = pr(t, all - 0.45 + rnd(i) * 0.3, all + 0.35 + rnd(i) * 0.3);
            return lerp(SEAT(i), PHYL(ORDER(i), t, 250), p);
          }}
          a={(i) => 360 * pr(t, all - 0.45 + rnd(i) * 0.3, all + 0.35 + rnd(i) * 0.3)}
          f={() => (t > all - 0.4 ? 'happy' : 'ok')}
          look={(i, p) => (t > all - 0.4 ? [0, 0] : toward(p, [960, 540]))}
        />
        <Leaf x={960} y={mix(-260, 540, pr(t, wd(9, 'Thursday') - 0.3, wd(9, 'Thursday') + 0.1, back)) - 900 * pr(t, all - 0.4, all, ei)} s={1.5} sub="DAY 4" c="#3aa89a">THURSDAY</Leaf>
      </In>
    );
  };
  const grab = () => {
    const rise = pr(t, wd(9, 'together') - 0.1, now + 0.3, eio),
      v = cam(t, [[hold, 900, 560, 1.6], [hold + 0.7, 960, 560, 1.25], [now + 0.4, 960, 500, 1.1]]),
      H = 1060,
      TX = 660,
      TY = 1060,
      hn = spot('pot', TX, TY, H, [548, 480]);
    return (
      <In id="hall" v={v}>
        <Rays x={hn[0]} y={330 - rise * 60} c="#fff3b0" o={0.5} a={t * 7} r={1300} />
        <Ladle x={hn[0]} y={330 - rise * 90} s={0.86} t={t} who={t > hold + 0.9 ? 'all' : 'tia'} glow={0.9} />
        <Actor t={t} id="pot" x={TX} y={TY - rise * 40} gh={H} feel="happy" lx={0.5} ly={-0.3} />
        <Hand x={hn[0] + 6} y={hn[1] + 36 - rise * 60} s={0.8} fist a={-74} />
        {[...Array(26)].map((_, i) => {
          const a = hold + 0.35 + i * 0.05,
            p = pr(t, a, a + 0.35, back),
            d = i % 2 ? 1 : i % 3 ? -1 : 1,
            Y = d < 0 ? 800 + ((i * 53) % 270) : 480 + ((i * 53) % 560),
            an = d * (62 + rnd(i) * 40);
          return p <= 0 ? null : (
            <G key={i} x={hn[0] + d * mix(1000, -76, p)} y={Y - rise * 60} a={-an}>
              <Arm x={0} y={1510} l={1540} s={0.9} c={['#3aa89a', '#8fcdb0', '#79bde6', '#f3dcae', '#a9b85a', '#c96a4a', '#6f8bb0', MUSTARD, '#8a50b2', PINK][i % 10]} skin={['#d99762', '#c98650', '#e2a878', '#b87645'][i % 4]} fist flip={d > 0} />
            </G>
          );
        })}
      </In>
    );
  };
  const flower = () => {
    const v = cam(t, [[now, 960, 520, 1.5], [ppl, 960, 540, 1.12], [dem + 0.6, 960, 540, 1.05]]),
      op = pr(t, now, wd(9, 'power') + 0.5, back),
      jump = Math.abs(Math.sin(((t - now) / 0.72) * Math.PI)) * 70;
    return (
      <In id="hall" v={v}>
        <Rays x={960} y={400} c="#fff3b0" o={0.55} a={t * 7} r={1400} />
        {[0, 1].flatMap((r) =>
          [...Array(r ? 19 : 14)].map((_, i) => {
            const n = r ? 19 : 14,
              g = (-172 + (i / (n - 1)) * 344) * op * (r ? 1 : 0.92),
              sway = sn(t, 1.7, i * 0.13) * 3;
            return (
              <G key={r + '_' + i} x={960} y={470} a={g + sway}>
                <Arm x={0} y={r ? -190 : -120} l={r ? 330 : 270} s={r ? 0.94 : 0.86} c={['#3aa89a', '#8fcdb0', '#79bde6', '#f3dcae', '#a9b85a', '#c96a4a', '#6f8bb0', MUSTARD, '#8a50b2', PINK][(i * 3 + r) % 10]} skin={['#d99762', '#c98650', '#e2a878', '#b87645'][(i + r) % 4]} flip={g < 0} />
              </G>
            );
          }),
        ).reverse()}
        <Ladle x={960} y={420} s={1.42} t={t} who="all" glow={1} />
        <Actor t={t} id="cheer" x={360} y={1010 - jump} gh={860} feel="laugh" shadow={false} a={sn(t, 1.44) * 3} />
        <Confetti t={t} a={dem - 0.05} x={960} y={380} n={90} v={1300} />
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="9" list={[{a: 0, r: above}, {a: hold, r: grab, c: GOLD}, {a: now, r: flower, c: '#fff3b0', y: 420}]} />
      <Word t={t} a={dem - 0.1} x={1010} y={930} s={150} c="#ffd76a" edge={NAVY}>DEMOCRACY</Word>
    </g>
  );
};

/* 10  Everybody decides everything: direct democracy ... For ninety, it is midnight, and they have agreed on the spoons. */
const Salt: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <G x={x} y={y} s={s} a={a}>
    <g stroke={K} strokeWidth={6} strokeLinejoin="round">
      <path d="M-62 90L-48 -60H48L62 90Q0 106 -62 90Z" fill="#e8f5fb" />
      <path d="M-57 40L-50 -20Q0 -8 50 -20L57 40L62 90Q0 106 -62 90Z" fill="#fff" />
      <path d="M-52 -58Q-52 -112 0 -112Q52 -112 52 -58Z" fill="url(#nSilver)" />
      {[-22, 0, 22].map((q) => <circle key={q} cx={q} cy={-88 + Math.abs(q) * 0.3} r={5} fill={K} stroke="none" />)}
      <Txt x={0} y={56} s={64} c={COBALT}>S</Txt>
    </g>
  </G>
);
const Spoon: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <G x={x} y={y} s={s} a={a}>
    <g stroke={K} strokeWidth={6} strokeLinejoin="round">
      <path d="M-9 -20L-13 150Q0 164 13 150L9 -20Z" fill="url(#nSilver)" />
      <ellipse cy={-74} rx={42} ry={62} fill="url(#nSilver)" />
      <path d="M-22 -96Q-16 -118 4 -120" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  </G>
);
const S10: React.FC<T> = ({t}) => {
  const dd = wd(10, 'direct'),
    salt = wd(10, 'How') - 0.2,
    v1 = wd(10, 'Vote'),
    sp = wd(10, 'Which') - 0.2,
    v2 = wd(10, 'Vote', 2),
    five = wd(10, 'five') - 0.6,
    perf = wd(10, 'perfect'),
    nin = wd(10, 'For', 2) - 0.2,
    mid = wd(10, 'midnight') - 0.2,
    spo = wd(10, 'spoons', 2);
  const vote = () => {
    const v = cam(t, [[100.3, 960, 540, 1.05], [dd, 960, 520, 1.1], [salt + 0.4, 960, 500, 1.2], [v1, 960, 520, 1.12], [sp + 0.3, 960, 500, 1.2], [five + 0.5, 960, 520, 1.1]]);
    const things: any[] = [
      <Food key="0" d="pizza" s={1.2} />, <Salt key="1" x={0} y={0} s={0.75} />, <Food key="2" d="dosa" s={1.2} />, <Spoon key="3" x={0} y={0} s={0.7} />, <Food key="4" d="noodles" s={1.2} />,
      <G key="5"><path d="M-14 60V-30H14V60Z" fill="#fff" stroke={K} strokeWidth={5} /><path d="M0 -74Q22 -44 0 -32Q-22 -44 0 -74Z" fill="#ffb52e" stroke={K} strokeWidth={5} /></G>,
      <G key="6"><path d="M-54 44L0 -56L54 44Z" fill="#79bde6" stroke={K} strokeWidth={5} /><path d="M0 -56L10 44" stroke={K} strokeWidth={4} /></G>,
      <Food key="7" d="soup" s={1.2} />,
    ];
    const spin2 = pr(t, salt - 0.25, salt + 0.1, ei);
    const pulse = (a: number) => pr(t, a - 0.1, a + 0.18, back) * (1 - pr(t, a + 0.62, a + 0.85));
    return (
      <In id="hall" v={v}>
        {things.map((th, i) => {
          const g = (i / 8) * Math.PI * 2 + (t - 100) * 0.9,
            a = wd(10, 'decides') - 0.3 + i * 0.09;
          return t < a || spin2 >= 1 ? null : <G key={i} x={960 + Math.cos(g) * 700} y={420 + Math.sin(g) * 250} s={popIn(t, a) * (1 - spin2) * 1.05} a={sn(t, 1.6, i / 8) * 9}><circle r={92} fill="#fff" opacity={0.75} />{th}{t > a + 0.5 && <Tick x={62} y={-58} s={0.55 * popIn(t, a + 0.5 + i * 0.04)} />}</G>;
        })}
        {t > salt && t < sp + 0.2 && (
          <G x={960} y={mix(-300, 380, drop(t, salt, 0.4))} s={1 - pr(t, sp, sp + 0.2, ei)}>
            <Glow x={0} y={0} r={360} c="#ffffff" o={0.8} />
            <Salt x={0} y={0} s={1.9} a={sn(t, 0.6) * 5} />
            <Tick x={170} y={-140} s={1.5 * popIn(t, v1 + 0.2)} />
          </G>
        )}
        {t > sp && (
          <G x={960} y={mix(-300, 380, drop(t, sp, 0.4))}>
            <Glow x={0} y={0} r={360} c="#ffffff" o={0.8} />
            <Spoon x={-110} y={0} s={1.7} a={-8 + sn(t, 1.2) * 3} />
            <Spoon x={110} y={0} s={1.7} a={8 - sn(t, 1.2) * 3} />
            <Tick x={250} y={-120} s={1.5 * popIn(t, v2 + 0.2)} />
          </G>
        )}
        <Crowd
          t={t}
          y={1140}
          n={9}
          up={(i) => {
            const j = rnd(i * 3) * 0.12;
            const wave = t < salt - 0.2 && t > 100.9 ? cl(sn(t, 1.1, rnd(i)) * 1.6) : 0;
            return Math.max(wave, pulse(v1 + j), pulse(v2 + j - (i % 2 ? 0 : 0.05)));
          }}
        />
      </In>
    );
  };
  const small = () => {
    const CX = 520,
      CY = 400,
      v = cam(t, [[five, 430, 330, 2.3], [nin + 0.4, 440, 340, 2.05]]);
    const at5 = (i: number, R: number): P => [CX + Math.cos((i / 5) * Math.PI * 2 - Math.PI / 2) * R, CY + Math.sin((i / 5) * Math.PI * 2 - Math.PI / 2) * R];
    return (
      <In id="above" v={v}>
        <Round k={4} x={CX} y={CY} n={false} />
        {[0, 1, 2, 3, 4].map((i) => <Plate key={i} t={t} i={[2, 11, 25, 43, 81][i]} x={at5(i, 104)[0]} y={at5(i, 104)[1] - 16 * hop(t, perf - 0.05 + i * 0.05, 0.35)} r={34} f={t > perf - 0.1 ? 'happy' : 'ok'} />)}
        <Food d="dosa" x={CX} y={CY - 8} s={0.68 * popIn(t, wd(10, 'people'))} a={-8} />
        {[0, 1, 2, 3, 4].map((i) => <Hand key={i} x={at5(i, 152)[0]} y={at5(i, 152)[1]} s={0.42 * during(t, wd(10, 'people') - 0.15, nin + 1, 0.3)} a={(i / 5) * 360 + sn(t, 0.7, i / 5) * 14} skin={['#d99762', '#c98650', '#e2a878'][i % 3]} />)}
        <Tick x={CX} y={CY + 66} s={0.62 * popIn(t, perf)} />
      </In>
    );
  };
  const tired = () => {
    const v = cam(t, [[nin, 1000, 480, 1.2], [mid + 0.5, 960, 480, 1.3]]),
      h = mix(18, 23.7, pr(t, nin, mid + 0.35, lin)),
      sl = pr(t, nin + 0.2, mid + 0.3);
    return (
      <In id="kitchen" v={v}>
        <Clock x={760} y={430} r={190} h={h} />
        <Actor t={t} id="watch" x={1290} y={960 + sl * 190} gh={820} a={sl * 7} feel={sl > 0.6 ? 'sad' : 'worry'} lx={-0.8} shut={sl > 0.8 ? 0.5 : 0} />
        <rect x={-100} y={-60} width={2200} height={1200} fill="#7a68c8" opacity={0.3 * sl} />
        <Cloth y={962} h={260} x0={-100} />
      </In>
    );
  };
  const night = () => {
    const v = cam(t, [[mid, 960, 560, 1.15], [spo, 960, 540, 1.08], [LE(10) + 1.2, 960, 560, 1.2]]),
      x = mix(-420, 1000, pr(t, wd(10, 'they') - 0.2, spo + 0.2, eo));
    return (
      <In id="hall" v={v}>
        <rect x={-100} y={-60} width={2200} height={1200} fill="#6a5cc0" opacity={0.42} />
        <circle cx={960} cy={440} r={52} fill="#fffbe0" />
        <Glow x={960} y={440} r={260} c="#fffbe0" o={0.8} />
        <Glow x={960} y={110} r={520} c="#ffdf9a" o={0.85} />
        <Glow x={390} y={150} r={380} c="#ffdf9a" o={0.75} />
        <Glow x={1533} y={150} r={380} c="#ffdf9a" o={0.75} />
        <Actor t={t} id="serve" x={x} y={960 - Math.abs(sn(t, 0.8)) * 10 * (t < spo ? 1 : 0)} gh={800} feel={t > spo ? 'calm' : 'worry'} lx={0.4}>
          <ellipse cx={640} cy={226} rx={190} ry={24} fill="url(#nSilver)" stroke={K} strokeWidth={6} />
          {[...Array(9)].map((_, i) => <Spoon key={i} x={520 + i * 30} y={150 - (i % 2) * 14} s={0.56} a={(i - 4) * 5} />)}
        </Actor>
        {t > spo && <Sparks t={t} n={6} x={x + 40} y={120} w={360} h={200} r={24} />}
        <Crowd t={t} y={1140} n={9} sleep={1} up={(i) => (i === 24 ? 0.95 * during(t, spo - 0.35, spo + 2.2, 0.5) : 0)} />
        {[0, 1, 2, 3, 4].map((i) => {
          const p = (t * 0.45 + i / 5) % 1;
          return <Txt key={i} x={200 + i * 380 + p * 50} y={860 - p * 190} s={36 + p * 34} c="#fff" o={Math.sin(p * Math.PI) * 0.9}>z</Txt>;
        })}
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="10" list={[{a: 0, r: vote}, {a: five, r: small, c: '#3aa845'}, {a: nin, r: tired, k: 'whip'}, {a: mid, r: night, x: 760, y: 430, c: '#8f7fd6'}]} />
      <Word t={t} a={dd - 0.35} b={salt} y={420} s={90} c="#ffd76a">DIRECT DEMOCRACY</Word>
    </g>
  );
};

/* 11  So on Friday, each of nine tables elects one person to speak for it ... representative democracy. */
/** who speaks for each table on Friday */
const REP = [3, 14, 24, 38, 45, MAN, 61, 77, 88];
const Snorkel: React.FC = () => (
  <g stroke={K} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M36 24Q58 24 58 0V-56" fill="none" strokeWidth={15} />
    <path d="M36 24Q58 24 58 0V-56" fill="none" stroke="#f0803c" strokeWidth={8} />
    <ellipse cy={-34} rx={62} ry={12} fill="#ecc77c" />
    <path d="M-32 -36Q-32 -74 0 -74Q32 -74 32 -36Q0 -26 -32 -36Z" fill="#f4d690" />
  </g>
);
/** a table's spokesman: his plate on two legs, with the flag of his table */
const Rep: React.FC<{t: number; k: number; x: number; y: number; s?: number; walk?: number; flag?: boolean; f?: any; i?: number; lx?: number; ly?: number; c?: string; d?: Dish}> = ({t, k, x, y, s = 1, walk = 0, flag = true, f = 'happy', i, lx = 0, ly = 0, c = '#fff', d}) => {
  const q = Math.sin(t * 9 + k * 1.3) * walk,
    who = i ?? REP[k];
  return (
    <G x={x} y={y - Math.abs(q) * 9} s={s}>
      <ellipse cy={2 + Math.abs(q) * 9} rx={46} ry={8} fill="#5a4530" opacity={0.25} />
      <path d={`M-16 -40L${-16 + q * 18} 0h13M16 -40L${16 - q * 18} 0h13`} stroke={K} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {flag && <Flag t={t} x={-52} y={-34} n={k + 1} s={0.8} c={c} a={2 + q * 3} d={d} />}
      <Plate t={t} i={who} x={0} y={-84} r={50} f={f} lx={lx} ly={ly} a={q * 5} food={who === MAN ? <Snorkel /> : undefined} />
      {flag && <G x={-52} y={-72} s={0.34}><Hand fist x={0} y={20} s={1.2} /></G>}
    </G>
  );
};
const S11: React.FC<T> = ({t}) => {
  const fri = wd(11, 'Friday'),
    nine = wd(11, 'nine'),
    el = wd(11, 'elects'),
    walk = wd(11, 'speak') - 0.35,
    lad = wd(11, 'ladle'),
    lent = wd(11, 'lent'),
    rep = wd(11, 'representative');
  const above = () => {
    const v = cam(t, [[113, 960, 540, 1.15], [nine, 960, 540, 1.04], [el + 0.5, 960, 540, 1.04], [walk + 0.4, 1180, 540, 1.3]]);
    return (
      <In id="above" v={v}>
        {[...Array(9)].map((_, k) => <G key={k}><Round k={k} /></G>)}
        <Ninety
          t={t}
          pos={(i) => lerp(PHYL((i * 29) % 90, t, 250), SEAT(i), pr(t, fri - 0.4 + rnd(i) * 0.4, fri + 0.5 + rnd(i) * 0.4))}
          f={(i) => (t > el - 0.4 && REP.includes(i) ? 'happy' : 'ok')}
          look={(i) => {
            const k = Math.floor(i / 10);
            return t > el - 0.4 ? toward(SEAT(i), SEAT(REP[k])) : [0, 0];
          }}
          lit={(i) => (REP.includes(i) ? pr(t, el - 0.5 + Math.floor(i / 10) * 0.11, el - 0.3 + Math.floor(i / 10) * 0.11) : 0)}
          food={(i) => (i === MAN && t > el ? <Snorkel /> : null)}
        />
        {REP.map((i, k) => {
          const p = SEAT(i),
            a = el - 0.5 + k * 0.11;
          return t < a ? null : <Flag key={k} t={t} x={p[0] + 26} y={p[1] - 8} n={k + 1} s={0.5 * popIn(t, a)} c={k === 6 ? PINK : '#fff'} />;
        })}
        {t < nine + 0.2 && <Leaf x={960} y={mix(-260, 540, pr(t, fri - 0.25, fri + 0.15, back)) - 900 * pr(t, nine - 0.35, nine, ei)} s={1.5} sub="DAY 5">FRIDAY</Leaf>}
      </In>
    );
  };
  const terrace = () => {
    const go = pr(t, walk, lad + 0.2, eo),
      v = cam(t, [[walk, 760, 800, 1.4], [lad - 0.1, 800, 640, 1.12], [lent - 0.2, 860, 560, 1.12], [lent + 0.4, 1000, 580, 1.16], [rep, 900, 560, 1.1], [LE(11) + 1, 960, 540, 1.15]]),
      dn = pr(t, lad - 0.35, lad + 0.7, eo),
      LX = 880,
      LY = mix(-900, 285, dn) + sn(t, 2.8) * 9;
    return (
      <In id="terrace" v={v}>
        <Shimmer t={t} y0={790} y1={1060} x0={1300} x1={1910} n={30} c="#fff" o={0.6} />
        <Glow x={LX} y={LY} r={420} c="#fff0a0" o={0.9 * dn} />
        {REP.map((_, k) => {
          const X = 190 + k * 136 - (1 - go) * 1500,
            Y = 1010;
          return <Rep key={k} t={t} k={k} x={X} y={Y} s={0.98} walk={1 - go} f={t > lad ? 'oh' : 'happy'} lx={t > lad ? cl((LX - X) / 300, -1, 1) : 0.5} ly={t > lad ? -1 : 0} c={k === 6 ? PINK : '#fff'} />;
        })}
        <path d={`M${LX} -80V${LY - 80}`} stroke="#fff" strokeWidth={5} />
        <Ladle x={LX} y={LY} s={0.54} t={t} who="none" />
        <path d={`M${LX + 6} ${LY + 90}Q${LX + 90} ${LY + 120} ${LX + 160} ${LY + 172}`} stroke={CREAM} strokeWidth={6} fill="none" />
        <Ticket x={LX + 250} y={LY + 150} s={1.35} a={6 + sn(t, 2.1) * 5} stamp={pr(t, lent + 0.2, lent + 0.5, back)} />
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="11" list={[{a: 0, r: above}, {a: walk, r: terrace, k: 'whip'}]} />
      <Word t={t} a={rep - 0.1} y={120} s={82} c="#ffd76a">REPRESENTATIVE DEMOCRACY</Word>
    </g>
  );
};

/* 12  India has one too. There, every adult may vote: universal adult franchise. Here, even Tia may. */
/** a grown-up on the way to vote, seen from the side */
const Voter: React.FC<{t: number; k: number; x: number; y: number; s?: number; walk?: number}> = ({t, k, x, y, s = 1, walk = 1}) => {
  const q = Math.sin(t * 5 + k * 2) * walk,
    skin = ['#c98650', '#d99762', '#b87645', '#e2a878', '#d08d58', '#c98650', '#d99762'][k],
    top = ['#f3dcae', '#ffffff', '#6f8bb0', '#d8453f', '#e08a2c', '#8fcdb0', '#79bde6'][k],
    low = ['#ffffff', '#44506a', '#44506a', '#d8453f', '#4a5f86', '#8fcdb0', '#3a4a6a'][k],
    hair = k === 5 ? '#c9c6c0' : '#1f1a1a',
    dress = k === 3 || k === 5,
    sit = k === 2,
    st = {stroke: K, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <G x={x} y={y - Math.abs(q) * 5 * (sit ? 0 : 1)} s={s}>
      <ellipse rx={78} ry={10} fill="#5a4530" opacity={0.2} />
      <g {...st}>
        {k === 0 && <path d={`M70 0L${58 + q * 6} -196`} stroke={K} strokeWidth={15} />}
        {k === 0 && <path d={`M70 0L${58 + q * 6} -196`} stroke="#b77a45" strokeWidth={7} />}
        {sit ? (
          <g transform="translate(0 -6)">
            <path d="M-40 -96H34L58 -14H88" fill="none" stroke={K} strokeWidth={26} />
            <path d="M-40 -96H34L58 -14H88" fill="none" stroke={low} strokeWidth={16} />
            <path d="M-66 -176V-70H40L56 -10M-66 -150H-84" fill="none" strokeWidth={8} />
            <circle cx={-34} cy={-44} r={48} fill="#fff" fillOpacity={0.3} strokeWidth={8} />
            {[0, 1, 2, 3].map((i) => <path key={i} d="M0 -46V46" transform={`translate(-34 -44) rotate(${i * 45 + t * 60 * walk})`} strokeWidth={3} />)}
            <circle cx={62} cy={-14} r={14} fill="#fff" strokeWidth={6} />
          </g>
        ) : dress ? (
          <path d={`M-34 -170Q-62 -60 -58 -12Q0 4 58 -12Q50 -80 30 -170Z`} fill={low} />
        ) : (
          [-1, 1].map((d) => <path key={d} d={`M-20 -120L${-22 + d * q * 26} -8H${8 + d * q * 26}L${20} -120Z`} fill={low} />)
        )}
        {!sit && [-1, 1].map((d) => <path key={d} d={`M${-20 + d * q * (dress ? 12 : 26)} -10h30q14 2 12 10h-42Z`} fill="#4a3128" strokeWidth={4} />)}
        <g transform={sit ? 'translate(-14 -14)' : undefined}>
          {k === 6 && <path d="M-34 -232Q-84 -226 -80 -168Q-78 -138 -34 -140Z" fill="#c96a4a" />}
          <path d="M-38 -104Q-48 -220 -20 -240H18Q44 -220 38 -104Q0 -92 -38 -104Z" fill={top} />
          {k === 1 && <path d="M-40 -104L-44 -60H40L38 -104Z" fill="#fff" />}
          {k === 3 && <path d="M-36 -230Q10 -170 36 -110" fill="none" stroke={GOLD} strokeWidth={9} />}
          <path d="M-10 -262H16V-236H-10Z" fill={skin} />
          <path d="M-34 -300Q-38 -348 4 -350Q42 -348 42 -314L54 -296L42 -288Q42 -256 14 -254Q-26 -252 -34 -300Z" fill={skin} />
          <path d={k === 5 || k === 3 ? 'M40 -326Q24 -334 10 -322Q6 -290 -14 -280Q-50 -268 -52 -300Q-56 -366 6 -364Q38 -360 40 -326Z' : 'M44 -328Q20 -336 4 -322L-6 -296Q-40 -278 -40 -312Q-42 -362 6 -362Q42 -360 44 -328Z'} fill={hair} />
          {k === 5 && <circle cx={-52} cy={-304} r={20} fill={hair} />}
          {k === 3 && <path d="M12 -366Q-60 -376 -70 -290Q-74 -220 -58 -170Q-34 -200 -34 -260Q-36 -340 12 -366Z" fill="#e8655e" />}
          {k === 4 && <path d="M-44 -324Q-44 -376 4 -378Q48 -376 48 -328H66V-318H-44Z" fill="#ffd23a" />}
          {k === 0 && <path d="M-46 -322Q-50 -374 6 -378Q54 -374 50 -330Q4 -346 -46 -322ZM-44 -346Q0 -372 48 -348" fill="#fffaf0" />}
          <ellipse cx={26} cy={-304} rx={4.6} ry={6.6} fill="#2a1710" stroke="none" />
          <path d="M20 -274Q30 -266 40 -276" fill="none" stroke="#7a1530" strokeWidth={4.5} />
          <path d={`M-4 -212Q10 -160 ${60} ${-168 + q * 4}`} fill="none" stroke={K} strokeWidth={30} />
          <path d={`M-4 -212Q10 -160 ${60} ${-168 + q * 4}`} fill="none" stroke={k === 0 || k === 3 ? mixc(top, '#000000', 0.06) : mixc(top, '#000000', 0.1)} strokeWidth={20} />
          {k === 3 && <path d={`M44 -184V-152M52 -184V-152`} stroke={GOLD} strokeWidth={6} />}
          <circle cx={68} cy={-168 + q * 4} r={12} fill={skin} />
          <g transform={`translate(88 ${-184 + q * 4}) rotate(8) scale(.44)`}><rect x={-60} y={-74} width={120} height={148} rx={6} fill="#fffef9" strokeWidth={9} /><path d="M-26 0L-6 22L30 -24" fill="none" stroke={COBALT} strokeWidth={15} /></g>
          {k === 1 && <g transform={`translate(-46 ${-98 + q * 4})`}><path d="M-12 -30Q0 -44 12 -30" fill="none" strokeWidth={6} /><rect x={-32} y={-30} width={64} height={46} rx={7} fill="#8a4f2c" /></g>}
        </g>
      </g>
    </G>
  );
};
const S12: React.FC<T> = ({t}) => {
  const every = wd(12, 'every'),
    ad = wd(12, 'adult'),
    uni = wd(12, 'universal'),
    here = wd(12, 'Here') - 0.3,
    tia = wd(12, 'Tia');
  const india = () => {
    const v = cam(t, [[123.6, 1150, 640, 1.35], [every, 1000, 600, 1.18], [uni, 960, 560, 1.06], [here + 0.5, 960, 550, 1.1]]),
      mv = (t - 123.6) * 74;
    return (
      <In id="bookhall" v={v}>
        <Motes t={t} n={20} c="#fff" o={0.9} />
        <Glow x={960} y={265} r={420} c="#fff6d0" o={0.6} />
        <G x={650} y={948}>
          <g stroke={K} strokeWidth={6} strokeLinejoin="round" transform={`translate(0 ${mix(-1100, 0, drop(t, ad - 0.35, 0.4))})`}>
            <path d="M-122 0V-470Q-122 -560 0 -560Q122 -560 122 -470V0H92V-450Q92 -520 0 -520Q-92 -520 -92 -450V0Z" fill={COBALT} />
            <circle cy={-560} r={62} fill="#fff" />
            <Txt x={0} y={-538} s={60} c={COBALT}>18</Txt>
          </g>
        </G>
        {[...Array(7)].map((_, k) => {
          const X = 1290 - k * 190 + mv * 0.62;
          return X > 1475 ? null : <Voter key={k} t={t} k={k} x={X} y={948} s={1.06} />;
        })}
        <G x={1600} y={948}>
          <g stroke={K} strokeWidth={6} strokeLinejoin="round">
            <ellipse cy={4} rx={150} ry={14} fill="#5a4530" opacity={0.2} stroke="none" />
            <path d="M-124 0V-210H124V0Z" fill="#fff" />
            <path d="M-136 -206H136V-248H-136Z" fill={COBALT} />
            <rect x={-62} y={-236} width={124} height={14} rx={7} fill={NAVY} />
            <path d="M-34 -104L-8 -74L42 -136" fill="none" stroke={COBALT} strokeWidth={20} strokeLinecap="round" />
          </g>
          {[...Array(9)].map((_, i) => {
            const a = 124.1 + i * 0.72,
              q = cl((t - a) / 0.6);
            return q <= 0 || q >= 1 ? null : <g key={i}><clipPath id={'bx' + i}><rect x={-200} y={-900} width={400} height={670} /></clipPath><g clipPath={`url(#bx${i})`}><G x={mix(-150, 0, cl(q * 1.6))} y={mix(-330, -140, q * q) - Math.sin(cl(q * 1.6) * 3.14) * 90} s={0.62}><rect x={-60} y={-74} width={120} height={148} rx={6} fill="#fffef9" stroke={K} strokeWidth={7} /><path d="M-26 0L-6 22L30 -24" fill="none" stroke={COBALT} strokeWidth={13} strokeLinecap="round" /></G></g></g>;
          })}
        </G>
      </In>
    );
  };
  const booth = () => {
    const peek = pr(t, here + 0.3, tia + 0.1, back),
      v = {cx: 960, cy: 560, z: 1.12 + 0.05 * (t - here)};
    return (
      <g>
        <Place id="hall_blur" v={v} d={1} />
        <Actor t={t} id="hope" x={960} y={mix(1900, 1440, peek)} gh={1560} feel="keen" lx={sn(t, 1.3) * 0.7} ly={-0.4} />
        <Cloth y={905} h={300} />
        <g stroke={K} strokeWidth={7} strokeLinejoin="round">
          <path d="M560 930L640 650H1280L1360 930Z" fill="#cfe0f7" />
          <path d="M640 640H1280V940H640Z" fill="#3a6fcb" />
          <path d="M640 640L540 690V980L640 940ZM1280 640L1380 690V980L1280 940Z" fill="#2a5ab2" />
          <path d="M680 676H1240V904H680Z" fill="none" stroke="#a9ccff" strokeWidth={6} />
          <path d="M900 790L945 838L1030 736" fill="none" stroke="#fff" strokeWidth={30} strokeLinecap="round" />
        </g>
        <G x={1236} y={mix(1100, 560, pr(t, tia - 0.35, tia + 0.05, back))} a={sn(t, 0.3) * 6}>
          <g transform="rotate(20)">
            <path d="M-15 -40V-124L0 -164L15 -124V-40Z" fill="#ffcf5a" stroke={K} strokeWidth={6} strokeLinejoin="round" />
            <path d="M-15 -124L0 -164L15 -124Q0 -116 -15 -124Z" fill="#f6dcb4" stroke={K} strokeWidth={5} strokeLinejoin="round" />
            <path d="M-5 -150L0 -164L5 -150Z" fill="#222" />
          </g>
          <Hand x={0} y={20} s={1.35} fist skin="#dc9962" />
          <path d="M-46 30L-54 200H54L46 30Z" fill={CORAL} stroke={K} strokeWidth={7} />
        </G>
      </g>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="12" list={[{a: 0, r: india}, {a: here, r: booth, c: CORAL, y: 640}]} />
      <Word t={t} a={uni - 0.05} b={here} y={120} s={80} c="#fff" edge={COBALT}>UNIVERSAL ADULT FRANCHISE</Word>
    </g>
  );
};

/* the nine in two groups: the votes of Friday and of Saturday, table by table (see part 10 of the brief) */
const FRI: Dish[] = ['noodles', 'dosa', 'noodles', 'noodles', 'dosa', 'noodles', 'noodles', 'dosa', 'dosa'];
const Nut: React.FC<{d: Dish; s?: number; nuts?: boolean}> = ({d, s = 1, nuts}) => (
  <g>
    <Food d={d} s={s} />
    {nuts && d === 'noodles' && [[-24, -24, 20], [6, -32, -30], [26, -20, 50]].map(([x, y, a], i) => <Food key={i} d="peanut" x={x * s} y={y * s} a={a} s={0.24 * s} />)}
  </g>
);
/* 13  Four of the nine want dosa. Five want peanut noodles. The majority decides. Tia loses by one. In a democracy, you can lose. */
const S13: React.FC<T> = ({t}) => {
  const four = wd(13, 'Four'),
    dosa = wd(13, 'dosa'),
    five = wd(13, 'Five'),
    noo = wd(13, 'peanut'),
    maj = wd(13, 'majority') - 0.15,
    tia = wd(13, 'Tia') - 0.2,
    one = wd(13, 'one'),
    can = wd(13, 'can');
  const left = [1, 4, 7, 8],
    right = [0, 2, 3, 5, 6];
  const nine = () => {
    const v = cam(t, [[131.4, 960, 600, 1.05], [four + 0.3, 560, 640, 1.35], [five - 0.15, 580, 640, 1.38], [five + 0.35, 1330, 640, 1.3], [maj + 0.5, 1330, 630, 1.35]]);
    const one = (k: number, X: number, a: number, b: number, j: number) => (
      <g key={k}>
        <Rep t={t} k={k} x={X} y={1012 - 60 * hop(t, a + j * 0.07, 0.4)} s={1.08} c={k === 6 ? PINK : '#fff'} f="happy" />
        <G x={X} y={650 - 14 * Math.abs(sn(t, 1.7, j * 0.2))} s={popIn(t, b + j * 0.07) * 0.95}>
          <circle cy={-8} r={92} fill="#fff" stroke={K} strokeWidth={5} />
          <path d="M-14 80L0 112L18 80Z" fill="#fff" stroke={K} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-22 78H26" stroke="#fff" strokeWidth={9} />
          <Nut d={FRI[k]} nuts s={0.9} />
        </G>
      </g>
    );
    return (
      <In id="hall" v={v}>
        {left.map((k, j) => one(k, 200 + j * 185, four - 0.1, dosa - 0.35, j))}
        {right.map((k, j) => one(k, 1000 + j * 180, five - 0.1, noo - 0.3, j))}
      </In>
    );
  };
  const count = () => {
    const v = {cx: 960, cy: 540, z: 1.06 + 0.03 * (t - maj)};
    return (
      <g>
        <Place id="hall_blur" v={v} d={1} />
        <Cloth y={905} h={300} />
        {[0, 1].flatMap((c) =>
          [...Array(c ? 5 : 4)].map((_, i) => {
            const a = maj - 0.05 + i * 0.07 + c * 0.03,
              Y = 878 - i * 132;
            return (
              <G key={c + '_' + i} x={c ? 1150 : 770} y={mix(-200, Y, drop(t, a, 0.32))} s={c && i === 4 ? 1 + 0.12 * hop(t, maj + 0.75, 0.5) : 1}>
                <rect x={-150} y={-60} width={300} height={120} rx={16} fill={c && i === 4 ? '#ffe9a0' : '#fffef9'} stroke={K} strokeWidth={5} />
                <G x={-60}><Nut d={c ? 'noodles' : 'dosa'} nuts s={0.76} /></G>
                <path d="M46 0L70 24L108 -26" stroke="#3aa845" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </G>
            );
          }),
        )}
        <path d="M560 418H1360" stroke={COBALT} strokeWidth={8} strokeDasharray="22 16" opacity={pr(t, maj + 0.5, maj + 0.75)} />
        <Txt x={510} y={760} s={210 * popIn(t, maj + 0.2)} c={NAVY}>4</Txt>
        <Txt x={1420} y={760} s={210 * popIn(t, maj + 0.35)} c={NAVY}>5</Txt>
      </g>
    );
  };
  const lose = () => {
    const go = pr(t, can, LE(13) + 1.1, ei),
      z = 1.06 + 0.08 * pr(t, tia, LE(13) + 0.8, lin),
      ok = t > can + 0.1;
    return (
      <g>
        <Place id="hall_blur" v={{cx: 960, cy: 560, z}} d={1} />
        <g transform={`translate(960 700) scale(${z}) translate(-960 -700)`}>
          <Chair x={760} y={1500} s={0.84} c="plain" />
          <Actor t={t} id="hope" x={760} y={1420} gh={1480} feel={ok ? 'calm' : t > wd(13, 'loses') - 0.1 ? 'sad' : 'worry'} lx={ok ? 0.8 : 0.5} ly={ok ? -0.9 : t > one ? 0.7 : -0.5} a={ok ? 2 : 0} shut={hop(t, wd(13, 'democracy') + 0.1, 0.5)} />
          <Cloth y={905} h={320} />
          <Dinner x={760} y={985} s={1.7} rim={CORAL} />
          <G x={1300 + go * 420 + sn(t, 3) * 12} y={430 - go * 640 + sn(t, 2.2) * 10} s={popIn(t, tia + 0.1) * (1 - 0.25 * go)}>
            <clipPath id="bub13"><circle r={236} /></clipPath>
            <g clipPath="url(#bub13)">
              <G s={0.4} x={-384} y={-250}><Place id="dosaland" v={{cx: 960, cy: 540, z: 1.03}} d={1} /></G>
              <DosaBoat t={t} x={0} y={92} s={0.52} />
            </g>
            <circle r={236} fill="#fff" fillOpacity={0.1} stroke="#fff" strokeWidth={12} />
            <path d="M-180 -90A200 200 0 0 1 -80 -184" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" />
            {[[-240, 220, 30], [-318, 292, 19]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#fff" opacity={0.9 * (1 - go)} />)}
          </G>
        </g>
      </g>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="13" list={[{a: 0, r: nine}, {a: maj, r: count, k: 'down'}, {a: tia, r: lose, x: 760, y: 600, c: CORAL}]} />
      <Word t={t} a={maj + 0.1} b={tia} y={110} s={112} c="#ffd76a">MAJORITY</Word>
    </g>
  );
};

/* 14  But one peanut could put Tia in hospital. So is it fair, if eighty-nine cousins can eat this dinner, and one cannot? */
const S14: React.FC<T> = ({t}) => {
  const nut = wd(14, 'one'),
    tia = wd(14, 'Tia'),
    so = wd(14, 'So') - 0.25,
    n89 = wd(14, 'eighty-nine') - 0.1,
    one = wd(14, 'one', 2) - 0.15;
  const roll = () => {
    const p = pr(t, nut - 0.2, tia - 0.2, eo),
      z = 1.18 + 0.16 * pr(t, 141.2, so, lin),
      X = mix(1900, 1130, p);
    return (
      <g>
        <Place id="hall_blur" v={{cx: 960, cy: 560, z}} d={1} />
        <g transform={`translate(860 900) scale(${z}) translate(-860 -900)`}>
          <Actor t={t} id="gasp" x={720} y={1500} gh={1360} feel={t > tia - 0.4 ? 'shock' : 'worry'} lx={0.8} ly={0.8} />
          <Cloth y={860} h={360} />
          <Dinner x={720} y={965} s={2} rim={CORAL} />
          <ellipse cx={X} cy={1000} rx={104} ry={14} fill="#5a4530" opacity={0.28} />
          <Food d="peanut" x={X} y={952} s={1.55} a={-(1 - p) * 1080 + sn(t, 1.1) * 3 * p} />
        </g>
      </g>
    );
  };
  const above = () => {
    const [tx, ty] = SEAT(TIA),
      v = cam(t, [[so, 960, 540, 1.04], [n89 + 1, 960, 540, 1.04], [one, 1240, 560, 1.5], [one + 0.6, tx, ty, 2.6]]);
    return (
      <In id="above" v={v}>
        {[...Array(9)].map((_, k) => <Round key={k} k={k} />)}
        <Ninety
          t={t}
          lit={(i) => (i === TIA ? 0 : pr(t, n89 + (i % 10) * 0.03, n89 + 0.3 + (i % 10) * 0.03))}
          f={(i) => (i === TIA ? 'sad' : t > n89 ? 'none' : 'ok')}
          food={(i) => (i !== TIA && t > n89 + (i % 10) * 0.03 ? <G s={0.56 * popIn(t, n89 + (i % 10) * 0.03)}><Nut d="noodles" nuts /></G> : null)}
          dim={(i) => (i === TIA ? 1 : 0)}
        />
      </In>
    );
  };
  const face = () => {
    const z = 1.04 + 0.07 * (t - one);
    return (
      <g>
        <Place id="hall_blur" v={{cx: 960, cy: 560, z}} d={1} />
        <g transform={`translate(960 560) scale(${z}) translate(-960 -560)`}>
          <Actor t={t} id="gasp" x={960} y={1900} gh={1900} feel="worry" lx={0} ly={0.1} />
        </g>
      </g>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="14" list={[{a: 0, r: roll}, {a: so, r: above, k: 'up', d: 0.6}, {a: one + 0.45, r: face, k: 'iris', c: '#f4f1ea'}]} />
    </g>
  );
};

/* 15  No. If counting were everything, the many could do anything to the few. So a democracy also needs rules ... Bunty, please stand up. */
const S15: React.FC<T> = ({t}) => {
  const cnt = wd(15, 'counting'),
    many = wd(15, 'many') - 0.3,
    few = wd(15, 'few'),
    rules = wd(15, 'rules') - 0.1,
    maj = wd(15, 'majority'),
    bun = wd(15, 'Bunty') - 0.3,
    stand = wd(15, 'stand');
  const scale = () => {
    const tilt = -15 * pr(t, cnt - 0.1, cnt + 0.45, back) + sn(t, 1.4) * 1.2,
      v = cam(t, [[150.4, 960, 560, 1.2], [cnt, 960, 540, 1.06], [many + 0.5, 960, 540, 1.12]]);
    return (
      <In id="hall" v={v}>
        <Scales
          x={960}
          y={330}
          s={1.12}
          tilt={tilt}
          left={
            <g>
              {[...Array(89)].map((_, j) => {
                const row = Math.floor(j / 9.9),
                  n = 10,
                  c = j - Math.floor(row * 9.9);
                return <Plate key={j} t={t} i={j < TIA ? j : j + 1} x={(c - (n - 1) / 2) * 31 * (1 - row * 0.055) + (row % 2) * 8} y={236 - row * 24} r={17} f="ok" />;
              })}
            </g>
          }
          right={<Plate t={t} i={TIA} x={0} y={234} r={17} f={t > cnt ? 'oh' : 'sad'} />}
        />
      </In>
    );
  };
  const LX = 1330;
  const wave = () => {
    const push = pr(t, many, few + 0.35, ei),
      back1 = pr(t, rules, rules + 0.5, back),
      bump = Math.abs(Math.sin(cl((t - maj + 0.15) / 0.9) * Math.PI * 2)) * 30 * (t < maj + 0.8 ? 1 : 0),
      v = cam(t, [[many - 0.2, 900, 540, 1.04], [few, 1000, 540, 1.12], [rules, 1100, 540, 1.24], [maj + 0.6, 1020, 540, 1.12]]);
    return (
      <In id="above" v={v}>
        <Ninety
          t={t}
          r={36}
          pos={(i) => {
            if (i === TIA) return [1530 + 66 * push * (1 - back1), 540];
            const j = i < TIA ? i : i - 1,
              col = Math.floor(j / 11),
              row = j % 11,
              arcX = -Math.abs(row - 5) * 17,
              X = 1210 - col * 82 + arcX,
              Y = 118 + row * 84 + (col % 2) * 14;
            return [X - 330 * (1 - push) + 190 * push * (1 - back1) * (1 - col / 9) - 0 + bump * (1 - col / 10), Y];
          }}
          f={(i) => (i === TIA ? (t > rules + 0.3 ? 'happy' : 'oh') : t > rules && t < maj + 1 ? 'oh' : 'happy')}
          look={(i) => (i === TIA ? [-1, 0] : [0.9, 0])}
        />
        <Line d={`M${LX} -40Q${LX + 26} 270 ${LX} 540T${LX} 1120`} p={pr(t, rules, rules + 0.4)} w={26} glow={0.5 + 0.4 * hop(t, maj, 0.5)} />
      </In>
    );
  };
  const book = () => {
    const H = 780,
      s = H / 1335,
      up = pr(t, stand - 0.1, stand + 0.4, back),
      pop = pr(t, stand + 0.2, stand + 0.6, back),
      v = knock(cam(t, [[bun, 960, 600, 1.35], [stand, 960, 580, 1.2], [LE(15) + 0.8, 960, 540, 1.08]]), t, stand + 0.2, 10);
    return (
      <In id="bookhall" v={v}>
        <Rays x={960} y={800} c="#9cc4ff" o={0.55 * pop} a={t * 6} r={1200} />
        <Line d="M-120 1010H560Q620 1008 640 960" w={18} glow={0.6} />
        {pop > 0 ? <BookUp t={t} x={1010} y={960} s={0.92 * pop} a={-3} open={0} face /> : <BookFlat t={t} x={960} y={960} w={760} h={415 * s} say={1} dent={up * 0.8} fx={-240} />}
        {up <= 0 ? (
          <Actor t={t} id="boss" x={950} y={966} gh={H} shadow={false} feel="worry" lx={t < wd(15, 'please') ? -0.9 : 0.9} />
        ) : (
          <Actor t={t} id="sneak" x={mix(1010, 1560, up)} y={970 - Math.sin(cl(up) * Math.PI) * 120} gh={H} feel="worry" lx={-0.9} ly={0.2} />
        )}
        <Actor t={t} id="idea" x={420} y={970} gh={H} feel={up > 0.5 ? 'grin' : 'keen'} lx={0.9} ly={0} a={-2} />
        {pop > 0 && <Sparks t={t} n={7} x={740} y={330} w={560} h={420} r={26} c="#cfe2ff" />}
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="15" list={[{a: 0, r: scale}, {a: many, r: wave, k: 'up'}, {a: bun, r: book, c: '#e2504c'}]} />
      <Word t={t} a={wd(15, 'No') - 0.05} b={cnt - 0.1} y={170} s={190} c="#fff" edge={COBALT}>NO</Word>
      <Word t={t} a={rules + 0.1} b={bun} x={1590} y={210} s={104} c="#fff" edge={COBALT}>RULES</Word>
    </g>
  );
};

/* 16  Everybody is equal. Everybody may speak, even Bunty. And no dinner may put anybody in danger. A judge checks this ... */
const Board: React.FC<{t: number; a: number; x: number; n: number; title: string; children?: any}> = ({t, a, x, n, title, children}) =>
  t < a ? null : (
    <G x={x} y={312} s={popIn(t, a, 0.4)} a={(1 - pr(t, a, a + 0.5, eo)) * 8 + sn(t, 3.6, n * 0.3) * 0.7}>
      <rect x={-256} y={-212} width={524} height={440} rx={22} fill="#5a4530" opacity={0.18} />
      <rect x={-262} y={-220} width={524} height={440} rx={22} fill="#fffef9" stroke={COBALT} strokeWidth={14} />
      <circle cx={-190} cy={-150} r={42} fill={COBALT} />
      <Txt x={-190} y={-132} s={54}>{n}</Txt>
      <Txt x={34} y={-128} s={62} c={COBALT}>{title}</Txt>
      {children}
    </G>
  );
const S16: React.FC<T> = ({t}) => {
  const eq = wd(16, 'equal') - 0.35,
    sp = wd(16, 'speak') - 0.2,
    bun = wd(16, 'Bunty'),
    jud = wd(16, 'judge') - 0.35,
    only = wd(16, 'only') - 0.35,
    nob = wd(16, 'nobody\'s');
  const rules = () => {
    const v = cam(t, [[162, 900, 480, 1.25], [eq, 700, 450, 1.25], [sp, 860, 500, 1.13], [bun, 950, 540, 1.06], [wd(16, 'dinner'), 1000, 530, 1.07], [jud + 0.4, 960, 520, 1.09]]),
      off = pr(t, eq + 0.45, eq + 0.95, ei),
      hit = wd(16, 'danger') - 0.1,
      px = t < hit ? mix(-330, -34, pr(t, wd(16, 'dinner') - 0.3, hit, (q) => q)) : mix(-34, -196, pr(t, hit + 0.1, hit + 1, eo));
    return (
      <In id="bookhall" v={v}>
        <Motes t={t} n={22} c="#fff" o={0.9} />
        <Board t={t} a={eq} x={390} n={1} title="EQUAL">
          {[LEELA, TIA, MAN].map((i, k) => (
            <g key={i}>
              <Plate t={t} i={i} x={(k - 1) * 152} y={70} r={62} f="happy" />
              {k === 0 && <Crown x={-152 - off * 60} y={22 - off * 330} s={0.62} a={-off * 40} o={1 - pr(off, 0.7, 1, lin)} />}
              {k === 2 && <G x={152 + off * 60} y={70 - off * 330} s={1.15} a={off * 40} o={1 - pr(off, 0.7, 1, lin)}><Snorkel /></G>}
            </g>
          ))}
          <Txt x={-76} y={90} s={56} c={COBALT} o={off}>=</Txt>
          <Txt x={76} y={90} s={56} c={COBALT} o={off}>=</Txt>
        </Board>
        <Board t={t} a={sp} x={960} n={2} title="SPEAK">
          {[11, BUNTY, 77].map((i, k) => (
            <g key={i}>
              <G x={(k - 1) * 152} y={-6 + (k === 1 ? -8 : 0)} s={popIn(t, sp + 0.25 + k * 0.12) * (k === 1 && t > bun - 0.2 ? 1.16 : 1)}>
                <path d="M-60 -46H60Q70 -46 70 -36V22Q70 32 60 32H10L-4 54L-10 32H-60Q-70 32 -70 22V-36Q-70 -46 -60 -46Z" fill={k === 1 ? '#fff0c8' : '#eaf2fd'} stroke={K} strokeWidth={5} strokeLinejoin="round" />
                {k === 1 ? <Cake x={0} y={28} s={0.15} t={t} /> : <Food d={k ? 'noodles' : 'dosa'} y={k ? 4 : -6} s={0.6} />}
              </G>
              <Plate t={t} i={i} x={(k - 1) * 152} y={136} r={54} f={sn(t, 0.36, k * 0.3) > 0 ? 'oh' : 'happy'} />
            </g>
          ))}
        </Board>
        <Board t={t} a={wd(16, 'no') - 0.1} x={1530} n={3} title="SAFE">
          <Line d="M20 -60V190" w={18} p={pr(t, wd(16, 'dinner') - 0.2, wd(16, 'dinner') + 0.2)} glow={0.4 + 0.5 * hop(t, hit, 0.5)} />
          <Plate t={t} i={TIA} x={134} y={78} r={72} f={t > hit ? 'happy' : 'oh'} lx={-0.7} />
          <g><clipPath id="b16"><rect x={-254} y={-90} width={262} height={300} /></clipPath><g clipPath="url(#b16)"><PeanutGuy t={t} i={0} x={px} y={150} s={1.15} bag={false} look={t < hit + 0.1 ? 1 : -1} sad={t > hit} /></g></g>
        </Board>
        <Chair x={960} y={1032} s={0.4} c="plain" />
        <Actor t={t} id="boss" x={952} y={1030} gh={534} feel={t > bun - 0.1 && t < jud ? 'open' : 'calm'} wide={0.4 + 0.6 * Math.abs(sn(t, 0.37))} ly={-0.4} />
      </In>
    );
  };
  const judge = () => {
    const inn = pr(t, jud - 0.1, jud + 0.75, eo),
      v = cam(t, [[jud, 860, 620, 1.18], [only + 0.6, 960, 600, 1.12]]),
      X = mix(1900, 1130, inn),
      hit = wd(16, 'checks');
    return (
      <In id="hall" v={v}>
        <Line d="M930 1010Q900 960 930 760" w={18} p={inn} glow={0.6} />
        <Actor t={t} id="judge" x={X} y={970 - Math.abs(Math.sin(t * 8)) * 8 * (1 - inn)} gh={830} feel={t > hit + 0.5 ? 'happy' : 'keen'} lx={-0.8} ly={0.5} />
        <PeanutGuy t={t} i={0} x={t < hit ? mix(300, 800, pr(t, jud, hit, lin)) : mix(800, 100, pr(t, hit + 0.35, hit + 2.2, lin))} y={985} s={1.8} bag={false} look={t < hit + 0.35 ? 1 : -1} walk={t < hit || t > hit + 0.35} />
      </In>
    );
  };
  const photo = () => {
    const v = cam(t, [[only, 860, 480, 1.35], [only + 0.8, 960, 520, 1.06], [LE(16) + 1, 1010, 520, 1.12]]);
    return (
      <In id="hall" v={v}>
        <Frame id="f16" x={720} y={470} w={1020} h={620} bg="#dff0f8">
          <path d="M-510 120H510V310H-510Z" fill="#bfe0c0" />
          {[...Array(90)].map((_, i) => {
            const row = Math.floor(i / 15),
              c = i % 15;
            return <Plate key={i} t={t} i={(i * 29) % 90} x={-406 + c * 58 + (row % 2 ? 20 : 0)} y={-190 + row * 82} r={35} f={i % 7 ? 'happy' : 'ok'} lx={t > nob - 0.4 ? 0.9 : 0} />;
          })}
        </Frame>
        <Actor t={t} id="judge" x={1550} y={975} gh={850} flip feel={t > nob ? 'happy' : 'calm'} lx={t > nob ? -0.8 : 0} />
        <G x={mix(1010, 1190, pr(t, nob - 0.25, nob + 0.2, back))} y={640} o={pr(t, nob - 0.3, nob - 0.15)}>
          <G a={82}><Arm x={0} y={210} l={210} s={0.8} c={PINK} /></G>
          <Cake x={46} y={-8} s={0.4} t={t} n={4} />
        </G>
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="16" list={[{a: 0, r: rules}, {a: jud, r: judge, k: 'whip'}, {a: only, r: photo, c: COBALT, x: 1300, y: 400}]} />
      <Word t={t} a={jud + 0.4} b={only} x={600} y={200} s={120} c="#fff" edge={COBALT}>JUDGE</Word>
    </g>
  );
};

/* 17  So the noodles stay, and the peanuts go. Tia still gets no dosa. But she is safe, and no ordinary vote can change that. */
const S17: React.FC<T> = ({t}) => {
  const noo = wd(17, 'noodles'),
    pea = wd(17, 'peanuts'),
    tia = wd(17, 'Tia') - 0.25,
    no = wd(17, 'dosa'),
    safe = wd(17, 'safe'),
    ord = wd(17, 'ordinary') - 0.2,
    vote = wd(17, 'vote');
  const kitchen = () => {
    const v = cam(t, [[174.3, 620, 520, 1.4], [noo + 0.4, 660, 520, 1.35], [pea - 0.2, 1000, 600, 1.12], [tia + 0.3, 1250, 640, 1.3]]),
      toss = hop(t, noo - 0.2, 0.75);
    const [hx, hy] = spot('serve', 380, 960, 820, [610, 262]);
    return (
      <In id="kitchen" v={v}>
        <g stroke={K} strokeWidth={7} strokeLinejoin="round">
          <path d="M1480 962V360H1800V962Z" fill="#bfe6b8" />
          <path d="M1480 820Q1640 770 1800 830V962H1480Z" fill="#8fcf86" />
          <circle cx={1720} cy={470} r={44} fill="#fff3a8" stroke="none" />
          <path d="M1460 962V336H1820V962H1800V360H1480V962Z" fill="url(#nWood)" />
          <path d={`M1480 360L${mix(1480, 1390, 1)} 330V990L1480 962Z`} fill="#e9f1f6" />
          <circle cx={1408} cy={670} r={9} fill="url(#nSilver)" strokeWidth={4} />
        </g>
        <Actor t={t} id="serve" x={380} y={960} gh={820} feel={toss > 0.1 ? 'grin' : 'happy'} lx={0.6} ly={toss > 0.1 ? -0.8 : 0} />
        <g stroke={K} strokeWidth={6} strokeLinejoin="round">
          <path d={`M${hx - 60} ${hy - 6}L${hx + 60} ${hy - 20}V${hy}L${hx - 60} ${hy + 14}Z`} fill="#4a4a55" />
          <path d={`M${hx + 50} ${hy - 60}H${hx + 330}Q${hx + 316} ${hy + 30} ${hx + 190} ${hy + 32}Q${hx + 64} ${hy + 30} ${hx + 50} ${hy - 60}Z`} fill="#5b6470" />
          <ellipse cx={hx + 190} cy={hy - 60} rx={140} ry={24} fill="#7a8592" />
        </g>
        <G x={hx + 190} y={hy - 84 - toss * 190} a={toss * 40} sx={1.5 + toss * 0.3} sy={1.1}>
          <path d="M-54 14Q-62 -26 -20 -28Q0 -44 24 -28Q62 -26 54 14Q0 30 -54 14Z" fill="#ffd98a" stroke={K} strokeWidth={4} />
          <path d="M-42 -2Q-30 -24 -10 -4T24 -6T46 0M-46 10Q-20 0 0 10T48 8" fill="none" stroke="#c98a2c" strokeWidth={4} />
          <path d="M-26 -20l12 -6M10 -24l12 6" stroke="#4c9a4a" strokeWidth={6} strokeLinecap="round" />
        </G>
        <Curl t={t} x={hx + 190} y={hy - 170 - toss * 100} h={120} />
        {[...Array(9)].map((_, i) => {
          const X = 420 + (t - pea + 1.4) * 900 - i * 104;
          return t < pea - 1.4 || X < 420 || X > 1660 ? null : <PeanutGuy key={i} t={t} i={i} x={X} y={985} s={1.35 - 0.3 * cl((X - 1300) / 360)} look={1} />;
        })}
      </In>
    );
  };
  const table = () => {
    const v = cam(t, [[tia, 860, 560, 1.4], [safe, 860, 720, 1.5], [ord, 960, 560, 1.12], [LE(17) + 1, 960, 550, 1.08]]),
      p = popIn(t, no + 0.25, 0.4),
      ring = pr(t, safe - 0.2, safe + 0.4);
    return (
      <In id="hall" v={v}>
        <Chair x={860} y={1040} s={0.62} c="plain" />
        <Actor t={t} id="hope" x={860} y={1240} gh={1000} feel={t > safe ? 'happy' : t > no ? 'calm' : 'worry'} lx={t < no ? 0.7 : 0} ly={t < no ? -0.7 : t < safe ? 0.8 : 0} />
        <Actor t={t} id="judge" x={mix(2250, 1490, pr(t, ord - 0.45, ord + 0.35, eo))} y={952} gh={800} flip feel={t > vote ? 'happy' : 'calm'} lx={-0.6} a={hop(t, vote + 0.35, 0.6) * -3} />
        {t < no + 0.12 && (
          <G x={1090} y={420 + sn(t, 2) * 8} s={popIn(t, tia + 0.15)}>
            <circle r={120} fill="#fff" fillOpacity={0.75} stroke="#fff" strokeWidth={8} />
            <Food d="dosa" s={1.1} />
          </G>
        )}
        {t > no + 0.12 && t < no + 0.6 && [...Array(10)].map((_, i) => <path key={i} d="M0 -90V-140" transform={`translate(1090 420) rotate(${i * 36}) translate(0 ${-60 * pr(t, no + 0.12, no + 0.6, eo)})`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={1 - pr(t, no + 0.2, no + 0.6)} />)}
        <Cloth y={962} h={300} />
        <Glow x={860} y={1030} r={250} c="#9cc4ff" o={0.8 * ring} />
        <ellipse cx={860} cy={1026} rx={215} ry={46} fill="none" stroke={COBALT} strokeWidth={15} pathLength={1} strokeDasharray={`${ring} 2`} />
        <Dinner x={860} y={1022} s={1.3} rim={CORAL}>{p > 0 && <Food d="noodles" y={-44} s={1.2 * p} />}</Dinner>
        <Curl t={t} x={860} y={930} h={50} w={6} o={0.7 * cl(p)} />
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="17" list={[{a: 0, r: kitchen}, {a: tia, r: table, k: 'whip'}]} />
      {t > ord - 0.2 && <Crowd t={t} n={8} rows={1} y={1275 + 200 * (1 - pr(t, ord - 0.2, ord + 0.2, eo))} s={1.05} up={(i) => (i === 3 || i === 4 ? 0 : during(t, vote - 0.4 + (i % 4) * 0.06, LE(17) + 1.2, 0.3))} />}
    </g>
  );
};

/* 18  Leela gets her crown back. She rings the bell beautifully, and decides nothing. A crown on top, elected people in charge ... */
const S18: React.FC<T> = ({t}) => {
  const cr = wd(18, 'crown') - 0.2,
    rings = wd(18, 'rings') - 0.35,
    bell = wd(18, 'bell'),
    dec = wd(18, 'decides') - 0.25,
    noth = wd(18, 'nothing'),
    top = wd(18, 'A', 1) - 0.25,
    tp = wd(18, 'top'),
    el = wd(18, 'elected') - 0.1,
    con = wd(18, 'constitutional');
  const gallery = () => {
    const v = cam(t, [[183.7, 960, 600, 1.2], [cr + 0.4, 960, 520, 1.35], [rings + 0.4, 960, 520, 1.5]]),
      p = drop(t, cr + 0.05, 0.5);
    return (
      <In id="gallery" v={v}>
        <Rays x={960} y={330} c="#fff3b0" o={0.6 * pr(t, cr, cr + 0.5)} a={t * 6} r={900} />
        <Motes t={t} n={20} c="#fff" o={0.8} />
        <Chair x={960} y={1010} s={0.62} />
        <Actor t={t} id="reign" x={960} y={1008} gh={828} feel={p >= 1 ? 'grin' : 'happy'} lx={0} ly={p < 1 ? -0.9 : 0} a={p >= 1 ? hop(t, cr + 0.55, 0.4) * -2 : 0}>
          {t > cr && <Crown x={371} y={mix(-640, 34, p)} s={1.15} />}
        </Actor>
        {p >= 1 && <Sparks t={t} n={7} x={760} y={150} w={400} h={260} r={24} />}
      </In>
    );
  };
  const hall = () => {
    const H = 880,
      BX = 760,
      BY = 975,
      swing = Math.sin((t - bell + 0.1) * 5.4) * 24 * Math.exp(-Math.max(0, t - bell) * 0.35) * pr(t, rings + 0.1, bell),
      f = spot('bell', BX, BY, H, HAND.pull),
      v = cam(t, [[rings, 760, 500, 1.1], [bell + 0.4, 800, 520, 1.08], [dec + 0.3, 960, 540, 1.14], [top + 0.5, 1000, 540, 1.2]]),
      sg = pr(t, noth - 0.1, noth + 0.45, lin);
    return (
      <In id="hall" v={v}>
        <path d={`M${f[0]} ${f[1] - 6}Q${f[0] - 60 + swing * 2} ${f[1] - 160} ${f[0] - 130} -40`} stroke={K} strokeWidth={15} fill="none" />
        <path d={`M${f[0]} ${f[1] - 6}Q${f[0] - 60 + swing * 2} ${f[1] - 160} ${f[0] - 130} -40`} stroke={GOLD} strokeWidth={7} fill="none" />
        <BigBell t={t} x={f[0] - 150} y={110} s={1.5} swing={swing} />
        {[0, 1, 2].map((i) => {
          const q = ((t - bell) * 0.9 + i / 3) % 1;
          return t < bell ? null : <circle key={i} cx={f[0] - 150} cy={260} r={160 + q * 420} fill="none" stroke="#fff" strokeWidth={10 * (1 - q)} opacity={(1 - q) * 0.9 * (1 - pr(t, dec, dec + 0.6))} />;
        })}
        <path d={`M${f[0] - 6} ${f[1] + 10}V${f[1] + 150}`} stroke={K} strokeWidth={13} strokeLinecap="round" />
        <path d={`M${f[0] - 6} ${f[1] + 10}V${f[1] + 150}`} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
        <Actor t={t} id="bell" x={BX} y={BY} gh={H} feel={t > dec ? 'bliss' : 'happy'} lx={t > dec ? 0.9 : -0.6} ly={t > dec ? 0.2 : -0.6}>
          <Crown x={302} y={84} s={1.1} a={-4} />
        </Actor>
        <G x={mix(2100, 1330, pr(t, dec - 0.15, dec + 0.3, back))} y={560} a={5 + sn(t, 1.6) * 2}>
          <G x={150} y={250} a={-38}><Arm x={0} y={420} l={470} s={1.15} c="#ffffff" /></G>
          <Menu x={0} y={0} s={1.15}>
            <Food d="soup" y={-56} s={1.05} />
            <path d="M-92 130H92" stroke="#cfd8e6" strokeWidth={6} />
            <path d="M-80 116q20 -56 34 -14t30 -18t26 20t34 -26t30 22" fill="none" stroke={PURPLE} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${sg} 2`} />
            {sg > 0 && sg < 1 && <G x={mix(-80, 96, sg)} y={104 + sn(t, 0.12) * 14} a={30}><path d="M-9 -14V-140H9V-14L0 6Z" fill={GOLD} stroke={K} strokeWidth={5} strokeLinejoin="round" /></G>}
          </Menu>
        </G>
        <Cloth y={962} h={260} />
        {[...Array(9)].map((_, i) => {
          const X = 130 + i * 210,
            j = Math.sin(t * 46 + i) * 3 * during(t, bell, dec + 0.5, 0.15);
          return (
            <g key={i} transform={`translate(${X + j} 1050)`} stroke={K} strokeWidth={5} strokeLinejoin="round">
              <path d="M-34 -96H34L26 8Q0 16 -26 8Z" fill="#e8f7fd" fillOpacity={0.85} />
              <path d="M-31 -58H31L26 8Q0 16 -26 8Z" fill="#8fd3f0" stroke="none" />
              <ellipse cy={-58} rx={31} ry={8} fill="#c6ecfa" strokeWidth={3} />
              <ellipse cy={-58} rx={8 + 18 * ((t * 1.6 + i * 0.2) % 1)} ry={2 + 4 * ((t * 1.6 + i * 0.2) % 1)} fill="none" stroke="#fff" strokeWidth={3} opacity={during(t, bell, dec + 0.6, 0.2)} />
            </g>
          );
        })}
      </In>
    );
  };
  const both = () => {
    const v = cam(t, [[top, 960, 430, 1.3], [el, 960, 470, 1.2], [con, 960, 520, 1.05], [LE(18) + 1, 960, 510, 1.1]]);
    return (
      <In id="gallery" v={v}>
        <Frame id="f18" x={960} y={410} w={1180} h={620} bg="#f3ecfb">
          <Rays x={0} y={-190} c="#fff3b0" o={0.8} a={t * 5} r={520} />
          <Crown x={0} y={mix(-560, -128, drop(t, tp - 0.35, 0.4))} s={1.45} />
          <Plate t={t} i={LEELA} x={0} y={-62} r={62} f="happy" />
          <path d="M-520 40H520" stroke="#cdbbe2" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" />
          <Ladle x={0} y={130} s={0.36} t={t} who="all" glow={pr(t, el + 0.5, el + 0.9)} />
          {REP.map((_, k) => {
            const q = pr(t, el + k * 0.06, el + 0.35 + k * 0.06, back),
              X = (k - 4) * 122 + (k < 4 ? -14 : k > 4 ? 14 : 0);
            return <Rep key={k} t={t} k={k} x={X} y={296 + (1 - q) * 400} s={0.82} c={k === 6 ? PINK : '#fff'} lx={cl((4 - k) / 2, -1, 1)} ly={-0.3} walk={1 - q} flag={k !== 4} />;
          })}
        </Frame>
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="18" list={[{a: 0, r: gallery}, {a: rings, r: hall, x: 960, y: 260, c: GOLD}, {a: top, r: both, k: 'down'}]} />
      <Word t={t} a={con - 0.1} y={960} s={96} c="#ffd76a" edge="#4f2a72">CONSTITUTIONAL MONARCHY</Word>
    </g>
  );
};

/* 19  Saturday, last dinner. Table six's man promised to listen, and spent Friday in the pool. But he is accountable to his table ... */
const S19: React.FC<T> = ({t}) => {
  const sat = wd(19, 'Saturday'),
    man = wd(19, 'Table') - 0.2,
    prom = wd(19, 'promised'),
    pool = wd(19, 'pool'),
    but = wd(19, 'But') - 0.1,
    acc = wd(19, 'accountable'),
    repl = wd(19, 'They', 1) - 0.25,
    cho = wd(19, 'choose'),
    tia = wd(19, 'Tia');
  const terrace = () => {
    const v = cam(t, [[193.8, 700, 540, 1.1], [man, 900, 620, 1.2], [prom + 0.5, 1250, 740, 1.45], [pool, 1420, 780, 1.6], [but, 1300, 720, 1.4], [acc, 1180, 620, 1.2]]),
      RX = mix(1960, 1480, pr(t, man - 0.3, man + 1.3, eo)) + sn(t, 5) * 14,
      RY = 910;
    return (
      <In id="terrace" v={v}>
        <Shimmer t={t} y0={790} y1={1060} x0={1300} x1={1910} n={34} c="#fff" o={0.7} />
        <Leaf x={720} y={mix(-260, 380, pr(t, sat - 0.25, sat + 0.15, back)) - 900 * pr(t, man - 0.1, man + 0.3, ei)} s={1.5} sub="DAY 6" c={CORAL}>SATURDAY</Leaf>
        {[...Array(9)].map((_, j) => {
          const i = 50 + j + (50 + j >= MAN ? 1 : 0),
            X = 330 + j * 104,
            q = pr(t, man - 0.4 + j * 0.05, man + 0.1 + j * 0.05, back);
          return (
            <g key={i}>
              <Slip x={X + 18} y={810 + (1 - q) * 500 - 30 * Math.abs(sn(t, 1.1, j * 0.13))} s={0.55} d={j % 3 ? 'dosa' : 'noodles'} a={8 + sn(t, 0.9, j * 0.2) * 9} />
              <Rep t={t} k={5} i={i} x={X} y={985 + (j % 2) * 34 + (1 - q) * 500} s={0.86} flag={false} f={t > pool - 0.2 ? 'oh' : 'ok'} lx={1} ly={-0.1} />
            </g>
          );
        })}
        <Flag t={t} x={RX + 232} y={RY + 26} n={6} s={0.95} a={9 + sn(t, 3.2) * 3} wet c="#e2504c" />
        <RingMan t={t} x={RX} y={RY} s={0.92} toe={t > prom && t < but ? 1 : 0.2} />
        {[0, 1].map((i) => {
          const q = (t * 0.5 + i / 2) % 1;
          return <ellipse key={i} cx={RX} cy={RY + 44} rx={180 + q * 130} ry={36 + q * 26} fill="none" stroke="#fff" strokeWidth={6 * (1 - q)} opacity={1 - q} />;
        })}
        {t < but && t > prom - 0.2 && (
          <G x={RX - 230} y={RY - 250} s={popIn(t, prom - 0.2)} a={sn(t, 2) * 2} o={1 - pr(t, but - 0.25, but)}>
            <path d="M-150 -70H150Q168 -70 168 -52V52Q168 70 150 70H110L128 112L62 70H-150Q-168 70 -168 52V-52Q-168 -70 -150 -70Z" fill="#fff" stroke={K} strokeWidth={6} strokeLinejoin="round" />
            <G x={-78} y={4}><path d="M-34 -12Q-38 -56 6 -56Q48 -52 42 -8Q38 14 20 24Q18 50 -4 50Q-20 48 -20 32" fill="#d99762" stroke={K} strokeWidth={6} strokeLinecap="round" /><path d="M-14 -14Q-14 -34 6 -34Q24 -32 20 -10Q14 2 4 6" fill="none" stroke={K} strokeWidth={5} strokeLinecap="round" /></G>
            {t > pool - 0.7 ? <path d="M-130 54L-24 -54" stroke="#d8323c" strokeWidth={15} strokeLinecap="round" strokeDasharray="160" strokeDashoffset={160 * (1 - pr(t, pool - 0.7, pool - 0.45))} /> : null}
            <G x={76} y={0} s={1.1 * popIn(t, prom + 0.1)}><Tick x={0} y={0} s={0.9 * (1 - pr(t, pool - 0.6, pool - 0.4))} />{t > pool - 0.5 && <path d="M-46 -6Q-34 -22 -20 -6T6 -6T32 -6T56 -6M-46 24Q-34 8 -20 24T6 24T32 24T56 24" fill="none" stroke="#3aa0cf" strokeWidth={11} strokeLinecap="round" opacity={pr(t, pool - 0.5, pool - 0.25)} />}</G>
          </G>
        )}
      </In>
    );
  };
  const back2 = () => {
    const v = cam(t, [[but, 1000, 560, 1.25], [acc, 960, 540, 1.1], [repl + 0.4, 960, 560, 1.16]]),
      tug = pr(t, acc - 0.15, acc + 0.9, eio),
      LX = mix(1500, 700, tug),
      LY = 390 + Math.abs(sn(t, 1.2)) * 12 - Math.sin(tug * Math.PI) * 30;
    return (
      <In id="terrace" v={v}>
        <Shimmer t={t} y0={790} y1={1060} x0={1300} x1={1910} n={30} c="#fff" o={0.7} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((j) => {
          const i = 50 + j + (50 + j >= MAN ? 1 : 0);
          return <Rep key={i} t={t} k={5} i={i} x={200 + j * 100 + sn(t, 0.5) * 5 * (1 - tug)} y={1000 + (j % 2) * 30} s={0.86} flag={false} f={tug > 0.6 ? 'happy' : 'ok'} lx={cl((LX - (200 + j * 100)) / 200, -1, 1)} ly={-0.8} />;
        })}
        <path d={`M640 910Q${mix(1100, 640, tug)} ${mix(980, 860, tug)} ${LX} ${LY + 330}`} stroke={K} strokeWidth={11} fill="none" />
        <path d={`M640 910Q${mix(1100, 640, tug)} ${mix(980, 860, tug)} ${LX} ${LY + 330}`} stroke={CREAM} strokeWidth={6} fill="none" />
        <RingMan t={t} x={1500} y={930} s={0.86} toe={0} />
        <Ladle x={LX} y={LY} s={0.6} t={t} who="none" glow={0.7 * tug} a={Math.sin(tug * Math.PI) * -26} />
        <G x={LX + 40} y={LY + 80} a={Math.sin(tug * Math.PI) * 30}><Ticket x={130} y={60} s={1.3} a={sn(t, 1.8) * 5} stamp={1} /></G>
      </In>
    );
  };
  const swap = () => {
    const v = cam(t, [[repl, 900, 600, 1.2], [cho, 1000, 600, 1.3], [tia, 1240, 560, 1.4], [LE(19) + 1, 1240, 540, 1.5]]),
      turn = pr(t, repl + 0.1, repl + 0.5),
      H = 800,
      TX = 1300,
      TY = 1000,
      go = pr(t, cho - 0.25, tia - 0.05, back),
      h = spot('idea', TX, TY, H, HAND.tip, true),
      dry = t > cho + 0.05;
    return (
      <In id="terrace" v={v}>
        <Shimmer t={t} y0={790} y1={1060} x0={1300} x1={1910} n={30} c="#fff" o={0.7} />
        <RingMan t={t} x={1700} y={900} s={0.7} toe={t > tia - 0.3 ? 1 : 0} />
        <Glow x={TX} y={600} r={460} c="#fff4c8" o={0.9 * pr(t, tia - 0.2, tia + 0.2)} />
        <Flag t={t} x={mix(720, h[0], go)} y={mix(1000, h[1] + 130, go) - Math.sin(cl(go) * Math.PI) * 160} n={6} s={1.2} wet={!dry} c="#e2504c" a={mix(12, 0, go)} />
        <Actor t={t} id="idea" x={TX} y={TY - 26 * hop(t, tia, 0.4)} gh={H} flip feel={t > tia - 0.1 ? 'grin' : 'keen'} lx={t > tia ? 0 : -0.8} ly={-0.2} />
        <G x={h[0] + 2} y={h[1] + 14} s={0.62}><Hand fist x={0} y={34} s={1} /></G>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => {
          const i = [50, 51, 53, 54, 55, 57, 58, 59][j],
            X = 250 + j * 112;
          return <Rep key={i} t={t} k={5} i={i} x={X} y={1000 + (j % 2) * 30 - 40 * hop(t, tia + 0.05 + j * 0.04, 0.4)} s={0.92} flag={false} f={t > tia - 0.1 ? 'happy' : 'ok'} lx={turn < 0.5 ? -1 : 1} ly={-0.3} />;
        })}
        {t > tia && <Sparks t={t} n={7} x={980} y={260} w={560} h={360} r={24} />}
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="19" list={[{a: 0, r: terrace}, {a: but, r: back2, k: 'whipl'}, {a: repl, r: swap, c: CORAL}]} />
      <Word t={t} a={acc - 0.1} b={repl} x={960} y={140} s={112} c="#fff" edge={COBALT}>ACCOUNTABLE</Word>
    </g>
  );
};

/* 20  Tia wants dosa. But she is not there for Tia. She passes a soup pot: seven of ten secret slips say dosa. One table changes sides ... */
const S20: React.FC<T> = ({t}) => {
  const wants = wd(20, 'wants'),
    but = wd(20, 'But') - 0.15,
    she = wd(20, 'She', 2) - 0.25,
    pot = wd(20, 'pot'),
    sev = wd(20, 'seven') - 0.3,
    slips = wd(20, 'slips'),
    one = wd(20, 'One') - 0.3,
    ch = wd(20, 'changes'),
    four = wd(20, 'Four') - 0.3,
    five = wd(20, 'five');
  const lake = () => {
    const v = cam(t, [[204.2, 960, 560, 1.12], [wants + 0.4, 960, 580, 1.25], [but, 900, 600, 1.2], [she, 760, 580, 1.24]]),
      off = pr(t, but + 0.35, but + 0.95, eio),
      bob = sn(t, 2.4) * 8;
    return (
      <In id="dosaland" v={v}>
        <Shimmer t={t} y0={680} y1={860} x0={300} x1={1700} n={26} c="#fff" o={0.7} />
        <DosaBoat t={t} x={1120 + pr(t, but + 1, she + 0.4, ei) * 200} y={800 + bob} s={1.1} engine={1} a={sn(t, 3) * 1.2} />
        <Actor t={t} id="idea" x={mix(1130, 520, off)} y={mix(758 + bob, 1010, off) - Math.sin(off * Math.PI) * 190} gh={720} flip={off < 0.1} feel={t < but ? 'bliss' : off >= 1 ? 'keen' : 'worry'} lx={off >= 1 ? 0.7 : 0} ly={off >= 1 ? 0 : -0.3} shadow={off >= 1} />
        {[...Array(8)].map((_, i) => {
          const q = (t * 0.3 + i / 8) % 1;
          return <circle key={i} cx={820 + i * 90} cy={700 - q * 240} r={8 + 14 * q} fill="#fff" opacity={0.5 * (1 - q)} />;
        })}
      </In>
    );
  };
  const round6 = () => {
    const H = 980,
      TX = 560,
      TY = 1040,
      px = spot('pot', TX, TY, H, [560, 470]),
      v = cam(t, [[she, 760, 560, 1.12], [pot, 860, 560, 1.22], [sev, 900, 560, 1.2]]);
    return (
      <In id="hall" v={v}>
        <Actor t={t} id="pot" x={TX} y={TY} gh={H} feel="happy" lx={0.9} ly={0.2} />
        <Pot x={px[0] + 60} y={px[1] - 60 + 10 * hop(t, pot + 0.6, 0.3)} s={0.98} a={sn(t, 0.8) * 3}>
          {[...Array(10)].map((_, i) => {
            const a = she + 0.45 + i * 0.17,
              q = cl((t - a) / 0.42);
            return q <= 0 || q >= 1 ? null : <G key={i} x={mix(420 - (i % 3) * 60, (i % 3) * 30 - 30, q)} y={mix(60, 40, q) - Math.sin(q * Math.PI) * 300} a={(1 - q) * 240}><Slip x={0} y={0} s={0.62} back /></G>;
          })}
        </Pot>
        {[px[0] - 34, px[0] + 154].map((X, i) => <G key={i} x={X} y={px[1] - 2} s={0.62} a={i ? -70 : 70}><Hand fist x={0} y={0} s={1.1} skin="#dc9962" flip={i > 0} /></G>)}
        <Cloth y={962} h={260} />
        {[...Array(5)].map((_, j) => {
          const i = [50, 51, 53, 54, 55][j],
            up = during(t, she + 0.3 + j * 0.17, she + 0.8 + j * 0.17, 0.15);
          return <G key={i}><Arm x={1120 + j * 170} y={1230 - 150 * up} l={330} s={0.95} c={['#3aa89a', '#79bde6', '#f3dcae', '#a9b85a', '#c96a4a'][j]} fist a={-10} /><Slip x={1064 + j * 170} y={900 - 150 * up} s={0.62} back a={-12} o={t < she + 0.45 + j * 0.17 ? 1 : 0} /></G>;
        })}
      </In>
    );
  };
  const rows = () => {
    const v = {cx: 960, cy: 540, z: 1.05 + 0.02 * (t - sev)};
    return (
      <g>
        <Place id="hall_blur" v={v} d={1} />
        <Cloth y={860} h={400} />
        <Pot x={1610} y={270} s={1.05} a={-112 + sn(t, 0.5) * 3} />
        {[...Array(10)].map((_, i) => {
          const d = i < 7,
            k = d ? i : i - 7,
            a = sev + 0.05 + i * 0.1,
            q = pr(t, a, a + 0.45, eo),
            X = 340 + k * 172,
            Y = d ? 400 : 700;
          return t < a ? null : <G key={i} x={mix(1500, X, q)} y={mix(290, Y, q) - Math.sin(q * Math.PI) * 120} a={(1 - q) * 300 + sn(t, 3, i * 0.3) * 1.5}><Slip x={0} y={0} s={1.3 + 0.1 * hop(t, slips + 0.3 + i * 0.06, 0.4) * (d ? 1 : 0)} d={d ? 'dosa' : 'noodles'} /></G>;
        })}
        <Txt x={170} y={455} s={150 * popIn(t, slips)} c={NAVY}>7</Txt>
        <Txt x={170} y={755} s={150 * popIn(t, slips + 0.2)} c={NAVY}>3</Txt>
      </g>
    );
  };
  const above = () => {
    const c = SEAT(TIA),
      v = cam(t, [[one, 1400, 540, 1.9], [ch, 1300, 540, 1.5], [four + 0.3, 960, 540, 1.04]]),
      sw = pr(t, ch - 0.15, ch + 0.25, back);
    return (
      <In id="above" v={v}>
        {[...Array(9)].map((_, k) => <Round key={k} k={k} />)}
        <Glow x={TABLE(5)[0]} y={TABLE(5)[1]} r={300} c="#ffe48a" o={0.9 * sw} />
        <Ninety t={t} f={(i) => (Math.floor(i / 10) === 5 && sw > 0.5 ? 'happy' : 'ok')} />
        {[...Array(9)].map((_, k) => {
          const [X, Y] = TABLE(k),
            d: Dish = k === 5 ? (sw > 0.5 ? 'dosa' : 'noodles') : FRI[k];
          return (
            <G key={k} x={X} y={Y} sx={k === 5 ? Math.max(0.1, Math.abs(1 - 2 * cl(sw))) : 1}>
              <circle r={62} fill={d === 'dosa' ? '#ffe9a0' : '#d8f1f8'} stroke={K} strokeWidth={4} />
              <Food d={d} s={0.72} />
            </G>
          );
        })}
        <Flag t={t} x={c[0] + 20} y={c[1] - 6} n={6} s={0.6} c={sw > 0.5 ? '#e0a21e' : '#e2504c'} />
      </In>
    );
  };
  const count = () => {
    const mv = pr(t, five - 0.5, five - 0.02, eio),
      z = 1.06 + 0.02 * (t - four);
    const tile = (k: number, d: Dish, X: number, Y: number, hot = false) => (
      <G key={k} x={X} y={Y}>
        <rect x={-150} y={-60} width={300} height={120} rx={16} fill={hot ? '#ffe9a0' : '#fffef9'} stroke={K} strokeWidth={5} />
        <G x={-60}><Food d={d} s={0.76} /></G>
        <path d="M46 0L70 24L108 -26" stroke="#3aa845" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </G>
    );
    return (
      <g>
        <Place id="hall_blur" v={{cx: 960, cy: 540, z}} d={1} />
        <Cloth y={905} h={300} />
        {[0, 1, 2, 3].map((i) => tile(i, 'dosa', 770, 878 - i * 132))}
        {[0, 1, 2, 3].map((i) => tile(10 + i, 'noodles', 1150, 878 - i * 132))}
        {tile(20, mv > 0.5 ? 'dosa' : 'noodles', mix(1150, 770, mv), 878 - 4 * 132 - Math.sin(mv * Math.PI) * 90, true)}
        <path d="M560 418H1360" stroke={COBALT} strokeWidth={8} strokeDasharray="22 16" />
        <Txt x={510} y={760} s={210 * (mv < 0.9 ? 1 : 1 + 0.25 * hop(t, five, 0.5))} c={NAVY}>{mv < 0.9 ? '4' : '5'}</Txt>
        <Txt x={1420} y={760} s={210} c={NAVY}>{mv < 0.3 ? '5' : '4'}</Txt>
        <Confetti t={t} a={five + 0.05} x={770} y={330} n={70} v={1000} />
      </g>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="20" list={[{a: 0, r: lake}, {a: she, r: round6, k: 'whip'}, {a: sev, r: rows, c: COBALT, x: 1200, y: 560}, {a: one, r: above, k: 'up'}, {a: four, r: count, k: 'down'}]} />
    </g>
  );
};

/* 21  Dosa for ninety! Four tables lose, and grumble. That is allowed. But nobody steals the ladle. They will win the vote at breakfast. */
const S21: React.FC<T> = ({t}) => {
  const nin = wd(21, 'ninety') - 0.1,
    four = wd(21, 'Four') - 0.25,
    gr = wd(21, 'grumble'),
    all = wd(21, 'allowed'),
    but = wd(21, 'But') - 0.2,
    st = wd(21, 'steals'),
    they = wd(21, 'They') - 0.25,
    vote = wd(21, 'vote'),
    br = wd(21, 'breakfast');
  const kitchen = () => {
    const v = cam(t, [[216.9, 800, 560, 1.15], [nin, 960, 540, 1.05]]),
      [hx, hy] = spot('serve', 420, 960, 820, [610, 240]);
    return (
      <In id="kitchen" v={v}>
        <Actor t={t} id="serve" x={420} y={960 - Math.abs(sn(t, 0.5)) * 14} gh={820} feel="grin" lx={0.6} ly={-0.5} />
        <ellipse cx={hx + 20} cy={hy - 6} rx={150} ry={20} fill="url(#nSilver)" stroke={K} strokeWidth={6} />
        {[...Array(6)].map((_, i) => <Food key={i} d="dosa" x={hx + 20 + sn(t, 0.7, i * 0.1) * 3 * i} y={hy - 40 - i * 40 + 0} s={1.05} a={(i % 2 ? 4 : -4) + sn(t, 0.7) * i * 0.5} />)}
        <Cloth y={962} h={260} x0={-100} />
        {[...Array(5)].map((_, i) => {
          const h = hop(t, 217.0 + i * 0.16, 0.6);
          return (
            <g key={i}>
              <ellipse cx={820 + i * 230} cy={1010} rx={104} ry={26} fill="#4a5260" stroke={K} strokeWidth={6} />
              <ellipse cx={820 + i * 230} cy={1004} rx={84} ry={17} fill="#69727f" />
              <Food d="dosa" x={820 + i * 230} y={985 - h * 330} s={1.15} a={h * 360} />
              <Curl t={t + i} x={820 + i * 230} y={950} h={80} w={8} o={0.6} />
            </g>
          );
        })}
      </In>
    );
  };
  const hall = () => {
    const x = kf(t, [[nin, 0], [nin + 0.4, 700]], eio),
      long = mix(2600, 1060, pr(t, nin - 0.05, nin + 0.6, eo));
    return (
      <g>
        <Place id="hall" v={{cx: 960 - x * 0.05, cy: 560, z: 1.12}} d={1} />
        <Actor t={t} id="cheer" x={420} y={1000 - Math.abs(Math.sin(((t - nin) / 0.62) * Math.PI)) * 70} gh={960} shadow={false} feel="laugh" />
        <Confetti t={t} a={nin + 0.1} x={960} y={300} n={60} v={1000} />
        <Cloth y={850} h={400} />
        <Dinner x={480} y={985} s={1.7} rim={CORAL} />
        <DosaBoat t={t} x={long} y={930} s={1.25} len={1150} />
        <Bowl x={330} y={1010} s={0.9} k="chutney" />
        <Bowl x={1760} y={1010} s={0.9} k="dal" />
      </g>
    );
  };
  const grumble = () => {
    const v = cam(t, [[four, 960, 540, 1.1], [gr, 960, 540, 1.04], [but, 960, 540, 1.08]]),
      los = [0, 2, 3, 6];
    return (
      <In id="above" v={v}>
        {[...Array(9)].map((_, k) => <Round key={k} k={k} />)}
        <Ninety
          t={t}
          f={(i) => (los.includes(Math.floor(i / 10)) ? (t > all + 0.2 && i % 3 === 0 ? 'ok' : 'sad') : 'happy')}
          a={(i) => (los.includes(Math.floor(i / 10)) ? sn(t, 0.5, i * 0.17) * 9 * pr(t, gr - 0.3, gr) : 0)}
        />
        {[...Array(9)].map((_, k) => <Food key={k} d="dosa" x={TABLE(k)[0]} y={TABLE(k)[1]} s={0.72} a={-8} />)}
        {los.map((k, j) => {
          const [X, Y] = TABLE(k),
            p = popIn(t, four + 0.25 + j * 0.1);
          return (
            <G key={k} x={X + 110 + sn(t, 2.4, j * 0.2) * 10} y={Math.max(70, Y - 96)} s={p * 1.05}>
              <path d="M-70 34Q-104 30 -96 0Q-92 -24 -62 -22Q-52 -58 -10 -52Q20 -72 44 -40Q88 -44 86 -4Q92 32 58 34Z" fill="#dfe4ec" stroke={K} strokeWidth={5} strokeLinejoin="round" />
              <path d={`M-54 6q10 -24 22 0t22 0t22 0t22 0t18 -4`} fill="none" stroke="#6a7486" strokeWidth={8} strokeLinecap="round" strokeDasharray="150 20" strokeDashoffset={-t * 70} />
            </G>
          );
        })}
        <Tick x={960} y={540} s={3 * popIn(t, all - 0.05)} />
      </In>
    );
  };
  const steal = () => {
    const H = 780,
      v = cam(t, [[but, 960, 560, 1.12], [st, 900, 560, 1.3], [they + 0.3, 880, 560, 1.36]]),
      shy = pr(t, st + 0.25, st + 0.6);
    return (
      <In id="hall" v={v}>
        <Rays x={1180} y={360} c="#fff3b0" o={0.6} a={t * 6} r={900} />
        <Chair x={680} y={952} s={H / 1335} c="plain" />
        <Actor t={t} id="boss" x={670} y={950} gh={H} feel={shy > 0.5 ? 'calm' : 'sly'} lx={shy > 0.5 ? -0.9 : 0.9} ly={shy > 0.5 ? -0.5 : 0} />
        <G x={1180} y={360}>
          <Ladle x={0} y={0} s={0.72} t={t} who="none" glow={0.7} a={-6 * hop(t, st, 0.6)} />
          <g transform={`translate(${-6} -6)`}>
            {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 26} 0)`}><ellipse rx={18} ry={22} fill="#fff" stroke={K} strokeWidth={4} /><circle cx={-8 + (shy > 0.5 ? 4 : 0)} cy={4} r={9} fill="#2a1710" /><path d={`M${-16 * d} -34L${14 * d} -28`} stroke={K} strokeWidth={6} strokeLinecap="round" /></g>)}
          </g>
        </G>
      </In>
    );
  };
  const poster = () => {
    const H = 860,
      v = cam(t, [[they, 960, 560, 1.12], [vote, 1000, 540, 1.16], [LE(21) + 1, 1000, 540, 1.25]]),
      hang = pr(t, they, they + 0.45, back),
      [px, py] = spot('sneak', 560, 975, H, HAND.fistB);
    return (
      <In id="terrace" v={v}>
        <Glow x={1500} y={420} r={620} c="#fff0b0" o={0.8} />
        <G x={px + 214} y={py + 40} a={-3 + sn(t, 1.4) * 3} s={hang}>
          <path d="M-10 -40V560H10V-40Z" fill="url(#nWood)" stroke={K} strokeWidth={6} />
          <rect x={-230} y={-250} width={460} height={420} rx={16} fill="#fffaf0" stroke={K} strokeWidth={7} />
          <rect x={-206} y={-226} width={412} height={372} rx={8} fill="none" stroke={MUSTARD} strokeWidth={10} />
          <Food d="toast" y={20} s={1.9 + 0.2 * hop(t, br, 0.5)} a={sn(t, 0.9) * 5} />
          <Tick x={138} y={-150} s={1.3 * popIn(t, vote)} />
        </G>
        <Actor t={t} id="sneak" x={560} y={975 - Math.abs(sn(t, 0.7)) * 10} gh={H} feel="grin" lx={0.8} ly={0} />
        {[0, 1, 2].map((j) => <Rep key={j} t={t} k={[0, 2, 3][j]} x={1050 + j * 118} y={1010 - 30 * Math.abs(Math.sin(t * 6 + j))} s={0.95} f="happy" lx={-1} ly={-0.3} />)}
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="21" list={[{a: 0, r: kitchen}, {a: nin, r: hall, k: 'whip'}, {a: four, r: grumble, k: 'up'}, {a: but, r: steal, c: MUSTARD}, {a: they, r: poster, k: 'whip'}]} />
    </g>
  );
};

/* 22  So do not only ask who rules. Ask who gave them the ladle, and who can take it back. */
const S22: React.FC<T> = ({t}) => {
  const rules = wd(22, 'rules'),
    ask2 = wd(22, 'Ask', 2) - 0.1,
    gave = wd(22, 'gave'),
    who3 = wd(22, 'who', 3) - 0.3,
    take = wd(22, 'take'),
    bk = wd(22, 'back');
  const wall = () => {
    const v = cam(t, [[226.1, 520, 420, 1.45], [rules, 1330, 420, 1.45], [ask2 + 0.4, 960, 540, 1.04], [who3 + 0.3, 960, 560, 1.07]]),
      dn = (k: number) => pr(t, gave - 0.35 + k * 0.14, gave + 0.1 + k * 0.14);
    return (
      <In id="gallery" v={v}>
        <Motes t={t} n={22} c="#fff" o={0.8} />
        {WALL.map((X, k) => (
          <g key={k}>
            {k === 4 && <Glow x={X} y={330} r={320} c="#fff0a0" o={0.8} />}
            <Frame id={'g22' + k} x={X} y={330} w={224} h={300} bg={BGS[k]} a={sn(t, 4, k * 0.2) * 0.8}>
              <G y={-16} s={0.94}><Holder k={k} t={t} read={1} /></G>
            </Frame>
            <Ladle x={X + 92} y={200} s={0.2} t={t} who={k === 4 ? 'all' : 'none'} glow={0.8} a={14} />
            <path d={`M${X + 60} 372Q${X + 130} 560 ${X} 690`} fill="none" stroke={K} strokeWidth={11} pathLength={1} strokeDasharray={`${dn(k)} 2`} />
            <path d={`M${X + 60} 372Q${X + 130} 560 ${X} 690`} fill="none" stroke={GOLD} strokeWidth={5} pathLength={1} strokeDasharray={`${dn(k)} 2`} />
            <G x={X} y={800} s={popIn(t, gave + k * 0.14)}>
              <circle r={118} fill="#fffef9" stroke={k === 4 ? GOLD : K} strokeWidth={k === 4 ? 12 : 6} />
              <clipPath id={'c22' + k}><circle r={106} /></clipPath>
              {k === 0 && <g clipPath="url(#c220)"><circle r={106} fill="#f7ecd6" /><G y={18} s={0.8}><Bust who="grandma" t={t} /></G></g>}
              {k === 1 && <G y={90} a={12}><Arm x={0} y={0} l={150} s={1} c={MUSTARD} fist /></G>}
              {k === 2 && <Cake x={0} y={80} s={0.34} t={t} />}
              {k === 3 && <g clipPath="url(#c223)"><G y={-60} s={0.72}><Holder k={3} t={t} read={1} /></G></g>}
              {k === 4 && [...Array(90)].map((_, j) => {
                const rr = Math.sqrt((j + 0.5) / 90) * 100,
                  g = j * 2.39996 + t * 0.3;
                return <Plate key={j} t={t} i={j} x={Math.cos(g) * rr} y={Math.sin(g) * rr} r={9.5} f="happy" />;
              })}
            </G>
          </g>
        ))}
      </In>
    );
  };
  const book = () => {
    const H = 860,
      TX = 780,
      TY = 975,
      h = spot('idea', TX, TY, H, HAND.tip),
      pull = pr(t, take - 0.1, bk + 0.5, eio),
      LX = 1180,
      LY = mix(-60, 330, pull) + sn(t, 3) * 6,
      v = cam(t, [[who3, 960, 520, 1.12], [bk + 0.5, 960, 560, 1.12], [LE(22) + 1.2, 960, 560, 1.18]]);
    return (
      <In id="bookhall" v={v}>
        <Rays x={LX} y={LY} c="#fff3b0" o={0.7 * pull} a={t * 6} r={1200} />
        <Motes t={t} n={26} c="#fff" o={0.9} />
        {[210, 350, 1500, 1650].map((X, i) => <G key={X} x={X} y={-20} a={sn(t, 3, i * 0.2) * 3}><path d={`M0 -40V${250 + (i % 2) * 60}`} stroke={K} strokeWidth={10} /><path d={`M0 -40V${250 + (i % 2) * 60}`} stroke="#c9bfae" strokeWidth={5} /><path d={`M-14 ${256 + (i % 2) * 60}L0 ${240 + (i % 2) * 60}L14 ${260 + (i % 2) * 60}`} stroke="#c9bfae" strokeWidth={6} fill="none" strokeLinecap="round" /></G>)}
        <path d={`M${h[0]} ${h[1]}Q${(h[0] + LX) / 2} ${mix(120, 520, pull)} ${LX} ${LY + 160}`} stroke={K} strokeWidth={13} fill="none" />
        <path d={`M${h[0]} ${h[1]}Q${(h[0] + LX) / 2} ${mix(120, 520, pull)} ${LX} ${LY + 160}`} stroke={GOLD} strokeWidth={6} fill="none" />
        <Ladle x={LX} y={LY} s={0.68} t={t} who="all" glow={0.9} />
        <Actor t={t} id="idea" x={TX} y={TY} gh={H} feel={pull > 0.7 ? 'happy' : 'keen'} lx={0.8} ly={-0.5} />
        <G x={h[0]} y={h[1] + 8} s={0.6}><Hand fist x={0} y={34} s={1} /></G>
        {pull > 0.8 && <Sparks t={t} n={7} x={960} y={150} w={460} h={420} r={24} />}
      </In>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="22" list={[{a: 0, r: wall}, {a: who3, r: book, k: 'down', d: 0.6}]} />
    </g>
  );
};

/* 23  Every table passed round a pot that day. One slip asked for bitter gourd ice cream. No name. It lost. But it was counted, like all the others. */
const S23: React.FC<T> = ({t}) => {
  const pot = wd(23, 'pot'),
    one = wd(23, 'One') - 0.2,
    ice = wd(23, 'ice'),
    name = wd(23, 'No') - 0.2,
    but = wd(23, 'But') - 0.25,
    cnt = wd(23, 'counted'),
    all = wd(23, 'all'),
    rec = LE(23) + 0.45;
  const above = () => {
    const v = cam(t, [[233.5, 960, 540, 1.3], [pot + 0.2, 960, 540, 1.04], [one + 0.3, 960, 540, 1.3]]);
    return (
      <In id="above" v={v}>
        <rect x={-50} y={-50} width={2100} height={1200} fill="#ffcf6a" opacity={0.2} />
        {[...Array(9)].map((_, k) => <Round key={k} k={k} />)}
        <Ninety t={t} f={() => 'happy'} look={(i, p) => toward(p, [960, 540])} />
        {[...Array(9)].map((_, k) => {
          const [X, Y] = TABLE(k),
            g = (t - 233.6) * 2.6 + k,
            tip = pr(t, pot - 0.35, pot + 0.1);
          return <Pot key={k} x={X + Math.cos(g) * 40 * (1 - tip)} y={Y - 20 + Math.sin(g) * 34 * (1 - tip)} s={0.42} a={tip * (X < 960 ? 60 : X > 960 ? -60 : 40)} k={1.6} />;
        })}
        {[...Array(90)].map((_, i) => {
          const [X, Y] = TABLE(Math.floor(i / 10)),
            a = pot - 0.1 + rnd(i) * 0.5,
            q = pr(t, a, a + 0.75, eio);
          return q <= 0 || q >= 1 ? null : <Slip key={i} x={mix(X, 960 + (rnd(i * 7) - 0.5) * 90, q)} y={mix(Y, 500, q) - Math.sin(q * Math.PI) * 130} s={0.3} a={q * 500 + i * 40} d={i % 2 ? 'dosa' : 'noodles'} back={i % 3 === 0} />;
        })}
        <Pot x={960} y={490} s={1.15 * popIn(t, pot - 0.7)} k={1.8}>
          {t > pot + 0.4 && [...Array(8)].map((_, i) => <Slip key={i} x={-64 + i * 18} y={-8 - (i % 3) * 12} s={0.36} a={i * 37} d={i % 2 ? 'dosa' : 'noodles'} />)}
        </Pot>
      </In>
    );
  };
  const judge = () => {
    const H = 830,
      JX = 700,
      v = cam(t, [[one, 760, 560, 1.12], [ice, 960, 540, 1.24], [name, 980, 540, 1.24], [name + 0.7, 1080, 540, 1.1], [but, 1180, 540, 1.16]]),
      up = pr(t, one + 0.1, one + 0.6, back),
      tn = pr(t, name + 0.1, name + 0.5, eio),
      see = t > name + 0.7;
    return (
      <In id="hall" v={v}>
        <Chair x={1560} y={952} s={0.56} />
        <Actor t={t} id="reign" x={1560} y={950} gh={748} feel={see ? 'sly' : 'calm'} lx={see ? 0.9 : -0.4} ly={see ? -0.95 : 0}>
          <Crown x={371} y={34} s={1.15} />
        </Actor>
        {see && [0, 1].map((i) => { const q = ((t - name) * 0.8 + i / 2) % 1; return <path key={i} transform={`translate(${1690 + q * 60 + i * 20} ${430 - q * 170}) rotate(10)`} d="M-14 16a12 9 0 1 0 12 -9V-34Q4 -18 18 -14M-2 8V-34" fill={PURPLE} stroke={PURPLE} strokeWidth={5} strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />; })}
        <Actor t={t} id="judge" x={JX - 300} y={960} gh={H} feel={see ? 'sly' : t > ice - 0.2 ? 'worry' : 'calm'} lx={0.8} ly={see ? 0 : 0.1} />
        <G x={960} y={mix(1200, 470, up)} s={2.5} a={sn(t, 2.6) * 2} sx={Math.max(0.05, Math.abs(1 - 2 * tn))}>
          <rect x={-54} y={-66} width={120} height={148} rx={6} fill="#5a4530" opacity={0.18} />
          <rect x={-60} y={-74} width={120} height={148} rx={6} fill="#fffef9" stroke={K} strokeWidth={2.4} />
          {tn < 0.5 ? <Scoop t={t} x={0} y={-6} s={0.37 * popIn(t, wd(23, 'gourd') - 0.1)} f="none" /> : <path d="M-36 46H36" stroke="#cfd8e6" strokeWidth={4} strokeDasharray="7 7" />}
        </G>
        <G x={970} y={mix(1500, 700, up)}><Arm x={0} y={420} l={430} s={1.15} c="#2a62b0" fist /></G>
        <Cloth y={975} h={260} />
        {t > name && <Crowd t={t} n={9} rows={1} y={1195 + 160 * (1 - pr(t, name, name + 0.35, eo))} look={() => (see ? 1 : 0)} />}
      </In>
    );
  };
  const pile = () => {
    const z = 1.06 + 0.05 * (t - but) / 3,
      dn = pr(t, but + 0.1, cnt - 0.05, eio),
      n = t < cnt ? 89 : 90;
    return (
      <g>
        <Place id="hall_blur" v={{cx: 960, cy: 560, z}} d={1} />
        <Cloth y={800} h={420} />
        <Glow x={780} y={640} r={560} c="#fff4c8" o={0.9} />
        <ellipse cx={780} cy={968} rx={250} ry={26} fill="#5a4530" opacity={0.2} />
        {[...Array(n)].map((_, i) => <g key={i} transform={`translate(${780 + (rnd(i) - 0.5) * 16} ${956 - i * 3.6})`}><path d="M-190 0L-150 -44H190L150 0Z" fill={i % 2 ? '#fffef9' : '#f1f4fa'} stroke={K} strokeWidth={i === n - 1 ? 5 : 1.4} strokeOpacity={i === n - 1 ? 1 : 0.55} strokeLinejoin="round" /></g>)}
        {t < cnt && <G x={780 - (1 - dn) * 480} y={mix(330, 610, dn) - Math.sin(dn * Math.PI) * 30} a={(1 - dn) * -10}><path d="M-190 0L-150 -44H190L150 0Z" fill="#fffef9" stroke={K} strokeWidth={5} strokeLinejoin="round" /><G x={0} y={-24} sy={0.4}><Scoop t={t} x={0} y={0} s={0.36} f="none" dish={false} /></G></G>}
        {t >= cnt && <G x={780} y={612} sy={0.4}><Scoop t={t} x={0} y={0} s={0.36} f="none" dish={false} /></G>}
        <Txt x={780} y={390} s={200 * (1 + 0.2 * hop(t, cnt, 0.4))} c={NAVY}>{n}</Txt>
        <G x={900 * (1 - pr(t, but + 0.1, cnt + 0.1, eo))}>
          <Actor t={t} id="pot" x={1660} y={1330} gh={1180} flip feel="happy" lx={0.8} ly={0} />
          <Scoop t={t} x={1330} y={760} s={1.02} f="happy" lx={-0.7} bow={hop(t, all, 0.9)} />
        </G>
        {t > cnt && <Sparks t={t} n={7} x={520} y={260} w={540} h={420} r={24} />}
      </g>
    );
  };
  return (
    <g>
      <Defs />
      <Shots t={t} id="23" list={[{a: 0, r: above}, {a: one, r: judge, c: COBALT}, {a: but, r: pile, c: '#a5cf6a'}]} />
      <Recap t={t} a={rec} rows={['Monarchy: power is handed down', 'Dictatorship: power is grabbed', 'Oligarchy: a few people hold it', 'Democracy: the people only lend it', 'The majority decides, rules protect the few']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [CORAL, 700, 700]},
  {C: S2, from: [COBALT, 800, 420]},
  {C: S3, from: [PURPLE, 960, 900]},
  {C: S4, from: ['#8a50b2', 1300, 500]},
  {C: S5, from: [MUSTARD, 960, 300]},
  {C: S6, from: ['#e2504c', 960, 800]},
  {C: S7, from: [PINK, 960, 500]},
  {C: S8, from: ['#cfc3ea', 1265, 400]},
  {C: S9, from: ['#3aa89a', 960, 540]},
  {C: S10, from: [GOLD, 960, 420]},
  {C: S11, from: ['#8f7fd6', 960, 540]},
  {C: S12, from: [COBALT, 960, 540]},
  {C: S13, from: [CORAL, 1236, 560]},
  {C: S14, k: 'dis'},
  {C: S15, k: 'dis'},
  {C: S16, from: [COBALT, 1010, 700]},
  {C: S17, from: ['#ffd98a', 700, 400]},
  {C: S18, from: [PURPLE, 860, 900]},
  {C: S19, from: [CORAL, 960, 540]},
  {C: S20, from: ['#e0a21e', 1240, 540]},
  {C: S21, from: ['#ffd98a', 770, 400]},
  {C: S22, from: ['#cfc3ea', 960, 400]},
  {C: S23, from: [COBALT, 1180, 360]},
];
