// "How Did One Finger Beat a Strongman?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, GOLD, Glow, L, LE, Layer, Place, Poof, Pop, Rays, Recap, Roll, Spark, Sparks, Streaks, Txt, back, cl, ei, eio, eo, fly, kf, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Actor, BLUE, Bell, BigHand, Bike, Book, Brass, CREAM, Card, Corner, Dist, Dizzy, Front, GM, GY, Garden, GlassFront, HTIP, HangLamp, Her, Him, INKY, Iron, LOBBY, Leaf, Lobby, Nut, PIN, PM, PORCH, Paint, Parquet, Pigeon, Plan, Push, Into, SHIP, SUN, Scoop, Shots, Sofa, Spanner, Spider, Spinner, TIP, TIP_A, TL, Tile, TopChair, TopDoor, TopGirl, TopMan, Trolley, Turn, Urn, WINE, Watch, World, cam, lin, onLeaf, pj, popIn, safe, scaleAt, seat, shake, spot, spun, swing} from './cast';

type T = {t: number};
const during = (t: number, a: number, b: number, e = 0.25) => pr(t, a, a + e) * (1 - pr(t, b - e, b));

/* 0  This man can lift a motorbike. This girl is holding an ice cream. In ten seconds ... How? */
const HX = 690,
  FY = 1010,
  FM = 300;
const [PX, PY] = spot('liftup', HX, FY, FM, 425, 45);
const Lifter: React.FC<{t: number; beep?: number; look?: number; mood?: any}> = ({t, beep = 0, look = 0.2, mood = 'strain'}) => {
  const w = sn(t, 1.7) * 1.1;
  return (
    <g>
      <ellipse cx={HX + 40} cy={FY + 8} rx={390} ry={26} fill="#4a3a2a" opacity=".26" />
      <Actor t={t} id="liftup" x={HX} y={FY} m={FM} mood={mood} mu={-0.1 + 0.4 * beep} lx={0} />
      <Bike t={t} x={PX} y={PY + 0.2 * FM + 3} S={FM} a={w} look={look} mood={look > 0.6 ? 'shock' : 'happy'} beep={beep} spin={t * 40} />
    </g>
  );
};
const S0: React.FC<T> = ({t}) => {
  const bike = wd(0, 'motorbike'),
    girl = wd(0, 'girl') - 0.25,
    ten = wd(0, 'ten'),
    one = wd(0, 'one') - 0.12,
    how = wd(0, 'How'),
    f = Math.min(t, how);
  const v = shake(cam(t, [[0, 640, 640, 1.95], [wd(0, 'lift') - 0.35, 680, 560, 1.75], [bike + 0.1, 700, 330, 1.55], [girl - 0.05, 730, 320, 1.6], [girl + 0.55, 1190, 800, 1.75], [wd(0, 'ice'), 1230, 790, 2.1], [ten - 0.3, 1215, 780, 2.05], [ten + 0.5, 970, 540, 1.03], [one, 1000, 560, 1.1]]), t, bike + 0.1, 12);
  const beep = Math.max(0, 1 - Math.abs(t - bike - 0.35) / 0.25);
  const wide = () => (
    <g>
      <World id="forecourt" v={v}>
        <Lifter t={f} beep={beep} look={kf(t, [[girl, 0.15], [girl + 0.8, 1]])} mood={t < 2.6 ? 'strain' : 'smug'} />
        <Actor t={f} id="cone" x={1190} y={1024} m={FM} mood={t > wd(0, 'beat') ? 'kind' : 'calm'} lx={t > ten ? -0.5 : 0} ly={t > girl && t < ten ? -0.1 : 0} sh={1} />
        {t > wd(0, 'ice') && t < ten && <Sparks t={t} n={6} x={1235} y={690} w={90} h={90} r={13} />}
      </World>
      {beep > 0 && (
        <Pop t={t} a={bike + 0.12} b={girl} x={1400} y={250} s={90} c="#fff3b0" r={8}>
          beep!
        </Pop>
      )}
      {t > ten - 0.35 && <Watch t={t} x={1610} y={mix(-260, 300, pr(t, ten - 0.35, ten + 0.15, back))} s={1.55} sec={0} />}
      <Pop t={t} a={ten} b={one} x={1610} y={570} s={74} c={GOLD}>
        10 seconds
      </Pop>
    </g>
  );
  const z = fly(t, [[one, 1040, 560, 1.7], [how, 960, 540, 1.95], [how + 1.5, 960, 540, 2.1]], t > how ? 0.2 : 1);
  const close = () => (
    <g>
      <Place id="forecourt" v={z} d={1} />
      <Rays x={520} y={500} c="#fff6cf" o={0.55} a={f * 9} n={16} />
      <Glow x={470} y={505} r={420} c="#fff3c0" o={0.8} />
      <Actor t={f} id="poke" at={TIP} x={mix(700, 470, pr(t, one, one + 0.5, back))} y={500} m={1500} mood="calm" />
      {t > one + 0.45 && <Sparks t={f} n={8} x={360} y={400} w={170} h={190} r={30} />}
      <Pop t={t} a={wd(0, 'finger') - 0.1} b={how - 0.05} x={520} y={850} s={120} c={GOLD}>
        1 finger
      </Pop>
      <Pop t={t} a={how} x={520} y={250} s={230} c="#fff">
        How?
      </Pop>
    </g>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="0" s={[[0, wide], [one, close, 'iris', 1290, 640]]} />
    </g>
  );
};

