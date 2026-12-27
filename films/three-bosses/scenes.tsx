// "Three Bosses and One Horse". One scene per line of script.txt. People stand in the paintings, in the pixels of the paintings.
import React from 'react';
import {Confetti, Glow, L, LE, Motes, Pic, Place, Poof, Pop, Rays, Recap, Spark, Sparks, Streaks, back, cl, eio, ei, eo, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene} from '@kit';
import {Actor, BLUE, COL, CREAM, Fellow, fellowHand, GOLD, HAND, Horse, K, NAVY, PINK, VIOLET, cam, during, fix, horseSpot, lin, popIn, spot, type Feel, type Who} from './cast';
import {BEAM, Badge, Basket, Book, Bowl, Brass, Car, Clock, Defs, Drum, FOREMEN, Fayol, Hat, Hooks, Jalebi, Ladder, Lawn, MiniMap, MoveCard, Note, Num, Pan, Petals, Plate, Puffs, Ribbon, Samosa, Shears, Slip, Steam, Stool, Strand, Title, TopHer, TopHorse, Tube, Txt, Van, Vase, Watch, Yarn, crossings, garlands, hookOf, hookX, line, minuteAt, pathPts, walkAt} from './props';

type T = {t: number};
const GB: P = [300, 538], // the hand Guests holds in front of him
  FB: P = [623, 737]; // the lower hand of Food
/** slides in from the side with a lean, overshoots, settles: [offset, lean, squash] */
const slide = (t: number, a: number, from: number) => {
  const p = t < a ? 0 : pr(t, a, a + 0.5, (x) => 1 - Math.pow(1 - x, 3) * Math.cos(x * 6.2));
  return {dx: (1 - p) * from, a: (1 - p) * (from > 0 ? -14 : 14) * (p > 0.02 ? 1 : 0), sq: p > 0.6 ? Math.sin(cl((p - 0.6) / 0.4) * Math.PI) * 0.4 : 0};
};
const jolt = (t: number, a: number, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI * 3) * (1 - (t - a) / d));
const Dash: React.FC<{t: number; a: number; d?: number; y: number; gh: number; dir?: 1 | -1; feel?: Feel}> = ({t, a, d = 0.85, y, gh, dir = 1, feel = 'keen'}) => {
  if (t < a || t > a + d) return null;
  const q = (t - a) / d,
    x = dir > 0 ? mix(-500, 2420, q) : mix(2420, -500, q),
    hop = Math.abs(Math.sin(t * 15)) * 24;
  return (
    <g>
      <Puffs t={t} x={x} y={y - 10} dir={dir} s={1.5} />
      <Actor t={t} id="run" x={x} y={y - hop} gh={gh} flip={dir < 0} feel={feel} lx={0.6} shadow={false} />
    </g>
  );
};

/* 0 — bring it, hide it, do not move it */
const S0: React.FC<T> = ({t}) => {
  const g = wd(0, 'Bring'), h = wd(0, 'Hide'), d = wd(0, 'Do'), three = wd(0, 'Three'), one = wd(0, 'one'), which = wd(0, 'Which');
  let v = cam(t, [[0.1, 1130, 455, 1.6], [g + 0.75, 560, 520, 1.34], [h - 0.15, 600, 520, 1.36], [h + 0.4, 1240, 510, 1.34], [d - 0.05, 1260, 510, 1.36], [d + 0.45, 1330, 505, 1.3], [three - 0.15, 1330, 505, 1.32], [three + 0.45, 960, 540, 1.03], [one - 0.1, 960, 545, 1.06], [one + 0.6, 830, 590, 1.4], [which, 820, 580, 1.42], [LE(0) + 0.4, 812, 560, 1.6]]);
  [g + 0.4, h + 0.35, d + 0.35, three].forEach((a, i) => (v = knock(v, t, a, 9 + i * 2)));
  v = fix(v);
  const G = slide(t, g, -620), F = slide(t, h, 760), W = slide(t, d, 700);
  const pull = [g + 0.35, h + 0.35, d + 0.35].filter((a) => t > a).length;
  const sway = jolt(t, g + 0.35) * -5 + jolt(t, h + 0.35) * 5 + jolt(t, d + 0.35) * 6 + (pull > 2 ? sn(t, 0.9) * 1.4 : 0),
    X = 800 + sway * 3, Y = 1052, H = 690;
  const eye = t > which - 0.1 ? kf(t, [[which, -1], [which + 0.24, -1], [which + 0.36, 1], [which + 0.62, 1], [wd(0, 'obey') - 0.12, 0]], lin) : pull === 1 ? -1 : pull ? 1 : 0;
  const hl = t < g ? 0.6 : t < h ? -1 : t < three ? 1 : sn(t, 1.4) > 0 ? 1 : -1;
  const calm = pull === 0,
    off = 1 - pr(t, one, one + 0.3);
  return (
    <g>
      <Defs />
      <Lawn t={t} v={v} clock={false}>
        <Horse t={t} x={840} y={925} gh={580} ear={hl > 0 ? 0.8 : -0.8} ear2={hl > 0 ? -0.3 : 0.6} lx={hl} chew={1} leaf={t < h ? 1 - pr(t, 0.6, h) * 0.6 : 0.4} />
        <Actor t={t} id="guests" flip x={250 + G.dx} y={1012} gh={690} a={G.a} sq={G.sq} feel={t < g + 1.6 ? 'open' : t > three ? 'keen' : 'grin'} wide={0.5 + 0.5 * Math.abs(sn(t, 0.36))} lx={t < g + 1 ? 0 : 1} />
        {t > d + 0.2 && <Ribbon t={t} who="flowers" a={spot('flowers', 1720 + W.dx, 1012, 690, HAND.point)} b={spot('torn', X, Y, H, [622, 440])} taut={0.86} seed={2} len={pr(t, d + 0.2, d + 0.42, eo)} />}
        <Actor t={t} id="food" flip x={1395 + F.dx} y={985} gh={680} a={F.a} sq={F.sq} feel={t < h + 1 ? 'open' : t > three ? 'cross' : 'keen'} wide={0.5 + 0.5 * Math.abs(sn(t, 0.36))} lx={-1} />
        <Actor t={t} id="flowers" x={1720 + W.dx} y={1012} gh={690} a={W.a} sq={W.sq} feel={t < d + 1.2 ? 'open' : t > three ? 'keen' : 'happy'} wide={0.5 + 0.5 * Math.abs(sn(t, 0.36))} lx={-1} />
        {t > g + 0.2 && <Ribbon t={t} who="guests" a={spot('guests', 250 + G.dx, 1012, 690, GB, true)} b={spot('torn', X, Y, H, HAND.tornL)} taut={0.86} len={pr(t, g + 0.2, g + 0.42, eo)} />}
        {calm ? <Actor t={t} id="ask" x={800} y={Y} gh={H} feel="happy" lx={0.7} ly={-0.4} /> : <Actor t={t} id="torn" x={X} y={Y} gh={H} a={sway} feel={t > which - 0.1 ? 'worry' : pull < 3 ? 'shock' : 'worry'} lx={eye} ly={t > wd(0, 'obey') ? -0.3 : 0} sq={Math.abs(sway) / 9} />}
        {t > h + 0.2 && <Ribbon t={t} who="food" a={spot('food', 1395 + F.dx, 985, 680, FB, true)} b={spot('torn', X, Y, H, HAND.tornR)} taut={0.86} seed={1} len={pr(t, h + 0.2, h + 0.42, eo)} />}
        <Slip who="guests" x={318} y={212} s={48} k={off * popIn(t, wd(0, 'Bring') + 0.25) * (1 + 0.12 * during(t, wd(0, 'three', 2), wd(0, 'three', 2) + 0.4))} a={-3}>TO THE GATE!</Slip>
        <Slip who="food" x={1262} y={214} s={48} k={off * popIn(t, h + 0.15) * (1 + 0.12 * during(t, wd(0, 'orders') - 0.05, wd(0, 'orders') + 0.35))} a={2}>HIDE IT!</Slip>
        <Slip who="flowers" x={1652} y={222} s={43} k={off * popIn(t, d + 0.1) * (1 + 0.12 * during(t, wd(0, 'orders') + 0.15, wd(0, 'orders') + 0.6))} a={-2}>{"DON'T MOVE IT!"}</Slip>
      </Lawn>
      <Petals t={t} n={12} />
      {t > which && [-1, 0, 1].map((i) => (
        <g key={i} transform={`translate(${[380, 760, 1130][i + 1]} ${190 - i * i * 30 + sn(t, 1.6, i * 0.3) * 14}) rotate(${i * 12 + sn(t, 2, i * 0.2) * 5}) scale(${popIn(t, which + 0.15 + (i + 1) * 0.16)})`}>
          <Num x={0} y={0} s={190} c={[COL.guests[1], COL.flowers[1], COL.food[1]][i + 1]}>?</Num>
        </g>
      ))}
    </g>
  );
};

/* 1 — four o'clock, the groom at six, and what she wants */
const S1: React.FC<T> = ({t}) => {
  const four = wd(1, 'four'), wed = wd(1, 'wedding'), groom = wd(1, 'groom'), six = wd(1, 'six'), she = wd(1, 'She'), dream = wd(1, 'all') - 0.1, jal = wd(1, 'jalebi');
  if (t < she - 0.15) {
    const v = cam(t, [[L(1) - 0.3, 960, 350, 1.6], [wed - 0.3, 960, 340, 1.6], [wed + 0.5, 960, 540, 1.04], [groom - 0.3, 960, 530, 1.06], [groom + 0.4, 1040, 330, 1.55], [she, 1040, 325, 1.6]]);
    const up = popIn(t, groom, 0.5), gh = pr(t, groom + 0.1, six + 0.1) * 60;
    return (
      <g>
        <Defs />
        <Place id="lawn" v={v} d={1}>
          {/* the groom looks over the beam, long before his time */}
          <Fellow t={t} x={1175} y={mix(960, 560, up)} s={0.92} groom hatC={PINK} coat="#fff3d6" arms={[20, t > six - 0.2 ? 128 + sn(t, 0.5) * 16 : 20]} />
        </Place>
        <g>
          <Place id="lawn" v={v} d={1} op={0}>
            <clipPath id="belowRail"><rect x={-96} y={392} width={2112} height={800} /></clipPath>
            <g clipPath="url(#belowRail)"><Pic id="lawn" x={-96} y={-54} w={2112} /></g>
            <Clock x={960} y={296} r={92 * (1 + 0.1 * during(t, four, four + 0.5))} min={0} stand ghost={t > groom ? 120 + gh : undefined} />
            <Hooks />
            {t < wed + 1.6 && <Horse t={t} x={mix(420, 470, pr(t, wed, wed + 2))} y={960} gh={420} ear={0.5} chew={1} dress="curlers" />}
            <Actor t={t} id="guests" x={230} y={1000} gh={500} feel="keen" lx={1} />
            <Actor t={t} id="food" x={1290} y={975} gh={500} feel="cross" lx={0.7} />
            <Actor t={t} id="flowers" x={1610} y={1000} gh={500} feel="open" wide={Math.abs(sn(t, 0.4))} lx={-1} />
          </Place>
        </g>
        <Petals t={t} n={26} />
        <Confetti t={t} a={wed} x={960} y={380} n={70} v={1300} />
        <Pop t={t} a={four} b={wed - 0.05} x={960} y={930} s={150} c="#fff" edge={NAVY}>4:00</Pop>
        <Pop t={t} a={six - 0.05} b={she - 0.15} x={960} y={930} s={150} c="#ffd957" edge={NAVY}>6:00</Pop>
      </g>
    );
  }
  if (t < dream) {
    const v = cam(t, [[she - 0.2, 860, 560, 1.32], [dream, 820, 520, 1.5]]),
      land = wd(1, 'worker') + 0.05, q = cl((t - she) / (land - she)), H = 800, Y = 1120, hand = spot('ask', 900, Y, H, [84, 236]),
      dip = t > land ? Math.exp(-(t - land) * 7) * Math.sin((t - land) * 26) * 16 : 0;
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} blur>
          <Actor t={t} id="food" x={1480} y={1010} gh={620} feel="shock" lx={-1} ly={-0.4} />
          <Actor t={t} id="ask" x={900} y={Y} gh={H} feel={t > land ? 'sly' : 'calm'} lx={0.5} sq={cl(dip / 16)} />
          <Vase x={hand[0]} y={mix(-60, hand[1], q * q) + (t > land ? dip : 0)} s={1.05} a={(1 - q) * -200 + dip * 0.4} />
        </Lawn>
        {t > land && [...Array(8)].map((_, i) => <Spark key={i} x={770 + Math.cos(i * 0.8) * (90 + pr(t, land, land + 0.4, eo) * 130)} y={330 + Math.sin(i * 0.8) * (110 + pr(t, land, land + 0.4, eo) * 110)} r={34 * (1 - pr(t, land + 0.1, land + 0.6))} c="#fff" />)}
        <Pop t={t} a={wd(1, 'best')} x={1330} y={170} s={120} c="#ffd957" edge={NAVY}>Best worker</Pop>
      </g>
    );
  }
  const v = cam(t, [[dream, 960, 560, 1.03], [wd(1, 'hot'), 900, 560, 1.22], [jal, 940, 500, 1.5], [LE(1) + 0.4, 960, 520, 1.42]]);
  const H = 700, tug = pr(t, LE(1) - 0.12, LE(1) + 0.45, ei), X = 820 - tug * 420, Y = 1010, hd = spot('savour', X, Y, H, HAND.sweet), y = kf(t, [[dream, -140], [jal - 0.1, hd[1] - 40], [LE(1), hd[1] - 30]], eio);
  return (
    <g>
      <Defs />
      <Place id="sweetworld" v={v} d={1}>
        <Rays x={hd[0] + 88 + tug * 420} y={y} c="#fff6c8" o={0.5} a={t * 9} />
        <Glow x={hd[0] + 88 + tug * 420} y={y} r={330} c="#fff3b0" o={0.9} />
        <Stool x={X - 122} y={1012} s={1.02} />
        <Actor t={t} id="savour" x={X} y={Y} gh={H} a={tug * -14} feel={tug > 0.1 ? 'shock' : t > jal - 0.2 ? 'bliss' : 'happy'} lx={0.6} ly={-0.8 + pr(t, dream, jal) * 0.8} />
        <Jalebi t={t} x={hd[0] + 88 + tug * 420 + sn(t, 2.6) * 10 * (1 - pr(t, jal - 0.5, jal))} y={y} r={94} a={sn(t, 3) * 8} steam={1} />
        {tug > 0 && <Ribbon t={t} who="guests" a={[-160, 520]} b={spot('savour', X, Y, H, [120, 480])} taut={1} />}
      </Place>
      <Sparks t={t} n={12} x={100} y={60} w={1720} h={800} c="#fff" r={20} />
      <Motes t={t} n={24} c="#fff3b0" />
    </g>
  );
};

/* 2 — every boss is right. She is already running between them: see the map */
const S2: React.FC<T> = ({t}) => {
  const right = wd(2, 'right'), gm = wd(2, 'guest') - 0.3, fm = wd(2, 'food') - 0.35, sal = wd(2, 'salad'), wm = wd(2, 'flower') - 0.35, gate = wd(2, 'gate');
  let shot;
  if (t < gm) {
    const v = cam(t, [[L(2) - 0.3, 960, 560, 1.12], [wd(2, 'every'), 960, 500, 1.3], [gm, 960, 490, 1.38]]);
    const w = [wd(2, 'every'), wd(2, 'boss') - 0.05, right];
    shot = (
      <Lawn t={t} v={v} blur>
        <Actor t={t} id="guests" flip x={480} y={1130} gh={880} feel={t > w[0] ? 'grin' : 'keen'} lx={1} />
        <Actor t={t} id="flowers" x={1500} y={1130} gh={880} feel={t > w[2] ? 'grin' : 'keen'} lx={-0.5} />
        <Actor t={t} id="food" x={960} y={1140} gh={890} feel={t > w[1] ? 'happy' : 'cross'} />
        {[470, 962, 1512].map((x, i) => <Badge key={i} x={x} y={[545, 545, 560][i]} k={popIn(t, w[i])} s={62} />)}
      </Lawn>
    );
  } else if (t < fm) {
    const v = cam(t, [[gm, 760, 560, 1.3], [wd(2, 'horse') - 0.2, 860, 560, 1.12], [fm, 960, 560, 1.06]]);
    const k = popIn(t, wd(2, 'horse') - 0.05, 0.4);
    shot = (
      <Place id="gate" v={v} d={1}>
        <g opacity={k > 0 ? 1 : 0} transform={`translate(1060 1000) scale(${k})`}>
          <g style={{filter: 'brightness(0) invert(1)'}} opacity={0.86}><Horse t={t} x={0} y={0} gh={560} halter={false} shadow={false} /></g>
          <ellipse cx={0} cy={0} rx={310} ry={36} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="30 20" strokeDashoffset={-t * 40} />
          <Num x={-30} y={-300} s={210} c={COL.guests[0]}>?</Num>
        </g>
        <Fellow t={t} x={1500} y={960} s={1.15} groom hatC={PINK} coat="#fff3d6" arms={[16, t > wd(2, 'horse') ? 60 : 16]} lean={sn(t, 1.6) * 1.5} />
        <Actor t={t} id="guests" x={420} y={1020} gh={760} feel={t < wd(2, 'needs') + 0.6 ? 'open' : 'worry'} wide={Math.abs(sn(t, 0.4))} lx={0.8} />
      </Place>
    );
  } else if (t < wm) {
    const hid = wd(2, 'hidden'), v = cam(t, [[fm, 760, 560, 1.18], [hid - 0.1, 900, 560, 1.1], [hid + 0.5, 1180, 520, 1.5], [wd(2, 'just') - 0.1, 1180, 520, 1.5], [wd(2, 'eaten') + 0.3, 960, 640, 1.2], [wm, 960, 650, 1.26]]);
    const HX = mix(2350, 1890, pr(t, hid - 0.5, hid, eo)), hat = popIn(t, hid + 0.1), hs = horseSpot(HX, 1130, 720, [1196, 70], true);
    shot = (
      <Place id="kitchen" v={v} d={1}>
        <g clipPath="url(#counter)">
          <Horse t={t} x={HX} y={1130} gh={720} flip chew={1} leaf={0.9 - pr(t, hid, sal) * 0.4} lx={t > sal ? 1 : 0.2} ear={t > sal ? -1 : 0.3}>
            {hat > 0 && (
              <g transform={`translate(1196 92) rotate(14) scale(${2.1 * hat})`} stroke={K} strokeWidth={5} strokeLinejoin="round">
                <path d="M-40 -14Q-74 -40 -56 -72Q-44 -92 -22 -86Q-6 -112 20 -98Q38 -108 54 -86Q72 -60 42 -14Z" fill="#fff" />
                <path d="M-14 -20Q-16 -46 -24 -62M14 -20Q18 -48 26 -64" fill="none" strokeWidth={3} opacity=".4" />
                <path d="M-44 -18Q0 -4 44 -18V6Q0 20 -44 6Z" fill="#f4f1ea" />
              </g>
            )}
          </Horse>
          <Actor t={t} id="food" x={620} y={1240} gh={840} shadow={false} feel={t < hid + 0.4 ? 'open' : t < sal - 0.7 ? 'sly' : 'worry'} wide={Math.abs(sn(t, 0.4))} lx={0.8} ly={t > sal - 0.5 ? 0.7 : 0} />
        </g>
        <g transform={`translate(${mix(-700, 0, pr(t, fm + 0.2, fm + 0.8, eo))} 0)`}>
          <Bowl x={1010} y={1060} s={1.15} />
          <path d="M930 1012Q950 984 990 992Q1010 1004 996 1018Q960 1030 930 1012Z" fill="#8fd14a" stroke="#3f6d1c" strokeWidth={5} />
        </g>
        <Slip who="food" x={1010} y={1035} s={40} k={popIn(t, wd(2, 'eaten') - 0.1)}>SALAD FOR 200</Slip>
        {t > sal && <path d={`M${hs[0] - 60} ${hs[1] - 30}`} />}
      </Place>
    );
  } else {
    const v = cam(t, [[wm, 940, 560, 1.12], [wd(2, 'still'), 960, 520, 1.3], [LE(2) + 0.3, 1000, 470, 1.6]]), br = Math.sin(t * 5);
    const px = 1440 + br * 14, hand = spot('timer', px, 1010, 700, HAND.fist);
    shot = (
      <Lawn t={t} v={v}>
        <Horse t={t} x={820} y={985} gh={700} dress="curlers" chew={0.6} leaf={0.6} ear={-0.4} ear2={0.9} lx={1} shut={0.36} />
        <Actor t={t} id="timer" x={px} y={1010} gh={700} feel="keen" lx={-1} a={br * 1.5} />
        <g transform={`translate(${hand[0]} ${hand[1]}) rotate(${-128 + br * 10})`} strokeLinejoin="round">
          <rect x={-12} y={-14} width={70} height={26} rx={12} fill={PINK} stroke={K} strokeWidth={5} />
          <rect x={50} y={-22} width={92} height={36} rx={14} fill="#ff8db7" stroke={K} strokeWidth={5} />
          <path d="M60 14v20M74 14v22M88 14v22M102 14v22M116 14v22M130 14v18" stroke={K} strokeWidth={6} strokeLinecap="round" />
        </g>
        {[0, 1, 2].map((i) => <use key={i} href={['#fRose', '#fSun', '#fMari'][i]} transform={`translate(${1100 + i * 60 + sn(t, 1.2, i * 0.3) * 20} ${330 - ((t * 60 + i * 50) % 150)}) rotate(${t * 90 + i * 50})`} opacity={0.9} />)}
      </Lawn>
    );
  }
  return (
    <g>
      <Defs />
      {shot}
      <Petals t={t} n={8} />
      <Dash t={t} a={fm - 0.55} y={1060} gh={820} />
      <Dash t={t} a={wm - 0.55} y={1060} gh={820} />
      <MiniMap t={t} a={gate - 0.2} b={LE(2) + 0.5} x={1625} y={890} r={140} />
      <Slip who="guests" x={700} y={190} s={62} k={t < fm ? popIn(t, gate - 0.15) : 0} a={-2}>TO THE GATE</Slip>
      <Slip who="food" x={800} y={110} s={62} k={t < wm && t > fm ? popIn(t, wd(2, 'hidden') - 0.05) : 0} a={2}>HIDE IT</Slip>
      <Slip who="flowers" x={560} y={150} s={62} k={t > wm ? popIn(t, wd(2, 'still') - 0.05) : 0} a={-2}>NOT YET!</Slip>
    </g>
  );
};

