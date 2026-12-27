import React from 'react';
import {Clouds, Confetti, Cross, Glow, L, Motes, Pic, Poof, Pop, Recap, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type P, type Scene} from '@kit';
import {
  ANG, Actor, AirRows, Audience, Bag, Balloon, Bit, BlueLamp, CakeTable, Cup, Dog, Frame, G, Garland, Gift, Goat, Graph, Guest, Home, Ladder, MARI, Mic, Mouse, Nani, Note, OUT, Oval, OvalNani, OvalParty, OvalTara, PATH, PURPLE, Paint, Pigeon, ROSE, SEA, Samosa, Say, Scrap, Shade, Shots, Span, Stage, Swarm, Vacuum, Ways, along, bit, crowd, flatWay, popIn, px, ray, relay, show, spot, swing,
} from './cast';

type S = React.FC<{t: number}>;
/** big words in a strong colour with a white edge */
const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = (p) => <Pop {...p} c={p.c || PURPLE} edge="#ffffff" />;
/** a small beat: 1 at the moment a, gone after d */
const beat = (t: number, a: number, d = 0.4) => (t < a || t > a + d ? 0 : 1 - (t - a) / d);
const line = (a: P, b: P, p: number): P => [mix(a[0], b[0], p), mix(a[1], b[1], p)];

/* ---- the rooms, dressed for the party ---- */
const Hearth: React.FC<{t: number}> = ({t}) => (
  <g>
    <Garland t={t} x0={1010} y0={120} x1={1440} y1={120} sag={80} s={1.7} tail={150} seed={0.1} />
    <Garland t={t} x0={1440} y0={120} x1={1880} y1={120} sag={80} s={1.7} tail={150} seed={0.5} />
    <Frame x={1220} y={440} w={250} h={320} id="fr1" bg="#f6d9e2">
      <Actor t={t} id="uncle" x={0} y={440} gh={500} mood="happy" />
    </Frame>
    <Frame x={1650} y={440} w={250} h={320} id="fr2" bg="#cfe9f5">
      <Actor t={t} id="taraears" x={0} y={560} gh={680} mood="laugh" />
    </Frame>
    <Balloon t={t} x={1390} y={360} s={0.9} c={0} seed={0.1} len={560} />
    <Balloon t={t} x={1470} y={300} s={1} c={1} seed={0.5} len={600} />
    <Balloon t={t} x={1530} y={400} s={0.85} c={2} seed={0.8} len={560} />
  </g>
);
const Arcade: React.FC<{t: number; cake?: boolean}> = ({t, cake = true}) => (
  <g>
    <Hearth t={t} />
    {cake && <CakeTable t={t} x={1690} y={985} s={0.8} />}
    <Gift x={1130} y={935} w={120} h={104} c={2} />
    <Gift x={1235} y={948} w={96} h={76} c={1} />
    <Gift x={1150} y={832} w={76} h={56} c={0} />
  </g>
);
const NANI: P = [1300, 1012];
const Bay: React.FC<{t: number; years?: boolean}> = ({t, years}) => (
  <g>
    <Frame x={390} y={420} w={330} h={420} id="frn" bg="#ffe9c9">
      <Actor t={0.1} id="nanisit" x={40} y={655} gh={920} mood="happy2" />
    </Frame>
    <Garland t={t} x0={206} y0={186} x1={574} y1={186} sag={34} s={1.5} tail={130} seed={0.3} />
    {[0, 1].map((i) => (
      <Balloon key={i} t={t} x={i ? 655 : 125} y={330} s={(years === undefined ? 1 : popIn(t, wd(1, 'seventy') - 0.15 + i * 0.12, 0.5)) * 1.15 + 0.001} c={i ? 1 : 0} seed={i * 0.4} len={480}>
        <Txt x={0} y={14} s={66} c="#fff">
          {i ? '0' : '7'}
        </Txt>
      </Balloon>
    ))}
    <Gift x={215} y={985} w={150} h={126} c={0} />
    <Gift x={345} y={1000} w={116} h={92} c={3} />
    <Gift x={205} y={860} w={98} h={70} c={2} />
    <Gift x={470} y={1010} w={92} h={74} c={1} />
  </g>
);
/** the hall, with the uncle in the middle, always busy with flowers */
const Uncle: React.FC<{t: number; x?: number; y?: number; gh?: number; mood?: any; a?: number}> = ({t, x = 960, y = 960, gh = 300, mood = 'happy2', a = 0}) => {
  const h = gh * 0.52,
    l = spot('uncle', x, y - h, gh, 75, 60),
    r = spot('uncle', x, y - h, gh, 604, 60);
  return (
    <g>
      <Shade x={x} y={y} w={gh * 0.4} />
      <Ladder x={x} y={y} h={h} w={gh * 0.34} />
      <Garland t={t} x0={l[0] - gh * 0.62} y0={l[1] - gh * 0.1} x1={l[0]} y1={l[1]} sag={gh * 0.13} s={gh / 260} />
      <Garland t={t} x0={r[0]} y0={r[1]} x1={r[0] + gh * 0.62} y1={r[1] - gh * 0.1} sag={gh * 0.13} s={gh / 260} />
      <Garland t={t} x0={l[0]} y0={l[1]} x1={r[0]} y1={r[1]} sag={-gh * 0.05} s={gh / 260} />
      <Actor t={t} id="uncle" x={x} y={y - h} gh={gh} mood={mood} a={a + sn(t, 1.7) * 1.2} />
    </g>
  );
};
/** twenty metres of tape along the floor */
const Tape: React.FC<{t: number; a: number; d: number; x0?: number; x1?: number; y?: number; label?: number}> = ({t, a, d, x0 = 250, x1 = 1620, y = 1030, label = 52}) => {
  const p = pr(t, a, a + d, eio),
    X = mix(x0, x1, p);
  if (p <= 0) return null;
  return (
    <g>
      <path d={`M${x0} ${y}H${X}`} stroke={OUT} strokeWidth={26} />
      <path d={`M${x0} ${y}H${X}`} stroke="#ffd84a" strokeWidth={18} />
      {[...Array(21)].map((_, i) => {
        const x = mix(x0, x1, i / 20);
        return x > X ? null : <path key={i} d={`M${x} ${y - 9}v${i % 5 ? 9 : 18}`} stroke={OUT} strokeWidth={4} />;
      })}
      <path d={`M${x0} ${y - 22}V${y + 22}`} stroke={OUT} strokeWidth={9} />
      <g transform={`translate(${X} ${y - 8})`} stroke={OUT} strokeWidth={5}>
        <rect x={-10} y={-30} width={64} height={52} rx={14} fill="url(#lPurple)" />
        <circle cx={22} cy={-4} r={13} fill="url(#lGold)" transform={`rotate(${p * 1400} 22 -4)`} />
      </g>
      {label && (
        <g transform={`translate(${X - 70} ${y + label})`}>
          <rect x={-62} y={-36} width={124} height={66} rx={20} fill="#fff" stroke={OUT} strokeWidth={5} />
          <Txt x={0} y={14} s={44} c={ROSE}>
            {`${Math.round(p * 20)} m`}
          </Txt>
        </g>
      )}
    </g>
  );
};
const WORDS = ['NANI', 'SINGS', 'LIKE', 'A', 'GOAT'];

/* 0 -- five words to a brother; twenty metres away a cup goes down */
const S0: S = ({t}) => {
  const T0 = wd(0, 'Twenty') - 0.12,
    T1 = wd(0, 'one') - 0.1,
    five = wd(0, 'five'),
    down = wd(0, 'puts');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s0"
        list={[
          [
            0,
            () => {
              const v = fly(t, [[0, 900, 560, 1.32], [T0, 990, 520, 1.16]]);
              return (
                <Stage id="arcade" v={v}>
                  <Arcade t={t} />
                  <Actor t={t} id="tarawhisper" x={690} y={1240} gh={860} mood="sly" />
                  <Actor t={t} id="brother" x={1235} y={1250} gh={860} mood={t > wd(0, 'brother') ? 'shock' : 'calm'} lx={-0.5} a={-4 * pr(t, 1.3, 1.8)} />
                  {WORDS.map((w, i) => {
                    const a = five - 0.1 + i * 0.16,
                      p = pr(t, a, a + 0.5, eo),
                      home: P = [640 + i * 158, 205 - Math.sin((i / 4) * Math.PI) * 60],
                      [x, y] = line([890, 485], home, p);
                    return p <= 0 ? null : (
                      <g key={w}>
                        <Scrap x={x} y={y + sn(t, 1.9, i * 0.2) * 6} s={mix(0.4, 1.9, p)} a={sn(t, 2.3, i * 0.3) * 7 + (1 - p) * 60}>
                          ?
                        </Scrap>
                      </g>
                    );
                  })}
                </Stage>
              );
            },
          ],
          [
            T0,
            () => {
              const v = fly(t, [[T0, 380, 760, 1.5], [T0 + 0.5, 460, 740, 1.4], [wd(0, 'quiet'), 1500, 720, 1.3], [T1 + 0.5, 1560, 740, 1.36]]);
              return (
                <Stage id="hall" v={v}>
                  <Uncle t={t} y={985} gh={330} />
                  <Shade x={300} y={985} w={90} />
                  <Actor t={t} id="tarawhisper" x={250} y={985} gh={330} />
                  <Actor t={t} id="brother" x={450} y={985} gh={330} mood="shock" />
                  <Nani t={t} x={1690} y={985} gh={330} mood="calm" />
                  <Tape t={t} a={T0 + 0.35} d={2} />
                </Stage>
              );
            },
          ],
          [
            T1,
            () => {
              const v = fly(t, [[T1, 1190, 640, 1.2], [down, 1180, 600, 1.36], [L(1), 1240, 520, 1.62]]),
                cup = pr(t, down - 0.05, wd(0, 'tea') + 0.05, eio),
                heard = t > wd(0, 'hear') + 0.1;
              return (
                <Stage id="bay" v={v}>
                  <Bay t={t} />
                  <Nani t={t} x={NANI[0]} y={NANI[1]} gh={760} mood={cup > 0.98 ? 'sly' : heard ? 'shock' : 'calm'} lx={heard ? -0.8 : -0.1} cup={cup} sip={(1 - pr(t, wd(0, 'hear') - 0.4, wd(0, 'hear'))) * 0.6} dog={{look: heard ? -1 : 0.4, mood: t > wd(0, 'person') + 0.2 ? 'wow' : 'nap'}} bag={{}} />
                  {[0, 1, 2, 3, 4].map((i) => {
                    const a = wd(0, 'never') + i * 0.12,
                      p = pr(t, a, a + 0.75, ei);
                    if (t < a || p >= 1) return null;
                    const [x, y] = line([760 + i * 190, 60], [1378, 470], p);
                    return <Scrap key={i} x={x} y={y} s={mix(1.1, 0.3, p)} a={p * 300 + i * 50} />;
                  })}
                  <Glow x={1375} y={470} r={110} c="#ffd84a" o={beat(t, wd(0, 'hear') + 0.15, 0.9)} />
                </Stage>
              );
            },
          ],
        ]}
      />
    </g>
  );
};

/* 1 -- the five words, the grandmother, the concert */
const S1: S = ({t}) => {
  const on = [wd(1, 'Nani'), wd(1, 'sings'), wd(1, 'like'), wd(1, 'a'), wd(1, 'goat')],
    T1 = wd(1, 'Nani', 2) - 0.12,
    T2 = wd(1, 'one') - 0.2,
    X = [330, 700, 1055, 1300, 1560];
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s1"
        list={[
          [
            0,
            () => {
              const up = popIn(t, on[4] - 0.08, 0.5),
                bow = Math.sin(cl((t - on[4] - 0.45) / 0.5) * Math.PI);
              return (
                <Stage id="hall" v={knock(fly(t, [[L(1) - 0.32, 960, 470, 1.25], [T1, 960, 520, 1.1]]), t, on[4], 14)}>
                  <Motes t={t} n={16} c="#ffd84a" />
                  <Shade x={430} y={1050} w={120} />
                  <Shade x={740} y={1050} w={110} />
                  <Actor t={t} id="tarawhisper" x={390} y={1060} gh={620} mood="sly" />
                  <Actor t={t} id="brother" x={760} y={1060} gh={620} mood={t > on[4] ? 'laugh' : t > on[1] ? 'happy' : 'shock'} lx={-0.6} a={t > on[4] ? sn(t, 0.4) * 1.5 : 0} />
                  {up > 0 && <Goat t={t} x={1290} y={1040 + (1 - up) * 700} s={1.05} bow={bow * 0.7} open={bow > 0.2 ? 0 : 0.8 * Math.abs(sn(t, 0.5))} />}
                  {WORDS.map((w, i) => {
                    const k = cl((t - on[i] + 0.1) / 0.24),
                      open = k > 0.5,
                      sq = Math.abs(1 - 2 * k),
                      s = open ? 1.75 : 2.2;
                    return (
                      <g key={w} transform={`translate(${X[i]} ${180 + sn(t, 2.1, i * 0.2) * 8 - beat(t, on[i], 0.3) * 40}) scale(${s * Math.max(0.04, sq)} ${s})`}>
                        <Scrap x={0} y={0} a={sn(t, 2.7, i * 0.3) * 3}>
                          {open ? w : '?'}
                        </Scrap>
                      </g>
                    );
                  })}
                </Stage>
              );
            },
          ],
          [
            T1,
            () => {
              const v = fly(t, [[T1, 450, 430, 1.6], [wd(1, 'seventy') + 0.3, 520, 450, 1.42], [T2, 1130, 600, 1.2]]);
              return (
                <Stage id="bay" v={v}>
                  <Bay t={t} years />
                  <Nani t={t} x={NANI[0]} y={NANI[1]} gh={760} mood="happy2" cup={1} dog={{look: -0.4}} bag={{}} />
                  <Confetti t={t} a={wd(1, 'seventy') + 0.05} x={390} y={500} n={34} />
                </Stage>
              );
            },
          ],
          [
            T2,
            () => {
              const h = wd(1, 'two') - 0.55;
              return (
                <Stage id="hall" v={fly(t, [[T2, 960, 680, 1.45], [h, 960, 680, 1.3], [L(2), 960, 580, 1.06]])}>
                  <g stroke={OUT} strokeWidth={5}>
                    <ellipse cx={960} cy={922} rx={340} ry={32} fill="url(#lGold)" />
                    <ellipse cx={960} cy={900} rx={340} ry={32} fill="url(#lPurple)" />
                  </g>
                  <Nani t={t} x={990} y={902} gh={450} pose="sing" mood={t > wd(1, 'sing') ? 'sing' : 'happy2'} table={false} />
                  {t > wd(1, 'sing') && [0, 1, 2, 3].map((i) => {
                    const q = ((t - wd(1, 'sing')) * 0.6 + i * 0.25) % 1;
                    return <Note key={i} x={830 - q * 260 - i * 20} y={560 - q * 170 + sn(t, 1, i * 0.3) * 14} s={0.8} k={i} o={Math.sin(q * Math.PI)} c={[PURPLE, ROSE, SEA, '#d9760c'][i]} />;
                  })}
                  {[...Array(8)].map((_, r) => {
                    const q = r / 7,
                      s = mix(0.42, 1.12, q * q * 0.6 + q * 0.4),
                      w = 92 * s;
                    return [...Array(25)].map((_, i) => {
                      const a = h + ((r * 25 + i) / 200) * 1.05,
                        p = popIn(t, a, 0.3);
                      return p <= 0 ? null : (
                        <g key={r + '_' + i} transform={`translate(${960 + (i - 12) * w} ${mix(972, 1150, q * q * 0.5 + q * 0.5)}) scale(${s} ${s * p})`} stroke={OUT} strokeWidth={2.6} strokeLinejoin="round">
                          <path d="M-36 8V-34Q0 -58 36 -34V8Z" fill="url(#lCream)" />
                          <path d="M-20 4V-34M0 4V-40M20 4V-34" stroke="#d49b3a" fill="none" />
                          <circle cy={-46} r={6} fill="url(#gMari)" />
                        </g>
                      );
                    });
                  })}
                </Stage>
              );
            },
          ],
        ]}
      />
      <Big t={t} a={wd(1, 'one') - 0.08} b={wd(1, 'two') - 0.1} x={960} y={140} s={130} c={ROSE}>
        1 HOUR
      </Big>
      <Big t={t} a={wd(1, 'two') - 0.05} x={960} y={140} s={130}>
        {`${Math.round(200 * pr(t, wd(1, 'two') - 0.55, wd(1, 'guests') + 0.1, (x) => x))} GUESTS`}
      </Big>
    </g>
  );
};

