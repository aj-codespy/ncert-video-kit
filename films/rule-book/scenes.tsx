// "What If a Game Had No Rules?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Layer, Motes, Place, Pop, Rays, Shimmer, Spark, Sparks, Streaks, Tag, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Armband, Banana, Beam, Bird, Board, Book, Bubble, Butterfly, CREAM, Calendar, Can, Card, Cup, Digits, Dust, Eraser, Football, GRAPE, GRAPE2, Girl, GirlWalk, Goal, HUES, Heart, Ink, Lantern, Letter, Light, Loud, Mark, Members, Note, OUT, Open, PINK, Paint, Pen, Pencil, Petals, Pitch, Plate, Player, SUN, Sapling, Scale, Scroll, Shade, Strip, TEAM, ToolBox, Watch, Waves, Whistle, Years, at, hop, lin, popIn, type Feel} from './cast';

type T = {t: number};
const BIG = {c: GRAPE, edge: '#ffffff'}; // big words: grape letters with a white edge
/** the ball after a kick: from a to b, h high, spinning */
const arc = (p: number, ax: number, ay: number, bx: number, by: number, h: number): [number, number] => [mix(ax, bx, p), mix(ay, by, p) - Math.sin(p * Math.PI) * h];

/* 0  Two teams. One ball. No rules. ... forty-one to a banana, and both teams are winning. What went wrong? */
const RUN0: [number, number, number, number, number][] = [
  // who, start x, end x, y, size
  [5, -60, 560, 925, 1.32], [10, 1980, 1400, 925, 1.3], [1, 90, 640, 955, 1.45], [7, 1830, 1290, 955, 1.45], [2, -160, 400, 990, 1.5], [8, 2060, 1500, 985, 1.4], [0, 160, 700, 1010, 1.62], [6, 1740, 1275, 1010, 1.62], [4, 300, 770, 1035, 1.7], [11, 1610, 1400, 1035, 1.6],
];
const S0: React.FC<T> = ({t}) => {
  const ball = wd(0, 'ball'),
    no = wd(0, 'No') - 0.05,
    ten = wd(0, 'After') - 0.35,
    score = wd(0, 'the') - 0.12,
    forty = wd(0, 'forty-one'),
    ban = wd(0, 'banana'),
    both = wd(0, 'both') - 0.2,
    win = wd(0, 'winning'),
    what = wd(0, 'What') - 0.15;
  if (t < ten) {
    // the two teams storm in, stop, and stare at one ball
    const p = pr(t, -0.6, ball + 0.02, (q) => 1 - (1 - q) ** 1.6),
      go = t < ball,
      kick = pr(t, no - 0.02, no + 0.16, eo),
      fl = pr(t, no + 0.08, ten + 0.1, lin),
      drop = pr(t, ball - 0.75, ball, (q) => q * q),
      b = hop(t, ball, 0.36) * 110;
    const v = knock(fly(t, [[0, 960, 600, 1.02], [ball - 0.1, 960, 690, 1.22], [no, 960, 730, 1.36], [no + 0.15, 1000, 720, 1.3], [ten, 1500, 640, 1.14]]), t, ball, 22);
    const [bx, by] = fl > 0 ? arc(fl, 1080, 880, 2300, 420, 150) : [960, mix(-260, 975, drop) - b];
    return (
      <g>
        <Paint />
        <Pitch t={t} v={v} />
        <Layer v={v}>
          {RUN0.map(([w, a, z, y, s], i) => (
            <Player key={w} t={t} who={w} x={mix(a, z, p) + (t > no + 0.1 ? (t - no - 0.1) * (180 + 60 * rnd(i)) : 0)} y={y} s={s} act={go || t > no + 0.1 ? 'run' : 'hold'} ph={(go ? p * 5.4 : t * 4.2) + i * 0.37} flip={TEAM[w].team === 1 && t < no + 0.12} feel={go ? 'brave' : t < no ? 'shock' : 'joy'} dir={go ? 0.4 : 0.9} ly={go ? 0 : 0.8} />
          ))}
          {(
            <Girl t={t} id={t > no - 0.04 ? 'kick' : 'confused'} x={t > no - 0.04 ? 930 : 960} y={1052} gh={600} mood={t > no ? 'laugh' : t > ball + 0.2 ? 'happy2' : 'shock'} ly={t < ball - 0.75 ? 0 : t < ball ? -0.9 : 0.8} lx={t < ball - 0.75 ? sn(t, 0.9) : 0.3} sq={1 - 0.07 * hop(t, ball, 0.3) + (kick > 0 ? 0.05 * (1 - kick) : 0)} a={kick * -4} />
          )}
          <Football x={bx} y={by} r={46} a={t * 520} sy={1 - 0.3 * hop(t, ball, 0.14)} sx={1 + 0.22 * hop(t, ball, 0.14)} sh={fl > 0 ? undefined : 1024} />
          <Dust t={t} a={ball} x={960} y={1020} r={190} n={14} c="#fff6dc" />
          <Dust t={t} a={no + 0.06} x={1090} y={890} r={120} n={9} c="#ffffff" />
        </Layer>
        {fl > 0.15 && <Streaks t={t} n={16} o={0.55} v={4200} y0={160} y1={820} />}
      </g>
    );
  }
  if (t < score) {
    // ten minutes of it: up and down the pitch, with a net for a cape and a hat for a goal
    const w = kf(t, [[ten, 0], [ten + 0.62, 420], [ten + 1.2, -260], [score + 0.3, 480]]),
      dirn = t < ten + 0.6 || t > ten + 1.2 ? 1 : -1,
      v = fly(t, [[ten, 940, 660, 1.16], [score, 980, 640, 1.08]]);
    const who: [number, number, number][] = [[10, 905, 1.25], [5, 930, 1.35], [7, 950, 1.42], [3, 975, 1.42], [2, 1005, 1.6], [6, 1020, 1.62], [0, 1045, 1.68]];
    const px = (i: number) => 700 + i * 130 + (i % 2) * 60 + w * (0.72 + 0.09 * i) - 260;
    return (
      <g>
        <Paint />
        <Pitch t={t} v={{...v, cx: v.cx + w * 0.3}} />
        <Layer v={v}>
          {who.map(([k, y, s], i) => {
            const net = k === 3,
              hat = k === 6;
            return (
              <Player
                key={k} t={t} who={k} x={px(i)} y={y} s={s} act="run" ph={t * 4.4 + i * 0.4} flip={dirn < 0} feel={i % 3 === 1 ? 'shock' : 'joy'} dir={0.8}
                up={hop((t * 1.3 + i * 0.31) % 1, 0, 0.5) * 14}
                back={net ? <g transform={`rotate(${sn(t, 0.4) * 6} -20 -90)`}><path d={`M-14 -92Q-70 ${-96 + sn(t, 0.3) * 8} -150 ${-70 + sn(t, 0.33) * 18}L-138 ${10 + sn(t, 0.3) * 14}Q-70 -10 -20 -26Z`} fill="#fff" fillOpacity=".55" stroke={OUT} strokeWidth={2.6} />{[0, 1, 2, 3, 4].map((q) => <path key={q} d={`M${-30 - q * 25} ${-92 + q * 4}L${-34 - q * 23} ${-18 + q * 6}M-18 ${-84 + q * 13}L-142 ${-60 + q * 16}`} stroke="#fff" strokeWidth={3} />)}</g> : undefined}
                hat={k === 0 ? <g transform="translate(0 -30)"><path d="M-46 0Q0 14 46 0L30 -6L26 -34Q0 -44 -26 -34L-30 -6Z" fill="url(#gTeal)" stroke={OUT} strokeWidth={3} /></g> : k === 7 ? <g transform="translate(0 -30) scale(1.1)"><path d="M-30 6V-8Q0 -22 30 -8V6Q0 -6 -30 6ZM-24 -10L-14 -34L0 -18L14 -34L24 -10Z" fill="url(#gYellow)" stroke={OUT} strokeWidth={3} /></g> : undefined}
                inR={hat ? <g transform={`translate(16 -26) rotate(${sn(t, 0.5) * 10})`}><Football x={0} y={-26} r={20} a={t * 200} /><path d="M-34 -28H34L22 14Q0 22 -22 14Z" fill="url(#gPink)" stroke={OUT} strokeWidth={3} /><path d="M-48 -28H48" stroke={OUT} strokeWidth={8} strokeLinecap="round" /><path d="M-46 -28H46" stroke={PINK} strokeWidth={4} strokeLinecap="round" /></g> : undefined}
              />
            );
          })}
          {[0, 1, 2, 3].map((i) => <Dust key={i} t={t} a={ten + 0.1 + i * 0.4} x={500 + i * 280} y={1010} r={110} n={8} c="#f4fbe0" />)}
        </Layer>
        <Watch x={1610} y={250} s={1.25 * popIn(t, ten + 0.12)} q={pr(t, ten + 0.3, score - 0.05, lin)} />
        <Streaks t={t * dirn} n={10} o={0.35} v={2600} y0={420} y1={900} />
      </g>
    );
  }
  // the scoreboard
  const n = Math.round(mix(3, 41, pr(t, score + 0.05, forty + 0.05, eo))),
    fr = pr(t, ban - 0.12, ban + 0.18, lin),
    bow = hop(t, ban + 0.42, 0.62),
    all = t > both;
  const v = knock(knock(fly(t, [[score, 830, 330, 1.55], [forty, 900, 330, 1.65], [ban - 0.1, 1010, 330, 1.8], [both - 0.05, 1030, 330, 1.9], [both + 0.45, 960, 560, 1.05], [what, 960, 580, 1.07], [what + 0.45, 960, 690, 1.42], [LE(0) + 0.7, 960, 700, 1.5]]), t, forty + 0.03, 12), t, ban + 0.1, 16);
  const still = t > what;
  return (
    <g>
      <Paint />
      <Pitch t={t} v={v} soft={1 - pr(t, both - 0.1, both + 0.3)} />
      <Layer v={v}>
        <Rays x={960} y={400} c="#fff6b0" o={all && !still ? 0.5 : 0.12} a={t * 9} r={1300} />
        <Board t={t} x={960} y={350} s={1.02} ground={905} l={[<Digits n={n} />, <Digits n={41} />, 0]} r={[<Digits n={0} />, <g key="b"><Banana t={t} x={mix(0, -8, bow)} y={88} s={0.98} shade={0} feel={t > both ? 'joy' : bow > 0.1 ? 'calm' : 'wow'} bow={bow} arms={all && !still ? 1 : 0} /></g>, fr]} />
        {t > ban + 0.1 && t < both && <Sparks t={t} n={8} x={1010} y={230} w={210} h={190} r={18} c="#ffe25a" />}
        {[0, 1, 2, 3, 5].map((w, i) => (
          <Player key={w} t={t} who={w} x={[350, 215, 90, 520, 640][i]} y={[1000, 960, 1015, 945, 925][i]} s={[1.65, 1.5, 1.6, 1.4, 1.25][i]} act={still ? (w === 2 ? 'stand' : 'shrug') : t > both ? 'cheer' : 'stand'} up={all && !still ? Math.abs(sn(t, 1.1, rnd(i))) * 46 : 0} feel={still ? 'shock' : 'joy'} dir={still ? 0.9 : 0.4} inR={i === 0 && !still ? <Cup x={0} y={0} s={0.72} a={sn(t, 0.8) * 8} /> : undefined} />
        ))}
        {[6, 7, 8, 9, 10].map((w, i) => (
          <Player key={w} t={t} who={w} x={[1570, 1715, 1860, 1400, 1285][i]} y={[1000, 960, 1015, 945, 925][i]} s={[1.65, 1.5, 1.4, 1.4, 1.25][i]} act={still ? 'shrug' : t > both ? 'cheer' : 'stand'} up={all && !still ? Math.abs(sn(t, 1.05, rnd(i + 9))) * 46 : 0} feel={still ? 'shock' : 'joy'} dir={still ? -0.9 : -0.4} inL={i === 0 && !still ? <Cup x={0} y={0} s={0.72} a={sn(t, 0.8, 0.4) * 8} /> : undefined} />
        ))}
        {still && <Girl t={t} id="confused" x={960} y={1064} gh={660} mood={t > wd(0, 'wrong') ? 'worry' : 'shock'} lx={sn(t, 1.3) * 0.9} sq={mix(0.5, 1, pr(t, what, what + 0.3, back))} a={sn(t, 1.6) * 1.5} />}
      </Layer>
      <Confetti t={t} a={both + 0.12} x={430} y={560} n={46} v={1500} life={2} />
      <Confetti t={t} a={both + 0.2} x={1490} y={560} n={46} v={1500} life={2} seed={40} />
      <Pop t={t} a={wd(0, 'both')} b={what} x={960} y={985} s={96} {...BIG}>
        both teams win?
      </Pop>
    </g>
  );
};