/* 3 — she obeys all three, and her path is a jalebi */
const S3: React.FC<T> = ({t}) => {
  const all = wd(3, 'all'), g1 = wd(3, 'gate', 1) - 0.12, k1 = wd(3, 'kitchen') - 0.08, f1 = wd(3, 'flowers') - 0.1, g2 = wd(3, 'gate', 2) - 0.06, ten = wd(3, 'ten') - 0.35, cross = wd(3, 'crosses') - 0.15, above = wd(3, 'above'), looks = wd(3, 'looks') - 0.15, jal = wd(3, 'jalebi'), no = wd(3, 'not') - 0.25;
  if (t < g1) {
    const q = t - L(3), x = kf(t, [[L(3) - 0.3, 300], [g1, 1240]], lin), v = cam(t, [[L(3) - 0.3, 760, 560, 1.25], [g1, 1160, 560, 1.18]]);
    const H = 640, Y = 1010, HX = x - 560, rein = spot('lead', x, Y, H, HAND.rein), bit = horseSpot(HX, 985, 600, [1290, 330]);
    const from: [Who, P][] = [['guests', [-140, 300]], ['food', [2060, 260]], ['flowers', [2080, 900]]];
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v}>
          <Horse t={t} x={HX} y={985} gh={600} walk={q * 0.95} go={1} dress="curlers" ear={0.6} lx={0.5} chew={1} leaf={0.4} />
          <Ribbon t={t} who="gold" a={bit} b={rein} taut={0.85} w={11} />
          {from.map(([w, a], i) => t > all - 0.4 + i * 0.35 && <Ribbon key={w} t={t} who={w} a={a} b={spot('lead', x, Y, H, [[395, 495], [500, 497], [470, 505]][i] as P)} taut={0.9} seed={i} len={pr(t, all - 0.4 + i * 0.35, all - 0.1 + i * 0.35, eo)} />)}
          <Actor t={t} id="lead" x={x} y={Y - Math.abs(Math.sin(t * 7)) * 12} gh={H} a={4} feel={t > all ? 'worry' : 'keen'} lx={sn(t, 0.9)} />
          <Puffs t={t} x={x - 40} y={Y} />
        </Lawn>
        <Petals t={t} n={10} />
        <MiniMap t={t} a={L(3) - 0.4} b={g1 + 1} x={1625} y={890} r={140} />
      </g>
    );
  }
  if (t < ten) {
    // four places in two seconds
    const i = t < k1 ? 0 : t < f1 ? 1 : t < g2 ? 2 : 3, a = [g1, k1, f1, g2][i], b = [k1, f1, g2, ten][i], q = (t - a) / (b - a), dir = i === 2 || i === 3 ? -1 : 1;
    const id = ['gate', 'kitchen', 'lawn', 'gate'][i], who = (['guests', 'food', 'flowers', 'guests'] as Who[])[i], pose = (['guests', 'food', 'flowers', 'guests'] as const)[i];
    const x = 960 + dir * mix(-330, 330, q), v = cam(t, [[a, 960 - dir * 40, 560, 1.12], [b, 960 + dir * 60, 540, 1.26]]);
    return (
      <g>
        <Defs />
        <Place id={id} v={v} d={1}>
          {i !== 1 && <Horse t={t} x={x - dir * 470} y={985} gh={560} flip={dir < 0} walk={t * 1.3} go={1.2} dress="curlers" ear={0.7} lx={0.4} />}
          <g clipPath={i === 1 ? 'url(#counter)' : undefined}>
            <Actor t={t} id={pose} x={i === 2 ? 1560 : i === 1 ? 1430 : 330} y={i === 1 ? 1200 : 1000} gh={i === 1 ? 800 : 640} feel="open" wide={Math.abs(sn(t, 0.3))} lx={i === 2 ? -1 : 0.6} shadow={i !== 1} />
            <Actor t={t} id="run" x={x} y={(i === 1 ? 1190 : 1015) - Math.abs(Math.sin(t * 15)) * 26} gh={i === 1 ? 820 : 720} flip={dir < 0} feel="worry" lx={0.7} shadow={i !== 1} />
          </g>
          {i !== 1 && <Puffs t={t} x={x} y={1005} dir={dir as 1 | -1} s={1.4} />}
        </Place>
        <Streaks t={dir > 0 ? t : -t} n={14} o={0.55} v={3600} />
        <Slip who={who} x={960} y={150} s={92} k={popIn(t, a, 0.18)} a={i % 2 ? 2 : -2}>{['GATE', 'KITCHEN', 'FLOWERS', 'GATE'][i]}</Slip>
      </g>
    );
  }
  if (t < no) {
    const u = crossings(t), at = walkAt(u), nx = walkAt(Math.min(9, u + 0.04)), pv = walkAt(Math.max(0, u - 0.04)), a = (Math.atan2(nx[1] - pv[1], nx[0] - pv[0]) * 180) / Math.PI;
    const m = pr(t, looks, jal - 0.05), full = pr(t, above - 0.2, above + 0.4), v = cam(t, [[ten, 960, 560, 1.5], [cross + 0.3, 960, 540, 1.08], [looks, 960, 540, 1.04], [jal + 0.2, 960, 555, 1.06], [no, 960, 555, 1.1]]);
    const pts = pathPts(Math.max(0.05, u), m), hu = Math.max(0, u - 0.3), hz = walkAt(hu), hp = walkAt(Math.max(0, hu - 0.05)), ha = (Math.atan2(hz[1] - hp[1], hz[0] - hp[0]) * 180) / Math.PI;
    const gone = pr(t, looks, looks + 0.35);
    return (
      <g>
        <Defs />
        <Place id="aerial" v={v} d={1}>
          <path d={line(pts)} stroke="#5f7a24" strokeWidth={64} opacity={0.24} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(8 14)" />
          <Tube d={line(pts)} w={mix(26, 78, m) * (1 + full * 0.25 * (1 - m))} />
          {gone < 1 && <g opacity={1 - gone}>
            <TopHorse t={t} x={hz[0]} y={hz[1]} a={ha} s={0.86} />
            <TopHer t={t} x={at[0]} y={at[1]} a={a} s={1.35} go={u < 9 ? 1 : 0} />
            {[...Array(9)].map((_, i) => {
              const f = [0.34, 0.5, 0.66][Math.floor(i / 3)], p = walkAt(i + (i % 3 === 2 ? 1 - f : f)), k = popIn(t, kfInv(i + 0.6), 0.25);
              return k > 0 && <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${k})`}><circle r={29} fill="#fff" stroke={K} strokeWidth={5} /><Txt x={0} y={13} s={37} c={PINK}>{i + 1}</Txt></g>;
            })}
          </g>}
          {m > 0.9 && <Steam t={t} x={960} y={130} s={2.2} o={pr(t, jal, jal + 0.4)} />}
        </Place>
        <Slip who="guests" x={210} y={330} s={44} k={popIn(t, cross) * (1 - gone)}>GATE</Slip>
        <Slip who="food" x={1600} y={420} s={44} k={popIn(t, cross + 0.1) * (1 - gone)}>KITCHEN</Slip>
        <Slip who="flowers" x={1560} y={985} s={44} k={popIn(t, cross + 0.2) * (1 - gone)}>FLOWERS</Slip>
        <g transform={`translate(${mix(960, 250, pr(t, cross - 0.1, cross + 0.4))} ${mix(520, 870, pr(t, cross - 0.1, cross + 0.4))}) scale(${popIn(t, ten + 0.05) * mix(2.6, 1.25, pr(t, cross - 0.1, cross + 0.4))})`}><Clock x={0} y={0} r={100} min={minuteAt(t)} wedge={[0, Math.max(0.1, minuteAt(t))]} /></g>
        <Pop t={t} a={wd(3, 'ten')} b={cross + 0.1} x={960} y={930} s={130} c="#fff" edge={NAVY}>10 minutes</Pop>
        <Pop t={t} a={wd(3, 'nine')} b={looks + 0.1} x={960} y={120} s={130} c="#ffd957" edge={NAVY}>9 times</Pop>
        <Pop t={t} a={jal - 0.05} b={no} x={960} y={985} s={130} c="#fff" edge="#a5480a">Jalebi?</Pop>
      </g>
    );
  }
  const want = wd(3, 'wanted'), v = cam(t, [[no, 940, 560, 1.4], [LE(3) + 0.4, 960, 560, 1.2]]), H = 700, hd = spot('savour', 820, 1010, H, HAND.sweet);
  return (
    <g>
      <Defs />
      <Place id="sweetworld" v={v} d={1}>
        <g opacity={0.96}><Jalebi t={t} x={1330 + pr(t, want - 0.2, LE(3) + 0.5) * 150} y={330 - pr(t, want - 0.2, LE(3) + 0.5) * 130} r={74} a={sn(t, 0.5) * 16} steam={0.8} /></g>
        <Stool x={698} y={1012} s={1.02} />
        <Actor t={t} id="savour" x={820} y={1010} gh={H} feel={t > want ? 'worry' : 'shock'} lx={t > want - 0.1 ? 1 : 0.5} ly={t > want - 0.1 ? -0.8 : -0.2} />
        <Jalebi x={hd[0] + 40} y={hd[1] - 84} r={102} dull={1} a={sn(t, 2.4) * 5} />
        {[0, 1, 2].map((i) => { const q = (t * 0.7 + i / 3) % 1; return <path key={i} d={`M${hd[0] - 30 + i * 60} ${hd[1] + 10 + q * 260}l10 -26l8 24z`} fill="#7fae35" opacity={1 - q} />; })}
      </Place>
      <Motes t={t} n={20} c="#fff" />
    </g>
  );
};
/** the moment she finishes crossing number u */
const kfInv = (u: number) => { let a = wd(2, 'gate') - 0.1, b = wd(3, 'nine') + 0.36; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (crossings(m) < u) a = m; else b = m; } return b; };

/* 4 — work harder? She stops, and asks */
const Me: React.FC<{t: number; a: number; who: Who; x: number; y: number; s?: number; dir?: 1 | -1; flat?: number; children?: string}> = ({t, a, who, x, y, s = 1, dir = 1, flat = 0, children = 'ME!'}) => {
  const k = popIn(t, a) * (1 - flat);
  return k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k * s}) rotate(${sn(t, 0.7) * 3 * (1 - flat)})`} strokeLinejoin="round">
      <path d={`M-120 -76Q0 -98 120 -76Q142 0 120 72Q${dir > 0 ? 40 : 60} 88 ${dir > 0 ? -10 : 30} 84L${dir * -70} 138L${dir > 0 ? -70 : -10} 82Q-100 80 -120 72Q-142 0 -120 -76Z`} fill="#fff" stroke={COL[who][2]} strokeWidth={10} />
      <Txt x={0} y={30} s={children.length > 5 ? 52 : children.length > 3 ? 62 : 86} c={COL[who][2]}>{children}</Txt>
    </g>
  );
};
const S4: React.FC<T> = ({t}) => {
  const three = wd(4, 'three'), you = wd(4, 'You') - 0.25, harder = wd(4, 'harder'), hardest = wd(4, 'hardest'), stops = wd(4, 'stops'), asks = wd(4, 'asks') - 0.25, which = wd(4, 'Which'), boss = wd(4, 'boss') - 0.15;
  if (t < you) {
    // three cross faces, side by side
    const P3 = [
      {id: 'guests', who: 'guests', x: 165, y: 1690, d: 'M-60 -40H690L560 1120H-60Z', a: L(4) - 0.4, dy: 1200},
      {id: 'food', who: 'food', x: 960, y: 1720, d: 'M690 -40H1300L1360 1120H560Z', a: L(4) + 0.05, dy: -1200},
      {id: 'flowers', who: 'flowers', x: 1700, y: 1690, d: 'M1300 -40H1980V1120H1360Z', a: L(4) + 0.4, dy: 1200},
    ] as const;
    return (
      <g>
        <Defs />
        <Place id="lawn_blur" v={cam(t, [[L(4), 960, 540, 1.3]])} d={1} />
        {P3.map((p, i) => {
          const k = pr(t, p.a, p.a + 0.32, eo), hot = popIn(t, three + i * 0.16, 0.25), sh = t > three + i * 0.16 ? Math.sin(t * 60 + i) * 3 : 0;
          return k > 0 && (
            <g key={p.id} transform={`translate(0 ${(1 - k) * p.dy})`}>
              <clipPath id={'pan' + i}><path d={p.d} /></clipPath>
              <g clipPath={`url(#pan${i})`}>
                <Place id="lawn_blur" v={cam(t, [[0, 500 + i * 460, 480, 1.5]])} d={1} />
                <path d={p.d} fill={COL[p.who][1]} opacity={0.42} />
                <Actor t={t} id={p.id} x={p.x + sh} y={p.y - pr(t, three, you) * 20} gh={1650} flip={p.id === 'guests' ? false : undefined} feel={hot > 0 ? 'open' : 'cross'} wide={0.4 + 0.6 * Math.abs(sn(t, 0.34, i * 0.2))} lx={[0.6, 0, -0.6][i]} shadow={false} />
              </g>
              <path d={p.d} fill="none" stroke="#fff" strokeWidth={14} />
              <path d={p.d} fill="none" stroke={K} strokeWidth={5} />
              <Slip who={p.who} x={[290, 960, 1650][i]} y={950} s={78} k={hot} a={[-4, 2, 4][i]}>{['GATE!', 'HIDE!', 'WAIT!'][i]}</Slip>
            </g>
          );
        })}
      </g>
    );
  }
  if (t < asks) {
    // running hard on one spot, held back by three ribbons; the horse overtakes her at a walk
    const go = 1 - pr(t, stops - 0.05, stops + 0.12), v = knock(cam(t, [[you, 900, 560, 1.25], [hardest, 960, 540, 1.12], [stops, 940, 540, 1.2], [asks, 900, 500, 1.4]]), t, stops, 14);
    const X = 900 + sn(t, 0.6) * 14 * go, Y = 1000 - Math.abs(Math.sin(t * 17)) * 26 * go, H = 700, back0 = spot('run', X, Y, H, [330, 470]);
    const hx = kf(t, [[you, 160], [stops, 2250]], lin);
    const badge = popIn(t, hardest - 0.1, 0.45);
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v}>
          <Horse t={t} x={hx} y={905} gh={500} walk={(t - you) * 1.1} go={t < stops ? 1 : 0} ear={t > stops ? -1 : 0.5} ear2={t > stops ? 0.4 : undefined} lx={t > stops ? -1 : 0.4} chew={1} dress="curlers" />
          {(['guests', 'food', 'flowers'] as Who[]).map((w, i) => <Ribbon key={w} t={t} who={w} a={[-140, 420 + i * 230]} b={[back0[0], back0[1] + i * 10]} taut={mix(0.35, 0.94, go)} seed={i} />)}
          <Actor t={t} id="run" x={X} y={Y} gh={H} a={6 * go} feel={go > 0.5 ? 'keen' : 'worry'} lx={go > 0.5 ? 0.7 : 0.1} shadow />
          <Puffs t={t} x={X - 60} y={1000} s={2.1} o={go} />
          {[0, 1, 2].map((i) => { const q = (t * 1.6 + i / 3) % 1; return <path key={i} d="M0 -16Q12 4 0 10Q-12 4 0 -16Z" transform={`translate(${X - 20 - q * 130} ${Y - 660 - Math.sin(q * 3) * 60 + i * 24}) rotate(-60) scale(1.5)`} fill="#8fd4f5" stroke="#3a88b8" strokeWidth={2.5} opacity={go * (1 - q)} />; })}
        </Lawn>
        <Streaks t={t} n={12} o={0.45 * go} v={2600} />
        <Pop t={t} a={harder - 0.05} b={wd(4, 'She')} x={1330} y={170} s={128} c="#fff" edge="#c42a30">Harder?</Pop>
        <g transform={`translate(1500 560) scale(${badge}) rotate(${sn(t, 2.4) * 4 - 6})`} strokeLinejoin="round">
          <path d="M-60 90L-120 290L-62 262L-26 306L0 120L26 306L62 262L120 290L60 90Z" fill="#c81c62" stroke={K} strokeWidth={8} />
          {[...Array(14)].map((_, i) => <ellipse key={i} cx={0} cy={-142} rx={44} ry={50} fill={i % 2 ? '#ff5c9a' : PINK} stroke={K} strokeWidth={6} transform={`rotate(${i * 25.7})`} />)}
          <circle r={138} fill="url(#gGold)" stroke={K} strokeWidth={7} /><circle r={116} fill="#fffaf0" stroke={K} strokeWidth={4} />
          <Txt x={0} y={-14} s={42} c={NAVY}>HARDEST</Txt><Txt x={0} y={36} s={42} c={NAVY}>WORKER</Txt>
        </g>
      </g>
    );
  }
  if (t < boss) {
    const v = cam(t, [[asks, 900, 520, 1.2], [which, 900, 470, 1.42], [boss, 910, 450, 1.55]]), H = 820, X = 860, Y = 1130;
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} blur>
          <Horse t={t} x={1560} y={1010} gh={640} flip ear={1} lx={0.8} dress="curlers" />
          {(['guests', 'food', 'flowers'] as Who[]).map((w, i) => <Ribbon key={w} t={t} who={w} a={[[-120, 620], [2060, 820], [2060, 1010]][i] as P} b={spot('ask', X, Y, H, [[250, 505], [470, 480], [440, 500]][i] as P)} taut={0.35} seed={i * 2} />)}
          <Actor t={t} id="ask" x={X} y={Y} gh={H} feel={t > which ? 'open' : 'calm'} wide={0.25 + 0.6 * Math.abs(sn(t, 0.42))} lx={t > which ? 0 : -0.3} />
        </Lawn>
        <Pop t={t} a={wd(4, 'my') - 0.6} x={470} y={170} s={150} c="#ffd957" edge={NAVY}>My boss?</Pop>
      </g>
    );
  }
  return <Trio t={t} a={boss} hush={wd(5, 'Silence')} />;
};
/** the three of them in one row: ME! ME! ME! And then nothing */
const Trio: React.FC<T & {a: number; hush: number}> = ({t, a, hush}) => {
  const v = cam(t, [[a, 960, 540, 1.12], [hush, 960, 540, 1.18], [hush + 1.2, 960, 540, 1.1]]), q = t > hush, look = (i: number) => (q ? [1, t % 1 > 0.5 ? 1 : -1, -1][i] : [0.3, 0, -0.3][i]);
  return (
    <g>
      <Defs />
      <Lawn t={t} v={v} clock={false}>
        <Horse t={t} x={730} y={880} gh={470} chew={1} dress="curlers" ear={q ? 1 : -1} lx={q ? 1 : 0} />
        <Actor t={t} id="guests" flip x={430} y={1080} gh={830} feel={q ? 'worry' : 'open'} wide={0.9} lx={look(0)} />
        <Actor t={t} id="food" x={980} y={1090} gh={830} feel={q ? 'worry' : 'open'} wide={0.9} lx={look(1)} />
        <Actor t={t} id="flowers" x={1590} y={1080} gh={830} feel={q ? 'worry' : 'open'} wide={0.9} lx={look(2)} />
      </Lawn>
      <Me t={t} a={a + 0.12} who="guests" x={600} y={112} s={0.95} flat={pr(t, hush, hush + 0.25)} />
      <Me t={t} a={a + 0.18} who="food" x={1180} y={112} s={0.95} flat={pr(t, hush + 0.08, hush + 0.33)} />
      <Me t={t} a={a + 0.24} who="flowers" x={1455} y={112} s={0.95} dir={-1} flat={pr(t, hush + 0.16, hush + 0.41)} />
      {q && <path transform={`translate(${mix(300, 1500, cl((t - hush) / 1.6)) + sn(t, 1.2) * 60} ${mix(120, 760, cl((t - hush) / 1.6))}) rotate(${sn(t, 1.2) * 50}) scale(3)`} d="M0 -14Q12 -8 10 6Q4 16 -4 12Q-14 2 0 -14Z" fill="#ff8db7" stroke="#c43a72" strokeWidth={1.6} />}
    </g>
  );
};

