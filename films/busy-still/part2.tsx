// Lines 5 to 9: the two rates meet, the board freezes, and what is equal. Then the bottle and the vessel.
import React from 'react';
import {Glow, L, LE, Layer, Motes, Place, Pop, Sparks, Tag, Txt, back, cl, eio, eo, ei, fly, knock, mix, pr, rnd, sn, wd} from '@kit';
import {BLUE, Both, CREAM, Card, Chair, Door, Equal, GOLDY, Guest, HalfArrow, Kid, LINE, NAVY, Paint, RUBY, Shade, Sweat, Tick, Water, at, popIn} from './cast';
import {House, Lobby, Shots} from './sets';
import {BG, BX, BY, Zzz} from './part1';
import {Eq, F, Graph, SPOTS, Unit, Vapour, swapping} from './science';
import {clock, rate} from './sim';

type T = {t: number};
const lin = (x: number) => x;
const push = (t: number, mood: any = 'worry', gh = 250) => ({y: 1012, el: (
  <g key="boy">
    <Shade x={770} y={1012} w={74} />
    <Kid t={t} id="push" x={768 + sn(t, 0.8) * 2} y={1012} gh={gh} mood={mood} pant={1} />
  </g>
)});
/** the frost on the board: s in board units */
const Frost: React.FC<{t: number; x: number; y: number; s: number; p: number}> = ({t, x, y, s, p}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={cl(p * 2)}>
      <rect x={-304} y={-104} width={608} height={208} rx={26} fill="#d8f3ff" opacity={0.34 * p} />
      <path d="M-312 -112Q-200 -138 -60 -118T200 -122T316 -108L306 -84Q160 -98 60 -88T-180 -92T-304 -82Z" fill="#fff" stroke="#a9dcf0" strokeWidth={4} strokeLinejoin="round" />
      {[...Array(15)].map((_, i) => {
        const l = (26 + rnd(i * 3) * 62) * eo(cl(p * 1.6 - rnd(i) * 0.6));
        return l > 2 ? <path key={i} d={`M${-296 + i * 41} 98H${-268 + i * 41}L${-282 + i * 41} ${100 + l}Z`} fill="#e9f9ff" stroke="#8ccbe6" strokeWidth={3.5} strokeLinejoin="round" /> : null;
      })}
      {[[-250, -40], [250, 50], [30, 60], [-20, -70]].map(([a, b], i) => (
        <g key={i} transform={`translate(${a} ${b}) rotate(${t * 14 + i * 20}) scale(${popIn(p, 0.3 + i * 0.12, 0.3)})`} stroke="#fff" strokeWidth={5} strokeLinecap="round">
          {[0, 60, 120].map((q) => <path key={q} d="M0 -24V24M-8 -18L0 -11L8 -18M-8 18L0 11L8 18" transform={`rotate(${q})`} fill="none" />)}
        </g>
      ))}
    </g>
  );