/* 1  It sounded good. No rules means freedom! Then somebody moved a goal, and nobody could say it was wrong. */
const HOME = 1190; // where the goal belongs
const S1: React.FC<T> = ({t}) => {
  const no = wd(1, 'No'),
    free = wd(1, 'freedom'),
    then = wd(1, 'Then') - 0.15,
    mv = wd(1, 'somebody'),
    goal = wd(1, 'goal'),
    nob = wd(1, 'nobody') - 0.3,
    wrong = wd(1, 'wrong');
  if (t < then) {
    const jump = (i: number, h: number) => Math.abs(Math.sin(((t - 9.6) / 1.24 + i * 0.29) * Math.PI)) ** 0.8 * h,
      gj = jump(0, t > free - 0.2 ? 130 : 230);
    const v = fly(t, [[L(1) - 0.4, 960, 600, 1.12], [no, 960, 600, 1.14], [free, 960, 530, 1.03], [then, 960, 530, 1.05]]);
    const th = pr(t, no, no + 1.0, lin);
    return (
      <g>
        <Paint />
        <Pitch t={t} v={v} />
        <Layer v={v} d={0.8}>
          <Rays x={960} y={420} c="#fff3a0" o={t > free ? 0.6 : 0.22} a={t * 12} r={1500} />
        </Layer>
        {[0, 1, 2, 3, 4].map((i) => {
          const q = pr(t, free - 0.1 + i * 0.05, free + 1.7 + i * 0.05, lin);
          return q <= 0 ? null : <Bird key={i} t={t + i * 0.1} x={mix(960 + (i % 2 ? 1 : -1) * (170 + i * 70), i % 2 ? 2100 : -160, q)} y={mix(700, 90 + i * 80, eo(q))} s={1.05} flip={i % 2 === 0} fly c={['url(#gBlue)', 'url(#gPink)', 'url(#gYellow)'][i % 3]} />;
        })}
        <Layer v={v}>
          {[[5, 520, 930, 1.3], [10, 1420, 930, 1.3], [1, 700, 950, 1.35], [9, 1235, 950, 1.35], [7, 1610, 975, 1.5], [3, 330, 975, 1.5]].map(([w, x, y, s], i) => (
            <Player key={w} t={t} who={w} x={x + sn(t, 3, i * 0.2) * 20} y={y} s={s} act="cheer" feel="joy" up={jump(i + 1, 130 + 14 * i)} a={sn(t, 1.24, i * 0.3) * 9} dir={sn(t, 2, i * 0.2)} />
          ))}
          <Player t={t} who={2} x={mix(-60, 760, pr(t, L(1) - 0.3, then, lin))} y={1022} s={1.55} ph={t * 1.6} feel="joy" act="cheer" dir={0.6} />
          <Girl t={t} id="goaljoy" x={960} y={1030} gh={690} mood="laugh" up={gj} sq={gj < 60 ? 0.93 : 1.02} a={sn(t, 2.48) * 7} />
          <Player t={t} who={4} x={1290 + sn(t, 2) * 14} y={1035} s={1.75} act="cheer" feel="joy" up={jump(2.4, 170)} a={sn(t, 0.62) * 8} />
          <Banana t={t} x={1500} y={1040} s={1.35} feel="joy" arms={1} up={jump(3.1, 190)} a={sn(t, 0.9) * 12} />
          {/* the whistle is thrown away */}
          {t > no - 0.35 && th < 1 && <Whistle t={t} x={th > 0 ? mix(1330, 2150, th) : 1330} y={th > 0 ? 640 - Math.sin(th * Math.PI * 0.8) * 560 : 640} s={popIn(t, no - 0.35, 0.25) * 1.05} a={th * 720} worry />}
        </Layer>
        <Petals t={t * 1.6} n={14} seed={3} />
        <Confetti t={t} a={free} x={960} y={190} n={90} v={1900} life={2.6} />
        <Pop t={t} a={no + 0.02} b={free - 0.06} x={960} y={190} s={120} {...BIG}>
          no rules!
        </Pop>
        <Pop t={t} a={free} x={960} y={176} s={168} c={PINK} edge="#ffffff" r={-3}>
          FREEDOM!
        </Pop>
      </g>
    );
  }
  if (t < nob) {
    // the goal tiptoes away just as the ball arrives
    const go = pr(t, mv, goal + 0.05, lin),
      st = go * 3,
      k = Math.floor(Math.min(st, 2.999)),
      q = st - k,
      x = HOME + (Math.min(k, 3) + (go >= 1 ? 1 : eio(q))) * 125,
      legs = pr(t, then + 0.1, mv + 0.05, back),
      shot = goal - 0.52,
      fp = pr(t, shot, goal + 0.02, lin),
      on = pr(t, goal + 0.02, nob + 0.3, eo),
      [bx, by] = on > 0 ? [mix(HOME + 40, 2150, on), 905 - Math.abs(Math.sin(on * 9)) * 70 * (1 - on)] : arc(fp, 600, 945, HOME + 40, 820, 150);
    const v = fly(t, [[then, 1180, 690, 1.38], [mv, 1190, 680, 1.3], [shot, 1080, 670, 1.12], [goal, 1210, 660, 1.16], [nob, 1390, 600, 1.42]]);
    return (
      <g>
        <Paint />
        <Pitch t={t} v={v} />
        <Layer v={v}>
          <Mark x={HOME} y={965} s={1.3} o={cl(go * 3)} />
          <Goal t={t} x={x} y={965} s={1.3} legs={legs} feet={[go > 0 && go < 1 ? Math.sin(q * Math.PI) * 52 : 0, go > 0 && go < 1 ? Math.sin(((q + 0.5) % 1) * Math.PI) * 30 : 0]} step={go > 0 && go < 1 ? Math.cos(q * Math.PI) * -26 : 0} a={go > 0 && go < 1 ? Math.sin(q * Math.PI * 2) * 3 : 0} mood={t < mv - 0.05 ? 'shock' : go < 1 ? 'sly' : 'innocent'} look={go < 1 ? [-1, 0] : [0.5, -1]} />
          {go >= 1 && [0, 1, 2].map((i) => {
            const z = ((t - goal) * 0.9 + i / 3) % 1;
            return t - goal > i * 0.25 ? <Note key={i} x={x + 40 + z * 120 + sn(t, 0.8, i * 0.3) * 14} y={600 - z * 190} s={1.3} o={Math.sin(z * Math.PI)} /> : null;
          })}
          <Player t={t} who={6} x={530} y={985} s={1.8} act={t > shot - 0.3 && fp < 1 ? 'kick' : fp >= 1 ? 'cover' : 'run'} ph={t > shot - 0.3 ? pr(t, shot - 0.16, shot + 0.06, eo) : t * 4} feel={fp >= 1 ? 'shock' : 'brave'} dir={0.8} />
          <Player t={t} who={9} x={350} y={955} s={1.55} act={fp >= 1 ? 'point' : 'cheer'} ang={-8} feel={fp >= 1 ? 'shock' : 'joy'} dir={0.9} />
          <Football x={bx} y={by} r={38} a={t * 600} sh={990} />
          <Dust t={t} a={shot} x={620} y={970} r={90} n={8} />
        </Layer>
        <Petals t={t} n={8} seed={9} />
      </g>
    );
  }
  // everybody points somewhere else; nobody has a page to point at
  const v = fly(t, [[nob, 960, 600, 1.03], [wd(1, 'say'), 960, 620, 1.08], [wrong, 960, 640, 1.18], [LE(1) + 0.7, 960, 645, 1.24]]);
  const who: [number, number, number, number, number, boolean?][] = [
    [5, 620, 915, 1.3, -32], [10, 1310, 915, 1.3, -28, true], [3, 430, 935, 1.42, 6], [8, 1500, 940, 1.3, 14, true], [2, 170, 985, 1.55, -40], [9, 1730, 965, 1.55, -8, true], [1, 330, 1010, 1.6, -70], [7, 1600, 1015, 1.6, -62, true], [0, 530, 1035, 1.7, -14], [6, 1400, 1035, 1.7, 8, true],
  ];
  return (
    <g>
      <Paint />
      <Pitch t={t} v={v} />
      <Layer v={v}>
        <Goal t={t} x={1700} y={880} s={0.72} legs={1} mood="innocent" look={[0.6, -1]} />
        {who.map(([w, x, y, s, g, f], i) => (
          <Player key={w} t={t} who={w} x={x} y={y} s={s} act={'point'} flip={f} ang={g + sn(t, 0.55, i * 0.21) * 9} feel={i % 3 === 0 ? 'brave' : 'talk'} dir={0.8} up={Math.abs(sn(t, 0.7, i * 0.17)) * 10} />
        ))}
        <Girl t={t} id="confused" x={960} y={1046} gh={570} mood={t > wrong ? 'worry' : 'shock'} lx={sn(t, 1.1) * 0.9} ly={-0.5} a={sn(t, 1.4) * 1.6} sq={mix(0.94, 1, pr(t, nob, nob + 0.3, back))} />
        <g transform={`translate(${960} ${322 + sn(t, 2) * 5}) scale(${popIn(t, wd(1, 'could') - 0.1)})`}>
          {[[-10, 128, 13], [-26, 100, 19]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fffdf6" stroke={OUT} strokeWidth={5} />)}
          <Bubble x={0} y={0} w={330} h={190} p={1} tail={0}>
            <g transform={`rotate(${sn(t, 1.7) * 4})`}>
              <Open x={0} y={0} w={96} h={118} edge={6} />
              <Txt x={0} y={36} s={104} c={PINK}>
                ?
              </Txt>
            </g>
          </Bubble>
        </g>
      </Layer>
      <Petals t={t} n={8} seed={5} />
    </g>
  );
};

/* the shady bench: who sits where (0 in the first place = the girl, 1 = the banana) */
const SEAT = 874;
const ROW: [string, number, number][] = [['3', 140, 1.62], ['9', 335, 1.62], ['4', 512, 1.8], ['girl', 775, 600], ['banana', 1010, 1.35], ['6', 1195, 1.65], ['10', 1395, 1.62], ['0', 1595, 1.62]];
const Row: React.FC<{t: number; came?: (i: number) => number; feel?: Feel; mood?: any; lx?: number; ly?: number; lean?: number; dir?: number; nod?: boolean}> = ({t, came = () => 1, feel = 'sad', mood = 'worry', lx = 0.6, ly = 0.4, lean = 0, dir = 0.3, nod}) => (
  <g>
    {ROW.map(([id, x, s], i) => {
      const p = came(i);
      if (p <= 0) return null;
      const y = SEAT + (1 - p) * 330 - Math.sin(p * Math.PI) * 130,
        sq = p < 1 ? 1.04 : 1;
      if (id === 'girl') return <Girl key={id} t={t} id="sulk" x={x} y={y + 14} gh={s} mood={mood} lx={lx} ly={ly} shade={0.18} sq={sq} a={lean * 0.6} />;
      if (id === 'banana') return <Banana key={id} t={t} x={x} y={y - 2} s={s} act="seat" shade={0} feel={mood === 'worry' ? 'calm' : 'joy'} a={lean} />;
      return <Player key={id} t={t} who={+id} x={x} y={y} s={s} act="seat" feel={feel} dir={dir} ly={nod ? 0 : 0.8} shade={0.14} sq={sq} a={lean} />;
    })}
  </g>
);

/* 2  Soon the loudest voice decided everything, and the quiet ones sat down ... It is freedom for one. */
const S2: React.FC<T> = ({t}) => {
  const steps = [wd(2, 'loudest'), wd(2, 'voice'), wd(2, 'decided'), wd(2, 'everything')],
    sit = wd(2, 'quiet') - 0.45,
    one = wd(2, 'It') - 0.15,
    lose = wd(2, 'one') + 0.1;
  if (t < sit) {
    const g = steps.reduce((q, a, i) => q + pr(t, a - 0.08, a + 0.26, back) * [0.45, 0.55, 0.75, 1.15][i], 1.35);
    let v: View = fly(t, [[L(2) - 0.4, 760, 690, 1.35], [steps[0], 820, 650, 1.2], [steps[2], 900, 560, 1.03], [sit, 940, 540, 1.02]]);
    steps.forEach((a, i) => (v = knock(v, t, a, 10 + i * 7)));
    const X = 430 + (g - 1.35) * 60,
      push = (g - 1.35) * 78,
      mouth: [number, number] = [X + 74 * g, 1020 - 130 * g];
    const words: [number, string][] = [[steps[1], 'MY BALL!'], [steps[2], 'MY GOAL!'], [steps[3], 'I WIN!']];
    return (
      <g>
        <Paint />
        <Pitch t={t} v={v} />
        <Layer v={v}>
          <Waves t={t} a={steps[0]} b={sit} x={mouth[0] - 10} y={mouth[1]} r={1000} n={6} ang={-4} w={14 + g * 3} c="#fff" />
          {[[5, 1010, 920, 1.25], [7, 1160, 930, 1.3], [2, 1330, 985, 1.45], [9, 1010, 985, 1.45], [4, 1160, 1020, 1.6], [6, 1390, 1035, 1.6]].map(([w, x, y, s], i) => {
            const gust = steps.reduce((q, a) => q + hop(t, a, 0.45), 0);
            return <Player key={w} t={t} who={w} x={x + push * (1 + 0.1 * i)} y={y} s={s} act={t > steps[0] ? 'cover' : 'stand'} feel={t > steps[0] ? 'shock' : 'calm'} dir={-0.9} a={cl((g - 1.35) * 5, 0, 13) + gust * 9} />;
          })}
          <Loud t={t} x={X} y={1040} s={g} mood={t > steps[0] - 0.1 ? 'shout' : 'proud'} go={t < steps[0] - 0.1 ? 1 : 0} ph={t * 2.4} armUp={t > steps[0] ? 1 : 0} look={0.7} sq={1 + 0.06 * steps.reduce((q, a) => q + hop(t, a - 0.05, 0.3), 0)} />
        </Layer>
        {words.map(([a, w], i) => {
          const q = cl((t - a) / 0.85);
          return t < a || q >= 1 ? null : (
            <g key={w} transform={`translate(${mix(860, 1440, eo(q))} ${mix(420, [130, 330, 210][i], eo(q))}) scale(${mix(0.5, 1.15 + i * 0.2, eo(q))}) rotate(${-8 + i * 5})`} opacity={cl((1 - q) * 5)}>
              <Pop t={t} a={a - 1} x={0} y={0} s={110} c={PINK} edge="#ffffff">
                {w}
              </Pop>
            </g>
          );
        })}
      </g>
    );
  }
  if (t < one) {
    const land = [0, 0.14, 0.3, 0.86, 1.9, 0.46, 0.6, 0.72];
    const came = (i: number) => pr(t, sit + 0.05 + land[i], sit + 0.5 + land[i], lin),
      all = wd(2, 'all'),
      gust = Math.max(0, sn(t, 1.15)) ** 2;
    const v = fly(t, [[sit, 700, 690, 1.18], [wd(2, 'down') + 0.1, 800, 690, 1.24], [wd(2, 'not'), 560, 670, 1.5], [all, 1240, 670, 1.5], [one, 1180, 670, 1.42]]);
    return (
      <g>
        <Paint />
        <Place id="bench" v={v} d={1}>
          <Waves t={t} a={sit} x={-190} y={330} r={1500} n={5} ang={16} c="#ffffff" w={6} />
          <Row t={t} came={came} lean={gust * 5} lx={-0.4} />
          {ROW.map(([id, x], i) => <Dust key={id} t={t} a={sit + 0.5 + land[i]} x={x} y={SEAT + 6} r={70} n={7} c="#fff3dc" />)}
        </Place>
        {/* somebody is still shouting, somewhere on the left */}
        <Petals t={t * 3.4} n={26} v={120} seed={2} s={1.1} c={['#ffc0d6', '#ffffff', '#ff9fc0']} />
        <Pop t={t} a={wd(2, 'not')} b={one} x={960} y={150} s={104} {...BIG}>
          not for all
        </Pop>
      </g>
    );
  }
  // alone, against itself, and losing
  const run = (t - one) * 1.05,
    fall = pr(t, lose - 0.1, lose + 0.2, ei),
    lx = t < lose - 0.1 ? 960 + Math.sin(run * 3.1 - 1.6) * 430 : 960 + Math.sin((lose - 0.1 - one) * 1.05 * 3.1 - 1.6) * 430,
    vel = Math.cos(run * 3.1 - 1.6),
    bx = 960 + Math.sin(run * 3.1 - 1.15) * 560;
  const v = knock(fly(t, [[one, 960, 600, 1.05], [lose, 960, 640, 1.14], [LE(2) + 0.7, 960, 620, 1.22]]), t, lose + 0.2, 20);
  return (
    <g>
      <Paint />
      <Pitch t={t} v={v} soft={1} />
      <Layer v={v} d={0.8}>
        <Board t={t} x={960} y={500} s={0.74} ground={890} l={[<Digits n={0} />, <Digits n={0} />, 0]} r={[<Digits n={0} />, <Digits n={1} />, pr(t, lose + 0.25, lose + 0.5, lin)]} />
      </Layer>
      <Layer v={v}>
        <Loud t={t} x={lx} y={1010 - fall * 118} s={1.75} mood={fall > 0 ? 'oops' : 'proud'} go={fall > 0 ? 0 : 1} ph={t * 4.6} flip={vel < 0} a={fall * (vel < 0 ? -78 : 78)} up={hop(t, lose - 0.1, 0.3) * 80} />
        {fall <= 0 ? <Football x={bx} y={980 - Math.abs(Math.sin(run * 8)) * 60} r={44} a={bx} sh={1020} /> : <Football x={lx + mix(0, 320, pr(t, lose, lose + 0.9, eo))} y={980 - hop(t, lose, 0.6) * 260} r={44} a={t * 300} sh={1020} />}
        <Dust t={t} a={lose + 0.18} x={lx} y={1000} r={210} n={14} c="#fff6dc" />
      </Layer>
      <Pop t={t} a={wd(2, 'freedom', 2)} x={960} y={140} s={116} c={PINK} edge="#ffffff">
        freedom for one
      </Pop>
    </g>
  );
};

/* 3  So they stop, and write a rule book together. Rule one: the rules are the same for all of us. */
const S3: React.FC<T> = ({t}) => {
  const stop = wd(3, 'stop'),
    wr = wd(3, 'write') - 0.3,
    tog = wd(3, 'together'),
    rule = wd(3, 'Rule', 2) - 0.12,
    same = wd(3, 'same'),
    us = wd(3, 'all');
  if (t < wr) {
    const r = pr(t, L(3) - 0.35, stop + 0.05, (q) => 1 - (1 - q) ** 2.4),
      bx = mix(-160, 890, r),
      idea = t > stop + 0.15;
    const v = fly(t, [[L(3) - 0.4, 760, 700, 1.3], [stop, 860, 690, 1.26], [wr, 870, 680, 1.34]]);
    return (
      <g>
        <Paint />
        <Place id="bench" v={v} d={1}>
          <Row t={t} feel={idea ? 'calm' : 'sad'} mood={idea ? 'happy2' : 'calm'} lx={idea ? 0.3 : cl((bx - 770) / 300, -1, 1)} ly={idea ? 0.2 : 0.9} dir={cl((bx - 800) / 400, -0.9, 0.9)} nod={idea} />
          <Football x={bx} y={1018} r={46} a={bx * 1.25} sh={1062} />
          <Loud t={t} x={mix(1700, 1290, pr(t, L(3) - 0.3, stop + 0.1, eo))} y={1062} s={1.05} flip mood="oops" go={t < stop ? 1 : 0} ph={t * 3} />
          {idea && (
            <g transform={`translate(1030 ${520 + sn(t, 1.4) * 5}) scale(${popIn(t, stop + 0.18)})`}>
              <Bubble x={0} y={0} w={200} h={170} p={1}>
                <Book t={t} x={0} y={66} s={0.52} mood="happy" />
              </Bubble>
            </g>
          )}
        </Place>
        <Petals t={t} n={14} seed={2} c={['#ffc0d6', '#ffffff', '#ff9fc0']} />
      </g>
    );
  }
  if (t < rule) {
    // everybody writes
    const p = pr(t, wr + 0.25, tog + 0.45, lin);
    const v = fly(t, [[wr, 960, 800, 1.5], [wr + 0.7, 960, 690, 1.16], [tog, 960, 640, 1.04], [rule - 0.35, 960, 660, 1.08], [rule, 960, 975, 5]]);
    const ring: [number, number, number, number][] = [[5, 560, 905, 1.35], [10, 1370, 905, 1.35], [2, 250, 965, 1.5], [9, 1690, 965, 1.55], [0, 480, 1010, 1.75], [6, 1450, 1010, 1.75]];
    return (
      <g>
        <Paint />
        <Pitch t={t} v={v} />
        <Layer v={v}>
          <Loud t={t} x={1210} y={890} s={1.05} flip mood="happy" inR={<Pencil t={t} x={0} y={26} s={0.34} a={-20} face={false} />} />
          {ring.slice(0, 2).map(([w, x, y, s]) => <Player key={w} t={t} who={w} x={x} y={y} s={s} act="write" feel="joy" dir={x < 960 ? 0.8 : -0.8} ly={0.6} inR={<Pencil t={t} x={-4} y={10} s={0.3} a={22} face={false} c="url(#gPink)" />} />)}
          <Girl t={t} id="write" x={960} y={918} gh={640} mood="happy2" ly={1} lx={sn(t, 0.9) * 0.4} />
          <Pencil t={t} x={at('write', 960, 918, 640, 262, 880)[0] - 4 + sn(t, 0.34) * 7} y={934} s={0.62} a={-26} face={false} />
          <Open x={960} y={992} w={250} h={330} ky={0.4} l={[0, 1, 2, 3, 4].map((i) => <Ink key={i} x={-100} y={-104 + i * 52} w={200} p={p * 6 - i} s={1.3} seed={i} c={HUES[i]} />)} r={<g>{[0, 1, 2].map((i) => <Ink key={i} x={-100} y={-104 + i * 52} w={200} p={p * 6 - i - 1.5} s={1.3} seed={i + 9} c={['#d43d63', '#2f73bd', '#3f9150'][i]} />)}<g transform={`translate(40 110) scale(1 2.2) scale(${popIn(t, tog + 0.1)})`}><path d="M-60 -16Q-10 34 60 -20Q30 -6 0 -8Q-40 -8 -60 -16Z" fill="url(#gYellow)" stroke={OUT} strokeWidth={5} /></g></g>} />
          {ring.slice(2).map(([w, x, y, s]) => <Player key={w} t={t} who={w} x={x} y={y} s={s} act={w === 2 ? 'hold' : 'write'} feel="joy" dir={x < 960 ? 0.8 : -0.8} ly={0.6} inR={<Pencil t={t} x={-4} y={10} s={0.3} a={22} face={false} c={w % 2 ? 'url(#gTeal)' : 'url(#gYellow)'} />} />)}
          <Banana t={t} x={1262} y={1058} s={1.05} feel="joy" flip up={hop(t, tog, 0.4) * 60} />
          {/* every line flies into the book */}
          {ring.map(([w, x, y, s], i) => {
            const q = pr(t, wr + 0.3 + i * 0.24, wr + 0.85 + i * 0.24, eio);
            if (q <= 0 || q >= 1) return null;
            const [X, Y] = arc(q, x, y - 90 * s, 960, 975, 190);
            return <g key={w} transform={`translate(${X} ${Y}) rotate(${q * 20 - 10}) scale(${1.2 - q * 0.5})`}><Ink x={-50} y={0} w={110} p={1} s={1.4} seed={i} c={i < 5 ? HUES[i] : GRAPE} /><Spark x={60} y={-14} r={18} c="#fff6a8" /></g>;
          })}
        </Layer>
        <Petals t={t} n={10} seed={7} />
      </g>
    );
  }
  // inside the book: one level line for everybody
  const up = pr(t, rule + 0.05, rule + 0.75, back),
    tip = kf(t, [[rule + 0.9, 0], [rule + 1.15, 6], [same - 0.12, 7], [same + 0.12, -2.5], [same + 0.3, 1], [same + 0.45, 0]]),
    Y = mix(560, 420, up),
    off = pr(t, same - 0.05, same + 0.45, lin),
    climb = pr(t, rule + 0.35, rule + 0.95, lin),
    [lx, ly] = off > 0 ? arc(off, 1420, Y + 14, 1560, 985, 150) : climb < 1 ? arc(climb, 1900, 985, 1420, Y - 46, 210) : [1420, Y - 46 + Math.sin((tip * Math.PI) / 180) * 460];
  const cheer = t > us - 0.05,
    v = knock(fly(t, [[rule, 960, 640, 1.24], [rule + 0.7, 960, 590, 1.08], [same - 0.2, 1010, 560, 1.12], [same + 0.5, 1000, 600, 1.12], [LE(3) + 0.7, 960, 590, 1.03]]), t, same + 0.42, 18);
  const cast: [number, number, number][] = [[2, 330, 1.75], [4, 520, 1.75], [8, 720, 1.45], [0, 1120, 1.65], [10, 1320, 1.6]];
  return (
    <g>
      <Paint />
      <Place id="bookhall" v={v} d={1}>
        <Rays x={960} y={60} c="#fff2b0" o={0.35} a={t * 4} r={1500} />
        <Beam t={t} x={960} y={Y} w={1380} tilt={tip}>
          SAME RULES FOR ALL
        </Beam>
        {cast.map(([w, x, s], i) => (
          <Player key={w} t={t} who={w} x={x} y={1000 + (i % 2) * 14} s={s} act={cheer ? 'cheer' : t > same - 0.3 && t < same + 0.3 ? 'cover' : 'stand'} feel={cheer ? 'joy' : t > same - 0.4 && t < same + 0.4 ? 'shock' : 'calm'} dir={cl((lx - x) / 500, -0.9, 0.9)} ly={cheer ? 0 : -0.8} up={cheer ? Math.abs(sn(t, 0.8, i * 0.2)) * 26 : 0} />
        ))}
        <Girl t={t} id={cheer ? 'goaljoy' : 'present'} x={925} y={1020} gh={cheer ? 520 : 520} mood={cheer ? 'laugh' : 'happy2'} lx={0.5} ly={-0.5} up={cheer ? Math.abs(sn(t, 0.8)) * 40 : 0} />
        <Loud t={t} x={lx} y={ly} s={1.15} flip mood={off >= 1 ? (cheer ? 'happy' : 'soft') : off > 0 || tip > 3 ? 'oops' : 'proud'} a={off > 0 && off < 1 ? off * -360 : climb < 1 ? 0 : tip * 1.2} shade={off >= 1 ? 0.3 : 0} armUp={cheer ? 1 : 0} />
        <Banana t={t} x={1730} y={1015} s={1.25} feel="joy" arms={cheer ? 1 : 0} />
        <Dust t={t} a={same + 0.42} x={1560} y={980} r={150} n={11} c="#fffaf0" />
        <Motes t={t} n={30} c="#ffd98a" o={0.7} />
      </Place>
      {t < rule + 0.35 && <rect width={1920} height={1080} fill="#fffaf0" opacity={1 - pr(t, rule, rule + 0.35)} />}
      <Confetti t={t} a={us} x={960} y={300} n={50} v={1500} life={2} />
    </g>
  );
};

/* people of many places, in their own clothes; x, y on the painting of the country */
const FOLK: [number, number, number, number, string, string][] = [
  // who, x, y, size, shirt, trousers
  [0, 96, 690, 0.42, '#ef6a78', '#3f6fa8'], [9, 250, 742, 0.46, '#4fb7c9', '#e8b04a'], [7, 415, 806, 0.5, '#f0b63a', '#4a7f6a'], [1, 620, 600, 0.3, '#5f8fe0', '#d95f7a'], [3, 700, 742, 0.46, '#fff3d0', '#c96a3a'], [10, 1010, 868, 0.56, '#7cc26a', '#5a6fc0'], [6, 1130, 545, 0.32, '#ff8f6a', '#3f8f8f'], [11, 1420, 516, 0.34, '#c78be8', '#e8b04a'], [8, 1470, 862, 0.46, '#58a8ee', '#f3e2c0'], [5, 1660, 706, 0.42, '#ffd23a', '#b8557a'], [4, 1790, 830, 0.58, '#ff9fcb', '#4aa39a'],
];

/* 4  Now imagine a whole country, with many languages and ideas. Its rule book is called a constitution. */
const S4: React.FC<T> = ({t}) => {
  const im = wd(4, 'imagine'),
    whole = wd(4, 'whole'),
    many = wd(4, 'many'),
    lang = wd(4, 'languages'),
    idea = wd(4, 'ideas') - 0.36,
    its = wd(4, 'Its') - 0.12,
    con = wd(4, 'constitution') - 0.32;
  const v = fly(t, [[L(4) - 0.4, 700, 960, 2.4], [im, 740, 930, 1.9], [whole + 0.5, 960, 540, 1.02], [lang, 960, 520, 1.03], [idea, 960, 530, 1.05]]);
  if (t < idea) {
    const small = 1 - pr(t, im + 0.2, whole + 0.3);
    return (
      <g>
        <Paint />
        <Place id="country" v={v} d={1}>
          <Shimmer t={t} x0={1650} x1={1905} y0={570} y1={690} n={18} c="#ffffff" o={0.7} />
          <Shimmer t={t} x0={200} x1={440} y0={600} y1={760} n={12} c="#ffffff" o={0.6} seed={4} />
          {/* a boat on the sea, a kite over the town */}
          <g transform={`translate(${1790 + sn(t, 6) * 40} ${618 + sn(t, 2) * 3}) rotate(${sn(t, 2.4) * 4}) scale(.62)`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
            <path d="M-56 0H60L42 26H-40Z" fill="url(#gWood)" />
            <path d="M0 -4V-104L52 -18Z" fill="#fffaf0" />
            <path d="M-8 -4V-88L-44 -18Z" fill="url(#gTeal)" />
          </g>
          <g transform={`translate(${880 + sn(t, 3.4) * 26} ${300 + sn(t, 2.2) * 20})`} stroke={OUT} strokeWidth={3.4} strokeLinejoin="round">
            <path d={`M0 30Q${-20 + sn(t, 1.7) * 14} 130 ${-150} 420`} fill="none" stroke="#fff" strokeWidth={2.4} />
            <path d="M0 -36L26 0L0 38L-26 0Z" fill="url(#gPink)" />
            <path d={`M0 38q${12 * sn(t, 0.7)} 20 0 40`} fill="none" />
          </g>
          {FOLK.map(([w, x, y, s, a, b], i) => {
            const p = popIn(t, whole - 0.25 + i * 0.09, 0.4);
            return p <= 0 ? null : (
              <g key={i}>
                <Player t={t} who={w} noChair x={x} y={y} s={s * p} shirt={a} shorts={b} act={t > lang - 0.3 ? 'talk' : i % 3 ? 'cheer' : 'stand'} feel={t > lang - 0.3 ? 'talk' : 'joy'} up={Math.abs(sn(t, 1.2, rnd(i))) * 12} dir={x > 960 ? -0.6 : 0.6} />
                <Dust t={t} a={whole - 0.05 + i * 0.09} x={x} y={y} r={50} n={6} />
              </g>
            );
          })}
          {/* the little circle on the path, and the girl who walks away from it into the country (beside the book: nobody steps on a book) */}
          {small > 0.02 && [[5, 560, 985], [10, 830, 985], [0, 610, 1024], [6, 790, 1024]].map(([w, x, y], i) => <Player key={i} t={t} who={w} x={x} y={y} s={0.44} act={t > im ? 'cheer' : 'write'} feel="joy" up={t > im ? Math.abs(sn(t, 0.9, rnd(i))) * 20 : 0} dir={x < 700 ? 0.7 : -0.7} />)}
          {small > 0.02 && <Open x={700} y={1030} w={58} h={74} ky={0.45} edge={4} />}
          <GirlWalk t={t} x={mix(905, 1200, pr(t, im, idea + 0.6, lin))} y={1034} gh={mix(150, 430, pr(t, im, whole + 0.3))} ph={Math.max(0, t - im) * 2.1} />
          {/* the first letter, "a", in ten of the scripts people write with: they fly up like birds */}
          {FOLK.slice(0, 10).map(([, x, y, s], i) => {
            const a = many + 0.02 + i * 0.045,
              q = t - a,
              p = popIn(t, a, 0.4);
            return p <= 0 ? null : (
              <Bubble key={i} x={mix(x, 180 + i * 173, cl(eo(q / 1.1)))} y={mix(y - 240 * s, i % 2 ? 150 : 270, eo(cl(q / 1.1))) + sn(t, 1.7, i * 0.17) * 14} w={128} h={112} p={p * 1.02} tail={x > 960 ? 1 : -1} a={sn(t, 2.1, i * 0.2) * 5} c={['#fffdf6', '#fff1c4', '#ffe0ea', '#dff3ff', '#e6f7d8'][i % 5]}>
                <Letter i={i} s={0.72} c={GRAPE2} />
              </Bubble>
            );
          })}
        </Place>
        <Petals t={t} n={8} seed={12} />
      </g>
    );
  }
  if (t < its) {
    // ideas: a wood full of small lights
    const f = fly(t, [[idea, 860, 640, 1.42], [its, 1060, 560, 1.12]]);
    return (
      <g>
        <Paint />
        <Place id="forest" v={f} d={1}>
          <Rays x={1000} y={120} c="#fff3b0" o={0.4} a={t * 5} r={1400} />
          <Shimmer t={t} x0={560} x1={1500} y0={680} y1={890} n={36} c="#ffffff" o={0.7} />
          {[...Array(46)].map((_, i) => {
            const x = 60 + rnd(i * 3.1) * 1800,
              y = 70 + rnd(i * 5.7) * 620;
            return <Light key={i} t={t} x={x + sn(t, 3, rnd(i)) * 16} y={y + sn(t, 2.2, rnd(i * 2)) * 14} r={(11 + rnd(i * 9) * 15) * popIn(t, idea + 0.02 + rnd(i * 7) * 0.45, 0.35)} c={HUES[i % 8]} />;
          })}
          {[[10, 560, 960, 1.35], [4, 800, 1000, 1.5], [2, 1130, 985, 1.35], [7, 1420, 975, 1.3]].map(([w, x, y, s], i) => (
            <g key={w}>
              <Player t={t} who={w} x={x} y={y} s={s} act={i % 2 ? 'cheer' : 'point'} ang={-70} feel="joy" ly={-0.8} dir={i < 2 ? 0.5 : -0.5} up={Math.abs(sn(t, 0.9, i * 0.3)) * 26} />
              <Light t={t} x={x + (i % 2 ? 0 : 40)} y={y - 262 * s * TEAM[w].h - 70 - Math.abs(sn(t, 1.1, i * 0.2)) * 26} r={30 * popIn(t, idea + 0.1 + i * 0.12)} c={HUES[(i * 3 + 1) % 8]} />
            </g>
          ))}
        </Place>
        <Motes t={t} n={24} c="#fffbe0" o={0.8} r={4} />
      </g>
    );
  }
  if (t < con) {
    // one book for all of it
    const land = wd(4, 'rule'),
      p = pr(t, its - 0.05, land, (q) => q * q),
      b = knock(fly(t, [[its, 960, 520, 1.05], [land, 960, 540, 1.04], [wd(4, 'called'), 960, 560, 1.1], [con - 0.25, 960, 560, 1.16], [con, 960, 660, 6]]), t, land, 24);
    return (
      <g>
        <Paint />
        <Place id="country" v={b} d={1}>
          <Rays x={960} y={560} c="#fff6c0" o={0.75 * p} a={t * 10} r={1500} />
          {FOLK.filter(([, x]) => x < 640 || x > 1280).map(([w, x, y, s, a, c], i) => <Player key={i} t={t} who={w} noChair x={x} y={y} s={s} shirt={a} shorts={c} act={t > land ? 'cheer' : 'point'} ang={x < 960 ? -30 : -150} feel={t > land ? 'joy' : 'shock'} up={t > land ? Math.abs(sn(t, 0.9, rnd(i))) * 30 : 0} dir={x < 960 ? 0.8 : -0.8} />)}
          <Shade x={960} y={962} rx={330 * p} />
          <Book t={t} x={960} y={mix(-160, 962, p)} s={2.9} mood="happy" sq={1 - 0.12 * hop(t, land, 0.3)} a={(1 - p) * -14} />
          <Dust t={t} a={land} x={960} y={970} r={420} n={18} />
          <Player t={t} who={4} x={620} y={1030} s={0.95} act="cheer" feel="joy" up={Math.abs(sn(t, 0.8)) * 40} dir={0.7} />
          <Player t={t} who={9} x={1310} y={1030} s={0.95} act="clap" feel="joy" dir={-0.7} />
        </Place>
      </g>
    );
  }
  const say = wd(4, 'constitution'),
    h = fly(t, [[con, 960, 560, 1.7], [say + 0.2, 960, 545, 1.06], [LE(4) + 0.7, 960, 535, 1.02]]);
  return (
    <g>
      <Paint />
      <Place id="bookhall" v={h} d={1}>
        <Rays x={960} y={300} c="#fff2b0" o={0.5} a={t * 6} r={1500} />
        {/* the pencil from the grass is a tower in here */}
        <Pencil t={t} x={1610} y={1000} s={2.75} a={2} joy />
        <Dust t={t} a={say - 0.1} x={1610} y={1005} r={170} n={10} />
        {[[5, 760, 985, 0.74], [8, 870, 1000, 0.72], [1, 985, 985, 0.76], [10, 1090, 1002, 0.78], [4, 1190, 990, 0.86], [2, 1310, 1004, 0.76], [7, 1760, 1012, 0.72]].map(([w, x, y, s], i) => (
          <Player key={w} t={t} who={w} x={x} y={y} s={s} act={t > say + 0.2 ? 'cheer' : 'stand'} feel={t > say + 0.2 ? 'joy' : 'shock'} ly={-0.9} up={t > say + 0.2 ? Math.abs(sn(t, 0.9, rnd(i))) * 30 : 0} dir={x > 1500 ? -0.7 : 0.4} />
        ))}
        <Girl t={t} id="present" x={440} y={1030} gh={660} mood="happy2" lx={0.7} ly={-0.6} a={sn(t, 2.2) * 1.2} />
        <Motes t={t} n={36} c="#ffcf6a" o={0.8} />
      </Place>
      {t < con + 0.3 && <rect width={1920} height={1080} fill="#fffaf0" opacity={0.8 * (1 - pr(t, con, con + 0.24))} />}
      <Pop t={t} a={say} x={960} y={236} s={150} {...BIG}>
        constitution
      </Pop>
      <Pop t={t} a={say + 0.45} x={960} y={372} s={54} c={PINK} edge="#ffffff">
        a country's rule book
      </Pop>
      <Sparks t={t} n={12} x={420} y={110} w={1080} h={230} r={22} c="#ffd23a" />
    </g>
  );
};

/* 5  India's constitution was written by the Constituent Assembly ... our first Republic Day. */
const PANE = ['M380 560V150A95 124 0 0 1 580 150V690L380 575Z', 'M1340 560V150A95 124 0 0 1 1540 150V575L1340 690Z'];
const Seasons: React.FC<{t: number; k: number}> = ({t, k}) => {
  // k counts seasons: blossom, rain, gold, mist
  const C = ['#ffd3e2', '#9ccbe8', '#ffd98a', '#e9f1fb'],
    i = Math.floor(k),
    f = pr(k - i, 0.6, 1, lin);
  return (
    <g>
      <defs>
        <clipPath id="panes">
          {PANE.map((d) => <path key={d} d={d} />)}
        </clipPath>
      </defs>
      <g clipPath="url(#panes)">
        <rect x={360} y={0} width={1200} height={720} fill={C[i % 4]} opacity={0.6 * (1 - f)} />
        <rect x={360} y={0} width={1200} height={720} fill={C[(i + 1) % 4]} opacity={0.6 * f} />
        {[...Array(26)].map((_, j) => {
          const x = (j % 2 ? 1340 : 380) + rnd(j * 3) * 200,
            y = ((rnd(j * 7) * 720 + t * (300 + rnd(j) * 260)) % 720);
          return i % 4 === 1 ? <path key={j} d={`M${x} ${y}l-6 30`} stroke="#4a8fd0" strokeWidth={5} strokeLinecap="round" /> : <ellipse key={j} cx={x + sn(t, 0.7, rnd(j)) * 18} cy={y} rx={i % 4 === 3 ? 6 : 10} ry={i % 4 === 3 ? 6 : 6} fill={['#ff8fb8', '#fff', '#f0902a', '#ffffff'][i % 4]} stroke={i % 4 === 3 ? '#a9c4e0' : 'none'} strokeWidth={2} />;
        })}
      </g>
    </g>
  );
};
const S5: React.FC<T> = ({t}) => {
  const asm = wd(5, 'Constituent'),
    mem = wd(5, 'members') - 0.25,
    back2 = wd(5, 'regions') + 0.42,
    came = wd(5, 'came') - 0.42,
    card = wd(5, 'twenty-sixth'),
    first = wd(5, 'our') - 0.1,
    end = wd(5, 'Republic');
  if (t < mem) {
    const v = fly(t, [[L(5) - 0.4, 960, 760, 1.5], [wd(5, 'written'), 960, 650, 1.22], [asm, 960, 560, 1.1], [mem, 960, 540, 1.03]]);
    const p = pr(t, L(5) + 0.1, mem, lin);
    return (
      <g>
        <Paint />
        <Place id="assembly" v={v} d={1}>
          <Rays x={960} y={480} c="#fff2b0" o={0.4} a={t * 5} r={1300} />
          <Members t={t} show={(i) => (i % 4 === 1 ? popIn(t, wd(5, 'by') + i * 0.05) : 0)} feel={() => 'joy'} />
          {/* they come up to one big empty book */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const d = i % 2 ? 1 : -1,
              q = pr(t, L(5) - 0.9 + i * 0.22, L(5) + 1.3 + i * 0.22, lin);
            return <Lantern key={i} t={t} x={960 + d * mix(1000, 330 + i * 46, q)} y={920 + (i % 3) * 44} r={58} hue={i + 2} legs go={q < 1 ? 1 : 0} ph={t * 2.6 + i * 0.4} look={-d} feel={q < 1 ? 'calm' : 'joy'} seed={i} />;
          })}
          <path d="M760 960H1160L1200 1046H720Z" fill="url(#gWood)" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <Open x={960} y={888} w={210} h={250} ky={0.62} l={[0, 1, 2, 3, 4].map((i) => <Ink key={i} x={-80} y={-84 + i * 42} w={160} p={p * 9 - i} s={1.1} seed={i} />)} r={[0, 1, 2, 3].map((i) => <Ink key={i} x={-80} y={-84 + i * 42} w={160} p={p * 9 - i - 5} s={1.1} seed={i + 5} />)} />
          <Pencil t={t} x={960 + (p < 0.56 ? -185 : 25) + ((p * 9) % 1) * 160} y={835 + ((Math.floor(p * 9) % 5) * 26)} s={0.75} a={20} joy />
        </Place>
        <Pop t={t} a={asm} b={mem + 0.05} x={960} y={262} s={104} {...BIG}>
          Constituent
        </Pop>
        <Pop t={t} a={wd(5, 'Assembly')} b={mem + 0.05} x={960} y={390} s={104} {...BIG}>
          Assembly
        </Pop>
      </g>
    );
  }
  if (t < back2) {
    // out of every corner of the country
    const v = fly(t, [[mem, 960, 520, 1.04], [back2 - 0.2, 960, 640, 1.16], [back2, 960, 760, 1.6]]);
    const from: [number, number][] = [[80, 560], [255, 470], [300, 760], [600, 560], [560, 760], [1000, 610], [1270, 520], [1560, 520], [1420, 790], [1780, 640], [1730, 860], [1880, 700]];
    return (
      <g>
        <Paint />
        <Place id="country" v={v} d={1}>
          <Shimmer t={t} x0={1650} x1={1905} y0={570} y1={690} n={16} c="#ffffff" o={0.7} />
          <Glow x={960} y={1000} r={520} c="#fff3b0" o={0.9} />
          {from.map(([x, y], i) => {
            const tx = 960 + (i - 5.5) * 54,
              ty = 985 + (i % 2) * 34,
              q = pr(t, mem + 0.02 + i * 0.03, mem + 1.35 + i * 0.03, (z) => z * z * (3 - 2 * z)),
              X = mix(x, tx, q),
              Y = mix(y, ty, q) - Math.abs(Math.sin(q * Math.PI * 3)) * 42;
            return (
              <g key={i}>
                <path d={`M${x} ${y}Q${mix(x, tx, 0.5)} ${Math.min(y, ty) + 20} ${tx} ${ty}`} stroke={HUES[i % 8]} strokeWidth={12} strokeDasharray="4 26" strokeLinecap="round" fill="none" />
                <Lantern t={t} x={X} y={Y} r={mix(24, 46, q) * popIn(t, mem - 0.1 + i * 0.02, 0.25)} hue={i} legs go={q < 1 ? 1 : 0} ph={t * 3 + i} feel="joy" look={x < 960 ? 1 : -1} seed={i} />
              </g>
            );
          })}
        </Place>
        <Pop t={t} a={wd(5, 'many')} b={back2} x={960} y={170} s={100} {...BIG}>
          many regions
        </Pop>
      </g>
    );
  }
  if (t < came || t >= first) {
    // almost three years of talking; and at the end, the feast day
    const late = t >= first,
      yr = late ? 2.96 : pr(t, back2 + 0.15, wd(5, 'years') + 0.1, lin) * 2.96,
      v = late ? fly(t, [[first, 960, 600, 1.2], [end, 960, 545, 1.04], [LE(5) - 0.25, 960, 545, 1.05], [LE(5) + 0.35, 1500, 640, 1.5]]) : fly(t, [[back2, 960, 640, 1.3], [came, 960, 540, 1.05]]);
    const pages = Math.round((late ? 1 : yr / 2.96) * 15);
    return (
      <g>
        <Paint />
        <Place id="assembly" v={v} d={1}>
          <Seasons t={t} k={late ? 8 : yr * 4} />
          {late && <Rays x={960} y={480} c="#ffe9a0" o={0.55} a={t * 8} r={1500} />}
          <Members t={t} show={(i) => (late ? 1 : popIn(t, back2 - 0.05 + rnd(i) * 0.35, 0.3))} hopp={(i) => (late && i !== 17 ? Math.abs(sn(t, 0.8, rnd(i))) * 26 : Math.abs(sn(t, 0.5, rnd(i))) * 5)} feel={(i) => (late ? (i === 17 ? 'talk' : 'joy') : i === 7 ? 'sleep' : (Math.floor(t * 3) + i) % 3 ? 'talk' : 'calm')} hand={(i) => (late ? (i === 17 ? 1 : 0) : (Math.floor(t * 2.4) + i) % 5 === 0 ? 1 : 0)} />
          {late && t > end + 0.2 && <Bubble x={1664} y={496} w={96} h={92} p={popIn(t, end + 0.25)} tail={1}><Txt x={0} y={26} s={74} c={PINK}>?</Txt></Bubble>}
          {!late && <Years x={960} y={420} r={48} n={yr} />}
          {/* three years of writing: the pencil gets shorter and shorter */}
          {!late && <Pencil t={t} x={1080 + sn(t, 0.4) * 26} y={1000 - pages * 13} s={mix(1.45, 0.5, yr / 2.96)} a={14 + sn(t, 0.4) * 5} joy={yr < 1.4} />}
          {[...Array(pages)].map((_, i) => <path key={i} d={`M${820 + (i % 2) * 8 - 5} ${1016 - i * 13}h280l14 -10h-280z`} fill={i % 2 ? '#fffaf0' : '#f2e4c8'} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />)}
          {late && <Book t={t} x={970} y={816} s={1.05} mood="happy" sq={1 + sn(t, 0.8) * 0.03} />}
          {late && [0, 1, 2, 3].map((i) => <Lantern key={i} t={t} x={[560, 700, 1230, 1370][i]} y={1000 + (i % 2) * 24 - Math.abs(sn(t, 0.8, i * 0.2)) * 50} r={56} hue={i * 2} legs feel="joy" seed={i} look={i < 2 ? 1 : -1} />)}
          {!late && pages < 15 && <path d={`M${900 + sn(t, 0.3) * 60} ${700 + ((t * 5) % 1) * 80}h170l24 -34h-170z`} fill="#fffdf6" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />}
        </Place>
        {!late && (
          <Pop t={t} a={wd(5, 'almost') - 0.05} b={came} x={960} y={150} s={92} {...BIG}>
            almost 3 years
          </Pop>
        )}
        {late && <Petals t={t * 1.4} n={30} v={30} seed={4} s={1.3} c={['#ffb3cc', '#ffd76a', '#c9a3f0', '#ffffff']} />}
        <Confetti t={t} a={end} x={960} y={330} n={70} v={1800} life={2.4} />
        <Pop t={t} a={end - 0.05} x={960} y={300} s={120} {...BIG}>
          Republic Day
        </Pop>
      </g>
    );
  }
  // written by hand, and then the day itself
  const p = pr(t, came + 0.05, card - 0.35, lin),
    v = knock(fly(t, [[came, 960, 700, 1.2], [came + 0.7, 960, 540, 1.1], [card - 0.3, 960, 540, 1.05], [first, 960, 540, 1.12]]), t, card, 30),
    ln = p * 7,
    row = Math.min(6, Math.floor(ln)),
    px = 640 + (ln - row) * 560,
    py = 300 + row * 74,
    fall = pr(t, card - 0.42, card, (q) => q * q);
  return (
    <g>
      <Paint />
      <Place id="bookhall" v={v} d={1}>
        <g stroke={OUT} strokeWidth={7} strokeLinejoin="round">
          <path d="M560 190Q960 160 1360 190V840Q960 812 560 840Z" fill="url(#gPaper)" />
        </g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <Ink key={i} x={640} y={306 + i * 74} w={600} p={ln - i} s={1.9} seed={i * 3} />)}
        <Girl t={t} id="write" x={330} y={985} gh={430} mood="happy2" ly={0.6} />
        <Pencil t={t} x={296} y={991} s={0.4} a={-24} face={false} />
        <Open x={330} y={1005} w={92} h={120} ky={0.36} edge={4} />
        {[0, 1, 2].map((i) => <Lantern key={i} t={t} x={1500 + i * 120} y={1000 + (i % 2) * 30} r={48} hue={i + 3} legs feel={t > card ? 'joy' : 'calm'} look={-1} seed={i} />)}
        {fall < 1 && <Pen x={px} y={py} s={1.25} a={32 + sn(t, 0.3) * 4} />}
        {fall > 0 && (
          <g transform={`translate(960 ${mix(-420, 545, fall)}) rotate(${(1 - fall) * -9 + sn(t, 2.4) * 0.8}) scale(${1 + 0.05 * hop(t, card, 0.22)} ${1 - 0.07 * hop(t, card, 0.22)})`}>
            <Calendar x={0} y={0} s={1.22} day={26} flip={t < card - 0.05 ? 0.001 : pr(t, card - 0.05, card + 0.3, lin)} month={popIn(t, wd(5, 'January') - 0.05)} year={popIn(t, wd(5, 'nineteen'))} note={popIn(t, card + 0.45)} />
          </g>
        )}
        <Dust t={t} a={card} x={960} y={930} r={300} n={14} />
      </Place>
      {t > card && <Sparks t={t} n={12} x={480} y={140} w={960} h={760} r={26} c="#ffd23a" />}
    </g>
  );
};

