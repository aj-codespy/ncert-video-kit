// "Who Put Water in the Salad?"  One scene per line of script.txt.
import React from 'react';
import {Face, Glow, L, LE, Label, Layer, Motes, Place, Poof, Pop, Recap, Shimmer, Spark, Sparks, Star, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {AQUA, Blood, Bowl, Bubbles, Case, ChairBack, Doorway, Drip, Glass, Months, Paper, Push, Suit, Walkers, CORAL, CloudGuy, Clock, Count, Cube, Cut, Floater, Germ, H2O, Ion, Jar, Jug, Juice, LEAF, Lemon, Lettuce, Man, NAVY, Paint, PlantCell, Portrait, Ruler, Set, Shots, Sign, Slice, Splash, TapGuy, Taxi, Tiny, Tomato, Twin, Twinkle, Whistle, at, crossing, memX, popIn} from './cast';

type T = {t: number};
const line = (x: number) => x;
/** a jump from one place to another: up, over and down */
const hop = (t: number, a: number, b: number, p: P, q: P, h = 160): P => {
  const k = cl((t - a) / (b - a));
  return [mix(p[0], q[0], k), mix(p[1], q[1], k) - Math.sin(k * Math.PI) * h];
};

/* ---- the kitchen ---- */
const PANES = [[625, 165], [708, 165], [838, 165], [921, 165], [625, 283], [708, 283], [838, 283], [921, 283]];
const Behind: React.FC<{id: string; y?: number; children: any}> = ({id, y = 966, children}) => (
  <g>
    <clipPath id={id}>
      <rect x={-300} y={-900} width={2600} height={900 + y} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);
/* the salad with too much water in it */
const FLOAT: [number, number, number][] = [[-300, -40, 92], [-110, -74, 84], [90, -64, 92], [286, -34, 88], [-214, 34, 104], [14, 26, 112], [226, 48, 104], [-60, 92, 96]];
const Puddle: React.FC<{t: number; v: View; water: number; gasp: number; mood?: any; up?: number}> = ({t, v, water, gasp, mood = 'shock', up = 0}) => (
  <Set id="kitchen_blur" v={v}>
    {gasp > 0 && <Man t={t} id="gasp" x={mix(2050, 1300, gasp)} y={1500} gh={1370} mood={mood} lx={-0.6} ly={0.9} a={sn(t, 0.5) * 0.7 * gasp} shade={false} />}
    <Bowl t={t} x={740} y={760} w={1060} water={water}>
      {FLOAT.map(([x, y, r], i) => (
        <Slice key={i} x={x + sn(t, 3.4, rnd(i)) * 16 * water} y={y + 70 * (1 - water) + sn(t, 2.2, rnd(i * 3)) * 9 * water} r={r} f={0.42} a={sn(t, 3, rnd(i * 5)) * 5 * water} ring={i === 6 && water > 0.6}>
          {i === 5 && up > 0 && (
            <g transform="scale(1 2.1)">
              <Face t={t} r={70 * up} mood="worry" ly={-0.8} skin="#eef9c9" ink="#1c3527" />
            </g>
          )}
        </Slice>
      ))}
    </Bowl>
    {water > 0.9 && [0, 1, 2].map((i) => <Sparkle key={i} t={t} x={400 + i * 330} y={742 + i * 24} s={i} />)}
  </Set>
);
const Sparkle: React.FC<{t: number; x: number; y: number; s: number}> = ({t, x, y, s}) => <Spark x={x} y={y} r={26 * Math.abs(sn(t, 2.2, s * 0.31))} c="#ffffff" />;

/* 0  You cut a cucumber ... So where did it come from? */
const CHOP = [0.3, 0.85, 1.4, 1.95];
const S0: React.FC<T> = ({t}) => {
  const salt = wd(0, 'put') - 0.12,
    call = wd(0, 'By') - 0.1,
    your = wd(0, 'your') - 0.2,
    pud = wd(0, 'puddle'),
    no = wd(0, 'Nobody') - 0.12,
    so = wd(0, 'So') - 0.12,
    where = wd(0, 'where');
  const n = CHOP.filter((c) => t > c).length,
    near = Math.min(...CHOP.map((c) => Math.abs(t - c))),
    va = CHOP.reduce((v, c) => knock(v, t, c, 7, 0.25), fly(t, [[0, 800, 800, 1.5], [2.5, 740, 800, 1.72]])),
    cx0 = 800 - n * 30;
  const vb = fly(t, [[salt, 860, 540, 1.04], [call, 840, 640, 1.2]]),
    hand = at('sprinkle', 1010, 1040, 860, 34, 44);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s0"
        s={[
          [0, () => (
            <Set id="kitchen_blur" v={va}>
              <path d="M330 992H1230L1300 1100H250Z" fill="url(#pWood)" stroke="#7a4a20" strokeWidth={6} strokeLinejoin="round" />
              <path d="M250 1100H1300V1122H250Z" fill="#b9793f" stroke="#7a4a20" strokeWidth={5} />
              <path d="M380 1020H1190M350 1056H760M900 1060H1240" stroke="#b9793f" strokeWidth={4} opacity=".5" />
              {[0, 1, 2, 3, 4].map((i) => {
                const c = [-1, ...CHOP][i],
                  q = pr(t, c, c + 0.42, eo),
                  X = [330, 440, 560, 480, 640][i],
                  Y = [1046, 1012, 1050, 1076, 1024][i];
                if (t < c) return null;
                return <Slice key={i} x={mix(cx0 + 20, X, q)} y={mix(980, Y, q) - Math.sin(q * Math.PI) * 50} r={62} f={mix(1, 0.42, q)} a={(1 - q) * -160} />;
              })}
              <g strokeLinejoin="round">
                <ellipse cx={(cx0 + 1230) / 2} cy={1048} rx={(1230 - cx0) / 2} ry={12} fill="#7a4a20" opacity=".35" />
                <path d={`M${cx0} 922H1150Q1236 930 1240 982Q1236 1034 1150 1044H${cx0}Z`} fill="url(#pPeel)" stroke={LEAF} strokeWidth={6} />
                <path d={`M${cx0 + 40} 944H1130`} stroke="#9fdb95" strokeWidth={9} strokeLinecap="round" opacity=".8" />
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (cx0 + 90 + i * 60 < 1190 ? <path key={i} d={`M${cx0 + 80 + i * 60} ${970 + (i % 2) * 34}h26`} stroke="#1d6b3c" strokeWidth={5} strokeLinecap="round" /> : null))}
                <g transform={`translate(${cx0} 983) scale(.45 1)`}>
                  <circle r={62} fill="url(#pFlesh)" stroke={LEAF} strokeWidth={7} />
                  {[...Array(10)].map((_, i) => (
                    <ellipse key={i} cx={36} rx={9} ry={4} fill="#fbfde8" stroke="#a9c96a" strokeWidth={2} transform={`rotate(${i * 36})`} />
                  ))}
                </g>
              </g>
              {t < 2.4 && (
                <g transform={`translate(${cx0 + 16} ${1046 - Math.min(1, near / 0.2) * 150}) rotate(${-8 * Math.min(1, near / 0.2)})`} strokeLinejoin="round" stroke={NAVY} strokeWidth={6}>
                  <path d="M44 -70L190 6" strokeWidth={44} strokeLinecap="round" />
                  <path d="M44 -70L190 6" strokeWidth={31} strokeLinecap="round" stroke="#ff8f6b" />
                  <path d="M-46 -64L52 0V-150L-46 -214Z" fill="url(#pSteel)" />
                  <path d="M-46 -64L52 0V-14L-46 -78Z" fill="#fff" stroke="none" />
                </g>
              )}
              {CHOP.map((c, i) => (
                <Poof key={i} t={t} a={c} x={cx0 + 20} y={960} r={90} n={9} c="#dff5b6" seed={i} />
              ))}
            </Set>
          )],
          [salt, () => (
            <Set id="kitchen" v={vb}>
              <Behind id="c0b">
                <Man t={t} id="sprinkle" x={1010} y={1040} gh={860} mood="sly" lx={-0.8} ly={0.6} shade={false} a={sn(t, 0.32) * 0.6} />
              </Behind>
              <ellipse cx={hand[0]} cy={1016} rx={250} ry={46} fill="#fff" stroke={NAVY} strokeWidth={6} />
              {[[-130, 6], [-40, -8], [52, 4], [136, -4], [6, 20]].map(([x, y], i) => (
                <Slice key={i} x={hand[0] + x} y={1000 + y} r={62} />
              ))}
              {[...Array(46)].map((_, i) => {
                const a = salt + 0.25 + rnd(i) * 1.3,
                  d = t - a;
                if (d < 0) return null;
                const y = hand[1] + 30 + 1150 * d * d,
                  land = 990 + rnd(i * 3) * 24,
                  x = hand[0] + (rnd(i * 7) - 0.5) * (30 + 180 * cl(d));
                if (y < land) return <Cube key={i} x={x} y={y} r={11} a={d * 400 * (rnd(i) - 0.5)} />;
                const e = d - Math.sqrt((land - hand[1] - 30) / 1150);
                const up = i % 9 === 0 ? Math.max(0, 420 * e - 900 * e * e) : 0;
                return <Cube key={i} x={x + (up ? e * 160 : 0)} y={land - up} r={9} a={i * 31 + up * 3} />;
              })}
            </Set>
          ), 780, 300],
          [call, () => (
            <Set id="kitchen" v={fly(t, [[call, 1060, 560, 1.06], [your, 1160, 580, 1.16]])}>
              <Behind id="c0c">
                {[0, 1, 2].map((i) => {
                  const a = wd(0, 'sits') - 0.15 + i * 0.27,
                    q = pr(t, a, a + 0.38, back);
                  return <ChairBack key={i} x={mix(2250, [1888, 1762, 1636][i], q)} y={[946, 954, 948][i]} s={0.92} a={(1 - q) * 8} />;
                })}
                <Man t={t} id="call" x={1010} y={1000} gh={770} mood="laugh" lx={0.6} a={sn(t, 0.7) * 2.5} shade={false} />
              </Behind>
              <ellipse cx={560} cy={1016} rx={250} ry={46} fill="#fff" stroke={NAVY} strokeWidth={6} />
              {[[-130, 6], [-40, -8], [52, 4], [136, -4], [6, 20]].map(([x, y], i) => (
                <Slice key={i} x={560 + x} y={1000 + y} r={62} film={cl((t - call) / 2)} />
              ))}
              {[0, 1, 2].map((i) => (
                <Poof key={i} t={t} a={wd(0, 'sits') + 0.1 + i * 0.27} x={[1888, 1762, 1636][i]} y={940} r={90} n={8} c="#fff6e4" seed={i} />
              ))}
            </Set>
          ), 1010, 420],
          [your, () => <Puddle t={t} v={fly(t, [[your, 640, 720, 1.5], [pud - 0.7, 780, 610, 1.12], [no, 860, 600, 1.1]])} water={pr(t, your + 0.2, pud + 0.1, eio)} gasp={pr(t, pud - 0.7, pud - 0.2, back)} />, 700, 800],
          [no, () => {
            const v = fly(t, [[no, 860, 350, 1.55], [so, 930, 340, 1.66]]);
            const beat = [wd(0, 'added'), wd(0, 'any'), wd(0, 'water')];
            const j = (i: number) => (t > beat[i] && t < beat[i] + 0.3 ? -Math.sin(((t - beat[i]) / 0.3) * Math.PI) * 14 : 0);
            return (
              <Set id="kitchen" v={v}>
                <clipPath id="panes">
                  {PANES.map(([x, y], i) => (
                    <rect key={i} x={x} y={y} width={76} height={y > 200 ? 92 : 107} />
                  ))}
                </clipPath>
                <g clipPath="url(#panes)">
                  <CloudGuy t={t} x={712 + (t - no) * 10} y={262 + j(2)} s={0.78} mood={t > beat[2] ? 'happy2' : 'calm'} lx={t > beat[0] ? -0.9 : 0.8} />
                </g>
                <TapGuy t={t} x={822} y={574 + j(0)} s={0.62} mood="calm" lx={t > beat[1] ? 0.9 : -0.8} />
                <Jug t={t} x={1192} y={272 + j(1)} s={0.52} mood="calm" lx={t > beat[2] ? -0.9 : 0.6} />
                <Whistle t={t} x={890} y={500} s={0.8} />
                <Whistle t={t} x={1240} y={200} s={0.8} seed={1} />
                <Whistle t={t} x={800} y={225} s={0.7} seed={2} />
              </Set>
            );
          }, 960, 500],
          [so, () => <Puddle t={t} v={fly(t, [[so, 860, 600, 1.1], [where + 0.7, 850, 605, 1.12], [LE(0) - 0.35, 750, 740, 1.6], [LE(0) + 0.7, 745, 790, 7]])} water={1} gasp={1 - pr(t, where + 0.5, where + 0.85, ei)} mood="worry" up={popIn(t, where)} />, 740, 780],
        ]}
      />
      <Pop t={t} a={pud} b={no - 0.02} x={620} y={190} s={150} c="#ffffff" edge="#1f74c9" r={-4}>
        a puddle!
      </Pop>
      <Pop t={t} a={where} b={LE(0) + 0.1} x={640} y={180} s={118} c="#ffffff" edge="#1f74c9" r={-3}>
        from where?
      </Pop>
    </g>
  );
};

/* ---- the spa: its water moves, and the two signs stand there from the start ---- */
const POOL_L = 'M-100 830L345 684H782L455 1036H-100Z',
  POOL_R = 'M1142 684H1572L2020 800V1036H1466Z';
const Spa: React.FC<{t: number; v: View; children?: any; dusk?: number; signs?: boolean; rise?: number}> = ({t, v, children, dusk = 0, signs = true, rise = 0}) => (
  <Set id="spa" v={v}>
    <clipPath id="pools">
      <path d={POOL_L} />
      <path d={POOL_R} />
    </clipPath>
    <g clipPath="url(#pools)">
      <path d={POOL_R} fill="#1c8fc0" opacity={0.12 + rise * 0.1} />
      <Shimmer t={t} y0={700} y1={1040} n={56} c="#ffffff" o={0.6} />
    </g>
    {signs && (
      <g>
        <Sign t={t} x={262} y={690} s={0.7} kind="drop" />
        <Sign t={t} x={1668} y={690} s={0.7} kind="salt" towel={t > L(2) + 5} />
      </g>
    )}
    {dusk > 0 && <rect x={-100} y={-60} width={2120} height={1200} fill="#ffb347" opacity={0.2 * dusk} style={{mixBlendMode: 'multiply'}} />}
    {dusk > 0 && <Glow x={960} y={430} r={900} c="#ffe08a" o={0.55 * dusk} />}
    {children}
  </Set>
);

