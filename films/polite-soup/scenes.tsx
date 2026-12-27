import React from 'react';
import {Confetti, Glow, Inset, L, LE, Pic, Place, Recap, Shimmer, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {
  Balloon, Bowl, Bubble, CORAL, Cards, Chair, Chip, Clock, Croc, Crystal, Dining, Doubt, Flags, Folk, GOLDY, Glass, Grains, HUNG, Helper, Hung, INK, Jug, Lamps, Leopard, NAVY, Notebook, Paint, Peg, Praise, Pudding, ROOM, SEA, SEAT, Settings, Shaker, Sleeve, Shot, Spoon, Steam, TY, Term, Tureen, Who, hop, on, popIn, type Mood, type RoomId,
} from './cast';

type S = React.FC<{t: number}>;
/** a small wave: rings that open on the soup */
const Rings: React.FC<{t: number; a: number; x: number; y: number; r?: number}> = ({t, a, x, y, r = 260}) => (
  <g fill="none" stroke="#ffd9b8">
    {[0, 0.25, 0.5].map((d) => {
      const p = (t - a - d) / 1.3;
      return p < 0 || p > 1 ? null : <ellipse key={d} cx={x} cy={y} rx={r * eo(p) + 40} ry={(r * eo(p) + 40) * 0.22} strokeWidth={12 * (1 - p)} opacity={1 - p} />;
    })}
  </g>
);
const Splash: React.FC<{t: number; a: number; x: number; y: number; k?: number; c?: string; edge?: string}> = ({t, a, x, y, k = 1, c = '#f6805f', edge = '#cf4f36'}) =>
  t < a || t > a + 1 ? null : (
    <g fill={c} stroke={edge} strokeWidth={2}>
      {[...Array(30)].map((_, i) => {
        const p = t - a,
          g = -Math.PI * (0.1 + 0.8 * rnd(i * 1.3)),
          v = (420 + 620 * rnd(i * 2.9)) * k,
          vx = Math.cos(g) * v * 0.9,
          vy = Math.sin(g) * v,
          r = (5 + 13 * rnd(i * 7.1) ** 2) * k * (1 - p * 0.7);
        return (
          <ellipse key={i} transform={`translate(${x + (rnd(i) - 0.5) * 340 * k + vx * p} ${y + vy * p + 1500 * k * p * p}) rotate(${(Math.atan2(vy + 3000 * k * p, vx) * 180) / Math.PI})`} rx={r * 1.45} ry={r} opacity={1 - cl(p * 2.4 - 1.4)} />
        );
      })}
    </g>
  );
/** things that float in the soup: whatever is below the waterline y is hidden, with a line of foam around it */
const Afloat: React.FC<{t: number; id: string; x: number; y: number; w: number; children: React.ReactNode}> = ({t, id, x, y, w, children}) => {
  const line = [...Array(13)].map((_, i) => `${x - w / 2 + (w * i) / 12} ${y + Math.sin((i / 12) * Math.PI) * w * 0.05 + sn(t, 1.9, i * 0.21) * 6}`).join('L');
  return (
    <g>
      <clipPath id={id}>
        <path d={`M${x - w / 2} -900H${x + w / 2}V${y}L${line.split('L').reverse().join('L')}L${x - w / 2} ${y}Z`} />
      </clipPath>
      <ellipse cx={x} cy={y + 14} rx={w * 0.64} ry={w * 0.09} fill="#ffb48e" opacity={0.6} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <path d={'M' + line} fill="none" stroke="#ffe3cc" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={x} cy={y + 22} rx={w * (0.66 + 0.03 * sn(t, 2.2))} ry={w * 0.1} fill="none" stroke="#ffd9b8" strokeWidth={6} opacity={0.7} />
    </g>
  );
};
/** somebody in a spoon, rowing nowhere. x, y = the middle of the spoon's bowl */
const Boat: React.FC<{t: number; x: number; y: number; k?: number; a?: number; children: React.ReactNode}> = ({t, x, y, k = 1, a = 0, children}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.3) * 9}) rotate(${a + sn(t, 2.7) * 2.4}) scale(${k})`} strokeLinejoin="round">
    <path d="M-150 -8L-560 -120Q-596 -124 -590 -96L-176 26Z" fill="url(#gSilver)" stroke="#4c5a66" strokeWidth={6} />
    <ellipse cy={-6} rx={196} ry={44} fill="#dfe9ef" stroke="#4c5a66" strokeWidth={6} />
    <clipPath id="boatc">
      <path d="M-600 -900H600V-4H196Q150 44 0 46Q-150 44 -196 -4H-600Z" />
    </clipPath>
    <g clipPath="url(#boatc)">{children}</g>
    <path d="M-196 -6Q-180 74 0 78Q180 74 196 -6Q120 40 0 40Q-120 40 -196 -6Z" fill="url(#gSilver)" stroke="#4c5a66" strokeWidth={6} />
    <path d="M-260 66Q-130 44 0 70T270 62" stroke="#ffd9b8" strokeWidth={9} fill="none" strokeLinecap="round" />
  </g>
);
const drink = (t: number, a: number) => (t < a || t > a + 0.9 ? 0 : Math.sin(((t - a) / 0.9) * Math.PI));

/* 0 The soup is terrible. Everyone at this table knows it. So why have five people just praised it? */
const S0: S = ({t}) => {
  const ter = wd(0, 'terrible') - 0.06,
    ev = wd(0, 'Everyone') - 0.08,
    so = wd(0, 'So') + 0.3,
    pra = wd(0, 'praised'),
    says = [so + 0.2, wd(0, 'have'), wd(0, 'five'), wd(0, 'people'), pra];
  return (
    <g>
      <Paint />
      <Shot t={t} b={ter}>
        {() => {
          const v = fly(t, [[0, 900, 700, 1.5], [ter, 960, 760, 1.62]]),
            d = pr(t, wd(0, 'soup') - 0.1, ter, eio);
          return (
            <g>
              <Place id="dining_blur" v={v} />
              <rect y={760} width={1920} height={320} fill="#f4f1ea" />
              <path d="M0 760H1920" stroke="#c9c2b6" strokeWidth={5} />
              <Bowl t={t} x={960} y={1000} k={6.4 + t * 0.2} lw={0.32} />
              <Spoon x={mix(1560, 1190, d)} y={mix(300, 560, d)} a={mix(150, 140, d)} k={3.4} />
              <Rings t={t} a={ter - 0.3} x={900} y={750} r={200} />
            </g>
          );
        }}
      </Shot>
      <Shot t={t} a={ter} b={ev}>
        {() => {
          const v = knock(fly(t, [[ter, 960, 520, 1.12], [ev, 960, 540, 1.24]]), t, ter + 0.1, 30, 0.6),
            u = pr(t, ter - 0.05, ter + 0.42, back);
          return (
            <Place id="soupsea" v={v} d={1}>
              <Shimmer t={t} y0={540} y1={1060} c="#ffe0c2" o={0.8} />
              <Afloat t={t} id="af0" x={960} y={790} w={700}>
                <Crystal x={960} y={mix(1300, 610, u)} k={2.5} a={mix(-24, 5, u) + sn(t, 1.4) * 2} />
              </Afloat>
              <Splash t={t} a={ter + 0.02} x={960} y={800} k={1.4} />
              <Grains t={t} x={960} y0={-60} y1={700} w={1500} n={26} r={13} />
            </Place>
          );
        }}
      </Shot>
      <Shot t={t} a={ev}>
        {() => {
          const v = fly(t, [[ev, 520, 730, 1.75], [so - 0.1, 1330, 730, 1.75], [so + 0.7, 1210, 640, 1.16]], 0.6),
            d = (i: number) => drink(t, ev + 0.3 + i * 0.42);
          return (
            <Dining
              t={t}
              v={v}
              soft={cl((v.z - 1.35) / 0.3)}
              clock={55}
              behind={
                <Folk
                  t={t}
                  all={{mood: 'strain', lx: 0.5, ly: 0.9}}
                  chef={{mood: 'worry', lx: 1}}
                  uncle={{talk: [[says[0], says[0] + 0.35]]}}
                  aunt={{talk: [[says[1], says[1] + 0.35]]}}
                  father={{talk: [[says[2], says[2] + 0.35]]}}
                  gran={{talk: [[says[3], says[3] + 0.35]]}}
                  rohan={{talk: [[says[4], says[4] + 0.35]]}}
                  rhea={{mood: t > pra ? 'shock' : 'worry', lx: -0.4, ly: t > pra ? -1 : 0.6}}
                />
              }
            >
              <Settings t={t} g={[0.35, 0.3, 0.25, 0.3, 0.2, 0.5].map((g, i) => g + 0.3 * d(i))} />
              <Tureen t={t} x={300} y={1000} k={0.72} />
              <Jug t={t} x={1085} y={990} k={0.8} fill={0.5} lx={sn(t, 3)} />
              <Pudding t={t} x={1826} y={998} k={0.74} />
              <Praise t={t} a={says[0]} x0={440} y0={690} x={1090} y={400} r={-4}>LOVELY</Praise>
              <Praise t={t} a={says[1]} x0={710} y0={690} x={1290} y={296} r={3}>LOVELY</Praise>
              <Praise t={t} a={says[2]} x0={980} y0={660} x={1610} y={300} r={-2}>VERY LOVELY</Praise>
              <Praise t={t} a={says[3]} x0={1230} y0={690} x={1380} y={440} r={2}>LOVELY</Praise>
              <Praise t={t} a={says[4]} x0={1450} y0={760} x={1716} y={440} r={-6}>YUMMY</Praise>
            </Dining>
          );
        }}
      </Shot>
    </g>
  );
};

/* 1 This family runs a hotel by a lake. Today, the restaurant opens. The menu prints at noon, and the printer is waiting for one word: yes. */
const S1: S = ({t}) => {
  const fam = wd(1, 'family') - 0.1,
    men = wd(1, 'menu') - 0.12,
    op = wd(1, 'opens'),
    yes = wd(1, 'yes');
  return (
    <g>
      <Paint />
      <Shot t={t} b={fam}>
        {() => (
          <g>
            <Place id="sky" v={fly(t, [[L(1) - 0.5, 960, 500, 1.02], [fam, 760, 800, 1.5]])} d={1} />
            <Clock x={960} y={500} r={210} min={mix(55, 45, pr(t, L(1) - 0.2, fam - 0.05))} />
          </g>
        )}
      </Shot>
      <Shot t={t} a={fam} b={men}>
        {() => {
          const v = fly(t, [[fam, 960, 660, 1.5], [wd(1, 'lake'), 960, 560, 1.12], [men, 960, 560, 1.04]]);
          const who = [
            ['grandmother', 560, 0.36],
            ['father', 730, 0.38],
            ['plan', 960, 0.4],
            ['aunt', 1190, 0.36],
            ['think', 1360, 0.36],
          ] as const;
          return (
            <Place id="front" v={v} d={1}>
              <Shimmer t={t} y0={1010} y1={1075} o={0.7} />
              <Flags t={t} a={op - 0.12} x0={430} x1={960} y={392} />
              <Flags t={t} a={op} x0={960} x1={1490} y={392} />
              {who.map(([id, x, k], i) => (
                <Who key={id} t={t} id={id} x={x} y={926 - hop(t, op, op + 0.9, 26, 0.45)} k={k * popIn(t, fam - 0.5 + i * 0.09)} stand rest mood={t > op ? 'joy' : 'happy'} flip={id === 'think'} />
              ))}
              <Who t={t} id="rohan" x={1070} y={972 - hop(t, op - 0.1, op + 1, 40, 0.37)} k={0.3 * popIn(t, fam)} stand rest={t < op} mood="joy" />
              <Confetti t={t} a={op} x={960} y={420} />
            </Place>
          );
        }}
      </Shot>
      <Shot t={t} a={men}>
        {() => {
          const v = fly(t, [[men, 900, 480, 1.35], [wd(1, 'printer'), 800, 600, 1.12], [yes, 730, 590, 1.2], [LE(1) + 0.6, 730, 590, 1.23]]),
            hum = t > wd(1, 'printer') ? Math.sin(t * 40) * 2 : 0,
            bl = t > yes && Math.floor((t - yes) * 5) % 2 === 0;
          return (
            <g>
              <Place id="press" v={{...v, cy: v.cy + hum}} d={1}>
                <Clock x={960} y={380} r={92} min={45} />
                <g transform="translate(960 380)">
                  <path d="M0 0V-86A86 86 0 0 0 -86 0Z" fill={CORAL} opacity={0.35 * pr(t, men + 0.2, wd(1, 'noon'))} />
                </g>
                <Chip t={t} a={wd(1, 'noon')} x={960} y={246} s={44} c={CORAL}>NOON</Chip>
                <g transform={`translate(600 ${762 + hum})`}>
                  <rect x={-92} y={-100} width={184} height={112} rx={8} fill="#fffdf6" stroke={INK} strokeWidth={5} />
                  <Txt x={0} y={-54} s={30} c={NAVY}>MENU</Txt>
                  <Txt x={0} y={-14} s={26} c={CORAL}>SOUP: ?</Txt>
                </g>
                <Bubble t={t} a={yes - 0.05} x={700} y={520} s={74} c={bl ? GOLDY : '#fff'} tail={[-60, 90]}>YES?</Bubble>
              </Place>
              <Inset t={t} a={wd(1, 'waiting') - 0.1} x={1590} y={700} r={255} id="ins1">
                <g transform="translate(-960 -500)">
                  <Pic id="kitchen" x={-96} y={-54} w={2112} />
                  <Steam t={t} x={1140} y={520} k={1.6} />
                  <Who t={t} id="sorry" x={940} y={884} k={0.62} mood="worry" lx={0.8} ly={0.4} a={Math.sin(t * 5) * 1.4} />
                </g>
              </Inset>
            </g>
          );
        }}
      </Shot>
    </g>
  );
};

/* 2 Rhea is seventeen, and she has come for the mango pudding. But first, the family votes on the soup. How long can that take? */
const S2: S = ({t}) => {
  const pud = wd(2, 'mango'),
    first = wd(2, 'first'),
    vote = wd(2, 'votes') - 0.15,
    long = wd(2, 'long'),
    slide = pr(t, first - 0.1, first + 0.6, eo),
    X = t < vote ? mix(300, 1806, slide) : mix(1806, 300, pr(t, vote + 0.1, long + 0.1, eio)),
    v = t < vote ? fly(t, [[L(2) - 0.4, 1330, 720, 1.4], [pud, 1410, 760, 1.66], [first, 1410, 750, 1.62], [vote, 1400, 740, 1.55]]) : fly(t, [[vote, 1100, 620, 1.2], [long, 960, 640, 1.04], [LE(2) + 0.6, 960, 640, 1.03]]);
  return (
    <g>
      <Paint />
      <Dining
        t={t}
        v={v}
        clock={45 + (t > long ? (t - long) * 0.4 : 0)}
        behind={
          <Folk
            t={t}
            all={{mood: 'happy', lx: X < 800 ? -0.4 : 0.5}}
            chef={{mood: 'worry', lx: 0.6}}
            rhea={
              t < vote
                ? {id: 'taste', mood: on(t, first) ? 'worry' : on(t, pud - 0.2) ? 'joy' : 'happy', lx: 1, ly: 0.5, children: <Spoon x={145} y={166} a={-60} k={0.8} />}
                : {id: 'think', flip: true, mood: 'think', lx: t > long ? -0.8 : 0.9, ly: t > long ? -0.8 : 0.3}
            }
            uncle={{children: <Spoon x={172} y={198} a={-64} k={0.9} />}}
          />
        }
      >
        {[SEAT.uncle, SEAT.aunt, SEAT.father, SEAT.gran, SEAT.rohan, SEAT.rhea].map((x, i) => (
          <g key={x}>
            <Bowl t={t} x={x - 6} y={986} k={0.86} soup={t > vote && X < x + 40 ? 1 : 0} steam={t > vote && X < x + 40} />
            <Glass t={t} x={x + 74} y={976} fill={i ? 0.9 : 0.9} k={0.86} />
          </g>
        ))}
        <Jug t={t} x={1085} y={990} k={0.8} fill={0.95} lx={cl((X - 1085) / 300, -1, 1)} />
        {t > pud - 0.3 && t < first + 0.3 && <Glow x={1810} y={930} r={240} c="#ffe9a0" o={0.8 * pr(t, pud - 0.3, pud + 0.2)} />}
        <Pudding t={t} x={1810} y={998 + (t > first + 0.5 && t < vote ? pr(t, first + 0.5, vote) * 30 : 0)} k={0.8} dome={t > first ? 1 : 1 - pr(t, pud - 0.1, pud + 0.4, back)} wob={t > pud ? 1 : 0.3} />
        <Tureen t={t} x={X} y={1012} k={0.9} lid={t > vote ? pr(t, vote, vote + 0.3) * (1 - pr(t, long, long + 0.4)) : 0} rush={t < first + 0.6 && t > first - 0.1 ? 1 - slide : 0} />
      </Dining>
    </g>
  );
};

/* 3 Uncle tastes it first. It is like swallowing the sea. The chef opens his mouth to speak, but Uncle is quicker, and kind. Lovely, he says. */
const S3: S = ({t}) => {
  const tas = wd(3, 'tastes'),
    like = wd(3, 'like') - 0.2,
    chef = wd(3, 'chef') - 0.25,
    sea = wd(3, 'sea'),
    opn = wd(3, 'opens'),
    qu = wd(3, 'quicker'),
    lov = wd(3, 'Lovely');
  const dine = () => {
    const v = t < like ? fly(t, [[L(3) - 0.4, 560, 700, 1.35], [tas, 500, 740, 1.85], [like, 500, 740, 1.95]]) : fly(t, [[chef, 480, 720, 1.6], [opn + 0.4, 470, 690, 1.95], [qu, 480, 720, 1.7], [lov, 480, 700, 1.55], [LE(3) + 0.6, 600, 640, 1.2]]),
      sp = kf(t, [[tas - 0.25, -64], [tas + 0.1, 8], [tas + 0.75, 8], [tas + 1, -50]]),
      m: Mood = t < tas ? 'happy' : t < like ? 'salty' : t < lov ? 'strain' : 'polite',
      dr = drink(t, lov + 0.8),
      fillG = kf(t, [[lov + 1, 0.9], [lov + 1.5, 0.05]]);
    return (
      <Dining
        t={t}
        v={v}
        clock={47}
        behind={
          <Folk
            t={t}
            all={{mood: 'happy', lx: -0.8}}
            chef={{mood: t > lov + 0.1 ? 'worry' : on(t, opn, qu) ? 'shock' : 'worry', lx: 1, ly: 0.2, talk: [[opn + 0.5, opn + 0.75]]}}
            uncle={{mood: m, lx: t > chef && t < lov ? -1 : 0.1, ly: on(t, tas + 0.4, like) ? 1 : 0.2, talk: [[lov, lov + 0.5], [wd(3, 'says'), wd(3, 'says') + 0.1]], a: on(t, lov, lov + 0.8) ? Math.sin((t - lov) * 9) * 1.5 : 0, children: dr > 0.1 ? null : <Spoon x={172} y={198} a={sp} k={0.95} soup={t < tas + 0.5} />}}
            rhea={{id: 'think', flip: true, mood: 'calm', lx: -0.8}}
          />
        }
      >
        <Settings t={t} g={[0.9, 0.9, 0.9, 0.9, 0.9, 0.9]} skip={dr > 0.02 ? [0] : []} />
        {dr > 0.02 && (
          <g>
            <Bowl t={t} x={SEAT.uncle - 6} y={986} k={0.86} />
            <Glass t={t} x={mix(SEAT.uncle + 74, 362, dr)} y={mix(976, 726, dr)} a={64 * dr} fill={fillG} k={0.86} />
          </g>
        )}
        <Jug t={t} x={1085} y={990} k={0.8} fill={0.6} lx={-1} />
        <Pudding t={t} x={1826} y={998} k={0.74} />
        {t > lov && <Praise t={t} a={lov} x0={420} y0={700} x={mix(212, HUNG[0].x, pr(t, lov + 0.7, lov + 1.25))} y={mix(664, HUNG[0].y, pr(t, lov + 0.7, lov + 1.25))} r={-3}>LOVELY</Praise>}
      </Dining>
    );
  };
  return (
    <g>
      <Paint />
      <Shot t={t} b={like}>{dine}</Shot>
      <Shot t={t} a={like} b={chef}>
        {() => {
          const hit = sea - 0.05,
            v = knock(fly(t, [[like, 900, 560, 1.1], [sea, 1000, 580, 1.2], [chef, 1040, 580, 1.26]]), t, hit, 26),
            x = kf(t, [[like, 420], [hit, 900], [hit + 0.25, 860], [chef, 850]], (q) => q);
          return (
            <Place id="soupsea" v={v} d={1}>
              <Shimmer t={t} y0={520} y1={1060} c="#ffe0c2" o={0.8} />
              <Afloat t={t} id="af3" x={1330} y={760} w={580}>
                <Crystal x={1330} y={630 + sn(t, 2.9) * 8} k={2.1} a={-6 + (t > hit ? Math.sin((t - hit) * 20) * 5 * Math.exp(-(t - hit) * 4) : 0)} />
              </Afloat>
              <Boat t={t} x={x} y={800} k={1.35} a={t > hit ? -9 * Math.exp(-(t - hit) * 3) : 3}>
                <Who t={t} id="uncle" x={0} y={24} k={0.42} mood={t > hit ? 'shock' : 'salty'} lx={1} flip />
              </Boat>
              <Splash t={t} a={hit} x={1120} y={800} k={1.1} />
            </Place>
          );
        }}
      </Shot>
      <Shot t={t} a={chef}>{dine}</Shot>
    </g>
  );
};

const HOUSE: RoomId[] = ['uncle', 'aunt', 'father', 'gran', 'rohan', 'rhea'];
const LODGER = {uncle: 'uncle', aunt: 'aunt', father: 'father', gran: 'grandmother', rohan: 'rohan', rhea: 'doubt'} as const;
/** knock, knock: little arcs on a wall */
const Knock: React.FC<{t: number; a: number; x: number; y: number; d?: 1 | -1}> = ({t, a, x, y, d = 1}) => (
  <g fill="none" stroke={CORAL} strokeWidth={7} strokeLinecap="round">
    {[0, 0.22, 0.44].map((q, i) => {
      const p = (t - a - q) / 0.4;
      return p < 0 || p > 1 ? null : <path key={i} d={`M${x + d * (16 + 30 * p)} ${y - 26 - 10 * p}q${d * 18} ${26 + 10 * p} 0 ${52 + 20 * p}`} opacity={1 - p} />;
    })}
  </g>
);

/* 4 Now Aunt's eyes water. But Uncle liked it, so is it just her? Lovely, she says. Very lovely, says Father. The water jug goes round again. */
const S4: S = ({t}) => {
  const wat = wd(4, 'water'),
    her = wd(4, 'her') - 0.55,
    lov = wd(4, 'Lovely'),
    back4 = lov - 0.22,
    very = wd(4, 'Very'),
    jug = wd(4, 'jug') - 0.1,
    trip = [jug, jug + 0.35, jug + 0.7, jug + 1.05];
  const jx = kf(t, [[jug - 0.3, 1085], [trip[0], 1100], [trip[1], 850], [trip[2], 600], [LE(4) + 0.5, 590]]),
    tip = jx < 1060 ? -34 + 16 * Math.abs(Math.sin((t - jug) * 9)) : 0,
    got = (x: number) => (t > jug && jx < x + 150 ? 0.9 : 0.25);
  const dine = () => {
    const v = t < her ? fly(t, [[L(4) - 0.4, 640, 700, 1.6], [wat, 700, 720, 2], [her, 640, 710, 1.8]]) : fly(t, [[back4, 720, 620, 1.42], [very, 880, 590, 1.27], [jug, 860, 610, 1.27], [LE(4) + 0.6, 820, 620, 1.22]]),
      tear = (t - wat + 0.1) / 1.1;
    return (
      <Dining
        t={t}
        v={v}
        clock={49}
        behind={
          <Folk
            t={t}
            all={{mood: 'polite', lx: 0.7}}
            chef={{mood: 'worry', lx: 1}}
            uncle={{mood: 'polite', lx: 0.8, a: t < her ? Math.sin(t * 5) * 1.6 : 0, children: <Spoon x={172} y={198} a={-60} k={0.9} />}}
            aunt={{
              mood: t < her ? 'salty' : t < lov ? 'strain' : 'polite',
              lx: on(t, wd(4, 'Uncle') - 0.2, her) ? -1 : 0.3,
              ly: t < wat + 0.4 ? 0.9 : 0.1,
              talk: [[lov, lov + 0.5]],
              children:
                tear > 0 && tear < 1 ? (
                  <g transform={`translate(${412 + tear * 10} ${142 + tear * tear * 90})`}>
                    <path d="M0 -20Q15 2 11 12A12 12 0 0 1 -11 12Q-15 2 0 -20Z" fill="#8fdcf7" stroke={SEA} strokeWidth={3.4} />
                    <rect x={-4.5} y={3} width={9} height={9} fill="#fff" stroke="#6f9ab3" strokeWidth={1.6} />
                  </g>
                ) : null,
            }}
            father={{mood: t > very - 0.3 && t < very ? 'strain' : 'polite', lx: t < very ? -0.9 : 0.5, talk: [[very, very + 0.75]]}}
            gran={{lx: t < jug ? -0.6 : 0.2}}
            rhea={{id: 'think', flip: true, mood: 'think', lx: -0.8}}
          />
        }
      >
        <Settings t={t} g={[got(SEAT.uncle), got(SEAT.aunt), got(SEAT.father), 0.3, 0.6, 0.8]} />
        <Pudding t={t} x={1826} y={998} k={0.74} />
        <Hung t={t} n={1} z={v.z} />
        <Praise t={t} a={lov} x0={712} y0={690} x={HUNG[1].x} y={HUNG[1].y} r={3}>LOVELY</Praise>
        <Praise t={t} a={very} x0={990} y0={660} x={HUNG[2].x} y={HUNG[2].y} r={-1}>VERY LOVELY</Praise>
        <Jug t={t} x={jx} y={990 - (tip ? 46 : 0)} a={tip} k={0.8} fill={kf(t, [[jug, 0.85], [trip[3], 0.2]])} lx={-1} />
        {tip < -26 && <path d={`M${jx - 118} ${860}q-22 40 -14 92`} stroke="#7ccbee" strokeWidth={11} fill="none" strokeLinecap="round" />}
      </Dining>
    );
  };
  return (
    <g>
      <Paint />
      <Shot t={t} b={her}>{dine}</Shot>
      <Shot t={t} a={her} b={back4}>
        {() => (
          <Place id="house" v={fly(t, [[her, 960, 290, 1.7], [back4, 960, 300, 1.95]])} d={1}>
            <Who t={t} id="aunt" x={930} y={ROOM.aunt.y} k={0.38} stand mood="worry" lx={1} />
            <Doubt t={t} x={1110} y={170} k={0.8} p={popIn(t, her + 0.05)} dots={-1} />
            <Knock t={t} a={her + 0.7} x={1262} y={330} d={-1} />
          </Place>
        )}
      </Shot>
      <Shot t={t} a={back4}>{dine}</Shot>
    </g>
  );
};

/* 5 Do only weak people follow a group? Grandmother once told a leopard to leave the lobby. It left. She looks at three smiling faces. Lovely, says Grandmother. */
const S5: S = ({t}) => {
  const once = wd(5, 'Grandmother') - 0.15,
    leave = wd(5, 'leave'),
    left = wd(5, 'left'),
    looks = wd(5, 'three') - 0.55,
    lov = wd(5, 'Lovely'),
    ret = lov - 0.2;
  const dine = () => {
    const v = t < once ? fly(t, [[L(5) - 0.4, 960, 660, 1.2], [once, 1190, 700, 1.75]]) : fly(t, [[ret, 1210, 640, 1.42], [LE(5) + 0.6, 1230, 630, 1.3]]);
    return (
    <Dining
      t={t}
      v={v}
      clock={51}
      behind={
        <g>
          {t > ret && <Leopard t={t} x={1500} y={842} k={0.42} flip shake={Math.sin(t * 9) * 12} />}
          <Folk
            t={t}
            all={{mood: 'polite', lx: 0.8}}
            chef={{mood: 'worry', lx: 1}}
            gran={{mood: t < once ? 'stern' : t < lov ? 'strain' : 'polite', lx: t < once ? -0.4 : 0.4, ly: t < once ? 0.8 : 0, talk: [[lov, lov + 0.5]]}}
            rohan={{lx: -0.9}}
            rhea={{id: 'think', flip: true, mood: 'think', lx: -0.8}}
          />
        </g>
      }
    >
      <Settings t={t} g={[0.7, 0.65, 0.7, 0.3, 0.6, 0.8]} />
      <Pudding t={t} x={1826} y={998} k={0.74} />
      <Jug t={t} x={1085} y={990} k={0.8} fill={0.6} lx={0.5} />
      <Hung t={t} n={3} z={v.z} />
      <Praise t={t} a={lov} x0={1230} y0={690} x={HUNG[3].x} y={HUNG[3].y}>LOVELY</Praise>
    </Dining>
    );
  };
  return (
    <g>
      <Paint />
      <Shot t={t} b={once}>{() => (
        <g>
          {dine()}
          <Bubble t={t} a={wd(5, 'weak') - 0.1} b={once} x={960} y={190} s={84} tail={[60, 90]}>WEAK?</Bubble>
        </g>
      )}</Shot>
      <Shot t={t} a={once} b={looks}>
        {() => {
          const go = pr(t, leave - 0.05, left + 0.75, (q) => q * q * 0.4 + q * 0.6) * 900;
          return (
            <Place id="front" v={fly(t, [[once, 860, 700, 1.7], [leave, 980, 700, 1.5], [looks, 1080, 690, 1.45]])} d={1}>
              <Shimmer t={t} y0={1010} y1={1075} o={0.7} />
              <Who t={t} id="grandmother" x={640} y={926} k={0.42} stand mood="stern" lx={1} ly={0.3} talk={[[leave - 0.35, leave + 0.25]]} />
              <Bubble t={t} a={leave - 0.35} b={looks} x={1080} y={440} s={50} tail={[-170, 70]}>OUT, PLEASE.</Bubble>
              <Leopard t={t} x={1010 + go} y={926} k={0.72} go={go} lookBack={t < leave + 0.1 ? 1 : 0} />
            </Place>
          );
        }}
      </Shot>
      <Shot t={t} a={looks} b={ret}>
        {() => {
          const u = (i: number) => popIn(t, looks + 0.05 + i * 0.14, 0.4);
          return (
            <g>
              <Place id="dining_blur" v={fly(t, [[looks, 960, 520, 1.3], [ret, 960, 540, 1.4]])} d={1} />
              <Who t={t} id="father" x={1470} y={1140 + (1 - u(2)) * 700} k={1.15} mood="polite" rest lx={-0.3} a={-5} />
              <Who t={t} id="uncle" x={470} y={1130 + (1 - u(0)) * 700} k={1.15} mood="polite" lx={0.8} a={5}>
                <Spoon x={172} y={198} a={-60} k={0.9} />
              </Who>
              <Who t={t} id="aunt" x={960} y={1170 + (1 - u(1)) * 700} k={1.15} mood="polite" lx={0.1} />
            </g>
          );
        }}
      </Shot>
      <Shot t={t} a={ret}>{dine}</Shot>
    </g>
  );
};

/* 6 Rohan is six, and he tells the truth to everybody, even the dentist. He looks round the table. Yummy, he says. Then he asks for water. */
const S6: S = ({t}) => {
  const den = wd(6, 'dentist'),
    look = wd(6, 'looks') - 0.15,
    yum = wd(6, 'Yummy'),
    ret = yum - 0.35,
    ask = wd(6, 'asks'),
    wat = wd(6, 'water'),
    up = kf(t, [[L(6) - 0.1, 250], [L(6) + 0.35, 118], [L(6) + 0.75, 118], [L(6) + 1.1, 0]], back),
    v =
      t < look
        ? fly(t, [[L(6) - 0.4, 1400, 700, 1.5], [den - 0.5, 1450, 720, 1.75], [den, 1500, 710, 1.95], [look, 1500, 710, 2]])
        : t < ret
          ? fly(t, [[look, 520, 700, 2], [ret, 1230, 700, 2]], 0.4)
          : fly(t, [[ret, 1400, 700, 1.8], [ask, 1380, 690, 1.55], [LE(6) + 0.6, 1330, 680, 1.45]]),
    jx = kf(t, [[ask - 0.1, 1085], [wat - 0.1, 1316]]),
    dr = pr(t, wat - 0.1, wat + 0.22) * (1 - pr(t, LE(6) + 0.1, LE(6) + 0.4));
  return (
    <g>
      <Paint />
      <Dining
        t={t}
        v={v}
        clock={53}
        behind={
          <Folk
            t={t}
            all={{mood: 'strain', lx: 0.95, ly: 0.2}}
            chef={{mood: 'worry', lx: 1}}
            rohan={{
              y: TY + up,
              rest: t < ask - 0.1 || dr > 0.02,
              mood: t < den - 0.2 ? 'calm' : t < look ? 'stern' : t < yum - 0.1 ? 'salty' : dr > 0.3 ? 'joy' : 'strain',
              lx: on(t, look) && t < yum ? -1 : on(t, ask) ? -0.9 : 0,
              ly: up > 60 ? -0.4 : 0,
              talk: [[den, den + 0.6], [yum, yum + 0.4], [ask, ask + 0.35]],
            }}
            rhea={{id: 'think', flip: true, mood: 'worry', lx: -0.8, ly: 0.4}}
          />
        }
      >
        <Settings t={t} g={[0.4, 0.35, 0.3, 0.25, 0.05, 0.6]} />
        <Pudding t={t} x={1826} y={998} k={0.74} />
        <Hung t={t} n={4} z={v.z} />
        <Praise t={t} a={yum} x0={1450} y0={790} x={HUNG[4].x} y={HUNG[4].y + 40} r={-9} s={40}>YUMMY</Praise>
        <Jug t={t} x={mix(jx, 1306, dr)} y={mix(990 - hop(t, ask, wat - 0.1, 22, 0.16), 852, dr)} a={46 * dr} flip={t > ask} k={0.8} fill={kf(t, [[wat, 0.9], [LE(6) + 0.2, 0.55]])} lx={1} />
        {dr > 0.9 && <path d="M1437 812q8 6 6 16" stroke="#7ccbee" strokeWidth={10} fill="none" strokeLinecap="round" />}
      </Dining>
      <Inset t={t} a={den - 0.45} b={look + 0.05} x={860} y={246} r={196} id="ins6" bg="#d3eef6">
        <g strokeLinejoin="round" strokeLinecap="round" transform="translate(-10 -10) scale(.72)">
          <path d="M-120 -90Q-130 -200 -30 -180Q0 -168 30 -180Q130 -200 120 -90Q110 0 84 90Q70 170 40 90Q20 20 0 20Q-20 20 -40 90Q-70 170 -84 90Q-110 0 -120 -90Z" fill="#fff" stroke={SEA} strokeWidth={9} transform={`rotate(${sn(t, 0.7) * 3})`} />
          <path d="M-60 -70q14 -16 28 0M32 -70q14 -16 28 0M-26 -22Q0 -42 26 -22" stroke={INK} strokeWidth={8} fill="none" />
          <g transform="translate(74 -132) rotate(38)">
            <rect x={-62} y={-20} width={124} height={40} rx={20} fill="#f3c89a" stroke={INK} strokeWidth={6} />
            <rect x={-20} y={-20} width={40} height={40} fill="#fbe3c6" stroke={INK} strokeWidth={5} />
          </g>
          <g transform={`translate(${190 + sn(t, 0.9) * 8} 60) rotate(-32)`}>
            <path d="M0 40V240" stroke={SEA} strokeWidth={18} />
            <circle r={50} fill="url(#gSilver)" stroke={SEA} strokeWidth={9} />
            <path d="M-24 -10L6 -30M-24 14L22 -18" stroke="#fff" strokeWidth={8} />
          </g>
        </g>
      </Inset>
      <Bubble t={t} a={den - 0.05} b={look + 0.05} x={860} y={462} s={44} tail={[0, 60]}>THAT HURT.</Bubble>
    </g>
  );
};

/* 7 Last comes Rhea. It is terrible. Lovely, says her mouth. Rhea is quite surprised at her mouth. */
const S7: S = ({t}) => {
  const last = wd(7, 'Last'),
    rh = wd(7, 'Rhea'),
    ter = wd(7, 'terrible') - 0.3,
    lov = wd(7, 'Lovely'),
    ret = lov - 0.3,
    sur = wd(7, 'surprised'),
    tug = sur + 0.35;
  const dine = () => {
    const v = t < ter ? fly(t, [[last - 0.3, 960, 640, 1.06], [rh, 1360, 700, 1.5], [ter, 1410, 740, 1.95]]) : fly(t, [[ret, 1410, 700, 1.7], [LE(7) + 0.6, 1410, 690, 1.82]]),
      out = pr(t, lov - 0.05, lov + 0.4, eo),
      up7 = pr(t, lov + 0.2, lov + 0.85),
      pull = t > tug ? 1 - pr(t, tug, tug + 0.25) + pr(t, tug + 0.9, tug + 1.2, back) : 1,
      bx = mix(1610, 1490, up7) + (1 - pull) * 14,
      by = mix(716, 556, up7) + (1 - pull) * 26;
    return (
      <Dining
        t={t}
        v={v}
        clock={55}
        behind={
          <Folk
            t={t}
            all={{mood: 'polite', lx: t < last ? 0 : 1, ly: 0}}
            chef={{mood: 'worry', lx: 1}}
            rhea={
              t < ter
                ? {id: 'taste', mood: t > rh + 0.45 ? 'salty' : 'happy', lx: t > rh + 0.45 ? 0 : -0.8, ly: t > rh + 0.45 ? 1 : 0, children: <Spoon x={145} y={166} a={kf(t, [[rh, -60], [rh + 0.3, 6]])} k={0.8} soup={t < rh + 0.4} />}
                : {id: 'doubt', mood: t < lov + 0.1 ? 'strain' : 'shock', lx: t < sur ? -0.9 : -0.2, ly: t < sur ? -0.4 : 1, talk: [[lov, lov + 0.45]]}
            }
          />
        }
      >
        <Settings t={t} g={[0.35, 0.3, 0.25, 0.3, 0.3, 0.5]} />
        <Pudding t={t} x={1826} y={998} k={0.74} />
        <Jug t={t} x={1085} y={990} k={0.8} fill={0.5} lx={1} />
        <Hung t={t} n={5} z={v.z} />
        {t > lov - 0.05 && (
          <g transform={`translate(${mix(1680, bx, out) - 62 * out * (1 - up7)} ${by}) rotate(${mix(0, -6, up7) + (t > tug && t < tug + 0.9 ? Math.sin(t * 40) * 3 : 0)}) scale(${0.12 + 0.88 * out} 1)`}>
            <Praise t={t} a={-9} x={0} y={0} s={40}>LOVELY</Praise>
          </g>
        )}
      </Dining>
    );
  };
  return (
    <g>
      <Paint />
      <Shot t={t} b={ter}>{dine}</Shot>
      <Shot t={t} a={ter} b={ret}>
        {() => (
          <Place id="soupsea" v={fly(t, [[ter, 960, 590, 1.5], [ret, 960, 540, 1.04]])} d={1}>
            <Shimmer t={t} y0={520} y1={1060} c="#ffe0c2" o={0.8} />
            <Boat t={t} x={960} y={760} k={0.62}>
              <Who t={t} id="doubt" x={0} y={24} k={0.5} mood="salty" ly={0.6} />
            </Boat>
          </Place>
        )}
      </Shot>
      <Shot t={t} a={ret}>{dine}</Shot>
    </g>
  );
};

/** a house rule on glass: it hangs in the air and nobody mentions it */
const Rule: React.FC<{t: number; a: number; x: number; y: number; s?: number; icon?: 'elbow' | 'phone' | 'napkin'; children: string}> = ({t, a, x, y, s = 40, icon, children}) => {
  if (t < a) return null;
  const w = children.length * s * 0.7 + s * (icon ? 3.6 : 1.8),
    h = s * 2.1;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.6, x / 500) * 5}) scale(${popIn(t, a, 0.45)})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${-w / 2 + 30} ${-h / 2}V-400M${w / 2 - 30} ${-h / 2}V-400`} stroke="#8fb9cf" strokeWidth={3} opacity={0.7} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="#eafaff" opacity={0.86} />
      <path d={`M${-w / 2 + 20} ${h / 2 - 12}L${-w / 2 + 20 + h * 0.7} ${-h / 2 + 12}M${-w / 2 + 50} ${h / 2 - 12}L${-w / 2 + 50 + h * 0.7} ${-h / 2 + 12}`} stroke="#fff" strokeWidth={12} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="none" stroke="#5fa3c4" strokeWidth={s > 60 ? 10 : 5} />
      {icon && (
        <g transform={`translate(${-w / 2 + s * 1.3} 0) scale(${s / 40})`} stroke={NAVY} strokeWidth={5} fill="none">
          {icon === 'phone' && <path d="M-14 -26H14V26H-14ZM-3 18H3" fill="#fff" />}
          {icon === 'napkin' && <path d="M-26 -20L0 -12L26 -20L18 22L0 14L-18 22Z" fill="#fff" />}
          {icon === 'elbow' && <path d="M-22 -24L-14 16Q-10 24 0 20L26 4" strokeWidth={13} />}
          {icon !== 'napkin' && <path d="M-28 26L28 -26" stroke={CORAL} strokeWidth={7} />}
        </g>
      )}
      <Txt x={icon ? s * 0.85 : 0} y={s * 0.36} s={s} c={NAVY}>
        {children}
      </Txt>
    </g>
  );
};