/* 2 -- the plan, and the voice from the far end */
const Plan: React.FC<{t: number; a: number}> = ({t, a}) => {
  const p = pr(t, a, a + 0.5, eo),
    d = pr(t, a + 0.4, wd(2, 'microphone'), eio),
    x = popIn(t, wd(2, 'hide') + 0.25);
  return p < 0.04 ? null : (
    <g transform={`translate(1240 ${420}) rotate(${-3 + sn(t, 4) * 0.8}) scale(${Math.max(0.02, p)} 1)`} stroke={OUT} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-330 -230Q-200 -250 -60 -232T180 -238T330 -226Q344 -60 328 40T334 232Q160 214 20 234T-200 226T-334 230Q-322 60 -336 -40T-330 -230Z" fill="#fbe6b4" />
      <path d="M-300 -200Q-180 -214 -60 -204" stroke="#fff6da" strokeWidth={10} fill="none" />
      <path d="M-250 150V20A250 170 0 0 1 250 20V150Z" fill="#fff8e2" strokeWidth={5} strokeDasharray="14 12" />
      <g stroke="none">
        <Txt x={0} y={-158} s={56} c={PURPLE}>
          TOP SECRET PLAN
        </Txt>
      </g>
      <path d="M-190 110C-120 10 -60 130 20 70S120 20 150 60" fill="none" stroke={ROSE} strokeWidth={10} strokeDasharray="4 22" pathLength={400} strokeDashoffset={0} opacity={d} />
      <g transform="translate(-200 106) scale(.9)">
        <circle r={24} fill="url(#gMari)" />
        <path d="M-8 -2h.1M8 -2h.1" strokeWidth={7} />
        <path d="M-9 9q9 8 18 0" fill="none" strokeWidth={4} />
      </g>
      <Mic t={t} x={170} y={36} s={0.62 * (1 - 0.0 * x)} a={8} mood={x > 0.4 ? 'sleep' : 'calm'} />
      {x > 0 && (
        <g transform={`translate(172 50) scale(${x})`}>
          <path d="M-62 -62L62 62M62 -62L-62 62" stroke="#fff" strokeWidth={30} />
          <path d="M-62 -62L62 62M62 -62L-62 62" stroke="#e23b4e" strokeWidth={17} />
        </g>
      )}
    </g>
  );
};
const S2: S = ({t}) => {
  const T1 = wd(2, 'From') - 0.14,
    T2 = wd(2, 'back') + 0.12,
    T3 = wd(2, 'How') - 0.12,
    open = pr(t, wd(2, 'handbag') - 0.05, wd(2, 'handbag') + 0.3, back);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s2"
        list={[
          [
            0,
            () => (
              <Stage id="arcade" v={fly(t, [[L(2) - 0.32, 1000, 560, 1.12], [T1, 1090, 530, 1.24]])}>
                <Arcade t={t} cake={false} />
                <Plan t={t} a={wd(2, 'plan') - 0.25} />
                <Actor t={t} id="tarawhisper" x={640} y={1240} gh={840} mood="sly" />
                <Actor t={t} id="brother" x={1650} y={1250} gh={840} mood={t > wd(2, 'hide') ? 'happy' : 'calm'} lx={-0.7} ly={-0.2} />
                <Say t={t} a={wd(2, 'We') - 0.08} b={T1 + 0.3} x={1100} y={790} to={[850, 560]} s={52}>
                  We hide the microphone.
                </Say>
              </Stage>
            ),
          ],
          [
            T1,
            () => (
              <Stage id="hall" v={fly(t, [[T1, 330, 740, 1.55], [T1 + 0.25, 380, 740, 1.5], [wd(2, 'hall'), 1560, 700, 1.4], [T2, 1580, 720, 1.55]])}>
                <Uncle t={t} y={985} gh={330} />
                <Shade x={300} y={985} w={90} />
                <Actor t={t} id="tarashock" x={270} y={985} gh={330} mood="shock" lx={0.6} />
                <Actor t={t} id="brother" x={480} y={985} gh={330} mood="shock" flip />
                <Nani t={t} x={1690} y={985} gh={330} mood="happy2" talk={t > wd(2, 'Nani')} bag={{}} />
                {t > wd(2, 'Nani') && [0, 1, 2].map((i) => <path key={i} d={`M${1590 - i * 34} ${688 - i * 8}q-16 24 0 ${48 + i * 16}`} stroke={MARI} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(sn(t, 0.6, i * 0.2))} />)}
              </Stage>
            ),
          ],
          [
            T2,
            () => (
              <Stage id="bay" v={fly(t, [[T2, 1040, 640, 1.25], [wd(2, 'handbag') - 0.1, 960, 670, 1.3], [T3, 930, 690, 1.38]])}>
                <Bay t={t} />
                <Nani t={t} x={NANI[0]} y={NANI[1]} gh={760} mood="sly" talk={t < wd(2, 'handbag') + 0.5} cup={1} dog={{look: -1, mood: 'wow'}} bag={{open, m1: pr(t, wd(2, 'handbag') + 0.12, wd(2, 'handbag') + 0.5, back), m2: pr(t, wd(2, 'handbag') + 0.4, wd(2, 'handbag') + 0.75, back)}} />
                <Say t={t} a={wd(2, 'It') - 0.08} b={999} x={905} y={425} to={[1180, 500]} s={48}>
                  It is in my handbag.
                </Say>
              </Stage>
            ),
          ],
          [
            T3,
            () => (
              <Stage id="arcade" v={fly(t, [[T3, 1000, 470, 1.25], [L(3), 1000, 430, 1.42]])}>
                <Arcade t={t} />
                <Actor t={t} id="tarashock" x={800} y={1230} gh={860} mood="shock" />
                <Actor t={t} id="brother" x={1290} y={1260} gh={860} mood="shock" lx={-0.8} />
                {[0, 1, 2].map((i) => (
                  <Big key={i} t={t} a={[wd(2, 'How'), wd(2, 'hear'), wd(2, 'that')][i] - 0.05} x={[560, 1060, 800][i]} y={[330, 300, 200][i]} s={[150, 170, 210][i]} c={[ROSE, SEA, PURPLE][i]} r={[-14, 13, 0][i]}>
                    ?
                  </Big>
                ))}
              </Stage>
            ),
            'iris',
            960,
            540,
          ],
        ]}
      />
    </g>
  );
};

/* 3 -- the brother leans in, the uncle hears nothing */
const Fade: React.FC<{t: number; a: number; from: P; to: P; n?: number; s?: number}> = ({t, a, from, to, n = 9, s = 0.7}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t - a) / 1.5 - i * 0.09;
      if (q <= 0 || q >= 1) return null;
      const [x, y] = line(from, to, q);
      return <Scrap key={i} x={x} y={y + (rnd(i) - 0.5) * 60 * (0.4 + q) + sn(t, 1.1, rnd(i)) * 8} s={s * (1 - q * 0.75)} a={i * 40 + t * 60} o={1 - q * q} />;
    })}
  </g>
);
const S3: S = ({t}) => {
  const T1 = wd(3, 'uncle') - 0.35,
    lean = wd(3, 'lean'),
    tip = wd(3, 'hear') + 0.1,
    a = -13 * pr(t, lean - 0.25, lean + 0.4, eio) - 9 * pr(t, tip - 0.4, tip, ei) + beat(t, lean + 0.4, 0.5) * sn(t, 0.2) * 2;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s3"
        list={[
          [
            0,
            () => (
              <Stage id="arcade" v={fly(t, [[L(3) - 0.32, 640, 600, 1.15], [wd(3, 'beside'), 700, 560, 1.3], [T1, 720, 500, 1.6]])}>
                <Arcade t={t} />
                <Shade x={560} y={1020} w={150} />
                <Shade x={960} y={1020} w={150} />
                <Actor t={t} id="tarawhisper" x={500} y={1040} gh={700} mood="calm" />
                <Actor t={t} id="brother" x={985 - 40 * pr(t, lean - 0.2, lean + 0.4)} y={1040} gh={700} mood={t > lean ? 'worry' : 'calm'} lx={-0.8} a={a} />
                {[0, 1, 2].map((i) => {
                  const q = (t * 1.1 + i / 3) % 1;
                  return <path key={i} d={`M${682 + q * 90} ${444 - q * 26}q${12 + q * 10} ${26 * q + 8} 0 ${52 * q + 16}`} stroke={MARI} strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />;
                })}
              </Stage>
            ),
          ],
          [
            T1,
            () => {
              const all = pr(t, wd(3, 'nothing') + 0.2, wd(3, 'all') + 0.3, eio);
              return (
                <Stage id="hall" v={fly(t, [[T1, 960, 520, 1.6], [wd(3, 'heard'), 930, 520, 1.5], [wd(3, 'nothing') + 0.2, 930, 540, 1.45], [L(4), 960, 600, 1.06]])}>
                  <Actor t={t} id="tarawhisper" x={170} y={1000} gh={330} o={all > 0 ? 1 : 0} />
                  <Nani t={t} x={1720} y={1000} gh={330} mood="sly" />
                  <Uncle t={t} y={1000} gh={400} mood={t > wd(3, 'heard') ? 'calm' : 'happy'} a={t > wd(3, 'nothing') ? 3 : 0} />
                  {t < wd(3, 'nothing') - 0.05 && [0, 1, 2].map((i) => {
                    const q = (t * 0.5 + i / 3) % 1;
                    return <Note key={i} x={1100 + q * 160} y={420 - q * 110} k={i} s={0.9} o={Math.sin(q * Math.PI)} c={[PURPLE, SEA, ROSE][i]} />;
                  })}
                  <Fade t={t} a={wd(3, 'flowers') - 0.1} from={[420, 640]} to={[860, 440]} s={1} />
                  <Big t={t} a={wd(3, 'nothing') - 0.08} x={1340} y={440} s={96} c={ROSE}>
                    NOTHING
                  </Big>
                </Stage>
              );
            },
          ],
        ]}
      />
    </g>
  );
};

/* 4 -- every sound starts as a shake */
const S4: S = ({t}) => {
  const hits = [wd(4, 'sound'), wd(4, 'shake'), wd(4, 'vibration'), wd(4, 'drum'), wd(4, 'shakes')],
    T1 = wd(4, 'guitar') - 0.2,
    T2 = wd(4, 'whisper') - 0.35,
    T3 = wd(4, 'air') - 0.12,
    pluck = wd(4, 'string') - 0.05,
    ring = hits.reduce((m, h) => Math.max(m, t < h ? 0 : Math.exp(-(t - h) * 3.2)), 0),
    last = hits.filter((h) => t >= h).pop() ?? -9,
    u = t - last,
    hop = (d: number, h: number) => (u > d || u < 0 ? 0 : h * 4 * (u / d) * (1 - u / d));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s4"
        list={[
          [
            0,
            () => (
              <Stage id="drumland" v={knock(fly(t, [[L(4) - 0.32, 960, 640, 1.18], [hits[2], 960, 560, 1.06], [T1, 1000, 600, 1.16]]), t, last, 12, 0.35)}>
                <Clouds t={t} y={120} n={3} o={0.5} />
                {[0, 1, 2, 3, 4].map((i) => {
                  const q = u * 1.5 - i * 0.12;
                  return q <= 0 || q > 1 ? null : <ellipse key={i} cx={960} cy={985} rx={160 + q * 900} ry={24 + q * 110} fill="none" stroke="#c98a4a" strokeWidth={9 * (1 - q)} opacity={1 - q} />;
                })}
                {[0, 1, 2, 3].map((i) => (
                  <path key={i} d={`M-60 ${905 + i * 44 - 26 * (i === 3 ? 0 : 1)}Q960 ${880 + i * 44 + Math.sin(t * 74 + i) * 26 * ring - 26} 1980 ${905 + i * 44 - 26}`} stroke="#d9b98a" strokeWidth={6} fill="none" opacity={0.35 + 0.5 * ring} />
                ))}
                <Dog t={t} x={960} y={975 - hop(0.62, 150)} s={1.45} mood={hop(0.62, 1) > 0 ? 'wow' : 'calm'} look={sn(t, 3) * 0.6} />
                {[...Array(26)].map((_, i) => {
                  const x = 160 + i * 64 + rnd(i) * 30,
                    d = 0.45 + rnd(i * 3) * 0.4,
                    y = 930 + rnd(i * 7) * 110 - hop(d, 120 + 240 * rnd(i * 5));
                  return Math.abs(x - 960) < 130 ? null : <use key={i} href="#mg" transform={`translate(${x} ${y}) rotate(${i * 40 + (u < d ? u * 500 : 0)}) scale(${2 + rnd(i) * 0.8})`} />;
                })}
                {(() => {
                  const next = hits.find((h) => h > t - 0.02) ?? 99,
                    lift = t > hits[4] ? pr(t, hits[4], hits[4] + 0.5) : Math.min(1, Math.min(cl((next - t) * 7), 1)),
                    A = lift * 30;
                  return (
                    <g transform={`translate(1330 958) rotate(${A} 330 60)`} stroke={OUT} strokeWidth={6} strokeLinejoin="round">
                      <path d="M20 -12L420 60V92L20 24Z" fill="url(#lWood)" />
                      <ellipse cx={0} cy={6} rx={62} ry={50} fill="url(#lVelvet)" />
                      <path d="M-34 -18Q-14 -34 14 -30" stroke="#ffc7d0" strokeWidth={9} fill="none" strokeLinecap="round" />
                    </g>
                  );
                })()}
                <Big t={t} a={hits[2] - 0.08} b={T1 + 0.3} x={960} y={270} s={150} c={ROSE}>
                  VIBRATION
                </Big>
              </Stage>
            ),
          ],
          [
            T1,
            () => {
              const amp = t < pluck ? 0 : Math.exp(-(t - pluck) * 1.1),
                pull = pr(t, T1, pluck, eio) * (t < pluck ? 1 : 0);
              return (
                <Stage id="drumland" v={fly(t, [[T1, 1300, 430, 1.35], [T2, 1360, 400, 1.55]])}>
                  <Clouds t={t} y={200} n={3} o={0.5} />
                  {[0, 1, 2, 3].map((i) => {
                    const x = 1000 + i * 170,
                      A = i === 1 ? amp : amp * 0.12,
                      w = 13 - i * 2,
                      off = i === 1 ? pull * -80 : 0;
                    return (
                      <g key={i} fill="none" strokeLinecap="round">
                        {A > 0.05 && <path d={`M${x} -80Q${x - 110 * A} 340 ${x} 860Q${x + 110 * A} 340 ${x} -80Z`} fill="#ffe08a" opacity={0.55} />}
                        <path d={`M${x} -80Q${x + off * 2 + Math.sin(t * 60) * 110 * A} 340 ${x} 860`} stroke={OUT} strokeWidth={w + 9} />
                        <path d={`M${x} -80Q${x + off * 2 + Math.sin(t * 60) * 110 * A} 340 ${x} 860`} stroke="#f2b83a" strokeWidth={w} />
                        <path d={`M${x - 2} -80Q${x - 2 + off * 2 + Math.sin(t * 60) * 110 * A} 340 ${x - 2} 860`} stroke="#fff3c0" strokeWidth={w * 0.3} />
                      </g>
                    );
                  })}
                  <path d="M700 452q-70 -10 -52 -48q10 -30 62 -22q30 -40 92 -20q50 -30 96 6q70 -14 78 34q50 14 14 50z" transform="translate(110 20)" fill="#fffaf0" stroke="#d9c9ae" strokeWidth={5} />
                  <Mouse t={t} x={960 + (t > pluck ? -46 * pr(t, pluck, pluck + 0.3, eo) : pull * -20)} y={420} s={1.5} flip />
                  {t > pluck && [0, 1, 2].map((i) => {
                    const q = ((t - pluck) * 0.9 + i / 3) % 1;
                    return <Note key={i} x={1250 + q * 220 + i * 30} y={320 - q * 150 + i * 40} s={1.2} k={i} o={Math.sin(q * Math.PI)} c={[PURPLE, ROSE, SEA][i]} />;
                  })}
                </Stage>
              );
            },
          ],
          [
            T2,
            () => {
              const b = pr(t, wd(4, 'breath') - 0.1, wd(4, 'rushes') + 0.2);
              return (
                <Stage id="arcade" v={fly(t, [[T2, 860, 470, 1.35], [T3, 900, 430, 1.62]])}>
                  <Hearth t={t} />
                  <Actor t={t} id="tarawhisper" x={600} y={1390} gh={1080} mood="calm">
                    {[...Array(9)].map((_, i) => {
                      const q = (t * 1.5 + i / 9) % 1;
                      if (b <= 0.05) return null;
                      const p: P = q < 0.5 ? line([440, 520], [498, 330], q * 2) : line([498, 330], [600, 212], q * 2 - 1);
                      return <circle key={i} cx={p[0] + sn(t, 0.3, i * 0.4) * 5} cy={p[1]} r={9} fill="#fff6cf" stroke="#f39a12" strokeWidth={4} opacity={b * Math.sin(q * Math.PI)} />;
                    })}
                  </Actor>
                  {[...Array(12)].map((_, i) => {
                    const q = (t * 1.3 + i / 12) % 1,
                      w = 24 + 90 * q;
                    return b <= 0 ? null : (
                      <path key={i} d={`M${868 + q * 640} ${512 + (rnd(i) - 0.5) * w * 2 + sn(t, 0.18, i * 0.3) * 6}q26 ${-14 + rnd(i * 3) * 8} 52 0t52 0`} stroke={i % 3 ? '#4fb0e6' : '#f39a12'} strokeWidth={9} fill="none" strokeLinecap="round" opacity={b * Math.sin(q * Math.PI)} />
                    );
                  })}
                </Stage>
              );
            },
          ],
          [
            T3,
            () => {
              const k = pr(t, wd(4, 'shivers') - 0.5, wd(4, 'shivers'));
              return (
                <Stage id="airworld" v={fly(t, [[T3, 960, 540, 1.3], [L(5), 960, 540, 1.08]])}>
                  {[...Array(21)].map((_, i) => {
                    const x = 150 + (i % 7) * 270 + (Math.floor(i / 7) % 2) * 120,
                      y = 230 + Math.floor(i / 7) * 310 + (rnd(i) - 0.5) * 80;
                    return <Bit key={i} t={t} x={x + Math.sin(t * 34 - x * 0.006) * 24 * k} y={y} r={62 + rnd(i * 3) * 22} k={i % 4} seed={i} mouth={k > 0.4 ? 'shock' : 'smile'} />;
                  })}
                </Stage>
              );
            },
            'iris',
            1010,
            420,
          ],
        ]}
      />
    </g>
  );
};

