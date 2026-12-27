// Lines 15 to 18: the lunch bell, the factory, the aunt, and at last the chair.
import React from 'react';
import {Confetti, L, LE, Layer, Place, Pop, Recap, Sparks, Tag, Txt, back, cl, eio, eo, ei, fly, mix, pr, sn, wd} from '@kit';
import {BLUE, Both, Bubble, CREAM, Chair, Kid, LINE, NAVY, Paint, RUBY, Shade, Sweat, at, popIn, type Pose} from './cast';
import {Ballroom, Dancers, House, Lobby, Shots, floorTall} from './sets';
import {BG, BY, Zzz} from './part1';
import {F, Unit} from './science';
import {Bell, Gauge, Soup} from './props';
import {pusher} from './part3';
import {SIM, clock, count} from './sim';

type T = {t: number};
const lin = (x: number) => x;

/* 15  Now he has a plan ... more go in than come out. */
export const S15: React.FC<T> = ({t}) => {
  const rings = wd(15, 'rings') - 0.1,
    thirty = wd(15, 'Thirty') - 0.25,
    go = wd(15, 'leave') - 0.3,
    house = wd(15, 'The', 2) - 0.25;
  const C = clock([[house - 1, 84.98], [house + 0.6, 85.02], [wd(15, 'out') + 0.6, 85.9], [house + 12, 88]]);
  const m = Math.max(85.001, C.m(t)),
    r = SIM.rates[Math.floor(m)],
    ring = t > rings ? cl(1.4 - pr(t, rings + 1.6, rings + 2.6)) : 0;
  const [bx, by] = at('bell', 560, 1052, 640, 58, 46);
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <Ballroom v={fly(t, [[L(15) - 0.4, 790, 640, 1.22], [rings, 760, 620, 1.18], [thirty + 0.4, 900, 600, 1.08]])}>
            <Dancers t={t} n={24} show={(i) => ({id: i * 5 + 1, x: 900 + (i % 6) * 168 + (Math.floor(i / 6) % 2) * 80, y: [870, 910, 960, 1030][Math.floor(i / 6)], feel: t > rings ? 'shock' : 'joy', dance: t > rings ? 0.2 : 1, look: t > rings ? -1 : 0})} />
            <Shade x={570} y={1050} w={210} />
            <Kid t={t} id="bell" x={560} y={1052} gh={640} mood={t > rings ? 'laugh' : 'sly'} lx={0.6} a={sn(t, 1.9) * 0.7 + Math.sin(t * 21) * 0.5 * cl(ring)} />
            <Bell t={t} x={bx} y={by - 12} s={1.05 * popIn(t, L(15) + 0.2)} ring={cl(ring)} />
          </Ballroom>
        )],
        [thirty, () => {
          const X = (k: number, a: number) => mix(0, 2500, pr(t, go + a, go + a + 4.6, lin));
          return (
            <g>
              <Ballroom v={fly(t, [[thirty, 980, 720, 1.05], [house + 0.4, 1060, 730, 1.16]])}>
                <Dancers t={t} n={50} show={(i) => {
                  const out = i < 30, c = out ? i % 10 : (i - 30) % 7, row = out ? Math.floor(i / 10) : Math.floor((i - 30) / 7);
                  if (!out) return {id: i * 7 + 3, x: 220 + c * 92 + (row % 2) * 44, y: 868 + row * 20, feel: 'shock', dance: 0.15, look: 1};
                  const x0 = 350 + c * 108 + row * 30;
                  return {id: i * 7 + 3, x: x0 + X(i, (9 - c) * 0.06), y: 962 + row * 38, walk: t > go ? 1 : 0, dir: 1, feel: 'joy', dance: t > go ? 0 : 1};
                }} items={[
                  {y: 1000, el: <Soup key="s" t={t} x={1560 + X(0, -0.1)} y={1030} h={270} />},
                  {y: 1062, el: <g key="d"><Shade x={250 + X(0, 0.75)} y={1060} w={80} /><Kid t={t} id="dancer" x={250 + X(0, 0.75)} y={1060 - Math.abs(sn(t, 0.98)) * 22} gh={floorTall(1046) * 1.5} mood="laugh" a={sn(t, 0.98) * 6} flip={sn(t, 1.96) > 0} /></g>},
                ]} />
              </Ballroom>
              <Pop t={t} a={wd(15, 'Thirty') - 0.05} x={960} y={200} s={150} c={RUBY} edge={CREAM} r={-3}>30 go to lunch</Pop>
            </g>
          );
        }],
        [house, () => {
          const [l, b] = count(m);
          return (
            <g>
              <House t={t} C={C} two={1} v={fly(t, [[house, 1240, 640, 1.3], [wd(15, 'more') - 0.1, 960, 640, 1.15], [LE(15) + 1, 960, 650, 1.18]])} chairX={560} soft={1} chairProps={{pillow: 1}} boy={[pusher(t, 'worry', 1)]} board={{rates: [Math.round(r[0]), Math.round(r[1])]}}
                under={
                  <g>
                    <Gauge x={330} y={800} h={400} v={l} max={125} c={RUBY} name="lobby" marks={[100]} />
                    <Gauge x={1590} y={800} h={400} v={b} max={125} c={BLUE} name="ballroom" mark={50} marks={[50, 20]} />
                  </g>
                } />
              <Pop t={t} a={wd(15, 'more') - 0.05} x={560} y={560} s={150} c={RUBY} edge={CREAM} r={-4}>20 in</Pop>
              <Pop t={t} a={wd(15, 'come') - 0.05} x={1340} y={560} s={96} c={BLUE} edge={CREAM} r={4}>8 out</Pop>
            </g>
          );
        }],
      ]} />
    </g>
  );
};

