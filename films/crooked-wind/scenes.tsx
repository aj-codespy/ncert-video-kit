// "Why Can't the Wind Walk in a Straight Line?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, GOLD, Glow, L, LE, Layer, Lit, Motes, Pic, Place, Point, Poof, Pop, Rain, Rays, Recap, Roll, Shimmer, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Above, Bird, Bouquet, CARD, Calendar, Card, Carousel, Chart, Cloud, Compass, Deck, FLOWERS, Garden, Gauge, Giraffe, Globe, Gusts, INK, Iris, Isobars, ISO, K, ONE, Paint, Phone, Play, Puff, Push, ROSE, Shaft, Space, Spot, Stand, THREE, TWO, Tick, Track, Turban, Txt, WallMap, Who, Wind, Yak, along, curl, hand, lin, mp, orb, orbLine, over, parallel, popIn, show} from './cast';

type T = {t: number};
const PINK = '#ff5f98',
  NAVY = '#1d2b4a',
  D = 180 / Math.PI;
/** big words for a bright film: strong colour, white edge */
const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({c = ROSE, ...p}) => <Pop {...p} c={c} edge="#ffffff" />;

/** the salute: always this pose, this close. `where` is the place behind him */
const Salute: React.FC<{t: number; a: number; where: string; sky?: number; mood?: any; children?: any; id: string}> = ({t, a, where, mood = 'proud', children, sky = 420}) => {
  const p = pr(t, a - 0.05, a + 0.28, back),
    v = fly(t, [[a - 0.6, 960, sky, 1.32], [a + 2.6, 960, sky - 20, 1.46]]);
  return (
    <g>
      <Place id={where} v={v} d={1} />
      <Rays x={960} y={560} n={18} c="#ffffff" o={0.34 * cl(p)} a={t * 7} />
      <Gusts t={t} n={8} v={420} o={0.8} />
      <Wind t={t} x={960} y={600 - 14 * Math.sin(cl(p) * Math.PI)} s={3.05 * (1 + 0.03 * Math.sin(cl(p) * Math.PI))} arms="rest" mixArms={['salute', cl(p, 0, 1.12)]} mood={mood} tail={58} len={360} ly={-0.1} />
      {[0, 1, 2, 3].map((i) => (
        <Sparks key={i} t={t + i} n={2} x={1180 + i * 30} y={180 + i * 60} w={180} h={150} r={34 * cl(p)} seed={i * 7} />
      ))}
      {children}
    </g>
  );
};
const Grass: React.FC<{t: number; v: View; y: number; n?: number; h?: number; d?: number; c?: string}> = ({t, v, y, n = 60, h = 130, d = 1.25, c = '#e0b557'}) => (
  <Layer v={v} d={d}>
    {[...Array(n)].map((_, i) => {
      const x = -300 + ((i + rnd(i)) / n) * 2500,
        k = h * (0.6 + 0.7 * rnd(i * 3)),
        w = sn(t, 2.6, rnd(i) * 0.3 + x / 2600) * 22;
      return <path key={i} d={`M${x - 12} ${y}Q${x + w * 0.3} ${y - k * 0.6} ${x + w + (rnd(i * 5) - 0.5) * 60} ${y - k}Q${x + 6 + w * 0.3} ${y - k * 0.5} ${x + 14} ${y}Z`} fill={i % 3 ? c : '#f3d383'} stroke="#a87a2a" strokeWidth={2.5} />;
    })}
  </Layer>
);

/* 0  A giraffe in Kenya is wearing a wedding turban. Why? The wind would like to explain. */
const S0: React.FC<T> = ({t}) => {
  const top = wd(0, 'turban.'),
    why = wd(0, 'Why?'),
    wind = wd(0, 'wind') - 0.15,
    end = wd(0, 'explain.');
  const v = fly(t, [[0, 1190, 2130, 1.05], [0.5, 1190, 2080, 1.05], [top - 0.35, 1230, 560, 1.12], [why, 1230, 520, 1.3], [why + 0.75, 1080, 540, 1.02], [end + 1, 940, 530, 1.08]]);
  const slide = pr(t, wind, wind + 0.7, back),
    tip = pr(t, wind + 0.75, wind + 1.1, eio) * (1 - pr(t, end + 0.15, end + 0.45));
  const yak = t > why && t < wind - 0.12;
  return (
    <g>
      <Paint />
      <Place id="savanna" v={{...v, z: 1.42 * v.z, cy: kf(t, [[0.3, 800], [top - 0.35, 430]])}} d={0.8} />
      <Layer v={v} d={0.55}>
        <Giraffe t={t + 2} id="far" x={640} y={2060} s={0.55} neck={560} look={0.8} />
      </Layer>
      <Layer v={v}>
        <Giraffe t={t} x={1330} y={2580} s={1.52} neck={880} hat={1} look={t > wind ? -0.9 : 0.4} top={<Bird t={t} x={64} y={-214} s={0.66 * popIn(t, top + 0.05)} flip={t > wind} />} />
      </Layer>
      <Grass t={t} v={v} y={2700} h={260} d={1} />
      <Motes t={t} n={26} c="#fff3c0" o={0.8} />
      {t > wind - 0.2 && (
        <g>
          <Gusts t={t} n={8} v={900} o={0.75 * slide} />
          <Wind t={t} x={mix(-420, 560, slide)} y={600} s={1.75} arms="rest" mixArms={['tip', tip]} tip={tip} mood={t > end - 0.05 && t < end + 0.5 ? 'joy' : 'smile'} lx={t < end ? 0.5 : 0} tail={150 - 40 * slide} a={(1 - slide) * -20} />
        </g>
      )}
      {yak && (
        <g>
          <Place id="mountains" v={fly(t, [[why, 960, 620, 1.12], [why + 1, 960, 600, 1.2]])} d={1} />
          <Yak t={t} x={1090} y={960} s={1.25} up={pr(t, why + 0.15, why + 0.4, back)} lift={0.75 * pr(t, why + 0.15, why + 0.4, back)} look={-0.5} />
        </g>
      )}
    </g>
  );
};

/* 1  The groom is on an island in the Maldives ... She is still in Jodhpur. So are they. */
const Crab: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y - Math.abs(sn(t, 0.5)) * 5}) scale(${s})`} stroke="#8c2b26" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={d + '' + i} d={`M${d * 26} 0L${d * (44 + i * 6)} ${8 + sn(t, 0.36, i * 0.3) * 6}L${d * (50 + i * 4)} 24`} fill="none" />))}
    {[-1, 1].map((d) => <path key={d} d={`M${d * 30} -14L${d * 48} -34Q${d * 34} -58 ${d * 52} -60Q${d * 74} -56 ${d * 62} -32Z`} fill="#ff8a6a" />)}
    <path d="M-38 0Q-36 -32 0 -32Q36 -32 38 0Q0 22 -38 0Z" fill="#ff7f5f" />
    {[-1, 1].map((d) => <circle key={d} cx={d * 12} cy={-34} r={9} fill="#fff" strokeWidth={3} />)}
    {[-1, 1].map((d) => <circle key={d} cx={d * 12 + 2} cy={-34} r={4} fill="#1c1c33" stroke="none" />)}
    <path d="M0 -2L-15 -10V8ZM0 -2L15 -10V8Z" fill="#26407c" strokeWidth={3} />
  </g>
);
const Buoys: React.FC<{t: number; x0: number; x1: number; y: number; n?: number}> = ({t, x0, x1, y, n = 9}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const x = mix(x0, x1, i / (n - 1)),
        b = sn(t, 2.2, i * 0.13) * 4;
      return (
        <g key={i} transform={`translate(${x} ${y + b})`}>
          <ellipse cy={9} rx={26} ry={5} fill="#fff" opacity={0.6} />
          <path d="M-16 6Q-18 -16 0 -18Q18 -16 16 6Z" fill={i % 2 ? '#fff' : PINK} stroke={INK} strokeWidth={3.5} />
        </g>
      );
    })}
  </g>
);
const S1: React.FC<T> = ({t}) => {
  const weeks = wd(1, 'three') - 0.1,
    his = wd(1, 'His') - 0.1,
    stands = wd(1, 'three', 2) - 0.05,
    she = wd(1, 'She') - 0.18,
    jo = wd(1, 'Jodhpur.') - 0.1,
    they = wd(1, 'they.') - 0.35;
  const v = fly(t, [[L(1) - 0.4, 800, 560, 1.05], [wd(1, 'island'), 760, 560, 1.12], [wd(1, 'almost'), 700, 660, 1.42], [weeks - 0.5, 720, 640, 1.4], [weeks + 0.2, 760, 560, 1.1], [his + 0.4, 790, 590, 1.24], [stands - 0.4, 800, 590, 1.26], [stands + 0.2, 960, 600, 1.16], [she, 1010, 600, 1.2]]);
  const w = fly(t, [[she, 1240, 560, 1.12], [jo - 0.1, 900, 590, 1.16], [they - 0.1, 940, 580, 1.2], [they + 0.5, 700, 640, 1.34], [LE(1) + 1, 720, 640, 1.4]]);
  const run = pr(t, she, jo + 0.1, eo),
    ks = t > they - 0.42;
  return (
    <g>
      <Paint />
      {t < she + 0.6 && (
        <g>
          <Place id="island" v={v} d={1}>
            <Shimmer t={t} y0={690} y1={810} x0={420} x1={1100} n={34} c="#ffffff" o={0.7} />
            <Buoys t={t} x0={385} x1={1050} y={728} n={11} />
            {/* the hat stands wait, empty */}
            {[0, 1, 2].map((i) => {
              const p = popIn(t, stands + i * 0.16);
              return p > 0 ? (
                <g key={i}>
                  <Stand t={t} x={850 + i * 150} y={985} s={1.02 * p} />
                  <g opacity={0.9 * cl(p)} transform={`translate(${850 + i * 150} ${690 + sn(t, 2, i * 0.2) * 5})`}>
                    <Txt x={0} y={0} s={64} c={ROSE}>
                      ?
                    </Txt>
                  </g>
                </g>
              ) : null;
            })}
            <Who t={t} id="groomproud" x={600} y={1000} gh={660} mood={t > stands ? 'worry' : t > his ? 'sour' : 'happy2'} lx={t > stands ? 0.9 : t > his ? 0.3 : 0} sq={1 + 0.02 * sn(t, 1.4)} />
            <Crab t={t} x={mix(180, 420, pr(t, L(1), stands, lin))} y={1010} s={0.9} />
            {[0, 1, 2].map((i) => {
              const a = weeks + i * 0.2;
              return t > a ? <Calendar key={i} x={800 + i * 160} y={mix(-260, 390 + (i % 2) * 24, pr(t, a, a + 0.5, back))} a={(i - 1) * 5 + sn(t, 2.6, i * 0.3) * 2.5} s={0.78} week={i + 1} o={1 - pr(t, stands - 0.4, stands)} /> : null;
            })}
            {t > his && t < she && [0, 1].map((i) => <path key={i} transform={`translate(${672 + i * 16} ${(388 + ((t * 60 + i * 40) % 90))}) scale(8)`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#8fdcff" stroke="#2a7fb8" strokeWidth=".3" />)}
          </Place>
          <Point t={t} a={wd(1, 'Maldives,')} b={wd(1, 'equator.') - 0.25} x={430} y={560} dx={0} dy={-240} s={44}>
            Gaafu Dhaalu, Maldives
          </Point>
          <Point t={t} a={wd(1, 'equator.') - 0.1} b={weeks - 0.1} x={620 - 230} y={640} dx={0} dy={-250} s={56} c="#ffe1ec">
            Equator 0°
          </Point>
        </g>
      )}
      <Iris id="i1" t={t} a={she} x={1700} y={560} c={PINK} d={0.42}>
        <Place id="terrace" v={w} d={1}>
          {[1, 2, 3].map((n, i) => (
            <g key={n}>
              <Stand t={t} x={330 + i * 215} y={960} s={1.2 + 0.1 * Math.sin(Math.PI * cl((t - they - 0.25 - i * 0.1) / 0.4))} n={n} />
            </g>
          ))}
          {ks ? (
            <Who t={t} id="kavshock" x={1190} y={1000 - 40 * Math.sin(Math.PI * cl((t - they + 0.42) / 0.4))} gh={720} mood="shock" lx={-0.8} seed={0.9} />
          ) : (
            <Who t={t} id="kavrun" x={mix(2300, 1230, run)} y={1000 - Math.abs(sn(t, 0.42)) * 26 * (1 - run)} gh={720} mood={'happy2'} a={(1 - run) * -6} />
          )}
          <Poof t={t} a={jo - 0.1} x={1130} y={985} r={150} c="#fff2d8" />
        </Place>
        <Gusts t={t} n={5} v={260} o={0.5} />
        <Point t={t} a={jo + 0.1} b={they} x={960} y={400} dx={0} dy={-190} s={52}>
          Jodhpur
        </Point>
      </Iris>
    </g>
  );
};

/* 2  But the island is straight south. So Kavya hires the wind ... "Straight there." */
const BizCard: React.FC<{x: number; y: number; a: number; s: number; fold?: number}> = ({x, y, a, s, fold = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * fold})`}>
    <Card x={0} y={0} w={330} h={190}>
      <Txt x={0} y={-22} s={46} c={ROSE}>
        WIND
      </Txt>
      <Txt x={0} y={26} s={28} c={NAVY}>
        fast deliveries
      </Txt>
      <path d="M-80 58q20 -16 40 0t40 0t40 0t40 0" stroke="#4aa3dc" strokeWidth={8} fill="none" strokeLinecap="round" />
    </Card>
  </g>
);
const S2: React.FC<T> = ({t}) => {
  const south = wd(2, 'straight') - 0.05,
    hire = wd(2, 'So') + 0.05,
    free = wd(2, 'free,') - 0.3,
    proud = wd(2, 'proud,') - 0.3,
    prom = wd(2, 'promises:') - 0.05,
    st = wd(2, '"Straight');
  const mv = over(t, [[L(2) - 0.4, 14, 72, 0.94], [south, 13.4, 73, 1.02], [hire, 13.2, 73, 1.06]]);
  const drop = pr(t, south, south + 0.42, ei),
    [jx, jy] = mp(26.3, 73),
    [, iy] = mp(0.3, 73.1);
  const v = fly(t, [[L(2) - 0.4, 1000, 540, 1.04], [south, 1020, 500, 1.08], [south + 0.5, 1030, 550, 1.13], [hire, 1040, 560, 1.16]]),
    v2 = fly(t, [[hire, 900, 520, 1.05], [free, 980, 500, 1.12], [proud, 1080, 520, 1.26], [st, 1090, 500, 1.36]]);
  const come = pr(t, hire + 0.1, hire + 1.2, eo),
    lp = pr(t, free, proud, eio),
    g = lp * Math.PI * 2;
  const wx = mix(2300, 1290, come) + Math.sin(g) * 250,
    wy = mix(200, 520, come) - (1 - Math.cos(g)) * 120;
  return (
    <g>
      <Paint />
      {t < hire + 0.7 && (
        <g>
          <Place id="terrace_blur" v={v} d={0.5} />
          <Layer v={v}>
            <WallMap t={t} id="w2" x={1210} y={460} s={1} v={mv}>
              <Spot t={t} lat={26.3} lon={73} name="JODHPUR" dx={-104} dy={-6} s={26} />
              <Spot t={t} a={wd(2, 'island') - 0.1} lat={0.3} lon={73.1} name="THE ISLAND" dx={-128} dy={-14} s={26} />
              {t > south - 0.2 && (
                <g transform={`translate(${jx + 34} ${mix(jy - 700, jy, drop)}) rotate(${(1 - drop) * 14 + Math.sin(cl((t - south - 0.42) / 0.3) * Math.PI * 2) * 1.2} 0 0)`}>
                  <rect x={-20} y={0} width={42} height={iy - jy} fill="#ffe08a" stroke="#8a5a00" strokeWidth={4} />
                  {[...Array(26)].map((_, i) => (
                    <path key={i} d={`M-20 ${(i + 0.5) * 20}h${i % 5 ? 12 : 22}`} stroke="#8a5a00" strokeWidth={3} />
                  ))}
                </g>
              )}
              {t > south + 0.4 && <Shaft x={jx} y={jy + 14} dir={90} len={(iy - jy - 24) * pr(t, south + 0.4, south + 0.9, eo)} w={16} />}
            </WallMap>
            <Who t={t} id="kavpoint" x={360} y={1070} gh={830} mood={t > south + 0.4 ? 'happy2' : 'calm'} lx={0.9} ly={-0.2} seed={0.2} />
          </Layer>
          <Big t={t} a={south + 0.5} b={hire - 0.05} x={860} y={440} s={84}>
            straight
          </Big>
          <Big t={t} a={south + 0.68} b={hire - 0.05} x={860} y={540} s={84}>
            south
          </Big>
        </g>
      )}
      <Iris id="i2" t={t} a={hire} x={1900} y={260} c="#c3e8fc" d={0.5}>
        <Place id="terrace" v={v2} d={1}>
          <Who t={t} id="kavhips" x={620} y={1000} gh={700} mood={t > proud ? 'sly' : 'happy2'} lx={0.9} ly={t > free && t < proud ? Math.sin(g) * -0.5 - 0.3 : -0.2} />
          <Gusts t={t} n={11} v={1100 * (1 - come) + 300} o={0.85} dir={-1} y0={120} y1={800} />
          <Wind t={t} x={wx} y={wy} s={1.35} a={lp > 0 && lp < 1 ? (g * 180) / Math.PI : (1 - come) * -30} mood={t > proud ? 'proud' : t > free ? 'joy' : 'smile'} arms={t > proud ? 'hips' : t > free ? 'open' : 'rest'} lx={t < free ? -0.6 : 0} tail={come < 1 ? -20 + come * 80 : 62} />
          <BizCard x={1000} y={600 + sn(t, 2) * 8} a={-6} s={0.72 * show(t, hire + 0.95, free + 0.1)} />
          {t > free && t < free + 2.6 && <BizCard x={1000 - (t - free) * 330} y={600 - (t - free) * 430 + sn(t, 0.8) * 40} a={(t - free) * 210} s={0.72} fold={0.3 + 0.7 * Math.abs(sn(t, 0.7))} />}
          {t > proud && <Sparks t={t} n={7} x={1130} y={330} w={330} h={330} r={26} />}
        </Place>
      </Iris>
      <Iris id="i2b" t={t} a={prom} x={1180} y={430} c={GOLD} d={0.36}>
        <Salute t={t} a={st - 0.1} where="terrace" id="s2" sky={380} />
      </Iris>
    </g>
  );
};