/* 5 — silence, and the man with the mine: one worker, one boss */
const Wheel: React.FC<{t: number}> = ({t}) => (
  <g transform={`translate(1081 446) rotate(${t * 80})`} stroke="#5a6674" strokeWidth={4} fill="none">
    <circle r={32} fill="#dbeaf2" /><circle r={32} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <path key={i} d="M-32 0H32" transform={`rotate(${i * 45})`} />)}
  </g>
);
const S5: React.FC<T> = ({t}) => {
  const henri = wd(5, 'Henri') - 0.35, mine = wd(5, 'French') - 0.4, wrote = wd(5, 'wrote') - 0.35, one = wd(5, 'One') - 0.35, cut1 = wd(5, 'one', 2), unity = wd(5, 'unity') - 0.1;
  if (t < henri) return <Trio t={t} a={wd(4, 'boss') - 0.15} hush={wd(5, 'Silence')} />;
  if (t < one) {
    const v = cam(t, [[henri, 1150, 560, 1.06], [mine, 1300, 590, 1.18], [mine + 0.7, 1080, 440, 1.6], [wrote - 0.1, 1080, 450, 1.6], [wrote + 0.6, 1240, 760, 1.42], [one, 1240, 760, 1.46]]);
    const years = Math.round(mix(1888, 1918, pr(t, wd(5, 'thirty') - 0.45, wd(5, 'years') + 0.25, lin))), y30 = popIn(t, wd(5, 'thirty') - 0.45), inn = pr(t, henri, henri + 0.6, eo);
    return (
      <g>
        <Defs />
        <Place id="study" v={v} d={1}>
          <Wheel t={t} />
          {t < wrote + 0.1 && y30 > 0 && (
            <g transform={`translate(865 330) scale(${y30 * (1 - pr(t, wrote - 0.2, wrote + 0.05))})`} strokeLinejoin="round">
              {[2, 1].map((i) => <rect key={i} x={-106 + i * 8} y={-86 + i * 8} width={212} height={190} rx={14} fill="#f3e6c8" stroke={K} strokeWidth={5} />)}
              <rect x={-106} y={-86} width={212} height={190} rx={14} fill="#fff" stroke={K} strokeWidth={6} /><rect x={-103} y={-83} width={206} height={50} rx={12} fill={PINK} />
              <Txt x={0} y={52} s={78} c={NAVY}>{years}</Txt>
              <path d={`M-100 90Q0 ${70 - ((t * 9) % 1) * 160} 100 90Z`} fill="#fff" stroke={K} strokeWidth={4} opacity={y30 > 0.9 && years < 1918 ? 0.7 : 0} />
            </g>
          )}
          <Fayol t={t} x={mix(2100, kf(t, [[mine, 1690], [mine + 0.7, 1440], [wrote - 0.1, 1440], [wrote + 0.6, 1690]]), inn)} y={kf(t, [[mine, 530], [mine + 0.7, 440], [wrote - 0.1, 440], [wrote + 0.6, 560]])} s={1.5} a={mix(30, sn(t, 2.2) * 3, inn)} />
          <Book x={1240} y={1010} s={1.05} lines={t < wrote ? 0 : (t - wrote) * 9} />
          {t > wrote && (
            <g transform={`translate(${1120 + ((t * 170) % 240)} ${958 + Math.sin(t * 13) * 6}) rotate(20) scale(1.25)`}>
              <path d="M0 0L-10 -26Q-30 -110 26 -170Q44 -90 10 -26Z" fill="#fff" stroke={K} strokeWidth={5} /><path d="M0 0Q0 -80 22 -150" stroke={K} strokeWidth={4} fill="none" />
            </g>
          )}
        </Place>
        <Note t={t} a={henri + 0.35} b={mine + 0.5} x={425} y={930} s={92} c="#fff" bg={PINK}>Henri Fayol</Note>
        <Pop t={t} a={wd(5, 'thirty') - 0.1} b={wrote - 0.05} x={960} y={930} s={140} c="#ffd957" edge={NAVY}>30 years</Pop>
        <Motes t={t} n={18} c="#fff3c0" />
      </g>
    );
  }
  const v = cam(t, [[one, 960, 760, 1.6], [unity, 960, 740, 1.5], [unity + 0.5, 960, 700, 1.36], [LE(5) + 0.4, 960, 700, 1.32]]);
  const c1 = t > cut1 - 0.25, c2 = t > cut1 + 0.05, lean = c2 ? jolt(t, cut1 + 0.05, 0.7) * 8 : sn(t, 0.7) * 15, happy = pr(t, cut1 + 0.2, cut1 + 0.6);
  const top = (dx: number): P => { const g = (lean * Math.PI) / 180; return [960 + dx * Math.cos(g) + 330 * Math.sin(g), 990 - 330 * Math.cos(g) + dx * Math.sin(g)]; };
  const fall = (a: number) => cl(t - a, 0, 2) ** 2 * 900;
  return (
    <g>
      <Defs />
      <Place id="study" v={v} d={1}>
        <Wheel t={t} />
        <Fayol t={t} x={1410} y={600} s={1.2} a={t > unity ? Math.sin((t - unity) * 9) * 6 * Math.exp(-(t - unity) * 2) : sn(t, 2) * 3} />
        <Brass x={960} y={1010} s={1.35} lean={lean} happy={happy} />
        {([['guests', -300, c1, cut1 - 0.25, -46], ['food', 300, c2, cut1 + 0.05, 46], ['flowers', 0, false, 0, 0]] as [Who, number, boolean, number, number][]).map(([w, dx, cut, a, at]) => cut ? (
          <g key={w} transform={`translate(0 ${fall(a)}) rotate(${(t - a) * (dx > 0 ? 40 : -40)} ${960 + dx / 2} 600)`}><Ribbon t={t} who={w} a={[960 + dx * 0.5, 560]} b={[960 + at, 690]} taut={0.2} w={13} /></g>
        ) : <Ribbon key={w} t={t} who={w} a={[960 + dx, 380]} b={top(at)} taut={w === 'flowers' && c2 ? 1 : 0.9} w={13} />)}
        {[[cut1 - 0.25, 800], [cut1 + 0.05, 1120]].map(([a, x], i) => t > a - 0.4 && t < a + 0.3 && <g key={i} transform={`translate(${x} 570) rotate(${i ? -60 : 60}) scale(${1.5 * popIn(t, a - 0.4, 0.2)})`}><g transform={`rotate(${t < a ? 0 : jolt(t, a, 0.2) * 14})`}><use href="#pScissors" /></g></g>)}
        {c2 && [...Array(7)].map((_, i) => <Spark key={i} x={960 + Math.cos(i * 0.9) * 210} y={800 + Math.sin(i * 0.9) * 190} r={30 * Math.abs(sn(t, 1.4, i * 0.17))} c="#fff" />)}
      </Place>
      <Note t={t} a={one + 0.3} b={unity - 0.05} x={345} y={190} s={76}>1 worker</Note>
      <Note t={t} a={cut1} b={unity - 0.05} x={345} y={340} s={76} c="#fff" bg={PINK}>1 boss</Note>
      <Title t={t} a={unity} y={170} s={112} by="FAYOL">UNITY OF COMMAND</Title>
    </g>
  );
};

/* 6 — three orders become one plan */
const Vig: React.FC<{t: number; a: number; x: number; y: number; r?: number; n: number; children: any; c?: string}> = ({t, a, x, y, r = 150, n, children, c = PINK}) => {
  const k = popIn(t, a, 0.4);
  return k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <clipPath id={'vig' + n}><circle r={r} /></clipPath>
      <circle r={r + 16} fill={K} /><circle r={r + 11} fill={c} /><circle r={r + 2} fill="#fff" />
      <g clipPath={`url(#vig${n})`}>{children}</g>
      <circle cx={-r * 0.78} cy={-r * 0.78} r={42} fill="#fff" stroke={K} strokeWidth={6} />
      <Txt x={-r * 0.78} y={-r * 0.78 + 18} s={52} c={c}>{n}</Txt>
    </g>
  );
};
const S6: React.FC<T> = ({t}) => {
  const only = wd(6, 'only'), boss = wd(6, 'boss'), three = wd(6, 'three') - 0.3, hair = wd(6, 'Hair') - 0.3, orders = wd(6, 'Three', 2) - 0.2, one = wd(6, 'one'), horse = wd(6, 'horse') - 0.3;
  if (t < three) {
    const off = pr(t, only - 0.3, only + 0.15, ei), X = 860, Y = 1040, H = 720, v = cam(t, [[L(6) - 0.4, 960, 540, 1.03], [only, 1020, 560, 1.12], [boss, 1180, 540, 1.3], [three, 1180, 530, 1.36]]);
    const hop = Math.abs(jolt(t, only + 0.15, 0.6)) * 30;
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v}>
          <Horse t={t} x={640} y={905} gh={500} dress="curlers" ear={0.5} lx={0.8} chew={1} />
          <Actor t={t} id="guests" flip x={230} y={1000} gh={640} feel={off > 0.5 ? 'worry' : 'keen'} lx={1} />
          <Ribbon t={t} who="flowers" a={spot('flowers', 1600, 1030, 700, HAND.point)} b={spot('ask', X, Y, H, [470, 495])} taut={0.6 + 0.35 * off} w={18} />
          <Actor t={t} id="food" x={1240} y={960} gh={620} feel={off > 0.5 ? 'worry' : 'keen'} lx={off > 0.5 ? 0.6 : -0.6} />
          <Ribbon t={t} who="guests" a={spot('guests', 230, 1000, 640, GB, true)} b={spot('ask', X, Y, H, [260, 505])} taut={0.7} len={1 - off} />
          <Ribbon t={t} who="food" a={spot('food', 1240, 960, 620, [62, 80])} b={spot('ask', X, Y, H, [460, 480])} taut={0.7} len={1 - off} />
          <Actor t={t} id="ask" x={X} y={Y - hop} gh={H} feel={off > 0.5 ? 'happy' : 'worry'} lx={off > 0.5 ? 0.8 : -0.4} />
          <Actor t={t} id="flowers" x={1600} y={1030} gh={700} feel={t > only ? 'happy' : 'keen'} lx={-0.7} />
        </Lawn>
        <Petals t={t} n={12} />
        <Note t={t} a={only + 0.05} x={1370} y={130} s={82} c="#fff" bg={PINK}>only boss</Note>
      </g>
    );
  }
  if (t < hair) {
    const v = cam(t, [[three, 1100, 540, 1.3], [hair, 1130, 520, 1.45]]), b = (i: number) => sn(t, 0.42, i * 0.3) * 5;
    const c: P = [1130, 610];
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} blur>
          <Horse t={t} x={300} y={1010} gh={520} dress="curlers" chew={1} ear={0.9} lx={1} />
          <Actor t={t} id="ask" x={690} y={1010} gh={600} feel="sly" lx={0.9} />
          <Actor t={t} id="food" x={1275} y={1085} gh={800} feel="open" wide={Math.abs(sn(t, 0.36))} lx={sn(t, 1.1) > 0 ? 0.8 : -0.8} a={b(1) * 0.5} />
          <Actor t={t} id="guests" x={800} y={1100} gh={800} feel="open" wide={Math.abs(sn(t, 0.31, 0.3))} lx={0.8} a={b(0) * 0.5 + 1} />
          <Actor t={t} id="flowers" x={1580} y={1100} gh={800} feel="open" wide={Math.abs(sn(t, 0.33, 0.6))} lx={-0.8} a={b(2) - 3} />
          <g fill="none">{(['guests', 'food', 'flowers'] as Who[]).map((w, i) => <Ribbon key={w} t={t} who={w} a={[c[0] - 190 + i * 40, c[1] + 40 - i * 60]} b={[c[0] + 230 - i * 50, c[1] - 30 + i * 60]} taut={0} seed={i * 2} w={14} />)}</g>
        </Lawn>
        <Me t={t} a={three + 0.35} who="guests" x={530} y={110} dir={-1}>GATE!</Me>
        <Me t={t} a={wd(6, 'argue')} who="food" x={1375} y={96}>SHADE!</Me>
        <Me t={t} a={wd(6, 'argue') + 0.35} who="flowers" x={1730} y={105}>HAIR!</Me>
      </g>
    );
  }
  if (t < horse) {
    // the same map as before; this time the way is short, and it has an order
    const sh = wd(6, 'shade') - 0.1, gt = wd(6, 'gate') - 0.1, A: P = [1500, 800], B: P = [560, 230], C: P = [190, 560];
    const old = 1 - pr(t, hair + 0.1, hair + 1), p1 = pr(t, sh - 0.35, sh + 0.25), p2 = pr(t, gt - 0.3, gt + 0.25), mid: P = p2 > 0 ? [mix(B[0], C[0], p2), mix(B[1], C[1], p2)] : [mix(A[0], B[0], p1), mix(A[1], B[1], p1)], ang = p2 > 0 ? Math.atan2(C[1] - B[1], C[0] - B[0]) : Math.atan2(B[1] - A[1], B[0] - A[0]);
    const v = cam(t, [[hair - 0.1, 960, 560, 1.05], [hair + 0.4, 1000, 580, 1.08], [sh - 0.4, 1200, 640, 1.3], [sh + 0.3, 900, 480, 1.15], [gt + 0.3, 940, 540, 1.04]]), gather = pr(t, orders + 0.1, one, eio), card = popIn(t, one - 0.08, 0.45);
    return (
      <g>
        <Defs />
        <Place id="aerial" v={v} d={1}>
          {old > 0 && <Tube d={line(pathPts(9, 0).map((p, i, all) => { const q = 1 - i / (all.length - 1), g: P = q < 0.6 ? [mix(A[0], B[0], q / 0.6), mix(A[1], B[1], q / 0.6)] : [mix(B[0], C[0], (q - 0.6) / 0.4), mix(B[1], C[1], (q - 0.6) / 0.4)], m = 1 - old; return [mix(p[0], g[0], m), mix(p[1], g[1], m)] as P; }))} w={30} o={cl(old * 4)} />}
          <path d={line(p2 > 0 ? [A, B, mid] : [A, mid])} stroke="#5f7a24" strokeWidth={36} opacity={0.22} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(6 12)" />
          <path d={line(p2 > 0 ? [A, B, mid] : [A, mid])} stroke={COL.flowers[2]} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={line(p2 > 0 ? [A, B, mid] : [A, mid])} stroke={PINK} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <TopHorse t={t} x={mid[0] - Math.cos(ang) * 90} y={mid[1] - Math.sin(ang) * 90} a={(ang * 180) / Math.PI} s={0.86} />
          <TopHer t={t} x={mid[0]} y={mid[1]} a={(ang * 180) / Math.PI} s={1.35} go={(p1 > 0 && p1 < 1) || (p2 > 0 && p2 < 1) ? 1 : 0} />
          <Vig t={t} a={hair + 0.2} x={1270} y={560} n={1}><g transform="translate(-960 -540)"><Place id="lawn" v={{cx: 960, cy: 540, z: 1.03}} d={1} /></g><Horse t={t} x={-170} y={330} gh={420} dress="curlers" ear={0.4} shadow={false} /></Vig>
          <Vig t={t} a={sh} x={840} y={250} n={2}><g transform="scale(1.6) translate(-330 -610)"><Pic id="lawn" x={-96} y={-54} w={2112} /></g><Horse t={t} x={-50} y={130} gh={200} dress="flowers" shut={0.5} /></Vig>
          <Vig t={t} a={gt} x={430} y={760} n={3}><g transform="scale(.5) translate(-960 -640)"><Pic id="gate" x={-96} y={-54} w={2112} /></g><g transform="translate(86 60)"><Clock x={0} y={0} r={52} min={120} /></g></Vig>
          <Note t={t} a={hair + 0.35} b={orders} x={1270} y={768} s={62}>hair</Note>
          <Note t={t} a={sh + 0.1} b={orders} x={840} y={456} s={62}>shade</Note>
          <Note t={t} a={gt + 0.1} b={orders} x={740} y={860} s={62}>gate at six</Note>
        </Place>
        {t > orders && gather < 1 && (['guests', 'food', 'flowers'] as Who[]).map((w, i) => <Slip key={w} who={w} x={mix([400, 960, 1520][i], 960, gather)} y={mix([330, 230, 330][i], 520, gather)} s={72} k={popIn(t, orders + i * 0.08) * (1 - gather * 0.4)} a={mix([-8, 3, 9][i], 0, gather)}>{['GATE', 'HIDE', 'HAIR'][i]}</Slip>)}
        {card > 0 && (
          <g transform={`translate(960 540) scale(${card}) rotate(${sn(t, 3) * 1.2})`} strokeLinejoin="round">
            <Rays x={0} y={0} r={900} c="#fff" o={0.6} a={t * 12} />
            <rect x={-330} y={-290} width={660} height={600} rx={40} fill="#4a3a20" opacity={0.22} /><rect x={-340} y={-300} width={680} height={600} rx={40} fill="#fff" stroke={K} strokeWidth={9} />
            <path d="M-340 -170V-260Q-340 -300 -300 -300H300Q340 -300 340 -260V-170Z" fill={PINK} stroke={K} strokeWidth={9} />
            <Txt x={0} y={-206} s={84} c="#fff">ONE PLAN</Txt>
            {['Hair', 'Shade', 'Gate at 6:00'].map((w, i) => <g key={w} transform={`translate(0 ${-88 + i * 134})`}><circle cx={-250} cy={0} r={44} fill={GOLD} stroke={K} strokeWidth={6} /><Txt x={-250} y={19} s={54} c="#4a2c05">{i + 1}</Txt><Txt x={-180} y={22} s={64} c={NAVY} anchor="start">{w}</Txt></g>)}
          </g>
        )}
      </g>
    );
  }
  const rel = wd(6, 'relaxes'), v = cam(t, [[horse, 520, 660, 1.42], [LE(6) + 0.4, 540, 690, 1.6]]);
  return (
    <g>
      <Defs />
      <Lawn t={t} v={v}>
        <ellipse cx={440} cy={960} rx={430} ry={52} fill="#3f6a34" opacity={0.3} />
        <Horse t={t} x={470} y={965} gh={560} dress="flowers" shut={pr(t, rel - 0.3, rel + 0.35)} ear={mix(0.7, -1.1, pr(t, rel - 0.2, rel + 0.5))} ear2={mix(0.7, 1.3, pr(t, rel - 0.1, rel + 0.6))} />
        {[...Array(9)].map((_, i) => { const q = (t * 0.16 + rnd(i)) % 1; return <path key={i} transform={`translate(${120 + rnd(i * 3) * 760 + sn(t, 2.4, i * 0.2) * 40} ${300 + q * 660}) rotate(${sn(t, 1.9, i * 0.3) * 60})`} d="M0 -16Q14 -6 6 14Q-12 8 0 -16Z" fill={i % 2 ? '#9ccb4c' : '#c9dc62'} stroke="#5b7f28" strokeWidth={2.5} opacity={Math.sin(q * Math.PI)} />; })}
        <g transform="translate(880 985)" strokeLinejoin="round"><path d="M-70 -96H70L54 0H-54Z" fill="#8fc7ee" stroke={K} strokeWidth={6} /><ellipse cy={-96} rx={70} ry={17} fill="#d8f0fb" stroke={K} strokeWidth={6} /><path d="M-68 -100Q0 -190 68 -100" stroke={K} strokeWidth={6} fill="none" /></g>
      </Lawn>
    </g>
  );
};