/* 1  The place is a grand hotel. The door is oak, three metres high ... That is his mistake. */
const S1: React.FC<T> = ({t}) => {
  const hotel = wd(1, 'hotel'),
    door = wd(1, 'door') - 0.35,
    hi = wd(1, 'metres'),
    both = wd(1, 'both'),
    opp = wd(1, 'opposite') - 0.35,
    ch = wd(1, 'choose') - 0.5,
    oops = wd(1, 'mistake');
  const street = () => {
    const v = cam(t, [[L(1) - 0.5, 960, 560, 1.03], [wd(1, 'grand'), 965, 700, 1.7], [hotel + 0.15, 967, 800, 5]]);
    return (
      <World id="forecourt" v={v}>
        <Lifter t={9.7} look={1} mood="smug" />
        <Actor t={9.7} id="cone" x={1190} y={1024} m={FM} lx={-0.5} sh={1} />
      </World>
    );
  };
  const enter = () => {
    const a = hotel + 0.1,
      p = pr(t, a, door + 0.05, ei),
      open = 88 * pr(t, a + 0.25, door - 0.05);
    return (
      <g>
        <Place id="lobby_blur" v={{cx: 960, cy: 560, z: 1.02 + 0.2 * p}} d={1} />
        <g transform={`translate(960 640) scale(${1 + p * 2.6}) translate(-960 -640)`}>
          <GlassFront x={960} y={1010} S={360} open={open} mirror />
        </g>
      </g>
    );
  };
  const phi = kf(t, [[both - 0.3, 0], [both + 0.45, 58], [both + 1.2, -50], [both + 1.8, 0]]);
  const roll = pr(t, both - 0.1, both + 1.5, lin);
  const [tx, ty] = pj(LOBBY, mix(-4.4, 3.6, roll), 0, 1.15);
  const him: P = [745, 1012];
  const main = () => {
    const v = shake(cam(t, [[door, 1060, 860, 1.7], [wd(1, 'oak'), 1080, 640, 1.5], [hi, 1020, 330, 1.4], [hi + 0.9, 980, 540, 1.04], [opp, 960, 540, 1.04], [ch - 0.2, 980, 560, 1.1]]), t, wd(1, 'oak') + 0.1, 10);
    const top = pj(LOBBY, 0, 3, 0.84),
      bot = pj(LOBBY, 0, 0, 0.84);
    return (
      <Lobby
        t={t}
        v={v}
        phi={phi}
        him={t > hi && t < both ? <Actor t={t} id="proud" x={mix(420, him[0], pr(t, hi + 0.2, hi + 0.8, back))} y={him[1]} m={283} mood="think" ly={-0.8} sh={1} o={pr(t, hi + 0.1, hi + 0.3)} /> : t > opp ? <Actor t={t} id="proud" x={him[0]} y={him[1] - 900 * (1 - pr(t, opp, opp + 0.4, ei))} m={283} mood="smug" sh={pr(t, opp + 0.2, opp + 0.4)} /> : null}
        her={t > opp + 0.35 ? <Actor t={t} id="cone" x={1440} y={1040 - 900 * (1 - pr(t, opp + 0.35, opp + 0.7, ei))} m={326} mood="calm" lx={-0.6} sh={pr(t, opp + 0.5, opp + 0.7)} /> : null}
      >
        {t < both && <Dist a={[bot[0] + 42, bot[1]]} b={[top[0] + 42, top[1]]} p={pr(t, wd(1, 'three') - 0.1, hi + 0.35)} />}
        {roll > 0 && roll < 1 && <Trolley t={t} x={tx} y={ty} S={250} />}
        <Poof t={t} a={opp + 0.38} x={him[0]} y={him[1]} r={120} c="#fff3da" />
        <Poof t={t} a={opp + 0.68} x={1440} y={1040} r={70} c="#fff3da" />
      </Lobby>
    );
  };
  const near = () => {
    const v = cam(t, [[ch, 900, 480, 1.7], [wd(1, 'spot'), 930, 520, 2.0], [oops - 0.2, 985, 470, 2.5], [oops + 1.4, 1000, 470, 2.8]]),
      tap = t > ch + 0.4 && t < wd(1, 'That') ? Math.max(0, Math.sin((t - ch) * 13)) : 0,
      [hx, hy] = pj(LOBBY, 0, 1.5, 0);
    return (
      <Lobby t={t} v={v} phi={0} him={<Actor t={t} id="finger" at={HTIP} x={onLeaf(LOBBY, 0, 0.12, 1.51)[0] - 16 * (1 - tap)} y={onLeaf(LOBBY, 0, 0.12, 1.51)[1]} m={288} mood={t > wd(1, 'That') ? 'smug' : 'think'} mu={0.3} sh={1} />}>
        {tap > 0.6 && [0, 1, 2].map((i) => <path key={i} d={`M${onLeaf(LOBBY, 0, 0.12, 1.51)[0] + 10 + i * 9} ${onLeaf(LOBBY, 0, 0.12, 1.51)[1] - 12 - i * 5}q${8 + i * 3} ${12 + i * 5} 0 ${24 + i * 10}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />)}
        {t > oops - 0.15 && (
          <g>
            <Glow x={hx} y={hy} r={110 * during(t, oops - 0.15, oops + 1.2)} c="#fff6c8" o={0.9} />
            <Spark x={hx + 6} y={hy - 14} r={40 * during(t, oops - 0.1, oops + 0.9, 0.3)} c="#fff" />
          </g>
        )}
      </Lobby>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="1" s={[[0, street], [hotel + 0.1, enter, 'dis'], [door, main, 'dis'], [ch, near, 'slide']]} />
      <Card t={t} a={hi} b={both - 0.1} x={1560} y={360} s={70}>
        3 metres
      </Card>
      <Bell t={t} a={opp + 0.95} b={ch + 0.2} n={1} x={1090} y={250} s={0.95} />
    </g>
  );
};

/* 2  He puts both hands close to the hinges ... And the door swings slowly, politely, into him. */
const PUSH = wd(2, 'push');
const Forces: React.FC<{phi: number; o: number; k?: number}> = ({phi, o, k = 1}) => {
  // one scale for both: 300 newtons is 450 pixels, 20 newtons is 30
  const a = onLeaf(LOBBY, phi, 0.05, 2.08, 0.03),
    b = onLeaf(LOBBY, phi, 0.8, 1.22, -0.03);
  return (
    <g opacity={o}>
      <Push x={a[0] - 450 * k - 6} y={a[1]} l={450 * k} w={40} />
      <Push x={b[0] + 36} y={b[1]} l={30 * k} a={180} c={SUN} w={26} />
    </g>
  );
};
const S2: React.FC<T> = ({t}) => {
  const she = wd(2, 'She') - 0.3,
    sw = PUSH - 0.35,
    into = wd(2, 'into');
  const phi = swing(t - PUSH - 0.1),
    top = wd(2, 'politely') - 0.1;
  const a = () => (
    <Lobby t={t} v={cam(t, [[L(2) - 0.4, 780, 640, 1.35], [wd(2, 'hands'), 930, 600, 2.1], [wd(2, 'hinges'), 960, 590, 2.7], [she, 940, 590, 2.55]])} him={t > wd(2, 'hands') - 0.12 ? <Him t={t} mood="smug" mu={0.6} j={0.3} /> : <Actor t={t} id="proud" x={mix(600, 720, pr(t, L(2) - 0.4, wd(2, 'hands') - 0.1))} y={1005 - Math.abs(sn(t, 0.6)) * 10} m={283} mood="smug" sh={1} />} her={<Her t={t} dx={150} />}>
      <Sparks t={t} n={t > wd(2, 'strong') - 0.1 ? 7 : 0} x={880} y={480} w={160} h={150} r={18} />
      <Poof t={t} a={wd(2, 'hands')} x={1000} y={610} r={46} n={8} c="#fff3da" />
    </Lobby>
  );
  const b = () => {
    const tip = onLeaf(LOBBY, 0, 0.8, 1.083, -0.03);
    return (
      <Lobby t={t} v={cam(t, [[she, 1330, 690, 1.9], [wd(2, 'finger') + 0.1, 1270, 655, 2.7], [wd(2, 'edge') + 0.6, 1250, 655, 2.9]])} him={<Him t={t} mood="smug" j={0.3} />} her={<Her t={t} dx={90 * (1 - pr(t, wd(2, 'one'), wd(2, 'finger') + 0.1, eo))} mood="kind" />}>
        {t > wd(2, 'finger') + 0.08 && <Spark x={tip[0]} y={tip[1]} r={34 * during(t, wd(2, 'finger') + 0.08, wd(2, 'finger') + 0.9)} c="#fff" />}
      </Lobby>
    );
  };
  const c = () => (
    <Lobby t={t} phi={phi} v={shake(cam(t, [[sw, 1010, 560, 1.03], [PUSH + 0.7, 1000, 560, 1.12], [into - 0.4, 960, 580, 1.3], [LE(2) + 0.8, 930, 600, 1.75]]), t, PUSH, 9)} him={<Him t={t} phi={phi} mood={phi > 7 ? 'shock' : 'strain'} mu={phi > 7 ? 0.9 : -0.2} />} her={<Her t={t} phi={phi} mood={phi > 7 ? 'kind' : 'calm'} />}>
      <Forces phi={phi} o={during(t, PUSH, into + 0.3)} k={pr(t, PUSH, PUSH + 0.25, back)} />
    </Lobby>
  );
  const d = () => (
    <Plan t={t} v={cam(t, [[top, 960, 600, 1.25], [into, 850, 590, 1.55], [LE(2) + 0.8, 800, 570, 1.8]])} phi={phi}>
      <Turn x={960} y={545} r={330} a0={90} a1={90 + phi - 3} p={pr(t, top + 0.3, top + 0.7)} c={SUN} w={20} />
      <g transform={`translate(${PIN[0]} ${PIN[1]}) rotate(${phi})`}>{phi > 26 && [0, 1, 2].map((i) => <path key={i} d={`M${-24 - i * 13} ${64 + i * 26}l-26 -7`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.9} />)}</g>
    </Plan>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="2" s={[[0, a], [she, b, 'slide'], [sw, c, 'dis'], [top, d, 'up']]} />
      {t > sw && <Watch t={t} x={1690} y={mix(-220, 210, pr(t, sw, sw + 0.4, back))} s={1.15} sec={cl(t - PUSH, 0, 9.9)} />}
      <Pop t={t} a={PUSH - 0.08} b={PUSH + 0.75} x={960} y={150} s={150} c="#fff">
        Push!
      </Pop>
      <Card t={t} a={wd(2, 'swings') + 0.2} b={LE(2) + 0.9} x={330} y={975} s={40}>
        FRICTION LEFT OUT
      </Card>
    </g>
  );
};

/* 3  He would like to see that again. So would you. Fifteen times bigger. So how did the small push win? */
const S3: React.FC<T> = ({t}) => {
  const ag = wd(3, 'again') - 0.15,
    you = wd(3, 'you'),
    up = wd(3, 'His') - 0.25,
    f = wd(3, 'fifteen') - 0.1,
    h = wd(3, 'hers') - 0.1,
    how = wd(3, 'how');
  const phi = swing(Math.min(t, ag) - PUSH - 0.1) * (1 - pr(t, ag, ag + 0.95));
  const a = () => (
    <Lobby t={t} phi={phi} v={cam(t, [[L(3) - 0.4, 930, 600, 1.75], [ag, 940, 590, 1.5], [ag + 0.9, 960, 560, 1.1], [you, 940, 560, 1.2]])} him={<Him t={t} phi={phi} mood="shock" mu={0.9} j={0.2} />} her={<Her t={t} phi={phi} mood="kind" />} />
  );
  const look = () => (
    <g>
      <Place id="lobby_blur" v={fly(t, [[you - 0.2, 700, 560, 1.35], [up + 0.5, 760, 550, 1.5]])} d={1} />
      <Actor t={t} id="proud" x={870} y={1640} m={860} mood={t > you + 0.25 ? 'smug' : 'calm'} lx={0} mu={0.2 + 0.7 * Math.abs(sn(t, 0.5)) * during(t, you + 0.1, you + 0.6)} />
    </g>
  );
  const b = () => {
    const v = cam(t, [[up, 960, 545, 1.05], [f, 1010, 560, 1.6], [f + 0.7, 1060, 600, 2.05], [h, 960, 760, 2.1], [how, 960, 770, 2.3], [how + 1.6, 968, 556, 6.5]]);
    return (
      <Plan t={t} v={v}>
        {[...Array(15)].map((_, i) => (
          <Tile key={i} x={968 + i * TL * 1.6} y={547} w={TL * 1.6} h={TL * 1.6} who="his" o={popIn(t, f + i * 0.045, 0.25)} />
        ))}
        {t > h && <Glow x={948 - TL * 0.8} y={817} r={120 * popIn(t, h)} c="#fff7c4" o={0.95} />}
        <Tile x={952 - TL * 1.6} y={817 - TL * 0.8} w={TL * 1.6} h={TL * 1.6} who="hers" o={popIn(t, h, 0.4)} />
      </Plan>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="3" s={[[0, a], [you - 0.12, look], [up, b, 'up']]} />
      {t > ag && t < ag + 0.95 && (
        <g>
          <Streaks t={-t} n={16} o={0.4} />
          <g transform={`translate(960 200) scale(${popIn(t, ag)})`}>
            <path d="M-130 0L0 -86V86ZM0 0L130 -86V86Z" fill="#fff" stroke={INKY} strokeWidth={9} strokeLinejoin="round" />
          </g>
        </g>
      )}
      <Pop t={t} a={f + 0.45} b={how - 0.1} x={1430} y={330} s={92} c="#ffb8c6">
        his push: 15
      </Pop>
      <Pop t={t} a={h + 0.05} b={how - 0.1} x={520} y={870} s={92} c={GOLD}>
        hers: 1
      </Pop>
    </g>
  );
};

/* 4  Because a door does not go anywhere. It turns ... The other half is how far from the hinge you push. */
const S4: React.FC<T> = ({t}) => {
  const any = wd(4, 'anywhere'),
    turns = wd(4, 'turns') - 0.1,
    force = wd(4, 'force') - 0.05,
    half = wd(4, 'half'),
    far = wd(4, 'far') - 0.05,
    push = wd(4, 'push');
  const tug = during(t, wd(4, 'door') + 0.1, any + 0.5, 0.3);
  const phi = kf(t, [[turns, 84], [turns + 2.6, 275], [push + 0.15, 275], [push + 1.4, 236]]) - 2.5 * during(t, half + 0.12, half + 0.35, 0.12) + tug * (sn(t, 0.16) * 1.3 + sn(t, 0.9) * 3);
  const v = shake(shake(cam(t, [[L(4) - 0.4, 900, 520, 1.5], [wd(4, 'door'), 780, 540, 1.08], [any, 760, 540, 1.12], [turns + 0.2, 900, 540, 1.04], [force, 1050, 560, 1.08], [far, 1060, 590, 1.1], [push, 1180, 610, 1.2], [LE(4) + 0.6, 1100, 580, 1.1]]), t, any, 14), t, half + 0.12, 10);
  const go = pr(t, push - 0.6, push - 0.05),
    r = mix(1.25, 3.05, pr(t, push - 0.6, push - 0.05)),
    gap = 0.05 + 0.7 * (1 - pr(t, force, force + 0.35, back)) + 0.45 * during(t, half - 0.15, half + 0.1, 0.15) + 0.4 * during(t, push - 0.6, push - 0.05, 0.2),
    [tx, ty] = onLeaf(SHIP, phi, r, 0.95, gap + 2.2),
    pin = pj(SHIP, 0, 0.95, 0),
    end = onLeaf(SHIP, phi, 3.05, 0.95, 0.05);
  const pass = Math.max(0, 1 - Math.abs(t - turns - 1.05) / 0.5) + Math.max(0, 1 - Math.abs(t - any + 0.4) / 0.4);
  return (
    <g>
      <Paint />
      <Brass t={t} v={v} phi={phi} leaf face={{t, mood: t < turns ? (t > any - 0.2 ? 'worry' : 'sly') : 'happy', o: t < turns + 0.7 ? 1 - pr(t, turns + 0.3, turns + 0.7) : 0}} mid={t > turns && t < force ? (
        <g transform="translate(958 935) scale(1 .2)">
          <Turn x={0} y={0} r={470} a0={190} a1={490} p={pr(t, turns + 0.1, turns + 2)} w={40} />
        </g>
      ) : null}>
        {t < turns && [0, 1, 2, 3].map((i) => <Poof key={i} t={t} a={wd(4, 'door') + 0.15 + i * 0.32} x={330 + i * 30} y={930} r={110} c="#fff3da" seed={i} />)}
        <Spider t={t} x={958} y={482} s={1.1} hop={cl(pass)} shock={cl(pass)} />
        {t > far && <Dist a={pin} b={end} p={pr(t, far, far + 0.75, eo)} w={20} />}
        {t > far && <circle cx={pin[0]} cy={pin[1]} r={20 * popIn(t, far)} fill={BLUE} stroke="#fff" strokeWidth={7} />}
        {t > force && (
          <g>
            <Into phi={phi} r={r} gap={gap} s={Math.max(0.01, popIn(t, force, 0.4))} />
          </g>
        )}
        <Pop t={t} a={force + 0.15} b={LE(4) + 0.8} x={tx + mix(260, -330, go)} y={ty + 10} s={72} c="#ffb8c6">
          FORCE
        </Pop>
        <Pop t={t} a={far + 0.1} b={LE(4) + 0.8} x={1290} y={pin[1] - 60} s={72} c="#bfe4ff">
          DISTANCE
        </Pop>
      </Brass>
      <Pop t={t} a={turns} b={force - 0.1} x={960} y={150} s={130} c="#fff">
        It turns.
      </Pop>
    </g>
  );
};

/* 5  Multiply them. Force times distance from the axis. That is torque ... Fifteen newton metres. */
const S5: React.FC<T> = ({t}) => {
  const mu = wd(5, 'Multiply'),
    fo = wd(5, 'Force') - 0.05,
    di = wd(5, 'distance'),
    tq = wd(5, 'torque') - 0.05,
    he = wd(5, 'He') - 0.3,
    th = wd(5, 'three'),
    five = wd(5, 'five'),
    all = wd(5, 'Fifteen');
  const q = 92,
    X = 960 - 2.5 * q,
    Y = 330;
  const rect = () => {
    const v = cam(t, [[L(5) - 0.4, 960, 545, 1.5], [tq, 960, 545, 1.62], [he + 0.5, 960, 545, 1.75]]);
    const snap = pr(t, mu, mu + 0.45, back);
    return (
      <g>
        <World id="above" v={v} />
        <g transform={`rotate(${sn(t, 6) * 0.5} 960 540)`}>
          <rect x={X + 14} y={Y + 18} width={5 * q} height={4 * q} fill="#6b4a20" opacity={0.22 * pr(t, mu + 0.5, mu + 1.3)} />
          {[...Array(20)].map((_, i) => (
            <Tile key={i} x={X + (i % 5) * q} y={Y + (3 - Math.floor(i / 5)) * q} w={q} h={q} who="blue" o={popIn(t, mu + 0.45 + i * 0.045, 0.28)} glow={t > tq ? 0.5 * Math.max(0, 1 - Math.abs(t - tq - 0.1 - (i % 5) * 0.08) / 0.2) : 0} />
          ))}
          <Push x={X + 5 * q + 46 + 260 * (1 - snap)} y={Y + 4 * q} l={4 * q} a={-90} w={46 + 10 * during(t, fo, di)} />
          <Dist a={[X, Y + 4 * q + 46 + 220 * (1 - snap)]} b={[X + 5 * q, Y + 4 * q + 46 + 220 * (1 - snap)]} w={18 + 6 * during(t, di, tq)} />
          <circle cx={X} cy={Y + 4 * q + 46 + 220 * (1 - snap)} r={24} fill="url(#oBrassV)" stroke={INKY} strokeWidth={6} />
        </g>
        <Card t={t} a={fo} b={he + 0.3} x={1500} y={510} s={70} c={WINE} fg="#fff">
          FORCE
        </Card>
        <Card t={t} a={di} b={he + 0.3} x={960} y={850} s={62} c={BLUE} fg="#fff">
          DISTANCE FROM THE AXIS
        </Card>
        <Pop t={t} a={tq} b={he + 0.3} x={960} y={175} s={190} c={GOLD}>
          TORQUE
        </Pop>
      </g>
    );
  };
  const n = cl(Math.floor((t - all) / 0.03) + 1, 0, 15);
  const plan = () => {
    const v = cam(t, [[he, 900, 560, 1.3], [th - 0.1, 960, 560, 1.7], [th + 0.8, 1060, 565, 2.5], [five - 0.05, 985, 562, 5.2], [five + 1.1, 990, 562, 5.4], [all - 0.1, 1085, 590, 3.1], [LE(5) + 0.8, 1090, 590, 3.2]]);
    return (
      <Plan t={t} v={v}>
        {[...Array(15)].map((_, i) => (
          <Tile key={i} x={969 + i * TL} y={545} w={TL} h={TL} who="his" o={popIn(t, th + i * 0.04, 0.25)} glow={t > all && i < n ? 0.35 : 0} />
        ))}
        <Corner x={969} y={562} s={10} p={popIn(t, th + 0.7)} />
        {t > five && (
          <g>
            <path d={`M936 545H${mix(960, 1000, pr(t, five, five + 0.3))}`} stroke={BLUE} strokeWidth={1.4} strokeDasharray="4 3" opacity={during(t, five, all)} />
            <Dist a={[1018, 545]} b={[1018, 562]} p={pr(t, five, five + 0.35)} w={3.2} />
          </g>
        )}
      </Plan>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="5" s={[[0, rect], [he, plan, 'iris', 960, 545]]} />
      <Card t={t} a={th + 0.1} b={five - 0.1} x={1330} y={270} s={84} c={WINE} fg="#fff">
        300 N
      </Card>
      <Card t={t} a={five} b={all - 0.1} x={1440} y={760} s={84} c={BLUE} fg="#fff">
        5 cm
      </Card>
      {t > all && (
        <Card t={t} a={all} x={1120} y={760} s={110}>
          {`${n} N m`}
        </Card>
      )}
      <Card t={t} a={all + 0.35} x={1120} y={945} s={50} c={WINE} fg="#fff">
        300 N × 0.05 m
      </Card>
    </g>
  );
};

/* 6  She pushes with only twenty newtons, but eighty centimetres away ... Her ice cream never noticed. */
const S6: React.FC<T> = ({t}) => {
  const tw = wd(6, 'twenty'),
    ei8 = wd(6, 'eighty'),
    six = wd(6, 'Sixteen'),
    s2 = wd(6, 'Sixteen', 2),
    win = wd(6, 'beats'),
    ice = wd(6, 'Her') - 0.15;
  const n = cl(Math.floor((t - six) / 0.03) + 1, 0, 16),
    lay = pr(t, six + 0.75, s2 + 0.35),
    phi = swing(t - win, 60);
  const plan = () => {
    const v = cam(t, [[L(6) - 0.4, 1000, 700, 1.9], [tw, 960, 790, 3.0], [ei8 - 0.1, 960, 780, 2.9], [ei8 + 1, 960, 690, 2.35], [six + 0.7, 950, 680, 2.3], [s2, 930, 690, 2.4], [ice + 0.5, 920, 690, 2.55]]);
    return (
      <Plan
        t={t}
        v={v}
        phi={phi}
        him={
          <g>
            <TopMan x={-0.028 * PM} y={0.07 * PM} a={0} S={PM} t={t} lean={1} o={1 - 0.55 * pr(t, six + 0.4, six + 0.9)} />
            {[...Array(16)].map((_, i) => (
              <Tile key={i} x={-9 - TL} y={i * TL} w={TL} h={TL} who="hers" o={popIn(t, i === 15 ? tw : ei8 + (15 - i) * 0.045, 0.25)} glow={i === 15 && t > s2 ? 0.55 + 0.45 * sn(t, 0.5) : t > six && i < n && t < six + 0.7 ? 0.3 : 0} />
            ))}
            <g transform={`translate(${mix(9, -11 - 2 * TL, lay)} ${mix(0, 0, lay)}) rotate(${90 * lay}) translate(0 ${-TL * lay})`}>
              {[...Array(15)].map((_, i) => (
                <Tile key={i} x={i * TL} y={0} w={TL} h={TL} who="his" />
              ))}
            </g>
          </g>
        }
      >
        {t > ei8 && phi < 2 && <Dist a={[985, 545]} b={[985, 545 + 0.8 * PM]} p={pr(t, ei8, ei8 + 0.8)} w={5} />}
      </Plan>
    );
  };
  const cream = () => (
    <g>
      <Place id="lobby_blur" v={fly(t, [[ice, 1250, 600, 1.5], [LE(6) + 0.7, 1200, 600, 1.65]])} d={1} />
      <Actor t={t} id="poke" at={TIP} x={-60} y={650} m={1500} mood="calm" ly={-0.2} lx={-0.9} />
      <Glow x={1330} y={420} r={560} c="#ffe3ec" o={0.75} />
      <Scoop t={t} x={1340} y={mix(1300, 480, pr(t, ice, ice + 0.5, back))} s={2.25} mood="yawn" yawn={during(t, wd(6, 'never') - 0.1, LE(6) + 0.3, 0.3)} />
      {[0, 1, 2].map((i) => {
        const p = ((t - ice) * 0.55 + i / 3) % 1;
        return (
          <Txt key={i} x={1560 + p * 150 + sn(t, 2, i / 3) * 14} y={330 - p * 230} s={56 + 60 * p} c="#fff" o={Math.sin(p * Math.PI)}>
            z
          </Txt>
        );
      })}
    </g>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="6" s={[[0, plan], [ice, cream, 'iris', 1290, 900, '#ffb3c7']]} />
      <Card t={t} a={tw} b={six - 0.1} x={480} y={870} s={84} c={SUN}>
        20 N
      </Card>
      <Card t={t} a={ei8 + 0.1} b={six - 0.1} x={1330} y={350} s={84} c={BLUE} fg="#fff">
        80 cm
      </Card>
      {t > six && (
        <Card t={t} a={six} b={ice + 0.15} x={1420} y={375} s={110} c={SUN}>
          {`${n} N m`}
        </Card>
      )}
      <Card t={t} a={six + 0.3} b={s2 - 0.05} x={1420} y={550} s={50} c={SUN}>
        20 N × 0.80 m
      </Card>
      <Card t={t} a={s2 + 0.1} b={ice + 0.15} x={420} y={330} s={86} c={WINE} fg="#fff">
        15 N m
      </Card>
      <Pop t={t} a={win} b={ice + 0.1} x={960} y={150} s={130} c={GOLD}>
        16 beats 15
      </Pop>
    </g>
  );
};

/* 7  He gets angry, and pushes on the hinge itself ... He could stand there until Diwali. */
const Diya: React.FC<{t: number; x: number; y: number; s: number; i: number}> = ({t, x, y, s, i}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
    <g stroke="none">
      <Glow x={0} y={-44} r={100} c="#ffe08a" o={0.8} />
    </g>
    <path d={`M0 -84Q${18 + sn(t, 0.4, i * 0.3) * 6} -46 0 -30Q${-18 + sn(t, 0.4, i * 0.3) * 6} -46 0 -84Z`} fill="#ffb52e" strokeWidth={3} />
    <path d="M-52 -34Q0 -16 52 -34Q46 6 0 6Q-46 6 -52 -34Z" fill="#c9582f" />
    <path d="M-34 -14Q0 -4 34 -14" stroke="#ffd77a" strokeWidth={5} fill="none" strokeDasharray="2 9" strokeLinecap="round" />
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const ang = wd(7, 'angry'),
    pu = wd(7, 'pushes'),
    hinge = wd(7, 'hinge'),
    lamps = wd(7, 'lamps') - 0.1,
    door = wd(7, 'door') - 0.1,
    di = wd(7, 'Distance') - 0.35,
    zero = wd(7, 'zero') + 0.35,
    tq = wd(7, 'torque') - 0.05,
    he = wd(7, 'He', 2) - 0.25,
    dw = wd(7, 'Diwali') - 0.35;
  const rage = during(t, pu, di, 0.4),
    wild = during(t, lamps, di + 0.5, 0.4);
  const face = () => (
    <g>
      <Place id="lobby_blur" v={fly(t, [[L(7) - 0.4, 560, 600, 1.5], [pu, 700, 600, 1.75]])} d={1} />
      <Rays x={905} y={420} c="#ffd0c0" o={0.4} a={t * 20} />
      <Actor t={t} id="proud" x={880 + sn(t, 0.09) * 5 * pr(t, ang, ang + 0.2)} y={1660} m={880} mood={t > ang - 0.1 ? 'angry' : 'shock'} mu={mix(0, 1.35, pr(t, ang - 0.1, ang + 0.3, back))} lx={0.7} />
      
    </g>
  );
  const low = () => {
    const v0 = cam(t, [[pu - 0.2, 900, 660, 1.5], [hinge + 0.1, 960, 620, 2.2], [lamps - 0.1, 950, 600, 1.9], [lamps + 0.4, 960, 540, 1.04], [door, 1000, 560, 1.15], [di + 0.5, 1040, 580, 1.4]]),
      v = safe({...v0, cx: v0.cx + sn(t, 0.11) * 5 * wild, cy: v0.cy + sn(t, 0.13) * 4 * wild});
    const [ax, ay] = onLeaf(LOBBY, 0, 0.0, 2.05, 0.03);
    return (
      <g>
        <Lobby t={t} v={v} him={<Him t={t} u={0.045} on={24} mood="angry" mu={1.3} j={1 + 2 * rage} />} her={<Actor t={t} id="cone" x={1480} y={1045} m={326} mood="calm" lx={-0.8} ly={wild > 0.3 ? -0.5 : 0} sh={1} />}>
          <Push x={ax - 456} y={ay} l={450 * pr(t, hinge - 0.1, hinge + 0.2, back)} w={40} />
        </Lobby>
        {t > lamps - 0.4 && [[205, 0.9, 0], [1560, 1, 0.3]].map(([x, s, k]) => <HangLamp key={x} t={t} x={x} y={-340 + 300 * pr(t, lamps - 0.4, lamps, eo)} s={1.6 * s} w={wild} seed={k} />)}
        {wild > 0.1 && [...Array(16)].map((_, i) => {
          const q = ((t - lamps) * (0.5 + rnd(i) * 0.5) + rnd(i * 3)) % 1;
          return <circle key={i} cx={120 + rnd(i * 7) * 1700} cy={-30 + q * 900} r={5 + rnd(i * 2) * 8} fill="#fffaf0" stroke="#cdb68e" strokeWidth={2} opacity={wild * (1 - q)} />;
        })}
      </g>
    );
  };
  const inside = () => {
    const press = pr(t, di, di + 0.35, eo),
      fold = pr(t, di + 0.45, zero + 0.1);
    return (
      <Brass t={t} v={shake(cam(t, [[di, 900, 560, 1.25], [zero, 930, 560, 1.12], [he + 0.4, 940, 560, 1.18]]), t, di + 0.35, 14)}>
        <BigHand x={mix(420, 852, press) + sn(t, 0.12) * 3} y={620} s={1.25} />
        <Push x={958 - 450 * press} y={270} l={450 * press} w={54} />
        <path d="M958 -40V1060" stroke={BLUE} strokeWidth={6} strokeDasharray="26 16" opacity={press} />
        {[...Array(8)].map((_, i) => {
          const w = 78 * (1 - fold);
          return w > 3 ? <Tile key={i} x={958 + i * w} y={860} w={w} h={78} who="blue" o={1} /> : null;
        })}
        {fold >= 0.95 && <circle cx={958} cy={899} r={26 + 8 * sn(t, 0.7)} fill={BLUE} stroke="#fff" strokeWidth={8} />}
      </Brass>
    );
  };
  const wait = () => {
    const v = cam(t, [[he, 1000, 560, 1.25], [dw, 960, 545, 1.03], [LE(7) + 0.9, 900, 560, 1.16]]),
      day = (t - he) * 1.4;
    const [nx, ny] = spot('shove', onLeaf(LOBBY, 0, 0.045, 1.34, 0.03)[0], onLeaf(LOBBY, 0, 0.045, 1.34, 0.03)[1], 288, 470, 235, [1006, 246]);
    const dd = popIn(t, dw, 0.4);
    return (
      <g>
        <Lobby
          t={t}
          v={v}
          him={<Him t={t} u={0.045} on={24} mood={t > dw + 0.5 ? 'sleepy' : 'strain'} mu={0.2} j={0.6} />}
          her={<Actor t={t} id="cone" x={1480} y={1045} m={326} mood="kind" lx={-0.8} sh={1} />}
          under={[0, 1].map((i) => {
            const p = (day + i / 2) % 1;
            return <polygon key={i} points={`${-300 + p * 2100},960 ${40 + p * 2100},960 ${-60 + p * 2100},1130 ${-460 + p * 2100},1130`} fill="#fff6c0" opacity={0.75 * Math.sin(p * Math.PI)} />;
          })}
        >
          {t > he + 0.5 && (
            <g transform={`translate(${nx} ${ny}) scale(${popIn(t, he + 0.5)})`}>
              <path d="M-44 -16Q0 14 44 -16Q40 18 0 18Q-40 18 -44 -16Z" fill="#a8743c" stroke={INKY} strokeWidth={3} />
              <path d="M-36 -8L30 8M-24 8L34 -8M-10 -10L16 14" stroke="#e0b070" strokeWidth={2.6} />
              <Pigeon t={t} x={-4} y={-8} s={0.55} />
            </g>
          )}
          {[120, 420, 640, 1330, 1600, 1830].map((x, i) => (
            <g key={x} transform={`translate(${x} ${1062 - (i % 2) * 22}) scale(${dd})`}>
              <Diya t={t} x={0} y={0} s={0.9} i={i} />
            </g>
          ))}
        </Lobby>
        {/* strings of marigolds */}
        <g transform={`translate(0 ${-330 * (1 - pr(t, dw - 0.15, dw + 0.4, back))})`}>
          {[...Array(4)].map((_, k) =>
            [...Array(19)].map((_, i) => {
              const u = i / 18,
                x = k * 500 - 40 + u * 500,
                y = 20 + Math.sin(u * Math.PI) * (120 + sn(t, 3, k * 0.2) * 8);
              return (
                <g key={k + '_' + i} transform={`translate(${x} ${y})`}>
                  <circle r={20} fill={i % 3 ? '#ffa51f' : '#ffd23a'} stroke="#c9600f" strokeWidth={3} />
                  <circle r={9} fill={i % 3 ? '#ffc24a' : '#ffe88a'} />
                </g>
              );
            }),
          )}
        </g>
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="7" s={[[0, face], [pu - 0.1, low, 'slide'], [di, inside, 'iris', 1010, 440], [he, wait, 'dis']]} />
      <Card t={t} a={wd(7, 'Distance') - 0.05} b={he + 0.2} x={1500} y={560} s={86} c={BLUE} fg="#fff">
        DISTANCE 0
      </Card>
      <Card t={t} a={tq} b={he + 0.2} x={1500} y={760} s={96} c={WINE} fg="#fff">
        TORQUE 0
      </Card>
      <Pop t={t} a={wd(7, 'does')} b={di + 0.1} x={960} y={110} s={92} c="#fff">
        Not moving.
      </Pop>
    </g>
  );
};

/* 8  So he moves out to the far edge. Good! But now he pushes along the door ... the door is patient. */
const S8: React.FC<T> = ({t}) => {
  const good = wd(8, 'Good'),
    but = wd(8, 'But') - 0.1,
    st = wd(8, 'straight') - 0.15,
    zero = wd(8, 'zero'),
    most = wd(8, 'For') - 0.1,
    pus = wd(8, 'push') - 0.3,
    ra = wd(8, 'right') - 0.05,
    he = wd(8, 'Luckily') - 0.2,
    pat = wd(8, 'patient');
  const edge = pj(LOBBY, -0.87, 1.34, 0);
  const side = (id: 'proud' | 'shove') =>
    id === 'proud' ? null : <Actor t={t} id="shove" at={[1006, 246]} x={edge[0] - Math.abs(sn(t, 0.17)) * 2} y={edge[1]} m={283} mood={t < he ? 'strain' : 'worry'} mu={0} sh={1} />;
  const walk = () => {
    const p = pr(t, wd(8, 'moves') - 0.2, wd(8, 'edge') + 0.1),
      x = mix(840, 540, p),
      v = cam(t, [[L(8) - 0.4, 900, 560, 1.3], [wd(8, 'far'), 760, 560, 1.15], [good, 640, 560, 1.7], [but, 650, 560, 1.8], [but + 0.6, 760, 590, 1.6], [st + 0.4, 860, 600, 1.7]]);
    return (
      <Lobby t={t} v={v} phi={90} him={null} her={<Actor t={t} id="cone" x={1400} y={1040} m={326} mood="kind" lx={-0.8} sh={1} />}>
        {t < but ? <Actor t={t} id="proud" x={x} y={1035 - Math.abs(Math.sin(p * 14)) * 14} a={Math.sin(p * 14) * 2} m={295} mood={t > good - 0.1 ? 'happy' : 'smug'} mu={0.8} sh={1} /> : side('shove')}
        {t > but + 0.3 && <Push x={edge[0] - 456} y={edge[1] - 190} l={450 * pr(t, but + 0.3, but + 0.6, back)} w={40} />}
        <Confetti t={t} a={good} x={600} y={520} n={46} v={1100} life={1.4} />
      </Lobby>
    );
  };
  const E: P = [PIN[0] - 0.84 * PM, PIN[1]];
  const angs = [0, 30, 60, 90],
    at = [pus, pus + 0.45, pus + 0.85, ra],
    k = angs.reduce((n, _, i) => (t >= at[i] ? i : n), 0),
    th = t < pus ? 0 : mix(angs[Math.max(0, k - 1)], angs[k], k ? pr(t, at[k], at[k] + 0.25, back) : 1),
    wide = 16 * Math.sin((cl(th, 0, 90) * Math.PI) / 180),
    ghostOn = pr(t, most, most + 0.4) * (1 - pr(t, he, he + 0.2)),
    gphi = 90 - swing((t - ra - 0.35) * 6.2, 84);
  const clock = () => {
    const v = cam(t, [[st, 900, 545, 1.35], [zero, 930, 545, 1.45], [most, 960, 545, 1.2], [pus, 950, 520, 1.15], [ra + 0.3, 960, 540, 1.12], [he + 0.4, 960, 540, 1.05]]),
      limp = pr(t, zero, zero + 0.5);
    const gE: P = [PIN[0] - 0.84 * PM * Math.sin((gphi * Math.PI) / 180), PIN[1] + 0.84 * PM * Math.cos((gphi * Math.PI) / 180)];
    return (
      <Plan
        t={t}
        v={v}
        phi={90}
        him={null}
        her={null}
        under={
          <g opacity={pr(t, st + 0.3, st + 0.8)}>
            <circle cx={960} cy={545} r={282} fill="#fff3bf" opacity={0.6} />
            <circle cx={960} cy={545} r={296} fill="none" stroke={GOLD} strokeWidth={9} />
            {[...Array(12)].map((_, i) => (
              <rect key={i} x={955} y={257} width={10} height={i % 3 ? 22 : 40} fill="#a8741c" transform={`rotate(${i * 30} 960 545)`} />
            ))}
          </g>
        }
      >
        {/* the line of his push goes straight through the pin */}
        {t < most + 0.3 && (
          <g opacity={1 - pr(t, most, most + 0.3)}>
            <path d={`M${E[0]} 545H${mix(E[0], 1500, pr(t, st + 0.35, st + 1.1))}`} stroke={WINE} strokeWidth={5} strokeDasharray="18 12" />
          </g>
        )}
        <TopMan x={E[0] - 3} y={545} a={0} S={PM} t={t} lean={1.4 * (1 - limp)} o={1 - 0.75 * pr(t, most + 0.2, pus)} />
        {t < most + 0.3 && (
          <g opacity={1 - pr(t, most, most + 0.3)}>
            <Push x={E[0] + 6} y={545} l={255 * pr(t, st + 0.3, st + 0.7, back) * (1 - 0.45 * limp)} w={26} />
          </g>
        )}
        {t > zero && t < most + 0.3 && <circle cx={960} cy={545} r={26 + 60 * pr(t, zero, zero + 0.7, eo)} fill="none" stroke={BLUE} strokeWidth={9 * (1 - pr(t, zero, zero + 0.7)) + 2} />}
        {ghostOn > 0 && (
          <g opacity={ghostOn}>
            {gphi < 89 && <TopDoor H={PIN} S={PM} phi={gphi} ghost wall={0} />}
            <TopMan x={gE[0]} y={gE[1] - (th > 45 ? 8 : 0)} a={th - (90 - gphi)} S={PM} t={t} ghost lean={1} />
            {(() => {
              const a = th - (90 - gphi),
                r = (a * Math.PI) / 180;
              return <Push x={gE[0] + 14 * Math.cos(r)} y={gE[1] + 14 * Math.sin(r)} l={210} a={a} w={24} />;
            })()}
            {t > ra + 0.1 && (
              <g transform={`rotate(${gphi - 90} ${PIN[0]} ${PIN[1]})`}>
                <Corner x={E[0] + 12} y={556} s={42} p={popIn(t, ra + 0.1, 0.2)} />
              </g>
            )}
            {/* the tiles: fifteen deep, and as wide as the angle allows */}
            <g transform="translate(1300 418)">
              <rect x={-4} y={-4} width={16 * TL + 8} height={15 * TL + 8} fill="#fff" opacity={0.6} stroke="#b89a62" strokeWidth={3} strokeDasharray="12 8" />
              {[...Array(16)].map((_, i) => {
                const f = cl(wide - i);
                return f > 0.02 ? [...Array(15)].map((_, j) => <Tile key={i + '_' + j} x={i * TL} y={j * TL} w={TL * f} h={TL} who="his" />) : null;
              })}
            </g>
          </g>
        )}
      </Plan>
    );
  };
  const back2 = () => {
    const v = cam(t, [[he, 640, 600, 1.7], [wd(8, 'Luckily') + 0.4, 860, 520, 1.55], [LE(8) + 0.7, 890, 500, 1.75]]),
      wink = during(t, pat - 0.2, LE(8) + 0.6);
    return (
      <Lobby t={t} v={v} phi={90} him={null} her={<Actor t={t} id="cone" x={1400} y={1040} m={326} mood="kind" lx={-0.8} sh={1} />} leaf={<Leaf g={LOBBY} phi={90} face={{t, mood: 'happy2', o: pr(t, wd(8, 'door', 2) - 0.2, wd(8, 'door', 2) + 0.2)}} />}>
        {side('shove')}
        {wink > 0 && [0, 1].map((i) => <path key={i} d={`M${1030 + i * 22} ${470 - i * 14}q${16 + i * 6} ${22 + i * 10} 0 ${44 + i * 24}`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={wink} />)}
      </Lobby>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="8" s={[[0, walk], [st, clock, 'up'], [he, back2, 'iris', 560, 545]]} />
      <Pop t={t} a={good} b={but + 0.05} x={960} y={190} s={150} c={GOLD}>
        Good!
      </Pop>
      <Card t={t} a={zero - 0.05} b={most + 0.2} x={1360} y={300} s={100} c={WINE} fg="#fff">
        TORQUE 0
      </Card>
      {t > pus && t < he + 0.2 && (
        <Card t={t} a={pus} b={he + 0.2} x={1500} y={300} s={90} c={BLUE} fg="#fff">
          {`${angs[k]}°`}
        </Card>
      )}
      <Pop t={t} a={ra + 0.1} b={he + 0.2} x={960} y={985} s={110} c={GOLD}>
        right angle: most torque
      </Pop>
    </g>
  );
};

/* 9  Round two ... A see-saw. A hundred and twenty kilos, and she is thirty. He sits down. She goes up like toast. */
const Toast: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-58 70V-20Q-92 -40 -72 -72Q-54 -92 0 -90Q54 -92 72 -72Q92 -40 58 -20V70Q0 82 -58 70Z" fill="#c9843c" />
    <path d="M-44 58V-26Q-72 -44 -58 -64Q-44 -76 0 -76Q44 -76 58 -64Q72 -44 44 -26V58Q0 66 -44 58Z" fill="#f3cf8f" stroke="none" />
    <rect x={-18} y={-34} width={36} height={32} rx={5} fill="#ffe66b" strokeWidth={3.5} />
  </g>
);
const S9: React.FC<T> = ({t}) => {
  const bell = wd(9, 'two'),
    wt = wd(9, 'weight'),
    see = wd(9, 'see-saw'),
    he = wd(9, 'He', 2) - 0.2,
    she = wd(9, 'she') - 0.1,
    sit = wd(9, 'down') + 0.3,
    up = wd(9, 'She', 2) + 0.02,
    toast = wd(9, 'toast');
  const drop = t < see ? -1100 : -1100 * (1 - pr(t, see, see + 0.35, ei)),
    a =
      t < she + 0.45
        ? 6 * Math.exp(-(t - see - 0.35) * 2.2) * Math.sin((t - see - 0.35) * 9) * (t > see + 0.35 ? 1 : 0)
        : t < sit
          ? kf(t, [[she + 0.45, 0], [she + 0.8, TIP_A], [she + 0.95, TIP_A - 1.5], [she + 1.1, TIP_A]])
          : kf(t, [[sit, TIP_A], [sit + 0.22, -TIP_A], [sit + 0.34, -TIP_A + 2], [sit + 0.46, -TIP_A]], lin);
  const garden = () => {
    const v = shake(shake(cam(t, [[L(9) - 0.4, 760, 420, 1.35], [bell + 0.6, 900, 540, 1.1], [wt, 720, 640, 1.4], [see, 960, 540, 1.04], [he, 760, 600, 1.2], [he + 1.3, 720, 600, 1.25], [she + 0.3, 1200, 640, 1.3], [sit - 0.4, 960, 560, 1.06], [up, 940, 520, 1.12]]), t, see + 0.33, 16), t, sit, 22);
    const seated = t > sit - 0.25,
      fall = pr(t, sit - 0.25, sit, ei),
      [lx, ly] = seat(-2, TIP_A),
      off = t > sit + 0.2 ? 0 : 1;
    const hop = pr(t, she, she + 0.45),
      [rx, ry] = seat(2, Math.max(a, 0));
    const fl = Math.max(0, t - sit - 0.16);
    return (
      <Garden t={t} v={v} a={a} drop={drop} him={t > sit ? 2 : null} hm="smug" mu={0.8}>
        {!seated && <Actor t={t} id="proud" x={kf(t, [[he - 0.2, 420], [he + 0.6, 380]])} y={GY + 26} m={GM * 1.06} mood={t > wt && t < see ? 'think' : 'smug'} sh={1} />}
        {seated && t <= sit && <Actor t={t} id="astride" x={lx - 10} y={mix(ly - 110, ly, fall)} m={GM} mood="smug" mu={0.8} />}
        {t < she ? <Actor t={t} id="cone" x={1610} y={GY + 24} m={GM * 1.06} mood="calm" lx={-0.6} sh={1} /> : t < sit + 0.16 ? <Actor t={t} id={hop < 0.5 ? 'cone' : 'perch'} x={mix(1610, rx, hop)} y={hop < 0.5 ? GY + 20 - 160 * hop : ry - 60 * (1 - hop)} m={GM} mood="kind" lx={-0.6} a={off * a * 0.3} /> : <Actor t={t} id="perch" x={rx + fl * 60} y={ry - 180 - fl * 2100} m={GM} mood="shock" a={fl * 20} />}
        {t > wt && t < see + 0.4 && <Iron x={760} y={mix(-300, GY, pr(t, wt, wt + 0.3, ei))} s={1.25 * (1 - pr(t, see + 0.15, see + 0.35))} />}
        <Poof t={t} a={wt + 0.3} x={760} y={GY} r={130} c="#e9f5d0" />
        {[660, 960, 1260].map((x, i) => (
          <Poof key={x} t={t} a={see + 0.33} x={x} y={GY} r={150} c="#e9f5d0" seed={i} />
        ))}
        <Poof t={t} a={sit} x={470} y={GY} r={190} n={14} c="#e9f5d0" />
      </Garden>
    );
  };
  const sky = () => {
    const y = kf(t, [[up, 1500], [up + 0.75, 470], [up + 1.6, 560]], eo),
      v = fly(t, [[up, 960, 712, 1.5], [up + 0.75, 960, 470, 1.35], [LE(9) + 0.8, 960, 500, 1.25]]);
    return (
      <g>
        <Place id="sky" v={v} d={1} />
        {t < up + 0.8 &&
          [...Array(14)].map((_, i) => <rect key={i} x={60 + i * 135} y={((rnd(i) * 1500 + (t - up) * 3600) % 1700) - 300} width={9} height={240} rx={5} fill="#fff" opacity={0.65 * (1 - pr(t, up + 0.4, up + 0.8))} />)}
        <Pigeon t={t} x={1370} y={600 + sn(t, 1.3) * 16} s={2.1} flip fly={1} shock={t > up + 0.3 ? 1 : 0} ly={0.2} />
        <Actor t={t} id="perch" x={840} y={y + 140} m={520} a={sn(t, 1.6) * 5} mood={t > toast ? 'laugh' : 'shock'} />
        {t > toast - 0.1 &&
          [-1, 1].map((d) => {
            const q = t - toast + 0.1;
            return <Toast key={d} x={d < 0 ? 330 : 1690} y={1250 - 1250 * q + 560 * q * q} s={1.5} a={d * (12 + q * 50)} />;
          })}
        <Layer v={v} d={1.6}>
          <g opacity={0.95} fill="#fff">
            {[[250, 930, 1.2], [1650, 960, 1.4]].map(([x, yy, s], k) => (
              <g key={k} transform={`translate(${x + (t - up) * 18} ${yy}) scale(${s})`}>
                <ellipse rx={260} ry={46} />
                <circle cx={-90} cy={-34} r={66} />
                <circle cx={20} cy={-62} r={90} />
                <circle cx={130} cy={-28} r={60} />
              </g>
            ))}
          </g>
        </Layer>
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="9" s={[[0, garden], [up, sky, 'up']]} />
      <Bell t={t} a={bell} b={wt + 0.1} n={2} x={1250} y={280} s={1.1} />
      <Card t={t} a={wd(9, 'hundred')} b={sit + 0.4} x={420} y={110} s={84} c={WINE} fg="#fff">
        120 kg
      </Card>
      <Card t={t} a={wd(9, 'thirty') - 0.05} b={sit + 0.4} x={1500} y={110} s={84} c={SUN}>
        30 kg
      </Card>
    </g>
  );
};

/* 10  "Move in," she says, from the sky. He slides in ... And the plank goes level. */
const Weight: React.FC<{p: P; kg: number; c: string; o?: number}> = ({p, kg, c, o = 1}) => <Push x={p[0]} y={p[1] + 6} l={kg * 1.65} a={90} c={c} w={24} o={o} />;
const S10: React.FC<T> = ({t}) => {
  const mv = wd(10, 'Move') - 0.05,
    sky = wd(10, 'sky') - 0.12,
    sl = wd(10, 'slides'),
    half = wd(10, 'half'),
    she = wd(10, 'She', 2) - 0.1,
    and = wd(10, 'And'),
    lev = wd(10, 'level');
  const bump = kf(t, [[sl, 2], [sl + 0.32, 1.6], [sl + 0.5, 1.6], [sl + 0.8, 1.15], [sl + 0.98, 1.15], [sl + 1.3, 0.75], [sl + 1.48, 0.75], [half + 0.1, 0.5], [and, 0.5], [and + 0.55, 0.42], [and + 1.0, 0.42], [lev, 0.5]]),
    hop = t > sl && t < half + 0.1 ? Math.abs(Math.sin(((t - sl) / 0.49) * Math.PI)) * 12 : 0;
  const a = kf(t, [[and + 0.45, -TIP_A], [lev - 0.1, 2.2], [lev + 0.25, -0.9], [lev + 0.55, 0.3], [lev + 0.8, 0]]);
  const up = () => {
    const v = fly(t, [[L(10) - 0.4, 960, 500, 1.25], [mv + 0.6, 900, 560, 1.35], [sky + 0.5, 900, 640, 1.45]]);
    return (
      <g>
        <Place id="sky" v={v} d={1} />
        <Actor t={t} id="perch" x={1120} y={640 + sn(t, 2.7) * 12} m={640} a={-4 + sn(t, 3) * 2} mood="kind" ly={0.9} lx={-0.8} />
        <Pigeon t={t} x={1640} y={420 + sn(t, 1.3) * 14} s={1.5} flip fly={1} ly={0.8} />
        <g fill="#fff">
          {[...Array(16)].map((_, i) => (
            <circle key={i} cx={-60 + i * 138 + sn(t, 5, i * 0.13) * 20} cy={1090 - rnd(i) * 90 - ((t * 24) % 1)} r={120 + rnd(i * 3) * 70} opacity={0.96} />
          ))}
        </g>
      </g>
    );
  };
  const garden = () => {
    const v = cam(t, [[sky, 1420, 560, 1.7], [sky + 0.75, 960, 560, 1.04], [sl + 0.1, 700, 720, 1.5], [half + 0.2, 830, 700, 1.75], [she, 860, 690, 1.65], [she + 0.6, 1130, 640, 1.3], [and + 0.3, 1000, 600, 1.12], [lev, 960, 600, 1.1], [LE(10) + 0.8, 960, 620, 1.3]]);
    const g = seat(2, a),
      h = seat(-bump, a),
      c0 = seat(0, a, 0),
      dn = (d: number, k = 0.36): P => seat(d, a, -k);
    return (
      <Garden t={t} v={v} a={a} her={2} gm={t > lev ? 'happy' : 'kind'} gly={t < and ? 0.6 : 0} bubble under={<Urn t={t} x={1700} y={GY + 6} s={1.1} high={560} />}>
        <Actor t={t} id="astride" x={h[0]} y={h[1] - hop} m={GM} a={a * 0.5} mood={t < sl ? 'think' : t < half ? 'strain' : t < lev ? 'calm' : 'happy'} mu={t > lev ? 0.9 : 0.1} ly={t < sl ? -0.8 : 0} />
        <Weight p={dn(-bump, -0.02)} kg={120} c={WINE} />
        <Weight p={dn(2, -0.02)} kg={30} c={SUN} />
        {t > sl && <Dist a={dn(0, 0.26)} b={dn(-bump, 0.26)} w={9} />}
        {t > she && <Dist a={dn(0, 0.26)} b={dn(2, 0.26)} w={9} p={pr(t, she, she + 0.6)} />}
        <circle cx={c0[0]} cy={c0[1]} r={9} fill={BLUE} stroke="#fff" strokeWidth={4} />
        {t > lev && g && <Sparks t={t} n={7} x={1010} y={690} w={190} h={80} r={20} />}
      </Garden>
    );
  };
  const m = Math.round(bump * 2) / 2;
  return (
    <g>
      <Paint />
      <Shots t={t} id="10" s={[[0, up], [sky, garden, 'iris', 1200, 900, '#ffffff']]} />
      <Pop t={t} a={mv} b={sky + 0.1} x={480} y={330} s={130} c="#fff">
        “Move in!”
      </Pop>
      {t > sl && t < lev && (
        <Card t={t} a={sl} b={lev - 0.1} x={330} y={150} s={92} c={BLUE} fg="#fff">
          {t > half ? '½ m' : `${m} m`}
        </Card>
      )}
      <Card t={t} a={wd(10, 'two') - 0.05} b={lev - 0.1} x={1500} y={150} s={92} c={BLUE} fg="#fff">
        2 m
      </Card>
      <Pop t={t} a={lev} x={960} y={200} s={170} c={GOLD}>
        Level!
      </Pop>
    </g>
  );
};

/* 11  A hundred and twenty times a half: sixty. Thirty times two: sixty ... why a long spanner makes a small hand strong. */
const S11: React.FC<T> = ({t}) => {
  const h = wd(11, 'hundred'),
    s1 = wd(11, 'Sixty') - 0.05,
    th = wd(11, 'Thirty') - 0.05,
    s2 = wd(11, 'Sixty', 2) - 0.05,
    eq = wd(11, 'equal') - 0.15,
    op = wd(11, 'opposite') - 0.1,
    can = wd(11, 'cancel'),
    prin = wd(11, 'principle') - 0.1,
    why = wd(11, 'why') - 0.25,
    sp = wd(11, 'spanner') - 0.1,
    small = wd(11, 'small');
  const TW = 0.5 * GM,
    TH = 44;
  const v = cam(t, [[L(11) - 0.4, 960, 620, 1.3], [h, 860, 560, 1.25], [s1 + 0.2, 880, 540, 1.22], [th + 0.3, 1130, 580, 1.3], [s2 + 0.3, 1100, 560, 1.22], [eq, 1000, 540, 1.1], [op, 960, 600, 1.2], [prin, 960, 560, 1.05], [why + 0.4, 960, 560, 1.1]]);
  const garden = () => {
    const move = (i: number) => pr(t, eq + 0.05 + i * 0.035, eq + 0.5 + i * 0.035);
    return (
      <Garden
        t={t}
        v={v}
        a={0}
        him={0.5}
        her={2}
        hm={t > can ? 'happy' : 'think'}
        gm={t > can ? 'happy' : 'calm'}
        mu={t > can ? 0.9 : 0.1}
        hly={t < th ? -0.4 : 0}
        behind={
          <g transform={`translate(0 ${-GM * 0.045})`} opacity={1 - pr(t, op - 0.05, op + 0.3)}>
            {[...Array(12)].map((_, i) => (
              <Tile key={'b' + i} x={(i % 4) * TW} y={-(Math.floor(i / 4) + 1) * TH} w={TW} h={TH} who="hers" o={popIn(t, th + 0.1 + i * 0.05, 0.3)} glow={t > s2 && t < s2 + 0.5 ? 0.4 : 0} />
            ))}
            {[...Array(12)].map((_, i) => {
              const m = move(11 - i),
                x = mix(-TW, (i % 4) * TW, m),
                y = mix(-(i + 1) * TH, -(Math.floor(i / 4) + 4) * TH, m) - Math.sin(m * Math.PI) * 90;
              return <Tile key={'a' + i} x={x} y={y} w={TW} h={TH} who="his" o={popIn(t, h - 0.05 + i * 0.05, 0.3)} glow={t > s1 && t < s1 + 0.5 ? 0.4 : 0} />;
            })}
          </g>
        }
        bubble
      >
        <Weight p={seat(-0.5, 0, 0.02)} kg={120} c={WINE} />
        <Weight p={seat(2, 0, 0.02)} kg={30} c={SUN} />
        {t > op && t < can + 0.75 && (
          <g opacity={1 - pr(t, can + 0.35, can + 0.7)}>
            <Turn x={960} y={768} r={390 - 25 * pr(t, can, can + 0.35)} a0={-60} a1={-165} p={pr(t, op, op + 0.45)} w={34} />
            <Turn x={960} y={768} r={390 - 25 * pr(t, can, can + 0.35)} a0={-120} a1={-15} p={pr(t, op + 0.1, op + 0.55)} c={SUN} w={34} />
          </g>
        )}
        <Poof t={t} a={can + 0.35} x={960} y={360} r={150} n={11} c="#fff" />
        {t > can + 0.8 && <Pigeon t={t} x={1112} y={mix(200, 692, pr(t, can + 0.8, prin + 0.5, eo))} s={0.75} fly={t < prin + 0.5 ? 1 : 0} />}
      </Garden>
    );
  };
  const NUT: P = [720, 640],
    K = 1000,
    grow = pr(t, sp + 0.35, small - 0.05, back),
    long = grow > 0.5,
    l = mix(125, 500, grow),
    ang = -46 * pr(t, small + 0.1, LE(11) + 0.5, (x) => x * x),
    g = (ang * Math.PI) / 180,
    tipP: P = [NUT[0] + Math.sin(g) * (l - 24) + 16, NUT[1] - Math.cos(g) * (l - 24)];
  const nut = () => {
    const vv = cam(t, [[why, 760, 640, 1.5], [sp + 0.3, 800, 620, 1.3], [small, 880, 520, 1.06], [LE(11) + 0.8, 860, 520, 1.12]]);
    const bend = long ? 0 : Math.abs(sn(t, 0.3)) * 5;
    return (
      <World id="forecourt" v={vv}>
        <Bike t={t} x={NUT[0] - 0.68 * K} y={NUT[1] + 0.3 * K} S={K} look={0.7} mood={t > small + 0.3 ? 'happy' : 'worry'} />
        <Spanner x={NUT[0]} y={NUT[1]} l={l} a={ang} r={44} />
        <Nut x={NUT[0]} y={NUT[1]} r={36} a={ang} />
        <Actor t={t} id="poke" at={TIP} x={tipP[0] + bend} y={tipP[1]} m={900} mood={long ? 'kind' : 'think'} ly={0.2} />
        {!long && t > why + 0.4 && [0, 1, 2].map((i) => <path key={i} d={`M${NUT[0] - 62 - i * 20} ${NUT[1] - 60 - i * 8}q-14 20 0 40`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * sn(t, 0.3)} />)}
        <Dist a={[NUT[0] - 120, NUT[1]]} b={[NUT[0] - 120, NUT[1] - (l - 24)]} w={14} />
        {ang < -2 && <Turn x={NUT[0]} y={NUT[1]} r={120} a0={20} a1={-110} p={pr(t, small + 0.2, small + 0.8)} w={22} c={SUN} />}
      </World>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="11" s={[[0, garden], [why, nut, 'iris', 960, 700]]} />
      <Card t={t} a={h} b={op} x={335} y={78} s={56} c={WINE} fg="#fff">
        {t > s1 ? '120 kg × ½ m = 60' : '120 kg × ½ m'}
      </Card>
      <Card t={t} a={th} b={op} x={1570} y={78} s={56} c={SUN}>
        {t > s2 ? '30 kg × 2 m = 60' : '30 kg × 2 m'}
      </Card>
      <Card t={t} a={s1 + 0.4} b={can} x={1330} y={1020} s={46}>
        gravity is the same on both sides
      </Card>
      <Pop t={t} a={eq + 0.1} b={op + 0.05} x={960} y={270} s={130} c="#fff">
        equal
      </Pop>
      <Pop t={t} a={op + 0.1} b={can - 0.05} x={960} y={135} s={120} c="#fff">
        and opposite
      </Pop>
      <Pop t={t} a={prin} b={why + 0.1} x={960} y={190} s={118} c={GOLD}>
        PRINCIPLE OF MOMENTS
      </Pop>
      <Card t={t} a={sp + 0.35} x={312} y={150} s={58} c={BLUE} fg="#fff">
        longer distance
      </Card>
      <Card t={t} a={small + 0.1} x={312} y={290} s={58} c={WINE} fg="#fff">
        more torque
      </Card>
    </g>
  );
};

/* 12  Round three. A chair that spins ... Then he pulls the books in. Whoosh! */
const T0 = wd(12, 'turn') - 0.1,
  PULL = wd(12, 'pulls') + 0.1,
  WHO = wd(13, 'who');
/** degrees turned: 24 turns a minute with the arms out, 60 with the arms in. Seen from above it goes against the clock */
const TH = (t: number) => -spun(t, [[T0, 0], [T0 + 0.45, 144], [PULL, 144], [PULL + 0.7, 360]]);
const Papers: React.FC<{t: number; o: number; n?: number}> = ({t, o, n = 12}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const g = t * (3 + rnd(i) * 2) + i * 1.7,
        r = 330 + rnd(i * 3) * 420,
        x = SEATX + Math.cos(-g) * r,
        y = 330 + rnd(i * 7) * 420 + Math.sin(-g) * r * 0.16;
      return <rect key={i} x={-26} y={-34} width={52} height={68 * Math.abs(Math.cos(t * 5 + i)) + 6} rx={4} fill={i % 4 ? '#fffdf4' : '#ffe08a'} stroke={INKY} strokeWidth={3} transform={`translate(${x} ${y}) rotate(${t * 120 * (rnd(i * 2) - 0.5) + i * 40})`} />;
    })}
  </g>
);
const SEATX = 860;
const S12: React.FC<T> = ({t}) => {
  const bell = wd(12, 'three'),
    thk = wd(12, 'thinking'),
    he = wd(12, 'He', 2) - 0.2,
    holds = wd(12, 'holds'),
    asks = wd(12, 'asks') - 0.2,
    pulls = wd(12, 'pulls') - 0.45,
    who = wd(12, 'Whoosh') - 0.1;
  const think = () => (
    <World id="library" v={cam(t, [[L(12) - 0.4, 900, 560, 1.15], [bell + 0.6, 800, 560, 1.3], [thk, 760, 600, 1.4], [he + 0.4, 740, 590, 1.5]])}>
      <Actor t={t} id="proud" x={640} y={1010} m={310} mood="think" mu={0.5} curl={3 * pr(t, bell, thk + 0.4)} ly={-0.7} sh={1} />
      {(() => {
        const p = pr(t, bell + 0.1, he + 0.2, lin),
          x = mix(1900, 860, p);
        return (
          <g>
            <ellipse cx={x} cy={1012} rx={84} ry={10} fill="#5a3a20" opacity=".3" />
            <g transform={`translate(${x} 922) rotate(${-(1900 - x) * 0.64})`} stroke={INKY} strokeWidth={6}>
              <circle r={88} fill="#2f2a33" />
              <circle r={62} fill="#f6f0e4" strokeWidth={4} />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <path key={i} d="M0 0V-60" stroke="#8d99a5" strokeWidth={8} transform={`rotate(${i * 60})`} />
              ))}
              <circle r={20} fill="url(#oBrassV)" strokeWidth={4} />
            </g>
          </g>
        );
      })()}
    </World>
  );
  const sits = () => (
    <World id="library" v={shake(cam(t, [[he, 860, 640, 1.5], [he + 0.9, 860, 640, 1.3], [holds + 0.4, 860, 560, 1.25], [wd(12, 'heavy'), 860, 520, 1.5], [asks + 0.4, 900, 540, 1.3]]), t, he + 0.35, 10)}>
      <Spinner t={t} th={0} out={t > holds} mood={t > holds + 0.3 && t < holds + 1.4 ? 'strain' : 'calm'} mu={0.4} />
      {t > holds && t < holds + 0.5 && [540, 1080].map((x) => <Sparks key={x} t={t} n={5} x={x} y={470} w={130} h={120} r={22} />)}
      <Actor t={t} id="cone" x={1310} y={1040} m={345} mood="calm" lx={-0.8} sh={1} />
    </World>
  );
  const above = () => {
    const z = kf(t, [[asks, 1.15], [T0 + 1, 1.0], [pulls, 1.08]]),
      cx = 900,
      cy = 520,
      S = 410 * z,
      th = (-TH(Math.min(t, T0 + 0.45)) * Math.PI) / 180,
      off = pr(t, T0 + 0.5, T0 + 1.1),
      gx = cx + mix(0.85 * Math.cos(th), 1.06, off) * S,
      gy = cy + mix(0.12 - 0.85 * Math.sin(th), 0.36, off) * S;
    return (
      <g>
        <Parquet x={cx} y={cy} z={z} />
        <TopChair t={t} x={cx} y={cy} S={S} r={0.85} th={TH(t)} trail={cl((t - T0) * 60, 0, 70)} />
        <TopGirl x={gx} y={gy} a={-90} S={S} t={t} />
        {t > T0 - 0.2 && t < T0 + 0.75 && <Push x={gx + 0.2 * S} y={gy} l={120} a={-90} c={SUN} w={32} o={during(t, T0 - 0.2, T0 + 0.75, 0.12)} />}
        {t > wd(12, 'round') - 0.2 && <Turn x={cx} y={cy} r={S * 1.14} a0={-40} a1={-190} p={pr(t, wd(12, 'round') - 0.2, wd(12, 'goes') + 0.4)} w={30} />}
      </g>
    );
  };
  const fast = () => {
    const w = pr(t, PULL + 0.3, who + 0.2);
    return (
      <World id={w > 0.6 ? 'library_blur' : 'library'} v={cam(t, [[pulls, 880, 560, 1.3], [PULL + 0.5, 880, 560, 1.42], [who, 900, 560, 1.12], [LE(12) + 0.8, 880, 560, 1.18]])}>
        <Spinner t={t} th={TH(t) - 180} out={t < PULL + 0.25} mood={t > who ? 'laugh' : t > PULL ? 'shock' : 'calm'} mu={0.9} trail={pr(t, pulls, pulls + 0.4) * 0.8} />
        <Papers t={t} o={w} />
        <Actor t={t} id="cone" x={1480} y={1045} m={345} mood={t > who ? 'happy' : 'calm'} lx={-0.8} sh={1} a={-1.5 * w} />
      </World>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="12" s={[[0, think], [he, sits, 'slide'], [asks, above, 'up'], [pulls, fast, 'iris', 900, 520]]} />
      {t > who && <Streaks t={t} n={18} o={0.4 * pr(t, who, who + 0.2)} y0={260} y1={900} />}
      <Bell t={t} a={bell} b={thk + 0.4} n={3} x={1400} y={270} s={1.05} />
      <Card t={t} a={wd(12, 'Slowly')} b={pulls + 0.1} x={1610} y={250} s={80}>
        slowly
      </Card>
      <Pop t={t} a={who} x={960} y={170} s={190} c={GOLD} r={-3}>
        Whoosh!
      </Pop>
    </g>
  );
};

/* 13  Nobody pushed him. So who made him faster? ... Arms out, slow. Arms in, fast. */
const TileBlock: React.FC<{t: number; x: number; y: number; q: number; p: number}> = ({t, x, y, q, p}) => (
  <g>
    {[...Array(10)].map((_, i) => {
      // five wide and two high turns into two wide and five high: the same ten tiles
      const c0 = i % 5,
        r0 = Math.floor(i / 5),
        c1 = i % 2,
        r1 = Math.floor(i / 2),
        k = pr(p, (i / 10) * 0.45, 0.55 + (i / 10) * 0.45),
        sneaky = i === 4 && p <= 0 ? Math.max(0, sn(t, 3.4)) * 0 : 0;
      return <Tile key={i} x={x + mix(c0, c1, k) * q + sneaky} y={y - (mix(r0, r1, k) + 1) * q - Math.sin(k * Math.PI) * 40} w={q} h={q} who="blue" />;
    })}
  </g>
);
const S13: React.FC<T> = ({t}) => {
  const who = WHO - 0.05,
    alm = wd(13, 'Almost') - 0.1,
    ang = wd(13, 'angular') - 0.35,
    cannot = wd(13, 'cannot'),
    cl1 = wd(13, 'closer') - 0.1,
    up = wd(13, 'speed') - 0.2,
    out = wd(13, 'Arms') - 0.3,
    o2 = wd(13, 'out'),
    in2 = wd(13, 'in');
  const f = Math.min(t, who);
  const room = () => {
    const v = cam(t, [[L(13) - 0.4, 960, 560, 1.05], [wd(13, 'pushed'), 1330, 640, 1.6], [who - 0.1, 1330, 640, 1.65], [who + 0.4, 900, 560, 1.25], [alm + 0.5, 900, 560, 1.15], [ang, 880, 560, 1.25]]),
      s = (t - who) * 2.4,
      sx = 860 + Math.cos(s) * 330,
      sy = 620 + Math.sin(s * 1.5) * 190,
      so = during(t, who + 0.15, ang + 0.4);
    return (
      <World id="library" v={v}>
        <Spinner t={f} th={t < who ? TH(f) - 180 : TH(who) - 180 - ((((TH(who) - 180) % 360) + 360) % 360) * pr(t, who, who + 0.25, eo)} out={false} mood={t < who ? 'laugh' : 'shock'} mu={0.8} trail={0.8 * (1 - pr(t, who, who + 0.3))} />
        <Actor t={t} id="cone" x={1370} y={1045} m={345} mood="kind" lx={t > who - 0.4 ? -0.8 : 0} a={sn(t, 0.7) * 1.2 * during(t, wd(13, 'Nobody'), who)} sh={1} />
        {so > 0 && (
          <g opacity={so} transform={`translate(${sx} ${sy})`}>
            <path d="M74 74L150 150" stroke={INKY} strokeWidth={34} strokeLinecap="round" />
            <path d="M74 74L150 150" stroke="url(#oBrass)" strokeWidth={24} strokeLinecap="round" />
            <circle r={104} fill="#dff4ff" opacity={0.35} />
            <circle r={104} fill="none" stroke={INKY} strokeWidth={26} />
            <circle r={104} fill="none" stroke="#e3ab3c" strokeWidth={17} />
            <path d="M-66 -30Q-46 -70 -8 -76" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />
          </g>
        )}
      </World>
    );
  };
  const shut = pr(t, cl1, up + 0.3),
    th = spun(t, [[ang, 144], [cl1, 144], [up + 0.3, 360]]),
    R = mix(560, 224, shut);
  const book = (q: number) => {
    const g = ((-th + q) * Math.PI) / 180,
      x = 958 + Math.cos(g) * R,
      y = 400 + Math.sin(g) * R * 0.24,
      s = 1 + 0.28 * Math.sin(g);
    return {
      z: Math.sin(g),
      el: (
        <Book key={q} x={x} y={y} s={s * 1.25} />
      ),
    };
  };
  const brass = () => {
    const B = [book(0), book(180)],
      trail = (front: boolean) => <path d={`M${958 - R} 400A${R} ${R * 0.24} 0 0 ${front ? 0 : 1} ${958 + R} 400`} stroke="#fff" strokeWidth={26} opacity={0.6} fill="none" />;
    const v = cam(t, [[ang, 960, 480, 1.2], [cannot, 960, 540, 1.04], [cl1, 960, 540, 1.06], [up + 0.4, 960, 572, 1.08], [out + 0.4, 960, 576, 1.1]]);
    const q = 62;
    return (
      <Brass
        t={t}
        v={v}
        behind={
          <g>
            {trail(false)}
            {B.filter((b) => b.z < 0).map((b) => b.el)}
          </g>
        }
      >
        {trail(true)}
        {B.filter((b) => b.z >= 0).map((b) => b.el)}
        <g transform="translate(958 0)">
          <Dist a={[0, 600]} b={[R, 600]} w={12} />
        </g>
        {t > cannot - 0.3 && (
          <g transform={`translate(0 ${(1 - popIn(t, cannot - 0.3, 0.4)) * 500})`}>
            <rect x={300} y={606} width={470} height={426} rx={26} fill={CREAM} stroke={INKY} strokeWidth={6} />
            <TileBlock t={t} x={430} y={960} q={q} p={shut} />
            <Dist a={[430, 978]} b={[430 + mix(5, 2, shut) * q, 978]} w={9} />
            <Dist a={[412, 960]} b={[412, 960 - mix(2, 5, shut) * q]} w={9} c={WINE} />
            <Txt x={430 + mix(2.5, 1, shut) * q} y={1016} s={30} c={BLUE}>
              SPREAD
            </Txt>
            <g transform={`translate(392 ${960 - mix(1, 2.5, shut) * q}) rotate(-90)`}>
              <Txt x={0} y={0} s={30} c={WINE}>
                SPIN
              </Txt>
            </g>
          </g>
        )}
      </Brass>
    );
  };
  const om = spun(t, [[out, 360], [o2, 360], [o2 + 0.6, 144], [in2, 144], [in2 + 0.6, 360]]),
    r = kf(t, [[o2, 0.34], [o2 + 0.6, 0.85], [in2, 0.85], [in2 + 0.6, 0.34]]);
  const top = () => (
    <g>
      <Parquet x={1190} y={540} z={kf(t, [[out, 1.15], [o2, 1.0], [LE(13) + 0.6, 1.08]])} />
      <TopChair t={t} x={1190} y={540} S={420} r={r} th={-om - 40} trail={mix(120, 60, cl((r - 0.34) / 0.51))} />
      <Turn x={1190} y={540} r={478} a0={-30} a1={-150} w={r > 0.6 ? 22 : 40} c={r > 0.6 ? BLUE : WINE} />
    </g>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} id="13" s={[[0, room], [ang, brass, 'iris', 860, 500], [out, top, 'up']]} />
      {t > who && t < ang && (
        <g transform={`translate(190 170) scale(${popIn(t, who)})`} fill="#fff" stroke={INKY} strokeWidth={9} strokeLinejoin="round">
          <rect x={-62} y={-80} width={46} height={160} rx={6} />
          <rect x={16} y={-80} width={46} height={160} rx={6} />
        </g>
      )}
      <Card t={t} a={who + 0.35} b={alm} x={960} y={150} s={90} c={WINE} fg="#fff">
        No push here…
      </Card>
      <Card t={t} a={alm + 0.1} b={ang + 0.2} x={960} y={150} s={84} c={WINE} fg="#fff">
        almost no torque
      </Card>
      <Card t={t} a={alm + 0.5} b={ang + 0.2} x={400} y={985} s={44}>
        FRICTION LEFT OUT
      </Card>
      <Pop t={t} a={ang + 0.3} b={out + 0.1} x={960} y={130} s={112} c={GOLD}>
        ANGULAR MOMENTUM
      </Pop>
      <Card t={t} a={cannot} b={out + 0.1} x={1430} y={790} s={62}>
        always 10 tiles
      </Card>
      <Card t={t} a={cannot + 0.35} b={out + 0.1} x={1430} y={905} s={38}>
        moment of inertia × angular speed
      </Card>
      <Card t={t} a={o2 - 0.1} b={in2 - 0.15} x={350} y={430} s={74} c={BLUE} fg="#fff">
        arms out: slow
      </Card>
      <Card t={t} a={o2 + 0.4} b={in2 - 0.15} x={350} y={575} s={50}>
        24 turns a minute
      </Card>
      <Card t={t} a={in2 + 0.2} x={350} y={430} s={74} c={WINE} fg="#fff">
        arms in: fast
      </Card>
      <Card t={t} a={in2 + 0.6} x={350} y={575} s={50}>
        60 turns a minute
      </Card>
    </g>
  );
};

/* 14  He does it eleven times, and then he has to lie down ... He won it with where he put things. */
const S14: React.FC<T> = ({t}) => {
  const el = wd(14, 'eleven'),
    then = wd(14, 'then') - 0.15,
    lie = wd(14, 'lie') + 0.15,
    smile = wd(14, 'smiling') - 0.35,
    three = wd(14, 'three') - 0.2,
    his = wd(14, 'his') - 0.05,
    str = wd(14, 'strength'),
    won = wd(14, 'where') - 0.45,
    put = wd(14, 'put') - 0.1;
  const from = L(14) - 0.2,
    n = Math.min(11, 1 + Math.floor(pr(t, from, el + 0.9, lin) * 10.99));
  const eyes = () => {
    const x = 960 + (t - from) * 2300,
      v: View = {cx: 960, cy: 540, z: 1.06};
    return (
      <g>
        <Roll id="library_blur" x={-x} v={v} d={0.5} />
        {[0, 1].map((i) => {
          const q = ((((t - from) * 2300 + i * 1900) % 3800) + 3800) % 3800;
          return (
            <g key={i}>
              {i === 0 ? <Actor t={t} id="cone" x={q - 500} y={1180} m={640} mood="kind" /> : <Pigeon t={t} x={q - 500} y={760} s={2.6} fly={1} />}
              <path d={`M${q - 1000} 640H${q - 760}M${q - 1060} 760H${q - 740}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
            </g>
          );
        })}
        <Streaks t={t} n={16} o={0.35} />
      </g>
    );
  };
  const wob = Math.sin((t - then) * 7) * 13 * (1 - pr(t, lie - 0.3, lie)),
    walk = pr(t, then, lie - 0.15, lin),
    fall = pr(t, lie - 0.15, lie + 0.12, ei),
    down = t > lie - 0.15;
  const SX = 1080,
    SY = 1016;
  const lying = (mood: 'dizzy' | 'happy') => {
    const y = mix(SY - 330, SY - 152, fall) - Math.max(0, Math.sin(cl((t - lie - 0.12) / 0.35) * Math.PI)) * 30;
    return (
      <g>
        <Sofa x={SX} y={SY} S={262} />
        <Actor t={t} id="astride" at={[190, 700]} x={SX + 90} y={y} m={300} a={-90} mood={mood === 'happy' ? 'happy' : 'shock'} mu={mood === 'happy' ? 0.7 + 0.3 * sn(t, 1.2) : -0.6} />
      </g>
    );
  };
  const sofa = () => (
    <World id="library" v={shake(cam(t, [[then, 760, 640, 1.35], [lie - 0.3, 960, 660, 1.3], [lie + 0.6, 980, 700, 1.45]]), t, lie + 0.12, 18)}>
      {!down && <Sofa x={SX} y={SY} S={262} />}
      {!down ? (
        <Actor t={t} id="proud" x={mix(330, 800, walk) + Math.sin((t - then) * 6) * 40} y={1030 + Math.cos((t - then) * 6) * 22} m={300} a={wob} mood="shock" mu={-0.7} sh={1} />
      ) : (
        lying('dizzy')
      )}
      <Dizzy t={t} x={down ? SX - 250 : mix(330, 800, walk) + wob * 7} y={down ? SY - 290 : 440} r={down ? 90 : 84} />
      <Poof t={t} a={lie + 0.12} x={SX} y={SY - 120} r={230} n={14} c="#fff3da" />
      <Actor t={t} id="cone" x={1500} y={1052} m={330} mood="calm" lx={-0.9} sh={1} />
    </World>
  );
  const happy = () => (
    <World id="library" v={cam(t, [[smile, 850, 800, 2.6], [three, 880, 780, 2.2], [his + 0.5, 900, 760, 1.9]])}>
      {lying('happy')}
      {t > his && <Sparks t={t} n={9} x={690} y={640} w={420} h={200} r={16} />}
    </World>
  );
  const why = () => {
    const r0 = mix(0.85, 0.34, pr(t, put, put + 0.6)),
      th = -spun(t, [[str, 144], [put, 144], [put + 0.6, 360]]);
    return (
      <g>
        <Parquet x={1190} y={540} z={kf(t, [[won, 1.12], [won + 1, 1], [LE(14) + 0.8, 1.06]])} />
        <TopChair t={t} x={1190} y={540} S={420} r={r0} th={th} trail={mix(120, 60, (r0 - 0.34) / 0.51)} />
        <circle cx={1190} cy={540} r={r0 * 420} fill="none" stroke="#fff" strokeWidth={14} />
        <circle cx={1190} cy={540} r={r0 * 420} fill="none" stroke={BLUE} strokeWidth={8} strokeDasharray="22 14" />
        <Dist a={[1190, 540]} b={[1190 + r0 * 420, 540]} w={13} />
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="14" s={[[0, eyes], [then, sofa, 'cut'], [smile, happy, 'iris', 960, 640], [won, why, 'up']]} />
      {t < then + 0.1 && (
        <g transform={`translate(960 270) scale(${1 + 0.16 * Math.max(0, 1 - ((t * 5) % 1) * 2)})`}>
          <rect x={-190} y={-150} width={380} height={300} rx={50} fill={WINE} stroke={INKY} strokeWidth={8} />
          <Txt x={0} y={88} s={250} c={GOLD}>
            {String(n)}
          </Txt>
        </g>
      )}
      {t > three && t < str + 0.15 && (
        <g opacity={during(t, three, str + 0.15, 0.2)}>
          {[1, 2, 3].map((k, i) => {
            const on = k < 3 || t > his;
            return (
              <g key={k} transform={`translate(${520 + i * 440} 190) scale(${popIn(t, three + i * 0.08, 0.3)})`}>
                <rect x={-195} y={-110} width={390} height={220} rx={28} fill={!on ? CREAM : k < 3 ? SUN : WINE} stroke={INKY} strokeWidth={7} />
                <Txt x={0} y={-24} s={48} c={on && k === 3 ? '#fff' : INKY}>
                  {`ROUND ${k}`}
                </Txt>
                <Txt x={0} y={66} s={80} c={on && k === 3 ? '#ffd23c' : INKY}>
                  {k < 3 ? 'HERS' : on ? 'HIS' : '?'}
                </Txt>
              </g>
            );
          })}
        </g>
      )}
      {t > str && t < won + 0.05 && (
        <g transform={`translate(${mix(1560, 2100, pr(t, won - 0.3, won, ei))} ${mix(-100, 520, pr(t, str, str + 0.25, ei))}) rotate(8)`}>
          <Iron x={0} y={0} s={2.1} />
          <path d="M-190 -330L190 40M190 -330L-190 40" stroke="#fff" strokeWidth={52} strokeLinecap="round" pathLength={1} strokeDasharray={`${pr(t, str + 0.3, str + 0.6)} 2`} opacity={t > str + 0.3 ? 1 : 0} />
          <path d="M-190 -330L190 40M190 -330L-190 40" stroke={WINE} strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={`${pr(t, str + 0.3, str + 0.6)} 2`} opacity={t > str + 0.3 ? 1 : 0} />
        </g>
      )}
      <Card t={t} a={won + 0.3} x={350} y={500} s={54} c={BLUE} fg="#fff">
        where he put things
      </Card>
    </g>
  );
};