/* 5  The lobby empties, so fewer go in ... Eight in, eight out. */
export const S5: React.FC<T> = ({t}) => {
  const g0 = wd(5, 'One') - 0.3,
    match = wd(5, 'match'),
    e1 = wd(5, 'Eight') - 0.3;
  const C = clock([[L(5) - 1, 0.6], [g0 + 0.6, 3.9], [e1, 11], [e1 + 20, 17]]);
  const r = rate(C.m(t)),
    m = mix(0, 15, pr(t, g0 + 0.35, match + 0.25, lin));
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <House t={t} C={C} v={fly(t, [[L(5) - 0.4, 760, 640, 1.22], [wd(5, 'in') + 0.3, 790, 636, 1.23], [wd(5, 'ballroom') + 0.6, 1130, 636, 1.23], [g0 + 0.4, 1110, 636, 1.21]])} chairX={440} soft={0.45} boy={[push(t)]} pace={0.6}
            board={{rates: [Math.round(r[0]), Math.round(r[1])]}} />
        )],
        [g0, () => {
          const flash = pr(t, match - 0.05, match + 0.4);
          return (
            <g>
              <Place id="lobby_blur" v={fly(t, [[g0, 960, 560, 1.2], [e1, 1040, 560, 1.28]])} d={1} />
              <Layer v={fly(t, [[g0, 960, 540, 1], [e1 + 0.4, 1000, 540, 1.05]])}>
                <Door t={t} at={{x: 420, y: 960, s: 1.72}} m={t * 1.05} side gh={330} riders={[0, 1, 2].map((i) => {
                  const q = ((t * 1.05 * 0.5 + i / 3) % 1) * 360;
                  return {id: 3 + i * 9, phi: 360 - q, dir: Math.sin((q * Math.PI) / 180) < 0 ? 1 : -1} as any;
                })} />
                <Kid t={t} id="push" x={178} y={1010} gh={500} mood="worry" pant={1.4} />
                <Sweat t={t} x={210} y={620} s={1} />
                <Graph x={1250} y={500} w={1060} h={760} s={popIn(t, g0 + 0.05, 0.45)} xmax={15} ymax={13} ticks={[4, 8, 12]} xticks={[5, 10, 15]} yname="Guests each minute" xname="minutes after eleven"
                  lines={[
                    {f: (q) => rate(q)[0], c: RUBY, upTo: m, name: 'in', nameAt: [2.2, 11.6]},
                    {f: (q) => rate(q)[1], c: BLUE, upTo: m, name: 'out', nameAt: [2.6, 2.2]},
                  ]}>
                  {(X, Y) => flash > 0 && (
                    <g>
                      <circle cx={X(12)} cy={Y(8)} r={30 + 60 * flash} fill="none" stroke={GOLDY} strokeWidth={12 * (1 - flash) + 4} opacity={1 - flash * 0.4} />
                      <Txt x={X(11.6)} y={Y(8) - 64} s={64 * flash} c={NAVY}>8 = 8</Txt>
                    </g>
                  )}
                </Graph>
              </Layer>
            </g>
          );
        }],
        [e1, () => (
          <g>
            <House t={t} C={C} v={fly(t, [[e1, 960, 800, 1.72], [LE(5) + 0.8, 960, 790, 1.6]])} chairX={440} soft={0.5} boy={[push(t)]} board={null} />
            <Pop t={t} a={wd(5, 'Eight') - 0.05} x={420} y={250} s={170} c={RUBY} edge={CREAM} r={-4}>8 in</Pop>
            <Pop t={t} a={wd(5, 'eight', 2) - 0.05} x={1480} y={250} s={170} c={BLUE} edge={CREAM} r={4}>8 out</Pop>
          </g>
        )],
      ]} />
    </g>
  );
};

