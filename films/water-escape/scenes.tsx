// "Who Took the Puddle?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Cross, Glow, L, LE, Motes, Pic, Place, Point, Poof, Pop, Recap, Sparks, back, cl, ei, eio, eo, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene} from '@kit';
import {Anchor, Behind, Boat, Butterfly, Case, Clock, CloudSweep, Curve, Dew, Dust, Fan, Flake, GShade, Girl, Gnome, Iris, Kettle, Leaves, Lemonade, Magnifier, NAVY, Note, Paint, Pot, Puddle, Rings, Set, Shirt, Snail, Sock, Soil, Sparrow, Splash, Spoon, Sun, Thali, Thermo, Tumbler, Twinkle, at, bump, lin, lineY, popIn, shot} from './cast';

type T = {t: number};
const CORAL = '#ef4f3c',
  BLUE = '#0f78c4',
  WHITE = '#ffffff';
/** the drop with the round glasses: always last, always forgets something */
const CLUMSY = 1;

/* ---- the terrace ---- */
const DIP: [number, number] = [1480, 992];
const Sky: React.FC<{children: any}> = ({children}) => (
  <g>
    <clipPath id="psky">
      <path d="M1022 -60L1026 92L1236 246L1332 240L1500 352V560H2020V-60Z" />
    </clipPath>
    <g clipPath="url(#psky)">{children}</g>
  </g>
);

/* 0  This morning, there was a puddle here ... So who took it? */
const S0: React.FC<T> = ({t}) => {
  const drop = 0.62,
    lapse = wd(0, 'The') - 0.35,
    dry = wd(0, 'still'),
    back2 = wd(0, 'puddle', 2) - 0.3,
    gone = wd(0, 'gone'),
    who = wd(0, 'who') - 0.3,
    took = wd(0, 'took');
  const v = knock(
    knock(shot(t, [[0, 1420, 800, 1.58], [1.4, 1420, 800, 1.5], [3.2, 1240, 680, 1.14], [lapse + 0.2, 1240, 660, 1.12], [dry - 0.2, 1400, 760, 1.5], [back2 - 0.6, 1400, 760, 1.5], [back2 + 0.1, 1330, 700, 1.24], [gone - 0.2, 1330, 720, 1.3], [who - 0.1, 1330, 740, 1.36], [who + 0.32, 800, 760, 1.42], [LE(0) + 0.7, 810, 760, 1.5]]), t, dry, 14),
    t, took, 10);
  const k = 1 - pr(t, lapse + 0.15, dry, lin),
    warp = t + 34 * pr(t, lapse, dry, eio),
    sunP = pr(t, lapse, dry, lin),
    leave = pr(t, lapse, lapse + 1, ei),
    enter = pr(t, back2 - 0.5, gone - 0.35, eo),
    slide = pr(t, 0.3, drop, ei),
    bx = mix(1392, DIP[0], pr(t, 0.3, drop + 0.5, eo)),
    by = mix(mix(884, 988, slide), 1012, 1 - k) + (k > 0.2 && t > drop ? sn(t, 1.9) * 5 + bump(t, drop, 0.5) * 16 : 0),
    ba = t < drop ? -6 : k > 0.05 ? sn(t, 2.3) * 5 : mix(0, 11, pr(t, dry - 0.05, dry + 0.35, back)) + sn(t, 0.18) * 3 * cl(1 - (t - dry) / 0.5);
  const acc = pr(t, took, took + 0.3, back),
    innocent = t > who && t < took ? 1 : 0,
    look = t > took ? 1 : sn(t, 1.4) > 0 ? -0.9 : 0.2;
  const there = t < lapse + 1;
  return (
    <g>
      <Paint />
      <Set id="patio" v={v}>
        <Sky>
          <Clouds t={warp} y={150} n={5} c="#ffffff" o={0.85} v={46} s={0.7} />
          <Sun t={t} x={mix(1690, 1200, sunP)} y={mix(250, 100, Math.sin((sunP * Math.PI) / 2))} r={62} lx={-0.4} ly={0.7} hot={bump(t, lapse, dry - lapse)} />
        </Sky>
        <Butterfly t={t} x={1180} y={620} s={0.8} />
        <Butterfly t={t} x={560} y={560} s={0.7} c="#ff8fb4" seed={2} />
        {/* suspects */}
        <Sparrow t={t} x={1004} y={752} s={0.95} flip lx={t > took ? 0.7 : -look} acc={acc} />
        <Gnome t={t} x={600} y={990} s={1.02} lx={t > took ? 0.8 : look} acc={acc} />
        <Snail t={t} x={855} y={1012} s={0.95} lx={t > took ? -0.8 : look} acc={acc} flip />
        <Note t={t} x={650} y={810} on={innocent} seed={1} />
        <Note t={t} x={900} y={650} on={innocent} seed={2} c="#7a4fd0" />
        <Note t={t} x={800} y={880} on={innocent} seed={4} c="#1f8fc4" />
        {t > lapse - 0.1 && t < back2 && <Clock x={1030} y={960 - bump(t, lapse - 0.1, 0.3) * 60 - Math.abs(sn(t, 0.36)) * 16} r={72 * popIn(t, lapse - 0.1) * (1 - pr(t, back2 - 0.35, back2, ei))} m={warp * 9} />}
        {there ? (
          <g>
            <GShade x={mix(1120, 100, leave)} y={1042} w={150} />
            {t < lapse ? (
              <Girl t={t} id="crouch" x={1120} y={1045} gh={620} mood={t > drop && t < 2.2 ? 'happy' : 'happy2'} lx={0.8} ly={0.7} a={kf(t, [[0, 0], [0.3, -2], [drop, 4], [1.3, 0]])} />
            ) : (
              <Girl t={t} id="walk" x={mix(1120, -240, leave)} y={1045 - Math.abs(sn(t, 0.5)) * 16} gh={620} flip a={-4} />
            )}
          </g>
        ) : t > back2 - 0.5 ? (
          <g>
            <GShade x={mix(620, 1150, enter)} y={1030} w={130} />
            {t < gone - 0.3 ? (
              <Girl t={t} id="walk" x={mix(620, 1150, enter)} y={1032 - Math.abs(sn(t, 0.7)) * 14 * (1 - enter)} gh={620} a={3} lx={0.8} ly={0.4} />
            ) : (
              <Girl t={t} id="lost" x={1150} y={1032 - bump(t, gone - 0.3, 0.32) * 34} gh={620} mood={t < who ? 'shock' : 'worry'} lx={t < who ? 0.8 : -0.9} ly={t < who ? 0.8 : 0.2} a={sn(t, 2.2) * 1.5} />
            )}
          </g>
        ) : null}
        <Puddle t={t} x={DIP[0]} y={DIP[1]} w={285} k={Math.sqrt(k)} />
        <Rings t={t} a={drop} x={DIP[0]} y={DIP[1]} r={270} f={0.19} />
        <Rings t={t} a={1.6} x={DIP[0]} y={DIP[1]} r={230} f={0.19} n={2} />
        {k <= 0.03 && <GShade x={DIP[0]} y={1032} w={120} o={0.3} />}
        <g opacity={0.75}>
          <Poof t={t} a={dry} x={DIP[0]} y={1030} r={190} n={14} c="#fff6e4" />
        </g>
        <Anchor x={1712} y={1004} bx={bx + 100} by={by - 40} s={0.95} a={12} />
        <Boat t={t} x={bx} y={by} s={0.9} a={ba} wet={k > 0.05 ? 1 : 0} feel={t < lapse ? 'joy' : t < dry ? 'calm' : t < who ? 'shock' : 'guilty'} lx={t < lapse ? -0.4 : t < dry ? sn(t, 0.8) : t < gone ? sn(t, 1) : -0.8} ly={t > dry ? 0.7 : 0} />
        <Splash t={t} a={drop} x={bx} y={985} n={18} v={560} />
        {t > lapse && t < dry && <Sparks t={t} n={9} x={1270} y={900} w={440} h={110} c="#ffffff" r={20} />}
      </Set>
      <Leaves t={t} x={-10} y={1130} s={0.9} a={24} />
      <Leaves t={t} x={1950} y={1150} s={0.8} a={-28} c="#8ccf7a" />
      <Motes t={t} n={20} c="#fff6cf" o={0.8} />
      <Pop t={t} a={gone} b={who} x={1500} y={210} s={140} c={CORAL} edge={WHITE} r={-4}>
        GONE!
      </Pop>
      <Pop t={t} a={wd(0, 'who')} x={690} y={165} s={112} c={BLUE} edge={WHITE}>
        Who took it?
      </Pop>
    </g>
  );
};

