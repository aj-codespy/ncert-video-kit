// "How Did She Know Your Number?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Point, fontFamily, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Spark, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, sweat, wd, type Scene, type View} from '@kit';
import {Actor, Beam, Big, BoyHand, Box, ChairBack, Bubble, Burst, Clover, Crown, Dust, Glove, Gold, Ink, Marble, NAVY, Napkin, Paint, PartyHat, Pencil, Poster, ROSE, RUBY, Samosa, Sketch, sketchTip, Stick, Tile, at, popIn} from './cast';

type T = {t: number};
const lin = (x: number) => x;
/** a soft white flash on a cut, so a change of shot lands like a camera click */
const Flash: React.FC<{t: number; a: number; o?: number}> = ({t, a, o = 0.55}) => (t < a || t > a + 0.3 ? null : <rect width={1920} height={1080} fill="#fffaf0" opacity={o * (1 - (t - a) / 0.3)} />);
/** shot i of a list of start times */
const shot = (t: number, starts: number[]) => {
  let k = 0;
  starts.forEach((s, i) => {
    if (t >= s) k = i;
  });
  return k;
};
/** sun shafts through tall windows */
const Shafts: React.FC<{t: number; x: number; o?: number; a?: number}> = ({t, x, o = 0.16, a = 24}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {[0, 1, 2].map((i) => (
      <polygon key={i} transform={`rotate(${a} ${x} 0)`} points={`${x + i * 170 + sn(t, 6, i * 0.3) * 30},-60 ${x + i * 170 + 90},-60 ${x + i * 170 + 210},1200 ${x + i * 170 - 60},1200`} fill="#fff3c8" opacity={o * (0.8 + 0.2 * sn(t, 3.3, i * 0.4))} />
    ))}
  </g>
);
/** balloons tied to chairs: they bob and drift */
const Balloon: React.FC<{t: number; x: number; y: number; c: string; s?: number; seed?: number}> = ({t, x, y, c, s = 1, seed = 0}) => {
  const bx = x + sn(t, 3.4, seed) * 10 * s,
    by = y - 170 * s + sn(t, 2.7, seed + 0.3) * 6 * s;
  return (
    <g strokeLinejoin="round">
      <path d={`M${x} ${y}Q${x + 14 * s} ${(y + by) / 2} ${bx} ${by + 46 * s}`} stroke="#8a7a60" strokeWidth={2 * s} fill="none" />
      <ellipse cx={bx} cy={by} rx={34 * s} ry={42 * s} fill={c} stroke={NAVY} strokeWidth={3 * s} />
      <ellipse cx={bx - 11 * s} cy={by - 15 * s} rx={8 * s} ry={12 * s} fill="#fff" opacity=".6" />
      <path d={`M${bx - 5 * s} ${by + 44 * s}h${10 * s}l${-5 * s} ${-6 * s}z`} fill={c} stroke={NAVY} strokeWidth={2 * s} />
    </g>
  );
};
const SPOT = '#fff4c8';
/** lifts a dark painting (the red stage) towards a sunny film: a warm light laid over it */
const Stage: React.FC<{v: View}> = ({v}) => (
  <g filter="url(#fLift)">
    <Place id="stage" v={v} d={0.9} />
  </g>
);

/* 0  Nobody has ever caught the Great Bhaskar ... a girl of thirteen has brought a pencil. */
const S0: React.FC<T> = ({t}) => {
  const four = wd(0, 'four'),
    today = wd(0, 'parties') + 0.45,
    front = wd(0, 'girl') - 0.35,
    pen = wd(0, 'pencil'),
    k = shot(t, [0, today, front]);
  if (k === 0) {
    // open on the poster, filling the screen: the moustache springs to life, NEVER CAUGHT slams on, then pull back into the lobby
    const caught = wd(0, 'caught'),
      stampP = pr(t, caught - 0.25, caught + 0.05, ei);
    const v = knock(fly(t, [[0, 1130, 545, 2.05], [caught + 0.4, 1120, 555, 1.9], [four, 1000, 575, 1.4], [today, 1160, 560, 1.42]]), t, caught + 0.05, 18);
    const spring = pr(t, 0.05, 0.6, back);
    return (
      <g>
        <Paint />
        <Place id="lobby" v={v} d={0.5} />
        <Shafts t={t} x={60} o={0.18} a={-18} />
        <Layer v={v} d={0.75}>
          <Dust t={t} n={22} x={0} y={200} w={1900} h={800} r={8} />
        </Layer>
        <Layer v={v}>
          <Burst t={t} x={1130} y={560} p={pr(t, 0, 0.5) * (1 - pr(t, four - 0.6, four))} r={900} n={20} />
          <g transform={`translate(1130 1000) scale(${mix(0.82, 1, spring)}) translate(-1130 -1000)`}>
            <Poster t={t} x={1130} y={1000} s={0.8} n={t < four + 0.2 ? 399 : 400} flip={pr(t, four, four + 0.4, lin)} twirl={1 - pr(t, 0.3, 2.6)} stamp={stampP} />
          </g>
          {t < 2.2 && <Sparks t={t} n={12} x={900} y={330} w={460} h={420} r={26} />}
          {t > caught && t < caught + 1 && <Sparks t={t} n={8} x={930} y={680} w={400} h={140} r={24} c="#fff" />}
          {t > four + 0.2 && t < four + 1.4 && <Spark x={1294} y={590} r={60 * Math.sin(pr(t, four + 0.2, four + 1.4, lin) * Math.PI)} c="#fff" />}
        </Layer>
        <Motes t={t} n={30} c="#fff0c0" r={3.5} o={0.6} />
      </g>
    );
  }
  if (k === 1) {
    const v = fly(t, [[today, 965, 520, 1.42], [wd(0, 'front'), 930, 600, 1.2], [front, 640, 760, 1.42]]);
    return (
      <g>
        <Paint />
        <Place id="ballroom" v={v} d={0.8} />
        <Layer v={v} d={0.8}>
          <Beam x1={965} y1={-60} x2={965} y2={640} w={110} o={0.9} />
          <Actor t={t} id="bhaskar_grand" x={965} y={642} gh={190} mood="happy2" />
          {[[230, 720, ROSE], [330, 700, GOLD], [1590, 715, RUBY], [1700, 705, '#5c8cff'], [900, 700, RUBY], [1030, 702, ROSE]].map(([x, y, c], i) => (
            <Balloon key={i} t={t} x={x as number} y={y as number} c={c as string} s={0.8} seed={i * 0.37} />
          ))}
        </Layer>
        <Shafts t={t} x={-40} o={0.14} a={-14} />
        <Motes t={t} n={34} c="#fff0c0" r={3.5} o={0.6} />
        <Flash t={t} a={today} />
      </g>
    );
  }
  const v = fly(t, [[front, 760, 600, 1.12], [pen - 0.3, 600, 540, 1.34], [pen + 0.4, 520, 490, 1.5], [LE(0) + 1, 510, 470, 1.52]]);
  const MX = 330,
    MY = 1030,
    GH = 1300,
    [px, py] = at('mira_sit', MX, MY, GH, 543, 627);
  return (
    <g>
      <Paint />
      <Place id="seats" v={v} d={0.7} />
      <Shafts t={t} x={1000} o={0.16} a={20} />
      <Layer v={v}>
        <Actor t={t} id="mira_sit" x={MX} y={MY} gh={GH} mood={t > pen ? 'sly' : 'calm'} lx={0.5} ly={t > pen ? 0.5 : 0.2} />
        {t > pen && <Glow x={px} y={py} r={90 * popIn(t, pen)} c="#fff6c0" o={0.9} />}
        {t > pen && t < pen + 1.4 && <Spark x={px} y={py} r={70 * Math.sin(pr(t, pen, pen + 1.4, lin) * Math.PI)} c="#fff" />}
      </Layer>
      <Motes t={t} n={30} c="#fff0c0" r={3.5} o={0.6} />
      <Flash t={t} a={front} />
    </g>
  );
};

