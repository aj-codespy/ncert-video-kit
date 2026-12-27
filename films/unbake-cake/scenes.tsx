// "Can You Un-Bake a Cake?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, GOLD, Glow, L, LE, Layer, Pic, Place, Point, Pop, Rays, Recap, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {at, Back, Badge, Behind, BLUE, Bub, Butter, Cake, cakeTop, Candle, Chalk, Clock, Cold, Crumb, Crust, Biscuit, Dish, Flame, Girl, Gone, GOLDY, Grain, GROWN, Hand, hop, hops, Ice, Jug, Kitchen, Lemon, Lens, Mark, Mug, NAVY, NewTag, Nook, Oven, Oxy, Paint, Pan, Paper, Party, PINK, Plate, popIn, Puff, Rewind, Slice, Smell, Soda, Stamp, Stand, SugarBowl, Tin, Water, Wax, World, type Feel} from './cast';

type T = {t: number};
const lin = (x: number) => x;
const FEET = 1590, // she stands behind the counter or the table; only the top half shows
  TALL = 1200;
/** a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={40 * (1 - p) + 10} />}
    </g>
  );
/** coloured words with a white edge */
const Word: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({c = PINK, ...p}) => (
  <g>
    <Pop {...p} c="#ffffff" edge={NAVY} s={p.s ?? 90} />
    <Pop {...p} c={c} edge="#ffffff" s={p.s ?? 90} />
  </g>
);
const Heart: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => (
  <path opacity={o} transform={`translate(${x} ${y}) scale(${s})`} d="M0 30C-46 -4 -34 -40 -12 -34Q-2 -31 0 -20Q2 -31 12 -34C34 -40 46 -4 0 30Z" fill="#ff6f9c" stroke="#fff" strokeWidth={5} />
);

/* 0  This cake is perfect. It is tall, golden, and still warm. There is just one problem. All the sugar is still in the bowl. */
const CX = 1180,
  CY = 1006,
  CS = 0.86,
  BX = 330,
  BY = 1004;
