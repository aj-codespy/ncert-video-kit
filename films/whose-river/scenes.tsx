// "Who Does a River Belong To?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, L, LE, Motes, Pic, Place, Poof, Pop, Recap, Shimmer, Txt, back, cl, ei, eio, eo, fly, hOf, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {
  Actor, Banks, Bubble, Bucket, Chair, City, Clock, Crab, DEEP, Farm, FileBox, FilesDam, Fish, Form, FrontTable, Free, Glass, Grain, Hall, House, INKY, MiniCity, MiniFields, MiniHills, MiniSea, MiniVillage, Note, Paint, Pearl, Place0, Ripples, River, Shade, Shoe, Shower, Splash, Stain, Stream, TableFront, Tree, Under, Valley, Wall, Wash, Wheat, Word, Leaf, curve, popIn, tableY,
} from './cast';

type T = {t: number};
const on = (t: number, a: number, b: number) => t >= a && t < b;
const lin = (x: number) => x;
/** a short hop: up and down again between a and b */
const hop = (t: number, a: number, b: number, h: number) => (t < a || t > b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI) * h);
/** somebody talks between a and b */
const say = (t: number, a: number, b: number) => (on(t, a, b) ? 1 : 0);

/* 0  She comes in through the window */
const S0: React.FC<T> = ({t}) => {
  const inv = wd(0, 'invited'),
    her = wd(0, 'herself'),
    came = wd(0, 'came'),
    win = wd(0, 'window,'),
    ruin = wd(0, 'ruined'),
    carp = wd(0, 'carpet.');
  const v = knock(fly(t, [[0, 960, 640, 2.05], [her, 960, 610, 1.72], [came + 0.1, 960, 600, 1.6], [win + 0.3, 960, 620, 1.12], [ruin + 0.2, 960, 660, 1.16], [carp + 0.9, 960, 800, 1.5]], 0.6), t, win + 0.02, 20);
  const up = pr(t, -0.5, 0.75, back),
    jump = pr(t, came, win, (x) => x),
    inn = t > came + 0.32,
    rx = 960,
    ry = inn ? mix(840, 1000, ei(cl((jump - 0.4) / 0.6))) - Math.sin(jump * Math.PI) * 150 : 905 - Math.sin(jump * Math.PI) * 150,
    rs = mix(0.92, 1.18, jump),
    shake = on(t, ruin, carp) ? Math.sin(t * 38) * 9 : 0;
  const card = (
    <g transform={`translate(0 -172) rotate(${sn(t, 2.4) * 2 - 3}) scale(${popIn(t, inv - 0.35)})`} strokeLinejoin="round">
      <rect x={-112} y={-62} width={224} height={138} rx={10} fill="#fffaf0" stroke={INKY} strokeWidth={5} />
      <rect x={-112} y={-62} width={224} height={34} rx={8} fill="#f0705a" stroke={INKY} strokeWidth={5} />
      <Txt x={0} y={14} s={34} c="#24404f">MEETING</Txt>
      <Txt x={0} y={54} s={28} c="#1c6fb0">about: YOU</Txt>
    </g>
  );
  const lady = (
    <River t={t} x={rx} y={ry} s={rs} up={up} a={shake} mood={t < inv - 0.3 ? 'calm' : t < her ? 'smile' : t < came ? 'sly' : t < win ? 'laugh' : t < carp - 0.1 ? 'laugh' : 'sorry'} lx={t > carp - 0.2 ? 0.4 : 0} ly={t > inv && t < her ? 1 : t > carp - 0.2 ? 1 : 0} lh={t < came ? [-96, -120] : t < win ? [-150, -330] : [-140, -150]} rh={t < came ? [96, -120] : t < win ? [150, -330] : [140, -150]}>
      {t < came + 0.3 && card}
    </River>
  );
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} m={600} stain={pr(t, win, carp + 0.4, eo) * 1.05}>
        <clipPath id="sill">
          <path d="M782 292H1138V826H782Z" />
        </clipPath>
        {!inn && (
          <g clipPath="url(#sill)">
            <path d={`M700 ${800 + sn(t, 2) * 6}q40 -22 80 0t80 0t80 0t80 0t80 0t80 0V900H700Z`} fill="url(#wLake)" stroke="#fff" strokeWidth={7} opacity={pr(t, -0.3, 0.4)} />
            {lady}
          </g>
        )}
        {inn && (
          <g>
            <path d={`M900 ${832}Q${960 + sn(t, 1.1) * 10} ${ry - 120} ${960} ${Math.min(ry, 990)}Q${1000} ${ry - 90} 1020 832Z`} fill="url(#wLake)" stroke={DEEP} strokeWidth={4} opacity={1 - pr(t, win + 0.3, win + 0.9)} />
            {lady}
          </g>
        )}
        <Splash t={t} a={win} x={960} y={985} n={26} v={620} r={15} />
        {[0, 1, 2].map((i) => <Splash key={i} t={t} a={ruin + 0.1 + i * 0.27} x={960 + (i - 1) * 60} y={760} n={14} v={640} r={13} seed={i * 40} />)}
      </Hall>
      <Motes t={t} n={16} c="#ffffff" o={0.5} r={3} />
    </g>
  );
};