/* the sparkles over Bhaskar's hand in scene 1: an unknown number, doubled, plus ten, halved, taken away */
const Orb: React.FC<{t: number; x: number; y: number; r?: number; o?: number}> = ({t, x, y, r = 40, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <Glow x={x} y={y} r={r * 2.6} c="#ffe48a" o={0.8} />
      <circle cx={x} cy={y + sn(t, 1.3, x * 0.01) * 4} r={r} fill="#fff6d0" stroke="#c98a10" strokeWidth={5} />
      <Txt x={x} y={y + r * 0.42 + sn(t, 1.3, x * 0.01) * 4} s={r * 1.2} c="#c98a10">
        ?
      </Txt>
    </g>
  );

/* 1  Ready? Think of a number ... Your number, says the Great Bhaskar, is five. */
const S1: React.FC<T> = ({t}) => {
  const think = wd(1, 'Think'),
    you = wd(1, 'You') - 0.15,
    dbl = wd(1, 'Double') - 0.15,
    add = wd(1, 'Add'),
    halve = wd(1, 'Halve'),
    away = wd(1, 'away'),
    your = wd(1, 'Your') - 0.15,
    five = wd(1, 'five'),
    k = shot(t, [0, you, dbl, your]);
  const BX = 860,
    BY = 1010,
    GH = 860;
  if (k === 0) {
    const v = fly(t, [[L(1) - 0.5, 960, 560, 1.04], [think, 920, 520, 1.12], [you, 860, 420, 1.42]]);
    const mind = t > think;
    return (
      <g>
        <Paint />
        <Stage v={v} />
        <Layer v={v} d={0.9}>
          <Beam x1={BX} y1={-80} x2={BX} y2={BY} w={300} o={0.85} />
          {mind ? <Actor t={t} id="bhaskar_mind" x={BX} y={BY} gh={GH} shut={1} /> : <Actor t={t} id="bhaskar_grand" x={BX} y={BY} gh={GH} mood="happy2" lx={0} />}
          <Orb t={t} x={BX + 60} y={150} r={46} o={popIn(t, wd(1, 'number'))} />
          <Dust t={t} n={20} x={BX - 300} y={0} w={600} h={1000} r={9} />
        </Layer>
        <Pop t={t} a={L(1)} b={think} x={1420} y={260} s={110} c={GOLD} r={-4}>
          READY?
        </Pop>
      </g>
    );
  }
  if (k === 1) {
    // You too, at home: the camera rushes into his open hand, which reaches out of the screen
    const [hx, hy] = at('bhaskar_mind', BX, BY, GH, 690, 610);
    const v = fly(t, [[you, hx - 120, hy - 40, 1.2], [you + 0.6, hx - 40, hy - 20, 1.55], [dbl, hx - 20, hy - 10, 1.6]]);
    return (
      <g>
        <Paint />
        <Stage v={v} />
        <Layer v={v} d={0.9}>
          <Beam x1={BX} y1={-80} x2={BX} y2={BY} w={300} o={0.85} />
          <Actor t={t} id="bhaskar_mind" x={BX} y={BY} gh={GH} shut={0} lx={0.9} mood="sly" />
          {[0, 1, 2].map((i) => {
            const q = (t - you) * 1.4 - i * 0.33;
            return q > 0 && q < 1 ? <circle key={i} cx={hx + 60} cy={hy} r={40 + q * 260} fill="none" stroke="#fff2b0" strokeWidth={12 * (1 - q)} opacity={1 - q} /> : null;
          })}
        </Layer>
        <Pop t={t} a={you + 0.2} x={1280} y={250} s={100} c={ROSE} r={3}>
          YOU TOO!
        </Pop>
        <Flash t={t} a={you} />
      </g>
    );
  }
  if (k === 2) {
    // the steps, as sparkles over his hand
    const v = fly(t, [[dbl, 900, 470, 1.3], [halve, 960, 450, 1.36], [your, 1000, 440, 1.32]]);
    const ox = 1290,
      oy = 260,
      split = pr(t, wd(1, 'Double'), wd(1, 'Double') + 0.5, back),
      tens = (i: number) => popIn(t, add + 0.25 + i * 0.07),
      half = pr(t, halve + 0.1, halve + 0.7, eio),
      gone = pr(t, away, away + 0.5, ei);
    return (
      <g>
        <Paint />
        <Stage v={v} />
        <Layer v={v} d={0.9}>
          <Beam x1={BX} y1={-80} x2={BX} y2={BY} w={300} o={0.85} />
          <Actor t={t} id="bhaskar_mind" x={BX} y={BY} gh={GH} shut={1} />
          {/* two unknowns, then half of everything floats away */}
          <Orb t={t} x={ox - 120 * split} y={oy} r={44} o={1 - gone} />
          <Orb t={t} x={ox + 120 * split} y={oy - half * 260} r={44} o={split * (1 - half)} />
          {gone > 0 && gone < 1 && <Poof t={t} a={away} x={ox - 120} y={oy} r={110} c="#fff2b0" />}
          {[...Array(10)].map((_, i) => {
            const row = i % 2,
              col = Math.floor(i / 2),
              x = ox - 220 + col * 110,
              y = oy + 130 + row * 100 - (row ? half * 300 : 0),
              s = tens(i);
            return s > 0 ? <Spark key={i} x={x} y={y + sn(t, 1.7, i * 0.2) * 6} r={34 * s * (row ? 1 - half : 1) * (1 + 0.15 * sn(t, 0.9, i * 0.3))} c={GOLD} /> : null;
          })}
        </Layer>
        <Flash t={t} a={dbl} o={0.3} />
      </g>
    );
  }
  const v = knock(fly(t, [[your, 900, 520, 1.15], [five, 940, 470, 1.08], [LE(1) + 0.8, 960, 480, 1.04]]), t, five, 14);
  const p = pr(t, five, five + 0.5, back);
  return (
    <g>
      <Paint />
      <Stage v={v} />
      <Layer v={v} d={0.9}>
        <Beam x1={BX} y1={-80} x2={BX} y2={BY} w={320} o={0.9} />
        <Burst t={t} x={BX + 560} y={430} p={pr(t, five, five + 0.6)} r={600} />
        <Actor t={t} id="bhaskar_grand" x={BX} y={BY} gh={GH} mood={t > five ? 'laugh' : 'sly'} />
        <Big x={BX + 560} y={430 - (1 - p) * 120} s={260} c={GOLD} edge={NAVY} k={p}>
          5
        </Big>
      </Layer>
      <Confetti t={t} a={five + 0.1} x={BX + 560} y={430} n={70} v={1300} life={3} />
      <Flash t={t} a={your} o={0.3} />
    </g>
  );
};

/* 2  The ballroom gasps. Five for the uncle at table four ... Mira writes one word. Everybody. */
const S2: React.FC<T> = ({t}) => {
  const gasp = wd(2, 'gasps'),
    uncle = wd(2, 'uncle'),
    boy = wd(2, 'birthday'),
    gran = wd(2, 'grandmother'),
    seven = wd(2, 'seven'),
    pride = wd(2, 'pride'),
    mira = wd(2, 'Mira') - 0.2,
    every = wd(2, 'Everybody'),
    k = shot(t, [0, mira]);
  if (k === 0) {
    const v = fly(t, [[L(2) - 0.5, 600, 640, 1.3], [uncle, 420, 620, 1.48], [boy, 960, 610, 1.48], [gran, 1450, 620, 1.48], [pride + 0.3, 1500, 610, 1.46], [mira, 960, 560, 1.08]]);
    const B = (x: number, y: number, a: number, seed: number, kids: any, tx: number, ty: number, r = 80) => <Bubble t={t} x={x} y={y} r={r} p={popIn(t, a, 0.4)} tx={tx} ty={ty} seed={seed}>{kids}</Bubble>;
    const five = (s = 90) => (
      <Txt x={0} y={s * 0.36} s={s} c={NAVY}>
        5
      </Txt>
    );
    const g700 = pr(t, pride - 0.2, pride + 0.3);
    return (
      <g>
        <Paint />
        <Place id="ballroom" v={v} d={1} />
        <Layer v={v}>
          {/* gasps: every chandelier jingles */}
          {[[640, 180], [250, 140], [1040, 140], [375, 230], [910, 230]].map(([x, y], i) => (
            <Sparks key={i} t={t + i} n={t > gasp && t < gasp + 2 ? 6 : 2} x={x - 60} y={y - 50} w={120} h={110} seed={i * 4} r={14} />
          ))}
          {[[285, 700], [960, 690], [1635, 700], [495, 650], [1300, 650], [640, 640]].map(([x, y], i) =>
            t > gasp && t < uncle ? (
              <Bubble key={i} t={t} x={x} y={y - 140} r={44} p={popIn(t, gasp + i * 0.08)} tx={x} ty={y - 40} seed={i}>
                <Txt x={0} y={22} s={64} c={RUBY}>
                  !
                </Txt>
              </Bubble>
            ) : null,
          )}
          {/* table four: a gold table card */}
          <g transform="translate(330 712)">
            <path d="M-34 0L-26 -64H26L34 0Z" fill="#fff8e8" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
            <Txt x={0} y={-14} s={44} c={RUBY}>
              4
            </Txt>
          </g>
          {B(300, 470, uncle, 0.2, five(), 290, 640)}
          {/* the birthday boy's chair: hat and balloons */}
          <PartyHat x={1095} y={712} s={0.8} a={sn(t, 2, 0.2) * 6} />
          <Balloon t={t} x={1085} y={700} c={RUBY} s={0.9} seed={1} />
          <Balloon t={t} x={1100} y={705} c={GOLD} s={0.75} seed={2} />
          {B(960, 450, boy, 0.6, five(), 1000, 620)}
          {/* grandmother: a walking stick, and seven hundred out of pride */}
          <Stick x={1715} y={880} s={1} />
          {B(1640, 440, gran - 0.1, 1.1, (
            <g>
              {t < pride + 0.3 && (
                <Txt x={0} y={30} s={70} c={NAVY} o={1 - g700}>
                  700
                </Txt>
              )}
              {g700 > 0 && t < pride + 0.3 && <path d="M-80 30L80 -20" stroke={RUBY} strokeWidth={10} strokeLinecap="round" opacity={1 - pr(t, pride + 0.3, pride + 0.5)} strokeDasharray={`${180 * g700} 200`} />}
              {t > pride + 0.3 && five()}
              <Crown x={50} y={-62} s={1} a={14 + sn(t, 1.5) * 4} />
            </g>
          ), 1680, 640, 92)}
          {/* even the chandelier thinks five */}
          {B(820, 70, pride + 0.4, 2, five(70), 700, 120, 60)}
        </Layer>
        <Shafts t={t} x={-40} o={0.12} a={-14} />
        <Motes t={t} n={30} c="#fff0c0" r={3.5} o={0.5} />
      </g>
    );
  }
  // the page, from above: one word, then a line under it
  const w0 = wd(2, 'writes'),
    p = pr(t, w0, every + 0.2, lin),
    ul = pr(t, every + 0.25, every + 0.7, eo),
    TX = 250,
    TY = 560,
    TW = 560;
  const tipX = ul > 0 ? TX + ul * TW : TX + p * TW,
    tipY = ul > 0 ? TY + 40 : TY - 20 + sn(t, 0.18) * 26;
  const v = fly(t, [[mira, 700, 560, 1.15], [every, 640, 560, 1.35], [LE(2) + 0.7, 620, 560, 1.4]]);
  return (
    <g>
      <Paint />
      <Place id="page" v={v} d={1} />
      <Layer v={v}>
        <Ink x={TX} y={TY} s={104} p={p} w={TW} id="every">
          Everybody
        </Ink>
        {ul > 0 && <path d={`M${TX - 10} ${TY + 40}Q${TX + TW / 2} ${TY + 60} ${TX + (TW + 20) * ul} ${TY + 34}`} stroke={RUBY} strokeWidth={10} fill="none" strokeLinecap="round" />}
        <Pencil x={tipX} y={tipY} a={-62} s={1.1} />
      </Layer>
      <Flash t={t} a={mira} />
    </g>
  );
};

/* 3  So he read no minds at all ... But how do you follow a number nobody will tell you? */
const NUMS = ['23', '700', '8', '41', '2'];
const S3: React.FC<T> = ({t}) => {
  const every = wd(3, 'every'),
    fiv = wd(3, 'five'),
    trick = wd(3, 'trick') - 0.3,
    rid = wd(3, 'rid'),
    but = wd(3, 'But') - 0.2,
    nobody = wd(3, 'nobody'),
    k = shot(t, [0, trick, but]);
  const MX = 420,
    MY = 1040,
    GH = 1380;
  if (k === 0) {
    const v = fly(t, [[L(3) - 0.5, 640, 520, 1.36], [fiv, 820, 470, 1.3], [trick, 880, 440, 1.36]]);
    const merge = pr(t, fiv + 0.5, fiv + 1.4, eio);
    return (
      <g>
        <Paint />
        <Place id="seats" v={v} d={0.6} />
        <Shafts t={t} x={1000} o={0.16} a={20} />
        <Layer v={v}>
          <Actor t={t} id="mira_sit" x={MX} y={MY} gh={GH} mood="sly" lx={0.7} ly={-0.6} />
          {NUMS.map((n, i) => {
            const bx = mix(820 + i * 190, 1150, merge),
              by = mix(260 + (i % 2) * 170, 320, merge),
              flipQ = pr(t, fiv - 0.15 + i * 0.06, fiv + 0.15 + i * 0.06),
              sx = Math.abs(Math.cos(flipQ * Math.PI));
            return (
              <Bubble key={i} t={t} x={bx} y={by} r={mix(74, 150, merge)} p={popIn(t, every + i * 0.1) * (i && merge >= 1 ? 0 : 1)} seed={i * 0.7}>
                <g transform={`scale(${sx} 1)`}>
                  <Txt x={0} y={28} s={i === 1 ? 54 : 84} c={flipQ > 0.5 ? NAVY : '#5a6aa8'}>
                    {flipQ > 0.5 ? '5' : n}
                  </Txt>
                </g>
              </Bubble>
            );
          })}
          {merge >= 1 && <Burst t={t} x={1150} y={320} p={pr(t, fiv + 1.4, fiv + 1.9)} r={300} />}
        </Layer>
        <Motes t={t} n={24} c="#fff0c0" r={3.5} o={0.5} />
      </g>
    );
  }
  if (k === 1) {
    // not finding your number: getting rid of it. A whirlpool in the big bubble, high in the ballroom
    const v = fly(t, [[trick, 960, 320, 1.3], [rid, 960, 330, 1.42], [but, 960, 340, 1.46]]);
    const find = wd(3, 'finding'),
      sw = pr(t, rid - 0.3, rid + 1.4, lin);
    return (
      <g>
        <Paint />
        <Place id="ballroom" v={v} d={0.5} />
        <Layer v={v}>
          <Bubble t={t} x={960} y={360} r={300} p={1} seed={2}>
            {/* the drain */}
            {sw > 0 &&
              [...Array(7)].map((_, i) => (
                <path key={i} d={`M0 0m${-30 - i * 28} 0a${30 + i * 28} ${(30 + i * 28) * 0.62} 0 1 1 ${2 * (30 + i * 28)} 0`} fill="none" stroke="#7c98ff" strokeWidth={5} opacity={0.5 * sw} transform={`rotate(${t * 220 + i * 40})`} strokeLinecap="round" />
              ))}
            {['23', '700', '8', '41', '1,000', '6'].map((n, i) => {
              const g = (i / 6) * Math.PI * 2 + t * 3,
                q = pr(t, rid - 0.2 + i * 0.12, rid + 0.9 + i * 0.12, ei),
                r = mix(200, 0, q);
              return q >= 1 ? null : (
                <g key={i} transform={`translate(${Math.cos(g) * r} ${Math.sin(g) * r * 0.62}) scale(${1 - q}) rotate(${q * 360})`}>
                  <Txt x={0} y={24} s={70} c="#3a4a90">
                    {n}
                  </Txt>
                </g>
              );
            })}
            <g transform={`scale(${pr(t, rid + 1.4, rid + 1.8, back)})`}>
              <Txt x={0} y={56} s={170} c={NAVY}>
                5
              </Txt>
            </g>
          </Bubble>
          {/* a magnifying glass looks for your number, and finds nothing */}
          {t < rid && (
            <g transform={`translate(${mix(700, 1240, pr(t, find - 0.4, find + 0.8))} ${330 + sn(t, 0.9) * 40}) rotate(-30)`} stroke={NAVY} strokeWidth={8}>
              <rect x={-14} y={70} width={28} height={140} rx={10} fill="url(#pGold)" />
              <circle r={80} fill="#dff3ff" fillOpacity={0.45} stroke="url(#pGold)" strokeWidth={22} />
              <circle r={80} fill="none" />
              <path d="M-40 -36Q-20 -56 6 -58" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />
            </g>
          )}
          <Cross t={t} a={find + 0.85} b={rid - 0.1} x={1250} y={190} s={70} />
        </Layer>
        <Motes t={t} n={26} c="#fff0c0" r={3.5} o={0.5} />
        <Flash t={t} a={trick} />
      </g>
    );
  }
  const v = fly(t, [[but, 520, 560, 1.2], [nobody, 500, 440, 1.42], [LE(3) + 0.7, 490, 420, 1.5]]);
  return (
    <g>
      <Paint />
      <Place id="seats" v={v} d={0.6} />
      <Layer v={v}>
        <Actor t={t} id="mira_sit" x={MX} y={MY} gh={GH} mood={t > nobody ? 'worry' : 'calm'} lx={t > nobody ? 0.2 : 0.7} ly={0.1} />
        {[[820, 330], [1010, 480], [1240, 660], [200, 330], [1040, 250]].map(([x, y], i) => {
          const shut = pr(t, nobody + i * 0.08, nobody + 0.25 + i * 0.08, ei);
          return (
            <Bubble key={i} t={t} x={x} y={y} r={70} p={popIn(t, but + i * 0.12)} seed={i}>
              <Txt x={0} y={30} s={84} c={NAVY} o={1 - shut}>
                ?
              </Txt>
              {/* a padlock drops onto it */}
              {shut > 0 && (
                <g transform={`translate(0 ${(1 - shut) * -120}) scale(.9)`} opacity={shut} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
                  <path d="M-26 -10V-34A26 26 0 0 1 26 -34V-10" fill="none" strokeWidth={12} stroke={NAVY} />
                  <path d="M-26 -10V-34A26 26 0 0 1 26 -34V-10" fill="none" strokeWidth={6} stroke="#e6e9f2" />
                  <rect x={-44} y={-12} width={88} height={70} rx={12} fill="url(#pGold)" />
                  <circle cx={0} cy={16} r={8} fill={NAVY} />
                  <rect x={-3} y={16} width={6} height={22} fill={NAVY} />
                </g>
              )}
            </Bubble>
          );
        })}
      </Layer>
      <Motes t={t} n={24} c="#fff0c0" r={3.5} o={0.5} />
      <Flash t={t} a={but} />
    </g>
  );
};

/* the velvet table top: everything stands on y = 940 */
const VY = 940;
const BH_ = 130;
const Velvet: React.FC<{t: number; v: View; children: any}> = ({t, v, children}) => (
  <g>
    <Place id="tabletop" v={v} d={1} />
    <Layer v={v} d={0.6}>
      <Motes t={t} n={26} c="#fff0c0" r={4} o={0.55} />
    </Layer>
    <Layer v={v}>
      <ellipse cx={960} cy={VY - 10} rx={900} ry={170} fill="url(#pPool)" opacity={0.55} style={{mixBlendMode: 'screen'}} />
    </Layer>
    <Layer v={v}>{children}</Layer>
    <Glow x={960} y={-140} r={900} c="#fff6d8" o={0.35} />
  </g>
);

/* 4  Put it in a box, and close the lid ... That box is every number in the room at once. */
const S4: React.FC<T> = ({t}) => {
  const box = wd(4, 'box'),
    close = wd(4, 'close'),
    know = wd(4, 'know'),
    mira = wd(4, 'Mira') - 0.2,
    that = wd(4, 'That') - 0.15,
    every = wd(4, 'every'),
    k = shot(t, [0, mira, that]);
  if (k === 0) {
    const drop = pr(t, box - 0.1, box + 0.35, ei),
      lid = t < close ? 1 : 1 - pr(t, close, close + 0.25, ei),
      orbY = t < close ? mix(420, 760, pr(t, box + 0.3, close, eio)) : 900;
    const v = knock(knock(fly(t, [[L(4) - 0.5, 960, 620, 1.2], [close, 960, 680, 1.36], [mira, 1000, 660, 1.48]]), t, box + 0.35, 12), t, close + 0.25, 8);
    return (
      <g>
        <Paint />
        <Velvet t={t} v={v}>
          {t < close + 0.2 && (
            <g>
              <Glow x={960} y={orbY} r={190} c="#ffe48a" o={0.9} />
              <circle cx={960} cy={orbY} r={66} fill="#fff6d0" stroke="#c98a10" strokeWidth={6} />
              <Txt x={960} y={orbY + 28} s={80} c="#c98a10">
                ?
              </Txt>
            </g>
          )}
          {t > box + 0.3 && <Poof t={t} a={box + 0.3} x={960} y={VY} r={220} c="#c9d6ff" />}
          <Box t={t} x={960} y={mix(-200, VY, drop)} s={1.7} lift={lid * 50} tilt={-lid * 38} mood={t > know ? 'sly' : t > close + 0.3 ? 'calm' : null} lx={t > know ? 0.8 * sn(t, 1.6) : 0} sq={t > box + 0.35 ? Math.max(0, 1 - (t - box - 0.35) * 4) * 0.8 : 0} />
        </Velvet>
      </g>
    );
  }
  if (k === 1) {
    const v = fly(t, [[mira, 1350, 560, 1.3], [that, 1330, 540, 1.42]]);
    const p = pr(t, wd(4, 'draws'), wd(4, 'draws') + 1.2, lin);
    return (
      <g>
        <Paint />
        <Place id="page" v={v} d={1} />
        <Layer v={v}>
          <Sketch x={1330} y={640} s={1.6} p={p} />
          <Pencil x={1330 + sketchTip(p)[0] * 1.6} y={640 + sketchTip(p)[1] * 1.6} a={-60} o={1 - pr(t, wd(4, 'That') - 0.6, wd(4, 'That') - 0.2)} />
        </Layer>
        <Flash t={t} a={mira} />
      </g>
    );
  }
  const v = fly(t, [[that, 980, 720, 1.4], [every, 960, 660, 1.15], [LE(4) + 0.7, 960, 620, 1.04]]);
  const ns = ['3', '700', '12', '59', '−4', '1,000', '8', '7½', '41', '0', '99', '23', '½', '5', '64', '−17', '2', '360'];
  const TOPY = VY - BH_ * 1.7;
  return (
    <g>
      <Paint />
      <Velvet t={t} v={v}>
        <Box t={t} x={960} y={VY} s={1.7} lift={t > every - 0.2 ? 30 : 0} tilt={t > every - 0.2 ? -28 - sn(t, 0.5) * 4 : 0} mood="happy2" glow={pr(t, every, every + 1.5) * 0.9} sq={t > every ? sn(t, 0.35) * 0.08 : 0} />
        {/* every number in the room flies in an arc and drops through the open lid; the box stays the same size */}
        {ns.map((n, i) => {
          const side = i % 2 ? 1 : -1,
            sx = 960 + side * (640 + rnd(i) * 220),
            sy = 360 + rnd(i * 3) * 380,
            a = every - 0.15 + i * 0.12,
            q = pr(t, a, a + 0.95, eio);
          if (q <= 0 || q >= 1) return null;
          const cx = mix(sx, 960, 0.55),
            cy = Math.min(sy, TOPY) - 160,
            x = (1 - q) * (1 - q) * sx + 2 * q * (1 - q) * cx + q * q * 960,
            y = (1 - q) * (1 - q) * sy + 2 * q * (1 - q) * cy + q * q * (TOPY + 10);
          return (
            <Big key={i} x={x} y={y} s={84} c={i % 3 ? GOLD : '#ffffff'} edge={NAVY} k={mix(1.4, 0.4, q)} a={(1 - q) * (i % 2 ? 20 : -20)} o={1 - cl((q - 0.82) * 6)}>
              {n}
            </Big>
          );
        })}
      </Velvet>
      <Flash t={t} a={that} />
    </g>
  );
};


/* 5  Double it. Two boxes. Add ten ... Lift it off. Five marbles. They were always going to be left. */
const S5: React.FC<T> = ({t}) => {
  const dbl = wd(5, 'Double'),
    add = wd(5, 'Add'),
    halve = wd(5, 'Halve'),
    now = wd(5, 'Now') - 0.15,
    thebox = wd(5, 'box', 2),
    lift = wd(5, 'Lift'),
    five2 = wd(5, 'Five'),
    always = wd(5, 'always') - 0.2,
    k = shot(t, [0, now, always]);
  const split = pr(t, dbl, dbl + 0.5, back),
    cut = pr(t, halve + 0.1, halve + 0.5, eio),
    away = pr(t, halve + 0.5, halve + 1.2, ei),
    up = pr(t, lift + 0.35, lift + 1.3, ei),
    grab = pr(t, lift - 0.3, lift + 0.3, eo);
  const label = t < dbl ? 'x' : t < add + 0.5 ? '2x' : t < halve + 0.8 ? '2x + 10' : t < lift + 0.8 ? 'x + 5' : '5',
    lt = t < dbl ? L(5) - 0.3 : t < add + 0.5 ? dbl : t < halve + 0.8 ? add + 0.5 : t < lift + 0.8 ? halve + 0.8 : lift + 0.8;
  // two groups side by side: a box and five marbles each. Halving sends the right-hand group away
  const AX = 290,
    GX = 770,
    BS = 1.2,
    MR = 36,
    mx = (g: number, i: number) => AX + 205 + g * GX + i * 88,
    rollIn = (j: number) => pr(t, add + 0.2 + j * 0.09, add + 0.75 + j * 0.09, lin),
    drop = (q: number) => (q < 0.55 ? (1 - (q / 0.55) ** 2) * 700 : Math.abs(Math.sin(((q - 0.55) / 0.45) * Math.PI)) * 60 * (1 - (q - 0.55) / 0.45)),
    boxX = (g: number) => mix(AX + 385, AX + g * GX, split);
  const scene = (v: View) => (
    <Velvet t={t} v={v}>
      {away < 1 && (
        <g transform={`translate(${away * 900} 0)`} opacity={1 - away * 0.6}>
          {split > 0 && <Box t={t} x={boxX(1)} y={VY} s={BS} mood="happy" lx={0.5} o={cl(split * 3)} />}
          {[0, 1, 2, 3, 4].map((i) => {
            const q = rollIn(5 + i);
            return q > 0 ? <Marble key={i} x={mx(1, i)} y={VY - MR - drop(q)} r={MR} c={i} spin={(1 - q) * 300} /> : null;
          })}
        </g>
      )}
      <Box t={t} x={boxX(0)} y={VY - up * 900} s={BS} mood={t > thebox ? 'shock' : 'happy'} lx={t > thebox ? 0.9 : 0.3} a={up * -10} shadow={up < 0.05} />
      {[0, 1, 2, 3, 4].map((i) => {
        const q = rollIn(i);
        return q > 0 ? <Marble key={i} x={mx(0, i)} y={VY - MR - drop(q)} r={MR} c={i} spin={(1 - q) * 300} gleam={t > five2 ? 0.6 + 0.3 * sn(t, 0.8, i * 0.2) : 0} /> : null;
      })}
      {/* the cut: a gold line between the halves */}
      {cut > 0 && away < 1 && <path d={`M${AX + GX - 145} ${VY + 60}V${VY + 60 - cut * 380}`} stroke={GOLD} strokeWidth={14} strokeLinecap="round" opacity={1 - away} />}
      {cut > 0 && away < 0.5 && <Spark x={AX + GX - 145} y={VY + 60 - cut * 380} r={46} c="#fff" />}
      {t > lift - 0.4 && <Glove x={boxX(0) + 10} y={mix(-300, VY - (BH_ * BS + 50), grab) - up * 900} s={1.05} />}
    </Velvet>
  );
  const tag = (
    <Pop t={t} a={lt} x={960} y={150} s={120} c={GOLD}>
      {label}
    </Pop>
  );
  if (k === 0) {
    const v = fly(t, [[L(5) - 0.5, 760, 780, 1.32], [add, 920, 790, 1.24], [halve, 920, 790, 1.22], [halve + 1.3, 600, 790, 1.34], [now, 580, 790, 1.36]]);
    return (
      <g>
        <Paint />
        {scene(v)}
        {tag}
      </g>
    );
  }
  if (k === 1) {
    const v = fly(t, [[now, 520, 840, 1.5], [lift, 540, 790, 1.42], [five2, 600, 780, 1.36], [always, 620, 780, 1.34]]);
    return (
      <g>
        <Paint />
        {scene(v)}
        {tag}
        <Flash t={t} a={now} o={0.35} />
      </g>
    );
  }
  // low and close: five marbles, alone, shining
  const v = fly(t, [[always, 660, 820, 1.55], [LE(5) + 0.7, 680, 800, 1.5]]);
  return (
    <g>
      <Paint />
      <Velvet t={t} v={v}>
        <Burst t={t} x={mx(0, 2)} y={VY - 40} p={pr(t, always, always + 0.8)} r={500} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Marble key={i} x={mx(0, i)} y={VY - MR} r={MR} c={i} gleam={0.7 + 0.3 * sn(t, 0.8, i * 0.2)} />
        ))}
        <Sparks t={t} n={8} x={mx(0, 0) - 40} y={VY - 130} w={440} h={130} r={20} />
      </Velvet>
      <Pop t={t} a={always} x={960} y={220} s={130} c={GOLD}>
        5
      </Pop>
      <Flash t={t} a={always} o={0.35} />
    </g>
  );
};