/* 3  How does a wind know the way? ... That is the pressure gradient. */
const Letter: React.FC<{t: number; a: number; x: number; y: number; k: 'H' | 'L'; s?: number}> = ({t, a, x, y, k, s = 1}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.4) * 5}) scale(${s * popIn(t, a)})`}>
    <circle r={72} fill={k === 'H' ? '#ffb52e' : '#ff8db4'} stroke="#fff" strokeWidth={10} />
    <circle r={78} fill="none" stroke={NAVY} strokeWidth={5} />
    <Txt x={0} y={34} s={96} c={NAVY}>
      {k}
    </Txt>
  </g>
);
const S3: React.FC<T> = ({t}) => {
  const push = wd(3, 'pushed,') - 0.1,
    high = wd(3, 'high') - 0.05,
    low = wd(3, 'low,') - 0.05,
    steep = wd(3, 'steeper') - 0.35,
    drop = wd(3, 'drop,'),
    hard = wd(3, 'harder'),
    name = wd(3, 'pressure', 2) - 0.05;
  const v = fly(t, [[L(3) - 0.4, 960, 560, 1.35], [push - 0.4, 960, 560, 1.2], [high, 620, 560, 1.22], [wd(3, 'down,'), 640, 580, 1.26], [low + 0.1, 1260, 580, 1.2], [steep, 1160, 560, 1.12]]);
  const squeeze = kf(t, [[push, 0], [push + 0.5, 0.12], [wd(3, 'down,'), 0.34], [low + 0.35, 0.97], [steep + 0.6, 1]]);
  const tilt = kf(t, [[steep, 5], [drop - 0.3, 9], [drop + 0.5, 27], [LE(3) + 2, 27]]),
    r1 = pr(t, steep + 0.2, drop - 0.1, lin) * 0.34,
    run = t < drop ? r1 : 0.34 + 0.52 * pr(t, drop + 0.1, name + 0.2, ei),
    g = (tilt * Math.PI) / 180,
    q = mix(-760, 760, run),
    px = 960 + Math.cos(g) * q - Math.sin(g) * -112,
    py = 620 + Math.sin(g) * q - Math.cos(g) * 112;
  const stop = pr(t, name + 0.2, name + 0.6, back);
  const cam = fly(t, [[steep, 780, 520, 1.12], [drop, 900, 540, 1.0], [hard, 960, 540, 1.02], [LE(3) + 1, 1020, 560, 1.06]]);
  return (
    <g>
      <Paint />
      <Place id="highway" v={v} d={0.6} />
      <Gusts t={t} n={5} v={160} o={0.5} />
      {t < steep + 0.6 && (
        <Layer v={v}>
          {/* the lane of cloud, with two weighing dials under it */}
          <Cloud t={t} x={960} y={990} s={2.3} seed={3} n={13} o={0.95} />
          <Cloud t={t} x={330} y={900} s={1.7} seed={5} n={10} />
          <Cloud t={t} x={1640} y={900} s={1.6} seed={8} n={10} />
          {/* a signpost that knows nothing */}
          <g transform={`translate(640 850)`} opacity={1 - pr(t, push + 0.1, push + 0.5)}>
            <rect x={-12} y={-430} width={24} height={450} fill="url(#lWood)" stroke="#6b4320" strokeWidth={5} />
            {[0, 1, 2].map((i) => {
              const c = Math.cos(t * (2.2 + i * 0.7) + i * 2);
              return (
                <g key={i} transform={`translate(0 ${-390 + i * 92}) scale(${c} 1)`}>
                  <path d="M-20 -34H190L232 0L190 34H-20Z" fill={['#ffcf4a', '#ff8db4', '#8fd8f5'][i]} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                  <g transform={`translate(96 0) scale(${c < 0 ? -1 : 1} 1)`}>
                    <Txt x={0} y={16} s={46} c={NAVY}>
                      ?
                    </Txt>
                  </g>
                </g>
              );
            })}
          </g>
          {/* the crowd at H: many, one on top of the other */}
          {[...Array(33)].map((_, i) => {
            const col = i % 5,
              row = Math.floor(i / 5),
              p = pr(t, push - 0.35 + rnd(i) * 0.35, push + 0.1 + rnd(i) * 0.35, back),
              sq = 1 - 0.18 * Math.abs(sn(t, 0.9, col * 0.1)) * cl((t - high) * 2);
            return p > 0 ? <Puff key={i} t={t} seed={rnd(i)} x={170 + col * 82 + (row % 2) * 30} y={760 - row * 72 * (1 - 0.05 * Math.abs(sn(t, 1.8))) - (1 - p) * 700} r={43} kind="h" mood={row < 3 ? 'squash' : 'go'} sq={row < 4 ? sq : 1} /> : null;
          })}
          {[0, 1, 2, 3, 4].map((i) => {
            const p = pr(t, low - 0.3 + i * 0.1, low + 0.1 + i * 0.1, back);
            return p > 0 ? <Puff key={i} t={t} seed={i * 0.3} x={1500 + i * 96} y={764 - (i === 3 ? 74 : 0) - (1 - p) * 600} r={43} kind="l" mood="bored" lx={-0.4} /> : null;
          })}
          {t > push && t < low + 0.3 && <Shaft x={360 + squeeze * 590} y={770} dir={0} len={200 + 40 * Math.abs(sn(t, 0.8))} w={34} c="#ffb52e" />}
          <Wind t={t} x={mix(960, 690, pr(t, push - 0.5, push - 0.1)) * (1 - 0) + squeeze * 590} y={640 - Math.sin(squeeze * Math.PI) * 60} s={1.25} mood={t < push ? 'calm' : squeeze < 0.3 ? 'shock' : 'sly'} arms={t < push ? 'shrug' : squeeze < 0.9 ? 'open' : 'hips'} lx={t < push ? sn(t, 1.2) : 0.6} tail={t < push ? 62 : 168} stretch={1 + 0.22 * pr(t, push, push + 0.4) * (1 - pr(t, low, low + 0.4))} />
          <Letter t={t} a={high} x={560} y={262} k="H" s={1.15} />
          <Letter t={t} a={low} x={1690} y={500} k="L" s={1.2} />
          {/* the weight of the air above: many arrows down, or one */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i} opacity={cl((t - wd(3, 'presses')) * 4)}>
              <Shaft x={190 + i * 100} y={850 + 14 * Math.abs(sn(t, 0.9, i * 0.1))} dir={90} len={120} w={26} c="#ffb52e" />
            </g>
          ))}
          {t > wd(3, 'less') && <Shaft x={1690} y={850 + 8 * Math.abs(sn(t, 1.4))} dir={90} len={70 * popIn(t, wd(3, 'less'))} w={18} c={PINK} />}
        </Layer>
      )}
      <Iris id="i3" t={t} a={steep} x={960} y={600} c="#ffd98a" d={0.45}>
        <Place id="highway" v={cam} d={0.8} />
        <Gusts t={t} n={10} v={300 + 900 * pr(t, drop, name)} o={0.75} />
        <Layer v={cam}>
          <g transform={`translate(960 620) rotate(${tilt})`}>
            <path d="M-1100 20Q-700 2 0 14T1100 20V150Q700 176 300 150T-500 156T-1100 150Z" fill="#dfeaf8" stroke="#8fb0d8" strokeWidth={6} />
            <path d="M-1100 14Q-700 -4 0 8T1100 14V66Q600 84 0 72T-1100 70Z" fill="#ffffff" />
            {[...Array(14)].map((_, i) => (
              <path key={i} d={`M${-1000 + i * 150 + ((t * 120) % 150)} 40l34 0l-14 -14M${-966 + i * 150 + ((t * 120) % 150)} 40l-14 14`} stroke="#ffb52e" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ))}
            {[...Array(16)].map((_, i) => (
              <g key={i} transform={`translate(${-960 + (i % 4) * 80} ${-36 - Math.floor(i / 4) * 74}) rotate(${-tilt * 0.3})`}>
                <Puff t={t} seed={rnd(i)} x={0} y={0} r={42} kind="h" mood={i < 8 ? 'squash' : 'go'} />
              </g>
            ))}
            {[0, 1].map((i) => (
              <Puff key={i} t={t} seed={i} x={860 + i * 90} y={-36} r={42} kind="l" mood={run > 0.7 ? 'go' : 'bored'} lx={-0.8} />
            ))}
          </g>
          {run < 0.84 && <Shaft x={px - Math.cos(g) * 400 + Math.sin(g) * 150} y={py - Math.sin(g) * 400 - Math.cos(g) * 150} dir={tilt} len={60 + 170 * pr(t, hard - 0.2, hard + 0.6, back) + (t > drop ? 30 : 0)} w={t > drop ? 48 : 28} c="#ffb52e" />}
          <Wind t={t} x={px} y={py - Math.abs(sn(t, 0.5)) * 6} s={1.18} a={tilt * (1 - stop)} mood={stop > 0.4 ? 'proud' : t > drop ? 'shock' : 'sly'} arms={stop > 0.4 ? 'hips' : t > drop ? 'open' : 'rest'} lx={0.6} tail={stop > 0.4 ? 200 : 182} />
        </Layer>
        <Letter t={t} a={steep + 0.2} x={170} y={150} k="H" />
        <Letter t={t} a={steep + 0.3} x={1750} y={820} k="L" />
        <Big t={t} a={name} x={1130} y={190} s={100}>
          PRESSURE GRADIENT
        </Big>
      </Iris>
    </g>
  );
};

/** the wind on the map, seen from above, with a turban that he pushes along in front of him */
const MapWind: React.FC<{t: number; q: {x: number; y: number; dir: number}; n: number; s?: number; up?: number; mood?: any; len?: number}> = ({t, q, n, s = 0.5, up = 0, mood = 'proud', len = 300}) => {
  const g = (q.dir * Math.PI) / 180;
  return (
    <g>
      <Wind t={t} x={q.x} y={q.y} s={s} head={q.dir} mood={mood} len={len} lx={Math.cos(g) * 0.8} ly={Math.sin(g) * 0.5} />
      <Turban t={t} x={q.x + Math.cos(g) * 230 * s} y={q.y + Math.sin(g) * 200 * s + (34 - up) * s} s={s * 0.84} n={n} fly={0.7} tail={q.dir > 180 ? 60 : 24} />
    </g>
  );
};

/* 4  Isobars join places of equal pressure ... So off goes turban one. */
const S4: React.FC<T> = ({t}) => {
  const eq = wd(4, 'equal'),
    tog = wd(4, 'together,') - 0.25,
    strong = wd(4, 'strong') - 0.1,
    far = wd(4, 'Far') - 0.05,
    lazy = wd(4, 'lazy') - 0.2,
    from = wd(4, 'From') - 0.2,
    push = wd(4, 'push', 2) - 0.1,
    off = wd(4, 'So') - 0.12,
    go = wd(4, 'off') + 0.1;
  const gap = kf(t, [[tog, 7], [tog + 0.45, 2.9], [far, 2.9], [far + 0.5, 11.5], [from, 11.5], [from + 0.5, 7]]),
    lats = [0, 1, 2, 3, 4].map((i) => 16 + (2 - i) * gap);
  const v = over(t, [[L(4) - 0.4, 15, 70, 1.12], [eq, 15, 70, 1.2], [tog, 16, 66, 1.5], [far, 15, 65, 1.5], [far + 0.6, 15, 66, 1.22], [from, 15, 66, 1.24], [push, 20, 73, 1.8], [off + 0.5, 19, 73, 1.86]]);
  // thrown forward where the lines are close, a stroll where they are far apart
  const fling = pr(t, strong, strong + 0.75, ei),
    walk = pr(t, far + 0.1, from + 0.2, lin),
    la = t < far ? mix(24.5, 1, fling) : mix(23.5, 19.5, walk),
    lo = t < far ? 66 - fling * 1 - fling * fling * 9 : 66 - walk * 0.5 - walk * walk * 0.7;
  const [wx, wy] = mp(la, lo),
    [jx, jy] = mp(26.3, 73);
  // the terrace: a run-up, a throw, and the camera goes with the turban
  const f = t - go,
    fl = cl(f / 1.6),
    v2 = fly(t, [[off, 760, 600, 1.12], [go, 720, 580, 1.18], [go + 0.9, 1040, 460, 1.14], [LE(4) + 1, 1180, 420, 1.3]]);
  const [hx, hy] = hand('kavsend', 520, 1000, 720, 820, 130);
  const tx = f < 0 ? hx + 6 : hx + 6 + f * 420,
    ty = f < 0 ? hy : hy - 230 * Math.sin(Math.min(1.3, f) * 1.1) + 12 * sn(t, 0.7);
  return (
    <g>
      <Paint />
      {t < off + 0.6 && (
        <Chart t={t} v={v} note={null}>
          <Isobars t={t} a={wd(4, 'Isobars') - 0.3} na={eq - 0.35} lats={lats} at={t < from ? 73.5 : 66} z={v.z * 0.86} />
          {t > tog - 0.3 && t < from + 0.1 && <Wind t={t} x={wx} y={wy + (t > far ? Math.abs(sn(t, 1)) * -8 : 0)} s={0.62 * popIn(t, tog - 0.3)} head={t < far ? 90 + fling * 38 : 92 + walk * 14} mood={t < far ? (fling > 0.05 ? 'shock' : 'smile') : 'calm'} len={t < far && fling > 0.05 ? 560 : 260} stretch={t < far && fling > 0.02 ? 0.9 : 1} />}
          <Spot t={t} a={from + 0.1} lat={26.3} lon={73} name="JODHPUR" dx={0} dy={-46} s={36} z={v.z} />
          {t > push && <Shaft x={jx} y={jy + 12} dir={90} len={230 * pr(t, push, push + 0.5, back)} w={26} c="#ffb52e" />}
        </Chart>
      )}
      <Big t={t} a={wd(4, 'Isobars') - 0.05} b={tog - 0.1} x={690} y={690} s={96}>
        ISOBARS
      </Big>
      <Big t={t} a={strong} b={far} x={1440} y={900} s={110}>
        strong push
      </Big>
      <Big t={t} a={lazy} b={from} x={1400} y={1010} s={74} c="#2a7fd0">
        lazy push
      </Big>
      <Iris id="i4" t={t} a={off} x={960} y={360} c={GOLD} d={0.42}>
        <Place id="terrace" v={v2} d={1}>
          <Stand t={t} x={160} y={985} s={1.15} n={2} />
          <Stand t={t} x={-20} y={985} s={1.15} n={3} />
          {/* a run-up with stretching, then he comes from behind and pushes it along */}
          <Wind t={t} x={kf(t, [[off, 210], [go - 0.1, 130], [go + 0.55, tx - 175]], f < 0.6 ? eio : lin)} y={kf(t, [[go - 0.1, 330 + 24 * sn(t, 0.42)], [go + 0.55, ty + 50]])} s={1.1} arms={f > 0.2 ? 'pushing' : 'open'} mood={f > 0 ? 'proud' : 'smile'} lx={0.8} tail={178} a={f < 0 ? sn(t, 0.42) * 9 : -8 * fl} />
          <Who t={t} id="kavsend" x={mix(430, 520, pr(t, off + 0.1, go, eio))} y={1000} gh={720} a={f < 0 ? -7 * pr(t, off + 0.1, go - 0.1) : 5 * (1 - pr(t, go, go + 0.5))} mood={f > 0 ? 'happy2' : 'calm'} ly={-0.4} />
          <Gusts t={t} n={12} v={900} o={0.8 * fl} y0={100} y1={700} />
          <Turban t={t} x={tx + 20} y={ty + 50} s={0.92} n={1} fly={fl} tail={80 - 62 * fl} a={-8 * fl} />
        </Place>
      </Iris>
    </g>
  );
};

/* 5  A week later, a photo arrives. It is the giraffe ... too far west. */
const Finder: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  const f = Math.max(0, 1 - Math.abs(t - a) / 0.16, 1 - Math.abs(t - b) / 0.16);
  return (
    <g>
      <g stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.95}>
        <path d="M150 260V130H280M1640 130H1770V260M1770 820V950H1640M280 950H150V820" />
      </g>
      <rect width={1920} height={1080} fill="#fff" opacity={f} />
    </g>
  );
};
const S5: React.FC<T> = ({t}) => {
  const buzz = wd(5, 'photo'),
    gi = wd(5, 'It') - 0.05,
    g2 = wd(5, 'giraffe.') + 0.32,
    map = wd(5, 'turban') - 0.1,
    eq = wd(5, 'equator,') + 0.15,
    tape = wd(5, 'over') + 0.05,
    km = wd(5, 'kilometres'),
    too = wd(5, 'too') - 0.1;
  const shake = t > buzz && t < buzz + 0.55 ? Math.sin(t * 90) * 7 : 0;
  const v = fly(t, [[L(5) - 0.4, 960, 560, 1.06], [buzz, 1060, 540, 1.14], [gi + 0.1, 1240, 560, 1.7]]);
  const p = pr(t, map + 0.15, eq, (x) => x),
    q = along(ONE, p),
    mv = over(t, [[map, 20, 68, 1.75], [map + 1, 14, 58, 1.5], [eq + 0.3, 7, 54, 1.5], [km, 6, 57, 1.42], [too, 6, 57, 1.45]]);
  const [kx] = mp(0, 40.4),
    [ix] = mp(0, 73.1),
    tp = pr(t, tape, km + 0.1, eio);
  const gv = fly(t, [[gi, 960, 540, 1.16], [g2, 960, 540, 1.22], [g2 + 0.5, 960, 540, 1.1]]);
  const iv = fly(t, [[too, 900, 560, 1.25], [LE(5) + 1, 860, 560, 1.36]]);
  return (
    <g>
      <Paint />
      {t < gi + 0.55 && (
        <g>
          <Place id="terrace_blur" v={v} d={0.4} />
          <Layer v={v}>
            <Who t={t} id="kavshock" x={560} y={1310} gh={1080} mood={t > buzz + 0.35 ? 'shock' : 'happy2'} lx={0.8} ly={0.1} />
            <Phone t={t} id="ph5" x={1250 + shake} y={590} s={1.12} a={5 + shake * 0.3}>
              {t < buzz + 0.12 ? (
                <g>
                  <rect x={-194} y={-378} width={388} height={756} fill="#ffe1ec" />
                  <Txt x={0} y={-120} s={92} c={NAVY}>
                    10:42
                  </Txt>
                  <g transform="translate(0 120)">
                    <Turban t={0} x={0} y={60} n={1} s={1.1} />
                  </g>
                </g>
              ) : (
                <g transform="translate(0 0) scale(.72)">
                  <Pic id="savanna" x={-960} y={-560} w={1960} />
                  <Giraffe t={t} id="p5" x={20} y={1160} s={1.05} neck={640} hat={1} look={0.2} />
                </g>
              )}
            </Phone>
          </Layer>
          <Big t={t} a={wd(5, 'week') - 0.1} b={buzz - 0.05} x={600} y={110} s={92}>
            1 week later
          </Big>
        </g>
      )}
      <Iris id="i5" t={t} a={gi} x={1280} y={560} c="#ffffff" d={0.36}>
        <Place id="savanna" v={t < g2 ? gv : {...gv, cx: 1160, z: gv.z * 1.12}} d={1} />
        <Layer v={gv}>
          {t < g2 ? <Giraffe t={t} id="g5" x={900} y={2230} s={1.3} neck={900} hat={1} look={0} /> : <Giraffe t={t} id="g5" x={980} y={2330} s={1.6} neck={760} hat={1} look={0.9} mood="joy" bow={7} />}
        </Layer>
        <Finder t={t} a={gi + 0.62} b={g2} />
      </Iris>
      <Iris id="i5b" t={t} a={map} x={960} y={300} c={PINK} d={0.4}>
        <Chart t={t} v={mv}>
          <Track w={ONE} p={p} days />
          <Spot t={t} a={map} lat={26.3} lon={73} name="JODHPUR" dx={40} dy={-42} s={36} z={mv.z} />
          <Spot t={t} a={map} lat={0.3} lon={73.1} name="THE ISLAND" dx={0} dy={-50} s={36} z={mv.z} c="#2fae5c" />
          {p < 1 ? (
            <g>
              <MapWind t={t} q={q} n={1} s={0.5} />
            </g>
          ) : (
            <g transform={`translate(${kx - 6} ${-6})`}>
              <Giraffe t={t} id="m5" x={-10} y={18} s={0.13 * popIn(t, eq - 0.02)} neck={620} hat={1} />
            </g>
          )}
          {t > tape && (
            <g>
              <path d={`M${kx} 26H${mix(kx, ix, tp)}`} stroke={NAVY} strokeWidth={30} />
              <path d={`M${kx} 26H${mix(kx, ix, tp)}`} stroke="#ffd95e" strokeWidth={23} />
              {[...Array(33)].map((_, i) => (kx + i * 20 < mix(kx, ix, tp) ? <path key={i} d={`M${kx + i * 20} 15v${i % 5 ? 9 : 16}`} stroke={NAVY} strokeWidth={3} /> : null))}
              <rect x={mix(kx, ix, tp) - 4} y={4} width={48} height={48} rx={12} fill={PINK} stroke={NAVY} strokeWidth={4} />
            </g>
          )}
        </Chart>
        <Big t={t} a={tape + 0.2} b={too + 0.2} x={1000} y={900} s={104}>
          over 3,000 km
        </Big>
      </Iris>
      <Iris id="i5c" t={t} a={too} x={1500} y={700} c="#c9f3ee" d={0.34}>
        <Place id="island" v={iv} d={1}>
          <Shimmer t={t} y0={690} y1={810} x0={420} x1={1100} n={34} c="#ffffff" o={0.7} />
          <Who t={t} id="groomreach" x={900} y={1000} gh={690} mood="worry" lx={-0.9} ly={-0.6} a={sn(t, 0.9) * 1.2} />
          {/* nothing comes, except a leaf */}
          <g transform={`translate(${590 + sn(t, 1.3) * 60} ${mix(120, 560, pr(t, too, LE(5) + 0.8, lin))}) rotate(${sn(t, 1.3, 0.2) * 50})`}>
            <path d="M-60 0Q0 -40 60 0Q0 34 -60 0Z" fill="#6fb04a" stroke="#2f6a2a" strokeWidth={5} />
            <path d="M-60 0H60" stroke="#2f6a2a" strokeWidth={4} />
          </g>
        </Place>
      </Iris>
    </g>
  );
};

/* 6  "You turned right," says Kavya. "I did not," says the wind ... both are telling the truth. */
const S6: React.FC<T> = ({t}) => {
  const right = wd(6, 'turned') - 0.1,
    not = wd(6, 'did') - 0.1,
    ann = wd(6, 'Annoyingly,') - 0.1,
    both = wd(6, 'both') - 0.05,
    us = wd(6, 'telling');
  const v = fly(t, [[L(6) - 0.4, 900, 560, 1.1], [right, 850, 520, 1.16], [wd(6, 'Kavya.') + 0.4, 860, 530, 1.18], [not, 1120, 520, 1.24], [ann, 1080, 530, 1.2], [both, 960, 540, 1.04], [LE(6) + 1, 960, 530, 1.1]]);
  const a = pr(t, right, right + 0.9, eio),
    b = pr(t, not, not + 0.7, eio),
    n = 30,
    X = (u: number) => 940 - 235 * u * u,
    d = 'M' + [...Array(n + 1)].map((_, i) => `${X((i / n) * a)} ${190 + 480 * (i / n) * a}`).join('L');
  const pose = t > right - 0.1 && t < wd(6, 'Kavya.') + 0.3 ? 'kavpoint' : 'kavhips',
    say = t < us - 0.1;
  return (
    <g>
      <Paint />
      <Place id="lawn" v={v} d={1}>
        <Gusts t={t} n={6} v={200} o={0.5} />
        <Who t={t} id={pose} x={pose === 'kavpoint' ? 470 : 480} y={985} gh={760} mood={say ? 'sour' : 'sour'} lx={say ? 0.9 : -0.1} sq={1 + 0.03 * Math.sin(Math.PI * cl((t - us) / 0.3))} />
        <Wind t={t} x={1400} y={610} s={1.6} arms={t > not - 0.1 && t < ann ? 'pointL' : 'hips'} mood="sour" lx={say ? -0.9 : 0} tail={66} stretch={1 + 0.05 * Math.sin(Math.PI * cl((t - us) / 0.3))} />
        {/* two lines in the air: what she saw, and what he did */}
        {a > 0 && (
          <g fill="none" strokeLinecap="round">
            <path d={d} stroke="#fff" strokeWidth={36} />
            <path d={d} stroke={ROSE} strokeWidth={18} />
            <Sparks t={t} n={a < 1 ? 5 : 2} x={X(a) - 40} y={150 + 480 * a} w={80} h={80} r={24} />
          </g>
        )}
        {b > 0 && (
          <g fill="none" strokeLinecap="round">
            <path d={`M1050 190V${190 + 480 * b}`} stroke="#fff" strokeWidth={36} />
            <path d={`M1050 190V${190 + 480 * b}`} stroke="#2a7fd0" strokeWidth={18} />
          </g>
        )}
        <Tick t={t} a={both} x={705} y={745} s={1.5} />
        <Tick t={t} a={both + 0.22} x={1050} y={745} s={1.5} />
      </Place>
    </g>
  );
};

/* 7  On a merry-go-round, throw a ball from the middle to your brother at the edge ... Your brother moved. */
const S7: React.FC<T> = ({t}) => {
  const mgr = wd(7, 'merry-go-round,') - 0.1,
    thr = wd(7, 'throw') - 0.1,
    top = wd(7, 'to') - 0.05,
    go = wd(7, 'brother') - 0.15,
    aunt = wd(7, 'But') - 0.1,
    go2 = wd(7, 'sees') - 0.1,
    moved = wd(7, 'brother', 2);
  const W = 27, // how fast the deck turns, degrees in a second
    T1 = 1.75, // seconds the ball needs to the rim
    R = 480;
  const v = fly(t, [[L(7) - 0.4, 960, 560, 1.5], [mgr + 0.9, 960, 540, 1.02], [thr, 960, 550, 1.08]]),
    v2 = fly(t, [[thr, 900, 560, 1.02], [top + 0.4, 1000, 550, 1.14]]);
  const f = t - (thr + 0.38),
    ball = cl(f / 0.75);
  // seen from above. Real motion: the ball flies straight, the deck turns
  const view = (g0: number, ride: boolean) => {
    const th = (t - g0) * W,
      p = Math.max(0, (t - g0) / T1),
      r = Math.min(640, R * p),
      plop = (t - (g0 + (T1 * 640) / R)) / 0.8,
      s = 0.8 * (1 + 0.04 * pr(t, g0, g0 + 2));
    const pts = [...Array(31)].map((_, i) => {
      const k = i / 30,
        rr = r * k,
        an = ride ? (((rr / R) * T1 * W * Math.PI) / 180) : 0;
      return [-Math.sin(an) * rr, Math.cos(an) * rr];
    });
    const [bx, by] = pts[30],
      line = 'M' + pts.map((q) => q.map((z) => z.toFixed(1)).join(' ')).join('L');
    return (
      <g transform={`translate(960 432) scale(${s})`}>
        <Garden t={t} a={ride ? Math.min(th, ((T1 * 640) / R + 0.12) * W) : 0} cup={plop > 0 ? cl(plop) : 0} />
        <Deck a={ride ? 0 : th} R={R} />
        <g transform={`rotate(${ride ? 0 : -th})`}>
          <Above x={0} y={R - 52} a={180} s={1.2} who="groom" reach={1 + 0.1 * sn(t, 0.6)} />
          <Above x={0} y={0} s={1.2} who="kav" reach={p > 0 ? 1.15 : 0.7} />
        </g>
        {r > 4 && (
          <g fill="none" strokeLinecap="round">
            <path d={line} stroke="#fff" strokeWidth={24} />
            <path d={line} stroke={ride ? ROSE : '#2a7fd0'} strokeWidth={12} />
          </g>
        )}
        {plop < 0 && <Play x={bx} y={r > 4 ? by : 84} r={27 + 10 * Math.sin(Math.PI * cl(p / 1.33))} a={t * 300} />}
      </g>
    );
  };
  const th2 = (((t - go2) * W * Math.PI) / 180) || 0;
  return (
    <g>
      <Paint />
      {t < thr + 0.05 && (
        <Place id="lawn" v={v} d={1}>
          <Carousel t={t} x={960} y={880} s={0.86} a={(t - 72) * W}>
            <g transform="translate(0 40)">
              <Who t={t} id="kavhips" x={-150} y={0} gh={420} mood="shock" lx={0} shade={0.15} />
              <Wind t={t} x={140} y={-230} s={0.86} mood="shock" arms="open" lx={0} />
            </g>
          </Carousel>
        </Place>
      )}
      {t >= thr - 0.02 && t < top + 0.5 && (
        <g>
          <Place id="lawn" v={v2} d={0.7} />
          <Layer v={v2}>
            <Carousel t={t} x={960} y={1010} s={1.55} a={(t - 72) * W * 1.4} front={false} />
            <Who t={t} id="kavsend" x={520} y={1070} gh={760} a={f < 0 ? -7 : 3} mood="happy2" ly={-0.2} />
            <Who t={t} id="groomreach" x={1520} y={1070} gh={760} mood={f > 0.3 ? 'shock' : 'happy2'} lx={-0.9} ly={-0.2} />
            <Play x={mix(hand('kavsend', 520, 1070, 760, 830, 120)[0], 1270, ball)} y={mix(470, 560, ball) - Math.sin(ball * Math.PI) * 170} r={44} a={t * 260} />
          </Layer>
        </g>
      )}
      <Iris id="i7" t={t} a={top} x={960} y={432} c={GOLD} d={0.36}>
        {view(go, true)}
        {t > wd(7, 'curves') - 0.1 && t < aunt && (
          <g>
            <g transform={`translate(${kf(t, [[wd(7, 'curves'), 860], [wd(7, 'right.'), 690]])} 600)`}>
              <Shaft x={0} y={0} dir={180} len={210 * popIn(t, wd(7, 'curves') - 0.1)} w={34} />
            </g>
            <Big t={t} a={wd(7, 'right.') - 0.2} b={aunt} x={440} y={500} s={92}>
              her right
            </Big>
          </g>
        )}
      </Iris>
      <Iris id="i7b" t={t} a={aunt} x={1180} y={980} c="#ff7f6a" d={0.42}>
        {view(go2, false)}
        <Big t={t} a={aunt + 0.45} b={go2} x={1530} y={790} s={62} c="#a8412f">
          what the aunt sees
        </Big>
        <Big t={t} a={wd(7, 'straight.') - 0.1} b={moved} x={400} y={760} s={96} c="#2a7fd0">
          straight
        </Big>
        {t > moved - 0.05 && (
          <g fill="none" strokeLinecap="round" transform="translate(960 432) scale(.83)">
            {(() => {
              const q = pr(t, moved - 0.05, moved + 0.4, eo) * th2,
                P = (g: number) => `${Math.sin(g) * 560} ${Math.cos(g) * 560}`,
                k = [...Array(25)].map((_, i) => P(0.1 + ((q - 0.1) * i) / 24)).join('L');
              return (
                <g>
                  <path d={'M' + k} stroke="#fff" strokeWidth={34} />
                  <path d={'M' + k} stroke={ROSE} strokeWidth={18} />
                  <g transform={`translate(${Math.sin(q) * 560} ${Math.cos(q) * 560}) rotate(${(-q * 180) / Math.PI})`}>
                    <path d="M-6 -30L44 0L-6 30Z" fill={ROSE} stroke="#fff" strokeWidth={8} strokeLinejoin="round" />
                  </g>
                </g>
              );
            })()}
          </g>
        )}
        <Big t={t} a={moved + 0.15} x={1620} y={250} s={96}>
          he moved
        </Big>
      </Iris>
    </g>
  );
};

/* 8  The Earth is a merry-go-round with better manners ... the island runs ahead, to the east. */
const S8: React.FC<T> = ({t}) => {
  const earth = wd(8, 'Earth') - 0.1,
    tilt = wd(8, 'equator,') - 0.75,
    race = wd(8, 'goes') - 0.1,
    so = wd(8, 'So') - 0.1,
    fly8 = wd(8, 'wind') - 0.05,
    isl = wd(8, 'ahead,') + 0.15;
  const m = pr(t, earth, earth + 0.8),
    k = pr(t, tilt, tilt + 1.1),
    ph = Math.max(0, t - race) * 24, // degrees turned since the race began
    lon0 = 73 - (t - race) * 24,
    lat0 = mix(90, 14, k),
    r = mix(390, 452, k),
    gy = mix(mix(432, 540, m), 560, k),
    deck = wd(7, 'sees') - 0.1; // the same deck, still turning
  const arc = (lat: number) => {
      const n = 24;
      return orbLine([...Array(n + 1)].map((_, i) => [lat, (ph * i) / n] as [number, number]), r, lat0, 0, 1.012);
    },
    at = (lat: number) => orb(lat, ph, lat0, 0);
  const [jx, jy] = at(26.3),
    [ex, ey] = at(0);
  // riding along with the wind: he goes straight down, and the world slides to the east
  const run = pr(t, fly8 + 0.1, isl - 0.05, lin),
    turn = 25 * run,
    R2 = 1080,
    la = mix(26.3, 2.6, run),
    wp = orb(la, 0, 13, 0),
    st = orb(26.3, 0, 13, 0),
    gh = orb(0.3, 0, 13, 0),
    ip = orb(0.3, turn, 13, 0),
    jp = orb(26.3, turn, 13, 0);
  const iv = fly(t, [[isl, 1200, 560, 1.3], [LE(8) + 1, 760, 560, 1.36]]);
  return (
    <g>
      <Paint />
      <Space t={t} />
      <g transform={`translate(960 ${gy})`}>
        {m < 1 && (
          <g opacity={1 - m}>
            <g transform="scale(.832)">
              <Deck a={(t - deck) * 27} R={480} />
            </g>
          </g>
        )}
        <g opacity={m}>
          <Globe id="g8" t={t} r={r} lat0={lat0} lon0={lon0} grid={k > 0.5 ? [] : [30, 60]} eq={k > 0.3} />
        </g>
        {/* which way it turns, seen from above the North Pole */}
        {k < 0.5 && m > 0.2 && (
          <g opacity={cl(1 - 7 * k)} transform={`rotate(${-(t - earth) * 27})`}>
            {[0, 120, 240].map((g) => (
              <g key={g} transform={`rotate(${g})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M-150 446A470 470 0 0 0 150 446M112 424L158 443L130 484" stroke="#fff" strokeWidth={34} />
                <path d="M-150 446A470 470 0 0 0 150 446M112 424L158 443L130 484" stroke={ROSE} strokeWidth={17} />
              </g>
            ))}
          </g>
        )}
        {t > race && t < so + 0.4 && (
          <g fill="none" strokeLinecap="round">
            {[26.3, 0].map((l, i) => (
              <g key={l}>
                <path d={arc(l)} stroke="#fff" strokeWidth={30} />
                <path d={arc(l)} stroke={i ? ROSE : '#2a7fd0'} strokeWidth={17} />
              </g>
            ))}
            {[[jx, jy, '1,500 km/h', '#2a7fd0', -1], [ex, ey, '1,670 km/h', ROSE, 1]].map(([x, y, s, c, d]: any) => (
              <g key={s} transform={`translate(${x * r * 1.012} ${y * r * 1.012})`}>
                <circle r={24} fill={c} stroke="#fff" strokeWidth={8} />
                <g transform={`translate(${70} ${d * 66}) scale(${popIn(t, race + 0.15)})`}>
                  <rect x={-30} y={-42} width={390} height={84} rx={42} fill={CARD} stroke={c} strokeWidth={7} />
                  <Txt x={165} y={20} s={54} c={NAVY}>
                    {s}
                  </Txt>
                </g>
              </g>
            ))}
            <g transform={`translate(${-r * 0.98} ${-r * 0.62}) scale(${popIn(t, race + 0.3)})`}>
              <Card x={-130} y={0} w={280} h={76} c="#e3f1ff">
                <Txt x={0} y={15} s={42} c="#1f5fa0">
                  Jodhpur
                </Txt>
              </Card>
            </g>
            <g transform={`translate(${-r * 1.08} ${r * 0.24}) scale(${popIn(t, race + 0.3)})`}>
              <Card x={-130} y={0} w={280} h={76} c="#ffe1ec">
                <Txt x={0} y={15} s={42} c={ROSE}>
                  equator
                </Txt>
              </Card>
            </g>
          </g>
        )}
      </g>
      {/* better manners: a sign */}
      <g transform={`translate(1560 ${mix(1400, 760, pr(t, wd(8, 'merry-go-round') - 0.1, wd(8, 'merry-go-round') + 0.4, back)) + 700 * pr(t, tilt, tilt + 0.4, ei)}) rotate(${sn(t, 2.3) * 2})`}>
        <rect x={-12} y={80} width={24} height={420} fill="url(#lWood)" stroke="#6b4320" strokeWidth={5} />
        <Card x={0} y={0} w={440} h={210}>
          <Txt x={0} y={-34} s={40} c={NAVY}>
            please stay on
          </Txt>
          <Txt x={0} y={24} s={40} c={NAVY}>
            while the Earth
          </Txt>
          <Txt x={0} y={80} s={40} c={ROSE}>
            is moving
          </Txt>
        </Card>
      </g>
      <Iris id="i8" t={t} a={so} x={960} y={560} c="#ffffff" d={0.45}>
        <Space t={t} />
        <Globe id="g8b" t={t} x={960} y={540} r={R2} lat0={13} lon0={73 - turn}>
          <path d={`M${st[0] * R2} ${st[1] * R2}V${wp[1] * R2}`} stroke="#fff" strokeWidth={26} strokeLinecap="round" />
          <path d={`M${st[0] * R2} ${st[1] * R2}V${wp[1] * R2}`} stroke="#2a7fd0" strokeWidth={13} strokeLinecap="round" />
          <circle cx={0} cy={gh[1] * R2} r={34} fill="none" stroke={ROSE} strokeWidth={8} strokeDasharray="12 12" />
          {run > 0.25 && <Shaft x={50} y={gh[1] * R2} dir={0} len={ip[0] * R2 - 104} w={26} />}
          {[[jp, 'JODHPUR', '#ff8a2a'], [ip, 'THE ISLAND', '#2fae5c']].map(([q, n, c]: any) => (
            <g key={n} transform={`translate(${q[0] * R2} ${q[1] * R2})`}>
              <circle r={20} fill={c} stroke="#fff" strokeWidth={7} />
              <g transform={`translate(${n === 'JODHPUR' ? 200 : 60} ${n === 'JODHPUR' ? -40 : 70})`}>
                <rect x={-150} y={-32} width={300} height={64} rx={16} fill={CARD} stroke={NAVY} strokeWidth={5} />
                <Txt x={0} y={14} s={40} c={NAVY}>
                  {n}
                </Txt>
              </g>
            </g>
          ))}
          <Wind t={t} x={wp[0] * R2} y={wp[1] * R2 - 20} s={0.95} head={90} mood={run > 0.8 ? 'shock' : 'proud'} lx={run > 0.6 ? 0.9 : 0} len={300} />
        </Globe>
        <Big t={t} a={wd(8, 'runs') - 0.1} b={isl + 0.1} x={1480} y={940} s={100}>
          runs ahead
        </Big>
        <g transform="translate(1836 1010)">
          <Txt x={0} y={0} s={28} c={NAVY} anchor="end">
            turn not to scale
          </Txt>
        </g>
      </Iris>
      <Iris id="i8b" t={t} a={isl} x={1300} y={700} c="#c9f3ee" d={0.36}>
        <Place id="island" v={iv} d={1}>
          <Shimmer t={t} y0={690} y1={810} x0={420} x1={1100} n={34} c="#ffffff" o={0.7} />
          <Who t={t} id="groomreach" x={820} y={1000} gh={680} mood="shock" lx={-0.9} a={6 + sn(t, 0.7) * 3} />
        </Place>
        <Gusts t={t} n={12} v={900} o={0.8} />
      </Iris>
    </g>
  );
};