/* 16  Ammonia factories do this on purpose ... He knows the feeling. */
export const S16: React.FC<T> = ({t}) => {
  const ves = wd(16, 'They') - 0.25,
    take = wd(16, 'taking') - 0.2,
    fwd = wd(16, 'forward') - 0.2,
    he = wd(16, 'He') - 0.3;
  const C = clock([[he - 1, 87.2], [he + 10, 90]]);
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <g>
            <Place id="factory" v={fly(t, [[L(16) - 0.4, 960, 420, 1.12], [wd(16, 'purpose'), 860, 760, 1.4], [ves + 0.4, 800, 800, 1.55]])} d={1}>
              {/* ammonia runs down the pipes into the round tank */}
              {[...Array(9)].map((_, i) => {
                const q = (t / 3.2 + i / 9) % 1,
                  P: [number, number][] = [[1395, 200], [1310, 200], [1300, 480], [1300, 745], [1240, 745]],
                  k = Math.min(3, Math.floor(q * 4)),
                  u = q * 4 - k,
                  R: [number, number][] = [[430, 512], [445, 700], [470, 916], [580, 916], [640, 850]];
                const path = i % 2 ? P : R;
                return <g key={i} transform={`translate(${mix(path[k][0], path[k + 1][0], u)} ${mix(path[k][1], path[k + 1][1], u)}) scale(${0.9 * Math.min(1, Math.sin(q * Math.PI) * 3)})`}><Amm t={t} i={i} /></g>;
              })}
              <g transform="translate(680 838)"><rect x={-124} y={-52} width={248} height={96} rx={26} fill={CREAM} stroke={LINE} strokeWidth={5} /><F x={0} y={20} s={70} f={['NH', 3]} c={RUBY} /></g>
              {[0, 1, 2].map((i) => {
                const q = (t / 4 + i / 3) % 1;
                return <circle key={i} cx={1100 + q * 90} cy={370 - q * 260} r={26 + q * 60} fill="#fff" opacity={0.75 * Math.sin(q * Math.PI)} />;
              })}
            </Place>
            <Pop t={t} a={wd(16, 'Ammonia') - 0.05} b={ves + 0.1} x={960} y={180} s={130} c={NAVY} edge={CREAM}>ammonia factory</Pop>
          </g>
        )],
        [ves, () => (
          <g>
            <Place id="vessel" v={fly(t, [[ves, 960, 600, 1.25], [take, 1000, 560, 1.08], [he + 0.4, 960, 560, 1.13]])} d={1} />
            <Layer v={fly(t, [[ves, 960, 560, 1.12], [take, 960, 540, 1], [he + 0.4, 960, 540, 1.04]])}>
              {/* the way out for ammonia */}
              <path d="M1560 700H1960V840H1560Z" fill="url(#vBrass)" stroke={LINE} strokeWidth={8} />
              <ellipse cx={1560} cy={770} rx={34} ry={84} fill="#7a4e2c" stroke={LINE} strokeWidth={8} />
              <path d="M-40 250H330V390H-40Z" fill="url(#vBrass)" stroke={LINE} strokeWidth={8} />
              <ellipse cx={330} cy={320} rx={34} ry={84} fill="#7a4e2c" stroke={LINE} strokeWidth={8} />
              {[...Array(7)].map((_, i) => {
                const q = ((t - ves) / 6.4 + i / 7 + 0.1) % 1,
                  p = pr(q, 0.4, 0.52, lin),
                  x = q < 0.8 ? mix(330, 1330, eio(q / 0.8)) : mix(1330, 1720, (q - 0.8) / 0.2),
                  y = q < 0.8 ? mix(320, 470, q / 0.8) + Math.sin(q * 12 + i * 2) * 120 * Math.sin((q / 0.8) * Math.PI) : mix(470, 770, eio((q - 0.8) / 0.13)),
                  s = 1.25 * Math.min(1, q * 10) * mix(1, 0.62, pr(q, 0.8, 0.9));
                return s > 0.02 ? <g key={i} opacity={cl((1720 - x) / 40)}><Unit t={t} x={x} y={y} s={s} p={p} a={sn(t, 5, i * 0.3) * 18} seed={i} mood={p >= 1 && t > wd(16, 'never') - 0.2 ? 'shock' : undefined} spread={0.85} /></g> : null;
              })}
              {/* the near side of both pipes, so that the gas really goes inside */}
              <path d="M1579 700A34 84 0 0 1 1579 840H1960V700Z" fill="url(#vBrass)" />
              <path d="M1579 700H1960M1579 840H1960" stroke={LINE} strokeWidth={8} />
              <path d="M311 250A34 84 0 0 0 311 390H-40V250Z" fill="url(#vBrass)" />
              <path d="M311 250H-40M311 390H-40" stroke={LINE} strokeWidth={8} />
              <Tag t={t} a={take} x={1650} y={640} s={44} c={RUBY} fg="#fff">ammonia out</Tag>
              <Tag t={t} a={fwd - 0.6} x={250} y={450} s={44} c={CREAM} fg={LINE}>new gas in</Tag>
            </Layer>
            {/* the forward arrow stays the longer one */}
            <g transform="translate(960 950)">
              <rect x={-620} y={-88} width={1240} height={170} rx={44} fill={CREAM} stroke="url(#hBrass)" strokeWidth={10} />
              <F x={-480} y={34} s={96} f={['N', 2]} c="#1f4aa0" />
              <Txt x={-370} y={28} s={78} c={LINE}>+</Txt>
              <F x={-240} y={34} s={96} f={['H', 2]} n={3} c="#4e6377" />
              <Both x={90} y={-6} l={mix(210, 340, pr(t, fwd, fwd + 0.6, eo))} p={1} q={mix(1, 0.4, pr(t, take, take + 0.8))} w={16} />
              <F x={460} y={34} s={96} f={['NH', 3]} n={2} c={RUBY} />
            </g>
            <Pop t={t} a={fwd} x={960} y={110} s={110} c={RUBY} edge={CREAM}>keeps going forward</Pop>
          </g>
        )],
        [he, () => (
          <Lobby t={t} v={fly(t, [[he, 760, 660, 1.5], [LE(16) + 1, 720, 640, 1.75]])} C={C} two={1} stuff={[
            {y: BY, el: <g key="b"><Shade x={690} y={BY} w={100} /><Kid t={t} id="tired" x={690} y={BY + 4} gh={BG} mood="tired" pant={2} a={8 + sn(t, 2.1) * 2} /><Sweat t={t} x={690} y={BY - 345} s={0.9} n={6} /></g>},
            {y: 1050, el: <Chair key="c" t={t} x={440} y={1050} gh={BG} soft={1.1} pillow={1} />},
          ]} show={(w) => (w.x < 760 && w.x > 380 && w.y > 985 ? null : {})} />
        )],
      ]} />
    </g>
  );
};

