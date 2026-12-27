// "Twice as Fast, and Still Last"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Layer, Place, Poof, Recap, Sparks, back, cl, ei, eio, eo, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene} from '@kit';
import {Balloon, Cake, Card, Cone, Dial, Duck, Guest, HERS, HIS, Hud, Inside, Iris, KM, KT, LANE, NAVY, Near, OUT, Paint, Pose, Rider, River, STOPS, SUN, Sign, Slice, TX, Token, Toy, Txt, Whip, Wind, Word, cam, fix, heAt, lin, popIn, roadCam, sheAt, wedge} from './cast';

type T = {t: number};
const RS = 0.34, // riders on the river road
  GY = 985, // her lane is the far one, his is the near one
  BY = 1042;
const soft = (x: number) => x * x * (3 - 2 * x);

/** the red door of the house in the painting swings open; the party is behind it */
const Door: React.FC<{t: number; open: number; joy?: number}> = ({t, open, joy = 1}) => {
  if (open <= 0.01) return null;
  const w = 140 * Math.cos(open * 1.25);
  return (
    <g>
      <clipPath id="door">
        <rect x={1668} y={398} width={140} height={292} />
      </clipPath>
      <g clipPath="url(#door)">
        <rect x={1668} y={398} width={140} height={292} fill="#fff1c4" />
        <Glow x={1738} y={470} r={190} c="#ffffff" />
        <path d="M1660 430Q1700 470 1738 440T1816 430" stroke={HERS} strokeWidth={7} fill="none" />
        <Balloon t={t} x={1700} y={452} r={20} c="#5fb4ff" />
        <Balloon t={t} x={1782} y={470} r={20} c="#ff7f8a" seed={0.4} />
        <Guest t={t} i={1} x={1716} y={708} s={0.56} joy={joy} />
        <Guest t={t} i={2} x={1766} y={712} s={0.56} joy={joy} />
      </g>
      <path d={`M1808 398L${1808 - w} ${398 + open * 16}V${690 + open * 14}L1808 690Z`} fill="#d43440" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${1808 - w * 0.2} 424L${1808 - w * 0.8} ${428 + open * 10}V${528 + open * 4}L${1808 - w * 0.2} 526ZM${1808 - w * 0.2} 556L${1808 - w * 0.8} ${558 + open * 3}V${664 + open * 10}L${1808 - w * 0.2} 660Z`} fill="none" stroke="#9c1f2e" strokeWidth={3} />
    </g>
  );
};
/** a chequered line across the path */
const Line: React.FC<{x: number; y0?: number; y1?: number}> = ({x, y0 = 950, y1 = 1130}) => (
  <g>
    {[0, 1, 2, 3, 4, 5, 6, 7].flatMap((r) =>
      [0, 1].map((c) => {
        const h = (y1 - y0) / 8,
          sk = (y: number) => (y - y0) * -0.24;
        const X = x + c * 24,
          Y = y0 + r * h;
        return <path key={r + '-' + c} d={`M${X + sk(Y)} ${Y}h24L${X + 24 + sk(Y + h)} ${Y + h}h-24Z`} fill={(r + c) % 2 ? '#fff' : NAVY} opacity=".85" />;
      }),
    )}
  </g>
);

/* 0  He rode twice as fast ... she got there ten minutes before him. Nobody cheated. So what happened? */
const S0: React.FC<T> = ({t}) => {
  const back0 = wd(0, 'So') - 0.12,
    tt = t < back0 ? t : Math.max(0.2, back0 - (t - back0) * 3.6), // from here everything runs backwards
    rew = t > back0,
    there = wd(0, 'and') - 0.12,
    late = wd(0, 'him') + 0.05;
  const m = kf(tt, [[there, 30], [wd(0, 'there') + 0.1, 30], [wd(0, 'before') - 0.05, 37.5], [late, 40]], lin);
  const gate = () => {
    const v = cam(tt, [[0, 690, 720, 1.5], [0.8, 760, 700, 1.42], [3.3, 1130, 650, 1.18]]),
      k = tt - 0.35,
      bx = 640 + k * 880,
      gx = 640 + k * 440;
    return (
      <g>
        <Place id="start" v={v} d={1} />
        <Layer v={v}>
          <Line x={668} />
          <Rider t={t} who="girl" x={gx} y={1004} s={0.45} d={gx} feel="calm" />
          <Wind t={t} x={bx - 190} y={1040} l={420} h={420} o={0.95} />
          <Rider t={t} who="boy" x={bx} y={1072} s={0.45} d={bx} feel={rew ? 'shock' : 'grin'} fast={1} />
        </Layer>
        <Near t={t} v={v} o={0.9} />
      </g>
    );
  };
  const party = () => {
    const v = knock(cam(tt, [[there, 1400, 660, 1.5], [wd(0, 'ten'), 1330, 650, 1.36], [late, 1240, 650, 1.3], [late + 1.6, 1200, 650, 1.26]]), tt, late, 12),
      bx = 1120 + (heAt(m) - 6) * KM,
      off = tt > late + 0.1;
    return (
      <g>
        <Place id="party" v={v} d={1} />
        <Layer v={v}>
          <Door t={t} open={1} />
          <Pose t={t} id="girlserve" x={1590} y={938} s={0.3} feel="happy" lx={-0.6} />
          {!off && <Wind t={t} x={bx - 140} y={1010} l={380} h={330} />}
          {m > 37.5 && <Rider t={t} who="boy" x={bx} y={1040} s={0.33} d={bx} pose={off ? 'none' : 'ride'} helmet={off} feel="grin" fast={1} />}
          {off && <Pose t={t} id="boyshock" x={1330} y={1052} s={0.3} feel="shock" lx={sn(t, 1.4) > 0 ? 0.8 : -0.3} ly={-0.4} sq={cl(1 - (tt - late - 0.1) / 0.25)} />}
          {!rew && <Poof t={tt} a={late} x={1230} y={1040} r={130} n={12} c="#fff6e2" />}
        </Layer>
      </g>
    );
  };
  // the duck: referee, witness, and the only one who can walk backwards with dignity
  const inn = pr(t, wd(0, 'him') + 0.1, wd(0, 'Nobody') + 0.05, soft),
    dx = rew ? 640 - (t - back0) * 330 : mix(-330, 640, inn);
  return (
    <g>
      <Paint />
      <Whip t={tt} at={there} a={gate} b={party} />
      {tt > there && (
        <g>
          <Dial t={t} x={300} y={246} r={165 * popIn(tt, there + 0.1)} m={m} parts={[[30, m, '#ffd15c']]} text={`${Math.round(m)} min`} />
          {tt > late && !rew && <Word x={920} y={300} s={104} c={HERS} p={popIn(t, late + 0.1) * (1 - pr(t, wd(0, 'Nobody') - 0.1, wd(0, 'Nobody') + 0.05))} r={-4}>10 min late</Word>}
        </g>
      )}
      <Duck t={t} x={dx} y={1050} s={1.35} go={rew ? 1 : inn > 0 && inn < 1 ? 1 : 0} pace={rew ? -1.5 : 2.4} shake={!rew && t > wd(0, 'cheated') - 0.1 ? Math.sin((t - wd(0, 'cheated')) * 9) : 0} look={0.4} m={m} />
      {t > wd(0, 'Nobody') && !rew && (
        <g transform={`translate(900 440) scale(${popIn(t, wd(0, 'Nobody') + 0.05)}) rotate(${-4 + sn(t, 1.3) * 2})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
          <path d="M-130 70L-150 190L-50 84Z" fill="#fff" />
          <rect x={-190} y={-92} width={430} height={184} rx={44} fill="#fff" />
          <path d="M-122 0l36 40l66 -86" fill="none" stroke="#35a86a" strokeWidth={26} />
          <Txt x={110} y={24} s={72} c={NAVY}>
            FAIR
          </Txt>
        </g>
      )}
      {rew && (
        <g>
          {[...Array(9)].map((_, i) => (
            <rect key={i} x={-20} y={((rnd(i) * 1080 + t * 700) % 1080)} width={1960} height={4 + 9 * rnd(i * 3)} fill="#fff" opacity=".55" />
          ))}
          <g transform={`translate(${960 - ((t * 5) % 1) * 24} 300) scale(${popIn(t, back0)})`} fill="#fff" stroke={OUT} strokeWidth={14} strokeLinejoin="round">
            <path d="M-10 -100V100L-170 0Z" />
            <path d="M170 -100V100L10 0Z" />
          </g>
        </g>
      )}
    </g>
  );
};