/* 8 What happened? Every group has norms: unspoken rules about how we behave here. At this table, we are nice about the food. Nobody ever wrote it down. */
const S8: S = ({t}) => {
  const f = L(8) + 0.6,
    tf = Math.min(t, f),
    nor = wd(8, 'norms') - 0.08,
    uns = wd(8, 'unspoken'),
    nice = wd(8, 'nice') - 0.1,
    nob = wd(8, 'Nobody') - 0.12,
    v = fly(t, [[L(8) - 0.4, 1300, 640, 1.25], [f + 0.3, 1200, 620, 1.12], [nice, 900, 590, 1.06], [nob, 860, 590, 1.1]]);
  return (
    <g>
      <Paint />
      <Shot t={t} b={nob}>
        {() => (
          <g>
            <Dining
              t={tf}
              v={v}
              behind={<Folk t={tf} all={{mood: 'polite', lx: 0.8}} chef={{mood: 'worry', lx: 1}} rhea={t < f && {id: 'doubt', mood: 'shock'}} />}
            >
              <Settings t={tf} g={[0.35, 0.3, 0.25, 0.3, 0.3, 0.5]} />
              <Pudding t={tf} x={1826} y={998} k={0.74} />
              <Jug t={t} x={1085} y={990} k={0.8} fill={0.5} lx={0.8} />
            </Dining>
            <rect width={1920} height={1080} fill="#e3f4fb" opacity={0.42 * pr(t, f, f + 0.3)} />
            <g>
              <Rule t={t} a={uns + 0.15} x={350} y={390} icon="elbow">NO ELBOWS</Rule>
              <Rule t={t} a={wd(8, 'rules')} x={860} y={404} icon="napkin">NAPKIN ON LAP</Rule>
              <Rule t={t} a={wd(8, 'behave')} x={1380} y={390} icon="phone">NO PHONES</Rule>
              <Rule t={t} a={nice} x={860} y={196} s={92}>BE NICE</Rule>
            </g>
            <Who t={t} id="think" flip x={kf(t, [[f, 1566], [nor - 0.2, 1520]])} y={kf(t, [[f, 880], [f + 0.35, 1090]])} k={t < f ? 0 : kf(t, [[f, 0.62], [f + 0.35, 0.98]])} mood={t < nor ? 'worry' : 'think'} lx={-0.9} ly={-0.4} a={sn(t, 1.4) * 0.8} />
            <Term t={t} a={nor} b={nice + 0.1} x={860} y={190} s={96} note="unspoken rules">NORMS</Term>
          </g>
        )}
      </Shot>
      <Shot t={t} a={nob}>
        {() => (
          <g>
            <Place id="dining_blur" v={fly(t, [[nob, 960, 760, 1.4], [LE(8) + 0.6, 960, 770, 1.55]])} d={1} />
            <path d="M0 560H1920V1080H0Z" fill="#f6f2ea" />
            <path d="M0 560H1920" stroke="#cfc6b8" strokeWidth={5} />
            <ellipse cx={960} cy={880} rx={560} ry={40} fill="#b9b2a6" opacity={0.5} />
            <Notebook t={t} x={960} y={600} k={mix(1.55, 1.7, pr(t, nob, LE(8) + 0.6))} turn={kf(t, [[wd(8, 'ever'), 0], [wd(8, 'ever') + 0.45, 0.999], [wd(8, 'wrote'), 1], [wd(8, 'wrote') + 0.45, 1.999], [wd(8, 'down') + 0.1, 2]])} spider={t > wd(8, 'wrote') + 0.1} />
            <Jug t={t} x={1690} y={900} k={1.6} fill={0.5} lx={-1} ly={0.3} />
          </g>
        )}
      </Shot>
    </g>
  );
};

