// "How Do You Say No to the Colour Red?"  One scene per line of script.txt.
import React from 'react';
import {type P, Confetti, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Rays, Recap, Sparks, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {poseT, Card, Crystal, Dupatta, DOTS, Flash, INK, Jar, Knot, KnotDot, NAVY, Paint, Pot, RED, Red, Seed, Slippers, Spool, StarDot, Stream, Tara, Tint, Umbrella, YEL, Zzz, hand, lin, popIn, type DotState} from './cast';

type T = {t: number};

/* ---------- small things used in a few scenes ---------- */
const Pigeon: React.FC<{t: number; x: number; y: number; s?: number; blush?: number; flip?: boolean; seed?: number}> = ({t, x, y, s = 1, blush = 0, flip, seed = 0}) => {
  const c = mixc('#ffffff', '#ff3a4c', blush),
    hop = Math.max(0, Math.sin((t * 1.3 + seed) * Math.PI * 2)) * 6 * (1 - blush) + (blush > 0 && blush < 1 ? Math.sin(blush * Math.PI) * 40 : 0);
  return (
    <g transform={`translate(${x} ${y - hop}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <ellipse cx={0} cy={hop / s + 2} rx={40} ry={8} fill="#5a3a3a" opacity={0.2} stroke="none" />
      <path d="M-44 -30Q-60 -40 -70 -30L-46 -20Z" fill={mixc('#e8e6f0', '#e0102a', blush)} />
      <path d="M-46 -30Q-40 -64 0 -60Q30 -58 34 -34Q30 -6 -6 -4Q-40 -6 -46 -30Z" fill={c} />
      <path d="M-26 -40Q-6 -52 12 -36" stroke={mixc('#c9c6d8', '#a00a20', blush)} strokeWidth={4} fill="none" />
      <circle cx={28} cy={-62} r={17} fill={c} />
      <path d="M43 -64l14 4l-14 4z" fill="#f5a623" />
      <circle cx={32} cy={-65} r={blush > 0.6 ? 4.5 : 3.5} fill={NAVY} stroke="none" />
      <path d="M-4 -4v10M8 -4v10" stroke="#e8785a" strokeWidth={4} />
      {blush > 0.6 && <ellipse cx={24} cy={-54} rx={7} ry={4} fill="#ff8fa0" stroke="none" />}
    </g>
  );
};
/** the dupatta's dots for a moment of the story */
const allDots = (k: number, c = '#ffffff'): ((i: number) => DotState) => () => ({k, c});
/** a hanging washing line between two points, with a sag */
const Line: React.FC<{x0: number; y0: number; x1: number; y1: number; sag?: number}> = ({x0, y0, x1, y1, sag = 60}) => (
  <path d={`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}`} stroke="#6a4a2a" strokeWidth={5} fill="none" />
);
const Peg: React.FC<{x: number; y: number}> = ({x, y}) => <rect x={x - 7} y={y - 18} width={14} height={34} rx={4} fill="url(#pWood)" stroke={INK} strokeWidth={3} />;
/** a circle that opens on another picture */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 6} />
    </g>
  );
const Petals: React.FC<{t: number; n?: number; seed?: number; o?: number}> = ({t, n = 26, seed = 0, o = 1}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const sp = 70 + rnd(i * 3 + seed) * 90,
        y = (((rnd(i + seed) * 1240 + t * sp) % 1240) + 1240) % 1240 - 80,
        x = rnd(i * 7 + seed) * 2000 - 40 + sn(t, 3 + rnd(i) * 2, i * 0.3) * 50;
      return (
        <ellipse key={i} cx={x} cy={y} rx={11} ry={6} fill={i % 3 ? '#ffb21a' : '#ff5a8a'} stroke="#a3480a" strokeWidth={1.5} transform={`rotate(${t * 90 * (rnd(i * 5) - 0.5) + i * 40} ${x} ${y})`} />
      );
    })}
  </g>
);

/* 0  This is Red. Red goes everywhere ... tell it no, three hundred times. */
const S0: React.FC<T> = ({t}) => {
  const me = wd(0, 'Red') - 0.35,
    every = wd(0, 'everywhere') - 0.35,
    never = wd(0, 'never'),
    no1 = wd(0, 'no'),
    girl = wd(0, 'girl'),
    no2 = wd(0, 'no', 2),
    many = wd(0, 'three');
  const v = knock(
    fly(t, [[0, 520, 380, 1.4], [me, 640, 640, 1.3], [every + 0.2, 900, 680, 1.12], [never - 0.2, 860, 720, 1.14], [never + 0.5, 860, 800, 1.6], [no1 + 0.6, 920, 800, 1.6], [girl - 0.5, 1100, 700, 1.22], [no2, 1180, 700, 1.3], [many + 0.2, 1150, 640, 1.18], [L(1), 1150, 640, 1.2]]),
    t, no2, 12);
  const pour = pr(t, -0.4, 0.8, lin),
    thin = 1 - pr(t, 1.3, 2.0);
  const fall: P[] = [...Array(20)].map((_, i) => {
    const q = i / 19;
    return [mix(120, 700, q) + Math.sin(q * 3) * 40, 250 + q * q * 690];
  });
  const rx = kf(t, [[0, 700], [girl - 1, 700], [girl, 980], [no2 - 0.2, 1040], [no2 + 0.3, 960]]),
    rr = 135 * popIn(t, 0.85, 0.5),
    spread = pr(t, every, every + 1.4, lin);
  const left: P[] = [...Array(14)].map((_, i) => [mix(700, 40, i / 13), 1000 + sn(i, 9) * 10 + (i / 13) * 30]);
  const right: P[] = [...Array(16)].map((_, i) => [mix(720, 1760, i / 15), 990 + Math.sin(i * 0.7) * 14]);
  const reach = (x: number, side: number) => every + 1.4 * (side < 0 ? (700 - x) / 660 : (x - 720) / 1040);
  const tx = kf(t, [[girl - 0.4, 2200], [girl + 0.35, 1560]], eo),
    shock = t > no2 - 0.05;
  return (
    <g>
      <Paint />
      <Place id="courtyard" v={v} d={1}>
        {/* the fountain blushes */}
        <ellipse cx={900} cy={935} rx={170} ry={34} fill="#ff2a40" opacity={0.75 * pr(t, reach(900, 1), reach(900, 1) + 0.6)} style={{mixBlendMode: 'multiply'}} />
        <g transform="translate(0 1000) scale(1 0.6) translate(0 -1000)">
          <Stream t={t} pts={left} w={44} grow={spread} />
          <Stream t={t} pts={right} w={44} grow={spread} />
        </g>
        {/* a little sign that says NO, and does not mean it */}
        <g transform={`translate(1240 1000) rotate(${-pr(t, no1 - 0.1, no1 + 0.5, back) * 24})`} strokeLinejoin="round">
          <rect x={-7} y={-120} width={14} height={120} fill="url(#pWood)" stroke={INK} strokeWidth={4} />
          <rect x={-70} y={-190} width={140} height={84} rx={14} fill={mixc('#fffaf0', '#ff4155', pr(t, no1 - 0.1, no1 + 0.4))} stroke={INK} strokeWidth={6} />
          <text textAnchor="middle" y={-130} fontFamily={fontFamily} fontWeight={800} fontSize={56} fill={NAVY}>
            NO
          </text>
        </g>
        <Pigeon t={t} x={330} y={1012} s={1.1} blush={pr(t, reach(330, -1), reach(330, -1) + 0.4)} seed={0.2} />
        <Pigeon t={t} x={1500} y={1000} s={1.0} blush={pr(t, reach(1500, 1), reach(1500, 1) + 0.4)} flip seed={0.6} />
        <Pigeon t={t} x={1660} y={1022} s={0.9} blush={pr(t, reach(1660, 1), reach(1660, 1) + 0.4)} seed={0.9} />
        {thin > 0 && <Stream t={t} pts={fall} w={70 * thin} grow={pour} />}
        <Red
          t={t}
          x={rx}
          y={990 - rr * 0.86}
          r={rr}
          flat={0.25}
          mood={shock ? 'shock' : 'vain'}
          lx={shock ? 0.8 : -0.3}
          ly={shock ? 0 : -0.4}
          lean={shock ? -10 : sn(t, 2.2) * 4}
          crown={popIn(t, 1.1)}
          arms={t > no1 - 0.4 && t < no1 + 0.9 ? [[220 + sn(t, 0.5) * 10, -40]] : t > never - 0.2 && t < no1 - 0.4 ? [[-150, -170 + sn(t, 0.4) * 14]] : []}
        />
        <Tara t={t} pose="stand" x={tx} y={1066} gh={620} mood={t > no2 - 0.3 ? 'sly' : 'calm'} lx={-0.7} sq={Math.max(0, Math.sin(cl((t - no2 + 0.1) / 0.3) * Math.PI)) * 0.25} />
        <Poof t={t} a={girl + 0.3} x={1560} y={1064} r={120} n={9} c="#fff2dc" />
        {t > no2 - 0.1 && t < many + 0.2 && (
          <g transform={`translate(1330 470) scale(${popIn(t, no2 - 0.1) * (1 - pr(t, many, many + 0.2))})`}>
            <path d="M-110 -70H110Q140 -70 140 -40V30Q140 60 110 60H-20L-70 110L-60 60H-110Q-140 60 -140 30V-40Q-140 -70 -110 -70Z" fill="#fffaf0" stroke={NAVY} strokeWidth={7} strokeLinejoin="round" transform="scale(-1 1)" />
            <text textAnchor="middle" y={22} fontFamily={fontFamily} fontWeight={800} fontSize={72} fill="#d10a22">
              No.
            </text>
          </g>
        )}
      </Place>
      <Motes t={t} n={30} c="#fff2c8" o={0.6} />
      <Pop t={t} a={wd(0, 'Red')} b={every - 0.1} x={960} y={190} s={120} c="#ff3a4c" edge="#ffffff">
        RED
      </Pop>
      <Card t={t} a={many} x={960} y={190} s={92} fg="#d10a22">
        {'NO × 300'}
      </Card>
    </g>
  );
};

/* 1  Her name is Tara ... There is no white paint. There is no brush. So where will the stars come from? */
const DREAM_STARS = (t: number, a: number) => (i: number, u: number): DotState => {
  const p = popIn(t, a + u * 0.6 + rnd(i) * 0.25, 0.3);
  return {k: p > 0 ? 3 : 0, p, c: '#ffffff', tw: Math.max(0, sn(t, 1.6, rnd(i * 3))) ** 8};
};
const S1: React.FC<T> = ({t}) => {
  const name = wd(1, 'Tara'),
    dup = wd(1, 'dupatta'),
    star = wd(1, 'stars'),
    paint = wd(1, 'no'),
    brush = wd(1, 'brush'),
    where = wd(1, 'where'),
    cut = paint - 0.45;
  const v = fly(t, [[L(1) - 0.3, 700, 760, 1.35], [name + 0.5, 760, 740, 1.4], [wd(1, 'married'), 900, 640, 1.15], [dup, 960, 420, 1.12], [cut, 960, 400, 1.18]]);
  const v2 = knock(fly(t, [[cut, 1420, 780, 1.6], [brush - 0.2, 1460, 790, 1.5], [where, 1300, 720, 1.25], [LE(1) + 0.7, 1280, 700, 1.3]]), t, paint, 10);
  const dream = popIn(t, dup - 0.3, 0.6),
    spin = t > name ? Math.floor((t - name) * 2.2) % 2 === 1 : false;
  return (
    <g>
      <Paint />
      {t < cut + 0.01 ? (
        <g>
          <Place id="terrace" v={v} d={1}>
            <Tara t={t} pose={t < dup - 0.2 ? 'twirl' : 'wait'} x={760} y={1050} gh={560} mood={t < dup - 0.2 ? 'laugh' : 'happy2'} lx={0.4} ly={-0.8} flip={t < dup - 0.2 ? spin : false} a={t < dup - 0.2 ? sn(t, 0.9) * 4 : 0} />
            <Poof t={t} a={name + 0.1} x={760} y={1050} r={110} n={8} c="#fff2dc" />
          </Place>
          <Petals t={t} o={pr(t, wd(1, 'sister'), wd(1, 'sister') + 0.5)} />
          <Card t={t} a={name} b={dup - 0.4} x={1260} y={330} s={74}>
            TARA, 13
          </Card>
          {/* the dream dupatta */}
          {dream > 0 && (
            <g transform={`translate(1180 330) scale(${dream}) rotate(${sn(t, 3.3) * 1.5})`}>
              {[[-470, 260, 16], [-430, 210, 26], [-380, 160, 36]].map(([x, y, r], i) => (
                <circle key={i} cx={x} cy={y} r={r} fill="#fffaf0" stroke={NAVY} strokeWidth={5} opacity={0.95} />
              ))}
              <path d="M-420 0A140 140 0 0 1 -300 -190A200 200 0 0 1 0 -250A200 200 0 0 1 300 -200A150 150 0 0 1 430 0A150 150 0 0 1 300 200A200 200 0 0 1 0 250A200 200 0 0 1 -300 200A150 150 0 0 1 -420 0Z" fill="#fffaf0" stroke={NAVY} strokeWidth={7} />
              <Dupatta t={t} id="dream" x={0} y={0} w={640} h={300} col={RED} dot={DREAM_STARS(t, star - 0.5)} wave={0.8} />
              <Sparks t={t} n={8} x={-320} y={-160} w={640} h={320} c="#fff6d0" r={14} />
            </g>
          )}
        </g>
      ) : (
        <g>
          <Place id="dyehouse" v={v2} d={1}>
            {/* jars of colour on the work table, and the one that should hold white */}
            <Jar x={1290} y={842} s={0.85} c="#e3122b" />
            <Jar x={1390} y={846} s={0.85} c="#ffc21a" />
            <Jar x={1600} y={846} s={0.85} c="#1d8fc4" />
            <Jar x={1700} y={842} s={0.85} c="#ff4f9a" />
            <Jar x={1495} y={850} s={0.95} c={null} lid={t > paint + 0.9 ? -1 : kf(t, [[paint - 0.15, 0], [paint + 0.9, 4]], eo)} cob />
            <Poof t={t} a={paint} x={1495} y={680} r={110} n={9} c="#e8e0d8" />
            {/* an empty brush pot */}
            <g transform="translate(1810 850)">
              <path d="M-40 0L-46 -90H46L40 0Z" fill="url(#pBrass)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <ellipse cx={0} cy={-90} rx={46} ry={10} fill="#7a4a1a" stroke={INK} strokeWidth={4} />
            </g>
            <Tara t={t} pose="wait" x={1060} y={1072} gh={600} mood={t > where ? 'worry' : 'shock'} lx={0.8} ly={0.3} />
          </Place>
          <Card t={t} a={paint} b={brush - 0.1} x={1495} y={480} s={58}>
            no white paint
          </Card>
          <Card t={t} a={brush} b={where - 0.15} x={1680} y={480} s={58}>
            no brush
          </Card>
          {t > where && (
            <g transform={`translate(${mix(1100, 1500, pr(t, where, LE(1), lin))} ${360 - Math.abs(Math.sin((t - where) * 4)) * 90}) rotate(${sn(t, 0.7) * 10}) scale(${popIn(t, where)})`}>
              <text textAnchor="middle" y={60} fontFamily={fontFamily} fontWeight={800} fontSize={190} fill="#fffaf0" stroke={NAVY} strokeWidth={14} paintOrder="stroke">
                ?
              </text>
              <StarDot x={0} y={84} s={16} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* 2  Here is the trick. The stars are already there. The cloth begins white ... stop Red from reaching them. */
const S2: React.FC<T> = ({t}) => {
  const there = wd(2, 'already'),
    cloth = wd(2, 'cloth'),
    add = wd(2, 'add'),
    stop = wd(2, 'stop'),
    reach = wd(2, 'reaching');
  const v = knock(fly(t, [[L(2) - 0.4, 960, 560, 1.05], [there - 0.3, 960, 470, 1.35], [cloth - 0.3, 900, 470, 1.32], [cloth + 0.6, 1060, 470, 1.5], [add - 0.4, 1060, 520, 1.3], [add, 960, 600, 1.12], [stop - 0.3, 900, 620, 1.1], [reach, 840, 640, 1.16], [LE(2) + 0.7, 860, 640, 1.2]]), t, add + 0.35, 10);
  const ghost = (i: number, u: number): DotState => {
    const p = pr(t, there - 0.2 + u * 0.7, there + u * 0.7 + 0.2);
    return {k: p > 0 ? (t > reach && Math.abs(sn(t, 0.5, u)) > 0.4 ? 3 : 1.5) : 0, p: 0.6, tw: 0};
  };
  const drop = 0,
    dx = 960,
    dy = 470,
    shine = pr(t, wd(2, 'white') - 0.3, wd(2, 'white') + 0.6, lin);
  const bx = kf(t, [[add - 0.6, 2200], [add + 0.3, 1220], [add + 0.6, 1300], [add + 1.6, 2300]], eio),
    by = kf(t, [[add - 0.6, 300], [add + 0.3, 600], [add + 0.6, 520], [add + 1.6, 120]], eio);
  const peek = pr(t, stop - 0.5, stop + 0.2, back) * (1 - pr(t, reach + 0.3, reach + 0.8, ei)),
    guard = pr(t, stop - 0.1, stop + 0.4, eo);
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={1}>
        <Line x0={-100} y0={300} x1={2050} y1={330} sag={40} />
        <g transform={`translate(${dx} ${dy}) rotate(${mix(0, -2, drop)})`}>
          <Dupatta t={t} id="d2" x={0} y={0} w={mix(760, 820, drop)} h={mix(360, 380, drop)} col="#ffffff" dot={ghost} wave={mix(0.6, 1, drop)} />
        </g>
        {[-300, 0, 300].map((x) => <Peg key={x} x={960 + x} y={dy - 186} />)}
        {shine > 0 && shine < 1 && (
          <g opacity={Math.sin(shine * Math.PI)}>
            <clipPath id="sh2">
              <rect x={dx - 380} y={dy - 180} width={760} height={380} />
            </clipPath>
            <g clipPath="url(#sh2)">
              <polygon points={`${dx - 600 + shine * 1200},${dy - 220} ${dx - 420 + shine * 1200},${dy - 220} ${dx - 640 + shine * 1200},${dy + 240} ${dx - 820 + shine * 1200},${dy + 240}`} fill="#fffbe8" opacity={0.55} />
            </g>
            <Sparks t={t} n={6} x={dx - 380} y={dy - 180} w={760} h={360} c="#fffbe0" r={22} />
          </g>
        )}
        {/* Red rises over the parapet, hungry */}
        {peek > 0 && <Red t={t} x={340} y={mix(1150, 760, peek)} r={130} mood={t > reach - 0.2 ? 'shock' : 'hungry'} lx={0.9} ly={-0.2} crown={1} arms={[[200, -60 + sn(t, 0.6) * 20]]} />}
        <Tara t={t} pose="wait" x={mix(1400, 640, guard)} y={1070} gh={540} flip mood={t > stop ? 'sour' : 'happy2'} lx={0.8} o={pr(t, add - 0.4, add)} />
        <Tara t={t} pose="stand" x={1400} y={1070} gh={540} mood="happy" o={1 - pr(t, add - 0.4, add)} />
      </Place>
      {/* a paintbrush tries to help, and is sent away */}
      {t > add - 0.6 && t < add + 1.6 && (
        <g transform={`translate(${bx} ${by}) rotate(${-35 + (t > add + 0.3 ? (t - add - 0.3) * 400 : 0)})`} strokeLinejoin="round">
          <rect x={-150} y={-12} width={220} height={24} rx={10} fill="#d14a2a" stroke={INK} strokeWidth={5} />
          <rect x={60} y={-15} width={40} height={30} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
          <path d="M100 -16Q170 -14 190 0Q170 14 100 16Z" fill="#6a3a1a" stroke={INK} strokeWidth={5} />
        </g>
      )}
      <Pop t={t} a={add + 0.3} b={add + 1.3} x={1250} y={420} s={130} c="#ff4155" edge="#ffffff" r={-8}>
        NOPE
      </Pop>
      <Card t={t} a={there} b={cloth - 0.1} x={960} y={150} s={64}>
        already there
      </Card>
      <Card t={t} a={reach} x={960} y={150} s={64}>
        just keep Red off them
      </Card>
    </g>
  );
};

/* 3  That is called resist dyeing. You guard one part ... stays exactly as it was. */
const S3: React.FC<T> = ({t}) => {
  const res = wd(3, 'resist'),
    gd = wd(3, 'guard'),
    dye = wd(3, 'dye'),
    stays = wd(3, 'stays'),
    was = wd(3, 'was');
  const v = fly(t, [[L(3) - 0.4, 700, 700, 1.4], [res, 860, 640, 1.3], [gd, 960, 640, 1.42], [dye + 0.5, 960, 600, 1.3], [stays - 0.3, 960, 640, 1.2], [was, 960, 600, 1.04], [LE(3) + 0.7, 960, 600, 1.05]]);
  const open = pr(t, gd - 0.3, gd + 0.3, back),
    rain = pr(t, dye - 0.4, dye + 0.2) * (1 - pr(t, stays - 0.4, stays)),
    red = pr(t, dye - 0.2, dye + 1.6),
    lift = pr(t, stays - 0.2, stays + 0.8, eio);
  const [ux, uy] = [960, 760];
  return (
    <g>
      <Paint />
      <Place id="weave" v={v} d={1}>
        <Tint id="t3" c="#ff7086" o={0.8 * red}>
          <rect x={-200} y={-200} width={2320} height={1480} fill="#fff" />
          <ellipse cx={ux} cy={uy + 10} rx={235} ry={95} fill="#000" />
        </Tint>
        {/* the dot to be guarded, marked before anything happens */}
        <ellipse cx={ux} cy={uy + 10} rx={225} ry={88} fill="none" stroke="#4a5fa0" strokeWidth={8} strokeDasharray="26 18" strokeDashoffset={-t * 30} opacity={0.8 * (1 - red)} />
        {/* the guarded dot glows white */}
        <ellipse cx={ux} cy={uy + 10} rx={230} ry={92} fill="url(#pSoft)" opacity={0.5 + 0.4 * pr(t, stays, stays + 0.5)} />
        {lift > 0.6 && <StarDot x={ux} y={uy} s={95 * popIn(t, stays + 0.5)} tw={Math.max(0, sn(t, 1.2)) ** 6} />}
        {/* red rain */}
        {rain > 0 &&
          [...Array(46)].map((_, i) => {
            const x = 300 + rnd(i * 3) * 1320,
              y = ((rnd(i) * 900 + t * (700 + 300 * rnd(i * 5))) % 900) + 150;
            if (Math.abs(x - ux) < 230 && y > uy - 420 + (1 - lift) * 0) return null;
            return <path key={i} d={`M${x} ${y - 34}Q${x - 18} ${y - 4} ${x - 14} ${y + 6}A15 15 0 0 0 ${x + 14} ${y + 6}Q${x + 18} ${y - 4} ${x} ${y - 34}Z`} fill="#f0223a" stroke={INK} strokeWidth={3} opacity={rain} />;
          })}
        {open > 0 && <Umbrella t={t} x={ux + lift * 600} y={uy - lift * 700} s={1.0} open={open} a={lift * 20 + sn(t, 1.3) * 2} />}
        <Red t={t} x={kf(t, [[dye - 0.6, -200], [dye, 540], [stays, 560], [was, 600]])} y={kf(t, [[stays, 390], [was, 250]])} r={150} sy={0.62} flat={0} mood={t > stays + 0.3 ? 'shock' : 'happy'} lx={0.3} ly={0.9} crown={0.7} arms={t > stays + 0.3 ? [[-200, -60], [200, -60]] : []} o={pr(t, dye - 0.6, dye - 0.4)} />
      </Place>
      <Motes t={t} n={24} c="#fff" o={0.5} />
      <Card t={t} a={res} b={gd - 0.1} x={960} y={160} s={86} fg="#d10a22">
        RESIST DYEING
      </Card>
      <Card t={t} a={gd} b={dye - 0.2} x={1440} y={380} s={56}>
        guard one part
      </Card>
      <Card t={t} a={stays + 0.3} x={960} y={1000} s={64}>
        untouched stays white
      </Card>
    </g>
  );
};

/* 4  First, she washes the cotton ... Then she marks the dots. One dot for every star. */
const Blob: React.FC<{t: number; x: number; y: number; r: number; c: string; seed: number; o?: number}> = ({t, x, y, r, c, seed, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <path d={`M${-r} 0Q${-r} ${-r * 0.9} 0 ${-r * 0.85}Q${r * 1.1} ${-r} ${r} 0Q${r * 0.8} ${r * 0.5} 0 ${r * 0.45}Q${-r * 0.9} ${r * 0.5} ${-r} 0Z`} fill={c} stroke={INK} strokeWidth={4} />
    {[-1, 1].map((d) => <circle key={d} cx={d * r * 0.3} cy={-r * 0.25} r={r * 0.12} fill="#fff" stroke={INK} strokeWidth={2.5} />)}
    {[-1, 1].map((d) => <circle key={d + 5} cx={d * r * 0.3 + 2} cy={-r * 0.23} r={r * 0.05} fill={INK} />)}
    {[-1, 1].map((d) => <path key={d + 9} d={`M${d * r * 0.45} ${-r * 0.5}L${d * r * 0.15} ${-r * 0.4}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />)}
    <path d={`M${-r * 0.2} ${r * 0.12}q${r * 0.2} ${-r * 0.12 + sn(t, 0.8, seed) * 3} ${r * 0.4} 0`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
  </g>
);
const S4: React.FC<T> = ({t}) => {
  const wash = wd(4, 'washes'),
    starch = wd(4, 'starch') - 0.4,
    block = wd(4, 'block'),
    wrong = wd(4, 'wrong'),
    marks = wd(4, 'marks') - 0.5,
    one = wd(4, 'One');
  const v1 = fly(t, [[L(4) - 0.4, 820, 760, 1.35], [starch, 760, 800, 1.55]]);
  const v2 = knock(fly(t, [[starch, 960, 640, 1.5], [block, 960, 620, 1.3], [wrong + 0.3, 960, 600, 1.15], [marks, 960, 600, 1.12]]), t, block + 0.1, 8);
  const v3 = fly(t, [[marks, 760, 700, 1.6], [marks + 1.2, 860, 700, 1.5], [one, 1060, 660, 1.2], [LE(4) + 0.7, 1080, 660, 1.16]]);
  const scrub = sn(t, 0.55) * 14;
  const [hx, hy] = hand('dip', 760, 1070, 620, 640, 760);
  const clean = pr(t, wrong - 0.1, wrong + 1.1);
  const markDots = (i: number, u: number, v: number): DotState => {
    const a = marks + 0.3 + ((u + v * 0.5) / 1.5) * 1.5;
    if (t < a) return {k: 0};
    if (t > one - 0.1) {
      const q = Math.abs(sn(t, 1.1, u * 0.8 + v * 0.3));
      return {k: q > 0.6 ? 1.5 : 1, p: 1};
    }
    return {k: 1, p: popIn(t, a, 0.2)};
  };
  const pencil = 0;
  return (
    <g>
      <Paint />
      {t < starch + 0.6 && (
        <Place id="dyehouse" v={v1} d={1}>
          {/* a brass basin of clear water */}
          <g transform="translate(900 1060)">
            <ellipse cx={0} cy={0} rx={300} ry={36} fill="#4a2a1a" opacity={0.25} />
            <path d="M-280 -150Q-260 -10 0 0Q260 -10 280 -150Z" fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
            <ellipse cx={0} cy={-150} rx={280} ry={44} fill="#9fd8ea" stroke={INK} strokeWidth={6} />
            <ellipse cx={-60} cy={-158} rx={150} ry={12} fill="#fff" opacity={0.5} />
            {[...Array(9)].map((_, i) => {
              const p = (t * 0.8 + rnd(i)) % 1;
              return <circle key={i} cx={-200 + rnd(i * 3) * 400} cy={-160 - p * 120} r={(8 + 12 * rnd(i * 5)) * (1 - p * 0.3)} fill="#eafaff" stroke="#6aaecc" strokeWidth={2} opacity={1 - p} />;
            })}
          </g>
          <Tara t={t} pose="dip" x={760} y={1070} gh={620} mood="happy2" />
          {/* her white cotton, held in both fists, dipping into the water */}
          <g transform={poseT('dip', 760, 1070, 620)}>
            <path d={`M498 735Q545 700 598 724Q650 738 690 692Q716 662 748 670Q775 705 778 745Q790 860 ${790 + scrub} 965Q700 ${990 + scrub} 600 975Q520 ${985 - scrub} ${492 - scrub} 950Q482 840 498 735Z`} fill="url(#pCloth)" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
            <path d="M560 760q10 90 -6 190M650 750q-8 100 14 210M720 720q10 110 -4 230" stroke="#d6d0e2" strokeWidth={10} fill="none" strokeLinecap="round" />
          </g>
          <ellipse cx={900} cy={912} rx={262} ry={40} fill="#9fd8ea" opacity={0.8} />
          {[0, 1, 2].map((i) => <Poof key={i} t={t} a={wash + i * 0.5} x={900 + (i - 1) * 140} y={900} r={70} n={7} c="#dff6ff" />)}
        </Place>
      )}
      <Iris id="i4" x={960} y={560} p={pr(t, starch, starch + 0.6, ei) * (1 - pr(t, marks, marks + 0.01))}>
        <Place id="weave" v={v2} d={1}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const X = [520, 820, 1130, 1420, 700, 1260][i],
              Y = [700, 820, 720, 840, 930, 960][i],
              up = clean > 0 ? Math.pow(cl(clean * 1.4 - rnd(i) * 0.4), 1.6) * 900 : 0;
            return (
              <g key={i} transform={`translate(0 ${-up})`}>
                {clean > 0 && <circle cx={X} cy={Y - 10} r={70} fill="#eafaff" opacity={0.55} stroke="#8fd0ea" strokeWidth={4} />}
                <Blob t={t} x={X} y={Y} r={i % 2 ? 70 : 84} c={i % 2 ? '#a08a6a' : '#d8d2c0'} seed={i} />
              </g>
            );
          })}
          {/* drops of colour that cannot get past the starch and dirt */}
          {t > block - 0.4 &&
            [0, 1, 2, 3, 4, 5].map((i) => {
              const X = [520, 820, 1130, 1420, 700, 1260][i],
                Y = [700, 820, 720, 840, 930, 960][i],
                d = t - (block - 0.4 + i * 0.12),
                yy = d < 0.35 ? Y - 500 + (d / 0.35) * 440 : Y - 60 - Math.sin(cl((d - 0.35) / 0.5) * Math.PI) * 120,
                xx = X + (d > 0.35 ? (d - 0.35) * 260 * (i % 2 ? 1 : -1) : 0);
              return d < 0 || d > 0.9 ? null : <path key={i} d={`M${xx} ${yy - 22}q-14 24 0 30q14 -6 0 -30z`} fill={RED} stroke={INK} strokeWidth={3} transform={`translate(${xx} ${yy}) scale(2.2) translate(${-xx} ${-yy})`} />;
            })}
          {[...Array(14)].map((_, i) => {
            const p = (t * 0.6 + rnd(i * 3)) % 1;
            return clean > 0 ? <circle key={i} cx={200 + rnd(i) * 1500 + sn(t, 2, i) * 20} cy={1100 - p * 1100} r={14 + 26 * rnd(i * 5)} fill="#eafaff" opacity={0.6 * clean} stroke="#8fd0ea" strokeWidth={3} /> : null;
          })}
        </Place>
        <Card t={t} a={wd(4, 'starch')} b={block - 0.1} x={960} y={170} s={64}>
          starch and dirt
        </Card>
        <Card t={t} a={block} b={wrong + 0.2} x={960} y={170} s={64}>
          they block the colour
        </Card>
        <Card t={t} a={wrong + 0.4} b={marks} x={960} y={170} s={64}>
          so: wash first
        </Card>
      </Iris>
      {t > marks && (
        <Place id="courtyard" v={v3} d={1}>
          {/* a low wooden table in the courtyard, the cloth spread on it */}
          <g strokeLinejoin="round">
            {[700, 1660].map((x) => <rect key={x} x={x - 16} y={830} width={32} height={230} fill="url(#pWood)" stroke={INK} strokeWidth={5} />)}
            <ellipse cx={1180} cy={1066} rx={560} ry={22} fill="#5a3a3a" opacity={0.2} />
            <path d="M610 600L1750 600L1800 800L560 800Z" fill="#c98a4a" stroke={INK} strokeWidth={6} />
            <path d="M560 800L1800 800L1800 840L560 840Z" fill="#8a5428" stroke={INK} strokeWidth={6} />
          </g>
          <g transform="translate(1180 700) scale(1 0.34)">
            <Dupatta t={t} id="d4" x={0} y={0} w={1080} h={500} col="#ffffff" dot={markDots} wave={0.1} ds={1.4} />
          </g>
          {/* Tara marks the dots with a fine stick held in her fingertips */}
          <Tara t={t} pose="pinch" x={470} y={1075} gh={640} mood="calm" />
          <g transform={poseT('pinch', 470, 1075, 640)}>
            <g transform={`translate(695 470) rotate(${20 + sn(t, 0.45) * 8})`} strokeLinejoin="round">
              <rect x={-6} y={-90} width={12} height={150} rx={4} fill="#ffc21a" stroke={INK} strokeWidth={4} />
              <path d="M-6 60L0 80L6 60Z" fill="#f3d6a8" stroke={INK} strokeWidth={4} />
            </g>
          </g>
        </Place>
      )}
      {t > marks && (
        <Card t={t} a={one} x={960} y={130} s={64}>
          one dot = one star
        </Card>
      )}
    </g>
  );
};