const S0: React.FC<T> = ({t}) => {
  const perf = wd(0, 'perfect'),
    tall = wd(0, 'tall'),
    gold = wd(0, 'golden'),
    warm = wd(0, 'warm'),
    there = wd(0, 'There'),
    prob = wd(0, 'problem'),
    sugar = wd(0, 'sugar'),
    bowl = wd(0, 'bowl');
  const v = knock(fly(t, [[0, 1090, 760, 1.42], [perf, 1080, 740, 1.36], [tall - 0.1, 1120, 680, 1.24], [gold, 1120, 690, 1.28], [warm + 0.4, 1080, 720, 1.42], [there, 1060, 730, 1.44], [prob + 0.1, 690, 790, 1.45], [sugar, 560, 800, 1.58], [bowl - 0.1, 580, 800, 1.58], [bowl + 0.35, 900, 640, 1.07], [LE(0) + 1, 900, 640, 1.09]]), t, bowl + 0.1, 14);
  const land = hop(t, -0.28, 120, 0.42),
    st = pr(t, tall - 0.12, tall + 0.32, back) * (1 - pr(t, gold + 0.35, gold + 0.75)),
    seen = t > there + 0.25,
    shock = t > bowl,
    h = hops(t, [perf - 0.1, shock ? bowl : -9], 34),
    wave = hops(t, [prob - 0.05, sugar - 0.15], 60);
  const gleam = pr(t, gold - 0.1, gold + 0.6, lin);
  const top = cakeTop(CY, CS);
  return (
    <g>
      <Paint />
      <Kitchen
        t={t}
        v={v}
        id="0"
        behind={
          <Girl t={t} id={shock ? 'gasp' : 'proud'} x={CX - 300} y={FEET + (shock ? hop(t, bowl, 40).y : sn(t, 1.4) * 4 - st * 128)} gh={TALL} mood={shock ? 'shock' : t > warm && t < there + 0.6 ? 'happy' : 'happy2'} lx={shock ? -0.9 : seen && t > prob ? -0.8 : 0.9} ly={shock ? 0.5 : 0.6} a={shock ? sn(t, 0.16) * 0.8 : 0} />
        }
      >
        {t > perf - 0.1 && t < there + 0.4 && <Glow x={CX} y={880} r={470 + 20 * sn(t, 1.4)} c="#ffe58a" o={0.85 * pr(t, perf - 0.1, perf + 0.3) * (1 - pr(t, there - 0.2, there + 0.4))} />}
        {st > 0 && (
          <g transform={`translate(1500 1000) scale(1 ${st})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
            <rect x={-34} y={-430} width={68} height={430} rx={12} fill="#fff" />
            <rect x={-34} y={-430} width={68} height={42} rx={12} fill={PINK} />
            {[...Array(14)].map((_, i) => (
              <path key={i} d={`M-34 ${-20 - i * 27}h${i % 2 ? 24 : 40}`} strokeWidth={5} />
            ))}
          </g>
        )}
        <Cake
          t={t}
          x={CX}
          y={CY + land.y + h.y}
          s={CS}
          q={land.q + h.q - st * 0.3}
          feel={shock ? 'oh' : seen ? (t > prob - 0.4 ? 'worry' : 'calm') : t > perf ? 'proud' : 'joy'}
          lx={seen ? -1 : 0}
          ly={seen ? 0.3 : 0}
          steam={pr(t, warm - 0.4, warm + 0.1) * (1 - pr(t, there - 0.1, there + 0.4))}
          l={t > perf && !seen ? [46, 40] : [56, 30 + sn(t, 0.9) * 12]}
          r={t > perf && !seen ? [60, -96 - 20 * sn(t, 0.6)] : [56, 30 - sn(t, 0.9) * 12]}
        />
        {gleam > 0 && gleam < 1 && (
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const p = cl(gleam * 1.8 - i * 0.14);
              return <Spark key={i} x={CX - 150 + i * 62} y={CY - 120 - (i % 3) * 64} r={52 * Math.sin(p * Math.PI)} c="#ffffff" />;
            })}
          </g>
        )}
        {t > perf && t < tall && <Sparks t={t} n={12} x={CX - 280} y={top - 90} w={560} h={330} r={26} c="#ffffff" />}
        {t > warm - 0.2 &&
          t < prob &&
          [0, 1, 2, 3].map((i) => {
            const p = cl((t - warm + 0.2 - i * 0.24) / 1.3);
            return p > 0 && p < 1 ? <Heart key={i} x={CX - 130 + i * 90 + sn(t, 1.4, i * 0.3) * 16} y={top - 10 - p * 190} s={0.62 + 0.3 * (i % 2)} o={Math.sin(p * Math.PI)} /> : null;
          })}
        <SugarBowl t={t} x={BX} y={BY + wave.y} s={0.92} q={wave.q} feel={t > sugar - 0.1 && t < bowl ? 'joy' : t > prob - 0.5 && t < sugar ? 'hope' : 'worry'} lx={t > bowl ? 1 : 0.4} l={[34, 30]} r={t > prob - 0.2 && t < bowl + 0.3 ? [46 + 20 * sn(t, 0.42), -92] : [30, 34]} />
        {t > sugar - 0.1 && t < bowl && <Sparks t={t} n={9} x={BX - 150} y={BY - 310} w={300} h={170} r={26} c="#ffffff" />}
      </Kitchen>
      <Point t={t} a={bowl + 0.12} x={proj(v, CX + 60, 0)[0]} y={proj(v, 0, CY - 236)[1]} dx={330} dy={-150} s={54} c="#ffe3ec">
        no sugar!
      </Point>
    </g>
  );
};

/* 1  The party is in two hours. So you must take the cake apart, and start again. Can you un-bake a cake? */
const S1: React.FC<T> = ({t}) => {
  const party = wd(1, 'party'),
    two = wd(1, 'two'),
    so = wd(1, 'So') - 0.12,
    apart = wd(1, 'apart'),
    again = wd(1, 'again'),
    can = wd(1, 'Can'),
    un = wd(1, 'un-bake'),
    cake = wd(1, 'cake', 2);
  const v1 = fly(t, [[L(1) - 0.4, 960, 560, 1.03], [party + 0.3, 960, 640, 1.18], [two, 1130, 720, 1.42], [so + 0.3, 1130, 720, 1.5]]),
    press = pr(t, can - 0.06, can + 0.06) * (1 - pr(t, cake + 0.15, cake + 0.35)),
    v2 = knock(knock(fly(t, [[so - 0.1, 1060, 760, 1.36], [apart - 0.2, 1010, 730, 1.24], [apart + 0.5, 960, 700, 1.17], [can - 0.3, 990, 780, 1.34], [un, 1020, 790, 1.42], [cake + 0.1, 1020, 780, 1.46], [cake + 0.5, 960, 690, 1.16], [LE(1) + 0.9, 960, 690, 1.2]]), t, apart, 26), t, cake + 0.12, 16);
  const drop = pr(t, apart - 0.26, apart, ei),
    try1 = t > can && t < cake + 0.12,
    k = pr(t, can, cake + 0.1, ei),
    fail = t > cake + 0.12,
    j = hops(t, [apart, cake + 0.12], 60),
    ck = hop(t, party - 0.15, 90);
  const p = pr(t, so - 0.1, so + 0.42, ei);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Party t={t} v={v1} id="1">
          <Stand1 t={t} x={880} y={960} />
          <Clock t={t} x={1300} y={965 + ck.y} s={0.95 * popIn(t, party - 0.2)} m={900 + (t - party) * 4} feel={t > two - 0.2 ? 'oh' : 'hope'} lx={-1} />
          <Cups x={420} y={950} />
        </Party>
      )}
      <Word t={t} a={two} b={so + 0.1} x={820} y={250} s={150}>
        2 hours!
      </Word>
      <Iris id="i1" x={760} y={620} p={p} c="#ff9dbd">
        <Kitchen t={t} v={v2} id="1" behind={<Girl t={t} id="think" x={1130} y={FEET + (t > apart ? hop(t, apart, 30).y : 0)} gh={TALL} mood={t > apart && t < can ? 'shock' : fail ? 'worry' : 'sly'} lx={-0.8} ly={0.7} a={sn(t, 2.2) * 0.8} />}>
          {drop > 0 && <Rewind t={t} x={640} y={1010 - (1 - drop) * 900} s={0.98} press={press} />}
          <Puff t={t} a={apart} x={640} y={1010} r={210} n={13} c="#ffffff" />
          <Cake
            t={t}
            x={1130 + (try1 ? Math.sin(t * 70) * 7 * k : 0)}
            y={CY + j.y}
            s={CS * 1.04}
            q={j.q + (try1 ? 0.16 * Math.sin((t - can) * 17) * k : 0)}
            lean={try1 ? -8 * k + Math.sin(t * 43) * 2 * k : t > can - 0.5 && t < can ? -4 : 0}
            feel={fail ? 'worry' : try1 ? 'strain' : t > apart && t < apart + 0.5 ? 'oh' : t > again ? 'hope' : 'calm'}
            lx={t > apart - 0.4 && !fail ? -1 : 0}
            steam={0}
            l={press > 0.3 ? [220, -54] : t > can - 0.45 && t < can ? [200, -130] : [54, 34]}
            r={try1 ? [58, -70 + Math.sin(t * 40) * 6] : fail ? [66, -60] : [54, 34]}
          />
          <Puff t={t} a={cake + 0.12} x={1130} y={860} r={330} n={16} c="#ffffff" />
        </Kitchen>
        <Back t={t} a={can} b={cake + 0.14} no />
      </Iris>
      <Word t={t} a={un - 0.05} x={470} y={280} s={92}>
        un-bake a cake?
      </Word>
    </g>
  );
};
/** the empty cake stand that waits at the party */
const Stand1: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y - 66})`}>
    <Stand w={250} />
    <g opacity={0.65 + 0.35 * sn(t, 1)} fill="none" stroke={PINK} strokeWidth={8} strokeDasharray="22 17" strokeDashoffset={-t * 40} strokeLinecap="round">
      <path d="M-180 -196V0A180 40 0 0 0 180 0V-196A180 40 0 0 1 -180 -196A180 40 0 0 1 180 -196" fill="#fff" fillOpacity=".45" />
    </g>
    <text y={-50} textAnchor="middle" fontSize={150} fontWeight={800} fontFamily="Montserrat" fill={PINK} stroke="#fff" strokeWidth={16} paintOrder="stroke">
      ?
    </text>
  </g>
);
const Cups: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={4} rx={190} ry={18} fill="#56406e" opacity=".18" stroke="none" />
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={i} cx={-70} cy={-8 - i * 14} rx={104} ry={20} fill={i % 2 ? '#ffd3e0' : '#fff'} />
    ))}
    {[60, 150].map((X, i) => (
      <g key={X} transform={`translate(${X} ${i * 16})`}>
        <path d="M-36 -104L-27 0Q0 8 27 0L36 -104Z" fill={i ? 'url(#uPink)' : 'url(#uBlue)'} />
        <ellipse cy={-104} rx={36} ry={9} fill="#fff" />
        <path d="M6 -104L26 -168" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/* 2  Some things do go backwards. With an adult, melt some butter, then put it in the fridge. It sets again. Still butter. */
const S2: React.FC<T> = ({t}) => {
  const go = wd(2, 'go'),
    bk = wd(2, 'backwards'),
    ad = wd(2, 'With') - 0.1,
    melt = wd(2, 'melt'),
    put = wd(2, 'then') - 0.05,
    fr = wd(2, 'fridge') - 0.1,
    sets = wd(2, 'sets'),
    still = wd(2, 'Still');
  // the butter walks to the right, then backwards, then hops into the pan
  const fwd = pr(t, L(2) - 0.4, bk - 0.1, lin),
    rev = pr(t, bk, ad + 0.1, lin),
    bx = mix(860, 1330, fwd) - rev * 250,
    into = pr(t, ad + 0.1, ad + 0.62, lin),
    px = 760,
    py = 1006,
    X = mix(bx, px, into),
    Y = mix(960, py - 124, into) - Math.sin(into * Math.PI) * 190,
    m = pr(t, melt, put + 0.1, eio);
  const v1 = fly(t, [[L(2) - 0.4, 1090, 760, 1.3], [bk, 1160, 790, 1.42], [ad, 1090, 760, 1.3], [ad + 0.7, 880, 790, 1.42], [put, 830, 820, 1.56]]),
    walk = pr(t, put, fr + 0.4, lin),
    gx = mix(1180, 640, walk),
    v2 = fly(t, [[put - 0.1, 830, 650, 1.18], [fr + 0.4, 560, 620, 1.42]]),
    v3 = knock(fly(t, [[fr - 0.1, 960, 480, 1.3], [sets - 0.3, 930, 520, 1.58], [still - 0.4, 950, 520, 1.52], [LE(2) + 0.8, 990, 520, 1.6]]), t, sets + 0.22, 14);
  const p = pr(t, fr - 0.05, fr + 0.4, ei),
    set = t > sets + 0.2,
    out = pr(t, still - 0.55, still - 0.1, lin),
    ox = mix(905, 1115, out),
    oy = 630 - Math.sin(out * Math.PI) * 210 - (1 - out) * 22,
    lnd = hops(t, [still + 0.05], 34);
  return (
    <g>
      <Paint />
      {t < put + 0.02 && (
        <Nook t={t} v={v1} id="2" behind={<Girl t={t} id="proud" x={1010} y={FEET - 60} gh={TALL * 0.94} mood={t > bk && t < ad ? 'laugh' : m > 0.3 ? 'happy2' : 'calm'} lx={cl((X - 1010) / 260, -1, 1)} ly={0.9} a={sn(t, 1.9) * 1.2} />}>
          <Pan t={t} x={px} y={py} s={0.86} hot={t > ad ? 1 : 0.2}>
            {into >= 1 && <Butter t={t} x={0} y={-138} s={0.98} melt={m} feel={m > 0.6 ? 'bliss' : m > 0.1 ? 'oh' : 'joy'} />}
          </Pan>
          {t > ad - 0.4 && (
            <g transform={`translate(${(1 - pr(t, ad - 0.35, ad + 0.15, eo)) * 900} 0)`}>
              <Hand {...GROWN} x={1106} y={868} a={171} s={1.05} flip pose="fist" />
            </g>
          )}
          {into < 1 && <Butter t={t} x={X} y={Y - 26 - Math.abs(Math.sin(t * 13)) * 7} s={mix(1.12, 0.84, into)} a={sn(t, 0.48) * 3 + into * -360} feel={rev > 0 && into === 0 ? 'proud' : 'calm'} lx={0.8} legs={into > 0 ? 0 : 1} arms l={[34, 10 + 14 * sn(t, 0.48)]} r={[34, 10 - 14 * sn(t, 0.48)]} />}
          {m > 0.1 && (
            <g fill="#fff">
              {[0, 1, 2, 3, 4].map((i) => {
                const q = (t * 0.8 + i * 0.21) % 1;
                return <circle key={i} cx={px - 120 + i * 60 + sn(t, 1.6, i * 0.3) * 10} cy={py - 190 - q * 170} r={10 + q * 22} opacity={0.75 * (1 - q)} />;
              })}
            </g>
          )}
        </Nook>
      )}
      <Back t={t} a={bk - 0.02} b={ad + 0.05} />
      <Word t={t} a={bk} b={ad + 0.1} x={1480} y={170} s={100}>
        backwards!
      </Word>
      <Word t={t} a={ad + 0.35} b={put} x={1640} y={330} s={62} c={BLUE}>
        with an adult
      </Word>
      {t >= put + 0.02 && p < 1 && (
        <Kitchen
          t={t}
          v={v2}
          id="2k"
          open={pr(t, put + 0.15, fr + 0.1)}
          behind={
            <g>
              <Girl t={t} id="carry" flip x={gx} y={FEET - Math.abs(Math.sin(t * 9)) * 16} gh={TALL} mood="calm" lx={0.6} ly={0.6} a={sn(t, 0.7) * 1.4} />
              <Dish x={at('carry', gx, 0, TALL, 676, 0, true)[0]} y={at('carry', gx, FEET, TALL, 0, 548, true)[1] - Math.abs(Math.sin(t * 9)) * 16} s={0.86} a={sn(t, 0.7) * 2}>
                <Butter t={t} x={sn(t, 0.7) * 6} y={-58} s={0.72} melt={1} feel="bliss" />
              </Dish>
            </g>
          }
        />
      )}
      <Iris id="i2" x={300} y={560} p={p}>
        <Cold t={t} v={v3}>
          <Rewind t={t} x={690} y={628} s={0.5} lit={set ? pr(t, sets + 0.2, sets + 0.35) : 0} press={set ? 1 : 0} />
          <Puff t={t} a={sets + 0.2} x={905} y={540} r={170} n={11} c="#ffffff" />
          <Dish x={905} y={632} s={0.86} a={out > 0 && out < 1 ? -16 * Math.sin(out * Math.PI) : 0}>
            {out === 0 && (set ? <Butter t={t} x={0} y={-8} s={0.86} shape="dish" feel={t < sets + 0.7 ? 'oh' : 'joy'} q={hop(t, sets - 0.2, 0, 0.4).q} /> : <Butter t={t} x={sn(t, 0.6) * 5} y={-58} s={0.74} melt={1} feel={t > fr + 0.5 ? 'cold' : 'bliss'} />)}
          </Dish>
          {out > 0 && <Butter t={t} x={ox} y={oy + lnd.y} s={0.86} shape="dish" a={out < 1 ? Math.sin(out * Math.PI) * 14 : 0} q={lnd.q} feel={out < 1 ? 'oh' : 'proud'} lx={0.2} arms l={[30, t > still ? -66 : 20]} r={[30, t > still ? -66 : 20]} />}
          {t > sets + 0.1 && t < still - 0.4 && <Sparks t={t} n={12} x={740} y={440} w={330} h={230} r={28} c="#ffffff" />}
        </Cold>
      </Iris>
      <Back t={t} a={sets - 0.15} b={still - 0.5} />
      <Word t={t} a={still - 0.05} x={960} y={190} s={130} c={GOLDY}>
        still butter
      </Word>
    </g>
  );
};

/* 3  That is a physical change. The shape, size or state may change, but no new substance is made. */
const S3: React.FC<T> = ({t}) => {
  const ph = wd(3, 'physical'),
    sh = wd(3, 'shape'),
    si = wd(3, 'size'),
    st = wd(3, 'state'),
    but = wd(3, 'but') - 0.15,
    no = wd(3, 'no'),
    made = wd(3, 'made');
  const cut = sh - 0.34;
  const v1 = knock(fly(t, [[L(3) - 0.4, 1010, 720, 1.2], [ph, 1010, 630, 1.24], [cut, 1010, 630, 1.29]]), t, ph + 0.02, 16),
    v2 = fly(t, [[cut - 0.1, 740, 800, 1.5], [si - 0.35, 760, 800, 1.55], [si + 0.05, 960, 800, 1.5], [st + 0.35, 1150, 800, 1.42], [st + 0.8, 1000, 750, 1.27], [but + 0.3, 1330, 860, 1.6]]),
    v3 = fly(t, [[but - 0.1, 960, 620, 1.5], [no + 0.3, 960, 560, 1.12], [LE(3) + 0.8, 960, 560, 1.04]]);
  const f = pr(t, sh - 0.1, sh + 0.55),
    b = pr(t, si - 0.05, si + 0.3, eo),
    m = pr(t, st - 0.05, st + 0.75),
    p = pr(t, but - 0.05, but + 0.4, ei),
    lo = 1 - pr(t, no - 0.05, made - 0.25),
    h = hops(t, [L(3) + 0.05, ph], 60);
  return (
    <g>
      <Paint />
      {t < cut ? (
        <Nook t={t} v={v1} id="3" behind={<Girl t={t} id="proud" x={1010} y={FEET - 60} gh={TALL * 0.94} mood="happy2" ly={0.7} a={sn(t, 1.7) * 1.2} />}>
          <Butter t={t} x={1010} y={984 + h.y} s={1.12} q={h.q} shape="dish" feel="proud" arms l={[32, -60 + 14 * sn(t, 0.6)]} r={[32, -60 - 14 * sn(t, 0.6)]} />
          <Sparks t={t} n={9} x={800} y={760} w={420} h={220} r={24} c="#ffffff" />
        </Nook>
      ) : (
        p < 1 && (
          <Nook t={t} v={v2} id="3b" behind={<Girl t={t} id="think" x={1450} y={FEET - 60} gh={TALL * 0.94} mood="happy2" lx={-0.7} ly={0.8} flip={false} />}>
            <Paper t={t} x={690} y={985 + hop(t, sh + 0.5, 44).y} s={1.12} f={f} />
            <Chalk t={t} x={1000} y={985} s={1.02} b={b} />
            <Puff t={t} a={si} x={1000} y={890} r={120} n={10} c="#fff0f5" />
            <Ice t={t} x={1320} y={980} s={0.96} m={m} />
          </Nook>
        )
      )}
      <Mark t={t} a={ph} b={cut + 0.05} x={960} y={150} w="PHYSICAL CHANGE" c={BLUE} s={96} r={-3} />
      {t >= cut &&
        t < but + 0.2 &&
        (
          [
            ['shape', sh, 690],
            ['size', si, 1000],
            ['state', st, 1320],
          ] as [string, number, number][]
        ).map(([w, a, x]) => (
          <Word key={w} t={t} a={a - 0.02} b={but + 0.1} x={proj(v2, x, 0)[0]} y={proj(v2, 0, 1078)[1]} s={84} c={BLUE}>
            {w}
          </Word>
        ))}
      <Iris id="i3" x={1190} y={660} p={p}>
        <World id="syrupworld" t={t} v={v3}>
          {[...Array(24)].map((_, i) => {
            const c = i % 6,
              r = Math.floor(i / 6),
              jx = sn(t, 0.32, rnd(i)) * mix(3, 0, lo),
              ax = 960 + (c - 2.5) * 116 + jx,
              ay = 470 + r * 116 + sn(t, 0.29, rnd(i * 3)) * 3,
              q = i * 2.4,
              bx = 960 + (((c + (r % 2) * 0.5) - 2.75) / 2.75) * 590 + sn(t, 1.5, rnd(i * 5)) * 46,
              by = 612 + r * 88 + sn(t, 1.2, rnd(i * 7)) * 26;
            return <Water key={i} x={mix(ax, bx, lo)} y={mix(ay, by, lo) - Math.sin(lo * Math.PI) * 40 * sn(q, 5)} r={54} joy={lo > 0.5} lx={sn(t, 2, rnd(i))} />;
          })}
        </World>
      </Iris>
      <Back t={t} a={no - 0.05} b={made - 0.2} />
      <Word t={t} a={but + 0.3} b={no + 0.35} x={960} y={1000} s={80} c={BLUE}>
        water
      </Word>
      <Word t={t} a={no + 0.4} x={960} y={1000} s={80} c={BLUE}>
        ice again
      </Word>
      <Word t={t} a={no + 0.02} x={960} y={190} s={118} c={BLUE}>
        no new substance
      </Word>
    </g>
  );
};

/* 4  So if you cannot undo it, is it chemical? Not so fast. Crumble a biscuit. Nobody can un-crumble it. But every crumb is still biscuit. That is physical too. */
const CRUMBS = 17;
const S4: React.FC<T> = ({t}) => {
  const undo = wd(4, 'undo'),
    chem = wd(4, 'chemical'),
    not = wd(4, 'Not'),
    fast = wd(4, 'fast'),
    cr = wd(4, 'Crumble') - 0.18,
    bis = wd(4, 'biscuit'),
    nob = wd(4, 'Nobody'),
    it = wd(4, 'it', 3),
    but = wd(4, 'But') - 0.12,
    every = wd(4, 'every'),
    still = wd(4, 'still'),
    phys = wd(4, 'physical');
  // the chalk tries to go back together
  const tryIt = pr(t, undo - 0.25, undo + 0.1, eo) * (1 - pr(t, undo + 0.42, undo + 0.62, ei)),
    held = t < fast - 0.06 ? 1 - pr(t, not + 0.02, fast - 0.06, ei) : 0,
    up = kf(t, [[chem - 0.15, 900], [chem + 0.25, 330]], eo),
    hang = t > chem + 0.25 ? mix(34, 330, held) + sn(t, 0.11) * (t > fast - 0.06 ? 5 * (1 - pr(t, fast, fast + 0.4)) : 0) : up,
    gone = pr(t, cr - 0.25, cr + 0.1, ei) * 900;
  const v1 = knock(fly(t, [[L(4) - 0.4, 900, 760, 1.34], [undo, 860, 790, 1.44], [chem + 0.2, 900, 660, 1.2], [fast - 0.1, 830, 720, 1.34], [cr, 840, 700, 1.3]]), t, fast - 0.05, 13),
    v2 = knock(knock(fly(t, [[cr - 0.1, 1050, 640, 1.33], [bis + 0.3, 1090, 650, 1.36], [nob, 1080, 630, 1.3], [it - 0.1, 1080, 640, 1.38], [but + 0.3, 1080, 860, 1.6]]), t, bis + 0.12, 12), t, it + 0.1, 12),
    v3 = knock(fly(t, [[but - 0.1, 830, 850, 1.58], [still, 1060, 850, 1.56], [phys - 0.35, 1000, 780, 1.38], [phys + 0.2, 1000, 740, 1.24], [LE(4) + 0.8, 1000, 740, 1.28]]), t, phys, 24);
  const gx = 930,
    gy = FEET - 150,
    [hx, hy] = at('crumble', gx, gy, TALL, 566, 704),
    broken = t > bis + 0.1,
    join = pr(t, nob + 0.05, it - 0.35) * (t < it + 0.08 ? 1 : 0);
  const crumb = (i: number) => {
    const a = rnd(i * 3.1) * Math.PI * 2,
      q = Math.sqrt(rnd(i * 5.7)) * 74,
      from: [number, number] = [hx + Math.cos(a) * q, hy + 24 + Math.sin(a) * q],
      to: [number, number] = [1080 + (((i * 7) % CRUMBS) / (CRUMBS - 1) - 0.5) * 400, 972 + (i % 3) * 14 - 6],
      fall = (a0: number) => {
        const d = Math.max(0, t - a0 - rnd(i) * 0.05),
          T0 = Math.sqrt((to[1] - from[1]) / 1500),
          u = cl(d / T0),
          b = d > T0 ? Math.max(0, Math.sin(cl((d - T0) / 0.22) * Math.PI)) * 22 : 0;
        return [mix(from[0], to[0], u), mix(from[1], to[1], u * u) - b, (1 - u) * 60 + i * 37] as [number, number, number];
      };
    if (t > it + 0.08) return fall(it + 0.08);
    const [x, y, r] = fall(bis + 0.1);
    return [mix(x, hx + Math.cos(a) * q * 1.08 + (join > 0.98 ? sn(t, 0.07, rnd(i)) * 3 : 0), join), mix(y, hy + 24 + Math.sin(a) * q * 1.08, join) - Math.sin(join * Math.PI) * 40, r * (1 - join * 0.8)] as [number, number, number];
  };
  const p = pr(t, but - 0.06, but + 0.36, ei),
    st = kf(t, [[phys - 0.6, 900], [phys - 0.18, 420], [phys, 0], [phys + 0.22, 0], [phys + 0.62, 980]], (x) => x * x);
  return (
    <g>
      <Paint />
      {t < cr ? (
        <Nook t={t} v={v1} id="4" behind={<Girl t={t} id={t > fast - 0.1 ? 'gasp' : 'think'} x={1190} y={FEET - 60} gh={TALL * 0.94} mood={t > fast - 0.1 ? 'shock' : t > chem ? 'sly' : 'worry'} lx={-0.85} ly={t > chem && t < fast ? -0.6 : 0.7} />}>
          <Chalk t={t} x={820} y={985} s={1.3} b={1 - tryIt * 0.9} />
          <Puff t={t} a={undo + 0.55} x={820} y={960} r={170} n={11} c="#fff0f5" />
          {t > chem - 0.2 && (
            <g transform={`translate(0 ${-gone})`}>
              <Stamp x={820} y={848} up={hang} c={PINK} w={500} />
              <Word t={t} a={chem - 0.1} x={820} y={848 - hang - 60} s={62}>
                chemical?
              </Word>
            </g>
          )}
        </Nook>
      ) : (
        p < 1 && (
          <Nook t={t} v={v2} id="4b" behind={<Girl t={t} id="crumble" x={gx} y={gy} gh={TALL} mood={t > it ? 'worry' : t > nob ? 'sly' : 'happy2'} lx={0.5} ly={0.95} a={t < bis + 0.15 ? sn(t, 0.18) * 1.1 : sn(t, 1.4) * 0.7} />}>
            <ellipse cx={1080} cy={990} rx={262} ry={44} fill="#56406e" opacity=".2" />
            <ellipse cx={1080} cy={982} rx={258} ry={42} fill="#fff" stroke={NAVY} strokeWidth={5} />
            <ellipse cx={1080} cy={980} rx={214} ry={31} fill="#eaf4fd" stroke="#ff9dbd" strokeWidth={5} />
            {!broken && <Biscuit t={t} x={hx} y={hy + 24} r={88} a={sn(t, 0.2) * 3} feel={t > bis - 0.05 ? 'oh' : 'joy'} crack={pr(t, bis - 0.1, bis + 0.1)} />}
            {broken &&
              [...Array(CRUMBS)].map((_, i) => {
                const [x, y, a] = crumb(i);
                return <Crumb key={i} x={x} y={y} r={24 + rnd(i * 9) * 10} a={a} seed={i} face={0} />;
              })}
            <Puff t={t} a={bis + 0.1} x={hx} y={hy + 20} r={170} n={11} c="#ffe7bd" />
            <Puff t={t} a={it + 0.3} x={1080} y={960} r={240} n={12} c="#ffe7bd" />
          </Nook>
        )
      )}
      <Back t={t} a={undo - 0.25} b={undo + 0.45} no />
      <Back t={t} a={nob + 0.05} b={it + 0.08} no />
      <Word t={t} a={fast - 0.08} b={cr + 0.1} x={960} y={150} s={120}>
        not so fast!
      </Word>
      <Iris id="i4" x={960} y={760} p={p} c="#ffe7bd">
        <Nook t={t} v={v3} id="4c">
          {[...Array(13)].map((_, i) => {
            const row = i % 3,
              x = 560 + (i / 12) * 900 + (row - 1) * 14,
              y = 912 + row * 52,
              a = every - 0.1 + (i / 12) * 0.95,
              turn = popIn(t, a, 0.3),
              h = hops(t, [a, phys + 0.03 + rnd(i) * 0.06, phys + 0.62 + rnd(i) * 0.1], 40 + 34 * rnd(i * 3));
            return (
              <g key={i}>
                <ellipse cx={x} cy={y + 32} rx={42 + row * 5} ry={9} fill="#6b4a3a" opacity=".22" />
                <Crumb x={x} y={y + h.y} r={43 + row * 6} a={(rnd(i * 4) - 0.5) * 50 + (1 - turn) * 160} seed={i} face={turn} joy={t > still} lx={sn(t, 1.7, rnd(i))} />
              </g>
            );
          })}
          <Puff t={t} a={phys} x={1000} y={900} r={420} n={17} c="#ffe7bd" />
        </Nook>
        <Word t={t} a={still - 0.02} b={phys - 0.32} x={960} y={250} s={126} c={GOLDY}>
          still biscuit
        </Word>
        <Mark t={t} a={phys} x={960} y={330} w="PHYSICAL CHANGE" c={BLUE} s={104} r={-4} />
        {st < 900 && t > phys - 0.6 && <g transform="translate(960 440) scale(1.75)"><Stamp x={0} y={0} up={st / 1.75} c={BLUE} w={600} r={-4} /></g>}
      </Iris>
    </g>
  );
};

/* 5  Now, the cake. Heat made it, so surely cold will un-make it. You put it in the fridge. You now have a cold cake. */
const S5: React.FC<T> = ({t}) => {
  const ck = wd(5, 'cake'),
    heat = wd(5, 'Heat'),
    so = wd(5, 'so') - 0.1,
    cold = wd(5, 'cold'),
    fr = wd(5, 'fridge') - 0.12,
    now = wd(5, 'now'),
    a2 = wd(5, 'a') - 0.1,
    c2 = wd(5, 'cold', 2);
  const v1 = fly(t, [[L(5) - 0.4, 1130, 760, 1.42], [heat - 0.1, 1130, 770, 1.5], [heat + 0.45, 1360, 700, 1.4], [so, 1370, 700, 1.46]]),
    walk = pr(t, so, fr + 0.3, lin),
    gx = mix(1330, 690, walk),
    step = Math.abs(Math.sin(t * 7.5)) * 18,
    v2 = fly(t, [[so - 0.1, 1130, 660, 1.22], [cold + 0.5, 900, 640, 1.26], [fr + 0.3, 590, 620, 1.44]]),
    v3 = fly(t, [[fr - 0.1, 960, 800, 1.36], [now, 960, 830, 1.5], [a2 + 0.3, 960, 830, 1.58]]),
    v4 = knock(fly(t, [[a2 - 0.1, 960, 760, 1.5], [c2 + 0.35, 960, 650, 1.16], [LE(5) + 1.3, 960, 650, 1.2]]), t, c2 + 0.02, 10);
  const p = pr(t, fr - 0.05, fr + 0.4, ei),
    p2 = pr(t, a2 - 0.02, a2 + 0.3, ei),
    fz = pr(t, fr + 0.35, now + 0.45),
    shake = (k: number) => Math.sin(t * 58) * 3.4 * k,
    warm = pr(t, heat - 0.1, heat + 0.3),
    [px, py] = at('carry', gx, FEET - 40 - step, TALL, 660, 540, true),
    h = hops(t, [ck - 0.05, heat], 34),
    sneeze = hops(t, [LE(5) + 0.25], 30);
  return (
    <g>
      <Paint />
      {t < so ? (
        <Kitchen
          t={t}
          v={v1}
          id="5"
          behind={<Girl t={t} id="think" x={1190} y={FEET} gh={TALL} mood="happy2" lx={t > heat ? 0.8 : -0.4} ly={0.3} />}
          oven={
            <g opacity={warm}>
              <Glow x={1826} y={655} r={330 + 18 * sn(t, 0.9)} c="#ffb84a" o={0.85} />
              <rect x={1732} y={576} width={260} height={160} rx={8} fill="#ffd98a" />
              <rect x={1732} y={576} width={260} height={160} rx={8} fill="#ff9a4a" opacity={0.35 + 0.15 * sn(t, 0.7)} />
              <path d="M1736 700H1990" stroke="#8c5a3a" strokeWidth={5} />
              <Cake t={t} x={1838} y={700} s={0.36} base="none" arms={false} feel="bliss" />
            </g>
          }
        >
          {warm > 0 &&
            [0, 1, 2].map((i) => {
              const q = (t * 0.9 + i * 0.33) % 1;
              return <path key={i} d={`M${1700 - q * 300} ${600 + i * 62}q-26 -30 0 -60t0 -60`} stroke="#ff9a4a" strokeWidth={13} fill="none" strokeLinecap="round" opacity={warm * Math.sin(q * Math.PI)} />;
            })}
          <Cake t={t} x={1160} y={CY + h.y} s={CS} q={h.q} feel={t > heat ? 'bliss' : 'calm'} lx={t > heat ? 1 : 0} r={t > heat - 0.05 ? [84, -70 + 8 * sn(t, 0.5)] : [54, 34]} />
        </Kitchen>
      ) : (
        p < 1 && (
          <Kitchen
            t={t}
            v={v2}
            id="5b"
            open={pr(t, cold + 0.5, fr - 0.4)}
            behind={
              <g>
                <Girl t={t} id="carry" flip x={gx} y={FEET - 40 - step} gh={TALL} mood="happy" lx={0.6} a={sn(t, 0.84) * 1.6} />
                <Cake t={t} x={px} y={py} s={0.62} base="plate" feel="hope" lx={-1} l={[60, -50 + 12 * sn(t, 0.5)]} r={[46, 30]} lean={sn(t, 0.84) * 3} />
              </g>
            }
          >
            {[0, 1, 2, 3, 4].map((i) => {
              const q = (t * 0.55 + i * 0.2) % 1,
                o = pr(t, cold + 0.9, cold + 1.5);
              return <circle key={i} cx={350 + q * 230} cy={380 + i * 110 + q * 60} r={26 + 40 * q} fill="#fff" opacity={0.6 * o * (1 - q)} />;
            })}
          </Kitchen>
        )
      )}
      <Word t={t} a={cold - 0.03} b={fr - 0.05} x={1240} y={125} s={116} c={BLUE}>
        cold will undo it?
      </Word>
      {p2 < 1 && (
        <Iris id="i5" x={420} y={560} p={p} c="#d3eefd">
          <Cold t={t} v={v3}>
            <Clock t={t} x={560} y={985} s={0.94} m={180 + Math.max(0, t - fr) * 330} feel="oh" lx={1} />
            <Butter t={t} x={mix(1150, 1390, pr(t, fr + 0.35, now + 0.05, back))} y={980} s={0.92} shape="dish" feel={t > now ? 'joy' : 'oh'} lx={-1} arms r={[30, 20]} l={[34, t > now ? -60 : 10]} />
            <Cake t={t} x={960 + shake(fz)} y={988 - (1 - pr(t, fr, fr + 0.45, ei)) * 60} s={0.98} base="plate" feel={fz > 0.25 ? 'cold' : 'hope'} cold={fz} l={fz > 0.3 ? [26, 6] : [54, 30]} r={fz > 0.3 ? [26, 6] : [54, 30]} q={hop(t, fr + 0.0, 0).q * 0.5} />
          </Cold>
        </Iris>
      )}
      {p2 > 0 && (
        <Iris id="i5b" x={960} y={780} p={p2} c="#d3eefd">
          <Kitchen t={t} v={v4} id="5c" behind={<Girl t={t} id="gasp" x={960} y={FEET - 70 + hop(t, c2, 46).y} gh={TALL} mood={t > LE(5) + 0.35 ? 'worry' : 'shock'} ly={0.7} a={sn(t, 0.2) * 0.7} />}>
            <Cake t={t} x={960 + shake(1)} y={CY + sneeze.y} s={CS * 1.06} q={sneeze.q} feel="cold" cold={1} l={[24, 4]} r={[24, 4]} />
            {[0, 1, 2, 3, 4].map((i) => {
              const q = (t * 0.5 + i * 0.2) % 1;
              return <circle key={i} cx={760 + i * 100} cy={1000 - q * 70} r={16 + 26 * q} fill="#fff" opacity={0.7 * (1 - q)} />;
            })}
          </Kitchen>
          <Word t={t} a={c2 - 0.04} x={960} y={92} s={112} c={BLUE}>
            a cold cake
          </Word>
        </Iris>
      )}
    </g>
  );
};

/* 6  Go back into the batter. Baking soda met lemon juice, and made a gas: carbon dioxide. Its bubbles puffed up the cake. Then the oven set it firm, and turned the top brown. */
const S6: React.FC<T> = ({t}) => {
  const back0 = wd(6, 'back'),
    into = wd(6, 'into'),
    soda = wd(6, 'Baking'),
    met = wd(6, 'met'),
    made = wd(6, 'made'),
    gas = wd(6, 'gas'),
    co = wd(6, 'carbon'),
    its = wd(6, 'Its') - 0.12,
    puff = wd(6, 'puffed'),
    then = wd(6, 'Then') - 0.14,
    set = wd(6, 'set'),
    firm = wd(6, 'firm'),
    top = wd(6, 'top'),
    brown = wd(6, 'brown');
  const v0 = fly(t, [[L(6) - 0.4, 960, 760, 1.24], [into + 0.5, 960, 800, 1.6]]),
    v1 = knock(fly(t, [[into, 960, 620, 1.5], [soda, 960, 620, 1.12], [met + 0.4, 960, 720, 1.42], [made, 960, 720, 1.56], [gas + 0.3, 960, 600, 1.08], [co, 960, 520, 1.3], [its, 960, 510, 1.4]]), t, gas - 0.06, 26),
    v2 = fly(t, [[its - 0.1, 960, 660, 1.42], [puff + 0.5, 960, 560, 1.12], [then + 0.4, 960, 520, 1.06]]),
    v3: View = fly(t, [[then - 0.1, 960, 560, 1.0], [set, 960, 640, 1.16], [firm, 960, 680, 1.3], [top, 960, 640, 1.42], [brown + 0.3, 960, 640, 1.5], [L(7), 960, 720, 2.3]]);
  const p = pr(t, into + 0.02, into + 0.52, ei),
    walk = pr(t, into - 0.25, met, lin),
    boom = gas - 0.08,
    alive = t < boom,
    quake = pr(t, made - 0.1, boom, ei),
    sh = Math.sin(t * 62) * 8 * quake,
    shake = t > met ? Math.sin((t - met) * 17) * 13 * (1 - pr(t, made, made + 0.2)) : 0,
    p2 = pr(t, its - 0.02, its + 0.3),
    lift = pr(t, puff - 0.1, wd(6, 'cake') + 0.25, back),
    ceil = mix(560, 175, lift),
    p3 = pr(t, then - 0.05, then + 0.38, ei),
    firmK = pr(t, set - 0.1, firm + 0.15),
    late = pr(t, wd(6, 'up') + 0.1, then + 0.1, lin);
  const hero = kf(t, [[boom, 700], [gas + 0.5, 480], [its, 470]], eo);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Kitchen t={t} v={v0} id="6" behind={<Girl t={t} id="think" x={960} y={FEET} gh={TALL} mood="calm" ly={0.8} />}>
          <Cake t={t} x={960} y={CY} s={CS * 1.06} feel={t > back0 ? 'oh' : 'calm'} cold={1 - pr(t, back0 - 0.1, back0 + 0.3)} l={[30, -20]} r={[30, -20]} q={hop(t, back0, 0).q} />
        </Kitchen>
      )}
      <Back t={t} a={back0 - 0.12} b={into + 0.35} />
      <Iris id="i6" x={960} y={690} p={p} c="#ffd98a">
        {p2 < 1 && (
          <World id="batterworld" t={t} v={v1}>
            {[...Array(12)].map((_, i) => {
              const d = i % 2 ? 1 : -1,
                n = Math.floor(i / 2),
                x = 960 + d * (290 + n * 122 + (n % 2) * 24) + d * (1 - walk) * 760,
                y = 872 - (n % 3) * 44,
                a = boom + 0.12 + n * 0.13,
                r = 58 - (n % 3) * 5;
              if (t > a) {
                const q = t - a;
                return <Bub key={i} t={t} x={x + sn(t, 2.2, rnd(i)) * 24} y={y - 60 - q * (190 + 120 * rnd(i * 3)) - q * q * 40} r={(r + 8) * popIn(t, a, 0.3)} seed={i} />;
              }
              const h = hops(t, [met + 0.05 + rnd(i) * 0.2, met + 0.6 + rnd(i) * 0.2], 34);
              return d < 0 ? <Soda key={i} t={t} x={x} y={y + h.y} r={r} seed={i} go={walk < 1 ? 1 : 0} lx={1} /> : <Lemon key={i} t={t} x={x} y={y + h.y} r={r} seed={i} go={walk < 1 ? 1 : 0} lx={-1} />;
            })}
            {alive && (
              <g>
                <Glow x={960} y={800} r={90 + 330 * quake} c="#fff8d0" o={quake} />
                <Soda t={t} x={mix(-420, 812, walk) + sh} y={866} r={126} named go={walk < 1 ? 1 : 0} feel={quake > 0.15 ? 'oh' : 'joy'} lx={0.9} l={[34, 34]} r2={[32, -2 + shake]} q={quake * 0.12 * Math.sin(t * 30)} />
                <Lemon t={t} x={mix(2340, 1108, walk) - sh} y={866} r={126} named go={walk < 1 ? 1 : 0} feel={quake > 0.15 ? 'oh' : 'joy'} lx={-0.9} l={[32, -10 + shake]} r2={[34, 34]} q={-quake * 0.12 * Math.sin(t * 30)} />
              </g>
            )}
            {!alive && (
              <g>
                {[...Array(26)].map((_, i) => {
                  const q = t - boom - rnd(i * 7) * 0.5,
                    a = rnd(i * 3) * Math.PI * 2;
                  return q > 0 ? <Bub key={i} t={t} x={960 + Math.cos(a) * 640 * (1 - Math.exp(-q * 2.6)) + sn(t, 2, rnd(i)) * 16} y={790 + Math.sin(a) * 210 * (1 - Math.exp(-q * 2.6)) - q * (90 + 130 * rnd(i * 9))} r={(18 + 34 * rnd(i * 5)) * cl(q * 4)} seed={i + 30} /> : null;
                })}
                <Bub t={t} x={960 + sn(t, 3) * 14} y={hero + sn(t, 2.1) * 10} r={176 * popIn(t, boom + 0.05, 0.4)} tag feel="joy" seed={3} arms={[[40, 14], [44 + 14 * sn(t, 0.45), -84]]} />
              </g>
            )}
            <Puff t={t} a={boom} x={960} y={820} r={560} n={18} c="#fff8dc" />
          </World>
        )}
        {t > boom && t < boom + 0.3 && <rect width={1920} height={1080} fill="#fffdf0" opacity={0.9 * (1 - (t - boom) / 0.3)} />}
        <Word t={t} a={met + 0.05} b={boom + 0.05} x={960} y={150} s={84} c={GOLDY}>
          baking soda + lemon juice
        </Word>
        <Word t={t} a={co - 0.05} b={its + 0.05} x={960} y={950} s={128} c={BLUE}>
          carbon dioxide
        </Word>
        {p2 > 0 && p3 < 1 && (
          <g opacity={p2}>
            <World id="batterworld" t={t} v={v2} d={0.7} />
            <Layer v={v2}>
              {[...Array(21)].map((_, i) => {
                const col = i % 7,
                  row = Math.floor(i / 7),
                  r = [96, 78, 62][row] * (0.92 + 0.16 * rnd(i)),
                  x = 960 + (col - 3) * 262 + (row % 2) * 110 + sn(t, 2.4, rnd(i)) * 8,
                  y = ceil + 30 + r + row * 158 + Math.sin(col * 1.3 + t * 3) * 10 + (1 - popIn(t, its + rnd(i) * 0.3, 0.4)) * 700;
                return <Bub key={i} t={t} x={x} y={y} r={r} seed={i} feel={row === 0 ? (lift > 0.02 && lift < 0.95 ? 'strain' : 'joy') : 'joy'} arms={row === 0 ? [[18, -92], [18, -92]] : undefined} />;
              })}
              <path d={`M-700 -900H2620V${ceil}${[...Array(12)].map((_, i) => `Q${2620 - (i + 0.5) * 277} ${ceil + (i % 2 ? 66 : -14) + 10 * sn(t, 1.6, i * 0.2)} ${2620 - (i + 1) * 277} ${ceil + 14}`).join('')}Z`} fill="url(#uRaw)" stroke={INKB} strokeWidth={7} strokeLinejoin="round" />
              {[...Array(9)].map((_, i) => (
                <ellipse key={i} cx={-40 + i * 250} cy={ceil - 66 - 46 * (i % 2)} rx={52} ry={15} fill="#fff" opacity=".85" />
              ))}
              {/* one of them is late */}
              <Bub t={t} x={mix(-260, 1010, late)} y={mix(1010, ceil + 520, Math.max(0, late * 1.5 - 0.5)) - Math.abs(Math.sin(t * 11)) * 40} r={56} seed={77} feel="oh" lx={1} arms={[[24, -30 + 20 * sn(t, 0.3)], [24, -30 - 20 * sn(t, 0.3)]]} />
              {[0, 1, 2, 3].map((i) => (
                <path key={i} d={`M${300 + i * 440} ${ceil + 640}v${-70 * lift}l-22 26m22 -26l22 26`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={lift > 0 && lift < 1.02 ? 0.9 * (1 - pr(t, then - 0.4, then - 0.1)) : 0} />
              ))}
            </Layer>
          </g>
        )}
        <Iris id="i6c" x={960} y={620} p={p3} c="#ff9dbd">
          <Place2 v={v3} />
          <Layer v={v3}>
            <Oven t={t} heat={pr(t, then + 0.1, set)}>
              <g transform="translate(960 1000) scale(1.22)">
                <Tin t={t} x={0} y={0} rise={mix(0.62, 1, pr(t, then, firm))} set={firmK} brown={pr(t, wd(6, 'turned') - 0.05, brown + 0.15)} feel={t > brown ? 'proud' : t > set ? 'bliss' : 'hope'} />
              </g>
              {t > brown - 0.1 && <Sparks t={t} n={12} x={560} y={470} w={800} h={170} r={30} c="#ffffff" />}
            </Oven>
            <g transform={`translate(${520 * pr(t, set + 0.1, set + 0.7, ei)} ${-40 * pr(t, set + 0.1, set + 0.7, ei)})`}>
              <Hand {...GROWN} x={1482} y={62} a={-166} s={1} flip pose="pinch" sleeve="#8cc7f0" />
            </g>
          </Layer>
        </Iris>
      </Iris>
      <Word t={t} a={firm - 0.05} b={wd(6, 'top') - 0.1} x={960} y={170} s={120} c={GOLDY}>
        firm
      </Word>
      <Word t={t} a={brown - 0.05} b={brown + 0.7} x={960} y={150} s={120} c="#b4601c">
        golden brown
      </Word>
    </g>
  );
};
const INKB = '#a9773a';
const Place2: React.FC<{v: View}> = ({v}) => <g transform={`translate(${(960 - v.cx) * 0.2} 0)`}><Pic id="bakekitchen_blur" x={-150} y={-84} w={2220} /></g>;

/* 7  New gas. New brown crust. New smell. When a new substance is made, it is a chemical change. The baking soda is not hiding in there. It has become something else. */
const S7: React.FC<T> = ({t}) => {
  const gas = wd(7, 'gas'),
    crust = wd(7, 'crust'),
    smell = wd(7, 'smell'),
    when = wd(7, 'When'),
    sub = wd(7, 'substance'),
    chem = wd(7, 'chemical'),
    the = wd(7, 'The') - 0.14,
    hid = wd(7, 'hiding'),
    it = wd(7, 'It', 2) - 0.12,
    some = wd(7, 'something'),
    els = wd(7, 'else');
  const v1 = knock(fly(t, [[L(7) - 0.4, 620, 420, 1.3], [gas, 560, 400, 1.55], [gas + 0.5, 570, 400, 1.55], [wd(7, 'brown'), 990, 330, 1.52], [crust + 0.3, 1000, 330, 1.55], [smell - 0.15, 1360, 430, 1.52], [smell + 0.4, 1360, 430, 1.55], [sub, 960, 560, 1.08], [chem - 0.2, 960, 560, 1.12], [the + 0.4, 960, 580, 1.2]]), t, chem, 26),
    v2 = fly(t, [[the - 0.1, 660, 690, 1.42], [hid, 960, 690, 1.52], [it + 0.3, 1080, 700, 1.56]]),
    v3 = fly(t, [[it - 0.1, 960, 520, 1.4], [els, 960, 500, 1.2], [L(8) + 0.6, 960, 470, 1.12]]);
  const go = pr(t, when - 0.25, when + 0.4),
    arc = -Math.sin(go * Math.PI) * 120,
    hh = (i: number) => hops(t, [sub - 0.05 + i * 0.1, chem + 0.04 + i * 0.05, chem + 0.6 + i * 0.09], 60),
    p = pr(t, the - 0.02, the + 0.36, ei),
    p2 = pr(t, it - 0.02, it + 0.34, ei),
    st = kf(t, [[chem - 0.6, 1000], [chem - 0.18, 420], [chem, 0], [chem + 0.16, 0], [chem + 0.5, 1000]], (x) => x * x),
    gx = mix(500, 1010, pr(t, the, hid - 0.05, lin)),
    walking = t < hid - 0.05,
    step = walking ? Math.abs(Math.sin(t * 8)) * 16 : 0,
    lift = pr(t, hid - 0.05, hid + 0.25, back),
    turn = t < els - 0.06 ? Math.cos((t - it) * (5 + (t - it) * 3)) : 1,
    born = popIn(t, els - 0.06, 0.4),
    rise = pr(t, els + 0.3, L(8) + 0.5, ei);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <World id="spongeworld" t={t} v={v1}>
          <Glow x={mix(500, 960, go)} y={mix(330, 760, go)} r={420} c="#fffbe0" o={0.6} />
          {/* the gas */}
          <g transform={`translate(${mix(505, 430, go)} ${mix(320, 730, go) + arc + hh(0).y})`}>
            {[...Array(7)].map((_, i) => {
              const q = t - gas - i * 0.05;
              return q > 0 && go < 0.5 ? <Bub key={i} t={t} x={Math.cos(i * 0.9 + 0.4) * 210 * (1 - Math.exp(-q * 4))} y={Math.sin(i * 0.9 + 0.4) * 130 * (1 - Math.exp(-q * 4)) - q * 26} r={(18 + 12 * rnd(i)) * cl(q * 6)} seed={i + 5} o={1 - go * 2} /> : null;
            })}
            <Bub t={t} x={0} y={(1 - popIn(t, gas - 0.12, 0.4)) * 130} r={128 * popIn(t, gas - 0.12, 0.4)} tag q={hh(0).q} seed={3} feel={t > chem ? 'joy' : 'proud'} arms={[[36, t > chem ? -84 : 20], [40, -80 + 12 * sn(t, 0.5)]]} />
            <NewTag t={t} a={gas + 0.1} x={150} y={-120} s={mix(0.86, 0.95, go)} />
          </g>
          {/* the crust */}
          <g transform={`translate(${mix(1000, 960, go)} ${mix(210, 770, go) + arc + hh(1).y - (1 - popIn(t, wd(7, 'brown') - 0.1, 0.45)) * 330})`}>
            <Crust t={t} x={0} y={0} s={mix(1.02, 1.1, go)} q={hh(1).q} feel={t > chem ? 'joy' : 'proud'} l={[34, t > chem ? -86 : 30]} r={[34, t > crust ? -80 + 10 * sn(t, 0.6) : 30]} />
            <NewTag t={t} a={crust + 0.08} x={218} y={-104} s={mix(0.86, 0.95, go)} />
          </g>
          {/* the smell */}
          <g transform={`translate(${mix(1390, 1480, go)} ${mix(470, 690, go) + arc + hh(2).y})`}>
            <Smell t={t} x={0} y={0} s={mix(0.98, 0.72, go)} grow={pr(t, smell - 0.55, smell + 0.05)} feel={t > chem ? 'joy' : 'bliss'} />
            <NewTag t={t} a={smell + 0.08} x={150} y={-160} s={mix(0.86, 0.95, go)} />
          </g>
          {t > sub - 0.1 && t < chem && <Sparks t={t} n={12} x={320} y={560} w={1280} h={200} r={28} c="#ffffff" />}
          <Puff t={t} a={chem} x={960} y={960} r={520} n={18} c="#fff3cf" />
        </World>
      )}
      <Word t={t} a={wd(7, 'new', 4) - 0.1} b={chem - 0.3} x={960} y={230} s={136}>
        a new substance
      </Word>
      {p < 1 &&
        (
          [
            ['gas', 430],
            ['crust', 960],
            ['smell', 1480],
          ] as [string, number][]
        ).map(([w, x], i) => (
          <Word key={w} t={t} a={when + 0.3 + i * 0.1} b={the + 0.3} x={proj(v1, x, 0)[0]} y={proj(v1, 0, 942)[1]} s={74} c="#b4601c">
            {w}
          </Word>
        ))}
      {p < 1 && <Mark t={t} a={chem} x={960} y={270} w="CHEMICAL CHANGE" c={PINK} s={108} r={-4} />}
      {st < 990 && t > chem - 0.6 && (
        <g transform="translate(960 390) scale(1.8)">
          <Stamp x={0} y={0} up={st / 1.8} c={PINK} w={600} r={-4} />
        </g>
      )}
      {/* she goes to look for the baking soda */}
      <Iris id="i7" x={960} y={600} p={p} c="#fff3cf">
        <World id="spongeworld" t={t} v={v2}>
          <Gone t={t} x={330} y={740} r={74} o={pr(t, the + 0.1, the + 0.3) * (1 - pr(t, the + 0.75, the + 0.95))} />
          <Gone t={t} x={1150} y={540} r={74} o={pr(t, the + 0.6, the + 0.8) * (1 - pr(t, hid - 0.35, hid - 0.1))} />
          <Gone t={t} x={1410} y={500} r={74} o={pr(t, hid - 0.2, hid) * (1 - pr(t, it + 0.1, it + 0.3))} />
          <ellipse cx={gx} cy={888} rx={90} ry={14} fill="#8a5a1c" opacity=".28" />
          <Girl t={t} id="think" x={gx} y={886 - step} gh={500} mood={t > hid ? 'worry' : 'calm'} lx={walking ? sn(t, 0.8) : 1} ly={walking ? -0.2 : 0.8} a={walking ? sn(t, 0.78) * 2 : 3} />
          <Bub t={t} x={1262} y={842 - 10 * Math.abs(sn(t, 0.36)) * lift} r={48 * cl(lift * 2)} seed={8} feel="joy" lx={-1} arms={[[20, -40], [20, -40]]} />
          <g transform={`translate(1262 ${852 - lift * 118}) rotate(${lift * -16 + sn(t, 0.5) * 3 * lift})`}>
            <g strokeLinejoin="round" strokeLinecap="round">
              <path d="M-88 20L-94 -22L-58 -40L-40 -78L10 -66L46 -80L78 -46L100 -10L82 30L50 40L24 58L-22 46L-62 52Z" fill="url(#uSide)" stroke="#4a2410" strokeWidth={6} />
              <path d="M-74 -20L-46 -34L-30 -62" stroke="#fffbe2" strokeWidth={10} fill="none" opacity=".8" />
              {[[-40, 6, 11], [8, -28, 9], [46, 4, 13], [2, 26, 7], [58, -36, 6], [-14, -8, 5]].map(([a, b, r]) => (
                <ellipse key={a} cx={a} cy={b} rx={r} ry={r * 0.85} fill="#e09a34" />
              ))}
            </g>
          </g>
          {t > hid + 0.2 && t < hid + 0.9 && (
            <g stroke={BLUE} strokeWidth={8} strokeLinecap="round" opacity={0.9}>
              <path d="M1188 800l-26 -14M1196 762l-18 -24M1334 800l26 -14M1330 762l18 -24" />
            </g>
          )}
        </World>
      </Iris>
      {/* what it has become */}
      <Iris id="i7b" x={960} y={520} p={p2} c="#d3eefd">
        <World id="spongeworld" t={t} v={v3}>
          <Glow x={960} y={470} r={520} c="#fffbe0" o={0.9} />
          {born <= 0 && (
            <g transform={`translate(960 ${470 + sn(t, 1) * 10}) scale(${4 * turn} 4)`}>
              <Badge word="BAKING SODA" c={BLUE} w={164} />
            </g>
          )}
          {born > 0 && (
            <g transform={`translate(${rise * 90 + sn(t, 1.8) * 12} ${-rise * 190})`}>
              <Bub t={t} x={960} y={470} r={170 * born} tag seed={3} feel="joy" lx={0} arms={[[34, 20], [42 + 14 * sn(t, 0.42), -90]]} />
            </g>
          )}
          <Puff t={t} a={els - 0.08} x={960} y={490} r={360} n={18} c="#ffffff" />
          {t > els && <Sparks t={t} n={12} x={620} y={260} w={680} h={420} r={30} c="#ffffff" />}
        </World>
        <Word t={t} a={some - 0.04} x={960} y={930} s={128} c={BLUE}>
          something else
        </Word>
      </Iris>
    </g>
  );
};