/* 9  So winds bend to their right in the northern hemisphere ... Strongest at the poles, zero at the equator. */
const ORB: React.FC<{t: number; pts: [number, number][]; p: number; r: number; lat0: number; lon0: number; c: string; w?: number; south?: boolean; s?: number; wind?: boolean; mood?: any}> = ({t, pts, p, r, lat0, lon0, c, w = 11, south, s = 0.36, wind = true, mood = 'smile'}) => {
  const n = Math.max(2, Math.ceil(p * (pts.length - 1)) + 1),
    cut = pts.slice(0, n),
    a = orb(...cut[n - 1], lat0, lon0),
    b = orb(...cut[Math.max(0, n - 2)], lat0, lon0),
    d = orbLine(cut, r, lat0, lon0, 1.004);
  return p <= 0 ? null : (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#fff" strokeWidth={w * 2} />
      <path d={d} stroke={c} strokeWidth={w} />
      {wind && a[2] > 0.05 && <Wind t={t} x={a[0] * r} y={a[1] * r} s={s} head={(Math.atan2(a[1] - b[1], a[0] - b[0]) * 180) / Math.PI} south={south} mood={mood} len={230} />}
    </g>
  );
};
const BLUE = '#2a7fd0',
  CORAL = '#e8573f';
const S9: React.FC<T> = ({t}) => {
  const right = wd(9, 'right') - 0.1,
    north = wd(9, 'northern') - 0.25,
    south = wd(9, 'left') - 0.15,
    name = wd(9, 'Coriolis') - 0.1,
    ch = wd(9, 'changes') - 0.15,
    speed = wd(9, 'speed.') - 0.2,
    str = wd(9, 'Strongest') - 0.2,
    zero = wd(9, 'zero') - 0.1;
  const v = fly(t, [[L(9) - 0.4, 960, 520, 1.06], [north, 1010, 500, 1.22]]);
  const lean = pr(t, right - 0.15, right + 0.4, back);
  const r = 452,
    gx = 960,
    gy = 585,
    pn = kf(t, [[north + 0.3, 0], [south - 0.1, 0.72], [ch + 0.3, 1]], (k) => k),
    ps = kf(t, [[south, 0], [south + 1.2, 0.66], [ch + 0.3, 1]], (k) => k);
  // the chase: only the bend, at a steady speed, over the Arabian Sea
  const loop = React.useMemo(() => curl(23, 71, 180, 44, 5.4, 0.72), []),
    u = pr(t, ch, str + 0.2, lin),
    q = along(loop, u);
  const mv = {lat: q.lat, lon: q.lon + 11, z: 1.5};
  const all = React.useMemo(
    () =>
      [
        [66, 28, 60, 1],
        [40, 28, 34, 1],
        [14, 64, 20, 1],
        [-14, 64, 20, -1],
        [-40, 28, 34, -1],
        [-66, 28, 60, -1],
      ].map(([a, o, n]) => ({a, w: curl(a, o, 90, n, 7, 1)})),
    [],
  );
  return (
    <g>
      <Paint />
      {t < north + 0.6 && (
        <g>
          <Place id="cloudtower" v={v} d={0.9} />
          <Gusts t={t} n={6} v={240} o={0.6} />
          <Layer v={v}>
            {/* seen from behind: now his right is our right */}
            <path d={`M960 980Q960 660 ${960 + 60 * lean} 560T${960 + 330 * lean} 400`} fill="none" stroke="#fff" strokeWidth={26} strokeDasharray="4 46" strokeLinecap="round" opacity={0.9} />
            <g transform={`rotate(${lean * 13} 960 900)`}>
              <Wind t={t} x={960} y={600} s={2.1} back arms="open" tail={92 + lean * 14} len={360} />
              
            </g>
            <Shaft x={1330} y={400} dir={-6} len={330 * lean} w={44} />
          </Layer>
          <Big t={t} a={right} b={north} x={1540} y={190} s={110}>
            his right
          </Big>
        </g>
      )}
      <Iris id="i9" t={t} a={north} x={1300} y={540} c={PINK} d={0.42}>
        <Space t={t} />
        <Globe id="g9" t={t} x={gx} y={gy} r={r} lon0={75}>
          {[36, 68, 100].map((o, i) => (
            <ORB key={o} t={t + i} pts={curl(48, o, 180, 40, 2.6, 1)} p={cl(pn * 1.2 - i * 0.1)} r={r} lat0={0} lon0={75} c={BLUE} />
          ))}
          {[50, 82, 114].map((o, i) => (
            <ORB key={o} t={t + i} pts={curl(-48, o, 0, 40, 2.6, 1)} p={cl(ps * 1.2 - i * 0.1)} r={r} lat0={0} lon0={75} c={CORAL} south />
          ))}
        </Globe>
        <g opacity={cl((t - north - 0.5) * 3)}>
          <Point t={t} a={north + 0.4} x={gx + 330} y={gy - 270} dx={270} dy={-20} s={42} c="#dcefff">
            north: right
          </Point>
          <Point t={t} a={south} x={gx + 330} y={gy + 270} dx={280} dy={20} s={42} c="#ffe0d6">
            south: left
          </Point>
        </g>
        <Big t={t} a={name} x={960} y={86} s={92}>
          CORIOLIS EFFECT
        </Big>
        {t > name + 0.5 && (
          <g transform={`translate(330 960) scale(${popIn(t, name + 0.5)})`}>
            <Card x={0} y={0} w={500} h={62}>
              <Txt x={0} y={12} s={31} c={NAVY}>
                also called Coriolis force
              </Txt>
            </Card>
          </g>
        )}
      </Iris>
      <Iris id="i9b" t={t} a={ch} x={960} y={540} c="#ffffff" d={0.42}>
        <Chart t={t} v={mv}>
          <Track w={loop} p={u} c={BLUE} width={12} />
          <Wind t={t} x={q.x} y={q.y} s={0.78} head={q.dir} mood="proud" len={300} />
        </Chart>
        <rect x={1090} y={150} width={700} height={760} rx={40} fill={CARD} opacity={0.94} stroke={NAVY} strokeWidth={6} />
        <g transform={`translate(1290 370) scale(${1.15 * popIn(t, ch + 0.1)}) rotate(${q.dir + 90 > 180 ? 0 : 0})`}>
          <Compass x={0} y={0} a={q.dir + 90} />
        </g>
        <Txt x={1590} y={355} s={46} c={ROSE}>
          direction
        </Txt>
        <Txt x={1590} y={410} s={46} c={ROSE}>
          changes
        </Txt>
        <g transform={`translate(1290 700) scale(${1.15 * (popIn(t, ch + 0.25) + 0.08 * Math.sin(Math.PI * cl((t - speed) / 0.4)))})`}>
          <Gauge t={t} x={0} y={0} v={0.52} />
        </g>
        <g opacity={cl((t - speed) * 5)}>
          <Txt x={1614} y={685} s={42} c={BLUE}>
            speed stays
          </Txt>
          <Txt x={1614} y={737} s={42} c={BLUE}>
            the same
          </Txt>
        </g>
      </Iris>
      <Iris id="i9c" t={t} a={str} x={960} y={240} c={GOLD} d={0.42}>
        <Space t={t} />
        <Globe id="g9c" t={t} x={gx} y={550} r={475} lon0={50}>
          {all.map((k, i) => {
            const pole = Math.abs(k.a) > 60,
              p = pole ? pr(t, str + 0.3, str + 1.3, lin) : pr(t, str + 0.75 + (Math.abs(k.a) < 30 ? 0.3 : 0), str + 1.7, eo);
            return <ORB key={i} t={t + i} pts={k.w as any} p={p} r={475} lat0={0} lon0={50} c={k.a > 0 ? BLUE : CORAL} south={k.a < 0} s={pole ? 0.32 : 0.38} mood={pole && p >= 1 ? 'shock' : 'smile'} />;
          })}
          {t > zero && (
            <g strokeLinecap="round">
              <path d={`M-430 0H${mix(-430, 360, pr(t, zero, zero + 0.7, eio))}`} stroke="#fff" strokeWidth={30} />
              <path d={`M-430 0H${mix(-430, 360, pr(t, zero, zero + 0.7, eio))}`} stroke={ROSE} strokeWidth={15} />
              <Wind t={t} x={mix(-430, 380, pr(t, zero, zero + 0.7, eio))} y={0} s={0.46} head={0} mood="joy" />
            </g>
          )}
        </Globe>
        <Big t={t} a={wd(9, 'poles,') - 0.1} x={1530} y={170} s={96} c={BLUE}>
          strongest
        </Big>
        <Big t={t} a={zero} x={1620} y={550} s={120}>
          zero
        </Big>
      </Iris>
    </g>
  );
};