/* the cloth seen very close: a field of fine white weave */
const Macro: React.FC<{t: number; y0?: number; tint?: number; children?: any}> = ({t, y0 = 560, tint = 0, children}) => (
  <g>
    <defs>
      <linearGradient id="mac" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={mixc('#f4f0f8', '#ff5a6e', tint)} />
        <stop offset="1" stopColor={mixc('#ffffff', '#ff3a50', tint)} />
      </linearGradient>
    </defs>
    <path d={`M-100 ${y0}Q960 ${y0 - 40} 2020 ${y0}V1200H-100Z`} fill="url(#mac)" stroke={INK} strokeWidth={6} />
    <g opacity={0.35} stroke={mixc('#c9c2d8', '#b0102a', tint)} strokeWidth={3}>
      {[...Array(22)].map((_, i) => (
        <path key={i} d={`M-100 ${y0 + 12 + i * i * 1.3}Q960 ${y0 - 28 + i * i * 1.3} 2020 ${y0 + 12 + i * i * 1.3}`} fill="none" />
      ))}
      {[...Array(30)].map((_, i) => (
        <path key={i + 50} d={`M${960 + (i - 15) * 30} ${y0 - 20}L${960 + (i - 15) * 140} 1200`} fill="none" />
      ))}
    </g>
    {children}
  </g>
);