/* 6  The board freezes. At last! ... at the same rate. */
export const S6: React.FC<T> = ({t}) => {
  const ice = wd(6, 'freezes') - 0.05,
    bend = wd(6, 'He') - 0.3,
    ex = wd(6, 'Excuse') + 0.05,
    no = wd(6, 'Nobody') - 0.3,
    dyn = wd(6, 'dynamic') - 0.1,
    both = wd(6, 'both') - 0.1,
    same = wd(6, 'same') - 0.2;
  const C = clock([[L(6) - 1, 13], [L(6) + 40, 23.9]]);
  const v1 = knock(fly(t, [[L(6) - 0.4, 960, 390, 2.5], [ice + 0.5, 960, 385, 2.9], [wd(6, 'At') + 0.1, 900, 640, 1.35], [bend + 0.2, 880, 660, 1.4]]), t, ice, 10);
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <Lobby t={t} v={v1} C={C} stuff={[
            {y: BY, el: (
              <g key="boy">
                <Shade x={BX - 10} y={BY} w={120} />
                {t < wd(6, 'At') - 0.15 ? <Kid t={t} id="push" x={BX} y={BY} gh={BG} mood="worry" pant={1} /> : <Kid t={t} id="offer" x={BX - 40} y={BY - 26 * Math.sin(pr(t, wd(6, 'At') - 0.15, wd(6, 'At') + 0.3, lin) * Math.PI)} gh={BG} mood="laugh" lx={0.3} ly={-0.6} />}
              </g>
            )},
            {y: 1040, el: <Chair key="c" t={t} x={470} y={1046} gh={BG} soft={0.55} card />},
          ]}>
            <Frost t={t} x={960} y={364} s={0.72} p={pr(t, ice, ice + 0.6)} />
          </Lobby>
        )],
        [bend, () => {
          // he sinks towards the velvet, slower and slower, and never gets there
          const down = eo(pr(t, bend + 0.1, ex + 0.05, lin)),
            up = pr(t, ex + 0.18, ex + 0.45, back),
            lady = pr(t, ex - 0.25, ex + 0.45, eo);
          const cx = 640,
            sx = 760;
          return (
            <Lobby t={t} v={knock(fly(t, [[bend, 800, 820, 1.5], [ex, 790, 850, 1.75], [ex + 0.5, 860, 760, 1.5], [no + 0.5, 880, 760, 1.42]]), t, ex + 0.2, 10)} C={C}
              show={(w) => (w.x > 380 && w.x < 1000 && w.y > 965 && w.phase !== 'door' ? null : {})}
              stuff={[
                {y: 1036, el: <Chair key="c" t={t} x={cx} y={1044} gh={BG} soft={0.7} lean={down < 1 ? 0 : 0} glow={0.7 * (1 - up)} />},
                {y: 1050, el: (
                  <g key="boy">
                    <Shade x={sx + 30} y={1046} w={110} />
                    {up <= 0 ? (
                      <Kid t={t} id="almost" flip x={sx - 8 * down} y={1048 + down * 6} gh={BG} mood={down > 0.6 ? 'bliss' : 'happy2'} sy={1.06 - 0.07 * down} a={-3 * down} />
                    ) : (
                      <Kid t={t} id="shock" x={sx + 30} y={1048 - Math.sin(cl(up) * Math.PI) * 60} gh={BG} mood="shock" lx={0.9} />
                    )}
                  </g>
                )},
                {y: 1052, el: lady > 0 && (
                  <g key="p">
                    <Shade x={mix(1300, 1070, lady)} y={1050} w={90} />
                    <Kid t={t} id="pearls" flip x={mix(1300, 1070, lady)} y={1050 - Math.abs(Math.sin(lady * 7)) * 8} gh={BG * 1.05} mood={t > wd(6, 'pearls') ? 'happy2' : 'calm'} lx={0.6} a={sn(t, 2.2)} />
                  </g>
                )},
              ]} />
          );
        }],
        [no, () => (
          <g>
            <House t={t} C={C} v={fly(t, [[no, 960, 840, 1.9], [dyn, 960, 700, 1.3], [both + 0.6, 960, 660, 1.17]])} chairX={440} soft={0.6} boy={[push(t)]} board={null}
              show={(w) => (w.phase === 'door' ? {ring: 1} : {})} />
            <Pop t={t} a={dyn} x={960} y={118} s={150} c={RUBY} edge={CREAM}>DYNAMIC</Pop>
            <Pop t={t} a={wd(6, 'equilibrium') - 0.05} x={960} y={272} s={150} c={NAVY} edge={CREAM}>EQUILIBRIUM</Pop>
            <g opacity={pr(t, both, both + 0.2)}>
              <Both x={960} y={412} l={mix(200, 620, popIn(t, both, 0.5))} w={24} edge={CREAM} />
              <Pop t={t} a={same} x={450} y={412} s={110} c={RUBY} edge={CREAM}>8 in</Pop>
              <Pop t={t} a={same + 0.12} x={1490} y={412} s={110} c={BLUE} edge={CREAM}>8 out</Pop>
            </g>
          </g>
        )],
      ]} />
    </g>
  );
};