/* 1  First day, first form */
const S1: React.FC<T> = ({t}) => {
  const first = wd(1, 'first'),
    off = wd(1, 'Rivers'),
    form = wd(1, 'form'),
    cut = form - 0.25,
    lunch = wd(1, 'lunch.'),
    name = wd(1, 'Rumjhum.'),
    own = wd(1, 'Owner:'),
    empty = wd(1, 'empty'),
    v = fly(t, [[L(1) - 0.4, 900, 700, 1.3], [off, 930, 610, 1.18], [cut, 860, 640, 1.42]]),
    wx = mix(60, 640, pr(t, first - 0.75, first + 0.35, eo)),
    walk = on(t, first - 0.75, first + 0.2);
  if (t < cut)
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} m={600}>
          <g transform={`translate(960 246) scale(${popIn(t, off - 0.1)})`}>
            <path d="M-150 -330V-30M150 -330V-30" stroke={INKY} strokeWidth={5} />
          </g>
          <Note t={t} a={off - 0.1} x={960} y={330} s={48} c="#1c6fb0" fg="#ffffff">RIVERS OFFICE</Note>
          <River t={t} x={1210} y={985} s={1.06} mood="smile" lx={-0.9} lh={[-150, -290 + Math.sin(t * 9) * 16]} rh={[116, -120]} />
          <Shade x={wx} y={1012} w={120} />
          <Actor t={t} id="eshaform" x={wx} y={1014 - (walk ? Math.abs(Math.sin(t * 11)) * 14 : 0)} h={690} a={walk ? Math.sin(t * 11) * 1.6 : 0} mood={t < first + 0.4 ? 'happy' : t < off + 0.6 ? 'calm' : 'worry'} lx={0.9} ly={t > off + 0.5 ? 0.5 : 0}>
            <g transform={`translate(116 372) rotate(${-6 + sn(t, 1.7) * 3})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
              <rect x={-58} y={-34} width={116} height={78} rx={12} fill="#ffe27a" />
              <Word x={0} y={2} s={30} c="#24404f">DAY</Word>
              <Word x={0} y={36} s={34} c="#24404f">1</Word>
            </g>
          </Actor>
        </Hall>
      </g>
    );
  const z = fly(t, [[cut, 0, 0, 0.94], [lunch + 0.6, 0, -30, 1.0], [own, -20, -10, 1.08], [empty, 0, 130, 1.3], [LE(1) + 0.6, 0, 150, 1.42]], 0.6),
    peek = pr(t, name - 0.7, name - 0.2, back),
    q = pr(t, name - 0.1, name + 0.75, lin);
  return (
    <g>
      <Paint />
      <Pic id="council_blur" x={-96 + sn(t, 7) * 12} y={-54} w={2112} />
      <g transform={`translate(${760 - z.cx * z.z} ${560 - z.cy * z.z}) scale(${z.z})`}>
        <Form t={t} x={0} y={(1 - popIn(t, cut, 0.4)) * 900} a={sn(t, 6) * 0.6 - 1} name={q} owner={pr(t, own - 0.05, own + 0.3)} box={popIn(t, empty - 0.75)} yawn={t > empty ? hop(t, empty + 0.35, LE(1) + 0.9, 1) : 0} />
        {on(t, name - 0.35, own + 0.2) && (
          <g transform={`translate(${mix(-352, 60, q)} ${-78 + Math.sin(t * 40) * 6}) rotate(28)`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
            <path d="M0 0L-12 -34V-250H12V-34Z" fill="#1c6fb0" />
            <path d="M0 0L-12 -34H12Z" fill="#f4e2bd" />
          </g>
        )}
      </g>
      <g transform={`translate(${1560 + pr(t, empty - 0.2, empty + 0.5) * 500} 0) scale(${popIn(t, cut + 0.25)})`} style={{transformOrigin: '0px 330px'}}>
        <Clock x={0} y={330} r={150 + hop(t, lunch, lunch + 0.5, 20)} m={mix(600, 612, pr(t, cut, own))} />
        <Note t={t} a={lunch - 0.05} x={0} y={556} s={46} c="#ffe27a">lunch: 1 o’clock</Note>
      </g>
      <River t={t} x={1590 + pr(t, empty - 0.1, empty + 0.6) * 60} y={mix(1700, 1190, peek)} s={1.35} base={false} mood={t < own ? 'smile' : t < empty ? 'calm' : 'sly'} lx={-1} ly={0.2} lh={t < own ? [-60, -230] : [-150, -190]} rh={t < own ? [70, -215] : [150, -190]} />
    </g>
  );
};

/* 2  Me. Me. Me. And a crab */
const S2: React.FC<T> = ({t}) => {
  const bel = wd(2, 'belong'),
    a1 = wd(2, 'Me') - 0.2,
    a2 = wd(2, 'Me', 2) - 0.2,
    a3 = wd(2, 'Me', 3) - 0.2,
    sea = wd(2, 'sea') - 0.35,
    come = wd(2, 'come.'),
    crab = wd(2, 'crab.');
  let shot;
  if (t < a1) {
    const v = fly(t, [[L(2) - 0.4, 960, 700, 1.5], [a1, 960, 660, 1.28]]);
    shot = (
      <Hall t={t} v={v} m={606}>
        <River t={t} x={960} y={1010} s={1.2} mood={t < bel ? 'calm' : 'sly'} lx={sn(t, 2.2)} lh={[-70, -250]} rh={[70, -250]}>
          <g transform={`translate(0 -232) rotate(${sn(t, 1.9) * 5})`} strokeLinejoin="round">
            <path d="M-40 -18Q0 -46 40 -18" stroke={INKY} strokeWidth={5} fill="none" />
            <path d="M-108 0L-78 -30H108V44H-78L-108 14Z" fill="#ffe9b8" stroke={INKY} strokeWidth={5} />
            <circle cx={-86} cy={7} r={6} fill="#fff" stroke={INKY} strokeWidth={4} />
            <Txt x={20} y={19} s={30} c="#24404f">OWNER ?</Txt>
          </g>
        </River>
      </Hall>
    );
  } else if (t < a2) {
    const v = fly(t, [[a1, 1010, 600, 1.12], [a2, 1060, 560, 1.32]]),
      j = hop(t, a1, a1 + 0.5, 90);
    shot = (
      <Farm t={t} v={v} wet={1}>
        <Actor t={t} id="farmerme" x={1270} y={1390 - j} h={960} sq={-hop(t, a1, a1 + 0.5, 0.05)} mood={t < wd(2, 'farmer.') ? 'laugh' : 'proud'} say={say(t, a1 + 0.15, a1 + 0.6)} />
        {[...Array(30)].map((_, i) => <Wheat key={i} t={t} x={1090 + i * 29 + rnd(i * 5) * 16} y={1120} h={170 + rnd(i) * 110} seed={i} />)}
      </Farm>
    );
  } else if (t < a3) {
    const v = fly(t, [[a2, 900, 620, 1.1], [a3, 960, 580, 1.25]]);
    shot = (
      <City t={t} v={v}>
        <Actor t={t} id="mayorme" x={960} y={1440 - hop(t, a2, a2 + 0.4, 50)} h={960} mood={t < wd(2, 'Mayor.') ? 'happy' : 'proud'} say={say(t, a2 + 0.15, a2 + 0.6)} />
      </City>
    );
  } else if (t < sea) {
    const v = fly(t, [[a3, 1000, 640, 1.15], [wd(2, 'hill'), 860, 660, 1.3], [sea, 820, 670, 1.38]]);
    shot = (
      <Valley t={t} v={v}>
        <Actor t={t} id="teacherhand" x={1010} y={1330} h={860} mood="calm" say={say(t, a3 + 0.15, a3 + 0.55)} lx={0} />
      </Valley>
    );
  } else {
    const v = fly(t, [[sea, 965, 500, 3.1], [come - 0.45, 965, 500, 2.9], [come + 0.35, 1090, 690, 1.34], [crab - 0.1, 1130, 740, 1.55], [LE(2) + 0.6, 1140, 740, 1.7]]),
      up = pr(t, crab - 0.35, crab + 0.1, back),
      climb = pr(t, crab + 0.25, crab + 0.6, eio);
    shot = (
      <Hall t={t} v={v} m={612}>
        <River t={t} x={mix(100, 640, pr(t, come - 0.45, come + 0.3, eo))} y={1000} s={1.05} mood="calm" lx={0.8} rh={[140, -330]} />
        <Chair x={1140} y={960 + 300 * (1 - pr(t, come - 0.5, come))} s={1} />
        {climb < 0.5 && up > 0.02 && <Crab t={t} x={1140} y={mix(1020, 905, up)} s={1.05} legs={false} lx={sn(t, 1.2)} lc={[-70, 0]} rc={[70, 0]} />}
        <FrontTable x0={820} x1={1980} y={900}>
          <g transform="translate(1140 885)">
            <path d="M-70 6L-52 -44H52L70 6Z" fill="#fffaf0" stroke={INKY} strokeWidth={5} strokeLinejoin="round" transform={`translate(-190 0)`} />
            <Txt x={-190} y={-4} s={34} c="#1c6fb0">SEA</Txt>
          </g>
        </FrontTable>
        {climb >= 0.5 && <Crab t={t} x={1140} y={888 - hop(t, crab + 0.4, crab + 0.62, 26)} s={1.05} mood="proper" lx={0} lc={[-60 - 52 * pr(t, crab + 0.6, crab + 0.9), -100]} rc={[70, -30]} />}
      </Hall>
    );
  }
  return (
    <g>
      <Paint />
      {shot}
      <Pop t={t} a={bel} b={a1} x={960} y={104} s={100}>Who owns a river?</Pop>
      <Pop t={t} a={a1 + 0.2} b={a2} x={500} y={270} s={190} c="#ffd23a" r={-5}>ME!</Pop>
      <Pop t={t} a={a2 + 0.2} b={a3} x={1500} y={270} s={190} c="#e9c8ff" r={5}>ME!</Pop>
      <Pop t={t} a={a3 + 0.2} b={sea} x={1430} y={300} s={110}>Me.</Pop>
      {[a1, a2, a3].map((a, i) => <Wash key={i} t={t} a={a} />)}
    </g>
  );
};

/* the river on the table. f(x) = how much of her is left at that place */
const TX = [150, 200, 270, 350, 430, 540, 660, 780, 900, 1010, 1120, 1240, 1370, 1480, 1580, 1660, 1740];
const Tab: React.FC<{t: number; f: (x: number) => number; p?: number; o?: number; w?: number}> = ({t, f, p = 1, o = 1, w = 26}) => (
  <g>
    <clipPath id="shoreclip">
      <rect x={0} y={600} width={1712} height={400} />
    </clipPath>
    <g clipPath="url(#shoreclip)">
      <Stream t={t} pts={TX.map((x, i) => [x, i < 3 ? [792, 822, 850][i] : tableY(x) + 24, Math.max(1.2, w * f(x) * [0.3, 0.55, 0.85, 1][Math.min(i, 3)])] as [number, number, number])} p={p} speed={130} line={4} o={o} />
    </g>
  </g>
);
const step = (x: number, at: number, w = 60) => cl((x - at + w) / (2 * w));

/* 3  Esha makes the table into the valley */
const S3: React.FC<T> = ({t}) => {
  const val = wd(3, 'valley.'),
    hill = wd(3, 'Hills'),
    sea = wd(3, 'sea'),
    tea = wd(3, 'teacher'),
    gl = wd(3, 'filled'),
    glE = wd(3, 'glass.'),
    far = wd(3, 'farmer'),
    hun = wd(3, 'hundred'),
    may = wd(3, 'Mayor'),
    fil = wd(3, 'filled', 3),
    city = wd(3, 'city.'),
    crab = wd(3, 'crab'),
    damp = wd(3, 'damp');
  const v = fly(t, [[L(3) - 0.4, 960, 560, 1.03], [val - 0.2, 960, 590, 1.12], [sea + 0.4, 960, 620, 1.08], [tea, 560, 680, 1.55], [glE + 0.2, 590, 675, 1.62], [far + 0.2, 1000, 705, 1.48], [may - 0.1, 1040, 710, 1.52], [may + 0.5, 1370, 690, 1.52], [city + 0.4, 1390, 690, 1.56], [crab + 0.3, 1560, 850, 2.2], [LE(3) + 0.5, 1570, 860, 2.7]]);
  const a = pr(t, gl, glE + 0.2),
    b = pr(t, hun - 0.4, may),
    c = pr(t, fil - 0.1, city + 0.3);
  const f = (x: number) => 1 - 0.12 * a * step(x, 500) - 0.55 * b * step(x, 1090) - 0.3 * c * step(x, 1450);
  const out = pr(t, tea - 0.5, tea);
  return (
    <g>
      <Paint />
      <Place id="tabletop" v={v} d={1}>
        <Actor t={t} id="eshashow" x={mix(960, 760, out)} y={mix(1010, 1010, out)} h={620} o={1} mood={t < val + 0.3 ? 'happy' : 'proud'} lx={t > hill - 0.1 && t < sea - 0.2 ? -1 : t > sea - 0.1 && t < sea + 0.8 ? 1 : 0.2} ly={0.4} say={0} />
        {t > tea - 0.6 && <Actor t={t} id="teacherglass" x={490} y={1016 + (1 - pr(t, tea - 0.6, tea - 0.1, eo)) * 500} h={620} mood="calm" />}
        {t > far - 0.6 && <Actor t={t} id="farmerme" x={1010} y={1024 + (1 - pr(t, far - 0.6, far - 0.1, eo)) * 500} h={620} mood={b > 0.1 ? 'happy' : 'proud'} ly={0.6} />}
        {t > may - 0.6 && <Actor t={t} id="mayorme" x={1370} y={1014 + (1 - pr(t, may - 0.5, may, eo)) * 500} h={620} mood={c > 0.2 ? 'laugh' : 'proud'} ly={0.6} />}
        <TableFront />
        <MiniSea t={t} p={pr(t, sea - 0.05, sea + 0.5, back)} />
        <Tab t={t} f={f} p={pr(t, hill - 0.1, sea + 0.5, eio)} />
        <MiniHills p={popIn(t, hill - 0.35, 0.45)} />
        <MiniVillage p={popIn(t, tea - 0.35)} />
        <MiniFields t={t} p={popIn(t, far - 0.15)} gold={mix(0.6, 1, b)} />
        <MiniCity t={t} p={popIn(t, may - 0.1)} fill={c * 0.92} lit={c} />
        {/* one glass */}
        {t > tea - 0.1 && (
          <g>
            <Glass t={t} x={342} y={646 + (1 - pr(t, tea - 0.6, tea - 0.1, eo)) * 500} s={0.72} level={a} />
            {on(t, gl - 0.1, glE + 0.1) && <path d={`M330 ${mix(840, 600, pr(t, gl - 0.1, gl + 0.2))}Q316 566 342 ${578}`} stroke="#45c5d4" strokeWidth={10} strokeLinecap="round" fill="none" />}
          </g>
        )}
        {/* a hundred buckets */}
        {t > far + 0.1 &&
          [...Array(30)].map((_, i) => {
            const r = Math.floor(i / 10),
              k = popIn(t, far + 0.25 + i * 0.045, 0.3);
            return k <= 0 ? null : <Bucket key={i} x={828 + (i % 10) * 42 + r * 12} y={888 + r * 34 - hop(t, hun - 0.3 + (i % 10) * 0.07, hun + 0.1 + (i % 10) * 0.07, 34)} s={0.42 * k} full={t > hun - 0.1 + (i % 10) * 0.07 ? 1 : 0} />;
          })}
        <Note t={t} a={hun - 0.05} b={may - 0.05} x={1010} y={986} s={40}>100 buckets</Note>
        {t > fil - 0.2 && c < 1 && <path d={`M1330 838Q1300 700 1330 ${mix(780, 640, c)}`} stroke="#45c5d4" strokeWidth={16} fill="none" strokeLinecap="round" />}
        {/* one damp patch */}
        {t > crab - 0.5 && (
          <g>
            <ellipse cx={1566} cy={908} rx={66 * popIn(t, damp - 0.05)} ry={20 * popIn(t, damp - 0.05)} fill="#a87a45" stroke="#8b6236" strokeWidth={3} />
            <Crab t={t} x={1566 + (1 - pr(t, crab - 0.5, crab, eo)) * 260} y={904} s={0.62} walk={t < crab ? 1 : 0} mood={t < damp - 0.05 ? 'proper' : 'sad'} lx={t < damp ? -1 : 0} ly={t < damp ? 0 : 1} lc={[-88, -118]} />
            <Glass t={t} x={1496} y={906} s={0.36} level={0} />
          </g>
        )}
      </Place>
      <Note t={t} a={val + 0.1} b={tea - 0.2} x={960} y={1010} s={30}>an invented valley, not to scale</Note>
    </g>
  );
};

/* 4  You cannot cut her like a cake */
const Bank: React.FC<{t: number; d: number; a: number; q: number}> = ({t, d, a, q}) => {
  const up = pr(t, a, a + 0.5, back),
    c = d < 0 ? '#f2a65e' : '#a98bd8',
    c2 = d < 0 ? '#d97f34' : '#7f5fb8',
    lean = q * (7 + Math.sin(t * 14 + d) * 2.4);
  return (
    <g transform={`translate(${960 + d * 640} ${1130 + (1 - up) * 800}) rotate(${-d * lean}) scale(${-d} 1)`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-420 80V-430Q-330 -560 -150 -560Q60 -560 150 -470Q230 -390 236 -230Q250 -80 300 80Z" fill={c} stroke={INKY} strokeWidth={9} />
      <path d="M-420 -400Q-330 -540 -150 -540Q50 -540 140 -455Q160 -430 170 -400Q60 -470 -130 -470Q-320 -470 -420 -340Z" fill="url(#wLeaf)" stroke={INKY} strokeWidth={6} />
      <path d="M-300 -120Q-120 -160 60 -110M-260 0Q-60 -40 180 0" stroke={c2} strokeWidth={10} fill="none" />
      {[-40, 90].map((x) => (
        <g key={x} transform={`translate(${x} -300)`}>
          <ellipse rx={30} ry={34} fill="#fff" stroke={INKY} strokeWidth={6} />
          <circle cx={10} cy={4} r={14} fill={INKY} />
          <path d={x < 0 ? 'M-34 -58L36 -34' : 'M-30 -34L38 -58'} stroke={INKY} strokeWidth={13} />
        </g>
      ))}
      <path d={`M-30 -196Q40 ${-250} 110 -196Q90 ${-160 + Math.abs(Math.sin(t * 15)) * 34} 36 ${-160 + Math.abs(Math.sin(t * 15)) * 34}Q-14 ${-160 + Math.abs(Math.sin(t * 15)) * 34} -30 -196Z`} fill="#6a1f26" stroke={INKY} strokeWidth={6} />
      <g transform={`translate(200 -210) rotate(${Math.sin(t * 17 + d) * 13 * q})`}>
        <path d="M-10 60Q100 40 120 -120" stroke={INKY} strokeWidth={60} fill="none" />
        <path d="M-10 60Q100 40 120 -120" stroke={c} strokeWidth={44} fill="none" />
        <path d="M66 -130Q60 -206 122 -208Q186 -206 180 -134Q174 -96 122 -96Q72 -96 66 -130Z" fill={c} stroke={INKY} strokeWidth={8} />
        <path d="M96 -204V-158M124 -206V-156M152 -202V-158M72 -132Q110 -148 130 -122" stroke={INKY} strokeWidth={6} fill="none" />
      </g>
    </g>
  );
};
const S4: React.FC<T> = ({t}) => {
  const cut = wd(4, 'cut'),
    cake = wd(4, 'cake.'),
    ups = wd(4, 'Upstream'),
    fir = wd(4, 'first,'),
    dow = wd(4, 'downstream'),
    left = wd(4, 'left.'),
    who = wd(4, 'Whole') - 0.25,
    qua = wd(4, 'quarrel');
  if (t < who) {
    const v = fly(t, [[L(4) - 0.4, 960, 670, 1.5], [cut + 0.2, 975, 675, 1.62], [cake + 0.2, 985, 680, 1.6], [ups, 560, 690, 1.52], [fir + 0.1, 600, 690, 1.52], [dow + 0.3, 1330, 700, 1.55], [who, 1390, 705, 1.6]]);
    const kn = kf(t, [[cut - 0.45, -52], [cut + 0.05, 4], [cut + 0.5, 6], [cake - 0.1, -30], [cake + 0.6, -30]], eio),
      gap = pr(t, cut, cut + 0.12) * (1 - pr(t, cut + 0.55, cut + 0.95, back)),
      d1 = pr(t, ups, fir),
      f = (x: number) => (1 - 0.35 * step(x, 500) * d1 - 0.33 * step(x, 1090) * pr(t, fir + 0.1, dow) - 0.24 * step(x, 1450) * pr(t, dow, left)) * (1 - gap * Math.max(0, 1 - Math.abs(x - 985) / 130));
    return (
      <g>
        <Paint />
        <Place id="tabletop" v={v} d={1}>
          <Actor t={t} id="teacherglass" x={490} y={1016} h={620} mood="calm" />
          <Actor t={t} id="mayorargue" x={840} y={1014} h={620} mood={t < cut + 0.1 ? 'proud' : 'shock'} lx={0.6} ly={0.8} under={undefined} />
          {t > cake + 0.5 && <Actor t={t} id="farmerask" x={1130} y={1014} h={620} mood="worry" ly={0.6} lx={0.3} />}
          <TableFront />
          <MiniSea t={t} p={1} />
          <Tab t={t} f={f} />
          <MiniHills p={1} />
          {t < cake + 0.6 && (
            <g>
              {/* icing on the river: she has been decorated for the occasion */}
              {[...Array(7)].map((_, i) => (
                <g key={i} transform={`translate(${800 + i * 62 + (i < 3 ? -1 : 1) * gap * 16} ${tableY(800 + i * 62) - 6}) scale(${popIn(t, L(4) - 0.2 + i * 0.05)})`} stroke={INKY} strokeWidth={3}>
                  <path d="M-15 8Q-18 -8 0 -12Q18 -8 15 8Z" fill="#fff" />
                  <circle cy={-15} r={7} fill="#e0562f" />
                </g>
              ))}
              <g transform={`translate(1004 484) rotate(${kn})`} stroke={INKY} strokeWidth={4.5} strokeLinejoin="round">
                <path d="M-15 40H15L20 352Q2 372 -15 356Z" fill="url(#wSilver)" />
                <path d="M-8 60V330" stroke="#fff" strokeWidth={5} />
                <rect x={-17} y={-34} width={34} height={82} rx={12} fill="url(#wLeather)" />
                {t > cut + 0.5 && [0, 1].map((i) => <path key={i} d={`M${i * 12 - 6} ${360 + ((t * 0.9 + i * 0.5) % 1) * 90}q-7 13 0 17q7 -4 0 -17`} fill="#45c5d4" strokeWidth={2} />)}
              </g>
              <path d="M986 470q18 -10 34 0l4 26q-20 10 -40 0Z" fill="#d79a67" stroke={INKY} strokeWidth={3.5} strokeLinejoin="round" />
              <Splash t={t} a={cut + 0.03} x={985} y={840} n={14} v={260} r={7} />
            </g>
          )}
          {t > cake + 0.3 && (
            <g>
              <MiniVillage p={popIn(t, cake + 0.35)} />
              <Glass t={t} x={342} y={646} s={0.72} level={mix(0.15, 1, d1)} />
              <MiniFields t={t} p={popIn(t, fir)} />
              <MiniCity t={t} p={popIn(t, dow - 0.5)} fill={0.8 * pr(t, dow - 0.3, dow + 0.5)} lit={0.4} />
              {on(t, ups - 0.1, fir + 0.3) && <path d="M330 840Q306 600 342 590" stroke="#45c5d4" strokeWidth={13} strokeLinecap="round" fill="none" />}
              <Crab t={t} x={1590} y={908} s={0.7} mood={t < dow + 0.5 ? 'proper' : 'sad'} ly={t > dow + 0.4 ? 1 : 0} lx={-0.6} />
              <Glass t={t} x={1500} y={912} s={0.42} level={0.1 * pr(t, dow + 0.4, left)} />
            </g>
          )}
        </Place>
        <Note t={t} a={ups - 0.05} b={dow - 0.05} x={620} y={940} s={54} c="#1c6fb0" fg="#fff">UPSTREAM</Note>
        <Note t={t} a={dow - 0.05} b={who} x={1130} y={960} s={54} c="#1c6fb0" fg="#fff">DOWNSTREAM</Note>
      </g>
    );
  }
  const v = fly(t, [[who, 960, 520, 1.1], [LE(4) + 0.6, 960, 560, 1.3]]);
  return (
    <g>
      <Paint />
      <Valley t={t} v={v} sign={false} />
      <River t={t} x={960} y={1120} s={1.35} mood={t < qua ? 'shock' : 'tired'} lx={Math.sign(Math.sin(t * 6))} lh={[-74, -318]} rh={[74, -318]} fat={0.8} />
      <Bank t={t} d={-1} a={who} q={pr(t, qua - 0.5, qua)} />
      <Bank t={t} d={1} a={who + 0.12} q={pr(t, qua - 0.4, qua + 0.1)} />
    </g>
  );
};

/* 5  Far too much, then hardly any */
const S5: React.FC<T> = ({t}) => {
  const rains = wd(5, 'rains,'),
    much = wd(5, 'much.'),
    by = wd(5, 'By') - 0.15,
    sum = wd(5, 'summer,'),
    crab = wd(5, 'crab'),
    cross = wd(5, 'cross'),
    dry = wd(5, 'dry'),
    knees = wd(5, 'knees.');
  const wetT = t < by;
  if (wetT) {
    const v = knock(fly(t, [[L(5) - 0.4, 1300, 640, 1.3], [rains - 0.1, 1340, 690, 1.42], [much, 1330, 660, 1.2], [by, 1330, 660, 1.18]]), t, rains, 14, 0.8),
      k = pr(t, rains - 0.9, rains + 0.15, back),
      big = pr(t, wd(5, 'far') - 0.1, much, eio);
    return (
      <g>
        <Paint />
        <City t={t} v={v}>
          {/* the brown flood */}
          <path d={`M1230 1200C${1190 - big * 150} 1090 ${1130 - big * 120} 960 ${1190 - big * 90} ${850 - big * 40}C${1240 - big * 60} ${770 - big * 50} 1390 ${742 - big * 40} 1530 ${712 - big * 20}C1630 690 1720 690 2040 676V1200Z`} fill="url(#wMud)" stroke="#fff" strokeWidth={8} opacity={pr(t, rains - 1, rains - 0.2) * 0.95} />
          {[...Array(12)].map((_, i) => {
            const q = (t * 0.55 + rnd(i * 3)) % 1;
            return t < rains - 0.7 ? null : <path key={i} d={`M${mix(1180, 1800, q)} ${mix(1080, 720, q) - rnd(i) * 130 * (1 - q)}q24 -14 48 0t48 0`} stroke="#fff" strokeWidth={6 - q * 3} fill="none" strokeLinecap="round" opacity={0.8} />;
          })}
          <Pearl o={pr(t, rains - 0.8, rains)} h={640} />
          {t < rains - 0.55 && (
            <River t={t} x={1450} y={1020 + pr(t, rains - 1, rains - 0.55, ei) * 520} s={1.12} up={pr(t, L(5) - 0.3, L(5) + 0.25, back)} mood={t < wd(5, 'timing') + 0.2 ? 'smile' : 'sorry'} lx={t < wd(5, 'timing') ? 0 : -0.6} ly={0.6} lh={[-60, -168]} rh={[62, -168]}>
              <Clock x={0} y={-150} r={82 * popIn(t, wd(5, 'timing') - 0.35)} m={t * 95} />
            </River>
          )}
          {t > rains - 0.85 && <River t={t} x={1450} y={mix(1500, 1060, k)} s={mix(1.0, 1.55, big)} fat={mix(1.05, 1.4, big)} mud mood={t < rains ? 'calm' : t < much - 0.2 ? 'shock' : 'sorry'} lx={-0.5} lh={[-170, -300 + Math.sin(t * 9) * 22]} rh={[170, -300 - Math.sin(t * 9) * 22]}>
            <g transform={`translate(6 -424) rotate(${10 + sn(t, 0.9) * 7}) scale(.62)`}>
              <Chair x={0} y={0} s={1} />
            </g>
          </River>}
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${mix(1130, 1700, (t * 0.35 + i * 0.27) % 1)} ${1010 - i * 46}) rotate(${sn(t, 1.4, i * 0.3) * 14}) scale(${pr(t, rains, rains + 0.4)})`}>
              {i % 2 ? <Leaf x={0} y={0} r={26} c="#7fbf52" /> : <Bucket x={0} y={10} s={0.6} a={70} />}
            </g>
          ))}
        </City>
        <Shower t={t} o={pr(t, rains - 0.8, rains)} sky={0} />
        <Note t={t} a={rains - 0.05} b={by} x={420} y={190} s={64} c="#ffffff">JULY: the rains</Note>
        <Pop t={t} a={wd(5, 'far')} b={by} x={470} y={400} s={110} c="#ffe27a">Too much!</Pop>
        <Wash t={t} a={by} />
      </g>
    );
  }
  const v = fly(t, [[by, 1330, 720, 1.3], [sum + 0.3, 1340, 800, 1.6], [crab, 1330, 850, 2.0], [LE(5) + 0.6, 1350, 860, 2.35]]),
    w = pr(t, crab - 0.3, knees, eio),
    look = on(t, crab + 0.05, cross - 0.1);
  return (
    <g>
      <Paint />
      <City
        t={t}
        v={v}
        low={1}
        front={
          <g>
            <River t={t} x={1590} y={1004} s={0.38} fat={0.62} mood="tired" lx={-0.7} ly={0.4} lh={[-90, -30]} rh={[90, -30]} />
            <Crab t={t} x={kf(t, [[by, 1150], [crab, 1215], [cross - 0.1, 1222], [dry, 1376], [knees + 0.8, 1440]])} y={852 - hop(t, cross + 0.1, dry, 40)} s={0.58} walk={look ? 0 : 1} mood={t < dry ? 'proper' : 'proud'} lx={look ? (t < crab + 0.3 ? -1 : 1) : 0.7} />
          </g>
        }
      />
      <rect width={1920} height={1080} fill="#fff0b8" opacity={0.16 + 0.03 * sn(t, 2.4)} />
      <Shimmer t={t} y0={300} y1={1000} n={14} c="#ffffff" o={0.35} />
      <Note t={t} a={sum - 0.15} x={420} y={190} s={64} c="#ffe27a">MAY: the summer</Note>
      <Pop t={t} a={dry - 0.1} x={450} y={400} s={100} c="#ffffff">Hardly any</Pop>
      <Wash t={t} a={by} />
    </g>
  );
};