/* 1  Easy, you say. The ground drank it ... And still, the water goes. */
const S1: React.FC<T> = ({t}) => {
  const slurp = wd(1, 'drank') - 0.35,
    burp = wd(1, 'does'),
    stone = wd(1, 'but') - 0.1,
    kit = wd(1, 'So') - 0.2,
    pour = wd(1, 'water') - 0.2,
    never = wd(1, 'never'),
    go = wd(1, 'And', 2) - 0.1,
    end = wd(1, 'goes');
  const v1 = shot(t, [[L(1) - 0.4, 980, 700, 1.5], [slurp, 900, 700, 1.28], [burp, 900, 740, 1.5], [stone + 0.5, 900, 750, 1.56]]),
    v2 = knock(shot(t, [[stone, 1420, 760, 1.35], [kit + 0.6, 1440, 780, 1.6]]), t, stone + 0.85, 7),
    v3 = shot(t, [[kit, 960, 600, 1.08], [pour, 1000, 700, 1.24], [never - 0.4, 1060, 760, 1.58], [go, 1040, 740, 1.42], [end, 1060, 760, 1.56], [LE(1) + 0.4, 1060, 740, 1.4]]);
  const p2 = pr(t, stone, stone + 0.5, ei),
    p3 = pr(t, kit, kit + 0.5, ei),
    pool = 1 - pr(t, slurp, burp - 0.25, lin),
    sip = t > slurp && t < burp - 0.2 ? 1 : 0;
  const tipA = kf(t, [[pour, 0], [pour + 0.55, -38], [pour + 1.1, -38], [pour + 1.5, 0]]),
    sx = kf(t, [[kit + 0.3, 2100], [pour, 1090], [pour + 1.2, 1090], [pour + 1.9, 2200]]),
    poured = pr(t, pour + 0.35, pour + 1.05, lin),
    water = poured * (1 - 0.9 * pr(t, go + 0.1, end - 0.05, lin)) * (1 - pr(t, end - 0.05, end + 0.12, ei));
  const [fx, fy] = at('inspect', 420, 1030, 620, 672, 480),
    [mx, my] = at('inspect', 600, 1130, 640, 672, 480);
  const lift = -27 * pr(t, end + 0.3, end + 0.65, back);
  const h = (t - stone - 0.35) / 0.42,
    hop = h < 0 ? 0 : Math.abs(Math.sin(h * Math.PI)) * [170, 90, 40, 0][Math.min(3, Math.floor(h))];
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <Set id="lawn" v={v1}>
          <Clouds t={t} y={150} n={4} c="#ffffff" o={0.7} v={22} s={0.6} />
          <Butterfly t={t} x={1000} y={560} />
          <GShade x={420} y={1026} w={170} />
          <Girl t={t} id="inspect" x={420} y={1030} gh={620} mood={t > burp ? 'shock' : t > slurp ? 'sly' : 'happy2'} lx={0.8} ly={0.5} a={sn(t, 3) * 1.2} />
          <Magnifier x={fx} y={fy} a={26 + sn(t, 2.4) * 4} s={1.05} />
          <Soil t={t} x={1010} y={985} sip={sip} pool={pool} full={pr(t, burp - 0.2, burp, lin)} lx={t < slurp ? 0.7 : sn(t, 1.2) * 0.8 - 0.3} ly={0.1} />
          {t > burp && <Dew t={t} x={940 + (t - burp) * 40} y={920 - (t - burp) * 190} r={20 * popIn(t, burp)} limbs={false} feel="shock" seed={3} kit={0} o={cl(2.2 - (t - burp) * 1.6)} />}
        </Set>
      )}
      <Pop t={t} a={slurp + 0.15} b={burp - 0.1} x={1330} y={300} s={130} c={BLUE} edge={WHITE} r={-5}>
        sluuurp!
      </Pop>
      <Iris id="i1a" p={p2} x={960} y={760}>
        <Set id="patio" v={v2}>
          <path d="M1270 934Q1500 920 1796 950L1742 1052Q1400 1050 1092 1012Z" fill="#fff4dc" opacity=".8" stroke="#a38d6c" strokeWidth={5} strokeLinejoin="round" />
          <g transform={`translate(1440 ${990 + (hop < 4 && h > 0 ? 3 : 0)})`} stroke="#5f4a2e" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
            {[-1, 1].map((d) => (
              <g key={d}>
                <path d={`M${d * 62 - 36} -12H${d * 62 + 36}Q${d * 62 + 30} 16 ${d * 62} 16Q${d * 62 - 30} 16 ${d * 62 - 36} -12Z`} fill="#fff" />
                <circle cx={d * 62 - 9} cy={-1} r={10} fill="#5f4a2e" stroke="none" />
                <path d={`M${d * 62 - 42} -14H${d * 62 + 42}`} strokeWidth={13} />
              </g>
            ))}
            <path d="M-34 38H34" />
          </g>
          <Boat t={t} x={1690} y={990} s={0.62} a={10} feel="guilty" lx={-0.9} ly={0.3} />
          <Dew t={t} x={1330 - Math.max(0, h) * 74} y={968 - hop - (h < 0 ? 400 * -h : 0)} r={38} stand feel="shock" seed={6} kit={6} sq={hop < 14 && h > 0 ? 0.82 : 1.04} hl={[-54, -20]} hr={[54, -20]} a={h * -8} />
          <Rings t={t} a={stone + 0.35} x={1330} y={972} r={90} n={2} />
        </Set>
        <Pop t={t} a={wd(1, 'stone') - 0.1} x={960} y={190} s={130} c="#8a6a3c" edge={WHITE}>
          stone: closed
        </Pop>
      </Iris>
      <Iris id="i1b" p={p3} x={1060} y={860}>
        <Set id="kitchen" v={v3}>
          <Butterfly t={t} x={980} y={360} s={0.6} />
          <Behind table="kitchen">
            <Girl t={t} id="inspect" x={600} y={1130} gh={640} mood={t > end + 0.1 ? 'shock' : t > never - 0.3 ? 'happy2' : 'calm'} lx={0.8} ly={0.9} a={sn(t, 3) * 1 + (t > end + 0.3 ? 4 * pr(t, end + 0.3, end + 0.7) : 0)} />
          </Behind>
          <Magnifier x={mx} y={my} a={34 + sn(t, 2.4) * 4} s={1} />
          {t > go - 0.4 && <Clock x={1490} y={990 - Math.abs(sn(t, 0.4)) * 8} r={62 * popIn(t, go - 0.4)} m={20 + pr(t, go, end, lin) * 300} />}
          <Thali t={t} x={1060} y={1036} s={0.8} water={water} a={lift} feel={t > end ? 'wow' : t > never - 0.15 && t < go - 0.2 ? 'no' : t > pour + 0.5 ? 'shut' : 'calm'} lx={t > end + 0.3 ? -0.8 : 0} ly={t > end ? -0.9 : t > pour ? -0.8 : 0} />
          {t > pour + 0.32 && t < pour + 1.1 && <path d={`M1022 806Q1010 880 1040 ${mix(840, 958, pr(t, pour + 0.32, pour + 0.5, lin))}`} stroke="#2a86bd" strokeWidth={26} strokeLinecap="round" fill="none" />}
          {t > pour + 0.32 && t < pour + 1.1 && <path d={`M1022 806Q1010 880 1040 ${mix(840, 958, pr(t, pour + 0.32, pour + 0.5, lin))}`} stroke="#8fe2fa" strokeWidth={18} strokeLinecap="round" fill="none" />}
          {t < pour + 2 && <Spoon x={sx} y={790} a={tipA} s={0.8} full={1 - pr(t, pour + 0.35, pour + 1.05, lin)} />}
          <Splash t={t} a={pour + 0.5} x={1050} y={955} n={9} v={300} r={8} />
          <Twinkle t={t} a={end + 0.05} x={1060} y={950} r={60} />
        </Set>
        <Pop t={t} a={never} b={go} x={960} y={170} s={130} c={BLUE} edge={WHITE}>
          never!
        </Pop>
        <Pop t={t} a={end + 0.02} b={LE(1) + 0.35} x={960} y={170} s={130} c={CORAL} edge={WHITE}>
          gone again?
        </Pop>
      </Iris>
      <Motes t={t} n={18} c="#fff6cf" o={0.7} />
    </g>
  );
};

/* 2  So it did not go down. It went up ... That is how it gets away with it. */
const CREW = [420, 600, 780, 960, 1140, 1330, 1510];
const S2: React.FC<T> = ({t}) => {
  const down = wd(2, 'down'),
    dive = down + 0.15,
    up = wd(2, 'up'),
    gas = wd(2, 'into') - 0.1,
    see = wd(2, 'You') - 0.1,
    away = wd(2, 'gets');
  const v1 = shot(t, [[L(2) - 0.3, 1060, 740, 1.4], [down, 1060, 780, 1.62], [dive + 0.6, 1060, 961, 9]]),
    [ix, iy] = proj(v1, 1060, 958),
    p1 = pr(t, dive + 0.1, dive + 0.65, ei),
    p2 = pr(t, gas, gas + 0.55, ei),
    p3 = pr(t, see, see + 0.5, ei);
  const v2 = shot(t, [[dive, 960, 720, 1.6], [up + 0.4, 960, 560, 1.2], [wd(2, 'Bit') + 1, 960, 520, 1.12], [gas + 0.5, 960, 420, 1.45]]),
    v3 = shot(t, [[gas, 960, 700, 1.4], [see + 0.4, 960, 420, 1.12]]),
    v4 = shot(t, [[see, 960, 560, 1.08], [wd(2, 'it', 4), 1040, 560, 1.22], [LE(2) + 0.5, 1130, 580, 1.42]]);
  const jump = [27.62, 26.3, 27.3, up - 0.35, 28.05, 26.95, 27.75];
  const rew = pr(t, L(2) - 0.2, L(2) + 0.6, eio);
  const fade = (i: number) => 1 - pr(t, wd(2, 'cannot') + i * 0.09, wd(2, 'see') + 0.35 + i * 0.09, lin);
  const pull = pr(t, away + 0.1, away + 0.95, ei);
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <Set id="kitchen" v={v1}>
          <Behind table="kitchen">
            {rew < 0.99 && <Girl t={t} id="inspect" x={mix(600, 160, rew)} y={1130} gh={640} mood="shock" lx={0.8} ly={0.9} a={4 * (1 - rew)} />}
          </Behind>
          <Clock x={1490} y={990} r={62} m={320 - rew * 300} />
          <Thali t={t} x={1060} y={1036} s={0.8} water={0.95 * rew} a={-27 * (1 - pr(t, L(2) - 0.2, L(2) + 0.2))} feel={rew > 0.6 ? 'shut' : 'wow'} ly={-0.8} />
          <Curve d="M1060 520V786" len={266} p={pr(t, wd(2, 'did') - 0.1, wd(2, 'not') + 0.1) * (1 - pr(t, down + 0.1, down + 0.3))} c={CORAL} tip={[1060, 790, 90]} />
          <Cross t={t} a={wd(2, 'not')} x={1060} y={640} s={74} />
        </Set>
      )}
      {t < L(2) + 0.75 && (
        <g transform="translate(250 200)" fill={WHITE} stroke={NAVY} strokeWidth={10} strokeLinejoin="round" opacity={cl((L(2) + 0.75 - t) * 5)}>
          <path d={`M0 0L70 -56V56ZM74 0L144 -56V56Z`} transform={`translate(${sn(t, 0.4) * 8} 0)`} />
        </g>
      )}
      {p2 < 1 && (
        <Iris id="i2a" p={p1} x={ix} y={iy} c="#bff1ff">
          <Set id="dropworld" v={v2}>
            {CREW.map((x, i) => {
              const a = jump[i],
                q = pr(t, a, a + 1.0, (z) => 1 - (1 - z) ** 1.7),
                y = mix(985, -260, q),
                crouch = bump(t, a - 0.22, 0.24);
              if (q >= 1) return null;
              return (
                <Dew
                  key={i}
                  t={t}
                  x={x + (q > 0 ? sn(t, 1.2, i * 0.3) * 20 * q : 0)}
                  y={y + (i % 2) * 34 * (1 - q)}
                  r={56}
                  stand
                  seed={i * 3 + 2}
                  kit={[3, 4, 5, 2, CLUMSY, 6, 7][i]}
                  feel={q > 0 ? 'joy' : i === 4 && t > 27.2 ? 'shock' : 'calm'}
                  ly={-0.95}
                  lx={cl((960 - x) / 500, -1, 1) * 0.6}
                  sq={1 - crouch * 0.22 + (q > 0 && q < 0.5 ? 0.12 : 0)}
                  hl={q > 0 ? [-46, -46] : undefined}
                  hr={q > 0 ? [46, -46] : i === 4 && t > 27.3 ? [48, -40 + sn(t, 0.3) * 8] : undefined}
                  ghost={cl((330 - y + 60) / 130)}
                />
              );
            })}
            {jump.map((a, i) => (a > 90 ? null : <Rings key={i} t={t} a={a + 0.42} x={CREW[i]} y={272} r={170} f={0.2} />))}
            {jump.map((a, i) => (a > 90 ? null : <Splash key={i} t={t} a={a + 0.42} x={CREW[i]} y={268} n={8} v={330} seed={i} />))}
          </Set>
          <Motes t={t} n={34} c="#ffffff" o={0.8} vy={-22} />
          <Pop t={t} a={up} b={wd(2, 'by') + 0.1} x={960} y={660} s={130} c={BLUE} edge={WHITE}>
            up!
          </Pop>
        </Iris>
      )}
      {p2 > 0 && p3 < 1 && (
        <Iris id="i2b" p={p2} x={960} y={230} c="#fff3c2">
          <Set id="airworld" v={v3}>
            {[...Array(13)].map((_, i) => {
              const d = 0.6 + rnd(i * 3) * 0.7;
              return (
                <Dew key={i} t={t} x={140 + ((i * 397) % 1660) + sn(t, 4, rnd(i)) * 40} y={1130 - (t - gas) * 170 * d - rnd(i * 7) * (Math.abs(140 + ((i * 397) % 1660) - 960) < 560 ? 240 : 640)} r={54 * d} ghost={1} seed={i * 3 + 1} kit={i === 4 ? CLUMSY : i === 2 ? 2 : undefined} feel={i % 3 ? 'joy' : 'whistle'} a={sn(t, 3, rnd(i * 2)) * 12} hl={i % 2 ? [-52, -30] : undefined} hr={i % 2 ? [52, -30] : undefined} />
              );
            })}
          </Set>
          <Motes t={t} n={26} c="#ffd27a" o={0.9} />
          <Pop t={t} a={wd(2, 'gas')} b={wd(2, 'water') - 0.02} x={960} y={200} s={130} c={CORAL} edge={WHITE}>
            a gas
          </Pop>
          <Pop t={t} a={wd(2, 'water')} x={960} y={200} s={150} c={BLUE} edge={WHITE}>
            water vapour
          </Pop>
        </Iris>
      )}
      <Iris id="i2c" p={p3} x={960} y={400}>
        <Set id="kitchen" v={v4}>
          <Behind table="kitchen">
            <Girl t={t} id="point" x={760} y={1130} gh={660} mood={t > away ? 'sly' : t > wd(2, 'see') + 0.4 ? 'worry' : 'happy2'} lx={kf(t, [[see, 0.9], [wd(2, 'see'), 0.9], [wd(2, 'That'), 0.2], [away, 0.9]])} ly={-0.4} a={sn(t, 2.6) * 1.4} />
          </Behind>
          {([[1130, 700, 50], [1290, 400, 44], [1520, 640, 52], [1660, 420, 42], [560, 420, 44], [410, 640, 48]] as const).map(([x, y, r], i) => (
            <Dew key={i} t={t} x={x + sn(t, 4, i * 0.2) * 24} y={y - (t - see) * 16} r={r} ghost={1} o={fade(i)} seed={i * 4 + 3} kit={[3, 4, 6, 7, 5, 0][i]} feel={i % 2 ? 'joy' : 'shh'} />
          ))}
          {/* one of them forgot to fade */}
          <Dew t={t} x={1370 + pull * 900} y={620 - pull * 60 + sn(t, 2) * 8} r={66} ghost={1} kit={CLUMSY} seed={2} feel={t < wd(2, 'That') + 0.2 ? 'whistle' : 'shock'} lx={t < wd(2, 'That') ? -0.8 : 0.8} a={pull > 0 ? 16 : 0} hr={t > away - 0.25 ? [66, -6] : undefined} o={1 - pr(t, away + 0.8, away + 1)} />
          {t > away - 0.6 && <Dew t={t} x={mix(1900, 1530, pr(t, away - 0.6, away - 0.15, back)) + pull * 900} y={620 - pull * 60} r={62} ghost={1} kit={2} seed={5} feel="strain" hl={[-72, -4]} a={14} o={popIn(t, away - 0.6, 0.3)} />}
        </Set>
        <Motes t={t} n={16} c="#fff6cf" o={0.7} />
      </Iris>
    </g>
  );
};

