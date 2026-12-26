// "Where Does Tomorrow Begin?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Cross, GOLD, Glow, L, LE, Lit, Motes, Point, Poof, Pop, Rays, Recap, Spark, Sparks, Streaks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Boat, Cake, Chain, Clock, Crab, Crow, DayCard, Gate, Girl, Globe, Isle, LINE, Lion, LionHead, MagicHat, OUT, Paint, Pin, Raft, Roo, Rooster, Sea, Sign, Splash, Stage, Sun, TimeMachine, Wind, Win, gp, hop, lin, parallel, poleLine, popIn, seaY, type G} from './cast';

type T = {t: number};
const FLOOR = 967; // the deck of the rafts
const deck = (t: number, x: number) => FLOOR + seaY(t, x);

/** open space, with the glow of the Sun on the right */
const Space: React.FC<{t: number; v?: View; children?: any; dim?: number}> = ({t, v = {cx: 960, cy: 540, z: 1}, children, dim = 0}) => (
  <g>
    <Stage id="space" v={v} d={0.5} flip />
    <g>
      {[...Array(46)].map((_, i) => (
        <Spark key={i} x={(((rnd(i * 3.1) * 2000 + t * (3 + 6 * rnd(i))) % 2000) + 2000) % 2000 - 40} y={rnd(i * 5.9) * 1080} r={3 + 8 * rnd(i * 2.2) * Math.abs(sn(t, 1.8 + rnd(i) * 3, rnd(i * 4)))} c={i % 5 ? '#e8f4ff' : '#ffe0a8'} o={0.85} />
      ))}
    </g>
    {dim > 0 && <rect width={1920} height={1080} fill="#050c20" opacity={dim} />}
    {children}
  </g>
);

