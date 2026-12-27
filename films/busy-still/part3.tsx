// Lines 10 to 14: the hats, the second door, the bus, and the rule with the French name.
import React from 'react';
import {Glow, L, LE, Layer, Place, Point, Pop, Rays, Sparks, Tag, Txt, back, cl, eio, eo, ei, fly, knock, mix, pr, rnd, sn, wd} from '@kit';
import {BLUE, Both, Bubble, CREAM, Chair, GOLDY, Guest, Kid, LINE, NAVY, Paint, RUBY, Shade, Sweat, WallClock, at, popIn, Board, Water} from './cast';
import {Ballroom, Dancers, House, Lobby, Shots} from './sets';
import {BG, BY, Porch, Zzz} from './part1';
import {Eq, Graph, SPOTS, Unit, Vapour, swapping} from './science';
import {Bus, Gauge} from './props';
import {SIM, clock, count, rate} from './sim';

type T = {t: number};
const lin = (x: number) => x;
/** the boy in the cut-open hotel; with two doors he stands a little further back */
export const pusher = (t: number, mood: any = 'worry', two = 0, id: 'push' | 'auntpush' = 'push') => {
  const x = mix(768, 736, two),
    y = mix(1012, 968, two);
  return {y, el: (
    <g key="boy">
      <Shade x={x + 2} y={y} w={74} />
      <Kid t={t} id={id} x={x + sn(t, 0.8) * 2} y={y} gh={250} mood={mood} pant={1} />
    </g>
  )};
};
const Suite: React.FC<{t: number; v: any; mood: any; say?: any; board?: boolean; children?: any}> = ({t, v, mood, board = true, children}) => (
  <Place id="suite" v={v} d={1}>
    {board && (
      <g>
        <Board t={t} x={430} y={330} s={0.72} chains={200} value={() => [80, 40]} />
        <Zzz t={t} x={640} y={250} s={0.9} />
      </g>
    )}
    <Shade x={1180} y={1022} w={150} />
    <Kid t={t} id="auntphone" x={1180} y={1026} gh={720} mood={mood} lx={-0.8} ly={-0.1} a={sn(t, 2.7) * 0.8} />
    {children}
  </Place>
);