/* 6  Mathematicians draw the box as a letter. x. ... you have just simplified it. */
const S6: React.FC<T> = ({t}) => {
  const letter = wd(6, 'letter'),
    x1 = wd(6, 'x'),
    so = wd(6, 'So') - 0.15,
    two = wd(6, 'two'),
    ten = wd(6, 'ten'),
    halved = wd(6, 'halved'),
    plus2 = wd(6, 'plus', 2),
    five1 = wd(6, 'five'),
    take = wd(6, 'Take') - 0.15,
    xt = wd(6, 'x', 4),
    get = wd(6, 'get'),
    five2 = wd(6, 'five', 2),
    alg = wd(6, 'algebraic'),
    simp = wd(6, 'simplified'),
    isW = wd(6, 'is'),
    k = shot(t, [0, so, take]);
  const C = '#27305e';
  if (k === 0) {
    const v = fly(t, [[L(6) - 0.5, 1330, 560, 1.42], [letter, 1330, 540, 1.5], [so, 1320, 520, 1.45]]);
    const morph = pr(t, letter, x1 + 0.2, eio);
    return (
      <g>
        <Paint />
        <Place id="page" v={v} d={1} />
        <Layer v={v}>
          <g transform={`translate(1330 600) scale(${1 - morph}) translate(-1330 -600)`} opacity={1 - morph}>
            <Sketch x={1330} y={640} s={1.6} p={1} />
          </g>
          {morph > 0 && (
            <g transform={`translate(1330 560) scale(${pr(t, letter + 0.2, x1 + 0.3, back)}) rotate(${(1 - morph) * 40})`}>
              <Txt x={0} y={100} s={300} c={C}>
                x
              </Txt>
            </g>
          )}
          {morph > 0.5 && <Sparks t={t} n={6} x={1180} y={380} w={300} h={300} r={22} c={GOLD} />}
        </Layer>
      </g>
    );
  }
  if (k === 1) {
    // the left page: the steps written one under the other; the camera tilts as the line grows
    const v = fly(t, [[so, 640, 500, 1.45], [halved, 600, 520, 1.38], [five1, 620, 600, 1.34], [take, 700, 600, 1.3]]);
    const r = kf(t, [[so, -3], [take, 2]]);
    return (
      <g>
        <Paint />
        <g transform={`rotate(${r} 960 540)`}>
          <Place id="page" v={{...v, z: v.z * 1.06}} d={1} />
          <Layer v={{...v, z: v.z * 1.06}}>
            <Ink x={570} y={440} s={100} p={pr(t, two - 0.1, ten + 0.3, lin)} w={400} id="num" anchor="middle">
              2x + 10
            </Ink>
            <path d={`M360 478H${360 + 420 * pr(t, halved, halved + 0.4, eo)}`} stroke={C} strokeWidth={8} strokeLinecap="round" />
            <Ink x={570} y={575} s={100} p={pr(t, halved + 0.3, halved + 0.6, lin)} w={70} id="den" anchor="middle">
              2
            </Ink>
            <Ink x={380} y={760} s={100} p={pr(t, isW - 0.1, five1 + 0.3, lin)} w={380} id="eq">
              = x + 5
            </Ink>
            {t > five1 + 0.3 && <path d={`M440 ${790}Q560 ${806} ${700} 788`} stroke={RUBY} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={`${300 * pr(t, five1 + 0.3, five1 + 0.7)} 400`} />}
            {/* under the line the pencil leans down and away, so it never hides what is written */}
            <Pencil x={t < halved ? mix(380, 760, pr(t, two - 0.1, ten + 0.3, lin)) : t < isW - 0.1 ? mix(380, 610, pr(t, halved, halved + 0.6, eo)) : mix(400, 760, pr(t, isW - 0.1, five1 + 0.3, lin))} y={t < halved ? 430 : t < isW - 0.1 ? (t < halved + 0.4 ? 470 : 570) : 750} a={t >= halved ? 16 : -62} s={1.05} />
          </Layer>
        </g>
        <Flash t={t} a={so} o={0.3} />
      </g>
    );
  }
  // the right page: x + 5 − x; the two x's cancel; = 5; on "simplified" the whole line squashes into one big 5
  const v = fly(t, [[take, 1370, 520, 1.5], [get, 1370, 525, 1.46], [alg, 1360, 540, 1.38], [LE(6) + 0.7, 1360, 535, 1.42]]);
  const glow = pr(t, xt, xt + 0.3),
    strike = pr(t, get - 0.1, get + 0.3, eo),
    eq = pr(t, five2 - 0.4, five2 + 0.1, lin),
    sq = pr(t, simp - 0.1, simp + 0.35, ei),
    big = pr(t, simp + 0.25, simp + 0.7, back),
    Y = 520,
    S = 104;
  const [px, py] = proj(v, 1300, Y + 60);
  return (
    <g>
      <Paint />
      <Place id="page" v={v} d={1} />
      <Layer v={v}>
        <g opacity={1 - sq} transform={`translate(1400 ${Y - 30}) scale(${1 - sq * 0.8} ${1 - sq * 0.4}) translate(-1400 ${-(Y - 30)})`}>
          <Glow x={1150} y={Y - 34} r={100} c="#ffe48a" o={glow * (1 - strike * 0.6)} />
          <Glow x={1455} y={Y - 34} r={100} c="#ffe48a" o={glow * (1 - strike * 0.6)} />
          <Txt x={1150} y={Y} s={S} c={C}>
            x
          </Txt>
          <Txt x={1275} y={Y} s={S} c={C}>
            + 5
          </Txt>
          <g transform={`translate(1438 ${Y}) scale(${popIn(t, take + 0.15)})`}>
            <Txt x={0} y={0} s={S} c={C}>
              − x
            </Txt>
          </g>
          {strike > 0 && (
            <g stroke={RUBY} strokeWidth={10} strokeLinecap="round">
              <path d={`M1122 ${Y - 6}L${1122 + 58 * strike} ${Y - 66}`} />
              <path d={`M1440 ${Y - 6}L${1440 + 56 * strike} ${Y - 66}`} />
            </g>
          )}
          {strike > 0.5 && <Sparks t={t} n={5} x={1060} y={Y - 140} w={440} h={140} r={18} c={GOLD} />}
          <Ink x={1530} y={Y} s={S} p={eq} w={150} id="eq5" c={RUBY}>
            = 5
          </Ink>
        </g>
        <Burst t={t} x={1400} y={Y - 40} p={pr(t, simp + 0.2, simp + 0.8)} r={420} n={14} />
        <Gold x={1400} y={Y - 40} s={300} k={big}>
          5
        </Gold>
        <Pencil x={t < take + 0.4 ? 1560 : t < five2 - 0.4 ? 1540 : mix(1535, 1690, eq)} y={Y - 20 + sn(t, 0.2) * 10} a={-62} s={1.05} o={1 - pr(t, simp - 0.4, simp - 0.1)} />
      </Layer>
      <Point t={t} a={alg} b={simp + 0.1} x={px} y={py} dy={150} s={44}>
        algebraic expression
      </Point>
      <Pop t={t} a={simp + 0.3} x={1340} y={950} s={100} c={GOLD} r={-3}>
        simplified!
      </Pop>
      <Flash t={t} a={take} o={0.3} />
    </g>
  );
};