/** a napkin at the neck */
const Bib: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) =>
  t < a ? null : (
    <g transform={`translate(${x} ${y - (1 - pr(t, a, a + 0.3, eo)) * 130}) scale(${popIn(t, a, 0.3)}) rotate(${sn(t, 1.1) * 1.5})`} strokeLinejoin="round">
      <path d="M-58 -26Q0 -2 58 -26L46 84L0 104L-46 84Z" fill="#fff" stroke={INK} strokeWidth={5} />
      <path d="M-44 66L0 84L44 66" stroke={CORAL} strokeWidth={8} fill="none" />
    </g>
  );

/* 9 Nobody gave Rhea an order. That would be obedience. Nobody asked her to agree. That would be compliance. She just matched the group. That is conformity. */
const S9: S = ({t}) => {
  const ord = wd(9, 'order'),
    ob = wd(9, 'obedience') - 0.1,
    b = wd(9, 'Nobody', 2) - 0.2,
    ask = wd(9, 'asked'),
    com = wd(9, 'compliance') - 0.1,
    c = wd(9, 'She') - 0.2,
    mat = wd(9, 'matched'),
    con = wd(9, 'conformity') - 0.1;
  return (
    <g>
      <Paint />
      <Shot t={t} b={b}>
        {() => {
          const hat = (i: number) => pr(t, ord + 0.18 + i * 0.1, ord + 0.45 + i * 0.1, back);
          return (
            <g>
              <Place id="kitchen" v={fly(t, [[L(9) - 0.4, 960, 640, 1.12], [ob, 960, 650, 1.2], [b, 960, 650, 1.24]])} d={1}>
                <Steam t={t} x={1140} y={520} k={1.6} />
                <clipPath id="kct">
                  <rect x={-100} y={-100} width={2200} height={984} />
                </clipPath>
                <g clipPath="url(#kct)">
                  <Who t={t} id="grandmother" x={500} y={884} k={0.7} mood="stern" lx={1} talk={[[ord - 0.35, ord + 0.4]]} />
                  {[0, 1, 2].map((i) => (
                    <Helper key={i} t={t} x={1080 + i * 250} y={886} k={1.15} hat={hat(i)} lx={t > ord ? 0 : -0.8} band={[CORAL, '#8b5bd0', '#3f9be0'][i]} seed={i * 0.7} up={t > ord ? 1 + Math.sin(cl((t - ord - i * 0.1) / 0.4) * Math.PI) * 0.1 : 0.97} />
                  ))}
                </g>
              </Place>
              <Bubble t={t} a={ord - 0.35} b={b} x={880} y={250} s={64} tail={[-120, 90]}>HATS ON!</Bubble>
              <Term t={t} a={ob} x={960} y={960} s={76} c="#8b5bd0" note="you follow an order">OBEDIENCE</Term>
            </g>
          );
        }}
      </Shot>
      <Shot t={t} a={b} b={c}>
        {() => {
          const go = pr(t, ask + 0.35, com, eio);
          return (
            <g>
              <Dining t={t} v={fly(t, [[b, 880, 640, 1.4], [c, 850, 650, 1.52]])} clock={55} behind={<Folk t={t} all={{mood: 'calm', lx: -0.5}} chef={{lx: 1}} father={{rest: false, mood: 'happy', lx: -0.9, talk: [[ask - 0.3, ask + 0.5]]}} aunt={{mood: 'happy', lx: 0.8, ly: 0.5}} gran={{x: SEAT.gran + 60, lx: -0.8}} />}>
                <Settings t={t} g={[0.35, 0.3, 0.25, 0.3, 0.3, 0.5]} />
                <g transform={`translate(${mix(560, 850, go)} ${1000 - Math.sin(go * Math.PI) * 26})`} strokeLinejoin="round">
                  {[-40, 0, 40].map((x) => (
                    <path key={x} d={`M${x - 34} -34Q${x - 30} -76 ${x} -76Q${x + 30} -76 ${x + 34} -34Z`} fill="#eeb765" stroke={INK} strokeWidth={4.4} />
                  ))}
                  <path d="M-84 -42H84L66 0H-66Z" fill="#d9994f" stroke={INK} strokeWidth={5} />
                  <path d="M-76 -26H76M-70 -12H70" stroke="#a86d2c" strokeWidth={4} strokeDasharray="14 8" />
                </g>
              </Dining>
              <Bubble t={t} a={ask - 0.3} b={com + 0.05} x={1130} y={150} s={56} tail={[-70, 80]}>BREAD, PLEASE?</Bubble>
              <Term t={t} a={com} x={1010} y={176} s={76} c="#3f9be0" note="you say yes to a request">COMPLIANCE</Term>
            </g>
          );
        }}
      </Shot>
      <Shot t={t} a={c}>
        {() => {
          const at = (i: number) => mat - 0.45 + i * 0.16,
            rh = mat + 0.75;
          return (
            <g>
              <Dining
                t={t}
                v={fly(t, [[c, 760, 640, 1.2], [rh, 1180, 650, 1.2], [LE(9) + 0.6, 1210, 650, 1.24]])}
                clock={55}
                behind={
                  <Folk
                    t={t}
                    all={{mood: 'polite', lx: 0.5}}
                    chef={{lx: 1}}
                    uncle={{
                      children: (
                        <g>
                          <Spoon x={172} y={198} a={-60} k={0.9} />
                          <Bib t={t} a={at(0)} x={292} y={286} />
                        </g>
                      ),
                    }}
                    aunt={{children: <Bib t={t} a={at(1)} x={372} y={330} />}}
                    father={{children: <Bib t={t} a={at(2)} x={262} y={290} />}}
                    gran={{children: <Bib t={t} a={at(3)} x={306} y={330} />}}
                    rohan={{children: <Bib t={t} a={at(4)} x={168} y={316} />}}
                    rhea={{mood: t < rh ? 'worry' : t < rh + 0.8 ? 'shock' : 'worry', lx: t < rh ? -0.9 : 0, ly: t < rh ? 0 : 1, children: <Bib t={t} a={rh} x={202} y={330} />}}
                  />
                }
              >
                <Settings t={t} g={[0.35, 0.3, 0.25, 0.3, 0.3, 0.5]} />
                <Pudding t={t} x={1826} y={998} k={0.74} />
                <Jug t={t} x={1085} y={990} k={0.8} fill={0.5} lx={0.8} napkin={pr(t, con + 0.35, con + 0.7, back)} />
              </Dining>
              <Term t={t} a={con} x={860} y={250} s={84} c={CORAL} note="no order, no request">CONFORMITY</Term>
            </g>
          );
        }}
      </Shot>
    </g>
  );
};