/* 10  Upstairs, his aunt sees the board ... heavy hydrogen for a hat. */
export const S10: React.FC<T> = ({t}) => {
  const give = wd(10, 'He') - 0.25,
    ten = wd(10, 'Ten') - 0.3,
    most = wd(10, 'most') - 0.1,
    chem = wd(10, 'Chemists') - 0.25,
    heavy = wd(10, 'heavy') - 0.1;
  const C = clock([[ten, 24], [ten + 0.35, 24.05], [most + 0.1, 34], [most + 10, 36.4]]);
  const h = SIM.hats(C.m(chem)); // one count for the whole shot, so that the numbers can be read
  // four of the five sets of nitrogen and hydrogen start with one molecule of heavy hydrogen: eight gold atoms from beginning to end
  const gold = (i: number) => (swapping(chem - 0.9, i, 0.9) < 0.5 && i !== 6 ? [true, true] : []);
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <Suite t={t} mood={t > wd(10, 'board') ? 'worry' : 'calm'} v={fly(t, [[L(10) - 0.4, 1000, 560, 1.05], [wd(10, 'sees'), 620, 420, 1.4], [wd(10, 'Is') - 0.1, 660, 430, 1.42], [wd(10, 'everyone') + 0.3, 960, 540, 1.16]])}>
            <Bubble x={1520} y={250} s={popIn(t, wd(10, 'Is') + 0.05)} w={520} h={230} tail={[-190, 230]}>
              <Txt x={0} y={-14} s={62} c={RUBY}>Is everyone</Txt>
              <Txt x={0} y={62} s={62} c={RUBY}>asleep?</Txt>
            </Bubble>
          </Suite>
        )],
        [give, () => (
          <g>
            <Ballroom v={fly(t, [[give, 620, 720, 1.42], [wd(10, 'hat'), 960, 700, 1.1], [ten + 0.4, 980, 700, 1.13]])}>
              <Glow x={960} y={300} r={900} c="#fff3b8" o={0.6} />
              <Dancers t={t} n={40} show={(i) => {
                const c = i % 10, r = Math.floor(i / 10), a = give + 0.35 + c * 0.13 + r * 0.05;
                return {id: i * 3 + 2, x: 590 + c * 134 + (r % 2) * 64 + rnd(i) * 24, y: [880, 924, 976, 1040][r], hat: t < a ? 0 : pr(t, a, a + 0.35, back), feel: t > a ? 'joy' : 'bored', dance: t > a ? 1 : 0.3};
              }} items={[{y: 1046, el: (
                <g key="boy">
                  <Shade x={350} y={1046} w={130} />
                  <Kid t={t} id="offer" x={350} y={1050} gh={560} mood="happy2" lx={0.7} a={sn(t, 0.9) * 1.4} />
                </g>
              )}]} />
              {/* the next hats fly off his hand */}
              {[...Array(9)].map((_, i) => {
                const q = (((t - give) / 0.5 + i / 9) % 1), go = t < wd(10, 'hat') + 0.4;
                return go ? (
                  <g key={i} transform={`translate(${mix(470, 700 + i * 120, q)} ${mix(760, 860, q) - Math.sin(q * Math.PI) * 330}) rotate(${q * 360}) scale(${1.9 * Math.sin(q * Math.PI)})`}>
                    <path d="M-13 13Q0 17 13 13L1 -17Z" fill="#ffc928" stroke="#8a5a14" strokeWidth={1.8} strokeLinejoin="round" />
                    <circle cx={1} cy={-18} r={3.6} fill="#e8505c" />
                  </g>
                ) : null;
              })}
            </Ballroom>
            <Pop t={t} a={wd(10, 'gold')} x={1050} y={190} s={130} c={GOLDY} edge={LINE} r={-3}>40 gold hats</Pop>
          </g>
        )],
        [ten, () => (
          <g>
            <House t={t} C={C} hats={1} v={fly(t, [[ten, 1200, 700, 1.36], [most, 960, 640, 1.16], [wd(10, 'board', 2) - 0.2, 960, 640, 1.14], [chem + 0.4, 960, 560, 1.2]])} chairX={520} soft={0.65} boy={[pusher(t)]} pace={0.7}
              show={(w) => ({ring: w.hat && t > most ? 0.9 : 0})} board={{glint: [(t - wd(10, 'board', 2)) / 0.9, (t - wd(10, 'board', 2) - 0.1) / 0.9]}} />
            {t < most + 0.2 && <g transform={`translate(330 330) scale(${popIn(t, ten + 0.1) * (1 - pr(t, most, most + 0.2))})`}><WallClock x={0} y={0} r={170} min={660 + (C.m(t) - 24) * 1 + 24} /></g>}
            <Pop t={t} a={ten + 0.15} b={most + 0.15} x={400} y={590} s={90} c={RUBY} edge={CREAM}>+10 minutes</Pop>
            <Pop t={t} a={most + 0.1} x={450} y={390} s={130} c={GOLDY} edge={LINE}>{`${h[0]} hats`}</Pop>
            <Pop t={t} a={most + 0.35} x={1470} y={390} s={130} c={GOLDY} edge={LINE}>{`${h[1]} hats`}</Pop>
          </g>
        )],
        [chem, () => (
          <g>
            <Place id="vessel" v={fly(t, [[chem, 960, 560, 1.3], [heavy, 960, 520, 1.08], [LE(10) + 0.7, 960, 520, 1.14]])} d={1} />
            <Layer v={fly(t, [[chem, 960, 540, 1.25], [heavy, 960, 540, 1], [LE(10) + 0.7, 960, 540, 1.04]])}>
              {SPOTS.map(([x, y], i) => (
                <Unit key={i} t={t} x={x * 1.16 - 130 + sn(t, 5, rnd(i)) * 14} y={y * 0.9 + 30 + sn(t, 4.2, rnd(i * 3)) * 12} s={1.3} p={swapping(t, i, 0.9)} a={rnd(i * 4) * 60 - 30 + sn(t, 7, i * 0.2) * 14} seed={i} gold={t > chem + 0.5 ? gold(i) : []} />
              ))}
            </Layer>
            <Eq x={960} y={985} s={0.8} n={1} h={1} go={1} back={1} nh={1} />
            <Tag t={t} a={heavy} x={960} y={105} s={56} c={GOLDY} fg={LINE}>gold = heavy hydrogen (deuterium)</Tag>
          </g>
        ), 'iris', [960, 540]],
      ]} />
    </g>
  );
};