/** the lobby of the ending: two doors, his aunt at the door, the chair beside it */
const CX = 330,
  CG = 470;
const Rest: React.FC<{t: number; v: any; C: any; sat: number; aunt: any; tired?: boolean; lady?: number; children?: any; board?: any; awake?: boolean}> = ({t, v, C, sat, aunt, tired, lady = 0, children, board, awake}) => (
  <Lobby t={t} v={v} C={C} two={1} board={board} show={(w) => (w.x < 800 && w.x > 250 && w.y > 940 ? null : w.x < 420 && w.y > 990 ? null : {})}
    stuff={[
      {y: BY, el: (
        <g key="aunt">
          <Shade x={682} y={BY} w={120} />
          <Kid t={t} id="auntpush" x={682 + sn(t, 0.7) * 4} y={BY} gh={BG} mood={aunt} pant={tired ? 2.4 : 0.6} a={sn(t, 0.7) * (tired ? 1.4 : 0.5)} />
          {tired && <Sweat t={t} x={704} y={BY - 355} s={0.9} n={6} />}
        </g>
      )},
      {y: 1046, el: (
        <g key="chair">
          <Chair t={t} x={CX} y={1048} gh={CG} soft={1.2} sat={sat} pillow={0} stool={1} glow={0.35} />
          {sat > 0 && <Kid t={t} id="sit" x={CX + 455 * (CG / 1257)} y={1052 - (1 - sat) * 60 + sn(t, 3) * 1.5} gh={CG} mood={awake ? 'happy2' : 'bliss'} lx={0.7} ly={-0.5} a={(1 - sat) * -6 + sn(t, 3) * 0.6} />}
        </g>
      )},
      ...(lady > 0 ? [{y: 1060, el: <g key="p"><Shade x={mix(1500, 1240, lady)} y={1060} w={96} /><Kid t={t} id="pearls" flip x={mix(1500, 1240, lady)} y={1062 - Math.abs(Math.sin(lady * 8)) * 8} gh={BG * 1.08} mood="happy2" lx={0.7} a={sn(t, 2) * 2} /></g>}] : []),
    ]}>
    {children}
  </Lobby>
);
const late = clock([[0, 0], [205, 94], [233, 101.5]]);