/* 10  Week two. The wind blames friction ... But a faster wind is bent harder. */
const Wash: React.FC<{t: number; x: number; y: number; w?: number; pull?: number}> = ({t, x, y, w = 620, pull = 0}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d={`M0 -260V60M${w} -260V60`} stroke="#7a4a1c" strokeWidth={16} strokeLinecap="round" />
    <path d={`M0 -240Q${w / 2} ${-190 + 40 * pull} ${w} -240`} fill="none" stroke="#fff" strokeWidth={6} />
    {[0.14, 0.34, 0.54, 0.76].map((u, i) => {
      const sw = sn(t, 1.2, i * 0.2) * 12 + pull * 40;
      return (
        <g key={i} transform={`translate(${u * w} ${-240 + 50 * 4 * u * (1 - u) * (0.5 + pull * 0.4)})`}>
          <path d={i % 2 ? `M-34 0H34L${40 + sw} 130H${-28 + sw}Z` : `M-46 0H46L${40 + sw} 40L${28 + sw} 34V120H${-28 + sw}V34L${-40 + sw} 40Z`} fill={['#ffd95e', '#ff9dbf', '#8fd8c8', '#ffffff'][i]} />
          {[-24, 24].map((d) => <rect key={d} x={d - 4} y={-10} width={8} height={22} fill="#cf9654" strokeWidth={3} />)}
        </g>
      );
    })}
  </g>
);
const S10: React.FC<T> = ({t}) => {
  const fr = wd(10, 'friction,') - 0.15,
    rub = wd(10, 'rooftops') - 0.05,
    take = wd(10, 'So') - 0.15,
    two = wd(10, 'turban') - 0.05,
    up = wd(10, 'high') - 0.1,
    sky = wd(10, 'where') - 0.45,
    noth = wd(10, 'nothing'),
    fast = wd(10, 'But') - 0.1,
    hard = wd(10, 'bent') - 0.1;
  const x = mix(300, 1300, pr(t, L(10) - 0.4, rub, lin)),
    bump = Math.abs(sn(t, 0.62)) * 26 * cl((t - fr + 0.4) * 2);
  const v = knock(fly(t, [[L(10) - 0.4, 700, 620, 1.3], [rub, 1130, 660, 1.36]]), t, fr, 12, 0.9);
  const vc = fly(t, [[rub, 960, 560, 1.1], [take, 1000, 560, 1.2]]);
  const v3 = fly(t, [[take, 940, 560, 1.08], [up, 980, 520, 1.14], [up + 0.5, 1000, 180, 1.2]]);
  const got = pr(t, take + 0.12, two + 0.12, eio),
    [hx, hy] = hand('kavsend', 520, 1000, 640, 830, 110);
  const vs = fly(t, [[sky, 880, 560, 1.18], [fast, 1000, 540, 1.04]]);
  const m = pr(t, fast + 0.1, LE(10) + 0.5, lin),
    q = along(TWO, 0.02 + 0.3 * m),
    mv = over(t, [[fast, 22, 69, 1.7], [LE(10) + 1, 22, 62, 1.7]]),
    acc = cl((t - wd(10, 'faster')) / 1.2),
    gg = ((q.dir + 90) * Math.PI) / 180;
  return (
    <g>
      <Paint />
      {t < rub + 0.05 && (
        <Place id="terrace" v={v} d={1}>
          <Stand t={t} x={420} y={985} s={1.1} n={2} />
          <Stand t={t} x={190} y={985} s={1.1} n={3} />
          <Wind t={t} x={x} y={560 - bump} s={1.15} arms={t > fr ? 'open' : 'pointL'} mood={t > fr ? 'sore' : 'sour'} lx={t > fr ? 0.5 : -0.5} feet={pr(t, L(10), L(10) + 0.4)} tail={172} a={sn(t, 0.62) * 7 * cl((t - fr) * 2)} />
          <Wash t={t} x={760} y={900} pull={cl(1 - Math.abs(x - 1060) / 200)} />
          {[0, 1, 2, 3].map((i) => (
            <Poof key={i} t={t} a={fr - 0.3 + i * 0.31} x={mix(300, 1300, pr(fr - 0.3 + i * 0.31, L(10) - 0.4, rub, lin))} y={830} r={90} c="#fff2d8" seed={i} />
          ))}
        </Place>
      )}
      <Big t={t} a={wd(10, 'Week') - 0.1} b={wd(10, 'blames')} x={960} y={130} s={100}>
        week 2
      </Big>
      {t >= rub && t < take + 0.5 && (
        <g>
          <Place id="terrace_blur" v={vc} d={0.6} />
          <Layer v={vc}>
            <Wind t={t} x={960 + sn(t, 0.5) * 14} y={250} s={2.3} mood="sore" ly={0.9} arms="open" feet={0.78} tail={200} len={380} />
            {/* the roof that rubs */}
            <g stroke="#3c6fa8" strokeWidth={6} strokeLinejoin="round">
              <path d={`M-300 ${806}H2300V1400H-300Z`} fill="#a9cdf0" />
              <path d={`M-300 ${806}H2300V860H-300Z`} fill="#dcecfb" />
              {[...Array(34)].map((_, i) => {
                const X = ((i * 90 - t * 520) % 3060 + 3060) % 3060 - 360;
                return <path key={i} d={`M${X} 806l18 -${16 + 18 * rnd(i)}l20 ${12}l16 -${14 + 20 * rnd(i * 3)}l22 30Z`} fill="#8fb9e4" />;
              })}
            </g>
            {[0, 1].map((k) => [0, 1, 2, 3, 4].map((i) => {
              const u = (t * 2.4 + i * 0.2 + k * 0.1) % 1;
              return <path key={k + '' + i} transform={`translate(${840 + k * 270 - u * 170} ${790 - Math.sin(u * 3.1) * (60 + i * 18)}) scale(${17 * (1 - u)})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#ff8a3a" />;
            }))}
          </Layer>
          <Big t={t} a={rub + 0.15} b={take} x={1500} y={960} s={120}>
            FRICTION
          </Big>
        </g>
      )}
      <Iris id="i10" t={t} a={take} x={560} y={600} c={GOLD} d={0.36}>
        <Place id="terrace" v={v3} d={1}>
          <Stand t={t} x={210} y={1000} s={1.15} n={3} />
          <Who t={t} id="kavsend" x={520} y={1000} gh={640} mood="happy2" ly={-0.5} a={4 * got} />
        </Place>
        <Layer v={v3}>
          {(() => {
            const rise = pr(t, up, sky + 0.3, ei) * 900,
              wx = 1180,
              wy = 470 - rise;
            return (
              <g>
                <Wind t={t} x={wx} y={wy} s={1.35} arms={got > 0.9 ? 'hold' : 'open'} mood={got > 0.9 ? 'proud' : 'smile'} lx={-0.6} ly={0.2} tail={rise > 10 ? 92 : 62} stretch={rise > 10 ? 0.86 : 1} />
                <Turban t={t} x={mix(hx, wx, got)} y={mix(hy, wy + 200, got) - Math.sin(got * Math.PI) * 190} s={0.86} n={2} fly={got < 1 ? 0.6 : 0} />
              </g>
            );
          })()}
        </Layer>
        {t > up &&
          [...Array(16)].map((_, i) => {
            const y = ((rnd(i * 3) * 1600 + (t - up) * 3400) % 1700) - 300;
            return <rect key={i} x={rnd(i) * 1920} y={y} width={9} height={260} rx={5} fill="#fff" opacity={0.75 * cl((t - up) * 4)} />;
          })}
      </Iris>
      <Iris id="i10b" t={t} a={sky} x={1000} y={100} c="#ffffff" d={0.4}>
        <Place id="highway" v={vs} d={1} />
        <Layer v={vs}>
          <Cloud t={t} x={1500} y={880} s={1.9} seed={2} n={12} />
          <g transform="translate(1500 640)">
            <rect x={-12} y={0} width={24} height={230} fill="url(#lWood)" stroke="#6b4320" strokeWidth={5} />
            <g transform={`rotate(${sn(t, 3) * 2})`}>
              <Card x={0} y={-60} w={400} h={170}>
                <Txt x={0} y={-6} s={68} c={ROSE}>
                  NO
                </Txt>
                <Txt x={0} y={56} s={54} c={NAVY}>
                  RUBBING
                </Txt>
              </Card>
            </g>
          </g>
          <Wind t={t} x={mix(560, 800, pr(t, sky, fast + 0.3, lin))} y={500 + sn(t, 2.6) * 16} s={1.6} arms="hold" mood={t > noth ? 'joy' : 'smile'} tail={176} a={-3} />
          <Turban t={t} x={mix(560, 800, pr(t, sky, fast + 0.3, lin))} y={738 + sn(t, 2.6) * 16} s={0.98} n={2} fly={0.35} tail={64} />
        </Layer>
        <Sparks t={t} n={8} x={200} y={200} w={900} h={600} r={26} c="#ffffff" />
      </Iris>
      <Iris id="i10c" t={t} a={fast} x={1000} y={420} c={PINK} d={0.4}>
        <Chart t={t} v={mv}>
          <Isobars t={t} a={-9} at={78.5} z={1.4} />
          <Track w={ONE} p={0.42} c="#8a9ab5" dash width={8} />
          <Track w={TWO} p={0.02 + 0.3 * m} c={BLUE} width={11} />
          <Spot t={t} lat={26.3} lon={73} name="JODHPUR" dx={30} dy={-46} s={36} z={mv.z} />
          <Shaft x={q.x + Math.cos(gg) * 66} y={q.y + Math.sin(gg) * 66} dir={q.dir + 90} len={40 + 130 * acc} w={14 + 14 * acc} />
          <MapWind t={t} q={q} n={2} s={0.55} mood={acc > 0.5 ? 'shock' : 'proud'} len={230} />
        </Chart>
        <g transform={`translate(300 870) scale(${1.05 * popIn(t, fast + 0.2)})`}>
          <Gauge t={t} x={0} y={0} v={0.4 + 0.5 * acc + 0.02 * sn(t, 0.3)} />
        </g>
        <Big t={t} a={hard} x={1130} y={890} s={112}>
          bent harder
        </Big>
      </Iris>
    </g>
  );
};

/* 11  Soon he is blowing due west ... a geostrophic wind. */
const AMBER = '#ffb52e';
const S11: React.FC<T> = ({t}) => {
  const west = wd(11, 'due') - 0.1,
    pl = wd(11, 'Pressure') - 0.05,
    left = wd(11, 'left,') - 0.05,
    cr = wd(11, 'Coriolis') - 0.05,
    right = wd(11, 'right,') - 0.05,
    draw = wd(11, 'draw.') - 0.1,
    runs = wd(11, 'runs') - 0.25,
    never = wd(11, 'never') - 0.1,
    geo = wd(11, 'geostrophic') - 0.1;
  const p = kf(t, [[L(11) - 0.4, 0.36], [west + 1, 0.41], [runs, 0.47], [LE(11) + 1, 0.76]], lin),
    q = along(TWO, p),
    zoom = kf(t, [[L(11) - 0.4, 1.7], [pl, 2.35], [draw + 0.4, 2.35], [runs + 0.3, 1.5], [LE(11) + 1, 1.36]]);
  const v = {lat: mix(25, 21, pr(t, runs - 0.1, runs + 0.7)), lon: q.lon + mix(0, 4, pr(t, runs, runs + 1)) + sn(t, 7) * 0.2, z: zoom};
  const a = popIn(t, pl, 0.45) * (1 - pr(t, runs, runs + 0.3, ei)),
    b = popIn(t, cr, 0.45) * (1 - pr(t, runs, runs + 0.3, ei)),
    beat = Math.max(0, sn(t, 0.8)) * 5,
    nudge = 10 * pr(t, left, left + 0.25, back) * (1 - pr(t, cr + 0.1, right + 0.2)),
    hit = Math.sin(Math.PI * cl((t - draw) / 0.35)) * 12;
  const y = q.y + nudge;
  return (
    <g>
      <Paint />
      <Chart t={t} v={v} note={t > runs + 0.7 ? 'characters not to scale' : null}>
        <Isobars t={t} a={-9} at={t > runs - 0.1 ? q.lon + 17 : q.lon + 15.5} z={zoom * 0.85} />
        <Track w={TWO} p={p} c={BLUE} width={11} />
        {/* the hands: the same size, one from the north and one from the south */}
        {a > 0.02 && <Push x={q.x} y={y - 64 - hit + beat - (1 - a) * 200} dir={90} s={0.62 * a} c={AMBER} edge="#8a5a00" />}
        {b > 0.02 && <Push x={q.x} y={y + 66 + hit - beat + (1 - b) * 200} dir={270} s={0.62 * b} c="#ff8db4" edge="#a91250" />}
        <MapWind t={t} q={{...q, y}} n={2} up={26} s={0.5} mood={t > runs ? 'proud' : t > draw ? 'joy' : t > cr ? 'sly' : t > pl ? 'shock' : 'proud'} len={t > runs ? 460 : 300} />
      </Chart>
      {t > west && t < pl && (
        <g>
          <Shaft x={1130} y={800} dir={180} len={330 * popIn(t, west)} w={46} c={BLUE} />
          <Big t={t} a={west} b={pl} x={1420} y={800} s={92} c={BLUE}>
            west
          </Big>
        </g>
      )}
      <Big t={t} a={pl + 0.1} b={runs} x={1310} y={150} s={86} c="#b36a00">
        pressure
      </Big>
      <Big t={t} a={cr + 0.1} b={runs} x={1300} y={930} s={86}>
        Coriolis
      </Big>
      <Big t={t} a={draw} b={runs} x={1420} y={540} s={130} c="#2f8a4e">
        a draw
      </Big>
      {t > runs && (
        <g opacity={cl((t - runs) * 3)}>
          {[...Array(12)].map((_, i) => {
            const X = ((rnd(i * 5) * 2600 + t * 1500) % 2700) - 400;
            return <rect key={i} x={X} y={200 + rnd(i * 3) * 330} width={260} height={7} rx={4} fill="#fff" opacity={0.7} />;
          })}
        </g>
      )}
      <Big t={t} a={geo} x={960} y={770} s={104}>
        GEOSTROPHIC WIND
      </Big>
      {t > geo + 0.5 && (
        <g transform={`translate(960 890) scale(${popIn(t, geo + 0.5)})`}>
          <Card x={0} y={0} w={640} h={66}>
            <Txt x={0} y={13} s={33} c={NAVY}>
              straight isobars, no friction
            </Txt>
          </Card>
        </g>
      )}
    </g>
  );
};

/* 12  He crosses Arabia, then the Sahara ... not one kilometre closer. */
const LampCloud: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y + sn(t, 4) * 8}) scale(${s})`}>
    {[0, 1].map((k) => (
      <g key={k} fill={k ? '#ffffff' : '#c5d8f0'} transform={k ? 'translate(-6 -10)' : undefined}>
        <path d="M-190 -20Q-120 70 0 70Q110 70 150 -10Q200 -30 250 -78Q190 -66 130 -56Q60 -84 0 -84Q-90 -84 -190 -20Z" strokeLinejoin="round" stroke={k ? '#ffffff' : '#c5d8f0'} strokeWidth={34} />
        <circle cx={0} cy={-120} r={34} />
        <path d="M-150 -10Q-270 -70 -236 20Q-200 74 -110 40" fill="none" stroke={k ? '#ffffff' : '#c5d8f0'} strokeWidth={34} strokeLinecap="round" />
        <rect x={-86} y={84} width={172} height={40} rx={20} />
        {[-110, -50, 20, 80].map((d, i) => <circle key={d} cx={d} cy={-40 + (i % 2) * 40} r={56} />)}
      </g>
    ))}
    {[0, 1, 2].map((i) => {
      const u = (t * 0.5 + i / 3) % 1;
      return <circle key={i} cx={262 + sn(t, 2, i * 0.3) * 14} cy={-110 - u * 120} r={12 + 22 * u} fill="#fff" opacity={1 - u} />;
    })}
  </g>
);
const S12: React.FC<T> = ({t}) => {
  const ar = wd(12, 'Arabia,') - 0.2,
    sa = wd(12, 'Sahara.') - 0.3,
    map = wd(12, 'flight,') - 0.1,
    eq = wd(12, 'equator') - 0.05,
    one = wd(12, 'one') - 0.1,
    card = wd(12, 'kilometre') - 0.15;
  const v = fly(t, [[L(12) - 0.4, 960, 600, 1.12], [ar + 0.3, 960, 640, 1.24], [sa, 960, 560, 1.08], [map, 940, 540, 1.12]]),
    x = 218 - (t - L(12)) * 80; // far below, so it creeps; the clouds and signs race
  const p = kf(t, [[map, 0.5], [LE(12) + 1, 0.86]], lin),
    q = along(TWO, p),
    mv = {lat: 12.5, lon: q.lon + 6, z: 1.42};
  const [, ey] = mp(0, 0),
    drop = pr(t, card, card + 0.55, back);
  const sign = (a: number, s: string) => {
    const X = -500 + (t - a) * 1250;
    return X < 2300 ? (
      <g transform={`translate(${X} 950)`}>
        <rect x={-11} y={-20} width={22} height={200} fill="url(#lWood)" stroke="#6b4320" strokeWidth={5} />
        <Card x={0} y={-70} w={s.length * 46 + 70} h={110}>
          <Txt x={0} y={24} s={66} c={NAVY}>
            {s}
          </Txt>
        </Card>
      </g>
    ) : null;
  };
  return (
    <g>
      <Paint />
      <Roll id="highway" x={x} v={v} d={1} />
      <Layer v={v}>
        <LampCloud t={t} x={-300 + (t - ar + 0.3) * 1500} y={300} s={1.1} />
        <LampCloud t={t} x={-300 + (t - sa + 0.3) * 1500} y={300} s={1.1} />
        {sign(ar - 0.15, 'ARABIA')}
        {sign(sa - 0.15, 'SAHARA')}
        <Wind t={t} x={900 + sn(t, 3) * 30} y={510 + sn(t, 1.7) * 18} s={1.45} arms="hold" mood={t > sa + 0.4 ? 'shock' : 'joy'} lx={-0.6} ly={t > sa + 0.4 ? -0.5 : 0} tail={8} len={400} a={2} />
        <Turban t={t} x={890 + sn(t, 3) * 30} y={725 + sn(t, 1.7) * 18} s={0.92} n={2} fly={0.9} tail={20} />
      </Layer>
      <Gusts t={t} n={14} v={2100} o={0.7} dir={1} />
      <Iris id="i12" t={t} a={map} x={900} y={560} c={GOLD} d={0.42}>
        <Chart t={t} v={mv}>
          <Isobars t={t} a={-9} at={q.lon + 19} z={1.25} />
          <Track w={TWO} p={p} c={BLUE} width={11} />
          <g>
            <rect x={q.x - 20} y={q.y + 78} width={40} height={(ey - q.y - 78) * pr(t, eq, eq + 0.35, eo)} fill="#ffe08a" stroke="#8a5a00" strokeWidth={4} />
            {t > eq + 0.3 && [...Array(20)].map((_, i) => <path key={i} d={`M${q.x - 20} ${q.y + 98 + i * 20}h${i % 5 ? 12 : 22}`} stroke="#8a5a00" strokeWidth={3} />)}
          </g>
          <MapWind t={t} q={q} n={2} up={26} s={0.5} mood={t > one ? 'sour' : 'proud'} len={420} />
        </Chart>
        <Big t={t} a={eq + 0.3} b={card} x={1300} y={640} s={92} c="#b36a00">
          still 2,780 km
        </Big>
        {t > card && (
          <g transform={`translate(960 ${mix(-700, 540, drop)}) rotate(${-5 + (1 - drop) * -16 + sn(t, 3) * 0.8}) scale(1.02)`}>
            <Card x={0} y={0} w={1120} h={720}>
              <clipPath id="pc">
                <rect x={-520} y={-320} width={1040} height={640} rx={8} />
              </clipPath>
              <g clipPath="url(#pc)">
                <Pic id="highway" x={-640} y={-400} w={1280} />
                <LampCloud t={t} x={-250} y={-150} s={0.62} />
                <Wind t={t} x={140} y={60} s={1.35} arms="salute" mood="proud" tail={52} len={300} />
                <Txt x={-250} y={270} s={66} c={NAVY}>
                  still sand
                </Txt>
              </g>
              <g transform="translate(410 -215) rotate(4)">
                <rect x={-80} y={-92} width={160} height={184} fill="#fff" stroke={INK} strokeWidth={5} strokeDasharray="12 7" />
                <rect x={-64} y={-76} width={128} height={152} fill="#ffd0e0" />
                <g transform="translate(0 6)">
                  <Wind t={t} x={0} y={0} s={0.4} head={180} mood="proud" len={150} />
                </g>
              </g>
            </Card>
          </g>
        )}
      </Iris>
    </g>
  );
};

/* 13  So how did turban one get there? ... The rubbing was helping. */
const S13: React.FC<T> = ({t}) => {
  const near = wd(13, 'Near') - 0.15,
    fr = wd(13, 'friction') - 0.1,
    slow = wd(13, 'slows'),
    less = wd(13, 'so', 2) - 0.2,
    wins = wd(13, 'Pressure') - 0.1,
    slant = wd(13, 'slants') - 0.2,
    help = wd(13, 'rubbing') - 0.4,
    hh = wd(13, 'helping.');
  const v = fly(t, [[L(13) - 0.4, 960, 500, 1.04], [near, 960, 600, 1.12], [fr, 960, 690, 1.42], [less, 960, 690, 1.5]]);
  const run = Math.min(t, fr) * 620 - L(13) * 620 + Math.max(0, Math.min(t, slow + 0.4) - fr) * 260,
    wx = t < near ? 960 + sn(t, 2.6) * 60 : mix(960, 900, pr(t, fr, less)),
    wy = kf(t, [[near - 0.4, 470], [fr - 0.1, 700]]);
  const hold = pr(t, fr, fr + 0.3, back);
  // on the map
  const p = kf(t, [[less, 0.3], [slant, 0.42], [help + 0.4, 0.98]], (k) => k),
    q = along(ONE, p),
    f = 1 - pr(t, slant - 0.05, slant + 0.35),
    mv = {lat: q.lat - mix(1.5, 4, 1 - f), lon: q.lon + mix(1, 6, 1 - f), z: mix(1.75, 2.3, f)};
  const A = 150,
    shrink = mix(1, 0.87, pr(t, wd(13, 'less.') - 0.25, wd(13, 'less.') + 0.25));
  const hv = fly(t, [[help, 900, 600, 1.1], [LE(13) + 1, 980, 580, 1.2]]),
    bow = pr(t, help + 0.25, help + 0.7) * (1 - pr(t, hh + 0.2, hh + 0.6)),
    eat = pr(t, hh - 0.35, hh + 0.35, eio);
  return (
    <g>
      <Paint />
      {t < less + 0.6 && (
        <g>
          <Roll id="savanna" x={-95 + run * 0.09} v={v} d={1} />
          <Layer v={v}>
            <Wind t={t} x={wx} y={wy} s={1.25} arms="open" mood={hold > 0.2 ? 'sore' : 'proud'} lx={0.5} tail={176 - 14 * hold} len={350 + 70 * hold} feet={pr(t, near, near + 0.4)} a={hold * -5 + sn(t, 0.5) * 2 * hold} />
            <Turban t={t} x={wx + 250} y={wy - 20 + sn(t, 0.9) * 8} s={0.95} n={1} fly={0.6 * (1 - hold * 0.5)} tail={36} />
            {/* the grass catches hold of him */}
            {hold > 0 &&
              [0, 1, 2, 3, 4, 5].map((i) => {
                const gx = 560 + i * 120,
                  h = (170 + (i % 3) * 46) * hold,
                  s = sn(t, 0.7, i * 0.2) * 10;
                return (
                  <g key={i} fill={i % 2 ? '#e6c255' : '#f0d27a'} stroke="#8a6a1c" strokeWidth={5} strokeLinejoin="round">
                    {[-1, 0, 1].map((d) => (
                      <path key={d} d={`M${gx + d * 20 - 13} 1090Q${gx + d * 46 - 34} ${1090 - h * 0.6} ${gx + d * 34 + 70 + s} ${1090 - h * (1 - 0.2 * Math.abs(d))}Q${gx + d * 40 + 6} ${1090 - h * 0.5} ${gx + d * 20 + 15} 1090Z`} />
                    ))}
                  </g>
                );
              })}
          </Layer>
          <g transform={`translate(${-((run * 1.6 + 600) % 2500)} 0)`}>
            <Grass t={t} v={v} y={1110} h={230} d={1.15} n={70} />
            <g transform={`translate(${2500 * v.z * 1.15} 0)`}>
              <Grass t={t} v={v} y={1110} h={230} d={1.15} n={70} />
            </g>
          </g>
          <Big t={t} a={fr + 0.05} b={less} x={1420} y={200} s={120}>
            FRICTION
          </Big>
        </g>
      )}
      <Iris id="i13" t={t} a={less} x={960} y={600} c="#ffd98a" d={0.42}>
        <Chart t={t} v={mv}>
          <Isobars t={t} a={-9} at={q.lon - 17} z={mv.z * 0.8} />
          <Track w={ONE} p={p} days />
          {f > 0.02 && (
            <g>
              <Shaft x={q.x} y={q.y} dir={90} len={A * popIn(t, wins) * f} w={25} c={AMBER} />
              <Shaft x={q.x} y={q.y} dir={q.dir + 90} len={A * shrink * popIn(t, less + 0.35) * f} w={25} c="#ff5f98" />
              <Shaft x={q.x - 70 * Math.cos(q.dir / D)} y={q.y - 70 * Math.sin(q.dir / D)} dir={q.dir + 180} len={A * 0.55 * popIn(t, less + 0.2) * f} w={25} c="#7ab84a" />
            </g>
          )}
          <MapWind t={t} q={q} n={1} s={0.36} mood={t > slant ? 'joy' : 'sly'} len={f > 0.5 ? 120 : 330} />
        </Chart>
        <Big t={t} a={less + 0.35} b={slant} x={430} y={250} s={74}>
          Coriolis, less
        </Big>
        <Big t={t} a={less + 0.25} b={slant} x={1420} y={470} s={74} c="#3f7f22">
          friction
        </Big>
        <Big t={t} a={wins} b={slant} x={1390} y={860} s={92} c="#b36a00">
          pressure wins
        </Big>
        <Big t={t} a={wd(13, 'across') - 0.1} b={help} x={1290} y={900} s={104}>
          across them all
        </Big>
      </Iris>
      <Iris id="i13b" t={t} a={help} x={700} y={700} c="#dff0b0" d={0.42}>
        <Place id="savanna" v={hv} d={1} />
        <Layer v={hv}>
          <Giraffe t={t} id="g13" x={1640} y={2130} s={1.12} neck={850} hat={1} look={-0.8} chew={eat > 0.5 ? 2 : 1} bow={-9 * eat} mood={eat > 0.85 ? 'joy' : 'calm'} />
          {eat < 0.95 && (
            <g transform={`translate(${mix(1080, 1440, eat)} ${mix(610, 560, eat)}) rotate(${sn(t, 1.4) * 6 - 20 * eat}) scale(${1.25 * popIn(t, help + 0.3) * (1 - eat * 0.6)})`}>
              <Shaft x={-90} y={0} dir={0} len={210} w={44} c="#7ab84a" />
            </g>
          )}
          <g transform={`rotate(${bow * 34} 560 880)`}>
            <Wind t={t} x={560} y={600} s={1.55} arms="rest" mixArms={['tip', bow]} tip={bow} mood={bow > 0.3 ? 'joy' : 'smile'} lx={0.6} ly={0.4 * bow} tail={108} feet={0.7} />
          </g>
          {/* the bush he bows to */}
          <g transform={`translate(1010 1020) rotate(${sn(t, 1.6) * 2})`} stroke="#4d7f2c" strokeWidth={6}>
            {[[-90, -50, 80], [80, -56, 84], [0, -120, 96], [-10, -40, 90]].map(([a, b, c], i) => <circle key={i} cx={a} cy={b} r={c} fill={i % 2 ? '#a9d86a' : '#8ccc5a'} />)}
            <path d="M-34 -96q12 -16 24 0M18 -96q12 -16 24 0M-20 -66q24 22 48 0" stroke="#33561c" strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
        </Layer>
      </Iris>
    </g>
  );
};

/* 14  One week, one turban left. "Straight there," says the wind. Will he make the same mistake again? */
const S14: React.FC<T> = ({t}) => {
  const one = wd(14, 'one') - 0.15,
    st = wd(14, '"Straight') - 0.1,
    will = wd(14, 'Will') - 0.15,
    same = wd(14, 'same') - 0.1;
  const v = fly(t, [[L(14) - 0.4, 760, 560, 1.06], [one, 720, 560, 1.12], [one + 0.6, 640, 640, 1.42], [st, 640, 640, 1.5]]);
  const v2 = fly(t, [[will, 940, 540, 1.04], [LE(14) + 1, 1010, 530, 1.14]]);
  const lay = pr(t, same, same + 0.7, eio);
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={1}>
        {[1, 2, 3].map((n, i) => (
          <Stand key={n} t={t} x={300 + i * 215} y={980} s={1.15} n={n === 3 ? 3 : undefined} />
        ))}
        {[3, 2, 1].map((w) => {
          const f = Math.max(0, t - (L(14) + 0.05 + (w - 1) * 0.42));
          return <Calendar key={w} x={1010 + (w < 3 ? f * f * 460 : 0)} y={450 - (w < 3 ? f * 260 - f * f * 330 : 0)} a={w < 3 ? f * 110 : sn(t, 2.4) * 3} s={1.3} week={w} o={w < 3 ? cl(2.4 - f * 1.5) : 1} />;
        })}
      </Place>
      <Motes t={t} n={24} c="#fff3c0" o={0.7} />
      <Gusts t={t} n={4} v={200} o={0.5} />
      <Iris id="i14" t={t} a={st - 0.2} x={960} y={500} c={GOLD} d={0.34}>
        <Salute t={t} a={st + 0.05} where="terrace" id="s14" sky={380} mood="proud" />
      </Iris>
      <Iris id="i14b" t={t} a={will} x={1200} y={460} c="#ffffff" d={0.4}>
        <Place id="terrace_blur" v={v2} d={0.5} />
        <Layer v={v2}>
          <WallMap t={t} id="w14" x={1210} y={460} s={1} v={over(t, [[will, 13, 60, 0.92], [LE(14) + 1, 13, 60, 0.97]])}>
            <Track w={ONE} p={1} c="#c9a0b4" dash />
            {/* the giraffe's curve, laid over the island: it does not fit */}
            <Track w={ONE} p={cl((t - will - 0.1) / 0.6)} dlon={lay * 14 * (1 + 0.05 * sn(t, 1.1))} dlat={0} />
            <Spot t={t} lat={26.3} lon={73} name="JODHPUR" dx={-30} dy={-50} s={36} z={0.95} />
            <Spot t={t} lat={0.3} lon={73.1} name="THE ISLAND" dx={150} dy={-34} s={36} z={0.95} c="#2fae5c" />
            {t > same + 0.6 && (
              <g transform={`translate(${mp(0, 61)[0]} ${-250}) scale(${popIn(t, same + 0.6)})`}>
                <Txt x={0} y={60} s={170} c={ROSE}>
                  ?
                </Txt>
              </g>
            )}
          </WallMap>
          <Who t={t} id={t > same - 0.05 ? 'kavpoint' : 'kavhips'} x={t > same - 0.05 ? 350 : 340} y={1070} gh={830} mood={t > same + 0.5 ? 'worry' : 'sour'} lx={0.9} ly={-0.1} sq={1 + 0.04 * Math.sin(Math.PI * cl((t - same + 0.05) / 0.3))} />
        </Layer>
      </Iris>
    </g>
  );
};

/* 15  He has to. Pressure lies around the world in belts ... */
const HL: React.FC<{t: number; a: number; x: number; y: number; k: 'H' | 'L'; s?: number}> = ({t, a, x, y, k, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s * popIn(t, a)})`}>
    <circle r={38} fill="#fff" stroke={INK} strokeWidth={5} />
    <circle r={30} fill={k === 'H' ? '#ffb52e' : '#ff9dbf'} />
    <Txt x={0} y={16} s={44} c={NAVY}>
      {k}
    </Txt>
  </g>
);
/** the six wind belts: [middle latitude, heading on the map (0 right, 90 down), names of nothing] */
const SIX: [number, number][] = [
  [15, 145],
  [-15, 215],
  [45, 325],
  [-45, 35],
  [71.5, 150],
  [-71.5, 210],
];
const S15: React.FC<T> = ({t}) => {
  const pr0 = wd(15, 'Pressure') - 0.1,
    belts = wd(15, 'belts:') - 0.2,
    eq = wd(15, 'equator,') - 0.15,
    th = wd(15, 'thirty') - 0.15,
    si = wd(15, 'sixty,') - 0.15,
    po = wd(15, 'poles.') - 0.15;
  const r = 465,
    pinch = 1 - 0.05 * Math.sin(Math.PI * cl((t - po) / 0.45)) - 0.012 * Math.max(0, sn(t, 2.2)),
    gx = kf(t, [[belts - 0.45, 1180], [belts + 0.4, 800]]),
    lon0 = 60 - (t - L(15)) * 7,
    away = pr(t, belts - 0.55, belts + 0.1, ei);
  const rows: [number, number, 'H' | 'L', string][] = [
    [0, eq, 'L', 'equatorial low'],
    [30, th, 'H', 'subtropical high'],
    [-30, th + 0.15, 'H', 'subtropical high'],
    [60, si, 'L', 'sub polar low'],
    [-60, si + 0.15, 'L', 'sub polar low'],
    [90, po, 'H', 'polar high'],
    [-90, po + 0.12, 'H', 'polar high'],
  ];
  return (
    <g>
      <Paint />
      <Space t={t} />
      <g transform={`translate(${gx} 540) scale(${pinch} 1)`}>
        <Globe id="g15" t={t} r={r} lon0={lon0} eq={false} />
        <clipPath id="c15">
          <circle r={r + 7} />
        </clipPath>
        <g clipPath="url(#c15)">
          {rows.map(([la, a, k], i) => {
            const y = -r * Math.sin(la / D),
              on = pr(t, belts + i * 0.07, belts + 0.45 + i * 0.07, eo),
              lit = t > a,
              h = Math.abs(la) === 90 ? 30 : Math.abs(la) === 60 ? 26 : 38;
            return on <= 0 ? null : (
              <g key={i}>
                <rect x={-r - 10} y={y - h / 2} width={(2 * r + 20) * on} height={h} fill={lit ? (k === 'H' ? '#ffb52e' : '#ff9dbf') : '#fff8e6'} stroke={INK} strokeWidth={4} opacity={0.96} />
                {Math.abs(la) < 90 &&
                  [...Array(14)].map((_, j) => {
                    const g = ((j * 360) / 14 - lon0 * 1) / D;
                    return Math.cos(g) > 0.1 ? <ellipse key={j} cx={Math.sin(g) * r * Math.cos(la / D)} cy={y} rx={6 * Math.cos(g)} ry={6} fill={INK} opacity={0.45} /> : null;
                  })}
              </g>
            );
          })}
        </g>
        {/* the winds between the belts, from high to low, each one bent */}
        {SIX.map(([la, dir], i) => {
          const a = [th + 0.45, th + 0.45, si + 0.3, si + 0.3, po + 0.1, po + 0.1][i],
            half = r * Math.cos(la / D),
            n = [6, 6, 5, 5, 3, 3][i],
            go = ((t * 0.45) % 1) * 26 - 13;
          return (
            <g key={i} opacity={cl((t - a) * 5)}>
              {[...Array(n)].map((_, j) => {
                const k3 = i > 3 ? 0.35 : 1,
                  x = mix(-half + (i > 3 ? 30 : 80), half - (i > 3 ? 30 : 80), n > 1 ? j / (n - 1) : 0.5),
                  g = dir / D,
                  len = i > 3 ? 56 : 116;
                return <Shaft key={j} x={x + Math.cos(g) * (go * k3 - len / 2)} y={-r * Math.sin(la / D) + Math.sin(g) * (go * k3 - len / 2)} dir={dir} len={len} w={i > 3 ? 9 : 17} c={BLUE} />;
              })}
            </g>
          );
        })}
        {/* buckles */}
        {rows.slice(0, 5).map(([la], i) => {
          const y = -r * Math.sin(la / D),
            q = popIn(t, belts + 0.4 + i * 0.07);
          return (
            <g key={i} transform={`translate(0 ${y}) scale(${q * (Math.abs(la) === 60 ? 0.72 : 1)})`}>
              <rect x={-34} y={-29} width={68} height={58} rx={10} fill="#ffd23a" stroke={INK} strokeWidth={5} />
              <rect x={-18} y={-14} width={36} height={28} rx={4} fill="#fff8e6" stroke={INK} strokeWidth={4} />
              <path d="M-26 0H8" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            </g>
          );
        })}
      </g>
      {rows.map(([la, a, k, name], i) => {
        const y = 540 - r * Math.sin(la / D) * 0.98,
          x = 800 + r * Math.cos(la / D);
        return (
          <g key={i}>
            <HL t={t} a={a} x={1600 - x - 66} y={y} k={k} s={0.95} />
            {la >= 0 && (
              <Point t={t} a={a + 0.05} x={x + 6} y={y} dx={1520 - x} dy={la === 90 ? -14 : la === 60 ? 22 : 0} s={42} c={k === 'H' ? '#ffe3a8' : '#ffe1ec'}>
                {name}
              </Point>
            )}
          </g>
        );
      })}
      {t > th && (
        <g transform={`translate(1480 930) scale(${popIn(t, th + 0.4)})`}>
          <Card x={0} y={0} w={620} h={110}>
            <Txt x={0} y={-8} s={32} c={NAVY}>
              average picture: the belts
            </Txt>
            <Txt x={0} y={34} s={32} c={NAVY}>
              shift with the seasons
            </Txt>
          </Card>
        </g>
      )}
      {away < 1 && <Wind t={t} x={500 - away * 1000} y={470 - away * 200} s={1.9} arms={t > pr0 ? 'pointR' : 'shrug'} mood={t > pr0 ? 'smile' : 'sour'} lx={0.4} tail={62 + away * 60} len={360} />}
    </g>
  );
};

/* 16  ... the same slanting wind keeps blowing from the north-east: the trade wind. */
const Ship: React.FC<{t: number; x: number; y: number; s?: number; seed?: number}> = ({t, x, y, s = 1, seed = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.2, seed) * 7}) rotate(${sn(t, 2.8, seed) * 3 - 2}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M118 52Q190 40 230 62M126 70Q200 66 260 84" stroke="#fff" strokeWidth={9} fill="none" />
    <path d="M-40 20V-170M60 20V-140" strokeWidth={9} />
    <path d="M-34 -160Q-150 -100 -36 -20Q-60 -90 -34 -160Z" fill="#fff" />
    <path d="M-34 -150Q-128 -100 -36 -34" fill="none" stroke={ROSE} strokeWidth={9} />
    <path d="M66 -130Q-30 -84 64 -18Q44 -74 66 -130Z" fill="#fff" />
    <path d="M-40 -170l44 14l-44 16z" fill={ROSE} />
    <path d="M-150 14Q-120 74 -70 74H86Q122 60 128 6Q30 30 -150 14Z" fill="#b9743a" />
    <path d="M-128 38Q0 54 116 34" fill="none" stroke="#ffd98a" strokeWidth={9} />
  </g>
);
/** a station board whose letters flip over */
const Flap: React.FC<{t: number; a: number; x: number; y: number; text: string; n: number; w?: number; c?: string}> = ({t, a, x, y, text, n, w = 46, c = '#ffe9a8'}) => (
  <g transform={`translate(${x} ${y})`}>
    {[...Array(n)].map((_, i) => {
      const k = t - a - i * 0.018,
        done = k > 0.28,
        ch = done ? text[i] || '' : k > 0 ? 'KTWXNSRAE0H'[(Math.floor(k * 26) + i * 3) % 11] : '',
        sq = k > 0 && !done ? 0.45 + 0.55 * Math.abs(Math.sin(k * 40)) : 1;
      return (
        <g key={i} transform={`translate(${i * w} 0)`}>
          <rect x={-w / 2 + 2} y={-36} width={w - 4} height={72} rx={7} fill="#25375e" />
          <g transform={`scale(1 ${sq})`}>
            <Txt x={0} y={17} s={46} c={c}>
              {ch}
            </Txt>
          </g>
          <path d={`M${-w / 2 + 2} 0H${w / 2 - 2}`} stroke="#1b2a4c" strokeWidth={2} />
        </g>
      );
    })}
  </g>
);
const S16: React.FC<T> = ({t}) => {
  const zoom = wd(16, 'thirty') - 0.5,
    sl = wd(16, 'slanting') - 0.2,
    ne = wd(16, 'north-east:') - 0.1,
    trade = wd(16, 'trade') - 0.1,
    sail = wd(16, 'Sailors') - 0.15,
    mist = wd(16, 'A', 1) > sail ? wd(16, 'mistake') - 0.25 : wd(16, 'mistake') - 0.25,
    count = wd(16, 'count') - 0.1,
    tt = wd(16, 'timetable.') - 0.1;
  const z = pr(t, zoom, zoom + 0.9, eio),
    r = mix(465, 1240, z),
    cx = mix(800, 960, z),
    cy = mix(540, 860, z),
    lon0 = 60 - (t - L(15)) * 7;
  const Y = (la: number) => cy - r * Math.sin(la / D);
  // the many winds: one drawing, one heading, over and over
  const dir = 146,
    fl = {
      x: Math.cos(dir / D),
      y: Math.sin(dir / D),
    };
  const sv = over(t, [[sail, 19, -34, 1.4], [mist + 0.4, 17, -46, 1.5]]),
    voy = pr(t, sail - 0.4, mist + 0.6, lin);
  const bv = fly(t, [[mist, 960, 540, 1.0], [LE(16) + 1, 960, 540, 1.05]]);
  return (
    <g>
      <Paint />
      {t < sail + 0.5 && (
        <g>
          <Space t={t} />
          <Globe id="g16" t={t} x={cx} y={cy} r={r} lon0={lon0} eq={false} />
          {[[0, 'L'], [30, 'H']].map(([la, k]: any) => (
            <g key={la}>
              <clipPath id={'c16' + la}>
                <circle cx={cx} cy={cy} r={r + 7} />
              </clipPath>
              <g clipPath={`url(#c16${la})`}>
                <rect x={cx - r - 10} y={Y(la) - mix(20, 40, z)} width={2 * r + 20} height={mix(40, 80, z)} fill={k === 'H' ? '#ffb52e' : '#ff9dbf'} stroke={INK} strokeWidth={5} />
              </g>
            </g>
          ))}
          <g opacity={z}>
            <HL t={t} a={zoom + 0.3} x={170} y={Y(30)} k="H" s={1.25} />
            <HL t={t} a={zoom + 0.5} x={170} y={Y(0)} k="L" s={1.25} />
            <Txt x={960} y={Y(30) + 18} s={52} c={NAVY}>
              30° north
            </Txt>
            <Txt x={960} y={Y(0) + 18} s={52} c={NAVY}>
              equator
            </Txt>
          </g>
          {t > zoom + 0.6 &&
            [0, 1, 2].map((j) =>
              [...Array(7)].map((_, i) => {
                const u = (((t - sl) * 0.24 + j / 3 + (i % 2) * 0.16) % 1 + 1) % 1,
                  y0 = Y(30) + 100,
                  y1 = Y(0) - 100,
                  y = mix(y0, y1, u),
                  x = 330 + i * 270 + (y - 535) * (fl.x / fl.y);
                return (
                  <g key={i + '-' + j} opacity={cl(Math.min(u, 1 - u) * 9) * cl((t - zoom - 0.7 - ((i * 5 + j * 8) % 21) * 0.11) * 5)}>
                    <Wind t={t + i * 0.3 + j} x={x} y={y} s={0.52} head={dir} mood="proud" len={290} seed={i + j * 7} />
                  </g>
                );
              }),
            )}
          {t > ne && t < trade + 0.1 && (
            <g transform={`translate(1560 ${mix(-200, 120, pr(t, ne, ne + 0.35, back))})`}>
              <Card x={0} y={0} w={560} h={110} c="#dcefff">
                <Txt x={0} y={18} s={52} c="#1f5fa0">
                  from north-east
                </Txt>
              </Card>
            </g>
          )}
        </g>
      )}
      <Iris id="i16" t={t} a={sail} x={1500} y={400} c="#ffffff" d={0.42}>
        <Chart t={t} v={sv} note="ships not to scale">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const [x, y] = mp(31 - (i % 4) * 7.5 - voy * 5, -6 - i * 7 - voy * 9);
            return <Shaft key={i} x={x} y={y} dir={dir} len={86} w={13} c="#8fc6f2" />;
          })}
          {[[25.5, -21, 0.62], [20, -29, 0.5], [21.5, -36, 0.42]].map(([la, lo, s], i) => {
            const [x, y] = mp(la - voy * 7.5, lo - voy * 13.5);
            return (
              <g key={i}>
                <Ship t={t} x={x} y={y} s={s} seed={i * 0.3} />
                {i === 0 && <Wind t={t} x={x + 150} y={y - 130} s={0.55} head={dir} mood="joy" len={260} />}
              </g>
            );
          })}
        </Chart>
      </Iris>
      {/* the name stays while the ships sail in */}
      {t < mist + 0.45 && (
        <g>
          <g transform={`translate(${mix(0, 60, pr(t, sail, sail + 0.6, eio))} ${mix(0, 60, pr(t, sail, sail + 0.6, eio))}) scale(${mix(1, 0.62, pr(t, sail, sail + 0.6, eio))})`}>
            <Big t={t} a={trade} x={960} y={500} s={170}>
              TRADE WIND
            </Big>
          </g>
          {t > trade + 0.45 && (
            <g transform={`translate(660 ${mix(660, 940, pr(t, sail, sail + 0.6, eio))}) scale(${popIn(t, trade + 0.45)})`}>
              <Card x={0} y={24} w={920} h={148}>
                <Txt x={0} y={-12} s={38} c={NAVY}>
                  the chapter calls them easterlies
                </Txt>
                <Txt x={0} y={42} s={34} c="#4a5f8a">
                  India in summer is special: the monsoon
                </Txt>
              </Card>
            </g>
          )}
        </g>
      )}
      <Iris id="i16b" t={t} a={mist} x={600} y={500} c={GOLD} d={0.4}>
        <Place id="terrace_blur" v={bv} d={0.6} />
        <Layer v={bv}>
          <g stroke="#14213f" strokeWidth={6}>
            <path d="M860 70V170M1660 70V170" stroke="#7a4a1c" strokeWidth={14} />
            <rect x={650} y={160} width={1190} height={610} rx={28} fill="#3a4f80" />
            <rect x={676} y={280} width={1138} height={464} rx={16} fill="#1b2a4c" />
          </g>
          <Txt x={1245} y={242} s={56} c="#ffffff">
            WIND DEPARTURES
          </Txt>
          <Flap t={t} a={mist + 0.3} x={742} y={350} text="JODHPUR" n={22} w={48} c="#ffffff" />
          <Flap t={t} a={count + 0.1} x={742} y={450} text="EVERY WEEK" n={22} w={48} />
          <Flap t={t} a={count + 0.5} x={742} y={550} text="33° TOO FAR WEST" n={22} w={48} />
          <Flap t={t} a={tt + 0.12} x={742} y={655} text="ON TIME" n={22} w={48} c="#9ff0a8" />
          <Who t={t} id="kavpoint" x={330} y={1070} gh={800} mood={t > tt ? 'happy2' : 'shock'} lx={0.9} ly={-0.3} sq={1 + 0.03 * Math.sin(Math.PI * cl((t - tt) / 0.35))} />
        </Layer>
      </Iris>
    </g>
  );
};