/* 7  Look at what is equal ... not equal amounts. */
export const S7: React.FC<T> = ({t}) => {
  const e80 = wd(7, 'eighty'),
    e40 = wd(7, 'forty'),
    only = wd(7, 'Only') - 0.25,
    mean = wd(7, 'Equilibrium') - 0.25,
    rates = wd(7, 'rates') - 0.4,
    amounts = wd(7, 'equal', 3) - 0.2;
  const C = clock([[L(7) - 1, 12.5], [L(7) + 38, 23.9]]);
  const hop = (w: any, a: number) => (t > a && t < a + 1.1 ? Math.abs(Math.sin((t - a) * 5.7)) * 22 * (1 - (t - a) / 1.1) : 0);
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <g>
            <House t={t} C={C} v={fly(t, [[L(7) - 0.4, 960, 640, 1.16], [e80 - 0.3, 960, 690, 1.24], [only, 960, 690, 1.28]])} chairX={440} soft={0.6} boy={[push(t)]} board={null}
              show={(w) => ({y: w.y - (w.phase === 'L' ? hop(w, e80) : w.phase === 'B' ? hop(w, e40) : 0), ring: w.phase === 'L' ? pr(t, e80, e80 + 0.2) : w.phase === 'B' ? pr(t, e40, e40 + 0.2) : 0})} />
            <Pop t={t} a={e80 - 0.05} x={440} y={330} s={250} c={RUBY} edge={CREAM}>80</Pop>
            <Pop t={t} a={e40 - 0.05} x={1480} y={330} s={250} c={BLUE} edge={CREAM}>40</Pop>
            <Equal x={960} y={330} s={1.25 * popIn(t, wd(7, 'equal') - 0.1)} not={pr(t, wd(7, 'not', 2) - 0.05, wd(7, 'not', 2) + 0.25)} />
            {t < wd(7, 'Not') + 0.6 && t > wd(7, 'what') - 0.1 && <Pop t={t} a={wd(7, 'what') - 0.1} b={wd(7, 'Not') + 0.5} x={960} y={130} s={110} c={NAVY} edge={CREAM}>What is equal?</Pop>}
          </g>
        )],
        [only, () => (
          <g>
            <House t={t} C={C} v={fly(t, [[only, 960, 780, 1.55], [mean, 960, 790, 1.72]])} boy={[push(t)]} board={null} veil={pr(t, only + 0.3, only + 0.8)} show={(w) => (w.phase === 'door' || w.walk > 0 ? {ring: 1} : {})} />
            <Pop t={t} a={wd(7, 'eight') - 0.05} x={450} y={270} s={250} c={RUBY} edge={CREAM}>8</Pop>
            <Pop t={t} a={wd(7, 'eight', 2) - 0.05} x={1470} y={270} s={250} c={BLUE} edge={CREAM}>8</Pop>
            <HalfArrow x={650} y={270} l={190 * popIn(t, wd(7, 'eight'))} c={RUBY} w={26} o={t > wd(7, 'eight') ? 1 : 0} />
            <HalfArrow x={1270} y={270} l={190 * popIn(t, wd(7, 'eight', 2))} c={BLUE} w={26} left o={t > wd(7, 'eight', 2) ? 1 : 0} />
            <Equal x={960} y={250} s={1.25 * popIn(t, wd(7, 'eight', 2) + 0.15)} />
          </g>
        )],
        [mean, () => (
          <g>
            <Place id="lobby_blur" v={fly(t, [[mean, 960, 560, 1.15], [LE(7) + 1, 960, 540, 1.25]])} d={1} />
            <Layer v={fly(t, [[mean, 960, 540, 1], [LE(7) + 1, 960, 540, 1.04]])}>
              <Shade x={960} y={1040} w={170} />
              <Kid t={t} id="pearls" x={960} y={1044} gh={760} mood={t > amounts ? 'sly' : 'happy2'} a={sn(t, 2.6) * 0.8} lx={t > amounts ? 0.9 : -0.7} />
              <Card x={410} y={490} w={600} h={620} a={-3 + (1 - popIn(t, rates, 0.45)) * -20} s={popIn(t, rates, 0.45)}>
                <Txt x={0} y={-190} s={92} c={RUBY}>EQUAL</Txt>
                <Txt x={0} y={-96} s={92} c={RUBY}>RATES</Txt>
                <HalfArrow x={-50} y={20} l={330} c={RUBY} w={34} /><Txt x={200} y={48} s={92} c={RUBY}>8</Txt>
                <HalfArrow x={-50} y={134} l={330} c={BLUE} w={34} left /><Txt x={200} y={162} s={92} c={BLUE}>8</Txt>
                <Tick x={0} y={236} s={1.7 * popIn(t, rates + 0.35)} />
              </Card>
              <Card x={1510} y={490} w={600} h={620} a={3 + (1 - popIn(t, amounts, 0.45)) * 20} s={popIn(t, amounts, 0.45)}>
                <Txt x={0} y={-190} s={92} c={NAVY}>EQUAL</Txt>
                <Txt x={0} y={-96} s={86} c={NAVY}>AMOUNTS</Txt>
                {[...Array(24)].map((_, i) => {
                  const lft = i < 16;
                  return <Guest key={i} t={t} x={(lft ? -210 + (i % 8) * 30 : 100 + ((i - 16) % 4) * 38) + (Math.floor((lft ? i : i - 16) / (lft ? 8 : 4)) % 2) * 12} y={70 + Math.floor((lft ? i : i - 16) / (lft ? 8 : 4)) * 44} h={92} id={i * 5} />;
                })}
                <Txt x={-105} y={176} s={56} c={RUBY}>80</Txt>
                <Txt x={160} y={176} s={56} c={BLUE}>40</Txt>
                <g transform={`translate(0 240) scale(${1.25 * popIn(t, amounts + 0.35)})`} stroke={RUBY} strokeWidth={17} strokeLinecap="round"><path d="M-24 -24L24 24M24 -24L-24 24" /></g>
              </Card>
            </Layer>
          </g>
        )],
      ]} />
    </g>
  );
};