/* 3  This quiet escape is called evaporation ... Sun and wind just make it faster. */
const WASH: [number, string, string][] = [[520, '#8fd8ff', '#2a6fa8'], [840, '#ffe27a', '#c08a10'], [1160, '#ffb3c8', '#b8406c']];
const S3: React.FC<T> = ({t}) => {
  const word = wd(3, 'evaporation') - 0.05,
    kettle = wd(3, 'does') - 0.15,
    hair = wd(3, 'Wet') - 0.2,
    shirts = wd(3, 'so') - 0.1,
    sun = wd(3, 'Sun') - 0.15,
    wind = wd(3, 'wind') - 0.1,
    fast = wd(3, 'faster');
  const v1 = shot(t, [[L(3) - 0.4, 640, 520, 1.55], [word - 0.3, 900, 500, 1.3], [kettle + 0.4, 960, 520, 1.16]]),
    v2 = knock(shot(t, [[kettle, 960, 620, 1.2], [hair + 0.4, 960, 700, 1.42]]), t, kettle + 0.6, 9),
    v3 = shot(t, [[hair, 640, 560, 1.6], [shirts, 660, 560, 1.52], [shirts + 0.7, 960, 480, 1.3], [sun + 0.1, 960, 440, 1.12], [wind + 0.3, 960, 500, 1.04], [fast, 960, 480, 1.1], [fast + 0.45, 1380, 440, 1.5], [LE(3) + 0.5, 1400, 440, 1.6]]);
  const p2 = pr(t, kettle, kettle + 0.45, ei),
    p3 = pr(t, hair, hair + 0.45, ei),
    first = t < kettle + 0.5,
    w = pr(t, wind, wind + 0.6, back) * (0.85 + 0.15 * sn(t, 0.9)),
    dry = pr(t, sun, fast + 0.4, lin);
  const wash = (v: ReturnType<typeof shot>, blow: number, wet: number) => (
    <g>
      {WASH.map(([x, c, c2], i) => (
        <Shirt key={x} t={t} x={x + blow * 14} y={lineY(x) + 6} s={1.05} c={c} c2={c2} w={blow} wet={wet} seed={i + 1} />
      ))}
      <Sock t={t} x={1420} y={lineY(1420) + 6} s={1.1} w={blow} />
    </g>
  );
  /** the escapers: they slide off a sleeve, or off the hem, and drift away */
  const flee = (x0: number, y0: number, i: number, start: number, every: number, blow: number) => {
    const c = (t - start) / every - rnd(i * 5.1);
    if (c < 0) return null;
    const q = c % 1,
      n = Math.floor(c),
      slide = cl(q / 0.3),
      fly = cl((q - 0.3) / 0.7);
    return (
      <Dew key={i + '_' + n} t={t} x={x0 + slide * 60 + fly * (40 + 620 * blow) + sn(t, 1.6, rnd(i)) * 14 * fly} y={y0 + slide * 58 - fly * fly * (330 + 120 * rnd(i + n)) - fly * 60} r={32 + rnd(i * 3 + n) * 10} ghost={cl(0.45 + slide)} o={cl(q * 10) * cl((1 - q) * 4)} seed={i * 3 + n * 7} feel={blow > 0.4 ? 'joy' : (i + n) % 3 ? 'shh' : 'joy'} a={blow * 26 + (slide < 1 ? 18 : 0)} hl={blow > 0.4 ? [-54, -34] : undefined} hr={blow > 0.4 ? [54, -34] : [16, 20]} />
    );
  };
  return (
    <g>
      <Paint />
      {first && (
        <Set id="lawn" v={v1}>
          <Clouds t={t} y={130} n={4} c="#ffffff" o={0.7} v={20} s={0.6} />
          {wash(v1, 0.05, 1)}
          {[0, 1, 2, 3, 4].map((i) => flee([570, 890, 1210, 560, 900][i], lineY(800) + 56, i, L(3) - 1.6, 2.4, 0))}
          {/* two of them tiptoe along the line */}
          {[0, 1].map((i) => (
            <Dew key={i} t={t} x={360 + (t - L(3)) * 74 + i * 108} y={lineY(400 + i * 108) - 4} r={38} stand go={0.8} pace={1.5} ghost={1} feel="shh" seed={i + 3} kit={i ? 2 : CLUMSY} hr={[14, 26]} lx={0.8} />
          ))}
          <GShade x={1500} y={1030} w={120} />
          <Girl t={t} id="walk" x={mix(2050, 1430, pr(t, L(3), word + 0.9, lin))} y={1032 - Math.abs(sn(t, 0.9)) * 10} gh={600} flip lx={0.9} ly={-0.6} a={-2} />
        </Set>
      )}
      <Pop t={t} a={word} b={kettle + 0.15} x={960} y={920} s={170} c={BLUE} edge={WHITE}>
        evaporation
      </Pop>
      {p2 > 0 && p3 < 1 && (
        <Iris id="i3a" p={p2} x={960} y={700}>
          <Set id="kitchen" v={v2}>
            <g>
              {[...Array(9)].map((_, i) => (
                <path key={i} d={`M${820 + i * 35} 1010q-16 -30 0 ${-52 - 16 * Math.abs(sn(t, 0.3, i * 0.3))}q18 24 0 ${52 + 16 * Math.abs(sn(t, 0.3, i * 0.3))}Z`} fill={i % 2 ? '#5fc3f5' : '#8fe0ff'} stroke="#1f7ab8" strokeWidth={3} opacity={1 - pr(t, wd(3, 'boiling'), wd(3, 'boiling') + 0.3)} />
              ))}
              <path d="M840 1016V974M960 1016V974M1080 1016V974M822 974H1098" stroke="#4c6374" strokeWidth={10} strokeLinecap="round" />
              <path d="M790 1012H1130L1150 1046H770Z" fill="#dfe8ee" stroke="#4c6374" strokeWidth={5} strokeLinejoin="round" />
            </g>
            <Kettle t={t} x={960} y={972} s={0.98} no={bump(t, wd(3, 'not') - 0.05, 0.75)} sad={pr(t, wd(3, 'boiling') + 0.05, wd(3, 'boiling') + 0.4)} />
          </Set>
          <Pop t={t} a={wd(3, 'boiling') - 0.05} x={520} y={190} s={110} c={CORAL} edge={WHITE}>
            boiling?
          </Pop>
          <Cross t={t} a={wd(3, 'boiling') + 0.3} x={830} y={196} s={70} />
        </Iris>
      )}
      {p3 > 0 && (
        <Iris id="i3b" p={p3} x={760} y={420}>
          <Set id="lawn" v={v3}>
            <Clouds t={t + 14 * pr(t, wind, LE(3) + 1, lin)} y={130} n={4} c="#ffffff" o={0.7} v={40} s={0.6} />
            <Sun t={t} x={960} y={mix(-260, 150, pr(t, sun, sun + 0.5, back))} r={96} mood="laugh" hot={0.6} />
            {wash(v3, 0.05 + w, 1 - dry)}
            {t > wind &&
              [...Array(16)].map((_, i) => {
                const q = (t * (0.9 + 0.5 * rnd(i)) + rnd(i * 3)) % 1,
                  x = -300 + q * 2500,
                  y = 330 + rnd(i * 7) * 620;
                return <path key={i} d={`M${x} ${y}q90 -34 190 0t190 0${i % 3 === 0 ? 'q70 -40 40 -70t-60 14' : ''}`} stroke="#ffffff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75 * Math.sin(q * Math.PI)} />;
              })}
            {t > shirts &&
              [...Array(t > wind ? 20 : 7)].map((_, i) => flee([500, 820, 1140, 590, 910, 1230, 540][i % 7] + (i > 6 ? 30 : 0), lineY(800) + 60 + (i % 3) * 60, i, i > 6 ? wind - 0.6 : shirts - 0.6, i > 6 ? 0.9 : 1.5, t > wind ? w : 0))}
            {t < sun + 0.2 ? (
              <g>
                <GShade x={560} y={1030} w={120} />
                <Girl t={t} id="walk" x={mix(610, 690, pr(t, hair, sun, lin))} y={1032 - Math.abs(sn(t, 0.9)) * 8} gh={640} mood="happy" lx={0.6} a={2} />
                {/* her hair is still wet */}
                {[[-62, 0], [-30, 52], [-66, 66], [6, -44], [-24, -12], [-48, -52]].map(([x, y], i) => (
                  <path key={i} transform={`translate(${mix(610, 690, pr(t, hair, sun, lin)) + x} ${476 + y - Math.abs(sn(t, 0.9)) * 8}) scale(${1.1 + 0.2 * sn(t, 1.4, i * 0.2)})`} d="M0 -13C2 -7 9 -3 9 4A9 9 0 0 1 -9 4C-9 -3 -2 -7 0 -13Z" fill="#c8f0ff" stroke="#1f6ea6" strokeWidth={2} />
                ))}
                {[0, 1, 2, 3, 4].map((i) => {
                  const q = (t * 0.9 + i * 0.23) % 1;
                  return <path key={i} transform={`translate(${mix(570, 660, i / 4) + (t - hair) * 28} ${590 + (i % 2) * 14 + q * q * 210}) scale(${1.3 * cl(q * 6)})`} d="M0 -13C2 -7 9 -3 9 4A9 9 0 0 1 -9 4C-9 -3 -2 -7 0 -13Z" fill="url(#wDew0)" stroke="#1f6ea6" strokeWidth={2} />;
                })}
                {[0, 1, 2, 3].map((i) => {
                  const q = (t * 0.55 + i * 0.25) % 1;
                  return <Dew key={i} t={t} x={mix(560, 800, i / 3) + (t - hair) * 28 + sn(t, 1.7, i * 0.3) * 16} y={440 - q * 240} r={34} ghost={1} o={Math.sin(q * Math.PI)} seed={i + 21} feel="joy" />;
                })}
              </g>
            ) : (
              <g>
                <GShade x={690} y={1036} w={mix(140, 90, bump(t % 0.9, 0, 0.9))} />
                <Girl t={t} id="cheer" x={690} y={1020 - Math.abs(Math.sin(((t - sun) / 0.72) * Math.PI)) * 90 * popIn(t, sun)} gh={600} mood="laugh" a={sn(t, 1.44) * 4 + 3} />
              </g>
            )}
            {/* the last sock takes its time */}
            {t > fast && (
              <g transform={`translate(1478 ${lineY(1420) + 160})`}>
                <path transform={`translate(0 ${((t - fast) * 0.75) % 1 > 0.6 ? (((t - fast) * 0.75) % 1 - 0.6) ** 2 * 1500 : 0}) scale(${2.4 * cl((((t - fast) * 0.75) % 1) * 1.8)})`} d="M0 -13C2 -7 9 -3 9 4A9 9 0 0 1 -9 4C-9 -3 -2 -7 0 -13Z" fill="url(#wDew0)" stroke="#1f6ea6" strokeWidth={2} />
              </g>
            )}
            {t > fast - 0.2 && <Dew t={t} x={1545} y={lineY(1420) + 60} r={40 * popIn(t, fast - 0.2)} ghost={1} kit={CLUMSY} feel="guilty" lx={-0.8} ly={0.3} seed={2} hl={[-62, 10]} />}
          </Set>
          <Pop t={t} a={fast - 0.05} x={640} y={920} s={150} c={CORAL} edge={WHITE} r={-3}>
            faster!
          </Pop>
        </Iris>
      )}
      <Motes t={t} n={18} c="#fff6cf" o={0.7} vx={t > wind ? 40 : 12} />
    </g>
  );
};