/* 17  So Kavya stops aiming at the island ... far east, to Kunming, China. */
const S17: React.FC<T> = ({t}) => {
  const stop = wd(17, 'stops'),
    isl = wd(17, 'island.'),
    bend = wd(17, 'bends') - 0.2,
    fl = wd(17, 'flies') - 0.25,
    kun = wd(17, 'Kunming,') - 0.3,
    learn = wd(17, 'There,') - 0.1,
    planes = wd(17, 'planes') - 0.2,
    mal = wd(17, 'Maldives.') - 0.25;
  const v = fly(t, [[L(17) - 0.4, 960, 560, 1.03], [stop, 960, 540, 1.06], [bend, 1010, 510, 1.14], [fl + 0.4, 1040, 500, 1.18]]);
  const m = pr(t, bend, bend + 1.1, eio),
    n = 9,
    w = [...Array(n)].map((_, i) => {
      const a = along(ONE, i / (n - 1)),
        b = along(THREE, i / (n - 1));
      return [mix(a.lat, b.lat, m), mix(a.lon, b.lon, m)] as [number, number];
    });
  const wv = over(t, [[stop, 13, 62, 0.92], [bend, 13, 62, 0.92], [bend + 1.1, 13, 77, 0.92]]);
  const [px, py] = mp(0.3, 73.1),
    f = Math.max(0, t - isl);
  const lv = fly(t, [[kun, 800, 600, 1.22], [learn - 0.2, 960, 560, 1.05], [LE(17) + 1, 960, 560, 1.1]]),
    run = pr(t, kun - 0.1, learn, lin),
    kx = mix(180, 590, run),
    ky = 1000 - Math.abs(Math.sin(t * 9)) * 26,
    [hx, hy] = hand('kavrun', kx, ky, 680, 86, 215, true);
  return (
    <g>
      <Paint />
      {t < fl + 0.5 && (
        <g>
          <Place id="terrace_blur" v={v} d={0.5} />
          <Layer v={v}>
            <WallMap t={t} id="w17" x={1210} y={460} v={wv}>
              <Track w={w} p={1} />
              <Spot t={t} lat={26.3} lon={73} name="JODHPUR" dx={0} dy={-50} s={36} z={0.95} />
              <Spot t={t} lat={0.3} lon={73.1} name="THE ISLAND" dx={0} dy={60} s={36} z={0.95} c="#2fae5c" />
              <Spot t={t} a={bend + 0.75} lat={25} lon={102.7} name="KUNMING" dx={-40} dy={-54} s={40} z={0.95} />
              {/* the pin comes out */}
              <g transform={`translate(${px + f * 60} ${py - (f > 0 ? 190 * f - 900 * f * f : 0)}) rotate(${f * 260})`}>
                <path d="M0 0V-44" stroke={INK} strokeWidth={6} />
                <circle cy={-58} r={22} fill={ROSE} stroke={INK} strokeWidth={5} />
                <circle cx={-7} cy={-65} r={6} fill="#fff" />
              </g>
            </WallMap>
            <Who t={t} id="kavpoint" x={345} y={1070} gh={820} mood={t > bend ? 'happy2' : 'calm'} lx={0.9} ly={-0.1} />
          </Layer>
          <Big t={t} a={bend + 0.35} b={fl} x={1250} y={930} s={92}>
            same bend, new start
          </Big>
        </g>
      )}
      <Iris id="i17" t={t} a={fl} x={1200} y={500} c="#ffffff" d={0.36}>
        <rect width={1920} height={1080} fill="#f4efe6" />
        <path d="M0 0H1920V96Q960 150 0 96Z" fill="#e2dac9" />
        <clipPath id="win17">
          <rect x={250} y={140} width={620} height={760} rx={260} />
          <rect x={1190} y={140} width={620} height={760} rx={260} />
          <rect x={-690} y={140} width={620} height={760} rx={260} />
        </clipPath>
        {[250, 1190, -690].map((x) => (
          <rect key={x} x={x - 44} y={96} width={708} height={848} rx={300} fill="#e9e2d3" stroke="#c9bfa8" strokeWidth={8} />
        ))}
        <g clipPath="url(#win17)">
          <Roll id="highway_blur" x={(t - fl) * -420} v={{cx: 960, cy: 540, z: 1.06}} d={1} />
          <Cloud t={t} x={2300 - (t - fl) * 1500} y={800} s={1.7} seed={4} n={12} />
          <path d="M170 800L620 640L700 660L510 860Z" fill="#fdfdfd" stroke="#9fb2c8" strokeWidth={6} strokeLinejoin="round" />
        </g>
        {[250, 1190, -690].map((x) => (
          <rect key={x} x={x} y={140} width={620} height={760} rx={260} fill="none" stroke="#b7ab92" strokeWidth={14} />
        ))}
        {/* the last turban has the window seat */}
        <g transform={`translate(${mix(1420, 1380, pr(t, fl, kun, lin))} ${640 + sn(t, 0.7) * 5})`}>
          <path d="M-330 -120Q-330 -240 -200 -240H200Q330 -240 330 -120V460H-330Z" fill="#3f6fb5" stroke={INK} strokeWidth={7} />
          <path d="M-150 -240Q-150 -330 -60 -330H60Q150 -330 150 -240" fill="#5a8bd0" stroke={INK} strokeWidth={7} />
          <path d="M-390 250H390V470H-390Z" fill="#345d9b" stroke={INK} strokeWidth={7} />
          <g transform="translate(0 250)">
            <Turban t={t} x={0} y={-10} s={1.75} n={3} />
            <path d="M-330 -60Q0 10 330 -60" stroke={INK} strokeWidth={50} fill="none" />
            <path d="M-330 -60Q0 10 330 -60" stroke="#8fa3c4" strokeWidth={38} fill="none" />
            <rect x={-52} y={-58} width={104} height={66} rx={12} fill="#e8edf5" stroke={INK} strokeWidth={6} />
            <rect x={-24} y={-40} width={48} height={30} rx={6} fill={ROSE} stroke={INK} strokeWidth={4} />
          </g>
        </g>
      </Iris>
      <Iris id="i17b" t={t} a={kun} x={400} y={600} c="#ffc2d6" d={0.38}>
        <Place id="lakeside" v={lv} d={1}>
          <Shimmer t={t} y0={600} y1={860} x0={500} x1={1400} n={30} c="#ffffff" o={0.6} />
          {t < planes ? (
            <g>
              <Who t={t} id="kavrun" x={kx} y={ky} gh={680} mood="happy2" flip />
              <Turban t={t} x={hx + 10} y={hy - 12} s={0.8} n={3} fly={0.5 * (1 - run)} tail={150} />
            </g>
          ) : (
            <g>
              <Who t={t} id="kavshock" x={640} y={1000} gh={680} mood={t > mal ? 'shock' : 'worry'} lx={0.9} ly={-0.2} sq={1 + 0.04 * Math.sin(Math.PI * cl((t - planes) / 0.3))} />
              <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
                <path d="M860 850V824H940V850" fill="none" strokeWidth={12} />
                <rect x={776} y={850} width={248} height={156} rx={20} fill="#2fa39a" />
                <path d="M826 850V1006M974 850V1006" stroke="#ffd95e" strokeWidth={16} />
              </g>
              <Turban t={t} x={900} y={838} s={0.9} n={3} />
            </g>
          )}
        </Place>
        <Big t={t} a={kun + 0.3} b={learn} x={1420} y={200} s={110}>
          Kunming
        </Big>
        {t > learn && (
          <g transform={`translate(0 ${mix(-760, 0, pr(t, learn, learn + 0.5, back))})`}>
            <path d="M1140 -400V130M1640 -400V130" stroke="#5a6f95" strokeWidth={14} />
            <rect x={930} y={120} width={920} height={430} rx={26} fill="#3a4f80" stroke="#14213f" strokeWidth={6} />
            <Txt x={1390} y={196} s={52} c="#ffffff">
              DEPARTURES
            </Txt>
            <rect x={952} y={222} width={876} height={306} rx={14} fill="#1b2a4c" />
            <Flap t={t} a={learn + 0.35} x={1000} y={280} text="JODHPUR    09:30" n={17} w={49} c="#ffffff" />
            <Flap t={t} a={planes} x={1000} y={375} text="BEIJING    11:15" n={17} w={49} c="#ffffff" />
            <Flap t={t} a={mal} x={1000} y={470} text="MALDIVES   14:05" n={17} w={49} />
          </g>
        )}
      </Iris>
    </g>
  );
};

