// "Who Emptied the Cash Box?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Poof, Recap, Roll, Sparks, Streaks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {ARM, at, Balance, Beans, Become, Behind, Big, BigShoe, Book, Broom, Card, CashBox, Cat, Coffee, COCOA, Cover, CR, Day, Disc, DR, Heart, hold, hop, hops, INKY, inr, Iou, lin, Lock, Machine, Magnifier, Man, Mini, NAVY, Near, Paint, PAPER, Peek, Piggy, popIn, Print, ROSE, RoseShoe, Rupee, Say, Set, Shop, Shots, ShoeBox, ShoePrint, Sole, Spill, Tables, TAcc, type Blk, type Feel, type T} from './cast';

/* the crowd: 30 coins of ₹10,000 = ₹3,00,000, standing in three rows on the floor of the box */
const spot = (i: number): [number, number, number] => {
  const row = Math.floor(i / 10),
    c = i % 10;
  return [250 + c * 158 + (row === 1 ? 62 : 0) - row * 14, 936 + row * 58, 40 + row * 5];
};
/* prints on a floor, in a flat sheet of ground that is tipped away from us */
const Trail: React.FC<{x0: number; y0: number; x1: number; y1: number; n: number; flat?: number; s0?: number; s1?: number; show?: (i: number) => number; only?: 1 | -1; kind?: 'shoe' | 'coin'; c?: string; gap?: number; glow?: number}> = ({x0, y0, x1, y1, n, flat = 0.45, s0 = 1, s1 = 1, show, only, kind = 'shoe', c, gap = 34, glow = 0}) => {
  const dx = x1 - x0,
    dy = (y1 - y0) / flat,
    len = Math.hypot(dx, dy),
    ang = (Math.atan2(dx, -dy) * 180) / Math.PI;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const side = (i % 2 ? 1 : -1) as 1 | -1;
        if (only && side !== only) return null;
        const p = i / Math.max(1, n - 1),
          s = mix(s0, s1, p),
          o = show ? show(i) : 1,
          X = mix(x0, x1, p) - (dy / len) * side * gap * s,
          Y = mix(y0, y1, p) + (dx / len) * side * gap * s * flat;
        return kind === 'shoe' ? <ShoePrint key={i} x={X} y={Y} s={s} side={side} a={ang} flat={flat} o={o} c={c} glow={glow} /> : <Print key={i} x={X} y={Y} s={s} side={side} a={ang} flat={flat} o={o} c={c} />;
      })}
    </g>
  );
};
/** the scene of the crime: spilled cocoa and her prints, leading to the door */
const Crime: React.FC<{t: number; owner?: boolean; prints?: boolean; glow?: number}> = ({t, owner, prints = true, glow = 0}) => (
  <g>
    <Spill x={560} y={964} s={0.86} />
    <g transform="translate(330 1000) rotate(-74)" stroke={INKY} strokeWidth={6} strokeLinejoin="round">
      <rect x={-62} y={-190} width={124} height={190} rx={14} fill="url(#cRose)" />
      <ellipse cy={-190} rx={62} ry={17} fill="#6d3d22" />
      <rect x={-46} y={-140} width={92} height={84} rx={12} fill="#fff3dc" strokeWidth={5} />
      <Say x={0} y={-98} s={23} c="#7a4528">COCOA</Say>
    </g>
    {prints && <Trail x0={600} y0={992} x1={1330} y1={822} n={11} s0={0.92} s1={0.5} glow={glow} />}
    {owner && <Man t={t} id="sweep" x={1400} y={838} gh={470} mood="calm" lx={0.5} ly={0.4} behind={<Broom t={t} />} />}
  </g>
);

/* 0  On Monday, this cash box held three lakh rupees. Today it holds forty-five thousand ... who left footprints in the cocoa? */
const S0: React.FC<T> = ({t}) => {
  const today = wd(0, 'Today'),
    lock = wd(0, 'The') - 0.1,
    brk = wd(0, 'broken'),
    so = wd(0, 'So') - 0.1,
    stay = [21, 23, 25, 27];
  const box = () => {
    const v = knock(fly(t, [[0, 960, 700, 1.5], [1.3, 960, 560, 1.04], [today - 0.4, 960, 560, 1.1], [today + 0.5, 945, 840, 1.5], [lock, 940, 830, 1.54]]), t, 0.35, 12);
    return (
      <Set t={t} id="boxworld" v={v}>
        <Peek t={t} id="s0w" x={1500} y={682} gh={330} up={pr(t, 1.1, 1.6, back) * (1 - pr(t, today - 0.5, today - 0.2))} />
        {[...Array(30)].map((_, i) => {
          const [x, y, r] = spot(i),
            land = -0.25 + rnd(i * 3) * 0.8,
            fall = t < land ? (land - t) * 1500 : 0,
            left = stay.indexOf(i),
            go = today - 0.55 + rnd(i * 7) * 0.45,
            fl = left < 0 ? pr(t, go, go + 0.5, ei) * 1500 : 0;
          if (fl > 1450) return null;
          const lost = left >= 0 && t > today;
          return <Mini key={i} t={t} x={x} y={y} r={r} seed={i} feel={fall > 5 ? 'glad' : fl > 0 ? 'shock' : lost ? 'worry' : 'glad'} lx={lost ? sn(t, 1.6, left * 0.3) * 1.6 : 0} arms={fall > 0 || fl > 0 ? 1 : lost ? 0 : 0.5 + 0.5 * sn(t, 0.8, rnd(i))} up={fall + fl + (lost ? 0 : hops(t, 0.5 + rnd(i) * 0.15, 38, rnd(i * 5)))} a={lost ? 0 : sn(t, 0.9, rnd(i)) * 7} />;
        })}
        <Mini t={t} x={1500} y={1062} r={30 * popIn(t, today)} seed={9} feel="worry" lx={sn(t, 1.3) * 1.6} />
        {t > today && <g transform={`translate(${mix(1900, 300, pr(t, today, lock + 0.6, lin))} ${1010 - hops(t, 0.32, 60)}) rotate(${-t * 300})`}><path d="M-34 -8L-10 -34L22 -28L36 0L20 30L-14 32Z" fill="#fff" stroke={INKY} strokeWidth={5} /><path d="M-16 -8L10 -14M-12 8L16 4" stroke="#9fb4c6" strokeWidth={5} /></g>}
      </Set>
    );
  };
  const shrug = pr(t, brk - 0.1, brk + 0.2, back) * (1 - pr(t, brk + 0.5, brk + 0.75));
  const counter = () => (
    <Set t={t} id="counter" v={fly(t, [[lock, 1080, 640, 1.25], [so, 980, 690, 1.6]])}>
      <Behind id="s0b">
        <Man t={t} id="guilty" x={1420} y={1210} gh={760} mood="worry" lx={-0.9} ly={0.3} a={-3} />
      </Behind>
      <CashBox t={t} x={960} y={812} s={1.15} face={false} shrug={shrug} />
      <Cat t={t} x={560} y={812} s={0.95} lx={0.9} mood={t > brk ? 'smug' : 'calm'} />
    </Set>
  );
  const pantry = () => (
    <Set t={t} id="pantry" v={fly(t, [[so - 0.2, 640, 930, 1.75], [wd(0, 'footprints'), 860, 880, 1.62], [LE(0) + 0.6, 1240, 700, 1.28]])}>
      <Peek t={t} id="s0p" x={960} y={556} gh={300} />
      <Crime t={t} owner />
      <Cat t={t} x={1090} y={1040} s={0.8} lx={-0.8} mood={t > wd(0, 'cocoa') ? 'shock' : 'calm'} cocoa paw={pr(t, wd(0, 'left'), wd(0, 'left') + 0.3) * (1 - pr(t, wd(0, 'cocoa'), wd(0, 'cocoa') + 0.2))} />
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s0" shots={[{a: 0, C: box}, {a: lock, C: counter, how: 'up'}, {a: so - 0.1, C: pantry, how: 'left'}]} />
      <Day t={t} a={0.05} b={today - 0.5} x={300} y={210} s={1.1}>MONDAY</Day>
      <Day t={t} a={today - 0.05} b={lock} x={300} y={210} s={1.1} r={4}>TODAY</Day>
      <Big t={t} a={wd(0, 'three') - 0.05} b={today - 0.5} x={1010} y={210} s={170} c={ROSE}>₹3,00,000</Big>
      <Big t={t} a={wd(0, 'forty-five')} b={lock} x={1010} y={220} s={150} c="#4a7fb0">₹45,000</Big>
      {t > so && <Big t={t} a={wd(0, 'who')} x={330} y={230} s={140} c={ROSE} r={-5}>WHO?</Big>}
    </g>
  );
};