/* 1  To find out, we sent two slices of one cucumber to a spa ... a quiet afternoon. */
const S1: React.FC<T> = ({t}) => {
  const sent = wd(1, 'sent') - 0.5,
    spa = wd(1, 'spa'),
    tw = wd(1, 'twins') - 0.1,
    same = wd(1, 'same') - 0.25,
    size = wd(1, 'size'),
    jac = wd(1, 'jacket'),
    they = wd(1, 'They', 2),
    quiet = wd(1, 'quiet');
  const q = pr(t, sent, spa - 0.1, (x) => x * x * (3 - 2 * x)),
    s = 0.08 * Math.pow(0.6 / 0.08, q),
    ty = mix(600, 905, (s - 0.08) / 0.52),
    lid = pr(t, tw, tw + 0.35, back);
  const fix = t > jac && t < jac + 0.7;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s1"
        s={[
          [0, () => (
            <Spa t={t} v={knock(fly(t, [[L(1) - 0.4, 420, 250, 1.5], [sent + 0.4, 900, 480, 1.04], [spa, 960, 690, 1.22], [same, 960, 720, 1.34]]), t, spa - 0.1, 6)}>
              <Man t={t} id="welcome" x={1160} y={908} gh={590} mood="happy2" ly={0.7} lx={-0.4} sq={0.07 * pr(t, tw - 0.3, tw, eo) * (1 - pr(t, tw + 0.5, tw + 0.9))} />
              <Taxi t={t} x={mix(956, 872, q)} y={ty} s={s} go={q > 0 && q < 1 ? 1 : 0} lid={lid}>
                {lid > 0.05 &&
                  [-1, 1].map((d) => <Twin key={d} t={t} x={d * 112} y={mix(40, -96, pr(t, tw + 0.1 + (d > 0 ? 0.12 : 0), tw + 0.55 + (d > 0 ? 0.12 : 0), back))} s={0.98} legs="none" shade={false} mood="happy2" lx={d * -0.8} seed={d + 2} arms={[[-112, -20 - Math.abs(sn(t, 0.6)) * 40], [112, -20 - Math.abs(sn(t, 0.6, 0.5)) * 40]]} />)}
              </Taxi>
              <Poof t={t} a={spa - 0.1} x={860} y={915} r={80} c="#ffffff" />
            </Spa>
          )],
          [same, () => (
            <Spa t={t} v={fly(t, [[same, 960, 730, 1.2], [size + 0.3, 900, 710, 1.34], [quiet - 0.4, 900, 705, 1.36], [LE(1) + 0.6, 890, 700, 1.4]])}>
              <Man t={t} id="welcome" x={1140} y={800} gh={480} mood="happy2" ly={0.9} lx={-0.9} />
              {[0, 1].map((i) => {
                const b = they + 0.1 + i * 0.35;
                const drop = pr(t, b, b + 0.4, eo);
                return (
                  <g key={i}>
                    <Twin
                      t={t}
                      x={[760, 975][i]}
                      y={948 - (t > b && t < b + 0.6 ? Math.sin(((t - b) / 0.6) * Math.PI) * 18 : 0)}
                      s={0.98}
                      seed={i}
                      mood={t > quiet ? 'calm' : t > they ? 'happy' : 'happy2'}
                      lx={i ? -0.8 : 0.8}
                      ly={t > jac && t < they ? 0.7 : 0}
                      band={i ? 'coral' : 'aqua'}
                      bandO={drop > 0.96 ? 1 : 0}
                      tag={i ? popIn(t, quiet - 0.5) : popIn(t, quiet + 0.1)}
                      arms={fix ? [[-34 + sn(t, 0.18) * 5, 56], [34 + sn(t, 0.18) * 5, 56]] : t > quiet ? [[-30, 34], [30, 34]] : [null, null]}
                    />
                    {drop > 0 && drop < 0.97 && <rect x={[760, 975][i] - 84} y={mix(420, 742, drop)} width={168} height={26} rx={10} fill={i ? CORAL : AQUA} stroke={LEAF} strokeWidth={5} transform={`rotate(${(1 - drop) * 40} ${[760, 975][i]} ${mix(420, 742, drop)})`} />}
                  </g>
                );
              })}
              {t > size - 0.5 && t < jac && (
                <g opacity={1 - pr(t, jac - 0.25, jac)}>
                  <Ruler x={868} y={mix(440, 708, pr(t, size - 0.5, size, back))} w={470} a={kf(t, [[size, 5], [size + 0.18, -3], [size + 0.35, 1.5], [size + 0.55, 0]])} />
                </g>
              )}
              {t > size && t < jac && <Star x={868} y={612} r={40 * popIn(t, size + 0.35)} a={sn(t, 2) * 12} />}
            </Spa>
          ), 900, 700],
        ]}
      />
    </g>
  );
};

/* 2  There are two pools ... Nobody reads the signs. */
const S2: React.FC<T> = ({t}) => {
  const plain = wd(2, 'plain'),
    very = wd(2, 'very'),
    salty = wd(2, 'salty'),
    each = wd(2, 'Each') - 0.15,
    lean = wd(2, 'leans'),
    shut = pr(t, wd(2, 'closes'), wd(2, 'closes') + 0.35),
    no = wd(2, 'Nobody') - 0.1;
  const roll = pr(t, very - 0.7, salty - 0.35, (x) => x * x),
    tip = pr(t, salty - 0.35, salty + 0.05, back);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s2"
        s={[
          [0, () => (
            <Spa t={t} v={knock(fly(t, [[L(2) - 0.4, 960, 540, 1.02], [plain - 0.6, 860, 640, 1.12], [plain + 0.1, 560, 760, 1.42], [very - 0.8, 640, 740, 1.32], [very + 0.1, 1420, 760, 1.42], [each, 1440, 760, 1.5]]), t, salty - 0.3, 14)}>
              {t > plain - 0.1 && t < very && <Sparks t={t} n={16} x={90} y={720} w={560} h={250} c="#ffffff" r={34} />}
              {[0, 1].map((i) => (
                <Twin key={i} t={t} x={[884, 1024][i]} y={890} s={0.62} band={i ? 'coral' : 'aqua'} seed={i} mood={t > very ? 'shock' : 'happy2'} lx={t > very - 0.4 ? 1 : t > plain - 0.4 ? -1 : 0} />
              ))}
              <Pop t={t} a={plain} b={very - 0.5} x={650} y={570} s={82} c="#ffffff" edge="#1f8fb0">
                plain water
              </Pop>
              <Pop t={t} a={salty} b={each} x={1300} y={570} s={82} c="#ffffff" edge="#d2432f">
                very salty
              </Pop>
              <g transform={`translate(${mix(1010, 1330, roll)} ${990}) rotate(${tip * 38})`} opacity={cl((t - very + 0.75) * 8)} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
                <path d="M-40 -60L-220 -96" strokeWidth={14} strokeLinecap="round" />
                <path d="M-40 -60L-220 -96" stroke="#dca566" strokeWidth={7} strokeLinecap="round" />
                {[...Array(16)].map((_, i) => (
                  <g key={i} opacity={cl(1.4 - tip * 1.6 - (i % 3) * 0.1)}>
                    <Cube x={-96 + (i % 6) * 34 + (i > 5 ? 14 : 0) + (i > 11 ? 22 : 0)} y={-128 - Math.floor(i / 6) * 22} r={18} a={i * 23} />
                  </g>
                ))}
                <path d="M-130 -128H96L50 -48H-76Z" fill="#f58a74" />
                <path d="M-112 -112H78" stroke="#ffd0c4" strokeWidth={8} />
                <circle cx={30} cy={-20} r={30} fill="#33485a" />
                <circle cx={30} cy={-20} r={10} fill="#fff" />
              </g>
              {[...Array(70)].map((_, i) => {
                const a = salty - 0.3 + rnd(i) * 0.75,
                  d = (t - a) / 0.75;
                if (d < 0 || d > 1) return null;
                return <Cube key={i} x={mix(1390, 1540 + rnd(i * 3) * 330, d)} y={mix(860, 800 + rnd(i * 5) * 170, d) - Math.sin(d * Math.PI) * (120 + rnd(i * 7) * 130)} r={13} a={d * 500} />;
              })}
              {[0, 1, 2, 3].map((i) => (
                <Splash key={i} t={t} a={salty + 0.25 + i * 0.17} x={1560 + i * 92} y={850 + (i % 2) * 60} s={0.8} />
              ))}
            </Spa>
          )],
          [each, () => {
            const v = fly(t, [[each, 960, 720, 1.16], [lean, 960, 730, 1.12], [no, 960, 700, 1.1], [no + 1.1, 960, 560, 1.03], [LE(2) + 0.6, 960, 560, 1.05]]);
            return (
              <Spa t={t} v={v}>
                {t > no && <Man t={t} id="welcome" x={960} y={1000} gh={800} mood="happy2" lx={-0.7} ly={0.2} flip={t > no + 1.05} />}
                {[0, 1].map((i) => {
                  const a = lean - 0.15 + i * 0.08,
                    from: P = i ? [1210, 930] : [712, 930],
                    to: P = i ? [1560, 900] : [390, 900],
                    [x, y] = hop(t, a, a + 0.62, from, to, 190),
                    c = {t, band: i ? ('coral' as const) : ('aqua' as const), seed: i, s: 1.12};
                  if (t < a + 0.62) return <Twin key={i} {...c} x={x} y={y} a={(i ? 1 : -1) * pr(t, a, a + 0.6) * 15} mood={t > lean - 0.4 ? 'happy' : 'happy2'} lx={i ? 1 : -1} go={t < lean - 0.5 ? 0.25 : 0} arms={t > a ? [[-120, -60], [120, -60]] : [null, null]} />;
                  return <Floater key={i} {...c} id={'f2' + i} x={x} y={850} a={i ? 15 : -15} mood="happy2" shut={shut} arms={[[-124, -34], [124, -34]]} />;
                })}
                <Splash t={t} a={lean + 0.44} x={390} y={850} s={1.5} />
                <Splash t={t} a={lean + 0.52} x={1560} y={850} s={1.5} />
                {[262, 1668].map((x, i) => <Twinkle key={i} t={t} a={no + 0.2 + i * 0.75} x={x} y={492} r={128} n={9} />)}
              </Spa>
            );
          }, 960, 860],
        ]}
      />
    </g>
  );
};