/* 5 -- the gossips: each one swings about its own place */
const S5: S = ({t}) => {
  const T1 = wd(5, 'Each') - 0.14,
    T2 = wd(5, 'Nobody') - 0.12,
    XX = [220, 590, 960, 1330, 1700],
    R = 90,
    A = 370 - 2 * R,
    t0 = wd(5, 'bumps') - 0.5,
    dt = 0.52,
    go = wd(5, 'pass') - 0.5;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s5"
        list={[
          [
            0,
            () => {
              const c: [number, number, number, number, any, any, number][] = [
                [470, 430, 120, 1, 'psst', 'cup', 1],
                [800, 440, 118, 2, 'shock', 'ear', 1],
                [1180, 400, 126, 3, 'smug', 'cup', 1],
                [1510, 440, 116, 0, 'joy', 'up', 1],
                [300, 800, 108, 0, 'oh', 'ear', 1],
                [660, 830, 104, 3, 'psst', 'cup', 1],
                [980, 800, 112, 1, 'joy', 'up', 1],
                [1340, 830, 108, 2, 'psst', 'cup', 1],
                [1680, 810, 104, 1, 'shock', 'ear', 1],
              ];
              return (
                <Stage id="airworld" v={fly(t, [[L(5) - 0.32, 900, 560, 1.22], [T1, 1010, 560, 1.1]])}>
                  {c.map(([x, y, r, k, m, h], i) => (
                    <Bit key={i} t={t} x={x + sn(t, 0.9, i * 0.23) * 12} y={y + Math.abs(sn(t, 0.7, i * 0.31)) * -12} r={r} k={k} mouth={m} hand={h} seed={i + 1} a={sn(t, 1.4, i * 0.4) * 5} look={m === 'shock' ? -1 : 0.9} />
                  ))}
                  <Big t={t} a={wd(5, 'gossip') - 0.08} x={960} y={160} s={120} c={ROSE}>
                    AIR IS A GOSSIP
                  </Big>
                </Stage>
              );
            },
          ],
          [
            T1,
            () => (
              <Stage id="airworld_blur" v={fly(t, [[T1, 880, 550, 1.12], [wd(5, 'next'), 960, 540, 1.04], [T2, 960, 540, 1.04]])}>
                {XX.map((x, i) => (
                  <g key={i}>
                    <Home x={x} y={560} r={R} o={0.9} />
                    <g opacity={popIn(t, T1 + 0.15 + i * 0.06)}>
                      <rect x={x - 66} y={704} width={132} height={54} rx={27} fill={PURPLE} />
                      <Txt x={x} y={742} s={34}>
                        home
                      </Txt>
                    </g>
                  </g>
                ))}
                {XX.map((x, i) => {
                  const s = relay(t, i, t0, dt, A, 2.4),
                    s2 = relay(t, i, t0 - 9, dt, A),
                    u = t - t0 - i * dt,
                    g = u > -0.02 && u < dt ? 1 : 0,
                    bump = beat(t, t0 + i * dt, 0.22);
                  return <Bit key={i} t={t} x={x + s + s2 * 0} y={560} r={R} k={i % 4} seed={i} gold={g} mouth={g ? 'psst' : u >= dt ? 'smug' : 'smile'} hand={g ? 'cup' : u >= dt ? 'up' : undefined} sx={1 - bump * 0.16} look={g ? 1 : u >= dt ? -0.6 : 0.3} />;
                })}
                {XX.slice(1).map((x, i) => {
                  const b = beat(t, t0 + (i + 1) * dt, 0.4);
                  return b <= 0 ? null : <path key={i} d={`M${x - R - 10} 420l10 -60M${x - R - 60} 430l-30 -52M${x - R + 46} 432l40 -44`} stroke={MARI} strokeWidth={13} strokeLinecap="round" opacity={b} />;
                })}
                <Big t={t} a={wd(5, 'bumps') - 0.08} b={wd(5, 'then') - 0.05} x={760} y={220} s={110} c={ROSE}>
                  BUMP
                </Big>
                <Big t={t} a={wd(5, 'swings') - 0.08} x={960} y={220} s={110}>
                  SWING BACK HOME
                </Big>
              </Stage>
            ),
          ],
          [
            T2,
            () => {
              const n = 25,
                x0 = 345,
                gap = 47,
                r = 17,
                run = pr(t, T2 + 0.1, wd(5, 'secret') + 0.1, (x) => x),
                stop = wd(5, 'secret') + 0.1;
              return (
                <Stage id="hall" v={fly(t, [[T2, 640, 700, 1.3], [stop, 740, 690, 1.3], [go, 760, 690, 1.25], [wd(5, 'on') + 0.1, 1200, 690, 1.2], [L(6), 1230, 680, 1.24]])}>
                  <Shade x={250} y={1000} w={100} />
                  <Actor t={t} id="tarawhisper" x={215} y={1000} gh={440} />
                  <Nani t={t} x={1690} y={1000} gh={400} mood={t > wd(5, 'on') ? 'sly' : 'calm'} />
                  {[0, 1, 2].map((w) =>
                    [...Array(n)].map((_, i) => {
                      const s = relay(t, i, go + w * 0.01, 0.047, gap - 2 * r + 4, 5),
                        u = (t - go) / 0.047 - i,
                        g = u > -1 && u < 3;
                      return <Bit key={w + '_' + i} t={t} x={x0 + i * gap + s + (w % 2) * 12} y={646 + w * 62 + (rnd(i + w * 40) - 0.5) * 16} r={r * (g ? 1.25 : 1)} k={(i * 3 + w) % 4} seed={i + w * 9} gold={g ? 1 : 0} mouth={g ? 'psst' : u > 3 ? 'joy' : 'smile'} />;
                    }),
                  )}
                  {t < go + 0.1 && (
                    <g transform={`translate(${mix(300, 900, run)} ${860 - Math.abs(sn(t, 0.36)) * 34 * (run < 1 ? 1 : 0)})`}>
                      <Bit t={t} x={0} y={0} r={64} k={0} seed={3} mouth={t > stop ? 'shock' : 'joy'} a={run < 1 ? 12 : 0} />
                      <g transform="translate(-84 26)" stroke={OUT} strokeWidth={5} strokeLinejoin="round">
                        <path d="M-20 -34Q-20 -56 0 -56Q20 -56 20 -34" fill="none" strokeWidth={9} />
                        <rect x={-46} y={-34} width={92} height={66} rx={10} fill="url(#lWood)" />
                        <g stroke="none">
                          <Txt x={0} y={9} s={22} c="#fff">
                            secret
                          </Txt>
                        </g>
                      </g>
                    </g>
                  )}
                  <Cross t={t} a={stop} b={go + 0.1} x={985} y={775} s={64} />
                  <Big t={t} a={stop} b={go + 0.05} x={900} y={440} s={78} c={ROSE}>
                    NOBODY RUNS ACROSS
                  </Big>
                  <Big t={t} a={wd(5, 'pass') - 0.08} x={1230} y={440} s={110}>
                    PASS IT ON
                  </Big>
                </Stage>
              );
            },
          ],
        ]}
      />
    </g>
  );
};

/* 6 -- squeeze, spread, squeeze, spread */
const S6: S = ({t}) => {
  const C = wd(6, 'compression'),
    Rr = wd(6, 'rarefaction'),
    T1 = wd(6, 'Squeeze') - 0.22,
    T2 = wd(6, 'stays') - 0.35,
    c = kf(t, [[L(6) - 0.32, 250], [wd(6, 'together'), 700], [C + 0.9, 760], [wd(6, 'thin'), 1420], [T1 + 0.6, 1500]]),
    w2 = 760,
    beatT = (wd(6, 'squeeze', 2) - wd(6, 'Squeeze')) / w2,
    c2 = 960 + (t - wd(6, 'Squeeze') - 0.1) / beatT,
    zoom = pr(t, T2, T2 + 0.8);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s6"
        list={[
          [
            0,
            () => (
              <Stage id="airworld_blur" v={fly(t, [[L(6) - 0.32, 760, 560, 1.18], [C, 900, 540, 1.1], [T1, 960, 540, 1.04]])}>
                <rect x={c - 215} y={250} width={430} height={620} rx={60} fill="#ffc72e" opacity={0.34 * pr(t, wd(6, 'squeezed') - 0.2, C)} />
                <AirRows t={t} c={c} wave={1500} A={128} gap={118} r={46} ys={[320, 440, 560, 680, 800]} x0={-200} x1={2200} gold={1} />
                {t > wd(6, 'squeezed') - 0.1 && t < wd(6, 'spread') - 0.2 && [-1, 1].map((d) => {
                  const q = Math.abs(sn(t, 0.9)) * 26;
                  return <path key={d} d={`M${c + d * (400 - q)} 925h${-d * 104}m${d * 44} -40l${-d * 44} 40l${d * 44} 40`} stroke={ROSE} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
                })}
                <Big t={t} a={C - 0.08} x={Math.min(c, 1400)} y={150} s={t < wd(6, 'spread') ? 128 : 96} c={ROSE}>
                  COMPRESSION
                </Big>
                <Big t={t} a={Rr - 0.08} x={c - 780} y={960} s={118} c={SEA}>
                  RAREFACTION
                </Big>
                {t > wd(6, 'spread') - 0.1 && [-1, 1].map((d) => {
                  const q = Math.abs(sn(t, 0.9)) * 22,
                    p = popIn(t, wd(6, 'spread') - 0.1);
                  return <path key={d} d={`M${c - 750 + d * (50 + q)} 870h${d * 110 * p}m${-d * 34} -32l${d * 34} 32l${-d * 34} 32`} stroke={SEA} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
                })}
              </Stage>
            ),
          ],
          [
            T1,
            () => {
              const ys = [250, 340, 430, 520, 610, 700, 790];
              return (
                <Stage id="airworld" v={fly(t, [[T1, 960, 540, 1.04], [T2, 960, 540, 1.06], [T2 + 0.9, 960, 540, 1.75], [wd(6, 'Only') - 0.1, 960, 540, 1.75], [L(7) - 0.4, 960, 540, 1.04]], 0.4)}>
                  <AirRows t={t} c={c2} wave={w2} A={66} ys={ys} gap={70} r={24} hero={[3, 15]} />
                  {[0, 1, 2].map((i) => {
                    const x = ((c2 % w2) + w2) % w2 + (i - 0) * w2 - 180;
                    return <path key={i} d={`M${x - 46} 880h92m-32 -30l32 30l-32 30`} stroke="#e8860f" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={1 - zoom} />;
                  })}
                  {(['Squeeze', 'spread', 'squeeze', 'spread'] as const).map((w, i) => {
                    const a = wd(6, w, [1, 2, 2, 3][i]) - 0.08,
                      b = [wd(6, 'spread', 2), wd(6, 'squeeze', 2), wd(6, 'spread', 3), wd(6, 'sound')][i] - 0.1;
                    return (
                      <Big key={i} t={t} a={a} b={b} x={960} y={140} s={120} c={i % 2 ? SEA : ROSE}>
                        {i % 2 ? 'SPREAD' : 'SQUEEZE'}
                      </Big>
                    );
                  })}
                  <Big t={t} a={wd(6, 'sound') - 0.05} b={T2 + 0.4} x={960} y={140} s={140}>
                    SOUND WAVE
                  </Big>
                </Stage>
              );
            },
            'left',
          ],
        ]}
      />
      <Big t={t} a={wd(6, 'stays') - 0.05} b={wd(6, 'Only') - 0.1} x={960} y={190} s={120}>
        THE AIR STAYS HOME
      </Big>
      <Big t={t} a={wd(6, 'news') - 0.08} x={960} y={150} s={130} c={ROSE}>
        THE NEWS TRAVELS
      </Big>
    </g>
  );
};

