// "Why Does Water Put Out Fire, When Its Parts Feed It?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, Inset, L, LE, Label, Motes, Place, Point, Poof, Pop, Rays, Recap, Shimmer, Sparks, Tag, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Mood, type Scene, type View} from '@kit';
import {
  Aqua,
  Atom,
  Behind,
  Bhel,
  Bowl,
  Burst,
  Candle,
  Card,
  Clock,
  Cloudlet,
  Coat,
  Drift,
  Flame,
  Form,
  Glass,
  Grip,
  Hat,
  Heart,
  Hydro,
  INK,
  Kid,
  Lantern,
  Lid,
  Logs,
  OnionRing,
  Oxy,
  Paint,
  Pair,
  Pencil,
  Photo,
  Shots,
  Smoke,
  Uniform,
  WaterMol,
  at,
  batch,
  during,
  ears,
  popIn,
  react,
  spot,
  to,
} from './cast';

type T = {t: number};
const line = (x: number) => x;
/** a painted place with everything standing in it: positions as on work/check/place_*.jpg */
const Set: React.FC<{id: string; v: View; blur?: boolean; children?: any}> = ({id, v, blur, children}) => (
  <Place id={blur ? id + '_blur' : id} v={v} d={1}>
    {children}
  </Place>
);
const DESK = 962, // the back edge of the desk in the office
  BAR = 943; // the back edge of the marble in the canteen

/* 0  Two gases want to be firefighters. One of them burns. The other helps things burn. Neither of them can see a problem. */
const S0: React.FC<T> = ({t}) => {
  const burn = wd(0, 'burns') + 0.1,
    help = wd(0, 'helps'),
    prob = wd(0, 'problem');
  const v = knock(fly(t, [[0, 700, 560, 1.12], [2.4, 860, 590, 1.2], [burn - 0.5, 1240, 620, 1.42], [help - 0.2, 1240, 640, 1.36], [help + 1, 1180, 560, 1.18], [prob, 900, 590, 1.24], [prob + 1, 880, 540, 1.16]]), t, burn, 14);
  const up = pr(t, prob + 0.25, prob + 1.1);
  const hx = kf(t, [[0, 90], [1.2, 520], [burn - 0.75, 560], [burn - 0.05, 1370], [burn + 0.7, 1130], [help - 0.1, 940], [help + 1.2, 640]]),
    hy = kf(t, [[0, 440], [1.2, 600], [burn - 0.75, 600], [burn - 0.05, 610], [burn + 0.7, 520], [help + 1.2, 610]]) - up * 190;
  const ox = kf(t, [[0, -260], [1.9, 960], [burn - 0.5, 940], [help - 0.5, 940], [help + 0.15, 1190], [help + 1.1, 1190], [prob - 0.6, 1010]]),
    oy = 710;
  const five = pr(t, prob - 0.5, prob - 0.02, back) * (1 - pr(t, prob + 0.25, prob + 0.5)),
    big = kf(t, [[help, 84], [help + 0.55, 236], [help + 1.8, 220], [prob, 215]], eo);
  const H = 1.2,
    O = 1.25,
    fx = 826,
    fy = 470;
  const salute = during(t, wd(0, 'firefighters') - 0.1, burn - 0.7);
  return (
    <g>
      <Paint />
      <Set id="station" v={v}>
        <Lantern t={t} x={1510} y={1024} s={1.25} flame={big} mood={t > help ? 'laugh' : t > burn && t < burn + 1 ? 'shock' : 'happy2'} lx={-0.8} />
        <Oxy
          t={t}
          x={ox}
          y={oy}
          s={O}
          mood={t > help && t < help + 1.2 ? 'happy2' : t > prob - 0.4 ? 'laugh' : 'happy2'}
          lx={t < burn - 0.5 ? 0.2 : t < prob - 0.8 ? 0.9 : -0.9}
          a={(t > help && t < help + 1.1 ? 1 : 0) * 5}
          R={salute > 0 ? {x: mix(170, 92, salute), y: mix(74, -92, salute), k: 'open', a: -40} : {x: 172, y: 40, k: t > help ? 'thumb' : 'fist'}}
          L={up > 0 ? to(ox, oy, O, mix(fx, hx + 20, up), mix(fy, hy + 385, up)) : five > 0 ? to(ox, oy, O, mix(ox - 212, fx + 14, five), mix(oy + 90, fy, five), 'open', 16) : undefined}
        />
        <Hydro
          t={t}
          x={hx}
          y={hy}
          s={H}
          mood={t > burn && t < burn + 0.5 ? 'shock' : t > burn + 0.5 && t < help + 0.6 ? 'sly' : t > prob - 0.4 ? 'laugh' : 'happy2'}
          lx={t < 1.4 ? 0.8 : t > prob - 0.8 ? 0.9 : t > burn + 0.5 && t < help + 0.6 ? -0.9 : 0.7}
          a={t < burn && t > burn - 0.75 ? 12 : 0}
          soot={during(t, burn + 0.05, prob - 0.5)}
          L={salute > 0 ? {x: mix(-112, -58, salute), y: mix(62, -112, salute), k: 'open', a: 40} : undefined}
          R={five > 0 ? to(hx, hy, H, mix(hx + 130, fx - 14, five), mix(hy + 60, fy, five), 'open', -16) : undefined}
        />
        <Burst t={t} a={burn} x={1480} y={600} r={250} />
        <Burst t={t} a={prob} x={fx} y={fy - 20} r={90} d={0.35} />
        <Point t={t} a={wd(0, 'gases') + 0.45} b={burn - 0.6} x={530} y={452} dx={-30} dy={-130} s={42}>
          {' HYDROGEN '}
        </Point>
        <Point t={t} a={wd(0, 'gases') + 1.0} b={burn - 0.6} x={980} y={570} dx={60} dy={-170} s={42}>
          {' OXYGEN '}
        </Point>
      </Set>
      <Motes t={t} n={18} c="#fff" o={0.5} />
    </g>
  );
};

/* 1  The best fire station in town has one free uniform, until five o'clock. Under "Why do you want this job?", both have written: we love fire. */
const S1: React.FC<T> = ({t}) => {
  const uni = wd(1, 'uniform'),
    five = wd(1, 'five'),
    under = wd(1, 'Under'),
    love = wd(1, 'love'),
    write = wd(1, 'written') + 0.25;
  const a = () => {
    const v = knock(fly(t, [[8.6, 960, 540, 1.04], [wd(1, 'one') - 0.7, 1100, 480, 1.2], [uni, 1440, 370, 1.95], [five - 0.45, 1440, 370, 1.95], [five + 0.2, 1330, 340, 2.2], [under, 1330, 350, 2.3]]), t, five, 7);
    const hit = t > five ? Math.exp(-(t - five) * 2.4) * Math.sin((t - five) * 34) : 0;
    return (
      <Set id="station" v={v}>
        <Glow x={1552} y={360} r={330} c="#fff4c8" o={pr(t, 10.4, 11.4)} />
        <Rays x={1552} y={350} r={330} c="#fff2b8" o={0.5 * pr(t, 10.4, 11.4)} a={t * 9} />
        <Uniform t={t} x={1552} y={270} s={1.05} />
        <Sparks t={t} n={6} x={1430} y={250} w={240} h={230} r={18} />
        <Clock t={t} x={1280} y={320} r={66} m={12} hit={hit} />
        <Hydro t={t} x={1090 + pr(t, 9.4, 10.6) * 30} y={500 + (1 - pr(t, 9.4, 10.6)) * 300} s={0.62} mood={t > five && t < five + 0.8 ? 'shock' : 'happy2'} lx={0.9} ly={-0.4} />
        <Oxy t={t} x={1240} y={640 + (1 - pr(t, 9.8, 11)) * 460} s={0.62} mood="happy2" lx={0.7} ly={-0.9} />
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[under - 0.4, 960, 560, 1.02], [write, 960, 560, 1.08], [LE(1) + 0.6, 960, 590, 1.2]]);
    const ink = pr(t, write, love + 0.45, line),
      hold = t > love;
    const px = 1400 - 190 + (ink < 0.63 ? ink / 0.63 : (ink - 0.63) / 0.37) * (ink < 0.63 ? 168 : 88),
      py = 690 + (ink < 0.63 ? 2 : 80);
    return (
      <Set id="office" v={v} blur>
        <Kid t={t} id="write" x={968} y={1330} gh={900} mood={hold ? 'shock' : 'calm'} lx={hold ? 0.9 : 0} ly={hold ? -0.1 : 0.6} />
        <Hydro t={t} x={540} y={296} s={0.98} mood="happy2" lx={0.2} ly={0.9} string={0} L={{x: -120, y: 92, k: 'open', a: 150}} R={{x: 120, y: 92, k: 'open', a: -150}} />
        <Oxy t={t} x={1400} y={310} s={0.95} mood="happy2" lx={-0.2} ly={0.9} />
        <Form t={t} x={540} y={690} s={0.86} a={-3} words={['We love', 'fire']} ink={ink} who="H" hearts={popIn(t, love + 0.2, 0.4)} c="#5b4bb0" />
        <Form t={t} x={1400} y={690} s={0.86} a={3} words={['We love', 'fire']} ink={ink} who="O" hearts={popIn(t, love + 0.3, 0.4)} c="#c43b2a" />
        {t < love + 0.8 && <Pencil x={px - 860 + 10} y={py + Math.sin(t * 34) * 7} a={24} s={0.9} />}
        {t < love + 0.8 && <Pencil x={px} y={py + 14 + Math.sin(t * 31) * 7} a={24} s={0.9} c="#8fd0ee" />}
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s1" shots={[{a: 0, C: a}, {a: under - 0.3, C: b, at: [780, 360], c: GOLD}]} />
    </g>
  );
};

/** water molecules drifting about: all alike */
const Molecules: React.FC<{t: number; n: number; x: number; y: number; w: number; h: number; R: number; v?: number; mood?: Mood | null; o?: number}> = ({t, n, x, y, w, h, R, v = 1, mood = null, o = 1}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const [px, py] = spot(i, n, x, y, w, h, t, v);
      return <WaterMol key={i} t={t} x={px} y={py} R={R} a={sn(t * v, 7 + rnd(i) * 4, rnd(i * 2)) * 40 + rnd(i * 13) * 360} mood={mood} seed={i} />;
    })}
  </g>
);

/* 2  But they do have a point. Water is made of hydrogen and oxygen. That is them. So why does water put out a fire, when its parts feed it? */
const S2: React.FC<T> = ({t}) => {
  const point = wd(2, 'point'),
    made = wd(2, 'made'),
    hy = wd(2, 'hydrogen'),
    ox = wd(2, 'oxygen'),
    them = wd(2, 'That'),
    so = wd(2, 'So'),
    out = wd(2, 'put'),
    parts = wd(2, 'parts'),
    feed = wd(2, 'feed');
  const gx = 806,
    gy = 1036;
  const va = fly(t, [[19.2, 930, 580, 1.06], [point, 880, 640, 1.22], [made - 0.4, 840, 760, 1.5], [made + 0.3, gx, 960, 7]]);
  const [ix, iy] = proj({...va, z: 1.5, cx: 840, cy: 760}, gx, gy - 80);
  const a = () => {
    const put = pr(t, point - 0.5, point + 0.1, back);
    return (
      <Set id="office" v={va}>
        <Behind y={DESK} id="s2d">
          <Kid t={t} id="sip" x={1290} y={1340} gh={900} mood={t > point + 0.2 ? 'sly' : 'calm'} lx={-0.6} ly={t > point ? 0.5 : 0} />
          <Oxy t={t} x={560} y={690} s={1.05} mood={t > point ? 'happy2' : 'calm'} lx={0.9} ly={0.2} R={to(560, 690, 1.05, mix(730, gx - 40, put), mix(770, gy - 150, put) - (t > point + 0.3 ? 90 * pr(t, point + 0.3, point + 0.8) : 0), t > point + 0.3 ? 'open' : 'fist')} />
        </Behind>
        <Hydro t={t} x={300} y={440} s={0.98} mood="happy2" lx={0.9} ly={0.3} string={1.4} />
        <g opacity={cl(put * 3)}>
          <Glass t={t} x={gx} y={gy - (1 - put) * 130} s={1.05} />
        </g>
        <Sparks t={t} n={t > point ? 4 : 0} x={gx - 90} y={gy - 210} w={180} h={150} r={18} />
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[made, 960, 560, 1.5], [made + 1, 960, 560, 1.08], [so, 960, 560, 1.16]]);
    const R = 150,
      e = ears(960, 560, R),
      kh = during(t, hy - 0.1, them - 0.1),
      ko = during(t, ox - 0.1, them - 0.1),
      wave = pr(t, them - 0.1, them + 0.5, back);
    return (
      <Set id="waterworld" v={v}>
        <Molecules t={t} n={16} x={60} y={90} w={1800} h={760} R={34} o={0.75} />
        <g opacity={wave * 0.86}>
          <Hydro t={t} x={350 - (1 - wave) * 300} y={520} s={1.75} mood="laugh" lx={0.8} string={0} R={{x: 120, y: -70 + sn(t, 0.5) * 16, k: 'open', a: sn(t, 0.5) * 22}} />
          <Oxy t={t} x={1540 + (1 - wave) * 300} y={560} s={1.6} mood="laugh" lx={-0.8} L={{x: -168, y: -60 + sn(t, 0.5, 0.3) * 16, k: 'open', a: sn(t, 0.5, 0.3) * 22}} />
        </g>
        {kh > 0 && e.map(([x, y], i) => <Glow key={i} x={x} y={y} r={190 * kh} c="#ffffff" />)}
        {ko > 0 && <Glow x={960} y={560} r={300 * ko} c="#ffd9cc" />}
        <WaterMol t={t} x={960} y={560 + sn(t, 3) * 6} R={R * (1 + 0.06 * ko)} mood="calm" lx={t > them ? sn(t, 1.2) : 0} seed={3} />
        <Point t={t} a={hy - 0.05} b={them - 0.05} x={e[0][0] - 40} y={e[0][1] - 40} dx={-230} dy={-90} s={46}>
          {' HYDROGEN '}
        </Point>
        <Point t={t} a={ox - 0.05} b={them - 0.05} x={1070} y={620} dx={270} dy={90} s={46}>
          {' OXYGEN '}
        </Point>
      </Set>
    );
  };
  const c = () => {
    const v = fly(t, [[so - 0.4, 960, 600, 1.03], [LE(2) + 0.6, 940, 640, 1.2]]);
    const think = during(t, wd(2, 'its') - 0.1, LE(2) + 1.5, 0.35);
    return (
      <Set id="yard" v={v}>
        <Logs t={t} x={470} y={970} s={0.95} />
        <Flame t={t} x={470} y={900} h={mix(290, 330, pr(t, feed, feed + 0.4, back))} mood={t > feed ? 'laugh' : t > out ? 'worry' : 'calm'} lx={t > parts - 0.2 && t < feed ? 0.4 : 0.9} ly={t > parts - 0.2 && t < feed ? -0.8 : 0.1} />
        <Glass t={t} x={1290} y={1000} s={2} />
        <Pop t={t} a={wd(2, 'why')} b={wd(2, 'its') - 0.1} x={890} y={600} s={300} c={GOLD}>
          ?
        </Pop>
        {think > 0 && (
          <g transform={`translate(880 430) scale(${think})`}>
            {[[-190, 190, 16], [-160, 140, 26]].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth={4} />
            ))}
            <path d="M-250 10A110 110 0 0 1 -150 -130A150 130 0 0 1 80 -150A130 120 0 0 1 250 -50A110 110 0 0 1 200 110A170 120 0 0 1 -30 130A150 110 0 0 1 -250 10Z" fill="#fff" stroke={INK} strokeWidth={5} />
            <Pair t={t} el="H" x={-120} y={-10} r={44} a={sn(t, 0.7) * 14} mood="laugh" />
            <Pair t={t} el="O" x={110} y={-10} r={62} a={sn(t, 2) * 8} mood="happy2" lx={-0.8} />
          </g>
        )}
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s2" shots={[{a: 0, C: a}, {a: made - 0.15, C: b, at: [ix, iy], c: '#9be3f2'}, {a: so - 0.15, C: c, at: [470, 760], c: '#fff'}]} />
    </g>
  );
};

