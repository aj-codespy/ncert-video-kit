// "What Is All This Food For?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Cross, Glow, L, LE, Lit, Motes, Pic, Place, Poof, Pop, Rays, Recap, Sparks, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {at, Bare, BARK, Behind, Bone, BrickArt, BroomArt, BulbArt, Cloche, Cloth, COUNTER, CREAM, Dish, drop, Dust, Food, Germ, Hand, Hang, Hat, Helper, HUE, Icon, Iris, Kid, Leaf, Lens, lin, Mug, Napkin, NAVY, OpenGhee, Paint, Plate, Plaster, Plug, popIn, RiceHill, Robot, ScrewArt, Sign, splat, spot, SPOT, TABLETOP, Teeth, toss, Twinkle, Wall, type Feel, type Fill, type FoodId, type HelperId} from './cast';

type T = {t: number};
const hop = (t: number, a: number, h = 60, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI) * h);
const GOLD = '#ffd34d';

/* the close-up table: a checked cloth in front of the soft kitchen */
const Table: React.FC<{t: number; v: View; y?: number; behind?: React.ReactNode; id: string; children?: any}> = ({t, v, y = 640, behind, id, children}) => (
  <g>
    <Place id="kitchen_blur" v={{...v, cy: v.cy - 150}} d={0.35} />
    <Motes t={t} n={22} c="#fff" o={0.6} r={4} />
    <g transform={`translate(960 540) rotate(${v.r || 0}) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
      <Behind id={'bh' + id} y={y}>
        {behind}
      </Behind>
      <Cloth y={y} />
      {children}
    </g>
  </g>
);
/* a jar that always stands in the same corner of the kitchen */
const CookieJar: React.FC = () => (
  <g transform="translate(206 752) scale(1.3)" stroke={BARK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-40 -84Q-50 -70 -48 -40V-12Q-46 0 -30 0H30Q46 0 48 -12V-40Q50 -70 40 -84Z" fill="#fff5dc" />
    <rect x={-44} y={-102} width={88} height={20} rx={9} fill="url(#cBlue)" />
    <circle cy={-108} r={9} fill="url(#cBrass)" />
    <path d="M0 -26C-26 -44 -16 -62 -7 -62Q-1 -62 0 -55Q1 -62 7 -62C16 -62 26 -44 0 -26Z" fill="#ee5f4c" strokeWidth={3} />
  </g>
);

/* 0  A robot has the same dinner every day ... What is all this food for? */
const RING: FoodId[] = ['rice', 'orange', 'fish', 'spinach', 'milk', 'potato', 'bean', 'carrot', 'egg', 'dal', 'banana', 'tomato'];
const Carousel: React.FC<{t: number; id: string; charge: number; robot: React.ReactNode; feel?: Feel}> = ({t, id, charge, robot, feel}) => {
  const a = RING.map((f, i) => {
    const g = (t - 9) * 0.95 + (i / RING.length) * Math.PI * 2;
    return {f, i, x: 960 + Math.cos(g) * 700, y: 560 + Math.sin(g) * 210 + sn(t, 1.9, i * 0.23) * 22, d: Math.sin(g)};
  });
  const show = (front: boolean) =>
    a
      .filter((q) => q.d > 0 === front)
      .sort((p, q) => p.d - q.d)
      .map((q) => (
        <g key={q.f}>
          {charge > 0 && <Glow x={q.x} y={q.y - 50 * (1.25 + q.d * 0.5)} r={170 * (1.2 + q.d * 0.4)} c={GOLD} o={charge} />}
          <g transform={`rotate(${sn(t, 2.3, q.i * 0.31) * 9} ${q.x} ${q.y - 60})`}>
            <Bare t={t} id={q.f} x={q.x} y={q.y} s={1.35 + q.d * 0.5} sh={false} seed={q.i} feel={feel || (q.i % 3 ? 'smile' : 'joy')} lx={-Math.cos((t - 9) * 0.95 + (q.i / 12) * 6.28)} />
          </g>
          {charge > 0.5 && <path d="M8 -46L-14 4H2L-8 44L20 -10H4L16 -46Z" transform={`translate(${q.x + 74 * (1.2 + q.d * 0.4)} ${q.y - 120}) scale(${0.9 + q.d * 0.3 + 0.1 * sn(t, 0.4, q.i * 0.2)})`} fill={GOLD} stroke={BARK} strokeWidth={5} strokeLinejoin="round" />}
        </g>
      ));
  return (
    <g>
      {show(false)}
      {robot}
      {show(true)}
    </g>
  );
};
const S0: React.FC<T> = ({t}) => {
  const lids = [wd(0, 'same'), wd(0, 'dinner'), wd(0, 'every'), wd(0, 'day')],
    zap = wd(0, 'electricity'),
    kit = wd(0, 'So') - 0.1,
    close = wd(0, 'kitchen'),
    q = wd(0, 'question'),
    all = wd(0, 'What') - 0.12;
  const v1 = knock(fly(t, [[0, 950, 564, 1.05], [1.6, 950, 555, 1.03], [3.3, 980, 566, 1.06], [zap, 980, 545, 1.0], [kit + 0.4, 980, 540, 1.06]]), t, zap, 10);
  const v2 = fly(t, [[kit, 560, 640, 1.35], [close - 0.1, 900, 620, 1.12], [close + 0.3, 900, 760, 1.5], [all + 0.3, 990, 740, 1.58]]);
  const v3 = fly(t, [[all, 960, 520, 1.3], [all + 0.8, 960, 540, 1.02], [LE(0) + 0.5, 960, 480, 1.14]]);
  const look = kf(t, lids.map((a, i) => [a + 0.1, -0.9 + i * 0.6] as [number, number]));
  const rx = mix(-120, 640, pr(t, kit, close - 0.1, (x) => x)),
    near = t > close;
  const press = [close + 0.55, close + 0.95, q + 0.1].reduce((s, a) => s + hop(t, a, 1, 0.26), 0);
  const B0: [FoodId, number, number][] = [['tomato', 250, 1.3], ['carrot', 420, 1.35], ['milk', 1290, 1.35], ['orange', 1450, 1.4], ['spinach', 1630, 1.3]];
  return (
    <g>
      <Paint />
      {t < kit + 0.55 && (
        <g>
          <Table t={t} v={v1} id="a" y={690} behind={<Robot t={t} pose="serve" x={1070} y={1110 - hop(t, zap, 50, 0.45)} h={930} mood={t > zap ? 'bulb' : t > lids[3] ? 'happy' : 'calm'} lx={look} ly={0.9} ping={t > zap ? 1 : 0} nod={look * 3} />}>
            {lids.map((a, i) => {
              const X = 330 + i * 420,
                p = t < a - 0.12 ? 0 : (t - a + 0.12) * 5.5;
              return (
                <g key={i}>
                  <Cloche t={t} x={X} y={890 + drop(t, -0.75 + i * 0.22, 240) + sn(t, 0.7, i * 0.2) * (p ? 0 : 3)} s={1.16} lift={p > 6 ? 9 : p * (1 + p * 0.12)}>
                    <Napkin w={236} />
                    <Plug t={t} x={14} y={-22} s={0.92 * popIn(t, a, 0.3)} a={-4} zap={t > zap ? 1 : 0} />
                  </Cloche>
                  <Twinkle t={t} a={a + 0.05} x={X} y={840} r={190} c="#fff" />
                  <Sign t={t} a={-0.6 + i * 0.22} x={X} y={1000} s={40} c="#4ca6da">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday'][i]}
                  </Sign>
                </g>
              );
            })}
          </Table>
        </g>
      )}
      <Iris id="i0" t={t} a={kit} x={960} y={700}>
        <Place id="kitchen" v={v2} d={1}>
          <CookieJar />
          <Behind id="b0" d={COUNTER}>
            {near ? (
              <Robot t={t} pose="bend" x={640} y={1240} h={860} mood={t > q ? 'wide' : 'calm'} lx={0.6} ly={0.5 + press * 0.5} a={press * 2} />
            ) : (
              <Robot t={t} pose="walk" x={rx} y={1250} h={860} step={(t - kit) * 2.4} mood="calm" lx={1} ly={0.4} />
            )}
          </Behind>
          {B0.map(([f, x, s], i) => (
            <Bare key={f} t={t} id={f} x={x} y={1040 - hop(t, kit + 0.5 + Math.max(0, (x - 250) / 900), 40)} s={s} seed={i} lx={rx > x ? 0.9 : -0.9} ly={-0.6} feel={Math.abs(rx - x) < 260 ? 'wow' : 'smile'} />
          ))}
          <g transform={`rotate(${press * 5 + (near ? 0 : sn(t, 1.2) * 2)} 1080 1040)`}>
            <Bare t={t} id="banana" x={1080} y={1040} s={2.3} feel={t > close + 0.55 ? 'cross' : 'wow'} lx={-1} ly={-0.6} sq={1 - press * 0.12} />
          </g>
          {near && (
            <Behind id="b0h" d={COUNTER}>
              <Hand x={mix(985, 1052, press)} y={790 + press * 6} x0={700} y0={1060} s={0.62} bend={0.24} />
            </Behind>
          )}
          {[close + 0.55, close + 0.95].map((a, i) => (
            <Sign key={i} t={t} a={a} b={a + (i ? 0.7 : 0.36)} x={1210} y={720 + i * 10} s={44} c="#4ca6da" r={8}>
              click?
            </Sign>
          ))}
        </Place>
        <Pop t={t} a={q} b={all + 0.3} x={1430} y={330} s={330} c="#ffd34d" edge={NAVY} r={10}>
          ?
        </Pop>
      </Iris>
      <Iris id="i1" t={t} a={all} x={960} y={470} c="#fff2c2">
        <Place id="pantry" v={v3} d={1}>
          <Carousel
            t={t}
            id="0"
            charge={0}
            robot={
              <Robot
                t={t}
                pose="ask"
                x={960}
                y={1030}
                h={760}
                mood={t > wd(0, 'food') ? 'wide' : 'think'}
                lx={sn(t, 1.6) * 0.9}
                nod={sn(t, 1.6) * 5}
                glass={
                  <g opacity={0.4}>
                    {(['orange', 'carrot', 'milk', 'tomato'] as FoodId[]).map((f, i) => (
                      <g key={f} transform={`translate(${640 - ((t * 170 + i * 150) % 600)} 505) scale(.9)`}>
                        <Dish id={f} />
                      </g>
                    ))}
                  </g>
                }
              />
            }
          />
        </Place>
        <Motes t={t} n={30} c="#fff" o={0.7} />
      </Iris>
    </g>
  );
};

/* 1  Energy, it decides ... a mountain of rice and potatoes, and ghee on top. */
const HX = 1030, // the rice mountain on the dining table
  HY = 940;
const PILE: [number, number, number][] = [[-250, -20, 1.0], [232, -16, 1.05], [-150, -120, 0.9], [130, -150, 0.95], [-300, 20, 0.85], [60, -40, 1.15]];
const Flag: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s})`} stroke={BARK} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 0V-110" strokeWidth={8} strokeLinecap="round" />
    <path d={`M3 -108Q24 ${-122 + sn(t, 0.9) * 8} 44 -108T84 ${-106 + sn(t, 0.9, 0.3) * 8}V${-62 + sn(t, 0.9, 0.3) * 8}Q64 -52 44 -64T3 -62Z`} fill="url(#cRed)" />
    <path d="M36 -98L24 -80H36L30 -66L52 -88H40L46 -98Z" fill={GOLD} strokeWidth={2.4} />
  </g>
);
const Mountain: React.FC<{t: number; land: number; pot: number; ghee: number; top: number; ski?: number}> = ({t, land, pot, ghee, top, ski = 1e9}) => {
  const run = pr(t, ghee + 0.1, ghee + 0.8, eio),
    sk = pr(t, ski, ski + 1.1, ei);
  return (
    <g>
      <g transform={`scale(${2 - splat(t, land)} ${splat(t, land)})`}>
        <ellipse cy={6} rx={420} ry={44} fill={BARK} opacity={0.25} />
        <ellipse cy={0} rx={408} ry={42} fill="url(#cPlate)" stroke={NAVY} strokeWidth={6} />
        <ellipse cy={-3} rx={386} ry={35} fill="none" stroke="#4ca6da" strokeWidth={6} />
        <RiceHill w={700} h={440} n={330} g={1.5} dome={0.8} seed={4} />
        {run > 0 && (
          <g>
            <clipPath id="gheerun">
              <rect x={-400} y={-470} width={800} height={mix(0, 470, run)} />
            </clipPath>
            <g clipPath="url(#gheerun)">
              <path d="M-64 -404Q-40 -450 4 -448Q50 -446 66 -400Q96 -330 150 -290Q176 -262 160 -240Q140 -226 118 -250Q92 -284 72 -286Q58 -280 74 -216Q96 -150 82 -96Q70 -66 48 -86Q36 -110 40 -160Q36 -240 12 -262Q-6 -270 -14 -232Q-30 -150 -70 -120Q-104 -104 -104 -134Q-98 -170 -74 -214Q-58 -260 -74 -270Q-108 -256 -140 -216Q-164 -196 -174 -222Q-172 -256 -130 -298Q-86 -346 -64 -404Z" fill="url(#cGhee)" stroke="#a86f1c" strokeWidth={5} strokeLinejoin="round" />
              <path d="M-34 -408Q-10 -428 22 -424M56 -240Q64 -190 62 -130M-104 -250Q-130 -236 -146 -216" stroke="#fffbe0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />
            </g>
          </g>
        )}
      </g>
      {PILE.map(([x, y, s], i) => {
        const a = pot + i * 0.13,
          mine = i === 3 && sk > 0;
        if (t < a) return null;
        return <Bare key={i} t={t} id="potato" x={mine ? mix(x, x + 330, sk) : x} y={(mine ? mix(y, 40, sk ** 1.4) : y) + drop(t, a, 700)} s={s * 0.98} a={mine ? 24 : 0} seed={i} feel={mine ? 'joy' : t < a + 0.5 ? 'wow' : 'smile'} sq={splat(t, a + 0.3)} sh={false} />;
      })}
      {t > ghee - 0.3 && t < top + 0.4 && (
        <g transform={`translate(${-70 + 260 * pr(t, top, top + 0.4, ei)} ${-520 - 300 * (1 - popIn(t, ghee - 0.3)) - 400 * pr(t, top, top + 0.4, ei)}) rotate(${mix(0, 112, pr(t, ghee - 0.1, ghee + 0.15))}) scale(1.5)`}>
          <OpenGhee />
        </g>
      )}
      {t > ghee + 0.05 && t < top && <path d={`M-10 -520Q4 -480 2 -440`} stroke="#ffcf3d" strokeWidth={26} fill="none" strokeLinecap="round" />}
      {t > top && (
        <g transform={`translate(4 -438) scale(${popIn(t, top)}) rotate(${sn(t, 1.3) * 4})`}>
          <Flag t={t} s={1.25} />
        </g>
      )}
    </g>
  );
};
const Dinner: React.FC<{t: number; v: View; land: number; pot: number; ghee: number; top: number; walkIn: number; ski?: number; happy?: number}> = ({t, v, land, pot, ghee, top, walkIn, ski, happy = 1e9}) => {
  const p = pr(t, land - 0.42, land, ei),
    arrived = t > land - 0.42,
    rx = mix(-260, 560, pr(t, walkIn, land - 0.45, lin)),
    [ax, ay] = [rx - 25, 1150 - 700 + 14];
  const [mx, my] = toss(p, [ax, ay], [HX, HY], 130);
  const shock = t > land && t < pot + 1;
  return (
    <g>
      <Place id="dining" v={v} d={1}>
        <Behind id="b1" d={TABLETOP}>
          <Robot t={t} pose={arrived ? 'serve' : 'walk'} step={arrived ? undefined : (t - walkIn) * 2.6} x={rx} y={1150 - hop(t, top, 40)} h={700} mood={t > happy ? 'heart' : arrived ? 'happy' : 'calm'} lx={0.8} ly={-0.3} nod={arrived ? 0 : sn(t, 0.8) * 3} />
        </Behind>
        <Behind id="b2" y={912}>
          <Kid t={t} id="girlsit" x={1338} y={908 - pr(t, land + 0.25, land + 0.8, back) * 26 - hop(t, land, 40)} gh={690} mood={shock ? 'shock' : t > land ? 'happy2' : 'calm'} lx={t < land ? -0.9 : -0.6} ly={t > land ? -0.5 : 0} a={t > land ? 3 : 0} />
        </Behind>
        <g transform={`translate(${mx} ${my}) scale(${mix(0.42, 1, p)}) rotate(${(1 - p) * sn(t, 0.75) * 7})`}>
          <Mountain t={t} land={land} pot={pot} ghee={ghee} top={top} ski={ski} />
        </g>
        <Poof t={t} a={land} x={HX - 330} y={HY - 10} r={150} n={9} c="#fff" />
        <Poof t={t} a={land} x={HX + 330} y={HY - 10} r={150} n={9} c="#fff" seed={4} />
      </Place>
      <Motes t={t} n={26} c="#fff" o={0.6} />
    </g>
  );
};
const M1 = () => ({land: wd(1, 'rice') + 0.1, pot: wd(1, 'potatoes') - 0.25, ghee: wd(1, 'ghee'), top: wd(1, 'top') - 0.05, walkIn: wd(1, 'It', 1) - 0.3 > wd(1, 'chew') ? wd(1, 'It', 1) - 0.3 : wd(1, 'brings') - 0.35});
const S1: React.FC<T> = ({t}) => {
  const en = wd(1, 'Energy'),
    say = wd(1, 'decides'),
    chew = wd(1, 'Food') - 0.15,
    el = wd(1, 'electricity'),
    bite = wd(1, 'chew') + 0.05,
    m = M1(),
    din = m.walkIn - 0.05;
  const v1 = knock(fly(t, [[L(1) - 0.4, 960, 480, 1.14], [en + 0.5, 960, 440, 1.3], [chew + 0.4, 960, 430, 1.42]]), t, en, 10);
  const v2 = knock(fly(t, [[chew, 960, 800, 1.35], [el, 960, 790, 1.42], [bite, 1010, 790, 1.52], [din + 0.4, 1010, 790, 1.5]]), t, bite, 12);
  const v3 = knock(fly(t, [[din, 560, 600, 1.3], [m.land - 0.4, 760, 560, 1.16], [m.land + 0.4, 960, 560, 1.02], [m.ghee - 0.2, 1010, 560, 1.12], [m.ghee + 0.5, 1030, 480, 1.4], [m.top + 0.2, 1030, 440, 1.5], [LE(1) + 0.7, 1030, 450, 1.44]]), t, m.land, 26);
  const lit = pr(t, el - 0.05, el + 0.25),
    chomp = t < bite ? 1 : Math.abs(Math.sin((t - bite) * 15)) * 0.7;
  return (
    <g>
      <Paint />
      {t < chew + 0.5 && (
        <g>
          <Place id="pantry" v={v1} d={1}>
            {t > en && <Rays x={872} y={210} c="#ffe48a" o={0.55 * pr(t, en, en + 0.3)} a={t * 14} />}
            <Carousel
              t={t}
              id="1"
              charge={0.75 * pr(t, en + 0.1, en + 0.5)}
              feel={t > en ? 'wow' : undefined}
              robot={
                <Robot
                  t={t}
                  pose={t > say ? 'serve' : 'ask'}
                  x={960}
                  y={1030 - hop(t, en, 70) - hop(t, say, 60)}
                  h={760}
                  mood={t > say ? 'happy' : t > en ? 'bulb' : 'wide'}
                  nod={t > en ? 0 : sn(t, 1.6) * 5}
                  top={
                    t > en - 0.35 ? (
                      <g transform={`translate(0 ${12 + drop(t, en - 0.32, 700)}) rotate(${cl((en - t) * 4) * 300 * 0}) scale(${1.55 + 0.05 * sn(t, 0.5)})`}>
                        <BulbArt on={t > en + 0.02 ? 1 : 0} />
                      </g>
                    ) : null
                  }
                />
              }
            />
          </Place>
          <Pop t={t} a={en + 0.05} b={chew + 0.3} x={960} y={950} s={150} c={GOLD} edge={NAVY}>
            ENERGY!
          </Pop>
        </g>
      )}
      <Iris id="i2" t={t} a={chew} x={960} y={620} c="#ffe48a">
        <Place id="kitchen" v={v2} d={1}>
          <CookieJar />
          <Behind id="b3" d={COUNTER}>
            <Robot t={t} pose="serve" x={610} y={1290} h={800} mood={t > bite ? 'happy' : lit > 0.5 ? 'bulb' : 'calm'} lx={0.9} ly={0.6} />
          </Behind>
          {lit > 0 && <Glow x={960} y={930} r={430 + 14 * sn(t, 0.3)} c="#ffe27a" o={lit} />}
          {lit > 0 &&
            [...Array(12)].map((_, i) => <rect key={i} x={-7} y={-(270 + 16 * sn(t, 0.5, i * 0.3))} width={14} height={62 * lit} rx={7} fill="#ffb400" transform={`translate(960 920) rotate(${i * 30 + t * 12})`} />)}
          <mask id="bite">
            <rect x={600} y={600} width={760} height={600} fill="#fff" />
            {t > bite && [[1112, 890, 40], [1100, 942, 36], [1128, 916, 44]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#000" />)}
          </mask>
          <g mask="url(#bite)">
            <Bare t={t} id="potato" x={960 + (t > bite ? Math.sin(t * 40) * 4 * cl(1 - (t - bite) * 1.4) : 0)} y={1036 + drop(t, chew + 0.1, 500)} s={2.7} feel={t > bite ? 'joy' : lit > 0.5 ? 'proud' : 'smile'} lx={0.8} sq={splat(t, chew + 0.4)} />
            {lit > 0 && <ellipse cx={962} cy={908} rx={138} ry={124} fill="#fff3a0" opacity={0.45 * lit} />}
          </g>
          {t > bite && <path d="M1078 866Q1064 884 1076 902Q1056 916 1072 934Q1062 952 1080 966" stroke="#fff0b8" strokeWidth={13} fill="none" strokeLinecap="round" />}
          {t > el && <Teeth t={t} x={mix(1560, 1238, pr(t, el, bite - 0.06, lin)) + (t > bite ? 26 * pr(t, bite, bite + 0.3) : 0)} y={1036 - Math.abs(Math.sin((t - el) * 9)) * (t < bite ? 46 : 8)} s={1.7} open={chomp} />}
          {t > bite && [...Array(9)].map((_, i) => {
            const d = t - bite - (i % 3) * 0.1;
            return d < 0 ? null : <circle key={i} cx={1110 + (rnd(i) - 0.4) * 420 * d} cy={900 - 300 * rnd(i * 3) * d + 900 * d * d} r={8 + 8 * rnd(i * 5)} fill={i % 2 ? '#ffe27a' : '#e3b264'} stroke={BARK} strokeWidth={3} opacity={cl(2.2 - d * 2)} />;
          })}
        </Place>
        <Pop t={t} a={bite} b={din + 0.2} x={1330} y={330} s={130} c="#ff8f6e" edge={NAVY} r={6}>
          CRUNCH
        </Pop>
      </Iris>
      <Iris id="i3" t={t} a={din} x={500} y={500} c="#fff">
        <Dinner t={t} v={v3} {...m} />
      </Iris>
    </g>
  );
};

/* 2  A good start ... energy, to run, to think, and to laugh at robots. */
const S2: React.FC<T> = ({t}) => {
  const shelf = wd(2, 'Rice') - 0.35,
    carb = wd(2, 'carbohydrates') - 0.05,
    gh = wd(2, 'Ghee') - 0.1,
    fat = wd(2, 'fats') - 0.05,
    both = wd(2, 'Both') - 0.05,
    en = wd(2, 'energy') - 0.05,
    tun = wd(2, 'to', 1) - 0.15,
    out = wd(2, 'think') - 0.2,
    think = wd(2, 'think'),
    laugh = wd(2, 'laugh'),
    rob = wd(2, 'robots');
  const m = M1();
  const v1 = fly(t, [[L(2) - 0.4, 1030, 450, 1.44], [shelf + 0.4, 1130, 620, 1.26]]);
  const v2 = knock(fly(t, [[shelf, 640, 700, 1.2], [shelf + 0.8, 560, 690, 1.34], [gh - 0.5, 600, 680, 1.36], [gh + 0.3, 1350, 690, 1.34], [both - 0.1, 1340, 680, 1.34], [both + 0.5, 960, 560, 1.03], [en + 0.1, 960, 600, 1.12], [tun + 0.4, 960, 800, 1.7]]), t, en, 10);
  const cam = t - tun;
  const v3 = fly(t, [[tun, 700, 640, 1.3], [out + 0.4, 1120, 620, 1.3]]);
  const v4 = fly(t, [[out, 1080, 560, 1.2], [laugh - 0.1, 1040, 580, 1.16], [laugh + 0.4, 960, 560, 1.06], [LE(2) + 0.6, 920, 580, 1.14]]);
  const row: [FoodId, number, number, number][] = [['rice', 300, wd(2, 'Rice'), 2.0], ['wheat', 530, wd(2, 'wheat'), 1.9], ['potato', 760, wd(2, 'potatoes'), 2.0], ['ghee', 1170, gh + 0.1, 2.0], ['almond', 1400, wd(2, 'nuts') - 0.05, 2.0], ['cashew', 1590, wd(2, 'nuts') + 0.12, 2.0]];
  const turn = t > rob + 0.1;
  return (
    <g>
      <Paint />
      {t < shelf + 0.5 && <Dinner t={t} v={v1} {...m} ski={wd(2, 'good') - 0.1} happy={L(2)} />}
      <Iris id="i4" t={t} a={shelf} x={960} y={600} c="#fff2c2">
        <Place id="pantry" v={v2} d={1}>
          {t > en && <Rays x={960} y={700} c="#ffe48a" o={0.6 * pr(t, en, en + 0.3)} a={t * 16} />}
          <Robot t={t} pose="ask" x={960} y={1000} h={620} mood={t > en ? 'happy' : t > both ? 'wide' : 'calm'} lx={t < gh ? -0.9 : t < both ? 0.9 : 0} ly={0.4} nod={t < gh ? -4 : 4} />
          {row.map(([f, x, a, s], i) => {
            const p = pr(t, a - 0.42, a + 0.05, eo),
              c = t > both && t < tun + 0.6;
            if (t < a - 0.45) return null;
            return (
              <g key={f}>
                <Food t={t} id={f} x={mix(x * 0.5 + 480, x, p)} y={mix(960, 1046, p)} s={mix(0.25, s, p)} go={1 - p} pace={5} seed={i} up={hop(t, i < 3 ? carb : fat, 34, 0.36) + hop(t, en + i * 0.05, 40, 0.4)} feel={t > en ? 'joy' : 'smile'} arms={c ? 'cheer' : i % 2 ? 'hip' : 'wave'} lx={(960 - x) / 900} />
                {c &&
                  [0, 1, 2].map((k) => {
                    const q = (t * 1.7 + k / 3 + i * 0.17) % 1,
                      [X, Y] = toss(q, [x, 880], [960, 985], 120);
                    return <circle key={k} cx={X} cy={Y} r={13 * Math.sin(q * Math.PI) + 3} fill={GOLD} stroke="#c98a00" strokeWidth={3} opacity={cl((t - both) * 4)} />;
                  })}
              </g>
            );
          })}
          {t > both - 0.1 && <Helper t={t} id="light" x={960} y={1050} s={2.4 * popIn(t, both - 0.05, 0.45)} on={t > en ? 1 : 0} feel={t > en ? 'joy' : 'smile'} arms={t > en ? 'cheer' : 'down'} sq={splat(t, both + 0.25)} />}
        </Place>
        <Sign t={t} a={carb} b={gh + 0.1} x={700} y={250} s={84} c={HUE.light} ic={<Icon id="light" s={0.85} />}>
          Carbohydrates
        </Sign>
        <Sign t={t} a={fat} b={both + 0.1} x={1230} y={250} s={92} c={HUE.light} ic={<Icon id="light" s={0.9} />}>
          Fats
        </Sign>
        <Sign t={t} a={both + 0.15} b={tun + 0.2} x={420} y={200} s={52} c={HUE.light}>
          Carbohydrates
        </Sign>
        <Sign t={t} a={both + 0.25} b={tun + 0.2} x={1500} y={200} s={52} c={HUE.light}>
          Fats
        </Sign>
      </Iris>
      <Iris id="i5" t={t} a={tun} x={960} y={640} c={GOLD}>
        <Place id="tunnel" v={v3} d={1}>
          {[...Array(9)].map((_, i) => {
            const x = 300 + i * 175,
              on = pr(t, tun + 0.05 + i * 0.075, tun + 0.2 + i * 0.075);
            return <Hang key={i} t={t} x={x} y={300 + (i % 2) * 40 - i * 4} on={on} s={0.62} l={70} />;
          })}
          {[...Array(7)].map((_, i) => (
            <Helper key={i} t={t} id="light" x={cam * 1150 - 300 + i * 210 - (i % 2) * 60} y={960 + (i % 3) * 28} s={1.45 + (i % 3) * 0.12} go={1} pace={3.4} seed={i} feel="joy" lean={9} />
          ))}
        </Place>
        {[...Array(12)].map((_, i) => {
          const q = (t * 2 + rnd(i * 3)) % 1;
          return <rect key={i} x={2100 - q * 2900} y={180 + rnd(i * 7) * 760} width={300} height={8} rx={4} fill="#fff" opacity={0.7 * Math.sin(q * Math.PI)} />;
        })}
      </Iris>
      <Iris id="i6" t={t} a={out} x={1300} y={420} c={GOLD}>
        <Place id="playground" v={v4} d={1}>
          <Clouds t={t} y={130} n={3} c="#fff" o={0.8} />
          <Robot t={t} pose="ask" x={570} y={1010} h={680} flip={turn} mood={turn ? 'wide' : 'calm'} lx={turn ? 0.4 : 0.9} a={turn ? (1 - popIn(t, rob + 0.1, 0.3)) * 10 : 0} top={<Flag t={t} s={1.3} />} />
          <Kid t={t} id="girllaugh" x={1240} y={1010} gh={690} mood={t > laugh - 0.05 ? 'laugh' : 'calm'} lx={-0.7} ly={t < laugh ? -0.9 : 0} a={t > laugh ? Math.sin((t - laugh) * 16) * 1.6 : 0} />
          {[0, 1, 2].map((i) => {
            const g = t * 2.6 + i * 2.09,
              k = popIn(t, out + 0.15 + i * 0.1) * (1 - pr(t, laugh + 0.2, laugh + 0.6));
            return (
              <g key={i} transform={`translate(${1215 + Math.cos(g) * 190} ${290 + Math.sin(g) * 40}) scale(${k * (0.85 + 0.15 * Math.sin(g))})`}>
                <BulbArt on={t > think ? 1 : 0} />
              </g>
            );
          })}
          <Helper t={t} id="light" x={mix(1500, 1600, pr(t, laugh, laugh + 0.4))} y={992} s={1.35} feel="joy" arms="hip" up={t > laugh ? Math.abs(Math.sin((t - laugh) * 12)) * 16 : 0} />
          {t > laugh &&
            [0, 1, 2, 3].map((i) => {
              const q = ((t - laugh) * 1.1 + i * 0.25) % 1;
              return (
                <Pop key={i} t={t} a={laugh} x={1010 - q * 330 + (i % 2) * 60} y={410 - q * 170 - (i % 2) * 70} s={66 + q * 26} c={i % 2 ? '#fff' : GOLD} edge={NAVY} r={-14 + i * 9}>
                  ha
                </Pop>
              );
            })}
        </Place>
      </Iris>
    </g>
  );
};

/* 3  Then it sees your knee ... The robot has a scratch from the factory. Still there. */
const Knee: React.FC<{t: number; mark: number}> = ({t, mark}) => (
  <g stroke="#33241c" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-190 -60C-206 140 -186 260 -160 330C-176 400 -168 470 -150 540C-168 700 -140 900 -128 1160H128C142 900 176 700 146 540C166 470 172 400 156 330C186 260 204 140 190 -60Z" fill="#cd8e62" />
    <path d="M96 -40C112 140 96 270 78 340C96 420 92 480 72 552C92 700 74 900 62 1150H122C136 900 168 700 140 540C160 470 166 400 150 330C180 260 198 140 184 -40Z" fill="#a96c4c" opacity={0.55} stroke="none" />
    <path d="M-160 40C-168 160 -154 250 -132 320" stroke="#eab48c" strokeWidth={22} fill="none" opacity={0.8} />
    <path d="M-118 590C-132 720 -112 880 -104 1040" stroke="#eab48c" strokeWidth={22} fill="none" opacity={0.7} />
    <path d="M-96 352Q0 296 92 356M-104 486Q0 548 98 488" stroke="#8f5638" strokeWidth={8} fill="none" opacity={0.6} />
    <path d="M-226 -80L-214 128Q0 176 214 128L226 -80Z" fill="#fcf6e4" />
    <path d="M-218 76Q0 122 218 76" fill="none" strokeWidth={6} stroke="#7d7568" />
    {mark > 0 && (
      <g opacity={mark}>
        <ellipse cx={-6} cy={420} rx={62} ry={44} fill="#f0887a" opacity={0.5} stroke="none" />
        <path d="M-46 440L18 392M-24 456L40 408M-40 410L-4 384" stroke="#b9473a" strokeWidth={9} />
      </g>
    )}
  </g>
);
const DayCard: React.FC<{t: number; back1: number; fwd: number}> = ({t, back1, fwd}) => {
  const q = pr(t, back1, back1 + 0.6, lin) * 7,
    w = pr(t, fwd, fwd + 0.5, lin) * 7,
    n = w > 0 ? 7 - w : q,
    f = n % 1;
  const word = n > 3.5 ? 'last week' : 'today';
  return (
    <g transform={`translate(330 270) scale(${popIn(t, back1 - 0.55) * 0.9}) rotate(${sn(t, 2.9) * 2 - 4})`} strokeLinejoin="round">
      <rect x={-196} y={-160} width={400} height={340} rx={30} fill={NAVY} opacity={0.18} transform="translate(8 14)" />
      <rect x={-200} y={-166} width={400} height={340} rx={30} fill="#fff" stroke={NAVY} strokeWidth={9} />
      <path d="M-200 -76V-136Q-200 -166 -170 -166H170Q200 -166 200 -136V-76Z" fill="url(#cRed)" stroke={NAVY} strokeWidth={9} />
      {[-110, 0, 110].map((x) => (
        <rect key={x} x={x - 11} y={-196} width={22} height={62} rx={11} fill="#dbe6ec" stroke={NAVY} strokeWidth={6} />
      ))}
      {[...Array(7)].map((_, i) => (
        <circle key={i} cx={-144 + i * 48} cy={110} r={16} fill={Math.round(6 - n * 0.857) === i ? '#ee5f4c' : '#cfe0ea'} />
      ))}
      <Pop t={t} a={0} x={0} y={14} s={60} c="#fff" edge={NAVY}>
        {word}
      </Pop>
      {f > 0.02 && f < 0.98 && <path d={`M-196 -72H196L${196 - f * 30} ${-72 + 236 * Math.abs(1 - 2 * f)}H${-196 + f * 30}Z`} fill="#fff" stroke={NAVY} strokeWidth={6} opacity={0.95} />}
    </g>
  );
};
const S3: React.FC<T> = ({t}) => {
  const knee = wd(3, 'knee'),
    big = knee + 0.38,
    last = wd(3, 'Last'),
    now = wd(3, 'Now'),
    gone = wd(3, 'gone'),
    mine = wd(3, 'The') - 0.12,
    scr = wd(3, 'scratch', 2),
    fac = wd(3, 'factory') - 0.1,
    still = wd(3, 'Still'),
    there = wd(3, 'there', 2) + 0.05;
  const [kx, ky] = at('girllaugh', 1240, 1010, 690, 392, 1066);
  const v1 = fly(t, [[L(3) - 0.4, 920, 580, 1.14], [knee - 0.3, 990, 600, 1.12], [big + 0.4, kx, ky, 2.6]]);
  const v2 = fly(t, [[big, 420, 800, 1.5], [mine + 0.3, 300, 780, 1.58]]);
  const kz = kf(t, [[big, 1.25], [big + 0.7, 1], [now, 1], [gone, 1.1], [mine + 0.3, 1.12]]);
  const v3 = knock(fly(t, [[mine, 1240, 560, 1.12], [scr - 0.1, 1100, 560, 1.12], [scr + 0.4, 1000, 580, 1.08], [still - 0.1, 1000, 582, 1.1], [there + 0.35, 1000, 575, 1.06], [LE(3) + 0.8, 1000, 580, 1.09]]), t, there, 14);
  const lensIn = popIn(t, now - 0.75, 0.45) * (1 - pr(t, gone + 0.3, gone + 0.62, ei)),
    slot = pr(t, gone - 0.35, gone - 0.02, ei);
  const mark = pr(t, last + 0.35, last + 0.6) * (1 - pr(t, gone - 0.1, gone + 0.1));
  const rub = t > fac && t < still ? Math.sin((t - fac) * 22) : 0;
  const RY = 1290,
    RH = 1160,
    [mx, my] = spot('shocked', 900, RY, RH, 509, 728);
  return (
    <g>
      <Paint />
      {t < big + 0.5 && (
        <Place id="playground" v={v1} d={1}>
          <Clouds t={t} y={130} n={3} c="#fff" o={0.8} />
          <Kid t={t} id="girllaugh" x={1240} y={1010} gh={690} mood={t > knee ? 'calm' : 'happy2'} lx={-0.8} ly={0.6} />
          <Robot t={t} pose={t > wd(3, 'sees') - 0.1 ? 'bend' : 'ask'} x={mix(570, 775, pr(t, L(3) - 0.1, knee - 0.1))} y={1010 - hop(t, L(3) + 0.1, 24, 0.3) - hop(t, L(3) + 0.5, 24, 0.3)} h={680} mood={t > knee - 0.2 ? 'wide' : 'calm'} lx={0.8} ly={1} top={<Flag t={t} s={1.1} />} />
        </Place>
      )}
      <Iris id="i7" t={t} a={big} x={960} y={540} c="#ffd9bd">
        <Place id="playground" v={v2} d={1} />
        <rect width={1920} height={1080} fill="#fff" opacity={0.25} />
        <g transform={`translate(1160 ${mix(460, 440, kz)}) scale(${kz}) translate(0 -420) rotate(${sn(t, 3.8) * 0.8} 0 1000)`}>
          <Knee t={t} mark={mark} />
        </g>
        <Robot t={t} pose="bend" x={500} y={1240} h={860} mood={t > gone ? 'wide' : 'calm'} lx={0.7} ly={-0.1} nod={0} a={t > gone ? hop(t, gone, 3, 0.4) : 0} />
        <DayCard t={t} back1={last - 0.05} fwd={now - 0.15} />
        {lensIn > 0.01 && (
          <g transform={`translate(${mix(1700, 1160, lensIn)} ${mix(1000, 440, lensIn)}) scale(${lensIn})`}>
            <Lens id="kl" x={0} y={0} r={270} a={40}>
              <g transform="translate(0 -30)">
                <Pic id="brickroom" x={-560} y={-400} w={1100} />
                <Wall x={-330} y={250} w={6} rows={6} n={99} bw={112} bh={64} miss={15} fallH={0} />
                <g transform={`translate(${mix(330, 62, slot)} ${122 - Math.sin(slot * Math.PI) * 40})`}>
                  <BrickArt w={110} h={63} />
                  <Mug t={t} y={-33} s={0.95} feel={slot >= 1 ? 'joy' : 'smile'} lx={-0.8} />
                </g>
              </g>
            </Lens>
          </g>
        )}
        <Twinkle t={t} a={gone + 0.45} x={1160} y={440} r={210} n={10} c="#fff" />
        <Twinkle t={t} a={gone + 0.02} x={1160} y={440} r={130} n={6} c={GOLD} />
      </Iris>
      <Iris id="i8" t={t} a={mine} x={960} y={600} c="#bfe6f5">
        <Place id="playground" v={v3} d={1}>
          <Clouds t={t} y={130} n={3} c="#fff" o={0.8} />
          <Kid t={t} id="girllaugh" x={1560} y={960} gh={560} mood={t > there ? 'laugh' : 'happy2'} lx={-0.8} />
          <Robot t={t} pose="shocked" x={900 + rub * 5} y={RY + hop(t, there, 20, 0.25)} h={RH} a={rub * 0.7} mood={t > there + 0.4 ? 'sly' : t > there ? 'happy' : t > still - 0.05 ? 'sad' : rub ? 'shut' : 'wide'} lx={t < scr ? 0 : 0.6} ly={1} plaster={t > there} />
          <Glow x={mx} y={my} r={150} c="#fff2a2" o={0.8 * pr(t, scr - 0.1, scr + 0.2) * (1 - pr(t, fac, fac + 0.2))} />
          {/* a small helper with a cloth, then with a plaster */}
          {t > scr - 0.2 && (
            <g>
              <Food t={t} id="potato" x={mx + 190} y={my + 150 + 500 * (1 - popIn(t, scr - 0.15, 0.4))} s={1.55} flip arms="push" feel={t > there ? 'proud' : t > still ? 'worry' : 'smile'} lx={0.8} sq={1 + rub * 0.04} />
              <g transform={`translate(${mx + 150} ${my + 158 + 500 * (1 - popIn(t, scr - 0.15, 0.4))})`} stroke={BARK} strokeWidth={6} strokeLinecap="round">
                <path d="M-14 0H130M4 0L-34 320M112 0L150 320M-8 90H124M-20 180H136" fill="none" strokeWidth={16} />
                <path d="M-14 0H130M4 0L-34 320M112 0L150 320M-8 90H124M-20 180H136" fill="none" strokeWidth={8} stroke="#d49c62" />
              </g>
              {t > fac - 0.15 && t < still - 0.05 && (
                <g transform={`translate(${mx + 12 + rub * 34} ${my - rub * 32}) rotate(${rub * 16})`}>
                  <path d="M-62 -40Q-20 -58 30 -44Q74 -34 60 2Q66 46 10 44Q-54 54 -64 14Q-76 -16 -62 -40Z" fill="#ffe27a" stroke="#a8650a" strokeWidth={6} strokeLinejoin="round" />
                  <path d="M-40 -46Q-30 0 -44 40M0 -50Q8 0 -4 44M36 -42Q40 0 30 38M-66 -14Q0 -4 62 -16M-66 18Q0 28 58 14" stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} />
                </g>
              )}
            </g>
          )}
          {t > there - 0.22 && t < there && <Plaster x={mix(mx + 150, mx, pr(t, there - 0.22, there, ei))} y={my} a={-52} s={mix(2.2, 0.9, pr(t, there - 0.22, there, ei))} />}
          <Twinkle t={t} a={still + 0.02} x={mx} y={my} r={130} c="#bfe6f5" />
          <Poof t={t} a={there} x={mx} y={my} r={130} c="#fff" />
        </Place>
        <Pop t={t} a={still} b={there + 0.9} x={215} y={250} s={92} c="#fff" edge={NAVY} r={-5}>
          still
        </Pop>
        <Pop t={t} a={there - 0.05} b={there + 0.9} x={225} y={360} s={92} c="#fff" edge={NAVY} r={-5}>
          there!
        </Pop>
      </Iris>
    </g>
  );
};

/* 4  So you are not a machine. You are a house, still being built, with somebody inside ... You need bricks. */
const Gear: React.FC<{x: number; y: number; r: number; a: number; c: string}> = ({x, y, r, a, c}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    {[...Array(9)].map((_, i) => (
      <rect key={i} x={-r * 0.17} y={-r * 1.24} width={r * 0.34} height={r * 0.5} rx={r * 0.08} fill={`url(#${c})`} transform={`rotate(${i * 40})`} />
    ))}
    <circle r={r} fill={`url(#${c})`} />
    <circle r={r * 0.36} fill="#fff" />
  </g>
);
/** the life of the building site, pinned to the painting. fix 0..1 shows what is already in order */
const ROOMS: [number, number, number][] = [[890, 634, 0.5], [1240, 640, 0.5], [452, 668, 0.42], [1608, 682, 0.36], [1190, 330, 0.42], [752, 372, 0.42]];
const Upstairs: React.FC<{t: number; drop1?: number; wave?: boolean; mood?: any}> = ({t, drop1 = 1e9, wave, mood = 'happy2'}) => {
  const f = t - drop1;
  return (
    <g>
      {/* a picture on a wall that is not there yet */}
      <g transform={`translate(1000 ${452 + (f > 0 ? Math.min(98, 700 * f * f) : 0)}) rotate(${f > 0 ? cl(f * 5) * 16 : sn(t, 1.5) * 5})`} stroke={BARK} strokeWidth={3} strokeLinejoin="round">
        {f <= 0 && <path d="M-16 -20L0 -38L16 -20" fill="none" />}
        <rect x={-28} y={-21} width={56} height={42} rx={4} fill="url(#cBrass)" />
        <rect x={-21} y={-14} width={42} height={28} fill="#bfe6f5" strokeWidth={2} />
        <path d="M-20 13L-6 -4L4 6L11 -1L20 13Z" fill="#66b43c" strokeWidth={2} />
      </g>
      <Behind id="up" y={556}>
        <Kid t={t} id="girlsit" x={866} y={556} gh={200} mood={f > 0 && f < 0.7 ? 'shock' : mood} lx={f > -0.1 ? 0.9 : 0.3} a={wave ? sn(t, 0.7) * 3 : 0} />
      </Behind>
      <g stroke={BARK} strokeWidth={3.5} strokeLinejoin="round">
        <path d="M806 556L800 577M926 556L932 577" strokeWidth={8} />
        <rect x={790} y={548} width={152} height={12} rx={4} fill="url(#cWood)" />
        <path d="M904 528H928V540Q927 548 916 548Q905 548 904 540Z" fill="#fff" />
        <path d="M928 532q10 2 0 9" fill="none" />
      </g>
      {[0, 1].map((i) => {
        const q = (t * 0.6 + i * 0.5) % 1;
        return <path key={i} d={`M${912 + i * 7} ${524 - q * 24}q5 -8 0 -14`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />;
      })}
    </g>
  );
};
/** the small food builders, hammering away */
const Builders: React.FC<T> = ({t}) => (
  <g>
    {([['bean', 250, 742, 0], ['egg', 390, 742, 1], ['tomato', 1575, 505, 2], ['carrot', 1200, 852, 3]] as [FoodId, number, number, number][]).map(([id, x, y, i]) => {
      const h = Math.abs(Math.sin(t * 7 + i * 1.3));
      return (
        <g key={id}>
          <Food t={t} id={id} x={x} y={y} s={0.62} seed={i} arms="push" feel="smile" top={<g transform="translate(0 24)"><Hat /></g>} />
          <g transform={`translate(${x + 42} ${y - 46}) rotate(${-60 + h * 70})`} stroke={NAVY} strokeWidth={3}>
            <path d="M0 0V-42" stroke={BARK} strokeWidth={9} strokeLinecap="round" />
            <path d="M0 0V-42" stroke="#d49c62" strokeWidth={4} strokeLinecap="round" />
            <rect x={-15} y={-56} width={34} height={17} rx={4} fill="url(#cSteel)" />
          </g>
          {h > 0.93 && <Pop t={t} a={0} x={x + 96} y={y - 60} s={26} c="#fff" edge={NAVY}>tok</Pop>}
        </g>
      );
    })}
  </g>
);
const LightBlock: React.FC<{t: number; w?: number; h?: number; o?: number; face?: Feel}> = ({t, w = 260, h = 118, o = 1, face}) => (
  <g opacity={o}>
    <Glow x={0} y={-h / 2} r={w * 0.85} c="#ffe27a" o={0.9} />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={26} fill="#fff4a8" opacity={0.78} stroke="#f0ae1a" strokeWidth={5} strokeDasharray="26 14" strokeDashoffset={-t * 40} />
    <rect x={-w / 2 + 18} y={-h + 14} width={w - 36} height={16} rx={8} fill="#fff" opacity={0.9} />
    {face && <Mug t={t} y={-h * 0.46} s={1.5} feel={face} />}
  </g>
);
const S4: React.FC<T> = ({t}) => {
  const no = wd(4, 'not'),
    mac = wd(4, 'machine'),
    site = wd(4, 'You', 2) - 0.15,
    some = wd(4, 'somebody'),
    ins = wd(4, 'inside'),
    c = wd(4, 'Carbohydrates'),
    f = wd(4, 'fats'),
    on = wd(4, 'lights'),
    room = wd(4, 'But') - 0.1,
    bld = wd(4, 'build'),
    lgt = wd(4, 'light') - 0.1,
    need = wd(4, 'You', 4),
    hit = wd(4, 'bricks');
  const v1 = knock(fly(t, [[L(4) - 0.4, 1000, 600, 1.14], [no, 900, 520, 1.12], [site + 0.5, 960, 470, 1.24]]), t, mac - 0.05, 12);
  const v2 = fly(t, [[site, 900, 720, 1.5], [site + 1.0, 930, 560, 1.03], [some - 0.25, 940, 560, 1.06], [some + 0.35, 910, 440, 2.0], [c - 0.35, 905, 445, 2.05], [c + 0.3, 960, 560, 1.12], [on, 960, 550, 1.05], [room + 0.5, 960, 560, 1.2]]);
  const v3 = knock(fly(t, [[room, 860, 640, 1.28], [bld, 960, 620, 1.12], [lgt, 1040, 620, 1.18], [need, 1010, 625, 1.12], [hit, 1010, 610, 1.1], [LE(4) + 0.6, 1000, 660, 1.18]]), t, hit, 34);
  const out = pr(t, mac - 0.05, mac + 0.75, lin),
    dusk = pr(t, c - 0.5, c - 0.1) * (1 - pr(t, on, on + 0.3));
  const lamp = (i: number) => pr(t, (i < 3 ? c + 0.05 + i * 0.16 : f + (i - 3) * 0.16), (i < 3 ? c + 0.15 + i * 0.16 : f + 0.1 + (i - 3) * 0.16));
  const planks = [0, 1, 2, 3].map((i) => pr(t, site + 0.35 + i * 0.24, site + 0.85 + i * 0.24, back));
  return (
    <g>
      <Paint />
      {t < site + 0.55 && (
        <Place id="playground" v={v1} d={1}>
          <Clouds t={t} y={130} n={3} c="#fff" o={0.8} />
          <Robot t={t} pose="ask" x={470} y={1020} h={700} plaster mood={t > mac ? 'wide' : t > no ? 'wide' : 'think'} lx={0.8} ly={-0.4} />
          {[[700, 470, 20], [760, 400, 32]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y + sn(t, 1.8, i * 0.2) * 5} r={r} fill="#fff" stroke={NAVY} strokeWidth={7} />
          ))}
          <g transform={`translate(1190 430) rotate(${sn(t, 4) * 1.5}) scale(${popIn(t, L(4) - 0.35, 0.5)})`}>
            <path d="M-380 90A150 150 0 0 1 -340 -160A190 190 0 0 1 -80 -310A220 220 0 0 1 250 -260A190 190 0 0 1 400 -10A170 170 0 0 1 300 250A210 210 0 0 1 0 320A220 220 0 0 1 -270 270A150 150 0 0 1 -380 90Z" fill="#fff" stroke={NAVY} strokeWidth={10} />
            {[[-190, -90, 74, 1, 'cBrass'], [-250, 60, 50, -1.48, 'cSteel'], [190, -110, 62, -1.2, 'cBlue'], [240, 60, 82, 0.9, 'cBrass'], [-170, 180, 60, 1.23, 'cRed'], [150, 200, 46, -1.6, 'cSteel']].map(([x, y, r, k, col], i) => (
              <g key={i} transform={`translate(${out * (x as number) * 1.6} ${out * -160 + out * out * 1300}) rotate(${out * 200})`}>
                <Gear x={x as number} y={y as number} r={r as number} a={t * 90 * (k as number)} c={col as string} />
              </g>
            ))}
            {/* a wind-up key on her back */}
            <g transform={`translate(${84 + out * 500} ${20 - out * 500}) rotate(${out * 400}) scale(1 ${Math.cos(t * 7)})`} stroke={NAVY} strokeWidth={7} strokeLinejoin="round">
              <path d="M0 0H80" strokeWidth={22} />
              <path d="M0 0H80" strokeWidth={10} stroke="#f0c65a" />
              <path d="M78 0Q100 -74 146 -44Q166 0 146 44Q100 74 78 0Z" fill="url(#cBrass)" />
            </g>
            <Kid t={t} id="girllaugh" x={-10} y={285} gh={520} mood={t > mac ? 'laugh' : 'calm'} lx={-0.4} a={t < mac ? Math.round(sn(t, 0.7)) * 4 : 0} />
          </g>
          <Cross t={t} a={mac - 0.06} b={site + 0.5} x={1470} y={200} s={92} />
        </Place>
      )}
      <Iris id="i9" t={t} a={site} x={1150} y={440} c="#fff2c2">
        <Place id="site" v={v2} d={1}>
          <Clouds t={t} y={120} n={3} c="#fff" o={0.75} />
          <Upstairs t={t} drop1={ins + 0.25} />
          {/* planks fly in, and the small builders are at work */}
          {planks.map((p, i) => (
            <g key={i} transform={`translate(${mix(1900 - i * 500, [330, 560, 1370, 1540][i], p)} ${mix(-160, [596, 596, 596, 700][i], p)}) rotate(${mix(140, 0, p)})`}>
              <rect x={-88} y={-14} width={176} height={22} rx={5} fill="url(#cWood)" stroke={BARK} strokeWidth={4} opacity={t > site + 0.3 + i * 0.24 ? 1 : 0} />
            </g>
          ))}
          <Builders t={t} />
        </Place>
        <rect width={1920} height={1080} fill="#8f86d6" opacity={0.42 * dusk} style={{mixBlendMode: 'multiply'}} />
        <Lit id="site" v={v2} d={1} x={960} y={600} r={1700} on={pr(t, on - 0.05, on + 0.4)} />
        <Place id="site" v={v2} d={1} op={0}>
          {t > c - 0.4 &&
            ROOMS.map(([x, y, s], i) => (
              <g key={i} opacity={cl((t - c + 0.4) * 4)}>
                {lamp(i) > 0 && <Glow x={x} y={y + 60} r={210 * (s / 0.45)} c="#ffe27a" o={lamp(i)} />}
                <Hang t={t} x={x} y={y} s={s} on={lamp(i)} l={20} />
              </g>
            ))}
          {t > on - 0.1 && <Upstairs t={t} drop1={ins + 0.25} mood="laugh" />}
          {t > on - 0.1 && <Builders t={t} />}
          {t > c - 0.2 && [0, 1, 2, 3].map((i) => <Helper key={i} t={t} id="light" x={560 + i * 270} y={1040 + 300 * (1 - popIn(t, c + i * 0.25))} s={1.35} seed={i} feel="joy" arms="cheer" up={t > on ? Math.abs(Math.sin((t - on) * 8 + i)) * 26 : 0} />)}
        </Place>
        <Sign t={t} a={c + 0.1} b={room + 0.2} x={590} y={130} s={58} c={HUE.light} ic={<Icon id="light" s={0.58} />}>
          Carbohydrates
        </Sign>
        <Sign t={t} a={f + 0.05} b={room + 0.2} x={1330} y={130} s={58} c={HUE.light} ic={<Icon id="light" s={0.58} />}>
          Fats
        </Sign>
      </Iris>
      <Iris id="i10" t={t} a={room} x={960} y={560} c="#fff2c2">
        <Place id="brickroom" v={v3} d={1}>
          <Robot t={t} pose={t > lgt ? 'shocked' : 'serve'} x={560 + (t > hit ? pr(t, hit, hit + 0.4, eo) * -60 : 0)} y={1010 - hop(t, hit, 110, 0.5)} h={760} plaster mood={t > hit + 0.3 ? 'happy' : t > lgt ? 'wide' : t > bld - 0.4 ? 'happy' : 'calm'} lx={0.8} ly={t > hit ? 0.5 : 0} />
          {[0, 1, 2].map((i) => {
            // blocks of light will not stay on top of each other
            const a = room + 0.3 + i * 0.42,
              p = pr(t, a, a + 0.36, eio),
              fall = pr(t, lgt + (2 - i) * 0.08, lgt + 0.75 + (2 - i) * 0.05, ei);
            if (t < a - 0.1 || fall >= 1) return null;
            const [x, y] = toss(p, [830, 640], [1160, 1000 - i * 122], 160);
            return (
              <g key={i} transform={`translate(${x + (p >= 1 ? sn(t, 0.7, i * 0.3) * (6 + i * 7) : 0)} ${y + fall * (150 + i * 130)}) scale(${1 + fall * 0.5} ${1 - fall * 0.85})`}>
                <LightBlock t={t} o={cl(p * 4) * (1 - fall * 0.8)} face={i === 1 ? (t > lgt - 0.4 ? 'worry' : 'joy') : undefined} />
              </g>
            );
          })}
          {t > lgt + 0.2 && t < lgt + 1.6 && <Sparks t={t} n={16} x={960} y={820} w={420} h={190} c="#ffcf3d" r={22} />}
          {t > hit - 0.32 && (
            <g transform={`translate(1160 ${1004 + drop(t, hit - 0.3, 1000)}) scale(${(2 - splat(t, hit)) * 3} ${splat(t, hit) * 3})`}>
              <ellipse cy={1} rx={72} ry={8} fill={BARK} opacity={0.25} />
              <BrickArt />
              <Mug t={t} y={-32} s={1.15} feel={t < hit + 0.3 ? 'wow' : 'proud'} />
            </g>
          )}
          <Poof t={t} a={hit} x={980} y={1000} r={210} n={12} c="#fff3e0" />
          <Poof t={t} a={hit} x={1340} y={1000} r={210} n={12} c="#fff3e0" seed={5} />
        </Place>
        <Pop t={t} a={hit} x={1440} y={360} s={150} c="#ff8f6e" edge={NAVY} r={7}>
          THUD!
        </Pop>
      </Iris>
    </g>
  );
};