/* 6  First, it says who does what ... Nobody gets to be player, referee and scorekeeper, all at once. */
const Room: React.FC<{x: number; w: number; on: number; c: string}> = ({x, w, on, c}) => (
  <g>
    <rect x={x} y={114} width={w} height={852} fill="#fffaf2" opacity={0.5 * (1 - on)} />
    <Glow x={x + w / 2} y={560} r={w * 0.9} c={c} o={on * 0.5} />
  </g>
);
/** the three jobs, always in this order: pencil, tool box, scale */
const Jobs: React.FC<{t: number; a: number; b: number; c: number; talk?: boolean}> = ({t, a, b, c, talk}) => {
  const on = [pr(t, a - 0.2, a + 0.2), pr(t, b - 0.2, b + 0.2), pr(t, c - 0.2, c + 0.2)],
    w = (t - a) * 0.8,
    hit = Math.max(0, Math.sin((t - b) * 7.4)),
    set = t < c + 0.35 ? 0 : Math.sin((t - c - 0.35) * 5.2) * 15 * Math.exp(-(t - c - 0.35) * 1.1);
  return (
    <g>
      <Room x={-96} w={668} on={on[0]} c="#fff3b0" />
      <Room x={612} w={696} on={on[1]} c="#fff3b0" />
      <Room x={1348} w={668} on={on[2]} c="#fffbe0" />
      {/* left: a law is written */}
      <Player t={t} who={1} x={122} y={945} s={1.3} act={talk ? 'talk' : 'hold'} feel={talk ? 'talk' : on[0] > 0.5 ? 'joy' : 'calm'} dir={0.8} />
      <Player t={t} who={9} x={520} y={945} s={1.35} act={talk ? 'talk' : 'point'} flip={!talk} ang={-8} feel={talk ? 'talk' : on[0] > 0.5 ? 'joy' : 'calm'} dir={talk ? -0.8 : 0.8} />
      <g>
        <path d="M186 880H424L446 950H164Z" fill="url(#gWood)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <Scroll x={302} y={796} s={1.15} p={on[0] > 0 ? cl(w) : 0} />
        <Pencil t={t} x={302 + (on[0] > 0.5 && w < 1 ? sn(t, 0.36) * 40 : 60)} y={mix(790, 850, cl(w))} s={1.12} a={14 + sn(t, 0.36) * (w < 1 ? 5 : 1)} joy={on[0] > 0.5} />
      </g>
      {/* middle: it is carried out */}
      <ToolBox t={t} x={812} y={948} s={0.98} open={on[1] * popIn(t, b - 0.1)} joy={on[1] > 0.5} />
      <Goal t={t} x={1096} y={948} s={0.62} mood={on[1] > 0.5 ? 'joy' : 'post'} a={on[1] > 0 && !talk ? mix(-9, 0, cl((t - b) / 1.1)) + hit * 1.5 : 0} />
      <Player t={t} who={3} x={1010} y={952} s={1.3} act={talk ? 'talk' : 'point'} ang={talk ? 0 : -50 + hit * 50} feel={talk ? 'talk' : on[1] > 0.5 ? 'brave' : 'calm'} dir={0.7} inR={talk ? undefined : <g transform={`rotate(${20 + hit * 60})`} stroke={OUT} strokeWidth={3.6} strokeLinejoin="round"><rect x={-5} y={-62} width={10} height={74} rx={4} fill="url(#gWood)" /><rect x={-24} y={-80} width={48} height={24} rx={5} fill="url(#gSteel)" /></g>} />
      {!talk && [0, 1, 2].map((i) => <Sparks key={i} t={t + i} n={on[1] > 0.5 ? 3 : 0} x={1070} y={690} w={70} h={70} r={18} c="#ffd23a" />)}
      {on[1] > 0 && <Scroll x={700} y={640} s={0.86} a={sn(t, 2.6) * 3} p={1} />}
      {/* right: was it broken? weigh it */}
      <Scale t={t} x={1672} y={950} s={0.93} tilt={set + sn(t, 3) * 0.8} l={t > c + 0.12 ? <Scroll x={0} y={-34} s={0.52} /> : undefined} r={on[2] > 0.4 ? <Scroll x={0} y={-34} s={0.52 * popIn(t, c + 0.3)} torn={1} /> : undefined} joy={t > c + 1.3} />
      <Player t={t} who={5} x={1414} y={948} s={1.32} act={talk ? 'talk' : 'stand'} feel={talk ? 'talk' : on[2] > 0.5 ? 'shock' : 'calm'} dir={0.8} ly={-0.3} />
    </g>
  );
};
const S6: React.FC<T> = ({t}) => {
  const a = wd(6, 'makes'),
    b = wd(6, 'carries'),
    c = wd(6, 'decides'),
    l = wd(6, 'legislature'),
    e = wd(6, 'executive'),
    j = wd(6, 'judiciary'),
    no = wd(6, 'Nobody') - 0.22;
  if (t < no) {
    let v = fly(t, [[L(6) - 0.4, 700, 620, 1.3], [wd(6, 'who'), 960, 560, 1.03], [a - 0.5, 900, 560, 1.05], [a, 400, 640, 1.55], [b - 0.35, 420, 630, 1.55], [b + 0.1, 960, 640, 1.55], [c - 0.35, 960, 630, 1.55], [c + 0.1, 1510, 640, 1.55], [l - 0.45, 1510, 630, 1.55], [l, 960, 540, 1.02], [no, 960, 540, 1.05]]);
    [l, e, j].forEach((q) => (v = knock(v, t, q, 12, 0.3)));
    const f1 = pr(t, b - 0.35, b + 0.15, eio),
      f2 = pr(t, c - 0.35, c + 0.15, eio),
      go = mix(-240, 2150, (t - L(6) + 0.3) / 5.4);
    return (
      <g>
        <Paint />
        <Place id="threerooms" v={v} d={1}>
          <Jobs t={t} a={a} b={b} c={c} />
          {/* the law is passed on, from room to room */}
          {f1 > 0 && f1 < 1 && <Scroll x={arc(f1, 302, 790, 700, 640, 170)[0]} y={arc(f1, 302, 790, 700, 640, 170)[1]} s={0.95} a={f1 * 360} />}
          {f2 > 0 && f2 < 1 && <Scroll x={arc(f2, 700, 640, 1553, 775, 260)[0]} y={arc(f2, 700, 640, 1553, 775, 260)[1]} s={0.8} a={f2 * 360} />}
          <Plate t={t} a={l} x={288} y={292} w={478} s={50}>
            LEGISLATURE
          </Plate>
          <Plate t={t} a={e} x={960} y={292} w={430} s={50}>
            EXECUTIVE
          </Plate>
          <Plate t={t} a={j} x={1630} y={292} w={430} s={50}>
            JUDICIARY
          </Plate>
          {go < 2100 && <GirlWalk t={t} x={go} y={1064} gh={470} ph={t * 2.15} />}
        </Place>
        <Motes t={t} n={18} c="#fffbe0" o={0.7} />
        <Pop t={t} a={wd(6, 'who')} b={a - 0.3} x={960} y={235} s={104} {...BIG}>
          who does what?
        </Pop>
      </g>
    );
  }
  // one head cannot wear three hats
  const P = wd(6, 'player'),
    R = wd(6, 'referee'),
    K = wd(6, 'scorekeeper'),
    all = wd(6, 'all'),
    tip = pr(t, all + 0.08, all + 0.6, ei),
    X = 1080,
    wob = t < all ? sn(t, 0.55) * (t > R ? 4 : 1.5) * (t > K ? 2.2 : 1) : 0;
  let v = fly(t, [[no, 1000, 600, 1.12], [P, 1040, 640, 1.2], [K, 1040, 620, 1.16], [all, 1000, 600, 1.1], [LE(6) + 0.7, 860, 590, 1.14]]);
  [P, R, K].forEach((q) => (v = knock(v, t, q + 0.05, 10, 0.3)));
  v = knock(v, t, all + 0.6, 26);
  const palm = at('present', 470, 1000, 640, 790, 150),
    item = (from: [number, number], on: number, to: [number, number], off: number, home: [number, number]): [number, number, number] => {
      const p = pr(t, on - 0.35, on + 0.05, ei),
        q = pr(t, off, off + 0.62, lin);
      if (q > 0) return [...arc(q, to[0], to[1], home[0], home[1], 130), q * 360] as [number, number, number];
      return [mix(from[0], to[0] + wob * 5, p), mix(from[1], to[1], p) - Math.sin(p * Math.PI) * 160, Math.sin(p * Math.PI) * -200 + wob];
    };
  const shirt = item([1640, 760], P, [X - 60, 700], all + 0.12, [1640, 760]),
    whis = item([palm[0], palm[1] - 34], R, [X + 6, 552], all + 0.16, [palm[0], palm[1] - 34]),
    card = item([1420, 905], K, [X + 14, 430], all + 0.2, [1420, 905]),
    safe = t > all + 0.78;
  return (
    <g>
      <Paint />
      <Place id="promise" v={v} d={1}>
        <Rays x={960} y={420} c="#ffffff" o={0.4} a={t * 5} r={1300} />
        <Girl t={t} id="present" x={470} y={1000} gh={640} mood={safe ? 'happy' : t > R ? 'shock' : 'calm'} lx={0.8} ly={-0.3} />
        <Player t={t} who={8} x={1640} y={985} s={1.35} act={t > all ? (safe ? 'cheer' : 'lift') : 'stand'} feel={safe ? 'joy' : t > R ? 'shock' : 'calm'} dir={-0.7} ly={-0.4} />
        <Player t={t} who={4} x={1420} y={1010} s={1.55} act={t > all ? (safe ? 'cheer' : 'lift') : 'stand'} feel={safe ? 'joy' : t > R ? 'shock' : 'calm'} dir={-0.7} ly={-0.4} />
        <Loud t={t} x={X} y={1000 - tip * 90} s={1.85} mood={tip > 0 ? 'oops' : 'proud'} a={wob - tip * 80} armUp={t > P && tip <= 0 ? 1 : 0} go={t > K && tip <= 0 ? 0.6 : 0} ph={t * 5} sq={1 - 0.05 * [P, R, K].reduce((q, z) => q + hop(t, z + 0.02, 0.25), 0)} />
        <Armband x={shirt[0]} y={shirt[1]} s={safe || t < P - 0.35 ? 1 : 1.35} a={shirt[2]} />
        <Card x={card[0]} y={card[1]} s={safe || t < K - 0.35 ? 0.92 : 1.15} a={card[2]} />
        <Whistle t={t} x={whis[0]} y={whis[1] - (safe ? Math.abs(sn(t, 1.2)) * 6 : 0)} s={0.92} a={whis[2]} joy={safe || t < R - 0.6} worry={!safe && t > R - 0.6} />
        <Dust t={t} a={all + 0.58} x={X - 190} y={1010} r={240} n={14} />
        {safe && [0, 1, 2].map((i) => {
          const z = ((t - all - 0.8) * 1.1 + i / 3) % 1;
          return <circle key={i} cx={palm[0] + 96 + z * 80} cy={palm[1] - 60 - z * 34} r={8 + z * 16} fill="#fff" opacity={(1 - z) * 0.9} stroke="#c9b8dd" strokeWidth={2} />;
        })}
      </Place>
      <Petals t={t} n={12} seed={8} />
      {([[P, 'player', 1500, 130], [R, 'referee', 1500, 230], [K, 'scorekeeper', 1500, 330]] as [number, string, number, number][]).map(([q, w, x, y]) => (
        <Tag key={w} t={t} a={q} b={all + 0.1} x={x} y={y} s={56} c={GRAPE}>
          {w}
        </Tag>
      ))}
      <Pop t={t} a={all + 0.02} x={960} y={150} s={110} c={PINK} edge="#ffffff">
        not all at once!
      </Pop>
    </g>
  );
};