/* 10 Often, it is sensible. If everybody runs out of the lake, you run too, and ask about the crocodile later. */
const S10: S = ({t}) => {
  const run = wd(10, 'runs'),
    you = wd(10, 'you'),
    croc = wd(10, 'crocodile'),
    show = croc - 0.95,
    up = pr(t, show, show + 0.7, back),
    path = (a: number, x0: number, x1: number, y1: number) => {
      const p = pr(t, a, a + 1.5, (q) => q);
      return {x: mix(x0, x1, p), y: mix(1080, y1, eo(cl(p * 1.6))) - (p > 0 && p < 1 ? hop(t, a, a + 1.5, 20, 0.2) : 0), p};
    },
    who = [
      ['plan', 1060, 1440, 912, 0.4, run - 0.35],
      ['aunt', 900, 1165, 912, 0.37, run - 0.12],
      ['rohan', 760, 1285, 930, 0.32, run + 0.12],
      ['father', 640, 985, 912, 0.39, run + 0.3],
    ] as const,
    me = path(you - 0.1, 540, 800, 925);
  return (
    <g>
      <Paint />
      <Place id="front" v={fly(t, [[L(10) - 0.4, 560, 740, 1.3], [run, 760, 720, 1.25], [you + 0.6, 920, 710, 1.22], [show, 840, 710, 1.24], [LE(10) + 0.6, 790, 710, 1.32]])} d={1}>
        <Shimmer t={t} y0={1010} y1={1075} o={0.7} />
        {[...who.map((w) => [w[0], w[1], w[4], w[5]] as const), ['speak', 540, 0.38, you - 0.1] as const].map(([id, x, k, a], i) =>
          t < a ? (
            <g key={id}>
              <clipPath id={'lk' + i}>
                <rect x={x - 220} y={600} width={440} height={430 + sn(t, 2.2, i * 0.3) * 5} />
              </clipPath>
              <g clipPath={`url(#lk${i})`}>
                <Who t={t} id={id} x={x} y={1052 + sn(t, 2.6, i * 0.3) * 9 + (id === 'rohan' ? 16 : 0)} k={k} mood={t > run - 0.6 ? 'shock' : 'happy'} flip={id === 'speak'} rest={id === 'father'} lx={t > run - 0.6 ? -1 : 0} />
              </g>
              <ellipse cx={x} cy={1032} rx={96 + sn(t, 1.7, i * 0.2) * 8} ry={11} fill="none" stroke="#e8f8ff" strokeWidth={5} opacity={0.85} />
            </g>
          ) : null,
        )}
        <Chip t={t} a={wd(10, 'sensible') - 0.1} b={run + 0.1} x={760} y={560} s={58} c="#2f9e6b">SENSIBLE</Chip>
        {who.map(([id, x0, x1, y1, k, a]) => {
          const q = path(a, x0, x1, y1);
          return <Who key={id} t={t} id={id} x={q.x} y={q.y} k={k} stand rest={id === 'father'} mood={q.p < 1 ? 'shock' : 'worry'} lx={q.p < 1 ? 0.6 : -0.9} a={q.p > 0 && q.p < 1 ? sn(t, 0.4) * 5 : 0} o={cl(q.p * 12)} />;
        })}
        <Who t={t} id="speak" flip x={me.x} y={me.y} k={0.38} stand mood={me.p < 1 ? 'shock' : 'worry'} lx={me.p < 1 ? 0.6 : -0.9} a={me.p > 0 && me.p < 1 ? sn(t, 0.4) * 5 : 0} o={cl(me.p * 12)} />
        {[...who.map((w) => [w[1], w[5]]), [540, you - 0.1]].map(([x, a], i) => (
          <Splash key={i} t={t} a={a} x={x} y={1040} k={0.5} c="#d9f3ff" edge="#8cc4dd" />
        ))}
        {t > show && (
          <g>
            <clipPath id="crw">
              <rect x={0} y={0} width={1920} height={mix(1010, 1080, up)} />
            </clipPath>
            <g clipPath="url(#crw)">
              <Croc t={t} x={470} y={mix(1330, 962, up)} k={0.86} rub={t < croc + 0.55 ? 1 : 0} folded={t > croc + 0.75 ? 1 : 0} />
            </g>
            <Splash t={t} a={show} x={470} y={1030} k={0.8} c="#d9f3ff" edge="#8cc4dd" />
          </g>
        )}
      </Place>
    </g>
  );
};

const PX = [330, 540, 750, 960, 1170, 1380, 1590]; // seven places at Asch's table
const SCARF = ['#8fb6d6', '#a7c98a', '#d7a0c0', '#c9b27a', '#9aa7d8', '#d9a07a'];
const TB = 938; // the back edge of that table
/** the lecture room; wooden students sit behind its table */
const Lecture: React.FC<{t: number; v: ReturnType<typeof fly>; children?: React.ReactNode; behind?: React.ReactNode}> = ({v, children, behind}) => (
  <Place id="lecture" v={v} d={1}>
    {children}
    <clipPath id="lect">
      <rect x={-100} y={-200} width={2200} height={TB + 200} />
    </clipPath>
    <g clipPath="url(#lect)">{behind}</g>
  </Place>
);

/* 11 But what if the group is plainly wrong? In the nineteen fifties, Solomon Asch asked students which line matched this one. Alone, people were almost never wrong. */
const S11: S = ({t}) => {
  const nin = wd(11, 'nineteen') - 0.1,
    wro = wd(11, 'wrong') - 0.1,
    as = wd(11, 'Solomon') - 0.1,
    whi = wd(11, 'which') - 0.35,
    mat = wd(11, 'matched'),
    al = wd(11, 'Alone') - 0.1,
    nev = wd(11, 'never');
  const v = fly(t, [[L(11) - 0.4, 640, 640, 1.35], [nin, 820, 560, 1.12], [whi, 900, 540, 1.4], [al - 0.1, 900, 540, 1.44], [al + 0.8, 960, 474, 1.08], [LE(11) + 0.6, 960, 466, 1.12]]);
  return (
    <g>
      <Paint />
      <Lecture
        t={t}
        v={v}
        behind={
          <g>
            <Who t={t} id="think" x={440} y={TB} k={0.62} mood="think" lx={0.9} ly={t > whi ? -0.4 : 0} />
            {t > al - 0.2 && (
              <Peg t={t} x={960} y={TB + 8 + 240 * (1 - pr(t, al - 0.2, al + 0.2, back))} k={0.8} scarf={GOLDY} mood={t > nev ? 'joy' : 'calm'} ly={-0.6} lx={0.5} point={t > nev + 0.2 ? 0 : pr(t, al + 0.3, al + 0.6, back)} dir={[132, -262]} hop={t > nev ? Math.abs(Math.sin(t * 9)) * 12 : 0} />
            )}
          </g>
        }
      >
        {t < nin &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const x = 790 + (i % 3) * 172,
              y = 408 + Math.floor(i / 3) * 150,
              w = pr(t, wro + i * 0.05, wro + 0.25 + i * 0.05);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${popIn(t, L(11) + 0.35 + i * 0.12) * (1 - pr(t, nin - 0.25, nin))})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
                <circle r={54} fill={w > 0.5 ? '#ffd9cf' : '#d9f1dd'} stroke={w > 0.5 ? CORAL : '#2f9e6b'} strokeWidth={7} />
                <path d={w > 0.5 ? 'M-20 -20L20 20M20 -20L-20 20' : 'M-24 2L-6 20L26 -18'} stroke={w > 0.5 ? CORAL : '#2f9e6b'} strokeWidth={12} />
              </g>
            );
          })}
        <Cards t={t} a={whi} good={pr(t, mat, mat + 0.3)} />
        <Lamps t={t} a={al + 0.35} x={675} y={96} d={30} bad={on(t, nev - 0.15, nev + 0.1) || on(t, nev + 0.25, nev + 0.4) ? 1 : 0} glow={pr(t, al + 1, al + 1.5)} />
      </Lecture>
      <Term t={t} a={as} b={whi + 0.1} x={1044} y={450} s={64} c="#3f9be0" note="1950s">SOLOMON ASCH</Term>
      <Chip t={t} a={nin} b={as + 0.1} x={1120} y={420} s={92} c={NAVY}>1950s</Chip>
      <Chip t={t} a={al + 0.7} x={1530} y={150} s={42} c="#1f5c8f">100 ANSWERS</Chip>
    </g>
  );
};

/* 12 Then he put one student in a group that was in on the secret. Out loud, they all gave the same wrong answer. Now more than one answer in three went wrong too. */
const S12: S = ({t}) => {
  const grp = wd(12, 'group') - 0.3,
    sec = wd(12, 'secret'),
    out = wd(12, 'Out') - 0.1,
    wr = wd(12, 'wrong'),
    now = wd(12, 'Now') - 0.15,
    three = wd(12, 'three'),
    say = (i: number) => mix(out + 0.1, wr, i / 5),
    bad = Math.round(37 * pr(t, now + 0.5, three + 0.1, (q) => q));
  const v = fly(t, [[L(12) - 0.4, 1420, 660, 1.45], [grp + 0.2, 960, 600, 1.12], [out, 900, 620, 1.16], [wr, 1020, 620, 1.16], [now + 0.3, 960, 474, 1.12], [LE(12) + 0.6, 960, 468, 1.15]]);
  return (
    <g>
      <Paint />
      <Lecture
        t={t}
        v={v}
        behind={
          <g>
            {PX.slice(0, 6).map((x, i) => {
              const a = say(i),
                go = pr(t, a, a + 0.25, back);
              return (
                <Peg key={i} t={t} seed={i * 0.4} x={x - (1 - pr(t, grp + i * 0.07, grp + 0.5 + i * 0.07, eo)) * 1500} y={TB + 8} k={0.78} scarf={SCARF[i]} wink={on(t, sec - 0.1, sec + 0.45)} mood={on(t, sec - 0.1, sec + 0.5) ? 'sly' : 'calm'} lx={t > out ? cl((lineX0 - x) / 400, -1, 1) : 0.9} ly={t > out ? -0.7 : 0} point={go} dir={[x < lineX0 ? 118 : -118, -250]} />
              );
            })}
            <Peg t={t} x={PX[6]} y={TB + 8} k={0.78} scarf={GOLDY} mood={t < out ? 'calm' : t < now ? 'shock' : 'worry'} lx={t < out ? -0.8 : -1} ly={t > out && Math.sin(t * 5) > 0 ? -0.6 : 0.1} seed={0.9} />
          </g>
        }
      >
        <Cards t={t} a={L(12) - 4} good={on(t, out + 0.4, now) ? Math.abs(Math.sin(t * 6)) : 0} bad={pr(t, out, out + 0.3) * (1 - pr(t, now, now + 0.2))} />
        {PX.slice(0, 6).map((x, i) => (
          <Bubble key={i} t={t} a={say(i)} b={now} x={x - 60} y={700 - (i === 2 || i === 3 ? 0 : 0)} s={40} tail={[24, 34]}>1</Bubble>
        ))}
        <Lamps t={t} a={now - 0.1} x={675} y={96} d={30} bad={bad} />
      </Lecture>
      <Chip t={t} a={three - 0.1} x={330} y={170} s={56} c={CORAL}>37 WRONG</Chip>
      <Chip t={t} a={three + 0.35} x={330} y={272} s={34} c={NAVY}>out of 100 answers</Chip>
    </g>
  );
};
const lineX0 = 990;