/* 7 -- no air, no news */
const Medium: React.FC<{t: number; a: number; x: number; kind: number; name: string}> = ({t, a, x, kind, name}) => {
  const p = popIn(t, a, 0.45),
    gap = [74, 50, 46][kind],
    r = [21, 21, 21][kind],
    fill = ['#b0', 'url(#aDrop)', 'url(#aSolid)'][kind],
    c = ((t - a) * [420, 640, 1050][kind]) % 1500;
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} 520) scale(${p})`}>
      <clipPath id={'med' + kind}>
        <circle r={236} />
      </clipPath>
      <circle r={262} fill="url(#lGold)" stroke={OUT} strokeWidth={6} />
      <circle r={238} fill={['#e6f6ff', '#c9f5ee', '#ffe9dc'][kind]} stroke={OUT} strokeWidth={5} />
      <g clipPath={`url(#med${kind})`}>
        {[...Array(kind ? 11 : 7)].map((_, w) =>
          [...Array(kind ? 13 : 9)].map((_, i) => {
            const hx = (i - (kind ? 6 : 4)) * gap + (kind === 2 ? 0 : (w % 2) * gap * 0.5),
              hy = (w - (kind ? 5 : 3)) * gap + (kind === 2 ? 0 : (rnd(i * 5 + w * 7) - 0.5) * (kind ? 10 : 26)),
              d = hx + 700 - c,
              s = Math.exp(-Math.pow(d / 90, 2)),
              xx = hx + s * gap * 0.42,
              g = s > 0.4;
            return (
              <g key={w + '_' + i} transform={`translate(${xx + sn(t, 2, rnd(i + w * 9)) * (kind === 2 ? 0 : 3)} ${hy})`}>
                {kind === 0 ? (
                  <use href={bit(i + w, g ? 1 : 0)} />
                ) : (
                  <g>
                    {kind === 2 && <path d={`M0 0H${gap}M0 0V${gap}`} stroke="#a84a34" strokeWidth={6} />}
                    <circle r={r} fill={g ? 'url(#aGold)' : fill} stroke={kind === 1 ? '#0e6a6e' : '#8f3a24'} strokeWidth={2.6} />
                    <path d="M-7 -4v4M7 -4v4" stroke="#17324a" strokeWidth={4.4} strokeLinecap="round" />
                    <path d={g ? 'M-4 7q4 6 8 0z' : 'M-5 7q5 4 10 0'} stroke="#17324a" strokeWidth={2.4} fill={g ? '#17324a' : 'none'} strokeLinecap="round" />
                  </g>
                )}
              </g>
            );
          }),
        )}
      </g>
      <g transform="translate(0 262)">
        <rect x={-128} y={-40} width={256} height={80} rx={40} fill={[PURPLE, SEA, ROSE][kind]} stroke="#fff" strokeWidth={7} />
        <Txt x={0} y={17} s={48}>
          {name}
        </Txt>
      </g>
    </g>
  );
};
const S7: S = ({t}) => {
  const no = wd(7, 'No') - 0.05,
    T1 = wd(7, 'Sound') - 0.18,
    T2 = wd(7, 'Tara') - 0.14,
    puff = wd(7, 'Then') - 0.05,
    out = wd(7, 'breathing') + 0.1,
    suck = pr(t, wd(7, 'removing') - 0.1, puff + 0.1, (x) => x),
    hold = pr(t, puff, out),
    c = kf(t, [[L(7) - 0.32, 300], [no + 0.45, 640]], (x) => x);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s7"
        list={[
          [
            0,
            () => (
              <Stage id="airworld" v={fly(t, [[L(7) - 0.32, 960, 540, 1.1], [T1, 900, 540, 1.2]])}>
                <AirRows
                  t={t}
                  c={c}
                  wave={1500}
                  A={118}
                  gap={118}
                  r={40}
                  ys={[330, 450, 570, 690, 810]}
                  keep={(x, w) => {
                    const a = no + 0.1 + cl((x - 780) / 1300) * 0.25 + rnd(x + w) * 0.22;
                    return x < 760 ? 1 : 1 - pr(t, a, a + 0.18, ei);
                  }}
                />
                {[...Array(14)].map((_, i) => (
                  <Poof key={i} t={t} a={no + 0.2 + rnd(i) * 0.4} x={860 + (i % 5) * 220} y={330 + Math.floor(i / 5) * 230} r={34} n={6} c="#ffffff" seed={i} />
                ))}
                {t > no + 0.6 && (
                  <g>
                    <path d="M830 250V900" stroke={ROSE} strokeWidth={10} strokeDasharray="26 22" strokeLinecap="round" />
                    <Bit t={t} x={742} y={570} r={78} gold={1} mouth="shock" look={1} seed={2} hand="ear" />
                    {[...Array(20)].map((_, i) => (
                      <Home key={i} x={960 + (i % 5) * 170 + (Math.floor(i / 5) % 2) * 85} y={330 + Math.floor(i / 5) * 160} r={38} o={0.55 * popIn(t, no + 0.6 + (i % 5) * 0.05)} />
                    ))}
                  </g>
                )}
                <Big t={t} a={no} x={700} y={150} s={118} c={SEA}>
                  NO AIR
                </Big>
                <Big t={t} a={wd(7, 'no', 2) - 0.08} x={1260} y={150} s={118} c={ROSE}>
                  NO NEWS
                </Big>
              </Stage>
            ),
          ],
          [
            T1,
            () => (
              <Stage id="airworld_blur" v={fly(t, [[T1, 960, 520, 1.12], [T2, 960, 540, 1.04]])}>
                <Medium t={t} a={T1 + 0.05} x={400} kind={0} name="AIR" />
                <Medium t={t} a={T1 + 0.45} x={960} kind={1} name="WATER" />
                <Medium t={t} a={T1 + 0.85} x={1520} kind={2} name="WALL" />
                <Big t={t} a={wd(7, 'medium') - 0.08} x={960} y={150} s={150}>
                  MEDIUM
                </Big>
                <Big t={t} a={wd(7, 'something') - 0.08} x={960} y={930} s={62} c={SEA}>
                  something to travel through
                </Big>
              </Stage>
            ),
          ],
          [
            T2,
            () => (
              <Stage id="arcade" v={fly(t, [[T2, 960, 520, 1.12], [puff, 900, 500, 1.2], [puff + 0.55, 640, 470, 1.5], [out, 640, 465, 1.58], [L(8), 700, 480, 1.45]])}>
                <Arcade t={t} />
                {t < puff ? <Actor t={t} id="taraup" x={560} y={1260} gh={880} mood="sly" flip lx={-0.3} ly={-0.8} /> : <Actor t={t} id="taraears" x={560} y={1260} gh={880} mood={t > out ? 'shock' : 'puff'} sq={t < out ? hold * -0.012 : 0} a={t < out ? sn(t, 0.09) * hold * 0.8 : 0} />}
                {t < puff + 0.35 && (
                  <g transform={`translate(1290 430) scale(${show(t, wd(7, 'thinks') - 0.1, puff + 0.32, 0.45)})`}>
                    <circle cx={-470} cy={150} r={20} fill="#fff" stroke={OUT} strokeWidth={6} />
                    <circle cx={-420} cy={96} r={34} fill="#fff" stroke={OUT} strokeWidth={6} />
                    <path d="M-300 190Q-420 160 -372 40Q-420 -100 -270 -130Q-220 -270 -60 -222Q60 -300 170 -212Q330 -240 350 -90Q450 0 372 100Q370 230 220 210Q120 280 0 222Q-160 290 -300 190Z" fill="#f4fbff" stroke={OUT} strokeWidth={8} />
                    <Vacuum t={t} x={-40} y={20} s={0.72} mood={suck > 0.75 ? 'gulp' : 'keen'} />
                    {[...Array(12)].map((_, i) => {
                      const q = cl(suck * 1.9 - rnd(i * 3) * 0.8),
                        x0 = -330 + rnd(i) * 190,
                        y0 = -120 + ((i * 53) % 290),
                        x = mix(x0, -40, ei(q)),
                        y = mix(y0, 20, eio(q));
                      return <Bit key={i} t={t} x={x} y={y} r={26 * (1 - q * 0.62) * (q >= 1 ? 0 : 1)} k={i % 4} mouth={q > 0.05 ? 'shock' : 'smile'} seed={i} a={q * 200} />;
                    })}
                  </g>
                )}
                {t > out && [...Array(12)].map((_, i) => {
                  const q = pr(t, out + i * 0.02, out + 0.55 + i * 0.03, eo),
                    g = Math.PI * (0.93 + (1.14 * i) / 11);
                  return <Bit key={i} t={t} x={560 + Math.cos(g) * mix(900, 330 + (i % 3) * 50, q)} y={420 + Math.sin(g) * mix(700, 215 + (i % 2) * 50, q)} r={40} k={i % 4} mouth="joy" seed={i} hand={i % 3 ? undefined : 'up'} />;
                })}
              </Stage>
            ),
          ],
        ]}
      />
    </g>
  );
};

/* 8 -- a smaller shake: amplitude and loudness */
const S8: S = ({t}) => {
  const T1 = wd(8, 'quieter') + 0.42,
    T2 = wd(8, 'Now') - 0.2,
    T3 = wd(8, 'She', 3) - 0.16,
    k = kf(t, [[T1, 1], [wd(8, 'smaller'), 1], [wd(8, 'shake'), 0.55], [wd(8, 'smaller', 2), 0.55], [wd(8, 'amplitude'), 0.26]]),
    A = 150 * k,
    f = 0.95,
    tip = Math.abs(sn(t, 0.7));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s8"
        list={[
          [
            0,
            () => (
              <Stage id="arcade" v={fly(t, [[L(8) - 0.32, 1240, 600, 1.2], [T1, 1130, 590, 1.35]])}>
                <Arcade t={t} />
                <Shade x={1010} y={1030} w={140} />
                <Actor t={t} id="tarawhisper" x={mix(860, 1010, pr(t, 87, T1, (x) => x))} y={1040 - tip * 16} gh={700} mood="sly" a={5 + tip * 3} />
                <Actor t={t} id="brother" x={1480} y={1045} gh={700} mood="sly" lx={-0.6} />
                <Big t={t} a={wd(8, 'quieter') - 0.08} x={1130} y={250} s={60} c={SEA}>
                  shhh
                </Big>
              </Stage>
            ),
          ],
          [
            T1,
            () => (
              <Stage id="drumland" v={fly(t, [[T1, 960, 520, 1.16], [wd(8, 'amplitude'), 960, 500, 1.08], [T2, 980, 500, 1.12]])}>
                {[...Array(9)].map((_, i) => {
                  const hx = 60 + i * 230,
                    x = hx + A * Math.sin((t * f - i * 0.16) * Math.PI * 2);
                  return i === 4 ? null : <Bit key={i} t={t} x={x} y={600} r={46} k={i % 4} seed={i} mouth={k > 0.8 ? 'joy' : k > 0.4 ? 'smile' : 'sleep'} />;
                })}
                <Home x={980} y={600} r={62} c="#c2410c" />
                <Bit t={t} x={980 + A * Math.sin((t * f - 0.64) * Math.PI * 2)} y={600} r={62} hero mouth={k > 0.5 ? 'joy' : 'oh'} seed={5} />
                <path d={`M${980 - A} 690V780M${980 + A} 690V780`} stroke={ROSE} strokeWidth={8} strokeLinecap="round" />
                <Span x={980} y={760} w={Math.max(38, A)} />
                <Graph t={t} x={430} y={300} w={600} h={310} amp={k} waves={3} p={popIn(t, T1 + 0.5)} />
                <Big t={t} a={wd(8, 'amplitude') - 0.08} x={980} y={870} s={130} c={ROSE}>
                  AMPLITUDE
                </Big>
                <g transform={`translate(1400 300) scale(${popIn(t, wd(8, 'hear') - 0.1)})`} stroke={OUT} strokeWidth={7} strokeLinejoin="round">
                  <path d="M-150 -34H-92L-28 -86V86L-92 34H-150Z" fill="url(#lPurple)" />
                  {[0, 1, 2].map((i) => (
                    <path key={i} d={`M${10 + i * 48} ${-34 - i * 26}Q${52 + i * 62} 0 ${10 + i * 48} ${34 + i * 26}`} fill="none" stroke={i ? '#c8bcd8' : MARI} strokeWidth={17} strokeLinecap="round" />
                  ))}
                </g>
                <Big t={t} a={wd(8, 'loudness') - 0.08} x={1400} y={150} s={92}>
                  LOUDNESS
                </Big>
              </Stage>
            ),
          ],
          [
            T2,
            () => (
              <Stage id="arcade" v={fly(t, [[T2, 700, 500, 1.42], [T3, 740, 470, 1.6]])}>
                <Arcade t={t} />
                <Actor t={t} id="tarawhisper" x={520} y={1270} gh={920} mood="sly" />
                <Fade t={t} a={T2 + 0.2} from={[760, 520]} to={[1180, 470]} n={7} s={0.34} />
                <Say t={t} a={wd(8, 'Now') - 0.06} b={999} x={1010} y={330} to={[778, 512]} s={34}>
                  Now she will never know.
                </Say>
              </Stage>
            ),
          ],
          [
            T3,
            () => (
              <Stage id="bay" v={fly(t, [[T3, 1330, 560, 1.35], [L(9), 1310, 540, 1.5]])}>
                <Bay t={t} />
                <Nani t={t} x={NANI[0]} y={NANI[1]} gh={760} mood="sly" lx={-0.1} talk={t > wd(8, 'She', 3) - 0.05 && t < wd(8, 'knows') + 0.4} sip={pr(t, wd(8, 'says'), wd(8, 'Nani') + 0.2)} dog={{look: -0.2, nod: Math.abs(sn(t, 0.9)) * pr(t, wd(8, 'knows'), wd(8, 'says'))}} bag={{}} />
                <Say t={t} a={wd(8, 'She', 3) - 0.06} b={999} x={1010} y={330} to={[1190, 480]} s={54}>
                  She knows.
                </Say>
              </Stage>
            ),
          ],
        ]}
      />
    </g>
  );
};