/* 3  The Chief keeps a candle on her desk, for testing people. Hydrogen floats past it. Pop! Hydrogen is a fuel. It was a very short interview. */
const S3: React.FC<T> = ({t}) => {
  const can = wd(3, 'candle'),
    test = wd(3, 'testing'),
    flo = wd(3, 'floats'),
    pop = wd(3, 'Pop') + 0.08,
    fuel = wd(3, 'fuel'),
    it = wd(3, 'It', 2),
    short = wd(3, 'short');
  const CX = 900,
    CY = 1040;
  const a = () => {
    const v = fly(t, [[30.3, 1000, 560, 1.05], [can - 0.5, 1000, 590, 1.12], [can + 0.4, 930, 760, 1.9], [test + 0.4, 930, 740, 1.75]]);
    const wake = pr(t, can - 0.2, can + 0.3, back);
    return (
      <Set id="office" v={v}>
        <Behind y={DESK} id="s3a">
          <Kid t={t} id="sip" x={1250} y={1340} gh={900} mood="calm" lx={-0.5} ly={t > can - 0.5 ? 0.5 : 0} />
          <Kid t={t} id="write" x={500} y={1350} gh={900} mood="calm" lx={0.5} />
        </Behind>
        <Candle t={t} x={CX} y={CY} s={1.05} flame={mix(52, 122, wake)} mood={t > test ? 'laugh' : 'happy2'} lx={sn(t, 2.2)} shut={1 - wake} />
      </Set>
    );
  };
  const b = () => {
    const v = knock(fly(t, [[flo - 0.8, 760, 520, 1.12], [pop - 0.2, 850, 620, 1.32], [fuel, 900, 590, 1.24], [it + 0.4, 880, 590, 1.3]]), t, pop, 24);
    const hx = kf(t, [[flo - 0.7, 250], [flo + 0.2, 520], [pop - 0.05, 800], [pop + 0.35, 720], [fuel, 740]]),
      hY = kf(t, [[flo - 0.7, 190], [flo + 0.2, 260], [pop - 0.05, 590], [pop + 0.35, 430], [fuel, 480]]);
    const bang = t > pop;
    return (
      <Set id="office" v={v}>
        <Behind y={DESK} id="s3b">
          <Kid t={t} id="sip" x={1310} y={1340} gh={900} mood="calm" lx={-0.5} ly={0.3} />
          {bang ? <Kid t={t} id="startle" x={390} y={1300 - Math.abs(Math.sin(Math.min(1, (t - pop) * 2.2) * Math.PI)) * 70} gh={900} mood="shock" lx={0.7} /> : <Kid t={t} id="write" x={390} y={1350} gh={900} mood="calm" lx={0.6} ly={-0.4} />}
        </Behind>
        <Candle t={t} x={CX} y={CY} s={1.2} flame={bang ? kf(t, [[pop, 210], [pop + 0.8, 118]]) : 118} mood={bang ? 'laugh' : 'happy2'} lx={-0.7} ly={-0.6} rattle={bang ? Math.exp(-(t - pop) * 3.5) : 0}>
          {[[-46, -150, 20], [44, -190, -30], [-36, -240, 60]].map(([x, y, g], i) => (
            <Pair key={i} t={t} el="O" x={x + sn(t, 3, i * 0.3) * 5} y={y + sn(t, 2.4, i * 0.4) * 7} r={8} a={g + t * 20} />
          ))}
        </Candle>
        <Hydro t={t} x={hx} y={hY} s={1.05} mood={bang ? (t < pop + 0.9 ? 'shock' : 'sly') : 'happy2'} lx={bang && t > pop + 0.9 ? 0.9 : 0.6} ly={0.5} a={t < pop ? 14 : 0} soot={pr(t, pop, pop + 0.15)} string={0.7} />
        <Burst t={t} a={pop} x={880} y={650} r={300} />
        <Label t={t} a={fuel - 0.02} b={it + 1} x={1010} y={300} c="#e8622a" s={74}>
          FUEL
        </Label>
      </Set>
    );
  };
  const c = () => {
    const v = fly(t, [[it - 0.3, 960, 540, 1.06], [LE(3) + 0.6, 1000, 520, 1.16]]);
    return (
      <Set id="office" v={v} blur>
        <Smoke t={t} a={it - 1} x={1050} y={420} s={1.2} life={4} />
        <Kid t={t} id="sip" x={1330} y={1560} gh={1360} mood="calm" lx={-0.4} ly={0} shut={during(t, short - 0.35, short + 0.15, 0.12)} />
        <Hydro t={t} x={190} y={400} s={1} mood="sly" lx={0.9} soot={1} string={0.6} />
        <Form t={t} x={620} y={600} s={0.98} a={-4} words={['We love', 'fire']} ink={1} who="H" hearts={1} c="#5b4bb0" />
        <g transform={`translate(640 600) scale(${1 + (1 - pr(t, short - 0.1, short + 0.12, ei)) * 1.6})`} opacity={t < short - 0.1 ? 0 : 1}>
          <path d="M-190 -200L190 200M190 -200L-190 200" stroke="#d62f2f" strokeWidth={46} strokeLinecap="round" opacity=".9" />
        </g>
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s3" shots={[{a: 0, C: a}, {a: flo - 0.45, C: b, at: [400, 300], c: '#efeaff'}, {a: it - 0.12, C: c, at: [900, 560], c: '#fff'}]} />
    </g>
  );
};

/* 4  Oxygen is calmer, and does not burn at all. It just stands by the candle, being very supportive. So the small flame becomes a big one. */
const S4: React.FC<T> = ({t}) => {
  const not = wd(4, 'not'),
    all = wd(4, 'all'),
    it = wd(4, 'It'),
    sup = wd(4, 'supportive'),
    small = wd(4, 'small'),
    big = wd(4, 'big');
  const a = () => {
    const v = fly(t, [[40, 1020, 540, 1.05], [not, 960, 560, 1.16], [it, 980, 560, 1.12]]);
    const dip = pr(t, not - 0.55, not) * (1 - pr(t, all - 0.05, all + 0.3)),
      shrug = pr(t, all, all + 0.35, back);
    return (
      <Set id="office" v={v} blur>
        <Oxy
          t={t}
          x={1310}
          y={600}
          s={1.75}
          mood={shrug > 0 ? 'happy2' : 'calm'}
          lx={-0.8}
          ly={0.2}
          L={shrug > 0 ? {x: mix(-420, -190, shrug), y: mix(-34, -30, shrug), k: 'open', a: -60} : {x: mix(-175, -424, dip), y: mix(70, -40, dip), k: 'fist'}}
          R={{x: 185, y: mix(74, -30, shrug), k: shrug > 0 ? 'open' : 'fist', a: 60 * shrug}}
        />
        <Candle t={t} x={570} y={1060} s={2.15} flame={150 + 4 * sn(t, 0.6)} mood={t > not ? 'happy2' : 'calm'} lx={0.8} ly={-0.6} />
        <Label t={t} a={not + 0.1} b={it} x={960} y={150} c="#c9452f" s={64}>
          DOES NOT BURN
        </Label>
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[it - 0.3, 760, 600, 1.2], [sup, 720, 620, 1.3], [small, 760, 680, 1.45], [big + 0.3, 880, 540, 1.04], [LE(4) + 0.7, 880, 530, 1.1]]);
    const g = pr(t, small + 0.25, big + 0.15, eio),
      th = popIn(t, sup - 0.15, 0.4),
      h = mix(96, 640, g);
    return (
      <Set id="office" v={v}>
        <Behind y={DESK} id="s4b">
          <Kid t={t} id="sip" x={1250 + 110 * pr(t, big, big + 0.5)} y={1340} gh={900} mood="calm" lx={-0.5} ly={g > 0.6 ? -0.4 : 0.4} />
          <Oxy t={t} x={420} y={660} s={1.2} mood={t > big ? 'laugh' : 'happy2'} lx={0.8} ly={g > 0.6 ? -0.4 : 0.4} L={{x: mix(-170, -166, th), y: mix(74, 6, th), k: th > 0.3 ? 'thumb' : 'fist'}} R={{x: mix(170, 166, th), y: mix(74, 6, th), k: th > 0.3 ? 'thumb' : 'fist'}} />
        </Behind>
        <Candle t={t} x={800} y={1040} s={1.1} flame={0.01}>
          <Flame t={t} x={0} y={-96} h={h} w={mix(60, 270, g)} mood={g > 0.7 ? 'laugh' : 'happy2'} lx={-0.8} ly={0.1} L={g > 0.6 ? {x: -190, y: -300 + sn(t, 0.6) * 20, k: 'open', a: -20} : undefined} R={g > 0.6 ? {x: 190, y: -300 + sn(t, 0.6, 0.5) * 20, k: 'open', a: 20} : undefined} />
        </Candle>
        {[0, 1, 2, 3].map((i) => {
          const p = (t * 0.55 + i / 4) % 1,
            on = pr(t, sup, sup + 0.6);
          return <Pair key={i} t={t} el="O" x={mix(610, 770, p)} y={880 - 60 * Math.sin(p * 3) - i * 26} r={13} a={t * 50 + i * 40} mood={null} seed={on} />;
        })}
        {g > 0.8 && <Sparks t={t} n={7} x={600} y={200} w={420} h={420} r={24} />}
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s4" shots={[{a: 0, C: a}, {a: it - 0.1, C: b, at: [600, 760], c: '#ffb9a8'}]} />
    </g>
  );
};

/* 5  Could they change? No. ... Each is an element: it cannot be broken down into a simpler substance. There is no quiet side to discover. */
const S5: React.FC<T> = ({t}) => {
  const no = wd(5, 'No'),
    h = wd(5, 'Hydrogen'),
    o = wd(5, 'oxygen'),
    el = wd(5, 'element'),
    it = wd(5, 'it'),
    brk = wd(5, 'broken'),
    simp = wd(5, 'simpler'),
    there = wd(5, 'There'),
    quiet = wd(5, 'quiet'),
    disc = wd(5, 'discover');
  const GX = 1170,
    GY = 520;
  const va = fly(t, [[50.3, 960, 560, 1.06], [no - 0.1, 1030, 540, 1.2], [no + 0.6, GX, GY, 3.4]]);
  const [ix, iy] = proj({...va, z: 1.4, cx: 1060, cy: 535}, GX, GY);
  const a = () => {
    const sh = during(t, wd(5, 'change') - 0.1, no + 0.7) * Math.sin(t * 13),
      gl = pr(t, L(5) - 0.1, no - 0.1, eo);
    return (
      <Set id="office" v={va}>
        <Behind y={DESK} id="s5d">
          <Kid t={t} id="stare" x={520} y={1330} gh={900} mood="sly" lx={0.5} />
          <Oxy t={t} x={1500} y={650} s={1.15} mood="calm" lx={sh * 0.9 - 0.3} a={sh * 4} />
        </Behind>
        <Hydro t={t} x={1110} y={500} s={1.15} mood="worry" lx={sh * 0.9 - 0.3} a={sh * 6} />
        <g transform={`translate(${mix(700, GX, gl)} ${mix(1000, GY, gl)}) rotate(${mix(-40, 0, gl)})`} stroke={INK} strokeWidth={5}>
          <rect x={-17} y={150} width={34} height={230} rx={15} fill="url(#wood)" transform="rotate(42)" />
          <circle r={152} fill="#dff5ff" fillOpacity=".25" />
          <circle r={152} fill="none" stroke={INK} strokeWidth={34} />
          <circle r={152} fill="none" stroke="url(#brass)" strokeWidth={24} />
          <path d="M-104 -52A116 116 0 0 1 -50 -106" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" />
        </g>
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[no, 700, 600, 1.4], [h + 0.4, 640, 600, 1.35], [wd(5, 'atoms') + 0.4, 700, 600, 1.35], [o + 0.4, 1290, 600, 1.35], [wd(5, 'atoms', 2) + 0.4, 1260, 600, 1.32], [el - 0.1, 960, 560, 1.03], [it, 960, 560, 1.06]]);
    return (
      <Set id="ballroom" v={v}>
        <Drift t={t} el="H" n={15} x={90} y={300} w={680} h={620} r={27} v={2.6} seed={4} />
        <Drift t={t} el="O" n={9} x={1160} y={330} w={640} h={560} r={47} v={0.7} seed={9} />
        <Pop t={t} a={h + 0.1} b={o - 0.2} x={640} y={330} s={70} c="#ffffff">
          only hydrogen
        </Pop>
        <Pop t={t} a={o + 0.1} b={el - 0.7} x={1290} y={330} s={70} c="#ffc2b3">
          only oxygen
        </Pop>
        <Label t={t} a={el - 0.05} b={it + 0.7} x={430} y={190} c="#5b4bb0" s={64}>
          ELEMENT
        </Label>
        <Label t={t} a={el + 0.12} b={it + 0.7} x={1480} y={190} c="#c9452f" s={64}>
          ELEMENT
        </Label>
      </Set>
    );
  };
  const c = () => {
    const v = knock(fly(t, [[it, 960, 600, 1.3], [simp, 960, 600, 1.34], [there, 960, 600, 1.3]]), t, brk + 0.12, 16);
    const hit = brk + 0.12,
      ha = kf(t, [[it, -60], [brk - 0.3, -78], [hit, 6], [hit + 0.18, -34], [hit + 0.6, -46]], ei),
      sq = t > hit ? Math.exp(-(t - hit) * 5) * Math.cos((t - hit) * 26) : 0,
      off = pr(t, simp - 0.5, simp);
    return (
      <Set id="ballroom" v={v}>
        <ellipse cx={960} cy={860} rx={260} ry={24} fill="#4a4030" opacity=".2" />
        <g transform={`translate(960 ${700 + sq * 26}) scale(${1 + sq * 0.12} ${1 - sq * 0.16})`}>
          <Pair t={t} el="H" x={0} y={0} r={140} a={sn(t, 1.3) * 3} mood={t > hit && t < hit + 0.5 ? 'shock' : 'happy2'} ly={-0.3} lx={off > 0.5 ? 0.6 : 0} seed={2} />
        </g>
        {/* a hammer, then a very small key. Neither helps */}
        <g transform={`translate(${1290 + off * 700} ${430 - off * 160}) rotate(${ha})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <rect x={-250} y={-15} width={380} height={30} rx={13} fill="url(#wood)" />
          <path d="M-330 -78H-206V78H-330Q-346 0 -330 -78Z" fill="url(#steel)" />
        </g>
        <Sparks t={t} n={t > hit && t < hit + 0.7 ? 9 : 0} x={800} y={430} w={320} h={160} r={34} />
        {off > 0 && (
          <g transform={`translate(${mix(1500, 1150, pr(t, simp - 0.3, simp + 0.2, back)) + 82} 800) rotate(${Math.sin(t * 12) * 9})`} stroke={INK} strokeWidth={4} fill="none">
            <path d="M0 0H70M10 0V18M26 0V14" stroke={INK} strokeWidth={16} />
            <circle cx={90} r={20} stroke={INK} strokeWidth={18} />
            <path d="M0 0H70M10 0V18M26 0V14" stroke="#e8b23a" strokeWidth={8} />
            <circle cx={90} r={20} stroke="#e8b23a" strokeWidth={10} />
          </g>
        )}
        <Tag t={t} a={it + 0.2} b={there} x={960} y={940} s={32} c="#fff7e2" fg={INK}>
          COLOURS AND SIZES ARE OURS
        </Tag>
      </Set>
    );
  };
  const d = () => {
    const v = fly(t, [[there - 0.3, 960, 620, 1.25], [quiet, 960, 640, 1.55], [LE(5) + 0.6, 960, 620, 1.4]]);
    const op = pr(t, quiet + 0.05, quiet + 0.4, eio),
      out = pr(t, quiet + 0.35, disc, eo),
      j = Math.abs(Math.sin(t * 8)) * 60;
    return (
      <Set id="ballroom" v={v}>
        <ellipse cx={960} cy={916} rx={240} ry={20} fill="#4a4030" opacity=".22" />
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <path d="M770 912V520Q960 380 1150 520V912Z" fill="#f2ede2" />
          <path d="M800 912V540Q960 430 1120 540V912Z" fill="#fdf1c0" />
        </g>
        {op > 0 && <Pair t={t} el="H" x={mix(960, 1290, out)} y={mix(780, 740, out) - j} r={mix(56, 84, out)} a={sn(t, 0.6) * 22} mood="laugh" />}
        <g transform={`translate(800 0) scale(${1 - op * 0.82} 1) translate(-800 0)`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <path d="M800 912V540Q960 430 1120 540V912Z" fill="#a8d8c4" />
          <g transform="translate(960 610)" strokeWidth={3.5}>
            {[0, 72, 144, 216, 288].map((g) => (
              <ellipse key={g} cy={-26} rx={16} ry={24} fill="#fff" transform={`rotate(${g})`} />
            ))}
            <circle r={14} fill={GOLD} />
          </g>
          <circle cx={1086} cy={740} r={12} fill="url(#brass)" />
        </g>
        <Drift t={t} el="H" n={6} x={300} y={420} w={330} h={420} r={24} v={2.6} seed={21} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s5" shots={[{a: 0, C: a}, {a: no, C: b, at: [ix, iy], c: '#fff'}, {a: it - 0.12, C: c, at: [500, 600], c: '#efeaff'}, {a: there - 0.12, C: d, at: [960, 640], c: '#a8d8c4'}]} />
    </g>
  );
};

/* 6  So, a plan. One long coat, hydrogen on top, oxygen below. "Good afternoon," says the coat. "We are water." Is it? */
const S6: React.FC<T> = ({t}) => {
  const coat = wd(6, 'coat'),
    top = wd(6, 'top'),
    below = wd(6, 'below'),
    good = wd(6, 'Good'),
    noon = wd(6, 'afternoon'),
    we = wd(6, 'We'),
    water = wd(6, 'water'),
    is = wd(6, 'Is');
  const a = () => {
    const v = fly(t, [[64.3, 960, 560, 1.1], [coat - 0.1, 960, 580, 1.2], [top, 960, 420, 1.45], [below - 0.2, 960, 440, 1.45], [below + 0.3, 960, 680, 1.45], [good, 960, 640, 1.3]]);
    const in1 = pr(t, coat - 0.35, coat + 0.15, eio),
      on = t > coat + 0.02;
    return (
      <Set id="station" v={v} blur>
        <Glow x={960} y={600} r={620} c="#fff4c8" o={0.6} />
        {!on && <Hydro t={t} x={mix(720, 940, in1)} y={mix(470, 430, in1)} s={1.2} mood="sly" lx={0.9} />}
        {!on && <Oxy t={t} x={mix(1180, 980, in1)} y={mix(660, 760, in1)} s={1.2} mood={t > wd(6, 'plan') ? 'sly' : 'happy2'} lx={-0.9} />}
        {on && <Coat t={t} x={960} y={1030} s={1.32} mood={t > top ? 'laugh' : 'happy2'} peek={t > below ? 'laugh' : 'happy2'} lx={sn(t, 2)} hat={1 - pr(t, top - 0.1, top + 0.25, back)} third={popIn(t, below + 0.1)} a={sn(t, 0.5) * 2 * Math.exp(-(t - coat) * 1.4)} />}
        {in1 > 0 && in1 < 1 && (
          <g transform={`translate(${mix(-500, 960, in1)} 560) rotate(${mix(-200, 0, in1)})`}>
            <Coat t={t} x={0} y={440} s={1.32} empty />
          </g>
        )}
        <Poof t={t} a={coat} x={960} y={620} r={420} c="#ffe46a" n={16} />
        <Point t={t} a={top - 0.35} b={good} x={1040} y={340} dx={270} dy={-60} s={44}>
          {' HYDROGEN '}
        </Point>
        <Point t={t} a={below - 0.3} b={good} x={1030} y={806} dx={300} dy={-40} s={44}>
          {' OXYGEN '}
        </Point>
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[good - 0.3, 1020, 600, 1.12], [noon + 0.6, 1060, 600, 1.22], [we, 1080, 600, 1.3], [is - 0.15, 1080, 600, 1.32], [is + 0.25, 950, 610, 1.42], [LE(6) + 0.8, 950, 610, 1.5]]);
    const bow = during(t, good + 0.05, good + 1.05, 0.35),
      bow2 = during(t, good + 0.65, good + 1.55, 0.35),
      wob = t > water ? Math.sin(t * 16) * 2.5 * cl((t - water) * 2) : 0;
    return (
      <Set id="station" v={v}>
        <ellipse cx={1240} cy={1040} rx={190} ry={20} fill="#23364d" opacity=".22" />
        <Coat t={t} x={1240} y={1036} s={1.02} top={-bow * 30 + wob} low={-bow2 * 9 - wob} mood={t > is ? 'worry' : 'happy2'} peek={t > is ? 'shock' : 'happy2'} lx={-0.9} ly={bow * 0.6} tag={t > water - 0.05} hat={during(t, is, is + 2) * 0.35} L={t > we && t < is ? {x: -170, y: -420 + sn(t, 0.8) * 8, k: 'open', a: -20} : undefined} />
        <Kid t={t} id="stare" x={700} y={1330} gh={870} mood="sly" lx={0.5} ly={0.1} />
        {t > water - 0.05 && t < is && <Sparks t={t} n={5} x={1070} y={560} w={220} h={160} r={20} />}
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s6" shots={[{a: 0, C: a}, {a: good - 0.2, C: b, at: [1100, 620], c: '#ffe46a'}]} />
    </g>
  );
};

/** both gases in one coat: white pairs and coral pairs side by side, two to one, and never hand in hand across the colours */
const Mixed: React.FC<{t: number; k?: number; r?: number; v?: number; seed?: number; moods?: boolean; show?: number}> = ({t, k = 5, r = 28, v = 1.5, seed = 0, moods, show = 1}) => {
  const n = batch(k),
    all = n.o2 + n.h2,
    box = {x: 200, y: 190, w: 1480, h: 720, all, show, v, seed, mood: (moods ? 'happy2' : null) as Mood | null};
  return (
    <g>
      <Drift t={t} el="O" n={n.o2} r={r * 1.45} {...box} />
      <Drift t={t} el="H" n={n.h2} r={r} from={n.o2} {...box} />
    </g>
  );
};

/* 7  It has the right parts, and it even has a hat. But this is only a mixture. Each part keeps its own properties. Hydrogen still burns, and oxygen still helps. */
const S7: React.FC<T> = ({t}) => {
  const parts = wd(7, 'parts'),
    hat = wd(7, 'hat'),
    but = wd(7, 'But'),
    mixt = wd(7, 'mixture'),
    each = wd(7, 'Each'),
    keeps = wd(7, 'keeps'),
    hy = wd(7, 'Hydrogen'),
    burns = wd(7, 'burns'),
    ox = wd(7, 'oxygen'),
    helps = wd(7, 'helps');
  const CX = 1180;
  const va = fly(t, [[73, 960, 560, 1.06], [parts, 1010, 560, 1.16], [hat, 1100, 480, 1.35], [but - 0.1, 1130, 560, 1.45], [but + 0.5, CX, 660, 4]]);
  const [ix, iy] = proj({...va, z: 1.45, cx: 1130, cy: 560}, CX, 640);
  const a = () => {
    const lift = during(t, hat - 0.2, hat + 1.2, 0.3);
    return (
      <Set id="office" v={va}>
        <Behind y={DESK} id="s7d">
          <Kid t={t} id="stare" x={600 + 30 * pr(t, 73.4, 76)} y={1330} gh={900} mood="sly" lx={0.5} ly={lift > 0.4 ? -0.5 : 0.1} />
          <Coat t={t} x={CX} y={1130} s={1.22} tag mood={lift > 0.3 ? 'worry' : 'happy2'} peek="happy2" lx={-0.9} hat={lift * 1.3} leak={lift} R={lift > 0 ? {x: mix(150, 128, lift), y: mix(-290, -650, lift), k: 'fist'} : undefined} third={popIn(t, parts - 0.1) * (1 - pr(t, hat - 0.3, hat))} />
        </Behind>
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[but, 960, 560, 1.4], [mixt, 960, 560, 1.06], [each, 960, 580, 1.1], [keeps + 0.2, 960, 600, 1.4], [hy, 960, 600, 1.35]]);
    const m = during(t, each + 0.1, wd(7, 'own') + 0.15, 0.5),
      gone = pr(t, wd(7, 'own') + 0.1, hy, eo),
      sh = m > 0.9 ? Math.sin(t * 40) * 5 : 0;
    return (
      <Set id="coatworld" v={v}>
        <g opacity={1 - 0.55 * pr(t, each - 0.1, each + 0.4)}>
          <Mixed t={t} />
        </g>
        <Label t={t} a={mixt - 0.05} b={each} x={960} y={200} c="#8a4b08" s={92}>
          MIXTURE
        </Label>
        {/* one pair of each tries to look like water, and falls apart into what it was */}
        {t > each - 0.1 && (
          <g>
            <Pair t={t} el="O" x={mix(1370, 960, m) + gone * 60 + sh} y={690} r={92} a={sn(t, 2) * 5} mood={gone > 0.3 ? 'happy2' : m > 0.5 ? 'worry' : 'happy2'} ly={m > 0.5 ? -0.7 : 0} lx={-0.4} seed={1} />
            <Pair t={t} el="H" x={mix(530, 960, m) - gone * 40 - sh} y={mix(640, 512, m)} r={58} a={sn(t, 0.8) * 10} mood={gone > 0.3 ? 'laugh' : m > 0.5 ? 'worry' : 'happy2'} lx={0.4} seed={4} />
          </g>
        )}
      </Set>
    );
  };
  const c = () => {
    const v = fly(t, [[hy - 0.3, 640, 600, 1.35], [ox - 0.2, 660, 600, 1.4], [ox + 0.4, 1290, 600, 1.4], [LE(7) + 0.7, 1270, 600, 1.45]]);
    const f = t > hy ? 1 : 0;
    return (
      <Set id="coatworld" v={v}>
        <g opacity={0.5}>
          <Mixed t={t} />
        </g>
        <Pair t={t} el="H" x={610 + Math.sin(t * 17) * 13 * f} y={600 + Math.sin(t * 23) * 9} r={104} a={Math.sin(t * 11) * 9} mood="sly" lx={sn(t, 0.7)} />
        <Pair t={t} el="O" x={1290} y={600 + sn(t, 3) * 8} r={140} a={sn(t, 3) * 4} mood="happy2" lx={-0.7} />
        <Label t={t} a={burns - 0.1} b={ox + 0.2} x={620} y={350} c="#5b4bb0" s={62}>
          STILL BURNS
        </Label>
        <Label t={t} a={helps - 0.3} x={1290} y={330} c="#c9452f" s={62} b={99}>
          STILL HELPS
        </Label>
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s7" shots={[{a: 0, C: a}, {a: but + 0.05, C: b, at: [ix, iy], c: '#ffe46a'}, {a: hy - 0.15, C: c, at: [600, 560], c: '#fff6dc'}]} />
    </g>
  );
};

/* 8  Take a bowl of bhel. Stir it as long as you like. The onion is still an onion, and you can pick it out. Air is a mixture too. */
const S8: React.FC<T> = ({t}) => {
  const bowl = wd(8, 'bowl'),
    stir = wd(8, 'Stir'),
    the = wd(8, 'The'),
    pick = wd(8, 'pick'),
    out = wd(8, 'out'),
    air = wd(8, 'Air'),
    mx = wd(8, 'mixture');
  const BX = 1010,
    BY = 1050,
    BS = 1.02;
  const a = () => {
    const v = fly(t, [[85.2, 960, 560, 1.06], [bowl, 1000, 640, 1.2], [stir + 0.4, 1000, 820, 1.75], [the - 0.2, 1000, 820, 1.75], [the + 0.6, 1000, 760, 1.9], [pick - 0.1, 960, 700, 1.65], [out + 0.5, 930, 590, 1.35]]);
    const turn = kf(t, [[stir - 0.2, 0], [the - 0.15, 15]], line),
      s = during(t, stir - 0.45, the, 0.35),
      fill = pr(t, bowl - 0.25, stir - 0.15, line),
      up = pr(t, pick + 0.05, out + 0.45, eio),
      rx = BX + 6,
      ry = BY - 228 * BS - up * 190;
    // her fingers are where the ring is
    const gh = 900,
      [ax, ay] = at('place', 0, 0, gh, 648, 408);
    const near = pr(t, the + 0.7, pick, eio);
    return (
      <Set id="canteen" v={v}>
        <Behind y={BAR} id="s8b">
          <Kid t={t} id="place" x={mix(520, rx - 38 - ax, near)} y={ry - ay + (1 - near) * 90} gh={gh} mood={t > pick ? 'happy2' : 'calm'} lx={0.3} ly={0.5} />
        </Behind>
        <Bowl x={BX} y={BY} s={BS}>
          <Bhel fill={fill} turn={turn} />
          {s > 0 && (
            <g transform={`translate(${Math.cos(turn) * 100} ${-190 + Math.sin(turn) * 26 - (1 - s) * 200}) rotate(${Math.cos(turn) * 12})`} stroke={INK} strokeWidth={5}>
              <rect x={-10} y={-330} width={20} height={330} rx={10} fill="url(#steel)" />
              <ellipse cy={6} rx={34} ry={24} fill="url(#steel)" />
            </g>
          )}
          {fill > 0.4 && up <= 0 && <OnionRing x={s > 0 ? Math.cos(turn + 2) * 90 : 6} y={-222 + (s > 0 ? Math.sin(turn + 2) * 18 : 0)} s={0.86} a={Math.sin(turn) * 10} f={0.5} />}
          {[...Array(26)].map((_, i) => {
            const p = (t - bowl + 0.45 - i * 0.045) / 0.45;
            return p > 0 && p < 1 ? <rect key={i} x={-120 + rnd(i) * 240} y={mix(-760, -200, p * p)} width={24} height={15} rx={7} fill={['#f3dca2', '#e4573f', '#6fae4c', '#f0b63a'][i % 4]} stroke="#8a5a20" strokeWidth={2.4} /> : null;
          })}
        </Bowl>
        {up > 0 && <OnionRing x={rx} y={ry + 6} s={0.88} a={sn(t, 1) * 8} f={mix(0.5, 0.95, up)} />}
        {t > the && t < pick && <Glow x={rx} y={ry} r={150} c="#fff2c0" o={0.6} />}
        <Pop t={t} a={wd(8, 'still')} b={pick - 0.05} x={1190} y={600} s={60} c="#f3c6ea">
          still onion
        </Pop>
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[air - 0.4, 1200, 500, 1.35], [LE(8) + 0.8, 960, 540, 1.12]]);
    return (
      <Set id="canteen" v={v} blur>
        <path d="M1900 -40L1300 -40L-60 860L-60 1100L900 1100Z" fill="#fff6cf" opacity=".42" />
        <Drift t={t} el="N" n={16} x={140} y={110} w={1640} h={830} r={32} v={1} seed={5} />
        <Drift t={t} el="O" n={4} x={240} y={200} w={1400} h={640} r={34} v={1} seed={31} />
        <Label t={t} a={air - 0.02} b={99} x={960} y={380} c="#2f6fae" s={96}>
          AIR
        </Label>
        <Label t={t} a={mx - 0.05} b={99} x={960} y={590} c="#8a4b08" s={84}>
          MIXTURE
        </Label>
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s8" shots={[{a: 0, C: a}, {a: air - 0.25, C: b, at: [1500, 300], c: '#fff6cf'}]} />
    </g>
  );
};

/* 9  But this mixture is worse than either gas alone: a fuel and its best helper, in one coat. Very gently, the Chief puts a lid on her candle. */
const S9: React.FC<T> = ({t}) => {
  const worse = wd(9, 'worse'),
    fuel = wd(9, 'fuel'),
    help = wd(9, 'helper'),
    one = wd(9, 'one'),
    very = wd(9, 'Very'),
    lid = wd(9, 'lid'),
    can = wd(9, 'candle');
  const a = () => {
    const v = knock(fly(t, [[93.8, 960, 560, 1.18], [worse, 960, 560, 1.08], [fuel - 0.2, 960, 560, 1.06], [help, 960, 580, 1.12], [one, 950, 590, 1.2]]), t, worse, 10, 0.7);
    const more = pr(t, worse - 0.2, fuel),
      gf = during(t, fuel - 0.1, one + 0.4),
      gh = during(t, help - 0.2, one + 0.8),
      sq = 1 + 0.02 * more * sn(t, 0.8);
    return (
      <Set id="coatworld" v={v}>
        <g transform={`translate(960 560) scale(${sq}) translate(-960 -560)`}>
          <Glow x={1770} y={700} r={330} c="#ffb35a" o={0.5 + 0.2 * sn(t, 0.7)} />
          <Mixed t={t} k={10} r={26} v={1.8} show={0.4 + 0.6 * more} moods />
          {gf > 0 && <Pair t={t} el="H" x={620} y={600} r={92 * popIn(t, fuel - 0.15)} a={Math.sin(t * 12) * 8} mood="sly" lx={0.9} />}
          {gh > 0 && <Pair t={t} el="O" x={1180} y={640} r={120 * popIn(t, help - 0.2)} a={sn(t, 2) * 5} mood="happy2" lx={0.9} />}
        </g>
        <Label t={t} a={fuel - 0.05} b={one + 0.6} x={620} y={430} c="#5b4bb0" s={66}>
          FUEL
        </Label>
        <Label t={t} a={help - 0.05} b={one + 0.6} x={1190} y={430} c="#c9452f" s={66}>
          BEST HELPER
        </Label>
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[one, 1000, 560, 1.06], [very + 0.4, 1000, 600, 1.2], [lid, 960, 660, 1.5], [can + 0.9, 930, 640, 1.62]]);
    const CX = 960,
      CY = 1046,
      s = 1.12,
      rim = CY - 312 * s;
    const down = pr(t, very + 0.3, lid + 0.35, eio),
      shut = lid + 0.35,
      f = 1 - pr(t, shut + 0.1, can + 0.35, line);
    const ly = rim - (1 - down) * 105,
      gh = 900,
      [ax, ay] = at('place', 0, 0, gh, 648, 408);
    const run = pr(t, one - 0.1, very + 1.2, line);
    return (
      <Set id="office" v={v}>
        <Behind y={DESK} id="s9d">
          {run < 1 && (
            <g>
              <Kid t={t} id="run" x={mix(180, 2150, run)} y={1290 - Math.abs(Math.sin(t * 10)) * 18} gh={860} mood="worry" lx={0.5} />
              <g transform={`translate(${mix(180, 2150, run) - 40} ${690 - Math.abs(Math.sin(t * 10)) * 18}) rotate(${Math.sin(t * 10) * 6})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
                {[-46, -18, 12, 42].map((g) => (
                  <path key={g} d="M0 0Q-34 -70 0 -132Q34 -70 0 0Z" fill="#6fb05a" transform={`rotate(${g})`} />
                ))}
                <path d="M-46 0H46L34 78H-34Z" fill="#f3705a" />
              </g>
            </g>
          )}
          <Coat t={t} x={1440} y={1140} s={1.16} tag top={-13 - 3 * sn(t, 1.6)} a={-3} mood={t > shut ? 'worry' : 'sly'} peek={t > shut ? 'worry' : 'happy2'} lx={-0.9} ly={0.5} />
          <Kid t={t} id="place" x={CX - 6 - ax} y={ly - 74 - ay} gh={gh} mood="calm" lx={0.2} ly={0.6} />
        </Behind>
        <Candle t={t} x={CX} y={CY} s={s} flame={Math.max(0.01, 126 * f)} mood={t > very + 0.9 ? 'worry' : 'happy2'} lx={t > very + 0.9 ? 0 : 0.9} ly={-0.8}>
          <Smoke t={t} a={can + 0.3} x={0} y={-100} s={0.72} life={1.6} />
        </Candle>
        <Lid x={CX} y={ly} s={s} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s9" shots={[{a: 0, C: a}, {a: one + 0.25, C: b, at: [1500, 640], c: '#ffe46a'}]} />
    </g>
  );
};

