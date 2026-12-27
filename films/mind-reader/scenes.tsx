// "How Did She Know Your Number?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Point, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Recap, Spark, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, sweat, wd, type Scene, type View} from '@kit';
import {Actor, Beam, Big, BoyHand, Box, Bubble, Burst, ChairBack, Clover, Crown, Dust, Glove, Gold, Ink, Marble, NAVY, Napkin, Paint, PartyHat, Pencil, Poster, ROSE, RUBY, Samosa, Sketch, Stick, Tile, at, popIn} from './cast';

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
const Lift: React.FC<{o?: number}> = ({o = 1}) => <rect x={-50} y={-50} width={2020} height={1180} fill="#5a4630" opacity={o} style={{mixBlendMode: 'screen'}} />;

/* 0  Nobody has ever caught the Great Bhaskar ... a girl of thirteen has brought a pencil. */
const S0: React.FC<T> = ({t}) => {
  const four = wd(0, 'four'),
    today = wd(0, 'Today') - 0.25,
    front = wd(0, 'front') - 0.25,
    pen = wd(0, 'pencil'),
    k = shot(t, [0, today, front]);
  if (k === 0) {
    const v = fly(t, [[0, 640, 620, 1.32], [four, 980, 580, 1.36], [today, 1160, 560, 1.42]]);
    return (
      <g>
        <Paint />
        <Place id="lobby" v={v} d={0.5} />
        <Shafts t={t} x={60} o={0.18} a={-18} />
        <Layer v={v} d={0.75}>
          <Dust t={t} n={22} x={0} y={200} w={1900} h={800} r={8} />
        </Layer>
        <Layer v={v}>
          <Poster t={t} x={1130} y={1000} s={0.8} n={t < four + 0.2 ? 399 : 400} flip={pr(t, four, four + 0.4, lin)} />
          {t > four + 0.2 && t < four + 1.4 && <Spark x={1294} y={590} r={60 * Math.sin(pr(t, four + 0.2, four + 1.4, lin) * Math.PI)} c="#fff" />}
          {t > wd(0, 'caught') && t < wd(0, 'caught') + 1 && <Spark x={1380} y={680} r={44 * Math.sin(pr(t, wd(0, 'caught'), wd(0, 'caught') + 1, lin) * Math.PI)} c="#fff6c0" />}
        </Layer>
        <Motes t={t} n={30} c="#fff0c0" r={3.5} o={0.6} />
      </g>
    );
  }
  if (k === 1) {
    const v = fly(t, [[today, 960, 600, 1.1], [front, 965, 520, 1.5]]);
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
  const v = fly(t, [[front, 760, 640, 1.12], [pen - 0.3, 600, 600, 1.34], [pen + 0.4, 520, 610, 1.5], [LE(0) + 1, 510, 600, 1.52]]);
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
        <Place id="stage" v={v} d={0.9} />
        <Lift />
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
        <Place id="stage" v={v} d={0.9} />
        <Lift />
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
    const ox = 1190,
      oy = 300,
      split = pr(t, wd(1, 'Double'), wd(1, 'Double') + 0.5, back),
      tens = (i: number) => popIn(t, add + 0.25 + i * 0.07),
      half = pr(t, halve + 0.1, halve + 0.7, eio),
      gone = pr(t, away, away + 0.5, ei);
    return (
      <g>
        <Paint />
        <Place id="stage" v={v} d={0.9} />
        <Lift />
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
      <Place id="stage" v={v} d={0.9} />
        <Lift />
      <Layer v={v} d={0.9}>
        <Beam x1={BX} y1={-80} x2={BX} y2={BY} w={320} o={0.9} />
        <Burst t={t} x={BX + 430} y={330} p={pr(t, five, five + 0.6)} r={600} />
        <Actor t={t} id="bhaskar_grand" x={BX} y={BY} gh={GH} mood={t > five ? 'laugh' : 'sly'} />
        <Big x={BX + 430} y={330 - (1 - p) * 120} s={260} c={GOLD} edge={NAVY} k={p}>
          5
        </Big>
      </Layer>
      <Confetti t={t} a={five + 0.1} x={BX + 430} y={330} n={70} v={1300} life={3} />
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
              {g700 > 0 && <path d="M-80 30L80 -20" stroke={RUBY} strokeWidth={10} strokeLinecap="round" opacity={1 - pr(t, pride + 0.3, pride + 0.5)} strokeDasharray={`${180 * g700} 200`} />}
              {t > pride + 0.3 && five()}
              <Crown x={50} y={-62} s={1} a={14 + sn(t, 1.5) * 4} />
            </g>
          ), 1680, 640, 92)}
          {t > seven && t < pride + 0.6 && (
            <Txt x={1500} y={330} s={60} c={RUBY} o={1 - pr(t, pride, pride + 0.6)}>
              {'700!'}
            </Txt>
          )}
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
                  <Txt x={0} y={30} s={i === 1 ? 64 : 84} c={flipQ > 0.5 ? NAVY : '#5a6aa8'}>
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
  const v = fly(t, [[but, 520, 600, 1.2], [nobody, 500, 520, 1.42], [LE(3) + 0.7, 490, 500, 1.5]]);
  return (
    <g>
      <Paint />
      <Place id="seats" v={v} d={0.6} />
      <Layer v={v}>
        <Actor t={t} id="mira_sit" x={MX} y={MY} gh={GH} mood={t > nobody ? 'worry' : 'calm'} lx={t > nobody ? 0.2 : 0.7} ly={0.1} />
        {[[860, 230], [1060, 420], [820, 610], [140, 180], [1160, 170]].map(([x, y], i) => {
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
      lid = t < close ? 170 : mix(170, 0, pr(t, close, close + 0.25, ei)),
      orbY = t < close ? mix(420, 760, pr(t, box + 0.3, close, eio)) : 900;
    const v = knock(knock(fly(t, [[L(4) - 0.5, 960, 620, 1.2], [close, 960, 680, 1.36], [mira, 1000, 660, 1.48]]), t, box + 0.35, 12), t, close + 0.25, 8);
    return (
      <g>
        <Paint />
        <Velvet t={t} v={v}>
          {t < close + 0.2 && (
            <g>
              <Glow x={960} y={orbY} r={120} c="#ffe48a" o={0.9} />
              <circle cx={960} cy={orbY} r={42} fill="#fff6d0" stroke="#c98a10" strokeWidth={5} />
              <Txt x={960} y={orbY + 18} s={52} c="#c98a10">
                ?
              </Txt>
            </g>
          )}
          <Box t={t} x={960} y={mix(-200, VY, drop)} s={1.7} lift={lid} mood={t > know ? 'sly' : t > close + 0.3 ? 'calm' : null} lx={t > know ? 0.8 * sn(t, 1.6) : 0} sq={t > box + 0.35 ? Math.max(0, 1 - (t - box - 0.35) * 4) * 0.8 : 0} />
          {t > box + 0.3 && <Poof t={t} a={box + 0.3} x={960} y={VY} r={220} c="#c9d6ff" />}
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
          <Pencil x={1330 + mix(-96, 96, cl(p * 2.2)) * (p < 0.45 ? 1 : -1 + 2 * cl((p - 0.45) * 3))} y={640 - mix(0, 150, cl(p * 1.4 - 0.2))} a={-60} />
        </Layer>
        <Flash t={t} a={mira} />
      </g>
    );
  }
  const v = fly(t, [[that, 980, 720, 1.4], [every, 960, 660, 1.15], [LE(4) + 0.7, 960, 620, 1.04]]);
  const ns = ['3', '700', '12', '59', '−4', '1,000', '8', '7½', '41', '0'];
  return (
    <g>
      <Paint />
      <Velvet t={t} v={v}>
        <Box t={t} x={960} y={VY} s={1.7} lift={t > every - 0.2 ? 40 + sn(t, 0.5) * 8 : 0} mood="happy2" glow={pr(t, every, every + 1.5) * 0.9} />
        {ns.map((n, i) => {
          const g = (i / ns.length) * Math.PI * 2 + 0.3,
            a = every - 0.1 + i * 0.16,
            q = pr(t, a, a + 0.8, ei);
          return q <= 0 || q >= 1 ? null : (
            <g key={i} transform={`translate(${mix(960 + Math.cos(g) * 1100, 960, q)} ${mix(560 + Math.sin(g) * 620, VY - 240, q)}) scale(${mix(1.3, 0.3, q)})`}>
              <Big x={0} y={0} s={90} c={GOLD} edge={NAVY}>
                {n}
              </Big>
            </g>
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
  const AX = 380,
    GX = 660,
    mx = (g: number, i: number) => AX + 170 + g * GX + i * 74,
    rollIn = (j: number) => pr(t, add + 0.2 + j * 0.09, add + 0.75 + j * 0.09, eo),
    boxX = (g: number) => mix(AX + 300, AX + g * GX, split);
  const scene = (v: View) => (
    <Velvet t={t} v={v}>
      {away < 1 && (
        <g transform={`translate(${away * 900} 0)`} opacity={1 - away * 0.6}>
          {split > 0 && <Box t={t} x={boxX(1)} y={VY} s={0.95} mood="happy" lx={0.5} o={cl(split * 3)} />}
          {[0, 1, 2, 3, 4].map((i) => {
            const q = rollIn(5 + i);
            return q > 0 ? <Marble key={i} x={mix(2300, mx(1, i), q)} y={VY - 30} r={30} c={i} spin={(1 - q) * 900} /> : null;
          })}
        </g>
      )}
      <Box t={t} x={boxX(0)} y={VY - up * 900} s={0.95} mood={t > thebox ? 'shock' : 'happy'} lx={t > thebox ? 0.9 : 0.3} a={up * -10} shadow={up < 0.05} />
      {[0, 1, 2, 3, 4].map((i) => {
        const q = rollIn(i);
        return q > 0 ? <Marble key={i} x={mix(2300, mx(0, i), q)} y={VY - 30} r={30} c={i} spin={(1 - q) * 900} gleam={t > five2 ? 0.6 + 0.3 * sn(t, 0.8, i * 0.2) : 0} /> : null;
      })}
      {/* the cut: a gold line between the halves */}
      {cut > 0 && away < 1 && <path d={`M${AX + GX - 110} ${VY + 60}V${VY + 60 - cut * 330}`} stroke={GOLD} strokeWidth={12} strokeLinecap="round" opacity={1 - away} />}
      {cut > 0 && away < 0.5 && <Spark x={AX + GX - 110} y={VY + 60 - cut * 330} r={40} c="#fff" />}
      {t > lift - 0.4 && <Glove x={boxX(0) + 10} y={mix(-300, VY - (BH_ * 0.95 + 50), grab) - up * 900} s={0.9} />}
    </Velvet>
  );
  const tag = (
    <Pop t={t} a={lt} x={960} y={150} s={120} c={GOLD}>
      {label}
    </Pop>
  );
  if (k === 0) {
    const v = fly(t, [[L(5) - 0.5, 760, 780, 1.32], [add, 960, 790, 1.24], [halve, 960, 790, 1.22], [halve + 1.3, 720, 790, 1.3], [now, 680, 790, 1.32]]);
    return (
      <g>
        <Paint />
        {scene(v)}
        {tag}
      </g>
    );
  }
  if (k === 1) {
    const v = fly(t, [[now, 520, 740, 1.5], [lift, 560, 700, 1.42], [five2, 600, 700, 1.3], [always, 620, 700, 1.28]]);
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
  const v = fly(t, [[always, 700, 820, 1.55], [LE(5) + 0.7, 740, 800, 1.5]]);
  return (
    <g>
      <Paint />
      <Velvet t={t} v={v}>
        <Burst t={t} x={mx(0, 2)} y={VY - 40} p={pr(t, always, always + 0.8)} r={500} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Marble key={i} x={mx(0, i)} y={VY - 30} r={30} c={i} gleam={0.7 + 0.3 * sn(t, 0.8, i * 0.2)} />
        ))}
        <Sparks t={t} n={8} x={mx(0, 0) - 40} y={VY - 110} w={380} h={110} r={18} />
      </Velvet>
      <Pop t={t} a={always} x={960} y={220} s={130} c={GOLD}>
        5
      </Pop>
      <Flash t={t} a={always} o={0.35} />
    </g>
  );
};
const BH_ = 130;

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
            <Ink x={380} y={760} s={100} p={pr(t, wd(6, 'is') - 0.1, five1 + 0.3, lin)} w={380} id="eq">
              = x + 5
            </Ink>
            {t > five1 + 0.3 && <path d={`M440 ${790}Q560 ${806} ${700} 788`} stroke={RUBY} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={`${300 * pr(t, five1 + 0.3, five1 + 0.7)} 400`} />}
            <Pencil x={t < halved ? mix(380, 760, pr(t, two - 0.1, ten + 0.3, lin)) : t < plus2 - 0.3 ? 600 : mix(400, 760, pr(t, plus2 - 0.4, five1 + 0.3, lin))} y={t < halved ? 430 : t < plus2 - 0.3 ? 570 : 750} a={-62} s={1.05} />
          </Layer>
        </g>
        <Flash t={t} a={so} o={0.3} />
      </g>
    );
  }
  // the right page: x + 5 - x, the two x's cancel, = 5
  const v = fly(t, [[take, 1360, 470, 1.42], [get, 1360, 480, 1.38], [alg, 1350, 560, 1.22], [LE(6) + 0.7, 1350, 540, 1.26]]);
  const glow = pr(t, xt, xt + 0.3),
    strike = pr(t, get - 0.1, get + 0.3, eo),
    eq = pr(t, five2 - 0.4, five2 + 0.1, lin),
    Y = 430;
  return (
    <g>
      <Paint />
      <Place id="page" v={v} d={1} />
      <Layer v={v}>
        <Glow x={1150} y={Y - 30} r={90} c="#ffe48a" o={glow * (1 - strike * 0.6)} />
        <Glow x={1410} y={Y - 30} r={90} c="#ffe48a" o={glow * (1 - strike * 0.6)} />
        <Txt x={1150} y={Y} s={92} c={C}>
          x
        </Txt>
        <Txt x={1262} y={Y} s={92} c={C}>
          + 5
        </Txt>
        <g transform={`translate(1404 ${Y}) scale(${popIn(t, take + 0.15)})`}>
          <Txt x={0} y={0} s={92} c={C}>
            − x
          </Txt>
        </g>
        {strike > 0 && (
          <g stroke={RUBY} strokeWidth={9} strokeLinecap="round">
            <path d={`M1124 ${Y - 8}L${1124 + 56 * strike} ${Y - 60}`} />
            <path d={`M1405 ${Y - 8}L${1405 + 50 * strike} ${Y - 60}`} />
          </g>
        )}
        {strike > 0.5 && <Sparks t={t} n={5} x={1060} y={Y - 120} w={400} h={120} r={18} c={GOLD} />}
        <Burst t={t} x={1565} y={Y - 30} p={pr(t, simp, simp + 0.6)} r={340} />
        <Ink x={1488} y={Y} s={92} p={eq} w={140} id="eq5" c={RUBY}>
          = 5
        </Ink>
        <Pencil x={t < take + 0.4 ? 1430 : t < five2 - 0.4 ? 1380 : mix(1470, 1620, eq)} y={Y - 20 + sn(t, 0.2) * 10} a={-62} s={1.05} o={1 - pr(t, simp - 0.3, simp)} />
      </Layer>
      <Point t={t} a={alg} b={simp + 1.5} x={1280} y={500} dy={170} s={44}>
        algebraic expression
      </Point>
      <Pop t={t} a={simp} x={1340} y={950} s={100} c={GOLD} r={-3}>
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
    const v = fly(t, [[L(7) - 0.5, 1100, 760, 1.3], [minus, 1450, 700, 1.46], [crore + 0.35, 1500, 680, 1.5]]);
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
          <g transform={`translate(${mix(1600, 1500, fly2)} ${mix(470, 560, fly2)}) scale(${1 + fly2 * 3})`} opacity={1 - fly2 * 0.3}>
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
          <Box t={t} x={BX} y={VY - 80} s={1.4} lift={t < land ? 60 : mix(60, 0, pr(t, land, land + 0.15))} mood={t > end ? 'happy2' : t > land ? 'shock' : 'sly'} sq={t > land ? Math.max(0, 1 - (t - land) * 4) : 0} />
          {fall < 1 && (
            <g transform={`translate(${sethi ? BX : mix(-200, BX, pr(t, start, land - 0.3, eo))} ${mix(sethi ? -200 : 380, VY - 280, fall)}) scale(${1 - fall * 0.6})`}>
              <Big x={0} y={0} s={sethi ? 100 : 130} c={sethi ? RUBY : GOLD} edge={NAVY}>
                {vals[0]}
              </Big>
              {!sethi && <Crown x={70} y={-90} s={1.3} a={16} />}
            </g>
          )}
          {t > land && <Poof t={t} a={land} x={BX} y={VY - 300} r={200} c="#fff2b0" />}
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
  return (
    <g>
      <Paint />
      <Velvet t={t} v={v}>
        <Burst t={t} x={BX} y={VY - 150} p={pr(t, every, every + 0.8)} r={560} />
        <Box t={t} x={BX} y={VY - 40} s={1.4} lift={t > every - 0.3 ? 70 : shrug * 30} tilt={shrug * -12} sq={-shrug * 0.6} mood={t > every ? 'happy2' : 'sly'} lx={shrug ? 0.8 : 0} glow={pr(t, every, every + 1) * 0.9} />
        {t > every - 0.3 &&
          [...Array(14)].map((_, i) => {
            // a queue that walks from the right, hops up and drops in through the open lid
            const q = (t - every + 0.3) * 0.55 - i * 0.16;
            if (q < 0 || q > 1) return null;
            const x = mix(2100, BX + 20, cl(q / 0.85)),
              hop = q > 0.85 ? (q - 0.85) / 0.15 : 0,
              y = VY + 60 - Math.abs(Math.sin(q * 30)) * 30 - Math.sin(hop * Math.PI) * 260 + hop * 120;
            return (
              <Big key={i} x={x} y={y} s={70} c={GOLD} edge={NAVY} k={1 - hop * 0.7}>
                {Q[i % Q.length]}
              </Big>
            );
          })}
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
        <Place id="stage" v={v} d={0.9} />
        <Lift />
        <Layer v={v} d={0.9}>
          <Beam x1={820} y1={-80} x2={820} y2={1010} w={300} o={0.85} />
          <Actor t={t} id="bhaskar_mind" x={820} y={1010} gh={860} shut={open ? 0 : 1} mood={open ? 'shock' : 'calm'} lx={0.9} ly={0.3} />
          {open && <Spark x={1500} y={560} r={70 * Math.sin(pr(t, notice, notice + 0.8, lin) * Math.PI)} c="#fff" />}
          {open && <Glow x={1500} y={560} r={160} c="#fff6c0" o={1 - pr(t, notice + 0.4, notice + 1.2)} />}
        </Layer>
        <Pop t={t} a={notice + 0.1} x={1240} y={210} s={120} c={RUBY} r={6}>
          !
        </Pop>
      </g>
    );
  }
  if (k === 1) {
    const v = fly(t, [[perhaps, 900, 560, 1.12], [young, 960, 540, 1.06], [four, 1060, 540, 1.1]]);
    const sw = pr(t, young, four, eio);
    return (
      <g>
        <Paint />
        <Place id="stage" v={v} d={0.9} />
        <Lift />
        <Layer v={v} d={0.9}>
          <Beam x1={900} y1={-80} x2={mix(900, 2400, sw)} y2={1010} w={300} o={0.85} />
          <Actor t={t} id="bhaskar_grand" x={900} y={1010} gh={860} mood="sly" lx={0.8} />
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
          {[...Array(12)].map((_, i) => {
            const x = 300 + i * 140 + (i % 2) * 30,
              y = 520 + (i % 3) * 60;
            return (
              <Bubble key={i} t={t} x={x} y={y} r={38} p={popIn(t, four + 0.3 + i * 0.07)} seed={i}>
                <Txt x={0} y={22} s={60} c={RUBY}>
                  !
                </Txt>
              </Bubble>
            );
          })}
        </Layer>
        <Layer v={v} d={1.5}>
          {[...Array(9)].map((_, i) => (
            <ChairBack key={i} x={-60 + i * 260} y={1260} s={1.25} turn={pr(t, four + i * 0.1, four + 0.5 + i * 0.1, eio)} />
          ))}
        </Layer>
        <Flash t={t} a={four} o={0.3} />
      </g>
    );
  }
  if (k === 3) {
    const v = fly(t, [[mira, 520, 640, 1.18], [sam, 480, 560, 1.36]]);
    const rise = pr(t, wd(8, 'stands') - 0.1, wd(8, 'stands') + 0.45, back);
    return (
      <g>
        <Paint />
        <Place id="seats" v={v} d={0.7} />
        <Layer v={v}>
          <Beam x1={900} y1={-100} x2={MX} y2={MY} w={240} o={0.9} />
          <Actor t={t} id="mira_stand" x={MX} y={MY + (1 - rise) * 260} gh={1250} mood="calm" lx={0.3} sh={rise} />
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
    const v = fly(t, [[L(9) - 0.5, 960, 560, 1.1], [whole, 900, 520, 1.18], [mult, 880, 520, 1.2]]);
    const [hx, hy] = at('mira_stand', 600, 1010, 1100, 66, 240);
    return (
      <g>
        <Paint />
        <Place id="stage" v={v} d={0.9} />
        <Lift />
        <Layer v={v} d={0.9}>
          <Beam x1={600} y1={-80} x2={600} y2={1010} w={240} o={0.8} />
          <Beam x1={1250} y1={-80} x2={1250} y2={1010} w={260} o={0.6} />
          <Actor t={t} id="mira_stand" x={600} y={1010} gh={1100} mood="happy2" lx={0.6} />
          <Actor t={t} id="bhaskar_mind" x={1250} y={1010} gh={1100} flip shut={t > whole ? 1 : 0} lx={-0.8} />
          <g transform={`translate(${hx} ${hy - 30 + sn(t, 1.4) * 8})`}>
            <Box t={t} x={0} y={0} s={0.72 * popIn(t, safe - 0.3)} mood="happy" shadow={false} glow={0.6} />
          </g>
          <Bubble t={t} x={980} y={200} r={110} p={popIn(t, whole)} tx={1110} ty={330} seed={1}>
            <Box t={t} x={0} y={50} s={0.55} q shadow={false} />
          </Bubble>
        </Layer>
        <Pop t={t} a={whole} x={960} y={950} s={84} c={GOLD} r={-3}>
          a whole number
        </Pop>
      </g>
    );
  }
  if (k === 1) {
    const v = fly(t, [[mult, 900, 560, 1.22], [dbl, 960, 600, 1.16], [what, 960, 620, 1.12]]);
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
    const busy = t < three ? [520 + cl((t - five) / 0.6) * 600, 520] : t < dbl ? [1330 + cl((t - three) / 0.6) * 184, 500] : [mix(500, 1500, dp), 780];
    return (
      <g>
        <Paint />
        <Place id="page" v={v} d={1} />
        <Layer v={v}>
          <Napkin x={960} y={600} w={1260} h={760} a={-2} p={popIn(t, mult - 0.1)} />
          <g transform="rotate(-2 960 600)">
            {row(-90, 1, 'a')}
            {dp > 0 && row(150 * dp + 0 - 90 + 90 * dp, dp, 'b')}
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
  const v = fly(t, [[what, 1100, 520, 1.12], [get, 850, 440, 1.32], [LE(9) + 0.7, 820, 430, 1.36]]);
  return (
    <g>
      <Paint />
      <Place id="stage" v={v} d={0.9} />
      <Lift />
      <Layer v={v} d={0.9}>
        <Beam x1={600} y1={-80} x2={600} y2={1010} w={260} o={0.7} />
        <Beam x1={1360} y1={-80} x2={1360} y2={1010} w={240} o={0.8} />
        <Actor t={t} id="bhaskar_mind" x={600} y={1010} gh={1100} shut={0} mood="worry" lx={0.9} />
        <Actor t={t} id="mira_reveal" x={1360} y={1010} gh={1100} mood="sly" lx={-0.8} />
      </Layer>
      <Pop t={t} a={get} x={980} y={180} s={130} c={ROSE}>
        ?
      </Pop>
      <Flash t={t} a={what} o={0.35} />
    </g>
  );
};

const STUB: React.FC<T> = ({t}) => <S9 t={t} />;
export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [GOLD, 960, 540]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#ffffff', 960, 400]},
  {C: S4, k: 'zoom'},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#ffffff', 1330, 560]},
  {C: S7, k: 'zoom'},
  {C: S8, from: [GOLD, 820, 300]},
  {C: S9, k: 'dis'},
  {C: STUB},
  {C: STUB},
  {C: STUB},
  {C: STUB},
  {C: STUB},
];