/* the framed baby photo: the same moustache, the same sweat */
const Baby: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round">
    <path d="M-60 -290L0 -350L60 -290" fill="none" strokeWidth={6} />
    <rect x={-230} y={-290} width={460} height={560} rx={16} fill="url(#cBrass)" />
    <rect x={-190} y={-250} width={380} height={480} fill="#cfe6f6" />
    <path d="M-190 120Q0 70 190 120V230H-190Z" fill="#ffd3e1" strokeWidth={4} />
    <path d="M-120 230Q-126 110 -50 96H50Q126 110 120 230Z" fill="#26395c" />
    <path d="M-34 96L0 150L34 96Z" fill="#fff" strokeWidth={5} />
    <path d="M0 118l-34 -20v40zM0 118l34 -20v40z" fill="url(#cRose)" strokeWidth={5} />
    <ellipse cx={-128} cy={-40} rx={26} ry={32} fill="#d49062" />
    <ellipse cx={128} cy={-40} rx={26} ry={32} fill="#d49062" />
    <path d="M-124 -60C-130 -190 130 -190 124 -60C130 50 70 98 0 98C-70 98 -130 50 -124 -60Z" fill="#d49062" />
    <path d="M-30 -158q6 -60 50 -56q-28 12 -14 58" fill="#15111a" />
    {[-48, 48].map((d) => (
      <g key={d}>
        <ellipse cx={d} cy={-40} rx={24} ry={30} fill="#fff" strokeWidth={5} />
        <circle cx={d + 9} cy={-34} r={13} fill={INKY} stroke="none" />
        <path d={d < 0 ? 'M-78 -78L-28 -96' : 'M78 -78L28 -96'} strokeWidth={12} strokeLinecap="round" />
      </g>
    ))}
    <path d="M0 24C-12 8 -44 8 -74 30C-44 34 -16 36 0 28C16 36 44 34 74 30C44 8 12 8 0 24Z" fill="#15111a" stroke="none" />
    <path d="M-18 62q9 -12 18 0t18 0" strokeWidth={6} fill="none" />
    <path d={`M108 ${-128 + ((t * 40) % 40)}q14 20 0 26q-14 -6 0 -26`} fill="#8fd4ff" strokeWidth={4} />
    <path d="M-150 -220L-60 -220L-170 -60V-200Z" fill="#fff" opacity={0.4} stroke="none" />
  </g>
);
/* 1  The café opens tomorrow, and it is hers. She has a broom, a notebook, and a suspect. The waiter looks guilty ... since birth. */
const S1: React.FC<T> = ({t}) => {
  const broom = wd(1, 'She') - 0.15,
    sus = wd(1, 'suspect') - 0.2,
    wai = wd(1, 'waiter') - 0.1,
    birth = wd(1, 'since') - 0.1,
    hers = wd(1, 'hers');
  const street = () => (
    <Set t={t} id="street" v={fly(t, [[L(1) - 0.4, 960, 480, 1.02], [hers - 0.6, 900, 560, 1.12], [broom, 830, 620, 1.32]])}>
      <Peek t={t} id="s1w" x={1450} y={784} gh={470} up={pr(t, L(1) + 0.5, L(1) + 1, back)} lx={-0.8} />
      <g stroke={INKY} strokeWidth={5} strokeLinejoin="round">
        <path d={`M742 700Q960 ${760 + sn(t, 1.9) * 8} 1178 700V742Q960 ${802 + sn(t, 1.9) * 8} 742 742Z`} fill="url(#cBlue)" />
        <path d="M960 750q-90 -80 -110 -18q16 46 110 18q90 -80 110 -18q-16 46 -110 18z" fill="url(#cBlue)" />
        <path d="M948 756l-40 92l34 -12l16 30l14 -104M972 756l40 92l-34 -12l-16 30" fill="#5fa5f2" />
      </g>
      <Man t={t} id="welcome" flip x={600} y={1016 - hop(t, hers, 70)} gh={640} mood={t > hers - 0.1 ? 'laugh' : 'happy2'} lx={0.6} a={sn(t, 1.6) * 1.6} />
      <Cat t={t} x={1240} y={1010} s={0.9} lx={-0.8} />
      {t > hers && <Heart x={820} y={330 - pr(t, hers, broom + 0.3) * 60} s={2.2 * popIn(t, hers)} />}
    </Set>
  );
  const cafe = () => {
    const x = 700 + pr(t, broom, sus, lin) * 130;
    return (
      <Set t={t} id="cafe" v={fly(t, [[broom, 760, 700, 1.5], [wd(1, 'notebook'), 940, 640, 1.25], [sus, 960, 620, 1.2]])}>
        <Peek t={t} id="s1b" x={1240} y={582} gh={420} lx={-0.7} />
        <Man t={t} id="sweep" x={x} y={1000} gh={740} mood="calm" lx={0.5} ly={0.5} a={sn(t, 0.9) * 1.6} behind={<Broom t={t} />} />
        {[...Array(7)].map((_, i) => {
          const q = (t * 1.1 + i / 7) % 1;
          return <circle key={i} cx={x + 150 + q * 190} cy={985 - Math.sin(q * 3.1) * (30 + 40 * rnd(i))} r={10 + q * 16} fill="#e9d6bd" opacity={0.8 * (1 - q)} />;
        })}
        {t > wd(1, 'notebook') - 0.1 && <Book t={t} x={1230} y={990 - hop(t, wd(1, 'notebook'), 70)} s={0.85 * popIn(t, wd(1, 'notebook') - 0.1)} mood="sly" lx={-0.6} />}
      </Set>
    );
  };
  const point = () => {
    const z = wd(1, 'He') - 0.2;
    return (
      <Set t={t} id="cafe" v={knock(fly(t, [[sus, 880, 600, 1.12], [wai, 960, 600, 1.15], [wai + 0.35, 1420, 440, 1.72], [z, 1410, 445, 1.8], [z + 0.5, 1290, 480, 1.4], [LE(1) + 0.5, 1280, 480, 1.5]]), t, wai + 0.3, 14)}>
        <Man t={t} id="accuse" x={520 + pr(t, sus, sus + 0.4, eo) * 60} y={1004} gh={760} mood="sly" lx={0.9} a={mix(-8, 0, pr(t, sus, sus + 0.4, back))} />
        <Man t={t} id="guilty" x={1420} y={1010} gh={760} mood="worry" lx={sn(t, 1.7) * 0.9} ly={0.2} a={Math.sin(t * 40) * 0.5} />
        {t > birth - 0.2 && <Baby t={t} x={1010} y={mix(-320, 400, pr(t, birth - 0.2, birth + 0.35, back))} s={0.82} a={sn(t - birth, 1.4) * 7 * Math.exp(-(t - birth) * 0.9)} />}
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s1" shots={[{a: 0, C: street}, {a: broom, C: cafe, how: 'iris', x: 960, y: 700}, {a: sus, C: point, how: 'left'}]} />
      <Day t={t} a={wd(1, 'opens')} b={broom} x={1560} y={240} s={1.25} r={5}>TOMORROW</Day>
      {t > wai && <Big t={t} a={wd(1, 'guilty') - 0.05} b={birth - 0.1} x={1090} y={920} s={150} c={ROSE} r={-5}>GUILTY?</Big>}
      {t > birth && <Big t={t} a={wd(1, 'birth') - 0.05} x={420} y={930} s={92} c={ROSE} r={-4}>since birth</Big>}
    </g>
  );
};

/* 2  Worse, one lakh of that money was borrowed from her Nani, who was an accountant for forty years. Nani is at the door. */
const S2: React.FC<T> = ({t}) => {
  const lakh = wd(2, 'one'),
    who = wd(2, 'who') - 0.1,
    door = wd(2, 'Nani', 2) - 0.15,
    ding = wd(2, 'door') - 0.35;
  const box = () => (
    <Set t={t} id="boxworld" v={fly(t, [[L(2) - 0.4, 960, 780, 1.4], [lakh + 0.3, 960, 640, 1.08], [who, 935, 760, 1.2]])}>
      <Peek t={t} id="s2w" x={470} y={682} gh={330} lx={0.8} />
      {[...Array(30)].map((_, i) => {
        const [x, y, r] = spot(i),
          hers = i >= 20,
          a = lakh + (i - 20) * 0.07,
          p = hers ? pr(t, a, a + 0.35, back) : pr(t, lakh, lakh + 0.5) * -1;
        return <Mini key={i} t={t} x={x} y={y + (hers ? p * 14 : p * 6)} r={r * (hers ? 1 + 0.12 * p : 1)} seed={i} glasses={hers && t > a} feel={hers ? 'calm' : t > lakh ? 'worry' : 'calm'} lx={hers ? 0 : 0.6} ly={hers ? 0 : 0.8} up={hers ? hop(t, a, 60) : 0} />;
      })}
    </Set>
  );
  const years = () => {
    const n = Math.round(pr(t, who + 0.3, wd(2, 'years') + 0.1, (x) => x) * 40);
    return (
      <Set t={t} id="ledger" v={fly(t, [[who, 960, 860, 1.6], [who + 0.4, 960, 800, 1.5], [wd(2, 'forty'), 960, 560, 1.12], [door, 960, 480, 1.05]])}>
        <Peek t={t} id="s2l" x={660} y={334} gh={300} lx={0.7} />
        <ellipse cx={960} cy={1026} rx={260} ry={22} fill="#5b3b63" opacity={0.25} />
        {[...Array(Math.max(1, n))].map((_, i) => (
          <g key={i} transform={`translate(${960 + (rnd(i * 3) - 0.5) * 36} ${1022 - i * 12.5})`}>
            <rect x={-200} y={-14} width={400} height={14} rx={4} fill={['#d81e5b', '#4b93d6', '#f3b23a', '#a987d0', '#5fae7c'][i % 5]} stroke={INKY} strokeWidth={3.5} />
            <rect x={186} y={-11} width={15} height={8} fill="#fff6e0" />
          </g>
        ))}
        <Man t={t} id="naniread" x={960} y={1016 - Math.max(1, n) * 12.5} gh={470} mood="happy2" lx={0.3} ly={0.7} shadow={false} front={<Cover x={478} y={385} />} />
      </Set>
    );
  };
  const street = () => (
    <Set t={t} id="street" v={knock(fly(t, [[door, 900, 600, 1.1], [ding + 0.3, 960, 580, 1.2], [LE(2) + 0.6, 960, 570, 1.28]]), t, ding + 0.1, 10)}>
      <Peek t={t} id="s2a" who="gasp" show={470} x={440} y={784} gh={470} mood="shock" lx={0.9} up={pr(t, ding + 0.1, ding + 0.4, back)} />
      <Peek t={t} id="s2b" x={1450} y={784} gh={470} mood="shock" lx={-0.9} show={400} up={pr(t, ding + 0.2, ding + 0.5, back)} />
      <Man t={t} id="naniread" x={mix(520, 760, pr(t, door - 0.1, ding, eo))} y={1010 - (t < ding ? hops(t, 0.28, 14) : 0)} gh={640} mood="happy2" lx={0.7} front={
        <g transform={`translate(300 440) rotate(${sn(t, 1.4) * 7})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
          <path d="M-56 0Q0 -110 56 0" fill="none" strokeWidth={14} />
          <path d="M-56 0Q0 -110 56 0" fill="none" stroke="#a9721f" strokeWidth={6} />
          <path d="M-100 0H100L122 140Q0 162 -122 140Z" fill="url(#cRose)" />
          <rect x={-24} y={-10} width={48} height={34} rx={8} fill="url(#cBrass)" />
        </g>
      } />
      {[0, 1, 2].map((i) => {
        const q = cl((t - ding - i * 0.12) / 0.7);
        return q > 0 && q < 1 ? <circle key={i} cx={1240} cy={620} r={30 + q * 170} fill="none" stroke="#fff" strokeWidth={14 * (1 - q)} /> : null;
      })}
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s2" shots={[{a: 0, C: box}, {a: who, C: years, how: 'up'}, {a: door, C: street, how: 'left'}]} />
      <Big t={t} a={wd(2, 'lakh')} b={who} x={960} y={190} s={150} c={ROSE}>₹1,00,000</Big>
      <Card t={t} a={wd(2, 'borrowed')} b={who} x={960} y={345} s={56}>borrowed from Nani</Card>
      <Big t={t} a={wd(2, 'accountant')} b={door} x={400} y={690} s={76} c={ROSE} r={-3}>accountant</Big>
      <Big t={t} a={wd(2, 'forty')} b={door} x={1530} y={690} s={100} c={ROSE} r={3}>40 YEARS</Big>
      <Big t={t} a={ding} x={1300} y={300} s={130} c={ROSE} r={7}>DING!</Big>
    </g>
  );
};

const ROWS: [string, number, string, string][] = [['Tuesday', 150000, 'half', 'gone'], ['Wednesday', 60000, 'Sixty', 'gone'], ['Wednesday', 40000, 'Forty', 'gone']];
/** the owner's notebook: the right page is full of money going out, the left page is empty */
const Notes: React.FC<{t: number; at: number[]; gone?: number[]}> = ({t, at: when, gone}) => (
  <g>
    <Say x={420} y={500} s={54} c="#8fa3b8">?</Say>
    {ROWS.map(([d, n], i) => {
      const y = 540 + i * 142,
        p = popIn(t, when[i], 0.3),
        g = gone ? popIn(t, gone[i], 0.25) : 0;
      return (
        <g key={i}>
          <rect x={210} y={y - 50} width={620} height={100} rx={18} fill="none" stroke="#b6c4d4" strokeWidth={5} strokeDasharray="20 16" />
          {p > 0 && (
            <g transform={`translate(1400 ${y}) scale(${p})`}>
              <rect x={-360} y={-54} width={720} height={108} rx={18} fill={PAPER} stroke={CR} strokeWidth={6} />
              <Say x={-330} y={0} s={36} anchor="start" c="#6b7d92">{d}</Say>
              <Say x={44} y={-6} s={54}>{inr(n)}</Say>
              <Print x={312} y={8} s={0.62} side={1} a={12} />
              {g > 0 && (
                <g transform={`translate(222 38) rotate(-8) scale(${mix(2.2, 0.66, cl(g))})`}>
                  <rect x={-116} y={-40} width={232} height={80} rx={12} fill="#fff" stroke={ROSE} strokeWidth={10} />
                  <Say x={0} y={0} s={58} c={ROSE}>GONE</Say>
                </g>
              )}
            </g>
          )}
        </g>
      );
    })}
  </g>
);
/* 3  Nani does not shout. She reads the notebook. One and a half lakh, gone ... Gone where? The notebook does not say. */
const S3: React.FC<T> = ({t}) => {
  const shout = wd(3, 'shout'),
    one = wd(3, 'One') - 0.35,
    where = wd(3, "where") - 0.55,
    say = wd(3, 'not', 2),
    gone = [wd(3, 'gone', 1), wd(3, 'gone', 2), wd(3, 'gone', 3)];
  const duck = (k: number) => pr(t, shout - 0.5 + k, shout - 0.25 + k, eo) * (1 - pr(t, shout + 0.5 + k * 3, shout + 1.1 + k * 3, eio));
  const [hx, hy] = at('naniread', 960, 1150, 800, 470, 372);
  const counter = () => (
    <Set t={t} id="counter" v={fly(t, [[L(3) - 0.4, 960, 560, 1.3], [shout + 0.3, 960, 560, 1.12], [one, 960, 520, 1.4]])}>
      <Behind id="s3b">
        <Man t={t} id="gasp" x={400} y={1190 + duck(0) * 520} gh={760} mood={duck(0) > 0.05 ? 'shock' : 'worry'} lx={0.9} />
        <Man t={t} id="guilty" x={1530} y={1200 + duck(0.1) * 470} gh={760} mood="worry" lx={-0.9} />
        <Man t={t} id="naniread" x={960} y={1150} gh={800} mood="calm" lx={0.4} ly={0.8} a={sn(t, 3) * 0.6} />
      </Behind>
      <Cover x={hx} y={hy} s={0.72} />
      <CashBox t={t} x={1180} y={812} s={0.62} mood="worry" lx={-0.7} ly={-0.6} />
      <Cat t={t} x={650} y={812} s={0.85} lx={0.7} mood={duck(0) > 0.3 ? 'nap' : 'calm'} />
    </Set>
  );
  const page = () => (
    <Set t={t} id="ledger" v={knock(knock(knock(fly(t, [[one, 1250, 520, 1.5], [gone[0] + 0.2, 1320, 560, 1.45], [gone[1] + 0.1, 1320, 690, 1.45], [gone[2], 1320, 800, 1.4], [where, 960, 640, 1.08]]), t, gone[0], 12, 0.3), t, gone[1], 12, 0.3), t, gone[2], 12, 0.3)}>
      <Peek t={t} id="s3p" x={660} y={334} gh={300} lx={0.9} />
      <Notes t={t} at={[one, wd(3, 'Sixty') - 0.1, wd(3, 'Forty') - 0.1]} gone={gone} />
      {gone.map((g, i) => {
        const q = cl((t - g - 0.1) / 1.5);
        if (q <= 0 || q >= 1) return null;
        const f = Math.sin(t * 26) * 26;
        return (
          <g key={i} transform={`translate(${mix(1480, 2100, q)} ${540 + i * 142 - q * 760 + Math.sin(q * 9) * 30}) rotate(${-14 + q * 20})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
            <path d={`M-60 -10Q-120 ${-90 - f} -170 ${-40 - f}Q-120 -10 -60 20Z`} fill="#fff" />
            <path d={`M60 -10Q120 ${-90 - f} 170 ${-40 - f}Q120 -10 60 20Z`} fill="#fff" />
            <rect x={-110} y={-44} width={220} height={88} rx={12} fill="#dff3d9" />
            <Say x={0} y={0} s={36}>{inr(ROWS[i][1])}</Say>
          </g>
        );
      })}
    </Set>
  );
  const shake = t < say + 0.2 ? Math.sin(t * 38) * 9 : 0,
    turn = pr(t, where + 0.2, where + 0.65, back) * 180;
  const empty = () => (
    <Set t={t} id="counter" v={fly(t, [[where - 0.1, 960, 560, 1.12], [say, 960, 575, 1.18], [LE(3) + 0.6, 960, 590, 1.24]])}>
      <Behind id="s3c">
        <Man t={t} id="gasp" x={470} y={1190} gh={760} mood="worry" lx={0.9} ly={0.2} />
        <Man t={t} id="nanilook" x={1370} y={1130} gh={800} mood="calm" lx={-0.8} ly={0.2} />
        <Man t={t} id="guilty" x={1740} y={1200} gh={760} mood="worry" lx={-0.9} />
      </Behind>
      <g transform={`translate(930 ${560 - hop(t, where + 0.2, 60, 0.5)}) rotate(${turn + shake})`}>
        <Book t={t} x={0} y={128} s={1.05} mood="worry" />
      </g>
      {t > say && <circle cx={940} cy={mix(690, 806, pr(t, say, say + 0.45, ei))} r={8} fill="#a4673f" stroke={INKY} strokeWidth={3} />}
      {t > say + 0.1 && (
        <g transform={`translate(${1000 + Math.sin(t * 3) * 70} ${640 - (t - say) * 170}) rotate(${Math.sin(t * 5) * 20})`} fill="#fff4d8" stroke={INKY} strokeWidth={4}>
          <ellipse cx={-20} rx={24} ry={8 + 24 * Math.abs(Math.sin(t * 22))} />
          <ellipse cx={20} rx={24} ry={8 + 24 * Math.abs(Math.sin(t * 22))} />
          <ellipse rx={6} ry={18} fill="#c9a26b" />
        </g>
      )}
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s3" shots={[{a: 0, C: counter}, {a: one - 0.1, C: page, how: 'up'}, {a: where, C: empty, how: 'down'}]} />
      <Card t={t} a={shout + 0.35} b={one - 0.1} x={960} y={130} s={62}>. . . hm.</Card>
      <Big t={t} a={wd(3, 'where') - 0.05} x={960} y={190} s={150} c={ROSE}>GONE WHERE?</Big>
    </g>
  );
};