/* 7 — one job, and nothing is where it should be */
const Pyramid: React.FC<{t: number; x: number; y: number; fall: number}> = ({t, x, y, fall}) => {
  const out: any[] = [];
  let n = 0;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5 - r; c++) {
    const i = n++, d = Math.max(0, t - fall - (r === 0 ? 0.12 : 0.02 * (5 - r))), vx = (rnd(i * 3) - 0.5) * 900, X = x + (c - (4 - r) / 2) * 118, Y = y - r * 62;
    const yy = Y - (170 + rnd(i) * 220) * d + 1400 * d * d, land = y + 6 + rnd(i * 7) * 46;
    out.push(<Samosa key={i} x={X + vx * Math.min(d, 0.75)} y={d > 0 ? Math.min(yy, land) : Y + sn(t, 0.16, i * 0.2) * (t > fall - 0.7 && t < fall ? 3 : 0)} a={d > 0 ? Math.min(d, 0.75) * (rnd(i * 5) - 0.5) * 700 : 0} s={1.12} />);
  }
  return <g>{out}</g>;
};
const S7: React.FC<T> = ({t}) => {
  const one = wd(7, 'one'), hang = wd(7, 'hang'), need = wd(7, 'needs', 1) - 0.3, van = wd(7, 'ladder', 2) - 0.35, str = wd(7, 'string', 2) - 0.4, sam = wd(7, 'samosas'), sc = wd(7, 'scissors', 2) - 0.35, tue = wd(7, 'Tuesday');
  if (t < need) {
    const lit = pr(t, hang - 0.15, wd(7, 'garlands') + 0.4, lin) * 60, v = cam(t, [[L(7) - 0.4, 820, 640, 1.3], [hang - 0.3, 760, 600, 1.3], [hang + 0.1, 640, 470, 1.35], [wd(7, 'garlands') + 0.4, 1240, 470, 1.35], [need, 1000, 540, 1.05]]);
    const X = 700, Y = 1020, H = 620;
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} lit={lit}>
          {[...Array(60)].map((_, i) => i < lit && lit - i < 5 && <Glow key={i} x={hookX(i)} y={BEAM + 4} r={46} c="#ff8db7" />)}
          <Ribbon t={t} who="flowers" a={spot('flowers', 1220, 1010, 630, HAND.point)} b={spot('ask', X, Y, H, [470, 495])} taut={0.9} />
          <Actor t={t} id="ask" x={X} y={Y} gh={H} feel="happy" lx={0.7} />
          <Actor t={t} id="flowers" x={1220} y={1010} gh={630} feel={t < hang ? 'open' : 'happy'} wide={Math.abs(sn(t, 0.4))} lx={-0.7} />
          <Basket x={300} y={1010} s={0.9} /><Basket x={1560} y={1015} s={0.95} n={12} />
          <Slip who="flowers" x={960} y={700} s={42} k={popIn(t, one) * (1 - pr(t, hang - 0.35, hang - 0.1))}>1 JOB</Slip>
        </Lawn>
        {t > hang - 0.1 && <g transform={`translate(1400 790) scale(${popIn(t, hang - 0.1)})`}><Num x={0} y={0} s={230}>{Math.min(60, Math.ceil(lit))}</Num></g>}
        <Pop t={t} a={wd(7, 'garlands')} x={1400} y={960} s={100} c="#ffd957" edge={NAVY}>garlands</Pop>
      </g>
    );
  }
  if (t < van) {
    const v = cam(t, [[need, 900, 560, 1.03], [van, 860, 580, 1.2]]), it = [wd(7, 'ladder'), wd(7, 'string'), wd(7, 'scissors')];
    return (
      <g>
        <Defs />
        <Place id="store" v={v} d={1}>
          <Actor t={t} id="ask" x={mix(1900, 1330, pr(t, need - 0.1, need + 0.5, eo))} y={1035} gh={720} feel="worry" lx={-0.8 + pr(t, it[1], it[2]) * 0.3} ly={-0.2} />
          {[[270, 640], [612, 640], [960, 640]].map(([x, y], i) => {
            const k = popIn(t, it[i] - 0.05);
            return k > 0 && (
              <g key={i} transform={`translate(${x} ${y}) scale(${k * 1.15})`}>
                <rect x={-138} y={-190} width={276} height={380} rx={46} fill="#fff" stroke={COL.flowers[0]} strokeWidth={9} strokeDasharray="26 18" strokeDashoffset={-t * 30} opacity={0.93} />
                <g opacity={0.95}>{i === 0 ? <Ladder x={0} y={130} h={270} w={84} /> : i === 1 ? <Yarn x={0} y={-20} r={86} a={sn(t, 3) * 10} /> : <Shears x={0} y={-10} s={2.2} a={sn(t, 3) * 8} />}</g>
                <g transform="translate(96 150)"><circle r={42} fill="#ffd957" stroke={K} strokeWidth={6} /><Txt x={0} y={22} s={60} c={NAVY}>?</Txt></g>
              </g>
            );
          })}
        </Place>
        <Motes t={t} n={20} c="#fff" />
      </g>
    );
  }
  if (t < str) {
    const band = wd(7, "band's"), v = knock(cam(t, [[van, 700, 600, 1.35], [band, 960, 580, 1.1], [str, 1000, 580, 1.14]]), t, van + 0.45, 12), x = mix(2500, 1130, pr(t, van - 0.1, van + 0.5, eo)), tug = Math.max(0, sn(t, 0.5)) * 12;
    return (
      <g>
        <Defs />
        <Place id="gate" v={v} d={1}>
          <Van t={t} x={x - tug * 0.3} y={1010} s={1.18} />
          <Actor t={t} id="run" flip x={420 - tug} y={1030} gh={620} feel="worry" lx={0.4} a={-7} />
          <Puffs t={t} x={x + 300} y={1000} dir={-1} s={1.3} o={1 - pr(t, van + 0.5, van + 1)} />
          {[0, 1, 2, 3].map((i) => { const q = (t * 0.8 + i / 4) % 1; return <g key={i} transform={`translate(${1130 + q * 200 + i * 26} ${470 - q * 230}) rotate(${sn(t, 1, i * 0.3) * 20}) scale(${1.2})`} opacity={Math.sin(q * Math.PI)}><ellipse cx={-10} cy={18} rx={15} ry={11} fill={[PINK, BLUE, VIOLET, '#e08a10'][i]} stroke={K} strokeWidth={4} /><path d="M4 16V-34Q22 -26 24 -8" stroke={K} strokeWidth={6} fill="none" /></g>; })}
        </Place>
        <Note t={t} a={van + 0.35} x={420} y={150} s={72}>ladder</Note>
      </g>
    );
  }
  if (t < sc) {
    const fall = sam + 0.32, v = knock(cam(t, [[str, 900, 640, 1.2], [sam, 880, 700, 1.45], [fall + 0.1, 880, 690, 1.42], [sc, 900, 640, 1.25]]), t, fall + 0.25, 16), pull = pr(t, sam - 0.1, fall, ei), X = 1380 + pull * 90, hd = spot('run', X, 1190, 760, [165, 500]);
    return (
      <g>
        <Defs />
        <Place id="kitchen" v={v} d={1}>
          <g clipPath="url(#counter)">
            <Actor t={t} id="food" x={420} y={1200} gh={760} feel={t > fall ? 'shock' : t > sam - 0.5 ? 'worry' : 'happy'} lx={0.9} ly={0.3} shadow={false} />
            <Actor t={t} id="run" x={X} y={1190} gh={760} feel={t > fall ? 'shock' : 'keen'} lx={t > fall ? -0.6 : 0.5} a={pull * 6} shadow={false} />
          </g>
          <path d={`M${800 + pull * 40} 1012Q${1060} ${1030 - pull * 30} ${hd[0]} ${hd[1]}`} stroke={K} strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M${800 + pull * 40} 1012Q${1060} ${1030 - pull * 30} ${hd[0]} ${hd[1]}`} stroke="#f7d9a0" strokeWidth={7} fill="none" strokeLinecap="round" />
          <g transform="translate(860 1022)"><ellipse rx={360} ry={36} fill="#fff" stroke={K} strokeWidth={7} /><ellipse cy={-5} rx={300} ry={24} fill="#eef6fa" stroke={K} strokeWidth={3} /></g>
          <Pyramid t={t} x={860} y={1012} fall={fall} />
        </Place>
        <Note t={t} a={str + 0.35} b={sc} x={1480} y={150} s={72}>string</Note>
      </g>
    );
  }
  const seen = wd(7, 'last') - 0.1, rev = tue + 0.42;
  if (t < rev) {
    const v = cam(t, [[sc, 960, 560, 1.25], [rev, 960, 560, 1.4]]), days = ['FRI', 'THU', 'WED', 'TUE'], i = Math.min(3, Math.floor(cl((t - seen) / (tue - seen - 0.02)) * 3.001)), fl = cl(((t - seen) / (tue - seen)) * 3 - Math.min(i, 2));
    return (
      <g>
        <Defs />
        <Place id="store" v={v} d={1}>
          <g transform={`translate(${mix(-500, 960, pr(t, sc, sc + 0.4, eo))} 560) rotate(${sn(t, 2.3) * 2})`} strokeLinejoin="round">
            <rect x={-230} y={-250} width={480} height={540} rx={34} fill="#4a3a20" opacity={0.2} /><rect x={-245} y={-270} width={490} height={540} rx={34} fill="#fff" stroke={K} strokeWidth={9} />
            <path d="M-245 -130V-236Q-245 -270 -211 -270H211Q245 -270 245 -236V-130Z" fill={PINK} stroke={K} strokeWidth={9} />
            {[-120, 0, 120].map((x) => <g key={x}><circle cx={x} cy={-250} r={16} fill={K} /><path d={`M${x} -250V-306`} stroke="#cfd9e2" strokeWidth={13} strokeLinecap="round" /></g>)}
            <Txt x={0} y={-160} s={64} c="#fff">last seen</Txt>
            <Txt x={0} y={118} s={158} c={NAVY}>{days[i]}</Txt>
            {t > seen && t < tue && <path d={`M-236 256V${-120 + fl * 60}Q0 ${-160 - fl * 200} 236 ${-120 + fl * 60}V256Z`} fill="#fff8e4" stroke={K} strokeWidth={6} opacity={0.9 * (1 - fl)} />}
            {t > tue - 0.05 && <g opacity={0.8}><path d="M150 268Q170 190 243 170M170 268Q190 210 243 196M205 268L243 226M243 268L160 200" stroke="#a8a296" strokeWidth={4} fill="none" /></g>}
          </g>
          <Shears x={440} y={560} s={2.6} a={-14 + sn(t, 2.6) * 6} />
          <Actor t={t} id="ask" flip x={1500} y={1060} gh={760} feel="worry" lx={-0.8} />
        </Place>
      </g>
    );
  }
  return (
    <g>
      <Defs />
      <Lawn t={t} v={cam(t, [[rev, 620, 560, 1.5], [rev + 0.8, 640, 540, 1.6]])}><Horse t={t} x={330} y={1010} gh={760} dress="flowers" scissors lx={pr(t, rev + 0.2, rev + 0.4) * 1.2 - 0.6} ly={-0.6} ear={0.8} chew={1} /></Lawn>
    </g>
  );
};

/* 8 — a place for everything */
const Folded: React.FC<{x: number; y: number; c: string[]}> = ({x, y, c}) => (
  <g>{c.map((q, i) => <g key={i}><rect x={x - 62 + (i % 2) * 5} y={y - 26 - i * 24} width={124} height={24} rx={11} fill={q} stroke={K} strokeWidth={4.5} /><path d={`M${x - 46} ${y - 17 - i * 24}H${x + 30}`} stroke="#fff" strokeWidth={4} opacity={0.55} strokeLinecap="round" /></g>)}</g>
);
const Jar: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => (
  <g transform={`translate(${x} ${y})`} stroke={K} strokeWidth={4.5} strokeLinejoin="round"><path d="M-30 0Q-38 0 -38 -12V-62Q-36 -76 -26 -78H26Q36 -76 38 -62V-12Q38 0 30 0Z" fill="#eef9fd" /><path d="M-35 -4V-50Q0 -58 35 -50V-4Z" fill={c} stroke="none" /><rect x={-30} y={-96} width={60} height={20} rx={7} fill={GOLD} /><path d="M-24 -60V-20" stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>
);
/** what belongs on the shelves: [x, shelf y, what] */
const STOCK: [number, number, (t: number) => any][] = [
  [270, 890, () => <Basket x={0} y={0} s={0.72} />], [612, 890, (t) => <Drum t={0 * t} x={0} y={-50} s={0.72} hit={0} />], [960, 890, () => <g><Basket x={0} y={0} s={0.72} n={13} /></g>],
  [210, 755, () => <Yarn x={0} y={-34} r={34} />], [320, 755, () => <Yarn x={0} y={-34} r={34} a={80} />], [552, 755, () => <Folded x={0} y={0} c={[PINK, '#ffb93a', '#7db1f2']} />], [690, 755, () => <Jar x={0} y={0} c="#ffb02c" />], [960, 755, () => <Bowl x={0} y={0} s={0.52} full={1} />],
  [200, 620, () => <Jar x={0} y={0} c="#f0357c" />], [290, 620, () => <Jar x={0} y={0} c="#8d5fc0" />], [375, 620, () => <Jar x={0} y={0} c="#54b8a2" />], [612, 620, () => <g>{[[-60, 0], [0, 0], [60, 0], [-30, -44], [30, -44]].map(([a, b], i) => <Samosa key={i} x={a} y={b - 8} s={0.62} />)}</g>], [905, 620, () => <Vase x={0} y={0} s={0.5} />], [1020, 620, () => <Vase x={0} y={0} s={0.5} />],
  [270, 485, () => <Folded x={0} y={0} c={['#c7a6ea', '#fff', VIOLET]} />], [555, 485, () => <Hat k={0} x={0} y={-18} s={0.75} />], [690, 485, () => <Hat k={5} x={0} y={-18} s={0.75} />], [960, 485, () => <Plate x={0} y={-14} s={0.9}><Jalebi x={-36} y={-28} r={34} /><Jalebi x={36} y={-28} r={34} a={90} /></Plate>],
  [270, 345, () => <g transform="scale(.5)"><path d="M-90 -10Q-100 -60 -50 -60H20Q60 -60 60 -100Q60 -116 40 -136L130 -160Q124 -110 104 -86Q92 -20 30 -20H-40Q-56 -20 -52 -8Z" fill="url(#gGold)" stroke={K} strokeWidth={8} /></g>], [612, 345, () => <Folded x={0} y={0} c={['#ffd957', '#ff8db7', '#8fd14a']} />], [960, 345, () => <g>{[-60, 0, 60].map((x) => <g key={x} transform={`translate(${x} 0)`} stroke={K} strokeWidth={4}><path d="M-22 0V-50Q0 -64 22 -50V0Z" fill="#ffe9a8" /><path d="M-14 -56Q0 -90 14 -56" fill="none" /><path d="M0 -40Q12 -22 0 -12Q-12 -22 0 -40Z" fill="#ff9b1e" stroke="none" /></g>)}</g>],
];
const S8: React.FC<T> = ({t}) => {
  const place = wd(8, 'place') - 0.5, ev = wd(8, 'everything'), ev2 = wd(8, 'everything', 2), ord = wd(8, 'order') - 0.1, kind = wd(8, 'not') - 0.1, sh = wd(8, 'shouting');
  if (t < place) {
    const v = cam(t, [[L(8) - 0.4, 1500, 640, 1.3], [place, 1560, 690, 1.45]]);
    return (
      <g>
        <Defs />
        <Place id="study" v={v} d={1}>
          <Wheel t={t} />
          <Book x={1180} y={1010} s={0.9} lines={14} />
          <Fayol t={t} x={1700} y={540} s={1.55} a={-8 + 12 * Math.max(0, sn(t, 1.1))} />
        </Place>
        <Note t={t} a={L(8) - 0.1} x={520} y={180} s={84} c="#fff" bg={PINK}>Fayol's rule</Note>
      </g>
    );
  }
  const v = cam(t, [[place, 700, 560, 1.12], [ev, 680, 580, 1.2], [ev2, 720, 560, 1.08], [ord, 960, 540, 1.03], [kind - 0.2, 960, 540, 1.03], [kind + 0.5, 1240, 430, 1.4], [LE(8) + 0.5, 1260, 420, 1.45]]);
  const N = STOCK.length, when = (i: number) => (i < N / 2 ? ev + (i / (N / 2)) * 0.8 : ev2 + ((i - N / 2) / (N / 2)) * 0.9);
  const lad = ev + 0.15, shA = ev2 + 1.0;
  const fly2 = (a: number, x: number, y: number, i: number) => { const q = pr(t, a, a + 0.42, eo), up = Math.sin(q * Math.PI) * 150; return {x: mix([-200, 960, 2100][i % 3], x, q), y: mix(1250, y, q) - up, r: (1 - q) * (i % 2 ? 200 : -200), land: a + 0.36}; };
  return (
    <g>
      <Defs />
      <Place id="store" v={v} d={1}>
        {STOCK.map(([x, y, draw], i) => {
          const a = when(i), f = fly2(a, x, y, i), o = pr(t, place + 0.35 + (i % 7) * 0.06, place + 0.6 + (i % 7) * 0.06) * (1 - pr(t, a + 0.2, a + 0.4)), hop = Math.max(0, jolt(t, f.land, 0.3)) * 12;
          return (
            <g key={i}>
              {o > 0 && <g opacity={o}><Glow x={x} y={y - 46} r={100} c="#fff3b0" /><g transform={`translate(${x} ${y})`} style={{filter: 'brightness(0) invert(1)'}} opacity={0.85}>{draw(0)}</g></g>}
              {t > a && <g transform={`translate(${f.x} ${f.y - hop}) rotate(${f.r})`}>{draw(t)}</g>}
            </g>
          );
        })}
        {t > lad && (() => { const f = fly2(lad, 1330, 975, 2); return <g transform={`translate(${f.x} ${f.y}) rotate(${f.r * 0.4})`}><Ladder x={0} y={0} h={440} w={110} /></g>; })()}
        {t > shA - 0.4 && (() => { const f = fly2(shA - 0.4, 1300, 470, 1); return <Shears x={f.x} y={f.y} s={0.85} a={f.r} />; })()}
        {[1190, 1245, 1355, 1410, 1465].map((x, i) => { const a = ev2 + 0.2 + i * 0.12; return t > a && <Strand key={x} x={x} y={432} i={i} k={pr(t, a, a + 0.4, eo)} n={6} sway={sn(t, 3, i * 0.2) * 1.5} />; })}
        {/* three shouts, filed away on the last empty shelf */}
        {t > kind && (['guests', 'food', 'flowers'] as Who[]).map((w, i) => {
          const q = pr(t, sh + i * 0.13, sh + 0.42 + i * 0.13), X = mix([1010, 1340, 1640][i], 1215 + i * 125, q), Y = mix([360, 560, 330][i], 302, q), s = mix(1.15, 0.38, q), wob = (1 - q) * Math.sin(t * 40 + i) * 5;
          return <g key={w} transform={`translate(${X + wob} ${Y}) scale(${s})`}><Me t={t} a={kind + i * 0.12} who={w} x={0} y={0}>{q > 0.6 ? 'shh' : '!!!'}</Me></g>;
        })}
      </Place>
      {[ev, ev2].map((a, i) => t > a && t < a + 1.6 && <Sparks key={i} t={t} n={10} x={200} y={200} w={1500} h={700} c="#fff" r={26} />)}
      <Pop t={t} a={place + 0.55} b={ord - 0.1} x={960} y={92} s={84} c="#fff" edge={NAVY}>A place for everything</Pop>
      <Title t={t} a={ord} b={kind + 0.1} x={1480} y={590} s={140} by="FAYOL">ORDER</Title>
    </g>
  );
};

/* 9 — the right people in the wrong places */
const S9: React.FC<T> = ({t}) => {
  const cook = wd(9, 'cook') - 0.35, park = wd(9, 'parking'), cars = wd(9, 'cars'), drv = wd(9, 'driver') - 0.35, they = wd(9, 'They') - 0.25, maps = wd(9, 'maps');
  if (t < cook) {
    const v = cam(t, [[L(9) - 0.4, 960, 560, 1.03], [cook, 960, 600, 1.16]]);
    return (
      <g>
        <Defs />
        <Place id="store" v={v} d={1}>
          {STOCK.map(([x, y, draw], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={0.55}>{draw(0)}</g>)}
          {[[640, 'chef', 'COOK'], [1130, 'cap', 'DRIVER']].map(([x, h, n], i) => {
            const k = popIn(t, L(9) + 0.15 + i * 0.22);
            return k > 0 && (
              <g key={i} transform={`translate(${x} 1010) scale(${k})`}>
                <rect x={-190} y={-700} width={380} height={720} rx={50} fill="#fff" stroke={PINK} strokeWidth={10} strokeDasharray="28 20" strokeDashoffset={-t * 36} opacity={0.94} />
                <g style={{filter: 'brightness(0)'}} opacity={0.2}><Fellow t={0} x={0} y={-70} s={1.3} hat={h as any} legs /></g>
                <Slip who="flowers" x={0} y={-20} s={54}>{n as string}</Slip>
              </g>
            );
          })}
        </Place>
        <Pop t={t} a={wd(9, 'people') - 0.05} x={960} y={110} s={110} c="#fff" edge={NAVY}>People too</Pop>
      </g>
    );
  }
  if (t < drv) {
    const hit = cars + 0.12, v = knock(cam(t, [[cook, 820, 600, 1.25], [park, 900, 640, 1.12], [drv, 1000, 660, 1.2]]), t, hit, 20), x = kf(t, [[cook - 0.2, 200], [park, 640], [park + 0.12, 600], [hit, 905]], lin), b = jolt(t, hit, 0.5), pot = pr(t, hit, hit + 0.5);
    return (
      <g>
        <Defs />
        <Place id="gate" v={v} d={1}>
          <g transform={`rotate(${pot * 12} 1560 1000)`}><Car t={0} x={1500} y={1000} s={1.02} c="#ff8db7" d="#c43a72" /></g>
          <Car t={t} x={x} y={1040} s={1.35} go={t < hit ? 1 : 0} bump={b}>
            <Fellow t={t} x={38} y={56} s={0.62} hat="chef" crush={0.55 + 0.25 * Math.abs(b)} coat="#fff" arms={[62, 70]} feel={t > hit ? 'shock' : 'worry'} lx={0.7} legs={false} />
          </Car>
          {t > hit && [...Array(6)].map((_, i) => { const q = cl((t - hit) / 0.9), g = -2.6 + i * 0.45; return <g key={i} transform={`translate(${1250 + Math.cos(g) * q * 240} ${900 + Math.sin(g) * q * 260 + q * q * 180}) rotate(${q * 300})`} opacity={1 - q}><use href={i % 2 ? '#fRose' : '#fSun'} transform="scale(1.4)" /></g>; })}
          <Poof t={t} a={hit} x={1245} y={960} r={150} c="#fff" />
        </Place>
        <Note t={t} a={cook + 0.4} x={420} y={150} s={72}>the cook</Note>
        {t > hit && <Pop t={t} a={hit} x={1250} y={330} s={130} c="#ffd957" edge={NAVY}>Bump!</Pop>}
      </g>
    );
  }
  if (t < they) {
    const v = cam(t, [[drv, 860, 600, 1.12], [they, 940, 640, 1.3]]);
    return (
      <g>
        <Defs />
        <Place id="kitchen" v={v} d={1}>
          <g clipPath="url(#counter)"><Fellow t={t} x={900} y={1190} s={1.85} hat="cap" skin="#b97a4e" coat="#7db1f2" arms={[30, 58 + sn(t, 0.9) * 9]} feel={t > wd(9, 'jalebis') ? 'grin' : 'keen'} ly={0.6} legs={false} seed={4} /></g>
          {(() => { const [hx, hy] = fellowHand(900, 1190, 1.85, 1, 58 + sn(t, 0.9) * 9), tx = 1060 + sn(t, 0.9) * 50; return <g><path d={`M${hx + 30} ${hy - 60}L${tx} 930`} stroke={K} strokeWidth={20} strokeLinecap="round" /><path d={`M${hx + 30} ${hy - 60}L${tx} 930`} stroke="#dfe7ee" strokeWidth={10} strokeLinecap="round" /><circle cx={hx} cy={hy - 6} r={25} fill="#b97a4e" stroke={K} strokeWidth={8} /></g>; })()}
          <Pan t={t} x={960} y={1010} s={0.96}>
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-150 + i * 150} ${-80 + sn(t, 1.1, i * 0.3) * 6}) scale(1 .6)`}><Road x={0} y={0} s={0.17} n={i} /></g>)}
          </Pan>
        </Place>
        <Note t={t} a={drv + 0.35} x={480} y={150} s={72}>the driver</Note>
      </g>
    );
  }
  const v = cam(t, [[they, 960, 640, 1.2], [LE(9) + 0.5, 960, 650, 1.34]]);
  return (
    <g>
      <Defs />
      <Place id="kitchen" v={v} d={1}>
        <g clipPath="url(#counter)"><Fellow t={t} x={960} y={1130} s={2} hat="cap" skin="#b97a4e" coat="#7db1f2" arms={[58, 58]} feel="happy" legs={false} lx={sn(t, 1.4)} seed={4} ly={0.8} /></g>
        <g transform="translate(960 850)"><ellipse cy={26} rx={640} ry={222} fill="#5a4a30" opacity={0.22} /><ellipse rx={640} ry={222} fill="#fff" stroke={K} strokeWidth={9} /><ellipse rx={560} ry={184} fill="#f3f8fb" stroke={K} strokeWidth={4} />
          <g transform="scale(1 .62)"><Road x={0} y={0} s={0.86} n={0} t={t} /></g>
          {[[-330, -20, 'STOP'], [300, -70, '60']].map(([x, y, w], i) => { const k = popIn(t, wd(9, 'road') + i * 0.16); return k > 0 && <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><path d="M0 0V-84" stroke={K} strokeWidth={11} /><circle cy={-120} r={46} fill="#fff" stroke="#e5484d" strokeWidth={13} /><Txt x={0} y={-107} s={i ? 40 : 27} c={NAVY}>{w as string}</Txt></g>; })}
        </g>
      </Place>
      <Pop t={t} a={maps - 0.05} x={430} y={190} s={104} c="#fff" edge={NAVY}>Road map?</Pop>
    </g>
  );
};
/** a jalebi made by a driver: a roundabout, a crossing, a dead end. With t, a tiny car tries it */
const ROADS = ['M-420 40C-330 -140 -220 150 -110 10A110 110 0 1 1 110 10A110 110 0 1 1 -110 10M110 10C210 -140 300 120 420 -40M0 -100V-190M60 100C130 200 250 190 300 60', 'M-400 0H400M-120 -180V180M160 -160C60 0 260 60 160 180', 'M-380 -100L-100 120L120 -140L380 100M-200 160H240'];
const Road: React.FC<{x: number; y: number; s: number; n: number; t?: number}> = ({x, y, s, n, t}) => {
  const q = t === undefined ? 0 : (t * 0.42) % 1, g = q * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Tube d={ROADS[n % 3]} w={66} />
      <path d={ROADS[n % 3]} stroke="#fff" strokeWidth={6} strokeDasharray="22 20" fill="none" />
      {t !== undefined && <g transform={`translate(${Math.cos(g) * 110} ${10 + Math.sin(g) * 110}) rotate(${(g * 180) / Math.PI + 90})`} stroke={K} strokeWidth={5} strokeLinejoin="round"><rect x={-38} y={-22} width={76} height={44} rx={14} fill="#58b4e8" /><rect x={-14} y={-17} width={30} height={34} rx={6} fill="#dff3fb" /></g>}
    </g>
  );
};