/** the guest's water bottle on the reception desk */
export const Bottle: React.FC<{t: number; x: number; y: number; h: number}> = ({t, x, y, h}) => (
  <g transform={`translate(${x} ${y}) scale(${h / 300})`} stroke={LINE} strokeLinejoin="round">
    <ellipse cy={2} rx={76} ry={12} fill="#5a4030" opacity={0.25} stroke="none" />
    <path d="M-30 -246Q-30 -214 -56 -196Q-70 -184 -70 -160V-14Q-70 0 -54 0H54Q70 0 70 -14V-160Q70 -184 56 -196Q30 -214 30 -246Z" fill="#eefaff" fillOpacity={0.85} strokeWidth={5} />
    <path d={`M-66 -128Q-30 ${-133 + sn(t, 1.9) * 3} 0 -128T66 -128V-16Q66 -4 54 -4H-54Q-66 -4 -66 -16Z`} fill="url(#vWater)" strokeWidth={3} />
    <path d="M-52 -160V-30" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.85} />
    <rect x={-37} y={-292} width={74} height={48} rx={9} fill="url(#hBrass)" strokeWidth={5} />
    <path d="M-22 -288V-250M-7 -288V-250M8 -288V-250M23 -288V-250" strokeWidth={3} opacity={0.6} />
    {[0, 1, 2].map((i) => {
      const q = (t / 1.6 + i / 3) % 1;
      return <circle key={i} cx={-30 + i * 30} cy={-140 - q * 70} r={4} fill="#fff" stroke="#3a8fb5" strokeWidth={2} opacity={Math.sin(q * 3.14)} />;
    })}
  </g>
);