/* 4  Now, a glass of lemonade, full of ice. Wait. Drops appear on the outside ... It has caught somebody. */
const GX = 1000; // the glass on the table
const S4: React.FC<T> = ({t}) => {
  const down = wd(4, 'ice') - 0.35,
    wait = wd(4, 'Wait') - 0.05,
    dr = wd(4, 'Drops') - 0.05,
    leak = wd(4, 'The') - 0.1,
    not = wd(4, 'not'),
    caught = wd(4, 'It') - 0.05,
    some = wd(4, 'somebody');
  const q = t > wait && t < dr ? wait : t > dr ? t - (dr - wait) : t; // everything holds its breath
  const v1 = knock(shot(t, [[L(4) - 0.4, 960, 540, 1.04], [wd(4, 'glass') + 0.3, 980, 600, 1.24], [down + 0.35, 1010, 640, 1.4], [wait, 1060, 660, 1.42], [dr, 1060, 670, 1.44], [leak - 0.2, 1080, 710, 1.54], [leak + 0.3, 960, 690, 1.42], [caught, 1010, 700, 1.62], [caught + 0.45, 1090, 760, 7]]), t, down + 0.3, 8);
  const p2 = pr(t, caught + 0.05, caught + 0.5, ei),
    [ix, iy] = proj(v1, GX + 70, 800);
  const GH = 640,
    kx = 1290,
    ky = 990,
    [hx, hy] = at('offer', kx, ky, GH, 24, 470),
    put = pr(t, down, down + 0.32, ei),
    gx = mix(hx, GX, put),
    gy = mix(hy + 60, 1010, put) - Math.sin(put * Math.PI) * 40;
  const inHand = t < down;
  const [mx, my] = at('inspect', 640, 1010, 640, 672, 480);
  const v2 = shot(t, [[caught, 960, 600, 1.35], [some, 960, 560, 1.12], [LE(4) + 0.9, 960, 540, 1.04]]);
  const flash = bump(t, some + 0.1, 0.28);
  const lemonade = (
          <Lemonade
            t={t > wait && t < dr ? wait : t}
            x={gx}
            y={gy}
            s={inHand ? 0.62 : mix(0.62, 1, put)}
            a={inHand ? sn(t, 1.4) * 3 : t > not && t < not + 0.7 ? Math.sin((t - not) * 22) * 4 : 0}
            shadow={!inHand}
            beads={(i) => popIn(t, dr + 0.05 + i * 0.062, 0.25)}
            tape={t > leak ? pr(t, leak + 0.05, leak + 0.45, eo) : 0}
            feel={t > down + 0.3 ? (t < dr ? 'calm' : t < leak ? 'shock' : t > not - 0.1 ? 'strain' : 'guilty') : null}
            lx={sn(t, 1.4) * 0.6}
          />
  );
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <Set id="veranda" v={v1}>
          <Fan t={q} v={0.8} />
          <Butterfly t={q} x={820} y={560} />
          {inHand && lemonade}
          <Behind table="veranda">
            {t < leak ? (
              <Girl t={t > wait && t < dr ? wait : t} id="offer" x={kx} y={ky} gh={GH} mood={t > dr + 0.2 ? 'shock' : t > wait ? 'calm' : 'happy2'} lx={-0.8} ly={t > down ? 0.7 : 0.4} a={sn(q, 2.6) * 1.2} />
            ) : (
              <Girl t={t} id="inspect" x={mix(420, 640, pr(t, leak - 0.05, leak + 0.35, eo))} y={1010} gh={640} mood="sly" lx={0.9} ly={0.3} a={sn(t, 2.6) * 1.2} />
            )}
          </Behind>
          {!inHand && lemonade}
          {t > leak && <Magnifier x={mx} y={my} a={48 + sn(t, 2.4) * 4} s={1} />}
          <Splash t={t} a={down + 0.3} x={GX} y={740} n={7} v={260} r={7} />
        </Set>
      )}
      <Pop t={t} a={wait} b={dr - 0.02} x={560} y={190} s={130} c={BLUE} edge={WHITE}>
        wait...
      </Pop>
      {t > dr && (
        <Point t={t} a={wd(4, 'outside') - 0.25} b={leak + 0.05} x={proj(v1, GX + 74, 850)[0]} y={proj(v1, GX + 74, 850)[1]} dx={300} dy={-90} s={52} c="#ffffff">
          on the outside
        </Point>
      )}
      <Point t={t} a={leak + 0.45} b={caught - 0.05} x={proj(v1, GX + 104, 762)[0]} y={proj(v1, GX + 104, 762)[1]} dx={280} dy={-40} s={46} c="#ffffff">
        level: same
      </Point>
      {/* very close: the glass is as big as a wall */}
      <Iris id="i4a" p={p2} x={ix} y={iy} c="#ffffff">
        <LineUp t={t} v={v2} caught={caught} some={some} />
        <rect width={1920} height={1080} fill="#fff" opacity={flash * 0.85} />
        <Pop t={t} a={some + 0.12} x={960} y={130} s={130} c={CORAL} edge={WHITE}>
          caught!
        </Pop>
      </Iris>
      <Motes t={q} n={18} c="#fff6cf" o={0.7} />
    </g>
  );
};
const LineUp: React.FC<{t: number; v: ReturnType<typeof shot>; caught: number; some: number}> = ({t, v, caught, some}) => (
  <Set id="veranda" v={v}>
    <rect x={-100} y={-100} width={2120} height={1280} fill="url(#wLemon)" />
    {[...Array(7)].map((_, i) => (
      <g key={i} transform={`translate(${120 + i * 290} ${240 + (i % 2) * 330 + sn(t, 3, i * 0.2) * 16}) rotate(${i * 37 + sn(t, 4, i * 0.3) * 6})`}>
        <rect x={-120} y={-120} width={240} height={240} rx={44} fill="#ffffff" opacity=".5" stroke="#bfe6f5" strokeWidth={8} />
        <path d="M-74 40V-66H30" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity=".9" />
      </g>
    ))}
    <rect x={-100} y={-100} width={2120} height={1280} fill="#ffffff" opacity=".34" />
    <path d="M150 -60L20 1140M260 -60L170 1140" stroke="#fff" strokeWidth={46} opacity=".55" />
    {/* the height lines of a police photo, stuck on the glass */}
    {[1, 2, 3, 4].map((n) => (
      <g key={n}>
        <rect x={-100} y={896 - n * 170} width={2120} height={7} fill="#1f6ea6" opacity=".45" />
        <g transform={`translate(1660 ${900 - n * 170})`}>
          <rect x={-74} y={-32} width={148} height={64} rx={14} fill="#fff" stroke="#1f6ea6" strokeWidth={6} />
          <text textAnchor="middle" y={16} fontFamily="inherit" fontWeight={800} fontSize={44} fill="#1f6ea6" style={{fontFamily: 'Montserrat, sans-serif'}}>
            {n + ' mm'}
          </text>
        </g>
      </g>
    ))}
    {[300, 590, 880, 1170, 1460].map((x, i) => {
      const r = [104, 122, 92, 114, 100][i],
        sl = i === 3 ? pr(t, some + 0.35, LE(4) + 1.4, lin) * 330 : 0;
      return (
        <Dew key={i} t={t} x={x} y={900 + sl - bump(t, some + 0.08 + i * 0.03, 0.3) * 34} r={r * popIn(t, caught + 0.15 + i * 0.07)} stand seed={i * 3 + 2} kit={[3, 2, 5, CLUMSY, 4][i]} feel={i === 3 ? (t > some + 0.3 ? 'whistle' : 'guilty') : t > some + 0.05 && t < some + 0.6 ? 'shock' : 'guilty'} lx={i === 3 ? 0.9 : sn(t, 1.7, i * 0.2)} ly={i === 3 ? -0.8 : -0.2} hl={i === 3 ? undefined : [-58, -40]} hr={i === 3 ? undefined : [58, -40]} />
      );
    })}
  </Set>
);