/* 10 — small jobs, for people trained for them */
const JOBS: {hat: any; lady?: boolean; skin?: string; coat: string; icon: (t: number) => any; feel?: Feel}[] = [
  {hat: 'cap', coat: '#7db1f2', icon: () => <Car t={0} x={0} y={34} s={0.24} />},
  {hat: 'chef', coat: '#fff', icon: () => <Jalebi x={0} y={0} r={44} />},
  {hat: 'none', lady: true, coat: '#8fd14a', icon: () => <use href="#fRose" transform="scale(2.4)" />},
  {hat: 'none', coat: '#c7a6ea', icon: () => <Drum t={0} x={0} y={0} s={0.42} hit={0} />},
  {hat: 'none', lady: true, coat: '#ff8db7', icon: () => <g strokeLinejoin="round"><path d="M-34 -10H34L24 40H-24Z" fill="#fff" stroke={K} strokeWidth={5} /><path d="M-24 -10Q0 -56 24 -10" fill="none" stroke={K} strokeWidth={5} /></g>},
];
const S10: React.FC<T> = ({t}) => {
  const swap = wd(10, 'someone') - 0.15, tr = wd(10, 'trained'), div = wd(10, 'division') - 0.35, small = wd(10, 'small'), spec = wd(10, 'specialist') - 0.1, more = wd(10, 'More') - 0.3, same = wd(10, 'same'), jal = wd(10, 'jalebis') - 0.3, once = wd(10, 'once');
  if (t < div) {
    // two rooms side by side, and two people who change places in one jump
    const q = pr(t, swap, swap + 0.75, eio), up = Math.sin(q * Math.PI) * 420, L0 = 470, R0 = 1450, done = t > tr;
    return (
      <g>
        <Defs />
        <clipPath id="hl"><path d="M0 0H1010L910 1080H0Z" /></clipPath><clipPath id="hr"><path d="M1010 0H1920V1080H910Z" /></clipPath>
        <g clipPath="url(#hl)"><g transform="translate(-480 0)"><Place id="kitchen" v={cam(t, [[0, 960, 560, 1.12]], 0.3)} d={1} /></g></g>
        <g clipPath="url(#hr)"><g transform="translate(480 0)"><Place id="gate" v={cam(t, [[0, 960, 560, 1.12]], 0.3)} d={1} /><Car t={0} x={1010} y={905} s={1.12} /></g></g>
        <path d="M1010 -10L910 1090" stroke={K} strokeWidth={24} /><path d="M1010 -10L910 1090" stroke="#fff" strokeWidth={13} />
        <Fellow t={t} x={mix(L0, R0, q)} y={940 - up} s={1.55} hat="cap" skin="#b97a4e" coat="#7db1f2" arms={q > 0 && q < 1 ? [150, 150] : done ? [30, 140] : [20, 20]} feel={q > 0 && q < 1 ? 'open' : done ? 'grin' : 'worry'} lx={q < 0.5 ? 0.8 : -0.5} lean={Math.sin(q * Math.PI) * 24 + q * 360 * (q < 1 ? 1 : 0)} seed={4} legs />
        <Fellow t={t} x={mix(R0, L0, q)} y={940 - up * 0.55} s={1.55} hat="chef" coat="#fff" arms={q > 0 && q < 1 ? [150, 150] : done ? [140, 30] : [20, 20]} feel={q > 0 && q < 1 ? 'open' : done ? 'grin' : 'worry'} lx={q < 0.5 ? -0.8 : 0.5} lean={-Math.sin(q * Math.PI) * 24 - q * 360 * (q < 1 ? 1 : 0)} legs />
        {t < tr + 0.1 && t > swap + 0.7 && [L0, R0].map((x) => <Poof key={x} t={t} a={swap + 0.72} x={x} y={950} r={190} c="#fff" />)}
        <Badge x={800} y={330} k={popIn(t, tr)} s={74} /><Badge x={1130} y={330} k={popIn(t, tr + 0.12)} s={74} />
        <Note t={t} a={tr} x={470} y={130} s={76}>cook cooks</Note><Note t={t} a={tr + 0.12} x={1450} y={130} s={76}>driver drives</Note>
      </g>
    );
  }
  if (t < more) {
    const v = cam(t, [[div, 960, 540, 1.03], [small, 960, 560, 1.06], [more, 960, 600, 1.16]]), q = pr(t, small, small + 0.55, eo), whole = popIn(t, div + 0.15, 0.4);
    const X = (i: number) => 330 + i * 315;
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} clock={false}>
          {JOBS.map((j, i) => { const k = popIn(t, div + i * 0.08); return k > 0 && <Fellow key={i} t={t} x={X(i)} y={1010 + (1 - k) * 200} s={1.22} hat={j.hat} lady={j.lady} skin={['#b97a4e', '#c98a5c', '#d79a6c', '#c08256', '#b57648'][i]} coat={j.coat} hatC="#ff8a2b" arms={t > small + 0.4 ? [70 + sn(t, 1.2, i * 0.2) * 6, 70 - sn(t, 1.2, i * 0.2) * 6] : [18, 18]} feel={t > spec ? 'grin' : t > small ? 'happy' : 'worry'} ly={t > small + 0.4 ? 0.5 : -0.8} apron={i === 1 || i === 4} seed={i * 3 + (i === 0 ? 4 : 0)} hop={t > spec ? Math.max(0, sn(t, 0.6, i * 0.16)) * 22 : 0} grey={i === 3} />; })}
          {JOBS.map((j, i) => {
            const x = mix(960 + (i - 2) * 152, X(i), q), y = mix(770, 730, q) - Math.sin(q * Math.PI) * 120, s = mix(1, 1.12, q);
            return whole > 0 && (
              <g key={i} transform={`translate(${mix(960, x, Math.min(1, whole))} ${y}) scale(${s * whole}) rotate(${Math.sin(q * Math.PI) * (i - 2) * 16})`}>
                <rect x={-76} y={-72} width={152} height={144} rx={q > 0.02 ? 24 : 4} fill={q > 0.02 ? CREAM : '#ffe39a'} stroke={K} strokeWidth={6} />
                {q > 0.3 && <g transform={`scale(${cl((q - 0.3) * 2)})`}>{j.icon(t)}</g>}
              </g>
            );
          })}
          {q < 0.02 && whole > 0 && <g transform={`translate(960 770) scale(${whole})`}><Txt x={0} y={36} s={104} c={NAVY}>1 BIG JOB</Txt></g>}
        </Lawn>
        <Title t={t} a={wd(10, 'division') - 0.05} y={150} s={112} by="FAYOL">DIVISION OF WORK</Title>
        <Pop t={t} a={spec} x={960} y={985} s={120} c="#ffd957" edge={NAVY}>specialists</Pop>
      </g>
    );
  }
  if (t < jal) {
    // the pan and the plates: twice the sweets, the same effort
    const v = cam(t, [[more, 900, 600, 1.1], [jal, 960, 620, 1.18]]), done = pr(t, more + 0.2, same + 0.6, lin);
    return (
      <g>
        <Defs />
        <Place id="kitchen" v={v} d={1}>
          <g clipPath="url(#counter)"><Fellow t={t} x={500} y={1190} s={1.8} hat="chef" coat="#fff" apron arms={[40, 78 + sn(t, 0.52) * 22]} feel="happy" lx={0.5} ly={0.5} legs={false} /></g>
          <Pan t={t} x={470} y={1010} s={0.72}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-150 + i * 150} -82) scale(1 .6)`}><Jalebi x={0} y={0} r={66} a={t * 60} /></g>)}</Pan>
          {[0, 1, 2].map((p) => <Plate key={p} x={1010 + p * 270} y={1010} s={1.02} />)}
          {[...Array(15)].map((_, i) => { const p = i % 3, r = Math.floor(i / 3), a = more + 0.2 + (i / 15) * (jal - more - 0.3), q = pr(t, a - 0.25, a + 0.12, eio); return q > 0 && <g key={i} transform={`translate(${mix(500, 1010 + p * 270 + (r % 2 ? 12 : -8), q)} ${mix(900, 990 - r * 40, q) - Math.sin(q * Math.PI) * 260}) scale(1 .62)`}><Jalebi x={0} y={0} r={76} a={i * 40} /></g>; })}
        </Place>
        {[['effort', 0.42, '#7db1f2', 0], ['done', mix(0.42, 1, done), PINK, 1]].map(([w, q, c, i]: any) => { const k = popIn(t, more + 0.25 + i * 0.12); return k > 0 && (
          <g key={w} transform={`translate(1290 ${150 + i * 130}) scale(${k})`}>
            <rect x={-560} y={-54} width={1130} height={108} rx={54} fill="#fff" stroke={K} strokeWidth={7} />
            <Txt x={-400} y={20} s={58} c={NAVY}>{w}</Txt>
            <rect x={-260} y={-30} width={790} height={60} rx={30} fill="#eaeef5" /><rect x={-260} y={-30} width={790 * q} height={60} rx={30} fill={c} stroke={K} strokeWidth={5} />
          </g>); })}
        {t > wd(10, 'better') && <Sparks t={t} n={8} x={900} y={560} w={800} h={420} c="#fff" r={30} />}
      </g>
    );
  }
  const v = cam(t, [[jal, 1000, 600, 1.3], [once, 980, 560, 1.42], [LE(10) + 0.4, 980, 550, 1.46]]), sw = pr(t, once - 0.75, once - 0.35, back);
  return (
    <g>
      <Defs />
      <Place id="kitchen" v={v} d={1}>
        <Rays x={1000} y={600} r={620} c="#fff3b0" o={0.5 * sw} a={t * 14} />
        <g clipPath="url(#counter)"><Fellow t={t} x={600} y={1160} s={1.75} hat="chef" coat="#fff" apron arms={[20, 104]} feel="grin" lx={0.7} legs={false} /></g>
        {/* the old one is art now */}
        <g transform={`translate(1400 330) rotate(${3 + sn(t, 3) * 2})`}><rect x={-160} y={-110} width={320} height={220} rx={10} fill="url(#gGold)" stroke={K} strokeWidth={7} /><rect x={-132} y={-84} width={264} height={168} fill="#fff" stroke={K} strokeWidth={4} /><Road x={0} y={0} s={0.27} n={0} /></g>
        <Glow x={1000} y={600} r={330} c="#fff3b0" o={sw} />
        <Jalebi t={t} x={1000} y={600} r={190 * Math.max(0.6, sw)} a={-90 + sw * 90 + sn(t, 3) * 4} steam={sw} />
        <Plate x={1000} y={820} s={1.7} />
        <Sparks t={t} n={9} x={760} y={380} w={480} h={420} c="#fff" r={34} />
      </Place>
    </g>
  );
};

/* the wedding on a line of time: five, six, seven o'clock. Used twice */
const TimeLine: React.FC<{t: number; a: number; mins: number; label: string; ok: boolean}> = ({t, a, mins, label, ok}) => {
  const k = popIn(t, a, 0.4), X = (m: number) => 250 + m * 11.8;
  return k <= 0 ? null : (
    <g transform={`translate(0 ${(1 - k) * 500})`} strokeLinejoin="round">
      <rect x={90} y={700} width={1740} height={320} rx={50} fill="#fff" stroke={K} strokeWidth={8} />
      {[0, 60, 120].map((m) => <g key={m}><path d={`M${X(m)} 750V930`} stroke={m === 60 ? PINK : '#a8b2c4'} strokeWidth={m === 60 ? 10 : 6} strokeLinecap="round" /><Txt x={X(m)} y={992} s={52} c={m === 60 ? PINK : NAVY}>{['5:00', '6:00', '7:00'][m / 60]}</Txt></g>)}
      <rect x={X(0)} y={790} width={Math.max(1, X(mins) - X(0))} height={104} rx={26} fill={ok ? '#5cc878' : '#7db1f2'} stroke={K} strokeWidth={7} />
      {mins > 60.5 && <path d={`M${X(60)} 790H${X(mins) - 26}Q${X(mins)} 790 ${X(mins)} 816V868Q${X(mins)} 894 ${X(mins) - 26} 894H${X(60)}Z`} fill="#ff6a5a" stroke={K} strokeWidth={7} />}
      {mins > 24 && <Txt x={(X(0) + X(Math.min(mins, 60))) / 2} y={864} s={ok ? 54 : 58} c={ok ? '#0f4a22' : NAVY}>{ok ? label : '1 hour'}</Txt>}
      {mins > 114 && <Txt x={X(90)} y={864} s={58} c="#fff">too late</Txt>}
      <g transform={`translate(${X(60)} 742)`}><Fellow t={t} x={0} y={0} s={0.62} groom hatC={PINK} coat="#fff3d6" arms={ok ? [150 + sn(t, 0.5) * 12, 150 - sn(t, 0.5) * 12] : [20, 20]} hop={ok ? Math.max(0, sn(t, 0.7)) * 30 : 0} /></g>
    </g>
  );
};
/* 11 — sixty garlands, two minutes each */
const S11: React.FC<T> = ({t}) => {
  const sixty = wd(11, 'Sixty') - 0.25, two = wd(11, 'two') - 0.1, hrs = wd(11, 'two', 2) - 0.75, she = wd(11, 'she') - 0.15;
  const n = pr(t, sixty, wd(11, 'garlands') + 0.4, lin) * 60, v = cam(t, [[L(11) - 0.4, 960, 330, 1.6], [sixty - 0.1, 960, 340, 1.6], [sixty + 0.45, 960, 540, 1.03], [hrs, 960, 560, 1.05], [LE(11) + 0.4, 960, 620, 1.12]]);
  return (
    <g>
      <Defs />
      <Lawn t={t} v={v} lit={n} clock={t < hrs}>
        {[...Array(60)].map((_, i) => i < n && <g key={i} style={{filter: 'brightness(0) invert(1)'}} opacity={0.72}><Strand x={hookX(i)} y={BEAM} i={i} k={1} /></g>)}
        <Actor t={t} id="ask" x={700} y={1010} gh={620} feel={t > hrs ? 'shock' : 'worry'} lx={0.4} ly={-0.8} />
        <Actor t={t} id="flowers" x={1330} y={1010} gh={620} feel="worry" lx={-0.6} ly={-0.3} />
      </Lawn>
      {t < sixty && <Pop t={t} a={L(11) - 0.05} x={960} y={930} s={160} c="#fff" edge={NAVY}>5:00</Pop>}
      <Pop t={t} a={sixty + 0.1} b={hrs} x={500} y={112} s={112} c="#fff" edge={NAVY}>60 garlands</Pop>
      <Pop t={t} a={two} b={hrs} x={1440} y={112} s={104} c="#ffd957" edge={NAVY}>× 2 minutes</Pop>
      <TimeLine t={t} a={hrs} mins={pr(t, hrs + 0.35, wd(11, 'hours') + 0.3) * 120} label="" ok={false} />
      <Pop t={t} a={wd(11, 'hours') - 0.1} b={she} x={960} y={150} s={140} c="#ffd957" edge={NAVY}>2 hours of work</Pop>
      <Pop t={t} a={she} x={960} y={150} s={140} c="#fff" edge="#c42a30">1 hour left!</Pop>
    </g>
  );
};

/* 12 — the stopwatch */
const Glass: React.FC<{x: number; y: number; r: number; children?: any}> = ({x, y, r, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${r * 0.72} ${r * 0.72}L${r * 1.42} ${r * 1.42}`} stroke={K} strokeWidth={r * 0.3} strokeLinecap="round" /><path d={`M${r * 0.78} ${r * 0.78}L${r * 1.4} ${r * 1.4}`} stroke={PINK} strokeWidth={r * 0.2} strokeLinecap="round" />
    <clipPath id="lens"><circle r={r} /></clipPath>
    <circle r={r + 20} fill={K} /><circle r={r + 13} fill="url(#gGold)" /><circle r={r} fill="#eaf6fb" />
    <g clipPath="url(#lens)">{children}</g>
    <circle r={r} fill="none" stroke={K} strokeWidth={6} /><path d={`M${-r * 0.72} ${-r * 0.36}A${r * 0.82} ${r * 0.82} 0 0 1 ${-r * 0.2} ${-r * 0.8}`} stroke="#fff" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>
);
/** sixty numbers of the big round window in the hall become a watch */
const HallClock: React.FC<{sec: number}> = ({sec}) => (
  <g transform="translate(960 130)">
    {[...Array(60)].map((_, i) => <rect key={i} x={i % 5 ? -1.6 : -4} y={-146} width={i % 5 ? 3.2 : 8} height={i % 5 ? 11 : 24} fill={NAVY} transform={`rotate(${i * 6})`} />)}
    <rect x={-5} y={-124} width={10} height={156} rx={5} fill={PINK} transform={`rotate(${sec * 6})`} /><circle r={15} fill={GOLD} stroke={K} strokeWidth={5} />
  </g>
);
const S12: React.FC<T> = ({t}) => {
  const st = wd(12, 'stopwatch'), idea = wd(12, 'idea') - 0.2, fr = wd(12, 'Frederick'), am = wd(12, 'American'), not = wd(12, 'not') - 0.4, push = wd(12, 'push'), study = wd(12, 'Study') - 0.2;
  if (t < idea) {
    const T0 = t < st + 0.25 ? t : st + 0.25, v = cam(t, [[L(12) - 0.4, 1180, 560, 1.12], [st, 980, 470, 1.45], [idea - 0.1, 940, 460, 1.6]]), H = 860, X = 1120, Y = 1140, up = popIn(t, wd(12, 'takes') - 0.05, 0.4), hd = spot('timer', X, Y, H, [42, 262]), fr2 = t > st + 0.25;
    return (
      <g>
        <Defs />
        <Lawn t={T0} v={v} blur>
          <Horse t={T0} x={380} y={1040} gh={620} dress="flowers" chew={1} ear={fr2 ? 1 : 0.2} lx={1} />
          <Actor t={T0} id="timer" x={X} y={Y} gh={H} feel="sly" lx={-0.6} />
          <Watch x={hd[0] - 8} y={hd[1] - 92 * up} r={104 * Math.max(0.01, up)} sec={fr2 ? 0 : 0} press={during(t, st + 0.1, st + 0.4, 0.08)} a={-6} />
        </Lawn>
        <Petals t={T0} n={18} seed={9} />
        {fr2 && <g><rect width={1920} height={1080} fill="#fff" opacity={0.7 * (1 - pr(t, st + 0.25, st + 0.5))} /></g>}
        {fr2 && <Pop t={t} a={st + 0.25} x={1420} y={200} s={150} c="#ffd957" edge={NAVY}>Click!</Pop>}
      </g>
    );
  }
  if (t < not) {
    const v = cam(t, [[idea, 960, 380, 1.6], [fr, 960, 480, 1.25], [am, 960, 560, 1.06], [not, 960, 580, 1.12]]);
    return (
      <g>
        <Defs />
        <Place id="workhall" v={v} d={1}>
          <HallClock sec={(t - idea) * 6} />
          {/* a drawing board with his kind of work on it */}
          <g transform={`translate(960 640) scale(${popIn(t, idea + 0.02, 0.4)})`} strokeLinejoin="round">
            <path d="M-150 150L-210 330M150 150L210 330M0 150V310" stroke={K} strokeWidth={22} strokeLinecap="round" /><path d="M-150 150L-210 330M150 150L210 330M0 150V310" stroke="#d9a05a" strokeWidth={12} strokeLinecap="round" />
            <rect x={-330} y={-190} width={660} height={360} rx={16} fill="#2f7fc0" stroke={K} strokeWidth={9} />
            <g stroke="#fff" opacity={0.28} strokeWidth={2}>{[...Array(12)].map((_, i) => <path key={i} d={`M${-300 + i * 55} -184V164`} />)}{[...Array(6)].map((_, i) => <path key={i} d={`M-324 ${-150 + i * 56}H324`} />)}</g>
            {[[-170, 0, 92, 12, 1], [0, 58, 58, 8, -1.5], [150, -30, 78, 10, 1.15]].map(([x, y, R, n, d], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t * 40 * d + i * 9})`} fill="none" stroke="#fff" strokeWidth={6}><circle r={R * 0.78} /><circle r={R * 0.28} />{[...Array(n)].map((_, j) => <path key={j} d={`M-9 ${-R * 0.78}L-6 ${-R}H6L9 ${-R * 0.78}`} transform={`rotate(${(j * 360) / n})`} />)}</g>)}
          </g>
          <Hat k={3} x={960 + 250} y={452} s={0.9 * popIn(t, am - 0.05)} a={8} />
        </Place>
        <Note t={t} a={fr - 0.05} x={530} y={975} s={92} c="#fff" bg="#17858f">Frederick Taylor</Note>
        <Note t={t} a={am + 0.1} x={1500} y={975} s={80}>engineer</Note>
        <Motes t={t} n={20} c="#fff" />
      </g>
    );
  }
  if (t < study) {
    const no = popIn(t, push + 0.22, 0.3), sh = t < push + 0.3 ? Math.max(0, sn(t, 0.3)) * 26 : 0, v = knock(cam(t, [[not, 960, 640, 1.3], [study, 960, 640, 1.42]]), t, push + 0.24, 14);
    return (
      <g>
        <Defs />
        <Place id="workhall" v={v} d={1}>
          <HallClock sec={(t - idea) * 6} />
          <Brass x={1060} y={930} s={1.55} lean={6 + sh * 0.4} />
          <g transform={`translate(${mix(200, 560 + sh, pr(t, not, not + 0.4, eo))} 720)`}><path d="M-340 -78H150V-142L330 0L150 142V78H-340Z" fill="#ff6a5a" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d="M-318 -52H172" stroke="#fff" strokeWidth={13} opacity={0.4} strokeLinecap="round" /><Txt x={-50} y={36} s={98} c="#fff">FASTER!</Txt></g>
          {no > 0 && <g transform={`translate(560 720) scale(${no})`} strokeLinecap="round"><path d="M-210 -210L210 210M210 -210L-210 210" stroke={K} strokeWidth={66} /><path d="M-210 -210L210 210M210 -210L-210 210" stroke="#e5484d" strokeWidth={44} /></g>}
        </Place>
      </g>
    );
  }
  const q = pr(t, study - 0.05, study + 0.5, eo), gx = mix(2300, 968, q), gy = 505;
  return (
    <g>
      <Defs />
      <Lawn t={t} v={cam(t, [[study, 900, 560, 1.18], [LE(12) + 0.4, 920, 540, 1.3]])}>
        <Ladder x={860} y={1012} h={400} w={92} />
        <Strand x={hookX(29)} y={BEAM} i={29} k={1} />
        <Actor t={t} id="hang" x={hookX(29) - 97} y={892} gh={400} feel="keen" lx={0.5} shadow={false} />
        <Glass x={gx} y={gy} r={190}><g transform={`scale(2.3) translate(${-gx} ${-gy})`}><Place id="lawn" v={{cx: 960, cy: 540, z: 1}} d={1} /><Hooks lit={0} /><Strand x={hookX(29)} y={BEAM} i={29} k={1} /><Actor t={t} id="hang" x={hookX(29) - 97} y={892} gh={400} feel="keen" lx={0.5} shadow={false} /></g></Glass>
      </Lawn>
      <Pop t={t} a={study + 0.1} x={960} y={950} s={140} c="#ffd957" edge={NAVY}>Study the work</Pop>
    </g>
  );
};

/* 13 — twelve movements, and only four are needed */
const S13: React.FC<T> = ({t}) => {
  const hangs = wd(13, 'hangs'), count = wd(13, 'count'), down = wd(13, 'Down'), fetch = wd(13, 'fetch'), str = wd(13, 'string'), cut = wd(13, 'cut'), up = wd(13, 'up'), lad2 = wd(13, 'ladder', 2), twelve = wd(13, 'Twelve'), hall = wd(13, 'Only') - 0.35, four = wd(13, 'four'), motion = wd(13, 'Motion') - 0.1, waste = wd(13, 'wasted') - 0.1, rem = wd(13, 'removes');
  if (t < hall) {
    const H = 400, G = 1010, UP = 892, hx = hookX(26), sx = hx - 97, table = 1330;
    const when = [down, wd(13, 'ladder') + 0.15, fetch, str, cut, cut + 0.4, up, lad2, lad2 + 0.25, lad2 + 0.42, twelve - 0.12, twelve + 0.05];
    const y = kf(t, [[down, UP], [down + 0.45, G], [up - 0.05, G], [lad2 + 0.1, UP]]), x = kf(t, [[down + 0.45, sx], [fetch + 0.35, table - 130], [cut + 0.25, table - 130], [up - 0.05, sx]]);
    const high = y < G - 6, walk = !high && ((t > down + 0.45 && t < fetch + 0.35) || (t > cut + 0.25 && t < up - 0.05)), back0 = t > cut + 0.25;
    const v = cam(t, [[L(13) - 0.3, 860, 600, 1.5], [count, 900, 620, 1.45], [down, 960, 660, 1.4], [fetch, 1130, 690, 1.4], [cut + 0.2, 1130, 690, 1.4], [lad2, 960, 660, 1.35], [hall, 960, 660, 1.3]]);
    const nn = when.filter((a) => t > a).length, hd = spot('timer', 560, 1012, 430, [42, 262]);
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v}>
          <g transform="translate(1390 1012)" strokeLinejoin="round"><path d="M-130 -150H130V-126H-130ZM-112 -126L-122 0M112 -126L122 0" fill="#fff" stroke={K} strokeWidth={7} strokeLinecap="round" />{t < str && <Yarn x={-60} y={-180} r={30} />}{t < cut - 0.2 && <Shears x={50} y={-178} s={0.72} a={90} />}<path d="M-140 -154H140V-140Q105 -112 70 -140Q35 -112 0 -140Q-35 -112 -70 -140Q-105 -112 -140 -140Z" fill="#ff8db7" stroke={K} strokeWidth={5} /></g>
          <Ladder x={sx + 26} y={G + 4} h={440} w={92} />
          <Strand x={hx} y={BEAM} i={0} k={pr(t, hangs - 0.4, hangs + 0.4)} />
          <Strand x={hx + 31.6} y={BEAM} i={1} k={pr(t, lad2 + 0.2, twelve + 0.2)} />
          {walk || high === false ? <Actor t={t} id={walk ? 'run' : 'lead'} flip={back0} x={x} y={y - (walk ? Math.abs(Math.sin(t * 15)) * 14 : 0)} gh={H} feel="keen" lx={0.6} /> : <Actor t={t} id="hang" x={sx} y={y} gh={H} feel="keen" shadow={false} />}
          {t > str && t < cut + 0.25 && <g><Yarn x={1290} y={770} r={30} a={t * 200} /><path d={`M1310 760Q1360 730 1420 770`} stroke="#c4914a" strokeWidth={6} fill="none" /></g>}
          {t > cut - 0.2 && t < cut + 0.25 && <Shears x={1420} y={790} s={1} a={-70 + Math.sin(t * 30) * 10} />}
          <Actor t={t} id="timer" flip x={560} y={1012} gh={430} feel="keen" lx={0.8} />
          <Watch x={560 + (560 - hd[0])} y={hd[1] - 40} r={44} sec={(t - hangs) * 14} />
        </Lawn>
        {when.map((a, i) => <MoveCard key={i} k={i} n={i + 1} x={152 + i * 147} y={962} s={0.56 * popIn(t, a, 0.25)} />)}
        {t > down && <g transform={`translate(1690 200) scale(${1 + 0.25 * during(t, twelve, twelve + 0.4)})`}><circle r={136} fill={PINK} stroke={K} strokeWidth={9} /><circle r={116} fill="none" stroke="#fff" strokeWidth={6} /><Txt x={0} y={30} s={150} c="#fff">{nn}</Txt><Txt x={0} y={74} s={28} c="#fff">movements</Txt></g>}
      </g>
    );
  }
  const v = knock(cam(t, [[hall, 960, 560, 1.03], [rem, 960, 560, 1.06], [LE(13) + 0.5, 960, 560, 1.1]]), t, rem + 0.25, 14);
  return (
    <g>
      <Defs />
      <Place id="workhall" v={v} d={1}>
        <HallClock sec={(t - hall) * 6} />
        <rect x={60} y={352} width={1800} height={586} rx={60} fill="#fff" opacity={0.55} />
        {[...Array(12)].map((_, i) => {
          const need = i > 7, row = Math.floor(i / 6), col = i % 6, x0 = 230 + col * 292, y0 = 512 + row * 268, a = rem - 0.05 + i * 0.055, d = Math.max(0, t - a), inn = pr(t, hall + i * 0.02, hall + 0.3 + i * 0.02, eo);
          const g = need ? popIn(t, four + (i - 8) * 0.09) : 0, m = need ? pr(t, rem + 0.5, rem + 1) : 0, wob = !need && t > waste && t < a ? Math.sin(t * 38 + i) * 2.4 : 0;
          return <g key={i}><MoveCard k={i} n={i + 1} x={mix(mix(152 + i * 147, x0, inn), 380 + (i - 8) * 387, m)} y={mix(mix(962, y0, inn), 640, m) + (need ? 0 : 1500 * d * d)} s={mix(0.56, 0.95, inn) * (1 + 0.06 * g + 0.34 * m)} glow={g} a={wob + (need ? 0 : d * 90 * (i % 2 ? 1 : -1))} o={!need && t > waste ? 0.95 : 1} />{!need && t > waste && <Badge x={x0 + 86} y={y0 - 92 + 1500 * d * d} k={popIn(t, waste + i * 0.05)} s={34} ok={false} />}</g>;
        })}
      </Place>
      <Pop t={t} a={four - 0.05} b={motion} x={960} y={140} s={130} c="#fff" edge="#1f7a3a">Only 4 needed</Pop>
      <Title t={t} a={motion} y={130} s={112} by="TAYLOR">MOTION STUDY</Title>
    </g>
  );
};

/* 14 — forty seconds each */
const Platform: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => (
  <g strokeLinejoin="round">
    {[...Array(Math.round((x1 - x0) / 190) + 1)].map((_, i, a) => <g key={i}><path d={`M${mix(x0 + 26, x1 - 26, i / (a.length - 1))} ${y}V1012`} stroke={K} strokeWidth={24} /><path d={`M${mix(x0 + 26, x1 - 26, i / (a.length - 1))} ${y}V1006`} stroke="#e8b064" strokeWidth={13} /></g>)}
    <path d={`M${x0 + 20} 1000L${x0 + 200} ${y + 20}M${x1 - 20} 1000L${x1 - 200} ${y + 20}`} stroke={K} strokeWidth={16} /><path d={`M${x0 + 20} 1000L${x0 + 200} ${y + 20}M${x1 - 20} 1000L${x1 - 200} ${y + 20}`} stroke="#ffd58e" strokeWidth={8} />
    <rect x={x0} y={y - 3} width={x1 - x0} height={27} rx={8} fill="#f0c78c" stroke={K} strokeWidth={6} /><path d={`M${x0 + 14} ${y + 5}H${x1 - 14}`} stroke="#fff" strokeWidth={5} opacity={0.6} />
  </g>
);
/** her work place after the study: platform, a rail of ready garlands at her shoulder. n = garlands already up; bloom = the strings on the rail get their flowers */
const Work: React.FC<{t: number; n: number; feel?: Feel; bloom?: number; children?: any}> = ({t, n, feel = 'happy', bloom = 1, children}) => {
  const f = n % 1, i = Math.min(59, Math.floor(n + 0.0001)), from = hookX(hookOf(Math.max(i === 30 ? 30 : 0, i - 1))), X = mix(from, hookX(hookOf(i)), pr(f, 0, 0.3, lin)) - 97, lift = Math.sin(cl((f - 0.1) / 0.8) * Math.PI) * 5;
  return (
    <g>
      <Platform x0={-90} x1={2010} y={892} />
      {[X - 230, X - 30].map((x) => <g key={x}><path d={`M${x} 892V612`} stroke={K} strokeWidth={15} /><path d={`M${x} 892V612`} stroke="#cfd9e2" strokeWidth={8} /></g>)}
      <path d={`M${X - 255} 612H${X - 5}`} stroke={K} strokeWidth={17} strokeLinecap="round" /><path d={`M${X - 255} 612H${X - 5}`} stroke="#eef3f7" strokeWidth={9} strokeLinecap="round" />
      {[...Array(6)].map((_, j) => j < 60 - Math.ceil(n - 0.001) && <g key={j}><path d={`M${X - 236 + j * 38} 606q${sn(t, 1.4, j * 0.2) * 6} 70 0 142`} stroke={K} strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M${X - 236 + j * 38} 606q${sn(t, 1.4, j * 0.2) * 6} 70 0 142`} stroke="#f7d9a0" strokeWidth={5} fill="none" strokeLinecap="round" /><Strand x={X - 236 + j * 38} y={620} i={i + j} n={8} s={0.95} k={cl(bloom * 6 - j)} sway={sn(t, 1.3, j * 0.1) * 3} /></g>)}
      {children && children(X)}
      <Actor t={t} id="hang" x={X} y={892 - lift} gh={400} feel={feel} lx={0.5} ly={-0.4} shadow={false} />
    </g>
  );
};
const S14: React.FC<T> = ({t}) => {
  const n = garlands(t), time = wd(14, 'Time') - 0.35, sixty = wd(14, 'Sixty') - 0.3, std = wd(14, 'standard') - 0.1, forty = wd(14, 'forty');
  if (t < time) {
    const cut = wd(14, 'cut'), ga = wd(14, 'garlands', 1) - 0.45, sh = wd(14, 'shoulder'), v = cam(t, [[L(14) - 0.4, 1370, 640, 1.42], [cut - 0.2, 1370, 650, 1.55], [ga + 0.2, 1370, 650, 1.55], [sh + 0.4, 1330, 610, 1.4], [time, 1280, 600, 1.42]]);
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} n={n}>
          <Work t={t} n={n} bloom={pr(t, ga, ga + 0.8, lin)}>{(X: number) => { const q = cl((t - cut + 0.45) / 0.8); return q > 0 && q < 1 && <Shears x={X - 250 + q * 220} y={760} s={0.85} a={90 + Math.sin(t * 34) * 9} />; }}</Work>
          <Actor t={t} id="timer" flip x={960} y={1012} gh={430} feel="happy" lx={0.8} />
        </Lawn>
        <Note t={t} a={cut - 0.1} b={cut + 1.2} x={520} y={130} s={80}>string: ready</Note>
        <Note t={t} a={sh - 0.2} x={520} y={130} s={80}>all within reach</Note>
        {['take', 'step', 'lift', 'tie'].map((w, i) => { const on = Math.floor((n % 1) * 4) === i && n > 0; return <g key={w} transform={`translate(${960 + i * 225} 990) scale(${popIn(t, sh - 0.7 + i * 0.1) * (on ? 1.14 : 1)})`}><rect x={-96} y={-48} width={192} height={96} rx={48} fill={on ? '#3fae5a' : '#fff'} stroke={K} strokeWidth={7} /><Txt x={0} y={20} s={56} c={on ? '#fff' : NAVY}>{w}</Txt></g>; })}
      </g>
    );
  }
  if (t < sixty) {
    const v = cam(t, [[time, 900, 560, 1.12], [std, 960, 540, 1.05], [sixty, 960, 540, 1.1]]), rd = [41, 39, 40], w = [time + 0.3, time + 0.62, time + 0.94], big = pr(t, std + 0.55, std + 1), k = popIn(t, time, 0.4);
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} blur>
          <Actor t={t} id="timer" x={1610} y={1120} gh={800} feel={t > forty ? 'grin' : 'keen'} lx={-0.9} />
        </Lawn>
        <Watch x={620} y={700} r={248 * k} sec={t < forty - 0.35 ? (t - time) * 22 : mix(0, 40, pr(t, forty - 0.35, forty + 0.25))} text={t > forty ? '40 s' : undefined} />
        {rd.map((r, i) => <g key={i} transform={`translate(1080 ${560 + i * 130}) scale(${popIn(t, w[i]) * (1 - big)})`}><rect x={-120} y={-54} width={240} height={108} rx={30} fill="#fff" stroke={K} strokeWidth={7} /><Txt x={0} y={26} s={74} c={NAVY}>{`${r} s`}</Txt></g>)}
        <g transform={`translate(1110 700) scale(${popIn(t, std + 0.85, 0.4)})`}><rect x={-190} y={-140} width={380} height={270} rx={44} fill="#5cc878" stroke={K} strokeWidth={9} /><Txt x={0} y={-66} s={42} c="#0f4a22">standard time</Txt><Txt x={0} y={70} s={140} c="#fff">40 s</Txt></g>
        <Title t={t} a={wd(14, 'Time') - 0.05} y={140} s={112} by="TAYLOR">TIME STUDY</Title>
      </g>
    );
  }
  const v = cam(t, [[sixty, 960, 560, 1.03], [LE(14) + 0.5, 900, 600, 1.12]]);
  return (
    <g>
      <Defs />
      <Lawn t={t} v={v} n={n} clock={false}><Work t={t} n={n} feel="grin" /></Lawn>
      <Pop t={t} a={sixty + 0.05} x={640} y={130} s={120} c="#fff" edge={NAVY}>60 × 40 seconds</Pop>
      <Pop t={t} a={wd(14, 'minutes')} x={1500} y={130} s={120} c="#ffd957" edge={NAVY}>= 40 min</Pop>
      <TimeLine t={t} a={sixty} mins={mix(120, 40, pr(t, wd(14, 'garlands', 2), wd(14, 'forty', 2) + 0.2))} label="40 minutes" ok={t > wd(14, 'forty', 2) - 0.1} />
    </g>
  );
};