/* 5  Under the first dot goes a mustard seed ... always white thread, so that it has no colour of its own to leak. */
const S5: React.FC<T> = ({t}) => {
  const seed = L(5) + 0.05,
    pin = wd(5, 'pinches'),
    pull = wd(5, 'pulls'),
    wind = wd(5, 'winds'),
    tight = wd(5, 'Tight'),
    tighter = wd(5, 'Tighter'),
    always = wd(5, 'always') - 0.3,
    white = wd(5, 'white'),
    leak = wd(5, 'leak');
  const c1 = pin + 0.05,
    c2 = wind - 0.1,
    c3 = always;
  const bx = kf(t, [[seed, -150], [seed + 1.5, 960]], eo),
    rise = pr(t, pin - 0.15, pin + 0.35, back);
  const vA = fly(t, [[L(5) - 0.4, 960, 700, 1.25], [seed + 1.2, 960, 760, 1.45], [c1, 960, 720, 1.6]]);
  const vB = fly(t, [[c1, 1180, 560, 1.6], [pull + 0.5, 1150, 520, 1.5], [c2, 1100, 520, 1.45]]);
  const vC = knock(knock(fly(t, [[c2, 700, 620, 1.2], [tight, 760, 600, 1.25], [c3, 820, 580, 1.3]]), t, tight, 8), t, tighter, 14);
  const vD = fly(t, [[c3, 1500, 300, 1.5], [white, 1480, 720, 1.55], [LE(5) + 0.7, 1500, 740, 1.6]]);
  const sq = pr(t, tight - 0.05, tight + 0.2, back) * 0.5 + pr(t, tighter - 0.05, tighter + 0.2, back) * 0.5;
  const drip = pr(t, wd(5, 'colour') - 0.2, leak, lin);
  return (
    <g>
      <Paint />
      {t < c1 && (
        <g>
          <Place id="courtyard" v={vA} d={0.5} />
          <Layer v={vA}>
            <Macro t={t} y0={600}>
              {/* the seed rolls in under the cloth: a bump that travels */}
              <ellipse cx={bx} cy={840} rx={150} ry={46} fill="#cfc6dc" opacity={0.6} />
              {t < seed + 1.45 && <Seed t={t} x={bx} y={812} r={44} spin={(bx + 150) * 0.6} />}
              <path d={`M${bx - 200} 860C${bx - 90} 860 ${bx - 70 + rise * 30} ${790 - rise * 300} ${bx - 40} ${780 - rise * 330}C${bx - 20} ${762 - rise * 336} ${bx + 20} ${762 - rise * 336} ${bx + 40} ${780 - rise * 330}C${bx + 70 - rise * 30} ${790 - rise * 300} ${bx + 90} 860 ${bx + 200} 860Z`} fill="url(#pKnot)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <circle cx={bx} cy={772 - rise * 334} r={14} fill="#4a5fa0" opacity={0.75} />
              <circle cx={960} cy={796} r={12} fill="#4a5fa0" opacity={0.6 * (1 - pr(t, seed + 1.3, seed + 1.5))} />
            </Macro>
          </Layer>
          <Card t={t} a={wd(5, 'mustard')} x={960} y={190} s={64}>
            a mustard seed
          </Card>
        </g>
      )}
      {t >= c1 && t < c2 && (
        <Place id="dyehouse" v={vB} d={1}>
          <Tara t={t} pose="pinch" x={1000} y={1150} gh={980} mood={t > pull ? 'happy2' : 'calm'} />
          <g transform={poseT('pinch', 1000, 1150, 980)}>
            {/* the cloth hangs from her fingertips, the seed is the round bump at the top */}
            <g transform={`translate(0 ${-pr(t, pull, pull + 0.5, back) * 26})`}>
              <path d="M693 452Q712 470 704 500Q700 520 712 540Q760 600 840 690L560 700Q640 610 680 540Q690 520 684 500Q676 470 693 452Z" fill="url(#pCloth)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <path d="M690 560q-30 70 -70 130M700 560q10 70 40 130" stroke="#d6d0e2" strokeWidth={5} fill="none" />
              <circle cx={694} cy={478} r={14} fill="#f8f4ff" stroke={INK} strokeWidth={3} />
              <circle cx={690} cy={473} r={4} fill="#fff" />
            </g>
          </g>
          <Sparks t={t} n={4} x={1100} y={420} w={200} h={160} c="#fff6d0" r={14} />
        </Place>
      )}
      {t >= c2 && t < c3 && (
        <g>
          <Place id="dyehouse" v={vC} d={1}>
            <Tara t={t} pose="tie" x={560} y={1100} gh={900} mood={t > tighter ? 'sly' : 'calm'} ly={0.7} />
          </Place>
          {/* what her fingers are doing, close up */}
          <g transform={`translate(1350 560) scale(${popIn(t, c2, 0.4)})`}>
            <clipPath id="in5">
              <circle r={360} />
            </clipPath>
            <circle r={372} fill="#fffaf0" stroke={NAVY} strokeWidth={8} />
            <g clipPath="url(#in5)">
              <rect x={-400} y={-400} width={800} height={800} fill="#ffe3c0" />
              <Glow x={-100} y={-200} r={500} c="#fff6d8" />
              <rect x={-400} y={200} width={800} height={200} fill="#f3eef8" />
              <Knot t={t} x={0} y={260} s={1.25} wind={pr(t, wind, tight - 0.1, lin)} squeeze={sq} face={popIn(t, tighter)} mood="firm" />
              {/* the thread runs off to her hands */}
              <path d={`M-50 ${30 - (pr(t, wind, tight, lin) * 7) * 17}Q-200 -60 -420 ${-60 + sn(t, 0.3) * 20}`} stroke={INK} strokeWidth={10} fill="none" />
              <path d={`M-50 ${30 - (pr(t, wind, tight, lin) * 7) * 17}Q-200 -60 -420 ${-60 + sn(t, 0.3) * 20}`} stroke="#fff" strokeWidth={5} fill="none" />
              {t > tighter && [0, 1, 2].map((i) => <path key={i} d={`M${-150 - i * 24} ${-60 - i * 30}l-40 -20M${150 + i * 24} ${-60 - i * 30}l40 -20`} stroke={NAVY} strokeWidth={6} strokeLinecap="round" opacity={1 - pr(t, tighter + 0.3, tighter + 0.8)} />)}
            </g>
          </g>
          <Pop t={t} a={tight} b={tighter - 0.05} x={1350} y={150} s={100} c="#ffffff">
            Tight.
          </Pop>
          <Pop t={t} a={tighter} x={1350} y={150} s={120} c={YEL} r={-4}>
            TIGHTER!
          </Pop>
        </g>
      )}
      {t >= c3 && (
        <g>
          <Place id="dyehouse" v={vD} d={1}>
            {/* two spools on the work table: white thread, and pink thread that bleeds */}
            <Spool x={1360} y={752} s={1.0} c="#ffffff" />
            <Spool x={1580} y={752} s={1.0} c="#ff4f9a" a={sn(t, 1.2) * 2} />
            <path d={`M1630 750Q1680 800 1660 830`} stroke="#ff4f9a" strokeWidth={6} fill="none" />
            {drip > 0 && <path d={`M1660 830q-8 ${16 + drip * 30} 0 ${20 + drip * 30}q8 -4 0 ${-(20 + drip * 30)}z`} fill="#ff4f9a" stroke={INK} strokeWidth={2} />}
            <g transform="translate(1660 920) scale(0.42)">
              <Knot t={t} x={0} y={0} s={1} tip={mixc('#ffffff', '#ff8fbf', pr(t, leak - 0.3, leak + 0.3))} face={0} />
            </g>
            <ellipse cx={1660} cy={916} rx={80} ry={12} fill="#ff4f9a" opacity={0.6 * pr(t, leak - 0.3, leak + 0.3)} />
            <g transform={`translate(1360 600) scale(${popIn(t, white)})`}>
              <circle r={44} fill="#2bb673" stroke={INK} strokeWidth={5} />
              <path d="M-20 0l14 16l26 -30" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </Place>
          <Card t={t} a={white} b={leak - 0.2} x={1000} y={180} s={64}>
            always white thread
          </Card>
          {t > leak - 0.1 && (
            <g transform={`translate(1500 300) scale(${popIn(t, leak - 0.1)})`}>
              <circle r={60} fill="#e5484d" stroke="#fff" strokeWidth={8} />
              <path d="M-24 -24L24 24M24 -24L-24 24" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* 6  One knot. One star. Only two hundred and ninety-nine to go ... remembered their homework. */
const Floor: React.FC<{t: number; dot: (i: number, u: number, v: number) => DotState; id: string}> = ({t, dot, id}) => (
  <g transform="translate(1120 945) scale(1 0.42)">
    <Dupatta t={t} id={id} x={0} y={0} w={980} h={420} col="#ffffff" dot={dot} wave={0.08} ds={1.5} />
  </g>
);
const S6: React.FC<T> = ({t}) => {
  const star = wd(6, 'star'),
    only = wd(6, 'Only') - 0.2,
    band = wd(6, 'bandhani'),
    tie = wd(6, 'tie'),
    cous = wd(6, 'cousins') - 0.4,
    home = wd(6, 'homework');
  const vA = fly(t, [[L(6) - 0.4, 960, 720, 1.5], [only, 960, 700, 1.6]]);
  const vB = knock(fly(t, [[only, 1080, 900, 1.6], [only + 0.9, 900, 820, 1.35], [band, 960, 800, 1.3], [tie + 0.4, 900, 820, 1.45], [cous, 880, 820, 1.45]]), t, only + 0.9, 8);
  const vC = fly(t, [[cous, 800, 820, 1.55], [home, 900, 800, 1.45], [LE(6) + 0.7, 920, 800, 1.45]]);
  const lapse = pr(t, wd(6, 'ninety-nine') + 0.5, cous, lin);
  const tied = (i: number, u: number, v: number): DotState => {
    if (i === 162) return {k: 2};
    const a = (u * 0.6 + v * 0.4) * 0.95;
    return lapse > a ? {k: 2, p: popIn(t, wd(6, 'ninety-nine') + 0.5 + a * (cous - wd(6, 'ninety-nine') - 0.5), 0.2)} : {k: 1};
  };
  const count = DOTS.filter(([u, v], i) => tied(i, u, v).k === 2).length;
  const sun = lapse;
  return (
    <g>
      <Paint />
      {t < only && (
        <g>
          <Place id="courtyard" v={vA} d={0.5} />
          <Layer v={vA}>
            <Macro t={t} y0={600}>
              <Knot t={t} x={960} y={900} s={1.15} mood={t > star ? 'proud' : 'firm'} />
              {t > star && <StarDot x={1260} y={640} s={70 * popIn(t, star)} tw={Math.max(0, sn(t, 1.1)) ** 4} ghost />}
            </Macro>
          </Layer>
          <Card t={t} a={wd(6, 'One')} x={500} y={300} s={86}>
            1
          </Card>
        </g>
      )}
      {t >= only && t < cous && (
        <g>
          <Place id="courtyard" v={vB} d={1}>
            <Floor t={t} dot={tied} id="f6" />
            <Tara t={t} pose="tie" x={380} y={1072} gh={640} mood={t < wd(6, 'go') + 0.4 ? 'shock' : 'calm'} lx={0.6} ly={0.6} />
          </Place>
          {/* the sun crosses the sky: the light sweeps */}
          <rect width={1920} height={1080} fill="#ffb347" opacity={0.12 * Math.sin(sun * Math.PI)} style={{mixBlendMode: 'multiply'}} />
          <Card t={t} a={only + 0.6} b={band - 0.2} x={1500} y={150} s={84} fg="#d10a22">
            {300 - count + ' TO GO'}
          </Card>
          {t > band - 0.2 && (
            <Card t={t} a={band - 0.2} x={1560} y={150} s={70}>
              {count + ' / 300'}
            </Card>
          )}
          <Card t={t} a={band} x={820} y={150} s={80} fg="#d10a22">
            BANDHANI
          </Card>
          <Card t={t} a={tie - 0.5} x={820} y={290} s={50}>
            {'from a word meaning "to tie"'}
          </Card>
        </g>
      )}
      {t >= cous && (
        <g>
          <Place id="courtyard" v={vC} d={1}>
            {[0, 1, 2, 3, 4].map((i) => {
              const a = cous + 0.5 + i * 0.42,
                gone = pr(t, a, a + 0.25);
              return (
                <g key={i}>
                  <Slippers x={760 + i * 120} y={852 + (i % 2) * 6} s={1.3} c={['#e0457a', '#22a3b8', '#ffc21a', '#7b4dff', '#2bb673'][i]} o={1 - gone} />
                  <Poof t={t} a={a} x={760 + i * 120} y={830} r={80} n={7} c="#fff3dc" />
                  {t > a && t < a + 0.5 && <path d={`M${760 + i * 120} 810L${960} ${660}`} stroke="#fff" strokeWidth={8} strokeDasharray="20 18" opacity={1 - (t - a) * 2} strokeLinecap="round" />}
                </g>
              );
            })}
            <Floor t={t} dot={tied} id="f6b" />
            <Tara t={t} pose="tie" x={380} y={1072} gh={640} mood={t > home - 0.6 ? 'sour' : 'worry'} lx={0.9} ly={-0.2} />
          </Place>
          <Card t={t} a={home} x={1300} y={260} s={60}>
            suddenly: homework!
          </Card>
        </g>
      )}
    </g>
  );
};

/* 7  By evening, the cloth looks like an angry hedgehog. But will it hold? The pot is ready. Red is warm. Red is hungry. Red can hardly wait. */
const Hedgehog: React.FC<{t: number; x: number; y: number; s?: number; bristle?: number; shake?: number; mood?: 'cross' | 'scared'}> = ({t, x, y, s = 1, bristle = 0, shake = 0, mood = 'cross'}) => (
  <g transform={`translate(${x + Math.sin(t * 40) * shake * 6} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={300} ry={40} fill="#5a3a3a" opacity={0.25} />
    {[...Array(40)].map((_, i) => {
      const g = Math.PI * (0.04 + 0.92 * (i / 39)),
        r = 230 + (i % 3) * 18,
        X = -Math.cos(g) * r * 1.15,
        Y = -Math.sin(g) * r * 0.85;
      return <KnotDot key={i} x={X} y={Y + 40} s={34 + bristle * 10} a={(-Math.cos(g) * 70) + sn(t, 0.2, i * 0.3) * 8 * bristle} />;
    })}
    <path d="M-290 0Q-300 -230 0 -240Q300 -230 290 0Q0 20 -290 0Z" fill="url(#pCloth)" stroke={INK} strokeWidth={7} />
    {[...Array(44)].map((_, i) => {
      const X = -250 + (i % 11) * 50 + (Math.floor(i / 11) % 2) * 25,
        Y = -20 - Math.floor(i / 11) * 50;
      if (Math.abs(X) > 270 * Math.sqrt(Math.max(0, 1 - ((Y + 10) / 230) ** 2)) - 20 || Math.abs(X) < 140 && Y < -60 && Y > -170) return null;
      return <KnotDot key={i + 100} x={X} y={Y} s={24 + bristle * 4} a={X * 0.1 + sn(t, 0.25, i * 0.2) * 6 * bristle} />;
    })}
    <g transform="translate(0 -110)">
      {[-1, 1].map((d) => (
        <g key={d}>
          <circle cx={d * 60} cy={0} r={30} fill="#fff" stroke={INK} strokeWidth={6} />
          <circle cx={d * 60 + 6} cy={4} r={13} fill={NAVY} />
          <path d={mood === 'cross' ? `M${d * 100} -50L${d * 28} -26` : `M${d * 100} -40L${d * 28} -54`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
        </g>
      ))}
      <path d={mood === 'cross' ? 'M-30 64Q0 44 30 64' : 'M-26 60q8 -10 17 0t17 0t17 0'} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  </g>
);
const Cutlery: React.FC<{x: number; y: number; a: number; fork?: boolean}> = ({x, y, a, fork}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    <rect x={-7} y={-10} width={14} height={90} rx={6} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
    {fork ? <path d="M-16 -10V-70M-5 -10V-74M5 -10V-74M16 -10V-70M-16 -10H16" stroke={INK} strokeWidth={6} strokeLinecap="round" /> : <path d="M-10 -10V-60Q10 -90 12 -60V-10Z" fill="#eef4f8" stroke={INK} strokeWidth={4} />}
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const angry = wd(7, 'angry'),
    hold = wd(7, 'hold'),
    pot = wd(7, 'pot') - 0.3,
    warm = wd(7, 'warm'),
    hungry = wd(7, 'hungry'),
    wait = wd(7, 'hardly');
  const vA = fly(t, [[L(7) - 0.4, 960, 600, 1.08], [angry, 1060, 700, 1.3], [hold, 980, 700, 1.25], [pot, 960, 680, 1.2]]);
  const vB = knock(fly(t, [[pot, 700, 700, 1.15], [warm - 0.3, 1000, 640, 1.2], [hungry, 1150, 560, 1.45], [wait, 1150, 560, 1.5], [LE(7) + 0.7, 1150, 600, 1.4]]), t, wait + 0.3, 6);
  const rise = pr(t, warm - 0.7, warm, back),
    hop = t > wait ? Math.abs(Math.sin((t - wait) * 7)) * 40 : 0;
  return (
    <g>
      <Paint />
      {t < pot ? (
        <g>
          <Place id="terrace" v={vA} d={1}>
            <Tara t={t} pose="tired" x={600} y={1060} gh={600} mood={t > hold ? 'worry' : 'calm'} shut={t < angry ? 0.6 : 0} lx={0.8} ly={0.3} />
            <Hedgehog t={t} x={1240} y={1010} s={0.95} bristle={pr(t, angry - 0.2, angry + 0.3, back)} shake={t > hold - 0.1 && t < hold + 0.8 ? 1 : 0} mood={t > hold ? 'scared' : 'cross'} />
          </Place>
          {/* evening light */}
          <rect width={1920} height={1080} fill="#ff9a3a" opacity={0.18} style={{mixBlendMode: 'multiply'}} />
          <Glow x={1700} y={200} r={500} c="#fff0b0" o={0.5} />
          <Card t={t} a={angry + 0.2} b={hold - 0.1} x={1240} y={330} s={60}>
            an angry hedgehog
          </Card>
          <Pop t={t} a={hold} x={1240} y={330} s={100} c={YEL}>
            will it hold?
          </Pop>
        </g>
      ) : (
        <g>
          <Place id="dyehouse" v={vB} d={1}>
            <Pot t={t} x={1150} y={1080} s={0.8} liquid="#e3122b" steam={pr(t, warm - 0.4, warm + 0.4)} bubble={pr(t, pot, pot + 1)} />
            <g transform={`translate(1150 ${mix(880, 700, rise) - hop})`}>
              <clipPath id="pot7">
                <rect x={-400} y={-600} width={800} height={600 + (815 - mix(880, 700, rise) + hop)} />
              </clipPath>
              <g clipPath="url(#pot7)">
                <Red
                  t={t}
                  x={0}
                  y={0}
                  r={150}
                  mood={t > hungry - 0.2 ? 'hungry' : 'vain'}
                  lx={-0.6}
                  ly={0.1}
                  crown={popIn(t, warm)}
                  napkin={popIn(t, hungry)}
                  arms={t > hungry ? [[-230, -40 + sn(t, 0.4) * 30 * (t > wait ? 1 : 0)], [230, -40 - sn(t, 0.4) * 30 * (t > wait ? 1 : 0)]] : []}
                />
                {t > hungry && <Cutlery x={-230} y={-60 + sn(t, 0.4) * 30 * (t > wait ? 1 : 0)} a={-10} fork />}
                {t > hungry && <Cutlery x={230} y={-60 - sn(t, 0.4) * 30 * (t > wait ? 1 : 0)} a={10} />}
              </g>
            </g>
            <Tara t={t} pose="wait" x={480} y={1076} gh={560} mood="worry" lx={0.9} o={pr(t, pot, pot + 0.4) * (1 - pr(t, hungry - 0.6, hungry - 0.2))} />
          </Place>
          <Pop t={t} a={warm} b={hungry - 0.1} x={1500} y={220} s={90} c="#ffd8a0">
            warm
          </Pop>
          <Pop t={t} a={hungry} x={1560} y={220} s={100} c="#ff6a7a" r={4}>
            hungry
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 8  In it goes. Red races along every thread ... A fixer, like salt or vinegar ... Then it meets the first knot. */
const S8: React.FC<T> = ({t}) => {
  const goes = wd(8, 'goes'),
    race = wd(8, 'races') - 0.3,
    holds = wd(8, 'holds'),
    fix = wd(8, 'fixer') - 0.4,
    salt = wd(8, 'salt'),
    vin = wd(8, 'vinegar'),
    stay = wd(8, 'stay'),
    win = wd(8, 'winning') - 0.5,
    meets = wd(8, 'meets'),
    knot = wd(8, 'knot');
  const vA = knock(fly(t, [[L(8) - 0.4, 960, 600, 1.15], [goes, 1100, 640, 1.3], [race, 1120, 620, 1.5]]), t, goes, 22);
  const vB = fly(t, [[race, 400, 600, 1.45], [holds, 1500, 600, 1.4], [fix, 1550, 640, 1.5]]);
  const vC = fly(t, [[fix, 960, 400, 1.3], [stay, 960, 560, 1.12], [win, 960, 560, 1.06]]);
  const vD = knock(fly(t, [[win, 760, 600, 1.4], [meets, 960, 580, 1.15], [knot, 1100, 560, 1.25], [LE(8) + 0.6, 1050, 560, 1.2]]), t, knot, 24);
  const front = mix(-200, 2200, pr(t, race + 0.2, holds, (x) => x));
  const lower = pr(t, L(8) - 0.3, goes, ei);
  return (
    <g>
      <Paint />
      {t < race && (
        <Place id="dyehouse" v={vA} d={1}>
          <Red t={t} x={1150} y={790} r={130 * (1 - pr(t, goes - 0.2, goes))} mood="hungry" lx={-0.5} ly={-0.6} crown={1} o={1} shadow={false} />
          <Tara t={t} pose="dip" x={880} y={1074} gh={620} mood="worry" />
          <g transform={poseT('dip', 880, 1074, 620)}>
            <clipPath id="dip8">
              <rect x={0} y={0} width={1000} height={(835 - 1074) / (620 / 1320) + 1249} />
            </clipPath>
            <g clipPath="url(#dip8)">
            <g transform={`translate(0 ${lower * 40})`}>
              <path d="M498 735Q545 700 598 724Q650 738 690 692Q716 662 748 670Q775 705 778 745Q790 860 790 965Q700 990 600 975Q520 985 492 950Q482 840 498 735Z" fill="url(#pCloth)" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
              {[...Array(14)].map((_, i) => <KnotDot key={i} x={510 + rnd(i * 3) * 260} y={700 + rnd(i * 5) * 60} s={16} a={(rnd(i) - 0.5) * 60} />)}
            </g>
            </g>
          </g>
          {/* the bristling knotted cloth goes in */}
          <Hedgehog t={t} x={1060} y={830 + lower * 150} s={0.32} bristle={1} mood="scared" />
          <Pot t={t} x={1150} y={1080} s={0.8} liquid="#e3122b" bubble={1} />
          {t > goes && t < goes + 0.7 && (
            <path d={(() => { const k = Math.sin(cl((t - goes) / 0.7) * Math.PI); return `M960 815Q1000 ${815 - 220 * k} 1040 800Q1090 ${790 - 300 * k} 1150 790Q1210 ${790 - 280 * k} 1260 800Q1300 ${815 - 200 * k} 1340 815Z`; })()} fill="#ff3446" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          )}
          {t > goes && t < goes + 1 && [...Array(14)].map((_, i) => {
            const d = t - goes,
              an = -Math.PI * (0.08 + 0.5 * rnd(i)),
              sp = 500 + 500 * rnd(i * 3);
            return <circle key={i} cx={1150 + Math.cos(an) * sp * d} cy={790 + Math.sin(an) * sp * d + 1200 * d * d} r={14 + 10 * rnd(i * 7)} fill={RED} stroke={INK} strokeWidth={3} />;
          })}
          <Pop t={t} a={goes} x={1150} y={400} s={140} c="#ff4155" edge="#ffffff" r={-5}>
            SPLASH!
          </Pop>
        </Place>
      )}
      {t >= race && t < fix && (
        <g>
          <Place id="weave" v={vB} d={1}>
            <Tint id="t8" c="#ff7086" o={0.8}>
              <rect x={-200} y={-200} width={front + 200} height={1480} fill="#fff" />
              {[...Array(8)].map((_, i) => <ellipse key={i} cx={front} cy={i * 170} rx={90 + 40 * Math.abs(sn(t, 0.5, i * 0.2))} ry={110} fill="#fff" />)}
            </Tint>
            <Red t={t} x={Math.min(front, 1750)} y={560 + Math.abs(Math.sin(t * 6)) * -50} r={130} sy={0.85} mood={t > holds - 0.2 ? 'happy' : 'vain'} lean={t > holds ? 0 : 18} lx={1} crown={1} arms={t > holds ? [[-170, 120], [170, 120]] : [[-200, -40], [190, 30]]} />
            {t < holds && [...Array(6)].map((_, i) => <rect key={i} x={Math.min(front, 1750) - 300 - rnd(i) * 300} y={460 + i * 40} width={180} height={8} rx={4} fill="#fff" opacity={0.6} />)}
          </Place>
          <Card t={t} a={wd(8, 'thread')} b={holds - 0.1} x={760} y={170} s={64}>
            along every thread
          </Card>
          <Card t={t} a={holds} x={760} y={170} s={64}>
            and it holds on
          </Card>
        </g>
      )}
      {t >= fix && t < win && (
        <g>
          <Place id="redsea" v={vC} d={1}>
            <Red t={t} x={960} y={620} r={170} mood={t > stay ? 'happy' : 'vain'} lx={0} ly={-0.7} crown={1} />
            {[...Array(9)].map((_, i) => {
              const a = salt - 0.3 + i * 0.16,
                fall = pr(t, a, a + 1.4, eo),
                g = (i / 9) * Math.PI * 2,
                X = mix(300 + rnd(i) * 1300, 960 + Math.cos(g) * 230, fall),
                Y = mix(-80, 620 + Math.sin(g) * 210, fall);
              return t < a ? null : <Crystal key={i} t={t} x={X} y={Y} s={1.3} lock={pr(t, stay - 0.3 + i * 0.05, stay + i * 0.05, back)} seed={i} />;
            })}
            {/* a bottle of vinegar pours */}
            {t > vin - 0.5 && (
              <g transform={`translate(1560 ${mix(-200, 260, pr(t, vin - 0.5, vin, eo))}) rotate(${mix(0, 120, pr(t, vin, vin + 0.5))})`} strokeLinejoin="round">
                <path d="M-40 60V-40Q-40 -70 -16 -80V-120H16V-80Q40 -70 40 -40V60Z" fill="url(#pGlass)" stroke={INK} strokeWidth={5} />
                <path d="M-36 0V56H36V0Z" fill="#f3e9b0" opacity={0.8} />
                <rect x={-18} y={-136} width={36} height={20} rx={4} fill="#c0392b" stroke={INK} strokeWidth={4} />
              </g>
            )}
            {t > vin + 0.4 && [0, 1, 2, 3].map((i) => {
              const p = ((t - vin) * 1.4 + i / 4) % 1;
              return <path key={i} d={`M${1480 - p * 200} ${320 + p * 280}q-8 14 0 20q8 -6 0 -20z`} fill="#f9f2c8" stroke={INK} strokeWidth={2} transform={`translate(${1480 - p * 200} ${320 + p * 280}) scale(2) translate(${-(1480 - p * 200)} ${-(320 + p * 280)})`} />;
            })}
          </Place>
          <Motes t={t} n={30} c="#ffd0a0" o={0.6} vy={-30} />
          <Card t={t} a={wd(8, 'fixer')} x={960} y={160} s={70}>
            FIXER: salt or vinegar
          </Card>
        </g>
      )}
      {t >= win && (
        <g>
          <Place id="weave" v={vD} d={1}>
            <Tint id="t8b" c="#ff7086" o={0.8}>
              <rect x={-200} y={-200} width={2320} height={1480} fill="#fff" />
            </Tint>
            <Knot t={t} x={1450} y={mix(1500, 1000, pr(t, meets - 0.4, meets + 0.4, back))} s={2.4} mood={t > knot ? 'firm' : 'calm'} face={popIn(t, knot - 0.2)} />
            <Red t={t} x={kf(t, [[win, 700], [meets, 800], [knot - 0.1, 1060], [knot + 0.15, 960], [knot + 1, 900]])} y={640} r={150} mood={t > knot ? 'shock' : t > meets ? 'vain' : 'happy'} lx={0.9} crown={1} sy={t > knot && t < knot + 0.3 ? 1.12 : 1} arms={t < meets ? [[-230, -170], [230, -170]] : []} lean={t > knot ? -14 : 0} />
            <Poof t={t} a={knot} x={1180} y={640} r={160} n={10} c="#fff3f0" />
          </Place>
          <Pop t={t} a={wd(8, 'winning')} b={meets - 0.1} x={760} y={220} s={110} c={YEL}>
            winning!
          </Pop>
          <Pop t={t} a={knot} x={960} y={200} s={120} c="#ffffff" r={-3}>
            BONK
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 9  Inside the knot, the cloth is squeezed so tightly that there is no room to get in. Red pushes. Red pushes harder. The knot says, no. */
const S9: React.FC<T> = ({t}) => {
  const sq = wd(9, 'squeezed'),
    room = wd(9, 'room'),
    push = wd(9, 'pushes') - 0.4,
    hard = wd(9, 'harder'),
    says = wd(9, 'knot', 2) - 0.2,
    no = wd(9, 'no');
  const vA = fly(t, [[L(9) - 0.4, 960, 540, 1.04], [sq, 960, 640, 1.2], [room, 960, 760, 1.5], [push, 960, 780, 1.55]]);
  const vB = knock(fly(t, [[push, 960, 395, 1.4], [hard, 960, 395, 1.5], [says, 960, 395, 1.45]]), t, hard, 10);
  const vC = knock(fly(t, [[says, 1100, 560, 1.4], [no, 1060, 560, 1.25], [LE(9) + 0.7, 1060, 560, 1.22]]), t, no, 26);
  const close = pr(t, sq - 0.2, sq + 0.6, back);
  /* the painted fold itself closes in: its two sides slide towards the seed */
  const Squeeze: React.FC<{v: View; children?: any}> = ({v, children}) => {
    const [cx] = proj(v, 950, 900),
      g = 210 * v.z,
      dx = close * 118 * v.z;
    return (
      <g>
        <Place id="knotcave" v={v} d={1} />
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${-d * dx} 0)`}>
            <clipPath id={'sq' + d}>
              <path d={d < 0 ? `M-400 -100H${cx - g}Q${cx - g * 0.7} 540 ${cx - g} 1200H-400Z` : `M2400 -100H${cx + g}Q${cx + g * 0.7} 540 ${cx + g} 1200H2400Z`} />
            </clipPath>
            <g clipPath={`url(#sq${d})`}>
              <Place id="knotcave" v={v} d={1} />
              <path d={d < 0 ? `M${cx - g} -100Q${cx - g * 0.7} 540 ${cx - g} 1200` : `M${cx + g} -100Q${cx + g * 0.7} 540 ${cx + g} 1200`} stroke="#c9a8c8" strokeWidth={16} fill="none" opacity={0.6 * close} />
            </g>
          </g>
        ))}
        <Layer v={v}>{children}</Layer>
      </g>
    );
  };
  const finger = pr(t, push, push + 0.8, eo) + pr(t, hard - 0.2, hard + 0.5, back) * 0.25;
  return (
    <g>
      <Paint />
      {t < push && (
        <g>
          <Squeeze v={vA}>
            <Zzz t={t} x={980} y={860} s={1.2} />
          </Squeeze>
          <Card t={t} a={sq} b={push} x={960} y={160} s={64}>
            squeezed tight
          </Card>
          <Card t={t} a={room + 0.2} b={push} x={960} y={290} s={56}>
            no room to get in
          </Card>
        </g>
      )}
      {t >= push && t < says && (
        <g>
          <Squeeze v={vB}>
            {/* Red's finger, tapering into the gap, and stuck */}
            {(() => {
              const tip = 330 + finger * 300,
                col = mixc('#f0223a', '#b02a9c', pr(t, hard - 0.3, hard + 0.3)),
                wob = sn(t, 0.25) * 6;
              const d = `M905 300Q930 ${tip * 0.6} ${953 + wob} ${tip}Q960 ${tip + 14} ${967 + wob} ${tip}Q990 ${tip * 0.6} 1015 300Z`;
              return (
                <g>
                  <path d={d} fill={col} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
                  <path d={`M935 320Q948 ${tip * 0.55} 958 ${tip - 40}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
                </g>
              );
            })()}
            <Red t={t} x={960} y={250 + sn(t, 0.18) * 6} r={140} sy={0.9} mood={t > hard - 0.3 ? 'strain' : 'cross'} purple={pr(t, hard - 0.3, hard + 0.4)} lx={0} ly={0.9} crown={1} shadow={false} />
          </Squeeze>
          <Pop t={t} a={wd(9, 'pushes')} b={hard - 0.1} x={1500} y={620} s={90} c="#ffffff">
            push...
          </Pop>
          <Pop t={t} a={hard} x={1500} y={620} s={110} c="#ff9ae8" r={5}>
            PUSH!
          </Pop>
        </g>
      )}
      {t >= says && (
        <Place id="weave" v={vC} d={1}>
          <Tint id="t9" c="#ff7086" o={0.8}>
            <rect x={-200} y={-200} width={2320} height={1480} fill="#fff" />
          </Tint>
          <Knot t={t} x={1250} y={1000} s={2.3} mood={t > no ? 'no' : 'firm'} />
          <Red t={t} x={kf(t, [[says, 870], [no, 900], [no + 0.2, 640], [no + 1, 600]])} y={680} r={150} mood={t > no ? 'sad' : 'strain'} purple={1 - pr(t, no, no + 0.8)} lx={0.9} crown={1} flat={t > no ? 0.3 : 0} sy={t > no ? 0.8 : 1} lean={t > no ? -12 : 8} />
          <Card t={t} a={no} x={800} y={275} s={150} fg="#d10a22">
            NO.
          </Card>
        </Place>
      )}
    </g>
  );
};

/* 10  So change the guard, and you change the pattern ... leheriya ... shibori ... batik. */
const Bench: React.FC = () => (
  <g strokeLinejoin="round">
    {[-200, 600, 1400, 2200, 3000].map((x) => <rect key={x} x={x - 18} y={900} width={36} height={260} fill="url(#pWood)" stroke={INK} strokeWidth={5} />)}
    <ellipse cx={1500} cy={1150} rx={2200} ry={30} fill="#5a3a3a" opacity={0.18} />
    <path d="M-500 800H3500L3540 870H-540Z" fill="#d49a5a" stroke={INK} strokeWidth={6} />
    <path d="M-540 870H3540V905H-540Z" fill="#8a5428" stroke={INK} strokeWidth={6} />
  </g>
);
const Guard: React.FC<{t: number; x: number; y: number; kind: 'knot' | 'band' | 'clamp' | 'wax'; s?: number; mood?: 'firm' | 'proud'}> = ({t, x, y, kind, s = 1, mood = 'firm'}) => {
  const face = (
    <g>
      {[-1, 1].map((d) => (
        <g key={d}>
          <circle cx={d * 14} cy={0} r={8} fill="#fff" stroke={NAVY} strokeWidth={3} />
          <circle cx={d * 14 + 1} cy={1} r={3.5} fill={NAVY} />
          <path d={mood === 'firm' ? `M${d * 24} -16L${d * 6} -10` : `M${d * 22} -14L${d * 6} -16`} stroke={NAVY} strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
      <path d={mood === 'firm' ? 'M-7 16h14' : 'M-8 13q8 7 16 0'} stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + Math.abs(sn(t, 0.8, x * 0.001)) * -6}) scale(${s})`} strokeLinejoin="round">
      <ellipse cx={0} cy={4} rx={50} ry={9} fill="#3a1a1a" opacity={0.2} />
      {kind === 'knot' && (
        <g transform="translate(0 0) scale(0.32)">
          <Knot t={t} x={0} y={0} s={1} face={0} />
        </g>
      )}
      {kind === 'band' && <path d="M-40 -10Q0 -30 40 -10V-50Q0 -70 -40 -50Z" fill="#ffc21a" stroke={INK} strokeWidth={4} />}
      {kind === 'clamp' && (
        <g>
          <rect x={-46} y={-80} width={24} height={80} rx={5} fill="url(#pWood)" stroke={INK} strokeWidth={4} />
          <rect x={22} y={-80} width={24} height={80} rx={5} fill="url(#pWood)" stroke={INK} strokeWidth={4} />
          <rect x={-50} y={-50} width={100} height={12} rx={5} fill="#9aa6b8" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {kind === 'wax' && <path d="M0 -84Q-38 -30 -36 -16A36 36 0 0 0 36 -16Q38 -30 0 -84Z" fill="#fff3c4" stroke={INK} strokeWidth={4} />}
      <g transform={`translate(0 ${kind === 'knot' ? -78 : kind === 'band' ? -34 : kind === 'clamp' ? -100 : -28})`}>{face}</g>
    </g>
  );
};
/** a small square of finished cloth showing a pattern */
const Swatch: React.FC<{t: number; x: number; y: number; w: number; h: number; kind: 'lehe' | 'shibori' | 'batik'; open: number; id: string}> = ({t, x, y, w, h, kind, open, id}) => {
  if (open <= 0) return null;
  const W = w * open;
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}>
        <path d={`M${-W / 2} ${-h / 2}Q0 ${-h / 2 - 10 + sn(t, 2) * 6} ${W / 2} ${-h / 2}V${h / 2}Q0 ${h / 2 + 10 + sn(t, 2) * 6} ${-W / 2} ${h / 2}Z`} />
      </clipPath>
      <path d={`M${-W / 2 + 10} ${-h / 2 + 14}H${W / 2 + 10}V${h / 2 + 14}H${-W / 2 + 10}Z`} fill="#3a1a1a" opacity={0.18} />
      <g clipPath={`url(#${id})`}>
        {kind === 'lehe' && (
          <g>
            <rect x={-w} y={-h} width={2 * w} height={2 * h} fill="#e3122b" />
            {[...Array(14)].map((_, i) => (
              <path key={i} d={`M${-w + i * 70} ${-h}q30 ${h * 0.5} 0 ${h}t0 ${h}`} stroke={i % 2 ? '#ffc21a' : '#fffaf0'} strokeWidth={22} fill="none" transform={`rotate(-35)`} />
            ))}
          </g>
        )}
        {kind === 'shibori' && (
          <g>
            <rect x={-w} y={-h} width={2 * w} height={2 * h} fill="#1f4fa0" />
            {[...Array(5)].map((_, i) =>
              [...Array(4)].map((_, j) => (
                <g key={i + '_' + j} transform={`translate(${-w / 2 + (i + 0.5) * (w / 5)} ${-h / 2 + (j + 0.5) * (h / 4)})`}>
                  <rect x={-w / 14} y={-h / 12} width={w / 7} height={h / 6} rx={6} fill="none" stroke="#eaf2ff" strokeWidth={7} />
                  <circle r={5} fill="#eaf2ff" />
                </g>
              )),
            )}
          </g>
        )}
        {kind === 'batik' && (
          <g>
            <rect x={-w} y={-h} width={2 * w} height={2 * h} fill="#2b6cc4" />
            {[[-0.25, -0.1], [0.22, 0.12]].map(([u, v], k) => (
              <g key={k} transform={`translate(${u * w} ${v * h})`} stroke="#fff3c4" strokeWidth={9} fill="none" strokeLinecap="round">
                {[...Array(8)].map((_, i) => <path key={i} d={`M0 0Q${Math.cos(i * 0.785) * 40} ${Math.sin(i * 0.785) * 40 - 20} ${Math.cos(i * 0.785) * 70} ${Math.sin(i * 0.785) * 70}`} />)}
                <circle r={18} fill="#fff3c4" />
              </g>
            ))}
            {[...Array(9)].map((_, i) => <path key={i} d={`M${-w / 2 + rnd(i) * w} ${-h / 2}l${(rnd(i * 3) - 0.5) * 60} ${h * 0.4}l${(rnd(i * 5) - 0.5) * 60} ${h * 0.6}`} stroke="#123e80" strokeWidth={3} fill="none" opacity={0.8} />)}
          </g>
        )}
      </g>
      <path d={`M${-W / 2} ${-h / 2}Q0 ${-h / 2 - 10 + sn(t, 2) * 6} ${W / 2} ${-h / 2}V${h / 2}Q0 ${h / 2 + 10 + sn(t, 2) * 6} ${-W / 2} ${h / 2}Z`} fill="none" stroke={INK} strokeWidth={5} />
    </g>
  );
};
const S10: React.FC<T> = ({t}) => {
  const guard = wd(10, 'guard'),
    pat = wd(10, 'pattern'),
    fold = wd(10, 'Fold'),
    tie = wd(10, 'tie'),
    waves = wd(10, 'waves'),
    lehe = wd(10, 'leheriya'),
    press = wd(10, 'Press'),
    sq = wd(10, 'squeeze'),
    japan = wd(10, 'Japan'),
    shib = wd(10, 'shibori'),
    paint = wd(10, 'Paint'),
    wax = wd(10, 'wax'),
    batik = wd(10, 'batik');
  const v = fly(t, [[L(10) - 0.4, 520, 640, 1.3], [pat, 640, 640, 1.25], [fold, 1200, 640, 1.35], [waves, 1200, 640, 1.3], [press - 0.1, 1200, 640, 1.28], [press + 0.5, 2000, 640, 1.35], [shib, 2000, 640, 1.3], [paint - 0.1, 2000, 640, 1.28], [paint + 0.5, 2800, 640, 1.35], [batik, 2800, 650, 1.3], [LE(10) + 0.7, 2780, 660, 1.36]]);
  const unroll = pr(t, waves - 0.3, waves + 0.5, eo),
    clampP = pr(t, sq - 0.1, sq + 0.3, back),
    shOpen = pr(t, shib - 0.3, shib + 0.5, eo),
    waxLine = pr(t, wax - 0.4, wax + 0.8, lin),
    bat = pr(t, batik - 0.4, batik + 0.4);
  const swap = Math.floor(cl((t - guard) / 0.3, 0, 3));
  return (
    <g>
      <Paint />
      <Place id="dyehouse" v={v} d={0.3} />
      <Layer v={v}>
        <Bench />
        {/* the knot hands over: one kind of guard after another */}
        <Guard t={t} x={330} y={800} kind="knot" s={1.9} mood="proud" />
        {(['band', 'clamp', 'wax'] as const).map((k, i) => (t > guard + i * 0.3 ? <g key={k} transform={`translate(0 ${(1 - popIn(t, guard + i * 0.3)) * 60})`}><Guard t={t} x={520 + i * 160} y={800} kind={k} s={1.5 * popIn(t, guard + i * 0.3)} /></g> : null))}
        {/* leheriya: a rolled cloth tied at intervals unrolls into waves */}
        <g>
          {unroll < 1 && (
            <g transform={`translate(1200 760) rotate(-25) scale(${1 - unroll} 1)`} strokeLinejoin="round">
              <rect x={-260} y={-34} width={520} height={68} rx={34} fill="url(#pKnot)" stroke={INK} strokeWidth={6} />
              {[...Array(6)].map((_, i) => (t > tie - 0.2 + i * 0.12 ? <rect key={i} x={-220 + i * 85} y={-40} width={22} height={80} rx={6} fill="#ffc21a" stroke={INK} strokeWidth={4} transform={`scale(1 ${popIn(t, tie - 0.2 + i * 0.12)})`} /> : null))}
            </g>
          )}
          <Swatch t={t} x={1200} y={660} w={520} h={300} kind="lehe" open={unroll} id="sw1" />
          <Guard t={t} x={1500} y={800} kind="band" s={1.1} mood={t > waves ? 'proud' : 'firm'} />
        </g>
        {/* shibori: folded and squeezed between two blocks */}
        <g>
          {shOpen < 1 && (
            <g transform={`translate(2000 ${800}) scale(${1 - shOpen} 1)`} strokeLinejoin="round">
              {[...Array(6)].map((_, i) => <rect key={i} x={-110 + clampP * 40} y={-30 - i * 22} width={220 - clampP * 80} height={24} rx={5} fill={i % 2 ? '#f3eef8' : '#ffffff'} stroke={INK} strokeWidth={4} />)}
              {[-1, 1].map((d) => <rect key={d} x={d * (150 - clampP * 70) - 22} y={-200} width={44} height={200} rx={8} fill="url(#pWood)" stroke={INK} strokeWidth={5} />)}
              <rect x={-190 + clampP * 70} y={-120} width={380 - clampP * 140} height={18} rx={6} fill="#9aa6b8" stroke={INK} strokeWidth={4} />
              {clampP > 0.5 && [-1, 1].map((d) => <path key={d} d={`M${d * 150} -160l${d * 40} -20M${d * 150} -100l${d * 50} 0M${d * 150} -40l${d * 40} 20`} stroke={NAVY} strokeWidth={6} strokeLinecap="round" opacity={Math.abs(sn(t, 0.5))} />)}
            </g>
          )}
          <Swatch t={t} x={2000} y={660} w={480} h={300} kind="shibori" open={shOpen} id="sw2" />
          <Guard t={t} x={2290} y={800} kind="clamp" s={1.1} mood={t > shib ? 'proud' : 'firm'} />
        </g>
        {/* batik: wax painted on, then dyed: the wax keeps its lines */}
        <g>
          <g transform="translate(2800 650)">
            <clipPath id="bt">
              <rect x={-250} y={-150} width={500} height={300} />
            </clipPath>
            <rect x={-240} y={-136} width={500} height={300} fill="#3a1a1a" opacity={0.18} />
            <rect x={-250} y={-150} width={500} height={300} fill="#ffffff" stroke={INK} strokeWidth={5} />
            <g clipPath="url(#bt)">
              <rect x={-250} y={-150} width={500 * bat} height={300} fill="#2b6cc4" />
              {[[-0.25, -0.1], [0.22, 0.12]].map(([u, vv], k) => (
                <g key={k} transform={`translate(${u * 500} ${vv * 300})`} stroke="#fff3c4" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="90" strokeDashoffset={90 * (1 - cl(waxLine * 2 - k))}>
                  {[...Array(8)].map((_, i) => <path key={i} d={`M0 0Q${Math.cos(i * 0.785) * 40} ${Math.sin(i * 0.785) * 40 - 20} ${Math.cos(i * 0.785) * 70} ${Math.sin(i * 0.785) * 70}`} />)}
                </g>
              ))}
              {bat > 0.8 && [...Array(9)].map((_, i) => <path key={i} d={`M${-250 + rnd(i) * 500} -150l${(rnd(i * 3) - 0.5) * 60} 120l${(rnd(i * 5) - 0.5) * 60} 180`} stroke="#123e80" strokeWidth={3} fill="none" opacity={0.8} />)}
            </g>
          </g>
          {/* a wax pen draws the lines */}
          {waxLine > 0 && waxLine < 1 && (
            <g transform={`translate(${2800 - 125 + waxLine * 250 + Math.cos(t * 9) * 40} ${600 + Math.sin(t * 9) * 40}) rotate(30)`} strokeLinejoin="round">
              <rect x={-8} y={-140} width={16} height={120} rx={5} fill="url(#pWood)" stroke={INK} strokeWidth={4} />
              <path d="M-16 -20H16L4 10H-4Z" fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
            </g>
          )}
          <Guard t={t} x={3090} y={800} kind="wax" s={1.1} mood={t > batik ? 'proud' : 'firm'} />
        </g>
      </Layer>
      <Motes t={t} n={24} c="#fff2c8" o={0.5} />
      <Card t={t} a={guard} b={fold - 0.2} x={960} y={170} s={64}>
        new guard, new pattern
      </Card>
      <Card t={t} a={lehe - 0.1} b={press} x={960} y={170} s={80} fg="#d10a22">
        LEHERIYA
      </Card>
      <Card t={t} a={japan} b={shib - 0.15} x={960} y={170} s={60}>
        from Japan
      </Card>
      <Card t={t} a={shib - 0.1} b={paint} x={960} y={170} s={80} fg="#1f4fa0">
        SHIBORI
      </Card>
      <Card t={t} a={batik - 0.1} x={960} y={170} s={80} fg="#1f4fa0">
        BATIK
      </Card>
    </g>
  );
};

/* 11  And if you want yellow stars as well? Dye it all yellow first. Tie those dots. Then dye it red ... So start light, and finish dark. */
const SWATCH = ['#ffffff', '#ffe066', '#ffb21a', '#f2601a', '#e3122b', '#8e0f2e'];
const S11: React.FC<T> = ({t}) => {
  const want = wd(11, 'yellow'),
    dy = wd(11, 'Dye'),
    tie = wd(11, 'Tie'),
    red = wd(11, 'red'),
    every = wd(11, 'Every') + 0.1,
    tied = wd(11, 'tied'),
    start = wd(11, 'start') - 0.3;
  const v = fly(t, [[L(11) - 0.4, 960, 560, 1.1], [dy, 860, 620, 1.15], [tie, 960, 520, 1.2], [red, 1060, 620, 1.15], [every + 0.3, 1000, 520, 1.25]]);
  const vK = fly(t, [[every, 960, 540, 1.2], [tied, 960, 520, 1.3], [start, 960, 540, 1.2], [LE(11) + 0.7, 960, 560, 1.1]]);
  /* the cloth flies: hangs, dips in yellow, rises, gets tied, dips in red, rises */
  const dipY = Math.sin(Math.PI * pr(t, dy - 0.2, dy + 1.0)) * 520,
    dipR = Math.sin(Math.PI * pr(t, red - 0.7, red + 0.4)) * 520,
    cx = kf(t, [[dy - 0.5, 960], [dy, 720], [tie - 0.2, 960], [red - 0.9, 960], [red - 0.5, 1240], [every, 1000]]),
    cy = 400 + dipY + dipR;
  const yellow = pr(t, dy + 0.2, dy + 0.6),
    redP = pr(t, red - 0.3, red);
  const dots = (i: number, u: number, v2: number): DotState => {
    const white = i % 2 === 0;
    if (white) return {k: 2, c: '#ffffff'};
    const a = tie + (u + v2) * 0.4;
    return t > a ? {k: 2, c: YEL, p: popIn(t, a, 0.2)} : {k: 0};
  };
  const open = pr(t, tied - 0.2, tied + 0.3, back);
  const strip = pr(t, start, start + 0.8, eo);
  return (
    <g>
      <Paint />
      {t < every ? (
        <Place id="dyehouse" v={v} d={1}>
          <clipPath id="c11">
            <rect x={-200} y={-200} width={2400} height={1036} />
          </clipPath>
          <g clipPath="url(#c11)">
            <g transform={`translate(${cx} ${cy}) scale(${1 - 0.35 * (dipY + dipR) / 520} 1)`}>
              <Dupatta t={t} id="d11" x={0} y={0} w={620} h={300} col={redP > 0 ? mixc(YEL, RED, redP) : mixc('#ffffff', YEL, yellow)} dot={dots} wave={1.2} ds={1.3} />
            </g>
          </g>
          {/* the pots stand in front: what dips below the rim is in the dye */}
          <Pot t={t} x={720} y={1110} s={0.82} liquid={YEL} bubble={1} />
          <Pot t={t} x={1240} y={1110} s={0.82} liquid={RED} bubble={1} />
          {t > red && <Red t={t} x={1240} y={700} r={90 * popIn(t, red)} mood="happy" crown={1} arms={[[-130, -80], [130, -80]]} shadow={false} />}
          {t < dy && (
            <g transform={`translate(1350 260) scale(${popIn(t, want)})`}>
              <StarDot x={0} y={0} s={60} c={YEL} tw={Math.max(0, sn(t, 1)) ** 4} />
              <text x={70} y={30} fontFamily={fontFamily} fontWeight={800} fontSize={110} fill="#fffaf0" stroke={NAVY} strokeWidth={12} paintOrder="stroke">
                ?
              </text>
            </g>
          )}
        </Place>
      ) : (
        <g>
          <Place id="dyehouse" v={vK} d={0.4} />
          <Layer v={vK}>
            <g transform="translate(960 600)">
              <Dupatta t={t} id="d11b" x={0} y={0} w={1300} h={600} col={RED} wave={0.4} ds={1.0} dot={(i) => (open > 0 ? {k: 3, c: i % 2 ? YEL : '#ffffff', p: open} : {k: 2, c: i % 2 ? YEL : '#ffffff'})} />
            </g>
            {/* two knots, and what each remembers */}
            {open < 1 &&
              [0, 1].map((k) => (
                <g key={k} transform={`translate(${720 + k * 480} 780) scale(${1 - open})`}>
                  <Knot t={t} x={0} y={0} s={0.9} tip={k ? YEL : '#ffffff'} mood="proud" />
                  <g transform={`translate(${k ? 150 : -150} -330) scale(${popIn(t, every + 0.6 + k * 0.3)})`}>
                    {[[k ? -70 : 70, 90, 12], [k ? -40 : 40, 55, 18]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fffaf0" stroke={NAVY} strokeWidth={4} />)}
                    <ellipse rx={90} ry={60} fill="#fffaf0" stroke={NAVY} strokeWidth={5} />
                    <circle r={34} fill={k ? YEL : '#ffffff'} stroke={NAVY} strokeWidth={4} />
                  </g>
                </g>
              ))}
            {[...Array(10)].map((_, i) => (
              <Poof key={i} t={t} a={tied - 0.1 + i * 0.04} x={400 + i * 120} y={420 + (i % 3) * 160} r={40} n={5} c="#fff6e0" />
            ))}
          </Layer>
          <Card t={t} a={every + 0.2} b={start} x={960} y={150} s={64}>
            each knot remembers
          </Card>
          {/* light to dark */}
          {strip > 0 && (
            <g transform={`translate(960 ${880 + (1 - strip) * 300})`}>
              <rect x={-640} y={-80} width={1280} height={200} rx={30} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
              {SWATCH.map((c, i) => (
                <g key={i} transform={`translate(${-500 + i * 200} 0) scale(${popIn(t, start + 0.2 + i * 0.12)})`}>
                  <rect x={-70} y={-50} width={140} height={100} rx={18} fill={c} stroke={NAVY} strokeWidth={5} />
                </g>
              ))}
              <text x={-560} y={95} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>
                start light
              </text>
              <text x={560} y={95} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>
                finish dark
              </text>
              <path d="M-280 82H260" stroke={NAVY} strokeWidth={8} strokeLinecap="round" />
              <path d="M240 64L276 82L240 100Z" fill={NAVY} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* 12  Morning. The cloth is dry. Everybody takes a corner. Everybody pulls. And three hundred knots fly open ... out come the stars. */
const S12: React.FC<T> = ({t}) => {
  const dry = wd(12, 'dry'),
    every = wd(12, 'Everybody') - 0.3,
    pulls = wd(12, 'pulls'),
    knots = wd(12, 'knots') - 0.4,
    stars = wd(12, 'stars');
  const vA = fly(t, [[L(12) - 0.4, 600, 460, 1.4], [dry, 960, 460, 1.3], [every, 1060, 520, 1.2]]);
  const vB = knock(fly(t, [[every, 1180, 660, 1.35], [pulls, 1100, 660, 1.3], [knots, 1000, 650, 1.25], [stars, 960, 580, 1.05], [LE(12) + 0.7, 960, 560, 1.08]]), t, pulls, 10);
  const wave = (u: number) => knots + 0.15 + (1 - u) * 2.2;
  const pop = (i: number, u: number): DotState => {
    const a = wave(u) + rnd(i) * 0.25;
    const c = i % 2 ? YEL : '#ffffff';
    return t < a ? {k: 2, c} : {k: 3, c, p: popIn(t, a, 0.25), tw: Math.max(0, sn(t, 1.3, rnd(i * 7))) ** 10};
  };
  const tug = Math.max(0, Math.sin(cl((t - pulls) / 0.5) * Math.PI)) * 30;
  const [fx, fy] = hand('pull', 1500, 1074, 640, 150, 470);
  return (
    <g>
      <Paint />
      {t < every ? (
        <g>
          <Place id="terrace" v={vA} d={1}>
            <Glow x={1700} y={150} r={600} c="#fff3c0" o={0.7} />
            <Line x0={-100} y0={300} x1={2050} y1={330} sag={40} />
            <Dupatta t={t} id="d12a" x={960} y={500} w={800} h={370} col={RED} dot={(i) => ({k: 2, c: i % 2 ? YEL : '#ffffff'})} wave={0.8} ds={1.2} />
            {[-300, 0, 300].map((x) => <Peg key={x} x={960 + x} y={318} />)}
            {t > dry - 0.2 && <Sparks t={t} n={10} x={560} y={320} w={800} h={370} c="#fffbe0" r={24} />}
          </Place>
          <Card t={t} a={wd(12, 'Morning')} x={960} y={140} s={70}>
            morning
          </Card>
        </g>
      ) : (
        <g>
          <Place id="terrace" v={vB} d={1}>
            {/* the cousins are back for the fun part: their slippers line up again */}
            {[0, 1, 2, 3, 4].map((i) => <Slippers key={i} x={560 + i * 120} y={1000} s={1.3 * popIn(t, every + 0.2 + i * 0.1)} c={['#e0457a', '#22a3b8', '#ffc21a', '#7b4dff', '#2bb673'][i]} />)}
            <g transform={`translate(${fx - 560 - tug} ${fy + 20})`}>
              <Dupatta t={t} id="d12b" x={0} y={0} w={1120} h={520} col={RED} dot={pop} wave={0.35} ds={1.2} sk={1} />
            </g>
            <Tara t={t} pose={t > stars - 0.1 ? 'twirl' : 'pull'} x={1500 + (t > stars - 0.1 ? 120 : 0)} y={1074} gh={640} mood={t > knots + 0.3 ? 'laugh' : 'sly'} lx={-0.6} a={t > stars - 0.1 ? sn(t, 0.8) * 5 : -tug * 0.1} o={1} />
            {/* the seeds fly out of every knot that opens */}
            {[...Array(30)].map((_, i) => {
              const u = DOTS[i * 10][0],
                a = wave(u),
                d = t - a;
              if (d < 0 || d > 1.3) return null;
              const X = fx - 560 - tug - 560 + u * 1120 + (rnd(i) - 0.5) * 500 * d,
                Y = fy + 20 - 200 + DOTS[i * 10][1] * 400 - 600 * d + 900 * d * d;
              return <Seed key={i} t={t} x={X} y={Y} r={14} spin={d * 400} />;
            })}
          </Place>
          <Confetti t={t} a={stars} x={960} y={400} n={70} v={1500} life={3} />
          <Card t={t} a={wd(12, 'corner')} b={knots} x={760} y={160} s={64}>
            everybody pulls!
          </Card>
          <Pop t={t} a={wd(12, 'fly')} b={stars - 0.1} x={760} y={160} s={110} c={YEL}>
            pop! pop! pop!
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 13  In the caves of Ajanta, there is a painting of a woman in a dotted cloth. People believe it is bandhani ... about fifteen hundred years. */
const S13: React.FC<T> = ({t}) => {
  const paint = wd(13, 'painting'),
    dotted = wd(13, 'dotted'),
    believe = wd(13, 'believe'),
    some = wd(13, 'somebody') - 0.3,
    no = wd(13, 'no'),
    fif = wd(13, 'fifteen');
  const v = fly(t, [[L(13) - 0.4, 1200, 560, 1.05], [paint - 0.3, 1000, 520, 1.2], [paint + 0.6, 960, 470, 1.5], [believe + 0.5, 960, 480, 1.55], [some, 940, 540, 1.3], [fif, 960, 540, 1.06], [LE(13) + 0.7, 940, 540, 1.08]]);
  const draw = pr(t, paint - 0.2, dotted, lin);
  const dots = pr(t, dotted - 0.1, dotted + 0.8);
  const years = Math.round(pr(t, fif - 0.6, wd(13, 'years') + 0.2, eo) * 15) * 100;
  /* a simple sketch of a standing woman in a long dotted wrap, in ochre lines, on the empty wall */
  const OCHRE = '#8a4a1a';
  const wrap = 'M905 440Q960 455 1015 440Q1040 560 1075 770Q960 800 845 770Q880 560 905 440ZM905 330Q960 318 1010 330L1020 400Q970 380 900 470L890 400Z';
  return (
    <g>
      <Paint />
      <Place id="ajanta" v={v} d={1}>
        <g stroke={OCHRE} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1400" strokeDashoffset={1400 * (1 - draw)} opacity={0.9}>
          <circle cx={955} cy={238} r={42} />
          <circle cx={994} cy={214} r={18} />
          <path d="M945 280L942 318M968 280L970 318" />
          <path d={wrap} />
          <path d="M905 335Q870 420 880 500Q884 520 900 515M1010 335Q1050 380 1050 420Q1052 445 1030 450Q1012 420 1012 400" />
          <path d="M1030 450l14 -26M1036 452l22 -18" />
          <path d="M880 772l-20 14h44M1040 772l20 14h-44" />
        </g>
        <clipPath id="wr13">
          <path d={wrap} />
        </clipPath>
        <g clipPath="url(#wr13)">
          <path d={wrap} fill="#c0502a" opacity={0.55 * dots} />
          {[...Array(70)].map((_, i) => {
            const x = 846 + (i % 10) * 24 + (Math.floor(i / 10) % 2) * 12,
              y = 345 + Math.floor(i / 10) * 64;
            return <circle key={i} cx={x} cy={y} r={6 * popIn(t, dotted - 0.1 + i * 0.008)} fill="#fff6dc" />;
          })}
        </g>
        {dots > 0 && <Glow x={960} y={560} r={330} c="#fff2c0" o={0.35 * dots * (0.8 + 0.2 * sn(t, 1.4))} />}
        {/* Red peeks out from behind a pillar, a little sulky */}
        {t > some && <Red t={t} x={kf(t, [[some, 380], [some + 0.6, 470]])} y={850} r={62} mood="sad" lx={0.9} crown={0.8} shadow={false} />}
      </Place>
      {/* sunlight through the hall */}
      <g style={{mixBlendMode: 'screen'}} opacity={0.35}>
        <polygon points="-100,-50 300,-50 1100,1130 500,1130" fill="#fff0c0" />
      </g>
      <Motes t={t} n={40} c="#fff2c8" o={0.7} vy={-8} />
      <Card t={t} a={wd(13, 'Ajanta')} b={paint - 0.1} x={960} y={150} s={70}>
        Ajanta caves
      </Card>
      <Card t={t} a={paint + 0.2} b={some} x={960} y={1000} s={36}>
        a simple sketch after the cave painting
      </Card>
      <Card t={t} a={believe} b={some + 1.2} x={1440} y={330} s={52} fg="#c0502a">
        believed to be bandhani
      </Card>
      {t > fif - 0.6 && (
        <Card t={t} a={fif - 0.6} x={960} y={970} s={72}>
          {`about ${years.toLocaleString('en-IN')} years`}
        </Card>
      )}
      <Pop t={t} a={no} b={fif - 0.6} x={560} y={640} s={70} c="#ffffff">
        still saying no
      </Pop>
    </g>
  );
};

/* 14  At the wedding, everyone admired the red ... It was the white. */
const S14: React.FC<T> = ({t}) => {
  const adm = wd(14, 'admired'),
    what = wd(14, 'What'),
    tara = wd(14, 'Tara') - 0.3,
    knew = wd(14, 'knew') - 0.3,
    white = wd(14, 'white'),
    end = LE(14);
  const STAR0 = 137;
  const [sx, sy] = [960 - 820 / 2 + DOTS[STAR0][0] * 820, 360 - 380 / 2 + DOTS[STAR0][1] * 380 * 0.86 + 380 * 0.07];
  const v = fly(t, [[L(14) - 0.4, 960, 560, 1.06], [adm, 960, 480, 1.12], [what + 0.6, 960, 460, 1.2], [tara, 1210, 560, 1.2], [knew, 1210, 560, 1.22], [knew + 0.8, sx, sy - 60, 1.6], [white + 0.5, sx, sy - 60, 1.6], [end + 1.6, 960, 520, 1.05], [end + 10, 960, 500, 1.1]]);
  const sail = pr(t, L(14) - 0.6, adm + 0.2, eio),
    dx = mix(-700, 960, sail),
    dyy = mix(160, 300, sail) - Math.sin(sail * Math.PI) * 120;
  const STAR = 137;
  const bow = t > what - 0.2 ? Math.max(0, Math.sin((t - what + 0.2) * 3.2)) : 0;
  const starDots = (i: number): DotState => (i === STAR ? {k: 0} : {k: 3, c: i % 2 ? YEL : '#ffffff', tw: Math.max(0, sn(t, 1.7, rnd(i * 3))) ** 12});
  const wink = t > white - 0.1 && t < white + 0.5;
  return (
    <g>
      <Paint />
      <Place id="wedding" v={v} d={1}>
        <Glow x={960} y={360} r={700} c="#fff3c0" o={0.4} />
        {/* the finished dupatta sails over the courtyard and hangs over the door */}
        <g transform={`translate(${dx - 960} ${dyy - 360})`}>
          <Dupatta t={t} id="d14" x={960} y={360} w={820} h={380} col={RED} dot={starDots} wave={mix(1.4, 0.6, sail)} ds={1.2} />
          {/* the one star that winks */}
          <g transform={`translate(${sx} ${sy + sn(t, 2.6, DOTS[STAR][0] * 1.3) * 19 * 0.6})`}>
            {t > knew + 0.5 && <Glow x={0} y={0} r={140 * pr(t, knew + 0.5, knew + 1.2)} c="#fff6d0" o={0.9} />}
            <StarDot x={0} y={0} s={9 + 51 * pr(t, knew + 0.5, knew + 1.2, back)} tw={0} />
            {t > knew + 0.8 && (
              <g transform={`scale(${pr(t, knew + 0.8, knew + 1.2, back) * 1.1})`}>
                <circle cx={-12} cy={-2} r={7} fill={NAVY} />
                {wink ? <path d="M6 -2q6 -6 12 0" stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" /> : <circle cx={12} cy={-2} r={7} fill={NAVY} />}
                <path d="M-10 12q10 9 20 0" stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" />
              </g>
            )}
          </g>
        </g>
        {/* Red takes a bow, as if it had done it all */}
        {t > adm - 0.3 && <Red t={t} x={540} y={760 + bow * 30} r={95 * popIn(t, adm - 0.3)} mood={bow > 0.2 ? 'bow' : 'vain'} lean={-bow * 30} crown={1} arms={bow > 0.2 ? [[-150, 40], [150, -120]] : []} />}
        <Tara t={t} pose="stand" x={1660} y={1070} gh={560} mood={t > tara + 0.3 ? 'happy2' : 'calm'} lx={-0.4} ly={-0.6} o={pr(t, tara - 0.6, tara)} />
        {/* flashes from the guests' cameras */}
        {[0, 1, 2, 3].map((i) => (
          <g key={i} opacity={Math.max(0, 1 - Math.abs(t - adm - i * 0.45 - 0.12) / 0.25)}>
            <Glow x={[420, 1500, 300, 1640][i]} y={[620, 560, 820, 760][i]} r={140} c="#ffffff" />
            <StarDot x={[420, 1500, 300, 1640][i]} y={[620, 560, 820, 760][i]} s={50} />
          </g>
        ))}
      </Place>
      <Petals t={t} n={30} o={pr(t, L(14), adm)} />
      <Card t={t} a={wd(14, 'red', 2)} b={tara} x={760} y={150} s={70} fg="#d10a22">
        What a red!
      </Card>
      <Card t={t} a={white} b={end + 1.4} x={960} y={150} s={70}>
        it was the white
      </Card>
      <Recap t={t} a={end + 1.6} rows={['Resist dyeing: guard part of the cloth.', 'Where dye cannot reach, the colour stays.', 'Bandhani: tie tiny knots, then dye.', 'Leheriya, shibori, batik: other guards.', 'Dye light colours first, dark ones last.']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffffff', 1520, 800]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#ff3a4c', 960, 560]},
  {C: S4, from: ['#9fd8ea', 960, 700]},
  {C: S5, k: 'zoom'},
  {C: S6, k: 'cut'},
  {C: S7, from: ['#ffb347', 1240, 900]},
  {C: S8, k: 'cut'},
  {C: S9, k: 'zoom'},
  {C: S10, k: 'cut'},
  {C: S11, from: ['#ffc21a', 960, 560]},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#f3c97a', 960, 500]},
  {C: S14, from: ['#ff3a4c', 960, 400]},
];