/* 8  So the cake will not go back. But sugar can still go in. Stir it into warm water, and it dissolves. You cannot see it, but it is still sugar. Pour it over. Saved! */
const S8: React.FC<T> = ({t}) => {
  const ck = wd(8, 'cake'),
    go = wd(8, 'go'),
    bk = wd(8, 'back'),
    but = wd(8, 'But') - 0.08,
    sug = wd(8, 'sugar'),
    go2 = wd(8, 'go', 2),
    inn = wd(8, 'in'),
    stir = wd(8, 'Stir'),
    warm = wd(8, 'warm'),
    dis = wd(8, 'dissolves'),
    you = wd(8, 'You') - 0.14,
    see = wd(8, 'see'),
    still = wd(8, 'still', 2),
    pour = wd(8, 'sugar', 2) + 0.36,
    over = wd(8, 'over'),
    saved = wd(8, 'Saved');
  const press = Math.max(...[ck - 0.05, wd(8, 'not'), go + 0.02, bk].map((a) => pr(t, a - 0.1, a) * (1 - pr(t, a + 0.06, a + 0.2)))),
    pop = popIn(t, bk + 0.1, 0.35),
    v1 = knock(fly(t, [[L(8) - 0.4, 1130, 740, 1.36], [bk, 1190, 780, 1.5], [but, 1150, 760, 1.42], [sug, 560, 800, 1.58], [go2 + 0.1, 570, 790, 1.56], [stir - 0.1, 760, 620, 1.2]]), t, bk + 0.08, 18),
    v2 = fly(t, [[stir - 0.1, 860, 640, 1.24], [warm, 850, 700, 1.42], [dis - 0.1, 840, 800, 1.58]]),
    v3 = fly(t, [[dis - 0.6, 960, 560, 1.5], [dis + 0.5, 960, 540, 1.06], [you + 0.4, 960, 540, 1.12]]),
    v4 = fly(t, [[you - 0.1, 940, 660, 1.3], [see + 0.2, 900, 670, 1.32], [still, 880, 690, 1.36], [pour + 0.4, 870, 690, 1.38]]),
    v5 = fly(t, [[pour - 0.1, 1000, 540, 1.04], [over + 0.4, 930, 590, 1.16], [saved, 900, 620, 1.22]]),
    v6 = knock(fly(t, [[saved - 0.1, 940, 640, 1.34], [saved + 0.5, 900, 600, 1.12], [LE(8) + 1, 900, 600, 1.16]]), t, saved, 16);
  const p = pr(t, stir - 0.28, stir + 0.08, ei),
    p2 = pr(t, dis - 0.52, dis - 0.12, ei),
    p3 = pr(t, you - 0.02, you + 0.34, ei),
    p4 = pr(t, pour - 0.02, pour + 0.3, ei),
    p5 = pr(t, saved - 0.08, saved + 0.16, ei);
  const JX = 820,
    JY = 1003,
    gx = 1190,
    gy = 1610,
    [gpx, gpy] = at('pour', gx, gy, TALL, 100, 95),
    bwx = gpx - 26, // the bowl is in her hand
    bwy = gpy + 110,
    sw = Math.sin(t * 9) * 46,
    stx = 742 + sw * 0.35, // the spoon is in a grown-up's
    sty = 600 + Math.cos(t * 9) * 8,
    empty = pr(t, stir + 0.15, dis - 0.5, lin),
    tip = pr(t, stir - 0.05, stir + 0.3),
    apart = pr(t, dis - 0.15, dis + 0.75),
    look = pr(t, wd(8, 'but', 2) + 0.05, still - 0.05, eo),
    glaze = pr(t, over - 0.05, saved - 0.02),
    bowlHop = hops(t, [sug - 0.1, go2 - 0.05, inn - 0.05], 90);
  const [px, py] = at('pour', 1370, 1530, 1280, 100, 95),
    tilt = mix(-6, -40, pr(t, over - 0.5, over)) + sn(t, 1.2),
    rad = (tilt * Math.PI) / 180,
    rot = (a: number, b: number): [number, number] => [(a * Math.cos(rad) - b * Math.sin(rad)) * 0.66, (a * Math.sin(rad) + b * Math.cos(rad)) * 0.66],
    h0 = rot(235, -175),
    s0 = rot(-184, -330),
    jx = px - h0[0],
    jy = py - h0[1],
    lipX = jx + s0[0],
    lipY = jy + s0[1],
    CK = 1.08,
    CKX = 760,
    CKY = 1006,
    topY = cakeTop(CKY, CK) + 14,
    flow = pr(t, over - 0.28, over - 0.08, ei),
    dry = pr(t, saved - 0.15, saved + 0.05),
    grains = [...Array(28)].map((_, i) => {
      const c = i % 7,
        r = Math.floor(i / 7),
        // packed: a small crystal; spread: evenly through all the water
        a: [number, number] = [960 + (c - 3) * 82, 600 + (r - 1.5) * 74],
        b: [number, number] = [150 + c * 270 + (r % 2) * 120 + (rnd(i) - 0.5) * 60, 200 + r * 232 + (rnd(i * 3) - 0.5) * 70],
        k = cl(apart * 1.25 - 0.25 * rnd(i * 7));
      return [mix(a[0], b[0], k) + sn(t, 3, rnd(i)) * 22 * k + (1 - k) * apart * sn(t, 0.1, rnd(i)) * 3, mix(a[1], b[1], k) + sn(t, 2.6, rnd(i * 2)) * 20 * k, k * (rnd(i * 4) - 0.5) * 80 + sn(t, 4, rnd(i)) * 14 * k] as const;
    });
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Kitchen t={t} v={v1} id="8" behind={<Girl t={t} id={t > bk + 0.1 && t < but + 0.4 ? 'gasp' : 'think'} x={1190} y={FEET} gh={TALL} mood={t > bk + 0.1 ? 'shock' : 'worry'} lx={0.6} ly={0.8} />}>
          <Rewind t={t} x={1545} y={1006} s={0.92} press={press * (1 - pop)} broken={pop} />
          <Puff t={t} a={bk + 0.1} x={1545} y={880} r={210} n={12} c="#ffd1e0" />
          <Cake t={t} x={1130} y={CY + hop(t, bk + 0.12, 40).y} s={CS} q={hop(t, bk + 0.12, 40).q} feel={t > bk + 0.1 ? 'oh' : 'strain'} lx={1} l={[44, 36]} r={[mix(120, 160, press), mix(-60, 24, press)]} lean={-4 * press} />
          <SugarBowl t={t} x={BX + 20 + pr(t, go2 + 0.05, stir, ei) * 210} y={BY + bowlHop.y - pr(t, inn, stir, ei) * 300} s={0.92} q={bowlHop.q} feel={t > sug - 0.15 ? 'proud' : 'hope'} lx={t > go2 ? 1 : 0} l={[34, 24]} r={[44, t > sug - 0.1 ? -88 + 12 * sn(t, 0.4) : 24]} />
          {t > sug - 0.1 && t < stir && <Sparks t={t} n={9} x={BX - 130} y={BY - 330} w={320} h={190} r={26} c="#ffffff" />}
        </Kitchen>
      )}
      <Back t={t} a={ck - 0.1} b={bk + 0.08} no />
      {p2 < 1 && (
        <Iris id="i8" x={860} y={560} p={p} c="#d3eefd">
          <Kitchen t={t} v={v2} id="8b" behind={<Girl t={t} id="pour" x={gx} y={gy} gh={TALL} mood="happy2" lx={-0.8} ly={0.8} a={sn(t, 1.4) * 0.6} />}>
            {['#22304f', '#e7b777'].map((c, i) => (
              <path key={c} d={`M${stx + 4} ${sty - 40}L${JX - 20 + sw * 0.3} 720`} stroke={c} strokeWidth={i ? 15 : 25} strokeLinecap="round" />
            ))}
            <Jug t={t} x={JX} y={JY} s={0.95} stir={pr(t, stir + 0.2, stir + 0.5)}>
              <path d={`M${-22 + sw * 0.3} -330L${sw} -60`} stroke="#c99a5c" strokeWidth={16} strokeLinecap="round" />
              <ellipse cx={sw} cy={-56} rx={26} ry={36} fill="#e7b777" stroke="#8a5a2c" strokeWidth={5} />
              {[...Array(24)].map((_, i) => {
                const q = t - stir - 0.42 - i * 0.055,
                  g = q * 1.4 + rnd(i) * 6;
                return q > 0 ? <Grain key={i} t={t} x={Math.cos(g * 2.6) * 96 * (0.4 + 0.6 * rnd(i * 3))} y={Math.min(-34 - 150 * rnd(i * 5) - 26 * Math.sin(g * 3), -250 + q * 380)} r={13} a={g * 90} /> : null;
              })}
            </Jug>
            {[0, 1, 2].map((i) => {
              const q = (t * 0.6 + i * 0.33) % 1;
              return <path key={i} d={`M${JX - 90 + i * 40} ${690 - q * 90}q-14 -20 0 -40t0 -40`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.8 * Math.sin(q * Math.PI)} />;
            })}
            <Hand {...GROWN} x={stx - 62} y={sty} a={14} s={0.95} pose="fist" />
            {[...Array(34)].map((_, i) => {
              const a = stir + 0.12 + (i / 34) * (dis - 0.55 - stir - 0.12),
                q = (t - a) / 0.34;
              return q > 0 && q < 1 ? <Grain key={i} t={t} x={bwx - 84 - q * (20 + 44 * rnd(i))} y={bwy - 86 + rnd(i * 3) * 20 + q * q * 250} r={12 + 5 * rnd(i * 7)} a={i * 50 + q * 200} /> : null;
            })}
            <SugarBowl t={t} x={bwx} y={bwy} s={0.86} full={1 - empty} a={-tip * 66} feel="joy" lx={-1} l={[34, 20]} r={[34, -40]} />
          </Kitchen>
        </Iris>
      )}
      {p2 > 0 && p3 < 1 && (
        <Iris id="i8b" x={860} y={740} p={p2} c="#ffffff">
          <World id="syrupworld" t={t} v={v3} d={0.55} />
          <Layer v={v3}>
            {[...Array(26)].map((_, i) => {
              const a = rnd(i * 3) * Math.PI * 2,
                near = 330 + 130 * rnd(i * 5),
                bump = Math.abs(sn(t, 0.7, rnd(i))) * 60 * (1 - apart);
              return <Water key={i} x={mix(960 + Math.cos(a) * (near - bump) * 1.25, 60 + (i % 9) * 226 + (rnd(i) - 0.5) * 80, apart) + sn(t, 2, rnd(i)) * 18} y={mix(580 + Math.sin(a) * (near - bump) * 0.85, 130 + Math.floor(i / 9) * 330 + (rnd(i * 2) - 0.5) * 120, apart) + sn(t, 1.7, rnd(i * 6)) * 18} r={33} joy />;
            })}
            {grains.map(([x, y, a], i) => (
              <Grain key={i} t={t} x={x} y={y} a={a} r={46} />
            ))}
          </Layer>
          <Word t={t} a={dis - 0.02} x={960} y={150} s={136}>
            dissolves
          </Word>
        </Iris>
      )}
      {p3 > 0 && p4 < 1 && (
        <Iris id="i8c" x={960} y={560} p={p3} c="#ffffff">
          <Kitchen t={t} v={v4} id="8c" behind={<Girl t={t} id="think" flip x={1090} y={FEET - 110} gh={TALL} mood={t > still - 0.1 ? 'happy2' : 'worry'} lx={0.9} ly={0.9} a={t < still ? -3 : 0} />}>
            <Jug t={t} x={JX} y={JY} s={0.95} sweet={0.5} />
            <Hand {...GROWN} x={1092} y={862} a={-158} s={0.95} flip pose="fist" />
            {t < still - 0.3 && <Sparks t={t} n={6} x={JX - 120} y={740} w={240} h={230} r={18} c="#ffffff" />}
            <Lens id="l8" x={mix(330, JX - 6, look)} y={mix(620, 868, look)} r={158 * cl(look * 4)} a={140}>
              <rect x={-200} y={-200} width={400} height={400} fill="#c8ecfb" />
              {[...Array(12)].map((_, i) => (
                <Water key={i} x={-130 + (i % 4) * 88 + (Math.floor(i / 4) % 2) * 40 + sn(t, 1.6, rnd(i)) * 8} y={-108 + Math.floor(i / 4) * 104 + sn(t, 1.9, rnd(i * 2)) * 8} r={18} joy />
              ))}
              {[[-78, -72], [66, -86], [2, 4], [-92, 66], [88, 58], [6, 112]].map(([x, y], i) => (
                <Grain key={i} t={t} x={x + sn(t, 2.1, i * 0.3) * 6} y={y + sn(t, 1.7, i * 0.2) * 6} a={sn(t, 3, i * 0.2) * 14} r={33} />
              ))}
            </Lens>
          </Kitchen>
          <Word t={t} a={still - 0.04} x={600} y={150} s={124}>
            still sugar!
          </Word>
        </Iris>
      )}
      {p4 > 0 && p5 < 1 && (
        <Iris id="i8d" x={960} y={520} p={p4} c="#ffe58a">
          <Place id="bakekitchen_blur" v={v5} d={1}>
            <Behind id="b8" y={900}>
              <Girl t={t} id="pour" x={1370} y={1530} gh={1280} mood="happy2" lx={-0.8} ly={0.9} a={0} />
            </Behind>
            <Glow x={CKX} y={760} r={560} c="#fff0a8" o={0.6 * flow} />
            <Hand {...GROWN} x={jx + 60} y={jy + 92} a={-96} s={1.02} pose="flat" />
            <Cake t={t} x={CKX} y={CKY} s={CK} q={-0.05 * glaze + hop(t, over, 0).q * 0.4} feel={t > over - 0.1 ? 'bliss' : 'hope'} lx={0.6} ly={-0.9} poked={1} glaze={glaze} l={[50, mix(20, -70, flow)]} r={[50, mix(20, -70, flow)]} />
            {flow > 0 && (
              <g fill="none" strokeLinecap="round">
                {[['#6fb2d6', 36], ['#d8f1fb', 27], ['#ffffff', 9]].map(([c, w], i) => (
                  <path key={i} d={`M${lipX} ${mix(lipY, topY, dry)}Q${lipX - 26} ${lipY + 20 + dry * 100} ${lipX - 30} ${mix(lipY + 10, topY, flow)}`} stroke={c as string} strokeWidth={(w as number) * (1 - dry * 0.9) + sn(t, 0.3) * 2} />
                ))}
                {[...Array(6)].map((_, i) => {
                  const q = (t * 2.2 + i * 0.17) % 1,
                    d = i % 2 ? 1 : -1;
                  return <circle key={i} cx={lipX - 30 + d * q * (60 + i * 14)} cy={topY - Math.sin(q * Math.PI) * 44} r={8 * (1 - q)} fill="#d8f1fb" stroke="#6fb2d6" strokeWidth={3} opacity={flow * (1 - dry)} />;
                })}
              </g>
            )}
            <Jug t={t} x={jx} y={jy} s={0.66} a={tilt} level={mix(0.86, 0.45, glaze)} sweet={0.3} />
            {glaze > 0.1 && <Sparks t={t} n={12} x={CKX - 260} y={topY - 40} w={520} h={330} r={30} c="#ffffff" />}
          </Place>
        </Iris>
      )}
      {p5 > 0 && (
        <Iris id="i8e" x={900} y={700} p={p5} c="#ffe58a">
          <Kitchen t={t} v={v6} id="8e" behind={<Girl t={t} id="cheer" x={960} y={FEET - 40 + hops(t, [saved, saved + 0.55, saved + 1.1], 70).y} gh={TALL} mood="laugh" a={sn(t, 0.55) * 1.6} />}>
            <Glow x={960} y={860} r={460} c="#ffe58a" o={0.7} />
            <Cake t={t} x={960} y={CY + hop(t, saved + 0.02, 50).y} s={CS} q={hop(t, saved + 0.02, 50).q} glaze={1} feel="joy" l={[48, -86 + 14 * sn(t, 0.4)]} r={[48, -86 - 14 * sn(t, 0.4)]} />
            <SugarBowl t={t} x={BX + 70} y={BY + 2} s={0.92} full={0} feel="bliss" l={[22, 40]} r={[22, 40]} q={0.03 * sn(t, 1.4)} />
            {[0, 1].map((i) => {
              const q = (t * 0.7 + i * 0.5) % 1;
              return <circle key={i} cx={BX + 150 + q * 40} cy={BY - 190 - q * 110} r={8 + 12 * q} fill="#fff" stroke="#9fb4d2" strokeWidth={3} opacity={Math.sin(q * Math.PI)} />;
            })}
            <Sparks t={t} n={12} x={720} y={640} w={480} h={320} r={30} c="#ffffff" />
          </Kitchen>
          <Confetti t={t} a={saved + 0.04} x={960} y={860} n={80} v={1900} life={2.6} />
        </Iris>
      )}
    </g>
  );
};