/* 18  The wind stays low, and bends exactly as badly as before. "Straight there," he says. Nobody argues. */
const S18: React.FC<T> = ({t}) => {
  const low = wd(18, 'low,') - 0.1,
    bend = wd(18, 'bends') - 0.3,
    ex = wd(18, 'exactly') - 0.1,
    st = wd(18, '"Straight') - 0.1,
    nob = wd(18, 'Nobody') - 0.15,
    arg = wd(18, 'argues.');
  const go = L(18) + 0.15,
    f = Math.max(0, t - go),
    v = fly(t, [[L(18) - 0.4, 760, 600, 1.16], [low, 900, 640, 1.2], [bend + 0.4, 1060, 660, 1.3]]),
    [hx, hy] = hand('kavsend', 480, 1000, 690, 820, 130);
  const tx = hx + f * 420,
    ty = mix(hy, 690, pr(t, go, go + 0.8, eio)) + sn(t, 0.8) * 8;
  const p = kf(t, [[bend, 0.02], [st + 0.4, 0.9]], (k) => k),
    q = along(THREE, p),
    mv = over(t, [[bend, 14, 80, 1.22], [st + 0.5, 11, 73, 1.3]]);
  const nod = (d: number) => 3.2 * Math.sin(Math.PI * cl((t - arg - d) / 0.45)),
    sp = pr(t, nob, nob + 0.35, eo);
  return (
    <g>
      <Paint />
      {t < bend + 0.5 && (
        <Place id="lakeside" v={v} d={1}>
          <Shimmer t={t} y0={600} y1={860} x0={500} x1={1400} n={30} c="#ffffff" o={0.6} />
          <Wind t={t} x={kf(t, [[go - 0.5, -420], [go, -230], [go + 0.95, tx - 190]], lin)} y={kf(t, [[go, 740], [go + 0.95, ty + 20]])} s={1.05} arms="pushing" mood="proud" lx={0.7} tail={178} />
          <Who t={t} id="kavsend" x={480} y={1000} gh={690} mood="calm" ly={-0.2} a={f > 0 ? 4 : -4} />
          {/* turban two, still up there, still going round */}
          <Turban t={t} x={1500 - (t - L(18)) * 210} y={350 + sn(t, 1.5) * 8} s={0.36} n={2} fly={0.9} tail={10} />
          <Gusts t={t} n={8} v={800} o={0.8} y0={600} y1={900} />
          <Turban t={t} x={tx + 10} y={ty + 40} s={0.88} n={3} fly={0.7} tail={20} />
        </Place>
      )}
      <Iris id="i18" t={t} a={bend} x={1200} y={640} c={PINK} d={0.38}>
        <Chart t={t} v={mv}>
          <Isobars t={t} a={-9} at={mv.lon + 32} z={1.1} />
          <Track w={ONE} p={1} c="#7d6a8e" dash width={9} />
          <Track w={THREE} p={p} days />
          <Spot t={t} lat={26.3} lon={73} name="JODHPUR" dx={0} dy={-46} s={36} z={mv.z} />
          <Spot t={t} lat={0.3} lon={73.1} name="THE ISLAND" dx={0} dy={52} s={36} z={mv.z} c="#2fae5c" />
          <Spot t={t} lat={25} lon={102.7} name="KUNMING" dx={0} dy={-46} s={36} z={mv.z} />
          <MapWind t={t} q={q} n={3} s={0.52} />
        </Chart>
        <Big t={t} a={ex} x={1470} y={935} s={74}>
          the same shape
        </Big>
      </Iris>
      <Iris id="i18b" t={t} a={st - 0.12} x={960} y={500} c={GOLD} d={0.32}>
        <Salute t={t} a={st + 0.05} where="cloudtower" id="s18" sky={420} mood="proud" />
      </Iris>
      {t > nob && (
        <g>
          <clipPath id="h18a">
            <rect x={mix(-960, 0, sp)} y={0} width={954} height={1080} />
          </clipPath>
          <clipPath id="h18b">
            <rect x={mix(1920, 966, sp)} y={0} width={960} height={1080} />
          </clipPath>
          <rect x={mix(-960, 0, sp)} width={960} height={1080} fill="#fff" />
          <rect x={mix(1920, 960, sp)} width={960} height={1080} fill="#fff" />
          <g clipPath="url(#h18a)">
            <g transform={`translate(${mix(-960, 0, sp) - 420} 0)`}>
              <Place id="lakeside" v={{cx: 960, cy: 560, z: 1.12 + (t - nob) * 0.02}} d={1}>
                <Who t={t} id="kavhips" x={960} y={1010} gh={760} mood="sly" lx={0.5} a={nod(0)} />
              </Place>
            </g>
          </g>
          <g clipPath="url(#h18b)">
            <g transform={`translate(${mix(960, 0, sp) + 520} 0)`}>
              <Place id="island" v={{cx: 960, cy: 560, z: 1.12 + (t - nob) * 0.02}} d={1}>
                <Who t={t} id="groomproud" x={920} y={1010} gh={760} mood="calm" lx={-0.5} a={nod(0.25)} />
              </Place>
            </g>
          </g>
        </g>
      )}
    </g>
  );
};