/* 7  Next, what you are promised: fundamental rights ... And what is asked of you: fundamental duties ... */
const RIGHT = '#ffc21f',
  DUTY = '#25b8a6';
const S7: React.FC<T> = ({t}) => {
  const fr = wd(7, 'fundamental') - 0.05,
    eq = wd(7, 'equality'),
    fre = wd(7, 'freedom'),
    and = wd(7, 'And', 2),
    fd = wd(7, 'fundamental', 2) - 0.05,
    wood = wd(7, 'caring') - 0.55,
    forest = wd(7, 'forests'),
    all = wd(7, 'Rights', 2) - 0.12;
  if (t < wood) {
    const v = fly(t, [[L(7) - 0.4, 760, 620, 1.08], [fr, 470, 580, 1.42], [wd(7, 'such') - 0.1, 480, 580, 1.42], [eq, 640, 660, 1.36], [and - 0.1, 700, 640, 1.3], [fd, 1450, 580, 1.42], [wood - 0.45, 1440, 580, 1.4], [wood, 960, 560, 1.04]]);
    const g = popIn(t, fr, 0.5),
      d = popIn(t, fd, 0.5),
      turn = and + 0.12,
      tilt = kf(t, [[wd(7, 'such') - 0.3, -13], [eq - 0.12, -15], [eq + 0.12, 4], [eq + 0.3, -1.5], [eq + 0.45, 0]]),
      T = (tilt * Math.PI) / 180;
    const bowl = (x: number, p: number, c: string) => (
      <g>
        <Glow x={x} y={430} r={430 * p} c={c} o={0.75} />
        <Light t={t} x={x} y={440 + sn(t, 2) * 8} r={92} c={c} p={p} />
        {p > 0 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const q = (t * 0.7 + i / 8) % 1;
          return <circle key={i} cx={x + sn(t, 1.9, i * 0.31) * (60 + q * 60)} cy={440 - q * 330} r={(1 - q) * 13 * p} fill={c} stroke="#fff" strokeWidth={3} />;
        })}
      </g>
    );
    return (
      <g>
        <Paint />
        <Place id="promise" v={v} d={1}>
          <Rays x={960} y={420} c="#ffffff" o={0.4} a={t * 5} r={1300} />
          {bowl(180, g, RIGHT)}
          {bowl(1740, d, DUTY)}
          {/* rights: the see-saw comes level, and the birds go where they like */}
          <g stroke={OUT} strokeWidth={6} strokeLinejoin="round">
            <Shade x={570} y={985} rx={120} />
            <path d="M570 880L626 985H514Z" fill="url(#gTeal)" />
            <g transform={`rotate(${tilt} 570 878)`}>
              <rect x={330} y={862} width={480} height={30} rx={15} fill="url(#gYellow)" />
            </g>
          </g>
          {[[4, -196, 1.5], [8, 196, 1.12]].map(([w, dx, s]) => <Player key={w} t={t} who={w} x={570 + dx * Math.cos(T)} y={864 + dx * Math.sin(T)} s={s} act="seat" feel={t > eq ? 'joy' : t > eq - 0.6 ? 'shock' : 'calm'} dir={dx < 0 ? 0.7 : -0.7} shade={0} a={tilt * 0.6} up={hop(t, eq + 0.05, 0.3) * 22} />)}
          {[0, 1, 2, 3, 4].map((i) => {
            const q = pr(t, fre - 0.12 + i * 0.15, fre + 1.6 + i * 0.15, lin);
            return q <= 0 || q >= 1 ? null : <Bird key={i} t={t + i * 0.13} x={mix(180, 1150 + i * 90, q)} y={mix(430, 330 + ((i * 2) % 5) * 42, eo(q)) + sn(t, 0.7, i * 0.2) * 20} s={mix(0.5, 1.35, cl(q * 4))} fly c={['url(#gYellow)', 'url(#gPink)', 'url(#gBlue)', 'url(#gTeal)', 'url(#gYellow)'][i]} />;
          })}
          <Girl t={t} id="present" x={960} y={1010} gh={620} mood={t > fr ? 'happy2' : 'calm'} flip={t < turn} lx={t < turn ? 0.6 : 0.7} ly={-0.3} sq={1 - 0.1 * hop(t, turn - 0.14, 0.28)} up={hop(t, turn - 0.14, 0.28) * 24} a={sn(t, 2.2)} />
          {/* duties: two friends are ready to do something */}
          <Player t={t} who={5} x={1310} y={985} s={1.5} act={t > fd ? 'lift' : 'stand'} feel={t > fd ? 'joy' : 'calm'} dir={0.8} ly={-0.6} />
          <Player t={t} who={2} x={1520} y={1005} s={1.5} act={t > fd ? 'cheer' : 'stand'} feel={t > fd ? 'joy' : 'calm'} dir={0.8} ly={-0.6} />
          {t > fd + 0.2 && (() => {
            const q = pr(t, fd + 0.2, fd + 0.75, lin),
              [x, y] = arc(q, 1700, 470, 1290, 585, 30);
            return <Can t={t} x={x} y={y} s={0.85 * cl(q * 4)} a={(1 - q) * 300} />;
          })()}
        </Place>
        <Petals t={t} n={10} seed={6} />
        <Pop t={t} a={fr} b={eq - 0.1} x={1130} y={190} s={104} {...BIG}>
          fundamental rights
        </Pop>
        <Tag t={t} a={eq} b={and} x={1680} y={108} s={58} c={GRAPE}>
          equality
        </Tag>
        <Tag t={t} a={fre} b={and} x={1680} y={212} s={58} c={GRAPE}>
          freedom
        </Tag>
        <Pop t={t} a={fd} x={790} y={190} s={104} {...BIG}>
          fundamental duties
        </Pop>
      </g>
    );
  }
  if (t < all) {
    // caring for forests: the smallest one gets a little too much water
    const grow = pr(t, forest - 0.05, forest + 0.42, back),
      v = knock(fly(t, [[wood, 1180, 760, 1.42], [forest - 0.2, 900, 720, 1.3], [forest + 0.35, 880, 580, 1.1], [all, 870, 560, 1.07]]), t, forest + 0.05, 14);
    const spade = <g transform="rotate(24)" stroke={OUT} strokeWidth={3.4} strokeLinejoin="round"><rect x={-4} y={-58} width={8} height={92} rx={4} fill="url(#gWood)" /><path d="M-15 32H15V54Q0 74 -15 54Z" fill="url(#gSteel)" /></g>;
    return (
      <g>
        <Paint />
        <Place id="forest" v={v} d={1}>
          <Rays x={1000} y={100} c="#fff3b0" o={0.4} a={t * 5} r={1400} />
          <Shimmer t={t} x0={560} x1={1500} y0={690} y1={860} n={26} c="#ffffff" o={0.7} />
          {[[1180, 930, 0.35], [1390, 940, 0.25], [1590, 950, 0.3]].map(([x, y, b], i) => <Sapling key={x} t={t} x={x} y={y} s={1.1} big={b + 0.12 * pr(t, wood, all)} joy hue={i} />)}
          <Player t={t} who={6} x={1290} y={970} s={1.5} act="dig" flip feel="joy" dir={0.6} up={Math.abs(sn(t, 0.7)) * 8} inR={spade} />
          <Player t={t} who={3} x={1500} y={985} s={1.5} act="dig" flip feel="joy" dir={0.6} up={Math.abs(sn(t, 0.7, 0.4)) * 8} inR={spade} />
          <Sapling t={t} x={840} y={955} s={mix(0.8, 2.55, grow)} big={cl(grow)} joy hue={4} />
          <Dust t={t} a={forest} x={840} y={960} r={210} n={12} />
          <Player t={t} who={4} x={628} y={990} s={1.75} act={grow > 0.2 ? 'cheer' : 'lift'} feel={grow > 0.2 ? 'joy' : 'calm'} dir={0.8} ly={grow > 0.2 ? -1 : 0.2} up={grow > 0.2 ? Math.abs(sn(t, 0.8)) * 44 : 0} />
          {grow < 0.25 && <Can t={t} x={682} y={612} s={1.0} a={26} pour={1} len={250} />}
          <Player t={t} who={9} x={330} y={960} s={1.5} act={grow > 0.2 ? 'clap' : 'hold'} feel={grow > 0.2 ? 'shock' : 'joy'} dir={0.8} ly={grow > 0.2 ? -1 : 0} />
          {grow > 0.5 && [0, 1, 2, 3, 4, 5].map((i) => <Butterfly key={i} t={t} x={560 + i * 120} y={260 + (i % 3) * 90} s={1.3 * popIn(t, forest + 0.25 + i * 0.05)} c={HUES[i]} seed={i} />)}
        </Place>
        <Motes t={t} n={18} c="#fffbe0" o={0.7} />
      </g>
    );
  }
  // everybody holds the same two lights
  const du = wd(7, 'duties', 2) - 0.08,
    v = fly(t, [[all, 700, 700, 1.24], [du, 940, 640, 1.08], [LE(7) + 0.7, 960, 620, 1.04]]);
  const row: [number, number, number, string, string][] = [[1, 210, 1.42, '#ef6a78', '#3f6fa8'], [8, 420, 1.3, '#4fb7c9', '#e8b04a'], [4, 640, 1.6, '#ff9fcb', '#4aa39a'], [2, 1280, 1.42, '#5f8fe0', '#d95f7a'], [9, 1500, 1.4, '#f0b63a', '#4a7f6a'], [3, 1710, 1.35, '#7cc26a', '#5a6fc0']];
  const on = (x: number, a: number) => popIn(t, a + (x / 1920) * 0.5, 0.36);
  return (
    <g>
      <Paint />
      <Place id="country" v={v} d={1}>
        <Rays x={960} y={620} c="#fffbe0" o={0.45} a={t * 6} r={1500} />
        <Shimmer t={t} x0={1650} x1={1905} y0={570} y1={690} n={14} c="#ffffff" o={0.7} />
        {row.map(([w, x, s, a, b], i) => {
          const k = s * TEAM[w].h,
            up = Math.abs(sn(t, 1.1, i * 0.17)) * 10;
          return (
            <g key={w}>
              <Player t={t} who={w} noChair={false} x={x} y={1020} s={s} shirt={a} shorts={b} act="lamps" feel="joy" dir={t < du ? -0.5 : 0.5} up={up} />
              <Light t={t} x={x - 62 * k} y={1020 - (w === 2 ? 176 : 190) * k - up} r={30} c={RIGHT} p={on(x, all + 0.1)} />
              <Light t={t} x={x + 62 * k} y={1020 - (w === 2 ? 176 : 190) * k - up} r={30} c={DUTY} p={on(x, du + 0.05)} />
            </g>
          );
        })}
        <Girl t={t} id="confused" x={960} y={1035} gh={560} mood="happy2" lx={t < du ? -0.6 : 0.6} />
        <Light t={t} x={at('confused', 960, 1035, 560, 100, 360)[0]} y={at('confused', 960, 1035, 560, 100, 340)[1] - 20} r={36} c={RIGHT} p={on(960, all + 0.1)} />
        <Light t={t} x={at('confused', 960, 1035, 560, 755, 360)[0]} y={at('confused', 960, 1035, 560, 755, 340)[1] - 20} r={36} c={DUTY} p={on(960, du + 0.05)} />
      </Place>
      <Pop t={t} a={all + 0.12} x={500} y={170} s={96} {...BIG}>
        rights for all
      </Pop>
      <Pop t={t} a={du + 0.08} x={1420} y={170} s={96} {...BIG}>
        duties from all
      </Pop>
    </g>
  );
};