/* 15  So, remember the order. Force does not turn things. Torque does ... how far from the axis? */
const S15: React.FC<T> = ({t}) => {
  const force = wd(15, 'Force') - 0.1,
    tq = wd(15, 'Torque') - 0.05,
    eq = wd(15, 'Equal') - 0.2,
    still = wd(15, 'still'),
    no = wd(15, 'No') - 0.2,
    keep = wd(15, 'keeps'),
    dont = wd(15, 'Do') - 0.05,
    hard = wd(15, 'hard'),
    ask = wd(15, 'Ask', 2) - 0.1,
    far = wd(15, 'far'),
    axis = wd(15, 'axis');
  const plan = () => {
    const slide = pr(t, tq - 0.35, tq + 0.05),
      phi = -swing((t - tq) * 6.5, 80),
      d = mix(0, 0.8, slide) * PM,
      hit = Math.abs(sn(t, 0.36)) * 10 * (1 - slide);
    return (
      <Plan
        t={t}
        v={cam(t, [[L(15) - 0.4, 960, 600, 1.25], [force + 0.4, 960, 640, 1.65], [tq - 0.2, 960, 660, 1.55], [eq, 1000, 640, 1.3]])}
        phi={phi}
        him={
          <g opacity={1 - pr(t, force - 0.35, force)}>
            <TopMan x={-0.028 * PM} y={0.07 * PM} a={0} S={PM} t={t} lean={1} />
          </g>
        }
        her={
          <g opacity={1 - pr(t, force - 0.35, force)}>
            <TopGirl x={0.028 * PM} y={0.8 * PM} a={180} S={PM} t={t} />
          </g>
        }
      >
        <g transform={`rotate(${phi} ${PIN[0]} ${PIN[1]})`}>
          <Push x={PIN[0] - 190 - 10 + hit} y={PIN[1] + d} l={180} a={0} c={WINE} w={34} o={pr(t, force - 0.3, force)} />
          {slide > 0.05 && <Dist a={[PIN[0] + 46, PIN[1]]} b={[PIN[0] + 46, PIN[1] + d]} w={11} />}
        </g>
        <circle cx={PIN[0]} cy={PIN[1]} r={11} fill={BLUE} stroke="#fff" strokeWidth={5} />
        {phi < -4 && <Turn x={PIN[0]} y={PIN[1]} r={330} a0={82} a1={20} p={pr(t, tq + 0.3, tq + 0.9)} w={26} c={SUN} />}
      </Plan>
    );
  };
  const garden = () => (
    <Garden t={t} v={cam(t, [[eq, 960, 600, 1.35], [still, 980, 600, 1.16], [no + 0.3, 980, 590, 1.2]])} a={0} him={0.5} her={2} hm="happy" gm="happy" mu={0.9} bubble>
      <Weight p={seat(-0.5, 0, 0.02)} kg={120} c={WINE} />
      <Weight p={seat(2, 0, 0.02)} kg={30} c={SUN} />
      <Turn x={960} y={772} r={390} a0={-60} a1={-165} p={pr(t, eq + 0.1, eq + 0.6)} w={34} />
      <Turn x={960} y={772} r={390} a0={-120} a1={-15} p={pr(t, eq + 0.1, eq + 0.6)} c={SUN} w={34} />
    </Garden>
  );
  const shut = pr(t, no + 0.5, keep, eio) * (1 - pr(t, wd(15, 'momentum') + 0.1, dont + 0.1, eio)),
    th = spun(t, [[no, 144], [no + 0.5, 144], [keep, 360], [wd(15, 'momentum') + 0.1, 360], [dont + 0.1, 144]]);
  const brass = () => {
    const R = mix(560, 224, shut),
      B = [0, 180].map((q) => {
        const g = ((-th + q) * Math.PI) / 180;
        return {z: Math.sin(g), el: <Book key={q} x={958 + Math.cos(g) * R} y={560 + Math.sin(g) * R * 0.24} s={1.4 * (1 + 0.28 * Math.sin(g))} />};
      }),
      ring = (f: boolean) => <path d={`M${958 - R} 560A${R} ${R * 0.24} 0 0 ${f ? 0 : 1} ${958 + R} 560`} stroke="#fff" strokeWidth={26} opacity={0.6} fill="none" />;
    return (
      <Brass
        t={t}
        v={cam(t, [[no, 960, 560, 1.15], [keep, 960, 560, 1.04], [dont + 0.4, 960, 560, 1.12]])}
        behind={
          <g>
            {ring(false)}
            {B.filter((b) => b.z < 0).map((b) => b.el)}
          </g>
        }
      >
        {ring(true)}
        {B.filter((b) => b.z >= 0).map((b) => b.el)}
      </Brass>
    );
  };
  const lobby = () => {
    const a = pj(LOBBY, 0, 0, 0),
      b = pj(LOBBY, 0, 0, 0.8);
    return (
      <Lobby
        t={t}
        v={cam(t, [[dont, 900, 700, 1.35], [hard, 880, 690, 1.45], [ask, 1060, 700, 1.4], [axis, 1110, 720, 1.55], [LE(15) + 0.8, 1110, 720, 1.62]])}
        him={<Him t={t} mood={t < ask ? 'strain' : 'think'} mu={0} j={t < ask ? 1 : 0} />}
        her={<Her t={t} mood="kind" />}
      >
        {t > far - 0.2 && <Dist a={[a[0], a[1] + 22]} b={[b[0], b[1] + 22]} p={pr(t, far - 0.2, far + 0.35)} w={14} />}
        <path d={`M${a[0]} 40V${a[1]}`} stroke={BLUE} strokeWidth={9} strokeDasharray="26 16" opacity={pr(t, axis - 0.2, axis + 0.1)} />
      </Lobby>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="15" s={[[0, plan], [eq, garden, 'slide'], [no, brass, 'iris', 960, 560], [dont, lobby, 'cut']]} />
      <Card t={t} a={force} b={tq - 0.2} x={440} y={150} s={96} c={WINE} fg="#fff">
        force only
      </Card>
      <Card t={t} a={tq} b={eq + 0.1} x={440} y={150} s={112} c={BLUE} fg="#fff">
        TORQUE
      </Card>
      <Pop t={t} a={wd(15, 'moments') - 0.2} b={no + 0.1} x={960} y={125} s={112} c={GOLD}>
        equal moments: still
      </Pop>
      <Card t={t} a={no + 0.15} b={dont - 0.08} x={480} y={170} s={90} c={WINE} fg="#fff">
        no torque
      </Card>
      <Card t={t} a={keep} b={dont - 0.08} x={1290} y={170} s={62} c={BLUE} fg="#fff">
        same angular momentum
      </Card>
      <Pop t={t} a={hard - 0.15} b={ask} x={520} y={190} s={130} c="#fff">
        how hard?
      </Pop>
      <Pop t={t} a={far - 0.15} x={960} y={150} s={124} c={GOLD}>
        how far from the axis?
      </Pop>
    </g>
  );
};

/* 16  Time to go home. At the front door ... one finger on the far edge, at a perfect right angle, and pushes. Nothing. */
const S16: React.FC<T> = ({t}) => {
  const front = wd(16, 'front'),
    sh = wd(16, 'shoulder'),
    puts = wd(16, 'puts') - 0.3,
    fin = wd(16, 'finger'),
    edge = wd(16, 'edge') - 0.15,
    ang = wd(16, 'angle') - 0.25,
    push = wd(16, 'pushes') - 0.05,
    nil = wd(16, 'Nothing') - 0.05;
  const come = pr(t, L(16) - 0.35, front, eo),
    step = (1 - come) * Math.abs(Math.sin(t * 7)) * 12;
  const hall = () => {
    const lean = 13 * during(t, wd(16, 'not') - 0.2, sh + 0.25, 0.3);
    return (
      <Front t={t} v={cam(t, [[L(16) - 0.4, 960, 600, 1.05], [front + 0.4, 930, 660, 1.35], [sh, 860, 660, 1.55]])}>
        <Actor t={t} id="cone" x={mix(1500, 1160, come)} y={1030 - step} m={270} mood="calm" lx={-0.7} sh={1} />
        <Actor t={t} id="proud" x={mix(300, 730, come) + lean * 1.4} y={1022 - step} m={266} a={lean} mood={t > sh ? 'smug' : lean > 5 ? 'think' : 'happy'} mu={0.7} sh={1} />
      </Front>
    );
  };
  const G = PORCH,
    U = 0.79,
    tip = onLeaf(G, 0, U, 1.515, 0.03);
  const f = Math.min(t, nil),
    press = pr(f, push, push + 0.3) * 5,
    reach = 1 - pr(t, puts + 0.1, fin + 0.15);
  const side = () => {
    const z = kf(t, [[puts, 1.35], [fin, 1.45], [edge, 2.1], [push, 2.0], [nil, 1.45], [LE(16) + 1, 1.52]]),
      cx = kf(t, [[puts, 620, ], [edge, 730], [push, 720], [nil, 625]]),
      cy = kf(t, [[puts, 660], [edge, 520], [push, 520], [nil, 650]]);
    const a = onLeaf(G, 0, 0, 1.75, 0.03),
      b = onLeaf(G, 0, U, 1.75, 0.03);
    return (
      <World id="porch" v={safe({cx, cy, z})}>
        <Actor t={t} id="cone" x={60} y={1080} m={330} mood={t > nil + 0.5 ? 'kind' : 'calm'} lx={0.8} sh={1} />
        {[-0.02, 0.86].map((u) => (
          <polygon key={u} points={[[0, 0], [0, 2.62], [0.05, 2.62], [0.05, 0]].map(([du, y]) => onLeaf(G, 0, u + (u > 0 ? du : -du), y, -0.03).join(',')).join(' ')} fill="url(#oBrass)" stroke={INKY} strokeWidth={4} />
        ))}
        <Leaf g={G} phi={0} h={2.55} look="glass" sign="front" />
        <Actor t={f} id="finger" at={HTIP} x={tip[0] - reach * 150 + press} y={tip[1]} m={scaleAt(G, U)} mood={t > nil + 0.35 ? 'shock' : 'smug'} mu={t > nil + 0.35 ? -0.3 : 0.9} lx={t > nil + 0.7 ? 1 : undefined} sh={1} />
        {t > edge && t < push && <Dist a={a} b={b} p={pr(t, edge, edge + 0.4)} w={8} />}
        {t > ang && t < nil && <Corner x={tip[0] + 3} y={tip[1] + 6} s={26} a={90} p={popIn(t, ang, 0.3)} />}
        {t > push && t < nil && <Push x={tip[0] - 190} y={tip[1] - 62} l={176} a={0} c={WINE} w={24} o={pr(t, push, push + 0.15)} />}
      </World>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="16" s={[[0, hall], [puts, side, 'cut']]} />
      {[
        [fin, 'one finger'],
        [edge, 'far edge'],
        [ang, 'right angle'],
      ].map(([a, w], i) => (
        <g key={i}>
          <Card t={t} a={a as number} b={nil} x={1580} y={250 + i * 150} s={76} c={i === 1 ? BLUE : CREAM} fg={i === 1 ? '#fff' : INKY}>
            {w as string}
          </Card>
          {t < nil - 0.1 && (
            <g transform={`translate(${1235} ${250 + i * 150}) scale(${popIn(t, (a as number) + 0.12)})`}>
              <circle r={46} fill="#2f9e5b" stroke={INKY} strokeWidth={5} />
              <path d="M-21 2L-6 18L22 -16" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </g>
      ))}
      <Pop t={t} a={nil} x={1400} y={300} s={150} c="#fff">
        Nothing.
      </Pop>
    </g>
  );
};

/* 17  She lifts one finger, and points at a small sign. It says: Pull. */
const S17: React.FC<T> = ({t}) => {
  const lifts = wd(17, 'lifts') - 0.25,
    sign = wd(17, 'small') - 0.2,
    says = wd(17, 'says') - 0.3,
    pull = wd(17, 'Pull') - 0.05,
    open = LE(17) + 0.05,
    rec = LE(17) + 1.5,
    end = rec + 5.6;
  const PT: P = [15, 14],
    CX = 932;
  const door = () => {
    const o = 78 * pr(t, open, open + 0.9, eio),
      up = pr(t, lifts, lifts + 0.25);
    return (
      <Front t={t} open={o} ting={t > pull ? Math.exp(-(t - pull) * 4) * Math.cos((t - pull) * 22) : 0} v={shake(cam(t, [[L(17) - 0.4, 940, 680, 1.45], [lifts + 0.5, 980, 680, 1.6], [sign + 0.3, 1010, 640, 2.7], [says + 0.3, 1000, 645, 4.2], [pull + 0.4, 1000, 645, 4.4], [open + 0.5, 960, 660, 1.3], [rec + 0.5, 960, 640, 1.2]]), t, pull, 8)}>
        {o > 20 && (
          <g opacity={pr(t, open + 0.3, open + 0.9)}>
            <Rays x={960} y={400} r={900} c="#fff" o={0.28} />
          </g>
        )}
        <Actor t={t} id="proud" x={650} y={1026} m={266} mood={t > pull ? 'shock' : 'worry'} mu={t > pull ? -0.9 : 0} lx={0.8} sh={1} />
        {up < 0.5 ? <Actor t={t} id="cone" x={1168} y={1000} m={258} mood="calm" lx={-0.8} sh={1} /> : <Actor t={t} id="point" at={PT} x={1032 + o * 0.6} y={641} m={264} mood={t > open ? 'laugh' : 'kind'} sh={1} />}
        {t > pull && t < open + 0.2 && <Sparks t={t} n={8} x={930} y={600} w={120} h={80} r={9} />}
      </Front>
    );
  };
  // the last joke: one drop falls after four minutes, on his polished shoe
  const drop = () => {
    const q = Math.max(0, t - end - 0.45),
      y0 = 742,
      y = y0 + 900 * q * q,
      floor = 978,
      hit = y > floor;
    return (
      <World id="forecourt" v={cam(t, [[end, 940, 690, 1.5], [end + 2, 940, 720, 1.66]])}>
        <Actor t={t} id="proud" x={1030} y={1016} m={330} mood={hit ? 'shock' : 'happy'} mu={hit ? -0.8 : 0.8} ly={hit ? 1 : 0} lx={hit ? -0.6 : 0} sh={1} />
        <Actor t={t} id="cone" x={840} y={1040} m={330} mood={hit ? 'happy' : 'calm'} sh={1} />
        {!hit && t > end + 0.2 && <path d={`M${CX} ${y - 22}C${CX + 4} ${y - 8} ${CX + 13} ${y - 2} ${CX + 13} ${y + 6}A13 13 0 0 1 ${CX - 13} ${y + 6}C${CX - 13} ${y - 2} ${CX - 4} ${y - 8} ${CX} ${y - 22}Z`} fill="#f58fb0" stroke={INKY} strokeWidth={3.5} />}
        {hit && <path d={`M${CX - 26} ${floor + 6}q6 -16 20 -13q8 -9 20 1q16 2 10 13q-24 9 -50 -1`} fill="#f58fb0" stroke={INKY} strokeWidth={3} />}
        {hit && <Poof t={t} a={end + 0.45 + Math.sqrt((floor - y0) / 900)} x={CX} y={floor} r={36} n={6} c="#f9b4c9" />}
      </World>
    );
  };
  return (
    <g>
      <Paint />
      <Shots t={t} id="17" s={[[0, door], [end, drop, 'iris', 960, 760]]} />
      {t < end + 0.5 && (
        <g opacity={1 - pr(t, end - 0.1, end + 0.15)}>
          <Recap t={t} a={rec} rows={['TORQUE = FORCE × DISTANCE FROM THE AXIS', 'AT A RIGHT ANGLE, TORQUE IS LARGEST', 'EQUAL AND OPPOSITE MOMENTS BALANCE', 'NO TORQUE: ANGULAR MOMENTUM STAYS THE SAME']} />
        </g>
      )}
      <Pop t={t} a={pull} b={open + 0.4} x={960} y={190} s={230} c={GOLD}>
        PULL
      </Pop>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [WINE, 960, 620]},
  {C: S2, k: 'zoom'},
  {C: S3, k: 'dis'},
  {C: S4, from: [SUN, 1100, 600]},
  {C: S5, k: 'cut'},
  {C: S6, k: 'dis'},
  {C: S7, k: 'zoom'},
  {C: S8, k: 'cut'},
  {C: S9, from: [WINE, 960, 540]},
  {C: S10, k: 'cut'},
  {C: S11, k: 'cut'},
  {C: S12, from: [SUN, 960, 540]},
  {C: S13, k: 'cut'},
  {C: S14, k: 'zoom'},
  {C: S15, from: [BLUE, 960, 540]},
  {C: S16, k: 'dis'},
  {C: S17, k: 'cut'},
];