/* 11  His aunt sends help: a second door ... He now has two doors. */
export const S11: React.FC<T> = ({t}) => {
  const second = wd(11, 'second') - 0.35,
    land = wd(11, 'door') + 0.02,
    cat = wd(11, 'That') - 0.25,
    word = wd(11, 'catalyst') - 0.08,
    bal = wd(11, 'Balance') - 0.3,
    same = wd(11, 'same') - 0.1,
    he = wd(11, 'He') - 0.3;
  const two = pr(t, second + 0.25, land - 0.1),
    drop = pr(t, land - 0.35, land, ei);
  const C = clock([[second - 2, 42.6], [land, 44], [cat, 45.6], [bal, 47], [he, 48], [he + 8, 51]]);
  const r = rate(C.m(t) + 0.02),
    one = (m: number) => 40 * (1 - Math.pow(0.7, m)),
    dbl = (m: number) => 40 * (1 - Math.pow(0.4, m)),
    run = pr(t, bal + 0.35, same + 0.3, lin) * 15;
  const speed = pr(t, wd(11, 'speed') - 0.1, wd(11, 'speed') + 0.5, eo);
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <Suite t={t} mood="sly" v={fly(t, [[L(11) - 0.4, 1180, 480, 1.4], [second + 0.4, 1200, 460, 1.55]])}>
            <Bubble x={1500} y={300} s={popIn(t, wd(11, 'sends') - 0.1)} w={330} h={360} tail={[-190, 200]}>
              <path d="M-90 130V-60Q-90 -130 0 -130T90 -60V130Z" fill="url(#hBrass)" stroke={LINE} strokeWidth={7} />
              <path d="M-66 118V-54Q-66 -106 0 -106T66 -54V118Z" fill="#dff4fa" stroke={LINE} strokeWidth={5} />
              <path d={`M0 118L${58 * Math.cos(t * 3)} ${106}V-70L0 -92Z`} fill="url(#vRubyLit)" stroke={LINE} strokeWidth={5} />
              <path d={`M0 118L${-58 * Math.cos(t * 3)} ${106}V-70L0 -92Z`} fill="url(#vRuby)" stroke={LINE} strokeWidth={5} />
            </Bubble>
          </Suite>
        )],
        [second, () => (
          <g>
            <House t={t} C={C} two={two} drop={drop} v={knock(fly(t, [[second, 960, 760, 1.5], [land + 0.5, 960, 640, 1.16], [cat, 960, 640, 1.14]]), t, land, 24)} chairX={530} soft={0.7} boy={[pusher(t, t > land ? 'shock' : 'worry', two)]}
              board={{rates: [Math.round(r[0]), Math.round(r[1])], ratesO: 1, glint: [(t - wd(11, 'eighty')) / 0.9, (t - wd(11, 'forty')) / 0.9]}} />
            <Pop t={t} a={wd(11, 'sixteen') - 0.05} b={cat + 0.2} x={420} y={450} s={130} c={RUBY} edge={CREAM} r={-4}>16 in</Pop>
            <Pop t={t} a={wd(11, 'sixteen', 2) - 0.05} b={cat + 0.2} x={1500} y={450} s={130} c={BLUE} edge={CREAM} r={4}>16 out</Pop>
          </g>
        )],
        [cat, () => (
          <g>
            <House t={t} C={C} two={1} v={fly(t, [[cat, 960, 860, 1.9], [word + 0.2, 960, 720, 1.42], [bal, 960, 700, 1.36]])} chairX={530} soft={0.7} boy={[pusher(t, 'worry', 1)]} board={null} show={(w) => (w.phase === 'door' ? {ring: 1} : {})} />
            <Pop t={t} a={word} x={960} y={150} s={190} c={RUBY} edge={CREAM}>CATALYST</Pop>
            <Both x={960} y={340} l={mix(420, 900, speed)} p={pr(t, wd(11, 'Both') - 0.1, wd(11, 'Both') + 0.35, eo)} q={pr(t, wd(11, 'Both') - 0.1, wd(11, 'Both') + 0.35, eo)} w={mix(18, 32, speed)} edge={CREAM} />
          </g>
        )],
        [bal, () => (
          <g>
            <Place id="lobby_blur" v={fly(t, [[bal, 800, 560, 1.2], [he + 0.5, 960, 560, 1.28]])} d={1} />
            <Layer v={fly(t, [[bal, 960, 540, 1], [he + 0.5, 960, 540, 1.04]])}>
              <Shade x={1680} y={1040} w={130} />
              <Kid t={t} id="auntphone" x={1680} y={1044} gh={760} mood="happy2" lx={-0.8} a={sn(t, 2.4) * 0.8} />
              <Graph x={760} y={530} w={1320} h={820} s={popIn(t, bal, 0.4)} xmax={15} ymax={46} ticks={[20, 40]} xticks={[5, 10, 15]} yname="Guests in the ballroom" xname="minutes"
                lines={[
                  {f: () => 40, c: NAVY, upTo: 15 * pr(t, same - 0.2, same + 0.4), dash: true},
                  {f: one, c: BLUE, upTo: run, name: 'one door', nameAt: [8.4, 28]},
                  {f: dbl, c: RUBY, upTo: run, name: 'two doors', nameAt: [2.9, 43]},
                ]}>
                {(X, Y) => (
                  <g>
                    {[[5, 'sooner', RUBY], [12.3, 'later', BLUE]].map(([m, w, c], i) => {
                      const p = popIn(t, i ? same - 0.1 : wd(11, 'sooner') - 0.15);
                      return p > 0 && run > (m as number) ? (
                        <g key={i}>
                          <path d={`M${X(m as number)} ${Y(38)}V${Y(0)}`} stroke={c as string} strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" />
                          <g transform={`translate(${X(m as number)} ${Y(8)}) scale(${p})`}><rect x={-104} y={-36} width={208} height={72} rx={26} fill={c as string} /><Txt x={0} y={16} s={46} c="#fff">{w}</Txt></g>
                        </g>
                      ) : null;
                    })}
                  </g>
                )}
              </Graph>
              <Pop t={t} a={same} x={860} y={580} s={78} c={NAVY} edge={CREAM}>same place</Pop>
            </Layer>
          </g>
        )],
        [he, () => {
          const flip = Math.floor((t - he - 0.7) / 0.5) % 2 === 1;
          return (
            <Lobby t={t} v={fly(t, [[he, 960, 760, 1.3], [LE(11) + 1, 960, 770, 1.45]])} C={C} two={1} show={(w) => (w.y > 1080 ? null : {})}
              stuff={[{y: 1040, el: (
                <g key="b">
                  <Shade x={960} y={1040} w={120} />
                  {t < he + 1 ? <Kid t={t} id="shock" x={960} y={1042} gh={BG} mood="shock" lx={sn(t, 0.7) * 1} /> : <Kid t={t} id="push" flip={flip} x={flip ? 1010 : 910} y={1042} gh={BG} mood="worry" pant={2} />}
                  <Sweat t={t} x={960} y={660} s={1} n={6} />
                </g>
              )}, {y: 1050, el: <Chair key="c" t={t} x={500} y={1052} gh={BG} soft={0.75} card />}]} />
          );
        }],
      ]} />
    </g>
  );
};