/* 13 Still, most answers were right, and about one student in four never gave in. A group pulls. It does not always win. */
const S13: S = ({t}) => {
  const most = wd(13, 'most'),
    b = wd(13, 'about') - 0.2,
    four = wd(13, 'four'),
    c = wd(13, 'group') - 0.3,
    pul = wd(13, 'pulls'),
    win = wd(13, 'win');
  return (
    <g>
      <Paint />
      <Shot t={t} b={b}>
        {() => (
          <g>
            <Lecture t={t} v={fly(t, [[L(13) - 0.4, 960, 468, 1.15], [most + 0.2, 960, 460, 1.2], [b, 960, 456, 1.22]])} behind={PX.map((x, i) => <Peg key={x} t={t} seed={i * 0.4} x={x} y={TB + 8} k={0.78} scarf={SCARF[i] || GOLDY} ly={-1} />)}>
              <Cards t={t} a={L(12) - 4} />
              <Lamps t={t} a={L(12)} x={675} y={96} d={30} bad={37} glow={pr(t, most - 0.1, most + 0.4)} />
            </Lecture>
            <Chip t={t} a={most} x={330} y={560} s={64} c="#1f6fb2">63 RIGHT</Chip>
            <Chip t={t} a={most + 0.3} x={330} y={664} s={34} c={NAVY}>out of 100 answers</Chip>
          </g>
        )}
      </Shot>
      <Shot t={t} a={b} b={c}>
        {() => (
          <g>
            <Lecture
              t={t}
              v={fly(t, [[b, 960, 700, 1.3], [c, 1020, 710, 1.42]])}
              behind={[0, 1, 2, 3].map((i) => (
                <Peg key={i} t={t} seed={i * 0.5} x={600 + i * 240} y={TB + 8 + 300 * (1 - pr(t, b + i * 0.12, b + 0.4 + i * 0.12, eo))} k={1.02} scarf={i === 3 ? GOLDY : SCARF[i]} fold={i === 3 && t > four - 0.3} mood={i === 3 && t > four - 0.3 ? 'stern' : 'calm'} lx={i === 3 ? 0 : 0.9} ly={i === 3 ? 0 : -0.2} a={i < 3 ? pr(t, four, four + 0.5) * -9 : 0} />
              ))}
            />
            <Chip t={t} a={wd(13, 'one') - 0.1} x={910} y={150} s={58} c={NAVY}>1 STUDENT IN 4</Chip>
          </g>
        )}
      </Shot>
      <Shot t={t} a={c}>
        {() => {
          const pull = t < pul ? 0 : t < win ? pr(t, pul, pul + 0.4) * 60 + sn(t, 0.35) * 8 : 60 - pr(t, win - 0.1, win + 0.35, back) * 90,
            y = 858;
          return (
            <Lecture
              t={t}
              v={fly(t, [[c, 960, 700, 1.12], [win, 1040, 720, 1.24], [LE(13) + 0.6, 1100, 720, 1.3]])}
              behind={
                <g>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <Peg key={i} t={t} seed={i * 0.4} x={250 + i * 145 - pull} y={TB + 8} k={0.78} scarf={SCARF[i]} mood={t > win ? 'shock' : 'strain'} lx={1} a={t < pul ? 0 : t < win ? -14 + sn(t, 0.35, i * 0.1) * 2 : 5} point={1} dir={[78, -112]} />
                  ))}
                  <Peg t={t} x={1560 - pull} y={TB + 8} k={0.9} scarf={GOLDY} mood={t > win ? 'happy' : 'stern'} lx={-1} a={t < pul ? 0 : t < win ? 12 : 3} point={1} dir={[-120, -106]} seed={0.8} />
                  <g strokeLinejoin="round" strokeLinecap="round" fill="none">
                    <path d={`M${312 - pull} ${y}Q${900 - pull} ${y + (t < pul ? 70 : 0)} ${1462 - pull} ${y}`} stroke={INK} strokeWidth={32} />
                    <path d={`M${312 - pull} ${y}Q${900 - pull} ${y + (t < pul ? 70 : 0)} ${1462 - pull} ${y}`} stroke={GOLDY} strokeWidth={22} />
                    <path d={`M${1146 - pull} ${y - 34}h28l-14 30z`} fill={CORAL} stroke={INK} strokeWidth={4} />
                  </g>
                </g>
              }
            >
              <Cards t={t} a={L(12) - 4} />
              <path d="M1160 740V930" stroke={CORAL} strokeWidth={7} strokeDasharray="16 12" />
            </Lecture>
          );
        }}
      </Shot>
    </g>
  );
};