/* 9 -- squeaks: frequency and pitch */
const S9: S = ({t}) => {
  const T1 = wd(9, 'Faster') - 0.2,
    T2 = wd(9, 'Eek') - 0.22,
    T3 = wd(9, 'Bless') - 0.2,
    A = 74,
    row = (y: number, f: number, k: number, on: number) => (
      <g opacity={on}>
        {[...Array(9)].map((_, i) => {
          const hx = 90 + i * 218,
            x = hx + A * Math.sin((t * f - i * k) * Math.PI * 2);
          return i === 4 ? null : <Bit key={i} t={t} x={x} y={y} r={i > 5 ? 44 * (1 - pr(t, wd(9, 'higher', 2) - 0.3, wd(9, 'higher', 2))) : 44} k={(i + (f > 1 ? 1 : 0)) % 4} seed={i} mouth={f > 1 ? 'shock' : 'smile'} />;
        })}
        <Home x={962} y={y} r={58} c="#c2410c" />
        <Bit t={t} x={962 + A * Math.sin((t * f - 4 * k) * Math.PI * 2)} y={y} r={58} hero mouth={f > 1 ? 'oh' : 'joy'} seed={5} />
        <Span x={962} y={y + 98} w={A} />
      </g>
    );
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s9"
        list={[
          [
            0,
            () => (
              <Stage id="arcade" v={fly(t, [[L(9) - 0.32, 1010, 560, 1.12], [T1, 1040, 540, 1.26]])}>
                <Arcade t={t} cake={false} />
                <Actor t={t} id="tarawhisper" x={560} y={1230} gh={840} mood="sly" />
                <g transform={`translate(1190 440) rotate(${2 + sn(t, 4)}) scale(${popIn(t, wd(9, 'code') - 0.2, 0.45)})`}>
                  <rect x={-330} y={-250} width={660} height={500} rx={28} fill="#fffaf0" stroke={OUT} strokeWidth={8} />
                  <path d="M-330 -140V-222Q-330 -250 -302 -250H302Q330 -250 330 -222V-140Z" fill="url(#lPurple)" stroke={OUT} strokeWidth={8} />
                  <Txt x={0} y={-174} s={56}>
                    SECRET CODE
                  </Txt>
                  {['hide!', 'run!', 'more cake!'].map((w, i) => {
                    const p = popIn(t, wd(9, 'code') + 0.12 + i * 0.3);
                    return (
                      <g key={w} transform={`translate(0 ${-72 + i * 116}) scale(${p})`}>
                        {[...Array(i + 1)].map((_, j) => (
                          <g key={j} transform={`translate(${-272 + j * 80} 0) scale(.58)`}>
                            <Mouse t={t} x={0} y={62} />
                          </g>
                        ))}
                        <Txt x={150} y={16} s={44} c={[ROSE, SEA, PURPLE][i]}>
                          {w}
                        </Txt>
                      </g>
                    );
                  })}
                </g>
                <Mouse t={t} x={1610} y={1000} s={1.7} />
              </Stage>
            ),
          ],
          [
            T1,
            () => {
              const h = popIn(t, wd(9, 'higher', 2) - 0.1);
              return (
                <Stage id="airworld" v={fly(t, [[T1, 960, 540, 1.12], [wd(9, 'frequency'), 960, 540, 1.04], [T2, 960, 540, 1.05]])}>
                  {row(400, 0.7, 0.13, 1)}
                  {row(700, 2.6, 0.29, pr(t, T1 + 0.05, T1 + 0.4))}
                  <g transform="translate(210 306)">
                    <rect x={-90} y={-32} width={180} height={64} rx={32} fill={SEA} stroke="#fff" strokeWidth={5} />
                    <Txt x={0} y={13} s={38}>
                      slow
                    </Txt>
                  </g>
                  <g transform="translate(210 602)">
                    <rect x={-90} y={-32} width={180} height={64} rx={32} fill={ROSE} stroke="#fff" strokeWidth={5} />
                    <Txt x={0} y={13} s={38}>
                      fast
                    </Txt>
                  </g>
                  {h > 0 && (
                    <g>
                      <Graph t={t} x={1560} y={388} w={500} h={262} amp={0.75} waves={2} p={h} c={SEA} run={0.7} />
                      <Graph t={t} x={1560} y={704} w={500} h={262} amp={0.75} waves={7} p={h} run={0.7} />
                    </g>
                  )}
                  <Big t={t} a={wd(9, 'frequency') - 0.08} x={t > wd(9, 'pitch') - 0.1 ? 600 : 960} y={160} s={124} c={ROSE}>
                    FREQUENCY
                  </Big>
                  <Big t={t} a={wd(9, 'pitch') - 0.08} x={1370} y={160} s={124}>
                    PITCH
                  </Big>
                  <Big t={t} a={wd(9, 'Higher', 3) - 0.08} x={960} y={935} s={92} c={SEA}>
                    HIGHER, NOT LOUDER
                  </Big>
                </Stage>
              );
            },
          ],
          [
            T2,
            () => (
              <Stage id="arcade" v={knock(fly(t, [[T2, 860, 460, 1.4], [T3, 860, 430, 1.55]]), t, wd(9, 'Eek'), 10)}>
                <Arcade t={t} />
                <Actor t={t} id="tarawhisper" x={640} y={1270} gh={920} mood="shock" a={-2 * beat(t, wd(9, 'Eek'), 0.5)} />
                <Mouse t={t} x={1210} y={720 - Math.abs(sn(t, 0.7)) * 50} s={1.5} />
                <path d="M1060 722h300v420h-300z" fill="url(#lPurple)" stroke={OUT} strokeWidth={6} />
                <path d="M1044 712h332v34h-332z" fill="url(#lGold)" stroke={OUT} strokeWidth={6} />
                <Big t={t} a={wd(9, 'Eek') - 0.06} x={1080} y={330} s={170} c={ROSE} r={-8}>
                  Eek!
                </Big>
              </Stage>
            ),
            'iris',
            960,
            500,
          ],
          [
            T3,
            () => (
              <Stage id="bay" v={fly(t, [[T3, 1140, 560, 1.4], [L(10), 1120, 540, 1.5]])}>
                <Bay t={t} />
                <Nani t={t} x={NANI[0]} y={NANI[1]} gh={760} pose="sing" mood="happy2" talk={t < wd(9, 'you') + 0.4} cup={1} dog={{look: -1, mood: 'wow'}} bag={{}} />
                {(() => {
                  const [x, y] = spot('nanising', NANI[0], NANI[1], 760, 50, 185);
                  return (
                    <g transform={`translate(${x - 8} ${y + 4}) rotate(${sn(t, 0.8) * 9})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
                      <path d="M0 0Q-22 -30 -44 -34Q-30 -14 0 0Q8 -30 32 -40Q26 -14 0 0Z" fill="#fff" />
                      <path d="M0 0Q-34 40 -66 104L-36 122L-14 104L10 128L32 106L60 116Q34 46 0 0Z" fill="#fff" />
                      <path d="M-60 92L-36 108L-14 90L10 113L32 92L55 102" stroke="#7d45c4" strokeWidth={8} fill="none" />
                      <path d="M-4 24Q-18 56 -26 82M6 26Q14 56 16 84" stroke="#c9c2da" strokeWidth={4} fill="none" />
                    </g>
                  );
                })()}
                <Say t={t} a={wd(9, 'Bless') - 0.06} b={999} x={930} y={300} to={[1230, 468]} s={56}>
                  Bless you.
                </Say>
              </Stage>
            ),
          ],
        ]}
      />
    </g>
  );
};

/* 10 -- out in the garden the sound spreads out */
const S10: S = ({t}) => {
  const T1 = wd(10, 'Same') + 0.0,
    T2 = wd(10, 'and') - 0.12,
    T3 = wd(10, 'Out') - 0.14,
    src: P = [545, 640];
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s10"
        list={[
          [
            0,
            () => (
              <Stage id="garden" v={fly(t, [[L(10) - 0.32, 960, 560, 1.06], [T1, 960, 660, 1.18]])}>
                <Balloon t={t} x={250} y={470} s={0.9} c={0} seed={0.2} len={500} />
                <Balloon t={t} x={1810} y={470} s={0.9} c={2} seed={0.6} len={500} />
                <Shade x={500} y={985} w={110} />
                <Shade x={740} y={985} w={90} />
                <Actor t={t} id="tarawhisper" x={470} y={990} gh={400} />
                <Actor t={t} id="brother" x={730} y={990} gh={400} mood="happy" flip />
                <Nani t={t} x={1390} y={990} gh={400} mood="calm" dog={{look: -0.5}} />
              </Stage>
            ),
          ],
          [
            T1,
            () => (
              <Stage id="garden" v={fly(t, [[T1, 660, 770, 1.55], [wd(10, 'twenty') - 0.3, 700, 760, 1.5], [T2, 1240, 760, 1.4]])}>
                <Shade x={500} y={985} w={120} />
                <Actor t={t} id="tarawhisper" x={470} y={990} gh={480} mood="sly" />
                <Fade t={t} a={wd(10, 'whisper')} from={[600, 610]} to={[1050, 580]} s={0.62} n={10} />
                <Nani t={t} x={1440} y={990} gh={440} mood="calm" />
                <Tape t={t} a={wd(10, 'same', 2)} d={1.1} x0={490} x1={1390} y={1040} label={-66} />
              </Stage>
            ),
          ],
          [
            T2,
            () => (
              <Stage id="garden" v={fly(t, [[T2, 1120, 560, 1.18], [T3, 1080, 540, 1.32]])}>
                <Nani t={t} x={1260} y={1090} gh={800} pose="sing" mood={t > wd(10, 'smiles') - 0.1 ? 'happy2' : 'calm'} cup={1} a={t > wd(10, 'waves') - 0.1 ? sn(t, 0.55) * 2.4 : 0} dog={{look: 0.2, mood: t > wd(10, 'smiles') ? 'full' : 'calm'}} />
                {t > wd(10, 'waves') - 0.1 && [0, 1].map((i) => <path key={i} d={`M${868 - i * 34} ${540 - i * 14}q-26 40 -4 ${88 + i * 26}`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={Math.abs(sn(t, 0.55, i * 0.1))} />)}
              </Stage>
            ),
          ],
          [
            T3,
            () => {
              const v = fly(t, [[T3, 860, 620, 1.35], [wd(10, 'spreads'), 940, 580, 1.14], [L(11), 1010, 560, 1.06]]);
              return (
                <Stage id="garden" v={v} veil={0.12}>
                  {[0, 1, 2, 3, 4].map((i) => {
                    const r = (t - T3 - 0.15) * 620 - i * 330;
                    return r < 40 ? null : <circle key={i} cx={src[0]} cy={src[1]} r={r} fill="none" stroke="#f39a12" strokeWidth={Math.max(1, 26 * cl(190 / r, 0, 1))} opacity={cl(300 / r, 0, 0.9)} />;
                  })}
                  <Shade x={470} y={1000} w={90} />
                  <Actor t={t} id="tarawhisper" x={440} y={1000} gh={450} />
                  <Nani t={t} x={1500} y={1000} gh={420} mood="happy2" />
                  {[...Array(10)].map((_, w) =>
                    [...Array(20)].map((_, i) => {
                      const hx = 120 + i * 90 + (w % 2) * 41,
                        hy = 90 + w * 84 + (rnd(i + w * 21) - 0.5) * 16,
                        dx = hx - src[0],
                        dy = hy - src[1],
                        d = Math.hypot(dx, dy);
                      if (hx > 1290 && hx < 1640 && hy > 540) return null;
                      if (hx > 270 && hx < 640 && hy > 540) return null;
                      const fr = (t - T3 - 0.15) * 620,
                        on = d < fr ? 1 : 0,
                        weak = cl(170 / d, 0, 1),
                        ph = ((d - fr) / 330) * Math.PI * 2,
                        s = -Math.sin(ph) * 44 * Math.pow(weak, 0.75) * on,
                        g = on * Math.pow(0.5 + 0.5 * Math.cos(ph), 3) * cl(weak * 2.4 - 0.28);
                      return (
                        <g key={w + '_' + i} transform={`translate(${hx + (dx / d) * s} ${hy + (dy / d) * s}) scale(.86)`}>
                          <use href={d > 820 ? '#bS' : bit(i * 7 + w * 3, g)} />
                        </g>
                      );
                    }),
                  )}
                  <Big t={t} a={wd(10, 'weakens') - 0.08} x={1170} y={150} s={86} c={ROSE}>
                    WEAKER AND WEAKER
                  </Big>
                </Stage>
              );
            },
          ],
        ]}
      />
    </g>
  );
};

/* 11 -- three steps to the left */
const S11: S = ({t}) => {
  const T1 = wd(11, 'three') - 0.2,
    s1 = wd(11, 'three'),
    s2 = wd(11, 'Three', 2),
    n1 = [0, 1, 2].reduce((n, i) => n + pr(t, s1 + i * 0.26, s1 + i * 0.26 + 0.22), 0),
    n2 = [0, 1, 2].reduce((n, i) => n + pr(t, s2 + i * 0.2, s2 + i * 0.2 + 0.18), 0),
    step = n1 - n2,
    hop = Math.abs(Math.sin((n1 + n2) * Math.PI)) * 26,
    X = 700 - step * 125,
    heard = t > wd(11, 'I') - 0.35;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s11"
        list={[
          [
            0,
            () => (
              <Stage id="hall" v={fly(t, [[L(11) - 0.32, 960, 330, 1.5], [wd(11, 'hall') + 0.2, 960, 520, 1.12], [T1, 620, 640, 1.3]])}>
                <Uncle t={t} y={985} gh={330} mood="calm" />
                <Shade x={350} y={985} w={90} />
                <Actor t={t} id="taraup" x={320} y={985} gh={400} mood="sly" flip />
                <Nani t={t} x={1690} y={985} gh={350} mood="calm" />
              </Stage>
            ),
          ],
          [
            T1,
            () => (
              <g>
                <svg x={0} y={0} width={1130} height={1080} viewBox="0 0 1130 1080" overflow="hidden">
                  <g transform="translate(-280 0)">
                    <Stage id="hall" v={fly(t, [[T1, 760, 670, 1.22], [wd(11, 'Silence'), 720, 675, 1.26], [L(12), 800, 670, 1.28]])}>
                      <ellipse cx={740} cy={1000} rx={150} ry={24} fill="#ffd84a" stroke="#b0660c" strokeWidth={6} opacity={0.35 + 0.65 * cl(1 - step)} />
                      {[1, 2, 3].map((i) => (
                        <g key={i} opacity={cl(n1 - i + 1)} transform={`translate(${740 - i * 125} 1000)`}>
                          <ellipse rx={44} ry={13} fill="none" stroke={PURPLE} strokeWidth={6} strokeDasharray="12 9" />
                          <Txt x={0} y={52} s={36} c={PURPLE}>
                            {i}
                          </Txt>
                        </g>
                      ))}
                      <Shade x={X + 30} y={1000} w={120} />
                      <Actor t={t} id="tarawhisper" x={X} y={1002 - hop} gh={660} mood={t > wd(11, 'Silence') && t < s2 ? 'worry' : 'calm'} a={hop > 2 ? -3 : 0} />
                      {t > wd(11, 'whispers') - 0.1 && t < s2 && <Fade t={t} a={wd(11, 'whispers') - 0.05} from={[X + 140, 500]} to={[X + 620, 420]} s={0.8} />}
                      {t > s2 + 0.5 && [...Array(9)].map((_, i) => {
                        const q = (t - s2 - 0.55) / 0.7 - i * 0.05,
                          [x, y] = line([850, 500], [930 + i * 60, 40], cl(q));
                        return q <= 0 || q >= 1 ? null : <Scrap key={i} x={x} y={y} s={0.8} a={i * 40 + t * 90} />;
                      })}
                    </Stage>
                  </g>
                </svg>
                <svg x={1130} y={0} width={790} height={1080} viewBox="0 0 790 1080" overflow="hidden">
                  <g transform="translate(-600 0)">
                    <Stage id="bay" v={fly(t, [[T1, 1240, 520, 1.5], [s2, 1230, 500, 1.6], [L(12), 1220, 480, 1.72]])}>
                      <Bay t={t} />
                      <Nani t={t} x={NANI[0]} y={NANI[1]} gh={760} mood={heard ? 'sly' : 'calm'} talk={t > wd(11, 'I') && t < wd(11, 'that') + 0.3} lx={heard ? -0.7 : 0.1} shut={heard ? 0 : 0.35} sip={heard ? 0 : 0.7 + 0.3 * sn(t, 2.4)} />
                      <Glow x={1375} y={470} r={120} c="#ffd84a" o={beat(t, wd(11, 'I') - 0.45, 1)} />
                    </Stage>
                  </g>
                </svg>
                <rect x={1120} y={-10} width={20} height={1100} fill="#ffc033" stroke={OUT} strokeWidth={5} />
                <Big t={t} a={wd(11, 'Silence') - 0.06} b={s2 - 0.05} x={1525} y={180} s={92} c={ROSE}>
                  SILENCE
                </Big>
                <Say t={t} a={wd(11, 'I') - 0.06} b={999} x={1500} y={150} to={[1430, 420]} s={56}>
                  I heard that.
                </Say>
              </g>
            ),
          ],
        ]}
      />
      <Big t={t} a={wd(11, 'hall') - 0.08} b={T1 - 0.1} x={960} y={150} s={120}>
        THE HALL?
      </Big>
    </g>
  );
};

/* 12 -- the ceiling is one smooth curve; bounces leave at the angle they came in */
const Lid: React.FC<{y: number; o: number}> = ({y, o}) => {
  const d = `M${px(-G.a - 0.72, 0)[0]} ${G.F + 6}L${[...Array(61)]
    .map((_, i) => {
      const g = Math.PI * (1 - i / 60);
      return px((G.a + 0.72) * Math.cos(g), (G.b + 0.72) * Math.sin(g)).join(' ');
    })
    .join('L')}L${px(G.a + 0.72, 0)[0]} ${G.F + 6}Z`;
  return o <= 0 ? null : (
    <g transform={`translate(0 ${y})`} opacity={o} stroke={OUT} strokeWidth={7} strokeLinejoin="round">
      <path d={d} fill="url(#gSilver)" />
      <path d="M150 640Q250 330 560 206" stroke="#ffffff" strokeWidth={34} fill="none" strokeLinecap="round" opacity=".9" />
      <path d="M130 760Q134 730 138 710" stroke="#ffffff" strokeWidth={30} fill="none" strokeLinecap="round" opacity=".9" />
      <path d="M1780 700Q1690 400 1440 262" stroke="#8fa0b8" strokeWidth={16} fill="none" strokeLinecap="round" opacity=".6" />
      <rect x={-10} y={G.F - 40} width={1940} height={50} rx={20} fill="url(#gSilver)" />
      <path d="M930 110Q920 70 960 66Q1000 70 990 110Z" fill="url(#gSilver)" />
      <circle cx={960} cy={34} r={40} fill="url(#lGold)" />
    </g>
  );
};
const Wedge: React.FC<{at: P; a: number; b: number; r: number; c: string; p: number}> = ({at, a, b, r, c, p}) => {
  const m = mix(a, b, p),
    e = (g: number) => `${at[0] + Math.cos(g) * r} ${at[1] + Math.sin(g) * r}`;
  return p <= 0 ? null : <path d={`M${at[0]} ${at[1]}L${e(a)}A${r} ${r} 0 0 ${b > a ? 1 : 0} ${e(m)}Z`} fill={c} opacity={0.8} stroke="#fff" strokeWidth={5} strokeLinejoin="round" />;
};
const S12: S = ({t}) => {
  const T1 = wd(12, 'ceiling') - 0.55,
    T2 = wd(12, 'lid') - 0.35,
    land = wd(12, 'dish') + 0.02,
    T3 = wd(12, 'light') - 0.25,
    R = ray(-G.c, (66 * Math.PI) / 180),
    hit = px(R.hit[0], R.hit[1]),
    inA = Math.atan2(R.dir[1], -R.dir[0]), // screen angle back to where it came from
    outA = Math.atan2(-R.out[1], R.out[0]),
    nA = Math.atan2(-R.n[1], R.n[0]),
    go = wd(12, 'Sound') - 0.05,
    bt = wd(12, 'bounces'),
    end = wd(12, 'angle') + 0.2,
    d = t < bt ? R.r1 * cl((t - go) / (bt - go)) : R.r1 + 9 * cl((t - bt) / 1.1),
    ball = px(...along(R, d)),
    e1 = px(...along(R, Math.max(0, R.r1 - 6))),
    e2 = px(...along(R, R.r1 + 6));
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s12"
        list={[
          [
            0,
            () => (
              <Stage id="hall" v={fly(t, [[L(12) - 0.32, 700, 640, 1.35], [T1, 760, 300, 1.5]])}>
                <Uncle t={t} x={1250} y={1010} gh={330} mood="calm" />
                <Actor t={t} id="taraup" x={640} y={1080} gh={640} mood="shock" flip lx={-0.4} ly={-0.9} />
              </Stage>
            ),
          ],
          [
            T1,
            () => {
              const p = pr(t, wd(12, 'smooth') - 0.15, wd(12, 'curve') + 0.35, eio);
              return (
                <Stage id="ceiling" v={fly(t, [[T1, 960, 620, 1.35], [wd(12, 'smooth'), 960, 520, 1.12], [T2, 960, 500, 1.03]])}>
                  <g fill="none" strokeLinecap="round">
                    <path d="M20 0C160 420 520 712 960 712S1760 420 1900 0" pathLength={1} strokeDasharray={`${p} 2`} stroke="#fff" strokeWidth={34} opacity={p > 0 ? 0.95 : 0} />
                    <path d="M20 0C160 420 520 712 960 712S1760 420 1900 0" pathLength={1} strokeDasharray={`${p} 2`} stroke="#ffb52e" strokeWidth={18} opacity={p > 0 ? 1 : 0} />
                  </g>
                  {[0, 1, 2].map((i) => (
                    <Pigeon key={i} t={t} x={690 + i * 130 + (i === 2 ? 190 : 0)} y={i === 2 ? 1000 : 1004} s={0.8} flip={i === 2} wow={t > wd(12, 'curve')} />
                  ))}
                  <Big t={t} a={wd(12, 'smooth') - 0.08} x={960} y={330} s={118}>
                    ONE SMOOTH CURVE
                  </Big>
                </Stage>
              );
            },
          ],
          [
            T2,
            () => {
              const y = t < land ? mix(-800, 0, pr(t, T2 + 0.1, land, (x) => x * x)) : -Math.abs(Math.sin((t - land) * 11)) * 26 * Math.exp(-(t - land) * 6),
                o = 1 - pr(t, land + 0.35, land + 0.8),
                v = knock(fly(t, [[T2, 960, 540, 1], [land + 0.5, 960, 540, 1], [go + 0.45, hit[0] + 90, hit[1] + 250, 1.75], [end, hit[0] + 110, hit[1] + 235, 1.85], [T3, hit[0] + 110, hit[1] + 235, 1.8]], 0.4), t, land, 24);
              return (
                <Oval t={t} v={v} id="ov12" note={o < 0.5}>
                  <OvalParty t={t} />
                  <OvalTara t={t} id="taraup" mood="shock" />
                  <OvalNani t={t} mood="happy2" />
                  {[0, 1].map((i) => {
                    const g = 2.05 + i * 0.13,
                      [x, y] = px((G.a + 0.72) * Math.cos(g), (G.b + 0.72) * Math.sin(g));
                    return <Pigeon key={i} t={t} x={x} y={y + 6} s={0.55} wow={t > bt} />;
                  })}
                  {t > go && (
                    <g>
                      <path d={`M${e1.join(' ')}L${(t < bt ? ball : hit).join(' ')}${t > bt ? 'L' + ball.join(' ') : ''}`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      <path d={`M${e1.join(' ')}L${(t < bt ? ball : hit).join(' ')}${t > bt ? 'L' + ball.join(' ') : ''}`} stroke="#f39a12" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      <Wedge at={hit} a={nA} b={inA + (inA - nA > Math.PI ? -2 * Math.PI : inA - nA < -Math.PI ? 2 * Math.PI : 0)} r={130} c={ROSE} p={pr(t, wd(12, 'same') - 0.1, wd(12, 'same') + 0.3)} />
                      <Wedge at={hit} a={nA} b={outA} r={130} c={SEA} p={pr(t, wd(12, 'angle') - 0.2, wd(12, 'angle') + 0.2)} />
                      {t > bt + 0.4 && <path d={`M${hit.join(' ')}l${Math.cos(nA) * 230} ${Math.sin(nA) * 230}`} stroke={PURPLE} strokeWidth={7} strokeDasharray="16 13" strokeLinecap="round" opacity={pr(t, bt + 0.4, bt + 0.8)} />}
                      <circle cx={ball[0]} cy={ball[1]} r={d >= R.r1 + 9 ? 0.01 : 17} fill="url(#aGold)" stroke="#a45a06" strokeWidth={5} />
                      {beat(t, bt, 0.35) > 0 && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${hit[0]} ${hit[1]}m${Math.cos(nA + (i - 2) * 0.6) * 34} ${Math.sin(nA + (i - 2) * 0.6) * 34}l${Math.cos(nA + (i - 2) * 0.6) * 44} ${Math.sin(nA + (i - 2) * 0.6) * 44}`} stroke={MARI} strokeWidth={9} strokeLinecap="round" opacity={beat(t, bt, 0.35)} />)}
                    </g>
                  )}
                  <Lid y={y} o={o} />
                  <Big t={t} a={wd(12, 'same') - 0.08} x={hit[0] + 130} y={hit[1] + 400} s={64}>
                    SAME ANGLE IN AND OUT
                  </Big>
                </Oval>
              );
            },
          ],
          [
            T3,
            () => {
              const m: P = [960, 780],
                p = pr(t, T3 + 0.1, wd(12, 'off', 2) + 0.05, (x) => x),
                q = pr(t, wd(12, 'off', 2) + 0.05, wd(12, 'mirror') + 0.05, (x) => x),
                s: P = [470, 330],
                e: P = [1450, 330],
                a = line(s, m, p),
                b = line(m, e, q);
              return (
                <Stage id="airworld_blur" v={fly(t, [[T3, 960, 560, 1.12], [L(13), 960, 560, 1.05]])}>
                  <g stroke={OUT} strokeWidth={7} strokeLinejoin="round">
                    <rect x={470} y={780} width={980} height={70} rx={26} fill="url(#lGold)" />
                    <path d="M510 776H1410V800H510Z" fill="#d8f2ff" />
                    <path d="M600 788h180M860 788h60" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
                  </g>
                  <g strokeLinecap="round" strokeLinejoin="round" fill="none">
                    <path d={`M${s.join(' ')}L${a.join(' ')}${q > 0 ? 'L' + b.join(' ') : ''}`} stroke="#fff" strokeWidth={46} opacity={0.85} />
                    <path d={`M${s.join(' ')}L${a.join(' ')}${q > 0 ? 'L' + b.join(' ') : ''}`} stroke="#ffc72e" strokeWidth={24} />
                  </g>
                  <Wedge at={m} a={-Math.PI / 2} b={Math.atan2(s[1] - m[1], s[0] - m[0])} r={150} c={ROSE} p={q} />
                  <Wedge at={m} a={-Math.PI / 2} b={Math.atan2(e[1] - m[1], e[0] - m[0])} r={150} c={SEA} p={q} />
                  <path d="M960 776V470" stroke={PURPLE} strokeWidth={8} strokeDasharray="18 14" strokeLinecap="round" />
                  <g transform={`translate(${s[0]} ${s[1]}) rotate(42.5)`} stroke={OUT} strokeWidth={7} strokeLinejoin="round">
                    <rect x={-250} y={-34} width={180} height={68} rx={18} fill="url(#lPurple)" />
                    <path d="M-76 -40L20 -66V66L-76 40Z" fill="url(#lGold)" />
                    <ellipse cx={20} rx={15} ry={66} fill="#fff6cf" />
                    <rect x={-190} y={-46} width={50} height={18} rx={8} fill="#ee6b88" />
                  </g>
                </Stage>
              );
            },
          ],
        ]}
      />
    </g>
  );
};