/* 3  Hours later ... He looks like his own grandfather. */
const S3: React.FC<T> = ({t}) => {
  const first = wd(3, 'first') - 0.3,
    climb = wd(3, 'climbs'),
    firm = wd(3, 'firm'),
    shiny = wd(3, 'shiny'),
    big = wd(3, 'bigger'),
    second = wd(3, 'second') - 0.3,
    out = wd(3, 'climbs', 2),
    thin = wd(3, 'thin'),
    bendy = wd(3, 'bendy'),
    wr = wd(3, 'wrinkled'),
    he = wd(3, 'looks'),
    gf = wd(3, 'grandfather');
  const h = cl((t - L(3) + 0.3) / 1.5);
  const [ax, ay] = hop(t, climb, climb + 0.75, [470, 960], [800, 948], 200),
    pat = t > firm && t < shiny;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s3"
        s={[
          [0, () => (
            <Spa t={t} v={fly(t, [[L(3) - 0.4, 960, 560, 1.05], [first, 860, 600, 1.12]])} rise={1}>
              <g opacity=".22" fill="#28506a">
                {[[205, 640], [440, 640], [1488, 640], [1735, 640]].map(([x, y], i) => (
                  <ellipse key={i} cx={x + mix(-150, 170, h)} cy={y} rx={110} ry={14} />
                ))}
              </g>
              <Glow x={mix(260, 1700, h)} y={250 - Math.sin(h * Math.PI) * 160} r={300} c="#fff3a8" o={0.95} />
              <circle cx={mix(260, 1700, h)} cy={250 - Math.sin(h * Math.PI) * 160} r={56} fill="#ffe25a" stroke="#fff" strokeWidth={8} />
              <Floater id="f30" t={t} x={390} y={850} s={1.12} a={-15} band="aqua" size={1.08} mood="happy2" shut={1} arms={[[-124, -34], [124, -34]]} />
              <Floater id="f31" t={t} x={1560} y={842} s={1.12} a={15} band="coral" size={0.93} k={0.8} mood="calm" shut={1} seed={1} arms={[[-120, -10], [120, -10]]} />
              <Clock t={t} x={960} y={250} s={0.8} h={h * 6} />
            </Spa>
          )],
          [first, () => (
            <Spa t={t} v={fly(t, [[first, 620, 760, 1.36], [climb + 0.8, 760, 780, 1.52], [shiny, 790, 790, 1.62], [second, 800, 790, 1.7]])}>
              {t < climb ? (
                <Floater id="f32" t={t} x={470} y={850} s={1.12} a={0} band="aqua" size={1.1} mood="happy2" lx={0.8} arms={[[-124, -34], [130, -50]]} />
              ) : (
                <Twin t={t} x={ax} y={ay} s={1.12} size={1.1} band="aqua" mood={t > shiny ? 'happy' : 'happy2'} a={(1 - pr(t, climb, climb + 0.7)) * -20} lx={0.4} arms={pat ? [[-38, 30 + Math.max(0, sn(t, 0.36)) * 26], [38, 30 + Math.max(0, -sn(t, 0.36)) * 26]] : t > big - 0.4 ? [[-134, -70], [134, -70]] : [null, null]}>
                  {t > big - 0.35 && <circle r={100} fill="none" stroke="#e0402f" strokeWidth={5} strokeDasharray="13 10" opacity={popIn(t, big - 0.35)} />}
                  {pat && [0, 1, 2].map((i) => {
                    const p = ((t - firm) / 0.36 + i / 3) % 1;
                    return <circle key={i} r={116 + p * 60} fill="none" stroke="#fff" strokeWidth={7 * (1 - p)} />;
                  })}
                </Twin>
              )}
              <Splash t={t} a={climb + 0.05} x={470} y={856} s={1.3} />
              {t > shiny && <Twinkle t={t} a={shiny} x={800} y={790} r={150} n={8} />}
              {t > big - 0.35 && (
                <g>
                  <Ruler x={800} y={1022} w={360} h={36} />
                  {[-1, 1].map((d) => (
                    <g key={d} stroke="#e0402f" strokeWidth={6} strokeLinecap="round">
                      <path d={`M${800 + d * 112} 820V990`} strokeDasharray="4 12" stroke="#e0402f" />
                      <path d={`M${800 + d * 123} 820V990`} stroke="#1f8fb0" />
                    </g>
                  ))}
                </g>
              )}
            </Spa>
          ), 420, 860],
          [second, () => {
            const v = fly(t, [[second, 1000, 800, 1.45], [out + 0.7, 960, 700, 1.24], [he, 960, 640, 1.0], [LE(3) + 0.6, 960, 640, 1.03]]);
            const up = pr(t, out, out + 0.8, eo),
              bend = kf(t, [[out, 1.1], [out + 0.9, 0.95], [thin, 0.35], [bendy, 0.35], [bendy + 0.25, -0.7], [bendy + 0.5, 0.7], [wr, 0.5], [he, 0.42]]);
            const Y = mix(1420, 1100, up);
            return (
              <Set id="spa_blur" v={v}>
                <path d="M-200 870H2200V1200H-200Z" fill="url(#pWater)" />
                <Shimmer t={t} y0={880} y1={960} n={30} c="#ffffff" o={0.8} />
                <clipPath id="ledge">
                  <rect x={-300} y={-300} width={2600} height={t > thin - 0.3 ? 1500 : 1240} />
                </clipPath>
                {t < thin - 0.3 && <g clipPath="url(#ledge)"><Twin t={t} x={960} y={Y} s={1.7} size={0.9} k={1} bend={bend} band="coral" mood="worry" ly={0.4} seed={1} legs="none" shade={false} arms={[[-128, 52], [128, 52]]} /></g>}
                <path d="M-200 950H2200V1200H-200Z" fill="#fbf4e6" stroke="#7c8b94" strokeWidth={6} />
                <path d="M-200 950H2200V976H-200Z" fill="#fff" stroke="#b9c4ca" strokeWidth={3} />
                {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 380 - 60} 976L${i * 420 - 160} 1200`} stroke="#d5cfc0" strokeWidth={5} />)}
                {t < out + 0.4 && t > second + 0.1 && (
                  <g transform={`translate(${880 + sn(t, 0.7) * 4} ${mix(1010, 962, pr(t, second + 0.1, second + 0.4, back))})`} strokeLinecap="round">
                    <ellipse cx={-30} cy={-16} rx={64} ry={11} fill="none" stroke="#fff" strokeWidth={6} />
                    <path d="M-30 -20Q-10 -66 30 -34Q52 -14 56 14" stroke={LEAF} strokeWidth={34} fill="none" />
                    <path d="M-30 -20Q-10 -66 30 -34Q52 -14 56 14" stroke="#c9c98a" strokeWidth={22} fill="none" />
                    {[-14, 2, 18].map((q) => (
                      <path key={q} d={`M56 14q${q * 0.6} 24 ${q} ${34 + sn(t, 0.7, q) * 4}`} stroke={LEAF} strokeWidth={15} fill="none" />
                    ))}
                    {[-14, 2, 18].map((q) => (
                      <path key={q} d={`M56 14q${q * 0.6} 24 ${q} ${34 + sn(t, 0.7, q) * 4}`} stroke="#e2dfa6" strokeWidth={8} fill="none" />
                    ))}
                  </g>
                )}
                {t >= thin - 0.3 && <Twin t={t} x={960} y={hop(t, thin - 0.3, thin + 0.05, [0, 1100], [0, 1010], 110)[1]} s={1.7} size={0.9} k={1} bend={bend} band="coral" mood={t > gf - 0.2 ? 'shock' : 'worry'} lx={t > he ? 0.9 : 0} ly={t > he ? -0.2 : 0.3} seed={1} arms={[[-92, 108], [92, 108]]} />}
                {t > he - 0.1 && <Portrait t={t} x={mix(2300, 1430, pr(t, he - 0.1, gf - 0.3, back))} y={640} s={1.2} a={sn(t, 2.2) * 2} />}
                {t > gf - 0.6 && (
                  <g transform={`translate(${mix(-500, 470, pr(t, gf - 0.6, gf + 0.1, back))} 0)`}>
                    <g transform="translate(170 1020) scale(1.5)" stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
                      <path d="M-110 0V-90M96 0V-80" strokeWidth={16} />
                      <path d="M-110 0V-90M96 0V-80" strokeWidth={8} stroke="#dca566" />
                      <path d="M-140 -210Q-120 -100 -96 -92H130L136 -128H-70Q-90 -140 -104 -222Z" fill="#fffaf0" />
                    </g>
                    <Twin t={t} x={-120} y={1012} s={1.7} size={1.1} band="aqua" mood="happy2" lx={0.9} arms={[null, [150, 20]]} />
                  </g>
                )}
                {[0, 1, 2, 3].map((i) => {
                  const p = (t * 0.9 + i * 0.27) % 1;
                  return t > out ? <ellipse key={i} cx={900 + i * 44} cy={860 + p * 140} rx={6} ry={9} fill="#8edbea" stroke="#3a86a8" strokeWidth={2} opacity={1 - p} /> : null;
                })}
              </Set>
            );
          }, 1400, 860],
        ]}
      />
    </g>
  );
};

/* faces that open on the painted cells of the town: x, y, size */
const TOWN: [number, number, number][] = [[268, 756, 92], [268, 520, 78], [508, 770, 56], [622, 728, 46], [470, 566, 52], [300, 352, 64], [1408, 742, 54], [1284, 742, 46], [1756, 768, 92], [1600, 600, 56], [1486, 580, 50], [1720, 508, 62], [1826, 126, 60], [100, 120, 58]];
const Town: React.FC<{t: number; a: number; mood?: any; lx?: number}> = ({t, a, mood = 'happy2', lx = 0}) => (
  <g>
    {TOWN.map(([x, y, r], i) => {
      const p = popIn(t, a + i * 0.045, 0.3);
      return p <= 0 ? null : (
        <g key={i} transform={`translate(${x} ${y}) scale(${p})`}>
          <Face t={t} r={r} mood={mood} lx={lx || (x < 960 ? 0.7 : -0.7)} skin="#d6ea92" ink="#24512a" seed={i} />
        </g>
      );
    })}
  </g>
);

/* 4  Same cucumber, same afternoon ... Water may pass. Salt may not. */
const S4: React.FC<T> = ({t}) => {
  const same = wd(4, 'Same'),
    go = wd(4, 'go') - 0.1,
    down = wd(4, 'down') - 0.25,
    cells = wd(4, 'cells'),
    around = wd(4, 'Around') - 0.1,
    skin = wd(4, 'skin'),
    cm = wd(4, 'cell', 2),
    door = wd(4, 'Think') - 0.1,
    water = wd(4, 'Water'),
    salt = wd(4, 'Salt'),
    may = wd(4, 'not');
  const together = pr(t, same - 0.1, same + 0.4, back);
  const per = 3.6,
    A = water + 0.15 - per / 2;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s4"
        s={[
          [0, () => {
            const v = knock(fly(t, [[L(4) - 0.4, 960, 620, 1.1], [go, 990, 650, 1.2], [down + 0.35, 1180, 742, 9]]), t, same + 0.2, 10);
            return (
              <Set id="spa_blur" v={v}>
                <path d="M-200 950H2200V1200H-200Z" fill="#fbf4e6" stroke="#7c8b94" strokeWidth={6} />
                <Twin t={t} x={mix(640, 760, together)} y={1012} s={1.9} size={1.1} band="aqua" mood="happy2" lx={0.9} />
                <Twin t={t} x={mix(1340, 1180, together)} y={1012} s={1.9} size={0.9} k={1} bend={mix(0.7, 0.35, together)} band="coral" mood="worry" lx={-0.9} seed={1} />
                <Poof t={t} a={same + 0.2} x={970} y={1000} r={150} c="#fff6e4" />
                {t > wd(4, 'cucumber') && t < go + 0.4 && (
                  <g stroke="#e0402f" strokeWidth={7} strokeDasharray="16 13" opacity={popIn(t, wd(4, 'cucumber'))}>
                    <path d="M520 537H1440M900 604H1440" />
                  </g>
                )}
              </Set>
            );
          }],
          [down, () => (
            <Set id="celltown" v={fly(t, [[down, 960, 780, 1.6], [cells, 960, 700, 1.28], [around, 760, 700, 1.36]])}>
              <Shimmer t={t} y0={800} y1={1080} x0={500} x1={1420} n={40} c="#ffffff" o={0.8} />
              <Town t={t} a={cells - 0.15} mood={t > cells + 0.5 ? 'happy2' : 'shock'} />
            </Set>
          ), 1180, 640],
          [around, () => {
            const v = fly(t, [[around, 960, 560, 1.0], [skin, 940, 560, 1.12], [door, 820, 560, 1.3]]);
            const g = pr(t, skin - 0.5, skin + 0.1);
            return (
              <g>
                <Place id="celltown" v={v} d={0.5} />
                <Layer v={v}>
                  <PlantCell t={t} x={960} y={630} w={860} h={650} mood={g > 0.5 ? 'happy' : 'happy2'} wall={1 - g * 0.72} glow={g * (0.6 + 0.4 * sn(t, 0.8))} lx={-0.4} f={0.98} />
                  {g > 0.3 && <Twinkle t={t} a={skin - 0.3} x={960} y={590} r={400} n={12} />}
                </Layer>
              </g>
            );
          }, 560, 700],
          [door, () => {
            const v = fly(t, [[door, 960, 560, 1.3], [door + 0.9, 960, 540, 1.02], [salt, 940, 520, 1.04], [LE(4) + 0.6, 860, 480, 1.22]]);
            const stop = t > salt - 0.12,
              hx = at('halt', 1090, 985, 800, 10, 235);
            const sx = kf(t, [[water + 0.4, -160], [salt, hx[0] - 96], [salt + 0.12, hx[0] - 88], [salt + 0.5, hx[0] - 210], [may + 0.3, hx[0] - 150]], eio);
            return (
              <g>
                <Place id="celltown" v={v} d={0.5} />
                <Layer v={v}>
                  <Cut t={t} mode="even" mx={1090} crowd={[7, 5]} juice={0} from={1e9} skip={[150, 990]} r={34}>
                    <Doorway x={1090} />
                    {[0, 1, 2, 3].map((i) => <Juice key={i} t={t} x={1440 + (i % 2) * 210} y={240 + i * 190 + sn(t, 4, i * 0.3) * 20} r={42} seed={i} />)}
                    <Man t={t} id={stop ? 'halt' : 'hold'} x={1090} y={988} gh={800} mood={stop ? 'calm' : 'happy2'} lx={stop ? 0 : sn(t, 2)} a={stop ? kf(t, [[salt - 0.12, 4], [salt + 0.1, -2], [salt + 0.3, 0]]) : sn(t, 1.4) * 1.5} />
                    {crossing(t, A, 'even', per, 0.55).map((m) =>
                      m.round === 0 ? <H2O key={m.i} t={t} x={1090 + m.dir * (m.p * 2 - 1) * 1250} y={700 + m.lane * 34} r={42} look={m.dir} seed={m.i} /> : null,
                    )}
                    <Ion t={t} x={sx} y={hx[1] + sn(t, 1.6) * 8} r={84} kind={0} feel={t > salt - 0.05 && t < salt + 0.7 ? 'shock' : t > salt ? 'grump' : 'go'} look={1} a={t > salt ? kf(t, [[salt, 0], [salt + 0.2, -22], [salt + 0.6, 0]]) : sn(t, 0.7) * 6} />
                    {t > may - 0.25 && (
                      <g transform={`translate(${sx + 74} ${hx[1] - 74}) rotate(${-14 + sn(t, 0.6) * 8}) scale(${popIn(t, may - 0.25)})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
                        <path d="M-56 -32H56V-10A12 12 0 0 0 56 14V32H-56V14A12 12 0 0 0 -56 -10Z" fill="#ffd23a" />
                        <path d="M22 -32V32" strokeDasharray="6 7" />
                        <g stroke="none"><Star x={-16} y={0} r={20} c="#e0562f" /></g>
                      </g>
                    )}
                  </Cut>
                </Layer>
              </g>
            );
          }, 560, 560],
        ]}
      />
      <Label t={t} a={cm - 0.05} b={door - 0.05} x={960} y={96} c="#7d52c4" s={74}>
        CELL MEMBRANE
      </Label>
      <Pop t={t} a={water} b={salt - 0.15} x={420} y={150} s={92} c="#ffffff" edge="#1f74c9">
        water: yes
      </Pop>
      <Pop t={t} a={salt} b={LE(4) + 0.4} x={420} y={150} s={92} c="#ffffff" edge="#d2432f">
        salt: no
      </Pop>
      {t > down + 0.5 && t < door && (
        <Txt x={1740} y={1030} s={26} c={NAVY} o={0.85}>
          NOT TO SCALE
        </Txt>
      )}
    </g>
  );
};

/* 5  A skin that lets some things through, and stops others ... Water goes in and out all day. */
const S5: React.FC<T> = ({t}) => {
  const sel = wd(5, 'selectively'),
    per = wd(5, 'permeable'),
    w = wd(5, 'Water') - 0.1,
    beat = Math.floor((t - w) / kf(t, [[w, 0.62], [w + 2.4, 0.42]], line));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s5"
        s={[
          [0, () => {
            const v = fly(t, [[L(5) - 0.4, 1000, 600, 1.35], [wd(5, 'stops'), 900, 580, 1.2], [sel - 0.2, 960, 545, 1.0], [w, 960, 540, 1.04]]);
            return (
              <g>
                <Place id="celltown" v={v} d={0.5} />
                <Layer v={v}>
                  <Cut t={t} mode="even" salt={7} juice={7} crowd={[6, 6]} r={38} y0={230} y1={1040} per={3.8} />
                </Layer>
              </g>
            );
          }],
          [w, () => {
            const v = fly(t, [[w, 960, 620, 1.12], [LE(5) + 0.7, 960, 590, 1.24]]);
            const left = Math.abs(beat) % 2 === 0;
            return (
              <Set id="cellhall" v={v}>
                <Cut t={t} mode="even" juice={5} crowd={[4, 3]} r={34} y0={170} y1={1000} per={2.7} o={[0.4, 0.05]}>
                  <Man t={t} id="hold" x={960} y={1010} gh={800} mood="happy2" lx={0.6} ly={0.4} flip={left} a={(left ? -1 : 1) * 5} />
                </Cut>
              </Set>
            );
          }, 960, 540],
        ]}
      />
      <Pop t={t} a={sel} b={w} x={500} y={112} s={104} c="#ffffff" edge="#7d52c4">
        SELECTIVELY
      </Pop>
      <Pop t={t} a={per} b={w} x={1440} y={112} s={104} c="#ffffff" edge="#7d52c4">
        PERMEABLE
      </Pop>
    </g>
  );
};