/* 8  Can it be changed? Yes, but not just because you are losing. A change is an amendment ... */
const S8: React.FC<T> = ({t}) => {
  const yes = wd(8, 'Yes'),
    not = wd(8, 'not') - 0.1,
    lose = wd(8, 'losing'),
    chg = wd(8, 'change') - 0.28,
    am = wd(8, 'amendment'),
    par = wd(8, 'Parliament') - 0.2,
    deb = wd(8, 'debate'),
    first = wd(8, 'first');
  if (t < chg) {
    const run = pr(t, L(8) - 0.5, wd(8, 'changed') + 0.05, lin),
      rub = t > wd(8, 'changed') && t < not ? 1 : 0,
      shut = pr(t, not, not + 0.16, (q) => q * q),
      out = pr(t, not + 0.34, not + 0.95, lin),
      gone = pr(t, wd(8, 'changed') + 0.1, not, lin);
    const v = knock(fly(t, [[L(8) - 0.4, 1160, 660, 1.2], [wd(8, 'changed'), 1130, 610, 1.3], [yes, 1110, 610, 1.34], [not, 1060, 600, 1.2], [lose, 1140, 640, 1.18], [chg, 1140, 640, 1.22]]), t, not + 0.16, 26);
    const ex = mix(2150, 1330, run) + rub * sn(t, 0.26) * 46,
      [ox, oy] = arc(out, 1010, 560, 1370, 1000, 170);
    return (
      <g>
        <Paint />
        <Place id="bookhall" v={v} d={1}>
          <Rays x={960} y={360} c="#fff2b0" o={0.45} a={t * 5} r={1500} />
          {shut < 1 ? (
            <Open x={900} y={610} w={430} h={620} kx={mix(1, 0.12, shut)} l={[0, 1, 2, 3, 4, 5].map((i) => <Ink key={i} x={-160} y={-220 + i * 82} w={320} p={1} s={1.8} seed={i} />)} r={[0, 1, 2, 3, 4, 5].map((i) => <Ink key={i} x={-160} y={-220 + i * 82} w={320} p={i === 3 || i === 4 ? 1 - gone * 0.7 : 1} s={1.8} seed={i + 7} />)} />
          ) : (
            <g>
              <Shade x={960} y={1000} rx={300} />
              <Book t={t} x={950} y={990} s={2.6} mood={t < lose - 0.3 ? 'no' : 'calm'} a={t < lose - 0.2 ? Math.sin((t - not) * 11) * 5 * Math.exp(-(t - not) * 0.8) : 0} sq={1 - 0.1 * hop(t, not + 0.16, 0.24)} look={0.8} />
            </g>
          )}
          <Player t={t} who={7} x={ex + 200} y={1015} s={1.7} act={run < 1 ? 'run' : t > not + 0.2 ? (t > lose - 0.4 ? 'talk' : 'cover') : 'cheer'} ph={t * 4} flip feel={t > lose - 0.1 ? 'sad' : t > not ? 'shock' : 'joy'} dir={0.7} />
          {t < not + 0.12 && <Eraser t={t} x={ex} y={rub ? 860 : mix(1010, 1000, run)} s={1.25} mood="eager" ph={t * 4.4} go={1 - rub} a={rub ? -14 : 0} flip />}
          {rub > 0 && <Dust t={t} a={yes + 0.1} x={1220} y={900} r={130} n={9} c="#ffd3e2" />}
          {t >= not + 0.12 && <Eraser t={t} x={out > 0 ? ox : 1260} y={out > 0 ? oy : 620} s={1.25} mood={out >= 1 ? 'sad' : 'oops'} a={out > 0 && out < 1 ? out * 360 : 0} sq={out <= 0 ? 0.42 : mix(0.42, 1, pr(t, not + 0.95, not + 1.35, back))} flip />}
          <Dust t={t} a={not + 0.14} x={950} y={960} r={300} n={14} />
          {t > lose - 0.35 && (
            <Bubble x={1590} y={470} w={270} h={150} p={popIn(t, lose - 0.35)} tail={-0.4}>
              <Txt x={0} y={32} s={92} c={PINK}>
                0 : 3
              </Txt>
            </Bubble>
          )}
        </Place>
        <Pop t={t} a={yes} b={not} x={1540} y={200} s={150} {...BIG}>
          yes!
        </Pop>
        <Pop t={t} a={not + 0.1} b={chg} x={1430} y={170} s={96} c={PINK} edge="#ffffff">
          not like that!
        </Pop>
      </g>
    );
  }
  if (t < par) {
    // a change: written down, with a name
    const p = pr(t, am - 0.42, am + 0.22, lin),
      v = fly(t, [[chg, 960, 640, 1.2], [am - 0.3, 960, 640, 1.08], [par, 960, 650, 1.14]]);
    return (
      <g>
        <Paint />
        <Place id="bookhall" v={v} d={1}>
          <Rays x={960} y={600} c="#fff2b0" o={0.5} a={t * 7} r={1500} />
          <Shade x={960} y={905} rx={230} />
          <Book t={t} x={960} y={900} s={2.0} mood={p > 0.5 ? 'happy' : 'calm'} look={sn(t, 1)} />
          <Strip t={t} x={960} y={795} s={1.58} open={pr(t, chg + 0.02, chg + 0.5, back)} p={p} />
          <Player t={t} who={3} x={262} y={1015} s={1.75} act="point" ang={2} feel="joy" dir={0.8} ly={0.2} />
          <Player t={t} who={10} x={1658} y={1015} s={1.75} act="point" ang={2} flip feel="joy" dir={0.8} ly={0.2} />
          <Pencil t={t} x={960 + mix(-520, 455, p)} y={800 + sn(t, 0.2) * (p < 1 ? 26 : 2) - 150 * pr(t, am + 0.22, am + 0.5, back)} s={1.3} a={22} joy />
        </Place>
        <Sparks t={t} n={p >= 1 ? 12 : 0} x={300} y={420} w={1320} h={420} r={26} c="#ffd23a" />
      </g>
    );
  }
  // first everybody in the hall has a say
  const sew = pr(t, first + 0.04, first + 0.5, lin),
    side = (i: number) => (i < 10 ? 0 : 1),
    turn = Math.floor((t - par) / 0.42) % 2,
    v = knock(fly(t, [[par, 960, 620, 1.3], [deb, 960, 560, 1.08], [first, 960, 560, 1.06], [LE(8) + 0.7, 960, 650, 1.3]]), t, first + 0.5, 14);
  const [sx, sy] = arc(sew, 1000, 500, 960, 890, 90);
  return (
    <g>
      <Paint />
      <Place id="assembly" v={v} d={1}>
        <Rays x={960} y={480} c="#fff2b0" o={0.45} a={t * 6} r={1400} />
        <Members t={t} show={() => 1} feel={(i) => (sew > 0.3 ? 'joy' : side(i) === turn ? 'talk' : 'calm')} hopp={(i) => (sew > 0.3 ? Math.abs(sn(t, 0.7, rnd(i))) * 20 : side(i) === turn ? Math.abs(sn(t, 0.4, rnd(i))) * 12 : 0)} hand={(i) => (t > first - 0.15 || (side(i) === turn && i % 3 === 0) ? 1 : 0)} />
        {t < first + 0.1 && [0, 1, 2, 3].map((i) => {
          const a = par + 0.1 + i * 0.42,
            p = popIn(t, a, 0.3) * (1 - pr(t, a + 0.72, a + 0.9));
          return p <= 0 ? null : (
            <Bubble key={i} x={i % 2 ? 1450 + (i > 1 ? 130 : 0) : 470 - (i > 1 ? 130 : 0)} y={i > 1 ? 360 : 440} w={230} h={150} p={p} tail={i % 2 ? 1 : -1} c={['#fff1c4', '#dff3ff', '#ffe0ea', '#e6f7d8'][i]}>
              <Ink x={-76} y={-14} w={150} p={cl((t - a) * 3)} s={1.5} seed={i} />
              <Ink x={-76} y={32} w={110} p={cl((t - a) * 3 - 0.6)} s={1.5} seed={i + 4} />
            </Bubble>
          );
        })}
        <path d="M760 960H1160L1200 1046H720Z" fill="url(#gWood)" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <Open x={960} y={888} w={210} h={250} ky={0.62} l={[0, 1, 2, 3, 4].map((i) => <Ink key={i} x={-80} y={-84 + i * 42} w={160} p={1} s={1.1} seed={i} />)} r={[0, 1].map((i) => <Ink key={i} x={-80} y={-84 + i * 42} w={160} p={1} s={1.1} seed={i + 5} />)} />
        <Strip t={t} x={mix(sx, 1066, sew)} y={mix(sy, 905, sew)} s={mix(0.86, 0.24, sew)} a={sew > 0 ? sew * 360 : (turn ? 5 : -5) * Math.sin(((((t - par) / 0.42) % 1) * Math.PI))} stitch={sew >= 1 ? 1 : 0} />
        <Dust t={t} a={first + 0.48} x={1066} y={910} r={110} n={9} c="#fff6c0" />
        <Girl t={t} id="speak" x={545} y={1030} gh={520} mood={sew > 0.3 ? 'happy' : 'happy2'} lx={0.6} ly={-0.2} />
        <Eraser t={t} x={1390} y={1030} s={0.9} mood={sew > 0.5 ? 'eager' : 'sad'} ph={t * 1.4} go={0.25} flip />
      </Place>
      {sew >= 1 && <Sparks t={t} n={10} x={860} y={620} w={420} h={300} r={24} c="#ffd23a" />}
      <Pop t={t} a={par + 0.2} b={deb - 0.08} x={960} y={150} s={112} {...BIG}>
        Parliament
      </Pop>
      <Pop t={t} a={deb} x={960} y={150} s={112} {...BIG}>
        debate it first
      </Pop>
    </g>
  );
};