/** the clock in the yard, on its post */
const PostClock: React.FC<{t: number; m: number; hit?: number}> = ({t, m, hit}) => (
  <g>
    <ellipse cx={405} cy={905} rx={56} ry={9} fill="#23364d" opacity=".25" />
    <rect x={395} y={540} width={20} height={364} rx={6} fill="url(#navy)" stroke={INK} strokeWidth={4} />
    <rect x={372} y={884} width={66} height={22} rx={8} fill="url(#navy)" stroke={INK} strokeWidth={4} />
    <Clock t={t} x={405} y={480} r={78} m={m} hit={hit} />
  </g>
);
/** the steel door of the test house: 0 = shut (as painted), 1 = open. Children are in the doorway */
const Door: React.FC<{open: number; children?: any}> = ({open, children}) =>
  open <= 0 ? null : (
    <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <rect x={1489} y={546} width={194} height={348} fill="#33475c" />
      <rect x={1505} y={562} width={162} height={332} fill="#47617a" stroke="none" />
      <g stroke="none">{children}</g>
      <path d={`M1683 546V894L${mix(1489, 1722, open)} ${894 + 26 * Math.sin(open * 3)}V${546 - 8 * open}Z`} fill="url(#steel)" />
    </g>
  );
const Bolts: React.FC<{t: number; a: number; b?: number}> = ({t, a, b = 1e9}) => (
  <g stroke={INK} strokeWidth={4}>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const p = popIn(t, a + i * 0.09, 0.2) * (1 - pr(t, b + i * 0.07, b + 0.15 + i * 0.07));
      return p > 0 ? (
        <g key={i} transform={`translate(${i % 2 ? 1684 : 1488} ${600 + Math.floor(i / 2) * 118}) scale(${p})`}>
          <rect x={-30} y={-13} width={60} height={26} rx={8} fill="url(#brass)" />
          <circle r={7} fill={INK} stroke="none" />
        </g>
      ) : null;
    })}
  </g>
);
/** the second wall, far from the test house: everybody stands behind it */
const FarWall: React.FC<{children: any}> = ({children}) => (
  <g>
    <Behind y={905} id="fwall">
      {children}
    </Behind>
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <rect x={-120} y={884} width={860} height={230} fill="#dcd8d0" />
      <rect x={-140} y={862} width={900} height={40} rx={8} fill="#f3f0ea" />
      <path d="M60 902V980M300 902V980M540 902V980M-120 980H740M180 980V1100M420 980V1100M660 980V1100" fill="none" strokeWidth={3} opacity=".45" />
    </g>
  </g>
);