/* the two sides of a cut, named small at the bottom */
const Side: React.FC<{t: number; a: number; b: number; x: number; c: string; y?: number; children: string}> = ({t, a, b, x, c, y = 990, children}) => (
  <Label t={t} a={a} b={b} x={x} y={y} c={c} s={50}>
    {children}
  </Label>
);
/* water walking through the doorway, past the doorman's legs: 5 and 2 here too */
const DoorWalk: React.FC<{t: number; x: number; per?: number}> = ({t, x, per = 4.2}) => (
  <g>
    {crossing(t, 0, 'out', per).map((m) => (
      <H2O key={m.i} t={t} x={x + m.dir * (m.p * 2 - 1) * 1500} y={700 + m.lane * 40} r={42} look={m.dir} seed={m.i} />
    ))}
  </g>
);

/* 6  But not equally ... That is osmosis. */
const S6: React.FC<T> = ({t}) => {
  const salty = wd(6, 'salty'),
    keeps = wd(6, 'keeps'),
    door = wd(6, 'door'),
    turned = wd(6, 'turned'),
    bumps = wd(6, 'bumps'),
    fewer = wd(6, 'fewer') - 0.2,
    all = wd(6, 'All'),
    side = wd(6, 'side', 2),
    os = wd(6, 'osmosis');
  const X = 1250,
    P0 = at('halt', X, 985, 800, 10, 235),
    sx = kf(t, [[L(6), 650], [keeps, 640], [door, P0[0] - 88], [door + 0.2, P0[0] - 150], [door + 0.5, P0[0] - 150], [turned, P0[0] - 86], [turned + 0.15, P0[0] - 90], [bumps + 0.05, P0[0] - 395], [bumps + 0.7, P0[0] - 430], [fewer - 0.75, P0[0] - 86], [fewer - 0.6, P0[0] - 90], [fewer, P0[0] - 190]], eio);
  const hit = pr(t, bumps, bumps + 0.75, eo);
  const lv = pr(t, all, wd(6, 'moves') + 1.6);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s6"
        s={[
          [0, () => {
            const v = knock(fly(t, [[L(6) - 0.4, 1000, 560, 1.3], [salty - 0.2, 700, 560, 1.12], [keeps, 760, 540, 1.04], [door, 940, 480, 1.16], [bumps, 820, 460, 1.2], [fewer, 880, 460, 1.28]]), t, turned, 8);
            return (
              <g>
                <Place id="saltsea" v={v} d={0.5} />
                <Layer v={v}>
                  <Cut t={t} mode="out" mx={X} crowd={[9, 4]} salt={11} ionsFar={11} from={1e9} skip={[150, 990]} low={900} r={34} o={[0.12, 0.45]}>
                    <Doorway x={X} />
                    {[0, 1, 2].map((i) => <Juice key={i} t={t} x={1590 + (i % 2) * 170} y={250 + i * 210 + sn(t, 4, i * 0.3) * 20} r={40} seed={i} />)}
                    <Man t={t} id="halt" x={X} y={988} gh={800} mood={t > fewer - 0.8 ? 'sly' : 'calm'} a={kf(t, [[door - 0.05, 0], [door + 0.1, -3], [door + 0.4, 0], [turned, 0], [turned + 0.1, -5], [turned + 0.5, 0]])} />
                    <DoorWalk t={t} x={X} />
                    {[0, 1].map((i) => (
                      <H2O key={i} t={t} x={P0[0] - 520 - i * 110 - hit * (170 + i * 60)} y={P0[1] - 26 + i * 70 + Math.sin(hit * Math.PI) * -90 + hit * 40 + sn(t, 2.2, i * 0.4) * 8} r={52} feel={t > bumps ? 'shock' : 'wait'} look={0.9} a={-hit * (360 + i * 90)} seed={i + 3} legs={t > bumps ? 0.3 : 0.5} />
                    ))}
                    <Ion t={t} x={sx} y={P0[1] + sn(t, 1.6) * 8} r={84} feel={(t > door && t < door + 0.5) || (t > turned && t < bumps + 0.3) ? 'shock' : t > bumps + 0.3 ? 'wait' : 'grump'} look={1} tache={t > bumps + 0.75} a={kf(t, [[turned, 0], [turned + 0.2, -24], [bumps + 0.5, 0]]) + sn(t, 0.7) * 4} />
                  </Cut>
                </Layer>
              </g>
            );
          }],
          [fewer, () => {
            const v = fly(t, [[fewer, 960, 640, 1.34], [all, 960, 640, 1.22], [side, 960, 545, 1.0], [LE(6) + 0.6, 960, 545, 1.03]]);
            return (
              <g>
                <Place id="saltsea" v={v} d={0.5} />
                <Layer v={v}>
                  <Cut t={t} mode="out" salt={12} ionsFar={6} juice={5} crowd={[9, 9]} r={36} y0={370} y1={890} low={900} per={3.1} top={[mix(262, 178, lv), mix(262, 352, lv)]} outC="#6fd0ea" inC="#dcc9ff" o={[0.5, 0.62]} />
                </Layer>
              </g>
            );
          }, 1180, 480],
        ]}
      />
      <Side t={t} a={salty} b={fewer - 0.1} x={380} y={990} c="#d2432f">
        the salty side
      </Side>
      <Count t={t} a={wd(6, 'water', 2)} b={side - 0.2} x={560} y={130} dir={1} n={2} s={1.05} c="#5fb9f2" />
      <Count t={t} a={wd(6, 'cross')} b={side - 0.2} x={1370} y={130} dir={-1} n={5} s={1.3} />
      <Side t={t} a={side} b={LE(6) + 0.5} x={440} c="#d2432f">
        less water, more salt
      </Side>
      <Side t={t} a={side + 0.35} b={LE(6) + 0.5} x={1480} c="#1f74c9">
        more water, less salt
      </Side>
      <Count t={t} a={side + 0.7} x={960} y={1000} dir={-1} n="" s={0.7} />
      <Pop t={t} a={os} b={LE(6) + 0.5} x={960} y={112} s={176} c="#ffffff" edge="#1f74c9">
        OSMOSIS
      </Pop>
    </g>
  );
};

/* 7  Nobody pulls. Salt is not a magnet ... the whole trick. */
const S7: React.FC<T> = ({t}) => {
  const pull = wd(7, 'pulls'),
    mag = wd(7, 'magnet') - 0.55,
    more = wd(7, 'More') - 0.12,
    one = wd(7, 'one'),
    other = wd(7, 'other');
  const fall = pr(t, pull + 0.15, pull + 0.5, ei),
    get = pr(t, mag - 0.35, mag, back),
    w = pr(t, mag + 0.25, more + 0.1, eio);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s7"
        s={[
          [0, () => {
            const v = knock(fly(t, [[L(7) - 0.4, 860, 640, 1.2], [pull + 0.5, 820, 680, 1.32], [mag, 960, 640, 1.2], [more, 960, 640, 1.24]]), t, pull + 0.5, 12);
            const ang = fall * -86 + get * 86;
            return (
              <Set id="saltsea" v={v}>
                {[...Array(9)].map((_, i) => <Ion key={i} t={t} x={120 + rnd(i) * 1700 + sn(t, 6, rnd(i)) * 40} y={180 + rnd(i * 3) * 330} r={24} kind={i % 2} seed={i} look={sn(t, 3, rnd(i))} />)}
                <ellipse cx={720} cy={934} rx={120} ry={16} fill="#2a6f8f" opacity=".35" />
                {t < mag && (
                  <g fill="none" strokeLinecap="round" opacity={1 - get}>
                    <path d={`M${790 - fall * 60} ${770 + fall * 110}Q${1000 - fall * 160} ${780 + 120 * fall} ${1180 - fall * 330} ${mix(700, 900, fall)}`} stroke="#6b4410" strokeWidth={22} />
                    <path d={`M${790 - fall * 60} ${770 + fall * 110}Q${1000 - fall * 160} ${780 + 120 * fall} ${1180 - fall * 330} ${mix(700, 900, fall)}`} stroke="#eec27a" strokeWidth={13} strokeDasharray="16 5" strokeLinecap="butt" />
                  </g>
                )}
                <g transform={`rotate(${mix(-22 + sn(t, 0.3) * 3, 0, Math.max(fall, get)) + ang} 720 930)`}>
                  <Ion t={t} x={720} y={802} r={96} feel={fall > 0 && get < 0.5 ? 'shock' : t > mag ? 'joy' : 'grump'} look={1} legs={t > mag ? 0.1 : 0.6} />
                  {get > 0 && (
                    <g transform={`translate(870 790) rotate(90) scale(${get * 1.15})`} strokeLinejoin="round">
                      <path d="M-70 40V-10A70 70 0 0 1 70 -10V40H30V-8A30 30 0 0 0 -30 -8V40Z" transform="scale(1 -1)" fill="#e5484d" stroke={NAVY} strokeWidth={7} />
                      <path d="M-70 -40H-30V-14H-70ZM30 -40H70V-14H30Z" fill="#eef4f7" stroke={NAVY} strokeWidth={7} />
                    </g>
                  )}
                </g>
                <Poof t={t} a={pull + 0.48} x={640} y={920} r={170} c="#e8fbff" />
                {t > mag - 0.6 && <H2O t={t} x={mix(1900, 1240, pr(t, mag - 0.6, mag + 0.1, eo)) - w * 1500} y={820 - Math.sin(cl(w * 1.25) * Math.PI) * 380} r={80} feel={w > 0 && w < 0.7 ? 'pity' : 'wait'} look={w < 0.45 ? -0.9 : 0.9} seed={4} />}
              </Set>
            );
          }],
          [more, () => {
            const v = fly(t, [[more, 960, 700, 1.5], [one, 960, 600, 1.12], [LE(7) + 0.6, 960, 560, 1.0]]);
            return (
              <g>
                <Place id="celltown" v={v} d={0.5} />
                <Layer v={v}>
                  <Cut t={t} mode="out" crowd={[0, 0]} r={46} y0={270} y1={1030} per={3.3} umb o={[0.3, 0.3]}>
                    {[...Array(6)].map((_, i) => <Tiny key={i} x={memX(210 + (i + 1) * 126, t, 960)} y={210 + (i + 1) * 126 + 22} s={0.62} bow={Math.max(0, sn(t, 0.9, i * 0.3))} />)}
                  </Cut>
                </Layer>
              </g>
            );
          }, 960, 640],
        ]}
      />
      <Count t={t} a={one} x={1420} y={120} dir={-1} n={5} s={1.35} />
      <Count t={t} a={other - 0.1} x={520} y={120} dir={1} n={2} s={1.0} c="#5fb9f2" />
      {t > wd(7, 'trick') - 0.1 && <Clock t={t} x={960} y={118} s={popIn(t, wd(7, 'trick') - 0.1)} h={6 + (t - L(7)) * 0.02} />}
    </g>
  );
};

/* 8  First twin ... So why does it not burst? */
const S8: React.FC<T> = ({t}) => {
  const dive = wd(8, 'twin') + 0.15,
    b0 = dive + 0.6,
    weak = wd(8, 'weaker'),
    inside = wd(8, 'inside'),
    hyp = wd(8, 'Hypotonic'),
    cin = wd(8, 'in'),
    cout = wd(8, 'out'),
    fill = wd(8, 'cell', 2) - 0.2,
    burst = wd(8, 'burst');
  const tt = Math.min(t, burst + 0.08),
    f = pr(tt, fill, burst, (x) => 1 - (1 - x) ** 1.6),
    w = mix(700, 1190, f),
    h = mix(520, 850, f),
    cx = 860;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s8"
        s={[
          [0, () => (
            <Spa t={t} v={fly(t, [[L(8) - 0.4, 520, 760, 1.4], [dive, 420, 800, 1.6], [b0 + 0.3, 400, 830, 9]])}>
              <Floater id="f8" t={t} x={400} y={850} s={1.2} a={-12} size={1.04} band="aqua" mood="happy" arms={[[-124, -34], [124, -34]]} />
              <Sparks t={t} n={8} x={120} y={730} w={560} h={220} c="#ffffff" r={26} />
            </Spa>
          )],
          [b0, () => {
            const v = fly(t, [[b0, 960, 560, 1.5], [weak - 0.4, 780, 560, 1.18], [inside - 0.2, 1100, 560, 1.18], [hyp, 960, 540, 1.0], [fill, 1010, 540, 1.1]]);
            return (
              <g>
                <Place id="celltown" v={v} d={0.5} />
                <Layer v={v}>
                  <Cut t={t} mode="in" salt={2} juice={15} crowd={[11, 5]} r={38} y0={250} y1={890} low={890} per={3.4} outC="#a8ecf7" o={[0.5, 0.5]} />
                </Layer>
              </g>
            );
          }, 960, 640],
          [fill, () => {
            const v = knock(fly(t, [[fill, 900, 570, 1.12], [burst, 960, 560, 1.02], [LE(8) + 0.7, 960, 560, 1.06]]), t, burst, 12);
            const bt = t - burst;
            return (
              <Set id="cellhall" v={v}>
                <Man t={tt} id="bored" x={mix(1600, 1690, f)} y={1000} gh={780} mood={f > 0.35 ? 'shock' : 'calm'} lx={-0.9} sq={f * 0.32} />
                <PlantCell t={tt} x={cx} y={560} w={w} h={h} wall={0} mood={f > 0.5 ? 'shock' : 'worry'} juice={11} seed={1} />
                <Walkers t={tt} mode="in" mx={cx - w / 2 + 30} y0={300} y1={840} reach={330} per={2.2} r={27} />
                {bt > 0 && bt < 1.3 && <circle cx={1660 - bt * 520} cy={620 - bt * 520 + bt * bt * 700} r={17} fill="#fffaf0" stroke={NAVY} strokeWidth={5} />}
              </Set>
            );
          }, 960, 540],
        ]}
      />
      <Side t={t} a={weak} b={fill} x={440} c="#1f8fb0">
        outside: weaker
      </Side>
      <Side t={t} a={inside} b={fill} x={1480} c="#7d52c4">
        inside: stronger
      </Side>
      <Label t={t} a={hyp} b={fill} x={960} y={104} c="#1f8fb0" s={84}>
        HYPOTONIC
      </Label>
      <Count t={t} a={cin} b={fill} x={360} y={116} dir={1} n={5} s={1.2} />
      <Count t={t} a={cout} b={fill} x={1560} y={116} dir={-1} n={2} s={0.95} c="#5fb9f2" />
      <Pop t={t} a={burst} b={LE(8) + 0.6} x={860} y={250} s={170} c="#ffffff" edge="#d2432f" r={-4}>
        burst?
      </Pop>
    </g>
  );
};