/* 9  Back to the game. Somebody wants to move the goal again ... They talk. The goal stays. She scores. */
const G9 = HOME + 100; // just inside the goal, where the ball goes in
const S9: React.FC<T> = ({t}) => {
  const some = wd(9, 'Somebody') - 0.2,
    mv = wd(9, 'move'),
    gl = wd(9, 'goal'),
    ag = wd(9, 'again') + 0.08,
    that = wd(9, 'That') - 0.14,
    am = wd(9, 'amendment'),
    qui = wd(9, 'quietest'),
    talk = wd(9, 'They') - 0.14,
    stay = wd(9, 'stays'),
    kick0 = wd(9, 'She') - 0.42,
    sc = wd(9, 'scores');
  const board = <Board t={t} x={232} y={420} s={0.55} ground={890} l={[<Digits n={2} />, <Digits n={3} />, 0]} r={[<Digits n={2} />, <Digits n={3} />, 0]} />;
  if (t < that) {
    // good order: pass, pass, pass
    const T0 = L(9) - 0.1,
      hopT = [T0, T0 + 0.75, T0 + 1.45, T0 + 2.1],
      P: [number, number][] = [[470, 950], [790, 930], [1010, 975], [700, 1000]],
      i = t < hopT[1] ? 0 : t < hopT[2] ? 1 : 2,
      q = pr(t, hopT[i], hopT[i + 1], lin),
      [bx, by] = t < hopT[3] ? arc(q, P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], 150) : P[3],
      sneak = pr(t, some - 0.1, mv - 0.25, lin),
      foot = pr(t, gl - 0.1, gl + 0.18, back),
      gasp = t > ag;
    const v = fly(t, [[L(9) - 0.4, 760, 700, 1.24], [some, 900, 660, 1.12], [mv, 1130, 690, 1.36], [ag, 1130, 690, 1.42], [ag + 0.2, 960, 650, 1.1], [that, 960, 650, 1.08]]);
    const lx = mix(1930, 1010, sneak) ;
    return (
      <g>
        <Paint />
        <Pitch t={t} v={v} />
        <Layer v={v}>
          {board}
          <Mark x={HOME} y={965} s={1.3} />
          <Player t={t} who={8} x={1330} y={915} s={1.2} act={gasp ? 'cover' : 'lift'} feel={gasp ? 'shock' : 'joy'} dir={-0.8} />
          <Goal t={t} x={HOME} y={965} s={1.3} legs={foot} feet={[foot * 46, 0]} a={foot * -5} mood={gasp ? 'shock' : foot > 0 ? 'sly' : sneak > 0.6 ? 'innocent' : 'joy'} look={[-1, 0.2]} />
          {[[5, 565, 905, 1.25], [10, 1640, 930, 1.35], [1, 130, 950, 1.45], [9, 725, 960, 1.45]].map(([w, x, y, s], k) => (
            <Player key={w} t={t} who={w} x={x + (gasp ? 0 : sn(t, 1.6, k * 0.3) * 26)} y={y} s={s} act={gasp ? 'cover' : Math.abs(bx - x) < 130 && t < hopT[3] ? 'kick' : k % 2 ? 'cheer' : 'stand'} ph={Math.abs(sn(t, 0.7))} feel={gasp ? 'shock' : 'joy'} dir={gasp ? 0.9 : cl((bx - x) / 300, -0.9, 0.9)} up={hop(t, ag, 0.3) * 34} />
          ))}
          <Girl t={t} id={t < hopT[1] + 0.25 ? 'kick' : gasp ? 'confused' : 'goaljoy'} x={t < hopT[1] + 0.25 ? 330 : 420} y={1040} gh={560} mood={gasp ? 'shock' : 'laugh'} up={t < hopT[1] + 0.25 || gasp ? hop(t, ag, 0.3) * 30 : Math.abs(sn(t, 0.9)) * 50} lx={0.8} />
          <Player t={t} who={6} x={1010 - pr(t, some, some + 0.5) * 190} y={1020} s={1.6} act={gasp ? 'cover' : t < hopT[2] + 0.25 && t > hopT[2] - 0.2 ? 'kick' : 'stand'} ph={pr(t, hopT[2] - 0.2, hopT[2] + 0.1)} flip={t < some} feel={gasp ? 'shock' : 'joy'} dir={0.8} up={hop(t, ag, 0.3) * 34} />
          <Football x={bx} y={by} r={38} a={t * 500} sh={990} />
          {sneak > 0 && <Loud t={t} x={lx} y={1035} s={1.15} flip={sneak < 1} mood={gasp ? 'oops' : 'soft'} go={sneak < 1 ? 1 : 0} ph={t * 3.2} look={gasp ? -1 : 0.8} />}
          {sneak >= 1 && !gasp && [0, 1, 2].map((k) => {
            const z = ((t - mv) * 1.5 + k / 3) % 1;
            return t > mv - 0.2 ? <circle key={k} cx={1105 + z * 80} cy={850 - z * 210} r={8 + z * 8} fill={PINK} stroke="#fff" strokeWidth={4} opacity={1 - z} /> : null;
          })}
        </Layer>
        {gasp && <Pop t={t} a={ag} x={960} y={160} s={130} c={PINK} edge="#ffffff">again?!</Pop>}
        <Petals t={t} n={8} seed={14} />
      </g>
    );
  }
  if (t < talk) {
    // one quiet voice, and this time everybody listens
    const v = fly(t, [[that, 860, 620, 1.12], [am, 840, 600, 1.2], [qui, 800, 610, 1.28], [talk, 800, 610, 1.33]]);
    const lean = pr(t, qui - 0.3, qui + 0.3);
    return (
      <g>
        <Paint />
        <Pitch t={t} v={v} soft={1} />
        <Layer v={v}>
          <Goal t={t} x={1270} y={975} s={1.35} legs={1} feet={[46 + sn(t, 0.3) * 4, 0]} a={-5 + sn(t, 0.42) * 2.4} mood="shock" look={[-1, 0]} />
          <Loud t={t} x={1070} y={1050} s={1.05} flip mood={t > am + 0.4 ? 'soft' : 'oops'} />
          <Girl t={t} id="speak" x={740} y={1070} gh={740} mood="happy2" lx={0.7} a={sn(t, 1.8) * 0.8} />
          <Player t={t} who={4} x={430 + lean * 30} y={1065} s={1.75} act="stand" feel="calm" dir={0.9} ly={-0.5} a={lean * 7} />
          <Player t={t} who={2} x={205 + lean * 40} y={1050} s={1.5} act="stand" feel="calm" dir={0.9} ly={-0.3} a={lean * 7} />
          {t > am - 0.3 && <Strip t={t} x={1160} y={372} s={0.8 * popIn(t, am - 0.3)} p={pr(t, am - 0.15, am + 0.35, lin)} a={sn(t, 2.3) * 1.6} />}
          {t > qui - 0.1 && <Bird t={t} x={mix(80, 545, pr(t, qui - 0.5, qui + 0.25))} y={mix(120, 520, pr(t, qui - 0.5, qui + 0.25))} s={1.1} fly c="url(#gYellow)" />}
        </Layer>
        <Petals t={t} n={8} seed={15} />
      </g>
    );
  }
  if (t < kick0) {
    // they talk; and the foot goes back where it was
    const down = pr(t, stay - 0.16, stay + 0.02, (q) => q * q),
      cut = wd(9, 'goal', 2) - 0.3,
      v = knock(t < cut ? fly(t, [[talk, 760, 690, 1.24], [cut, 780, 680, 1.3]]) : fly(t, [[cut, 1240, 740, 1.42], [stay, 1230, 780, 1.55], [kick0, 1180, 740, 1.4]]), t, stay + 0.02, 26);
    const yay = t > stay + 0.05;
    return (
      <g>
        <Paint />
        <Pitch t={t} v={v} />
        <Layer v={v}>
          <Mark x={HOME} y={965} s={1.3} />
          <Goal t={t} x={HOME} y={965} s={1.3} legs={1 - down} feet={[(1 - down) * 46, 0]} a={(1 - down) * (-5 + sn(t, 0.3) * 2.5)} mood={yay ? 'joy' : 'innocent'} look={[-1, 0.4]} clap={yay ? 1 : 0} />
          <Dust t={t} a={stay} x={HOME} y={970} r={190} n={14} c="#fffaf0" />
          {([[5, 575, 930, 1.35, 1], [10, 880, 925, 1.35, -1], [0, 390, 1000, 1.6, 1], [6, 1040, 1010, 1.6, -1]] as [number, number, number, number, number][]).map(([w, x, y, s, d], i) => (
            <g key={w}>
              <Player t={t} who={w} x={x} y={y} s={s} act={yay ? 'cheer' : 'talk'} flip={d < 0} feel={yay ? 'joy' : 'talk'} dir={0.8} up={yay ? Math.abs(sn(t, 0.7, i * 0.2)) * 16 : 0} />
              {!yay && i < 4 && (
                <Bubble x={x + d * 60} y={y - 262 * s * TEAM[w].h - 74} w={130} h={92} p={popIn(t, talk + 0.06 + i * 0.13, 0.3)} tail={-d} c={['#fff1c4', '#dff3ff', '#ffe0ea', '#e6f7d8'][i]}>
                  <Ink x={-42} y={4} w={84} p={cl((t - talk) * 3 - i * 0.4)} s={1.2} seed={i} />
                </Bubble>
              )}
            </g>
          ))}
          <Loud t={t} x={700} y={1050} s={0.95} mood="soft" />
        </Layer>
        <Pop t={t} a={stay} x={470} y={135} s={110} {...BIG}>
          it stays!
        </Pop>
      </g>
    );
  }
  // she scores
  const hit = sc - 0.12,
    fl = pr(t, hit, sc + 0.3, lin),
    inn = pr(t, sc + 0.3, sc + 0.5, eo),
    yay = t > sc + 0.42,
    toe = at('kick', 560, 1035, 640, 1020, 640);
  const [bx, by] = inn > 0 ? [mix(G9 + 60, G9 + 160, inn), mix(800, 955, pr(t, sc + 0.42, sc + 0.75, (q) => q * q))] : arc(fl, toe[0], toe[1], G9 + 60, 800, 330);
  const v = knock(fly(t, [[kick0, 640, 700, 1.4], [hit, 700, 700, 1.32], [sc + 0.3, 1060, 680, 1.2], [LE(9) + 0.7, 960, 640, 1.06]]), t, sc + 0.32, 22);
  return (
    <g>
      <Paint />
      <Pitch t={t} v={v} />
      <Layer v={v}>
        <Goal t={t} x={HOME} y={965} s={1.3} mood={yay ? 'joy' : 'post'} look={[-1, 0]} bulge={hop(t, sc + 0.26, 0.5)} clap={yay ? 1 : 0} a={hop(t, sc + 0.28, 0.4) * 3} />
        <Player t={t} who={8} x={1105} y={975} s={1.35} act="lift" feel={yay ? 'joy' : 'shock'} dir={-0.6} a={-mix(0, 16, pr(t, sc - 0.05, sc + 0.2)) * (1 - pr(t, sc + 0.6, sc + 0.9))} up={hop(t, sc - 0.02, 0.75) * 90} />
        {[[10, 1600, 920, 1.3], [1, 300, 920, 1.35], [2, 200, 1010, 1.6]].map(([w, x, y, s], i) => <Player key={w} t={t} who={w} x={x} y={y} s={s} act={yay ? 'cheer' : 'stand'} feel={yay ? 'joy' : 'brave'} dir={0.8} up={yay ? Math.abs(sn(t, 0.7, i * 0.2)) * 50 : 0} />)}
        {t > hit && fl < 1 && [1, 2, 3, 4].map((i) => {
          const z = cl(fl - i * 0.07),
            [x, y] = arc(z, toe[0], toe[1], G9 + 60, 800, 330);
          return <circle key={i} cx={x} cy={y} r={30 - i * 5} fill="#fff" opacity={0.5 - i * 0.1} />;
        })}
        {!yay && <Girl t={t} id="kick" x={560} y={1035} gh={640} mood="happy" sq={t < hit ? mix(0.9, 1, pr(t, kick0, hit)) : 1 + 0.05 * hop(t, hit, 0.3)} a={t < hit ? mix(-9, 0, pr(t, kick0 + 0.1, hit, ei)) : 0} />}
        {yay && <Girl t={t} id="goaljoy" x={600} y={1035} gh={640} mood="laugh" up={Math.abs(Math.sin((t - sc - 0.42) * 4.2)) * 170} a={sn(t, 1.4) * 6} />}
        <Football x={t < hit ? toe[0] + 10 : bx} y={t < hit ? toe[1] : by} r={40} a={t * 700} sh={985} />
        <Dust t={t} a={hit} x={toe[0]} y={toe[1] + 20} r={110} n={9} />
      </Layer>
      <Confetti t={t} a={sc + 0.42} x={960} y={360} n={80} v={1900} life={2.4} />
      <Pop t={t} a={sc + 0.36} x={1080} y={185} s={180} c={PINK} edge="#ffffff" r={-3}>
        GOAL!
      </Pop>
    </g>
  );
};