/* 17  Soon the board is back at eighty, forty ... let me hold the door. */
export const S17: React.FC<T> = ({t}) => {
  const aunt = wd(17, 'His') - 0.2,
    all = wd(17, 'All') - 0.2,
    hold = wd(17, 'let') - 0.45;
  const walk = pr(t, aunt, all + 0.7, lin),
    ax = mix(120, 440, walk),
    ay = mix(770, 1012, walk);
  const boy = (id: Pose, x: number, mood: any) => <g key="b"><Shade x={x} y={BY} w={110} /><Kid t={t} id={id} x={x} y={BY} gh={BG} mood={mood} lx={-0.6} pant={1} /></g>;
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <Lobby t={t} v={fly(t, [[L(17) - 0.4, 960, 440, 2.3], [aunt, 960, 450, 2.1], [aunt + 0.7, 480, 700, 1.36], [all + 0.6, 560, 760, 1.42]])} C={late} two={1}
            board={{glint: [(t - wd(17, 'eighty')) / 0.9, (t - wd(17, 'forty')) / 0.9]}}
            show={(w) => (w.x < 760 && w.y > 900 && w.x > 200 ? null : w.x < 420 && w.y > 700 ? null : {})}
            stuff={[
              {y: BY, el: boy('push', 690, 'worry')},
              {y: 1010, el: (
                <g key="a">
                  <Shade x={ax} y={ay} w={90} />
                  <Kid t={t} id="auntcome" flip x={ax} y={ay - Math.abs(Math.sin(walk * 15)) * 9} gh={BG * mix(0.86, 1.04, walk)} mood={t > wd(17, 'nothing') - 0.1 ? 'sly' : 'happy2'} lx={0.7} a={Math.sin(walk * 15) * 1.6} />
                </g>
              )},
            ]}>
            <Bubble x={466} y={484} s={popIn(t, wd(17, 'nothing') - 0.2)} w={420} h={180} tail={[0, 146]}>
              <Txt x={0} y={-10} s={54} c={RUBY}>Nothing has</Txt>
              <Txt x={0} y={56} s={54} c={RUBY}>changed?</Txt>
            </Bubble>
          </Lobby>
        )],
        [hold, () => (
          <Rest t={t} v={fly(t, [[hold, 640, 740, 1.55], [LE(17) + 1, 620, 740, 1.42]])} C={late} sat={0} aunt="happy2">
            <Shade x={536} y={1050} w={110} />
            <Kid t={t} id="shock" x={536} y={1052 - Math.abs(sn(t, 0.8)) * 10} gh={CG} mood="happy2" lx={0.7} />
          </Rest>
        )],
      ]} />
    </g>
  );
};