/* 9  Because a plant cell wears a stiff second coat, the cell wall ... a fresh cucumber. */
const S9: React.FC<T> = ({t}) => {
  const slam = [wd(9, 'wears'), wd(9, 'stiff'), wd(9, 'second'), wd(9, 'coat')],
    lab = wd(9, 'cell', 2),
    out = wd(9, 'pushes'),
    back2 = wd(9, 'wall', 2),
    town = wd(9, 'That') - 0.1,
    kit = wd(9, 'crunch') - 0.42,
    crunch = wd(9, 'crunch');
  const on = t > slam[3] + 0.12,
    W = 960,
    H = 680,
    X = 960,
    Y = 600,
    Th = W * 0.075;
  const piece = (i: number) => {
    const p = pr(t, slam[i] - 0.2, slam[i] + 0.1, ei),
      d = (1 - p) * 900;
    if (t < slam[i] - 0.2) return null;
    const [x, y, w, h] = [[X - W / 2 - d, Y - H / 2, Th, H], [X + W / 2 - Th + d, Y - H / 2, Th, H], [X - W / 2, Y - H / 2 - d, W, Th], [X - W / 2, Y + H / 2 - Th + d, W, Th]][i];
    return (
      <g key={i}>
        <rect x={x} y={y} width={w} height={h} rx={26} fill="#a9d873" stroke={LEAF} strokeWidth={7} />
        <rect x={x + 10} y={y + 10} width={w > h ? w - 20 : 16} height={w > h ? 16 : h - 20} rx={8} fill="#e8f8c0" />
      </g>
    );
  };
  const v = slam.reduce((q, s) => knock(q, t, s + 0.08, 14, 0.3), fly(t, [[L(9) - 0.4, 960, 560, 1.06], [slam[3], 960, 570, 1.02], [out - 0.3, 960, 560, 1.12], [back2 + 0.6, 960, 570, 1.03], [town, 960, 570, 1.08]]));
  const nx = pr(t, out - 0.05, out + 0.3, back),
    px = pr(t, back2 + 0.35, back2 + 0.7, back);
  const crack = pr(t, crunch, crunch + 0.28, eo);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s9"
        s={[
          [0, () => (
            <Set id="cellhall" v={v}>
              <Man t={t} id="bored" x={1690} y={1000} gh={780} mood={on ? 'happy2' : 'shock'} lx={-0.8} sq={on ? 0 : 0.2} />
              <PlantCell t={t} x={X} y={Y} w={W} h={H} wall={on ? 1 : 0} mood={px > 0.5 ? 'happy' : on ? 'happy2' : 'shock'} juice={11} seed={1} f={on ? 1 : 1.04 + sn(t, 0.36) * 0.016} />
              {!on && [0, 1, 2, 3].map(piece)}
              {on && (
                <g>
                  {([[-1, 0, 180], [1, 0, 0], [0, -1, -90], [0, 1, 90]] as [number, number, number][]).map(([a, b, g], i) => (
                    <g key={i}>
                      <Push t={t} x={X + a * (W / 2 - 150)} y={Y + b * (H / 2 - 128)} g={g} p={nx} c="#b48cf0" l={120} />
                      <Push t={t} x={X + a * (W / 2 + 74)} y={Y + b * (H / 2 + 52)} g={g + 180} p={px} c="#6fbf4a" l={120} />
                    </g>
                  ))}
                  <g transform={`translate(${X + W / 2 - 60} ${Y - H / 2 + 40}) scale(${popIn(t, slam[3] + 0.35) * 0.8}) rotate(${sn(t, 1.8) * 6})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
                    <circle r={62} fill="#fffaf0" />
                    <path d="M-34 26Q-30 -14 -20 -34Q-6 -42 2 -32L-4 -18L-12 -16Q-12 -2 -4 0Q10 -20 30 -8Q46 10 28 28Q-4 38 -34 26Z" fill="#ffd23a" />
                  </g>
                </g>
              )}
              {slam.map((s, i) => <Poof key={i} t={t} a={s + 0.08} x={[X - W / 2, X + W / 2, X, X][i]} y={[Y, Y, Y - H / 2, Y + H / 2][i]} r={180} c="#f3ffd8" seed={i} />)}
            </Set>
          )],
          [town, () => (
            <Set id="celltown" v={knock(fly(t, [[town, 960, 640, 1.24], [kit, 960, 560, 1.03]]), t, town + 0.45, 9)}>
              <Shimmer t={t} y0={800} y1={1080} x0={500} x1={1420} n={30} c="#ffffff" o={0.8} />
              <g transform={`translate(0 ${-Math.abs(Math.sin((t - town) * 7)) * 14 * cl(1.6 - (t - town))})`}>
                <Town t={t} a={0} mood="happy" />
              </g>
              <Sparks t={t} n={16} x={60} y={60} w={1800} h={700} c="#ffffff" r={30} />
            </Set>
          ), 960, 600],
          [kit, () => {
            const half = (d: number) => (
              <g transform={`translate(${d * crack * 130} ${crack * 26}) rotate(${d * crack * 17})`}>
                <clipPath id={'half' + d}>
                  <path d={d < 0 ? 'M-400 -400H10L-24 -200L22 -90L-20 20L24 130L-14 240L6 400H-400Z' : 'M400 -400H10L-24 -200L22 -90L-20 20L24 130L-14 240L6 400H400Z'} />
                </clipPath>
                <g clipPath={`url(#half${d})`}>
                  <Slice x={0} y={0} r={270} f={1} />
                </g>
              </g>
            );
            return (
              <Set id="kitchen_blur" v={knock(fly(t, [[kit, 960, 600, 1.3], [crunch, 960, 600, 1.42], [LE(9) + 0.6, 960, 580, 1.2]]), t, crunch, 34, 0.6)}>
                <Glow x={960} y={620} r={520} c="#ffffff" o={0.8} />
                <g transform={`translate(960 640) rotate(${sn(t, 2) * 3})`}>
                  {half(-1)}
                  {half(1)}
                </g>
                {t > crunch &&
                  [...Array(26)].map((_, i) => {
                    const d = t - crunch,
                      g = rnd(i) * 6.28,
                      q = 300 + rnd(i * 3) * 620;
                    return <ellipse key={i} cx={960 + Math.cos(g) * q * d} cy={620 + Math.sin(g) * q * d - 200 * d + 700 * d * d} rx={7 + rnd(i * 5) * 12} ry={10 + rnd(i * 5) * 15} fill="#9fe3f7" stroke="#3a9cc4" strokeWidth={3} />;
                  })}
              </Set>
            );
          }, 'cut'],
        ]}
      />
      <Label t={t} a={lab} b={town} x={960} y={104} c="#4d9a34" s={84}>
        CELL WALL
      </Label>
      <Pop t={t} a={crunch} x={960} y={170} s={190} c="#ffffff" edge="#2f8f4e" r={-5}>
        crunch!
      </Pop>
    </g>
  );
};

/* 10  Second twin ... No push, no crunch. */
const S10: React.FC<T> = ({t}) => {
  const dive = wd(10, 'twin') + 0.1,
    b0 = dive + 0.6,
    strong = wd(10, 'stronger'),
    inside = wd(10, 'inside'),
    hyp = wd(10, 'Hypertonic'),
    leaves = wd(10, 'leaves'),
    comes = wd(10, 'comes'),
    guard = wd(10, 'guard') - 0.25,
    wall = wd(10, 'The', 4) - 0.12,
    stays = wd(10, 'stays'),
    inner = wd(10, 'cell'),
    shr = wd(10, 'shrinks'),
    suit = wd(10, 'like') - 0.12,
    no = wd(10, 'No') - 0.12,
    cr = wd(10, 'crunch');
  const f = mix(1, 0.62, pr(t, inner, shr + 0.5)),
    W = 980,
    a = (W / 2 - W * 0.0525) * f;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s10"
        s={[
          [0, () => (
            <Set id="spa_blur" v={fly(t, [[L(10) - 0.4, 960, 640, 1.2], [dive, 960, 690, 1.4], [b0 + 0.3, 960, 720, 9]])}>
              <path d="M-200 950H2200V1200H-200Z" fill="#fbf4e6" stroke="#7c8b94" strokeWidth={6} />
              <Twin t={t} x={960} y={1012} s={2} size={0.9} k={1} bend={0.4 + sn(t, 2) * 0.15} band="coral" mood="worry" ly={0.2} seed={1} />
            </Set>
          )],
          [b0, () => {
            const v = fly(t, [[b0, 960, 560, 1.5], [strong - 0.4, 720, 560, 1.16], [inside - 0.2, 1080, 560, 1.14], [hyp, 930, 540, 1.0], [guard, 930, 540, 1.08]]);
            return (
              <g>
                <Place id="saltsea" v={v} d={0.5} />
                <Layer v={v}>
                  <Cut t={t} mode="out" wall salt={16} ionsFar={7} juice={5} crowd={[4, 9]} r={38} y0={250} y1={890} low={890} per={3.4} outC="#7fd8ea" o={[0.16, 0.6]} />
                </Layer>
              </g>
            );
          }, 960, 640],
          [guard, () => {
            const v = fly(t, [[guard, 960, 560, 1.2], [wall, 960, 520, 1.08]]),
              X = 1010;
            return (
              <g>
                <Place id="saltsea" v={v} d={0.5} />
                <Layer v={v}>
                  <Cut t={t} mode="out" wall mx={X} crowd={[5, 6]} salt={9} ionsFar={9} from={1e9} skip={[150, 990]} r={36} o={[0.12, 0.5]}>
                    <Doorway x={X} />
                    <Man t={t} id="hold" x={X + 20} y={988} gh={800} mood="happy2" flip lx={0.4} ly={0.4} a={-3 + sn(t, 0.8) * 3} />
                    <DoorWalk t={t} x={X} per={3} />
                    {[0, 1].map((i) => <Ion key={i} t={t} x={X - 330 - i * 40 - Math.abs(sn(t, 2.2, i * 0.3)) * 100} y={330 + i * 170} r={50} kind={i} feel="grump" look={1} seed={i} />)}
                  </Cut>
                </Layer>
              </g>
            );
          }, 960, 540],
          [wall, () => (
            <Set id="cellhall" v={knock(fly(t, [[wall, 960, 560, 1.16], [stays, 960, 570, 1.02], [shr, 960, 575, 1.08], [suit, 960, 575, 1.2]]), t, stays, 7)}>
              <PlantCell t={t} x={960} y={585} w={W} h={690} f={f} gapIons={f < 0.86 ? 16 : 0} mood={f < 0.95 ? 'worry' : 'calm'} juice={9} seed={2} />
              <Walkers t={t} mode="out" mx={960 - a} y0={330} y1={860} reach={210} per={2.4} r={25} />
              {t > stays && t < inner + 0.4 && ([[470, 240], [1450, 240], [470, 930], [1450, 930]] as P[]).map(([x, y], i) => <Spark key={i} x={x} y={y} r={54 * Math.sin(cl((t - stays) / 0.9) * Math.PI)} c="#ffffff" />)}
            </Set>
          ), 960, 560],
          [suit, () => (
            <Set id="cellhall" v={fly(t, [[suit, 960, 480, 1.35], [suit + 0.6, 960, 560, 1.06], [no, 960, 540, 1.14]])}>
              <Suit t={t} x={960} y={1010} s={1.22} roll={kf(t, [[suit + 0.5, 0], [suit + 1.0, 1], [suit + 1.35, 1], [suit + 1.55, 0]])} />
            </Set>
          ), 960, 440],
          [no, () => {
            const bend = kf(t, [[no, 0.5], [wd(10, 'push'), 0.05], [wd(10, 'push') + 0.35, 0], [cr - 0.05, 0.1], [cr + 0.35, 1.25], [cr + 0.6, 1.1]]);
            return (
              <Set id="spa_blur" v={fly(t, [[no, 960, 680, 1.35], [cr, 960, 660, 1.26], [LE(10) + 0.6, 960, 660, 1.3]])}>
                <path d="M-200 950H2200V1200H-200Z" fill="#fbf4e6" stroke="#7c8b94" strokeWidth={6} />
                <Twin t={t} x={930} y={1012} s={2} size={0.9} k={1} bend={bend} band="coral" mood={t > cr ? 'worry' : 'sly'} seed={1} arms={t < cr ? [[-128, -46], [128, -46]] : [[-104, 116], [104, 116]]} />
              </Set>
            );
          }, 960, 640],
        ]}
      />
      <Side t={t} a={strong} b={guard} x={400} c="#d2432f">
        outside: stronger
      </Side>
      <Side t={t} a={inside} b={guard} x={1500} c="#7d52c4">
        inside: weaker
      </Side>
      <Label t={t} a={hyp} b={guard} x={960} y={104} c="#d2432f" s={84}>
        HYPERTONIC
      </Label>
      <Count t={t} a={leaves} b={guard} x={1600} y={116} dir={-1} n={5} s={1.2} />
      <Count t={t} a={comes} b={guard} x={320} y={116} dir={1} n={2} s={0.95} c="#5fb9f2" />
      <Pop t={t} a={cr + 0.3} x={1490} y={560} s={80} c="#ffffff" edge="#7c8b94" r={6}>
        flop.
      </Pop>
    </g>
  );
};

/* 11  "I want my water back!" ... somebody else looks like his own grandfather. */
const S11: React.FC<T> = ({t}) => {
  const want = wd(11, 'want'),
    water = wd(11, 'water'),
    says = wd(11, 'says'),
    swap = wd(11, 'swap') - 0.25,
    eve = wd(11, 'And') + 0.12,
    some = wd(11, 'somebody'),
    gf = wd(11, 'grandfather');
  const go = pr(t, swap, swap + 1.05, line),
    cx = mix(1130, 640, go),
    ax = mix(790, 1300, go);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s11"
        s={[
          [0, () => (
            <Spa t={t} v={fly(t, [[L(11) - 0.4, 1040, 740, 1.4], [water, 980, 730, 1.32], [says, 960, 730, 1.28], [swap, 960, 720, 1.18], [eve, 960, 700, 1.1]])}>
              <Man t={t} id="bored" x={962} y={780} gh={420} mood="sly" lx={go > 0 ? mix(0.9, -0.9, go) : sn(t, 3) * 0.6} ly={0.8} />
              {t < swap + 1.05 ? (
                <Twin t={t} x={ax} y={950 - Math.abs(Math.sin(go * Math.PI * 4)) * 70} s={1} size={1.1} band="aqua" mood={t > says && t < swap ? 'sly' : 'happy2'} lx={t < says ? 0.9 : 0.3} arms={t > water + 0.2 && t < swap ? [[-138, -28 + sn(t, 0.5) * 8], [138, -28 + sn(t, 0.5) * 8]] : [null, null]} go={go > 0 ? 0.5 : 0} />
              ) : (
                <Floater id="f11a" t={t} x={1500} y={860} s={1} size={1.09} band="aqua" mood="happy" />
              )}
              {t < swap + 1.05 ? (
                <Twin t={t} x={cx} y={968} s={1} size={0.9} k={1} bend={go > 0 ? sn(t, 0.34) * 0.8 : -0.35} band="coral" mood="worry" lx={-0.9} seed={1} go={go > 0 ? 1 : 0} arms={go > 0 ? [[-130, -20 + sn(t, 0.3) * 40], [130, -20 - sn(t, 0.3) * 40]] : t > want - 0.1 ? [[-168, -10 + sn(t, 0.4) * 6], [104, 90]] : [null, null]} />
              ) : (
                <Floater id="f11b" t={t} x={430} y={860} s={1} size={0.92} k={0.9} band="coral" mood="happy2" seed={1} />
              )}
              <Splash t={t} a={swap + 1.02} x={430} y={860} s={1.3} />
              <Splash t={t} a={swap + 1.08} x={1500} y={860} s={1.3} />
            </Spa>
          )],
          [eve, () => {
            const u1 = hop(t, some - 0.7, some - 0.05, [430, 1000], [770, 950], 170),
              u2 = hop(t, some - 0.1, some + 0.6, [1500, 1010], [1120, 950], 120);
            return (
              <Spa t={t} dusk={pr(t, eve, eve + 0.9)} v={fly(t, [[eve, 960, 640, 1.06], [some, 960, 740, 1.24], [gf - 0.5, 1120, 720, 1.24], [LE(11) + 0.6, 1140, 720, 1.32]])}>
                {t < some - 0.7 ? <Floater id="f11c" t={t} x={430} y={870} s={1.05} size={1.05} k={0.12} band="coral" mood="happy" seed={1} /> : <Twin t={t} x={u1[0]} y={u1[1]} s={1.05} size={1.05} k={0.12} band="coral" mood="happy2" lx={0.9} seed={1} arms={t > gf - 0.2 ? [null, [150, 12]] : [null, null]} />}
                {t < some - 0.1 ? <Floater id="f11d" t={t} x={1500} y={870} s={1.05} size={0.9} k={1} band="aqua" bandDown={1} mood="worry" /> : <Twin t={t} x={u2[0]} y={u2[1]} s={1.05} size={0.9} k={1} bend={0.45 + sn(t, 1.7) * 0.12} band="aqua" bandDown={kf(t, [[gf - 0.2, 1], [gf + 0.15, 0.1]])} mood={t > gf ? 'shock' : 'worry'} lx={0.8} ly={-0.3} />}
                <Splash t={t} a={some - 0.66} x={430} y={870} s={1.2} />
                <Splash t={t} a={some - 0.06} x={1500} y={870} s={1.2} />
                <Portrait t={t} x={mix(2350, 1490, pr(t, gf - 0.75, gf - 0.1, back))} y={650} s={1.02} a={sn(t, 2.2) * 2} />
                {t > gf - 0.2 && (
                  <g transform={`translate(${mix(700, 930, pr(t, gf - 0.2, gf + 0.25, back))} 960) scale(.86)`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
                    <path d="M-70 0V-84M76 0V-76" strokeWidth={16} />
                    <path d="M-70 0V-84M76 0V-76" strokeWidth={8} stroke="#dca566" />
                    <path d="M-104 -196Q-90 -96 -70 -88H96L100 -120H-50Q-66 -130 -74 -206Z" fill="#fffaf0" />
                  </g>
                )}
              </Spa>
            );
          }, 960, 420],
        ]}
      />
      <Pop t={t} a={want} b={swap} x={1330} y={150} s={96} c="#ffffff" edge="#1f74c9" r={4}>
        my water!
      </Pop>
    </g>
  );
};

/* 12  Is there no pool where nothing happens? ... Many hospital drips match your blood that way. */
const S12: React.FC<T> = ({t}) => {
  const no = wd(12, 'no'),
    one = wd(12, 'one'),
    b0 = wd(12, 'Outside') + 0.1,
    strong = wd(12, 'strong'),
    iso = wd(12, 'isotonic'),
    cin = wd(12, 'in'),
    cout = wd(12, 'out'),
    even = wd(12, 'even'),
    c0 = wd(12, 'It', 1) > even ? wd(12, 'It', 1) - 0.12 : wd(12, 'It', 2) - 0.12,
    drip = wd(12, 'Many') - 0.1,
    match = wd(12, 'match');
  const leaf = cl((t - c0 - 0.4) / 2.2),
    lx = 960 + Math.sin(leaf * 11) * 90 * (1 - leaf),
    ly = mix(120, 900, leaf);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s12"
        s={[
          [0, () => {
            const p1 = pr(t, no - 0.35, no + 0.1, back),
              p2 = pr(t, no + 0.45, no + 0.9, back);
            return (
              <Set id="courtyard" v={fly(t, [[L(12) - 0.4, 960, 460, 1.02], [no, 960, 520, 1.12], [one - 0.4, 960, 560, 1.08], [one + 0.3, 960, 720, 1.2], [b0 + 0.4, 960, 860, 1.8]])}>
                <clipPath id="arcL">
                  <rect x={507} y={300} width={240} height={440} />
                </clipPath>
                <clipPath id="arcR">
                  <rect x={1172} y={300} width={240} height={440} />
                </clipPath>
                <g clipPath="url(#arcL)">
                  <Twin t={t} x={mix(390, 590, p1)} y={712} s={0.8} size={0.9} k={0.9} band="aqua" mood="happy2" lx={0.9} a={12 * p1} />
                </g>
                <g clipPath="url(#arcR)">
                  <Twin t={t} x={mix(1530, 1330, p2)} y={712} s={0.8} size={1.05} k={0.12} band="coral" mood="happy2" lx={-0.9} seed={1} a={-12 * p2} />
                </g>
                <Clock t={t} x={960} y={262} s={0.44} h={3 + (t - L(12)) * 0.01} />
                <Shimmer t={t} y0={830} y1={970} x0={470} x1={1450} n={16} c="#ffffff" o={0.7} />
                <Man t={t} id="bored" x={1640} y={905} gh={600} mood="sly" lx={-0.5} ly={0.2} />
                {t > one - 0.05 && <Twinkle t={t} a={one - 0.05} x={960} y={880} r={420} n={10} />}
              </Set>
            );
          }],
          [b0, () => {
            const v = fly(t, [[b0, 960, 600, 1.4], [strong, 960, 545, 1.06], [even, 960, 545, 1.0], [c0, 960, 545, 1.04]]);
            return (
              <g>
                <Place id="courtyard_blur" v={v} d={0.5} />
                <Layer v={v}>
                  <Cut t={t} mode="even" salt={4} juice={4} calm crowd={[8, 8]} r={38} y0={250} y1={890} low={890} per={5.2} outC="#7fdcec" inC="#c9b8ff" o={[0.62, 0.62]} />
                </Layer>
                <Bubbles t={t} n={16} />
              </g>
            );
          }, 960, 760],
          [c0, () => {
            const roll = pr(t, drip - 0.1, drip + 0.9, eo),
              eye = t > c0 + 0.4 && t < c0 + 3 ? cl((ly - 560) / 340, -1, 1) : 0;
            const bits = (kind: 'drip' | 'blood') =>
              [...Array(6)].map((_, i) => {
                const g = (i / 6) * 6.28 + 0.4,
                  x = Math.cos(g) * (kind === 'blood' ? 114 : 92) + sn(t, 3, i * 0.2) * 6,
                  y = Math.sin(g) * (kind === 'blood' ? 114 : 92) + sn(t, 2.6, i * 0.3) * 6;
                return <Ion key={i} t={t} x={x} y={y} r={23} kind={i % 2} seed={i} look={sn(t, 3, i * 0.1)} />;
              });
            return (
              <Set id="courtyard" v={fly(t, [[c0, 960, 700, 1.22], [drip, 960, 660, 1.16], [match - 0.3, 960, 560, 1.02], [LE(12) + 0.6, 960, 560, 1.05]])}>
                <Man t={t} id="bored" x={1640} y={905} gh={600} mood="sly" lx={leaf < 1 ? -0.9 : 0} ly={eye} />
                {roll > 0 && <Drip t={t} x={mix(-300, 300, roll)} y={880} s={0.92} go={1 - roll} />}
                <clipPath id="pool12">
                  <path d="M0 0H1920V895H1488A528 88 0 0 1 432 895H0Z" />
                </clipPath>
                <g clipPath="url(#pool12)">
                <Floater id="f12a" t={t} x={770} y={890} s={1.05} deep={40} size={0.92} k={0.6} band="aqua" mood="calm" lx={leaf < 1 && leaf > 0 ? 0.7 : 0} ly={eye} shade={false} />
                <Floater id="f12b" t={t} x={1150} y={890} s={1.05} deep={40} size={1.03} k={0.12} band="coral" mood="calm" lx={leaf < 1 && leaf > 0 ? -0.7 : 0} ly={eye} seed={1} shade={false} />
                </g>
                {leaf > 0 && (
                  <g transform={`translate(${lx} ${ly}) rotate(${leaf < 1 ? Math.sin(leaf * 11) * 50 : 8}) scale(1 ${leaf < 1 ? 1 : 0.5})`}>
                    <path d="M-40 0Q-10 -30 40 0Q-10 30 -40 0Z" fill="#7fc14e" stroke={LEAF} strokeWidth={5} strokeLinejoin="round" />
                    <path d="M-52 0H34" stroke={LEAF} strokeWidth={4} strokeLinecap="round" />
                  </g>
                )}
                {leaf >= 1 && <Splash t={t} a={c0 + 2.6} x={960} y={906} s={0.35} />}
                {t > match - 0.3 && (
                  <g>
                    {([[690, 'drip'], [1240, 'blood']] as [number, 'drip' | 'blood'][]).map(([x, k], i) => (
                      <g key={k} transform={`translate(${x} 420) scale(${popIn(t, match - 0.3 + i * 0.35)})`}>
                        <circle r={206} fill="#fff" stroke={NAVY} strokeWidth={8} />
                        <circle r={186} fill={i ? '#ffd9d0' : '#c4eef9'} />
                        {i === 1 && <Blood t={t} x={0} y={0} r={62} mood="happy2" />}
                        {bits(k)}
                        <path d="M-140 -90Q-110 -140 -60 -156" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity=".9" />
                      </g>
                    ))}
                    <g transform={`translate(965 420) scale(${popIn(t, match + 0.5)})`}>
                      <circle r={66} fill="#ffd23a" stroke={NAVY} strokeWidth={8} />
                      <path d="M-30 -16H30M-30 16H30" stroke={NAVY} strokeWidth={15} strokeLinecap="round" />
                    </g>
                  </g>
                )}
              </Set>
            );
          }, 960, 640],
        ]}
      />
      <Side t={t} a={b0 + 0.3} b={c0} x={420} c="#1f8fb0">
        outside
      </Side>
      <Side t={t} a={strong} b={c0} x={960} c="#c98a1e">
        as strong as
      </Side>
      <Side t={t} a={wd(12, 'inside')} b={c0} x={1500} c="#7d52c4">
        inside
      </Side>
      <Label t={t} a={iso} b={c0} x={960} y={104} c="#c98a1e" s={84}>
        ISOTONIC
      </Label>
      <Count t={t} a={cin} b={c0} x={360} y={116} dir={1} n={4} s={1.1} />
      <Count t={t} a={cout} b={c0} x={1560} y={116} dir={-1} n={4} s={1.1} />
      <Pop t={t} a={wd(12, 'boring')} b={drip} x={960} y={150} s={110} c="#ffffff" edge="#1f8fb0">
        nothing happens
      </Pop>
      <Side t={t} a={match} b={LE(12) + 0.5} x={690} y={130} c="#1f8fb0">
        drip
      </Side>
      <Side t={t} a={match + 0.35} b={LE(12) + 0.5} x={1240} y={130} c="#d2432f">
        blood
      </Side>
    </g>
  );
};