/* 12  Then a wedding bus breaks down outside ... never looked softer. */
export const S12: React.FC<T> = ({t}) => {
  const stop = wd(12, 'breaks') + 0.05,
    open = wd(12, 'open') - 0.15,
    inn = wd(12, 'In') - 0.35,
    chair = wd(12, 'The', 3) - 0.3;
  const C = clock([[inn, 63.98], [wd(12, 'squelch'), 64.04], [wd(12, 'ten') - 0.05, 65.02], [wd(12, 'ten') + 6, 66.6]]);
  const bx = mix(2300, 1210, pr(t, L(12) - 0.3, stop, eo));
  const door = pr(t, open, open + 0.3, back) * (1 - pr(t, inn - 0.05, inn + 0.3, ei));
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <Porch t={t} v={knock(fly(t, [[L(12) - 0.4, 1000, 560, 1.06], [stop + 0.5, 1040, 600, 1.08], [open - 0.1, 1120, 740, 1.4], [inn + 0.4, 1040, 740, 1.45]]), t, stop, 20)} open={cl(door)}>
            <Bus t={t} x={bx} y={1084} s={0.92} roll={bx * 0.9} broken={t > stop ? pr(t, stop, stop + 0.6) : 0} open={pr(t, open - 0.3, open)} full={1 - pr(t, open, inn + 0.4)} />
            {[...Array(12)].map((_, i) => {
              const a = open - 0.05 + i * 0.12,
                q = pr(t, a, a + 1.2, lin),
                up = cl((q - 0.45) / 0.55), // along the pavement past the front of the bus, then up the steps
                gx = q < 0.45 ? mix(1490, 1170, q / 0.45) : mix(1170, 960, up);
              return q > 0 && q < 1 ? <Guest key={i} t={t} x={gx} y={mix(1094, 852, up) - Math.abs(Math.sin(q * 14)) * 8} h={mix(236, 140, up)} id={120 + i} walk={1} dir={-1} feel="wet" wet arms={0.7} pace={3.4} /> : null;
            })}
          </Porch>
        )],
        [inn, () => {
          const lands = t > wd(12, 'thirty') - 0.2;
          return (
            <Lobby t={t} v={fly(t, [[inn, 900, 760, 1.4], [wd(12, 'guests'), 960, 600, 1.05], [wd(12, 'jumps'), 960, 560, 1.12], [chair + 0.4, 960, 520, 1.25]])} C={C} two={1} street={[930, 1230]} pace={1.1}
              board={{glint: [(t - wd(12, 'ten')) / 0.9, 0]}}
              stuff={[{y: BY, el: (
                <g key="b">
                  <Shade x={664} y={BY} w={110} />
                  {lands ? <Kid t={t} id="offer" x={680} y={BY} gh={BG} mood="happy2" lx={0.6}>
                    <path d="M560 500Q640 470 720 512L728 700Q700 680 676 704Q640 676 610 700Q580 676 552 690Z" fill="#cfeaf5" stroke="#4a7f98" strokeWidth={8} strokeLinejoin="round" />
                    <path d="M556 640Q640 612 724 650" stroke="#7fb6d9" strokeWidth={13} fill="none" />
                  </Kid> : <Kid t={t} id="shock" x={680} y={BY} gh={BG} mood="shock" lx={0.6} ly={0.4} />}
                </g>
              )}]}>
              {[...Array(12)].map((_, i) => {
                const p = pr(t, inn + 0.6 + i * 0.2, inn + 1.2 + i * 0.2);
                return <ellipse key={i} cx={760 + rnd(i * 3) * 420} cy={1010 + rnd(i * 7) * 60} rx={(30 + rnd(i) * 44) * p} ry={(6 + rnd(i) * 8) * p} fill="#a9dcf0" stroke="#fff" strokeWidth={3} opacity={0.8} />;
              })}
            </Lobby>
          );
        }],
        [chair, () => (
          <g>
            <Place id="lobby_blur" v={fly(t, [[chair, 760, 600, 1.35], [LE(12) + 1, 900, 640, 1.5]])} d={1} />
            <Glow x={900} y={480} r={1000} c="#fff0b0" o={0.85} />
            <Rays x={900} y={520} n={14} r={1600} c="#fff3b8" o={0.4} a={t * 7} />
            <Layer v={fly(t, [[chair, 960, 560, 1], [LE(12) + 1, 940, 580, 1.12]])}>
              <Chair t={t} x={640} y={1050} gh={840} soft={1.2 + 0.3 * sn(t, 1.4)} pillow={1} towel={popIn(t, wd(12, 'never') - 0.2)} />
              <Sparks t={t} n={14} x={840} y={560} w={760} h={760} r={26} c="#fff6d0" />
              {t >= wd(12, 'looked') - 0.1 && <Shade x={1350} y={1046} w={150} />}
              {t < wd(12, 'looked') - 0.1 && (
                <g>
                  <Shade x={1010} y={1056} w={170} />
                  <Kid t={t} id="almost" flip x={mix(1010, 940, eo(pr(t, chair + 0.2, wd(12, 'looked') - 0.2, lin)))} y={1060} gh={840} mood="bliss" a={-3 * pr(t, chair + 0.2, wd(12, 'looked') - 0.2)} />
                </g>
              )}
              {t >= wd(12, 'looked') - 0.1 && <Kid t={t} id="tired" x={1340} y={1050} gh={840} mood="tired" pant={1.5} lx={-1} a={-7 - 4 * pr(t, wd(12, 'looked'), LE(12))} />}
              {t >= wd(12, 'looked') - 0.1 && <Sweat t={t} x={1275} y={330} s={1.3} />}
            </Layer>
          </g>
        ), 'iris', [760, 620]],
      ]} />
    </g>
  );
};