/* 5  Water vapour in the air touched the cold glass ... Cold brings it back. */
const WALL = 1330; // where the cold glass begins
const S5: React.FC<T> = ({t}) => {
  const touch = wd(5, 'touched') + 0.15,
    turn = wd(5, 'turned'),
    con = wd(5, 'condensation') - 0.05,
    heat = wd(5, 'Heat') - 0.2,
    esc = wd(5, 'escape') + 0.1,
    cold = wd(5, 'Cold', 2) - 0.05,
    bk = wd(5, 'back', 2);
  const v1 = knock(shot(t, [[L(5) - 0.4, 760, 600, 1.4], [touch - 0.2, 1060, 560, 1.3], [turn, 1140, 540, 1.5], [con - 0.2, 1100, 540, 1.36], [con + 0.4, 960, 540, 1.06], [heat + 0.5, 960, 540, 1.1]]), t, touch, 9),
    v2 = shot(t, [[heat, 960, 600, 1.2], [heat + 0.8, 960, 540, 1.04], [bk, 960, 560, 1.08], [bk + 0.5, 700, 760, 1.5], [LE(5) + 0.6, 680, 780, 1.6]]);
  const p2 = pr(t, heat, heat + 0.5, ei);
  /** they cling to the OUTSIDE of the glass, one under the other */
  const skin = (y: number) => WALL + 60 * ((y - 540) / 660) ** 2;
  const spots: [number, number][] = [[skin(540) - 52, 540], ...[360, 725, 215, 880, 80, 1010, -40].map((y, i): [number, number] => [skin(y) - 38 - (i % 2) * 8, y])];
  const hitAt = spots.map((_, i) => (i === 0 ? touch : turn + 0.4 + i * 0.2));
  const go = pr(t, esc - 0.55, esc + 0.35, eio),
    ret = pr(t, cold + 0.1, bk + 0.1, eio),
    path = (p: number): [number, number] => [mix(560, 1330, p), mix(800, 330, p) - Math.sin(p * Math.PI) * 330],
    pathB = (p: number): [number, number] => [mix(1330, 560, p), mix(330, 800, p) + Math.sin(p * Math.PI) * 190],
    [hx, hy] = ret > 0 ? pathB(ret) : path(go),
    gh = ret > 0 ? 1 - cl((ret - 0.6) / 0.3) : cl((go - 0.15) / 0.3),
    try1 = t > bk + 0.45;
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <Set id="airworld" v={v1}>
          {/* the side of the glass, as big as a cliff */}
          <path d={`M${WALL + 60} -120Q${WALL - 60} 540 ${WALL + 60} 1200H2200V-120Z`} fill="url(#wLemon)" />
          {[[1640, 170, 14], [1850, 420, -20], [1650, 660, 30], [1880, 860, 8]].map(([x, y, a], i) => (
            <g key={i} transform={`translate(${x} ${y + sn(t, 3, i * 0.2) * 12}) rotate(${a + sn(t, 4, i * 0.3) * 5})`} opacity=".8">
              <rect x={-105} y={-105} width={210} height={210} rx={38} fill="#f4fdff" stroke="#a9dcf0" strokeWidth={8} />
              <path d="M-62 34V-58H26" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" />
            </g>
          ))}
          <path d={`M${WALL + 60} -120Q${WALL - 60} 540 ${WALL + 60} 1200H${WALL + 210}Q${WALL + 90} 540 ${WALL + 210} -120Z`} fill="#c9effc" />
          <path d={`M${WALL + 60} -120Q${WALL - 60} 540 ${WALL + 60} 1200`} stroke="#3f9cc8" strokeWidth={12} fill="none" />
          <path d={`M${WALL + 130} -120Q${WALL + 10} 540 ${WALL + 130} 1200`} stroke="#ffffff" strokeWidth={34} fill="none" opacity=".9" />
          {[...Array(13)].map((_, i) => (
            <Flake key={i} x={WALL + 40 + ((i * 0.618) % 1) * 130} y={60 + i * 80} r={16 + rnd(i) * 22} a={t * 12 + i * 30} o={0.55} />
          ))}
          {[...Array(7)].map((_, i) => {
            const q = (t * 0.34 + rnd(i * 5)) % 1;
            return <Dew key={i} t={t} x={-80 + q * 1000} y={180 + rnd(i * 3) * 740 + sn(t, 3, rnd(i)) * 40} r={34 + rnd(i) * 18} ghost={1} o={Math.sin(q * Math.PI)} seed={i + 40} feel="joy" a={12} />;
          })}
          {spots.map(([x, y], i) => {
            const a = hitAt[i],
              star = i === 0,
              fly = pr(t, a - (star ? 2.2 : 0.75), a, star ? eio : ei),
              g = 1 - pr(t, star ? turn - 0.1 : a, star ? turn + 0.18 : a + 0.12, lin);
            if (fly <= 0) return null;
            const stuck = t > a;
            return (
              <g key={i}>
                <Dew
                  t={t}
                  x={mix(star ? 420 : -100 + (i % 3) * 200, x, fly) - (stuck && star ? bump(t, a, 0.3) * 22 : 0)}
                  y={mix(star ? 620 : 540 + (y - 540) * 0.6, y, fly) + sn(t, 1.6, i * 0.2) * 14 * (1 - fly) + (g < 0.5 ? Math.max(0, t - a - 0.8) * 5 : 0)}
                  r={(star ? 78 : 50 + rnd(i) * 14) * (g < 1 && g > 0 ? 1.15 : 1)}
                  ghost={g}
                  seed={i * 3 + 2}
                  kit={star ? CLUMSY : undefined}
                  feel={!stuck ? 'joy' : star && t < turn ? 'cold' : t < a + 1.1 ? 'shock' : 'guilty'}
                  lx={0.7}
                  a={(1 - fly) * 14}
                  hr={!stuck ? [62, -16] : undefined}
                  hl={!stuck ? [-60, 4] : undefined}
                />
                <Rings t={t} a={star ? turn : a} x={x} y={y} r={star ? 190 : 110} f={1} n={2} />
                <Splash t={t} a={star ? turn : a} x={x} y={y} n={star ? 12 : 5} v={star ? 460 : 260} r={8} seed={i} />
              </g>
            );
          })}
        </Set>
      )}
      <Pop t={t} a={wd(5, 'cold')} b={turn - 0.05} x={1500} y={930} s={130} c={BLUE} edge={WHITE}>
        brrr!
      </Pop>
      <Pop t={t} a={wd(5, 'liquid')} b={con - 0.1} x={640} y={190} s={120} c={BLUE} edge={WHITE}>
        liquid water
      </Pop>
      <Pop t={t} a={con} b={heat + 0.2} x={700} y={190} s={138} c={CORAL} edge={WHITE}>
        condensation
      </Pop>
      <Iris id="i5a" p={p2} x={900} y={560}>
        <Set id="airworld" v={v2}>
          <Sun t={t} x={270} y={270} r={mix(96, 116, bump(t, heat + 0.2, 1.6))} mood={t < cold ? 'laugh' : 'calm'} lx={0.6} ly={0.4} hot={t < cold ? 0.7 : 0} />
          <Curve d="M610 690Q720 250 1180 300" len={860} p={pr(t, heat + 0.3, esc, eio)} c={CORAL} tip={[1186, 300, 4]} />
          <Curve d="M1360 460Q1200 880 760 850" len={860} p={pr(t, cold - 0.05, bk, eio)} c="#2f9be0" tip={[754, 850, 183]} />
          {t > cold - 0.2 && (
            <g>
              {[...Array(12)].map((_, i) => (
                <Flake key={i} x={1130 + ((i * 0.618) % 1) * 640 - (t - cold) * 60} y={520 + ((i * 0.382 + 0.2) % 1) * 430 + sn(t, 2, rnd(i)) * 20} r={(18 + rnd(i) * 20) * popIn(t, cold - 0.2 + i * 0.04)} a={t * 40 + i * 20} />
              ))}
              <GShade x={1640} y={1046} w={120} />
              <Girl t={t} id="shiver" x={1640 + Math.sin(t * 44) * 3} y={mix(1700, 1050, pr(t, cold - 0.2, cold + 0.25, back))} gh={560} mood="worry" lx={-0.8} />
            </g>
          )}
          <Puddle t={t} x={560} y={872} w={150} k={popIn(t, heat + 0.1)} seed={5} />
          <Dew t={t} x={hx} y={hy + sn(t, 1.8) * 10 * gh} r={92 * (try1 ? 1 + 0.06 * Math.sin(t * 30) : 1)} ghost={try1 ? 0.35 * Math.max(0, sn(t, 0.55)) : gh} kit={CLUMSY} seed={2} feel={try1 ? 'strain' : ret > 0.1 ? 'cold' : go > 0.05 ? 'joy' : 'calm'} lx={0.7} ly={-0.4} hl={go > 0.1 && ret === 0 ? [-54, -36] : undefined} hr={go > 0.1 && ret === 0 ? [54, -36] : undefined} />
          <Splash t={t} a={bk + 0.08} x={560} y={870} n={12} v={420} />
        </Set>
        <Pop t={t} a={wd(5, 'Heat')} b={bk + 0.4} x={660} y={210} s={120} c={CORAL} edge={WHITE}>
          heat
        </Pop>
        <Pop t={t} a={wd(5, 'Cold', 2) + 0.05} b={bk + 0.4} x={1210} y={930} s={120} c={BLUE} edge={WHITE}>
          cold
        </Pop>
      </Iris>
      <Motes t={t} n={22} c="#ffd27a" o={0.9} />
    </g>
  );
};