/* 4  Nani points at the floor. When you walk, you leave a left footprint and a right one. So does money ... This money is hopping. */
const S4: React.FC<T> = ({t}) => {
  const when = wd(4, 'When') - 0.15,
    lf = wd(4, 'left'),
    rt = wd(4, 'right', 1),
    so = wd(4, 'So') - 0.2,
    but = wd(4, 'But') - 0.1,
    only = wd(4, 'only'),
    end = wd(4, 'hopping');
  const nani = () => (
    <Set t={t} id="pantry" v={fly(t, [[L(4) - 0.4, 700, 620, 1.15], [wd(4, 'points') + 0.5, 740, 620, 1.2], [when - 0.35, 760, 640, 1.24], [when, 860, 760, 1.45]])}>
      <Peek t={t} id="s4w" x={960} y={556} gh={300} />
      <Crime t={t} />
      <Man t={t} id="gasp" x={1460} y={940} gh={560} mood="worry" lx={-0.8} ly={0.7} />
      <Man t={t} id="nanipoint" x={420 + pr(t, L(4) - 0.3, wd(4, 'points'), eo) * 60} y={1010} gh={720} mood="calm" lx={0.5} ly={0.7} a={mix(-3, 2, pr(t, wd(4, 'points') - 0.1, wd(4, 'points') + 0.25, back))} />
    </Set>
  );
  const walk = () => (
    <Set t={t} id="pantry" v={knock(knock(fly(t, [[when, 960, 930, 1.75], [rt, 960, 900, 1.6], [so, 960, 880, 1.5]]), t, lf, 10), t, rt, 10)}>
      <Peek t={t} id="s4x" x={960} y={556} gh={300} />
      <g>
        {[...Array(6)].map((_, i) => {
          const a = when + 0.15 + i * 0.17,
            side = (i % 2 ? 1 : -1) as 1 | -1;
          return <Print key={i} x={960 + side * (58 - i * 4)} y={1068 - i * 26} s={0.74 - i * 0.055} side={side} flat={0.5} c={COCOA} edge={false} o={t > a ? 0.75 : 0} />;
        })}
        <Print x={640} y={950 - hop(t, lf - 0.15, 60, 0.15)} s={2.7 * popIn(t, lf - 0.1, 0.25)} side={-1} flat={0.56} />
        <Print x={1280} y={910 - hop(t, rt - 0.15, 60, 0.15)} s={2.5 * popIn(t, rt - 0.1, 0.25)} side={1} flat={0.56} />
      </g>
    </Set>
  );
  const p = (q: number): [number, number, number] => {
    const d = mix(1, 0.42, q);
    return [960, mix(640, 1040, (d - 0.42) / 0.58), 150 * d];
  };
  const beach = () => {
    const q = pr(t, so, but + 0.5, lin),
      [x, y, r] = p(q);
    return (
      <Set t={t} id="beach" v={fly(t, [[so, 960, 700, 1.35], [but, 960, 600, 1.12]])}>
        <Peek t={t} id="s4b" x={262} y={318} gh={300} a={-8} lx={0.9} />
        {[...Array(12)].map((_, i) => {
          const k = i / 12;
          if (k > q) return null;
          const [px, py, pr0] = p(k),
            side = (i % 2 ? 1 : -1) as 1 | -1;
          return <Print key={i} x={px + side * pr0 * 0.42} y={py + 6} s={pr0 / 165} side={side} flat={0.45} />;
        })}
        <Rupee t={t} x={x} y={y} r={r} go={1} pace={2.6} feel="glad" />
      </Set>
    );
  };
  const page = () => {
    const per = 0.4,
      t0 = but + 0.1,
      k = Math.max(0, Math.min((end - 0.1 - t0) / per, (t - t0) / per)),
      n = Math.floor(k),
      f = k - n,
      X = (i: number) => 330 + i * 124,
      stop = t > end - 0.1,
      x = X(n) + (stop ? 0 : f * 124),
      up = stop ? 0 : Math.sin(f * Math.PI) * 130;
    return (
      <Set t={t} id="ledger" v={fly(t, [[but, 620, 760, 1.6], [only, 900, 700, 1.3], [end, 1180, 700, 1.4], [LE(4) + 0.6, 1300, 720, 1.55]])}>
        <Peek t={t} id="s4l" x={1240} y={334} gh={300} lx={-0.6} />
        {[...Array(n + 1)].map((_, i) => <Print key={i} x={X(i) + 12} y={952} s={0.8} side={1} a={90} flat={0.5} />)}
        <circle cx={X(9) - 20} cy={920} r={54} fill={NAVY} />
        <circle cx={X(9) - 40} cy={900} r={12} fill="#fff" opacity={0.7} />
        <Rupee t={t} view="side" x={x} y={940} r={120} tuck={1} up={up} a={stop ? 10 : mix(-7, 7, f)} feel="tired" lx={0.7} arms={stop ? 0 : 0.35 + 0.3 * Math.sin(f * 3.1)} armR={stop ? 0.3 : 0} sq={stop ? 0.04 * Math.abs(sn(t, 0.7)) : up < 20 ? 0.08 : 0} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s4" shots={[{a: 0, C: nani}, {a: when, C: walk}, {a: so, C: beach, how: 'up'}, {a: but, C: page, how: 'left'}]} />
      <Big t={t} a={lf - 0.05} b={so} x={430} y={400} s={140} c={DR}>LEFT</Big>
      <Big t={t} a={rt - 0.05} b={so} x={1490} y={400} s={140} c={CR}>RIGHT</Big>
      <Big t={t} a={only} b={end - 0.1} x={960} y={200} s={110} c={CR}>only right feet</Big>
      <Big t={t} a={end - 0.05} x={960} y={200} s={130} c={CR} r={-3}>HOPPING</Big>
    </g>
  );
};
/* a dotted flight line between two points, drawn up to p */
const Dots: React.FC<{d: (q: number) => [number, number]; p: number; n?: number; c?: string}> = ({d, p, n = 22, c = CR}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = i / (n - 1);
      if (q > p) return null;
      const [x, y] = d(q);
      return <circle key={i} cx={x} cy={y} r={11} fill={c} stroke="#fff" strokeWidth={5} />;
    })}
  </g>
);
/* 5  So find the other foot. Where did one and a half lakh go? Look up. It is two metres away, made of steel, and hissing. */
const S5: React.FC<T> = ({t}) => {
  const where = wd(5, 'Where') - 0.15,
    look = wd(5, 'Look') - 0.1,
    up = wd(5, 'up'),
    it = wd(5, 'It') - 0.05,
    two = wd(5, 'two') - 0.05,
    steel = wd(5, 'steel') - 0.05,
    hiss = wd(5, 'hissing') - 0.05;
  const cafe = () => {
    const q = pr(t, L(5) - 0.3, where, lin),
      X = mix(520, 1010, q),
      mx = X - 40 + sn(t, 2.2) * 24;
    return (
      <Set t={t} id="cafe" v={fly(t, [[L(5) - 0.4, 700, 760, 1.35], [wd(5, 'other'), 860, 800, 1.5], [where + 0.4, 960, 780, 1.45]])}>
        <Peek t={t} id="s5w" x={650} y={582} gh={420} lx={0.6} ly={0.8} />
        {[...Array(9)].map((_, i) => (
          <g key={i}>
            <Print x={190 + i * 150} y={972} s={0.95} side={1} a={90} flat={0.5} />
            <g opacity={pr(t, wd(5, 'other') + i * 0.05, wd(5, 'other') + i * 0.05 + 0.2)}>
              <path transform={`translate(${264 + i * 150} 900) scale(.95 .48) rotate(90)`} d="M-26 -18C-34 -52 -20 -78 4 -78C30 -78 36 -50 28 -20C25 -8 -23 -6 -26 -18ZM-22 6H24Q30 52 2 54Q-26 52 -22 6Z" fill="none" stroke={DR} strokeWidth={6} strokeDasharray="14 11" />
            </g>
          </g>
        ))}
        <Man t={t} id="nanilook" x={X + 420} y={1010} gh={640} mood="calm" lx={-0.6} ly={0.9} a={sn(t, 1.2) * 1.2} />
        <Magnifier id="s5m" x={mx} y={880} s={0.86} a={-62}>
          <Print x={-52 - (((mx - 190) % 150) - 75) * 0.4} y={44} s={1.5} side={1} a={90} flat={0.7} />
          <Say x={36} y={-56} s={110} c={DR}>?</Say>
        </Magnifier>
      </Set>
    );
  };
  const box = () => (
    <Set t={t} id="counter" v={fly(t, [[where, 700, 640, 1.5], [wd(5, 'half'), 900, 520, 1.25], [look, 1020, 420, 1.3]])}>
      <Behind id="s5b">
        <Man t={t} id="gasp" x={300} y={1190} gh={760} mood="worry" lx={0.9} ly={-0.5} />
        <Man t={t} id="guilty" x={1560} y={1200} gh={760} mood="worry" lx={-0.8} ly={-0.6} />
      </Behind>
      <CashBox t={t} x={640} y={812} s={0.95} open={pr(t, where, where + 0.3, back)} mood="worry" lx={0.8} ly={-0.8} />
      <Dots p={pr(t, where + 0.25, look, lin)} d={(q) => [700 + q * 760 + Math.sin(q * 14) * 60, 560 - q * 520 + Math.cos(q * 14) * 60 - 60]} />
      <Cat t={t} x={1000} y={812} s={0.9} lx={0.4} ly={-1} />
    </Set>
  );
  const cam = fly(t, [[look, 1010, 760, 2.7], [up - 0.05, 1010, 735, 2.6], [it, 1040, 330, 1.75], [two + 0.3, 900, 500, 1.12], [steel, 1040, 470, 1.35], [hiss - 0.1, 1040, 460, 1.42], [hiss + 0.25, 1000, 430, 1.75], [LE(5) + 0.6, 1000, 430, 1.85]]);
  const mach = () => {
    const awake = it + 0.15,
      mood = t > hiss ? 'hiss' : t > steel ? 'innocent' : t > awake ? 'calm' : 'nap';
    return (
      <Set t={t} id="counter" v={knock(cam, t, hiss, 20, 1)}>
        <Behind id="s5c">
          <Man t={t} id="gasp" x={330} y={1190} gh={760} mood="shock" lx={0.9} ly={-0.4} a={t > hiss ? Math.sin(t * 40) * 0.8 : 0} />
          <Man t={t} id="guilty" x={1640} y={1200} gh={760} mood="worry" lx={-0.9} ly={-0.3} />
        </Behind>
        <Machine t={t} x={1060} y={816} s={1.5} mood={mood} lx={t > steel ? 0.8 : -0.8} ly={t > steel ? -0.7 : 0.1} steam={t > hiss ? 1 : 0.12} leaf={popIn(t, steel - 0.2) * (1 - pr(t, hiss, hiss + 0.15))} />
        {t > hiss && (
          <g transform={`translate(${1060 + (t - hiss) * 320} ${130 - Math.sin(cl((t - hiss) / 1.4) * 3) * 200}) rotate(${(t - hiss) * 400})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
            <path d="M-50 40H50L38 -26H-38Z" fill="#d9764a" />
            {[-70, -24, 24, 70].map((q, i) => <path key={q} d={`M0 -20Q${q * 0.6 - 20} -120 ${q * 1.4} -160Q${q * 1.2 + 26} -90 0 -20Z`} fill={i % 2 ? '#4fa66a' : '#7bc47f'} />)}
          </g>
        )}
        {t > steel - 0.05 && t < steel + 0.6 && (
          <g transform={`translate(${mix(740, 1380, pr(t, steel, steel + 0.5))} 470) rotate(14)`} opacity={0.75}>
            <rect x={-26} y={-300} width={52} height={600} fill="#fff" filter="url(#cSoft)" />
          </g>
        )}
        {t > two && t < steel + 0.1 && (
          <g opacity={1 - pr(t, steel - 0.1, steel + 0.1)}>
            <path d={`M430 690H${mix(430, 660, pr(t, two, two + 0.3))}M430 654V726`} stroke="#fff" strokeWidth={24} strokeLinecap="round" />
            <path d={`M430 690H${mix(430, 660, pr(t, two, two + 0.3))}M430 654V726${t > two + 0.3 ? 'M660 654V726' : ''}`} stroke={NAVY} strokeWidth={11} strokeLinecap="round" />
          </g>
        )}
        <Cat t={t} x={330} y={816} s={0.95} lx={0.9} ly={-0.6} mood={t > hiss ? 'shock' : 'calm'} />
      </Set>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="s5" shots={[{a: 0, C: cafe}, {a: where, C: box, how: 'left'}, {a: look, C: mach}]} />
      <Big t={t} a={wd(5, 'other') - 0.05} b={where} x={620} y={1000} s={104} c={DR}>the other foot?</Big>
      <Big t={t} a={wd(5, 'one') - 0.05} b={look} x={620} y={190} s={150} c={ROSE}>₹1,50,000</Big>
      <Big t={t} a={up - 0.1} b={it} x={360} y={230} s={150} c={ROSE} r={-5}>UP!</Big>
      <Big t={t} a={two} b={steel} x={330} y={190} s={106} c={ROSE}>2 metres</Big>
      <Big t={t} a={hiss} x={1560} y={130} s={150} c={ROSE} r={7}>HISSS!</Big>
    </g>
  );
};

/* 6  That money was not stolen. It changed its clothes, and became a coffee machine. Sixty thousand ... tables and chairs. Forty thousand ... beans and cups. */
const S6: React.FC<T> = ({t}) => {
  const st = wd(6, 'stolen') - 0.05,
    clo = wd(6, 'clothes') - 0.1,
    ma = wd(6, 'machine'),
    six = wd(6, 'Sixty') - 0.1,
    tab = wd(6, 'tables'),
    fo = wd(6, 'Forty') - 0.1,
    be = wd(6, 'beans'),
    G = 950;
  const cam = fly(t, [[L(6) - 0.4, 700, 500, 1.15], [st, 660, 620, 1.3], [clo, 560, 740, 1.7], [ma, 520, 720, 1.55], [ma + 0.45, 500, 700, 1.45], [six + 0.45, 1010, 760, 1.65], [tab + 0.6, 1010, 760, 1.6], [fo + 0.4, 1530, 770, 1.7], [be + 0.35, 1500, 770, 1.6], [LE(6) + 0.1, 990, 640, 1.06]]);
  const group = (n: number, cols: number, cx: number, gap: number) => (i: number): [number, number] => [cx + ((i % cols) - (cols - 1) / 2) * gap, G - 60 - Math.floor(i / cols) * 0 + (Math.floor(i / cols) - (n / cols - 1)) * gap * 0.86];
  const legs = (n: number, f: (i: number) => [number, number], a: number, r: number) =>
    t < a && [...Array(n)].map((_, i) => {
      const [x, y] = f(i);
      return <Mini key={i} t={t} x={x} y={y + r * 1.34} r={r} seed={i} feel={t > a - 0.6 ? 'glad' : t > st && n === 15 ? 'glad' : 'calm'} lx={0.6} up={hops(t, 0.5 + rnd(i) * 0.1, 10, rnd(i * 3))} arms={t > st ? 0.7 : 0} />;
    });
  const A = clo - 0.42,
    B = tab - 0.75,
    C = be - 0.75;
  const f1 = group(15, 5, 470, 104),
    f2 = group(6, 3, 1036, 124),
    f3 = group(4, 2, 1540, 130);
  return (
    <g>
      <Paint />
      <Set t={t} id="beach" v={knock(cam, t, ma + 0.1, 10)}>
        <Peek t={t} id="s6w" x={262} y={318} gh={300} a={-8} lx={0.9} ly={0.7} mood={t > st ? 'worry' : 'shock'} />
        {t < A ? legs(15, f1, A, 46) : <Become t={t} a={clo + 0.15} d={ma - clo - 0.4} land={0.5} id="b6a" x={470} y={G} w={600} h={510} cols={5} rows={3} r={46} from={(i) => f1(i)} thing={<Machine t={t} x={470} y={G} s={1.03} mood="proud" steam={0} bare />} whole={<Machine t={t} x={470} y={G} s={1.03} mood={t > six ? 'calm' : 'proud'} lx={0.8} steam={0.4} />} />}
        {t < B ? t > ma && legs(6, f2, B, 52) : <Become t={t} a={B + 0.45} d={0.62} land={0.45} id="b6b" x={1036} y={G} w={520} h={330} cols={3} rows={2} r={52} from={(i) => f2(i)} thing={<Tables x={1036} y={G} s={1} bare />} whole={<Tables x={1036} y={G} s={1} />} />}
        {t < C ? t > tab && legs(4, f3, C, 54) : <Become t={t} a={C + 0.45} d={0.6} land={0.45} id="b6c" x={1540} y={G} w={420} h={260} cols={2} rows={2} r={54} from={(i) => f3(i)} thing={<Beans x={1540} y={G} s={1.0} bare />} whole={<Beans x={1540} y={G} s={1.0} />} />}
        {t > ma && [...Array(12)].map((_, i) => { const q = cl((t - ma - 0.1) / 0.8); return q < 1 ? <circle key={i} cx={470 + Math.cos(i * 0.52) * (200 + q * 260)} cy={G - 250 + Math.sin(i * 0.52) * (160 + q * 200)} r={12 * (1 - q)} fill="#ffcf3e" stroke="#fff" strokeWidth={4} /> : null; })}
        <Card t={t} a={ma + 0.05} x={470} y={G + 62} s={50} c="#1553a8">₹1,50,000</Card>
        <Card t={t} a={tab + 0.2} x={1036} y={G + 62} s={50} c="#1553a8">₹60,000</Card>
        <Card t={t} a={be + 0.3} x={1540} y={G + 62} s={50} c="#1553a8">₹40,000</Card>
      </Set>
      {t < clo && (
        <g>
          <Big t={t} a={L(6) + 0.1} b={clo - 0.1} x={1450} y={250} s={150} c={ROSE} r={4}>STOLEN</Big>
          {t > st && <path d={`M1110 340L${mix(1110, 1790, pr(t, st, st + 0.25))} ${mix(340, 160, pr(t, st, st + 0.25))}`} stroke="#fff" strokeWidth={42} strokeLinecap="round" opacity={1 - pr(t, clo - 0.3, clo - 0.1)} />}
          {t > st && <path d={`M1110 340L${mix(1110, 1790, pr(t, st, st + 0.25))} ${mix(340, 160, pr(t, st, st + 0.25))}`} stroke={NAVY} strokeWidth={24} strokeLinecap="round" opacity={1 - pr(t, clo - 0.3, clo - 0.1)} />}
        </g>
      )}
      <Big t={t} a={clo} b={six} x={1580} y={130} s={84} c={ROSE} r={3}>new clothes!</Big>
    </g>
  );
};

/* 7  What a business owns are its assets. Cash is one. So is the machine. Swap one for the other, and the total does not move. */
const Things: React.FC<{t: number}> = ({t}) => {
  const j = (i: number) => hop(t, wd(7, 'owns') + i * 0.13, 40);
  return (
    <g>
      <Tables x={1530} y={960 - j(2)} s={0.92} />
      <Machine t={t} x={480} y={960 - j(0)} s={0.86} mood="proud" />
      <Beans x={1210} y={1010 - j(1)} s={0.66} />
      <CashBox t={t} x={760} y={1024 - j(3)} s={0.62} mood="happy2" />
    </g>
  );
};
const S7: React.FC<T> = ({t}) => {
  const cash = wd(7, 'Cash') - 0.2,
    ma = wd(7, 'machine') - 0.05,
    sw = wd(7, 'Swap') - 0.05,
    tot = wd(7, 'total') - 0.05,
    mv = wd(7, 'move');
  const cafe = () => (
    <Set t={t} id="cafe" v={fly(t, [[L(7) - 0.4, 960, 760, 1.6], [wd(7, 'owns'), 960, 700, 1.2], [cash, 960, 700, 1.12]])}>
      <Peek t={t} id="s7w" x={1300} y={582} gh={420} lx={-0.7} ly={0.6} />
      <Shop t={t} x={960} y={920} s={1.2} mood="happy" armL={pr(t, wd(7, 'owns'), wd(7, 'owns') + 0.3, back)} armR={pr(t, wd(7, 'owns'), wd(7, 'owns') + 0.3, back)} />
      <Things t={t} />
    </Set>
  );
  const yawn = pr(t, tot + 0.3, mv - 0.1) * (1 - pr(t, mv + 0.5, mv + 0.8));
  const hall = () => (
    <Set t={t} id="scalehall" v={fly(t, [[cash, 860, 830, 1.75], [ma, 1080, 800, 1.55], [sw, 960, 640, 1.22], [sw + 0.9, 960, 640, 1.22], [tot + 0.3, 960, 500, 1.6], [LE(7) + 0.6, 960, 470, 1.75]])}>
      <g transform="translate(960 420)" stroke={INKY} strokeWidth={7}>
        <circle r={206} fill="url(#cBrass)" />
        <circle r={178} fill="#fffdf6" strokeWidth={5} />
        {[...Array(13)].map((_, i) => <path key={i} d={`M0 -164V${i % 3 ? -146 : -134}`} strokeWidth={i % 3 ? 5 : 9} stroke={NAVY} transform={`rotate(${-120 + i * 20})`} />)}
        <Say x={0} y={-104} s={36} c={NAVY}>₹3,00,000</Say>
        <path d={`M-9 0L0 -86L9 0Z`} fill={ROSE} strokeWidth={5} transform={`rotate(${Math.sin(t * 7) * 1.2 * (1 - pr(t, tot, tot + 0.3))})`} />
        {[-60, 60].map((d) => <g key={d}>{yawn > 0.3 ? <path d={`M${d - 22} 14q22 -18 44 0`} fill="none" strokeLinecap="round" /> : <g><ellipse cx={d} cy={10} rx={22} ry={17} fill="#fff" strokeWidth={5} /><circle cx={d + sn(t, 2.2) * 8} cy={12} r={9} fill={INKY} stroke="none" /><path d={`M${d - 24} 4H${d + 24}`} strokeWidth={8} /></g>}</g>)}
        <ellipse cy={76} rx={mix(20, 32, yawn)} ry={mix(5, 40, yawn)} fill="#8a2338" />
        <circle r={16} fill="url(#cBrass)" strokeWidth={5} />
      </g>
      {[...Array(30)].map((_, i) => {
        const row = Math.floor(i / 10),
          c = i % 10,
          x0 = 700 + c * 58 + (row === 1 ? 26 : 0),
          y0 = 928 + row * 30,
          leave = c > 4,
          a = sw + (c - 5) * 0.05 + row * 0.06,
          p = leave ? pr(t, a, a + 0.55) : 0;
        if (p >= 1) return null;
        return <Mini key={i} t={t} x={x0 + p * (1150 - c * 58)} y={y0 + p * 90} r={26} seed={i} feel="glad" lx={0.4} up={(p > 0 ? Math.sin(p * 3.14) * 190 : 0) + hop(t, cash + 0.2 + c * 0.03, 34) + (p ? 0 : hops(t, 0.7, 7, rnd(i)))} go={p > 0 ? 1 : 0} />;
      })}
      {(() => {
        const p = pr(t, sw + 0.1, sw + 0.75);
        return <Machine t={t} x={mix(1480, 1130, p)} y={mix(1010, 972, p) - Math.sin(p * Math.PI) * 210 - hop(t, ma, 50)} s={0.6} mood={t > sw + 0.75 ? 'proud' : 'calm'} lx={-0.9} steam={0.3} />;
      })()}
      <Card t={t} a={cash + 0.15} b={tot + 0.2} x={810} y={786} s={40}>cash</Card>
      <Card t={t} a={ma} b={sw + 0.05} x={1480} y={690} s={40}>machine</Card>
      <Man t={t} id="guilty" x={360} y={1010} gh={600} mood="worry" lx={0.9} ly={-0.2} />
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s7" shots={[{a: 0, C: cafe}, {a: cash - 0.1, C: hall, how: 'left'}]} />
      <Big t={t} a={wd(7, 'assets') - 0.05} b={cash} x={960} y={190} s={180} c={DR}>ASSETS</Big>
      <Card t={t} a={wd(7, 'assets') + 0.25} b={cash} x={960} y={1024} s={48}>what the business owns</Card>
      <Card t={t} a={sw} b={tot - 0.05} x={1500} y={230} s={76} c={ROSE}>SWAP!</Card>
      <Card t={t} a={mv - 0.05} x={520} y={985} s={62}>still ₹3,00,000</Card>
    </g>
  );
};

/* 8  But whose money was it? One lakh came from Nani. That is a liability: what the business owes to outsiders. In the books, even Nani is an outsider. You tell her. */
const S8: React.FC<T> = ({t}) => {
  const who = wd(8, 'whose'),
    one = wd(8, 'One') - 0.1,
    nan = wd(8, 'Nani', 1) - 0.1,
    li = wd(8, 'That') - 0.1,
    give = wd(8, 'owes') - 0.1,
    inb = wd(8, 'In') - 0.15,
    even = wd(8, 'even') - 0.1,
    you = wd(8, 'You') - 0.1;
  const box = () => (
    <Set t={t} id="boxworld" v={fly(t, [[L(8) - 0.4, 960, 640, 1.04], [who + 0.4, 940, 720, 1.13], [one, 935, 740, 1.16], [li, 935, 760, 1.22]])}>
      <Peek t={t} id="s8w" x={1430} y={682} gh={330} lx={-0.8} />
      {[...Array(30)].map((_, i) => {
        const [x, y, r] = spot(i),
          hers = i >= 20,
          a = one + (i - 20) * 0.05,
          p = hers ? pr(t, a, a + 0.35, back) : 0,
          sh = pr(t, who - 0.1, who + 0.15, back) * (1 - pr(t, one - 0.2, one));
        return <Mini key={i} t={t} x={x} y={y + p * 18} r={r * (1 + 0.14 * p)} seed={i} glasses={hers && t > a} feel={hers && t > a ? 'glad' : 'worry'} lx={sn(t, 1.4, rnd(i)) * 1.4 * sh} arms={sh * 0.62} up={hop(t, a, hers ? 60 : 0) + (t > nan && hers ? hop(t, nan + (i - 20) * 0.03, 46) : 0)} a={sh * (i % 2 ? 9 : -9)} />;
      })}
    </Set>
  );
  const gp = pr(t, give, give + 0.6),
    [hx, hy] = at('naniread', 1300, 990, 640, 440, 400, true);
  const hall = () => (
    <Set t={t} id="scalehall" v={fly(t, [[li, 840, 660, 1.3], [give, 900, 640, 1.2], [inb, 960, 640, 1.26]])}>
      <Man t={t} id="guilty" x={1610} y={1000} gh={600} mood="worry" lx={-0.8} />
      <Shop t={t} x={640} y={1000} s={1.35} mood={t > give ? 'happy2' : 'worry'} lx={0.8} armR={0.6 + 0.4 * Math.sin(gp * 3.14)} bow={Math.sin(gp * 3.14) * 0.4} />
      <Man t={t} id="naniread" flip x={1300} y={990} gh={640} mood={t > wd(8, 'outsiders') ? 'sly' : 'calm'} lx={-0.4} ly={0.7} />
      {t > li + 0.2 && <Iou x={mix(960, hx, gp)} y={mix(720, hy - 20, gp) - Math.sin(gp * 3.14) * 130} s={mix(0.95, 0.72, gp) * popIn(t, li + 0.2)} a={mix(-6, 4, gp) + sn(t, 1.4) * 2} to="NANI" amt="₹1,00,000" />}
    </Set>
  );
  const push = pr(t, you, you + 0.45, eo);
  const cafe = () => (
    <Set t={t} id="cafe" v={knock(fly(t, [[inb, 900, 640, 1.2], [even, 1380, 640, 1.34], [wd(8, 'outsider') + 0.05, 1380, 645, 1.36], [you + 0.3, 960, 620, 1.12], [LE(8) + 0.6, 1050, 600, 1.2]]), t, you + 0.1, 8)}>
      <Cat t={t} x={1690} y={1000} s={0.8} lx={-0.8} />
      <Man t={t} id="nanilook" x={1490} y={1000} gh={700} mood={t > you ? 'sly' : 'calm'} lx={-0.6} ly={0.1} />
      <g stroke={INKY} strokeWidth={6} strokeLinejoin="round">
        {[1150, 1790].map((q) => (
          <g key={q}>
            <ellipse cx={q} cy={1040} rx={56} ry={13} fill="url(#cBrass)" />
            <rect x={q - 11} y={800} width={22} height={240} fill="url(#cBrassH)" />
            <circle cx={q} cy={790} r={22} fill="url(#cBrass)" />
          </g>
        ))}
        <path d={`M1160 816Q1470 ${960 + sn(t, 2.2) * 8} 1780 816V852Q1470 ${1004 + sn(t, 2.2) * 8} 1160 852Z`} fill="url(#cRose)" />
        <g transform={`translate(1470 ${964 + sn(t, 2.2) * 5}) rotate(${sn(t, 1.8) * 1.5})`}>
          <rect x={-170} y={-42} width={340} height={84} rx={14} fill={PAPER} />
          <Say x={0} y={0} s={46} c={ROSE}>OUTSIDERS</Say>
        </g>
      </g>
      <Man t={t} id="guilty" x={mix(800, 960, push)} y={1010} gh={720} mood={t > you ? 'shock' : 'worry'} lx={t > you ? 0.9 : -0.2} a={push * 9 * (1 - pr(t, you + 0.5, you + 0.9)) + Math.sin(t * 42) * 0.7} />
      <Man t={t} id="accuse" x={mix(330, 470, push)} y={1010} gh={720} mood="sly" lx={0.9} />
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s8" shots={[{a: 0, C: box}, {a: li, C: hall, how: 'up'}, {a: inb, C: cafe, how: 'left'}]} />
      <Big t={t} a={who - 0.05} b={one} x={960} y={210} s={160} c={ROSE}>WHOSE?</Big>
      <Big t={t} a={one + 0.1} b={li} x={960} y={200} s={150} c={ROSE}>₹1,00,000</Big>
      <Card t={t} a={nan} b={li} x={960} y={345} s={56}>from Nani</Card>
      <Big t={t} a={wd(8, 'liability') - 0.05} b={inb} x={740} y={120} s={140} c={CR}>LIABILITY</Big>
      <Card t={t} a={give} b={inb} x={960} y={1010} s={50}>what the business owes to outsiders</Card>
    </g>
  );
};

/* 9  Two lakh were the owner's own savings. That is capital: what the business owes to its owner. So this café is in debt to the woman sweeping its floor. */
const S9: React.FC<T> = ({t}) => {
  const sav = wd(9, 'savings') - 0.1,
    cap = wd(9, 'That') - 0.1,
    give = wd(9, 'owes') - 0.1,
    so = wd(9, 'So') - 0.1,
    debt = wd(9, 'debt') - 0.1,
    sweep = wd(9, 'sweeping') - 0.1,
    tip = pr(t, L(9) + 0.2, L(9) + 0.6, back);
  const counter = () => (
    <Set t={t} id="counter" v={fly(t, [[L(9) - 0.4, 800, 620, 1.55], [sav, 960, 600, 1.25], [cap, 960, 600, 1.2]])}>
      <Behind id="s9b">
        <Man t={t} id="welcome" x={940} y={1160} gh={740} mood="happy2" lx={-0.4} ly={0.5} />
        <Man t={t} id="guilty" x={1600} y={1200} gh={760} mood="worry" lx={-0.8} ly={0.5} />
      </Behind>
      <g transform={`rotate(${tip * -16} 520 812)`}>
        <Piggy t={t} x={520} y={812 - tip * 26} s={1.2} shake={tip * 0.6 * (1 - pr(t, sav, sav + 0.4))} />
      </g>
      {[...Array(20)].map((_, i) => {
        const a = L(9) + 0.35 + i * 0.075,
          p = pr(t, a, a + 0.5, lin),
          c = i % 10,
          row = Math.floor(i / 10),
          X = 800 + c * 92 + row * 40,
          Y = 812 + row * 56;
        return t < a ? null : <Mini key={i} t={t} x={mix(560, X, p)} y={mix(600, Y, p * p)} r={mix(24, 38, p)} seed={i} bow feel="glad" up={Math.sin(p * 3.14) * 130 + (p >= 1 ? hops(t, 0.6, 9, rnd(i)) : 0)} />;
      })}
    </Set>
  );
  const gp = pr(t, give, give + 0.65);
  const hall = () => (
    <Set t={t} id="scalehall" v={fly(t, [[cap, 1080, 650, 1.28], [give, 1000, 640, 1.2], [so, 940, 640, 1.26]])}>
      <Man t={t} id="guilty" x={300} y={1000} gh={600} mood="worry" lx={0.8} />
      <Man t={t} id="welcome" x={700} y={990} gh={640} mood={gp > 0.7 ? 'laugh' : 'happy2'} lx={0.6} a={sn(t, 1.5)} />
      <Shop t={t} x={1300} y={1000} s={1.35} mood="happy2" lx={-0.8} armL={0.6 + 0.4 * Math.sin(gp * 3.14)} bow={-Math.sin(gp * 3.14) * 0.4} />
      {t > cap + 0.2 && <Iou x={mix(990, 885, gp)} y={mix(730, 640, gp) - Math.sin(gp * 3.14) * 150} s={mix(0.98, 0.8, gp) * popIn(t, cap + 0.2)} a={mix(6, -4, gp) + sn(t, 1.4) * 2} to="OWNER" amt="₹2,00,000" />}
    </Set>
  );
  const bow = pr(t, debt, debt + 0.4, back) * (1 - pr(t, sweep, sweep + 0.4));
  const cafe = () => (
    <Set t={t} id="cafe" v={fly(t, [[so, 960, 640, 1.15], [debt + 0.6, 920, 650, 1.22], [sweep + 0.3, 880, 900, 1.9], [LE(9) + 0.6, 840, 950, 2.3]])}>
      <Peek t={t} id="s9w" x={620} y={582} gh={420} lx={0.6} ly={0.6} />
      <Man t={t} id="sweep" x={760} y={1000} gh={720} mood={t > debt ? 'happy2' : 'calm'} lx={0.6} ly={0.4} a={sn(t, 0.9) * 1.6} behind={<Broom t={t} />} />
      <Shop t={t} x={1330 + pr(t, sweep + 0.1, sweep + 0.5) * 90} y={1000} s={1.1} mood={t > sweep ? 'laugh' : 'worry'} lx={-0.8} bow={-bow * 0.8} armL={bow * 0.3} />
      {[...Array(9)].map((_, i) => {
        const q = (t * 1.1 + i / 9) % 1;
        return <circle key={i} cx={920 + q * 230} cy={992 - Math.sin(q * 3.1) * (24 + 40 * rnd(i))} r={9 + q * 14} fill="#e9d6bd" opacity={0.85 * (1 - q)} />;
      })}
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s9" shots={[{a: 0, C: counter}, {a: cap, C: hall, how: 'right'}, {a: so, C: cafe, how: 'iris', x: 760, y: 560}]} />
      <Big t={t} a={wd(9, 'Two')} b={cap} x={960} y={115} s={130} c={ROSE}>₹2,00,000</Big>
      <Card t={t} a={sav} b={cap} x={960} y={1000} s={56}>her own savings</Card>
      <Big t={t} a={wd(9, 'capital') - 0.05} b={so} x={1330} y={125} s={150} c={CR}>CAPITAL</Big>
      <Card t={t} a={give} b={so} x={960} y={1010} s={50}>what the business owes to its owner</Card>
      <Card t={t} a={debt} b={sweep + 0.2} x={1370} y={225} s={54} c={ROSE}>I owe you, madam.</Card>
    </g>
  );
};
/* the books at three moments of the film */
const ASSETS: Blk[] = [
    {n: 150000, name: 'Machine', c: '#cfe0ec'},
    {n: 60000, name: 'Furniture', c: '#ffb9cf'},
    {n: 50000, name: 'Cash', c: '#ffd86b'},
    {n: 40000, name: 'Beans, cups', c: '#e8c9a0'},
  ],
  CLAIMS: Blk[] = [
    {n: 200000, name: 'Capital', c: '#ffd3a1'},
    {n: 100000, name: 'Liability', c: '#d3bdf0'},
  ];
/* 10  Put it all on a scale: assets on one side, liabilities plus capital on the other. Three lakh, and three lakh ... it always balances. */
const S10: React.FC<T> = ({t}) => {
  const sc0 = wd(10, 'scale') - 0.3,
    as = wd(10, 'assets') - 0.1,
    li = wd(10, 'liabilities') - 0.1,
    ca = wd(10, 'capital') - 0.1,
    t1 = wd(10, 'Three') - 0.05,
    t2 = wd(10, 'three', 2) - 0.05,
    eq = wd(10, 'accounting') - 0.1,
    al = wd(10, 'always') - 0.15,
    on = (a: number) => pr(t, a, a + 0.34, ei);
  const la = ASSETS.map((_, i) => on(as + i * 0.26)),
    ra = [on(ca), on(li)];
  const settle = (a: number, n: number) => (t < a ? 0 : n * (1 - Math.exp(-(t - a) * 7) * Math.cos((t - a) * 9)));
  const tilt = ([...ASSETS.map((b, i) => [as + i * 0.26 + 0.34, -b.n]), [ca + 0.34, 200000], [li + 0.34, 100000]] as [number, number][]).reduce((n, [a, m]) => n + settle(a, m), 0) / 33000;
  const push = pr(t, al, al + 0.35, eo) * (1 - pr(t, LE(10) - 0.1, LE(10) + 0.2));
  return (
    <g>
      <Paint />
      <Set t={t} id="scalehall" v={fly(t, [[L(10) - 0.4, 960, 520, 1.5], [sc0, 960, 560, 1.08], [as, 780, 580, 1.17], [li - 0.1, 820, 580, 1.15], [li + 0.4, 1150, 580, 1.17], [ca + 0.5, 1150, 580, 1.17], [t1, 960, 560, 1.06], [al, 880, 580, 1.1], [LE(10) + 0.6, 700, 660, 1.3]])}>
        <Man t={t} id="guilty" x={1790} y={1010} gh={560} mood="worry" lx={-0.9} />
        <Balance t={t} x={960} y={1010} drop={(1 - pr(t, L(10) - 0.2, sc0 + 0.15, eo)) * -900} tilt={cl(tilt / 9, -1, 1) * 9} left={ASSETS.map((b, i) => ({...b, o: la[i]}))} right={CLAIMS.map((b, i) => ({...b, o: ra[i]}))} />
        <Cat t={t} x={mix(60, 236, push)} y={1040} s={0.95} lx={0.9} mood={push > 0.9 ? 'shock' : 'calm'} paw={push * (0.8 + 0.2 * Math.sin(t * 24))} a={push * 9} />
      </Set>
      <Big t={t} a={as} b={eq} x={470} y={96} s={104} c={DR}>ASSETS</Big>
      <Big t={t} a={li} b={eq} x={1450} y={64} s={70} c={CR}>LIABILITIES</Big>
      <Big t={t} a={ca} b={eq} x={1450} y={152} s={70} c={CR}>+ CAPITAL</Big>
      <Card t={t} a={t1} b={al} x={492} y={1000} s={58} c="#1553a8">₹3,00,000</Card>
      <Card t={t} a={t2} b={al} x={1428} y={1000} s={58} c="#8a4b00">₹3,00,000</Card>
      <g>
        <Big t={t} a={eq} x={960} y={84} s={80} c={ROSE}>ASSETS = LIABILITIES + CAPITAL</Big>
        <Card t={t} a={wd(10, 'equation')} x={960} y={1014} s={34}>the accounting equation</Card>
      </g>
    </g>
  );
};

/* 11  Now give the feet their real names. Every account has two sides. The left side is debit, and the right side is credit. That is all they mean. */
const Tag: React.FC<{t: number; x: number; y: number; c: string; s?: number; children: string}> = ({t, x, y, c, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 1.7, x) * 6}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 -70V-34" />
    <path d="M-96 -6L-70 -40H70L96 -6V40H-96Z" fill="#fff" />
    <circle cy={-24} r={8} fill={c} strokeWidth={4} />
    <Say x={0} y={12} s={42} c={c}>{children}</Say>
  </g>
);
const S11: React.FC<T> = ({t}) => {
  const nm = wd(11, 'names'),
    ev = wd(11, 'Every') - 0.15,
    ac = wd(11, 'account') - 0.1,
    lf = wd(11, 'left') - 0.05,
    de = wd(11, 'debit') - 0.05,
    rt = wd(11, 'right') - 0.05,
    cr = wd(11, 'credit') - 0.05,
    all = wd(11, 'That') - 0.1;
  const beach = () => (
    <Set t={t} id="beach" v={fly(t, [[L(11) - 0.4, 900, 560, 1.15], [wd(11, 'feet'), 960, 800, 1.7], [ev, 960, 860, 2]])}>
      <Peek t={t} id="s11w" x={262} y={318} gh={300} a={-8} lx={0.9} />
      <Rupee t={t} x={960} y={1000} r={190} feel="calm" lx={0} ly={1} armL={0.1} liftL={0.1 * hop(t, wd(11, 'feet'), 2)} liftR={0.1 * hop(t, wd(11, 'feet') + 0.3, 2)} />
      {t > nm - 0.1 && <Tag t={t} x={820} y={1050} c={DR} s={0.72 * popIn(t, nm - 0.1)}>?</Tag>}
      {t > nm + 0.1 && <Tag t={t} x={1100} y={1050} c={CR} s={0.72 * popIn(t, nm + 0.1)}>?</Tag>}
    </Set>
  );
  const bar = pr(t, ac, ac + 0.35, eo),
    stem = pr(t, ac + 0.25, ac + 0.6, eo),
    fall = pr(t, ev + 0.1, ev + 0.55, ei);
  const stomp = (a: number) => (t < a - 0.3 ? 0 : t < a ? Math.sin(((t - a + 0.3) / 0.3) * Math.PI) * 0.55 : 0);
  const book = () => (
    <Set t={t} id="ledger" v={knock(knock(fly(t, [[ev, 960, 600, 1.2], [ac + 0.5, 960, 640, 1.08], [lf, 960, 660, 1.1], [de, 700, 680, 1.4], [rt - 0.1, 760, 680, 1.35], [cr, 1220, 680, 1.4], [all - 0.1, 1200, 680, 1.36], [all + 0.6, 960, 640, 1.06]]), t, lf, 16), t, rt, 16)}>
      <Peek t={t} id="s11l" x={t < de + 0.2 ? 660 : 1240} y={334} gh={300} lx={t < de + 0.2 ? 0.7 : -0.7} up={t < de ? 1 : t < de + 0.4 ? 1 - pr(t, de, de + 0.18) : pr(t, de + 0.4, de + 0.6)} />
      <path d={`M958 440L${mix(958, 250, bar)} ${mix(440, 436, bar)}M958 440L${mix(958, 1690, bar)} ${mix(440, 436, bar)}M958 440V${mix(440, 1010, stem)}`} stroke={INKY} strokeWidth={20} strokeLinecap="round" fill="none" opacity={bar > 0 ? 1 : 0} />
      <Card t={t} a={ac + 0.1} x={958} y={404} s={44}>one account</Card>
      <Print x={520} y={870} s={2.5 * popIn(t, lf, 0.22)} side={-1} flat={0.8} />
      <Print x={1400} y={870} s={2.5 * popIn(t, rt, 0.22)} side={1} flat={0.8} />
      <Rupee t={t} x={958} y={1000} r={128} up={(1 - fall) * 900 + hop(t, all + 0.35, 60)} feel={t > all ? 'glad' : 'calm'} lx={t > rt - 0.2 ? 1 : t > lf - 0.3 ? -1 : 0} liftL={stomp(lf)} liftR={stomp(rt)} arms={t > all ? 0.9 : 0} sq={0.12 * hop(t, ev + 0.55, 1, 0.25)} />
      <Big t={t} a={de} x={480} y={600} s={128} c={DR}>DEBIT</Big>
      <Big t={t} a={cr} x={1450} y={600} s={128} c={CR}>CREDIT</Big>
      <Card t={t} a={de + 0.35} x={250} y={870} s={44} c={DR}>Dr.</Card>
      <Card t={t} a={cr + 0.35} x={1670} y={870} s={44} c="#b86f00">Cr.</Card>
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s11" shots={[{a: 0, C: beach}, {a: ev, C: book, how: 'down'}]} />
      {t > all && <Card t={t} a={wd(11, 'all') - 0.05} x={960} y={90} s={60} c={ROSE}>That's all!</Card>}
    </g>
  );
};

/* 12  Debit sounds like a slap. Credit sounds like a medal. But nobody has a good foot and a bad foot. You need both, or you fall over. */
const S12: React.FC<T> = ({t}) => {
  const slap = wd(12, 'slap'),
    cr = wd(12, 'Credit') - 0.15,
    medal = wd(12, 'medal'),
    but = wd(12, 'But') - 0.1,
    good = wd(12, 'good') - 0.05,
    bad = wd(12, 'bad') - 0.05,
    you = wd(12, 'You') - 0.1,
    both = wd(12, 'both'),
    or = wd(12, 'or') - 0.1,
    fall = wd(12, 'fall') - 0.05;
  const hit = pr(t, slap - 0.12, slap, ei) - pr(t, slap + 0.1, slap + 0.5),
    ring = t > slap ? Math.exp(-(t - slap) * 3) : 0;
  const book = () => (
    <Set t={t} id="cafe" v={knock(fly(t, [[L(12) - 0.4, 560, 640, 1.4], [slap, 540, 660, 1.55], [cr, 620, 660, 1.4], [cr + 0.45, 1340, 640, 1.4], [medal + 0.3, 1360, 640, 1.5], [but, 1360, 640, 1.45]]), t, slap, 26, 0.35)}>
      <Peek t={t} id="s12w" x={t < cr + 0.2 ? 800 : 1090} y={582} gh={420} lx={t < cr + 0.2 ? -0.8 : 0.8} mood={t > slap && t < cr ? 'shock' : 'worry'} />
      <Rupee t={t} x={480} y={960} r={130} feel={t > slap ? 'dizzy' : 'worry'} lx={t < slap ? 1 : 0} a={-ring * 26} arms={ring * 0.6} />
      <g transform={`translate(${mix(1080, 668, Math.max(0, hit))} ${730 + pr(t, cr, cr + 0.4, ei) * 800})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round">
        <path d={`M30 0${[...Array(8)].map((_, i) => `L${60 + i * 34 + 17} ${i % 2 ? -26 : 26}`).join('')}`} fill="none" strokeWidth={15} opacity={t < cr + 0.5 ? 1 : 0} />
        <path d="M40 60H-30Q-96 60 -96 20Q-126 16 -124 -10Q-128 -34 -104 -40Q-106 -66 -76 -68Q-60 -90 -34 -78H40Z" fill="#fff" />
        <path d="M-104 -40H-50M-120 -8H-54M-96 20H-50" strokeWidth={5} fill="none" />
        <rect x={34} y={-84} width={34} height={150} rx={12} fill="url(#cBlue)" />
      </g>
      {ring > 0.1 && [0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${-60 - (1 - ring) * 70}V${-90 - (1 - ring) * 110}`} transform={`translate(604 716) rotate(${i * 60})`} stroke="#fff" strokeWidth={14} strokeLinecap="round" />)}
      <Rupee t={t} x={1400} y={960} r={130} feel={t > medal ? 'proud' : 'calm'} lx={0} ly={-1} arms={pr(t, medal, medal + 0.3, back) * 0.9} up={hop(t, medal, 50)}>
        {t > cr && (
          <g transform={`translate(0 ${mix(-900, -138, pr(t, medal - 0.35, medal, ei))}) scale(0.72)`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
            <path d="M-104 -80L-22 60H22L104 -80L74 -92L0 34L-74 -92Z" fill="url(#cRose)" />
            <circle cy={98} r={50} fill="url(#cBrass)" />
            <path d="M0 66L9 88L32 90L15 105L21 128L0 115L-21 128L-15 105L-32 90L-9 88Z" fill="#fff" strokeWidth={4} />
          </g>
        )}
      </Rupee>
      <Big t={t} a={L(12) - 0.1} x={520} y={480} s={130} c={DR}>DEBIT</Big>
      <Big t={t} a={cr} x={1400} y={470} s={130} c={CR}>CREDIT</Big>
      <Card t={t} a={slap + 0.05} b={cr + 0.2} x={840} y={900} s={54} c={ROSE} r={6}>slap!</Card>
      {t > medal && <Confetti t={t} a={medal} x={1400} y={560} n={50} />}
    </Set>
  );
  const pop = pr(t, you, you + 0.4, ei),
    tip = t < or ? 0 : pr(t, or, fall, eio) * 9 + pr(t, fall, fall + 0.42, ei) * 81,
    bounce = hop(t, fall + 0.42, 7, 0.25);
  const beach = () => (
    <Set t={t} id="beach" v={knock(fly(t, [[but, 960, 860, 1.9], [bad + 0.4, 960, 850, 2.05], [you + 0.1, 960, 760, 1.5], [both, 960, 700, 1.3], [LE(12) + 0.6, 1060, 760, 1.4]]), t, fall + 0.42, 26, 0.5)}>
      <Peek t={t} id="s12b" x={262} y={318} gh={300} a={-8} lx={0.9} mood={t > fall ? 'shock' : 'worry'} />
      <ellipse cx={960 + (tip / 90) * 380} cy={1004} rx={190 + tip} ry={26} fill="#5b3b63" opacity={0.26} />
      {t > fall + 0.4 && <Poof t={t} a={fall + 0.4} x={1400} y={1070} r={120} />}
      <g transform={`rotate(${tip - bounce} 1040 1000)`}>
        <Rupee t={t} x={960} y={1000} r={200} shade={false} feel={t > fall + 0.4 ? 'dizzy' : t > or ? 'shock' : 'calm'} ly={t < you ? 1 : 0} lx={t > or ? 1 : 0} liftL={pr(t, or - 0.05, or + 0.25) * 0.4 + 0.14 * hop(t, both, 1, 0.3)} arms={t > or ? 0.8 : 0} />
      </g>
      {t > bad - 0.1 && (
        <g transform={`translate(${880 - pop * 260} ${905 - Math.sin(pop * 3) * 150 + pop * 300}) rotate(${-pop * 220}) scale(${popIn(t, bad - 0.05)})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
          <path d="M-40 6Q-78 -20 -58 -66Q-44 -30 -14 -16Z" fill="url(#cRose)" />
          <path d="M40 6Q78 -20 58 -66Q44 -30 14 -16Z" fill="url(#cRose)" />
        </g>
      )}
      {t > good - 0.1 && (
        <g transform={`translate(${1040 + pop * 260} ${890 - Math.sin(pop * 3) * 150 + pop * 300}) rotate(${pop * 220}) scale(${popIn(t, good - 0.05)})`}>
          <ellipse rx={62} ry={18} fill="none" stroke={INKY} strokeWidth={24} />
          <ellipse rx={62} ry={18} fill="none" stroke="#ffe169" strokeWidth={13} />
        </g>
      )}
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s12" shots={[{a: 0, C: book}, {a: but, C: beach, how: 'iris', x: 960, y: 800}]} />
      <Big t={t} a={good} b={you} x={1520} y={720} s={120} c={CR} r={3}>good?</Big>
      <Big t={t} a={bad} b={you} x={400} y={720} s={120} c={DR} r={-3}>bad?</Big>
      <Big t={t} a={both - 0.05} b={fall + 0.2} x={400} y={260} s={150} c={ROSE} r={-4}>BOTH!</Big>
    </g>
  );
};

/* 13  So which foot? When an asset grows, debit it. When it shrinks, credit it. Liabilities and capital do the opposite. They grow on the credit side. */
const S13: React.FC<T> = ({t}) => {
  const when = wd(13, 'When') - 0.15,
    gr = wd(13, 'grows') - 0.05,
    de = wd(13, 'debit') - 0.05,
    sh = wd(13, 'shrinks') - 0.05,
    cr = wd(13, 'credit') - 0.05,
    li = wd(13, 'Liabilities') - 0.1,
    op = wd(13, 'opposite') - 0.1,
    g2 = wd(13, 'grow') - 0.05,
    c2 = wd(13, 'credit', 2) - 0.05,
    w = sn(t, 0.9);
  const ask = () => (
    <Set t={t} id="ledger" v={fly(t, [[L(13) - 0.4, 960, 700, 1.3], [when, 960, 740, 1.5]])}>
      <Peek t={t} id="s13a" x={1240} y={334} gh={300} lx={-0.6} />
      <Print x={800} y={960} s={1.5} side={-1} flat={0.6} o={0.6 + 0.4 * w} />
      <Print x={1120} y={960} s={1.5} side={1} flat={0.6} o={0.6 - 0.4 * w} />
      <Rupee t={t} x={960} y={900 - Math.abs(w) * 10} r={130} feel="worry" lx={-w} ly={0.8} liftL={cl(-w) * 0.4} liftR={cl(w) * 0.4} a={w * 8} arms={0.5} />
    </Set>
  );
  const n = t < gr ? 3 : t < sh ? 3 + Math.floor(cl((t - gr) / 0.55) * 4) : 7 - Math.floor(cl((t - sh) / 0.5) * 5);
  const n2 = t < g2 ? 2 : 2 + Math.floor(cl((t - g2) / 0.6) * 5);
  const sw = pr(t, op, op + 0.55, eio);
  const pile = (x: number, y: number, k: number, c: 'gold' | 'paper') =>
    [...Array(k)].map((_, i) =>
      c === 'gold' ? (
        <g key={i} transform={`translate(${x + (i % 2 ? 4 : -4)} ${y - i * 21})`}>
          <ellipse rx={66} ry={20} cy={9} fill="#c97f10" stroke={INKY} strokeWidth={5} />
          <ellipse rx={66} ry={20} fill="url(#cGold)" stroke={INKY} strokeWidth={5} />
        </g>
      ) : (
        <g key={i} transform={`translate(${x + (i % 2 ? 6 : -6)} ${y - i * 19}) rotate(${i % 2 ? 2 : -3})`}>
          <rect x={-74} y={-10} width={148} height={20} rx={5} fill="#fffaf0" stroke={INKY} strokeWidth={5} />
          <rect x={-72} y={-8} width={32} height={16} fill={CR} />
        </g>
      ),
    );
  const board = () => (
    <Set t={t} id="ledger" v={knock(knock(fly(t, [[when, 560, 620, 1.45], [sh, 560, 620, 1.4], [li - 0.1, 600, 620, 1.36], [li + 0.4, 1340, 620, 1.4], [op, 1370, 640, 1.42], [g2 + 0.35, 1360, 640, 1.44], [LE(13) - 0.25, 960, 610, 1.03]]), t, de, 12), t, cr, 12)}>
      <Peek t={t} id="s13b" x={820} y={350} gh={300} lx={0.2} />
      {pile(520, 388, n, 'gold')}
      {t > li && pile(1400, 398, n2, 'paper')}
      <TAcc t={t} a={when} x={520} y={620} title="An asset" hot={t > li ? 0 : t > sh ? 1 : t > gr ? -1 : 0}>
        {t > gr && <Seat x={-160} y={70} plus c={DR} s={popIn(t, gr) * (1 + 0.25 * hop(t, de, 1))} />}
        {t > sh && <Seat x={160} y={70} c={CR} s={popIn(t, sh) * (1 + 0.25 * hop(t, cr, 1))} />}
      </TAcc>
      <TAcc t={t} a={li} x={1400} y={620} title="Liabilities, capital" hot={t > g2 ? 1 : 0}>
        {/* empty until "opposite": a paused frame must never show the wrong side */}
        {t > op && <Seat x={mix(60, 160, sw)} y={70} plus c={CR} s={popIn(t, op) * (1 + 0.3 * hop(t, g2, 1) + 0.25 * hop(t, c2, 1))} />}
        {t > op && <Seat x={mix(-60, -160, sw)} y={70} c={DR} s={popIn(t, op)} />}
      </TAcc>
      <Man t={t} id="nanipoint" x={940} y={1064} gh={540} mood="calm" lx={t > li ? 0.7 : -0.4} flip={t < li} a={sn(t, 1.6) * 1.4} />
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s13" shots={[{a: 0, C: ask}, {a: when, C: board, how: 'left'}]} />
      <Big t={t} a={wd(13, 'which') - 0.05} b={when} x={960} y={150} s={130} c={ROSE}>WHICH FOOT?</Big>
      <Big t={t} a={gr} b={sh - 0.05} x={620} y={970} s={104} c={DR}>it grows</Big>
      <Big t={t} a={sh} b={li} x={620} y={970} s={104} c={CR}>it shrinks</Big>
      <Big t={t} a={op} b={g2} x={1140} y={970} s={104} c={ROSE}>opposite!</Big>
    </g>
  );
};
const Seat: React.FC<{x: number; y: number; plus?: boolean; c: string; s?: number}> = ({x, y, plus, c, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={66} fill={plus ? '#fff' : '#efe6f3'} stroke={c} strokeWidth={13} />
    <path d={plus ? 'M-34 0H34M0 -34V34' : 'M-34 0H34'} stroke={INKY} strokeWidth={18} strokeLinecap="round" />
  </g>
);

/* 14  Machine: debit, one and a half lakh. Cash: credit, one and a half lakh. One transaction, both sides, equal amounts. That is double entry. The hopping stops. */
const S14: React.FC<T> = ({t}) => {
  const de = wd(14, 'debit') - 0.05,
    la = wd(14, 'lakh', 1),
    ca = wd(14, 'Cash') - 0.15,
    cr = wd(14, 'credit') - 0.05,
    lb = wd(14, 'lakh', 2),
    one = wd(14, 'transaction') - 0.35,
    both = wd(14, 'both') - 0.05,
    eq = wd(14, 'equal') - 0.05,
    dbl = wd(14, 'That') - 0.15,
    hp = wd(14, 'hopping'),
    st = wd(14, 'stops') - 0.05;
  const link = pr(t, one, one + 0.45);
  const cafe = () => (
    <Set t={t} id="cafe" v={knock(knock(fly(t, [[L(14) - 0.4, 640, 620, 1.2], [la, 620, 560, 1.36], [ca, 640, 570, 1.3], [ca + 0.4, 1280, 580, 1.25], [lb, 1300, 560, 1.36], [one + 0.3, 960, 580, 1.05], [dbl, 960, 570, 1.1]]), t, la - 0.2, 16), t, lb - 0.2, 16)}>
      <Machine t={t} x={560} y={1020} s={0.72} mood={t > la ? 'proud' : 'calm'} lx={0.2} ly={-0.8} />
      <CashBox t={t} x={1370} y={1010} s={0.85} mood={t > lb ? 'calm' : 'worry'} ly={-0.8} />
      <TAcc t={t} a={L(14) - 0.15} x={560} y={400} title="Machine" hot={t > de && t < ca ? -1 : t > eq ? -0.7 : 0} entries={[{side: -1, text: '₹1,50,000', a: la - 0.3, row: 0.6}]} />
      <TAcc t={t} a={ca} x={1370} y={400} title="Cash" hot={t > cr && t < one ? 1 : t > eq ? 0.7 : 0} entries={[{side: 1, text: '₹1,50,000', a: lb - 0.3, row: 0.6}]} />
      {t > one && (
        <g>
          <Dots n={34} c={ROSE} p={link} d={(q) => [mix(400, 1530, q), 512 + Math.sin(q * Math.PI) * 150]} />
        </g>
      )}
      <Man t={t} id="guilty" x={965} y={1000} gh={520} mood="worry" lx={sn(t, 2.6)} />
      {t > both && <Print x={400} y={544} s={0.72 * popIn(t, both)} side={-1} />}
      {t > both && <Print x={1530} y={544} s={0.72 * popIn(t, both + 0.1)} side={1} />}
      {t > eq && (
        <g transform={`translate(965 330) scale(${popIn(t, eq)})`}>
          <circle r={74} fill={ROSE} stroke="#fff" strokeWidth={10} />
          <path d="M-34 -16H34M-34 16H34" stroke="#fff" strokeWidth={17} strokeLinecap="round" />
        </g>
      )}
    </Set>
  );
  const land = 4,
    per = (st + 0.1 - dbl) / land, // four hops, the last one lands on "stops"
    k = Math.min((t - dbl) / per, land),
    n = Math.floor(k),
    f = k - n,
    down = pr(t, dbl + land * per, dbl + land * per + 0.16, back),
    X = (i: number) => 960 - (land - i) * 150;
  const beach = () => (
    <Set t={t} id="beach" v={knock(fly(t, [[dbl, 760, 610, 1.18], [hp, 940, 610, 1.24], [LE(14) + 0.6, 960, 630, 1.32]]), t, st, 14)}>
      <Peek t={t} id="s14b" x={262} y={318} gh={300} a={-8} lx={0.9} />
      {[...Array(n + 1)].map((_, i) => <Print key={i} x={X(i) + 16} y={986} s={0.95} side={1} a={90} flat={0.5} />)}
      {down > 0 && <Print x={X(land) + 26} y={938} s={0.95 * down} side={-1} a={90} flat={0.5} />}
      <Rupee t={t} view="side" x={X(n) + f * 150} y={970} r={128} tuck={1 - down} up={down > 0 ? hop(t, st + 0.12, 40) : Math.sin(f * Math.PI) * 130} feel={down > 0.5 ? 'glad' : 'tired'} arms={down > 0.5 ? 0.6 : 0.4} a={down > 0 ? 0 : mix(-6, 6, f)} />
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s14" shots={[{a: 0, C: cafe}, {a: dbl, C: beach, how: 'left'}]} />
      <Card t={t} a={one} b={dbl} x={960} y={66} s={56} c={ROSE}>one transaction, equal amounts</Card>
      <Big t={t} a={wd(14, 'double') - 0.08} x={960} y={170} s={170} c={ROSE}>DOUBLE ENTRY</Big>
    </g>
  );
};
const WEEK: [string, number][] = [['Money in', 300000], ['Machine', 150000], ['Furniture', 60000], ['Beans, cups', 40000]];
/* 15  They walk through the whole week, left and right, left and right. Then they count the cash. The books say fifty thousand. The box says forty-five. */
const S15: React.FC<T> = ({t}) => {
  const l1 = wd(15, 'left', 1) - 0.05,
    r1 = wd(15, 'right', 1) - 0.05,
    l2 = wd(15, 'left', 2) - 0.05,
    r2 = wd(15, 'right', 2) - 0.05,
    then = wd(15, 'Then') - 0.15,
    cnt = wd(15, 'count') - 0.1,
    bk = wd(15, 'books') - 0.1,
    ff = wd(15, 'fifty') - 0.05,
    bx = wd(15, 'box') - 0.1,
    f5 = wd(15, 'forty-five') - 0.05,
    when = [wd(15, 'whole') - 0.1, wd(15, 'week') - 0.1, l1, r1];
  const beach = () => {
    const q = pr(t, L(15) - 0.35, then + 0.4, lin),
      X = mix(560, 1130, q),
      b = (k: number) => hops(t, 0.3, 14, k);
    return (
      <Set t={t} id="beach" v={fly(t, [[L(15) - 0.4, 760, 610, 1.2], [then + 0.4, 1160, 610, 1.24]])}>
        {[...Array(18)].map((_, i) => {
          const x = 130 + i * 74,
            side = (i % 2 ? 1 : -1) as 1 | -1;
          return x < X - 40 ? <Print key={i} x={x} y={side < 0 ? 946 : 990} s={0.72} side={side} a={90} flat={0.5} /> : null;
        })}
        <Man t={t} id="guilty" x={X - 520} y={985 - b(0.3)} gh={540} mood="worry" lx={0.8} a={sn(t, 0.6) * 2.5} />
        <Man t={t} id="accuse" x={X - 250} y={985 - b(0.6)} gh={540} mood="calm" lx={0.9} a={sn(t, 0.6, 0.2) * 2} />
        <Rupee t={t} view="side" x={X + 20} y={985} r={84} go={1} pace={1.45} feel="glad" />
        <Man t={t} id="nanipoint" x={X + 270} y={985 - b(0.1)} gh={540} mood="calm" lx={0.8} a={sn(t, 0.6, 0.4) * 2} />
        <Cat t={t} x={X + 460} y={990 - b(0.8)} s={0.75} lx={0.8} />
      </Set>
    );
  };
  const C = ['10', '20', '30', '40', '45'];
  const counter = () => (
    <Set t={t} id="counter" v={knock(knock(fly(t, [[then, 960, 640, 1.5], [bk - 0.1, 960, 640, 1.4], [bk + 0.3, 620, 620, 1.42], [bx - 0.05, 640, 620, 1.42], [bx + 0.3, 1330, 620, 1.42], [f5 + 0.5, 1300, 620, 1.42], [LE(15) + 0.2, 960, 580, 1.08]]), t, ff, 10), t, f5, 10)}>
      <Behind id="s15b">
        <Man t={t} id="nanilook" x={1120} y={1140} gh={760} mood="calm" lx={-0.4} ly={0.9} />
        <Man t={t} id="gasp" x={760} y={1190} gh={740} mood="worry" lx={0.4} ly={0.7} />
        <Man t={t} id="guilty" x={1800} y={1200} gh={740} mood="worry" lx={-0.9} ly={0.3} />
      </Behind>
      <Book t={t} x={400} y={816} s={1.05} mood={t > bk ? 'sly' : 'calm'} lx={0.9} />
      <CashBox t={t} x={1480} y={816} s={0.95} mood={t > bx ? 'sly' : 'calm'} lx={-0.9} />
      {C.map((c, i) => {
        const a = cnt - 0.1 + i * 0.2,
          r = i === 4 ? 34 : 48,
          x = [720, 834, 948, 1062, 1160][i];
        return (
          <g key={c}>
            <Mini t={t} x={x} y={830} r={r} seed={i} feel={i === 4 ? 'worry' : 'calm'} lx={sn(t, 2, i * 0.2)} up={hop(t, a, 60)} />
            {t > a && t < bk + 0.2 && <g transform={`translate(${x} ${616 - (i === 4 ? -26 : 0)}) scale(${popIn(t, a)})`}><circle r={38} fill={PAPER} stroke={INKY} strokeWidth={5} /><Say x={0} y={0} s={38}>{c}</Say></g>}
          </g>
        );
      })}
      <Big t={t} a={ff} x={400} y={440} s={92} c={DR}>₹50,000</Big>
      <Big t={t} a={f5} x={1440} y={470} s={92} c={ROSE}>₹45,000</Big>
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s15" shots={[{a: 0, C: beach}, {a: then, C: counter, how: 'left'}]} />
      {t < then + 0.1 && WEEK.map(([name, n], i) => {
        const p = popIn(t, when[i]);
        return p > 0 ? (
          <g key={name} transform={`translate(${248 + i * 475} 128) scale(${p * (1 - pr(t, then - 0.1, then + 0.1))})`}>
            <rect x={-222} y={-88} width={444} height={176} rx={24} fill={PAPER} stroke={INKY} strokeWidth={6} />
            <Say x={0} y={-48} s={42}>{name}</Say>
            <Say x={0} y={30} s={50} c={ROSE}>{inr(n)}</Say>
            <Print x={-176} y={40} s={0.62} side={-1} />
            <Print x={176} y={40} s={0.62} side={1} />
          </g>
        ) : null;
      })}
      <Big t={t} a={l1} b={r1 + 0.12} x={330} y={1010} s={92} c={DR}>LEFT</Big>
      <Big t={t} a={r1} b={l2 + 0.12} x={1560} y={1010} s={92} c={CR}>RIGHT</Big>
      <Big t={t} a={l2} b={r2 + 0.12} x={330} y={1010} s={92} c={DR}>LEFT</Big>
      <Big t={t} a={r2} b={then} x={1560} y={1010} s={92} c={CR}>RIGHT</Big>
      <Card t={t} a={cnt} b={bk} x={960} y={980} s={54}>thousand rupees</Card>
      <Big t={t} a={f5 + 0.55} x={960} y={190} s={120} c={ROSE}>₹5,000 ?</Big>
    </g>
  );
};

/* 16  One step was never written down. The waiter stops breathing. But look at the footprints again. Small, with a heart on each heel. */
const S16: React.FC<T> = ({t}) => {
  const nev = wd(16, 'never') - 0.1,
    wai = wd(16, 'waiter') - 0.3,
    br = wd(16, 'breathing') - 0.2,
    but = wd(16, 'But') - 0.12,
    foot = wd(16, 'footprints'),
    small = wd(16, 'Small') - 0.15,
    ht = wd(16, 'heart') - 0.05,
    heel = wd(16, 'heel');
  const rows: [string, number][] = [['Machine', 150000], ['Furniture', 60000], ['Beans, cups', 40000]];
  const book = () => (
    <Set t={t} id="ledger" v={fly(t, [[L(16) - 0.4, 960, 620, 1.08], [nev, 960, 660, 1.12], [wai, 960, 720, 1.18]])}>
      <Peek t={t} id="s16l" x={660} y={334} gh={300} lx={0.6} ly={0.7} />
      {rows.map(([n, a], i) => (
        <g key={n}>
          <g transform={`translate(520 ${490 + i * 122})`}>
            <rect x={-330} y={-46} width={660} height={92} rx={16} fill="#eaf4ff" stroke={DR} strokeWidth={6} />
            <Print x={-286} y={6} s={0.5} side={-1} a={-8} />
            <Say x={-240} y={0} s={36} anchor="start">{n}</Say>
            <Say x={304} y={0} s={46} anchor="end">{inr(a)}</Say>
          </g>
          <g transform={`translate(1400 ${490 + i * 122})`}>
            <rect x={-330} y={-46} width={660} height={92} rx={16} fill="#fff3da" stroke={CR} strokeWidth={6} />
            <Print x={286} y={6} s={0.5} side={1} a={8} />
            <Say x={-304} y={0} s={36} anchor="start">Cash</Say>
            <Say x={240} y={0} s={46} anchor="end">{inr(a)}</Say>
          </g>
        </g>
      ))}
      {[520, 1400].map((x) => (
        <g key={x} transform={`translate(${x} 866) scale(${1 + 0.03 * sn(t, 0.7)})`}>
          <rect x={-330} y={-52} width={660} height={104} rx={16} fill="#fff" stroke={ROSE} strokeWidth={8} strokeDasharray="26 18" strokeDashoffset={-t * 40} opacity={popIn(t, nev - 0.3, 0.2)} />
          {t > nev && <Say x={0} y={0} s={64 * popIn(t, nev)} c={ROSE}>?</Say>}
        </g>
      ))}
    </Set>
  );
  const blue = pr(t, br - 0.2, but + 0.2, lin);
  const cafe = () => (
    <Set t={t} id="cafe" v={fly(t, [[wai, 960, 560, 1.3], [br, 960, 430, 2], [but + 0.4, 960, 400, 2.5]])}>
      <Cat t={t} x={1330} y={1000} s={0.9} lx={-0.9} ly={-0.6} />
      <Man t={t} id="guilty" x={960} y={1010 + blue * 6} gh={780} mood={t > br ? 'shock' : 'worry'} lx={0} ly={-blue * 0.6} tint={blue} sq={-0.02 * blue} a={Math.sin(t * 46) * 0.7 * blue} />
    </Set>
  );
  const g = pr(t, but, small, lin);
  const pantry = () => (
    <Set t={t} id="pantry" v={fly(t, [[but, 700, 800, 1.45], [small, 1100, 780, 1.6]])}>
      <Peek t={t} id="s16p" x={960} y={556} gh={300} ly={0.8} />
      <Crime t={t} />
      <Man t={t} id="nanilook" x={mix(1060, 1540, g)} y={1020} gh={640} mood="calm" lx={-0.6} ly={0.9} a={sn(t, 1) * 1.5} />
      <Magnifier id="s16m" x={mix(700, 1180, g)} y={mix(930, 850, g)} s={0.72} a={-58}>
        <g transform={`rotate(72) translate(0 ${((t * 110) % 150) - 75})`}>
          {[-1, 0, 1].map((k) => <g key={k}><ShoePrint x={-40} y={k * 150} s={0.8} side={-1} /><ShoePrint x={40} y={k * 150 + 75} s={0.8} side={1} /></g>)}
        </g>
      </Magnifier>
      <Cat t={t} x={330} y={870} s={0.75} mood={t > foot ? 'smug' : 'calm'} cocoa paw={0.9 + 0.1 * sn(t, 0.4)} />
    </Set>
  );
  const glow = t > ht ? 1 + 0.5 * sn(t, 0.6) : 0;
  const near = () => (
    <Set t={t} id="pantry" v={fly(t, [[small, 960, 860, 1.9], [LE(16) + 0.6, 960, 900, 2.3]])}>
      <Peek t={t} id="s16q" x={960} y={556} gh={300} />
      <Trail x0={960} y0={1130} x1={960} y1={800} n={6} s0={0.8} s1={0.5} gap={60} />
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s16" shots={[{a: 0, C: book}, {a: wai, C: cafe}, {a: but, C: pantry, how: 'down'}, {a: small, C: near}]} />
      {t > small && (
        <g>
          <Magnifier id="s16n" x={960} y={mix(1500, 500, pr(t, small, small + 0.4, back))} s={mix(2.2, 2.7, pr(t, ht - 0.2, heel))} a={-38}>
            <rect x={-500} y={-500} width={1000} height={1000} fill="#f5e6cf" />
            <path d="M-500 120H500M-40 -500V500" stroke="#dcc6a4" strokeWidth={8} />
            <g transform={`translate(0 ${mix(30, -60, pr(t, ht - 0.2, heel))}) scale(${mix(2.9, 3.7, pr(t, ht - 0.2, heel))})`}>
              <ShoePrint x={-52} y={18} s={1} side={-1} a={-5} glow={glow} />
              <ShoePrint x={52} y={-14} s={1} side={1} a={5} glow={glow} />
            </g>
          </Magnifier>
          {t > ht && [0, 1, 2, 3].map((i) => { const q = cl((t - ht - i * 0.18) / 1.3); return q > 0 && q < 1 ? <Heart key={i} x={[300, 440, 1500, 1660][i]} y={620 - q * 420} s={1.6 * (1 - q)} /> : null; })}
        </g>
      )}
      <Card t={t} a={br} b={but} x={1500} y={230} s={64} c={DR}>. . .</Card>
      <Big t={t} a={small + 0.05} b={ht + 0.4} x={300} y={240} s={120} c={ROSE} r={-4}>small</Big>
      <Big t={t} a={ht} x={1580} y={880} s={120} c={ROSE} r={4}>a heart!</Big>
    </g>
  );
};

/* 17  Nani looks at the waiter's shoes. Enormous. No hearts. Then, slowly, everybody looks at the owner's lovely new shoes. */
const S17: React.FC<T> = ({t}) => {
  const wsh = wd(17, 'shoes', 1) - 0.1,
    en = wd(17, 'Enormous') - 0.1,
    no = wd(17, 'No') - 0.1,
    then = wd(17, 'Then') - 0.15,
    slow = wd(17, 'slowly'),
    ev = wd(17, 'everybody'),
    own = wd(17, "owner's") - 0.1,
    sh = wd(17, 'shoes', 2) - 0.05;
  const look = () => (
    <Set t={t} id="cafe" v={fly(t, [[L(17) - 0.4, 900, 520, 1.4], [wsh - 0.2, 860, 620, 1.35], [en, 760, 880, 2.1]])}>
      <Man t={t} id="guilty" x={720} y={1000} gh={760} mood="worry" lx={0.7} ly={0.6} />
      <Man t={t} id="nanilook" x={1130} y={1010} gh={700} mood="calm" lx={-0.8} ly={mix(0, 1, pr(t, L(17), wsh))} a={-pr(t, L(17), wsh) * 5} />
    </Set>
  );
  const lift = pr(t, no, no + 0.4, back);
  const huge = () => (
    <Set t={t} id="cafe" v={knock(fly(t, [[en, 900, 760, 1.5], [en + 0.3, 960, 700, 1.15], [then, 960, 690, 1.2]]), t, en + 0.12, 26)}>
      <BigShoe x={mix(820, 690, lift)} y={1010 + mix(-500, 0, pr(t, en - 0.1, en + 0.12, ei))} s={1.25} />
      <Cat t={t} x={1500} y={1016} s={1.05} lx={-0.8} mood={t < no ? 'shock' : 'calm'} />
      {t > no && <Sole x={1320} y={mix(1500, 640, lift)} s={1.1} a={8 + sn(t, 1.4) * 2} his />}
      {t > no + 0.35 && (
        <g transform={`translate(1640 400) scale(${popIn(t, no + 0.35)})`}>
          <Heart x={0} y={0} s={2.6} c="#d9cfdd" />
          <path d="M-96 84L96 -84" stroke="#fff" strokeWidth={38} strokeLinecap="round" />
          <path d="M-96 84L96 -84" stroke={INKY} strokeWidth={20} strokeLinecap="round" />
        </g>
      )}
    </Set>
  );
  const turn = (a: number) => mix(-0.8, 1, pr(t, a, a + 0.45, eio));
  const down = pr(t, own + 0.3, sh);
  const heads = () => (
    <Set t={t} id="cafe" v={fly(t, [[then, 560, 560, 1.4], [slow + 0.2, 700, 580, 1.3], [ev + 0.2, 960, 600, 1.12], [own + 0.1, 1420, 520, 1.6], [own + 0.35, 1440, 540, 1.65], [sh, 1500, 960, 2.6]])}>
      <Machine t={t} x={270} y={960} s={0.86} mood="calm" lx={turn(slow - 0.2)} ly={0.5 + 0.4 * down} steam={0.1} />
      <Man t={t} id="guilty" x={640} y={1000} gh={740} mood="worry" lx={turn(slow + 0.15)} ly={0.4 + 0.4 * down} />
      <Man t={t} id="nanilook" flip={t > slow + 0.55} x={mix(960, 980, pr(t, slow + 0.5, slow + 0.7))} y={1006 - hop(t, slow + 0.45, 14, 0.25)} gh={680} mood="calm" lx={t > slow + 0.55 ? 0.7 : -0.7} ly={0.6} />
      <Cat t={t} x={1220} y={1020} s={0.95} lx={turn(ev)} ly={0.4} />
      <Man t={t} id="shoes" x={1520} y={1010} gh={740} mood="worry" lx={t > sh ? 0.6 : 0} ly={0.8} a={sn(t, 1.6)} />
    </Set>
  );
  const cl0 = sh + 0.3,
    hide = pr(t, cl0 + 0.5, cl0 + 1.0, eio);
  const close = () => (
    <Set t={t} id="cafe" v={fly(t, [[cl0, 1000, 800, 1.35], [LE(17) + 1.2, 980, 820, 1.55]])}>
      {[0, 1, 2].map((i) => <ShoePrint key={i} x={330 + i * 190} y={i % 2 ? 1022 : 972} s={0.95} side={i % 2 ? 1 : -1} a={90} flat={0.5} glow={1} />)}
      <RoseShoe x={mix(1330, 1090, hide)} y={990} s={0.92} />
      <RoseShoe x={1060} y={1030} s={1} a={hop(t, cl0 + 0.1, 16, 0.5)} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1400 + i * 60} ${760 - i * 30 + sn(t, 1.5, i * 0.3) * 8})`}><path d="M0 -34L8 -8L34 0L8 8L0 34L-8 8L-34 0L-8 -8Z" fill="#fff" stroke={ROSE} strokeWidth={5} transform={`scale(${0.7 + 0.4 * Math.abs(sn(t, 1.1, i * 0.4))})`} /></g>)}
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s17" shots={[{a: 0, C: look}, {a: en, C: huge}, {a: then, C: heads, how: 'left'}, {a: cl0, C: close}]} />
      <Big t={t} a={en} b={no + 0.1} x={1180} y={190} s={150} c={NAVY}>ENORMOUS</Big>
      <Big t={t} a={no + 0.3} b={then} x={960} y={150} s={120} c={ROSE}>no hearts</Big>
    </g>
  );
};

/* 18  Thursday! They came to the door, and she paid from the box. Money an owner takes for herself is called drawings. Drawings: debit, five thousand. Cash: credit, five thousand. Her capital shrinks, and the scale stays level. */
const S18: React.FC<T> = ({t}) => {
  const door = wd(18, 'door') - 0.1,
    paid = wd(18, 'and', 1) - 0.1,
    bx = wd(18, 'paid'),
    mon = wd(18, 'Money') - 0.12,
    take = wd(18, 'takes') - 0.1,
    dr1 = wd(18, 'drawings', 1) - 0.1,
    dr2 = wd(18, 'Drawings', 2) - 0.15,
    f1 = wd(18, 'five', 1),
    ca = wd(18, 'Cash') - 0.15,
    f2 = wd(18, 'five', 2),
    her = wd(18, 'Her') - 0.15,
    shr = wd(18, 'shrinks') - 0.1,
    sca = wd(18, 'scale') - 0.1,
    lev = wd(18, 'level') - 0.1;
  const op = pr(t, door + 0.25, door + 0.6, back);
  const street = () => (
    <Set t={t} id="street" v={fly(t, [[L(18) - 0.4, 960, 560, 1.1], [door + 0.3, 940, 660, 1.25], [bx, 940, 670, 1.3]])}>
      <Peek t={t} id="s18w" who="relief" show={420} x={440} y={784} gh={470} mood="happy2" lx={0.9} />
      <Man t={t} id="welcome" x={760} y={1010 - hop(t, door + 0.4, 50)} gh={620} mood={t > door ? 'laugh' : 'happy2'} lx={0.7} ly={0.5} />
      <ShoeBox x={835} y={1060 - hop(t, L(18) + 0.2, 40, 0.25)} s={1.5} open={op}>
        <g transform={`translate(0 ${-60 - op * 170})`} opacity={op > 0.02 ? 1 : 0}>
          <g fill="#ffd23a" opacity={0.7 * op}>{[...Array(9)].map((_, i) => <path key={i} d="M-12 0L0 -210L12 0Z" stroke="none" transform={`rotate(${-80 + i * 20 + sn(t, 3) * 5})`} />)}</g>
          <RoseShoe x={-36} y={24} s={0.5} leg={false} />
          <RoseShoe x={20} y={50} s={0.5} leg={false} />
        </g>
      </ShoeBox>
    </Set>
  );
  const pay = pr(t, bx - 0.15, bx + 0.6);
  const counter = () => (
    <Set t={t} id="counter" v={fly(t, [[paid, 900, 620, 1.3], [mon, 960, 640, 1.42]])}>
      <Behind id="s18b">
        <Man t={t} id="welcome" x={900} y={1160} gh={740} mood="happy2" lx={0.4} ly={0.7} />
        <Man t={t} id="relief" x={1640} y={1200} gh={740} mood="calm" lx={-0.8} />
      </Behind>
      <CashBox t={t} x={560} y={812} s={0.9} open={pr(t, paid, paid + 0.3, back)} mood="worry" lx={0.8} />
      <Mini t={t} x={mix(600, 1120, pay)} y={mix(700, 850, pay)} r={42} seed={4} feel="shock" up={Math.sin(pay * 3.14) * 40} />
      <g transform="translate(1330 812) rotate(-3)" stroke={INKY} strokeWidth={5} strokeLinejoin="round">
        <path d="M-120 -250H120V0l-24 -14l-24 14l-24 -14l-24 14l-24 -14l-24 14l-24 -14l-24 14l-24 -14l-24 14Z" fill="url(#cPaper)" />
        <Say x={0} y={-214} s={40} c={ROSE}>BILL</Say>
        <Say x={0} y={-150} s={34}>shoes</Say>
        <Say x={0} y={-84} s={48}>₹5,000</Say>
      </g>
    </Set>
  );
  const tk = pr(t, take, take + 0.6);
  const cafe = () => (
    <Set t={t} id="cafe" v={fly(t, [[mon, 960, 640, 1.2], [take + 0.5, 900, 640, 1.3], [dr2, 960, 620, 1.18]])}>
      <Man t={t} id="relief" x={1700} y={990} gh={640} mood="happy2" lx={-0.7} />
      <Man t={t} id="shoes" x={600} y={1010} gh={720} mood={t > dr1 ? 'worry' : 'calm'} lx={t > dr1 ? 0.5 : 0.2} ly={0.6} />
      <Shop t={t} x={1240} y={1000} s={1.2} mood={t > take ? 'worry' : 'calm'} lx={-0.8} armL={Math.sin(tk * 3.14)} />
      <Mini t={t} x={mix(1060, 800, tk)} y={1010} r={56} seed={4} feel="worry" lx={0.5} up={Math.sin(tk * 3.14) * 240} />
      <Cat t={t} x={330} y={1010} s={0.85} lx={0.8} mood="smug" />
    </Set>
  );
  const book = () => (
    <Set t={t} id="ledger" v={knock(knock(fly(t, [[dr2, 600, 640, 1.35], [f1, 520, 640, 1.42], [ca, 560, 640, 1.38], [ca + 0.4, 1350, 640, 1.38], [f2, 1400, 640, 1.42], [her - 0.05, 960, 620, 1.05]]), t, f1, 14), t, f2, 14)}>
      <Peek t={t} id="s18l" who="relief" show={400} x={mix(720, 1190, pr(t, ca, ca + 0.1))} y={340} gh={300} mood="calm" />
      <TAcc t={t} a={dr2 - 0.1} x={500} y={650} title="Drawings" hot={t < ca ? -1 : -0.5} entries={[{side: -1, text: '₹5,000', a: f1 - 0.2, row: 0.6}]}>
        {t > f1 && <Print x={-160} y={150} s={0.7 * popIn(t, f1)} side={-1} />}
      </TAcc>
      <TAcc t={t} a={ca} x={1420} y={650} title="Cash" hot={1} entries={[{side: 1, text: '₹5,000', a: f2 - 0.2, row: 0.6}]}>
        {t > f2 && <Print x={160} y={150} s={0.7 * popIn(t, f2)} side={1} />}
      </TAcc>
      <Rupee t={t} x={960} y={1000} r={92} feel="glad" liftL={0.5 * hop(t, f1 - 0.3, 1, 0.4)} liftR={0.5 * hop(t, f2 - 0.3, 1, 0.4)} />
    </Set>
  );
  const q = pr(t, shr, shr + 0.6),
    five = q > 0.12 ? 5000 : 0;
  const hall = () => (
    <Set t={t} id="scalehall" v={fly(t, [[her, 960, 590, 1.12], [shr + 0.4, 960, 600, 1.18], [sca, 960, 580, 1.06], [LE(18) + 0.6, 960, 570, 1.12]])}>
      <Man t={t} id="relief" x={1790} y={1010} gh={560} mood="happy2" lx={-0.8} />
      <Man t={t} id="shoes" x={120} y={1010} gh={560} mood="calm" lx={0.6} ly={0.3} />
      <Balance t={t} x={960} y={1010} left={ASSETS.map((b) => (b.name === 'Cash' ? {...b, n: 50000 - five} : b))} right={CLAIMS.map((b) => (b.name === 'Capital' ? {...b, n: 200000 - five} : b))} />
      {q > 0 && q < 1 && [520, 1400].map((x) => (
        <g key={x} transform={`translate(${x + (x < 900 ? -1 : 1) * q * 330} ${620 - Math.sin(q * 3) * 160}) rotate(${q * (x < 900 ? -50 : 50)})`} opacity={1 - pr(t, shr + 0.45, shr + 0.6)}>
          <rect x={-120} y={-30} width={240} height={60} rx={10} fill={x < 900 ? '#ffd86b' : '#ffd3a1'} stroke={INKY} strokeWidth={5} />
          <Say x={0} y={0} s={40}>- ₹5,000</Say>
        </g>
      ))}
    </Set>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="s18" shots={[{a: 0, C: street}, {a: paid, C: counter, how: 'left'}, {a: mon, C: cafe, how: 'left'}, {a: dr2, C: book, how: 'up'}, {a: her, C: hall, how: 'down'}]} />
      <Day t={t} a={L(18) - 0.1} b={paid} x={1560} y={210} s={1.25} r={5}>THURSDAY</Day>
      <Big t={t} a={bx} b={mon} x={1400} y={150} s={130} c={ROSE}>₹5,000</Big>
      <Big t={t} a={dr1} b={dr2} x={1240} y={120} s={140} c={ROSE}>DRAWINGS</Big>
      <Card t={t} a={take} b={dr2} x={1240} y={248} s={46}>what the owner takes for herself</Card>
      <Card t={t} a={sca} x={492} y={1000} s={58} c="#1553a8">₹2,95,000</Card>
      <Card t={t} a={sca + 0.12} x={1428} y={1000} s={58} c="#8a4b00">₹2,95,000</Card>
      <Big t={t} a={lev} x={960} y={110} s={130} c={ROSE}>LEVEL!</Big>
    </g>
  );
};

/* 19  Sunday. The doors open, and Nani is the first customer to pay. Cash: debit. Sales: credit. So if your money goes missing, look for the other footprint. And check your shoes. */
const S19: React.FC<T> = ({t}) => {
  const op = wd(19, 'open'),
    nan = wd(19, 'Nani') - 0.2,
    pay = wd(19, 'pay') - 0.1,
    ca = wd(19, 'Cash') - 0.3,
    de = wd(19, 'debit') - 0.05,
    sa = wd(19, 'Sales') - 0.1,
    cr = wd(19, 'credit') - 0.05,
    so = wd(19, 'So') - 0.15,
    foot = wd(19, 'footprint') - 0.15,
    chk = wd(19, 'And', 2) - 0.1,
    sh = wd(19, 'shoes') - 0.05,
    rec = LE(19) + 0.75,
    end = rec + 3.6;
  const cut = pr(t, op - 0.1, op + 0.3, ei);
  const street = () => (
    <Set t={t} id="street" v={fly(t, [[L(19) - 0.4, 960, 540, 1.02], [op, 960, 640, 1.2], [nan + 0.4, 960, 660, 1.3]])}>
      <Man t={t} id="welcome" x={560} y={1010 - hop(t, op, 60)} gh={620} mood="laugh" lx={0.6} />
      <Man t={t} id="relief" x={1380} y={1010 - hop(t, op + 0.1, 60)} gh={680} mood="happy2" lx={-0.6} />
      <Cat t={t} x={1610} y={1016} s={0.9} lx={-0.7} mood="smug" />
      <g stroke={INKY} strokeWidth={5} strokeLinejoin="round">
        <path d={`M760 ${800 + cut * 190}Q860 ${840 + cut * 170} ${mix(958, 850, cut)} ${836 + cut * 180}V${872 + cut * 160}Q860 ${880 + cut * 150} 760 ${840 + cut * 170}Z`} fill="url(#cRose)" opacity={1 - pr(t, op + 0.9, op + 1.3)} />
        <path d={`M1180 ${800 + cut * 190}Q1080 ${840 + cut * 170} ${mix(958, 1080, cut)} ${836 + cut * 180}V${872 + cut * 160}Q1080 ${880 + cut * 150} 1180 ${840 + cut * 170}Z`} fill="url(#cRose)" opacity={1 - pr(t, op + 0.9, op + 1.3)} />
      </g>
      <Confetti t={t} a={op} x={700} y={620} n={60} />
      <Confetti t={t} a={op + 0.1} x={1240} y={620} n={60} seed={40} />
    </Set>
  );
  const pq = pr(t, pay - 0.2, pay + 0.5);
  const counter = () => (
    <Set t={t} id="counter" v={fly(t, [[nan, 900, 600, 1.2], [pay, 960, 640, 1.35], [ca, 1000, 640, 1.4]])}>
      <Behind id="s19b">
        <Man t={t} id="naniread" x={620} y={1150} gh={780} mood="happy2" lx={0.7} ly={0.3} />
        <Man t={t} id="relief" x={1050} y={1200} gh={720} mood="happy2" lx={-0.5} />
      </Behind>
      <Machine t={t} x={1540} y={812} s={0.86} mood="proud" steam={0.7} />
      <CashBox t={t} x={1130} y={840} s={0.62} open={t > pay - 0.2 ? pr(t, pay - 0.2, pay) * (1 - pr(t, pay + 0.5, pay + 0.7)) : 0} mood="happy2" lx={-0.6} />
      <Coffee t={t} x={600} y={850} s={0.95} />
      {pq < 1 && <Rupee t={t} x={mix(780, 1130, pq)} y={mix(836, 760, pq)} r={56} up={Math.sin(pq * 3.14) * 220} feel="glad" a={pq * 360} />}
    </Set>
  );
  const book = () => (
    <Set t={t} id="ledger" v={knock(knock(fly(t, [[ca - 0.1, 700, 640, 1.2], [de + 0.2, 660, 640, 1.26], [sa + 0.25, 1220, 640, 1.26], [so, 960, 620, 1.1]]), t, de, 12), t, cr, 12)}>
      <TAcc t={t} a={ca} x={520} y={640} title="Cash" hot={t > de ? -1 : 0}>
        {t > de && <Print x={-160} y={80} s={1.35 * popIn(t, de)} side={-1} />}
      </TAcc>
      <TAcc t={t} a={sa} x={1400} y={640} title="Sales" hot={t > cr ? 1 : 0}>
        {t > cr && <Print x={160} y={80} s={1.35 * popIn(t, cr)} side={1} />}
      </TAcc>
      <Rupee t={t} x={960} y={1000} r={98} feel="glad" arms={t > cr ? 0.9 : 0} />
    </Set>
  );
  const wq = pr(t, so - 0.2, chk + 0.4, lin);
  const floor = () => (
    <Set t={t} id="cafe" v={fly(t, [[so, 860, 700, 1.25], [foot, 1040, 760, 1.4], [chk + 0.3, 1100, 760, 1.45]])}>
      <Machine t={t} x={1600} y={840} s={0.5} mood="proud" />
      {[...Array(20)].map((_, i) => {
        const x = 150 + i * 72,
          side = (i % 2 ? 1 : -1) as 1 | -1,
          lost = i === 14 && t < foot;
        return x < mix(300, 1420, wq) || i <= 14 ? (lost ? <Say key={i} x={x} y={934} s={70} c={DR}>?</Say> : <Print key={i} x={x} y={side < 0 ? 934 : 984} s={0.85 * (i === 14 ? popIn(t, foot) * 1.25 : 1)} side={side} a={90} flat={0.5} />) : null;
      })}
      <Rupee t={t} view="side" x={mix(420, 1330, wq)} y={990} r={104} go={1} pace={1.8} feel={t > foot ? 'glad' : 'calm'} lx={0.8} ly={0.4} />
    </Set>
  );
  const kick = pr(t, chk + 0.1, sh, back);
  const shoe = () => (
    <Set t={t} id="cafe" v={knock(fly(t, [[chk, 700, 640, 1.2], [sh, 760, 640, 1.3], [rec + 0.5, 780, 630, 1.36]]), t, sh, 12)}>
      <Peek t={t} id="s19p" who="relief" show={420} x={470} y={582} gh={420} mood="happy2" lx={0.7} />
      <Man t={t} id="shoes" x={620} y={1010} gh={760} mood={t > sh ? 'laugh' : 'happy2'} lx={0.4} ly={0.7} />
      <Sole x={1180} y={mix(1400, 590, kick)} s={1.12} a={14 + sn(t, 1.2) * 4} glow={t > sh ? 1 + sn(t, 0.6) : 0} />
    </Set>
  );
  const walk = pr(t, end, end + 1.1, lin);
  return (
    <g>
      <Paint />
      <Shots t={t} id="s19" shots={[{a: 0, C: street}, {a: nan, C: counter, how: 'left'}, {a: ca - 0.1, C: book, how: 'up'}, {a: so, C: floor, how: 'down'}, {a: chk, C: shoe, how: 'left'}]} />
      <Day t={t} a={L(19) - 0.1} b={nan} x={960} y={190} s={1.3} r={-3}>SUNDAY</Day>
      <Big t={t} a={de} b={so} x={430} y={150} s={120} c={DR}>DEBIT</Big>
      <Big t={t} a={cr} b={so} x={1490} y={150} s={120} c={CR}>CREDIT</Big>
      <Big t={t} a={foot} b={chk} x={960} y={190} s={110} c={DR}>the other footprint</Big>
      <Big t={t} a={sh} b={rec + 0.3} x={1400} y={985} s={84} c={ROSE}>check your shoes!</Big>
      <Recap t={t} a={rec} rows={['Assets = liabilities + capital', 'In every account: debit left, credit right', 'Assets grow on the debit side', 'Liabilities and capital grow on the credit side', 'Every transaction: both sides, equal amounts']} />
      {walk > 0 && (
        <g transform={`translate(${mix(420, 0, walk)} ${-hops(t, 0.26, 16) * (walk < 1 ? 1 : 0)})`}>
          <Man t={t} id="relief" x={1730} y={1034} gh={640} mood="happy2" lx={-0.2} ly={0.9} />
          <BigShoe x={1802} y={1044} s={0.33} rose leg={false} />
          <g transform="translate(3460 0) scale(-1 1)"><BigShoe x={1802} y={1058} s={0.33} rose leg={false} /></g>
        </g>
      )}
    </g>
  );
};
export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd3e1', 960, 560]},
  {C: S2, from: ['#9fcbe8', 960, 700]},
  {C: S3, from: ['#ffeeb0', 1140, 640]},
  {C: S4, from: ['#fff6e0', 960, 640]},
  {C: S5, from: ['#f9ab1c', 1300, 760]},
  {C: S6, k: 'zoom'},
  {C: S7, from: ['#cfe6f6', 520, 620]},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#ffd3e1', 1300, 480]},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#fff6e0', 960, 420]},
  {C: S12, k: 'zoom'},
  {C: S13, from: ['#ffe3a1', 1200, 900]},
  {C: S14, from: ['#ffd3e1', 1400, 640]},
  {C: S15, k: 'dis'},
  {C: S16, from: ['#fff6e0', 960, 200]},
  {C: S17, from: ['#ffd3e1', 960, 500]},
  {C: S18, from: ['#d81e5b', 960, 560]},
  {C: S19, k: 'zoom'},
];