/* 13 -- a flat ceiling, a curve, and two special spots */
const S13: S = ({t}) => {
  const T1 = wd(13, 'Whisper') - 0.16,
    mor = pr(t, wd(13, 'But') - 0.05, wd(13, 'curve') + 0.5, eio),
    fd = 26 * pr(t, wd(13, 'send') - 0.3, wd(13, 'room') + 0.1, (x) => x),
    fo = 1 - pr(t, wd(13, 'But') - 0.1, wd(13, 'But') + 0.3),
    go = wd(13, 'one') + 0.1,
    d = PATH * cl((t - go) / (wd(13, 'other') - go)),
    done = t > wd(13, 'other');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s13"
        list={[
          [
            0,
            () => (
              <Oval t={t} v={fly(t, [[L(13) - 0.32, 960, 540, 1.06], [wd(13, 'But'), 960, 540, 0.985], [T1, 960, 540, 1]], 0.3)} p={mor} id="ov13a" spots={[popIn(t, wd(13, 'two') - 0.05), popIn(t, wd(13, 'spots') - 0.05)]}>
                {fd > 0 && fo > 0 && (
                  <g opacity={fo} fill="none" strokeLinejoin="round" strokeLinecap="round">
                    {ANG(13, 26, 154).map((g, i) => {
                      const pts = flatWay(-G.c, g, fd),
                        s = 'M' + pts.map((q) => px(q[0], q[1]).join(' ')).join('L'),
                        [x, y] = px(...pts[pts.length - 1]);
                      return (
                        <g key={i}>
                          <path d={s} stroke="#fff" strokeWidth={11} opacity={0.85} />
                          <path d={s} stroke={ROSE} strokeWidth={5} />
                          <circle cx={x} cy={y} r={12} fill={ROSE} stroke="#7a1f3a" strokeWidth={4} />
                        </g>
                      );
                    })}
                  </g>
                )}
                <OvalParty t={t} />
                <OvalTara t={t} id={t > wd(13, 'But') ? 'taraup' : 'tarawhisper'} mood={t > wd(13, 'But') ? 'happy2' : 'calm'} />
                <OvalNani t={t} mood={mor > 0.5 ? 'happy2' : 'calm'} />
              </Oval>
            ),
          ],
          [
            T1,
            () => (
              <Oval t={t} v={fly(t, [[T1, 420, 740, 1.8], [go + 0.1, 440, 730, 1.7], [wd(13, 'every') + 0.2, 900, 540, 1.04], [wd(13, 'ceiling', 2) + 0.2, 960, 540, 1.02], [wd(13, 'other') + 0.1, 1380, 680, 1.55], [L(14), 1420, 700, 1.7]], 0.3)} id="ov13b" spots={[1, 1]}>
                <Ways d={d} n={17} a={16} b={164} />
                <OvalParty t={t} />
                <OvalTara t={t} />
                <OvalNani t={t} mood={done ? 'shock' : 'calm'} />
                <Glow x={px(G.c, 0)[0]} y={G.Y} r={90 + 40 * beat(t, wd(13, 'other'), 0.8)} c="#ffd84a" o={done ? 0.9 : 0} />
              </Oval>
            ),
          ],
        ]}
      />
      <Big t={t} a={wd(12, 'reflection') - 0.08} b={wd(13, 'send') + 0.2} x={960} y={520} s={150}>
        REFLECTION
      </Big>
      <Big t={t} a={wd(13, 'over') - 0.1} b={wd(13, 'But')} x={960} y={640} s={100} c={ROSE}>
        ALL OVER THE ROOM
      </Big>
      <Big t={t} a={wd(13, 'two') - 0.05} b={T1 + 0.2} x={960} y={520} s={120} c="#c2410c">
        2 SPECIAL SPOTS
      </Big>
    </g>
  );
};

