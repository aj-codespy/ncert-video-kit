// Lines 13 to 18: the tweezers, the idea, all the mango in the street, the long table, the Nod, and one small turn.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Pop, Rays, Recap, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd} from '@kit';
import {Act, at, Card, Feather, Fly, Glass, Grip, Guest, Hugs, INK, Letter, Lock, MANGO, Mango, Paint, Party35, Pot, RED, Ratio, Sign, Spoon, TURQ, Term, Tweezers, Two7, lin, popIn} from './cast';
import {BehindIsland, Sea, Set, Shots, Wave} from './shots';
import {Chair, Nodder} from './scenes-a';
import {Bud, HugLine} from './scenes-b';
type T = {t: number};

/* 13  She needed ten spoons, and she used thirty. You cannot pick masala back out of juice ... four hugs away. */
export const S13: React.FC<T> = ({t}) => {
  const need = wd(13, 'ten') - 0.1,
    used = wd(13, 'used') - 0.05,
    you = wd(13, 'You') - 0.15,
    twz = wd(13, 'tweezers') - 0.1,
    gr = wd(13, 'Grandmother') - 0.2,
    four = wd(13, 'four') - 0.1,
    pull = kf(t, [[you + 0.3, 0], [wd(13, 'back') - 0.1, 1], [wd(13, 'juice') - 0.15, 1.12], [wd(13, 'juice') + 0.12, 0], [wd(13, 'tries'), 0], [twz + 0.1, 1.1], [twz + 0.35, 0]], eio);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s13"
        list={[
          {
            a: 0,
            C: () => (
              <g>
                <Set id="kitchen" v={fly(t, [[149.9, 960, 640, 1.3], [need + 0.5, 960, 640, 1.16], [used + 0.6, 960, 620, 1.05], [you + 0.4, 960, 620, 1.09]])}>
                  <BehindIsland>
                    <Act t={t} id="girlpanic" x={960} y={1235} gh={880} mood={t > used ? 'shock' : 'worry'} ly={0.6} a={sn(t, 0.7) * 1} />
                  </BehindIsland>
                  {/* the ten she needed stand in front; the twenty extra ones crowd in at the sides */}
                  {[...Array(10)].map((_, i) => <Spoon key={i} t={t} x={960 + (i - 4.5) * 82} y={1030} s={1.05 * popIn(t, need - 0.1 + i * 0.03)} feel="calm" seed={i} />)}
                  {[...Array(20)].map((_, i) => {
                    const d = i < 10 ? -1 : 1,
                      k = i % 10,
                      a = used + 0.05 + k * 0.05;
                    return (
                      <g key={i} transform={`translate(${mix(d * 700, 0, pr(t, a, a + 0.3, eo))} 0)`}>
                        <Spoon t={t} x={960 + d * (490 + (k % 5) * 78 + (k > 4 ? 36 : 0))} y={k > 4 ? 1010 : 935} s={0.95} feel="angry" limbs seed={i + 20} look={-d} />
                      </g>
                    );
                  })}
                </Set>
                <Card t={t} a={need} x={560} y={200} s={104} r={-2} parts={[['needed '], ['10', 's']]} />
                <Card t={t} a={wd(13, 'thirty') - 0.1} x={1370} y={200} s={104} r={2} bad parts={[['used '], ['30', 's']]} />
              </g>
            ),
          },
          {
            a: you,
            how: 'whip',
            C: () => {
              const x = 940,
                y = 610 - pull * 230,
                slip = [wd(13, 'juice') + 0.12, twz + 0.35];
              return (
                <g>
                  <Set id="kitchen_blur" v={fly(t, [[you, 960, 560, 1.14], [wd(13, 'juice'), 980, 520, 1.32], [wd(13, 'She', 3), 1000, 540, 1.18], [gr + 0.4, 980, 540, 1.36]])}>
                    <BehindIsland>
                      <Act t={t} id="girlpanic" x={1500} y={1240} gh={960} mood={pull > 0.6 ? 'worry' : 'shock'} lx={-0.8} ly={0.3} />
                    </BehindIsland>
                    <Pot t={t} x={940} y={1190} s={1.55} hot={3} boil={0.6} mood="sour" ly={-0.8} lx={0} />
                    <clipPath id="overjuice">
                      <rect x={0} y={-300} width={1920} height={968} />
                    </clipPath>
                    <g clipPath="url(#overjuice)">
                      {/* one speck of masala, who does not want to leave the party */}
                      <g transform={`translate(${x} ${y}) rotate(${sn(t, 0.2) * 7 * cl(pull * 3)}) scale(1.7)`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
                        <path d="M-34 6Q-40 -30 -10 -38Q26 -46 36 -12Q44 26 12 36Q-24 42 -34 6Z" fill={RED} />
                        <path d="M-17 -8l12 4M17 -8l-12 4" fill="none" />
                        <circle cx={-10} cy={2} r={4} fill={INK} stroke="none" />
                        <circle cx={10} cy={2} r={4} fill={INK} stroke="none" />
                        <path d="M-9 20Q0 12 9 20" fill="none" />
                        <path d={`M-34 8Q-60 ${20 + sn(t, 0.25) * 16} -58 40M36 8Q62 ${20 - sn(t, 0.25) * 16} 60 40`} fill="none" />
                      </g>
                    </g>
                    <Tweezers x={x} y={y - 56 - (slip.some((q) => t > q - 0.25 && t < q + 0.5) ? 40 : 0)} s={1.25} a={8} shut={pull > 0.04 && !slip.some((q) => t > q - 0.25 && t < q + 0.4) ? 1 : 0} />
                    {slip.map((q, k) => {
                      const d = t - q;
                      return d < 0 || d > 0.8 ? null : [...Array(9)].map((_, i) => {
                        const g = -Math.PI * (0.15 + 0.7 * rnd(i * 3 + k)),
                          v = 300 + 330 * rnd(i * 7 + k),
                          Y = 650 + Math.sin(g) * v * d + 900 * d * d;
                        return Y > 670 ? null : <circle key={`${k}${i}`} cx={x + Math.cos(g) * v * d} cy={Y} r={7 + 10 * rnd(i)} fill={RED} stroke={INK} strokeWidth={3} />;
                      });
                    })}
                  </Set>
                  <Cross t={t} a={wd(13, 'cannot') + 0.05} b={wd(13, 'She', 3) - 0.1} x={360} y={300} s={104} />
                </g>
              );
            },
          },
          {
            a: gr,
            x: 700,
            y: 500,
            c: '#ff9aa6',
            C: () => (
              <g>
                <Set id="street" v={fly(t, [[gr, 900, 600, 1.12], [LE(13) + 0.7, 860, 600, 1.32]])}>
                  <HugLine t={t} hugs={[four]} from={5} n0={6} />
                </Set>
                <Hugs t={t} a={gr + 0.15} x={250} y={230} n={t > four + 0.1 ? 4 : 5} s={1.1} beat={four + 0.1} />
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 14  The spoons cannot go down, but the glasses can go up. Two became thirty: times fifteen ... One hundred and five! */
const tray = (i: number): [number, number] => [390 + (i % 5) * 284, [243, 429, 615][Math.floor(i / 5)]];
export const S14: React.FC<T> = ({t}) => {
  const hit = wd(14, 'hits') - 0.05,
    lock = wd(14, 'The') - 0.15,
    up = wd(14, 'glasses') - 0.05,
    two = wd(14, 'Two') - 0.15,
    x15 = wd(14, 'fifteen'),
    sev = wd(14, 'seven') - 0.05,
    end = wd(14, 'One') - 0.1,
    k = Math.min(15, Math.max(1, Math.floor(1 + 14.99 * pr(t, wd(14, 'became'), x15 + 0.35, lin)))),
    m = Math.min(15, Math.max(1, Math.floor(1 + 14.99 * pr(t, sev, end + 0.1, lin))));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s14"
        list={[
          {
            a: 0,
            C: () => (
              <Set id="kitchen_blur" v={knock(fly(t, [[160.7, 960, 560, 1.12], [hit, 960, 520, 1.32], [lock + 0.4, 960, 520, 1.38]]), t, hit + 0.05, 16)}>
                {t > hit && <Rays x={1100} y={260} c="#fff6c0" o={0.55} a={t * 10} />}
                <Glow x={1100} y={260} r={420} c="#fff3b0" o={popIn(t, hit)} />
                <BehindIsland>
                  <Act t={t} id="girlidea" x={900} y={1330} gh={1080} mood={t > hit ? 'laugh' : 'worry'} lx={0.5} ly={-0.5} />
                </BehindIsland>
                <Sparks t={t} n={t > hit ? 12 : 0} x={800} y={60} w={620} h={420} c={GOLD} r={30} />
              </Set>
            ),
          },
          {
            a: lock,
            how: 'whip',
            C: () => (
              <g>
                <Set id="lawn_blur" v={fly(t, [[lock, 620, 640, 1.34], [wd(14, 'down') + 0.1, 620, 640, 1.34], [up + 0.2, 1240, 620, 1.28], [two + 0.4, 1240, 580, 1.2]])}>
                  <rect x={150} y={1000} width={780} height={30} rx={12} fill="#fff" stroke={INK} strokeWidth={5} />
                  {[...Array(30)].map((_, i) => <Spoon key={i} t={t} x={212 + (i % 10) * 72} y={812 + Math.floor(i / 10) * 92 + (t > wd(14, 'cannot') && t < wd(14, 'down') + 0.3 ? Math.abs(sn(t, 0.3, i * 0.1)) * 7 : 0)} s={0.84} feel="grin" seed={i} />)}
                  <Lock t={t} x={540} y={600} s={1.9 * popIn(t, wd(14, 'cannot') - 0.05)} />
                  <rect x={1010} y={1000} width={600} height={30} rx={12} fill="#fff" stroke={INK} strokeWidth={5} />
                  {[...Array(35)].map((_, i) => {
                    const j = t > up ? Math.abs(sn(t, 0.7, (i % 7) * 0.08)) * 22 : 0;
                    return <Glass key={i} t={t} x={1070 + (i % 7) * 80} y={664 + Math.floor(i / 7) * 83 - j} s={0.78} hot={3} feel={t > up ? 'joy' : 'calm'} seed={i} />;
                  })}
                  {t > up && [0, 1].map((d) => {
                    const p = pr(t, wd(14, 'up') - 0.35, wd(14, 'up') + 0.1, eo);
                    return p <= 0 ? null : <path key={d} d={`M${1010 + d * 640} 860V${mix(860, 520, p)}m-44 48l44 -52l44 52`} stroke="#23a55a" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
                  })}
                </Set>
              </g>
            ),
          },
          {
            a: two,
            x: 390,
            y: 300,
            c: MANGO,
            C: () => (
              <g>
                <Set id="pantry" v={fly(t, [[two, 480, 220, 1.6], [wd(14, 'became') + 0.2, 700, 340, 1.3], [x15 + 0.2, 960, 520, 1.08], [sev, 960, 490, 1.08], [end + 0.4, 960, 500, 1.06]])}>
                  {[...Array(15)].map((_, i) => {
                    const [x, y] = tray(i),
                      on = t >= sev && i === m - 1 && t < end + 0.2;
                    return (
                      <g key={i}>
                        {on && <Glow x={x} y={y - 40} r={170} c="#fff0a0" o={0.95} />}
                        <Two7 t={t} x={x} y={y - 18 - (on ? 12 : 0) - (t > end + 0.15 ? Math.abs(sn(t, 0.8, i * 0.07)) * 12 : 0)} s={0.53 * (i === 0 ? 1 : i < k ? popIn(t, wd(14, 'became') + (i / 15) * (x15 + 0.35 - wd(14, 'became')), 0.25) : 0)} seed={i * 9} />
                      </g>
                    );
                  })}
                  <Confetti t={t} a={wd(14, 'five') - 0.1} x={960} y={300} n={60} v={1000} />
                </Set>
                <Card t={t} a={two + 0.1} x={500} y={850} s={118} r={-1} parts={t > x15 - 0.05 ? [['2 × 15 = '], ['30', 's']] : [['spoons: '], [String(2 * k), 's']]} />
                <Card t={t} a={sev} x={1400} y={850} s={118} r={1} good={t > end} parts={t > end ? [['7 × 15 = '], ['105', 'g']] : [['glasses: '], [String(7 * m), 'g']]} />
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 15  In goes all the mango in the house, then in the street. Thirty to one hundred and five is two to seven. */
export const S15: React.FC<T> = ({t}) => {
  const str = wd(15, 'then') - 0.15,
    thi = wd(15, 'Thirty') - 0.15,
    is = wd(15, 'is'),
    two = wd(15, 'two') - 0.15,
    inp = wd(15, 'In', 4) - 0.1,
    hug = wd(15, 'with') - 0.1,
    // the strength of the drink follows the glasses exactly: 30 spoons in g glasses is 105 / g times the recipe
    g = Math.round(kf(t, [[173.3, 35], [str, 62], [wd(15, 'street') + 0.35, 105]], lin)),
    hot = 105 / g;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s15"
        list={[
          {
            a: 0,
            C: () => (
              <g>
                <Set id="kitchen" v={fly(t, [[172.6, 960, 620, 1.24], [str + 0.4, 960, 580, 1.08]])}>
                  <BehindIsland>
                    <Act t={t} id="girlpour" x={440} y={1235} gh={900} mood="happy2" lx={0.7} ly={0.3} a={sn(t, 0.8) * 2} />
                  </BehindIsland>
                  <Pot t={t} x={1020} y={1035} s={1.1} hot={hot} level={0.9} boil={cl((hot - 1.4) * 0.8)} mood={hot < 2 ? 'happy' : 'worry'} ly={-0.3} />
                  {[...Array(30)].map((_, i) => {
                    const a = L(15) - 0.1 + i * 0.11,
                      p = pr(t, a, a + 0.65, lin),
                      [x0, y0] = [[330, 180], [1560, 160], [1530, 620], [600, 640], [330, 330], [1600, 330]][i % 6];
                    return p <= 0 || p >= 1 ? null : <Mango key={i} x={mix(x0, 960 + rnd(i) * 140, p)} y={mix(y0, 690, p) - Math.sin(p * Math.PI) * 240} s={1.35} a={p * 400 + i * 40} />;
                  })}
                </Set>
                <Card t={t} a={wd(15, 'goes') - 0.1} x={1010} y={150} s={100} parts={[['glasses: '], [String(g), 'g']]} />
              </g>
            ),
          },
          {
            a: str,
            how: 'whip',
            C: () => (
              <g>
                <Set id="street" v={fly(t, [[str, 700, 620, 1.3], [thi + 0.4, 1040, 640, 1.18]])}>
                  {/* a river of mangoes, from the stall and the trees to the pot at the gate */}
                  {[...Array(64)].map((_, i) => {
                    const row = i % 4,
                      p = (((t - str) * 0.62 + rnd(i * 3) + i / 64) % 1 + 1) % 1,
                      x = mix(-60, 1290, p),
                      y = 905 + row * 42 - Math.abs(Math.sin(p * 26 + i)) * 26 - (p > 0.86 ? Math.sin(((p - 0.86) / 0.14) * Math.PI * 0.9) * 330 : 0);
                    return <Mango key={i} x={p > 0.86 ? mix(1100, 1400, (p - 0.86) / 0.14) : x} y={y} s={1.15 + row * 0.12} a={x * 0.9} />;
                  })}
                  {[...Array(10)].map((_, i) => {
                    const p = ((t * 1.1 + i * 0.37) % 1 + 1) % 1;
                    return <Mango key={i} x={200 + i * 96} y={mix(130, 900, p * p)} s={1.05} a={p * 200 + i * 30} />;
                  })}
                  <Pot t={t} x={1430} y={1040} s={1.05} hot={hot} level={1} boil={cl((hot - 1.4) * 0.8)} mood={hot < 1.15 ? 'laugh' : 'happy2'} ly={-0.2} />
                </Set>
                <Card t={t} a={str} x={960} y={160} s={104} good={g === 105} parts={[['glasses: '], [String(g), 'g']]} />
              </g>
            ),
          },
          {
            a: thi,
            x: 1430,
            y: 700,
            c: MANGO,
            C: () => {
              const d = pr(t, is, two + 0.1, eo);
              return (
                <g>
                  <Sea t={t} v={fly(t, [[thi, 960, 610, 1.1], [inp, 960, 600, 1.06], [hug + 0.4, 960, 600, 1.12]])}>
                    <Glow x={960} y={620} r={620} c="#fff6c8" o={0.8} />
                    {[0, 1].map((i) => <Spoon key={i} t={t} x={890 + i * 140} y={1000 + sn(t, 2.4, i * 0.4) * 9} s={1.85} feel="calm" goggles seed={i} look={i ? -1 : 1} />)}
                    {[...Array(7)].map((_, i) => <Glass key={i} t={t} x={[160, 345, 530, 715, 1205, 1390, 1575][i]} y={985 + sn(t, 2.2, i * 0.2) * 10} s={1.5} feel="joy" seed={i} />)}
                    <Wave t={t} y={1010} o={0.75} />
                  </Sea>
                  {t < inp + 0.2 && (
                    <g>
                      <Ratio t={t} a={thi + 0.1} b={inp + 0.15} x={960} y={150} s={118} l={30} g={105} good />
                      {d > 0 && [-1, 1].map((k) => (
                        <g key={k} opacity={cl((inp + 0.15 - t) * 6)}>
                          <path d={`M${960 + k * 130} 300V${mix(300, 372, d)}m-26 -28l26 30l26 -30`} stroke={TURQ} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                          <Pop t={t} a={is + 0.05} b={inp + 0.1} x={960 + k * 330} y={366} s={92} c="#fff" edge="#0b7f99">
                            ÷ 15
                          </Pop>
                        </g>
                      ))}
                      <Ratio t={t} a={two} b={inp + 0.15} x={960} y={530} s={118} l={2} g={7} good />
                    </g>
                  )}
                  <Term t={t} a={inp + 0.05} x={960} y={160} s={112} c="#0b7f99">
                    IN PROPORTION
                  </Term>
                  <Card t={t} a={inp + 0.2} x={960} y={410} s={132} good parts={[['2', 's'], [' : '], ['7', 'g'], [' :: '], ['30', 's'], [' : '], ['105', 'g']]} />
                </g>
              );
            },
          },
          {
            a: hug,
            how: 'whip',
            C: () => (
              <g>
                <Set id="street" v={fly(t, [[hug, 900, 600, 1.16], [LE(15) + 0.7, 880, 590, 1.36]])}>
                  <HugLine t={t} hugs={[]} from={1} n0={9} />
                </Set>
                <Hugs t={t} a={wd(15, 'one', 2) - 0.15} x={250} y={230} n={1} s={1.2} beat={wd(15, 'hug')} />
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/** 1 + 2 + ... + 14 = 105 glasses in a tower, exactly */
const Tower: React.FC<{t: number; x: number; y: number; s: number; a: number}> = ({t, x, y, s, a}) => (
  <g>
    {[...Array(14)].map((_, r) =>
      [...Array(14 - r)].map((_, i) => {
        const p = popIn(t, a + r * 0.075 + i * 0.006, 0.25);
        return <Glass key={`${r}-${i}`} t={t} x={x + (i - (13 - r) / 2) * 76 * s} y={y - r * 100 * s} s={s * p} feel="joy" seed={r * 14 + i} />;
      }),
    )}
  </g>
);
/** the iron gate, two leaves; open 0..1 (the painted gate behind it is already open) */
const Gate: React.FC<{open: number}> = ({open}) => (
  <g opacity={cl((0.96 - open) * 8)} stroke="#3b4a5c" strokeLinecap="round" strokeLinejoin="round">
    {[-1, 1].map((d) => {
      const w = mix(188, 20, cl(open));
      return (
        <g key={d} transform={`translate(${d < 0 ? 716 : 1100} 0) scale(${-d} 1)`}>
          <path d={`M0 470Q${w * 0.6} 480 ${w} 540V856H0Z`} fill="#5b6f86" fillOpacity=".12" strokeWidth={11} />
          {[...Array(6)].map((_, i) => <path key={i} d={`M${(w * (i + 1)) / 7} ${478 + i * 9}V856`} strokeWidth={7} />)}
          <path d={`M0 640H${w}M0 820H${w}`} strokeWidth={9} />
          {open < 0.5 && <circle cx={w / 2} cy={735} r={36 * (1 - open)} fill="#ffd23a" strokeWidth={7} />}
        </g>
      );
    })}
  </g>
);

/* 16  Thirty-five guests, one hundred and five glasses. So she opens the gate, and in come ... */
export const S16: React.FC<T> = ({t}) => {
  const tow = wd(16, 'one', 2) - 0.35,
    so = wd(16, 'So') - 0.15,
    op = wd(16, 'opens') - 0.05,
    nb = wd(16, 'in') - 0.4,
    cr = wd(16, 'two') - 0.12,
    bd = wd(16, 'a') - 0.12,
    dir = wd(16, 'directions') - 0.15;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s16"
        list={[
          {
            a: 0,
            C: () => (
              <g>
                <Set id="lawn" v={fly(t, [[184.5, 700, 640, 1.24], [wd(16, 'guests'), 800, 620, 1.14], [tow + 1.2, 960, 580, 1.03], [so + 0.4, 960, 570, 1.03]])}>
                  <Party35 t={t} x0={30} x1={1090} y={1010} s={0.9} wow={t > tow + 0.7} />
                  <Act t={t} id="girlpanic" x={mix(1470, 2300, pr(t, tow + 0.15, tow + 0.75, ei))} y={1000} gh={650} mood={t > tow + 0.4 ? 'shock' : 'worry'} lx={t > tow + 0.4 ? 0 : -0.8} ly={t > tow + 0.4 ? -0.6 : 0.1} shadow />
                  <rect x={1085} y={1008} width={790} height={24} rx={10} fill="#fff" stroke={INK} strokeWidth={5} />
                  <Tower t={t} x={1480} y={1008} s={0.62} a={tow} />
                </Set>
                <Card t={t} a={wd(16, 'Thirty-five') - 0.1} x={460} y={170} s={100} r={-2} parts={[['35 guests']]} />
                <Card t={t} a={tow + 0.35} x={1010} y={330} s={92} r={2} parts={[['105 ', 'g'], ['glasses', 'n']]} />
              </g>
            ),
          },
          {
            a: so,
            how: 'whip',
            C: () => {
              const open = pr(t, op, op + 0.55, back);
              return (
                <Set id="street" v={fly(t, [[so, 910, 660, 1.5], [op + 0.5, 910, 640, 1.36], [cr + 0.4, 960, 620, 1.08]])}>
                  {open > 0.3 && <Glow x={908} y={690} r={330} c="#fff6c0" o={0.8} />}
                  <Gate open={open} />
                  <Act t={t} id="girlserve" x={560} y={1010} gh={560} flip mood="laugh" lx={-0.6} shadow />
                  {[...Array(9)].map((_, i) => {
                    const a = nb + i * 0.09,
                      p = pr(t, a, a + 0.95, lin);
                    return p <= 0 ? null : <Guest key={i} t={t} n={40 + i} x={mix(2150 + i * 40, 850 + i * 118, p)} y={1000 + (i % 3) * 26} s={1.55} go={p < 1 ? 1 : 0} joy={0.7} flip />;
                  })}
                </Set>
              );
            },
          },
          {
            a: cr,
            how: 'whip',
            C: () => (
              <g>
                <Set id="lawn" v={fly(t, [[cr, 1000, 660, 1.16], [bd + 0.4, 960, 600, 1.02]])}>
                  {/* two teams, eleven and eleven */}
                  {[...Array(22)].map((_, i) => {
                    const tm = i < 11 ? 0 : 1,
                      k = i % 11,
                      x = mix(-160 - k * 60, 0, pr(t, cr - 0.3, cr + 1.1, eo));
                    return <Guest key={i} t={t} n={60 + i} kind="cric" team={tm} tool={k % 3 === 0 ? 0 : -1} x={150 + k * 154 + tm * 60 + x} y={tm ? 1035 : 900} s={tm ? 1.32 : 1.12} go={1} joy={k % 3 ? 0.6 : 0} />;
                  })}
                </Set>
                <Pop t={t} a={cr + 0.2} b={bd + 0.3} x={960} y={270} s={120} c="#fff">
                  11 + 11
                </Pop>
              </g>
            ),
          },
          {
            a: bd,
            how: 'whip',
            C: () => {
              const stop = pr(t, wd(16, 'only') - 0.3, wd(16, 'wanted'), eo),
                x = mix(-420, 0, pr(t, bd - 0.3, wd(16, 'only'), lin));
              return (
                <Set id="street" v={fly(t, [[bd, 900, 660, 1.16], [wd(16, 'only'), 1080, 640, 1.26], [dir, 1330, 620, 1.52], [LE(16) + 0.7, 1340, 620, 1.58]])}>
                  {[1, 2, 3, 1, 2, 3, 1].map((tool, i) => (
                    <Guest key={i} t={t} n={90 + i} kind="band" tool={tool} x={250 + i * 142 + x} y={1015 - (i % 2) * 34} s={1.85} go={1 - stop} />
                  ))}
                  <Guest t={t} n={99} kind="band" tool={4} x={1390 + x * 0.8} y={1030} s={2.25} go={1 - stop} wow={t > dir} />
                  {t > dir - 0.2 && [0, 1, 2].map((i) => (
                    <g key={i} transform={`translate(${1330 + i * 78} ${470 - Math.abs(i - 1) * -24}) rotate(${(i - 1) * 16 + sn(t, 0.9, i * 0.2) * 8}) scale(${popIn(t, dir - 0.1 + i * 0.12)})`}>
                      <text textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={110} fill={GOLD} stroke={INK} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">?</text>
                    </g>
                  ))}
                </Set>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* 17  Grandmother takes a sip. Sweet first. Then, the tickle. Nobody breathes. And very slowly, she nods. */
export const S17: React.FC<T> = ({t}) => {
  const swe = wd(17, 'Sweet') - 0.15,
    tic = wd(17, 'tickle'),
    nob = wd(17, 'Nobody') - 0.15,
    vs = wd(17, 'And') - 0.1,
    slow = wd(17, 'slowly'),
    nods = wd(17, 'nods'),
    unc = wd(17, 'The', 2) - 0.12,
    this_ = wd(17, 'This') - 0.12;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s17"
        list={[
          {
            a: 0,
            C: () => (
              <Set id="lawn_blur" v={fly(t, [[196.4, 960, 600, 1.12], [swe + 0.4, 930, 430, 1.42]])}>
                <Glow x={960} y={420} r={560} c="#fff6c8" o={0.6} />
                <Nodder t={t} x={960} y={1420} gh={1230} nod={0} mood={t > wd(17, 'sip') ? 'happy' : 'calm'} lx={-0.5} ly={0.4} level={mix(0.92, 0.6, pr(t, wd(17, 'takes'), wd(17, 'sip') + 0.3))} />
              </Set>
            ),
          },
          {
            a: swe,
            x: 830,
            y: 480,
            c: MANGO,
            C: () => {
              const on = cl((t - tic + 0.25) * 3),
                run = pr(t, swe, swe + 0.9, eo);
              return (
                <g>
                  <Set id="tongue" v={fly(t, [[swe, 960, 620, 1.08], [wd(17, 'Then'), 980, 680, 1.26], [nob + 0.4, 980, 690, 1.42]])}>
                    <Bud t={t} x={960} y={950} s={1.5} mood={t > tic ? 'laugh' : 'calm'} jolt={t > tic ? sn(t, 0.2) * 7 * Math.exp(-(t - tic) * 1.2) : 0} />
                    <g transform={`translate(${mix(-2100, 0, run)} 0)`}>
                      <Wave t={t} y={968} o={0.88} />
                    </g>
                    {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${560 + i * 200} ${600 + Math.abs(i - 2) * 34 - 34 * Math.abs(sn(t, 1.4, i * 0.17))}) scale(${popIn(t, swe + 0.35 + i * 0.07) * 0.36})`} d="M0 112C-190 0 -150 -128 -62 -122C-26 -120 -6 -96 0 -78C6 -96 26 -120 62 -122C150 -128 190 0 0 112Z" fill="#ff9aa6" stroke={INK} strokeWidth={12} opacity={1 - on} />)}
                    <Feather t={t} x={kf(t, [[wd(17, 'Then') - 0.1, 1900], [tic - 0.15, 1080]], eo) + sn(t, 0.34) * 34 * on} y={775 + Math.abs(sn(t, 0.34, 0.25)) * 12} s={1.3} a={34 + sn(t, 0.34) * 9} />
                  </Set>
                  <Pop t={t} a={wd(17, 'Sweet') - 0.05} b={wd(17, 'Then')} x={960} y={240} s={150} c={GOLD}>
                    sweet
                  </Pop>
                  <Pop t={t} a={tic - 0.05} x={560} y={260} s={150} c="#fff" edge="#c2455d">
                    tickle
                  </Pop>
                </g>
              );
            },
          },
          {
            a: nob,
            how: 'cut',
            C: () => {
              const z = nob + 0.05; // nobody moves: their clock has stopped
              return (
                <Set id="lawn" v={fly(t, [[nob, 960, 640, 1.06], [vs + 0.4, 960, 600, 1.16]])}>
                  <Party35 t={z} y={900} x0={60} x1={1860} s={0.9} wow holds />
                  <Act t={z} id="unclesit" x={390} y={1040} gh={700} flip mood="shock" lx={-0.8} behind={<Chair />} shadow />
                  <Act t={z} id="postask" x={1720} y={1050} gh={700} mood="shock" lx={-0.8} shadow />
                  <Act t={z} id="girlpanic" x={1270} y={1050} gh={640} mood="worry" lx={-0.8} shadow />
                  <Nodder t={z} x={860} y={1050} gh={680} nod={0} level={0.6} />
                  {/* one leaf still falls */}
                  <g transform={`translate(${620 + Math.sin(t * 3) * 60} ${mix(120, 700, pr(t, nob, vs + 0.4, lin))}) rotate(${Math.sin(t * 3) * 40})`} stroke={INK} strokeWidth={3}>
                    <path d="M-26 0Q0 -22 28 0Q0 20 -26 0ZM-34 2L28 0" fill="#7ab648" />
                  </g>
                </Set>
              );
            },
          },
          {
            a: vs,
            how: 'cut',
            C: () => {
              const nod = pr(t, slow - 0.05, nods + 0.12, eio),
                glow = pr(t, nods - 0.1, nods + 0.4);
              return (
                <Set id="lawn_blur" v={fly(t, [[vs, 960, 470, 1.2], [slow, 960, 420, 1.42], [nods + 0.1, 960, 410, 1.58], [unc + 0.5, 960, 410, 1.6]])}>
                  <Rays x={960} y={420} c="#ffe48a" o={0.6 * glow} a={t * 7} />
                  <Glow x={960} y={420} r={760} c="#ffe9a0" o={0.35 + 0.6 * glow} />
                  <Nodder t={t} x={960} y={1420} gh={1230} nod={nod * 1.9} mood={nod > 0.5 ? 'happy2' : 'calm'} level={0.6} />
                  {[380, 1160].map((x) => <Sparks key={x} t={t} n={Math.round(13 * glow)} x={x} y={80} w={360} h={680} c="#fff" r={30} />)}
                </Set>
              );
            },
          },
          {
            a: unc,
            how: 'whip',
            C: () => {
              const cry = pr(t, wd(17, 'bursts') - 0.1, wd(17, 'into'));
              return (
                <Set id="lawn_blur" v={fly(t, [[unc, 960, 560, 1.2], [wd(17, 'tears'), 940, 430, 1.42], [this_ + 0.4, 940, 430, 1.48]])}>
                  <Act t={t} id="unclesit" x={980} y={1080} gh={960} mood="worry" shut={cry > 0.3 ? 1 : 0} behind={<Chair />} a={cry * sn(t, 0.35) * 1.4} />
                  {cry > 0.2 && [-1, 1].map((d) => [...Array(26)].map((_, i) => {
                    const p = ((t * (0.9 + 0.35 * rnd(i * 5)) + rnd(i * 3 + d)) % 1 + 1) % 1,
                      far = 200 + 330 * rnd(i * 7 + d),
                      [ex, ey] = at('unclesit', 980, 1080, 960, d < 0 ? EYES[0] : EYES[1], EYES[2]);
                    return <path key={`${d}${i}`} transform={`translate(${ex + d * p * far} ${ey - Math.sin(p * Math.PI * 0.7) * (120 + 80 * rnd(i * 2)) + p * p * 560}) rotate(${-d * mix(115, 15, p)}) scale(${(11 + 11 * rnd(i)) * (0.35 + 0.65 * cl(p * 4))})`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#8fdcf5" stroke="#2fa6c4" strokeWidth={0.2} opacity={cry * cl((1 - p) * 5) * cl(p * 12)} />;
                  }))}
                </Set>
              );
            },
          },
          {
            a: this_,
            x: 960,
            y: 500,
            c: GOLD,
            C: () => (
              <Set id="lawn" v={fly(t, [[this_, 960, 640, 1.26], [wd(17, 'masala'), 960, 590, 1.05], [LE(17) + 0.8, 960, 590, 1.09]])}>
                <Party35 t={t} y={905} x0={60} x1={1860} s={0.92} joy={1} holds />
                <Act t={t} id="girlidea" x={1330} y={1050 - Math.abs(sn(t, 0.9)) * 70} gh={680} mood="laugh" lx={-0.4} shadow />
                <Nodder t={t} x={880} y={1050} gh={690} nod={0} mood="happy2" level={0.4} />
                <Act t={t} id="unclesit" x={400} y={1045} gh={690} flip mood="laugh" behind={<Chair />} shadow />
                {[0, 1, 2].map((i) => <Confetti key={i} t={t} a={this_ + 0.2 + i * 0.4} x={420 + i * 540} y={420} n={50} v={950} />)}
              </Set>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 18  Give the plus sign a small turn, and it becomes a times sign. The postman would like a second glass. */
export const S18: React.FC<T> = ({t}) => {
  const turnA = wd(18, 'turn') - 0.15,
    times = wd(18, 'times') - 0.1,
    pm = wd(18, 'The') - 0.15,
    let_ = wd(18, 'The', 2) - 0.15,
    sum = LE(18) + 0.85,
    turn = pr(t, turnA, wd(18, 'becomes'), eio);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s18"
        list={[
          {
            a: 0,
            C: () => (
              <g>
                <Set id="kitchen_blur" v={fly(t, [[208.3, 960, 600, 1.1], [turnA, 960, 700, 1.36], [times, 960, 680, 1.4], [times + 0.7, 960, 560, 1.06], [pm + 0.4, 960, 560, 1.1]])}>
                  <Glow x={960} y={820} r={480} c="#fffbe0" o={0.8} />
                  {turn > 0.5 && <Rays x={960} y={800} c="#fff3b0" o={0.6 * turn} a={t * 8} r={900} />}
                  <Sign t={t} x={960} y={1000} s={1.75} turn={turn} mood={t > times ? 'laugh' : turn > 0.7 ? 'happy2' : t > wd(18, 'Give') ? 'worry' : 'sly'} lx={sn(t, 1.8) * 0.5} hop={turn > 0 && turn < 1 ? Math.sin(cl(turn) * Math.PI) * 60 : 0} />
                  <Confetti t={t} a={times + 0.1} x={960} y={700} n={50} v={900} />
                </Set>
                <Ratio t={t} a={times + 0.2} x={430} y={250} s={125} l={2} g={7} good />
                <Pop t={t} a={times + 0.35} x={960} y={270} s={140} c={GOLD}>
                  × 5
                </Pop>
                <Ratio t={t} a={times + 0.5} x={1490} y={250} s={125} l={10} g={35} good />
              </g>
            ),
          },
          {
            a: pm,
            how: 'whip',
            C: () => {
              const got = wd(18, 'glass') - 0.05;
              return (
                <Set id="pool" v={fly(t, [[pm, 1000, 560, 1.12], [got + 0.3, 940, 480, 1.36], [let_ + 0.4, 940, 480, 1.4]])}>
                  <Act t={t} id="postask" x={1060} y={1260} gh={1050} mood={t > got - 0.3 ? 'happy2' : 'calm'} lx={-0.6} ly={0.2} shadow>
                    <Glass t={t} x={50} y={480 - (1 - popIn(t, got - 0.35)) * 60} s={0.95 * popIn(t, got - 0.35)} plain level={0.95} />
                    <Grip id="postask" box={[0, 396, 110, 60]} />
                  </Act>
                  {[...Array(9)].map((_, i) => {
                    const p = ((t * 0.7 + i * 0.13) % 1 + 1) % 1;
                    return <path key={i} transform={`translate(${890 + i * 42} ${mix(480 + rnd(i) * 200, 1020, p * p)}) scale(${11 + 5 * rnd(i * 4)})`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#8fdcf5" stroke="#2fa6c4" strokeWidth={0.24} opacity={1 - p} />;
                  })}
                </Set>
              );
            },
          },
          {
            a: let_,
            how: 'whip',
            C: () => {
              const v = fly(t, [[let_, 760, 460, 1.4], [sum, 960, 520, 1.1], [T_END(), 960, 540, 1.04]]),
                line = (x: number) => 330 + 90 * Math.sin(((x + 100) / 2120) * Math.PI);
              return (
                <g>
                  <Set id="pool" v={v}>
                    <path d={`M-100 330Q960 ${330 + 180} 2020 330`} fill="none" stroke={INK} strokeWidth={9} />
                    <path d={`M-100 330Q960 ${330 + 180} 2020 330`} fill="none" stroke="#f3e3c0" strokeWidth={4} />
                    {[...Array(9)].map((_, i) => {
                      const x = 190 + i * 196,
                        a = sn(t, 2.2, i * 0.11) * 8;
                      return (
                        <g key={i} transform={`translate(${x} ${line(x)}) rotate(${a})`}>
                          <Letter x={0} y={52} s={1.35} n={i} wet={i % 2 === 0 && t < wd(18, 'dry')} />
                          <rect x={-9} y={-20} width={18} height={44} rx={6} fill="#ffc46b" stroke={INK} strokeWidth={3.5} />
                        </g>
                      );
                    })}
                    {[0, 2, 4, 6, 8].map((i) => {
                      const p = ((t * 0.8 + i * 0.17) % 1 + 1) % 1;
                      return <path key={i} transform={`translate(${190 + i * 196} ${mix(450, 820, p * p)}) scale(9)`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#8fdcf5" stroke="#2fa6c4" strokeWidth={0.24} opacity={(1 - p) * cl((wd(18, 'dry') + 0.4 - t) * 2)} />;
                    })}
                    <Glow x={1650} y={90} r={330} c="#fff3b0" o={0.8} />
                    {/* his appointment turned out to be here */}
                    <Fly t={t} x={590} y={712} s={1.15} flap={false} />
                    <Glass t={t} x={735} y={790} s={0.8} level={0.8} feel="joy" />
                  </Set>
                  <Recap t={t} a={sum} rows={['Ratio: 2 spoons to 7 glasses is 2 : 7', 'Order matters: 7 : 2 is a different drink', 'Simplest form: divide both by their HCF', 'Same simplest form? They are in proportion', 'To make more, multiply both by one number']} />
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};
const T_END = () => LE(18) + 8.5;
// the uncle's eyes, in the picture's own pixels: left x, right x, y
const EYES = [366, 428, 142];