/* 5  The bricks are proteins ... In goes a bowl of dal. */
const S5: React.FC<T> = ({t}) => {
  const pro = wd(5, 'proteins'),
    help = wd(5, 'They') - 0.1,
    grow = wd(5, 'grow'),
    rep = wd(5, 'repair'),
    par = wd(5, 'Dal') - 0.3,
    go = wd(5, 'In') - 0.2,
    bowl = wd(5, 'dal', 2);
  const v1 = knock(knock(fly(t, [[L(5) - 0.4, 1000, 660, 1.18], [pro - 0.1, 1010, 660, 1.24], [help, 1000, 660, 1.22], [help + 0.5, 930, 640, 1.07], [rep + 0.1, 930, 640, 1.09], [par + 0.5, 930, 650, 1.13]]), t, pro + 0.02, 14), t, rep + 0.12, 14);
  const n = kf(t, [[help + 0.15, 0], [grow - 0.05, 21], [rep - 0.12, 42]], lin);
  const v2 = fly(t, [[par, 1220, 660, 1.26], [par + 1.2, 960, 620, 1.08], [go - 0.2, 1070, 620, 1.12], [go + 0.4, 1090, 630, 1.14]]);
  const names: [FoodId, number][] = [['dal', wd(5, 'Dal')], ['bean', wd(5, 'beans')], ['milk', wd(5, 'milk')], ['egg', wd(5, 'eggs')], ['fish', wd(5, 'fish')]];
  const mv = (t - par) * 200;
  const v3 = knock(fly(t, [[go, 760, 560, 1.12], [bowl, 960, 580, 1.08], [LE(5) + 0.6, 1000, 560, 1.12]]), t, bowl, 12);
  const [hx, hy] = spot('serve', 460, 1000, 860, 905, 690);
  const p = pr(t, bowl - 0.42, bowl, ei),
    [bx, by] = toss(p, [hx - 14, hy + 4], [1180 + SPOT.dal[0], 850 + SPOT.dal[1] + 40], 220);
  const hill = kf(t, [[go + 0.3, 4], [go + 0.9, 2.6]]);
  const jump = t < rep - 0.35 ? 0 : pr(t, rep - 0.35, rep + 0.1, eio);
  const [jx, jy] = toss(jump, [1230, 1010], [506 + 3.5 * 128 - 0, 880 - 2 * 58], 240);
  return (
    <g>
      <Paint />
      {t < par + 0.55 && (
        <Place id="brickroom" v={v1} d={1}>
          <clipPath id="open">
            <path d="M508 420H1398V888H508Z" />
          </clipPath>
          <g clipPath="url(#open)">
            <Wall x={506} y={882} w={7} rows={6} n={n} miss={17} fallH={360} />
            <Wall x={378} y={882} w={1} rows={6} n={n / 7} fallH={360} />
          </g>
          {t < help ? (
            <Robot t={t} pose="shocked" x={500} y={1010 - hop(t, pro, 30)} h={760} plaster mood="happy" lx={0.8} ly={0.4} />
          ) : t < help + 0.7 ? (
            <Robot t={t} pose="walk" x={mix(500, 330, pr(t, help, help + 0.7, lin))} y={1010} h={760} step={(help - t) * 3} plaster mood="happy" lx={0.8} />
          ) : (
            <Robot t={t} pose="serve" x={330} y={1010 - hop(t, rep + 0.1, 40)} h={760} plaster mood={t > rep ? 'heart' : 'happy'} lx={0.8} ly={0.3} />
          )}
          {t < rep + 0.6 && jump < 1 ? (
            <Helper
              t={t}
              id="brick"
              x={mix(1160, jx, cl((t - help) * 2.5))}
              y={mix(1004, jy, jump > 0 ? 1 : 0)}
              s={mix(3, 1.02, pr(t, help - 0.1, help + 0.4))}
              feel={t > pro ? 'proud' : 'smile'}
              arms={t > help ? 'cheer' : 'hip'}
              up={jump > 0 ? 0 : 0}
              sq={splat(t, pro + 0.02, 0.18)}
              lean={jump * 360}
            />
          ) : null}
          {jump >= 1 && (
            <g transform={`translate(${506 + 3.5 * 128} ${882 - 2 * 58}) scale(${1 + 0.35 * (1 - popIn(t, rep + 0.1, 0.3))})`}>
              <BrickArt w={126} h={57} />
              <Mug t={t} y={-30} s={0.95} feel="joy" />
            </g>
          )}
          <Twinkle t={t} a={rep + 0.1} x={506 + 3.5 * 128} y={740} r={150} n={9} c="#fff" />
          <Poof t={t} a={rep + 0.1} x={506 + 3.5 * 128} y={740} r={120} c="#fff3e0" />
        </Place>
      )}
      {t < par + 0.4 && (
        <Sign t={t} a={pro - 0.1} b={par + 0.3} x={960} y={190} s={104} c={HUE.brick} ic={<Icon id="brick" s={1} />}>
          Proteins
        </Sign>
      )}
      <Iris id="i11" t={t} a={par} x={1300} y={700} c="#ffb9a0">
        <Place id="pantry" v={v2} d={1}>
          <Robot t={t} pose="walk" x={-260 + mv} y={1016} h={600} step={(t - par) * 2.2} plaster mood="happy" lx={0.6} />
          {names.map(([id, a], i) => (
            <Food
              key={id}
              t={t}
              id={id}
              x={1240 - i * 245 + mv}
              y={1040}
              s={1.7}
              go={1}
              pace={2.2}
              seed={0}
              up={hop(t, a - 0.05, 70, 0.42)}
              arms="up"
              feel={t > a - 0.05 && t < a + 0.6 ? 'joy' : 'smile'}
              lx={0.6}
              top={
                <g transform={`scale(${id === 'bean' ? 1.5 : 0.95})`}>
                  <BrickArt />
                  <Mug t={t} y={-32} s={0.9} feel="joy" seed={i + 3} />
                </g>
              }
            />
          ))}
        </Place>
        <Motes t={t} n={20} c="#fff" o={0.6} />
      </Iris>
      <Iris id="i12" t={t} a={go} x={1100} y={640} c="#fff">
        <Table t={t} v={v3} id="5" behind={<Robot t={t} pose="serve" x={460} y={1000 - hop(t, bowl, 30)} h={860} plaster mood={t > bowl ? 'happy' : 'calm'} lx={0.8} ly={0.6} />}>
          <Plate t={t} x={1180} y={850} s={1.12} f={{rice: hill, ghee: 1, dal: t > bowl ? 1 : 0}} hot={t > bowl && t < bowl + 0.4 ? 'dal' : undefined} steam={t > bowl ? 1 : 0} />
          {t < bowl && (
            <g transform={`translate(${bx} ${by}) scale(1.5) rotate(${Math.sin(p * Math.PI) * -14})`}>
              <Dish id="dal" />
            </g>
          )}
          {t > bowl &&
            [...Array(8)].map((_, i) => {
              const d = t - bowl;
              return d > 0.7 ? null : <circle key={i} cx={930 + (i - 3.5) * 90 * d * 2} cy={790 - 520 * d * (0.6 + rnd(i) * 0.6) + 1100 * d * d} r={9 - d * 8} fill="#ffc928" stroke="#a86f1c" strokeWidth={3} />;
            })}
          {/* a helping of the hill goes back to the pot */}
          {t > go + 0.25 && t < go + 1.1 && (
            <g transform={`translate(${mix(1180, 1900, pr(t, go + 0.3, go + 1.05, ei))} ${mix(520, 200, pr(t, go + 0.3, go + 1.05))}) rotate(${mix(0, 30, pr(t, go + 0.3, go + 1))})`}>
              <RiceHill w={260} h={130} n={70} g={1.2} />
              <path d="M-140 -4H140Q120 60 0 62Q-120 60 -140 -4Z" fill="url(#cSteel)" stroke={NAVY} strokeWidth={6} />
              <path d="M136 10L330 -60" stroke={NAVY} strokeWidth={30} strokeLinecap="round" />
              <path d="M136 10L330 -60" stroke="#d5e1e8" strokeWidth={18} strokeLinecap="round" />
            </g>
          )}
        </Table>
      </Iris>
    </g>
  );
};