/* a sum done step by step under the box, on an ivory plaque */
const Steps: React.FC<{t: number; x: number; y: number; vals: string[]; ops: string[]; a: number; b: number; s?: number}> = ({t, x, y, vals, ops, a, b, s = 1}) => {
  const n = vals.length - 1,
    i = Math.min(n, Math.max(0, Math.floor(((t - a) / (b - a)) * n + 1e-6))),
    last = i === n,
    q = (((t - a) / (b - a)) * n) % 1;
  if (t < a - 0.3) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * popIn(t, a - 0.3)})`}>
      <rect x={-330} y={-70} width={660} height={140} rx={30} fill="#fff8e8" stroke={NAVY} strokeWidth={6} />
      <rect x={-316} y={-56} width={632} height={112} rx={22} fill="none" stroke={GOLD} strokeWidth={4} />
      <g transform={`scale(${last ? 1 + 0.25 * pr(t, b, b + 0.3, back) : 1})`}>
        <Txt x={0} y={30} s={last ? 96 : 76} c={last ? RUBY : NAVY}>
          {vals[i]}
        </Txt>
      </g>
      {i > 0 && !last && (
        <g transform={`translate(-440 0) scale(${pr(q, 0, 0.3, back)})`}>
          <rect x={-90} y={-36} width={180} height={72} rx={36} fill={ROSE} stroke={NAVY} strokeWidth={5} />
          <Txt x={0} y={18} s={48} c="#fff">
            {ops[i - 1]}
          </Txt>
        </g>
      )}
    </g>
  );
};

/* 7  So does it work for any number at all? Mr Sethi ... A letter keeps one promise for every number there is. */
const S7: React.FC<T> = ({t}) => {
  const minus = wd(7, 'minus'),
    crore = wd(7, 'crore'),
    fiveA = wd(7, 'Five'),
    nani = wd(7, 'Nani') - 0.15,
    seven = wd(7, 'seven'),
    fiveB = wd(7, 'Five', 2),
    the = wd(7, 'The') - 0.15,
    care = wd(7, 'care'),
    every = wd(7, 'every'),
    k = shot(t, [0, crore + 0.35, nani, the]);
  const OPS = ['× 2', '+ 10', '÷ 2', '− it'];
  if (k === 0) {
    const v = fly(t, [[L(7) - 0.5, 1100, 760, 1.3], [minus, 1380, 680, 1.4], [crore + 0.35, 1420, 660, 1.45]]);
    const fly2 = pr(t, crore, crore + 0.35, ei);
    return (
      <g>
        <Paint />
        <Place id="ballroom" v={v} d={1} />
        <Layer v={v}>
          {t < minus &&
            [[860, 640], [1130, 620], [1380, 650]].map(([x, y], i) => (
              <Bubble key={i} t={t} x={x} y={y - 160} r={60} p={popIn(t, L(7) + 0.3 + i * 0.2)} tx={x} ty={y - 40} seed={i}>
                <Txt x={0} y={28} s={80} c={NAVY}>
                  ?
                </Txt>
              </Bubble>
            ))}
          <g transform={`translate(${mix(1460, 1420, fly2)} ${mix(540, 600, fly2)}) scale(${1 + fly2 * 3})`} opacity={1 - fly2 * 0.3}>
            <Bubble t={t} x={0} y={0} r={190} p={popIn(t, minus - 0.2)} c="#ffe1e1" seed={3}>
              <Txt x={0} y={22} s={60} c={RUBY}>
                −1,00,00,000
              </Txt>
            </Bubble>
            {t > minus &&
              [-1, 1].map((d) => (
                <g key={d}>
                  {[0, 1, 2].map((i) => {
                    const q = (t * 1.6 + i / 3) % 1;
                    return <circle key={i} cx={d * (230 + q * 60)} cy={-80 - q * 90} r={18 + q * 20} fill="#ffffff" opacity={0.8 * (1 - q)} stroke="#e0a0a0" strokeWidth={3} />;
                  })}
                </g>
              ))}
          </g>
        </Layer>
        <Motes t={t} n={24} c="#fff0c0" r={3.5} o={0.5} />
      </g>
    );
  }
  const BX = 960;
  if (k === 1 || k === 2) {
    const sethi = k === 1,
      land = sethi ? crore + 0.6 : seven + 0.2,
      end = sethi ? fiveA : fiveB,
      start = sethi ? crore + 0.35 : nani;
    const v = knock(fly(t, sethi ? [[start, 960, 700, 1.3], [end, 960, 680, 1.22], [nani, 960, 670, 1.2]] : [[start, 820, 720, 1.36], [end, 900, 690, 1.25], [the, 920, 690, 1.24]]), t, land, 16);
    const fall = pr(t, land - 0.3, land, ei),
      vals = sethi ? ['−1,00,00,000', '−2,00,00,000', '−1,99,99,990', '−99,99,995', '5'] : ['7½', '15', '25', '12½', '5'];
    return (
      <g>
        <Paint />
        <Velvet t={t} v={v}>
          {t > land && <Poof t={t} a={land} x={BX} y={VY - 200} r={170} c="#fff2b0" />}
          {t > land && t < land + 1 && <Sparks t={t} n={8} x={BX - 220} y={VY - 420} w={440} h={260} r={22} c={GOLD} />}
          <Box t={t} x={BX} y={VY - 80} s={1.4} lift={t < land ? 40 : mix(40, 0, pr(t, land, land + 0.15))} tilt={t < land ? -24 : mix(-24, 0, pr(t, land, land + 0.15))} mood={t > end ? 'happy2' : t > land ? 'shock' : 'sly'} sq={t > land ? Math.max(0, 1 - (t - land) * 4) : 0} />
          {fall < 1 && (
            <g transform={`translate(${sethi ? BX : mix(-200, BX, pr(t, start, land - 0.3, eo))} ${mix(sethi ? -200 : 380, VY - 280, fall)}) scale(${1 - fall * 0.6})`}>
              <Big x={0} y={0} s={sethi ? 100 : 130} c={sethi ? RUBY : GOLD} edge={NAVY}>
                {vals[0]}
              </Big>
              {!sethi && <Crown x={70} y={-90} s={1.3} a={16} />}
            </g>
          )}
          <Steps t={t} x={BX} y={VY + 50} vals={vals} ops={OPS} a={land + 0.1} b={end} s={0.9} />
        </Velvet>
        <Flash t={t} a={start} o={0.4} />
      </g>
    );
  }
  // the box does not care; numbers walk into it for ever
  const v = fly(t, [[the, 960, 760, 1.3], [care + 0.4, 960, 740, 1.32], [every, 960, 680, 1.08], [LE(7) + 0.7, 960, 660, 1.02]]);
  const shrug = Math.max(0, Math.sin(pr(t, care - 0.1, care + 0.9, lin) * Math.PI * 2));
  const Q = ['3', '−8', '700', '½', '41', '−1,00,00,000', '12', '7½', '0', '99', '−5', '1,000'];
  const orbit = (front: boolean) =>
    t < every
      ? Q.slice(0, 6).map((n, i) => {
          const g = t * 1.1 + (i / 6) * Math.PI * 2,
            d = Math.sin(g);
          if (d > 0 !== front) return null;
          return (
            <Big key={'o' + i} x={BX + Math.cos(g) * 470} y={VY - 130 + d * 110} s={74} c={front ? '#ffffff' : '#dfe6ff'} edge={NAVY} o={cl((t - the) * 2) * (1 - pr(t, every - 0.4, every)) * (front ? 1 : 0.75)} k={0.8 + 0.3 * d}>
              {n}
            </Big>
          );
        })
      : null;
  // a queue walks in from the right along the front of the table, then hops up behind the box and drops in through the open lid
  const queue = (walking: boolean) =>
    t > every - 0.3
      ? [...Array(14)].map((_, i) => {
          const q = (t - every + 0.3) * 0.55 - i * 0.16 - cl(i - 4, 0, 2) * 0.13; // minus one crore is long: room before and after it
          if (q < 0 || q > 1) return null;
          const hop = q > 0.85 ? (q - 0.85) / 0.15 : 0;
          if (hop > 0 === walking) return null;
          const x = hop > 0 ? mix(BX + 180, BX, hop) : mix(2100, BX + 180, cl(q / 0.85)),
            y = hop > 0 ? mix(VY + 60, VY - 190, hop) - Math.sin(hop * Math.PI) * 400 : VY + 60 - Math.abs(Math.sin(q * 30)) * 30;
          return (
            <Big key={i} x={x} y={y} s={70} c={GOLD} edge={NAVY} k={1 - hop * 0.4}>
              {Q[i % Q.length]}
            </Big>
          );
        })
      : null;
  return (
    <g>
      <Paint />
      <Velvet t={t} v={v}>
        <Burst t={t} x={BX} y={VY - 150} p={pr(t, every, every + 0.8)} r={560} />
        {orbit(false)}
        {queue(false)}
        <Box t={t} x={BX} y={VY - 40} s={1.4} lift={t > every - 0.3 ? 30 : shrug * 30} tilt={t > every - 0.3 ? -26 : shrug * -12} sq={-shrug * 0.6} mood={t > every ? 'happy2' : 'sly'} lx={shrug ? 0.8 : 0} glow={pr(t, every, every + 1) * 0.9} />
        {orbit(true)}
        {queue(true)}
      </Velvet>
      <Flash t={t} a={the} o={0.3} />
    </g>
  );
};

/* 8  Then Bhaskar notices the pencil ... She has not finished her samosa. */
const S8: React.FC<T> = ({t}) => {
  const notice = wd(8, 'notices'),
    perhaps = wd(8, 'Perhaps') - 0.15,
    young = wd(8, 'young'),
    four = wd(8, 'Four') - 0.15,
    mira = wd(8, 'Mira') - 0.15,
    sam = wd(8, 'samosa') - 0.5,
    k = shot(t, [0, perhaps, four, mira, sam]);
  if (k === 0) {
    const v = fly(t, [[L(8) - 0.5, 980, 420, 1.42], [notice, 1000, 380, 1.5], [perhaps, 1010, 370, 1.52]]);
    const open = t > notice;
    return (
      <g>
        <Paint />
        <Stage v={v} />
        <Layer v={v} d={0.9}>
          <Beam x1={820} y1={-80} x2={820} y2={1010} w={300} o={0.85} />
          <Actor t={t} id="bhaskar_mind" x={820} y={1010} gh={860} shut={open ? 0 : 1} mood={open ? 'shock' : 'calm'} lx={0.9} ly={0.3} />
          {open && <Spark x={1500} y={560} r={70 * Math.sin(pr(t, notice, notice + 0.8, lin) * Math.PI)} c="#fff" />}
          {open && <Glow x={1500} y={560} r={160} c="#fff6c0" o={1 - pr(t, notice + 0.4, notice + 1.2)} />}
        </Layer>
        <Pop t={t} a={notice + 0.1} x={1240} y={230} s={190} c={RUBY} r={6}>
          !
        </Pop>
      </g>
    );
  }
  if (k === 1) {
    const v = fly(t, [[perhaps, 900, 560, 1.12], [young, 960, 540, 1.06], [four, 1060, 520, 1.16]]);
    const sw = pr(t, young, four, eio),
      read = wd(8, 'young');
    return (
      <g>
        <Paint />
        <Stage v={v} />
        <Layer v={v} d={0.9}>
          <Beam x1={900} y1={-80} x2={mix(900, 2400, sw)} y2={1010} w={300} o={0.85} />
          {/* "read a mind herself?": he offers her his own gesture, one hand at the temple, one held out to the room */}
          {t < read ? (
            <Actor t={t} id="bhaskar_grand" x={900} y={1010} gh={860} mood="sly" lx={mix(0, 0.9, sw)} />
          ) : (
            <Actor t={t} id="bhaskar_mind" x={880} y={1010} gh={860} shut={0} mood="sly" lx={0.9} ly={0.2} />
          )}
          {t > read && <Orb t={t} x={1260} y={360} r={44} o={popIn(t, read + 0.1) * (1 - pr(t, four - 0.3, four))} />}
        </Layer>
        <Flash t={t} a={perhaps} o={0.3} />
      </g>
    );
  }
  const MX = 330,
    MY = 1040;
  if (k === 2) {
    const v = fly(t, [[four, 760, 600, 1.12], [mira, 640, 600, 1.2]]);
    return (
      <g>
        <Paint />
        <Place id="seats" v={v} d={0.7} />
        <Layer v={v}>
          <Beam x1={900} y1={-100} x2={mix(1200, MX, pr(t, four, four + 0.8, eo))} y2={1010} w={240} o={0.9} />
          {[...Array(20)].map((_, i) => {
            const x = 1700 - i * 80 + (i % 2) * 30,
              y = 470 + (i % 4) * 70 + rnd(i) * 30;
            return (
              <Bubble key={i} t={t} x={x} y={y} r={36} p={popIn(t, four + 0.2 + i * 0.06)} seed={i}>
                <Txt x={0} y={22} s={60} c={RUBY}>
                  !
                </Txt>
              </Bubble>
            );
          })}
        </Layer>
        {/* four hundred guests turn round: a wave of gold chairs swivels past, close to the camera */}
        {[...Array(7)].map((_, i) => {
          const a = four + 0.15 + (6 - i) * 0.1,
            turn = Math.sin(pr(t, a, a + 0.6, eio) * Math.PI) * 0.85;
          return <ChairBack key={i} x={150 + i * 300} y={1250 + (i % 2) * 30} s={1.4} turn={turn} />;
        })}
        {/* a wave of heads turning: streaks sweep across the room towards her */}
        {[...Array(10)].map((_, i) => {
          const q = pr(t, four + i * 0.05, four + 0.9 + i * 0.05, lin);
          return q > 0 && q < 1 ? <rect key={i} x={2000 - q * 2400} y={300 + rnd(i * 3) * 600} width={300 + rnd(i) * 200} height={8} rx={4} fill="#ffffff" opacity={0.7 * Math.sin(q * Math.PI)} /> : null;
        })}
        <Flash t={t} a={four} o={0.3} />
      </g>
    );
  }
  if (k === 3) {
    const v = fly(t, [[mira, 520, 660, 1.16], [sam, 480, 620, 1.3]]);
    const rise = pr(t, wd(8, 'stands') - 0.1, wd(8, 'stands') + 0.45, back);
    return (
      <g>
        <Paint />
        <Place id="seats" v={v} d={0.7} />
        <Layer v={v}>
          <Beam x1={900} y1={-100} x2={MX} y2={MY} w={240} o={0.9} />
          <Actor t={t} id="mira_stand" x={MX} y={MY + (1 - rise) * 260} gh={1080} mood="calm" lx={0.3} sh={rise} />
        </Layer>
        <Dust t={t} n={18} x={MX - 260} y={200} w={520} h={800} r={9} />
      </g>
    );
  }
  const v = fly(t, [[sam, 1420, 700, 1.45], [LE(8) + 0.7, 1430, 720, 1.58]]);
  return (
    <g>
      <Paint />
      <Place id="seats" v={v} d={0.9} />
      <Layer v={v}>
        <Samosa t={t} x={1430 + Math.sin(t * 30) * (t < sam + 0.6 ? 0 : 1.2)} y={830} s={0.95} />
      </Layer>
      <Flash t={t} a={sam} o={0.35} />
    </g>
  );
};

/* 9  But she wants a trick that keeps your number safe ... Double it. What do you get? */
const S9: React.FC<T> = ({t}) => {
  const safe = wd(9, 'safe'),
    whole = wd(9, 'whole'),
    mult = wd(9, 'Multiply') - 0.15,
    five = wd(9, 'five'),
    three = wd(9, 'three'),
    dbl = wd(9, 'Double'),
    what = wd(9, 'What') - 0.15,
    get = wd(9, 'get'),
    k = shot(t, [0, mult, what]);
  if (k === 0) {
    const v = fly(t, [[L(9) - 0.5, 960, 560, 1.04], [whole, 930, 550, 1.08], [mult, 920, 550, 1.1]]);
    const [hx, hy] = at('mira_stand', 600, 1010, 900, 66, 240);
    return (
      <g>
        <Paint />
        <Stage v={v} />
        <Layer v={v} d={0.9}>
          <Beam x1={600} y1={-80} x2={600} y2={1010} w={240} o={0.8} />
          <Beam x1={1250} y1={-80} x2={1250} y2={1010} w={260} o={0.6} />
          <Actor t={t} id="mira_stand" x={600} y={1010} gh={900} mood="happy2" lx={0.6} />
          <Actor t={t} id="bhaskar_mind" x={1250} y={1010} gh={900} flip shut={t > whole ? 1 : 0} lx={-0.8} />
          <g transform={`translate(${hx} ${hy - 30 + sn(t, 1.4) * 8})`}>
            <Box t={t} x={0} y={0} s={0.72 * popIn(t, safe - 0.3)} mood="happy" shadow={false} glow={0.6} />
          </g>
          <Bubble t={t} x={960} y={230} r={115} p={popIn(t, whole)} tx={1100} ty={330} seed={1}>
            <Box t={t} x={0} y={50} s={0.55} q shadow={false} />
          </Bubble>
        </Layer>
        <Pop t={t} a={whole} x={480} y={110} s={72} c={GOLD} r={-3}>
          a whole number
        </Pop>
      </g>
    );
  }
  if (k === 1) {
    const v = fly(t, [[mult, 960, 560, 1.22], [dbl, 960, 600, 1.16], [what, 960, 620, 1.12]]);
    const dp = pr(t, dbl + 0.1, dbl + 0.8, eo);
    const row = (dy: number, o: number, key: string) => (
      <g key={key} transform={`translate(0 ${dy})`} opacity={o}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Sketch key={i} x={520 + i * 150} y={560} s={0.95} p={pr(t, five + i * 0.12, five + 0.35 + i * 0.12, lin)} />
        ))}
        {[0, 1, 2].map((i) => {
          const q = pr(t, three + 0.1 + i * 0.15, three + 0.4 + i * 0.15, lin);
          return q > 0 ? <circle key={i} cx={1330 + i * 92} cy={520} r={34} fill={q >= 1 ? '#ffc2d2' : 'none'} stroke="#2b3366" strokeWidth={6} strokeDasharray={`${214 * q} 300`} /> : null;
        })}
      </g>
    );
    const bi = Math.max(0, Math.min(4, Math.floor((t - five) / 0.12))),
      [tx, ty] = sketchTip(pr(t, five + bi * 0.12, five + 0.35 + bi * 0.12, lin));
    const busy = t < three ? [520 + bi * 150 + tx * 0.95, 500 + ty * 0.95 + 20] : t < dbl ? [1330 + cl((t - three) / 0.6) * 184, 520] : [mix(500, 1500, dp), 790];
    return (
      <g>
        <Paint />
        <Place id="page" v={v} d={1} />
        <Layer v={v}>
          <Napkin x={960} y={600} w={1260} h={760} a={-2} p={popIn(t, mult - 0.1)} />
          <g transform="rotate(-2 960 600)">
            {row(-60, 1, 'a')}
            {dp > 0 && row(-60 + 240 * dp, dp, 'b')}
          </g>
          <Pencil x={busy[0]} y={busy[1] - 20 + sn(t, 0.2) * 12} a={-62} />
        </Layer>
        <Pop t={t} a={dbl + 0.2} x={960} y={150} s={90} c={GOLD}>
          × 2
        </Pop>
        <Flash t={t} a={mult} o={0.35} />
      </g>
    );
  }
  const v = fly(t, [[what, 1050, 520, 1.1], [get, 860, 400, 1.28], [LE(9) + 0.7, 840, 395, 1.3]]);
  return (
    <g>
      <Paint />
      <Stage v={v} />
      <Layer v={v} d={0.9}>
        <Beam x1={600} y1={-80} x2={600} y2={1010} w={260} o={0.7} />
        <Beam x1={1360} y1={-80} x2={1360} y2={1010} w={240} o={0.8} />
        <Actor t={t} id="bhaskar_mind" x={600} y={1010} gh={980} shut={0} mood="worry" lx={0.9} />
        <Actor t={t} id="mira_reveal" x={1360} y={1010} gh={980} mood="sly" lx={-0.8} />
      </Layer>
      <Pop t={t} a={get} x={980} y={180} s={130} c={ROSE}>
        ?
      </Pop>
      <Flash t={t} a={what} o={0.35} />
    </g>
  );
};

/* 10  Three hundred and seventy-six, says the Great Bhaskar, a little nervously. You thought of thirty-seven, says Mira. He had. */
const S10: React.FC<T> = ({t}) => {
  const three = wd(10, 'Three'),
    nerv = wd(10, 'nervously'),
    you = wd(10, 'You') - 0.15,
    tsv = wd(10, 'thirtyseven'),
    he = wd(10, 'He') - 0.15,
    k = shot(t, [0, you, he]);
  if (k === 0) {
    const v = fly(t, [[L(10) - 0.5, 960, 420, 1.3], [nerv, 940, 360, 1.45], [you, 930, 350, 1.5]]);
    const [fx, fy] = at('bhaskar_nervous', 900, 1010, 1000, 360, 210);
    return (
      <g>
        <Paint />
        <Stage v={v} />
        <Layer v={v} d={0.9}>
          <Beam x1={900} y1={-80} x2={900} y2={1010} w={300} o={0.8} />
          <Actor t={t} id="bhaskar_nervous" x={900} y={1010} gh={1000} mood="worry" lx={0.4} a={sn(t, 0.25) * (t > nerv ? 0.8 : 0)} />
          {t > nerv - 0.3 && [0, 1].map((i) => sweat(t, fx + i * 14, fy + i * 30, 9, i))}
          <g transform={`translate(1230 300) scale(${popIn(t, three)}) rotate(${sn(t, 0.3) * 2})`}>
            <rect x={-160} y={-70} width={320} height={140} rx={30} fill="#fff8e8" stroke={NAVY} strokeWidth={6} />
            <Txt x={0} y={34} s={96} c={NAVY}>
              376
            </Txt>
          </g>
        </Layer>
      </g>
    );
  }
  if (k === 1) {
    const v = knock(fly(t, [[you, 1300, 520, 1.36], [tsv, 1080, 500, 1.24], [he, 1060, 490, 1.26]]), t, tsv, 14);
    const p = pr(t, tsv, tsv + 0.45, back);
    return (
      <g>
        <Paint />
        <Stage v={v} />
        <Layer v={v} d={0.9}>
          <Beam x1={1380} y1={-80} x2={1380} y2={1010} w={280} o={0.85} />
          <Burst t={t} x={760} y={380} p={pr(t, tsv, tsv + 0.6)} r={520} />
          <Actor t={t} id="mira_reveal" x={1380} y={1010} gh={1000} mood={t > tsv ? 'happy2' : 'sly'} lx={-0.8} />
          <Big x={760} y={380 - (1 - p) * 140} s={280} c={GOLD} edge={NAVY} k={p}>
            37
          </Big>
        </Layer>
        <Flash t={t} a={you} o={0.35} />
      </g>
    );
  }
  const v = fly(t, [[he, 960, 520, 1.1], [LE(10) + 0.7, 820, 470, 1.24]]);
  const open = pr(t, he + 0.3, he + 0.8, back);
  return (
    <g>
      <Paint />
      <Stage v={v} />
      <Layer v={v} d={0.9}>
        <Beam x1={620} y1={-80} x2={620} y2={1010} w={260} o={0.8} />
        <Beam x1={1380} y1={-80} x2={1380} y2={1010} w={240} o={0.7} />
        <Actor t={t} id="bhaskar_nervous" x={620} y={1010} gh={960} mood="shock" lx={0.7} />
        <Actor t={t} id="mira_reveal" x={1380} y={1010} gh={960} mood="happy2" lx={-0.8} />
        <Bubble t={t} x={1000} y={280} r={210} p={popIn(t, he)} tx={740} ty={380} seed={2} c="#fff6cc">
          <Box t={t} x={0} y={140} s={0.65} lift={open * 50} shadow={false} glow={open} mood="happy2" />
          {open > 0 && (
            <Big x={0} y={-60 - open * 15} s={100} c={GOLD} edge={NAVY} k={open}>
              37
            </Big>
          )}
        </Bubble>
      </Layer>
      <Confetti t={t} a={he + 0.5} x={1300} y={160} n={50} v={900} life={2.6} />
      <Flash t={t} a={he} o={0.3} />
    </g>
  );
};

/* 11  Watch the box. Five boxes. Add three marbles. Double everything ... Cover the six, and there it is. */
const S11: React.FC<T> = ({t}) => {
  const box = wd(11, 'box'),
    five = wd(11, 'Five'),
    three = wd(11, 'three'),
    dbl = wd(11, 'Double'),
    tenx = wd(11, 'Ten', 2) - 0.15,
    times = wd(11, 'Ten', 3),
    zero = wd(11, 'zero'),
    answer = wd(11, 'answer'),
    six3 = wd(11, 'six', 3),
    cover = wd(11, 'Cover'),
    there = wd(11, 'there'),
    k = shot(t, [0, tenx]);
  if (k === 0) {
    const drop = pr(t, L(11) - 0.1, L(11) + 0.25, ei),
      dp = pr(t, dbl + 0.1, dbl + 0.8, eo);
    const v = knock(fly(t, [[L(11) - 0.5, 420, 860, 1.5], [three, 560, 860, 1.42], [dbl, 600, 860, 1.36], [dbl + 0.9, 961, 800, 1.0], [tenx, 961, 790, 1.01]]), t, L(11) + 0.25, 10);
    const group = (gx: number, o: number, key: string) => (
      <g key={key} opacity={o}>
        {[0, 1, 2, 3, 4].map((i) => {
          const q = i === 0 ? 1 : popIn(t, five + i * 0.08);
          return q > 0 ? <Box key={i} t={t} x={gx + i * 124} y={i === 0 && key === 'a' ? mix(-200, VY, drop) : VY} s={0.7 * q} mood={i % 2 ? 'happy' : 'happy2'} lx={0.3} /> : null;
        })}
        {[0, 1, 2].map((i) => {
          const q = pr(t, three + 0.1 + i * 0.12, three + 0.6 + i * 0.12, lin);
          const h = q < 0.55 ? (1 - (q / 0.55) ** 2) * 700 : Math.abs(Math.sin(((q - 0.55) / 0.45) * Math.PI)) * 50 * (1 - (q - 0.55) / 0.45);
          return q > 0 ? <Marble key={i} x={gx + 640 + i * 62} y={VY - 28 - h} r={28} c={i + 1} spin={(1 - q) * 300} /> : null;
        })}
      </g>
    );
    const label = t < five ? '' : t < three + 0.3 ? '5x' : t < dbl + 0.3 ? '5x + 3' : '2 × (5x + 3)';
    return (
      <g>
        <Paint />
        <Velvet t={t} v={v}>
          {group(150, 1, 'a')}
          {dp > 0 && <g transform={`translate(${(1 - dp) * 500} 0)`}>{group(1040, dp, 'b')}</g>}
        </Velvet>
        {label && (
          <Pop t={t} a={t < three + 0.3 ? five : t < dbl + 0.3 ? three + 0.3 : dbl + 0.3} x={960} y={170} s={110} c={GOLD}>
            {label}
          </Pop>
        )}
      </g>
    );
  }
  // the scoreboard: ten times anything ends in zero; the six goes on the end; cover it, and there is your number
  const v = fly(t, [[tenx, 960, 520, 1.2], [zero, 960, 540, 1.22], [cover, 970, 580, 1.2], [LE(11) + 0.7, 970, 585, 1.22]]);
  const z0 = pr(t, times - 0.2, times + 0.3),
    six = pr(t, six3 - 0.1, six3 + 0.3),
    cv = pr(t, cover, cover + 0.45, eo),
    rv = pr(t, there - 0.5, there, eio);
  const ex = ['10 × 8 = 80', '10 × 37 = 370', '10 × 512 = 5120'],
    ei2 = Math.min(2, Math.max(0, Math.floor((t - times) / 0.9)));
  return (
    <g>
      <Paint />
      <Stage v={v} />
      <Layer v={v} d={0.9}>
        <Beam x1={960} y1={-80} x2={960} y2={1000} w={520} o={0.6} />
        {t > there && <Burst t={t} x={960} y={520} p={pr(t, there, there + 0.6)} r={620} n={14} />}
        <g transform={`translate(960 520) scale(${popIn(t, tenx, 0.45)})`}>
          {/* brass board */}
          <rect x={-420} y={-230} width={840} height={460} rx={40} fill="url(#pGold)" stroke={NAVY} strokeWidth={8} />
          <rect x={-396} y={-206} width={792} height={412} rx={28} fill="#16205a" stroke={NAVY} strokeWidth={4} />
          {/* the wide tile: the box, then 37 */}
          <g transform="translate(-140 0)">
            <rect x={-190} y={-150} width={380} height={300} rx={22} fill={NAVY} />
            <g transform={`scale(1 ${Math.max(0.02, Math.abs(Math.cos(rv * Math.PI)))})`}>
              <rect x={-180} y={-140} width={360} height={280} rx={18} fill="#2b3a7a" />
              {rv < 0.5 ? (
                <g transform="translate(0 80)">
                  <Box t={t} x={0} y={0} s={1.05} mood={t > cover ? 'happy2' : 'calm'} shadow={false} />
                </g>
              ) : (
                <Txt x={0} y={74} s={210} c={GOLD}>
                  37
                </Txt>
              )}
            </g>
            <rect x={-190} y={-4} width={380} height={8} fill={NAVY} />
          </g>
          <Tile t={t} x={200} y={0} s={1.08} d={z0 < 0.5 ? '?' : six < 0.5 ? '0' : '6'} f={t < six3 - 0.1 ? Math.abs(1 - 2 * z0) : Math.abs(1 - 2 * six)} hi={t > times && t < answer ? 0.8 + 0.2 * sn(t, 0.5) : 0} />
          {/* the gold card that covers the six */}
          {cv > 0 && (
            <g transform={`translate(${mix(700, 200, cv)} 0) rotate(${(1 - cv) * 12})`}>
              <rect x={-104} y={-150} width={208} height={300} rx={20} fill="url(#pGold)" stroke={NAVY} strokeWidth={7} />
              <rect x={-84} y={-130} width={168} height={260} rx={14} fill="none" stroke="#fff3c0" strokeWidth={4} />
              <Spark x={0} y={0} r={50} c="#fff8d8" />
            </g>
          )}
        </g>
        {t > times && t < answer - 0.25 && (
          <g transform={`translate(960 880) scale(${popIn(t, times + ei2 * 0.9)})`}>
            <rect x={-300} y={-58} width={600} height={116} rx={58} fill="#fff8e8" stroke={NAVY} strokeWidth={6} />
            <text x={0} y={24} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill={NAVY}>
              {ex[ei2].slice(0, -1)}
              <tspan fill={RUBY}>0</tspan>
            </text>
          </g>
        )}
        {t > answer - 0.2 && (
          <g transform={`translate(960 850) scale(${popIn(t, answer - 0.2)})`}>
            <rect x={-150} y={-62} width={300} height={124} rx={62} fill="#fff8e8" stroke={NAVY} strokeWidth={6} />
            <Txt x={-28} y={30} s={92} c={t > there ? RUBY : NAVY}>
              37
            </Txt>
            <Txt x={56} y={30} s={92} c={NAVY} o={t > there ? 0.35 : 1}>
              6
            </Txt>
            {t > there && <path d="M30 40L84 -40" stroke={RUBY} strokeWidth={9} strokeLinecap="round" />}
          </g>
        )}
      </Layer>
      {t > there && <Confetti t={t} a={there} x={820} y={420} n={60} v={1200} life={3} />}
      <Pop t={t} a={tenx + 0.1} b={answer - 0.3} x={960} y={130} s={110} c={GOLD}>
        10x + 6
      </Pop>
      <Flash t={t} a={tenx} o={0.35} />
    </g>
  );
};

/* 12  Bhaskar bows very low, holding on to his turban ... let algebra do the rest. */
const S12: React.FC<T> = ({t}) => {
  const low = wd(12, 'low'),
    then = wd(12, 'Then') - 0.15,
    how = wd(12, 'how'),
    one = wd(12, 'One') - 0.15,
    box = wd(12, 'box'),
    alg = wd(12, 'algebra'),
    k = shot(t, [0, then, one]);
  const MX = 560,
    BX = 1240,
    Y = 1040,
    GH = 920;
  const dip = Math.sin(pr(t, low - 0.3, low + 0.8, lin) * Math.PI) * 6,
    wob = t > low ? sn(t, 0.45) * 2.5 * Math.max(0, 1 - (t - low) * 0.3) : 0;
  // Mira points at the x when she answers; Bhaskar bows, then asks humbly, hands together, then throws his arms wide at "algebra"
  const [fx, fy] = at('mira_reveal', MX, Y, GH, 15, 320, true);
  const people = (mm: any, ml: number) => (
    <g>
      {t < one + 0.15 ? <Actor t={t} id="mira_stand" x={MX} y={Y} gh={GH} mood={mm} lx={ml} /> : <Actor t={t} id="mira_reveal" x={MX} y={Y} gh={GH} flip mood={mm} lx={0.6} ly={-0.3} />}
      {t < then + 0.15 ? (
        <Actor t={t} id="bhaskar_bow" x={BX} y={Y} gh={GH} a={-dip + wob} mood="calm" shut={t < then ? 1 : 0} ly={0.6} lx={-0.3} />
      ) : t < alg ? (
        <Actor t={t} id="bhaskar_nervous" x={BX} y={Y} gh={GH} mood={t < one ? 'worry' : 'shock'} lx={-0.7} ly={0.1} a={sn(t, 0.4) * 1.2} />
      ) : (
        <Actor t={t} id="bhaskar_grand" x={BX + 60} y={Y} gh={GH} mood="laugh" lx={-0.6} />
      )}
    </g>
  );
  if (k === 0) {
    const v = fly(t, [[L(12) - 0.5, 1060, 640, 1.1], [low, 980, 660, 1.16], [then, 940, 640, 1.2]]);
    return (
      <g>
        <Paint />
        <Place id="terrace" v={v} d={0.7} />
        <Layer v={v}>{people('calm', 0.7)}</Layer>
        <Motes t={t} n={22} c="#ffffff" r={3.5} o={0.5} />
      </g>
    );
  }
  if (k === 1) {
    const [hx, hy] = at('bhaskar_nervous', BX, Y, GH, 270, 250);
    const v = fly(t, [[then, hx - 80, hy + 60, 1.4], [one, hx - 160, hy + 40, 1.5]]);
    return (
      <g>
        <Paint />
        <Place id="terrace" v={v} d={0.7} />
        <Layer v={v}>
          <Actor t={t} id="bhaskar_nervous" x={BX} y={Y} gh={GH} mood="worry" lx={-0.7} ly={0.1} a={sn(t, 0.4) * 1.2} />
          <Bubble t={t} x={hx - 250} y={hy - 210} r={115} p={popIn(t, how - 0.1)} tx={hx - 80} ty={hy - 60} seed={1}>
            <Txt x={0} y={22} s={64} c={NAVY}>
              how?
            </Txt>
          </Bubble>
        </Layer>
        <Flash t={t} a={then} o={0.3} />
      </g>
    );
  }
  const v = fly(t, [[one, 760, 520, 1.36], [box, 840, 500, 1.3], [LE(12) + 0.7, 900, 520, 1.18]]);
  const toBox = pr(t, box - 0.2, box + 0.3, eio) * (1 - pr(t, alg - 0.2, alg + 0.3, eio)),
    X = fx + 150,
    Yx = fy - 60 + sn(t, 1.6) * 12;
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={0.7} />
      <Layer v={v}>
        {t > alg && <Burst t={t} x={X} y={Yx} p={pr(t, alg, alg + 0.6)} r={260} n={12} />}
        {people('happy2', 0.8)}
        <Glow x={X} y={Yx} r={200} c="#fff2b0" o={popIn(t, one + 0.2)} />
        <g transform={`translate(${X} ${Yx}) scale(${popIn(t, one + 0.2)})`}>
          <g opacity={1 - toBox} transform={`scale(${1 - toBox * 0.5})`}>
            <Gold x={0} y={-10} s={220}>
              x
            </Gold>
          </g>
          <Box t={t} x={0} y={90} s={toBox * 1.5} mood="happy2" shadow={false} />
        </g>
        <Sparks t={t} n={8} x={X - 200} y={Yx - 200} w={400} h={400} r={18} c={GOLD} />
      </Layer>
      <Motes t={t} n={22} c="#ffffff" r={3.5} o={0.5} />
      <Flash t={t} a={one} o={0.3} />
    </g>
  );
};

/* an ivory plinth with a gold rim, standing on the lawn */
const Plinth: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) =>
  h <= 0 ? null : (
    <g transform={`translate(${x} ${y})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
      <ellipse cy={4} rx={150} ry={20} fill="#2f5a1a" opacity=".3" stroke="none" />
      <rect x={-120} y={-40} width={240} height={40} rx={8} fill="url(#pIvory)" />
      {h > 90 && <rect x={-90} y={-h + 40} width={180} height={h - 80} fill="url(#pIvory)" />}
      {h > 110 && <path d={`M-60 ${-h + 50}V-50M0 ${-h + 50}V-50M60 ${-h + 50}V-50`} stroke="#e4d6b8" strokeWidth={6} />}
      {h > 60 && <rect x={-125} y={-h} width={250} height={42} rx={8} fill="url(#pGold)" />}
    </g>
  );