/* 14 -- hundreds of scraps arrive together */
const S14: S = ({t}) => {
  const T1 = wd(14, 'first') - 0.35,
    T2 = wd(14, 'second') - 0.4,
    at: P = [1378, 470],
    come = wd(14, 'Hundreds') - 0.1,
    arr = wd(14, 'together') + 0.1,
    ups = [wd(14, 'together') + 0.05, wd(14, 'add'), wd(14, 'one'), wd(14, 'hear')],
    size = ups.reduce((m, a, i) => m + [0.55, 0.55, 0.6, 0.7][i] * popIn(t, a, 0.4), 0);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s14"
        list={[
          [
            0,
            () => (
              <Stage id="bay" v={fly(t, [[L(14) - 0.32, 1180, 460, 1.25], [arr, 1160, 420, 1.45], [T1, 1180, 420, 1.55]])}>
                <Bay t={t} />
                <Nani t={t} x={NANI[0]} y={NANI[1]} gh={760} mood={t > ups[3] ? 'happy' : 'calm'} lx={-0.3} dog={{}} bag={{}} />
                <Glow x={at[0]} y={at[1]} r={90 + size * 60} c="#ffd84a" o={0.85 * cl(size)} />
                {[...Array(170)].map((_, i) => {
                  const g = Math.PI * (1.02 + 0.96 * rnd(i * 3)),
                    q = cl((t - come) / (arr - come - rnd(i) * 0.1)),
                    D = (760 + rnd(i * 7) * 420) * (1 - q);
                  if (q >= 1 || q <= 0) return null;
                  const x = at[0] + Math.cos(g) * D * 1.25,
                    y = at[1] + Math.sin(g) * D * 0.72;
                  return (
                    <g key={i} transform={`translate(${x} ${y}) rotate(${i * 47 + t * 160 * (rnd(i) - 0.5)})`}>
                      <path d="M-15 -11l12 3l14 -4l-3 13l4 10l-13 -3l-13 4l2 -12z" fill={i % 3 ? '#ffd84a' : '#fff3b8'} stroke="#a45a06" strokeWidth={3} strokeLinejoin="round" />
                    </g>
                  );
                })}
                {size > 0 && (
                  <g transform={`translate(${at[0] - 440} ${at[1] - 150}) rotate(${sn(t, 1.7) * 3}) scale(${size})`}>
                    <Scrap x={0} y={0}>
                      psst
                    </Scrap>
                  </g>
                )}
              </Stage>
            ),
          ],
          [
            T1,
            () => {
              const on = popIn(t, wd(14, 'spot') - 0.15, 0.5);
              return (
                <Stage id="hall" v={fly(t, [[T1, 700, 640, 1.2], [wd(14, 'spot') + 0.35, 760, 720, 1.4], [wd(14, 'shoes'), 820, 960, 2.7], [T2, 820, 960, 2.8]])}>
                  <g opacity={0.9}>
                    {[0, 1, 2].map((i) => {
                      const q = (t * 0.7 + i / 3) % 1;
                      return <ellipse key={i} cx={690} cy={985} rx={(200 + q * 220) * on} ry={(36 + q * 40) * on} fill="none" stroke="#f39a12" strokeWidth={8} opacity={1 - q} />;
                    })}
                    <ellipse cx={690} cy={985} rx={215 * on} ry={40 * on} fill="#ffd84a" stroke="#b0660c" strokeWidth={8} />
                    <ellipse cx={690} cy={981} rx={170 * on} ry={28 * on} fill="#ffe98a" />
                  </g>
                  <Actor t={t} id="taraup" x={690} y={1000} gh={760} mood={t > wd(14, 'under') ? 'shock' : 'calm'} flip ly={t > wd(14, 'spot') ? 1 : -0.6} />
                  <Mouse t={t} x={1000} y={1000} s={1} flip />
                  <Big t={t} a={wd(14, 'spot') - 0.08} x={985} y={838} s={62} c="#c2410c">
                    SPOT 1
                  </Big>
                </Stage>
              );
            },
          ],
          [
            T2,
            () => {
              const on = popIn(t, wd(14, 'second') - 0.05, 0.5),
                res = popIn(t, wd(14, 'chair') - 0.08, 0.4);
              return (
                <Stage id="bay" v={fly(t, [[T2, 1290, 760, 1.55], [wd(14, "Nani's"), 1250, 680, 1.35], [L(15), 1230, 600, 1.18]])}>
                  <Bay t={t} />
                  {[0, 1, 2].map((i) => {
                    const q = (t * 0.7 + i / 3) % 1;
                    return <ellipse key={i} cx={1330} cy={1018} rx={(330 + q * 200) * on} ry={(46 + q * 34) * on} fill="none" stroke="#f39a12" strokeWidth={8} opacity={1 - q} />;
                  })}
                  <ellipse cx={1330} cy={1018} rx={345 * on} ry={48 * on} fill="#ffd84a" stroke="#b0660c" strokeWidth={8} />
                  <Nani t={t} x={NANI[0]} y={NANI[1]} gh={760} mood="sly" cup={1} dog={{look: -0.6}} bag={{}} />
                  <Big t={t} a={wd(14, 'second') - 0.05} b={wd(14, 'chair') + 0.1} x={960} y={640} s={90} c="#c2410c">
                    SPOT 2
                  </Big>
                  <g transform={`translate(1370 238) rotate(${sn(t, 2.6) * 3}) scale(${res})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round">
                    <rect x={-172} y={-42} width={344} height={84} rx={16} fill="url(#lGold)" />
                    <rect x={-158} y={-30} width={316} height={60} rx={10} fill="#fffaf0" strokeWidth={3} />
                    <g stroke="none">
                      <Txt x={0} y={17} s={48} c={PURPLE}>
                        RESERVED
                      </Txt>
                    </g>
                  </g>
                </Stage>
              );
            },
          ],
        ]}
      />
    </g>
  );
};

/* 15 -- the whispering gallery: the sound creeps along the wall */
const WALL: [number, number][] = [[205, 640], [330, 622], [520, 598], [760, 580], [960, 574], [1180, 572], [1400, 576], [1600, 586], [1760, 606]];
const onWall = (q: number): P => {
  const f = cl(q) * (WALL.length - 1),
    i = Math.min(WALL.length - 2, Math.floor(f));
  return [mix(WALL[i][0], WALL[i + 1][0], f - i), mix(WALL[i][1], WALL[i + 1][1], f - i)];
};
const S15: S = ({t}) => {
  const T1 = wd(15, 'Gol') - 0.3,
    T2 = wd(15, "Nani's") - 0.16,
    go = wd(15, 'whisper') + 0.05,
    end = wd(15, 'far') + 0.1,
    q = (t - go) / (end - go),
    roll = pr(t, wd(15, 'Old') - 0.05, wd(15, 'builders') + 0.35);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s15"
        list={[
          [
            0,
            () => (
              <Stage id="gumbaz" v={fly(t, [[L(15) - 0.32, 1300, 400, 1.5], [T1, 1130, 480, 1.25]])}>
                <g transform={`translate(1180 420) rotate(${-2 + sn(t, 5)})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
                  <rect x={-330 * roll} y={-210} width={660 * roll} height={420} fill="#3f7fc4" />
                  <clipPath id="bp15">
                    <rect x={-330 * roll} y={-210} width={660 * roll} height={420} />
                  </clipPath>
                  <g clipPath="url(#bp15)" fill="none" stroke="#eaf6ff" strokeWidth={5}>
                    {[...Array(11)].map((_, i) => <path key={i} d={`M${-300 + i * 60} -210V210M-330 ${-200 + i * 40}H330`} stroke="#7fb4e8" strokeWidth={1.6} />)}
                    <path d="M-210 150V40A210 190 0 0 1 210 40V150Z" strokeDasharray={1400} strokeDashoffset={1400 * (1 - pr(t, wd(15, 'builders'), wd(15, 'tricks') + 0.2))} />
                    <path d="M-250 150H250M-250 172H250M0 -176V40M-210 40H210" strokeWidth={3} strokeDasharray="12 9" />
                    <circle cx={0} cy={40} r={10} fill="#ffd84a" stroke="none" />
                  </g>
                  {[-1, 1].map((d) => (
                    <g key={d}>
                      <rect x={d * 330 * roll - 22} y={-232} width={44} height={464} rx={20} fill="url(#lCream)" />
                      <circle cx={d * 330 * roll} cy={-240} r={16} fill="url(#lGold)" />
                      <circle cx={d * 330 * roll} cy={240} r={16} fill="url(#lGold)" />
                    </g>
                  ))}
                </g>
                <Pigeon t={t} x={980} y={722} s={1.15} />
                <Pigeon t={t} x={1390} y={722} s={1.15} flip wow={t > wd(15, 'tricks')} />
              </Stage>
            ),
          ],
          [
            T1,
            () => {
              const v = fly(t, [[T1, 960, 480, 1.04], [go - 0.2, 560, 580, 1.45], [go + 0.25, 640, 580, 1.4], [end - 0.2, 1500, 570, 1.45], [T2, 1500, 560, 1.4]]),
                N = 24;
              return (
                <Stage id="gumbaz" v={v}>
                  {t > go && (
                    <g>
                      <path d={'M' + [...Array(40)].map((_, i) => onWall((cl(q) * i) / 39).join(' ')).join('L')} stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
                      <path d={'M' + [...Array(40)].map((_, i) => onWall((cl(q) * i) / 39).join(' ')).join('L')} stroke="#ffb52e" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      {[...Array(N)].map((_, i) => {
                        const u = q - (i / N) * 0.27;
                        if (u <= 0 || u >= 1) return null;
                        const [x, y] = onWall(u);
                        return <Scrap key={i} x={x} y={y + (rnd(i) - 0.5) * 78 + Math.abs(sn(t, 0.4, rnd(i * 3))) * -10} s={0.42 + rnd(i * 5) * 0.25} a={i * 37 + t * 90} />;
                      })}
                    </g>
                  )}
                  <Pigeon t={t} x={118} y={720} s={1.7} talk={t > go - 0.1 && t < go + 0.9 ? Math.abs(sn(t, 0.3)) : 0} />
                  <Pigeon t={t} x={1830} y={712} s={1.35} flip wow={q >= 0.98} />
                  {q >= 1 && [0, 1, 2].map((i) => <path key={i} d={`M${1770 + i * 40} ${510 - Math.abs(i - 1) * -14}l${(i - 1) * 20} -38`} stroke={ROSE} strokeWidth={11} strokeLinecap="round" />)}
                </Stage>
              );
            },
          ],
          [
            T2,
            () => (
              <Stage id="bay" v={fly(t, [[T2, 1160, 590, 1.35], [L(16), 1140, 540, 1.6]])}>
                <Bay t={t} />
                <Nani t={t} x={NANI[0]} y={NANI[1]} gh={760} mood="happy" sip={0.3 + 0.5 * pr(t, wd(15, 'tea') - 0.2, wd(15, 'tea') + 0.3)} dog={{look: -0.8}} bag={{}} />
                {[0, 1, 2].map((i) => <Samosa key={i} x={896 + i * 44} y={751 - (i % 2) * 3} s={0.62} />)}
                <Big t={t} a={wd(15, 'tea') - 0.08} x={960} y={330} s={84} c={ROSE}>
                  WITH TEA
                </Big>
              </Stage>
            ),
          ],
        ]}
      />
      <Big t={t} a={wd(15, 'Gol') - 0.08} b={go + 0.1} x={960} y={150} s={118}>
        GOL GUMBAZ
      </Big>
      <Big t={t} a={wd(15, 'Karnataka') - 0.08} b={go + 0.1} x={960} y={270} s={66} c={SEA}>
        Karnataka
      </Big>
      <Big t={t} a={wd(15, 'around') - 0.08} b={T2} x={960} y={160} s={100} c={ROSE}>
        ROUND THE WALL
      </Big>
    </g>
  );
};

/* 16 -- forty years of parties */
const HATS = [ROSE, MARI, SEA, PURPLE, '#3f8fe0'];
const S16: S = ({t}) => {
  const a0 = wd(16, 'every') - 0.1,
    a1 = wd(16, 'years') + 0.1,
    T1 = wd(16, 'knows') - 0.55,
    T2 = wd(16, 'and') - 0.05,
    year = t < a0 ? 40 : Math.max(1, Math.min(40, Math.ceil(40 * pr(t, a0, a1, (x) => x)))),
    hit = wd(16, 'broke') + 0.05,
    fall = pr(t, wd(16, 'broke') - 0.3, hit, ei),
    fat = pr(t, wd(16, 'feeds'), wd(16, 'dog') + 0.6, (x) => x);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s16"
        list={[
          [
            0,
            () => {
              const n = Math.floor(year / 2);
              return (
                <Stage id="bay" v={fly(t, [[L(16) - 0.32, 1200, 600, 1.3], [a0, 1130, 580, 1.12], [T1, 1110, 580, 1.06]])}>
                  <Bay t={t} />
                  {[0, 1, 2, 3].map((i) => (
                    <Balloon key={i} t={t} x={[830, 960, 1610, 1740][i]} y={[250, 170, 190, 270][i]} s={1.05} c={(n + i) % 4} seed={i * 0.2} len={600} />
                  ))}
                  <Nani t={t} x={NANI[0]} y={NANI[1]} gh={760} mood={n % 2 ? 'happy2' : 'happy'} cup={n % 2} dog={{look: n % 2 ? -0.6 : 0.4, mood: n % 3 ? 'calm' : 'wow'}} bag={{}} />
                  <g transform="translate(1556 782) rotate(8) scale(.8)" stroke={OUT} strokeWidth={5} strokeLinejoin="round">
                    <path d="M-34 0L0 -84L34 0Q0 14 -34 0Z" fill={HATS[n % 5]} />
                    <path d="M-20 -34l34 12M-26 -14l50 14" stroke="#fff" strokeWidth={6} />
                    <circle cy={-86} r={12} fill="#fff3b8" />
                  </g>
                  {t > a0 && (
                    <g transform="translate(640 560)">
                      <rect x={-190} y={-150} width={380} height={300} rx={26} fill="#fffaf0" stroke={OUT} strokeWidth={8} />
                      <path d="M-190 -66V-124Q-190 -150 -164 -150H164Q190 -150 190 -124V-66Z" fill={HATS[n % 5]} stroke={OUT} strokeWidth={8} />
                      <Txt x={0} y={-90} s={50}>
                        PARTY
                      </Txt>
                      <Txt x={0} y={98} s={176} c={PURPLE}>
                        {year}
                      </Txt>
                    </g>
                  )}
                  <Confetti t={t} a={a1 - 0.05} x={640} y={420} n={44} />
                </Stage>
              );
            },
          ],
          [
            T1,
            () => (
              <Stage id="arcade" v={knock(fly(t, [[T1, 1010, 560, 1.18], [hit, 1040, 650, 1.24], [T2, 1000, 660, 1.34]]), t, hit, 18)}>
                <Hearth t={t} />
                <Gift x={1660} y={960} w={150} h={120} c={0} />
                <g stroke={OUT} strokeWidth={6}>
                  <path d="M640 742V1000M800 742V1000" stroke={OUT} strokeWidth={24} />
                  <path d="M640 742V1000M800 742V1000" stroke="#c4874a" strokeWidth={13} />
                  <rect x={590} y={720} width={260} height={30} rx={8} fill="url(#lWood)" />
                </g>
                {fall < 1 ? <BlueLamp t={t} x={mix(720, 905, fall)} y={mix(720, 985, fall * fall)} s={1.05} a={fall * 88} /> : <BlueLamp t={t} x={860} y={1000} s={1.05} broken={1} />}
                {beat(t, hit, 0.5) > 0 && [...Array(9)].map((_, i) => {
                  const u = t - hit,
                    g = Math.PI * (1.1 + 0.1 * i);
                  return <path key={i} d="M-12 8L0 -14L13 9Z" transform={`translate(${880 + Math.cos(g) * u * 620} ${960 + Math.sin(g) * u * 700 + u * u * 1300}) rotate(${u * 900 + i * 40})`} fill="#3f8fe0" stroke={OUT} strokeWidth={3} />;
                })}
                <Actor t={t} id="brother" x={1290} y={1075} gh={780} mood={t > hit ? 'worry' : 'shock'} lx={t > hit + 0.5 ? 0.9 : -0.8} ly={0.3} />
                <Big t={t} a={hit} x={760} y={430} s={120} c={ROSE} r={-7}>
                  CRASH!
                </Big>
              </Stage>
            ),
          ],
          [
            T2,
            () => (
              <Stage id="arcade" v={fly(t, [[T2, 1010, 600, 1.3], [L(17), 1060, 650, 1.45]])}>
                <Hearth t={t} />
                <Actor t={t} id="uncle" x={700} y={1100} gh={700} mood="happy" lx={0.6} ly={0.8} />
                <Dog t={t} x={1240} y={1040} s={1.75} fat={fat} look={-0.7} mood={fat > 0.7 ? 'full' : 'wow'} />
                {[...Array(6)].map((_, i) => {
                  const a = T2 + 0.35 + i * 0.36,
                    p = cl((t - a) / 0.42),
                    [x0, y0] = spot('uncle', 700, 1100, 700, 600, 40);
                  if (p >= 1) return null;
                  const [x, y] = line([x0, y0], [1212, 780], p);
                  return p <= 0 && i > 0 && t < a - 0.36 ? null : <Samosa key={i} x={p <= 0 ? x0 : x} y={(p <= 0 ? y0 : y) + Math.sin(p * Math.PI) * 50} s={0.95 * (1 - 0.45 * p * p)} a={p * 360} />;
                })}
              </Stage>
            ),
          ],
        ]}
      />
    </g>
  );
};

/* 17 -- it works both ways */
const S17: S = ({t}) => {
  const T1 = wd(17, 'Tara') - 0.3,
    T2 = wd(17, 'out') - 0.18,
    d1 = PATH * pr(t, wd(17, 'trick') - 0.1, wd(17, 'works') + 0.35, (x) => x),
    d2 = PATH * pr(t, wd(17, 'both') - 0.05, wd(17, 'ways') + 0.35, (x) => x),
    ear: P = [882, 450],
    c0 = wd(17, 'empty') - 0.1,
    c1 = wd(17, 'ear') + 0.15,
    ans = wd(17, 'Stand') - 0.08;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s17"
        list={[
          [
            0,
            () => (
              <Oval t={t} v={fly(t, [[L(17) - 0.32, 960, 540, 1.02], [T1, 700, 640, 1.2]], 0.3)} id="ov17" spots={[1, 1]}>
                {t < wd(17, 'both') - 0.02 ? <Ways d={d1} n={11} /> : <Ways x0={G.c} d={d2} n={11} />}
                <OvalParty t={t} />
                <OvalTara t={t} id={t > wd(17, 'both') ? 'taraears' : 'tarawhisper'} mood={t > wd(17, 'ways') ? 'shock' : 'calm'} />
                <OvalNani t={t} mood="happy2" talk={t > wd(17, 'both') - 0.1} />
                {[0, 1].map((i) => {
                  const p = popIn(t, wd(17, i ? 'ways' : 'both') - 0.1);
                  return <path key={i} d={`M${i ? 1240 : 680} ${i ? 640 : 540}h${(i ? -1 : 1) * 560 * p}m${i ? 46 : -46} -40l${i ? -46 : 46} 40l${i ? 46 : -46} 40`} stroke="#fff" strokeWidth={46 * (p > 0 ? 1 : 0)} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
                })}
                {[0, 1].map((i) => {
                  const p = popIn(t, wd(17, i ? 'ways' : 'both') - 0.1);
                  return <path key={i} d={`M${i ? 1240 : 680} ${i ? 640 : 540}h${(i ? -1 : 1) * 560 * p}m${i ? 46 : -46} -40l${i ? -46 : 46} 40l${i ? 46 : -46} 40`} stroke={i ? SEA : ROSE} strokeWidth={26 * (p > 0 ? 1 : 0)} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
                })}
              </Oval>
            ),
          ],
          [
            T1,
            () => {
              const s = wd(17, 'Sorry') - 0.06,
                w = popIn(t, s, 0.4),
                up = pr(t, s + 0.45, s + 1, ei);
              return (
                <Stage id="hall" v={fly(t, [[T1, 860, 620, 1.2], [s, 900, 560, 1.45], [T2, 910, 500, 1.55]])}>
                  <Shade x={740} y={1010} w={190} />
                  <ellipse cx={730} cy={1012} rx={210} ry={34} fill="#ffd84a" stroke="#b0660c" strokeWidth={7} />
                  <Actor t={t} id="tarawhisper" x={680} y={1016} gh={740} mood="worry" />
                  {t < s && [0, 1, 2].map((i) => <circle key={i} cx={960 + i * 44} cy={420} r={11 * popIn(t, wd(17, 'hardest') + i * 0.16)} fill={ROSE} stroke="#fff" strokeWidth={5} />)}
                  {w > 0 && (
                    <g transform={`translate(${1060 + up * 160} ${420 - up * 520}) scale(${w * 1.5}) rotate(${sn(t, 2) * 3})`}>
                      <Scrap x={0} y={0}>
                        SORRY
                      </Scrap>
                    </g>
                  )}
                </Stage>
              );
            },
          ],
          [
            T2,
            () => {
              const froze = t > wd(17, 'move');
              return (
                <Stage id="hall" v={fly(t, [[T2, 960, 560, 1.12], [c1, 900, 500, 1.4], [L(18), 880, 480, 1.55]])}>
                  <ellipse cx={810} cy={1100} rx={230} ry={36} fill="#ffd84a" stroke="#b0660c" strokeWidth={7} />
                  {t < c1 - 0.28 ? <Actor t={t} id="taraup" x={830} y={1110} gh={780} mood="worry" flip lx={-0.4} ly={-0.6} /> : <Actor t={t} id="tarashock" x={810} y={1110} gh={780} mood="shock" lx={froze ? 0 : 0.9} sq={0} shut={0} />}
                  {[...Array(60)].map((_, i) => {
                    const g = Math.PI * (1.45 + 0.5 * rnd(i * 3)),
                      q = cl((t - c0) / (c1 - c0 - rnd(i) * 0.08)),
                      D = (620 + rnd(i * 7) * 300) * (1 - q);
                    return q >= 1 || q <= 0 ? null : <Scrap key={i} x={ear[0] + Math.cos(g) * D * 1.2} y={ear[1] + Math.sin(g) * D * 0.8} s={0.34} a={i * 47 + t * 120} />;
                  })}
                  <Glow x={ear[0]} y={ear[1]} r={130} c="#ffd84a" o={0.85 * pr(t, c1 - 0.2, c1) * (0.7 + 0.3 * Math.abs(sn(t, 0.8)))} />
                  <Say t={t} a={ans} b={wd(17, 'Do') - 0.02} x={1190} y={300} to={ear} s={58}>
                    Stand there.
                  </Say>
                  <Say t={t} a={wd(17, 'Do') - 0.06} b={999} x={1190} y={300} to={ear} s={58} c={ROSE}>
                    Do not move.
                  </Say>
                </Stage>
              );
            },
          ],
        ]}
      />
    </g>
  );
};