/* 13  A fuller lobby sends more people in ... But not at eighty. */
export const S13: React.FC<T> = ({t}) => {
  const wide = wd(13, 'The') + 0.12,
    match = wd(13, 'match'),
    but = wd(13, 'But') - 0.3;
  const C = clock([[L(13) - 1, 64.96], [wd(13, 'twenty-two') - 0.1, 65.1], [wide, 65.95], [match - 0.05, 70.05], [match + 9, 73]]);
  const m = C.m(t),
    [l, b] = count(m),
    r = rate(Math.max(65, m));
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <g>
            <House t={t} C={C} two={1} v={fly(t, [[L(13) - 0.4, 640, 760, 1.45], [wd(13, 'sends'), 760, 780, 1.45], [wide + 0.3, 960, 780, 1.55]])} chairX={540} soft={0.85} chairProps={{towel: 1}} boy={[pusher(t, 'shock', 1)]} board={null} />
            <Pop t={t} a={wd(13, 'twenty-two') - 0.05} x={450} y={260} s={170} c={RUBY} edge={CREAM} r={-4}>22 in</Pop>
            <Pop t={t} a={wd(13, 'sixteen') - 0.15} x={1480} y={260} s={130} c={BLUE} edge={CREAM} r={4}>16 out</Pop>
          </g>
        )],
        [wide, () => (
          <House t={t} C={C} two={1} v={fly(t, [[wide, 960, 640, 1.14], [but, 960, 640, 1.16], [but + 0.7, 620, 560, 1.75], [LE(13) + 1, 610, 560, 1.82]])} chairX={540} soft={0.85} chairProps={{towel: 1}} boy={[pusher(t, 'worry', 1)]} board={{rates: [Math.round(r[0]), Math.round(r[1])], glint: [(t - wd(13, 'hundred')) / 0.9, (t - wd(13, 'fifty')) / 0.9]}}
            under={
              <g>
                <Gauge x={470} y={800} h={400} v={l} max={125} c={RUBY} name="lobby" mark={80} marks={[80, 100]} s={popIn(t, wide + 0.1)} />
                <Gauge x={1410} y={800} h={400} v={b} max={125} c={BLUE} name="ballroom" mark={40} marks={[40, 50].slice(1)} s={popIn(t, wide + 0.25)} />
              </g>
            }>
            {t > but && <Point t={t} a={wd(13, 'not') - 0.05} x={420} y={800 - (80 / 125) * 400} dx={-120} dy={110} s={36}>it was 80</Point>}
            {t > but && <Point t={t} a={wd(13, 'not') + 0.2} x={420} y={800 - (100 / 125) * 400} dx={-120} dy={-70} s={36}>now 100</Point>}
          </House>
        )],
      ]} />
    </g>
  );
};