/* 8  Your closed water bottle does it too ... It is not. */
export const S8: React.FC<T> = ({t}) => {
  const dive = wd(8, 'too') - 0.1,
    leap = wd(8, 'leap'),
    drop = wd(8, 'drops'),
    level = wd(8, 'level') - 0.4,
    asleep = wd(8, 'asleep') - 0.45,
    not = wd(8, 'not') - 0.15;
  const C = clock([[L(8) - 1, 12.5], [L(8) + 38, 23.9]]);
  const mask = popIn(t, asleep, 0.4) * (1 - pr(t, not, not + 0.3, ei));
  const v = fly(t, [[dive, 960, 560, 1.28], [leap, 960, 640, 1.1], [wd(8, 'just'), 960, 560, 1.03], [level + 0.2, 960, 760, 1.42], [asleep, 960, 780, 1.5], [not, 960, 760, 1.4], [not + 0.8, 960, 560, 1.05]]);
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <Lobby t={t} v={fly(t, [[L(8) - 0.4, 1120, 690, 1.12], [wd(8, 'bottle'), 1390, 690, 1.56], [dive + 0.5, 1390, 700, 1.7]])} C={C}
            stuff={[{y: BY, el: <Kid key="b" t={t} id="push" x={BX} y={BY} gh={BG} mood="worry" pant={1} />}]}>
            <Glow x={1700} y={680} r={260} c="#fff3b8" o={0.8 * pr(t, wd(8, 'closed'), wd(8, 'bottle'))} />
            <Bottle t={t} x={1712} y={784} h={mix(225, 260, popIn(t, wd(8, 'water'), 0.4))} />
            <Sparks t={t} n={6} x={1712} y={660} w={220} h={240} r={18} />
          </Lobby>
        )],
        [dive, () => (
          <g>
            <Place id="bottle" v={v} d={1}>
              {/* the water, full of molecules that never sit still */}
              {[...Array(39)].map((_, i) => {
                const r = Math.floor(i / 13);
                return <g key={i} opacity={0.92}><WaterIn t={t} i={i} x={150 + (i % 13) * 136 + (r % 2) * 62 + sn(t, 2.3, rnd(i)) * 16} y={955 + r * 50 + sn(t, 1.8, rnd(i * 3)) * 9} /></g>;
              })}
              <rect x={-96} y={905} width={2112} height={230} fill="#7fcbe8" opacity={0.28} />
              <Vapour t={t} a={leap - 3.2} n={16} lo={480} hi={1440} mood={t > not ? 'joy' : undefined} />
              {t > level && <path d="M230 893H1690" stroke={NAVY} strokeWidth={8} strokeDasharray="26 18" opacity={0.85 * pr(t, level, level + 0.4)} />}
              {/* the level wears a sleeping mask */}
              {mask > 0 && (
                <g transform={`translate(960 ${886 - (t > not ? pr(t, not, not + 0.3) * 200 : 0)}) scale(${mask}) rotate(${sn(t, 2.8) * 3 + (t > not ? 30 * pr(t, not, not + 0.3) : 0)})`} strokeLinecap="round">
                  <path d="M-330 -30Q-240 -8 -170 -10M330 -30Q240 -8 170 -10" stroke={LINE} strokeWidth={17} fill="none" />
                  <path d="M-330 -30Q-240 -8 -170 -10M330 -30Q240 -8 170 -10" stroke="#e8a0b0" strokeWidth={9} fill="none" />
                  <path d="M-180 -26Q-170 -76 -90 -76Q-30 -76 0 -56Q30 -76 90 -76Q170 -76 180 -26Q176 54 96 54Q40 54 0 4Q-40 54 -96 54Q-176 54 -180 -26Z" fill="url(#vRubyLit)" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
                  <path d="M-134 -14q36 30 72 0M62 -14q36 30 72 0" stroke={CREAM} strokeWidth={10} fill="none" />
                </g>
              )}
              {mask > 0.5 && t < not && <Zzz t={t} x={1150} y={800} s={1.5} />}
            </Place>
            {t > leap - 0.05 && t < level + 0.1 && (
              <g>
                <Pop t={t} a={leap - 0.05} b={level} x={300} y={440} s={110} c={RUBY} edge={CREAM}>out</Pop>
                <g transform={`translate(300 620) rotate(-90) scale(${popIn(t, leap)})`}><HalfArrow x={0} y={0} l={190} c={RUBY} w={28} /></g>
                <Pop t={t} a={drop - 0.05} b={level} x={1620} y={440} s={110} c={BLUE} edge={CREAM}>back</Pop>
                <g transform={`translate(1620 620) rotate(90) scale(${popIn(t, drop)})`}><HalfArrow x={0} y={0} l={190} c={BLUE} w={28} /></g>
              </g>
            )}
            <Equal x={960} y={420} s={1.2 * popIn(t, wd(8, 'just') - 0.1) * (1 - pr(t, level - 0.2, level))} />
            <Pop t={t} a={not} x={960} y={300} s={150} c={RUBY} edge={CREAM} r={-3}>Still busy!</Pop>
            <Tag t={t} a={dive + 0.7} b={LE(8) + 0.7} x={1610} y={1010} s={38} c={CREAM} fg={LINE}>molecules not to scale</Tag>
          </g>
        ), 'iris', [1270, 560]],
      ]} />
    </g>
  );
};
const WaterIn: React.FC<{t: number; i: number; x: number; y: number}> = ({t, i, x, y}) => <Water t={t} x={x} y={y} r={26} a={sn(t, 3.1, rnd(i * 5)) * 30} mood="calm" seed={i} />;