/* 9  Now, the candle. Its wax melts and sets again: physical change. But some of the wax burns, and makes carbon dioxide: chemical change. One candle, both kinds. */
const wick = (u: number): [number, number] => [960 + Math.sin(u * 2.4) * 16, 910 - u * 330];
const S9: React.FC<T> = ({t}) => {
  const can = wd(9, 'candle'),
    its = wd(9, 'Its') - 0.12,
    melts = wd(9, 'melts'),
    sets = wd(9, 'sets'),
    phys = wd(9, 'Physical'),
    but = wd(9, 'But') - 0.1,
    some = wd(9, 'some'),
    burns = wd(9, 'burns'),
    makes = wd(9, 'makes'),
    co = wd(9, 'carbon'),
    chem = wd(9, 'Chemical'),
    one = wd(9, 'One'),
    both = wd(9, 'both');
  const v1 = fly(t, [[L(9) - 0.4, 960, 620, 1.1], [can, 980, 680, 1.36], [its + 0.2, 960, 640, 1.56]]),
    v2 = knock(fly(t, [[its - 0.1, 960, 470, 1.4], [melts, 930, 440, 1.56], [sets + 0.2, 930, 450, 1.58], [phys - 0.2, 960, 480, 1.46], [but + 0.4, 965, 380, 1.58]]), t, phys, 22),
    v3 = knock(fly(t, [[but - 0.1, 960, 760, 1.55], [some + 0.35, 960, 660, 1.42], [burns, 960, 560, 1.4], [makes + 0.3, 960, 500, 1.16], [chem - 0.1, 960, 480, 1.1]]), t, burns, 20),
    v4 = knock(knock(fly(t, [[chem - 0.3, 960, 470, 1.56], [chem + 0.5, 960, 500, 1.36], [one, 960, 500, 1.36], [LE(9) + 1, 960, 510, 1.42]]), t, chem, 20), t, both, 12);
  const p1 = t >= its ? 1 : 0,
    p2 = pr(t, but + 0.02, but + 0.42, ei),
    p3 = pr(t, chem - 0.42, chem - 0.06, ei),
    lit = popIn(t, can + 0.1, 0.35),
    hand = pr(t, L(9) - 0.1, can) * (1 - pr(t, can + 0.3, its + 0.1, ei)),
    H1 = 250,
    fire = pr(t, burns - 0.05, burns + 0.2),
    ck = (y: number) => y + 258 * 1.5;
  const mark = (a: number, n: number) => hops(t, [a, both + n * 0.16, both + 0.62 + n * 0.16], 40);
  return (
    <g>
      <Paint />
      {!p1 && (
        <Party t={t} v={v1} id="9" behind={<Girl t={t} id="proud" x={570} y={FEET - 60} gh={TALL} mood="happy2" lx={0.9} ly={0.5} />}>
          <Cake t={t} x={960} y={962 + hop(t, can + 0.12, 26).y} s={0.84} q={hop(t, can + 0.12, 26).q} glaze={1} feel={t > can ? 'joy' : 'proud'} ly={-1} />
          <Candle t={t} x={960} y={cakeTop(962, 0.84) + 12 + hop(t, can + 0.12, 26).y} h={210} s={0.62} lit={lit} feel={t > can ? 'proud' : 'calm'} />
          {hand > 0 && (
            <g transform={`translate(${(1 - hand) * 900} ${(1 - hand) * -160})`}>
              <Hand {...GROWN} x={1176} y={452} a={172} s={0.84} flip pose="pinch">
                <path d="M96 2L176 -4" stroke="#8a5a2c" strokeWidth={15} strokeLinecap="round" />
                <path d="M96 2L172 -4" stroke="#f0cf98" strokeWidth={9} strokeLinecap="round" />
              </Hand>
              <Flame t={t} x={1026} y={476} s={0.4} feel={null} />
            </g>
          )}
        </Party>
      )}
      {p1 > 0 && p2 < 1 && (
        <Party t={t} v={v2} id="9b">
          <Glow x={960} y={330} r={520} c="#fff0b0" o={0.55} />
          <Cake t={t} x={960} y={ck(640)} s={1.5} base="none" arms={false} glaze={1} feel="calm" />
          <Candle t={t} x={960} y={650} h={H1} s={1.12} drip={pr(t, melts - 0.1, sets - 0.05)} set={pr(t, sets - 0.05, sets + 0.25)} feel={t > sets ? 'proud' : t > melts - 0.2 ? 'oh' : 'calm'} lx={t > melts - 0.2 && t < phys ? -1 : 0} ly={t > melts - 0.2 && t < phys ? 0.3 : 0} />
          {t > sets - 0.02 && t < phys + 0.3 && <Sparks t={t} n={5} x={840} y={400} w={90} h={170} r={26} c="#ffffff" />}
          <Hand {...GROWN} x={1370 + sn(t, 3) * 8} y={600} a={176} s={0.8} flip pose="flat" />
        </Party>
      )}
      {p1 > 0 && p2 < 1 && (
        <g>
          <Word t={t} a={melts - 0.03} b={wd(9, 'and') - 0.02} x={430} y={420} s={118} c={GOLDY}>
            melts
          </Word>
          <Word t={t} a={sets - 0.03} b={phys - 0.12} x={430} y={420} s={118} c={BLUE}>
            sets
          </Word>
          <Mark t={t} a={phys} x={960} y={900} w="PHYSICAL CHANGE" c={BLUE} s={96} r={-3} />
        </g>
      )}
      {p2 > 0 && p3 < 1 && (
        <Iris id="i9" x={960} y={300} p={p2} c="#ffd76a">
          <World id="flameworld" t={t} v={v3}>
            <Glow x={960} y={430} r={330 + 70 * fire + 16 * sn(t, 0.5)} c="#fff3b0" o={0.5 + 0.5 * fire} />
            {/* the wick */}
            <path d={`M${[...Array(12)].map((_, i) => wick(i / 11).join(' ')).join('L')}`} stroke="#6b4a55" strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d={`M${[...Array(12)].map((_, i) => wick(i / 11).join(' ')).join('L')}`} stroke="#a98592" strokeWidth={32} strokeLinecap="round" strokeDasharray="18 12" fill="none" />
            <path d={`M${wick(0.9).join(' ')}L${wick(1).join(' ')}`} stroke="#ff8a3a" strokeWidth={38} strokeLinecap="round" />
            {/* melted wax waits in the pool */}
            {[...Array(22)].map((_, i) => (
              <Wax key={i} x={100 + ((i * 0.618) % 1) * 1720 + sn(t, 3, rnd(i)) * 20} y={905 + (i % 3) * 46 + sn(t, 2, rnd(i * 2)) * 8} r={42} a={(rnd(i * 5) - 0.5) * 60 + sn(t, 3, rnd(i)) * 8} />
            ))}
            {/* it climbs the wick, leaves as vapour, and burns above it */}
            {[...Array(9)].map((_, i) => {
              const u = (t * 0.42 + i / 9) % 1,
                on = pr(t, but, but + 0.4);
              if (u < 0.5) {
                const [x, y] = wick(u * 2);
                return <Wax key={i} x={x + (i % 2 ? 26 : -26)} y={y} r={34} a={-70 + sn(t, 0.7, i * 0.2) * 14} o={on} />;
              }
              const q = (u - 0.5) * 2,
                d = i % 2 ? 1 : -1,
                x = 960 + d * (30 + q * 190) + sn(t, 1.1, i * 0.3) * 16,
                y = 560 - q * 250,
                burnt = fire > 0.1 && q > 0.62;
              return burnt ? null : <Wax key={i} x={x} y={y} r={34} a={q * 200 * d} o={on * (fire > 0.1 ? 1 : 1 - pr(q, 0.8, 1, lin))} />;
            })}
            {/* oxygen comes in from the air */}
            {[...Array(10)].map((_, i) => {
              const d = i % 2 ? 1 : -1,
                u = (t * 0.5 + i * 0.1 + 0.05) % 1,
                e = u * u * (3 - 2 * u);
              return <Oxy key={i} x={960 + d * mix(1050, 190, e)} y={mix(240 + (i % 5) * 120, 350, e) + sn(t, 1.4, i * 0.2) * 16} r={36 * (1 - pr(u, 0.9, 1, lin))} a={u * 260 * d} />;
            })}
            {/* where they meet */}
            {fire > 0 &&
              [...Array(8)].map((_, i) => {
                const u = (t * 2.1 + i / 8) % 1,
                  d = i % 2 ? 1 : -1;
                return <Spark key={i} x={960 + d * (120 + 90 * rnd(i * 3))} y={330 + 90 * rnd(i * 7)} r={56 * Math.sin(u * Math.PI)} c={i % 3 ? '#ffffff' : '#ffc34d'} />;
              })}
            {/* a new substance leaves */}
            {fire > 0 &&
              [...Array(14)].map((_, i) => {
                const q = t - burns - 0.15 - i * 0.16;
                return q > 0 ? <Bub key={i} t={t} x={960 + (((i * 0.618) % 1) - 0.5) * 420 + (((i * 0.618) % 1) - 0.5) * q * 760 + sn(t, 1.5, rnd(i)) * 20} y={330 - q * (150 + 60 * rnd(i * 5))} r={(38 + 34 * rnd(i * 9)) * popIn(q, 0, 0.35)} seed={i} feel="joy" tag={i % 3 === 0} /> : null;
              })}
            <Puff t={t} a={burns} x={960} y={390} r={420} n={16} c="#fffbe0" />
          </World>
          {t > burns && t < burns + 0.25 && <rect width={1920} height={1080} fill="#fffdf0" opacity={0.7 * (1 - (t - burns) / 0.25)} />}
          <Point t={t} a={wd(9, 'wax', 2) - 0.05} b={makes - 0.1} x={proj(v3, 860, 0)[0]} y={proj(v3, 0, 500)[1]} dx={-330} dy={-20} s={50} c="#ffe3ec">
            wax vapour
          </Point>
          <Word t={t} a={co - 0.04} x={960} y={950} s={132} c={BLUE}>
            carbon dioxide
          </Word>
        </Iris>
      )}
      {p3 > 0 && (
        <Iris id="i9b" x={960} y={330} p={p3} c="#ffd76a">
          <Party t={t} v={v4} id="9c">
            <Glow x={960} y={400} r={560} c="#fff0b0" o={0.55} />
            <Cake t={t} x={960} y={ck(700)} s={1.5} base="none" arms={false} glaze={1} feel="calm" />
            <Candle t={t} x={960} y={710} h={170 - 30 * pr(t, chem, LE(9), lin)} s={1.35} drip={0.34} set={1} feel={t > both - 0.2 ? 'joy' : t > one - 0.1 ? 'sly' : 'calm'} lx={t > one && t < both ? sn(t, 0.9) : 0} ly={-0.4} />
            <Hand {...GROWN} x={1470 + sn(t, 3) * 8} y={690} a={174} s={0.8} flip pose="flat" />
          </Party>
          <g transform={`translate(0 ${mark(-9, 1).y})`}>
            <Mark t={t} a={chem} x={1500} y={330} w="CHEMICAL CHANGE" c={PINK} s={62} r={4} />
          </g>
          <g transform={`translate(0 ${mark(-9, 0).y})`}>
            <Mark t={t} a={one - 0.02} x={420} y={560} w="PHYSICAL CHANGE" c={BLUE} s={62} r={-4} />
          </g>
          <Word t={t} a={both - 0.04} x={960} y={960} s={136} c={GOLDY}>
            both kinds!
          </Word>
          {t > both && <Sparks t={t} n={12} x={140} y={250} w={1640} h={400} r={30} c="#ffffff" />}
        </Iris>
      )}
    </g>
  );
};