/* 6  A dam out of files */
const Page: React.FC<{t: number; s: string; c: string; mood?: 'cool' | 'thirsty'; children?: any}> = ({t, s, c, mood, children}) => (
  <g stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-74} y={-172} width={148} height={172} rx={10} fill="#fffdf6" />
    <path d="M-74 -128V-162Q-74 -172 -64 -172H64Q74 -172 74 -162V-128Z" fill={c} />
    {[-40, 0, 40].map((x) => <path key={x} d={`M${x} -184v22`} strokeWidth={7} />)}
    <Word x={0} y={-88} s={42} c="#24404f">{s}</Word>
    {mood === 'cool' ? (
      <path d="M-40 -62h32v10q-16 14 -32 0ZM8 -62h32v10q-16 14 -32 0ZM-8 -58h16M-16 -24Q0 -12 18 -28" fill="#33475a" />
    ) : (
      <g>
        {[-22, 22].map((x) => <circle key={x} cx={x} cy={-54} r={7 * (1 - 0.9 * (Math.floor(t * 0.7 + x) % 4 === 0 && (t * 0.7) % 1 < 0.1 ? 1 : 0))} fill={INKY} strokeWidth={2} />)}
        <path d="M-12 -26Q0 -18 12 -26" fill="none" />
      </g>
    )}
    {children}
  </g>
);
const S6: React.FC<T> = ({t}) => {
  const dam = wd(6, 'dam,"'),
    built = wd(6, 'built'),
    elev = wd(6, 'eleven'),
    files = wd(6, 'files.'),
    wall = wd(6, 'wall') - 0.2,
    acr = wd(6, 'across'),
    beh = wd(6, 'Behind'),
    res = wd(6, 'reservoir,'),
    july = wd(6, 'July'),
    may = wd(6, 'May.'),
    cut3 = wd(6, 'water') - 0.15;
  if (t < wall) {
    const n = kf(t, [[built - 0.35, 0], [built + 0.1, 1], [elev, 4], [files + 0.25, 8], [files + 1, 8]], (x) => x);
    let v = fly(t, [[L(6) - 0.4, 860, 640, 1.3], [dam, 800, 650, 1.5], [built + 0.3, 760, 690, 1.62], [wall, 730, 700, 1.75]]);
    for (let i = 1; i <= 8; i++) v = knock(v, t, kf(i, [[1, built + 0.1], [4, elev], [8, files + 0.25]], (x) => x), 5, 0.2);
    const block = 1 - 0.8 * pr(t, built, files);
    return (
      <g>
        <Paint />
        <Place id="tabletop" v={v} d={1}>
          <Actor t={t} id="eshashow" x={520} y={1010} h={620} mood="calm" lx={0.9} ly={0.4} />
          <Actor t={t} id="mayorbuild" x={880} y={1010} h={620} mood={t < built ? 'happy' : 'proud'} say={say(t, wd(6, '"So,'), dam + 0.4)} lx={-0.5} ly={t > built ? 0.8 : 0} />
          <TableFront />
          <MiniSea t={t} p={1} />
          <Tab t={t} f={(x) => mix(1, block, step(x, 740, 20))} />
          <MiniHills p={1} />
          <MiniVillage p={1} />
          <MiniFields t={t} p={1} gold={0.4} />
          {[0, 1, 2, 3].map((i) => <Poof key={i} t={t} a={mix(built + 0.1, files + 0.25, i / 3)} x={700 + (i % 2) * 40} y={905} r={96} n={9} c="#fffaf0" seed={i} />)}
          <FilesDam t={t} n={n} x={706} y={908} s={1.05} face={t > files} />
          <River t={t} x={520} y={866} s={0.36} mood={t < built ? 'calm' : 'shock'} lx={1} ly={-0.3} />
        </Place>
        <Pop t={t} a={dam - 0.05} b={built + 0.4} x={1450} y={170} s={130} c="#ffd23a">a dam</Pop>
        <Note t={t} a={elev - 0.05} x={1590} y={150} s={48}>11 years of files</Note>
      </g>
    );
  }
  if (t < cut3) {
    const up = pr(t, wall + 0.05, acr + 0.35, eio),
      v = knock(fly(t, [[wall, 1060, 640, 1.3], [acr + 0.3, 1060, 600, 1.12], [res, 960, 560, 1.06], [cut3, 960, 560, 1.12]]), t, acr + 0.3, 14);
    return (
      <g>
        <Paint />
        <Valley t={t} v={v} top={mix(1180, 850, up)} lake={pr(t, beh - 0.2, cut3 + 0.2, eio) * 0.62} face={t > acr + 0.5 ? 'calm' : 'shut'} fx={1130} />
        <Pop t={t} a={res} b={cut3 + 0.1} x={960} y={150} s={120} c="#ffffff">reservoir</Pop>
        <Wash t={t} a={cut3} />
      </g>
    );
  }
  const v = fly(t, [[cut3, 1000, 640, 1.12], [july, 1010, 660, 1.25], [may, 960, 660, 1.3], [LE(6) + 0.6, 960, 660, 1.36]]),
    bob = sn(t, 2.6) * 7,
    in5 = pr(t, wd(6, 'for') - 0.4, may + 0.1, eio),
    gx = pr(t, may + 0.15, may + 0.6);
  return (
    <g>
      <Paint />
      <Valley
        t={t}
        v={v}
        top={1010}
        lake={0.6}
        face={null}
        sign={false}
        front={
          <g>
            <River t={t} x={1330} y={850} s={0.72} mood="smile" lx={-1} base />
            <Ripples t={t} x={900} y={868} w={190} />
            <g transform={`translate(900 ${858 + bob}) rotate(${sn(t, 3.4) * 1.6})`}>
              <ellipse cx={0} cy={6} rx={176} ry={26} fill="#ffe27a" stroke={INKY} strokeWidth={5} />
              <ellipse cx={0} cy={0} rx={150} ry={18} fill="#fff3c0" stroke={INKY} strokeWidth={3} />
              <path d="M-110 -6L70 -34M-70 -4L-116 -128M56 -4L74 -40" stroke="#b98a5a" strokeWidth={12} strokeLinecap="round" />
              <g transform={`translate(-22 -14) rotate(${-13}) scale(${popIn(t, cut3 + 0.15)})`}>
                <Page t={t} s="JULY" c="#45b7d4" mood="cool" />
              </g>
              <g transform="translate(150 -4)">
                <path d="M0 0V-250" stroke={INKY} strokeWidth={9} />
                <path d="M-110 -226Q0 -330 110 -226Q55 -246 0 -226Q-55 -246 -110 -226Z" fill="#f0705a" stroke={INKY} strokeWidth={5} strokeLinejoin="round" />
              </g>
            </g>
            <g transform={`translate(${mix(200, 560, in5)} ${880 - bob * 0.8}) rotate(${sn(t, 1.4) * 5 * (1 - in5)})`}>
              <Ripples t={t} x={0} y={-10} w={110} />
              <g transform="translate(0 -4)"><Page t={t} s="MAY" c="#f2a13a" /></g>
              <path d="M-112 -20Q0 14 112 -20Q120 16 0 24Q-120 16 -112 -20Z" fill="#f0705a" stroke={INKY} strokeWidth={5} strokeLinejoin="round" />
              <path d="M-76 -9L-70 16M-8 -3V22M66 -7L62 17" stroke="#fff" strokeWidth={13} />
            </g>
            <Glass t={t} x={mix(790, 694, gx)} y={mix(858, 842, gx) + bob} s={0.8} level={0.9} a={-6 * gx} />
          </g>
        }
      />
      <Pop t={t} a={july} x={960} y={130} s={76}>July’s water waits for May</Pop>
      <Wash t={t} a={cut3} />
    </g>
  );
};