/* 15 — eight foremen for one worker */
const S15: React.FC<T> = ({t}) => {
  const eight = wd(15, 'Eight') - 0.1, exp = wd(15, 'expert') - 0.35, three = wd(15, 'three') - 0.3, love = wd(15, 'love'), fay = wd(15, 'Fayol') - 0.35, need = wd(15, 'needed'), chair = wd(15, 'chair');
  if (t < three) {
    const HP: P[] = [[250, 400], [600, 400], [250, 690], [600, 690], [1320, 400], [1670, 400], [1320, 690], [1670, 690]];
    const land = (i: number) => eight + i * 0.13, hits = [...Array(8)].filter((_, i) => t > land(i) + 0.25).length, v = knock(cam(t, [[L(15) - 0.4, 960, 700, 1.5], [eight - 0.2, 960, 690, 1.5], [eight + 0.5, 960, 540, 1.03], [three, 960, 560, 1.06]]), t, eight + 0.3, 10, 1.1);
    const lean = hits ? sn(t, 0.5) * hits * 1.6 : 0;
    return (
      <g>
        <Defs />
        <Place id="workhall" v={v} d={1}>
          <HallClock sec={(t - L(15)) * 6} />
          {HP.map(([x, y], i) => t > land(i) + 0.2 && <g key={i}><path d={`M${x < 960 ? x + 95 : x - 95} ${y - 20}Q${(x + 960) / 2} ${y - 90} ${960 + lean * 4} 700`} stroke="#0d5b66" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${x < 960 ? x + 95 : x - 95} ${y - 20}Q${(x + 960) / 2} ${y - 90} ${960 + lean * 4} 700`} stroke="#35b3bd" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
          <Brass x={960} y={985} s={1.12} lean={lean} happy={hits ? 0 : 1} />
          {HP.map(([x, y], i) => {
            const a = land(i), p = t < a ? 0 : pr(t, a, a + 0.3, ei), hop = Math.max(0, jolt(t, a + 0.3, 0.35)) * 26, k = popIn(t, exp + i * 0.05);
            return t > a && <g key={i}><Hat k={i} x={x} y={mix(-160, y, p) - hop} s={1.25} a={(1 - p) * 60} />{k > 0 && <g transform={`translate(${x} ${y + 74}) scale(${k})`}><rect x={-150} y={-34} width={300} height={68} rx={34} fill="#fff" stroke={K} strokeWidth={6} /><Txt x={0} y={14} s={38} c="#0d5b66">{FOREMEN[i]}</Txt></g>}</g>;
          })}
        </Place>
        {t < eight + 0.15 && <Note t={t} a={L(15) - 0.05} x={960} y={150} s={92} c="#fff" bg="#17858f">Taylor’s idea</Note>}
        {t < eight + 0.15 && [-1, 1].map((d) => <Hat key={d} k={d > 0 ? 4 : 0} x={960 + d * 560} y={620 + sn(t, 1.6, d * 0.25) * 26} s={1.7 * popIn(t, wd(15, 'stranger') + (d + 1) * 0.12)} a={sn(t, 1.9, d * 0.3) * 12} />)}
        <Pop t={t} a={eight + 0.1} x={960} y={130} s={130} c="#fff" edge="#0d5b66">8 foremen</Pop>
        <Note t={t} a={exp + 0.1} x={300} y={196} s={58} c="#fff" bg="#17858f">planning</Note><Note t={t} a={exp + 0.2} x={1620} y={196} s={58} c="#fff" bg="#17858f">production</Note>
      </g>
    );
  }
  if (t < fay) {
    const v = cam(t, [[three, 960, 540, 1.03], [fay, 960, 520, 1.14]]), on = (i: number) => pr(t, love - 0.3 + i * 0.14, love + 0.05 + i * 0.14, back);
    const hd: [string, number, number, number, number, boolean, P][] = [['guests', 530, 1130, 5, 0, true, [352, 48]], ['food', 1000, 1140, 0, 1, false, [350, 70]], ['flowers', 1540, 1130, 1, 2, false, [492, 48]]];
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} blur>
          {hd.map(([id, x, y, hat, i, fl, px]) => { const h = spot(id as any, x, y, 860, px, fl), q = on(i); return <g key={id}><Actor t={t} id={id as any} flip={fl} x={x} y={y} gh={860} feel={q > 0.8 ? (i === 1 ? 'grin' : 'laugh') : 'sly'} lx={[0.7, sn(t, 1.1) > 0 ? 1 : -1, -0.7][i]} ly={-0.3} a={q > 0.9 ? sn(t, 0.7, i * 0.3) * 2 : 0} /><Hat k={hat} x={h[0]} y={mix(h[1] - 420, h[1] + 8, q)} s={0.98} a={(1 - q) * 50 + sn(t, 0.7, i * 0.3) * 3} /></g>; })}
        </Lawn>
        {[...Array(6)].map((_, i) => { const q = (t * 0.8 + i / 6) % 1; return <path key={i} transform={`translate(${220 + i * 300 + sn(t, 1.1, i * 0.2) * 24} ${330 - q * 240}) scale(${1.6 * Math.sin(q * Math.PI)})`} d="M0 14C-34 -8 -18 -34 0 -16C18 -34 34 -8 0 14Z" fill={PINK} stroke={K} strokeWidth={4} />; })}
      </g>
    );
  }
  const sw = pr(t, fay + 0.3, need), drop = pr(t, need + 0.12, chair + 0.02, ei), v = knock(cam(t, [[fay, 1300, 620, 1.2], [LE(15) + 0.5, 1370, 640, 1.32]]), t, chair, 10);
  return (
    <g>
      <Defs />
      <Place id="study" v={v} d={1}>
        <Wheel t={t} />
        <Fayol t={t} x={mix(1400 + sn(t, 0.8) * 34 * sw, 1735, pr(t, need, chair, eio))} y={mix(500, 700, drop)} s={1.35} a={sn(t, 0.8) * 16 * sw * (1 - drop) + drop * 10} faint={drop} />
        {t > fay + 0.4 && t < chair && [0, 1, 2].map((i) => <Spark key={i} x={1400 + Math.cos(t * 5 + i * 2.1) * 150} y={330 + Math.sin(t * 5 + i * 2.1) * 34} r={26} c="#ffc233" />)}
        <Poof t={t} a={chair} x={1735} y={800} r={170} c="#fff" />
      </Place>
      <g transform={`translate(${mix(-600, 470, pr(t, fay + 0.05, fay + 0.5, eo))} 540)`} strokeLinejoin="round">
        {[['FAYOL', '1 boss', PINK], ['TAYLOR', '8 bosses', '#17858f']].map(([a, b, c], i) => <g key={a} transform={`translate(0 ${-150 + i * 300})`}><rect x={-330} y={-125} width={660} height={250} rx={44} fill="#fff" stroke={K} strokeWidth={9} /><path d="M-330 -34V-81Q-330 -125 -286 -125H286Q330 -125 330 -81V-34Z" fill={c} stroke={K} strokeWidth={9} /><Txt x={0} y={-56} s={64} c="#fff">{a}</Txt><Txt x={0} y={78} s={94} c={NAVY}>{b}</Txt></g>)}
      </g>
    </g>
  );
};

/* 16 — rest is part of the plan */
const S16: React.FC<T> = ({t}) => {
  const n = garlands(t), sit = wd(16, 'sit') - 0.2, fat = wd(16, 'fatigue') - 0.35, tired = wd(16, 'tired') - 0.35, rest = wd(16, 'rest') - 0.45, last = wd(16, 'last') - 0.3, jal = wd(16, 'jalebi'), horse = wd(16, 'horse') - 0.35;
  if (t < tired) {
    const S = t > sit, v = cam(t, [[L(16) - 0.4, 960, 440, 1.25], [sit - 0.4, 960, 500, 1.2], [sit + 0.3, 900, 640, 1.35], [fat, 900, 620, 1.3], [tired, 920, 600, 1.35]]), H = 600, X = 800, Y = 1035, dr = S ? Math.exp(-(t - sit) * 8) * Math.sin((t - sit) * 24) * 14 : 0;
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} n={n}>
          <Platform x0={-90} x1={2010} y={892} />
          {S ? <g><Stool x={X - 111} y={1037} s={0.88} /><Actor t={t} id="savour" x={X} y={Y + dr} gh={H} feel={t < sit + 0.7 ? 'shock' : 'happy'} lx={0.6} ly={-0.2} /></g> : <Actor t={t} id="hang" x={hookX(30) - 97} y={892} gh={400} feel="worry" shadow={false} />}
          <Actor t={t} id="flowers" x={1330} y={1035} gh={690} feel={S ? 'happy' : 'open'} wide={Math.abs(sn(t, 0.4))} lx={-0.8} ly={0.4} />
        </Lawn>
        <Pop t={t} a={L(16) - 0.05} b={sit} x={960} y={130} s={130} c="#fff" edge={NAVY}>30 of 60</Pop>
        <Title t={t} a={fat} x={700} y={140} s={112} by="TAYLOR">FATIGUE STUDY</Title>
      </g>
    );
  }
  if (t < last) {
    // tired: the hand slows down; then the plan, with the rest inside it
    const e = kf(t, [[tired, 0.6], [rest - 0.2, 0.12], [rest + 0.7, 1]], eio), slow = (t - tired) * mix(1, 0.5, cl((t - tired) / 2)), v = cam(t, [[tired, 960, 540, 1.1], [last, 960, 560, 1.2]]), q = pr(t, rest + 0.1, rest + 0.6), X = (m: number) => 280 + m * 30.2;
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} blur>
          <g>
            {q < 0.5 && <Strand x={spot('hang', 520, 1130, 760, HAND.hang)[0]} y={spot('hang', 520, 1130, 760, HAND.hang)[1] + 10 + Math.sin(slow * 4) * 12} s={1.9} i={2} />}
            {q < 0.5 ? <Actor t={t} id="hang" x={520} y={1130} gh={760} feel="worry" lx={0.3} ly={0.5} a={Math.sin(slow * 4) * 3} /> : <g><Stool x={370} y={1010} s={1.02} /><Actor t={t} id="savour" x={492} y={1008} gh={700} feel="bliss" /></g>}
          </g>
        </Lawn>
        <g transform={`translate(1240 ${mix(480, 300, q)}) scale(${popIn(t, tired + 0.1) * mix(1.25, 0.9, q)})`} strokeLinejoin="round">
          <rect x={-270} y={-120} width={540} height={240} rx={48} fill="#fff" stroke={K} strokeWidth={12} /><rect x={270} y={-54} width={40} height={108} rx={14} fill={K} />
          <rect x={-240} y={-90} width={480 * e} height={180} rx={26} fill={e < 0.35 ? '#ff6a5a' : '#5cc878'} stroke={K} strokeWidth={6} /><path d="M16 -70L-52 14H-6L-20 72L54 -16H6Z" fill="#ffd957" stroke={K} strokeWidth={7} />
        </g>
        <Pop t={t} a={wd(16, 'slows') - 0.1} b={rest + 0.05} x={1240} y={760} s={110} c="#fff" edge="#c42a30">slower…</Pop>
        {q > 0 && <g transform={`translate(0 ${(1 - q) * 500})`} strokeLinejoin="round">
          <rect x={90} y={690} width={1740} height={330} rx={50} fill="#fff" stroke={K} strokeWidth={8} />
          <Txt x={X(0) - 10} y={766} s={54} c={NAVY} anchor="start">the plan</Txt>
          {([[0, 20, '20 min work', '#7db1f2'], [20, 25, 'rest', PINK], [25, 45, '20 min work', '#7db1f2']] as [number, number, string, string][]).map(([a, b, w, c], i) => <g key={i}><rect x={X(a)} y={796 - (i === 1 ? 16 * (1 + sn(t, 0.8)) * 0.5 : 0)} width={X(b) - X(a)} height={118} rx={18} fill={c} stroke={K} strokeWidth={7} /><Txt x={(X(a) + X(b)) / 2} y={874 - (i === 1 ? 16 * (1 + sn(t, 0.8)) * 0.5 : 0)} s={i === 1 ? 50 : 58} c={i === 1 ? '#fff' : NAVY}>{w}</Txt></g>)}
          {[[0, '5:05'], [20, '5:25'], [25, '5:30'], [45, '5:50']].map(([m, w]: any) => <Txt key={w} x={X(m)} y={980} s={44} c={NAVY}>{w}</Txt>)}
        </g>}
      </g>
    );
  }
  if (t < horse) {
    const v = cam(t, [[last, 960, 540, 1.1], [jal, 980, 520, 1.5], [horse, 980, 510, 1.6]]), H = 700, hd = spot('savour', 820, 1010, H, HAND.sweet), y = kf(t, [[last, 80], [jal + 0.1, hd[1] - 34]], eio);
    return (
      <g>
        <Defs />
        <Place id="sweetworld" v={v} d={1}>
          <Rays x={hd[0] + 88} y={y} c="#fff6c8" o={0.5} a={t * 9} /><Glow x={hd[0] + 88} y={y} r={360} c="#fff3b0" />
          <Stool x={698} y={1012} s={1.02} />
          <Actor t={t} id="savour" x={820} y={1010} gh={H} feel={t > jal ? 'bliss' : 'happy'} lx={0.6} ly={-0.5} />
          <Jalebi t={t} x={hd[0] + 88} y={y} r={98} a={sn(t, 3) * 8} steam={1} />
        </Place>
        <Sparks t={t} n={14} x={100} y={60} w={1720} h={800} c="#fff" r={22} />
      </g>
    );
  }
  const quick = wd(16, 'quicker') - 0.15, H = 680, X = 700, hd = spot('savour', X, 1010, H, HAND.sweet), v = cam(t, [[horse, 960, 560, 1.25], [quick, 1000, 520, 1.4], [LE(16) + 0.5, 1040, 500, 1.5]]), nose = 1 - pr(t, horse - 0.1, horse + 0.28, eo);
  return (
    <g>
      <Defs />
      <Lawn t={t} v={v} n={30} clock={false}>
        <Horse t={t} x={1500 + nose * 900} y={1005} gh={690} flip dress="flowers" syrup={1} chew={t < quick + 0.6 ? 1.4 : 0} lx={t > quick + 0.3 ? 1 : -0.4} ly={t > quick + 0.3 ? -1 : 0.3} ear={t > quick ? 0.9 : 0} ear2={t > quick + 0.35 ? -1 : 0.6} />
        <Stool x={X - 119} y={1012} s={0.99} />
        <Actor t={t} id="savour" x={X} y={1010} gh={H} feel="shock" lx={1} />
        {[...Array(9)].map((_, i) => { const q = cl((t - horse - 0.12 - rnd(i) * 0.15) / 0.8); return q > 0 && q < 1 && <circle key={i} cx={hd[0] + 60 + (rnd(i * 3) - 0.4) * 220 * q} cy={hd[1] - 30 - 70 * Math.sin(q * 3) + 420 * q * q} r={9} fill="#ffb02c" stroke="#9c4f10" strokeWidth={3} />; })}
        <path d={`M${hd[0] + 40} ${hd[1] - 60}q14 -20 34 -10M${hd[0] + 118} ${hd[1] - 30}q8 18 -8 34`} stroke="#ea8a12" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.9} />
      </Lawn>
      <Petals t={t} n={10} />
    </g>
  );
};

/* 17 — ten to six */
const UN = ['#f2a52c', '#8fd14a', '#7db1f2', '#c7a6ea', '#ff8db7', '#ffd957'];
const S17: React.FC<T> = ({t}) => {
  const last = wd(17, 'last') - 0.1, up = wd(17, 'up'), here = wd(17, 'Here') - 0.25, drums = wd(17, 'drums'), groom = wd(17, 'groom'), forty = wd(17, 'forty') - 0.15, three = wd(17, 'Three') - 0.3, open = wd(17, 'open') - 0.15, look = wd(17, 'look') - 0.1, two = wd(17, 'two') - 0.1, close = wd(17, 'close');
  if (t < here) {
    const n = garlands(t), v = cam(t, [[L(17) - 0.4, 960, 330, 1.6], [last - 0.2, 960, 360, 1.6], [last + 0.3, 930, 560, 1.55], [up - 0.05, 930, 560, 1.5], [up + 0.35, 960, 540, 1.03]]), b = t - up;
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} n={n} shake={b > 0 ? Math.exp(-b * 1.5) * 2.4 : 0}>
          <Work t={t} n={Math.min(n, 59.999)} feel={b > 0 ? 'laugh' : 'keen'} />
          <Actor t={t} id="flowers" x={1420} y={1012} gh={600} feel={b > 0 ? 'grin' : 'happy'} lx={-0.8} ly={-0.6} />
          {b > 0 && [...Array(60)].map((_, i) => { const d = b - Math.abs(i - 29) * 0.012; return d > 0 && d < 0.6 && <Spark key={i} x={hookX(i)} y={BEAM + 40 + (i % 3) * 36} r={40 * Math.sin((d / 0.6) * Math.PI)} c="#fff" />; })}
        </Lawn>
        {t < last && <Pop t={t} a={L(17) - 0.05} x={440} y={230} s={170} c="#fff" edge={NAVY}>5:50</Pop>}
        <Confetti t={t} a={up} x={960} y={420} n={90} v={1700} />
        <Pop t={t} a={up} x={960} y={150} s={170} c="#ffd957" edge={NAVY}>60!</Pop>
      </g>
    );
  }
  if (t < three) {
    const beat = Math.abs(sn(t, 0.52)), v = cam(t, [[here, 960, 700, 1.4], [groom, 960, 660, 1.25], [forty + 0.3, 960, 560, 1.03], [three, 960, 560, 1.06]]), V = {...v, cy: v.cy + beat * 7};
    const gx = pr(t, groom - 0.4, groom + 0.2, eo);
    return (
      <g>
        <Defs />
        <Place id="gate" v={fix(V)} d={1}>
          {/* forty uncles, four rows of ten */}
          {[3, 2, 1, 0].map((r) => [...Array(10)].map((_, c) => {
            const i = r * 10 + c, a = forty + (3 - r) * 0.1 + Math.abs(c - 4.5) * 0.035, k = pr(t, a, a + 0.32, back), s = 0.92 - r * 0.115, x = 960 + (c - 4.5) * (194 - r * 22) + (r % 2 ? 40 : 0), y = 1050 - r * 74, h = Math.max(0, sn(t, 0.52, i * 0.13)) * 34, arm = 120 + sn(t, 0.52, i * 0.21) * 42;
            return k > 0 && <Fellow key={i} t={t} x={x} y={y + (1 - k) * 500} s={s} hat="turban" hatC={['#e8447f', '#ff8a2b', '#17a08f', '#8d5fc0'][(i * 7) % 4]} coat={UN[(i * 5) % 6]} skin={['#c98a5c', '#b97a4e', '#d79a6c'][i % 3]} grey={i % 3 !== 1} arms={[arm, 180 - arm + 60]} feel={i % 2 ? 'grin' : 'laugh'} hop={h} lean={sn(t, 1.04, i * 0.09) * 7} seed={i} />;
          }))}
          {t < forty + 0.5 && <g opacity={1}>
            <Fellow t={t} x={960} y={mix(860, 1030, gx)} s={mix(0.7, 1.35, gx) * (gx > 0 ? 1 : 0) * (1 - pr(t, forty + 0.2, forty + 0.5))} groom hatC={PINK} coat="#fff3d6" arms={[130 + sn(t, 0.52) * 20, 130 - sn(t, 0.52) * 20]} hop={beat * 20} />
          </g>}
          {[-1, 1].map((d) => <g key={d} opacity={1}><Drum t={t} x={960 + d * mix(1300, t < forty ? 430 : 830, pr(t, here, drums, eo))} y={(t < forty ? 830 : 830) - beat * 26} s={mix(1.5, 1.1, pr(t, forty, forty + 0.3))} /></g>)}
        </Place>
        {[...Array(10)].map((_, i) => { const q = (t * 1.2 + i / 10) % 1; return <g key={i} transform={`translate(${(i * 197 + 90) % 1900} ${520 - q * 420}) rotate(${sn(t, 0.8, i * 0.2) * 24}) scale(1.7)`} opacity={Math.sin(q * Math.PI)}><ellipse cx={-10} cy={18} rx={13} ry={10} fill={UN[i % 6]} stroke={K} strokeWidth={4} /><path d="M2 16V-30Q20 -22 22 -6" stroke={K} strokeWidth={5} fill="none" /></g>; })}
        <Pop t={t} a={forty + 0.15} x={960} y={120} s={130} c="#ffd957" edge={NAVY}>40 dancing uncles</Pop>
        <Petals t={t} n={24} seed={5} />
      </g>
    );
  }
  // the three of them again, the same frame as at "ME!"
  const breath = pr(t, three + 0.1, open), op = t > open, lk = t > look, d1 = t > two + 0.15, d2 = t > close - 0.15;
  const dir = (i: number) => (!lk ? [0.4, 0, -0.4][i] : [1, t < look + 0.55 ? -1 : 1, -1][i]);
  const v = cam(t, [[three, 960, 560, 1.1], [open + 0.3, 960, 470, 1.24], [look + 0.4, 960, 460, 1.27], [LE(17) + 0.5, 960, 480, 1.2]]);
  return (
    <g>
      <Defs />
      <Lawn t={t} v={v} n={60} clock={false}>
        <Actor t={t} id="guests" flip x={450} y={1100 - breath * 8} gh={840} feel={d1 ? 'calm' : op ? 'open' : 'keen'} wide={0.95} lx={d1 ? 1 : dir(0)} sq={-breath * 0.3 + (d1 ? 0.3 : 0)} />
        <Actor t={t} id="food" x={980} y={1110 - breath * 8} gh={840} feel={d2 ? 'happy' : op ? 'open' : 'keen'} wide={0.95} lx={d2 ? 0.8 : dir(1)} sq={-breath * 0.3 + (d2 ? 0.3 : 0)} />
        <Actor t={t} id="flowers" x={1570} y={1100 - breath * 8} gh={840} feel={op ? 'open' : 'keen'} wide={0.95} lx={dir(2)} sq={-breath * 0.3} />
      </Lawn>
      {[[d1, two + 0.15, 250, 'guests'], [d2, close - 0.15, 984, 'food']].map(([on, a, x, w]: any) => on && <Badge key={w} x={x} y={118} k={popIn(t, a)} s={64} />)}
    </g>
  );
};

/* 18 — one voice, one straight line */
const S18: React.FC<T> = ({t}) => {
  const bring = wd(18, 'Bring'), says = wd(18, 'one') - 0.3, does = wd(18, 'does') - 0.35, end = wd(18, 'line') + 0.12;
  if (t < says) {
    const v = cam(t, [[L(18) - 0.4, 1040, 520, 1.24], [says, 1080, 520, 1.32]]), W = [1560, 1012], X = 760, Y = 1052, H = 690;
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} n={60} clock={false}>
          <Horse t={t} x={600} y={925} gh={580} dress="royal" ear={0.8} lx={1} />
          <Ribbon t={t} who="flowers" a={spot('flowers', W[0], W[1], 690, HAND.point)} b={spot('ask', X, Y, H, [470, 495])} taut={1} w={20} len={pr(t, bring, bring + 0.35, eo)} />
          <Actor t={t} id="ask" x={X} y={Y} gh={H} feel="happy" lx={0.8} />
          <Actor t={t} id="flowers" x={W[0]} y={W[1]} gh={690} feel="open" wide={0.4 + 0.5 * Math.abs(sn(t, 0.36))} lx={-1} />
          <Slip who="flowers" x={1300} y={222} s={52} k={popIn(t, wd(18, 'gate') - 0.1)} a={2}>TO THE GATE!</Slip>
        </Lawn>
      </g>
    );
  }
  if (t < does) {
    const q = t - says, x = 980 - q * 230, H = 640, HX = x + 560, rein = spot('lead', x, 1010, H, HAND.rein, true), bit = horseSpot(HX, 985, 600, [1290, 330], true), v = cam(t, [[says, 1130, 560, 1.22], [does, 900, 560, 1.2]]);
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} n={60}>
          <Horse t={t} x={HX} y={985} gh={600} flip walk={q * 0.7} go={0.9} dress="royal" ear={0.7} lx={0.6} />
          <Ribbon t={t} who="flowers" a={bit} b={rein} taut={0.85} w={11} />
          <Actor t={t} id="lead" flip x={x} y={1010 - Math.abs(Math.sin(t * 5)) * 7} gh={H} feel="happy" lx={-0.6} />
        </Lawn>
        <Petals t={t} n={18} />
        <Note t={t} a={says + 0.3} x={1500} y={140} s={92} c="#fff" bg={PINK}>1 voice</Note>
      </g>
    );
  }
  if (t < end) {
    const q = pr(t, does + 0.15, wd(18, 'line'), eio), A = [1480, 800], B = [190, 560], P0 = [mix(A[0], B[0], q), mix(A[1], B[1], q)], a = (Math.atan2(B[1] - A[1], B[0] - A[0]) * 180) / Math.PI, v = cam(t, [[does, 960, 540, 1.03], [end, 940, 560, 1.12]]), gh = 0.34 * (1 - pr(t, does + 0.6, does + 1.4));
    return (
      <g>
        <Defs />
        <Place id="aerial" v={v} d={1}>
          {gh > 0 && <Tube d={line(pathPts(9, 1))} w={78} o={gh} />}
          <path d={`M${A[0]} ${A[1]}L${P0[0]} ${P0[1]}`} stroke="#5f7a24" strokeWidth={50} opacity={0.22} strokeLinecap="round" transform="translate(6 12)" />
          <path d={`M${A[0]} ${A[1]}L${P0[0]} ${P0[1]}`} stroke={COL.flowers[2]} strokeWidth={44} strokeLinecap="round" /><path d={`M${A[0]} ${A[1]}L${P0[0]} ${P0[1]}`} stroke={PINK} strokeWidth={31} strokeLinecap="round" /><path d={`M${A[0]} ${A[1] - 7}L${P0[0]} ${P0[1] - 7}`} stroke="#ff8db7" strokeWidth={7} strokeLinecap="round" />
          <TopHorse t={t} x={P0[0] + 115} y={P0[1] + 21} a={a} s={0.95} go={q < 1 ? 1 : 0} /><TopHer t={t} x={P0[0]} y={P0[1]} a={a} s={1.5} go={q > 0 && q < 1 ? 1 : 0} />
        </Place>
        <Slip who="flowers" x={250} y={400} s={48} k={popIn(t, does + 0.1)}>GATE</Slip>
        <Pop t={t} a={wd(18, 'perfectly')} x={960} y={300} s={140} c="#fff" edge="#a5134d">Straight!</Pop>
      </g>
    );
  }
  const v = cam(t, [[end, 960, 580, 1.16], [LE(18) + 1, 960, 600, 1.08]]);
  return (
    <g>
      <Defs />
      <Place id="gate" v={v} d={1}>
        <Horse t={t} x={1010} y={1010} gh={640} flip dress="royal" ear={0.7} lx={0.6} />
        <Fellow t={t} x={330} y={1020} s={1.28} groom hatC={PINK} coat="#fff3d6" arms={[20, 60]} lean={Math.sin(cl((t - end) / 0.8) * Math.PI) * 14} />
        <Actor t={t} id="ask" x={1560} y={1035} gh={650} feel="grin" lx={-0.6} />
      </Place>
      <Confetti t={t} a={end} x={960} y={300} n={70} v={1500} />
    </g>
  );
};

/* 19 — three bosses, three orders, and this time they are jalebis */
const Treat: React.FC<{t: number; x: number; y: number; who: Who; s?: number; eaten?: number}> = ({t, x, y, who, s = 1, eaten = 0}) => (
  <Plate x={x} y={y} s={s} c={COL[who][0]}><g transform="translate(0 -30) scale(1 .72)">{eaten < 1 && <g opacity={1 - eaten}><Jalebi x={0} y={0} r={70} t={t} steam={0.9} /></g>}</g></Plate>
);
const S19: React.FC<T> = ({t}) => {
  const three2 = wd(19, 'three', 2), eat = wd(19, 'Eat') - 0.1, first = wd(19, 'first'), happy = wd(19, 'This') - 0.35, obey = wd(19, 'obey'), end = LE(19) + 0.9, rec = LE(19) + 1.5;
  if (t < happy) {
    const v = cam(t, [[L(19) - 0.4, 960, 540, 1.03], [eat, 960, 545, 1.06], [happy, 930, 540, 1.16]]), a = [L(19) + 0.1, L(19) + 0.35, L(19) + 0.6], G = slide(t, a[0], -620), F = slide(t, a[1], 760), W = slide(t, a[2], 700), X = 800, Y = 1052, H = 690;
    const pg = spot('guests', 170 + G.dx, 1012, 690, [790, 290]), pf = spot('food', 1290 + F.dx, 985, 680, [66, 70]), pw = spot('flowers', 1720 + W.dx, 1012, 690, [70, 200]);
    const ey = t < eat ? sn(t, 1.2) : sn(t, 0.7);
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} n={60} clock={false}>
          <Horse t={t} x={840} y={925} gh={580} dress="flowers" ear={ey > 0 ? 0.8 : -0.8} ear2={ey > 0 ? -0.3 : 0.6} lx={ey > 0 ? 1 : -1} />
          {([['guests', pg, [395, 495]], ['flowers', pw, [622, 440]], ['food', pf, [622, 440]]] as [Who, P, P][]).map(([w, p], i) => t > eat + i * 0.12 && <Ribbon key={w} t={t} who={w} a={[p[0], p[1] + 14]} b={spot('ask', X, Y, H, [[250, 505], [470, 505], [462, 480]][i] as P)} taut={0.1} seed={i * 2} len={pr(t, eat + i * 0.12, eat + 0.4 + i * 0.12, eo)} w={13} />)}
          <Actor t={t} id="ask" x={X} y={Y} gh={H} feel={t > three2 ? 'grin' : 'happy'} lx={t < a[1] + 0.3 ? -0.8 : ey} />
          <Actor t={t} id="guests" x={170 + G.dx} y={1012} gh={690} a={G.a * 0.5} feel={t > eat ? 'open' : 'grin'} wide={0.3 + 0.6 * Math.abs(sn(t, 0.36))} lx={0.8} />
          <Actor t={t} id="food" x={1290 + F.dx} y={985} gh={680} a={F.a * 0.5} feel={t > eat ? 'open' : 'grin'} wide={0.3 + 0.6 * Math.abs(sn(t, 0.36, 0.3))} lx={-0.8} />
          <Actor t={t} id="flowers" x={1720 + W.dx} y={1012} gh={690} a={W.a * 0.5} feel={t > eat ? 'open' : 'grin'} wide={0.3 + 0.6 * Math.abs(sn(t, 0.36, 0.6))} lx={-0.8} />
          <Treat t={t} x={pg[0]} y={pg[1] - 6} who="guests" s={0.86} /><Treat t={t} x={pf[0]} y={pf[1] - 6} who="food" s={0.86} /><Treat t={t} x={pw[0]} y={pw[1] - 6} who="flowers" s={0.86} />
        </Lawn>
        {([['guests', 330, 100, -2], ['food', 960, 82, 0], ['flowers', 1590, 100, 2]] as [Who, number, number, number][]).map(([w, x, y, r], i) => <Slip key={w} who={w} x={x} y={y} s={56} a={r} k={popIn(t, wd(19, 'mine') - 0.15 + i * 0.16) * (1 + 0.1 * during(t, first, first + 0.35))}>EAT MINE FIRST!</Slip>)}
        <Petals t={t} n={14} />
      </g>
    );
  }
  if (t < end) {
    const v = cam(t, [[happy, 960, 600, 1.16], [obey, 940, 590, 1.3], [end, 960, 580, 1.4]]), H = 760, X = 850, bite = [obey + 0.1, obey + 0.7, obey + 1.3];
    return (
      <g>
        <Defs />
        <Lawn t={t} v={v} n={60} clock={false}>
          <Horse t={t} x={1720} y={975} gh={620} flip dress="flowers" ear={0.9} lx={0.9} ly={0.5} />
          <Stool x={X - 134} y={1022} s={1.12} />
          <Actor t={t} id="savour" x={X} y={1020} gh={H} feel={t > obey - 0.1 ? (t % 0.9 < 0.45 && t > obey + 0.6 ? 'laugh' : 'bliss') : 'grin'} lx={0.8} ly={0.4} />
          <g transform="translate(1180 1030)" strokeLinejoin="round"><path d="M-210 -170H210V-140H-210ZM-180 -140L-196 0M180 -140L196 0" fill="#fff" stroke={K} strokeWidth={8} strokeLinecap="round" /><path d="M-222 -176H222V-150Q148 -112 74 -150Q0 -112 -74 -150Q-148 -112 -222 -150Z" fill="#ffd957" stroke={K} strokeWidth={6} /></g>
          <g transform="translate(1180 845)">{(['guests', 'food', 'flowers'] as Who[]).map((w, i) => <Treat key={w} t={t} x={-150 + i * 150} y={0} who={w} s={0.62} eaten={pr(t, bite[i], bite[i] + 0.12)} />)}</g>
          {(() => { const hd = spot('savour', X, 1020, H, HAND.sweet), i = t < bite[0] ? -1 : t < bite[1] ? 0 : t < bite[2] ? 1 : 2; return i >= 0 && <Jalebi x={hd[0] + 34} y={hd[1] - 36} r={50} t={t} steam={1} a={t * 20} />; })()}
        </Lawn>
        <Petals t={t} n={20} />
        {t > obey && [...Array(7)].map((_, i) => { const q = (t * 0.6 + i / 7) % 1; return <path key={i} transform={`translate(${[130, 1090, 260, 1190, 390, 1290, 500][i] + sn(t, 1.3, i * 0.2) * 26} ${560 - q * 420}) scale(${1.9 * Math.sin(q * Math.PI)})`} d="M0 14C-34 -8 -18 -34 0 -16C18 -34 34 -8 0 14Z" fill={[VIOLET, BLUE, PINK][i % 3]} stroke={K} strokeWidth={4} />; })}
      </g>
    );
  }
  const v = cam(t, [[end, 960, 540, 1.03], [end + 8, 960, 540, 1.1]]), peek = pr(t, rec + 2.6, rec + 3.3, eo);
  return (
    <g>
      <Defs />
      <Place id="sweetworld" v={v} d={1} />
      <Sparks t={t} n={8} x={40} y={40} w={1840} h={1000} c="#fff" r={20} />
      <Recap t={t} a={rec - 0.5} rows={['Unity of command: one worker, one boss', 'Order: a place for everything and everyone', 'Division of work: small jobs, for specialists', 'Work study: motion, time and fatigue', 'Fayol says one boss. Taylor says eight.']} />
      {/* somebody would like to see that jalebi more closely */}
      <Horse t={t} x={2290 - peek * 160} y={1500} gh={880} flip dress="flowers" shadow={false} ear={0.8} ear2={sn(t, 1.7) * 0.8} lx={0.6} ly={0.2} chew={t > rec + 4 ? 1 : 0} syrup={pr(t, rec + 4, rec + 4.3)} />
      <Jalebi t={t} x={1640} y={mix(1240, 880, popIn(t, rec + 1.6, 0.5))} r={96 * (1 - pr(t, rec + 3.9, rec + 4.1))} a={sn(t, 3) * 8} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [GOLD, 960, 400]},
  {C: S2, k: 'cut'},
  {C: S3, k: 'cut'},
  {C: S4, k: 'cut'},
  {C: S5, k: 'cut'},
  {C: S6, from: [PINK, 960, 540]},
  {C: S7, from: [PINK, 960, 540]},
  {C: S8, k: 'zoom'},
  {C: S9, k: 'dis'},
  {C: S10, k: 'zoom'},
  {C: S11, from: [GOLD, 960, 500]},
  {C: S12, k: 'cut'},
  {C: S13, k: 'cut'},
  {C: S14, k: 'cut'},
  {C: S15, from: ['#17858f', 960, 540]},
  {C: S16, k: 'cut'},
  {C: S17, from: [GOLD, 960, 540]},
  {C: S18, k: 'cut'},
  {C: S19, k: 'dis'},
];