/* 10  Three to two ... The rule book lies on the bench, beside the banana ... That is how you know it is working. */
type FactProps = {t: number; a: number; y: number; icon: any; term: string; say: string};
const Row2: React.FC<{t: number; a: number; y: number; icon: any; children: (dx: number) => any}> = ({t, a, y, icon, children}) => {
  const p = popIn(t, a, 0.42);
  return p <= 0 ? null : (
    <g transform={`translate(0 ${y})`} opacity={cl(p * 2)}>
      <g transform={`translate(-242 0) scale(${p}) rotate(${sn(t, 2.6, y / 300) * 3})`}>{icon}</g>
      {children(-176 + (1 - p) * 40)}
    </g>
  );
};
const Fact: React.FC<FactProps> = ({t, a, y, icon, term, say}) => (
  <Row2 t={t} a={a} y={y} icon={icon}>
    {(x) => (
      <g>
        <Txt x={x} y={-6} s={44} c={GRAPE} anchor="start">{term}</Txt>
        <Txt x={x} y={42} s={38} c="#3a3050" anchor="start">{say}</Txt>
      </g>
    )}
  </Row2>
);
const Job: React.FC<FactProps> = ({t, a, y, icon, term, say}) => (
  <Row2 t={t} a={a} y={y} icon={icon}>
    {(x) => (
      <text x={x} y={13} fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={GRAPE}>
        {term} <tspan fill="#3a3050" fontSize={31}>{say}</tspan>
      </text>
    )}
  </Row2>
);
const S10: React.FC<T> = ({t}) => {
  const three = wd(10, 'Three'),
    two = wd(10, 'two'),
    agree = wd(10, 'agree'),
    ben = wd(10, 'The', 2) - 0.22;
  if (t < ben) {
    const sh = popIn(t, wd(10, 'Even') - 0.05);
    const v = fly(t, [[L(10) - 0.4, 960, 420, 1.24], [two, 960, 430, 1.2], [wd(10, 'losers'), 960, 600, 1.05], [ben, 960, 610, 1.1]]);
    const pair = ([[5, 10, 620, 915, 1.35], [4, 11, 1310, 915, 1.5], [0, 6, 300, 1010, 1.65], [3, 7, 1620, 1010, 1.55]] as [number, number, number, number, number][]);
    return (
      <g>
        <Paint />
        <Pitch t={t} v={v} />
        <Layer v={v} d={0.8}>
          <Rays x={960} y={330} c="#fff3a0" o={0.4} a={t * 9} r={1400} />
        </Layer>
        <Layer v={v}>
          <Board t={t} x={960} y={330} s={1.0} ground={890} l={[<Digits n={2} />, <Digits n={3} />, pr(t, three - 0.14, three + 0.12, lin)]} r={[<Digits n={2} />, <Digits n={2} />, pr(t, two - 0.14, two + 0.12, lin)]} />
          <Girl t={t} id="goaljoy" x={960} y={985} gh={500} mood="laugh" up={Math.abs(sn(t, 1.05)) * 90} a={sn(t, 2.1) * 5} />
          {pair.map(([a, b, x, y, s], i) => {
            const near = mix(1.22, 1, pr(t, L(10) + 0.2, wd(10, 'losers') - 0.1)),
              d = 64 * s * near;
            return (
              <g key={a}>
                <Player t={t} who={a} x={x - d} y={y} s={s} act={sh > 0 ? 'shake' : 'cheer'} feel="joy" dir={0.7} up={sh > 0 ? hop(t, agree, 0.3) * 20 : Math.abs(sn(t, 0.8, i * 0.2)) * 40} ly={hop(t, agree, 0.4) * 0.9} />
                <Player t={t} who={b} x={x + d} y={y} s={s} act={sh > 0 ? 'shake' : 'clap'} flip feel="joy" dir={0.7} up={sh > 0 ? hop(t, agree + 0.06, 0.3) * 20 : 0} ly={hop(t, agree, 0.4) * 0.9} />
                <Heart x={x} y={y - 210 * s - pr(t, agree, agree + 0.9, eo) * 60} s={1.5 * popIn(t, agree + i * 0.05)} />
              </g>
            );
          })}
        </Layer>
        <Confetti t={t} a={three} x={960} y={260} n={46} v={1500} life={2.4} />
        <Petals t={t} n={10} seed={16} />
      </g>
    );
  }
  // the bench again, in the late sun, to the end
  const bk = wd(10, 'book'),
    ban = wd(10, 'banana'),
    nob = wd(10, 'Nobody'),
    shout = wd(10, 'shout'),
    know = wd(10, 'how') - 0.1,
    work = wd(10, 'working'),
    end = LE(10) + 0.75,
    r = pr(t, end, end + 0.95, eio),
    turn = pr(t, work - 0.12, work + 0.5, eio),
    wave = t > ban - 0.1 && t < ban + 1.2 ? 1 : t > end + 4.2 ? 1 : 0,
    row = (i: number) => end + 0.62 + i * 0.4;
  const v = fly(t, [[ben, 960, 580, 1.02], [bk, 940, 690, 1.2], [wd(10, 'bench'), 950, 760, 1.5], [ban, 1090, 760, 1.55], [nob - 0.1, 1110, 760, 1.5], [nob + 0.5, 1560, 760, 1.5], [know - 0.1, 1570, 760, 1.56], [work - 0.3, 960, 760, 1.5], [end - 0.1, 950, 750, 1.58], [end + 0.9, 960, 560, 1.03], [120.5, 960, 556, 1.02]]);
  return (
    <g>
      <Paint />
      <Place id="bench" v={v} d={1}>
        <Glow x={1500} y={60} r={1300} c="#ffe2a0" o={0.6} />
        <Petals t={t * (t > work - 0.5 ? 1.5 : 1)} n={18} seed={2} c={['#ffc0d6', '#ffffff', '#ff9fc0']} />
        <Girl t={t} id="sulk" x={190} y={SEAT + 12} gh={500} mood="happy" lx={0.7} ly={0.2} shade={0.18} a={sn(t, 3) * 0.8} />
        <Player t={t} who={9} x={440} y={SEAT} s={1.5} act="seat" feel="joy" dir={0.6} ly={0.4} shade={0.14} a={sn(t, 2.4) * 2} />
        <Player t={t} who={4} x={630} y={SEAT} s={1.62} act="seat" feel="joy" dir={0.6} ly={0.4} shade={0.14} a={sn(t, 2.4, 0.3) * 2} />
        <Player t={t} who={6} x={1385} y={SEAT} s={1.5} act="seat" feel="joy" dir={t > nob && t < work ? 0.8 : -0.6} ly={0.3} shade={0.14} a={sn(t, 2.6, 0.6) * 2} />
        {/* the loudest voice, small again, tells a bird something */}
        <Bird t={t} x={1545} y={SEAT} s={1.35} c="url(#gYellow)" nod={t > nob ? Math.abs(sn(t, 0.9)) : 0} />
        <Loud t={t} x={1735} y={SEAT + 2} s={0.92} flip seat mood={t > nob - 0.2 && t < work ? 'soft' : 'happy'} shade={0.12} />
        {t > shout - 0.75 && t < work && [0, 1].map((i) => {
          const z = ((t - shout) * 0.6 + i / 2 + 1) % 1;
          return <Heart key={i} x={1640 - z * 60} y={760 - z * 130} s={(0.6 + z * 0.5) * Math.sin(z * Math.PI)} />;
        })}
        <Open
          x={mix(900, 960, r)} y={mix(842, 328, r)} w={mix(150, 640, r)} h={mix(190, 500, r)} ky={mix(0.42, 1, r)} a={mix(sn(t, 4) * 0.5, 0, r)} edge={mix(5, 11, r)} turn={turn < 1 && t < end ? turn : 0}
          l={r < 0.5 ? [0, 1, 2, 3].map((i) => <Ink key={i} x={-58} y={-60 + i * 38} w={116} p={1} s={1} seed={i} />) : (
            <g>
              <Fact t={t} a={row(0)} y={-158} term="Constitution" say="a country's rule book" icon={<Book t={t} x={0} y={50} s={0.36} mood="happy" />} />
              <Job t={t} a={row(1)} y={-24} term="Legislature" say="makes laws" icon={<Pencil t={t} x={-14} y={42} s={0.29} a={18} joy />} />
              <Job t={t} a={row(2)} y={78} term="Executive" say="carries them out" icon={<ToolBox t={t} x={0} y={36} s={0.35} joy />} />
              <Job t={t} a={row(3)} y={180} term="Judiciary" say="decides" icon={<Scale t={t} x={0} y={42} s={0.27} joy tilt={sn(t, 2) * 5} />} />
            </g>
          )}
          r={r < 0.5 ? (turn > 0.5 || t > end ? <g transform="scale(1 1.8)"><circle r={34} fill="url(#gYellow)" stroke={OUT} strokeWidth={4} /><Txt x={0} y={17} s={48} c={GRAPE2}>1</Txt></g> : [0, 1, 2, 3].map((i) => <Ink key={i} x={-58} y={-60 + i * 38} w={116} p={1} s={1} seed={i + 5} />)) : (
            <g>
              <Fact t={t} a={row(4)} y={-158} term="Fundamental rights" say="for all" icon={<Light t={t} x={0} y={0} r={38} c={RIGHT} />} />
              <Fact t={t} a={row(5)} y={6} term="Fundamental duties" say="from all" icon={<Light t={t} x={0} y={0} r={38} c={DUTY} />} />
              <Fact t={t} a={row(6)} y={170} term="Amendment" say="a change, debated first" icon={<Strip t={t} x={0} y={0} s={0.145} a={-8} />} />
            </g>
          )}
        />
        {t > work && t < end + 0.3 && (
          <g transform="translate(890 628)" opacity={1 - r}>
            <Pop t={t} a={work + 0.3} x={0} y={0} s={46} {...BIG}>
              same rules for all
            </Pop>
          </g>
        )}
        {/* the ball rolls by, and nobody shouts for it */}
        {t < end + 1.2 && (() => {
          const q = pr(t, bk + 0.3, shout - 0.2, eo),
            x = mix(-120, 1500, q);
          return <Football x={x} y={1022} r={36} a={x * 1.6} sh={1056} />;
        })()}
        <Butterfly t={t} x={mix(560, 1190, pr(t, bk, ban + 0.3))} y={mix(560, 640, pr(t, bk, ban + 0.3))} s={1.2} c="#ff9fc0" seed={3} />
        <Butterfly t={t} x={mix(1900, 1480, pr(t, nob, shout))} y={600} s={1.1} c="#8fd0ff" seed={8} />
        <Banana t={t} x={1175} y={SEAT} s={1.2} act="seat" feel="joy" arms={wave} a={wave * sn(t, 0.7) * 7} shade={0.14} />
      </Place>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [SUN, 960, 700]},
  {C: S2, from: [PINK, 700, 700]},
  {C: S3, from: [SUN, 700, 820]},
  {C: S4, from: [CREAM, 960, 700]},
  {C: S5, from: [CREAM, 960, 600]},
  {C: S6, from: ['#ffd3e2', 960, 560]},
  {C: S7, from: [PINK, 700, 700]},
  {C: S8, from: [SUN, 960, 620]},
  {C: S9, from: [CREAM, 1066, 760]},
  {C: S10, k: 'dis'},
];