/* 1  The road is six kilometres, dead straight, to a birthday party. He has a racing bike. She has a basket, and a very soft cake. */
const S1: React.FC<T> = ({t}) => {
  const six = wd(1, 'six') - 0.1,
    rul = wd(1, 'dead') + 0.02,
    he = wd(1, 'He') - 0.25,
    her = wd(1, 'She') - 0.2,
    bas = wd(1, 'basket'),
    dive = wd(1, 'and') - 0.05;
  const toy = () => {
    const v = knock(cam(t, [[L(1) - 0.4, 480, 760, 1.55], [six, 560, 730, 1.45], [six + 0.8, 960, 640, 1.05], [rul, 960, 640, 1.05], [wd(1, 'to'), 1000, 650, 1.08], [wd(1, 'birthday') + 0.1, 1500, 740, 1.55], [he + 0.4, 1520, 740, 1.6]]), t, rul + 0.24, 20),
      f = pr(t, rul, rul + 0.24, ei);
    return (
      <Toy
        t={t}
        v={v}
        road={pr(t, L(1) - 0.3, six + 0.1, eo)}
        posts={(n) => popIn(t, six + n * 0.1)}
        hot={(n) => cl(1 - Math.abs(t - six - 0.15 - n * 0.1) / 0.2)}
        door={popIn(t, six + 0.62)}
        over={
          <g>
            <Word x={960} y={200} s={170} c={HERS} p={popIn(t, wd(1, 'kilometres') - 0.5) * (1 - pr(t, wd(1, 'to') - 0.1, wd(1, 'to') + 0.1))} r={-3}>
              6 km
            </Word>
          </g>
        }
      >
        <Token t={t} who="girl" km={0.02} />
        <Token t={t} who="boy" km={0.02} />
        {t > rul && (
          <g transform={`translate(0 ${(1 - f) * -900 + Math.max(0, Math.sin(cl((t - rul - 0.24) / 0.2) * Math.PI)) * -14}) rotate(${(1 - f) * -5} 960 1040)`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
            <rect x={TX(0) - 40} y={1022} width={TX(6) - TX(0) + 80} height={50} rx={8} fill="#ffd98a" />
            {[...Array(61)].map((_, i) => (
              <path key={i} d={`M${mix(TX(0), TX(6), i / 60)} 1025v${i % 10 ? (i % 5 ? 11 : 17) : 26}`} strokeWidth={i % 10 ? 2.5 : 5} />
            ))}
          </g>
        )}
        {[0, 1, 2, 3].map((i) => (
          <Poof key={i} t={t} a={rul + 0.24} x={300 + i * 430} y={1040} r={100} n={7} c="#ffffff" seed={i} />
        ))}
        <Confetti t={t} a={wd(1, 'party') - 0.1} x={TX(6) + 88} y={640} n={60} v={900} />
      </Toy>
    );
  };
  const show = () => {
    const v = cam(t, [[he - 0.1, 560, 700, 1.42], [her - 0.05, 700, 690, 1.46], [her + 0.4, 1380, 690, 1.46], [bas + 0.3, 1420, 680, 1.5], [dive + 0.4, 1420, 660, 1.62]]),
      turn = Math.cos(pr(t, he + 0.1, he + 1.15, eio) * Math.PI * 2),
      open = pr(t, bas - 0.05, bas + 0.4, back),
      bell = popIn(t, wd(1, 'racing') + 0.12) * (1 - pr(t, her - 0.15, her + 0.05));
    return (
      <g>
        <Place id="start" v={v} d={1} />
        <Layer v={v}>
          <Glow x={740} y={800} r={520} c="#ffffff" o={0.75} />
          <g stroke={OUT} strokeWidth={5}>
            <ellipse cx={690} cy={1062} rx={420} ry={40} fill={SUN} />
            <ellipse cx={690} cy={1046} rx={420} ry={40} fill="#fffdf4" />
            <ellipse cx={690} cy={1046} rx={350} ry={28} fill="none" stroke="#ffd98a" strokeWidth={6} />
          </g>
          <Rider t={t} who="boy" x={640} y={1048} s={0.5} d={t * 300} pose="none" helmet turn={turn} shadow={false} />
          {t > he + 0.9 && t < her + 0.3 && <Sparks t={t} n={11} x={380} y={640} w={620} h={380} r={34} c="#ffffff" />}
          <Pose t={t} id="boyhair" x={262} y={1072} s={0.45} feel="bliss" />
          <Pose t={t} id="girlserve" x={1392} y={1010} s={0.45} feel="happy" lx={0.7} ly={0.5} />
          <Rider t={t} who="girl" x={1330} y={1062} s={0.5} d={40} pose="none" open={open} />
          {t > bas + 0.2 && <Sparks t={t} n={7} x={1520} y={380} w={330} h={120} r={30} c="#fff" />}
        </Layer>
        {bell > 0 && (
          <g transform={`translate(${proj(v, 815, 692)[0]} ${proj(v, 815, 692)[1]})`}>
            <path d={`M0 0L${150 * bell} ${-150 * bell}`} stroke={OUT} strokeWidth={16} strokeLinecap="round" />
            <path d={`M0 0L${150 * bell} ${-150 * bell}`} stroke={SUN} strokeWidth={7} strokeLinecap="round" />
            <g transform={`translate(${250 * bell} ${-240 * bell}) scale(${bell})`}>
              <clipPath id="bell">
                <circle r={196} />
              </clipPath>
              <circle r={222} fill="url(#qGold)" stroke={OUT} strokeWidth={9} />
              <g clipPath="url(#bell)">
                <circle r={196} fill="#d7eefb" />
                <path d="M-200 60Q0 20 200 60V200H-200Z" fill="#ffe9a8" />
                <Pose t={t} id="boyhair" x={6} y={1160 + 6 * sn(t, 1.2)} s={1.02} feel="sly" lx={0.4} shadow={false} flip />
                <circle r={196} fill="url(#qGold)" opacity=".16" />
              </g>
              <path d="M-150 -70A166 166 0 0 1 -50 -156" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity=".9" />
            </g>
          </g>
        )}
        <Near t={t} v={v} seed={4} />
      </g>
    );
  };
  const vin = cam(t, [[dive, 960, 620, 1.12], [wd(1, 'soft'), 960, 700, 1.3], [LE(1) + 0.6, 960, 730, 1.42]]),
    fall = pr(t, dive + 0.1, wd(1, 'very') + 0.12, ei),
    since = t - wd(1, 'very') - 0.12,
    sq = since > 0 ? Math.exp(-since * 2.6) * Math.cos(since * 15) : 0,
    belt = pr(t, wd(1, 'cake') - 0.25, wd(1, 'cake') + 0.12, eio);
  return (
    <g>
      <Paint />
      <Whip t={t} at={he} a={toy} b={show} />
      <Iris id="i1" x={1110} y={430} p={pr(t, dive, dive + 0.6, ei)}>
        <Inside t={t} v={vin}>
          <ellipse cx={960} cy={984} rx={390 + sq * 20} ry={46} fill="#8f86c4" opacity={0.28 * fall} />
          <Cake t={t} x={960} y={mix(300, 984, fall)} s={2} sq={sq} belt={belt} lx={sn(t, 3)} />
          {t > wd(1, 'cake') + 0.1 && (
            <g transform={`translate(1090 900) scale(${popIn(t, wd(1, 'cake') + 0.1)})`}>
              <Word x={210} y={-60} s={76} c={HIS} r={-6}>
                click!
              </Word>
            </g>
          )}
        </Inside>
      </Iris>
    </g>
  );
};

/* 2  Go! After five minutes, she has done one kilometre, and he has done two. He is already practising his wave. */
const S2: React.FC<T> = ({t}) => {
  const go = wd(2, 'Go'),
    trip = wd(2, 'five') - 0.35,
    one = wd(2, 'one'),
    two = wd(2, 'two'),
    wav = wd(2, 'already');
  // both riders are read from the timetable; the last seconds before minute five are shown slowly
  const m = kf(t, [[go, 0], [go + 0.35, 0.45], [wd(2, 'she') - 0.05, 4.86], [two + 0.05, 5], [LE(2) + 1, 5.25]], lin),
    hx = heAt(m) * KM,
    sx = sheAt(m) * KM;
  const gate = () => {
    const v = cam(t, [[L(2) - 0.4, 800, 660, 1.2], [go, 800, 670, 1.25], [trip + 0.3, 1130, 660, 1.25]]),
      ready = cl((go - t) * 4) * Math.sin(t * 9) * 1.6;
    return (
      <g>
        <Place id="start" v={v} d={1} />
        <Layer v={v}>
          <Line x={800} />
          <Sign x={820} y={948} n={0} s={1.1} h={400} />
          <g transform="translate(820 510)" stroke={OUT} strokeWidth={5} strokeLinejoin="round">
            <path d={`M0 -110V-240`} strokeWidth={9} />
            <path d={`M0 -240Q50 ${-256 + sn(t, 0.7) * 12} 90 -236T176 -238V-150Q130 ${-166 - sn(t, 0.7) * 12} 90 -148T0 -150Z`} fill="url(#qRed)" />
          </g>
          <Rider t={t} who="girl" x={760 + sx} y={1004} s={0.45} d={sx} feel="calm" />
          {t > go + 0.1 && <Wind t={t} x={760 + hx - 190} y={1040} l={420} h={420} />}
          <Rider t={t} who="boy" x={760 + hx} y={1072} s={0.45} d={hx} feel="keen" a={ready} fast={t > go ? 1 : 0} />
          {[0, 1, 2].map((i) => <Poof key={i} t={t} a={go + 0.08 + i * 0.1} x={540 + i * 60} y={1070} r={110} n={9} c="#fff3da" seed={i} />)}
        </Layer>
        <Near t={t} v={v} seed={2} o={0.8} />
        <Word x={470} y={270} s={230} c={HERS} p={popIn(t, go) * (1 - pr(t, trip - 0.1, trip + 0.1))} r={-5}>
          GO!
        </Word>
      </g>
    );
  };
  const river = () => {
    const v = roadCam(t, [[trip, 700, 700, 1.25], [wd(2, 'she'), 1160, 620, 1.12], [one + 0.1, 900, 690, 1.42], [wd(2, 'and'), 920, 690, 1.44], [two - 0.05, 1560, 690, 1.44], [wav, 1620, 690, 1.4], [wd(2, 'practising') + 0.3, 1880, 700, 1.42], [LE(2) + 0.7, 1930, 700, 1.46]]);
    const w = t > wav - 0.05,
      sigh = pr(t, wd(2, 'his'), wd(2, 'wave')) ;
    return (
      <River
        t={t}
        v={v}
        hot={(n) => (n === 1 ? pr(t, one, one + 0.25, back) : n === 2 ? pr(t, two, two + 0.25, back) : 0)}
        front={<Near t={t} v={v} seed={1} o={0.9} />}
      >
        {/* the bench he waves at. It has seen better */}
        <g transform="translate(2120 762)" opacity={pr(t, wav - 0.2, wav + 0.1)}>
          {[-34, 34].map((d) => (
            <g key={d} transform={`translate(${d} 0)`}>
              <circle r={21} fill="#fff" stroke={OUT} strokeWidth={5} />
              <circle cx={-8 + sigh * 14} cy={3 - sigh * 9} r={9} fill={OUT} />
              <path d={`M-21 0A21 21 0 0 1 21 0L21 ${-2 - sigh * 8}H-21Z`} fill="#f59a96" stroke={OUT} strokeWidth={5} />
            </g>
          ))}
          <path d="M-20 38Q0 30 22 39" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
        <Rider t={t} who="girl" x={sx} y={GY} s={RS} d={sx} feel="calm" />
        {m < 4.9 && <Wind t={t} x={hx - 150} y={BY - 30} l={420} h={330} />}
        <Rider t={t} who="boy" x={hx} y={BY} s={RS} d={hx} pose={w ? 'wave' : 'ride'} feel={w ? 'grin' : 'happy'} wave={w ? Math.sin(t * 11) * 11 : 0} fast={m < 4.9 ? 1 : 0} a={w ? sn(t, 0.8) * 1.2 : 0} />
      </River>
    );
  };
  return (
    <g>
      <Paint />
      <Whip t={t} at={trip} a={gate} b={river} />
      <Hud t={t} m={m} bar={false} p={pr(t, trip + 0.1, trip + 0.5, back) * (1 - pr(t, wav + 0.6, wav + 0.9))} parts={[[0, m, '#ffd98a']]} />
      <Word x={1420} y={300} s={150} c={HERS} p={popIn(t, one) * (1 - pr(t, two - 0.5, two - 0.3))} r={-3}>
        1 km
      </Word>
      <Word x={1420} y={300} s={150} c={HIS} p={popIn(t, two) * (1 - pr(t, wav + 0.3, wav + 0.5))} r={-3}>
        2 km
      </Word>
    </g>
  );
};

/* 3  He covers more distance in the same time ... Speed is distance divided by time. Twenty-four and twelve. */
const S3: React.FC<T> = ({t}) => {
  const hall = wd(3, 'Speed') < 30 ? wd(3, 'Speed', 2) - 0.3 : wd(3, 'Speed') - 0.3,
    his = wd(3, 'His') < 32 ? wd(3, 'His', 2) - 0.2 : wd(3, 'His') - 0.2,
    a24 = wd(3, 'twenty-four'),
    a12 = wd(3, 'twelve');
  const toy = () => {
    const m = 5 * pr(t, wd(3, 'covers'), wd(3, 'time') + 0.35, lin),
      hi = wd(3, 'higher'),
      v = cam(t, [[L(3) - 0.4, 520, 730, 1.55], [wd(3, 'distance'), 580, 730, 1.5], [wd(3, 'same'), 640, 720, 1.42], [hi, 690, 740, 1.6]]);
    return (
      <Toy t={t} v={v} hot={(n) => (n === 1 ? pr(t, wd(3, 'time') + 0.3, wd(3, 'time') + 0.5, back) : n === 2 ? pr(t, wd(3, 'time') + 0.3, wd(3, 'time') + 0.5, back) : 0)}>
        <rect x={TX(0)} y={LANE.girl - 24} width={Math.max(1, sheAt(m) * KT)} height={42} rx={8} fill={HERS} stroke={OUT} strokeWidth={5} />
        <rect x={TX(0)} y={LANE.boy - 24} width={Math.max(1, heAt(m) * KT)} height={42} rx={8} fill={HIS} stroke={OUT} strokeWidth={5} />
        <Token t={t} who="girl" km={sheAt(m)} feel="calm" />
        {m > 0 && m < 5 && <Wind t={t} x={TX(heAt(m)) - 60} y={990} l={190} h={130} n={5} />}
        <Token t={t} who="boy" km={heAt(m)} feel={t > hi - 0.3 ? 'laugh' : 'happy'} fast={1} />
        {[['1 km', 1, LANE.girl], ['2 km', 2, LANE.boy]].map(([w, k, y], i) => (
          <g key={i} transform={`translate(${(TX(0) + TX(+k)) / 2 - 24} ${+y + 11}) scale(${popIn(t, wd(3, 'time') + 0.3 + i * 0.12)})`}>
            <Txt x={0} y={0} s={40}>
              {w}
            </Txt>
          </g>
        ))}
        {t > hi - 0.1 && (
          <g transform={`translate(${TX(2) + 150} ${770 - Math.abs(sn(t, 0.8)) * 14}) scale(${popIn(t, hi - 0.1)})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round">
            <path d="M-26 60V0H-62L0 -74L62 0H26V60Z" fill="url(#qBlue)" />
          </g>
        )}
      </Toy>
    );
  };
  const m5 = 5 * pr(t, wd(3, 'covers'), wd(3, 'time') + 0.35, lin);
  const v2 = cam(t, [[hall, 960, 480, 1.3], [hall + 0.7, 960, 545, 1.06], [his, 960, 560, 1.12]]),
    tick = Math.floor(t * 4) + eo(cl(((t * 4) % 1) * 2.4)),
    d1 = wd(3, 'distance', 2),
    d2 = wd(3, 'divided'),
    d3 = wd(3, 'time', 2);
  const sway = (i: number) => sn(t, 2.4, i * 0.3) * 5;
  const wheel = () => (
    <g>
      <Place id="wheel" v={v2} d={1} />
      <Layer v={v2}>
        <g transform={`translate(960 157) rotate(${tick * 6})`}>
          {[...Array(12)].map((_, i) => (
            <path key={i} d="M150 0H1500" stroke="#fff" strokeWidth={i % 3 ? 7 : 16} opacity={i % 3 ? 0.55 : 0.8} transform={`rotate(${i * 30})`} />
          ))}
        </g>
        <Word x={500} y={600 + sway(0)} s={150} c={HERS} p={popIn(t, hall + 0.25)}>
          speed
        </Word>
        <Word x={808} y={600} s={130} p={popIn(t, wd(3, 'is', 2) < d1 ? wd(3, 'is', 2) : d1)}>
          =
        </Word>
        {/* distance: a piece of the road */}
        <g transform={`translate(1290 ${470 + sway(1)}) scale(${popIn(t, d1 - 0.05)})`} stroke={OUT} strokeWidth={6}>
          <rect x={-370} y={8} width={740} height={46} rx={14} fill="#eef3ff" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={-352 + i * 236} y={16} width={228} height={28} rx={8} fill={i % 2 ? '#9fc6ff' : HIS} strokeWidth={4} />
          ))}
          <Sign x={-352} y={10} n={0} s={0.56} h={60} />
          <Sign x={352} y={10} n={3} s={0.56} h={60} />
        </g>
        <Word x={1290} y={420 + sway(1)} s={112} c={HIS} p={popIn(t, d1 - 0.05)}>
          distance
        </Word>
        {/* one of the spokes comes down and is the line of the fraction */}
        {t > d2 - 0.1 && (
          <g transform={`translate(960 157) rotate(${mix(-60, 0, pr(t, d2 - 0.1, d2 + 0.3, back))}) translate(0 ${mix(0, 443, pr(t, d2 - 0.1, d2 + 0.3, eio))})`}>
            <rect x={mix(0, 0, 1)} y={-10} width={660} height={22} rx={11} fill="url(#qSteel)" stroke={OUT} strokeWidth={6} />
          </g>
        )}
        <Dial t={t} x={1040} y={770 + sway(2)} r={104 * popIn(t, d3 - 0.05)} m={(t - hall) * 12} />
        <Word x={1360} y={770 + sway(2)} s={150} c="#e58a08" p={popIn(t, d3 - 0.05)}>
          time
        </Word>
      </Layer>
    </g>
  );
  const pace = (who: 'boy' | 'girl') => {
    const k = (t - his) * (who === 'boy' ? 0.84 : 0.42) + (who === 'boy' ? 0.3 : 1.9),
      v = fix({cx: k * KM, cy: 720, z: 1.25}, true);
    return (
      <g transform={`translate(${who === 'boy' ? -480 : 480} -170)`}>
        <River t={t} v={v} blur signs={false}>
          {who === 'boy' && <Wind t={t} x={k * KM - 170} y={990} l={380} h={330} />}
          <Rider t={t} who={who} x={k * KM - 10} y={1010} s={0.37} d={k * KM} feel={who === 'boy' ? (t > a12 ? 'worry' : 'keen') : 'happy'} fast={who === 'boy' ? 1 : 0} />
        </River>
      </g>
    );
  };
  const land = (a: number) => (t < a ? 0 : Math.exp(-(t - a) * 5) * Math.cos((t - a) * 22)),
    drop = (a: number) => mix(-900, 0, pr(t, a - 0.22, a, ei));
  const cards = () => {
    const k = knock({cx: 960, cy: 540, z: 1}, t, t > a12 - 0.3 ? a12 : a24, 14);
    return (
      <g transform={`translate(${960 - k.cx} ${540 - k.cy})`}>
        <clipPath id="lft">
          <rect x={-40} y={-40} width={992} height={1160} />
        </clipPath>
        <clipPath id="rgt">
          <rect x={968} y={-40} width={992} height={1160} />
        </clipPath>
        <g clipPath="url(#lft)">{pace('boy')}</g>
        <g clipPath="url(#rgt)">{pace('girl')}</g>
        <rect x={946} y={-40} width={28} height={1000} fill="#fff" />
        <rect x={-40} y={884} width={2000} height={240} fill="#fff3da" />
        <rect x={-40} y={884} width={2000} height={16} fill="#ffd98a" />
        <Poof t={t} a={a24} x={480} y={1022} r={330} n={14} c="#ffffff" />
        <Poof t={t} a={a12} x={1440} y={1022} r={330} n={14} c="#ffffff" />
        {t > wd(3, 'kilometres') && (
          <g transform={`translate(960 975) scale(${popIn(t, wd(3, 'kilometres'))})`}>
            <Txt x={0} y={-8} s={44} c={NAVY}>
              12 × 5 min
            </Txt>
            <Txt x={0} y={46} s={44} c={NAVY}>
              = 1 hour
            </Txt>
          </g>
        )}
        <Card t={t} x={480} y={1022 + drop(a24)} s={1.12} c={HIS} big="24 km/h" small="2 km in 5 minutes" sq={land(a24)} tap={t > a24 + 0.6 && t < a12 - 0.15 ? 1 : 0} p={t > a24 - 0.22 ? 1 : 0} />
        <Card t={t} x={1440} y={1022 + drop(a12)} s={1.12} c={HERS} big="12 km/h" small="1 km in 5 minutes" sq={land(a12)} p={t > a12 - 0.22 ? 1 : 0} />
      </g>
    );
  };
  return (
    <g>
      <Paint />
      {t < his + 0.5 && <Whip t={t} at={hall} a={() => <g>{toy()}<Dial t={t} x={1690} y={186} r={122} m={m5} parts={[[0, m5, '#ffd15c']]} /><Word x={1390} y={186} s={92}>{`${Math.round(m5)} min`}</Word></g>} b={wheel} />}
      <Iris id="i3" x={960} y={proj(v2, 960, 157)[1]} p={pr(t, his, his + 0.5, ei)}>
        {cards()}
      </Iris>
    </g>
  );
};

/* his three stops: a colour, a sign and a length for each. They leave the clock in scene 4 and come back in scene 9 */
const PIE = ['#ff9fb0', '#ffcf5c', '#7fd3c3', '#8fbcf5'];
const Icon: React.FC<{t: number; i: number; s?: number}> = ({t, i, s = 1}) => (
  <g transform={`scale(${s})`}>
    {i === 0 && (
      <g transform="rotate(-24)" stroke={OUT} strokeWidth={5} strokeLinejoin="round">
        <path d="M-58 -20H58V-2H-58Z" fill={HIS} />
        {[...Array(9)].map((_, k) => (
          <rect key={k} x={-56 + k * 13} y={-4} width={8} height={32} rx={3} fill={HIS} strokeWidth={3.5} />
        ))}
      </g>
    )}
    {i === 1 && <Cone t={t} x={0} y={18} s={0.5} a={12} />}
    {i === 2 && <Duck t={t} x={-8} y={48} s={0.42} />}
    {i === 3 && <Rider t={t} who="boy" x={-5} y={30} s={0.085} d={t * 160} pose="none" shadow={false} />}
  </g>
);
const Chip: React.FC<{t: number; i: number; a: number; x: number; y: number}> = ({t, i, a, x, y}) =>
  t < a ? null : (
    <g transform={`translate(${x} ${y + sn(t, 2.6, i * 0.3) * 4}) scale(${popIn(t, a)})`}>
      <rect x={-160} y={-62} width={320} height={124} rx={62} fill={PIE[i]} stroke={OUT} strokeWidth={7} />
      <circle cx={-98} r={52} fill="#fff" stroke={OUT} strokeWidth={5} />
      <g transform="translate(-98 0)">
        <Icon t={t} i={i} s={0.72} />
      </g>
      <Txt x={52} y={18} s={50} c={NAVY}>
        {['5 min', '10 min', '10 min', '15 min'][i]}
      </Txt>
    </g>
  );
/** the blank clock of the painting, brought to life. pull = how far each stop has been taken out of the hour */
const CX = 960,
  CY = 468;
const BigClock: React.FC<{t: number; m: number; pull?: number[]; ride?: boolean; duck?: boolean; hand?: boolean}> = ({t, m, pull = [0, 0, 0], ride, duck = true, hand = true}) => (
  <g>
    <Dial t={t} x={CX} y={CY} r={418} m={m} frame={false} hand={false} parts={ride ? ([[0, 5], [10, 15], [25, 27.5], [37.5, 40]] as [number, number][]).map(([a, b]) => [a, Math.min(b, Math.max(a, m)), '#8fbcf5'] as [number, number, string]) : []} />
    {STOPS.map(([a, b], i) => {
      const g = (((a + b) / 2) * Math.PI) / 30;
      return (
        <g key={i} transform={`translate(${CX + Math.sin(g) * pull[i]} ${CY - Math.cos(g) * pull[i]})`}>
          <path d={wedge(400, a, b)} fill={PIE[i]} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
          <g transform={`translate(${Math.sin(g) * 268} ${-Math.cos(g) * 268})`}>
            {(duck || i < 2) && <Icon t={t} i={i} s={i ? 1.1 : 0.8} />}
          </g>
        </g>
      );
    })}
    {hand && (
      <g transform={`translate(${CX} ${CY}) rotate(${m * 6})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round">
        <path d="M-17 60L-13 -270L0 -330L13 -270L17 60Z" fill={HERS} />
        <circle r={32} fill="url(#qGold)" />
      </g>
    )}
  </g>
);

/* 4  With a lead like that, why hurry? Five minutes for his hair, ten for an ice cream, ten more to tell a duck about his bike. */
const S4: React.FC<T> = ({t}) => {
  const stop = wd(4, 'He') - 0.05,
    ice = wd(4, 'Then') - 0.14,
    duck = wd(4, 'Then', 2) - 0.14,
    end = wd(4, 'bike') - 0.2;
  const m = t < ice ? kf(t, [[L(4) - 0.4, 5], [stop, 5.4], [ice - 0.02, 10]], lin) : t < duck ? kf(t, [[ice + 0.1, 15], [duck - 0.02, 25]], lin) : kf(t, [[duck + 0.1, 27.5], [end - 0.05, 37.5]], lin);
  const sx = sheAt(m) * KM;
  const hair = () => {
    const off = t > stop,
      v = roadCam(t, [[L(4) - 0.4, 1640, 690, 1.42], [wd(4, 'lead') - 0.1, 1600, 690, 1.4], [wd(4, 'that') + 0.1, 1130, 640, 1.16], [wd(4, 'why') + 0.05, 1170, 640, 1.16], [stop, 1470, 690, 1.4], [wd(4, 'fix'), 1500, 690, 1.42], [ice + 0.3, 1530, 690, 1.42]]);
    return (
      <River t={t} v={v} front={<Near t={t} v={v} seed={3} o={0.8} />}>
        <g transform="translate(1560 690)" stroke={OUT} strokeWidth={5}>
          {off && (
            <g transform={`scale(${popIn(t, stop)})`}>
              <path d="M0 0H44" strokeWidth={9} />
              <ellipse cx={66} rx={40} ry={56} fill="url(#qGold)" />
              <ellipse cx={66} rx={31} ry={46} fill="#dff3ff" />
              <path d="M48 18L74 -28M62 26L88 -14" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
            </g>
          )}
        </g>
        <Rider t={t} who="girl" x={sx} y={GY} s={RS} d={sx} feel="calm" />
        <Rider t={t} who="boy" x={off ? 1500 : 1560} y={BY} s={RS} d={1560} pose={off ? 'none' : 'ride'} helmet={off} feel={t > wd(4, 'why') ? 'bliss' : 'sly'} lx={-1} a={off ? 0 : sn(t, 1.7) * 1.5} />
        {off && <Pose t={t} id="boyhair" x={1850} y={1060} s={0.31} feel={t > wd(4, 'hair') ? 'sly' : 'bliss'} lx={-0.8} a={sn(t, 0.9) * 2.5} sq={cl(1 - (t - stop) / 0.25)} />}
        {off && <Poof t={t} a={stop} x={1760} y={1040} r={120} n={10} c="#fff3da" />}
        {t > wd(4, 'hair') && <Sparks t={t} n={6} x={1780} y={640} w={150} h={90} r={24} c="#fff" />}
      </River>
    );
  };
  const kiosk = () => {
    const v = cam(t, [[ice, 860, 560, 1.12], [duck + 0.3, 960, 580, 1.26]]),
      gx = 1290 + (sheAt(m) - 4) * KM,
      lick = Math.max(0, sn(t, 0.7));
    return (
      <g>
        <Place id="kiosk" v={v} d={1} />
        <Layer v={v}>
          <Sign x={1290} y={930} n={4} s={1.12} h={400} />
          <g filter="url(#soft)">
            <Rider t={t} who="girl" x={gx} y={990} s={RS} d={gx} />
          </g>
          <Pose t={t} id="boylick" x={760} y={1435} s={0.92} feel="bliss" a={-2 + lick * 3} behind={<Cone t={t} x={640} y={322} s={1.3} a={-20} eaten={cl((m - 15) / 12)} />} shadow={false}>
            <path d={`M508 240Q${528 + lick * 16} ${232 - lick * 6} ${532 + lick * 22} ${244 - lick * 10}Q${524 + lick * 10} 262 508 254Z`} fill="#ff7b86" stroke="#6b1f2c" strokeWidth={4} />
          </Pose>
        </Layer>
      </g>
    );
  };
  const water = () => {
    const v = roadCam(t, [[duck, 3850, 690, 1.4], [wd(4, 'tell'), 3810, 700, 1.5], [wd(4, 'about'), 3785, 700, 1.52], [end + 0.3, 3760, 700, 1.58]]),
      w = pr(t, wd(4, 'duck') + 0.1, wd(4, 'duck') + 0.5, back),
      n = t > wd(4, 'his', 2) ? 3 : t > wd(4, 'tell') ? 2 : 1;
    return (
      <River t={t} v={v} front={<Near t={t} v={v} seed={5} o={0.8} />}>
        <Rider t={t} who="boy" x={4240} y={1010} s={RS} d={3900} pose="none" helmet />
        <Pose t={t} id="boytalk" x={4056} y={1056} s={0.37} feel={sn(t, 0.42) > 0 ? 'keen' : 'grin'} lx={-0.6} a={sn(t, 0.84) * 2} />
        <Duck t={t} x={3664} y={1058} s={1.16} watch={w} m={m} lid={0.5} />
        <g transform={`translate(3894 590) scale(${popIn(t, duck + 0.35)})`}>
          <path d="M96 90L100 150L150 86Z" fill="#fff" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          <rect x={-190} y={-94} width={400} height={190} rx={60} fill="#fff" stroke={OUT} strokeWidth={7} />
          <path d="M100 90L148 86L140 76H100Z" fill="#fff" />
          {[...Array(n)].map((_, i) => (
            <Rider key={i} t={t} who="boy" x={10 + (i - (n - 1) / 2) * 122 - 6} y={42} s={n > 2 ? 0.082 : 0.1} d={t * 60} pose="none" shadow={false} />
          ))}
        </g>
      </River>
    );
  };
  const vc = cam(t, [[end, 960, 500, 1.18], [end + 0.8, 960, 540, 1.04], [LE(4) + 1.2, 960, 540, 1.08]]),
    pull = STOPS.map((_, i) => 74 * pr(t, end + 0.25 + i * 0.13, end + 0.55 + i * 0.13, back));
  const clock = () => (
    <g>
      <Place id="clock" v={vc} d={1} />
      <Layer v={vc}>
        <BigClock t={t} m={37.5} pull={pull} hand={false} />
      </Layer>
    </g>
  );
  return (
    <g>
      <Paint />
      {t < duck ? (
        <Whip t={t} at={ice} a={hair} b={kiosk} />
      ) : t < end ? (
        <Whip t={t} at={duck} a={kiosk} b={water} />
      ) : (
        <g>
          {water()}
          <Iris id="i4" x={960} y={540} p={pr(t, end, end + 0.45, ei)}>
            {clock()}
          </Iris>
        </g>
      )}
      <g opacity={1 - pr(t, end, end + 0.15)}>
        <Hud t={t} m={m} p={pr(t, stop - 0.2, stop + 0.2, back)} parts={t < stop ? [] : t < ice ? [[5, m, PIE[0]]] : t < duck ? [[5, 10, PIE[0]], [15, m, PIE[1]]] : [[5, 10, PIE[0]], [15, 25, PIE[1]], [27.5, m, PIE[2]]]} />
        <Chip t={t} i={0} a={wd(4, 'hair')} x={1690} y={176} />
        <Chip t={t} i={1} a={wd(4, 'cream')} x={1690} y={318} />
        <Chip t={t} i={2} a={wd(4, 'about')} x={1690} y={460} />
      </g>
    </g>
  );
};

/* 5  She does not stop or rush. One kilometre, every five minutes ... uniform motion. The cake loves it. */
const S5: React.FC<T> = ({t}) => {
  // she passes a signpost on "One", on "five", on "Equal", on "times": every 1.28 seconds, neither sooner nor later
  const a = wd(5, 'One'),
    hall = wd(5, 'that') - 0.08,
    tea = wd(5, 'The') - 0.36,
    m = ((t - a) / 1.28 + 2) * 5,
    km = m / 5,
    sx = km * KM,
    eq = wd(5, 'Equal');
  const river = () => {
    const off = kf(t, [[L(5), 60], [a, -60], [eq - 0.2, -330], [hall, -420]]),
      z = kf(t, [[L(5), 1.4], [a, 1.32], [eq - 0.2, 1.06], [hall, 1.04]]),
      v = fix({cx: sx + off, cy: kf(t, [[L(5), 720], [a, 700], [eq - 0.2, 590]]), z}, true);
    return (
      <River t={t} v={v} hot={(n) => cl(1 - Math.abs(t - a - (n - 2) * 1.28) / 0.4)} n0={-1} n1={6}>
        {/* every kilometre she leaves behind is one more piece of ribbon, all the same */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const w = cl(km - i) * KM;
          return w < 12 ? null : (
            <g key={i}>
              <rect x={i * KM + 5} y={1012} width={w - 10} height={58} rx={12} fill={i % 2 ? '#ff8d92' : HERS} stroke={OUT} strokeWidth={5} />
              {w > 420 && (
                <Txt x={i * KM + 290} y={1056} s={42}>
                  1 km · 5 min
                </Txt>
              )}
            </g>
          );
        })}
        {/* and a clock at every post, five minutes on from the last */}
        {[1, 2, 3, 4, 5].map((n) => (
          <g key={n}>
            {[0, 1].map((q) => {
              const r = cl((t - a - (n - 2) * 1.28 - q * 0.12) / 0.6);
              return r > 0 && r < 1 ? <circle key={q} cx={n * KM} cy={403} r={70 + r * 90} fill="none" stroke="#fff" strokeWidth={10 * (1 - r)} /> : null;
            })}
            <Dial t={t} x={n * KM + 168} y={424} r={78 * popIn(t, a + (n - 2) * 1.28)} m={n * 5} parts={[[n * 5 - 5, n * 5, '#ffd15c']]} />
          </g>
        ))}
        <Rider t={t} who="girl" x={sx} y={GY} s={RS} d={sx} feel={t > eq ? 'happy' : 'calm'} />
      </River>
    );
  };
  const vh = cam(t, [[hall, 960, 560, 1.06], [tea + 0.3, 960, 600, 1.16]]),
    ride = (t - hall) * 420;
  const wheel = () => (
    <g>
      <Place id="wheel" v={vh} d={1} />
      <Layer v={vh}>
        <g transform={`translate(960 157) rotate(${ride * 0.05})`}>
          {[...Array(12)].map((_, i) => (
            <path key={i} d="M150 0H1500" stroke="#fff" strokeWidth={i % 3 ? 8 : 18} opacity={i % 3 ? 0.55 : 0.85} transform={`rotate(${i * 30})`} />
          ))}
        </g>
        {[...Array(9)].map((_, i) => {
          const X = ((((i * 262 - ride) % 2358) + 2358) % 2358) - 200;
          return <rect key={i} x={X} y={1000 + ((X - 960) / 960) ** 2 * 14} width={131} height={18} rx={9} fill="#ff9aa0" />;
        })}
        <Rider t={t} who="girl" x={890} y={1000} s={0.4} d={ride} feel="happy" />
        <Word x={960} y={318} s={134} c={HERS} p={popIn(t, wd(5, 'uniform') - 0.12)}>
          uniform motion
        </Word>
      </Layer>
    </g>
  );
  const page = pr(t, wd(5, 'cake'), wd(5, 'cake') + 0.5, eio),
    leaf = Math.cos(page * Math.PI),
    bend = Math.sin(page * Math.PI);
  const vt = cam(t, [[tea, 900, 700, 1.3], [LE(5) + 0.8, 960, 700, 1.18]], 0.3);
  const inside = () => (
    <Inside t={t} v={vt}>
      <ellipse cx={860} cy={990} rx={350} ry={36} fill="#8f86c4" opacity=".28" />
      <Cake t={t} x={860} y={984} s={1.85} lx={Math.sin(t * 2.4)} ly={1.6} />
      {/* the morning paper */}
      <g transform={`translate(860 1010) rotate(${sn(t, 3.4) * 0.7})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round">
        <path d="M0 -84Q-90 -106 -216 -92V52Q-90 38 0 60Z" fill="#fffdf6" />
        <path d="M0 -84Q90 -106 216 -92V52Q90 38 0 60Z" fill="#f1ecdf" />
        <g transform="rotate(-2 -110 -40)">
          <Txt x={-108} y={-48} s={27} c={NAVY}>
            DAILY CRUMB
          </Txt>
        </g>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} strokeWidth={5} stroke="#9aa4bd" strokeLinecap="round">
            <path d={`M-196 ${-22 + i * 18}H${-110 - i * 4}M30 ${-58 + i * 18}H${100 + (i % 2) * 14}M134 ${-62 + i * 18}H${196 - (i % 2) * 20}`} />
          </g>
        ))}
        <rect x={-92} y={-30} width={74} height={62} rx={5} fill="#ffd9dc" strokeWidth={4} />
        <circle cx={-55} cy={2} r={16} fill="url(#qCherry)" strokeWidth={4} />
        {page > 0 && page < 1 && <path d={`M0 -84Q${90 * leaf} ${-106 - 26 * bend} ${216 * leaf} ${-92 - 40 * bend}V${52 - 40 * bend}Q${90 * leaf} ${38 - 26 * bend} 0 60Z`} fill="#fffdf6" />}
      </g>
      {/* tea without a ripple */}
      <g transform="translate(1350 976)" stroke={OUT} strokeWidth={6} strokeLinejoin="round">
        <ellipse cy={8} rx={136} ry={24} fill="#fff" />
        <path d="M72 -86Q134 -96 124 -50Q112 -20 58 -26" fill="none" strokeWidth={26} />
        <path d="M72 -86Q134 -96 124 -50Q112 -20 58 -26" fill="none" stroke="#fff" strokeWidth={14} />
        <path d="M-84 -108H84Q82 0 34 4H-34Q-82 0 -84 -108Z" fill="#fff" />
        <path d="M-78 -66H78" stroke={HERS} strokeWidth={12} />
        <ellipse cy={-108} rx={84} ry={20} fill="#fff" />
        <ellipse cy={-106} rx={70} ry={14} fill="#c98246" strokeWidth={4} />
        <path d="M-40 -110H14" stroke="#ffe2b8" strokeWidth={5} strokeLinecap="round" />
        {[-22, 18].map((q, i) => (
          <path key={q} d={`M${q} -140Q${q + 18 * Math.sin(t * 1.6 + i)} -176 ${q} -206T${q} -262`} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity=".75" />
        ))}
      </g>
    </Inside>
  );
  return (
    <g>
      <Paint />
      {t < tea ? (
        <g>
          {t < hall + 0.5 && river()}
          <Iris id="i5" x={960} y={620} p={pr(t, hall, hall + 0.42, ei)}>
            {wheel()}
          </Iris>
        </g>
      ) : (
        <g>
          {t < tea + 0.5 && wheel()}
          <Iris id="i5b" x={proj(vh, 1135, 690)[0]} y={proj(vh, 1135, 690)[1]} p={pr(t, tea, tea + 0.42, ei)}>
            {inside()}
          </Iris>
        </g>
      )}
    </g>
  );
};

/* 6  His is non-uniform motion: fast, then nothing, then fast again. And while he licks his ice cream, something slow goes past. */
/** one dot for every minute on the toy road. Where he stands still they pile up in front of the road */
const Dots: React.FC<{m: number; heap?: boolean}> = ({m, heap}) => (
  <g stroke={OUT} strokeWidth={4}>
    {[...Array(Math.floor(m) + 1)].map((_, k) => {
      const st = STOPS.find(([a, b]) => k >= a && k <= b);
      if (heap) {
        if (!st) return null;
        let n = k - Math.ceil(st[0]),
          row = 0;
        while (n >= 5 - row) n -= 5 - row++; // rows of five, four, three: eleven dots at most
        return <circle key={k} cx={TX(heAt(k)) + (n - (4 - row) / 2) * 23} cy={1064 - row * 20} r={11} fill={HIS} />;
      }
      return (
        <g key={k}>
          {k <= 30 && <circle cx={TX(sheAt(k))} cy={LANE.girl} r={11} fill={HERS} />}
          {!st && <circle cx={TX(heAt(k))} cy={LANE.boy} r={11} fill={HIS} />}
        </g>
      );
    })}
  </g>
);
const S6: React.FC<T> = ({t}) => {
  const fast = wd(6, 'fast'),
    no = wd(6, 'nothing'),
    off = wd(6, 'is') + 0.05,
    toyAt = wd(6, 'motion') + 0.5,
    ice = wd(6, 'And') - 0.1,
    van = wd(6, 'smells');
  const m2 = kf(t, [[L(6) - 0.4, 9.2], [off, 10], [toyAt + 0.3, 14.2]], lin),
    hx = heAt(m2) * KM;
  const river = () => {
    const v = roadCam(t, [[L(6) - 0.4, 1560, 625, 1.2], [off, 1620, 625, 1.18], [toyAt + 0.3, 2900, 625, 1.16]]);
    return (
      <River t={t} v={v}>
        <Rider t={t} who="girl" x={sheAt(m2) * KM} y={GY} s={RS} d={sheAt(m2) * KM} feel="calm" />
        {m2 > 10 && <Wind t={t} x={hx - 150} y={BY - 30} l={460} h={340} n={9} />}
        <Rider t={t} who="boy" x={hx} y={BY} s={RS} d={hx} feel="keen" fast={m2 > 10 ? 1 : 0} />
        {[0, 1, 2].map((i) => <Poof key={i} t={t} a={off + i * 0.09} x={1420 + i * 70} y={1040} r={110} n={9} c="#fff3da" seed={i} />)}
      </River>
    );
  };
  // the same clock drives both of them, minute by minute, without a change of pace
  const m1 = kf(t, [[fast - 0.06, 0], [no, 5], [no + (no - fast + 0.06) * 2, 15]], lin),
    v1 = cam(t, [[toyAt, 560, 730, 1.42], [no, 640, 730, 1.36], [ice, 760, 730, 1.28]]),
    going = m1 > 0 && (m1 < 5 || (m1 > 10 && m1 < 15));
  const toy = () => (
    <Toy t={t} v={v1}>
      <Dots m={m1} />
      <Token t={t} who="girl" km={sheAt(m1)} feel="calm" />
      {going && <Wind t={t} x={TX(heAt(m1)) - 60} y={990} l={190} h={130} n={5} />}
      <Token t={t} who="boy" km={heAt(m1)} feel={going ? 'keen' : 'bliss'} fast={going ? 1 : 0} />
      <Dots m={m1} heap />
      {m1 >= 5 && m1 <= 10 && [0, 1, 2].map((i) => {
        const q = (t * 0.8 + i * 0.33) % 1;
        return (
          <g key={i} opacity={Math.sin(q * Math.PI)}>
            <Word x={TX(2) + 80 + q * 44} y={790 - q * 90} s={24 + q * 26} c={HIS}>
              z
            </Word>
          </g>
        );
      })}
    </Toy>
  );
  // she crosses behind him at her own steady speed; at minute twenty she is exactly at signpost 4
  const m3 = Math.min(25, kf(t, [[ice, 14.6], [wd(6, 'past'), 20], [LE(6) + 0.6, 25.6]], lin)), // he rides on at minute 25, so this shot ends there
    hisM = Math.max(m3, 15),
    PX = 1070,
    gx = PX + (sheAt(m3) - 4) * KM;
  const kiosk = () => {
    const v = cam(t, [[ice, 760, 560, 1.32], [wd(6, 'something'), 860, 560, 1.12], [van, 960, 560, 1.1], [LE(6) + 0.8, 900, 540, 1.22]]),
      lick = t < van ? Math.max(0, sn(t, 0.8)) : 0,
      sniff = t > van ? Math.max(0, Math.sin((t - van) * 9)) * cl(3 - (t - van) * 2) : 0,
      won = t > wd(6, 'vanilla') - 0.05;
    return (
      <g>
        <Place id="kiosk" v={v} d={1} />
        <Layer v={v}>
          <Sign x={PX} y={925} n={4} s={1.12} h={440} hot={cl(1 - Math.abs(m3 - 20) / 1.2)} />
          <Rider t={t} who="girl" x={gx} y={990} s={RS} d={gx} feel="happy" lx={gx < PX ? 0.6 : 0.4} />
          {/* the smell of vanilla finds its way to a nose */}
          {t > van - 0.5 && (
            <g fill="none" strokeLinecap="round" opacity={0.9 * pr(t, van - 0.5, van)}>
              {[0, 1].map((i) => {
                const x0 = gx + 190,
                  x1 = 790,
                  y1 = 446 + i * 26,
                  n = 26;
                const d = [...Array(n + 1)].map((_, k) => `${mix(x0, x1, (k / n) * pr(t, van - 0.5, van + 0.15, eo))} ${mix(690, y1, soft(k / n)) + Math.sin(k * 0.95 - t * 7 + i) * 15}`).join('L');
                return <path key={i} d={'M' + d} stroke={i ? '#fff' : '#ffe3a1'} strokeWidth={i ? 7 : 15} />;
              })}
            </g>
          )}
          <Pose t={t} id="boylick" x={600} y={1476} s={0.95} feel={won ? 'happy' : 'bliss'} lx={0.8} a={-2 + lick * 3 - sniff * 4} behind={<Cone t={t} x={640} y={322} s={1.3} a={-20 + (won ? 8 : 0)} eaten={cl((hisM - 15) / 12)} />} shadow={false}>
            {t < van && <path d={`M508 240Q${528 + lick * 16} ${232 - lick * 6} ${532 + lick * 22} ${244 - lick * 10}Q${524 + lick * 10} 262 508 254Z`} fill="#ff7b86" stroke="#6b1f2c" strokeWidth={4} />}
          </Pose>
          {won &&
            [0, 1, 2].map((i) => {
              const q = cl((t - wd(6, 'vanilla') - i * 0.2) / 1.1);
              return q > 0 ? <path key={i} transform={`translate(${880 + i * 26 + Math.sin(q * 6 + i) * 14} ${300 - q * 120}) scale(${popIn(q, 0, 0.25) * (1 - q * 0.3) * 1.3})`} d="M0 26Q-44 -6 -26 -28Q-8 -40 0 -16Q8 -40 26 -28Q44 -6 0 26Z" fill="url(#qCherry)" stroke={OUT} strokeWidth={5} opacity={cl(3 - q * 3)} /> : null;
            })}
        </Layer>
      </g>
    );
  };
  return (
    <g>
      <Paint />
      {t < ice ? <Whip t={t} at={toyAt} d={0.3} a={river} b={toy} /> : <Whip t={t} at={ice} a={toy} b={kiosk} />}
      {t < ice + 0.1 && (
        <g>
          <Word x={960} y={120} s={118} c={HIS} p={popIn(t, wd(6, 'non-uniform'))}>
            non-uniform motion
          </Word>
          <Word x={960} y={236} s={56} p={popIn(t, toyAt + 0.2)}>
            one dot every minute
          </Word>
        </g>
      )}
      {t > ice && <Hud t={t} m={m3} p={pr(t, ice + 0.3, ice + 0.6, back)} parts={m3 > 15 ? [[15, Math.min(m3, 25), PIE[1]]] : []} />}
    </g>
  );
};

/* 7  Thirty minutes. Ding dong. Six kilometres of uniform motion, and not a crumb out of place. */
const S7: React.FC<T> = ({t}) => {
  const thirty = wd(7, 'Thirty') + 0.22,
    ding = wd(7, 'Ding'),
    dong = wd(7, 'dong') + 0.12,
    open = pr(t, dong + 0.2, dong + 0.6, back),
    six = wd(7, 'Six'),
    look = wd(7, 'and') - 0.12,
    on = ding - 0.28;
  const m = kf(t, [[thirty - 1.6, 24.4], [thirty, 30]], lin),
    X6 = 1330,
    gx = X6 + (sheAt(m) - 6) * KM;
  const party = () => {
    const v = cam(t, [[L(7) - 0.4, 1080, 660, 1.2], [thirty, 1240, 660, 1.34], [ding, 1420, 640, 1.5], [six, 1380, 650, 1.4], [look, 1330, 650, 1.34]]);
    return (
      <g>
        <Place id="party" v={v} d={1} />
        <Layer v={v}>
          <Door t={t} open={open} joy={1} />
          {t > ding && t < dong + 0.7 &&
            [ding, dong].map((a, i) =>
              [0, 1].map((q) => {
                const r = cl((t - a - q * 0.13) / 0.5);
                return r > 0 && r < 1 ? <circle key={i + '-' + q} cx={1643} cy={545} r={12 + r * 90} fill="none" stroke={SUN} strokeWidth={12 * (1 - r)} /> : null;
              }),
            )}
          {t > dong + 0.55 &&
            [3, 5, 6, 0].map((g, i) => {
              const q = pr(t, dong + 0.55 + i * 0.12, dong + 1.1 + i * 0.12, eo);
              return <Guest key={g} t={t} i={g} x={mix(1738, [1836, 1470, 1920, 1400][i], q)} y={mix(700, [850, 838, 900, 890][i], q)} s={mix(0.56, 0.86, q)} joy={1} />;
            })}
          <Sign x={X6} y={930} n={6} s={1.05} h={400} hot={cl(1 - Math.abs(t - thirty) / 0.5)} />
          <Rider t={t} who="girl" x={t > on ? X6 - 40 : gx} y={1010} s={0.33} d={gx} pose={t > on ? 'none' : 'ride'} helmet={false} feel={t > thirty ? 'happy' : 'calm'} open={t > on ? 0 : 1} />
          {t > on && <Pose t={t} id="girlserve" x={1630} y={950} s={0.31} feel={t > dong + 0.4 ? 'laugh' : 'happy'} lx={t > dong ? -0.4 : 0.8} sq={cl(1 - (t - on) / 0.25)} />}
          <Poof t={t} a={on} x={1600} y={940} r={110} n={10} c="#fff3da" />
          <Confetti t={t} a={dong + 0.45} x={1738} y={520} n={70} v={900} />
          {t > dong + 0.5 &&
            [0, 1, 2, 3].map((i) => <Balloon key={i} t={t} x={1690 + i * 46 + (t - dong - 0.5) * (i - 2.6) * 60} y={470 - (t - dong - 0.5) * (110 + i * 20)} r={26} c={['#5fb4ff', '#ffcf5c', '#ff7f8a', '#b79be0'][i]} seed={i * 0.2} />)}
        </Layer>
        <Dial t={t} x={280} y={270} r={160} m={m} text={`${Math.round(m)} min`} ring={t > thirty && t < thirty + 0.5 ? 1 : 0} parts={[[0, m, '#ffb3b6']]} />
        <Word x={1330} y={130} s={110} c={HERS} p={popIn(t, ding) * (1 - pr(t, six - 0.25, six - 0.1))} r={-8}>
          ding!
        </Word>
        <Word x={1620} y={210} s={110} c={HIS} p={popIn(t, dong) * (1 - pr(t, six - 0.25, six - 0.1))} r={7}>
          dong!
        </Word>
        {t > six - 0.1 && (
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i} transform={`translate(${620 + i * 196} 92) scale(${popIn(t, six + i * 0.13)})`}>
                <rect x={-94} y={-46} width={188} height={92} rx={18} fill={i % 2 ? '#ff8d92' : HERS} stroke={OUT} strokeWidth={7} />
                <Txt x={0} y={-4} s={40}>
                  1 km
                </Txt>
                <Txt x={0} y={32} s={30}>
                  5 min
                </Txt>
              </g>
            ))}
            <Word x={1110} y={190} s={74} c={HERS} p={popIn(t, wd(7, 'uniform'))}>
              uniform motion
            </Word>
          </g>
        )}
      </g>
    );
  };
  const vk = cam(t, [[look, 960, 640, 1.08], [wd(7, 'crumb'), 900, 690, 1.24], [LE(7) + 1, 930, 690, 1.3]]),
    checks = [wd(7, 'not'), wd(7, 'crumb'), wd(7, 'of', 2)],
    at = checks.filter((c) => t > c).length - 1;
  const inside = () => (
    <Inside t={t} v={vk}>
      <ellipse cx={790} cy={990} rx={350} ry={38} fill="#8f86c4" opacity=".28" />
      <Cake t={t} x={790} y={984} s={1.85} lx={2} ly={-1} glow={at} belt={0} />
      {checks.map((c, i) => (
        <g key={i} transform={`translate(${790 + (i - 1) * 163} ${440 - (i === 1 ? -8 : 0)}) scale(${popIn(t, c)})`}>
          <circle r={44} fill="#35a86a" stroke={OUT} strokeWidth={6} />
          <path d="M-20 0L-5 16L22 -16" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      {/* the mirror, and the cake in it */}
      <g transform={`translate(1310 985) rotate(${sn(t, 4) * 0.8})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round">
        <ellipse cy={6} rx={120} ry={22} fill="url(#qGold)" />
        <rect x={-16} y={-110} width={32} height={112} fill="url(#qGold)" />
        <ellipse cy={-310} rx={196} ry={216} fill="url(#qGold)" />
        <clipPath id="mir">
          <ellipse cy={-310} rx={166} ry={186} />
        </clipPath>
        <ellipse cy={-310} rx={166} ry={186} fill="#dff3ff" />
        <g clipPath="url(#mir)" stroke="none">
          <g transform="translate(20 0) scale(-1 1)">
            <Cake t={t} x={10} y={-96} s={1.1} lx={2} ly={-1} glow={at >= 0 ? 2 - at : -1} />
          </g>
          <path d="M-190 -250L-40 -520H30L-130 -190Z" fill="#fff" opacity=".45" />
        </g>
        <ellipse cy={-310} rx={166} ry={186} fill="none" />
      </g>
      {t > checks[2] + 0.2 && <Sparks t={t} n={12} x={560} y={420} w={480} h={420} r={36} c="#ffffff" />}
    </Inside>
  );
  return (
    <g>
      <Paint />
      {t < look + 0.5 && party()}
      <Iris id="i7" x={860} y={760} p={pr(t, look, look + 0.45, ei)}>
        {inside()}
      </Iris>
    </g>
  );
};

/** something heavy that lands exactly at a: how far above its place it still is */
const fall = (t: number, a: number) => -1100 * (1 - pr(t, a - 0.24, a, ei));

/** a fraction written on the face of the big clock: a bar on top, a line, a pill below */
const Frac: React.FC<{t: number; top: string; c: string; y: number; w: number; line: number; bot: string; at: number; under?: string}> = ({t, top, c, y, w, line, bot, at, under}) => {
  const q = pr(t, line, line + 0.35, eio);
  return (
    <g>
      <g transform={`translate(${CX} ${y})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round">
        <rect x={-w / 2} y={-55} width={w} height={110} rx={20} fill={c} />
        {[1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${-w / 2 + (i * w) / 6} -51V-34M${-w / 2 + (i * w) / 6} 51V34`} stroke="#fff" strokeWidth={6} />
        ))}
        <Txt x={0} y={23} s={70}>
          {top}
        </Txt>
      </g>
      {q > 0 && <rect x={CX - 370 * q} y={472} width={740 * q} height={16} rx={8} fill={NAVY} />}
      <g transform={`translate(${CX} 572) scale(${popIn(t, at)})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round">
        <rect x={-255} y={-55} width={510} height={110} rx={55} fill={SUN} />
        <Txt x={0} y={23} s={70} c={NAVY}>
          {bot}
        </Txt>
      </g>
      {under && (
        <Word x={CX} y={684} s={62} p={popIn(t, at + 0.4)}>
          {under}
        </Word>
      )}
    </g>
  );
};

/* 8  So how do you judge a whole journey? Total distance, divided by total time: average speed. Hers is twelve. */
const S8: React.FC<T> = ({t}) => {
  const go = wd(8, 'So') + 0.15,
    dist = wd(8, 'distance'),
    div = wd(8, 'divide'),
    time = wd(8, 'total', 2),
    av = wd(8, 'average'),
    sp = wd(8, 'speed'),
    she = wd(8, 'She') - 0.16;
  const m = kf(t, [[go, 0], [dist - 0.3, 30]], lin),
    fold = pr(t, dist - 0.15, dist + 0.3, eio),
    up = pr(t, div - 0.1, div + 0.4, back),
    X0 = 620,
    x = X0 + ((t - go) / (dist - 0.3 - go)) * 1080;
  const court = () => {
    const v = cam(t, [[L(8) - 0.4, 900, 620, 1.14], [go + 1, 960, 540, 1.02], [div + 0.4, 960, 540, 1.02], [she, 960, 500, 1.08]]),
      w = mix(1080, 750, fold),
      y = mix(1000, 385, up),
      h = mix(40, 110, fold),
      bx = mix(mix(X0 + 540, CX, fold), CX, up);
    return (
      <g>
        <Place id="clock" v={v} d={1} />
        <Layer v={v}>
          <Dial t={t} x={CX} y={CY} r={418} m={m} frame={false} parts={[[0, m, '#ffb3b6']]} />
          <circle cx={CX} cy={CY} r={397} fill="#fffdf6" opacity={0.86 * cl(up)} />
          <Duck t={t} x={250} y={1046} s={1.5} judge lid={0.42} nod={Math.max(0, sn(t, 1.7))} look={0.8} talk={t < wd(8, 'judge') + 0.4 && t > wd(8, 'judge') ? 1 : 0} />
          {fold < 1 &&
            [0, 1, 2, 3, 4, 5, 6].map((n) => (
              <g key={n} transform={`translate(${X0 + n * 180} 990) rotate(${fold * (n < 3 ? 88 : -88)}) scale(${(1 - fold) * popIn(t, L(8) - 0.32 + n * 0.05)})`}>
                <Sign x={0} y={0} n={n} s={0.62} h={230} />
              </g>
            ))}
          {/* six kilometres of road fold up into one bar */}
          {up <= 0 && (
            <g transform={`translate(${bx} ${y})`} stroke={OUT} strokeWidth={8} strokeLinejoin="round">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect key={i} x={-w / 2 + (i * w) / 6} y={-h / 2} width={w / 6} height={h} fill={i % 2 && fold < 0.5 ? '#ff8d92' : HERS} />
              ))}
              {fold > 0.6 && (
                <Txt x={0} y={23} s={70}>
                  total distance
                </Txt>
              )}
            </g>
          )}
          {x < 2150 && <Rider t={t} who="girl" x={Math.max(X0, x)} y={984} s={0.2} d={Math.max(X0, x)} feel="happy" shadow={false} />}
          {up > 0 && (
            <g>
              {/* the clock holds the bar like a tray */}
              {[-1, 1].map((d) => (
                <g key={d} stroke={OUT} strokeLinecap="round" fill="none" opacity={pr(t, div, div + 0.1)}>
                  <path d={`M${CX + d * 452} ${CY + 60}Q${CX + d * 470} ${y + 150} ${CX + d * 330} ${y + 76}`} strokeWidth={34} />
                  <path d={`M${CX + d * 452} ${CY + 60}Q${CX + d * 470} ${y + 150} ${CX + d * 330} ${y + 76}`} stroke="#e7b758" strokeWidth={20} />
                  <path d={`M${CX + d * 372} ${y + 92}Q${CX + d * 320} ${y + 104} ${CX + d * 270} ${y + 72}Q${CX + d * 290} ${y + 52} ${CX + d * 380} ${y + 58}Z`} fill="#fff" strokeWidth={7} />
                </g>
              ))}
              <g transform={`translate(${bx - CX} 0)`}>
                <Frac t={t} top="total distance" c={HERS} y={y} w={750} line={div + 0.3} bot="total time" at={time} />
              </g>
            </g>
          )}
          {/* her whole journey once more, along the bar */}
          {t > div + 0.6 && t < sp + 0.11 && <Rider t={t} who="girl" x={mix(630, 1290, pr(t, div + 0.6, sp + 0.1, lin))} y={334} s={0.11 * popIn(t, div + 0.6) * (1 - pr(t, sp - 0.05, sp + 0.12))} d={t * 330} feel="happy" shadow={false} />}
          <Word x={mix(-300, 762, pr(t, av - 0.1, av + 0.3, back))} y={190} s={112} c={HERS} p={t > av - 0.1 ? 1 : 0}>
            average
          </Word>
          <Word x={mix(2200, 1222, pr(t, sp - 0.12, sp + 0.2, back))} y={190} s={112} c={HERS} p={t > sp - 0.12 ? 1 : 0}>
            speed
          </Word>
          <Word x={CX} y={284} s={96} p={popIn(t, sp + 0.25)}>
            =
          </Word>
          {t > sp + 0.15 && <Sparks t={t} n={9} x={600} y={120} w={740} h={130} r={34} c={SUN} />}
        </Layer>
      </g>
    );
  };
  const hour = wd(8, 'hour,'),
    twelve = wd(8, 'twelve'),
    m2 = kf(t, [[she, 24], [hour, 30]], lin),
    hit = t > twelve ? Math.exp(-(t - twelve) * 9) * Math.cos((t - twelve) * 30) : 0;
  const road = () => {
    const v = cam(t, [[she, 1180, 700, 1.34], [twelve + 0.6, 1130, 680, 1.24]]);
    return (
      <g>
        <Toy t={t} v={v}>
          {[...Array(Math.floor(m2) + 1)].map((_, k) => (
            <circle key={k} cx={TX(sheAt(k))} cy={LANE.girl} r={11} fill={HERS} stroke={OUT} strokeWidth={4} />
          ))}
          <Token t={t} who="girl" km={sheAt(m2)} feel="happy" />
        </Toy>
        <Duck t={t} x={330} y={1052} s={1.45} judge lid={0.42} nod={t > twelve ? cl((t - twelve) / 0.2) : 0} />
        <Dial t={t} x={330} y={186} r={132} m={m2} parts={[[0, m2, '#ffb3b6']]} text={`${Math.round(m2)} min`} />
        <g transform="translate(0 176)">
          <g transform={`translate(790 0) scale(${popIn(t, wd(8, 'took'))})`} stroke={OUT} strokeWidth={8}>
            <rect x={-190} y={-66} width={380} height={132} rx={22} fill={HERS} />
            <Txt x={0} y={30} s={88}>
              6 km
            </Txt>
          </g>
          <Word x={1060} y={0} s={120} p={popIn(t, wd(8, 'half') - 0.1)}>
            ÷
          </Word>
          <g transform={`translate(1370 0) scale(${popIn(t, wd(8, 'half'))})`} stroke={OUT} strokeWidth={8}>
            <rect x={-230} y={-66} width={460} height={132} rx={66} fill={SUN} />
            <Txt x={0} y={30} s={88} c={NAVY}>
              ½ hour
            </Txt>
          </g>
        </g>
        <Poof t={t} a={twelve} x={1080} y={590} r={250} n={18} c="#ffffff" />
        {t > twelve - 0.24 && <Card t={t} x={1080} y={640 + fall(t, twelve)} s={1.25} c={HERS} big="12 km/h" small="average speed" sq={hit} feet={false} w={600} />}
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Whip t={t} at={she} a={court} b={road} />
    </g>
  );
};

/* 9  He took forty minutes, duck included. His average speed is only nine: a fast bike, and a slow journey. */
const S9: React.FC<T> = ({t}) => {
  const land = [wd(9, 'minutes') - 0.05, wd(9, 'minutes') + 0.28, wd(9, 'duck') + 0.1],
    his = wd(9, 'His') - 0.12,
    nine = wd(9, 'nine'),
    that = wd(9, 'That') - 0.14;
  const m = kf(t, [[L(9) - 0.3, 0], [wd(9, 'minutes'), 40]], lin),
    pull = land.map((a) => 1150 * (1 - pr(t, a - 0.3, a, ei))),
    veil = pr(t, his, his + 0.3),
    hop = pr(t, his - 0.1, his + 0.35),
    hit = t > nine ? Math.exp(-(t - nine) * 9) * Math.cos((t - nine) * 30) : 0,
    g = (32.5 * Math.PI) / 30;
  const clock = () => {
    const v = cam(t, [[L(9) - 0.4, 960, 540, 1.0], [land[2], 960, 540, 1.05], [that, 960, 540, 1.02]]),
      sx = CX + Math.sin(g) * (pull[2] + 230),
      sy = CY - Math.cos(g) * (pull[2] + 230) + 70;
    return (
      <g>
        <Place id="clock" v={v} d={1} />
        <Layer v={v}>
          <BigClock t={t} m={m} ride duck={false} pull={pull} hand={veil < 1} />
          <circle cx={CX} cy={CY} r={404} fill="#fffdf6" opacity={0.88 * veil} />
          <Pose t={t} id="boytalk" x={300} y={1046} s={0.47} flip feel={t > nine ? 'worry' : t > land[2] ? 'grin' : 'keen'} lx={0.4} a={sn(t, 1.1) * 1.5} />
          {veil > 0 && (
            <g opacity={veil}>
              <Frac t={t} top="6 km" c={HIS} y={385} w={560} line={wd(9, 'average') - 0.1} bot="40 min" at={wd(9, 'average') + 0.05} under="= 2/3 hour" />
              <Word x={CX} y={214} s={88} c={HIS} p={popIn(t, wd(9, 'average'))}>
                average speed
              </Word>
              <Word x={CX} y={296} s={76} p={popIn(t, wd(9, 'speed'))}>
                =
              </Word>
            </g>
          )}
          {/* the duck arrives sitting on its own ten minutes, and gets down when the sum begins */}
          <Duck t={t} x={mix(sx, 1330, hop)} y={mix(sy, 1040, hop) - Math.sin(hop * Math.PI) * 130} s={mix(0.95, 1.15, hop)} sit={hop < 0.95} lid={0.5} look={hop > 0.5 ? 0.9 : -0.6} nod={t > nine ? cl((t - nine) / 0.2) : 0} />
        </Layer>
        <g transform={`translate(${pr(t, his, his + 0.3, ei) * 560} 0)`}>
          <Chip t={t} i={3} a={wd(9, 'forty') - 0.1} x={1712} y={130} />
          <Chip t={t} i={0} a={land[0]} x={1712} y={276} />
          <Chip t={t} i={1} a={land[1]} x={1712} y={422} />
          <Chip t={t} i={2} a={land[2]} x={1712} y={568} />
          <g transform={`translate(1712 736) scale(${popIn(t, wd(9, 'included') + 0.2)})`}>
            <path d="M-160 -78H160" stroke={NAVY} strokeWidth={12} strokeLinecap="round" />
            <Word x={0} y={0} s={84} c={HIS}>
              40 min
            </Word>
          </g>
        </g>
        <Poof t={t} a={nine} x={1650} y={640} r={190} n={18} c="#ffffff" />
        {t > nine - 0.24 && <Card t={t} x={1640} y={760 + fall(t, nine)} s={0.98} c={HIS} big="9 km/h" small="average speed" sq={hit} feet={false} w={500} />}
      </g>
    );
  };
  const m2 = kf(t, [[that + 0.2, 0], [wd(9, 'fast') - 0.1, 40]], lin),
    A = wd(9, 'fast'),
    B = wd(9, 'slow'),
    stood = STOPS.some(([a, b]) => m2 >= a && m2 <= b);
  const road = () => (
    <g>
      <Toy t={t} v={cam(t, [[that, 960, 640, 1.12], [A, 960, 600, 1.02], [LE(9) + 0.8, 960, 580, 1.06]])}>
        <Dots m={m2} />
        {m2 < 32 ? <Token t={t} who="girl" km={sheAt(m2)} feel="happy" /> : <Poof t={t} a={that + 0.2 + (32 / 40) * (wd(9, 'fast') - 0.3 - that)} x={TX(6)} y={880} r={90} n={10} c="#fff" />}
        {!stood && m2 > 0 && m2 < 40 && <Wind t={t} x={TX(heAt(m2)) - 60} y={990} l={190} h={130} n={5} />}
        <Token t={t} who="boy" km={heAt(m2)} pose="wave" wave={sn(t, 0.7)} feel="grin" />
        <Dots m={m2} heap />
      </Toy>
      <g opacity={1 - pr(t, A - 0.3, A - 0.12)}>
        <Word x={960} y={150} s={118} c={HIS} p={popIn(t, wd(9, 'non-uniform'))}>
          non-uniform motion
        </Word>
        <Dial t={t} x={960} y={350} r={112} m={m2} parts={[...STOPS.map(([a, b], i) => [a, Math.min(b, Math.max(a, m2)), PIE[i]] as [number, number, string])]} />
      </g>
      <g transform={`translate(520 ${486 + fall(t, A)})`}>
        <g transform="translate(-30 -272)">
          <Wind t={t} x={-120} y={-30} l={260} h={130} n={5} c={HIS} />
          <Rider t={t} who="boy" x={0} y={0} s={0.2} d={t * 1500} pose="none" fast={1} shadow={false} />
        </g>
        <Card t={t} x={0} y={0} c={HIS} big="24 km/h" small="a fast bike" feet={false} />
      </g>
      <g transform={`translate(1400 ${486 + fall(t, B)})`}>
        <Duck t={t} x={-10} y={-262} s={0.62} sit lid={0.5} look={-0.4} watch={pr(t, B + 0.1, B + 0.4)} m={40} />
        <Card t={t} x={0} y={0} c={HIS} big="9 km/h" small="a slow journey" feet={false} />
      </g>
    </g>
  );
  return (
    <g>
      <Paint />
      <Whip t={t} at={that} a={clock} b={road} />
    </g>
  );
};

/* 10  At last he rolls in, waving. Nobody waves back. She kept him a slice. Even the slice got there before him. */
const S10: React.FC<T> = ({t}) => {
  const cut1 = wd(10, 'in') + 0.1,
    nobody = wd(10, 'Nobody'),
    they = wd(10, 'They'),
    she = wd(10, 'She') - 0.14,
    even = wd(10, 'Even') - 0.12,
    end = LE(10) + 0.16;
  const mr = kf(t, [[L(10) - 0.4, 37.3], [cut1 + 0.3, 38.3]], lin),
    hx = heAt(mr) * KM;
  const river = () => {
    const v = roadCam(t, [[L(10) - 0.4, 4000, 680, 1.36], [cut1 + 0.3, 4230, 680, 1.3]]);
    return (
      <River t={t} v={v} front={<Near t={t} v={v} seed={9} o={0.8} />}>
        <Rider t={t} who="boy" x={hx + 40} y={GY + 14} s={RS} d={hx} pose="wave" wave={sn(t, 0.6)} feel="grin" />
        {/* on foot, and faster */}
        <Duck t={t} x={mix(3560, 4640, cl((t - L(10) + 0.4) / (cut1 + 0.5 - L(10))))} y={1066} s={0.95} go={1} pace={2.6} napkin />
      </River>
    );
  };
  const mp = kf(t, [[cut1, 38.3], [nobody - 0.1, 40]], (x) => 1 - (1 - x) ** 1.8),
    bx = 1420 - (6 - heAt(mp)) * KM,
    off = t > they + 0.45,
    late = t > end;
  const party = () => {
    const v = late
      ? cam(t, [[end, 1330, 700, 1.7], [end + 0.7, 1130, 690, 1.36], [end + 2, 1120, 680, 1.3]])
      : cam(t, [[cut1, 800, 720, 1.4], [nobody - 0.1, 1010, 680, 1.2], [they, 990, 680, 1.22], [they + 0.45, 650, 700, 1.72], [she, 690, 700, 1.8], [she + 0.4, 1240, 710, 1.6], [even + 0.3, 1290, 710, 1.7]]);
    const shocked = !late || t < end + 0.35,
      bite = late ? pr(t, end + 0.35, end + 0.55) : 0;
    return (
      <g>
        <Place id="party" v={v} d={1} />
        <Layer v={v}>
          <Cake t={t} x={570} y={646} s={0.5} cut />
          {[0, 1, 3, 6].map((i, k) => (
            <Guest key={i} t={t} i={i} x={[290, 420, 730, 850][k]} y={866 + (k % 2) * 14} s={0.9} back eat joy={0.22} />
          ))}
          <Duck t={t} x={late ? 975 : 1030} y={late ? 902 : 888} s={0.82} flip={!late} napkin lid={0.5} nod={late ? 0 : Math.max(0, sn(t, 0.9))} wave={late ? pr(t, end + 0.7, end + 0.95, back) : 0} />
          <Sign x={1330} y={930} n={6} s={1.05} h={400} hot={cl(1 - Math.abs(t - nobody + 0.3) / 0.5)} />
          {off ? (
            <g>
              <Rider t={t} who="boy" x={1680} y={1012} s={0.33} d={4680} pose="none" helmet />
              <Pose t={t} id="boyshock" x={1470} y={1030} s={0.33} feel={late ? (shocked ? 'shock' : 'grin') : t > wd(10, 'slice') ? 'happy' : 'worry'} lx={shocked && !late ? -1 : 0} a={sn(t, 1.2) * 1.5} sq={late ? -0.4 * Math.exp(-(t - end) * 6) : 0}>
                {bite > 0 && (
                  <g transform={`translate(411 218) scale(${bite})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round">
                    <path d="M-30 12Q-40 -12 -14 -16Q-2 -40 14 -16Q40 -14 30 12Q0 28 -30 12Z" fill="#fff" />
                  </g>
                )}
              </Pose>
              {t > she && <Pose t={t} id="girlserve" x={1172} y={1000} s={0.32} feel={late ? 'laugh' : 'happy'} lx={0.8} />}
              {t > she && !late && <Slice t={t} x={1284 + sn(t, 1.6) * 2} y={794} s={0.62 * popIn(t, wd(10, 'kept'))} />}
              {!late && t > wd(10, 'course') && <Sparks t={t} n={7} x={1160} y={660} w={160} h={140} r={26} c="#fff" />}
            </g>
          ) : (
            <Rider t={t} who="boy" x={bx} y={1024} s={0.33} d={4680 + bx} pose="wave" wave={sn(t, 0.6)} feel={t > wd(10, 'back') ? 'worry' : 'grin'} a={sn(t, 1.3) * (t > nobody ? 1.4 : 0)} />
          )}
          {late && <Confetti t={t} a={end + 0.7} x={1290} y={560} n={70} v={900} />}
        </Layer>
        {t < they + 0.3 && <Hud t={t} m={mp} bar={false} p={1 - pr(t, they, they + 0.3)} parts={STOPS.map(([a, b], i) => [a, b, PIE[i]] as [number, number, string])} />}
      </g>
    );
  };
  // the photo finish: the slice at thirty minutes, his front wheel at forty
  const g30 = wd(10, 'got') + 0.05,
    m40 = kf(t, [[even, 30 - ((g30 - even) / (wd(10, 'him', 2) + 0.12 - g30)) * 10], [wd(10, 'him', 2) + 0.12, 40]], lin);
  const sl = TX(sheAt(m40)) + 150 * pr(m40, 31, 35, eio); // over the line, and out of his way
  const finish = () => (
    <g>
      <Toy t={t} v={cam(t, [[even, 1240, 690, 1.4], [end + 0.3, 1300, 694, 1.44]])}>
        <Line x={TX(6) - 6} y0={892} y1={1020} />
        {m40 < 40 && heAt(m40) !== 5 && <Wind t={t} x={TX(heAt(m40)) - 60} y={990} l={190} h={130} n={5} />}
        <Poof t={t} a={g30} x={TX(6)} y={905} r={110} n={14} c="#fff" />
        <ellipse cx={sl + 4} cy={LANE.girl + 3} rx={84} ry={15} fill={HERS} stroke={OUT} strokeWidth={4} />
        <Slice t={t} x={sl} y={LANE.girl - 4} s={0.66} />
        <Token t={t} who="boy" km={heAt(m40)} feel="keen" fast={1} />
      </Toy>
      <rect width={1920} height={1080} fill="#fff" opacity={0.75 * (1 - pr(t, g30, g30 + 0.2)) * (t > g30 ? 1 : 0)} />
      <Dial t={t} x={250} y={186} r={132} m={m40} text={`${Math.round(m40)} min`} parts={[[0, m40, '#ffd15c']]} />
      <Word x={1010} y={100} s={92}>
        photo finish
      </Word>
      <g transform={`translate(700 238) scale(${popIn(t, g30)})`}>
        <rect x={-250} y={-62} width={500} height={124} rx={62} fill={HERS} stroke={OUT} strokeWidth={8} />
        <Txt x={0} y={22} s={62}>
          slice: 30 min
        </Txt>
      </g>
      <g transform={`translate(1310 238) scale(${popIn(t, wd(10, 'him', 2) + 0.05)})`}>
        <rect x={-250} y={-62} width={500} height={124} rx={62} fill={HIS} stroke={OUT} strokeWidth={8} />
        <Txt x={0} y={22} s={62}>
          him: 40 min
        </Txt>
      </g>
    </g>
  );
  return (
    <g>
      <Paint />
      {t < nobody ? <Whip t={t} at={cut1} a={river} b={party} /> : party()}
      {t > even && !late && (
        <Iris id="i10" x={1236} y={700} p={pr(t, even, even + 0.4, ei)}>
          {finish()}
        </Iris>
      )}
      <Recap t={t} a={LE(10) + 1.9} rows={['Speed = distance ÷ time', 'Average speed = total distance ÷ total time', 'Uniform motion: equal distances in equal times', 'Non-uniform motion: unequal distances in equal times', 'Fast for a while is not the same as fast overall']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#bfe3f5', 960, 560]},
  {C: S2, from: ['#ffffff', 960, 620]},
  {C: S3, from: ['#ffe2e2', 1300, 560]},
  {C: S4, from: ['#cfe4ff', 480, 460]},
  {C: S5, from: ['#ffe2e2', 960, 468]},
  {C: S6, from: [HERS, 835, 430]},
  {C: S7, from: [HERS, 815, 300]},
  {C: S8, from: ['#ffffff', 1310, 600]},
  {C: S9, k: 'zoom'},
  {C: S10, from: ['#cfe4ff', 1700, 700]},
];