/* 6  But escaping takes heat ... That is why wet skin feels cold under a fan. */
const S6: React.FC<T> = ({t}) => {
  const hop1 = wd(6, 'escaping') - 0.1,
    heat = wd(6, 'heat') - 0.1,
    packs = wd(6, 'packs'),
    takes = wd(6, 'takes', 2) - 0.1,
    stays = wd(6, 'stays') - 0.1,
    cooler = wd(6, 'cooler'),
    fan = wd(6, 'That', 2) - 0.1,
    skin = wd(6, 'skin'),
    chill = wd(6, 'cold');
  const X = [430, 640, 850, 1060, 1270, 1480],
    leaves = [takes + 0.5, 0, takes, 0, takes + 0.25, 0], // 0: this one stays behind
    CASEX = 1165;
  const v1 = knock(shot(t, [[L(6) - 0.4, 850, 700, 1.5], [heat, 850, 640, 1.3], [heat + 0.5, 880, 760, 1.55], [packs, 960, 700, 1.3], [takes + 0.3, 960, 520, 1.04], [stays + 0.4, 960, 620, 1.2], [cooler, 1110, 720, 1.3], [fan + 0.4, 1120, 730, 1.36]]), t, hop1 + 0.62, 12);
  const warm = 1 - pr(t, takes, cooler + 0.2, lin),
    cool = pr(t, takes + 0.4, cooler + 0.4, lin),
    edge = mix(-130, 1190, warm),
    heatEdge = `M-100 -200V${edge}` + [...Array(12)].map((_, i) => `q92 ${(i % 2 ? 1 : -1) * (46 + 16 * sn(t, 1.3))} 185 0`).join('') + 'V-200Z';
  const p2 = pr(t, fan, fan + 0.5, ei);
  const v2 = shot(t, [[fan, 960, 420, 1.12], [skin, 960, 500, 1.18], [chill + 0.2, 960, 560, 1.36], [LE(6) + 0.6, 960, 560, 1.42]]);
  const GH = 640,
    gx = 960 + (t > chill - 0.1 ? Math.sin(t * 46) * 4 : 0),
    gy = 992;
  const arms = ([[60, 520], [120, 545], [180, 500], [250, 560], [330, 520], [380, 540], [90, 470], [300, 480]] as const).map(([px, py]) => at('shiver', gx, gy, GH, px, py));
  const hand = pr(t, stays + 0.1, stays + 0.6, eo) * (1 - pr(t, cooler - 0.35, cooler + 0.2, ei)),
    grab = t > stays + 0.75;
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <Set id="dropworld" v={v1}>
          {warm > 0 && (
            <g>
              <path d={heatEdge} fill="#ff9c5a" opacity={0.95} style={{mixBlendMode: 'color'}} />
              <path d={heatEdge} fill="#fff0dc" opacity={0.3} />
            </g>
          )}
          <rect x={-100} y={-60} width={2120} height={1200} fill="#a8ecff" opacity={0.3 * cool} />
          <Thermo t={t} x={1655} y={900} s={1.25} v={mix(0.22, 0.85, warm)} a={sn(t, 2.8) * 2} />
          {/* the warmth of the room, on its way into the suitcases */}
          {[...Array(26)].map((_, i) => {
            const a = heat + rnd(i * 3) * 1.6,
              q = pr(t, a, a + 0.9, ei),
              to = X[[0, 2, 4][i % 3]] + 64,
              x0 = 140 + rnd(i * 7) * 1640,
              y0 = 320 + rnd(i * 5) * 420;
            return q >= 1 ? null : (
              <g key={i} transform={`translate(${mix(x0 + sn(t, 3, rnd(i)) * 24, to, q)} ${mix(y0 + sn(t, 2.2, rnd(i * 2)) * 20, 905, q)}) scale(${(0.8 + rnd(i) * 0.7) * (1 - q * 0.5)})`} opacity={cl((t - L(6) + 0.8) * 2)}>
                <circle r={46} fill="url(#wHeat)" />
                <path d="M-10 18q-8 -10 0 -18t0 -18M6 18q-8 -10 0 -18t0 -18" stroke="#ff6a1f" strokeWidth={7} strokeLinecap="round" fill="none" />
              </g>
            );
          })}
          {X.map((x, i) => {
            const go = leaves[i],
              q = go ? pr(t, go, go + 1.05, (z) => 1 - (1 - z) ** 1.6) : 0,
              tryQ = i === 2 && t < heat ? cl((t - hop1) / 0.62) : 0,
              up1 = i === 2 && t < hop1 + 0.62 ? Math.sin(tryQ * Math.PI * 0.5) * 640 : i === 2 && t < hop1 + 0.95 ? 640 * (1 - ((t - hop1 - 0.62) / 0.33) ** 2) : 0,
              land = i === 2 ? bump(t, hop1 + 0.95, 0.35) : 0,
              y = mix(985 + (i % 2) * 20, -300, q) - up1,
              have = go ? popIn(t, heat + (i === 2 ? 0 : 0.35 + i * 0.12)) : 0,
              open = have > 0 ? 1 - pr(t, packs - 0.1, packs + 0.12, back) : 0;
            if (q >= 1) return null;
            const cold = !go && t > stays;
            return (
              <g key={i}>
                {have > 0 && t < packs + 0.15 && <Case t={t} x={x + 72} y={y - 52} s={1.15 * have} open={open} glow={0.6 + 0.6 * pr(t, heat, packs)} seed={i} />}
                <Dew t={t} x={x} y={y} r={62} stand kit={[3, 7, 2, CLUMSY, 5, 4][i]} seed={i * 3 + 1} sq={1 - land * 0.3 + (q > 0 && q < 0.4 ? 0.1 : 0) - bump(t, packs - 0.05 + i * 0.03, 0.25) * (go ? 0.14 : 0)} feel={i === 2 && t < heat - 0.1 ? (t < hop1 + 0.55 ? 'joy' : t < hop1 + 1.0 ? 'shock' : 'guilty') : q > 0 ? 'joy' : cold ? 'cold' : t > packs && !go ? 'guilty' : t > heat && go ? 'strain' : 'calm'} lx={cold ? sn(t, 2, i * 0.3) : go ? 0.7 : 0.3} ly={q > 0 || (t > takes && !go && !cold) ? -0.9 : 0.1} bag={t >= packs + 0.15 && go ? 1.05 : 0} scarf={!go ? pr(t, stays + 0.05 + i * 0.06, stays + 0.4 + i * 0.06, back) : 0} ghost={cl((330 - y + 60) / 130)} hl={q > 0 ? [-48, -44] : cold ? [22, 30] : undefined} hr={cold ? [-22, 26] : have > 0 && t < packs + 0.15 ? [46, 26 - Math.abs(sn(t, 0.4)) * 14] : undefined} />
              </g>
            );
          })}
          <Rings t={t} a={hop1 + 0.55} x={850} y={272} r={150} f={0.2} n={2} />
          {[0, 2, 4].map((i) => (
            <g key={i}>
              <Rings t={t} a={leaves[i] + 0.44} x={X[i]} y={272} r={170} f={0.2} />
              <Splash t={t} a={leaves[i] + 0.44} x={X[i]} y={268} n={8} v={330} seed={i} />
            </g>
          ))}
          {/* somebody has forgotten a suitcase, and comes back for it */}
          {t > takes + 0.2 && hand + 0.01 > 0 && (
            <g>
              <Case t={t} x={CASEX} y={grab ? mix(250, 905, hand) : 905} s={1.1 * popIn(t, takes + 0.2)} a={grab ? sn(t, 0.5) * 10 : 0} />
              {hand > 0.01 && (
                <g fill="none" strokeLinecap="round" strokeDasharray="0.5 12">
                  <path d={`M${CASEX - 20} 180Q${CASEX + 60 + sn(t, 0.8) * 20} ${mix(200, 560, hand)} ${CASEX} ${mix(230, 890, hand)}`} stroke="#ffffff" strokeWidth={26} strokeDasharray="none" opacity=".6" />
                  <path d={`M${CASEX - 20} 180Q${CASEX + 60 + sn(t, 0.8) * 20} ${mix(200, 560, hand)} ${CASEX} ${mix(230, 890, hand)}`} stroke="#2468a8" strokeWidth={7} />
                  <circle cx={CASEX} cy={mix(230, 890, hand)} r={20} fill="#ffffff" stroke="#2468a8" strokeWidth={5} />
                </g>
              )}
              {t > stays - 0.1 && <Dew t={t} x={CASEX - 30} y={176} r={58} a={180} ghost={0.9} limbs={false} kit={6} feel="guilty" o={popIn(t, stays - 0.1) * (1 - pr(t, cooler, cooler + 0.3))} />}
            </g>
          )}
        </Set>
      )}
      <Pop t={t} a={wd(6, 'heat')} b={packs - 0.05} x={960} y={165} s={130} c={CORAL} edge={WHITE}>
        you need heat!
      </Pop>
      <Pop t={t} a={cooler - 0.05} b={fan + 0.3} x={700} y={190} s={140} c={BLUE} edge={WHITE}>
        cooler
      </Pop>
      <Iris id="i6a" p={p2} x={960} y={520}>
        <Set id="veranda" v={v2}>
          <Fan t={t} v={1.5} />
          {[...Array(7)].map((_, i) => {
            const q = (t * 0.9 + i / 7) % 1;
            return <path key={i} d={`M${640 + i * 108} ${170 + q * 560}q-22 40 0 80t0 80`} stroke="#ffffff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75 * Math.sin(q * Math.PI)} />;
          })}
          <Behind table="veranda">
            <Girl t={t} id="shiver" x={gx} y={gy} gh={GH} mood={t > chill - 0.1 ? 'worry' : t > skin ? 'shock' : 'happy2'} lx={t > chill ? sn(t, 0.9) * 0.5 : -0.4} ly={t > chill ? 0 : -0.6} a={sn(t, 2.4) * 0.8} />
          </Behind>
          {arms.map(([x, y], i) => (
            <path key={i} transform={`translate(${x} ${y + ((t * 8 + i * 5) % 12)}) scale(${1.15 - 0.55 * pr(t, fan, LE(6) + 0.6, lin)})`} d="M0 -13C2 -7 9 -3 9 4A9 9 0 0 1 -9 4C-9 -3 -2 -7 0 -13Z" fill="url(#wDew0)" stroke="#1f6ea6" strokeWidth={2} />
          ))}
          {[...Array(12)].map((_, i) => {
            const a = fan + 0.2 + i * 0.25,
              q = (t - a) / 1.5;
            if (q < 0 || q > 1) return null;
            const [x, y] = arms[(i * 3) % 8],
              d = x < gx ? -1 : 1;
            return <Dew key={i} t={t} x={x + d * (90 + 40 * q + 420 * q * q)} y={y - 30 - 260 * q} r={36 + 14 * cl(q * 3)} ghost={cl(q * 6)} seed={i * 3 + 2} feel="joy" bag={0.95} a={d * 16} hl={[-52, -34]} o={cl(q * 8) * cl((1 - q) * 3)} flip={d < 0} />;
          })}
          {t > chill - 0.1 && [0, 1, 2, 3].map((i) => <Flake key={i} x={gx + [-230, 215, -180, 250][i]} y={[430, 400, 650, 610][i] + sn(t, 1.6, i * 0.2) * 14} r={30 * popIn(t, chill - 0.1 + i * 0.08)} a={t * 40} />)}
        </Set>
        <Pop t={t} a={chill} x={400} y={200} s={130} c={BLUE} edge={WHITE}>
          brrr!
        </Pop>
      </Iris>
      <Motes t={t} n={16} c="#ffffff" o={0.7} />
    </g>
  );
};

/* 7  And it is the secret of a clay pot ... It is really a fridge. */
const PX = 700; // the pot on the table
const S7: React.FC<T> = ({t}) => {
  const secret = wd(7, 'secret'),
    dive = wd(7, 'little') - 0.15,
    holes = wd(7, 'tiny'),
    evap = wd(7, 'evaporates'),
    off = wd(7, 'Off') - 0.05,
    out = wd(7, 'looks') - 0.25,
    door = wd(7, 'fridge') - 0.12;
  const v1 = shot(t, [[L(7) - 0.4, 1080, 600, 1.12], [secret, 900, 640, 1.3], [dive - 0.15, 830, 690, 1.42], [dive + 0.55, PX + 170, 830, 8]]),
    [ix, iy] = proj(v1, PX + 170, 830),
    p1 = pr(t, dive + 0.05, dive + 0.55, ei);
  const v2 = shot(t, [[dive, 520, 720, 1.5], [holes, 780, 700, 1.32], [evap, 1200, 660, 1.34], [off, 1200, 640, 1.3], [off + 0.6, 880, 560, 1.06], [out + 0.4, 880, 540, 1.05]]);
  const p2 = pr(t, out, out + 0.45, ei),
    v3 = knock(shot(t, [[out, 860, 680, 1.42], [wd(7, 'leak'), 850, 700, 1.52], [door - 0.35, 850, 690, 1.46], [door + 0.35, 850, 640, 1.3], [LE(7) + 0.6, 850, 640, 1.36]]), t, door + 0.05, 12);
  const calm = pr(t, off + 0.1, off + 1.1, lin),
    glow = 1 - 0.45 * pr(t, evap - 0.3, off, lin) - 0.55 * calm,
    open = t < door ? 0 : pr(t, door, door + 0.4, back);
  /** the big tunnel's floor, and the wide floor at the bottom */
  const road = (x: number, r: number) => (r ? 985 : kf(x, [[380, 655], [620, 668], [900, 612], [1180, 566], [1420, 470], [1520, 400]], lin));
  const [mx, my] = at('inspect', 1190, 1010, 640, 672, 480, true);
  const [cx, cy] = at('offer', 1230, 990, 640, 24, 470);
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <Set id="veranda" v={v1}>
          <Fan t={t} v={0.7} />
          <Butterfly t={t} x={1000} y={520} seed={1} />
          <Behind table="veranda">
            <Girl t={t} id="walk" x={mix(1900, 1160, pr(t, L(7) - 0.4, secret + 0.7, eo))} y={990 - Math.abs(sn(t, 0.8)) * 10 * (1 - pr(t, secret, secret + 0.7))} gh={640} flip mood={t > wd(7, 'clay') ? 'shock' : 'calm'} lx={0.8} ly={0.5} a={-2} />
          </Behind>
          <Pot t={t} x={PX} y={1010} s={1.05} feel="sly" lx={t > secret + 0.8 ? -0.6 : 0.8} shh={pr(t, secret - 0.1, secret + 0.3, back)} wet={0.7} />
        </Set>
      )}
      {p2 < 1 && (
        <Iris id="i7a" p={p1} x={ix} y={iy} c="#ffd9b0">
          {/* warm at first, plain and calm once the heat has left */}
          <Set id="claywall" v={v2}>
            <Pic id="claywall_lit" x={-96} y={-54} w={2112} op={glow} />
            <rect x={-100} y={-60} width={2120} height={1200} fill="#fff1dc" opacity={0.16} />
            <rect x={-100} y={-60} width={2120} height={1200} fill="#e2f3ff" opacity={0.3 * calm} />
            {/* the water inside the pot, on the left */}
            <path d={`M-100 -60H${220 + sn(t, 2.3) * 8}Q${280 + sn(t, 1.9) * 14} 300 ${230 + sn(t, 2.1, 0.3) * 12} 560T${240 + sn(t, 2.6) * 10} 1140H-100Z`} fill="url(#wPool)" stroke="#2a86bd" strokeWidth={8} />
            <path d="M50 60Q90 200 60 420" stroke="#ffffff" strokeWidth={16} fill="none" strokeLinecap="round" opacity=".7" />
            <defs>
              <radialGradient id="outl">
                <stop offset="0" stopColor="#fffef2" />
                <stop offset=".45" stopColor="#fffbe0" stopOpacity=".8" />
                <stop offset="1" stopColor="#fffbe0" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx={1900} cy={420} r={820 + 20 * sn(t, 1.4)} fill="url(#outl)" />
            <Thermo t={t} x={130} y={800} s={1} v={mix(0.85, 0.25, calm)} a={-3 + sn(t, 2.6) * 2} />
            {[...Array(10)].map((_, i) => {
              const r = i % 2,
                x = 60 + ((((t - dive) * 190 + i * 268) % 2680) + 2680) % 2680 - (r ? 0 : 60),
                end = r ? 1540 : 1400,
                g = cl((x - end) / 130),
                k = r ? 64 : 50;
              if (x > 2300) return null;
              const y = road(Math.min(x, end + 60), r) - Math.max(0, x - end) * (r ? 0.75 : 0.42);
              return <Dew key={i} t={t} x={x} y={y} r={k * cl((x - 200) / 90)} stand go={g < 0.4 ? 0.9 : 0} pace={2.4} seed={i * 3 + 1} kit={i === 4 ? CLUMSY : undefined} feel={g > 0.3 ? 'joy' : i % 3 ? 'calm' : 'shh'} lx={0.8} bag={0.95} ghost={g} a={g * 14 + (r ? 0 : -8)} hl={g > 0.3 ? [-52, -36] : undefined} />;
            })}
            {/* off goes the heat */}
            {t > off &&
              [...Array(16)].map((_, i) => {
                const q = pr(t, off + rnd(i) * 0.7, off + rnd(i) * 0.7 + 0.75, ei);
                return q <= 0 || q >= 1 ? null : <Case key={i} t={t} x={mix(260 + rnd(i * 3) * 900, 2150, q)} y={mix(250 + rnd(i * 5) * 640, 330 + rnd(i * 2) * 200, q)} s={1.5 * cl(q * 8)} a={q * 40 - 10} seed={i} />;
              })}
          </Set>
          <Point t={t} a={dive + 0.75} b={evap - 0.7} x={proj(v2, 110, 400)[0] < 90 ? 90 : proj(v2, 110, 400)[0]} y={proj(v2, 110, 400)[1]} dx={370} dy={50} s={48} c="#d9f5ff">
            inside: water
          </Point>
          <Point t={t} a={evap - 0.45} b={off + 0.25} x={Math.min(1800, proj(v2, 1800, 640)[0])} y={proj(v2, 1800, 640)[1]} dx={-150} dy={-70} s={48} c="#fff3b0">
            outside
          </Point>
          <Pop t={t} a={off + 0.05} x={760} y={150} s={130} c={CORAL} edge={WHITE}>
            bye, heat!
          </Pop>
        </Iris>
      )}
      <Iris id="i7b" p={p2} x={800} y={600}>
        <Set id="veranda" v={v3}>
          <Fan t={t} v={0.7} />
          <Behind table="veranda">
            {t < door - 0.02 ? (
              <Girl t={t} id="inspect" x={1190} y={1010} gh={640} flip mood="sly" lx={0.8} ly={0.4} a={sn(t, 2.4) * 1.2} />
            ) : (
              <g>
                <Tumbler t={t} x={cx - 4} y={cy + 62 - bump(t, door, 0.4) * 40} s={0.86 * popIn(t, door + 0.1)} />
                <Girl t={t} id="offer" x={1230} y={990 - bump(t, door, 0.4) * 40} gh={640} mood={t < door + 0.55 ? 'shock' : 'happy'} lx={-0.8} ly={0.3} />
              </g>
            )}
          </Behind>
          <ellipse cx={PX} cy={1012} rx={210 * pr(t, out, out + 1.2)} ry={20} fill="#8fe2fa" opacity=".6" />
          {open > 0.05 && (
            <Glow x={PX} y={850} r={520} c="#ffffff" o={cl(open) * 0.9} />
          )}
          <Pot t={t} x={PX} y={1010} s={1.05} feel={t > wd(7, 'leak') - 0.1 ? 'guilty' : 'whistle'} lx={0.8} wet={1} door={open} />
          {open > 0.2 && [0, 1, 2, 3, 4, 5].map((i) => <Flake key={i} x={PX - 60 + i * 44 + sn(t, 1.4, i * 0.2) * 20} y={900 - ((t - door) * 120 + i * 60) % 330} r={18 + (i % 3) * 7} a={t * 50 + i * 20} o={0.9} />)}
          {t < door ? <Magnifier x={mx} y={my} a={-44 + sn(t, 2.4) * 4} s={1} /> : null}
        </Set>
        <Pop t={t} a={wd(7, 'leak') - 0.05} b={door - 0.1} x={430} y={170} s={120} c={CORAL} edge={WHITE}>
          a leak?
        </Pop>
        <Pop t={t} a={door + 0.12} x={430} y={170} s={130} c={BLUE} edge={WHITE}>
          a fridge!
        </Pop>
      </Iris>
      <Motes t={t} n={16} c="#fff6cf" o={0.8} />
    </g>
  );
};