/* 13  Tricks like this work one of two ways ... A trick that only works for seven is not magic. It is luck. */
const S13: React.FC<T> = ({t}) => {
  const two = wd(13, 'two'),
    vanish = wd(13, 'vanish'),
    lands = wd(13, 'lands'),
    others = wd(13, 'Others') - 0.15,
    read = wd(13, 'read'),
    so3 = wd(13, 'So', 3) - 0.15,
    letter = wd(13, 'letter'),
    only = wd(13, 'only') - 0.5,
    seven = wd(13, 'seven'),
    not = wd(13, 'not'),
    luck = wd(13, 'luck'),
    k = shot(t, [0, others, so3, only]);
  const PY = 1010,
    PH = 240,
    LX = 640,
    RX = 1300,
    rise = (a: number) => pr(t, a, a + 0.5, back),
    top = PY - PH;
  const plinths = (
    <g>
      <Plinth x={LX} y={PY} h={PH * rise(L(13) + 0.2)} />
      <Plinth x={RX} y={PY} h={PH * rise(L(13) + 0.5)} />
    </g>
  );
  if (k <= 1) {
    const v = k === 0 ? fly(t, [[L(13) - 0.5, 960, 640, 1.08], [vanish, 760, 640, 1.3], [others, 720, 620, 1.34]]) : fly(t, [[others, 1180, 640, 1.3], [read, 1300, 600, 1.42], [so3, 1310, 600, 1.44]]);
    const gone = t > vanish;
    const win = pr(t, read - 0.3, read + 0.2, eo);
    return (
      <g>
        <Paint />
        <Place id="lawn" v={v} d={0.8} />
        <Layer v={v}>
          {plinths}
          {/* left: the box vanishes, and every number lands on 5 */}
          {!gone && <Box t={t} x={LX} y={top} s={rise(two - 0.2)} mood="sly" />}
          {gone && <Poof t={t} a={vanish} x={LX} y={top - 70} r={110} c="#fff3c4" />}
          {gone && t < vanish + 1.2 && <Sparks t={t} n={10} x={LX - 160} y={top - 260} w={320} h={240} r={24} c={GOLD} />}
          {gone && <Dust t={t - vanish} n={14} x={LX - 150} y={top - 400} w={300} h={400} r={12} />}
          {['3', '700', '12', '8'].map((n, i) => {
            const a = lands - 0.6 + i * 0.25,
              q = pr(t, a, a + 0.45, ei);
            if (t < a) return null;
            const turned = t > a + 0.5;
            return (
              <g key={i} transform={`translate(${LX - 75 + (i % 2) * 150} ${mix(-200, top - 50 - Math.floor(i / 2) * 110, q)})`}>
                <Big x={0} y={0} s={turned ? 96 : 80} c={turned ? GOLD : '#ffffff'} edge={NAVY}>
                  {turned ? '5' : n}
                </Big>
              </g>
            );
          })}
          {/* right: the box keeps the number, behind a window */}
          <Box t={t} x={RX} y={top} s={rise(two + 0.1)} mood={win > 0.5 ? null : 'happy'} win={win > 0.5 ? '37' : undefined} glow={win * 0.6} />
        </Layer>
        <Motes t={t} n={20} c="#ffffff" r={3.5} o={0.5} />
        {k === 1 && <Flash t={t} a={others} o={0.25} />}
      </g>
    );
  }
  if (k === 2) {
    const v = fly(t, [[so3, 960, 600, 1.18], [letter, 960, 540, 1.3], [only, 980, 540, 1.34]]);
    const [hx0, hy0] = at('mira_reveal', 860, 1060, 1150, 15, 320, true),
      hx = hx0 + 110,
      hy = hy0 + 60;
    const p = pr(t, letter - 0.1, letter + 0.35, back);
    return (
      <g>
        <Paint />
        <Place id="lawn" v={v} d={0.8} />
        <Layer v={v}>
          <g opacity={0.9}>{plinths}</g>
          <Box t={t} x={RX} y={top} s={1} win="37" />
          <Actor t={t} id="mira_reveal" x={860} y={1060} gh={1150} flip mood="happy2" lx={0.7} ly={-0.2} />
          <Glow x={hx} y={hy - 90} r={160} c="#fff2b0" o={p} />
          <Gold x={hx} y={hy - 100} s={160} k={p}>
            x
          </Gold>
        </Layer>
        <Motes t={t} n={20} c="#ffffff" r={3.5} o={0.5} />
        <Flash t={t} a={so3} o={0.25} />
      </g>
    );
  }
  // a little gold arch: a 7 hops through and sparkles; a 9 hops through and the trick breaks
  const v = fly(t, [[only, 1120, 640, 1.22], [luck, 1040, 600, 1.2], [LE(13) + 0.7, 1000, 580, 1.16]]);
  const AX = 1150,
    AY = 1000,
    hopper = (n: string, a: number, ok: boolean) => {
      const q = pr(t, a, a + 1.4, lin);
      if (t < a) return null;
      const x = mix(560, ok ? 1700 : AX + 30, q),
        y = AY - 70 - Math.abs(Math.sin(q * Math.PI * 4)) * 90;
      const fall = !ok && q > 0.9 ? (q - 0.9) * 10 : 0;
      return (
        <g transform={`translate(${x - fall * 60} ${y + fall * 50}) rotate(${-fall * 22})`} opacity={ok ? 1 - cl((q - 0.82) * 7) : 1}>
          <Big x={0} y={0} s={130} c={ok ? GOLD : '#c9d3e6'} edge={NAVY}>
            {n}
          </Big>
        </g>
      );
    };
  const okT = seven + 0.4,
    badT = not + 0.2;
  return (
    <g>
      <Paint />
      <Place id="lawn" v={v} d={0.8} />
      <Layer v={v}>
        <g stroke={NAVY} strokeWidth={6}>
          <ellipse cx={AX} cy={AY + 6} rx={170} ry={22} fill="#2f5a1a" opacity={0.3} stroke="none" />
          <path d={`M${AX - 130} ${AY}V${AY - 220}A130 130 0 0 1 ${AX + 130} ${AY - 220}V${AY}`} fill="none" stroke="#8d5a12" strokeWidth={36} />
          <path d={`M${AX - 130} ${AY}V${AY - 220}A130 130 0 0 1 ${AX + 130} ${AY - 220}V${AY}`} fill="none" stroke="url(#pGoldH)" strokeWidth={24} />
          {[...Array(7)].map((_, i) => (
            <circle key={i} cx={AX + Math.cos(Math.PI + (i / 6) * Math.PI) * 130} cy={AY - 220 + Math.sin(Math.PI + (i / 6) * Math.PI) * 130} r={12} fill={i % 2 ? ROSE : '#fff4c0'} />
          ))}
        </g>
        {hopper('7', seven - 1.0, true)}
        {t > okT && t < okT + 1.2 && <Sparks t={t} n={10} x={AX - 150} y={AY - 400} w={300} h={300} r={24} c={GOLD} />}
        {hopper('9', not - 1.1, false)}
        {t > badT && <Poof t={t} a={badT} x={AX} y={AY - 120} r={130} c="#d6dbe6" />}
        <Cross t={t} a={badT} b={luck - 0.1} x={AX} y={AY - 420} s={80} />
        {t > luck - 0.1 && (
          <g>
            <Glow x={AX - 200} y={420} r={260} c="#fff2b0" o={popIn(t, luck - 0.1)} />
            <Clover x={AX - 200} y={420} s={1.5 * popIn(t, luck - 0.1, 0.45)} a={sn(t, 2) * 8} />
            <Sparks t={t} n={8} x={AX - 420} y={200} w={440} h={420} r={20} c={GOLD} />
          </g>
        )}
      </Layer>
      <Pop t={t} a={luck} x={1340} y={240} s={110} c={GOLD} r={-4}>
        luck!
      </Pop>
      <Motes t={t} n={20} c="#ffffff" r={3.5} o={0.5} />
      <Flash t={t} a={only} o={0.25} />
    </g>
  );
};