/* 18 -- the concert */
const Notes: React.FC<{t: number; a: number; x: number; y: number; dir?: number; n?: number}> = ({t, a, x, y, dir = -1, n = 6}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = ((t - a) * 0.55 + i / n) % 1;
      return t < a ? null : <Note key={i} x={x + dir * q * 520} y={y - q * 150 + sn(t, 1.1, i * 0.3) * 24} s={0.9 + q * 0.7} k={i} a={sn(t, 0.8, i * 0.2) * 14} o={Math.sin(q * Math.PI)} c={[PURPLE, ROSE, SEA, '#d9760c'][i % 4]} />;
    })}
  </g>
);
const Podium: React.FC<{t: number; mood?: any}> = ({t, mood = 'sing'}) => (
  <g>
    <g stroke={OUT} strokeWidth={5}>
      <ellipse cx={960} cy={890} rx={360} ry={34} fill="url(#lGold)" />
      <ellipse cx={960} cy={868} rx={360} ry={34} fill="url(#lPurple)" />
    </g>
    <Nani t={t} x={990} y={872} gh={450} pose="sing" mood={mood} table={false} />
  </g>
);
const S18: S = ({t}) => {
  const sit = wd(18, 'sit'),
    T1 = wd(18, 'microphone') - 0.3,
    T2 = wd(18, 'guests', 2) - 0.25,
    T3 = wd(18, 'Tara') - 0.2,
    T4 = wd(18, 'ceiling') + 0.0,
    snap = wd(18, 'stays') + 0.1,
    d = PATH * pr(t, wd(18, 'plus') - 0.25, T4 - 0.02, (x) => x),
    fall = pr(t, sit - 0.1, sit + 0.35, back);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s18"
        list={[
          [
            0,
            () => (
              <Stage id="hall" v={knock(fly(t, [[L(18) - 0.32, 960, 640, 1.28], [T1, 960, 580, 1.08]]), t, sit + 0.2, 10)}>
                <Podium t={t} mood="happy2" />
                <g transform={`translate(0 ${(1 - fall) * -70})`}>
                  <Audience t={t} y0={968} y1={1150} />
                </g>
              </Stage>
            ),
          ],
          [
            T1,
            () => {
              const try1 = pr(t, T1 + 0.1, snap - 0.1, back) * (1 - pr(t, snap - 0.1, snap + 0.1, ei)),
                hum = t > snap ? Math.exp(-(t - snap) * 3) * Math.sin(t * 50) * 9 : 0;
              return (
                <Stage id="bay" v={knock(fly(t, [[T1, 900, 800, 1.45], [T2, 860, 820, 1.55]]), t, snap, 14)}>
                  <Bay t={t} />
                  <g transform={`translate(${hum} 0)`}>
                    <Bag t={t} x={860} y={1050} s={1.5} open={try1} m1={try1} m2={try1 * 0.9} />
                  </g>
                  <Dog t={t} x={1200} y={1050} s={1.5} look={-1} mood={t > snap ? 'full' : 'wow'} />
                  <Big t={t} a={snap} x={860} y={660} s={96} c={ROSE} r={-6}>
                    SNAP!
                  </Big>
                </Stage>
              );
            },
          ],
          [
            T2,
            () => (
              <Stage id="hall" v={fly(t, [[T2, 960, 520, 1.12], [T3, 960, 560, 1.22]])} front={undefined}>
                <Uncle t={t} x={960} y={840} gh={250} mood="happy" />
                {[0, 1, 2, 3, 4, 5].map((k) => <Guest key={'b' + k} t={t} x={310 + k * 262} y={930} s={0.92} k={(k + 3) % 8} mood={k % 3 === 1 ? 'calm' : 'joy'} look={1} />)}
                {[0, 1, 2, 3, 4, 5, 6].map((k) => <Guest key={k} t={t} x={170 + k * 262} y={1100} s={1.25} k={k} mood={k % 3 ? 'joy' : 'wow'} look={1} />)}
                <Notes t={t} a={T2 - 1} x={1750} y={420} n={7} />
                <Notes t={t} a={T2 - 1} x={1150} y={400} n={7} />
              </Stage>
            ),
          ],
          [
            T3,
            () => (
              <Oval t={t} v={fly(t, [[T3, 960, 540, 1.04], [wd(18, 'plus'), 960, 540, 1.0], [T4, 700, 640, 1.3]], 0.3)} id="ov18" spots={[1, 1]}>
                <OvalParty t={t} uncle={false} />
                {[...Array(11)].map((_, i) => <use key={i} href={'#gb' + (i % 8)} transform={`translate(${790 + i * 38} ${G.F}) scale(.62)`} />)}
                {(() => {
                  const p = pr(t, wd(18, 'hears') - 0.1, wd(18, 'Nani', 2) + 0.2, (x) => x),
                    x = mix(px(G.c, 0)[0] - 60, px(-G.c, 0)[0] + 70, p);
                  return p <= 0 ? null : (
                    <g>
                      <path d={`M${px(G.c, 0)[0] - 60} ${G.Y}H${x}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" />
                      <path d={`M${px(G.c, 0)[0] - 60} ${G.Y}H${x}`} stroke={PURPLE} strokeWidth={7} strokeLinecap="round" strokeDasharray="18 14" />
                      <Note x={x} y={G.Y - 26} s={0.8} />
                    </g>
                  );
                })()}
                <Ways x0={G.c} d={d} n={15} a={18} b={162} dots={false} o={0.75} />
                <Swarm t={t} d={d} x0={G.c} n={120} note />
                <OvalTara t={t} id="taraears" mood={t > T4 - 0.2 ? 'happy' : 'happy2'} />
                <OvalNani t={t} pose="sing" mood="sing" />
              </Oval>
            ),
          ],
          [
            T4,
            () => (
              <Stage id="hall" v={fly(t, [[T4, 960, 520, 1.45], [L(19) + 0.4, 960, 500, 1.6]])}>
                <ellipse cx={960} cy={1090} rx={230} ry={36} fill="#ffd84a" stroke="#b0660c" strokeWidth={7} />
                {[...Array(16)].map((_, i) => {
                  const g = (i / 16) * Math.PI * 2 + t * 0.7;
                  return <Note key={i} x={960 + Math.cos(g) * (330 + (i % 2) * 90)} y={470 + Math.sin(g) * (220 + (i % 2) * 50)} s={1.1} k={i} a={sn(t, 0.7, i * 0.1) * 15} c={[PURPLE, ROSE, SEA, '#d9760c'][i % 4]} />;
                })}
                <Actor t={t} id="taraears" x={960} y={1100} gh={800} mood="happy" a={sn(t, 0.9) * 2} />
              </Stage>
            ),
            'iris',
            500,
            640,
          ],
        ]}
      />
      <Big t={t} a={wd(18, 'Two') - 0.08} b={T1} x={960} y={170} s={120}>
        200 GUESTS
      </Big>
    </g>
  );
};

/* 19 -- look up, and one last whisper */
const S19: S = ({t}) => {
  const T1 = wd(19, 'So') - 0.1,
    T2 = wd(19, 'Then') - 0.16,
    T3 = wd(19, 'Tara') + 0.1,
    R = 225.6,
    fin = R - 0.0,
    d = PATH * pr(t, wd(19, 'across') - 0.05, T3 - 0.05, (x) => x),
    goat = popIn(t, wd(19, 'goat') - 0.1, 0.5),
    sing = goat > 0.6 ? 0.35 + 0.65 * Math.abs(sn(t, 0.55)) : 0,
    ear: P = [752, 432];
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s19"
        list={[
          [
            0,
            () => (
              <Stage id="hall" v={fly(t, [[L(19) - 0.32, 960, 600, 1.2], [T1, 960, 560, 1.08]])}>
                <Uncle t={t} x={960} y={860} gh={270} mood="laugh" />
                {[0, 1, 2, 3, 4, 5].map((k) => <Guest key={'b' + k} t={t} x={310 + k * 262} y={940} s={0.95} k={(k + 3) % 8} clap={1} />)}
                {[0, 1, 2, 3, 4, 5, 6].map((k) => <Guest key={k} t={t} x={170 + k * 262} y={1100} s={1.28} k={k} clap={1} />)}
                {[0, 1, 2].map((i) => <Confetti key={i} t={t} a={wd(19, 'claps') - 0.2 + i * 0.12} x={400 + i * 560} y={520} n={40} seed={i * 20} />)}
              </Stage>
            ),
          ],
          [
            T1,
            () => {
              const up = pr(t, wd(19, 'secret') - 0.05, wd(19, 'up'), eio);
              return (
                <Stage id="ceiling" v={fly(t, [[T1, 700, 760, 1.5], [wd(19, 'secret'), 760, 740, 1.4], [wd(19, 'up') + 0.1, 960, 500, 1.06], [T2, 960, 480, 1.1]])}>
                  <Actor t={t} id="taraup" x={620} y={1230} gh={620} mood={up > 0.5 ? 'happy2' : 'sly'} flip lx={-0.3} ly={-0.9} />
                  <Actor t={t} id="brother" x={1090} y={1250} gh={620} mood="calm" lx={-0.5} ly={-1} />
                  {[0, 1, 2, 3].map((i) => {
                    const q = (t * 0.45 + i / 4) % 1;
                    return <ellipse key={i} cx={960} cy={180} rx={q * 760} ry={q * 470} fill="none" stroke="#ffc033" strokeWidth={13 * (1 - q)} opacity={up * (1 - q)} />;
                  })}
                  <Big t={t} a={wd(19, 'look') - 0.05} x={960} y={330} s={170} c={ROSE}>
                    LOOK UP
                  </Big>
                </Stage>
              );
            },
          ],
          [
            T2,
            () => (
              <Oval t={t} v={fly(t, [[T2, 1450, 700, 1.7], [wd(19, 'across') + 0.1, 1300, 640, 1.35], [wd(19, 'twenty') + 0.5, 900, 540, 1.04], [T3, 520, 700, 1.5]], 0.3)} id="ov19" spots={[1, 1]}>
                <Ways x0={G.c} d={d} n={15} a={18} b={162} />
                <OvalParty t={t} uncle={false} />
                <OvalTara t={t} id="taraears" mood="calm" />
                <OvalNani t={t} mood="sly" />
              </Oval>
            ),
          ],
          [
            T3,
            () => {
              const poof = wd(19, 'goat') - 0.12;
              return (
                <Stage id="hall" v={fly(t, [[T3, 860, 480, 1.35], [poof, 960, 520, 1.24], [R + 1, 1000, 530, 1.12]])}>
                  <ellipse cx={640} cy={1080} rx={230} ry={36} fill="#ffd84a" stroke="#b0660c" strokeWidth={7} />
                  <Actor t={t} id={goat > 0.3 ? 'tarashock' : 'taraears'} x={640} y={1090} gh={780} mood={goat > 0.3 ? 'laugh' : t > wd(19, 'whisper') ? 'shock' : 'calm'} lx={0.7} a={goat > 0.3 ? sn(t, 0.5) * 1.6 : 0} />
                  {[...Array(40)].map((_, i) => {
                    const g = Math.PI * (1.05 + 0.9 * rnd(i * 3)),
                      q = cl((t - T3 - 0.1) / (wd(19, 'whisper') - T3 + 0.1 + rnd(i) * 0.3)),
                      D = (620 + rnd(i * 7) * 300) * (1 - q);
                    return q >= 1 || q <= 0 ? null : <Scrap key={i} x={ear[0] + Math.cos(g) * D * 1.2} y={ear[1] + Math.sin(g) * D * 0.8} s={0.34} a={i * 47 + t * 120} />;
                  })}
                  <Glow x={ear[0]} y={ear[1]} r={130} c="#ffd84a" o={0.8 * pr(t, wd(19, 'whisper') - 0.1, wd(19, 'whisper') + 0.2) * (1 - goat)} />
                  <Poof t={t} a={poof} x={1250} y={620} r={120} n={12} c="#fff0b0" />
                  {goat > 0 && <Goat t={t} x={1280} y={1050 + (1 - goat) * 60} s={1.05 * goat} open={sing} arm={0.7 + 0.3 * sn(t, 1.1)} bow={t > wd(19, 'goat') + 1.6 ? 0.55 * Math.sin(cl((t - wd(19, 'goat') - 1.6) / 0.8) * Math.PI) : 0} />}
                  <Notes t={t} a={wd(19, 'goat') + 0.2} x={1500} y={420} dir={0.6} n={5} />
                </Stage>
              );
            },
          ],
          [
            fin - 1.5,
            () => (
              <Stage id="bay" v={fly(t, [[fin - 1.5, 1170, 600, 1.3], [R + 1, 1150, 560, 1.45]])}>
                <Bay t={t} />
                <Nani t={t} x={NANI[0]} y={NANI[1]} gh={760} mood="sly" sip={0.9} dog={{look: -0.8, mood: 'howl'}} bag={{sleep: true, open: 0.8, m1: 0.8}} />
              </Stage>
            ),
          ],
        ]}
      />
      <Recap t={t} a={R} rows={['Sound is a shake passed on, bit by bit', 'Air stays home. Only squeezes travel', 'Bigger shake: louder. Faster: higher', 'No medium, no sound', 'Sound bounces at the angle it came in']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [MARI, 1378, 470]},
  {C: S2, from: [ROSE, 760, 520]},
  {C: S3, k: 'cut'},
  {C: S4, from: [ROSE, 960, 420]},
  {C: S5, k: 'zoom'},
  {C: S6, from: ['#58b0e2', 1500, 560]},
  {C: S7, k: 'cut'},
  {C: S8, from: [PURPLE, 960, 540]},
  {C: S9, from: [SEA, 1000, 600]},
  {C: S10, from: ['#7fb24a', 1300, 500]},
  {C: S11, from: [MARI, 300, 700]},
  {C: S12, k: 'cut'},
  {C: S13, from: [PURPLE, 960, 780]},
  {C: S14, from: [MARI, 1420, 700]},
  {C: S15, from: [ROSE, 960, 600]},
  {C: S16, k: 'cut'},
  {C: S17, from: [PURPLE, 960, 540]},
  {C: S18, from: [MARI, 960, 800]},
  {C: S19, from: [ROSE, 960, 500]},
];