/* 6  The screws are vitamins and minerals ... In go spinach, curd and an orange. */
const COLS: [number, number][] = [[345, 455], [465, 576], [588, 698], [710, 821], [832, 944], [969, 1084], [1097, 1219], [1231, 1351], [1364, 1480], [1492, 1603]];
const PASTEL = ['#8fb9d8', '#f4d473', '#e8705a', '#fbf6ea', '#a9d3b0', '#8fb9d8', '#e8705a', '#f4d473', '#8fb9d8', '#fbf6ea'];
const S6: React.FC<T> = ({t}) => {
  const sc0 = wd(6, 'screws') - 0.15,
    vit = wd(6, 'vitamins'),
    lit0 = wd(6, 'You') - 0.15,
    little = wd(6, 'little'),
    but = wd(6, 'but'),
    cal = wd(6, 'calcium'),
    strong = wd(6, 'strong'),
    vc = wd(6, 'vitamin') - 0.2,
    C = wd(6, 'C'),
    fight = wd(6, 'fight') - 0.1,
    go = wd(6, 'In') - 0.12,
    lands = [wd(6, 'spinach') + 0.25, wd(6, 'curd'), wd(6, 'orange')];
  const v1 = fly(t, [[L(6) - 0.4, 620, 700, 1.4], [vit, 960, 600, 1.03], [lit0 - 0.1, 950, 620, 1.05], [lit0 + 0.5, 960, 700, 1.25]]);
  const v2 = knock(fly(t, [[lit0, 960, 800, 1.35], [little + 0.6, 1000, 775, 1.42]]), t, little, 5);
  const v3 = knock(fly(t, [[but, 960, 620, 1.05], [cal + 0.4, 960, 580, 1.08], [strong, 960, 560, 1.04], [vc + 0.4, 960, 570, 1.1]]), t, strong - 0.05, 16);
  const v4 = knock(fly(t, [[vc, 760, 700, 1.35], [C, 760, 720, 1.3], [fight + 0.1, 720, 700, 1.24], [go + 0.4, 760, 700, 1.32]]), t, fight, 12);
  const v5 = fly(t, [[go, 860, 560, 1.03], [lands[0], 900, 570, 1.04], [LE(6) + 0.6, 1060, 640, 1.18]]);
  const wob = Math.sin(t * 9) * 7 * (1 - pr(t, strong - 0.35, strong)),
    spin = pr(t, cal + 0.1, strong - 0.05, lin);
  const bones = [650, 1270];
  const foods: FoodId[] = ['spinach', 'curd', 'orange'];
  return (
    <g>
      <Paint />
      {t < lit0 + 0.5 && (
        <Place id="toolroom" v={v1} d={1}>
          {COLS.map(([x0, x1], i) =>
            [0, 1].map((r) => {
              if (r && ![1, 4, 5, 8].includes(i)) return null;
              const a = sc0 + i * 0.06 + r * 0.24,
                o = popIn(t, a, 0.3),
                y = r ? 737 : 686,
                h = r ? 40 : 42,
                w = x1 - x0;
              if (o <= 0) return null;
              return (
                <g key={i + '' + r}>
                  <path d={`M${x0} ${y}H${x1}L${x1 + 6 * o} ${y + 20 * o}H${x0 - 6 * o}Z`} fill="#c9a77c" stroke={BARK} strokeWidth={3} strokeLinejoin="round" />
                  {[0, 1, 2].map((k) => (
                    <g key={k} transform={`translate(${x0 + w * (0.25 + k * 0.25)} ${y + 16 * o}) scale(${0.36 * o})`}>
                      <ScrewArt turn={t * 3 + k} />
                    </g>
                  ))}
                  <rect x={x0 - 6 * o} y={y + 18 * o} width={w + 12 * o} height={h * (1 + 0.12 * o)} rx={5} fill={PASTEL[(i + r * 3) % 10]} stroke={BARK} strokeWidth={3.4} />
                  <path d={`M${(x0 + x1) / 2 - 22} ${y + 18 * o + h * 0.5}h44`} stroke="#a86f1c" strokeWidth={9} strokeLinecap="round" />
                </g>
              );
            }),
          )}
          {[...Array(14)].map((_, i) => {
            const a = sc0 + 0.12 + i * 0.085,
              p = pr(t, a, a + 0.62, lin),
              c = COLS[(i * 3) % 10],
              tx = 480 + ((i * 5) % 14) * 92,
              ty = 960 + (i % 3) * 44;
            if (p <= 0) return null;
            const [x, y] = toss(p, [(c[0] + c[1]) / 2, 700], [tx, ty], 240);
            return p < 1 ? (
              <g key={i} transform={`translate(${x} ${y}) rotate(${p * 720}) scale(1.0)`}>
                <ScrewArt />
              </g>
            ) : (
              <Helper key={i} t={t} id="screw" x={tx} y={ty} s={1.12} seed={i} feel={i % 3 ? 'joy' : 'smile'} arms={i % 2 ? 'cheer' : 'wave'} up={Math.abs(Math.sin(t * 6 + i * 0.7)) * 16} turn={t * 4} />
            );
          })}
          <Robot t={t} pose="shocked" x={250} y={1150} h={760} plaster mood={t > vit + 0.3 ? 'happy' : 'wide'} lx={0.8} a={sn(t, 0.9) * 2} />
        </Place>
      )}
      <Sign t={t} a={vit - 0.05} b={lit0 + 0.3} x={960} y={170} s={78} c={HUE.screw} ic={<Icon id="screw" s={0.95} />}>
        Vitamins and minerals
      </Sign>
      <Iris id="i13" t={t} a={lit0} x={960} y={760} c="#a9ece0">
        <Place id="toolroom" v={v2} d={1}>
          <Behind id="b7" y={888}>
            <Robot t={t} pose="bend" x={560} y={1200} h={900} plaster mood={t > little + 0.1 ? 'wide' : 'calm'} lx={0.8} ly={0.4} />
          </Behind>
          <g transform="translate(1060 1010)" stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
            <ellipse cy={6} rx={190} ry={18} fill={NAVY} opacity={0.16} stroke="none" />
            <path d="M-150 0Q-160 -110 -110 -150H110Q160 -110 150 0Z" fill="url(#cBlue)" />
            <circle cy={-74} r={60} fill="#fff" />
            {[...Array(9)].map((_, i) => (
              <path key={i} d="M0 -52V-40" strokeWidth={5} transform={`translate(0 -74) rotate(${-120 + i * 30})`} />
            ))}
            <path d="M0 6V-44" stroke="#ee5f4c" strokeWidth={8} strokeLinecap="round" transform={`translate(0 -74) rotate(${-120 + 5 * hop(t, little + 0.02, 1, 0.3) + (t > little ? 2 : 0)})`} />
            <circle cy={-74} r={9} fill={NAVY} />
            <path d="M-16 -150V-172H16V-150" fill="url(#cSteel)" />
            <path d="M-190 -196H190Q170 -166 90 -166H-90Q-170 -166 -190 -196Z" fill="url(#cSteel)" />
          </g>
          <Helper t={t} id="screw" x={1060} y={812 + drop(t, little - 0.3, 620)} s={0.86} feel={t > little + 0.1 ? 'proud' : 'wow'} arms={t > little + 0.1 ? 'hip' : 'cheer'} sq={splat(t, little)} />
          <Twinkle t={t} a={little} x={1060} y={770} r={110} c="#fff" />
        </Place>
        <Pop t={t} a={little} b={but + 0.2} x={1440} y={300} s={104} c="#8ff0e2" edge={NAVY} r={5}>
          just a little
        </Pop>
      </Iris>
      <Iris id="i14" t={t} a={but} x={960} y={400} c="#fff">
        <Place id="brickroom" v={v3} d={1}>
          <g transform={`translate(${wob * 3} 0)`}>
            <g transform={`rotate(${wob * 0.5} 960 560)`}>
              <Robot t={t} pose={t > strong - 0.05 ? 'serve' : 'shocked'} x={960} y={556 - hop(t, strong, 60)} h={400} plaster mood={t > strong ? 'happy' : 'wide'} a={-wob * 1.6} shade={false} />
              <rect x={540} y={548} width={840} height={52} rx={12} fill="url(#cWood)" stroke={BARK} strokeWidth={6} />
              <path d="M580 566H1330M620 582H1200" stroke="#7a4a22" strokeWidth={4} opacity={0.4} strokeLinecap="round" />
            </g>
          </g>
          {bones.map((x, i) => (
            <g key={x} transform={`translate(${x} 984) rotate(${wob * (i ? 1 : 0.8)})`}>
              <ellipse cy={14} rx={90} ry={12} fill={BARK} opacity={0.2} />
              <Bone l={370} w={104} />
              <g transform="translate(0 -200)">
                <Mug t={t} s={1.7} feel={t > strong ? 'proud' : 'worry'} />
              </g>
            </g>
          ))}
          {bones.map((x, i) => (
            <g key={x} transform={`translate(${mix(i ? 1760 : 160, x, pr(t, cal - 0.25, cal + 0.1, eo)) + wob * 2.4} ${538 + spin * 58}) scale(1.35)`}>
              <ScrewArt turn={spin * 22} />
              <Mug t={t} y={-46} s={0.62} feel="joy" />
            </g>
          ))}
          <Twinkle t={t} a={strong - 0.02} x={650} y={560} r={150} c="#fff" />
          <Twinkle t={t} a={strong - 0.02} x={1270} y={560} r={150} c="#fff" />
        </Place>
        <Sign t={t} a={cal + 0.05} b={vc + 0.2} x={960} y={850} s={72} c={HUE.screw} ic={<Icon id="screw" s={0.85} />}>
          Calcium
        </Sign>
      </Iris>
      <Iris id="i15" t={t} a={vc} x={960} y={600} c="#ffd07a">
        <Place id="site" v={v4} d={1}>
          <Clouds t={t} y={120} n={3} c="#fff" o={0.75} />
          <Upstairs t={t} mood={t > fight ? 'laugh' : 'worry'} />
          {[...Array(6)].map((_, i) => {
            const inn = pr(t, vc - 0.1 + i * 0.05, fight + i * 0.035, lin),
              d = t - (fight + i * 0.035),
              x0 = -120 - i * 60,
              x1 = 560 - (i % 3) * 26,
              x = d > 0 ? x1 - 900 * d * (0.7 + rnd(i) * 0.5) : mix(x0, x1, inn),
              y = 1010 - (i % 3) * 62 - (d > 0 ? 900 * d * (0.7 + rnd(i * 3) * 0.6) - 1100 * d * d : Math.abs(Math.sin(t * 9 + i)) * 40);
            return <Germ key={i} t={t} x={x} y={y} s={1.15} seed={i} feel={d > 0 ? 'wow' : 'cross'} a={d > 0 ? -d * 600 : 0} />;
          })}
          {/* the shield: a slice of orange */}
          <g transform={`translate(${mix(1300, 720, pr(t, C - 0.35, C, eo)) + hop(t, fight, 26, 0.3)} 850) scale(${popIn(t, C - 0.35, 0.35)}) rotate(${mix(260, 0, pr(t, C - 0.35, C + 0.1, eo))})`}>
            <circle r={176} fill="url(#cOrange)" stroke="#a84e08" strokeWidth={9} />
            <circle r={150} fill="#fff1cf" />
            {[...Array(8)].map((_, i) => (
              <path key={i} d="M0 -14L-46 -118Q0 -150 46 -118Z" fill="#ffb347" stroke="#ff8f1c" strokeWidth={5} strokeLinejoin="round" transform={`rotate(${i * 45})`} />
            ))}
            <circle r={52} fill="#fff" stroke={HUE.screw} strokeWidth={9} />
            <text y={27} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={78} fill="#12766d">
              C
            </text>
          </g>
          <Helper t={t} id="screw" x={mix(1500, 940, pr(t, C - 0.35, C, eo))} y={1030} s={2.1} flip feel={t > fight ? 'proud' : 'cross'} arms="push" />
          {t > fight && t < fight + 0.5 && [0, 1, 2].map((i) => <circle key={i} cx={690} cy={850} r={190 + (t - fight - i * 0.08) * 500} fill="none" stroke="#ffb347" strokeWidth={16} opacity={cl(1 - (t - fight) * 2.2)} />)}
        </Place>
        <Sign t={t} a={C - 0.1} b={go + 0.2} x={470} y={170} s={80} c={HUE.screw} ic={<Icon id="screw" s={0.92} />}>
          Vitamin C
        </Sign>
      </Iris>
      <Iris id="i16" t={t} a={go} x={800} y={560} c="#c8efb0">
        <Table t={t} v={v5} id="6" behind={<Robot t={t} pose="walk" x={500} y={1050} h={740} step={(t - go) * 2.2} go={0.7} plaster mood={t > lands[2] ? 'heart' : 'happy'} lx={t > lands[0] ? 0.7 : 0} ly={t > lands[2] ? 0.4 : -0.6} />}>
          <Plate t={t} x={1240} y={840} s={1.14} f={{rice: kf(t, [[lands[0], 2.6], [lands[0] + 0.6, 1.8]]), ghee: 1, dal: 1, spinach: t > lands[0] ? popIn(t, lands[0], 0.3) : 0, curd: t > lands[1] ? popIn(t, lands[1], 0.3) : 0, orange: t > lands[2] ? popIn(t, lands[2], 0.3) : 0}} steam={0.8} hot={lands.map((a, i) => (t > a && t < a + 0.32 ? foods[i] : '')).join('') || undefined} />
          {foods.map((id, i) => {
            const land = lands[i],
              lv = land - 0.4,
              g = (q: number): P => [500 + Math.cos(q * 5.4 + i * 2.09) * 250, 285 - Math.abs(Math.sin((q * 5.4 + i * 2.09) / 2)) * 80];
            if (t > land) return <Twinkle key={id} t={t} a={land} x={1240 + SPOT[id as 'curd'][0] * 1.14} y={820 + SPOT[id as 'curd'][1] * 1.14} r={130} c="#fff" />;
            const [x, y] = t < lv ? g(t) : toss((t - lv) / 0.4, g(lv), [1240 + SPOT[id as 'curd'][0] * 1.14, 850 + SPOT[id as 'curd'][1] * 1.14], 160);
            return <Bare key={id} t={t} id={id} x={x} y={y} s={1.3} a={t < lv ? sn(t, 0.9, i * 0.3) * 24 : (t - lv) * 700} sh={false} feel="joy" seed={i} />;
          })}
        </Table>
      </Iris>
    </g>
  );
};
/* 7  And who sweeps? Roughage, the tough part of plants ... Water carries things in and out. */
const DOOR: P = [1500, 800];
const RoundDoor: React.FC<{t: number; open: number; stuck: number}> = ({t, open, stuck}) => (
  <g transform={`translate(${DOOR[0] + Math.sin(t * 46) * stuck * 7} ${DOOR[1]})`} stroke={BARK} strokeWidth={6} strokeLinejoin="round">
    <circle r={172} fill="url(#cBrass)" />
    <clipPath id="hole">
      <circle r={146} />
    </clipPath>
    <circle r={146} fill="#aee3fb" />
    <g clipPath="url(#hole)" stroke="none">
      <circle cx={52} cy={-58} r={40} fill="#ffe27a" />
      <path d="M-160 46Q-60 -10 30 44T170 30V170H-160Z" fill="#8fd05a" />
      <path d="M-160 88Q-20 40 170 96V170H-160Z" fill="#66b43c" />
    </g>
    <g transform={`translate(146 0) scale(${Math.max(0.12, 1 - open * 1.5)} 1) skewY(${open * 10}) translate(-146 0)`}>
      <circle r={146} fill="url(#cWood)" />
      <path d="M-84 -116V116M-28 -142V142M28 -142V142M84 -116V116" strokeWidth={4} opacity={0.45} />
      <circle cx={-104} r={15} fill="url(#cBrass)" />
      <g transform="translate(0 -20)" strokeWidth={5}>
        <path d="M0 0Q-26 44 -44 74L-16 66L-6 90Q8 44 0 0Q10 44 26 90L36 64L62 70Q32 40 0 0Z" fill="#ee5f4c" />
        <path d="M0 0Q-66 -56 -82 -10Q-80 40 0 0Q66 -56 82 -10Q80 40 0 0Z" fill="#ff8f7c" />
        <circle r={17} fill="#ee5f4c" />
      </g>
    </g>
  </g>
);
const Stream: React.FC<{t: number; y: number; h: number; v: number}> = ({t, y, h, v}) => {
  const off = (((t * v) % 160) + 160) % 160;
  const wave = (y0: number) => `M${-320 + off} ${y0}` + [...Array(17)].map(() => 'q40 -16 80 0t80 0').join('');
  return (
    <g>
      <path d={wave(y) + `V${y + h}H-320Z`} fill="#6cc4f0" opacity={0.9} />
      <path d={wave(y)} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={wave(y + h * 0.45)} stroke="#c9ecfb" strokeWidth={6} fill="none" strokeDasharray="70 90" strokeLinecap="round" />
      <path d={wave(y + h * 0.78)} stroke="#2b86cf" strokeWidth={5} fill="none" strokeDasharray="50 110" strokeLinecap="round" opacity={0.6} />
    </g>
  );
};
const S7: React.FC<T> = ({t}) => {
  const who = wd(7, 'who'),
    ro = wd(7, 'Roughage'),
    tough = wd(7, 'tough'),
    pl = wd(7, 'plants'),
    sw = wd(7, 'It') - 0.12,
    left = wd(7, 'leftovers'),
    out = wd(7, 'out'),
    wa = wd(7, 'Water') - 0.15,
    inn = wd(7, 'in'),
    out2 = wd(7, 'out', 2);
  const v1 = knock(fly(t, [[L(7) - 0.4, 720, 760, 1.5], [who + 0.4, 800, 740, 1.36], [ro + 0.4, 980, 640, 1.08], [sw + 0.5, 950, 640, 1.12]]), t, pl, 14);
  const v2 = knock(fly(t, [[sw, 660, 700, 1.4], [left - 0.1, 1150, 700, 1.34], [out + 0.3, 1230, 720, 1.42], [wa + 0.5, 1200, 720, 1.3]]), t, out - 0.3, 12);
  const v3 = fly(t, [[wa, 960, 700, 1.3], [inn, 960, 640, 1.08], [LE(7) + 0.7, 960, 640, 1.16]]);
  const p = pr(t, ro + 0.05, pl - 0.35, lin),
    done = t > pl - 0.35,
    open = pr(t, out - 0.28, out - 0.08, eo),
    stuck = t > left && t < out - 0.3 ? 1 : 0,
    bx = mix(430, 1080, pr(t, sw, left - 0.05, lin)),
    sweep = t < left - 0.05 ? Math.sin((t - sw) * 13) * 20 : t < out - 0.3 ? 0 : Math.sin(Math.min(1, (t - out + 0.3) * 3) * Math.PI) * 34;
  const bed: [number, number, number][] = [[660, 960, 1.6], [780, 1010, 1.9], [900, 962, 1.5], [1010, 1015, 1.7], [560, 1015, 1.7]];
  return (
    <g>
      <Paint />
      {t < sw + 0.55 && (
        <Place id="tunnel" v={v1} d={1}>
          <Robot t={t} pose="bend" x={300} y={1040} h={640} plaster mood={t > ro ? 'wide' : 'calm'} lx={0.6} ly={t > ro ? -0.4 : 0.6} />
          {bed.map(([x, y, s], i) => (
            <g key={i}>
              <Dust t={t} x={x - (t > ro ? 40 * pr(t, ro, ro + 0.6) : 0)} y={y - hop(t, ro + i * 0.05, 50, 0.35)} s={s * (1 + sn(t, 1.6, i * 0.2) * 0.04)} seed={i} feel={t > pl ? 'worry' : t > ro ? 'wow' : 'sleep'} />
              {t < ro &&
                [0, 1].map((k) => {
                  const q = (t * 0.7 + i * 0.27 + k * 0.5) % 1;
                  return (
                    <text key={k} x={x + 40 + q * 40} y={y - 70 * s - q * 90} fontFamily={fontFamily} fontWeight={800} fontSize={30 + q * 26} fill="#7a5bb0" opacity={Math.sin(q * Math.PI)}>
                      z
                    </text>
                  );
                })}
            </g>
          ))}
          {t > ro && <Glow x={1270} y={760} r={420} c="#e6ffc4" o={0.8 * cl(p * 2)} />}
          {/* leaves, whole grain and peel give their tough parts */}
          {(['spinach', 'wheat', 'carrot', 'orange'] as FoodId[]).map((id, i) => (
            <Food key={id} t={t} id={id} x={[1110, 1430, 1560, 1690][i] + (i ? 0 : -10)} y={[890, 985, 940, 985][i] + 500 * (1 - popIn(t, ro - 0.1 + i * 0.08, 0.4))} s={1.15} seed={i} feel="joy" arms="cheer" up={hop(t, ro + 0.35 + i * 0.3, 60) + hop(t, pl, 50)} />
          ))}
          {!done && t > ro && (
            <g transform={`translate(1270 ${1030 - 24 * 1.95}) scale(1.95)`}>
              <BroomArt p={p} />
            </g>
          )}
          {done && <Helper t={t} id="broom" x={1270} y={1030} s={1.95} feel={t > pl ? 'proud' : 'smile'} arms={t > pl ? 'hip' : 'cheer'} up={hop(t, pl - 0.3, 60, 0.3)} sq={splat(t, pl)} lean={sn(t, 0.9) * 4} />}
          <Twinkle t={t} a={pl} x={1270} y={760} r={280} n={12} c="#fff" />
        </Place>
      )}
      <Sign t={t} a={ro + 0.1} b={sw + 0.3} x={960} y={155} s={92} c={HUE.broom} ic={<Icon id="broom" s={1.05} />}>
        Roughage
      </Sign>
      <Pop t={t} a={tough} b={sw + 0.3} x={730} y={340} s={92} c="#c9ef8a" edge="#1f5220" r={-7}>
        tough parts
      </Pop>
      <Iris id="i17" t={t} a={sw} x={600} y={700} c="#c8efb0">
        <Place id="tunnel" v={v2} d={1}>
          <RoundDoor t={t} open={open} stuck={stuck} />
          <Robot t={t} pose="walk" x={bx - 290} y={1010} h={560} step={t < left ? (t - sw) * 3 : 0} go={t < left ? 1 : 0.2} plaster mood={t > out - 0.2 ? 'happy' : 'calm'} lx={0.8} />
          {[...Array(8)].map((_, i) => {
            const go = out - 0.16 + i * 0.045,
              q = pr(t, go, go + 0.34, ei),
              x0 = bx + 190 + (i % 4) * 58,
              y0 = 1000 - Math.floor(i / 4) * 62 - Math.abs(Math.sin(t * 8 + i * 1.7)) * (t < left ? 30 : 6);
            if (q >= 1) return null;
            const [x, y] = toss(q, [x0, y0], [DOOR[0], DOOR[1] + 30], 70);
            return <Dust key={i} t={t} x={x} y={y} s={mix(1.5, 0.25, q)} seed={i} feel={t < left ? 'wow' : 'worry'} a={t < left ? t * 320 + i * 40 : q * 500} />;
          })}
          <Helper t={t} id="broom" x={bx} y={1020} s={1.7} go={t < left ? 1 : 0} pace={3} feel={stuck ? 'cross' : t > out ? 'proud' : 'joy'} arms={stuck ? 'hip' : 'cheer'} lean={sweep} up={stuck ? Math.abs(Math.sin(t * 14)) * 9 : 0} />
          {t < left && [0, 1, 2].map((i) => <path key={i} d={`M${bx - 110 - i * 46} ${1000 - i * 24}q-26 -30 -60 -14`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8 - i * 0.2} />)}
          <Poof t={t} a={out + 0.1} x={DOOR[0]} y={DOOR[1]} r={120} n={9} c="#fff" />
          <Twinkle t={t} a={out + 0.3} x={DOOR[0]} y={DOOR[1]} r={230} n={10} c="#fff" />
        </Place>
        <Sign t={t} a={out} b={wa + 0.2} x={1250} y={170} s={84} c={HUE.broom}>
          Out!
        </Sign>
      </Iris>
      <Iris id="i18" t={t} a={wa} x={960} y={800} c="#8fd0f5">
        <Place id="tunnel" v={v3} d={1}>
          <Robot t={t} pose="ask" x={960} y={850} h={500} plaster mood="happy" lx={sn(t, 1.3) * 0.9} nod={sn(t, 1.3) * 5} />
          <Stream t={t} y={835} h={96} v={260} />
          {(['light', 'brick', 'screw', 'light', 'brick'] as HelperId[]).map((id, i) => (
            <Helper
              key={i}
              t={t}
              id="water"
              x={(t - wa) * 330 + 700 - i * 330}
              y={905 + sn(t, 0.7, i * 0.3) * 8}
              s={1.35}
              go={1}
              seed={i}
              arms="up"
              feel="joy"
              top={
                <g transform={`rotate(${sn(t, 0.8, i * 0.2) * 7}) scale(.85)`}>
                  {id === 'light' ? <BulbArt /> : id === 'brick' ? <BrickArt /> : <ScrewArt />}
                  <Mug t={t} y={id === 'light' ? -74 : id === 'brick' ? -34 : -48} s={id === 'screw' ? 0.62 : 1.05} feel="joy" />
                </g>
              }
            />
          ))}
          <Stream t={t} y={975} h={160} v={-300} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Helper key={i} t={t} id="water" x={1180 - (t - wa) * 360 + i * 340} y={1056 + sn(t, 0.7, i * 0.3 + 0.4) * 8} s={1.15} flip go={1} seed={i + 5} arms="up" feel="smile" top={<g transform={`rotate(${sn(t, 0.8, i * 0.2) * 7})`}><Dust t={t} x={0} y={0} s={0.95} seed={i} feel="wow" /></g>} />
          ))}
        </Place>
        <Sign t={t} a={wa + 0.12} b={LE(7) + 1} x={960} y={155} s={88} c={HUE.water} ic={<Icon id="water" s={0.8} />}>
          Water
        </Sign>
        <Sign t={t} a={inn - 0.1} x={330} y={310} s={76} c={HUE.water} ic={<path transform="scale(.85) translate(-8 -6)" d="M-36 -46H4V-72L48 -34L4 4V-22H-36Z" fill={HUE.water} stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />}>
          in
        </Sign>
        <Sign t={t} a={out2 - 0.1} x={1590} y={310} s={76} c={HUE.water} ic={<path transform="scale(.85) translate(-8 -6)" d="M36 -46H-4V-72L-48 -34L-4 4V-22H36Z" fill="#b9ab9d" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />}>
          out
        </Sign>
      </Iris>
    </g>
  );
};