/** the last card: the stage stays warm and visible behind it, gold dust keeps drifting */
const EndCard: React.FC<{t: number; a: number; rows: string[]}> = ({t, a, rows}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.5, eo);
  return (
    <g opacity={p}>
      <rect width={1920} height={1080} fill="#fff6e2" opacity={0.5} />
      <g transform={`translate(0 ${(1 - p) * 40})`} strokeLinejoin="round">
        <rect x={236} y={124} width={1448} height={836} rx={40} fill="#3a2410" opacity={0.16} transform="translate(10 14)" />
        <rect x={236} y={124} width={1448} height={836} rx={40} fill="url(#pIvory)" stroke="url(#pGoldH)" strokeWidth={14} />
        <rect x={262} y={150} width={1396} height={784} rx={28} fill="none" stroke={GOLD} strokeWidth={3} opacity={0.7} />
        <rect x={250} y={138} width={1420} height={128} rx={30} fill="#2a4fd0" />
        <rect x={250} y={226} width={1420} height={40} fill="#2a4fd0" />
        <text x={960} y={226} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={70} fill="#ffe48a">
          REMEMBER
        </text>
        <g transform="translate(470 238) scale(.42)">
          <Box t={t} x={0} y={0} shadow={false} mood="happy2" />
        </g>
        <g transform="translate(1450 238) scale(.42)">
          <Box t={t} x={0} y={0} shadow={false} mood="sly" />
        </g>
        {rows.map((r, i) => {
          const q = pr(t, a + 0.5 + i * 0.4, a + 0.9 + i * 0.4, eo);
          return (
            <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
              <circle cx={340} cy={356 + i * 120} r={32} fill="url(#pGold)" stroke={NAVY} strokeWidth={4} />
              <text x={340} y={371 + i * 120} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>
                {i + 1}
              </text>
              <text x={400} y={372 + i * 120} fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY}>
                {r}
              </text>
            </g>
          );
        })}
      </g>
      <Dust t={t} n={18} x={200} y={80} w={1520} h={940} r={9} />
    </g>
  );
};