/* 19  Another wind brings the bride's flowers from Australia ... both find the island. */
const South: React.FC<{t: number; q: {x: number; y: number; dir: number}; s?: number; mood?: any; len?: number}> = ({t, q, s = 0.5, mood = 'proud', len = 300}) => {
  const g = (q.dir * Math.PI) / 180;
  return (
    <g>
      <Wind t={t} x={q.x} y={q.y} s={s} head={q.dir} mood={mood} len={len} south lx={Math.cos(g) * 0.8} ly={Math.sin(g) * 0.5} />
      <Bouquet t={t} x={q.x + Math.cos(g) * 235 * s} y={q.y + Math.sin(g) * 200 * s - 20 * s} s={s * 1.5} a={-16} />
    </g>
  );
};
const S19: React.FC<T> = ({t}) => {
  const br = wd(19, 'brings') - 0.2,
    aus = wd(19, 'Australia.') - 0.1,
    so = wd(19, 'South') - 0.1,
    left = wd(19, 'left.') - 0.15,
    both = wd(19, 'So') - 0.1,
    east = wd(19, 'east,') - 0.15,
    morn = wd(19, 'wedding') - 0.15,
    find = wd(19, 'find') - 0.35,
    catchT = wd(19, 'island.', 1) + 0.05;
  const p = kf(t, [[br, 0.01], [aus, 0.1], [so, 0.2], [both + 0.4, 0.62]], (k) => k),
    q = along(FLOWERS, p),
    mv = over(t, [[L(19) - 0.4, -27, 122, 1.35], [aus, -26, 118, 1.45], [so + 0.4, -22, 108, 1.4], [both + 0.4, -18, 99, 1.45]]);
  const g = (q.dir - 90) / D;
  const p2 = pr(t, both, morn + 0.4, lin),
    a = along(THREE, 0.12 + 0.72 * p2),
    b = along(FLOWERS, 0.3 + 0.58 * p2),
    wv = over(t, [[both, -3, 93, 0.98], [morn + 0.5, -1, 87, 1.12]]);
  const cv = fly(t, [[morn, 960, 520, 1.04], [find + 0.4, 960, 500, 1.14]]);
  const iv = fly(t, [[find, 860, 520, 1.12], [LE(19) + 1, 860, 540, 1.2]]),
    c = pr(t, find + 0.05, catchT, lin),
    Gx = 1270,
    Bx = 480,
    [gx, gy] = hand('groomreach', Gx, 1000, 700, 40, 250),
    [bx, by] = hand('bride', Bx, 1000, 640, 750, -10);
  const near = pr(t, morn, morn + 0.6, eo);
  return (
    <g>
      <Paint />
      <Chart t={t} v={mv}>
        <Track w={FLOWERS} p={p} c={CORAL} />
        <Spot t={t} a={aus} lat={-31.6} lon={121.5} name="AUSTRALIA" dx={190} dy={-20} s={40} z={mv.z} c={CORAL} />
        {t > left && <Shaft x={q.x + Math.cos(g) * 74} y={q.y + Math.sin(g) * 74} dir={q.dir - 90} len={150 * popIn(t, left)} w={24} />}
        <South t={t} q={q} s={0.66} len={270} mood={t > left ? 'joy' : 'proud'} />
      </Chart>
      <Big t={t} a={left} b={both} x={400} y={730} s={116}>
        his left
      </Big>
      <Iris id="i19" t={t} a={both} x={700} y={300} c="#ffd0c4" d={0.42}>
        <Chart t={t} v={wv}>
          <Track w={THREE} p={0.12 + 0.72 * p2} />
          <Track w={FLOWERS} p={0.3 + 0.58 * p2} c={CORAL} />
          <Spot t={t} lat={0.3} lon={73.1} name="THE ISLAND" dx={-110} dy={-40} s={40} z={wv.z} c="#2fae5c" />
          <MapWind t={t} q={a} n={3} s={0.6} />
          <South t={t} q={b} s={0.6} />
        </Chart>
        {t > east && (
          <g>
            <Shaft x={1800} y={560} dir={180} len={420 * popIn(t, east)} w={56} c="#ffb52e" />
            <Big t={t} a={east} x={1520} y={450} s={84} c="#b36a00">
              from the east
            </Big>
          </g>
        )}
      </Iris>
      <Iris id="i19b" t={t} a={morn} x={960} y={540} c="#ffffff" d={0.4}>
        <Place id="cloudtower" v={cv} d={0.9} />
        <Layer v={cv}>
          <Wind t={t} x={mix(100, 600, near)} y={470} s={1.7} arms="hold" mood="proud" lx={0.9} tail={170} />
          <Turban t={t} x={mix(100, 600, near)} y={722} s={1.05} n={3} fly={0.3} tail={110} />
          <Wind t={t} x={mix(1820, 1320, near)} y={470} s={1.7} arms="hold" mood="proud" lx={-0.9} tail={10} south seed={5} />
          <Bouquet t={t} x={mix(1820, 1320, near)} y={690} s={1.5} />
        </Layer>
        <Gusts t={t} n={8} v={500} o={0.7} />
      </Iris>
      <Iris id="i19c" t={t} a={find} x={860} y={300} c={GOLD} d={0.34}>
        <Place id="island" v={iv} d={1}>
          <Shimmer t={t} y0={690} y1={810} x0={420} x1={1100} n={34} c="#ffffff" o={0.7} />
          <Who t={t} id="groomreach" x={Gx} y={1000} gh={700} mood="happy2" lx={-0.9} ly={-0.5} sq={1 + 0.03 * Math.sin(Math.PI * cl((t - catchT) / 0.3))} />
          <Who t={t} id="bride" x={Bx} y={1000} gh={640} mood="happy2" ly={-0.6} sq={1 + 0.03 * Math.sin(Math.PI * cl((t - catchT) / 0.3))} />
          <Turban t={t} x={gx + (1 - c) * 520} y={gy - (1 - c) * 520} s={0.8} n={3} fly={1 - c} tail={mix(80, -30, 1 - c)} a={(1 - c) * 30} />
          <Bouquet t={t} x={bx - (1 - c) * 420} y={by - 40 - (1 - c) * 480} s={0.95} a={(1 - c) * -200} />
          <Sparks t={t} n={t > catchT ? 8 : 0} x={bx - 100} y={gy - 200} w={460} h={240} r={34} />
        </Place>
        <Confetti t={t} a={catchT} x={880} y={360} n={60} v={1200} life={2.4} />
      </Iris>
    </g>
  );
};