/* 8  So which food is best? None of them ... in the right amounts. That is a balanced diet. */
const SLOTS: P[] = [[560, 945], [722, 772], [960, 690], [1198, 822], [1370, 945], [960, 958]];
const RIVALS: FoodId[] = ['rice', 'dal', 'orange', 'spinach', 'milk', 'fish'];
/** a thirsty plant. up: 0 droops, 1 stands and flowers */
const Plant: React.FC<{t: number; x: number; y: number; up: number}> = ({t, x, y, up}) => {
  const b = (1 - up) * 46 + sn(t, 2.2) * 4;
  return (
    <g transform={`translate(${x} ${y})`} stroke={BARK} strokeWidth={5} strokeLinejoin="round">
      <ellipse cy={2} rx={66} ry={10} fill={BARK} opacity={0.2} stroke="none" />
      {[-0.55, 0, 0.55].map((d, i) => (
        <g key={i} transform={`translate(${d * 34} -78) rotate(${d * 48 + (d < 0 ? -1 : 1) * b})`}>
          <path d={`M0 0Q${up * 6} -50 0 ${-96 - (i === 1 ? 34 : 0)}`} stroke={up > 0.5 ? '#3f8f2b' : '#a59a4b'} strokeWidth={9} fill="none" strokeLinecap="round" />
          <Leaf x={0} y={-40} a={-58} l={48} w={14} f={up > 0.5 ? 'cLeaf' : 'cRoti'} />
          <Leaf x={0} y={-52} a={58} l={48} w={14} f={up > 0.5 ? 'cLeaf2' : 'cRoti'} />
          <g transform={`translate(0 ${-96 - (i === 1 ? 34 : 0)}) scale(${0.35 + 0.75 * up})`}>
            {[...Array(6)].map((_, k) => (
              <ellipse key={k} cy={-24} rx={14} ry={20} fill={up > 0.5 ? ['#ff8f7c', '#ffd34d', '#c79bf2'][i] : '#c9b48a'} strokeWidth={4} transform={`rotate(${k * 60})`} />
            ))}
            <circle r={14} fill="#ffe27a" strokeWidth={4} />
          </g>
        </g>
      ))}
      <path d="M-52 -84H52L38 0H-38Z" fill="url(#cClay)" />
      <rect x={-60} y={-98} width={120} height={24} rx={8} fill="url(#cClay)" />
    </g>
  );
};
const S8: React.FC<T> = ({t}) => {
  const a0 = L(8) - 0.4,
    best = wd(8, 'best'),
    none = wd(8, 'None'),
    en = wd(8, 'Energy'),
    pro = wd(8, 'proteins'),
    vit = wd(8, 'vitamins'),
    min = wd(8, 'minerals'),
    ro = wd(8, 'roughage'),
    wa = wd(8, 'water'),
    all = wd(8, 'all'),
    home = en - 0.24,
    amt = wd(8, 'in') - 0.08,
    right = wd(8, 'right'),
    am = wd(8, 'amounts'),
    bal = wd(8, 'That') - 0.14,
    word = wd(8, 'balanced');
  const v1 = knock(fly(t, [[a0, 960, 640, 1.34], [best, 960, 580, 1.1], [home + 0.4, 960, 600, 1.2]]), t, none + 0.18, 24);
  const v2 = knock(
    fly(t, [[home, 930, 600, 1.1], [en + 0.35, 930, 610, 1.1], [pro, 1120, 650, 1.22], [vit, 700, 650, 1.2], [min + 0.2, 700, 650, 1.22], [ro, 960, 700, 1.2], [wa, 740, 700, 1.22], [all - 0.1, 960, 580, 1.04], [amt + 0.4, 960, 580, 1.1]]),
    t,
    all,
    10,
  );
  const v3 = fly(t, [[amt, 960, 640, 1.08], [bal + 0.4, 1010, 680, 1.14]]);
  const v4 = fly(t, [[bal, 920, 600, 1.16], [word, 960, 566, 1.04], [LE(8) + 0.7, 960, 568, 1.06]]);
  const flat = pr(t, none - 0.02, none + 0.2, ei),
    dusk = pr(t, home, home + 0.1) * (1 - pr(t, en, en + 0.3)),
    dust = pr(t, ro + 0.05, ro + 0.5, ei);
  const set = (from: number, k: number) => mix(from, 1, pr(t, amt + 0.1, am, eio)) + Math.sin((t - amt) * 13 + k) * 0.12 * (1 - pr(t, right, am + 0.1));
  const team: [HelperId, number, number][] = [['light', 870, en], ['brick', 1520, pro], ['screw', 560, vit], ['screw', 690, min], ['broom', 1050, ro], ['water', 400, wa]];
  return (
    <g>
      <Paint />
      {t < home + 0.55 && (
        <Place id="dining" v={v1} d={1}>
          <Behind id="b8" d={TABLETOP}>
            <Robot t={t} pose="ask" x={1450} y={1150} h={680} flip plaster mood={t > none ? 'wide' : 'think'} nod={sn(t, 1.4) * 4} />
          </Behind>
          <Behind id="b9" y={890}>
            <Kid t={t} id="girlsit" x={470} y={888} gh={600} mood={t > none ? 'laugh' : 'happy'} lx={0.8} a={sn(t, 1.1) * 2} />
          </Behind>
          {/* a winners' stand that folds flat */}
          <g transform={`translate(960 946) scale(${1 + flat * 0.12} ${1 - flat * 0.93})`} stroke={NAVY} strokeWidth={7} strokeLinejoin="round">
            {([[-238, 172, '2', '#d5e1e8'], [238, 122, '3', '#e0a26a'], [0, 254, '1', '#ffd34d']] as [number, number, string, string][]).map(([x, h, n, c]) => (
              <g key={n}>
                <rect x={x - 122} y={-h} width={244} height={h} rx={8} fill={c} />
                <rect x={x - 122} y={-h} width={244} height={26} rx={8} fill="#fff" opacity={0.6} stroke="none" />
                <text x={x} y={-h / 2 + 40} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={90} fill={NAVY} stroke="none">
                  {n}
                </text>
              </g>
            ))}
          </g>
          {RIVALS.map((id, i) => {
            // each one jumps on to the next step, so nobody stays on top
            const u = Math.max(0, Math.min(t, none) - a0) / 0.46 + i,
              k = Math.floor(u),
              f = Math.min(1, (u - k) / 0.62),
              A = SLOTS[k % 6],
              B = SLOTS[(k + 1) % 6],
              [x0, y0] = toss(f, A, B, 90),
              q = pr(t, none, none + 0.3, eio),
              [x, y] = toss(q, [x0, y0], [430 + i * 212, 950], 60);
            return <Food key={id} t={t} id={id} x={x} y={y} s={1.45} seed={i} feel={t > none + 0.3 ? 'joy' : t > none ? 'wow' : k % 6 === 1 ? 'proud' : 'cross'} arms={t > none + 0.3 ? 'cheer' : k % 6 === 1 ? 'cheer' : 'push'} sq={splat(t, none + 0.3)} />;
          })}
          <Poof t={t} a={none + 0.18} x={700} y={945} r={150} c="#fff" />
          <Poof t={t} a={none + 0.18} x={1220} y={945} r={150} c="#fff" seed={3} />
        </Place>
      )}
      <Iris id="i19" t={t} a={home} x={960} y={560} c="#fff2c2" d={0.4}>
        <Place id="site" v={v2} d={1}>
          <Clouds t={t} y={120} n={3} c="#fff" o={0.75} />
        </Place>
        <rect width={1920} height={1080} fill="#8f86d6" opacity={0.42 * dusk} style={{mixBlendMode: 'multiply'}} />
        <Lit id="site" v={v2} d={1} x={960} y={560} r={1700} on={0.75 * pr(t, en - 0.02, en + 0.35)} />
        <Place id="site" v={v2} d={1} op={0}>
          <Upstairs t={t} mood={t > all ? 'laugh' : t > en ? 'happy' : 'worry'} />
          {ROOMS.map(([x, y, s], i) => (
            <g key={i}>
              {t > en && <Glow x={x} y={y + 60} r={200 * (s / 0.45)} c="#ffe27a" o={0.8 * pr(t, en, en + 0.2)} />}
              <Hang t={t} x={x} y={y} s={s} on={t > en ? 1 : 0} l={20} />
            </g>
          ))}
          <Wall x={1086} y={846} w={4} rows={5} bw={69} bh={36} n={kf(t, [[pro - 0.15, 0], [pro + 0.5, 20]], lin)} fallH={300} />
          {/* a loose plank: one screw for each end */}
          <g transform={`translate(330 592) rotate(${t > min ? 0 : t > vit ? Math.abs(Math.sin(t * 7)) * 6 : 10 + Math.sin(t * 9) * 9})`}>
            <rect x={-20} y={-20} width={330} height={36} rx={7} fill="url(#cWood)" stroke={BARK} strokeWidth={5} />
            {[vit, min].map((a, i) => t > a - 0.2 && (
              <g key={i} transform={`translate(${10 + i * 270} ${16 - (1 - pr(t, a - 0.2, a + 0.12)) * 180}) scale(.62)`}>
                <ScrewArt turn={t < a + 0.15 ? t * 30 : 0} />
              </g>
            ))}
          </g>
          {[0, 1, 2, 3].map((i) => dust < 1 && <Dust key={i} t={t} x={1150 + i * 76 + dust * 1100} y={1030 - (i % 2) * 44 - hop(t, ro + 0.05, 130, 0.5)} s={1.4} seed={i} a={dust * 700} feel={t > ro ? 'wow' : 'sleep'} />)}
          <Plant t={t} x={250} y={1040} up={t < wa ? 0 : pr(t, wa + 0.05, wa + 0.45, back)} />
          {t > wa - 0.05 && t < wa + 0.7 && <Sparks t={t} n={12} x={250} y={880} w={170} h={140} c="#8fd8ff" r={22} />}
          {team.map(([id, x, a], i) =>
            t < a - 0.3 ? null : (
              <Helper key={i} t={t} id={id} x={x} y={1045 + drop(t, a - 0.3, 900)} s={id === 'broom' ? 1.35 : 1.6} seed={i} feel={t > all - 0.1 ? 'joy' : t < a ? 'wow' : 'proud'} arms={t > all - 0.1 || t < a ? 'cheer' : id === 'broom' ? 'push' : 'hip'} sq={splat(t, a)} up={t > all ? Math.abs(Math.sin((t - all) * 9 + i * 0.5)) * 44 : 0} lean={id === 'broom' && t < ro + 0.7 ? Math.sin((t - ro) * 16) * 18 : 0} />
            ),
          )}
        </Place>
      </Iris>
      <Iris id="i20" t={t} a={amt} x={960} y={620} c="#fff" d={0.35}>
        <Place id="toolroom" v={v3} d={1}>
          <Behind id="b10" y={888}>
            <Robot t={t} pose="ask" x={560} y={1220} h={860} plaster mood={t > am ? 'happy' : 'think'} lx={0.9} ly={0.6} nod={3} />
          </Behind>
          <Plate t={t} x={1060} y={925} s={0.9} f={{rice: set(2, 0), ghee: 1, dal: set(0.5, 1), spinach: set(0.4, 2), curd: set(1.15, 3), orange: set(0.45, 4), roti: set(0.4, 5)}} />
          {(['light', 'brick', 'broom', 'screw', 'water'] as HelperId[]).map((id, i) => (
            <Helper key={id} t={t} id={id} x={[1445, 1560, 1675, 1490, 1615][i]} y={[950, 955, 960, 1045, 1050][i]} s={id === 'broom' ? 0.9 : 1.05} seed={i} feel={t > am ? 'joy' : 'wow'} arms={t > am ? 'cheer' : 'push'} flip lx={0.5} up={hop(t, am + i * 0.05, 40)} />
          ))}
          <Twinkle t={t} a={am} x={1060} y={900} r={360} n={12} c="#fff" />
        </Place>
        <Sign t={t} a={right - 0.05} b={bal + 0.2} x={1110} y={210} s={82} c={GOLD}>
          The right amounts
        </Sign>
      </Iris>
      <Iris id="i21" t={t} a={bal} x={960} y={500} c="#fff2c2" d={0.4}>
        <Place id="playground" v={v4} d={1}>
          <Clouds t={t} y={130} n={3} c="#fff" o={0.8} />
          <Kid t={t} id="girllaugh" x={1560} y={1040 - Math.abs(Math.sin((t - bal) * 6)) * 26} gh={560} mood="laugh" lx={-0.7} />
          <Robot
            t={t}
            pose="walk"
            x={mix(700, 990, pr(t, bal, LE(8) + 0.7, lin))}
            y={1040}
            h={620}
            step={(t - bal) * 2.2}
            plaster
            mood={t > word ? 'happy' : 'wide'}
            ly={t > word ? 0 : -0.9}
            top={
              <g transform={`rotate(${Math.sin((t - bal) * 8) * 13 * (1 - 0.75 * pr(t, word - 0.2, word + 0.2))})`}>
                <Plate t={t} x={0} y={-60} s={1.5} f={{rice: 1, ghee: 1, dal: 1, spinach: 1, curd: 1, orange: 1, roti: 1}} steam={1} cast={false} />
              </g>
            }
          />
          {(['light', 'brick', 'screw', 'broom', 'water'] as HelperId[]).map((id, i) => (
            <Helper key={id} t={t} id={id} x={[230, 400, 560, 1270, 1400][i] - (i < 3 ? 25 : 0)} y={1010 + (i % 2) * 36} s={id === 'broom' ? 1.05 : 1.35} seed={i} feel="joy" arms="cheer" up={Math.abs(Math.sin((t - bal) * 8 + i * 0.6)) * 40} />
          ))}
        </Place>
        <Sign t={t} a={word - 0.08} x={960} y={150} s={84} c={GOLD}>
          Balanced diet
        </Sign>
        <Confetti t={t} a={word} x={500} y={700} n={60} />
        <Confetti t={t} a={word} x={1420} y={700} n={60} seed={7} />
      </Iris>
    </g>
  );
};