/* 0  There is a line in the Pacific Ocean. Step over it, and it is yesterday. How can that be? */
const S0: React.FC<T> = ({t}) => {
  const step = wd(0, 'Step'),
    over = wd(0, 'over') + 0.12,
    flip = wd(0, 'yesterday') - 0.05,
    how = wd(0, 'How');
  const v = knock(
    fly(t, [[0, 900, 830, 1.9], [0.35, 900, 820, 1.85], [1.6, 940, 590, 1.07], [2.8, 930, 600, 1.12], [step - 0.25, 930, 880, 2.35], [over, 965, 880, 2.35], [over + 0.55, 1060, 640, 1.25], [flip - 0.1, 1050, 465, 1.5], [flip + 0.6, 1050, 470, 1.5], [how, 1110, 590, 1.17], [LE(0) + 0.5, 1120, 595, 1.22]], 0.6),
    t, over + 0.36, 16);
  const walk = pr(t, 0.2, 2.7, lin),
    j = cl((t - over) / 0.36),
    gx = mix(838, 1200, eio(j)),
    gy = deck(t, gx) - Math.sin(j * Math.PI) * 76,
    here = t > over + 0.36,
    late = t > flip;
  return (
    <g>
      <Paint />
      <Sea t={t} v={v} line={mix(0.45, 1, pr(t, 0.1, 1.2, eio))} beam={pr(t, 1.1, 1.9)}>
        <Gate t={t} seq={[[0, 'SUN'], [flip, 'SAT']]} jolt={Math.max(0, 1 - Math.abs(t - flip - 0.3) / 0.5)} />
        <Rooster t={t} x={1096} y={315 - hop(t, flip + 0.3, 0.4) * 60} s={0.86} flip mood={late ? (t > how ? 'dizzy' : 'shock') : 'calm'} flap={late && t < flip + 1 ? 1 : 0} look={0.7} shadow={false} a={t > how ? sn(t, 0.8) * 8 : 0} />
        <Raft t={t} x={662} y={FLOOR} w={540} />
        <Raft t={t} x={1262} y={FLOOR} w={540} seed={0.4} />
        {t < step - 0.35 ? (
          <Girl t={t} id="walk" x={mix(560, 830, walk)} y={deck(t, 662)} gh={560} go={walk < 1 ? 2.3 : 0} mood={t > 1.4 ? 'happy2' : 'calm'} lx={0.6} />
        ) : !here ? (
          <Girl t={t} id="step" x={gx} y={gy} gh={560} mood={j > 0 ? 'happy2' : 'calm'} lx={0.5} ly={0.8} a={mix(-5, 5, pr(t, step - 0.35, over)) * (1 - j)} sh={j <= 0} />
        ) : (
          <Girl t={t} id="clock" x={1200} y={deck(t, 1262)} gh={560 * (1 - hop(t, over + 0.36, 0.25) * 0.05)} mood={late ? 'shock' : 'happy2'} lx={t > how + 0.6 ? 0.2 : -0.7} ly={t > how + 0.6 ? -0.7 : 0.7} a={t > how ? sn(t, 1.5) * 2 : 0} />
        )}
        <Splash t={t} a={over + 0.05} x={960} y={985} s={1.1} c={LINE} />
        <Splash t={t} a={over + 0.36} x={1200} y={1006} s={0.9} />
        {t > how - 0.1 && [0, 1, 2].map((i) => (
          <text key={i} x={1350 + i * 62} y={560 - i * 44 + sn(t, 1.3, i * 0.25) * 12} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={(70 + i * 26) * popIn(t, how - 0.1 + i * 0.16)} fill={GOLD} stroke={OUT} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(${sn(t, 1.7, i * 0.2) * 8} ${1350 + i * 62} ${540 - i * 44})`}>
            ?
          </text>
        ))}
      </Sea>
    </g>
  );
};

/** how the Earth turns from the end of scene 1 to the end of scene 2: always towards the east, so the middle longitude goes down */
const T0 = 19.4;
const lonA = (t: number) => (t < T0 ? kf(t, [[10, 340], [13, 190], [14.2, 162], [T0, 84]], lin) : 84 - 1.2 * (t - T0));

/* 1  No machine. No magic. Just a round planet that will not stop turning. */
const S1: React.FC<T> = ({t}) => {
  const ma = wd(1, 'machine') - 0.05,
    mg = wd(1, 'magic') - 0.05,
    up = wd(1, 'Just') - 0.05,
    stop = wd(1, 'stop'),
    snap = wd(1, 'turning');
  const v = knock(knock(fly(t, [[L(1) - 0.32, 1120, 595, 1.22], [ma - 0.1, 900, 640, 1.12], [mg - 0.45, 960, 640, 1.12], [mg, 1220, 690, 1.34], [up, 1210, 680, 1.38]], 0.6), t, ma + 0.1, 20), t, mg + 0.02, 10);
  const fall = pr(t, ma + 0.62, ma + 1.05, ei),
    dive = cl((t - (mg - 0.42)) / 0.42),
    lift = pr(t, up, up + 0.85, eio),
    away = pr(t, up + 0.25, up + 1.5, eo);
  const R = Math.exp(mix(Math.log(3000), Math.log(360), away)),
    g: G = {x: mix(960, 820, away), y: mix(540 + 2950, 580, away), R, lon: lonA(t), tilt: 10};
  const y1 = wd(1, 'will') - 0.12,
    y2 = wd(1, 'not') + 0.02,
    y3 = stop - 0.03;
  const down = pr(t, up + 0.75, up + 1.15, back),
    drop = t > snap ? 0.5 * 2600 * (t - snap) ** 2 : 0,
    pull = hop(t, y1, 0.24) * 46 + hop(t, y2, 0.26) * 60 + hop(t, y3, 0.34) * 88,
    hx = 1490,
    hy = mix(-700, 300, down) + pull,
    gh = 500,
    k = gh / 1512,
    swing = sn(t, 0.9) * 5 * (t < snap ? 1 : 0);
  return (
    <g>
      <Paint />
      {t > up && (
        <Space t={t}>
          <Sun t={t} x={mix(2300, 1850, away)} y={640} r={120} mood={t > y1 ? 'laugh' : 'calm'} lx={-0.9} />
          <Globe t={t} g={g} id="s1" sun={g.lon + 64} />
          {t > up + 0.7 && (
            <g>
              <g transform={`translate(0 ${drop * 0.02})`}>
                <Chain x={hx} y={hy} pull={0} off={drop} a={3 + (t > snap ? (t - snap) * 16 : 0)} />
              </g>
              <g transform={`rotate(${swing} ${hx} ${hy})`}>
                <Girl t={t} id="cheer" x={hx + 2} y={hy + 6 + (1465 - 165) * k + drop} gh={gh} mood={t > snap ? 'shock' : t > y1 ? 'worry' : 'calm'} lx={-0.8} ly={0.1} sh={false} />
              </g>
              <g transform={`translate(${hx - 268} ${mix(-300, 158, down)}) rotate(${-4 + sn(t, 1.7) * 2})`}>
                <rect x={-128} y={-62} width={256} height={124} rx={12} fill="#fff1cf" stroke={OUT} strokeWidth={6} />
                <rect x={-116} y={-50} width={232} height={100} rx={8} fill="#d8452f" />
                <Txt x={0} y={-6} s={38}>TO STOP</Txt>
                <Txt x={0} y={36} s={34}>pull chain</Txt>
                <path d="M-100 -62V-400M100 -62V-400" stroke="#8fa2ad" strokeWidth={6} />
              </g>
              <Poof t={t} a={snap} x={hx} y={hy - 30} r={90} n={9} c="#fff" />
            </g>
          )}
          {t > y1 && [0, 1, 2, 3].map((i) => {
            const q = (t * 0.8 + i / 4) % 1;
            return <path key={i} d={parallel(g, 40 - i * 26, g.lon - 50 + q * 60, g.lon - 20 + q * 60, 1.05)} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.8} />;
          })}
        </Space>
      )}
      {lift < 1 && (
        <g transform={`translate(0 ${lift * 1500})`} opacity={1 - pr(t, up + 0.12, up + 0.45)}>
          <Sea t={t} v={v}>
            <Gate t={t} seq={[[0, 'SAT']]} jolt={hop(t, ma + 0.1, 0.4) * 0.6} />
            <Raft t={t} x={662} y={FLOOR} w={540} />
            <Raft t={t} x={1262} y={FLOOR} w={540} seed={0.4} />
            {t > ma - 0.35 && fall < 1 && (
              <TimeMachine t={t} x={655 - fall * 330} y={deck(t, 662) - (1 - pr(t, ma - 0.35, ma + 0.1, ei)) * 1100 + fall * fall * 520} s={0.95} on={t > ma + 0.15 ? 1 : 0} a={-fall * 80} />
            )}
            <Poof t={t} a={ma + 0.1} x={655} y={975} r={170} n={12} c="#f4ead8" />
            <Splash t={t} a={ma + 0.98} x={330} y={1010} s={1.6} />
            {t < mg - 0.42 && <Rooster t={t} x={1096} y={315} s={0.86} flip mood={t < ma ? 'dizzy' : 'shock'} shadow={false} a={t < ma ? sn(t, 0.8) * 8 : 0} />}
            <Girl t={t} id="clock" x={1200} y={deck(t, 1262)} gh={560} mood={t < ma - 0.2 ? 'shock' : t > mg ? 'worry' : 'shock'} lx={t > mg - 0.3 ? 0.8 : -0.8} ly={0} a={0} />
            {t > mg - 0.7 && (
              <g transform={`translate(0 ${-(1 - pr(t, mg - 0.7, mg - 0.35, ei)) * 1100})`}>
                <MagicHat x={1452} y={deck(t, 1262) + 6} s={1.05} />
                {dive < 1 && dive > 0 && <Rooster t={t} x={mix(1096, 1452, dive)} y={mix(315, 960, dive) - Math.sin(dive * Math.PI) * 170} s={0.86} flap={1} mood="shock" shadow={false} a={dive * 160} />}
                {dive >= 1 && (
                  <g transform={`translate(1452 ${deck(t, 1262) - 176}) rotate(${sn(t, 0.36) * 9})`} stroke={OUT} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
                    {[-1, 1].map((d) => (
                      <path key={d} d={`M${d * 16} 40L${d * (20 + sn(t, 0.3, d * 0.25) * 12)} -34m-15 -13l15 13l3 -20m-3 20l18 -9`} fill="none" stroke="#d9822b" strokeWidth={9} />
                    ))}
                  </g>
                )}
                <MagicHat x={1452} y={deck(t, 1262) + 6} s={1.05} front />
              </g>
            )}
            {t > mg && t < mg + 1 && <Sparks t={t} n={12} x={1320} y={640} w={270} h={220} r={26} c="#ffe08a" />}
            <Poof t={t} a={mg - 0.02} x={1452} y={800} r={130} n={10} c="#e9d9ff" />
          </Sea>
          <Cross t={t} a={ma + 0.3} b={ma + 0.95} x={560} y={300} s={105} />
          <Cross t={t} a={mg + 0.22} b={up + 0.3} x={1460} y={270} s={105} />
        </g>
      )}
      {t > up && t < up + 1.3 && (
        <g>
          {[...Array(7)].map((_, i) => {
            const q = (t - up - 0.02 - i * 0.07) / 0.62;
            return q < 0 || q > 1 ? null : (
              <g key={i} transform={`translate(${rnd(i * 3) * 1800} ${-320 + q * 1800}) scale(${1.6 + rnd(i) * 1.5})`} fill="#fff" opacity={0.85}>
                <ellipse rx={190} ry={40} />
                <ellipse cx={-60} cy={-30} rx={84} ry={52} />
                <ellipse cx={50} cy={-46} rx={100} ry={64} />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

/* ---- the three places of scene 2 ---- */
const Breakfast: React.FC<{t: number; v: View}> = ({t, v}) => {
  const y = sn(t, 2.6) * 0.5 + 0.5;
  return (
    <Stage id="breakfast" v={v}>
      <Glow x={560} y={250} r={620} c="#fff0b8" o={0.5 + 0.1 * sn(t, 2)} />
      {[0, 1, 2].map((i) => {
        const bx = ((t * 70 + i * 330) % 1500) + 100,
          f = Math.sin(t * 8 + i) * 10;
        return <path key={i} d={`M${bx - 18} ${220 + i * 40 - f}Q${bx - 7} ${212 + i * 40} ${bx} ${220 + i * 40}Q${bx + 7} ${212 + i * 40} ${bx + 18} ${220 + i * 40 - f}`} stroke="#6b4a4a" strokeWidth={4} fill="none" strokeLinecap="round" />;
      })}
      <Rooster t={t} x={1330} y={660} s={1.15} flip mood="tired" a={sn(t, 3) * 3} look={0.3} shadow={false} />
      <Girl t={t} id="yawn" x={930} y={1050} gh={690} yawn={cl(y * 2.2 - 0.8)} mood="happy2" lx={0.1} ly={0.6} a={sn(t, 3.1) * 1.4} />
      <g stroke={OUT} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
        <path d="M480 900H1420L1480 960H420Z" fill="url(#pWood)" />
        <path d="M430 958H1470V1000H430Z" fill="#7a4522" />
        <path d="M470 1000L450 1240M1430 1000L1450 1240" strokeWidth={34} stroke="#5b3216" />
        <path d="M640 902H1240L1270 958H610Z" fill="#fff1d6" strokeWidth={4} />
        <path d="M640 902H1240L1244 912H634Z M618 940H1262L1270 958H610Z" fill="#ef6a55" strokeWidth={2} />
        <ellipse cx={890} cy={916} rx={150} ry={26} fill="#e9f3f5" />
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={890 + (i % 2) * 6 - 3} cy={906 - i * 15} rx={112} ry={20} fill={i % 2 ? '#e8b060' : '#f0c47c'} />
        ))}
        <path d="M850 846Q866 838 900 842Q920 846 916 856Q880 866 850 856Z" fill="#fff6c8" strokeWidth={4} />
        <path d="M1090 836H1160L1150 924H1100Z" fill="#c98a4a" />
        <path d="M1088 836H1162L1159 858H1091Z" fill="#f3dcb4" strokeWidth={4} />
        <path d="M700 926Q640 916 650 880H752Q762 916 700 926Z" fill="url(#pTeal)" />
        <ellipse cx={701} cy={880} rx={51} ry={13} fill="#7cc26a" />
      </g>
      {[860, 920, 1125, 700].map((x, i) =>
        [0, 1].map((j) => {
          const q = (t * 0.5 + i * 0.21 + j * 0.5) % 1;
          return <path key={i + '_' + j} d={`M${x + Math.sin(q * 7 + i) * 12} ${830 - q * 110}q18 -22 0 -44t0 -40`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin(q * Math.PI)} />;
        }),
      )}
    </Stage>
  );
};
const Lunch: React.FC<{t: number}> = ({t}) => (
  <g>
    <Stage id="greenwich" v={{cx: 1470, cy: 600, z: 1.9}} />
    <Sun t={t} x={960} y={150} r={62} mood="happy2" ly={0.7} />
    <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
      <path d="M560 860H1360L1480 990H440Z" fill="#fff1d6" />
      <path d="M700 860H810L770 990H620ZM950 860H1060L1070 990H930ZM1210 860H1300L1370 990H1250Z" fill="#ef6a55" strokeWidth={2} opacity=".85" />
      <path d="M1180 900Q1186 836 1240 836Q1296 836 1300 900Z" fill="url(#pTan)" />
      <path d="M1200 838Q1240 780 1282 838" fill="none" strokeWidth={9} />
    </g>
    <Roo t={t} x={920} y={940} s={1.5} bite={Math.max(0, sn(t, 1.5))} mood="happy2" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={1000 + Math.cos(t * 5 + i * 2) * 170} cy={520 + Math.sin(t * 7 + i * 2) * 60} r={6} fill={OUT} />
    ))}
  </g>
);
const Asleep: React.FC<{t: number}> = ({t}) => (
  <g>
    <Stage id="island" v={{cx: 900, cy: 700, z: 1.45}} />
    <rect width={1920} height={1080} fill="#060d2a" opacity=".22" />
    <g>
      <Glow x={1330} y={230} r={260} c="#dfe9ff" o={0.5} />
      <path d="M1360 160A84 84 0 1 0 1392 300A66 66 0 1 1 1360 160Z" fill="#fff6d8" stroke={OUT} strokeWidth={5} />
    </g>
    <Lion t={t} x={930} y={840} s={1.62} />
  </g>
);

/* 2  The Earth spins towards the east ... and someone else is fast asleep. */
const S2: React.FC<T> = ({t}) => {
  const east = wd(2, 'towards'),
    rise = wd(2, 'rise') + 0.02,
    bf = wd(2, 'breakfast') - 0.62,
    lu = wd(2, 'lunch') - 0.3,
    sl = wd(2, 'someone', 2) + 0.1;
  const m = pr(t, bf + 0.1, bf + 1.2, eio),
    zoom = kf(t, [[L(2) - 0.32, 360], [L(2) + 1, 420], [rise - 0.9, 440], [rise - 0.1, 610], [bf - 0.1, 640], [bf + 0.5, 430]]),
    gx = kf(t, [[L(2) - 0.32, 820], [L(2) + 1, 840], [rise - 0.9, 860], [rise - 0.1, 1080], [bf - 0.1, 960], [bf + 0.5, 960]]),
    gy = kf(t, [[L(2) - 0.32, 580], [rise - 0.9, 570], [rise - 0.1, 700], [bf - 0.1, 740], [bf + 0.5, 800]]),
    g: G = {x: gx + sn(t, 7) * 6, y: gy + sn(t, 6) * 5, R: zoom, lon: lonA(t), tilt: 10},
    sun = 146 + (lonA(t) - lonA(Math.max(t, T0)));
  const home = gp(g, 78.5, 22),
    noon = gp(g, 146, -22),
    night = gp(g, 18.5, 4);
  const f = pr(t, bf, bf + 0.55, eio) * (1 - pr(t, lu - 0.72, lu - 0.22, eio));
  const grow = (a: number, b: number) => 1 + 0.32 * pr(t, a, a + 0.4, back) * (1 - pr(t, b, b + 0.35));
  const r2 = 218 * popIn(t, lu, 0.4) * grow(lu, sl - 0.25),
    r3 = 218 * popIn(t, sl, 0.4) * grow(sl, LE(2) - 0.3);
  const roosters = [
    {lon: 116, lat: 33},
    {lon: 80, lat: 20},
    {lon: 38, lat: 8},
  ];
  const wire = (p: [number, number, number], x: number, y: number, o: number) => <path d={`M${p[0]} ${p[1]}L${x} ${y}`} stroke="#fff1cf" strokeWidth={7} strokeDasharray="4 16" strokeDashoffset={-t * 40} strokeLinecap="round" opacity={o} />;
  return (
    <g>
      <Paint />
      <Space t={t}>
        <Sun t={t} x={mix(1850, 1890, m)} y={mix(640, 900, m) + sn(t, 4) * 8} r={mix(120, 130, m)} mood={t > rise && t < bf ? 'laugh' : 'calm'} lx={-0.9} ly={-0.1} />
        <Globe t={t} g={g} id="s2" sun={sun}>
          <Wind g={g} lat={-6} a={g.lon - 66} b={g.lon + 48} p={pr(t, east - 0.1, east + 0.9, eio) * (t < rise - 0.7 ? 1 : 0)} />
          {t < bf + 0.5 && roosters.map((r, i) => {
            const p = gp(g, r.lon, r.lat),
              up = (12 + (r.lon - sun) / 15 - 6) / 1, // hours since its sunrise
              s = (g.R / 440) * 0.95 * cl(p[2] * 4);
            return p[2] < 0.03 ? null : <Rooster key={i} t={t} x={p[0]} y={p[1]} s={s} seed={i} mood={up < 0 ? 'sleep' : up > 0.9 ? 'tired' : 'joy'} crow={up > 0 && up < 0.9 ? 1 : 0} flap={up > 0 && up < 0.9 ? 1 : 0} a={up > 0.9 ? 6 : 0} />;
          })}
          {t > bf + 0.4 && (
            <g>
              <Pin t={t} p={home} s={0.8} />
              {t > lu - 0.2 && <Pin t={t} p={noon} s={0.8} c="#ffd23a" />}
              {t > sl - 0.2 && <Pin t={t} p={night} s={0.8} c="#7f9cff" />}
            </g>
          )}
        </Globe>
        {(() => {
          const p = gp(g, 80, 20);
          return <Crow t={t} a={rise} b={rise + 1.35} x={p[0] - 6} y={p[1] - 262} s={1} left />;
        })()}
        {m > 0 && f < 1 && t > lu - 0.6 && wire(home, 960, 480, 1)}
        {t > lu && wire(noon, 1560, 560, pr(t, lu, lu + 0.3))}
        {t > sl && wire(night, 360, 560, pr(t, sl, sl + 0.3))}
        <Win id="wl" x={1570} y={390} r={r2} z={0.6} fy={690} fx={920}>
          <Lunch t={t} />
        </Win>
        <Win id="ws" x={350} y={390} r={r3} z={0.6} fy={690} fx={930}>
          <Asleep t={t} />
        </Win>
        {t > bf && (
          <Win id="wb" x={mix(home[0], 960, pr(t, lu - 0.8, lu - 0.3))} y={mix(home[1], 262, pr(t, lu - 0.8, lu - 0.3))} r={mix(6, 218, pr(t, bf, bf + 0.3))} f={f} z={0.62} fx={930} fy={585}>
            <Breakfast t={t} v={fly(t, [[bf, 940, 640, 1.25], [lu - 0.8, 930, 640, 1.42], [lu - 0.2, 940, 690, 1.06], [LE(2), 940, 690, 1.1]])} />
          </Win>
        )}
        {t > lu - 0.35 && <Clock t={t} x={1138} y={412} r={58 * popIn(t, lu - 0.35)} h={7.5} num={false} />}
        {t > lu + 0.3 && <Clock t={t} x={1752} y={552} r={58 * popIn(t, lu + 0.3)} h={12} num={false} />}
        {t > sl + 0.3 && <Clock t={t} x={168} y={552} r={58 * popIn(t, sl + 0.3)} h={3.5} num={false} />}
      </Space>
      <Pop t={t} a={wd(2, 'east')} b={rise - 0.55} x={1440} y={870} s={130} c={GOLD}>
        east
      </Pop>
    </g>
  );
};

/* 3  One full turn is 360 degrees. It takes 24 hours. So every hour, the Earth turns 15 degrees. */
const S3: React.FC<T> = ({t}) => {
  const a = wd(3, 'full'),
    b = wd(3, 'degrees') + 0.1,
    h0 = wd(3, 'takes'),
    h1 = wd(3, 'hours') + 0.1,
    k0 = wd(3, 'hour') - 0.05,
    fif = wd(3, 'fifteen');
  const TK = 0.68,
    ticks = [0, 1, 2, 3].map((i) => k0 + i * TK),
    n = ticks.reduce((s, q) => s + pr(t, q, q + 0.2, back), 0),
    turn = pr(t, a, b, (x) => x * x * (3 - 2 * x));
  const deg = 360 * turn + n * 15; // how far the Earth has turned; seen from above the North Pole that is anticlockwise
  const g: G = {x: 760, y: 560, R: 330, lon: -deg, tilt: 90};
  const v0 = fly(t, [[L(3) - 0.32, 760, 560, 1.5], [a, 850, 505, 1.03], [b, 960, 505, 0.98], [h1, 960, 515, 1.0], [k0 - 0.1, 1110, 480, 1.24], [LE(3) + 0.6, 1120, 480, 1.27]], 0.7);
  const v = ticks.reduce((q, x) => knock(q, t, x + 0.1, 7, 0.25), v0);
  const cells = t < h0 ? 0 : Math.floor(24 * pr(t, h0, h1, lin) + 0.001);
  const pol = (q: number, r: number): [number, number] => [760 + Math.cos((q * Math.PI) / 180) * r, 560 - Math.sin((q * Math.PI) / 180) * r];
  const sector = (q0: number, q1: number, r0: number, r1: number) => {
    const n2 = Math.max(2, Math.ceil(Math.abs(q1 - q0) / 6)),
      p: string[] = [];
    for (let i = 0; i <= n2; i++) p.push(pol(mix(q0, q1, i / n2), r1).join(' '));
    for (let i = n2; i >= 0; i--) p.push(pol(mix(q0, q1, i / n2), r0).join(' '));
    return 'M' + p.join('L') + 'Z';
  };
  const me = deg % 360,
    [mx, my] = pol(me, 398),
    day = Math.cos((me * Math.PI) / 180) > -0.05,
    door = Math.max(...ticks.map((q) => pr(t, q, q + 0.12, back) * (1 - pr(t, q + 0.42, q + 0.6))), 0);
  return (
    <g>
      <Paint />
      <Stage id="clockhall" v={v} d={0.55} />
      <rect width={1920} height={1080} fill="#0a1428" opacity=".34" />
      <Motes t={t} n={34} c="#ffe2a0" o={0.6} />
      <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
        {/* meshing wheels that drive the Earth round */}
        {[[300, 900, 150, 16], [1190, 1010, 120, 13]].map(([x, y, r, nT], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${(deg * 430) / r + i * 9})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
            {[...Array(nT)].map((_, q) => (
              <rect key={q} x={-14} y={-r - 22} width={28} height={40} rx={5} fill="url(#pBrass)" transform={`rotate(${(q * 360) / nT})`} />
            ))}
            <circle r={r} fill="url(#pBrass)" />
            <circle r={r * 0.66} fill="#3a2a1c" />
            {[0, 60, 120].map((q) => (
              <rect key={q} x={-r * 0.7} y={-11} width={r * 1.4} height={22} fill="url(#pBrass)" transform={`rotate(${q})`} />
            ))}
            <circle r={r * 0.2} fill="url(#pGold)" />
          </g>
        ))}
        <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
          <g transform={`rotate(${-deg} 760 560)`}>
            {[...Array(48)].map((_, i) => (
              <rect key={i} x={748} y={84} width={24} height={34} rx={5} fill="url(#pBrass)" transform={`rotate(${i * 7.5} 760 560)`} />
            ))}
          </g>
          <circle cx={760} cy={560} r={450} fill="url(#pBrass)" />
          <circle cx={760} cy={560} r={424} fill="#14263c" />
        </g>
        {/* 24 lamps for 24 hours, fixed to the ring */}
        {[...Array(24)].map((_, i) => (
          <path key={i} d={sector(i * 15 + 1.2, i * 15 + 13.8, 352, 416)} fill={(t > k0 - 0.1 ? i < Math.round(n) : i < cells) ? GOLD : '#28435f'} stroke={OUT} strokeWidth={3} />
        ))}
        <Globe t={t} g={g} id="s3" sun={g.lon + 90} grid={pr(t, h0 - 0.2, h0 + 0.4)} halo={false}>
          {/* what has been turned so far */}
          {turn > 0 && t < h0 + 0.1 && <path d={sector(0, Math.min(359.9, 360 * turn), 0, 330)} fill={GOLD} opacity={0.4 * (1 - pr(t, h0 - 0.3, h0 + 0.1))} />}
          {t > k0 - 0.1 && [0, 1, 2, 3].map((i) => {
            const q = pr(t, ticks[i], ticks[i] + 0.2, back);
            return q <= 0 ? null : <path key={i} d={sector(0, 15 * q, 0, 330)} transform={`rotate(${-15 * (n - i - q)} 760 560)`} fill={i % 2 ? '#ff9a5a' : GOLD} opacity=".55" stroke="#fff" strokeWidth={3} />;
          })}
          <circle cx={760} cy={560} r={9} fill="#fff" stroke={OUT} strokeWidth={4} />
        </Globe>
        {/* the Sun does not move; its pointer marks noon */}
        <path d={`M1210 560L1090 ${540}V580Z`} fill="#fff3b0" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <g transform={`translate(${mx} ${my}) rotate(${90 - me})`}>
          <Girl t={t} id={day ? 'cheer' : 'yawn'} x={0} y={62 - (day ? Math.abs(sn(t, 0.7)) * 10 : 0)} gh={205} mood={day ? 'laugh' : 'calm'} yawn={day ? 0 : 1} sh={false} />
        </g>
        <Sun t={t} x={1290} y={560} r={84} mood={t > k0 ? 'happy2' : 'calm'} lx={-0.8} />
        {/* the cuckoo clock has a rooster in it */}
        <g transform="translate(1640 470)" stroke={OUT} strokeWidth={6} strokeLinejoin="round">
          <path d="M-190 -90L0 -300L190 -90Z" fill="#7a3a22" />
          <path d="M-226 -78L0 -330L226 -78L196 -58L0 -276L-196 -58Z" fill="url(#pRed)" />
          <rect x={-160} y={-96} width={320} height={390} rx={14} fill="url(#pWood)" />
          <path d="M-54 -96V-168Q0 -226 54 -168V-96Z" fill="#1a1420" />
          <g transform={`translate(0 ${-98}) scale(${0.55 + 0.75 * door})`} opacity={cl(door * 4)}>
            <Rooster t={t} x={0} y={0} s={1} crow={door} mood="joy" flap={door} shadow={false} />
          </g>
          {[-1, 1].map((d) => (
            <path key={d} d={`M${d * 54} -96V-168Q${d * mix(8, 80, door)} ${mix(-206, -190, door)} ${d * mix(2, 96, door)} ${mix(-200, -176, door)}V-96Z`} fill="url(#pTan)" strokeWidth={5} />
          ))}
          <path d={`M-60 294V${350 + sn(t, 2) * 14}M60 294V${362 - sn(t, 2) * 14}`} strokeWidth={6} />
          <path d={`M-74 ${350 + sn(t, 2) * 14}h28l8 56h-44zM46 ${362 - sn(t, 2) * 14}h28l8 56h-44z`} fill="url(#pBrass)" />
          <Clock t={t} x={0} y={100} r={132} h={t > k0 - 0.1 ? 12 + n : 12 + 24 * turn} ring={false} />
        </g>
      </g>
      {t > a && t < h0 - 0.05 && (
        <Pop t={t} a={a} b={h0 - 0.05} x={1480} y={950} s={150} c={GOLD}>
          {`${Math.round(360 * turn)}°`}
        </Pop>
      )}
      {t > h0 && (
        <Pop t={t} a={h0} b={k0 - 0.1} x={1480} y={930} s={120} c={GOLD}>
          {`${cells} hours`}
        </Pop>
      )}
      <Pop t={t} a={fif - 0.05} x={960} y={960} s={118} c={GOLD}>
        1 hour = 15°
      </Pop>
      <Point t={t} a={L(3) + 0.1} b={h0 - 0.1} x={960 + (760 - v.cx) * v.z} y={540 + (560 - v.cy) * v.z} dx={-250} dy={120} s={46}>
        North Pole
      </Point>
    </g>
  );
};

/** a pencil that a rooster rides like a rocket: the tip is at x, y */
const Pencil: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 0L-24 -58H24Z" fill="#f6d9a8" />
    <path d="M0 0L-9 -22H9Z" fill={OUT} />
    <rect x={-24} y={-300} width={48} height={242} fill="#ffc93a" />
    <rect x={-24} y={-300} width={15} height={242} fill="#ffe9a0" stroke="none" />
    <rect x={10} y={-300} width={14} height={242} fill="#d98a1c" stroke="none" />
    <rect x={-24} y={-300} width={48} height={242} fill="none" />
    <rect x={-26} y={-328} width={52} height={28} fill="#c9d5db" />
    <path d="M-24 -328V-352Q0 -372 24 -352V-328Z" fill="#ff8fa3" />
  </g>
);
const streak = '#fff0a8';
/** the zero line on the ground: it runs away from us, due north, and shoots up as a beam */
const ZeroLine: React.FC<{t: number; p: number; x0: number; x1: number; y1: number; bx: number; by: number; id: string}> = ({t, p, x0, x1, y1, bx, by, id}) => {
  if (p <= 0) return null;
  const q = Math.min(1, p / 0.6),
    up = cl((p - 0.6) / 0.4),
    y = mix(1150, y1, 1 - (1 - q) ** 1.8),
    f = (1150 - y) / (1150 - y1),
    x = mix(x0, x1, f),
    w = mix(30, 5, f);
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="1" y2="0">
          <stop offset="0" stopColor="#ffe27a" stopOpacity="0" />
          <stop offset=".07" stopColor="#ffe27a" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffe27a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`M${x0 - 74} 1150H${x0 + 74}L${x + w * 2.4} ${y}H${x - w * 2.4}Z`} fill={GOLD} opacity={0.38 + 0.08 * sn(t, 1.1)} />
      <path d={`M${x0 - 30} 1150H${x0 + 30}L${x + w} ${y}H${x - w}Z`} fill="#fffbe0" stroke={GOLD} strokeWidth={5} />
      {up > 0 && (
        <g style={{mixBlendMode: 'screen'}}>
          <rect x={bx - 34} y={by - 900 * up} width={68} height={900 * up} fill={`url(#${id})`} opacity={0.45 + 0.08 * sn(t, 0.9)} />
          <rect x={bx - 9} y={by - 900 * up} width={18} height={900 * up} fill={`url(#${id})`} />
        </g>
      )}
      {up > 0 && <Glow x={bx} y={by} r={90 + 10 * sn(t, 0.8)} c="#ffe27a" o={up} />}
      {q < 1 && <Glow x={x} y={y} r={110} c="#ffe27a" />}
    </g>
  );
};
/** a round opening from one place into another */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = GOLD}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2000} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2000} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );

/* 4  To count those degrees, mapmakers drew lines from pole to pole ... through Greenwich ... through Ujjain. */
const S4: React.FC<T> = ({t}) => {
  const c0 = wd(4, 'count') - 0.05,
    draw = wd(4, 'drew') - 0.05,
    all = wd(4, 'pole', 2) - 0.05,
    zero = wd(4, 'Zero') - 0.15,
    gr = wd(4, 'Greenwich') - 0.3,
    whip = wd(4, 'Long') - 0.12,
    own = wd(4, 'had'),
    uj = wd(4, 'Ujjain');
  const dive = pr(t, zero + 0.35, gr + 0.25, ei),
    R = Math.exp(mix(Math.log(mix(400, 440, pr(t, L(4), all))), Math.log(3600), dive)),
    g: G = {x: 960, y: mix(550, 540 + 0.7826 * R, Math.sqrt(dive)), R, lon: kf(t, [[L(4) - 0.32, 52], [zero - 0.1, 12], [zero + 0.45, 0]], lin), tilt: 0};
  const p1 = pr(t, draw, all + 0.1, lin),
    ME = 30,
    tip = gp(g, ME, 90 - 180 * p1);
  const hops = [0, 1, 2, 3].map((i) => c0 + 0.1 + i * 0.4),
    hn = hops.slice(1).reduce((s, q) => s + pr(t, q - 0.22, q + 0.04, (x) => x), 0),
    air = hops.slice(1).reduce((s, q) => s + Math.sin(Math.PI * cl((t - q + 0.22) / 0.26)), 0),
    ro = gp(g, 15 + 15 * hn, 0),
    ride = t > draw - 0.32;
  const slide = pr(t, whip, whip + 0.55, eio);
  const vg = fly(t, [[gr, 720, 560, 2.4], [gr + 0.75, 850, 600, 1.14], [whip, 900, 600, 1.2]]),
    vu = fly(t, [[whip, 1100, 600, 1.25], [own - 0.2, 940, 600, 1.08], [wd(4, 'zero', 2), 980, 560, 1.14], [LE(4) + 0.6, 970, 575, 1.17]]);
  return (
    <g>
      <Paint />
      {t < gr + 0.7 && (
        <Space t={t}>
          <Sun t={t} x={1960} y={300} r={100} mood="calm" lx={-1} />
          <Globe t={t} g={g} id="s4" sun={g.lon + 40} grid={t > draw ? (t > zero ? mix(1, 0.35, pr(t, zero, zero + 0.3)) : 1) : 0} line={(l) => (l === ME ? p1 : t < all ? 0 : pr(t, all + 0.05 + Math.abs(((l - ME + 540) % 360) - 180) * 0.0048, all + 0.7 + Math.abs(((l - ME + 540) % 360) - 180) * 0.0048, eio))}>
            {t < draw + 0.4 && hops.map((q, i) => {
              const [x, y] = gp(g, 15 + i * 15, 0),
                k = popIn(t, q) * (1 - pr(t, draw, draw + 0.35));
              return k <= 0 ? null : (
                <g key={i} transform={`translate(${x} ${y}) scale(${k})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
                  <circle r={9} fill="#fff" />
                  <rect x={-49} y={16} width={98} height={56} rx={12} fill="#fff1cf" />
                  <g stroke="none"><Txt x={2} y={57} s={38} c="#24303c">{`${15 + i * 15}°`}</Txt></g>
                </g>
              );
            })}
            {!ride && <Rooster t={t} x={ro[0]} y={ro[1] - 6 - air * 74} s={1.25} hat="map" mood="joy" flap={air} />}
            {t > all - 0.1 && t < all + 1.6 && [...Array(7)].map((_, i) => {
              const l = ME + (i - 3) * 15,
                q = pr(t, all + 0.05 + Math.abs(i - 3) * 0.072, all + 0.7 + Math.abs(i - 3) * 0.072, eio),
                [x, y, z] = gp(g, l, 90 - 180 * q);
              return i === 3 || q <= 0 || q >= 1 || z < 0 ? null : <Glow key={i} x={x} y={y} r={46} c="#fff3b0" />;
            })}
            {t > zero && (
              <g>
                <path d={poleLine(g, 0)} stroke={GOLD} strokeWidth={34} opacity=".35" fill="none" strokeLinecap="round" />
                <path d={poleLine(g, 0, 0, pr(t, zero, zero + 0.4))} stroke="#fff6c8" strokeWidth={13} fill="none" strokeLinecap="round" />
              </g>
            )}
          </Globe>
          {ride && t < all + 0.75 && (
            <g transform={`translate(${mix(ro[0] + 60, tip[0], pr(t, draw - 0.32, draw))} ${mix(ro[1] - 260, tip[1], pr(t, draw - 0.32, draw)) + pr(t, all + 0.12, all + 0.7, ei) * 900}) rotate(${mix(-10, 24, p1) + sn(t, 0.16) * 2})`}>
              <Pencil x={0} y={0} s={0.66} />
              <Rooster t={t} x={6} y={-230} s={1.15} hat="map" mood={p1 > 0.8 ? 'shock' : 'joy'} flap={1} shadow={false} a={-10} />
            </g>
          )}
          <Point t={t} a={wd(4, 'pole') - 0.05} b={zero} x={960} y={g.y - R} dx={-330} dy={40} s={46}>
            North Pole
          </Point>
          <Point t={t} a={all} b={zero} x={960} y={g.y + R} dx={-330} dy={-40} s={46}>
            South Pole
          </Point>
          <Pop t={t} a={wd(4, 'longitude') - 0.05} b={zero + 0.35} x={1580} y={890} s={92} c="#e9fbff">
            longitude
          </Pop>
        </Space>
      )}
      {t > gr && t < whip + 0.6 && (
        <g transform={`translate(${-slide * 1960} 0)`}>
          <Iris id="i4g" x={960} y={540} p={pr(t, gr, gr + 0.5, ei)}>
            <Stage id="greenwich" v={vg}>
              <Clouds t={t} y={120} n={3} c="#ffffff" o={0.3} v={26} />
              <ZeroLine t={t} p={1} x0={960} x1={742} y1={826} bx={668} by={250} id="zg" />
              <Sign t={t} x={560} y={1010} a={gr + 0.35} w={200} s={50}>west</Sign>
              <Sign t={t} x={1230} y={1010} a={gr + 0.45} w={200} s={50}>east</Sign>
              {(() => {
                const q = (t - gr) / 0.62,
                  e = Math.floor(q) % 2 ? 1 - (q % 1) : q % 1;
                return <Rooster t={t} x={mix(690, 880, cl(e * 1.6 - 0.3))} y={900 - Math.sin(Math.PI * cl(e * 1.6 - 0.3)) * 60} s={0.8} flip={Math.floor(q) % 2 === 1} mood="joy" flap={0.7} />;
              })()}
              <Girl t={t} id="clock" x={935} y={1062} gh={560} mood="happy2" lx={-0.6} ly={0.5} a={sn(t, 1.8) * 1.5} />
            </Stage>
          </Iris>
          <Pop t={t} a={gr + 0.3} b={whip + 0.4} x={1500} y={250} s={180} c={GOLD}>
            0°
          </Pop>
          <Pop t={t} a={gr + 0.55} b={whip + 0.4} x={1500} y={420} s={62}>
            Greenwich, London
          </Pop>
        </g>
      )}
      {t > whip && (
        <g transform={`translate(${(1 - slide) * 1960} 0)`}>
          <Stage id="ujjain" v={vu}>
            {[...Array(44)].map((_, i) => {
              const q = rnd(i * 2.1),
                life = Math.abs(sn(t, 2 + rnd(i) * 2, rnd(i * 7)));
              return <rect key={i} x={mix(740, 1500, rnd(i * 5.3)) + sn(t, 4, rnd(i)) * 16} y={mix(790, 1015, q)} width={(20 + 60 * q) * life} height={2 + 4 * q} rx={3} fill="#fff0c0" opacity={0.7 * life} />;
            })}
            <Glow x={1700} y={520} r={420} c="#ffd98a" o={0.35 + 0.05 * sn(t, 2.2)} />
            {[0, 1, 2, 3, 4].map((i) => {
              const bx = ((t * 80 + i * 90) % 2300) - 150,
                by = 250 + (i % 3) * 34,
                f = Math.sin(t * 8 + i) * 13;
              return <path key={i} d={`M${bx - 24} ${by - f}Q${bx - 9} ${by - 9} ${bx} ${by}Q${bx + 9} ${by - 9} ${bx + 24} ${by - f}`} stroke="#6b3a2a" strokeWidth={5} fill="none" strokeLinecap="round" />;
            })}
            <ZeroLine t={t} p={pr(t, own, wd(4, 'own') + 0.1, lin)} x0={1010} x1={1035} y1={708} bx={1036} by={196} id="zu" />
            <Rooster t={t} x={282} y={590 - hop(t, own + 0.2, 0.4) * 50} s={1} hat="map" mood={t > uj ? 'joy' : t > own + 0.2 ? 'shock' : 'calm'} flap={t > uj ? 1 : 0} shadow={false} look={0.8} />
            {t < uj - 0.1 ? (
              <Girl t={t} id="walk" x={mix(330, 760, pr(t, whip + 0.2, uj - 0.7, lin))} y={1072} gh={560} go={t < uj - 0.7 ? 1.9 : 0} mood={t > own + 0.3 ? 'happy2' : 'calm'} lx={0.8} ly={-0.3} />
            ) : (
              <Girl t={t} id="cheer" x={760} y={1062 - hop(t, uj - 0.1, 0.5) * 90} gh={560} mood="laugh" a={sn(t, 0.9) * 3} />
            )}
          </Stage>
          <Motes t={t} n={26} c="#ffe2a0" o={0.6} />
          <Pop t={t} a={wd(4, 'zero', 2)} b={uj - 0.15} x={1390} y={250} s={74}>
            India's own zero line
          </Pop>
          <Pop t={t} a={uj - 0.1} x={1390} y={260} s={150} c={GOLD}>
            Ujjain
          </Pop>
        </g>
      )}
      {t > whip - 0.1 && t < whip + 1.35 && (
        <g>
          <Streaks t={t} n={22} v={5200} c={streak} o={0.55 * Math.sin(Math.PI * cl((t - whip) / 0.7))} />
          <Clock t={t} x={960} y={430} r={190 * popIn(t, whip) * (1 - pr(t, whip + 1.05, whip + 1.35, ei))} h={12 - (t - whip) * 7} />
        </g>
      )}
    </g>
  );
};

/* 5  Go east from zero, and add one hour for every fifteen degrees. Go west, and take one hour away. */
const S5: React.FC<T> = ({t}) => {
  const go = wd(5, 'and') - 0.05,
    west = wd(5, 'Go', 2),
    back0 = west + 0.4;
  const STEP = 1.03,
    W = 0.72;
  const cE = [1, 2, 3].map((i) => go + i * STEP),
    cW = [1, 2, 3].map((i) => back0 + i * W + 0.02);
  const lon = kf(t, [[go, 0], [cE[2], 45], [back0, 45], [cW[2], 0], [cW[2] + W, -15]], lin);
  const tick = (q: number) => pr(t, q - 0.05, q + 0.33, back),
    h = 12 + cE.reduce((s, q) => s + tick(q), 0) - cW.reduce((s, q) => s + tick(q), 0);
  const left = t > west - 0.05,
    walking = (t > go && t < cE[2]) || t > back0;
  let v = fly(t, [[L(5) - 0.32, 960, 640, 1.5], [go - 0.1, 990, 630, 1.36], [go + 0.9, 1010, 570, 1.03], [cE[2], 1010, 560, 1.06], [west + 0.05, 990, 620, 1.27], [back0 + 0.5, 980, 620, 1.25], [back0 + 1.3, 1010, 560, 1.03], [LE(5) + 0.6, 1010, 555, 1.0]], 0.7);
  [...cE, ...cW].forEach((q) => (v = knock(v, t, q, 7, 0.25)));
  const g: G = {x: 960, y: 640, R: 620, lon, tilt: 22},
    foot = gp(g, lon, -9),
    wx = 1650,
    wy = 330,
    wr = 190,
    mm = (((h % 1) + 1) % 1) * 360;
  return (
    <g>
      <Paint />
      <Space t={t} v={v} />
      <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
        <Globe t={t} g={g} id="s5" sun={0} grid={0.8}>
          <path d={poleLine(g, 0)} stroke={GOLD} strokeWidth={26} opacity=".35" fill="none" strokeLinecap="round" />
          <path d={poleLine(g, 0)} stroke="#fff6c8" strokeWidth={10} fill="none" strokeLinecap="round" />
          <Wind key={left ? 'w' : 'e'} g={g} lat={6} a={lon + (left ? -17 : 17)} b={lon + (left ? -58 : 58)} p={left ? pr(t, west, west + 0.5) : pr(t, wd(5, 'east') - 0.1, wd(5, 'east') + 0.5) * (1 - pr(t, west - 0.3, west - 0.1))} c={left ? '#ff9a80' : GOLD} w={18} h={1} />
          {[...Array(13)].map((_, i) => {
            const l = -75 + i * 15,
              p = gp(g, l, 47),
              n = l / 15,
              k = popIn(t, L(5) + 0.2 + Math.abs(n) * 0.07) * cl((74 - Math.abs(l - lon)) / 12);
            const near = cl(1 - Math.abs(l - lon) / 9);
            return k <= 0.02 ? null : (
              <g key={i} opacity={cl(p[2] * 5)}>
                {near > 0 && <Glow x={p[0]} y={p[1]} r={110 * near} c="#ffe27a" />}
                <Clock t={t} x={p[0]} y={p[1]} r={(40 + 12 * near) * k} h={12 + n} num={false} ring={false} />
                <text x={p[0]} y={p[1] + 78 * k + near * 12} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={27 * k} fill="#fff" stroke={OUT} strokeWidth={8} paintOrder="stroke">
                  {n ? `${Math.abs(l)}° ${n > 0 ? 'E' : 'W'}` : '0°'}
                </text>
              </g>
            );
          })}
          <Girl t={t} id={left ? 'walkleft' : 'walk'} x={foot[0]} y={foot[1]} gh={430} go={walking ? 2.1 : 0} mood="happy2" lx={0.7} a={left ? pr(t, west - 0.05, west + 0.2) * 2 : 0} />
          {[...cE, ...cW].map((q, i) => (
            <Poof key={i} t={t} a={q} x={foot[0]} y={foot[1]} r={70} n={8} c={i < 3 ? '#fff0b0' : '#ffd0c0'} />
          ))}
        </Globe>
      </g>
      <g transform={`translate(${(1 - pr(t, go - 0.5, go, back)) * 600} 0)`}>
        <Clock t={t} x={wx} y={wy} r={wr} h={h} />
        <g transform={`rotate(${mm} ${wx} ${wy})`}>
          <Rooster t={t} x={wx} y={wy - 138} s={0.8} mood={mm > 8 && mm < 350 ? 'shock' : left ? 'dizzy' : 'joy'} flap={mm > 8 && mm < 350 ? 1 : 0} shadow={false} flip={left} />
        </g>
      </g>
      <Pop t={t} a={wd(5, 'add') - 0.05} b={west - 0.15} x={310} y={130} s={92} c={GOLD}>
        +1 hour
      </Pop>
      <Pop t={t} a={wd(5, 'fifteen') - 0.05} b={west - 0.15} x={290} y={240} s={56}>
        every 15°
      </Pop>
      <Pop t={t} a={wd(5, 'take') - 0.05} x={310} y={130} s={92} c="#ff9a80">
        −1 hour
      </Pop>
      <Pop t={t} a={wd(5, 'east') - 0.05} b={go + 0.5} x={1540} y={890} s={120} c={GOLD}>
        east
      </Pop>
      <Pop t={t} a={wd(5, 'west') - 0.05} b={back0 + 0.9} x={380} y={890} s={120} c="#ff9a80">
        west
      </Pop>
    </g>
  );
};

/* 6  India is wide ... But the whole country keeps one clock: five and a half hours ahead of Greenwich. */
const Halves: React.FC<{id: string; x: number; west: any; east: any; o?: number}> = ({id, x, west, east, o = 1}) => (
  <g opacity={o}>
    <defs>
      <clipPath id={id + 'w'}>
        <path d={`M-200 -100H${x + 70}L${x - 70} 1180H-200Z`} />
      </clipPath>
      <clipPath id={id + 'e'}>
        <path d={`M2200 -100H${x + 70}L${x - 70} 1180H2200Z`} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${id}w)`}>{west}</g>
    <g clipPath={`url(#${id}e)`}>{east}</g>
    <path d={`M${x + 70} -100L${x - 70} 1180`} stroke={OUT} strokeWidth={26} />
    <path d={`M${x + 70} -100L${x - 70} 1180`} stroke="#fff1cf" strokeWidth={12} />
  </g>
);
const S6: React.FC<T> = ({t}) => {
  const wide = wd(6, 'wide'),
    sp = wd(6, 'The') - 0.15,
    dE = wd(6, 'far') + 0.02,
    dW = wd(6, 'far', 2) + 0.1,
    one = wd(6, 'one') + 0.1,
    twin = wd(6, 'five') - 0.35,
    wind = wd(6, 'five');
  const g: G = {x: 960 + sn(t, 6) * 8, y: 540 + 1500 * 0.12 + sn(t, 5) * 6, R: mix(1150, 1560, pr(t, L(6) - 0.32, sp + 0.3, eo)), lon: 82.5, tilt: 15};
  const open = pr(t, sp, sp + 0.5, eio);
  const kE = pr(t, dE, dE + 0.7),
    kW = pr(t, dW, dW + 0.6),
    hour = 5 + 2 * pr(t, dE + 0.15, dW + 0.05, lin);
  const boom = one,
    drop = pr(t, boom - 0.32, boom, ei),
    part = pr(t, twin, twin + 0.5, eio);
  const vE = knock(fly(t, [[sp, 900, 560, 1.18], [dE + 0.6, 960, 540, 1.04], [one, 960, 540, 1.1]]), t, boom, 22),
    vW = knock(fly(t, [[sp, 1000, 600, 1.05], [dW - 0.2, 960, 600, 1.16], [one, 960, 600, 1.1]]), t, boom, 22),
    vv = fly(t, [[twin, 960, 560, 1.16], [LE(6) + 0.6, 960, 560, 1.06]]);
  const jolt = hop(t, boom, 0.36) * 60;
  const a = gp(g, 69, 23),
    b = gp(g, 97, 27);
  const windH = 5.5 * pr(t, wind, wd(6, 'half') + 0.35, eio);
  return (
    <g>
      <Paint />
      {open < 1 && (
        <Space t={t}>
          <Globe t={t} g={g} id="s6" sun={186 - 3 * (t - L(6))}>
            <Glow x={gp(g, 79, 22)[0]} y={gp(g, 79, 22)[1]} r={430 + 24 * sn(t, 1.6)} c="#ffd36a" o={0.55} />
            <Pin t={t} p={gp(g, 78.5, 17)} s={1.5} />
          </Globe>
          <g opacity={cl((t - wide + 0.25) * 8)} strokeLinejoin="round" strokeLinecap="round">
            {(() => {
              const q = pr(t, wide - 0.2, wide + 0.3, back),
                m = [(a[0] + b[0]) / 2, 236],
                w = ((b[0] - a[0]) / 2) * q,
                d = `M${m[0] - w + 34} ${m[1]}H${m[0] + w - 34}M${m[0] - w} ${m[1]}l46 -34v68zM${m[0] + w} ${m[1]}l-46 -34v68z`;
              return (
                <g>
                  <path d={d} stroke={OUT} strokeWidth={34} fill={OUT} />
                  <path d={d} stroke={GOLD} strokeWidth={15} fill={GOLD} />
                </g>
              );
            })()}
          </g>
          <Rooster t={t} x={b[0] - 10} y={b[1] + 96} s={1.25} mood="tired" />
          <Rooster t={t} x={a[0] + 20} y={a[1] + 60} s={1.25} mood="sleep" hat="mask" />
        </Space>
      )}
      {open > 0 && part < 1 && (
        <g>
          <clipPath id="s6open">
            <path d={`M${960 + 70 - open * 1200} -100H${960 + 70 + open * 1200}L${960 - 70 + open * 1200} 1180H${960 - 70 - open * 1200}Z`} />
          </clipPath>
          <g clipPath="url(#s6open)">
            <Halves
              id="h6"
              x={960}
              west={
                <g transform="translate(-430 0)">
                  <Stage id="breakfast" v={vW}>
                    <rect x={-100} y={-60} width={2120} height={1200} fill="#0a1540" opacity={0.74 * (1 - kW)} />
                    {[...Array(22)].map((_, i) => (
                      <Spark key={i} x={520 + rnd(i * 3.3) * 900} y={rnd(i * 5.1) * 300} r={(4 + 8 * Math.abs(sn(t, 2, rnd(i)))) * (1 - kW)} />
                    ))}
                    {kW > 0 && <Glow x={900} y={330} r={900 * kW} c="#ffdf9a" o={0.6} />}
                    <Rooster t={t} x={1010} y={662 - hop(t, dW + 0.15, 0.4) * 60 - jolt} s={1.75} seed={2} hat={t < dW + 0.15 ? 'mask' : undefined} mood={t < dW + 0.12 ? 'sleep' : t > boom ? 'shock' : 'joy'} crow={t > dW + 0.15 && t < dW + 1 ? 1 : 0} flap={t > dW + 0.15 && t < dW + 1 ? 1 : 0} shadow={false} />
                  </Stage>
                </g>
              }
              east={
                <g transform="translate(440 0)">
                  <Stage id="hills" v={vE}>
                    <rect x={-100} y={-60} width={2120} height={1200} fill="#0a1540" opacity={0.6 * (1 - kE)} />
                  </Stage>
                  <Lit id="hills" v={vE} d={1} x={760} y={280} r={1500} on={kE} />
                  <Stage id="hills" v={vE} op={0}>
                    {kE > 0 && <Glow x={610} y={250} r={520 * kE} c="#ffe08a" o={0.8} />}
                    {[0, 1, 2].map((i) => (
                      <ellipse key={i} cx={700 + i * 330 + sn(t, 9, i * 0.3) * 120} cy={560 + i * 70} rx={360} ry={44} fill="#fff" opacity={0.12 + 0.05 * sn(t, 4, i)} />
                    ))}
                    <Girl t={t} id="yawn" x={1185} y={1040 - jolt * 0.5} gh={560} yawn={t < dE + 1.1 ? cl((t - dE + 0.5) * 3) : 0} shut={t < dE - 0.1 ? 1 : 0} mood={t > boom ? 'shock' : 'happy2'} lx={t > dE + 1.1 ? -0.8 : 0} o={1} />
                    <Rooster t={t} x={700} y={1010 - hop(t, dE + 0.15, 0.4) * 60 - jolt} s={1.75} mood={t < dE + 0.1 ? 'sleep' : t > boom ? 'shock' : t > dE + 1.3 ? 'tired' : 'joy'} crow={t > dE + 0.12 && t < dE + 1.1 ? 1 : 0} flap={t > dE + 0.12 && t < dE + 1.1 ? 1 : 0} flip={t > dE + 1.3} />
                  </Stage>
                </g>
              }
            />
          </g>
          <Crow t={t} a={dE + 0.18} b={dE + 1.15} x={1150} y={500} s={0.8} />
          <Crow t={t} a={dW + 0.2} b={boom - 0.35} x={470} y={300} s={0.95} left />
          <Pop t={t} a={dE} b={boom - 0.3} x={1520} y={130} s={84} c={GOLD}>
            far east
          </Pop>
          <Pop t={t} a={dW - 0.1} b={boom - 0.3} x={400} y={130} s={84} c={GOLD}>
            far west
          </Pop>
          {t > dE && t < boom - 0.1 && (
            <g>
              <Clock t={t} x={960} y={250} r={128 * popIn(t, dE) * (1 - pr(t, boom - 0.4, boom - 0.1, ei))} h={hour} />
              <Pop t={t} a={wd(6, 'two')} b={boom - 0.4} x={960} y={470} s={84}>
                2 hours
              </Pop>
            </g>
          )}
        </g>
      )}
      {part > 0 && (
        <Halves
          id="h6b"
          x={960}
          o={part}
          west={
            <g transform="translate(-300 0)">
              <Stage id="greenwich" v={vv}>
                <Clouds t={t} y={140} n={3} c="#ffffff" o={0.35} v={26} />
                <Rooster t={t} x={525} y={985} s={1.4} hat="map" mood={t > wind + 0.6 ? 'shock' : 'calm'} look={0.9} />
              </Stage>
            </g>
          }
          east={
            <g transform="translate(330 0)">
              <Stage id="ujjain" v={vv}>
                <Glow x={1500} y={450} r={460} c="#ffd98a" o={0.45} />
                {[...Array(20)].map((_, i) => (
                  <rect key={i} x={mix(740, 1450, rnd(i * 5.3)) + sn(t, 4, rnd(i)) * 16} y={mix(800, 1010, rnd(i * 2.1))} width={50 * Math.abs(sn(t, 2.4, rnd(i)))} height={4} rx={2} fill="#fff0c0" opacity=".7" />
                ))}
              </Stage>
              <Girl t={t} id="cheer" x={1350} y={1050 - Math.abs(sn(t, 1.1)) * 50} gh={470} mood="laugh" a={sn(t, 1.1) * 3} />
            </g>
          }
        />
      )}
      {t > boom - 0.32 && (
        <g>
          <g transform={`translate(0 ${-(1 - drop) * 1100 - hop(t, boom, 0.3) * 26})`}>
            {part <= 0 && <Clock t={t} x={960} y={520} r={285} h={7} mood="happy2" num={false} />}
          </g>
          {part > 0 && (
            <g>
              <Clock t={t} x={mix(960, 470, part)} y={mix(520, 400, part)} r={mix(285, 205, part)} h={mix(7, 12, part)} />
              <Clock t={t} x={mix(960, 1450, part)} y={mix(520, 400, part)} r={mix(285, 205, part)} h={t < wind ? mix(7, 12, part) : 12 + windH} />
            </g>
          )}
          {[-1, 0, 1].map((i) => (
            <Poof key={i} t={t} a={boom} x={960 + i * 220} y={800} r={170} n={10} c="#fff1d6" />
          ))}
        </g>
      )}
      <Pop t={t} a={wd(6, 'clock') - 0.05} b={twin} x={960} y={930} s={130} c={GOLD}>
        one clock
      </Pop>
      <Pop t={t} a={twin + 0.35} x={470} y={690} s={76}>
        Greenwich
      </Pop>
      <Pop t={t} a={twin + 0.45} x={1450} y={690} s={76}>
        India
      </Pop>
      <Pop t={t} a={wd(6, 'half') - 0.02} x={960} y={930} s={124} c={GOLD}>
        +5 h 30 min
      </Pop>
    </g>
  );
};

/** the date line on the map: straight along 180, or with one gentle bend to the east round some invented islands. It stays in open sea */
const bent = (k: number) => (lat: number) => 180 + 12.5 * k * Math.exp(-(((lat + 6) / 11) ** 4));
const DateLine: React.FC<{t: number; g: G; p?: number; k?: number; w?: number; o?: number}> = ({t, g, p = 1, k = 0, w = 1, o = 1}) => {
  if (p <= 0) return null;
  const N = 60,
    S = -58,
    at = (q: number) => (90 - mix(N, S, q)) / 180,
    d = poleLine(g, bent(k), at(0), at(p));
  return (
    <g fill="none" strokeLinecap="round" opacity={o}>
      <path d={d} stroke={LINE} strokeWidth={54 * w} opacity={0.22 + 0.05 * sn(t, 1.3)} />
      <path d={d} stroke={LINE} strokeWidth={26 * w} opacity=".55" />
      <path d={d} stroke="#f2fffb" strokeWidth={10 * w} />
      {[...Array(8)].map((_, i) => {
        const q = (t * 0.16 + i / 8) % 1,
          lat = mix(S, N, q),
          [x, y, z] = gp(g, bent(k)(lat), lat);
        return q > p && p < 1 ? null : z < 0.05 || mix(N, S, p) > lat ? null : <circle key={i} cx={x} cy={y} r={11 * w} fill="#fff" />;
      })}
    </g>
  );
};

/* 7  Now, the problem. Halfway round to the east, twelve hours ahead; to the west, twelve hours behind. The same place, two days. */
const S7: React.FC<T> = ({t}) => {
  const two = wd(7, 'problem') - 0.05,
    e0 = wd(7, 'halfway') - 0.1,
    e1 = wd(7, 'twelve') + 0.25,
    w0 = wd(7, 'halfway', 2) - 0.1,
    w1 = wd(7, 'twelve', 2) + 0.25,
    dive = wd(7, 'same') - 0.55,
    bump = wd(7, 'place') - 0.02,
    days = wd(7, 'two') - 0.05;
  const qe = pr(t, e0, e1, lin),
    qw = pr(t, w0, w1, lin),
    g: G = {x: 960, y: 685, R: 430, lon: 0, tilt: 58},
    split = pr(t, two, two + 0.35, back);
  const v = fly(t, [[L(7) - 0.32, 960, 650, 1.45], [two + 0.5, 960, 610, 1.3], [e0 + 0.7, 975, 540, 1.0], [w0, 960, 540, 1.02], [w1, 960, 520, 1.05], [dive - 0.1, 960, 470, 1.15], [dive + 0.55, 960, 300, 3.6]], 0.6);
  const lonE = mix(16, 172, qe) - 16 * (1 - split),
    lonW = -mix(16, 172, qw) + 16 * (1 - split),
    place = (lon: number) => {
      const p = gp(g, lon, 50);
      return {x: p[0], y: p[1], z: p[2], gh: mix(150, 262, cl((p[2] + 0.1) / 1.1))};
    };
  const E = place(lonE),
    W = place(lonW),
    goE = t > e0 && t < e1,
    goW = t > w0 && t < w1;
  const walkers = [
    <Girl key="e" t={t} id={lonE < 90 ? 'walk' : 'walkleft'} x={E.x} y={E.y} gh={E.gh} go={goE ? 3.2 : 0} mood={qe >= 1 ? 'calm' : 'happy2'} lx={0.7} shut={qe >= 1 && t < w1 ? 1 : 0} />,
    <Girl key="w" t={t} id={lonW > -90 ? 'walkleft' : 'walk'} x={W.x} y={W.y} gh={W.gh} go={goW ? 3.2 : 0} mood="happy2" lx={0.7} />,
  ];
  if (E.z > W.z) walkers.reverse();
  const flag = Math.max(hop(t, e0 - 0.15, 0.6), hop(t, w0 - 0.15, 0.6)),
    pole = gp(g, 0, 90);
  const trail = (a: number, b: number, c: string) => (
    <g fill="none" strokeLinecap="round">
      <path d={parallel(g, 50, a, b)} stroke={c} strokeWidth={30} opacity=".35" />
      <path d={parallel(g, 50, a, b)} stroke={c} strokeWidth={11} />
    </g>
  );
  /* second shot: the same bit of sea, at midnight */
  const op = pr(t, dive + 0.2, dive + 0.75, ei),
    near = pr(t, dive + 0.2, bump, lin),
    off = pr(t, bump, bump + 0.4, eo),
    xl = mix(430, 850, near) - off * 215,
    xr = mix(1490, 1070, near) + off * 215;
  const vs = knock(fly(t, [[dive + 0.2, 960, 760, 1.5], [bump, 960, 720, 1.36], [bump + 0.5, 960, 600, 1.08], [days, 960, 590, 1.05], [LE(7) + 0.5, 960, 580, 1.12]], 0.6), t, bump, 18);
  const side = Math.floor((t - bump) / 0.55) % 2 === 0;
  return (
    <g>
      <Paint />
      {op < 1 && (
        <g>
          <Space t={t} v={v} />
          <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
            <Globe t={t} g={g} id="s7" sun={0} grid={0.65}>
              <path d={poleLine(g, 0)} stroke={GOLD} strokeWidth={18} opacity=".4" fill="none" strokeLinecap="round" />
              <path d={poleLine(g, 0)} stroke="#fff6c8" strokeWidth={7} fill="none" strokeLinecap="round" />
              {qe > 0 && trail(0, lonE, GOLD)}
              {qw > 0 && trail(0, lonW, '#ff9a80')}
              <Rooster t={t} x={pole[0]} y={pole[1]} s={0.8} mood={flag > 0.1 ? 'joy' : 'calm'} crow={flag > 0.3 ? 1 : 0} hat="map" flip={t > w0 - 0.3} look={0.8} />
              <g transform={`translate(${pole[0] + (t > w0 - 0.3 ? -34 : 34)} ${pole[1] - 62}) rotate(${(t > w0 - 0.3 ? -1 : 1) * mix(-14, 74, flag) + sn(t, 0.5) * 4}) scale(${t > w0 - 0.3 ? -1 : 1} 1)`} stroke={OUT} strokeWidth={4} strokeLinejoin="round">
                <path d="M0 10V-112" strokeWidth={8} strokeLinecap="round" />
                {[0, 1, 2].map((i) => [0, 1].map((j) => <rect key={i + '_' + j} x={2 + i * 24} y={-110 + j * 24 + sn(t, 0.5, -i * 0.12) * 5} width={24} height={24} strokeWidth={2} fill={(i + j) % 2 ? '#fff' : '#1c3048'} />))}
              </g>
              {t < two + 0.04 ? <Girl t={t} id="clock" x={960} y={E.y} gh={E.gh} mood="worry" lx={0.4} ly={0.3} /> : walkers}
              <Poof t={t} a={two} x={960} y={E.y - 120} r={110} n={12} c="#fff6d8" />
            </Globe>
          </g>
          {([[1, 1655, lonE < 90 ? 0 : 1, 12 + 12 * qe, qe, GOLD], [-1, 265, 0, 12 - 12 * qw, qw, '#ff9a80']] as const).map(([d, x, , h, q, c]) => {
            const k = popIn(t, two + 0.15) * (1 - pr(t, dive, dive + 0.25, ei));
            return k <= 0.01 ? null : (
              <g key={d} transform={`translate(${x} 330) scale(${k})`}>
                <Glow x={0} y={0} r={260} c={c} o={0.25 + 0.35 * (q > 0 && q < 1 ? 1 : 0)} />
                <Clock t={t} x={0} y={0} r={158} h={h} />
                <DayCard t={t} x={0} y={490} s={0.82} id={'d7' + d} seq={d > 0 ? [[0, 'SAT'], [e1 - 0.02, 'SUN']] : [[0, 'SAT']]} />
              </g>
            );
          })}
          <Pop t={t} a={wd(7, 'twelve') - 0.05} b={dive} x={1610} y={630} s={78} c={GOLD}>
            +12 hours
          </Pop>
          <Pop t={t} a={wd(7, 'twelve', 2) - 0.05} b={dive} x={310} y={630} s={78} c="#ff9a80">
            −12 hours
          </Pop>
        </g>
      )}
      <Iris id="i7" x={960} y={380} p={op} c={LINE}>
        <Sea
          t={t}
          v={vs}
          night={0.1}
          behind={
            <g>
              <rect x={-100} y={-60} width={2120} height={1200} fill="#4562ac" style={{mixBlendMode: 'multiply'}} />
              {[...Array(26)].map((_, i) => (
                <Spark key={i} x={900 + rnd(i * 3.7) * 1050} y={rnd(i * 5.1) * 640} r={4 + 9 * Math.abs(sn(t, 2 + rnd(i), rnd(i * 2)))} c="#e4f3ff" />
              ))}
            </g>
          }
        >
          <Raft t={t} x={590} y={FLOOR} w={640} />
          <Raft t={t} x={1330} y={FLOOR} w={640} seed={0.4} />
          <g transform={`translate(960 ${905 + seaY(t, 960)}) rotate(${sn(t, 2.3) * 5})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
            <ellipse cy={26} rx={76} ry={24} fill="url(#pRed)" />
            <path d="M-46 14L-30 -92H30L46 14Z" fill="#fff4dc" />
            <path d="M-41 -20L-35 -56H35L41 -20Z" fill="url(#pRed)" />
            <rect x={-42} y={-106} width={84} height={18} rx={6} fill="url(#pBrass)" />
            <Rooster t={t} x={0} y={-106 - hop(t, bump, 0.4) * 70} flap={hop(t, bump, 0.5)} s={1.2} flip={t > bump + 0.3 && !side} mood={t < bump ? 'calm' : t > days ? 'dizzy' : 'shock'} look={1} a={t > days ? sn(t, 0.9) * 9 : 0} shadow={false} />
          </g>
          <Girl t={t} id="walk" x={xl} y={deck(t, 590)} gh={500} go={near < 1 ? 2.6 : 0} mood={t > bump ? 'shock' : 'calm'} lx={0.8} a={-8 * hop(t, bump, 0.5)} />
          <Girl t={t} id="walkleft" x={xr} y={deck(t, 1330)} gh={500} go={near < 1 ? 2.6 : 0} mood={t > bump ? 'shock' : 'calm'} lx={0.8} a={8 * hop(t, bump, 0.5)} />
          {t > bump - 0.02 && t < bump + 0.6 && <Sparks t={t} n={9} x={960} y={600} w={170} h={130} r={30} c="#ffe08a" />}
        </Sea>
        {([[-1, 'SUN'], [1, 'SAT']] as const).map(([d, day]) => (
          <g key={d}>
            <Clock t={t} x={960 + d * 700} y={270} r={118 * popIn(t, bump + 0.15)} h={12} />
            {t > days && (
              <g transform={`translate(${960 + d * 420} ${250 - (1 - pr(t, days + (d + 1) * 0.12, days + 0.32 + (d + 1) * 0.12, back)) * 560}) rotate(${sn(t, 1.9, d * 0.2) * 3})`}>
                <DayCard t={t} x={0} y={0} s={1.12} id={'n7' + d} seq={[[0, day]]} />
              </g>
            )}
          </g>
        ))}
        <Pop t={t} a={bump + 0.02} b={days - 0.05} x={960} y={180} s={104}>
          same place
        </Pop>
      </Iris>
    </g>
  );
};

/** a fish that jumps out of the sea: q = 0..1 */
const Fish: React.FC<{t: number; x: number; y: number; q: number; s?: number}> = ({t, x, y, q, s = 1}) =>
  q <= 0 || q >= 1 ? null : (
    <g transform={`translate(${x + (q - 0.5) * 230} ${y - Math.sin(q * Math.PI) * 420}) rotate(${mix(-66, 66, q)}) scale(${s})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-70 0L-128 ${-40 + sn(t, 0.2) * 8}Q-108 0 -128 ${40 + sn(t, 0.2) * 8}Z`} fill="url(#pCoral)" />
      <path d="M-30 -36Q0 -78 40 -36Z" fill="url(#pCoral)" />
      <path d="M-84 0Q-30 -58 40 -44Q84 -34 98 -12L66 4L94 22Q60 48 0 44Q-50 38 -84 0Z" fill="url(#pTeal)" />
      <circle cx={46} cy={-20} r={12} fill="#fff" />
      <circle cx={49} cy={-19} r={6} fill={OUT} stroke="none" />
      <path d="M-20 -10q12 10 0 22M8 -14q12 12 0 26" fill="none" stroke="#bff3e8" />
    </g>
  );
/** a day card flown like a kite */
const KiteCard: React.FC<{t: number; x: number; y: number; hx: number; hy: number; id: string; seq: [number, string][]; s?: number}> = ({t, x, y, hx, hy, id, seq, s = 0.95}) => {
  const X = x + sn(t, 2.9) * 12,
    Y = y + sn(t, 2.1) * 10;
  return (
    <g>
      <path d={`M${hx} ${hy}Q${mix(hx, X, 0.7)} ${mix(hy, Y, 0.3) + 40} ${X} ${Y + 126 * s}`} stroke={OUT} strokeWidth={9} fill="none" />
      <path d={`M${hx} ${hy}Q${mix(hx, X, 0.7)} ${mix(hy, Y, 0.3) + 40} ${X} ${Y + 126 * s}`} stroke="#fff1cf" strokeWidth={4} fill="none" />
      <DayCard t={t} x={X} y={Y} s={s} id={id} a={sn(t, 2.4) * 4} seq={seq} />
    </g>
  );
};

/* 8  So people agreed on a line, out in the ocean ... Cross it going east: the same day again. Going west: skip one. */
const S8: React.FC<T> = ({t}) => {
  const yes = wd(8, 'agreed') - 0.05,
    ln = wd(8, 'line') - 0.1,
    end = wd(8, 'near') + 0.1,
    deg = wd(8, 'eighty') - 0.1,
    name = wd(8, 'International') - 0.05,
    sea = wd(8, 'Cross') - 0.2,
    crossE = wd(8, 'live') - 0.25,
    again = wd(8, 'same') - 0.05,
    b2 = wd(8, 'Cross', 2) - 0.55,
    crossW = wd(8, 'skip') - 0.12;
  const p = pr(t, ln, end, lin),
    g: G = {x: 960, y: 440, R: 330, lon: kf(t, [[L(8) - 0.32, 222], [ln, 184], [sea + 0.6, 180]], (x) => x), tilt: 6};
  const v = fly(t, [[L(8) - 0.32, 960, 600, 1.22], [yes + 0.2, 960, 545, 1.02], [ln + 0.3, 960, 474, 1.12], [end, 960, 440, 1.42], [name - 0.1, 960, 450, 1.46], [sea - 0.05, 960, 440, 1.6], [sea + 0.4, 960, 440, 2.6]], 0.6);
  const lat = mix(60, -58, p),
    tip = gp(g, 180, lat),
    nod = (i: number) => hop(t, yes + i * 0.07, 0.42);
  const op = pr(t, sea, sea + 0.5, ei);
  const v2 = fly(t, [[sea, 760, 640, 1.22], [crossE - 0.4, 900, 630, 1.12], [again, 1040, 620, 1.12], [b2, 1040, 610, 1.06], [crossW - 0.2, 980, 620, 1.12], [LE(8) + 0.5, 880, 600, 1.08]], 0.6);
  const x1 = t < again ? mix(330, 1130, pr(t, sea, again, lin)) : 1130 + (t - again) * 330 + Math.max(0, t - again - 0.35) ** 2 * 900,
    x2 = kf(t, [[b2 + 0.1, 2450], [crossW, 960], [LE(8) + 0.8, 520]], (x) => 1 - (1 - x) ** 1.35),
    seg1 = t < b2 + 0.5,
    fly1 = pr(t, crossW + 0.05, crossW + 0.75, lin);
  return (
    <g>
      <Paint />
      {op < 1 && (
        <g>
          <Stage id="clockhall" v={v} d={0.45} />
          <rect width={1920} height={1080} fill="#081428" opacity={mix(0.3, 0.72, pr(t, ln, end))} />
          <Motes t={t} n={26} c="#ffe2a0" o={0.6} />
          <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
            <Globe t={t} g={g} id="s8" sun={198} grid={0.35}>
              <DateLine t={t} g={g} p={p} w={0.62} />
              {p > 0 && t < end + 0.7 && (
                <g transform={`translate(${tip[0]} ${tip[1] + Math.max(0, t - end) ** 2 * 1500})`}>
                  <Glow x={0} y={0} r={110} c={LINE} />
                  <g stroke={OUT} strokeWidth={4} strokeLinejoin="round">
                    <rect x={-46} y={-20} width={92} height={40} rx={10} fill={LINE} />
                    {[0, 1, 2].map((i) => {
                      const q = (t * 4 + i / 3) % 1;
                      return <path key={i} d={`M-40 ${-17 + q * 34}H40`} strokeWidth={3} opacity={Math.sin(q * Math.PI) * 0.7} />;
                    })}
                    <rect x={-60} y={-24} width={18} height={48} rx={7} fill="url(#pBrass)" />
                    <rect x={42} y={-24} width={18} height={48} rx={7} fill="url(#pBrass)" />
                  </g>
                  <Rooster t={t} x={0} y={-20} s={0.9} walk={7} flap={0.6} mood="joy" hat="captain" shadow={false} />
                </g>
              )}
            </Globe>
            {/* everybody round one table */}
            <g transform={`translate(0 ${pr(t, deg - 0.35, deg + 0.5, ei) * 620})`}>
            <Girl t={t} id={nod(0) > 0 || t > yes ? 'cheer' : 'clock'} x={560} y={1130 - nod(0) * 40} gh={560} mood={t > yes ? 'laugh' : 'calm'} lx={0.7} ly={-0.5} sh={false} />
            <Roo t={t} x={1390} y={1010 - nod(1) * 50} s={1.65} food={false} mood={t > yes ? 'laugh' : 'calm'} lx={-0.8} bite={t > yes ? 0.7 + 0.3 * sn(t, 0.7) : 0} />
            <g transform={`translate(0 ${-nod(2) * 40})`}>
              <path d="M150 960Q160 740 268 740Q376 740 386 960Z" fill="url(#pLion)" stroke={OUT} strokeWidth={6} />
              <LionHead t={t} x={268} y={700} s={1.5} mood={t < yes - 0.4 ? 'sleep' : t < yes ? 'shock' : 'joy'} lx={0.8} />
            </g>
            <g stroke={OUT} strokeWidth={6} strokeLinejoin="round">
              <path d="M-60 930Q960 860 1980 930L2060 1080Q960 990 -140 1080Z" fill="url(#pWood)" />
              <path d="M-140 1080Q960 990 2060 1080V1200H-140Z" fill="#5b3216" />
              <path d="M700 936Q960 920 1200 936L1230 1000Q960 980 680 1000Z" fill="#fff1d6" strokeWidth={4} />
              <path d="M760 950q90 -12 180 -8M770 968q120 -14 250 -10M1050 946q60 0 110 8" stroke="#a9896a" strokeWidth={5} fill="none" />
            </g>
            <Crab t={t} x={1740} y={952} s={1.15} mood={t > yes ? 'joy' : 'calm'} lx={-0.8} seed={3} hat={1} />
            </g>
          </g>
          <Pop t={t} a={yes} b={ln + 0.1} x={960} y={985} s={96} c={GOLD}>
            one line for everyone
          </Pop>
          {(() => {
            const q = gp(g, 180, 24);
            return (
              <Point t={t} a={deg} b={sea + 0.05} x={960 + (q[0] - v.cx) * v.z} y={540 + (q[1] - v.cy) * v.z} dx={610} dy={-80} s={60}>
                180°
              </Point>
            );
          })()}
          <Pop t={t} a={name} b={sea + 0.1} x={960} y={890} s={112} c={LINE}>
            International Date Line
          </Pop>
          <Pop t={t} a={deg + 0.3} b={sea + 0.05} x={330} y={200} s={46}>
            simplified drawing
          </Pop>
        </g>
      )}
      <Iris id="i8" x={960} y={540} p={op} c={LINE}>
        <Sea t={t} v={v2} beam={1}>
          <Splash t={t} a={crossE + 0.05} x={1000} y={985} s={1.3} c={LINE} />
          {seg1 && (
            <Boat t={t} x={x1} y={960} s={1.02} c="pRed" front={<g />}>
              <Girl t={t} id="clock" x={70} y={-78} gh={400} mood={t > crossE ? (t > again + 0.4 ? 'laugh' : 'shock') : 'happy2'} lx={0.6} ly={-0.4} sh={false} />
              <KiteCard t={t} x={300} y={-520} hx={240} hy={-190} id="k8a" seq={[[0, 'SUN'], [crossE + 0.2, 'SAT']]} />
              <Rooster t={t} x={225} y={-92} s={1.05} hat="captain" mood={t > crossE + 0.2 ? 'shock' : 'joy'} flap={hop(t, crossE + 0.2, 0.7)} shadow={false} look={0.9} />
            </Boat>
          )}
          <Splash t={t} a={crossW + 0.02} x={930} y={985} s={1.3} c={LINE} />
          {t > b2 && (
            <Boat t={t} x={x2} y={960} s={1.02} flip c="pTeal">
              <Roo t={t} x={-55} y={-76} s={1.25} mood={t > crossW ? 'shock' : 'happy2'} food lx={-0.8} bite={t > crossW ? 0 : Math.max(0, sn(t, 1.2))} />
              <LionHead t={t} x={-215} y={-150} s={1} mood={t > crossW + 0.1 ? 'shock' : 'sleep'} lx={-0.8} />
              <KiteCard t={t} x={-330} y={-500} hx={-150} hy={-330} id="k8b" seq={[[0, 'SAT'], [crossW + 0.05, 'SUN']]} />
            </Boat>
          )}
          {/* the day they skipped flies off, and something eats it */}
          {fly1 > 0 && fly1 < 1 && (
            <g transform={`translate(${mix(620, 1370, fly1)} ${440 - Math.sin(fly1 * 2.4) * 190 + fly1 * fly1 * 330}) rotate(${fly1 * 400}) scale(${mix(0.8, 0.42, fly1)} ${0.7 * Math.cos(fly1 * 7) * mix(1, 0.6, fly1)})`}>
              <rect x={-112} y={-120} width={224} height={240} rx={18} fill="#fff4dc" stroke={OUT} strokeWidth={8} />
              <rect x={-112} y={-120} width={224} height={74} rx={18} fill="#2a7fb8" stroke={OUT} strokeWidth={8} />
              <Txt x={0} y={86} s={130} c="#1c3048">1</Txt>
            </g>
          )}
          <Fish t={t} x={1390} y={1010} q={(t - crossW - 0.42) / 0.85} s={1.35} />
          <Splash t={t} a={crossW + 0.42} x={1280} y={1010} s={0.8} />
          <Splash t={t} a={crossW + 1.24} x={1500} y={1010} s={1.1} />
        </Sea>
        <Pop t={t} a={wd(8, 'east') - 0.05} b={again - 0.1} x={330} y={170} s={92} c={GOLD}>
          going east
        </Pop>
        <Pop t={t} a={again} b={b2 + 0.1} x={470} y={170} s={92} c={GOLD}>
          same day again
        </Pop>
        <Pop t={t} a={wd(8, 'west') - 0.05} b={crossW - 0.05} x={1540} y={140} s={92} c="#ff9a80">
          going west
        </Pop>
        <Pop t={t} a={crossW} x={1540} y={140} s={92} c="#ff9a80">
          skip a day
        </Pop>
      </Iris>
    </g>
  );
};

/* 9  It even bends around some countries, so that they are not split between today and tomorrow. */
const VILLAGE = [
  {x: 170, y: 905, s: 0.95, hat: 1},
  {x: 330, y: 965, s: 1.2, hat: 0},
  {x: 505, y: 890, s: 0.85, hat: 2},
  {x: 880, y: 850, s: 0.7, hat: 0},
  {x: 740, y: 905, s: 0.95, hat: 1},
];
const S9: React.FC<T> = ({t}) => {
  const bow = wd(9, 'bends') - 0.05,
    cut = wd(9, 'so') - 0.25,
    not = wd(9, 'not') - 0.02,
    free = wd(9, 'split') + 0.25;
  const k = pr(t, bow, bow + 0.75, back),
    g: G = {x: 960 + sn(t, 8) * 8, y: 540 - 20, R: kf(t, [[L(9) - 0.32, 1250], [bow, 1900], [cut + 0.4, 2050]]), lon: 183, tilt: -8};
  const ISL = [
    {lon: 177.2, lat: -9.5, s: 1.05},
    {lon: 181, lat: -3.6, s: 1.3},
    {lon: 184.6, lat: -10, s: 1.05},
  ];
  const zz = g.R / 1900,
    op = pr(t, cut, cut + 0.5, ei);
  const v = fly(t, [[cut, 700, 850, 1.7], [cut + 0.6, 640, 790, 1.4], [not, 640, 790, 1.42], [free + 0.3, 960, 650, 1.08], [LE(9) + 0.5, 900, 640, 1.14]], 0.6);
  const go = pr(t, not, free, eio),
    lift = Math.sin(go * Math.PI) * 70,
    x0 = mix(620, 1700, go),
    x1 = mix(640, 1640, go),
    y1 = mix(805, 792, go),
    lit = pr(t, free - 0.1, free + 0.9);
  const strip = (w0: number, w1: number) => `M${x0 - w0} ${1150 - lift}H${x0 + w0}L${x1 + w1} ${y1 - lift}H${x1 - w1}Z`;
  const half = (left: boolean) => (
    <clipPath id={left ? 'c9l' : 'c9r'}>
      <rect x={left ? 400 : 632} y={600} width={232} height={500} />
    </clipPath>
  );
  return (
    <g>
      <Paint />
      {op < 1 && (
        <g>
          <Globe t={t} g={g} id="s9" sun={186} grid={0.5} halo={false}>
            {[...Array(40)].map((_, i) => {
              const life = Math.abs(sn(t, 2.2 + rnd(i) * 2, rnd(i * 7)));
              return <path key={i} d={`M${rnd(i * 3.1) * 1920} ${rnd(i * 5.3) * 1080}q14 -12 28 0t28 0`} stroke="#e4fbff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6 * life} />;
            })}
            <DateLine t={t} g={g} k={k} w={1.25} />
            {ISL.map((o, i) => {
              const p = gp(g, o.lon, o.lat);
              return (
                <g key={i}>
                  <Isle t={t} x={p[0]} y={p[1]} s={2.0 * o.s * zz} seed={i * 0.3} hut={i !== 1} />
                  <Crab t={t} x={p[0] + (i === 1 ? 0 : (i - 1) * 96 * zz)} y={p[1] + 26 * zz} s={0.95 * zz} seed={i} mood={t < bow ? (i === 1 ? 'shock' : 'worry') : t > bow + 0.5 ? 'joy' : 'shock'} lx={t < bow + 0.5 ? (i === 0 ? 0.9 : i === 2 ? -0.9 : 0) : 0.9} hat={i === 1 ? 2 : i ? 1 : 0} />
                </g>
              );
            })}
            {t < bow + 0.1 && <DateLine t={t} g={g} k={0} w={1.25} o={0.55 * (1 - pr(t, bow, bow + 0.1))} />}
            {/* it takes its hat off as it goes round */}
            {t > bow + 0.2 && (() => {
              const p = gp(g, bent(k)(-6), -6),
                b = popIn(t, bow + 0.25);
              return (
                <g transform={`translate(${p[0]} ${p[1]}) scale(${1.25 * b})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
                  <g transform={`translate(0 ${-60 - hop(t, bow + 0.6, 0.7) * 46}) rotate(${hop(t, bow + 0.6, 0.7) * 26})`}>
                    <ellipse rx={62} ry={13} fill="url(#pHat)" />
                    <path d="M-40 -4L-36 -66Q0 -76 36 -66L40 -4Q0 8 -40 -4Z" fill="url(#pHat)" />
                    <path d="M-39 -22L-40 -4Q0 8 40 -4L39 -22Q0 -10 -39 -22Z" fill="url(#pCoral)" strokeWidth={3} />
                  </g>
                  {[-17, 17].map((q) => (
                    <g key={q}>
                      <circle cx={q} cy={-22} r={15} fill="#fff" />
                      <circle cx={q - 5} cy={-20} r={7} fill={OUT} stroke="none" />
                    </g>
                  ))}
                  <path d="M-16 8Q0 24 16 8" fill="none" strokeWidth={6} strokeLinecap="round" />
                </g>
              );
            })()}
          </Globe>
          <Clouds t={t} y={120} n={3} c="#ffffff" o={0.35} v={40} />
          <Pop t={t} a={L(9)} b={cut + 0.1} x={960} y={985} s={50}>
            simplified: these islands are invented
          </Pop>
        </g>
      )}
      <Iris id="i9" x={960} y={560} p={op} c={LINE}>
        <Stage id="island" v={v} />
        <Lit id="island" v={v} d={1} x={1500} y={760} r={1900} on={lit} />
        <Stage id="island" v={v} op={0}>
          {lit > 0 && <Glow x={1720} y={760} r={460 * lit} c="#ffd98a" o={0.7} />}
          <defs>{half(true)}{half(false)}</defs>
          <g style={{mixBlendMode: 'screen'}}>
            <path d={strip(120, 34)} fill={LINE} opacity={0.24 + 0.05 * sn(t, 1.2)} />
            <path d={strip(58, 17)} fill={LINE} opacity=".4" />
            <rect x={x1 - 20} y={y1 - lift - 420} width={40} height={420} fill={LINE} opacity=".12" />
          </g>
          <path d={strip(20, 5)} fill="#f2fffb" />
          {VILLAGE.map((c, i) => (
            <Crab key={i} t={t} x={c.x} y={c.y} s={c.s} seed={i} hat={c.hat} mood={t > free ? 'joy' : t > not ? 'shock' : 'worry'} lx={i < 3 ? 0.9 : -0.9} />
          ))}
          {/* this one lives exactly on the line */}
          {(() => {
            const me = (m: 'shock' | 'worry' | 'joy', c?: string) => <Crab t={t} x={632} y={1010} s={1.6} mood={m} c={c} lx={sn(t, 0.8)} seed={9} />;
            return go > 0.12 ? (
              me('joy')
            ) : (
              <g>
                <g clipPath="url(#c9l)">{me('worry')}</g>
                <g clipPath="url(#c9r)">{me('worry', 'pTeal')}</g>
                <path d="M632 800V1016" stroke={LINE} strokeWidth={7} strokeLinecap="round" opacity=".9" />
              </g>
            );
          })()}
          {([[360, 'SUN', 0], [905, 'SAT', 1]] as const).map(([x, d, i]) => (
            <g key={d} stroke={OUT} strokeWidth={5}>
              <path d={`M${x} 690V${i ? 838 : 860}`} strokeWidth={22} />
              <path d={`M${x} 690V${i ? 838 : 860}`} strokeWidth={12} stroke="#a4642f" />
              <g stroke="none">
                <DayCard t={t} x={x} y={i ? 700 : 690} s={0.78 + 0.1 * hop(t, free, 0.4)} id={'c9' + d} a={sn(t, 2.3, i * 0.3) * 3} seq={i ? [[0, 'SAT'], [free - 0.05, 'SUN']] : [[0, 'SUN']]} />
              </g>
            </g>
          ))}
        </Stage>
        <Motes t={t} n={22} c="#ffe9b0" o={0.6} />
        <Pop t={t} a={cut + 0.35} b={not} x={960} y={150} s={96}>
          two days in one village?
        </Pop>
        <Pop t={t} a={free} x={960} y={150} s={104} c={GOLD}>
          one village, one day
        </Pop>
        {t > free && <Confetti t={t} a={free} x={720} y={760} n={46} v={1100} life={2.6} />}
      </Iris>
    </g>
  );
};

/* 10  One step, one line, and it is yesterday. Which means two birthdays in a row. If you own a boat. */
const S10: React.FC<T> = ({t}) => {
  const all = wd(10, 'takes') - 0.3,
    step = wd(10, 'step') - 0.1,
    land = step + 0.36,
    flip = wd(10, 'yesterday') - 0.05,
    b0 = wd(10, 'Which') - 0.15,
    blow = b0 + 0.72,
    over = wd(10, 'two') - 0.12,
    cake2 = wd(10, 'birthdays') + 0.05,
    row = wd(10, 'row'),
    boat = wd(10, 'boat') - 0.05;
  const v = knock(fly(t, [[L(10) - 0.32, 700, 640, 1.3], [all + 0.2, 760, 600, 1.14], [step - 0.2, 900, 625, 1.16], [land, 1000, 625, 1.16], [land + 0.7, 1040, 590, 1.13], [flip + 0.2, 1020, 560, 1.13], [b0 + 0.3, 1030, 560, 1.2]], 0.6), t, land, 16);
  const j = cl((t - step) / 0.36),
    gx = mix(838, 1200, eio(j)),
    gy = deck(t, gx) - Math.sin(j * Math.PI) * 76;
  const gb: G = {x: 0, y: 0, R: 205, lon: kf(t, [[L(10) - 0.32, 230], [land, 170], [b0, 150]], lin), tilt: 90};
  const think = popIn(t, L(10) + 0.1, 0.4) * (1 - pr(t, wd(10, 'One') - 0.35, wd(10, 'One') - 0.1, ei));
  /* the boat */
  const op = pr(t, b0, b0 + 0.45, ei),
    night = hop(t, over + 0.2, 0.62),
    x = t < boat ? kf(t, [[b0, 560], [over + 0.05, 960], [cake2 + 0.3, 1120], [boat, 1180]], lin) : 1180 + (t - boat) * 60 + Math.max(0, t - boat - 0.7) ** 2 * 34,
    drop = pr(t, cake2 - 0.28, cake2 + 0.08, ei),
    heavy = pr(t, cake2 + 0.08, cake2 + 0.35, back) * 20,
    out = pr(t, boat + 0.3, boat + 2.2, eio);
  const v2 = knock(fly(t, [[b0, 660, 680, 1.32], [blow, 740, 650, 1.2], [over, 960, 648, 1.2], [cake2, 1110, 648, 1.2], [row, 1160, 652, 1.24], [boat + 0.3, 1160, 640, 1.2], [boat + 2.4, 1160, 600, 1.06], [LE(10) + 4, 1180, 600, 1.04]], 0.6), t, cake2 + 0.08, 18);
  const faint = pr(t, row + 0.25, row + 0.75, ei),
    lit1 = t < blow + 0.1 ? 1 : 0,
    eat = pr(t, blow + 0.4, over + 0.4, lin),
    peck = eat > 0 && eat < 1 ? Math.abs(Math.sin(t * 15)) : 0;
  return (
    <g>
      <Paint />
      {op < 1 && (
        <g>
          <Sea t={t} v={v}>
            <Gate t={t} seq={[[0, 'SUN'], [flip, 'SAT']]} jolt={t < flip ? 0.55 * pr(t, land + 0.5, flip, ei) : hop(t, flip, 0.6)} />
            <Rooster t={t} x={1096} y={315 - hop(t, flip + 0.2, 0.4) * 60} s={0.86} flip mood={t > flip ? 'joy' : t > land ? 'tired' : 'calm'} crow={t > flip + 0.2 && t < flip + 1 ? 1 : 0} flap={t > flip + 0.2 && t < flip + 1 ? 1 : 0} look={0.7} shadow={false} />
            <Raft t={t} x={662} y={FLOOR} w={540} />
            <Raft t={t} x={1262} y={FLOOR} w={540} seed={0.4} />
            {t < step - 0.3 ? (
              <Girl t={t} id="walk" x={mix(600, 820, pr(t, all, step - 0.5, lin))} y={deck(t, 662)} gh={560} go={t > all && t < step - 0.5 ? 2.2 : 0} mood="happy2" lx={0.6} ly={-0.4} />
            ) : j < 1 ? (
              <Girl t={t} id="step" x={gx} y={gy} gh={560} mood="happy2" lx={0.5} ly={0.6} sh={j <= 0} />
            ) : (
              <Girl t={t} id={t > flip ? 'cheer' : 'clock'} x={1200} y={deck(t, 1262) - hop(t, flip, 0.4) * 50} gh={560} mood={t > flip ? 'laugh' : 'happy2'} lx={-0.4} ly={-0.6} />
            )}
            <Splash t={t} a={step + 0.05} x={960} y={985} s={1.1} c={LINE} />
          </Sea>
            {/* what she knows now: the Earth, its line and its hours */}
            {think > 0.01 && (
              <g>
                {[[640, 440, 15], [590, 400, 24]].map(([cx, cy, r], i) => (
                  <circle key={i} cx={cx} cy={cy + sn(t, 1.8, i * 0.3) * 4} r={r * think} fill="#fff7e2" stroke={OUT} strokeWidth={5} />
                ))}
                <g transform={`translate(330 ${310 + sn(t, 2.6) * 6}) scale(${think * 0.9})`}>
                  <circle r={262} fill="#fff7e2" stroke={OUT} strokeWidth={7} />
                  <circle r={246} fill="#14263c" />
                  <Globe t={t} g={gb} id="s10" sun={null} grid={0.8} halo={false}>
                    <path d={poleLine(gb, 180, 0.16, 0.5)} stroke={LINE} strokeWidth={24} opacity=".5" fill="none" strokeLinecap="round" />
                    <path d={poleLine(gb, 180, 0.16, 0.5)} stroke="#f2fffb" strokeWidth={10} fill="none" strokeLinecap="round" />
                    <path d={poleLine(gb, 0)} stroke={GOLD} strokeWidth={10} fill="none" strokeLinecap="round" />
                  </Globe>
                </g>
              </g>
            )}
          <Pop t={t} a={wd(10, 'One') - 0.05} b={flip - 0.3} x={230} y={170} s={68} c={GOLD}>
            one step
          </Pop>
          <Pop t={t} a={wd(10, 'one', 2) - 0.05} b={flip - 0.3} x={230} y={275} s={68} c={LINE}>
            one line
          </Pop>
        </g>
      )}
      <Iris id="i10" x={960} y={560} p={op} c={GOLD}>
        <Sea t={t} v={v2} night={0.62 * night}>
          <Glow x={1650} y={700} r={700 * out + 1} c="#ffd98a" o={0.7 * out} />
          <Rays x={1650} y={800} n={14} r={1500} c="#fff0b8" o={0.13 * out} a={t * 4} />
          <Splash t={t} a={over + 0.06} x={990} y={985} s={1.1} c={LINE} />
          <Splash t={t} a={cake2 + 0.1} x={x} y={985} s={1.7} />
          <Boat t={t} x={x} y={952 + heavy} s={1.12} c="pRed" go={t < boat ? 0.8 : 1.4}>
            {/* paper flags from the mast to the bow */}
            <path d="M-60 -540Q160 -420 330 -110" fill="none" stroke={OUT} strokeWidth={5} />
            {[...Array(9)].map((_, i) => {
              const q = 0.08 + i * 0.1,
                X = (1 - q) ** 2 * -60 + 2 * q * (1 - q) * 160 + q * q * 330,
                Y = (1 - q) ** 2 * -540 + 2 * q * (1 - q) * -420 + q * q * -110;
              return <path key={i} d={`M${X - 14} ${Y - 6}L${X + 16} ${Y + 8}L${X - 6 + sn(t, 0.9, i * 0.15) * 6} ${Y + 38}Z`} fill={['#ff8fa3', '#ffd23a', '#5fc6c0'][i % 3]} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />;
            })}
            <Girl t={t} id={t > cake2 || t < blow - 0.1 ? 'cheer' : 'clock'} x={-15} y={-78 - (t > cake2 ? Math.abs(sn(t, 1.05)) * 34 : 0)} gh={410} mood={t > cake2 ? 'laugh' : t > over ? 'happy2' : t > blow - 0.1 ? 'happy2' : 'laugh'} lx={0.8} ly={0.4} sh={false} />
            <g stroke={OUT} strokeWidth={5}>
              <rect x={78} y={-130} width={166} height={50} rx={6} fill="url(#pWood)" />
              <path d="M78 -106H244" strokeWidth={3} />
            </g>
            {t < over + 0.45 ? (
              <Cake t={t} x={161} y={-134} s={0.72 * (1 - 0.75 * eat)} lit={lit1} />
            ) : (
              <g transform="translate(161 -134)" stroke={OUT} strokeWidth={4}>
                <ellipse cy={2} rx={92} ry={12} fill="#e8f1f4" />
                {drop < 0.6 && [-40, -12, 22, 48].map((q, i) => <circle key={q} cx={q} cy={-3 - (i % 2) * 3} r={5 + (i % 3) * 2} fill="#c98d56" strokeWidth={2} />)}
              </g>
            )}
            {t > blow + 0.1 && t < blow + 1.1 && [-26, 0, 26].map((q) => {
              const m = cl((t - blow - 0.1) / 0.8);
              return <path key={q} d={`M${161 + q} ${-280 - m * 60}q14 -16 0 -32t0 -30`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(m * Math.PI) * 0.8} />;
            })}
            {/* the rooster ate the whole first cake; the second one is too much */}
            {(() => {
              const cake = drop > 0 && <Cake t={t} x={161} y={-138 - (1 - drop) * 900} s={0.98} c="#7fd6e8" lit={1} />,
                bird = (
                  <Rooster t={t} x={292 - faint * 6} y={-104 - Math.sin(faint * Math.PI) * 40} s={1.06} flip hat="party" full={Math.max(eat, t > over ? 0.5 : 0)} mood={faint > 0.4 ? 'dizzy' : t > cake2 ? 'shock' : eat >= 1 ? 'tired' : 'joy'} flap={t > cake2 && faint < 0.3 ? 1 : 0} a={-faint * 64 - peck * 34} look={0.9} shadow={false} />
                );
              return (
                <g>
                  {cake}
                  {bird}
                </g>
              );
            })()}
            <Poof t={t} a={row + 0.68} x={190} y={-190} r={80} n={9} c="#fff4dc" />
          </Boat>
          <Poof t={t} a={cake2 + 0.08} x={x + 180} y={770} r={110} n={10} c="#fff1d6" />
        </Sea>
        <DayCard t={t} x={330} y={250 - (1 - pr(t, b0 + 0.35, b0 + 0.65, back)) * 520} s={1.15} id="c10" a={sn(t, 2.2) * 2.5} seq={[[0, 'SUN'], [over + 0.1, 'SAT'], [cake2 - 0.2, 'SUN']]} />
        <Pop t={t} a={b0 + 0.5} b={over} x={1480} y={170} s={96}>
          birthday
        </Pop>
        <Pop t={t} a={cake2 + 0.05} b={LE(10) + 1.6} x={1430} y={150} s={92} c={GOLD}>
          birthday, again!
        </Pop>
        {t > cake2 && <Confetti t={t} a={cake2 + 0.1} x={1100} y={420} n={90} v={1500} life={3.4} />}
        {t > boat && <Confetti t={t} a={boat} x={700} y={420} n={60} v={1500} life={3} seed={4} />}
      </Iris>
      <Recap
        t={t}
        a={LE(10) + 1.7}
        rows={[
          'The Earth turns east: 360° in 24 hours.',
          'So every 15° of longitude is one hour.',
          'Greenwich is 0°. India is 5 h 30 min ahead.',
          'Date Line: go east, repeat a day; west, skip one.',
        ]}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#f2b83c', 960, 760]},
  {C: S4, from: ['#176a94', 760, 540]},
  {C: S5, from: ['#ffd23a', 1390, 300]},
  {C: S6, k: 'zoom'},
  {C: S7, k: 'zoom'},
  {C: S8, k: 'zoom'},
  {C: S9, k: 'zoom'},
  {C: S10, k: 'dis'},
];