/* 14  Disturb a balance, and it shifts ... sore arms. */
export const S14: React.FC<T> = ({t}) => {
  const dis = wd(14, 'Disturb') - 0.1,
    undo = wd(14, 'undo') - 0.35,
    that = wd(14, 'That') - 0.2,
    lec = wd(14, 'Le') - 0.1,
    press = wd(14, 'It', 2) - 0.25,
    temp = wd(14, 'temperature') - 0.25,
    arms = wd(14, 'It', 3) - 0.25;
  const C = clock([[L(14) - 1, 70.6], [L(14) + 40, 83.6]]);
  const v80 = mix(mix(80, 110, pr(t, dis + 0.15, dis + 0.7, eo)), 100, pr(t, undo, undo + 1.1, eio));
  const down = pr(t, wd(14, 'pressure') - 0.35, wd(14, 'pressure') + 0.45, eio);
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <g>
            <Place id="lobby_blur" v={fly(t, [[L(14) - 0.4, 860, 560, 1.2], [that, 960, 560, 1.3]])} d={1} />
            <Layer v={knock(fly(t, [[L(14) - 0.4, 960, 540, 1], [that + 0.4, 960, 540, 1.05]]), t, dis + 0.3, 14)}>
              <Gauge x={760} y={960} h={720} v={v80} max={125} c={RUBY} name="lobby" mark={80} marks={[80, 100, 110]} s={1.1}>
                {(Y) => (
                  <g>
                    {/* thirty more push the level up; ten of them are taken back */}
                    <g transform={`translate(-210 ${(Y(80) + Y(110)) / 2}) scale(${popIn(t, dis + 0.2)})`}>
                      <path d="M0 74V-52" stroke={RUBY} strokeWidth={26} strokeLinecap="round" /><path d="M-40 -40L0 -88L40 -40Z" fill={RUBY} stroke={RUBY} strokeWidth={12} strokeLinejoin="round" />
                      <Txt x={-120} y={24} s={92} c={RUBY}>+30</Txt>
                    </g>
                    <g transform={`translate(236 ${(Y(110) + Y(100)) / 2 + 8}) scale(${popIn(t, undo + 0.1)})`}>
                      <path d="M0 -46V20" stroke={BLUE} strokeWidth={26} strokeLinecap="round" /><path d="M-40 14L0 60L40 14Z" fill={BLUE} stroke={BLUE} strokeWidth={12} strokeLinejoin="round" />
                    </g>
                  </g>
                )}
              </Gauge>
              <Pop t={t} a={undo + 0.15} x={1440} y={330} s={130} c={BLUE} edge={CREAM}>10 undone</Pop>
              {/* thirty come in from the rain; the front ten dance off to the other room */}
              {[...Array(30)].map((_, i) => {
                const row = Math.floor(i / 10),
                  come = pr(t, dis - 0.1 + (i % 10) * 0.05 + row * 0.08, dis + 0.75 + (i % 10) * 0.05 + row * 0.08, eo),
                  off = row === 2 ? pr(t, undo + (9 - (i % 10)) * 0.05, undo + 1.5 + (9 - (i % 10)) * 0.05, ei) : 0,
                  x = 1010 + (i % 10) * 96 + (row % 2) * 48 + (1 - come) * 1150 + off * 1250;
                return x < 2080 ? <Guest key={i} t={t} x={x} y={900 + row * 58} h={196 + row * 16} id={i * 7 + 4} wet={row < 2} dir={come < 1 ? -1 : off > 0 ? 1 : 0} walk={come < 1 || off > 0 ? 1 : 0} feel={row === 2 && t > undo - 0.1 ? 'joy' : 'wet'} arms={off > 0 ? 1 : 0} look={-0.8} /> : null;
              })}
            </Layer>
          </g>
        )],
        [that, () => (
          <g>
            <House t={t} C={C} two={1} v={fly(t, [[that, 960, 700, 1.4], [press + 0.4, 960, 690, 1.25]])} chairX={550} soft={0.9} boy={[pusher(t, 'worry', 1)]} board={null} />
            <Pop t={t} a={lec} x={345} y={150} s={160} c={RUBY} edge={CREAM}>LE</Pop>
            <Pop t={t} a={lec + 0.1} x={1110} y={150} s={160} c={RUBY} edge={CREAM}>CHATELIER'S</Pop>
            <Pop t={t} a={wd(14, 'principle') - 0.1} x={960} y={320} s={160} c={NAVY} edge={CREAM}>PRINCIPLE</Pop>
          </g>
        )],
        [press, () => (
          <g>
            <Place id="factory" v={fly(t, [[press, 960, 600, 1.2], [temp + 0.4, 960, 620, 1.32]])} d={1} />
            <Layer v={knock(fly(t, [[press, 960, 540, 1], [temp + 0.4, 960, 540, 1.05]]), t, wd(14, 'pressure') + 0.4, 12)}>
              <Piston t={t} down={down} />
            </Layer>
            <Tag t={t} a={press + 0.35} x={960} y={1010} s={44} c={CREAM} fg={LINE}>only if the two sides have different numbers of gas molecules</Tag>
          </g>
        )],
        [temp, () => (
          <g>
            <Place id="bottle" v={fly(t, [[temp, 1040, 600, 1.08], [arms + 0.4, 1060, 580, 1.12]])} d={1}>
              <Glow x={1800} y={330} r={800} c="#fff0a0" o={0.95} />
              <Rays x={1800} y={330} n={16} r={1900} c="#ffe48a" o={0.45} a={t * 14} />
              <circle cx={1810} cy={330} r={96} fill="#ffd23a" stroke="#e2952c" strokeWidth={10} />
              {[...Array(26)].map((_, i) => <g key={i}><WaterPool t={t} i={i} /></g>)}
              <rect x={-96} y={905} width={2112} height={230} fill="#7fcbe8" opacity={0.28} />
              <Vapour t={t} a={temp - 3} n={Math.round(mix(14, 26, pr(t, temp + 0.1, arms)))} fast={1} mood="joy" />
            </Place>
            <Pop t={t} a={temp + 0.2} x={800} y={250} s={130} c={RUBY} edge={CREAM}>warmer</Pop>
          </g>
        )],
        [arms, () => (
          <g>
            <Lobby t={t} v={fly(t, [[arms, 700, 640, 1.6], [LE(14) + 1, 690, 630, 1.8]])} C={C} two={1} board={null} stuff={[{y: BY, el: (
              <g key="b">
                <Shade x={640} y={BY} w={110} />
                <Kid t={t} id="bell" x={640} y={BY + 2} gh={BG} mood="worry" a={Math.sin(t * 23) * 1.2 * cl(sn(t, 0.9) + 0.4)} />
                {[0, 1, 2].map((i) => <path key={i} d={`M${640 - 128 - i * 24} ${BY - 380 + i * 4}l-16 -18l-4 24l-16 -14`} stroke={RUBY} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.max(0, Math.sin(t * 15 + i))} />)}
              </g>
            )}, {y: 1050, el: <Chair key="c" t={t} x={720} y={1056} gh={BG} soft={0.95} pillow={1} />}]} />
            <Pop t={t} a={wd(14, 'not') - 0.05} x={1420} y={190} s={120} c={RUBY} edge={CREAM} r={4}>not for arms</Pop>
          </g>
        )],
      ]} />
    </g>
  );
};
const WaterPool: React.FC<{t: number; i: number}> = ({t, i}) => <Water t={t} x={150 + (i % 13) * 136 + (Math.floor(i / 13) % 2) * 62 + sn(t, 1.4, rnd(i)) * 20} y={960 + Math.floor(i / 13) * 56 + sn(t, 1.1, rnd(i * 3)) * 12} r={26} a={sn(t, 2, rnd(i * 5)) * 30} mood="calm" seed={i} />;
/** squeezing the ammonia mixture: four molecules of gas on one side, two on the other, so the squeeze favours the two */
const Piston: React.FC<{t: number; down: number}> = ({t, down}) => {
  const top = mix(210, 420, down);
  return (
    <g>
      <ellipse cx={960} cy={905} rx={430} ry={34} fill="#4a5a66" opacity={0.28} />
      <rect x={590} y={150} width={740} height={740} rx={30} fill="#f4fcff" opacity={0.78} stroke={LINE} strokeWidth={8} />
      <path d="M622 190V850" stroke="#fff" strokeWidth={18} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => {
        const p = i === 0 ? 1 : i < 3 ? pr(t, wd(14, 'pressure') - 0.1 + i * 0.12, wd(14, 'pressure') + 0.4 + i * 0.12) : 0;
        return <Unit key={i} t={t} x={i % 2 ? 1130 : 790} y={mix(i < 2 ? 385 : 668, i < 2 ? 550 : 728, down)} s={mix(1.18, 1, down)} p={p} a={i * 40 + sn(t, 3, i * 0.2) * 12} seed={i} />;
      })}
      <rect x={925} y={-80} width={70} height={top + 80} fill="url(#hBrass)" stroke={LINE} strokeWidth={6} />
      <rect x={594} y={top - 34} width={732} height={68} rx={16} fill="url(#hBrass)" stroke={LINE} strokeWidth={7} />
      <rect x={560} y={866} width={800} height={42} rx={18} fill="url(#hBrass)" stroke={LINE} strokeWidth={7} />
      {[-1, 1].map((d) => <g key={d} transform={`translate(${960 + d * 200} ${top - 130})`}><path d="M0 -60V20" stroke={RUBY} strokeWidth={30} strokeLinecap="round" /><path d="M-46 16L0 70L46 16Z" fill={RUBY} stroke={RUBY} strokeWidth={12} strokeLinejoin="round" /></g>)}
    </g>
  );
};