/* 9  The robot puts down its first balanced diet ... for the first time, the robot is hungry. */
const FULL: Fill = {rice: 1, ghee: 1, dal: 1, spinach: 1, curd: 1, orange: 1, roti: 1};
const S9: React.FC<T> = ({t}) => {
  const a0 = L(9) - 0.4,
    down = wd(9, 'down'),
    five = wd(9, 'Five') - 0.2,
    smell = wd(9, 'smell'),
    then = wd(9, 'Then') - 0.15,
    din = wd(9, 'dinner'),
    plug = wd(9, 'plug'),
    and = wd(9, 'And', 2) + 0.1,
    first = wd(9, 'first', 2),
    hun = wd(9, 'hungry'),
    gift = hun + 1.7,
    slide = gift + 0.75,
    rec = hun + 4.5;
  const v1 = knock(fly(t, [[a0, 760, 600, 1.2], [down, 1030, 640, 1.2], [five + 0.4, 1130, 700, 1.38]]), t, down, 12);
  const v2 = fly(t, [[five, 960, 620, 1.04], [smell - 0.3, 960, 620, 1.05], [smell + 0.4, 930, 624, 1.065], [then + 0.4, 925, 624, 1.08]]);
  const v3 = knock(fly(t, [[then, 900, 560, 1.04], [din, 930, 590, 1.08], [plug, 930, 580, 1.09], [and + 0.5, 935, 578, 1.11]]), t, plug, 6);
  const v4 = fly(t, [[and, 960, 540, 1.0], [hun, 960, 500, 1.16], [gift + 0.5, 960, 500, 1.2]]);
  const v5 = fly(t, [[gift, 960, 640, 1.24], [slide + 0.7, 960, 600, 1.12], [rec, 960, 560, 1.04], [LE(9) + 9, 960, 560, 1.08]]);
  const q = pr(t, down - 0.45, down, ei),
    [hx, hy] = spot('serve', 700, 1150, 720, 905, 690);
  const [px, py] = toss(q, [hx, hy - 6], [1170, 898], 90);
  const lits = [0, 1, 2, 3, 4].map((i) => wd(9, 'Five') + i * 0.3),
    PART = ['rice', 'dal', 'spinach', 'orange', 'roti'];
  const now = lits.reduce((n, a, i) => (t > a ? i : n), -1),
    hot = t > smell - 0.05 ? 'rice' : now >= 0 ? PART[now] : undefined;
  const crew: [HelperId, number, number, number[]][] = [['light', 1370, 800, [0, 4]], ['brick', 1520, 800, [1]], ['broom', 1660, 800, [2]], ['screw', 1440, 960, [3]], ['water', 1580, 965, [4]]];
  const growl = t > hun - 0.1 && t < hun + 0.9 ? Math.sin(t * 60) * 5 : 0;
  const sl = pr(t, slide - 0.45, slide + 0.15, eo),
    glad = t > slide + 0.05;
  return (
    <g>
      <Paint />
      {t < five + 0.55 && (
        <Place id="dining" v={v1} d={1}>
          <Behind id="b11" d={TABLETOP}>
            <Robot t={t} pose="serve" x={700 - 260 * (1 - pr(t, a0, down - 0.6, eo))} y={1150 - Math.abs(Math.sin((t - a0) * 7)) * 16 * (1 - pr(t, down - 0.7, down - 0.6))} h={720} plaster mood={t > down ? 'happy' : 'calm'} lx={0.8} ly={0.5} />
          </Behind>
          <Behind id="b12" y={912}>
            <Kid t={t} id="girlsit" x={1338} y={908 - hop(t, down, 30)} gh={690} mood={t > down ? 'happy2' : 'happy'} lx={-0.7} ly={t > down ? 0.4 : 0} />
          </Behind>
          <g transform={`translate(${px - (q > 0 ? 0 : 260 * (1 - pr(t, a0, down - 0.6, eo)))} ${py}) scale(${mix(0.42, 0.5, q)}) rotate(${(1 - q) * sn(t, 0.8) * 5})`}>
            <Plate t={t} x={0} y={0} f={FULL} steam={1} cast={q >= 1} />
          </g>
          <Twinkle t={t} a={down} x={1170} y={880} r={240} n={12} c="#fff" />
        </Place>
      )}
      <Sign t={t} a={wd(9, 'balanced') - 0.05} b={five + 0.2} x={700} y={160} s={78} c={GOLD}>
        Balanced diet
      </Sign>
      <Iris id="i22" t={t} a={five} x={960} y={720} c="#fff2c2" d={0.4}>
        <Table t={t} v={v2} id="9a" behind={<Robot t={t} pose="serve" x={400} y={1010} h={820} plaster mood={t > smell ? 'heart' : 'happy'} lx={0.7} ly={0.7} />}>
          {t > smell - 0.1 && <Glow x={790} y={660} r={420} c="#fff2a2" o={0.8 * pr(t, smell - 0.1, smell + 0.2)} />}
          <Plate t={t} x={800} y={850} s={1.22} f={FULL} hot={hot} steam={t > smell - 0.2 ? 1.2 : 0.7} />
          {t > lits[0] && t < lits[1] && <Glow x={800 + SPOT.curd[0] * 1.22} y={850 + SPOT.curd[1] * 1.22} r={150} c="#fff" o={0.7} />}
          <Bare t={t} id="water" x={1290} y={985} s={1.8} feel="joy" />
          {lits.map((a, i) => (
            <Twinkle key={i} t={t} a={a} x={800 + SPOT[PART[i] as 'dal'][0] * 1.22} y={830 + SPOT[PART[i] as 'dal'][1] * 1.22} r={130} c="#fff" />
          ))}
          {crew.map(([id, x, y, on], i) => (
            <Helper key={id} t={t} id={id} x={x} y={y} s={id === 'broom' ? 0.95 : 1.25} seed={i} feel={on.some((k) => t > lits[k]) ? 'joy' : 'smile'} arms={on.some((k) => t > lits[k]) ? 'cheer' : 'hip'} up={on.reduce((s, k) => s + hop(t, lits[k], 90, 0.42), 0)} lx={-0.8} />
          ))}
        </Table>
      </Iris>
      <Iris id="i23" t={t} a={then} x={960} y={620} c="#c9e4f3" d={0.45}>
        <Table t={t} v={v3} id="9b" behind={<Robot t={t} pose="serve" x={560} y={1060} h={920} plaster mood={t > plug - 0.1 ? 'sad' : t > din ? 'wide' : 'calm'} lx={0.8} ly={0.8} nod={t > plug ? 5 : 0} />}>
          <g transform={`rotate(${t < din ? Math.sin(t * 20) * 0.8 * pr(t, then + 0.5, din) : 0} 1120 940)`}>
            <Cloche t={t} x={1120} y={940} s={1.75} lift={t < din - 0.15 ? 0 : pr(t, din - 0.15, din + 0.45, eo) * 1.5 + pr(t, din + 0.5, plug + 0.2, ei) * 3}>
              <Napkin w={236} />
              <Plug t={t} x={14} y={-22} s={0.92} a={-4} zap={t > plug && t < plug + 0.5 ? 1 : 0} />
            </Cloche>
          </g>
        </Table>
      </Iris>
      <Iris id="i24" t={t} a={and} x={960} y={420} c="#c9e4f3" d={0.45}>
        <Place id="kitchen_blur" v={v4} d={0.5} />
        <g transform={`translate(960 540) scale(${v4.z}) translate(${-v4.cx} ${-v4.cy})`}>
          <Glow x={960} y={520} r={760} c="#fff6d8" o={0.8} />
          {/* what it is dreaming of */}
          {(['dal', 'orange', 'roti', 'rice', 'curd', 'spinach'] as FoodId[]).map((id, i) => {
            const g = t * 0.45 + (i / 6) * Math.PI * 2,
              p = popIn(t, and + 0.4 + i * 0.14, 0.5);
            return (
              <g key={id} transform={`translate(${960 + Math.cos(g) * 660} ${470 + Math.sin(g) * 270}) scale(${p})`}>
                <circle r={112} fill="#fff" opacity={0.78} />
                <circle r={112} fill="none" stroke="#9fd6f3" strokeWidth={7} />
                <path d="M-74 -46Q-52 -80 -14 -86" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" />
                <Bare t={t} id={id} x={0} y={58} s={1.15} sh={false} seed={i} feel={t > first ? 'joy' : 'smile'} />
              </g>
            );
          })}
          <Robot
            t={t}
            pose="longing"
            x={960 + growl}
            y={1330 - hop(t, hun, 24, 0.3)}
            h={1240}
            plaster
            mood={t > hun - 0.05 ? 'plate' : t > wd(9, 'robot', 2) ? 'wide' : 'sad'}
            lx={sn(t, 2.4) * 0.6}
            ly={-0.3}
            nod={sn(t, 2.4) * 3}
            ping={t > hun ? 1 : 0}
          />
        </g>
        <Motes t={t} n={24} c="#fff" o={0.7} />
        <Pop t={t} a={hun + 0.12} b={gift + 0.3} x={1420} y={930} s={150} c="#ffd34d" edge={NAVY} r={-6}>
          grrrumble
        </Pop>
      </Iris>
      <Iris id="i25" t={t} a={gift} x={960} y={620} c="#fff2c2">
        <Place id="dining" v={v5} d={1}>
          <Behind id="b13" d={TABLETOP}>
            <Robot t={t} pose="serve" x={600} y={1085 - hop(t, slide + 0.1, 40)} h={720} plaster mood={glad ? 'heart' : 'wide'} lx={0.8} ly={glad ? 0.3 : 0.6} nod={glad ? sn(t, 1.1) * 4 : 0} />
            <g transform={`translate(${spot('serve', 600, 1085 - hop(t, slide + 0.1, 40), 720, 362, 612).join(' ')}) scale(${popIn(t, slide + 0.35)})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
              <path d="M-66 -8Q0 26 66 -8L44 96L0 122L-44 96Z" fill="#fff" />
              <path d="M-50 14L-34 84L0 106L34 84L50 14" fill="none" stroke="#ee5f4c" strokeWidth={5} />
            </g>
          </Behind>
          <Behind id="b14" y={912}>
            <Kid t={t} id="girlsit" x={1338} y={908 - hop(t, slide - 0.45, 24)} gh={690} mood={glad ? 'laugh' : 'happy'} lx={-0.8} a={sn(t, 1.2) * 2} />
          </Behind>
          <Plate t={t} x={1290} y={904} s={0.42} f={FULL} steam={1} />
          <Plate t={t} x={mix(1080, 780, sl)} y={904} s={0.42} />
          <Twinkle t={t} a={slide + 0.1} x={780} y={890} r={190} n={12} c="#fff" />
          <Twinkle t={t} a={slide + 0.9} x={780} y={890} r={150} n={8} c="#fff" />
        </Place>
        <Motes t={t} n={24} c="#fff" o={0.6} />
      </Iris>
      <Recap t={t} a={rec} rows={['Carbohydrates and fats give energy.', 'Proteins help you grow and repair.', 'Vitamins and minerals protect. A little is enough.', 'Roughage sweeps out. Water carries.', 'A balanced diet has them all, in the right amounts.']} />
      {t > rec &&
        ([['light', 0], ['brick', 1], ['screw', 2], ['broom', 3], ['water', 3]] as [HelperId, number][]).map(([id, r], i) => (
          <Helper key={id} t={t} id={id} x={id === 'broom' ? 1500 : 1590} y={388 + r * 118} s={popIn(t, rec + 0.7 + i * 0.35) * (id === 'broom' ? 0.34 : 0.62)} seed={i} feel="joy" arms="cheer" up={Math.abs(Math.sin(t * 4 + i * 0.8)) * 16} />
        ))}
      {t > rec && <Plate t={t} x={1590} y={824} s={0.2 * popIn(t, rec + 2.4)} f={FULL} steam={1} cast={false} />}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, k: 'cut'},
  {C: S4, from: ['#bfe6f5', 960, 540]},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#a9ece0', 960, 540]},
  {C: S7, from: ['#c8efb0', 960, 640]},
  {C: S8, from: ['#fff2c2', 960, 540]},
  {C: S9, k: 'cut'},
];