/* 10  So no, you cannot un-bake a cake. But with enough friends, you can make one disappear. */
type Pal = {x: number; y: number; a: number; tone: string; dark: string; sleeve: string; cuff: string};
const PALS: Pal[] = [
  {x: 1500, y: 640, a: 186, tone: '#8d5a34', dark: '#6b4022', sleeve: '#ffd45e', cuff: '#fff'},
  {x: 420, y: 640, a: -6, tone: '#e3a670', dark: '#bd7f4a', sleeve: '#7ed0b4', cuff: '#fff'},
  {x: 1640, y: 850, a: 176, tone: '#c98a55', dark: '#a0663a', sleeve: '#8cc7f0', cuff: '#ffe3ec'},
  {x: 290, y: 850, a: 6, tone: '#75482a', dark: '#573219', sleeve: '#ff9dbd', cuff: '#fff'},
  {x: 1400, y: 985, a: 206, tone: '#f0bf92', dark: '#cc9665', sleeve: '#b79ae6', cuff: '#fff'},
  {x: 540, y: 985, a: -26, tone: '#b87642', dark: '#8f562b', sleeve: '#ff8f5e', cuff: '#fff7e4'},
  {x: 1300, y: 470, a: 150, tone: '#d99a62', dark: '#b27540', sleeve: '#69b6f0', cuff: '#fff'},
];
const ORDER = [4, 6, 2, 1, 7, 3, 5]; // back slices first; the face stays till last
const S10: React.FC<T> = ({t}) => {
  const no = wd(10, 'no'),
    cannot = wd(10, 'cannot'),
    un = wd(10, 'un-bake'),
    ck = wd(10, 'cake'),
    but = wd(10, 'But'),
    fr = wd(10, 'friends'),
    can = wd(10, 'you', 2),
    dis = wd(10, 'disappear'),
    beat = (dis - can) / 6,
    left = (i: number) => can + i * beat, // seven slices, one steady beat, the last on "disappear"
    last = dis + 1.05,
    push = dis + 1.95,
    snack = dis + 2.75,
    rec = dis + 3.75;
  const v = knock(knock(fly(t, [[L(10) - 0.4, 1080, 680, 1.28], [un, 1110, 690, 1.32], [but - 0.1, 1080, 680, 1.28], [fr, 960, 640, 1.06], [dis + 0.2, 960, 660, 1.12], [dis + 0.5, 960, 690, 1.3], [last, 960, 700, 1.33], [last + 0.35, 960, 700, 1.33], [push, 1080, 715, 1.38], [snack, 1030, 700, 1.34], [snack + 0.4, 960, 600, 1.1], [rec + 1, 960, 600, 1.14]]), t, un + 0.02, 14), t, dis, 14);
  const X = 960,
    Y = 968,
    S = 0.98,
    k = mix(0.24, 0.36, pr(t, but, can - 0.1)),
    gone = ORDER.filter((_, i) => t > left(i)).concat(t > last ? [0] : []),
    wig = left(0) < t && t < dis + 0.2 ? hops(t, ORDER.map((_, i) => left(i)), 10, 0.2) : {y: 0, q: 0},
    press = Math.max(...[cannot, un].map((a) => pr(t, a - 0.1, a) * (1 - pr(t, a + 0.1, a + 0.3)))),
    press2 = pr(t, push - 0.05, push) * (1 - pr(t, push + 0.14, push + 0.3)),
    home = cakeTop(Y, S) + 90;
  const pal = (i: number) => {
    const P = PALS[i],
      inn = pr(t, but - 0.12 + i * 0.075, but + 0.32 + i * 0.075, back),
      out = pr(t, dis + 0.12 + i * 0.05, dis + 0.6 + i * 0.05, ei),
      r = (P.a * Math.PI) / 180,
      away = (1 - inn + out) * 1150,
      h = hop(t, left(i) + 0.27, -12, 0.25);
    return {...P, x: P.x - Math.cos(r) * away, y: P.y - Math.sin(r) * away - h.y + sn(t, 1.3, i * 0.17) * 5, seen: inn > 0 && out < 1};
  };
  const land = (i: number): [number, number] => {
      const q = pal(i),
        r = (PALS[i].a * Math.PI) / 180;
      return [q.x + Math.cos(r) * 90, q.y + Math.sin(r) * 90 - 34];
    },
    // the last crumb: it stands on the plate, hops to the button, tries it, and is found
    hopTo = pr(t, push - 0.62, push - 0.02, lin),
    crx = mix(X, 1420, hopTo),
    crumbY = mix(Y - 104, 846, hopTo) - Math.sin(hopTo * Math.PI) * 190 + press2 * 30,
    grab = pr(t, snack - 0.4, snack),
    off = pr(t, snack + 0.1, snack + 0.5, ei),
    big = hops(t, [snack + 0.42, snack + 0.95], 80);
  const lp = pr(t, last, last + 0.55, lin);
  return (
    <g>
      <Paint />
      <Party
        t={t}
        v={v}
        id="10"
        behind={
          t < snack + 0.3 ? (
            <Girl t={t} id="proud" x={960} y={FEET - 90} gh={TALL} mood={t > dis - 0.1 && t < last ? 'calm' : t > but ? 'laugh' : 'happy2'} lx={t > push - 0.5 ? 0.9 : t > can && t < dis ? sn(t, beat * 4) : 0} ly={0.7} />
          ) : (
            <Girl t={t} id="cheer" x={960} y={FEET - 110 + big.y} gh={TALL} mood="laugh" a={sn(t, 0.6) * 1.8} />
          )
        }
      >
        <Glow x={X} y={820} r={480} c="#ffe9a0" o={0.6} />
        <Rewind t={t} x={1420} y={982} s={0.86} press={Math.max(press, press2)} broken={0.55} />
        <g transform={`translate(0 ${wig.y * 0.4})`}>
          {gone.length < 8 ? (
            <Cake t={t} x={X} y={Y} s={S} k={k} glaze={1} gone={gone.length ? gone : undefined} q={hop(t, but, 20).q} feel={t > last - 0.3 ? 'joy' : t > dis ? 'oh' : t > can ? 'joy' : t > but ? 'joy' : t > un ? 'sly' : t > cannot - 0.2 ? 'strain' : 'proud'} lx={t > dis && t < last - 0.3 ? kf(t, [[dis + 0.1, 0], [dis + 0.25, -1], [dis + 0.45, -1], [dis + 0.6, 1], [dis + 0.8, 1]]) : t > cannot - 0.2 && t < but ? 0.9 : 0} l={[48, t > but ? -80 + 10 * sn(t, 0.4) : 30]} r={t > no && t < but ? [mix(96, 150, press), mix(-70, 0, press)] : [48, -80 - 10 * sn(t, 0.4)]} />
          ) : (
            <g transform={`translate(${X} ${Y}) scale(${S})`}>
              <ellipse cy={4} rx={160} ry={26} fill="#56406e" opacity=".22" />
              <g transform="translate(0 -76)">
                <Stand />
                {[...Array(9)].map((_, i) => (
                  <Crumb key={i} x={-130 + i * 33} y={-4 + ((i * 5) % 4) * 9 - 8} r={7 + (i % 3) * 3} seed={i} face={0} />
                ))}
              </g>
            </g>
          )}
        </g>
        {/* friends */}
        {PALS.map((P, i) => {
          const q = pal(i);
          if (!q.seen) return null;
          const [lx, ly] = land(i),
            f = pr(t, left(i), left(i) + 0.27, lin),
            m = ((90 + 45 * ORDER[i]) * Math.PI) / 180,
            fx = X + Math.cos(m) * 110,
            fy = home + Math.sin(m) * 40;
          return (
            <g key={i}>
              <Hand x={q.x} y={q.y} a={P.a} s={0.9} flip={Math.cos((P.a * Math.PI) / 180) < 0} pose="flat" tone={P.tone} dark={P.dark} sleeve={P.sleeve} cuff={P.cuff} />
              <g transform={`translate(${lx} ${ly + 26}) scale(.52)`}>
                <Plate w={230} c={P.sleeve} />
              </g>
              {t > left(i) && <Slice x={mix(fx, lx + 4, f)} y={mix(fy, ly + 20, f) - Math.sin(f * Math.PI) * 150} s={mix(1, 0.94, f) * (1 + 0.16 * Math.sin(cl((t - left(i) - 0.27) / 0.2) * Math.PI))} a={Math.sin(f * Math.PI) * (i % 2 ? -36 : 36)} />}
            </g>
          );
        })}
        {/* the last slice jumps, face and all */}
        {t > last && t < last + 1.2 && (
          <g transform={`translate(${mix(X, X - 560, lp) - pr(t, last + 0.62, last + 1.1, ei) * 900} ${mix(Y - 100, 830, lp) - Math.sin(lp * Math.PI) * 330}) rotate(${-lp * 360})`}>
            <Slice x={0} y={40} s={1.25} />
            <g transform="translate(-14 -20)">
              <Mug0 t={t} />
            </g>
          </g>
        )}
        {t > last - 0.45 && t < last + 1.2 && (
          <g transform={`translate(${-(1 - pr(t, last - 0.45, last - 0.05, back)) * 700 - pr(t, last + 0.62, last + 1.1, ei) * 900} 0)`}>
            <Hand x={316} y={880} a={2} s={0.95} pose="flat" tone="#e3a670" dark="#bd7f4a" sleeve="#ffd45e" />
            <g transform="translate(408 870) scale(.6)">
              <Plate w={230} c="#ffd45e" />
            </g>
          </g>
        )}
        {/* one crumb is left */}
        {t > last + 0.12 && t < snack + 0.55 && (
          <g transform={`translate(${off * 520} ${-off * 900})`}>
            {t > snack - 0.4 && (
              <g transform={`translate(${(1 - grab) * 420} ${-(1 - grab) * 620})`}>
                <Hand x={crx + 86} y={crumbY - 118} a={126} s={0.92} flip pose="pinch" tone="#8d5a34" dark="#6b4022" sleeve="#ffd45e" />
              </g>
            )}
            <CakeCrumb t={t} x={crx} y={crumbY + hop(t, last + 0.3, 30).y} s={popIn(t, last + 0.12, 0.3)} feel={t > snack - 0.35 ? 'oh' : t > push ? 'strain' : t > last + 0.5 ? 'sly' : 'hope'} lx={t > last + 0.45 && t < push ? 1 : 0} ly={t > snack - 0.35 ? -1 : 0} />
          </g>
        )}
        {t > snack + 0.4 && <Sparks t={t} n={12} x={600} y={560} w={720} h={300} r={30} c="#ffffff" />}
      </Party>
      <Back t={t} a={cannot - 0.05} b={un + 0.4} no />
      <Back t={t} a={push} b={push + 0.5} no />
      <Confetti t={t} a={dis} x={960} y={900} n={60} v={1800} life={2.2} />
      <Confetti t={t} a={snack + 0.45} x={960} y={900} n={100} v={2100} life={3.4} seed={5} />
      <Recap t={t} a={rec} rows={['Ask one question: was a new substance made?', 'No: a physical change. New shape, size or state.', 'Yes: a chemical change, like baking a cake.', 'Dissolved sugar is hidden, but it is still sugar.', 'A burning candle does both.']} />
    </g>
  );
};
const Mug0: React.FC<T> = ({t}) => <Mug t={t} r={66} feel="joy" seed={1} />;
const CakeCrumb: React.FC<{t: number; x: number; y: number; s: number; feel: Feel; lx: number; ly: number}> = ({t, x, y, s, feel, lx, ly}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-56 14L-60 -18L-34 -30L-22 -56L8 -46L34 -58L52 -30L64 -6L50 20L30 26L16 42L-14 34L-40 38Z" fill="url(#uSide)" stroke="#4a2410" strokeWidth={7} />
    <path d="M-57 -17L-33 -29L-22 -52L8 -43L34 -54L50 -29Q34 -14 22 -28Q6 -12 -10 -26Q-30 -8 -57 -17Z" fill="url(#uGlaze)" />
    {[[-42, 14, 5], [40, 8, 6], [18, 30, 4], [-26, 26, 4]].map(([a, b, r]) => (
      <circle key={a} cx={a} cy={b} r={r} fill="#e09a34" />
    ))}
    <Mug t={t} r={52} feel={feel} lx={lx} ly={ly} seed={1} />
  </g>
);
export const SCENES: Scene[] = [{C: S0}, {C: S1, from: ['#ff9dbd', 960, 560]}, {C: S2, from: ['#ffe58a', 960, 640]}, {C: S3, k: 'zoom'}, {C: S4, from: ['#fff0f5', 820, 800]}, {C: S5, from: ['#ffe58a', 960, 640]}, {C: S6, k: 'dis'}, {C: S7, k: 'zoom'}, {C: S8, from: ['#d3eefd', 960, 420]}, {C: S9, from: ['#ff9dbd', 960, 560]}, {C: S10, from: ['#ffe58a', 960, 700]}];