/* 13  Because your cells have no wall ... boring is exactly what you want. */
const S13: React.FC<T> = ({t}) => {
  const cells = wd(13, 'cells'),
    wall = wd(13, 'wall'),
    put = wd(13, 'Put') - 0.12,
    shr = wd(13, 'shrinks'),
    plain = wd(13, 'plain'),
    swell = wd(13, 'swell'),
    burst = wd(13, 'bursts') + 0.05,
    so = wd(13, 'So') - 0.1,
    bor = wd(13, 'boring');
  const sh = pr(t, shr - 0.25, shr + 0.5),
    sw = pr(t, swell - 0.2, burst, (x) => x * x),
    bd = t - burst;
  const soft = t > wall - 0.1 ? Math.max(0, Math.sin((t - wall + 0.1) * 12)) * cl(1.5 - (t - wall)) : 0;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s13"
        s={[
          [0, () => (
            <Set id="kitchen_blur" v={fly(t, [[L(13) - 0.4, 960, 540, 1.02], [cells - 0.2, 1000, 545, 1.08], [wall, 1010, 555, 1.14], [put, 1010, 555, 1.16]])}>
              <Man t={t} id="offer" x={1000} y={1330} gh={1220} mood={t > cells ? 'happy2' : 'calm'} ly={0.9} lx={0.1} shade={false} />
              {t > cells - 0.15 && (
                <g>
                  <Glow x={1073} y={570} r={260} c="#ffffff" o={0.9 * popIn(t, cells - 0.15)} />
                  <Blood t={t} x={1073} y={mix(680, 575, pr(t, cells - 0.15, cells + 0.35, back))} r={112 * popIn(t, cells - 0.15)} mood={t > wall - 0.2 ? 'shock' : 'happy2'} soft={soft} lx={0.5} />
                  {t > wall - 0.35 && (
                    <g transform={`translate(${1226 - soft * 32} 575)`} stroke="#6d1420" strokeWidth={5}>
                      <path d="M84 80Q60 10 14 0" stroke="#6d1420" strokeWidth={17} fill="none" strokeLinecap="round" />
                      <path d="M84 80Q60 10 14 0" stroke="#ee5548" strokeWidth={8} fill="none" strokeLinecap="round" />
                      <circle r={20} fill="#ff9a8c" />
                    </g>
                  )}
                </g>
              )}
            </Set>
          )],
          [put, () => {
            const v = knock(fly(t, [[put, 960, 580, 1.04], [shr - 0.6, 620, 610, 1.4], [plain - 0.2, 660, 610, 1.36], [plain + 0.6, 1300, 610, 1.38], [burst, 1330, 610, 1.46], [so, 1200, 600, 1.2], [bor - 0.1, 960, 610, 1.42], [LE(13) + 0.6, 960, 620, 1.7]]), t, burst, 9);
            return (
              <Set id="courtyard_blur" v={v}>
                <path d="M-200 800H2200V1200H-200Z" fill="#fffdf7" stroke="#9db0ba" strokeWidth={6} />
                <path d="M120 836H1800L1860 930H60Z" fill="#dfeaf0" stroke="#7c94a4" strokeWidth={6} strokeLinejoin="round" />
                <Glass t={t} x={420} y={680} s={1.06} c="#a6def0">
                  {[...Array(12)].map((_, i) => {
                    const g = (i / 12) * 6.28;
                    return <Ion key={i} t={t} x={Math.cos(g) * (150 + (i % 3) * 14) + sn(t, 3, rnd(i)) * 6} y={34 + Math.sin(g) * (106 + (i % 2) * 14) + sn(t, 2.5, rnd(i * 2)) * 5} r={15} kind={i % 2} seed={i} />;
                  })}
                  <Blood t={t} x={0} y={30} r={98} shrink={sh} mood={sh > 0.4 ? 'worry' : 'happy2'} lx={sh > 0.4 ? 0 : 0.5} />
                  <Walkers t={t} mode="out" mx={-84} y0={-40} y1={100} reach={76} per={1.9} r={11} o={cl(sh * 6)} />
                </Glass>
                <Glass t={t} x={960} y={680} s={1.06} c="#bdeaf6">
                  {[...Array(5)].map((_, i) => {
                    const g = (i / 5) * 6.28 + 0.3;
                    return <Ion key={i} t={t} x={Math.cos(g) * 164} y={34 + Math.sin(g) * 112} r={15} kind={i % 2} seed={i} />;
                  })}
                  <Blood t={t} x={0} y={24} r={98} mood={t > bor ? 'calm' : 'sly'} ly={t > so - 0.3 ? 0.9 : 0} lx={t > so - 0.3 ? 0 : t > plain ? 0.8 : -0.8} seed={2} />
                  <Walkers t={t} mode="even" mx={-94} y0={-50} y1={90} reach={66} per={2.6} r={10} />
                  <Paper t={t} x={0} y={mix(330, 96, pr(t, so - 0.3, so + 0.3, back))} s={pr(t, so - 0.3, so)} turn={pr(t, bor + 0.25, bor + 0.9)} />
                </Glass>
                <Glass t={t} x={1500} y={680} s={1.06} c="#cdf3fb">
                  {bd < 0 ? (
                    <g>
                      <Blood t={t} x={sw * sn(t, 0.09) * 4} y={26} r={98} swell={sw} mood={sw > 0.35 ? 'shock' : 'happy2'} lx={-0.4} seed={1} />
                      <Walkers t={t} mode="in" mx={-98 - sw * 14} y0={-50} y1={100} reach={80} per={1.7} r={11} o={cl((t - plain) * 2)} />
                    </g>
                  ) : (
                    <g>
                      <ellipse cy={34} rx={mix(120, 200, pr(t, burst, burst + 0.8, eo))} ry={mix(110, 118, pr(t, burst, burst + 0.8, eo))} fill="#f0655a" opacity={0.42 * cl(1.6 - bd * 0.4)} />
                      {[...Array(22)].map((_, i) => {
                        const g = rnd(i) * 6.28,
                          q = eo(cl(bd / 0.9)) * (60 + rnd(i * 3) * 116);
                        return <circle key={i} cx={Math.cos(g) * q * 1.05} cy={34 + Math.sin(g) * q * 0.72 + bd * 3} r={4 + rnd(i * 7) * 8} fill="#d8323a" />;
                      })}
                      <g transform={`translate(0 ${mix(30, 116, pr(t, burst + 0.2, burst + 2))}) scale(1 ${mix(1, 0.4, pr(t, burst, burst + 0.8))})`}>
                        <path d="M-96 0Q-80 -60 -30 -40Q-10 -74 24 -44Q70 -66 92 -6Q70 44 20 30Q-20 52 -50 28Q-90 34 -96 0Z" fill="#ffd9d0" stroke="#c77a72" strokeWidth={5} opacity=".85" strokeLinejoin="round" />
                      </g>
                    </g>
                  )}
                </Glass>
              </Set>
            );
          }, 960, 640],
        ]}
      />
      <Pop t={t} a={wd(13, 'no')} b={put} x={470} y={300} s={130} c="#ffffff" edge="#d2432f" r={-4}>
        no wall!
      </Pop>
      <Side t={t} a={wd(13, 'very')} b={shr - 0.1} x={960} y={130} c="#d2432f">
        very salty water
      </Side>
      <Side t={t} a={shr} b={plain - 0.1} x={960} y={130} c="#d2432f">
        it shrinks
      </Side>
      <Side t={t} a={plain} b={swell - 0.05} x={960} y={130} c="#1f8fb0">
        plain water
      </Side>
      <Side t={t} a={swell} b={burst - 0.05} x={960} y={130} c="#1f8fb0">
        it swells
      </Side>
      <Side t={t} a={burst} b={so} x={960} y={130} c="#d2432f">
        it bursts
      </Side>
      <Side t={t} a={bor} b={LE(13) + 0.5} x={960} y={130} c="#c98a1e">
        boring is good
      </Side>
    </g>
  );
};