/* 7  What one wall can do */
const Turbine: React.FC<{t: number; x: number; y: number; r: number; sp: number}> = ({t, x, y, r, sp}) => (
  <g transform={`translate(${x} ${y})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <circle r={r * 1.22} fill="#eef4f7" />
    <circle r={r * 1.1} fill="#bfe9ee" strokeWidth={3} />
    <g transform={`rotate(${sp * 420})`}>
      {[...Array(8)].map((_, i) => (
        <path key={i} transform={`rotate(${i * 45})`} d={`M0 0Q${r * 0.5} ${-r * 0.35} ${r * 0.98} ${-r * 0.12}Q${r * 0.6} ${r * 0.18} 0 ${r * 0.1}Z`} fill={i % 2 ? 'url(#wGold)' : '#ffd97a'} strokeWidth={4} />
      ))}
      <circle r={r * 0.2} fill="#33475a" />
    </g>
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const look = wd(7, 'Look'),
    can = wd(7, 'Canals') - 0.2,
    fields = wd(7, 'fields.'),
    tap = wd(7, 'Taps') - 0.2,
    city = wd(7, 'city.'),
    el = wd(7, 'Electricity,') - 0.2,
    fall = wd(7, 'falling'),
    many = wd(7, 'Many') - 0.15,
    one = wd(7, 'one', 2),
    multi = wd(7, 'multi-purpose');
  let shot;
  if (t < can) {
    const v = fly(t, [[L(7) - 0.4, 960, 560, 1.06], [can, 1120, 700, 1.36]]);
    shot = <Valley t={t} v={v} top={720} lake={0.66} face="proud" fx={1130} tie sign={false} />;
  } else if (t < tap) {
    const w = pr(t, can + 0.1, fields + 0.2, eio),
      v = fly(t, [[can, 960, 660, 1.25], [tap, 990, 600, 1.1]]);
    shot = (
      <Farm t={t} v={v} wet={w} dry={1 - pr(t, fields - 0.3, fields + 0.4)}>
        {t > fields - 0.5 &&
          [...Array(96)].map((_, i) => {
            const y = 730 + Math.floor(i / 24) * 105,
              s = (y - 480) / 600;
            return <Wheat key={i} t={t} x={1130 + (i % 24) * 42 + rnd(i) * 30 + (y - 730) * 0.25} y={y + 40} h={220 * s * pr(t, fields - 0.45 + rnd(i) * 0.4, fields + 0.1 + rnd(i) * 0.5, back)} seed={i} c={pr(t, fields + 0.2, tap)} />;
          })}
        <Actor t={t} id="farmerme" x={600} y={1290 - hop(t, fields - 0.1, fields + 0.4, 60)} h={860} mood={t < fields - 0.2 ? 'calm' : 'laugh'} lx={0.8} flip={false} />
      </Farm>
    );
  } else if (t < el) {
    const v = fly(t, [[tap, 640, 740, 1.5], [el, 700, 640, 1.2]]),
      flow = pr(t, tap + 0.25, tap + 0.5);
    shot = (
      <City t={t} v={v}>
        {/* a drink for every roof */}
        {[[884, 800, 1], [560, 700, 0.6], [350, 445, 0.5], [780, 660, 0.4]].map(([x, y, s], i) => {
          const a = tap + 0.1 + i * 0.22,
            k = popIn(t, a),
            f = pr(t, a + 0.2, a + 0.4);
          return k <= 0 ? null : (
            <g key={i} transform={`translate(${x} ${y}) scale(${s * k})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
              {f > 0 && <path d={`M46 -30Q40 30 ${44 + sn(t, 0.5) * 3} ${-30 + 116 * f}H76Q82 30 74 -30Z`} fill="url(#wWater)" stroke={DEEP} strokeWidth={4} />}
              <path d="M-90 -92H20Q78 -92 78 -30H42Q42 -56 16 -56H-90Z" fill="url(#wGold)" />
              <rect x={-104} y={-106} width={26} height={64} rx={6} fill="url(#wGold)" />
              <path d="M-14 -92V-124M-50 -126H22" strokeWidth={15} stroke={INKY} strokeLinecap="round" />
              <path d="M-48 -126H20" strokeWidth={7} stroke="#ffd97a" strokeLinecap="round" />
              {f > 0.9 && <Ripples t={t} x={60} y={92} w={46} />}
              <Bucket x={60} y={148} s={1.05} full={f > 0.8 ? 1 : 0} />
            </g>
          );
        })}
        <Actor t={t} id="mayorme" x={1240} y={1450} h={900} mood="happy" lx={-0.8} />
        {flow > 0 && null}
      </City>
    );
  } else if (t < many) {
    const v = fly(t, [[el, 740, 540, 1.24], [fall, 760, 590, 1.2], [many, 1010, 560, 1.06]]),
      sp = Math.max(0, t - fall + 0.2),
      flow = pr(t, el + 0.1, fall + 0.1),
      lit = (i: number) => (t > fall + 0.35 + i * 0.14 ? 1 : 0);
    shot = (
      <Place id="fields" v={v} d={1}>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#eaf7ff" opacity={0.25} />
        {/* the lake behind the wall, cut open */}
        <path d={`M-140 ${392}q50 ${sn(t, 2) * 8} 100 0t100 0t100 0t100 0t100 0H470V1140H-140Z`} fill="url(#wLake)" stroke="#fff" strokeWidth={8} />
        <path d="M-140 1160V880Q200 850 430 900H2060V1160Z" fill="url(#wEarth)" stroke={INKY} strokeWidth={5} />
        <Stream t={t} pts={[[770, 916, 34], [900, 926, 32], [1100, 930, 30], [1400, 926, 30], [1750, 930, 32], [2060, 930, 32]]} p={pr(t, fall, fall + 0.5)} speed={300} />
        <path d="M430 250H540Q560 560 760 930V980H430Z" fill="url(#wWall)" stroke="#6d6353" strokeWidth={7} strokeLinejoin="round" />
        <path d="M424 250H548V286H424Z" fill="#fdf8ee" stroke="#6d6353" strokeWidth={6} />
        <path d="M430 470L640 830" stroke="#6d6353" strokeWidth={74} strokeLinecap="butt" />
        <path d="M430 470L640 830" stroke="#dff3f6" strokeWidth={60} />
        <path d={`M430 470L${mix(430, 640, flow)} ${mix(470, 830, flow)}`} stroke="#45c5d4" strokeWidth={60} />
        {flow > 0.5 && [-14, 8].map((q) => <path key={q} d={`M${430 + q} 470L${640 + q} 830`} stroke="#fff" strokeWidth={7} strokeDasharray="40 50" strokeDashoffset={-t * 520 - q * 4} />)}
        <Turbine t={t} x={668} y={868} r={78} sp={sp} />
        <River t={t} x={230} y={404} s={0.6} mood="smile" lx={1} />
        {/* wires to the houses */}
        {[840, 1180, 1520].map((x, i) => (
          <g key={x} stroke="#5b6872" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={`M${x - 36} 890L${x} 470L${x + 36} 890M${x - 26} 770L${x + 22} 640M${x + 26} 770L${x - 22} 640M${x - 62} 540H${x + 62}`} />
            <path d={`M${i ? x - 340 : 690} ${i ? 540 : 800}Q${x - 170} ${i ? 610 : 720} ${x} 540`} stroke="#33475a" strokeWidth={5} />
            {t > fall && <circle cx={mix(i ? x - 340 : 690, x, (t * 1.6 + i * 0.3) % 1)} cy={(() => { const q = (t * 1.6 + i * 0.3) % 1, y0 = i ? 540 : 800, y1 = i ? 610 : 720; return (1 - q) * (1 - q) * y0 + 2 * q * (1 - q) * y1 + q * q * 540; })()} r={13} fill="#ffd23a" stroke="#fff" strokeWidth={5} />}
          </g>
        ))}
        {[960, 1080, 1300, 1420, 1650, 1780].map((x, i) => (
          <g key={x}>
            {lit(i) > 0 && <circle cx={x} cy={840} r={105 + sn(t, 1.2, i * 0.2) * 5} fill="#ffe27a" opacity={0.42} />}
            <House x={x} y={892 - (i % 2) * 4} s={1.35} lit={lit(i)} />
          </g>
        ))}
        <path d={`M1520 540Q1660 600 1800 ${780}`} stroke="#33475a" strokeWidth={5} fill="none" />
      </Place>
    );
  } else {
    const v = fly(t, [[many, 1130, 760, 1.32], [multi + 0.2, 1130, 740, 1.24], [LE(7) + 0.6, 1130, 740, 1.3]]);
    const tray = (i: number, icon: any) => {
      const d = i - 1.5,
        k = popIn(t, many + 0.25 + i * 0.2),
        x = 1130 + d * 265,
        y = 640 - (i === 1 || i === 2 ? 60 : 0) + sn(t, 2.2, i * 0.2) * 5;
      return (
        <g key={i} opacity={k > 0 ? 1 : 0}>
          <path d={`M${1130 + (d < 0 ? -190 : 190)} 900Q${x + d * 20} ${880} ${mix(1130, x, k)} ${mix(880, y + 24, k)}`} stroke="#6d6353" strokeWidth={36} fill="none" strokeLinecap="round" />
          <path d={`M${1130 + (d < 0 ? -190 : 190)} 900Q${x + d * 20} ${880} ${mix(1130, x, k)} ${mix(880, y + 24, k)}`} stroke="#efe7d6" strokeWidth={24} fill="none" strokeLinecap="round" />
          <g transform={`translate(${x} ${y}) scale(${k})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
            {icon}
            <ellipse cx={0} cy={8} rx={104} ry={17} fill="url(#wSilver)" />
          </g>
        </g>
      );
    };
    shot = (
      <Valley
        t={t}
        v={v}
        top={760}
        lake={0.66}
        face="proud"
        fx={1130}
        tie
        sign={false}
        front={
          <g>
            {tray(0, <g>{[-40, -14, 12, 38].map((x, i) => <Wheat key={x} t={t} x={x} y={2} h={118 + (i % 2) * 20} seed={i} />)}</g>)}
            {tray(1, <g transform="translate(-20 4)"><path d="M-44 -96H10Q50 -96 50 -50H22Q22 -70 6 -70H-44Z" fill="url(#wGold)" /><path d="M36 -40q-17 30 0 38q17 -8 0 -38" fill="#45c5d4" /><path d="M-16 -96V-116M-40 -118H8" strokeWidth={11} strokeLinecap="round" /></g>)}
            {tray(2, <g transform="translate(0 0)"><circle cy={-78} r={62} fill="#ffe27a" opacity={0.5} stroke="none" /><path d="M-20 -30V-44Q-44 -62 -44 -88Q-42 -128 0 -130Q42 -128 44 -88Q44 -62 20 -44V-30Z" fill="#ffd23a" /><path d="M-19 -30H19V-8H-19ZM-19 -19H19M-14 -84L-4 -62L6 -84L16 -62" fill="#c9dbe6" /></g>)}
            {tray(3, <g><path d="M-86 2C-84 -70 -40 -118 20 -110C56 -104 70 -74 52 -56C44 -74 14 -70 14 -44C16 -20 50 -6 88 2Z" fill="url(#wWater)" /><path d="M-60 -10Q-50 -70 0 -88" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M40 -128L92 -108V-70Q90 -36 58 -20Q28 -38 26 -72V-108Z" fill="#fffaf0" transform="translate(6 12) scale(.8)" /></g>)}
          </g>
        }
      />
    );
  }
  return (
    <g>
      <Paint />
      {shot}
      <Note t={t} a={can + 0.25} b={tap - 0.05} x={1450} y={150} s={58} c="#fffaf0">water for the fields</Note>
      <Note t={t} a={tap + 0.25} b={el - 0.05} x={1400} y={150} s={58} c="#fffaf0">water for the city</Note>
      <Note t={t} a={el + 0.2} b={many - 0.05} x={1300} y={150} s={58} c="#ffe27a">electricity</Note>
      <Pop t={t} a={multi} x={960} y={130} s={98} c="#ffd23a">multi-purpose project</Pop>
      <Wash t={t} a={can} />
      <Wash t={t} a={tap} />
      <Wash t={t} a={el} />
      <Wash t={t} a={many} />
    </g>
  );
};

/* 8  Everybody clapped, but */
const S8: React.FC<T> = ({t}) => {
  const clap = wd(8, 'clapped.'),
    crab = wd(8, 'Even') - 0.05,
    but = wd(8, 'But') - 0.05,
    stand = wd(8, 'standing'),
    chair = wd(8, 'chair,'),
    shoes = wd(8, 'holding');
  if (t < crab) {
    const v = fly(t, [[L(8) - 0.4, 960, 640, 1.2], [crab, 960, 620, 1.34]]),
      b = Math.abs(Math.sin(t * 15));
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} m={702}>
          <Actor t={t} id="farmerclap" x={640} y={1080 - b * 7} h={730} mood="laugh" flip sq={b * 0.012} />
          <Actor t={t} id="mayorme" x={980} y={1080} h={730} mood="proud" />
          <Actor t={t} id="farmerclap" x={0} y={-900} h={10} o={0} />
          <Actor t={t} id="eshaform" x={1330} y={1080} h={730} mood="happy" lx={-0.8} flip />
          <FrontTable>
            <FilesDam t={t} n={8} x={960} y={900} s={1} />
          </FrontTable>
          {[0, 1, 2, 3, 4].map((i) => {
            const q = (t * 4.8 + i * 0.2) % 1;
            return <path key={i} transform={`translate(${731} ${560}) rotate(${-90 + i * 42})`} d={`M${50 + q * 26} 0h${26 * (1 - q)}`} stroke="#f0a030" strokeWidth={8} strokeLinecap="round" opacity={1 - q} />;
          })}
        </Hall>
        <Confetti t={t} a={clap - 0.25} x={960} y={620} n={80} v={1500} life={2.4} />
      </g>
    );
  }
  if (t < but) {
    const v = fly(t, [[crab, 1000, 790, 1.75], [but, 1000, 780, 2.0]]);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} m={702}>
          <FrontTable>
            <FilesDam t={t} n={8} x={1290} y={900} s={1} />
          </FrontTable>
          <Crab t={t} x={1000} y={888 - Math.abs(Math.sin(t * 17)) * 5} s={1.15} mood={t < wd(8, 'built') - 0.1 ? 'joy' : 'proud'} clap={1} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const q = (t * 5.4 + i * 0.17) % 1;
            return <path key={i} transform={`translate(1000 ${618}) rotate(${-150 + i * 24})`} d={`M${46 + q * 30} 0h${24 * (1 - q)}`} stroke="#f0a030" strokeWidth={7} strokeLinecap="round" opacity={1 - q} />;
          })}
        </Hall>
      </g>
    );
  }
  const v = fly(t, [[but, 1000, 800, 1.9], [wd(8, 'teacher') + 0.1, 640, 960, 2.1], [chair - 0.1, 640, 740, 1.5], [shoes, 640, 560, 1.36], [LE(8) + 0.9, 640, 520, 1.6]], 0.7),
    water = <path d={`M-120 ${956 + sn(t, 3) * 3}q60 ${-10 + sn(t, 2) * 5} 120 0t120 0t120 0t120 0t120 0t120 0t120 0Q1130 975 1030 1030Q860 1110 600 1110H-120Z`} fill="url(#wLake)" stroke="#fff" strokeWidth={7} opacity={0.95} />;
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} m={704}>
        {water}
        <Ripples t={t} x={640} y={1024} w={150} />
        <Chair x={640} y={1040} s={1.36} />
        <ellipse cx={640} cy={816} rx={76} ry={10} fill="#4a3528" opacity={0.2} />
        <Actor t={t} id="teachershoes" x={640} y={834} h={560} mood={t < shoes ? 'worry' : 'calm'} lx={t < shoes ? 0.3 : 0} ly={t < stand ? 0.9 : 0}
        >
          <Shoe x={62} y={250} s={1.5} a={6 + sn(t, 2.2) * 3} />
          <Shoe x={592} y={250} s={1.5} a={-6 + sn(t, 2.2, 0.3) * 3} flip />
        </Actor>
        <path d={`M430 1032q26 -10 52 0t52 0t52 0t52 0t52 0t52 0t52 0t52 0`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        <River t={t} x={1000} y={1010} s={0.95} mood="sorry" lx={-1} lh={[-60, -214]} rh={[70, -200]} />
      </Hall>
    </g>
  );
};

/* 9  Where the water has to lie */
const Boat: React.FC<{t: number; x: number; y: number; s: number; k: number}> = ({t, x, y, s, k}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.8, k * 0.3) * 4}) rotate(${sn(t, 3.4, k * 0.2) * 1.6}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    {k === 0 && (
      <g>
        <rect x={-92} y={-162} width={86} height={128} fill="#a86b3c" />
        <path d="M-49 -162V-34M-60 -102v14M-38 -102v14" />
        <path d="M14 -34V-86Q50 -104 88 -86V-34Z" fill="#f0a59a" />
        <path d="M14 -62Q50 -78 88 -62" fill="none" />
      </g>
    )}
    {k === 1 && (
      <g>
        <path d="M-88 -30L-66 -160M88 -30L66 -160" stroke="#b98a5a" strokeWidth={9} />
        <rect x={-84} y={-168} width={168} height={104} fill="#2f5d4c" />
        <Word x={0} y={-102} s={44} c="#fff">A B C</Word>
      </g>
    )}
    {k === 2 && (
      <g>
        <path d="M-60 -34L-68 -76H-12L-20 -34Z" fill="#c96a45" />
        <path d="M-40 -76Q-44 -110 -38 -132" fill="none" stroke="#6b4a2c" strokeWidth={8} />
        <path d="M-78 -124Q-84 -168 -38 -174Q8 -170 2 -126Q-36 -104 -78 -124Z" fill="url(#wLeaf)" />
        <rect x={16} y={-84} width={74} height={50} rx={6} fill="#e8604c" />
        <path d="M38 -84v-14h30v14M16 -62H90" fill="none" />
      </g>
    )}
    <path d="M-150 -44H150Q128 12 84 14H-84Q-128 12 -150 -44Z" fill="#c98a52" />
    <path d="M-138 -20H138" stroke="#8a5a30" />
    <path d={`M-150 20q30 -10 60 0t60 0t60 0t60 0t60 0`} stroke="#fff" fill="none" strokeWidth={6} />
  </g>
);
const S9: React.FC<T> = ({t}) => {
  const lie = wd(9, 'lie'),
    vil = wd(9, 'village.'),
    sch = wd(9, 'school,'),
    man = wd(9, 'mango'),
    road = wd(9, 'road'),
    fam = wd(9, 'Families') - 0.2,
    work = wd(9, 'work.'),
    he = wd(9, 'He') - 0.15,
    rai = wd(9, 'raised');
  if (t < fam) {
    const v = fly(t, [[L(9) - 0.4, 960, 570, 1.08], [lie, 940, 580, 1.12], [vil, 680, 660, 1.4], [sch + 0.4, 640, 720, 1.72], [man + 0.3, 500, 760, 1.8], [road + 0.3, 420, 760, 1.7], [fam, 440, 740, 1.6]], 0.6),
      lake = kf(t, [[L(9), 0.28], [lie + 0.5, 0.42], [vil, 0.6], [sch, 0.76], [road + 0.5, 1], [fam + 1, 1]], (x) => x);
    return (
      <g>
        <Paint />
        <Valley t={t} v={v} top={940} lake={lake} face={null}
          front={
            <g stroke={INKY} strokeWidth={5} strokeLinejoin="round">
              <path d={`M236 ${lake > 0.6 ? 862 : 900}V770`} strokeWidth={17} />
              <path d={`M236 ${lake > 0.6 ? 860 : 898}V770`} strokeWidth={8} stroke="#b98a5a" />
              <path d="M150 772H300L334 800L300 828H150Z" fill="#fffaf0" />
              <Word x={232} y={812} s={34} c="#24404f">HOME</Word>
              {lake > 0.6 && <Ripples t={t} x={236} y={862} w={60} />}
            </g>
          }
        />
        <Note t={t} a={sch} b={man - 0.05} x={960} y={960} s={50}>the school</Note>
        <Note t={t} a={man} b={road - 0.05} x={960} y={960} s={50}>the mango trees</Note>
        <Note t={t} a={road} b={fam} x={960} y={960} s={50}>the road home</Note>
      </g>
    );
  }
  if (t < he) {
    const v = fly(t, [[fam, 620, 700, 1.5], [he, 720, 700, 1.36]], 0.6),
      go = pr(t, fam, he + 0.5, lin);
    return (
      <g>
        <Paint />
        <Valley t={t} v={v} top={1040} lake={1} face={null}
          front={
            <g>
              {[0, 1, 2].map((k) => <g key={k}><Ripples t={t} x={430 + k * 330 + go * 190} y={900 - (k % 2) * 40} w={150} o={0.5} /><Boat t={t} x={430 + k * 330 + go * 190} y={890 - (k % 2) * 40} s={1} k={k} /></g>)}
            </g>
          }
        />
        <Note t={t} a={wd(9, 'houses,') - 0.1} b={he} x={620} y={170} s={58}>homes lost</Note>
        <Note t={t} a={work - 0.1} b={he} x={1240} y={170} s={58}>work lost</Note>
      </g>
    );
  }
  if (t < rai - 0.25) {
    const v = fly(t, [[he, 960, 620, 1.45], [rai, 960, 610, 1.56]], 0.5);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} m={712}>
          <Actor t={t} id="farmerclap" x={620} y={1080} h={700} mood="sad" lx={-0.4} ly={0.5} />
          <Actor t={t} id="mayorme" x={960} y={1080} h={700} mood="worry" lx={-0.8} />
          <Actor t={t} id="eshashow" x={1290} y={1070} h={700} mood="worry" lx={-0.9} />
          <FrontTable />
        </Hall>
      </g>
    );
  }
  const v = fly(t, [[rai - 0.25, 965, 560, 1.32], [LE(9) + 0.9, 965, 520, 1.62]], 0.4);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} m={712}>
        <Shade x={960} y={1040} w={130} />
        <Actor t={t} id="teacherhand" x={960} y={1046} h={700} mood="calm" />
      </Hall>
    </g>
  );
};

/* 10  The river suffered too */
const grains = (n: number, f: (i: number) => any) => [...Array(n)].map((_, i) => f(i));
const DamSide: React.FC<{t: number; x: number; d?: number; top?: number}> = ({t, x, d = 1, top = 120}) => (
  <g transform={`translate(${x} 0) scale(${d} 1)`} strokeLinejoin="round">
    <path d={`M0 ${top}H150Q190 600 420 1200H-20Z`} fill="url(#wWall)" stroke="#6d6353" strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M-6 ${top + 90 + i * 130}H${150 + i * 26 + i * i * 5}M${60 + (i % 2) * 40} ${top + 90 + i * 130}v130`} stroke="#a79c88" strokeWidth={4} opacity={0.6} />)}
    <path d={`M-14 ${top - 26}H168V${top + 16}H-14Z`} fill="#fdf8ee" stroke="#6d6353" strokeWidth={7} />
  </g>
);
const S10: React.FC<T> = ({t}) => {
  const suf = wd(10, 'suffered'),
    silt = wd(10, 'silt,'),
    feed = wd(10, 'feeds') - 0.2,
    now = wd(10, 'Now') - 0.15,
    sank = wd(10, 'sank'),
    wall = wd(10, 'wall,'),
    less = wd(10, 'less'),
    room = wd(10, 'room'),
    flood = wd(10, 'flood.');
  if (t < feed) {
    const v = fly(t, [[L(10) - 0.4, 900, 560, 1.12], [suf, 900, 560, 1.2], [silt, 940, 560, 1.28], [feed, 1000, 560, 1.36]]);
    const rx = mix(640, 1000, pr(t, L(10) - 0.3, feed + 0.4, lin));
    return (
      <g>
        <Paint />
        <Under t={t} v={v} flow={2.4}>
          {grains(44, (i) => {
            const lane = i % 11,
              ph = (rnd(i * 3) + t * 0.16) % 1,
              arc = i < 22;
            const x = arc ? rx - 330 + (i % 22) * 33 : ph * 2300 - 200,
              y = arc ? 800 - Math.sin(((i % 22) / 21) * Math.PI) * 0 - 60 * Math.abs(Math.sin(i * 1.7)) + sn(t, 1.9, i * 0.13) * 14 : 180 + lane * 66 + sn(t, 2.4, i * 0.2) * 18;
            return arc ? null : <Grain key={i} t={t} x={x} y={y} r={(arc ? 19 : 17) * popIn(t, wd(10, 'carries') - 0.4 + (i % 22) * 0.025)} seed={i} />;
          })}
          <River t={t} x={rx} y={860} s={1.25} mood={t < wd(10, 'She') ? 'tired' : 'smile'} lx={0.7} lh={[-190, -170 + sn(t, 1.6) * 10]} rh={[190, -170 - sn(t, 1.6) * 10]} a={5} />
          {grains(44, (i) => {
            const lane = i % 11,
              ph = (rnd(i * 3) + t * 0.16) % 1,
              arc = i < 22;
            const x = arc ? rx - 330 + (i % 22) * 33 : ph * 2300 - 200,
              y = arc ? 800 - Math.sin(((i % 22) / 21) * Math.PI) * 0 - 60 * Math.abs(Math.sin(i * 1.7)) + sn(t, 1.9, i * 0.13) * 14 : 180 + lane * 66 + sn(t, 2.4, i * 0.2) * 18;
            return !arc ? null : <Grain key={i} t={t} x={x} y={y} r={(arc ? 19 : 17) * popIn(t, wd(10, 'carries') - 0.4 + (i % 22) * 0.025)} seed={i} />;
          })}
        </Under>
        <Pop t={t} a={silt} b={feed} x={960} y={118} s={104} c="#ffd98a">silt = fine mud</Pop>
        <Wash t={t} a={feed} />
      </g>
    );
  }
  if (t < now) {
    const v = fly(t, [[feed, 960, 640, 1.15], [now, 980, 690, 1.35]]);
    return (
      <g>
        <Paint />
        <Farm t={t} v={v} wet={1}>
          {grains(90, (i) => {
            const a = feed + rnd(i) * 0.5,
              X = 120 + ((i * 173) % 1720),
              Y = 860 + (i % 4) * 60;
            if (X > 770 && X < 1140) return null;
            return (
              <g key={i}>
                <Wheat t={t} x={X + 10} y={Y} h={190 * pr(t, a + 0.35, a + 0.9, back) * (Y - 480) / 500} seed={i} c={0.9} />
                {i < 44 && <Grain t={t} x={mix(960, X, pr(t, a - 0.3, a + 0.4))} y={mix(640, Y, pr(t, a - 0.3, a + 0.4)) - hop(t, a - 0.3, a + 0.4, 190)} r={20} seed={i} />}
              </g>
            );
          })}
        </Farm>
        <Wash t={t} a={feed} />
        <Wash t={t} a={now} />
      </g>
    );
  }
  const v = fly(t, [[now, 960, 560, 1.06], [wall, 1040, 620, 1.2], [room, 1000, 600, 1.12], [LE(10) + 0.6, 1000, 590, 1.06]]),
    heap = pr(t, sank - 0.5, LE(10), lin),
    top = (x: number) => 930 - heap * 330 * Math.pow(cl((x - 560) / 850), 1.35);
  const pile: P[] = [[120, 1110], [300, 1030], [430, 966], ...[...Array(8)].map((_, i) => [550 + i * 127, top(550 + i * 127) + (i ? 0 : 6)] as P)];
  return (
    <g>
      <Paint />
      <Under t={t} v={v} flow={0.5}>
        {/* the bed rises: silt that will never reach the fields */}
        <path d={curve(pile) + 'V1160H120Z'} fill="#d9a04a" stroke="#7a4d18" strokeWidth={6} strokeLinejoin="round" />
        {grains(74, (i) => {
          const x = 1420 - Math.pow(rnd(i * 5), 1.2) * 760,
            y = top(x) + 14 + rnd(i * 7) * (980 - top(x)) * 0.9,
            a = now - 0.4 + rnd(i * 3) * (LE(10) - now),
            q = pr(t, a - 0.9, a, eio);
          return q <= 0 ? null : <Grain key={i} t={t} x={mix(120 + rnd(i) * 300, x, q)} y={mix(240 + rnd(i * 2) * 330, y, Math.pow(q, 2.2))} r={20} seed={i} />;
        })}
        {/* below the wall: clear, thin water and a lot of air */}
        <path d="M1560 -60H2040V1160H1840Z" fill="#dcf1fb" />
        <path d="M1700 760Q1840 660 2040 700V1160H1700Z" fill="url(#wLeaf)" />
        <path d={`M1780 ${962 + sn(t, 2) * 3}q40 -10 80 0t80 0t80 0V1160H1780Z`} fill="url(#wLake)" stroke="#fff" strokeWidth={6} />
        <DamSide t={t} x={1430} />
        <River t={t} x={760} y={mix(850, 740, heap)} s={0.82} mood={t < less ? 'sorry' : 'shock'} lx={0.9} ly={0.6} />
        {/* how much room is left */}
        {t > less - 0.1 && (
          <g strokeLinecap="round" strokeLinejoin="round" opacity={pr(t, less - 0.1, less + 0.2)}>
            {[0, 1].map((k) => <path key={k} d={`M1290 ${170}V${top(1290) - 26}M1262 206L1290 168L1318 206M1262 ${top(1290) - 62}L1290 ${top(1290) - 24}L1318 ${top(1290) - 62}`} stroke={k ? '#fffaf0' : INKY} strokeWidth={k ? 11 : 22} fill="none" />)}
          </g>
        )}
      </Under>
      <Pop t={t} a={less} x={690} y={180} s={84} c="#ffffff">less room for water</Pop>
      <Note t={t} a={sank} b={less} x={700} y={190} s={58} c="#ffe9b8">silt stays behind the wall</Note>
      <Wash t={t} a={now} />
      {flood > 0 && null}
    </g>
  );
};