/* 14 At the hotel, it is winning. If we all love it, says Father, why stop at one bowl? Aunt wants it painted on the boat. Uncle has ordered a balloon. */
const S14: S = ({t}) => {
  const win = wd(14, 'winning'),
    b = wd(14, 'If') - 0.2,
    bowl = wd(14, 'bowl'),
    aunt = wd(14, 'Aunt') - 0.25,
    pai = wd(14, 'painted'),
    unc = wd(14, 'Uncle') - 0.2,
    bal = wd(14, 'balloon'),
    sky = bal - 0.35;
  const front = () => {
    const v = t < aunt ? fly(t, [[b, 820, 650, 1.45], [bowl, 860, 620, 1.12], [aunt, 860, 620, 1.1]]) : t < unc ? fly(t, [[aunt, 1310, 690, 1.36], [unc, 1360, 720, 1.46]]) : fly(t, [[unc, 900, 620, 1.55], [sky, 900, 600, 1.45]]),
      pc = pr(t, pai - 0.25, wd(14, 'boat') + 0.2);
    const spots = [[640, 990], [780, 1000], [930, 1004], [1080, 1000], [560, 918], [880, 960], [1010, 962], [430, 930], [300, 975], [180, 1015], [330, 1040], [60, 1050], [1170, 958], [740, 950]];
    return (
      <Place id="front" v={v} d={1}>
        <Shimmer t={t} y0={1010} y1={1075} o={0.7} />
        {pc > 0 && (
          <g transform="translate(1590 1000) rotate(-1)">
            <clipPath id="btp">
              <rect x={-220} y={-60} width={440 * pc} height={130} />
            </clipPath>
            <g clipPath="url(#btp)">
              <Bowl t={t} x={-120} y={26} k={0.62} steam={false} />
              <Txt x={36} y={18} s={40} c={CORAL}>LOVELY</Txt>
            </g>
          </g>
        )}
        {t < unc && <Praise t={t} a={wd(14, 'love')} x0={780} y0={560} x={t < aunt ? 1050 : 920} y={t < aunt ? 620 : 560} s={54} r={-3}>LOVELY</Praise>}
        {t < aunt && (
          <g>
            <Who t={t} id="father" x={760} y={924} k={0.42} stand mood="happy" lx={0.4} talk={[[b + 0.25, bowl + 0.4]]} />
            {spots.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y}) scale(${popIn(t, b + 0.9 + i * 0.21, 0.3)})`}>
                <Bowl t={t} x={0} y={0} k={0.7} />
              </g>
            ))}
          </g>
        )}
        {on(t, aunt, unc) && (
          <Who t={t} id="aunt" x={1240} y={926} k={0.42} stand flip mood="happy" lx={0.9} ly={0.6}>
            <g transform={`translate(74 262) rotate(${-150 + sn(t, 0.5) * 14})`} strokeLinejoin="round">
              <path d="M-8 -60H8L6 70H-6Z" fill="#d9a25e" stroke={INK} strokeWidth={5} />
              <path d="M-16 70H16L10 128Q0 144 -10 128Z" fill={CORAL} stroke={INK} strokeWidth={5} />
            </g>
          </Who>
        )}
        {t >= unc && (
          <Who t={t} id="plan" x={900} y={926} k={0.46} stand mood="joy" talk={[[unc + 0.1, sky]]}>
            <g transform="translate(70 226) rotate(24)" strokeLinejoin="round">
              <path d="M-70 -14Q0 -46 70 -14L66 20H34L30 2Q0 -10 -30 2L-34 20H-66Z" fill={CORAL} stroke={INK} strokeWidth={6} />
            </g>
          </Who>
        )}
      </Place>
    );
  };
  return (
    <g>
      <Paint />
      <Shot t={t} b={b}>
        {() => {
          const k = pr(t, win - 0.2, win + 0.2),
            hum = Math.sin(t * 46) * 7 * k,
            bl = Math.floor(t * 6) % 2 === 0;
          return (
            <Place id="press" v={{...fly(t, [[L(14) - 0.4, 860, 560, 1.12], [b, 700, 640, 1.34]]), r: 0}} d={1}>
              <Clock x={960} y={420} r={92} min={56} />
              <g transform={`translate(${600 + hum} ${762 + Math.abs(hum)}) rotate(${hum * 0.4})`}>
                <rect x={-92} y={-100} width={184} height={112} rx={8} fill="#fffdf6" stroke={INK} strokeWidth={5} />
                <Txt x={0} y={-54} s={30} c={NAVY}>MENU</Txt>
                <Txt x={0} y={-14} s={26} c={CORAL}>SOUP: ?</Txt>
              </g>
              {bl && k > 0 && <Glow x={330} y={352} r={190} c="#ff8a6a" o={0.8} />}
              <path d="M286 372V340A44 44 0 0 1 374 340V372Z" fill={bl ? '#ff7a5c' : '#ffd0c2'} stroke={INK} strokeWidth={6} />
              <rect x={272} y={370} width={116} height={20} rx={6} fill="url(#gGold)" stroke={INK} strokeWidth={5} />
              <Bubble t={t} a={win - 0.1} x={760} y={600} s={70 + (bl ? 6 : 0)} c={GOLDY} tail={[-90, 70]}>YES?!</Bubble>
            </Place>
          );
        }}
      </Shot>
      <Shot t={t} a={b} b={sky}>{front}</Shot>
      <Shot t={t} a={sky}>
        {() => (
          <Place id="sky" v={fly(t, [[sky, 800, 760, 1.3], [LE(14) + 0.6, 900, 580, 1.06]])} d={1}>
            <Balloon t={t} x={860} y={mix(1150, 520, pr(t, sky, LE(14) + 0.5, eo))} k={1.35} />
          </Place>
        )}
      </Shot>
    </g>
  );
};

const CLOUD: Record<RoomId, [number, number, 1 | -1]> = {uncle: [452, 92, -1], aunt: [1130, 92, -1], father: [1770, 92, -1], gran: [452, 640, -1], rohan: [1110, 690, -1], rhea: [1770, 650, -1]};
const HX: Record<RoomId, number> = {uncle: 270, aunt: 930, father: 1600, gran: 270, rohan: 940, rhea: 1600};
/** all six rooms with their owners */
const House: React.FC<{t: number; v: ReturnType<typeof fly>; mood: (r: RoomId, i: number) => Mood; doubt?: (i: number) => number; lx?: number; shift?: Partial<Record<RoomId, number>>; ids?: Partial<Record<RoomId, 'speak' | 'think' | 'doubt'>>; lit?: number; children?: React.ReactNode; back?: React.ReactNode}> = ({t, v, mood, doubt = () => 0, lx = 0, shift = {}, ids = {}, lit = 0, children, back: bk}) => (
  <Place id="house" v={v} d={1}>
    {lit > 0 && <Pic id="house_lit" x={-96} y={-54} w={2112} op={lit} />}
    {bk}
    {HOUSE.map((r, i) => (
      <g key={r}>
        <Who t={t} id={ids[r] || LODGER[r]} x={HX[r] + (shift[r] || 0)} y={ROOM[r].y} k={ROOM[r].k} stand rest mood={mood(r, i)} lx={lx} />
        <Doubt t={t} x={CLOUD[r][0]} y={CLOUD[r][1]} k={0.86} p={doubt(i)} dots={CLOUD[r][2]} />
      </g>
    ))}
    {children}
  </Place>
);

/* 15 This is groupthink. A close group, a cohesive one, can want to agree so much that it stops checking. Six people hate the soup, and each one thinks: only me. */
const S15: S = ({t}) => {
  const gt = wd(15, 'groupthink') - 0.1,
    clo = wd(15, 'close') - 0.2,
    coh = wd(15, 'cohesive') - 0.1,
    chk = wd(15, 'checking'),
    six = wd(15, 'Six') - 0.1,
    hate = wd(15, 'hate'),
    onl = wd(15, 'only') - 0.05,
    v = fly(t, [[L(15) - 0.4, 960, 540, 1.3], [gt + 0.4, 960, 540, 1.03], [coh, 960, 540, 1.03], [chk - 1, 1060, 330, 1.5], [six - 0.1, 1080, 330, 1.55], [six + 0.6, 960, 540, 1.03], [LE(15) + 0.6, 960, 540, 1.06]]),
    band = pr(t, coh, coh + 0.8),
    out = pr(t, chk - 0.35, chk + 0.7, eio);
  const wave = (y: number) => 'M' + [...Array(101)].map((_, i) => `${-40 + i * 20} ${y + Math.sin(i * 0.32 + t * 1.6) * 13}`).join('L');
  return (
    <g>
      <Paint />
      <House t={t} v={v} mood={() => (t < hate - 0.1 ? 'polite' : 'worry')} doubt={(i) => popIn(t, hate + i * 0.07)} lx={t > onl ? 0.9 : 0}>
        <clipPath id="insp">
          <rect x={622} y={0} width={632} height={520} />
        </clipPath>
        {on(t, chk - 1.7, six + 0.2) && (
          <g clipPath="url(#insp)">
            <Peg t={t} x={mix(1135, 1330, out)} y={516} k={0.55 * popIn(t, chk - 1.7)} scarf="#2f9e6b" mood={t > chk - 0.4 ? 'worry' : 'calm'} lx={t > chk - 0.4 ? 1 : -1} hop={hop(t, chk - 0.35, chk + 0.7, 14, 0.25)} hold={
              <g transform="translate(8 -30) rotate(8)">
                <rect x={-34} y={-46} width={68} height={88} rx={6} fill="#d9a25e" stroke={INK} strokeWidth={5} />
                <rect x={-26} y={-34} width={52} height={68} fill="#fff" stroke={INK} strokeWidth={3} />
                <path d="M-16 -18L-10 -10L2 -26M-16 6L-10 14L2 -2M8 -16H18M8 8H18" stroke="#2f9e6b" strokeWidth={5} fill="none" />
              </g>
            } />
          </g>
        )}
        {band > 0 && t < six + 0.2 && (
          <g fill="none" strokeLinejoin="round" opacity={1 - pr(t, six - 0.2, six + 0.2)}>
            {[330, 850].map((y) => (
              <g key={y}>
                <path d={wave(y)} stroke={INK} strokeWidth={36} pathLength={1} strokeDasharray={`${band} 2`} />
                <path d={wave(y)} stroke={GOLDY} strokeWidth={26} pathLength={1} strokeDasharray={`${band} 2`} />
              </g>
            ))}
          </g>
        )}
        {t > onl &&
          HOUSE.map((r, i) => (
            <Chip key={r} t={t} a={onl + i * 0.05} x={CLOUD[r][0] - (i % 3 === 2 ? 44 : 20)} y={CLOUD[r][1] + 148} s={29} c={NAVY}>ONLY ME?</Chip>
          ))}
        {[[572, 300, -1], [1262, 320, -1], [1350, 330, 1], [572, 820, -1], [1262, 850, -1], [1350, 830, 1]].map(([x, y, d], i) => (
          <Knock key={i} t={t} a={onl + 0.45} x={x} y={y} d={d as 1 | -1} />
        ))}
      </House>
      <Term t={t} a={gt} b={clo + 0.1} x={960} y={556} s={104} note="agreeing without checking">GROUPTHINK</Term>
      <Chip t={t} a={coh + 0.1} b={chk - 1.1} x={960} y={556} s={60} c="#b8740f">COHESIVE</Chip>
      <Chip t={t} a={chk - 0.2} b={six} x={1290} y={930} s={52} c="#2f9e6b">NO MORE CHECKS</Chip>
    </g>
  );
};

/* 16 Two minutes to noon. Then Rhea notices the water jug. Filled four times, and empty again. People can be polite. Jugs cannot. */
const S16: S = ({t}) => {
  const b = wd(16, 'Then') - 0.15,
    fil = wd(16, 'Filled'),
    tim = wd(16, 'times'),
    emp = wd(16, 'empty'),
    c = wd(16, 'People') - 0.15,
    j = wd(16, 'Jugs') - 0.12;
  return (
    <g>
      <Paint />
      <Shot t={t} b={b}>
        {() => (
          <Place id="press" v={fly(t, [[L(16) - 0.4, 960, 480, 1.3], [b, 960, 430, 1.75]])} d={1}>
            <Clock x={960} y={420} r={150} min={58 + (t - L(16)) * 0.15} />
            <Chip t={t} a={wd(16, 'noon') - 0.1} x={960} y={222} s={50} c={CORAL}>2 MINUTES</Chip>
          </Place>
        )}
      </Shot>
      <Shot t={t} a={b} b={c}>
        {() => {
          const lean = pr(t, wd(16, 'Rhea') - 0.1, wd(16, 'notices') + 0.2, eio);
          return (
            <g>
              <Place id="dining_blur" v={fly(t, [[b, 960, 700, 1.4], [c, 960, 730, 1.62]])} d={1} />
              <Who t={t} id="think" flip x={mix(1720, 1390, lean)} y={1010} k={1.22} mood={t > emp ? 'shock' : 'think'} lx={-1} ly={t > emp ? 0.5 : 0.1} a={-4 * lean} />
              <path d="M0 880H1920V1080H0Z" fill="#f6f2ea" />
              <path d="M0 880H1920" stroke="#cfc6b8" strokeWidth={5} />
              <Bowl t={t} x={300} y={1030} k={2.1} lw={0.6} />
              <Jug t={t} x={800} y={1000} k={mix(3.6, 4.1, pr(t, b, c))} fill={0.02 * (1 - pr(t, emp, emp + 0.2))} lw={0.55} rings={kf(t, [[fil - 0.05, 0], [tim + 0.15, 4]], (q) => q)} lx={t > emp ? 0.9 : 0} drip={cl((t - emp + 0.1) / 0.6)} />
              <Chip t={t} a={tim - 0.15} x={330} y={250} s={64} c="#2f8fc4">4 TIMES</Chip>
            </g>
          );
        }}
      </Shot>
      <Shot t={t} a={c} b={j}>
        {() => {
          const v = fly(t, [[c, 960, 600, 1.12], [j, 960, 580, 1.06]]);
          return (
            <Dining t={t} v={v} clock={58} balloon={<Balloon t={t} x={1055} y={430} k={0.34} />} behind={<Folk t={t} all={{mood: 'polite'}} chef={{lx: 1}} rhea={{id: 'think', flip: true, mood: 'think', lx: -0.9, ly: 0.7}} />}>
              <Settings t={t} g={[0, 0, 0, 0, 0, 0.05]} steam={false} />
              <Pudding t={t} x={1826} y={998} k={0.74} />
              <Hung t={t} n={6} />
              <Jug t={t} x={1085} y={990} k={0.8} fill={0} rings={4} />
            </Dining>
          );
        }}
      </Shot>
      <Shot t={t} a={j}>
        {() => (
          <g>
            <Place id="dining_blur" v={fly(t, [[j, 1000, 700, 1.5], [LE(16) + 0.6, 1000, 720, 1.7]])} d={1} />
            <path d="M0 900H1920V1080H0Z" fill="#f6f2ea" />
            <path d="M0 900H1920" stroke="#cfc6b8" strokeWidth={5} />
            <Jug t={t} x={960} y={1010} k={mix(4.4, 4.9, pr(t, j, LE(16) + 0.6))} fill={0} rings={4} lw={0.5} brow={0.6 * pr(t, wd(16, 'cannot') - 0.05, wd(16, 'cannot') + 0.25, back)} />
          </g>
        )}
      </Shot>
    </g>
  );
};

/* 17 But can one voice change a table? Asch also gave some students one partner who told the truth. They followed the wrong group only a quarter as often. */
const S17: S = ({t}) => {
  const b = wd(17, 'Asch') - 0.2,
    par = wd(17, 'partner') - 0.25,
    tru = wd(17, 'truth') - 0.15,
    c = wd(17, 'They') - 0.15,
    fol = wd(17, 'followed'),
    q = wd(17, 'quarter') - 0.1;
  const come = pr(t, par, par + 0.5, back);
  return (
    <g>
      <Paint />
      <Shot t={t} b={b}>
        {() => {
          const v = fly(t, [[L(17) - 0.4, 960, 600, 1.06], [b, 1290, 660, 1.36]]);
          return (
            <Dining t={t} v={v} clock={58} balloon={<Balloon t={t} x={1055} y={430} k={0.34} />} behind={<Folk t={t} all={{mood: 'polite', lx: 0.2}} chef={{lx: 1}} rhea={{id: 'think', flip: true, mood: 'think', lx: -0.9, ly: t > wd(17, 'voice') ? -0.5 : 0.4}} />}>
              <Settings t={t} g={[0, 0, 0, 0, 0, 0.05]} steam={false} />
              <Pudding t={t} x={1826} y={998} k={0.74} />
              <Hung t={t} n={6} />
              <Jug t={t} x={1085} y={990} k={0.8} fill={0} rings={4} lx={0.9} />
              <Bubble t={t} a={wd(17, 'voice') - 0.1} x={1560} y={560} s={70} tail={[60, 80]}>?</Bubble>
            </Dining>
          );
        }}
      </Shot>
      <Shot t={t} a={b} b={c}>
        {() => (
          <Lecture
            t={t}
            v={fly(t, [[b, 960, 620, 1.14], [par, 1240, 650, 1.32], [c, 1240, 650, 1.42]])}
            behind={
              <g>
                {PX.slice(0, 5).map((x, i) => (
                  <Peg key={i} t={t} seed={i * 0.4} x={x} y={TB + 8} k={0.78} scarf={SCARF[i]} mood={t > tru + 0.2 ? 'worry' : 'calm'} lx={t > par ? 1 : 0} ly={t > par ? 0 : -0.7} point={t > tru + 0.4 ? 1 - pr(t, tru + 0.4, tru + 0.8) : 1} dir={[x < lineX0 ? 118 : -118, -250]} />
                ))}
                <Peg t={t} x={mix(2060, PX[5], come)} y={TB + 8} k={0.78} scarf="#2f9e6b" mood={t > tru ? 'happy' : 'calm'} lx={t > tru ? -0.8 : 0.9} ly={t > tru ? -0.7 : 0} point={pr(t, tru, tru + 0.3, back)} dir={[-150, -250]} hop={hop(t, par, par + 0.5, 20, 0.25)} />
                <Peg t={t} x={PX[6]} y={TB + 8} k={0.78} scarf={GOLDY} mood={t < par + 0.3 ? 'worry' : t < tru + 0.3 ? 'calm' : 'joy'} lx={t < par + 0.2 ? -0.6 : -0.9} ly={t > tru + 0.3 ? -0.5 : 0} point={pr(t, tru + 0.5, tru + 0.8, back)} dir={[-140, -255]} seed={0.9} />
              </g>
            }
          >
            <Cards t={t} a={L(12) - 4} good={pr(t, tru, tru + 0.3)} />
            <Bubble t={t} a={tru} x={PX[5] + 80} y={690} s={44} c="#c9ecfb" tail={[-24, 34]}>2</Bubble>
            <Bubble t={t} a={tru + 0.5} x={PX[6] + 80} y={690} s={44} c="#c9ecfb" tail={[-24, 34]}>2</Bubble>
            {PX.slice(0, 5).map((x, i) => (
              <Bubble key={i} t={t} a={-9} b={tru + 0.5} x={x - 60} y={700} s={40} tail={[24, 34]}>1</Bubble>
            ))}
          </Lecture>
        )}
      </Shot>
      <Shot t={t} a={c}>
        {() => (
          <Lecture
            t={t}
            v={fly(t, [[c, 960, 570, 1.16], [LE(17) + 0.6, 960, 560, 1.27]])}
            behind={
              <g>
                <Peg t={t} x={1370} y={TB + 8} k={0.84} scarf="#2f9e6b" mood="happy" lx={0.9} point={pr(t, q + 0.4, q + 0.7)} dir={[96, -96 + sn(t, 0.4) * 10]} />
                <Peg t={t} x={1540} y={TB + 8} k={0.84} scarf={GOLDY} mood="joy" lx={-0.9} point={pr(t, q + 0.4, q + 0.7)} dir={[-96, -96 + sn(t, 0.4) * 10]} seed={0.9} />
              </g>
            }
          >
            <path d="M720 600H1186" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={760} y={544 - i * 56} width={130} height={50} rx={8} fill={CORAL} stroke="#8e2c1e" strokeWidth={4} opacity={pr(t, c + 0.1 + i * 0.1, c + 0.3 + i * 0.1)} />
            ))}
            {[0, 1, 2, 3].map((i) => {
              const go = i ? pr(t, q - 0.1 + (3 - i) * 0.08, q + 0.3 + (3 - i) * 0.08, ei) : 0;
              return <rect key={i} x={1010 + go * 60} y={544 - i * 56 + go * 90} width={130} height={50} rx={8} fill={CORAL} stroke="#8e2c1e" strokeWidth={4} opacity={pr(t, fol + i * 0.08, fol + 0.2 + i * 0.08) * (1 - go)} />;
            })}
            {t > q && <path d="M1010 544V376H1140V544" fill="none" stroke="#c58a7c" strokeWidth={4} strokeDasharray="12 9" opacity={pr(t, q + 0.2, q + 0.5)} />}
            <Txt x={825} y={646} s={32} c={NAVY} o={pr(t, c + 0.2, c + 0.5)}>NO PARTNER</Txt>
            <Txt x={1075} y={646} s={32} c={NAVY} o={pr(t, fol, fol + 0.3)}>1 PARTNER</Txt>
            <Chip t={t} a={q + 0.1} x={960} y={232} s={50} c={CORAL}>a quarter as often</Chip>
          </Lecture>
        )}
      </Shot>
    </g>
  );
};

/** a small window in the wall between two rooms, and the light that falls through it */
const Hatch: React.FC<{t: number; a: number; x: number; y: number; h?: number; horiz?: boolean}> = ({t, a, x, y, h = 130, horiz}) => {
  const p = pr(t, a, a + 0.45, back);
  return t < a ? null : (
    <g transform={`translate(${x} ${y}) rotate(${horiz ? 90 : 0})`} strokeLinejoin="round">
      <Glow x={0} y={0} r={240 * p} c="#fff0b0" o={0.9} />
      <rect x={-34} y={(-h / 2) * p} width={68} height={h * p} rx={6} fill="#fff6cf" stroke={INK} strokeWidth={6} />
      <path d={`M-34 ${(-h / 2) * p}l${-46 * p} -14v${h * p + 4}l${46 * p} 10zM34 ${(-h / 2) * p}l${46 * p} -14v${h * p + 4}l${-46 * p} 10z`} fill="#fff" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/* 18 So Rhea does not have to win. She only has to go first, so that nobody else is alone. Thank you for cooking, she tells the chef. I find it too salty. Is it just me? */
const S18: S = ({t}) => {
  const fir = wd(18, 'first') - 0.1,
    alo = wd(18, 'alone'),
    b = wd(18, 'Thank') - 0.25,
    tel = wd(18, 'tells') - 0.1,
    find = wd(18, 'find') - 0.3,
    sal = wd(18, 'salty'),
    c = wd(18, 'just') - 0.12;
  const talk: [number, number][] = [[wd(18, 'Thank'), wd(18, 'cooking') + 0.4], [find + 0.2, sal + 0.45], [wd(18, 'Is', 1), LE(18) - 0.05]];
  const dine = (v: ReturnType<typeof fly>, tt: number, face: Mood) => {
    const g = pr(t, sal - 0.15, sal + 0.2, ei);
    return (
      <Dining
        t={tt}
        v={v}
        clock={59}
        balloon={<Balloon t={tt} x={1055} y={430} k={0.34} />}
        behind={
          <Folk
            t={tt}
            all={{mood: face, lx: 1}}
            chef={{mood: t > tel ? 'shock' : 'worry', lx: 1}}
            rhea={{id: 'speak', y: TY - 34 * pr(t, b, b + 0.35, back), mood: t > c + 0.6 ? 'worry' : 'calm', lx: -0.9, talk}}
          />
        }
      >
        <Settings t={tt} g={[0, 0, 0, 0, 0, 0.05]} steam={false} />
        <Pudding t={tt} x={1826} y={998} k={0.74} wob={t > c ? 0 : 0.4} />
        <Hung t={tt} n={6} z={v.z} />
        <Jug t={t} x={1085} y={990} k={0.8} fill={0} rings={4} lx={0.9} />
        {t > sal - 0.15 && t < c + 0.2 && (
          <g>
            <rect x={1562 - 9} y={mix(780, 984, g) - 9} width={18} height={18} fill="#fff" stroke="#5f8aa5" strokeWidth={3} transform={`rotate(${g * 260 + 20} 1562 ${mix(780, 984, g)})`} />
            {g >= 1 && <ellipse cx={1562} cy={992} rx={20 + 90 * pr(t, sal + 0.2, sal + 0.6)} ry={5 + 16 * pr(t, sal + 0.2, sal + 0.6)} fill="none" stroke="#8fb2c8" strokeWidth={4} opacity={1 - pr(t, sal + 0.2, sal + 0.6)} />}
          </g>
        )}
      </Dining>
    );
  };
  return (
    <g>
      <Paint />
      <Shot t={t} b={b}>
        {() => (
          <House t={t} v={fly(t, [[L(18) - 0.4, 960, 540, 1.03], [fir - 0.7, 960, 540, 1.05], [fir + 0.2, 1330, 780, 1.55], [b, 1290, 780, 1.6]])} ids={{rhea: 'speak'}} shift={{rhea: -30, rohan: 40}} mood={(r) => (r === 'rhea' ? (t > alo ? 'happy' : 'calm') : r === 'rohan' && t > alo - 0.4 ? 'joy' : 'worry')} doubt={(i) => (i === 4 ? 1 - pr(t, alo - 0.2, alo + 0.1) : i === 5 ? 1 - pr(t, fir - 0.4, fir) : 1)} lx={0.9}>
            <Hatch t={t} a={fir} x={1320} y={800} />
          </House>
        )}
      </Shot>
      <Shot t={t} a={b} b={tel}>{() => dine(fly(t, [[b, 1390, 700, 1.55], [tel, 1410, 700, 1.7]]), t, 'polite')}</Shot>
      <Shot t={t} a={tel} b={find}>{() => dine(fly(t, [[tel, 480, 700, 1.7], [find, 470, 690, 1.85]]), t, 'shock')}</Shot>
      <Shot t={t} a={find} b={c}>{() => dine(fly(t, [[find, 1410, 740, 1.8], [c, 1410, 750, 1.95]]), t, 'shock')}</Shot>
      <Shot t={t} a={c}>{() => dine(fly(t, [[c, 960, 560, 1.05], [LE(18) + 1.2, 960, 560, 1.02]], 0.3), c, 'shock')}</Shot>
    </g>
  );
};

/* 19 That is dissent. Nobody breathes. Then Aunt says, a little salty, perhaps. Father says the sea would be jealous. Rohan says it is the worst soup in the world, and feels much better. */
const S19: S = ({t}) => {
  const dis = wd(19, 'dissent') - 0.1,
    bre = wd(19, 'breathes'),
    au = wd(19, 'Then') - 0.15,
    lit = wd(19, 'little'),
    fa = wd(19, 'Father') - 0.2,
    sea = wd(19, 'jealous') - 0.35,
    ro = wd(19, 'Rohan') - 0.12,
    wor = wd(19, 'worst'),
    ho = wd(19, 'feels') - 0.2,
    bet = wd(19, 'better');
  const tt = t < au ? L(19) : t; // nobody breathes: the whole picture holds its breath
  const v =
    t < au
      ? fly(t, [[L(19) - 0.4, 1100, 560, 1.1], [dis, 1230, 580, 1.2], [au, 1260, 590, 1.26]], 0.5)
      : t < fa
        ? fly(t, [[au, 700, 700, 1.7], [fa, 720, 690, 1.85]])
        : t < ro
          ? fly(t, [[fa, 960, 690, 1.7], [ro, 970, 690, 1.8]])
          : fly(t, [[ro, 1400, 700, 1.65], [wor, 1390, 660, 1.45], [ho, 1390, 650, 1.42]]);
  const dine = () => (
    <Dining
      t={tt}
      v={v}
      clock={59}
      balloon={<Balloon t={tt} x={1055} y={430} k={0.34} still={t < au} />}
      behind={
        <Folk
          t={tt}
          all={{mood: t < au ? 'shock' : 'calm', lx: 1}}
          chef={{mood: t < ro ? 'shock' : 'calm', lx: 1}}
          uncle={{mood: t < lit ? 'shock' : 'calm', lx: t < fa ? 0.8 : 1}}
          aunt={{mood: t < au ? 'shock' : t < lit ? 'worry' : 'happy', lx: t < lit ? 0.6 : 0.2, talk: [[lit - 0.25, wd(19, 'perhaps') + 0.4]]}}
          father={{mood: t < lit ? 'shock' : 'happy', lx: t < fa ? -0.9 : 0.4, talk: [[wd(19, 'sea') - 0.2, wd(19, 'jealous') + 0.4]]}}
          gran={{mood: t < lit ? 'shock' : 'happy', lx: t < ro ? -0.8 : 0.9, talk: []}}
          rohan={{rest: t < ro, mood: t < au ? 'shock' : 'joy', lx: t < ro ? -0.9 : 0, y: TY - (t > wor ? hop(t, wor, ho, 26, 0.36) : 0), talk: [[ro + 0.6, wd(19, 'world') + 0.4]]}}
          rhea={{id: 'speak', y: TY - 34 * (1 - pr(t, lit, lit + 0.4)), mood: t < lit ? 'worry' : 'happy', lx: t < ro ? -0.9 : -0.8}}
        />
      }
    >
      <Settings t={tt} g={[0, 0, 0, 0, 0, 0.05]} />
      <Pudding t={tt} x={1826} y={998} k={0.74} wob={t < au ? 0 : 0.5} />
      {HUNG.map((h, i) => (
        <g key={i} opacity={cl((1.5 - v.z) / 0.08)}>
          <Praise t={tt} a={-9} x={h.x} y={h.y} r={h.r + (i === 5 ? 22 * pr(t, dis, dis + 0.5, back) : 0)} loose={i === 5 ? pr(t, bre + 0.2, au + 0.3, ei) : t > ro ? pr(t, wor - 0.4 + i * 0.12, wor + 0.7 + i * 0.12, ei) : 0}>
            {h.w}
          </Praise>
        </g>
      ))}
      <Jug t={t} x={1085} y={990} k={0.8} fill={0} rings={4} lx={t < fa ? -0.9 : 0.9} />
      {t > wor - 0.1 && t < ho && (
        <g>
          {[...Array(26)].map((_, i) => {
            const p = 0.22 + ((t * 1.3 + rnd(i)) % 1) * 0.78,
              g = -0.95 + (rnd(i * 3) - 0.5) * 1.1;
            return <rect key={i} x={1444 + Math.cos(g - 0.5) * 420 * p} y={800 + Math.sin(g - 0.5) * 420 * p + 180 * p * p} width={13} height={13} fill="#fff" stroke="#6f9ab3" strokeWidth={2.4} opacity={1 - p} transform={`rotate(${p * 300} ${1444 + Math.cos(g - 0.5) * 420 * p} ${800 + Math.sin(g - 0.5) * 420 * p})`} />;
          })}
        </g>
      )}
    </Dining>
  );
  return (
    <g>
      <Paint />
      <Shot t={t} b={sea}>{dine}</Shot>
      <Shot t={t} a={sea} b={ro}>
        {() => (
          <Place id="soupsea" v={fly(t, [[sea, 960, 580, 1.2], [ro, 960, 600, 1.34]])} d={1}>
            <Shimmer t={t} y0={520} y1={1060} c="#ffe0c2" o={0.8} />
            <g transform={`translate(960 ${780 + (1 - popIn(t, sea - 0.1, 0.35)) * 300 + sn(t, 1.2) * 6})`} strokeLinejoin="round" strokeLinecap="round">
              <path d="M-430 200Q-400 -60 -250 -40Q-200 -230 -20 -210Q190 -230 240 -40Q400 -50 430 200Z" fill="url(#gSoup)" stroke="#b8402a" strokeWidth={8} />
              <path d="M-250 -40Q-200 -230 -20 -210Q190 -230 240 -40" stroke="#ffe3cc" strokeWidth={16} fill="none" />
              {[-70, 70].map((d) => (
                <g key={d}>
                  <ellipse cx={d} cy={-70} rx={34} ry={38} fill="#fff" stroke="#7e2419" strokeWidth={6} />
                  <circle cx={d + 15} cy={-62} r={16} fill="#5a1d14" />
                </g>
              ))}
              <path d="M-122 -96L-34 -128M122 -128L34 -100" stroke="#7e2419" strokeWidth={13} />
              <path d="M-44 10Q0 -22 44 10" stroke="#7e2419" strokeWidth={10} fill="none" />
              <path d="M-300 70Q-120 170 90 90M300 70Q120 180 -90 110" stroke="#b8402a" strokeWidth={62} fill="none" />
              <path d="M-300 70Q-120 170 90 90M300 70Q120 180 -90 110" stroke="#f6805f" strokeWidth={46} fill="none" />
            </g>
          </Place>
        )}
      </Shot>
      <Shot t={t} a={ro} b={ho}>{dine}</Shot>
      <Shot t={t} a={ho}>
        {() => (
          <House t={t} v={fly(t, [[ho, 960, 540, 1.06], [LE(19) + 0.6, 960, 540, 1.02]])} ids={{rhea: 'speak'}} lit={pr(t, ho + 0.1, bet + 0.3)} mood={(r) => (r === 'rohan' ? 'joy' : 'happy')} doubt={(i) => 1 - pr(t, ho + 0.1 + (5 - i) * 0.08, ho + 0.4 + (5 - i) * 0.08)} lx={0}>
            <Hatch t={t} a={-9} x={1320} y={800} />
            <Hatch t={t} a={ho + 0.15} x={600} y={800} />
            <Hatch t={t} a={ho + 0.3} x={600} y={330} />
            <Hatch t={t} a={ho + 0.45} x={1320} y={330} />
          </House>
        )}
      </Shot>
      <Term t={t} a={dis} b={au} x={800} y={150} s={96} note="one honest voice">DISSENT</Term>
    </g>
  );
};

/* 20 The chef sits down and laughs. I came out to say sorry, he says. Three of us had salted it. But you all said lovely, so I blamed my tongue. */
const S20: S = ({t}) => {
  const sit = wd(20, 'sits'),
    lau = wd(20, 'laughs'),
    b = wd(20, 'came') - 0.35,
    c = wd(20, 'Three') - 0.15,
    d = wd(20, 'But') - 0.15,
    bla = wd(20, 'blamed'),
    ton = wd(20, 'tongue');
  return (
    <g>
      <Paint />
      <Shot t={t} b={b}>
        {() => (
          <Dining
            t={t}
            v={fly(t, [[L(20) - 0.4, 640, 660, 1.25], [lau, 500, 690, 1.6], [b, 480, 690, 1.75]])}
            clock={59}
            behind={
              <g>
                <Chair x={176} y={TY + 40} k={1.05} />
                <Folk t={t} all={{mood: t > lau ? 'joy' : 'happy', lx: -0.9}} chef={{id: 'relief', x: 176, y: TY - 190 * (1 - pr(t, sit - 0.1, sit + 0.25, ei)) - (t > lau - 0.1 ? Math.abs(Math.sin(t * 8)) * 7 : 0), a: t > lau - 0.1 ? sn(t, 0.8) * 2 : 0, mood: t > lau - 0.1 ? 'joy' : 'happy', lx: 0.9}} rhea={{id: 'speak', mood: 'joy', lx: -0.9}} />
              </g>
            }
          >
            <Settings t={t} g={[0, 0, 0, 0, 0, 0.05]} />
            <Jug t={t} x={1085} y={990} k={0.8} fill={0} rings={4} lx={-0.9} />
          </Dining>
        )}
      </Shot>
      <Shot t={t} a={b} b={c}>
        {() => {
          const so = wd(20, 'sorry') - 0.1;
          return (
            <g>
              <Dining t={t} v={fly(t, [[b, 500, 640, 1.56], [c, 500, 645, 1.68]])} clock={47} behind={<Folk t={t} all={{mood: 'polite', lx: -0.8}} chef={{mood: 'shock', lx: 1, talk: [[b + 0.25, so]]}} uncle={{mood: 'polite', lx: -0.2, talk: [[so - 0.05, so + 0.5]]}} />}>
                <Settings t={t} g={[0.9, 0.9, 0.9, 0.9, 0.9, 0.9]} />
                <Praise t={t} a={so} x0={420} y0={700} x={184} y={672} r={-3}>LOVELY</Praise>
              </Dining>
              <path d="M0 0H1920V1080H0ZM70 110Q70 60 120 60H1800Q1850 60 1850 110V970Q1850 1020 1800 1020H120Q70 1020 70 970Z" fillRule="evenodd" fill="#fff6dc" />
              <path d="M180 170l-60 -44l60 -44zM244 170l-60 -44l60 -44z" fill={CORAL} stroke="#fff" strokeWidth={6} strokeLinejoin="round" opacity={0.6 + 0.4 * cl(sn(t, 0.7) + 0.5)} />
            </g>
          );
        }}
      </Shot>
      <Shot t={t} a={c} b={d}>
        {() => (
          <Place id="kitchen" v={fly(t, [[c, 1090, 620, 1.12], [d, 1040, 610, 1.24]])} d={1}>
            <Steam t={t} x={1140} y={500} k={1.6} />
            <clipPath id="kc2">
              <rect x={-100} y={-100} width={2200} height={984} />
            </clipPath>
            <g clipPath="url(#kc2)">
              {([[880, 1064, 448, 128, 1], [1400, 1218, 448, 232, -1], [600, 742, 560, 60, 1]] as const).map(([x, sx, sy, ang, m], i) => {
                const a = c + 0.05 + i * 0.36,
                  p = pr(t, a, a + 0.3, back),
                  sh = sy + (p > 0.9 ? sn(t, 0.26, i * 0.4) * 9 : 0),
                  hx = mix(x + m * 150, sx, p),
                  hy = mix(840, sh, p);
                return (
                  <g key={i}>
                    <path d={`M${x - 112} 900V780Q${x - 104} 736 ${x} 730Q${x + 104} 736 ${x + 112} 780V900Z`} fill="#fff" stroke="#4c5a78" strokeWidth={6} />
                    <Helper t={t} x={x} y={786} k={1.12} band={[CORAL, '#8b5bd0', '#3f9be0'][i]} seed={i * 0.7} sly lx={t < a ? sn(t, 0.7, i * 0.3) : m * 0.9} />
                    <path d={`M${x - 109} 772H${x + 109}V900H${x - 109}Z`} fill="#fff" />
                    {[806, 846].map((y) => (
                      <g key={y} fill="#4c5a78">
                        <circle cx={x - 20} cy={y} r={6} />
                        <circle cx={x + 20} cy={y} r={6} />
                      </g>
                    ))}
                    {p > 0.02 && <Shaker t={t} x={hx} y={hy} k={0.95} a={ang} />}
                    <Sleeve x={x + m * 84} y={772} ex={x + m * mix(130, i === 2 ? 128 : 176, p)} ey={mix(850, i === 2 ? 690 : 640, p)} hx={hx} hy={hy} />
                    {p > 0.9 && i < 2 && <Grains t={t} x={sx + m * 42} y0={sy + 46} y1={545} w={36} n={14} r={9} />}
                    {i === 2 &&
                      t > a + 0.25 &&
                      [...Array(14)].map((_, j) => {
                        const q = (t * 1.5 + j / 14) % 1,
                          gx = mix(790, 1140 + (rnd(j) - 0.5) * 80, q),
                          gy = mix(530, 545, q) - Math.sin(Math.PI * q) * (280 + rnd(j * 3) * 40);
                        return t - a - 0.25 > q / 1.5 ? <rect key={j} x={gx - 8} y={gy - 8} width={15} height={15} fill="#fff" stroke="#6f9ab3" strokeWidth={2.6} transform={`rotate(${q * 400} ${gx} ${gy})`} /> : null;
                      })}
                  </g>
                );
              })}
            </g>
          </Place>
        )}
      </Shot>
      <Shot t={t} a={d}>
        {() => {
          const z = kf(t, [[d, 1.0], [bla - 0.2, 0.72]]),
            show = pr(t, bla - 0.35, bla + 0.15, back),
            open = ton - 0.1;
          return (
            <g>
              <Place id="sky" v={fly(t, [[d, 960, 420, 1.2], [LE(20) + 0.6, 960, 420, 1.3]])} d={1} />
              <g transform={`translate(${mix(0, 70, (1 - z) / 0.28)} ${mix(0, 212, (1 - z) / 0.28)}) scale(${z})`}>
                <path d="M-40 4L960 -240L1960 4Z" fill="#d9735a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
                <clipPath id="hs7">
                  <rect width={1920} height={1080} rx={16} />
                </clipPath>
                <g clipPath="url(#hs7)">
                  <House t={t} v={{cx: 960, cy: 540, z: 1.02}} ids={{rhea: 'speak'}} lit={1} mood={() => (t > ton ? 'joy' : t > wd(20, 'lovely') - 0.2 && t < bla ? 'polite' : 'calm')} lx={t > bla - 0.2 ? 0.9 : 0} />
                </g>
                <rect width={1920} height={1080} rx={16} fill="none" stroke={INK} strokeWidth={10} />
              </g>
              {show > 0 && (
                <g transform={`translate(1660 712) scale(${show})`}>
                  <path d="M-216 -258L0 -380L216 -258Z" fill="#d9735a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
                  <clipPath id="r7">
                    <rect x={-196} y={-258} width={392} height={536} />
                  </clipPath>
                  <g clipPath="url(#r7)">
                    <g transform="translate(-700 -330) scale(.62)">
                      <Pic id="kitchen" x={-96} y={-54} w={2112} />
                    </g>
                    <Who t={t} id={t > open + 0.1 ? 'relief' : 'sorry'} x={-34} y={t > open + 0.1 ? 262 : 300} k={0.5} mood={t > open + 0.1 ? 'joy' : 'worry'} lx={t > open ? -0.9 : 0.4} />
                    <Doubt t={t} x={110} y={-176} k={0.72} p={1 - pr(t, open, open + 0.25)} dots={-1} />
                  </g>
                  <rect x={-196} y={-258} width={392} height={536} fill="none" stroke={INK} strokeWidth={9} />
                  <Hatch t={t} a={open} x={-196} y={20} h={150} />
                </g>
              )}
            </g>
          );
        }}
      </Shot>
    </g>
  );
};

/* 21 So the family makes a new rule, and this one they write down. Before we all say yes, somebody must look for a no. */
const S21: S = ({t}) => {
  const wri = wd(21, 'this') - 0.05,
    b = wd(21, 'Before') - 0.2,
    yes = wd(21, 'yes'),
    c = wd(21, 'somebody') - 0.15,
    no = wd(21, 'no');
  return (
    <g>
      <Paint />
      <Shot t={t} b={b}>
        {() => (
          <Place id="kitchen" v={fly(t, [[L(21) - 0.4, 960, 660, 1.1], [wri, 960, 740, 1.4], [b, 980, 750, 1.5]])} d={1}>
            <clipPath id="kc3">
              <rect x={-100} y={-100} width={2200} height={984} />
            </clipPath>
            <g clipPath="url(#kc3)">
              <Who t={t} id="grandmother" x={560} y={884} k={0.62} mood="happy" lx={0.7} ly={0.6} talk={[[L(21), wd(21, 'rule') + 0.4]]} />
              <Who t={t} id="speak" x={1420} y={884} k={0.62} mood="happy" lx={-0.8} ly={0.6} />
              <Who t={t} id="aunt" x={1660} y={884} k={0.62} mood="happy" lx={-0.9} ly={0.5} />
              <Who t={t} id="rohan" x={300} y={884} k={0.54} rest mood="happy" lx={0.8} ly={0.4} />
            </g>
            <ellipse cx={980} cy={1000} rx={330} ry={22} fill="#8a94a6" opacity={0.4} />
            <Notebook t={t} x={980} y={880} k={0.98} turn={1} text="LOOK FOR|A NO" write={pr(t, wri, wri + 0.85, (q) => q)} />
            {(() => {
              const p = pr(t, wri, wri + 0.85, (q) => q);
              return (
                <g transform={`translate(${1010 + 240 * ((p * 2) % 1.001)} ${(p < 0.5 ? 836 : 896) + sn(t, 0.22) * 7}) rotate(28)`} strokeLinejoin="round" opacity={1 - pr(t, wri + 0.85, wri + 1.05)}>
                  <path d="M0 0L-11 -26V-150H11V-26Z" fill={GOLDY} stroke={INK} strokeWidth={5} />
                  <path d="M0 0L-6 -14H6Z" fill={INK} />
                </g>
              );
            })()}
          </Place>
        )}
      </Shot>
      <Shot t={t} a={b} b={c}>
        {() => {
          const out = pr(t, yes - 0.35, yes + 0.15, eo);
          return (
            <Place id="press" v={knock(fly(t, [[b, 860, 600, 1.12], [c, 880, 600, 1.24]]), t, yes - 0.3, 10)} d={1}>
              <Clock x={750} y={330} r={80} min={60} />
              <Chair x={1240} y={914} k={0.92} />
              <Who t={t} id="relief" x={1230} y={916} k={0.45} stand mood="joy" lx={-0.8} />
              <Who t={t} id="speak" x={985} y={930} k={0.46} stand mood="happy" lx={-0.8} ly={0.3} />
              <g transform={`translate(${mix(470, 610, out)} ${mix(650, 720, out)}) scale(${mix(0.5, 1, out)})`}>
                <rect x={-180} y={-100} width={360} height={170} rx={10} fill="#fffdf6" stroke={INK} strokeWidth={6} />
                <Txt x={0} y={-30} s={36} c={NAVY}>TOMATO SOUP</Txt>
                <Txt x={0} y={30} s={38} c="#2f9e6b">LESS SALT</Txt>
              </g>
              <Confetti t={t} a={yes} x={640} y={620} n={26} v={600} />
            </Place>
          );
        }}
      </Shot>
      <Shot t={t} a={c}>
        {() => {
          const air = 1 - pr(t, c + 0.1, LE(21) + 0.8);
          return (
            <g>
              <Place id="sky" v={fly(t, [[c, 960, 540, 1.04], [LE(21) + 0.6, 860, 720, 1.24]])} d={1}>
                <Balloon t={t} x={860} y={mix(330, 600, 1 - air)} k={1.4} air={mix(0.4, 1, air)} />
                <clipPath id="bk">
                  <rect x={-200} y={0} width={400} height={267} />
                </clipPath>
                <g transform={`translate(${860 + sn(t, 5) * 10} ${mix(330, 600, 1 - air) + sn(t, 3.7) * 9}) rotate(${sn(t, 6) * 2.5 + (1 - air) * 14}) scale(1.4)`}>
                  <g clipPath="url(#bk)">
                    <Who t={t} id="speak" x={16} y={312} k={0.18} mood="happy" lx={-0.6} ly={0.5} talk={[[no - 0.1, no + 0.5]]} />
                  </g>
                </g>
              </Place>
              <Bubble t={t} a={no - 0.12} x={1270} y={790} s={96} tail={[-170, 50]}>NO?</Bubble>
            </g>
          );
        }}
      </Shot>
    </g>
  );
};

/** a parasol somebody carries through the picture */
const Parasol: React.FC<{t: number; x: number; y: number; k?: number; c: string; i: number}> = ({t, x, y, k = 1, c, i}) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 6 + i)) * 12}) rotate(${sn(t, 1.4, i * 0.2) * 4}) scale(${k})`} strokeLinejoin="round">
    <path d="M0 -10V230" stroke="#a8733c" strokeWidth={10} />
    <path d="M-150 0Q-130 -130 0 -140Q130 -130 150 0Q112 -26 75 0Q38 -26 0 0Q-38 -26 -75 0Q-112 -26 -150 0Z" fill={c} stroke={INK} strokeWidth={6} />
    <path d="M0 -140Q-60 -90 -75 0Q-38 -26 0 0Q38 -26 75 0Q60 -90 0 -140Z" fill="#fff" stroke={INK} strokeWidth={5} />
    <circle cy={-146} r={8} fill={INK} />
  </g>
);

/* 22 One o'clock. The new soup goes out, and the mango pudding comes in. Lovely, says Uncle. Everybody looks at the water jug. It is still full. */
const S22: S = ({t}) => {
  const b = wd(22, 'mango') - 0.45,
    pud = wd(22, 'pudding'),
    lov = wd(22, 'Lovely'),
    ev = wd(22, 'Everybody') - 0.1,
    loo = wd(22, 'looks'),
    c = wd(22, 'jug') - 0.05,
    ful = wd(22, 'full'),
    end = LE(22) + 1.1;
  const eye = (x: number) => (t > ev && t < end ? cl((1085 - x) / 200, -1, 1) : 0);
  const party = (v: ReturnType<typeof fly>) => {
    const stop = t > loo + 0.1 && t < end,
      tt = stop ? loo + 0.1 : t,
      m: Mood = stop ? 'calm' : t < pud ? 'happy' : 'joy',
      see = (x: number) => ({lx: eye(x), ly: t > ev && t < end ? 0.7 : 0, mood: m});
    return (
      <Dining
        t={tt}
        v={v}
        clock={120}
        behind={
          <g>
            <Chair x={176} y={TY + 40} k={1.05} />
            <Folk
              t={tt}
              chef={{id: 'relief', x: 176, ...see(0)}}
              uncle={{...see(SEAT.uncle), talk: [[lov, lov + 0.5]], children: <Spoon x={172} y={198} a={on(t, pud + 0.3, lov - 0.1) ? 6 : -56} k={0.95} />}}
              aunt={see(SEAT.aunt)}
              father={see(SEAT.father)}
              gran={see(SEAT.gran)}
              rohan={{...see(SEAT.rohan), rest: !(t > pud && t < ev) && t < end}}
              rhea={{id: 'taste', ...see(SEAT.rhea), children: <Spoon x={145} y={166} a={-50} k={0.8} />}}
            />
          </g>
        }
      >
        {[SEAT.uncle, SEAT.aunt, SEAT.father, SEAT.gran, SEAT.rohan, SEAT.rhea].map((x, i) => (
          <g key={x}>
            <Pudding t={tt + i} x={x - 6} y={990} k={0.42 * popIn(t, pud - 0.1 + i * 0.07)} dome={0} wob={0.7} eaten={t > lov ? 1 : 0} />
            <Glass t={tt} x={x + 74} y={976} fill={0.9} k={0.86} />
          </g>
        ))}
        <Pudding t={tt} x={800} y={1010} k={0.95} dome={1 - pr(t, pud - 0.1, pud + 0.4, back)} wob={1} />
        <Praise t={tt} a={lov} x0={440} y0={690} x={850} y={380} r={-3}>LOVELY</Praise>
        <Jug t={t} x={1085} y={990} k={0.8} fill={1} shut={t > end} />
      </Dining>
    );
  };
  return (
    <g>
      <Paint />
      <Shot t={t} b={b}>
        {() => (
          <g>
            <Place id="front" v={fly(t, [[L(22) - 0.4, 960, 600, 1.05], [b, 940, 660, 1.24]])} d={1}>
              <Shimmer t={t} y0={1010} y1={1075} o={0.7} />
              <Flags t={t} a={-9} x0={430} x1={960} y={392} />
              <Flags t={t} a={-9} x0={960} x1={1490} y={392} />
              <g transform="translate(1590 1000) rotate(-1)">
                <Bowl t={t} x={-120} y={26} k={0.62} steam={false} />
                <Txt x={36} y={18} s={40} c={CORAL}>LOVELY</Txt>
              </g>
              {[0, 1, 2].map((i) => {
                const x = 1170 - i * 270 + (t - L(22)) * 40,
                  y = 906 - Math.abs(Math.sin(t * 7 + i)) * 10;
                return (
                  <g key={i}>
                    <Helper t={t} x={x} y={y} k={0.95} band={[CORAL, '#8b5bd0', '#3f9be0'][i]} seed={i * 0.7} lx={0.8} />
                    <ellipse cx={x + 134} cy={y - 122} rx={70} ry={11} fill="url(#gSilver)" stroke="#4c5a66" strokeWidth={4} />
                    <Bowl t={t} x={x + 134} y={y - 126} k={0.74} />
                    <Sleeve x={x + 72} y={y - 14} ex={x + 128} ey={y - 20} hx={x + 134} hy={y - 100} w={34} />
                  </g>
                );
              })}
              <path d="M470 872H1500L1512 990Q1450 1004 1390 990T1260 992T1130 990T1000 992T870 990T740 992T610 990T458 990Z" fill="#fffdf8" stroke="#c9bfb0" strokeWidth={5} strokeLinejoin="round" />
              <path d="M470 872H1500" stroke="#e8dfd0" strokeWidth={10} />
              {[560, 760, 960, 1160, 1360].map((x, i) => (
                <Bowl key={x} t={t} steam={false} x={x} y={884} k={0.7 * popIn(t, wd(22, 'new') - 0.4 + i * 0.1)} />
              ))}
              <Leopard t={t} x={270} y={926} k={0.6} />
              <Chip t={t} a={L(22) - 0.1} x={960} y={520} s={74} c={NAVY}>1:00</Chip>
            </Place>
            {[0, 1, 2].map((i) => (
              <Parasol key={i} t={t} i={i} x={90 + i * 560 + (t - L(22)) * 90} y={1010 + (i % 2) * 30} c={[CORAL, '#4d9fd6', GOLDY, '#7cc26a', '#b48be0'][i]} />
            ))}
          </g>
        )}
      </Shot>
      <Shot t={t} a={b} b={c}>{() => party(t < ev ? fly(t, [[b, 800, 680, 1.3], [lov, 640, 660, 1.35], [ev, 760, 640, 1.2]]) : fly(t, [[ev, 960, 640, 1.05], [c, 1060, 700, 1.35]]))}</Shot>
      <Shot t={t} a={c} b={end}>
        {() => (
          <g>
            <Place id="dining_blur" v={fly(t, [[c, 1000, 690, 1.45], [end, 1000, 720, 1.62]])} d={1} />
            <Who t={t} id="taste" x={1500} y={950} k={1.12} mood={t > ful ? 'joy' : 'calm'} lx={-1} ly={0.2}>
              <Spoon x={145} y={166} a={t > ful ? 6 : -50} k={0.9} />
            </Who>
            <path d="M0 900H1920V1080H0Z" fill="#f6f2ea" />
            <path d="M0 900H1920" stroke="#cfc6b8" strokeWidth={5} />
            <Pudding t={t} x={300} y={1010} k={1.5} dome={0} wob={0.8} />
            <Jug t={t} x={800} y={1010} k={mix(4, 4.5, pr(t, c, end))} fill={1} lw={0.52} lx={t < ful ? sn(t, 1.4) : 0} shut={t > ful + 0.15} />
          </g>
        )}
      </Shot>
      <Shot t={t} a={end}>{() => party(fly(t, [[end, 960, 620, 1.12], [end + 6, 960, 620, 1.03]]))}</Shot>
      <Recap t={t} a={end + 0.2} rows={['NORMS: the unspoken rules of a group', 'CONFORMITY: matching the group', 'COMPLIANCE: a request. OBEDIENCE: an order', 'GROUPTHINK: agreeing without checking', 'DISSENT: one voice, and nobody is alone']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'zoom'},
  {C: S2, k: 'dis'},
  {C: S3, k: 'cut'},
  {C: S4, k: 'cut'},
  {C: S5, k: 'cut'},
  {C: S6, k: 'cut'},
  {C: S7, k: 'cut'},
  {C: S8, k: 'cut'},
  {C: S9, k: 'zoom'},
  {C: S10, k: 'zoom'},
  {C: S11, k: 'zoom'},
  {C: S12, k: 'cut'},
  {C: S13, k: 'cut'},
  {C: S14, k: 'zoom'},
  {C: S15, k: 'zoom'},
  {C: S16, k: 'zoom'},
  {C: S17, k: 'cut'},
  {C: S18, k: 'zoom'},
  {C: S19, k: 'cut'},
  {C: S20, k: 'zoom'},
  {C: S21, k: 'zoom'},
  {C: S22, k: 'zoom'},
];