/* 20  One perfect photograph. But two winds in one place have only one way out: up ... */
const Umbrella: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.2) * 6}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 -110V130Q0 164 -30 164Q-56 164 -56 136" fill="none" strokeWidth={12} />
    <path d="M-190 0Q-170 -150 0 -160Q170 -150 190 0Q158 -34 126 0Q94 -34 62 0Q30 -34 0 0Q-30 -34 -62 0Q-94 -34 -126 0Q-158 -34 -190 0Z" fill="#ffd23a" />
    <path d="M-62 0Q-52 -120 0 -160Q52 -120 62 0Q30 -34 0 0Q-30 -34 -62 0Z" fill={ROSE} />
    <path d="M0 -160V-184" strokeWidth={9} />
  </g>
);
/** the wedding party on the island, always in the same places */
const Party: React.FC<{t: number; mood?: any; hat?: boolean; f?: number}> = ({t, mood = 'happy2', hat = true, f = 0}) => (
  <g>
    <Who t={t} id="bride" x={590} y={1000} gh={640} mood={mood} ly={-0.3} a={f} />
    <Bouquet t={t} x={hand('bride', 590, 1000, 640, 750, -10)[0]} y={hand('bride', 590, 1000, 640, 750, -10)[1] - 36} s={0.95} />
    <Who t={t} id="groomproud" x={1010} y={1000} gh={690} mood={mood} hat={hat ? 3 : undefined} a={-f} />
  </g>
);
const S20: React.FC<T> = ({t}) => {
  const ph = wd(20, 'photograph.') - 0.1,
    two = wd(20, 'two') - 0.15,
    only = wd(20, 'only') - 0.1,
    up = wd(20, 'up.') - 0.1,
    warm = wd(20, 'Warm') - 0.15,
    cl0 = wd(20, 'clouds') - 0.15,
    rain = wd(20, 'rains') - 0.4,
    all = wd(20, 'everybody.') - 0.1;
  const v = fly(t, [[L(20) - 0.4, 860, 560, 1.16], [ph, 830, 560, 1.2]]),
    fr = pr(t, ph, ph + 0.35, back),
    fl = Math.max(0, 1 - Math.abs(t - ph) / 0.22);
  const tv = fly(t, [[two, 960, 560, 1.08], [up, 960, 520, 1.16], [warm + 0.4, 960, 260, 1.2]]),
    push = pr(t, two, two + 0.55, eo),
    sq = pr(t, two + 0.45, two + 0.8, back),
    rise = pr(t, up, warm + 0.35, ei),
    wob = Math.sin(t * 34) * 5 * sq * (1 - cl(rise * 4));
  const climb = t - warm,
    cv = fly(t, [[warm, 960, 760, 1.7], [rain + 0.4, 960, 320, 1.7]]),
    grow = pr(t, cl0, rain + 0.4, eo);
  const rv = fly(t, [[rain, 900, 520, 1.12], [LE(20) + 1, 900, 500, 1.2]]),
    um = Math.max(0, t - all - 0.1);
  return (
    <g>
      <Paint />
      {t < two + 0.45 && (
        <g>
          <Place id="island_lit" v={v} d={1}>
            <Party t={t < ph ? t : ph} mood="laugh" />
          </Place>
          {fr > 0 && (
            <g>
              <path d={`M0 0H1920V1080H0ZM${90 * fr} ${70 * fr}V${1080 - 150 * fr}H${1920 - 90 * fr}V${70 * fr}Z`} fill="#fffdf6" fillRule="evenodd" />
              <g opacity={cl((t - ph - 0.25) * 6)}>
                <Txt x={960} y={1034} s={64} c={ROSE}>
                  perfect
                </Txt>
              </g>
            </g>
          )}
          {t < ph && <Finder t={t} a={-9} b={-9} />}
          <rect width={1920} height={1080} fill="#fff" opacity={fl} />
        </g>
      )}
      <Iris id="i20" t={t} a={two} x={960} y={540} c="#c9f3ee" d={0.38}>
        <Place id="cloudtower" v={tv} d={1} />
        <Layer v={tv}>
          <g transform={`translate(0 ${-rise * 1100})`}>
            {/* chin to chin in one narrow place, and then round each other, up */}
            {(() => {
              const an = rise * 9,
                dx = mix(1000, 196 - 30 * sq, push) * (rise > 0 ? Math.cos(an) : 1),
                front = Math.sin(an) >= 0;
              const n = <Wind key="n" t={t} x={960 - dx + wob} y={640} s={1.75} arms={rise > 0.02 ? 'open' : 'fists'} mood={rise > 0.02 ? 'shock' : t > only ? 'shock' : 'sour'} lx={rise > 0 ? 0 : 0.9} ly={t > only ? -0.45 : 0} tail={mix(172, 92, cl(rise * 5))} stretch={1 - 0.14 * sq * (1 - cl(rise * 5)) + 0.0} />,
                s = <Wind key="s" t={t} x={960 + dx + wob} y={640} s={1.75} arms={rise > 0.02 ? 'open' : 'fists'} mood={rise > 0.02 ? 'joy' : t > only ? 'shock' : 'sour'} lx={rise > 0 ? 0 : -0.9} ly={t > only ? -0.45 : 0} tail={mix(8, 88, cl(rise * 5))} south seed={4} stretch={1 - 0.14 * sq * (1 - cl(rise * 5))} />;
              return front ? [n, s] : [s, n];
            })()}
          </g>
          {t > up - 0.1 && <Shaft x={960} y={1010} dir={270} len={560 * popIn(t, up)} w={70} c="#ffb52e" />}
        </Layer>
        <Big t={t} a={up} b={warm + 0.3} x={1660} y={300} s={190} c="#b36a00">
          UP
        </Big>
      </Iris>
      <Iris id="i20b" t={t} a={warm} x={960} y={900} c="#ffffff" d={0.4}>
        <Place id="cloudtower" v={cv} d={0.8} />
        <Layer v={{cx: 960, cy: 540, z: 1}}>
          {/* warm air: soft rising ribbons, then cloud on cloud */}
          {[...Array(12)].map((_, i) => {
            const u = (climb * 0.55 + rnd(i * 7)) % 1,
              x = 640 + rnd(i * 3) * 640;
            return <path key={i} d={`M${x} ${1200 - u * 1500}q-34 -60 0 -120t0 -120`} fill="none" stroke={i % 2 ? '#ffd28a' : '#ffb3a0'} strokeWidth={20} strokeLinecap="round" opacity={0.75 * Math.sin(Math.PI * u) * (1 - 0.7 * grow)} />;
          })}
          {[[960, 330, 1.7, 5], [1230, 520, 1.8, 4], [700, 560, 1.7, 3], [960, 800, 2.5, 2], [1400, 880, 2.1, 1], [520, 900, 2.0, 0]].map(([x, y, s, i]) => {
            const g = popIn(t, cl0 - 0.1 + i * 0.16, 0.6);
            return g > 0.01 ? <Cloud key={i} t={t} x={x} y={y + 190} s={s * g} seed={i * 3} n={12} /> : null;
          })}
          <g transform={`translate(0 ${-sn(t, 1.6) * 10})`}>
            <Wind t={t} x={760} y={470 - climb * 26} s={1.1} arms="open" mood="shock" tail={96} />
            <Wind t={t} x={1160} y={420 - climb * 26} s={1.1} arms="open" mood="joy" tail={84} south seed={4} />
          </g>
        </Layer>
        <Point t={t} a={cl0 - 0.35} x={1330} y={700} dx={150} dy={-40} s={54} c="#fff4d0">
          ITCZ
        </Point>
      </Iris>
      <Iris id="i20c" t={t} a={rain} x={960} y={300} c="#e6f5ff" d={0.38}>
        <Place id="island_lit" v={rv} d={1}>
          <Rays x={1250} y={60} n={16} c="#fffbe0" o={0.5} a={t * 6} />
          <Party t={t} mood="laugh" f={sn(t, 0.8) * 2} />
        </Place>
        <Cloud t={t} x={330} y={20} s={2.3} seed={1} n={13} />
        <Cloud t={t} x={1600} y={0} s={2.2} seed={7} n={13} />
        <g opacity={0.95}>
          <Rain t={t} n={110} x0={-100} x1={2000} y0={-60} y1={1120} o={0.9} />
          {[...Array(80)].map((_, i) => {
            const u = (t * (1.5 + rnd(i) * 0.5) + rnd(i * 5)) % 1,
              x = rnd(i * 11) * 2000 - 40;
            return <path key={i} d={`M${x - u * 60} ${-60 + u * 1200}l-9 52`} stroke={i % 2 ? '#ffffff' : '#63b7f4'} strokeWidth={8} strokeLinecap="round" />;
          })}
        </g>
        <Umbrella t={t} x={1530 - um * 60} y={640 - um * um * 420 + (um > 0 ? 0 : 0)} s={1.15 * popIn(t, rain + 0.35)} a={um > 0 ? 14 : 0} />
      </Iris>
    </g>
  );
};

/* 21  The turban goes up too ... It was the world that turned. */
const S21: React.FC<T> = ({t}) => {
  const off = wd(21, 'goes') - 0.1,
    up = wd(21, 'up') + 0.1,
    drift = wd(21, 'drifts') - 0.25,
    bend = wd(21, 'bends') - 0.1,
    sink = wd(21, 'sinks') - 0.1,
    deg = wd(21, 'thirty') - 0.1,
    yak = wd(21, 'yak') - 0.95,
    land = wd(21, 'yak') + 0.1,
    won = wd(21, 'wonderful.') - 0.2,
    still = wd(21, 'still') - 0.3,
    st = wd(21, 'straight.') - 0.05,
    it = wd(21, 'It', 2) - 0.1,
    rec = LE(21) + 1;
  const iv = fly(t, [[L(21) - 0.4, 900, 500, 1.2], [off, 910, 500, 1.2], [up + 0.3, 960, 440, 1.2]]);
  const f = Math.max(0, t - off),
    party = {x: 1010, y: 1000, gh: 690};
  const [hx, hy] = hand('groomproud', party.x, party.y, party.gh, 303, 70);
  // the way home: up the map, bent to the right, once round the Earth, down in Nepal
  const way = React.useMemo(
    () =>
      [...Array(121)].map((_, i) => {
        const u = i / 120,
          lat = u < 0.8 ? 30.5 * Math.sin((Math.PI / 2) * Math.min(1, u / 0.3)) : mix(30.5, 28.2, (u - 0.8) / 0.2),
          k = cl(u / 0.3);
        return [lat, 73 + 371.5 * (u < 0.3 ? 0.13 * k * k * k : 0.13 + (0.87 * (u - 0.3)) / 0.7)] as [number, number];
      }),
    [],
  );
  const g = kf(t, [[drift, 0], [bend + 0.1, 0.27], [sink, 0.86], [sink + 0.5, 1]], (k) => k * k * (3 - 2 * k) * 0.4 + k * 0.6),
    gi = g * 120,
    i0 = Math.min(119, Math.floor(gi)),
    la = mix(way[i0][0], way[i0 + 1][0], gi - i0),
    lo = mix(way[i0][1], way[i0 + 1][1], gi - i0),
    r = kf(t, [[drift, 760], [bend + 0.6, 500], [sink, 500], [yak, 900]]),
    lat0 = kf(t, [[drift, 12], [sink, 18], [yak, 26]]),
    lon0 = lo - kf(t, [[drift, 0], [bend + 0.6, 24], [sink, 20], [yak - 0.2, 0]]);
  const at = orb(la, lo, lat0, lon0),
    done = [...way.slice(0, i0 + 1), [la, lo] as [number, number]],
    down = pr(t, sink, sink + 0.55, eio);
  const mv = fly(t, [[yak, 1000, 520, 1.08], [land, 980, 560, 1.16], [won, 960, 560, 1.36], [still + 0.4, 960, 560, 1.44]]),
    fall = pr(t, yak, land, lin),
    boing = Math.sin(Math.PI * cl((t - land) / 0.3));
  const er = kf(t, [[it, 640], [it + 1.2, 370], [rec, 350]]),
    e0 = 80 - (t - it) * 24;
  const rider = (lon: number, lat: number) => orb(lat, lon, 10, e0);
  return (
    <g>
      <Paint />
      {t < drift + 0.5 && (
        <g>
          <Place id="island" v={iv} d={1}>
            <Who t={t} id="groomproud" {...party} mood={f > 0.1 ? 'shock' : 'laugh'} lx={0} ly={f > 0.1 ? -0.9 : 0} />
            <Who t={t} id="bride" x={590} y={1000} gh={640} mood="laugh" ly={-0.6} />
            <Bouquet t={t} x={hand('bride', 590, 1000, 640, 750, -10)[0]} y={hand('bride', 590, 1000, 640, 750, -10)[1] - 36} s={0.95} />
            <Turban t={t} x={hx + f * f * 24} y={hy - f * f * 360} s={((0.86 * 690) / 1267) * (1 + 0.8 * cl(f))} n={3} fly={cl(f)} tail={cl(f) * 40 + 70} a={sn(t, 0.9) * 10 * cl(f)} />
          </Place>
          <Rain t={t} n={50} x0={-100} x1={2000} y0={-60} y1={1120} o={0.6 * (1 - cl(f))} />
          {t > off &&
            [...Array(9)].map((_, i) => {
              const u = (f * 0.9 + rnd(i * 7)) % 1;
              return <path key={i} d={`M${760 + rnd(i * 3) * 620} ${1150 - u * 1300}q-30 -50 0 -100t0 -100`} fill="none" stroke="#ffffff" strokeWidth={13} strokeLinecap="round" opacity={0.8 * Math.sin(Math.PI * u)} />;
            })}
        </g>
      )}
      <Iris id="i21" t={t} a={drift} x={1000} y={260} c="#ffffff" d={0.42}>
        <Space t={t} />
        <Globe id="g21" t={t} x={960} y={560} r={r} lat0={lat0} lon0={lon0} grid={[30]}>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={orbLine(done, r, lat0, lon0, 1.03)} stroke="#fff" strokeWidth={24} />
            <path d={orbLine(done, r, lat0, lon0, 1.03)} stroke={ROSE} strokeWidth={12} />
          </g>
          {t > sink && (
            <g transform={`translate(${orb(28.2, 84.5, lat0, lon0)[0] * r} ${orb(28.2, 84.5, lat0, lon0)[1] * r}) scale(${popIn(t, sink + 0.2)})`}>
              <circle r={18} fill="#2fae5c" stroke="#fff" strokeWidth={7} />
              <g transform="translate(0 76)">
                <rect x={-110} y={-34} width={220} height={68} rx={16} fill={CARD} stroke={NAVY} strokeWidth={5} />
                <Txt x={0} y={16} s={44} c={NAVY}>
                  NEPAL
                </Txt>
              </g>
            </g>
          )}
          <Turban t={t} x={at[0] * r * 1.03} y={at[1] * r * 1.03 - mix(30, 10, down)} s={mix(0.95, 0.75, down)} n={3} fly={1 - down} tail={176} a={sn(t, 1.1) * 7} />
        </Globe>
        <Big t={t} a={bend + 0.1} b={deg} x={1590} y={250} s={104}>
          his right
        </Big>
        <Big t={t} a={deg} x={420} y={300} s={110}>
          30° north
        </Big>
      </Iris>
      <Iris id="i21b" t={t} a={yak} x={1000} y={300} c="#d8f2b8" d={0.4}>
        <Place id="mountains" v={mv} d={1}>
          <Yak t={t} x={960} y={985} s={1.35 * (1 - 0.03 * boing)} up={1} hat={t > land ? 3 : undefined} lift={t > won ? 0.6 + 0.4 * sn(t, 1.1) : 0.25} look={t > won ? 0 : 0.2} />
          {t <= land && <Turban t={t} x={960 + sn(t, 1.1) * 60 * (1 - fall)} y={mix(-60, 985 - 1.35 * 420, fall)} s={1.25} n={3} fly={0.8 * (1 - fall)} tail={100} a={sn(t, 1.1) * 12 * (1 - fall)} />}
          {t > land && <Sparks t={t} n={7} x={700} y={260} w={520} h={260} r={36} />}
        </Place>
        <Gusts t={t} n={5} v={t > won ? 500 : 200} o={0.6} />
      </Iris>
      <Iris id="i21c" t={t} a={still} x={960} y={500} c={GOLD} d={0.36}>
        <Salute t={t} a={st - 0.55} where="mountains" id="s21" sky={400} mood="proud" />
      </Iris>
      <Iris id="i21d" t={t} a={it} x={960} y={540} c="#ffffff" d={0.42}>
        <Space t={t} />
        <Globe id="g21d" t={t} x={960} y={560} r={er} lat0={10} lon0={e0} />
        <g transform="translate(960 560)">
          {([[38, 0, 'g'], [84.5, 28, 'y'], [-40, 25, 't'], [-120, 20, 'y2']] as [number, number, string][]).map(([lon, lat, k]) => {
            const [x, y, z] = rider(lon, lat);
            if (z < 0.02 || k === 'y2') return null;
            const m = cl(z * 5),
              s = er / 500;
            return (
              <g key={k} transform={`translate(${x * er} ${y * er}) rotate(${x * 38}) scale(${m * s})`}>
                {k === 'g' && <Giraffe t={t} id="e21" x={0} y={10} s={0.42} neck={560} hat={1} mood="joy" />}
                {k === 'y' && <Yak t={t} x={0} y={10} s={0.5} hat={3} up={1} lift={0.4} />}
                {k === 't' && <Turban t={t} x={0} y={-50} s={0.9} n={2} fly={1} tail={10} />}
              </g>
            );
          })}
          {/* the way it turns: to the east */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={cl((t - it - 0.5) * 3)}>
            <path d={`M${-er * 0.6} ${er * 1.12}Q0 ${er * 1.36} ${er * 0.6} ${er * 1.12}M${er * 0.5} ${er * 1.02}L${er * 0.62} ${er * 1.115}L${er * 0.54} ${er * 1.25}`} stroke="#fff" strokeWidth={34} />
            <path d={`M${-er * 0.6} ${er * 1.12}Q0 ${er * 1.36} ${er * 0.6} ${er * 1.12}M${er * 0.5} ${er * 1.02}L${er * 0.62} ${er * 1.115}L${er * 0.54} ${er * 1.25}`} stroke={ROSE} strokeWidth={16} />
          </g>
        </g>
        <Wind t={t} x={mix(-300, 330, pr(t, it + 0.5, it + 1.1, back))} y={400} s={1.25} arms="hips" mood="sly" lx={0.8} tail={150} />
      </Iris>
      <Recap
        t={t}
        a={rec}
        rows={[
          'High to low pressure = pressure gradient',
          'Coriolis effect: right in north, left in south',
          'High up, along isobars = geostrophic wind',
          'Near the ground: friction, so across isobars',
          'Pressure belts + the bend = trade winds',
        ]}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#c9f3ee', 960, 540]},
  {C: S2, k: 'zoom'},
  {C: S3, from: ['#ffffff', 960, 400]},
  {C: S4, k: 'dis'},
  {C: S5, k: 'zoom'},
  {C: S6, from: ['#ffc2d6', 960, 560]},
  {C: S7, k: 'zoom'},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#ffffff', 960, 300]},
  {C: S10, from: ['#ffd95e', 700, 600]},
  {C: S11, k: 'cut'},
  {C: S12, k: 'zoom'},
  {C: S13, from: ['#ffd98a', 960, 640]},
  {C: S14, from: ['#ffc2d6', 760, 560]},
  {C: S15, from: ['#bfe6ff', 960, 460]},
  {C: S16, k: 'cut'},
  {C: S17, from: ['#ffd95e', 1250, 460]},
  {C: S18, from: ['#ffc2d6', 760, 600]},
  {C: S19, from: ['#ffd0c4', 1200, 600]},
  {C: S20, k: 'cut'},
  {C: S21, k: 'dis'},
];