/* 11  Then came a fish */
const S11: React.FC<T> = ({t}) => {
  const fish = wd(11, 'fish.'),
    up = wd(11, 'up'),
    lay = wd(11, 'lay'),
    eggs = wd(11, 'eggs.'),
    yr = wd(11, 'year,', 2) - 0.2,
    wall = wd(11, 'wall.'),
    kn = wd(11, 'knocked.'),
    cut3 = wd(11, 'She', 2) - 0.2;
  if (t < yr) {
    const v = fly(t, [[L(11) - 0.4, 1100, 560, 1.2], [up, 960, 560, 1.22], [yr, 900, 540, 1.3]]),
      fx = mix(2150, 1010, pr(t, fish - 0.75, fish + 0.45, eo)) - (t - fish) * 14;
    return (
      <g>
        <Paint />
        <Under t={t} v={v} flow={4}>
          <Fish t={t} x={fx} y={620} s={1.7} mood={t < lay ? 'calm' : 'happy'} swim={1} a={sn(t, 1.8) * 3} />
          {[0, 1, 2, 3].map((i) => {
            const q = (t * 0.7 + i * 0.25) % 1;
            return <circle key={i} cx={fx - 230 + i * 12} cy={600 - q * 330} r={8 + i * 3} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - q} />;
          })}
          {t > lay - 0.25 && (
            <g transform={`translate(700 330) scale(${popIn(t, lay - 0.2)})`} strokeLinejoin="round">
              <circle cx={130} cy={150} r={16} fill="#fff" stroke={INKY} strokeWidth={5} />
              <circle cx={90} cy={118} r={24} fill="#fff" stroke={INKY} strokeWidth={5} />
              <path d="M-190 -20C-220 -90 -150 -140 -90 -120C-50 -170 50 -170 80 -120C150 -140 210 -90 180 -20C200 50 130 100 70 80C30 120 -50 120 -80 80C-150 100 -210 40 -190 -20Z" fill="#fff" stroke={INKY} strokeWidth={6} />
              <path d="M-130 50Q0 88 126 50Q100 24 0 24Q-104 24 -130 50Z" fill="#e3b976" stroke={INKY} strokeWidth={4} />
              {[...Array(7)].map((_, i) => (
                <g key={i} transform={`translate(${-84 + i * 28} ${22 - (i % 2) * 24 - hop(t, eggs - 0.1 + i * 0.05, eggs + 0.25 + i * 0.05, 22)}) scale(${popIn(t, lay + i * 0.06)})`}>
                  <circle r={19} fill="#ffb27a" stroke={INKY} strokeWidth={4} />
                  <circle cx={-6} cy={-2} r={2.6} fill={INKY} /><circle cx={6} cy={-2} r={2.6} fill={INKY} />
                </g>
              ))}
            </g>
          )}
        </Under>
        <Note t={t} a={up} b={yr} x={960} y={950} s={58}>every year, upstream</Note>
      </g>
    );
  }
  const near = t >= cut3,
    ks = [kn, kn + 0.26, kn + 0.52],
    hit = Math.max(...ks.map((k) => (t > k - 0.1 && t < k + 0.12 ? 1 - Math.abs(t - k) / 0.12 : 0))),
    v = near ? fly(t, [[cut3, 520, 640, 1.75], [LE(11) + 0.9, 540, 640, 1.95]], 0.5) : fly(t, [[yr, 960, 560, 1.03], [wall + 0.2, 960, 560, 1.06], [cut3, 900, 580, 1.12]]);
  const fx = near ? 556 : mix(1500, 700, pr(t, yr, wall, eo));
  return (
    <g>
      <Paint />
      <Under t={t} v={v} flow={0.35}>
        <DamSide t={t} x={330} d={-1} top={near ? -200 : 60} />
        <path d="M330 -100V1140" stroke="#6d6353" strokeWidth={8} />
        {/* a little water is let out at the foot of the wall */}
        <rect x={262} y={842} width={72} height={64} fill="#6d6353" stroke={INKY} strokeWidth={4} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M344 ${852 + i * 11}Q640 ${842 + i * 16} ${900 + rnd(i) * 160} ${826 + i * 24}`} stroke="#f2fffd" strokeWidth={9 - Math.abs(i - 2) * 2} fill="none" strokeLinecap="round" strokeDasharray={`${60 + i * 14} ${50 + i * 9}`} strokeDashoffset={-t * 330} opacity={0.75} />
        ))}
        <Fish t={t} x={near ? fx - hit * 26 : fx} y={near ? 670 : 640} s={near ? 1.35 : 0.85} mood={near ? (t > ks[2] + 0.3 ? 'puzzled' : 'calm') : t > wall ? 'puzzled' : 'calm'} ly={near && t > ks[2] + 0.35 ? (t < ks[2] + 0.75 ? -0.9 : 0.7) : t > wall && !near ? -0.9 : 0} swim={near ? 0.2 : 1 - pr(t, wall - 0.4, wall)} fin={near ? [-138 - hit * 30, 20] : undefined} />
        {near &&
          ks.map((k, i) =>
            on(t, k, k + 0.6) ? (
              <g key={i} fill="none" stroke="#fffaf0" strokeWidth={9 * (1 - (t - k) / 0.6)}>
                {[-50, 0, 50].map((a) => <path key={a} transform={`translate(336 694) rotate(${a})`} d={`M${26 + (t - k) * 110} 0h34`} strokeLinecap="round" />)}
              </g>
            ) : null,
          )}
      </Under>
      {ks.map((k, i) => <Pop key={i} t={t} a={k} x={900 + i * 330} y={150 + (i % 2) * 40} s={78} c="#ffffff" r={-4 + i * 4}>knock</Pop>)}
    </g>
  );
};

/* 12  Good or bad? */
const S12: React.FC<T> = ({t}) => {
  const good = wd(12, 'good'),
    bad = wd(12, 'bad?'),
    har = wd(12, 'harvest'),
    so2 = wd(12, 'So', 2),
    giv = wd(12, 'gives,'),
    tak = wd(12, 'takes,'),
    who = wd(12, 'those') - 0.25,
    pay = wd(12, 'pay'),
    gain = wd(12, 'gain.');
  const DX = 706;
  if (t < who) {
    const v = fly(t, [[L(12) - 0.4, 720, 700, 1.24], [bad, DX + 14, 720, 1.42], [so2, DX + 14, 720, 1.42], [who, DX + 14, 715, 1.5]], 0.5),
      r = on(t, har - 0.1, so2 - 0.05) || on(t, giv - 0.45, tak - 0.45) ? 1 : 0,
      l = on(t, so2 - 0.05, giv - 0.45) || on(t, tak - 0.45, who) ? 1 : 0,
      g = pr(t, giv - 0.2, giv + 0.5, eio),
      k = pr(t, tak - 0.2, tak + 0.5, eio);
    const arm = (d: number, x: number, y: number) => (
      <g strokeLinecap="round" fill="none">
        <path d={`M${DX + d * 60} 820Q${DX + d * 150} ${730} ${x} ${y}`} stroke={INKY} strokeWidth={30} />
        <path d={`M${DX + d * 60} 820Q${DX + d * 150} ${730} ${x} ${y}`} stroke="#e9dcc3" strokeWidth={20} />
        <circle cx={x} cy={y} r={17} fill="#e9dcc3" stroke={INKY} strokeWidth={5} />
      </g>
    );
    return (
      <g>
        <Paint />
        <Place id="tabletop" v={v} d={1}>
          <TableFront />
          <MiniSea t={t} p={1} />
          <Tab t={t} f={(x) => mix(1, 0.5, step(x, 740, 20))} />
          <MiniHills p={1} />
          {/* the lake lies on the village; the fields and the town are green and lit */}
          <path d={`M250 880Q220 800 330 776Q470 744 ${DX - 30} 770V912Q480 930 330 916Q270 908 250 880Z`} fill="url(#wLake)" stroke="#fff" strokeWidth={6} opacity={0.96} />
          <g>
            <clipPath id="abovewater"><rect x={200} y={500} width={500} height={286} /></clipPath>
            <g clipPath="url(#abovewater)"><g transform="translate(66 40) scale(1)"><MiniVillage p={1} /></g></g>
            <path d="M352 786q24 -9 48 0t48 0t48 0t48 0t48 0" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
          <g transform="translate(-60 0)"><MiniFields t={t} p={1} gold={1} /></g>
          <g transform="translate(-210 2)"><MiniCity t={t} p={0.72} fill={0.25} lit={0.9} /></g>
          {l === 1 && <ellipse cx={440} cy={800} rx={250} ry={150} fill="#fff" opacity={0.16 + 0.06 * sn(t, 1.2)} />}
          {r === 1 && <ellipse cx={1010} cy={770} rx={270} ry={150} fill="#fff" opacity={0.16 + 0.06 * sn(t, 1.2)} />}
          <FilesDam t={t} n={8} x={DX} y={910} s={1.15} />
          <g transform={`translate(${DX + 32} 776)`} stroke={INKY} strokeLinecap="round" fill="none" strokeWidth={5}>
            {[-24, 24].map((x) => <g key={x}><circle cx={x} cy={0} r={15} fill="#fff" /><circle cx={x + (r - l) * 5} cy={1} r={7} fill={INKY} stroke="none" /></g>)}
            
          </g>
          {t > giv - 0.5 && arm(1, mix(DX + 130, 960, g), mix(780, 640, g))}
          {t > giv - 0.5 && (
            <g transform={`translate(${mix(DX + 130, 960, g)} ${mix(780, 640, g)})`}>
              {[-16, 0, 16].map((x, i) => <Wheat key={x} t={t} x={x * 0.5} y={0} h={92 + (i % 2) * 14} seed={i} />)}
              <path d="M44 -66q-22 38 0 48q22 -10 0 -48" fill="#45c5d4" stroke={INKY} strokeWidth={4} />
            </g>
          )}
          {t > tak - 0.5 && (
            <g>
              {arm(-1, mix(DX - 130, 466, k) , mix(780, 640, k))}
              <g transform={`translate(${mix(DX - 130, 466, k)} ${mix(780, 632, k)})`} opacity={k}>
                <House x={-20} y={0} s={0.92} bell />
                <g transform="translate(46 0) scale(.75)"><Tree x={0} y={0} mango /></g>
              </g>
            </g>
          )}
        </Place>
        <Pop t={t} a={good} b={har} x={960} y={140} s={110}>Good or bad?</Pop>
        <Note t={t} a={har} b={giv - 0.4} x={1420} y={150} s={60} c="#ffe27a">harvest: real</Note>
        <Note t={t} a={so2} b={giv - 0.4} x={500} y={150} s={60} c="#bfeaf0">lost school: real</Note>
        <Pop t={t} a={giv - 0.1} b={who} x={1420} y={150} s={110} c="#ffe27a">gives</Pop>
        <Pop t={t} a={tak - 0.1} b={who} x={500} y={150} s={110} c="#bfeaf0">takes</Pop>
      </g>
    );
  }
  const v = fly(t, [[who, 960, 700, 1.36], [pay + 0.2, 860, 690, 1.3], [LE(12) + 0.6, 960, 660, 1.16]], 0.6),
    roll = pr(t, who + 0.05, pay + 0.35, eio),
    x1 = mix(930, 470, roll);
  return (
    <g>
      <Paint />
      <Place id="tabletop" v={v} d={1}>
        <Actor t={t} id="teacherhand" x={490} y={1050} h={620} mood={t < pay ? 'calm' : 'shock'} ly={0.8} lx={0.3} />
        <Actor t={t} id="farmerclap" x={1190} y={1024} h={620} mood="happy" lx={-0.4} />
        <Actor t={t} id="mayorme" x={1480} y={1014} h={620} mood="happy" lx={-0.5} />
        <TableFront />
        <g transform="translate(180 34)"><MiniFields t={t} p={1} gold={1} /></g>
        <g transform="translate(120 40)"><MiniCity t={t} p={0.8} fill={0.4} lit={1} /></g>
        {/* the long, long bill */}
        <g strokeLinejoin="round">
          <path d={`M980 862L${x1 + 20} ${mix(862, 742, roll)}L${x1 - 100} ${mix(900, 790, roll)}L960 930Z`} fill="#fffdf6" stroke={INKY} strokeWidth={5} />
          {[...Array(9)].map((_, i) => {
            const q = i / 9;
            return <path key={i} d={`M${mix(940, x1 + 6, q)} ${mix(872, mix(872, 752, roll), q)}l-40 30`} stroke="#8b98a0" strokeWidth={5} strokeLinecap="round" />;
          })}
          <ellipse cx={x1 - 42} cy={mix(886, 766, roll)} rx={64} ry={26} fill="#fff" stroke={INKY} strokeWidth={5} transform={`rotate(-22 ${x1 - 42} ${mix(886, 766, roll)})`} />
          <g transform={`translate(${x1 - 42} ${mix(886, 766, roll) + 11}) rotate(-14)`}><Txt x={0} y={0} s={32} c="#e0562f">BILL</Txt></g>
        </g>
        <Crab t={t} x={1010} y={930} s={0.85} mood={t < gain - 0.4 ? 'proper' : 'suspicious'} lx={t < pay + 0.3 ? -1 : 0.9} lc={[-108, -60]} />
      </Place>
      <Pop t={t} a={pay} x={430} y={960} s={84} c="#bfeaf0">who pays</Pop>
      <Pop t={t} a={wd(12, 'those', 2) - 0.1} x={1500} y={960} s={84} c="#ffe27a">who gains</Pop>
    </g>
  );
};

/* 13  Five minutes to lunch, and rain */
const S13: React.FC<T> = ({t}) => {
  const lunch = wd(13, 'lunch,'),
    ev = wd(13, 'everybody') - 0.25,
    sho = wd(13, 'shouting.'),
    then = wd(13, 'Then') - 0.05,
    rain = wd(13, 'rain.'),
    shut = wd(13, 'shut'),
    win = wd(13, 'window.'),
    hard = wd(13, 'hard') - 0.1;
  if (t < ev) {
    const v = fly(t, [[L(13) - 0.4, 1424, 216, 4.2], [lunch, 1424, 216, 5.0], [ev, 1424, 216, 5.3]], 0.3);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} m={775 + pr(t, L(13), ev) * 0.3} />
        <Note t={t} a={wd(13, 'minutes') - 0.1} x={960} y={985} s={62} c="#ffe27a">5 minutes to lunch</Note>
      </g>
    );
  }
  if (t < then) {
    const v = knock(fly(t, [[ev, 900, 600, 1.2], [sho, 970, 590, 1.12], [then, 980, 590, 1.16]]), t, ev, 9, 3),
      b = (i: number) => popIn(t, ev + 0.05 + i * 0.18, 0.25) * (1 + 0.06 * Math.sin(t * 17 + i));
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} m={775}>
          <Actor t={t} id="mayorargue" x={600} y={1090} h={720} mood="cross" lx={0.7} say={1} />
          <Actor t={t} id="farmerask" x={1060} y={1100} h={720} mood="cross" lx={-0.7} say={1} />
          <Actor t={t} id="eshashock" x={1440} y={1070} h={720} mood="shock" lx={-0.5} />
          <Bubble t={t} x={420} y={330} s={b(0) * 0.95} c="#8d5cc4" seed={1} />
          <Bubble t={t} x={940} y={250} s={b(1) * 0.98} c="#e0762f" seed={9} />
          <Bubble t={t} x={1330} y={300} s={b(2) * 0.8} c="#e0562f" seed={17} tail={-1} />
          <Bubble t={t} x={700} y={190} s={b(3) * 0.62} c="#8d5cc4" seed={29} />
        </Hall>
      </g>
    );
  }
  const v = fly(t, [[then, 960, 560, 1.9], [rain, 960, 560, 1.62], [shut, 960, 610, 1.34], [win + 0.3, 960, 620, 1.28], [hard + 0.2, 930, 640, 1.2], [LE(13) + 0.6, 930, 640, 1.28]]),
    r = pr(t, then + 0.2, rain),
    open = 1 - pr(t, shut - 0.1, win + 0.1, eio);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} m={776} open={open} rain={r}>
        {t > shut - 0.7 && (
          <g>
            <Actor t={t} id="mayorargue" x={mix(360, 500, pr(t, shut - 0.7, win))} y={1040} h={620} mood={t < hard ? 'worry' : 'cross'} lx={0.8} say={t > hard ? 1 : 0} />
            <Actor t={t} id="farmerask" x={mix(1560, 1420, pr(t, shut - 0.7, win))} y={1050} h={620} mood={t < hard ? 'worry' : 'cross'} lx={-0.8} say={t > hard ? 1 : 0} />
          </g>
        )}
        {t > hard - 0.4 && (
          <g>
            <River t={t} x={960} y={1080} s={1.05 * popIn(t, hard - 0.4)} mood={t < wd(13, 'water') ? 'sly' : 'shock'} lx={sn(t, 1.6) * 0.8} ly={-0.8} lh={[-104, -330 + Math.sin(t * 9) * 12]} rh={[104, -330 - Math.sin(t * 9) * 12]} />
            <Bubble t={t} x={300} y={385} s={0.8 * popIn(t, hard)} c="#8d5cc4" seed={3} />
            <Bubble t={t} x={1570} y={385} s={0.8 * popIn(t, hard + 0.2)} c="#e0762f" seed={11} tail={-1} />
          </g>
        )}
      </Hall>
    </g>
  );
};

/* the cut-open house: one metre is 90 px, measured on the two-storey wing (7 m) */
const M = 90,
  TK = {x0: 1080, x1: 1080 + 4.27 * M, y0: 748, y1: 748 + 6.1 * M},
  ROOF: P[] = [[1990, 270], [1900, 289], [1780, 318], [1662, 346]];
const Court: React.FC<{t: number; v: View; children?: any; tank?: number; level?: number; stream?: number; roof?: number; brown?: number; plan?: number; lid?: number; wet?: number; inside?: any}> = ({t, v, children, tank = 1, level = 0, stream = 0, roof = 0, brown = 0, plan = 0, lid = 1, wet = 0, inside}) => {
  const top = TK.y1 - (TK.y1 - TK.y0 - 40) * level,
    down = tank > 0 || plan > 0 ? `M1652 352H1634V776H${TK.x1 + 6}` : 'M1652 352H1634V690',
    water = brown > 0.5 ? '#b98a4e' : '#45c5d4';
  return (
    <Free v={v}>
      <Pic id="courtyard" x={-96} y={-54} w={2112} />
      {wet > 0 && <Pearl o={wet} h={470} />}
      <defs>
        <linearGradient id="wSand" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e2c089" stopOpacity="0" />
          <stop offset=".17" stopColor="#e2c089" />
          <stop offset="1" stopColor="#cfa264" />
        </linearGradient>
      </defs>
      <rect x={-140} y={960} width={2240} height={700} fill="url(#wSand)" />
      {[...Array(26)].map((_, i) => <ellipse key={i} cx={rnd(i * 3) * 1980} cy={800 + rnd(i * 7) * 640} rx={9 + rnd(i) * 16} ry={5 + rnd(i) * 7} fill="#b98448" opacity={0.45} />)}
      {/* the tanka */}
      {tank > 0 && (
        <g>
          <clipPath id="tankin">
            <rect x={TK.x0} y={TK.y0} width={TK.x1 - TK.x0} height={(TK.y1 - TK.y0) * tank} rx={16} />
          </clipPath>
          <rect x={TK.x0 - 20} y={TK.y0 - 14} width={TK.x1 - TK.x0 + 40} height={(TK.y1 - TK.y0) * tank + 36} rx={26} fill="#f6ead2" stroke={INKY} strokeWidth={6} />
          <g clipPath="url(#tankin)">
            <rect x={TK.x0} y={TK.y0} width={420} height={600} fill="#cdb58f" />
            {[...Array(6)].map((_, i) => <path key={i} d={`M${TK.x0} ${TK.y0 + 90 + i * 90}H${TK.x1}`} stroke="#b89d74" strokeWidth={3} opacity={0.7} />)}
            <path d={`M1236 ${TK.y0}L1180 ${TK.y1}H1370L1308 ${TK.y0}Z`} fill="#fff6dc" opacity={0.35 * (1 - lid * 0.8)} />
            {inside}
            {level > 0 && (
              <g>
                <path d={`M${TK.x0 - 10} ${top}q25 ${sn(t, 1.6) * 7} 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V${TK.y1 + 10}H${TK.x0 - 10}Z`} fill="url(#wLake)" stroke="#fff" strokeWidth={6} />
                {[0, 1, 2, 3, 4].map((i) => (top + 50 + i * 78 < TK.y1 - 20 ? <path key={i} d={`M${TK.x0 + 50 + (i % 2) * 120 + sn(t, 4, i * 0.2) * 16} ${top + 54 + i * 78}q22 -8 44 0t44 0`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} /> : null))}
              </g>
            )}
            {stream > 0 && <path d={`M${TK.x1 + 4} 776Q${TK.x1 - 60} 780 ${TK.x1 - 74 + sn(t, 0.6) * 3} ${mix(790, level > 0 ? top + 12 : TK.y1, stream)}`} stroke="#45c5d4" strokeWidth={24} fill="none" strokeLinecap="round" />}
            {stream > 0 && <path d={`M${TK.x1 + 4} 776Q${TK.x1 - 60} 780 ${TK.x1 - 74 + sn(t, 0.6) * 3} ${mix(790, level > 0 ? top + 12 : TK.y1, stream)}`} stroke="#fff" strokeWidth={6} fill="none" strokeDasharray="30 34" strokeDashoffset={-t * 460} />}
          </g>
          {/* the neck and the round cover in the floor */}
          <path d="M1244 690V752M1300 690V752" stroke={INKY} strokeWidth={6} />
          <rect x={1247} y={690} width={50} height={60} fill="#cdb58f" />
          <ellipse cx={1272} cy={688} rx={46} ry={13} fill="#8a6a45" stroke={INKY} strokeWidth={5} />
          <g transform={`translate(${1272 + (1 - lid) * 92} ${684 - Math.sin((1 - lid) * Math.PI) * 24}) rotate(${(1 - lid) * 12})`} stroke={INKY} strokeWidth={5}>
            <path d="M-50 0V8Q0 28 50 8V0Z" fill="#c9854f" />
            <ellipse rx={50} ry={14} fill="#e0a46c" />
            <path d="M-13 -5Q0 -28 13 -5" fill="none" strokeWidth={7} />
          </g>
        </g>
      )}
      {/* the pipe from the sloping roof */}
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={down} stroke={INKY} strokeWidth={38} />
        <path d={down} stroke="#f4f8fa" strokeWidth={27} />
        {(stream > 0 || plan > 0) && <path d={down} stroke={water} strokeWidth={15} strokeDasharray="1000" strokeDashoffset={1000 * (1 - Math.max(stream, plan))} />}
        {(stream >= 1 || plan >= 1) && <path d={down} stroke="#fff" strokeWidth={6} strokeDasharray="24 40" strokeDashoffset={-t * 420} />}
        <path d="M1684 332L1640 332L1640 366L1690 362" fill="#f4f8fa" stroke={INKY} strokeWidth={6} />
        {roof > 0 && (
          <g>
            <path d={curve(ROOF)} stroke={DEEP} strokeWidth={27} strokeDasharray="400" strokeDashoffset={400 * (1 - roof)} />
            <path d={curve(ROOF)} stroke={water} strokeWidth={18} strokeDasharray="400" strokeDashoffset={400 * (1 - roof)} />
            <path d={curve(ROOF)} stroke="#fff" strokeWidth={6} strokeDasharray="26 34" strokeDashoffset={-t * 330} opacity={roof} />
          </g>
        )}
      </g>
      {children}
    </Free>
  );
};
const RoofFace: React.FC<{t: number; a: number; cap: number}> = ({t, a, cap}) => (
  <g transform="translate(1790 420)" stroke={INKY} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={pr(t, a, a + 0.3)}>
    {[-44, 44].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <ellipse rx={21} ry={24} fill="#fff" />
        <circle cx={-5 + sn(t, 2.6) * 5} cy={-5} r={11} fill={INKY} stroke="none" />
        <path d="M-20 -40Q0 -52 20 -40" fill="none" strokeWidth={8} />
      </g>
    ))}
    <path d="M-34 44Q0 76 34 44" fill="none" strokeWidth={8} />
    {cap > 0 && (
      <g transform={`translate(0 ${mix(-420, -116, cap)}) rotate(-13)`}>
        <path d="M-84 4C-84 -76 84 -76 84 4Z" fill="#ffd23a" />
        <path d="M-112 4H112V20H-112Z" fill="#ffd23a" />
        <path d="M-16 -56V4M16 -56V4" fill="none" />
      </g>
    )}
  </g>
);

/* 14  One glass held out */
const S14: React.FC<T> = ({t}) => {
  const tea = wd(14, 'teacher'),
    op = wd(14, 'opened'),
    held = wd(14, 'held'),
    gl = wd(14, 'glass.'),
    cut = wd(14, 'grew') - 0.2,
    bik = wd(14, 'Bikaner,'),
    raj = wd(14, 'Rajasthan.'),
    roof = wd(14, 'roof'),
    sec = wd(14, 'second');
  if (t < cut) {
    const v = fly(t, [[L(14) - 0.4, 1010, 620, 1.3], [op, 1010, 610, 1.4], [gl, 1000, 590, 1.65], [cut, 985, 590, 1.85]], 0.6),
      lev = pr(t, held + 0.1, cut + 0.2, lin);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} m={777} open={pr(t, op - 0.1, op + 0.75, eio)} rain={1}>
          <Shade x={1180} y={1012} w={110} />
          <Actor t={t} id="teacherglass" x={mix(1500, 1160, pr(t, tea - 0.75, tea + 0.35, eo))} y={1014} h={680} mood={t > gl - 0.2 ? 'happy' : 'calm'}>
            <Glass t={t} x={46} y={478} s={1.3} level={lev} />
          </Actor>
          {t > held && [0, 1, 2, 3, 4].map((i) => {
            const q = (t * 2.3 + i * 0.2) % 1;
            return <path key={i} d={`M${980 + (i - 2) * 9} ${360 + q * 190}v26`} stroke="#45c5d4" strokeWidth={6} strokeLinecap="round" />;
          })}
        </Hall>
        <Wash t={t} a={cut} />
      </g>
    );
  }
  const v = fly(t, [[cut, 960, 420, 1.12], [raj, 1000, 400, 1.22], [wd(14, 'There,'), 1350, 400, 1.35], [roof, 1560, 390, 1.65], [LE(14) + 0.6, 1590, 390, 1.75]]);
  return (
    <g>
      <Paint />
      <Court t={t} v={v} tank={0}>
        <Shimmer t={t} y0={560} y1={700} n={12} c="#ffffff" o={0.5} />
        <RoofFace t={t} a={roof - 0.15} cap={pr(t, sec - 0.2, sec + 0.3, back)} />
      </Court>
      <Note t={t} a={bik - 0.1} b={wd(14, 'There,') - 0.05} x={960} y={940} s={64}>Bikaner, Rajasthan</Note>
      <Note t={t} a={wd(14, 'dry') - 0.05} b={wd(14, 'There,') - 0.05} x={960} y={1030} s={36} c="#ffe27a">very little rain</Note>
      <Pop t={t} a={sec} x={560} y={210} s={96} c="#ffffff">a second job</Pop>
      <Wash t={t} a={cut} />
    </g>
  );
};

/* 15  The tanka */
const S15: React.FC<T> = ({t}) => {
  const rain = wd(15, 'Rain'),
    roof = wd(15, 'roof,'),
    pipe = wd(15, 'pipe,'),
    tank = wd(15, 'tank'),
    tanka = wd(15, 'tanka.'),
    first = wd(15, 'first') - 0.15,
    wash = wd(15, 'washed'),
    rest = wd(15, 'rest') - 0.2,
    drink = wd(15, 'drinking.'),
    top = wd(15, 'rooftop');
  const v = fly(t, [[L(15) - 0.4, 1590, 380, 1.7], [roof, 1610, 380, 1.6], [pipe + 0.2, 1500, 560, 1.4], [tank + 0.2, 1330, 830, 1.12], [tanka, 1300, 960, 1.12], [first - 0.1, 1300, 960, 1.14], [first + 0.5, 1560, 500, 1.6], [rest - 0.1, 1560, 520, 1.62], [rest + 0.6, 1330, 900, 1.12], [top, 1330, 850, 1.05], [LE(15) + 0.6, 1330, 850, 1.08]]);
  const firstOn = t > first && t < rest + 0.1,
    st = pr(t, rest + 0.1, rest + 0.6, lin);
  return (
    <g>
      <Paint />
      <Court t={t} v={v} wet={0.85} tank={pr(t, tank - 0.3, tank + 0.3, eio)} roof={pr(t, rain, roof + 0.2, lin)} brown={firstOn ? 1 : 0} plan={firstOn || t > rest ? 0 : pr(t, wd(15, 'through') - 0.1, tank, lin)} stream={st} level={pr(t, rest + 0.5, LE(15) + 0.5, lin) * 0.6}>
        {/* the first shower is turned out at the side */}
        {t > first - 0.5 && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M1634 470L1540 540" stroke={INKY} strokeWidth={36} />
            <path d="M1634 470L1540 540" stroke="#f4f8fa" strokeWidth={25} />
            {firstOn && (
              <g>
                <path d="M1650 350H1634V470L1536 544" stroke="#b98a4e" strokeWidth={15} fill="none" />
                <path d={`M1536 544Q1490 580 1484 ${mix(560, 662, pr(t, first + 0.2, first + 0.6))}`} stroke="#b98a4e" strokeWidth={24} fill="none" />
                <path d={`M1536 544Q1490 580 1484 662`} stroke="#e8cb98" strokeWidth={6} strokeDasharray="20 30" strokeDashoffset={-t * 400} fill="none" opacity={pr(t, first + 0.5, first + 0.7)} />
                <Ripples t={t} x={1484} y={676} w={52} />
                {[0, 1, 2, 3].map((i) => {
                  const q = (t * 0.75 + i * 0.25) % 1;
                  return <Leaf key={i} x={q < 0.55 ? mix(1880, 1660, q / 0.55) : mix(1536, 1470, (q - 0.55) / 0.45)} y={q < 0.55 ? mix(276, 326, q / 0.55) : mix(544, 676, (q - 0.55) / 0.45)} r={15} a={q * 500} c={i % 2 ? '#a8843c' : '#7fbf52'} />;
                })}
              </g>
            )}
            <Bucket x={1484} y={704} s={0.8} full={0} />
            {t > wash && <ellipse cx={1484} cy={655} rx={27} ry={7} fill="#b98a4e" stroke={INKY} strokeWidth={3} />}
          </g>
        )}
        <Note t={t} a={tanka + 0.2} x={1272} y={1255} s={38}>TANKA, BIKANER</Note>
      </Court>
      <Shower t={t} sky={0} n={50} y1={kf(t, [[tank - 0.4, 1080], [tank, 520]])} o={0.9 * (t > tank && t < first ? 1 - pr(t, tank, tanka) : t > rest + 0.4 ? 0.75 : 1)} />
      <Pop t={t} a={tanka - 0.05} b={first + 0.1} x={520} y={470} s={150} c="#ffffff">a tanka</Pop>
      <Note t={t} a={first + 0.35} b={rest} x={620} y={130} s={56} c="#ffe9b8">first shower: washes the roof</Note>
      <Note t={t} a={drink - 0.1} b={top - 0.1} x={480} y={760} s={56} c="#bfeaf0">the rest: to drink</Note>
      <Pop t={t} a={top} x={560} y={700} s={100} c="#ffd23a">rooftop</Pop>
      <Pop t={t} a={wd(15, 'rainwater')} x={560} y={810} s={100} c="#ffd23a">rainwater</Pop>
      <Pop t={t} a={wd(15, 'harvesting.')} x={560} y={920} s={100} c="#ffd23a">harvesting</Pop>
    </g>
  );
};

/* 16  Deep enough for a giraffe */
const Giraffe: React.FC<{t: number; x: number; y: number; h: number; up: number; look: number}> = ({t, x, y, h, up, look}) => (
  <g transform={`translate(${x} ${y}) scale(${h / 550})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={-10} cy={0} rx={130} ry={12} fill="#6b4a2c" stroke="none" opacity={0.3} />
    <path d={`M-118 -236Q-150 ${-190 + sn(t, 1.7) * 8} -138 -138`} fill="none" strokeWidth={8} />
    <circle cx={-138} cy={-132} r={10} fill="#7a4a20" />
    {[-98, -52, 26, 66].map((q, i) => (
      <g key={q}><path d={`M${q - 14} -180L${q - 11} -8H${q + 11}L${q + 14} -180Z`} fill={i % 2 ? '#f3bd4c' : '#dda03a'} /><path d={`M${q - 13} -14H${q + 13}V0H${q - 13}Z`} fill="#5b3a1c" /></g>
    ))}
    <path d="M-126 -236Q-110 -276 -30 -272Q50 -276 92 -236Q98 -172 60 -158Q-30 -142 -104 -158Q-134 -180 -126 -236Z" fill="url(#wGiraffe)" />
    <g transform={`translate(66 -236) rotate(${mix(18, 6, up)})`}>
      <path d="M-44 20Q-26 -110 -14 -236H26Q34 -110 36 30Q-4 44 -44 20Z" fill="url(#wGiraffe)" />
      <path d="M-20 -230Q-34 -110 -50 10" fill="none" stroke="#8a5320" strokeWidth={13} strokeDasharray="12 9" />
      {[[2, -30, 17], [16, -78, 14], [-8, -108, 13], [12, -148, 12], [0, -190, 10]].map(([a, b, c], i) => <path key={i} d={`M${a - c} ${b}L${a - c * 0.3} ${b - c}L${a + c} ${b - c * 0.4}L${a + c * 0.6} ${b + c}L${a - c * 0.5} ${b + c * 0.9}Z`} fill="#b5702a" stroke="none" />)}
      <g transform="translate(8 -246)">
        <path d="M-12 -30V-58M16 -30V-58" strokeWidth={9} />
        <circle cx={-12} cy={-62} r={9} fill="#7a4a20" /><circle cx={16} cy={-62} r={9} fill="#7a4a20" />
        <path d="M-34 -22Q-62 -34 -66 -14Q-50 0 -30 -8ZM40 -22Q66 -34 72 -14Q56 0 36 -8Z" fill="#f3bd4c" />
        <path d="M-36 -20Q-30 -42 2 -42Q36 -42 40 -20Q40 10 34 32Q26 54 2 54Q-24 54 -30 32Q-36 10 -36 -20Z" fill="url(#wGiraffe)" />
        <path d="M-30 26Q2 12 34 26Q30 54 2 54Q-24 54 -30 26Z" fill="#fff0c4" />
        {[-17, 21].map((q) => (
          <g key={q}><ellipse cx={q} cy={-8} rx={12} ry={14} fill="#fff" strokeWidth={4} /><circle cx={q + look * 3} cy={-8 - Math.abs(look) * 7} r={7} fill={INKY} stroke="none" /></g>
        ))}
        <circle cx={-8} cy={32} r={2.6} fill={INKY} /><circle cx={12} cy={32} r={2.6} fill={INKY} />
        <path d="M-8 43Q2 48 12 43" fill="none" strokeWidth={4} />
      </g>
    </g>
    {[[-70, -230, 20], [-20, -210, 22], [30, -236, 18], [-90, -190, 15], [48, -190, 16], [0, -176, 13]].map(([a, b, c], i) => <path key={i} d={`M${a - c} ${b}L${a - c * 0.3} ${b - c}L${a + c} ${b - c * 0.4}L${a + c * 0.6} ${b + c}L${a - c * 0.5} ${b + c * 0.9}Z`} fill="#b5702a" stroke="none" />)}
  </g>
);
const S16: React.FC<T> = ({t}) => {
  const tk = wd(16, 'tanka'),
    deep = wd(16, 'deep'),
    hide = wd(16, 'hide'),
    gir = wd(16, 'giraffe.'),
    nob = wd(16, 'Nobody'),
    chk = wd(16, 'checked.'),
    but = wd(16, 'But') - 0.1,
    sum = wd(16, 'summer,'),
    still = wd(16, 'still');
  const cm = (TK.x0 + TK.x1) / 2;
  if (t < but) {
    const v = fly(t, [[L(16) - 0.4, 1270, 960, 1.2], [deep, 1210, 1010, 1.34], [gir, 1250, 1010, 1.4], [nob - 0.05, 1250, 1010, 1.42], [nob + 0.45, 1262, 900, 1.72], [but, 1262, 880, 1.85]]),
      ru = pr(t, tk - 0.2, deep + 0.2, eio),
      eye = pr(t, nob - 0.1, nob + 0.35, back) * (1 - pr(t, chk + 0.25, chk + 0.5));
    return (
      <g>
        <Paint />
        <Court t={t} v={v} level={0} lid={1 - pr(t, nob - 0.35, nob)} inside={t > hide - 0.3 && <Giraffe t={t} x={cm + 4} y={TK.y1 - 6 + (1 - pr(t, hide - 0.3, gir, back)) * 560} h={5.5 * M} up={1} look={t > nob ? -1 : 0} />}>
          {/* the measuring stick starts at the floor of the tank */}
          <g>
            <clipPath id="ruler"><rect x={900} y={TK.y1 - 6.1 * M * ru - 4} width={170} height={6.1 * M * ru + 14} /></clipPath>
            <g clipPath="url(#ruler)">
              <rect x={968} y={TK.y0} width={62} height={6.1 * M} fill="#ffe27a" stroke={INKY} strokeWidth={5} />
              {[...Array(7)].map((_, i) => <g key={i}><path d={`M1030 ${TK.y1 - i * M}h-32`} stroke={INKY} strokeWidth={5} />{i > 0 && <Txt x={984} y={TK.y1 - i * M + 11} s={28} c="#24404f">{i}</Txt>}</g>)}
              {[...Array(6)].map((_, i) => <path key={i} d={`M1030 ${TK.y1 - (i + 0.5) * M}h-18`} stroke={INKY} strokeWidth={4} />)}
            </g>
          </g>
          {eye > 0 && (
            <g transform={`translate(1272 ${mix(640, 672, eye)}) scale(${eye})`} stroke={INKY} strokeWidth={5}>
              <path d="M-58 -8Q0 -66 58 -8Q0 40 -58 -8Z" fill="#fffdf6" />
              <circle cx={sn(t, 1.3) * 10} cy={-6} r={19} fill="#7a4a20" /><circle cx={sn(t, 1.3) * 10} cy={-6} r={9} fill="#180d08" />
              <path d="M-54 -44Q0 -86 54 -44" fill="none" strokeWidth={12} strokeLinecap="round" />
            </g>
          )}
        </Court>
        <Pop t={t} a={deep} b={nob - 0.05} x={290} y={410} s={80} c="#ffe27a">6.1 m deep</Pop>
        <Note t={t} a={gir - 0.05} b={nob - 0.05} x={290} y={510} s={38}>a giraffe: about 5.5 m</Note>
      </g>
    );
  }
  const v = fly(t, [[but, 1130, 560, 1.04], [sum + 0.2, 1150, 640, 1.06], [still, 1240, 920, 1.22], [LE(16) + 0.6, 1250, 940, 1.32]]),
    dip = pr(t, wd(16, 'rain') - 0.2, still + 0.3, eio),
    level = 0.58;
  return (
    <g>
      <Paint />
      <Court t={t} v={v} level={level} lid={0} inside={
          <g>
            <path d={`M1272 700V${mix(720, 966, dip) - 84}`} stroke={INKY} strokeWidth={6} />
            <Bucket x={1272} y={mix(720, 976, dip)} s={1} full={dip > 0.9 ? 1 : 0} />
          </g>
        }>
        <circle cx={1080} cy={118} r={74 + sn(t, 2) * 5} fill="#fff0a8" opacity={0.6} />
        <circle cx={1080} cy={118} r={50} fill="#ffe27a" stroke="#f2b83a" strokeWidth={5} />
        <Shimmer t={t} y0={420} y1={700} n={18} c="#ffffff" o={0.55} />
      </Court>
      <Note t={t} a={sum - 0.1} x={400} y={180} s={58} c="#ffe27a">MAY: no rain</Note>
      <Note t={t} a={still} x={400} y={800} s={58} c="#bfeaf0">last year’s rain</Note>
    </g>
  );
};

