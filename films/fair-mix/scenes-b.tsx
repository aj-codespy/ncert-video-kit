// Lines 7 to 12: the ratio, the gap that says nothing, five jugs, the party clothes, and in proportion.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Poof, Pop, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, rnd, sn, wd} from '@kit';
import {Act, Card, Digit, Drape, Glass, Guest, Hugs, INK, Jug, MANGO, NAVY, Paint, Party35, Pot, RED, Ratio, Ruler, Sign, Spoon, Steam, TURQ, Term, Two7, lin, popIn} from './cast';
import {Air, Sea, Set, Shots, Wave} from './shots';
import {shelfGlass} from './scenes-a';
type T = {t: number};

/** Grandmother in the street, hugging one guest after another. `hugs` = the times of the hugs */
export const HugLine: React.FC<{t: number; hugs: number[]; from: number; n0?: number}> = ({t, hugs, from, n0 = 3}) => {
  const done = hugs.filter((h) => t >= h + 0.2).length,
    now = hugs.find((h) => t >= h - 0.12 && t < h + 0.3),
    sq = now ? Math.sin(cl((t - now + 0.12) / 0.42) * Math.PI) : 0;
  return (
    <g>
      <Act t={t} id="granhug" x={700 + sq * 34} y={1040} gh={760} mood="happy2" lx={0.6} a={sq * 5} shut={sq > 0.2 ? 1 : 0} shadow />
      {/* the guests who still wait, in a line down the road */}
      {[...Array(from)].map((_, i) => {
        const h = hugs[i] ?? 1e9,
          k = i - done ,
          wait = 1130 + Math.max(0, k) * 145,
          step = i < hugs.length && t > h - 0.36 ? pr(t, h - 0.36, h - 0.02, eio) : 0,
          gone = i < hugs.length ? pr(t, h + 0.2, h + 0.62, ei) : 0;
        if (gone >= 1) return null;
        const x = gone > 0 ? mix(905, 330, gone) : mix(wait, 905, step);
        return <Guest key={i} t={t} n={n0 + i} x={x} y={1045 - (i % 2) * 14 * (1 - step) + (gone > 0 ? -20 : 0)} s={2.05 - 0.5 * gone} go={(step > 0 && step < 1) || gone > 0 ? 1 : 0} joy={gone > 0 || (step >= 1) ? 1 : 0} flip={gone === 0} />;
      })}
      {hugs.map((h, i) => (t > h && t < h + 1 ? (
        <g key={i} transform={`translate(${1010 + sn(t, 0.7) * 14} ${520 - (t - h) * 210}) scale(${0.5 * popIn(t, h)})`} opacity={cl((h + 1 - t) * 3)}>
          <path d="M0 112C-190 0 -150 -128 -62 -122C-26 -120 -6 -96 0 -78C6 -96 26 -120 62 -122C150 -128 190 0 0 112Z" fill="url(#qPink)" stroke={INK} strokeWidth={9} />
        </g>
      ) : null))}
    </g>
  );
};