/* 9  So do reactions ... The reaction does not. */
export const S9: React.FC<T> = ({t}) => {
  const seal = wd(9, 'sealed') - 0.1,
    n = wd(9, 'nitrogen') - 0.15,
    h = wd(9, 'hydrogen') - 0.15,
    make = wd(9, 'make'),
    brk = wd(9, 'breaks') - 0.05,
    all = wd(9, 'When') - 0.2,
    match = wd(9, 'match'),
    still = wd(9, 'hold') - 0.1,
    not = wd(9, 'reaction') - 0.3;
  const fwd = pr(t, make, make + 0.75, lin),
    bwd = pr(t, brk, brk + 0.75, lin);
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => {
          const v = fly(t, [[L(9) - 0.4, 960, 700, 1.5], [seal, 960, 540, 1.04], [n, 960, 520, 1.1], [all, 960, 520, 1.16]]);
          return (
            <g>
              <Place id="vessel" v={v} d={1}>
                <Motes t={t} n={24} c="#fff" o={0.7} />
                {SPOTS.map(([x, y], i) => {
                  const o = cl(1 - pr(t, n - 0.15, n + 0.25));
                  return o > 0 ? <g key={i} opacity={o}><Unit t={t} x={960 + (x - 860) * 0.95 + sn(t, 4, rnd(i)) * 24} y={y * 0.7 + 190 + sn(t, 3.6, rnd(i * 3)) * 20} s={1.05} p={swapping(t, i, 0.8)} a={rnd(i * 4) * 60 + sn(t, 6, i * 0.2) * 20} seed={i} /></g> : null;
                })}
                {t > seal && (
                  <g fill="none" strokeLinecap="round" opacity={1 - 0.6 * pr(t, n, n + 0.4)}>
                    {[LINE, GOLDY].map((c, i) => <path key={c} d="M960 1040H140V880Q170 40 960 40T1780 880V1040Z" pathLength={1} stroke={c} strokeWidth={i ? 20 : 28} strokeDasharray={`${pr(t, seal, seal + 0.8)} 2`} />)}
                  </g>
                )}
              </Place>
              {t > n && <Unit t={t} x={960} y={500} s={2.4} p={fwd * (1 - bwd)} nOn={cl(popIn(t, n, 0.3))} hOn={cl(popIn(t, h, 0.3))} spread={mix(1.35, 1.1, pr(t, h + 0.2, make, eio))} />}
              <Pop t={t} a={seal} b={n + 0.1} x={960} y={190} s={120} c={RUBY} edge={CREAM}>sealed = closed</Pop>
              <Eq x={960} y={940} plate={popIn(t, n - 0.1, 0.4)} n={popIn(t, n)} h={popIn(t, h)} go={pr(t, make - 0.1, make + 0.35, eo)} back={pr(t, brk - 0.05, brk + 0.4, eo)} nh={popIn(t, wd(9, 'ammonia') - 0.1)} />
              <Tag t={t} a={n} b={make + 0.1} x={1290} y={490} s={50} c="#1f4aa0" fg="#fff">nitrogen</Tag>
              <Tag t={t} a={h} b={make + 0.1} x={1240} y={215} s={50} c={CREAM} fg={LINE}>hydrogen</Tag>
              <Pop t={t} a={wd(9, 'ammonia') - 0.05} b={brk + 0.15} x={960} y={150} s={120} c={RUBY} edge={CREAM}>ammonia</Pop>
            </g>
          );
        }],
        [all, () => {
          const v = fly(t, [[all, 960, 540, 1.06], [not, 960, 540, 1.1], [not + 0.6, 960, 500, 1.2]]);
          const bar = (i: number, name: any, c: string, k: number, X: number) => (
            <g key={i} transform={`translate(${X} 0)`}>
              <rect x={-46} y={690 - k * 24} width={92} height={k * 24} rx={10} fill={c} stroke={LINE} strokeWidth={5} />
              <path d={`M-34 ${698 - k * 24}h16v${k * 24 - 24}h-16Z`} fill="#fff" opacity={0.5} />
              {name}
            </g>
          );
          return (
            <g>
              <Place id="vessel" v={v} d={1} />
              <Layer v={fly(t, [[all, 960, 540, 1], [not, 960, 540, 1.02], [not + 0.6, 960, 540, 1.06]])}>
                {SPOTS.map(([x, y], i) => (
                  <Unit key={i} t={t} x={520 + x * 0.78 + sn(t, 5, rnd(i)) * 14} y={y * 0.92 + 20 + sn(t, 4.2, rnd(i * 3)) * 12} s={1.16} p={swapping(t, i, 0.95)} a={rnd(i * 4) * 60 - 30 + sn(t, 7, i * 0.2) * 14} seed={i} />
                ))}
                <g transform={`translate(330 470) scale(${popIn(t, all + 0.1, 0.45)}) translate(-330 -470)`}>
                  <Card x={330} y={470} w={520} h={680}>{null}</Card>
                  <Txt x={330} y={200} s={46} c={LINE}>Amounts</Txt>
                  <path d="M110 692H550" stroke={LINE} strokeWidth={6} strokeLinecap="round" />
                  {bar(0, <Fm f={['N', 2]} c="#1f4aa0" />, 'url(#aN)', 5, 180)}
                  {bar(1, <Fm f={['H', 2]} c="#4e6377" />, '#dfe7ee', 15, 330)}
                  {bar(2, <Fm f={['NH', 3]} c={RUBY} />, 'url(#vRubyLit)', 4, 480)}
                  {[[180, 5], [330, 15], [480, 4]].map(([x, k], i) => {
                    const p = pr(t, still + i * 0.12, still + 0.3 + i * 0.12);
                    return p > 0 ? <path key={i} d={`M${x - 62} ${690 - k * 24}H${x - 62 + 124 * p}`} stroke={GOLDY} strokeWidth={12} strokeLinecap="round" /> : null;
                  })}
                </g>
              </Layer>
              <Eq x={1180} y={960} s={0.86} n={1} h={1} go={1} back={1} nh={1} />
              {t > match - 0.1 && t < not && <Pop t={t} a={match - 0.1} b={still - 0.1} x={1200} y={130} s={110} c={RUBY} edge={CREAM}>rates match</Pop>}
              {t > still && <Pop t={t} a={still} b={not + 0.1} x={1200} y={130} s={110} c={NAVY} edge={CREAM}>amounts hold still</Pop>}
              <Pop t={t} a={wd(9, 'not') - 0.1} x={1200} y={130} s={120} c={RUBY} edge={CREAM} r={-2}>never stops!</Pop>
            </g>
          );
        }, 'iris', [960, 430]],
      ]} />
    </g>
  );
};
const Fm: React.FC<{f: (string | number)[]; c: string}> = ({f, c}) => <F x={0} y={752} s={56} f={f} c={c} />;