/* 17  A field with a bank: the khadin */
const S17: React.FC<T> = ({t}) => {
  const roof = wd(17, 'roof,"'),
    cut = wd(17, 'Around') - 0.2,
    keep = wd(17, 'keep'),
    low = wd(17, 'low'),
    bank = wd(17, 'bank'),
    holds = wd(17, 'holds'),
    soak = wd(17, 'soaks'),
    kh = wd(17, 'khadin.');
  if (t < cut) {
    const v = fly(t, [[L(17) - 0.4, 960, 600, 1.12], [cut, 1040, 570, 1.3]]);
    return (
      <g>
        <Paint />
        <Farm t={t} v={v} wet={1}>
          <Pearl o={0.75} h={520} />
          <Actor t={t} id="farmerask" x={1200} y={1330} h={860} mood={t < wd(17, 'farmer.') ? 'worry' : 'sad'} say={say(t, L(17), roof + 0.4)} lx={-0.4} ly={-0.4}>
            <g transform={`translate(766 292) rotate(${8 + sn(t, 2.1) * 4}) scale(${popIn(t, roof - 0.6)})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
              <path d="M0 14V-190" strokeWidth={9} />
              <path d="M0 14q0 26 -18 22" fill="none" strokeWidth={7} />
              <path d="M-132 -172C-120 -262 120 -262 132 -172Q88 -196 44 -172Q0 -196 -44 -172Q-88 -196 -132 -172Z" fill="#f0705a" />
              <path d="M-44 -172Q-30 -230 0 -240Q30 -230 44 -172" fill="none" />
            </g>
          </Actor>
        </Farm>
        <Shower t={t} sky={0} />
        <Wash t={t} a={cut} />
      </g>
    );
  }
  const v = fly(t, [[cut, 780, 560, 1.15], [keep, 820, 600, 1.12], [bank, 960, 760, 1.32], [soak, 960, 780, 1.4], [kh, 960, 720, 1.2], [LE(17) + 0.6, 960, 700, 1.12]]),
    r = 1 - pr(t, soak - 0.4, soak + 0.2),
    run = pr(t, cut + 0.3, keep, lin),
    bk = pr(t, bank - 0.35, bank + 0.3, eio),
    pool = pr(t, bank - 0.1, soak - 0.2, eio) * (1 - pr(t, soak, wd(17, 'in:') + 0.35, eio)),
    grow = pr(t, wd(17, 'in:') + 0.1, kh + 0.45, eo),
    wet = pr(t, bank - 0.1, holds + 0.3) * (1 - 0.55 * pr(t, soak + 0.6, kh + 0.6));
  const bankY = (x: number) => 962 - 34 * Math.sin((x / 1920) * Math.PI) + sn(x / 100, 7) * 4;
  return (
    <g>
      <Paint />
      <Place id="khadin" v={v} d={1}>
        <Pearl o={0.8 * r} h={600} />
        {/* the wet ground */}
        <path d="M-120 800Q500 775 1100 790T2040 806V985H-120Z" fill="#8a5a2c" opacity={0.5 * wet} />
        {/* rain runs off the bare rock */}
        {([[[250, 372], [330, 470], [420, 600], [520, 700], [600, 800]], [[420, 440], [520, 540], [640, 640], [760, 730], [800, 810]], [[700, 480], [790, 570], [880, 660], [980, 730], [1010, 800]], [[120, 480], [160, 600], [260, 710], [320, 810]]] as P[][]).map((p, i) => (
          <g key={i} opacity={r} fill="none" strokeLinecap="round">
            <path d={curve(p)} stroke={DEEP} strokeOpacity={0.35} strokeWidth={12} strokeDasharray="700" strokeDashoffset={700 * (1 - run)} />
            <path d={curve(p)} stroke="#8fe0e6" strokeWidth={8} strokeDasharray="700" strokeDashoffset={700 * (1 - run)} />
            <path d={curve(p)} stroke="#fff" strokeWidth={3} strokeDasharray="18 34" strokeDashoffset={-t * 230} opacity={run} />
          </g>
        ))}
        {pool > 0 && (
          <g opacity={cl(pool * 3)}>
            <path d={`M-120 ${mix(960, 806, pool)}Q500 ${mix(955, 786, pool)} 1000 ${mix(950, 796, pool)}T2040 ${mix(960, 812, pool)}V985H-120Z`} fill="url(#wLake)" stroke="#fff" strokeWidth={7} opacity={0.94} />
            {[...Array(13)].map((_, i) => <path key={i} d={`M${rnd(i) * 1800 + sn(t, 4, rnd(i)) * 20} ${mix(945, 830 + rnd(i * 3) * 95, pool)}q26 -9 52 0t52 0`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />)}
          </g>
        )}
        {/* wheat, without one bucket */}
        {grow > 0 && [...Array(130)].map((_, i) => {
          const row = Math.floor(i / 33),
            y = 832 + row * 38;
          return <Wheat key={i} t={t} x={-30 + (i % 33) * 61 + rnd(i) * 34} y={y} h={(92 + row * 20) * pr(grow, rnd(i) * 0.3, 0.7 + rnd(i) * 0.3)} seed={i} c={grow > 0.72 ? 1 : 0} />;
        })}
        {/* the long, low bank of earth */}
        {bk > 0 && (
          <g strokeLinejoin="round">
            <path d={`M-120 1010${[...Array(21)].map((_, i) => `L${-120 + i * 108} ${mix(1010, bankY(-120 + i * 108), cl(bk * 2.4 - i * 0.07))}`).join('')}V1040H-120Z`} fill="url(#wEarth)" stroke={INKY} strokeWidth={6} />
            <path d="M-60 1006H1980" stroke="#a87843" strokeWidth={7} strokeDasharray="50 90" opacity={0.7 * cl(bk)} />
          </g>
        )}
        {t > soak && [0, 1, 2].map((i) => <Bucket key={i} x={1500 + i * 92} y={1046 - (i % 2) * 6} s={0.95 * popIn(t, soak + 0.2 + i * 0.1)} a={i === 1 ? -76 : 0} face />)}
      </Place>
      <Shower t={t} sky={0} o={r} />
      <Note t={t} a={wd(17, 'Jaisalmer,') + 0.15} b={low - 0.1} x={1400} y={170} s={56}>near Jaisalmer</Note>
      <Note t={t} a={bank} b={soak} x={960} y={170} s={56} c="#ffe9b8">a low bank of earth</Note>
      <Note t={t} a={soak + 0.15} b={kh - 0.12} x={960} y={170} s={56}>then wheat is sown</Note>
      <Pop t={t} a={kh - 0.1} x={960} y={150} s={140} c="#ffffff">a khadin</Pop>
      <Note t={t} a={wd(17, 'in:') - 0.1} x={960} y={285} s={46}>KHADIN, JAISALMER</Note>
      <Wash t={t} a={cut} />
    </g>
  );
};

/* 18  What a tank cannot do, and what it can */
const TankToy: React.FC<{t: number; x: number; y: number; s: number; mood: 'try' | 'proud'}> = ({t, x, y, s, mood}) => (
  <g transform={`translate(${x + (mood === 'try' ? Math.sin(t * 42) * 2.4 : 0)} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d={mood === 'proud' ? 'M-58 -56Q-98 -66 -92 -108M58 -56Q98 -66 92 -108' : 'M-58 -50Q-88 -40 -92 -10M58 -50Q86 -54 104 -44'} fill="none" strokeWidth={13} />
    <rect x={-60} y={-108} width={120} height={108} rx={18} fill="#f6ead2" />
    <path d="M-46 -52q12 -8 23 0t23 0t23 0t23 0V-14Q46 -8 38 -8H-38Q-46 -8 -46 -14Z" fill="url(#wLake)" strokeWidth={3} />
    <ellipse cy={-110} rx={44} ry={12} fill="#e0a46c" />
    <path d="M-11 -116Q0 -134 11 -116" fill="none" />
    {[-22, 22].map((q) => <g key={q}><circle cx={q} cy={-76} r={10} fill="#fff" strokeWidth={3.5} /><circle cx={q + (mood === 'try' ? 4 : 0)} cy={-75} r={4.6} fill={INKY} stroke="none" />{mood === 'try' && <path d={`M${q - 11} ${-94 + (q < 0 ? -3 : 5)}L${q + 11} ${-94 + (q < 0 ? 5 : -3)}`} />}</g>)}
    <path d={mood === 'try' ? 'M-12 -56H12' : 'M-14 -60Q0 -46 14 -60'} fill="none" />
  </g>
);
const S18: React.FC<T> = ({t}) => {
  const run = wd(18, 'run'),
    fac = wd(18, 'factory,'),
    light = wd(18, 'light'),
    no = wd(18, 'No.'),
    but = wd(18, 'But') - 0.1,
    roof = wd(18, 'roof'),
    g2 = wd(18, 'glass', 2) - 0.25,
    take = wd(18, 'takes'),
    riv = wd(18, 'river.');
  if (t < but) {
    const v = fly(t, [[L(18) - 0.4, 640, 730, 1.7], [fac, 860, 690, 1.4], [light + 0.2, 1010, 690, 1.34], [but, 1010, 700, 1.42]]),
      pw = on(t, run, no) ? 0.35 + 0.35 * Math.abs(Math.sin(t * 7)) : 0;
    return (
      <g>
        <Paint />
        <Place id="tabletop" v={v} d={1}>
          <Actor t={t} id="eshashow" x={640} y={1010} h={620} mood={t < no ? 'calm' : 'worry'} lx={0.6} ly={0.5} />
          <TableFront />
          {/* a big factory, one lamp */}
          <g transform={`translate(1010 900) scale(${popIn(t, fac - 0.5)})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
            <path d="M-150 -10V-190L-70 -240V-190L10 -240V-190L90 -240V-10Z" fill="#c9dbe6" />
            <path d="M104 -10V-330H146V-10ZM162 -10V-290H200V-10Z" fill="#f0a08a" />
            <path d="M104 -300H146M162 -262H200" strokeWidth={12} />
            {[-120, -60, 0].map((x, i) => <rect key={x} x={x} y={-160} width={38} height={44} fill={i === 0 && pw > 0 ? '#ffe27a' : '#8fa9bb'} />)}
            <g transform={`translate(-26 -62) rotate(${pw > 0 ? sn(t, 0.7) * 5 : 0})`}>
              {[...Array(8)].map((_, i) => <rect key={i} x={-8} y={-46} width={16} height={18} fill="#ffd97a" transform={`rotate(${i * 45})`} />)}
              <circle r={35} fill="#ffd97a" /><circle r={12} fill="#fff" />
            </g>
          </g>
          <g transform="translate(110 60)"><MiniCity t={t} p={popIn(t, light - 0.35) * 1.15} fill={0} lit={t < no ? 0.05 : 0} /></g>
          {/* the plug */}
          <path d={`M552 838Q640 ${930} 740 880T860 860`} stroke={INKY} strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d={`M552 838Q640 ${930} 740 880T860 860`} stroke={pw > 0 ? '#45c5d4' : '#8fa9bb'} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={pw > 0 ? '20 14' : undefined} strokeDashoffset={-t * 160} />
          <TankToy t={t} x={470} y={890} s={1.05} mood={t < no ? 'try' : 'proud'} />
          <g transform="translate(470 730)"><path d={`M-70 0q-7 13 0 18q7 -5 0 -18`} fill="#45c5d4" stroke={DEEP} strokeWidth={3} opacity={t < no ? 1 : 0} /></g>
        </Place>
        <Note t={t} a={wd(18, 'tank') - 0.1} b={but} x={470} y={950} s={46}>one tanka</Note>
        <Pop t={t} a={no} b={but} x={1290} y={210} s={210} c="#ffffff">No.</Pop>
      </g>
    );
  }
  if (t < g2) {
    const v = fly(t, [[but, 560, 760, 1.25], [roof, 620, 700, 1.32], [g2, 660, 680, 1.22]]);
    return (
      <g>
        <Paint />
        <City t={t} v={v}>
          <Pearl o={0.85} h={640} />
          {/* a pipe and a jar at every roof */}
          {([[780, 860, 1040, 1], [600, 590, 700, 0.72], [900, 700, 800, 0.62], [170, 590, 760, 0.7], [1100, 830, 960, 0.75]] as [number, number, number, number][]).map(([x, y0, y1, s], i) => {
            const k = pr(t, but + 0.05 + i * 0.12, but + 0.4 + i * 0.12, back),
              f = pr(t, but + 0.4 + i * 0.1, g2 + 0.2, lin);
            return k <= 0 ? null : (
              <g key={i} strokeLinecap="round" strokeLinejoin="round">
                <path d={`M${x - 46 * s} ${y0 - 14 * s}H${x}V${mix(y0, y1 - 104 * s, k)}`} stroke={INKY} strokeWidth={24 * s} fill="none" />
                <path d={`M${x - 46 * s} ${y0 - 14 * s}H${x}V${mix(y0, y1 - 104 * s, k)}`} stroke="#f4f8fa" strokeWidth={15 * s} fill="none" />
                <path d={`M${x - 46 * s} ${y0 - 14 * s}H${x}V${mix(y0, y1 - 30 * s, k)}`} stroke="#45c5d4" strokeWidth={8 * s} fill="none" strokeDasharray="22 12" strokeDashoffset={-t * 260} />
                <Glass t={t} x={x} y={y1} s={1.1 * s * k} level={0.1 + 0.8 * f} />
              </g>
            );
          })}
        </City>
        <Shower t={t} sky={0} n={80} />
        <Note t={t} a={wd(18, 'every')} b={g2} x={1420} y={170} s={58} c="#ffffff">roof by roof</Note>
        <Wash t={t} a={g2} />
      </g>
    );
  }
  const v = fly(t, [[g2, 720, 700, 1.5], [take, 760, 700, 1.52], [LE(18) + 0.6, 800, 710, 1.66]]),
    pour = pr(t, take - 0.2, riv, eio),
    tip = pr(t, take - 0.45, take - 0.1) * (1 - pr(t, riv + 0.1, riv + 0.4));
  return (
    <g>
      <Paint />
      <Place id="tabletop" v={v} d={1}>
        <Actor t={t} id="teacherglass" x={620} y={1016} h={620} mood="happy">
          <Glass t={t} x={56} y={470} s={1.25} level={0.9} />
        </Actor>
        <TableFront />
        <MiniSea t={t} p={1} />
        <Tab t={t} f={() => mix(0.6, 1.05, pour)} />
        <MiniHills p={1} />
        <River t={t} x={900} y={890} s={0.62} fat={mix(0.78, 1.16, pour)} mood={pour > 0.4 ? 'laugh' : 'calm'} lx={0.5} />
        <Crab t={t} x={1262} y={812} s={0.72} mood={pour > 0.5 ? 'joy' : 'proper'} lx={-0.8} lc={[-128, mix(-60, -96, tip)]} />
        <g transform={`translate(1130 ${730}) rotate(${-78 * tip})`}><Glass t={t} x={0} y={50} s={0.8} level={0.9 * (1 - pour)} /></g>
        {tip > 0.8 && pour < 1 && <path d={`M1094 744Q1050 762 1040 ${850}`} stroke="#45c5d4" strokeWidth={15} strokeLinecap="round" fill="none" />}
        <Ripples t={t} x={1040} y={852} w={42} o={pour} />
      </Place>
      <Note t={t} a={g2 + 0.3} x={400} y={940} s={50} c="#fffaf0">from the roof</Note>
      <Note t={t} a={take} x={1350} y={940} s={50} c="#bfeaf0">stays in the river</Note>
      <Wash t={t} a={g2} />
    </g>
  );
};

/* 19  The sums again, with rain */
const S19: React.FC<T> = ({t}) => {
  const sums = wd(19, 'sums'),
    rain = wd(19, 'rain.'),
    cut = wd(19, 'In') - 0.2,
    wall = wd(19, 'wall'),
    low = wd(19, 'lower.'),
    f1 = wd(19, 'File'),
    came = wd(19, 'came') - 0.2,
    tea = wd(19, 'teacher') - 0.3,
    put = wd(19, 'put'),
    shoes = wd(19, 'shoes.');
  if (t < cut) {
    const v = fly(t, [[L(19) - 0.4, 960, 600, 1.12], [cut, 960, 600, 1.2]]),
      k = pr(t, rain - 0.15, rain + 0.55, eio),
      g = pr(t, sums - 0.6, sums + 0.2, eio);
    // the need stays the same; what the rain gives, the wall need not hold
    const H = 330,
      r1 = 0.36 * k;
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} m={778} rain={1}>
          <Actor t={t} id="eshaform" x={560} y={1090} h={760} mood="happy" lx={0.9} ly={0.1} />
        </Hall>
        <g transform={`translate(1270 520) rotate(${sn(t, 5) * 0.6 + 1}) scale(${popIn(t, L(19) - 0.1)})`} strokeLinejoin="round" strokeLinecap="round">
          <rect x={-440} y={-370} width={880} height={760} rx={26} fill="#fffdf6" stroke={INKY} strokeWidth={7} />
          <Txt x={0} y={-290} s={48} c="#24404f">water this valley needs</Txt>
          <path d="M-330 230H330" stroke={INKY} strokeWidth={7} />
          <g stroke={INKY} strokeWidth={6}>
            <rect x={-250} y={230 - H * g} width={170} height={H * g} fill="url(#wWall)" />
            <rect x={80} y={230 - H * (1 - r1) * g} width={170} height={H * (1 - r1) * g} fill="url(#wWall)" />
            {k > 0 && <rect x={80} y={230 - H * g} width={170} height={H * r1 * g} fill="url(#wWater)" />}
          </g>
          <Txt x={-165} y={90} s={36} c="#6d5a3c">dam</Txt>
          <Txt x={165} y={150} s={36} c="#6d5a3c">dam</Txt>
          {k > 0.7 && <Txt x={165} y={-26} s={36} c="#0c4a5c">rain</Txt>}
          <Txt x={-165} y={290} s={40} c="#24404f">before</Txt>
          <Txt x={165} y={290} s={40} c="#24404f">with rain</Txt>
          <path d={`M-60 -100H60`} stroke="#8b98a0" strokeWidth={5} strokeDasharray="12 14" />
          {k > 0 && [...Array(7)].map((_, i) => {
            const q = (t * 1.1 + i / 7) % 1;
            return <path key={i} d={`M${96 + i * 22} ${-240 + q * 120}q-7 14 0 19q7 -5 0 -19`} fill="#45c5d4" stroke={DEEP} strokeWidth={2.4} opacity={k * (1 - q)} />;
          })}
          <Txt x={0} y={358} s={30} c="#8b98a0">invented valley, invented sums</Txt>
        </g>
      </g>
    );
  }
  if (t < came) {
    const n = kf(t, [[wall + 0.1, 8], [low + 0.1, 7], [f1, 7], [f1 + 0.28, 6], [came, 5]], lin),
      v = fly(t, [[cut, 760, 660, 1.4], [came, 740, 680, 1.55]]),
      go = 8 - n,
      sw = pr(t, low + 0.2, came + 0.4, lin),
      fa = mix(0.12, 0.42, sw),
      side = (q: number): P => [718 + 168 * Math.cos(q * Math.PI), 846 + 136 * Math.sin(q * Math.PI)];
    return (
      <g>
        <Paint />
        <Place id="tabletop" v={v} d={1}>
          <Actor t={t} id="farmerclap" x={1210} y={1024} h={620} mood="happy" lx={-0.5} />
          <Actor t={t} id="mayorbuild" x={880} y={1010} h={620} mood={t < low ? 'calm' : 'happy'} lx={-0.5} ly={0.7} />
          <TableFront />
          <MiniSea t={t} p={1} />
          {/* a side way for the fish: a hope, not a promise */}
          <Stream t={t} pts={[...Array(15)].map((_, i) => [...side(1 - i / 14), 14] as [number, number, number])} p={pr(t, low - 0.1, low + 0.6, eio)} speed={90} />
          <Tab t={t} f={(x) => mix(1, 0.72, step(x, 740, 20))} />
          <MiniHills p={1} />
          <path d={`M${mix(250, 330, go / 3)} 884Q${mix(220, 330, go / 3)} ${mix(800, 840, go / 3)} 420 ${mix(782, 826, go / 3)}Q560 ${mix(770, 814, go / 3)} 676 ${mix(774, 812, go / 3)}V912Q480 930 330 916Z`} fill="url(#wLake)" stroke="#fff" strokeWidth={6} opacity={0.96} />
          <MiniVillage p={1} />
          <MiniFields t={t} p={1} gold={1} />
          <FilesDam t={t} n={Math.ceil(n - 0.001)} x={706} y={910} s={1.1} />
          {sw > 0 && <g opacity={cl(sw * 5)}><Fish t={t} x={side(fa)[0]} y={side(fa)[1]} s={0.2} mood="puzzled" a={(fa - 0.5) * 60} /></g>}
          <Note t={t} a={low + 0.3} x={500} y={990} s={27}>a way for the fish?</Note>
          {[0, 1, 2].map((i) => {
            const a = [wall + 0.1, f1, f1 + 0.28][i],
              q = pr(t, a, a + 0.55, eio);
            return t < a ? null : <FileBox key={i} x={mix(700, 990 + i * 6, q)} y={mix(760, 950 - i * 36, q) - Math.sin(q * Math.PI) * 130} w={124} h={35} n={7 - i} a={(1 - q) * -14} />;
          })}
          <Crab t={t} x={1150} y={950} s={0.55} mood="suspicious" lx={-0.9} ly={-0.3} />
        </Place>
        <Pop t={t} a={wall} b={came} x={450} y={140} s={100} c="#ffffff">a lower wall</Pop>
      </g>
    );
  }
  if (t < tea) {
    const v = fly(t, [[came, 960, 590, 1.1], [tea, 820, 640, 1.22]]),
      q = pr(t, came - 0.1, tea + 0.1, eio);
    return (
      <g>
        <Paint />
        <Valley t={t} v={v} top={mix(800, 910, q)} lake={mix(1, 0.4, q)} face="calm" fx={1130} />
      </g>
    );
  }
  const v = fly(t, [[tea, 960, 900, 2.0], [put + 0.2, 960, 900, 2.1], [shoes, 960, 620, 1.35], [LE(19) + 0.7, 960, 600, 1.3]], 0.5),
    p1 = pr(t, put - 0.25, put + 0.15, eio),
    p2 = pr(t, put + 0.2, shoes, eio),
    joy = hop(t, shoes + 0.05, shoes + 0.5, 36);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} m={779} rain={0.7}>
        <Shade x={960} y={1036} w={130} />
        <Actor t={t} id="teachershoes" x={960} y={1030 - joy} h={720} mood={t < shoes ? 'calm' : 'laugh'} ly={t < shoes ? 0.9 : 0}>
          <Shoe x={mix(20, 218, p1)} y={mix(1070, 1186, p1) - Math.sin(p1 * Math.PI) * 70} s={1.62} flip a={(1 - p1) * -20} />
          <Shoe x={mix(640, 436, p2)} y={mix(1070, 1186, p2) - Math.sin(p2 * Math.PI) * 70} s={1.62} a={(1 - p2) * 20} />
        </Actor>
      </Hall>
    </g>
  );
};

/* 20  Nobody's private property */
const Hand: React.FC<{d: number}> = ({d}) => (
  <g transform={`scale(${d} 1)`} stroke="#c07a2c" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
    <path d="M60 330Q-60 330 -250 250Q-420 178 -520 60Q-560 6 -520 -14Q-480 -26 -440 16Q-400 60 -350 84Q-440 -10 -470 -66Q-486 -110 -450 -118Q-420 -122 -396 -84Q-350 -10 -290 40Q-340 -60 -346 -110Q-344 -150 -312 -148Q-286 -144 -276 -106Q-250 -20 -210 40Q-226 -40 -222 -84Q-214 -116 -186 -112Q-160 -106 -160 -66Q-150 20 -90 90Q-40 140 60 150Z" fill="url(#wHand)" />
    <path d="M-350 84Q-290 130 -220 150M-290 40Q-240 90 -190 104" fill="none" strokeWidth={6} opacity={0.6} />
  </g>
);
const S20: React.FC<T> = ({t}) => {
  const clock = wd(20, "o'clock."),
    own = wd(20, 'Owner?') - 0.3,
    cr = wd(20, 'crossed'),
    out = wd(20, 'out.'),
    ind = wd(20, 'In') - 0.25,
    nob = wd(20, "nobody's"),
    priv = wd(20, 'private'),
    gov = wd(20, 'government') - 0.35,
    trust = wd(20, 'trust,'),
    all = wd(20, 'all') - 0.3,
    peo = wd(20, 'people'),
    born = wd(20, 'born');
  if (t < own) {
    const v = knock(fly(t, [[L(20) - 0.4, 1424, 216, 4.4], [clock, 1424, 216, 5.2], [own, 1424, 230, 4.2]], 0.3), t, clock - 0.1, 5, 0.6);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} m={mix(779, 780, pr(t, L(20) - 0.2, clock - 0.15))} rain={0.6} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const q = pr(t, clock - 0.1, clock + 0.7, eo);
          return q <= 0 || q >= 1 ? null : <path key={i} transform={`translate(960 505) rotate(${i * 45 + 22})`} d={`M${340 + q * 110} 0h${70 * (1 - q)}`} stroke="#f0705a" strokeWidth={16} strokeLinecap="round" />;
        })}
      </g>
    );
  }
  if (t < ind) {
    const z = 1.1 + pr(t, own, ind) * 0.14;
    return (
      <g>
        <Paint />
        <Pic id="council_blur" x={-96 + sn(t, 7) * 12} y={-54} w={2112} />
        <Actor t={t} id="eshaform" x={330} y={1560} h={1330} mood={t < cr - 0.2 ? 'calm' : 'happy'} lx={0.9} ly={0.2} />
        <g transform={`translate(1230 ${520}) scale(${z}) translate(${-20 * pr(t, own, cr)} ${-40 * pr(t, own, cr)})`}>
          <Form t={t} x={0} y={(1 - popIn(t, own, 0.4)) * 900} a={sn(t, 6) * 0.6 + 1} name={1} owner={1} cross={pr(t, cr - 0.05, out + 0.1, eio)} />
          {on(t, cr - 0.35, out + 0.4) && (
            <g transform={`translate(${mix(-392, -190, pr(t, cr - 0.05, out + 0.1, eio))} 32) rotate(28)`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
              <path d="M0 0L-12 -34V-250H12V-34Z" fill="#e0562f" /><path d="M0 0L-12 -34H12Z" fill="#f4e2bd" />
            </g>
          )}
        </g>
      </g>
    );
  }
  if (t < gov) {
    const v = fly(t, [[ind, 1100, 640, 1.2], [nob, 1330, 710, 1.5], [gov, 1390, 720, 1.66]]);
    return (
      <g>
        <Paint />
        <Valley t={t} v={v} wet={1.05} front={
            <g strokeLinejoin="round" strokeLinecap="round">
              <River t={t} x={1500} y={790} s={0.6} mood={t < priv ? 'calm' : 'sly'} lx={-0.4} ly={0.6} rh={[130, -110]} lh={[-120, -210]} />
              <g transform={`translate(1430 876) scale(${popIn(t, ind + 0.3) * 1.06})`} stroke={INKY} strokeWidth={5}>
                {[-120, -72, -24, 24, 72, 120].map((x) => <path key={x} d={`M${x - 14} 4V-104L${x} -124L${x + 14} -104V4Z`} fill="#fffaf0" />)}
                <path d="M-142 -82H142V-64H-142ZM-142 -34H142V-16H-142Z" fill="#fffaf0" />
                <g transform={`translate(0 -44) rotate(${sn(t, 0.9) * 7})`}>
                  <path d="M-18 -20V-38Q-18 -58 0 -58Q18 -58 18 -38V-20" fill="none" strokeWidth={9} />
                  <rect x={-31} y={-22} width={62} height={50} rx={9} fill="url(#wGold)" /><circle cy={0} r={7} fill={INKY} />
                </g>
                {/* the water simply goes on */}
                <path d={`M-190 ${8 + sn(t, 1.7) * 3}q24 -12 48 0t48 0t48 0t48 0t48 0t48 0t48 0`} stroke="#fff" strokeWidth={9} fill="none" />
              </g>
            </g>
          }
        />
        <Pop t={t} a={nob - 0.1} b={gov + 0.1} x={960} y={150} s={92} c="#ffffff">nobody’s private property</Pop>
        <Wash t={t} a={gov} />
      </g>
    );
  }
  if (t < all) {
    const v = fly(t, [[gov, 960, 540, 1.05], [all, 960, 500, 1.14]]),
      up = pr(t, gov, trust - 0.2, eo),
      y = mix(1250, 690, up);
    return (
      <g>
        <Paint />
        <defs>
          <linearGradient id="wHand" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff6cf" /><stop offset="1" stopColor="#ffcf73" /></linearGradient>
        </defs>
        <Valley t={t} v={v} sign={false} />
        <rect width={1920} height={1080} fill="#fffbe8" opacity={0.55 * up} />
        <circle cx={960} cy={y - 100} r={430} fill="#fff" opacity={0.5 * up} />
        <g transform={`translate(960 ${y})`}>
          <clipPath id="half"><rect x={-700} y={-300} width={701} height={900} /></clipPath>
          <g clipPath="url(#half)"><Hand d={1} /></g>
          <g transform="scale(-1 1)" clipPath="url(#half)"><Hand d={1} /></g>
        </g>
        <Stream t={t} pts={[[420, y - 130, 12], [560, y - 10, 24], [760, y + 70, 34], [960, y + 90, 38], [1160, y + 70, 36], [1360, y - 10, 28], [1500, y - 130, 14]]} p={pr(t, gov + 0.3, trust + 0.1, lin)} />
        <River t={t} x={960} y={y + 96} s={1.02 * popIn(t, trust - 0.5)} mood="smile" lh={[-140, -170]} rh={[140, -170]} />
        <Pop t={t} a={trust - 0.1} b={all} x={960} y={130} s={130} c="#ffd23a">in trust</Pop>
        <Wash t={t} a={gov} />
      </g>
    );
  }
  const v = fly(t, [[all, 960, 660, 1.42], [peo, 960, 640, 1.2], [born + 0.2, 960, 650, 1.1], [LE(20) + 0.9, 960, 650, 1.06]]);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} m={780} rain={0.4}>
        <River t={t} x={960} y={960} s={1.05} mood="smile" lh={[-170, -270]} rh={[170, -270]} />
        <Actor t={t} id="farmerme" x={560} y={1090} h={690} mood="happy" lx={0.5} />
        <Actor t={t} id="mayorme" x={1325} y={1080} h={690} mood="happy" lx={-0.5} />
        <Actor t={t} id="teacherhand" x={270} y={1090} h={690} mood="happy" lx={0.5} />
        <Actor t={t} id="eshashow" x={1665} y={1075} h={690} mood="happy" lx={-0.5} />
        <FrontTable x0={60} x1={1860} y={915}>
          <Crab t={t} x={960} y={906} s={0.72} mood="proper" lx={sn(t, 1.4)} />
          {/* the ones who are not here yet */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const k = popIn(t, peo - 0.15 + i * 0.13),
              x = [250, 440, 640, 1280, 1480, 1670][i];
            return k <= 0 ? null : (
              <g key={i} transform={`translate(${x} 906) scale(${k}) rotate(${sn(t, 1.9, i * 0.15) * 7})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
                <path d="M-62 -58H62L46 -12H-46Z" fill={['#ffd97a', '#bfeaf0', '#f7c0b4'][i % 3]} />
                <path d="M-62 -58Q-66 -112 -22 -114Q-2 -110 -2 -58Z" fill="#fffaf0" />
                <path d="M-58 -2Q0 20 58 -2" fill="none" strokeWidth={8} />
                <path d="M10 -58Q26 -74 60 -58Z" fill="#fff" />
                <g transform="translate(30 -128)" strokeWidth={4}><Word x={0} y={10 - ((t * 0.7 + i * 0.3) % 1) * 24} s={40} c="#1c6fb0" o={1 - ((t * 0.7 + i * 0.3) % 1)}>?</Word></g>
              </g>
            );
          })}
        </FrontTable>
      </Hall>
      <Pop t={t} a={all + 0.25} b={peo - 0.05} x={960} y={110} s={100} c="#ffffff">for all of us</Pop>
      <Pop t={t} a={peo} x={960} y={110} s={92} c="#ffffff">and those not born yet</Pop>
    </g>
  );
};

/* 21  Signed, and out by the window */
const S21: React.FC<T> = ({t}) => {
  const sig = wd(21, 'signed'),
    read = wd(21, 'read'),
    then = wd(21, 'Then') - 0.25,
    left = wd(21, 'left'),
    win = wd(21, 'window,'),
    some = wd(21, 'something') - 0.3,
    crab = wd(21, 'crab.'),
    when = wd(21, 'When') - 0.25,
    rains = wd(21, 'rains'),
    open = wd(21, 'open'),
    card = LE(21) + 1.5;
  if (t < then) {
    const z = kf(t, [[L(21) - 0.4, 1.0], [sig, 1.16], [then, 1.05]]),
      b = pr(t, wd(21, 'so'), read, eio),
      arm = pr(t, sig - 0.4, sig);
    return (
      <g>
        <Paint />
        <Pic id="council_blur" x={-96 + sn(t, 7) * 12} y={-54} w={2112} />
        <Actor t={t} id="eshashock" x={280} y={1540} h={1240} mood={t < read - 0.4 ? 'calm' : 'shock'} lx={0.9} ly={0.3} />
        <g transform={`translate(1010 540) scale(${z})`}>
          <Form t={t} x={0} y={0} a={-1} name={1} owner={1} cross={1} trust={2} sign={pr(t, sig, wd(21, 'herself,') + 0.3, lin)} blot={b} />
        </g>
        <River t={t} x={1610} y={1180} s={1.5} base={false} mood={t < read ? 'smile' : 'sly'} lx={-0.8} ly={0.3} lh={[mix(mix(-150, -470, arm), -300, pr(t, sig, wd(21, 'herself,') + 0.3, lin)) + pr(t, wd(21, 'so'), read) * 150, mix(-150, -228, arm) + (arm >= 1 && t < wd(21, 'so') ? Math.sin(t * 13) * 14 : 0)]} rh={[130, -150]} />
      </g>
    );
  }
  if (t < some) {
    const v = fly(t, [[then, 960, 660, 1.2], [left, 960, 640, 1.26], [win, 960, 570, 1.7], [some, 960, 590, 2.0]]),
      j = pr(t, left - 0.1, win + 0.05, lin),
      inn = j < 0.55,
      y = inn ? 1000 - Math.sin(j * Math.PI) * 170 : mix(840, 960, (j - 0.55) / 0.45) - Math.sin(j * Math.PI) * 150,
      s = mix(1.15, 0.72, j) * (1 - 0.55 * pr(t, win, some + 0.2));
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} m={784} river={pr(t, then, left)}>
          <clipPath id="sill2"><path d="M782 292H1138V826H782Z" /></clipPath>
          {!inn && <g clipPath="url(#sill2)"><River t={t} x={960} y={mix(y, 800, pr(t, win, some))} s={s} mood="laugh" lh={[-130, -330 + Math.sin(t * 12) * 20]} rh={[130, -200]} /></g>}
          <Actor t={t} id="eshashow" x={440} y={1050} h={650} mood="happy" lx={0.8} />
          <Actor t={t} id="teacherhand" x={1480} y={1060} h={650} mood="happy" lx={-0.8} />
          {inn && <River t={t} x={960} y={y} s={s} mood={t < left - 0.1 ? 'smile' : 'laugh'} lh={[-150, -300]} rh={[150, -300]} />}
          <Splash t={t} a={left - 0.05} x={960} y={985} n={18} v={480} />
        </Hall>
        <Wash t={t} a={some} />
      </g>
    );
  }
  if (t < when) {
    const v = fly(t, [[some, 1360, 680, 1.3], [crab, 1270, 740, 1.85], [when, 1260, 740, 2.05]]),
      f = pr(t, some + 0.3, crab - 0.1, eio);
    return (
      <g>
        <Paint />
        <City t={t} v={v} front={
            <g>
              <River t={t} x={1420} y={870} s={0.52} mood="laugh" lx={-0.8} lh={[-170, -240]} rh={[140, -160]} />
              <Glass t={t} x={1188} y={806} s={0.62} level={f} />
              {f > 0 && f < 1 && <path d="M1332 746Q1240 660 1188 756" stroke="#45c5d4" strokeWidth={11} fill="none" strokeLinecap="round" />}
              <Crab t={t} x={1096} y={806} s={0.6} mood={f < 0.8 ? 'shock' : 'joy'} lx={0.8} lc={f >= 1 ? [-30, -30] : undefined} />
            </g>
          }
        />
        <Wash t={t} a={some} />
        <Wash t={t} a={when} />
      </g>
    );
  }
  const op = pr(t, open - 0.1, open + 0.65, eio),
    v = fly(t, [[when, 960, 600, 1.12], [open, 960, 570, 1.3], [LE(21) + 1.2, 960, 540, 1.75], [card + 0.5, 960, 540, 1.85], [card + 6, 960, 540, 1.95]]);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} m={785} open={op} rain={pr(t, when, rains)} river={1}>
        <clipPath id="sill3"><path d="M700 292H1220V826H700Z" /></clipPath>
        {t > open + 0.35 && <g clipPath="url(#sill3)"><River t={t} x={960} y={900} s={0.95} up={pr(t, open + 0.35, open + 0.9, back) * (1 - pr(t, card - 0.1, card + 0.4))} mood="laugh" lh={[-130, -330 + Math.sin(t * 10) * 18]} rh={[120, -190]} /></g>}
      </Hall>
      <Pop t={t} a={open} b={card} x={960} y={960} s={100} c="#ffd23a">Open the window.</Pop>
      <Wash t={t} a={when} />
      <Recap t={t} a={card} rows={['Upstream drinks first, downstream last.', 'A dam gives, and a dam takes.', 'Silt, fish, homes: count them too.', 'Rain from the roof, kept in a tank: a tanka.', 'Rain held on a field by a bank: a khadin.']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#fffaf0', 960, 640]},
  {C: S2, from: ['#fffdf6', 960, 700]},
  {C: S3, from: ['#f0705a', 960, 700]},
  {C: S4, k: 'cut'},
  {C: S5, from: ['#6bdadd', 960, 640]},
  {C: S6, from: ['#e9dcc3', 960, 600]},
  {C: S7, k: 'dis'},
  {C: S8, from: ['#ffd23a', 960, 540]},
  {C: S9, from: ['#6bdadd', 960, 640]},
  {C: S10, from: ['#2fb3c6', 960, 640]},
  {C: S11, k: 'cut'},
  {C: S12, from: ['#fffaf0', 540, 620]},
  {C: S13, k: 'cut'},
  {C: S14, k: 'cut'},
  {C: S15, k: 'cut'},
  {C: S16, k: 'dis'},
  {C: S17, from: ['#ffe27a', 960, 700]},
  {C: S18, from: ['#f2c14e', 960, 600]},
  {C: S19, from: ['#fffdf6', 960, 600]},
  {C: S20, k: 'zoom'},
  {C: S21, from: ['#fffdf6', 960, 600]},
];