/* 7  And here comes Grandmother, hugging the guests one by one. What did the jug have that the pot has lost? */
export const S7: React.FC<T> = ({t}) => {
  const h = [wd(7, 'hugging') + 0.1, wd(7, 'one') + 0.1, wd(7, 'one', 2) + 0.05],
    n = 9 - h.filter((q) => t >= q + 0.1).length + 1,
    soon = wd(7, 'Soon') - 0.15,
    so = wd(7, 'So', 1) - 0.12;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s7"
        list={[
          {
            a: 0,
            C: () => (
              <g>
                <Set id="street" v={fly(t, [[75.7, 1040, 520, 1.03], [77.5, 940, 600, 1.2], [soon, 900, 620, 1.32]])}>
                  <HugLine t={t} hugs={h} from={9} />
                </Set>
                <Hugs t={t} a={h[0] - 0.4} x={250} y={230} n={Math.min(9, n)} s={1.1} beat={h.filter((q) => t >= q + 0.1).pop() ?? -9} />
              </g>
            ),
          },
          {
            a: soon,
            x: 760,
            y: 420,
            c: '#ffd23a',
            C: () => (
              <g>
                <Set id="lawn_blur" v={fly(t, [[soon, 820, 520, 1.15], [so + 0.4, 850, 480, 1.3]])}>
                  <Act t={t} id="granhug" x={620} y={1500} gh={1250} mood="happy2" lx={0.7} ly={-0.6} />
                  <g transform={`translate(1290 330) scale(${popIn(t, soon + 0.2, 0.4)})`}>
                    <circle cx={-330} cy={130} r={22} fill="#fff" stroke={INK} strokeWidth={5} />
                    <circle cx={-265} cy={80} r={36} fill="#fff" stroke={INK} strokeWidth={5} />
                    <path d="M-190 60Q-240 -40 -130 -90Q-110 -200 20 -180Q130 -230 180 -120Q280 -90 230 20Q250 130 130 140Q60 210 -40 160Q-160 190 -190 60Z" fill="#fff" stroke={INK} strokeWidth={6} />
                    <g transform={`rotate(${sn(t, 1.8) * 5})`}>
                      <Glass t={t} x={15} y={130} s={2.35} feel="joy" seed={4} />
                    </g>
                    <Sparks t={t} n={7} x={-150} y={-170} w={350} h={300} c={GOLD} r={20} />
                  </g>
                </Set>
              </g>
            ),
          },
          {
            a: so,
            how: 'whip',
            C: () => {
              const pot = wd(7, 'pot') - 0.1,
                k = pr(t, pot - 0.1, pot + 0.35);
              return (
                <Set id="kitchen" v={fly(t, [[so, 760, 640, 1.42], [wd(7, 'have'), 740, 640, 1.42], [pot + 0.1, 1220, 640, 1.42], [LE(7) + 0.7, 1000, 620, 1.1]])}>
                  <Glow x={620} y={830} r={360} c="#fff7d0" o={0.8 * (1 - 0.5 * k)} />
                  <Jug t={t} x={600} y={1010} s={1.25} mood="laugh" lx={0.5} a={sn(t, 1.2) * 2.5} />
                  <Pot t={t} x={1280} y={1030} s={1.05} hot={3} boil={1} mood="sour" lx={-0.5} />
                  <Pop t={t} a={wd(7, 'lost') - 0.1} x={940} y={560} s={260} c={GOLD}>
                    ?
                  </Pop>
                </Set>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* 8  Every two spoons had seven glasses to calm them down. That is a ratio. And the order matters. */
export const S8: React.FC<T> = ({t}) => {
  const two = wd(8, 'two'),
    sev = wd(8, 'seven'),
    calm = wd(8, 'calm'),
    rat = wd(8, 'ratio') - 0.05,
    ord = wd(8, 'order') - 0.15,
    duel = wd(8, 'Seven', 3) - 0.12,
    flip = pr(t, ord + 0.1, ord + 0.7, eio);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s8"
        list={[
          {
            a: 0,
            C: () => (
              <g>
                <Sea t={t} v={fly(t, [[86, 960, 700, 1.4], [sev, 960, 600, 1.06], [rat, 960, 610, 1.12], [ord, 960, 600, 1.06], [duel + 0.5, 960, 600, 1.12]])}>
                  <Glow x={960} y={760} r={520} c="#fff6c8" o={0.7} />
                  {/* three behind, two spoons in the middle, four in front: every glass in full view */}
                  {[0, 1, 2].map((i) => (
                    <Glass key={i} t={t} x={kf(t, [[sev - 0.5, 960 + (i - 1) * 1500], [sev + 0.25 + i * 0.08, 960 + (i - 1) * 420]], eo)} y={835 + sn(t, 2.6, i * 0.3) * 8} s={1.5 * (i === 1 ? popIn(t, sev - 0.1) : 1)} feel="joy" pat={t > calm - 0.3 ? 1 : 0} limbs={t > sev} look={i ? -1 : 1} seed={i} />
                  ))}
                  {[0, 1].map((i) => (
                    <Spoon key={i} t={t} x={960 + (i ? 1 : -1) * 105} y={962 + sn(t, calmly(t, calm) ? 2.8 : 0.3, i * 0.4) * (calmly(t, calm) ? 9 : 13)} s={2.1 * popIn(t, wd(8, 'jug') - 0.25 + i * 0.12) * (1 + 0.14 * Math.sin(cl((t - two + 0.05) / 0.4) * Math.PI))} feel={t > calm + 0.25 ? 'sleep' : t > sev ? 'puff' : 'angry'} goggles={false} seed={i} />
                  ))}
                  {[0, 1, 2, 3].map((i) => (
                    <Glass key={i} t={t} x={kf(t, [[sev - 0.4, i < 2 ? -500 - i * 200 : 2400 + i * 200], [sev + 0.35 + (i % 2) * 0.1, [330, 610, 1310, 1590][i]]], eo)} y={985 + sn(t, 2.4, i * 0.22) * 9} s={1.75} feel="joy" pat={t > calm - 0.3 ? 1 : 0} limbs={t > sev} look={i < 2 ? 1 : -1} seed={i + 3} />
                  ))}
                  <Wave t={t} y={1012} o={0.7} />
                </Sea>
                <Term t={t} a={rat} b={ord + 0.05} x={960} y={118} s={112}>
                  RATIO
                </Term>
                {t > wd(8, 'two', 2) - 0.1 && (
                  <g>
                    {flip < 0.02 && <Ratio t={t} a={wd(8, 'two', 2) - 0.1} x={960} y={392} s={140} l={2} g={7} good />}
                    {flip >= 0.02 && (
                      <g transform={`translate(960 300) scale(${Math.max(0.04, Math.abs(Math.cos(flip * Math.PI)))} 1)`}>
                        {flip < 0.5 ? <Ratio t={t} a={0} x={0} y={0} s={150} l={2} g={7} good /> : <Ratio t={t} a={0} x={0} y={0} s={150} l={7} g={2} bad />}
                      </g>
                    )}
                  </g>
                )}
                <Pop t={t} a={ord + 0.75} b={duel + 0.4} x={960} y={548} s={88} c="#fff">
                  order matters
                </Pop>
              </g>
            ),
          },
          {
            a: duel,
            how: 'whip',
            C: () => {
              const shake = t > wd(8, 'two', 3),
                flag = wd(8, 'not') - 0.1;
              return (
                <g>
                  <Set id="tongue" v={fly(t, [[duel, 640, 700, 1.4], [wd(8, 'to', 3), 690, 680, 1.36], [wd(8, 'two', 3) + 0.2, 985, 650, 1.13], [flag, 990, 640, 1.09], [LE(8) + 0.6, 1040, 660, 1.2]])}>
                    {/* seven spoons in a row, long shadows, and two very small glasses */}
                    {[...Array(7)].map((_, i) => (
                      <g key={i}>
                        <path d={`M${250 + i * 118} 966l-150 34`} stroke="#a8455a" strokeWidth={26} strokeLinecap="round" opacity=".25" />
                        <Spoon t={t} x={250 + i * 118} y={965 + (i % 2) * 22} s={1.75} feel="angry" limbs scarf seed={i} look={1} hop={Math.abs(sn(t, 1, i * 0.1)) * 9} />
                      </g>
                    ))}
                    {[0, 1].map((i) => (
                      <Glass key={i} t={t} x={1440 + i * 165 + (shake ? sn(t, 0.11, i * 0.4) * 5 : 0)} y={985} s={1.55} feel="scared" hot={3} look={-1} limbs seed={i} />
                    ))}
                    {t > flag && (
                      <g transform={`translate(1700 985) rotate(${sn(t, 0.6) * 9}) scale(${popIn(t, flag)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                        <path d="M0 0V-270" strokeWidth={12} strokeLinecap="round" />
                        <path d={`M0 -264Q70 ${-290 + sn(t, 0.5) * 14} 150 -258V-160Q70 ${-190 + sn(t, 0.5) * 14} 0 -160Z`} fill="#fff" />
                      </g>
                    )}
                  </Set>
                  <Ratio t={t} a={wd(8, 'Seven', 3)} x={960} y={230} s={150} l={7} g={2} bad />
                  <Pop t={t} a={wd(8, 'dare') - 0.1} x={960} y={520} s={150} c={RED} edge="#fff">
                    a dare!
                  </Pop>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};
const calmly = (t: number, c: number) => t > c;

/** a stack of counters, u tall each; the first `base` are plain, the rest were added */
const Stack: React.FC<{x: number; y: number; n: number; u: number; c: string; w?: number}> = ({x, y, n, u, c, w = 150}) => (
  <g stroke={INK} strokeWidth={2.4}>
    {[...Array(n)].map((_, i) => (
      <rect key={i} x={x - w / 2} y={y - (i + 1) * u} width={w} height={u} rx={5} fill={i % 5 === 4 ? mixc(c, '#ffffff', 0.35) : c} />
    ))}
  </g>
);

/* 9  The pot is thirty to thirty-five. Adding kept the gap the same, still five. But your tongue tastes the ratio. */
export const S9: React.FC<T> = ({t}) => {
  const near = wd(9, 'nearly') - 0.1,
    add = wd(9, 'Adding') - 0.2,
    but = wd(9, 'But') - 0.12,
    grow = pr(t, add + 0.35, wd(9, 'gap') - 0.05, lin),
    five = wd(9, 'five');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s9"
        list={[
          {
            a: 0,
            C: () => (
              <g>
                <Set id="pantry" v={fly(t, [[100.6, 985, 552, 1.06], [near, 985, 555, 1.06], [wd(9, 'glass'), 1000, 470, 1.16], [add + 0.4, 1000, 470, 1.18]])}>
                  {[...Array(35)].map((_, i) => {
                    const [x, y] = shelfGlass(i),
                      a = near + i * 0.032,
                      has = i < 30;
                    return <Glass key={i} t={t} x={x} y={y} s={0.86} hot={3} feel={has && t > a + 0.25 ? 'scared' : 'calm'} inside={has ? popIn(t, a, 0.25) : 0} seed={i} />;
                  })}
                  {[...Array(30)].map((_, i) => {
                    const [x, y] = shelfGlass(i),
                      a = near + i * 0.032,
                      x0 = 342 + (i % 15) * 76 + (i > 14 ? 30 : 0),
                      y0 = i > 14 ? 1030 : 940,
                      p = pr(t, a - 0.3, a + 0.05, eio);
                    return p >= 1 ? null : <Spoon key={i} t={t} x={mix(x0, x, p)} y={mix(y0, y - 10, p) - Math.sin(p * Math.PI) * 60} s={0.8} feel="grin" seed={i} />;
                  })}
                </Set>
                <Ratio t={t} a={wd(9, 'thirty') - 0.05} b={add + 0.4} x={1680} y={560} s={98} l={30} g={35} bad />
              </g>
            ),
          },
          {
            a: add,
            how: 'whip',
            C: () => {
              const u = 17,
                y = 985,
                s = 2 + Math.round(28 * grow),
                g = 7 + Math.round(28 * grow),
                [a, b, c, d] = [420, 600, 1080, 1260];
              return (
                <g>
                  <Set id="lawn_blur" v={fly(t, [[add, 960, 600, 1.12], [five + 0.2, 960, 560, 1.04], [but + 0.4, 960, 560, 1.08]])}>
                    <rect x={300} y={985} width={1130} height={26} rx={10} fill="#fff" stroke={INK} strokeWidth={5} />
                    <Stack x={a} y={y} n={2} u={u} c={RED} />
                    <Stack x={b} y={y} n={7} u={u} c={MANGO} />
                    <Stack x={c} y={y} n={s} u={u} c={RED} />
                    <Stack x={d} y={y} n={g} u={u} c={MANGO} />
                    {/* the same piece of ruler, five long, fits on both */}
                    <Ruler x={a} y={y - 2 * u} n={5} u={u} w={96} s={popIn(t, add + 0.25)} />
                    <Ruler x={c} y={y - s * u} n={5} u={u} w={96} s={popIn(t, add + 0.25)} />
                    <Sign t={t} x={1640} y={1010} s={1.25} mood="sly" lx={-1} shrug={grow > 0.98 ? 1 : 0.4} />
                    {[[a, 2, 2 * u + 5 * u], [b, 7, 7 * u]].map(([x, n, h], i) => (
                      <text key={i} x={x} y={y - Number(h) - 24} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={76} fill={i ? '#ef9600' : '#e02a18'} stroke="#fff" strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">{n}</text>
                    ))}
                    {[[c, s, s * u + 5 * u], [d, g, g * u]].map(([x, n, h], i) => (
                      <text key={i} x={x} y={y - Number(h) - 24} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={76} fill={i ? '#ef9600' : '#e02a18'} stroke="#fff" strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">{n}</text>
                    ))}
                  </Set>
                  <Card t={t} a={wd(9, 'same') - 0.1} x={500} y={640} s={76} r={-2} parts={[['gap = '], ['5', 'p']]} />
                  <Card t={t} a={five - 0.1} x={1600} y={300} s={76} r={2} parts={[['gap = '], ['5', 'p']]} />
                </g>
              );
            },
          },
          {
            a: but,
            how: 'whip',
            C: () => {
              const taste = wd(9, 'tastes') - 0.05,
                d = t - taste - 0.12,
                jolt = d > 0 ? sn(t, 0.16) * 14 * Math.exp(-d * 1.6) : 0,
                poke = pr(t, wd(9, 'cannot') - 0.2, wd(9, 'taste') + 0.1) * (1 - pr(t, taste - 0.25, taste + 0.05));
              return (
                <g>
                  <Set id="tongue" v={knock(fly(t, [[but, 960, 600, 1.1], [wd(9, 'gap', 2), 960, 660, 1.26], [taste, 960, 620, 1.14], [LE(9) + 0.7, 960, 630, 1.22]]), t, taste + 0.12, 18)}>
                    <Bud t={t} x={960} y={950} s={1.5} mood={d > 0 ? 'shock' : 'bored'} hot={cl(d * 3)} jolt={jolt} />
                    <Ruler x={1520 - poke * 60} y={920} n={5} u={62} w={120} a={-74 + sn(t, 0.7) * 5 * poke} s={popIn(t, but + 0.35) * (1 - pr(t, taste - 0.2, taste + 0.05))} />
                    {d > -0.35 && d < 0.1 && <path transform={`translate(960 ${mix(120, 640, cl((d + 0.35) / 0.42))}) scale(56)`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill={RED} stroke={INK} strokeWidth={0.1} />}
                    {d > 0 && [...Array(16)].map((_, i) => {
                      const g = -Math.PI * (0.08 + 0.84 * rnd(i * 3)),
                        v = 500 + 500 * rnd(i * 7),
                        Y = 740 + Math.sin(g) * v * d + 900 * d * d;
                      return Y > 1000 ? null : <circle key={i} cx={960 + Math.cos(g) * v * d} cy={Y} r={9 + 15 * rnd(i * 5)} fill={RED} stroke={INK} strokeWidth={3.5} />;
                    })}
                  </Set>
                  <Pop t={t} a={wd(9, 'gap', 2) - 0.1} b={taste + 0.1} x={1380} y={280} s={110} c="#fff">
                    a gap?
                  </Pop>
                  <Term t={t} a={wd(9, 'ratio') - 0.1} x={960} y={190} s={124}>
                    RATIO
                  </Term>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};
/** the taste bud: the round pink fellow who lives on Grandmother's tongue */
export const Bud: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'bored' | 'shock' | 'laugh' | 'sleep' | 'calm'; hot?: number; jolt?: number}> = ({t, x, y, s = 1, mood = 'calm', hot = 0, jolt = 0}) => (
  <g transform={`translate(${x} ${y + jolt * 0.5}) scale(${s} ${s * (1 + jolt * 0.008 + sn(t, 3) * 0.012)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={8} rx={190} ry={20} fill="#c2455d" opacity=".25" stroke="none" />
    <path d="M-170 0Q-168 -130 0 -134Q168 -130 170 0Q0 26 -170 0Z" fill={mixc('#ff9d95', '#f0402c', hot)} />
    <path d="M-120 -60Q-96 -100 -50 -108" stroke="#fff" strokeWidth={11} fill="none" opacity=".7" />
    <g transform="translate(0 -56)" strokeWidth={6} fill="none">
      {mood === 'shock' ? (
        <g>
          <circle cx={-34} cy={-10} r={19} fill="#fff" />
          <circle cx={34} cy={-10} r={19} fill="#fff" />
          <circle cx={-34} cy={-10} r={6} fill={INK} stroke="none" />
          <circle cx={34} cy={-10} r={6} fill={INK} stroke="none" />
          <ellipse cy={28} rx={15} ry={18} fill="#8a2434" />
        </g>
      ) : mood === 'bored' ? (
        <g>
          {[-34, 34].map((q) => (
            <g key={q}>
              <circle cx={q} cy={-8} r={17} fill="#fff" />
              <path d={`M${q - 17} -8A17 17 0 0 1 ${q + 17} -8Z`} fill="#f58a84" />
              <circle cx={q + 6} cy={-1} r={6} fill={INK} stroke="none" />
            </g>
          ))}
          <path d="M-16 28H16" />
        </g>
      ) : mood === 'laugh' ? (
        <g>
          <path d="M-48 -8q13 -15 26 0M22 -8q13 -15 26 0" />
          <path d="M-26 12Q0 50 26 12Z" fill="#8a2434" />
        </g>
      ) : (
        <g>
          <path d="M-48 -8q13 13 26 0M22 -8q13 13 26 0" />
          <path d="M-14 16Q0 26 14 16" />
        </g>
      )}
    </g>
  </g>
);

/* 10  So do not stretch the jug. Copy it ... Multiply both by the same number, and the taste stays. */
export const S10: React.FC<T> = ({t}) => {
  const copy = wd(10, 'Copy') - 0.15,
    five = wd(10, 'five') - 0.1,
    spo = wd(10, 'two') - 0.05,
    gla = wd(10, 'seven') - 0.05,
    mul = wd(10, 'Multiply') - 0.2,
    str = kf(t, [[112.7, 0], [wd(10, 'stretch') + 0.1, 1], [wd(10, 'jug') - 0.05, 1.05], [wd(10, 'jug') + 0.2, 0]], eio),
    ns = 2 * Math.min(5, Math.max(0, Math.floor((t - spo) / 0.3) + 1)),
    ng = 7 * Math.min(5, Math.max(0, Math.floor((t - gla) / 0.36) + 1));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s10"
        list={[
          {
            a: 0,
            C: () => (
              <g>
                <Set id="kitchen" v={fly(t, [[112.3, 960, 600, 1.15], [copy + 0.4, 960, 600, 1.26]])}>
                  <Jug t={t} x={960} y={1010} s={1.1} sx={1 + str * 0.12} sy={1 + str * 0.85} mood={str > 0.2 ? 'shock' : 'worry'} />
                  {str > 0.05 && [-1, 1].map((d) => <path key={d} d={`M${960 + d * 210} ${900 - str * 200}v${-150 * str}m-28 34l28 -36l28 36`} stroke={RED} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
                </Set>
                <Cross t={t} a={wd(10, 'not') + 0.1} x={1380} y={350} s={110} />
              </g>
            ),
          },
          {
            a: copy,
            x: 960,
            y: 760,
            c: MANGO,
            C: () => {
              const X = (i: number) => 226 + i * 367;
              return (
                <g>
                  <Set id="pantry" v={fly(t, [[copy, 960, 800, 1.5], [five + 0.4, 960, 640, 1.02], [mul + 0.4, 960, 700, 1.02]])}>
                    {[2, 1, 3, 0, 4].map((i, k) => {
                      const p = popIn(t, i === 2 ? copy - 0.3 : five + 0.1 * k, 0.35),
                        x = mix(960, X(i), i === 2 ? 1 : pr(t, five + 0.1 * k, five + 0.1 * k + 0.35, eo)),
                        hs = t > spo + 0.3 * i && t < spo + 0.3 * i + 0.3 ? Math.sin(((t - spo - 0.3 * i) / 0.3) * Math.PI) : 0,
                        hg = t > gla + 0.36 * i && t < gla + 0.36 * i + 0.36 ? Math.sin(((t - gla - 0.36 * i) / 0.36) * Math.PI) : 0;
                      return (
                        <g key={i}>
                          <Jug t={t} x={x} y={870} s={0.98 * p} mood={t > gla ? 'laugh' : 'happy2'} seed={i} />
                          {(hs > 0 || hg > 0) && <Glow x={x} y={950} r={230} c={hs > 0 ? '#ffb7a8' : '#fff0a0'} o={0.9 * Math.max(hs, hg)} />}
                          <Two7 t={t} x={x} y={1010 - 26 * Math.max(hs, hg)} s={0.7 * p} seed={i * 11} />
                        </g>
                      );
                    })}
                  </Set>
                  <Card t={t} a={five + 0.1} b={spo + 0.05} x={960} y={190} s={110} parts={[['5 jugs']]} />
                  <Card t={t} a={spo - 0.02} x={500} y={190} s={104} r={-1} parts={t > wd(10, 'ten') - 0.1 ? [['2 × 5 = '], ['10', 's']] : [['spoons: '], [String(ns), 's']]} />
                  <Card t={t} a={gla - 0.02} x={1420} y={190} s={104} r={1} parts={t > wd(10, 'thirty-five') - 0.1 ? [['7 × 5 = '], ['35', 'g']] : [['glasses: '], [String(ng), 'g']]} />
                </g>
              );
            },
          },
          {
            a: mul,
            how: 'whip',
            C: () => {
              const both = wd(10, 'both') - 0.1,
                same = wd(10, 'same') - 0.1,
                taste = wd(10, 'taste') - 0.1;
              return (
                <g>
                  <Set id="lawn_blur" v={fly(t, [[mul, 900, 560, 1.12], [LE(10) + 0.7, 960, 540, 1.22]])}>
                    <Act t={t} id="girlidea" x={470} y={1360} gh={1060} mood="happy2" lx={0.6} ly={-0.4} />
                    {t > taste && [0, 1].map((i) => <Glass key={i} t={t} x={1140 + i * 300} y={960} s={1.7 * popIn(t, taste + i * 0.12)} feel="joy" look={i ? -1 : 1} limbs seed={i} />)}
                  </Set>
                  <Ratio t={t} a={mul + 0.1} x={1270} y={180} s={130} l={2} g={7} good />
                  {[-1, 1].map((d) => {
                    const p = pr(t, both + (d > 0 ? 0.12 : 0), both + 0.4, eo);
                    return p <= 0 ? null : (
                      <g key={d}>
                        <path d={`M${1270 + d * 125} 346V${mix(346, 456, p)}m-26 -28l26 30l26 -30`} stroke={TURQ} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        <Pop t={t} a={both + 0.1} x={1270 + d * 300} y={424} s={100} c="#fff" edge="#0b7f99">
                          × 5
                        </Pop>
                      </g>
                    );
                  })}
                  <Ratio t={t} a={same} x={1270} y={620} s={130} l={10} g={35} good />
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/** the factors of the two numbers, in two rows; the shared ones light up, and the highest one wins */
const Factors: React.FC<{t: number; a: number; common: number; top: number; b: number; x: number; y: number; rows: [number, number[]][]; hcf: number}> = ({t, a, common, top, b, x, y, rows, hcf}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b));
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`} fontFamily="Montserrat" fontWeight={800} textAnchor="middle">
      <rect x={-270} y={-190} width={540} height={380} rx={34} fill="#fffdf6" stroke={NAVY} strokeWidth={7} />
      <text y={-126} fontSize={42} fill={NAVY}>factors</text>
      {rows.map(([n, f], r) => (
        <g key={r} transform={`translate(0 ${-34 + r * 128})`}>
          <text x={-196} y={26} fontSize={76} fill={r ? '#ef9600' : '#e02a18'}>{n}</text>
          {f.map((q, i) => {
            const sh = rows.every(([, z]) => z.includes(q)) && t > common,
              win = q === hcf && t > top;
            return (
              <g key={i} transform={`translate(${-92 + i * 100} 0) scale(${win ? 1.22 + sn(t, 0.7) * 0.05 : 1})`}>
                <circle r={45} fill={win ? GOLD : sh ? '#bdeee9' : '#eef2f5'} stroke={win ? INK : NAVY} strokeWidth={win ? 6 : 3} />
                <text y={17} fontSize={48} fill={NAVY}>{q}</text>
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
};

/** two numbers walk to the fitting cabin, the curtain shuts, and they walk out in their simplest form */
export const Cabin: React.FC<{t: number; a: number; shutAt: number; openAt: number; from: [number, number]; to: [number, number]; angry?: boolean; dress?: boolean; off?: number; bowAt?: number}> = ({t, a, shutAt, openAt, from, to, angry, dress, off = 1e9, bowAt = 1e9}) => {
  const inn = t < (shutAt + openAt) / 2,
    cx = 913,
    go = kf(t, [[a, 430], [shutAt - 0.35, 0]], eio), // how far they still are to the left
    shut = pr(t, shutAt - 0.1, shutAt + 0.25) * (1 - pr(t, openAt - 0.1, openAt + 0.25)),
    out = pr(t, openAt + 0.05, openAt + 0.5, eo),
    pair = inn ? from : to,
    s = inn ? 0.62 + 0.24 * (go / 430) : mix(0.62, 0.95, out),
    gap = inn ? 150 + 45 * (go / 430) : mix(120, 170, out),
    y = inn ? 960 : mix(960, 1030, out),
    walk = inn && go > 4 ? Math.abs(sn(t, 0.36)) * 22 : 0,
    wig = shut > 0.9 ? sn(t, 0.16) * 6 : 0,
    bow = t > bowAt ? Math.sin(cl((t - bowAt) / 0.7) * Math.PI) : 0,
    d = dress ? (inn ? 1 : 1 - pr(t, off, off + 0.6)) : 0;
  return (
    <g>
      {[0, 1].map((i) => (
        <Digit key={i} t={t} x={cx + (i ? gap : -gap) - go - (go > 0 ? (1 - i) * 40 : 0)} y={y} s={s} v={String(pair[i])} c={i ? '#ffc021' : '#f0452f'} dress={inn ? d : i ? d : 0} look={i as 0 | 1} mood={angry ? (i ? 'worry' : 'sour') : 'happy2'} lx={go > 0 ? 0.7 : 0} hop={walk + (t > openAt && !angry ? Math.abs(sn(t, 0.9, i * 0.3)) * 16 : 0)} bow={(i ? -1 : 1) * bow} />
      ))}
      <g fill={NAVY} stroke="#fff" strokeWidth={7} opacity={inn && go > 0 ? 1 : 1}>
        {[-1, 1].map((k) => <circle key={k} cx={cx - go - (go > 0 ? 20 : 0)} cy={y - 165 * s * 1.05 + k * 48 * s} r={26 * s} />)}
      </g>
      <g transform={`translate(${wig} 0)`}>
        <Drape t={t} shut={shut} />
      </g>
      {shut > 0.6 && [0, 1, 2].map((i) => <Poof key={i} t={t} a={shutAt + 0.35 + i * 0.35} x={760 + i * 150} y={930 - i * 40} r={90} c="#fff" seed={i} />)}
      {!angry && <Confetti t={t} a={openAt + 0.15} x={cx} y={420} n={46} v={820} />}
    </g>
  );
};

/* 11  Ten to thirty-five is really two to seven? ... the simplest form: a ratio without its party clothes. */
export const S11: React.FC<T> = ({t}) => {
  const div = wd(11, 'Divide'),
    high = wd(11, 'highest') - 0.15,
    com = wd(11, 'common') - 0.05,
    five = wd(11, 'five') - 0.05,
    yes = wd(11, 'Yes') - 0.1,
    simp = wd(11, 'simplest') - 0.1;
  return (
    <g>
      <Paint />
      <Set id="wardrobe" v={fly(t, [[L(11) - 0.4, 690, 660, 1.4], [wd(11, 'really'), 760, 650, 1.3], [div, 940, 600, 1.12], [five + 0.2, 960, 580, 1.08], [yes + 0.3, 920, 640, 1.22], [simp, 913, 620, 1.12], [LE(11) + 0.7, 913, 640, 1.3]])}>
        <Glow x={913} y={600} r={520} c="#fff3c4" o={0.5} />
        <Cabin t={t} a={wd(11, 'ten') + 1.2} shutAt={div + 0.45} openAt={yes} from={[10, 35]} to={[2, 7]} dress off={wd(11, 'without') + 0.05} bowAt={wd(11, 'clothes') + 0.1} />
        <Air t={t} />
      </Set>
      <Pop t={t} a={wd(11, 'two') - 0.1} b={div + 0.1} x={1430} y={330} s={150} c={GOLD}>
        2 : 7 ?
      </Pop>
      <Card t={t} a={div + 0.05} b={yes + 0.2} x={330} y={350} s={120} r={-3} parts={t > five ? [['÷ '], ['5', 'p']] : [['÷ '], ['?', 'p']]} />
      <Factors t={t} a={high} common={com} top={five} b={yes + 0.3} x={1540} y={480} rows={[[10, [1, 2, 5, 10]], [35, [1, 5, 7, 35]]]} hcf={5} />
      <Term t={t} a={high} b={yes + 0.1} x={960} y={130} s={72} c="#0b7f99" r={0}>
        HIGHEST COMMON FACTOR
      </Term>
      <Term t={t} a={simp} x={960} y={140} s={104}>
        SIMPLEST FORM
      </Term>
    </g>
  );
};

/* 12  Two ratios with the same simplest form are in proportion ... But the pot is six to seven. Three times too hot. */
export const S12: React.FC<T> = ({t}) => {
  const same = wd(12, 'same') - 0.1,
    inp = wd(12, 'in') - 0.12,
    taste = wd(12, 'Same', 2) - 0.15,
    but = wd(12, 'But') - 0.12,
    div = wd(12, 'divided'),
    six = wd(12, 'six') - 0.15,
    not = wd(12, 'Not') - 0.12,
    three = wd(12, 'Three') - 0.12,
    hot = mix(1, 3, pr(t, three, wd(12, 'too') + 0.1));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s12"
        list={[
          {
            a: 0,
            C: () => {
              const drop = (i: number) => pr(t, same + 0.2 + i * 0.15, same + 0.75 + i * 0.15, eo);
              return (
                <g>
                  <Set id="lawn" v={fly(t, [[137.5, 960, 640, 1.2], [inp, 960, 600, 1.06], [taste + 0.4, 960, 600, 1.1]])}>
                    {[[330, '2', '#f0452f', 0], [620, '7', '#ffc021', 1], [1160, '10', '#f0452f', 0], [1560, '35', '#ffc021', 1]].map(([x, v, c, l], i) => (
                      <Digit key={i} t={t} x={Number(x)} y={1010} s={0.9 * popIn(t, L(12) - 0.2 + i * 0.1)} v={String(v)} c={String(c)} look={l as 0 | 1} dress={i > 1 ? 1 : 0} mood="happy2" hop={t > inp ? Math.abs(sn(t, 0.8, i * 0.12)) * 26 : 0} lx={i < 2 ? 0.6 : -0.6} />
                    ))}
                    {[475, 1362].map((x) => [-1, 1].map((k) => <circle key={x + k} cx={x} cy={840 + k * 46} r={25} fill={NAVY} stroke="#fff" strokeWidth={7} />))}
                  </Set>
                  {/* each one shows the same small picture of itself: its simplest form */}
                  {[475, 1362].map((x, i) => {
                    const p = drop(i);
                    return p <= 0 || t > inp + 0.1 ? null : (
                      <g key={i} opacity={cl(p * 2)}>
                        <path d={`M${x} 540V${mix(540, 470, p)}`} stroke={NAVY} strokeWidth={12} strokeDasharray="4 22" strokeLinecap="round" />
                        <Ratio t={t} a={same + 0.2 + i * 0.15} b={inp + 0.1} x={x} y={360} s={110} l={2} g={7} good />
                      </g>
                    );
                  })}
                  <Term t={t} a={inp} x={960} y={150} s={112} c="#0b7f99">
                    IN PROPORTION
                  </Term>
                  <Card t={t} a={inp + 0.45} x={960} y={390} s={128} good parts={[['2', 's'], [' : '], ['7', 'g'], [' :: '], ['10', 's'], [' : '], ['35', 'g']]} />
                </g>
              );
            },
          },
          {
            a: taste,
            x: 960,
            y: 800,
            c: MANGO,
            C: () => (
              <Set id="lawn" v={fly(t, [[taste, 960, 720, 1.5], [wd(12, 'bigger'), 960, 610, 1.08], [but + 0.4, 960, 600, 1.04]])}>
                <Party35 t={t} y={1030} holds joy={0.6} show={(i) => (i > 23 && Math.abs(i - 29) < 4 ? 1 : popIn(t, wd(12, 'bigger') - 0.2 + (i % 12) * 0.03))} />
                <Confetti t={t} a={wd(12, 'party') - 0.1} x={960} y={420} n={60} v={1000} />
              </Set>
            ),
          },
          {
            a: but,
            how: 'whip',
            C: () => (
              <g>
                <Set id="wardrobe" v={knock(fly(t, [[but, 700, 640, 1.36], [div, 913, 620, 1.16], [six + 0.2, 913, 640, 1.22], [not + 0.5, 913, 630, 1.3]]), t, six + 0.1, 14)}>
                  <Glow x={913} y={640} r={520} c="#ffb0a0" o={0.6} />
                  <Cabin t={t} a={but + 0.2} shutAt={div - 0.02} openAt={six} from={[30, 35]} to={[6, 7]} angry />
                  {t < div && <Steam t={t} x={700} y={620} s={2} />}
                </Set>
                <Card t={t} a={div - 0.1} b={six + 0.1} x={390} y={260} s={120} r={-3} parts={[['÷ '], ['5', 'p']]} />
                <Ratio t={t} a={six + 0.05} x={1580} y={300} s={130} l={6} g={7} bad />
              </g>
            ),
          },
          {
            a: not,
            x: 700,
            y: 700,
            c: RED,
            C: () => {
              const s6 = wd(12, 'Six', 2) - 0.05;
              return (
                <g>
                  <Sea t={t} v={knock(fly(t, [[not, 960, 720, 1.4], [s6, 960, 640, 1.12], [LE(12) + 0.7, 960, 620, 1.05]]), t, wd(12, 'hot') - 0.05, 16)} hot={hot}>
                    {[...Array(7)].map((_, i) => <Glass key={i} t={t} x={390 + i * 190 + (hot > 2 ? sn(t, 0.12, i * 0.2) * 4 : 0)} y={842 + sn(t, 2.2, i * 0.2) * 8} s={1.35} hot={hot} feel={t > s6 ? 'scared' : 'joy'} seed={i} />)}
                    {[...Array(6)].map((_, i) => {
                      const a = i < 2 ? not - 0.4 : s6 + (i - 2) * 0.08,
                        p = pr(t, a, a + 0.3, back);
                      return <Spoon key={i} t={t} x={[865, 1055, 675, 1245, 485, 1435][i]} y={mix(1300, 985, p) - (hot > 1.5 ? Math.abs(sn(t, 0.6, i * 0.2)) * 34 : 0)} s={1.95} feel={i < 2 && t < s6 ? 'calm' : t > s6 + 0.3 ? 'angry' : 'grin'} limbs={i > 1} scarf={i > 1 && t > s6} seed={i} />;
                    })}
                    <Wave t={t} y={990} hot={hot} o={0.78} />
                  </Sea>
                  <Card t={t} a={not + 0.05} b={s6 + 0.02} x={960} y={220} s={150} parts={[['2', 's'], [' for '], ['7', 'g']]} />
                  <Card t={t} a={s6} b={three} x={960} y={220} s={150} bad parts={[['6', 's'], [' for '], ['7', 'g']]} />
                  <Pop t={t} a={three + 0.02} x={960} y={250} s={170} c={RED} edge="#fff">
                    3 × too hot
                  </Pop>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};