/* 14  A year later, Bhaskar has a new trick, and a new assistant ... He is going to need one. */
const S14: React.FC<T> = ({t}) => {
  const trick = wd(14, 'trick'),
    and = wd(14, 'and') - 0.15,
    inn = wd(14, 'In') - 0.15,
    pen = wd(14, 'pencil'),
    mira = wd(14, 'Mira') - 0.15,
    smiles = wd(14, 'smiles'),
    k = shot(t, [0, and, inn, mira]);
  if (k === 0) {
    const v = fly(t, [[L(14) - 0.5, 1240, 560, 1.42], [and, 980, 590, 1.34]]);
    return (
      <g>
        <Paint />
        <Place id="lobby" v={v} d={0.5} />
        <Shafts t={t} x={60} o={0.18} a={-18} />
        <Layer v={v}>
          <Poster t={t} x={1130} y={1000} s={0.8} n={t < trick + 0.2 ? 465 : 466} flip={pr(t, trick, trick + 0.4, lin)} duo />
        </Layer>
        <Motes t={t} n={30} c="#fff0c0" r={3.5} o={0.6} />
      </g>
    );
  }
  if (k === 1) {
    const v = fly(t, [[and, 965, 520, 1.3], [inn, 965, 500, 1.5]]);
    return (
      <g>
        <Paint />
        <Place id="ballroom" v={v} d={0.8} />
        <Layer v={v} d={0.8}>
          <Beam x1={965} y1={-60} x2={965} y2={640} w={150} o={0.9} />
          <Actor t={t} id="bhaskar_grand" x={925} y={642} gh={190} mood="happy2" />
          <Actor t={t} id="mira_stand" x={1040} y={642} gh={190} mood="happy" />
          <Confetti t={t} a={wd(14, 'assistant')} x={965} y={300} n={50} v={900} life={3} />
        </Layer>
        <Shafts t={t} x={-40} o={0.14} a={-14} />
        <Flash t={t} a={and} o={0.3} />
      </g>
    );
  }
  if (k === 2) {
    const v = fly(t, [[inn, 500, 760, 1.32], [pen, 380, 740, 1.5], [mira, 360, 740, 1.52]]);
    const reach = pr(t, inn + 0.3, pen - 0.1, eo);
    return (
      <g>
        <Paint />
        <Place id="seats" v={v} d={1} />
        <Layer v={v}>
          <BoyHand x={mix(-300, 150, reach) + sn(t, 1.2) * 6} y={780} s={0.8} a={-14} />
          {t > pen && <Glow x={236} y={640} r={110} c="#fff6c0" o={popIn(t, pen)} />}
          {t > pen && t < pen + 1.4 && <Spark x={236} y={650} r={60 * Math.sin(pr(t, pen, pen + 1.4, lin) * Math.PI)} c="#fff" />}
        </Layer>
        <Motes t={t} n={24} c="#fff0c0" r={3.5} o={0.6} />
        <Flash t={t} a={inn} o={0.3} />
      </g>
    );
  }
  const v = fly(t, [[mira, 1000, 560, 1.1], [smiles, 1080, 490, 1.24], [LE(14), 1070, 490, 1.26], [LE(14) + 6, 990, 520, 1.12]]);
  const sees = wd(14, 'sees'),
    up = pr(t, sees - 0.6, sees, back);
  return (
    <g>
      <Paint />
      <Stage v={v} />
      <Layer v={v} d={0.9}>
        <Beam x1={700} y1={-80} x2={700} y2={1010} w={260} o={0.7} />
        <Beam x1={1240} y1={-80} x2={1240} y2={1010} w={240} o={0.9} />
        <Actor t={t} id="bhaskar_grand" x={720} y={1010} gh={880} mood="happy2" lx={0.5} />
        <Actor t={t} id="mira_stand" x={1240} y={1010} gh={880} mood={t > smiles ? 'happy2' : t > sees ? 'sly' : 'calm'} lx={t > sees ? -0.8 : -0.4} ly={t > sees ? 0.8 : 0.2} />
        <Dust t={t} n={26} x={500} y={0} w={1000} h={1000} r={10} />
      </Layer>
      {/* in the front row, close to the camera, the small boy's hand comes up with his pencil; Mira looks down at it */}
      <g transform={`translate(0 ${(1 - up) * 420})`}>
        <BoyHand x={330 + sn(t, 1.3) * 5} y={880} s={0.85} a={-38} />
        {t > smiles && <Glow x={250} y={690} r={120} c="#fff6c0" o={0.8 * (1 - pr(t, smiles + 1.5, smiles + 3))} />}
        {t > smiles && t < smiles + 1.2 && <Spark x={250} y={690} r={60 * Math.sin(pr(t, smiles, smiles + 1.2, lin) * Math.PI)} c="#fff" />}
      </g>
      <Motes t={t} n={30} c="#fff0c0" r={3.5} o={0.6} />
      <EndCard t={t} a={LE(14) + 1.4} rows={['A letter stands for every number at once.', 'Write each step as an algebraic expression.', '(2x + 10) ÷ 2 − x simplifies to 5.', '10x + 6 keeps x: the number can be read back.', 'Test a trick with a letter, not a few numbers.']} />
      <Flash t={t} a={mira} o={0.3} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'zoom'},
  {C: S2, k: 'dis'},
  {C: S3, k: 'dis'},
  {C: S4, k: 'zoom'},
  {C: S5, k: 'dis'},
  {C: S6, k: 'dis'},
  {C: S7, k: 'zoom'},
  {C: S8, k: 'dis'},
  {C: S9, k: 'dis'},
  {C: S10, k: 'cut'},
  {C: S11, k: 'zoom'},
  {C: S12, k: 'dis'},
  {C: S13, k: 'dis'},
  {C: S14, k: 'zoom'},
];