const PUFF = [[600, 560, 170], [800, 440, 190], [1050, 400, 210], [1290, 500, 180], [960, 580, 200]];
/* 8  And our puddle? High in the sky ... grew heavy, and fell. */
const S8: React.FC<T> = ({t}) => {
  const high = wd(8, 'High') - 0.05,
    cooled = wd(8, 'cooled'),
    tiny = wd(8, 'tiny'),
    con = wd(8, 'Condensation'),
    cloud = wd(8, 'cloud') - 0.1,
    join = wd(8, 'joined') - 0.15,
    heavy = wd(8, 'heavy') - 0.1,
    fell = wd(8, 'fell');
  const v1 = shot(t, [[L(8) - 0.4, 1360, 800, 1.45], [wd(8, 'puddle'), 1360, 760, 1.4], [high + 0.3, 1400, 340, 1.5]]),
    v2 = shot(t, [[high, 960, 760, 1.35], [cooled + 0.2, 960, 320, 1.35]]),
    v3 = knock(shot(t, [[cooled - 0.3, 960, 640, 1.4], [tiny + 0.6, 960, 560, 1.44], [con, 960, 560, 1.3], [cloud, 960, 500, 1.04], [join - 0.15, 960, 520, 1.1], [join + 0.4, 960, 640, 1.42], [heavy, 960, 660, 1.36], [fell, 960, 620, 1.16], [LE(8) + 0.5, 960, 640, 1.12]]), t, fell, 14);
  const s1 = (t - high) / 0.8,
    s2 = (t - (cooled - 0.45)) / 0.8,
    where = s2 >= 0.5 ? 2 : s1 >= 0.5 ? 1 : 0;
  const N = 14,
    grid = [...Array(N)].map((_, i) => ({x: 420 + (i % 7) * 180 + (i > 6 ? 90 : 0) + sn(i, 2.7) * 34, y: (i > 6 ? 690 : 440) + sn(i, 3.3) * 62, pop: tiny - 0.1 + i * 0.085}));
  const big = [560, 960, 1340],
    jq = (k: number) => pr(t, join + k * 0.12, join + 0.55 + k * 0.12, ei),
    fat = pr(t, heavy - 0.3, heavy + 0.5, back),
    sag = pr(t, heavy, fell - 0.1, eio),
    drop = Math.max(0, t - fell - 0.05);
  return (
    <g>
      <Paint />
      {where === 0 && (
        <Set id="patio" v={v1}>
          <GShade x={1130} y={1032} w={130} />
          <Girl t={t} id="point" x={1130} y={1034} gh={620} mood="happy2" lx={0.8} ly={-0.7} a={sn(t, 2.4) * 1.4 - bump(t, wd(8, 'puddle'), 0.4) * 5} />
          <GShade x={DIP[0]} y={1032} w={120} o={0.3} />
          <Boat t={t} x={DIP[0]} y={1012} s={0.9} a={10} feel={t > wd(8, 'puddle') ? 'shock' : 'guilty'} lx={0.1} ly={-0.9} />
          {[...Array(9)].map((_, i) => {
            const q = t - L(8) + 0.5 - i * 0.16;
            return q < 0 ? null : <Dew key={i} t={t} x={1330 + ((i * 211) % 420) + sn(t, 2, i * 0.2) * 26} y={980 - q * (330 + (i % 3) * 50)} r={34 + (i % 3) * 8} ghost={1} seed={i * 3 + 4} kit={i === 5 ? CLUMSY : [2, 5, 3, 0, 4, 6, 7][i % 7]} feel="joy" hl={[-52, -34]} hr={[52, -34]} o={cl(q * 4)} />;
          })}
        </Set>
      )}
      {where === 1 && (
        <Set id="airworld" v={v2}>
          {[...Array(15)].map((_, i) => (
            <Dew key={i} t={t} x={200 + ((i * 331) % 1540) + sn(t, 3, i * 0.2) * 30} y={1000 - ((t - high) * (430 + (i % 4) * 60) - 380 + i * 88)} r={40 + (i % 4) * 9} ghost={1} seed={i * 3 + 4} kit={i === 7 ? CLUMSY : [2, 5, 3, 0, 4, 6, 7][i % 7]} feel="joy" hl={[-52, -34]} hr={[52, -34]} a={sn(t, 2, i * 0.3) * 10} />
          ))}
          <Streaky t={t} />
        </Set>
      )}
      {where === 2 && (
        <Set id="cloudtop" v={v3}>
          {[...Array(20)].map((_, i) => (
            <Dust key={i} x={180 + ((i * 397) % 1560) + sn(t, 5, i * 0.13) * 40} y={260 + ((i * 173) % 560) + sn(t, 4, i * 0.21) * 24} r={9 + (i % 3) * 4} a={t * 30 + i * 40} />
          ))}
          {/* thousands of tiny drops make the cloud */}
          {t > cloud - 0.15 && (
            <g opacity={1 - 0.75 * pr(t, join, join + 0.5)}>
              {PUFF.map((c, i) => (
                <circle key={i} cx={c[0]} cy={c[1]} r={c[2] * popIn(t, cloud - 0.15 + i * 0.05, 0.4)} fill="url(#wCloud)" opacity=".9" />
              ))}
              {[...Array(165)].map((_, i) => {
                const c = PUFF[i % 5],
                  n = Math.floor(i / 5),
                  g = n * 2.39996,
                  q = Math.sqrt((n + 0.5) / 33) * 0.92,
                  k = popIn(t, cloud - 0.15 + rnd(i * 5) * 0.55, 0.25);
                return (
                  <g key={i} transform={`translate(${c[0] + Math.cos(g) * c[2] * q + sn(t, 3, rnd(i)) * 8} ${c[1] + Math.sin(g) * c[2] * q + sn(t, 2.4, rnd(i * 2)) * 8}) scale(${k * (1 + rnd(i) * 0.8)})`}>
                    <path d="M0 -13C2 -7 9 -3 9 4A9 9 0 0 1 -9 4C-9 -3 -2 -7 0 -13Z" fill="url(#wDew0)" stroke="#1f6ea6" strokeWidth={2} />
                    <circle cx={-3} cy={1} r={2.4} fill="#fff" />
                  </g>
                );
              })}
            </g>
          )}
          {t < join + 0.7 &&
            grid.map((p, i) => {
              const g = 1 - pr(t, p.pop, p.pop + 0.12, lin),
                k = i % 3,
                q = t > join - 0.1 ? jq(k) : 0,
                shrink = mix(1, 0.62, pr(t, cloud - 0.2, cloud + 0.3)),
                x = mix(p.x, big[k], q),
                y = mix(p.y + sn(t, 2.2, i * 0.17) * 14, 720, q);
              return (
                <g key={i} opacity={1 - cl((q - 0.92) * 14)}>
                  <Dew t={t} x={x} y={y} r={(g > 0.5 ? 52 : 40) * shrink} ghost={g} seed={i * 3 + 4} kit={[5, 2, 3, 6, CLUMSY, 4, 0][i % 7] === CLUMSY && i > 6 ? 7 : [5, 2, 3, 6, CLUMSY, 4, 0][i % 7]} feel={g > 0.5 ? 'cold' : q > 0.1 ? 'joy' : t < p.pop + 0.6 ? 'shock' : 'calm'} hr={g < 0.5 ? [44, 6] : [-18, 26]} hl={g < 0.5 ? undefined : [18, 30]} />
                  {g < 0.5 && q < 0.3 && <Dust x={x + 40 * shrink} y={y + 6} r={13 * shrink} a={20} />}
                  <Rings t={t} a={p.pop} x={p.x} y={p.y} r={90} f={1} n={1} />
                  <Twinkle t={t} a={p.pop} x={p.x + 30} y={p.y - 40} r={36} />
                </g>
              );
            })}
          {/* the floor of cloud that has to carry them */}
          {t > join - 0.2 && (
            <g>
              {big.map((x, k) => {
                const s = popIn(t, join + 0.5 + k * 0.12, 0.4);
                if (s <= 0) return null;
                const me = k === 1,
                  r = (me ? 104 : 82) * s * (1 + 0.42 * fat),
                  d = me ? Math.max(0, drop - 0.22) : drop,
                  fall = d < 0.2 ? -Math.sin((d / 0.2) * Math.PI) * 50 : 2600 * (d - 0.2) ** 1.8;
                return <Dew key={k} t={t} x={x} y={828 + sag * (me ? 70 : 46) + fall} r={r} stand sq={1 - 0.09 * fat} kit={[3, CLUMSY, 5][k]} seed={[2, 8, 5][k]} feel={drop > 0 ? (me ? 'joy' : 'shock') : t > heavy ? 'strain' : 'joy'} lx={me ? sn(t, 1) : k ? -0.7 : 0.7} umb={popIn(t, fell - 0.12 + k * 0.05, 0.3) * 0.95} hl={me && t > heavy ? [-62, -40 + sn(t, 0.32) * 16] : drop > 0 ? [-54, -36] : undefined} hr={drop > 0 || t > fell - 0.1 ? [52, -24] : undefined} />;
              })}
              <g transform={`translate(0 ${(1 - pr(t, join - 0.2, join + 0.3, eo)) * 420})`}>
                {[...Array(15)].map((_, i) => {
                  const x = 60 + i * 130,
                    dip = Math.exp(-(((x - 960) / 430) ** 2)) * sag * 96,
                    gap = drop > 0.05 ? Math.sign(x - 960) * 60 * Math.exp(-(((x - 960) / 500) ** 2)) * cl(drop * 3) : 0;
                  return <circle key={i} cx={x + gap} cy={960 + dip + (i % 2) * 20 + sn(t, 2.6, i * 0.2) * 5} r={122 + (i % 3) * 14} fill="url(#wCloud)" />;
                })}
                <rect x={-100} y={1070 + sag * 60} width={2120} height={400} fill="#dcebf8" />
              </g>
            </g>
          )}
        </Set>
      )}
      <CloudSweep p={s1} />
      <CloudSweep p={s2} />
      <CloudSweep p={(t - L(9) + 0.4) / 0.9 + 0.38} dir={-1} />
      <Pop t={t} a={con} b={cloud - 0.05} x={960} y={150} s={120} c={CORAL} edge={WHITE}>
        condensation, again
      </Pop>
      <Pop t={t} a={cloud + 0.1} b={join - 0.05} x={960} y={940} s={150} c={BLUE} edge={WHITE}>
        a cloud
      </Pop>
      <Pop t={t} a={heavy} b={fell - 0.05} x={960} y={120} s={120} c={BLUE} edge={WHITE}>
        heavy...
      </Pop>
    </g>
  );
};
/** lines of air rushing down past us as we rise */
const Streaky: React.FC<{t: number}> = ({t}) => (
  <g stroke="#ffffff" strokeWidth={8} strokeLinecap="round">
    {[...Array(14)].map((_, i) => {
      const q = (t * 1.4 + rnd(i * 3)) % 1;
      return <path key={i} d={`M${120 + ((i * 137) % 1700)} ${-200 + q * 1500}v${130 + rnd(i) * 120}`} opacity={0.6 * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

/* 9  So here is a puddle, with a paper boat in it ... It just went out for some air. */
const S9: React.FC<T> = ({t}) => {
  const a = L(9) - 0.4,
    land = wd(9, 'puddle') - 0.15,
    full = wd(9, 'boat') + 0.1,
    never = wd(9, 'It') - 0.15,
    out = wd(9, 'went'),
    air = wd(9, 'air'),
    card = LE(9) + 1.35;
  const v = knock(shot(t, [[a, 1420, 260, 1.5], [land - 0.1, 1420, 640, 1.36], [full + 0.2, 1330, 700, 1.24], [never, 1330, 720, 1.26], [never + 0.8, 1400, 790, 1.5], [out, 1400, 790, 1.52], [air + 0.3, 1330, 700, 1.24], [card + 0.6, 1330, 680, 1.16]]), t, land + 0.05, 10);
  const k = pr(t, land, full, eo),
    rainy = 1 - pr(t, full - 0.3, full + 0.3),
    by = mix(1012, 968, k) + sn(t, 1.9) * 5 * k,
    fell = (t0: number, y: number) => mix(-260, y, cl((t - a) / (t0 - a)) ** 1.3);
  const tip = pr(t, out - 0.1, card + 1.4, lin),
    p = pr(t, card, card + 0.55, ei);
  const drops: [number, number, number, number][] = [[1360, land - 0.1, 2, 3], [1590, land + 0.05, 5, 5], [1470, land + 0.3, 8, CLUMSY], [1290, land + 0.45, 3, 2], [1700, land + 0.35, 7, 4]];
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Set id="patio" v={v}>
          <Sky>
            <Sun t={t} x={1500} y={mix(430, 150, pr(t, full - 0.5, full + 0.4, back))} r={78} mood="laugh" hot={0.4} />
            <Clouds t={t} y={130} n={4} c="#ffffff" o={0.9} v={24} s={0.8} />
          </Sky>
          <Butterfly t={t} x={1150} y={560} seed={1} />
          {rainy > 0 && (
            <g opacity={rainy}>
              {[...Array(46)].map((_, i) => {
                const y = ((rnd(i * 3) * 1300 + t * (1150 + 300 * rnd(i))) % 1300) - 180;
                return <path key={i} d={`M${560 + rnd(i * 7) * 1420} ${y}l-6 44`} stroke={i % 3 ? '#4fb4ea' : '#ffffff'} strokeWidth={7} strokeLinecap="round" opacity=".8" />;
              })}
            </g>
          )}
          {t < never ? (
            <g>
              <GShade x={1090} y={1036} w={120} />
              <Girl t={t} id="cheer" x={1080} y={1026 - Math.abs(Math.sin(((t - a) / 0.7) * Math.PI)) * 74} gh={620} mood="laugh" a={sn(t, 1.4) * 4} />
            </g>
          ) : (
            <g>
              <GShade x={1090} y={1042} w={150} />
              <Girl t={t} id="crouch" x={1080} y={1045 - bump(t, never, 0.3) * 20} gh={620} mood={t > out && t < air + 0.6 ? 'happy2' : 'happy'} lx={t > out ? kf(t, [[out, 0.8], [air + 1, 1]]) : 0.8} ly={t > out ? kf(t, [[out, 0.7], [air + 0.8, -0.8]]) : 0.7} a={sn(t, 2.6) * 1.2} />
            </g>
          )}
          <Puddle t={t} x={DIP[0]} y={DIP[1] + 4} w={315} k={Math.sqrt(k)} seed={7} fx={-130} face={k > 0.9 ? (t > never + 0.2 && t < out - 0.2 ? 'joy' : t > out ? 'whistle' : 'calm') : null} lx={0.7} shades={pr(t, never, never + 0.35, back) * (1 - pr(t, out - 0.3, out))} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <Rings key={i} t={t} a={land + i * 0.17} x={DIP[0] + [0, -120, 130, -40, 170, 60, -170][i]} y={DIP[1] + [0, 14, -8, -20, 16, 24, -4][i]} r={110} f={0.2} n={2} />
          ))}
          {k < 0.05 && <GShade x={DIP[0]} y={1032} w={120} o={0.3} />}
          <Anchor x={1735} y={1010} bx={DIP[0] + 110 + 80 * k} by={by - 40} s={0.95} a={12} />
          <g>
            <Boat t={t} x={DIP[0] + 80 * k} y={by} s={0.9} a={mix(10, 0, k) + sn(t, 2.3) * 5 * k} feel={t < land ? 'guilty' : t < full ? 'shock' : t < out ? 'joy' : t < air + 0.9 ? 'shock' : 'sly'} lx={t > out ? kf(t, [[out, -0.2], [air + 0.6, 0.9]]) : -0.4} ly={t < land ? -0.9 : t > air ? -0.6 : 0} wet={k} />
          </g>
          {drops.map(([x, t0, seed, kit], i) =>
            t < t0 ? (
              <Dew key={i} t={t} x={x + sn(t, 1.6, i * 0.3) * 26} y={fell(t0, x === 1290 ? 1010 : 960)} r={62} kit={kit} seed={seed} feel={i % 2 ? 'joy' : 'shock'} umb={1} hr={[50, -24]} hl={[-54, -36]} a={sn(t, 1.2, i * 0.2) * 9} ly={0.7} />
            ) : (
              <Splash key={i} t={t} a={t0} x={x} y={980} n={15} v={640} r={9} seed={i * 5} />
            ),
          )}
          {/* and one of them is off again */}
          {t > out - 0.1 && (
            <Dew t={t} x={mix(1735, 1880, tip)} y={mix(990, 950, cl(tip * 3)) - Math.max(0, tip - 0.3) * 760} r={60 * popIn(t, out - 0.1)} stand={tip < 2} go={tip < 0.34 ? 0.8 : 0} pace={1.6} ghost={pr(t, out + 0.05, out + 0.4)} kit={CLUMSY} seed={2} feel={tip < 0.3 ? 'shh' : 'joy'} lx={tip < 0.3 ? -0.8 : 0.4} bag={1} hl={tip < 0.3 ? [-10, 24] : [-54, -36 + sn(t, 0.5) * 14]} />
          )}
          {t > full && t < never + 1 && <Sparks t={t} n={10} x={1220} y={900} w={520} h={130} c="#ffffff" r={22} />}
        </Set>
      )}
      <Leaves t={t} x={-10} y={1130} s={0.9} a={24} />
      <Leaves t={t} x={1950} y={1150} s={0.8} a={-28} c="#8ccf7a" />
      <CloudSweep p={(t - a) / 0.9 + 0.38} dir={-1} />
      <Motes t={t} n={18} c="#fff6cf" o={0.8} />
      <Iris id="i9" p={p} x={1180} y={860}>
        <Place id="patio_blur" v={shot(t, [[card, 1100, 600, 1.2], [119, 1000, 560, 1.06]])} d={1} />
        <Motes t={t} n={26} c="#ffffff" o={0.9} />
        <Recap t={t} a={card + 0.3} rows={['Evaporation: liquid water turns into vapour', 'It happens at any temperature, no boiling', 'Heat, sun and wind make it faster', 'Leaving water takes heat: the rest gets cooler', 'Condensation: cold turns vapour into liquid']} />
        <Boat t={t} x={mix(-200, 1560, pr(t, card + 1.2, card + 4.2, eo))} y={966 + sn(t, 1.9) * 6} s={0.62} a={sn(t, 2.3) * 5} feel={t > card + 4.4 ? 'joy' : 'calm'} lx={0.8} />
        <Dew t={t} x={mix(2080, 1762, pr(t, card + 3.4, card + 4.4, back))} y={640 + sn(t, 2.4) * 20} r={74} ghost={1} kit={CLUMSY} seed={2} feel="joy" hl={[-62, -36 + sn(t, 0.6) * 16]} bag={1} />
      </Iris>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#a9d86e', 960, 760]},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#bfe6fb', 640, 400]},
  {C: S4, from: ['#ffe45c', 960, 540]},
  {C: S5, from: ['#ffffff', 1200, 560]},
  {C: S6, from: ['#8fe2fa', 560, 800]},
  {C: S7, from: ['#ffd2a4', 960, 560]},
  {C: S8, from: ['#bfe6fb', 960, 540]},
  {C: S9, k: 'cut'},
];