/* 14  Now think of a mango pickle ... Most germs cannot. */
const S14: React.FC<T> = ({t}) => {
  const mango = wd(14, 'mango'),
    b0 = wd(14, 'With') - 0.12,
    more = wd(14, 'more'),
    backw = wd(14, 'comes'),
    germ = wd(14, 'The', 2) - 0.1,
    plans = wd(14, 'plans'),
    c0 = wd(14, 'So') - 0.12,
    months = wd(14, 'months'),
    can = wd(14, 'cannot');
  const loose = pr(t, wd(14, 'germs') + 0.1, wd(14, 'mango', 3) + 0.3),
    walk = pr(t, germ, germ + 1.3, eo);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s14"
        s={[
          [0, () => (
            <Set id="pantry" v={fly(t, [[L(14) - 0.4, 960, 540, 1.03], [mango, 860, 520, 1.16], [b0 + 0.4, 700, 560, 1.75]])}>
              <Behind id="c14" y={912}>
                <Man t={t} id="offer" x={700} y={1230} gh={1040} mood="happy2" ly={0.6} shade={false} />
              </Behind>
              <Jar t={t} x={700} y={664 + sn(t, 2.8) * 3} s={0.86} />
              <Twinkle t={t} a={mango} x={700} y={540} r={170} n={7} />
            </Set>
          )],
          [b0, () => {
            const v = fly(t, [[b0, 1000, 560, 1.5], [more - 0.3, 960, 545, 1.02], [germ, 960, 545, 1.1]]);
            return (
              <g>
                <Place id="pickleworld" v={v} d={0.5} />
                <Layer v={v}>
                  <Cut t={t} mode="out" wall mx={1040} salt={16} ionsFar={7} juice={5} crowd={[4, 9]} r={38} y0={250} y1={890} low={890} per={3.4} outC="#ffe28a" inC="#ffb43a" o={[0.3, 0.62]} />
                </Layer>
              </g>
            );
          }, 700, 560],
          [germ, () => (
            <Set id="pickleworld" v={fly(t, [[germ, 900, 700, 1.3], [plans, 960, 700, 1.42], [c0, 980, 690, 1.52]])}>
              {[0, 1, 2].map((i) => {
                const x = mix(-300 - i * 60, [560, 930, 1300][i], walk),
                  y = [880, 940, 890][i];
                return (
                  <g key={i}>
                    <Germ t={t} x={x} y={y} s={1.12} loose={loose} go={walk < 0.98 ? 1 : 0} mood={loose > 0.5 ? 'worry' : 'happy2'} lx={loose > 0.5 ? 0 : 0.7} seed={i} plan={i === 1 ? popIn(t, germ + 0.9) * (1 - 0.0 * loose) : 0} />
                    {walk > 0.9 && <Walkers t={t} a={i * 0.7} mode="out" mx={x - 118} y0={y - 176} y1={y - 10} reach={92} per={2.2} r={15} o={pr(t, germ + 1.0, germ + 1.4)} />}
                  </g>
                );
              })}
              {[...Array(9)].map((_, i) => <Ion key={i} t={t} x={260 + i * 175 + sn(t, 4, rnd(i)) * 30} y={470 + rnd(i * 3) * 130} r={24} kind={i % 2} seed={i} />)}
            </Set>
          ), 500, 700],
          [c0, () => (
            <Set id="pantry" v={fly(t, [[c0, 640, 720, 1.5], [months, 860, 700, 1.36], [can - 0.3, 1290, 740, 1.44], [LE(14) + 0.6, 1310, 750, 1.5]])}>
              {[330, 1700].map((x, i) => <Jar key={i} t={t} x={x} y={980} s={0.92} />)}
              <Jar t={t} x={620} y={1010} s={1.02} />
              {[330, 620].map((x, i) => {
                const p = ((t - c0) * 0.5 + i * 0.3) % 1;
                return <Spark key={i} x={x - 80 + p * 160} y={780} r={44 * Math.sin(p * Math.PI)} c="#ffffff" />;
              })}
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`rotate(${i === 2 ? kf(t, [[can + 0.1, 0], [can + 0.5, 84], [can + 0.62, 76], [can + 0.75, 84]], ei) : 0} 1532 1000)`}>
                  <Case x={1210 + i * 130} y={1000} s={1.08} seed={i} />
                </g>
              ))}
              <Months t={t} x={930} y={1000} s={0.98} a={c0 + 0.2} b={months + 0.7} />
            </Set>
          ), 960, 700],
        ]}
      />
      <Pop t={t} a={mango} b={b0} x={1430} y={280} s={104} c="#ffffff" edge="#e07a12" r={-3}>
        mango pickle
      </Pop>
      <Side t={t} a={wd(14, 'much')} b={germ} x={380} c="#d2432f">
        very salty
      </Side>
      <Side t={t} a={wd(14, 'outside')} b={germ} x={1500} c="#e07a12">
        inside the mango
      </Side>
      <Count t={t} a={more} b={germ} x={1420} y={116} dir={-1} n={5} s={1.25} />
      <Count t={t} a={backw} b={germ} x={500} y={116} dir={1} n={2} s={1} c="#5fb9f2" />
      <Pop t={t} a={months} b={can - 0.15} x={960} y={190} s={120} c="#ffffff" edge="#e07a12">
        months
      </Pop>
    </g>
  );
};

/* 15  And your salad? ... through millions of little doors. */
const Mini15: React.FC<{t: number; x: number; y: number; i: number; near: boolean}> = ({t, x, y, i, near}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-140} y={-108} width={280} height={216} rx={38} fill="#dff5d0" stroke={LEAF} strokeWidth={9} />
    <rect x={-131} y={-99} width={262} height={198} rx={32} fill="none" stroke="#a9d873" strokeWidth={15} />
    <rect x={-112} y={-82} width={224} height={164} rx={44} fill="url(#pBag)" stroke="#8d61d2" strokeWidth={9} />
    {near && (
      <g>
        <g transform="translate(34 -8)">
          <Face t={t} r={66} mood="calm" lx={-0.6} skin="#eefadd" ink="#2c2358" seed={i} gap={0.32} />
        </g>
        <Tiny x={-92} y={78} s={0.84} bow={Math.max(0, sn(t, 1.1, rnd(i)))} />
      </g>
    )}
    {crossing(t, rnd(i) * 3, 'out', 2.3).map((m) => {
      const k = cl(Math.min(m.p, 1 - m.p) * 8),
        X = -126 + m.dir * (m.p * 2 - 1) * 104,
        Y = -62 + m.lane * 20;
      return near ? (
        <H2O key={m.i} t={t} x={X} y={Y} r={11 * k} look={m.dir} seed={m.i} legs={0} />
      ) : (
        <circle key={m.i} cx={X} cy={Y} r={13 * k} fill="#5fb9f2" stroke="#fff" strokeWidth={3} />
      );
    })}
  </g>
);
const S15: React.FC<T> = ({t}) => {
  const land = wd(15, 'salt'),
    dis = wd(15, 'dissolves'),
    film = wd(15, 'film'),
    out = wd(15, 'Outside'),
    strong = wd(15, 'stronger'),
    b0 = wd(15, 'inside') + 0.35,
    leave = wd(15, 'out'),
    comes = wd(15, 'comes'),
    mil = wd(15, 'millions') - 0.35,
    doors = wd(15, 'doors') - 0.1;
  const p = pr(t, dis, dis + 0.9),
    spread = pr(t, dis + 0.1, film + 0.2, eo);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s15"
        s={[
          [0, () => {
            const v = knock(fly(t, [[L(15) - 0.4, 960, 640, 1.02], [land, 960, 700, 1.3], [film, 960, 740, 1.16], [strong, 960, 740, 1.3], [b0 + 0.3, 960, 790, 8]]), t, land, 6);
            return (
              <Set id="kitchen_blur" v={v}>
                <ellipse cx={960} cy={890} rx={860} ry={230} fill="#fff" stroke={NAVY} strokeWidth={7} />
                <ellipse cx={960} cy={880} rx={760} ry={190} fill="#e9f1f5" />
                <Slice x={440} y={800} r={230} f={0.36} film={spread * 0.8} />
                <Slice x={1500} y={810} r={230} f={0.36} film={spread * 0.8} />
                <Slice x={960} y={820} r={420} f={0.36} film={spread} />
                {spread > 0 &&
                  [...Array(18)].map((_, i) => {
                    const g = i * 2.4,
                      q = spread * 372 * Math.sqrt((i + 0.6) / 18);
                    return <Ion key={i} t={t} x={960 + Math.cos(g) * q} y={812 + Math.sin(g) * q * 0.34 - Math.sin(cl(spread) * Math.PI) * 30} r={25} kind={i % 2} seed={i} feel={spread < 0.8 ? 'joy' : 'wait'} look={sn(t, 2, rnd(i))} />;
                  })}
                {t < dis + 0.95 && (
                  <g opacity={1 - pr(t, dis + 0.7, dis + 0.95)}>
                    <Cube x={960} y={t < land ? mix(-60, 760, cl((t - land + 0.5) / 0.5) ** 2) : 760 + p * 46} r={66 * (1 - p * 0.75)} a={t < land ? (t - land) * 200 : 0} />
                  </g>
                )}
                <Poof t={t} a={land} x={960} y={800} r={160} c="#ffffff" />
                {spread > 0.6 && [0, 1].map((i) => <ellipse key={i} cx={i ? 1376 : 544} cy={842 + ((t * 40 + i * 30) % 60)} rx={9} ry={14} fill="#9fe3f7" stroke="#3a9cc4" strokeWidth={3} />)}
              </Set>
            );
          }],
          [b0, () => {
            const v = fly(t, [[b0, 960, 540, 2.2], [leave, 980, 540, 1.3], [mil, 1020, 520, 1.02], [doors - 0.05, 960, 540, 0.245]]),
              far = pr(t, mil + 0.25, doors - 0.1);
            return (
              <g>
                <Place id="celltown" v={{...v, z: Math.max(1, v.z)}} d={0.3} />
                {far > 0 && <Place id="kitchen_blur" v={{...v, z: 1.2}} d={1} op={far} />}
                <Layer v={v}>
                  <g opacity={far}>
                    <Slice x={960} y={540} r={1800} f={1} film={0.5 * far} />
                  </g>
                  {[...Array(13 * 13)].map((_, i) => {
                    const c = (i % 13) - 6,
                      q = Math.floor(i / 13) - 6,
                      x = 960 + c * 340 + (q % 2 ? 170 : 0),
                      y = 540 + q * 262;
                    if (Math.hypot(x - 960, y - 540) > 1440) return null;
                    const [X, Y] = proj(v, x, y);
                    if (X < -300 * v.z || X > 1920 + 300 * v.z || Y < -200 * v.z || Y > 1080 + 200 * v.z) return null;
                    return <Mini15 key={i} t={t} x={x} y={y} i={i} near={v.z > 0.5} />;
                  })}
                </Layer>
              </g>
            );
          }, 960, 620],
          [doors, () => {
            const fall = cl((t - doors - 0.28) / 0.42) ** 2,
              sz = pr(t, doors - 0.2, doors + 0.25);
            return (
              <Set id="kitchen_blur" v={fly(t, [[doors, 960, 420, 1.5], [doors + 0.4, 960, 560, 1.12], [LE(15) + 0.6, 960, 600, 1.16]])}>
                <Bowl t={t} x={960} y={850} w={1060} water={1}>
                  {FLOAT.slice(0, 5).map(([x, y, r], i) => <Slice key={i} x={x * 1.1 + (x > 0 ? 60 : -60)} y={y + sn(t, 2.2, rnd(i)) * 8} r={r} ring={i === 4} />)}
                </Bowl>
                <Slice x={960} y={250} r={360} f={0.3} film={0.7} />
                {fall < 1 && <path transform={`translate(960 ${mix(392, 850, fall)}) scale(${sz * 1.3})`} d="M0 -40C22 -8 36 8 36 32A36 36 0 0 1 -36 32C-36 8 -22 -8 0 -40Z" fill="#8edbf5" stroke="#3a9cc4" strokeWidth={5} />}
                <Splash t={t} a={doors + 0.7} x={960} y={850} s={1} />
              </Set>
            );
          }, 960, 540],
        ]}
      />
      <Pop t={t} a={wd(15, 'thin')} b={out - 0.1} x={960} y={170} s={110} c="#ffffff" edge="#d2432f">
        a thin, salty film
      </Pop>
      <Side t={t} a={strong} b={b0 - 0.3} x={960} y={170} c="#d2432f">
        outside: stronger
      </Side>
      <Count t={t} a={leave} b={mil} x={1200} y={110} dir={-1} n={5} s={1.2} />
      <Count t={t} a={comes} b={mil} x={720} y={110} dir={1} n={2} s={0.95} c="#5fb9f2" />
    </g>
  );
};