/* 10  Ten minutes to five. Standing together is not enough: they must join. That is a job for experts, behind a thick wall, so never try it. One spark. Bang. */
const S10: React.FC<T> = ({t}) => {
  const five = wd(10, 'five'),
    stand = wd(10, 'Standing'),
    join = wd(10, 'join'),
    that = wd(10, 'That'),
    exp = wd(10, 'experts'),
    beh = wd(10, 'behind'),
    thick = wd(10, 'thick'),
    never = wd(10, 'never'),
    one = wd(10, 'One'),
    spark = wd(10, 'spark'),
    bang = wd(10, 'Bang') + 0.05;
  const a = () => {
    const v = fly(t, [[104.9, 560, 520, 1.5], [five, 600, 520, 1.45], [stand, 860, 640, 1.2], [join, 900, 640, 1.38], [that, 900, 640, 1.4]]);
    const hug = pr(t, join - 0.25, join + 0.15, back),
      hit = t > five ? Math.exp(-(t - five) * 2.6) * Math.sin((t - five) * 34) : 0,
      sq = Math.sin(t * 30) * 2 * during(t, join, that + 0.3);
    return (
      <Set id="yard" v={v}>
        <PostClock t={t} m={50} hit={hit} />
        <ellipse cx={930} cy={1022} rx={190} ry={18} fill="#23364d" opacity=".22" />
        <Coat t={t} x={930} y={1016} s={1.05} tag top={sq} low={-sq} mood={hug > 0.5 ? 'sour' : 'happy2'} peek={hug > 0.5 ? 'worry' : 'happy2'} lx={t < stand ? -0.9 : 0} L={hug > 0 ? {x: mix(-150, 60, hug), y: mix(-290, -330, hug), k: 'fist'} : undefined} R={hug > 0 ? {x: mix(150, -60, hug), y: mix(-290, -300, hug), k: 'fist'} : undefined} />
        <Cross t={t} a={join + 0.35} b={that + 0.4} x={1180} y={430} s={56} />
      </Set>
    );
  };
  const b = () => {
    const boom = t > bang;
    const v = knock(fly(t, [[that - 0.2, 1080, 600, 1.12], [exp, 1180, 610, 1.14], [thick, 1240, 580, 1.2], [never, 960, 560, 1.03], [one - 0.1, 1000, 570, 1.05], [spark, 1480, 700, 1.9], [bang - 0.02, 1490, 700, 2], [bang + 0.12, 960, 540, 1.03], [LE(10) + 1, 960, 540, 1.06]]), t, bang, 46, 0.9);
    const go = pr(t, that - 0.1, beh - 0.35, line),
      op = pr(t, that + 0.1, that + 0.6) * (1 - pr(t, beh - 0.2, beh + 0.2, ei));
    const s = mix(0.86, 0.5, go),
      jump = boom ? Math.abs(Math.sin(Math.min(1, (t - bang) * 1.9) * Math.PI)) * 60 : 0;
    const coat = <Coat t={t} x={mix(930, 1590, go)} y={mix(1010, 893, go)} s={s} tag walk={go < 1 ? 1 : 0} lx={0.8} />;
    return (
      <Set id="yard" v={v}>
        <PostClock t={t} m={52} />
        <g transform={boom ? `translate(${Math.sin(t * 80) * 9 * Math.exp(-(t - bang) * 4)} 0)` : undefined}>
          <Door open={op}>{go >= 0.86 && coat}</Door>
          {go < 0.86 && coat}
          <Bolts t={t} a={beh + 0.25} />
        </g>
        {t > spark - 0.02 && t < bang && <Glow x={1489} y={658} r={110} c="#9fd8ff" />}
        {t > spark - 0.02 && t < bang && <path transform={`translate(1489 658) rotate(${t * 90}) scale(${30 + 8 * sn(t, 0.12)})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#2f8fff" />}
        <Burst t={t} a={bang} x={1590} y={690} r={620} d={0.9} />
        {boom && (
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <Cloudlet key={i} t={t} x={mix(1590, 1250 + i * 170, pr(t, bang, bang + 1.2, eo))} y={mix(700, 520 + (i % 2) * 150, pr(t, bang, bang + 1.2, eo))} w={90 + 170 * pr(t, bang, bang + 1, eo)} h={60 + 120 * pr(t, bang, bang + 1, eo)} seed={i} />
            ))}
            <Hat x={1400 - (t - bang) * 60} y={330 - 560 * pr(t, bang, bang + 1.1, eo)} s={0.9} a={(t - bang) * 400} />
          </g>
        )}
        <FarWall>
          <Kid t={t} id="sip" x={250} y={1260} gh={720} flip mood="calm" lx={0.5} />
          {boom ? <Kid t={t} id="startle" x={540} y={1250 - jump} gh={720} mood="shock" lx={0.7} /> : <Kid t={t} id="write" x={540} y={1270} gh={720} mood={t > one ? 'worry' : 'calm'} lx={0.5} ly={-0.3} />}
        </FarWall>
        <Inset t={t} a={thick - 0.15} b={never + 0.1} x={1180} y={290} r={165} id="s10i" bg="#d9ecf5">
          <circle r={112} fill="#5f7a92" stroke="#c9c5bd" strokeWidth={74} />
          <circle r={149} fill="none" stroke={INK} strokeWidth={5} />
          <circle r={75} fill="none" stroke={INK} strokeWidth={5} />
          <g strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M-143 0H-81M-130 -12L-143 0L-130 12M-94 -12L-81 0L-94 12M143 0H81M130 -12L143 0L130 12M94 -12L81 0L94 12" stroke="#d62f2f" strokeWidth={8} />
          </g>
          <g>
            <circle r={42} fill="url(#cCoat2)" stroke={INK} strokeWidth={4} />
            <circle r={22} fill="url(#cCoat)" stroke={INK} strokeWidth={4} />
          </g>
        </Inset>
        <Label t={t} a={exp - 0.05} b={thick - 0.2} x={1010} y={235} c="#27426c" s={70}>
          ONLY FOR EXPERTS
        </Label>
        <Label t={t} a={never - 0.05} b={one} x={900} y={280} c="#d62f2f" s={92}>
          NEVER TRY IT
        </Label>
      </Set>
    );
  };
  const fl = t > bang ? Math.max(0, 1 - (t - bang) / 0.55) : 0;
  return (
    <g>
      <Paint />
      <Shots t={t} id="s10" shots={[{a: 0, C: a}, {a: that - 0.15, C: b, at: [960, 620], c: '#fff'}]} />
      {fl > 0 && <rect width={1920} height={1080} fill="#fffdf2" opacity={fl * 0.92} />}
    </g>
  );
};

/** the atoms of one batch, wherever the counting in cast.tsx says they are */
const Atoms: React.FC<{t: number; brk: number; join: number; x: number; y: number; S: number; mood?: Mood; lx?: number}> = ({t, brk, join, x, y, S, mood = 'happy2', lx = 0}) => {
  const q = react(brk, join, x, y, S, t);
  if (join >= 1) return <g>{q.o.map(([a, b], i) => <WaterMol key={i} t={t} x={a} y={b} R={q.R} mood={mood} small="happy2" lx={lx} seed={i * 3} grip />)}</g>;
  const hold = 1 - pr(brk, 0, 0.12, line);
  return (
    <g>
      {q.h.map(([a, b], i) => (
        <Atom key={'h' + i} t={t} el="H" x={a} y={b} r={q.r} mood={mood} lx={brk > 0.6 && join <= 0 ? sn(t, 1.1, i * 0.23) : lx} seed={i} />
      ))}
      {q.o.map(([a, b], i) => (
        <Atom key={'o' + i} t={t} el="O" x={a} y={b} r={q.R} mood={mood} lx={brk > 0.6 && join <= 0 ? sn(t, 1.4, i * 0.4) : lx} seed={i + 5} />
      ))}
      {hold > 0 && (
        <g opacity={hold}>
          {[0, 2].map((i) => (
            <Grip key={i} x={(q.h[i][0] + q.h[i + 1][0]) / 2} y={q.h[i][1] + q.r * 0.5} r={q.r} a={0} c="#fff" />
          ))}
          <Grip x={(q.o[0][0] + q.o[1][0]) / 2} y={q.o[0][1] + q.R * 0.5} r={q.R} a={0} c="#ff9a86" />
        </g>
      )}
    </g>
  );
};

/* 11  Now slowly. The old pairs break up, and the atoms look for new partners. Each oxygen atom takes two hydrogen atoms. Not one, not three. Two. */
const S11: React.FC<T> = ({t}) => {
  const slow = wd(11, 'slowly'),
    old = wd(11, 'old'),
    brk = wd(11, 'break'),
    look = wd(11, 'look'),
    each = wd(11, 'Each'),
    takes = wd(11, 'takes'),
    atoms = wd(11, 'atoms', 2),
    one = wd(11, 'one'),
    three = wd(11, 'three'),
    two = wd(11, 'Two', 2);
  const v = fly(t, [[116.2, 960, 560, 1.5], [old, 960, 580, 1.12], [brk, 960, 580, 1.18], [look, 960, 560, 1.1], [each, 960, 560, 1.12], [takes + 0.6, 960, 570, 1.26], [one, 960, 580, 1.16], [three, 960, 600, 1.16], [two, 960, 570, 1.22], [LE(11) + 0.8, 960, 570, 1.3]]);
  const b = pr(t, brk - 0.1, brk + 0.9),
    j = pr(t, takes - 0.15, atoms, eio);
  // the third white pair: waits, asks, and stays a pair
  const ask = during(t, one + 0.1, three + 0.75, 0.55),
    no = during(t, three - 0.1, two + 0.1, 0.15);
  const done = j >= 1,
    X = 960,
    Y = 580,
    S = 215;
  return (
    <g>
      <Paint />
      <Set id="ballroom" v={v}>
        <Glow x={960} y={560} r={720} c="#fff6d8" o={0.7} />
        <ellipse cx={960} cy={975} rx={640} ry={34} fill="#4a4030" opacity=".12" />
        <g transform={done ? `rotate(${sn(t, 4) * 1.2} 960 580)` : undefined}>
          <Atoms t={t} brk={b} join={j} x={X} y={Y} S={S} mood={t < old ? 'calm' : t < brk + 0.3 ? 'worry' : t > takes + 0.4 ? 'happy2' : 'shock'} lx={no > 0 ? Math.sin(t * 13) * 0.9 : 0} />
        </g>
        <Pair t={t} el="H" x={mix(960 + sn(t, 5) * 40, 960, ask)} y={mix(900, 800, ask) + sn(t, 2) * 8} r={46} a={sn(t, 1.5) * 9} mood={no > 0.3 ? 'worry' : 'happy2'} ly={-0.6} seed={8} />
        {t > takes + 0.3 && <Sparks t={t} n={t < one ? 8 : 0} x={480} y={330} w={960} h={420} r={26} />}
        <Pop t={t} a={two - 0.04} x={670} y={250} s={150} c={GOLD}>
          2
        </Pop>
        <Pop t={t} a={two + 0.08} x={1250} y={250} s={150} c={GOLD}>
          2
        </Pop>
        <Pop t={t} a={old - 0.1} b={brk + 0.35} x={960} y={250} s={70}>
          old pairs
        </Pop>
      </Set>
      <Motes t={t * 0.3} n={24} c="#fff3c4" o={0.8} />
      {t < slow + 0.6 && <rect width={1920} height={1080} fill="#fffdf2" opacity={1 - pr(t, L(11) - 0.3, slow + 0.5, line)} />}
    </g>
  );
};

/* 12  It is the same in every molecule of water, from the sea to your soup: two to one. Any extra hydrogen stays outside. A mixture takes any recipe, but water has only one. */
const S12: React.FC<T> = ({t}) => {
  const every = wd(12, 'every'),
    sea = wd(12, 'sea'),
    soup = wd(12, 'soup'),
    two = wd(12, 'two'),
    any = wd(12, 'Any'),
    out = wd(12, 'outside'),
    a2 = wd(12, 'A'),
    rec = wd(12, 'recipe'),
    but = wd(12, 'but');
  const a = () => {
    const v = fly(t, [[126.7, 960, 640, 1.3], [every, 960, 560, 1.06], [sea - 0.5, 960, 470, 1.12], [sea + 0.1, 960, 260, 1.7]]);
    return (
      <Set id="ballroom" v={v}>
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            {[...Array(9 - r)].map((_, i) => {
              const s = 30 + r * 17,
                sp = 180 + r * 48,
                x = ((((i * sp + t * (r % 2 ? 60 : -60)) % (sp * (9 - r))) + sp * (9 - r)) % (sp * (9 - r))) + 960 - (sp * (9 - r)) / 2 + sp / 2;
              return <WaterMol key={i} t={t} x={x} y={330 + r * 165 - Math.abs(Math.sin(t * 5 + r)) * 26} R={s} a={Math.sin(t * 5 + r) * 13} mood="happy2" seed={i + r * 7} />;
            })}
          </g>
        ))}
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[sea - 0.3, 960, 420, 1.25], [soup, 960, 560, 1.05]]);
    return (
      <Set id="waterworld" v={v}>
        <Molecules t={t} n={30} x={40} y={150} w={1840} h={820} R={40} v={1.6} />
        <Shimmer t={t} y0={20} y1={260} c="#ffffff" />
      </Set>
    );
  };
  const c = () => {
    const v = fly(t, [[soup - 0.3, 960, 640, 1.35], [any, 960, 600, 1.2]]);
    return (
      <Set id="canteen" v={v}>
        {[0, 1, 2].map((i) => (
          <Cloudlet key={i} t={t} x={900 + i * 100 + sn(t, 3, i * 0.3) * 20} y={680 - ((t * 50 + i * 70) % 210)} w={110} h={70} seed={i} o={0.6 * Math.sin((((t * 50 + i * 70) % 210) / 210) * 3.14)} />
        ))}
        <Bowl x={1000} y={1050} s={1.05}>
          <ellipse cy={-146} rx={210} ry={42} fill="#f0903a" />
          <ellipse cy={-142} rx={190} ry={34} fill="#f7a954" stroke="none" />
          {[...Array(9)].map((_, i) => (
            <rect key={i} x={-9} y={-5} width={20} height={9} rx={4} fill={i % 3 ? '#5fa648' : '#fff2c8'} stroke="none" transform={`translate(${Math.cos(i * 2.4 + t * 0.2) * (60 + i * 12)} ${-142 + Math.sin(i * 2.4 + t * 0.2) * 22}) rotate(${i * 50})`} />
          ))}
        </Bowl>
        <g>
          <path d="M1000 880L700 610" stroke="#fff" strokeWidth={8} opacity={pr(t, soup, soup + 0.3)} strokeDasharray="4 18" strokeLinecap="round" />
          <Inset t={t} a={soup - 0.05} x={640} y={480} r={215} id="s12i" bg="#8ee0f0">
            <WaterMol t={t} x={0} y={24} R={96} mood="calm" a={sn(t, 2) * 6} seed={2} />
          </Inset>
        </g>
        <g transform={`translate(1240 430) scale(${popIn(t, two - 0.05)})`}>
          <Card t={t} x={0} y={0} s={2.1} />
        </g>
      </Set>
    );
  };
  const d = () => {
    const v = fly(t, [[any - 0.3, 1100, 600, 1.12], [out - 0.3, 1300, 620, 1.35], [a2, 1340, 620, 1.45]]);
    const press = pr(t, out - 0.4, out, back);
    return (
      <Set id="ballroom" v={v}>
        <Molecules t={t} n={9} x={150} y={300} w={820} h={600} R={56} v={1.4} mood="happy2" />
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <rect x={1200} y={300} width={460} height={650} fill="#efe9dc" />
          <rect x={1236} y={336} width={388} height={598} fill="#bfe6f8" />
          <path d="M1238 800Q1330 740 1430 790T1622 770V932H1238Z" fill="#a9d98a" strokeWidth={3} />
        </g>
        <clipPath id="pane">
          <rect x={1238} y={338} width={384} height={594} />
        </clipPath>
        <g clipPath="url(#pane)">
          <Pair t={t} el="H" x={mix(1500, 1430, press)} y={650 + Math.sin(t * 4) * 12} r={74 + press * 6} a={Math.sin(t * 2.5) * 7} mood={t > out + 0.3 ? 'worry' : 'happy2'} lx={-0.9} seed={3} />
        </g>
        <rect x={1236} y={336} width={388} height={598} fill="#fff" opacity=".18" />
        <path d="M1270 560L1450 360M1270 640L1520 360" stroke="#fff" strokeWidth={16} opacity=".7" strokeLinecap="round" />
        <path d="M1430 336V400M1430 860V934" stroke={INK} strokeWidth={5} />
        <Label t={t} a={wd(12, 'extra') - 0.05} b={a2 + 1} x={1430} y={440} c="#5b4bb0" s={56}>
          EXTRA
        </Label>
      </Set>
    );
  };
  const e = () => {
    const v = fly(t, [[a2 - 0.3, 1000, 700, 1.35], [but, 1000, 690, 1.5]]);
    return (
      <Set id="canteen" v={v}>
        <Bowl x={1000} y={1060} s={1.15}>
          <Bhel fill={1} turn={1} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const at0 = a2 + 0.1 + i * 0.2,
              p = pr(t, at0, at0 + 0.4, ei);
            return t > at0 ? <OnionRing key={i} x={-130 + ((i * 97) % 270)} y={mix(-800, -210 - (i % 3) * 14, p)} s={0.82} a={i * 17 - 40} f={0.55} /> : null;
          })}
        </Bowl>
        <Label t={t} a={rec - 0.4} b={99999} x={1000} y={500} c="#8a4b08" s={64}>
          ANY RECIPE
        </Label>
      </Set>
    );
  };
  const f = () => {
    const v = fly(t, [[but - 0.3, 960, 580, 1.2], [LE(12) + 0.7, 960, 580, 1.36]]);
    return (
      <Set id="waterworld" v={v}>
        <Molecules t={t} n={14} x={40} y={90} w={1840} h={860} R={34} o={0.7} />
        <WaterMol t={t} x={760} y={600} R={150} mood="calm" lx={0.7} a={sn(t, 3) * 3} small="happy2" />
        <g transform={`translate(1290 600) scale(${popIn(t, wd(12, 'only') - 0.1)})`}>
          <Card t={t} x={0} y={0} s={2} />
        </g>
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s12"
        shots={[
          {a: 0, C: a},
          {a: sea - 0.1, C: b, at: [960, 300], c: '#dff6ff'},
          {a: soup - 0.25, C: c, at: [1000, 800], c: '#ffd9a0'},
          {a: any - 0.12, C: d, at: [960, 540], c: '#fff'},
          {a: a2 - 0.12, C: e, at: [1000, 700], c: '#ffe46a'},
          {a: but - 0.1, C: f, at: [960, 560], c: '#9be3f2'},
        ]}
      />
    </g>
  );
};

/* 13  The door opens, and out comes one new thing. A compound: elements joined in a fixed ratio, with new properties. It does not burn, or help things burn. It drips. */
const S13: React.FC<T> = ({t}) => {
  const opens = wd(13, 'opens'),
    out = wd(13, 'out'),
    one = wd(13, 'one'),
    thing = wd(13, 'thing'),
    comp = wd(13, 'compound'),
    ratio = wd(13, 'ratio'),
    newp = wd(13, 'new', 2),
    does = wd(13, 'It'),
    burn = wd(13, 'burn'),
    help = wd(13, 'help'),
    it2 = wd(13, 'It', 2),
    drips = wd(13, 'drips');
  const a = () => {
    const v = fly(t, [[139.8, 1560, 700, 1.9], [opens, 1560, 700, 1.85], [out, 1300, 650, 1.35], [thing, 1100, 640, 1.2], [comp, 1000, 620, 1.14], [ratio, 1000, 620, 1.18], [does, 1000, 620, 1.22]]);
    const op = pr(t, opens - 0.1, opens + 0.5, eio),
      go = pr(t, one - 0.1, comp + 0.1, eio),
      fly1 = pr(t, out - 0.4, one + 0.2, eo),
      s = mix(0.88, 1.75, go),
      x = mix(1586, 1010, go),
      y = mix(892, 1015, go);
    const card = popIn(t, ratio - 0.25);
    const drop = <Aqua t={t} x={x} y={y} s={s} mood={t > comp + 0.4 ? 'happy2' : 'calm'} walk={go > 0 && go < 1 ? 1 : 0} lx={go < 1 ? -0.6 : 0} L={card > 0 ? {x: -150, y: -190, k: 'fist'} : undefined} R={t > newp - 0.1 ? {x: 138, y: -190 + sn(t, 0.7) * 8, k: 'open', a: 20} : undefined} />;
    return (
      <Set id="yard" v={v}>
        <Kid t={t} id="cheer" x={360} y={1060 - Math.abs(Math.sin(t * 5)) * 36} gh={640} mood="laugh" shadow />
        <Door open={op}>{go < 0.12 && t > out && drop}</Door>
        <Bolts t={t} a={0} b={opens - 0.5} />
        {op > 0 &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const p = pr(t, opens + i * 0.12, opens + 2.6 + i * 0.2, eo);
            return p > 0 ? <Cloudlet key={i} t={t} x={1586 - p * (120 + i * 110)} y={840 + (i % 3) * 50 - p * 40} w={120 + 190 * p} h={80 + 100 * p} seed={i} o={0.9 * (1 - pr(t, thing, comp + 0.8))} /> : null;
          })}
        {fly1 > 0 && (
          <g transform={`translate(${mix(1586, 1420, fly1)} ${mix(860, 1000, fly1)}) rotate(${mix(0, 84, fly1)})`}>
            <Coat t={t} x={0} y={120} s={0.5} empty />
          </g>
        )}
        {go >= 0.12 && drop}
        {card > 0 && <Card t={t} x={x - 330} y={y - 330} s={1.45 * card} a={-5} />}
        <Label t={t} a={comp - 0.06} b={does} x={1010} y={280} c="#1f7fb0" s={88}>
          COMPOUND
        </Label>
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[does - 0.3, 960, 560, 1.03], [it2, 940, 570, 1.12]]);
    return (
      <Set id="yard" v={v} blur>
        <Lantern t={t} x={620} y={1060} s={1.75} flame={124} mood={t > help ? 'worry' : 'happy2'} lx={0.8} />
        <Aqua t={t} x={1240} y={1050} s={2.1} mood={t > help ? 'happy2' : 'calm'} lx={-0.8} L={{x: -160, y: -196, k: 'open', a: -30}} R={{x: 160, y: t > help ? -190 : -120, k: 'open', a: 30}} />
        <Label t={t} a={burn - 0.4} b={help - 0.25} x={1240} y={210} c="#1f7fb0" s={66}>
          DOES NOT BURN
        </Label>
        <Label t={t} a={help - 0.2} b={it2 + 1} x={1240} y={210} c="#1f7fb0" s={66}>
          DOES NOT HELP
        </Label>
      </Set>
    );
  };
  const c = () => {
    const v = fly(t, [[it2 - 0.3, 860, 640, 1.24], [LE(13) + 0.8, 800, 760, 1.5]]);
    const p = pr(t, drips - 0.35, drips + 0.12, ei),
      hit = drips + 0.12;
    return (
      <Set id="yard" v={v}>
        {t > hit ? <Kid t={t} id="startle" x={600} y={1010 - Math.abs(Math.sin(Math.min(1, (t - hit) * 2) * Math.PI)) * 50} gh={620} mood="shock" lx={0.4} ly={0.9} shadow /> : <Kid t={t} id="write" x={600} y={1010} gh={620} mood="happy2" lx={0.7} ly={-0.3} shadow />}
        <Aqua t={t} x={1040} y={1020} s={1.55} mood={t > hit ? 'worry' : 'happy2'} lx={-0.7} ly={t > hit ? 0.8 : 0} L={{x: -200, y: -170, k: 'open', a: -30}} />
        {p > 0 && p < 1 && <path transform={`translate(712 ${mix(790, 990, p)}) scale(1.5)`} d="M0 -22C8 -8 12 -2 12 5A12 12 0 0 1 -12 5C-12 -2 -8 -8 0 -22Z" fill="url(#wDrop)" stroke={INK} strokeWidth={2.5} />}
        <Poof t={t} a={hit} x={700} y={1000} r={90} c="#8fdcf0" n={9} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s13" shots={[{a: 0, C: a}, {a: does - 0.12, C: b, at: [1000, 600], c: '#8fdcf0'}, {a: it2 - 0.12, C: c, at: [1200, 600], c: '#fff'}]} />
    </g>
  );
};

/** grey ash on a white dish. Nothing black in it: it has burned completely */
const Ash: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cy={6} rx={120} ry={14} fill="#23364d" opacity=".2" stroke="none" />
    <path d="M-150 -34Q-120 6 -60 6H60Q120 6 150 -34Z" fill="url(#bowl)" />
    <ellipse cy={-34} rx={150} ry={20} fill="#f4f7f9" />
    <path d="M-104 -34Q-70 -84 -26 -88Q6 -106 40 -84Q84 -74 104 -34Q0 -14 -104 -34Z" fill="url(#ashy)" />
    {[...Array(12)].map((_, i) => (
      <ellipse key={i} cx={-70 + rnd(i) * 140} cy={-62 + rnd(i * 3) * 30} rx={9} ry={5} fill="#f3efe9" stroke="none" transform={`rotate(${rnd(i * 5) * 40 - 20} 0 -50)`} />
    ))}
  </g>
);
/** a drawn arrow that points down */
const Down: React.FC<{t: number; a: number; x: number; y: number; l: number}> = ({t, a, x, y, l}) => {
  const p = pr(t, a, a + 0.45);
  return p > 0 ? (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      {[[INK, 24], ['#fff', 13]].map(([c, w]) => (
        <path key={c} d={`M${x} ${y}V${y + l * p}M${x - 24} ${y + l * p - 26}L${x} ${y + l * p}L${x + 24} ${y + l * p - 26}`} stroke={c as string} strokeWidth={w} />
      ))}
    </g>
  ) : null;
};

/* 14  So where did the burning go? That bang was it. Water is what is left when hydrogen has burned. Like ash, it cannot burn again. */
const S14: React.FC<T> = ({t}) => {
  const bang = wd(14, 'bang'),
    water = wd(14, 'Water'),
    left = wd(14, 'left'),
    burned = wd(14, 'burned'),
    like = wd(14, 'Like'),
    ash = wd(14, 'ash'),
    cannot = wd(14, 'cannot'),
    again = wd(14, 'again');
  const a = () => {
    const v = knock(fly(t, [[152.1, 960, 560, 1.05], [bang, 960, 580, 1.2], [water, 960, 560, 1.1]]), t, bang, 22, 0.5);
    const gas = t > bang + 0.08 && t < bang + 0.62;
    return (
      <Set id="yard" v={v} blur>
        {gas ? (
          <g>
            <Hydro t={t} x={700} y={520} s={1.4} mood="laugh" lx={0.8} />
            <Oxy t={t} x={1230} y={620} s={1.4} mood="laugh" lx={-0.8} />
          </g>
        ) : (
          <Aqua t={t} x={960} y={1010} s={2.05} mood={t < bang ? 'calm' : 'happy2'} lx={t < bang ? sn(t, 1.5) : 0} ly={t < bang - 1 ? 0.7 : 0} L={{x: -165, y: -170, k: 'open', a: -30}} R={{x: 165, y: -170, k: 'open', a: 30}} />
        )}
        <Pop t={t} a={wd(14, 'where')} b={bang - 0.15} x={1400} y={370} s={230} c={GOLD}>
          ?
        </Pop>
        <Burst t={t} a={bang} x={960} y={620} r={760} d={0.4} />
        <Burst t={t} a={bang + 0.5} x={960} y={620} r={760} d={0.5} />
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[water - 0.2, 1160, 600, 1.12], [burned, 1200, 600, 1.2], [like - 0.1, 1180, 600, 1.18], [ash + 0.4, 960, 600, 1.05], [LE(14) + 0.7, 960, 620, 1.12]]);
    const cx = mix(2300, 940, pr(t, cannot - 0.5, cannot + 0.25, eo)),
      nap = t > again;
    return (
      <Set id="canteen" v={v}>
        <Inset t={t} a={left - 0.45} x={1390} y={330} r={185} id="s14a" bg="#ffe9c0">
          <Flame t={t} x={0} y={190} h={400} w={330} glow={0.4} mood="calm" />
          <circle r={185} fill="#fff3d0" opacity=".25" />
          <Hydro t={t} x={0} y={30} s={0.95} mood="shock" string={0} />
        </Inset>
        <Down t={t} a={burned - 0.1} x={1390} y={550} l={150} />
        <Glass t={t} x={1390} y={1044} s={1.75} />
        <Inset t={t} a={like - 0.05} x={480} y={330} r={185} id="s14b" bg="#ffe9c0">
          <Logs t={t} x={0} y={140} s={0.62} />
          <Flame t={t} x={0} y={98} h={215} mood="laugh" glow={0.5} />
        </Inset>
        <Down t={t} a={ash - 0.05} x={480} y={550} l={230} />
        <g transform={`translate(480 1040) scale(${popIn(t, ash - 0.1)})`}>
          <Ash x={0} y={0} s={1.45} />
        </g>
        <Candle t={t} x={cx} y={1050} s={1.15} flame={nap ? 104 : 124} mood={nap ? 'calm' : 'worry'} lx={kf(t, [[cannot, 0.9], [cannot + 0.35, -0.9]])} ly={0.2} shut={pr(t, again + 0.1, again + 0.4)} />
        <Cross t={t} a={again + 0.02} x={1590} y={800} s={52} />
        <Cross t={t} a={again + 0.12} x={740} y={930} s={52} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s14" shots={[{a: 0, C: a}, {a: water + 0.15, C: b, at: [1390, 700], c: '#9be3f2'}]} />
    </g>
  );
};

/* 15  Two minutes to five. The last test is a wood fire in the yard. The fire looks up, delighted. It knows the family. */
const S15: React.FC<T> = ({t}) => {
  const five = wd(15, 'five'),
    wood = wd(15, 'wood'),
    the = wd(15, 'The', 3),
    up = wd(15, 'up'),
    del = wd(15, 'delighted'),
    it = wd(15, 'It'),
    fam = wd(15, 'family');
  const a = () => {
    const v = fly(t, [[161.8, 560, 520, 1.5], [five, 620, 540, 1.4], [five + 0.9, 900, 600, 1.08], [wood, 1040, 620, 1.12], [the, 1160, 640, 1.3]]);
    const hit = t > five ? Math.exp(-(t - five) * 2.6) * Math.sin((t - five) * 34) : 0,
      run = pr(t, five - 0.2, wood + 0.2, line);
    return (
      <Set id="yard" v={v}>
        <PostClock t={t} m={58} hit={hit} />
        <path d={`M760 1100L${mix(760, 905, pr(t, five + 0.5, wood))} ${mix(1100, 862, pr(t, five + 0.5, wood))}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity=".9" />
        <Kid t={t} id="run" flip x={mix(860, 90, run)} y={1010 - Math.abs(Math.sin(t * 10)) * 20} gh={600} mood="worry" shadow />
        <Logs t={t} x={1330} y={990} s={1.1} />
        <Flame t={t} x={1330} y={905} h={mix(250, 420, pr(t, wood - 0.2, wood + 0.4, back))} mood="sly" lx={-0.8} />
        <Sparks t={t} n={5} x={1230} y={420} w={200} h={300} c="#ffb52e" r={13} />
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[the - 0.3, 960, 600, 1.05], [up, 980, 600, 1.12], [del + 0.3, 1040, 580, 1.24], [fam, 1120, 560, 1.4], [LE(15) + 0.6, 1120, 560, 1.44]]);
    const arms = popIn(t, del - 0.15),
      ph = popIn(t, it - 0.05),
      sh = pr(t, fam, fam + 0.35) * 46;
    return (
      <Set id="yard" v={v}>
        <Aqua t={t} x={470} y={1050} s={1.55} mood="calm" lx={0.9} />
        <Logs t={t} x={1290} y={985} s={1.25} />
        <Flame t={t} x={1290 + sh} y={890} h={460} mood={t > del - 0.1 ? 'laugh' : 'calm'} lx={t > the + 0.1 ? -0.9 : 0.4} ly={t > up ? -0.1 : 0.7} L={ph > 0 ? {x: -250, y: -330, k: 'fist'} : arms > 0 ? {x: -160 - 80 * arms, y: -100 - 200 * arms + sn(t, 0.6) * 12, k: 'open', a: -20} : undefined} R={arms > 0 ? {x: 160 + 80 * arms, y: -100 - 200 * arms + sn(t, 0.6, 0.4) * 12, k: 'open', a: 20} : undefined} />
        {ph > 0 && <Photo t={t} x={980 + sh} y={480} s={1.25 * ph} a={-7 + sn(t, 2) * 2} />}
        {t > del && t < it && <Heart x={870} y={420 - (t - del) * 60} s={0.9} />}
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s15" shots={[{a: 0, C: a}, {a: the - 0.12, C: b, at: [1290, 700], c: '#ffc65a'}]} />
    </g>
  );
};

/** the wood of emberland with its glowing cracks: cool 0 = red hot, 1 = pale and cold */
const CRACKS = [
  'M100 397L150 398L225 408L330 438L390 465L450 488L540 508L632 535L540 520L440 500L370 482L300 460L240 436L180 412Z',
  'M1225 764L1350 725L1440 700L1500 660L1582 604L1592 611L1720 572L1830 545L1970 520V542L1830 577L1740 612L1680 641L1590 667L1500 694L1420 717L1330 742Z',
  'M215 898L300 923L430 945L500 973L584 1010L480 984L420 964L320 951L250 933Z',
  'M1822 920L1740 943L1680 968L1600 1006L1512 1046L1605 1016L1650 994L1705 965L1760 948Z',
];
const Embers: React.FC<{t: number; v: View; cool: (i: number) => number; all: number; children?: any}> = ({t, v, cool, all, children}) => (
  <Set id="emberland" v={v}>
    <rect x={-96} y={-54} width={2112} height={1188} fill="#e4e6e8" opacity={all * 0.42} />
    <g strokeLinejoin="round">
      {CRACKS.map((d, i) => (
        <g key={i}>
          <path d={d} fill="#ff7a2a" stroke="#ff7a2a" strokeWidth={70 + 10 * sn(t, 1.1, i * 0.2)} opacity={0.22 * (1 - cool(i))} />
          <path d={d} fill="#ff6a1c" stroke="#ff5a1c" strokeWidth={14} opacity={0.9 * (1 - cool(i))} />
          <path d={d} fill="#ffe07a" stroke="#ffd45e" strokeWidth={2} opacity={1 - cool(i)} />
          <path d={d} fill="#d3ccc3" stroke="#8a7a6b" strokeWidth={4} opacity={cool(i)} />
        </g>
      ))}
    </g>
    {children}
  </Set>
);

/* 16  But water does not feed it. Water takes the heat and turns into steam, so the wood cools down. The steam also pushes away some air. The fire shrinks. */
const S16: React.FC<T> = ({t}) => {
  const water = wd(16, 'water'),
    not = wd(16, 'not'),
    w2 = wd(16, 'Water', 2),
    heat = wd(16, 'heat'),
    steam = wd(16, 'steam'),
    cools = wd(16, 'cools'),
    the = wd(16, 'The', 3),
    push = wd(16, 'pushes'),
    the2 = wd(16, 'The', 4),
    shr = wd(16, 'shrinks');
  const a = () => {
    const v = fly(t, [[170.6, 960, 600, 1.12], [water, 1020, 610, 1.18], [w2, 1130, 660, 1.42]]);
    const go = pr(t, L(16) - 0.2, not, eio),
      sit = pr(t, not - 0.05, not + 0.3, back);
    return (
      <Set id="yard" v={v}>
        <Logs t={t} x={1290} y={985} s={1.25} />
        <Flame t={t} x={1370} y={890} h={430} mood={t > not + 0.2 ? 'worry' : t > not - 0.3 ? 'shock' : 'happy2'} lx={-0.9} />
        <Aqua t={t} x={mix(470, 1140, go)} y={mix(1050, 1000, go) - Math.sin(go * Math.PI) * 60 - sit * 74} s={mix(1.55, 1.25, go)} mood="calm" lx={0.8} walk={go > 0 && go < 1 ? 1 : 0} shadow={go < 0.9} />
        {sit > 0.5 && [0, 1].map((i) => <Cloudlet key={i} t={t} x={1010 - i * 50} y={900 - i * 90 - ((t * 30) % 40)} w={80 + i * 30} h={52 + i * 14} seed={i} o={0.75} />)}
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[w2 - 0.3, 960, 660, 1.25], [heat, 960, 700, 1.4], [steam, 960, 560, 1.1], [the, 960, 560, 1.03]]);
    const cool = (i: number) => pr(t, cools - 0.5 + i * 0.22, cools + 0.35 + i * 0.22);
    const up = steam - 0.75;
    return (
      <Embers t={t} v={v} cool={cool} all={pr(t, cools - 0.4, the)}>
        <path d={`M330 ${880 + sn(t, 2) * 5}Q500 780 760 800T1180 790T1590 890Q1400 960 960 958T330 ${880 + sn(t, 2) * 5}Z`} fill="#7fd7ee" opacity={0.8 * (1 - 0.6 * pr(t, steam, the))} stroke="#2b93c6" strokeWidth={5} />
        {/* heat spreads from the wood into the water: soft dots, no balls */}
        {[...Array(22)].map((_, i) => {
          const p = (t * 0.6 + rnd(i)) % 1,
            on = pr(t, heat - 0.5, heat) * (1 - pr(t, cools, cools + 0.8));
          return <Glow key={i} x={380 + rnd(i * 3) * 1160 + sn(t, 2, rnd(i)) * 12} y={mix(1010, 850, p)} r={42} c="#ff6a1c" o={on * Math.sin(p * Math.PI)} />;
        })}
        {[...Array(15)].map((_, i) => {
          const at0 = up + i * 0.13,
            p = pr(t, at0, at0 + 1.9, ei),
            jig = 3 + 9 * pr(t, heat, steam),
            n = (i * 7) % 15,
            x0 = 440 + (n % 5) * 225 + Math.floor(n / 5) * 75,
            row = 834 + Math.floor(n / 5) * 48;
          return <WaterMol key={i} t={t} x={x0 + Math.sin(t * 21 + i * 2) * jig + (x0 - 960) * 0.35 * p} y={mix(row, -190, p) + Math.cos(t * 19 + i) * jig * 0.6} R={32} a={sn(t, 3, i * 0.13) * 40 + p * 160} mood={p > 0 ? 'happy2' : 'calm'} seed={i} />;
        })}
        <Label t={t} a={steam - 0.05} b={cools - 0.2} x={960} y={230} c="#1f7fb0" s={70}>
          STEAM
        </Label>
        <Label t={t} a={cools - 0.05} b={the} x={960} y={230} c="#5f7a92" s={70}>
          COOLER
        </Label>
      </Embers>
    );
  };
  const c = () => {
    const v = fly(t, [[the - 0.3, 960, 560, 1.03], [push, 960, 540, 1.1], [the2, 960, 640, 1.25], [shr, 960, 720, 1.5], [LE(16) + 0.7, 960, 720, 1.58]]);
    const p = pr(t, push - 0.15, push + 1.1, eio),
      h = kf(t, [[the, 470], [push + 0.8, 380], [shr - 0.35, 330], [shr + 0.35, 170]]);
    return (
      <Embers t={t} v={v} cool={(i) => (i < 2 ? 1 : 0.6)} all={0.55}>
        <Flame t={t} x={960} y={900} h={h} mood={t > push ? 'worry' : 'calm'} lx={sn(t, 1.6)} ly={-0.6} L={t > shr ? {x: -64, y: -14, k: 'fist'} : undefined} R={t > shr ? {x: 64, y: -14, k: 'fist'} : undefined} />
        {/* the air: four blue pairs for one coral pair. Some of it is shoved aside */}
        {[...Array(15)].map((_, i) => {
          const [x, y] = spot(i, 15, 420, 170, 1080, 560, t, 1.4),
            side = x < 960 ? -1 : 1,
            k = i % 5 === 4 ? 0.12 : 1;
          return <Pair key={i} t={t} el={i % 5 === 0 ? 'O' : 'N'} x={x + side * p * k * 520} y={y - p * k * 60} r={27} a={i * 50 + t * 26} />;
        })}
        {[...Array(13)].map((_, i) => {
          const g = (-176 + i * 14.3) * (Math.PI / 180),
            q = pr(t, push - 0.3 + (i % 3) * 0.1, push + 1.2, eo);
          return q > 0 ? <WaterMol key={i} t={t} x={960 + Math.cos(g) * (120 + 420 * q) * (i % 2 ? 1 : 0.72)} y={800 + Math.sin(g) * (120 + 390 * q) * (i % 2 ? 1 : 0.74)} R={30} a={i * 40 + t * 30} mood="calm" seed={i} /> : null;
        })}
        <Label t={t} a={wd(16, 'air') - 0.05} b={the2} x={960} y={270} c="#2f6fae" s={62}>
          LESS AIR
        </Label>
      </Embers>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s16" shots={[{a: 0, C: a}, {a: w2 - 0.1, C: b, at: [960, 860], c: '#9be3f2'}, {a: the - 0.1, C: c, at: [960, 400], c: '#fff'}]} />
    </g>
  );
};

/* 17  It has one last idea. There is oxygen in water, so why not use that? Because it is taken. It is holding two hydrogen atoms, tightly, and it will not let go for a wood fire. */
const S17: React.FC<T> = ({t}) => {
  const idea = wd(17, 'idea'),
    ox = wd(17, 'oxygen'),
    use = wd(17, 'use'),
    bec = wd(17, 'Because'),
    taken = wd(17, 'taken'),
    two = wd(17, 'two'),
    tight = wd(17, 'tightly'),
    and = wd(17, 'and'),
    let1 = wd(17, 'let'),
    wood = wd(17, 'wood');
  const a = () => {
    const v = fly(t, [[181.7, 760, 720, 1.4], [idea, 780, 710, 1.5], [ox - 0.2, 1000, 640, 1.18], [bec, 1060, 630, 1.24]]);
    const wave = t > use - 0.4;
    return (
      <Embers t={t} v={v} cool={() => 0.75} all={0.6}>
        <WaterMol t={t} x={1380} y={560 + sn(t, 2.6) * 14} R={118} mood="calm" lx={t > ox ? -0.8 : 0.5} a={sn(t, 4) * 6} seed={2} />
        <Flame t={t} x={700} y={900} h={mix(250, 330, pr(t, idea, idea + 0.3, back))} mood={t > idea - 0.05 ? 'laugh' : 'calm'} lx={0.9} ly={-0.4} R={t > idea ? (wave ? {x: 170, y: -170 + sn(t, 0.45) * 26, k: 'open', a: 40 + sn(t, 0.45) * 20} : {x: 96, y: -330, k: 'thumb', a: 10}) : undefined} L={wave ? {x: -110, y: -120, k: 'fist'} : undefined} />
        {t > idea && t < ox && <Sparks t={t} n={7} x={560} y={470} w={280} h={180} r={26} c="#ff9a2e" />}
        <Point t={t} a={ox - 0.05} b={bec} x={1420} y={600} dx={130} dy={190} s={44}>
          {' OXYGEN '}
        </Point>
      </Embers>
    );
  };
  const b = () => {
    const v = fly(t, [[bec - 0.3, 960, 580, 1.05], [taken, 960, 560, 1.25], [two, 960, 540, 1.32], [tight, 960, 560, 1.4]]);
    const e = ears(960, 620, 190);
    return (
      <Set id="waterworld" v={v}>
        <Molecules t={t} n={12} x={40} y={100} w={1840} h={840} R={36} o={0.65} />
        <Glow x={960} y={600} r={520} c="#ffffff" o={0.55} />
        <WaterMol t={t} x={960} y={620} R={190} mood={t > taken ? 'happy2' : 'calm'} small="happy2" lx={t < taken ? 0 : sn(t, 2.4)} ly={-0.4} grip={t > taken - 0.15} seed={2} />
        {t > two - 0.05 && t < tight + 0.6 && e.map(([x, y], i) => (
          <g key={i} transform={`translate(${x + (i ? 215 : -215)} ${y - 20})`}>
            <Pop t={t} a={two - 0.05 + i * 0.22} x={0} y={0} s={120} c={GOLD}>
              {String(i + 1)}
            </Pop>
          </g>
        ))}
        <Label t={t} a={taken - 0.06} b={wd(17, 'holding') + 0.1} x={960} y={905} c="#c9452f" s={70}>
          TAKEN
        </Label>
      </Set>
    );
  };
  const c = () => {
    const v = fly(t, [[tight - 0.2, 1060, 640, 1.25], [and + 0.4, 1040, 640, 1.36], [let1, 1040, 640, 1.38]]);
    const tug = Math.sin(t * 15) * 9;
    return (
      <Embers t={t} v={v} cool={() => 0.85} all={0.7}>
        <Flame t={t} x={680 - Math.abs(tug)} y={900} h={300} w={220} a={-17 + tug * 0.4} mood="worry" lx={0.9} ly={-0.5} R={{x: 446 + tug * 0.3, y: -246, k: 'open', a: 60}} />
        <WaterMol t={t} x={1230 + tug * 0.12} y={610} R={150} mood="calm" lx={-0.8} ly={0.4} small="happy2" grip seed={2} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${520 - i * 26} ${700 + i * 50}h-46`} stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={0.3 + 0.3 * sn(t, 0.4, i * 0.3)} />
        ))}
      </Embers>
    );
  };
  const d = () => {
    const v = fly(t, [[let1 - 0.3, 1040, 660, 1.2], [LE(17) + 1, 1060, 660, 1.34]]);
    const g = pr(t, let1 + 0.2, wood + 0.15, eio),
      outT = wood + 0.18;
    return (
      <Set id="yard" v={v}>
        {t > outT + 0.05 ? <Kid t={t} id="cheer" x={620} y={1030 - Math.abs(Math.sin(t * 5.5)) * 40} gh={620} mood="laugh" shadow /> : <Kid t={t} id="write" x={620} y={1030} gh={620} mood="calm" lx={0.6} shadow />}
        <Logs t={t} x={1290} y={985} s={1.25} pale={pr(t, let1 - 0.6, wood + 0.05)} />
        <Flame t={t} x={1390} y={892} h={mix(170, 0, g)} mood="worry" lx={-0.7} />
        <Aqua t={t} x={1150} y={928} s={1.2} mood={t > outT ? 'happy2' : 'calm'} lx={0.7} shadow={false} />
        <Smoke t={t} a={outT - 0.1} x={1390} y={880} s={1} life={2.6} />
        {t < outT + 0.4 && <Photo t={t} x={1640} y={930} s={0.7} a={12} back={t > let1 + 0.2} />}
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s17" shots={[{a: 0, C: a}, {a: bec - 0.1, C: b, at: [1380, 560], c: '#9be3f2'}, {a: tight - 0.12, C: c, at: [960, 540], c: '#ffc65a'}, {a: let1 - 0.12, C: d, at: [1200, 700], c: '#fff'}]} />
    </g>
  );
};

/** a kettle. The steam that leaves the spout cannot be seen; the cloud of tiny drops begins after a clear gap */
const Kettle: React.FC<{t: number; x: number; y: number; s?: number; on: number}> = ({t, x, y, s = 1, on}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${on * Math.sin(t * 40) * 0.6})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={4} rx={150} ry={15} fill="#23364d" opacity=".2" stroke="none" />
    <path d="M-88 -196C-96 -322 96 -322 88 -196" fill="none" stroke={INK} strokeWidth={28} />
    <path d="M-88 -196C-96 -322 96 -322 88 -196" fill="none" stroke="#f3705a" strokeWidth={18} />
    <path d="M104 -60L196 -178L236 -168L216 -152L150 -20Z" fill="url(#steel)" />
    <path d="M-128 0Q-150 -186 -60 -200H60Q150 -186 128 0Z" fill="url(#steel)" />
    <path d="M-98 -30Q-106 -140 -66 -164" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />
    <ellipse cy={-200} rx={64} ry={13} fill="url(#steel)" />
    <circle cy={-220} r={14} fill="#f3705a" />
  </g>
);

/* 18  Could the gases get out again? Not like the onion. Boil water, and the steam is still water. Only a chemical change can pull them apart. */
const S18: React.FC<T> = ({t}) => {
  const could = wd(18, 'Could'),
    out = wd(18, 'out'),
    not = wd(18, 'Not'),
    onion = wd(18, 'onion'),
    boil = wd(18, 'Boil'),
    steam = wd(18, 'steam'),
    still = wd(18, 'still'),
    only = wd(18, 'Only'),
    chem = wd(18, 'chemical'),
    pull = wd(18, 'pull'),
    apart = wd(18, 'apart');
  const a = () => {
    const v = fly(t, [[195.4, 1060, 640, 1.12], [out, 1120, 680, 1.28], [not, 1020, 680, 1.2], [onion + 0.4, 900, 640, 1.3]]);
    const gh = 900,
      [ax, ay] = at('place', 0, 0, gh, 648, 408);
    // first over the glass, then over the bowl
    const X = kf(t, [[not - 0.35, 1330], [onion - 0.35, 850]]),
      Y = kf(t, [[could - 0.2, 640], [wd(18, 'gases') + 0.05, 800], [out, 800], [out + 0.45, 640], [not, 640], [onion - 0.25, 800], [onion, 800], [onion + 0.5, 600]]);
    const has = t > onion;
    return (
      <Set id="canteen" v={v}>
        <Behind y={BAR} id="s18b">
          <Kid t={t} id="place" x={X - 34 - ax} y={Y - ay} gh={gh} mood={t > out + 0.2 && t < not ? 'sly' : has ? 'happy2' : 'calm'} lx={0.3} ly={0.5} />
        </Behind>
        <Bowl x={850} y={1052} s={0.95}>
          <Bhel fill={1} turn={2} />
          {!has && <OnionRing x={0} y={-214} s={0.86} f={0.5} />}
        </Bowl>
        <Glass t={t} x={1330} y={1050} s={1.4} />
        {t > out && t < out + 1.1 && [0, 1].map((i) => <path key={i} transform={`translate(${1322 + i * 18} ${mix(690, 850, pr(t, out + 0.25 + i * 0.2, out + 0.75 + i * 0.2, ei))}) scale(${t > out + 0.25 + i * 0.2 && t < out + 0.75 + i * 0.2 ? 0.8 : 0})`} d="M0 -22C8 -8 12 -2 12 5A12 12 0 0 1 -12 5C-12 -2 -8 -8 0 -22Z" fill="url(#wDrop)" stroke={INK} strokeWidth={3} />)}
        {has && <OnionRing x={X} y={Y + 10} s={0.82} a={sn(t, 1) * 8} f={0.95} />}
        <Cross t={t} a={out + 0.35} b={not + 0.3} x={1510} y={760} s={50} />
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[boil - 0.4, 960, 580, 1.05], [steam, 960, 560, 1.06], [only, 960, 560, 1.08]]);
    const on = pr(t, boil, boil + 0.5);
    return (
      <Set id="canteen" v={v} blur>
        <Kid t={t} id="sip" x={1640} y={1420} gh={1060} mood="calm" lx={-0.6} />
        <Kettle t={t} x={640} y={1010} s={1.4} on={on} />
        {on > 0 && [0, 1, 2, 3].map((i) => {
          const p = (t * 0.45 + i / 4) % 1;
          return <Cloudlet key={i} t={t} x={1110 + p * 170} y={640 - p * 130} w={90 + 130 * p} h={60 + 90 * p} seed={i} o={on * Math.sin(p * Math.PI) * 0.95} />;
        })}
        <Inset t={t} a={wd(18, 'water') - 0.15} x={330} y={390} r={190} id="s18i" bg="#6fcfe9">
          {[...Array(12)].map((_, i) => (
            <WaterMol key={i} t={t} x={-140 + (i % 4) * 92 + (Math.floor(i / 4) % 2) * 30 + Math.sin(t * 17 + i) * 4} y={-110 + Math.floor(i / 4) * 108 + Math.cos(t * 15 + i * 2) * 4} R={33} a={i * 77} />
          ))}
        </Inset>
        <Inset t={t} a={steam - 0.1} x={930} y={300} r={185} id="s18j" bg="#e4f5fb">
          {[[-88, -66], [88, -58], [0, 92]].map(([x, y], i) => (
            <WaterMol key={i} t={t} x={x + sn(t, 1.7, i * 0.3) * 13} y={y + sn(t, 1.4, i * 0.4) * 13} R={31} a={i * 77 + t * 60} />
          ))}
        </Inset>
        <path d="M520 480Q560 620 600 740" stroke={INK} strokeWidth={6} fill="none" strokeDasharray="3 15" strokeLinecap="round" opacity={pr(t, wd(18, 'water'), wd(18, 'water') + 0.3)} />
        <path d="M940 495Q960 620 985 725" stroke={INK} strokeWidth={6} fill="none" strokeDasharray="3 15" strokeLinecap="round" opacity={pr(t, steam, steam + 0.3)} />
        <Label t={t} a={still - 0.05} b={only + 1} x={1420} y={220} c="#1f7fb0" s={60}>
          STILL WATER
        </Label>
      </Set>
    );
  };
  const c = () => {
    const v = fly(t, [[only - 0.3, 960, 580, 1.1], [pull, 960, 570, 1.14], [LE(18) + 0.7, 960, 570, 1.05]]);
    // the same counting as in line 11, run backwards
    const j = 1 - pr(t, chem, pull + 0.1),
      b1 = 1 - pr(t, pull - 0.1, apart + 0.15, back);
    return (
      <Set id="waterworld" v={v}>
        <Glow x={960} y={560} r={640} c="#ffffff" o={0.6} />
        <Atoms t={t} brk={b1} join={j} x={960} y={545} S={215} mood={j < 0.98 && b1 > 0.2 ? 'shock' : 'happy2'} />
        <Label t={t} a={chem - 0.05} b={99999} x={960} y={880} c="#7a3fa0" s={66}>
          CHEMICAL CHANGE
        </Label>
        <Tag t={t} a={chem + 0.4} x={960} y={985} s={32} c="#fff7e2" fg={INK}>
          IN CLASS, WITH A TEACHER
        </Tag>
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s18" shots={[{a: 0, C: a}, {a: boil - 0.15, C: b, at: [640, 800], c: '#fff'}, {a: only - 0.12, C: c, at: [960, 560], c: '#9be3f2'}]} />
    </g>
  );
};

/** the contract; turn 0..1 opens its serious page */
const Contract: React.FC<{t: number; x: number; y: number; s?: number; turn: number}> = ({t, x, y, s = 1, turn}) => (
  <g transform={`translate(${x} ${y + sn(t, 3) * 3}) scale(${s})`} strokeLinejoin="round">
    <rect x={-216} y={-290} width={450} height={600} rx={8} fill="#23364d" opacity=".18" />
    <rect x={-225} y={-300} width={450} height={600} rx={8} fill="#fffdf6" stroke={INK} strokeWidth={5} />
    <rect x={-225} y={-300} width={450} height={70} rx={8} fill="#d62f2f" stroke={INK} strokeWidth={5} />
    <path d="M0 -130L120 78H-120Z" fill="#ffcf2f" stroke={INK} strokeWidth={10} />
    <rect x={-10} y={-62} width={20} height={76} rx={9} fill={INK} />
    <circle cy={42} r={12} fill={INK} />
    {[140, 180, 220].map((q, i) => (
      <rect key={q} x={-160} y={q} width={[320, 260, 300][i]} height={14} rx={7} fill="#c9b9b4" />
    ))}
    {turn < 1 && (
      <g transform={`translate(-225 0) scale(${Math.cos((turn * Math.PI) / 2)} 1) translate(225 0)`}>
        <rect x={-225} y={-300} width={450} height={600} rx={8} fill="#fffdf6" stroke={INK} strokeWidth={5} />
        <rect x={-225} y={-300} width={450} height={70} rx={8} fill="#27426c" stroke={INK} strokeWidth={5} />
        <Aqua t={t} x={0} y={-20} s={0.52} shadow={false} />
        {[30, 70, 110, 150, 190].map((q, i) => (
          <rect key={q} x={-160} y={q} width={[320, 280, 310, 240, 300][i]} height={14} rx={7} fill="#cbd6df" />
        ))}
      </g>
    )}
  </g>
);

/* 19  But the contract has one serious page. Never use water on burning oil: it can spread the fire. Never on anything electrical: it can kill you. In a real fire, get out, and call one one two. */
const S19: React.FC<T> = ({t}) => {
  const contr = wd(19, 'contract'),
    ser = wd(19, 'serious'),
    n1 = wd(19, 'Never'),
    oil = wd(19, 'oil'),
    n2 = wd(19, 'Never', 2),
    elec = wd(19, 'electrical'),
    real = wd(19, 'In'),
    get = wd(19, 'get'),
    call = wd(19, 'call'),
    o1 = wd(19, 'one', 2),
    o2 = wd(19, 'one', 3),
    o3 = wd(19, 'two');
  const a = () => {
    const v = fly(t, [[205, 960, 560, 1.05], [contr, 1000, 560, 1.12], [ser, 1100, 560, 1.32], [n1, 1120, 560, 1.4]]);
    const inn = pr(t, L(19) - 0.2, contr, back);
    return (
      <Set id="office" v={v}>
        <Behind y={DESK} id="s19d">
          <Kid t={t} id="present" x={620} y={1330} gh={900} mood="calm" lx={0.5} ly={0.1} />
          <Aqua t={t} x={1590} y={1050} s={1.4} mood="calm" lx={-0.8} shadow={false} />
        </Behind>
        <Contract t={t} x={1130} y={mix(1300, 660, inn)} s={0.98} turn={pr(t, ser - 0.35, ser + 0.25)} />
      </Set>
    );
  };
  // water stays far away in both pictures; the Chief stands in between
  const stop = (from: number, k: number, x0: number) => {
    const go = pr(t, from, k - 0.5, eo);
    return <Aqua t={t} x={mix(-80, x0, go)} y={1030} s={1.25} mood={t > k - 0.45 ? 'worry' : 'calm'} lx={0.9} walk={go > 0.02 && go < 0.97 ? 1 : 0} L={t > k - 0.45 ? {x: -150, y: -200, k: 'open', a: -20} : undefined} R={t > k - 0.45 ? {x: 140, y: -190, k: 'open', a: 20} : undefined} />;
  };
  const b = () => {
    const v = fly(t, [[n1 - 0.2, 960, 540, 1.02], [n2, 980, 550, 1.07]]);
    const g = pr(t, wd(19, 'burning') - 0.1, oil, back);
    return (
      <Set id="canteen" v={v} blur>
        {stop(n1 - 0.2, oil, 300)}
        <Kid t={t} id="present" x={840} y={1330} gh={1000} mood="worry" lx={-0.5} />
        <g transform="translate(1470 1010)" stroke={INK} strokeWidth={6} strokeLinejoin="round">
          <ellipse cy={8} rx={210} ry={18} fill="#23364d" opacity=".22" stroke="none" />
          <path d="M190 -112L400 -168L408 -138L196 -72Z" fill="#3b4a5c" />
          <path d="M-210 -120Q-200 0 -120 0H120Q200 0 210 -120Z" fill="#4d5f74" />
          <ellipse cy={-120} rx={210} ry={34} fill="#6d8197" />
          <ellipse cy={-116} rx={178} ry={24} fill="#f0b63a" />
          <Flame t={t} x={-70} y={-106} h={mix(120, 250, g)} mood="sour" glow={0.6} />
          <Flame t={t + 2} x={76} y={-106} h={mix(110, 220, g)} mood="sour" glow={0.6} />
          <Flame t={t + 1} x={4} y={-98} h={mix(140, 330, g)} mood="sly" lx={-0.8} />
        </g>
        <Label t={t} a={oil - 0.4} b={n2 + 1} x={1470} y={330} c="#d62f2f" s={66}>
          BURNING OIL
        </Label>
        <Cross t={t} a={oil - 0.1} x={330} y={430} s={92} />
        <Label t={t} a={oil + 0.05} b={n2 + 1} x={330} y={250} c="#1f7fb0" s={60}>
          NO WATER
        </Label>
      </Set>
    );
  };
  const c = () => {
    const v = fly(t, [[n2 - 0.2, 960, 540, 1.02], [real, 980, 550, 1.07]]);
    const z = 1 + 0.08 * sn(t, 0.35);
    return (
      <Set id="canteen" v={v} blur>
        {stop(n2 - 0.2, elec, 300)}
        <Kid t={t} id="present" x={840} y={1330} gh={1000} mood="worry" lx={-0.5} />
        <g transform="translate(1440 700)" stroke={INK} strokeWidth={6} strokeLinejoin="round">
          <rect x={-190} y={-150} width={380} height={330} rx={40} fill="#fffdf6" />
          <rect x={-150} y={-110} width={300} height={250} rx={28} fill="#eef2f5" strokeWidth={4} />
          <circle cx={0} cy={-52} r={24} fill={INK} />
          <circle cx={-66} cy={52} r={19} fill={INK} />
          <circle cx={66} cy={52} r={19} fill={INK} />
          <g transform={`translate(212 -170) scale(${z})`}>
            <path d="M10 -120L-70 20H-10L-34 130L76 -34H12L52 -120Z" fill="#ffcf2f" />
          </g>
        </g>
        <Label t={t} a={elec - 0.4} b={real + 1} x={1440} y={330} c="#d62f2f" s={66}>
          ELECTRICAL
        </Label>
        <Cross t={t} a={elec - 0.1} x={330} y={430} s={92} />
        <Label t={t} a={elec + 0.05} b={real + 1} x={330} y={250} c="#1f7fb0" s={60}>
          NO WATER
        </Label>
      </Set>
    );
  };
  const d = () => {
    const v = fly(t, [[real - 0.3, 1100, 600, 1.1], [get, 900, 600, 1.05], [call, 960, 560, 1.03], [LE(19) + 1, 960, 560, 1.06]]);
    const run = pr(t, get - 0.45, call + 0.8, line),
      ph = pr(t, call - 0.15, call + 0.3, back);
    return (
      <Set id="station" v={v}>
        <Kid t={t} id="run" flip x={mix(1480, -260, run)} y={mix(940, 1050, run) - (run < 1 ? Math.abs(Math.sin(t * 10)) * 18 : 0)} gh={mix(330, 620, run)} mood="calm" shadow />
        <Kid t={t} id="present" x={mix(1560, 640, pr(t, get - 0.2, call + 0.5, line))} y={mix(930, 1060, pr(t, get - 0.2, call + 0.5, line))} gh={mix(320, 620, pr(t, get - 0.2, call + 0.5, line))} mood="calm" lx={ph > 0.5 ? 0.5 : -0.4} shadow />
        <Label t={t} a={get + 0.05} b={call - 0.1} x={960} y={250} c="#1c7a4c" s={96}>
          GET OUT
        </Label>
        {ph > 0 && (
          <g transform={`translate(1290 ${mix(1500, 560, ph)}) rotate(${mix(20, 5, ph) + (t > o3 ? Math.sin(t * 30) * Math.exp(-(t - o3) * 4) * 2 : 0)})`} strokeLinejoin="round">
            <rect x={-235} y={-430} width={490} height={890} rx={64} fill="#23364d" opacity=".25" />
            <rect x={-245} y={-440} width={490} height={880} rx={64} fill="#22344f" stroke={INK} strokeWidth={6} />
            <rect x={-215} y={-405} width={430} height={810} rx={40} fill="#f7fcff" />
            <Txt x={0} y={-292} s={52} c={INK}>
              CALL
            </Txt>
            {[o1, o2, o3].map((a0, i) => {
              const p = popIn(t, a0 - 0.06, 0.3);
              return (
                <g key={i} transform={`translate(${-122 + i * 122} -120) scale(${p})`}>
                  <Txt x={0} y={76} s={210} c="#d62f2f">
                    {i < 2 ? '1' : '2'}
                  </Txt>
                </g>
              );
            })}
            <g transform={`translate(0 240) scale(${1 + 0.05 * sn(t, 0.7)})`}>
              <circle r={92} fill="#1fa35c" stroke={INK} strokeWidth={6} />
              <path d="M-42 -38Q-52 -10 -18 26T44 44L52 20L26 4L12 16Q-8 4 -18 -14L-6 -28L-20 -52Z" fill="#fff" />
            </g>
          </g>
        )}
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s19" shots={[{a: 0, C: a}, {a: n1 - 0.15, C: b, at: [1130, 540], c: '#fff'}, {a: n2 - 0.15, C: c, at: [960, 540], c: '#fff'}, {a: real - 0.15, C: d, at: [1560, 700], c: '#fff'}]} />
    </g>
  );
};

/* 20  Five o'clock. Two gases that loved fire went in, and one firefighter came out. Under "Why do you want this job?", water has written: I was a fire once. Once was enough. */
const S20: React.FC<T> = ({t}) => {
  const five = wd(20, 'Five'),
    gases = wd(20, 'gases'),
    went = wd(20, 'went'),
    one = wd(20, 'one'),
    came = wd(20, 'came'),
    under = wd(20, 'Under'),
    wrote = wd(20, 'written'),
    i1 = wd(20, 'I'),
    once2 = wd(20, 'Once', 2),
    enough = wd(20, 'enough'),
    end = enough + 1.1;
  const a = () => {
    const v = fly(t, [[219, 1200, 420, 1.5], [gases - 0.4, 1180, 430, 1.45], [gases + 0.4, 880, 600, 1.16], [one, 880, 640, 1.24], [came + 0.4, 900, 620, 1.12], [under, 900, 620, 1.18]]);
    const hit = t > five ? Math.exp(-(t - five) * 1.5) * Math.sin((t - five) * 30) : 0,
      fin = pr(t, gases - 0.3, went + 0.75, eio),
      out = pr(t, one - 0.15, came + 0.35, eio);
    const wx = mix(870, 940, out);
    return (
      <Set id="station" v={v}>
        <Clock t={t} x={1280} y={320} r={82} m={60} hit={hit} />
        {t > five && t < gases && [0, 1, 2].map((i) => <circle key={i} cx={1280} cy={320} r={100 + ((t * 1.3 + i / 3) % 1) * 120} fill="none" stroke="#fff" strokeWidth={8} opacity={0.8 * (1 - ((t * 1.3 + i / 3) % 1))} />)}
        {/* only a memory: two gases go in */}
        {fin > 0 && fin < 1 && (
          <g opacity={0.8 * (1 - pr(fin, 0.94, 1, line))}>
            <Hydro t={t} x={mix(420, 800, fin)} y={mix(520, 720, fin)} s={mix(1.1, 0.4, fin)} lx={0.8} mood="laugh" />
            <Oxy t={t} x={mix(-120, 890, fin)} y={mix(720, 780, fin)} s={mix(1.15, 0.4, fin)} lx={0.8} mood="laugh" />
          </g>
        )}
        <Burst t={t} a={one - 0.3} x={870} y={800} r={190} d={0.5} />
        {out > 0 && <Aqua t={t} x={wx} y={mix(905, 1035, out)} s={mix(0.5, 1.5, out)} suit={1} walk={out < 1 ? 1 : 0} mood={t > came + 0.3 ? 'happy2' : 'calm'} R={t > came + 0.3 ? {x: 86, y: -262, k: 'open', a: -50} : undefined} />}
        {out > 0.6 && <Kid t={t} id="cheer" x={mix(120, 480, pr(t, came - 0.2, came + 0.3, eo))} y={1055 - Math.abs(Math.sin(t * 5.5)) * 40} gh={620} mood="laugh" shadow />}
        {out > 0.6 && <Kid t={t} id="present" x={mix(1800, 1390, pr(t, came - 0.2, came + 0.3, eo))} y={1058} gh={620} mood="happy2" lx={-0.4} shadow />}
        <Confetti t={t} a={came + 0.25} x={940} y={430} n={60} />
      </Set>
    );
  };
  const b = () => {
    const v = fly(t, [[under - 0.4, 900, 560, 1.04], [wrote, 980, 560, 1.1], [i1, 1160, 600, 1.35], [once2, 1160, 640, 1.42], [end, 1140, 640, 1.38]]);
    const w = ['I was a fire', 'once. Once', 'was enough.'];
    const ink = t < once2 - 0.1 ? 0.53 * pr(t, i1 - 0.1, wd(20, 'once') + 0.35, line) : 0.53 + 0.47 * pr(t, once2 - 0.05, enough + 0.35, line);
    // the pencil is where the writing is
    const n = ink * 33,
      row = n < 12 ? 0 : n < 22 ? 1 : 2,
      px = 990 + (n - [0, 12, 22][row]) * 33 - row * 5,
      py = 592 + row * 97 + Math.sin(t * 24) * 7,
      up = pr(t, wrote - 0.2, i1 - 0.1) * (1 - pr(t, enough + 0.5, enough + 0.9)),
      hand = to(1640, 1010, 1.45, mix(1405, px + 72, up), mix(765, py - 74, up));
    return (
      <Set id="station" v={v} blur>
        <Form t={t} x={560} y={570} s={0.98} a={-4} words={['We love', 'fire']} ink={1} who="gas" hearts={1} c="#c43b2a" />
        <Form t={t} x={1210} y={570} s={1.06} a={3} words={w} ink={ink} who="water" c="#1f6f9f" />
        {up > 0 && <Pencil x={mix(1333, px, up)} y={mix(839, py, up)} a={44} s={0.8} />}
        <Aqua t={t} x={1640} y={1010} s={1.45} suit={1} mood={t > enough ? 'happy2' : 'calm'} lx={-0.8} ly={0} L={hand} />
      </Set>
    );
  };
  const c = () => {
    const v = fly(t, [[end - 0.4, 960, 560, 1.12], [end + 1, 960, 560, 1.03], [239, 960, 560, 1.06]]);
    const land = end + 2.4,
      fall = pr(t, land - 1.3, land, ei),
      [hx, hy] = at('sip', 1745, 1080, 620, 240, 12);
    return (
      <g>
        <Set id="station" v={v} />
        <Recap t={t} a={end + 0.25} rows={['ELEMENT: cannot be broken into anything simpler', 'MIXTURE: each part keeps its properties', 'COMPOUND: fixed ratio, new properties', 'WATER: 2 hydrogen, 1 oxygen, always']} />
        <Place id="station" v={v} d={1} op={0}>
          <Aqua t={t} x={152} y={1040} s={1.1} suit={1} mood="happy2" lx={0.7} R={{x: 86, y: -262, k: 'open', a: -50}} />
          <Kid t={t} id="sip" x={1745} y={1080} gh={620} mood={t > land ? 'sly' : 'calm'} lx={-0.5} shut={during(t, land - 0.05, land + 0.4, 0.1)} />
          {t > land - 1.3 && <Hat x={hx + 14 + (1 - fall) * 90} y={mix(-160, hy + 14, fall)} s={0.72} a={(1 - fall) * 200} />}
        </Place>
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s20" shots={[{a: 0, C: a}, {a: under - 0.2, C: b, at: [940, 620], c: '#fff'}, {a: end, C: c, at: [1210, 600], c: '#9be3f2'}]} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [GOLD, 1500, 420]},
  {C: S2, from: ['#ffffff', 960, 520]},
  {C: S3, from: ['#ffe9b0', 900, 760]},
  {C: S4, from: ['#ffb9a8', 1200, 560]},
  {C: S5, from: ['#ffffff', 420, 640]},
  {C: S6, from: ['#ffe46a', 960, 560]},
  {C: S7, from: ['#ffe46a', 1180, 560]},
  {C: S8, from: ['#ffffff', 1010, 820]},
  {C: S9, from: ['#ffe46a', 960, 560]},
  {C: S10, from: ['#ffffff', 420, 520]},
  {C: S11, from: ['#ffffff', 1590, 620]},
  {C: S12, from: ['#ffffff', 960, 580]},
  {C: S13, from: ['#dff6ff', 1300, 600]},
  {C: S14, from: ['#8fdcf0', 700, 900]},
  {C: S15, from: ['#ffffff', 420, 480]},
  {C: S16, from: ['#9be3f2', 500, 760]},
  {C: S17, from: ['#ffc65a', 960, 800]},
  {C: S18, from: ['#ffffff', 1250, 700]},
  {C: S19, from: ['#ffffff', 960, 560]},
  {C: S20, from: [GOLD, 1290, 540]},
];