/* 18  Sixteen in, sixteen out. He sits ... out of breath. */
export const S18: React.FC<T> = ({t}) => {
  const he = wd(18, 'He') - 0.35,
    sits = wd(18, 'sits') + 0.02,
    checks = wd(18, 'checks') - 0.2,
    noth = wd(18, 'Nothing') - 0.25,
    she = wd(18, 'She') - 0.2,
    end = LE(18) + 0.7;
  const sat = t < sits ? 0 : pr(t, sits, sits + 0.45, back);
  const v2 = t < checks
    ? fly(t, [[he, 620, 700, 1.3], [sits + 0.3, 560, 760, 1.55], [wd(18, 'velvet'), 520, 800, 1.7], [checks, 510, 790, 1.8]])
    : fly(t, [[checks, 960, 446, 2.7], [noth, 960, 450, 2.5], [noth + 0.7, 700, 700, 1.3], [she, 740, 700, 1.35], [she + 0.7, 700, 720, 1.62], [end, 820, 680, 1.2]]);
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <g>
            <House t={t} C={late} two={1} v={fly(t, [[L(18) - 0.4, 960, 840, 1.75], [he + 0.3, 960, 740, 1.4]])} chairX={470} soft={1.1} chairProps={{pillow: 1}} boy={[pusher(t, 'happy2', 1, 'auntpush')]} board={null} show={(w) => (w.phase === 'door' ? {ring: 1} : {})} />
            <Pop t={t} a={wd(18, 'Sixteen') - 0.05} x={440} y={240} s={150} c={RUBY} edge={CREAM} r={-4}>16 in</Pop>
            <Pop t={t} a={wd(18, 'sixteen', 2) - 0.05} x={1480} y={240} s={150} c={BLUE} edge={CREAM} r={4}>16 out</Pop>
          </g>
        )],
        [he, () => (
          <g>
            <Rest t={t} v={v2} C={late} sat={cl(sat, 0, 1.2)} aunt={t > noth ? 'worry' : 'calm'} tired={t > noth} awake={t > noth - 0.2 && t < she + 0.6} lady={pr(t, she + 0.2, she + 1.3, eo)} board={{glint: [(t - wd(18, 'board')) / 0.9, (t - wd(18, 'board') - 0.1) / 0.9]}}>
              {t > sits && t < checks && <Sparks t={t} n={12} x={520} y={820} w={620} h={440} r={18} c="#fff6d0" />}
              {t > sits && <Confetti t={t} a={sits + 0.05} x={500} y={760} n={26} />}
              {t < sits && (
                <g>
                  <Shade x={560} y={1040} w={100} />
                  <Kid t={t} id="almost" flip x={mix(610, 540, pr(t, he, sits, ei))} y={1050 - 24 * Math.sin(pr(t, he, sits, lin) * Math.PI)} gh={CG} mood="happy2" />
                </g>
              )}
              <Bubble x={480} y={440} s={popIn(t, noth + 0.35) * (1 - pr(t, she - 0.1, she + 0.1))} w={480} h={180} tail={[40, 146]}>
                <Txt x={0} y={-8} s={52} c={NAVY}>Nothing is</Txt>
                <Txt x={0} y={54} s={52} c={NAVY}>happening.</Txt>
              </Bubble>
              {t > she && t < end && [0, 1, 2].map((i) => {
                const q = (t * 1.1 + i / 3) % 1;
                return <circle key={i} cx={792 + q * 70} cy={BY - 338 - q * 40} r={9 + q * 24} fill="#fff" stroke="#b9cfdb" strokeWidth={4} opacity={1 - q} />;
              })}
            </Rest>
            {t > checks && t < noth + 0.2 && <Zzz t={t} x={1500} y={300} s={1.6} />}
          </g>
        )],
      ]} />
      <Recap t={t} a={end} rows={[]} />
      <Notes t={t} a={end} />
    </g>
  );
};
/** the closing card: three lines and a small picture for each */
const Notes: React.FC<{t: number; a: number}> = ({t, a}) => {
  const row = (i: number) => {
    const p = pr(t, a + 0.25 + i * 0.6, a + 0.7 + i * 0.6, back);
    return p;
  };
  if (t < a) return null;
  return (
    <g>
      {[
        ['Dynamic equilibrium', 'both ways still run, at the same rate', <Both key="b" x={0} y={0} l={150} w={13} />],
        ['Equal rates, not equal amounts', '8 in and 8 out, yet 80 is not 40', <g key="e" strokeLinecap="round"><path d="M-44 -18H44M-44 18H44" stroke={NAVY} strokeWidth={17} /></g>],
        ["Le Chatelier's principle", 'disturb it: it undoes part of the change', <g key="l"><path d="M-46 44V-20" stroke={RUBY} strokeWidth={20} strokeLinecap="round" /><path d="M-78 -14L-46 -54L-14 -14Z" fill={RUBY} /><path d="M42 -30V6" stroke={BLUE} strokeWidth={20} strokeLinecap="round" /><path d="M14 2L42 38L70 2Z" fill={BLUE} /></g>],
      ].map(([h, s, pic], i) => {
        const p = row(i);
        return p > 0 ? (
          <g key={i} transform={`translate(${mix(60, 0, p)} ${370 + i * 212})`} opacity={cl(p)}>
            <circle cx={400} cy={0} r={92} fill="#fff" stroke={LINE} strokeWidth={6} />
            <g transform="translate(400 0) scale(.86)">{pic}</g>
            <Txt x={530} y={-8} s={58} c={RUBY} anchor="start">{h}</Txt>
            <Txt x={530} y={54} s={42} c={NAVY} anchor="start">{s}</Txt>
          </g>
        ) : null;
      })}
      {/* he keeps the chair */}
      <g transform={`translate(${(1 - pr(t, a + 0.2, a + 0.8, back)) * 700} 0)`}>
        <Chair t={t} x={1560} y={1024} gh={440} soft={1.2} sat={1} stool={1} />
        <Kid t={t} id="sit" x={1560 + 455 * (440 / 1257)} y={1028 + sn(t, 3) * 1.5} gh={440} mood="bliss" a={sn(t, 3) * 0.6} />
      </g>
    </g>
  );
};
const Amm: React.FC<{t: number; i: number}> = ({t, i}) => (
  <g transform={`rotate(${sn(t, 3, i * 0.2) * 30})`}>
    {[0, 1, 2].map((k) => <circle key={k} cx={Math.cos((k * 2 * Math.PI) / 3 + 0.5) * 30} cy={Math.sin((k * 2 * Math.PI) / 3 + 0.5) * 30} r={13} fill="url(#aH)" stroke="#22324a" strokeWidth={2.5} />)}
    <circle r={21} fill="url(#aN)" stroke="#22324a" strokeWidth={3} />
  </g>
);