/* 16  So who put water in the salad? The cucumber did ... add the salt at the very end. */
const S16: React.FC<T> = ({t}) => {
  const who = wd(16, 'who'),
    cuc = wd(16, 'cucumber'),
    did = wd(16, 'did'),
    own = wd(16, 'own'),
    b0 = wd(16, 'That') - 0.02,
    c0 = wd(16, 'salt') - 0.3,
    end = wd(16, 'end');
  const turn = pr(t, cuc - 0.35, cuc + 0.1, back),
    bx = mix(kf(t, [[who, 420], [who + 0.55, 780], [who + 1.1, 1120], [cuc - 0.35, 780]]), 1500, turn),
    leave = pr(t, did + 0.4, own + 0.5, ei);
  const hand = at('sprinkle', 1060, 1040, 860, 34, 44),
    slide = pr(t, end + 0.42, LE(16) + 0.7, ei);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s16"
        s={[
          [0, () => (
            <Set id="kitchen_blur" v={fly(t, [[L(16) - 0.4, 960, 620, 1.04], [cuc - 0.4, 960, 640, 1.08], [did, 1230, 690, 1.34], [b0, 1300, 700, 1.46]])}>
              <path d="M150 330H1840V962H150Z" fill="#fffdf4" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
              {[420, 530, 640, 750, 860].map((y, i) => (
                <path key={y} d={`M170 ${y}H1820`} stroke={i % 2 ? '#a9d8e6' : '#ffb9ab'} strokeWidth={7} />
              ))}
              <path d={`M${bx - 60} -200H${bx + 60}L${bx + 220} 1016H${bx - 220}Z`} fill="#ffe25a" opacity=".4" />
              <path d="M-200 960H2200V1200H-200Z" fill="#f3f1ee" stroke="#a8b2b8" strokeWidth={6} />
              <ellipse cx={bx} cy={1016} rx={220} ry={40} fill="#fff3a8" opacity=".8" />
              <TapGuy t={t} x={430} y={1016} s={1.18} mood={turn > 0.5 ? 'happy2' : 'worry'} lx={turn > 0.5 ? 0.9 : 0} />
              <Jug t={t} x={800} y={1020} s={1.32} mood={turn > 0.5 ? 'happy2' : 'worry'} lx={turn > 0.5 ? 0.9 : 0} />
              <Twin t={t} x={1500} y={1022} s={1.5} size={0.96} k={0.45} mood={t > own - 0.1 ? 'worry' : t > cuc - 0.1 ? 'shock' : 'calm'} lx={t > own ? 0 : -0.8} arms={t > own - 0.25 ? [null, [112, -126 + sn(t, 0.6) * 8]] : [null, null]} />
              <g opacity={1}>
                <CloudGuy t={t} x={1130 - leave * 200} y={850 - leave * 900} s={1.24} mood={turn > 0.5 && t < did + 0.3 ? 'happy2' : 'worry'} lx={leave > 0 ? -0.9 : turn > 0.5 ? 0.9 : 0} />
              </g>
              {t > own - 0.1 && [0, 1, 2].map((i) => {
                const q = ((t - own) * 0.9 + i / 3) % 1;
                return <path key={i} transform={`translate(${1390 + i * 100} ${850 + q * 160}) scale(${0.42 * Math.sin(q * Math.PI)})`} d="M0 -40C22 -8 36 8 36 32A36 36 0 0 1 -36 32C-36 8 -22 -8 0 -40Z" fill="#8edbf5" stroke="#3a9cc4" strokeWidth={8} />;
              })}
            </Set>
          )],
          [b0, () => (
            <Set id="kitchen" v={fly(t, [[b0, 1180, 560, 1.32], [c0, 1100, 560, 1.14]])}>
              <Behind id="c16">
                {[1888, 1762, 1636].map((x, i) => <ChairBack key={i} x={x} y={[946, 954, 948][i]} s={0.92} />)}
                <Man t={t} id="call" x={1090} y={1000} gh={770} mood="laugh" lx={0.6} a={sn(t, 0.7) * 2.5} shade={false} />
              </Behind>
              <Bowl t={t} x={640} y={920} w={400}>
                {FLOAT.map(([x, y, r], i) => <Slice key={i} x={x * 0.4} y={y * 0.36 - 6} r={r * 0.44} />)}
              </Bowl>
            </Set>
          ), 1090, 420],
          [c0, () => (
            <Set id="kitchen" v={fly(t, [[c0, 900, 560, 1.04], [end, 860, 600, 1.16], [LE(16) + 0.7, 960, 600, 1.12]])}>
              <Behind id="c16b">
                {[1888, 1762, 1636].map((x, i) => <ChairBack key={i} x={x} y={[946, 954, 948][i]} s={0.92} />)}
                <Man t={t} id="sprinkle" x={1060} y={1040} gh={860} mood={t > end ? 'happy2' : 'sly'} lx={t > end ? 0.5 : -0.8} ly={0.6} shade={false} a={t > end - 0.1 && t < end + 0.25 ? sn(t, 0.12) * 1.2 : 0} />
              </Behind>
              <g transform={`translate(${slide * 1500} 0)`}>
                <Bowl t={t} x={hand[0]} y={912} w={430}>
                  {FLOAT.map(([x, y, r], i) => <Slice key={i} x={x * 0.42} y={y * 0.38 - 6} r={r * 0.46} />)}
                </Bowl>
                {[...Array(8)].map((_, i) => {
                  const d = t - end + 0.05 - i * 0.02;
                  if (d < 0) return null;
                  return <Cube key={i} x={hand[0] + (rnd(i) - 0.5) * (20 + 200 * cl(d))} y={Math.min(hand[1] + 30 + 2700 * d * d, 890 + rnd(i * 3) * 30)} r={9} a={i * 40} />;
                })}
              </g>
              {slide > 0 && <g opacity={cl(slide * 4)}>{[0, 1, 2].map((i) => <rect key={i} x={hand[0] + slide * 1500 - 560 - i * 60} y={900 + i * 44} width={260} height={7} rx={3} fill="#fff" />)}</g>}
            </Set>
          ), 740, 300],
        ]}
      />
      <Pop t={t} a={wd(16, 'his') - 0.05} b={b0 - 0.02} x={960} y={170} s={124} c="#ffffff" edge="#1f74c9" r={-3}>
        his own water!
      </Pop>
      <Pop t={t} a={wd(16, 'very')} b={LE(16) + 0.4} x={430} y={230} s={124} c="#ffffff" edge="#2f8f4e" r={-4}>
        salt last!
      </Pop>
    </g>
  );
};

/* 17  And the twins? They are home ... Then a hand reaches for the salt. */
const S17: React.FC<T> = ({t}) => {
  const side = wd(17, 'side'),
    bowl = wd(17, 'bowl'),
    almost = wd(17, 'almost'),
    hand = wd(17, 'hand'),
    salt = wd(17, 'salt'),
    rec = LE(17) + 1.5;
  const up = t > hand - 0.1,
    q = pr(t, hand - 0.15, hand + 0.7, eo),
    drop = cl((t - salt + 0.1) / 1.55),
    k = 2600 / 1207;
  const hx = 1561,
    hy = 2656;
  const v = fly(t, [[L(17) - 0.4, 960, 640, 2.0], [side, 960, 650, 1.9], [bowl - 0.3, 960, 660, 1.7], [bowl + 0.8, 960, 660, 1.1], [hand - 0.2, 960, 640, 1.14], [hand + 0.7, 960, 560, 1.03], [rec, 960, 560, 1.06]]);
  const flat = pr(t, almost, almost + 0.4, back);
  return (
    <g>
      <Paint />
      <Set id="kitchen_blur" v={v}>
        <Glow x={1500} y={200} r={900} c="#ffe9a8" o={0.55} />
        <Bowl t={t} x={960} y={780} w={1120}>
          <Lettuce x={-330} y={-70} r={170} a={-24 + sn(t, 4) * 1.5} />
          <Lettuce x={330} y={-80} r={176} a={22 + sn(t, 4, 0.3) * 1.5} />
          <Tomato x={-404} y={20} r={84} />
          <Tomato x={412} y={14} r={92} />
          <Lemon x={-10} y={-196} r={92} a={20} />
          <Twin t={t} x={-152} y={140} s={1.42} size={0.98} k={0.14} band="aqua" legs="none" shade={false} mood={up ? 'shock' : 'calm'} shut={up || t > almost ? 0 : 0.95 * pr(t, side, side + 0.3)} lx={up ? 0.3 : t > almost ? 0.9 : 0} ly={up ? -1 : 0} bandDown={pr(t, salt + 0.35, salt + 1.3)} arms={t > salt + 0.25 ? [[-66, -40], [66, -40]] : [[-96, 60], [96, 60]]} />
          <Twin t={t} x={152} y={140} s={1.42} size={1} k={0.14} band="coral" legs="none" shade={false} mood={up ? 'shock' : 'calm'} shut={up || t > almost ? 0 : 0.95 * pr(t, side + 0.15, side + 0.45)} lx={up ? 0 : t > almost ? -0.9 : 0} ly={up ? -1 : 0} seed={1} arms={[[-96, 60], [96, 60]]} />
          <Tomato x={-262} y={112} r={62} />
          <Tomato x={278} y={118} r={56} />
        </Bowl>
        {flat > 0 && t < hand - 0.1 && (
          <g opacity={1 - pr(t, hand - 0.4, hand - 0.1)}>
            <Ruler x={960} y={mix(200, 572, flat)} w={620} a={0.9} />
          </g>
        )}
        {q > 0 && (
          <g transform={`translate(${(1 - q) * 1100} ${(1 - q) * -420})`}>
            <Man t={t} id="sprinkle" x={hx} y={hy} gh={2600} mood="happy2" lx={-0.8} ly={0.8} shade={false} />
          </g>
        )}
        {drop > 0 && drop < 1 && <Cube x={hx - (350.5 - 34) * k} y={mix(210, 640, drop)} r={24} a={drop * 260} />}
        {t > rec - 0.1 && (
          <g>
            <Splash t={t} a={rec - 0.1} x={820} y={760} s={1.6} />
            <Splash t={t} a={rec + 0.1} x={1120} y={760} s={1.6} />
          </g>
        )}
      </Set>
      <Motes t={t} n={26} c="#fff3c8" o={0.7} r={4} />
      <Recap
        t={t}
        a={rec}
        rows={['CELL MEMBRANE: water passes, salt does not', 'OSMOSIS: more water goes to the stronger side', 'HYPOTONIC: the cell swells', 'HYPERTONIC: the cell shrinks', 'CELL WALL: it does not burst']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#8edbea', 960, 600]},
  {C: S2, from: [AQUA, 900, 700]},
  {C: S3, k: 'dis'},
  {C: S4, from: ['#ffd23a', 1400, 600]},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#5fb9f2', 960, 700]},
  {C: S7, from: [CORAL, 960, 620]},
  {C: S8, from: ['#8edbea', 960, 540]},
  {C: S9, k: 'cut'},
  {C: S10, from: ['#e6f5bb', 960, 640]},
  {C: S11, k: 'zoom'},
  {C: S12, from: ['#ffd98a', 1140, 700]},
  {C: S13, from: ['#ff9a8c', 1280, 390]},
  {C: S14, from: ['#ffb92e', 960, 620]},
  {C: S15, from: ['#ffffff', 1200, 700]},
  {C: S16, from: ['#8edbea', 960, 860]},
  {C: S17, k: 'dis'},
];
